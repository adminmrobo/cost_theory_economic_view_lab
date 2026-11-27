"""오리엔테이션(목차) 페이지 조립"""
import os

FORMAT_NOTE = [
    ('상담', '조원 한 명이 박사(또는 조장)에게 막히는 점을 털어놓고 함께 푸는 장면', 'consult'),
    ('조별발표', '한 조가 데이터 시각화 슬라이드로 발표하고, 다른 조가 질문하며 심판이 평가', 'team'),
    ('개인발표', '조원 한 명이 자기 생활 속 예시로 개념을 발표', 'solo'),
    ('토론', '두 조가 서로 다른 주장을 맡아 근거로 맞붙음', 'debate'),
    ('역할극', '조원들이 비용 항목이 되어 직접 움직여 보는 수업', 'role'),
    ('쪽지시험', '단계 끝 확인 퀴즈와 마지막 장의 종합 점검', 'quiz'),
]
TOPICS = {1: '비용의 언어', 2: '평균과 한계', 3: '업종과 레버리지', 4: '미래와 장기'}


def build(B, chs):
    esc, img, says = B.esc, B.img, B.says
    B.GLOSS = {'기회비용': '어떤 것을 고를 때 포기한 대안 가운데 가장 좋은 것의 값.',
               '고정비': '단기에 판매량과 상관없이 일정한 비용.', '변동비': '판매량에 따라 늘거나 줄어드는 비용.'}
    n = len(chs)
    o = [B.head(B.SERIES + ' · 오리엔테이션', '경제학·데이터·코드를 처음 배우는 분을 위한 비용 이론 %d장 + 실전 연습장. 카페 코이와 교안 6대 업종 사례로 경제학의 비용과 관리회계(고정비·변동비·공헌이익)를 잇는 연구실 해설 시리즈.' % n)]
    o.append('<nav class="top" aria-label="목차"><a class="logo" href="index.html">%s</a><a href="#three">3줄 요약</a><a href="#cast">두 조</a><a href="#pillars">네 기둥</a><a href="#bridge">두 사전</a><a href="#terms">용어</a><a href="#toc">목차</a><a href="#how">수업 방식</a><a href="exercise/index.html">연습 문제</a><a href="practice/index.html">실전 연습장</a></nav><div id="prog"></div>' % B.LOGO)
    o.append(B.cover_html('cover_00', '비용 이론 : 이론에서 실무까지', '오리엔테이션 · 00', '카페 코이와 6대 업종으로 보는 경제학의 비용 — %d장 + 실전 연습장' % n, '비용 이론 연구실 표지 — 카페 코이 앞의 두 조와 심판 박사',
                          chars=[('doc', 'front'), ('robo', 'happy'), ('fly', 'point'), ('asst', 'smile')], note=B.NOTE[0]))
    o.append(f'''<header class="hero"><div class="wrap"><div class="kicker">연구실 해설 시리즈 · 경제학 × 관리회계 · 경제학·데이터·코드 입문자용</div><h1>{esc(B.SERIES)}</h1>
<p class="q">핵심 질문 — 장부의 비용과 경제학의 비용은 무엇이 같고 무엇이 다르며, 그 차이가 가게와 회사의 결정을 어떻게 바꿀까?</p>
<p>{B.rich('비용은 「장부에 적힌 돈」만이 아니에요. 경제학은 포기한 것의 값([[기회비용]])까지 세고, 판매량에 따라 [[고정비]]와 [[변동비]]로 나눠 곡선으로 그려요. 이 시리즈는 회계 사례(교안 두 덱)를 경제학의 비용 이야기로 다시 풀어, 동네 카페 「카페 코이」와 6대 업종(제조·서비스·유통·요식·베이커리·IT)의 비용 구조, 그리고 인건비·자동화 미래 시나리오까지 {n}개 장으로 따라가요.')}</p>
<div class="kpis"><div class="kpi g"><b>{n}장</b><span>한 장에 2~3단계, 20~28분</span></div><div class="kpi m"><b>2개 조</b><span>고정비조 vs 변동비조</span></div><div class="kpi a"><b>17개</b><span>직접 움직여 보는 그림 실험</span></div><div class="kpi r"><b>3곳</b><span>실전 연습장 사업장</span></div></div>''' + says([('doc', 'front', '안녕하세요, 이 연구실의 심판 박사입니다. 경제학이 처음이어도, 데이터와 코드가 처음이어도 괜찮아요. 본문에는 코드가 없고, 궁금한 분만 접기 상자를 펼치면 돼요.'),
                                                                                                                                                                       ('asst', 'smile', '저도 처음이에요. 모르는 게 나오면 제가 먼저 손을 들게요!')]) + '</div></header>')
    o.append('''<div class="wrap"><div class="three" id="three"><h2>처음 오신 분께 — 이 시리즈를 3줄로</h2><ol>
<li><b>무엇을:</b> 비용의 뜻(1장)과 고정비·변동비(2장), 평균·한계비용(3장), 공헌이익·손익분기점(4장)을 배우고, 6대 업종의 비용 구조(5장)와 영업레버리지(6장), 미래 시나리오(7장), 장기 비용과 투자(8장)로 넓혀요.</li>
<li><b>왜 중요한가:</b> 가격을 정하고, 몇 개를 팔지 정하고, 문을 열지·설비를 살지 정하는 모든 결정이 「어떤 비용을 세느냐」에서 갈려요.</li>
<li><b>생활·현장에서는:</b> 카페 창업, 공장 자동화, 인건비 뉴스, 업종 기사 읽기, 투자 회의의 「이미 쓴 돈」 논쟁까지 바로 쓰여요.</li></ol>
<p class="note">각 장 앞의 「오늘의 장면」(상담·발표·토론)부터 읽으면 개념이 어디에 쓰이는지 먼저 보여요. 수식 상자를 건너뛰어도 그림 실험과 비유로 따라올 수 있어요.</p></div></div>''')
    castl = ''.join('<div>%s<div><span class="role">%s</span><b>%s</b><span>%s</span></div></div>' % (img(w, B.PEOPLE[w][2], cls=''), esc(B.PEOPLE[w][1]), esc(B.PEOPLE[w][0]), esc(B.PEOPLE[w][3])) for w in B.CAST_ORDER)
    o.append(f'''<section class="level" id="cast"><div class="wrap"><h2>등장인물 — 심판 1명, 조장 2명, 조원 6명</h2><div class="cast">{castl}</div>
{B.groups_html()}
<p class="note">1조 「고정비조」는 늘 그대로인 비용을 먼저 보는 쪽, 2조 「변동비조」는 팔수록 움직이는 비용을 먼저 보는 쪽이 특기예요. 조장 둘은 장마다 「조장 대결」로 맞붙고, 심판 박사는 계산 결과로만 판정해요.</p></div></section>''')
    pill = []
    for p in (1, 2, 3, 4):
        items = ''.join('<li><a href="%s.html">%02d %s</a></li>' % (c['slug'], c['no'], esc(c['title'])) for c in chs if c.get('pillar') == p)
        pill.append('<div><b>기둥 %d · %s</b><ul>%s</ul></div>' % (p, TOPICS[p], items))
    o.append('''<section class="level" id="pillars"><div class="wrap"><h2>네 기둥 — 이 시리즈의 큰 그림</h2>
<p>원자료는 세 가지예요. 손글씨 노트 「Concept of Cost」(경제학의 비용 개념), 교안 ① 「산업별 재무제표 분석과 기업가치 전망」(6대 업종과 미래 시나리오), 교안 ② 「11주차 재무제표의 한계 · 관리회계의 조명」(원가행태·CVP·영업레버리지·자동화 결정). 이 연구실은 이 셋을 네 기둥으로 엮었어요.</p>
<div class="steps">''' + ''.join(pill) + '''</div>
<details><summary>원자료 노트 「Concept of Cost」 보기 (영어 손글씨 노트)</summary><p class="note">노트의 6번 그림에서 MC가 AC와 만나는 점은 AC의 바닥보다 조금 오른쪽에 그려져 있어요. 03장에서는 7번 상자의 문장(「MC는 AC·AVC의 최저점을 지난다」)대로 바로잡아 그렸어요.</p><img loading="lazy" src="img/source/src_cost_concept.webp" width="1097" height="1434" alt="비용 개념 손글씨 노트"></details>
<p class="note">교안 PDF 원본 두 개는 저장소의 <code>source/</code> 폴더에 있어요.</p>
</div></section>''')
    BR = [('기회비용 (암묵적 비용 포함)', '관련원가 · 매몰원가', '결정에는 앞으로 포기하는 것만 센다', 1),
          ('고정비 FC · 변동비 VC (단기)', '원가행태 — 고정원가 · 변동원가', '팔수록 늘어나는가', 2),
          ('총비용 함수 추정', '혼합원가 쪼개기 (고저점법 · 회귀)', '비용 = a + b × 조업도', 2),
          ('평균변동비 AVC의 평평한 바닥', '단위당 변동비 v (관련범위)', '관련범위 안에서는 직선으로 본다', 4),
          ('가격 − 평균변동비 (P − AVC)', '단위당 공헌이익', '고정비를 갚는 몫', 4),
          ('P = ATC 최저점 (손익분기 가격)', '손익분기점 F ÷ (P − v)', '이익이 0이 되는 곳', 4),
          ('P = AVC 최저점 (조업중단점)', '특별주문·단기 의사결정', '변동비만 넘으면 단기엔 연다', 4),
          ('고정 투입 · 가변 투입', '노무비 가정 A(고정) · B(변동)', '단기에 바꿀 수 있는가', 6),
          ('고정비가 이윤의 민감도를 키움', '영업레버리지도 DOL', '공헌이익 ÷ 영업이익', 6),
          ('투입 가격 상승 · 요소 대체', '시나리오 분석 · 경계 절감률 s*', '사람 → 기계 = 변동비 → 고정비', 7),
          ('장기평균비용 · 규모의 경제', '설비 투자 · NPV', '장기에는 모든 비용이 바뀐다', 8)]
    brow = ''.join('<tr><td><b>%s</b></td><td><b>%s</b></td><td>%s</td><td><a href="%s.html">%02d장</a></td></tr>' % (esc(a), esc(b2), esc(c), [x for x in chs if x['no'] == k][0]['slug'], k) for a, b2, c, k in BR)
    o.append('<section class="level" id="bridge"><div class="wrap"><h2>두 사전 나란히 — 경제학의 말 ↔ 관리회계의 말</h2><p>이 시리즈의 가장 큰 목표는 두 학문이 같은 것을 다른 이름으로 부른다는 것을 보는 거예요. 막히면 이 표로 돌아오세요.</p><div class="tw"><table class="tb"><thead><tr><th>경제학에서는</th><th>관리회계에서는</th><th>한 줄로</th><th>나오는 곳</th></tr></thead><tbody>%s</tbody></table></div></div></section>' % brow)
    TERMS = [('명시적 · 암묵적 비용', '장부에 적힌 돈 · 포기한 값', '교재비 · 포기한 알바비', 1), ('경제적 이윤', '매출 − 명시적 − 암묵적 비용', '다른 길보다 더 버는 몫', 1), ('고정비 · 변동비', '안 팔아도 나가는 돈 · 팔수록 느는 돈', '휴대폰 기본료 · 데이터 요금', 2),
             ('혼합원가 · 고저점법', '섞인 비용 · 두 점으로 쪼개기', '전기요금 청구서', 2), ('AFC · AVC · ATC', '한 잔당 고정비 · 변동비 · 총비용', '동아리 회비 나눠 내기', 3), ('한계비용 MC', '한 잔 더의 비용', '새 시험 점수', 3),
             ('공헌이익', '매출 − 변동비 (P − AVC)', '알바 월급 − 교통비', 4), ('손익분기점 · 안전한계', '본전 판매량 · 버틸 여유', '축제 부스 본전', 4), ('조업중단점', '단기에 문 닫는 가격 (AVC 바닥)', '비 오는 날 푸드트럭', 4),
             ('고정비 비중', '비용 중 얹혀 있는 몫', '월세 vs 하숙', 5), ('영업레버리지 DOL', '매출 변화가 이익에서 커지는 배수', '시소 받침점', 6), ('요소 대체 · s*', '사람 ↔ 기계, 자동화의 본전 절감률', '정기권', 7),
             ('장기평균비용 · 규모의 경제', '단기 곡선의 아래 껍질', '인원수에 맞는 테이블', 8), ('매몰비용 · NPV', '이미 쓴 돈 · 미래 돈의 현재가치', '이미 산 영화표', 8)]
    trow = ''.join('<tr><td><b>%s</b></td><td>%s</td><td>%s</td><td><a href="%s.html">%02d장</a></td></tr>' % (esc(a), esc(b2), esc(c), [x for x in chs if x['no'] == k][0]['slug'], k) for a, b2, c, k in TERMS)
    o.append('<section class="level" id="terms"><div class="wrap"><h2>비용 용어 한 장 정리 — 막히면 여기로</h2><p>용어가 헷갈릴 때 이 표로 돌아오세요. 오른쪽 장 이름을 누르면 처음 나오는 곳으로 가요.</p><div class="tw"><table class="tb"><thead><tr><th>용어</th><th>한 줄 뜻</th><th>일상 비유</th><th>처음 나오는 곳</th></tr></thead><tbody>%s</tbody></table></div></div></section>' % trow)
    cards = ''.join('<a href="%s.html"><span class="n">%02d · 기둥 %d · %s · 약 %d분 %s</span><b>%s</b><span>%s</span><span class="fmt">%s</span></a>' % (
        c['slug'], c['no'], c['pillar'], B.STARS[B.LEVEL[c['no']]].split(' ')[0], B.MINUTES[c['no']], '<span class="track basic">기본</span>' if c['no'] in B.BASIC else '<span class="track adv">심화</span>',
        esc(c['title']), esc(c['q']), esc(c['format'][0])) for c in chs)
    cards += '<a href="exercise/index.html"><span class="n">연습</span><b>연습 문제 — 직접 계산해 보기</b><span>장마다 계산 문제 2개, 모두 16개. 숫자를 입력해 채점하고 단계별 풀이와 흔한 실수를 확인해요.</span><span class="fmt">입력 채점</span></a>'
    cards += '<a href="practice/index.html"><span class="n">마지막 장</span><b>실전 연습장 — 비용 사업장 시뮬레이터</b><span>카페 코이 운영실, 공장 자동화 결정 본부, 미래 시나리오 본부를 운영하며 배운 것을 써 봐요.</span><span class="fmt">시뮬레이터</span></a>'
    o.append(f'<section class="level" id="toc"><div class="wrap"><h2>목차 — {n}장 + 연습 문제 + 실전 연습장</h2><div class="toc">{cards}</div><p class="note">「기본」 장만 따라가도 실전 연습장까지 갈 수 있어요. 04장(세 단계)과 06~07장은 조금 길어요. 한 번에 다 읽지 않고 단계마다 쉬어 가도 괜찮아요.</p></div></section>')
    rows = ''.join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>' % (esc(k), esc(v), ', '.join('%02d' % c['no'] for c in chs if any(s['kind'] == key for s in c.get('scenes', []))) or '각 장 끝') for k, v, key in FORMAT_NOTE)
    o.append(f'''<section class="level" id="how"><div class="wrap"><h2>수업 방식 — 장마다 다른 장면</h2>
<div class="tw"><table class="tb"><thead><tr><th>장면</th><th>어떻게 하나</th><th>나오는 장</th></tr></thead><tbody>{rows}</tbody></table></div>
<h3>한 장의 흐름</h3><div class="steps"><div><b class="n">1</b><b>3줄 요약 → 오늘의 장면</b><p>상담·발표 장면으로 「어디에 쓰나」를 먼저 봐요.</p></div><div><b class="n">2</b><b>단계 2개</b><p>박사의 상황 질문 → 왜 이 방법 / 하루의 수식 질문 → 데이터·코드 첫걸음 → 그림 실험 → 풀이 → 퀴즈.</p></div><div><b class="n">3</b><b>AI 판단 · 조장 대결 · 정리</b><p>AI 답의 오류 찾기, 계산으로 가리는 조장 대결, 한눈에 보는 정리표.</p></div></div>
{says([('fly', 'magnify', '원자료에서 바꾼 곳은 각 단계의 「원자료 보기」 상자에 적어 뒀어. 원자료도 확인하면서 읽자.'), ('robo', 'happy', '장부 더하기는 1조에 맡기세요! …물론 조장 대결에서는 저도 자주 틀립니다.')])}</div></section>''')
    o.append(B.footer_html(None, (chs[0]['slug'] + '.html', '01 ' + chs[0]['title']) if chs else None,
                           '<p class="note">원자료: 손글씨 노트 「Concept of Cost」(사용자 제공), 교안 ① 산업별 재무제표 분석과 기업가치 전망, 교안 ② 11주차 재무제표의 한계·관리회계의 조명(안상선). 카페 코이는 설명용 가상 사례이고, 숫자 예시는 모두 교육용 예시값입니다. 경영·투자·회계 자문이 아닙니다.</p>'))
    o.append(B.foot_scripts(kg=False))
    open(os.path.join(B.ROOT, 'index.html'), 'w', encoding='utf-8').write('\n'.join(o))
    print('built index')
