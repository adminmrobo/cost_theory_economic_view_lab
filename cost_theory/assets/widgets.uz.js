/* 위젯 모음 1: 공용 도우미 + 카페 코이 비용 모형 + 6대 업종 자료 + 1~3장 (기회비용 · 손익 흐름 · 총비용 · 고저점법 · 평균비용 · 한계비용)
   외부 라이브러리 없음, 브라우저 저장소 사용 안 함. 모든 숫자는 설명용 예시값(카페 코이) 또는 교안 숫자(6대 업종). */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var wr=document.createElement('div');wr.className='svgwrap';el.appendChild(wr);var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'Tushuntirish rasmi'});s.style.maxWidth=w+'px';s.style.display='block';s.style.margin='0 auto';wr.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){if(label)H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){var g=H('span','group',null,par);H('span','glabel',label,g);var r=H('input',null,null,g);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',g);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;r.__u=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#c9d1da',acc:'#9a5f1c',soft:'#eef2f6',fc:'#1e55c8',vc:'#13733a',tc:'#16212b',mc:'#c9302c',atc:'#9b3fb5',avc:'#13733a',afc:'#a35c00'};
function fmt(n,d){if(!isFinite(n))return '—';d=d==null?0:d;var s=Math.abs(n).toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return (n<0?'−':'')+s.join('.');}
function won(n){return fmt(Math.round(n))+'won';}
function man(n,d){return fmt(n/10000,d==null?1:d).replace(/\.0$/,'')+'ming won';}
function pct(x,d){return fmt(x*100,d==null?1:d)+'%';}
function stamp(s,w,t){var g=E('g',{},s);var tw=t.length*11+16;E('rect',{x:w-tw-6,y:4,width:tw,height:22,rx:4,fill:'#fdf3e1',stroke:'#a35c00','stroke-width':1},g);tx(g,w-tw+2,19,t,{'font-size':12,fill:'#a35c00','font-weight':700});}

/* 좌표 평면: cfg={w,h,l,r,t,b,x0,x1,y0,y1,xl,yl,xt,yt,xf,yf} → {X,Y,s} */
function plane(s,cfg){
  s.innerHTML='';var w=cfg.w,h=cfg.h,l=cfg.l||64,r=cfg.r||18,t=cfg.t||30,b=cfg.b||44;
  function X(x){return l+(x-cfg.x0)/(cfg.x1-cfg.x0)*(w-l-r);}
  function Y(y){return h-b-(y-cfg.y0)/(cfg.y1-cfg.y0)*(h-t-b);}
  var g=E('g',{},s);
  (cfg.yt||[]).forEach(function(v){E('line',{x1:l,x2:w-r,y1:Y(v),y2:Y(v),stroke:'rgba(22,33,43,.08)'},g);tx(g,l-6,Y(v)+4,cfg.yf?cfg.yf(v):fmt(v),{'font-size':11,fill:C.mu,'text-anchor':'end'});});
  (cfg.xt||[]).forEach(function(v){E('line',{x1:X(v),x2:X(v),y1:t,y2:h-b,stroke:'rgba(22,33,43,.06)'},g);tx(g,X(v),h-b+16,cfg.xf?cfg.xf(v):fmt(v),{'font-size':11,fill:C.mu,'text-anchor':'middle'});});
  E('line',{x1:l,x2:w-r,y1:h-b,y2:h-b,stroke:C.k,'stroke-width':1.5},g);E('line',{x1:l,x2:l,y1:t-6,y2:h-b,stroke:C.k,'stroke-width':1.5},g);
  if(cfg.xl)tx(g,(l+w-r)/2,h-6,cfg.xl,{'font-size':12,fill:C.k,'text-anchor':'middle','font-weight':700});
  if(cfg.yl)tx(g,l-2,t-12,cfg.yl,{'font-size':12,fill:C.k,'font-weight':700});
  return {X:X,Y:Y,s:s,cfg:cfg};
}
function curve(P,f,a,b,col,o){o=o||{};var n=o.n||160,d='',pen=false,y0=P.cfg.y0,y1=P.cfg.y1;
  for(var i=0;i<=n;i++){var x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||y>y1+1e-9||y<y0-1e-9){pen=false;continue;}d+=(pen?'L':'M')+P.X(x).toFixed(1)+' '+P.Y(y).toFixed(1);pen=true;}
  var at={d:d,fill:'none',stroke:col,'stroke-width':o.wd||3,'stroke-linejoin':'round','stroke-linecap':'round'};if(o.dash)at['stroke-dasharray']=o.dash;return E('path',at,P.s);}
function dot(P,x,y,col,r,lab,dx,dy){E('circle',{cx:P.X(x),cy:P.Y(y),r:r||6,fill:col,stroke:'#fff','stroke-width':2},P.s);if(lab)tx(P.s,P.X(x)+(dx==null?8:dx),P.Y(y)+(dy==null?-8:dy),lab,{'font-size':12,'font-weight':700,fill:col});}
function vline(P,x,col,dash){E('line',{x1:P.X(x),x2:P.X(x),y1:P.Y(P.cfg.y0),y2:P.Y(P.cfg.y1),stroke:col||C.mu,'stroke-width':1.5,'stroke-dasharray':dash||'5 5'},P.s);}
function hline(P,y,col,dash,a,b){E('line',{x1:P.X(a==null?P.cfg.x0:a),x2:P.X(b==null?P.cfg.x1:b),y1:P.Y(y),y2:P.Y(y),stroke:col||C.mu,'stroke-width':1.5,'stroke-dasharray':dash||'5 5'},P.s);}
function legend(P,items,x,y){var mw=0;items.forEach(function(it){mw=Math.max(mw,it[0].length);});E('rect',{x:x-6,y:y-16,width:mw*12+44,height:items.length*18+8,rx:5,fill:'#fff',opacity:.9,stroke:'#d5dbe2'},P.s);items.forEach(function(it,i){var yy=y+i*18;E('line',{x1:x,x2:x+22,y1:yy-4,y2:yy-4,stroke:it[1],'stroke-width':3,'stroke-dasharray':it[2]||''},P.s);tx(P.s,x+28,yy,it[0],{'font-size':12,fill:it[1],'font-weight':700});});}
function kv(el,rows){el.innerHTML='<div class="kpis mini">'+rows.map(function(r){return '<div class="kpi '+(r[2]||'g')+'"><b>'+r[1]+'</b><span>'+r[0]+'</span></div>';}).join('')+'</div>';}

/* ── 카페 코이 하루 비용 모형 (설명용 예시값, 단위 원, q = 하루 판매 잔 수) ── */
var CAFE={P:4000,FC:300000,v:1500,
  VC:function(q){return 2000*q-10*q*q+0.05*q*q*q;},
  AVC:function(q){return 2000-10*q+0.05*q*q;},
  MC:function(q){return 2000-20*q+0.15*q*q;},
  TC:function(q){return CAFE.FC+CAFE.VC(q);},
  ATC:function(q){return CAFE.FC/q+CAFE.AVC(q);},
  AFC:function(q){return CAFE.FC/q;},
  /* 가격 P에서 이윤이 가장 큰 잔 수: MC가 오르는 쪽에서 P = MC */
  qstar:function(P,k){k=k||1;var a=0.15*k,b=-20*k,c=2000*k-P,D=b*b-4*a*c;if(D<0)return 0;return (-b+Math.sqrt(D))/(2*a);},
  atcMin:function(){var lo=1,hi=300;for(var i=0;i<200;i++){var m1=lo+(hi-lo)/3,m2=hi-(hi-lo)/3;if(CAFE.ATC(m1)<CAFE.ATC(m2))hi=m2;else lo=m1;}return (lo+hi)/2;}
};
/* ── 6대 업종 (교안 ① 3부 기초 손익, 단위 억원) — v,f는 「가정 A: 정규직 급여 = 고정비」 분해 ── */
var IND=[
  {k:'mfg',n:'Ishlab chiqarish',S:200,cogs:145,sga:36,L:45,v:83,f:98,dep:6.5,col:'#1e55c8',note:'Zavod mehnat xarajati va uskunalar amortizatsiyasi — tannarx ichidagi qo\'zg\'almas xarajat'},
  {k:'svc',n:'Xizmat ko‘rsatish (sanitariya talabli)',S:120,cogs:18,sga:82.2,L:62,v:18,f:82.2,dep:4.5,col:'#9b3fb5',note:'Ishlab chiqarish texnik xodimlari maoshi sotish va ma’muriy xarajatlarning 75%ini tashkil etadi'},
  {k:'ret',n:'Ulgurji savdo',S:350,cogs:309.7,sga:26.3,L:12,v:309.7,f:26.3,dep:1.8,col:'#13733a',note:'Tovarni sotib olib qayta sotish, savdo tannarxi 88,5%'},
  {k:'fnb',n:'Ovqatlanish sohasi',S:40,cogs:15.2,sga:19.4,L:15,v:15.2,f:19.4,dep:1.2,col:'#c9302c',note:'Ijara va zal-oshxona ish haqi sotuv xarajatlarining 75%'},
  {k:'bak',n:'Nonvoyxona',S:80,cogs:34,sga:34.4,L:28,v:34,f:34.4,dep:2.5,col:'#a35c00',note:'Un va sariyog‘ xomashyo xarajati hamda novvoy ish haqi birgalikda katta'},
  {k:'it',n:'IT xizmatlari',S:160,cogs:12.8,sga:114.4,L:85,v:12.8,f:114.4,dep:10,col:'#0b7a86',note:'Ishlab chiqarish xarajati deyarli yo\'q, asosan dasturchilar maoshi'}
];
/* 가정 B(급여 = 변동비)로 바꾸면 급여만큼 고정비 → 변동비. 제조업은 교안 ②의 가정 B(변동 128 · 고정 53)와 같다 */
function split(d,assume,laborFixedShare){var sh=laborFixedShare==null?(assume==='B'?0:1):laborFixedShare;var mv=(1-sh)*d.L;return {v:d.v+mv,f:d.f-mv};}
function cvp(S,v,f){var cm=S-v,cmr=cm/S,oi=cm-f,bep=f/cmr;return {cm:cm,cmr:cmr,oi:oi,bep:bep,mos:(S-bep)/S,dol:cm/oi};}
function indBy(k){for(var i=0;i<IND.length;i++)if(IND[i].k===k)return IND[i];return IND[0];}
window.WU={E:E,H:H,svg:svg,ctrl:ctrl,btn:btn,radio:radio,slider:slider,out:out,tx:tx,fmt:fmt,won:won,man:man,pct:pct,stamp:stamp,plane:plane,curve:curve,dot:dot,vline:vline,hline:hline,legend:legend,kv:kv};
window.WC=C;window.CAFE=CAFE;window.IND=IND;window.COST={split:split,cvp:cvp,indBy:indBy};

