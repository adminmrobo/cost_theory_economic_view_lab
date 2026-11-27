# Genspark 요청 꾸러미 — 비용 이론 연구실

그림 26장(표지 10 · 4컷 만화 8 · 쉬어 가기 8)을 Genspark에서 만드는 순서예요. 요청 하나에 같은 비율 그림만 3~5장씩 묶었어요.
그림 속에는 **글자를 넣지 않아요.** 표지의 써머리 노트, 만화 대사, 쉬어 가기 설명은 페이지가 HTML로 얹어요(번역 가능, 글자 깨짐 없음).

## 0. 준비

- `characters/` 폴더의 그림을 매 요청에 첨부해요: `00_cast_sheet.png`(9명 한 장), 박사·하루·초파리 3면도(k02~k04), 개별 그림(robo, sia, moa, x1~x3).
- **요청 1(cover_00)을 먼저 받아** 그림체를 확인하고, 마음에 들면 그 그림을 이후 모든 요청에 「스타일 참고」로 함께 첨부해요.
- 받은 PNG는 아래 저장 이름대로 한 폴더에 모은 뒤 `python3 tools/import_images.py <폴더>` → `python3 tools/make_og.py` → `python3 tools/build.py` 순서로 반영해요.

## 1. 모든 요청에 붙이는 공통 문장

**STYLE**
```
High-resolution 16-bit RPG pixel art drawn natively at 1600px width or more, small dense pixels, detailed faces, hands and props, limited warm palette, crisp edges, no blur, bright clean WHITE background (white walls, white floor), copper-brown (#9a5f1c) accents, cute chibi characters, consistent character design matching the attached reference sheet, NO text, NO letters, NO numbers, NO logos anywhere in the image.
```

**CAST**
```
Characters (match the attached reference images exactly; draw only the characters named in the scene):
- Doctor: middle-aged man, spiky black hair with a white streak, round teal glasses, white lab coat over black vest.
- Jupanbot: boxy BEIGE robot, green CRT-monitor face, small antenna, holds a wooden abacus (not a white robot).
- Fruit Fly researcher: small fruit fly with big red compound eyes, blue helmet, white lab coat, magnifying glass.
- Sia: long straight black hair, black maid-style dress with white collar and gray bow, calm.
- Haru: pink hair in twin buns with a blue streak, blue eyes, white coat over a lavender hoodie.
- Moa: long light-brown hair, white frilled headdress, red bow tie, brown dress with white apron, bright smile.
- X1: fully black silhouette with a ponytail and a pink bow. X2: black silhouette with a beret and round teal glasses. X3: black silhouette in a cat-ear hood with yellow drawstrings.
```

**NEGATIVE** (제외 입력란이 있으면)
```
text, letters, Korean characters, numbers, speech text inside balloons, watermark, logo, brand names, dark background, night scene, photorealistic, 3D render, blurry, chunky oversized pixels, upscaled low-resolution grid, white robot, extra characters not in the reference
```

## 2. 요청 1 — 표지 00 (16:9, 1장, 그림체 확인용)
붙여 넣는 순서: STYLE + CAST + LAYOUT + 장면. 한 장씩 차례로 만들어 달라고 하세요.

**LAYOUT (표지 공통)**
```
Wide 16:9 composition. Keep the RIGHT 46% of the image as plain empty white space (a summary notebook card will be placed there by the web page). Characters and the scene on the LEFT 54%. Somewhere in the scene, an open notebook with blank lined pages (no writing) and a small hand-drawn-looking pixel cost chart made of shapes only (U-shaped purple curve, rising red curve, flat blue dashed line).
```

**cover_00 — 오리엔테이션** · 저장 이름 `cover_00.png`
```
SCENE: A bright white lab joined to a cozy small coffee shop "Cafe Koi" (warm wood counter, espresso machine, paper cups with a tiny koi-fish doodle). The Doctor stands in the center as referee with a whistle; Team 1 (Jupanbot with abacus raised, Sia, Haru, X1) on his left, Team 2 (Fruit Fly with magnifying glass raised, Moa, X2, X3) on his right, friendly rivalry.
```

## 3. 요청 2 — 표지 01~04 (16:9, 4장)
붙여 넣는 순서: STYLE + CAST + LAYOUT + 장면. 한 장씩 차례로 만들어 달라고 하세요.

