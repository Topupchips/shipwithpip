"""Voice, music and sound effects for town stories. Voice: Kokoro, whole takes in one pass, words aligned by speech recognition.
Music: optional low beat, synthesized here. Set "song": false in the story for voice and effects only."""
import os, re, subprocess, difflib, hashlib, json
import numpy as np, soundfile as sf
SR = 44100; W = '/tmp/townstory'; K = os.path.expanduser('~/kokoro-multi-lang-v1_0/')
ASR = 'sherpa-onnx-nemo-parakeet_tdt_ctc_110m-en-36000-int8'
SID = dict(af_bella=2, af_heart=3, am_fenrir=14, am_michael=16, am_puck=18)
norm = lambda w: re.sub(r"[^a-z']", '', w.lower())

def setup():
    if not os.path.exists(f'{W}/{ASR}'):
        subprocess.run(f'curl -sfL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{ASR}.tar.bz2 | tar xj', shell=True, cwd=W, check=True)
    try: import pedalboard  # noqa
    except ImportError: subprocess.run('pip install -q --break-system-packages pedalboard', shell=True)

WEAK = {'a': 'ɐ', 'the': 'ðə', 'to': 'tə', 'of': 'əv', 'for': 'fɔɹ', 'and': 'ænd', 'my': 'mˌI', 'was': 'wʌz', 'so': 'sˌO'}
_m = {}
def speak(text, sid, speed, style=110):
    """Run Kokoro directly on a whole take (the sherpa wrapper splits at every sentence, which makes tone drift).
    The style vector index is fixed so every take has the same voice colour."""
    if not _m:
        import onnxruntime as o
        _m['s'] = o.InferenceSession(K + 'model.onnx'); _m['v'] = np.fromfile(K + 'voices.bin', np.float32).reshape(-1, 510, 256)
        _m['t'] = {l.rstrip('\n').rsplit(' ', 1)[0]: int(l.rsplit(' ', 1)[1]) for l in open(K + 'tokens.txt', encoding='utf-8')}
        _m['l'] = {}
        for l in open(K + 'lexicon-us-en.txt', encoding='utf-8'):
            q = l.rstrip('\n').split(' ', 1)
            if len(q) == 2: _m['l'].setdefault(q[0].lower(), q[1].replace(' ', ''))
    ph = ''; ws = re.findall(r"[A-Za-z']+|[.,?!]", text)
    for i, w in enumerate(ws):
        if w in '.,?!': ph += w; continue
        lw = w.lower(); q = WEAK.get(lw) or _m['l'].get(lw)
        if lw == 'the' and i + 1 < len(ws) and ws[i + 1][0].lower() in 'aeiou': q = 'ði'
        if not q and lw.endswith('s') and lw[:-1].rstrip("'") in _m['l']:  # plural or is-contraction missing from the dictionary
            b = _m['l'][lw[:-1].rstrip("'")]; q = b + ('ᵻz' if b[-1] in 'szʃʒʧʤ' else 's' if b[-1] in 'ptkfθ' else 'z')
        if not q and lw.endswith('ed') and (lw[:-2] in _m['l'] or lw[:-1] in _m['l']):
            b = _m['l'].get(lw[:-2]) or _m['l'][lw[:-1]]; q = b + ('ᵻd' if b[-1] in 'td' else 't' if b[-1] in 'pkfθsʃʧ' else 'd')
        if not q: raise SystemExit(f'voice cannot say "{w}", rephrase it')
        ph += (' ' if ph else '') + q
    ids = [0] + [_m['t'][c] for c in ph if c in _m['t']] + [0]
    x = _m['s'].run(None, {'tokens': np.array([ids], np.int64), 'style': _m['v'][sid, style][None], 'speed': np.array([speed], np.float32)})[0]
    return x.reshape(-1).astype(np.float32), 24000

