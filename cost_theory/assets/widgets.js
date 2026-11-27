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

/* 위젯 모음 2: 4~6장 (공헌이익 손익계산서 · CVP 도표 · 조업중단점 · 6대 업종 비용 구조 · 업종별 손익분기 · 영업레버리지 · 노무비 분류 가정) */
(function(){
'use strict';
var U=window.WU,C=window.WC,CAFE=window.CAFE,IND=window.IND,K=window.COST;
var E=U.E,H=U.H,svg=U.svg,ctrl=U.ctrl,btn=U.btn,radio=U.radio,slider=U.slider,out=U.out,tx=U.tx,fmt=U.fmt,won=U.won,man=U.man,pct=U.pct,stamp=U.stamp,plane=U.plane,curve=U.curve,dot=U.dot,vline=U.vline,hline=U.hline,legend=U.legend,kv=U.kv;

/* ═════════ 4장 1단계: 같은 영업이익, 두 가지 손익계산서 (기능별 vs 행태별) ═════════ */
W.cmfmt=function(el,o){
  var k=0,c=ctrl(el);
  slider(c,'매출 변화',-30,30,5,k,function(v){k=v;draw();return (v>0?'+':'')+v+'%';});
  var box=H('div','twobox',null,el),ins=out(el);
  function rows(list){return '<table class="tb is"><tbody>'+list.map(function(r){return '<tr class="'+(r[2]||'')+'"><td>'+r[0]+'</td><td style="text-align:right">'+fmt(r[1],1)+'</td></tr>';}).join('')+'</tbody></table>';}
  function draw(){
    var m=1+k/100,S=200*m,cv=65*m,cf=80,sv=18*m,sf=18,cogs=cv+cf,sga=sv+sf,gp=S-cogs,oi=gp-sga,v=cv+sv,f=cf+sf,cm=S-v;
    box.innerHTML='<div class="panel"><div class="ptitle">전통 손익계산서 — 기능별 (밖에 보고하는 회계)</div>'+rows([['매출',S],['− 매출원가',cogs],['= 매출총이익',gp,'sub'],['− 판매비와관리비',sga],['= 영업이익',oi,'tot']])+'<p class="note">매출원가 안에 원재료(변동)와 공장 감가상각·노무비(고정)가 섞여 있어, 매출이 변할 때 원가가 얼마나 변할지 이 표만으로는 알 수 없어요.</p></div>'+
      '<div class="panel"><div class="ptitle">공헌이익 손익계산서 — 행태별 (안에서 결정하는 회계)</div>'+rows([['매출',S],['− 변동비',v],['= 공헌이익 ('+fmt(cm/S*100,1)+'%)',cm,'sub'],['− 고정비',f],['= 영업이익',oi,'tot']])+'<p class="note">변동비는 매출과 같은 비율로, 고정비는 그대로. 그래서 영업이익 = 공헌이익률 × 매출 − 고정비로 바로 계산돼요.</p></div>';
    ins.innerHTML='<p class="'+(oi>=0?'g':'r')+'">제조업(교안 강의용 가정, 억 원) · 매출 '+(k>0?'+':'')+k+'% → 영업이익 '+fmt(oi,1)+'억 ('+(k?((oi-19)/19*100>0?'+':'')+fmt((oi-19)/19*100,1)+'%':'변화 없음')+'). 두 표의 영업이익은 언제나 같아요. 공헌이익 1원당 0.585원은 경제학의 「가격 − 평균변동비」를 매출 1원 기준으로 바꾼 것이에요.</p>';
  }
  draw();
};

/* ═════════ 4장 2단계: CVP 도표 — 손익분기점과 안전한계 ═════════ */
W.cvp=function(el,o){
  if(o.mode==='mfg')return mfgCvp(el,o);
  var P0=o.P||4000,v=o.v||1500,F=o.F||300000,q=o.q||200,econ=false,c=ctrl(el);
  slider(c,'한 잔 가격 P',2500,6000,100,P0,function(x){P0=x;draw();return won(x);});
  slider(c,'한 잔 변동비 v',1000,2500,50,v,function(x){v=x;draw();return won(x);});
  var c2=ctrl(el);
  slider(c2,'하루 고정비 F',150000,450000,10000,F,function(x){F=x;draw();return man(x,0);});
  slider(c2,'지금 하루 판매 q',0,260,5,q,function(x){q=x;draw();return x+'잔';});
  var c3=ctrl(el);var eb=btn(c3,'경제학 비용 곡선 겹쳐 보기',function(){econ=!econ;eb.setAttribute('aria-pressed',econ?'true':'false');draw();},false);
  var s=svg(el,660,340,'카페 코이 CVP 도표: 매출선과 총비용선, 손익분기점'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var cm=P0-v,bep=cm>0?F/cm:Infinity,P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:1300000,xt:[0,50,100,150,200,250],yt:[0,400000,800000,1200000],yf:function(x){return fmt(x/10000)+'만';},xl:'하루 판매 잔 수 (q)',yl:'하루 금액 (원)'});
    if(isFinite(bep)&&bep<260){var pts=[[bep,P0*bep],[260,P0*260],[260,F+v*260]];E('polygon',{points:pts.map(function(p){return P.X(p[0])+','+P.Y(Math.min(1300000,p[1]));}).join(' '),fill:'#e7f5ec'},s);
      E('polygon',{points:[[0,0],[bep,P0*bep],[0,F]].map(function(p){return P.X(p[0])+','+P.Y(p[1]);}).join(' '),fill:'#fcebea'},s);}
    curve(P,function(x){return F;},0,260,C.fc,{dash:'8 5',wd:2});curve(P,function(x){return P0*x;},0,260,C.b);curve(P,function(x){return F+v*x;},0,260,C.r);
    if(econ)curve(P,function(x){return F+CAFE.VC(x)*(v/1500);},0,260,C.m,{dash:'3 4',wd:2.5});
    if(isFinite(bep)&&bep<=260){vline(P,bep,C.k);dot(P,bep,P0*bep,C.k,7,'손익분기점 '+fmt(bep,bep%1?1:0)+'잔',-150,-12);}
    vline(P,q,C.g,'2 4');
    legend(P,[['매출선 P × q',C.b],['총비용선 F + v × q (관리회계 직선)',C.r],['고정비 F',C.fc,'8 5']].concat(econ?[['경제학 총비용 곡선 TC(q)',C.m,'3 4']]:[]),80,40);
    stamp(s,660,'예시값');
    var prof=P0*q-F-v*q,mos=q>0?(q-bep)/q:NaN,econProf=P0*q-F-CAFE.VC(q)*(v/1500);
    kv(kp,[['한 잔 공헌이익 P − v',won(cm),'g'],['공헌이익률',pct(cm/P0),'g'],['손익분기 판매량',isFinite(bep)?fmt(bep,bep%1?1:0)+'잔 ('+man(bep*P0,0)+')':'없음','m'],['지금('+q+'잔) 안전한계율',isFinite(mos)?pct(mos):'—',mos>0?'g':'r']]);
    ins.innerHTML='<p class="'+(prof>=0?'g':'r')+'">'+(cm<=0?'한 잔 가격이 변동비보다 낮아 팔수록 손해예요. 손익분기점이 없어요.':
      '한 잔 팔 때마다 '+won(cm)+'씩 고정비를 갚아요. 고정비 '+man(F,0)+'을 다 갚는 '+fmt(bep,bep%1?1:0)+'잔부터 이익이에요. 지금 '+q+'잔이면 직선 기준 영업이익 '+won(prof)+'.')+
      (econ?' 경제학 곡선으로 보면 '+won(econProf)+' — 80~120잔 근처(관련범위)에서는 두 선이 거의 겹치지만, 바쁜 200잔에서는 한 잔 변동비가 올라 차이가 커져요.':'')+'</p>';
  }
  draw();
};
function mfgCvp(el,o){
  var S=o.S||200,c=ctrl(el);
  slider(c,'매출 (억 원)',0,260,5,S,function(x){S=x;draw();return x+'억';});
  var s=svg(el,640,320,'제조업 CVP 도표: 매출선, 총원가선, 손익분기점 167.5억'),ins=out(el);
  function draw(){var P=plane(s,{w:640,h:320,x0:0,x1:260,y0:0,y1:260,xt:[0,50,100,150,200,250],yt:[0,50,100,150,200,250],xl:'매출 (억 원)',yl:'금액 (억 원)'});
    curve(P,function(x){return x;},0,260,C.b);curve(P,function(x){return 98+0.415*x;},0,260,C.r);curve(P,function(){return 98;},0,260,C.fc,{dash:'8 5',wd:2});
    vline(P,167.5,C.k);dot(P,167.5,167.5,C.k,7,'BEP 167.5억',-110,-12);vline(P,S,C.g,'2 4');dot(P,S,S,C.b,5);dot(P,S,98+0.415*S,C.r,5);
    legend(P,[['매출선',C.b],['총원가선 = 98 + 0.415 × 매출',C.r],['고정비 98억',C.fc,'8 5']],80,40);stamp(s,640,'교안 강의용 가정');
    var oi=0.585*S-98;ins.innerHTML='<p class="'+(oi>=0?'g':'r')+'">매출 '+S+'억 → 영업이익 '+fmt(oi,1)+'억. 두 선 사이 간격이 이익(오른쪽) 또는 손실(왼쪽)이에요. 안전한계율 = (매출 − 167.5) ÷ 매출 = '+(S>0?pct((S-98/0.585)/S):'—')+'.</p>';}
  draw();
}

