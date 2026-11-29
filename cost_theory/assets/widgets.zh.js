/* 위젯 모음 1: 공용 도우미 + 카페 코이 비용 모형 + 6대 업종 자료 + 1~3장 (기회비용 · 손익 흐름 · 총비용 · 고저점법 · 평균비용 · 한계비용)
   외부 라이브러리 없음, 브라우저 저장소 사용 안 함. 모든 숫자는 설명용 예시값(카페 코이) 또는 교안 숫자(6대 업종). */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var wr=document.createElement('div');wr.className='svgwrap';el.appendChild(wr);var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'说明图'});s.style.maxWidth=w+'px';s.style.display='block';s.style.margin='0 auto';wr.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){if(label)H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){var g=H('span','group',null,par);H('span','glabel',label,g);var r=H('input',null,null,g);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',g);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;r.__u=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#c9d1da',acc:'#9a5f1c',soft:'#eef2f6',fc:'#1e55c8',vc:'#13733a',tc:'#16212b',mc:'#c9302c',atc:'#9b3fb5',avc:'#13733a',afc:'#a35c00'};
function fmt(n,d){if(!isFinite(n))return '—';d=d==null?0:d;var s=Math.abs(n).toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return (n<0?'−':'')+s.join('.');}
function won(n){return fmt(Math.round(n))+'韩元';}
function man(n,d){return fmt(n/10000,d==null?1:d).replace(/\.0$/,'')+'万韩元';}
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
  {k:'mfg',n:'制造业',S:200,cogs:145,sga:36,L:45,v:83,f:98,dep:6.5,col:'#1e55c8',note:'工厂人工费与设备折旧是销售成本中的固定成本'},
  {k:'svc',n:'服务业（防疫型）',S:120,cogs:18,sga:82.2,L:62,v:18,f:82.2,dep:4.5,col:'#9b3fb5',note:'Field technician wages are 75% of SG&A expenses'},
  {k:'ret',n:'流通业',S:350,cogs:309.7,sga:26.3,L:12,v:309.7,f:26.3,dep:1.8,col:'#13733a',note:'购入商品再转售，销售成本占88.5%'},
  {k:'fnb',n:'餐饮业',S:40,cogs:15.2,sga:19.4,L:15,v:15.2,f:19.4,dep:1.2,col:'#c9302c',note:'租金与前厅、后厨工资占销售管理费用的75%'},
  {k:'bak',n:'烘焙坊',S:80,cogs:34,sga:34.4,L:28,v:34,f:34.4,dep:2.5,col:'#a35c00',note:'面粉、黄油等原料费与面包师工资都很高'},
  {k:'it',n:'IT服务',S:160,cogs:12.8,sga:114.4,L:85,v:12.8,f:114.4,dep:10,col:'#0b7a86',note:'几乎没有制作成本，大部分是开发者工资'}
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
  var s=svg(el,640,300,'咖啡馆 Koi 每日账簿：销售额、显性成本、会计利润、隐性成本、经济利润柱状图'),kp=H('div',null,null,el),ins=out(el);
  slider(c,'老板放弃的工资（万韩元/月）',0,600,10,wage,function(v){wage=v;draw();return fmt(v)+'万韩元';});
  slider(c,'投资金额1.2亿韩元的利率（%/年）',0,8,0.5,rate,function(v){rate=v;draw();return fmt(v,1)+'%';});
  function draw(){
    var rev=200*CAFE.P,exp=CAFE.TC(200),acc=rev-exp,impW=wage*10000/30,impI=inv*10000*rate/100/365,imp=impW+impI,eco=acc-imp;
    s.innerHTML='';var items=[['销售额（200杯 × 4,000韩元）',rev,C.b],['显性成本（账簿上记录的钱）',exp,C.r],['Accounting profit = Revenue − explicit costs',acc,C.g],['隐性成本（放弃的工资·利息）',imp,C.a],['经济利润 = 会计利润 − 隐性成本',eco,eco>=0?C.g:C.r]];
    var mx=rev,x0=330,wd=280;
    items.forEach(function(it,i){var y=28+i*52,w=Math.abs(it[1])/mx*wd;E('rect',{x:x0,y:y,width:Math.max(2,w),height:30,rx:4,fill:it[2],opacity:i===4||i===2?1:.85},s);tx(s,6,y+20,it[0],{'font-size':13,'font-weight':i===4?700:400});tx(s,x0+w+6>590?x0+w-110:x0+w+6,y+20,man(it[1]),{'font-size':13,'font-weight':700,fill:x0+w+6>590?'#fff':it[2]});});
    stamp(s,640,'示例值');
    kv(kp,[['Accounting profit (per day)',man(acc),'g'],['隐性成本（每日）',man(imp),'a'],['经济利润(每日)',man(eco),eco>=0?'g':'r'],['A day\'s forgone salary',man(impW),'m']]);
    ins.innerHTML=eco>=0?'<p class="g">账面是盈利，从经济学角度看也是盈利。老板每天经营咖啡店比去公司上班多赚了 '+man(eco)+' 多留下。</p>':
      '<p class="r">账面上每天 '+man(acc)+' 盈余，但老板放弃的工资和利息（'+man(imp)+')之后，每日 '+man(-eco)+' 亏损。在经济学中，这也属于「成本」，因此经济利润为负。</p>';
  }
  draw();
};

/* ═════════ 1장 2단계: 손익계산서 다섯 단계 (폭포 그림) + 경제학 눈으로 색칠 ═════════ */
W.isflow=function(el,o){
  var c=ctrl(el),cur=o.k||'cafe',eye=!!o.eye;
  var opts=[['cafe','咖啡馆 Koi（每日，万韩元）']].concat(IND.map(function(d){return [d.k,d.n];}));
  radio(c,'行业',opts,cur,function(k){cur=k;draw();});
  var c2=ctrl(el);var eb=btn(c2,'用经济学视角上色(固定成本 · 变动成本)',function(){eye=!eye;eb.setAttribute('aria-pressed',eye?'true':'false');draw();},eye);
  var s=svg(el,660,330,'利润表瀑布图：从销售额中扣除销售成本与销售管理费用，得到营业利润'),ins=out(el);
  function data(){if(cur==='cafe')return {n:'咖啡馆 Koi',S:80,cogs:30,sga:40,cv:30,cf:0,sv:10,sf:30,u:'万韩元'};
    var d=indBy(cur);var cv=d.k==='mfg'?65:d.cogs,cf=d.cogs-cv,sv=d.k==='mfg'?18:0,sf=d.sga-sv;return {n:d.n,S:d.S,cogs:d.cogs,sga:d.sga,cv:cv,cf:cf,sv:sv,sf:sf,u:'亿韩元'};}
  function draw(){
    var d=data(),gp=d.S-d.cogs,oi=gp-d.sga;s.innerHTML='';
    var bars=[['销售额',0,d.S,C.b,'总销量 × 销售单价'],['− 销售成本',gp,d.S,null,'直接用于制作（采购）的费用'],['= 毛利润',0,gp,C.k,'销售额 − 销售成本'],['− 销售及管理费用',oi,gp,null,'工资、租金、广告等运营费用'],['= 营业利润',0,oi,C.g,'毛利润 − 销售管理费用']];
    var X0=70,BW=92,GAP=26,H0=270,top=62,sc=(H0-top)/d.S;
    E('line',{x1:40,x2:640,y1:H0,y2:H0,stroke:C.k},s);
    bars.forEach(function(b,i){var x=X0+i*(BW+GAP),y1=H0-b[2]*sc,y0=H0-b[1]*sc;
      if(b[3]){E('rect',{x:x,y:y1,width:BW,height:Math.max(1,y0-y1),rx:3,fill:b[3]},s);}
      else{var isC=i===1,vv=isC?d.cv:d.sv,ff=isC?d.cf:d.sf;var hv=vv*sc,hf=ff*sc;
        if(eye){E('rect',{x:x,y:y1,width:BW,height:hf,fill:C.fc,opacity:.85},s);E('rect',{x:x,y:y1+hf,width:BW,height:hv,fill:C.vc,opacity:.85},s);
          if(hf>16)tx(s,x+4,y1+14,'固定 '+fmt(ff,1),{'font-size':11,fill:'#fff','font-weight':700});if(hv>16)tx(s,x+4,y1+hf+14,'可变 '+fmt(vv,1),{'font-size':11,fill:'#fff','font-weight':700});}
        else E('rect',{x:x,y:y1,width:BW,height:Math.max(1,y0-y1),rx:3,fill:C.r,opacity:.8},s);}
      tx(s,x+BW/2,H0+18,b[0],{'font-size':12,'text-anchor':'middle','font-weight':700});
      var val=i===1?d.cogs:i===3?d.sga:b[2];tx(s,x+BW/2,y1-6,fmt(val,1)+' ('+fmt(val/d.S*100,1)+'%)',{'font-size':12,'text-anchor':'middle',fill:C.k});
      if(i<4)E('line',{x1:x+BW,x2:x+BW+GAP,y1:H0-(i===0?d.S:i===1?gp:i===2?gp:oi)*sc,y2:H0-(i===0?d.S:i===1?gp:i===2?gp:oi)*sc,stroke:C.mu,'stroke-dasharray':'3 3'},s);});
    tx(s,10,22,d.n+' · 단위 '+d.u+' · 괄호는 매출 대비 %',{'font-size':12,fill:C.mu});
    if(eye){E('rect',{x:420,y:296,width:14,height:14,fill:C.fc},s);tx(s,440,308,'固定成本',{'font-size':12,fill:C.fc,'font-weight':700});E('rect',{x:500,y:296,width:14,height:14,fill:C.vc},s);tx(s,520,308,'可变成本（假设 A）',{'font-size':12,fill:C.vc,'font-weight':700});}
    stamp(s,660,cur==='cafe'?'示例值':'教案示例数据');
    var fv=d.cf+d.sf,vv=d.cv+d.sv;
    ins.innerHTML='<p class="'+(eye?'m':'b')+'">'+(eye?d.n+'的成本 '+fmt(fv+vv,1)+' 中固定成本为 '+fmt(fv,1)+'('+fmt(fv/(fv+vv)*100,0)+'%）。会计按费用「用在哪里（制造成本·销售管理费）」来划分，经济学和管理会计则按「销量增加时是否随之增加（变动·固定）」再次划分。同样的数字，不同的切分方式。':
      d.n+'的毛利率为 '+fmt(gp/d.S*100,1)+'%，营业利润率为 '+fmt(oi/d.S*100,1)+'%。请使用上方的「用经济学视角上色」按钮，将同一成本重新以固定成本和变动成本的方式上色。')+'</p>';
  }
  draw();
};

