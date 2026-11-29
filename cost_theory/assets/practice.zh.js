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
var SC=[{k:'cafe',t:'咖啡馆 Koi 运营室'},{k:'auto',t:'工厂自动化决策中心'},{k:'future',t:'未来情景指挥部'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='cafe';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>情境</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','绿色框 · 市场环境（我无法改变的条件）',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','蓝色框 · 我的决定',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3项任务——操作后自动判定',ms);var ml=el('ol',null,null,ms);
  el('p','note','回顾学过的内容：'+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">尚未尝试</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='通过 ✓';}else if(state==='try'){s.className='mstat a';s.textContent='进行中';}};}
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
  var p=panes.cafe,F=frame(p,{title:'咖啡馆 Koi 运营室——卖多少杯，何时开门',
    situ:'经营咖啡馆 Koi 的一天。市场价格、咖啡豆价格和租金是无法改变的条件。老板需要决定每天准备多少杯（销量），以及今天是否开门。计算经济利润时，要扣除老板放弃的工资与利息（每天约11万韩元）。',
    back:'<a href="../03_average_marginal_cost.html">第03章 平均成本与边际成本</a> · <a href="../04_contribution_breakeven.html">第04章 盈亏平衡与停业</a> · <a href="../01_what_is_cost.html">第01章 经济利润</a>'});
  var st={P:4000,k:1,F:300000,q:150,open:true},hist={touched:false,fcMoved:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'市场价格（一杯）',1000,6000,50,st.P,function(v){if(v!==st.P)hist.touched=true;st.P=v;run();return won(v);},'cafe_P');
  sliderRow(F.env,'咖啡豆·牛奶价格指数（1 = 当前）',0.8,1.5,0.05,st.k,function(v){if(v!==st.k)hist.touched=true;st.k=v;run();return fmt(v,2)+'倍';},'cafe_k');
  sliderRow(F.env,'Daily rent and fixed costs',200000,500000,10000,st.F,function(v){if(v!==st.F){hist.touched=true;hist.fcMoved=true;}st.F=v;run();return man(v,0);},'cafe_F');
  var qr=sliderRow(F.dec,'Cups sold per day',0,260,1,st.q,function(v){if(v!==st.q)hist.touched=true;st.q=v;run();return v+'杯';},'cafe_q');
  radioRow(F.dec,'今天',[[true,'开门'],[false,'关门']],true,function(v){st.open=v;hist.touched=true;run();});
  var mk=missions(F,['寻找利润最大的杯数——将销量设在价格与边际成本相等的位置（±3杯）','Trap check: After changing the rent (fixed cost), check whether the cup count that maximizes profit stays the same, and keep it within ±3 cups of that count','改变条件——当市场价格低于停止营业价格（平均可变成本的底线）时，选择「关门」以减少亏损']);
  var s1=sv(F.g1,640,320,'Per-cup cost curves, market price, and the number of cups you chose'),s2=sv(F.g2,480,320,'按销售杯数的每日利润曲线');
  function run(){
    var M=CAFEOPS.m(st),qs=M.qstar(st.P),pr=CAFEOPS.profit(st,st.q),best=st.P>=M.shut?Math.max(CAFEOPS.profit(st,qs),-st.F):-st.F,eco=pr-CAFEOPS.IMP;
    var P=plane(s1,{w:640,h:320,x0:0,x1:260,y0:0,y1:9000,xt:[0,50,100,150,200,250],yt:[0,3000,6000,9000],xl:'Cups sold per day',yl:'Per cup (KRW)'});
    curve(P,M.AVC,0,260,C.avc);curve(P,M.ATC,20,260,C.atc,{wd:3});curve(P,M.MC,0,260,C.mc,{wd:3});hline(P,st.P,C.b,'0');tx(s1,P.X(4),P.Y(st.P)-6,'价格 '+won(st.P),{'font-size':12,fill:C.b,'font-weight':700});
    if(qs>0)dot(P,qs,st.P,C.k,6,'P = MC',8,-10);vline(P,st.q,C.g,'2 4');legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s1,640,'示例值');
    var P2=plane(s2,{w:480,h:320,x0:0,x1:260,y0:-600000,y1:400000,xt:[0,100,200],yt:[-600000,-300000,0,300000],yf:function(v){return fmt(v/10000)+'万';},xl:'Cups sold per day',yl:'Daily profit (KRW)',l:58});
    hline(P2,0,C.k,'0');hline(P2,-st.F,C.r,'4 4');tx(s2,P2.X(150),P2.Y(-st.F)+16,'关门则 −'+man(st.F,0),{'font-size':11,fill:C.r});
    curve(P2,function(q){return st.P*q-M.TC(q);},0,260,C.b,{wd:3});if(qs>0)dot(P2,qs,st.P*qs-M.TC(qs),C.k,6,'最大');dot(P2,st.q,st.open?pr:-st.F,C.g,7,'我');
    F.sc.innerHTML=card('今日营业利润',won(pr),pr>=0)+card('经济利润(扣除放弃的价值)',won(eco),eco>=0)+card('利润最大的杯数',qs>0?fmt(qs,0)+'杯':'关闭更好')+card('盈亏平衡价格 / 停止营业价格',won(M.bep())+' / '+won(M.shut));
    var zone=st.P>=M.bep()?'利润':st.P>=M.shut?'亏损但仍在营业':'关门';
    F.talk.innerHTML=says([['doc',Math.abs(pr-best)<1?'judge':'think',!st.open?(st.P<M.shut?'价格低于平均变动成本的最低点，应当关店。亏损就等于固定成本。':'本可以开门赚到超过可变成本的收入，却关门了。固定成本 '+man(st.F,0)+'全部损失。'):(Math.abs(st.q-qs)<=3?'价格与边际成本相等的地方。这是今天能做的最优选择。':'还有更好的杯数。请看红色 MC 线与蓝色价格线相交的位置。')],
      ['asst','report','当前判定区间为「'+zone+'」。营业利润 '+won(pr)+', 经济利润 '+won(eco)+'。'],
      ['fly','magnify',hist.fcMoved?'你改了租金，但「利润最大的杯数」没有变，对吧？固定成本不计入再多一杯的成本（MC）中。':'试着移动租金，看看利润最大的杯数是否会改变。'],
      ['robo','calc',st.P<CAFE.atcMin()?'只要亏损就必须关门！':'价格很高，卖得越多越好！卖260杯吧！']]);window.Cast.fill(F.talk);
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
  var p=panes.auto,F=frame(p,{title:'工厂自动化决策中心 — 是否引入机器,应节省多少?',
    situ:'教案 ②:你需要决定是否为制造业(销售额 200亿,人工费 45亿)引入自动化设备。景气与人工费的观察方式(假设)是你无法改变的条件,而供应商承诺的节省率和设备规模则是你可以选择的条件。请一并考虑盈亏平衡点、萧条时期的利润以及 NPV(5年,折现率 10%)。',
    back:'<a href="../06_operating_leverage.html">第06章 经营杠杆与人工成本假设</a> · <a href="../07_future_scenarios.html">第07章 临界节约率 s*</a> · <a href="../08_long_run_cost.html">第08章 NPV</a>'});
  var st={m:0,as:'B',s:40,dep:6.5,on:true},hist={touched:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'经济景气 — 销售额变化',-30,10,1,st.m,function(v){if(v!==st.m)hist.touched=true;st.m=v;run();return (v>0?'+':'')+v+'%';},'auto_m');
  radioRow(F.env,'人工费假设',[['B','假设B（变动成本）'],['A','假设A（固定成本）']],'B',function(v){st.as=v;hist.touched=true;run();});
  sliderRow(F.dec,'人工费节省率 s',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'auto_s');
  radioRow(F.dec,'设备规模',[[6.5,'32.5亿（折旧6.5亿/年）'],[13,'65亿（折旧13亿/年）']],6.5,function(v){st.dep=v;hist.touched=true;run();});
  var mk=missions(F,['寻找临界节省率——将节省率设在使自动化前后盈亏平衡点相等的位置（s* ± 1个百分点）','Trap check: In a downturn (sales −15% or lower), confirm the \'boomerang\' where, if the savings rate is below s*, the automated factory earns less profit','改变条件——将人工费假设改为A后，重新寻找新的临界节省率（±1个百分点）']);
  var s1=sv(F.g1,640,320,'各节省率下自动化后的盈亏平衡销售额'),s2=sv(F.g2,480,320,'按销售额变化的营业利润：自动化前与后');
  function run(){
    var R=AUTO.calc(st);
    var P=plane(s1,{w:640,h:320,x0:0,x1:60,y0:90,y1:220,xt:[0,10,20,30,40,50,60],yt:[100,130,160,190,220],xf:function(v){return v+'%';},xl:'人工费节省率 s',yl:'盈亏平衡销售额（亿）'});
    hline(P,R.bep0,C.mu,'6 4');curve(P,function(x){return AUTO.calc({m:st.m,as:st.as,s:x,dep:st.dep}).bep1;},0,60,C.r,{wd:3});
    if(R.star<=60){vline(P,R.star,C.k);tx(s1,P.X(R.star)+6,P.Y(214),'s* '+fmt(R.star,1)+'%',{'font-size':12,'font-weight':700});}
    vline(P,st.s,C.g,'2 4');dot(P,st.s,Math.min(220,R.bep1),C.r,6);stamp(s1,640,'教案 ② 假设');
    var P2=plane(s2,{w:480,h:320,x0:-30,x1:10,y0:-40,y1:50,xt:[-30,-20,-10,0,10],yt:[-40,-20,0,20,40],xf:function(v){return (v>0?'+':'')+v+'%';},xl:'销售额变化',yl:'营业利润（亿）',l:52});
    hline(P2,0,C.k,'0');curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi0;},-30,10,C.mu,{wd:2.5,dash:'6 4',n:2});curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi1;},-30,10,C.r,{wd:3,n:2});
    vline(P2,st.m,C.g,'2 4');legend(P2,[['自动化前',C.mu,'6 4'],['自动化后',C.r]],70,40);
    var safer=R.bep1<R.bep0;
    F.sc.innerHTML=card('盈亏平衡前 → 后',fmt(R.bep0,1)+' → '+fmt(R.bep1,1)+'亿',safer)+card('当前经济环境下利润前 / 后',fmt(R.oi0,1)+' / '+fmt(R.oi1,1)+'亿',R.oi1>=R.oi0)+card('临界节省率 s*',fmt(R.star,1)+'%')+card('NPV（5年，10%）',fmt(R.npv,2)+'亿',R.npv>=0);
    F.talk.innerHTML=says([['doc',Math.abs(st.s-R.star)<=1?'judge':'think',Math.abs(st.s-R.star)<=1?'当前节省率即为临界点。即使自动化，盈亏平衡点也保持不变的位置。':safer?'节省率高于临界值，盈亏平衡点下降。':'节省率低于临界值，盈亏平衡点上升。这是加大风险的自动化。'],
      ['asst','report','假设 '+st.as+', 감가상각 '+st.dep+'亿 → s* = '+fmt(R.star,1)+'%。销售额 '+(st.m>0?'+':'')+st.m+'在%时的利润 '+fmt(R.oi0,1)+'亿 → '+fmt(R.oi1,1)+'亿。'],
      ['fly','magnify',st.m<=-15&&!safer?'你看，衰退时如果节省不够，机器分期付款还会增加。这就是回旋镖效应。':'把经济景气降到 −15% 以下,并把节约率调到低于 s*。右侧两条线会翻转。'],
      ['robo','calc','机器不领工资，所以自动化总是有利的！']]);window.Cast.fill(F.talk);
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
  var p=panes.future,F=frame(p,{title:'未来情景指挥部——工资上涨时如何保住各行业',
    situ:'你负责教案 ①中六大行业之一。工资增长率是由人口变化决定的条件。你可以选择的应对方式有两种:扩大外籍员工雇佣(将工资涨幅缓冲为三分之一)和自动化节省率(折旧会随之增加)。目标是守住基础营业利润。',
    back:'<a href="../07_future_scenarios.html">第07章 三种未来</a> · <a href="../05_industry_cost_structure.html">第05章 各行业成本结构</a> · <a href="../06_operating_leverage.html">第06章 人工成本假设</a>'});
  var st={k:'svc',w:15,foreign:false,s:0},hist={touched:false,ok1:false,ok2:false,ok3:false};
  radioRow(F.env,'负责的行业',IND.map(function(d){return [d.k,d.n];}),'svc',function(v){st.k=v;hist.touched=true;run();});
  sliderRow(F.env,'工资增长率',0,25,1,st.w,function(v){if(v!==st.w)hist.touched=true;st.w=v;run();return v+'%';},'fut_w');
  radioRow(F.dec,'扩大雇佣外国人',[[false,'Not done'],[true,'Do it (cut the rate of increase to one-third)']],false,function(v){st.foreign=v;hist.touched=true;run();});
  sliderRow(F.dec,'自动化节省率',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'fut_s');
  var mk=missions(F,['服务业，工资 +15%，不雇佣外国人——寻找恢复基础营业利润所需的最小自动化节省率（在最小值 +1 个百分点以内）','Trap check: Choose the distribution industry, face a 15% wage increase without any response (0% automation, no foreign workers), and confirm that the shock is smaller than −15%','改变条件——在服务业开启扩大雇佣外国人后，重新寻找恢复基础营业利润所需的最小节省率（所需数值会降低）']);
  var s1=sv(F.g1,640,320,'工资上涨后六大行业营业利润（未采取应对措施）'),s2=sv(F.g2,480,320,'负责行业按自动化节省率计算的营业利润');
  function need(d,foreign){for(var x=0;x<=60;x++)if(FUT.oi(d,st.w/100,foreign,x/100)>=K.scen(d,'base').oi0-1e-9)return x;return null;}
  function run(){
    var d=K.indBy(st.k),base=K.scen(d,'base').oi0,now=FUT.oi(d,st.w/100,st.foreign,st.s/100),shock=FUT.oi(d,st.w/100,false,0),nd=need(d,st.foreign);
    s1.innerHTML='';var x0=150,sc=440/60;E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s1);
    IND.forEach(function(q,i){var b=K.scen(q,'base').oi0,o=FUT.oi(q,st.w/100,false,0),y=26+i*46;E('rect',{x:x0,y:y,width:b*sc,height:16,fill:'#c9d1da'},s1);E('rect',{x:x0,y:y+18,width:Math.max(1,o*sc),height:16,fill:q.k===st.k?C.r:'#e8a9a7'},s1);
      tx(s1,x0-8,y+22,q.n,{'font-size':12,'text-anchor':'end','font-weight':q.k===st.k?700:400});tx(s1,x0+Math.max(o,0)*sc+5,y+31,fmt(o,2)+' ('+fmt((o/b-1)*100,1)+'%)',{'font-size':11,fill:C.r,'font-weight':700});});
    tx(s1,x0,316,'Gray = base operating profit · Red = wage +'+st.w+'% 后（亿韩元，无对应项）',{'font-size':11,fill:C.mu});stamp(s1,640,'教案 ① 情景方式');
    var y0=Math.min(0,Math.floor(shock-5)),y1=Math.ceil(Math.max(base,FUT.oi(d,st.w/100,true,0.6))+5),yt=[];for(var j=0;j<=4;j++)yt.push(Math.round(y0+(y1-y0)*j/4));var P2=plane(s2,{w:480,h:320,x0:0,x1:60,y0:y0,y1:y1,xt:[0,20,40,60],xf:function(v){return v+'%';},xl:'自动化节省率',yl:'营业利润（亿）',l:52,yt:yt});
    hline(P2,base,C.k,'5 4');tx(s2,P2.X(1),P2.Y(base)-6,'基础 '+fmt(base,1)+'亿',{'font-size':11});
    curve(P2,function(x){return FUT.oi(d,st.w/100,false,x/100);},0,60,C.r,{wd:2.5,n:60});curve(P2,function(x){return FUT.oi(d,st.w/100,true,x/100);},0,60,C.b,{wd:2.5,dash:'6 4',n:60});
    vline(P2,st.s,C.g,'2 4');dot(P2,st.s,now,C.g,7,fmt(now,1)+'亿');legend(P2,[['不雇佣外国人',C.r],['扩大雇佣外国人',C.b,'6 4']],250,40);
    F.sc.innerHTML=card('基础营业利润',fmt(base,1)+'亿')+card('不做应对则承受',fmt(shock,2)+'亿（'+fmt((shock/base-1)*100,1)+'%)',shock>=base)+card('我的应对之后',fmt(now,2)+'亿',now>=base-1e-9)+card('恢复基础所需的最低节省率',nd==null?'超过60%':nd+'%');
    F.talk.innerHTML=says([['doc',now>=base-1e-9?'judge':'think',now>=base-1e-9?'基础营业利润保住了。接下来的问题是这个节省率是否真的可以实现。':'仍未恢复基础营业利润（'+fmt(base,1)+'亿）以下。'],
      ['asst','report',d.n+' 급여 '+fmt(d.L,1)+'亿，工资 +'+st.w+'%'+(st.foreign?'（缓冲之后 +'+fmt(st.w/3,1)+'%)':'')+' → 영업이익 '+fmt(now,2)+'亿。'],
      ['fly','magnify',st.k==='ret'?'流通业的工资相对利润较少，因此同样的冲击痛感较轻。成本结构决定了冲击的大小。':'开启雇佣外国人后，所需的节省率是否会降低？但也要记住教材指出的局限：熟练岗位不易被替代。'],
      ['robo','calc','节省率达到60%就一定有利！省得越多越好！']]);window.Cast.fill(F.talk);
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