/* ═════════ 1장 1단계: 회계적 이윤 vs 경제적 이윤 (명시적 · 암묵적 비용) ═════════ */
W.profit2=function(el,o){
  var c=ctrl(el),wage=o.wage||300,rate=o.rate||3,inv=12000;
  var s=svg(el,640,300,'Kafe Koi kunlik daftari: savdo, aniq xarajat, buxgalteriya foydasi, yashirin xarajat, iqtisodiy foyda ustunlari'),kp=H('div',null,null,el),ins=out(el);
  slider(c,'Egasi voz kechgan oylik maosh (ming won/oy)',0,600,10,wage,function(v){wage=v;draw();return fmt(v)+'ming won';});
  slider(c,'1,2 mlrd won investitsiya uchun foiz stavkasi (%/yil)',0,8,0.5,rate,function(v){rate=v;draw();return fmt(v,1)+'%';});
  function draw(){
    var rev=200*CAFE.P,exp=CAFE.TC(200),acc=rev-exp,impW=wage*10000/30,impI=inv*10000*rate/100/365,imp=impW+impI,eco=acc-imp;
    s.innerHTML='';var items=[['Savdo (200 stakan × 4 000 won)',rev,C.b],['Aniq xarajat (daftarga yozilgan pul)',exp,C.r],['Buxgalteriya foydasi = savdo − aniq xarajatlar',acc,C.g],['Yashirin xarajat (voz kechilgan maosh va foiz)',imp,C.a],['Iqtisodiy foyda = buxgalteriya foydasi − yashirin xarajat',eco,eco>=0?C.g:C.r]];
    var mx=rev,x0=330,wd=280;
    items.forEach(function(it,i){var y=28+i*52,w=Math.abs(it[1])/mx*wd;E('rect',{x:x0,y:y,width:Math.max(2,w),height:30,rx:4,fill:it[2],opacity:i===4||i===2?1:.85},s);tx(s,6,y+20,it[0],{'font-size':13,'font-weight':i===4?700:400});tx(s,x0+w+6>590?x0+w-110:x0+w+6,y+20,man(it[1]),{'font-size':13,'font-weight':700,fill:x0+w+6>590?'#fff':it[2]});});
    stamp(s,640,'Namunaviy qiymat');
    kv(kp,[['Buxgalteriya foydasi (kuniga)',man(acc),'g'],['Yashirin xarajat (kuniga)',man(imp),'a'],['Iqtisodiy foyda (kunlik)',man(eco),eco>=0?'g':'r'],['Voz kechilgan bir kunlik maosh',man(impW),'m']]);
    ins.innerHTML=eco>=0?'<p class="g">Buxgalteriya hisobida ham foyda, iqtisod nuqtai nazaridan ham foyda. Kafe kuniga ishxonada ishlashdan ko\'proq ('+man(eco)+' ko\'proq qoldiradi.</p>':
      '<p class="r">Buxgalteriya hisobida kuniga '+man(acc)+' foydali, lekin egasi voz kechgan maosh va foiz ('+man(imp)+')ni ayirsak, kunlik '+man(-eco)+' zarar. Iqtisodiyotda bu ham «xarajat» hisoblanadi, shuning uchun iqtisodiy foyda manfiy.</p>';
  }
  draw();
};

/* ═════════ 1장 2단계: 손익계산서 다섯 단계 (폭포 그림) + 경제학 눈으로 색칠 ═════════ */
W.isflow=function(el,o){
  var c=ctrl(el),cur=o.k||'cafe',eye=!!o.eye;
  var opts=[['cafe','Kafe Koi (kuniga, ming won)']].concat(IND.map(function(d){return [d.k,d.n];}));
  radio(c,'Soha',opts,cur,function(k){cur=k;draw();});
  var c2=ctrl(el);var eb=btn(c2,'Iqtisod nuqtai nazaridan bo\'yash (qo\'zg\'almas · o\'zgaruvchan xarajat)',function(){eye=!eye;eb.setAttribute('aria-pressed',eye?'true':'false');draw();},eye);
  var s=svg(el,660,330,'Foyda va zarar hisobotining sharsharasi chizmasi: savdodan savdo tannarxi va sotuv xarajatlarini ayirib operatsion foydagacha'),ins=out(el);
  function data(){if(cur==='cafe')return {n:'Kafe Koi',S:80,cogs:30,sga:40,cv:30,cf:0,sv:10,sf:30,u:'ming won'};
    var d=indBy(cur);var cv=d.k==='mfg'?65:d.cogs,cf=d.cogs-cv,sv=d.k==='mfg'?18:0,sf=d.sga-sv;return {n:d.n,S:d.S,cogs:d.cogs,sga:d.sga,cv:cv,cf:cf,sv:sv,sf:sf,u:'mlrd won'};}
  function draw(){
    var d=data(),gp=d.S-d.cogs,oi=gp-d.sga;s.innerHTML='';
    var bars=[['Savdo hajmi',0,d.S,C.b,'Umumiy sotuv miqdori × sotuv narxi'],['− Tannarx',gp,d.S,null,'Ishlab chiqarish (sotib olish) uchun to\'g\'ridan-to\'g\'ri sarflangan pul'],['= yalpi foyda',0,gp,C.k,'Savdo − tannarx'],['− Sotish va boshqaruv xarajatlari',oi,gp,null,'Ish haqi, ijara, reklama va boshqa operatsion xarajatlar'],['= operatsion foyda',0,oi,C.g,'Yalpi foyda − Sotuv va boshqaruv xarajatlari']];
    var X0=70,BW=92,GAP=26,H0=270,top=62,sc=(H0-top)/d.S;
    E('line',{x1:40,x2:640,y1:H0,y2:H0,stroke:C.k},s);
    bars.forEach(function(b,i){var x=X0+i*(BW+GAP),y1=H0-b[2]*sc,y0=H0-b[1]*sc;
      if(b[3]){E('rect',{x:x,y:y1,width:BW,height:Math.max(1,y0-y1),rx:3,fill:b[3]},s);}
      else{var isC=i===1,vv=isC?d.cv:d.sv,ff=isC?d.cf:d.sf;var hv=vv*sc,hf=ff*sc;
        if(eye){E('rect',{x:x,y:y1,width:BW,height:hf,fill:C.fc,opacity:.85},s);E('rect',{x:x,y:y1+hf,width:BW,height:hv,fill:C.vc,opacity:.85},s);
          if(hf>16)tx(s,x+4,y1+14,'Qo\'zg\'almas '+fmt(ff,1),{'font-size':11,fill:'#fff','font-weight':700});if(hv>16)tx(s,x+4,y1+hf+14,'O‘zgaruvchan '+fmt(vv,1),{'font-size':11,fill:'#fff','font-weight':700});}
        else E('rect',{x:x,y:y1,width:BW,height:Math.max(1,y0-y1),rx:3,fill:C.r,opacity:.8},s);}
      tx(s,x+BW/2,H0+18,b[0],{'font-size':12,'text-anchor':'middle','font-weight':700});
      var val=i===1?d.cogs:i===3?d.sga:b[2];tx(s,x+BW/2,y1-6,fmt(val,1)+' ('+fmt(val/d.S*100,1)+'%)',{'font-size':12,'text-anchor':'middle',fill:C.k});
      if(i<4)E('line',{x1:x+BW,x2:x+BW+GAP,y1:H0-(i===0?d.S:i===1?gp:i===2?gp:oi)*sc,y2:H0-(i===0?d.S:i===1?gp:i===2?gp:oi)*sc,stroke:C.mu,'stroke-dasharray':'3 3'},s);});
    tx(s,10,22,d.n+' · Birlik '+d.u+' · Qavs ichidagi raqamlar savdoga nisbatan %',{'font-size':12,fill:C.mu});
    if(eye){E('rect',{x:420,y:296,width:14,height:14,fill:C.fc},s);tx(s,440,308,'Qo\'zg\'almas xarajat',{'font-size':12,fill:C.fc,'font-weight':700});E('rect',{x:500,y:296,width:14,height:14,fill:C.vc},s);tx(s,520,308,'O‘zgaruvchan xarajat (taxmin A)',{'font-size':12,fill:C.vc,'font-weight':700});}
    stamp(s,660,cur==='cafe'?'Namunaviy qiymat':'Darslik misol raqamlari');
    var fv=d.cf+d.sf,vv=d.cv+d.sv;
    ins.innerHTML='<p class="'+(eye?'m':'b')+'">'+(eye?d.n+'ning xarajati '+fmt(fv+vv,1)+' ichida qo\'zg\'almas xarajat '+fmt(fv,1)+'('+fmt(fv/(fv+vv)*100,0)+'%). Buxgalteriya xarajatni «qayerga sarflangan» (tannarx·sotish-boshqaruv) bo\'yicha ajratadi, iqtisod va boshqaruv buxgalteriyasi esa «sotgan sari oshadimi» (o\'zgaruvchan·qo\'zg\'almas) bo\'yicha qayta ajratadi. Bir xil raqamlar, boshqacha kesish.':
      d.n+'ning yalpi foyda rentabelligi '+fmt(gp/d.S*100,1)+'%, operatsion foyda rentabelligi '+fmt(oi/d.S*100,1)+'%. Yuqoridagi «iqtisod nuqtai nazaridan bo\'yash» tugmasi bilan bir xil xarajatni qo\'zg\'almas va o\'zgaruvchan xarajat sifatida qayta bo\'yab ko\'ring.')+'</p>';
  }
  draw();
};

/* ═════════ 2장 1단계: 총비용 = 고정비 + 변동비 ═════════ */
W.tc=function(el,o){
  var q=o.q||120,c=ctrl(el);
  var s=svg(el,660,340,'Kafe Koi umumiy, doimiy va o‘zgaruvchan xarajat egri chiziqlari'),kp=H('div',null,null,el),ins=out(el);
  slider(c,'Kunlik sotilgan piyolalar soni q',0,260,1,q,function(v){q=v;draw();return v+'piyola';});
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:1100000,xt:[0,50,100,150,200,250],yt:[0,200000,400000,600000,800000,1000000],yf:function(v){return fmt(v/10000)+'ming';},xl:'Kunlik sotilgan piyolalar soni (q)',yl:'Kunlik xarajat (won)'});
    curve(P,function(){return CAFE.FC;},0,260,C.fc,{dash:'8 5'});curve(P,CAFE.VC,0,260,C.vc);curve(P,CAFE.TC,0,260,C.tc,{wd:3.5});
    vline(P,q);dot(P,q,CAFE.TC(q),C.tc,6,'Umumiy xarajat');dot(P,q,CAFE.VC(q),C.vc,5,'O‘zgaruvchan xarajat',8,16);dot(P,q,CAFE.FC,C.fc,5);
    E('line',{x1:P.X(q)+14,x2:P.X(q)+14,y1:P.Y(CAFE.VC(q)),y2:P.Y(CAFE.TC(q)),stroke:C.fc,'stroke-width':3},s);
    legend(P,[['Umumiy xarajat TC = FC + VC',C.tc],['O‘zgaruvchan xarajat VC',C.vc],['Qo\'zg\'almas xarajat FC (300 ming won, 0 stakan bo\'lsa ham)',C.fc,'8 5']],80,40);
    stamp(s,660,'Tushuntirish uchun model · haqiqiy ma’lumot emas');
    kv(kp,[['Qo\'zg\'almas xarajat FC',won(CAFE.FC),'b'],['O‘zgaruvchan xarajat VC',won(CAFE.VC(q)),'g'],['Umumiy xarajat TC',won(CAFE.TC(q)),'m'],['FC jami xarajatdagi ulushi',pct(CAFE.FC/CAFE.TC(q),0),'a']]);
    ins.innerHTML='<p class="g">'+(q===0?'Bir piyola ham sotilmasa ham 300 000 won doimiy xarajat to‘lanadi. Shu sababli umumiy xarajat egri chizig‘i nolдан emas, 300 000 dan boshlanadi.':
      q+'piyola sotilsa, o‘zgaruvchan xarajat '+won(CAFE.VC(q))+' + 고정비 300,000원 = 총비용 '+won(CAFE.TC(q))+'. Ko\'k vertikal ustun (qo\'zg\'almas xarajat ulushi) stakanlar sonini o\'zgartirsa ham uzunligi bir xil.')+'</p>';
  }
  draw();
};
/* 조별발표용: 잔 수별 비용 쌓은 막대 */
W.costbar=function(el,o){
  var qs=[50,100,150,200,250],sel=3,s=svg(el,640,300,'Piyolalar soniga ko‘ra doimiy va o‘zgaruvchan xarajatlar yig‘ilgan ustunli diagramma'),ins=out(el);
  function draw(){s.innerHTML='';var mx=1000000,H0=250,sc=200/mx;E('line',{x1:50,x2:620,y1:H0,y2:H0,stroke:C.k},s);
    qs.forEach(function(q,i){var x=80+i*106,hf=CAFE.FC*sc,hv=CAFE.VC(q)*sc;
      var g=E('g',{tabindex:0,role:'button','aria-label':q+'piyola ustunlari: doimiy xarajat 30 ming won, o‘zgaruvchan xarajat '+man(CAFE.VC(q))},s);g.style.cursor='pointer';
      E('rect',{x:x,y:H0-hf,width:64,height:hf,fill:C.fc,opacity:i===sel?1:.55},g);E('rect',{x:x,y:H0-hf-hv,width:64,height:hv,fill:C.vc,opacity:i===sel?1:.55},g);
      tx(g,x+32,H0+18,q+'piyola',{'text-anchor':'middle','font-size':12,'font-weight':700});tx(g,x+32,H0-hf-hv-6,man(CAFE.TC(q),0),{'text-anchor':'middle','font-size':11});
      g.addEventListener('click',function(){sel=i;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sel=i;draw();}});});
    E('rect',{x:60,y:12,width:14,height:14,fill:C.fc},s);tx(s,80,24,'Qo\'zg\'almas xarajat',{'font-size':12,fill:C.fc,'font-weight':700});E('rect',{x:140,y:12,width:14,height:14,fill:C.vc},s);tx(s,160,24,'O‘zgaruvchan xarajat',{'font-size':12,fill:C.vc,'font-weight':700});
    stamp(s,640,'Namunaviy qiymat');var q=qs[sel];
    ins.innerHTML='<p class="b">'+q+'piyola: doimiy xarajat '+man(CAFE.FC,0)+'(pastdagi ko\'k, doim bir xil balandlik) + o\'zgaruvchan xarajat '+man(CAFE.VC(q))+'(yuqoridagi yashil) = '+man(CAFE.TC(q))+'. Bir stakanga bo\'lsak '+won(CAFE.ATC(q))+'ga. Ustunlarni bosib ko‘ring.</p>';}
  draw();
};

