/* 위젯 모음 1: 공용 도우미 + 카페 코이 비용 모형 + 6대 업종 자료 + 1~3장 (기회비용 · 손익 흐름 · 총비용 · 고저점법 · 평균비용 · 한계비용)
   외부 라이브러리 없음, 브라우저 저장소 사용 안 함. 모든 숫자는 설명용 예시값(카페 코이) 또는 교안 숫자(6대 업종). */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var wr=document.createElement('div');wr.className='svgwrap';el.appendChild(wr);var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'설명 그림'});s.style.maxWidth=w+'px';s.style.display='block';s.style.margin='0 auto';wr.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){if(label)H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){var g=H('span','group',null,par);H('span','glabel',label,g);var r=H('input',null,null,g);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',g);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;r.__u=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#c9d1da',acc:'#9a5f1c',soft:'#eef2f6',fc:'#1e55c8',vc:'#13733a',tc:'#16212b',mc:'#c9302c',atc:'#9b3fb5',avc:'#13733a',afc:'#a35c00'};
function fmt(n,d){if(!isFinite(n))return '—';d=d==null?0:d;var s=Math.abs(n).toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return (n<0?'−':'')+s.join('.');}
function won(n){return fmt(Math.round(n))+'원';}
function man(n,d){return fmt(n/10000,d==null?1:d).replace(/\.0$/,'')+'만 원';}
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
  {k:'mfg',n:'제조업',S:200,cogs:145,sga:36,L:45,v:83,f:98,dep:6.5,col:'#1e55c8',note:'공장 노무비·설비 감가상각이 매출원가 안의 고정비'},
  {k:'svc',n:'서비스업(방역형)',S:120,cogs:18,sga:82.2,L:62,v:18,f:82.2,dep:4.5,col:'#9b3fb5',note:'현장 기술직 급여가 판관비의 75%'},
  {k:'ret',n:'유통업',S:350,cogs:309.7,sga:26.3,L:12,v:309.7,f:26.3,dep:1.8,col:'#13733a',note:'상품을 사서 되팔아 매출원가가 88.5%'},
  {k:'fnb',n:'요식업',S:40,cogs:15.2,sga:19.4,L:15,v:15.2,f:19.4,dep:1.2,col:'#c9302c',note:'임차료와 홀·주방 급여가 판관비의 75%'},
  {k:'bak',n:'베이커리',S:80,cogs:34,sga:34.4,L:28,v:34,f:34.4,dep:2.5,col:'#a35c00',note:'밀가루·버터 재료비와 제빵사 급여가 함께 큼'},
  {k:'it',n:'IT서비스',S:160,cogs:12.8,sga:114.4,L:85,v:12.8,f:114.4,dep:10,col:'#0b7a86',note:'만드는 비용이 거의 없고 개발자 급여가 대부분'}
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
  var s=svg(el,640,300,'카페 코이 하루 장부: 매출, 명시적 비용, 회계적 이윤, 암묵적 비용, 경제적 이윤 막대'),kp=H('div',null,null,el),ins=out(el);
  slider(c,'사장이 포기한 월급(만 원/월)',0,600,10,wage,function(v){wage=v;draw();return fmt(v)+'만 원';});
  slider(c,'투자금 1억 2천만 원의 이자율(%/년)',0,8,0.5,rate,function(v){rate=v;draw();return fmt(v,1)+'%';});
  function draw(){
    var rev=200*CAFE.P,exp=CAFE.TC(200),acc=rev-exp,impW=wage*10000/30,impI=inv*10000*rate/100/365,imp=impW+impI,eco=acc-imp;
    s.innerHTML='';var items=[['매출 (200잔 × 4,000원)',rev,C.b],['명시적 비용 (장부에 적힌 돈)',exp,C.r],['회계적 이윤 = 매출 − 명시적 비용',acc,C.g],['암묵적 비용 (포기한 월급·이자)',imp,C.a],['경제적 이윤 = 회계적 이윤 − 암묵적 비용',eco,eco>=0?C.g:C.r]];
    var mx=rev,x0=330,wd=280;
    items.forEach(function(it,i){var y=28+i*52,w=Math.abs(it[1])/mx*wd;E('rect',{x:x0,y:y,width:Math.max(2,w),height:30,rx:4,fill:it[2],opacity:i===4||i===2?1:.85},s);tx(s,6,y+20,it[0],{'font-size':13,'font-weight':i===4?700:400});tx(s,x0+w+6>590?x0+w-110:x0+w+6,y+20,man(it[1]),{'font-size':13,'font-weight':700,fill:x0+w+6>590?'#fff':it[2]});});
    stamp(s,640,'예시값');
    kv(kp,[['회계적 이윤 (하루)',man(acc),'g'],['암묵적 비용 (하루)',man(imp),'a'],['경제적 이윤 (하루)',man(eco),eco>=0?'g':'r'],['포기한 월급 하루치',man(impW),'m']]);
    ins.innerHTML=eco>=0?'<p class="g">장부도 흑자, 경제학 눈으로도 흑자예요. 사장님이 회사에 다니는 것보다 카페가 하루 '+man(eco)+' 더 남겨요.</p>':
      '<p class="r">장부는 하루 '+man(acc)+' 흑자인데, 사장님이 포기한 월급과 이자('+man(imp)+')를 빼면 하루 '+man(-eco)+' 손해예요. 경제학에서는 이것도 「비용」이라서 경제적 이윤은 마이너스예요.</p>';
  }
  draw();
};

