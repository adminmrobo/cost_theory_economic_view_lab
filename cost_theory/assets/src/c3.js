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
