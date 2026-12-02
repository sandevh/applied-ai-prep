/* Week 7 practice: every question is generated fresh, with a worked solution */
(function(){
const R=window.DrillR; const {int,pick,dec,f,k}=R;
const r4=v=>R.r(v,4);
const sum=a=>a.reduce((s,v)=>s+v,0);
const log2=x=>Math.log(x)/Math.log(2);
const nz=(a,b,dp=1)=>{ let v; do{ v=dec(a,b,dp); }while(v===0); return v; };
/* a KaTeX sum like "a + b + c", split onto two lines when long */
const plus=(terms,per=3)=>{ const out=[]; for(let i=0;i<terms.length;i+=per) out.push(terms.slice(i,i+per).join(" + ")); return out.join(" \\\\ &\\quad + "); };
const tbl=(head,rows,w=420)=>`<div class="tbl-wrap"><table class="mono center" style="max-width:${w}px"><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;

/* impurity helpers */
const gini=c=>{ const n=sum(c); return 1-sum(c.map(v=>(v/n)**2)); };
const ent=c=>{ const n=sum(c); return -sum(c.filter(v=>v>0).map(v=>(v/n)*log2(v/n))); };
const giniLines=(c,name="G")=>{ const n=sum(c);
  const sq=c.map(v=>`\\left(\\tfrac{${v}}{${n}}\\right)^2`);
  return `${name} &= 1 - ${plus(sq,3).replace(/ \+ /g," - ")} \\\\ &= 1 - (${c.map(v=>f((v/n)**2,4)).join(" + ")}) \\\\ &= ${k(gini(c),4)}`; };
const entLines=(c,name="H")=>{ const n=sum(c); const nzc=c.filter(v=>v>0);
  if(nzc.length===1) return `${name} &= -\\left(1 \\times \\log_2 1\\right) = 0 \\quad\\text{(pure)}`;
  const terms=nzc.map(v=>`\\tfrac{${v}}{${n}}\\log_2\\tfrac{${v}}{${n}}`);
  const nums=nzc.map(v=>`${f(v/n,4)}\\times(${k(log2(v/n),4)})`);
  return `${name} &= -\\big(${plus(terms,2)}\\big) \\\\ &= -\\big(${plus(nums,2)}\\big) \\\\ &= ${k(ent(c),4)}`; };

window.DRILLS_W07=[

/* 1 ─ prediction from a line, and the residual */
{ id:"w07-line", title:"Predict with a line, then the residual",
  desc:"\\(\\hat{y} = \\beta_0 + \\beta_1 x\\), then residual \\(e = y - \\hat{y}\\) (real minus predicted).",
  gen(){
    const b0=dec(-2,2,2), b1=dec(0.2,3,2), x=dec(1,8,1); const yh=r4(b0+b1*x);
    let off; do{ off=dec(-1,1,2); }while(off===0); const y=R.r(yh+off,2); const e=r4(y-yh);
    return {
      q:`<p>A regression line is \\(\\hat{y} = ${k(b0)} + ${k(b1)}x\\). For \\(x = ${k(x)}\\) the real value is \\(y = ${k(y)}\\).</p><p>Find the prediction ŷ and the residual e.</p>`,
      fields:[{label:"ŷ",answer:yh,tol:0.005},{label:"e",answer:e,tol:0.005}],
      sol:`$$\\begin{aligned} \\hat{y} &= ${k(b0)} + ${k(b1)} \\times ${k(x)} \\\\ &= ${k(b0)} + ${k(R.r(b1*x,4))} \\\\ &= ${k(yh)} \\\\ e &= y - \\hat{y} = ${k(y)} - ${k(yh,4,true)} \\\\ &= ${k(e)} \\end{aligned}$$<p>${e>0?"Positive: the point is above the line, so the model under-predicted.":"Negative: the point is below the line, so the model over-predicted."}</p>`
    };
  }},

/* 2 ─ MAE, MSE, RMSE */
{ id:"w07-errors", title:"MAE, MSE and RMSE",
  desc:"Errors \\(y-\\hat{y}\\). MAE averages their sizes, MSE averages their squares, RMSE = √MSE.",
  gen(){
    const n=pick([3,4]); const y=[...Array(n)].map(()=>int(1,10)); const yh=y.map(v=>v+pick([-2,-1.5,-1,-0.5,0,0.5,1,1.5,2,3]));
    if(y.every((v,i)=>v===yh[i])) yh[0]+=1;
    const e=y.map((v,i)=>v-yh[i]); const mae=sum(e.map(Math.abs))/n, mse=sum(e.map(v=>v*v))/n, rmse=Math.sqrt(mse);
    return {
      q:`<p>Real values y = ${y.join(", ")}. Predictions ŷ = ${yh.join(", ")}.</p><p>Find the MAE, MSE and RMSE.</p>`,
      fields:[{label:"MAE",answer:r4(mae),tol:0.005},{label:"MSE",answer:r4(mse),tol:0.005},{label:"RMSE",answer:r4(rmse),tol:0.005}],
      sol:`<p>Errors \\(y - \\hat{y}\\): ${e.map(v=>f(v)).join(", ")}.</p>$$\\begin{aligned} \\text{MAE} &= \\frac{${e.map(v=>f(Math.abs(v))).join(" + ")}}{${n}} \\\\[4pt] &= \\frac{${f(sum(e.map(Math.abs)))}}{${n}} = ${k(mae)} \\\\[6pt] \\text{MSE} &= \\frac{${e.map(v=>f(v*v)).join(" + ")}}{${n}} \\\\[4pt] &= \\frac{${f(sum(e.map(v=>v*v)))}}{${n}} = ${k(mse)} \\\\[6pt] \\text{RMSE} &= \\sqrt{${k(mse)}} = ${k(rmse)} \\end{aligned}$$`
    };
  }},

/* 3 ─ R squared */
{ id:"w07-r2", title:"R² (variance explained)",
  desc:"\\(R^2 = 1 - SS_{res}/SS_{tot}\\). SS<sub>tot</sub> uses the mean of y; SS<sub>res</sub> uses the model's errors.",
  gen(){
    const n=pick([3,4]); let y; do{ y=[...Array(n)].map(()=>int(1,10)); }while(new Set(y).size<2);
    const yh=y.map(v=>v+pick([-1.5,-1,-0.5,0,0.5,1,1.5]));
    const m=sum(y)/n; const sst=sum(y.map(v=>(v-m)**2)), ssr=sum(y.map((v,i)=>(v-yh[i])**2)); const r2=1-ssr/sst;
    const tt=y.map(v=>`(${v}-${k(m)})^2`);
    return {
      q:`<p>Real values y = ${y.join(", ")}. Predictions ŷ = ${yh.join(", ")}.</p><p>Find SS<sub>tot</sub>, SS<sub>res</sub> and R².</p>`,
      fields:[{label:"SS<sub>tot</sub>",answer:r4(sst),tol:0.005},{label:"SS<sub>res</sub>",answer:r4(ssr),tol:0.005},{label:"R²",answer:r4(r2),tol:0.005}],
      sol:`$$\\begin{aligned} \\bar{y} &= \\frac{${y.join(" + ")}}{${n}} = ${k(m)} \\\\[4pt] SS_{tot} &= ${plus(tt,2)} \\\\ &= ${k(sst)} \\\\[4pt] SS_{res} &= ${plus(y.map((v,i)=>`(${v}-${k(yh[i],4,true)})^2`),2)} \\\\ &= ${k(ssr)} \\\\[4pt] R^2 &= 1 - \\frac{${k(ssr)}}{${k(sst)}} = ${k(r2)} \\end{aligned}$$<p>The model explains about ${f(r2*100,1)}% of the variance${r2<0?" (negative: worse than always predicting the mean)":""}.</p>`
    };
  }},

/* 4 ─ OLS slope and intercept */
{ id:"w07-ols", title:"Least-squares line (OLS)",
  desc:"\\(\\beta_1 = \\sum(x-\\bar{x})(y-\\bar{y}) / \\sum(x-\\bar{x})^2\\), then \\(\\beta_0 = \\bar{y} - \\beta_1\\bar{x}\\). Give 3 decimal places.",
  gen(){
    const n=4; let xs; do{ xs=[...Array(n)].map(()=>int(1,9)); }while(new Set(xs).size<n); xs.sort((a,b)=>a-b);
    const a=dec(-2,3,1), b=dec(0.3,2,1); const ys=xs.map(x=>Math.round(a+b*x+dec(-1,1,1)));
    const mx=sum(xs)/n, my=sum(ys)/n; const dx=xs.map(x=>x-mx), dy=ys.map(y=>y-my);
    const sxy=sum(dx.map((v,i)=>v*dy[i])), sxx=sum(dx.map(v=>v*v)); const b1=sxy/sxx, b0=my-b1*mx;
    const rows=xs.map((x,i)=>[x,ys[i],f(dx[i]),f(dy[i]),f(dx[i]*dy[i]),f(dx[i]**2)]);
    rows.push(["","","","<b>sums</b>",`<b>${f(sxy)}</b>`,`<b>${f(sxx)}</b>`]);
    return {
      q:`<p>Points ${xs.map((x,i)=>`(${x}, ${ys[i]})`).join(", ")}. Find the slope β₁ and intercept β₀ of the least-squares line.</p>`,
      fields:[{label:"β₁",answer:r4(b1),tol:0.005},{label:"β₀",answer:r4(b0),tol:0.01}],
      sol:`$$\\begin{aligned} \\bar{x} &= ${sum(xs)}/${n} = ${k(mx)} \\\\ \\bar{y} &= ${sum(ys)}/${n} = ${k(my)} \\end{aligned}$$${tbl(["x","y","x − x̄","y − ȳ","product","(x − x̄)²"],rows,520)}$$\\begin{aligned} \\beta_1 &= \\frac{${k(sxy)}}{${k(sxx)}} = ${k(b1)} \\\\[6pt] \\beta_0 &= ${k(my)} - ${k(b1,4,true)} \\times ${k(mx)} \\\\ &= ${k(b0)} \\end{aligned}$$`
    };
  }},

/* 5 ─ one gradient-descent step for a line */
{ id:"w07-gd", title:"One gradient-descent step",
  desc:"\\(\\partial J/\\partial\\beta_0 = \\frac{2}{n}\\sum(\\hat{y}-y)\\), \\(\\partial J/\\partial\\beta_1 = \\frac{2}{n}\\sum(\\hat{y}-y)x\\), then \\(\\beta \\leftarrow \\beta - \\alpha\\times\\text{gradient}\\).",
  gen(){
    const n=pick([2,3]); let xs; do{ xs=[...Array(n)].map(()=>int(1,5)); }while(new Set(xs).size<n); xs.sort((a,b)=>a-b);
    const ys=xs.map(x=>int(1,12)); const b0=pick([0,0,0.5,1,-0.5]), b1=pick([0,0,0.5,1]); const al=pick([0.01,0.05,0.1]);
    const yh=xs.map(x=>b0+b1*x); const er=yh.map((v,i)=>v-ys[i]);
    const g0=2/n*sum(er), g1=2/n*sum(er.map((v,i)=>v*xs[i])); const n0=b0-al*g0, n1=b1-al*g1;
    return {
      q:`<p>Points ${xs.map((x,i)=>`(${x}, ${ys[i]})`).join(", ")}. The line is currently \\(\\beta_0 = ${k(b0)}\\), \\(\\beta_1 = ${k(b1)}\\). Learning rate \\(\\alpha = ${al}\\).</p><p>Find both gradients, then β₀ and β₁ after one step.</p>`,
      fields:[{label:"∂J/∂β₀",answer:r4(g0),tol:0.01},{label:"∂J/∂β₁",answer:r4(g1),tol:0.01},{label:"new β₀",answer:r4(n0),tol:0.005},{label:"new β₁",answer:r4(n1),tol:0.005}],
      sol:`<p>Predictions ŷ = β₀ + β₁x: ${yh.map(v=>f(v)).join(", ")}. Errors ŷ − y: ${er.map(v=>f(v)).join(", ")}.</p>$$\\begin{aligned} \\frac{\\partial J}{\\partial \\beta_0} &= \\tfrac{2}{${n}}(${er.map(v=>k(v,4)).join(" + ").replace(/\+ -/g,"- ")}) \\\\ &= ${k(g0)} \\\\[4pt] \\frac{\\partial J}{\\partial \\beta_1} &= \\tfrac{2}{${n}}(${er.map((v,i)=>`${k(v,4,true)}\\cdot${xs[i]}`).join(" + ")}) \\\\ &= ${k(g1)} \\\\[4pt] \\beta_0 &\\leftarrow ${k(b0)} - ${al}\\times ${k(g0,4,true)} = ${k(n0)} \\\\ \\beta_1 &\\leftarrow ${k(b1)} - ${al}\\times ${k(g1,4,true)} = ${k(n1)} \\end{aligned}$$<p>A negative gradient makes the parameter go up; a positive one makes it go down. Either way, it's a step downhill.</p>`
    };
  }},