/* ═════════ 2장 1단계: 총비용 = 고정비 + 변동비 ═════════ */
W.tc=function(el,o){
  var q=o.q||120,c=ctrl(el);
  var s=svg(el,660,340,'咖啡馆 Koi 总成本、固定成本、可变成本曲线'),kp=H('div',null,null,el),ins=out(el);
  slider(c,'Cups sold per day q',0,260,1,q,function(v){q=v;draw();return v+'杯';});
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:1100000,xt:[0,50,100,150,200,250],yt:[0,200000,400000,600000,800000,1000000],yf:function(v){return fmt(v/10000)+'万';},xl:'Cups sold per day (q)',yl:'Daily cost (KRW)'});
    curve(P,function(){return CAFE.FC;},0,260,C.fc,{dash:'8 5'});curve(P,CAFE.VC,0,260,C.vc);curve(P,CAFE.TC,0,260,C.tc,{wd:3.5});
    vline(P,q);dot(P,q,CAFE.TC(q),C.tc,6,'总成本');dot(P,q,CAFE.VC(q),C.vc,5,'可变成本',8,16);dot(P,q,CAFE.FC,C.fc,5);
    E('line',{x1:P.X(q)+14,x2:P.X(q)+14,y1:P.Y(CAFE.VC(q)),y2:P.Y(CAFE.TC(q)),stroke:C.fc,'stroke-width':3},s);
    legend(P,[['总成本 TC = FC + VC',C.tc],['可变成本 VC',C.vc],['固定成本 FC(30万元,即使零杯也存在)',C.fc,'8 5']],80,40);
    stamp(s,660,'说明用模型 · 非实际数据');
    kv(kp,[['固定成本 FC',won(CAFE.FC),'b'],['可变成本 VC',won(CAFE.VC(q)),'g'],['总成本 TC',won(CAFE.TC(q)),'m'],['FC在总成本中所占',pct(CAFE.FC/CAFE.TC(q),0),'a']]);
    ins.innerHTML='<p class="g">'+(q===0?'Even if you sell no cups, the 300,000 won fixed cost is still paid. That is why the total cost curve starts at 300,000 won instead of 0.':
      q+'卖出杯时可变成本 '+won(CAFE.VC(q))+' + 고정비 300,000원 = 총비용 '+won(CAFE.TC(q))+'。蓝色竖条（固定成本份额）无论杯数如何变化，长度都相同。')+'</p>';
  }
  draw();
};
/* 조별발표용: 잔 수별 비용 쌓은 막대 */
W.costbar=function(el,o){
  var qs=[50,100,150,200,250],sel=3,s=svg(el,640,300,'按杯数堆叠固定成本与可变成本的柱状图'),ins=out(el);
  function draw(){s.innerHTML='';var mx=1000000,H0=250,sc=200/mx;E('line',{x1:50,x2:620,y1:H0,y2:H0,stroke:C.k},s);
    qs.forEach(function(q,i){var x=80+i*106,hf=CAFE.FC*sc,hv=CAFE.VC(q)*sc;
      var g=E('g',{tabindex:0,role:'button','aria-label':q+'杯柱状图：固定成本30万韩元，可变成本 '+man(CAFE.VC(q))},s);g.style.cursor='pointer';
      E('rect',{x:x,y:H0-hf,width:64,height:hf,fill:C.fc,opacity:i===sel?1:.55},g);E('rect',{x:x,y:H0-hf-hv,width:64,height:hv,fill:C.vc,opacity:i===sel?1:.55},g);
      tx(g,x+32,H0+18,q+'杯',{'text-anchor':'middle','font-size':12,'font-weight':700});tx(g,x+32,H0-hf-hv-6,man(CAFE.TC(q),0),{'text-anchor':'middle','font-size':11});
      g.addEventListener('click',function(){sel=i;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sel=i;draw();}});});
    E('rect',{x:60,y:12,width:14,height:14,fill:C.fc},s);tx(s,80,24,'固定成本',{'font-size':12,fill:C.fc,'font-weight':700});E('rect',{x:140,y:12,width:14,height:14,fill:C.vc},s);tx(s,160,24,'可变成本',{'font-size':12,fill:C.vc,'font-weight':700});
    stamp(s,640,'示例值');var q=qs[sel];
    ins.innerHTML='<p class="b">'+q+'杯：固定成本 '+man(CAFE.FC,0)+'（下方蓝色，始终同一高度）+ 变动成本 '+man(CAFE.VC(q))+'（上方绿色）= '+man(CAFE.TC(q))+'。按每杯平均分摊的话，'+won(CAFE.ATC(q))+'。点击柱状图试试看。</p>';}
  draw();
};

