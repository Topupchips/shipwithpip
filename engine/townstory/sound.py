"""Voice, music and sound effects for town stories. Voice: Kokoro, whole takes in one pass, words aligned by speech recognition.
Music: original score written here, played by sampled instruments (GeneralUser GS soundfont, free for any music use)."""
import os, re, subprocess, difflib, hashlib, json
import numpy as np, soundfile as sf
SR = 44100; W = '/tmp/townstory'; K = os.path.expanduser('~/kokoro-multi-lang-v1_0/')
ASR = 'sherpa-onnx-nemo-parakeet_tdt_ctc_110m-en-36000-int8'
SID = dict(af_bella=2, af_heart=3, am_fenrir=14, am_michael=16, am_puck=18)
norm = lambda w: re.sub(r"[^a-z']", '', w.lower())

def setup():
    if not os.path.exists(f'{W}/{ASR}'):
        subprocess.run(f'curl -sfL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{ASR}.tar.bz2 | tar xj', shell=True, cwd=W, check=True)
    if not os.path.exists(f'{W}/gu.sf2'):
        subprocess.run('curl -sfL -o gu.sf2 https://raw.githubusercontent.com/mrbumpy409/GeneralUser-GS/main/GeneralUser-GS.sf2', shell=True, cwd=W, check=True)
    try: import tinysoundfont, pedalboard  # noqa
    except ImportError: subprocess.run('pip install -q --break-system-packages --no-deps tinysoundfont; pip install -q --break-system-packages pedalboard', shell=True)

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

