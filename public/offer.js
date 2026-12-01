(function(){
  var K='up26_offer_start',D=3*864e5,s=+localStorage.getItem(K);
  if(!s){s=Date.now();localStorage.setItem(K,s);}
  var el=document.getElementById('offerBanner');if(!el)return;
  var st=document.createElement('style');st.textContent='@keyframes ofg{0%,100%{box-shadow:0 0 30px -10px rgba(236,72,153,.5)}50%{box-shadow:0 0 50px -6px rgba(139,92,246,.7)}}.ofb{animation:ofg 3s ease-in-out infinite}';document.head.appendChild(st);
  var box=function(id,l,c){return '<div class="flex flex-col items-center justify-center w-14 h-14 rounded-xl border border-white/10 bg-black/60"><span id="'+id+'" class="font-mono text-lg font-bold '+c+'">00</span><span class="text-[8px] tracking-widest text-neutral-500">'+l+'</span></div>'};
  var chip=function(n,o,p,c){return '<span class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white">'+n+': <s class="text-neutral-500">'+o+'</s> <b class="'+c+'">'+p+'</b></span>'};
  el.innerHTML='<div class="ofb mx-auto max-w-6xl rounded-3xl border border-pink-500/30 bg-gradient-to-r from-[#1a0b1e] via-[#0d0d18] to-[#0b1420] p-6 sm:p-8 flex flex-col lg:flex-row gap-6 lg:items-center justify-between"><div class="space-y-3"><span class="inline-block rounded-full border border-pink-500/40 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-pink-300">Limited Period Offer – Valid for 3 Days Only.</span><h2 class="font-sans text-xl sm:text-3xl font-extrabold tracking-tight text-white">MEGA WEBSITE DEVELOPMENT OFFER – FLAT DISCOUNTS!</h2><div class="flex flex-wrap gap-2">'+chip('Starter','₹3,000','₹1,000','text-cyan-400')+chip('Pro','₹10,000','₹8,000','text-cyan-400')+chip('Pro Max','₹45,000','₹35,000','text-amber-300')+'</div></div><div class="flex items-center gap-2">'+box('ofD','DAYS','text-white')+':'+box('ofH','HRS','text-cyan-400')+':'+box('ofM','MIN','text-violet-400')+':'+box('ofS','SEC','text-amber-300')+'</div></div>';
  function t(){var r=Math.max(0,s+D-Date.now()),p=function(n){return String(n).padStart(2,'0')};
    ofD.textContent=p(Math.floor(r/864e5));ofH.textContent=p(Math.floor(r/36e5)%24);ofM.textContent=p(Math.floor(r/6e4)%60);ofS.textContent=p(Math.floor(r/1e3)%60);}
  t();setInterval(t,1000);
})();
