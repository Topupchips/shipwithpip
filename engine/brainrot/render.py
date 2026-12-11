"""Brainrot opera reels: an absurd original creature, a shader-painted fever-dream world, phonk cowbells,
word-pop captions, and every fact true. WebGL + canvas page rendered frame by frame in headless Chromium.

usage: python render.py ep.json out.mp4 [--stills 0,3.5,10] [--model /root/kokoro-multi-lang-v1_0]
Script keys: name [2 lines], hook [2 lines], voice, speed, bpm, lex {word: phonemes}, beats[].
Beat: scene (0 honeycomb,1 impact,2 op-art,3 glitch,4 venom,5 vs,6 cells,7 heaven), say, cap (optional; *yellow* !red! +green+),
nocap, gap, keys [{at, ...char fields}], events [{at, k, ...}], fx [{at, k: impact|punch|glitch}], sfx [{at, k}].
"""
import argparse, functools, http.server, json, os, re, subprocess, sys, threading
import numpy as np
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import voice  # noqa: E402

SR = 24000
FPS = 30
voice.V1.update({"im_nicola": 37, "if_sara": 36, "bm_george": 26, "am_onyx": 17})
rng = np.random.default_rng(7)


def patch_lex(model, lex):
    p = os.path.join(model, "lexicon-us-en.txt")
    have = {ln.split(" ", 1)[0].lower() for ln in open(p, encoding="utf-8")}
    add = [f"{w} {ph}\n" for w, ph in lex.items() if w.lower() not in have]
    if add:
        open(p, "a", encoding="utf-8").writelines(add)


def say(model, text, v, sp):
    parts = []
    for s in re.split(r"(?<=[.!?])\s+", text.strip()):
        x, sr = voice.say(model, s, v, sp)
        assert sr == SR, sr
        parts += [x / (np.max(np.abs(x)) or 1) * 0.95, np.zeros(int(SR * 0.16), np.float32)]
    return np.concatenate(parts[:-1])


def env_of(x):
    n = int(len(x) / SR * FPS) + 2
    e = np.array([float(np.sqrt(np.mean(x[int(i / FPS * SR):int((i + 1) / FPS * SR)] ** 2))) if int(i / FPS * SR) < len(x) else 0. for i in range(n)])
    e = np.clip(e / (np.percentile(e, 95) or 1), 0, 1)
    return [round(float(v), 2) for v in np.convolve(e, [.25, .5, .25], "same")]


def words_of(b):
    cap = b.get("cap", b["say"])
    out = []
    for w in cap.split():
        hl = None
        m = re.match(r"^([*!+])(.+?)\1([.,?!]*)$", w)
        if m:
            hl = {"*": "y", "!": "r", "+": "g"}[m.group(1)]
            w = m.group(2) + m.group(3)
        out.append({"w": w.upper(), "hl": hl})
    return out


# ---------- sound design ----------
def add(buf, t, x, g=1.0):
    i = int(t * SR)
    if i < 0 or i >= len(buf):
        return
    n = min(len(x), len(buf) - i)
    buf[i:i + n] += x[:n] * g


def env_dec(n, d):
    return np.exp(-np.arange(n) / (SR * d))


def s_kick(f0=150, f1=42, d=0.45):
    n = int(SR * d * 1.6); t = np.arange(n) / SR
    f = f1 + (f0 - f1) * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_dec(n, d) * 0.9


def s_bell(freq):
    n = int(SR * 0.28); t = np.arange(n) / SR
    x = np.sign(np.sin(2 * np.pi * freq * t)) * 0.5 + np.sign(np.sin(2 * np.pi * freq * 1.48 * t)) * 0.5
    x = np.convolve(x, np.ones(6) / 6, "same")
    return x * env_dec(n, 0.07) * 0.35


def s_hat():
    n = int(SR * 0.05)
    x = rng.standard_normal(n); x = np.diff(x, prepend=0)
    return x * env_dec(n, 0.012) * 0.12


def s_impact():
    k = s_kick(120, 30, 0.7); n = len(k)
    nz = rng.standard_normal(n) * env_dec(n, 0.06) * 0.6
    return np.tanh((k * 1.4 + nz) * 1.5) * 0.9


