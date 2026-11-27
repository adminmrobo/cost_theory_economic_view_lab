#!/usr/bin/env python3
"""Genspark 요청 꾸러미 만들기: content/visuals.py(만화·쉬어 가기)와 표지 장면에서 요청문을 만들고
docs/genspark/GENSPARK_REQUESTS.md 와 docs/genspark/genspark_pack.zip 을 쓴다.
사용: python3 tools/make_genspark_pack.py"""
import os, sys, zipfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'content'))
from visuals import COMIC, BREAK  # noqa
from common import PEOPLE  # noqa

STYLE = ('High-resolution 16-bit RPG pixel art drawn natively at 1600px width or more, small dense pixels, detailed faces, hands and props, '
         'limited warm palette, crisp edges, no blur, bright clean WHITE background (white walls, white floor), copper-brown (#9a5f1c) accents, '
         'cute chibi characters, consistent character design matching the attached reference sheet, NO text, NO letters, NO numbers, NO logos anywhere in the image.')
CAST = '''Characters (match the attached reference images exactly; draw only the characters named in the scene):
- Doctor: middle-aged man, spiky black hair with a white streak, round teal glasses, white lab coat over black vest.
- Jupanbot: boxy BEIGE robot, green CRT-monitor face, small antenna, holds a wooden abacus (not a white robot).
- Fruit Fly researcher: small fruit fly with big red compound eyes, blue helmet, white lab coat, magnifying glass.
- Sia: long straight black hair, black maid-style dress with white collar and gray bow, calm.
- Haru: pink hair in twin buns with a blue streak, blue eyes, white coat over a lavender hoodie.
- Moa: long light-brown hair, white frilled headdress, red bow tie, brown dress with white apron, bright smile.
- X1: fully black silhouette with a ponytail and a pink bow. X2: black silhouette with a beret and round teal glasses. X3: black silhouette in a cat-ear hood with yellow drawstrings.'''
NEG = ('text, letters, Korean characters, numbers, speech text inside balloons, watermark, logo, brand names, dark background, night scene, '
       'photorealistic, 3D render, blurry, chunky oversized pixels, upscaled low-resolution grid, white robot, extra characters not in the reference')
COVER_LAYOUT = ('Wide 16:9 composition. Keep the RIGHT 46% of the image as plain empty white space (a summary notebook card will be placed there by the web page). '
                'Characters and the scene on the LEFT 54%. Somewhere in the scene, an open notebook with blank lined pages (no writing) and a small hand-drawn-looking pixel cost chart made of shapes only '
                '(U-shaped purple curve, rising red curve, flat blue dashed line).')