**LAYOUT (표지 공통)**
```
Wide 16:9 composition. Keep the RIGHT 46% of the image as plain empty white space (a summary notebook card will be placed there by the web page). Characters and the scene on the LEFT 54%. Somewhere in the scene, an open notebook with blank lined pages (no writing) and a small hand-drawn-looking pixel cost chart made of shapes only (U-shaped purple curve, rising red curve, flat blue dashed line).
```

**cover_01 — 01 비용의 뜻** · 저장 이름 `cover_01.png`
```
SCENE: Inside Cafe Koi after closing. X1 holds a ledger drawn only as coin icons; two coin stacks (sales, book costs) on the counter and a translucent office jacket floating beside them. Jupanbot cheers, the Fruit Fly points at the jacket, Haru sits with the Doctor at a small table.
```

**cover_02 — 02 고정비와 변동비** · 저장 이름 `cover_02.png`
```
SCENE: A white classroom; Moa points at five stacked bars (identical blue bottoms, growing green tops) on a screen, X2 holds a tablet, X3 counts on fingers; Haru raises a hand high, Sia keeps hands down.
```

**cover_03 — 03 평균과 한계** · 저장 이름 `cover_03.png`
```
SCENE: Sia presents at a whiteboard with a purple U-shaped curve and a red rising curve crossing its bottom; Haru and the Fruit Fly look at the lowest point through a magnifying glass.
```

**cover_04 — 04 공헌이익과 손익분기점** · 저장 이름 `cover_04.png`
```
SCENE: Moa and the Doctor at the Cafe Koi counter; coins from a coffee cup drop into a jar with a lock icon. Behind, Jupanbot points with the abacus at two straight lines crossing at a glowing point on a screen.
```

## 4. 요청 3 — 표지 05~08 + 실전 연습장 (16:9, 5장)
붙여 넣는 순서: STYLE + CAST + LAYOUT + 장면. 한 장씩 차례로 만들어 달라고 하세요.

**LAYOUT (표지 공통)**
```
Wide 16:9 composition. Keep the RIGHT 46% of the image as plain empty white space (a summary notebook card will be placed there by the web page). Characters and the scene on the LEFT 54%. Somewhere in the scene, an open notebook with blank lined pages (no writing) and a small hand-drawn-looking pixel cost chart made of shapes only (U-shaped purple curve, rising red curve, flat blue dashed line).
```

**cover_05 — 05 6대 업종** · 저장 이름 `cover_05.png`
```
SCENE: A white presentation hall: left screen with six horizontal stacked bars (Sia, Jupanbot), right screen with a scatter plot of six colored dots (Moa, X2, X3). Six tiny pixel buildings in between: factory, pest-control van, supermarket, restaurant, bakery, server rack. The Doctor holds two blank scorecards.
```

**cover_06 — 06 영업레버리지** · 저장 이름 `cover_06.png`
```
SCENE: A white debate room: Jupanbot and the Fruit Fly at two podiums facing each other; in the center a big seesaw with a heavy iron weight near the pivot and a small coffee cup on the long arm. The Doctor moderates with a small bell.
```

**cover_07 — 07 미래 시나리오** · 저장 이름 `cover_07.png`
```
SCENE: The Cafe Koi counter with a self-order kiosk (blank screen) and a small simple serving robot; Haru presents beside the kiosk; on a wall screen three groups of bars (gray, red, green). Jupanbot excited, the Fruit Fly thoughtful.
```

**cover_08 — 08 장기 비용** · 저장 이름 `cover_08.png`
```
SCENE: Graduation in a white hall: a screen with several dashed U-curves and one thick dark curve hugging their bottoms; five tiny cafe buildings from a small kiosk to a large roastery; both teams hold blank diplomas around the smiling Doctor; a torn movie ticket in a trash bin in the corner.
```

**cover_practice — 실전 연습장** · 저장 이름 `cover_practice.png`
```
SCENE: Three small rooms side by side: Cafe Koi back office with slider control panel, a factory automation control room with a robot arm, a planning room with six tiny industry icons. The Doctor with a clipboard; Sia, Moa and X3 operate the panels.
```

## 5. 요청 4 — 4컷 만화 01~04 (4:3, 4장)
붙여 넣는 순서: STYLE + CAST + 아래 만화 지시. 말풍선은 반드시 비워 달라고 하세요(대사는 페이지가 아래에 붙여요).