def s_whoosh(d=0.35):
    n = int(SR * d); x = rng.standard_normal(n)
    k = np.linspace(2, 40, n).astype(int)
    y = np.array([x[max(0, i - k[i]):i + 1].mean() for i in range(n)])
    return y * np.sin(np.linspace(0, np.pi, n)) ** 2 * 1.6


def s_glitch(d=0.6):
    n = int(SR * d); t = np.arange(n) / SR
    x = np.sign(np.sin(2 * np.pi * (300 + 900 * (np.floor(t * 30) % 5)) * t)) * 0.25
    x *= (np.floor(t * 47) % 3 > 0)
    return np.round(x * 4) / 4 * 0.7


def s_pop(f=1100):
    n = int(SR * 0.12); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (f + 900 * np.exp(-t * 40)) * t) * env_dec(n, 0.03) * 0.35


def s_heart():
    a = s_kick(90, 38, 0.18) * 0.8
    out = np.zeros(int(SR * 0.5)); out[:len(a)] += a; out[int(SR * .16):int(SR * .16) + len(a)] += a[:len(out) - int(SR * .16)] * 0.6
    return out


def s_choir(d):
    n = int(SR * d); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t * (1 + 0.004 * np.sin(2 * np.pi * 5.2 * t))) for f in (220, 277.2, 329.6, 440))
    a = np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.8)
    return x * a * 0.08


