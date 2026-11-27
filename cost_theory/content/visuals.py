# 표지 써머리 노트 · 4컷 만화 · 쉬어 가기 일러스트 (그림은 Genspark, 글자·그래프는 HTML·SVG)
# 그림 속에는 글자를 넣지 않는다. 말풍선 대사·노트 글자·그래프는 페이지가 얹는다.

# 표지 써머리 노트: (머리말, 핵심 줄들, 그래프 키, 맨 아래 한 줄)
NOTE = {
 0: ('비용 이론 한 장 노트', ['비용 = 장부에 적힌 돈 + 포기한 값', 'TC = FC + VC · ATC = AFC + AVC', 'MC는 AVC·ATC의 가장 낮은 점을 지난다', '공헌이익 = P − AVC · BEP = F ÷ (P − v)'], 'all', '단기엔 고정비가 있고, 장기엔 모두 바뀐다'),
 1: ('1. 비용의 뜻', ['명시적 비용 = 장부에 적힌 돈', '암묵적 비용 = 포기한 월급·이자', '경제적 이윤 = 매출 − 명시적 − 암묵적', '카페 코이: 회계 +10만 · 경제 −1만 (하루)'], 'profit', '결정의 비용 = 포기한 것 전부'),
 2: ('2. 고정비와 변동비', ['FC: 0잔이어도 나가는 돈 (30만 원)', 'VC(q): 팔수록 늘어나는 돈', 'TC(q) = FC + VC(q)', '혼합원가 = a + b × 조업도 (고저점법)'], 'tc', '「두 배 팔면 두 배?」 한 질문으로 나눈다'),
 3: ('3. 평균과 한계', ['AFC = FC ÷ q (늘 내려감)', 'ATC = AFC + AVC (U자)', 'MC = ΔTC ÷ Δq (한 잔 더)', 'MC는 AVC·ATC의 바닥을 지난다'], 'curves', '나누면 평균, 하나 더면 한계'),
 4: ('4. 공헌이익과 손익분기점', ['공헌이익 = 매출 − 변동비 = (P − AVC) × q', 'BEP = 30만 ÷ 2,500 = 120잔', '안전한계율 = (200 − 120) ÷ 200 = 40%', '조업중단: P < AVC 바닥(1,500원)'], 'cvp', '직선은 관련범위 안에서만 믿는다'),
 5: ('5. 6대 업종의 비용 구조', ['유통: 원가 88.5% · 고정비 비중 7.8%', 'IT: 원가 8% · 고정비 비중 89.9%', '안전한계: 유통 34.7% > … > 제조 16.2%', '위험 = 공헌이익 대비 고정비의 크기'], 'ind', '원가율이 높다고 위험한 게 아니다'),
 6: ('6. 영업레버리지', ['DOL = 공헌이익 ÷ 영업이익', '제조업: 117 ÷ 19 = 6.16배', '매출 −10% → 영업이익 −61.6%', '노무비 가정 B면 DOL 3.79배'], 'dol', '고정비는 호황엔 날개, 불황엔 추'),
 7: ('7. 미래 시나리오', ['임금 +15%: 서비스 −47.0% · 유통 −12.9%', '자동화 = 변동비(사람) → 고정비(기계)', 's* = DEP × CM ÷ (F × L) = 19.6%', '절감 < s*이면 손익분기점이 오른다'], 'sstar', '자동화의 본전 절감률을 먼저 잰다'),
 8: ('8. 장기 비용과 투자', ['장기: 모든 비용이 바뀐다 (고정비 없음)', 'LRAC = 단기 곡선들의 아래 껍질', 'NPV = 18 × 3.7908 − 32.5 = 35.73억', '매몰비용(이미 쓴 돈)은 결정에서 뺀다'], 'lrac', '앞으로 포기하는 것만 비용이다'),
 'practice': ('실전 연습장 노트', ['카페: P = MC인 잔 수, P < AVC 바닥이면 닫기', '공장: 절감률 > s*인가, 불황 부메랑', '미래: 급여 ÷ 이익이 충격의 크기', '결과보다 가정을 먼저 확인'], 'practice', '무엇을 비용으로 셌나, 무엇을 뺐나'),
}

