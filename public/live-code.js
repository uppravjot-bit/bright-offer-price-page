(function(){
  var C={
html:['<!-- UP26.in Landing -->','<section class="hero">','  <h1>We Build Websites</h1>','  <p>That build your business.</p>','  <a href="/pricing" class="btn">Get Started</a>','</section>'],
css:['.hero {','  display: grid;','  place-items: center;','  background: #030303;','  color: #fff;','}','.btn { border-radius: 999px; }'],
react:['import { useState } from "react";','','export default function App() {','  const [plan, setPlan] = useState("Pro");','  return (','    <Hero title="We Build Websites" />','    <Pricing active={plan} onSelect={setPlan} />','  );','}']};
  var cur='html',idx=0,timer,el=document.getElementById('liveCode');if(!el)return;
  var st=document.createElement('style');st.textContent='@keyframes lcb{50%{opacity:0}}.lcc{display:inline-block;width:8px;height:1.1em;background:#22d3ee;vertical-align:middle;animation:lcb 1s steps(1) infinite}';document.head.appendChild(st);
  function esc(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
  function hl(x){x=esc(x);
    return x.replace(/(&quot;|"[^"]*")/g,'<span style="color:#86efac">$1</span>')
     .replace(/\b(import|from|export|default|function|const|return)\b/g,'<span style="color:#c084fc">$1</span>')
     .replace(/(&lt;\/?)([A-Za-z0-9]+)/g,'$1<span style="color:#f472b6">$2</span>')
     .replace(/([a-z-]+)(:\s)/g,'<span style="color:#22d3ee">$1</span>$2')
     .replace(/(&lt;!--.*--&gt;)/g,'<span style="color:#737373">$1</span>');}
  function render(){var t=C[cur].join('\n').slice(0,idx);el.innerHTML=hl(t)+'<span class="lcc"></span>';}
  function tick(){var full=C[cur].join('\n');idx++;render();if(idx>=full.length){clearInterval(timer);setTimeout(function(){idx=0;start();},2500);}}
  function start(){clearInterval(timer);timer=setInterval(tick,35);}
  window.liveTab=function(k){cur=k;idx=0;document.querySelectorAll('.ltab').forEach(function(b){var a=b.dataset.ltab===k;b.classList.toggle('bg-white/10',a);b.classList.toggle('text-white',a);b.classList.toggle('border-white/10',a);});start();};
  window.liveCopy=function(){navigator.clipboard.writeText(C[cur].join('\n'));var l=document.getElementById('copyCodeLabel');if(l){l.textContent='Copied!';setTimeout(function(){l.textContent='Copy'},1500);}};
  liveTab('html');
})();
