// Minimal client-side keyword suggestion (heuristic). Useful as an on-device AI-like helper.
(function(){
  const stopwords = new Set(['the','and','a','to','of','in','for','is','on','with','that','this','it','as','an','by','be','are','at']);

  function suggestKeywords(text, topN=8){
    if(!text) return [];
    const words = text.toLowerCase().replace(/[\W_]+/g,' ').split(/\s+/).filter(Boolean);
    const freq = Object.create(null);
    for(const w of words){
      if(w.length<3) continue;
      if(stopwords.has(w)) continue;
      freq[w] = (freq[w]||0) + 1;
    }
    return Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,topN).map(x=>x[0]);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    const ta = document.getElementById('pageContent');
    const btn = document.getElementById('suggest');
    const out = document.getElementById('suggestions');
    btn.addEventListener('click', ()=>{
      const kws = suggestKeywords(ta.value,10);
      if(kws.length===0) out.innerHTML = '<em>No suggestions — add more content.</em>';
      else out.innerHTML = '<strong>Suggested keywords:</strong> ' + kws.map(k=>`<code>${k}</code>`).join(' ');
    });
  });

})();
