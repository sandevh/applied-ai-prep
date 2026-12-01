/* Week 8 practice: every question is generated fresh, with a worked solution */
(function(){
const R=window.DrillR; const {int,pick,dec,f,k}=R;
const nz=(a,b,dp=1)=>{ let v; do{ v=dec(a,b,dp); }while(v===0); return v; };
const sub=["₁","₂","₃","₄"];

window.DRILLS_W08=[

/* 1 ─ perceptron forward pass, with threshold traps */
{ id:"w08-perceptron", title:"Perceptron output",
  desc:"Weighted sum, bias, then the activation rule. Read the rule carefully: the threshold and &gt; vs ≥ change.",
  gen(){
    const n=pick([2,3]); const x=[...Array(n)].map(()=>int(0,5)); const w=[...Array(n)].map(()=>nz(-2,2)); const b=dec(-2,2);
    const z=R.r(x.reduce((s,xi,i)=>s+xi*w[i],0)+b,4);
    const kind=pick(["gt0","gt0","gt0","ge","ge","gt","eq-ge","eq-gt"]); // about 1 in 4 lands exactly on the threshold
    let op=">", th=0;
    if(kind==="ge"){ op="≥"; th=int(-1,4); } else if(kind==="gt"){ th=int(-1,4); }
    else if(kind==="eq-ge"){ op="≥"; th=z; } else if(kind==="eq-gt"){ th=z; }
    const y=op===">"?(z>th+1e-9?1:0):(z>=th-1e-9?1:0);
    const tl=x.map((xi,i)=>`${k(w[i],2,true)}\\times ${xi}`); const terms=tl.length>2?tl.slice(0,2).join(" + ")+" \\\\ &\\quad + "+tl.slice(2).join(" + "):tl.join(" + ");
    return {
      q:`<p>Inputs \\(x = (${x.join(", ")})\\), weights \\(w = (${w.map(v=>k(v)).join(", ")})\\), bias \\(b = ${k(b)}\\).</p><p>Activation: <b>y = 1 if z ${op} ${f(th)}</b>, otherwise 0. Find z and y.</p>`,
      fields:[{label:"z",answer:z},{label:"y",answer:y,tol:0}],
      sol:`$$\\begin{aligned} z &= ${terms} + ${k(b,4,true)} \\\\ &= ${k(z)} \\end{aligned}$$<p>Is ${f(z)} ${op} ${f(th)}? ${y?"Yes":"No"}, so <b>y = ${y}</b>.${Math.abs(z-th)<1e-9?" Watch out: z equals the threshold exactly, so &gt; and ≥ give different answers.":""}</p>`
    };
  }},

/* 2 ─ one step of the perceptron learning rule */
{ id:"w08-learnrule", title:"Perceptron learning rule",
  desc:"Forward pass, then \\(w_i \\leftarrow w_i + \\eta(t-\\hat{y})x_i\\) and \\(b \\leftarrow b + \\eta(t-\\hat{y})\\). Rule: ŷ = 1 if z &gt; 0. Sometimes the prediction is already right.",
  gen(){
    const n=pick([2,3]); const x=[...Array(n)].map(()=>int(0,3)); if(x.every(v=>v===0)) x[0]=1;
    const w=[...Array(n)].map(()=>dec(-1.5,1.5)); const b=dec(-1,1); const eta=pick([0.1,0.2,0.25,0.5]);
    const z=R.r(x.reduce((s,xi,i)=>s+xi*w[i],0)+b,4); const yh=z>1e-9?1:0;
    const t=Math.random()<0.8?1-yh:yh; const e=t-yh;
    const nw=w.map((wi,i)=>R.r(wi+eta*e*x[i],4)); const nb=R.r(b+eta*e,4);
    const lines=w.map((wi,i)=>`w${sub[i]} &\\leftarrow ${k(wi)} + ${eta}\\times ${k(e,0,true)}\\times ${x[i]} = ${k(nw[i])}`).join(" \\\\ ");
    return {
      q:`<p>\\(x = (${x.join(", ")})\\), \\(w = (${w.map(v=>k(v)).join(", ")})\\), \\(b = ${k(b)}\\), learning rate \\(\\eta = ${eta}\\), target \\(t = ${t}\\).</p><p>Find ŷ, then the updated weights and bias after one step.</p>`,
      fields:[{label:"ŷ",answer:yh,tol:0},...nw.map((v,i)=>({label:"new w"+sub[i],answer:v})),{label:"new b",answer:nb}],
      sol:`$$\\begin{aligned} z &= ${x.map((xi,i)=>`${k(w[i],2,true)}(${xi})`).join(" + ")} + ${k(b,4,true)} \\\\ &= ${k(z)} \\;\\Rightarrow\\; \\hat{y} = ${yh} \\end{aligned}$$<p>Error \\(t - \\hat{y} = ${t} - ${yh} = ${e}\\).${e===0?" <b>The prediction is already right, so nothing changes.</b>":""}</p>$$\\begin{aligned} ${lines} \\\\ b &\\leftarrow ${k(b)} + ${eta}\\times ${k(e,0,true)} = ${k(nb)} \\end{aligned}$$`
    };
  }},

/* 3 ─ counting parameters */
{ id:"w08-params", title:"Counting parameters",
  desc:"For each dense layer: inputs × units weights + units biases. Add up the layers. The input layer has none.",
  gen(){
    const L=pick([3,3,4]); const sizes=[int(2,12)]; for(let i=1;i<L-1;i++) sizes.push(int(2,10)); sizes.push(pick([1,2,3,4,10]));
    let tot=0; const rows=[];
    for(let i=1;i<sizes.length;i++){ const p=sizes[i-1]*sizes[i]+sizes[i]; tot+=p; rows.push(`${sizes[i-1]}\\to${sizes[i]}: &\\quad ${sizes[i-1]}\\times${sizes[i]} + ${sizes[i]} = ${p}`); }
    return {
      q:`<p>A fully connected network has layer sizes <b>${sizes.join(" → ")}</b> (input → … → output). How many trainable parameters does it have in total?</p>`,
      fields:[{label:"parameters",answer:tot,tol:0}],
      sol:`$$\\begin{aligned} ${rows.join(" \\\\ ")} \\\\ \\text{total} &= ${tot} \\end{aligned}$$`
    };
  }},

/* 4 ─ sigmoid */
{ id:"w08-sigmoid", title:"Sigmoid",
  desc:"\\(\\sigma(z) = 1/(1+e^{-z})\\). Give 3 decimal places.",
  gen(){
    const z=nz(-3,3); const ez=Math.exp(-z); const s=1/(1+ez);
    return {
      q:`<p>Find \\(\\sigma(${k(z)})\\).</p>`,
      fields:[{label:"σ(z)",answer:R.r(s,4),tol:0.002}],
      sol:`$$\\begin{aligned} e^{${k(-z)}} &= ${f(ez,4)} \\\\[4pt] \\sigma(${k(z)}) &= \\frac{1}{1+${f(ez,4)}} = \\frac{1}{${f(1+ez,4)}} \\approx ${f(s,3)} \\end{aligned}$$<p>${z>0?"Positive z gives more than 0.5.":"Negative z gives less than 0.5."}</p>`
    };
  }},

/* 5 ─ softmax */
{ id:"w08-softmax", title:"Softmax",
  desc:"Exponentiate each score, add them up, divide. Give 3 decimal places.",
  gen(){
    const names=pick([["cat","dog","bird"],["setosa","versicolor","virginica"],["A","B","C"]]);
    const z=[dec(-1,3),dec(-1,3),dec(-1,3)]; const e=z.map(Math.exp); const S=e.reduce((a,b)=>a+b,0); const p=e.map(v=>v/S);
    const j=int(0,2);
    return {
      q:`<p>The output layer gives scores (logits) ${names.map((n,i)=>`${n} = ${f(z[i])}`).join(", ")}. Using softmax, what probability does the network give to <b>${names[j]}</b>?</p>`,
      fields:[{label:`P(${names[j]})`,answer:R.r(p[j],4),tol:0.003}],
      sol:`$$\\begin{aligned} ${z.map((zi,i)=>`e^{${k(zi)}} &= ${f(e[i],3)}`).join(" \\\\ ")} \\\\ \\text{sum} &= ${f(S,3)} \\\\ P(\\text{${names[j]}}) &= ${f(e[j],3)} / ${f(S,3)} \\approx ${f(p[j],3)} \\end{aligned}$$`
    };
  }},

/* 6 ─ cross-entropy */
{ id:"w08-xent", title:"Cross-entropy loss",
  desc:"\\(L = -\\ln(p_{\\text{correct}})\\). Give 2 decimal places.",
  gen(){
    const p=pick([dec(0.05,0.99,2),dec(0.5,0.99,2)]); const L=-Math.log(p);
    return {
      q:`<p>The true class is “dog”. The network gives dog a probability of <b>${p}</b>. What is the cross-entropy loss?</p>`,
      fields:[{label:"L",answer:R.r(L,4),tol:0.01}],
      sol:`$$L = -\\ln(${p}) \\approx ${f(L,2)}$$<p>${p>=0.8?"High probability on the right class gives a small loss.":p<=0.3?"Low probability on the right class gives a big loss.":"In between."}</p>`
    };
  }},

/* 7 ─ one backprop step on the two-weight network */
{ id:"w08-backprop", title:"Backpropagation: one training step",
  desc:"Network: \\(z = w_1x\\), \\(h = \\text{ReLU}(z)\\), \\(\\hat{y} = w_2h\\), loss \\(L = (\\hat{y}-t)^2\\). Forward pass, gradients by the chain rule, then gradient descent.",
  gen(){
    const x=pick([1,2,3]); const w1=Math.random()<0.15?pick([-0.5,-0.3]):pick([0.2,0.4,0.5,0.6,0.8,1]); const w2=pick([0.5,1,1.5,2]); const t=int(2,6); const eta=pick([0.01,0.02,0.05]);
    const z=w1*x, h=Math.max(0,z), yh=w2*h, L=(yh-t)**2, dy=2*(yh-t), dw2=dy*h, dh=dy*w2, rel=z>0?1:0, dw1=dh*rel*x, nw1=w1-eta*dw1;
    const r=v=>R.r(v,4);
    return {
      q:`<p>\\(x = ${x}\\), \\(w_1 = ${k(w1)}\\), \\(w_2 = ${k(w2)}\\), target \\(t = ${t}\\), learning rate \\(\\eta = ${eta}\\).</p><p>Find ŷ, the loss, both gradients, and the new \\(w_1\\).</p>`,
      fields:[{label:"ŷ",answer:r(yh)},{label:"L",answer:r(L)},{label:"∂L/∂w₂",answer:r(dw2)},{label:"∂L/∂w₁",answer:r(dw1)},{label:"new w₁",answer:r(nw1),tol:0.002}],
      sol:`<p><b>Forward</b></p>$$\\begin{aligned} z &= ${k(w1)}\\times${x} = ${k(z)} \\\\ h &= \\text{ReLU}(${k(z)}) = ${k(h)} \\\\ \\hat{y} &= ${k(w2)}\\times${k(h)} = ${k(yh)} \\\\ L &= (${k(yh)} - ${t})^2 = ${k(L)} \\end{aligned}$$<p><b>Backward</b> (multiply along the chain)</p>$$\\begin{aligned} \\tfrac{\\partial L}{\\partial \\hat{y}} &= 2(${k(yh)} - ${t}) = ${k(dy)} \\\\ \\tfrac{\\partial L}{\\partial w_2} &= ${k(dy,4,true)}\\times h = ${k(dy,4,true)}\\times ${k(h)} = ${k(dw2)} \\\\ \\tfrac{\\partial L}{\\partial h} &= ${k(dy,4,true)}\\times w_2 = ${k(dh)} \\\\ \\tfrac{\\partial L}{\\partial w_1} &= ${k(dh,4,true)}\\times \\underbrace{${rel}}_{\\text{ReLU}'} \\times \\underbrace{${x}}_{x} = ${k(dw1)} \\end{aligned}$$<p><b>Update</b></p>$$w_1 \\leftarrow ${k(w1)} - ${eta}\\times ${k(dw1,4,true)} = ${k(nw1)}$$${rel?"":"<p>z was negative, so the ReLU's slope is 0 and <b>no gradient reaches w₁</b>. This is a dead ReLU: w₁ doesn't change.</p>"}`
    };
  }},

/* 8 ─ accuracy / precision / recall */
{ id:"w08-metrics", title:"Is the accuracy honest?",
  desc:"From a confusion matrix: accuracy = (TP+TN)/total, recall = TP/(TP+FN), precision = TP/(TP+FP). Give decimals.",
  gen(){
    const TP=int(2,20), FN=int(0,10), FP=int(0,10), TN=int(30,120); const N=TP+FN+FP+TN;
    const acc=(TP+TN)/N, rec=TP/(TP+FN), pre=TP/(TP+FP);
    return {
      q:`<div class="tbl-wrap"><table class="mono center" style="max-width:420px"><tr><th></th><th>predicted positive</th><th>predicted negative</th></tr><tr><th>actually positive</th><td>${TP}</td><td>${FN}</td></tr><tr><th>actually negative</th><td>${FP}</td><td>${TN}</td></tr></table></div><p>Find the accuracy, recall and precision.</p>`,
      fields:[{label:"accuracy",answer:R.r(acc,4),tol:0.005},{label:"recall",answer:R.r(rec,4),tol:0.005},{label:"precision",answer:R.r(pre,4),tol:0.005}],
      sol:`$$\\begin{aligned} \\text{accuracy} &= \\frac{${TP}+${TN}}{${N}} \\approx ${f(acc,3)} \\\\[4pt] \\text{recall} &= \\frac{${TP}}{${TP}+${FN}} \\approx ${f(rec,3)} \\\\[4pt] \\text{precision} &= \\frac{${TP}}{${TP}+${FP}} \\approx ${f(pre,3)} \\end{aligned}$$`
    };
  }},
];
})();
