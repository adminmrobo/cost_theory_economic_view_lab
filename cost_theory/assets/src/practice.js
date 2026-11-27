/* 마지막 장 · 실전 연습장: 비용 사업장 시뮬레이터 (외부 라이브러리 없음, 기록은 현재 탭에만)
   cafe(카페 코이 운영실) · auto(공장 자동화 결정 본부) · future(미래 시나리오 본부) */
(function(){
'use strict';
var U=window.WU,C=window.WC,CAFE=window.CAFE,IND=window.IND,K=window.COST,E=U.E,H=U.H,fmt=U.fmt,won=U.won,man=U.man,plane=U.plane,curve=U.curve,dot=U.dot,vline=U.vline,hline=U.hline,legend=U.legend,stamp=U.stamp;
var root=document.getElementById('sim');if(!root)return;
function el(tag,cls,html,par){return H(tag,cls,html,par);}
function sv(par,w,h,label){return U.svg(par,w,h,label);}
function tx(s,x,y,t,at){return U.tx(s,x,y,t,at);}
function says(lines){return lines.map(function(l){return '<div class="say" data-who="'+l[0]+'"><img class="who" data-who="'+l[0]+'" data-mood="'+l[1]+'" alt="" aria-hidden="true"><div><b class="name">'+window.Cast.names[l[0]]+'</b><p>'+l[2]+'</p></div></div>';}).join('');}
function card(lab,val,good){return '<div class="'+(good===true?'good':good===false?'bad':'')+'"><span>'+lab+'</span><b>'+val+'</b></div>';}

/* ── 탭 ── */
var SC=[{k:'cafe',t:'카페 코이 운영실'},{k:'auto',t:'공장 자동화 결정 본부'},{k:'future',t:'미래 시나리오 본부'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='cafe';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>상황</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','초록 상자 · 시장 환경 (내가 못 바꾸는 조건)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','파란 상자 · 내 결정',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'미션 3개 — 조작한 뒤에 자동 판정',ms);var ml=el('ol',null,null,ms);
  el('p','note','배운 곳 다시 보기: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">아직 시도 전</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='통과 ✓';}else if(state==='try'){s.className='mstat a';s.textContent='진행 중';}};}
function radioRow(par,label,opts,cur,on){var w=el('div','ctrl',null,par);el('span','glabel',label,w);var bs=opts.map(function(o){var b=el('button','bt',o[1],w);b.type='button';b.setAttribute('aria-pressed',o[0]===cur?'true':'false');b.dataset.v=String(o[0]);b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);};return b;});return bs;}
function sliderRow(par,label,min,max,step,val,on,id){var w=el('div','ctrl',null,par);var r=U.slider(w,label,min,max,step,val,on);if(id)r.id=id;return r;}

/* ═════════ 1. 카페 코이 운영실 (평균·한계비용, 손익분기 가격, 조업중단) ═════════ */
var CAFEOPS=(function(){
  function m(st){var k=st.k,F=st.F;return {AVC:function(q){return k*CAFE.AVC(q);},MC:function(q){return k*CAFE.MC(q);},ATC:function(q){return F/q+k*CAFE.AVC(q);},TC:function(q){return F+k*CAFE.VC(q);},
    qstar:function(P){return P>=k*1500?CAFE.qstar(P,k):0;},shut:k*1500,
    bep:function(){var lo=1,hi=300;for(var i=0;i<200;i++){var a=lo+(hi-lo)/3,b=hi-(hi-lo)/3;if(F/a+k*CAFE.AVC(a)<F/b+k*CAFE.AVC(b))hi=b;else lo=a;}var q=(lo+hi)/2;return F/q+k*CAFE.AVC(q);}};}
  function profit(st,q){var M=m(st);return st.open?st.P*q-M.TC(q):-st.F;}
  return {m:m,profit:profit,IMP:100000+120000000*0.03/365};
})();
(function(){
  var p=panes.cafe,F=frame(p,{title:'카페 코이 운영실 — 몇 잔을 팔고, 언제 문을 열까',
    situ:'카페 코이의 하루를 운영해요. 시장 가격과 원두값, 임차료는 바꿀 수 없는 조건이에요. 사장님은 하루 몇 잔을 준비할지(판매 잔 수)와 오늘 문을 열지를 정해요. 경제적 이윤에는 사장님이 포기한 월급과 이자(하루 약 11만 원)를 빼요.',
    back:'<a href="../03_average_marginal_cost.html">03장 평균·한계비용</a> · <a href="../04_contribution_breakeven.html">04장 손익분기·조업중단</a> · <a href="../01_what_is_cost.html">01장 경제적 이윤</a>'});
  var st={P:4000,k:1,F:300000,q:150,open:true},hist={touched:false,fcMoved:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'시장 가격 (한 잔)',1000,6000,50,st.P,function(v){if(v!==st.P)hist.touched=true;st.P=v;run();return won(v);},'cafe_P');
  sliderRow(F.env,'원두·우유 값 지수 (1 = 지금)',0.8,1.5,0.05,st.k,function(v){if(v!==st.k)hist.touched=true;st.k=v;run();return fmt(v,2)+'배';},'cafe_k');
  sliderRow(F.env,'하루 임차료·고정비',200000,500000,10000,st.F,function(v){if(v!==st.F){hist.touched=true;hist.fcMoved=true;}st.F=v;run();return man(v,0);},'cafe_F');
  var qr=sliderRow(F.dec,'하루 판매 잔 수',0,260,1,st.q,function(v){if(v!==st.q)hist.touched=true;st.q=v;run();return v+'잔';},'cafe_q');
  radioRow(F.dec,'오늘은',[[true,'문을 연다'],[false,'문을 닫는다']],true,function(v){st.open=v;hist.touched=true;run();});
  var mk=missions(F,['이윤이 가장 큰 잔 수 찾기 — 가격과 한계비용이 같아지는 곳(±3잔)에 판매 잔 수를 두기','함정 관찰 — 임차료(고정비)를 바꾼 뒤에도 이윤이 가장 큰 잔 수가 그대로인지 확인하고, 그 잔 수(±3잔)에 두기','조건 바꾸기 — 시장 가격이 조업중단 가격(평균변동비의 바닥)보다 낮아지면 「문을 닫는다」를 골라 손실 줄이기']);
  var s1=sv(F.g1,640,320,'한 잔당 비용 곡선과 시장 가격, 내가 고른 잔 수'),s2=sv(F.g2,480,320,'판매 잔 수별 하루 이윤 곡선');
  function run(){
    var M=CAFEOPS.m(st),qs=M.qstar(st.P),pr=CAFEOPS.profit(st,st.q),best=st.P>=M.shut?Math.max(CAFEOPS.profit(st,qs),-st.F):-st.F,eco=pr-CAFEOPS.IMP;
    var P=plane(s1,{w:640,h:320,x0:0,x1:260,y0:0,y1:9000,xt:[0,50,100,150,200,250],yt:[0,3000,6000,9000],xl:'하루 판매 잔 수',yl:'한 잔당 (원)'});
    curve(P,M.AVC,0,260,C.avc);curve(P,M.ATC,20,260,C.atc,{wd:3});curve(P,M.MC,0,260,C.mc,{wd:3});hline(P,st.P,C.b,'0');tx(s1,P.X(4),P.Y(st.P)-6,'가격 '+won(st.P),{'font-size':12,fill:C.b,'font-weight':700});
    if(qs>0)dot(P,qs,st.P,C.k,6,'P = MC',8,-10);vline(P,st.q,C.g,'2 4');legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s1,640,'예시값');
    var P2=plane(s2,{w:480,h:320,x0:0,x1:260,y0:-600000,y1:400000,xt:[0,100,200],yt:[-600000,-300000,0,300000],yf:function(v){return fmt(v/10000)+'만';},xl:'하루 판매 잔 수',yl:'하루 이윤 (원)',l:58});
    hline(P2,0,C.k,'0');hline(P2,-st.F,C.r,'4 4');tx(s2,P2.X(150),P2.Y(-st.F)+16,'문을 닫으면 −'+man(st.F,0),{'font-size':11,fill:C.r});
    curve(P2,function(q){return st.P*q-M.TC(q);},0,260,C.b,{wd:3});if(qs>0)dot(P2,qs,st.P*qs-M.TC(qs),C.k,6,'최대');dot(P2,st.q,st.open?pr:-st.F,C.g,7,'나');
    F.sc.innerHTML=card('오늘 영업이익',won(pr),pr>=0)+card('경제적 이윤 (포기한 값 뺌)',won(eco),eco>=0)+card('이윤이 가장 큰 잔 수',qs>0?fmt(qs,0)+'잔':'닫는 게 나음')+card('손익분기 가격 / 조업중단 가격',won(M.bep())+' / '+won(M.shut));
    var zone=st.P>=M.bep()?'이윤':st.P>=M.shut?'손실이지만 영업':'문 닫기';
    F.talk.innerHTML=says([['doc',Math.abs(pr-best)<1?'judge':'think',!st.open?(st.P<M.shut?'가격이 평균변동비 바닥보다 낮으니 닫는 게 맞아요. 손실은 고정비만큼이에요.':'열어서 변동비를 넘게 벌 수 있는데 닫았어요. 고정비 '+man(st.F,0)+'을 모두 잃어요.'):(Math.abs(st.q-qs)<=3?'가격과 한계비용이 같은 곳이에요. 오늘 할 수 있는 최선이에요.':'아직 더 나은 잔 수가 있어요. 빨간 MC 선과 파란 가격선이 만나는 곳을 보세요.')],
      ['asst','report','지금 판정 구간은 「'+zone+'」. 영업이익 '+won(pr)+', 경제적 이윤 '+won(eco)+'이에요.'],
      ['fly','magnify',hist.fcMoved?'임차료를 바꿨는데 「이윤이 가장 큰 잔 수」가 그대로지? 고정비는 한 잔 더의 비용(MC)에 안 들어가.':'임차료를 움직여 봐. 이윤이 가장 큰 잔 수가 바뀌는지.'],
      ['robo','calc',st.P<CAFE.atcMin()?'손해 나면 무조건 닫아야죠!':'가격이 높으니 많이 팔수록 무조건 좋아요! 260잔 갑시다!']]);window.Cast.fill(F.talk);
    if(st.open&&qs>0&&Math.abs(st.q-qs)<=3&&hist.touched)hist.ok1=true;
    if(hist.fcMoved&&st.F!==300000&&st.open&&qs>0&&Math.abs(st.q-qs)<=3)hist.ok2=true;
    if(st.P<M.shut&&!st.open)hist.ok3=true;
    if(hist.touched){mk(0,hist.ok1?'ok':'try');mk(1,hist.ok2?'ok':'try');mk(2,hist.ok3?'ok':'try');}
  }
  run();
})();

/* ═════════ 2. 공장 자동화 결정 본부 (영업레버리지, 경계 절감률, NPV) ═════════ */
var AUTO=(function(){
  function calc(st){var S0=200,L=45,dep=st.dep,s=st.s/100,m=1+st.m/100,v,f,v1,f1;
    if(st.as==='B'){v=128;f=53;}else{v=83;f=98;}
    if(st.as==='B'){v1=v-s*L;f1=f+dep;}else{v1=v;f1=f-s*L+dep;}
    var cm0=S0-v,cm1=S0-v1,star=st.as==='B'?dep*cm0/(f*L):dep/L;
    var af=0;for(var t=1;t<=5;t++)af+=1/Math.pow(1.1,t);
    return {bep0:f/(cm0/S0),bep1:f1/(cm1/S0),oi0:cm0*m-f,oi1:cm1*m-f1,dol1:cm1/(cm1-f1),star:star*100,npv:s*L*af-dep*5,inv:dep*5};}
  return {calc:calc};
})();
(function(){
  var p=panes.auto,F=frame(p,{title:'공장 자동화 결정 본부 — 기계를 들일까, 얼마나 아껴야 할까',
    situ:'교안 ② 제조업(매출 200억, 노무비 45억)에 자동화 설비를 들일지 정해요. 경기와 노무비를 보는 방식(가정)은 내가 못 바꾸는 조건이고, 업체가 약속하는 절감률과 설비 규모는 내가 고르는 조건이에요. 손익분기점, 불황 때 이익, NPV(5년·할인율 10%)를 함께 보세요.',
    back:'<a href="../06_operating_leverage.html">06장 영업레버리지·노무비 가정</a> · <a href="../07_future_scenarios.html">07장 경계 절감률 s*</a> · <a href="../08_long_run_cost.html">08장 NPV</a>'});
  var st={m:0,as:'B',s:40,dep:6.5,on:true},hist={touched:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'경기 — 매출 변화',-30,10,1,st.m,function(v){if(v!==st.m)hist.touched=true;st.m=v;run();return (v>0?'+':'')+v+'%';},'auto_m');
  radioRow(F.env,'노무비 가정',[['B','가정 B (변동비)'],['A','가정 A (고정비)']],'B',function(v){st.as=v;hist.touched=true;run();});
  sliderRow(F.dec,'노무비 절감률 s',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'auto_s');
  radioRow(F.dec,'설비 규모',[[6.5,'32.5억 (감가상각 6.5억/년)'],[13,'65억 (감가상각 13억/년)']],6.5,function(v){st.dep=v;hist.touched=true;run();});
  var mk=missions(F,['경계 절감률 찾기 — 자동화 전후 손익분기점이 같아지는 절감률(s* ± 1%p)에 두기','함정 관찰 — 불황(매출 −15% 이하)에서 절감률이 s*보다 작으면 자동화한 공장 이익이 더 작은 「부메랑」 확인하기','조건 바꾸기 — 노무비 가정을 A로 바꾼 뒤 새 경계 절감률(± 1%p)을 다시 찾기']);
  var s1=sv(F.g1,640,320,'절감률별 자동화 후 손익분기 매출'),s2=sv(F.g2,480,320,'매출 변화별 영업이익: 자동화 전과 후');
  function run(){
    var R=AUTO.calc(st);
    var P=plane(s1,{w:640,h:320,x0:0,x1:60,y0:90,y1:220,xt:[0,10,20,30,40,50,60],yt:[100,130,160,190,220],xf:function(v){return v+'%';},xl:'노무비 절감률 s',yl:'손익분기 매출 (억)'});
    hline(P,R.bep0,C.mu,'6 4');curve(P,function(x){return AUTO.calc({m:st.m,as:st.as,s:x,dep:st.dep}).bep1;},0,60,C.r,{wd:3});
    if(R.star<=60){vline(P,R.star,C.k);tx(s1,P.X(R.star)+6,P.Y(214),'s* '+fmt(R.star,1)+'%',{'font-size':12,'font-weight':700});}
    vline(P,st.s,C.g,'2 4');dot(P,st.s,Math.min(220,R.bep1),C.r,6);stamp(s1,640,'교안 ② 가정');
    var P2=plane(s2,{w:480,h:320,x0:-30,x1:10,y0:-40,y1:50,xt:[-30,-20,-10,0,10],yt:[-40,-20,0,20,40],xf:function(v){return (v>0?'+':'')+v+'%';},xl:'매출 변화',yl:'영업이익 (억)',l:52});
    hline(P2,0,C.k,'0');curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi0;},-30,10,C.mu,{wd:2.5,dash:'6 4',n:2});curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi1;},-30,10,C.r,{wd:3,n:2});
    vline(P2,st.m,C.g,'2 4');legend(P2,[['자동화 전',C.mu,'6 4'],['자동화 후',C.r]],70,40);
    var safer=R.bep1<R.bep0;
    F.sc.innerHTML=card('손익분기 전 → 후',fmt(R.bep0,1)+' → '+fmt(R.bep1,1)+'억',safer)+card('지금 경기에서 이익 전 / 후',fmt(R.oi0,1)+' / '+fmt(R.oi1,1)+'억',R.oi1>=R.oi0)+card('경계 절감률 s*',fmt(R.star,1)+'%')+card('NPV (5년, 10%)',fmt(R.npv,2)+'억',R.npv>=0);
    F.talk.innerHTML=says([['doc',Math.abs(st.s-R.star)<=1?'judge':'think',Math.abs(st.s-R.star)<=1?'지금 절감률이 경계예요. 자동화해도 손익분기점이 그대로인 지점이에요.':safer?'절감률이 경계보다 커서 손익분기점이 내려가요.':'절감률이 경계보다 작아 손익분기점이 올라가요. 위험을 키우는 자동화예요.'],
      ['asst','report','가정 '+st.as+', 감가상각 '+st.dep+'억 → s* = '+fmt(R.star,1)+'%. 매출 '+(st.m>0?'+':'')+st.m+'%에서 이익 '+fmt(R.oi0,1)+'억 → '+fmt(R.oi1,1)+'억이에요.'],
      ['fly','magnify',st.m<=-15&&!safer?'봐, 불황에 절감이 모자라면 기계 할부금이 추가 돼. 이게 부메랑이야.':'경기를 −15% 아래로 내리고 절감률을 s*보다 낮춰 봐. 오른쪽 두 선이 뒤집혀.'],
      ['robo','calc','기계는 월급을 안 받으니까 자동화는 언제나 이득이에요!']]);window.Cast.fill(F.talk);
    if(hist.touched&&Math.abs(st.s-R.star)<=1&&st.as==='B')hist.ok1=true;
    if(st.m<=-15&&st.s<R.star&&R.oi1<R.oi0)hist.ok2=true;
    if(st.as==='A'&&Math.abs(st.s-R.star)<=1)hist.ok3=true;
    if(hist.touched){mk(0,hist.ok1?'ok':'try');mk(1,hist.ok2?'ok':'try');mk(2,hist.ok3?'ok':'try');}
  }
  run();
})();