/* ═════════ 4장 3단계: 가격이 떨어지면 — 손익분기 가격과 조업중단 가격 ═════════ */
W.shut=function(el,o){
  var P0=o.P||4000,c=ctrl(el);
  slider(c,'시장 가격 P (한 잔)',1000,6000,50,P0,function(x){P0=x;draw();return won(x);});
  var s=svg(el,660,340,'한계비용·평균총비용·평균변동비 곡선 위에서 가격에 따른 이윤 사각형'),kp=H('div',null,null,el),ins=out(el);
  var qa=CAFE.atcMin(),pa=CAFE.ATC(qa);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'하루 판매 잔 수 (q)',yl:'한 잔당 금액 (원)'});
    var q=CAFE.qstar(P0),run=P0>=1500&&q>=100,atc=run?CAFE.ATC(q):NaN,prof=run?(P0-atc)*q:-CAFE.FC;
    if(run){E('rect',{x:P.X(0),y:P.Y(Math.max(P0,atc)),width:P.X(q)-P.X(0),height:Math.abs(P.Y(P0)-P.Y(atc)),fill:prof>=0?'#e7f5ec':'#fcebea',stroke:prof>=0?C.g:C.r,'stroke-width':1},s);}
    curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3});curve(P,CAFE.MC,0,260,C.mc,{wd:3});
    hline(P,P0,C.b,'0');tx(s,P.X(4),P.Y(P0)-6,'가격 '+won(P0),{'font-size':12,fill:C.b,'font-weight':700});
    hline(P,pa,C.atc,'2 4');hline(P,1500,C.avc,'2 4');
    dot(P,qa,pa,C.atc,6,'손익분기 가격 '+won(pa),-70,-34);dot(P,100,1500,C.avc,6,'조업중단 가격 1,500원',10,18);
    if(run){vline(P,q,C.k);dot(P,q,P0,C.k,6);}
    legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s,660,'설명용 모형 · 실제 데이터 아님');
    var zone=P0>=pa?'이윤':P0>=1500?'손실이지만 영업':'문 닫기(조업중단)';
    kv(kp,[['이윤이 가장 큰 잔 수 (P = MC)',run?fmt(q,0)+'잔':'0잔 (닫음)','b'],['그때 하루 이윤',won(prof),prof>=0?'g':'r'],['문 닫으면 하루 손실',won(-CAFE.FC),'r'],['판정',zone,P0>=pa?'g':P0>=1500?'a':'r']]);
    ins.innerHTML='<p class="'+(P0>=pa?'g':P0>=1500?'a':'r')+'">'+(P0>=pa?'가격이 평균총비용의 바닥('+won(pa)+')보다 높아 이윤이 나요. 초록 사각형 넓이가 하루 이윤이에요.':
      P0>=1500?'가격이 평균총비용보다 낮아 손실이지만, 평균변동비(1,500원)보다는 높아요. 열면 하루 '+won(-prof)+' 손해, 닫으면 고정비 30만 원 전부 손해 → 여는 쪽이 덜 손해예요(단기). 한 잔 팔 때마다 고정비 일부라도 갚기 때문이에요.':
      '가격이 평균변동비의 바닥(1,500원)보다도 낮아요. 열수록 재료값·알바비도 못 건지니 단기적으로 문을 닫는 편이 손해가 작아요.')+'</p>';
  }
  draw();
};