/* 6 ─ scaling */
{ id:"w07-scale", title:"Standardisation and min-max",
  desc:"\\(z = (x-\\mu)/\\sigma\\) and \\(x' = (x-\\min)/(\\max-\\min)\\).",
  gen(){
    const mu=int(20,80), sd=pick([2,4,5,8,10,12,15,20]); let x; do{ x=mu+int(-30,30); }while(x===mu||x<0);
    const z=(x-mu)/sd; const mn=int(0,40), mx=mn+pick([20,40,50,60,80,100]); const v=mn+int(1,mx-mn-1); const mm=(v-mn)/(mx-mn);
    return {
      q:`<p>(a) A feature has mean μ = ${mu} and standard deviation σ = ${sd}. Standardise the value ${x}.</p><p>(b) Another feature runs from min ${mn} to max ${mx}. Min-max normalise the value ${v}.</p>`,
      fields:[{label:"z",answer:r4(z),tol:0.005},{label:"x′",answer:r4(mm),tol:0.005}],
      sol:`$$\\begin{aligned} z &= \\frac{${x} - ${mu}}{${sd}} = \\frac{${x-mu}}{${sd}} \\\\[4pt] &= ${k(z)} \\\\[8pt] x' &= \\frac{${v} - ${mn}}{${mx} - ${mn}} = \\frac{${v-mn}}{${mx-mn}} \\\\[4pt] &= ${k(mm)} \\end{aligned}$$<p>${z<0?"Negative z: below the mean.":"Positive z: above the mean."} The min-max value says it sits ${f(mm*100,1)}% of the way from the min to the max.</p>`
    };
  }},

