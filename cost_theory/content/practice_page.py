"""마지막 장 · 실전 연습장 조립"""
import os


def build(B, chs):
    B.USED.update({('doc', 'judge'), ('doc', 'think'), ('asst', 'report'), ('fly', 'magnify'), ('robo', 'calc'), ('robo', 'happy')})
    last = chs[-1]
    o = [B.head('마지막 장 · 실전 연습장 — ' + B.SERIES, '카페 코이 운영실, 공장 자동화 결정 본부, 미래 시나리오 본부를 운영하며 비용 이론을 써 보는 시뮬레이터.', depth=1, og='../img/og/og_practice.webp')]
    o.append('<nav class="top" aria-label="실전 연습장 목차"><a class="logo" href="../index.html">%s</a><a href="#sim">사업장</a><a href="#wrap">마무리</a><a href="../%s.html">%02d장</a></nav><div id="prog"></div>' % (B.LOGO, last['slug'], last['no']))
    o.append(B.cover_html('cover_practice', '비용 사업장 시뮬레이터', '마지막 장 · 실전 연습장', '카페 코이 운영실 · 공장 자동화 결정 본부 · 미래 시나리오 본부', '실전 연습장 표지 — 세 사업장 앞의 심판 박사와 두 조', up='../',
                          chars=[('doc', 'front'), ('sia', 'smile'), ('moa', 'smile'), ('x3', 'e13')], note=B.NOTE['practice']))
    o.append('<header class="hero"><div class="wrap"><div class="kicker">마지막 장 · 실전 연습장</div><h1>비용 사업장 시뮬레이터</h1>'
             '<p class="q">핵심 질문 — 배운 개념으로 가상 사업장의 결정을 내리면, 숫자가 어떻게 달라질까?</p>'
             '<p>사업장 세 곳을 탭으로 골라 운영해 보세요. 초록 상자는 시장 환경(내가 못 바꾸는 조건), 파란 상자는 내 결정이에요. 성적표·그래프·캐릭터 대사가 바로 바뀌고, 미션 3개는 직접 조작한 뒤에 자동으로 판정돼요. 주소 끝에 #cafe, #auto, #future를 붙이면 그 사업장이 바로 열려요.</p>'
             + B.says([('doc', 'front', '마지막 장은 실습입니다. 정답은 계산이 판정해요. 사업장마다 미션 세 개, 모두 아홉 개!'), ('moa', 'cheer', '1조, 2조 모두 같이 운영해 봐요!')]) + '</div></header>')
    o.append('<section class="level" style="padding-top:24px"><div class="wrap" id="sim"></div></section>')
    o.append('''<section class="level" id="wrap"><div class="wrap"><h2>마무리 — 세 사업장이 함께 묻는 질문</h2>
<p>세 사업장은 모두 「이 결정에 들어가는 비용은 무엇이고, 무엇은 들어가지 않는가?」를 물어요. 카페 운영실에서는 임차료(고정비)가 「몇 잔 팔까」에 들어가지 않고 「문을 열까」의 기준도 평균총비용이 아니라 평균변동비였어요. 자동화 본부에서는 사람(변동비)을 기계(고정비)로 바꾸는 이동이 절감률과 경기에 따라 날개도 추도 됐어요. 미래 본부에서는 같은 임금 상승이 업종의 비용 구조에 따라 다르게 아팠어요. 결과 숫자를 믿기 전에 「무엇을 비용으로 셌나, 어떤 가정을 놓았나」를 먼저 확인하는 것 — 이것이 이 연구실이 말하는 「AI 결과를 판단하는 힘」이에요.</p>
<div class="lim"><b>모형의 한계</b> — 사업장의 숫자(카페 코이 비용 곡선, 제조업 가정 A/B, 시나리오 상승률·절감률, 감가상각, 할인율)는 모두 교육용 예시값이거나 교안의 강의용 가정이에요. 실제 결정에는 수요 변화, 세금, 이자, 숙련 인력, 계약 조건처럼 훨씬 많은 조건이 붙어요. 외국인 노동의 효과처럼 실증 연구가 엇갈리는 주제는 이 모형이 답하지 않아요. 이 페이지의 결과는 경영·투자 권고가 아닙니다.</div>
</div></section>''')
    o.append(B.footer_html(('../%s.html' % last['slug'], '%02d %s' % (last['no'], last['title'])), ('../index.html', '오리엔테이션으로'), ''))
    o.append('<script src="../assets/sprites.js"></script><script src="../assets/widgets.js"></script><script src="../assets/lab.js"></script><script src="../assets/practice.js"></script></body></html>')
    os.makedirs(os.path.join(B.ROOT, 'practice'), exist_ok=True)
    open(os.path.join(B.ROOT, 'practice', 'index.html'), 'w', encoding='utf-8').write('\n'.join(o))
    print('built practice')
