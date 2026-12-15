"""Body kits beyond skin: gut (path), joint, head, bone, synapse."""
import math, random
import numpy as np
from PIL import Image, ImageDraw
from core import WS, LW, LH, seg, ease, lerp, clamp, mix
from kits import scenes as SC


def speckle(d, box, cols, n, seed, size=(2, 2)):
    rnd = random.Random(seed); x0, y0, x1, y1 = box
    for _ in range(n):
        x = rnd.randrange(x0, x1); y = rnd.randrange(y0, y1)
        d.rectangle([x, y, x + size[0] - 1, y + size[1] - 1], fill=rnd.choice(cols))


class Base:
    iris_point = (120, 220)
    rim = (240, 200, 176)

    def __init__(self, tl, P):
        self.tl, self.P = tl, P
        self.base = self.build()

    def shake(self, t):
        for n in self.P.get('shake_on', []):
            t0 = self.tl.t0(n)
            if t0 + 0.2 < t < t0 + 0.5: return int(math.sin(t * 90) * 2)
        return 0


# ====================================================================== GUT
class Gut(Base):
    iris_point = (104, 230)
    WP = {'mouth': (117, -12), 'esoph': (117, 40), 'stomach': (142, 92), 'small': (120, 150), 'small2': (96, 170),
          'cecum': (64, 196), 'colon_up': (62, 130), 'colon_across': (170, 116), 'colon_down': (178, 196), 'exit': (117, 240)}
    ROUTE = ['mouth', 'esoph', 'stomach', 'small', 'small2', 'cecum', 'colon_up', 'colon_across', 'colon_down', 'exit']

    def build(self):
        im = Image.new('RGB', (WS, WS), (40, 26, 36)); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, WS, WS], fill=(196, 120, 110))
        speckle(d, (0, 0, WS, WS), [(186, 110, 100), (206, 130, 118)], 600, 1)
        # colon frame
        d.line([(64, 200), (60, 116), (176, 112), (180, 210), (140, 222), (117, 236)], fill=(120, 70, 60), width=22)
        d.line([(64, 200), (60, 116), (176, 112), (180, 210), (140, 222), (117, 236)], fill=(210, 150, 120), width=16)
        for y in range(120, 200, 8):
            d.line([54, y, 70, y], fill=(180, 120, 96)); d.line([172, y, 188, y], fill=(180, 120, 96))
        # small intestine coil
        rnd = random.Random(4)
        pts = [(118, 120)]
        for k in range(26):
            pts.append((lerp(84, 160, (math.sin(k * 1.3) + 1) / 2), 128 + k * 2.6))
        d.line(pts, fill=(150, 80, 80), width=12, joint='curve'); d.line(pts, fill=(236, 156, 150), width=8, joint='curve')
        # esophagus + stomach
        d.line([(117, 0), (117, 60), (128, 76)], fill=(150, 80, 80), width=12); d.line([(117, 0), (117, 60), (128, 76)], fill=(230, 150, 140), width=7)
        d.ellipse([110, 64, 182, 118], fill=(150, 70, 80)); d.ellipse([114, 68, 178, 114], fill=(214, 110, 120))
        for k in range(6): d.arc([120 + 4 * k, 74 + 3 * k, 172 - 4 * k, 110 - 2 * k], 20, 160, fill=(190, 90, 104))
        # liver hint
        d.pieslice([40, 50, 120, 120], 180, 360, fill=(140, 50, 50)); d.pieslice([44, 54, 116, 116], 180, 360, fill=(160, 64, 62))
        return im

    def pos(self, t):
        tl = self.tl
        cur = 'mouth'; t_at = -1; prev = 'mouth'
        for tb, b in zip(tl.tb, tl.beats):
            if 'at' in b and t >= tb: prev, cur, t_at = cur, b['at'], tb
        i0, i1 = self.ROUTE.index(prev), self.ROUTE.index(cur)
        k = ease(clamp((t - t_at) / 1.6))
        f = lerp(i0, i1, k); i = min(int(f), len(self.ROUTE) - 2); r = f - i
        a, b = self.WP[self.ROUTE[i]], self.WP[self.ROUTE[i + 1]]
        return lerp(a[0], b[0], r), lerp(a[1], b[1], r)

    def anchor(self, n, t):
        x, y = self.pos(t)
        return {'gum': (x + 6, y - 4), 'stomach': (170, 84), 'small': (150, 150), 'colon': (176, 150), 'vessel': (100, 140)}.get(n, (x, y))

    def world(self, t):
        tl = self.tl; im = self.base.copy(); d = ImageDraw.Draw(im, 'RGBA')
        ac = tl.p('acid', t, 1.0, 1.5)
        if ac > 0:
            rr = random.Random(int(t * 8))
            for _ in range(int(30 * ac)):
                x = rr.randrange(120, 174); y = rr.randrange(80, 110); d.ellipse([x, y, x + 3, y + 3], outline=(180, 255, 120))
        x, y = self.pos(t)
        sq = 1 + 0.2 * math.sin(t * 6)
        shrink = 1 - 0.2 * tl.rise('absorb', t, 2.0)
        r = 7 * shrink
        if self.P.get('item', 'gum') == 'tomato':
            r = 4
            d.ellipse([x - r, y - r * 0.8, x + r, y + r * 0.8], fill=(225, 205, 140), outline=(150, 130, 80))
        elif self.P.get('item', 'gum') == 'coffee':
            d.ellipse([x - r * sq, y - r / sq, x + r * sq, y + r / sq], fill=(120, 72, 40), outline=(70, 40, 20))
            d.point((x - 2, y - 2), fill=(200, 150, 110))
        elif self.P.get('item', 'gum') == 'corn':
            r = 5 * shrink + 1
            d.polygon([(x - r, y - r), (x + r, y - r), (x + r * 0.7, y + r), (x - r * 0.7, y + r)], fill=(250, 210, 60), outline=(190, 140, 20))
            d.point((x - 1, y - r + 2), fill=(255, 245, 170))
        elif self.P.get('item', 'gum') == 'chili':
            d.ellipse([x - r * sq, y - r * 0.7 / sq, x + r * sq, y + r * 0.7 / sq], fill=(235, 50, 30), outline=(130, 20, 15))
            d.point((x - 2, y - 2), fill=(255, 190, 120))
        elif self.P.get('item', 'gum') in ('seed', 'appleseed'):
            r = 5
            d.ellipse([x - r * 0.7, y - r, x + r * 0.7, y + r], fill=(40, 30, 28), outline=(20, 14, 12))
            d.point((x - 1, y - 2), fill=(140, 120, 100))
        else:
            d.ellipse([x - r * sq, y - r / sq, x + r * sq, y + r / sq], fill=(250, 140, 190), outline=(190, 80, 130))
            d.point((x - 2, y - 2), fill=(255, 220, 240))
        ab = tl.p('absorb', t, 1.0, 1.5)
        if ab > 0:
            rr = random.Random(5)
            for k in range(14):
                ph = (t * 0.8 + k / 14) % 1
                px = x + rr.uniform(-6, 6) + 30 * ph * rr.choice([-1, 1]); py = y - 40 * ph
                d.rectangle([px, py, px + 1, py + 1], fill=(255, 255, 160, int(255 * (1 - ph) * ab)))
        return im

    def outside(self, t, phase):
        return SC.mouth_scene(self.P.get('item', 'gum'), phase, t, self.tl.intro - 1.4)