/* ═════════ 2장 2단계: 혼합원가 쪼개기 — 고저점법 vs 모든 점(회귀) ═════════ */
W.highlow=function(el,o){
  var SETS={pdf:{n:'教案 工厂电费 6个月',x:[100,140,120,160,180,130],y:[520,640,580,700,760,610],xl:'运营时间',yl:'电力费',u:'',x0:80,x1:200,y0:400,y1:820},
            cafe:{n:'咖啡馆 Koi 8周电费（示例值）',x:[900,1100,1250,1400,1000,1500,1300,1150],y:[13.6,14.4,15.9,16.3,14.2,18.9,16.0,15.0],xl:'每周销售杯数',yl:'电费（万韩元）',u:'万韩元',x0:800,x1:1600,y0:10,y1:21}};
  var cur=o.set||'pdf',pick=[],c=ctrl(el);
  radio(c,'资料',[['pdf','教案 电费'],['cafe','咖啡馆电费（含噪声）']],cur,function(k){cur=k;pick=[];draw();});
  var c2=ctrl(el);btn(c2,'清除选择',function(){pick=[];draw();});
  var s=svg(el,660,340,'Mixed-cost scatter plot with the high-low line and the regression line'),kp=H('div',null,null,el),ins=out(el);
  function fit(xs,ys){var n=xs.length,mx=0,my=0;for(var i=0;i<n;i++){mx+=xs[i];my+=ys[i];}mx/=n;my/=n;var sxy=0,sxx=0;for(i=0;i<n;i++){sxy+=(xs[i]-mx)*(ys[i]-my);sxx+=(xs[i]-mx)*(xs[i]-mx);}var b=sxy/sxx;return {b:b,a:my-b*mx};}
  function draw(){
    var d=SETS[cur],n=d.x.length,hi=0,lo=0;for(var i=1;i<n;i++){if(d.x[i]>d.x[hi])hi=i;if(d.x[i]<d.x[lo])lo=i;}
    var hb=(d.y[hi]-d.y[lo])/(d.x[hi]-d.x[lo]),ha=d.y[lo]-hb*d.x[lo],rg=fit(d.x,d.y);
    var P=plane(s,{w:660,h:340,x0:d.x0,x1:d.x1,y0:d.y0,y1:d.y1,xt:cur==='pdf'?[80,100,120,140,160,180,200]:[800,1000,1200,1400,1600],yt:cur==='pdf'?[400,500,600,700,800]:[10,12,14,16,18,20],xl:d.xl,yl:d.yl});
    curve(P,function(x){return rg.a+rg.b*x;},d.x0,d.x1,C.m,{wd:2.5,dash:'2 0'});curve(P,function(x){return ha+hb*x;},d.x0,d.x1,C.a,{wd:2.5,dash:'8 5'});
    var pk=null;if(pick.length===2){var i0=pick[0],i1=pick[1];pk={b:(d.y[i1]-d.y[i0])/(d.x[i1]-d.x[i0])};pk.a=d.y[i0]-pk.b*d.x[i0];curve(P,function(x){return pk.a+pk.b*x;},d.x0,d.x1,C.b,{wd:2});}
    d.x.forEach(function(x,i){var on=pick.indexOf(i)>=0,ext=i===hi||i===lo;var g=E('g',{tabindex:0,role:'button','aria-label':'点 '+(i+1)+': '+d.xl+' '+x+', '+d.yl+' '+d.y[i]},s);g.style.cursor='pointer';
      E('circle',{cx:P.X(x),cy:P.Y(d.y[i]),r:on?9:7,fill:on?C.b:ext?C.a:'#fff',stroke:C.k,'stroke-width':2},g);
      function f(){var j=pick.indexOf(i);if(j>=0)pick.splice(j,1);else{if(pick.length===2)pick.shift();pick.push(i);}draw();}
      g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
    legend(P,[['高低点法(用电最多与最少的两个点)',C.a,'8 5'],['使用全部数据点的回归直线',C.m],['我选择的两个点',C.b]],80,40);
    stamp(s,660,cur==='pdf'?'教案示例数据':'示例值');
    kv(kp,[['高低点法:单位变动成本',fmt(hb,cur==='pdf'?1:4),'a'],['高低点法:固定成本',fmt(ha,1),'a'],['Regression: variable cost per unit',fmt(rg.b,cur==='pdf'?1:4),'m'],['Regression: fixed cost',fmt(rg.a,1),'m']]);
    var same=Math.abs(hb-rg.b)<1e-6;
    ins.innerHTML='<p class="'+(same?'g':'r')+'">'+(same?'教案数据中的六个点恰好位于同一条直线上(电费 = 220 + 3 × 时间),因此无论选哪两点结果都相同。所以高低点法与回归法会得出相同的答案。':
      '在含有噪声的数据中，销量最大的一周（1,500杯）电费异常偏高，因此高低点法会将单位可变成本估计为 '+fmt(hb,4)+'，回归为 '+fmt(rg.b,4)+'进行设定。若只用两个点，一个异常点就会左右结果。')+
      (pk?' 내가 고른 두 점으로는 단위당 변동비 '+fmt(pk.b,cur==='pdf'?1:4)+', 固定成本 '+fmt(pk.a,1)+'.':' 点击两个点，亲自画一条直线看看。')+'</p>';
  }
  draw();
};

/* ═════════ 3장 1단계: 평균고정비 · 평균변동비 · 평균총비용 ═════════ */
W.avg=function(el,o){
  var q=o.q||100,c=ctrl(el),only=false;
  slider(c,'Cups sold per day q',20,260,1,q,function(v){q=v;draw();return v+'杯';});
  var c2=ctrl(el);var ob=btn(c2,'仅查看平均固定成本（AFC）',function(){only=!only;ob.setAttribute('aria-pressed',only?'true':'false');draw();},false);
  var s=svg(el,660,340,'平均固定成本、平均可变成本、平均总成本曲线'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Cups sold per day (q)',yl:'Cost per cup (KRW)'});
    curve(P,CAFE.AFC,20,260,C.afc,{dash:'8 5'});if(!only){curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3.5});}
    vline(P,q);dot(P,q,CAFE.AFC(q),C.afc,5,'AFC',8,14);if(!only){dot(P,q,CAFE.AVC(q),C.avc,5,'AVC',8,14);dot(P,q,CAFE.ATC(q),C.atc,6,'ATC');}
    legend(P,only?[['平均固定成本 AFC = FC ÷ q',C.afc,'8 5']]:[['平均总成本 ATC = TC ÷ q',C.atc],['平均可变成本 AVC = VC ÷ q',C.avc],['平均固定成本 AFC = FC ÷ q',C.afc,'8 5']],380,40);
    stamp(s,660,'说明用模型 · 非实际数据');
    kv(kp,[['AFC（每杯固定成本）',won(CAFE.AFC(q)),'a'],['AVC（每杯变动成本）',won(CAFE.AVC(q)),'g'],['ATC = AFC + AVC',won(CAFE.ATC(q)),'m'],['ATC与AVC之间的间距',won(CAFE.ATC(q)-CAFE.AVC(q)),'b']]);
    ins.innerHTML='<p class="m">'+q+'杯时固定成本30万韩元 '+q+'杯分摊，每杯 '+won(CAFE.AFC(q))+'。杯数越多，AFC持续下降（分摊的人越多，每人负担越少）。'+
      (q<100?'AVC仍在下降（咖啡豆批量折扣、操作逐渐熟练）。':q<=110?'位于AVC最低的位置附近（100杯，1,500韩元）。':'AVC重新上升（高峰时段增加兼职、排队等待）。')+' ATC와 AVC 사이 간격이 바로 AFC예요.</p>';
  }
  draw();
};

/* ═════════ 3장 2단계: 한계비용 — 한 잔 더 만들 때 늘어나는 비용 ═════════ */
W.mc=function(el,o){
  var q=o.q||150,c=ctrl(el),r;
  r=slider(c,'Cups sold per day q',20,260,1,q,function(v){q=v;draw();return v+'杯';});
  var c2=ctrl(el);btn(c2,'One more cup (+1)',function(){r.value=Math.min(260,+r.value+1);r.__u();});btn(c2,'再多十杯 (+10)',function(){r.value=Math.min(260,+r.value+10);r.__u();});btn(c2,'返回开始',function(){r.value=o.q||150;r.__u();});
  var s=svg(el,660,340,'Where the marginal cost, average variable cost, and average total cost curves meet'),kp=H('div',null,null,el),ins=out(el);
  var qa=CAFE.atcMin();
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Cups sold per day (q)',yl:'Cost per cup (KRW)'});
    curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3});curve(P,CAFE.MC,0,260,C.mc,{wd:3.5});
    dot(P,100,CAFE.AVC(100),C.avc,7,'AVC最低点 = MC（100杯）',10,24);dot(P,qa,CAFE.ATC(qa),C.atc,7,'ATC最低点 = MC（'+fmt(qa,0)+'杯）',-60,26);
    vline(P,q);dot(P,q,CAFE.MC(q),C.mc,6,'MC');
    legend(P,[['Marginal cost MC = ΔTC ÷ Δq',C.mc],['平均总成本 ATC',C.atc],['平均可变成本 AVC',C.avc]],410,40);
    stamp(s,660,'说明用模型 · 非实际数据');
    var m=CAFE.TC(q+1)-CAFE.TC(q),a=CAFE.ATC(q),up=CAFE.ATC(q+1)>a;
    kv(kp,[['MC（在此杯数下）',won(CAFE.MC(q)),'r'],['q → q+1 实际成本增加',won(m),'r'],['ATC（当前平均成本）',won(a),'m'],['If one more cup is sold, ATC becomes',up?'上升':'下降',up?'r':'g']]);
    ins.innerHTML='<p class="'+(up?'r':'g')+'">'+q+'第 '+(q+1)+'第几杯时总成本为 '+won(m)+' 增加（边际成本）。现在的平均值是 '+won(a)+'. '+
      (up?'新增一杯的成本高于平均值，所以平均值被拉高。就像考试平均分80分，新考试得90分，平均分随之上升一样。':'新增一杯的成本低于平均值，所以平均值被拉低。就像平均分80分，新考试得60分，平均分随之下降一样。')+'</p>';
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
  slider(c,'销售额变化',-30,30,5,k,function(v){k=v;draw();return (v>0?'+':'')+v+'%';});
  var box=H('div','twobox',null,el),ins=out(el);
  function rows(list){return '<table class="tb is"><tbody>'+list.map(function(r){return '<tr class="'+(r[2]||'')+'"><td>'+r[0]+'</td><td style="text-align:right">'+fmt(r[1],1)+'</td></tr>';}).join('')+'</tbody></table>';}
  function draw(){
    var m=1+k/100,S=200*m,cv=65*m,cf=80,sv=18*m,sf=18,cogs=cv+cf,sga=sv+sf,gp=S-cogs,oi=gp-sga,v=cv+sv,f=cf+sf,cm=S-v;
    box.innerHTML='<div class="panel"><div class="ptitle">传统损益表 — 按职能分类（对外报告用会计）</div>'+rows([['销售额',S],['− 销售成本',cogs],['= 毛利润',gp,'sub'],['− 销售及管理费用',sga],['= 营业利润',oi,'tot']])+'<p class="note">营业成本中混杂了原材料（变动）与工厂折旧、人工成本（固定），仅凭此表无法判断营收变化时成本会如何变化。</p></div>'+
      '<div class="panel"><div class="ptitle">边际贡献损益表 — 按成本行为分类（内部决策用会计）</div>'+rows([['销售额',S],['− 变动成本',v],['= 边际贡献（'+fmt(cm/S*100,1)+'%)',cm,'sub'],['− 固定成本',f],['= 营业利润',oi,'tot']])+'<p class="note">变动成本按与营收相同的比例变化，固定成本保持不变。因此营业利润 = 边际贡献率 × 营收 − 固定成本，可直接计算。</p></div>';
    ins.innerHTML='<p class="'+(oi>=0?'g':'r')+'">制造业（教案讲授用假设，亿韩元）· 销售额 '+(k>0?'+':'')+k+'% → 营业利润 '+fmt(oi,1)+'亿（'+(k?((oi-19)/19*100>0?'+':'')+fmt((oi-19)/19*100,1)+'%':'无变化')+'）。两个表格的营业利润始终相同。每 1 元边际贡献对应 0.585 元，这是将经济学中的「价格 − 平均变动成本」换算为以每 1 元销售额为基准的结果。</p>';
  }
  draw();
};

