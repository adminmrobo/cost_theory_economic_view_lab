#!/usr/bin/env python3
"""사실 카드 검산: 카페 코이 비용함수, 6대 업종 고정비·변동비 분해, 관리회계 숫자 (교안 두 덱)"""
import numpy as np
from scipy.optimize import brentq, minimize_scalar
FC = 300000
VC = lambda q: 2000*q - 10*q**2 + 0.05*q**3
AVC = lambda q: 2000 - 10*q + 0.05*q**2
MC = lambda q: 2000 - 20*q + 0.15*q**2
ATC = lambda q: FC/q + AVC(q)
P = 4000
print('카페 코이')
print(' AVC 최저', minimize_scalar(AVC, bounds=(1, 300), method='bounded').x, AVC(100))
print(' MC 최저', 200/3, MC(200/3))
qa = minimize_scalar(ATC, bounds=(1, 300), method='bounded').x
print(' ATC 최저 q=%.2f ATC=%.1f MC=%.1f' % (qa, ATC(qa), MC(qa)))
qs = brentq(lambda q: MC(q) - P, 70, 300)
print(' P=4000 이윤극대 q', qs, 'TC', FC + VC(qs), 'TR', P*qs, '이윤', P*qs - FC - VC(qs), 'ATC', ATC(qs), 'AVC', AVC(qs), 'MC', MC(qs))
for q in (50, 80, 100, 120, 150, 186, 200, 250):
    print('  q=%d TC=%.0f VC=%.0f AFC=%.0f AVC=%.0f ATC=%.0f MC=%.0f' % (q, FC+VC(q), VC(q), FC/q, AVC(q), ATC(q), MC(q)))
print(' 관리회계 직선(v=1500): BEP', FC/(P-1500), '잔, 매출', FC/(P-1500)*P, ' 200잔 이익', 200*(P-1500)-FC)
print(' 곡선 100잔 이익', P*100-FC-VC(100), ' 120잔', P*120-FC-VC(120))
# 곡선 기준 손익분기 잔 수 (P=4000)
qb = brentq(lambda q: P*q - FC - VC(q), 50, 200); print(' 곡선 손익분기 잔 수', qb)
print(' 하루 MC 200번째', MC(200), ' 200잔 vs 199잔 차이', FC+VC(200)-(FC+VC(199)))
imp = 100000 + 120000000*0.03/365
print(' 암묵적 비용', imp, ' 경제적 이윤', 100000 - imp)

print('\n6대 업종 (억원) 가정 A: 정규직 급여 = 고정비')
IND = {'제조업': (200, 145, 36, 45), '서비스업': (120, 18, 82.2, 62), '유통업': (350, 309.7, 26.3, 12), '요식업': (40, 15.2, 19.4, 15), '베이커리': (80, 34, 34.4, 28), 'IT서비스': (160, 12.8, 114.4, 85)}
for k, (S, cogs, sga, L) in IND.items():
    if k == '제조업': v, f = 83.0, 98.0
    else: v, f = cogs, sga
    cm = S - v; oi = cm - f
    bep = f/(cm/S)
    print(' %-6s 매출 %.1f 변동 %.1f 고정 %.1f 공헌 %.1f(%.1f%%) 영업 %.2f BEP %.1f 안전한계 %.1f%% DOL %.2f 고정비비중 %.1f%%' % (k, S, v, f, cm, cm/S*100, oi, bep, (S-bep)/S*100, cm/oi, f/(v+f)*100))
    # 가정 B
    vb, fb = v + L, f - L
    cmb = S - vb
    print('        가정 B 변동 %.1f 고정 %.1f BEP %.1f DOL %.2f' % (vb, fb, fb/(cmb/S), cmb/oi))
print('\n제조업 B덱: DOL', 117/19, ' 매출 -10% 영업이익', 117*.9-98, (117*.9-98-19)/19)
print(' 가정 B BEP 전', 53/(72/200), ' 40%후', 59.5/(90/200), ' s*', 6.5*72/(53*45))
print(' 가정 A s* (BEP 같아지는 절감률)', 6.5/45, ' A 40%후 BEP', (98-18+6.5)/0.585)
af = sum(1/1.1**t for t in range(1, 6)); print(' 연금현가계수', af, ' NPV', 18*af-32.5, ' 회수', 32.5/18)
print(' 고저점', (760-520)/(180-100), 520-3*100)
x = np.array([100,140,120,160,180,130]); y = np.array([520,640,580,700,760,610]); print(' 회귀', np.polyfit(x, y, 1))
print('\n시나리오 (원자료 A 3부)')
OI = {'제조업': 19, '서비스업': 19.8, '유통업': 14, '요식업': 5.4, '베이커리': 11.6, 'IT서비스': 32.8}
DEP = {'제조업': 6.5, '서비스업': 4.5, '유통업': 1.8, '요식업': 1.2, '베이커리': 2.5, 'IT서비스': 10}
for k in OI:
    L = IND[k][3]
    print(' %-6s +15%% %.2f  +5%% %.2f  AI %.1f' % (k, OI[k]-0.15*L, OI[k]-0.05*L, OI[k]+0.4*L-DEP[k]))