/* 7 ─ IQR fences */
{ id:"w07-iqr", title:"Outlier fences (IQR rule)",
  desc:"IQR = Q3 − Q1. Lower fence Q1 − 1.5·IQR, upper fence Q3 + 1.5·IQR.",
  gen(){
    const q1=dec(2,40,1), q3=R.r(q1+dec(1,20,1),1); const iqr=r4(q3-q1); const lo=r4(q1-1.5*iqr), hi=r4(q3+1.5*iqr);
    return {
      q:`<p>A column has first quartile Q1 = ${q1} and third quartile Q3 = ${q3}. Find the IQR and both fences.</p>`,
      fields:[{label:"IQR",answer:iqr},{label:"lower fence",answer:lo},{label:"upper fence",answer:hi}],
      sol:`$$\\begin{aligned} \\text{IQR} &= ${q3} - ${q1} = ${k(iqr)} \\\\ 1.5\\times\\text{IQR} &= ${k(r4(1.5*iqr))} \\\\ \\text{lower} &= ${q1} - ${k(r4(1.5*iqr))} = ${k(lo)} \\\\ \\text{upper} &= ${q3} + ${k(r4(1.5*iqr))} = ${k(hi)} \\end{aligned}$$<p>Anything below ${f(lo)} or above ${f(hi)} is flagged as an outlier (investigate before deleting).</p>`
    };
  }},