/* ═════════ 4장 2단계: CVP 도표 — 손익분기점과 안전한계 ═════════ */
W.cvp=function(el,o){
  if(o.mode==='mfg')return mfgCvp(el,o);
  var P0=o.P||4000,v=o.v||1500,F=o.F||300000,q=o.q||200,econ=false,c=ctrl(el);
  slider(c,'Price per cup P',2500,6000,100,P0,function(x){P0=x;draw();return won(x);});
  slider(c,'Variable cost per cup v',1000,2500,50,v,function(x){v=x;draw();return won(x);});
  var c2=ctrl(el);
  slider(c2,'Daily fixed cost F',150000,450000,10000,F,function(x){F=x;draw();return man(x,0);});
  slider(c2,'现在 Haru 销售 q',0,260,5,q,function(x){q=x;draw();return x+'杯';});
  var c3=ctrl(el);var eb=btn(c3,'叠加观察经济学成本曲线',function(){econ=!econ;eb.setAttribute('aria-pressed',econ?'true':'false');draw();},false);
  var s=svg(el,660,340,'咖啡馆 Koi CVP 图：销售线与总成本线，盈亏平衡点'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var cm=P0-v,bep=cm>0?F/cm:Infinity,P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:1300000,xt:[0,50,100,150,200,250],yt:[0,400000,800000,1200000],yf:function(x){return fmt(x/10000)+'万';},xl:'Cups sold per day (q)',yl:'Daily amount (KRW)'});
    if(isFinite(bep)&&bep<260){var pts=[[bep,P0*bep],[260,P0*260],[260,F+v*260]];E('polygon',{points:pts.map(function(p){return P.X(p[0])+','+P.Y(Math.min(1300000,p[1]));}).join(' '),fill:'#e7f5ec'},s);
      E('polygon',{points:[[0,0],[bep,P0*bep],[0,F]].map(function(p){return P.X(p[0])+','+P.Y(p[1]);}).join(' '),fill:'#fcebea'},s);}
    curve(P,function(x){return F;},0,260,C.fc,{dash:'8 5',wd:2});curve(P,function(x){return P0*x;},0,260,C.b);curve(P,function(x){return F+v*x;},0,260,C.r);
    if(econ)curve(P,function(x){return F+CAFE.VC(x)*(v/1500);},0,260,C.m,{dash:'3 4',wd:2.5});
    if(isFinite(bep)&&bep<=260){vline(P,bep,C.k);dot(P,bep,P0*bep,C.k,7,'盈亏平衡点 '+fmt(bep,bep%1?1:0)+'杯',-150,-12);}
    vline(P,q,C.g,'2 4');
    legend(P,[['销售额线 P × q',C.b],['总成本线 F + v × q（管理会计直线）',C.r],['固定成本 F',C.fc,'8 5']].concat(econ?[['经济学总成本曲线 TC(q)',C.m,'3 4']]:[]),80,40);
    stamp(s,660,'示例值');
    var prof=P0*q-F-v*q,mos=q>0?(q-bep)/q:NaN,econProf=P0*q-F-CAFE.VC(q)*(v/1500);
    kv(kp,[['Contribution margin per cup P − v',won(cm),'g'],['边际贡献率',pct(cm/P0),'g'],['盈亏平衡销量',isFinite(bep)?fmt(bep,bep%1?1:0)+'杯（'+man(bep*P0,0)+')':'无','m'],['当前（'+q+'杯）安全边际率',isFinite(mos)?pct(mos):'—',mos>0?'g':'r']]);
    ins.innerHTML='<p class="'+(prof>=0?'g':'r')+'">'+(cm<=0?'The price per cup is lower than the variable cost, so each cup sold loses money. There is no break-even point.':
      'For each cup sold '+won(cm)+'逐期偿还固定成本。固定成本 '+man(F,0)+'全部还清的 '+fmt(bep,bep%1?1:0)+'杯起即有利润。当前 '+q+'杯时按直线计算的营业利润 '+won(prof)+'.')+
      (econ?' 경제학 곡선으로 보면 '+won(econProf)+' — 80~120잔 근처(관련범위)에서는 두 선이 거의 겹치지만, 바쁜 200잔에서는 한 잔 변동비가 올라 차이가 커져요.':'')+'</p>';
  }
  draw();
};
function mfgCvp(el,o){
  var S=o.S||200,c=ctrl(el);
  slider(c,'销售额（亿韩元）',0,260,5,S,function(x){S=x;draw();return x+'亿';});
  var s=svg(el,640,320,'制造业 CVP 图：销售线、总成本线，盈亏平衡点 167.5亿'),ins=out(el);
  function draw(){var P=plane(s,{w:640,h:320,x0:0,x1:260,y0:0,y1:260,xt:[0,50,100,150,200,250],yt:[0,50,100,150,200,250],xl:'销售额（亿韩元）',yl:'金额(亿韩元)'});
    curve(P,function(x){return x;},0,260,C.b);curve(P,function(x){return 98+0.415*x;},0,260,C.r);curve(P,function(){return 98;},0,260,C.fc,{dash:'8 5',wd:2});
    vline(P,167.5,C.k);dot(P,167.5,167.5,C.k,7,'BEP 167.5亿',-110,-12);vline(P,S,C.g,'2 4');dot(P,S,S,C.b,5);dot(P,S,98+0.415*S,C.r,5);
    legend(P,[['销售额线',C.b],['总成本线 = 98 + 0.415 × 销售额',C.r],['固定成本 98亿',C.fc,'8 5']],80,40);stamp(s,640,'教案授课假设');
    var oi=0.585*S-98;ins.innerHTML='<p class="'+(oi>=0?'g':'r')+'">销售额 '+S+'亿 → 营业利润 '+fmt(oi,1)+'亿。两线之间的间距即为利润（右侧）或亏损（左侧）。安全边际率 =（销售额 − 167.5）÷ 销售额 = '+(S>0?pct((S-98/0.585)/S):'—')+'.</p>';}
  draw();
}

/* ═════════ 4장 3단계: 가격이 떨어지면 — 손익분기 가격과 조업중단 가격 ═════════ */
W.shut=function(el,o){
  var P0=o.P||4000,c=ctrl(el);
  slider(c,'市场价格 P（一杯）',1000,6000,50,P0,function(x){P0=x;draw();return won(x);});
  var s=svg(el,660,340,'Profit rectangle by price on the marginal cost, average total cost, and average variable cost curves'),kp=H('div',null,null,el),ins=out(el);
  var qa=CAFE.atcMin(),pa=CAFE.ATC(qa);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Cups sold per day (q)',yl:'Amount per cup (KRW)'});
    var q=CAFE.qstar(P0),run=P0>=1500&&q>=100,atc=run?CAFE.ATC(q):NaN,prof=run?(P0-atc)*q:-CAFE.FC;
    if(run){E('rect',{x:P.X(0),y:P.Y(Math.max(P0,atc)),width:P.X(q)-P.X(0),height:Math.abs(P.Y(P0)-P.Y(atc)),fill:prof>=0?'#e7f5ec':'#fcebea',stroke:prof>=0?C.g:C.r,'stroke-width':1},s);}
    curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3});curve(P,CAFE.MC,0,260,C.mc,{wd:3});
    hline(P,P0,C.b,'0');tx(s,P.X(4),P.Y(P0)-6,'价格 '+won(P0),{'font-size':12,fill:C.b,'font-weight':700});
    hline(P,pa,C.atc,'2 4');hline(P,1500,C.avc,'2 4');
    dot(P,qa,pa,C.atc,6,'盈亏平衡价格 '+won(pa),-70,-34);dot(P,100,1500,C.avc,6,'停止营业价格 1,500韩元',10,18);
    if(run){vline(P,q,C.k);dot(P,q,P0,C.k,6);}
    legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s,660,'说明用模型 · 非实际数据');
    var zone=P0>=pa?'利润':P0>=1500?'亏损但仍在营业':'关门（停止营业）';
    kv(kp,[['利润最大的杯数（P = MC）',run?fmt(q,0)+'杯':'0杯（关门）','b'],['当时的每日利润',won(prof),prof>=0?'g':'r'],['关门则每日亏损',won(-CAFE.FC),'r'],['判定',zone,P0>=pa?'g':P0>=1500?'a':'r']]);
    ins.innerHTML='<p class="'+(P0>=pa?'g':P0>=1500?'a':'r')+'">'+(P0>=pa?'价格为平均总成本的最低点（'+won(pa)+'）更高，因此有利润。绿色方块的面积即为每日利润。':
      P0>=1500?'价格低于平均总成本，虽然亏损，但高于平均变动成本（1,500韩元）。开店的话每天 '+won(-prof)+' 亏损；关门的话，30万韩元固定成本全部亏损 → 开门的亏损更少（短期）。因为每卖一杯，都能偿还一部分固定成本。':
      '价格甚至低于平均变动成本的最低点（1,500韩元）。开店越多，连材料费和兼职工资都收不回来，所以短期关店损失更小。')+'</p>';
  }
  draw();
};