def _takes(st):
    import sherpa_onnx as so
    texts = [' '.join(l['t'] for l in tk) for tk in st['takes']]
    key = hashlib.md5(json.dumps([texts, st['voice'], st['speed'], 'v2']).encode()).hexdigest()[:10]
    out = []
    rec = None
    for i, tx in enumerate(texts):
        p = f'{W}/take_{key}_{i}'
        if not os.path.exists(p + '.json'):
            if rec is None: rec = so.OfflineRecognizer.from_nemo_ctc(f'{W}/{ASR}/model.int8.onnx', f'{W}/{ASR}/tokens.txt', num_threads=2)
            x, rate = speak(tx, SID[st['voice']], st['speed'])
            s = rec.create_stream(); s.accept_waveform(rate, x); rec.decode_stream(s); r = s.result
            ws = []
            for tok, t in zip(r.tokens, r.timestamps):
                if tok[0] in ' ▁' or not ws: ws.append([tok.strip(' ▁'), float(t)])
                else: ws[-1][0] += tok
            sf.write(p + '.wav', x, rate); json.dump(ws, open(p + '.json', 'w')); print(f'take {i} heard:', r.text)
        x, sr = sf.read(p + '.wav', dtype='float32'); x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
        out.append((x, json.load(open(p + '.json'))))
    return out