/* ═════════ 1장 2단계: 손익계산서 다섯 단계 (폭포 그림) + 경제학 눈으로 색칠 ═════════ */
W.isflow=function(el,o){
  var c=ctrl(el),cur=o.k||'cafe',eye=!!o.eye;
  var opts=[['cafe','카페 코이(하루, 만 원)']].concat(IND.map(function(d){return [d.k,d.n];}));
  radio(c,'업종',opts,cur,function(k){cur=k;draw();});
  var c2=ctrl(el);var eb=btn(c2,'경제학 눈으로 색칠하기 (고정비 · 변동비)',function(){eye=!eye;eb.setAttribute('aria-pressed',eye?'true':'false');draw();},eye);
  var s=svg(el,660,330,'손익계산서 폭포 그림: 매출에서 매출원가와 판관비를 빼 영업이익까지'),ins=out(el);
  function data(){if(cur==='cafe')return {n:'카페 코이',S:80,cogs:30,sga:40,cv:30,cf:0,sv:10,sf:30,u:'만 원'};
    var d=indBy(cur);var cv=d.k==='mfg'?65:d.cogs,cf=d.cogs-cv,sv=d.k==='mfg'?18:0,sf=d.sga-sv;return {n:d.n,S:d.S,cogs:d.cogs,sga:d.sga,cv:cv,cf:cf,sv:sv,sf:sf,u:'억 원'};}
  function draw(){
    var d=data(),gp=d.S-d.cogs,oi=gp-d.sga;s.innerHTML='';
    var bars=[['매출액',0,d.S,C.b,'총 판매수량 × 판매단가'],['− 매출원가',gp,d.S,null,'만드는(사 오는) 데 직접 든 돈'],['= 매출총이익',0,gp,C.k,'매출 − 매출원가'],['− 판매비와관리비',oi,gp,null,'급여·임차료·광고 등 운영비'],['= 영업이익',0,oi,C.g,'매출총이익 − 판관비']];
    var X0=70,BW=92,GAP=26,H0=270,top=62,sc=(H0-top)/d.S;
    E('line',{x1:40,x2:640,y1:H0,y2:H0,stroke:C.k},s);
    bars.forEach(function(b,i){var x=X0+i*(BW+GAP),y1=H0-b[2]*sc,y0=H0-b[1]*sc;
      if(b[3]){E('rect',{x:x,y:y1,width:BW,height:Math.max(1,y0-y1),rx:3,fill:b[3]},s);}
      else{var isC=i===1,vv=isC?d.cv:d.sv,ff=isC?d.cf:d.sf;var hv=vv*sc,hf=ff*sc;
        if(eye){E('rect',{x:x,y:y1,width:BW,height:hf,fill:C.fc,opacity:.85},s);E('rect',{x:x,y:y1+hf,width:BW,height:hv,fill:C.vc,opacity:.85},s);
          if(hf>16)tx(s,x+4,y1+14,'고정 '+fmt(ff,1),{'font-size':11,fill:'#fff','font-weight':700});if(hv>16)tx(s,x+4,y1+hf+14,'변동 '+fmt(vv,1),{'font-size':11,fill:'#fff','font-weight':700});}
        else E('rect',{x:x,y:y1,width:BW,height:Math.max(1,y0-y1),rx:3,fill:C.r,opacity:.8},s);}
      tx(s,x+BW/2,H0+18,b[0],{'font-size':12,'text-anchor':'middle','font-weight':700});
      var val=i===1?d.cogs:i===3?d.sga:b[2];tx(s,x+BW/2,y1-6,fmt(val,1)+' ('+fmt(val/d.S*100,1)+'%)',{'font-size':12,'text-anchor':'middle',fill:C.k});
      if(i<4)E('line',{x1:x+BW,x2:x+BW+GAP,y1:H0-(i===0?d.S:i===1?gp:i===2?gp:oi)*sc,y2:H0-(i===0?d.S:i===1?gp:i===2?gp:oi)*sc,stroke:C.mu,'stroke-dasharray':'3 3'},s);});
    tx(s,10,22,d.n+' · 단위 '+d.u+' · 괄호는 매출 대비 %',{'font-size':12,fill:C.mu});
    if(eye){E('rect',{x:420,y:296,width:14,height:14,fill:C.fc},s);tx(s,440,308,'고정비',{'font-size':12,fill:C.fc,'font-weight':700});E('rect',{x:500,y:296,width:14,height:14,fill:C.vc},s);tx(s,520,308,'변동비 (가정 A)',{'font-size':12,fill:C.vc,'font-weight':700});}
    stamp(s,660,cur==='cafe'?'예시값':'교안 예시 수치');
    var fv=d.cf+d.sf,vv=d.cv+d.sv;
    ins.innerHTML='<p class="'+(eye?'m':'b')+'">'+(eye?d.n+'의 비용 '+fmt(fv+vv,1)+' 중 고정비가 '+fmt(fv,1)+'('+fmt(fv/(fv+vv)*100,0)+'%)예요. 회계는 비용을 「어디에 썼나(원가·판관비)」로 나누고, 경제학·관리회계는 「팔수록 늘어나나(변동·고정)」로 다시 나눠요. 같은 숫자, 다른 칼질이에요.':
      d.n+'의 매출총이익률은 '+fmt(gp/d.S*100,1)+'%, 영업이익률은 '+fmt(oi/d.S*100,1)+'%예요. 위의 「경제학 눈으로 색칠하기」 단추로 같은 비용을 고정비와 변동비로 다시 칠해 보세요.')+'</p>';
  }
  draw();
};

