/* 위젯 모음 1: 공용 도우미 + 카페 코이 비용 모형 + 6대 업종 자료 + 1~3장 (기회비용 · 손익 흐름 · 총비용 · 고저점법 · 평균비용 · 한계비용)
   외부 라이브러리 없음, 브라우저 저장소 사용 안 함. 모든 숫자는 설명용 예시값(카페 코이) 또는 교안 숫자(6대 업종). */
var W={},DUELS={};
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
function E(tag,at,par){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);if(par)par.appendChild(e);return e;}
function H(tag,cls,html,par){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(par)par.appendChild(e);return e;}
function svg(el,w,h,label){var wr=document.createElement('div');wr.className='svgwrap';el.appendChild(wr);var s=E('svg',{viewBox:'0 0 '+w+' '+h,width:'100%',role:'img','aria-label':label||'Hình minh họa'});s.style.maxWidth=w+'px';s.style.display='block';s.style.margin='0 auto';wr.appendChild(s);return s;}
function ctrl(el){return H('div','ctrl',null,el);}
function btn(par,label,on,pressed){var b=H('button','bt',label,par);b.type='button';if(pressed!=null)b.setAttribute('aria-pressed',pressed?'true':'false');b.onclick=function(){on(b);};return b;}
function radio(par,label,opts,cur,on){if(label)H('span','glabel',label,par);var bs=opts.map(function(o){return btn(par,o[1],function(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});on(o[0]);},o[0]===cur);});return bs;}
function slider(par,label,min,max,step,val,on){var g=H('span','group',null,par);H('span','glabel',label,g);var r=H('input',null,null,g);r.type='range';r.min=min;r.max=max;r.step=step;r.value=val;r.setAttribute('aria-label',label);var v=H('span','val','',g);function u(){v.textContent=on(+r.value)||'';}r.oninput=u;r.__u=u;Promise.resolve().then(u);return r;}
function out(el){var o=H('div','insight',null,el);o.setAttribute('aria-live','polite');return o;}
function tx(s,x,y,t,at){var e=E('text',Object.assign({x:x,y:y,'font-size':13,fill:'#16212b','font-family':'inherit'},at||{}),s);e.textContent=t;return e;}
var C={g:'#13733a',m:'#9b3fb5',r:'#c9302c',a:'#a35c00',b:'#1e55c8',k:'#16212b',mu:'#5b6874',rule:'#c9d1da',acc:'#9a5f1c',soft:'#eef2f6',fc:'#1e55c8',vc:'#13733a',tc:'#16212b',mc:'#c9302c',atc:'#9b3fb5',avc:'#13733a',afc:'#a35c00'};
function fmt(n,d){if(!isFinite(n))return '—';d=d==null?0:d;var s=Math.abs(n).toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return (n<0?'−':'')+s.join('.');}
function won(n){return fmt(Math.round(n))+'won';}
function man(n,d){return fmt(n/10000,d==null?1:d).replace(/\.0$/,'')+' vạn won';}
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
  {k:'mfg',n:'Ngành sản xuất',S:200,cogs:145,sga:36,L:45,v:83,f:98,dep:6.5,col:'#1e55c8',note:'Chi phí nhân công và khấu hao thiết bị nhà máy là chi phí cố định trong giá vốn hàng bán'},
  {k:'svc',n:'Ngành dịch vụ (kiểu phòng dịch)',S:120,cogs:18,sga:82.2,L:62,v:18,f:82.2,dep:4.5,col:'#9b3fb5',note:'Lương kỹ thuật viên hiện trường chiếm 75% chi phí bán hàng và quản lý'},
  {k:'ret',n:'Ngành phân phối',S:350,cogs:309.7,sga:26.3,L:12,v:309.7,f:26.3,dep:1.8,col:'#13733a',note:'Mua hàng về bán lại nên giá vốn hàng bán chiếm 88,5%'},
  {k:'fnb',n:'Ngành ăn uống',S:40,cogs:15.2,sga:19.4,L:15,v:15.2,f:19.4,dep:1.2,col:'#c9302c',note:'Tiền thuê mặt bằng và lương phục vụ, bếp chiếm 75% chi phí bán hàng quản lý'},
  {k:'bak',n:'Tiệm bánh',S:80,cogs:34,sga:34.4,L:28,v:34,f:34.4,dep:2.5,col:'#a35c00',note:'Chi phí nguyên liệu bột mì, bơ và lương thợ làm bánh đều lớn'},
  {k:'it',n:'Dịch vụ CNTT',S:160,cogs:12.8,sga:114.4,L:85,v:12.8,f:114.4,dep:10,col:'#0b7a86',note:'Gần như không có chi phí sản xuất, phần lớn là lương của lập trình viên'}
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
  var s=svg(el,640,300,'Sổ sách một ngày của quán cà phê Koi: thanh doanh thu, chi phí hiện hữu, lợi nhuận kế toán, chi phí ngầm định, lợi nhuận kinh tế'),kp=H('div',null,null,el),ins=out(el);
  slider(c,'Tiền lương chủ quán từ bỏ (vạn won/tháng)',0,600,10,wage,function(v){wage=v;draw();return fmt(v)+' vạn won';});
  slider(c,'Lãi suất (%/năm) của khoản đầu tư 1 trăm 2 triệu won',0,8,0.5,rate,function(v){rate=v;draw();return fmt(v,1)+'%';});
  function draw(){
    var rev=200*CAFE.P,exp=CAFE.TC(200),acc=rev-exp,impW=wage*10000/30,impI=inv*10000*rate/100/365,imp=impW+impI,eco=acc-imp;
    s.innerHTML='';var items=[['Doanh thu (200 ly × 4.000 won)',rev,C.b],['Chi phí hiện hữu (khoản tiền ghi trong sổ sách)',exp,C.r],['Lợi nhuận kế toán = Doanh thu − Chi phí hiện hữu',acc,C.g],['Chi phí ngầm định (lương và lãi bị từ bỏ)',imp,C.a],['Lợi nhuận kinh tế = Lợi nhuận kế toán − Chi phí ngầm',eco,eco>=0?C.g:C.r]];
    var mx=rev,x0=330,wd=280;
    items.forEach(function(it,i){var y=28+i*52,w=Math.abs(it[1])/mx*wd;E('rect',{x:x0,y:y,width:Math.max(2,w),height:30,rx:4,fill:it[2],opacity:i===4||i===2?1:.85},s);tx(s,6,y+20,it[0],{'font-size':13,'font-weight':i===4?700:400});tx(s,x0+w+6>590?x0+w-110:x0+w+6,y+20,man(it[1]),{'font-size':13,'font-weight':700,fill:x0+w+6>590?'#fff':it[2]});});
    stamp(s,640,'Giá trị ví dụ');
    kv(kp,[['Lợi nhuận kế toán (một ngày)',man(acc),'g'],['Chi phí ngầm định (mỗi ngày)',man(imp),'a'],['Lợi nhuận kinh tế (một ngày)',man(eco),eco>=0?'g':'r'],['Tiền lương bị bỏ qua trong một ngày',man(impW),'m']]);
    ins.innerHTML=eco>=0?'<p class="g">Sổ sách cũng có lãi, mà nhìn theo kinh tế học cũng là có lãi. Quán cà phê mỗi ngày kiếm được hơn số tiền ông chủ nhận khi đi làm công ty '+man(eco)+' còn lại nhiều hơn.</p>':
      '<p class="r">Sổ sách cho thấy mỗi ngày '+man(acc)+' có lãi, nhưng tiền lương và lãi mà chủ tiệm từ bỏ ('+man(imp)+') rồi trừ đi, một ngày '+man(-eco)+' lỗ. Trong kinh tế học, khoản này cũng được tính là “chi phí”, nên lợi nhuận kinh tế là âm.</p>';
  }
  draw();
};

/* ═════════ 1장 2단계: 손익계산서 다섯 단계 (폭포 그림) + 경제학 눈으로 색칠 ═════════ */
W.isflow=function(el,o){
  var c=ctrl(el),cur=o.k||'cafe',eye=!!o.eye;
  var opts=[['cafe','Quán cà phê Koi (một ngày, vạn won)']].concat(IND.map(function(d){return [d.k,d.n];}));
  radio(c,'Ngành',opts,cur,function(k){cur=k;draw();});
  var c2=ctrl(el);var eb=btn(c2,'Tô màu theo góc nhìn kinh tế học (Chi phí cố định · Chi phí biến đổi)',function(){eye=!eye;eb.setAttribute('aria-pressed',eye?'true':'false');draw();},eye);
  var s=svg(el,660,330,'Biểu đồ thác nước báo cáo kết quả kinh doanh: từ doanh thu trừ giá vốn và chi phí bán hàng quản lý để ra lợi nhuận hoạt động'),ins=out(el);
  function data(){if(cur==='cafe')return {n:'Quán cà phê Koi',S:80,cogs:30,sga:40,cv:30,cf:0,sv:10,sf:30,u:' vạn won'};
    var d=indBy(cur);var cv=d.k==='mfg'?65:d.cogs,cf=d.cogs-cv,sv=d.k==='mfg'?18:0,sf=d.sga-sv;return {n:d.n,S:d.S,cogs:d.cogs,sga:d.sga,cv:cv,cf:cf,sv:sv,sf:sf,u:'trăm triệu won'};}
  function draw(){
    var d=data(),gp=d.S-d.cogs,oi=gp-d.sga;s.innerHTML='';
    var bars=[['Doanh thu thuần',0,d.S,C.b,'Tổng số lượng bán × Đơn giá bán'],['− Giá vốn hàng bán',gp,d.S,null,'Số tiền chi trực tiếp để làm ra (hoặc mua về) sản phẩm'],['= Lợi nhuận gộp',0,gp,C.k,'Doanh thu − Giá vốn hàng bán'],['− Chi phí bán hàng và quản lý',oi,gp,null,'Chi phí vận hành như lương, tiền thuê mặt bằng, quảng cáo'],['= Lợi nhuận hoạt động',0,oi,C.g,'Lợi nhuận gộp − Chi phí bán hàng và quản lý']];
    var X0=70,BW=92,GAP=26,H0=270,top=62,sc=(H0-top)/d.S;
    E('line',{x1:40,x2:640,y1:H0,y2:H0,stroke:C.k},s);
    bars.forEach(function(b,i){var x=X0+i*(BW+GAP),y1=H0-b[2]*sc,y0=H0-b[1]*sc;
      if(b[3]){E('rect',{x:x,y:y1,width:BW,height:Math.max(1,y0-y1),rx:3,fill:b[3]},s);}
      else{var isC=i===1,vv=isC?d.cv:d.sv,ff=isC?d.cf:d.sf;var hv=vv*sc,hf=ff*sc;
        if(eye){E('rect',{x:x,y:y1,width:BW,height:hf,fill:C.fc,opacity:.85},s);E('rect',{x:x,y:y1+hf,width:BW,height:hv,fill:C.vc,opacity:.85},s);
          if(hf>16)tx(s,x+4,y1+14,'Cố định '+fmt(ff,1),{'font-size':11,fill:'#fff','font-weight':700});if(hv>16)tx(s,x+4,y1+hf+14,'Biến đổi '+fmt(vv,1),{'font-size':11,fill:'#fff','font-weight':700});}
        else E('rect',{x:x,y:y1,width:BW,height:Math.max(1,y0-y1),rx:3,fill:C.r,opacity:.8},s);}
      tx(s,x+BW/2,H0+18,b[0],{'font-size':12,'text-anchor':'middle','font-weight':700});
      var val=i===1?d.cogs:i===3?d.sga:b[2];tx(s,x+BW/2,y1-6,fmt(val,1)+' ('+fmt(val/d.S*100,1)+'%)',{'font-size':12,'text-anchor':'middle',fill:C.k});
      if(i<4)E('line',{x1:x+BW,x2:x+BW+GAP,y1:H0-(i===0?d.S:i===1?gp:i===2?gp:oi)*sc,y2:H0-(i===0?d.S:i===1?gp:i===2?gp:oi)*sc,stroke:C.mu,'stroke-dasharray':'3 3'},s);});
    tx(s,10,22,d.n+' · Đơn vị '+d.u+' · Số trong ngoặc là % so với doanh thu',{'font-size':12,fill:C.mu});
    if(eye){E('rect',{x:420,y:296,width:14,height:14,fill:C.fc},s);tx(s,440,308,'Chi phí cố định',{'font-size':12,fill:C.fc,'font-weight':700});E('rect',{x:500,y:296,width:14,height:14,fill:C.vc},s);tx(s,520,308,'Chi phí biến đổi (giả định A)',{'font-size':12,fill:C.vc,'font-weight':700});}
    stamp(s,660,cur==='cafe'?'Giá trị ví dụ':'Số liệu ví dụ giáo án');
    var fv=d.cf+d.sf,vv=d.cv+d.sv;
    ins.innerHTML='<p class="'+(eye?'m':'b')+'">'+(eye?d.n+'chi phí của '+fmt(fv+vv,1)+' trong đó chi phí cố định '+fmt(fv,1)+'('+fmt(fv/(fv+vv)*100,0)+'%). Kế toán chia chi phí theo “dùng vào đâu (giá vốn·chi phí bán hàng quản lý)”, còn kinh tế học và kế toán quản trị chia lại theo “bán càng nhiều thì tăng hay không (biến đổi·cố định)”. Cùng một con số, cách cắt khác nhau.':
      d.n+'tỷ suất lợi nhuận gộp của '+fmt(gp/d.S*100,1)+'%, tỷ suất lợi nhuận hoạt động là '+fmt(oi/d.S*100,1)+'%. Hãy dùng nút “Tô màu theo góc nhìn kinh tế học” ở trên để tô lại cùng khoản chi phí thành chi phí cố định và chi phí biến đổi.')+'</p>';
  }
  draw();
};

