# 이미지 프롬프트 — 비용 이론 연구실

생성 도구(Genspark 등)에 그대로 붙여 넣는 프롬프트예요. **표지 10장(16:9)은 꼭 필요**하고, **장면 그림 8장(3:2)은 선택**이에요.
캐릭터 기본 그림은 연구실 캐릭터 팩(adminmrobo/fruitfly-lab-expressions)의 설정 그림을 요청마다 함께 올려 주세요. 목차 표지(cover_00)를 먼저 받아 그림체를 확인한 뒤, 나머지 요청에 참고 그림으로 함께 올려요.

그림이 아직 없을 때도 페이지는 완성 상태예요. 표지 자리는 픽셀 비용 곡선 대체 표지가, 공유 미리보기는 `tools/make_og.py`의 임시 그림이 채워요.

---

## 1. 그림 전체 목록

| 구분 | 파일 이름 | 비율 · 받을 크기 | 넣을 곳 · 변환 |
|---|---|---|---|
| 새로 그림 (필수) | cover_00 ~ cover_08, cover_practice (10장) | 16:9 · 가로 1600 이상 PNG | `img/cover/` · LANCZOS 1600×900 WebP, 220 KB 이하 |
| 새로 그림 (선택) | scene_01_lv1 ~ scene_08_lv1 (8장) | 3:2 · 가로 1600 이상 PNG | `img/scene/` · LANCZOS 1200×800 WebP, 180 KB 이하 |
| 표지에서 자름 | og_*.webp | 1200×630 | `img/og/` · `tools/make_og.py`가 표지에서 자름 |
| 캐릭터 팩 재사용 | 표정 그림 (`assets/sprites.js`) | 96px | 말풍선 (새로 그릴 필요 없음) |

받은 그림을 `img/cover/cover_NN.webp`로 넣고 `python3 tools/build.py`를 다시 돌리면 대체 표지가 그림으로 바뀌어요. 픽셀 깨짐 보정 코드(px-fix v1)가 모든 페이지에 들어 있으니 `image-rendering`을 따로 지정하지 마세요.

## 2. 모든 요청에 같이 붙이는 공통 문장

**그림체 (STYLE)** — 모든 프롬프트 맨 앞에 붙여요. 큰 네모 블록이 아니라 촘촘하고 세밀한 픽셀아트로 받아요.
```
High-resolution 16-bit RPG pixel art drawn natively at 1600px width or more, small dense pixels,
detailed faces, hands and props, limited warm palette, crisp edges, no blur,
bright clean WHITE background (white walls, white floor), copper-brown (#9a5f1c) accents,
cute chibi characters, consistent character design matching the attached reference sheet,
NO text, NO letters, NO numbers, NO logos anywhere in the image.
```

**캐릭터 설명 (CAST)** — 첨부 그림과 함께 붙여요.
```
Characters (match the attached reference images exactly):
- Doctor (referee): middle-aged man, spiky black hair with a white streak, round teal glasses, white lab coat over black vest, cheerful.
- Jupanbot (Team 1 "Fixed-cost team" leader): boxy beige robot, green CRT-monitor face, small antenna, holds a wooden abacus. (beige, NOT a white robot)
- Fruit Fly researcher (Team 2 "Variable-cost team" leader): a small fruit fly with big red compound eyes, blue helmet, white lab coat, magnifying glass.
- Sia (Team 1, intern 1): long straight black hair, black maid-style dress with white collar and gray bow, calm.
- Haru (Team 1, assistant): pink hair in twin buns with a blue streak, blue eyes, white coat over a lavender hoodie.
- X1 (Team 1): fully black silhouette with a ponytail and a pink bow, only small white eyes and pink cheeks visible.
- Moa (Team 2, intern 2): long light-brown hair, white frilled headdress, red bow tie, brown dress with white apron, bright smile.
- X2 (Team 2): fully black silhouette with a beret and round teal glasses.
- X3 (Team 2): fully black silhouette in a cat-ear hood with yellow drawstrings.
```