/* ═════════ 5장 1단계: 6대 업종 손익 구조 (매출 100 기준 쌓은 막대) ═════════ */
W.ind6=function(el,o){
  var key=o.sort||'none',sel=o.k||null,c=ctrl(el);
  radio(c,'정렬',[['none','교안 순서'],['cogs','매출원가율 높은 순'],['sga','판관비율 높은 순'],['oi','영업이익률 높은 순']],key,function(k){key=k;draw();});
  var s=svg(el,660,330,'6대 업종 매출 100 기준 매출원가율, 판관비율, 영업이익률 쌓은 막대'),ins=out(el);
  function draw(){
    s.innerHTML='';var L=IND.slice();if(key!=='none')L.sort(function(a,b){var fa=key==='cogs'?a.cogs/a.S:key==='sga'?a.sga/a.S:(a.S-a.cogs-a.sga)/a.S,fb=key==='cogs'?b.cogs/b.S:key==='sga'?b.sga/b.S:(b.S-b.cogs-b.sga)/b.S;return fb-fa;});
    var x0=140,wd=480;
    L.forEach(function(d,i){var y=30+i*44,a=d.cogs/d.S,b=d.sga/d.S,cc=1-a-b;
      var g=E('g',{tabindex:0,role:'button','aria-label':d.n+': 매출원가율 '+fmt(a*100,1)+'%, 판관비율 '+fmt(b*100,1)+'%, 영업이익률 '+fmt(cc*100,1)+'%'},s);g.style.cursor='pointer';
      E('rect',{x:x0,y:y,width:a*wd,height:28,fill:C.r,opacity:sel&&sel!==d.k?.35:.9},g);E('rect',{x:x0+a*wd,y:y,width:b*wd,height:28,fill:C.m,opacity:sel&&sel!==d.k?.35:.9},g);E('rect',{x:x0+(a+b)*wd,y:y,width:cc*wd,height:28,fill:C.g,opacity:sel&&sel!==d.k?.35:1},g);
      tx(g,x0-8,y+19,d.n,{'font-size':12,'text-anchor':'end','font-weight':sel===d.k?700:400});
      if(a*wd>40)tx(g,x0+4,y+19,fmt(a*100,1),{'font-size':11,fill:'#fff','font-weight':700});if(b*wd>40)tx(g,x0+a*wd+4,y+19,fmt(b*100,1),{'font-size':11,fill:'#fff','font-weight':700});if(cc*wd>30)tx(g,x0+(a+b)*wd+3,y+19,fmt(cc*100,1),{'font-size':11,fill:'#fff','font-weight':700});else tx(g,x0+wd+4,y+19,fmt(cc*100,1),{'font-size':11,fill:C.g,'font-weight':700});
      function f(){sel=sel===d.k?null:d.k;draw();}g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
    [['매출원가율',C.r],['판관비율',C.m],['영업이익률',C.g]].forEach(function(it,i){E('rect',{x:x0+i*130,y:300,width:14,height:14,fill:it[1]},s);tx(s,x0+i*130+20,312,it[0],{'font-size':12,fill:it[1],'font-weight':700});});
    stamp(s,660,'교안 예시 수치 · 매출 = 100');
    var d=sel?K.indBy(sel):null;
    ins.innerHTML='<p class="b">'+(d?d.n+' — '+d.note+'. 매출 100원 중 원가 '+fmt(d.cogs/d.S*100,1)+'원, 판관비 '+fmt(d.sga/d.S*100,1)+'원, 영업이익 '+fmt((d.S-d.cogs-d.sga)/d.S*100,1)+'원.':'막대를 눌러 업종을 골라 보세요. 빨강(매출원가)이 긴 업종은 「사 오거나 만드는 데」, 보라(판관비)가 긴 업종은 「사람과 공간에」 돈을 써요.')+'</p>';
  }
  draw();
};

/* ═════════ 5장 2단계: 업종별 고정비·변동비 → 손익분기·안전한계·DOL ═════════ */
W.indcvp=function(el,o){
  var as=o.assume||'A',view=o.view||'table',c=ctrl(el);
  radio(c,'노무비 가정',[['A','가정 A: 정규직 급여 = 고정비'],['B','가정 B: 급여 = 변동비']],as,function(k){as=k;draw();});
  var c2=ctrl(el);radio(c2,'보기',[['table','표'],['scatter','산점도 (고정비 비중 × 안전한계율)']],view,function(k){view=k;draw();});
  var box=H('div',null,null,el),ins=out(el);
  function rowsOf(){return IND.map(function(d){var sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f);return {d:d,v:sp.v,f:sp.f,r:r,fs:sp.f/(sp.v+sp.f)};});}
  function draw(){
    var R=rowsOf();box.innerHTML='';
    if(view==='table'){box.innerHTML='<div class="tw"><table class="tb"><thead><tr><th>업종</th><th>변동비</th><th>고정비</th><th>고정비 비중</th><th>공헌이익률</th><th>손익분기 매출</th><th>안전한계율</th><th>DOL</th></tr></thead><tbody>'+
      R.map(function(x){return '<tr><td><b>'+x.d.n+'</b></td><td>'+fmt(x.v,1)+'</td><td>'+fmt(x.f,1)+'</td><td>'+fmt(x.fs*100,1)+'%</td><td>'+fmt(x.r.cmr*100,1)+'%</td><td>'+fmt(x.r.bep,1)+'억</td><td>'+fmt(x.r.mos*100,1)+'%</td><td>'+fmt(x.r.dol,2)+'배</td></tr>';}).join('')+'</tbody></table></div><p class="note">단위 억 원 · 교안 기초 손익에 「매출원가 = 변동비, 판관비 = 고정비(제조업은 교안 ② 분해)」 강의용 가정을 얹은 값이에요.</p>';}
    else{var s=svg(box,660,340,'업종별 고정비 비중과 안전한계율 산점도'),P=plane(s,{w:660,h:340,x0:0,x1:1,y0:0,y1:0.6,xt:[0,.2,.4,.6,.8,1],yt:[0,.1,.2,.3,.4,.5,.6],xf:function(v){return fmt(v*100)+'%';},yf:function(v){return fmt(v*100)+'%';},xl:'고정비 비중 (고정비 ÷ 총비용)',yl:'안전한계율 (높을수록 덜 위험)'});
      var OFF={mfg:[-58,20],svc:[-120,-12],ret:[10,-8],fnb:[10,18],bak:[-70,-12],it:[-40,24]};R.forEach(function(x){var f=OFF[x.d.k]||[10,-8];dot(P,x.fs,x.r.mos,x.d.col,8,x.d.n,f[0],f[1]);});stamp(s,660,'교안 수치 + 강의용 가정');}
    var mx=R.slice().sort(function(a,b){return b.r.dol-a.r.dol;})[0],mn=R.slice().sort(function(a,b){return b.r.mos-a.r.mos;})[0];
    ins.innerHTML='<p class="m">'+(as==='A'?'가정 A':'가정 B')+'에서 매출 변화에 이익이 가장 크게 흔들리는 업종은 '+mx.d.n+'(DOL '+fmt(mx.r.dol,2)+'배), 안전한계가 가장 넓은 업종은 '+mn.d.n+'('+fmt(mn.r.mos*100,1)+'%)예요. 원가율이 높다고 위험한 게 아니라, 고정비가 이익에 비해 얼마나 큰가가 위험을 정해요.</p>';
  }
  draw();
};

/* ═════════ 6장 1단계: 영업레버리지 — 매출이 변하면 이익은 몇 배로 ═════════ */
W.dol=function(el,o){
  var k=o.k||'mfg',ch=o.ch==null?-10:o.ch,as=o.assume||'A',c=ctrl(el);
  radio(c,'업종',IND.map(function(d){return [d.k,d.n];}),k,function(x){k=x;draw();});
  var c2=ctrl(el);slider(c2,'매출 변화',-30,30,1,ch,function(v){ch=v;draw();return (v>0?'+':'')+v+'%';});
  radio(c2,'노무비',[['A','가정 A'],['B','가정 B']],as,function(x){as=x;draw();});
  var s=svg(el,660,340,'매출 변화율에 따른 영업이익 변화율 직선, 업종별'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:-30,x1:30,y0:-200,y1:200,xt:[-30,-20,-10,0,10,20,30],yt:[-200,-100,0,100,200],xf:function(v){return (v>0?'+':'')+v+'%';},yf:function(v){return (v>0?'+':'')+v+'%';},xl:'매출 변화율',yl:'영업이익 변화율'});
    IND.forEach(function(d){var sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f);curve(P,function(x){return r.dol*x;},-30,30,d.col,{wd:d.k===k?4:1.5,dash:d.k===k?'':'4 4',n:2});});
    curve(P,function(x){return x;},-30,30,C.mu,{wd:1.5,dash:'1 4',n:2});tx(s,P.X(22),P.Y(30),'매출과 같은 비율',{'font-size':11,fill:C.mu});
    var d=K.indBy(k),sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f),m=1+ch/100,oi=r.cm*m-sp.f;
    vline(P,ch);dot(P,ch,r.dol*ch,d.col,7,d.n+' '+(ch?((r.dol*ch>0?'+':'')+fmt(r.dol*ch,1)+'%'):''));
    stamp(s,660,'교안 수치 + 강의용 가정');
    kv(kp,[['DOL = 공헌이익 ÷ 영업이익',fmt(r.cm,1)+' ÷ '+fmt(r.oi,1)+' = '+fmt(r.dol,2)+'배','m'],['바뀐 매출',fmt(d.S*m,1)+'억','b'],['바뀐 영업이익',fmt(oi,1)+'억',oi>=0?'g':'r'],['영업이익 변화율',(ch?((oi/r.oi-1)*100>0?'+':'')+fmt((oi/r.oi-1)*100,1)+'%':'0%'),oi>=r.oi?'g':'r']]);
    ins.innerHTML='<p class="'+(ch<0?'r':'g')+'">'+d.n+'('+(as==='A'?'가정 A':'가정 B')+')은 매출이 '+(ch>0?'+':'')+ch+'% 변하면 영업이익이 '+fmt(r.dol,2)+'배인 '+(ch?((oi/r.oi-1)*100>0?'+':'')+fmt((oi/r.oi-1)*100,1):'0')+'% 변해요. 고정비는 매출이 줄어도 그대로라서, 줄어든 공헌이익이 모두 이익에서 빠지기 때문이에요. 호황엔 날개, 불황엔 추.</p>';
  }
  draw();
};