/* ═════════ 2장 1단계: 총비용 = 고정비 + 변동비 ═════════ */
W.tc=function(el,o){
  var q=o.q||120,c=ctrl(el);
  var s=svg(el,660,340,'Đường tổng chi phí, chi phí cố định và chi phí biến đổi của quán cà phê Koi'),kp=H('div',null,null,el),ins=out(el);
  slider(c,'Số ly bán ra mỗi ngày q',0,260,1,q,function(v){q=v;draw();return v+'ly';});
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:1100000,xt:[0,50,100,150,200,250],yt:[0,200000,400000,600000,800000,1000000],yf:function(v){return fmt(v/10000)+' vạn';},xl:'Số ly bán ra mỗi ngày (q)',yl:'Chi phí mỗi ngày (won)'});
    curve(P,function(){return CAFE.FC;},0,260,C.fc,{dash:'8 5'});curve(P,CAFE.VC,0,260,C.vc);curve(P,CAFE.TC,0,260,C.tc,{wd:3.5});
    vline(P,q);dot(P,q,CAFE.TC(q),C.tc,6,'Tổng chi phí');dot(P,q,CAFE.VC(q),C.vc,5,'Chi phí biến đổi',8,16);dot(P,q,CAFE.FC,C.fc,5);
    E('line',{x1:P.X(q)+14,x2:P.X(q)+14,y1:P.Y(CAFE.VC(q)),y2:P.Y(CAFE.TC(q)),stroke:C.fc,'stroke-width':3},s);
    legend(P,[['Tổng chi phí TC = FC + VC',C.tc],['Chi phí biến đổi VC',C.vc],['Chi phí cố định FC (300.000 won, kể cả khi bán 0 ly)',C.fc,'8 5']],80,40);
    stamp(s,660,'Mô hình minh họa · Không phải dữ liệu thực');
    kv(kp,[['Chi phí cố định FC',won(CAFE.FC),'b'],['Chi phí biến đổi VC',won(CAFE.VC(q)),'g'],['Tổng chi phí TC',won(CAFE.TC(q)),'m'],['FC chiếm trong tổng chi phí',pct(CAFE.FC/CAFE.TC(q),0),'a']]);
    ins.innerHTML='<p class="g">'+(q===0?'Dù không bán ly nào, vẫn phải trả 300.000 won chi phí cố định. Đó là lý do đường tổng chi phí không xuất phát từ 0 mà từ 300.000.':
      q+'Nếu bán ly thì chi phí biến đổi '+won(CAFE.VC(q))+' + Chi phí cố định 300,000 won = Tổng chi phí '+won(CAFE.TC(q))+'. Thanh dọc màu xanh (phần chi phí cố định) có độ dài không đổi dù số ly thay đổi.')+'</p>';
  }
  draw();
};
/* 조별발표용: 잔 수별 비용 쌓은 막대 */
W.costbar=function(el,o){
  var qs=[50,100,150,200,250],sel=3,s=svg(el,640,300,'Biểu đồ cột xếp chồng chi phí cố định và chi phí biến đổi theo số ly'),ins=out(el);
  function draw(){s.innerHTML='';var mx=1000000,H0=250,sc=200/mx;E('line',{x1:50,x2:620,y1:H0,y2:H0,stroke:C.k},s);
    qs.forEach(function(q,i){var x=80+i*106,hf=CAFE.FC*sc,hv=CAFE.VC(q)*sc;
      var g=E('g',{tabindex:0,role:'button','aria-label':q+'Thanh số ly: chi phí cố định 30 vạn won, chi phí biến đổi '+man(CAFE.VC(q))},s);g.style.cursor='pointer';
      E('rect',{x:x,y:H0-hf,width:64,height:hf,fill:C.fc,opacity:i===sel?1:.55},g);E('rect',{x:x,y:H0-hf-hv,width:64,height:hv,fill:C.vc,opacity:i===sel?1:.55},g);
      tx(g,x+32,H0+18,q+'ly',{'text-anchor':'middle','font-size':12,'font-weight':700});tx(g,x+32,H0-hf-hv-6,man(CAFE.TC(q),0),{'text-anchor':'middle','font-size':11});
      g.addEventListener('click',function(){sel=i;draw();});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();sel=i;draw();}});});
    E('rect',{x:60,y:12,width:14,height:14,fill:C.fc},s);tx(s,80,24,'Chi phí cố định',{'font-size':12,fill:C.fc,'font-weight':700});E('rect',{x:140,y:12,width:14,height:14,fill:C.vc},s);tx(s,160,24,'Chi phí biến đổi',{'font-size':12,fill:C.vc,'font-weight':700});
    stamp(s,640,'Giá trị ví dụ');var q=qs[sel];
    ins.innerHTML='<p class="b">'+q+'ly: chi phí cố định '+man(CAFE.FC,0)+'(phần xanh dưới, luôn cùng độ cao) + chi phí biến đổi '+man(CAFE.VC(q))+'(phần xanh lá phía trên) = '+man(CAFE.TC(q))+'. Chia theo từng ly thì '+won(CAFE.ATC(q))+'nhé. Hãy nhấn vào thanh để xem.</p>';}
  draw();
};