/* ═════════ 2장 1단계: 총비용 = 고정비 + 변동비 ═════════ */
W.tc=function(el,o){
  var q=o.q||120,c=ctrl(el);
  var s=svg(el,660,340,'카페 코이 총비용·고정비·변동비 곡선'),kp=H('div',null,null,el),ins=out(el);
  slider(c,'하루 판매 잔 수 q',0,260,1,q,function(v){q=v;draw();return v+'잔';});
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:1100000,xt:[0,50,100,150,200,250],yt:[0,200000,400000,600000,800000,1000000],yf:function(v){return fmt(v/10000)+'만';},xl:'하루 판매 잔 수 (q)',yl:'하루 비용 (원)'});
    curve(P,function(){return CAFE.FC;},0,260,C.fc,{dash:'8 5'});curve(P,CAFE.VC,0,260,C.vc);curve(P,CAFE.TC,0,260,C.tc,{wd:3.5});
    vline(P,q);dot(P,q,CAFE.TC(q),C.tc,6,'총비용');dot(P,q,CAFE.VC(q),C.vc,5,'변동비',8,16);dot(P,q,CAFE.FC,C.fc,5);
    E('line',{x1:P.X(q)+14,x2:P.X(q)+14,y1:P.Y(CAFE.VC(q)),y2:P.Y(CAFE.TC(q)),stroke:C.fc,'stroke-width':3},s);
    legend(P,[['총비용 TC = FC + VC',C.tc],['변동비 VC',C.vc],['고정비 FC (30만 원, 0잔이어도)',C.fc,'8 5']],80,40);
    stamp(s,660,'설명용 모형 · 실제 데이터 아님');
    kv(kp,[['고정비 FC',won(CAFE.FC),'b'],['변동비 VC',won(CAFE.VC(q)),'g'],['총비용 TC',won(CAFE.TC(q)),'m'],['FC가 총비용에서 차지',pct(CAFE.FC/CAFE.TC(q),0),'a']]);
    ins.innerHTML='<p class="g">'+(q===0?'한 잔도 안 팔아도 고정비 30만 원은 나가요. 총비용 곡선이 0이 아니라 30만에서 출발하는 이유예요.':
      q+'잔을 팔면 변동비 '+won(CAFE.VC(q))+' + 고정비 300,000원 = 총비용 '+won(CAFE.TC(q))+'. 파란 세로 막대(고정비 몫)는 잔 수를 바꿔도 길이가 같아요.')+'</p>';
  }
  draw();
};
/* 조별발표용: 잔 수별 비용 쌓은 막대 */
W.costbar=function(el,o){
  var qs=[50,100,150,200,250],sel=3,s=svg(el,640,300,'잔 수별 고정비와 변동비를 쌓은 막대그래프'),ins=out(el);
  function draw(){s.innerHTML='';var mx=1000000,H0=250,sc=200/mx;E('line',{x1:50,x2:620,y1:H0,y2:H0,stroke:C.k},s);
    qs.forEach(function(q,i){var x=80+i*106,hf=CAFE.FC*sc,hv=CAFE.VC(q)*sc;
      var g=E('g',{tabindex:0,role:'button','aria-label':q+'잔 막대: 고정비 30만 원, 변동비 '+man(CAFE.VC(q))},s);g.style.cursor='pointer';
      E('rect',{x:x,y:H0-hf,width:64,height:hf,fill:C.fc,opacity:i===sel?1:.55},g);E('rect',{x:x,y:H0-hf-hv,width:64,height:hv,fill:C.vc,opacity:i===sel?1:.55},g);
      tx(g,x+32,H0+18,q+'잔',{'text-anchor':'middle','font-size':12,'font-weight':700});tx(g,x+32,H0-hf-hv-6,man(CAFE.TC(q),0),{'text-anchor':'middle','font-size':11});
      g.addEventListener('click',function(){sel=i;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sel=i;draw();}});});
    E('rect',{x:60,y:12,width:14,height:14,fill:C.fc},s);tx(s,80,24,'고정비',{'font-size':12,fill:C.fc,'font-weight':700});E('rect',{x:140,y:12,width:14,height:14,fill:C.vc},s);tx(s,160,24,'변동비',{'font-size':12,fill:C.vc,'font-weight':700});
    stamp(s,640,'예시값');var q=qs[sel];
    ins.innerHTML='<p class="b">'+q+'잔: 고정비 '+man(CAFE.FC,0)+'(아래 파랑, 늘 같은 높이) + 변동비 '+man(CAFE.VC(q))+'(위 초록) = '+man(CAFE.TC(q))+'. 한 잔당으로 나누면 '+won(CAFE.ATC(q))+'예요. 막대를 눌러 보세요.</p>';}
  draw();
};

