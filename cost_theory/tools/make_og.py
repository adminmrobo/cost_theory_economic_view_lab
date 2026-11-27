#!/usr/bin/env python3
"""공유 미리보기(og) 임시 그림: 표지 그림이 나오기 전까지 쓰는 1200×630 픽셀 비용 곡선 + 제목.
표지(img/cover/cover_NN.webp)가 생기면 그 그림을 잘라 다시 만든다."""
import os, sys, math, random, importlib.util
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
HEAT = [(30, 85, 200), (47, 143, 111), (19, 115, 58), (154, 163, 26), (216, 162, 26), (224, 122, 26)]


def og_from_cover(key, ckey, title, label):
    """표지가 있으면: 표지를 높이 630에 맞춰 왼쪽에 두고, 비워 둔 오른쪽에 제목을 쓴다."""
    cp = os.path.join(ROOT, 'img', 'cover', ckey + '.webp')
    if not os.path.exists(cp):
        return False
    # 표지는 480×270 격자의 4배 → 격자로 되돌린 뒤 정수배(2배, 960×540)로만 키워 픽셀 경계를 지킨다
    c = Image.open(cp).convert('RGB').resize((480, 270), Image.NEAREST).resize((960, 540), Image.NEAREST)
    big = Image.new('RGB', (1200, 630), 'white'); big.paste(c, (0, 45)); d = ImageDraw.Draw(big)
    x0 = 640; d.rectangle([x0 - 16, 0, 1200, 630], fill='white')
    f1 = ImageFont.truetype(FONT, 26); f2 = ImageFont.truetype(FONT, 46)
    d.rectangle([x0, 90, x0 + d.textlength(label, font=f1) + 24, 134], fill=(22, 33, 43)); d.text((x0 + 12, 93), label, font=f1, fill='white')
    lines, cur = [], ''
    for wd in title.split(' '):
        t = (cur + ' ' + wd).strip()
        if d.textlength(t, font=f2) > 520 and cur: lines.append(cur); cur = wd
        else: cur = t
    lines.append(cur)
    for i, l in enumerate(lines[:5]): d.text((x0, 160 + i * 64), l, font=f2, fill=(22, 33, 43))
    d.text((x0, 560), '비용 이론 연구실 · 글 안상선', font=f1, fill=(91, 104, 116))
    big.save(os.path.join(ROOT, 'img', 'og', 'og_%s.webp' % key), quality=88)
    return True


def og(key, title, label):
    ckey = {'index': 'cover_00', 'practice': 'cover_practice'}.get(key, 'cover_' + key)
    if og_from_cover(key, ckey, title, label):
        return
    W, H, px = 300, 158, 1  # 1/4 격자에서 그린 뒤 4배 NEAREST
    im = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(im)
    rnd = random.Random(sum(map(ord, key)))
    for y in range(0, H, 6):
        for x in range(0, W, 6):
            if rnd.random() < .5: d.point((x, y), fill=(214, 226, 236))
    # 픽셀 비용 곡선 모티프: U자 평균비용 곡선, 올라가는 한계비용 곡선, 쌓은 비용 막대 (설명용 장식)
    def U(x): return int(118 - 3800 / (x + 8) - 0.9 * (x - 20) + 0.012 * (x - 20) ** 2)
    for x in range(170, 292):
        t = x - 170; y = int(112 - 70 * min(1, ((t - 55) / 60) ** 2)); d.rectangle([x, y, x + 1, y + 1], fill=(155, 63, 181))
        y2 = int(120 - 0.004 * (t - 30) ** 2 * (1 if t < 30 else -1) * 1.0 - (0 if t < 30 else 0.012 * (t - 30) ** 2)); d.rectangle([x, max(10, y2), x + 1, max(10, y2) + 1], fill=(201, 48, 44))
    for i, (hf, hv) in enumerate([(18, 6), (18, 14), (18, 24), (18, 38)]):
        x0 = 180 + i * 26; d.rectangle([x0, 150 - hf, x0 + 14, 150], fill=(30, 85, 200)); d.rectangle([x0, 150 - hf - hv, x0 + 14, 150 - hf], fill=(19, 115, 58))
    big = im.resize((1200, 632), Image.NEAREST).crop((0, 0, 1200, 630)); d = ImageDraw.Draw(big)
    f1 = ImageFont.truetype(FONT, 30); f2 = ImageFont.truetype(FONT, 54)
    d.rectangle([60, 70, 60 + d.textlength(label, font=f1) + 28, 120], fill=(22, 33, 43)); d.text((74, 74), label, font=f1, fill='white')
    words, lines, cur = title.split(' '), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f2) > 620 and cur: lines.append(cur); cur = w
        else: cur = t
    lines.append(cur)
    for i, l in enumerate(lines[:4]): d.text((60, 150 + i * 72), l, font=f2, fill=(22, 33, 43))
    d.text((60, 560), '비용 이론 연구실 · 글 안상선', font=f1, fill=(91, 104, 116))
    os.makedirs(os.path.join(ROOT, 'img', 'og'), exist_ok=True)
    big.save(os.path.join(ROOT, 'img', 'og', 'og_%s.webp' % key), lossless=True)


if __name__ == '__main__':
    sys.path.insert(0, os.path.join(ROOT, 'content'))
    for i in range(1, 9):
        sp = importlib.util.spec_from_file_location('m', os.path.join(ROOT, 'content', 'ch%02d.py' % i)); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
        og('%02d' % i, m.CH['title'], '%02d장 · %s' % (i, m.CH['pillar_name']))
    og('index', '비용 이론 : 이론에서 실무까지', '오리엔테이션')
    og('practice', '비용 사업장 시뮬레이터', '마지막 장 · 실전 연습장')
    print('og 10장')