/* ═════════ 2장 2단계: 혼합원가 쪼개기 — 고저점법 vs 모든 점(회귀) ═════════ */
W.highlow=function(el,o){
  var SETS={pdf:{n:'Darslik zavod elektr xarajati 6 oy',x:[100,140,120,160,180,130],y:[520,640,580,700,760,610],xl:'Ishlash vaqti',yl:'Elektr energiya xarajati',u:'',x0:80,x1:200,y0:400,y1:820},
            cafe:{n:'Kafe Koi elektr to‘lovi 8 hafta (namunaviy qiymatlar)',x:[900,1100,1250,1400,1000,1500,1300,1150],y:[13.6,14.4,15.9,16.3,14.2,18.9,16.0,15.0],xl:'Haftalik sotuv piyolalar soni',yl:'Elektr to‘lovi (ming won)',u:'ming won',x0:800,x1:1600,y0:10,y1:21}};
  var cur=o.set||'pdf',pick=[],c=ctrl(el);
  radio(c,'Ma’lumot',[['pdf','Darslik elektr xarajati'],['cafe','Kafe elektr to‘lovi (shovqinli)']],cur,function(k){cur=k;pick=[];draw();});
  var c2=ctrl(el);btn(c2,'Tanlovni tozalash',function(){pick=[];draw();});
  var s=svg(el,660,340,'Aralash xarajat tarqalish diagrammasi, yuqori-past nuqtalar to‘g‘ri chizig‘i va regressiya to‘g‘ri chizig‘i'),kp=H('div',null,null,el),ins=out(el);
  function fit(xs,ys){var n=xs.length,mx=0,my=0;for(var i=0;i<n;i++){mx+=xs[i];my+=ys[i];}mx/=n;my/=n;var sxy=0,sxx=0;for(i=0;i<n;i++){sxy+=(xs[i]-mx)*(ys[i]-my);sxx+=(xs[i]-mx)*(xs[i]-mx);}var b=sxy/sxx;return {b:b,a:my-b*mx};}
  function draw(){
    var d=SETS[cur],n=d.x.length,hi=0,lo=0;for(var i=1;i<n;i++){if(d.x[i]>d.x[hi])hi=i;if(d.x[i]<d.x[lo])lo=i;}
    var hb=(d.y[hi]-d.y[lo])/(d.x[hi]-d.x[lo]),ha=d.y[lo]-hb*d.x[lo],rg=fit(d.x,d.y);
    var P=plane(s,{w:660,h:340,x0:d.x0,x1:d.x1,y0:d.y0,y1:d.y1,xt:cur==='pdf'?[80,100,120,140,160,180,200]:[800,1000,1200,1400,1600],yt:cur==='pdf'?[400,500,600,700,800]:[10,12,14,16,18,20],xl:d.xl,yl:d.yl});
    curve(P,function(x){return rg.a+rg.b*x;},d.x0,d.x1,C.m,{wd:2.5,dash:'2 0'});curve(P,function(x){return ha+hb*x;},d.x0,d.x1,C.a,{wd:2.5,dash:'8 5'});
    var pk=null;if(pick.length===2){var i0=pick[0],i1=pick[1];pk={b:(d.y[i1]-d.y[i0])/(d.x[i1]-d.x[i0])};pk.a=d.y[i0]-pk.b*d.x[i0];curve(P,function(x){return pk.a+pk.b*x;},d.x0,d.x1,C.b,{wd:2});}
    d.x.forEach(function(x,i){var on=pick.indexOf(i)>=0,ext=i===hi||i===lo;var g=E('g',{tabindex:0,role:'button','aria-label':'ball '+(i+1)+': '+d.xl+' '+x+', '+d.yl+' '+d.y[i]},s);g.style.cursor='pointer';
      E('circle',{cx:P.X(x),cy:P.Y(d.y[i]),r:on?9:7,fill:on?C.b:ext?C.a:'#fff',stroke:C.k,'stroke-width':2},g);
      function f(){var j=pick.indexOf(i);if(j>=0)pick.splice(j,1);else{if(pick.length===2)pick.shift();pick.push(i);}draw();}
      g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
    legend(P,[['Yuqori-past nuqtalar usuli (eng ko\'p va eng kam sarflangan ikki nuqta)',C.a,'8 5'],['Barcha nuqtalardan foydalangan regressiya to‘g‘ri chizig‘i',C.m],['Men tanlagan ikki nuqta',C.b]],80,40);
    stamp(s,660,cur==='pdf'?'Darslik misol raqamlari':'Namunaviy qiymat');
    kv(kp,[['Yuqori-past usuli: birlik o\'zgaruvchan xarajat',fmt(hb,cur==='pdf'?1:4),'a'],['Yuqori-past usuli: qo\'zg\'almas xarajat',fmt(ha,1),'a'],['Regressiya: birlik o‘zgaruvchan xarajati',fmt(rg.b,cur==='pdf'?1:4),'m'],['Regressiya: doimiy xarajat',fmt(rg.a,1),'m']]);
    var same=Math.abs(hb-rg.b)<1e-6;
    ins.innerHTML='<p class="'+(same?'g':'r')+'">'+(same?'Darslik ma\'lumotlarida olti nuqta bitta to\'g\'ri chiziq (elektr xarajati = 220 + 3 × soat) ustida aniq yotadi, shuning uchun qaysi ikki nuqtani tanlasangiz ham javob bir xil. Shu sababli yuqori-past usuli va regressiya bir xil javob beradi.':
      'Shovqinli ma’lumotlarda eng ko‘p sotilgan hafta (1 500 piyola) to‘lovi ayniqsa yuqori bo‘lgani uchun, yuqori-past nuqtalar usuli bir birlik o‘zgaruvchan xarajatni '+fmt(hb,4)+', regressiya esa '+fmt(rg.b,4)+'deb olamiz. Faqat ikki nuqtadan foydalansak, bitta chetga chiqqan nuqta javobni buzadi.')+
      (pk?' Tanlagan ikki nuqta bo\'yicha birlik o\'zgaruvchan xarajat '+fmt(pk.b,cur==='pdf'?1:4)+', qo\'zg\'almas xarajat '+fmt(pk.a,1)+'.':' Ikki nuqtani bosib, to\'g\'ri chiziqni o\'zingiz chizing.')+'</p>';
  }
  draw();
};

/* ═════════ 3장 1단계: 평균고정비 · 평균변동비 · 평균총비용 ═════════ */
W.avg=function(el,o){
  var q=o.q||100,c=ctrl(el),only=false;
  slider(c,'Kunlik sotilgan piyolalar soni q',20,260,1,q,function(v){q=v;draw();return v+'piyola';});
  var c2=ctrl(el);var ob=btn(c2,'Faqat o‘rtacha doimiy xarajatni (AFC) ko‘rish',function(){only=!only;ob.setAttribute('aria-pressed',only?'true':'false');draw();},false);
  var s=svg(el,660,340,'O‘rtacha doimiy, o‘rtacha o‘zgaruvchan va o‘rtacha umumiy xarajat egri chiziqlari'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Kunlik sotilgan piyolalar soni (q)',yl:'Bir piyolaning xarajati (won)'});
    curve(P,CAFE.AFC,20,260,C.afc,{dash:'8 5'});if(!only){curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3.5});}
    vline(P,q);dot(P,q,CAFE.AFC(q),C.afc,5,'AFC',8,14);if(!only){dot(P,q,CAFE.AVC(q),C.avc,5,'AVC',8,14);dot(P,q,CAFE.ATC(q),C.atc,6,'ATC');}
    legend(P,only?[['O‘rtacha doimiy xarajat AFC = FC ÷ q',C.afc,'8 5']]:[['O‘rtacha umumiy xarajat ATC = TC ÷ q',C.atc],['O‘rtacha o‘zgaruvchan xarajat AVC = VC ÷ q',C.avc],['O‘rtacha doimiy xarajat AFC = FC ÷ q',C.afc,'8 5']],380,40);
    stamp(s,660,'Tushuntirish uchun model · haqiqiy ma’lumot emas');
    kv(kp,[['AFC (bir stakanga qo\'zg\'almas xarajat)',won(CAFE.AFC(q)),'a'],['AVC (bir stakanga o\'zgaruvchan xarajat)',won(CAFE.AVC(q)),'g'],['ATC = AFC + AVC',won(CAFE.ATC(q)),'m'],['ATC va AVC orasidagi masofa',won(CAFE.ATC(q)-CAFE.AVC(q)),'b']]);
    ins.innerHTML='<p class="m">'+q+'piyola bo‘lsa, doimiy xarajat 30 ming wonni '+q+'piyola bo‘lib to‘lanadi va bir piyolaga '+won(CAFE.AFC(q))+'. Stakanlar soni oshgani sari AFC doim kamayadi (ko\'proq odam bo\'linadigan a\'zolik to\'lovi). '+
      (q<100?'AVC hali pasaymoqda (don to\'plamiga chegirma, ustalik oshishi).':q<=110?'AVC eng past nuqta (100 stakan, 1 500 won) atrofida.':'AVC yana oshadi (gavjum vaqtda qo\'shimcha ishchi va navbat).')+' ATC va AVC orasidagi masofa aynan AFC ekanligini ko\'ring.</p>';
  }
  draw();
};

