"""Skin cross-section kit: stings, bites, cuts, burns, splinters.

params: bg (garden|beach|sea|desk|deck), actor (bee|jelly|mosquito|paper|sun|splinter),
        object (stinger|tentacle|proboscis|blade|splinter|uv), venom (rgb), mark (outro mark)
elements: object, abdomen, barbs, sac, fire, probe, draw, venom, damage, nerve, mast, red, swell,
          wbc, gap, bleed, clot, newcells, dna, apoptosis, melanin, peel, bacteria, pus, push
"""
import math, random
import numpy as np
from PIL import Image, ImageDraw
from core import WS, LW, LH, seg, ease, lerp, clamp, mix
from kits import scenes as SC

SURF, EPI, DER = 46, 72, 160
TX = 112
NERVE = [(12, DER + 30), (40, DER - 4), (70, 128), (96, 104), (106, 84)]
VESSELS = [128, 148]
MAST = [(84, 96), (140, 98), (70, 120), (150, 124), (124, 116)]


def build_base():
    rnd = random.Random(7)
    im = Image.new('RGB', (WS, WS), (24, 30, 44)); d = ImageDraw.Draw(im)
    d.rectangle([0, EPI, WS, DER], fill=(196, 78, 88))
    for _ in range(420):
        x = rnd.randrange(WS); y = rnd.randrange(EPI + 4, DER)
        c = rnd.choice([(224, 116, 122), (168, 58, 72), (214, 98, 106)]); L = rnd.randrange(4, 10); a = rnd.uniform(-0.5, 0.5)
        d.line([x, y, x + L * math.cos(a), y + L * math.sin(a)], fill=c)
    for x in range(WS):
        d.line([x, EPI - 6, x, EPI + int(4 * math.sin(x / 7.0))], fill=(232, 182, 160))
    d.rectangle([0, SURF, WS, EPI - 7], fill=(232, 182, 160))
    for row, y in enumerate(range(SURF + 4, EPI, 6)):
        off = (row % 2) * 4
        for x in range(-8 + off, WS, 8):
            d.rectangle([x, y, x + 7, y + 5], outline=(204, 146, 126)); d.point((x + 3, y + 2), fill=(170, 110, 100))
    d.rectangle([0, SURF, WS, SURF + 3], fill=(246, 216, 192))
    for x in range(0, WS, 9): d.line([x, SURF + 1, x + 5, SURF + 1], fill=(220, 186, 166))
    d.rectangle([0, DER, WS, WS], fill=(190, 140, 50))
    for _ in range(70):
        cx = rnd.randrange(WS); cy = rnd.randrange(DER + 4, WS); r = rnd.randrange(6, 11)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(242, 202, 92), outline=(176, 124, 40)); d.point((cx - r // 3, cy - r // 3), fill=(252, 232, 150))
    fx = 190
    d.rectangle([fx - 5, SURF, fx + 5, DER + 14], fill=(214, 150, 130), outline=(150, 90, 80))
    d.ellipse([fx - 8, DER + 6, fx + 8, DER + 22], fill=(214, 150, 130), outline=(150, 90, 80))
    d.line([fx, 0, fx, DER + 14], fill=(50, 34, 30), width=2)
    return im


BASE = None


class Skin:
    iris_point = (120, 248)

    def __init__(self, tl, P):
        global BASE
        if BASE is None: BASE = build_base()
        self.tl, self.P = tl, P
        self.obj = P.get('object', 'stinger')
        self.vcol = tuple(P.get('venom', (186, 110, 255)))
        rnd = random.Random(3)
        self.site = tuple(P.get('site', (TX, SURF + 52)))
        pts = P.get('venom_pts') or ([[TX - 60 + 30 * k, SURF + 26] for k in range(5)] if self.obj == 'tentacle' else [[TX, SURF + 58]])
        self.vpts = [tuple(p) for p in pts]
        self.venom = []
        for i in range(170):
            ang = rnd.uniform(0, 6.28); rr = abs(rnd.gauss(0, 1)) * 26 + 3
            self.venom.append((rr * math.cos(ang) * 1.4, rr * math.sin(ang) * 0.9, rnd.uniform(0, 1), rnd.random(), i % len(self.vpts)))
        self.damage = [(rnd.gauss(0, 18), rnd.gauss(0, 10), rnd.random()) for _ in range(26)]
        self.fluid = [(rnd.gauss(TX, 34), rnd.uniform(EPI, DER - 4), rnd.random()) for _ in range(160)]
        self.wbc = [(rnd.uniform(40, 190), rnd.choice(VESSELS), self.site[0] + rnd.gauss(0, 20), self.site[1] + rnd.gauss(0, 12), rnd.random()) for _ in range(12)]
        self.bact = [(rnd.gauss(0, 14), rnd.gauss(0, 10), rnd.random(), rnd.random() * 6) for _ in range(40)]
        self.dna = [(rnd.randrange(30, 200), rnd.randrange(SURF + 6, EPI - 10), rnd.random()) for _ in range(9)]
        self.apo = [(rnd.randrange(0, 29) * 8 + (4 if rnd.random() < 0.5 else 0), SURF + 4 + 6 * rnd.randrange(0, 3), rnd.random()) for _ in range(22)]
        self.mel = [(rnd.randrange(WS), rnd.randrange(EPI - 16, EPI - 6), rnd.random()) for _ in range(140)]

    def shake(self, t):
        for n in ('object', 'fire', 'gap'):
            t0 = self.tl.t0(n)
            if t0 + 0.75 < t < t0 + 1.0: return int(math.sin(t * 90) * 2)
        return 0

    # ------------------------------------------------------------ object position helpers
    def tip(self, t):
        tl = self.tl
        ent = seg(t, tl.t0('object'), tl.t0('object') + 0.9)
        out = tl.fall('object', t, 1.1)
        if self.obj in ('stinger', 'proboscis'):
            dep = lerp(-10, 58, ent)
            return (TX + 30 * out, SURF + dep - 90 * out)
        if self.obj == 'splinter':
            push = tl.p('push', t, 1.8, 0.1) if not tl.has('push') or t < tl.t1('object') else 1.0
            dep = lerp(-20, 56, ent) - 34 * tl.rise('push', t, 1.8) - 60 * out
            return (TX + 10 - 20 * (1 - ent), SURF + dep)
        return (TX, SURF + 20)

    def anchor(self, n, t):
        tl = self.tl; tx, ty = self.tip(t)
        A = {'surf': (TX + 2, SURF), 'surf_r': (TX + 40, SURF - 2), 'tip': (tx, ty), 'shaft': (tx + 3, ty - 26),
             'barb': (tx + 4, ty - 18), 'abdomen': (TX + 14, 10), 'sac': (tx + 9, ty - 74), 'site': (self.site[0] + 12, self.site[1] + 2),
             'nerve': NERVE[2], 'mast': MAST[3], 'vessel': (60, VESSELS[0]), 'fluid': (TX + 40, 100), 'wbc': (self.site[0] + 18, self.site[1] - 6),
             'tentacle': (TX + 50, SURF - 8), 'thread': (TX - 30, SURF + 18), 'gap': (TX + 3, SURF + 10), 'epi': (150, SURF + 14),
             'dna': (self.dna[1][0], self.dna[1][1]), 'melanin': (160, EPI - 10), 'peel': (150, SURF - 6), 'bact': (tx + 10, ty - 6), 'pus': (tx + 8, ty + 4),
             'bead': (TX + 6, SURF - 6)}
        return A[n]

    # ------------------------------------------------------------ world
    def world(self, t):
        tl, P = self.tl, self.P
        im = BASE.copy(); d = ImageDraw.Draw(im, 'RGBA')
        tx, ty = self.tip(t)
        red = tl.p('red', t, 1.4, 2.5)
        if red > 0: d.rectangle([0, SURF, WS, DER], fill=(255, 30, 40, int(70 * red)))
        for vy in VESSELS:
            w = 6 + 5 * red
            d.line([0, vy, WS, vy], fill=(120, 20, 36), width=int(w + 4)); d.line([0, vy, WS, vy], fill=(214, 46, 62), width=int(w))
            for x in range(int((t * 30) % 14) - 14, WS, 14): d.ellipse([x, vy - 2, x + 4, vy + 2], fill=(150, 16, 30))
        # melanin
        mel = tl.p('melanin', t, 2.0, 2.0)
        for (x, y, k) in self.mel:
            if k < mel: d.rectangle([x, y, x + 1, y + 1], fill=(110, 60, 30))
        # dna damage
        dn = tl.p('dna', t, 1.0, 1.5)
        if dn > 0:
            for i, (x, y, k) in enumerate(self.dna):
                if k > dn: continue
                for j in range(8):
                    yy = y + j; o = 2 * math.sin(j * 0.9 + t * 3)
                    if j in (3, 4): continue
                    d.point((x + o, yy), fill=(120, 220, 255)); d.point((x - o, yy), fill=(255, 120, 200))
                d.point((x + 3, y + 3), fill=(255, 255, 120)); d.point((x - 3, y + 4), fill=(255, 255, 120))
        apo = tl.p('apoptosis', t, 1.6, 2.0)
        for (x, y, k) in self.apo:
            if k < apo: d.rectangle([x + 1, y + 1, x + 6, y + 4], fill=(90, 50, 50)); d.point((x + 3, y + 2), fill=(40, 20, 20))
        # nerve
        fire = tl.p('nerve', t, 0.4, 1.5)
        pulse = 0.5 + 0.5 * math.sin(t * 18)
        nc = mix((70, 170, 160), (255, 224, 70), fire * (0.6 + 0.4 * pulse))
        d.line(NERVE, fill=(30, 70, 70), width=5); d.line(NERVE, fill=nc, width=3)
        bx, by = NERVE[-1]
        for k in range(3): d.line([bx, by, bx - 6 + 6 * k, by - 8], fill=nc, width=1)
        if fire > 0.3:
            n = len(NERVE) - 1
            for k in range(3):
                q = 1 - ((t * 1.6 + k / 3) % 1.0); p = q * n; i = min(int(p), n - 1); f = p - i
                x = lerp(NERVE[i][0], NERVE[i + 1][0], f); y = lerp(NERVE[i][1], NERVE[i + 1][1], f)
                d.rectangle([x - 2, y - 2, x + 2, y + 2], fill=(255, 255, 200))
        # mast cells
        burst = tl.rise('mast', t, 1.6); gone = tl.fall('mast', t, 1.0)
        for j, (mx, my) in enumerate(MAST):
            r = 6 - 2 * burst
            d.ellipse([mx - r, my - r, mx + r, my + r], fill=(120, 78, 160), outline=(70, 40, 100))
            rr = random.Random(j)
            for g in range(14):
                a = rr.uniform(0, 6.28); dist = rr.uniform(0, 4) + burst * rr.uniform(8, 26)
                if burst > 0 and gone > 0.5: continue
                col = (210, 170, 240) if burst < 0.2 else (110, 200, 255)
                x = mx + dist * math.cos(a); y = my + dist * math.sin(a)
                d.point((x, y), fill=col); d.point((x + 1, y), fill=col)
        # damage
        dmg = tl.p('damage', t, 1.6, 2.5)
        for (dx, dy, k) in self.damage:
            if k < dmg:
                x = self.site[0] + dx; y = self.site[1] + dy
                d.rectangle([x - 3, y - 2, x + 3, y + 2], fill=(90, 20, 30)); d.point((x - 2, y - 3), fill=(250, 220, 220)); d.point((x + 3, y + 2), fill=(250, 220, 220))
        # paper-cut gap
        gp = tl.p('gap', t, 0.5, 0.01) * (1 - tl.rise('newcells', t, 3.0))
        if gp > 0:
            w = 3 + 4 * tl.rise('gap', t, 2.5) - 2 * tl.rise('clot', t, 1.5)
            w *= gp
            d.polygon([(TX - w, SURF), (TX + w, SURF), (TX, SURF + 22 * gp)], fill=(70, 16, 24))
        clot = tl.p('clot', t, 1.2, 1.5)
        if clot > 0:
            rr = random.Random(9)
            for _ in range(int(40 * clot)):
                x = TX + rr.gauss(0, 4); y = SURF + rr.uniform(0, 18); d.point((x, y), fill=(255, 230, 120))
            for _ in range(int(8 * clot)):
                x = TX + rr.gauss(0, 4); y = SURF + rr.uniform(0, 18); d.line([x - 4, y, x + 4, y + rr.uniform(-3, 3)], fill=(250, 250, 240))
        bl = tl.p('bleed', t, 1.0, 1.5)
        if bl > 0:
            r = 2 + 3 * bl
            d.ellipse([TX + 2 - r, SURF - 2 * r, TX + 2 + r, SURF + 1], fill=(200, 20, 40), outline=(120, 10, 20))
        nc2 = tl.p('newcells', t, 2.5, 3.0)
        if nc2 > 0:
            rr = random.Random(4)
            for _ in range(int(30 * nc2)):
                x = TX + rr.gauss(0, 10); y = rr.uniform(SURF + 2, EPI - 4)
                d.rectangle([x, y, x + 4, y + 3], fill=(250, 170, 170), outline=(220, 120, 130))
        # fluid
        fl = tl.p('swell', t, 1.6, 2.5)
        for (fx, fy, k) in self.fluid:
            if k < fl: d.ellipse([fx, fy, fx + 3, fy + 3], fill=(150, 214, 255, 230))
        # bacteria / pus
        ba = tl.p('bacteria', t, 1.5, 2.0)
        for (bx2, by2, k, ph) in self.bact:
            if k < ba:
                x = tx + bx2 + math.sin(t * 2 + ph); y = ty - 10 + by2
                d.line([x, y, x + 3, y + 1], fill=(90, 200, 90), width=2)
        pus = tl.p('pus', t, 1.6, 2.0)
        if pus > 0:
            r = 4 + 10 * pus
            d.ellipse([tx - r, ty - r * 0.8, tx + r, ty + r * 0.6], fill=(245, 235, 180, int(220 * pus)), outline=(220, 200, 120))
        # venom
        rel = tl.rise('venom', t, 6.0 if self.obj == 'stinger' else 3.0)
        left = 1 - tl.fall('venom', t, 3.5)
        for (vx, vy, k, s, pi) in self.venom:
            if k < rel and s < left:
                g = ease((rel - k) * 3); ox, oy = self.vpts[pi]
                x = ox + vx * g; y = oy + vy * g + 4 * math.sin(t * 2 + s * 6)
                col = self.vcol if s < 0.5 else tuple(int(c * 0.8) for c in self.vcol)
                d.rectangle([x, y, x + 1, y + 1], fill=col)
        # white cells
        wb = tl.p('wbc', t, 1.8, 1.7)
        if wb > 0:
            t0 = tl.t0('wbc')
            for (sx, sy, ex, ey, k) in self.wbc:
                g = ease(clamp((t - t0 - k * 0.8) / 1.6))
                x = lerp(sx, ex, g) + 2 * math.sin(t * 3 + k * 9); y = lerp(sy, ey, g); a = int(255 * wb)
                d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=(236, 230, 255, a), outline=(150, 140, 200, a))
                d.ellipse([x - 3, y - 2, x, y + 1], fill=(130, 90, 190, a)); d.ellipse([x, y - 1, x + 3, y + 2], fill=(130, 90, 190, a))
        # objects
        self.draw_object(d, t, tx, ty)
        # peel
        pe = tl.p('peel', t, 2.0, 1.2)
        if pe > 0:
            band = im.crop((0, SURF, WS, SURF + 6))
            d.rectangle([0, SURF, WS, SURF + 5], fill=(240, 196, 176))
            lift = int(10 * pe)
            curl = band.rotate(-6 * pe, expand=False)
            im.paste(curl, (0, SURF - lift))
            d.rectangle([0, SURF - lift - 1, WS, SURF - lift], fill=(250, 236, 220))
        # swelling warp
        sw = fl * 12
        arr = np.array(im)
        if sw > 0.5:
            out = arr.copy(); xs = np.arange(WS); bump = sw * np.exp(-((xs - TX) / 46.0) ** 2); ys = np.arange(DER)
            for x in xs:
                b = int(round(bump[x]))
                if b <= 0: continue
                src = np.clip((ys + b * (1 - ys / DER)).astype(int), 0, WS - 1); out[:DER, x] = arr[:, x][src]
            arr = out
        return Image.fromarray(arr)

    def draw_object(self, d, t, tx, ty):
        tl, o = self.tl, self.obj
        if not tl.has('object'): return
        gone = tl.fall('object', t, 1.1)
        if t < tl.t0('object') - 0.3 or gone >= 1: return
        if o in ('stinger', 'proboscis'):
            ch = tl.rise('object', t, 0.9) * (1 - tl.fall('object', t, 3.0))
            if ch > 0: d.line([TX, SURF, TX, SURF + 58 * ch], fill=(110, 30, 40), width=3)
        if o == 'stinger':
            top = ty - 66
            d.polygon([(tx, ty), (tx - 2, ty - 8), (tx - 3, top), (tx + 3, top), (tx + 2, ty - 8)], fill=(176, 104, 40), outline=(90, 48, 16))
            hk = tl.rise('barbs', t, 0.6)
            for b in range(6, 48, 6):
                y = ty - b; e = 1 + 2 * hk
                d.polygon([(tx - 2.5, y), (tx - 2.5 - e, y + 3), (tx - 2.5, y - 2)], fill=(120, 64, 22))
                d.polygon([(tx + 2.5, y), (tx + 2.5 + e, y + 3), (tx + 2.5, y - 2)], fill=(120, 64, 22))
            d.line([tx, ty - 2, tx, top], fill=(220, 150, 70))
            sac = tl.rise('sac', t, 0.8)
            if sac > 0:
                pump = 1 + 0.18 * math.sin(t * 14) * (1 - tl.rise('venom', t, 6.0))
                empt = 1 - 0.45 * tl.rise('venom', t, 6.0); rx = 9 * pump * empt; ry = 11 * pump * empt; cy = top - 8
                d.ellipse([tx - rx, cy - ry, tx + rx, cy + ry], fill=(220, 190, 240, 230), outline=(140, 100, 170))
                d.ellipse([tx - rx * 0.6, cy - ry * 0.5, tx + rx * 0.6, cy + ry * 0.7], fill=(160, 90, 230))
                d.rectangle([tx - 6, top - 2, tx + 6, top + 3], fill=(226, 120, 130), outline=(150, 60, 70))
            tear = tl.fall('abdomen', t, 1.0)
            if tl.has('abdomen') and tear < 1:
                ay = top - 30 - 120 * tear; ax = tx - 4 * tear
                for k, col in enumerate([(244, 190, 40), (30, 24, 20)] * 3):
                    d.ellipse([ax - 26 + k, ay - 34 + k * 9, ax + 26 - k, ay + 6 + k * 9], fill=col)
                d.ellipse([ax - 18, ay + 22, ax + 18, ay + 46], fill=(30, 24, 20)); d.ellipse([ax - 10, ay + 34, ax + 10, ay + 52], fill=(244, 190, 40))
                if 0 < tear < 0.6:
                    for k in range(4): d.line([tx - 4 + 3 * k, top - 2, ax - 6 + 4 * k, ay + 50], fill=(230, 140, 150), width=1)
        elif o == 'proboscis':
            wig = 4 * math.sin(t * 9) * tl.p('probe', t, 0.3, 0.5)
            top = SURF - 4 - 110 * tl.fall('abdomen', t, 1.0)
            d.line([tx + wig, ty, tx + 1, top], fill=(50, 40, 40), width=3)
            d.line([tx + wig, ty, tx + 1, top], fill=(120, 100, 90), width=1)
            dr = tl.p('draw', t, 0.5, 0.3)
            if dr > 0:
                for k in range(8):
                    y = ty - ((t * 60 + k * 9) % 70); d.rectangle([tx - 1, y, tx + 1, y + 2], fill=(220, 30, 40))
            sl = tl.p('saliva', t, 0.5, 2.0)
            if sl > 0:
                rr = random.Random(2)
                for _ in range(int(50 * sl)):
                    d.point((tx + rr.gauss(0, 8 * sl + 1), ty + rr.gauss(0, 5 * sl + 1)), fill=self.vcol)
            if tl.has('abdomen'):
                tear = tl.fall('abdomen', t, 1.0); full = tl.rise('draw', t, 4.0)
                ox, oy = 110 * tear, -110 * tear
                hx, hy = tx + 1 + ox, SURF - 6 + oy
                for k in range(3):
                    d.line([hx + 6 + 6 * k, hy - 4, hx - 14 + 8 * k, SURF + 1 + oy], fill=(40, 40, 40), width=1)
                    d.line([hx + 10 + 6 * k, hy - 4, hx + 28 + 8 * k, SURF + 1 + oy], fill=(40, 40, 40), width=1)
                ab = mix((80, 80, 90), (200, 30, 40), full)
                for j in range(6):
                    cx_ = hx + 18 + j * 7; cy_ = hy - 14 - j * 4; r = 6 + 2 * full + (1 if j in (2, 3) else 0)
                    d.ellipse([cx_ - r, cy_ - r, cx_ + r, cy_ + r], fill=ab, outline=(20, 20, 20))
                    d.line([cx_ - r + 2, cy_ + 2, cx_ + r - 2, cy_ - 2], fill=(40, 40, 46))
                d.ellipse([hx + 2, hy - 16, hx + 20, hy], fill=(70, 70, 80), outline=(20, 20, 20))
                d.ellipse([hx - 6, hy - 6, hx + 6, hy + 4], fill=(50, 50, 60), outline=(20, 20, 20))
                d.point((hx - 2, hy - 2), fill=(200, 60, 60))
                fl = int(t * 40) % 2
                d.ellipse([hx + 4, hy - 34 - 4 * fl, hx + 34, hy - 18], fill=(220, 235, 245, 160), outline=(160, 180, 200))
        elif o == 'tentacle':
            sl = 140 * gone
            y = SURF - 7
            d.rounded_rectangle([-10 + sl, y - 6, WS + 10 + sl, y + 6], 6, fill=(250, 190, 230, 210), outline=(210, 120, 190))
            fr = tl.rise('fire', t, 0.25)
            for k in range(14):
                x = 6 + k * 17 + sl
                d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(255, 240, 250), outline=(190, 110, 170))
                if fr > 0 and k % 3 == 1 and gone < 0.3:
                    dep = 30 * fr
                    d.line([x, y + 3, x - 2, y + 6 + dep], fill=(255, 250, 255))
                    d.point((x - 2, y + 6 + dep), fill=(255, 255, 120))
        elif o == 'blade':
            k = tl.rise('object', t, 0.9)
            if k < 1:
                x = lerp(-80, WS + 40, k)
                d.polygon([(x - 120, SURF - 30), (x, SURF - 30), (x + 4, SURF + 18), (x - 116, SURF + 18)], fill=(250, 250, 244), outline=(180, 180, 170))
                for j in range(4): d.line([x - 110, SURF - 20 + 9 * j, x - 10, SURF - 20 + 9 * j], fill=(190, 200, 230))
        elif o == 'splinter':
            ang = 0.45
            L = 70
            ex, ey = tx - L * math.sin(ang), ty - L * math.cos(ang)
            d.polygon([(tx, ty), (ex - 4, ey), (ex + 4, ey + 2)], fill=(170, 120, 70), outline=(100, 66, 36))
            d.line([tx - 2, ty - 6, ex, ey + 1], fill=(200, 150, 96))
        elif o == 'uv':
            a = tl.p('object', t, 0.6, 1.0)
            if a > 0:
                for k in range(9):
                    x0 = 10 + k * 26 + 6 * math.sin(k)
                    ph = (t * 1.5 + k * 0.37) % 1.0
                    y1 = lerp(0, SURF + 16 + (k % 3) * 8, ph)
                    pts = [(x0 + 4 * (j % 2), y) for j, y in enumerate(range(0, int(y1), 6))]
                    if len(pts) > 1: d.line(pts, fill=(190, 120, 255, int(230 * a)), width=2)

    # ------------------------------------------------------------ outside
    def outside(self, t, phase):
        P = self.P
        im = SC.background(P.get('bg', 'garden'))
        if phase == 'outro':
            return SC.arm(im, P.get('mark', 'dot'))
        SC.arm(im, None)
        actor = P.get('actor', 'bee'); ti = self.tl.intro
        k = ease(clamp(t / (ti - 1.2)))
        bx, by = lerp(270, 128, k), lerp(40, 226, k) + 18 * math.sin(t * 6) * (1 - k)
        if actor == 'bee':
            sting = seg(t, ti - 1.0, ti - 0.7)
            SC.paste_c(im, SC.bee_sprite(t, sting), bx + (1 if int(t * 60) % 2 and t > ti - 0.8 else 0), by - 6)
        elif actor == 'mosquito':
            SC.paste_c(im, SC.mosquito_sprite(t), bx, by - 4)
        elif actor == 'jelly':
            jx, jy = lerp(260, 140, k), lerp(120, 200, k)
            SC.paste_c(im, SC.jelly_sprite(t), jx, jy)
        elif actor == 'paper':
            d = ImageDraw.Draw(im); x = lerp(-140, 150, ease(clamp(t / (ti - 0.8))))
            d.polygon([(x - 120, 150), (x, 150), (x + 6, 244), (x - 114, 244)], fill=(250, 250, 244), outline=(170, 170, 160))
            for j in range(8): d.line([x - 106, 166 + 10 * j, x - 10, 166 + 10 * j], fill=(190, 200, 230))
        elif actor == 'sun':
            d = ImageDraw.Draw(im, 'RGBA')
            for j in range(10):
                x0 = 10 + j * 25; ph = (t * 0.9 + j * 0.3) % 1
                d.line([x0 + 60, 40, x0 + 60 - 60 * ph, 40 + 200 * ph], fill=(255, 240, 150, 160), width=2)
        elif actor == 'splinter':
            d = ImageDraw.Draw(im)
            d.rectangle([0, 320, LW, 360], fill=(156, 112, 70), outline=(100, 70, 40))
            sk = ease(clamp(t / (ti - 1.0)))
            sx, sy = lerp(200, 124, sk), lerp(330, 250, sk)
            d.polygon([(sx, sy), (sx + 22, sy + 8), (sx + 20, sy + 12)], fill=(170, 120, 70), outline=(100, 66, 36))
        return im