/* ═════════ 6장 2단계: 노무비는 고정비인가 변동비인가 — 고정으로 보는 비율 ═════════ */
W.labor=function(el,o){
  var k=o.k||'mfg',sh=o.sh==null?100:o.sh,c=ctrl(el);
  radio(c,'업종',IND.map(function(d){return [d.k,d.n];}),k,function(x){k=x;draw();});
  var c2=ctrl(el);slider(c2,'급여 중 고정비로 보는 비율',0,100,5,sh,function(v){sh=v;draw();return v+'%';});
  var s=svg(el,660,320,'급여를 고정비로 보는 비율에 따른 손익분기 매출과 DOL'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var d=K.indBy(k);var xs=[];for(var i=0;i<=20;i++)xs.push(i*5);
    var bs=xs.map(function(x){var sp=K.split(d,null,x/100);return K.cvp(d.S,sp.v,sp.f);});
    var ymax=Math.ceil(Math.max.apply(null,bs.map(function(r){return r.bep;}))/d.S*10+1)/10;ymax=Math.max(ymax,1);
    var P=plane(s,{w:660,h:320,x0:0,x1:100,y0:0,y1:ymax,xt:[0,25,50,75,100],yt:[0,.25,.5,.75,1].filter(function(v){return v<=ymax;}),xf:function(v){return v+'%';},yf:function(v){return fmt(v*100)+'%';},xl:'급여 중 고정비로 보는 비율 (0% = 가정 B, 100% = 가정 A)',yl:'손익분기 매출 ÷ 현재 매출'});
    curve(P,function(x){var sp=K.split(d,null,x/100);return K.cvp(d.S,sp.v,sp.f).bep/d.S;},0,100,d.col,{wd:3.5});hline(P,1,C.mu,'2 4');tx(s,P.X(40),P.Y(1)-6,'현재 매출 (이 선 위면 적자)',{'font-size':11,fill:C.mu});
    var sp=K.split(d,null,sh/100),r=K.cvp(d.S,sp.v,sp.f);vline(P,sh);dot(P,sh,r.bep/d.S,d.col,7,'BEP '+fmt(r.bep,1)+'억',sh>70?-110:10,-10);
    stamp(s,660,'교안 수치 + 강의용 가정');
    kv(kp,[['변동비 / 고정비',fmt(sp.v,1)+' / '+fmt(sp.f,1)+'억','b'],['손익분기 매출',fmt(r.bep,1)+'억','m'],['안전한계율',pct(r.mos),'g'],['DOL',fmt(r.dol,2)+'배','r']]);
    ins.innerHTML='<p class="a">같은 '+d.n+', 같은 숫자(급여 '+fmt(d.L,1)+'억)인데 급여를 고정비로 보는 비율을 '+sh+'%로 두면 손익분기 매출이 '+fmt(r.bep,1)+'억, DOL이 '+fmt(r.dol,2)+'배예요. 경제학으로 말하면 정규직은 단기에 쉽게 줄일 수 없는 「고정 투입」에, 시간제는 바로 조정하는 「가변 투입」에 가까워요. 가정 하나로 결론이 달라지니 보고서에는 가정을 먼저 적어요.</p>';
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
var SCN={base:{n:'기초 상태',w:0,s:0},wage:{n:'① 인건비 15% 상승',w:0.15,s:0},foreign:{n:'② 외국인 유입으로 5%만 상승',w:0.05,s:0},ai:{n:'③ AI·로봇 자동화 (급여 40% 절감)',w:0,s:0.4}};
function scen(d,key,w,s){var sc=SCN[key]||{w:w||0,s:s||0};w=w==null?sc.w:w;s=s==null?sc.s:s;var oi0=d.S-d.cogs-d.sga;var dep=d.dep*(s/0.4);var oi=oi0-d.L*((1+w)*(1-s)-1)-dep;return {oi0:oi0,oi:oi,dep:dep,wage:d.L*(1+w)*(1-s)};}
window.COST.scen=scen;

/* ═════════ 7장 1단계: 세 가지 미래 — 업종별 영업이익 ═════════ */
W.scen=function(el,o){
  var key=o.key||'wage',sel=o.k||'svc',c=ctrl(el);
  radio(c,'시나리오',[['wage','① 인건비 +15%'],['foreign','② 외국인 완충 +5%'],['ai','③ AI 자동화']],key,function(k){key=k;draw();});
  var c2=ctrl(el);radio(c2,'비용 구조를 볼 업종',IND.map(function(d){return [d.k,d.n];}),sel,function(k){sel=k;draw();});
  var s=svg(el,660,330,'시나리오별 6대 업종 영업이익: 기초 상태와 시나리오 막대'),s2=svg(el,660,150,'선택한 업종의 고정비와 변동비 구성: 기초 상태와 시나리오'),ins=out(el);
  function draw(){
    s.innerHTML='';var x0=150,sc=440/60;
    E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s);
    IND.forEach(function(d,i){var r=scen(d,key),y=26+i*46;
      E('rect',{x:x0,y:y,width:r.oi0*sc,height:16,fill:'#c9d1da'},s);E('rect',{x:x0,y:y+18,width:Math.max(1,r.oi*sc),height:16,fill:r.oi>=r.oi0?C.g:C.r},s);
      tx(s,x0-8,y+22,d.n,{'font-size':12,'text-anchor':'end','font-weight':d.k===sel?700:400});
      tx(s,x0+r.oi0*sc+5,y+13,fmt(r.oi0,1),{'font-size':11,fill:C.mu});tx(s,x0+r.oi*sc+5,y+31,fmt(r.oi,2)+' ('+((r.oi/r.oi0-1)*100>0?'+':'')+fmt((r.oi/r.oi0-1)*100,1)+'%)',{'font-size':11,'font-weight':700,fill:r.oi>=r.oi0?C.g:C.r});});
    E('rect',{x:x0,y:306,width:14,height:12,fill:'#c9d1da'},s);tx(s,x0+20,316,'기초 영업이익',{'font-size':11});E('rect',{x:x0+130,y:306,width:14,height:12,fill:C.r},s);tx(s,x0+150,316,SCN[key].n+' 뒤 (억 원)',{'font-size':11});
    stamp(s,660,'교안 시나리오 수치');
    var d=K.indBy(sel),r=scen(d,key);
    /* 가정 B(급여 = 변동비)로 비용을 칠해 비용 구조가 어떻게 옮겨 가는지 */
    var v0=d.v+d.L,f0=d.f-d.L,v1=v0-d.L+r.wage,f1=f0+r.dep,tot=Math.max(v0+f0,v1+f1);s2.innerHTML='';
    [[0,'기초 상태',v0,f0],[1,SCN[key].n,v1,f1]].forEach(function(b){var y=14+b[0]*56,wv=b[2]/tot*300,wf=b[3]/tot*300;tx(s2,6,y+22,b[1],{'font-size':12,'font-weight':700});
      E('rect',{x:220,y:y,width:wv,height:32,fill:C.vc},s2);E('rect',{x:220+wv,y:y,width:wf,height:32,fill:C.fc},s2);
      tx(s2,224,y+21,'변동 '+fmt(b[2],1),{'font-size':11,fill:'#fff','font-weight':700});if(wf>60)tx(s2,224+wv,y+21,'고정 '+fmt(b[3],1),{'font-size':11,fill:'#fff','font-weight':700});
      tx(s2,224+wv+wf,y+21,' 고정비 비중 '+fmt(b[3]/(b[2]+b[3])*100,1)+'%',{'font-size':11,fill:C.fc,'font-weight':700});});
    stamp(s2,660,'가정 B로 칠함');
    ins.innerHTML='<p class="'+(key==='ai'?'g':'r')+'">'+(key==='wage'?'급여가 15% 오르면 사람 손이 많은 서비스업(−47.0%)과 요식업(−41.7%)이 가장 크게 흔들려요. 사 와서 파는 유통업은 −12.9%로 버텨요. 가격(임금)이 오르면 같은 양을 만드는 데 드는 비용 곡선 전체가 위로 올라가는 거예요.':
      key==='foreign'?'임금 상승이 5%로 줄면 충격이 3분의 1로 줄어요. 다만 교안은 숙련 직무(제빵사·현장 기술직)는 쉽게 대신할 수 없다고 짚어요 — 같은 「노동」이라도 서로 바꿔 쓰기 어려운 투입이 있다는 뜻이에요.':
      '급여 40%를 기계로 바꾸면 감가상각(고정비)이 늘어도 모든 업종의 영업이익이 올라가요. 아래 막대에서 '+d.n+'의 비용이 변동비(사람)에서 고정비(기계) 쪽으로 옮겨 가는 것이 보여요 — 경제학으로는 노동을 자본으로 대체한 거예요.')+'</p>';
  }
  draw();
};

/* ═════════ 7장 2단계: 자동화의 경계 — 손익분기를 같게 만드는 절감률 s* ═════════ */
W.sstar=function(el,o){
  var s=o.s==null?40:o.s,dep=o.dep||6.5,m=o.m==null?0:o.m,as=o.assume||'B',c=ctrl(el);
  slider(c,'노무비 절감률 s',0,60,1,s,function(v){s=v;draw();return v+'%';});
  radio(c,'연간 감가상각',[[6.5,'6.5억 (투자 32.5억)'],[13,'13억 (두 배)']],dep,function(v){dep=v;draw();});
  var c2=ctrl(el);slider(c2,'경기 — 매출 변화',-30,10,1,m,function(v){m=v;draw();return (v>0?'+':'')+v+'%';});
  radio(c2,'노무비',[['B','가정 B (변동)'],['A','가정 A (고정)']],as,function(v){as=v;draw();});
  var sv=svg(el,660,330,'노무비 절감률에 따른 자동화 후 손익분기 매출과 자동화 전 손익분기'),kp=H('div',null,null,el),ins=out(el);
  function calc(si){var L=45,S=200;if(as==='B'){var v0=128,f0=53;return {b0:f0/((S-v0)/S),b1:(f0+dep)/((S-(v0-si*L))/S),cm0:S-v0,f0:f0,cm1:S-v0+si*L,f1:f0+dep,star:dep*(S-v0)/(f0*L)};}
    var v=83,f=98;return {b0:f/((S-v)/S),b1:(f-si*L+dep)/((S-v)/S),cm0:S-v,f0:f,cm1:S-v,f1:f-si*L+dep,star:dep/L};}
  function draw(){
    var r=calc(s/100),P=plane(sv,{w:660,h:330,x0:0,x1:60,y0:100,y1:200,xt:[0,10,20,30,40,50,60],yt:[100,125,150,175,200],xf:function(v){return v+'%';},xl:'노무비 절감률 s',yl:'손익분기 매출 (억 원)'});
    var st=r.star*100;
    if(st<60)E('rect',{x:P.X(0),y:P.Y(200),width:P.X(st)-P.X(0),height:P.Y(100)-P.Y(200),fill:'#fcebea'},sv);
    hline(P,r.b0,C.mu,'6 4');tx(sv,P.X(42),P.Y(r.b0)-6,'자동화 전 '+fmt(r.b0,1)+'억',{'font-size':12,fill:C.mu,'font-weight':700});
    curve(P,function(x){return calc(x/100).b1;},0,60,C.r,{wd:3.5});
    if(st<=60){vline(P,st,C.k);tx(sv,P.X(st)+6,P.Y(195),'s* = '+fmt(st,1)+'%',{'font-size':13,'font-weight':700});tx(sv,P.X(1),P.Y(103),'이 구간: 자동화가 위험을 키움',{'font-size':11,fill:C.r,'font-weight':700});}
    vline(P,s,C.g,'2 4');dot(P,s,r.b1,C.r,6,fmt(r.b1,1)+'억');
    stamp(sv,660,'교안 ② 제조업 가정');
    var k=1+m/100,S=200*k,oi0=r.cm0*k-r.f0,oi1=r.cm1*k-r.f1;
    kv(kp,[['경계 절감률 s*',fmt(st,1)+'%','m'],['자동화 후 손익분기',fmt(r.b1,1)+'억',r.b1<r.b0?'g':'r'],['매출 '+fmt(S,0)+'억일 때 자동화 전 이익',fmt(oi0,1)+'억','b'],['같은 매출, 자동화 후 이익',fmt(oi1,1)+'억',oi1>=oi0?'g':'r']]);
    ins.innerHTML='<p class="'+(r.b1<r.b0?'g':'r')+'">'+(as==='B'?'가정 B(노무비 = 변동비)':'가정 A(노무비 = 고정비)')+'에서 경계는 s* = '+fmt(st,1)+'%. 절감률 '+s+'%는 '+(s/100>r.star?'경계보다 커서 손익분기가 내려가요(안전해짐).':'경계보다 작아서 늘어난 감가상각을 못 덮고 손익분기가 올라가요(위험해짐).')+
      ' 매출이 '+(m>0?'+':'')+m+'%일 때 자동화한 공장의 이익은 '+fmt(oi1,1)+'억, 안 한 공장은 '+fmt(oi0,1)+'억이에요. 교안 토론의 「부메랑」은 절감 효과가 감가상각에 못 미칠 때에만 생겨요.</p>';
  }
  draw();
};

/* ═════════ 8장 1단계: 장기평균비용 — 매장 크기를 고를 수 있다면 ═════════ */
var PL=[{n:'테이크아웃 소형',s:0.5,e:1.05,col:'#a35c00'},{n:'카페 코이 (지금)',s:1,e:1.0,col:'#c9302c'},{n:'2층 확장',s:1.5,e:0.94,col:'#9b3fb5'},{n:'대형 매장',s:2,e:0.9,col:'#1e55c8'},{n:'로스터리 대형점',s:3,e:1.0,col:'#0b7a86'}];
function srac(p,q){var F=300000*Math.pow(p.s,0.85);return F/q+p.e*CAFE.AVC(q/p.s);}
function lrac(q){var m=Infinity,b=0;PL.forEach(function(p,i){var v=srac(p,q);if(v<m){m=v;b=i;}});return {v:m,i:b};}
window.COST.lrac=lrac;window.COST.PL=PL;window.COST.srac=srac;
W.lrac=function(el,o){
  var q=o.q||200,show=o.show==null?true:o.show,c=ctrl(el);
  slider(c,'하루 손님(판매 잔 수)',40,700,10,q,function(v){q=v;draw();return v+'잔';});
  var c2=ctrl(el);var lb=btn(c2,'장기평균비용(아래 껍질) 보기',function(){show=!show;lb.setAttribute('aria-pressed',show?'true':'false');draw();},show);
  var s=svg(el,660,340,'매장 크기별 단기평균비용 곡선과 장기평균비용 곡선'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:700,y0:2500,y1:6000,xt:[0,100,200,300,400,500,600,700],yt:[2500,3000,3500,4000,4500,5000,5500,6000],xl:'하루 판매 잔 수 (q)',yl:'한 잔당 평균비용 (원)'});
    PL.forEach(function(p){curve(P,function(x){return srac(p,x);},Math.max(15,p.s*40),Math.min(700,p.s*330),p.col,{wd:2,dash:'5 4'});});
    if(show)curve(P,function(x){return lrac(x).v;},40,700,C.k,{wd:4,n:200});
    var L=lrac(q),best=PL[L.i];vline(P,q);dot(P,q,L.v,best.col,7,best.n);
    legend(P,PL.map(function(p){return [p.n,p.col,'5 4'];}).concat(show?[['장기평균비용 LRAC',C.k]]:[]),470,40);
    stamp(s,660,'설명용 모형 · 실제 데이터 아님');
    var cur=srac(PL[1],q);
    kv(kp,[['가장 싼 매장 크기',best.n,'m'],['그때 한 잔 평균비용',won(L.v),'g'],['지금 매장으로 하면',won(cur),cur>L.v+1?'r':'g'],['장기에 아낄 수 있는 몫',won(cur-L.v),'a']]);
    ins.innerHTML='<p class="m">손님이 하루 '+q+'잔이면 '+best.n+'가 가장 싸요. 장기에는 매장 크기(고정비)도 고를 수 있어서, 각 크기의 단기 곡선 중 가장 낮은 부분만 이은 「아래 껍질」이 장기평균비용이에요. '+
      (q<300?'왼쪽에서 껍질이 내려가는 구간은 규모의 경제(크게 할수록 한 잔이 싸짐)예요.':q<480?'껍질의 바닥 근처예요. 여기서는 크기를 더 키워도 한 잔 비용이 거의 줄지 않아요.':'오른쪽에서 껍질이 다시 올라가는 구간은 규모의 불경제(너무 커서 관리가 어려워짐)예요.')+'</p>';
  }
  draw();
};