/* ═════════ 2장 2단계: 혼합원가 쪼개기 — 고저점법 vs 모든 점(회귀) ═════════ */
W.highlow=function(el,o){
  var SETS={pdf:{n:'교안 공장 전력비 6개월',x:[100,140,120,160,180,130],y:[520,640,580,700,760,610],xl:'가동 시간',yl:'전력비',u:'',x0:80,x1:200,y0:400,y1:820},
            cafe:{n:'카페 코이 전기요금 8주 (예시값)',x:[900,1100,1250,1400,1000,1500,1300,1150],y:[13.6,14.4,15.9,16.3,14.2,18.9,16.0,15.0],xl:'주간 판매 잔 수',yl:'전기요금(만 원)',u:'만 원',x0:800,x1:1600,y0:10,y1:21}};
  var cur=o.set||'pdf',pick=[],c=ctrl(el);
  radio(c,'자료',[['pdf','교안 전력비'],['cafe','카페 전기요금 (잡음 있음)']],cur,function(k){cur=k;pick=[];draw();});
  var c2=ctrl(el);btn(c2,'고르기 지우기',function(){pick=[];draw();});
  var s=svg(el,660,340,'혼합원가 산점도와 고저점 직선, 회귀 직선'),kp=H('div',null,null,el),ins=out(el);
  function fit(xs,ys){var n=xs.length,mx=0,my=0;for(var i=0;i<n;i++){mx+=xs[i];my+=ys[i];}mx/=n;my/=n;var sxy=0,sxx=0;for(i=0;i<n;i++){sxy+=(xs[i]-mx)*(ys[i]-my);sxx+=(xs[i]-mx)*(xs[i]-mx);}var b=sxy/sxx;return {b:b,a:my-b*mx};}
  function draw(){
    var d=SETS[cur],n=d.x.length,hi=0,lo=0;for(var i=1;i<n;i++){if(d.x[i]>d.x[hi])hi=i;if(d.x[i]<d.x[lo])lo=i;}
    var hb=(d.y[hi]-d.y[lo])/(d.x[hi]-d.x[lo]),ha=d.y[lo]-hb*d.x[lo],rg=fit(d.x,d.y);
    var P=plane(s,{w:660,h:340,x0:d.x0,x1:d.x1,y0:d.y0,y1:d.y1,xt:cur==='pdf'?[80,100,120,140,160,180,200]:[800,1000,1200,1400,1600],yt:cur==='pdf'?[400,500,600,700,800]:[10,12,14,16,18,20],xl:d.xl,yl:d.yl});
    curve(P,function(x){return rg.a+rg.b*x;},d.x0,d.x1,C.m,{wd:2.5,dash:'2 0'});curve(P,function(x){return ha+hb*x;},d.x0,d.x1,C.a,{wd:2.5,dash:'8 5'});
    var pk=null;if(pick.length===2){var i0=pick[0],i1=pick[1];pk={b:(d.y[i1]-d.y[i0])/(d.x[i1]-d.x[i0])};pk.a=d.y[i0]-pk.b*d.x[i0];curve(P,function(x){return pk.a+pk.b*x;},d.x0,d.x1,C.b,{wd:2});}
    d.x.forEach(function(x,i){var on=pick.indexOf(i)>=0,ext=i===hi||i===lo;var g=E('g',{tabindex:0,role:'button','aria-label':'점 '+(i+1)+': '+d.xl+' '+x+', '+d.yl+' '+d.y[i]},s);g.style.cursor='pointer';
      E('circle',{cx:P.X(x),cy:P.Y(d.y[i]),r:on?9:7,fill:on?C.b:ext?C.a:'#fff',stroke:C.k,'stroke-width':2},g);
      function f(){var j=pick.indexOf(i);if(j>=0)pick.splice(j,1);else{if(pick.length===2)pick.shift();pick.push(i);}draw();}
      g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
    legend(P,[['고저점법 (가장 많이·적게 쓴 두 점)',C.a,'8 5'],['모든 점을 쓴 회귀 직선',C.m],['내가 고른 두 점',C.b]],80,40);
    stamp(s,660,cur==='pdf'?'교안 예시 수치':'예시값');
    kv(kp,[['고저점법: 단위당 변동비',fmt(hb,cur==='pdf'?1:4),'a'],['고저점법: 고정비',fmt(ha,1),'a'],['회귀: 단위당 변동비',fmt(rg.b,cur==='pdf'?1:4),'m'],['회귀: 고정비',fmt(rg.a,1),'m']]);
    var same=Math.abs(hb-rg.b)<1e-6;
    ins.innerHTML='<p class="'+(same?'g':'r')+'">'+(same?'교안 자료는 여섯 점이 한 직선(전력비 = 220 + 3 × 시간) 위에 정확히 있어서, 어느 두 점을 골라도 답이 같아요. 그래서 고저점법과 회귀가 같은 답을 내요.':
      '잡음이 있는 자료에서는 가장 많이 판 주(1,500잔)의 요금이 유난히 높아서, 고저점법은 단위당 변동비를 '+fmt(hb,4)+'로, 회귀는 '+fmt(rg.b,4)+'로 잡아요. 두 점만 쓰면 튀는 점 하나가 답을 흔들어요.')+
      (pk?' 내가 고른 두 점으로는 단위당 변동비 '+fmt(pk.b,cur==='pdf'?1:4)+', 고정비 '+fmt(pk.a,1)+'.':' 점 두 개를 눌러 직접 직선을 그어 보세요.')+'</p>';
  }
  draw();
};

/* ═════════ 3장 1단계: 평균고정비 · 평균변동비 · 평균총비용 ═════════ */
W.avg=function(el,o){
  var q=o.q||100,c=ctrl(el),only=false;
  slider(c,'하루 판매 잔 수 q',20,260,1,q,function(v){q=v;draw();return v+'잔';});
  var c2=ctrl(el);var ob=btn(c2,'평균고정비(AFC)만 보기',function(){only=!only;ob.setAttribute('aria-pressed',only?'true':'false');draw();},false);
  var s=svg(el,660,340,'평균고정비, 평균변동비, 평균총비용 곡선'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'하루 판매 잔 수 (q)',yl:'한 잔당 비용 (원)'});
    curve(P,CAFE.AFC,20,260,C.afc,{dash:'8 5'});if(!only){curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3.5});}
    vline(P,q);dot(P,q,CAFE.AFC(q),C.afc,5,'AFC',8,14);if(!only){dot(P,q,CAFE.AVC(q),C.avc,5,'AVC',8,14);dot(P,q,CAFE.ATC(q),C.atc,6,'ATC');}
    legend(P,only?[['평균고정비 AFC = FC ÷ q',C.afc,'8 5']]:[['평균총비용 ATC = TC ÷ q',C.atc],['평균변동비 AVC = VC ÷ q',C.avc],['평균고정비 AFC = FC ÷ q',C.afc,'8 5']],380,40);
    stamp(s,660,'설명용 모형 · 실제 데이터 아님');
    kv(kp,[['AFC (한 잔당 고정비)',won(CAFE.AFC(q)),'a'],['AVC (한 잔당 변동비)',won(CAFE.AVC(q)),'g'],['ATC = AFC + AVC',won(CAFE.ATC(q)),'m'],['ATC와 AVC의 간격',won(CAFE.ATC(q)-CAFE.AVC(q)),'b']]);
    ins.innerHTML='<p class="m">'+q+'잔이면 고정비 30만 원을 '+q+'잔이 나눠 내서 한 잔당 '+won(CAFE.AFC(q))+'. 잔 수를 늘릴수록 AFC는 계속 줄어요(나누는 사람이 많아지는 회비). '+
      (q<100?'AVC는 아직 내려가는 중이에요(원두 묶음 할인·손이 익음).':q<=110?'AVC가 가장 낮은 곳(100잔, 1,500원) 근처예요.':'AVC가 다시 올라가요(바쁜 시간 알바 추가·대기 줄).')+' ATC와 AVC 사이 간격이 바로 AFC예요.</p>';
  }
  draw();
};