/* 8 ─ Gini of a node */
{ id:"w07-gini", title:"Gini impurity of a node",
  desc:"\\(\\text{Gini} = 1 - \\sum p_k^2\\). Turn counts into proportions first. Give 3 decimal places.",
  gen(){
    const m=pick([2,2,3]); let c; do{ c=[...Array(m)].map(()=>int(0,12)); }while(sum(c)<2);
    const names=m===2?["A","B"]:["Setosa","Versicolor","Virginica"];
    return {
      q:`<p>A node holds ${c.map((v,i)=>`${v} ${names[i]}`).join(", ")}. What is its Gini impurity?</p>`,
      fields:[{label:"Gini",answer:r4(gini(c)),tol:0.002}],
      sol:`$$\\begin{aligned} ${giniLines(c,"\\text{Gini}")} \\end{aligned}$$<p>${gini(c)<1e-9?"Pure node: Gini is 0.":`For comparison, the most mixed ${m}-class node has Gini ${f(1-1/m,3)}.`}</p>`
    };
  }},

/* 9 ─ weighted Gini of a split, and the gain */
{ id:"w07-wgini", title:"Weighted Gini of a split",
  desc:"Gini of each child, weight by child size ÷ parent size, add. Gain = parent Gini − weighted Gini. Give 3 decimal places.",
  gen(){
    let L,Rr; do{ L=[int(0,12),int(0,12)]; Rr=[int(0,12),int(0,12)]; }while(sum(L)<1||sum(Rr)<1);
    const P=[L[0]+Rr[0],L[1]+Rr[1]]; const n=sum(P), nl=sum(L), nr=sum(Rr);
    const gl=gini(L), gr=gini(Rr), gp=gini(P), w=nl/n*gl+nr/n*gr, gain=gp-w;
    return {
      q:`<p>A parent node has ${P[0]} A and ${P[1]} B. A question splits it into left = (${L[0]} A, ${L[1]} B) and right = (${Rr[0]} A, ${Rr[1]} B).</p><p>Find the Gini of each child, the weighted Gini, and the Gini gain.</p>`,
      fields:[{label:"Gini left",answer:r4(gl),tol:0.002},{label:"Gini right",answer:r4(gr),tol:0.002},{label:"weighted",answer:r4(w),tol:0.002},{label:"gain",answer:r4(gain),tol:0.003}],
      sol:`$$\\begin{aligned} ${giniLines(L,"G_L")} \\\\[6pt] ${giniLines(Rr,"G_R")} \\\\[6pt] \\text{weighted} &= \\tfrac{${nl}}{${n}}(${k(gl,4)}) + \\tfrac{${nr}}{${n}}(${k(gr,4)}) \\\\ &= ${k(w)} \\\\[6pt] ${giniLines(P,"G_{\\text{parent}}")} \\\\ \\text{gain} &= ${k(gp,4)} - ${k(w,4)} = ${k(gain)} \\end{aligned}$$`
    };
  }},