/* ═════════ 5장 1단계: 6대 업종 손익 구조 (매출 100 기준 쌓은 막대) ═════════ */
W.ind6=function(el,o){
  var key=o.sort||'none',sel=o.k||null,c=ctrl(el);
  radio(c,'排序',[['none','教案顺序'],['cogs','按销售成本率从高到低'],['sga','按销售管理费用率从高到低'],['oi','按营业利润率从高到低']],key,function(k){key=k;draw();});
  var s=svg(el,660,330,'以六大行业营收100为基准，堆叠的成本率、销售管理费率与营业利润率柱状图'),ins=out(el);
  function draw(){
    s.innerHTML='';var L=IND.slice();if(key!=='none')L.sort(function(a,b){var fa=key==='cogs'?a.cogs/a.S:key==='sga'?a.sga/a.S:(a.S-a.cogs-a.sga)/a.S,fb=key==='cogs'?b.cogs/b.S:key==='sga'?b.sga/b.S:(b.S-b.cogs-b.sga)/b.S;return fb-fa;});
    var x0=140,wd=480;
    L.forEach(function(d,i){var y=30+i*44,a=d.cogs/d.S,b=d.sga/d.S,cc=1-a-b;
      var g=E('g',{tabindex:0,role:'button','aria-label':d.n+'：营业成本率 '+fmt(a*100,1)+'%，销售管理费率 '+fmt(b*100,1)+'%，营业利润率 '+fmt(cc*100,1)+'%'},s);g.style.cursor='pointer';
      E('rect',{x:x0,y:y,width:a*wd,height:28,fill:C.r,opacity:sel&&sel!==d.k?.35:.9},g);E('rect',{x:x0+a*wd,y:y,width:b*wd,height:28,fill:C.m,opacity:sel&&sel!==d.k?.35:.9},g);E('rect',{x:x0+(a+b)*wd,y:y,width:cc*wd,height:28,fill:C.g,opacity:sel&&sel!==d.k?.35:1},g);
      tx(g,x0-8,y+19,d.n,{'font-size':12,'text-anchor':'end','font-weight':sel===d.k?700:400});
      if(a*wd>40)tx(g,x0+4,y+19,fmt(a*100,1),{'font-size':11,fill:'#fff','font-weight':700});if(b*wd>40)tx(g,x0+a*wd+4,y+19,fmt(b*100,1),{'font-size':11,fill:'#fff','font-weight':700});if(cc*wd>30)tx(g,x0+(a+b)*wd+3,y+19,fmt(cc*100,1),{'font-size':11,fill:'#fff','font-weight':700});else tx(g,x0+wd+4,y+19,fmt(cc*100,1),{'font-size':11,fill:C.g,'font-weight':700});
      function f(){sel=sel===d.k?null:d.k;draw();}g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
    [['销售成本率',C.r],['销售管理费用率',C.m],['营业利润率',C.g]].forEach(function(it,i){E('rect',{x:x0+i*130,y:300,width:14,height:14,fill:it[1]},s);tx(s,x0+i*130+20,312,it[0],{'font-size':12,fill:it[1],'font-weight':700});});
    stamp(s,660,'教案示例数据 · 销售额 = 100');
    var d=sel?K.indBy(sel):null;
    ins.innerHTML='<p class="b">'+(d?d.n+' — '+d.note+'。营业收入100元中的成本 '+fmt(d.cogs/d.S*100,1)+'韩元，销售管理费用 '+fmt(d.sga/d.S*100,1)+'韩元，营业利润 '+fmt((d.S-d.cogs-d.sga)/d.S*100,1)+'韩元。':'点击条形图选择行业。红色（销售成本）较长的行业把钱花在「采购或制造」上，紫色（销售及管理费用）较长的行业把钱花在「人员和空间」上。')+'</p>';
  }
  draw();
};

/* ═════════ 5장 2단계: 업종별 고정비·변동비 → 손익분기·안전한계·DOL ═════════ */
W.indcvp=function(el,o){
  var as=o.assume||'A',view=o.view||'table',c=ctrl(el);
  radio(c,'人工费假设',[['A','假设A：正式员工薪资 = 固定成本'],['B','假设B：薪资 = 变动成本']],as,function(k){as=k;draw();});
  var c2=ctrl(el);radio(c2,'查看',[['table','Table'],['scatter','散点图（固定成本占比 × 安全边际率）']],view,function(k){view=k;draw();});
  var box=H('div',null,null,el),ins=out(el);
  function rowsOf(){return IND.map(function(d){var sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f);return {d:d,v:sp.v,f:sp.f,r:r,fs:sp.f/(sp.v+sp.f)};});}
  function draw(){
    var R=rowsOf();box.innerHTML='';
    if(view==='table'){box.innerHTML='<div class="tw"><table class="tb"><thead><tr><th>行业</th><th>变动成本</th><th>固定成本</th><th>固定成本占比</th><th>边际贡献率</th><th>盈亏平衡营收</th><th>安全边际率</th><th>DOL</th></tr></thead><tbody>'+
      R.map(function(x){return '<tr><td><b>'+x.d.n+'</b></td><td>'+fmt(x.v,1)+'</td><td>'+fmt(x.f,1)+'</td><td>'+fmt(x.fs*100,1)+'%</td><td>'+fmt(x.r.cmr*100,1)+'%</td><td>'+fmt(x.r.bep,1)+'亿</td><td>'+fmt(x.r.mos*100,1)+'%</td><td>'+fmt(x.r.dol,2)+'倍</td></tr>';}).join('')+'</tbody></table></div><p class="note">单位：亿韩元 · 在教案基础损益上叠加「营业成本 = 变动成本，销售管理费 = 固定成本（制造业见教案②分解）」的授课假设所得数值。</p>';}
    else{var s=svg(box,660,340,'各行业固定成本占比与安全边际率散点图'),P=plane(s,{w:660,h:340,x0:0,x1:1,y0:0,y1:0.6,xt:[0,.2,.4,.6,.8,1],yt:[0,.1,.2,.3,.4,.5,.6],xf:function(v){return fmt(v*100)+'%';},yf:function(v){return fmt(v*100)+'%';},xl:'固定成本占比(固定成本 ÷ 总成本)',yl:'安全边际率（越高风险越小）'});
      var OFF={mfg:[-58,20],svc:[-120,-12],ret:[10,-8],fnb:[10,18],bak:[-70,-12],it:[-40,24]};R.forEach(function(x){var f=OFF[x.d.k]||[10,-8];dot(P,x.fs,x.r.mos,x.d.col,8,x.d.n,f[0],f[1]);});stamp(s,660,'教案数据 + 授课假设');}
    var mx=R.slice().sort(function(a,b){return b.r.dol-a.r.dol;})[0],mn=R.slice().sort(function(a,b){return b.r.mos-a.r.mos;})[0];
    ins.innerHTML='<p class="m">'+(as==='A'?'假设A':'假设B')+'中销售额变化对利润冲击最大的行业是 '+mx.d.n+'(DOL '+fmt(mx.r.dol,2)+'倍），安全边际最宽的行业是 '+mn.d.n+'('+fmt(mn.r.mos*100,1)+'%）。成本率高本身并不危险，决定风险的是固定成本相对于利润有多大。</p>';
  }
  draw();
};

/* ═════════ 6장 1단계: 영업레버리지 — 매출이 변하면 이익은 몇 배로 ═════════ */
W.dol=function(el,o){
  var k=o.k||'mfg',ch=o.ch==null?-10:o.ch,as=o.assume||'A',c=ctrl(el);
  radio(c,'行业',IND.map(function(d){return [d.k,d.n];}),k,function(x){k=x;draw();});
  var c2=ctrl(el);slider(c2,'销售额变化',-30,30,1,ch,function(v){ch=v;draw();return (v>0?'+':'')+v+'%';});
  radio(c2,'人工费',[['A','假设A'],['B','假设B']],as,function(x){as=x;draw();});
  var s=svg(el,660,340,'按行业划分的销售额变化率与营业利润变化率的直线关系'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:-30,x1:30,y0:-200,y1:200,xt:[-30,-20,-10,0,10,20,30],yt:[-200,-100,0,100,200],xf:function(v){return (v>0?'+':'')+v+'%';},yf:function(v){return (v>0?'+':'')+v+'%';},xl:'销售额变化率',yl:'营业利润变化率'});
    IND.forEach(function(d){var sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f);curve(P,function(x){return r.dol*x;},-30,30,d.col,{wd:d.k===k?4:1.5,dash:d.k===k?'':'4 4',n:2});});
    curve(P,function(x){return x;},-30,30,C.mu,{wd:1.5,dash:'1 4',n:2});tx(s,P.X(22),P.Y(30),'与销售额相同的比例',{'font-size':11,fill:C.mu});
    var d=K.indBy(k),sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f),m=1+ch/100,oi=r.cm*m-sp.f;
    vline(P,ch);dot(P,ch,r.dol*ch,d.col,7,d.n+' '+(ch?((r.dol*ch>0?'+':'')+fmt(r.dol*ch,1)+'%'):''));
    stamp(s,660,'教案数据 + 授课假设');
    kv(kp,[['DOL = 贡献利润 ÷ 营业利润',fmt(r.cm,1)+' ÷ '+fmt(r.oi,1)+' = '+fmt(r.dol,2)+'倍','m'],['变化后的销售额',fmt(d.S*m,1)+'亿','b'],['变化后的营业利润',fmt(oi,1)+'亿',oi>=0?'g':'r'],['营业利润变化率',(ch?((oi/r.oi-1)*100>0?'+':'')+fmt((oi/r.oi-1)*100,1)+'%':'0%'),oi>=r.oi?'g':'r']]);
    ins.innerHTML='<p class="'+(ch<0?'r':'g')+'">'+d.n+'('+(as==='A'?'假设A':'假设B')+')时，销售额为 '+(ch>0?'+':'')+ch+'变动 % 时，营业利润会 '+fmt(r.dol,2)+'倍的 '+(ch?((oi/r.oi-1)*100>0?'+':'')+fmt((oi/r.oi-1)*100,1):'0')+'% 变化。固定成本即使销售额减少也保持不变，因此减少的边际贡献会全部从利润中扣除。繁荣时如虎添翼，萧条时如坠铅块。</p>';
  }
  draw();
};