/* ═════════ 2장 2단계: 혼합원가 쪼개기 — 고저점법 vs 모든 점(회귀) ═════════ */
W.highlow=function(el,o){
  var SETS={pdf:{n:'Giáo án Chi phí điện nhà máy 6 tháng',x:[100,140,120,160,180,130],y:[520,640,580,700,760,610],xl:'Thời gian vận hành',yl:'Chi phí điện',u:'',x0:80,x1:200,y0:400,y1:820},
            cafe:{n:'Tiền điện quán cà phê Koi 8 tuần (giá trị ví dụ)',x:[900,1100,1250,1400,1000,1500,1300,1150],y:[13.6,14.4,15.9,16.3,14.2,18.9,16.0,15.0],xl:'Số ly bán trong tuần',yl:'Tiền điện (vạn won)',u:' vạn won',x0:800,x1:1600,y0:10,y1:21}};
  var cur=o.set||'pdf',pick=[],c=ctrl(el);
  radio(c,'Dữ liệu',[['pdf','Chi phí điện giáo án'],['cafe','Tiền điện quán cà phê (có nhiễu)']],cur,function(k){cur=k;pick=[];draw();});
  var c2=ctrl(el);btn(c2,'Xóa lựa chọn',function(){pick=[];draw();});
  var s=svg(el,660,340,'Biểu đồ phân tán chi phí hỗn hợp, đường cao-thấp và đường hồi quy'),kp=H('div',null,null,el),ins=out(el);
  function fit(xs,ys){var n=xs.length,mx=0,my=0;for(var i=0;i<n;i++){mx+=xs[i];my+=ys[i];}mx/=n;my/=n;var sxy=0,sxx=0;for(i=0;i<n;i++){sxy+=(xs[i]-mx)*(ys[i]-my);sxx+=(xs[i]-mx)*(xs[i]-mx);}var b=sxy/sxx;return {b:b,a:my-b*mx};}
  function draw(){
    var d=SETS[cur],n=d.x.length,hi=0,lo=0;for(var i=1;i<n;i++){if(d.x[i]>d.x[hi])hi=i;if(d.x[i]<d.x[lo])lo=i;}
    var hb=(d.y[hi]-d.y[lo])/(d.x[hi]-d.x[lo]),ha=d.y[lo]-hb*d.x[lo],rg=fit(d.x,d.y);
    var P=plane(s,{w:660,h:340,x0:d.x0,x1:d.x1,y0:d.y0,y1:d.y1,xt:cur==='pdf'?[80,100,120,140,160,180,200]:[800,1000,1200,1400,1600],yt:cur==='pdf'?[400,500,600,700,800]:[10,12,14,16,18,20],xl:d.xl,yl:d.yl});
    curve(P,function(x){return rg.a+rg.b*x;},d.x0,d.x1,C.m,{wd:2.5,dash:'2 0'});curve(P,function(x){return ha+hb*x;},d.x0,d.x1,C.a,{wd:2.5,dash:'8 5'});
    var pk=null;if(pick.length===2){var i0=pick[0],i1=pick[1];pk={b:(d.y[i1]-d.y[i0])/(d.x[i1]-d.x[i0])};pk.a=d.y[i0]-pk.b*d.x[i0];curve(P,function(x){return pk.a+pk.b*x;},d.x0,d.x1,C.b,{wd:2});}
    d.x.forEach(function(x,i){var on=pick.indexOf(i)>=0,ext=i===hi||i===lo;var g=E('g',{tabindex:0,role:'button','aria-label':'điểm '+(i+1)+': '+d.xl+' '+x+', '+d.yl+' '+d.y[i]},s);g.style.cursor='pointer';
      E('circle',{cx:P.X(x),cy:P.Y(d.y[i]),r:on?9:7,fill:on?C.b:ext?C.a:'#fff',stroke:C.k,'stroke-width':2},g);
      function f(){var j=pick.indexOf(i);if(j>=0)pick.splice(j,1);else{if(pick.length===2)pick.shift();pick.push(i);}draw();}
      g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
    legend(P,[['Phương pháp điểm cao-thấp (hai điểm chi nhiều nhất và ít nhất)',C.a,'8 5'],['Đường hồi quy trên tất cả các điểm',C.m],['Hai điểm tôi đã chọn',C.b]],80,40);
    stamp(s,660,cur==='pdf'?'Số liệu ví dụ giáo án':'Giá trị ví dụ');
    kv(kp,[['Phương pháp điểm cao-thấp: Chi phí biến đổi trên một đơn vị',fmt(hb,cur==='pdf'?1:4),'a'],['Phương pháp điểm cao-thấp: Chi phí cố định',fmt(ha,1),'a'],['Hồi quy: Chi phí biến đổi đơn vị',fmt(rg.b,cur==='pdf'?1:4),'m'],['Hồi quy: Chi phí cố định',fmt(rg.a,1),'m']]);
    var same=Math.abs(hb-rg.b)<1e-6;
    ins.innerHTML='<p class="'+(same?'g':'r')+'">'+(same?'Dữ liệu giáo án có sáu điểm nằm chính xác trên một đường thẳng (chi phí điện = 220 + 3 × giờ), nên chọn hai điểm nào cũng cho cùng đáp số. Vì vậy phương pháp điểm cao-thấp và hồi quy đều cho cùng kết quả.':
      'Trong dữ liệu có nhiễu, phí của tuần bán nhiều nhất (1.500 ly) cao bất thường nên phương pháp cao–thấp làm chi phí biến đổi trên một đơn vị bị '+fmt(hb,4)+'và hồi quy là '+fmt(rg.b,4)+'. Nếu chỉ dùng hai điểm, một điểm lệch có thể làm sai lệch kết quả.')+
      (pk?' Với hai điểm bạn chọn, chi phí biến đổi đơn vị '+fmt(pk.b,cur==='pdf'?1:4)+', chi phí cố định '+fmt(pk.a,1)+'.':' Hãy nhấn vào hai điểm để tự kẻ đường thẳng.')+'</p>';
  }
  draw();
};

/* ═════════ 3장 1단계: 평균고정비 · 평균변동비 · 평균총비용 ═════════ */
W.avg=function(el,o){
  var q=o.q||100,c=ctrl(el),only=false;
  slider(c,'Số ly bán ra mỗi ngày q',20,260,1,q,function(v){q=v;draw();return v+'ly';});
  var c2=ctrl(el);var ob=btn(c2,'Chỉ xem chi phí cố định trung bình (AFC)',function(){only=!only;ob.setAttribute('aria-pressed',only?'true':'false');draw();},false);
  var s=svg(el,660,340,'Đường chi phí cố định trung bình, chi phí biến đổi trung bình, chi phí tổng trung bình'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Số ly bán ra mỗi ngày (q)',yl:'Chi phí mỗi ly (won)'});
    curve(P,CAFE.AFC,20,260,C.afc,{dash:'8 5'});if(!only){curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3.5});}
    vline(P,q);dot(P,q,CAFE.AFC(q),C.afc,5,'AFC',8,14);if(!only){dot(P,q,CAFE.AVC(q),C.avc,5,'AVC',8,14);dot(P,q,CAFE.ATC(q),C.atc,6,'ATC');}
    legend(P,only?[['Chi phí cố định trung bình AFC = FC ÷ q',C.afc,'8 5']]:[['Chi phí tổng trung bình ATC = TC ÷ q',C.atc],['Chi phí biến đổi trung bình AVC = VC ÷ q',C.avc],['Chi phí cố định trung bình AFC = FC ÷ q',C.afc,'8 5']],380,40);
    stamp(s,660,'Mô hình minh họa · Không phải dữ liệu thực');
    kv(kp,[['AFC (định phí trên mỗi ly)',won(CAFE.AFC(q)),'a'],['AVC (biến phí trên mỗi ly)',won(CAFE.AVC(q)),'g'],['ATC = AFC + AVC',won(CAFE.ATC(q)),'m'],['Khoảng cách giữa ATC và AVC',won(CAFE.ATC(q)-CAFE.AVC(q)),'b']]);
    ins.innerHTML='<p class="m">'+q+'ly thì chi phí cố định 30 vạn won được '+q+'ly chia nhau trả, mỗi ly '+won(CAFE.AFC(q))+'. Số ly càng tăng, AFC càng giảm liên tục (giống khoản phí chia cho càng nhiều người). '+
      (q<100?'AVC vẫn đang giảm (giảm giá khi mua hạt cà phê số lượng lớn, tay nghề quen dần).':q<=110?'Gần điểm AVC thấp nhất (100 ly, 1.500 won).':'AVC lại tăng (thêm làm thêm giờ cao điểm, xếp hàng chờ).')+' Khoảng cách giữa ATC và AVC chính là AFC.</p>';
  }
  draw();
};

/* ═════════ 3장 2단계: 한계비용 — 한 잔 더 만들 때 늘어나는 비용 ═════════ */
W.mc=function(el,o){
  var q=o.q||150,c=ctrl(el),r;
  r=slider(c,'Số ly bán ra mỗi ngày q',20,260,1,q,function(v){q=v;draw();return v+'ly';});
  var c2=ctrl(el);btn(c2,'Thêm một ly (+1)',function(){r.value=Math.min(260,+r.value+1);r.__u();});btn(c2,'Thêm mười ly (+10)',function(){r.value=Math.min(260,+r.value+10);r.__u();});btn(c2,'Về đầu',function(){r.value=o.q||150;r.__u();});
  var s=svg(el,660,340,'Điểm giao nhau của đường chi phí cận biên, chi phí biến đổi bình quân và chi phí tổng bình quân'),kp=H('div',null,null,el),ins=out(el);
  var qa=CAFE.atcMin();
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Số ly bán ra mỗi ngày (q)',yl:'Chi phí mỗi ly (won)'});
    curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3});curve(P,CAFE.MC,0,260,C.mc,{wd:3.5});
    dot(P,100,CAFE.AVC(100),C.avc,7,'Đáy AVC = MC (100 ly)',10,24);dot(P,qa,CAFE.ATC(qa),C.atc,7,'Đáy ATC = MC ('+fmt(qa,0)+'ly)',-60,26);
    vline(P,q);dot(P,q,CAFE.MC(q),C.mc,6,'MC');
    legend(P,[['Chi phí cận biên MC = ΔTC ÷ Δq',C.mc],['Chi phí tổng trung bình ATC',C.atc],['Chi phí biến đổi trung bình AVC',C.avc]],410,40);
    stamp(s,660,'Mô hình minh họa · Không phải dữ liệu thực');
    var m=CAFE.TC(q+1)-CAFE.TC(q),a=CAFE.ATC(q),up=CAFE.ATC(q+1)>a;
    kv(kp,[['MC (tại số ly này)',won(CAFE.MC(q)),'r'],['q → q+1 chi phí tăng thực tế',won(m),'r'],['ATC (chi phí trung bình hiện tại)',won(a),'m'],['Nếu bán thêm một ly, ATC sẽ',up?'Tăng lên':'Giảm xuống',up?'r':'g']]);
    ins.innerHTML='<p class="'+(up?'r':'g')+'">'+q+'ở '+(q+1)+'khi chuyển sang ly thứ '+won(m)+' tăng lên (chi phí cận biên). Hiện tại bình quân là '+won(a)+'. '+
      (up?'Ly mới đắt hơn mức trung bình nên kéo trung bình đi lên. Giống như điểm trung bình các bài kiểm tra là 80, nếu bài mới được 90 thì trung bình tăng.':'Ly mới rẻ hơn mức trung bình nên kéo trung bình đi xuống. Giống như trung bình 80 điểm, bài mới 60 điểm thì trung bình giảm.')+'</p>';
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
  slider(c,'Thay đổi doanh thu',-30,30,5,k,function(v){k=v;draw();return (v>0?'+':'')+v+'%';});
  var box=H('div','twobox',null,el),ins=out(el);
  function rows(list){return '<table class="tb is"><tbody>'+list.map(function(r){return '<tr class="'+(r[2]||'')+'"><td>'+r[0]+'</td><td style="text-align:right">'+fmt(r[1],1)+'</td></tr>';}).join('')+'</tbody></table>';}
  function draw(){
    var m=1+k/100,S=200*m,cv=65*m,cf=80,sv=18*m,sf=18,cogs=cv+cf,sga=sv+sf,gp=S-cogs,oi=gp-sga,v=cv+sv,f=cf+sf,cm=S-v;
    box.innerHTML='<div class="panel"><div class="ptitle">Báo cáo lãi lỗ truyền thống — phân loại theo chức năng (kế toán báo cáo ra bên ngoài)</div>'+rows([['Doanh thu',S],['− Giá vốn hàng bán',cogs],['= Lợi nhuận gộp',gp,'sub'],['− Chi phí bán hàng và quản lý',sga],['= Lợi nhuận hoạt động',oi,'tot']])+'<p class="note">Trong giá vốn có lẫn nguyên liệu (biến phí) và khấu hao nhà máy, chi phí nhân công (định phí), nên chỉ với bảng này thì không thể biết giá vốn thay đổi bao nhiêu khi doanh thu thay đổi.</p></div>'+
      '<div class="panel"><div class="ptitle">Báo cáo lãi lỗ theo lãi đóng góp — phân loại theo hành vi (kế toán dùng để ra quyết định nội bộ)</div>'+rows([['Doanh thu',S],['− Chi phí biến đổi',v],['= Lãi đóng góp ('+fmt(cm/S*100,1)+'%)',cm,'sub'],['− Chi phí cố định',f],['= Lợi nhuận hoạt động',oi,'tot']])+'<p class="note">Biến phí thay đổi cùng tỷ lệ với doanh thu, còn định phí giữ nguyên. Vì vậy lợi nhuận hoạt động = tỷ suất lãi đóng góp × doanh thu − định phí, tính trực tiếp được.</p></div>';
    ins.innerHTML='<p class="'+(oi>=0?'g':'r')+'">Sản xuất (giả định dùng cho bài giảng, trăm triệu won) · Doanh thu '+(k>0?'+':'')+k+'% → Lợi nhuận hoạt động '+fmt(oi,1)+'trăm triệu ('+(k?((oi-19)/19*100>0?'+':'')+fmt((oi-19)/19*100,1)+'%':'Không thay đổi')+'). Lợi nhuận hoạt động của hai bảng luôn bằng nhau. 0,585 won đóng góp trên mỗi 1 won là “giá − chi phí biến đổi bình quân” của kinh tế học, được đổi sang tính theo 1 won doanh thu.</p>';
  }
  draw();
};

