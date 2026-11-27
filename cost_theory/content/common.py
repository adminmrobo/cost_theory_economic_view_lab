# 시리즈 공용 데이터
SERIES = '비용 이론 : 이론에서 실무까지'
LOGO = '비용 이론 연구실'
SITE = 'https://adminmrobo.github.io/cost_theory_economic_view_lab/cost_theory/'
AUTHOR = {'name': '안상선', 'en': 'Ahn Sangsun', 'site': 'https://adminmrobo.github.io/who_am_i/who_am_i.html', 'org': '(주)M-Robo 대표'}

# who: (이름, 이 시리즈의 자리, 기본 표정, 한 줄 소개)
PEOPLE = {
    'doc': ('박사', '심판', 'front', '두 조의 발표와 대결을 판정해요. 판정 기준은 언제나 「계산 결과」. 막히는 곳에서는 꼭 멈춰 줍니다.'),
    'robo': ('주판봇', '1조 조장', 'calc', '장부 숫자를 빨리 더하는 1조 조장. 「흑자니까 좋다!」처럼 너무 빨리 확신해서 조원들이 확인해 줘요.'),
    'fly': ('초파리 연구원', '2조 조장', 'magnify', '작지만 날카로운 2조 조장. 「그 비용, 정말 다 셌어?」 하고 빠뜨린 비용을 찾아와요.'),
    'sia': ('인턴 시아', '1조 조원 · 인턴1', 'e13', '조용하고 꼼꼼한 정리 담당. 표와 그래프 정리를 맡아요.'),
    'asst': ('조수 하루', '1조 조원', 'e13', '수식이나 코드가 나오면 손을 번쩍 드는 질문 담당. 처음 오신 분의 눈높이.'),
    'x1': ('미공개 X1', '1조 조원', 'e13', '정체는 비밀. 짧고 엉뚱한 질문을 던져요.'),
    'moa': ('인턴 모아', '2조 조원 · 인턴2', 'e13', '상냥하고 잘 웃는 발표 담당. 카페 코이 단골이에요.'),
    'x2': ('미공개 X2', '2조 조원', 'e13', '정체는 비밀. 조용히 그림(시각화)을 그려 와요.'),
    'x3': ('미공개 X3', '2조 조원', 'e13', '정체는 비밀. 숫자 세기와 표 만들기를 좋아해요.'),
}
CAST_ORDER = ['doc', 'robo', 'sia', 'asst', 'x1', 'fly', 'moa', 'x2', 'x3']
# 두 조: 늘 그대로인 비용을 먼저 보는 1조, 팔수록 움직이는 비용을 먼저 보는 2조
TEAMS = [
    {'no': '1조', 'name': '고정비조', 'lead': 'robo', 'members': ['sia', 'asst', 'x1']},
    {'no': '2조', 'name': '변동비조', 'lead': 'fly', 'members': ['moa', 'x2', 'x3']},
]

CHAPTERS = [('ch%02d' % i, None) for i in range(1, 9)]

