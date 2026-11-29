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
var SC=[{k:'cafe',t:'Phòng vận hành quán cà phê Koi'},{k:'auto',t:'Phòng quyết định tự động hóa nhà máy'},{k:'future',t:'Trung tâm kịch bản tương lai'}];
var tabs=el('div','ctrl',null,root);tabs.setAttribute('role','tablist');var panes={},tbtn={};
SC.forEach(function(s){var b=el('button','bt',s.t,tabs);b.type='button';b.setAttribute('role','tab');b.onclick=function(){show(s.k);history.replaceState(null,'','#'+s.k);};tbtn[s.k]=b;
  var p=el('div','tabpane',null,root);p.id='pane-'+s.k;p.setAttribute('role','tabpanel');p.hidden=true;panes[s.k]=p;});
function show(k){if(!panes[k])k='cafe';SC.forEach(function(s){panes[s.k].hidden=s.k!==k;tbtn[s.k].setAttribute('aria-selected',s.k===k?'true':'false');tbtn[s.k].setAttribute('aria-pressed',s.k===k?'true':'false');});}

function frame(p,o){
  el('h2',null,o.title,p);
  el('div','three','<b>Tình huống</b> — '+o.situ,p);
  var env=el('div','panel',null,p);env.style.borderLeft='6px solid var(--gfp)';el('div','ptitle','Hộp xanh lá · Môi trường thị trường (điều kiện mình không thể thay đổi)',env);
  var dec=el('div','panel',null,p);dec.style.borderLeft='6px solid var(--info)';el('div','ptitle','Hộp xanh dương · Quyết định của tôi',dec);
  var sc=el('div','sc4',null,p);sc.setAttribute('aria-live','polite');
  var g=el('div','twobox',null,p);var g1=el('div','panel',null,g),g2=el('div','panel',null,g);
  var talk=el('div','talk',null,p);
  var ms=el('div','explain',null,p);el('h3',null,'3 nhiệm vụ — Tự động chấm điểm sau khi thao tác',ms);var ml=el('ol',null,null,ms);
  el('p','note','Xem lại phần đã học: '+o.back,p);
  return {env:env,dec:dec,sc:sc,g1:g1,g2:g2,talk:talk,ml:ml};
}
function missions(F,list){var lis=list.map(function(m){return el('li',null,'<b>'+m+'</b> <span class="mstat note">Chưa thử lần nào</span>',F.ml);});
  return function(i,state){var s=lis[i].querySelector('.mstat');if(s.className==='mstat g')return;if(state==='ok'){s.className='mstat g';s.textContent='Đạt ✓';}else if(state==='try'){s.className='mstat a';s.textContent='Đang tiến hành';}};}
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
  var p=panes.cafe,F=frame(p,{title:'Phòng vận hành quán cà phê Koi — Bán bao nhiêu ly và khi nào mở cửa',
    situ:'Bạn điều hành một ngày của quán cà phê Koi. Giá thị trường, giá cà phê hạt và tiền thuê mặt bằng là những điều kiện không thể thay đổi. Chủ quán quyết định sẽ chuẩn bị bao nhiêu ly mỗi ngày (số ly bán) và có mở cửa hôm nay hay không. Lợi nhuận kinh tế được tính sau khi trừ tiền lương và lãi mà chủ quán từ bỏ (khoảng 11 vạn won mỗi ngày).',
    back:'<a href="../03_average_marginal_cost.html">Chương 03 Chi phí trung bình và biên</a> · <a href="../04_contribution_breakeven.html">Chương 04 Hòa vốn và ngừng sản xuất</a> · <a href="../01_what_is_cost.html">Chương 01 Kinh tế lợi nhuận</a>'});
  var st={P:4000,k:1,F:300000,q:150,open:true},hist={touched:false,fcMoved:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'Giá thị trường (một ly)',1000,6000,50,st.P,function(v){if(v!==st.P)hist.touched=true;st.P=v;run();return won(v);},'cafe_P');
  sliderRow(F.env,'Chỉ số giá cà phê hạt và sữa (1 = hiện tại)',0.8,1.5,0.05,st.k,function(v){if(v!==st.k)hist.touched=true;st.k=v;run();return fmt(v,2)+'lần';},'cafe_k');
  sliderRow(F.env,'Tiền thuê mặt bằng và chi phí cố định mỗi ngày',200000,500000,10000,st.F,function(v){if(v!==st.F){hist.touched=true;hist.fcMoved=true;}st.F=v;run();return man(v,0);},'cafe_F');
  var qr=sliderRow(F.dec,'Số ly bán ra mỗi ngày',0,260,1,st.q,function(v){if(v!==st.q)hist.touched=true;st.q=v;run();return v+'ly';},'cafe_q');
  radioRow(F.dec,'Hôm nay',[[true,'Mở cửa'],[false,'Đóng cửa']],true,function(v){st.open=v;hist.touched=true;run();});
  var mk=missions(F,['Tìm số ly cho lợi nhuận lớn nhất — đặt số ly bán ở chỗ giá và chi phí cận biên bằng nhau (±3 ly)','Quan sát bẫy — Sau khi thay đổi tiền thuê mặt bằng (chi phí cố định), kiểm tra xem số ly cho lợi nhuận cao nhất có giữ nguyên không, rồi đặt ở số ly đó (±3 ly)','Thay đổi điều kiện — Khi giá thị trường thấp hơn giá ngừng sản xuất (mức đáy của chi phí biến đổi trung bình), hãy chọn «đóng cửa» để giảm lỗ']);
  var s1=sv(F.g1,640,320,'Đường chi phí trên mỗi ly, giá thị trường và số ly bạn đã chọn'),s2=sv(F.g2,480,320,'Đường cong lợi nhuận một ngày theo số ly bán');
  function run(){
    var M=CAFEOPS.m(st),qs=M.qstar(st.P),pr=CAFEOPS.profit(st,st.q),best=st.P>=M.shut?Math.max(CAFEOPS.profit(st,qs),-st.F):-st.F,eco=pr-CAFEOPS.IMP;
    var P=plane(s1,{w:640,h:320,x0:0,x1:260,y0:0,y1:9000,xt:[0,50,100,150,200,250],yt:[0,3000,6000,9000],xl:'Số ly bán ra mỗi ngày',yl:'Mỗi ly (won)'});
    curve(P,M.AVC,0,260,C.avc);curve(P,M.ATC,20,260,C.atc,{wd:3});curve(P,M.MC,0,260,C.mc,{wd:3});hline(P,st.P,C.b,'0');tx(s1,P.X(4),P.Y(st.P)-6,'Giá '+won(st.P),{'font-size':12,fill:C.b,'font-weight':700});
    if(qs>0)dot(P,qs,st.P,C.k,6,'P = MC',8,-10);vline(P,st.q,C.g,'2 4');legend(P,[['MC',C.mc],['ATC',C.atc],['AVC',C.avc]],560,40);stamp(s1,640,'Giá trị ví dụ');
    var P2=plane(s2,{w:480,h:320,x0:0,x1:260,y0:-600000,y1:400000,xt:[0,100,200],yt:[-600000,-300000,0,300000],yf:function(v){return fmt(v/10000)+' vạn';},xl:'Số ly bán ra mỗi ngày',yl:'Lợi nhuận mỗi ngày (won)',l:58});
    hline(P2,0,C.k,'0');hline(P2,-st.F,C.r,'4 4');tx(s2,P2.X(150),P2.Y(-st.F)+16,'Nếu đóng cửa thì −'+man(st.F,0),{'font-size':11,fill:C.r});
    curve(P2,function(q){return st.P*q-M.TC(q);},0,260,C.b,{wd:3});if(qs>0)dot(P2,qs,st.P*qs-M.TC(qs),C.k,6,'Tối đa');dot(P2,st.q,st.open?pr:-st.F,C.g,7,'Tôi');
    F.sc.innerHTML=card('Lợi nhuận hoạt động hôm nay',won(pr),pr>=0)+card('Lợi nhuận kinh tế (trừ giá trị đã bỏ qua)',won(eco),eco>=0)+card('Số ly cho lợi nhuận lớn nhất',qs>0?fmt(qs,0)+'ly':'Nên đóng cửa')+card('Giá hòa vốn / Giá ngừng sản xuất',won(M.bep())+' / '+won(M.shut));
    var zone=st.P>=M.bep()?'Lợi nhuận':st.P>=M.shut?'Lỗ nhưng vẫn hoạt động':'Đóng cửa';
    F.talk.innerHTML=says([['doc',Math.abs(pr-best)<1?'judge':'think',!st.open?(st.P<M.shut?'Giá thấp hơn đáy chi phí biến đổi bình quân nên đóng cửa là đúng. Lỗ bằng đúng chi phí cố định.':'Có thể mở cửa để kiếm được nhiều hơn chi phí biến đổi nhưng lại đóng cửa. Chi phí cố định '+man(st.F,0)+'sẽ mất hết.'):(Math.abs(st.q-qs)<=3?'Đây là điểm giá bằng chi phí cận biên. Đây là lựa chọn tốt nhất có thể làm hôm nay.':'Vẫn còn số ly tốt hơn. Hãy xem chỗ đường MC màu đỏ và đường giá màu xanh gặp nhau.')],
      ['asst','report','Khoảng đánh giá hiện tại là «'+zone+'」. Lợi nhuận hoạt động '+won(pr)+', kinh tế lợi nhuận '+won(eco)+'là.'],
      ['fly','magnify',hist.fcMoved?'Bạn đã thay đổi tiền thuê mặt bằng nhưng «số ly cho lợi nhuận lớn nhất» vẫn không đổi đúng không? Chi phí cố định không nằm trong chi phí cận biên (MC) của thêm một ly.':'Hãy thử thay đổi tiền thuê mặt bằng xem số ly cho lợi nhuận lớn nhất có thay đổi không.'],
      ['robo','calc',st.P<CAFE.atcMin()?'Hễ lỗ là phải đóng cửa ngay!':'Giá cao nên bán càng nhiều càng tốt! Bán 260 ly thôi nào!']]);window.Cast.fill(F.talk);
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
  var p=panes.auto,F=frame(p,{title:'Phòng quyết định tự động hóa nhà máy — Có nên đưa máy móc vào, và cần tiết kiệm đến mức nào?',
    situ:'Bạn quyết định có đưa thiết bị tự động hóa vào ngành sản xuất (doanh thu 20 tỷ, chi phí nhân công 4,5 tỷ) hay không. Cách xem kinh tế và chi phí nhân công (giả định) là điều kiện bạn không thể thay đổi, còn tỷ lệ tiết kiệm mà nhà cung cấp cam kết và quy mô thiết bị là những điều kiện bạn lựa chọn. Hãy xem cùng lúc điểm hòa vốn, lợi nhuận khi suy thoái và NPV (5 năm, lãi suất chiết khấu 10%).',
    back:'<a href="../06_operating_leverage.html">Chương 06 Đòn bẩy hoạt động và giả định chi phí nhân công</a> · <a href="../07_future_scenarios.html">Chương 07 Tỷ lệ cắt giảm biên s*</a> · <a href="../08_long_run_cost.html">Chương 08 NPV</a>'});
  var st={m:0,as:'B',s:40,dep:6.5,on:true},hist={touched:false,ok1:false,ok2:false,ok3:false};
  sliderRow(F.env,'Kinh tế — Thay đổi doanh thu',-30,10,1,st.m,function(v){if(v!==st.m)hist.touched=true;st.m=v;run();return (v>0?'+':'')+v+'%';},'auto_m');
  radioRow(F.env,'Giả định chi phí nhân công',[['B','Giả định B (chi phí biến đổi)'],['A','Giả định A (chi phí cố định)']],'B',function(v){st.as=v;hist.touched=true;run();});
  sliderRow(F.dec,'Tỷ lệ tiết kiệm chi phí nhân công s',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'auto_s');
  radioRow(F.dec,'Quy mô thiết bị',[[6.5,'3,25 tỷ (khấu hao 0,65 tỷ/năm)'],[13,'6,5 tỷ (khấu hao 1,3 tỷ/năm)']],6.5,function(v){st.dep=v;hist.touched=true;run();});
  var mk=missions(F,['Tìm tỷ lệ giảm chi phí ngưỡng — đặt ở tỷ lệ giảm khiến điểm hòa vốn trước và sau tự động hóa bằng nhau (s* ± 1%p)','Quan sát bẫy — Khi suy thoái (doanh thu −15% trở xuống) nếu tỷ lệ tiết kiệm nhỏ hơn s*, hãy kiểm tra hiệu ứng "boomerang" khi nhà máy tự động hóa có lợi nhuận nhỏ hơn','Thay đổi điều kiện — Sau khi đổi giả định chi phí nhân công sang A, tìm lại tỷ lệ tiết kiệm ngưỡng mới (± 1%p)']);
  var s1=sv(F.g1,640,320,'Doanh thu hòa vốn sau tự động hóa theo tỷ lệ tiết kiệm'),s2=sv(F.g2,480,320,'Lợi nhuận hoạt động theo thay đổi doanh thu: trước và sau tự động hóa');
  function run(){
    var R=AUTO.calc(st);
    var P=plane(s1,{w:640,h:320,x0:0,x1:60,y0:90,y1:220,xt:[0,10,20,30,40,50,60],yt:[100,130,160,190,220],xf:function(v){return v+'%';},xl:'Tỷ lệ tiết kiệm chi phí nhân công s',yl:'Doanh thu hòa vốn (trăm triệu)'});
    hline(P,R.bep0,C.mu,'6 4');curve(P,function(x){return AUTO.calc({m:st.m,as:st.as,s:x,dep:st.dep}).bep1;},0,60,C.r,{wd:3});
    if(R.star<=60){vline(P,R.star,C.k);tx(s1,P.X(R.star)+6,P.Y(214),'s* '+fmt(R.star,1)+'%',{'font-size':12,'font-weight':700});}
    vline(P,st.s,C.g,'2 4');dot(P,st.s,Math.min(220,R.bep1),C.r,6);stamp(s1,640,'Giáo án ② Giả định');
    var P2=plane(s2,{w:480,h:320,x0:-30,x1:10,y0:-40,y1:50,xt:[-30,-20,-10,0,10],yt:[-40,-20,0,20,40],xf:function(v){return (v>0?'+':'')+v+'%';},xl:'Thay đổi doanh thu',yl:'Lợi nhuận hoạt động (trăm triệu)',l:52});
    hline(P2,0,C.k,'0');curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi0;},-30,10,C.mu,{wd:2.5,dash:'6 4',n:2});curve(P2,function(x){return AUTO.calc({m:x,as:st.as,s:st.s,dep:st.dep}).oi1;},-30,10,C.r,{wd:3,n:2});
    vline(P2,st.m,C.g,'2 4');legend(P2,[['Trước tự động hóa',C.mu,'6 4'],['Sau tự động hóa',C.r]],70,40);
    var safer=R.bep1<R.bep0;
    F.sc.innerHTML=card('Trước → sau điểm hòa vốn',fmt(R.bep0,1)+' → '+fmt(R.bep1,1)+'trăm triệu',safer)+card('Lợi nhuận trước / sau theo tình hình kinh tế hiện tại',fmt(R.oi0,1)+' / '+fmt(R.oi1,1)+'trăm triệu',R.oi1>=R.oi0)+card('Tỷ lệ giảm chi phí ngưỡng s*',fmt(R.star,1)+'%')+card('NPV (5 năm, 10%)',fmt(R.npv,2)+'trăm triệu',R.npv>=0);
    F.talk.innerHTML=says([['doc',Math.abs(st.s-R.star)<=1?'judge':'think',Math.abs(st.s-R.star)<=1?'Tỷ lệ tiết kiệm hiện tại là ngưỡng. Đây là điểm mà dù có tự động hóa thì điểm hòa vốn vẫn không đổi.':safer?'Tỷ lệ tiết kiệm lớn hơn ngưỡng nên điểm hòa vốn giảm xuống.':'Tỷ lệ tiết kiệm nhỏ hơn ngưỡng nên điểm hòa vốn tăng lên. Đây là tự động hóa làm tăng rủi ro.'],
      ['asst','report','Giả định '+st.as+', khấu hao '+st.dep+'trăm triệu → s* = '+fmt(R.star,1)+'%. Doanh thu '+(st.m>0?'+':'')+st.m+'% thì lợi nhuận '+fmt(R.oi0,1)+'trăm triệu → '+fmt(R.oi1,1)+'trăm triệu.'],
      ['fly','magnify',st.m<=-15&&!safer?'Thấy chưa, khi suy thoái mà tiết kiệm không đủ thì tiền trả góp máy móc lại tăng thêm. Đó chính là cú dội ngược.':'Hãy hạ kinh tế xuống dưới −15% và đặt tỷ lệ tiết kiệm thấp hơn s*. Hai đường bên phải sẽ đảo ngược.'],
      ['robo','calc','Máy móc không nhận lương, nên tự động hóa luôn có lợi!']]);window.Cast.fill(F.talk);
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
  var p=panes.future,F=frame(p,{title:'Trung tâm kịch bản tương lai — Cách giữ vững ngành khi tiền lương tăng',
    situ:'Bạn phụ trách một trong sáu ngành của Giáo án ①. Tốc độ tăng lương là điều kiện do biến động dân số quyết định. Các ứng phó bạn có thể chọn gồm hai cách: mở rộng tuyển dụng lao động nước ngoài (giảm một phần ba mức tăng lương) và tỷ lệ tiết kiệm nhờ tự động hóa (khấu hao cũng tăng theo). Mục tiêu là giữ được lợi nhuận kinh doanh cơ bản.',
    back:'<a href="../07_future_scenarios.html">Chương 07 Ba viễn cảnh tương lai</a> · <a href="../05_industry_cost_structure.html">Chương 05 Cơ cấu chi phí theo ngành</a> · <a href="../06_operating_leverage.html">Chương 06 Giả định chi phí nhân công</a>'});
  var st={k:'svc',w:15,foreign:false,s:0},hist={touched:false,ok1:false,ok2:false,ok3:false};
  radioRow(F.env,'Ngành được giao',IND.map(function(d){return [d.k,d.n];}),'svc',function(v){st.k=v;hist.touched=true;run();});
  sliderRow(F.env,'Tỷ lệ tăng lương',0,25,1,st.w,function(v){if(v!==st.w)hist.touched=true;st.w=v;run();return v+'%';},'fut_w');
  radioRow(F.dec,'Mở rộng thuê lao động nước ngoài',[[false,'Không làm'],[true,'Làm (giảm mức tăng xuống còn một phần ba)']],false,function(v){st.foreign=v;hist.touched=true;run();});
  sliderRow(F.dec,'Tỷ lệ tiết kiệm nhờ tự động hóa',0,60,1,st.s,function(v){if(v!==st.s)hist.touched=true;st.s=v;run();return v+'%';},'fut_s');
  var mk=missions(F,['Ngành dịch vụ, lương +15%, không thuê lao động nước ngoài — Tìm tỷ lệ tiết kiệm nhờ tự động hóa nhỏ nhất để lấy lại lợi nhuận hoạt động cơ sở (trong khoảng giá trị tối thiểu cần thiết + 1%p)','Quan sát bẫy — Chọn ngành phân phối, không có ứng phó (tự động hóa 0%, không có lao động nước ngoài) và chịu cú sốc lương +15%, rồi kiểm tra xem cú sốc có nhỏ hơn −15% không','Thay đổi điều kiện — Trong ngành dịch vụ, bật mở rộng thuê lao động nước ngoài và tìm lại tỷ lệ tiết kiệm nhỏ nhất để lấy lại lợi nhuận hoạt động cơ sở (giá trị cần thiết sẽ giảm)']);
  var s1=sv(F.g1,640,320,'Lợi nhuận hoạt động của 6 ngành sau khi lương tăng (không ứng phó)'),s2=sv(F.g2,480,320,'Lợi nhuận hoạt động của ngành được giao theo tỷ lệ tiết kiệm từ tự động hóa');
  function need(d,foreign){for(var x=0;x<=60;x++)if(FUT.oi(d,st.w/100,foreign,x/100)>=K.scen(d,'base').oi0-1e-9)return x;return null;}
  function run(){
    var d=K.indBy(st.k),base=K.scen(d,'base').oi0,now=FUT.oi(d,st.w/100,st.foreign,st.s/100),shock=FUT.oi(d,st.w/100,false,0),nd=need(d,st.foreign);
    s1.innerHTML='';var x0=150,sc=440/60;E('line',{x1:x0,x2:x0,y1:20,y2:300,stroke:C.k},s1);
    IND.forEach(function(q,i){var b=K.scen(q,'base').oi0,o=FUT.oi(q,st.w/100,false,0),y=26+i*46;E('rect',{x:x0,y:y,width:b*sc,height:16,fill:'#c9d1da'},s1);E('rect',{x:x0,y:y+18,width:Math.max(1,o*sc),height:16,fill:q.k===st.k?C.r:'#e8a9a7'},s1);
      tx(s1,x0-8,y+22,q.n,{'font-size':12,'text-anchor':'end','font-weight':q.k===st.k?700:400});tx(s1,x0+Math.max(o,0)*sc+5,y+31,fmt(o,2)+' ('+fmt((o/b-1)*100,1)+'%)',{'font-size':11,fill:C.r,'font-weight':700});});
    tx(s1,x0,316,'Xám = lợi nhuận hoạt động cơ sở · Đỏ = lương +'+st.w+'% sau (trăm triệu won, không có đối chiếu)',{'font-size':11,fill:C.mu});stamp(s1,640,'Giáo án ① Phương thức kịch bản');
    var y0=Math.min(0,Math.floor(shock-5)),y1=Math.ceil(Math.max(base,FUT.oi(d,st.w/100,true,0.6))+5),yt=[];for(var j=0;j<=4;j++)yt.push(Math.round(y0+(y1-y0)*j/4));var P2=plane(s2,{w:480,h:320,x0:0,x1:60,y0:y0,y1:y1,xt:[0,20,40,60],xf:function(v){return v+'%';},xl:'Tỷ lệ tiết kiệm nhờ tự động hóa',yl:'Lợi nhuận hoạt động (trăm triệu)',l:52,yt:yt});
    hline(P2,base,C.k,'5 4');tx(s2,P2.X(1),P2.Y(base)-6,'Cơ sở '+fmt(base,1)+'trăm triệu',{'font-size':11});
    curve(P2,function(x){return FUT.oi(d,st.w/100,false,x/100);},0,60,C.r,{wd:2.5,n:60});curve(P2,function(x){return FUT.oi(d,st.w/100,true,x/100);},0,60,C.b,{wd:2.5,dash:'6 4',n:60});
    vline(P2,st.s,C.g,'2 4');dot(P2,st.s,now,C.g,7,fmt(now,1)+'trăm triệu');legend(P2,[['Không thuê lao động nước ngoài',C.r],['Mở rộng thuê lao động nước ngoài',C.b,'6 4']],250,40);
    F.sc.innerHTML=card('Lợi nhuận hoạt động ban đầu',fmt(base,1)+'trăm triệu')+card('Nếu chịu cú sốc mà không ứng phó',fmt(shock,2)+'trăm triệu ('+fmt((shock/base-1)*100,1)+'%)',shock>=base)+card('Sau phương án ứng phó của tôi',fmt(now,2)+'trăm triệu',now>=base-1e-9)+card('Tỷ lệ tiết kiệm tối thiểu để khôi phục mức cơ sở',nd==null?'Trên 60%':nd+'%');
    F.talk.innerHTML=says([['doc',now>=base-1e-9?'judge':'think',now>=base-1e-9?'Bạn đã giữ được lợi nhuận hoạt động ban đầu. Câu hỏi tiếp theo là liệu tỷ lệ tiết kiệm đó có thực sự khả thi hay không.':'Lợi nhuận hoạt động cơ sở vẫn ('+fmt(base,1)+'chưa đạt (trăm triệu).'],
      ['asst','report',d.n+' Lương '+fmt(d.L,1)+'trăm triệu, lương +'+st.w+'%'+(st.foreign?'(sau khi đệm +'+fmt(st.w/3,1)+'%)':'')+' → Lợi nhuận hoạt động '+fmt(now,2)+'trăm triệu.'],
      ['fly','magnify',st.k==='ret'?'Ngành phân phối có tiền lương nhỏ so với lợi nhuận nên cùng một cú sốc cũng ít đau hơn. Cơ cấu chi phí quyết định mức độ của cú sốc.':'Khi bật thuê lao động nước ngoài thì tỷ lệ tiết kiệm cần thiết có giảm không? Nhưng cũng nhớ hạn chế mà giáo án nêu là các công việc lành nghề khó thay thế dễ dàng.'],
      ['robo','calc','Cứ đi đến tỷ lệ tiết kiệm 60% là chắc chắn có lợi! Tiết kiệm càng nhiều càng tốt mà!']]);window.Cast.fill(F.talk);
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