/* ═════════ 4장 2단계: CVP 도표 — 손익분기점과 안전한계 ═════════ */
W.cvp=function(el,o){
  if(o.mode==='mfg')return mfgCvp(el,o);
  var P0=o.P||4000,v=o.v||1500,F=o.F||300000,q=o.q||200,econ=false,c=ctrl(el);
  slider(c,'Giá một ly P',2500,6000,100,P0,function(x){P0=x;draw();return won(x);});
  slider(c,'Chi phí biến đổi một ly v',1000,2500,50,v,function(x){v=x;draw();return won(x);});
  var c2=ctrl(el);
  slider(c2,'Chi phí cố định mỗi ngày F',150000,450000,10000,F,function(x){F=x;draw();return man(x,0);});
  slider(c2,'Bán hôm nay q',0,260,5,q,function(x){q=x;draw();return x+'ly';});
  var c3=ctrl(el);var eb=btn(c3,'Xếp chồng các đường chi phí kinh tế học',function(){econ=!econ;eb.setAttribute('aria-pressed',econ?'true':'false');draw();},false);
  var s=svg(el,660,340,'Biểu đồ CVP quán cà phê Koi: đường doanh thu và đường tổng chi phí, điểm hòa vốn'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var cm=P0-v,bep=cm>0?F/cm:Infinity,P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:1300000,xt:[0,50,100,150,200,250],yt:[0,400000,800000,1200000],yf:function(x){return fmt(x/10000)+' vạn';},xl:'Số ly bán ra mỗi ngày (q)',yl:'Số tiền mỗi ngày (won)'});
    if(isFinite(bep)&&bep<260){var pts=[[bep,P0*bep],[260,P0*260],[260,F+v*260]];E('polygon',{points:pts.map(function(p){return P.X(p[0])+','+P.Y(Math.min(1300000,p[1]));}).join(' '),fill:'#e7f5ec'},s);
      E('polygon',{points:[[0,0],[bep,P0*bep],[0,F]].map(function(p){return P.X(p[0])+','+P.Y(p[1]);}).join(' '),fill:'#fcebea'},s);}
    curve(P,function(x){return F;},0,260,C.fc,{dash:'8 5',wd:2});curve(P,function(x){return P0*x;},0,260,C.b);curve(P,function(x){return F+v*x;},0,260,C.r);
    if(econ)curve(P,function(x){return F+CAFE.VC(x)*(v/1500);},0,260,C.m,{dash:'3 4',wd:2.5});
    if(isFinite(bep)&&bep<=260){vline(P,bep,C.k);dot(P,bep,P0*bep,C.k,7,'Điểm hòa vốn '+fmt(bep,bep%1?1:0)+'ly',-150,-12);}
    vline(P,q,C.g,'2 4');
    legend(P,[['Đường doanh thu P × q',C.b],['Đường tổng chi phí F + v × q (đường thẳng kế toán quản trị)',C.r],['Chi phí cố định F',C.fc,'8 5']].concat(econ?[['Đường tổng chi phí kinh tế học TC(q)',C.m,'3 4']]:[]),80,40);
    stamp(s,660,'Giá trị ví dụ');
    var prof=P0*q-F-v*q,mos=q>0?(q-bep)/q:NaN,econProf=P0*q-F-CAFE.VC(q)*(v/1500);
    kv(kp,[['Lợi nhuận đóng góp một ly P − v',won(cm),'g'],['Tỷ suất lợi nhuận đóng góp',pct(cm/P0),'g'],['Sản lượng bán hòa vốn',isFinite(bep)?fmt(bep,bep%1?1:0)+'ly ('+man(bep*P0,0)+')':'Không có','m'],['hiện tại ('+q+'ly) Tỷ lệ biên an toàn',isFinite(mos)?pct(mos):'—',mos>0?'g':'r']]);
    ins.innerHTML='<p class="'+(prof>=0?'g':'r')+'">'+(cm<=0?'Giá một ly thấp hơn chi phí biến đổi nên bán càng nhiều càng lỗ. Không có điểm hòa vốn.':
      'Mỗi khi bán thêm một ly '+won(cm)+'mỗi lần trả chi phí cố định. Chi phí cố định '+man(F,0)+'để trả hết '+fmt(bep,bep%1?1:0)+'ly trở đi thì có lãi. Hiện tại '+q+'ly thì lợi nhuận hoạt động theo đường thẳng '+won(prof)+'.')+
      (econ?' Nhìn theo đường cong kinh tế học thì '+won(econProf)+' — Gần mức 80~120 ly (phạm vi phù hợp) hai đường gần như trùng nhau, nhưng ở mức 200 ly bận rộn, chi phí biến đổi mỗi ly tăng nên chênh lệch lớn hơn.':'')+'</p>';
  }
  draw();
};
function mfgCvp(el,o){
  var S=o.S||200,c=ctrl(el);
  slider(c,'Doanh thu (trăm triệu won)',0,260,5,S,function(x){S=x;draw();return x+'trăm triệu';});
  var s=svg(el,640,320,'Biểu đồ CVP ngành sản xuất: đường doanh thu, đường tổng chi phí, điểm hòa vốn 167,5 trăm triệu'),ins=out(el);
  function draw(){var P=plane(s,{w:640,h:320,x0:0,x1:260,y0:0,y1:260,xt:[0,50,100,150,200,250],yt:[0,50,100,150,200,250],xl:'Doanh thu (trăm triệu won)',yl:'Số tiền (tỷ won)'});
    curve(P,function(x){return x;},0,260,C.b);curve(P,function(x){return 98+0.415*x;},0,260,C.r);curve(P,function(){return 98;},0,260,C.fc,{dash:'8 5',wd:2});
    vline(P,167.5,C.k);dot(P,167.5,167.5,C.k,7,'BEP 167.5억',-110,-12);vline(P,S,C.g,'2 4');dot(P,S,S,C.b,5);dot(P,S,98+0.415*S,C.r,5);
    legend(P,[['Đường doanh thu',C.b],['Đường tổng chi phí = 98 + 0,415 × Doanh thu',C.r],['Chi phí cố định 9,8 tỷ',C.fc,'8 5']],80,40);stamp(s,640,'Giả định dùng cho giảng dạy');
    var oi=0.585*S-98;ins.innerHTML='<p class="'+(oi>=0?'g':'r')+'">Doanh thu '+S+'trăm triệu → lợi nhuận hoạt động '+fmt(oi,1)+'trăm triệu. Khoảng cách giữa hai đường là lợi nhuận (bên phải) hoặc lỗ (bên trái). Tỷ lệ biên an toàn = (Doanh thu − 167,5) ÷ Doanh thu = '+(S>0?pct((S-98/0.585)/S):'—')+'.</p>';}
  draw();
}

/* ═════════ 4장 3단계: 가격이 떨어지면 — 손익분기 가격과 조업중단 가격 ═════════ */
W.shut=function(el,o){
  var P0=o.P||4000,c=ctrl(el);
  slider(c,'Giá thị trường P (một ly)',1000,6000,50,P0,function(x){P0=x;draw();return won(x);});
  var s=svg(el,660,340,'Hình chữ nhật lợi nhuận theo giá trên các đường chi phí cận biên, chi phí tổng bình quân và chi phí biến đổi bình quân'),kp=H('div',null,null,el),ins=out(el);
  var qa=CAFE.atcMin(),pa=CAFE.ATC(qa);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:260,y0:0,y1:8000,xt:[0,50,100,150,200,250],yt:[0,2000,4000,6000,8000],xl:'Số ly bán ra mỗi ngày (q)',yl:'Số tiền mỗi ly (won)'});
    var q=CAFE.qstar(P0),run=P0>=1500&&q>=100,atc=run?CAFE.ATC(q):NaN,prof=run?(P0-atc)*q:-CAFE.FC;
    if(run){E('rect',{x:P.X(0),y:P.Y(Math.max(P0,atc)),width:P.X(q)-P.X(0),height:Math.abs(P.Y(P0)-P.Y(atc)),fill:prof>=0?'#e7f5ec':'#fcebea',stroke:prof>=0?C.g:C.r,'stroke-width':1},s);}
    curve(P,CAFE.AVC,0,260,C.avc);curve(P,CAFE.ATC,20,260,C.atc,{wd:3});curve(P,CAFE.MC,0,260,C.mc,{wd:3});
    hline(P,P0,C.b,'0');tx(s,P.X(4),P.Y(P0)-6,'Giá '+won(P0),{'font-size':12,fill:C.b,'font-weight':700});
    hline(P,pa,C.atc,'2 4');hline(P,1500,C.avc,'2 4');
    dot(P,qa,pa,C.atc,6,'Giá hòa vốn '+won(pa),-70,-34);dot(P,100,1500,C.avc,6,'Giá ngừng sản xuất 1.500 won',10,18);
    if(run){vline(P,q,C.k);dot(P,q,P0,C.k,6);}
    legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s,660,'Mô hình minh họa · Không phải dữ liệu thực');
    var zone=P0>=pa?'Lợi nhuận':P0>=1500?'Lỗ nhưng vẫn hoạt động':'Đóng cửa (ngừng sản xuất)';
    kv(kp,[['Số ly cho lợi nhuận lớn nhất (P = MC)',run?fmt(q,0)+'ly':'0 ly (đóng cửa)','b'],['Lợi nhuận một ngày khi đó',won(prof),prof>=0?'g':'r'],['Đóng cửa thì lỗ mỗi ngày',won(-CAFE.FC),'r'],['Kết quả',zone,P0>=pa?'g':P0>=1500?'a':'r']]);
    ins.innerHTML='<p class="'+(P0>=pa?'g':P0>=1500?'a':'r')+'">'+(P0>=pa?'Đáy của chi phí tổng bình quân ('+won(pa)+') cao hơn nên có lợi nhuận. Diện tích hình chữ nhật màu xanh lá chính là lợi nhuận một ngày.':
      P0>=1500?'Giá thấp hơn chi phí tổng bình quân nên lỗ, nhưng cao hơn chi phí biến đổi bình quân (1,500 won). Nếu mở cửa thì mỗi ngày '+won(-prof)+' lỗ, còn đóng cửa thì lỗ toàn bộ 300.000 won chi phí cố định → mở cửa ít lỗ hơn (ngắn hạn). Vì mỗi ly bán ra đều trả được một phần chi phí cố định.':
      'Giá còn thấp hơn đáy chi phí biến đổi bình quân (1,500 won). Mở cửa càng nhiều thì ngay cả tiền nguyên liệu và lương làm thêm cũng không thu hồi được, nên ngắn hạn đóng cửa sẽ ít thiệt hại hơn.')+'</p>';
  }
  draw();
};

