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
    p.innerHTML='本章得分：<b>'+good+' / '+ids.length+'</b> ('+pct+'%)'+(tried.length<ids.length?' · 아직 안 푼 문제 '+(ids.length-tried.length)+'个':'')+(pct<70&&tried.length===ids.length?' · <span class="a">풀이를 펼쳐 보고 장을 다시 보는 것을 권해요</span>':'')+' · '+link;});
  var n=Object.keys(done).length,g=Object.keys(done).filter(function(k){return done[k];}).length,T=document.getElementById('extotal');
  if(T)T.innerHTML=n?'已批改题目 <b>'+n+' / '+Object.keys(ANS).length+'</b> · 答对题数 <b>'+g+'</b> ('+Math.round(g/n*100)+'%)':'尚未批改任何题目。';}
document.querySelectorAll('.exq').forEach(function(q){
  var id=q.dataset.id,inp=q.querySelector('input'),fb=q.querySelector('.exfb'),b=q.querySelector('.exgo');
  function go(){var v=parse(inp.value);
    if(isNaN(v)){fb.className='exfb a';fb.textContent='请输入数字（带逗号也可以）。';return;}
    var right=Math.abs(v-ANS[id])<1e-9;done[id]=right;
    fb.className='exfb '+(right?'g':'r');
    fb.textContent=right?'回答正确！展开解析，看看是否与你的方法一致。':'可惜。请再想一想，或展开「查看分步解析」。';
    score();}
  b.addEventListener('click',go);inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go();}});});
})();
