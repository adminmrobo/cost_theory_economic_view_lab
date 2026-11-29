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
var SC=[{k:'cafe',t:'Управление кафе Ко-и'},{k:'auto',t:'Штаб решения об автоматизации завода'},{k:'future',t:'Штаб сценариев будущего'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='cafe';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>Ситуация</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','Зелёный блок · рыночная среда (условия, которые вы не можете изменить)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','Синий блок · моё решение',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 задания — автоматическая проверка после действий',ms);var ml=el('ol',null,null,ms);
  el('p','note','Вернуться к изученному: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">Ещё не пробовали</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='Пройдено ✓';}else if(state==='try'){s.className='mstat a';s.textContent='В процессе';}};}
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
  var p=panes.cafe,F=frame(p,{title:'Управление кафе Ко-и — сколько чашек продавать и когда открываться',
    situ:'Вы управляете днём кафе Ко-и. Рыночная цена, цена кофе и аренда — условия, которые нельзя изменить. Владелец решает, сколько чашек приготовить на день (количество продаж) и открываться ли сегодня. Экономическая прибыль учитывает упущенную зарплату владельца и проценты (около 110 тыс. вон в день).',
    back:'<a href="../03_average_marginal_cost.html">Глава 3: средние и предельные издержки</a> · <a href="../04_contribution_breakeven.html">Глава 4: безубыточность и остановка производства</a> · <a href="../01_what_is_cost.html">Глава 1: экономическая прибыль</a>'});
  var st={P:4000,k:1,F:300000,q:150,open:true},hist={touched:false,fcMoved:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'Рыночная цена (одна чашка)',1000,6000,50,st.P,function(v){if(v!==st.P)hist.touched=true;st.P=v;run();return won(v);},'cafe_P');
  sliderRow(F.env,'Индекс цен на кофе и молоко (1 = сейчас)',0.8,1.5,0.05,st.k,function(v){if(v!==st.k)hist.touched=true;st.k=v;run();return fmt(v,2)+'раз';},'cafe_k');
  sliderRow(F.env,'Дневная арендная плата и постоянные издержки',200000,500000,10000,st.F,function(v){if(v!==st.F){hist.touched=true;hist.fcMoved=true;}st.F=v;run();return man(v,0);},'cafe_F');
  var qr=sliderRow(F.dec,'Количество стаканов, продаваемых в день',0,260,1,st.q,function(v){if(v!==st.q)hist.touched=true;st.q=v;run();return v+'чашек';},'cafe_q');
  radioRow(F.dec,'Сегодня',[[true,'Открыть'],[false,'Закрыть']],true,function(v){st.open=v;hist.touched=true;run();});
  var mk=missions(F,['Найдите число чашек с максимальной прибылью — объём продаж там, где цена равна предельным издержкам (±3 чашки)','Наблюдение за ловушкой — после изменения арендной платы (постоянных издержек) проверьте, остаётся ли количество стаканов с максимальной прибылью прежним, и установите его (±3 стакана)','Измените условия — если рыночная цена опустится ниже цены остановки (минимума средних переменных издержек), выберите «Закрыть», чтобы уменьшить убыток']);
  var s1=sv(F.g1,640,320,'Кривые издержек на стакан, рыночная цена и выбранное вами количество стаканов'),s2=sv(F.g2,480,320,'Кривая дневной прибыли по количеству проданных чашек');
  function run(){
    var M=CAFEOPS.m(st),qs=M.qstar(st.P),pr=CAFEOPS.profit(st,st.q),best=st.P>=M.shut?Math.max(CAFEOPS.profit(st,qs),-st.F):-st.F,eco=pr-CAFEOPS.IMP;
    var P=plane(s1,{w:640,h:320,x0:0,x1:260,y0:0,y1:9000,xt:[0,50,100,150,200,250],yt:[0,3000,6000,9000],xl:'Количество стаканов, продаваемых в день',yl:'На один стакан (вон)'});
    curve(P,M.AVC,0,260,C.avc);curve(P,M.ATC,20,260,C.atc,{wd:3});curve(P,M.MC,0,260,C.mc,{wd:3});hline(P,st.P,C.b,'0');tx(s1,P.X(4),P.Y(st.P)-6,'Цена '+won(st.P),{'font-size':12,fill:C.b,'font-weight':700});
    if(qs>0)dot(P,qs,st.P,C.k,6,'P = MC',8,-10);vline(P,st.q,C.g,'2 4');legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s1,640,'Пример');
    var P2=plane(s2,{w:480,h:320,x0:0,x1:260,y0:-600000,y1:400000,xt:[0,100,200],yt:[-600000,-300000,0,300000],yf:function(v){return fmt(v/10000)+'тыс.';},xl:'Количество стаканов, продаваемых в день',yl:'Дневная прибыль (вон)',l:58});
    hline(P2,0,C.k,'0');hline(P2,-st.F,C.r,'4 4');tx(s2,P2.X(150),P2.Y(-st.F)+16,'При закрытии −'+man(st.F,0),{'font-size':11,fill:C.r});
    curve(P2,function(q){return st.P*q-M.TC(q);},0,260,C.b,{wd:3});if(qs>0)dot(P2,qs,st.P*qs-M.TC(qs),C.k,6,'Максимум');dot(P2,st.q,st.open?pr:-st.F,C.g,7,'Я');
    F.sc.innerHTML=card('Операционная прибыль за сегодня',won(pr),pr>=0)+card('Экономическая прибыль (за вычетом упущенной выгоды)',won(eco),eco>=0)+card('Число чашек с максимальной прибылью',qs>0?fmt(qs,0)+'чашек':'Лучше закрыться')+card('Цена безубыточности / цена остановки производства',won(M.bep())+' / '+won(M.shut));
    var zone=st.P>=M.bep()?'Прибыль':st.P>=M.shut?'Убыток, но работа продолжается':'Закрыть';
    F.talk.innerHTML=says([['doc',Math.abs(pr-best)<1?'judge':'think',!st.open?(st.P<M.shut?'Цена ниже минимума средних переменных издержек, поэтому закрыться — правильно. Убыток равен постоянным издержкам.':'Можно было открыть и заработать больше переменных издержек, а вы закрыли. Постоянные издержки '+man(st.F,0)+' вы потеряете всё.'):(Math.abs(st.q-qs)<=3?'Это точка, где цена равна предельным издержкам. Лучшее, что можно сделать сегодня.':'Есть число чашек получше. Посмотрите, где красная линия MC пересекается с синей линией цены.')],
      ['asst','report','Текущий диапазон оценки — «'+zone+'». Операционная прибыль '+won(pr)+', экономическая прибыль '+won(eco)+'.'],
      ['fly','magnify',hist.fcMoved?'Вы изменили аренду, но «число чашек с максимальной прибылью» осталось прежним? Постоянные издержки не входят в предельные издержки (MC) одной дополнительной чашки.':'Попробуйте изменить аренду и посмотрите, меняется ли число чашек с максимальной прибылью.'],
      ['robo','calc',st.P<CAFE.atcMin()?'Если убыток — надо обязательно закрываться!':'Цена высокая, значит, чем больше продадим, тем лучше! Давайте 260 чашек!']]);window.Cast.fill(F.talk);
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
  var p=panes.auto,F=frame(p,{title:'Штаб решения об автоматизации завода — стоит ли внедрять оборудование и насколько нужно экономить',
    situ:'Пособие ②: решите, стоит ли внедрять автоматизированное оборудование на обрабатывающем производстве (выручка 200 млрд, зарплаты 45 млрд). Способ учёта конъюнктуры и зарплат (допущение) — условие, которое нельзя изменить; долю экономии, которую обещает поставщик, и масштаб оборудования выбираете вы. Смотрите вместе точку безубыточности, прибыль в кризис и NPV (5 лет, ставка дисконтирования 10%).',
    back:'<a href="../06_operating_leverage.html">Глава 6: операционный рычаг и допущение по зарплатам</a> · <a href="../07_future_scenarios.html">Глава 7: пороговая доля экономии s*</a> · <a href="../08_long_run_cost.html">Глава 8: NPV</a>'});
  var st={m:0,as:'B',s:40,dep:6.5,on:true},hist={touched:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'Конъюнктура — изменение выручки',-30,10,1,st.m,function(v){if(v!==st.m)hist.touched=true;st.m=v;run();return (v>0?'+':'')+v+'%';},'auto_m');
  radioRow(F.env,'Допущение по зарплатам',[['B','Допущение B (переменные издержки)'],['A','Допущение A (постоянные издержки)']],'B',function(v){st.as=v;hist.touched=true;run();});
  sliderRow(F.dec,'Доля экономии на зарплатах s',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'auto_s');
  radioRow(F.dec,'Масштаб оборудования',[[6.5,'32,5 млрд (амортизация 6,5 млрд/год)'],[13,'65 млрд (амортизация 13 млрд/год)']],6.5,function(v){st.dep=v;hist.touched=true;run();});
  var mk=missions(F,['Найдите пороговую долю экономии — установите её так, чтобы точки безубыточности до и после автоматизации совпали (s* ± 1 п.п.)','Наблюдение за ловушкой — в рецессии (выручка −15% и ниже) проверьте «бумеранг»: если доля экономии меньше s*, прибыль автоматизированного завода оказывается меньше','Измените условия — переключите допущение по трудозатратам на A и найдите новую граничную долю экономии (±1 п.п.)']);
  var s1=sv(F.g1,640,320,'Выручка безубыточности после автоматизации по проценту экономии'),s2=sv(F.g2,480,320,'Операционная прибыль при изменении выручки: до и после автоматизации');
  function run(){
    var R=AUTO.calc(st);
    var P=plane(s1,{w:640,h:320,x0:0,x1:60,y0:90,y1:220,xt:[0,10,20,30,40,50,60],yt:[100,130,160,190,220],xf:function(v){return v+'%';},xl:'Доля экономии на зарплатах s',yl:'Выручка безубыточности (млрд)'});
    hline(P,R.bep0,C.mu,'6 4');curve(P,function(x){return AUTO.calc({m:st.m,as:st.as,s:x,dep:st.dep}).bep1;},0,60,C.r,{wd:3});
    if(R.star<=60){vline(P,R.star,C.k);tx(s1,P.X(R.star)+6,P.Y(214),'s* '+fmt(R.star,1)+'%',{'font-size':12,'font-weight':700});}
    vline(P,st.s,C.g,'2 4');dot(P,st.s,Math.min(220,R.bep1),C.r,6);stamp(s1,640,'Пособие ②, допущение');
    var P2=plane(s2,{w:480,h:320,x0:-30,x1:10,y0:-40,y1:50,xt:[-30,-20,-10,0,10],yt:[-40,-20,0,20,40],xf:function(v){return (v>0?'+':'')+v+'%';},xl:'Изменение выручки',yl:'Операционная прибыль (млрд)',l:52});
    hline(P2,0,C.k,'0');curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi0;},-30,10,C.mu,{wd:2.5,dash:'6 4',n:2});curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi1;},-30,10,C.r,{wd:3,n:2});
    vline(P2,st.m,C.g,'2 4');legend(P2,[['До автоматизации',C.mu,'6 4'],['После автоматизации',C.r]],70,40);
    var safer=R.bep1<R.bep0;
    F.sc.innerHTML=card('До и после точки безубыточности',fmt(R.bep0,1)+' → '+fmt(R.bep1,1)+'млрд',safer)+card('Прибыль до / после при текущей конъюнктуре',fmt(R.oi0,1)+' / '+fmt(R.oi1,1)+'млрд',R.oi1>=R.oi0)+card('Пороговая доля экономии s*',fmt(R.star,1)+'%')+card('NPV (5 лет, 10%)',fmt(R.npv,2)+'млрд',R.npv>=0);
    F.talk.innerHTML=says([['doc',Math.abs(st.s-R.star)<=1?'judge':'think',Math.abs(st.s-R.star)<=1?'Сейчас текущая экономия на границе. Точка безубыточности не меняется даже после автоматизации.':safer?'Экономия выше границы, поэтому точка безубыточности снижается.':'Экономия ниже границы, поэтому точка безубыточности растёт. Это автоматизация, увеличивающая риск.'],
      ['asst','report','Допущение '+st.as+', амортизация '+st.dep+'млрд → s* = '+fmt(R.star,1)+'%. Выручка '+(st.m>0?'+':'')+st.m+'%, прибыль при '+fmt(R.oi0,1)+'млрд → '+fmt(R.oi1,1)+'млрд.'],
      ['fly','magnify',st.m<=-15&&!safer?'Смотри: в кризис, если экономии не хватает, платёж по кредиту на оборудование остаётся дополнительной нагрузкой. Это бумеранг.':'Опустите конъюнктуру ниже −15% и снизьте долю экономии ниже s*. Правые две линии поменяются местами.'],
      ['robo','calc','Машина не получает зарплату, значит, автоматизация всегда выгодна!']]);window.Cast.fill(F.talk);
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
  var p=panes.future,F=frame(p,{title:'Штаб сценариев будущего — как защитить отрасль при росте зарплат',
    situ:'Вы отвечаете за одну из 6 отраслей пособия ①. Темп роста зарплат задан демографическими изменениями. Вы можете выбрать две меры: расширение найма иностранных работников (смягчает рост зарплат до одной трети) и долю экономии от автоматизации (амортизация растёт вместе с ней). Цель — сохранить базовую операционную прибыль.',
    back:'<a href="../07_future_scenarios.html">Глава 7: три сценария будущего</a> · <a href="../05_industry_cost_structure.html">Глава 5: структура издержек по отраслям</a> · <a href="../06_operating_leverage.html">Глава 6: допущение по зарплатам</a>'});
  var st={k:'svc',w:15,foreign:false,s:0},hist={touched:false,ok1:false,ok2:false,ok3:false};
  radioRow(F.env,'Ваша отрасль',IND.map(function(d){return [d.k,d.n];}),'svc',function(v){st.k=v;hist.touched=true;run();});
  sliderRow(F.env,'Рост зарплат',0,25,1,st.w,function(v){if(v!==st.w)hist.touched=true;st.w=v;run();return v+'%';},'fut_w');
  radioRow(F.dec,'Расширение найма иностранных работников',[[false,'Не делать'],[true,'Делать (с темпом роста, сниженным до одной трети)']],false,function(v){st.foreign=v;hist.touched=true;run();});
  sliderRow(F.dec,'Процент экономии от автоматизации',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'fut_s');
  var mk=missions(F,['Сфера услуг, зарплаты +15%, без найма иностранных работников — найдите минимальный процент экономии от автоматизации, возвращающий базовую операционную прибыль (в пределах +1 п.п. от минимума)','Наблюдение за ловушкой — выберите оптовую торговлю, без ответных мер (автоматизация 0%, без иностранных работников) и получите рост зарплат на +15%; проверьте, что шок меньше −15%','Измените условия — в сфере услуг включите расширение найма иностранных работников и снова найдите минимальную экономию, возвращающую базовую прибыль (нужное значение уменьшится)']);
  var s1=sv(F.g1,640,320,'Операционная прибыль 6 отраслей после роста зарплат (без мер)'),s2=sv(F.g2,480,320,'Операционная прибыль вашей отрасли в зависимости от доли экономии от автоматизации');
  function need(d,foreign){for(var x=0;x<=60;x++)if(FUT.oi(d,st.w/100,foreign,x/100)>=K.scen(d,'base').oi0-1e-9)return x;return null;}
  function run(){
    var d=K.indBy(st.k),base=K.scen(d,'base').oi0,now=FUT.oi(d,st.w/100,st.foreign,st.s/100),shock=FUT.oi(d,st.w/100,false,0),nd=need(d,st.foreign);
    s1.innerHTML='';var x0=150,sc=440/60;E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s1);
    IND.forEach(function(q,i){var b=K.scen(q,'base').oi0,o=FUT.oi(q,st.w/100,false,0),y=26+i*46;E('rect',{x:x0,y:y,width:b*sc,height:16,fill:'#c9d1da'},s1);E('rect',{x:x0,y:y+18,width:Math.max(1,o*sc),height:16,fill:q.k===st.k?C.r:'#e8a9a7'},s1);
      tx(s1,x0-8,y+22,q.n,{'font-size':12,'text-anchor':'end','font-weight':q.k===st.k?700:400});tx(s1,x0+Math.max(o,0)*sc+5,y+31,fmt(o,2)+' ('+fmt((o/b-1)*100,1)+'%)',{'font-size':11,fill:C.r,'font-weight':700});});
    tx(s1,x0,316,'Серый = базовая операционная прибыль · Красный = рост зарплат +'+st.w+'% после (млрд вон, без мер)',{'font-size':11,fill:C.mu});stamp(s1,640,'Пособие ①, сценарный метод');
    var y0=Math.min(0,Math.floor(shock-5)),y1=Math.ceil(Math.max(base,FUT.oi(d,st.w/100,true,0.6))+5),yt=[];for(var j=0;j<=4;j++)yt.push(Math.round(y0+(y1-y0)*j/4));var P2=plane(s2,{w:480,h:320,x0:0,x1:60,y0:y0,y1:y1,xt:[0,20,40,60],xf:function(v){return v+'%';},xl:'Процент экономии от автоматизации',yl:'Операционная прибыль (млрд)',l:52,yt:yt});
    hline(P2,base,C.k,'5 4');tx(s2,P2.X(1),P2.Y(base)-6,'База '+fmt(base,1)+'млрд',{'font-size':11});
    curve(P2,function(x){return FUT.oi(d,st.w/100,false,x/100);},0,60,C.r,{wd:2.5,n:60});curve(P2,function(x){return FUT.oi(d,st.w/100,true,x/100);},0,60,C.b,{wd:2.5,dash:'6 4',n:60});
    vline(P2,st.s,C.g,'2 4');dot(P2,st.s,now,C.g,7,fmt(now,1)+'млрд');legend(P2,[['Без найма иностранных работников',C.r],['Расширение найма иностранных работников',C.b,'6 4']],250,40);
    F.sc.innerHTML=card('Базовая операционная прибыль',fmt(base,1)+'млрд')+card('Если встретить без мер',fmt(shock,2)+'млрд ('+fmt((shock/base-1)*100,1)+'%)',shock>=base)+card('После моих мер',fmt(now,2)+'млрд',now>=base-1e-9)+card('Минимальная доля экономии, возвращающая базовый уровень',nd==null?'более 60%':nd+'%');
    F.talk.innerHTML=says([['doc',now>=base-1e-9?'judge':'think',now>=base-1e-9?'Базовая операционная прибыль сохранена. Следующий вопрос — реально ли достичь такой доли экономии.':'Пока базовая операционная прибыль ('+fmt(base,1)+'млрд), что недостаточно.'],
      ['asst','report',d.n+' Зарплата '+fmt(d.L,1)+'млрд, зарплаты +'+st.w+'%'+(st.foreign?'(после смягчения +'+fmt(st.w/3,1)+'%)':'')+' → Операционная прибыль '+fmt(now,2)+'млрд.'],
      ['fly','magnify',st.k==='ret'?'В торговле зарплаты малы по сравнению с прибылью, поэтому тот же удар менее болезненен. Структура издержек определяет силу удара.':'Если включить найм иностранных работников, нужная экономия уменьшится? Но помни ограничение из учебника: квалифицированные должности трудно заменить.'],
      ['robo','calc','При экономии 60% выгода гарантирована! Чем больше экономия, тем лучше!']]);window.Cast.fill(F.talk);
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
