"""Non-body kits: battery, tree, kernel, grape, stem."""
import math, random
import numpy as np
from PIL import Image, ImageDraw
from core import WS, LW, LH, seg, ease, lerp, clamp, mix
from kits import scenes as SC
from kits.more import Base, speckle


def flames(d, x0, x1, ybase, h, t, a=1.0, seed=0):
    rr = random.Random(seed)
    for k in range(int((x1 - x0) / 5)):
        x = x0 + k * 5 + rr.uniform(-2, 2)
        hh = h * (0.5 + 0.5 * abs(math.sin(t * 9 + k * 1.7)))
        d.polygon([(x - 4, ybase), (x + 4, ybase), (x + 1, ybase - hh)], fill=(255, 120, 30, int(230 * a)))
        d.polygon([(x - 2, ybase), (x + 2, ybase), (x, ybase - hh * 0.6)], fill=(255, 230, 90, int(255 * a)))


# ====================================================================== BATTERY
class Battery(Base):
    iris_point = (120, 250)
    rim = (200, 200, 210)

    def build(self):
        im = Image.new('RGB', (WS, WS), (24, 26, 34)); d = ImageDraw.Draw(im)
        d.rectangle([10, 60, WS - 10, 200], fill=(170, 172, 180), outline=(110, 112, 120), width=3)
        y = 66
        while y < 194:
            d.rectangle([14, y, WS - 14, y + 6], fill=(60, 62, 70)); y += 7
            d.rectangle([14, y, WS - 14, y + 1], fill=(240, 240, 240)); y += 2
            d.rectangle([14, y, WS - 14, y + 6], fill=(90, 120, 170)); y += 7
            d.rectangle([14, y, WS - 14, y + 1], fill=(240, 240, 240)); y += 2
        return im

    def anchor(self, n, t):
        return {'nail': (124, 70), 'sep': (128, 104), 'short': (117, 120), 'heat': (70, 130), 'gas': (170, 66), 'case': (200, 58), 'fire': (117, 40)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy()
        sw = tl.rise('swell', t, 2.0) * 10
        if sw > 0.5:
            arr = np.array(im); out = arr.copy(); xs = np.arange(WS)
            bump = sw * np.sin(np.clip((xs - 10) / (WS - 20), 0, 1) * np.pi)
            for x in xs:
                b = int(bump[x])
                if b: out[60 - b:110 - b, x] = arr[60:110, x]
            im = Image.fromarray(out)
        d = ImageDraw.Draw(im, 'RGBA')
        heat = tl.p('heat', t, 2.0, 0.01); run = tl.rise('runaway', t, 1.5)
        if heat > 0:
            r = 30 + 60 * heat + 100 * run
            for k in range(5):
                rr_ = r * (1 - k * 0.18)
                d.ellipse([117 - rr_, 128 - rr_ * 0.7, 117 + rr_, 128 + rr_ * 0.7], fill=(255, 80 + 30 * k, 20, int(40 + 10 * k * heat)))
        br = tl.rise('breach', t, 0.4)
        if br > 0:
            rr = random.Random(1)
            for _ in range(int(40 * br)):
                x = 117 + rr.gauss(0, 10); y = rr.uniform(64, 196); d.rectangle([x, y, x + 3, y + 1], fill=(20, 10, 10))
        sh = tl.p('short', t, 0.1, 1.0)
        if sh > 0:
            rr = random.Random(int(t * 20))
            for k in range(3):
                pts = [(117 + rr.uniform(-12, 12), 90 + j * 10) for j in range(8)]
                d.line(pts, fill=(200, 240, 255, int(255 * sh)), width=2)
        gas = tl.rise('gas', t, 3.0) + run
        if gas > 0:
            rr = random.Random(4)
            for k in range(int(30 * min(gas, 1.6))):
                ph = (t * 0.5 + rr.random()) % 1; x = rr.uniform(20, 214); y = lerp(190, 66, ph)
                d.ellipse([x - 2, y - 2, x + 2, y + 2], outline=(240, 240, 255))
        # nail
        if tl.has('nail'):
            k = tl.rise('nail', t, 0.4)
            ny = lerp(-60, 130, k)
            d.rectangle([113, ny - 140, 121, ny], fill=(150, 150, 160), outline=(90, 90, 100))
            d.polygon([(113, ny), (121, ny), (117, ny + 10)], fill=(150, 150, 160))
        vt = tl.rise('vent', t, 0.6)
        if vt > 0:
            d.rectangle([0, 0, WS, 58], fill=(40, 30, 30))
            flames(d, 10, WS - 10, 60, 50 * vt, t, vt)
            rr = random.Random(int(t * 10))
            for _ in range(40):
                d.point((rr.uniform(0, WS), rr.uniform(0, 60)), fill=(255, 200, 80))
        return im

    def outside(self, t, phase):
        im = SC.background('desk'); d = ImageDraw.Draw(im, 'RGBA')
        d.rounded_rectangle([60, 200, 180, 300], 10, fill=(30, 30, 36), outline=(90, 90, 100), width=2)
        d.rounded_rectangle([68, 208, 172, 292], 6, fill=(50, 80, 120) if phase == 'intro' else (20, 20, 20))
        if phase == 'intro':
            k = ease(clamp(t / (self.tl.intro - 1.0)))
            ny = lerp(60, 246, k)
            d.rectangle([116, ny - 60, 124, ny], fill=(160, 160, 170), outline=(90, 90, 100)); d.polygon([(116, ny), (124, ny), (120, ny + 8)], fill=(160, 160, 170))
        else:
            d.rounded_rectangle([60, 200, 180, 300], 10, outline=(20, 20, 20), width=6)
            for k in range(6):
                ph = (t * 0.6 + k / 6) % 1
                d.ellipse([110 + 10 * math.sin(k + t), 190 - 90 * ph, 130 + 10 * math.sin(k + t), 210 - 90 * ph], fill=(120, 120, 120, int(160 * (1 - ph))))
        return im


# ====================================================================== TREE
class Tree(Base):
    iris_point = (120, 200)
    rim = (220, 200, 160)

    def build(self):
        im = Image.new('RGB', (WS, WS), (30, 30, 40)); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, 40, WS], fill=(90, 60, 40))
        for y in range(0, WS, 7): d.line([0, y, 40, y + 3], fill=(70, 46, 30))
        d.rectangle([40, 0, 44, WS], fill=(120, 190, 90))
        d.rectangle([44, 0, 150, WS], fill=(230, 200, 140))
        d.rectangle([150, 0, WS, WS], fill=(170, 120, 70))
        for x in range(48, 150, 8): d.line([x, 0, x, WS], fill=(210, 176, 120))
        for x in range(154, WS, 10): d.line([x, 0, x, WS], fill=(150, 100, 56))
        return im

    def anchor(self, n, t):
        return {'bark': (20, 90), 'cambium': (42, 120), 'sap': (90, 140), 'scar': (24, 160), 'wood': (100, 60), 'heart': (190, 120)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy(); d = ImageDraw.Draw(im, 'RGBA')
        boil = tl.p('boil', t, 0.4, 2.5)
        if boil > 0:
            for x in range(48, 150, 8): d.line([x, 0, x, WS], fill=(255, 140, 40, int(220 * boil)), width=2)
            rr = random.Random(int(t * 12))
            for _ in range(int(40 * boil)):
                x = rr.uniform(44, 150); y = rr.uniform(0, WS); d.ellipse([x, y, x + 3, y + 3], outline=(255, 255, 255))
        bl = tl.rise('blast', t, 0.6)
        heal = tl.rise('grow', t, 3.0); seal = tl.rise('seal', t, 2.5)
        if bl > 0:
            w = 34 * (1 - 0.6 * heal - 0.4 * seal)
            d.rectangle([0, 0, 44, WS], fill=(40, 28, 22))
            d.rectangle([22 - w / 2, 0, 22 + w / 2, WS], fill=(30, 20, 16))
            if heal > 0:
                for side in (-1, 1):
                    x = 22 + side * w / 2
                    d.rectangle([min(x, x - side * 10), 0, max(x, x - side * 10), WS], fill=(200, 150, 90))
            if seal > 0.95: d.rectangle([0, 0, 40, WS], fill=(100, 70, 46))
            fly = clamp((t - tl.t0('blast')) / 1.2)
            if fly < 1:
                rr = random.Random(7)
                for k in range(16):
                    x = rr.uniform(0, 40) - 140 * fly * rr.uniform(0.5, 1); y = rr.uniform(0, WS) - 30 * fly
                    d.rectangle([x, y, x + 6, y + 4], fill=(90, 60, 40))
        bo = tl.p('bolt', t, 0.05, 0.6)
        if bo > 0:
            rr = random.Random(int(t * 30))
            pts = [(30 + rr.uniform(-6, 6), y) for y in range(0, WS + 10, 12)]
            d.line(pts, fill=(255, 255, 255, int(255 * bo)), width=4); d.line(pts, fill=(170, 200, 255, int(255 * bo)), width=8)
            d.rectangle([0, 0, WS, WS], fill=(255, 255, 255, int(60 * bo)))
        return im

    def outside(self, t, phase):
        im = SC.background('storm'); d = ImageDraw.Draw(im, 'RGBA')
        d.rectangle([104, 150, 136, 320], fill=(90, 60, 40), outline=(60, 40, 26))
        for k in range(30):
            a = k * 0.7; r = 30 + (k % 5) * 8
            d.ellipse([120 + r * math.cos(a) - 18, 120 + r * 0.6 * math.sin(a) - 16, 120 + r * math.cos(a) + 18, 120 + r * 0.6 * math.sin(a) + 16], fill=(40, 90 + (k % 3) * 20, 46))
        if phase == 'intro':
            st = seg(t, self.tl.intro - 1.0, self.tl.intro - 0.9) * (1 - seg(t, self.tl.intro - 0.6, self.tl.intro - 0.4))
            if st > 0:
                pts = [(140 + 10 * math.sin(y * 0.3), y) for y in range(0, 240, 16)]
                d.line(pts, fill=(255, 255, 255), width=3)
                d.rectangle([0, 0, LW, LH], fill=(255, 255, 255, int(90 * st)))
        else:
            d.line([114, 170, 116, 316], fill=(140, 100, 66), width=3)
            d.rectangle([0, 0, LW, 300], fill=(120, 160, 220, 60))
        return im


# ====================================================================== KERNEL
class Kernel(Base):
    iris_point = (120, 300)
    rim = (250, 220, 150)

    def build(self):
        im = Image.new('RGB', (WS, WS), (50, 30, 26)); d = ImageDraw.Draw(im)
        return im

    def anchor(self, n, t):
        return {'hull': (60, 117), 'water': (130, 120), 'starch': (150, 90), 'germ': (117, 190), 'crack': (117, 40), 'foam': (60, 60)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy(); d = ImageDraw.Draw(im, 'RGBA')
        heat = tl.p('heat', t, 2.0, 1.0)
        if heat > 0:
            d.rectangle([0, 0, WS, WS], fill=(255, 80, 30, int(80 * heat)))
            for k in range(8):
                ph = (t + k / 8) % 1; x = 10 + k * 28
                d.line([x, WS - 60 * ph, x + 3, WS - 60 * ph - 8], fill=(255, 160, 60, int(255 * (1 - ph))), width=2)
        pop = tl.rise('pop', t, 0.35)
        if pop < 0.05:
            d.polygon([(117, 20), (190, 100), (175, 190), (117, 214), (59, 190), (44, 100)], fill=(200, 120, 40), outline=(130, 70, 20))
            d.polygon([(117, 30), (180, 102), (166, 182), (117, 204), (68, 182), (54, 102)], fill=mix((250, 236, 190), (255, 250, 230), tl.rise('soft', t, 2.0)))
            d.ellipse([96, 170, 138, 206], fill=(240, 200, 80), outline=(190, 150, 40))
            stm = tl.rise('steam', t, 2.0)
            rr = random.Random(3)
            for k in range(30):
                x = rr.uniform(70, 164); y = rr.uniform(50, 170)
                if stm < 0.3 + rr.random() * 0.5: d.ellipse([x, y, x + 3, y + 3], fill=(110, 180, 255))
                else:
                    o = 2 * math.sin(t * 8 + k); d.line([x, y + o, x + 3, y - 3 - o, x + 6, y + o], fill=(255, 255, 255))
            cr = tl.rise('crack', t, 0.3)
            if cr > 0:
                d.line([(117, 20), (110, 40), (122, 58), (114, 76)], fill=(60, 30, 10), width=2)
        else:
            r = 20 + 100 * pop
            rr = random.Random(5)
            for k in range(40):
                a = rr.uniform(0, 6.28); dist = rr.uniform(0, r * 0.8)
                x = 117 + dist * math.cos(a); y = 117 + dist * math.sin(a) * 0.9; br = rr.uniform(10, 26) * pop
                d.ellipse([x - br, y - br, x + br, y + br], fill=(255, 250, 230), outline=(230, 214, 170))
            d.polygon([(117 - 30, 190), (117 + 30, 190), (117 + 24, 220), (117 - 24, 220)], fill=(200, 120, 40), outline=(130, 70, 20))
            if tl.rise('pop', t, 0.35) < 1 or t - tl.t0('pop') < 0.5:
                for k in range(12):
                    a = k * 0.52; d.line([117 + r * math.cos(a), 117 + r * math.sin(a), 117 + (r + 12) * math.cos(a), 117 + (r + 12) * math.sin(a)], fill=(255, 255, 255), width=2)
        return im

    def outside(self, t, phase):
        im = SC.background('kitchen'); d = ImageDraw.Draw(im)
        if phase == 'intro':
            d.rectangle([60, 300, 180, 320], fill=(60, 60, 66)); d.rectangle([30, 304, 60, 312], fill=(40, 40, 40))
            for k in range(6):
                x = 76 + k * 17; d.ellipse([x, 290 + (k % 2), x + 9, 300 + (k % 2)], fill=(230, 170, 60), outline=(150, 90, 20))
            heat = clamp(t / 2)
            for k in range(5):
                d.polygon([(70 + k * 22, 330), (82 + k * 22, 330), (76 + k * 22, 322 - 4 * heat * abs(math.sin(t * 7 + k)))], fill=(80, 140, 255))
        else:
            d.ellipse([50, 270, 190, 330], fill=(200, 60, 60), outline=(140, 30, 30))
            rr = random.Random(2)
            for k in range(26):
                x = rr.uniform(64, 176); y = rr.uniform(240, 290); r = rr.uniform(6, 10)
                d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 250, 230), outline=(220, 200, 160))
        return im