/* ═════════ 6장 2단계: 노무비는 고정비인가 변동비인가 — 고정으로 보는 비율 ═════════ */
W.labor=function(el,o){
  var k=o.k||'mfg',sh=o.sh==null?100:o.sh,c=ctrl(el);
  radio(c,'行业',IND.map(function(d){return [d.k,d.n];}),k,function(x){k=x;draw();});
  var c2=ctrl(el);slider(c2,'工资中视为固定成本的比例',0,100,5,sh,function(v){sh=v;draw();return v+'%';});
  var s=svg(el,660,320,'按工资视为固定成本的比例计算的盈亏平衡销售额与DOL'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var d=K.indBy(k);var xs=[];for(var i=0;i<=20;i++)xs.push(i*5);
    var bs=xs.map(function(x){var sp=K.split(d,null,x/100);return K.cvp(d.S,sp.v,sp.f);});
    var ymax=Math.ceil(Math.max.apply(null,bs.map(function(r){return r.bep;}))/d.S*10+1)/10;ymax=Math.max(ymax,1);
    var P=plane(s,{w:660,h:320,x0:0,x1:100,y0:0,y1:ymax,xt:[0,25,50,75,100],yt:[0,.25,.5,.75,1].filter(function(v){return v<=ymax;}),xf:function(v){return v+'%';},yf:function(v){return fmt(v*100)+'%';},xl:'工资中视为固定成本的比例(0% = 假设 B,100% = 假设 A)',yl:'盈亏平衡销售额 ÷ 当前销售额'});
    curve(P,function(x){var sp=K.split(d,null,x/100);return K.cvp(d.S,sp.v,sp.f).bep/d.S;},0,100,d.col,{wd:3.5});hline(P,1,C.mu,'2 4');tx(s,P.X(40),P.Y(1)-6,'Current sales (above this line means a loss)',{'font-size':11,fill:C.mu});
    var sp=K.split(d,null,sh/100),r=K.cvp(d.S,sp.v,sp.f);vline(P,sh);dot(P,sh,r.bep/d.S,d.col,7,'BEP '+fmt(r.bep,1)+'亿',sh>70?-110:10,-10);
    stamp(s,660,'教案数据 + 授课假设');
    kv(kp,[['可变成本 / 固定成本',fmt(sp.v,1)+' / '+fmt(sp.f,1)+'亿','b'],['盈亏平衡销售额',fmt(r.bep,1)+'亿','m'],['安全边际率',pct(r.mos),'g'],['DOL',fmt(r.dol,2)+'倍','r']]);
    ins.innerHTML='<p class="a">同样的 '+d.n+', 같은 숫자(급여 '+fmt(d.L,1)+'亿）时，将工资视为固定成本的比例为 '+sh+'设为%时，盈亏平衡销售额为 '+fmt(r.bep,1)+'亿，DOL 为 '+fmt(r.dol,2)+'倍。用经济学的话说，正式员工接近短期内难以削减的「固定投入」，兼职接近可立即调整的「可变投入」。仅一个假设就会改变结论，所以报告中应先写明假设。</p>';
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
var SCN={base:{n:'基础状态',w:0,s:0},wage:{n:'① 人工成本上涨15%',w:0.15,s:0},foreign:{n:'② 因外国人流入仅上涨5%',w:0.05,s:0},ai:{n:'③ AI·机器人自动化（薪资节省40%）',w:0,s:0.4}};
function scen(d,key,w,s){var sc=SCN[key]||{w:w||0,s:s||0};w=w==null?sc.w:w;s=s==null?sc.s:s;var oi0=d.S-d.cogs-d.sga;var dep=d.dep*(s/0.4);var oi=oi0-d.L*((1+w)*(1-s)-1)-dep;return {oi0:oi0,oi:oi,dep:dep,wage:d.L*(1+w)*(1-s)};}
window.COST.scen=scen;

/* ═════════ 7장 1단계: 세 가지 미래 — 업종별 영업이익 ═════════ */
W.scen=function(el,o){
  var key=o.key||'wage',sel=o.k||'svc',c=ctrl(el);
  radio(c,'情景',[['wage','① 人工成本 +15%'],['foreign','② 外国人缓冲 +5%'],['ai','③ AI自动化']],key,function(k){key=k;draw();});
  var c2=ctrl(el);radio(c2,'需要查看成本结构的行业',IND.map(function(d){return [d.k,d.n];}),sel,function(k){sel=k;draw();});
  var s=svg(el,660,330,'各情景下六大行业营业利润：基础状态与情景柱状图'),s2=svg(el,660,150,'所选行业的固定成本与可变成本构成：基础状态与情景'),ins=out(el);
  function draw(){
    s.innerHTML='';var x0=150,sc=440/60;
    E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s);
    IND.forEach(function(d,i){var r=scen(d,key),y=26+i*46;
      E('rect',{x:x0,y:y,width:r.oi0*sc,height:16,fill:'#c9d1da'},s);E('rect',{x:x0,y:y+18,width:Math.max(1,r.oi*sc),height:16,fill:r.oi>=r.oi0?C.g:C.r},s);
      tx(s,x0-8,y+22,d.n,{'font-size':12,'text-anchor':'end','font-weight':d.k===sel?700:400});
      tx(s,x0+r.oi0*sc+5,y+13,fmt(r.oi0,1),{'font-size':11,fill:C.mu});tx(s,x0+r.oi*sc+5,y+31,fmt(r.oi,2)+' ('+((r.oi/r.oi0-1)*100>0?'+':'')+fmt((r.oi/r.oi0-1)*100,1)+'%)',{'font-size':11,'font-weight':700,fill:r.oi>=r.oi0?C.g:C.r});});
    E('rect',{x:x0,y:306,width:14,height:12,fill:'#c9d1da'},s);tx(s,x0+20,316,'基础营业利润',{'font-size':11});E('rect',{x:x0+130,y:306,width:14,height:12,fill:C.r},s);tx(s,x0+150,316,SCN[key].n+' 之后（亿韩元）',{'font-size':11});
    stamp(s,660,'教案情景数据');
    var d=K.indBy(sel),r=scen(d,key);
    /* 가정 B(급여 = 변동비)로 비용을 칠해 비용 구조가 어떻게 옮겨 가는지 */
    var v0=d.v+d.L,f0=d.f-d.L,v1=v0-d.L+r.wage,f1=f0+r.dep,tot=Math.max(v0+f0,v1+f1);s2.innerHTML='';
    [[0,'基础状态',v0,f0],[1,SCN[key].n,v1,f1]].forEach(function(b){var y=14+b[0]*56,wv=b[2]/tot*300,wf=b[3]/tot*300;tx(s2,6,y+22,b[1],{'font-size':12,'font-weight':700});
      E('rect',{x:220,y:y,width:wv,height:32,fill:C.vc},s2);E('rect',{x:220+wv,y:y,width:wf,height:32,fill:C.fc},s2);
      tx(s2,224,y+21,'可变 '+fmt(b[2],1),{'font-size':11,fill:'#fff','font-weight':700});if(wf>60)tx(s2,224+wv,y+21,'固定 '+fmt(b[3],1),{'font-size':11,fill:'#fff','font-weight':700});
      tx(s2,224+wv+wf,y+21,' 고정비 비중 '+fmt(b[3]/(b[2]+b[3])*100,1)+'%',{'font-size':11,fill:C.fc,'font-weight':700});});
    stamp(s2,660,'以假设B着色');
    ins.innerHTML='<p class="'+(key==='ai'?'g':'r')+'">'+(key==='wage'?'工资上涨15%时，人工密集的服务业（−47.0%）和餐饮业（−41.7%）波动最大。采购后销售的流通业以−12.9%保持稳定。价格（工资）上升时，生产相同数量所需的整条成本曲线都会向上移动。':
      key==='foreign'?'如果工资涨幅降至5%，冲击将减少为原来的三分之一。但教材指出，熟练岗位（面包师、一线技术工人）不易被替代——这意味着即便同为「劳动」，也存在难以互相替代的投入。':
      '如果将 40% 的工资改用机器替代,即使折旧(固定成本)增加,所有行业的营业利润也会上升。在下方的柱状图中 '+d.n+'可以看到成本正从可变成本（人力）转向固定成本（机器）——用经济学的话说，就是用资本替代了劳动。')+'</p>';
  }
  draw();
};

/* ═════════ 7장 2단계: 자동화의 경계 — 손익분기를 같게 만드는 절감률 s* ═════════ */
W.sstar=function(el,o){
  var s=o.s==null?40:o.s,dep=o.dep||6.5,m=o.m==null?0:o.m,as=o.assume||'B',c=ctrl(el);
  slider(c,'人工费节省率 s',0,60,1,s,function(v){s=v;draw();return v+'%';});
  radio(c,'年度折旧',[[6.5,'6.5亿（投资32.5亿）'],[13,'13亿（两倍）']],dep,function(v){dep=v;draw();});
  var c2=ctrl(el);slider(c2,'经济景气 — 销售额变化',-30,10,1,m,function(v){m=v;draw();return (v>0?'+':'')+v+'%';});
  radio(c2,'人工费',[['B','假设B（变动）'],['A','假设A（固定）']],as,function(v){as=v;draw();});
  var sv=svg(el,660,330,'按人工费节省率计算的自动化后盈亏平衡销售额与自动化前盈亏平衡'),kp=H('div',null,null,el),ins=out(el);
  function calc(si){var L=45,S=200;if(as==='B'){var v0=128,f0=53;return {b0:f0/((S-v0)/S),b1:(f0+dep)/((S-(v0-si*L))/S),cm0:S-v0,f0:f0,cm1:S-v0+si*L,f1:f0+dep,star:dep*(S-v0)/(f0*L)};}
    var v=83,f=98;return {b0:f/((S-v)/S),b1:(f-si*L+dep)/((S-v)/S),cm0:S-v,f0:f,cm1:S-v,f1:f-si*L+dep,star:dep/L};}
  function draw(){
    var r=calc(s/100),P=plane(sv,{w:660,h:330,x0:0,x1:60,y0:100,y1:200,xt:[0,10,20,30,40,50,60],yt:[100,125,150,175,200],xf:function(v){return v+'%';},xl:'人工费节省率 s',yl:'盈亏平衡销售额（亿韩元）'});
    var st=r.star*100;
    if(st<60)E('rect',{x:P.X(0),y:P.Y(200),width:P.X(st)-P.X(0),height:P.Y(100)-P.Y(200),fill:'#fcebea'},sv);
    hline(P,r.b0,C.mu,'6 4');tx(sv,P.X(42),P.Y(r.b0)-6,'自动化前 '+fmt(r.b0,1)+'亿',{'font-size':12,fill:C.mu,'font-weight':700});
    curve(P,function(x){return calc(x/100).b1;},0,60,C.r,{wd:3.5});
    if(st<=60){vline(P,st,C.k);tx(sv,P.X(st)+6,P.Y(195),'s* = '+fmt(st,1)+'%',{'font-size':13,'font-weight':700});tx(sv,P.X(1),P.Y(103),'此区间：自动化会加大风险',{'font-size':11,fill:C.r,'font-weight':700});}
    vline(P,s,C.g,'2 4');dot(P,s,r.b1,C.r,6,fmt(r.b1,1)+'亿');
    stamp(sv,660,'教案 ② 制造业假设');
    var k=1+m/100,S=200*k,oi0=r.cm0*k-r.f0,oi1=r.cm1*k-r.f1;
    kv(kp,[['临界节省率 s*',fmt(st,1)+'%','m'],['自动化后盈亏平衡',fmt(r.b1,1)+'亿',r.b1<r.b0?'g':'r'],['销售额 '+fmt(S,0)+'亿时自动化前的利润',fmt(oi0,1)+'亿','b'],['相同销售额，自动化后的利润',fmt(oi1,1)+'亿',oi1>=oi0?'g':'r']]);
    ins.innerHTML='<p class="'+(r.b1<r.b0?'g':'r')+'">'+(as==='B'?'假设B（人工费 = 变动成本）':'假设A（人工费 = 固定成本）')+'时临界点为 s* = '+fmt(st,1)+'%。节减率 '+s+'%为 '+(s/100>r.star?'由于高于临界值,盈亏平衡点下降(变得安全)。':'由于低于临界值,增加的折旧无法被覆盖,盈亏平衡点上升(风险增加)。')+
      ' 销售额为 '+(m>0?'+':'')+m+'当%时，自动化工厂的利润为 '+fmt(oi1,1)+'亿，未自动化的工厂为 '+fmt(oi0,1)+'亿。教材讨论中的「回旋镖」仅在节省效果不及折旧时才会出现。</p>';
  }
  draw();
};

/* ═════════ 8장 1단계: 장기평균비용 — 매장 크기를 고를 수 있다면 ═════════ */
var PL=[{n:'外卖小型店',s:0.5,e:1.05,col:'#a35c00'},{n:'咖啡馆 Koi（当前）',s:1,e:1.0,col:'#c9302c'},{n:'二楼扩建',s:1.5,e:0.94,col:'#9b3fb5'},{n:'大型门店',s:2,e:0.9,col:'#1e55c8'},{n:'烘焙工坊大型店',s:3,e:1.0,col:'#0b7a86'}];
function srac(p,q){var F=300000*Math.pow(p.s,0.85);return F/q+p.e*CAFE.AVC(q/p.s);}
function lrac(q){var m=Infinity,b=0;PL.forEach(function(p,i){var v=srac(p,q);if(v<m){m=v;b=i;}});return {v:m,i:b};}
window.COST.lrac=lrac;window.COST.PL=PL;window.COST.srac=srac;
W.lrac=function(el,o){
  var q=o.q||200,show=o.show==null?true:o.show,c=ctrl(el);
  slider(c,'Daily customers (cups sold)',40,700,10,q,function(v){q=v;draw();return v+'杯';});
  var c2=ctrl(el);var lb=btn(c2,'查看长期平均成本（下方曲线）',function(){show=!show;lb.setAttribute('aria-pressed',show?'true':'false');draw();},show);
  var s=svg(el,660,340,'按门店规模划分的短期平均成本曲线与长期平均成本曲线'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:700,y0:2500,y1:6000,xt:[0,100,200,300,400,500,600,700],yt:[2500,3000,3500,4000,4500,5000,5500,6000],xl:'Cups sold per day (q)',yl:'Average cost per cup (KRW)'});
    PL.forEach(function(p){curve(P,function(x){return srac(p,x);},Math.max(15,p.s*40),Math.min(700,p.s*330),p.col,{wd:2,dash:'5 4'});});
    if(show)curve(P,function(x){return lrac(x).v;},40,700,C.k,{wd:4,n:200});
    var L=lrac(q),best=PL[L.i];vline(P,q);dot(P,q,L.v,best.col,7,best.n);
    legend(P,PL.map(function(p){return [p.n,p.col,'5 4'];}).concat(show?[['长期平均成本 LRAC',C.k]]:[]),470,40);
    stamp(s,660,'说明用模型 · 非实际数据');
    var cur=srac(PL[1],q);
    kv(kp,[['最便宜的店铺规模',best.n,'m'],['当时每杯的平均成本',won(L.v),'g'],['若按当前门店模式',won(cur),cur>L.v+1?'r':'g'],['长期可节省的部分',won(cur-L.v),'a']]);
    ins.innerHTML='<p class="m">顾客每天 '+q+'杯时 '+best.n+'最便宜。长期来看，店铺规模（固定成本）也可以选择，因此把各规模短期曲线中最低的部分连起来的「下包络线」就是长期平均成本。'+
      (q<300?'左侧曲线下降的区间是规模经济（规模越大，每杯成本越低）。':q<480?'这里接近外壳的底部。在此处即使扩大规模，每杯成本也几乎不再下降。':'右侧曲线回升的区间是规模不经济（规模过大，管理变得困难）。')+'</p>';
  }
  draw();
};

