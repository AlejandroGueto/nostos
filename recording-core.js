/* Extractive summaries: selects original sentences; never invents meeting decisions. */
(function(root){
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const stop=new Set('para como donde cuando porque sobre entre desde hasta este esta estos estas eso esa ese una unos unas los las del con por que hay muy mas pero tambien todo todos cada tenemos tiene hacer hemos pueden puede esto son ser estar haber aqui alli luego ahora entonces bueno vale pues'.split(' '));
 function tokens(s){return fold(s).match(/[a-záéíóúñ]{4,}/g)?.filter(w=>!stop.has(w))||[];}
 function analyze(text){
  const source=String(text||'').trim().slice(0,200000);
  const sentences=source.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(Boolean).slice(0,3000);
  const counts=new Map();for(const s of sentences)for(const w of new Set(tokens(s)))counts.set(w,(counts.get(w)||0)+1);
  const ranked=sentences.map((s,i)=>({s,i,score:tokens(s).reduce((n,w)=>n+(counts.get(w)||0),0)/Math.sqrt(Math.max(1,tokens(s).length))}));
  const unique=ranked.filter((x,i,a)=>a.findIndex(y=>fold(y.s)===fold(x.s))===i);
  const selected=unique.sort((a,b)=>b.score-a.score).slice(0,Math.min(6,Math.max(1,Math.ceil(sentences.length*.35)))).sort((a,b)=>a.i-b.i);
  const keywords=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,6).map(([w])=>w);
  const used=new Set();const outline=keywords.map(word=>({topic:word,sentences:sentences.filter(s=>tokens(s).includes(word)&&!used.has(s)).slice(0,2).map(s=>{used.add(s);return s;})})).filter(x=>x.sentences.length);
  const actions=sentences.filter(s=>/\b(hay que|tenemos que|debemos|pendiente|tarea|se acuerda|acordamos|me encargo|se encargara|recordar|enviar|preparar|revisar|entregar)\b/.test(fold(s))).slice(0,20);
  return {summary:selected.map(x=>x.s),outline,actions:[...new Set(actions)],sentenceCount:sentences.length};
 }
 const api={analyze};if(typeof module!=='undefined')module.exports=api;else root.NostosRecordingCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