# 4컷 만화: 제목, [(누구, 표정, 대사, 그림 지시(영어))] × 4 — 말풍선은 비워 그리고 대사는 페이지가 얹는다
COMIC = {
 1: ('흑자인데 손해라고요?', [
     ('x1', 'e16', '장부 보세요! 하루 10만 원 흑자예요!', 'X1 proudly holds up a ledger drawn only as coin icons at the Cafe Koi counter.'),
     ('robo', 'happy', '흑자면 끝! 축하 파티 갑시다!', 'Jupanbot throws pixel confetti, very happy.'),
     ('fly', 'magnify', '사장님, 회사 다니면 하루 얼마 받으셨어요?', 'The Fruit Fly looks through a magnifying glass at a translucent office jacket floating beside the owner (owner shown only from behind).'),
     ('asst', 'shock', '하루 10만 원… 그럼 남는 게 없잖아요?!', 'Haru gasps, two coin stacks of equal height side by side.')]),
 2: ('휴무일에도 돈이 나간다', [
     ('moa', 'smile', '오늘은 휴무! 손님 0명이니까 비용도 0원!', 'Moa flips a closed sign (blank board) on the Cafe Koi door, cheerful.'),
     ('x3', 'e09', '그런데 임대료 고지서가 왔어요…', 'X3 holds an envelope with a house icon, puzzled.'),
     ('sia', 'e07', '기계 할부금도요. 손님이 없어도 나가요.', 'Sia points at the espresso machine with a small calendar icon (no numbers).'),
     ('robo', 'proud', '그게 고정비! 오늘 판정은 고정비조 승!', 'Jupanbot raises the abacus triumphantly; a flat blue dashed line floats above.')]),
 3: ('평균은 새 점수에 끌려간다', [
     ('sia', 'e07', '지금까지 평균 80점이에요.', 'Sia shows a report card with a medium bar (no numbers).'),
     ('x1', 'e04', '다음 시험 90점 받으면요?', 'X1 raises a hand eagerly.'),
     ('sia', 'e16', '평균이 올라가요. 60점이면 내려가고요.', 'A purple bar rises and a green bar falls next to a U-shaped curve on a whiteboard.'),
     ('asst', 'spark', '한 잔 더의 비용도 똑같구나! 평균보다 비싸면 평균이 올라가!', 'Haru has a sparkle moment pointing at the red curve crossing the bottom of the U.')]),
 4: ('몇 잔 팔아야 본전?', [
     ('moa', 'e09', '이모가 몇 잔 팔아야 본전이냐고 물어요.', 'Moa talks with the Doctor at the cafe counter.'),
     ('doc', 'board', '한 잔에 2,500원씩 고정비 빚을 갚는다고 생각해요.', 'The Doctor draws coins dropping one by one into a jar with a lock icon.'),
     ('x3', 'e16', '30만 ÷ 2,500 = 120잔!', 'X3 stacks 12 small cup towers, counting on fingers.'),
     ('fly', 'clip', '단, 바쁜 날엔 한 잔 비용이 올라. 직선은 관련범위 안에서만!', 'The Fruit Fly holds up a clipboard showing a straight line and a curve that split apart at the right.')]),
 5: ('원가율이 높으면 위험하다?', [
     ('sia', 'e07', '유통업은 원가가 88.5%! 제일 위험해요.', 'Sia points at a long red bar on a screen.'),
     ('moa', 'cheer', '그 원가는 팔 때만 나가는 돈이에요!', 'Moa holds a shopping basket; goods and coins move together.'),
     ('x2', 'e16', '고정비 비중으로 다시 그리면 이래요.', 'X2 shows a scatter plot with six colored dots on a tablet.'),
     ('doc', 'judge', '위험은 원가율이 아니라 이익에 비해 큰 고정비예요.', 'The Doctor raises a referee flag between the two screens.')]),
 6: ('시소의 받침점', [
     ('robo', 'calc', '정규직 월급은 고정비예요!', 'Jupanbot at a podium, abacus raised.'),
     ('fly', 'point', '시간제라면 손님 따라 줄이잖아. 변동비야!', 'The Fruit Fly at the opposite podium, pointing.'),
     ('asst', 'shock', '교안도 두 가지로 다 썼어요!', 'Haru holds up two papers with different icons (a lock and a wave).'),
     ('doc', 'smile', '그래서 판정 보류. 두 가정을 모두 계산해요.', 'The Doctor smiles beside a big seesaw with a heavy weight near the pivot.')]),
 7: ('키오스크를 들일까', [
     ('asst', 'e16', '키오스크 들이면 한 잔 변동비가 300원 줄어요!', 'Haru presents next to a self-order kiosk with a blank screen.'),
     ('robo', 'wow', '기계는 월급도 안 받으니 무조건 이득!', 'Jupanbot hugs the kiosk happily.'),
     ('fly', 'magnify', '비 오는 날 80잔이면? 할부금은 그대로야.', 'Rain outside the window, only a few cups on the counter.'),
     ('asst', 'think', '100잔보다 적게 팔면 오히려 손해… 시소랑 똑같네요.', 'Haru looks at two lines crossing on a small chart, thinking.')]),
 8: ('이미 산 영화표', [
     ('robo', 'calc', '조사비 2억이나 썼으니 꼭 해야 해요!', 'Jupanbot clutches a receipt icon, worried.'),
     ('fly', 'point', '그 2억은 해도 안 해도 돌아오지 않아.', 'The Fruit Fly points at a torn movie ticket falling into a bin.'),
     ('moa', 'e09', '재미없는 영화, 표값 아까워서 끝까지 봤었는데…', 'Moa remembers sitting bored in a cinema (thought bubble without text).'),
     ('doc', 'judge', '앞으로의 돈만 세요. NPV로 판단합니다.', 'The Doctor holds a scale weighing future coins against an investment box.')]),
}

