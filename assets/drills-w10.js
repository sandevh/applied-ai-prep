/* Week 10 practice: every question is generated fresh, with a worked solution */
(function(){
const R=window.DrillR; const {int,pick,dec,f,k}=R;
const nz=(a,b,dp=1)=>{ let v; do{ v=dec(a,b,dp); }while(v===0); return v; };
const dot=(a,b)=>R.r(a.reduce((s,ai,i)=>s+ai*b[i],0),4);
const vec=v=>`(${v.map(x=>k(x)).join(",\\ ")})`;
const terms=(a,b,per=2)=>{ const t=a.map((ai,i)=>`${k(ai,4,true)}\\times${k(b[i],4,true)}`); const out=[]; for(let i=0;i<t.length;i+=per) out.push(t.slice(i,i+per).join(" + ")); return out.join(" \\\\ &\\quad + "); };
const prods=(a,b)=>a.map((ai,i)=>k(R.r(ai*b[i],4),4,true)).join(" + ");

window.DRILLS_W10=[

/* 1 ─ dot product */
{ id:"w10-dot", title:"Dot product of two embeddings",
  desc:"Multiply matching entries, then add. Large and positive = similar; negative = pointing apart.",
  gen(){
    const n=pick([2,2,3]); const a=[...Array(n)].map(()=>nz(-1,1)); const b=[...Array(n)].map(()=>nz(-1,1));
    const d=dot(a,b);
    const nm=pick([["network","model"],["cat","kitten"],["car","truck"],["king","queen"],["river","bank"]]);
    return {
      q:`<p>Embeddings: ${nm[0]} \\(= ${vec(a)}\\), ${nm[1]} \\(= ${vec(b)}\\).</p><p>Find ${nm[0]} · ${nm[1]}.</p>`,
      fields:[{label:"dot product",answer:d}],
      sol:`$$\\begin{aligned} \\text{${nm[0]}}\\cdot\\text{${nm[1]}} &= ${terms(a,b,1)} \\\\ &= ${prods(a,b)} \\\\ &= ${k(d)} \\end{aligned}$$<p>${d>0.3?"Clearly positive: the two vectors point roughly the same way, so the model treats these as similar.":d<-0.3?"Negative: the vectors point roughly opposite ways.":"Close to zero: the vectors are roughly unrelated."}</p>`
    };
  }},

/* 2 ─ which pair is most similar */
{ id:"w10-similar", title:"Which word is closer?",
  desc:"Compute both dot products, then the bigger one wins. Enter 1 or 2 for the more similar word.",
  gen(){
    let t,c1,c2,d1,d2;
    do{ t=[dec(0.1,0.9),dec(0.1,0.9)]; c1=[dec(-0.9,0.9),dec(-0.9,0.9)]; c2=[dec(-0.9,0.9),dec(-0.9,0.9)]; d1=dot(t,c1); d2=dot(t,c2); }while(Math.abs(d1-d2)<0.06);
    const w=pick([["cat","kitten","truck"],["model","algorithm","banana"],["doctor","nurse","guitar"],["Paris","London","pizza"]]);
    const best=d1>d2?1:2;
    return {
      q:`<p>Embeddings: ${w[0]} \\(= ${vec(t)}\\), word 1 “${w[1]}” \\(= ${vec(c1)}\\), word 2 “${w[2]}” \\(= ${vec(c2)}\\).</p><p>Compute ${w[0]} · word 1 and ${w[0]} · word 2. Which word is more similar to “${w[0]}”? (Enter 1 or 2.)</p>`,
      fields:[{label:`${w[0]} · word 1`,answer:d1},{label:`${w[0]} · word 2`,answer:d2},{label:"more similar word",answer:best,tol:0}],
      sol:`$$\\begin{aligned} \\text{${w[0]}}\\cdot\\text{word 1} &= ${terms(t,c1,1)} \\\\ &= ${k(d1)} \\\\[6pt] \\text{${w[0]}}\\cdot\\text{word 2} &= ${terms(t,c2,1)} \\\\ &= ${k(d2)} \\end{aligned}$$<p>${f(Math.max(d1,d2))} is bigger, so <b>word ${best}</b> is more similar. (These are made-up numbers, so the “meaning” may not match the names: trust the arithmetic.)</p>`
    };
  }},

/* 3 ─ attention: scores then softmax weights */
{ id:"w10-attn", title:"Attention scores and weights",
  desc:"Score the last word against every word (itself included) with the dot product, then softmax: e<sup>score</sup> ÷ total. Give weights to 2 decimal places.",
  gen(){
    const ws=pick([["machine","learning","model"],["the","river","bank"],["a","fashion","model"],["deep","neural","network"]]);
    const v=ws.map(()=>[dec(0.1,0.9),dec(0.1,0.9)]); const q=v[2];
    const s=v.map(x=>dot(q,x)); const e=s.map(Math.exp); const tot=e.reduce((a,b)=>a+b,0);
    const w=e.map(x=>R.r(x/tot,2));
    const lines=v.map((x,i)=>`\\text{${ws[i]}}: &\\ ${terms(q,x)} = ${k(s[i])}`).join(" \\\\ ");
    const elines=s.map((x,i)=>`e^{${k(x)}} &= ${k(e[i],3)}`).join(" \\\\ ");
    const wlines=e.map((x,i)=>`w_{\\text{${ws[i]}}} &= \\frac{${k(x,3)}}{${k(tot,3)}} = ${k(w[i],2)}`).join(" \\\\[6pt] ");
    return {
      q:`<p>Vectors: ${ws.map((x,i)=>`${x} \\(= ${vec(v[i])}\\)`).join(", ")}.</p><p>Self-attention for “${ws[2]}”: find its score against each word, then the softmax weights.</p>`,
      fields:[...ws.map((x,i)=>({label:`score(${x})`,answer:s[i]})),...ws.map((x,i)=>({label:`w(${x})`,answer:w[i]}))],
      sol:`<p><b>Compare</b> (dot product with ${ws[2]} = \\(${vec(q)}\\)):</p>$$\\begin{aligned} ${lines} \\end{aligned}$$<p><b>Weight</b> (softmax): raise e to each score, add them up, divide.</p>$$\\begin{aligned} ${elines} \\\\ \\text{total} &= ${k(tot,3)} \\end{aligned}$$$$\\begin{aligned} ${wlines} \\end{aligned}$$<p>The weights add to 1 (give or take rounding). The biggest score gets the biggest share.</p>`
    };
  }},

/* 4 ─ attention: mixing step */
{ id:"w10-mix", title:"Attention: mix the vectors",
  desc:"New vector = sum of (weight × vector). Do one entry at a time.",
  gen(){
    const a=int(15,45), b=int(15,85-a); const w=[a/100,b/100,R.r(1-a/100-b/100,2)];
    const v=[0,1,2].map(()=>[dec(0.1,0.9),dec(0.1,0.9)]);
    const x=R.r(w.reduce((s,wi,i)=>s+wi*v[i][0],0),4), y=R.r(w.reduce((s,wi,i)=>s+wi*v[i][1],0),4);
    const row=j=>`${w.map((wi,i)=>`${k(wi)}\\times${k(v[i][j])}`).slice(0,2).join(" + ")} \\\\ &\\quad + ${k(w[2])}\\times${k(v[2][j])}`;
    const pr=j=>w.map((wi,i)=>k(R.r(wi*v[i][j],4))).join(" + ");
    return {
      q:`<p>Attention weights: word A ${k(w[0])}, word B ${k(w[1])}, word C ${k(w[2])}.</p><p>Vectors: A \\(= ${vec(v[0])}\\), B \\(= ${vec(v[1])}\\), C \\(= ${vec(v[2])}\\).</p><p>Find the new, context-aware vector (both entries).</p>`,
      fields:[{label:"1st entry",answer:x},{label:"2nd entry",answer:y}],
      sol:`$$\\begin{aligned} \\text{1st} &= ${row(0)} \\\\ &= ${pr(0)} \\\\ &= ${k(x)} \\end{aligned}$$$$\\begin{aligned} \\text{2nd} &= ${row(1)} \\\\ &= ${pr(1)} \\\\ &= ${k(y)} \\end{aligned}$$<p>New vector \\(= (${k(x)},\\ ${k(y)})\\): a blend leaning towards the word with the biggest weight.</p>`
    };
  }},

/* 5 ─ sampling: missing probability and expected count */
{ id:"w10-sample", title:"Sampling: probabilities and expected counts",
  desc:"Probabilities add to 1. Expected count = probability × number of generations.",
  gen(){
    const p1=pick([40,45,50,55,60]), p2=pick([15,20,25,30]), p3=pick([5,10,15]); const p4=100-p1-p2-p3;
    const words=pick([["machine","model","artificial","other"],["sunny","cloudy","rainy","other"],["cat","dog","bird","other"]]);
    const N=pick([100,200,400,500,1000]); const j=int(0,2); const P=[p1,p2,p3][j];
    const cnt=R.r(P/100*N,4);
    return {
      q:`<p>After some prompt, an LLM's next-token probabilities are: “${words[0]}” ${p1}%, “${words[1]}” ${p2}%, “${words[2]}” ${p3}%, and everything else (“${words[3]}”) the rest.</p><p>(a) What is P(${words[3]}) as a decimal? (b) The model generates ${N} times. About how many times is “${words[j]}” the next token?</p>`,
      fields:[{label:`P(${words[3]})`,answer:R.r(p4/100,4)},{label:`count of “${words[j]}”`,answer:cnt,tol:0}],
      sol:`$$\\begin{aligned} P(\\text{${words[3]}}) &= 1 - ${p1/100} - ${p2/100} - ${p3/100} \\\\ &= ${k(p4/100)} \\end{aligned}$$$$\\begin{aligned} \\text{count} &= ${P/100}\\times${N} \\\\ &= ${k(cnt)} \\end{aligned}$$<p>“About”, because each run is random: the real count wobbles around ${f(cnt)}.</p>`
    };
  }},

/* 6 ─ position vectors */
{ id:"w10-position", title:"Adding a position vector",
  desc:"Input to the transformer = token embedding + position vector, added entry by entry.",
  gen(){
    const e=[0,1,2].map(()=>dec(-0.9,0.9)); const p=[0,1,2].map(()=>dec(0,0.4)); const pos=int(1,9);
    const s=e.map((x,i)=>R.r(x+p[i],4)); const word=pick(["dog","man","bites","cat","sat"]);
    return {
      q:`<p>The embedding of “${word}” is \\(${vec(e)}\\). The position-${pos} vector is \\(${vec(p)}\\).</p><p>What is the input to the first transformer block for “${word}” at position ${pos}?</p>`,
      fields:s.map((v,i)=>({label:["1st","2nd","3rd"][i],answer:v})),
      sol:`$$\\begin{aligned} \\text{1st} &= ${k(e[0])} + ${k(p[0])} = ${k(s[0])} \\\\ \\text{2nd} &= ${k(e[1])} + ${k(p[1])} = ${k(s[1])} \\\\ \\text{3rd} &= ${k(e[2])} + ${k(p[2])} = ${k(s[2])} \\end{aligned}$$<p>Answer \\(${vec(s)}\\). <b>Add</b>, don't multiply: the same token at a different position becomes a slightly different input.</p>`
    };
  }},

];
})();