/* ═════════ 8장 2단계: 매몰비용은 무시, 미래만 — 회수기간과 NPV ═════════ */
W.npv=function(el,o){
  var I=32.5,sv=o.sv||18,yr=o.yr||5,r=o.r==null?10:o.r,sunk=false,c=ctrl(el);
  slider(c,'연간 노무비 절감액 (억)',0,30,0.5,sv,function(v){sv=v;draw();return fmt(v,1)+'억';});
  slider(c,'설비 쓰는 햇수',1,10,1,yr,function(v){yr=v;draw();return v+'년';});
  var c2=ctrl(el);slider(c2,'할인율 (자본비용)',0,20,1,r,function(v){r=v;draw();return v+'%';});
  var sb=btn(c2,'작년 타당성 조사비 2억도 넣어 보기',function(){sunk=!sunk;sb.setAttribute('aria-pressed',sunk?'true':'false');draw();},false);
  var s=svg(el,660,340,'해마다 절감액의 현재가치 막대와 투자액'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var af=0,pv=[];for(var t=1;t<=yr;t++){var f=1/Math.pow(1+r/100,t);af+=f;pv.push(sv*f);}
    var npv=sv*af-I,pb=sv>0?I/sv:Infinity;s.innerHTML='';
    var H0=180,sc=140/Math.max(I*0.5,sv),bw=Math.min(52,440/(yr+1));
    E('line',{x1:40,x2:640,y1:H0,y2:H0,stroke:C.k},s);
    E('rect',{x:60,y:H0,width:bw,height:I*sc*0.5,fill:C.r},s);tx(s,60,H0-6,'투자 −32.5',{'font-size':11,fill:C.r,'font-weight':700});
    if(sunk){E('rect',{x:60+bw+6,y:H0,width:bw*0.6,height:2*sc*0.5,fill:'#c9d1da',stroke:C.mu,'stroke-dasharray':'3 3'},s);tx(s,60+bw+6,H0+30,'조사비 2 (이미 씀)',{'font-size':10,fill:C.mu});}
    pv.forEach(function(v,i){var x=60+(i+1.6)*(bw+8);E('rect',{x:x,y:H0-v*sc,width:bw,height:v*sc,fill:C.g},s);tx(s,x,H0-v*sc-5,fmt(v,1),{'font-size':11,fill:C.g,'font-weight':700});tx(s,x+4,H0+16,(i+1)+'년',{'font-size':11});});
    tx(s,10,22,'초록 = 해마다 절감액을 오늘 가치로 바꾼 값(억 원) · 빨강 = 오늘 내는 투자액(절반 축척)',{'font-size':11,fill:C.mu});
    stamp(s,660,'교안 ② 단순 계산');
    kv(kp,[['연금현가계수',fmt(af,4),'b'],['순현재가치 NPV',fmt(npv,2)+'억',npv>=0?'g':'r'],['회수기간',isFinite(pb)?fmt(pb,2)+'년':'—','a'],['판단',npv>=0?'투자 (NPV > 0)':'보류 (NPV < 0)',npv>=0?'g':'r']]);
    ins.innerHTML='<p class="'+(npv>=0?'g':'r')+'">NPV = '+fmt(sv,1)+' × '+fmt(af,4)+' − 32.5 = '+fmt(npv,2)+'억. '+(sunk?'조사비 2억을 켜도 NPV는 그대로예요. 이미 써서 되돌릴 수 없는 돈(매몰비용)은 「할까 말까」를 바꾸지 못해요. 「2억이나 썼으니 해야 한다」는 함정이에요.':'경제학의 「비용」은 앞으로 포기하는 것만 세요. 오른쪽 단추로 이미 쓴 조사비를 넣어 보세요.')+' 세금·유지보수비·잔존가치는 뺀 단순 계산이에요.</p>';
  }
  draw();
};


