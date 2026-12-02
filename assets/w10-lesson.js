/* Week 10 lesson widgets. Mount with <div class="widget" data-widget="sampler">. Needs app.js (h, prep-ready). */
(function(){
function sampler(root){
  const T={"Neural networks are a type of":[["machine",.5],["model",.25],["artificial",.24],["tool",.01]],
    "machine":[["learning",.99],["where",.01]],"model":[["that",.5],["used",.3],[".",.2]],"artificial":[["intelligence",.97],["neuron",.03]],"tool":[["for",.7],[".",.3]],
    "learning":[["model",.6],["algorithm",.3],["that",.1]],"intelligence":[[".",.6],["model",.4]],"algorithm":[[".",1]],"that":[["learns",.7],["predicts",.3]],"learns":[["from",.9],[".",.1]],"from":[["data",1]],"data":[[".",1]],"predicts":[["labels",1]],"labels":[[".",1]],"used":[["for",1]],"for":[["prediction",1]],"prediction":[[".",1]],"where":[["data",1]],"neuron":[[".",1]]};
  const out=h("div",{class:"log",style:"min-height:60px;white-space:pre-wrap"});
  const greedy=h("input",{type:"checkbox"});
  const go=h("button",{class:"primary",type:"button"},"Generate");
  const many=h("button",{type:"button"},"Generate 200 and count the first word");
  root.append(h("p",{class:"small muted",style:"margin:.2em 0"},"Press Generate several times. Each word is drawn at random according to its probability, so you'll get different sentences. Tick “greedy” to always take the most probable word."),
    h("div",{class:"row"},go,many,h("label",{},greedy," greedy (always pick the most probable)")),out);
  function pickFrom(opts){
    if(greedy.checked) return opts.reduce((a,b)=>b[1]>a[1]?b:a);
    let r=Math.random(),c=0; return opts.find(o=>(c+=o[1])>=r)||opts[opts.length-1];
  }
  /* a few two-word contexts override the one-word table, so "machine learning model" usually ends the sentence (as in Lesson 1) */
  const T2={"learning model":[[".",.6],["that",.3],["used",.1]]};
  function one(){ let s="Neural networks are a type of", last=s, prev=""; const steps=[];
    for(let i=0;i<10;i++){ const opts=T2[prev+" "+last]||T[last]; if(!opts) break; const p=pickFrom(opts);
      steps.push(`${p[0]} (${Math.round(p[1]*100)}%)`); s+=(p[0]==="."?"":" ")+p[0]; prev=last; last=p[0]; if(p[0]===".") break; }
    return {s,steps};
  }
  go.onclick=()=>{ const r=one(); out.textContent=r.s+"\nchoices: "+r.steps.join(" → "); };
  many.onclick=()=>{ const c={}; for(let i=0;i<200;i++){ const p=pickFrom(T["Neural networks are a type of"]); c[p[0]]=(c[p[0]]||0)+1; }
    out.textContent="First word over 200 generations:\n"+["machine","model","artificial","tool"].map(w=>`${w}: ${c[w]||0}`).join("\n")+"\n(expected about 100, 50, 48, 2"+(greedy.checked?"; greedy gives machine every time":"")+")"; };
}
document.addEventListener("prep-ready",()=>{
  document.querySelectorAll("[data-widget=sampler]").forEach(sampler);
});
})();