/* ═════════ 3장 2단계: 한계비용 — 한 잔 더 만들 때 늘어나는 비용 ═════════ */
W.mc=function(el,o){
  var q=o.q||150,c=ctrl(el),r;
  r=slider(c,'Kunlik sotilgan piyolalar soni q',20,260,1,q,function(v){q=v;draw();return v+'piyola';});
  var c2=ctrl(el);btn(c2,'Yana bir piyola (+1)',function(){r.value=Math.min(260,+r.value+1);r.__u();});btn(c2,'Yana o‘nta piyola (+10)',function(){r.value=Math.min(260,+r.value+10);r.__u();});btn(c2,'Boshiga',function(){r.value=o.q||150;r.__u();});
  var s=svg(el,660,340,'Chegaraviy xarajat, o‘rtacha o‘zgaruvchan xarajat va o‘rtacha umumiy xarajat egri chiziqlari kesishadigan nuqta'),kp=H('div',null,null,el),ins=out(el);
  var qa=CAFE.atcMin();
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Kunlik sotilgan piyolalar soni (q)',yl:'Bir piyolaning xarajati (won)'});
    curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3});curve(P,CAFE.MC,0,260,C.mc,{wd:3.5});
    dot(P,100,CAFE.AVC(100),C.avc,7,'AVC tubi = MC (100 stakan)',10,24);dot(P,qa,CAFE.ATC(qa),C.atc,7,'ATC tubi = MC ('+fmt(qa,0)+'piyola)',-60,26);
    vline(P,q);dot(P,q,CAFE.MC(q),C.mc,6,'MC');
    legend(P,[['Chegaraviy xarajat MC = ΔTC ÷ Δq',C.mc],['O‘rtacha umumiy xarajat ATC',C.atc],['O‘rtacha o‘zgaruvchan xarajat AVC',C.avc]],410,40);
    stamp(s,660,'Tushuntirish uchun model · haqiqiy ma’lumot emas');
    var m=CAFE.TC(q+1)-CAFE.TC(q),a=CAFE.ATC(q),up=CAFE.ATC(q+1)>a;
    kv(kp,[['MC (shu stakanlar sonida)',won(CAFE.MC(q)),'r'],['q → q+1 haqiqiy xarajat o\'sishi',won(m),'r'],['ATC (hozirgi o\'rtacha)',won(a),'m'],['Yana bir piyola sotilsa, ATC',up?'ko‘tariladi':'pasayadi',up?'r':'g']]);
    ins.innerHTML='<p class="'+(up?'r':'g')+'">'+q+'-piyolada '+(q+1)+'ta piyolaga o‘tganda umumiy xarajat '+won(m)+' oshadi (chegaraviy xarajat). Hozirgi o\'rtacha '+won(a)+'. '+
      (up?'Yangi piyola o‘rtachadan qimmat, shu sababli o‘rtacha yuqoriga tortiladi. Imtihonlar o‘rtachasi 80 ball, yangi imtihon 90 ball bo‘lsa, o‘rtacha oshgani kabi.':'Yangi piyola o‘rtachadan arzon, shu sababli o‘rtacha pastga tortiladi. O‘rtacha 80 ball, yangi imtihon 60 ball bo‘lsa, o‘rtacha tushgani kabi.')+'</p>';
  }
  draw();
};
})();

/* 위젯 모음 2: 4~6장 (공헌이익 손익계산서 · CVP 도표 · 조업중단점 · 6대 업종 비용 구조 · 업종별 손익분기 · 영업레버리지 · 노무비 분류 가정) */
(function(){
'use strict';
var U=window.WU,C=window.WC,CAFE=window.CAFE,IND=window.IND,K=window.COST;
var E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,fmt=U.fmt,won=U.won,man=U.man,pct=U.pct,stamp=U.stamp,plane=U.plane,curve=U.curve,dot=U.dot,vline=U.vline,hline=U.hline,legend=U.legend,kv=U.kv;

/* ═════════ 4장 1단계: 같은 영업이익, 두 가지 손익계산서 (기능별 vs 행태별) ═════════ */
W.cmfmt=function(el,o){
  var k=0,c=ctrl(el);
  slider(c,'Savdo o\'zgarishi',-30,30,5,k,function(v){k=v;draw();return (v>0?'+':'')+v+'%';});
  var box=H('div','twobox',null,el),ins=out(el);
  function rows(list){return '<table class="tb is"><tbody>'+list.map(function(r){return '<tr class="'+(r[2]||'')+'"><td>'+r[0]+'</td><td style="text-align:right">'+fmt(r[1],1)+'</td></tr>';}).join('')+'</tbody></table>';}
  function draw(){
    var m=1+k/100,S=200*m,cv=65*m,cf=80,sv=18*m,sf=18,cogs=cv+cf,sga=sv+sf,gp=S-cogs,oi=gp-sga,v=cv+sv,f=cf+sf,cm=S-v;
    box.innerHTML='<div class="panel"><div class="ptitle">An\'anaviy foyda-zarar hisoboti — funksiya bo\'yicha (tashqariga hisobot beruvchi hisob)</div>'+rows([['Savdo',S],['− Tannarx',cogs],['= yalpi foyda',gp,'sub'],['− Sotish va boshqaruv xarajatlari',sga],['= operatsion foyda',oi,'tot']])+'<p class="note">Tannarx ichida xomashyo (o\'zgaruvchan) va zavod amortizatsiyasi·mehnat xarajati (qo\'zg\'almas) aralash, shuning uchun savdo o\'zgarganda tannarx qanchaga o\'zgarishini faqat shu jadvaldan bilib bo\'lmaydi.</p></div>'+
      '<div class="panel"><div class="ptitle">Hissa daromadi foyda-zarar hisoboti — xatti-harakat bo\'yicha (ichkarida qaror qabul qiluvchi hisob)</div>'+rows([['Savdo',S],['− O\'zgaruvchan xarajat',v],['= hissa daromadi ('+fmt(cm/S*100,1)+'%)',cm,'sub'],['− Qo\'zg\'almas xarajat',f],['= operatsion foyda',oi,'tot']])+'<p class="note">O\'zgaruvchan xarajat savdo bilan bir xil nisbatda, qo\'zg\'almas xarajat o\'zgarmaydi. Shuning uchun operatsion foyda = hissa daromadi rentabelligi × savdo − qo\'zg\'almas xarajat bilan to\'g\'ridan-to\'g\'ri hisoblanadi.</p></div>';
    ins.innerHTML='<p class="'+(oi>=0?'g':'r')+'">Ishlab chiqarish (darslik uchun taxmin, mlrd won) · Savdo '+(k>0?'+':'')+k+'% → Operatsion foyda '+fmt(oi,1)+'mlrd ('+(k?((oi-19)/19*100>0?'+':'')+fmt((oi-19)/19*100,1)+'%':'O‘zgarish yo‘q')+'). Ikki jadvaldagi operatsion foyda doim bir xil. Hissa daromadi 1 won uchun 0,585 won — bu iqtisodiyotdagi «narx − o\'rtacha o\'zgaruvchan xarajat»ning savdo 1 won asosida qayta hisoblangani.</p>';
  }
  draw();
};

/* ═════════ 4장 2단계: CVP 도표 — 손익분기점과 안전한계 ═════════ */
W.cvp=function(el,o){
  if(o.mode==='mfg')return mfgCvp(el,o);
  var P0=o.P||4000,v=o.v||1500,F=o.F||300000,q=o.q||200,econ=false,c=ctrl(el);
  slider(c,'Bir piyola narxi P',2500,6000,100,P0,function(x){P0=x;draw();return won(x);});
  slider(c,'Bir piyolaning o‘zgaruvchan xarajati v',1000,2500,50,v,function(x){v=x;draw();return won(x);});
  var c2=ctrl(el);
  slider(c2,'Kunlik doimiy xarajat F',150000,450000,10000,F,function(x){F=x;draw();return man(x,0);});
  slider(c2,'Hozir kunlik sotuv q',0,260,5,q,function(x){q=x;draw();return x+'piyola';});
  var c3=ctrl(el);var eb=btn(c3,'Iqtisodiy xarajat egri chiziqlarini ustma-ust ko\'rish',function(){econ=!econ;eb.setAttribute('aria-pressed',econ?'true':'false');draw();},false);
  var s=svg(el,660,340,'Kafe Koi CVP diagrammasi: savdo chizig‘i va umumiy xarajat chizig‘i, zararsizlik nuqtasi'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var cm=P0-v,bep=cm>0?F/cm:Infinity,P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:1300000,xt:[0,50,100,150,200,250],yt:[0,400000,800000,1200000],yf:function(x){return fmt(x/10000)+'ming';},xl:'Kunlik sotilgan piyolalar soni (q)',yl:'Kunlik summa (won)'});
    if(isFinite(bep)&&bep<260){var pts=[[bep,P0*bep],[260,P0*260],[260,F+v*260]];E('polygon',{points:pts.map(function(p){return P.X(p[0])+','+P.Y(Math.min(1300000,p[1]));}).join(' '),fill:'#e7f5ec'},s);
      E('polygon',{points:[[0,0],[bep,P0*bep],[0,F]].map(function(p){return P.X(p[0])+','+P.Y(p[1]);}).join(' '),fill:'#fcebea'},s);}
    curve(P,function(x){return F;},0,260,C.fc,{dash:'8 5',wd:2});curve(P,function(x){return P0*x;},0,260,C.b);curve(P,function(x){return F+v*x;},0,260,C.r);
    if(econ)curve(P,function(x){return F+CAFE.VC(x)*(v/1500);},0,260,C.m,{dash:'3 4',wd:2.5});
    if(isFinite(bep)&&bep<=260){vline(P,bep,C.k);dot(P,bep,P0*bep,C.k,7,'Zararsizlik nuqtasi '+fmt(bep,bep%1?1:0)+'piyola',-150,-12);}
    vline(P,q,C.g,'2 4');
    legend(P,[['Savdo chizig\'i P × q',C.b],['Umumiy xarajat chizig‘i F + v × q (boshqaruv hisobi chizig‘i)',C.r],['Qo\'zg\'almas xarajat F',C.fc,'8 5']].concat(econ?[['Iqtisodiy jami xarajat egri chizig\'i TC(q)',C.m,'3 4']]:[]),80,40);
    stamp(s,660,'Namunaviy qiymat');
    var prof=P0*q-F-v*q,mos=q>0?(q-bep)/q:NaN,econProf=P0*q-F-CAFE.VC(q)*(v/1500);
    kv(kp,[['Bir piyola hissa foydasi P − v',won(cm),'g'],['Hissa daromadi rentabelligi',pct(cm/P0),'g'],['Zararsizlik sotuv hajmi',isFinite(bep)?fmt(bep,bep%1?1:0)+'piyola ('+man(bep*P0,0)+')':'Yo‘q','m'],['Hozir('+q+'piyola) xavfsizlik chegarasi foizi',isFinite(mos)?pct(mos):'—',mos>0?'g':'r']]);
    ins.innerHTML='<p class="'+(prof>=0?'g':'r')+'">'+(cm<=0?'Bir piyola narxi o‘zgaruvchan xarajatdan past, shuning uchun qancha ko‘p sotsangiz, shuncha ko‘p zarar ko‘rasiz. Zararsizlik nuqtasi yo‘q.':
      'Har bir piyola sotilganda '+won(cm)+'tadan doimiy xarajatni qoplaymiz. Doimiy xarajat '+man(F,0)+'ni to‘liq qoplaydigan '+fmt(bep,bep%1?1:0)+'piyoladan boshlab foyda bor. Hozir '+q+'piyola bo‘lsa, chiziq bo‘yicha operatsion foyda '+won(prof)+'.')+
      (econ?' Iqtisodiy egri chiziqlar bo\'yicha qaraganda '+won(econProf)+' — 80~120 stakan atrofida (tegishli diapazon) ikki chiziq deyarli ustma-ust tushadi, lekin gavjum 200 stakanda bir stakan o\'zgaruvchan xarajati oshadi va farq kattalashadi.':'')+'</p>';
  }
  draw();
};
function mfgCvp(el,o){
  var S=o.S||200,c=ctrl(el);
  slider(c,'Savdo (mlrd won)',0,260,5,S,function(x){S=x;draw();return x+'mlrd';});
  var s=svg(el,640,320,'Ishlab chiqarish CVP diagrammasi: savdo chizig‘i, umumiy xarajat chizig‘i, zararsizlik nuqtasi 167,5 mlrd'),ins=out(el);
  function draw(){var P=plane(s,{w:640,h:320,x0:0,x1:260,y0:0,y1:260,xt:[0,50,100,150,200,250],yt:[0,50,100,150,200,250],xl:'Savdo (mlrd won)',yl:'Summa (mlrd won)'});
    curve(P,function(x){return x;},0,260,C.b);curve(P,function(x){return 98+0.415*x;},0,260,C.r);curve(P,function(){return 98;},0,260,C.fc,{dash:'8 5',wd:2});
    vline(P,167.5,C.k);dot(P,167.5,167.5,C.k,7,'Zararsizlik 167,5 mlrd',-110,-12);vline(P,S,C.g,'2 4');dot(P,S,S,C.b,5);dot(P,S,98+0.415*S,C.r,5);
    legend(P,[['Savdo chizig\'i',C.b],['Umumiy tannarx chizig‘i = 98 + 0,415 × savdo',C.r],['Qo\'zg\'almas xarajat 98 mlrd',C.fc,'8 5']],80,40);stamp(s,640,'Darslik uchun taxmin');
    var oi=0.585*S-98;ins.innerHTML='<p class="'+(oi>=0?'g':'r')+'">Savdo '+S+'mlrd → operatsion foyda '+fmt(oi,1)+'mlrd. Ikki chiziq orasidagi masofa foyda (o‘ngda) yoki zarar (chapda). Xavfsizlik chegarasi foizi = (savdo − 167,5) ÷ savdo = '+(S>0?pct((S-98/0.585)/S):'—')+'.</p>';}
  draw();
}