/* ═════════ 표지 써머리 노트의 작은 그래프 (정확한 값으로 그림) ═════════ */
W.notegraph=function(el,o){
  var k=o.k||'all',w=440,h=170,s=svg(el,w,h,'써머리 노트 그래프');
  function pl(c){return plane(s,Object.assign({w:w,h:h,l:40,r:10,t:16,b:24},c));}
  function lab(t,x,y,col){tx(s,x,y,t,{'font-size':11,fill:col,'font-weight':700});}
  var P,qa=CAFE.atcMin();
  if(k==='profit'){s.innerHTML='';var it=[['매출',80,C.b],['장부 비용',70,C.r],['회계적 이윤',10,C.g],['포기한 값',11,C.a],['경제적 이윤',-1,C.r]];
    it.forEach(function(x,i){var y=8+i*31,bw=Math.abs(x[1])*3.4;E('rect',{x:120,y:y,width:Math.max(3,bw),height:22,rx:3,fill:x[2]},s);tx(s,6,y+16,x[0],{'font-size':12});tx(s,126+Math.max(3,bw),y+16,(x[1]>0?'':'−')+Math.abs(x[1])+'만',{'font-size':12,'font-weight':700,fill:x[2]});});return;}
  if(k==='tc'){P=pl({x0:0,x1:260,y0:0,y1:1000000,xl:'',yl:''});curve(P,function(){return CAFE.FC;},0,260,C.fc,{dash:'6 4',wd:2.5});curve(P,CAFE.VC,0,250,C.vc,{wd:2.5});curve(P,CAFE.TC,0,240,C.tc,{wd:3});
    lab('TC',P.X(236),P.Y(CAFE.TC(236))-4,C.tc);lab('VC',P.X(246),P.Y(CAFE.VC(246))+14,C.vc);lab('FC',P.X(240),P.Y(CAFE.FC)-6,C.fc);lab('잔 수 q →',P.X(196),h-6,C.mu);return;}
  if(k==='curves'||k==='all'){P=pl({x0:0,x1:260,y0:0,y1:7000});curve(P,CAFE.AFC,45,260,C.afc,{dash:'5 4',wd:2});curve(P,CAFE.AVC,0,260,C.avc,{wd:2.5});curve(P,CAFE.ATC,45,260,C.atc,{wd:3});curve(P,CAFE.MC,0,232,C.mc,{wd:3});
    dot(P,100,1500,C.avc,4);dot(P,qa,CAFE.ATC(qa),C.atc,4);lab('MC',P.X(226),P.Y(6600),C.mc);lab('ATC',P.X(245),P.Y(3900)-6,C.atc);lab('AVC',P.X(240),P.Y(2600)-8,C.avc);lab('AFC',P.X(232),P.Y(1250)+14,C.afc);
    if(k==='all')lab('MC는 두 바닥을 지나요',P.X(60),P.Y(6400),C.mu);return;}
  if(k==='cvp'){P=pl({x0:0,x1:260,y0:0,y1:1040000});curve(P,function(x){return 4000*x;},0,260,C.b,{wd:2.5});curve(P,function(x){return 300000+1500*x;},0,260,C.r,{wd:2.5});curve(P,function(){return 300000;},0,260,C.fc,{dash:'5 4',wd:1.5});
    vline(P,120,C.k);dot(P,120,480000,C.k,5,'BEP 120잔',-74,-8);lab('매출선',P.X(200),P.Y(800000)-8,C.b);lab('총비용선',P.X(200),P.Y(600000)+16,C.r);return;}
  if(k==='ind'){s.innerHTML='';IND.forEach(function(d,i){var sp=K.split(d,'A'),r=K.cvp(d.S,sp.v,sp.f),y=6+i*26,bw=r.mos*700;E('rect',{x:120,y:y,width:bw,height:18,rx:3,fill:d.col},s);tx(s,114,y+14,d.n.replace('(방역형)',''),{'font-size':12,'text-anchor':'end'});tx(s,124+bw,y+14,U.fmt(r.mos*100,1)+'%',{'font-size':12,'font-weight':700,fill:d.col});});tx(s,120,h-4,'안전한계율 (가정 A)',{'font-size':11,fill:C.mu});return;}
  if(k==='dol'){P=pl({x0:-20,x1:20,y0:-130,y1:130});hline(P,0,C.rule,'0');vline(P,0,C.rule,'0');curve(P,function(x){return 6.16*x;},-20,20,C.r,{wd:3,n:2});curve(P,function(x){return 3.79*x;},-20,20,C.a,{wd:2.5,dash:'6 4',n:2});curve(P,function(x){return x;},-20,20,C.mu,{wd:1.5,dash:'1 4',n:2});
    lab('가정 A 6.16배',P.X(-19),P.Y(-118),C.r);lab('가정 B 3.79배',P.X(4),P.Y(60)+16,C.a);lab('매출 변화 →',P.X(10),h-6,C.mu);return;}
  if(k==='sstar'){P=pl({x0:0,x1:60,y0:110,y1:175});var f=function(x){return 59.5/((72+0.45*x)/200);};hline(P,147.2,C.mu,'5 4');curve(P,f,0,60,C.r,{wd:3});vline(P,19.6,C.k);lab('s* = 19.6%',P.X(21),P.Y(171),C.k);lab('자동화 전 147.2억',P.X(36),P.Y(147.2)-5,C.mu);lab('절감률 →',P.X(46),h-6,C.mu);return;}
  if(k==='lrac'){P=pl({x0:0,x1:700,y0:2900,y1:5500});K.PL.forEach(function(p){curve(P,function(x){return K.srac(p,x);},Math.max(15,p.s*40),Math.min(700,p.s*330),p.col,{wd:1.5,dash:'4 3'});});curve(P,function(x){return K.lrac(x).v;},40,700,C.k,{wd:3.5,n:160});lab('LRAC = 아래 껍질',P.X(380),P.Y(3700),C.k);return;}
  if(k==='practice'){P=pl({x0:0,x1:260,y0:-320000,y1:150000});hline(P,0,C.k,'0');hline(P,-300000,C.r,'4 4');curve(P,function(q){return 4000*q-CAFE.TC(q);},0,260,C.b,{wd:3});dot(P,200,100000,C.k,5,'P = MC: 200잔',-90,-8);lab('닫으면 −30만',P.X(150),P.Y(-300000)-6,C.r);return;}
};

/* 조장 대결 판정: content의 calc.expr를 계산해 두 조장의 답과 비교 */
DUELS.expr=function(){var c=(window.PAGE&&PAGE.duel&&PAGE.duel.calc)||{};var v;try{v=Function('"use strict";return ('+c.expr+');')();}catch(e){v=NaN;}
  function same(a,b){return typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-9:String(a)===String(b);}
  return {fly:same(v,c.fly),robo:same(v,c.robo),report:String(c.fmt||'계산 결과: {v}').replace(/\{v\}/g,'<b>'+v+'</b>')};};
})();