/* 10 ─ entropy of a node */
{ id:"w07-entropy", title:"Entropy of a node",
  desc:"\\(H = -\\sum p_k\\log_2 p_k\\), skipping classes with p = 0. \\(\\log_2 x = \\ln x / \\ln 2\\). Give 3 decimal places.",
  gen(){
    const m=pick([2,2,3]); let c; do{ c=[...Array(m)].map(()=>int(0,10)); }while(sum(c)<2);
    return {
      q:`<p>A node holds ${c.map((v,i)=>`${v} of class ${"ABC"[i]}`).join(", ")}. What is its entropy?</p>`,
      fields:[{label:"H",answer:r4(ent(c)),tol:0.003}],
      sol:`$$\\begin{aligned} ${entLines(c)} \\end{aligned}$$<p>${ent(c)<1e-9?"Pure node: entropy 0.":`The maximum for ${m} classes is ${f(log2(m),3)}.`}</p>`
    };
  }},

/* 11 ─ information gain */
{ id:"w07-infogain", title:"Information gain of a split",
  desc:"IG = H(parent) − weighted average of the children's entropies. Give 3 decimal places.",
  gen(){
    let L,Rr; do{ L=[int(0,10),int(0,10)]; Rr=[int(0,10),int(0,10)]; }while(sum(L)<1||sum(Rr)<1||L[0]+Rr[0]===0||L[1]+Rr[1]===0);
    const P=[L[0]+Rr[0],L[1]+Rr[1]]; const n=sum(P), nl=sum(L), nr=sum(Rr);
    const hp=ent(P), hl=ent(L), hr=ent(Rr), w=nl/n*hl+nr/n*hr, ig=hp-w;
    return {
      q:`<p>A parent node has ${P[0]} A and ${P[1]} B. A split gives left = (${L[0]} A, ${L[1]} B) and right = (${Rr[0]} A, ${Rr[1]} B).</p><p>Find the parent entropy, each child's entropy, and the information gain.</p>`,
      fields:[{label:"H parent",answer:r4(hp),tol:0.003},{label:"H left",answer:r4(hl),tol:0.003},{label:"H right",answer:r4(hr),tol:0.003},{label:"IG",answer:r4(ig),tol:0.004}],
      sol:`$$\\begin{aligned} ${entLines(P,"H_{\\text{parent}}")} \\\\[6pt] ${entLines(L,"H_L")} \\\\[6pt] ${entLines(Rr,"H_R")} \\\\[6pt] \\text{weighted} &= \\tfrac{${nl}}{${n}}(${k(hl,4)}) + \\tfrac{${nr}}{${n}}(${k(hr,4)}) \\\\ &= ${k(w)} \\\\ \\text{IG} &= ${k(hp,4)} - ${k(w,4)} = ${k(ig)} \\end{aligned}$$`
    };
  }},

