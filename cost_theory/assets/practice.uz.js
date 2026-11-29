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
var SC=[{k:'cafe',t:'Kafe Koi boshqaruv xonasi'},{k:'auto',t:'Zavodni avtomatlashtirish qaror markazi'},{k:'future',t:'Kelajak stsenariylari markazi'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='cafe';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>Vaziyat</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','Yashil quti · Bozor muhiti (o‘zgartira olmaydigan shartlar)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','Ko‘k quti · Mening qarorim',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 ta vazifa — boshqarganingizdan so‘ng avtomatik baholanadi',ms);var ml=el('ol',null,null,ms);
  el('p','note','O‘rganilgan joyni qayta ko‘rish: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">Hali urinilmagan</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='O‘tdi ✓';}else if(state==='try'){s.className='mstat a';s.textContent='Davom etmoqda';}};}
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
  var p=panes.cafe,F=frame(p,{title:'Kafe Koi boshqaruv xonasi — necha piyola sotish va qachon ochish',
    situ:'Kafe Koi kunini boshqarasiz. Bozor narxi, qahva donasi narxi va ijara o‘zgartirib bo‘lmaydigan shartlar. Egasi bir kunda necha piyola tayyorlashni (sotuv soni) va bugun ochish-ochmaslikni belgilaydi. Iqtisodiy foydadan egasi voz kechgan maosh va foiz (kuniga taxminan 110 ming won) ayiriladi.',
    back:'<a href="../03_average_marginal_cost.html">3-bob O\'rtacha va chegaraviy xarajat</a> · <a href="../04_contribution_breakeven.html">4-bob Zararsizlik va ishni to\'xtatish</a> · <a href="../01_what_is_cost.html">1-bob Iqtisodiy foyda</a>'});
  var st={P:4000,k:1,F:300000,q:150,open:true},hist={touched:false,fcMoved:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'Bozor narxi (bir piyola)',1000,6000,50,st.P,function(v){if(v!==st.P)hist.touched=true;st.P=v;run();return won(v);},'cafe_P');
  sliderRow(F.env,'Qahva donasi va sut narxi indeksi (1 = hozirgi)',0.8,1.5,0.05,st.k,function(v){if(v!==st.k)hist.touched=true;st.k=v;run();return fmt(v,2)+'marta';},'cafe_k');
  sliderRow(F.env,'Kunlik ijara va doimiy xarajatlar',200000,500000,10000,st.F,function(v){if(v!==st.F){hist.touched=true;hist.fcMoved=true;}st.F=v;run();return man(v,0);},'cafe_F');
  var qr=sliderRow(F.dec,'Kunlik sotilgan piyolalar soni',0,260,1,st.q,function(v){if(v!==st.q)hist.touched=true;st.q=v;run();return v+'piyola';},'cafe_q');
  radioRow(F.dec,'Bugun',[[true,'Ochiladi'],[false,'Yopiladi']],true,function(v){st.open=v;hist.touched=true;run();});
  var mk=missions(F,['Eng katta foyda keltiradigan piyolalar sonini toping — narx va chegaraviy xarajat tenglashadigan joyga (±3 piyola) sotuv sonini qo‘ying','Tuzoqni kuzatish — Ijara (doimiy xarajat)ni o‘zgartirgandan keyin ham eng katta foyda beradigan piyolalar soni o‘zgarmasligini tekshiring va o‘sha sonda (±3 piyola) turing','Shartlarni o‘zgartirish — bozor narxi ishlab chiqarishni to‘xtatish narxidan (o‘rtacha o‘zgaruvchan xarajat tubidan) past bo‘lsa, „yopiladi“ni tanlab zararni kamaytiring']);
  var s1=sv(F.g1,640,320,'Bir piyolaga xarajat egri chizig‘i, bozor narxi va tanlagan piyolalar soni'),s2=sv(F.g2,480,320,'Sotilgan piyolalar soniga ko‘ra kunlik foyda egri chizig‘i');
  function run(){
    var M=CAFEOPS.m(st),qs=M.qstar(st.P),pr=CAFEOPS.profit(st,st.q),best=st.P>=M.shut?Math.max(CAFEOPS.profit(st,qs),-st.F):-st.F,eco=pr-CAFEOPS.IMP;
    var P=plane(s1,{w:640,h:320,x0:0,x1:260,y0:0,y1:9000,xt:[0,50,100,150,200,250],yt:[0,3000,6000,9000],xl:'Kunlik sotilgan piyolalar soni',yl:'Bir piyolaga (won)'});
    curve(P,M.AVC,0,260,C.avc);curve(P,M.ATC,20,260,C.atc,{wd:3});curve(P,M.MC,0,260,C.mc,{wd:3});hline(P,st.P,C.b,'0');tx(s1,P.X(4),P.Y(st.P)-6,'Narx '+won(st.P),{'font-size':12,fill:C.b,'font-weight':700});
    if(qs>0)dot(P,qs,st.P,C.k,6,'P = MC',8,-10);vline(P,st.q,C.g,'2 4');legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s1,640,'Namunaviy qiymat');
    var P2=plane(s2,{w:480,h:320,x0:0,x1:260,y0:-600000,y1:400000,xt:[0,100,200],yt:[-600000,-300000,0,300000],yf:function(v){return fmt(v/10000)+'ming';},xl:'Kunlik sotilgan piyolalar soni',yl:'Kunlik foyda (won)',l:58});
    hline(P2,0,C.k,'0');hline(P2,-st.F,C.r,'4 4');tx(s2,P2.X(150),P2.Y(-st.F)+16,'Yopilsa −'+man(st.F,0),{'font-size':11,fill:C.r});
    curve(P2,function(q){return st.P*q-M.TC(q);},0,260,C.b,{wd:3});if(qs>0)dot(P2,qs,st.P*qs-M.TC(qs),C.k,6,'Maksimal');dot(P2,st.q,st.open?pr:-st.F,C.g,7,'Men');
    F.sc.innerHTML=card('Bugungi operatsion foyda',won(pr),pr>=0)+card('Iqtisodiy foyda (voz kechilgan qiymat ayirilgan)',won(eco),eco>=0)+card('Eng katta foyda keltiradigan piyolalar soni',qs>0?fmt(qs,0)+'piyola':'Yopish afzal')+card('Zararsizlik narxi / ishlab chiqarishni to‘xtatish narxi',won(M.bep())+' / '+won(M.shut));
    var zone=st.P>=M.bep()?'Foyda':st.P>=M.shut?'Zarar, lekin operatsion faoliyat':'Yopish';
    F.talk.innerHTML=says([['doc',Math.abs(pr-best)<1?'judge':'think',!st.open?(st.P<M.shut?'Narx o\'rtacha o\'zgaruvchan xarajat tubidan past, shuning uchun yopish to\'g\'ri. Zarar qo\'zg\'almas xarajat miqdorida.':'Ochib, o‘zgaruvchan xarajatdan ko‘proq ishlab topish mumkin edi, lekin yopdingiz. Doimiy xarajat '+man(st.F,0)+'ni butunlay yo‘qotasiz.'):(Math.abs(st.q-qs)<=3?'Narx va chegaraviy xarajat teng bo\'lgan nuqta. Bugun qila oladigan eng yaxshi ish.':'Yanada yaxshi piyolalar soni hali bor. Qizil MC chizig‘i va ko‘k narx chizig‘i kesishgan joyga qarang.')],
      ['asst','report','Hozirgi baholash oralig‘i „'+zone+'». Operatsion foyda '+won(pr)+', iqtisodiy foyda '+won(eco)+'dir.'],
      ['fly','magnify',hist.fcMoved?'Ijara to‘lovini o‘zgartirdingiz, lekin „eng katta foyda keltiradigan piyolalar soni“ o‘sha-o‘sha, shundaymi? Doimiy xarajat bir piyola qo‘shimcha xarajatga (MC) kirmaydi.':'Ijara to‘lovini o‘zgartirib ko‘ring. Eng katta foyda keltiradigan piyolalar soni o‘zgaradimi-yo‘qmi, tekshiring.'],
      ['robo','calc',st.P<CAFE.atcMin()?'Zarar bo‘lsa, albatta yopish kerak!':'Narx yuqori, ko\'p sotgan sari har doim yaxshi! 260 stakanga boraylik!']]);window.Cast.fill(F.talk);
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
  var p=panes.auto,F=frame(p,{title:'Zavodni avtomatlashtirish qaror markazi — mashina olinadimi, qancha tejash kerak?',
    situ:'Darslik ②: ishlab chiqarish (savdo 200 mlrd, mehnat xarajati 45 mlrd)ga avtomatlashtirish uskunasi olinadimi, shuni hal qilasiz. Iqtisodiyot va mehnat xarajatini ko\'rish usuli (taxmin) siz o\'zgartira olmaydigan shart, kompaniya va\'da qilgan tejash foizi va uskuna hajmi esa siz tanlaydigan shartlar. Zararsizlik nuqtasi, inqirozdagi foyda va NPV (5 yil, diskont stavkasi 10%) ni birga ko\'ring.',
    back:'<a href="../06_operating_leverage.html">6-bob Operatsion leverage·mehnat xarajati taxmini</a> · <a href="../07_future_scenarios.html">7-bob Chegaraviy tejash s*</a> · <a href="../08_long_run_cost.html">8-bob NPV</a>'});
  var st={m:0,as:'B',s:40,dep:6.5,on:true},hist={touched:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'Iqtisodiyot — savdo o\'zgarishi',-30,10,1,st.m,function(v){if(v!==st.m)hist.touched=true;st.m=v;run();return (v>0?'+':'')+v+'%';},'auto_m');
  radioRow(F.env,'Mehnat xarajati taxmini',[['B','Taxmin B (o\'zgaruvchan xarajat)'],['A','Taxmin A (qo\'zg\'almas xarajat)']],'B',function(v){st.as=v;hist.touched=true;run();});
  sliderRow(F.dec,'Mehnat xarajati tejash foizi s',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'auto_s');
  radioRow(F.dec,'Uskuna hajmi',[[6.5,'32,5 mlrd (amortizatsiya 6,5 mlrd/yil)'],[13,'65 mlrd (amortizatsiya 13 mlrd/yil)']],6.5,function(v){st.dep=v;hist.touched=true;run();});
  var mk=missions(F,['Chegaraviy tejash foizini toping — avtomatlashtirishdan oldin va keyin zararsizlik nuqtalari teng bo\'ladigan tejash foizi (s* ± 1%p)','Tuzoqni kuzatish — Retsessiyada (savdo −15% yoki undan past) tejash darajasi s* dan kichik bo‘lsa, avtomatlashtirilgan zavod foydasi kamayadigan «bumerang»ni tekshiring','Shartlarni o‘zgartirish — mehnat xarajati taxminini A ga o‘zgartirib, yangi chegara tejamkorlik foizini (± 1 foiz band) qayta toping']);
  var s1=sv(F.g1,640,320,'Tejamkorlik foiziga ko‘ra avtomatlashtirishdan keyingi zararsizlik savdosi'),s2=sv(F.g2,480,320,'Savdo o\'zgarishiga ko\'ra operatsion foyda: avtomatlashtirishdan oldin va keyin');
  function run(){
    var R=AUTO.calc(st);
    var P=plane(s1,{w:640,h:320,x0:0,x1:60,y0:90,y1:220,xt:[0,10,20,30,40,50,60],yt:[100,130,160,190,220],xf:function(v){return v+'%';},xl:'Mehnat xarajati tejash foizi s',yl:'Zararsizlik savdosi (mlrd)'});
    hline(P,R.bep0,C.mu,'6 4');curve(P,function(x){return AUTO.calc({m:st.m,as:st.as,s:x,dep:st.dep}).bep1;},0,60,C.r,{wd:3});
    if(R.star<=60){vline(P,R.star,C.k);tx(s1,P.X(R.star)+6,P.Y(214),'s* '+fmt(R.star,1)+'%',{'font-size':12,'font-weight':700});}
    vline(P,st.s,C.g,'2 4');dot(P,st.s,Math.min(220,R.bep1),C.r,6);stamp(s1,640,'Darslik ② taxmin');
    var P2=plane(s2,{w:480,h:320,x0:-30,x1:10,y0:-40,y1:50,xt:[-30,-20,-10,0,10],yt:[-40,-20,0,20,40],xf:function(v){return (v>0?'+':'')+v+'%';},xl:'Savdo o\'zgarishi',yl:'Operatsion foyda (mlrd)',l:52});
    hline(P2,0,C.k,'0');curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi0;},-30,10,C.mu,{wd:2.5,dash:'6 4',n:2});curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi1;},-30,10,C.r,{wd:3,n:2});
    vline(P2,st.m,C.g,'2 4');legend(P2,[['Avtomatlashtirishgacha',C.mu,'6 4'],['Avtomatlashtirishdan keyin',C.r]],70,40);
    var safer=R.bep1<R.bep0;
    F.sc.innerHTML=card('Zararsizlik nuqtasigacha → keyin',fmt(R.bep0,1)+' → '+fmt(R.bep1,1)+'mlrd',safer)+card('Joriy iqtisodiyotda foydagacha / keyin',fmt(R.oi0,1)+' / '+fmt(R.oi1,1)+'mlrd',R.oi1>=R.oi0)+card('Chegaraviy tejash s*',fmt(R.star,1)+'%')+card('NPV (5 yil, 10%)',fmt(R.npv,2)+'mlrd',R.npv>=0);
    F.talk.innerHTML=says([['doc',Math.abs(st.s-R.star)<=1?'judge':'think',Math.abs(st.s-R.star)<=1?'Hozirgi tejamkorlik foizi chegarada. Avtomatlashtirilsa ham zararsizlik nuqtasi o‘zgarmaydigan nuqta.':safer?'Tejamkorlik foizi chegaradan katta, shu sababli zararsizlik nuqtasi pasayadi.':'Tejamkorlik foizi chegaradan kichik, shu sababli zararsizlik nuqtasi ko‘tariladi. Bu xavfni oshiradigan avtomatlashtirish.'],
      ['asst','report','Taxmin '+st.as+', amortizatsiya '+st.dep+'mlrd → s* = '+fmt(R.star,1)+'%. Savdo '+(st.m>0?'+':'')+st.m+'% da foyda '+fmt(R.oi0,1)+'mlrd → '+fmt(R.oi1,1)+'mlrd.'],
      ['fly','magnify',st.m<=-15&&!safer?'Qarang, pasayish paytida tejash yetarli bo‘lmasa, uskuna bo‘lib to‘lovi qo‘shimcha bo‘ladi. Bu — bumerang.':'Iqtisodiyotni −15% dan pastga tushiring va tejash foizini s* dan past qiling. O\'ngdagi ikki chiziq teskari bo\'ladi.'],
      ['robo','calc','Mashina oylik olmaydi, shuning uchun avtomatlashtirish doim foydali!']]);window.Cast.fill(F.talk);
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
  var p=panes.future,F=frame(p,{title:'Kelajak stsenariylari markazi — ish haqi oshganda sohalarni himoya qilish usuli',
    situ:'Darslik ①dagi 6 ta tarmoqdan birini boshqarasiz. Ish haqi o\'sish sur\'ati aholi o\'zgarishi belgilaydigan shart. Tanlashingiz mumkin bo\'lgan javoblar ikki xil: xorijiy ishchilarni ko\'paytirish (ish haqi o\'sishini uchdan birga bufer qilish) va avtomatlashtirish tejash foizi (amortizatsiya ham birga oshadi). Maqsad — asosiy operatsion foydani saqlash.',
    back:'<a href="../07_future_scenarios.html">7-bob Uch kelajak</a> · <a href="../05_industry_cost_structure.html">5-bob Tarmoqlar bo\'yicha xarajat tuzilmasi</a> · <a href="../06_operating_leverage.html">6-bob Mehnat xarajati taxmini</a>'});
  var st={k:'svc',w:15,foreign:false,s:0},hist={touched:false,ok1:false,ok2:false,ok3:false};
  radioRow(F.env,'Boshqarayotgan tarmoq',IND.map(function(d){return [d.k,d.n];}),'svc',function(v){st.k=v;hist.touched=true;run();});
  sliderRow(F.env,'Ish haqi o‘sish foizi',0,25,1,st.w,function(v){if(v!==st.w)hist.touched=true;st.w=v;run();return v+'%';},'fut_w');
  radioRow(F.dec,'Chet el ishchilarini kengaytirish',[[false,'Qilinmadi'],[true,'Qiladi (o‘sish sur’atini uchdan biriga)']],false,function(v){st.foreign=v;hist.touched=true;run();});
  sliderRow(F.dec,'Avtomatlashtirish tejamkorlik foizi',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'fut_s');
  var mk=missions(F,['Xizmat ko‘rsatish, ish haqi +15%, chet el ishchilarisiz — boshlang‘ich operatsion foydani tiklaydigan eng kichik avtomatlashtirish tejamkorlik foizini toping (zarur minimal qiymat + 1 foiz band ichida)','Tuzoqni kuzatish — Savdo sohasini tanlab, javobsiz (avtomatlashtirish 0%, chet el ishchisi yo‘q) ish haqi +15% zarbasini qabul qiling va zarba −15% dan kichik ekanini tekshiring','Shartlarni o‘zgartirish — xizmat ko‘rsatish sohasida chet el ishchilarini kengaytirishni yoqib, boshlang‘ich operatsion foydani tiklaydigan eng kichik tejamkorlik foizini qayta toping (kerakli qiymat kamayadi)']);
  var s1=sv(F.g1,640,320,'Ish haqi oshgandan keyin 6 ta sohaning operatsion foydasi (javobsiz)'),s2=sv(F.g2,480,320,'Boshqarayotgan tarmoqning avtomatlashtirish tejash foiziga ko\'ra operatsion foydasi');
  function need(d,foreign){for(var x=0;x<=60;x++)if(FUT.oi(d,st.w/100,foreign,x/100)>=K.scen(d,'base').oi0-1e-9)return x;return null;}
  function run(){
    var d=K.indBy(st.k),base=K.scen(d,'base').oi0,now=FUT.oi(d,st.w/100,st.foreign,st.s/100),shock=FUT.oi(d,st.w/100,false,0),nd=need(d,st.foreign);
    s1.innerHTML='';var x0=150,sc=440/60;E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s1);
    IND.forEach(function(q,i){var b=K.scen(q,'base').oi0,o=FUT.oi(q,st.w/100,false,0),y=26+i*46;E('rect',{x:x0,y:y,width:b*sc,height:16,fill:'#c9d1da'},s1);E('rect',{x:x0,y:y+18,width:Math.max(1,o*sc),height:16,fill:q.k===st.k?C.r:'#e8a9a7'},s1);
      tx(s1,x0-8,y+22,q.n,{'font-size':12,'text-anchor':'end','font-weight':q.k===st.k?700:400});tx(s1,x0+Math.max(o,0)*sc+5,y+31,fmt(o,2)+' ('+fmt((o/b-1)*100,1)+'%)',{'font-size':11,fill:C.r,'font-weight':700});});
    tx(s1,x0,316,'Kulrang = boshlang‘ich operatsion foyda · Qizil = ish haqi +'+st.w+'% keyin (mlrd won, javobsiz)',{'font-size':11,fill:C.mu});stamp(s1,640,'Darslik ① stsenariy usuli');
    var y0=Math.min(0,Math.floor(shock-5)),y1=Math.ceil(Math.max(base,FUT.oi(d,st.w/100,true,0.6))+5),yt=[];for(var j=0;j<=4;j++)yt.push(Math.round(y0+(y1-y0)*j/4));var P2=plane(s2,{w:480,h:320,x0:0,x1:60,y0:y0,y1:y1,xt:[0,20,40,60],xf:function(v){return v+'%';},xl:'Avtomatlashtirish tejamkorlik foizi',yl:'Operatsion foyda (mlrd)',l:52,yt:yt});
    hline(P2,base,C.k,'5 4');tx(s2,P2.X(1),P2.Y(base)-6,'Asosiy '+fmt(base,1)+'mlrd',{'font-size':11});
    curve(P2,function(x){return FUT.oi(d,st.w/100,false,x/100);},0,60,C.r,{wd:2.5,n:60});curve(P2,function(x){return FUT.oi(d,st.w/100,true,x/100);},0,60,C.b,{wd:2.5,dash:'6 4',n:60});
    vline(P2,st.s,C.g,'2 4');dot(P2,st.s,now,C.g,7,fmt(now,1)+'mlrd');legend(P2,[['Chet el ishchilarisiz',C.r],['Chet el ishchilarini kengaytirish',C.b,'6 4']],250,40);
    F.sc.innerHTML=card('Asosiy operatsion foyda',fmt(base,1)+'mlrd')+card('Javobsiz urilsa',fmt(shock,2)+'mlrd ('+fmt((shock/base-1)*100,1)+'%)',shock>=base)+card('Mening javobim keyin',fmt(now,2)+'mlrd',now>=base-1e-9)+card('Asosiyni tiklaydigan minimal tejash foizi',nd==null?'60% dan ortiq':nd+'%');
    F.talk.innerHTML=says([['doc',now>=base-1e-9?'judge':'think',now>=base-1e-9?'Asosiy operatsion foyda saqlab qolindi. Endi keyingi savol — bu tejash foizi haqiqatan mumkinmi.':'Hali boshlang‘ich operatsion foyda ('+fmt(base,1)+'mlrd) dan kam bo‘ladi.'],
      ['asst','report',d.n+' Ish haqi '+fmt(d.L,1)+'mlrd, ish haqi +'+st.w+'%'+(st.foreign?'(bufer keyin +'+fmt(st.w/3,1)+'%)':'')+' → Operatsion foyda '+fmt(now,2)+'mlrd.'],
      ['fly','magnify',st.k==='ret'?'Ulgurji savdoda ish haqi foydaga nisbatan kichik, shuning uchun bir xil zarba ham kamroq og‘riydi. Xarajat tuzilmasi zarbaning kuchini belgilaydi.':'Chet el ishchilarini yoqsangiz, kerakli tejamkorlik foizi kamayadimi? Lekin malakali ishlarni osonlik bilan almashtirib bo‘lmasligi darslikdagi cheklov ekanini ham esda tuting.'],
      ['robo','calc','Tejamkorlik 60% ga yetsa, albatta foyda! Ko‘p tejasangiz yaxshi-ku!']]);window.Cast.fill(F.talk);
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