def voice_lines(st):
    """-> list of {line fields, x: samples, words: [(text, start, end)] relative to the line}"""
    res = []
    for tk, (x, heard) in zip(st['takes'], _takes(st)):
        exp = [(w, li) for li, l in enumerate(tk) for w in l['t'].split()]
        h = [norm(w) for w, _ in heard]; st_t = [None] * len(exp)
        sm = difflib.SequenceMatcher(a=[norm(w) for w, _ in exp], b=h, autojunk=False)
        for a, b, n in sm.get_matching_blocks():
            for k in range(n): st_t[a + k] = heard[b + k][1]
        miss = [exp[i][0] for i, v in enumerate(st_t) if v is None]
        if miss: print('  not matched by recognizer (timing interpolated):', miss)
        kn = [i for i, v in enumerate(st_t) if v is not None]; st_t = np.interp(range(len(exp)), kn, [st_t[i] for i in kn])
        hop = int(.01 * SR); env = np.array([np.sqrt((x[k:k + hop] ** 2).mean()) for k in range(0, len(x) - hop, hop)]); env = np.convolve(env, np.ones(3) / 3, 'same')
        cuts = [0.]
        for i in range(1, len(exp)):
            if exp[i][1] != exp[i - 1][1]:
                a, b = int((st_t[i - 1] + .06) * 100), int((st_t[i] + .05) * 100) + 1; cuts.append((a + int(np.argmin(env[a:b])) + .5) / 100)
        cuts.append(len(x) / SR)
        for li, l in enumerate(tk):
            a, b = cuts[li], cuts[li + 1]; seg = x[int(a * SR):int(b * SR)]; e = np.where(np.abs(seg) > .012)[0]
            i0, i1 = max(0, e[0] - int(.03 * SR)), min(len(seg), e[-1] + int(.07 * SR)); y = seg[i0:i1].copy()
            f = int(.012 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
            loud = np.sqrt((y[np.abs(y) > .015] ** 2).mean()); y *= .125 / loud
            o = a + i0 / SR; idx = [i for i, e_ in enumerate(exp) if e_[1] == li]; ts = [max(0., st_t[i] - o - .03) for i in idx]; ts[0] = 0.
            en = ts[1:] + [len(y) / SR]; res.append({**l, 'x': y, 'words': [(exp[i][0], s, t) for i, s, t in zip(idx, ts, en)]})
    by = {r['s']: r for r in res}
    for r in res:
        if r.get('use'): r['x'] = by[r['use']]['x'].copy(); r['words'] = [(w[0], *v[1:]) for w, v in zip(r['words'], by[r['use']]['words'])]
    return res

# ---------- beat ----------
def music(sec, T, marks, score=None):
    """Low modern beat (808, clap, swung hats, soft kalimba riff), fully synthesized, no samples. Drops out for the punchlines."""
    n = int((T + .5) * SR); dr = np.zeros(n); bs = np.zeros(n); kl = np.zeros((n, 2)); rng = np.random.default_rng(7); B = 60 / 98
    tt = lambda d: np.arange(int(d * SR)) / SR
    def add(b, x, t, g=1., pan=0.):
        i = int(t * SR); x = x[:max(0, n - i)]
        if b.ndim == 1: b[i:i + len(x)] += x * g
        else: b[i:i + len(x), 0] += x * g * (1 - max(0, pan)); b[i:i + len(x), 1] += x * g * (1 + min(0, pan))
    def band(d, lo, hi):
        z = np.fft.rfft(rng.normal(0, 1, int(d * SR))); f = np.fft.rfftfreq(int(d * SR), 1 / SR); z[(f < lo) | (f > hi)] = 0; x = np.fft.irfft(z, int(d * SR)); return x / np.abs(x).max()
    hz = lambda k: 440 * 2 ** ((k - 69) / 12)
    def kick(t): a = tt(.3); add(dr, np.sin(2 * np.pi * np.cumsum(50 + 120 * np.exp(-a * 38)) / SR) * np.exp(-a * 13), t, .9)
    def sub(t, k, d): a = tt(d); x = np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(hz(k) * (1 + .35 * np.exp(-a * 45))) / SR)); add(bs, x * np.exp(-a * 2.2) * np.minimum(1, (d - a) / .04), t, .5)
    def clap(t): a = tt(.2); e = np.exp(-a * 24) + .6 * sum(np.exp(-np.abs(a - o) * 420) for o in (.0, .011, .022)); add(dr, band(.2, 900, 5200) * e, t, .34)
    def hat(t, v): add(dr, band(.05, 7000, 14000) * np.exp(-tt(.05) * 85), t, .12 * v)
    def kal(t, k, v=1., pan=0.):
        a = tt(.9); f = hz(k); x = np.sin(2 * np.pi * f * a + .7 * np.exp(-a * 18) * np.sin(2 * np.pi * 5.4 * f * a)) * np.exp(-a * 5.5) + .22 * np.sin(4 * np.pi * f * a) * np.exp(-a * 11); x *= np.minimum(1, a / .003)
        add(kl, x, t, .3 * v, pan); add(kl, x, t + B * .75, .07 * v, -pan or .5)
    riff = [[(0, 69), (.5, 72), (1, 74), (1.5, 75), (2, 74), (2.5, 72), (3.5, 67)], [(0, 69), (1, 72), (1.5, 69), (2.5, 64), (3, 67)]]
    def groove(t0, t1, riffing=True, drums=True, dense=False):
        t, bar = t0, 0
        while t < t1 - .05:
            ok = lambda o: t + o * B < t1 - .12
            for o, k, d in ((0, 33, 1.2), (1.5, 33, .5), (2.5, 36 if bar % 2 else 31, .9)):
                if ok(o): sub(t + o * B, k, min(d * B, t1 - t - o * B)); drums and kick(t + o * B)
            if drums:
                for o in (1, 3): ok(o) and clap(t + o * B)
                for i in range(16 if dense else 8):
                    o = i / (4 if dense else 2) + (.09 if i % 2 else 0); ok(o) and hat(t + o * B, 1 if i % 2 == 0 else .6)
            if riffing:
                for i, (o, k) in enumerate(riff[bar % 2]): ok(o) and kal(t + o * B, k, 1 if i % 2 == 0 else .8, (-1) ** i * .35)
            t += 4 * B; bar += 1
    if score:
        for kind, a, b in score:
            if kind != 'drone': continue
            t0, d = sec[a], sec[b] - sec[a]; x = tt(d); env = np.minimum(1, x / .8) * np.minimum(1, (d - x) / .25)
            add(bs, env * (.8 + .2 * np.sin(2 * np.pi * .4 * x)) * sum(np.sin(2 * np.pi * f * x + i) * g for i, (f, g) in enumerate(((55, .5), (55.7, .5), (82.2, .22), (116.5, .2), (117.4, .16)))), t0, .5)
            for i in range(int(d / 1.6) + 1): kal(t0 + .3 + i * 1.6, (81, 80, 76, 75)[i % 4], .75, (-1) ** i * .5)  # music box
        score = [z for z in score if z[0] != 'drone']
        for kind, a, b in score: groove(sec[a], sec[b] - .04, riffing=kind == 'groove', dense=kind == 'tense')
        return (dr + bs)[:, None] * .8 + kl
    groove(sec['rule'], sec['mayor1'] - .03); groove(sec['mayor1'], sec['me'], riffing=False); groove(sec['me'], sec['stomp'] - .03)
    groove(sec['stomp'], sec['lean'], riffing=False, dense=True); groove(sec['peanut'], sec['lean2'] - .05)
    e = marks['end'] + .62; kick(e); sub(e, 33, .9); [kal(e + i * .09, k) for i, k in enumerate((69, 72, 76))]
    return (dr + bs)[:, None] * .8 + kl

