"""Pixel-art 'what happens inside' timeline reels.

usage: python3 core.py SPEC.json OUT.mp4 [--stills t1,t2,..] [--sheet sheet.png]
A spec names a kit (scene type), a title, and beats. Each beat lasts `beat` seconds
(default 2.0), shows a timestamp tag and a line-callout label, and switches kit
elements on or off. Kits live in kits/*.py and register in KITS.
"""
import json, math, os, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FPS = 30
LW, LH = 240, 427
S = 3
OW, OH = 720, 1280
FONT = os.path.join(HERE, 'PressStart2P.woff')
F_LAB = ImageFont.truetype(FONT, 21)
F_TAG = ImageFont.truetype(FONT, 20)
F_TTL = ImageFont.truetype(FONT, 22)
F_END = ImageFont.truetype(FONT, 24)
F_HOOK = ImageFont.truetype(FONT, 44)
LCX, LCY, LR = 120, 222, 116
WS = 2 * LR + 2
BG = (11, 14, 22)


def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease(x):
    x = clamp(x); return x * x * (3 - 2 * x)
def seg(t, a, b): return ease((t - a) / (b - a)) if b > a else float(t >= a)
def lerp(a, b, k): return a + (b - a) * k
def mix(c1, c2, k): return tuple(int(lerp(a, b, clamp(k))) for a, b in zip(c1, c2))


class Timeline:
    def __init__(self, spec):
        self.spec = spec
        self.intro = spec.get('intro', 3.0)
        self.bd = spec.get('beat', 2.0)
        self.beats = spec['beats']
        self.tb = []; acc = self.intro
        for b in self.beats:
            self.tb.append(acc); acc += b.get('dur', self.bd)
        self.t_end = acc
        self.dur = self.t_end + spec.get('outro', 3.0)
        self.on, self.off = {}, {}
        for n in spec.get('start', []): self.on[n] = -1.0
        for tb, b in zip(self.tb, self.beats):
            for n in b.get('on', []): self.on.setdefault(n, tb)
            for n in b.get('off', []): self.off[n] = tb

    def has(self, n): return n in self.on
    def t0(self, n): return self.on.get(n, 1e9)
    def t1(self, n): return self.off.get(n, 1e9)
    def rise(self, n, t, d=1.2): return seg(t, self.t0(n), self.t0(n) + d) if n in self.on else 0.0
    def fall(self, n, t, d=1.6): return seg(t, self.t1(n), self.t1(n) + d) if n in self.off else 0.0
    def p(self, n, t, r=1.2, f=1.6): return self.rise(n, t, r) * (1 - self.fall(n, t, f))
    def active(self, n, t): return self.t0(n) <= t < self.t1(n)


def outlined(d, xy, s, font, fill=(255, 255, 255), w=2):
    x, y = xy
    for dx in (-w, 0, w):
        for dy in (-w, 0, w):
            if dx or dy: d.text((x + dx, y + dy), s, font=font, fill=(0, 0, 0))
    d.text((x, y), s, font=font, fill=fill)


def draw_tag(d, label, ff):
    x, y = 28, 40
    tw = d.textlength(label, font=F_TAG)
    triw = 16 * ff + 6 * (ff - 1)
    d.rectangle([x, y, x + 24 + triw + 12 + tw, y + 40], fill=(0, 0, 0), outline=(70, 70, 70), width=2)
    for k in range(ff):
        tx = x + 12 + k * 22
        d.polygon([(tx, y + 11), (tx, y + 29), (tx + 15, y + 20)], fill=(255, 210, 63))
    d.text((x + 24 + triw, y + 10), label, font=F_TAG, fill=(255, 210, 63))


def w2s(wx, wy):
    return ((LCX - LR - 1 + wx) * S, (LCY - LR - 1 + wy) * S)


def draw_label(d, lines, anc, appear, up):
    ax, ay = w2s(*anc)
    lens_top = (LCY - LR) * S; lens_bot = (LCY + LR) * S
    ty = lens_top - 32 * len(lines) - 26 if up else lens_bot + 40
    width = max(d.textlength(l, font=F_LAB) for l in lines)
    tx = 40 if ax > OW / 2 else OW - 40 - width
    k = ease(appear * 3)
    ey = ty + 32 * len(lines) + 4 if up else ty - 8
    ex = tx + 20 if ax > OW / 2 else tx + width - 20
    mx, my = lerp(ax, ex, k), lerp(ay, ey, k)
    d.line([ax, ay, mx, my], fill=(255, 255, 255), width=2)
    d.rectangle([ax - 4, ay - 4, ax + 4, ay + 4], outline=(255, 255, 255), width=2)
    if k > 0.6:
        n = int(len(''.join(lines)) * clamp((appear - 0.2) * 4))
        for i, ln in enumerate(lines):
            shown = ln[:max(0, n)]; n -= len(ln)
            outlined(d, (tx, ty + i * 32), shown, F_LAB)