# ---------- score ----------
def music(sec, T, marks):
    """sec: section start times; returns stereo float array. Notes are placed on a grid that restarts at each section."""
    import tinysoundfont as T2
    ev = []
    B = 60 / 116
    def n(ch, t, key, d, v): ev.append((t, 1, ch, key, v)); ev.append((t + d, 0, ch, key, 0))
    PZ, MR, BS, CL, ST, BR, GL, DR, TP, TU = 0, 1, 2, 3, 4, 5, 6, 9, 7, 8
    prog = {PZ: 45, MR: 12, BS: 32, CL: 71, ST: 44, BR: 61, GL: 9, TP: 47, TU: 58}
    def jaunty(t0, t1, lead=True, low=False):
        prg = [(48, (60, 64, 67)), (45, (60, 64, 69)), (41, (60, 65, 69)), (43, (59, 62, 67))]
        mel = [[(0, 76), (.5, 79), (1, 76), (2, 72), (3, 74), (3.5, 76)], [(0, 72), (1, 69), (1.5, 72), (2, 76), (3, 72)], [(0, 77), (.5, 76), (1, 74), (2, 72), (3, 69)], [(0, 71), (.5, 74), (1, 79), (2, 78), (2.5, 79), (3, 74)]]
        bar = 0; t = t0
        while t < t1 - .05:
            r, c = prg[bar % 4]
            for b in range(4):
                tb = t + b * B
                if tb > t1 - .12: break
                rt = r if b % 2 == 0 else r + (7 if r < 45 else -5)
                n(BS, tb, rt, B * .7, 96 if b == 0 else 84)
                if low and b % 2 == 0: n(TU, tb, r - 12 if r > 45 else r, B * .6, 92)
                if tb + B / 2 < t1 - .08:
                    for k in c: n(PZ, tb + B / 2, k, .25, 74)
                    n(DR, tb + B / 2, 42, .1, 44)
                n(DR, tb, 37 if b % 2 else 36, .1, 46 if b % 2 else 66)
            if lead:
                for o, k in mel[bar % 4]:
                    tm = t + o * B
                    if tm < t1 - .1: n(MR, tm, k, .3, 82); (bar % 8 > 3) and n(CL, tm, k - 12, .28, 62)
            t += 4 * B; bar += 1
    def tense(t0, t1):
        t = t0; b = 0; ch = [(57, 60, 64), (57, 60, 65), (56, 59, 64), (57, 60, 64)]
        while t < t1 - .05:
            if b % 4 == 0:
                for k in ch[(b // 4) % 4]: n(ST, t, k, min(4 * B, t1 - t) - .03, 70 + min(30, b * 2)); n(ST, t, k + 12, min(4 * B, t1 - t) - .03, 52 + min(30, b * 2))
            n(BS, t, 33 if (b // 4) % 4 != 2 else 28, .3, 100); n(PZ, t + B / 2, 69 + [0, 3, 2, -1][b % 4], .2, 86)
            if b % 2 == 0: n(TP, t, 45, .5, 88)
            n(DR, t, 36, .1, 74); n(DR, t + B / 2, 37, .1, 50); t += B; b += 1
    def fanfare(t0, t1):
        for o, c, d in [(0, (60, 64, 67), .45), (.5, (60, 64, 67), .2), (.75, (62, 65, 69), .2), (1, (64, 67, 72), 1.9)]:
            for k in c: n(BR, t0 + o * B, k, d * B, 98); n(ST, t0 + o * B, k + 12, d * B, 66)
        n(TP, t0, 48, .5, 110); n(TP, t0 + B, 48, 1, 112); n(DR, t0 + B, 49, 1, 76)
        for i, k in enumerate((72, 76, 79, 84)): n(GL, t0 + B * (1.5 + i * .25), k, .4, 88)
    jaunty(sec['rule'], sec['mayor1'] - .02); n(TU, sec['mayor1'], 31, .5, 112); n(TU, sec['mayor1'] + B, 30, .9, 112); n(TP, sec['mayor1'], 43, .6, 110)
    jaunty(sec['mayor2'], sec['me'], lead=False, low=True); jaunty(sec['me'], sec['stomp'])
    tense(sec['stomp'], sec['lean'])
    for k in (57, 63, 66): n(ST, sec['lean'], k, sec['sorry1'] - sec['lean'], 84)
    for nm, ks in (('sorry1', (64, 63, 62, 61)), ):  # sad little trumpet after the first shrink
        for i, k in enumerate(ks): n(CL, marks[nm] + .42 + i * .17, k - 5, .15 if i < 3 else .4, 92)
    for j, nm in enumerate(('sorry2', 'sorry3', 'sorry4')): n(TP, sec[nm], 45 + j * 3, .4, 80)
    jaunty(sec['peanut'], sec['newmayor']); fanfare(sec['newmayor'], sec['squeak']); jaunty(sec['squeak'], sec['lean2'], lead=False)
    for i, k in enumerate((60, 63, 66)): n(PZ, sec['lean2'] + i * B * .8, k, .2, 84)
    e = marks['end'] + .62; n(TU, e, 43, .2, 104); n(PZ, e, 67, .2, 100); n(TU, e + B * .6, 36, .4, 112); n(PZ, e + B * .6, 60, .3, 110); n(GL, e + B * .6, 84, .5, 70)
    syn = T2.Synth(samplerate=SR, gain=-3); sid = syn.sfload(f'{W}/gu.sf2')
    for ch, p in prog.items(): syn.program_select(ch, sid, 0, p)
    syn.program_select(9, sid, 128, 0, True) if True else None
    ev.sort(key=lambda e: (e[0], e[1])); out = []; pos = 0
    for t, on, ch, key, v in ev:
        i = int(t * SR)
        if i > pos: out.append(np.frombuffer(syn.generate(i - pos), np.float32).reshape(-1, 2).copy()); pos = i
        syn.noteon(ch, key, v) if on else syn.noteoff(ch, key)
    N = int((T + .5) * SR)
    if pos < N: out.append(np.frombuffer(syn.generate(N - pos), np.float32).reshape(-1, 2).copy())
    return np.concatenate(out)[:N]

def mix(tl, T, out):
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
    at = {}; mk = {}; big = {'rule': 1.1, 'teacher1': 1.1, 'mail1': 1.1, 'door': .8, 'duck': .5, 'sorry1': 3.4, 'sorry2': 2, 'sorry3': 1.3, 'sorry4': .8, 'end': .6}
    for l in tl:
        s, t, d = l['s'], l['t0'], l['t1'] - l['t0']; at[s] = t; add(vo, l['_x'], t + l['lead'])
        if l.get('q') is not None: mk[s] = t + l['q']; slide(mk[s], big[s])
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
        if s == 'end': squeak(l['t0'] + l['q'] + .75, 4)
    vo = P.Pedalboard([P.HighpassFilter(85), P.PeakFilter(260, -1.5, 1), P.PeakFilter(3500, 2, .8), P.Compressor(-22, 3, 4, 90), P.Gain(5), P.Reverb(room_size=.08, wet_level=.03, dry_level=.97)])(vo.astype(np.float32), SR)
    m = music(at, T, mk)[:n]; m = np.pad(m, ((0, n - len(m)), (0, 0)))
    m = P.Pedalboard([P.HighpassFilter(45), P.PeakFilter(2500, -2.5, .8), P.Reverb(room_size=.25, wet_level=.12, dry_level=.9)])(m.T.astype(np.float32), SR).T
    e = np.sqrt(np.convolve(vo ** 2, np.ones(4410) / 4410, 'same')); duck = 1 - .5 * np.clip(e / .05, 0, 1); duck = np.convolve(duck, np.ones(6615) / 6615, 'same')
    rms = lambda x: np.sqrt((x[np.abs(x) > 1e-3] ** 2).mean()); m *= rms(vo) * .42 / rms(m); fx *= .8
    y = vo[:, None] + m * duck[:, None] + fx; y = P.Pedalboard([P.Compressor(-12, 1.6, 8, 150), P.Limiter(-1.5, 80)])((y / np.abs(y).max() * .95).T.astype(np.float32), SR).T
    sf.write(out, y, SR); sf.write(f'{W}/vo.wav', vo, SR); sf.write(f'{W}/music.wav', (m * duck[:, None]).astype(np.float32), SR)
    print(f'mix: voice over music {20 * np.log10(rms(vo) / rms(m * duck[:, None])):.1f} dB')