/* ═════════ 4장 3단계: 가격이 떨어지면 — 손익분기 가격과 조업중단 가격 ═════════ */
W.shut=function(el,o){
  var P0=o.P||4000,c=ctrl(el);
  slider(c,'Bozor narxi P (bir piyola)',1000,6000,50,P0,function(x){P0=x;draw();return won(x);});
  var s=svg(el,660,340,'Chegaraviy xarajat, o‘rtacha umumiy xarajat va o‘rtacha o‘zgaruvchan xarajat egri chiziqlari ustida narxga qarab foyda to‘rtburchagi'),kp=H('div',null,null,el),ins=out(el);
  var qa=CAFE.atcMin(),pa=CAFE.ATC(qa);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Kunlik sotilgan piyolalar soni (q)',yl:'Bir piyolaning summasi (won)'});
    var q=CAFE.qstar(P0),run=P0>=1500&&q>=100,atc=run?CAFE.ATC(q):NaN,prof=run?(P0-atc)*q:-CAFE.FC;
    if(run){E('rect',{x:P.X(0),y:P.Y(Math.max(P0,atc)),width:P.X(q)-P.X(0),height:Math.abs(P.Y(P0)-P.Y(atc)),fill:prof>=0?'#e7f5ec':'#fcebea',stroke:prof>=0?C.g:C.r,'stroke-width':1},s);}
    curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3});curve(P,CAFE.MC,0,260,C.mc,{wd:3});
    hline(P,P0,C.b,'0');tx(s,P.X(4),P.Y(P0)-6,'Narx '+won(P0),{'font-size':12,fill:C.b,'font-weight':700});
    hline(P,pa,C.atc,'2 4');hline(P,1500,C.avc,'2 4');
    dot(P,qa,pa,C.atc,6,'Zararsizlik narxi '+won(pa),-70,-34);dot(P,100,1500,C.avc,6,'Ishlab chiqarishni to‘xtatish narxi 1 500 won',10,18);
    if(run){vline(P,q,C.k);dot(P,q,P0,C.k,6);}
    legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s,660,'Tushuntirish uchun model · haqiqiy ma’lumot emas');
    var zone=P0>=pa?'Foyda':P0>=1500?'Zarar, lekin operatsion faoliyat':'Yopish (ishlab chiqarishni to‘xtatish)';
    kv(kp,[['Eng katta foyda keltiradigan piyolalar soni (P = MC)',run?fmt(q,0)+'piyola':'0 stakan (yopiq)','b'],['O\'sha paytdagi kunlik foyda',won(prof),prof>=0?'g':'r'],['Yopilsa kunlik zarar',won(-CAFE.FC),'r'],['Baholash',zone,P0>=pa?'g':P0>=1500?'a':'r']]);
    ins.innerHTML='<p class="'+(P0>=pa?'g':P0>=1500?'a':'r')+'">'+(P0>=pa?'Narx o\'rtacha jami xarajat tubining ('+won(pa)+')dan yuqori, shuning uchun foyda bor. Yashil to\'rtburchakning yuzasi kunlik foyda.':
      P0>=1500?'Narx o\'rtacha jami xarajatdan past, shuning uchun zarar, lekin o\'rtacha o\'zgaruvchan xarajatdan (1 500 won) yuqori. Ochilsa kuniga '+won(-prof)+' zarar, yopilsa qo\'zg\'almas xarajat 300 ming won to\'liq zarar → ochiq turish kamroq zarar (qisqa muddat). Har bir stakan sotilganda qo\'zg\'almas xarajatning bir qismi qoplanadi.':
      'Narx o\'rtacha o\'zgaruvchan xarajatning tubidan (1 500 won) ham past. Ochiq tursa xomashyo va ishchi haqini ham qoplamaydi, shuning uchun qisqa muddatda yopish zararni kamaytiradi.')+'</p>';
  }
  draw();
};

/* ═════════ 5장 1단계: 6대 업종 손익 구조 (매출 100 기준 쌓은 막대) ═════════ */
W.ind6=function(el,o){
  var key=o.sort||'none',sel=o.k||null,c=ctrl(el);
  radio(c,'Saralash',[['none','Darslik tartibi'],['cogs','Tannarx nisbati yuqori bo\'lish tartibida'],['sga','Sotuv xarajatlari foizi yuqoridan pastga'],['oi','Operatsion foyda rentabelligi yuqoridan pastga']],key,function(k){key=k;draw();});
  var s=svg(el,660,330,'6 ta tarmoq bo\'yicha savdo 100 asosida tannarx nisbati, sotish-boshqaruv nisbati, operatsion foyda rentabelligi yig\'ma ustunlari'),ins=out(el);
  function draw(){
    s.innerHTML='';var L=IND.slice();if(key!=='none')L.sort(function(a,b){var fa=key==='cogs'?a.cogs/a.S:key==='sga'?a.sga/a.S:(a.S-a.cogs-a.sga)/a.S,fb=key==='cogs'?b.cogs/b.S:key==='sga'?b.sga/b.S:(b.S-b.cogs-b.sga)/b.S;return fb-fa;});
    var x0=140,wd=480;
    L.forEach(function(d,i){var y=30+i*44,a=d.cogs/d.S,b=d.sga/d.S,cc=1-a-b;
      var g=E('g',{tabindex:0,role:'button','aria-label':d.n+': tannarx nisbati '+fmt(a*100,1)+'%, sotish-boshqaruv xarajati nisbati '+fmt(b*100,1)+'%, operatsion foyda rentabelligi '+fmt(cc*100,1)+'%'},s);g.style.cursor='pointer';
      E('rect',{x:x0,y:y,width:a*wd,height:28,fill:C.r,opacity:sel&&sel!==d.k?.35:.9},g);E('rect',{x:x0+a*wd,y:y,width:b*wd,height:28,fill:C.m,opacity:sel&&sel!==d.k?.35:.9},g);E('rect',{x:x0+(a+b)*wd,y:y,width:cc*wd,height:28,fill:C.g,opacity:sel&&sel!==d.k?.35:1},g);
      tx(g,x0-8,y+19,d.n,{'font-size':12,'text-anchor':'end','font-weight':sel===d.k?700:400});
      if(a*wd>40)tx(g,x0+4,y+19,fmt(a*100,1),{'font-size':11,fill:'#fff','font-weight':700});if(b*wd>40)tx(g,x0+a*wd+4,y+19,fmt(b*100,1),{'font-size':11,fill:'#fff','font-weight':700});if(cc*wd>30)tx(g,x0+(a+b)*wd+3,y+19,fmt(cc*100,1),{'font-size':11,fill:'#fff','font-weight':700});else tx(g,x0+wd+4,y+19,fmt(cc*100,1),{'font-size':11,fill:C.g,'font-weight':700});
      function f(){sel=sel===d.k?null:d.k;draw();}g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
    [['Tannarx nisbati',C.r],['Sotuv xarajatlari foizi',C.m],['Operatsion foyda rentabelligi',C.g]].forEach(function(it,i){E('rect',{x:x0+i*130,y:300,width:14,height:14,fill:it[1]},s);tx(s,x0+i*130+20,312,it[0],{'font-size':12,fill:it[1],'font-weight':700});});
    stamp(s,660,'Darslik misol raqamlari · savdo = 100');
    var d=sel?K.indBy(sel):null;
    ins.innerHTML='<p class="b">'+(d?d.n+' — '+d.note+'. Savdo 100 won dan tannarx '+fmt(d.cogs/d.S*100,1)+'won, sotuv xarajatlari '+fmt(d.sga/d.S*100,1)+'won, operatsion foyda '+fmt((d.S-d.cogs-d.sga)/d.S*100,1)+'won.':'Ustunni bosib tarmoqni tanlang. Qizil (tannarx) uzun tarmoqlar «sotib olish yoki ishlab chiqarishga», binafsha (sotish-boshqaruv) uzun tarmoqlar «odamlar va joyga» pul sarflaydi.')+'</p>';
  }
  draw();
};

/* ═════════ 5장 2단계: 업종별 고정비·변동비 → 손익분기·안전한계·DOL ═════════ */
W.indcvp=function(el,o){
  var as=o.assume||'A',view=o.view||'table',c=ctrl(el);
  radio(c,'Mehnat xarajati taxmini',[['A','Taxmin A: doimiy xodim maoshi = qo\'zg\'almas xarajat'],['B','Taxmin B: ish haqi = o\'zgaruvchan xarajat']],as,function(k){as=k;draw();});
  var c2=ctrl(el);radio(c2,'Ko‘rish',[['table','Jadval'],['scatter','Tarqalish diagrammasi (doimiy xarajat ulushi × xavfsizlik chegarasi foizi)']],view,function(k){view=k;draw();});
  var box=H('div',null,null,el),ins=out(el);
  function rowsOf(){return IND.map(function(d){var sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f);return {d:d,v:sp.v,f:sp.f,r:r,fs:sp.f/(sp.v+sp.f)};});}
  function draw(){
    var R=rowsOf();box.innerHTML='';
    if(view==='table'){box.innerHTML='<div class="tw"><table class="tb"><thead><tr><th>Tarmoq</th><th>O\'zgaruvchan xarajat</th><th>Qo\'zg\'almas xarajat</th><th>Qo\'zg\'almas xarajat ulushi</th><th>Hissa daromadi rentabelligi</th><th>Zararsizlik savdosi</th><th>Xavfsizlik chegarasi</th><th>DOL</th></tr></thead><tbody>'+
      R.map(function(x){return '<tr><td><b>'+x.d.n+'</b></td><td>'+fmt(x.v,1)+'</td><td>'+fmt(x.f,1)+'</td><td>'+fmt(x.fs*100,1)+'%</td><td>'+fmt(x.r.cmr*100,1)+'%</td><td>'+fmt(x.r.bep,1)+'mlrd</td><td>'+fmt(x.r.mos*100,1)+'%</td><td>'+fmt(x.r.dol,2)+'marta</td></tr>';}).join('')+'</tbody></table></div><p class="note">Birlik mlrd won · darslik asosiy foyda-zarariga «tannarx = o\'zgaruvchan xarajat, sotish-boshqaruv = qo\'zg\'almas xarajat (ishlab chiqarish darslik ② bo\'yicha ajratiladi)» degan darslik taxminini qo\'shilgan qiymat.</p>';}
    else{var s=svg(box,660,340,'Sohalar bo‘yicha doimiy xarajat ulushi va xavfsizlik chegarasi foizi tarqalish diagrammasi'),P=plane(s,{w:660,h:340,x0:0,x1:1,y0:0,y1:0.6,xt:[0,.2,.4,.6,.8,1],yt:[0,.1,.2,.3,.4,.5,.6],xf:function(v){return fmt(v*100)+'%';},yf:function(v){return fmt(v*100)+'%';},xl:'Qo\'zg\'almas xarajat ulushi (qo\'zg\'almas xarajat ÷ jami xarajat)',yl:'Xavfsizlik chegarasi foizi (yuqori bo‘lsa, kamroq xavf)'});
      var OFF={mfg:[-58,20],svc:[-120,-12],ret:[10,-8],fnb:[10,18],bak:[-70,-12],it:[-40,24]};R.forEach(function(x){var f=OFF[x.d.k]||[10,-8];dot(P,x.fs,x.r.mos,x.d.col,8,x.d.n,f[0],f[1]);});stamp(s,660,'Darslik raqamlari + darslik taxmini');}
    var mx=R.slice().sort(function(a,b){return b.r.dol-a.r.dol;})[0],mn=R.slice().sort(function(a,b){return b.r.mos-a.r.mos;})[0];
    ins.innerHTML='<p class="m">'+(as==='A'?'Taxmin A':'Taxmin B')+'da savdo o‘zgarishiga foyda eng ko‘p tebranadigan soha '+mx.d.n+'(DOL '+fmt(mx.r.dol,2)+'marta), xavfsizlik chegarasi eng keng soha — '+mn.d.n+'('+fmt(mn.r.mos*100,1)+'%). Xarajat nisbati yuqori bo\'lgani xavfli degani emas, xavfni foydaga nisbatan qo\'zg\'almas xarajat qanchalik katta ekani belgilaydi.</p>';
  }
  draw();
};

/* ═════════ 6장 1단계: 영업레버리지 — 매출이 변하면 이익은 몇 배로 ═════════ */
W.dol=function(el,o){
  var k=o.k||'mfg',ch=o.ch==null?-10:o.ch,as=o.assume||'A',c=ctrl(el);
  radio(c,'Soha',IND.map(function(d){return [d.k,d.n];}),k,function(x){k=x;draw();});
  var c2=ctrl(el);slider(c2,'Savdo o\'zgarishi',-30,30,1,ch,function(v){ch=v;draw();return (v>0?'+':'')+v+'%';});
  radio(c2,'Mehnat xarajati',[['A','Taxmin A'],['B','Taxmin B']],as,function(x){as=x;draw();});
  var s=svg(el,660,340,'Savdo o\'zgarish foiziga ko\'ra operatsion foyda o\'zgarish foizi to\'g\'ri chizig\'i, tarmoqlar bo\'yicha'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:-30,x1:30,y0:-200,y1:200,xt:[-30,-20,-10,0,10,20,30],yt:[-200,-100,0,100,200],xf:function(v){return (v>0?'+':'')+v+'%';},yf:function(v){return (v>0?'+':'')+v+'%';},xl:'Savdo o\'zgarish foizi',yl:'Operatsion foyda o‘zgarish foizi'});
    IND.forEach(function(d){var sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f);curve(P,function(x){return r.dol*x;},-30,30,d.col,{wd:d.k===k?4:1.5,dash:d.k===k?'':'4 4',n:2});});
    curve(P,function(x){return x;},-30,30,C.mu,{wd:1.5,dash:'1 4',n:2});tx(s,P.X(22),P.Y(30),'Savdo bilan bir xil nisbatda',{'font-size':11,fill:C.mu});
    var d=K.indBy(k),sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f),m=1+ch/100,oi=r.cm*m-sp.f;
    vline(P,ch);dot(P,ch,r.dol*ch,d.col,7,d.n+' '+(ch?((r.dol*ch>0?'+':'')+fmt(r.dol*ch,1)+'%'):''));
    stamp(s,660,'Darslik raqamlari + darslik taxmini');
    kv(kp,[['DOL = hissa daromadi ÷ operatsion foyda',fmt(r.cm,1)+' ÷ '+fmt(r.oi,1)+' = '+fmt(r.dol,2)+'marta','m'],['O‘zgargan savdo',fmt(d.S*m,1)+'mlrd','b'],['O‘zgargan operatsion foyda',fmt(oi,1)+'mlrd',oi>=0?'g':'r'],['Operatsion foyda o‘zgarish foizi',(ch?((oi/r.oi-1)*100>0?'+':'')+fmt((oi/r.oi-1)*100,1)+'%':'0%'),oi>=r.oi?'g':'r']]);
    ins.innerHTML='<p class="'+(ch<0?'r':'g')+'">'+d.n+'('+(as==='A'?'Taxmin A':'Taxmin B')+') — savdo '+(ch>0?'+':'')+ch+'% o\'zgarsa, operatsion foyda '+fmt(r.dol,2)+'marta '+(ch?((oi/r.oi-1)*100>0?'+':'')+fmt((oi/r.oi-1)*100,1):'0')+'% o\'zgaradi. Qo\'zg\'almas xarajat savdo kamaysa ham o\'zgarmaydi, shuning uchun kamaygan hissa daromadi to\'liq foydadan chiqadi. Gullagan davrda qanot, inqirozda og\'irlik.</p>';
  }
  draw();
};