**comic_01 — 「흑자인데 손해라고요?」** (미공개 X1, 조수 하루, 주판봇, 초파리 연구원) · 저장 이름 `comic_01.png`
```
A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.
Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.
Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.
Panel 1 (top-left, top-right, bottom-left, bottom-right in order) — speaker: X1. X1 proudly holds up a ledger drawn only as coin icons at the Cafe Koi counter.
Panel 2 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Jupanbot. Jupanbot throws pixel confetti, very happy.
Panel 3 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Fruit Fly researcher. The Fruit Fly looks through a magnifying glass at a translucent office jacket floating beside the owner (owner shown only from behind).
Panel 4 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Haru. Haru gasps, two coin stacks of equal height side by side.
```

**comic_02 — 「휴무일에도 돈이 나간다」** (미공개 X3, 인턴 모아, 인턴 시아, 주판봇) · 저장 이름 `comic_02.png`
```
A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.
Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.
Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.
Panel 1 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Moa. Moa flips a closed sign (blank board) on the Cafe Koi door, cheerful.
Panel 2 (top-left, top-right, bottom-left, bottom-right in order) — speaker: X3. X3 holds an envelope with a house icon, puzzled.
Panel 3 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Sia. Sia points at the espresso machine with a small calendar icon (no numbers).
Panel 4 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Jupanbot. Jupanbot raises the abacus triumphantly; a flat blue dashed line floats above.
```

**comic_03 — 「평균은 새 점수에 끌려간다」** (미공개 X1, 인턴 시아, 조수 하루) · 저장 이름 `comic_03.png`
```
A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.
Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.
Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.
Panel 1 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Sia. Sia shows a report card with a medium bar (no numbers).
Panel 2 (top-left, top-right, bottom-left, bottom-right in order) — speaker: X1. X1 raises a hand eagerly.
Panel 3 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Sia. A purple bar rises and a green bar falls next to a U-shaped curve on a whiteboard.
Panel 4 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Haru. Haru has a sparkle moment pointing at the red curve crossing the bottom of the U.
```

**comic_04 — 「몇 잔 팔아야 본전?」** (미공개 X3, 박사, 인턴 모아, 초파리 연구원) · 저장 이름 `comic_04.png`
```
A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.
Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.
Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.
Panel 1 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Moa. Moa talks with the Doctor at the cafe counter.
Panel 2 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Doctor. The Doctor draws coins dropping one by one into a jar with a lock icon.
Panel 3 (top-left, top-right, bottom-left, bottom-right in order) — speaker: X3. X3 stacks 12 small cup towers, counting on fingers.
Panel 4 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Fruit Fly researcher. The Fruit Fly holds up a clipboard showing a straight line and a curve that split apart at the right.
```

## 6. 요청 5 — 4컷 만화 05~08 (4:3, 4장)
붙여 넣는 순서: STYLE + CAST + 아래 만화 지시. 말풍선은 반드시 비워 달라고 하세요(대사는 페이지가 아래에 붙여요).

**comic_05 — 「원가율이 높으면 위험하다?」** (미공개 X2, 박사, 인턴 모아, 인턴 시아) · 저장 이름 `comic_05.png`
```
A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.
Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.
Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.
Panel 1 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Sia. Sia points at a long red bar on a screen.
Panel 2 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Moa. Moa holds a shopping basket; goods and coins move together.
Panel 3 (top-left, top-right, bottom-left, bottom-right in order) — speaker: X2. X2 shows a scatter plot with six colored dots on a tablet.
Panel 4 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Doctor. The Doctor raises a referee flag between the two screens.
```

**comic_06 — 「시소의 받침점」** (박사, 조수 하루, 주판봇, 초파리 연구원) · 저장 이름 `comic_06.png`
```
A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.
Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.
Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.
Panel 1 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Jupanbot. Jupanbot at a podium, abacus raised.
Panel 2 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Fruit Fly researcher. The Fruit Fly at the opposite podium, pointing.
Panel 3 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Haru. Haru holds up two papers with different icons (a lock and a wave).
Panel 4 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Doctor. The Doctor smiles beside a big seesaw with a heavy weight near the pivot.
```

**comic_07 — 「키오스크를 들일까」** (조수 하루, 주판봇, 초파리 연구원) · 저장 이름 `comic_07.png`
```
A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.
Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.
Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.
Panel 1 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Haru. Haru presents next to a self-order kiosk with a blank screen.
Panel 2 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Jupanbot. Jupanbot hugs the kiosk happily.
Panel 3 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Fruit Fly researcher. Rain outside the window, only a few cups on the counter.
Panel 4 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Haru. Haru looks at two lines crossing on a small chart, thinking.
```

