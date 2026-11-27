"""비용 이론 연구실 — 처음 하는 분을 위한 실습 파일 (구글 Colab에 그대로 붙여 넣어 실행)
data/ 폴더의 CSV를 읽어 페이지의 숫자를 다시 계산해요. 위에서부터 한 덩어리씩 실행하면 돼요.
CSV 주소는 GitHub에서 파일을 열고 Raw 단추를 누른 주소로 바꿔 쓰세요."""
import numpy as np
import pandas as pd

BASE = 'https://raw.githubusercontent.com/adminmrobo/cost_theory_economic_view_lab/main/cost_theory/data/'

# 1) 카페 코이 비용표 (02~03장) — 한 줄 = 하루 판매 잔 수 하나
cafe = pd.read_csv(BASE + 'cafe_koi_cost.csv')
print(cafe.head())                                   # 맨 위 다섯 줄 보기
print('ATC가 가장 낮은 잔 수:', cafe.loc[cafe['ATC'].idxmin(), 'cups'])   # 표 기준 190잔 근처

# 2) 혼합원가 쪼개기 (02장) — 고저점법과 회귀
p = pd.read_csv(BASE + 'cafe_power_8w.csv')
hi, lo = p['cups'].idxmax(), p['cups'].idxmin()
b = (p.loc[hi, 'power_10k_won'] - p.loc[lo, 'power_10k_won']) / (p.loc[hi, 'cups'] - p.loc[lo, 'cups'])
print('고저점법 기울기', round(b, 4), '/ 회귀 [기울기, 절편]', np.polyfit(p['cups'], p['power_10k_won'], 1).round(4))

# 3) 손익분기점 (04장)
F, P, v = 300000, 4000, 1500
print('카페 코이 손익분기 잔 수', F / (P - v))       # 120.0

# 4) 6대 업종 손익분기·안전한계·DOL (05~06장, 가정 A)
d = pd.read_csv(BASE + 'industries_6.csv').set_index('industry')
d['cmr'] = (d['sales'] - d['variable_A']) / d['sales']
d['bep'] = d['fixed_A'] / d['cmr']
d['mos'] = 1 - d['bep'] / d['sales']
d['dol'] = (d['sales'] - d['variable_A']) / (d['sales'] - d['variable_A'] - d['fixed_A'])
print(d[['cmr', 'bep', 'mos', 'dol']].round(3))

# 5) 임금 +15% 시나리오와 AI 자동화 (07장)
oi = d['sales'] - d['cogs'] - d['sga']
print('임금 +15% 영업이익', (oi - d['salary'] * 0.15).round(2).to_dict())
print('AI 자동화 영업이익', (oi + d['salary'] * 0.4 - d['auto_depreciation']).round(1).to_dict())

# 6) 경계 절감률 s*와 NPV (07~08장, 교안 ② 제조업 가정 B)
S, VC, F, L, DEP = 200.0, 128.0, 53.0, 45.0, 6.5
print('s* =', round(DEP * (S - VC) / F / L * 100, 1), '%')
af = sum(1 / 1.1 ** t for t in range(1, 6))
print('NPV =', round(18 * af - 32.5, 2), '억 (이미 쓴 조사비 2억은 넣지 않아요)')