/* ═════════ 8장 2단계: 매몰비용은 무시, 미래만 — 회수기간과 NPV ═════════ */
W.npv=function(el,o){
  var I=32.5,sv=o.sv||18,yr=o.yr||5,r=o.r==null?10:o.r,sunk=false,c=ctrl(el);
  slider(c,'年度人工费节省额（亿）',0,30,0.5,sv,function(v){sv=v;draw();return fmt(v,1)+'亿';});
  slider(c,'设备使用年限',1,10,1,yr,function(v){yr=v;draw();return v+'年';});
  var c2=ctrl(el);slider(c2,'Discount rate (cost of capital)',0,20,1,r,function(v){r=v;draw();return v+'%';});
  var sb=btn(c2,'也试试加入去年的可行性调研费用2亿',function(){sunk=!sunk;sb.setAttribute('aria-pressed',sunk?'true':'false');draw();},false);
  var s=svg(el,660,340,'Bars showing the present value of each year\'s savings and the investment amount'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var af=0,pv=[];for(var t=1;t<=yr;t++){var f=1/Math.pow(1+r/100,t);af+=f;pv.push(sv*f);}
    var npv=sv*af-I,pb=sv>0?I/sv:Infinity;s.innerHTML='';
    var H0=180,sc=140/Math.max(I*0.5,sv),bw=Math.min(52,440/(yr+1));
    E('line',{x1:40,x2:640,y1:H0,y2:H0,stroke:C.k},s);
    E('rect',{x:60,y:H0,width:bw,height:I*sc*0.5,fill:C.r},s);tx(s,60,H0-6,'投资 −32.5',{'font-size':11,fill:C.r,'font-weight':700});
    if(sunk){E('rect',{x:60+bw+6,y:H0,width:bw*0.6,height:2*sc*0.5,fill:'#c9d1da',stroke:C.mu,'stroke-dasharray':'3 3'},s);tx(s,60+bw+6,H0+30,'调研费2（已支出）',{'font-size':10,fill:C.mu});}
    pv.forEach(function(v,i){var x=60+(i+1.6)*(bw+8);E('rect',{x:x,y:H0-v*sc,width:bw,height:v*sc,fill:C.g},s);tx(s,x,H0-v*sc-5,fmt(v,1),{'font-size':11,fill:C.g,'font-weight':700});tx(s,x+4,H0+16,(i+1)+'年',{'font-size':11});});
    tx(s,10,22,'绿色 = 每年节省额折算为现值的金额（亿韩元）· 红色 = 今日投入金额（按一半比例绘制）',{'font-size':11,fill:C.mu});
    stamp(s,660,'教案 ② 简单计算');
    kv(kp,[['年金现值系数',fmt(af,4),'b'],['净现值 NPV',fmt(npv,2)+'亿',npv>=0?'g':'r'],['Payback period',isFinite(pb)?fmt(pb,2)+'年':'—','a'],['判断',npv>=0?'投资（NPV > 0）':'暂缓（NPV < 0）',npv>=0?'g':'r']]);
    ins.innerHTML='<p class="'+(npv>=0?'g':'r')+'">NPV = '+fmt(sv,1)+' × '+fmt(af,4)+' − 32.5 = '+fmt(npv,2)+'亿。'+(sunk?'即使加入2亿调研费，NPV也不变。已经花掉、无法收回的钱（沉没成本）不会改变「做还是不做」的决定。「已经花了2亿，所以必须做」是一个陷阱。':'经济学中的「成本」只计算未来将放弃的部分。请用右侧按钮加入已经花费的调查费用看看。')+' 这是扣除税费、维护费和残值后的简单计算。</p>';
  }
  draw();
};