/* ═════════ 3. 미래 시나리오 본부 (투입 가격 상승, 외국인 완충, 요소 대체) ═════════ */
var FUT=(function(){
  function oi(d,w,foreign,s){var ww=foreign?w/3:w;return K.scen(d,null,ww,s).oi;}
  return {oi:oi};
})();
(function(){
  var p=panes.future,F=frame(p,{title:'미래 시나리오 본부 — 임금이 오를 때 업종을 지키는 방법',
    situ:'교안 ①의 6대 업종 중 하나를 맡아요. 임금 상승률은 인구 변화가 정하는 조건이에요. 내가 고를 수 있는 대응은 외국인 고용 확대(임금 상승을 3분의 1로 완충)와 자동화 절감률(감가상각이 함께 늘어남) 두 가지예요. 목표는 기초 영업이익을 지키는 것이에요.',
    back:'<a href="../07_future_scenarios.html">07장 세 가지 미래</a> · <a href="../05_industry_cost_structure.html">05장 업종별 비용 구조</a> · <a href="../06_operating_leverage.html">06장 노무비 가정</a>'});
  var st={k:'svc',w:15,foreign:false,s:0},hist={touched:false,ok1:false,ok2:false,ok3:false};
  radioRow(F.env,'맡은 업종',IND.map(function(d){return [d.k,d.n];}),'svc',function(v){st.k=v;hist.touched=true;run();});
  sliderRow(F.env,'임금 상승률',0,25,1,st.w,function(v){if(v!==st.w)hist.touched=true;st.w=v;run();return v+'%';},'fut_w');
  radioRow(F.dec,'외국인 고용 확대',[[false,'하지 않음'],[true,'한다 (상승률 3분의 1로)']],false,function(v){st.foreign=v;hist.touched=true;run();});
  sliderRow(F.dec,'자동화 절감률',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'fut_s');
  var mk=missions(F,['서비스업, 임금 +15%, 외국인 고용 없이 — 기초 영업이익을 되찾는 가장 작은 자동화 절감률 찾기 (필요한 최소값 + 1%p 안)','함정 관찰 — 유통업을 골라 대응 없이(자동화 0%, 외국인 없음) 임금 +15%를 맞아 보고, 충격이 −15%보다 작은 것 확인하기','조건 바꾸기 — 서비스업에서 외국인 고용 확대를 켜고 기초 영업이익을 되찾는 가장 작은 절감률 다시 찾기 (필요한 값이 줄어요)']);
  var s1=sv(F.g1,640,320,'임금 상승 뒤 6대 업종 영업이익 (대응 없음)'),s2=sv(F.g2,480,320,'맡은 업종의 자동화 절감률별 영업이익');
  function need(d,foreign){for(var x=0;x<=60;x++)if(FUT.oi(d,st.w/100,foreign,x/100)>=K.scen(d,'base').oi0-1e-9)return x;return null;}
  function run(){
    var d=K.indBy(st.k),base=K.scen(d,'base').oi0,now=FUT.oi(d,st.w/100,st.foreign,st.s/100),shock=FUT.oi(d,st.w/100,false,0),nd=need(d,st.foreign);
    s1.innerHTML='';var x0=150,sc=440/60;E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s1);
    IND.forEach(function(q,i){var b=K.scen(q,'base').oi0,o=FUT.oi(q,st.w/100,false,0),y=26+i*46;E('rect',{x:x0,y:y,width:b*sc,height:16,fill:'#c9d1da'},s1);E('rect',{x:x0,y:y+18,width:Math.max(1,o*sc),height:16,fill:q.k===st.k?C.r:'#e8a9a7'},s1);
      tx(s1,x0-8,y+22,q.n,{'font-size':12,'text-anchor':'end','font-weight':q.k===st.k?700:400});tx(s1,x0+Math.max(o,0)*sc+5,y+31,fmt(o,2)+' ('+fmt((o/b-1)*100,1)+'%)',{'font-size':11,fill:C.r,'font-weight':700});});
    tx(s1,x0,316,'회색 = 기초 영업이익 · 빨강 = 임금 +'+st.w+'% 뒤 (억 원, 대응 없음)',{'font-size':11,fill:C.mu});stamp(s1,640,'교안 ① 시나리오 방식');
    var y0=Math.min(0,Math.floor(shock-5)),y1=Math.ceil(Math.max(base,FUT.oi(d,st.w/100,true,0.6))+5),yt=[];for(var j=0;j<=4;j++)yt.push(Math.round(y0+(y1-y0)*j/4));var P2=plane(s2,{w:480,h:320,x0:0,x1:60,y0:y0,y1:y1,xt:[0,20,40,60],xf:function(v){return v+'%';},xl:'자동화 절감률',yl:'영업이익 (억)',l:52,yt:yt});
    hline(P2,base,C.k,'5 4');tx(s2,P2.X(1),P2.Y(base)-6,'기초 '+fmt(base,1)+'억',{'font-size':11});
    curve(P2,function(x){return FUT.oi(d,st.w/100,false,x/100);},0,60,C.r,{wd:2.5,n:60});curve(P2,function(x){return FUT.oi(d,st.w/100,true,x/100);},0,60,C.b,{wd:2.5,dash:'6 4',n:60});
    vline(P2,st.s,C.g,'2 4');dot(P2,st.s,now,C.g,7,fmt(now,1)+'억');legend(P2,[['외국인 고용 없음',C.r],['외국인 고용 확대',C.b,'6 4']],250,40);
    F.sc.innerHTML=card('기초 영업이익',fmt(base,1)+'억')+card('대응 없이 맞으면',fmt(shock,2)+'억 ('+fmt((shock/base-1)*100,1)+'%)',shock>=base)+card('내 대응 뒤',fmt(now,2)+'억',now>=base-1e-9)+card('기초를 되찾는 최소 절감률',nd==null?'60% 넘게':nd+'%');
    F.talk.innerHTML=says([['doc',now>=base-1e-9?'judge':'think',now>=base-1e-9?'기초 영업이익을 지켰어요. 이제 그 절감률이 실제로 가능한지가 다음 질문이에요.':'아직 기초 영업이익('+fmt(base,1)+'억)에 못 미쳐요.'],
      ['asst','report',d.n+' 급여 '+fmt(d.L,1)+'억, 임금 +'+st.w+'%'+(st.foreign?'(완충 뒤 +'+fmt(st.w/3,1)+'%)':'')+' → 영업이익 '+fmt(now,2)+'억이에요.'],
      ['fly','magnify',st.k==='ret'?'유통업은 급여가 이익에 비해 작아서 같은 충격도 덜 아파. 비용 구조가 충격의 크기를 정해.':'외국인 고용을 켜면 필요한 절감률이 줄지? 다만 숙련 직무는 쉽게 대신하기 어렵다는 교안의 한계도 기억해.'],
      ['robo','calc','절감률 60%로 가면 무조건 이득이에요! 많이 아낄수록 좋잖아요!']]);window.Cast.fill(F.talk);
    var ndNo=need(K.indBy('svc'),false),ndYes=need(K.indBy('svc'),true);
    if(st.k==='svc'&&st.w===15&&!st.foreign&&now>=base-1e-9&&st.s<=ndNo+1)hist.ok1=true;
    if(st.k==='ret'&&st.w>=15&&!st.foreign&&st.s===0&&(now/base-1)>-0.15)hist.ok2=true;
    if(st.k==='svc'&&st.w===15&&st.foreign&&now>=base-1e-9&&st.s<=ndYes+1)hist.ok3=true;
    if(hist.touched){mk(0,hist.ok1?'ok':'try');mk(1,hist.ok2?'ok':'try');mk(2,hist.ok3?'ok':'try');}
  }
  run();
})();

show((location.hash||'#cafe').slice(1));
addEventListener('hashchange',function(){show(location.hash.slice(1));});
window.PRACTICE={CAFEOPS:CAFEOPS,AUTO:AUTO,FUT:FUT};
})();