/* 12 ─ Euclidean distance */
{ id:"w07-dist", title:"Euclidean distance",
  desc:"Subtract each coordinate, square, add, square-root. Give 3 decimal places.",
  gen(){
    const d=pick([2,2,3]); const dp=pick([0,0,1]); const a=[...Array(d)].map(()=>dec(0,9,dp)), b=[...Array(d)].map(()=>dec(0,9,dp));
    if(a.every((v,i)=>v===b[i])) b[0]=R.r(b[0]+1,1);
    const diffs=a.map((v,i)=>R.r(v-b[i],4)); const s=sum(diffs.map(v=>v*v)); const dist=Math.sqrt(s);
    return {
      q:`<p>Find the Euclidean distance between (${a.map(v=>f(v)).join(", ")}) and (${b.map(v=>f(v)).join(", ")}).</p>`,
      fields:[{label:"d",answer:r4(dist),tol:0.003}],
      sol:`$$\\begin{aligned} d &= \\sqrt{${diffs.map(v=>`(${k(v)})^2`).join(" + ")}} \\\\ &= \\sqrt{${diffs.map(v=>k(R.r(v*v,4))).join(" + ")}} \\\\ &= \\sqrt{${k(R.r(s,4))}} \\\\ &= ${k(dist)} \\end{aligned}$$`
    };
  }},