/* ═════════ 5장 1단계: 6대 업종 손익 구조 (매출 100 기준 쌓은 막대) ═════════ */
W.ind6=function(el,o){
  var key=o.sort||'none',sel=o.k||null,c=ctrl(el);
  radio(c,'Sắp xếp',[['none','Trình tự giáo án'],['cogs','Theo thứ tự tỷ lệ giá vốn hàng bán cao nhất'],['sga','Theo thứ tự tỷ lệ chi phí bán hàng quản lý cao nhất'],['oi','Theo thứ tự tỷ suất lợi nhuận hoạt động cao nhất']],key,function(k){key=k;draw();});
  var s=svg(el,660,330,'Biểu đồ cột xếp chồng tỷ lệ giá vốn, tỷ lệ chi phí bán hàng và quản lý, tỷ suất lợi nhuận hoạt động của 6 ngành với doanh thu 100'),ins=out(el);
  function draw(){
    s.innerHTML='';var L=IND.slice();if(key!=='none')L.sort(function(a,b){var fa=key==='cogs'?a.cogs/a.S:key==='sga'?a.sga/a.S:(a.S-a.cogs-a.sga)/a.S,fb=key==='cogs'?b.cogs/b.S:key==='sga'?b.sga/b.S:(b.S-b.cogs-b.sga)/b.S;return fb-fa;});
    var x0=140,wd=480;
    L.forEach(function(d,i){var y=30+i*44,a=d.cogs/d.S,b=d.sga/d.S,cc=1-a-b;
      var g=E('g',{tabindex:0,role:'button','aria-label':d.n+': tỷ lệ giá vốn '+fmt(a*100,1)+'%, tỷ lệ chi phí bán hàng quản lý '+fmt(b*100,1)+'%, tỷ suất lợi nhuận hoạt động '+fmt(cc*100,1)+'%'},s);g.style.cursor='pointer';
      E('rect',{x:x0,y:y,width:a*wd,height:28,fill:C.r,opacity:sel&&sel!==d.k?.35:.9},g);E('rect',{x:x0+a*wd,y:y,width:b*wd,height:28,fill:C.m,opacity:sel&&sel!==d.k?.35:.9},g);E('rect',{x:x0+(a+b)*wd,y:y,width:cc*wd,height:28,fill:C.g,opacity:sel&&sel!==d.k?.35:1},g);
      tx(g,x0-8,y+19,d.n,{'font-size':12,'text-anchor':'end','font-weight':sel===d.k?700:400});
      if(a*wd>40)tx(g,x0+4,y+19,fmt(a*100,1),{'font-size':11,fill:'#fff','font-weight':700});if(b*wd>40)tx(g,x0+a*wd+4,y+19,fmt(b*100,1),{'font-size':11,fill:'#fff','font-weight':700});if(cc*wd>30)tx(g,x0+(a+b)*wd+3,y+19,fmt(cc*100,1),{'font-size':11,fill:'#fff','font-weight':700});else tx(g,x0+wd+4,y+19,fmt(cc*100,1),{'font-size':11,fill:C.g,'font-weight':700});
      function f(){sel=sel===d.k?null:d.k;draw();}g.addEventListener('click',f);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
    [['Tỷ lệ giá vốn hàng bán',C.r],['Tỷ lệ chi phí bán hàng quản lý',C.m],['Tỷ suất lợi nhuận hoạt động',C.g]].forEach(function(it,i){E('rect',{x:x0+i*130,y:300,width:14,height:14,fill:it[1]},s);tx(s,x0+i*130+20,312,it[0],{'font-size':12,fill:it[1],'font-weight':700});});
    stamp(s,660,'Số liệu ví dụ giáo án · Doanh thu = 100');
    var d=sel?K.indBy(sel):null;
    ins.innerHTML='<p class="b">'+(d?d.n+' — '+d.note+'. Trong 100 won doanh thu, giá vốn '+fmt(d.cogs/d.S*100,1)+'won, chi phí bán hàng quản lý '+fmt(d.sga/d.S*100,1)+'won, lợi nhuận hoạt động '+fmt((d.S-d.cogs-d.sga)/d.S*100,1)+'won.':'Nhấn vào các thanh để chọn ngành. Ngành có thanh đỏ (giá vốn hàng bán) dài chi tiền vào việc "mua hoặc làm ra sản phẩm"; ngành có thanh tím (chi phí bán hàng và quản lý) dài chi tiền vào "con người và không gian".')+'</p>';
  }
  draw();
};

/* ═════════ 5장 2단계: 업종별 고정비·변동비 → 손익분기·안전한계·DOL ═════════ */
W.indcvp=function(el,o){
  var as=o.assume||'A',view=o.view||'table',c=ctrl(el);
  radio(c,'Giả định chi phí nhân công',[['A','Giả định A: lương nhân viên chính thức = chi phí cố định'],['B','Giả định B: lương = chi phí biến đổi']],as,function(k){as=k;draw();});
  var c2=ctrl(el);radio(c2,'Xem',[['table','Bảng'],['scatter','Biểu đồ phân tán (Tỷ trọng chi phí cố định × Tỷ lệ biên an toàn)']],view,function(k){view=k;draw();});
  var box=H('div',null,null,el),ins=out(el);
  function rowsOf(){return IND.map(function(d){var sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f);return {d:d,v:sp.v,f:sp.f,r:r,fs:sp.f/(sp.v+sp.f)};});}
  function draw(){
    var R=rowsOf();box.innerHTML='';
    if(view==='table'){box.innerHTML='<div class="tw"><table class="tb"><thead><tr><th>Ngành</th><th>Biến phí</th><th>Định phí</th><th>Tỷ trọng định phí</th><th>Tỷ suất lãi đóng góp</th><th>Doanh thu hòa vốn</th><th>Tỷ lệ an toàn</th><th>DOL</th></tr></thead><tbody>'+
      R.map(function(x){return '<tr><td><b>'+x.d.n+'</b></td><td>'+fmt(x.v,1)+'</td><td>'+fmt(x.f,1)+'</td><td>'+fmt(x.fs*100,1)+'%</td><td>'+fmt(x.r.cmr*100,1)+'%</td><td>'+fmt(x.r.bep,1)+'trăm triệu</td><td>'+fmt(x.r.mos*100,1)+'%</td><td>'+fmt(x.r.dol,2)+'lần</td></tr>';}).join('')+'</tbody></table></div><p class="note">Đơn vị: tỷ won · Là giá trị được tính bằng cách áp dụng giả định dùng cho giảng dạy「giá vốn = biến phí, chi phí bán hàng và quản lý = định phí (ngành sản xuất theo phân tích ② của giáo án)」 lên lãi lỗ cơ bản trong giáo án.</p>';}
    else{var s=svg(box,660,340,'Biểu đồ phân tán tỷ trọng chi phí cố định và tỷ lệ biên an toàn theo ngành'),P=plane(s,{w:660,h:340,x0:0,x1:1,y0:0,y1:0.6,xt:[0,.2,.4,.6,.8,1],yt:[0,.1,.2,.3,.4,.5,.6],xf:function(v){return fmt(v*100)+'%';},yf:function(v){return fmt(v*100)+'%';},xl:'Tỷ trọng chi phí cố định (Chi phí cố định ÷ Tổng chi phí)',yl:'Tỷ lệ biên an toàn (càng cao càng ít rủi ro)'});
      var OFF={mfg:[-58,20],svc:[-120,-12],ret:[10,-8],fnb:[10,18],bak:[-70,-12],it:[-40,24]};R.forEach(function(x){var f=OFF[x.d.k]||[10,-8];dot(P,x.fs,x.r.mos,x.d.col,8,x.d.n,f[0],f[1]);});stamp(s,660,'Số liệu giáo án + Giả định dùng cho giảng dạy');}
    var mx=R.slice().sort(function(a,b){return b.r.dol-a.r.dol;})[0],mn=R.slice().sort(function(a,b){return b.r.mos-a.r.mos;})[0];
    ins.innerHTML='<p class="m">'+(as==='A'?'Giả định A':'Giả định B')+'ngành có lợi nhuận dao động mạnh nhất khi doanh thu thay đổi là '+mx.d.n+'(DOL '+fmt(mx.r.dol,2)+'lần), ngành có biên an toàn rộng nhất là '+mn.d.n+'('+fmt(mn.r.mos*100,1)+'%). Tỷ lệ giá vốn cao không hẳn là nguy hiểm; mức độ rủi ro được quyết định bởi chi phí cố định lớn đến đâu so với lợi nhuận.</p>';
  }
  draw();
};

/* ═════════ 6장 1단계: 영업레버리지 — 매출이 변하면 이익은 몇 배로 ═════════ */
W.dol=function(el,o){
  var k=o.k||'mfg',ch=o.ch==null?-10:o.ch,as=o.assume||'A',c=ctrl(el);
  radio(c,'Ngành',IND.map(function(d){return [d.k,d.n];}),k,function(x){k=x;draw();});
  var c2=ctrl(el);slider(c2,'Thay đổi doanh thu',-30,30,1,ch,function(v){ch=v;draw();return (v>0?'+':'')+v+'%';});
  radio(c2,'Chi phí nhân công',[['A','Giả định A'],['B','Giả định B']],as,function(x){as=x;draw();});
  var s=svg(el,660,340,'Đường thẳng thể hiện tỷ lệ thay đổi lợi nhuận hoạt động theo tỷ lệ thay đổi doanh thu, theo từng ngành'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:-30,x1:30,y0:-200,y1:200,xt:[-30,-20,-10,0,10,20,30],yt:[-200,-100,0,100,200],xf:function(v){return (v>0?'+':'')+v+'%';},yf:function(v){return (v>0?'+':'')+v+'%';},xl:'Tỷ lệ thay đổi doanh thu',yl:'Tỷ lệ thay đổi lợi nhuận hoạt động'});
    IND.forEach(function(d){var sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f);curve(P,function(x){return r.dol*x;},-30,30,d.col,{wd:d.k===k?4:1.5,dash:d.k===k?'':'4 4',n:2});});
    curve(P,function(x){return x;},-30,30,C.mu,{wd:1.5,dash:'1 4',n:2});tx(s,P.X(22),P.Y(30),'Cùng tỷ lệ với doanh thu',{'font-size':11,fill:C.mu});
    var d=K.indBy(k),sp=K.split(d,as),r=K.cvp(d.S,sp.v,sp.f),m=1+ch/100,oi=r.cm*m-sp.f;
    vline(P,ch);dot(P,ch,r.dol*ch,d.col,7,d.n+' '+(ch?((r.dol*ch>0?'+':'')+fmt(r.dol*ch,1)+'%'):''));
    stamp(s,660,'Số liệu giáo án + Giả định dùng cho giảng dạy');
    kv(kp,[['DOL = Lợi nhuận đóng góp ÷ Lợi nhuận hoạt động',fmt(r.cm,1)+' ÷ '+fmt(r.oi,1)+' = '+fmt(r.dol,2)+'lần','m'],['Doanh thu đã thay đổi',fmt(d.S*m,1)+'trăm triệu','b'],['Lợi nhuận hoạt động đã thay đổi',fmt(oi,1)+'trăm triệu',oi>=0?'g':'r'],['Tỷ lệ thay đổi lợi nhuận hoạt động',(ch?((oi/r.oi-1)*100>0?'+':'')+fmt((oi/r.oi-1)*100,1)+'%':'0%'),oi>=r.oi?'g':'r']]);
    ins.innerHTML='<p class="'+(ch<0?'r':'g')+'">'+d.n+'('+(as==='A'?'Giả định A':'Giả định B')+') là doanh thu '+(ch>0?'+':'')+ch+'% thay đổi thì lợi nhuận hoạt động thay đổi '+fmt(r.dol,2)+'gấp '+(ch?((oi/r.oi-1)*100>0?'+':'')+fmt((oi/r.oi-1)*100,1):'0')+'% . Vì chi phí cố định không đổi khi doanh thu giảm, nên toàn bộ phần đóng góp bị mất đi sẽ trừ hết vào lợi nhuận. Lúc hưng thịnh như có cánh, lúc suy thoái như quả nặng.</p>';
  }
  draw();
};

