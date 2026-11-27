#!/usr/bin/env python3
"""실전 연습장 미션 검사 + 비용 계산 검산.
① 조작 전에는 통과 표시가 없어야 하고 ② 정답 조작 뒤 아홉 미션이 모두 「통과」가 되는지 확인한다.
③ 위젯 계산값(카페 코이 비용 곡선, 업종별 손익분기·DOL, s*, NPV, 시나리오)을 기대값과 비교한다."""
import asyncio, os, sys
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

CALC = {
    'Math.round(CAFE.atcMin()*10)/10': 186.4, 'Math.round(CAFE.ATC(CAFE.atcMin())*10)/10': 3482.7, 'CAFE.AVC(100)': 1500, 'Math.round(CAFE.qstar(4000))': 200,
    'Math.round(CAFE.TC(200))': 700000, 'CAFE.MC(200)': 4000, 'Math.round(CAFE.qstar(3000))': 172,
    'Math.round(COST.cvp(200,83,98).bep*10)/10': 167.5, 'Math.round(COST.cvp(200,83,98).dol*100)/100': 6.16, 'Math.round(COST.cvp(200,128,53).bep*10)/10': 147.2,
    'Math.round(COST.cvp(350,309.7,26.3).mos*1000)/10': 34.7, 'Math.round(COST.cvp(160,12.8,114.4).mos*1000)/10': 22.3,
    'Math.round(PRACTICE.AUTO.calc({m:0,as:"B",s:40,dep:6.5}).star*10)/10': 19.6, 'Math.round(PRACTICE.AUTO.calc({m:0,as:"B",s:40,dep:6.5}).bep1*10)/10': 132.2,
    'Math.round(PRACTICE.AUTO.calc({m:0,as:"A",s:40,dep:6.5}).star*10)/10': 14.4, 'Math.round(PRACTICE.AUTO.calc({m:0,as:"B",s:40,dep:6.5}).npv*100)/100': 35.73,
    'Math.round(COST.scen(COST.indBy("svc"),"wage").oi*100)/100': 10.5, 'Math.round(COST.scen(COST.indBy("svc"),"ai").oi*10)/10': 40.1,
    'Math.round(COST.scen(COST.indBy("mfg"),"ai").oi*10)/10': 30.5, 'Math.round(COST.scen(COST.indBy("ret"),"wage").oi*100)/100': 12.2,
    'COST.PL[COST.lrac(400).i].n': '대형 매장', 'COST.PL[COST.lrac(200).i].n': '카페 코이 (지금)',
}


async def setv(pg, sel, v):
    await pg.eval_on_selector(sel, '(e, v) => { e.value = v; e.dispatchEvent(new Event("input")); }', str(v))


async def btn(pg, pane, text):
    await pg.click('#pane-%s button.bt:text-is("%s")' % (pane, text))


async def stat(pg, pane):
    return await pg.eval_on_selector_all('#pane-%s .mstat' % pane, 'es => es.map(e => e.textContent)')


async def main():
    bad = 0
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); await pg.route('**/fonts.g*/**', lambda r: r.abort())
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + os.path.join(ROOT, 'practice', 'index.html'))
        for ex, want in CALC.items():
            v = await pg.evaluate(ex)
            ok = (abs(v - want) < 1e-6) if isinstance(want, (int, float)) else v == want
            bad += not ok
            print('OK  ' if ok else 'FAIL', ex, '=', v, '(기대', want, ')')
        before = []
        for k in ('cafe', 'auto', 'future'):
            before += await stat(pg, k)
        ok = not any('통과' in s for s in before)
        bad += not ok
        print('조작 전 통과 표시 없음:', ok)
        # 카페 운영실
        await btn(pg, 'cafe', '카페 코이 운영실') if False else None
        await setv(pg, '#cafe_q', 200)
        await setv(pg, '#cafe_F', 400000); await setv(pg, '#cafe_q', 199)
        await setv(pg, '#cafe_P', 1400); await btn(pg, 'cafe', '문을 닫는다')
        # 자동화 본부
        await pg.click('button[role=tab]:text-is("공장 자동화 결정 본부")')
        await setv(pg, '#auto_s', 20)
        await setv(pg, '#auto_m', -20); await setv(pg, '#auto_s', 10)
        await setv(pg, '#auto_m', 0); await btn(pg, 'auto', '가정 A (고정비)'); await setv(pg, '#auto_s', 14)
        # 미래 본부
        await pg.click('button[role=tab]:text-is("미래 시나리오 본부")')
        await setv(pg, '#fut_s', 16)
        await setv(pg, '#fut_s', 0); await btn(pg, 'future', '유통업')
        await btn(pg, 'future', '서비스업(방역형)'); await btn(pg, 'future', '한다 (상승률 3분의 1로)'); await setv(pg, '#fut_s', 6)
        for k in ('cafe', 'auto', 'future'):
            st = await stat(pg, k)
            ok = all('통과' in s for s in st)
            bad += not ok
            print(k, st, 'OK' if ok else 'FAIL')
        if errs:
            bad += 1; print('오류', errs)
        await b.close()
    print('검사 끝: 실패', bad)
    return bad
sys.exit(1 if asyncio.run(main()) else 0)
