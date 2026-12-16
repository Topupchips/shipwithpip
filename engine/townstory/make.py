"""Blocky 3D "In this town..." story reels (three.js in headless Chromium, offline Kokoro voice). Original art, no Roblox assets.
usage: python3 make.py stories/ID.json out.mp4 [--sheet sheet.png | --only-sheet]
A story = lines; each line names a shot function in town.html. New stories put their sets and shots in stories/ID.js (copy hats1.js, uses stories/lib.js).
Line fields: s shot, t words, tail hold after words, at = beat q seconds after the words end (no sound), pop = same but with the shrink whistle,
sfx [[name, seconds]] where seconds may be "q" or "q+0.2" (beat) or "e+0.1" (end of words)."""
import sys, os, json, re, subprocess, threading, http.server, functools, base64, io, hashlib
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [HERE, HERE]
import sound
SR, FPS = 44100, 30
WORK = '/tmp/townstory'; os.makedirs(WORK, exist_ok=True)

def serve():
    three = f'{WORK}/package/build/three.module.js'
    if not os.path.exists(three): subprocess.run('npm pack three@0.169.0 -s && tar xzf three-0.169.0.tgz', shell=True, cwd=WORK, check=True)
    files = {'/three.module.js': three, '/town.html': f'{HERE}/town.html', '/Poppins-Bold.ttf': f'{HERE}/../assets/Poppins-Bold.ttf'}
    class H(http.server.SimpleHTTPRequestHandler):
        def translate_path(self, p):
            p = p.split('?')[0]
            if p.startswith('/stories/'): return HERE + p
            return f'{WORK}/package/examples{p}' if p.startswith('/jsm/') else files.get(p, '/nonexistent')
        def log_message(self, *a): pass
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=s.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{s.server_port}/town.html'

def timeline(st):
    """Lines -> shots with exact word times (from the recognizer)."""
    sound.setup(); t, tl = 0.0, []
    for l in sound.voice_lines(st):
        lead = l.get('lead', .05); vd = len(l['x']) / SR; d = lead + vd + l.get('tail', 0) + .06
        W = [{'x': re.sub(r'[.,]$', '', w).upper(), 't0': t + lead + a, 't1': t + lead + b, 'p': w[-1] in ',.?!'} for w, a, b in l['words']]
        ch, cur = [], []
        for w in W:
            if cur and (len(cur) == 3 or sum(len(q['x']) for q in cur) + len(w['x']) > 13): ch.append(cur); cur = []
            cur.append(w)
            if w['p']: ch.append(cur); cur = []
        if cur: ch.append(cur)
        ch = [{'w': q, 't0': q[0]['t0'], 't1': q[-1]['t1']} for q in ch]; ch[0]['t0'] = t; ch[-1]['t1'] = t + lead + vd + .3
        tl.append({'s': l['s'], 't0': t, 't1': t + d, 'vd': vd, 'lead': lead, 'q': lead + vd + l.get('pop', l.get('at')) if 'pop' in l or 'at' in l else None, 'e': lead + vd, 'chunks': ch, '_x': l['x'], **{k: l[k] for k in ('sfx', 'fl', 'door', 'at') if k in l}}); t += d
    return tl, t

def page(p, url):
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); pg = b.new_page()
    pg.on('console', lambda m: print('JS', m.text) if m.type == 'error' else None); pg.on('pageerror', lambda e: print('JS', e))
    pg.goto(url); pg.wait_for_function('window.ready', timeout=60000); return pg

grab = lambda pg, t: base64.b64decode(pg.evaluate('t=>shot(TL,t)', t).split(',')[1])

def main():
    from playwright.sync_api import sync_playwright
    a = sys.argv[1:]; st = json.load(open(a[0])); sid = st['id']; out = a[1]; url = serve() + '?story=' + st['id']
    tl, T = timeline(st); pub = [{k: v for k, v in l.items() if k != '_x'} for l in tl]
    if '--part' in a:
        i0, i1, f = int(a[-3]), int(a[-2]), a[-1]
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f], stdin=subprocess.PIPE)
        with sync_playwright() as p:
            pg = page(p, url); pg.evaluate('x=>{window.TL=x}', pub)
            for i in range(i0, i1): ff.stdin.write(grab(pg, i / FPS))
        ff.stdin.close(); sys.exit(ff.wait())
    print(f'{T:.1f} s, {len(tl)} shots')
    if '--strip' in a:  # --strip SHOT: 24 evenly spaced frames of one shot, to check motion
        from PIL import Image
        l = next(x for x in pub if x['s'] == a[a.index('--strip') + 1]); im = Image.new('RGB', (12 * 180, 2 * 320))
        with sync_playwright() as p:
            pg = page(p, url); pg.evaluate('x=>{window.TL=x}', pub)
            for i in range(24): im.paste(Image.open(io.BytesIO(grab(pg, l['t0'] + (l['t1'] - l['t0']) * i / 24))).resize((180, 320)), (i % 12 * 180, i // 12 * 320))
        im.save(f"{WORK}/strip_{l['s']}.png"); return
    if '--motion' in a:  # 4 frames of every shot
        from PIL import Image
        n = len(pub); im = Image.new('RGB', (12 * 170, -(-n // 3) * 302))
        with sync_playwright() as p:
            pg = page(p, url); pg.evaluate('x=>{window.TL=x}', pub)
            for i, l in enumerate(pub):
                for j in range(4): im.paste(Image.open(io.BytesIO(grab(pg, l['t0'] + (l['t1'] - l['t0']) * (.1, .4, .7, .93)[j]))).resize((170, 302)), ((i % 3 * 4 + j) * 170, i // 3 * 302))
        im.save(f'{WORK}/motion.png'); return
    if '--sheet' in a or '--only-sheet' in a:
        from PIL import Image
        n = len(tl); cols = 8; th = (270, 480); im = Image.new('RGB', (cols * th[0], -(-n // cols) * th[1]))
        with sync_playwright() as p:
            pg = page(p, url); pg.evaluate('x=>{window.TL=x}', pub)
            for i, l in enumerate(pub):
                t = 0.0 if i == 0 else (l['q'] - .12 + l['t0'] if l['q'] else l['t0'] + (l['t1'] - l['t0']) * .65)
                im.paste(Image.open(io.BytesIO(grab(pg, t))).resize(th), (i % cols * th[0], i // cols * th[1]))
        im.save(f'{WORK}/sheet.png'); print('sheet', f'{WORK}/sheet.png')
        if '--only-sheet' in a: return
    sound.mix(tl, T, f'{WORK}/{sid}_a.wav', st.get('song', True), st.get('score')); N = int(T * FPS); k = 3; cut = [N * i // k for i in range(k + 1)]
    ps = [subprocess.Popen([sys.executable, __file__, a[0], out, '--part', str(cut[i]), str(cut[i + 1]), f'{WORK}/{sid}_p{i}.mp4']) for i in range(k)]
    assert all(p.wait() == 0 for p in ps), 'render failed'
    open(f'{WORK}/{sid}_l.txt', 'w').write(''.join(f"file '{WORK}/{sid}_p{i}.mp4'\n" for i in range(k)))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{WORK}/{sid}_l.txt', '-i', f'{WORK}/{sid}_a.wav', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out], check=True)
    print('ok', out)
main()
