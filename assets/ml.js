/* Week 7 widgets: gradient descent, Gini split calculator, k-means stepper, confusion-matrix metrics */
(function(){
const r3=x=>Math.round(x*1000)/1000;

/* ---------- gradient descent on the 5-flower example ---------- */
function gd(root){
  const X=[1.4,3.5,3.8,5.1,5.6], Y=[0.2,1.0,1.1,2.0,2.4];
  const lr=h("select",{},...[["0.002","0.002 (too small)"],["0.02","0.02 (good)"],["0.05","0.05"],["0.09","0.09 (too large)"]].map(([v,t])=>h("option",{value:v},t))); lr.value="0.02";
  const b1=h("button",{class:"primary"},"1 step"), b10=h("button",{},"10 steps"), b100=h("button",{},"100 steps"), br=h("button",{},"Reset");
  const svg=h("div"), stat=h("div",{class:"row small"});
  root.append(h("div",{class:"row"},"Learning rate α ",lr,b1,b10,b100,br),stat,svg);
  let w0,w1,it,hist;
  const mse=()=>X.reduce((s,x,i)=>s+(w0+w1*x-Y[i])**2,0)/X.length;
  function reset(){ w0=0;w1=0;it=0;hist=[mse()]; draw(); }
  function step(n){ const a=+lr.value; for(let k=0;k<n;k++){ let g0=0,g1=0; X.forEach((x,i)=>{ const e=w0+w1*x-Y[i]; g0+=e; g1+=e*x; }); g0*=2/X.length; g1*=2/X.length; w0-=a*g0; w1-=a*g1; it++; hist.push(mse()); if(!isFinite(w0)||Math.abs(w0)>1e6) break; } draw(); }
  function draw(){
    const W=640,H=260, px=x=>30+x/7*280, py=y=>230-y/3*210;
    let s=`<svg viewBox="0 0 ${W} ${H}" style="font-family:var(--font)"><rect x="30" y="20" width="280" height="210" fill="none" stroke="var(--line)"/>`;
    s+=`<text x="170" y="252" font-size="11" text-anchor="middle" fill="var(--muted)">petal length x (cm)</text><text x="12" y="125" font-size="11" fill="var(--muted)" transform="rotate(-90 12 125)">width y</text>`;
    const l1=w0, l2=w0+w1*7; s+=`<line x1="${px(0)}" y1="${py(l1)}" x2="${px(7)}" y2="${py(l2)}" stroke="var(--accent)" stroke-width="2.5" clip-path="url(#c1)"/>`;
    s+=`<clipPath id="c1"><rect x="30" y="20" width="280" height="210"/></clipPath>`;
    X.forEach((x,i)=>{ s+=`<line x1="${px(x)}" y1="${py(Y[i])}" x2="${px(x)}" y2="${py(w0+w1*x)}" stroke="var(--bad)" stroke-dasharray="3 3" clip-path="url(#c1)"/><circle cx="${px(x)}" cy="${py(Y[i])}" r="5" fill="var(--ink)"/>`; });
    // loss curve
    const mx=Math.max(...hist.slice(0,1).concat([2])); const n=Math.max(hist.length-1,1);
    s+=`<rect x="350" y="20" width="270" height="210" fill="none" stroke="var(--line)"/><text x="485" y="252" font-size="11" text-anchor="middle" fill="var(--muted)">iteration → (MSE, capped)</text>`;
    let d=""; hist.forEach((v,i)=>{ const xx=350+i/n*270, yy=230-Math.min(v,mx)/mx*205; d+=(i?"L":"M")+xx.toFixed(1)+","+yy.toFixed(1); }); s+=`<path d="${d}" fill="none" stroke="var(--warn)" stroke-width="2"/>`;
    s+="</svg>"; svg.innerHTML=s;
    const m=hist[hist.length-1];
    stat.innerHTML=`<span class="pill">iteration ${it}</span> <span class="pill">β₀ = ${isFinite(w0)?r3(w0):"diverged"}</span> <span class="pill">β₁ = ${isFinite(w1)?r3(w1):"diverged"}</span> <span class="pill">MSE = ${isFinite(m)?r3(m):"∞"}</span> <span class="pill">OLS answer: β₀ ≈ −0.68, β₁ ≈ 0.521</span>`;
  }
  b1.onclick=()=>step(1); b10.onclick=()=>step(10); b100.onclick=()=>step(100); br.onclick=reset; lr.onchange=reset; reset();
}

/* ---------- Gini split calculator ---------- */
function gini(root){
  const mk=v=>h("input",{type:"text",value:v,style:"width:120px;font-family:var(--mono)"});
  const L=mk("50,0,0"), R=mk("0,50,50"); const out=h("div");
  root.append(h("div",{class:"row small"},"Class counts in the LEFT child ",L," and the RIGHT child ",R," (comma-separated, one number per class)"),out);
  const g=c=>{ const n=c.reduce((a,b)=>a+b,0); return n?1-c.reduce((s,x)=>s+(x/n)**2,0):0; };
  function run(){ const l=L.value.split(",").map(Number), r=R.value.split(",").map(Number); if(l.length!==r.length||l.some(isNaN)||r.some(isNaN)){ out.textContent="Both children need the same number of classes."; return; }
    const p=l.map((x,i)=>x+r[i]); const nL=l.reduce((a,b)=>a+b,0), nR=r.reduce((a,b)=>a+b,0), n=nL+nR;
    const gp=g(p), gl=g(l), gr=g(r), w=nL/n*gl+nR/n*gr;
    const term=c=>{ const s=c.reduce((a,b)=>a+b,0); return "1 − ("+c.map(x=>`${x}/${s}`).join(")² − (")+")²"; };
    out.innerHTML=`<div class="tbl-wrap"><table class="mono"><tr><th>Node</th><th>Counts</th><th>Gini</th><th>Working</th></tr>
    <tr><td>Parent</td><td>${p.join(" / ")}</td><td>${r3(gp)}</td><td>${term(p)}</td></tr>
    <tr><td>Left</td><td>${l.join(" / ")}</td><td>${r3(gl)}</td><td>${term(l)}</td></tr>
    <tr><td>Right</td><td>${r.join(" / ")}</td><td>${r3(gr)}</td><td>${term(r)}</td></tr>
    <tr><td>Weighted</td><td></td><td><b>${r3(w)}</b></td><td>${nL}/${n}·${r3(gl)} + ${nR}/${n}·${r3(gr)}</td></tr>
    <tr><td>Gain</td><td></td><td><b>${r3(gp-w)}</b></td><td>${r3(gp)} − ${r3(w)}</td></tr></table></div>`; }
  L.oninput=R.oninput=run; run();
}

/* ---------- k-means stepper ---------- */
function kmeans(root){
  const K=h("select",{},h("option",{value:2},"K = 2"),h("option",{value:3,selected:true},"K = 3"),h("option",{value:4},"K = 4"));
  const bS=h("button",{class:"primary"},"Next step"), bN=h("button",{},"New data"); const svg=h("div"), info=h("div",{class:"row small"});
  root.append(h("div",{class:"row"},K,bS,bN),info,svg);
  const COL=["#4f46e5","#d97706","#059669","#db2777"];
  let P,C,lab,phase,iter;
  function rnd(seed){ return ()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; }; }
  let seed=7;
  function data(){ const R=rnd(seed++); P=[]; const centers=[[2,2],[6,3],[4,7],[8,7]];
    centers.slice(0,3).forEach(([cx,cy])=>{ for(let i=0;i<14;i++){ const a=R()*6.28, d=Math.sqrt(R())*1.6; P.push([cx+Math.cos(a)*d, cy+Math.sin(a)*d]); } }); init(); }
  function init(){ const k=+K.value; const R=rnd(seed*13); C=[]; for(let i=0;i<k;i++){ C.push([...P[Math.floor(R()*P.length)]]); } lab=P.map(()=>-1); phase="assign"; iter=0; draw("Initialised: K centroids placed on random data points."); }
  const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
  function step(){
    if(phase==="assign"){ const old=lab.join(); lab=P.map(p=>{ let b=0; C.forEach((c,i)=>{ if(d2(p,c)<d2(p,C[b])) b=i; }); return b; }); phase="update";
      if(old===lab.join() && iter>0){ phase="done"; draw("Assignments did not change: converged."); return; }
      draw("Assign step: each point joins its nearest centroid (Euclidean distance)."); }
    else if(phase==="update"){ C=C.map((c,i)=>{ const m=P.filter((p,j)=>lab[j]===i); return m.length?[m.reduce((s,p)=>s+p[0],0)/m.length, m.reduce((s,p)=>s+p[1],0)/m.length]:c; }); iter++; phase="assign"; draw("Update step: each centroid moves to the mean of its points."); }
  }
  function draw(msg){
    const sx=x=>20+x*60, sy=y=>290-y*30; let s=`<svg viewBox="0 0 640 310"><rect x="0" y="0" width="640" height="310" fill="none"/>`;
    P.forEach((p,i)=>{ s+=`<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="5" fill="${lab[i]<0?"var(--line2)":COL[lab[i]]}" opacity=".85"/>`; });
    C.forEach((c,i)=>{ s+=`<g transform="translate(${sx(c[0])},${sy(c[1])})"><rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" fill="var(--bg)" stroke="${COL[i]}" stroke-width="3"/></g>`; });
    s+="</svg>"; svg.innerHTML=s;
    const wcss=P.reduce((s,p,i)=>s+(lab[i]>=0?d2(p,C[lab[i]]):0),0);
    info.innerHTML=`<span class="pill">iteration ${iter}</span> ${lab[0]>=0?`<span class="pill">WCSS (inertia) = ${r3(wcss)}</span>`:""} <span>${msg}</span>`;
  }
  bS.onclick=step; bN.onclick=data; K.onchange=init; data();
}

/* ---------- metrics from a confusion matrix ---------- */
function metrics(root){
  const f=v=>h("input",{type:"number",value:v,min:0,style:"width:80px"});
  const TP=f(10),FN=f(0),FP=f(2),TN=f(18); const out=h("div");
  root.append(h("div",{class:"tbl-wrap",style:"max-width:440px"},h("table",{},
    h("tr",{},h("th",{},""),h("th",{},"Predicted +"),h("th",{},"Predicted −")),
    h("tr",{},h("th",{},"Actual +"),h("td",{},"TP ",TP),h("td",{},"FN ",FN)),
    h("tr",{},h("th",{},"Actual −"),h("td",{},"FP ",FP),h("td",{},"TN ",TN)))),out);
  function run(){ const tp=+TP.value,fn=+FN.value,fp=+FP.value,tn=+TN.value,n=tp+fn+fp+tn;
    const acc=(tp+tn)/n, p=tp/(tp+fp), r=tp/(tp+fn), f1=2*p*r/(p+r);
    const show=x=>isFinite(x)?r3(x):"undefined";
    out.innerHTML=`<div class="tbl-wrap"><table><tr><th>Metric</th><th>Formula</th><th>Value</th></tr>
    <tr><td>Accuracy</td><td class="mono">(TP+TN)/total = (${tp}+${tn})/${n}</td><td><b>${show(acc)}</b></td></tr>
    <tr><td>Precision</td><td class="mono">TP/(TP+FP) = ${tp}/${tp+fp}</td><td><b>${show(p)}</b></td></tr>
    <tr><td>Recall (sensitivity)</td><td class="mono">TP/(TP+FN) = ${tp}/${tp+fn}</td><td><b>${show(r)}</b></td></tr>
    <tr><td>F1-score</td><td class="mono">2·P·R/(P+R)</td><td><b>${show(f1)}</b></td></tr></table></div>`; }
  [TP,FN,FP,TN].forEach(x=>x.oninput=run); run();
}
document.addEventListener("prep-ready",()=>{
  document.querySelectorAll("[data-widget=gd]").forEach(gd);
  document.querySelectorAll("[data-widget=gini]").forEach(gini);
  document.querySelectorAll("[data-widget=kmeans]").forEach(kmeans);
  document.querySelectorAll("[data-widget=metrics]").forEach(metrics);
});
})();
