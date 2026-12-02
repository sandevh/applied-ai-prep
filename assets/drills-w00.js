/* Maths toolkit practice: every question is generated fresh, with a worked solution */
(function(){
const R=window.DrillR; const {int,pick,dec,f,k}=R;
const nz=(a,b,dp=1)=>{ let v; do{ v=dec(a,b,dp); }while(v===0); return v; };
const nzi=(a,b)=>{ let v; do{ v=int(a,b); }while(v===0); return v; };
const kb=v=>k(v,4,true);                       // a number for KaTeX, negatives in brackets
/* join a list of terms with +, at most `per` terms per line, for an aligned block */
const joinT=(arr,per=3)=>{ const rows=[]; for(let i=0;i<arr.length;i+=per) rows.push(arr.slice(i,i+per).join(" + ")); return rows.join(" \\\\ &\\quad + "); };
const vec=a=>`(${a.map(v=>f(v)).join(", ")})`;
const sub=["₁","₂","₃","₄","₅","₆"];

window.DRILLS_W00=[

/* 1 ─ negative numbers */
{ id:"w00-neg", title:"Negative numbers",
  desc:"Rewrite double minus signs first, do the multiplication, then add. (Lesson 1)",
  gen(){
    const a=int(-9,9), b=nzi(-9,-1), c=nzi(-5,5), d=R.r(nzi(-5,5)*pick([1,1,0.1]),4);
    const p=R.r(c*d,4), ans=R.r(a-b+p,4);
    return {
      q:`<p>Work out \\(${k(a)} - ${kb(b)} + ${kb(c)}\\times ${kb(d)}\\).</p>`,
      fields:[{label:"answer",answer:ans}],
      sol:`$$\\begin{aligned} &${k(a)} - ${kb(b)} + ${kb(c)}\\times ${kb(d)} \\\\ &= ${k(a)} + ${k(-b)} + ${kb(p)} \\\\ &= ${k(a-b)} + ${kb(p)} \\\\ &= ${k(ans)} \\end{aligned}$$<p>Line 2: subtracting a negative is adding, and ${c<0?`(${f(c)})`:f(c)} × ${d<0?`(${f(d)})`:f(d)} = ${f(p)} (${(c<0)!==(d<0)?"different signs, so negative":"same signs, so positive"}). Then add.</p>`
    };
  }},

/* 2 ─ order of operations */
{ id:"w00-order", title:"Order of operations",
  desc:"Brackets, then powers, then × and ÷, then + and −. (Lesson 1)",
  gen(){
    const a=int(-10,20), b=int(2,5), c=int(-3,6); let d; do{ d=int(-3,6); }while(d===c);
    const op=pick(["+","-"]); const br=c-d, sq=br*br, m=b*sq, ans=op==="+"?a+m:a-m;
    return {
      q:`<p>Work out \\(${k(a)} ${op} ${b}\\times(${c} - ${kb(d)})^2\\).</p>`,
      fields:[{label:"answer",answer:ans,tol:0}],
      sol:`$$\\begin{aligned} &${k(a)} ${op} ${b}\\times(${c} - ${kb(d)})^2 \\\\ &= ${k(a)} ${op} ${b}\\times${kb(br)}^2 \\\\ &= ${k(a)} ${op} ${b}\\times ${sq} \\\\ &= ${k(a)} ${op} ${m} \\\\ &= ${k(ans)} \\end{aligned}$$<p>Bracket, then the power (a square is never negative), then multiply, and only then ${op==="+"?"add":"subtract"}. Going left to right instead would give ${k((op==="+"?a+b:a-b)*sq)}.</p>`
    };
  }},

/* 3 ─ Σ sums */
{ id:"w00-sigma", title:"Evaluating Σ sums",
  desc:"Σ means “do the recipe to each item, then add”. (Lesson 2)",
  gen(){
    const n=pick([3,4]); const x=[...Array(n)].map(()=>int(-3,5)), y=[...Array(n)].map(()=>int(-3,5));
    const s1=x.reduce((s,v)=>s+v,0), s2=x.reduce((s,v)=>s+v*v,0), s3=x.reduce((s,v,i)=>s+v*y[i],0);
    return {
      q:`<p>\\(x = ${vec(x)}\\) and \\(y = ${vec(y)}\\). Find \\(\\sum x_i\\), \\(\\sum x_i^2\\) and \\(\\sum x_iy_i\\).</p>`,
      fields:[{label:"Σ xᵢ",answer:s1,tol:0},{label:"Σ xᵢ²",answer:s2,tol:0},{label:"Σ xᵢyᵢ",answer:s3,tol:0}],
      sol:`$$\\begin{aligned} \\textstyle\\sum x_i &= ${joinT(x.map(kb))} \\\\ &= ${s1} \\\\[6pt] \\textstyle\\sum x_i^2 &= ${joinT(x.map(v=>kb(v)+"^2"))} \\\\ &= ${joinT(x.map(v=>v*v))} = ${s2} \\\\[6pt] \\textstyle\\sum x_iy_i &= ${joinT(x.map((v,i)=>`${kb(v)}{\\cdot}${kb(y[i])}`),2)} \\\\ &= ${joinT(x.map((v,i)=>kb(v*y[i])))} = ${s3} \\end{aligned}$$<p>Square-then-add (${s2}) is not add-then-square (${s1*s1}).</p>`
    };
  }},

/* 4 ─ MAE and MSE */
{ id:"w00-mse", title:"MAE and MSE",
  desc:"Errors y − ŷ; average their sizes (MAE) and their squares (MSE). (Lesson 2)",
  gen(){
    const n=pick([3,4,5]); const y=[...Array(n)].map(()=>int(0,10)), yh=y.map(v=>Math.max(0,v+int(-4,4)));
    const e=y.map((v,i)=>v-yh[i]); const sa=e.reduce((s,v)=>s+Math.abs(v),0), ss=e.reduce((s,v)=>s+v*v,0);
    const mae=R.r(sa/n,4), mse=R.r(ss/n,4);
    return {
      q:`<p>True values \\(y = ${vec(y)}\\), predictions \\(\\hat{y} = ${vec(yh)}\\). Find the MAE and the MSE.</p>`,
      fields:[{label:"MAE",answer:mae},{label:"MSE",answer:mse}],
      sol:`$$\\begin{aligned} \\text{errors} &= ${e.map(v=>k(v)).join(",\\ ")} \\\\ \\text{MAE} &= \\tfrac{1}{${n}}(${e.map(v=>Math.abs(v)).join("+")}) \\\\ &= \\tfrac{${sa}}{${n}} = ${k(mae)} \\\\[6pt] \\text{MSE} &= \\tfrac{1}{${n}}(${e.map(v=>v*v).join("+")}) \\\\ &= \\tfrac{${ss}}{${n}} = ${k(mse)} \\end{aligned}$$`
    };
  }},

/* 5 ─ powers */
{ id:"w00-powers", title:"Powers: growth and discounting",
  desc:"\\(b^d\\) nodes in a tree, \\(2^n\\) rows in a truth table, a reward discounted by \\(\\gamma^k\\). (Lesson 3)",
  gen(){
    const kind=pick(["tree","truth","disc","disc"]);
    if(kind==="tree"){ const b=int(2,5), d=int(2,6), v=b**d;
      return { q:`<p>A search tree has branching factor <b>${b}</b>. How many nodes are at depth <b>${d}</b>?</p>`,
        fields:[{label:"nodes",answer:v,tol:0}],
        sol:`$$\\begin{aligned} b^d &= ${b}^${d} \\\\ &= ${Array(d).fill(b).join("\\times")} \\\\ &= ${v} \\end{aligned}$$<p>A power is repeated multiplication, not ${b} × ${d} = ${b*d}.</p>` }; }
    if(kind==="truth"){ const n=int(2,8), v=2**n;
      return { q:`<p>How many rows does a truth table with <b>${n}</b> propositional symbols have?</p>`,
        fields:[{label:"rows",answer:v,tol:0}],
        sol:`$$2^{${n}} = ${v}$$<p>Each symbol can be T or F, so each extra symbol doubles the number of rows.</p>` }; }
    const g=pick([0.5,0.8,0.9]), kk=int(1,4), Rw=pick([10,20,50,100]), gk=R.r(g**kk,6), v=R.r(Rw*g**kk,4);
    return { q:`<p>Discount factor \\(\\gamma = ${g}\\). A reward of <b>${Rw}</b> arrives <b>${kk}</b> step${kk>1?"s":""} from now. What is it worth today?</p>`,
      fields:[{label:"worth today",answer:v}],
      sol:`$$\\begin{aligned} \\gamma^{${kk}} &= ${Array(kk).fill(g).join("\\times")} \\\\ &= ${k(gk,6)} \\\\ ${Rw}\\times\\gamma^{${kk}} &= ${Rw}\\times ${k(gk,6)} \\\\ &= ${k(v)} \\end{aligned}$$<p>A discount always makes the reward smaller. ${g}${kk>1?"<sup>"+kk+"</sup>":""} is not ${g} × ${kk}.</p>` };
  }},

/* 6 ─ sigmoid */
{ id:"w00-sigmoid", title:"e and the sigmoid",
  desc:"\\(\\sigma(z) = 1/(1+e^{-z})\\). Give 3 decimal places. (Lesson 4)",
  gen(){
    const z=nz(-3,3); const ez=Math.exp(-z); const s=1/(1+ez);
    return {
      q:`<p>Find \\(\\sigma(${k(z)})\\).</p>`,
      fields:[{label:"σ(z)",answer:R.r(s,4),tol:0.002}],
      sol:`$$\\begin{aligned} e^{-z} &= e^{${k(-z)}} \\approx ${f(ez,4)} \\\\ 1 + e^{-z} &\\approx ${f(1+ez,4)} \\\\ \\sigma(${k(z)}) &= \\tfrac{1}{${f(1+ez,4)}} \\approx ${f(s,3)} \\end{aligned}$$<p>${z>0?"Positive z gives more than 0.5.":"Negative z gives less than 0.5."} Watch the sign in the exponent: \\(-z = ${k(-z)}\\).</p>`
    };
  }},

/* 7 ─ softmax */
{ id:"w00-softmax", title:"Softmax",
  desc:"Exponentiate each score, add them up, divide. Give 3 decimal places. (Lesson 4)",
  gen(){
    const names=pick([["cat","dog","bird"],["A","B","C"],["red","green","blue"]]);
    const z=[dec(-2,3),dec(-2,3),dec(-2,3)]; const e=z.map(Math.exp); const S=e.reduce((a,b)=>a+b,0); const j=int(0,2); const p=e[j]/S;
    return {
      q:`<p>Scores: ${names.map((n,i)=>`${n} = ${f(z[i])}`).join(", ")}. What probability does softmax give <b>${names[j]}</b>?</p>`,
      fields:[{label:`P(${names[j]})`,answer:R.r(p,4),tol:0.003}],
      sol:`$$\\begin{aligned} ${z.map(zi=>`e^{${k(zi)}} &\\approx ${f(Math.exp(zi),3)}`).join(" \\\\ ")} \\\\ \\text{total} &\\approx ${f(S,3)} \\\\[6pt] P(\\text{${names[j]}}) &= \\tfrac{${f(e[j],3)}}{${f(S,3)}} \\approx ${f(p,3)} \\end{aligned}$$`
    };
  }},

/* 8 ─ cross-entropy */
{ id:"w00-xent", title:"ln and cross-entropy",
  desc:"\\(L = -\\ln(p_{\\text{correct}})\\): only the correct class's probability matters. Give 3 decimal places. (Lesson 5)",
  gen(){
    const names=pick([["cat","dog","bird"],["spam","work","social"],["A","B","C"]]);
    const a=int(2,96), b=int(1,98-a), c=100-a-b; const ps=[a,b,c].map(v=>v/100); const j=int(0,2); const L=-Math.log(ps[j]);
    return {
      q:`<p>A classifier outputs ${names.map((n,i)=>`${n}: ${ps[i]}`).join(", ")}. The true class is <b>${names[j]}</b>. What is the cross-entropy loss?</p>`,
      fields:[{label:"L",answer:R.r(L,4),tol:0.005}],
      sol:`$$\\begin{aligned} L &= -\\ln(${ps[j]}) \\\\ &\\approx -(${k(-L,4)}) \\\\ &\\approx ${f(L,3)} \\end{aligned}$$<p>Only the probability of the true class (${names[j]}) is used. ${ps[j]>=0.7?"High probability on the right answer: small loss.":ps[j]<=0.2?"Low probability on the right answer: big loss.":"In between."}</p>`
    };
  }},

/* 9 ─ log base 2 */
{ id:"w00-log2", title:"log₂",
  desc:"“2 to what power gives this?” Without a log₂ key, use \\(\\ln(x)/\\ln(2)\\). (Lesson 5)",
  gen(){
    if(Math.random()<0.6){ const n=int(-3,8), x=2**n;
      return { q:`<p>What is \\(\\log_2(${k(x,4)})\\)?</p>`, fields:[{label:"log₂",answer:n,tol:0}],
        sol:`$$2^{${n}} = ${k(x,4)} \\;\\Rightarrow\\; \\log_2(${k(x,4)}) = ${n}$$<p>${n<0?"A number between 0 and 1 has a negative log.":n===0?"log of 1 is always 0.":`Halve ${x} ${n} time${n>1?"s":""} to reach 1.`}</p>` }; }
    const x=dec(1.5,50,1), lx=Math.log(x), v=lx/Math.LN2;
    return { q:`<p>What is \\(\\log_2(${k(x)})\\)? Give 3 decimal places.</p>`, fields:[{label:"log₂",answer:R.r(v,4),tol:0.005}],
      sol:`$$\\begin{aligned} \\log_2(${k(x)}) &= \\frac{\\ln(${k(x)})}{\\ln(2)} \\\\[6pt] &\\approx \\frac{${f(lx,4)}}{0.6931} \\\\[6pt] &\\approx ${f(v,3)} \\end{aligned}$$` };
  }},

/* 10 ─ entropy */
{ id:"w00-entropy", title:"Entropy",
  desc:"\\(H = -\\sum p\\log_2 p\\), skipping any class with p = 0. Give 3 decimal places. (Lesson 5)",
  gen(){
    const n=pick([2,2,3]); let c; do{ c=[...Array(n)].map(()=>int(0,8)); }while(c.reduce((a,b)=>a+b,0)===0);
    const N=c.reduce((a,b)=>a+b,0), p=c.map(v=>v/N), terms=p.filter(v=>v>0).map(v=>v*Math.log2(v)), H=-terms.reduce((a,b)=>a+b,0);
    const pp=p.filter(v=>v>0);
    return {
      q:`<p>A node holds ${c.map((v,i)=>`${v} of class ${"ABC"[i]}`).join(", ")}. What is its entropy?</p>`,
      fields:[{label:"H",answer:R.r(H,4),tol:0.005}],
      sol:`$$\\begin{aligned} p &= ${pp.map(v=>f(v,4)).join(",\\ ")} \\\\ ${pp.map((v,i)=>`${f(v,4)}\\log_2 ${f(v,4)} &\\approx ${k(terms[i],4)}`).join(" \\\\ ")} \\\\ H &\\approx -(${terms.map((t,i)=>i?` - ${k(-t,4)}`:k(t,4)).join("")}) \\\\ &\\approx ${f(H,3)} \\end{aligned}$$<p>${H<1e-9?"A pure node has entropy 0.":"Each class's proportion is out of "+N+"."}</p>`
    };
  }},

/* 11 ─ derivative at a point */
{ id:"w00-slope", title:"A derivative at a point",
  desc:"Rules: \\(ax^2 \\to 2ax\\), \\(bx \\to b\\), a constant \\(\\to 0\\); add the parts. (Lesson 6)",
  gen(){
    const a=nzi(-3,3), b=int(-5,5), c=int(-5,5), x=int(-4,4); const s=2*a*x+b;
    const fx=`${a===1?"":a===-1?"-":a}x^2${b?(b>0?" + ":" - ")+(Math.abs(b)===1?"":Math.abs(b))+"x":""}${c?(c>0?" + ":" - ")+Math.abs(c):""}`;
    return {
      q:`<p>\\(f(x) = ${fx}\\). What is the slope of f at \\(x = ${x}\\)?</p>`,
      fields:[{label:"slope",answer:s,tol:0}],
      sol:`$$\\begin{aligned} \\text{slope} &= 2\\times ${kb(a)}\\,x + ${kb(b)} \\\\ &= ${2*a}\\times ${kb(x)} + ${kb(b)} \\\\ &= ${kb(2*a*x)} + ${kb(b)} \\\\ &= ${s} \\end{aligned}$$<p>The constant${c?" "+f(c):""} has slope 0, so it disappears.</p>`
    };
  }},

/* 12 ─ gradient descent step */
{ id:"w00-gd", title:"One gradient descent step",
  desc:"\\(x \\leftarrow x - \\eta\\times\\text{slope}\\). For a line: \\(\\partial J/\\partial\\beta_0 = 2(\\hat{y}-y)\\), \\(\\partial J/\\partial\\beta_1 = 2(\\hat{y}-y)x\\). (Lesson 6)",
  gen(){
    if(Math.random()<0.5){
      const a=pick([1,2,3]), x=nzi(-5,5), eta=pick([0.05,0.1,0.2,0.25]); const s=2*a*x, nx=R.r(x-eta*s,4);
      return { q:`<p>Loss \\(L = ${a===1?"":a}x^2\\), so the slope is \\(${2*a}x\\). Learning rate \\(\\eta = ${eta}\\), current \\(x = ${x}\\). Where is x after one step?</p>`,
        fields:[{label:"new x",answer:nx}],
        sol:`$$\\begin{aligned} \\text{slope} &= ${2*a}\\times ${kb(x)} = ${k(s)} \\\\ x &\\leftarrow ${k(x)} - ${eta}\\times ${kb(s)} \\\\ &= ${k(nx)} \\end{aligned}$$<p>The slope was ${s>0?"positive, so x went down":"negative, so x went up"}: towards the bottom at 0.</p>` };
    }
    const x=int(1,4), y=int(2,9), b0=int(-1,2), b1=pick([0,0.5,1,1.5,2]), eta=pick([0.01,0.05,0.1]);
    const yh=b0+b1*x, er=yh-y, g0=2*er, g1=2*er*x, n0=R.r(b0-eta*g0,4), n1=R.r(b1-eta*g1,4);
    return { q:`<p>One data point \\(x = ${x}\\), \\(y = ${y}\\). Line \\(\\hat{y} = \\beta_0 + \\beta_1x\\) with \\(\\beta_0 = ${b0}\\), \\(\\beta_1 = ${b1}\\). Loss \\(J = (\\hat{y}-y)^2\\), learning rate ${eta}. Find the new \\(\\beta_0\\) and \\(\\beta_1\\).</p>`,
      fields:[{label:"new β₀",answer:n0},{label:"new β₁",answer:n1}],
      sol:`$$\\begin{aligned} \\hat{y} &= ${k(b0)} + ${b1}\\times ${x} = ${k(yh)} \\\\ \\hat{y} - y &= ${k(yh)} - ${y} = ${k(er)} \\\\ \\tfrac{\\partial J}{\\partial \\beta_0} &= 2\\times ${kb(er)} = ${k(g0)} \\\\ \\tfrac{\\partial J}{\\partial \\beta_1} &= 2\\times ${kb(er)}\\times ${x} = ${k(g1)} \\\\ \\beta_0 &\\leftarrow ${k(b0)} - ${eta}\\times ${kb(g0)} = ${k(n0)} \\\\ \\beta_1 &\\leftarrow ${k(b1)} - ${eta}\\times ${kb(g1)} = ${k(n1)} \\end{aligned}$$` };
  }},

/* 13 ─ chain rule */
{ id:"w00-chain", title:"Chain rule on one neuron",
  desc:"\\(z = wx + b\\), \\(a = \\)activation\\((z)\\), \\(L = (a-t)^2\\). Multiply \\(\\frac{\\partial L}{\\partial a}\\times\\frac{\\partial a}{\\partial z}\\times\\frac{\\partial z}{\\partial w}\\). (Lesson 7)",
  gen(){
    const act=pick(["sigmoid","relu"]); const sg=act==="sigmoid"; const x=sg?int(1,2):int(1,3), w=sg?nz(-1,1):nz(-1,1.5), b=sg?dec(-0.5,0.5):dec(-1,1), t=sg?pick([0,1]):int(1,5);
    const z=R.r(w*x+b,4); let a, da;
    if(act==="sigmoid"){ a=1/(1+Math.exp(-z)); da=a*(1-a); } else { a=Math.max(0,z); da=z>0?1:0; }
    const dLa=2*(a-t), g=dLa*da*x; const r4=v=>R.r(v,4);
    return {
      q:`<p>\\(x = ${x}\\), \\(w = ${k(w)}\\), \\(b = ${k(b)}\\), activation <b>${act==="sigmoid"?"sigmoid":"ReLU"}</b>, target \\(t = ${t}\\), loss \\(L = (a-t)^2\\). Find \\(\\partial L/\\partial a\\), \\(\\partial a/\\partial z\\) and the gradient \\(\\partial L/\\partial w\\). (4 decimal places for sigmoid.)</p>`,
      fields:[{label:"∂L/∂a",answer:r4(dLa),tol:sg?0.002:0},{label:"∂a/∂z",answer:r4(da),tol:sg?0.001:0},{label:"∂L/∂w",answer:r4(g),tol:sg?0.002:0.011}],
      sol:`<p><b>Forward</b></p>$$\\begin{aligned} z &= ${kb(w)}\\times ${x} + ${kb(b)} = ${k(z)} \\\\ a &= ${act==="sigmoid"?"\\sigma":"\\text{ReLU}"}(${k(z)}) \\approx ${f(a,4)} \\end{aligned}$$<p><b>Backward</b></p>$$\\begin{aligned} \\tfrac{\\partial L}{\\partial a} &= 2(${k(a,4)} - ${t}) \\approx ${k(dLa,4)} \\\\ \\tfrac{\\partial a}{\\partial z} &${act==="sigmoid"?`= a(1-a) \\approx ${f(da,4)}`:`= ${da} \\quad (z ${z>0?">":"\\le"} 0)`} \\\\ \\tfrac{\\partial z}{\\partial w} &= x = ${x} \\\\ \\tfrac{\\partial L}{\\partial w} &\\approx ${kb(r4(dLa))}\\times ${k(r4(da))}\\times ${x} \\\\ &\\approx ${k(g,4)} \\end{aligned}$$${act==="relu"&&da===0?"<p>z is not positive, so ReLU's slope is 0 and <b>no gradient reaches w</b>.</p>":""}`
    };
  }},

/* 14 ─ dot product */
{ id:"w00-dot", title:"Dot product and weighted sum",
  desc:"Multiply matching entries, add, then add the bias: \\(z = w\\cdot x + b\\). (Lesson 8)",
  gen(){
    const n=pick([3,4]); const w=[...Array(n)].map(()=>nz(-2,2)), x=[...Array(n)].map(()=>int(0,5)), b=dec(-1,1);
    const d=R.r(w.reduce((s,wi,i)=>s+wi*x[i],0),4), z=R.r(d+b,4);
    return {
      q:`<p>\\(w = ${vec(w)}\\), \\(x = ${vec(x)}\\), \\(b = ${k(b)}\\). Find \\(w\\cdot x\\) and \\(z = w\\cdot x + b\\).</p>`,
      fields:[{label:"w · x",answer:d},{label:"z",answer:z}],
      sol:`$$\\begin{aligned} w\\cdot x &= ${joinT(w.map((wi,i)=>`${kb(wi)}{\\times}${x[i]}`),2)} \\\\ &= ${joinT(w.map((wi,i)=>kb(R.r(wi*x[i],4))))} \\\\ &= ${k(d)} \\\\ z &= ${k(d)} + ${kb(b)} = ${k(z)} \\end{aligned}$$`
    };
  }},

/* 15 ─ probability */
{ id:"w00-prob", title:"Probability and expected value",
  desc:"Not: 1 − p. Or (can't both happen): add. And (independent): multiply. Expected value: Σ p × value. (Lesson 9)",
  gen(){
    const kind=pick(["not","and","ev","ev","eps","eps"]);
    if(kind==="not"){ const a=dec(0.05,0.5,2), b=dec(0.05,0.4,2), v=R.r(1-a-b,4);
      return { q:`<p>A classifier gives class A probability ${a} and class B probability ${b}. The only other class is C. What is P(C)?</p>`, fields:[{label:"P(C)",answer:v}],
        sol:`$$\\begin{aligned} P(C) &= 1 - ${a} - ${b} \\\\ &= ${k(v)} \\end{aligned}$$<p>All outcomes add up to 1.</p>` }; }
    if(kind==="and"){ const p=dec(0.5,0.95,2), q=dec(0.5,0.95,2), v=R.r(p*q,4);
      return { q:`<p>Two independent events happen with probabilities ${p} and ${q}. What's the probability that <b>both</b> happen?</p>`, fields:[{label:"P(both)",answer:v,tol:0.002}],
        sol:`$$P = ${p}\\times ${q} = ${k(v)}$$<p>“And” for independent events: multiply. The answer is smaller than either one.</p>` }; }
    if(kind==="eps"){ const e=pick([0.1,0.2,0.3]), n=int(2,6), v=R.r(1-e+e/n,4);
      return { q:`<p>ε-greedy with \\(\\varepsilon = ${e}\\) and <b>${n}</b> actions (the random choice is uniform over all of them). What's the probability the agent takes its best action?</p>`, fields:[{label:"P(best)",answer:v,tol:0.002}],
        sol:`$$\\begin{aligned} P(\\text{best}) &= (1 - ${e}) + ${e}\\times\\tfrac{1}{${n}} \\\\[6pt] &= ${k(1-e)} + ${k(R.r(e/n,4))} \\\\ &= ${k(v)} \\end{aligned}$$<p>Two ways to the best action: be greedy, or explore and happen to pick it.</p>` }; }
    const p1=dec(0.1,0.5,1), p2=dec(0.1,Math.max(0.1,R.r(0.9-p1,1)),1), p3=R.r(1-p1-p2,4); const v1=int(5,20), v2=int(0,5), v3=-int(1,10);
    const ev=R.r(p1*v1+p2*v2+p3*v3,4);
    return { q:`<p>A move leads to +${v1} with probability ${p1}, to ${v2} with probability ${p2}, and to ${f(v3)} otherwise. What is its expected value?</p>`, fields:[{label:"EV",answer:ev}],
      sol:`$$\\begin{aligned} P(\\text{otherwise}) &= 1 - ${p1} - ${p2} = ${k(p3)} \\\\ \\text{EV} &= ${p1}(${v1}) + ${p2}(${v2}) \\\\ &\\quad + ${k(p3)}(${v3}) \\\\ &= ${k(R.r(p1*v1,4))} + ${k(R.r(p2*v2,4))} + ${kb(R.r(p3*v3,4))} \\\\ &= ${k(ev)} \\end{aligned}$$` };
  }},

/* 16 ─ mean and standard deviation */
{ id:"w00-sd", title:"Mean and standard deviation",
  desc:"Distances from the mean, squared, averaged (÷ n), then square-rooted. (Lesson 9)",
  gen(){
    const n=pick([4,5]); const x=[...Array(n)].map(()=>int(1,10)); const S=x.reduce((a,b)=>a+b,0), m=S/n;
    const dd=x.map(v=>R.r(v-m,4)), sq=dd.map(v=>R.r(v*v,4)), SS=R.r(x.reduce((s,v)=>s+(v-m)**2,0),4), varr=SS/n, sd=Math.sqrt(varr);
    return {
      q:`<p>Data: ${x.join(", ")}. Find the mean and the standard deviation (divide by n).</p>`,
      fields:[{label:"mean",answer:R.r(m,4)},{label:"σ",answer:R.r(sd,4)}],
      sol:`$$\\begin{aligned} \\mu &= \\tfrac{${S}}{${n}} = ${k(m)} \\\\ \\text{distances} &= ${dd.map(v=>k(v)).join(",\\ ")} \\\\ \\text{squares} &= ${sq.map(v=>k(v)).join(",\\ ")} \\\\ \\text{variance} &= \\tfrac{${k(SS)}}{${n}} = ${k(R.r(varr,4))} \\\\ \\sigma &= \\sqrt{${k(R.r(varr,4))}} \\approx ${f(sd,4)} \\end{aligned}$$`
    };
  }},

/* 17 ─ precision and recall */
{ id:"w00-proportions", title:"Precision and recall",
  desc:"Precision = TP ÷ everything flagged. Recall = TP ÷ everything really positive. (Lesson 9)",
  gen(){
    const TP=int(3,20), F=TP+int(0,10), P=TP+int(0,15); const pr=R.r(TP/F,4), rc=R.r(TP/P,4);
    return {
      q:`<p>A detector flags <b>${F}</b> items. <b>${TP}</b> of them really are positive. There are <b>${P}</b> positive items in total. Find the precision and recall.</p>`,
      fields:[{label:"precision",answer:pr,tol:0.005},{label:"recall",answer:rc,tol:0.005}],
      sol:`$$\\begin{aligned} \\text{precision} &= \\tfrac{${TP}}{${F}} \\approx ${f(pr,3)} \\\\[6pt] \\text{recall} &= \\tfrac{${TP}}{${P}} \\approx ${f(rc,3)} \\end{aligned}$$<p>Same top (the ${TP} true positives), different “out of”.</p>`
    };
  }},

/* 18 ─ Gini impurity */
{ id:"w00-gini", title:"Gini impurity",
  desc:"\\(\\text{Gini} = 1 - \\sum p^2\\). Give 3 decimal places. (Lesson 9)",
  gen(){
    const n=pick([2,3]); let c; do{ c=[...Array(n)].map(()=>int(0,9)); }while(c.reduce((a,b)=>a+b,0)===0);
    const N=c.reduce((a,b)=>a+b,0), p=c.map(v=>v/N), s2=p.reduce((s,v)=>s+v*v,0), G=1-s2;
    return {
      q:`<p>A node holds ${c.map((v,i)=>`${v} of class ${"ABC"[i]}`).join(", ")}. What is its Gini impurity?</p>`,
      fields:[{label:"Gini",answer:R.r(G,4),tol:0.005}],
      sol:`$$\\begin{aligned} p &= ${p.map(v=>f(v,4)).join(",\\ ")} \\\\ \\textstyle\\sum p^2 &\\approx ${joinT(p.map(v=>f(v*v,4)))} \\\\ &\\approx ${f(s2,4)} \\\\ \\text{Gini} &\\approx 1 - ${f(s2,4)} \\approx ${f(G,3)} \\end{aligned}$$<p>${G<1e-9?"A pure node: Gini is 0.":"Proportions are out of "+N+"."}</p>`
    };
  }},
];
})();