class Reel:
    def __init__(self, spec):
        from kits import KITS
        self.spec = spec
        self.vo = prepare_vo(spec)
        self.tl = Timeline(spec)
        self.kit = KITS[spec['kit']](self.tl, spec.get('params', {}))

    def frame(self, t):
        tl, kit, sp = self.tl, self.kit, self.spec
        can = Image.new('RGB', (LW, LH), BG)
        ipx, ipy = kit.iris_point
        a0, a1 = tl.intro - 0.45, tl.intro + 0.05
        c0, c1 = tl.t_end, tl.t_end + 0.6
        if t < a0: iris, outside = 0.0, 'intro'
        elif t < a1: iris, outside = seg(t, a0, a1), 'intro'
        elif t < c0: iris, outside = 1.0, None
        else: iris, outside = 1 - seg(t, c0, c1), 'outro'
        if outside:
            can.paste(kit.outside(t, outside))
        if iris > 0:
            cx = lerp(ipx, LCX, iris); cy = lerp(ipy, LCY, iris); r = LR * ease(iris)
            if outside:
                can = Image.blend(can, Image.new('RGB', (LW, LH), BG), 0.85 * ease(iris))
            world = kit.world(t)
            mask = Image.new('L', (WS, WS), 0)
            ImageDraw.Draw(mask).ellipse([1 + LR - r, 1 + LR - r, 1 + LR + r, 1 + LR + r], fill=255)
            sh = kit.shake(t)
            can.paste(world, (int(round(cx - LR - 1)) + sh, int(round(cy - LR - 1))), mask)
            rd = ImageDraw.Draw(can)
            rim = kit.rim if hasattr(kit, 'rim') else (240, 200, 176)
            rd.ellipse([cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], outline=rim)
            rd.ellipse([cx - r - 3, cy - r - 3, cx + r + 3, cy + r + 3], outline=(60, 30, 36), width=2)
        big = can.resize((LW * S, LH * S), Image.NEAREST).crop((0, 0, OW, OH))
        d = ImageDraw.Draw(big)
        hook = sp.get('hook_text')
        if hook and t < a0:
            # big on-screen hook from frame 0 (also the cover frame); pops in line by line
            lh = 60; top = 250
            band = Image.new('RGBA', (OW, lh * len(hook) + 48), (0, 0, 0, 185))
            big.paste(band, (0, top - 24), band); d = ImageDraw.Draw(big)
            for i, ln in enumerate(hook):
                w = d.textlength(ln, font=F_HOOK)
                col = (255, 210, 63) if i == len(hook) - 1 else (255, 255, 255)
                outlined(d, ((OW - w) / 2, top + i * lh), ln, F_HOOK, fill=col, w=3)
        elif not (c0 <= t < c1):
            for i, ln in enumerate(sp['title']):
                w = d.textlength(ln, font=F_TTL)
                outlined(d, ((OW - w) / 2, 104 + i * 34), ln, F_TTL)
        if 1.0 <= t < tl.intro:
            draw_tag(d, sp.get('intro_tag', 'SLOW'), 1)
        beat = None
        for i, tb in enumerate(tl.tb):
            if tb <= t < tl.t_end: beat = i
        if beat is not None:
            b = tl.beats[beat]
            draw_tag(d, b['tag'], b.get('ff', 1))
            up = b.get('up', beat % 2 == 0)
            draw_label(d, b['text'], kit.anchor(b['anchor'], t), clamp((t - tl.tb[beat]) / 1.0), up)
        if t >= tl.t_end:
            draw_tag(d, sp.get('end_tag', 'LATER'), 2)
            end = sp.get('end_text')
            if end and t >= c1:
                k = clamp((t - c1) / 0.6)
                band = Image.new('RGBA', (OW, 40 * len(end) + 40), (0, 0, 0, int(170 * k)))
                big.paste(band, (0, 1060), band); d = ImageDraw.Draw(big)
                for i, ln in enumerate(end):
                    n = int(len(ln) * k)
                    w = d.textlength(ln, font=F_END)
                    outlined(d, ((OW - w) / 2, 1080 + i * 40), ln[:n], F_END, fill=(255, 255, 255) if ln.startswith('FOLLOW') else (255, 210, 63))
        return big

    # ------------------------------------------------------------ audio
    def audio(self, path):
        SR = 44100; D = self.tl.dur; n = int(SR * D); t = np.arange(n) / SR
        rng = np.random.default_rng(1)
        a = np.zeros(n)
        pad = 0.05 * (np.sin(2 * np.pi * 110 * t) + 0.6 * np.sin(2 * np.pi * 164.8 * t) + 0.4 * np.sin(2 * np.pi * 220.5 * t))
        a += pad * (0.7 + 0.3 * np.sin(2 * np.pi * 0.1 * t)) * np.clip(t / 1.5, 0, 1) * np.clip((D - t) / 1.5, 0, 1)

        def env(s, e, att=0.01, rel=0.05):
            m = (t >= s) & (t < e); x = np.zeros(n); tt = t[m] - s; L = e - s
            x[m] = np.minimum(np.minimum(tt / att, 1), np.minimum((L - tt) / rel, 1)); return x

        def thud(s0, f=90, g=0.5):
            m = t >= s0; tt = t[m] - s0
            a[m] += g * np.sin(2 * np.pi * (f * np.exp(-tt * 8) + 40) * tt) * np.exp(-tt * 9)

        def noise_burst(s0, d, g=0.25, hp=False):
            e = env(s0, s0 + d, 0.005, d * 0.8); x = rng.standard_normal(n) * e
            if hp: x = np.diff(np.concatenate([[0], x]))
            a[:] += g * x

        def whoosh(s0, e0):
            e = env(s0, e0, 0.25, 0.25); k = np.cumsum(rng.standard_normal(n) * e)
            k -= np.convolve(k, np.ones(40) / 40, 'same'); a[:] += 0.03 * k * e

        def zaps(s0, s1, step=0.5):
            for k in np.arange(s0, s1, step):
                e = env(k, k + 0.05, 0.002, 0.03); a[:] += 0.05 * np.sign(np.sin(2 * np.pi * 2400 * t)) * e

        def pumps(s0, s1, step=0.45, f=70):
            for k in np.arange(s0, s1, step):
                m = (t >= k) & (t < k + 0.12); tt = t[m] - k; a[m] += 0.25 * np.sin(2 * np.pi * f * tt) * np.exp(-tt * 30)

        def buzz(s0, s1, f0=190, g=0.12):
            f = f0 + 12 * np.sin(2 * np.pi * 7 * t); ph = np.cumsum(f) / SR
            b = ((ph % 1) * 2 - 1) * (0.5 + 0.5 * np.sin(2 * np.pi * 31 * t))
            a[:] += g * b * env(s0, s1, 0.5, 0.1)

        def rise_tone(s0, s1, f0=200, f1=900, g=0.06):
            e = env(s0, s1, 0.1, 0.1); k = clamp(0, 0, 1)
            f = f0 + (f1 - f0) * np.clip((t - s0) / (s1 - s0), 0, 1); ph = np.cumsum(f) / SR
            a[:] += g * np.sin(2 * np.pi * ph) * e

        tl = self.tl
        whoosh(tl.intro - 0.45, tl.intro + 0.1); whoosh(tl.t_end, tl.t_end + 0.65)
        for tb in tl.tb + [tl.t_end]:
            for f0, off in ((988, 0), (1480, 0.07)):
                e = env(tb + off, tb + off + 0.07, 0.003, 0.03); a += 0.09 * np.sign(np.sin(2 * np.pi * f0 * t)) * e
        fx = {'thud': lambda s, b: thud(s + 0.6), 'boom': lambda s, b: (thud(s + 0.1, 70, 0.9), noise_burst(s + 0.1, 0.8, 0.35)),
              'crack': lambda s, b: noise_burst(s + 0.3, 0.12, 0.5, True), 'pop': lambda s, b: (noise_burst(s + 0.3, 0.06, 0.6, True), thud(s + 0.3, 160, 0.4)),
              'zap': lambda s, b: zaps(s + 0.2, s + 2.0), 'pump': lambda s, b: pumps(s, s + 2.0),
              'sizzle': lambda s, b: noise_burst(s + 0.1, 1.8, 0.08, True), 'rise': lambda s, b: rise_tone(s, s + 2.0),
              'buzz': lambda s, b: buzz(s, s + 2.0), 'whoosh': lambda s, b: whoosh(s + 0.2, s + 0.9)}
        for s in self.spec.get('intro_sfx', []):
            nm, at = s.split('@'); at = float(at) * tl.intro / 3.0
            if nm == 'buzz': buzz(0, at)
            elif nm in fx: fx[nm](at - 0.6 if nm == 'thud' else at, None)
        for tb, b in zip(tl.tb, tl.beats):
            for nm in b.get('sfx', []): fx[nm](tb, b)
        a = a / max(1e-6, np.max(np.abs(a))) * 0.8
        if self.vo:
            v = np.zeros(n)
            for at, clip in self.vo_times():
                i0 = int(at * SR); seg_ = clip[:max(0, n - i0)]; v[i0:i0 + len(seg_)] += seg_
            env_ = np.convolve(np.abs(v) > 0.01, np.ones(SR // 5) / (SR // 5), 'same')
            a = a * (1 - 0.6 * np.clip(env_ * 3, 0, 1)) + 0.95 * v
            a = a / max(1e-6, np.max(np.abs(a))) * 0.9
        s = (np.stack([a, a], 1) * 32767).astype(np.int16)
        w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(s.tobytes()); w.close()

    def vo_times(self):
        tl = self.tl; out = []
        if 'hook' in self.vo: out.append((0.3, self.vo['hook']))
        for i, tb in enumerate(tl.tb):
            if i in self.vo: out.append((tb + 0.15, self.vo[i]))
        if 'end' in self.vo: out.append((tl.t_end + 0.7, self.vo['end']))
        return out

    def render(self, out):
        tmpv = out + '.v.part.mp4'; tmpw = out + '.wav'; tmp = out + '.part.mp4'
        p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{OW}x{OH}', '-r', str(FPS), '-i', '-',
                              '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', tmpv], stdin=subprocess.PIPE)
        for k in range(int(self.tl.dur * FPS)):
            p.stdin.write(self.frame(k / FPS).tobytes())
        p.stdin.close()
        assert p.wait() == 0
        self.audio(tmpw)
        r = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmpv, '-i', tmpw, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', tmp])
        assert r.returncode == 0
        os.rename(tmp, out); os.remove(tmpv); os.remove(tmpw)

    def sheet(self, path, n=12):
        ts = [0.8, self.tl.intro - 0.6] + [tb + 1.5 for tb in self.tl.tb] + [self.tl.dur - 0.3]
        if len(ts) > n:
            idx = np.linspace(0, len(ts) - 1, n).round().astype(int); ts = [ts[i] for i in idx]
        ims = [self.frame(x).resize((240, 427)) for x in ts]
        cols = 6; rows = (len(ims) + cols - 1) // cols
        sh = Image.new('RGB', (240 * cols, 427 * rows))
        for i, im in enumerate(ims): sh.paste(im, ((i % cols) * 240, (i // cols) * 427))
        sh.save(path)


KOKORO = os.environ.get('KOKORO_DIR', os.path.expanduser('~/kokoro-multi-lang-v1_0'))


def tts(text, voice, speed):
    import hashlib, soundfile as sf
    os.makedirs('/tmp/vo', exist_ok=True)
    p = '/tmp/vo/' + hashlib.md5(f'{text}|{voice}|{speed}'.encode()).hexdigest() + '.wav'
    if not os.path.exists(p):
        sys.path.insert(0, os.path.dirname(HERE))
        import voice as V
        x, sr = V.say(KOKORO, text, voice, speed)
        sf.write(p, x, sr)
    import soundfile as sf
    x, sr = sf.read(p, dtype='float32')
    x = x / max(1e-6, float(np.abs(x).max())) * 0.9
    if sr != 44100:
        x = np.interp(np.arange(int(len(x) * 44100 / sr)) * sr / 44100, np.arange(len(x)), x).astype(np.float32)
    return x


LEX_ADD = {'melittin': 'm ˈ ɛ l ə t ə n', 'uv': 'j ˌ u v ˈ i', 'uvb': 'j ˌ u v ˌ i b ˈ i', 'nanoseconds': 'n ˈ æ n O s ˌ ɛ k ə n d z'}


def patch_lexicon(lines):
    """Kokoro silently skips words missing from its lexicon. Add fixed entries and derive -s/-es/-ed forms
    from base words it knows. Returns words still missing (rephrase those)."""
    import re
    p = os.path.join(KOKORO, 'lexicon-us-en.txt')
    lex = {}
    for ln in open(p, encoding='utf-8'):
        parts = ln.rstrip('\n').split(' ', 1)
        if len(parts) == 2: lex.setdefault(parts[0].lower(), parts[1])
    add, missing = {}, []
    voiceless = set('p t k f θ s ʃ'.split())
    for l in lines:
        for w in re.findall(r"[A-Za-z']+", l):
            lw = w.lower()
            if lw in lex or lw in add: continue
            if lw in LEX_ADD: add[lw] = LEX_ADD[lw]; continue
            ph = None
            for base, suf in ((lw[:-1], 's'), (lw[:-2], 'es'), (lw[:-1], 'd'), (lw[:-2], 'ed')):
                if lw.endswith(suf) and base in lex:
                    b = lex[base]; last = b.split()[-1]
                    if suf in ('s', 'es'): ph = b + (' ə z' if last in ('s', 'z', 'ʃ', 'ʧ') else (' s' if last in voiceless else ' z'))
                    else: ph = b + (' ə d' if last in ('t', 'd') else (' t' if last in voiceless else ' d'))
                    break
            if ph: add[lw] = ph
            else: missing.append(w)
    if add:
        with open(p, 'a', encoding='utf-8') as fh: fh.writelines(f'{w} {ph}\n' for w, ph in add.items())
    return missing


def prepare_vo(spec):
    """Generate narration clips and stretch beats/intro/outro to fit them. Returns {key: samples}."""
    if spec.get('no_vo') or not any('say' in b for b in spec['beats']) or not os.path.exists(os.path.join(KOKORO, 'model.onnx')):
        return {}
    voice = spec.get('voice', 'am_michael'); speed = spec.get('speed', 1.12)
    miss = patch_lexicon([spec.get('hook_say', ''), spec.get('end_say', '')] + [b.get('say', '') for b in spec['beats']])
    if miss: print('VO WARNING: voice will skip these words, rephrase them:', ' '.join(sorted(set(miss))), file=sys.stderr)
    vo = {}
    if spec.get('hook_say'):
        vo['hook'] = tts(spec['hook_say'], voice, speed)
        spec['intro'] = max(spec.get('intro', 3.0), len(vo['hook']) / 44100 + 0.9)
    for i, b in enumerate(spec['beats']):
        if b.get('say'):
            vo[i] = tts(b['say'], voice, speed)
            b['dur'] = max(b.get('dur', spec.get('beat', 2.0)), len(vo[i]) / 44100 + 0.45)
    if spec.get('end_say'):
        vo['end'] = tts(spec['end_say'], voice, speed)
        spec['outro'] = max(spec.get('outro', 3.0), len(vo['end']) / 44100 + 1.4)
    return vo


def check(spec):
    """Text rules: no em dashes, label lines fit, beats have needed keys."""
    issues = []
    blob = json.dumps(spec, ensure_ascii=False)
    if '—' in blob or '–' in blob: issues.append('dash in spec')
    for b in spec['beats']:
        for k in ('tag', 'text', 'anchor'):
            if k not in b: issues.append(f'beat missing {k}')
        for ln in b.get('text', []):
            if len(ln) > 16: issues.append(f'label line too long (16 max): {ln}')
        if len(b.get('text', [])) > 2: issues.append('label over 2 lines')
    for ln in spec.get('hook_text', []):
        if len(ln) > 15: issues.append(f'hook_text line too long (15 max): {ln}')
    if len(spec.get('hook_text', [])) > 3: issues.append('hook_text over 3 lines')
    if not spec.get('hook_text'): issues.append('missing hook_text (big on-screen hook)')
    for ln in spec['title']:
        if len(ln) > 26: issues.append(f'title line too long (26 max): {ln}')
    return issues


if __name__ == '__main__':
    sys.path.insert(0, HERE)
    spec = json.load(open(sys.argv[1])); out = sys.argv[2]
    iss = check(spec)
    reel = Reel(spec)
    if '--stills' in sys.argv:
        for x in sys.argv[sys.argv.index('--stills') + 1].split(','):
            reel.frame(float(x)).save(f'{out}_{float(x):05.1f}.png')
        sys.exit(0)
    if '--sheet' in sys.argv:
        reel.sheet(sys.argv[sys.argv.index('--sheet') + 1])
        if '--only-sheet' in sys.argv: print('issues:', iss or 'none'); sys.exit(0)
    reel.render(out)
    print('ok', round(reel.tl.dur, 1), 's; issues:', iss or 'none')