**comic_08 — 「이미 산 영화표」** (박사, 인턴 모아, 주판봇, 초파리 연구원) · 저장 이름 `comic_08.png`
```
A 4-panel comic page, 4:3 landscape, 2 x 2 grid of equal panels with thick black borders and white gutters.
Each panel has ONE EMPTY white speech balloon (completely blank, no text) near the speaking character; leave room in the balloon.
Same art style and same characters in every panel. Setting: Cafe Koi and the white lab.
Panel 1 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Jupanbot. Jupanbot clutches a receipt icon, worried.
Panel 2 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Fruit Fly researcher. The Fruit Fly points at a torn movie ticket falling into a bin.
Panel 3 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Moa. Moa remembers sitting bored in a cinema (thought bubble without text).
Panel 4 (top-left, top-right, bottom-left, bottom-right in order) — speaker: Doctor. The Doctor holds a scale weighing future coins against an investment box.
```

## 7. 요청 6 — 쉬어 가기 01~04 (3:2, 4장)
붙여 넣는 순서: STYLE + CAST + 아래 장면. 3:2 가로 그림, 한 장면 하나.

**break_01 — 포기한 것도 비용 — 공부를 고르면 아르바이트비가 날아가요.** · 저장 이름 `break_01.png`
```
A calm, warm one-scene illustration, 3:2 landscape. Haru studies at a desk with a textbook while a translucent part-time-job apron and coins float away out of the window.
```

**break_02 — 휴대폰 요금처럼 — 기본료는 그대로, 쓴 만큼만 늘어요.** · 저장 이름 `break_02.png`
```
A calm, warm one-scene illustration, 3:2 landscape. X1 holds a giant phone; a fixed blue coin box stays the same while a green data bar grows taller.
```

**break_03 — 동아리 회비 나눠 내기 — 사람이 많을수록 한 사람 몫이 줄어요.** · 저장 이름 `break_03.png`
```
A calm, warm one-scene illustration, 3:2 landscape. Sia hands out many small slices of one big coin to a line of club members.
```

**break_04 — 축제 부스의 본전 — 천막값을 컵마다 조금씩 갚아요.** · 저장 이름 `break_04.png`
```
A calm, warm one-scene illustration, 3:2 landscape. Moa sells cups at a school festival booth under a rented tent; a coin jar fills toward a dotted line.
```

## 8. 요청 7 — 쉬어 가기 05~08 (3:2, 4장)
붙여 넣는 순서: STYLE + CAST + 아래 장면. 3:2 가로 그림, 한 장면 하나.

**break_05 — 월세와 하숙 — 줄일 수 없는 돈이 얼마인가.** · 저장 이름 `break_05.png`
```
A calm, warm one-scene illustration, 3:2 landscape. Two friends: one carrying a heavy house-shaped weight, the other a light lunchbox; Haru and Moa.
```

**break_06 — 시소 — 받침점이 가까울수록 크게 흔들려요.** · 저장 이름 `break_06.png`
```
A calm, warm one-scene illustration, 3:2 landscape. Jupanbot and the Fruit Fly on a playground seesaw; a heavy weight block sits near the pivot.
```

**break_07 — 정기권 — 많이 타면 이득, 덜 타면 손해.** · 저장 이름 `break_07.png`
```
A calm, warm one-scene illustration, 3:2 landscape. X2 at a bus stop holding a monthly pass; a calendar with many and few ride icons.
```

**break_08 — 인원수에 맞는 테이블 — 둘이면 2인석, 열이면 단체석.** · 저장 이름 `break_08.png`
```
A calm, warm one-scene illustration, 3:2 landscape. X2 and X3 choosing between a small two-seat table and a long ten-seat table in a restaurant.
```

## 9. 저장 이름 체크리스트

| 묶음 | 파일 | 개수 |
|---|---|---|
| 표지 | cover_00 · cover_01 ~ cover_08 · cover_practice | 10 |
| 4컷 만화 | comic_01 ~ comic_08 | 8 |
| 쉬어 가기 | break_01 ~ break_08 | 8 |
| 합계 | | 26 |

- [ ] 표지 오른쪽 46%가 비어 있나 (노트 카드 자리)
- [ ] 만화 말풍선이 비어 있나, 4컷 순서가 왼쪽 위 → 오른쪽 위 → 왼쪽 아래 → 오른쪽 아래인가
- [ ] 그림 속에 글자·숫자가 없나
- [ ] 주판봇이 베이지색인가, X1~X3이 검은 실루엣인가
- [ ] 큰 네모 블록이 아니라 촘촘한 픽셀인가 (2배로 키워 얼굴·손 확인)
