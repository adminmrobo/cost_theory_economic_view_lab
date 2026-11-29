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
    p.innerHTML='This chapter score: <b>'+good+' / '+ids.length+'</b> ('+pct+'%)'+(tried.length<ids.length?' · Unsolved problems '+(ids.length-tried.length)+'pcs':'')+(pct<70&&tried.length===ids.length?' · <span class="a">We recommend opening the solution and reviewing the chapter again</span>':'')+' · '+link;});
  var n=Object.keys(done).length,g=Object.keys(done).filter(function(k){return done[k];}).length,T=document.getElementById('extotal');
  if(T)T.innerHTML=n?'Problems graded <b>'+n+' / '+Object.keys(ANS).length+'</b> · Questions answered correctly <b>'+g+'</b> ('+Math.round(g/n*100)+'%)':'No problems graded yet.';}
document.querySelectorAll('.exq').forEach(function(q){
  var id=q.dataset.id,inp=q.querySelector('input'),fb=q.querySelector('.exfb'),b=q.querySelector('.exgo');
  function go(){var v=parse(inp.value);
    if(isNaN(v)){fb.className='exfb a';fb.textContent='Please enter a number (commas are fine).';return;}
    var right=Math.abs(v-ANS[id])<1e-9;done[id]=right;
    fb.className='exfb '+(right?'g':'r');
    fb.textContent=right?'Correct! Expand the solution and check whether it matches your method.':'Not quite. Try again, or expand "View step-by-step solution."';
    score();}
  b.addEventListener('click',go);inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go();}});});
})();