/* ═════════ 6장 2단계: 노무비는 고정비인가 변동비인가 — 고정으로 보는 비율 ═════════ */
W.labor=function(el,o){
  var k=o.k||'mfg',sh=o.sh==null?100:o.sh,c=ctrl(el);
  radio(c,'Ngành',IND.map(function(d){return [d.k,d.n];}),k,function(x){k=x;draw();});
  var c2=ctrl(el);slider(c2,'Tỷ lệ tiền lương được xem là chi phí cố định',0,100,5,sh,function(v){sh=v;draw();return v+'%';});
  var s=svg(el,660,320,'Doanh thu hòa vốn và DOL theo tỷ lệ coi lương là chi phí cố định'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var d=K.indBy(k);var xs=[];for(var i=0;i<=20;i++)xs.push(i*5);
    var bs=xs.map(function(x){var sp=K.split(d,null,x/100);return K.cvp(d.S,sp.v,sp.f);});
    var ymax=Math.ceil(Math.max.apply(null,bs.map(function(r){return r.bep;}))/d.S*10+1)/10;ymax=Math.max(ymax,1);
    var P=plane(s,{w:660,h:320,x0:0,x1:100,y0:0,y1:ymax,xt:[0,25,50,75,100],yt:[0,.25,.5,.75,1].filter(function(v){return v<=ymax;}),xf:function(v){return v+'%';},yf:function(v){return fmt(v*100)+'%';},xl:'Tỷ lệ tiền lương được xem là chi phí cố định (0% = Giả định B, 100% = Giả định A)',yl:'Doanh thu hòa vốn ÷ Doanh thu hiện tại'});
    curve(P,function(x){var sp=K.split(d,null,x/100);return K.cvp(d.S,sp.v,sp.f).bep/d.S;},0,100,d.col,{wd:3.5});hline(P,1,C.mu,'2 4');tx(s,P.X(40),P.Y(1)-6,'Doanh thu hiện tại (nằm trên đường này là lỗ)',{'font-size':11,fill:C.mu});
    var sp=K.split(d,null,sh/100),r=K.cvp(d.S,sp.v,sp.f);vline(P,sh);dot(P,sh,r.bep/d.S,d.col,7,'BEP '+fmt(r.bep,1)+'trăm triệu',sh>70?-110:10,-10);
    stamp(s,660,'Số liệu giáo án + Giả định dùng cho giảng dạy');
    kv(kp,[['Chi phí biến đổi / Chi phí cố định',fmt(sp.v,1)+' / '+fmt(sp.f,1)+'trăm triệu','b'],['Doanh thu hòa vốn',fmt(r.bep,1)+'trăm triệu','m'],['Tỷ lệ biên an toàn',pct(r.mos),'g'],['DOL',fmt(r.dol,2)+'lần','r']]);
    ins.innerHTML='<p class="a">Cùng '+d.n+', cùng một con số (lương '+fmt(d.L,1)+'trăm triệu), tỷ lệ coi tiền lương là chi phí cố định là '+sh+'% thì doanh thu hòa vốn là '+fmt(r.bep,1)+'trăm triệu, DOL là '+fmt(r.dol,2)+'lần. Nói theo kinh tế học, nhân viên chính thức gần với «đầu vào cố định» khó cắt giảm trong ngắn hạn, còn nhân viên bán thời gian gần với «đầu vào biến đổi» có thể điều chỉnh ngay. Chỉ một giả định cũng làm thay đổi kết luận, nên trong báo cáo phải ghi rõ giả định trước.</p>';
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
var SCN={base:{n:'Trạng thái ban đầu',w:0,s:0},wage:{n:'① Chi phí nhân công tăng 15%',w:0.15,s:0},foreign:{n:'② Nhờ lao động nước ngoài gia nhập chỉ tăng 5%',w:0.05,s:0},ai:{n:'③ Tự động hóa bằng AI·robot (giảm 40% lương)',w:0,s:0.4}};
function scen(d,key,w,s){var sc=SCN[key]||{w:w||0,s:s||0};w=w==null?sc.w:w;s=s==null?sc.s:s;var oi0=d.S-d.cogs-d.sga;var dep=d.dep*(s/0.4);var oi=oi0-d.L*((1+w)*(1-s)-1)-dep;return {oi0:oi0,oi:oi,dep:dep,wage:d.L*(1+w)*(1-s)};}
window.COST.scen=scen;

/* ═════════ 7장 1단계: 세 가지 미래 — 업종별 영업이익 ═════════ */
W.scen=function(el,o){
  var key=o.key||'wage',sel=o.k||'svc',c=ctrl(el);
  radio(c,'Kịch bản',[['wage','① Chi phí nhân công +15%'],['foreign','② Lao động nước ngoài giảm sốc +5%'],['ai','③ Tự động hóa bằng AI']],key,function(k){key=k;draw();});
  var c2=ctrl(el);radio(c2,'Ngành cần xem cơ cấu chi phí',IND.map(function(d){return [d.k,d.n];}),sel,function(k){sel=k;draw();});
  var s=svg(el,660,330,'Lợi nhuận hoạt động của 6 ngành theo kịch bản: Thanh trạng thái cơ sở và kịch bản'),s2=svg(el,660,150,'Cơ cấu chi phí cố định và biến đổi của ngành đã chọn: Trạng thái cơ sở và kịch bản'),ins=out(el);
  function draw(){
    s.innerHTML='';var x0=150,sc=440/60;
    E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s);
    IND.forEach(function(d,i){var r=scen(d,key),y=26+i*46;
      E('rect',{x:x0,y:y,width:r.oi0*sc,height:16,fill:'#c9d1da'},s);E('rect',{x:x0,y:y+18,width:Math.max(1,r.oi*sc),height:16,fill:r.oi>=r.oi0?C.g:C.r},s);
      tx(s,x0-8,y+22,d.n,{'font-size':12,'text-anchor':'end','font-weight':d.k===sel?700:400});
      tx(s,x0+r.oi0*sc+5,y+13,fmt(r.oi0,1),{'font-size':11,fill:C.mu});tx(s,x0+r.oi*sc+5,y+31,fmt(r.oi,2)+' ('+((r.oi/r.oi0-1)*100>0?'+':'')+fmt((r.oi/r.oi0-1)*100,1)+'%)',{'font-size':11,'font-weight':700,fill:r.oi>=r.oi0?C.g:C.r});});
    E('rect',{x:x0,y:306,width:14,height:12,fill:'#c9d1da'},s);tx(s,x0+20,316,'Lợi nhuận hoạt động ban đầu',{'font-size':11});E('rect',{x:x0+130,y:306,width:14,height:12,fill:C.r},s);tx(s,x0+150,316,SCN[key].n+' sau (trăm triệu won)',{'font-size':11});
    stamp(s,660,'Số liệu kịch bản giáo án');
    var d=K.indBy(sel),r=scen(d,key);
    /* 가정 B(급여 = 변동비)로 비용을 칠해 비용 구조가 어떻게 옮겨 가는지 */
    var v0=d.v+d.L,f0=d.f-d.L,v1=v0-d.L+r.wage,f1=f0+r.dep,tot=Math.max(v0+f0,v1+f1);s2.innerHTML='';
    [[0,'Trạng thái ban đầu',v0,f0],[1,SCN[key].n,v1,f1]].forEach(function(b){var y=14+b[0]*56,wv=b[2]/tot*300,wf=b[3]/tot*300;tx(s2,6,y+22,b[1],{'font-size':12,'font-weight':700});
      E('rect',{x:220,y:y,width:wv,height:32,fill:C.vc},s2);E('rect',{x:220+wv,y:y,width:wf,height:32,fill:C.fc},s2);
      tx(s2,224,y+21,'Biến đổi '+fmt(b[2],1),{'font-size':11,fill:'#fff','font-weight':700});if(wf>60)tx(s2,224+wv,y+21,'Cố định '+fmt(b[3],1),{'font-size':11,fill:'#fff','font-weight':700});
      tx(s2,224+wv+wf,y+21,' Tỷ trọng chi phí cố định '+fmt(b[3]/(b[2]+b[3])*100,1)+'%',{'font-size':11,fill:C.fc,'font-weight':700});});
    stamp(s2,660,'Tô màu theo giả định B');
    ins.innerHTML='<p class="'+(key==='ai'?'g':'r')+'">'+(key==='wage'?'Khi lương tăng 15%, ngành dịch vụ (−47.0%) và ngành ẩm thực (−41.7%), vốn cần nhiều nhân lực, bị ảnh hưởng mạnh nhất. Ngành phân phối, mua về rồi bán lại, chỉ giảm −12.9% nên vẫn chịu được. Khi giá (tiền công) tăng, toàn bộ đường chi phí để sản xuất cùng một lượng hàng sẽ dịch chuyển lên trên.':
      key==='foreign'?'Nếu mức tăng lương giảm xuống 5% thì cú sốc giảm còn một phần ba. Tuy nhiên giáo án chỉ ra rằng các công việc lành nghề (thợ làm bánh, kỹ thuật viên hiện trường) khó thay thế dễ dàng — tức là dù cùng là «lao động» nhưng vẫn có những đầu vào khó thay thế cho nhau.':
      'Nếu thay 40% tiền lương bằng máy móc, lợi nhuận kinh doanh của mọi ngành đều tăng dù khấu hao (chi phí cố định) tăng lên. Trên thanh bên dưới '+d.n+'Có thể thấy chi phí chuyển từ biến đổi (con người) sang cố định (máy móc) — theo kinh tế học, đó là thay thế lao động bằng vốn.')+'</p>';
  }
  draw();
};

/* ═════════ 7장 2단계: 자동화의 경계 — 손익분기를 같게 만드는 절감률 s* ═════════ */
W.sstar=function(el,o){
  var s=o.s==null?40:o.s,dep=o.dep||6.5,m=o.m==null?0:o.m,as=o.assume||'B',c=ctrl(el);
  slider(c,'Tỷ lệ tiết kiệm chi phí nhân công s',0,60,1,s,function(v){s=v;draw();return v+'%';});
  radio(c,'Khấu hao hằng năm',[[6.5,'0,65 tỷ (đầu tư 3,25 tỷ)'],[13,'1,3 tỷ (gấp đôi)']],dep,function(v){dep=v;draw();});
  var c2=ctrl(el);slider(c2,'Kinh tế — Thay đổi doanh thu',-30,10,1,m,function(v){m=v;draw();return (v>0?'+':'')+v+'%';});
  radio(c2,'Chi phí nhân công',[['B','Giả định B (biến đổi)'],['A','Giả định A (cố định)']],as,function(v){as=v;draw();});
  var sv=svg(el,660,330,'Doanh thu hòa vốn sau tự động hóa theo tỷ lệ tiết kiệm chi phí nhân công và điểm hòa vốn trước tự động hóa'),kp=H('div',null,null,el),ins=out(el);
  function calc(si){var L=45,S=200;if(as==='B'){var v0=128,f0=53;return {b0:f0/((S-v0)/S),b1:(f0+dep)/((S-(v0-si*L))/S),cm0:S-v0,f0:f0,cm1:S-v0+si*L,f1:f0+dep,star:dep*(S-v0)/(f0*L)};}
    var v=83,f=98;return {b0:f/((S-v)/S),b1:(f-si*L+dep)/((S-v)/S),cm0:S-v,f0:f,cm1:S-v,f1:f-si*L+dep,star:dep/L};}
  function draw(){
    var r=calc(s/100),P=plane(sv,{w:660,h:330,x0:0,x1:60,y0:100,y1:200,xt:[0,10,20,30,40,50,60],yt:[100,125,150,175,200],xf:function(v){return v+'%';},xl:'Tỷ lệ tiết kiệm chi phí nhân công s',yl:'Doanh thu hòa vốn (trăm triệu won)'});
    var st=r.star*100;
    if(st<60)E('rect',{x:P.X(0),y:P.Y(200),width:P.X(st)-P.X(0),height:P.Y(100)-P.Y(200),fill:'#fcebea'},sv);
    hline(P,r.b0,C.mu,'6 4');tx(sv,P.X(42),P.Y(r.b0)-6,'Trước tự động hóa '+fmt(r.b0,1)+'trăm triệu',{'font-size':12,fill:C.mu,'font-weight':700});
    curve(P,function(x){return calc(x/100).b1;},0,60,C.r,{wd:3.5});
    if(st<=60){vline(P,st,C.k);tx(sv,P.X(st)+6,P.Y(195),'s* = '+fmt(st,1)+'%',{'font-size':13,'font-weight':700});tx(sv,P.X(1),P.Y(103),'Đoạn này: tự động hóa làm tăng rủi ro',{'font-size':11,fill:C.r,'font-weight':700});}
    vline(P,s,C.g,'2 4');dot(P,s,r.b1,C.r,6,fmt(r.b1,1)+'trăm triệu');
    stamp(sv,660,'Giáo án ② Giả định ngành sản xuất');
    var k=1+m/100,S=200*k,oi0=r.cm0*k-r.f0,oi1=r.cm1*k-r.f1;
    kv(kp,[['Tỷ lệ giảm chi phí ngưỡng s*',fmt(st,1)+'%','m'],['Điểm hòa vốn sau tự động hóa',fmt(r.b1,1)+'trăm triệu',r.b1<r.b0?'g':'r'],['Doanh thu '+fmt(S,0)+'Lợi nhuận trước tự động hóa khi là trăm triệu',fmt(oi0,1)+'trăm triệu','b'],['Cùng doanh thu, lợi nhuận sau tự động hóa',fmt(oi1,1)+'trăm triệu',oi1>=oi0?'g':'r']]);
    ins.innerHTML='<p class="'+(r.b1<r.b0?'g':'r')+'">'+(as==='B'?'Giả định B (chi phí nhân công = chi phí biến đổi)':'Giả định A (chi phí nhân công = chi phí cố định)')+'tại ngưỡng s* = '+fmt(st,1)+'%. Tỷ lệ tiết giảm '+s+'% là '+(s/100>r.star?'Lớn hơn ngưỡng nên điểm hòa vốn giảm xuống (an toàn hơn).':'Nhỏ hơn ngưỡng nên không bù nổi khấu hao tăng thêm, điểm hòa vốn tăng lên (rủi ro hơn).')+
      ' Doanh thu '+(m>0?'+':'')+m+'% thì lợi nhuận của nhà máy đã tự động hóa là '+fmt(oi1,1)+'trăm triệu, nhà máy không làm thì '+fmt(oi0,1)+'trăm triệu. Cú dội ngược trong phần thảo luận của giáo án chỉ xảy ra khi hiệu quả tiết kiệm không đủ bù khấu hao.</p>';
  }
  draw();
};

/* ═════════ 8장 1단계: 장기평균비용 — 매장 크기를 고를 수 있다면 ═════════ */
var PL=[{n:'Mang đi, cỡ nhỏ',s:0.5,e:1.05,col:'#a35c00'},{n:'Quán cà phê Koi (hiện tại)',s:1,e:1.0,col:'#c9302c'},{n:'Mở rộng tầng 2',s:1.5,e:0.94,col:'#9b3fb5'},{n:'Cửa hàng quy mô lớn',s:2,e:0.9,col:'#1e55c8'},{n:'Cửa hàng rang xay quy mô lớn',s:3,e:1.0,col:'#0b7a86'}];
function srac(p,q){var F=300000*Math.pow(p.s,0.85);return F/q+p.e*CAFE.AVC(q/p.s);}
function lrac(q){var m=Infinity,b=0;PL.forEach(function(p,i){var v=srac(p,q);if(v<m){m=v;b=i;}});return {v:m,i:b};}
window.COST.lrac=lrac;window.COST.PL=PL;window.COST.srac=srac;
W.lrac=function(el,o){
  var q=o.q||200,show=o.show==null?true:o.show,c=ctrl(el);
  slider(c,'Số khách mỗi ngày (số ly bán ra)',40,700,10,q,function(v){q=v;draw();return v+'ly';});
  var c2=ctrl(el);var lb=btn(c2,'Xem chi phí trung bình dài hạn (đường vỏ bên dưới)',function(){show=!show;lb.setAttribute('aria-pressed',show?'true':'false');draw();},show);
  var s=svg(el,660,340,'Đường chi phí bình quân ngắn hạn và đường chi phí bình quân dài hạn theo quy mô cửa hàng'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var P=plane(s,{w:660,h:340,x0:0,x1:700,y0:2500,y1:6000,xt:[0,100,200,300,400,500,600,700],yt:[2500,3000,3500,4000,4500,5000,5500,6000],xl:'Số ly bán ra mỗi ngày (q)',yl:'Chi phí bình quân mỗi ly (won)'});
    PL.forEach(function(p){curve(P,function(x){return srac(p,x);},Math.max(15,p.s*40),Math.min(700,p.s*330),p.col,{wd:2,dash:'5 4'});});
    if(show)curve(P,function(x){return lrac(x).v;},40,700,C.k,{wd:4,n:200});
    var L=lrac(q),best=PL[L.i];vline(P,q);dot(P,q,L.v,best.col,7,best.n);
    legend(P,PL.map(function(p){return [p.n,p.col,'5 4'];}).concat(show?[['Chi phí trung bình dài hạn LRAC',C.k]]:[]),470,40);
    stamp(s,660,'Mô hình minh họa · Không phải dữ liệu thực');
    var cur=srac(PL[1],q);
    kv(kp,[['Quy mô cửa hàng rẻ nhất',best.n,'m'],['Chi phí trung bình một ly khi đó',won(L.v),'g'],['Nếu làm theo cửa hàng hiện tại',won(cur),cur>L.v+1?'r':'g'],['Phần có thể tiết kiệm trong dài hạn',won(cur-L.v),'a']]);
    ins.innerHTML='<p class="m">Khách mỗi ngày '+q+'ly thì '+best.n+'là rẻ nhất. Về dài hạn có thể chọn cả quy mô cửa hàng (chi phí cố định), nên “vỏ dưới” nối các phần thấp nhất của đường ngắn hạn ở từng quy mô chính là chi phí bình quân dài hạn.'+
      (q<300?'Đoạn bên trái nơi đường vỏ đi xuống là kinh tế theo quy mô (làm càng lớn thì một ly càng rẻ).':q<480?'Đây gần đáy của đường bao. Ở đây, dù mở rộng quy mô thêm, chi phí cho mỗi ly hầu như không giảm nữa.':'Đoạn bên phải nơi đường vỏ lại đi lên là kinh tế không theo quy mô (quá lớn nên khó quản lý).')+'</p>';
  }
  draw();
};

/* ═════════ 8장 2단계: 매몰비용은 무시, 미래만 — 회수기간과 NPV ═════════ */
W.npv=function(el,o){
  var I=32.5,sv=o.sv||18,yr=o.yr||5,r=o.r==null?10:o.r,sunk=false,c=ctrl(el);
  slider(c,'Khoản tiết kiệm chi phí nhân công hằng năm (trăm triệu)',0,30,0.5,sv,function(v){sv=v;draw();return fmt(v,1)+'trăm triệu';});
  slider(c,'Số năm sử dụng thiết bị',1,10,1,yr,function(v){yr=v;draw();return v+'năm';});
  var c2=ctrl(el);slider(c2,'Tỷ lệ chiết khấu (chi phí vốn)',0,20,1,r,function(v){r=v;draw();return v+'%';});
  var sb=btn(c2,'Thử đưa thêm 2 trăm triệu chi phí khảo sát khả thi năm ngoái vào',function(){sunk=!sunk;sb.setAttribute('aria-pressed',sunk?'true':'false');draw();},false);
  var s=svg(el,660,340,'Cột giá trị hiện tại của khoản tiết kiệm hằng năm và số tiền đầu tư'),kp=H('div',null,null,el),ins=out(el);
  function draw(){
    var af=0,pv=[];for(var t=1;t<=yr;t++){var f=1/Math.pow(1+r/100,t);af+=f;pv.push(sv*f);}
    var npv=sv*af-I,pb=sv>0?I/sv:Infinity;s.innerHTML='';
    var H0=180,sc=140/Math.max(I*0.5,sv),bw=Math.min(52,440/(yr+1));
    E('line',{x1:40,x2:640,y1:H0,y2:H0,stroke:C.k},s);
    E('rect',{x:60,y:H0,width:bw,height:I*sc*0.5,fill:C.r},s);tx(s,60,H0-6,'Đầu tư −32,5',{'font-size':11,fill:C.r,'font-weight':700});
    if(sunk){E('rect',{x:60+bw+6,y:H0,width:bw*0.6,height:2*sc*0.5,fill:'#c9d1da',stroke:C.mu,'stroke-dasharray':'3 3'},s);tx(s,60+bw+6,H0+30,'Chi phí khảo sát 2 (đã chi)',{'font-size':10,fill:C.mu});}
    pv.forEach(function(v,i){var x=60+(i+1.6)*(bw+8);E('rect',{x:x,y:H0-v*sc,width:bw,height:v*sc,fill:C.g},s);tx(s,x,H0-v*sc-5,fmt(v,1),{'font-size':11,fill:C.g,'font-weight':700});tx(s,x+4,H0+16,(i+1)+'năm',{'font-size':11});});
    tx(s,10,22,'Xanh = khoản tiết kiệm hằng năm quy đổi về giá trị hôm nay (trăm triệu won) · Đỏ = khoản đầu tư bỏ ra hôm nay (tỷ lệ thu một nửa)',{'font-size':11,fill:C.mu});
    stamp(s,660,'Giáo án ② Tính toán đơn giản');
    kv(kp,[['Hệ số hiện giá niên kim',fmt(af,4),'b'],['Giá trị hiện tại thuần NPV',fmt(npv,2)+'trăm triệu',npv>=0?'g':'r'],['Thời gian hoàn vốn',isFinite(pb)?fmt(pb,2)+'năm':'—','a'],['Phán đoán',npv>=0?'Đầu tư (NPV > 0)':'Hoãn (NPV < 0)',npv>=0?'g':'r']]);
    ins.innerHTML='<p class="'+(npv>=0?'g':'r')+'">NPV = '+fmt(sv,1)+' × '+fmt(af,4)+' − 32.5 = '+fmt(npv,2)+'trăm triệu. '+(sunk?'Dù bật chi phí khảo sát 2 trăm triệu thì NPV vẫn không đổi. Số tiền đã chi và không thể lấy lại (chi phí chìm) không thể thay đổi quyết định «làm hay không». Suy nghĩ «đã tiêu tới 2 trăm triệu nên phải làm» là một cái bẫy.':'Trong kinh tế học, "chi phí" chỉ tính những gì phải từ bỏ trong tương lai. Hãy dùng nút bên phải để thêm chi phí khảo sát đã chi.')+' Đây là phép tính đơn giản, đã loại trừ thuế, chi phí bảo trì và giá trị còn lại.</p>';
  }
  draw();
};


/* ═════════ 표지 써머리 노트의 작은 그래프 (정확한 값으로 그림) ═════════ */
W.notegraph=function(el,o){
  var k=o.k||'all',w=440,h=170,s=svg(el,w,h,'Biểu đồ ghi chú tóm tắt');
  function pl(c){return plane(s,Object.assign({w:w,h:h,l:40,r:10,t:16,b:24},c));}
  function lab(t,x,y,col){tx(s,x,y,t,{'font-size':11,fill:col,'font-weight':700});}
  var P,qa=CAFE.atcMin();
  if(k==='profit'){s.innerHTML='';var it=[['Doanh thu',80,C.b],['Chi phí sổ sách',70,C.r],['Lợi nhuận kế toán',10,C.g],['Giá trị bị từ bỏ',11,C.a],['Lợi nhuận kinh tế',-1,C.r]];
    it.forEach(function(x,i){var y=8+i*31,bw=Math.abs(x[1])*3.4;E('rect',{x:120,y:y,width:Math.max(3,bw),height:22,rx:3,fill:x[2]},s);tx(s,6,y+16,x[0],{'font-size':12});tx(s,126+Math.max(3,bw),y+16,(x[1]>0?'':'−')+Math.abs(x[1])+' vạn',{'font-size':12,'font-weight':700,fill:x[2]});});return;}
  if(k==='tc'){P=pl({x0:0,x1:260,y0:0,y1:1000000,xl:'',yl:''});curve(P,function(){return CAFE.FC;},0,260,C.fc,{dash:'6 4',wd:2.5});curve(P,CAFE.VC,0,250,C.vc,{wd:2.5});curve(P,CAFE.TC,0,240,C.tc,{wd:3});
    lab('TC',P.X(236),P.Y(CAFE.TC(236))-4,C.tc);lab('VC',P.X(246),P.Y(CAFE.VC(246))+14,C.vc);lab('FC',P.X(240),P.Y(CAFE.FC)-6,C.fc);lab('Số ly q →',P.X(196),h-6,C.mu);return;}
  if(k==='curves'||k==='all'){P=pl({x0:0,x1:260,y0:0,y1:7000});curve(P,CAFE.AFC,45,260,C.afc,{dash:'5 4',wd:2});curve(P,CAFE.AVC,0,260,C.avc,{wd:2.5});curve(P,CAFE.ATC,45,260,C.atc,{wd:3});curve(P,CAFE.MC,0,232,C.mc,{wd:3});
    dot(P,100,1500,C.avc,4);dot(P,qa,CAFE.ATC(qa),C.atc,4);lab('MC',P.X(226),P.Y(6600),C.mc);lab('ATC',P.X(245),P.Y(3900)-6,C.atc);lab('AVC',P.X(240),P.Y(2600)-8,C.avc);lab('AFC',P.X(232),P.Y(1250)+14,C.afc);
    if(k==='all')lab('MC đi qua hai đáy',P.X(60),P.Y(6400),C.mu);return;}
  if(k==='cvp'){P=pl({x0:0,x1:260,y0:0,y1:1040000});curve(P,function(x){return 4000*x;},0,260,C.b,{wd:2.5});curve(P,function(x){return 300000+1500*x;},0,260,C.r,{wd:2.5});curve(P,function(){return 300000;},0,260,C.fc,{dash:'5 4',wd:1.5});
    vline(P,120,C.k);dot(P,120,480000,C.k,5,'BEP 120잔',-74,-8);lab('Đường doanh thu',P.X(200),P.Y(800000)-8,C.b);lab('Đường tổng chi phí',P.X(200),P.Y(600000)+16,C.r);return;}
  if(k==='ind'){s.innerHTML='';IND.forEach(function(d,i){var sp=K.split(d,'A'),r=K.cvp(d.S,sp.v,sp.f),y=6+i*26,bw=r.mos*700;E('rect',{x:120,y:y,width:bw,height:18,rx:3,fill:d.col},s);tx(s,114,y+14,d.n.replace('(kiểu phòng dịch)',''),{'font-size':12,'text-anchor':'end'});tx(s,124+bw,y+14,U.fmt(r.mos*100,1)+'%',{'font-size':12,'font-weight':700,fill:d.col});});tx(s,120,h-4,'Tỷ lệ biên an toàn (giả định A)',{'font-size':11,fill:C.mu});return;}
  if(k==='dol'){P=pl({x0:-20,x1:20,y0:-130,y1:130});hline(P,0,C.rule,'0');vline(P,0,C.rule,'0');curve(P,function(x){return 6.16*x;},-20,20,C.r,{wd:3,n:2});curve(P,function(x){return 3.79*x;},-20,20,C.a,{wd:2.5,dash:'6 4',n:2});curve(P,function(x){return x;},-20,20,C.mu,{wd:1.5,dash:'1 4',n:2});
    lab('Giả định A 6.16 lần',P.X(-19),P.Y(-118),C.r);lab('Giả định B 3.79 lần',P.X(4),P.Y(60)+16,C.a);lab('Thay đổi doanh thu →',P.X(10),h-6,C.mu);return;}
  if(k==='sstar'){P=pl({x0:0,x1:60,y0:110,y1:175});var f=function(x){return 59.5/((72+0.45*x)/200);};hline(P,147.2,C.mu,'5 4');curve(P,f,0,60,C.r,{wd:3});vline(P,19.6,C.k);lab('s* = 19.6%',P.X(21),P.Y(171),C.k);lab('Trước tự động hóa 147,2 trăm triệu',P.X(36),P.Y(147.2)-5,C.mu);lab('Tỷ lệ tiết kiệm →',P.X(46),h-6,C.mu);return;}
  if(k==='lrac'){P=pl({x0:0,x1:700,y0:2900,y1:5500});K.PL.forEach(function(p){curve(P,function(x){return K.srac(p,x);},Math.max(15,p.s*40),Math.min(700,p.s*330),p.col,{wd:1.5,dash:'4 3'});});curve(P,function(x){return K.lrac(x).v;},40,700,C.k,{wd:3.5,n:160});lab('LRAC = Vỏ dưới',P.X(380),P.Y(3700),C.k);return;}
  if(k==='practice'){P=pl({x0:0,x1:260,y0:-320000,y1:150000});hline(P,0,C.k,'0');hline(P,-300000,C.r,'4 4');curve(P,function(q){return 4000*q-CAFE.TC(q);},0,260,C.b,{wd:3});dot(P,200,100000,C.k,5,'P = MC: 200 ly',-90,-8);lab('Đóng cửa thì −30 vạn',P.X(150),P.Y(-300000)-6,C.r);return;}
};

/* 조장 대결 판정: content의 calc.expr를 계산해 두 조장의 답과 비교 */
DUELS.expr=function(){var c=(window.PAGE&&PAGE.duel&&PAGE.duel.calc)||{};var v;try{v=Function('"use strict";return ('+c.expr+');')();}catch(e){v=NaN;}
  function same(a,b){return typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-9:String(a)===String(b);}
  return {fly:same(v,c.fly),robo:same(v,c.robo),report:String(c.fmt||'Kết quả tính toán: {v}').replace(/\{v\}/g,'<b>'+v+'</b>')};};
})();