/* ═════════ 표지 써머리 노트의 작은 그래프 (정확한 값으로 그림) ═════════ */
W.notegraph=function(el,o){
  var k=o.k||'all',w=440,h=170,s=svg(el,w,h,'总结笔记图表');
  function pl(c){return plane(s,Object.assign({w:w,h:h,l:40,r:10,t:16,b:24},c));}
  function lab(t,x,y,col){tx(s,x,y,t,{'font-size':11,fill:col,'font-weight':700});}
  var P,qa=CAFE.atcMin();
  if(k==='profit'){s.innerHTML='';var it=[['销售额',80,C.b],['账面成本',70,C.r],['Accounting profit',10,C.g],['Opportunity value given up',11,C.a],['经济利润',-1,C.r]];
    it.forEach(function(x,i){var y=8+i*31,bw=Math.abs(x[1])*3.4;E('rect',{x:120,y:y,width:Math.max(3,bw),height:22,rx:3,fill:x[2]},s);tx(s,6,y+16,x[0],{'font-size':12});tx(s,126+Math.max(3,bw),y+16,(x[1]>0?'':'−')+Math.abs(x[1])+'万',{'font-size':12,'font-weight':700,fill:x[2]});});return;}
  if(k==='tc'){P=pl({x0:0,x1:260,y0:0,y1:1000000,xl:'',yl:''});curve(P,function(){return CAFE.FC;},0,260,C.fc,{dash:'6 4',wd:2.5});curve(P,CAFE.VC,0,250,C.vc,{wd:2.5});curve(P,CAFE.TC,0,240,C.tc,{wd:3});
    lab('TC',P.X(236),P.Y(CAFE.TC(236))-4,C.tc);lab('VC',P.X(246),P.Y(CAFE.VC(246))+14,C.vc);lab('FC',P.X(240),P.Y(CAFE.FC)-6,C.fc);lab('杯数 q →',P.X(196),h-6,C.mu);return;}
  if(k==='curves'||k==='all'){P=pl({x0:0,x1:260,y0:0,y1:7000});curve(P,CAFE.AFC,45,260,C.afc,{dash:'5 4',wd:2});curve(P,CAFE.AVC,0,260,C.avc,{wd:2.5});curve(P,CAFE.ATC,45,260,C.atc,{wd:3});curve(P,CAFE.MC,0,232,C.mc,{wd:3});
    dot(P,100,1500,C.avc,4);dot(P,qa,CAFE.ATC(qa),C.atc,4);lab('MC',P.X(226),P.Y(6600),C.mc);lab('ATC',P.X(245),P.Y(3900)-6,C.atc);lab('AVC',P.X(240),P.Y(2600)-8,C.avc);lab('AFC',P.X(232),P.Y(1250)+14,C.afc);
    if(k==='all')lab('MC穿过两个底部',P.X(60),P.Y(6400),C.mu);return;}
  if(k==='cvp'){P=pl({x0:0,x1:260,y0:0,y1:1040000});curve(P,function(x){return 4000*x;},0,260,C.b,{wd:2.5});curve(P,function(x){return 300000+1500*x;},0,260,C.r,{wd:2.5});curve(P,function(){return 300000;},0,260,C.fc,{dash:'5 4',wd:1.5});
    vline(P,120,C.k);dot(P,120,480000,C.k,5,'BEP 120잔',-74,-8);lab('销售额线',P.X(200),P.Y(800000)-8,C.b);lab('总成本线',P.X(200),P.Y(600000)+16,C.r);return;}
  if(k==='ind'){s.innerHTML='';IND.forEach(function(d,i){var sp=K.split(d,'A'),r=K.cvp(d.S,sp.v,sp.f),y=6+i*26,bw=r.mos*700;E('rect',{x:120,y:y,width:bw,height:18,rx:3,fill:d.col},s);tx(s,114,y+14,d.n.replace('（防疫型）',''),{'font-size':12,'text-anchor':'end'});tx(s,124+bw,y+14,U.fmt(r.mos*100,1)+'%',{'font-size':12,'font-weight':700,fill:d.col});});tx(s,120,h-4,'安全边际率（假设 A）',{'font-size':11,fill:C.mu});return;}
  if(k==='dol'){P=pl({x0:-20,x1:20,y0:-130,y1:130});hline(P,0,C.rule,'0');vline(P,0,C.rule,'0');curve(P,function(x){return 6.16*x;},-20,20,C.r,{wd:3,n:2});curve(P,function(x){return 3.79*x;},-20,20,C.a,{wd:2.5,dash:'6 4',n:2});curve(P,function(x){return x;},-20,20,C.mu,{wd:1.5,dash:'1 4',n:2});
    lab('假设A 6.16倍',P.X(-19),P.Y(-118),C.r);lab('假设B 3.79倍',P.X(4),P.Y(60)+16,C.a);lab('销售额变化 →',P.X(10),h-6,C.mu);return;}
  if(k==='sstar'){P=pl({x0:0,x1:60,y0:110,y1:175});var f=function(x){return 59.5/((72+0.45*x)/200);};hline(P,147.2,C.mu,'5 4');curve(P,f,0,60,C.r,{wd:3});vline(P,19.6,C.k);lab('s* = 19.6%',P.X(21),P.Y(171),C.k);lab('自动化前 147.2亿',P.X(36),P.Y(147.2)-5,C.mu);lab('节省率 →',P.X(46),h-6,C.mu);return;}
  if(k==='lrac'){P=pl({x0:0,x1:700,y0:2900,y1:5500});K.PL.forEach(function(p){curve(P,function(x){return K.srac(p,x);},Math.max(15,p.s*40),Math.min(700,p.s*330),p.col,{wd:1.5,dash:'4 3'});});curve(P,function(x){return K.lrac(x).v;},40,700,C.k,{wd:3.5,n:160});lab('LRAC = 下包络线',P.X(380),P.Y(3700),C.k);return;}
  if(k==='practice'){P=pl({x0:0,x1:260,y0:-320000,y1:150000});hline(P,0,C.k,'0');hline(P,-300000,C.r,'4 4');curve(P,function(q){return 4000*q-CAFE.TC(q);},0,260,C.b,{wd:3});dot(P,200,100000,C.k,5,'P = MC：200杯',-90,-8);lab('关闭则为−30万',P.X(150),P.Y(-300000)-6,C.r);return;}
};

/* 조장 대결 판정: content의 calc.expr를 계산해 두 조장의 답과 비교 */
DUELS.expr=function(){var c=(window.PAGE&&PAGE.duel&&PAGE.duel.calc)||{};var v;try{v=Function('"use strict";return ('+c.expr+');')();}catch(e){v=NaN;}
  function same(a,b){return typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-9:String(a)===String(b);}
  return {fly:same(v,c.fly),robo:same(v,c.robo),report:String(c.fmt||'计算结果:{v}').replace(/\{v\}/g,'<b>'+v+'</b>')};};
})();

