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
