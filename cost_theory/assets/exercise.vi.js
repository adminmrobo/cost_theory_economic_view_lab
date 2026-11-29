/* 연습 문제 채점 (기록은 이 화면에만, 저장하지 않음) */
(function(){
'use strict';
var ANS=window.EXANS||{},done={};
function parse(v){v=String(v).replace(/[,\s]/g,'').replace(/[−–]/g,'-');if(v==='')return NaN;return Number(v);}
function score(){
  var tot=0,ok=0;
  document.querySelectorAll('.exsc').forEach(function(p){var ch=p.dataset.ch,ids=Object.keys(ANS).filter(function(k){return k.slice(1,3)===ch;}),tried=ids.filter(function(k){return k in done;});
    if(!tried.length)return;var good=tried.filter(function(k){return done[k];}).length,pct=Math.round(good/ids.length*100);tot+=ids.length;ok+=good;
    var link=p.querySelector('a').outerHTML;
    p.innerHTML='Điểm chương này: <b>'+good+' / '+ids.length+'</b> ('+pct+'%)'+(tried.length<ids.length?' · Số bài chưa giải '+(ids.length-tried.length)+'cái':'')+(pct<70&&tried.length===ids.length?' · <span class="a">Bạn nên mở phần lời giải và xem lại chương này</span>':'')+' · '+link;});
  var n=Object.keys(done).length,g=Object.keys(done).filter(function(k){return done[k];}).length,T=document.getElementById('extotal');
  if(T)T.innerHTML=n?'Bài đã chấm <b>'+n+' / '+Object.keys(ANS).length+'</b> · Số câu đúng <b>'+g+'</b> ('+Math.round(g/n*100)+'%)':'Chưa có bài nào được chấm điểm.';}
document.querySelectorAll('.exq').forEach(function(q){
  var id=q.dataset.id,inp=q.querySelector('input'),fb=q.querySelector('.exfb'),b=q.querySelector('.exgo');
  function go(){var v=parse(inp.value);
    if(isNaN(v)){fb.className='exfb a';fb.textContent='Vui lòng nhập số (có hoặc không có dấu phẩy đều được).';return;}
    var right=Math.abs(v-ANS[id])<1e-9;done[id]=right;
    fb.className='exfb '+(right?'g':'r');
    fb.textContent=right?'Chính xác! Hãy mở lời giải để kiểm tra xem có giống cách làm của bạn không.':'Tiếc quá. Hãy suy nghĩ lại hoặc mở «Xem lời giải từng bước».';
    score();}
  b.addEventListener('click',go);inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go();}});});
})();
