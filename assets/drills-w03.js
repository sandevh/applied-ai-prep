/* Week 3 practice: minimax, alpha-beta and expectiminimax on fresh random game trees.
   Conventions (as in the lessons and Mock 1): children are searched left to right; branch names follow the mock,
   so A2 is the root's second child and A23 is A2's third child. Alpha-beta prunes when v ≤ α at a MIN node
   and when v ≥ β at a MAX node (an exact tie prunes too). */
(function(){
const R=window.DrillR; const {int,pick}=R;
const tbl=(head,rows)=>`<div class="tbl-wrap"><table class="mono center">${head?`<tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const inf=x=>x===Infinity?"+∞":x===-Infinity?"−∞":R.f(x);
const nm=p=>p===""?"root":"A"+p;
const leafVal=()=>int(0,20);

/* draw a game tree given as nested arrays; levels alternate MAX (▲) / MIN (▼) from a MAX root */
function treeSvg(T,pruned){
  pruned=pruned||new Set();
  const leaves=[]; (function walk(n,p){ if(typeof n==="number") leaves.push(p); else n.forEach((c,i)=>walk(c,p+(i+1))); })(T,"");
  const depthOf=p=>p.length; const maxD=Math.max(...leaves.map(depthOf));
  const W=Math.max(360,leaves.length*48), H=66+maxD*78, X={}, Y={};
  leaves.forEach((p,i)=>X[p]=(i+0.5)*W/leaves.length);
  (function pos(n,p){ Y[p]=26+p.length*78; if(typeof n!=="number"){ n.forEach((c,i)=>pos(c,p+(i+1))); X[p]=(X[p+"1"]+X[p+n.length])/2; } })(T,"");
  let s=`<figure class="fig"><svg viewBox="0 0 ${W} ${H}" style="max-width:${Math.min(W,600)}px;font-family:var(--font)" font-size="13">`;
  (function edges(n,p){ if(typeof n==="number") return; n.forEach((c,i)=>{ const q=p+(i+1); const pr=[...pruned].some(x=>q.startsWith(x));
    s+=`<line x1="${X[p]}" y1="${Y[p]+12}" x2="${X[q]}" y2="${Y[q]-12}" stroke="${pr?"var(--bad)":"var(--line2)"}" stroke-width="1.5" ${pr?'stroke-dasharray="5 4"':""}/>`;
    s+=`<text x="${(X[p]+X[q])/2+(X[q]<X[p]?-5:5)}" y="${(Y[p]+Y[q])/2}" font-size="10" text-anchor="${X[q]<X[p]?"end":"start"}" fill="${pr?"var(--bad)":"var(--muted)"}">A${q}</text>`; edges(c,q); }); })(T,"");
  (function nodes(n,p){
    if(typeof n==="number"){ const pr=[...pruned].some(x=>p.startsWith(x)); s+=`<rect x="${X[p]-16}" y="${Y[p]-12}" width="32" height="24" rx="5" fill="${pr?"var(--bad-soft)":"var(--panel)"}" stroke="${pr?"var(--bad)":"var(--line2)"}"/><text x="${X[p]}" y="${Y[p]+5}" text-anchor="middle" font-weight="600" fill="var(--ink)">${n}</text>`; return; }
    const mx=p.length%2===0; const pts=mx?`${X[p]},${Y[p]-15} ${X[p]-17},${Y[p]+12} ${X[p]+17},${Y[p]+12}`:`${X[p]},${Y[p]+15} ${X[p]-17},${Y[p]-12} ${X[p]+17},${Y[p]-12}`;
    s+=`<polygon points="${pts}" fill="${mx?"var(--accent-soft)":"var(--hl)"}" stroke="${mx?"var(--accent)":"var(--warn)"}" stroke-width="1.4"/>`;
    n.forEach((c,i)=>nodes(c,p+(i+1)));
  })(T,"");
  for(let d=0;d<maxD;d++) s+=`<text x="4" y="${30+d*78}" font-size="10" fill="var(--muted)">${d%2?"MIN":"MAX"}</text>`;
  return s+`</svg><figcaption>▲ = MAX to move, ▼ = MIN to move. Leaves are scores for MAX.</figcaption></figure>`;
}
const leavesOf=(n,p)=>typeof n==="number"?[p]:n.flatMap((c,i)=>leavesOf(c,p+(i+1)));

/* plain minimax, recording one line per inner node (bottom-up order) */
function minimax(n,p,isMax,lines){
  if(typeof n==="number") return n;
  const vals=n.map((c,i)=>minimax(c,p+(i+1),!isMax,lines)); const v=isMax?Math.max(...vals):Math.min(...vals);
  lines.push({d:p.length,txt:`${nm(p)} (${isMax?"MAX":"MIN"}) = ${isMax?"max":"min"}(${vals.join(", ")}) = <b>${v}</b>`}); return v;
}
/* alpha-beta with a row for every decision */
function ab(n,p,isMax,alpha,beta,rows,prunedRoots){
  if(typeof n==="number") return n;
  let v=isMax?-Infinity:Infinity;
  for(let i=0;i<n.length;i++){
    const q=p+(i+1); const cv=ab(n[i],q,!isMax,alpha,beta,rows,prunedRoots);
    const what=typeof n[i]==="number"?`leaf ${nm(q)} = ${cv}`:`${nm(q)} returns ${cv}`;
    if(isMax){ v=Math.max(v,cv);
      if(v>=beta){ const rest=n.slice(i+1).map((_,j)=>p+(i+2+j)); rest.forEach(x=>prunedRoots.push(x));
        rows.push([nm(p)+" (MAX)",what,v,inf(alpha),inf(beta),`v ≥ β? ${v} ≥ ${inf(beta)} <b>yes</b>: ${rest.length?"prune "+rest.map(nm).join(", "):"nothing left to prune"}`]); return v; }
      const na=Math.max(alpha,v); rows.push([nm(p)+" (MAX)",what,v,inf(na),inf(beta),`v ≥ β? no${na!==alpha?`; α rises to ${inf(na)}`:""}`]); alpha=na;
    } else { v=Math.min(v,cv);
      if(v<=alpha){ const rest=n.slice(i+1).map((_,j)=>p+(i+2+j)); rest.forEach(x=>prunedRoots.push(x));
        rows.push([nm(p)+" (MIN)",what,v,inf(alpha),inf(beta),`v ≤ α? ${v} ≤ ${inf(alpha)} <b>yes</b>: ${rest.length?"prune "+rest.map(nm).join(", "):"nothing left to prune"}`]); return v; }
      const nb=Math.min(beta,v); rows.push([nm(p)+" (MIN)",what,v,inf(alpha),inf(nb),`v ≤ α? no${nb!==beta?`; β falls to ${inf(nb)}`:""}`]); beta=nb;
    }
  }
  return v;
}
function runAB(T){
  const rows=[], pr=[]; const v=ab(T,"",true,-Infinity,Infinity,rows,pr);
  const prunedLeaves=pr.flatMap(p=>{ let n=T; for(const ch of p) n=n[+ch-1]; return leavesOf(n,p); }).sort((a,b)=>leavesOf(T,"").indexOf(a)-leavesOf(T,"").indexOf(b));
  return {v,rows,pr,prunedLeaves};
}
const abHead=["node","just got","v","α","β","check"];
const abNote=`<p class="small muted">Read each row as: “this node has just received a value from its next child; its running value is now v; here are the α and β it is working with; can it stop?” α = the best MAX is already guaranteed higher up, β = the best (lowest) MIN is already guaranteed higher up.</p>`;

window.DRILLS_W03=[

/* 1 ─ 2-ply minimax */
{ id:"w03-minimax2", title:"Minimax: two levels",
  desc:"MAX root, three MIN children. Each MIN node takes the smallest leaf, then the root takes the largest of those.",
  gen(){
    for(;;){
      const k=pick([2,3,3]); const T=[0,1,2].map(()=>[...Array(k)].map(leafVal));
      const mins=T.map(a=>Math.min(...a)); const v=Math.max(...mins); if(mins.filter(x=>x===v).length>1) continue;
      const best=mins.indexOf(v)+1; const big=Math.max(...T.flat());
      return {
        q:`${treeSvg(T)}<p>MAX moves first, then MIN replies. What is the minimax value of the root, and which move should MAX choose (enter 1, 2 or 3 for A1, A2, A3)?</p>`,
        fields:[{label:"root value",answer:v,tol:0},{label:"best move",answer:best,tol:0}],
        sol:`<p>Label the levels first: root = MAX, middle = MIN. Then work bottom-up.</p><ol class="steps">${T.map((a,i)=>`<li>A${i+1} (MIN) = min(${a.join(", ")}) = <b>${mins[i]}</b></li>`).join("")}<li>Root (MAX) = max(${mins.join(", ")}) = <b>${v}</b>, so MAX plays <b>A${best}</b>.</li></ol>${big>v?`<p>The biggest leaf, ${big}, is a trap: MIN would never let MAX have it.</p>`:""}`
      };
    }
  }},

/* 2 ─ 3-ply minimax */
{ id:"w03-minimax3", title:"Minimax: three levels",
  desc:"MAX → MIN → MAX → leaves, like Mock 1 Q11. Label every level, then work up one level at a time.",
  gen(){
    const T=[0,1].map(()=>[0,1].map(()=>[leafVal(),leafVal()]));
    const lines=[]; const v=minimax(T,"",true,lines); lines.sort((a,b)=>b.d-a.d);
    return {
      q:`${treeSvg(T)}<p>What is the minimax value of the root?</p>`,
      fields:[{label:"root value",answer:v,tol:0}],
      sol:`<p>Levels: root MAX, then MIN, then MAX just above the leaves. Work from the bottom.</p><ol class="steps">${lines.map(l=>`<li>${l.txt}</li>`).join("")}</ol><p>Root value <b>${v}</b>. If you got a bigger number, check you didn't skip the MIN level.</p>`
    };
  }},

/* 3 ─ alpha-beta, 2-ply */
{ id:"w03-ab2", title:"Alpha-beta: which leaves are pruned?",
  desc:"MAX root, three MIN children, three leaves each, left to right (like Mock 1 Q12). Prune at a MIN node as soon as v ≤ α.",
  gen(){
    for(;;){
      const T=[0,1,2].map(()=>[leafVal(),leafVal(),leafVal()]); const r=runAB(T);
      if(r.prunedLeaves.length===0&&Math.random()<0.7) continue;
      const first=r.prunedLeaves.length?+r.prunedLeaves[0]:0;
      return {
        q:`${treeSvg(T)}<p>Run alpha-beta, searching children left to right. (a) How many leaves are pruned (never looked at)? (b) What is the root value? (c) Which is the first pruned leaf, reading left to right? Enter its digits, e.g. A23 → 23 (enter 0 if nothing is pruned).</p>`,
        fields:[{label:"leaves pruned",answer:r.prunedLeaves.length,tol:0},{label:"root value",answer:r.v,tol:0},{label:"first pruned leaf",answer:first,tol:0}],
        sol:`${abNote}${tbl(abHead,r.rows)}${treeSvg(T,new Set(r.pr))}<p>Pruned leaves: ${r.prunedLeaves.length?r.prunedLeaves.map(nm).join(", "):"none"} → <b>${r.prunedLeaves.length}</b>. Root value <b>${r.v}</b> (identical to plain minimax). First pruned leaf: <b>${first||"none (0)"}</b>.</p>${r.prunedLeaves.length===0?"<p>Nothing was pruned: the small values came last, or the best move wasn't searched first.</p>":""}`
      };
    }
  }},

/* 4 ─ alpha-beta, 3-ply */
{ id:"w03-ab3", title:"Alpha-beta in a deeper tree (α and β rules)",
  desc:"MAX → MIN → MAX → leaves. Now both rules can fire: MIN nodes stop when v ≤ α, MAX nodes stop when v ≥ β.",
  gen(){
    for(;;){
      const T=[0,1].map(()=>[0,1].map(()=>[leafVal(),leafVal()])); const r=runAB(T);
      if(r.prunedLeaves.length===0&&Math.random()<0.8) continue;
      const first=r.prunedLeaves.length?+r.prunedLeaves[0]:0;
      return {
        q:`${treeSvg(T)}<p>Run alpha-beta, children left to right. (a) How many leaves are pruned? (b) What is the root value? (c) First pruned leaf, left to right, as digits (e.g. A212 → 212; 0 if none)?</p>`,
        fields:[{label:"leaves pruned",answer:r.prunedLeaves.length,tol:0},{label:"root value",answer:r.v,tol:0},{label:"first pruned leaf",answer:first,tol:0}],
        sol:`${abNote}${tbl(abHead,r.rows)}${treeSvg(T,new Set(r.pr))}<p>Pruned branches: ${r.pr.length?r.pr.map(nm).join(", "):"none"}, which removes the leaves ${r.prunedLeaves.length?r.prunedLeaves.map(nm).join(", "):"(none)"} → <b>${r.prunedLeaves.length}</b>. Root value <b>${r.v}</b>. First pruned leaf: <b>${first||"none (0)"}</b>.</p>`
      };
    }
  }},

/* 5 ─ expectiminimax */
{ id:"w03-expecti", title:"Expectiminimax: dice in the tree",
  desc:"MAX chooses a move, then a chance node (dice) picks an outcome, then MIN replies. Chance nodes are worth the probability-weighted average.",
  gen(){
    for(;;){
      const ps=[0,1].map(()=>{ const p=pick([0.5,0.6,0.7,0.8,0.25,0.4,0.9]); return [p,R.r(1-p,2)]; });
      const L=[0,1].map(()=>[0,1].map(()=>[int(-4,12),int(-4,12)]));
      const mins=L.map(m=>m.map(a=>Math.min(...a)));
      const ev=mins.map((m,i)=>R.r(ps[i][0]*m[0]+ps[i][1]*m[1],4));
      if(Math.abs(ev[0]-ev[1])<0.05) continue;
      const best=ev[0]>ev[1]?1:2;
      const desc=L.map((m,i)=>`<li><b>Move ${i+1}</b> → chance node: with probability ${ps[i][0]} MIN chooses between (${m[0].join(", ")}); with probability ${ps[i][1]} MIN chooses between (${m[1].join(", ")}).</li>`).join("");
      return {
        q:`<ul>${desc}</ul><p>Find the value of each chance node, and the move MAX should choose (1 or 2).</p>`,
        fields:[{label:"chance node 1",answer:ev[0]},{label:"chance node 2",answer:ev[1]},{label:"best move",answer:best,tol:0}],
        sol:`<p>Bottom-up again. MIN nodes take the minimum; chance nodes multiply each outcome by its probability and add.</p>${[0,1].map(i=>`<p><b>Move ${i+1}.</b> min(${L[i][0].join(", ")}) = ${mins[i][0]}, min(${L[i][1].join(", ")}) = ${mins[i][1]}.</p>$$\\begin{aligned} \\text{value} &= ${ps[i][0]}\\times ${R.k(mins[i][0],4,true)} + ${ps[i][1]}\\times ${R.k(mins[i][1],4,true)} \\\\ &= ${R.k(ev[i])} \\end{aligned}$$`).join("")}<p>MAX takes the larger expected value: <b>move ${best}</b>.</p>`
      };
    }
  }},

/* 6 ─ evaluation function */
{ id:"w03-eval", title:"Evaluation function: weighted material count",
  desc:"Eval = 9·(queen difference) + 5·(rook difference) + 3·(bishop and knight difference) + 1·(pawn difference), always White minus Black.",
  gen(){
    const w={Q:int(0,1),R:int(0,2),M:int(0,4),P:int(2,8)}, b={Q:int(0,1),R:int(0,2),M:int(0,4),P:int(2,8)};
    const parts=[["Q",9,"queens"],["R",5,"rooks"],["M",3,"bishops + knights"],["P",1,"pawns"]];
    const terms=parts.map(([k,wt])=>wt*(w[k]-b[k])); const E=terms.reduce((a,c)=>a+c,0);
    return {
      q:`<p>White (MAX) has ${w.Q} queen${w.Q===1?"":"s"}, ${w.R} rook${w.R===1?"":"s"}, ${w.M} bishops/knights and ${w.P} pawns. Black has ${b.Q} queen${b.Q===1?"":"s"}, ${b.R} rook${b.R===1?"":"s"}, ${b.M} bishops/knights and ${b.P} pawns.</p><p>Using \\(\\text{Eval} = 9\\Delta Q + 5\\Delta R + 3\\Delta M + 1\\Delta P\\), where each Δ is White's count minus Black's, what is Eval?</p>`,
      fields:[{label:"Eval",answer:E,tol:0}],
      sol:`$$\\begin{aligned} ${parts.map(([k,wt,name],i)=>`\\text{${name}}: &\\quad ${wt}\\times(${w[k]}-${b[k]}) = ${terms[i]}`).join(" \\\\ ")} \\\\ \\text{Eval} &= ${terms.map((t,i)=>i?R.k(t,0,true):t).join(" + ")} \\\\ &= ${E} \\end{aligned}$$<p>${E>0?"Positive: White (MAX) is better off.":E<0?"Negative: Black is better off.":"Zero: the material is level."}</p>`
    };
  }},

/* 7 ─ averaging over deals */
{ id:"w03-deals", title:"Hidden cards: averaging over deals",
  desc:"For each possible deal, the value of each play is known (from minimax with the cards face up). Weight by the deal's probability and add.",
  gen(){
    for(;;){
      const p=pick([[0.5,0.3,0.2],[0.4,0.4,0.2],[0.6,0.3,0.1],[0.5,0.25,0.25],[0.2,0.5,0.3]]);
      const A=[int(0,4),int(0,4),int(0,4)], K=[int(0,4),int(0,4),int(0,4)];
      const ea=R.r(A.reduce((s,v,i)=>s+v*p[i],0),4), ek=R.r(K.reduce((s,v,i)=>s+v*p[i],0),4); if(Math.abs(ea-ek)<0.05) continue;
      return {
        q:`<p>Three deals are possible, with probabilities ${p.join(", ")}. Tricks won by each play in each deal:</p>${tbl(["","Deal 1 (p = "+p[0]+")","Deal 2 (p = "+p[1]+")","Deal 3 (p = "+p[2]+")"],[["<b>Play the ace</b>",...A],["<b>Play the king</b>",...K]])}<p>What is the expected number of tricks for each play?</p>`,
        fields:[{label:"ace",answer:ea},{label:"king",answer:ek}],
        sol:`$$\\begin{aligned} \\text{ace} &= ${p.map((q,i)=>`${q}\\times${A[i]}`).join(" + ")} \\\\ &= ${R.k(ea)} \\\\ \\text{king} &= ${p.map((q,i)=>`${q}\\times${K[i]}`).join(" + ")} \\\\ &= ${R.k(ek)} \\end{aligned}$$<p>Choose the <b>${ea>ek?"ace":"king"}</b>. This is expectiminimax with the hidden deal acting like one big dice roll at the start.</p>`
      };
    }
  }},
];
})();
