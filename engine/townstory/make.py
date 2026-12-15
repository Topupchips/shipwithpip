"""Blocky 3D "In this town..." story reels (three.js in headless Chromium, offline Kokoro voice). Original art, no Roblox assets.
usage: python3 make.py stories/ID.json out.mp4 [--sheet sheet.png | --only-sheet]
A story = lines; each line names a shot function in town.html. New stories need their own shot functions."""
import sys, os, json, re, subprocess, threading, http.server, functools, base64, io, hashlib
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, os.path.join(HERE, '../pixeltl')]
import core
SR, FPS = 44100, 30
WORK = '/tmp/townstory'; os.makedirs(WORK, exist_ok=True)

def serve():
    three = f'{WORK}/package/build/three.module.js'
    if not os.path.exists(three): subprocess.run('npm pack three@0.169.0 -s && tar xzf three-0.169.0.tgz', shell=True, cwd=WORK, check=True)
    files = {'/three.module.js': three, '/town.html': f'{HERE}/town.html', '/Poppins-Bold.ttf': f'{HERE}/../assets/Poppins-Bold.ttf'}
    class H(http.server.SimpleHTTPRequestHandler):
        def translate_path(self, p): return files.get(p.split('?')[0], '/nonexistent')
        def log_message(self, *a): pass
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=s.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{s.server_port}/town.html'

def trim(x, th=.02):
    i = np.where(np.abs(x) > th)[0]; return x[max(0, i[0] - 600):i[-1] + 1800]

def timeline(st):
    miss = core.patch_lexicon([l['t'] for l in st['lines']])
    if miss: print('VO WARNING, skipped words:', miss)
    t, tl = 0.0, []
    for l in st['lines']:
        v, sp, pit = st['voices'][l.get('v', 'kid')]; pit *= l.get('pitch', 1)
        x = trim(core.tts(l['t'], v, sp / pit if pit > 1 else sp))
        x = np.interp(np.arange(0, len(x) - 1, pit), np.arange(len(x)), x).astype(np.float32)
        vd = len(x) / SR; d = vd + l.get('tail', .12)
        ws = l['t'].split(); wt = [len(re.sub(r'\W', '', w)) + 1.6 + (2.2 if w[-1] in ',.?!' else 0) for w in ws]; wt[-1] -= 2.2
        c = np.concatenate([[0], np.cumsum(wt)]) / sum(wt) * vd + t
        W = [{'x': re.sub(r'[.,]$', '', w).upper(), 't0': c[i], 't1': c[i + 1], 'p': w[-1] in ',.?!'} for i, w in enumerate(ws)]
        ch, cur = [], []
        for w in W:
            if cur and (len(cur) == 3 or sum(len(q['x']) for q in cur) + len(w['x']) > 13): ch.append(cur); cur = []
            cur.append(w)
            if w['p']: ch.append(cur); cur = []
        if cur: ch.append(cur)
        ch = [{'w': q, 't0': q[0]['t0'], 't1': q[-1]['t1']} for q in ch]; ch[-1]['t1'] = t + d
        tl.append({**l, 't0': t, 't1': t + d, 'vd': vd, 'chunks': ch, '_x': x}); t += d
    return tl, t