def mix(tl, T, out, song=True, score=None):
    import pedalboard as P
    n = int((T + .05) * SR); vo = np.zeros(n); fx = np.zeros((n, 2)); rng = np.random.default_rng(4)
    tt = lambda d: np.arange(int(d * SR)) / SR
    def add(b, x, t, g=1., pan=0.):
        i = int(t * SR)
        if i < 0 or i >= n: return
        x = x[:n - i] * g
        if b.ndim == 1: b[i:i + len(x)] += x
        else: b[i:i + len(x), 0] += x * (1 - max(0, pan)); b[i:i + len(x), 1] += x * (1 + min(0, pan))
    def noise(d, lo, hi):
        z = np.fft.rfft(rng.normal(0, 1, int(d * SR))); f = np.fft.rfftfreq(int(d * SR), 1 / SR); z *= np.exp(-((np.log(f + 1) - np.log((lo * hi) ** .5)) / (np.log(hi / lo) / 2)) ** 2); x = np.fft.irfft(z, int(d * SR)); return x / np.abs(x).max()
    def slide(t, big):  # slide whistle down + soft pop
        a = tt(.42); f = np.geomspace(1500 / big ** .35, 420 / big ** .35, len(a)) * (1 + .012 * np.sin(2 * np.pi * 7 * a)); ph = 2 * np.pi * np.cumsum(f) / SR
        add(fx, (np.sin(ph) + .18 * np.sin(2 * ph) + .06 * noise(.42, 1500, 6000)) * np.minimum(1, a / .02) * np.minimum(1, (.42 - a) / .06), t, .17)
        a = tt(.16); add(fx, np.sin(2 * np.pi * np.cumsum(260 + 700 * np.exp(-a * 45)) / SR) * np.exp(-a * 26), t + .4, .5)
    def thud(t, g=1.): a = tt(.6); add(fx, np.sin(2 * np.pi * np.cumsum(48 + 70 * np.exp(-a * 28)) / SR) * np.exp(-a * 7), t, .75 * g); add(fx, noise(.25, 90, 900) * np.exp(-tt(.25) * 16), t, .3 * g)
    def step(t, g=1., pan=0.): add(fx, noise(.07, 300, 2400) * np.exp(-tt(.07) * 55), t, .16 * g, pan)
    def whoosh(t, d=.32, g=1.): a = tt(d); add(fx, noise(d, 350, 3000) * np.sin(np.pi * a / d) ** 2, t, .16 * g)
    def bump(t): a = tt(.2); add(fx, np.sin(2 * np.pi * np.cumsum(170 + 120 * np.exp(-a * 40)) / SR) * np.exp(-a * 24), t, .5); step(t, 1.5)
    def squeak(t, k=5):
        for i in range(k): a = tt(.075); f = 1900 + 500 * np.sin(np.pi * a / .075) + (i % 3) * 140; add(fx, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * a / .075), t + i * .12, .07, .3)
    def quack(t):
        for i in range(2): a = tt(.15); ph = np.cumsum(230 - 45 * a / .15) / SR; s = (ph % 1 < .22) - .22; add(fx, np.convolve(s, np.sin(2 * np.pi * 1150 * tt(.004)), 'same') / 25 * np.sin(np.pi * a / .15) ** .6, t + i * .21, .28, .3)
    def cheer(t, d): a = tt(d); x = sum(noise(d, c, c * 2.2) * (1 + .5 * np.sin(2 * np.pi * r * a + r)) for c, r in ((500, 5), (900, 7), (1500, 9))); add(fx, x * np.minimum(1, a / .12) * np.minimum(1, (d - a) / .35), t, .055)
    def ding(t): [add(fx, np.sin(2 * np.pi * f * tt(.9)) * np.exp(-tt(.9) * 5.5), t, g) for f, g in ((1318, .16), (2637, .05), (1661, .06))]
    def click(t): add(fx, noise(.03, 1500, 7000) * np.exp(-tt(.03) * 140), t, .45); a = tt(.08); add(fx, np.sin(2 * np.pi * 210 * a) * np.exp(-a * 50), t, .5)
    def splash(t): add(fx, noise(.5, 400, 3500) * np.exp(-tt(.5) * 8), t, .2); [add(fx, np.sin(2 * np.pi * np.cumsum(np.geomspace(260 + 70 * i, 760 + 90 * i, int(.07 * SR))) / SR) * np.sin(np.pi * tt(.07) / .07), t + .12 + i * .09, .2) for i in range(4)]
    def voice_(t, f0, f1, d, form, g, v=0.):  # buzzy animal voice: pulse wave through two formants
        a = tt(d); f = np.geomspace(f0, f1, len(a)) * (1 + v * np.sin(2 * np.pi * 9 * a)); ph = np.cumsum(f) / SR; z = np.fft.rfft((ph % 1 < .18) - .18); q = np.fft.rfftfreq(len(a), 1 / SR)
        z *= sum(np.exp(-((q - c) / w) ** 2) for c, w in form); x = np.fft.irfft(z, len(a)); add(fx, x / np.abs(x).max() * np.minimum(1, a / .012) * np.minimum(1, (d - a) / .05), t, g)
    def cluck(t): [voice_(t + i * .13, 420, 360, .075, ((1100, 350), (2600, 500)), .16) for i in range(3)]; voice_(t + .42, 430, 820, .26, ((1300, 400), (2900, 600)), .24, .03)
    def bigcluck(t): [voice_(t + i * .2, 130, 105, .13, ((420, 200), (1200, 350)), .4) for i in range(2)]; voice_(t + .42, 125, 260, .55, ((520, 220), (1400, 400)), .5, .04)
    def bark(t): [voice_(t + i * .2, 330, 210, .11, ((650, 250), (1500, 400)), .36) for i in range(2)]
    def wah(t): [voice_(t + i * .42, 430, 520, .36, ((950, 300), (2700, 500)), .2, .05) for i in range(2)]
    def boing(t): a = tt(.45); add(fx, np.sin(2 * np.pi * np.cumsum(230 + 160 * np.exp(-a * 5) * np.sin(2 * np.pi * 13 * a)) / SR) * np.exp(-a * 7), t, .45)
    def slideup(t): a = tt(.7); add(fx, np.sin(2 * np.pi * np.cumsum(np.geomspace(330, 1250, len(a)) * (1 + .012 * np.sin(2 * np.pi * 7 * a))) / SR) * np.sin(np.pi * a / .7) ** .5, t, .13)
    def holy(t): a = tt(1.6); [add(fx, sum(np.sin(2 * np.pi * f * h * (1 + .003 * np.sin(2 * np.pi * 5 * a + f)) * a) / h ** 1.6 for h in (1, 2, 3, 4)) * np.sin(np.pi * a / 1.6) ** .7, t, .05, p) for f, p in ((262, -.4), (330, .3), (392, 0), (523, .4))]
    def rumble(t): add(fx, noise(1.3, 40, 260) * np.sin(np.pi * tt(1.3) / 1.3), t, .4)
    def pop(t): a = tt(.13); add(fx, np.sin(2 * np.pi * np.cumsum(np.geomspace(300, 1050, len(a))) / SR) * np.sin(np.pi * a / .13) ** .5 * np.exp(-a * 9), t, .42); add(fx, noise(.02, 1500, 7000), t, .12)
    def crickets(t): [add(fx, np.sin(2 * np.pi * 4300 * tt(.03)) * np.sin(np.pi * tt(.03) / .03), t + i * .38 + j * .05, .09, .3) for i in range(3) for j in range(4)]
    def knock(t):
        for i in range(3): a = tt(.16); add(fx, (np.sin(2 * np.pi * 165 * a) + .5 * np.sin(2 * np.pi * 310 * a)) * np.exp(-a * 42), t + i * .34, .8); add(fx, noise(.03, 400, 3000) * np.exp(-tt(.03) * 120), t + i * .34, .3)
    def creak(t): a = tt(1.0); f = 190 + 60 * np.sin(2 * np.pi * .9 * a) + 25 * np.sin(2 * np.pi * 5 * a); ph = np.cumsum(f) / SR; add(fx, np.convolve((ph % 1 < .08) - .08, np.sin(2 * np.pi * 900 * tt(.006)), 'same') / 30 * np.sin(np.pi * a) ** .7, t, .35)
    def sting(t): a = tt(1.5); add(fx, sum(np.sin(2 * np.pi * f * a * (1 + .002 * np.sin(2 * np.pi * 6 * a))) for f in (466, 494, 699, 740)) * np.exp(-a * 2.6) * np.minimum(1, a / .01), t, .1); thud(t, 1.1)
    def heart(t): [thud(t + i * .8 + j, .5) for i in range(3) for j in (0, .22)]
    def horn(t):  # two tone car alarm
        for i in range(4): a = tt(.19); f = (620, 470)[i % 2]; add(fx, np.tanh(2 * np.sin(2 * np.pi * f * a) + np.sin(2 * np.pi * f * 2 * a)) * np.minimum(1, np.minimum(a, .19 - a) / .012), t + i * .2, .1)
    FX = dict(horn=horn, ding=ding, click=click, splash=splash, cluck=cluck, bigcluck=bigcluck, bark=bark, wah=wah, boing=boing, slideup=slideup, holy=holy, rumble=rumble, whoosh=lambda t: whoosh(t, .7, 1.2), thud=thud, step=step, pop=pop, quack=quack, squeak=squeak, bump=bump, cheer=lambda t: cheer(t, 1.6), crickets=crickets, knock=knock, creak=creak, sting=sting, heart=heart)
    at = {}; mk = {}; big = {'rule': 1.1, 'teacher1': 1.1, 'mail1': 1.1, 'door': .8, 'duck': .5, 'sorry1': 3.4, 'sorry2': 2, 'sorry3': 1.3, 'sorry4': .8, 'end': .6}
    for l in tl:
        s, t, d = l['s'], l['t0'], l['t1'] - l['t0']; at[s] = t; add(vo, l['_x'], t + l['lead'])
        if l.get('q') is not None and 'at' not in l: mk[s] = t + l['q']; slide(mk[s], big.get(s, 1))
        if l.get('door'): ding(t + .02); whoosh(t, .3, .7)
        for nm, o in l.get('sfx', ()): FX[nm](t + (o if not isinstance(o, str) else l[o[0]] + float(o[1:] or 0)))
        if s == 'teacher1': [step(t + i * .13) for i in range(4)]; bump(t + .55)
        if s == 'mail2': whoosh(t, 1.1, 1.3)
        if s == 'nobody': [step(t + i * .14, 1, (-1) ** i * .4) for i in range(4)]; bump(t + .6)
        if s == 'mayor1': thud(t + .02, 1.2)
        if s == 'duck': quack(t + .15)
        if s == 'stomp': thud(t + .5, .7); thud(t + .95, .9)
        if s == 'parking': thud(t + .16, .8)
        if s == 'ran': [step(t + i * .05, 1.3, np.sin(i * 2) * .6) for i in range(int(d / .05))]
        if s == 'wrong': [step(t + i * .1, 1.1) for i in range(int(d / .1))]
        if s == 'lean': whoosh(t, .8, 1.2)
        if s == 'newmayor': cheer(t, d)
        if s == 'squeak': squeak(t + .25, 9)
        if s == 'end' and l.get('q'): squeak(l['t0'] + l['q'] + .75, 4)
    vo = P.Pedalboard([P.HighpassFilter(85), P.PeakFilter(260, -1.5, 1), P.PeakFilter(3500, 2, .8), P.Compressor(-22, 3, 4, 90), P.Gain(5), P.Reverb(room_size=.08, wet_level=.03, dry_level=.97)])(vo.astype(np.float32), SR)
    m = music(at, T, mk, score)[:n]; m = np.pad(m, ((0, n - len(m)), (0, 0)))
    m = P.Pedalboard([P.HighpassFilter(38), P.PeakFilter(2500, -3, .8), P.LowpassFilter(9000), P.Reverb(room_size=.15, wet_level=.06, dry_level=.95)])(m.T.astype(np.float32), SR).T
    e = np.sqrt(np.convolve(vo ** 2, np.ones(4410) / 4410, 'same')); duck = 1 - .5 * np.clip(e / .05, 0, 1); duck = np.convolve(duck, np.ones(6615) / 6615, 'same')
    rms = lambda x: np.sqrt((x[np.abs(x) > 1e-3] ** 2).mean()); m *= rms(vo) * .3 / rms(m); fx *= .8
    m *= song; y = vo[:, None] + m * duck[:, None] + fx; y = P.Pedalboard([P.Compressor(-12, 1.6, 8, 150), P.Limiter(-1.5, 80)])((y / np.abs(y).max() * .95).T.astype(np.float32), SR).T
    sf.write(out, y, SR); sf.write(f'{W}/vo.wav', vo, SR); sf.write(f'{W}/music.wav', (m * duck[:, None]).astype(np.float32), SR)
    if song: print(f'mix: voice over music {20 * np.log10(rms(vo) / rms(m * duck[:, None])):.1f} dB')