_V = {'title': True, 'author': True, 'year': True, 'doi': False, 'pages': False}
REFS = {
    'src_ind': {'type': 'report', 'title': '산업별 재무제표 분석과 기업가치 전망 (Industry-Specific Financial Analysis & Future Business Valuation) 강의 자료', 'author': [{'family': '안', 'given': '상선'}],
                'year': 2026, 'role': 'primary', 'verified': {'title': True, 'author': True, 'year': True},
                'short': '교안 ① 안상선 (2026) 산업별 재무제표 분석과 기업가치 전망', 'use': '6대 업종 손익 구조, 인건비·외국인·AI 자동화 시나리오, 업종별 자동화 설비와 감가상각'},
    'src_ma': {'type': 'report', 'title': '11주차 재무제표, 믿기 전에 확인할 것 · 관리회계의 조명 강의 자료', 'author': [{'family': '안', 'given': '상선'}],
               'year': 2026, 'role': 'primary', 'verified': {'title': True, 'author': True, 'year': True},
               'short': '교안 ② 안상선 (2026) 11주차 재무제표의 한계 · 관리회계의 조명', 'use': '원가행태, 고저점법, 공헌이익, 손익분기점, 안전한계, DOL, 자동화 경계 절감률, 관련원가·NPV'},
    'src_card': {'type': 'graphic', 'title': 'Concept of Cost — Meaning, Types, Cost Curves, Relationship & Key Takeaways (손글씨 노트 1장, 사용자 제공)', 'author': [{'literal': 'Grow Up Economics (사용자 제공 자료)'}],
                 'year': 2026, 'role': 'primary', 'verified': {'title': True, 'author': False, 'year': False},
                 'short': '원자료 노트 「Concept of Cost」 (사용자 제공)', 'use': '명시적·암묵적 비용, FC·VC·TC, AFC·AVC·AC·MC, 단기 비용곡선 그림'},
    'mankiw2021': {'type': 'book', 'title': 'Principles of Economics (9th ed.)', 'author': [{'family': 'Mankiw', 'given': 'N. Gregory'}], 'year': 2021, 'publisher': 'Cengage',
                   'role': 'background', 'verified': dict(_V), 'short': 'Mankiw (2021) Principles of Economics', 'use': '생산비용 장: 명시적·암묵적 비용, 경제적 이윤, 비용곡선, 단기·장기, 규모의 경제'},
    'varian2014': {'type': 'book', 'title': 'Intermediate Microeconomics: A Modern Approach (9th ed.)', 'author': [{'family': 'Varian', 'given': 'Hal R.'}], 'year': 2014, 'publisher': 'W. W. Norton',
                   'role': 'background', 'verified': dict(_V), 'short': 'Varian (2014) Intermediate Microeconomics', 'use': '비용곡선의 관계(MC가 AVC·AC의 최저점을 지남), 조업중단 조건, 장기비용'},
    'horngren2015': {'type': 'book', 'title': 'Cost Accounting: A Managerial Emphasis (15th ed.)', 'author': [{'family': 'Horngren', 'given': 'Charles T.'}, {'family': 'Datar', 'given': 'Srikant M.'}, {'family': 'Rajan', 'given': 'Madhav V.'}],
                     'year': 2015, 'publisher': 'Pearson', 'role': 'background', 'verified': dict(_V), 'short': 'Horngren 외 (2015) Cost Accounting',
                     'use': '원가행태, 관련범위, 공헌이익, CVP, 영업레버리지, 관련원가·매몰원가'},
    'viner1932': {'type': 'article-journal', 'title': 'Cost Curves and Supply Curves', 'author': [{'family': 'Viner', 'given': 'Jacob'}], 'year': 1932,
                  'container': 'Zeitschrift für Nationalökonomie', 'volume': '3', 'pages': '23-46', 'role': 'background', 'verified': dict(_V), 'short': 'Viner (1932) Cost Curves and Supply Curves', 'use': '단기 평균비용 곡선들의 포락선으로서의 장기평균비용'},
}
# rack05 경제학 서가의 함께 보면 좋은 콘텐츠
SEE = {
    'ten': ('경제학 원론 연구실 · 01 경제학의 10대 원리 (기회비용과 매몰비용)', 'https://adminmrobo.github.io/basic_economic_lab/01_ten_principles.html'),
    'producer': ('미시경제학 연구실 · 02 생산자이론 (최소비용 배합 · 조업중단 · 규모수익)', 'https://adminmrobo.github.io/micro_economics/02_producer_choice.html'),
    'market': ('경제학 원론 연구실 · 08 시장구조 (완전경쟁 기업의 생산량 결정)', 'https://adminmrobo.github.io/basic_economic_lab/08_market_structure.html'),
    'cash': ('현금흐름표 연구실 (이익과 현금은 다르다)', 'https://adminmrobo.github.io/cashflow-lab/'),
}