def phonk(T, bpm):
    buf = np.zeros(int(T * SR) + SR)
    st = 60 / bpm / 4
    notes = [523, 0, 523, 0, 659, 0, 523, 0, 784, 0, 523, 0, 698, 659, 0, 523]
    i = 0
    t = 0.0
    while t < T:
        s = i % 16
        if s in (0, 8, 10):
            add(buf, t, s_kick(), 0.8)
        if s % 2 == 0:
            add(buf, t, s_hat())
        if notes[s]:
            add(buf, t, s_bell(notes[s] * (0.75 if (i // 64) % 2 else 1)), 0.9)
        t += st; i += 1
    return buf[: int(T * SR)]


# ---------- build ----------
def build(sc, model):
    patch_lex(model, sc.get("lex", {}))
    v, sp = sc.get("voice", "im_nicola"), sc.get("speed", 1.0)
    t = sc.get("lead", 0.7)
    beats, clips, scenes, keys, events, fx, sfx = [], [], [], [], [], [], []
    keys.append(dict(t=0, pos=[0, -0.12], scale=0.42, rot=0, abd=1, dead=0, halo=0, look=0, flap=1, show=1, sting=1, sac=[0, 0, 0], skinY=-1, swell=0))
    for bi, b in enumerate(sc["beats"]):
        x = say(model, b["say"], b.get("voice", v), b.get("speed", sp))
        dur = len(x) / SR
        ws = words_of(b)
        w = np.array([len(z["w"]) + 2 for z in ws], float)
        t0 = t if bi else 0.0  # first beat's scene starts at 0, its voice at lead
        beats.append(dict(who="bee" if b.get("mouth", True) else "none", t0=round(t, 3), t1=round(t + dur, 3), env=env_of(x), words=ws, wcum=[round(float(c), 4) for c in np.cumsum(w) / w.sum()],
                          nocap=b.get("nocap", False), capY=b.get("capY", 1450)))
        clips.append((t, x))
        if not scenes or scenes[-1]["id"] != b["scene"]:
            scenes.append(dict(t=round(t0 - (0.1 if bi else 0), 3), id=b["scene"]))
            if bi:
                sfx.append((t0 - 0.35, "whoosh"))
        for k in b.get("keys", []):
            k = dict(k); k["t"] = round(t + k.pop("at"), 3); keys.append(k)
        for e in b.get("events", []):
            e = dict(e); e["t"] = round(t + e.pop("at"), 3)
            if e["k"] == "end":
                e["d"] = 99
            e.setdefault("d", round(t + dur + b.get("gap", 0.3) - e["t"], 3))
            events.append(e)
            sfx.append((e["t"], {"sticker": "pop", "stamp": "impact_s", "name": "impact", "list": "pop", "vs": "pop", "ring": "pop"}.get(e["k"], "pop")))
        for f in b.get("fx", []):
            f = dict(f); f["t"] = round(t + f.pop("at"), 3); fx.append(f)
            sfx.append((f["t"], {"impact": "impact", "glitch": "glitch", "punch": "pop"}[f["k"]]))
        for s in b.get("sfx", []):
            sfx.append((t + s["at"], s["k"], s))
        t += dur + b.get("gap", 0.3)
    T = t + sc.get("tail", 1.6)
    keys.sort(key=lambda k: k["t"])
    # audio
    buf = np.zeros(int(T * SR) + SR)
    mus = phonk(T, sc.get("bpm", 130))
    speech = np.zeros(len(buf))
    for t0, x in clips:
        add(buf, t0, x, 1.0)
        i = int(t0 * SR); speech[i:i + len(x)] = 1
    duck = np.convolve(speech[: len(mus)], np.ones(2400) / 2400, "same")
    buf[: len(mus)] += mus * (0.30 - 0.17 * duck)
    for item in sfx:
        tt, k = item[0], item[1]
        if k == "pop": add(buf, tt, s_pop(), 0.8)
        elif k == "impact": add(buf, tt, s_impact(), 0.9)
        elif k == "impact_s": add(buf, tt, s_impact(), 0.5)
        elif k == "whoosh": add(buf, tt, s_whoosh(), 0.5)
        elif k == "glitch": add(buf, tt, s_glitch(), 0.6)
        elif k == "choir": add(buf, tt, s_choir(item[2].get("d", 4)), 1.0)
        elif k == "heart":
            d = item[2].get("d", 4); n0 = int(np.ceil(tt * 1.3 - 0.25))
            while (n0 + 0.25) / 1.3 < tt + d:
                add(buf, (n0 + 0.25) / 1.3 - 0.03, s_heart(), 0.7); n0 += 1
    buf = buf[: int(T * SR)]
    tl = dict(T=T, beats=beats, scenes=scenes, keys=keys, events=events, fx=fx, name=sc["name"], hook=sc["hook"],
              hookOut=beats[1]["t0"] - 0.1 if len(beats) > 1 else 1.0, bpm=sc.get("bpm", 130))
    return tl, buf


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script"); ap.add_argument("out")
    ap.add_argument("--model", default="/root/kokoro-multi-lang-v1_0")
    ap.add_argument("--stills")
    a = ap.parse_args()
    sc = json.load(open(a.script))
    tl, buf = build(sc, a.model)
    print("T", round(tl["T"], 2), "beats", [(b["t0"], b["t1"]) for b in tl["beats"]], flush=True)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=HERE))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        br = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--enable-webgl"])
        pg = br.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
        pg.on("console", lambda m: print("console:", m.text) if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: print("pageerror:", e))
        pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html")
        pg.wait_for_function("window.ready === true", timeout=60000)
        pg.evaluate("tl => window.loadTL(tl)", tl)
        if a.stills:
            base = os.path.splitext(a.out)[0]
            for t in [float(v) for v in a.stills.split(",")]:
                pg.evaluate("t => window.setFrame(t)", t)
                pg.screenshot(path=f"{base}_s{t:05.2f}.png")
            br.close(); return
        wav = os.path.splitext(a.out)[0] + "_a.wav"
        sf.write(wav, buf / (np.max(np.abs(buf)) or 1) * 0.92, SR)
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-", "-i", wav,
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", "-af", "loudnorm=I=-14:TP=-1.0:LRA=11",
                               "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", a.out], stdin=subprocess.PIPE)
        n = int(tl["T"] * FPS)
        for i in range(n):
            pg.evaluate("t => window.setFrame(t)", i / FPS)
            ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
            if i % 150 == 0:
                print("frame", i, "/", n, flush=True)
        ff.stdin.close(); ff.wait(); br.close(); os.remove(wav)
        print("done", a.out)


if __name__ == "__main__":
    main()
