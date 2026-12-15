"""Shared outside (intro/outro) scenes and sprites, drawn at the 240x427 pixel canvas."""
import math, random
from PIL import Image, ImageDraw
from core import LW, LH, lerp, ease, clamp, seg


def grad(d, top, bot, y0=0, y1=LH):
    for y in range(y0, y1):
        k = (y - y0) / max(1, y1 - y0)
        d.line([0, y, LW, y], fill=tuple(int(lerp(a, b, k)) for a, b in zip(top, bot)))


def background(kind, seed=11):
    rnd = random.Random(seed)
    im = Image.new('RGB', (LW, LH)); d = ImageDraw.Draw(im)
    if kind == 'garden':
        grad(d, (40, 74, 58), (22, 44, 40))
        for x in range(-4, LW, 22):
            d.rectangle([x, 60, x + 18, 230], fill=(120, 84, 56), outline=(78, 52, 34))
            d.polygon([(x, 60), (x + 9, 50), (x + 18, 60)], fill=(120, 84, 56), outline=(78, 52, 34))
        d.rectangle([0, 100, LW, 106], fill=(100, 70, 46)); d.rectangle([0, 190, LW, 196], fill=(100, 70, 46))
        for _ in range(500):
            x = rnd.randrange(LW); y = rnd.randrange(200, LH)
            d.rectangle([x, y, x + rnd.randrange(2, 5), y + 2], fill=rnd.choice([(46, 110, 56), (62, 140, 66), (34, 86, 46), (80, 160, 80)]))
        for _ in range(26):
            x = rnd.randrange(LW); y = rnd.randrange(210, LH - 10)
            c = rnd.choice([(250, 220, 90), (240, 120, 160), (255, 255, 255), (180, 140, 250)])
            for dx, dy in [(-2, 0), (2, 0), (0, -2), (0, 2)]: d.rectangle([x + dx, y + dy, x + dx + 1, y + dy + 1], fill=c)
    elif kind == 'beach':
        grad(d, (120, 190, 235), (190, 225, 245), 0, 170)
        d.ellipse([170, 40, 214, 84], fill=(255, 236, 150)); d.ellipse([176, 46, 208, 78], fill=(255, 250, 210))
        grad(d, (40, 120, 170), (70, 160, 190), 170, 215)
        for _ in range(60):
            x = rnd.randrange(LW); y = rnd.randrange(172, 214); d.line([x, y, x + 5, y], fill=(170, 220, 240))
        grad(d, (236, 206, 150), (214, 180, 120), 215, LH)
        for _ in range(300):
            d.point((rnd.randrange(LW), rnd.randrange(216, LH)), fill=(196, 164, 110))
    elif kind == 'sea':
        grad(d, (24, 90, 130), (8, 30, 60))
        for _ in range(40):
            x = rnd.randrange(LW); y = rnd.randrange(LH); r = rnd.randrange(1, 3)
            d.ellipse([x, y, x + r, y + r], outline=(140, 200, 230))
        for x in range(0, LW, 16):
            d.line([x, 0, x + 30, 160], fill=(34, 104, 144), width=3)
        grad(d, (196, 176, 120), (150, 130, 90), 360, LH)
    elif kind == 'desk':
        grad(d, (70, 74, 96), (46, 48, 66), 0, 200)
        d.rectangle([150, 30, 226, 120], fill=(36, 40, 56), outline=(20, 22, 30))
        d.rectangle([156, 36, 220, 112], fill=(120, 170, 210))
        for y in range(200, LH):
            d.line([0, y, LW, y], fill=(150, 104, 62) if (y // 9) % 2 else (140, 96, 56))
        for _ in range(80):
            x = rnd.randrange(LW); y = rnd.randrange(200, LH); d.line([x, y, x + 12, y], fill=(120, 80, 46))
    elif kind == 'deck':
        grad(d, (60, 90, 70), (40, 60, 50), 0, 180)
        for y in range(180, LH, 18):
            d.rectangle([0, y, LW, y + 16], fill=(156, 112, 70), outline=(100, 70, 40))
            for _ in range(10):
                x = rnd.randrange(LW); d.line([x, y + 4, x + 14, y + 5], fill=(130, 92, 56))
    elif kind == 'kitchen':
        grad(d, (150, 140, 128), (120, 112, 100), 0, 250)
        for x in range(0, LW, 20):
            for y in range(0, 250, 20): d.rectangle([x, y, x + 19, y + 19], outline=(134, 124, 112))
        d.rectangle([0, 250, LW, LH], fill=(90, 90, 100)); d.rectangle([0, 250, LW, 258], fill=(150, 150, 160))
    elif kind == 'storm':
        grad(d, (30, 30, 50), (60, 60, 80), 0, 300)
        for _ in range(14):
            x = rnd.randrange(-20, LW); y = rnd.randrange(10, 120); w = rnd.randrange(40, 90)
            d.ellipse([x, y, x + w, y + 24], fill=(70, 70, 90))
        grad(d, (40, 70, 40), (20, 40, 24), 300, LH)
    else:
        grad(d, (40, 40, 56), (20, 20, 30))
    return im


def arm(im, mark=None, rnd_seed=5):
    rnd = random.Random(rnd_seed)
    d = ImageDraw.Draw(im)
    top, bot = 236, 300
    d.polygon([(-5, top + 6), (LW + 5, top - 6), (LW + 5, bot - 4), (-5, bot + 8)], fill=(232, 176, 140), outline=(150, 96, 74))
    d.polygon([(-5, bot - 4), (LW + 5, bot - 16), (LW + 5, bot - 4), (-5, bot + 8)], fill=(206, 146, 114))
    d.line([(-5, top + 12), (LW + 5, top)], fill=(246, 204, 172))
    for _ in range(60):
        x = rnd.randrange(LW); y = rnd.randrange(top + 6, bot - 6)
        d.line([x, y, x + 2, y - 1], fill=(196, 140, 112))
    sx, sy = 120, 248
    if mark == 'dot':
        d.ellipse([sx - 6, sy - 3, sx + 6, sy + 3], fill=(236, 150, 132)); d.point((sx, sy), fill=(150, 50, 50))
    elif mark == 'bump':
        d.ellipse([sx - 7, sy - 5, sx + 7, sy + 4], fill=(240, 160, 140), outline=(210, 120, 110)); d.point((sx, sy - 1), fill=(160, 60, 60))
    elif mark == 'welts':
        for k in range(3):
            pts = [(40 + x, sy - 8 + 8 * k + 3 * math.sin(x / 9 + k)) for x in range(0, 160, 4)]
            d.line(pts, fill=(226, 150, 140), width=1)
    elif mark == 'line':
        d.line([sx - 14, sy + 2, sx + 14, sy - 2], fill=(214, 130, 120))
    elif mark == 'tan':
        d.polygon([(-5, top + 6), (LW + 5, top - 6), (LW + 5, bot - 4), (-5, bot + 8)], outline=(150, 96, 74))
        ov = Image.new('RGB', im.size, (190, 120, 80)); m = Image.new('L', im.size, 0)
        ImageDraw.Draw(m).polygon([(-5, top + 6), (LW + 5, top - 6), (LW + 5, bot - 4), (-5, bot + 8)], fill=70)
        im.paste(ov, (0, 0), m)
    elif mark == 'burn':
        ov = Image.new('RGB', im.size, (230, 70, 60)); m = Image.new('L', im.size, 0)
        ImageDraw.Draw(m).polygon([(-5, top + 6), (LW + 5, top - 6), (LW + 5, bot - 4), (-5, bot + 8)], fill=110)
        im.paste(ov, (0, 0), m)
    return im


def sprite(w, h, draw, scale=2):
    sp = Image.new('RGBA', (w, h), (0, 0, 0, 0)); draw(ImageDraw.Draw(sp))
    return sp.resize((w * scale, h * scale), Image.NEAREST)


def paste_c(im, sp, x, y):
    im.paste(sp, (int(x - sp.width / 2), int(y - sp.height / 2)), sp)


def bee_sprite(t, sting=0.0):
    def dr(d):
        x, y = 20, 17; flap = int(t * 40) % 2; w = (235, 245, 255)
        if flap: d.ellipse([x - 8, y - 12, x + 1, y - 3], fill=w, outline=(170, 190, 210)); d.ellipse([x - 1, y - 13, x + 8, y - 4], fill=w, outline=(170, 190, 210))
        else: d.ellipse([x - 10, y - 7, x - 1, y - 2], fill=w, outline=(170, 190, 210)); d.ellipse([x + 1, y - 7, x + 10, y - 2], fill=w, outline=(170, 190, 210))
        d.ellipse([x - 9, y - 4, x + 9, y + 5], fill=(244, 190, 40), outline=(40, 30, 20))
        for sx in (-3, 2): d.rectangle([x + sx, y - 3, x + sx + 2, y + 4], fill=(30, 24, 20))
        d.ellipse([x - 14, y - 3, x - 7, y + 4], fill=(30, 24, 20)); d.point((x - 12, y - 1), fill=(255, 255, 255))
        d.line([x + 9, y + 1, x + 9 + 2 * sting, y + 4 + 3 * sting], fill=(40, 30, 20))
    return sprite(40, 34, dr)


def mosquito_sprite(t, full=0.0):
    def dr(d):
        x, y = 20, 16; flap = int(t * 50) % 2
        d.ellipse([x - 9, y - 10 + flap * 2, x + 2, y - 4 + flap * 2], fill=(220, 235, 245), outline=(160, 180, 200))
        d.ellipse([x - 2, y - 11 + flap * 2, x + 9, y - 5 + flap * 2], fill=(220, 235, 245), outline=(160, 180, 200))
        ab = mix_c((70, 70, 80), (200, 40, 50), full)
        d.ellipse([x + 1, y - 2, x + 14 + int(3 * full), y + 3 + int(2 * full)], fill=ab, outline=(30, 30, 30))
        d.ellipse([x - 4, y - 3, x + 3, y + 3], fill=(60, 60, 70))
        d.ellipse([x - 8, y - 2, x - 3, y + 2], fill=(40, 40, 50))
        d.line([x - 8, y, x - 15, y + 5], fill=(30, 30, 30))
        for k in range(3): d.line([x - 2 + 3 * k, y + 2, x - 6 + 5 * k, y + 10], fill=(40, 40, 40))
    return sprite(40, 32, dr)


def mix_c(c1, c2, k):
    return tuple(int(lerp(a, b, clamp(k))) for a, b in zip(c1, c2))


def jelly_sprite(t):
    def dr(d):
        x, y = 20, 12
        d.pieslice([x - 13, y - 10, x + 13, y + 12], 180, 360, fill=(240, 170, 220), outline=(200, 110, 180))
        d.line([x - 13, y + 1, x + 13, y + 1], fill=(200, 110, 180))
        for k in range(6):
            pts = [(x - 10 + 4 * k + 2 * math.sin(t * 4 + k + j / 3), y + 2 + j) for j in range(0, 26, 2)]
            d.line(pts, fill=(250, 190, 230))
    return sprite(40, 40, dr)


def mouth_scene(item, phase, t, t_end_intro, healed=False):
    """Side profile of a face at the left with an item heading to the mouth."""
    im = background('kitchen'); d = ImageDraw.Draw(im)
    skin = (232, 176, 140); sh = (200, 140, 108)
    d.polygon([(0, 120), (70, 110), (96, 150), (112, 178), (100, 186), (106, 196), (96, 204), (100, 214), (88, 222), (80, 250), (60, 300), (0, 330)], fill=skin, outline=sh)
    d.polygon([(0, 70), (40, 60), (80, 70), (96, 100), (84, 112), (70, 104), (40, 110), (0, 130)], fill=(50, 34, 28))
    d.ellipse([22, 140, 42, 168], fill=(222, 164, 128), outline=sh); d.arc([26, 146, 38, 162], 90, 270, fill=sh)
    d.line([(56, 132), (74, 130)], fill=(60, 40, 30), width=2)
    d.ellipse([60, 140, 70, 147], fill=(255, 255, 255)); d.ellipse([64, 141, 70, 147], fill=(60, 40, 30))
    d.polygon([(96, 150), (116, 176), (100, 180)], fill=skin, outline=sh)
    d.ellipse([70, 168, 84, 178], fill=(236, 150, 130))
    open_k = 0.0
    if phase == 'intro':
        open_k = clamp(math.sin(clamp((t - 0.6) / 1.6) * math.pi)) if t < t_end_intro else 0.0
    d.polygon([(104, 200), (112, 200 + 6 * open_k), (100, 206 + 6 * open_k)], fill=(120, 40, 50))
    d.line([(98, 198), (110, 199)], fill=(190, 90, 90), width=2)
    d.line([(96, 207 + 6 * open_k), (106, 206 + 6 * open_k)], fill=(190, 90, 90), width=2)
    d.rectangle([0, 300, 70, LH], fill=(70, 90, 140))
    if phase == 'intro' and item:
        k = ease(clamp(t / 1.6))
        x = lerp(220, 112, k); y = lerp(150, 204, k)
        if t < 1.8:
            if item == 'gum':
                d.ellipse([x - 7, y - 5, x + 7, y + 5], fill=(250, 140, 190), outline=(200, 90, 140))
            elif item == 'seed':
                d.polygon([(x + 4, y - 14), (x + 40, y - 14), (x + 22, y + 16)], fill=(230, 60, 80), outline=(60, 140, 60))
                d.line([(x + 6, y - 13), (x + 38, y - 13)], fill=(90, 170, 80), width=3)
                for sx, sy in ((14, -6), (24, -4), (30, -8), (21, 4)): d.ellipse([x + sx, y + sy, x + sx + 2, y + sy + 3], fill=(30, 20, 20))
                d.ellipse([x - 2, y - 3, x + 2, y + 3], fill=(30, 20, 20))
            elif item == 'appleseed':
                d.ellipse([x + 8, y - 16, x + 40, y + 14], fill=(200, 30, 40), outline=(120, 20, 30))
                d.ellipse([x + 14, y - 10, x + 20, y - 4], fill=(240, 120, 120))
                d.line([(x + 24, y - 16), (x + 26, y - 24)], fill=(90, 60, 30), width=2)
                d.ellipse([x + 26, y - 26, x + 34, y - 20], fill=(80, 160, 70))
                d.ellipse([x - 2, y - 3, x + 2, y + 3], fill=(60, 36, 24))
            elif item == 'tomato':
                d.ellipse([x + 8, y - 14, x + 38, y + 14], fill=(220, 50, 40), outline=(140, 30, 25))
                d.ellipse([x + 14, y - 8, x + 19, y - 3], fill=(250, 140, 120))
                d.polygon([(x + 23, y - 18), (x + 17, y - 12), (x + 23, y - 14), (x + 29, y - 12)], fill=(70, 150, 60))
                d.ellipse([x - 2, y - 3, x + 2, y + 3], fill=(225, 205, 140))
            elif item == 'corn':
                d.ellipse([x + 8, y - 8, x + 44, y + 8], fill=(240, 200, 50), outline=(170, 120, 20))
                for kx in range(12, 42, 5):
                    for ky in (-4, 1): d.rectangle([kx + x, y + ky, kx + x + 3, y + ky + 3], fill=(255, 225, 90), outline=(200, 150, 30))
                d.polygon([(x + 40, y - 8), (x + 54, y - 14), (x + 50, y), (x + 54, y + 14), (x + 40, y + 8)], fill=(120, 170, 70))
                d.rectangle([x - 3, y - 3, x + 3, y + 3], fill=(250, 210, 60), outline=(190, 140, 20))
            elif item == 'chili':
                d.polygon([(x - 4, y + 6), (x + 8, y - 4), (x + 24, y - 9), (x + 38, y - 8), (x + 38, y + 3), (x + 22, y + 6)], fill=(225, 40, 30), outline=(130, 20, 15))
                d.line([(x + 12, y - 3), (x + 30, y - 6)], fill=(255, 150, 120), width=2)
                d.polygon([(x + 36, y - 10), (x + 43, y - 8), (x + 43, y + 2), (x + 36, y + 5)], fill=(70, 150, 60))
                d.line([(x + 42, y - 4), (x + 52, y - 10)], fill=(70, 150, 60), width=2)
            elif item == 'icecream':
                d.polygon([(x + 6, y), (x + 40, y - 10), (x + 40, y + 10)], fill=(214, 160, 90), outline=(150, 100, 50))
                d.ellipse([x - 8, y - 10, x + 12, y + 10], fill=(250, 220, 230), outline=(220, 170, 190))
            elif item == 'coffee':
                d.rectangle([x + 2, y - 10, x + 26, y + 16], fill=(240, 240, 240), outline=(150, 150, 150))
                d.arc([x + 22, y - 4, x + 34, y + 8], -90, 90, fill=(150, 150, 150), width=2)
                for k2 in range(3): d.line([x + 8 + 6 * k2, y - 14, x + 10 + 6 * k2, y - 24 + 3 * math.sin(t * 5 + k2)], fill=(220, 220, 230))
    if phase == 'outro' and healed:
        d.line([(96, 197), (104, 194), (110, 197)], fill=(190, 90, 90), width=2)
    return im
