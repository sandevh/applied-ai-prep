/* Week 11 lesson widgets. Mount with <div class="widget" data-widget="qcorridor">. Needs app.js (h, prep-ready). */
(function(){
function qcorridor(root){
  const aI=h("input",{type:"number",step:"0.1",min:"0",max:"1",value:0.5,style:"width:70px"});
  const gI=h("input",{type:"number",step:"0.05",min:"0",max:"1",value:0.9,style:"width:70px"});
  const run=h("button",{class:"primary",type:"button"},"Run one episode");
  const reset=h("button",{type:"button"},"Reset");
  const out=h("div"), log=h("div",{class:"log",style:"white-space:pre-wrap"});
  root.append(h("p",{class:"small muted",style:"margin:.2em 0"},"Each click runs one episode: the agent walks Right from S1 to the Goal and applies the Q-learning update at each step. Change α or γ (this resets the table) and see how the values evolve."),
    h("div",{class:"row"},"α ",aI," γ ",gI,run,reset),out,log);
  let Q,ep;
  const r3=x=>Math.round(x*1000)/1000;
  function draw(){ out.innerHTML=`<div class="tbl-wrap"><table class="mono center"><tr><th>after episode</th><th>Q(S1,Right)</th><th>Q(S2,Right)</th><th>Q(S3,Right)</th></tr><tr><td>${ep}</td><td>${r3(Q.S1)}</td><td>${r3(Q.S2)}</td><td>${r3(Q.S3)}</td></tr></table></div>`; }
  function rs(){ Q={S1:0,S2:0,S3:0}; ep=0; log.textContent=""; draw(); }
  run.onclick=()=>{ const a=+aI.value,g=+gI.value; ep++; const nx={S1:"S2",S2:"S3",S3:"Goal"}; const lines=[`Episode ${ep}:`];
    ["S1","S2","S3"].forEach(s=>{ const s2=nx[s], r=s2==="Goal"?10:0, m=s2==="Goal"?0:Q[s2], old=Q[s]; const tgt=r+g*m; Q[s]=old+a*(tgt-old);
      lines.push(`  ${s}→${s2}: target = ${r} + ${g}×${r3(m)} = ${r3(tgt)};  Q(${s}) = ${r3(old)} + ${a}×(${r3(tgt)} − ${r3(old)}) = ${r3(Q[s])}`); });
    log.textContent=lines.join("\n")+"\n"+log.textContent; draw(); };
  reset.onclick=rs; aI.onchange=gI.onchange=rs; rs();
}
document.addEventListener("prep-ready",()=>{
  document.querySelectorAll("[data-widget=qcorridor]").forEach(qcorridor);
});
})();