/* ═════════ 6장 2단계: 노무비는 고정비인가 변동비인가 — 고정으로 보는 비율 ═════════ */
W.labor=function(el,o){
  var k=o.k||'mfg',sh=o.sh==null?100:o.sh,c=ctrl(el);
  radio(c,'Soha',IND.map(function(d){return [d.k,d.n];}),k,function(x){k=x;draw();});
  var c2=ctrl(el);slider(c2,'Ish haqining qo\'zg\'almas xarajat sifatida qaraladigan ulushi',0,100,5,sh,function(v){sh=v;draw();return v+'%';});
  var s=svg(el,660,320,'Ish haqini qo\'zg\'almas xarajat sifatida ko\'rish ulushiga qarab zararsizlik savdosi va DOL'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var d=K.indBy(k);var xs=[];for(var i=0;i<=20;i++)xs.push(i*5);
    var bs=xs.map(function(x){var sp=K.split(d,null,x/100);return K.cvp(d.S,sp.v,sp.f);});
    var ymax=Math.ceil(Math.max.apply(null,bs.map(function(r){return r.bep;}))/d.S*10+1)/10;ymax=Math.max(ymax,1);
    var P=plane(s,{w:660,h:320,x0:0,x1:100,y0:0,y1:ymax,xt:[0,25,50,75,100],yt:[0,.25,.5,.75,1].filter(function(v){return v<=ymax;}),xf:function(v){return v+'%';},yf:function(v){return fmt(v*100)+'%';},xl:'Ish haqining qo\'zg\'almas xarajat sifatida qaraladigan ulushi (0% = taxmin B, 100% = taxmin A)',yl:'Zararsizlik savdosi ÷ joriy savdo'});
    curve(P,function(x){var sp=K.split(d,null,x/100);return K.cvp(d.S,sp.v,sp.f).bep/d.S;},0,100,d.col,{wd:3.5});hline(P,1,C.mu,'2 4');tx(s,P.X(40),P.Y(1)-6,'Joriy savdo (bu chiziq ustida bo‘lsa, zarar)',{'font-size':11,fill:C.mu});
    var sp=K.split(d,null,sh/100),r=K.cvp(d.S,sp.v,sp.f);vline(P,sh);dot(P,sh,r.bep/d.S,d.col,7,'BEP '+fmt(r.bep,1)+'mlrd',sh>70?-110:10,-10);
    stamp(s,660,'Darslik raqamlari + darslik taxmini');
    kv(kp,[['O‘zgaruvchan xarajat / doimiy xarajat',fmt(sp.v,1)+' / '+fmt(sp.f,1)+'mlrd','b'],['Zararsizlik savdosi',fmt(r.bep,1)+'mlrd','m'],['Xavfsizlik chegarasi foizi',pct(r.mos),'g'],['DOL',fmt(r.dol,2)+'marta','r']]);
    ins.innerHTML='<p class="a">Xuddi shu '+d.n+', xuddi shu raqam (ish haqi '+fmt(d.L,1)+'mlrd) bo‘lib, ish haqini doimiy xarajat sifatida ko‘rish nisbati '+sh+'% deb olinsa, zararsizlik savdosi '+fmt(r.bep,1)+'mlrd, DOL '+fmt(r.dol,2)+'marta. Iqtisodiy nuqtayi nazardan, to‘liq stavkali xodimlar qisqa muddatda osonlik bilan qisqartirilmaydigan „doimiy resurs“ga, yarim stavkali xodimlar esa darhol moslashtiriladigan „o‘zgaruvchan resurs“ga yaqin. Bitta taxmin xulosani o‘zgartiradi, shuning uchun hisobotda avval taxminlar yoziladi.</p>';
  }
  draw();
};
})();