COVERS = [
    ('cover_00', '오리엔테이션', 'A bright white lab joined to a cozy small coffee shop "Cafe Koi" (warm wood counter, espresso machine, paper cups with a tiny koi-fish doodle). The Doctor stands in the center as referee with a whistle; Team 1 (Jupanbot with abacus raised, Sia, Haru, X1) on his left, Team 2 (Fruit Fly with magnifying glass raised, Moa, X2, X3) on his right, friendly rivalry.'),
    ('cover_01', '01 비용의 뜻', 'Inside Cafe Koi after closing. X1 holds a ledger drawn only as coin icons; two coin stacks (sales, book costs) on the counter and a translucent office jacket floating beside them. Jupanbot cheers, the Fruit Fly points at the jacket, Haru sits with the Doctor at a small table.'),
    ('cover_02', '02 고정비와 변동비', 'A white classroom; Moa points at five stacked bars (identical blue bottoms, growing green tops) on a screen, X2 holds a tablet, X3 counts on fingers; Haru raises a hand high, Sia keeps hands down.'),
    ('cover_03', '03 평균과 한계', 'Sia presents at a whiteboard with a purple U-shaped curve and a red rising curve crossing its bottom; Haru and the Fruit Fly look at the lowest point through a magnifying glass.'),
    ('cover_04', '04 공헌이익과 손익분기점', 'Moa and the Doctor at the Cafe Koi counter; coins from a coffee cup drop into a jar with a lock icon. Behind, Jupanbot points with the abacus at two straight lines crossing at a glowing point on a screen.'),
    ('cover_05', '05 6대 업종', 'A white presentation hall: left screen with six horizontal stacked bars (Sia, Jupanbot), right screen with a scatter plot of six colored dots (Moa, X2, X3). Six tiny pixel buildings in between: factory, pest-control van, supermarket, restaurant, bakery, server rack. The Doctor holds two blank scorecards.'),
    ('cover_06', '06 영업레버리지', 'A white debate room: Jupanbot and the Fruit Fly at two podiums facing each other; in the center a big seesaw with a heavy iron weight near the pivot and a small coffee cup on the long arm. The Doctor moderates with a small bell.'),
    ('cover_07', '07 미래 시나리오', 'The Cafe Koi counter with a self-order kiosk (blank screen) and a small simple serving robot; Haru presents beside the kiosk; on a wall screen three groups of bars (gray, red, green). Jupanbot excited, the Fruit Fly thoughtful.'),
    ('cover_08', '08 장기 비용', 'Graduation in a white hall: a screen with several dashed U-curves and one thick dark curve hugging their bottoms; five tiny cafe buildings from a small kiosk to a large roastery; both teams hold blank diplomas around the smiling Doctor; a torn movie ticket in a trash bin in the corner.'),
    ('cover_practice', '실전 연습장', 'Three small rooms side by side: Cafe Koi back office with slider control panel, a factory automation control room with a robot arm, a planning room with six tiny industry icons. The Doctor with a clipboard; Sia, Moa and X3 operate the panels.'),
]


def block(t):
    return '```\n' + t.strip() + '\n```\n'


def comic_prompt(n):
    title, cells = COMIC[n]
    who = sorted({PEOPLE[w][0] for w, m, t, p in cells})
    lines = ['A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.',
             'Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.',
             'Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.']
    for i, (w, m, t, p) in enumerate(cells, 1):
        lines.append('Panel %d (top-left, top-right, bottom-left, bottom-right in order) — speaker: %s. %s' % (i, {'doc': 'Doctor', 'robo': 'Jupanbot', 'fly': 'Fruit Fly researcher', 'sia': 'Sia', 'asst': 'Haru', 'moa': 'Moa', 'x1': 'X1', 'x2': 'X2', 'x3': 'X3'}[w], p))
    return title, who, '\n'.join(lines)