def audio(tl, T, out):
    n = int((T + .05) * SR); vo = np.zeros(n); fx = np.zeros(n); mu = np.zeros(n)
    def add(b, x, t):
        i = int(t * SR); x = x[:max(0, n - i)]; b[i:i + len(x)] += x
    tt = lambda d: np.arange(int(d * SR)) / SR
    def pop(t, big=1.):
        a = tt(.42); f = 900 * np.exp(-a * 6) + 130; add(fx, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-a * 7) * .42 * big, t)
        add(fx, np.random.default_rng(1).normal(0, 1, len(a)) * np.exp(-a * 30) * .12, t)
    def thud(t): a = tt(.5); add(fx, np.sin(2 * np.pi * (45 * a + 3 * (1 - np.exp(-a * 20)))) * np.exp(-a * 8) * .7, t)
    def ding(t):
        for k, f in enumerate((784, 988, 1319)): a = tt(.7); add(fx, np.sin(2 * np.pi * f * a) * np.exp(-a * 6) * .13, t + k * .07)
    for l in tl:
        add(vo, l['_x'], l['t0']); d = l['t1'] - l['t0']; s = l['s']
        if l.get('pop') is not None: pop(l['t0'] + l['pop'] + l['vd'] * .9, 1.2)
        elif s == 'rule': pop(l['t0'] + d * .8)
        elif s in ('teacher1', 'mail1'): pop(l['t0'] + d - .5)
        elif s in ('door', 'duck'): pop(l['t0'] + d - .45, .9)
        if s in ('mayor1', 'parking'): thud(l['t0'] + .05)
        if s == 'nobody': thud(l['t0'] + .65)
        if s == 'newmayor': ding(l['t0'] + .1)
    at = {l['s']: l['t0'] for l in tl}; bt = 60 / 126 / 2; k = 0; t = 0.
    happy = [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]]; tense = [[57, 60, 64], [57, 60, 64], [53, 57, 60], [52, 56, 59]]
    while t < T:
        hush = at['sorry1'] <= t < at['again'] or t >= at['end']
        ch = (tense if at['stomp'] <= t < at['peanut'] else happy)[(k // 8) % 4]
        if not hush:
            a = tt(.3); f = 440 * 2 ** ((ch[[0, 2, 1, 2, 0, 1, 2, 1][k % 8]] - 69) / 12); add(mu, (np.sin(2 * np.pi * f * a) + .35 * np.sin(4 * np.pi * f * a)) * np.exp(-a * 13) * .5, t)
            if k % 4 == 0: a = tt(.4); f /= 1; b = 440 * 2 ** ((ch[0] - 24 - 69) / 12); add(mu, np.sin(2 * np.pi * b * a) * np.exp(-a * 6) * .8, t)
            if k % 2: a = tt(.05); add(mu, np.random.default_rng(k).normal(0, 1, len(a)) * np.exp(-a * 90) * .12, t)
        t += bt; k += 1
    m = np.tanh(vo * .95 + fx * .6 + mu * .13); sf.write(out, (m / np.abs(m).max() * .92).astype(np.float32), SR)

def page(p, url):
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); pg = b.new_page()
    pg.on('console', lambda m: print('JS', m.text) if m.type == 'error' else None); pg.on('pageerror', lambda e: print('JS', e))
    pg.goto(url); pg.wait_for_function('window.ready', timeout=60000); return pg

grab = lambda pg, t: base64.b64decode(pg.evaluate('t=>shot(TL,t)', t).split(',')[1])

def main():
    from playwright.sync_api import sync_playwright
    a = sys.argv[1:]; st = json.load(open(a[0])); out = a[1]; url = serve()
    tl, T = timeline(st); pub = [{k: v for k, v in l.items() if k != '_x'} for l in tl]
    if '--part' in a:
        i0, i1, f = int(a[-3]), int(a[-2]), a[-1]
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f], stdin=subprocess.PIPE)
        with sync_playwright() as p:
            pg = page(p, url); pg.evaluate('x=>{window.TL=x}', pub)
            for i in range(i0, i1): ff.stdin.write(grab(pg, i / FPS))
        ff.stdin.close(); sys.exit(ff.wait())
    print(f'{T:.1f} s, {len(tl)} shots')
    if '--sheet' in a or '--only-sheet' in a:
        from PIL import Image
        n = len(tl); cols = 8; th = (270, 480); im = Image.new('RGB', (cols * th[0], -(-n // cols) * th[1]))
        with sync_playwright() as p:
            pg = page(p, url); pg.evaluate('x=>{window.TL=x}', pub)
            for i, l in enumerate(pub):
                t = 0.0 if i == 0 else l['t0'] + (l['t1'] - l['t0']) * (.9 if l.get('pop') is not None or 'tail' in l else .62)
                im.paste(Image.open(io.BytesIO(grab(pg, t))).resize(th), (i % cols * th[0], i // cols * th[1]))
        im.save(f'{WORK}/sheet.png'); print('sheet', f'{WORK}/sheet.png')
        if '--only-sheet' in a: return
    audio(tl, T, f'{WORK}/a.wav'); N = int(T * FPS); k = 3; cut = [N * i // k for i in range(k + 1)]
    ps = [subprocess.Popen([sys.executable, __file__, a[0], out, '--part', str(cut[i]), str(cut[i + 1]), f'{WORK}/p{i}.mp4']) for i in range(k)]
    assert all(p.wait() == 0 for p in ps), 'render failed'
    open(f'{WORK}/l.txt', 'w').write(''.join(f"file '{WORK}/p{i}.mp4'\n" for i in range(k)))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{WORK}/l.txt', '-i', f'{WORK}/a.wav', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
    print('ok', out)
main()
