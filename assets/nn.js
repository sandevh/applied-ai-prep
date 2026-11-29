/* Week 8 widgets: perceptron calculator, perceptron learning-rule stepper, XOR network, softmax */
(function(){
const r3=x=>Math.round(x*1000)/1000;
function perceptron(root){
  const mk=(v,w)=>h("input",{type:"number",step:"any",value:v,style:`width:${w||76}px`});
  const xs=[mk(3),mk(1),mk(3)], ws=[mk(-0.1),mk(0.2),mk(0.8)], b=mk(0.6), th=mk(0), op=h("select",{},h("option",{value:">"},"y = 1 if z > θ"),h("option",{value:">="},"y = 1 if z ≥ θ"));
  const out=h("div");
  const tbl=h("table",{},h("tr",{},h("th",{},"Input"),h("th",{},"x"),h("th",{},"w"),h("th",{},"x·w")));
  const cells=[]; ["x₁","x₂","x₃"].forEach((n,i)=>{ const c=h("td",{class:"mono"}); cells.push(c); tbl.append(h("tr",{},h("td",{},n),h("td",{},xs[i]),h("td",{},ws[i]),c)); });
  const bc=h("td",{class:"mono"}); tbl.append(h("tr",{},h("td",{},"bias"),h("td",{},"1"),h("td",{},b),bc));
  root.append(h("div",{class:"tbl-wrap",style:"max-width:520px"},tbl),h("div",{class:"row"},"Activation: ",op," θ = ",th),out);
  function run(){ let z=+b.value; xs.forEach((x,i)=>{ const p=(+x.value)*(+ws[i].value); cells[i].textContent=r3(p); z+=p; }); bc.textContent=r3(+b.value);
    const y = op.value===">" ? (z>+th.value?1:0) : (z>=+th.value?1:0);
    out.innerHTML=`<div class="formula">z = Σ xᵢwᵢ + b = <b>${r3(z)}</b> &nbsp;→&nbsp; y = <b>${y}</b><span class="cap">${r3(z)} ${y?(op.value===">"?">":"≥"):(op.value===">"?"≤":"<")} θ = ${th.value}</span></div>`; }
  [...xs,...ws,b,th,op].forEach(e=>e.oninput=e.onchange=run); run();
}
function learnRule(root){
  const data=[{n:"A",x:[3,1,3],t:1},{n:"B",x:[0,1,0],t:0},{n:"D",x:[1,2,0],t:1}];
  const eta=h("input",{type:"number",step:"any",value:0.25,style:"width:70px"}); const pick=h("select",{},...data.map((d,i)=>h("option",{value:i},`Email ${d.n}: x = (${d.x}), t = ${d.t}`))); pick.value="1";
  const bS=h("button",{class:"primary"},"Apply rule once"), bR=h("button",{},"Reset weights"); const out=h("div",{class:"log"});
  root.append(h("div",{class:"row"},"η = ",eta,pick,bS,bR),out);
  let w,b,lines;
  const z=d=>d.x.reduce((s,x,i)=>s+x*w[i],0)+b, y=d=>z(d)>0?1:0;
  function state(){ return `w = (${w.map(r3).join(", ")}), b = ${r3(b)}   →  `+data.map(d=>`z_${d.n} = ${r3(z(d))} (${y(d)?"spam":"not spam"}${y(d)===d.t?" ✓":" ✗"})`).join("   "); }
  function reset(){ w=[-0.1,0.2,0.8]; b=0.6; lines=["start: "+state()]; out.textContent=lines.join("\n"); }
  bS.onclick=()=>{ const d=data[+pick.value], e=+eta.value, err=d.t-y(d);
    if(err===0){ lines.push(`Email ${d.n} already correct (t − y = 0): no change.`); }
    else { w=w.map((wi,i)=>wi+e*err*d.x[i]); b=b+e*err; lines.push(`Email ${d.n}: t − y = ${err} → w ← w + ${e}·(${err})·x, b ← b + ${e}·(${err})\n   ${state()}`); }
    out.textContent=lines.join("\n"); out.scrollTop=out.scrollHeight; };
  bR.onclick=reset; reset();
}
function xor(root){
  const step=z=>z>0?1:0; const rows=[[0,0],[0,1],[1,0],[1,1]];
  let s=`<div class="tbl-wrap"><table class="mono center"><tr><th>x₁</th><th>x₂</th><th>OR: x₁+x₂−0.5</th><th>AND: x₁+x₂−1.5</th><th>out: OR−AND−0.5</th><th>XOR</th></tr>`;
  rows.forEach(([a,b])=>{ const o=step(a+b-0.5), n=step(a+b-1.5), z=o-n-0.5; s+=`<tr><td>${a}</td><td>${b}</td><td>${r3(a+b-0.5)} → ${o}</td><td>${r3(a+b-1.5)} → ${n}</td><td>${r3(z)}</td><td><b>${step(z)}</b></td></tr>`; });
  root.insertAdjacentHTML("beforeend",s+"</table></div>");
}
function softmax(root){
  const inp=h("input",{type:"text",value:"2, 1, 0.1",style:"width:220px;font-family:var(--mono)"}); const out=h("div");
  root.append(h("div",{class:"row"},"Scores z (logits): ",inp),out);
  function run(){ const z=inp.value.split(",").map(Number); if(z.some(isNaN)) return; const e=z.map(Math.exp), s=e.reduce((a,b)=>a+b,0);
    out.innerHTML=`<div class="tbl-wrap"><table class="mono"><tr><th>z</th><th>eᶻ</th><th>softmax = eᶻ / Σeᶻ</th></tr>${z.map((v,i)=>`<tr><td>${v}</td><td>${r3(e[i])}</td><td><b>${r3(e[i]/s)}</b></td></tr>`).join("")}<tr><td></td><td>Σ = ${r3(s)}</td><td>sum = 1</td></tr></table></div>`; }
  inp.oninput=run; run();
}
document.addEventListener("prep-ready",()=>{
  document.querySelectorAll("[data-widget=perceptron]").forEach(perceptron);
  document.querySelectorAll("[data-widget=learnrule]").forEach(learnRule);
  document.querySelectorAll("[data-widget=xor]").forEach(xor);
  document.querySelectorAll("[data-widget=softmax]").forEach(softmax);
});
})();