# 쉬어 가기 일러스트(1단계와 2단계 사이): 한 줄 설명, 그림 지시(영어)
BREAK = {
 1: ('포기한 것도 비용 — 공부를 고르면 아르바이트비가 날아가요.', 'Haru studies at a desk with a textbook while a translucent part-time-job apron and coins float away out of the window.'),
 2: ('휴대폰 요금처럼 — 기본료는 그대로, 쓴 만큼만 늘어요.', 'X1 holds a giant phone; a fixed blue coin box stays the same while a green data bar grows taller.'),
 3: ('동아리 회비 나눠 내기 — 사람이 많을수록 한 사람 몫이 줄어요.', 'Sia hands out many small slices of one big coin to a line of club members.'),
 4: ('축제 부스의 본전 — 천막값을 컵마다 조금씩 갚아요.', 'Moa sells cups at a school festival booth under a rented tent; a coin jar fills toward a dotted line.'),
 5: ('월세와 하숙 — 줄일 수 없는 돈이 얼마인가.', 'Two friends: one carrying a heavy house-shaped weight, the other a light lunchbox; Haru and Moa.'),
 6: ('시소 — 받침점이 가까울수록 크게 흔들려요.', 'Jupanbot and the Fruit Fly on a playground seesaw; a heavy weight block sits near the pivot.'),
 7: ('정기권 — 많이 타면 이득, 덜 타면 손해.', 'X2 at a bus stop holding a monthly pass; a calendar with many and few ride icons.'),
 8: ('인원수에 맞는 테이블 — 둘이면 2인석, 열이면 단체석.', 'X2 and X3 choosing between a small two-seat table and a long ten-seat table in a restaurant.'),
}