/* 위젯 모음 3: 7~8장 (미래 시나리오 · 자동화의 경계 절감률 · 장기평균비용 · 매몰비용과 NPV) + 조장 대결 판정 */
(function(){
'use strict';
var U=window.WU,C=window.WC,CAFE=window.CAFE,IND=window.IND,K=window.COST;
var E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,fmt=U.fmt,won=U.won,man=U.man,pct=U.pct,stamp=U.stamp,plane=U.plane,curve=U.curve,dot=U.dot,vline=U.vline,hline=U.hline,legend=U.legend,kv=U.kv;

/* 시나리오 계산 (교안 ① 3부): 급여 L에 충격, AI 자동화는 급여 40% 절감 + 감가상각 가산 */
var SCN={base:{n:'Asosiy holat',w:0,s:0},wage:{n:'① Mehnat haqi 15% oshishi',w:0.15,s:0},foreign:{n:'② Xorijiy ishchilar oqimi tufayli atigi 5% oshish',w:0.05,s:0},ai:{n:'③ AI·robot avtomatlashtirish (ish haqi 40% tejash)',w:0,s:0.4}};
function scen(d,key,w,s){var sc=SCN[key]||{w:w||0,s:s||0};w=w==null?sc.w:w;s=s==null?sc.s:s;var oi0=d.S-d.cogs-d.sga;var dep=d.dep*(s/0.4);var oi=oi0-d.L*((1+w)*(1-s)-1)-dep;return {oi0:oi0,oi:oi,dep:dep,wage:d.L*(1+w)*(1-s)};}
window.COST.scen=scen;

/* ═════════ 7장 1단계: 세 가지 미래 — 업종별 영업이익 ═════════ */
W.scen=function(el,o){
  var key=o.key||'wage',sel=o.k||'svc',c=ctrl(el);
  radio(c,'Stsenariy',[['wage','① Mehnat haqi +15%'],['foreign','② Xorijiy ishchilar bufer +5%'],['ai','③ AI avtomatlashtirish']],key,function(k){key=k;draw();});
  var c2=ctrl(el);radio(c2,'Xarajat tuzilmasini ko‘rib chiqiladigan soha',IND.map(function(d){return [d.k,d.n];}),sel,function(k){sel=k;draw();});
  var s=svg(el,660,330,'Stsenariylar bo‘yicha 6 ta sohaning operatsion foydasi: boshlang‘ich holat va stsenariy ustunlari'),s2=svg(el,660,150,'Tanlangan soha doimiy va o‘zgaruvchan xarajatlari tarkibi: boshlang‘ich holat va stsenariylar'),ins=out(el);
  function draw(){
    s.innerHTML='';var x0=150,sc=440/60;
    E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s);
    IND.forEach(function(d,i){var r=scen(d,key),y=26+i*46;
      E('rect',{x:x0,y:y,width:r.oi0*sc,height:16,fill:'#c9d1da'},s);E('rect',{x:x0,y:y+18,width:Math.max(1,r.oi*sc),height:16,fill:r.oi>=r.oi0?C.g:C.r},s);
      tx(s,x0-8,y+22,d.n,{'font-size':12,'text-anchor':'end','font-weight':d.k===sel?700:400});
      tx(s,x0+r.oi0*sc+5,y+13,fmt(r.oi0,1),{'font-size':11,fill:C.mu});tx(s,x0+r.oi*sc+5,y+31,fmt(r.oi,2)+' ('+((r.oi/r.oi0-1)*100>0?'+':'')+fmt((r.oi/r.oi0-1)*100,1)+'%)',{'font-size':11,'font-weight':700,fill:r.oi>=r.oi0?C.g:C.r});});
    E('rect',{x:x0,y:306,width:14,height:12,fill:'#c9d1da'},s);tx(s,x0+20,316,'Asosiy operatsion foyda',{'font-size':11});E('rect',{x:x0+130,y:306,width:14,height:12,fill:C.r},s);tx(s,x0+150,316,SCN[key].n+' keyin (mlrd won)',{'font-size':11});
    stamp(s,660,'Darslik stsenariy raqamlari');
    var d=K.indBy(sel),r=scen(d,key);
    /* 가정 B(급여 = 변동비)로 비용을 칠해 비용 구조가 어떻게 옮겨 가는지 */
    var v0=d.v+d.L,f0=d.f-d.L,v1=v0-d.L+r.wage,f1=f0+r.dep,tot=Math.max(v0+f0,v1+f1);s2.innerHTML='';
    [[0,'Asosiy holat',v0,f0],[1,SCN[key].n,v1,f1]].forEach(function(b){var y=14+b[0]*56,wv=b[2]/tot*300,wf=b[3]/tot*300;tx(s2,6,y+22,b[1],{'font-size':12,'font-weight':700});
      E('rect',{x:220,y:y,width:wv,height:32,fill:C.vc},s2);E('rect',{x:220+wv,y:y,width:wf,height:32,fill:C.fc},s2);
      tx(s2,224,y+21,'O‘zgaruvchan '+fmt(b[2],1),{'font-size':11,fill:'#fff','font-weight':700});if(wf>60)tx(s2,224+wv,y+21,'Qo\'zg\'almas '+fmt(b[3],1),{'font-size':11,fill:'#fff','font-weight':700});
      tx(s2,224+wv+wf,y+21,' Qo\'zg\'almas xarajat ulushi '+fmt(b[3]/(b[2]+b[3])*100,1)+'%',{'font-size':11,fill:C.fc,'font-weight':700});});
    stamp(s2,660,'Taxmin B bo\'yicha bo\'yalgan');
    ins.innerHTML='<p class="'+(key==='ai'?'g':'r')+'">'+(key==='wage'?'Ish haqi 15% oshsa, ko\'p odam kerak bo\'ladigan xizmat ko\'rsatish (−47,0%) va ovqatlanish sohasi (−41,7%) eng ko\'p tebranadi. Sotib olib sotadigan savdo esa −12,9% bilan chidaydi. Narx (ish haqi) oshsa, bir xil miqdorni ishlab chiqarish xarajat egri chizig\'i butunlay yuqoriga ko\'tariladi.':
      key==='foreign'?'Ish haqi o‘sishi 5% gacha kamaysa, zarba uch barobar kamayadi. Biroq darslik malakali ishlar (novvoy, ishlab chiqarish texnik xodimlari) osonlik bilan almashtirilmasligini ta’kidlaydi — bir xil „mehnat“ bo‘lsa ham, bir-birining o‘rnini bosib bo‘lmaydigan resurslar bor degani.':
      'Ish haqining 40% ini mashina bilan almashtirsangiz, amortizatsiya (qo\'zg\'almas xarajat) oshsa ham barcha tarmoqlarning operatsion foydasi oshadi. Quyidagi ustunlarda '+d.n+'xarajatning o‘zgaruvchan (odam) tomondan doimiy (uskuna) tomonga o‘tayotgani ko‘rinib turibdi — iqtisodiy nuqtayi nazardan, bu mehnatni kapital bilan almashtirish.')+'</p>';
  }
  draw();
};

/* ═════════ 7장 2단계: 자동화의 경계 — 손익분기를 같게 만드는 절감률 s* ═════════ */
W.sstar=function(el,o){
  var s=o.s==null?40:o.s,dep=o.dep||6.5,m=o.m==null?0:o.m,as=o.assume||'B',c=ctrl(el);
  slider(c,'Mehnat xarajati tejash foizi s',0,60,1,s,function(v){s=v;draw();return v+'%';});
  radio(c,'Yillik amortizatsiya',[[6.5,'6,5 mlrd (investitsiya 32,5 mlrd)'],[13,'13 mlrd (ikki baravar)']],dep,function(v){dep=v;draw();});
  var c2=ctrl(el);slider(c2,'Iqtisodiyot — savdo o\'zgarishi',-30,10,1,m,function(v){m=v;draw();return (v>0?'+':'')+v+'%';});
  radio(c2,'Mehnat xarajati',[['B','Taxmin B (o\'zgaruvchan)'],['A','Taxmin A (qo\'zg\'almas)']],as,function(v){as=v;draw();});
  var sv=svg(el,660,330,'Mehnat xarajati tejash foiziga qarab avtomatlashtirishdan keyingi zararsizlik savdosi va avtomatlashtirishdan oldingi zararsizlik'),kp=H('div',null,null,el),ins=out(el);
  function calc(si){var L=45,S=200;if(as==='B'){var v0=128,f0=53;return {b0:f0/((S-v0)/S),b1:(f0+dep)/((S-(v0-si*L))/S),cm0:S-v0,f0:f0,cm1:S-v0+si*L,f1:f0+dep,star:dep*(S-v0)/(f0*L)};}
    var v=83,f=98;return {b0:f/((S-v)/S),b1:(f-si*L+dep)/((S-v)/S),cm0:S-v,f0:f,cm1:S-v,f1:f-si*L+dep,star:dep/L};}
  function draw(){
    var r=calc(s/100),P=plane(sv,{w:660,h:330,x0:0,x1:60,y0:100,y1:200,xt:[0,10,20,30,40,50,60],yt:[100,125,150,175,200],xf:function(v){return v+'%';},xl:'Mehnat xarajati tejash foizi s',yl:'Zararsizlik savdosi (mlrd won)'});
    var st=r.star*100;
    if(st<60)E('rect',{x:P.X(0),y:P.Y(200),width:P.X(st)-P.X(0),height:P.Y(100)-P.Y(200),fill:'#fcebea'},sv);
    hline(P,r.b0,C.mu,'6 4');tx(sv,P.X(42),P.Y(r.b0)-6,'Avtomatlashtirishgacha '+fmt(r.b0,1)+'mlrd',{'font-size':12,fill:C.mu,'font-weight':700});
    curve(P,function(x){return calc(x/100).b1;},0,60,C.r,{wd:3.5});
    if(st<=60){vline(P,st,C.k);tx(sv,P.X(st)+6,P.Y(195),'s* = '+fmt(st,1)+'%',{'font-size':13,'font-weight':700});tx(sv,P.X(1),P.Y(103),'Bu oraliq: avtomatlashtirish xavfni oshiradi',{'font-size':11,fill:C.r,'font-weight':700});}
    vline(P,s,C.g,'2 4');dot(P,s,r.b1,C.r,6,fmt(r.b1,1)+'mlrd');
    stamp(sv,660,'Darslik ② ishlab chiqarish taxmini');
    var k=1+m/100,S=200*k,oi0=r.cm0*k-r.f0,oi1=r.cm1*k-r.f1;
    kv(kp,[['Chegaraviy tejash s*',fmt(st,1)+'%','m'],['Avtomatlashtirishdan keyin zararsizlik',fmt(r.b1,1)+'mlrd',r.b1<r.b0?'g':'r'],['Savdo '+fmt(S,0)+'mlrd bo‘lgandagi avtomatlashtirishgacha foyda',fmt(oi0,1)+'mlrd','b'],['Xuddi shu savdo, avtomatlashtirishdan keyingi foyda',fmt(oi1,1)+'mlrd',oi1>=oi0?'g':'r']]);
    ins.innerHTML='<p class="'+(r.b1<r.b0?'g':'r')+'">'+(as==='B'?'Taxmin B (mehnat xarajati = o\'zgaruvchan xarajat)':'Taxmin A (mehnat xarajati = qo\'zg\'almas xarajat)')+'da chegara s* = '+fmt(st,1)+'%. Tejash foizi '+s+'% — '+(s/100>r.star?'Chegaradan katta, shuning uchun zararsizlik nuqtasi pasayadi (xavfsizlik oshadi).':'Chegaradan kichik, shuning uchun oshgan amortizatsiyani qoplay olmaydi va zararsizlik nuqtasi oshadi (xavf oshadi).')+
      ' Savdo '+(m>0?'+':'')+m+'% bo\'lganda avtomatlashtirilgan zavodning foydasi '+fmt(oi1,1)+'mlrd, qilmagan zavod esa '+fmt(oi0,1)+'mlrd. Darslik muhokamasidagi „bumerang“ faqat tejash samarasi amortizatsiyadan kam bo‘lganda paydo bo‘ladi.</p>';
  }
  draw();
};

/* ═════════ 8장 1단계: 장기평균비용 — 매장 크기를 고를 수 있다면 ═════════ */
var PL=[{n:'Olib ketish, kichik',s:0.5,e:1.05,col:'#a35c00'},{n:'Kafe Koi (hozir)',s:1,e:1.0,col:'#c9302c'},{n:'2-qavat kengaytmasi',s:1.5,e:0.94,col:'#9b3fb5'},{n:'Katta do\'kon',s:2,e:0.9,col:'#1e55c8'},{n:'Qahva qovurish katta do\'koni',s:3,e:1.0,col:'#0b7a86'}];
function srac(p,q){var F=300000*Math.pow(p.s,0.85);return F/q+p.e*CAFE.AVC(q/p.s);}
function lrac(q){var m=Infinity,b=0;PL.forEach(function(p,i){var v=srac(p,q);if(v<m){m=v;b=i;}});return {v:m,i:b};}
window.COST.lrac=lrac;window.COST.PL=PL;window.COST.srac=srac;
W.lrac=function(el,o){
  var q=o.q||200,show=o.show==null?true:o.show,c=ctrl(el);
  slider(c,'Kunlik mijozlar (sotilgan piyolalar soni)',40,700,10,q,function(v){q=v;draw();return v+'piyola';});
  var c2=ctrl(el);var lb=btn(c2,'Uzoq muddatli o‘rtacha xarajatni (pastki qobiq) ko‘rish',function(){show=!show;lb.setAttribute('aria-pressed',show?'true':'false');draw();},show);
  var s=svg(el,660,340,'Do\'kon hajmi bo\'yicha qisqa muddatli o\'rtacha xarajat egri chiziqlari va uzoq muddatli o\'rtacha xarajat egri chizig\'i'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:700,y0:2500,y1:6000,xt:[0,100,200,300,400,500,600,700],yt:[2500,3000,3500,4000,4500,5000,5500,6000],xl:'Kunlik sotilgan piyolalar soni (q)',yl:'Bir piyolaning o‘rtacha xarajati (won)'});
    PL.forEach(function(p){curve(P,function(x){return srac(p,x);},Math.max(15,p.s*40),Math.min(700,p.s*330),p.col,{wd:2,dash:'5 4'});});
    if(show)curve(P,function(x){return lrac(x).v;},40,700,C.k,{wd:4,n:200});
    var L=lrac(q),best=PL[L.i];vline(P,q);dot(P,q,L.v,best.col,7,best.n);
    legend(P,PL.map(function(p){return [p.n,p.col,'5 4'];}).concat(show?[['Uzoq muddatli o‘rtacha xarajat LRAC',C.k]]:[]),470,40);
    stamp(s,660,'Tushuntirish uchun model · haqiqiy ma’lumot emas');
    var cur=srac(PL[1],q);
    kv(kp,[['Eng arzon do\'kon hajmi',best.n,'m'],['O\'sha paytdagi bir stakanning o\'rtacha xarajati',won(L.v),'g'],['Hozirgi do‘kon bo‘lsa',won(cur),cur>L.v+1?'r':'g'],['Uzoq muddatda tejash mumkin bo‘lgan ulush',won(cur-L.v),'a']]);
    ins.innerHTML='<p class="m">Mijozlar kuniga '+q+'piyola bo‘lsa '+best.n+'eng arzon. Uzoq muddatda do\'kon hajmini (qo\'zg\'almas xarajat) ham tanlash mumkin, shuning uchun har bir hajmdagi qisqa muddatli egri chiziqlarning eng past qismlarini bog\'lagan «pastki qobiq» uzoq muddatli o\'rtacha xarajatdir. '+
      (q<300?'Chap tomonda qobiq pastga tushgan oraliq — miqyos iqtisodiyoti (katta qilinsa, bir piyola arzonlashadi).':q<480?'Qobiqning tubi atrofida. Bu yerda hajmni yana oshirsangiz ham bir stakan xarajati deyarli kamaymaydi.':'O‘ng tomonda qobiq yana ko‘tarilgan oraliq — miqyosning salbiy samarasi (juda katta bo‘lib boshqarish qiyinlashadi).')+'</p>';
  }
  draw();
};