def main():
    o = ['# Genspark 요청 꾸러미 — 비용 이론 연구실', '',
         '그림 26장(표지 10 · 4컷 만화 8 · 쉬어 가기 8)을 Genspark에서 만드는 순서예요. 요청 하나에 같은 비율 그림만 3~5장씩 묶었어요.',
         '그림 속에는 **글자를 넣지 않아요.** 표지의 써머리 노트, 만화 대사, 쉬어 가기 설명은 페이지가 HTML로 얹어요(번역 가능, 글자 깨짐 없음).', '',
         '## 0. 준비', '',
         '- `characters/` 폴더의 그림을 매 요청에 첨부해요: `00_cast_sheet.png`(9명 한 장), 박사·하루·초파리 3면도(k02~k04), 개별 그림(robo, sia, moa, x1~x3).',
         '- **요청 1(cover_00)을 먼저 받아** 그림체를 확인하고, 마음에 들면 그 그림을 이후 모든 요청에 「스타일 참고」로 함께 첨부해요.',
         '- 받은 PNG는 아래 저장 이름대로 한 폴더에 모은 뒤 `python3 tools/import_images.py <폴더>` → `python3 tools/make_og.py` → `python3 tools/build.py` 순서로 반영해요.', '',
         '## 1. 모든 요청에 붙이는 공통 문장', '', '**STYLE**', block(STYLE), '**CAST**', block(CAST), '**NEGATIVE** (제외 입력란이 있으면)', block(NEG)]
    reqs = [('요청 1 — 표지 00 (16:9, 1장, 그림체 확인용)', COVERS[:1], 'cover'), ('요청 2 — 표지 01~04 (16:9, 4장)', COVERS[1:5], 'cover'),
            ('요청 3 — 표지 05~08 + 실전 연습장 (16:9, 5장)', COVERS[5:], 'cover')]
    n = 2
    for title, items, kind in reqs:
        o.append('## %d. %s' % (n, title)); n += 1
        o.append('붙여 넣는 순서: STYLE + CAST + LAYOUT + 장면. 한 장씩 차례로 만들어 달라고 하세요.\n')
        o.append('**LAYOUT (표지 공통)**'); o.append(block(COVER_LAYOUT))
        for key, nm, sc in items:
            o.append('**%s — %s** · 저장 이름 `%s.png`' % (key, nm, key)); o.append(block('SCENE: ' + sc))
    for title, rng in [('요청 4 — 4컷 만화 01~04 (4:3, 4장)', range(1, 5)), ('요청 5 — 4컷 만화 05~08 (4:3, 4장)', range(5, 9))]:
        o.append('## %d. %s' % (n, title)); n += 1
        o.append('붙여 넣는 순서: STYLE + CAST + 아래 만화 지시. 말풍선은 반드시 비워 달라고 하세요(대사는 페이지가 아래에 붙여요).\n')
        for k in rng:
            t, who, pr = comic_prompt(k)
            o.append('**comic_%02d — 「%s」** (%s) · 저장 이름 `comic_%02d.png`' % (k, t, ', '.join(who), k)); o.append(block(pr))
    for title, rng in [('요청 6 — 쉬어 가기 01~04 (3:2, 4장)', range(1, 5)), ('요청 7 — 쉬어 가기 05~08 (3:2, 4장)', range(5, 9))]:
        o.append('## %d. %s' % (n, title)); n += 1
        o.append('붙여 넣는 순서: STYLE + CAST + 아래 장면. 3:2 가로 그림, 한 장면 하나.\n')
        for k in rng:
            cap, pr = BREAK[k]
            o.append('**break_%02d — %s** · 저장 이름 `break_%02d.png`' % (k, cap, k)); o.append(block('A calm, warm one-scene illustration, 3:2 landscape. ' + pr))
    o += ['## %d. 저장 이름 체크리스트' % n, '',
          '| 묶음 | 파일 | 개수 |', '|---|---|---|',
          '| 표지 | cover_00 · cover_01 ~ cover_08 · cover_practice | 10 |', '| 4컷 만화 | comic_01 ~ comic_08 | 8 |', '| 쉬어 가기 | break_01 ~ break_08 | 8 |', '| 합계 | | 26 |', '',
          '- [ ] 표지 오른쪽 46%가 비어 있나 (노트 카드 자리)', '- [ ] 만화 말풍선이 비어 있나, 4컷 순서가 왼쪽 위 → 오른쪽 위 → 왼쪽 아래 → 오른쪽 아래인가',
          '- [ ] 그림 속에 글자·숫자가 없나', '- [ ] 주판봇이 베이지색인가, X1~X3이 검은 실루엣인가', '- [ ] 큰 네모 블록이 아니라 촘촘한 픽셀인가 (2배로 키워 얼굴·손 확인)']
    md = '\n'.join(o) + '\n'
    out = os.path.join(ROOT, 'docs', 'genspark')
    open(os.path.join(out, 'GENSPARK_REQUESTS.md'), 'w', encoding='utf-8').write(md)
    with zipfile.ZipFile(os.path.join(out, 'genspark_pack.zip'), 'w', zipfile.ZIP_DEFLATED) as z:
        z.write(os.path.join(out, 'GENSPARK_REQUESTS.md'), 'GENSPARK_REQUESTS.md')
        for f in sorted(os.listdir(os.path.join(out, 'characters'))):
            z.write(os.path.join(out, 'characters', f), 'characters/' + f)
    print('요청문', md.count('저장 이름 `'), '장 · zip 작성')


if __name__ == '__main__':
    main()
