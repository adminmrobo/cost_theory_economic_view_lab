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
var SC=[{k:'cafe',t:'Cafe Koi Operations Room'},{k:'auto',t:'Factory automation decision headquarters'},{k:'future',t:'Future Scenario HQ'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='cafe';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>Situation</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','Green box · Market environment (conditions I cannot change)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','Blue box · My decision',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 missions — automatically judged after you manipulate',ms);var ml=el('ol',null,null,ms);
  el('p','note','Review the lesson: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">Not yet attempted</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='Passed ✓';}else if(state==='try'){s.className='mstat a';s.textContent='In progress';}};}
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
  var p=panes.cafe,F=frame(p,{title:'Cafe Koi Operations Room — How many cups to sell, and when to open',
    situ:'You run a day at Cafe Koi. Market price, coffee bean cost, and rent are conditions you cannot change. As the owner, you decide how many cups to prepare (cups sold) and whether to open today. Economic profit subtracts the owner\'s forgone wages and interest (about 110,000 KRW per day).',
    back:'<a href="../03_average_marginal_cost.html">Ch. 3 Average & Marginal Cost</a> · <a href="../04_contribution_breakeven.html">Ch. 4 Breakeven & Shutdown</a> · <a href="../01_what_is_cost.html">Ch. 1 Economic Profit</a>'});
  var st={P:4000,k:1,F:300000,q:150,open:true},hist={touched:false,fcMoved:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'Market price (per cup)',1000,6000,50,st.P,function(v){if(v!==st.P)hist.touched=true;st.P=v;run();return won(v);},'cafe_P');
  sliderRow(F.env,'Coffee bean and milk price index (1 = current)',0.8,1.5,0.05,st.k,function(v){if(v!==st.k)hist.touched=true;st.k=v;run();return fmt(v,2)+'×';},'cafe_k');
  sliderRow(F.env,'Daily rent and fixed costs',200000,500000,10000,st.F,function(v){if(v!==st.F){hist.touched=true;hist.fcMoved=true;}st.F=v;run();return man(v,0);},'cafe_F');
  var qr=sliderRow(F.dec,'Cups sold per day',0,260,1,st.q,function(v){if(v!==st.q)hist.touched=true;st.q=v;run();return v+' cups';},'cafe_q');
  radioRow(F.dec,'Today',[[true,'Open the shop'],[false,'Close the shop']],true,function(v){st.open=v;hist.touched=true;run();});
  var mk=missions(F,['Find the cup count that maximizes profit — set the sales count where price equals marginal cost (within ±3 cups)','Trap check: After changing the rent (fixed cost), check whether the cup count that maximizes profit stays the same, and keep your cup count at that level (±3 cups).','Change conditions — if the market price falls below the shutdown price (the floor of average variable cost), choose "Close the shop" to reduce losses']);
  var s1=sv(F.g1,640,320,'Per-cup cost curves, market price, and the number of cups you chose'),s2=sv(F.g2,480,320,'Daily profit curve by cups sold');
  function run(){
    var M=CAFEOPS.m(st),qs=M.qstar(st.P),pr=CAFEOPS.profit(st,st.q),best=st.P>=M.shut?Math.max(CAFEOPS.profit(st,qs),-st.F):-st.F,eco=pr-CAFEOPS.IMP;
    var P=plane(s1,{w:640,h:320,x0:0,x1:260,y0:0,y1:9000,xt:[0,50,100,150,200,250],yt:[0,3000,6000,9000],xl:'Cups sold per day',yl:'Per cup (KRW)'});
    curve(P,M.AVC,0,260,C.avc);curve(P,M.ATC,20,260,C.atc,{wd:3});curve(P,M.MC,0,260,C.mc,{wd:3});hline(P,st.P,C.b,'0');tx(s1,P.X(4),P.Y(st.P)-6,'Price '+won(st.P),{'font-size':12,fill:C.b,'font-weight':700});
    if(qs>0)dot(P,qs,st.P,C.k,6,'P = MC',8,-10);vline(P,st.q,C.g,'2 4');legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s1,640,'Example value');
    var P2=plane(s2,{w:480,h:320,x0:0,x1:260,y0:-600000,y1:400000,xt:[0,100,200],yt:[-600000,-300000,0,300000],yf:function(v){return fmt(v/10000)+' ten-thousand';},xl:'Cups sold per day',yl:'Daily profit (KRW)',l:58});
    hline(P2,0,C.k,'0');hline(P2,-st.F,C.r,'4 4');tx(s2,P2.X(150),P2.Y(-st.F)+16,'Closing gives −'+man(st.F,0),{'font-size':11,fill:C.r});
    curve(P2,function(q){return st.P*q-M.TC(q);},0,260,C.b,{wd:3});if(qs>0)dot(P2,qs,st.P*qs-M.TC(qs),C.k,6,'Max');dot(P2,st.q,st.open?pr:-st.F,C.g,7,'Me');
    F.sc.innerHTML=card('Today\'s operating profit',won(pr),pr>=0)+card('Economic profit (opportunity costs subtracted)',won(eco),eco>=0)+card('Cup count that maximizes profit',qs>0?fmt(qs,0)+' cups':'Better to close')+card('Breakeven price / shutdown price',won(M.bep())+' / '+won(M.shut));
    var zone=st.P>=M.bep()?'Profit':st.P>=M.shut?'Loss, but still operating':'Close';
    F.talk.innerHTML=says([['doc',Math.abs(pr-best)<1?'judge':'think',!st.open?(st.P<M.shut?'The price is below the bottom of average variable cost, so closing is the right call. The loss equals fixed costs.':'You could open and earn more than variable cost, but you closed. Fixed cost '+man(st.F,0)+' you lose all of it.'):(Math.abs(st.q-qs)<=3?'This is where price equals marginal cost. It is the best you can do today.':'There is still a better cup count. Look where the red MC line meets the blue price line.')],
      ['asst','report','The current judgment range is "'+zone+'」. Operating income '+won(pr)+', 경제적 이윤 '+won(eco)+'.'],
      ['fly','magnify',hist.fcMoved?'You changed the rent, but the "cup count that maximizes profit" stayed the same, right? Fixed cost doesn\'t enter the cost of one more cup (MC).':'Move the rent and see whether the cup count that maximizes profit changes.'],
      ['robo','calc',st.P<CAFE.atcMin()?'If you\'re losing money, you should always close!':'The price is high, so selling more is always better! Let\'s go for 260 cups!']]);window.Cast.fill(F.talk);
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
  var p=panes.auto,F=frame(p,{title:'Factory automation decision headquarters — Should we bring in machines, and how much should we save?',
    situ:'Decide whether to install automation equipment in a manufacturer (sales of 20 billion, labor costs of 4.5 billion). The way the economy and labor costs are viewed (assumptions) are conditions you cannot change, while the savings rate and equipment scale the vendor promises are conditions you choose. Look at the break-even point, profit during a recession, and NPV (5 years, 10% discount rate) together.',
    back:'<a href="../06_operating_leverage.html">Ch. 6 Operating Leverage & Labor Cost Assumption</a> · <a href="../07_future_scenarios.html">Ch. 7 Breakeven Savings Rate s*</a> · <a href="../08_long_run_cost.html">Ch. 8 NPV</a>'});
  var st={m:0,as:'B',s:40,dep:6.5,on:true},hist={touched:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'Economy — Sales change',-30,10,1,st.m,function(v){if(v!==st.m)hist.touched=true;st.m=v;run();return (v>0?'+':'')+v+'%';},'auto_m');
  radioRow(F.env,'Labor cost assumption',[['B','Assumption B (variable costs)'],['A','Assumption A (fixed costs)']],'B',function(v){st.as=v;hist.touched=true;run();});
  sliderRow(F.dec,'Labor cost savings rate s',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'auto_s');
  radioRow(F.dec,'Equipment scale',[[6.5,'3.25 billion (depreciation 650 million/year)'],[13,'6.5 billion (depreciation 1.3 billion/year)']],6.5,function(v){st.dep=v;hist.touched=true;run();});
  var mk=missions(F,['Find the threshold savings rate — set it at the rate (s* ± 1%p) where the break-even points before and after automation are equal','Trap check: In a recession (sales −15% or lower), confirm the \'boomerang\' effect, where if the savings rate is below s*, the automated factory earns less profit.','Change conditions — switch the labor cost assumption to A, then find the new threshold savings rate (± 1 percentage point)']);
  var s1=sv(F.g1,640,320,'Breakeven revenue after automation by savings rate'),s2=sv(F.g2,480,320,'Operating profit by change in sales: before and after automation');
  function run(){
    var R=AUTO.calc(st);
    var P=plane(s1,{w:640,h:320,x0:0,x1:60,y0:90,y1:220,xt:[0,10,20,30,40,50,60],yt:[100,130,160,190,220],xf:function(v){return v+'%';},xl:'Labor cost savings rate s',yl:'Breakeven revenue (100M)'});
    hline(P,R.bep0,C.mu,'6 4');curve(P,function(x){return AUTO.calc({m:st.m,as:st.as,s:x,dep:st.dep}).bep1;},0,60,C.r,{wd:3});
    if(R.star<=60){vline(P,R.star,C.k);tx(s1,P.X(R.star)+6,P.Y(214),'s* '+fmt(R.star,1)+'%',{'font-size':12,'font-weight':700});}
    vline(P,st.s,C.g,'2 4');dot(P,st.s,Math.min(220,R.bep1),C.r,6);stamp(s1,640,'Lesson Plan ② Assumptions');
    var P2=plane(s2,{w:480,h:320,x0:-30,x1:10,y0:-40,y1:50,xt:[-30,-20,-10,0,10],yt:[-40,-20,0,20,40],xf:function(v){return (v>0?'+':'')+v+'%';},xl:'Change in sales',yl:'Operating profit (100M)',l:52});
    hline(P2,0,C.k,'0');curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi0;},-30,10,C.mu,{wd:2.5,dash:'6 4',n:2});curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi1;},-30,10,C.r,{wd:3,n:2});
    vline(P2,st.m,C.g,'2 4');legend(P2,[['Before automation',C.mu,'6 4'],['After automation',C.r]],70,40);
    var safer=R.bep1<R.bep0;
    F.sc.innerHTML=card('Before → after breakeven',fmt(R.bep0,1)+' → '+fmt(R.bep1,1)+'100M',safer)+card('Profit before / after in the current economy',fmt(R.oi0,1)+' / '+fmt(R.oi1,1)+'100M',R.oi1>=R.oi0)+card('Threshold savings rate s*',fmt(R.star,1)+'%')+card('NPV (5 years, 10%)',fmt(R.npv,2)+'100M',R.npv>=0);
    F.talk.innerHTML=says([['doc',Math.abs(st.s-R.star)<=1?'judge':'think',Math.abs(st.s-R.star)<=1?'The current savings rate is the threshold. This is the point where breakeven stays the same even after automation.':safer?'The savings rate is above the threshold, so the breakeven point falls.':'The savings rate is below the threshold, so the breakeven point rises. This automation increases risk.'],
      ['asst','report','Assumption '+st.as+', depreciation '+st.dep+'100M → s* = '+fmt(R.star,1)+'%. Sales '+(st.m>0?'+':'')+st.m+'%, and profit at '+fmt(R.oi0,1)+'100M → '+fmt(R.oi1,1)+'100M.'],
      ['fly','magnify',st.m<=-15&&!safer?'See, if savings fall short in a downturn, the machine installment payments are added on top. That\'s the boomerang.':'Push the economy below −15% and set the savings rate lower than s*. The two lines on the right will flip.'],
      ['robo','calc','Machines don\'t draw salaries, so automation is always a win!']]);window.Cast.fill(F.talk);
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
  var p=panes.future,F=frame(p,{title:'Future Scenario HQ — How to protect industries when wages rise',
    situ:'You take charge of one of the six major industries in Lesson Plan ①. The wage growth rate is a condition set by demographic change. The responses you can choose are two: expanding foreign worker hiring (which cushions wage growth to one-third) and the automation savings rate (which raises depreciation as well). The goal is to protect baseline operating profit.',
    back:'<a href="../07_future_scenarios.html">Ch. 7 Three Futures</a> · <a href="../05_industry_cost_structure.html">Ch. 5 Cost Structure by Industry</a> · <a href="../06_operating_leverage.html">Ch. 6 Labor Cost Assumption</a>'});
  var st={k:'svc',w:15,foreign:false,s:0},hist={touched:false,ok1:false,ok2:false,ok3:false};
  radioRow(F.env,'Assigned industry',IND.map(function(d){return [d.k,d.n];}),'svc',function(v){st.k=v;hist.touched=true;run();});
  sliderRow(F.env,'Wage increase rate',0,25,1,st.w,function(v){if(v!==st.w)hist.touched=true;st.w=v;run();return v+'%';},'fut_w');
  radioRow(F.dec,'Expanded foreign hiring',[[false,'Do not do it'],[true,'Do it (cut the rate of increase to one third)']],false,function(v){st.foreign=v;hist.touched=true;run();});
  sliderRow(F.dec,'Automation savings rate',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'fut_s');
  var mk=missions(F,['Service industry, wages +15%, no foreign hiring — find the smallest automation savings rate that restores baseline operating profit (within 1 percentage point above the required minimum)','Trap check: Choose the distribution industry, face a +15% wage increase with no response (0% automation, no foreign workers), and confirm that the impact is smaller than −15%.','Change conditions — in the service industry, turn on expanded foreign hiring and find again the smallest savings rate that restores baseline operating profit (the required value decreases)']);
  var s1=sv(F.g1,640,320,'Operating profit for the six major industries after wage increase (no response)'),s2=sv(F.g2,480,320,'Operating profit by automation savings rate for the assigned industry');
  function need(d,foreign){for(var x=0;x<=60;x++)if(FUT.oi(d,st.w/100,foreign,x/100)>=K.scen(d,'base').oi0-1e-9)return x;return null;}
  function run(){
    var d=K.indBy(st.k),base=K.scen(d,'base').oi0,now=FUT.oi(d,st.w/100,st.foreign,st.s/100),shock=FUT.oi(d,st.w/100,false,0),nd=need(d,st.foreign);
    s1.innerHTML='';var x0=150,sc=440/60;E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s1);
    IND.forEach(function(q,i){var b=K.scen(q,'base').oi0,o=FUT.oi(q,st.w/100,false,0),y=26+i*46;E('rect',{x:x0,y:y,width:b*sc,height:16,fill:'#c9d1da'},s1);E('rect',{x:x0,y:y+18,width:Math.max(1,o*sc),height:16,fill:q.k===st.k?C.r:'#e8a9a7'},s1);
      tx(s1,x0-8,y+22,q.n,{'font-size':12,'text-anchor':'end','font-weight':q.k===st.k?700:400});tx(s1,x0+Math.max(o,0)*sc+5,y+31,fmt(o,2)+' ('+fmt((o/b-1)*100,1)+'%)',{'font-size':11,fill:C.r,'font-weight':700});});
    tx(s1,x0,316,'Gray = baseline operating profit · Red = wage +'+st.w+'% after (100 million won, no counterpart)',{'font-size':11,fill:C.mu});stamp(s1,640,'Lesson Plan ① Scenario method');
    var y0=Math.min(0,Math.floor(shock-5)),y1=Math.ceil(Math.max(base,FUT.oi(d,st.w/100,true,0.6))+5),yt=[];for(var j=0;j<=4;j++)yt.push(Math.round(y0+(y1-y0)*j/4));var P2=plane(s2,{w:480,h:320,x0:0,x1:60,y0:y0,y1:y1,xt:[0,20,40,60],xf:function(v){return v+'%';},xl:'Automation savings rate',yl:'Operating profit (100M)',l:52,yt:yt});
    hline(P2,base,C.k,'5 4');tx(s2,P2.X(1),P2.Y(base)-6,'Baseline '+fmt(base,1)+'100M',{'font-size':11});
    curve(P2,function(x){return FUT.oi(d,st.w/100,false,x/100);},0,60,C.r,{wd:2.5,n:60});curve(P2,function(x){return FUT.oi(d,st.w/100,true,x/100);},0,60,C.b,{wd:2.5,dash:'6 4',n:60});
    vline(P2,st.s,C.g,'2 4');dot(P2,st.s,now,C.g,7,fmt(now,1)+'100M');legend(P2,[['No foreign hiring',C.r],['Expanded foreign hiring',C.b,'6 4']],250,40);
    F.sc.innerHTML=card('Baseline operating profit',fmt(base,1)+'100M')+card('If hit without a response',fmt(shock,2)+'100M ('+fmt((shock/base-1)*100,1)+'%)',shock>=base)+card('After my response',fmt(now,2)+'100M',now>=base-1e-9)+card('Minimum savings rate needed to restore the baseline',nd==null?'over 60%':nd+'%');
    F.talk.innerHTML=says([['doc',now>=base-1e-9?'judge':'think',now>=base-1e-9?'You\'ve protected the baseline operating profit. The next question is whether that savings rate is actually achievable.':'Still baseline operating profit ('+fmt(base,1)+'falls short of 100M.'],
      ['asst','report',d.n+' Salaries '+fmt(d.L,1)+'100M, wages +'+st.w+'%'+(st.foreign?'(after buffer +'+fmt(st.w/3,1)+'%)':'')+' → Operating profit '+fmt(now,2)+'100M.'],
      ['fly','magnify',st.k==='ret'?'In distribution, wages are small relative to profit, so the same shock hurts less. Cost structure determines the size of the shock.':'If you turn on foreign hiring, does the required savings rate fall? But remember the textbook\'s limit: skilled jobs are hard to replace easily.'],
      ['robo','calc','At a 60% savings rate it\'s always a win! The more you save, the better!']]);window.Cast.fill(F.talk);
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