/* 13 ─ k-NN prediction */
{ id:"w07-knn", title:"k-nearest neighbours (k = 3)",
  desc:"Distance to every training point, keep the 3 closest, majority vote. Classes are numbered 1 and 2.",
  gen(){
    let pts,qx,qy,ds,ord;
    do{ qx=int(2,7); qy=int(2,7); pts=[...Array(6)].map((_,i)=>({n:"ABCDEF"[i],x:int(0,9),y:int(0,9),c:pick([1,2])}));
      ds=pts.map(p=>(p.x-qx)**2+(p.y-qy)**2); ord=ds.map((d,i)=>i).sort((a,b)=>ds[a]-ds[b]);
    }while(ds[ord[2]]===ds[ord[3]]||ds.some(d=>d===0)||new Set(pts.map(p=>p.c)).size<2);
    const top=ord.slice(0,3); const v1=top.filter(i=>pts[i].c===1).length; const pred=v1>=2?1:2; const dn=Math.sqrt(ds[ord[0]]);
    const rows=pts.map((p,i)=>[p.n,`(${p.x}, ${p.y})`,p.c,`√(${(p.x-qx)**2} + ${(p.y-qy)**2}) = ${f(Math.sqrt(ds[i]),3)}`]);
    return {
      q:`<p>New point (${qx}, ${qy}). Training points:</p>${tbl(["point","position","class"],pts.map(p=>[p.n,`(${p.x}, ${p.y})`,p.c]),320)}<p>Find the distance to the nearest neighbour, and the k = 3 prediction.</p>`,
      fields:[{label:"nearest distance",answer:r4(dn),tol:0.003},{label:"predicted class",answer:pred,tol:0}],
      sol:`${tbl(["point","position","class","distance"],rows,480)}<p>Sorted: ${ord.map(i=>`${pts[i].n} (${f(Math.sqrt(ds[i]),3)})`).join(", ")}.</p><p>The 3 nearest are ${top.map(i=>`${pts[i].n} (class ${pts[i].c})`).join(", ")}. Votes: class 1 = ${v1}, class 2 = ${3-v1}. Prediction: <b>class ${pred}</b>. Nearest distance = ${f(dn,3)}.</p>`
    };
  }},

/* 14 ─ one k-means round */
{ id:"w07-kmeans", title:"k-means: one assign + update round",
  desc:"Assign each point to its nearest centroid (compare squared distances), then move each centroid to the mean of its points.",
  gen(){
    let pts,c1,c2,as;
    do{ pts=[...Array(6)].map((_,i)=>({n:"P"+(i+1),x:int(0,9),y:int(0,9)}));
      const i1=0, i2=int(1,5); c1=[pts[i1].x,pts[i1].y]; c2=[pts[i2].x,pts[i2].y];
      as=pts.map(p=>{ const a=(p.x-c1[0])**2+(p.y-c1[1])**2, b=(p.x-c2[0])**2+(p.y-c2[1])**2; return a===b?0:(a<b?1:2); });
    }while(as.includes(0)||c1[0]===c2[0]&&c1[1]===c2[1]);
    const g1=pts.filter((p,i)=>as[i]===1), g2=pts.filter((p,i)=>as[i]===2);
    const m=(g,ax)=>sum(g.map(p=>p[ax]))/g.length; const N=[m(g1,"x"),m(g1,"y"),m(g2,"x"),m(g2,"y")];
    const rows=pts.map((p,i)=>[p.n,`(${p.x}, ${p.y})`,(p.x-c1[0])**2+(p.y-c1[1])**2,(p.x-c2[0])**2+(p.y-c2[1])**2,"C"+as[i]]);
    return {
      q:`<p>Points ${pts.map(p=>`${p.n} (${p.x}, ${p.y})`).join(", ")}.</p><p>Centroids C1 = (${c1.join(", ")}) and C2 = (${c2.join(", ")}). Do one assign step and one update step. Where are the new centroids?</p>`,
      fields:[{label:"C1 x",answer:r4(N[0]),tol:0.005},{label:"C1 y",answer:r4(N[1]),tol:0.005},{label:"C2 x",answer:r4(N[2]),tol:0.005},{label:"C2 y",answer:r4(N[3]),tol:0.005}],
      sol:`<p><b>Assign</b> (squared distances are enough to find the nearest):</p>${tbl(["point","position","d² to C1","d² to C2","joins"],rows,460)}<p><b>Update</b>:</p>$$\\begin{aligned} C_1 &= \\Big(\\tfrac{${g1.map(p=>p.x).join("+")}}{${g1.length}},\\ \\tfrac{${g1.map(p=>p.y).join("+")}}{${g1.length}}\\Big) \\\\ &= (${k(N[0])},\\ ${k(N[1])}) \\\\[6pt] C_2 &= \\Big(\\tfrac{${g2.map(p=>p.x).join("+")}}{${g2.length}},\\ \\tfrac{${g2.map(p=>p.y).join("+")}}{${g2.length}}\\Big) \\\\ &= (${k(N[2])},\\ ${k(N[3])}) \\end{aligned}$$`
    };
  }},