**구도 (LAYOUT, 표지 전용)**
```
Wide 16:9 composition. Keep the RIGHT 40% of the image mostly empty white space (a title will be placed there later).
Characters and the main scene on the LEFT 60%.
Cost motif = a cozy small coffee shop "Cafe Koi" (warm wood counter, espresso machine, paper cups with a tiny koi-fish doodle, NO letters),
plus pixel cost charts drawn as shapes only: a U-shaped purple curve, a rising red curve, a flat blue dashed line, stacked blue-and-green bars.
```

**빼 달라는 말 (NEGATIVE)**
```
text, letters, Korean characters, numbers, watermark, logo, brand names, dark background, night scene, photorealistic, 3D render,
blurry, smooth gradients, chunky oversized pixels, upscaled low-resolution grid, white robot, extra characters not in the reference
```

---

## 3. 표지 프롬프트 10장 (16:9)

> 붙여 넣는 순서: **STYLE + CAST + LAYOUT + 아래 SCENE**. 그림 속 글자는 넣지 않아요(제목은 페이지가 얹어요).

### cover_00 — 오리엔테이션 (가장 먼저 받기)
```
SCENE: A bright white lab connected to a cozy small coffee shop (Cafe Koi) through a wide open doorway.
On the lab wall: a large pixel chart with a U-shaped purple curve, a rising red curve and a flat blue dashed line.
The Doctor stands in the center as a referee with a small whistle.
On his left, Team 1 lines up: Jupanbot (leader, raising the abacus), Sia, Haru, X1.
On his right, Team 2 lines up: the Fruit Fly researcher (leader, raising the magnifying glass), Moa, X2, X3.
Friendly competitive smiles. All characters on the left 60% of the frame.
```

### cover_01 — 비용이란 무엇인가 (상담 + X1 개인발표)
```
SCENE: Inside Cafe Koi after closing. X1 holds up a simple ledger drawn only as pixel boxes and coins (no writing).
On the counter, two stacks of coins: a tall stack (sales) and a slightly shorter stack (book costs),
and a ghostly translucent office-worker jacket floating beside them (the salary the owner gave up).
Haru sits with the Doctor at a small table, looking relieved. Jupanbot cheers at the coins; the Fruit Fly points at the ghost jacket with the magnifying glass.
```

### cover_02 — 단기 비용 (2조 시각화 발표 + 역할극)
```
SCENE: A white classroom. A big screen shows five stacked bars: identical blue bottoms and green tops that grow taller from left to right.
Moa points at the screen, X2 holds a pixel tablet, X3 counts on fingers.
In front, team members play a role game: Haru (as coffee beans) raises a hand high, Sia (as rent) keeps hands down, X3 raises a hand halfway.
```

### cover_03 — 평균비용과 한계비용 (시아 개인발표 + 상담)
```
SCENE: Sia presents at a whiteboard showing a purple U-shaped curve and a red rising curve that crosses the bottom of the U.
A small pixel report card with grade bars sits beside the chart (no numbers).
Haru sits with the Fruit Fly researcher in a corner, both looking at a magnifying glass over the curve's lowest point.
```

### cover_04 — 공헌이익과 손익분기점 (상담 + 1조 CVP 발표)
```
SCENE: Moa talks with the Doctor at the Cafe Koi counter; a coffee cup and a small pile of coins are split into two parts (one part goes to a jar labeled only with a lock icon = fixed costs).
Behind, Team 1 presents a chart with two straight lines (blue rising steeply, red rising gently from a higher start) crossing at a glowing point.
Jupanbot points at the crossing with the abacus.
```

### cover_05 — 6대 업종의 비용 구조 (두 조 시각화 대결)
```
SCENE: A white presentation hall with two screens. Left screen: six horizontal stacked bars (red, purple, green segments) — Team 1 (Sia, Jupanbot) presents.
Right screen: a scatter plot with six colored dots — Team 2 (Moa, X2, X3) presents.
Between the screens, six tiny pixel buildings: a factory, a pest-control van, a supermarket, a restaurant, a bakery, a server rack.
The Doctor stands in the middle holding two scorecards (blank).
```