/* ═════════ 3장 2단계: 한계비용 — 한 잔 더 만들 때 늘어나는 비용 ═════════ */
W.mc=function(el,o){
  var q=o.q||150,c=ctrl(el),r;
  r=slider(c,'하루 판매 잔 수 q',20,260,1,q,function(v){q=v;draw();return v+'잔';});
  var c2=ctrl(el);btn(c2,'한 잔 더 (+1)',function(){r.value=Math.min(260,+r.value+1);r.__u();});btn(c2,'열 잔 더 (+10)',function(){r.value=Math.min(260,+r.value+10);r.__u();});btn(c2,'처음으로',function(){r.value=o.q||150;r.__u();});
  var s=svg(el,660,340,'한계비용, 평균변동비, 평균총비용 곡선과 만나는 점'),kp=H('div',null,null,el),ins=out(el);
  var qa=CAFE.atcMin();
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'하루 판매 잔 수 (q)',yl:'한 잔당 비용 (원)'});
    curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3});curve(P,CAFE.MC,0,260,C.mc,{wd:3.5});
    dot(P,100,CAFE.AVC(100),C.avc,7,'AVC 바닥 = MC (100잔)',10,24);dot(P,qa,CAFE.ATC(qa),C.atc,7,'ATC 바닥 = MC ('+fmt(qa,0)+'잔)',-60,26);
    vline(P,q);dot(P,q,CAFE.MC(q),C.mc,6,'MC');
    legend(P,[['한계비용 MC = ΔTC ÷ Δq',C.mc],['평균총비용 ATC',C.atc],['평균변동비 AVC',C.avc]],410,40);
    stamp(s,660,'설명용 모형 · 실제 데이터 아님');
    var m=CAFE.TC(q+1)-CAFE.TC(q),a=CAFE.ATC(q),up=CAFE.ATC(q+1)>a;
    kv(kp,[['MC (이 잔 수에서)',won(CAFE.MC(q)),'r'],['q → q+1 실제 비용 증가',won(m),'r'],['ATC (지금 평균)',won(a),'m'],['한 잔 더 팔면 ATC는',up?'올라가요':'내려가요',up?'r':'g']]);
    ins.innerHTML='<p class="'+(up?'r':'g')+'">'+q+'번째에서 '+(q+1)+'번째 잔으로 갈 때 총비용이 '+won(m)+' 늘어요(한계비용). 지금 평균은 '+won(a)+'. '+
      (up?'새 잔이 평균보다 비싸서 평균이 끌려 올라가요. 시험 평균 80점인데 새 시험이 90점이면 평균이 오르는 것과 같아요.':'새 잔이 평균보다 싸서 평균이 끌려 내려가요. 평균 80점에 새 시험 60점이면 평균이 내려가는 것과 같아요.')+'</p>';
  }
  draw();
};
})();