/* 15 ─ metrics from a confusion matrix */
{ id:"w07-metrics", title:"Accuracy, precision, recall, F1",
  desc:"accuracy = (TP+TN)/total, precision = TP/(TP+FP), recall = TP/(TP+FN), F1 = 2PR/(P+R). Give 3 decimal places.",
  gen(){
    const TP=int(5,40), FN=int(0,15), FP=int(0,15), TN=int(20,100); const N=TP+FN+FP+TN;
    const acc=(TP+TN)/N, P=TP/(TP+FP), Rc=TP/(TP+FN), F=2*P*Rc/(P+Rc);
    const ctx=pick(["spam (positive) vs not spam","ill (positive) vs healthy","fraud (positive) vs genuine"]);
    return {
      q:`<p>A classifier for ${ctx}:</p>${tbl(["","predicted positive","predicted negative"],[["<b>actually positive</b>",TP,FN],["<b>actually negative</b>",FP,TN]])}<p>Find the accuracy, precision, recall and F1.</p>`,
      fields:[{label:"accuracy",answer:r4(acc),tol:0.003},{label:"precision",answer:r4(P),tol:0.003},{label:"recall",answer:r4(Rc),tol:0.003},{label:"F1",answer:r4(F),tol:0.003}],
      sol:`<p>TP = ${TP}, FN = ${FN}, FP = ${FP}, TN = ${TN}, total = ${N}.</p>$$\\begin{aligned} \\text{accuracy} &= \\frac{${TP} + ${TN}}{${N}} = ${k(acc)} \\\\[6pt] \\text{precision} &= \\frac{${TP}}{${TP} + ${FP}} = ${k(P)} \\\\[6pt] \\text{recall} &= \\frac{${TP}}{${TP} + ${FN}} = ${k(Rc)} \\\\[6pt] F_1 &= \\frac{2 \\times ${k(P)} \\times ${k(Rc)}}{${k(P)} + ${k(Rc)}} \\\\[4pt] &= \\frac{2 \\times ${TP}}{${2*TP} + ${FP} + ${FN}} = ${k(F)} \\end{aligned}$$`
    };
  }},

/* 16 ─ one Q-learning update */
{ id:"w07-qlearn", title:"One Q-learning update",
  desc:"target = r + γ·max Q(s′, a′); then Q(s, a) ← Q(s, a) + α(target − Q(s, a)).",
  gen(){
    const Q=dec(0,5,1), r=int(-2,6), g=pick([0.5,0.8,0.9]), mq=dec(0,10,1), a=pick([0.1,0.2,0.5]);
    const t=r4(r+g*mq), nq=r4(Q+a*(t-Q));
    return {
      q:`<p>Current estimate Q(s, a) = ${Q}. The agent receives reward r = ${r} and lands in s′, where the best action is rated max Q(s′, a′) = ${mq}. Use α = ${a} and γ = ${g}.</p><p>Find the target and the new Q(s, a).</p>`,
      fields:[{label:"target",answer:t},{label:"new Q",answer:nq}],
      sol:`$$\\begin{aligned} \\text{target} &= ${r} + ${g}\\times ${mq} \\\\ &= ${k(t)} \\\\ Q(s,a) &\\leftarrow ${Q} + ${a}\\times(${k(t)} - ${Q}) \\\\ &= ${Q} + ${a}\\times ${k(R.r(t-Q,4),4,true)} \\\\ &= ${k(nq)} \\end{aligned}$$`
    };
  }},
];
})();