# ====================================================================== GRAPE
class Grape(Base):
    iris_point = (120, 250)
    rim = (220, 200, 240)

    def build(self):
        im = Image.new('RGB', (WS, WS), (20, 20, 28)); d = ImageDraw.Draw(im)
        for x in range(0, WS, 4): d.line([x, 0, x, WS], fill=(26, 26, 36))
        for cx in (72, 162):
            d.ellipse([cx - 44, 74, cx + 44, 162], fill=(110, 40, 120), outline=(60, 20, 70), width=3)
            d.ellipse([cx - 38, 80, cx + 38, 156], fill=(150, 200, 90))
            speckle(d, (cx - 30, 90, cx + 30, 148), [(170, 220, 110), (130, 180, 80)], 60, cx)
        d.rectangle([110, 112, 124, 124], fill=(110, 40, 120))
        return im

    def anchor(self, n, t):
        return {'field': (40, 40), 'grape': (72, 100), 'bridge': (117, 112), 'ions': (130, 90), 'plasma': (117, 80)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy(); d = ImageDraw.Draw(im, 'RGBA')
        fl = tl.p('field', t, 0.6, 1.0)
        if fl > 0:
            for k in range(6):
                y = 20 + k * 40
                pts = [(x, y + 8 * math.sin(x / 10 + t * 8)) for x in range(0, WS, 4)]
                d.line(pts, fill=(120, 200, 255, int(140 * fl)))
        tr = tl.p('trap', t, 1.0, 1.0)
        if tr > 0:
            for cx in (72, 162):
                for k in range(3):
                    r = (10 + k * 12 + 10 * math.sin(t * 6)) % 40
                    d.ellipse([cx - r, 118 - r, cx + r, 118 + r], outline=(255, 255, 160, int(200 * tr)))
        fo = tl.p('focus', t, 0.8, 1.0)
        if fo > 0:
            for k in range(12):
                a = k * 0.52; r = 60 * (1 - (t * 1.4 + k / 12) % 1)
                d.line([117 + r * math.cos(a), 118 + r * math.sin(a), 117 + (r + 6) * math.cos(a), 118 + (r + 6) * math.sin(a)], fill=(255, 255, 200, int(255 * fo)), width=2)
            d.ellipse([111, 112, 123, 124], fill=(255, 255, 220, int(255 * fo)))
        io = tl.p('ions', t, 0.6, 1.0)
        if io > 0:
            rr = random.Random(int(t * 15))
            for _ in range(int(30 * io)):
                x = 117 + rr.gauss(0, 14); y = 118 + rr.gauss(0, 14); c = (255, 120, 120) if rr.random() < 0.5 else (120, 160, 255)
                d.rectangle([x, y, x + 1, y + 1], fill=c)
        pl = tl.p('plasma', t, 0.4, 1.2)
        if pl > 0:
            for k in range(6):
                r = (14 + 10 * k) * pl * (0.9 + 0.1 * math.sin(t * 30 + k))
                d.ellipse([117 - r, 100 - r * 1.3, 117 + r, 118 + r * 0.4], fill=(230, 120, 255, int(70 - 8 * k)))
            d.ellipse([105, 96, 129, 122], fill=(255, 230, 255))
        return im

    def outside(self, t, phase):
        im = SC.background('kitchen'); d = ImageDraw.Draw(im, 'RGBA')
        d.rectangle([20, 170, 220, 320], fill=(220, 220, 226), outline=(120, 120, 130), width=2)
        d.rectangle([34, 184, 170, 306], fill=(30, 30, 30) if phase == 'intro' else (60, 60, 60))
        d.rectangle([180, 190, 210, 300], fill=(200, 200, 206)); d.rectangle([188, 200, 202, 210], fill=(60, 200, 90))
        d.ellipse([60, 270, 144, 290], fill=(240, 240, 240))
        d.ellipse([86, 258, 102, 274], fill=(110, 40, 120)); d.ellipse([102, 258, 118, 274], fill=(110, 40, 120))
        if phase == 'intro':
            on = clamp((t - 0.8) / 0.5)
            d.rectangle([34, 184, 170, 306], fill=(255, 220, 120, int(50 * on)))
        else:
            d.rectangle([34, 184, 170, 306], fill=(0, 0, 0, 60)); d.ellipse([98, 252, 106, 260], fill=(40, 30, 30))
        return im


# ====================================================================== STEM
class Stem(Base):
    iris_point = (120, 300)
    rim = (180, 230, 180)
    TUBES = [60, 80, 100, 134, 154, 174]

    def build(self):
        im = Image.new('RGB', (WS, WS), (24, 40, 30)); d = ImageDraw.Draw(im)
        d.rectangle([40, 0, 194, 200], fill=(90, 160, 80))
        d.rectangle([46, 0, 188, 200], fill=(130, 200, 110))
        for x in self.TUBES:
            d.rectangle([x - 6, 0, x + 6, 200], fill=(70, 120, 70)); d.rectangle([x - 4, 0, x + 4, 200], fill=(200, 240, 255))
        d.rectangle([0, 186, WS, WS], fill=(80, 140, 200)); d.line([0, 186, WS, 186], fill=(170, 210, 240))
        return im

    def anchor(self, n, t):
        return {'cut': (117, 196), 'air': (self.TUBES[1], 186), 'flow': (self.TUBES[3] + 4, 80), 'water': (200, 210), 'clog': (self.TUBES[4] + 4, 170), 'tube': (self.TUBES[2] + 4, 60)}[n]

    def world(self, t):
        tl = self.tl; im = self.base.copy(); d = ImageDraw.Draw(im, 'RGBA')
        recut = tl.rise('recut', t, 1.0)
        air = tl.p('air', t, 0.4, 1.0) if not recut else (1 - recut) * tl.p('air', t, 0.4, 1.0)
        clog = tl.rise('clog', t, 3.0) * (1 - recut)
        stop = tl.rise('stop', t, 1.5) * (1 - recut)
        flow = tl.p('flow', t, 0.8, 0.01) or recut
        for i, x in enumerate(self.TUBES):
            blocked_air = air > 0.3 and i in (1, 4)
            if blocked_air: d.rectangle([x - 4, 176, x + 4, 200], fill=(255, 255, 255))
            ch = clog * (0.6 + 0.4 * ((i * 37) % 10) / 10)
            if ch > 0: d.rectangle([x - 4, 200 - 120 * ch, x + 4, 200], fill=(120, 140, 60))
            if flow and not blocked_air:
                spd = 1 - 0.95 * max(stop, ch)
                for k in range(6):
                    y = 200 - ((t * 60 * spd + k * 33 + i * 11) % 200)
                    if y < 200 - 120 * ch: d.rectangle([x - 2, y, x + 2, y + 5], fill=(60, 150, 255))
        ba = tl.p('bacteria', t, 2.0, 0.01) * (1 - recut)
        if ba > 0:
            rr = random.Random(1)
            for k in range(int(70 * ba)):
                x = rr.uniform(0, WS) + 2 * math.sin(t * 2 + k); y = rr.uniform(188, WS)
                d.line([x, y, x + 3, y + 1], fill=(120, 200, 90), width=2)
        if recut:
            d.rectangle([40, 186, 194, 200], fill=(170, 230, 150, int(200 * recut)))
        return im

    def outside(self, t, phase):
        im = SC.background('kitchen'); d = ImageDraw.Draw(im)
        d.polygon([(90, 280), (150, 280), (160, 360), (80, 360)], fill=(180, 220, 240), outline=(120, 160, 190))
        d.rectangle([84, 300, 156, 358], fill=(150, 200, 230))
        wilt = phase == 'outro' and self.P.get('outro_wilt', True)
        d.line([120, 300, 120, 160], fill=(60, 140, 60), width=3)
        if wilt:
            d.line([120, 160, 140, 150, 150, 170], fill=(60, 140, 60), width=3)
            cx, cy = 150, 178
        else:
            cx, cy = 120, 150
        for k in range(6):
            a = k * 1.047
            d.ellipse([cx + 12 * math.cos(a) - 9, cy + 12 * math.sin(a) - 9, cx + 12 * math.cos(a) + 9, cy + 12 * math.sin(a) + 9], fill=(240, 100, 140) if not wilt else (190, 110, 120), outline=(180, 60, 100))
        d.ellipse([cx - 6, cy - 6, cx + 6, cy + 6], fill=(250, 210, 80))
        if phase == 'intro':
            k = ease(clamp((t - 0.6) / 1.0))
            d.line([60 + 40 * k, 330, 180 - 40 * k, 330], fill=(200, 200, 210), width=2)
        return im