# ====================================================================== JOINT
class Joint(Base):
    iris_point = (150, 250)
    rim = (240, 220, 200)

    def build(self):
        im = Image.new('RGB', (WS, WS), (210, 150, 130)); d = ImageDraw.Draw(im)
        speckle(d, (0, 0, WS, WS), [(200, 138, 118), (220, 160, 140)], 500, 2)
        return im

    def gap(self, t):
        tl = self.tl
        return 4 + 9 * tl.rise('pull', t, 0.5) - 9 * tl.rise('release', t, 0.8)

    def anchor(self, n, t):
        g = self.gap(t)
        return {'bone_l': (60, 117), 'bone_r': (190, 117), 'fluid': (117 + g / 2, 150), 'bubble': (126, 112), 'cart': (117 - g / 2 - 4, 90), 'capsule': (117, 62)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy(); d = ImageDraw.Draw(im, 'RGBA')
        g = self.gap(t); cx = 117; cy = 117
        lx = cx - g / 2; rx = cx + g / 2
        # capsule
        d.rounded_rectangle([lx - 46, 56, rx + 46, 178], 40, fill=(250, 226, 150), outline=(170, 120, 90), width=3)
        # fluid gas dots
        gas = 1 - tl.rise('bubble', t, 0.2) + tl.rise('dissolve', t, 3.0)
        rr = random.Random(8)
        for _ in range(int(60 * clamp(gas))):
            x = rr.uniform(lx - 30, rx + 30); y = rr.uniform(66, 168)
            d.point((x + math.sin(t * 2 + y), y), fill=(255, 255, 255))
        # bones
        for side in (-1, 1):
            ex = lx if side < 0 else rx
            box = [ex - 160, 76, ex - 6, 158] if side < 0 else [ex + 6, 76, ex + 160, 158]
            d.rectangle(box, fill=(240, 232, 210), outline=(150, 140, 120))
            cap = [ex - 22, 70, ex, 164] if side < 0 else [ex, 70, ex + 22, 164]
            d.ellipse(cap, fill=(190, 230, 250), outline=(120, 170, 200))
            speckle(d, (int(box[0]) + 4, 82, int(box[2]) - 4, 152), [(220, 208, 180), (200, 188, 160)], 120, 3 + side)
        hl = tl.p('healthy', t, 0.8, 1.0)
        if hl > 0:
            for side in (-1, 1):
                ex = lx if side < 0 else rx
                cap = [ex - 22, 70, ex, 164] if side < 0 else [ex, 70, ex + 22, 164]
                d.ellipse(cap, outline=(120, 255, 140, int(255 * hl)), width=3)
        # bubble
        b = tl.rise('bubble', t, 0.2) * (1 - tl.rise('dissolve', t, 3.0))
        if b > 0:
            r = 4 + 14 * b
            d.ellipse([cx - r, cy - r * 1.2, cx + r, cy + r * 1.2], fill=(250, 250, 255, 200), outline=(200, 220, 240))
            d.ellipse([cx - r / 2, cy - r / 2 - 3, cx - r / 4, cy - r / 3], fill=(255, 255, 255))
        cr = tl.p('bubble', t, 0.05, 0.01) * (1 - seg(t, tl.t0('bubble') + 0.6, tl.t0('bubble') + 1.0))
        if cr > 0:
            for k in range(8):
                a = k * 0.785; d.line([cx + 20 * math.cos(a), cy + 20 * math.sin(a), cx + 34 * math.cos(a), cy + 34 * math.sin(a)], fill=(255, 255, 255), width=2)
        pr = tl.p('pressure', t, 0.6, 0.6)
        if pr > 0:
            for k, (ax, ay) in enumerate([(cx, 52), (cx, 182)]):
                dy = 8 if k == 0 else -8
                d.polygon([(ax - 6, ay), (ax + 6, ay), (ax, ay - dy)], fill=(255, 255, 255, int(220 * pr)))
        return im

    def outside(self, t, phase):
        im = SC.background('desk'); d = ImageDraw.Draw(im)
        skin = (232, 176, 140); sh = (190, 130, 100)
        pull = seg(t, self.tl.intro - 1.4, self.tl.intro - 0.9) if phase == 'intro' else 0
        d.rounded_rectangle([20, 220, 120, 300], 20, fill=skin, outline=sh)
        for k in range(4):
            y = 222 + k * 19
            d.rounded_rectangle([110, y, 200 + 10 * pull * (k == 1), y + 16], 7, fill=skin, outline=sh)
            d.line([150 + 5 * pull * (k == 1), y + 3, 150 + 5 * pull * (k == 1), y + 13], fill=sh)
        if phase == 'intro':
            hx = 210 + 10 * pull
            d.rounded_rectangle([hx - 6, 230, hx + 30, 268], 12, fill=(222, 166, 130), outline=sh)
        return im


# ====================================================================== HEAD
class Head(Base):
    iris_point = (90, 200)
    NV = [(150, 170), (160, 140), (150, 100), (120, 74), (70, 64), (40, 70)]

    def build(self):
        im = Image.new('RGB', (WS, WS), (30, 20, 30)); d = ImageDraw.Draw(im)
        d.ellipse([10, -60, 240, 150], fill=(230, 220, 200), outline=(170, 160, 140), width=4)
        d.ellipse([20, -48, 228, 138], fill=(230, 150, 160))
        rnd = random.Random(6)
        for _ in range(60):
            x = rnd.randrange(30, 220); y = rnd.randrange(-40, 130); r = rnd.randrange(6, 14)
            d.arc([x - r, y - r, x + r, y + r], rnd.randrange(0, 180), rnd.randrange(180, 360), fill=(200, 110, 126))
        d.rectangle([0, 140, WS, WS], fill=(232, 176, 140))
        d.rectangle([20, 176, WS, 196], fill=(200, 100, 110))
        d.rectangle([20, 170, WS, 178], fill=(240, 200, 200))
        for x in range(26, WS, 8): d.line([x, 171, x + 4, 171], fill=(220, 160, 160))
        d.rounded_rectangle([40, 196, WS, 222], 10, fill=(220, 90, 110))
        speckle(d, (20, 142, WS, 168), [(220, 160, 130), (240, 190, 156)], 200, 7)
        return im

    def anchor(self, n, t):
        return {'palate': (120, 172), 'ice': (128, 186), 'vessel': (170, 158), 'nerve': self.NV[2], 'forehead': (50, 66), 'brain': (100, 40)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy(); d = ImageDraw.Draw(im, 'RGBA')
        cold = tl.p('cold', t, 1.0, 2.5)
        if cold > 0: d.rectangle([20, 150, WS, 180], fill=(120, 200, 255, int(130 * cold)))
        sq = tl.p('squeeze', t, 0.6, 0.5); dil = tl.p('dilate', t, 0.6, 2.0)
        w = 7 - 4 * sq + 5 * dil
        pts = [(60, 160), (120, 158), (180, 156), (200, 130), (210, 100)]
        d.line(pts, fill=(120, 20, 36), width=int(w + 4)); d.line(pts, fill=mix((210, 46, 62), (255, 80, 90), dil), width=max(1, int(w)))
        fire = tl.p('nerve', t, 0.4, 2.0); pulse = 0.5 + 0.5 * math.sin(t * 18)
        nc = mix((70, 170, 160), (255, 224, 70), fire * (0.6 + 0.4 * pulse))
        d.line(self.NV, fill=(30, 70, 70), width=5); d.line(self.NV, fill=nc, width=3)
        if fire > 0.3:
            n = len(self.NV) - 1
            for k in range(3):
                q = (t * 1.4 + k / 3) % 1.0; p = q * n; i = min(int(p), n - 1); f = p - i
                x = lerp(self.NV[i][0], self.NV[i + 1][0], f); y = lerp(self.NV[i][1], self.NV[i + 1][1], f)
                d.rectangle([x - 2, y - 2, x + 2, y + 2], fill=(255, 255, 200))
        pain = tl.p('pain', t, 0.5, 1.5)
        if pain > 0:
            r = 18 + 4 * math.sin(t * 12)
            d.ellipse([46 - r, 64 - r, 46 + r, 64 + r], fill=(255, 60, 60, int(140 * pain)))
            for k in range(6):
                a = k * 1.047 + t; d.line([46 + 20 * math.cos(a), 64 + 20 * math.sin(a), 46 + 30 * math.cos(a), 64 + 30 * math.sin(a)], fill=(255, 230, 80, int(255 * pain)), width=2)
        ice = 1 - tl.fall('ice', t, 1.5)
        if tl.has('ice') and ice > 0:
            r = 14 * ice
            d.ellipse([128 - r * 1.6, 186 - r * 0.7, 128 + r * 1.6, 186 + r * 0.7], fill=(250, 226, 236), outline=(220, 170, 190))
        tg = tl.p('tongue', t, 0.6, 1.0)
        if tg > 0:
            d.rounded_rectangle([40, 196 - 18 * tg, WS, 222], 10, fill=(225, 95, 115))
        return im

    def outside(self, t, phase):
        return SC.mouth_scene('icecream', phase, t, self.tl.intro - 1.4)


# ====================================================================== BONE
class Bone(Base):
    iris_point = (120, 268)
    rim = (236, 226, 200)

    def build(self):
        im = Image.new('RGB', (WS, WS), (196, 78, 88)); d = ImageDraw.Draw(im)
        speckle(d, (0, 0, WS, WS), [(224, 116, 122), (168, 58, 72)], 500, 3, (3, 1))
        d.rectangle([0, 70, WS, 164], fill=(238, 228, 204), outline=(170, 150, 120))
        d.rectangle([0, 92, WS, 142], fill=(200, 90, 70))
        speckle(d, (0, 94, WS, 140), [(240, 190, 90), (180, 70, 60), (220, 120, 80)], 400, 5)
        for x in range(0, WS, 6):
            d.line([x, 72, x + 3, 90], fill=(220, 208, 180)); d.line([x, 144, x + 3, 162], fill=(220, 208, 180))
        d.line([0, 68, WS, 68], fill=(250, 200, 180), width=2); d.line([0, 166, WS, 166], fill=(250, 200, 180), width=2)
        d.line([0, 110, WS, 116], fill=(150, 20, 40), width=3)
        return im

    def anchor(self, n, t):
        return {'crack': (117, 74), 'vessel': (100, 112), 'clot': (124, 100), 'wbc': (130, 130), 'callus': (117, 60), 'bone': (180, 80), 'gap': (120, 160)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy()
        snap = tl.rise('snap', t, 0.2)
        if snap > 0:
            arr = np.array(im)
            mask = np.zeros((WS, WS), bool)
            for y in range(WS):
                cx = 117 + int(8 * math.sin(y / 9))
                mask[y, cx:] = True
            off = int(4 * snap)
            right = np.roll(arr, off, axis=0); right = np.roll(right, 3, axis=1)
            out = np.where(mask[..., None], right, arr)
            im = Image.fromarray(out.astype(np.uint8))
        d = ImageDraw.Draw(im, 'RGBA')
        gp = snap * (1 - tl.rise('bridge', t, 2.0))
        if gp > 0:
            pts = [(117 + 8 * math.sin(y / 9), y) for y in range(60, 176, 2)]
            d.line(pts, fill=(60, 10, 20), width=int(1 + 5 * gp))
        tear = tl.p('tear', t, 0.8, 2.5)
        if tear > 0:
            rr = random.Random(2)
            for _ in range(int(90 * tear)):
                x = 117 + rr.gauss(0, 10 * tear + 2); y = rr.uniform(60, 176); d.rectangle([x, y, x + 1, y + 1], fill=(200, 20, 40))
        clot = tl.p('clot', t, 1.5, 2.0)
        if clot > 0:
            d.ellipse([117 - 26 * clot, 70 - 20 * clot, 117 + 26 * clot, 166 + 20 * clot], fill=(140, 10, 30, int(200 * clot)))
        wb = tl.p('wbc', t, 1.6, 1.6)
        if wb > 0:
            rr = random.Random(3)
            for k in range(10):
                x = 117 + rr.gauss(0, 18) + 2 * math.sin(t * 3 + k); y = rr.uniform(70, 166)
                d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=(236, 230, 255, int(255 * wb)), outline=(150, 140, 200))
        soft = tl.p('soft', t, 2.0, 2.0)
        if soft > 0:
            d.ellipse([117 - 30, 70 - 18 * soft, 117 + 30, 166 + 18 * soft], fill=(170, 220, 240, int(220 * soft)), outline=(120, 170, 200))
        hard = tl.p('hard', t, 2.0, 0.01)
        rem = tl.rise('remodel', t, 2.5)
        if hard > 0:
            bulge = 22 * hard * (1 - rem)
            d.ellipse([117 - 36 + 14 * rem, 70 - bulge, 117 + 36 - 14 * rem, 166 + bulge], fill=(238, 228, 204, int(255 * hard)), outline=(170, 150, 120))
            if rem > 0.6:
                d.rectangle([60, 92, 174, 142], fill=(200, 90, 70, int(255 * (rem - 0.6) * 2.5)))
            rr = random.Random(4)
            for _ in range(int(80 * hard * (1 - rem))):
                x = 117 + rr.gauss(0, 16); y = rr.uniform(56, 180); d.point((x, y), fill=(200, 186, 150))
        rem = tl.rise('remodel', t, 2.5)
        if rem > 0:
            im = Image.blend(im.convert('RGB'), self.base, ease(rem))
        return im

    def outside(self, t, phase):
        im = SC.background('deck'); SC.arm(im, None)
        d = ImageDraw.Draw(im)
        if phase == 'intro':
            hit = seg(t, self.tl.intro - 1.0, self.tl.intro - 0.9)
            if hit > 0:
                for k in range(8):
                    a = k * 0.785; d.line([120 + 12 * math.cos(a), 268 + 12 * math.sin(a), 120 + 26 * math.cos(a), 268 + 26 * math.sin(a)], fill=(255, 240, 120), width=2)
            else:
                k = ease(clamp(t / (self.tl.intro - 1.0)))
                d.rectangle([60 + 60 * k, 340 - 80 * k, 140 + 60 * k, 352 - 80 * k], fill=(80, 60, 50), outline=(40, 30, 20))
        else:
            d.line([118, 244, 126, 296], fill=(220, 168, 132))
        return im


# ====================================================================== SYNAPSE
class Synapse(Base):
    iris_point = (104, 200)
    rim = (200, 210, 240)
    RX = [40, 76, 112, 148, 184]

    def build(self):
        im = Image.new('RGB', (WS, WS), (40, 30, 60)); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, WS, 46], fill=(150, 30, 50)); d.rectangle([0, 6, WS, 40], fill=(200, 50, 70))
        d.ellipse([20, 50, 214, 150], fill=(220, 200, 120), outline=(160, 140, 80), width=3)
        rnd = random.Random(2)
        for _ in range(16):
            x = rnd.randrange(50, 190); y = rnd.randrange(70, 130); d.ellipse([x - 5, y - 5, x + 5, y + 5], outline=(170, 150, 90))
        d.rectangle([0, 176, WS, WS], fill=(120, 190, 200)); d.line([0, 176, WS, 176], fill=(80, 140, 150), width=3)
        for x in self.RX:
            d.rectangle([x - 8, 168, x + 8, 182], fill=(70, 120, 140)); d.rectangle([x - 4, 168, x + 4, 174], fill=(40, 30, 60))
        return im

    def anchor(self, n, t):
        return {'blood': (150, 24), 'receptor': (self.RX[1] + 6, 170), 'adeno': (self.RX[3], 160), 'caff': (self.RX[2] + 6, 164), 'neuron': (190, 200), 'top': (117, 100)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy(); d = ImageDraw.Draw(im, 'RGBA')
        bl = tl.p('blood', t, 1.0, 2.0)
        rr = random.Random(1)
        for k in range(24):
            if rr.random() < bl * (1 - 0.5 * tl.rise('half', t, 2.0)):
                x = (rr.uniform(0, WS) + t * 40) % WS; y = rr.uniform(10, 36); d.ellipse([x, y, x + 5, y + 5], fill=(120, 70, 30), outline=(60, 30, 10))
        ad = tl.p('adeno', t, 1.0, 0.01); blk = tl.p('block', t, 1.2, 1.5); crash = tl.rise('crash', t, 1.5)
        for i, x in enumerate(self.RX):
            occ_c = blk > 0.2 and i % 5 != 4 and not (tl.rise('half', t, 2) > 0.5 and i % 2 == 0)
            if occ_c and crash < 0.5:
                d.ellipse([x - 4, 162, x + 4, 170], fill=(120, 70, 30), outline=(60, 30, 10))
            elif ad > 0.3 or crash > 0.3:
                d.ellipse([x - 4, 162, x + 4, 170], fill=(90, 160, 255), outline=(40, 80, 160))
                d.text((x + 6, 186), 'z', fill=(255, 255, 255))
        rr = random.Random(3)
        nfloat = int(10 * ad + 16 * crash)
        for k in range(nfloat):
            x = rr.uniform(20, 214) + 4 * math.sin(t * 2 + k); y = rr.uniform(140, 160) + 3 * math.cos(t * 3 + k)
            d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(90, 160, 255))
        if blk > 0:
            for k in range(int(8 * blk * (1 - 0.5 * tl.rise('half', t, 2)))):
                x = rr.uniform(20, 214) + 4 * math.sin(t * 2 + k); y = rr.uniform(140, 158)
                d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(120, 70, 30))
        aw = tl.p('awake', t, 0.6, 1.0)
        if aw > 0:
            for k in range(10):
                ph = (t * 1.5 + k / 10) % 1; x = 20 + k * 21
                d.rectangle([x, 196 + 30 * ph, x + 2, 198 + 30 * ph], fill=(255, 240, 120, int(255 * aw * (1 - ph))))
        sl = max(tl.p('sleepy', t, 0.6, 1.0), tl.rise('crash', t, 1.5))
        if sl > 0: d.rectangle([0, 178, WS, WS], fill=(20, 20, 60, int(120 * sl)))
        return im

    def outside(self, t, phase):
        return SC.mouth_scene('coffee', phase, t, self.tl.intro - 1.4)