/* ═════════ 8장 2단계: 매몰비용은 무시, 미래만 — 회수기간과 NPV ═════════ */
W.npv=function(el,o){
  var I=32.5,sv=o.sv||18,yr=o.yr||5,r=o.r==null?10:o.r,sunk=false,c=ctrl(el);
  slider(c,'Yillik mehnat xarajati tejamkorligi (mlrd)',0,30,0.5,sv,function(v){sv=v;draw();return fmt(v,1)+'mlrd';});
  slider(c,'Uskunadan foydalanish yillari',1,10,1,yr,function(v){yr=v;draw();return v+'yil';});
  var c2=ctrl(el);slider(c2,'Diskont stavkasi (kapital xarajati)',0,20,1,r,function(v){r=v;draw();return v+'%';});
  var sb=btn(c2,'O‘tgan yilgi loyiha tadqiqoti xarajati 0,2 mlrd ni ham kiritib ko‘ring',function(){sunk=!sunk;sb.setAttribute('aria-pressed',sunk?'true':'false');draw();},false);
  var s=svg(el,660,340,'Har yilgi tejamning joriy qiymati ustunlari va investitsiya summasi'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var af=0,pv=[];for(var t=1;t<=yr;t++){var f=1/Math.pow(1+r/100,t);af+=f;pv.push(sv*f);}
    var npv=sv*af-I,pb=sv>0?I/sv:Infinity;s.innerHTML='';
    var H0=180,sc=140/Math.max(I*0.5,sv),bw=Math.min(52,440/(yr+1));
    E('line',{x1:40,x2:640,y1:H0,y2:H0,stroke:C.k},s);
    E('rect',{x:60,y:H0,width:bw,height:I*sc*0.5,fill:C.r},s);tx(s,60,H0-6,'Investitsiya −32,5',{'font-size':11,fill:C.r,'font-weight':700});
    if(sunk){E('rect',{x:60+bw+6,y:H0,width:bw*0.6,height:2*sc*0.5,fill:'#c9d1da',stroke:C.mu,'stroke-dasharray':'3 3'},s);tx(s,60+bw+6,H0+30,'Tadqiqot xarajati 0,2 (allaqachon sarflangan)',{'font-size':10,fill:C.mu});}
    pv.forEach(function(v,i){var x=60+(i+1.6)*(bw+8);E('rect',{x:x,y:H0-v*sc,width:bw,height:v*sc,fill:C.g},s);tx(s,x,H0-v*sc-5,fmt(v,1),{'font-size':11,fill:C.g,'font-weight':700});tx(s,x+4,H0+16,(i+1)+'yil',{'font-size':11});});
    tx(s,10,22,'Yashil = har yili tejamkorlikni bugungi qiymatga aylantirilgan qiymat (mlrd won) · Qizil = bugun kiritiladigan investitsiya (yarim masshtab)',{'font-size':11,fill:C.mu});
    stamp(s,660,'Darslik ② oddiy hisob-kitob');
    kv(kp,[['Annuitet joriy qiymat koeffitsiyenti',fmt(af,4),'b'],['Sof joriy qiymat NPV',fmt(npv,2)+'mlrd',npv>=0?'g':'r'],['Qoplash muddati',isFinite(pb)?fmt(pb,2)+'yil':'—','a'],['Hukm',npv>=0?'Investitsiya (NPV > 0)':'Rad etish (NPV < 0)',npv>=0?'g':'r']]);
    ins.innerHTML='<p class="'+(npv>=0?'g':'r')+'">NPV = '+fmt(sv,1)+' × '+fmt(af,4)+' − 32.5 = '+fmt(npv,2)+'mlrd. '+(sunk?'Tadqiqot xarajati 0,2 mlrd ni yoqsangiz ham NPV o‘zgarmaydi. Allaqachon sarflangan va qaytarib bo‘lmaydigan pul (cho‘kkan xarajat) „qilish kerakmi yo‘qmi“ qarorini o‘zgartirmaydi. „0,2 mlrd sarflanganidan keyin qilish kerak“ degan fikr — tuzoq.':'Iqtisodiyotdagi «xarajat»ga faqat kelgusida voz kechiladigan narsalarni kiriting. O\'ngdagi tugma bilan allaqachon sarflangan tadqiqot xarajatini qo\'shib ko\'ring.')+' Soliq, texnik xizmat va qoldiq qiymat chiqarib tashlangan oddiy hisob-kitob.</p>';
  }
  draw();
};


/* ═════════ 표지 써머리 노트의 작은 그래프 (정확한 값으로 그림) ═════════ */
W.notegraph=function(el,o){
  var k=o.k||'all',w=440,h=170,s=svg(el,w,h,'Xulosa eslatma grafigi');
  function pl(c){return plane(s,Object.assign({w:w,h:h,l:40,r:10,t:16,b:24},c));}
  function lab(t,x,y,col){tx(s,x,y,t,{'font-size':11,fill:col,'font-weight':700});}
  var P,qa=CAFE.atcMin();
  if(k==='profit'){s.innerHTML='';var it=[['Savdo',80,C.b],['Daftardagi xarajat',70,C.r],['Buxgalteriya foydasi',10,C.g],['Sarflangan qiymat',11,C.a],['Iqtisodiy foyda',-1,C.r]];
    it.forEach(function(x,i){var y=8+i*31,bw=Math.abs(x[1])*3.4;E('rect',{x:120,y:y,width:Math.max(3,bw),height:22,rx:3,fill:x[2]},s);tx(s,6,y+16,x[0],{'font-size':12});tx(s,126+Math.max(3,bw),y+16,(x[1]>0?'':'−')+Math.abs(x[1])+'ming',{'font-size':12,'font-weight':700,fill:x[2]});});return;}
  if(k==='tc'){P=pl({x0:0,x1:260,y0:0,y1:1000000,xl:'',yl:''});curve(P,function(){return CAFE.FC;},0,260,C.fc,{dash:'6 4',wd:2.5});curve(P,CAFE.VC,0,250,C.vc,{wd:2.5});curve(P,CAFE.TC,0,240,C.tc,{wd:3});
    lab('TC',P.X(236),P.Y(CAFE.TC(236))-4,C.tc);lab('VC',P.X(246),P.Y(CAFE.VC(246))+14,C.vc);lab('FC',P.X(240),P.Y(CAFE.FC)-6,C.fc);lab('Piyolalar soni q →',P.X(196),h-6,C.mu);return;}
  if(k==='curves'||k==='all'){P=pl({x0:0,x1:260,y0:0,y1:7000});curve(P,CAFE.AFC,45,260,C.afc,{dash:'5 4',wd:2});curve(P,CAFE.AVC,0,260,C.avc,{wd:2.5});curve(P,CAFE.ATC,45,260,C.atc,{wd:3});curve(P,CAFE.MC,0,232,C.mc,{wd:3});
    dot(P,100,1500,C.avc,4);dot(P,qa,CAFE.ATC(qa),C.atc,4);lab('MC',P.X(226),P.Y(6600),C.mc);lab('ATC',P.X(245),P.Y(3900)-6,C.atc);lab('AVC',P.X(240),P.Y(2600)-8,C.avc);lab('AFC',P.X(232),P.Y(1250)+14,C.afc);
    if(k==='all')lab('MC ikkala tubidan o\'tadi',P.X(60),P.Y(6400),C.mu);return;}
  if(k==='cvp'){P=pl({x0:0,x1:260,y0:0,y1:1040000});curve(P,function(x){return 4000*x;},0,260,C.b,{wd:2.5});curve(P,function(x){return 300000+1500*x;},0,260,C.r,{wd:2.5});curve(P,function(){return 300000;},0,260,C.fc,{dash:'5 4',wd:1.5});
    vline(P,120,C.k);dot(P,120,480000,C.k,5,'Zararsizlik 120 stakan',-74,-8);lab('Savdo chizig\'i',P.X(200),P.Y(800000)-8,C.b);lab('Umumiy xarajat chizig‘i',P.X(200),P.Y(600000)+16,C.r);return;}
  if(k==='ind'){s.innerHTML='';IND.forEach(function(d,i){var sp=K.split(d,'A'),r=K.cvp(d.S,sp.v,sp.f),y=6+i*26,bw=r.mos*700;E('rect',{x:120,y:y,width:bw,height:18,rx:3,fill:d.col},s);tx(s,114,y+14,d.n.replace('(karantin turi)',''),{'font-size':12,'text-anchor':'end'});tx(s,124+bw,y+14,U.fmt(r.mos*100,1)+'%',{'font-size':12,'font-weight':700,fill:d.col});});tx(s,120,h-4,'Xavfsizlik chegarasi foizi (taxmin A)',{'font-size':11,fill:C.mu});return;}
  if(k==='dol'){P=pl({x0:-20,x1:20,y0:-130,y1:130});hline(P,0,C.rule,'0');vline(P,0,C.rule,'0');curve(P,function(x){return 6.16*x;},-20,20,C.r,{wd:3,n:2});curve(P,function(x){return 3.79*x;},-20,20,C.a,{wd:2.5,dash:'6 4',n:2});curve(P,function(x){return x;},-20,20,C.mu,{wd:1.5,dash:'1 4',n:2});
    lab('Taxmin A 6,16 baravar',P.X(-19),P.Y(-118),C.r);lab('Taxmin B 3,79 baravar',P.X(4),P.Y(60)+16,C.a);lab('Savdo o\'zgarishi →',P.X(10),h-6,C.mu);return;}
  if(k==='sstar'){P=pl({x0:0,x1:60,y0:110,y1:175});var f=function(x){return 59.5/((72+0.45*x)/200);};hline(P,147.2,C.mu,'5 4');curve(P,f,0,60,C.r,{wd:3});vline(P,19.6,C.k);lab('s* = 19.6%',P.X(21),P.Y(171),C.k);lab('Avtomatlashtirishgacha 14,72 mlrd',P.X(36),P.Y(147.2)-5,C.mu);lab('Tejamkorlik foizi →',P.X(46),h-6,C.mu);return;}
  if(k==='lrac'){P=pl({x0:0,x1:700,y0:2900,y1:5500});K.PL.forEach(function(p){curve(P,function(x){return K.srac(p,x);},Math.max(15,p.s*40),Math.min(700,p.s*330),p.col,{wd:1.5,dash:'4 3'});});curve(P,function(x){return K.lrac(x).v;},40,700,C.k,{wd:3.5,n:160});lab('LRAC = pastki qobiq',P.X(380),P.Y(3700),C.k);return;}
  if(k==='practice'){P=pl({x0:0,x1:260,y0:-320000,y1:150000});hline(P,0,C.k,'0');hline(P,-300000,C.r,'4 4');curve(P,function(q){return 4000*q-CAFE.TC(q);},0,260,C.b,{wd:3});dot(P,200,100000,C.k,5,'P = MC: 200 stakan',-90,-8);lab('Yopilsa −300 ming',P.X(150),P.Y(-300000)-6,C.r);return;}
};

/* 조장 대결 판정: content의 calc.expr를 계산해 두 조장의 답과 비교 */
DUELS.expr=function(){var c=(window.PAGE&&PAGE.duel&&PAGE.duel.calc)||{};var v;try{v=Function('"use strict";return ('+c.expr+');')();}catch(e){v=NaN;}
  function same(a,b){return typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-9:String(a)===String(b);}
  return {fly:same(v,c.fly),robo:same(v,c.robo),report:String(c.fmt||'Hisoblash natijasi: {v}').replace(/\{v\}/g,'<b>'+v+'</b>')};};
})();