### cover_06 — 영업레버리지 (조별 토론)
```
SCENE: A white debate room with two podiums. Jupanbot (Team 1) and the Fruit Fly (Team 2) face each other.
In the center, a big pixel seesaw: a heavy iron weight block sits near the pivot on one side, and a small coffee cup on the long arm on the other side, tilting dramatically.
Sia and Moa watch from the sides; the Doctor sits as moderator with a small bell.
```

### cover_07 — 미래 시나리오 (2조 발표 + 하루 개인발표)
```
SCENE: The Cafe Koi counter with a new self-order kiosk (blank screen) and a small friendly serving robot (simple shapes, not a character from the cast).
Haru presents beside the kiosk, holding a pointer. On a wall screen, three groups of bars (gray, red, green) for three futures.
Moa and X3 present the screen; Jupanbot looks excited, the Fruit Fly looks thoughtful holding a magnifying glass.
```

### cover_08 — 장기 비용 (상담 + 졸업 발표)
```
SCENE: A white hall at graduation. On a big screen, several dashed U-shaped curves of different sizes with one thick dark curve hugging their bottoms.
Below, five tiny pixel cafe buildings from small kiosk to large roastery, lined up from left to right.
Both teams stand together holding paper diplomas (blank), the Doctor in the center smiling. One small torn movie ticket floats in a trash bin in the corner (sunk cost).
```

### cover_practice — 실전 연습장 (비용 사업장 시뮬레이터)
```
SCENE: Three small rooms side by side: Cafe Koi's back office (coffee cups, a control panel with sliders),
a factory automation control room (robot arm, gears, a control panel), and a futuristic planning room (six tiny industry icons on a table, a calendar wall without numbers).
The Doctor stands in front with a clipboard; Sia, Moa and X3 operate the control panels.
```

---

## 4. 장면 그림 8장 (선택, 3:2) — 각 장 1단계 「일상으로 치면」 상자

> 붙여 넣는 순서: **STYLE + CAST + 아래 SCENE**. 캐릭터는 그 장면에 필요한 사람만.

| 파일 | 장면 |
|---|---|
| scene_01_lv1 | Haru at a desk with a textbook and a small receipt, while a translucent part-time-job apron floats away (the job she gave up for studying). |
| scene_02_lv1 | A phone with a fixed monthly plan coin box and a growing data bar; X1 looks at it, the fixed box stays the same size. |
| scene_03_lv1 | A club room: one rent coin split into many small pieces handed to many members; Sia hands out pieces. |
| scene_04_lv1 | A school festival tteokbokki booth under a rented tent; Moa counts cups, a small coin jar fills toward a dotted line. |
| scene_05_lv1 | Two friends comparing pocket-money notebooks drawn as colored bars (no writing); Haru and Moa. |
| scene_06_lv1 | A playground seesaw with a heavy weight near the pivot; Jupanbot and the Fruit Fly on each side. |
| scene_07_lv1 | A shopping basket with price tags shown only as up-arrows; two family houses, one feeling heavier. |
| scene_08_lv1 | A restaurant with a two-person table and a ten-person table; X2 and X3 choosing seats. |

## 5. 저장 이름 체크리스트

- [ ] cover_00 → 그림체 확인 → 나머지 표지 요청에 참고 그림으로 함께 올림
- [ ] cover_01 ~ cover_08, cover_practice
- [ ] (선택) scene_01_lv1 ~ scene_08_lv1
- [ ] 받은 PNG → WebP 변환(LANCZOS) → `img/cover/`, `img/scene/`
- [ ] `python3 tools/make_og.py` (표지에서 공유 미리보기 다시 자르기) → `python3 tools/build.py` → `python3 tools/check.py`
- [ ] 아웃트로 표정이 대결 결과와 맞는지 확인 (01·04·06·08장 초파리 조장 승, 02·03·05·07장 주판봇 조장 승)
