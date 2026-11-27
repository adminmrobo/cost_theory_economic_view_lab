#!/usr/bin/env python3
"""Genspark에서 받은 PNG를 페이지 규격 WebP로 바꿔 넣는다 (LANCZOS, 용량 상한까지 품질을 낮춤).
사용: python3 tools/import_images.py <받은 그림 폴더>
  cover_*.png → img/cover/*.webp (1600×900, 220 KB 이하)
  comic_*.png → img/comic/*.webp (1600×1200, 260 KB 이하)
  break_*.png → img/break/*.webp (1200×800, 180 KB 이하)
그다음 python3 tools/make_og.py && python3 tools/build.py && python3 tools/check.py"""
import io, os, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPEC = {'cover': ('cover', (1600, 900), 220), 'comic': ('comic', (1600, 1200), 260), 'break': ('break', (1200, 800), 180)}


def fit(im, size):
    w, h = size; r = max(w / im.width, h / im.height)
    im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def main(src):
    n = 0
    for f in sorted(os.listdir(src)):
        base, ext = os.path.splitext(f)
        kind = base.split('_')[0]
        if ext.lower() not in ('.png', '.jpg', '.jpeg', '.webp') or kind not in SPEC:
            continue
        folder, size, kb = SPEC[kind]
        im = fit(Image.open(os.path.join(src, f)).convert('RGB'), size)
        for q in range(90, 40, -5):
            buf = io.BytesIO(); im.save(buf, 'WEBP', quality=q, method=6)
            if buf.tell() <= kb * 1024:
                break
        os.makedirs(os.path.join(ROOT, 'img', folder), exist_ok=True)
        open(os.path.join(ROOT, 'img', folder, base + '.webp'), 'wb').write(buf.getvalue())
        print('%-18s → img/%s/%s.webp  %dx%d  %d KB (q=%d)' % (f, folder, base, size[0], size[1], buf.tell() // 1024, q)); n += 1
    print('넣은 그림', n, '장')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1])
