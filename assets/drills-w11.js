/* Week 11 practice: every question is generated fresh, with a worked solution */
(function(){
const R=window.DrillR; const {int,pick,dec,f,k}=R;
const ACT=["Up","Down","Left","Right"];
const maxOf=a=>a.reduce((m,x)=>x>m?x:m,-Infinity);

window.DRILLS_W11=[

/* 1 ─ discounted return */
{ id:"w11-return", title:"Discounted return",
  desc:"\\(G = r_1 + \\gamma r_2 + \\gamma^2 r_3 + \\dots\\) The first reward is not discounted; each later one gets one more γ.",
  gen(){
    const n=int(3,5); let r; do{ r=[...Array(n)].map(()=>pick([0,0,1,1,2,-1,5,10])); }while(r.every(x=>x===0));
    const g=pick([0.5,0.8,0.9,0.9,0.95]);
    const m=r.map((_,i)=>R.r(g**i,6)); const parts=r.map((x,i)=>R.r(m[i]*x,6)); const G=R.r(parts.reduce((a,b)=>a+b,0),4);
    const mult=m.map((x,i)=>`\\gamma^{${i}} = ${k(x,6)}`).join(",\\ \\ ");
    const t1=r.map((x,i)=>`${k(m[i],6)}\\times${k(x,4,true)}`);
    const pp=parts.map(x=>k(x,4,true)); const pr=[]; for(let i=0;i<pp.length;i+=3) pr.push(pp.slice(i,i+3).join(" + ")); const prow=pr.join(" \\\\ &\\quad + "); const rows=[]; for(let i=0;i<t1.length;i+=2) rows.push(t1.slice(i,i+2).join(" + "));
    return {
      q:`<p>An agent receives the rewards <b>${r.map(x=>f(x)).join(", ")}</b> (in that order). The discount factor is γ = ${g}.</p><p>Find the return G.</p>`,
      fields:[{label:"G",answer:G}],
      sol:`<p>Multipliers: \\(${mult}\\).</p>$$\\begin{aligned} G &= ${rows.join(" \\\\ &\\quad + ")} \\\\ &= ${prow} \\\\ &= ${k(G)} \\end{aligned}$$`
    };
  }},

/* 2 ─ one Q-learning update */
{ id:"w11-qupdate", title:"One Q-learning update",
  desc:"Target = r + γ·max Q(s′, ·). Surprise = target − Q(s, a). New Q = Q(s, a) + α·surprise.",
  gen(){
    const q=dec(-2,6,1); const r=pick([-1,-1,0,0,1,2,5]); const na=int(2,4); const nx=[...Array(na)].map(()=>dec(-2,10,1));
    const a=pick([0.1,0.2,0.5,0.5]); const g=pick([0.8,0.9,0.9]);
    const mx=maxOf(nx); const tgt=R.r(r+g*mx,4); const sur=R.r(tgt-q,4); const nq=R.r(q+a*sur,4);
    return {
      q:`<p>Current Q(s, a) = ${f(q)}. The agent takes a, receives r = ${f(r)}, and lands in s′, whose Q-values are <b>${nx.map((v,i)=>`${ACT[i]} ${f(v)}`).join(", ")}</b>. α = ${a}, γ = ${g}. s′ is not terminal.</p><p>Find the target and the new Q(s, a).</p>`,
      fields:[{label:"target",answer:tgt},{label:"new Q(s, a)",answer:nq}],
      sol:`$$\\begin{aligned} \\max_{a'} Q(s',a') &= \\max(${nx.map(v=>k(v)).join(", ")}) \\\\ &= ${k(mx)} \\\\ \\text{target} &= ${k(r)} + ${g}\\times${k(mx,4,true)} \\\\ &= ${k(tgt)} \\\\ \\text{surprise} &= ${k(tgt)} - ${k(q,4,true)} = ${k(sur)} \\\\ Q(s,a) &\\leftarrow ${k(q)} + ${a}\\times${k(sur,4,true)} \\\\ &= ${k(nq)} \\end{aligned}$$`
    };
  }},

/* 3 ─ terminal update */
{ id:"w11-terminal", title:"Update into a terminal state",
  desc:"If the move ends the episode, there is no future: target = r. Don't add γ × anything.",
  gen(){
    const q=dec(0,9,1); const r=pick([10,10,-10,5,1,-5]); const a=pick([0.1,0.2,0.25,0.5]); const g=pick([0.8,0.9]);
    const nq=R.r(q+a*(r-q),4);
    return {
      q:`<p>Q(B, Right) = ${f(q)}. Moving Right from B ${r>0?"reaches the Goal":"falls into a pit"}: reward r = ${f(r)}, and the <b>episode ends</b>. α = ${a}, γ = ${g}.</p><p>What is the new Q(B, Right)?</p>`,
      fields:[{label:"new Q(B, Right)",answer:nq}],
      sol:`$$\\begin{aligned} \\text{target} &= r = ${k(r)} \\\\ Q(B,\\text{Right}) &\\leftarrow ${k(q)} + ${a}\\times(${k(r)} - ${k(q)}) \\\\ &= ${k(q)} + ${k(R.r(a*(r-q),4),4,true)} \\\\ &= ${k(nq)} \\end{aligned}$$<p>γ = ${g} is a distractor here: a terminal move has no future to discount.</p>`
    };
  }},

/* 4 ─ greedy action from a Q-table row */
{ id:"w11-greedy", title:"Greedy action from a Q-table",
  desc:"The greedy policy takes the largest Q in the row (the argmax). V(s) is that largest value. Action numbers: 1 = Up, 2 = Down, 3 = Left, 4 = Right.",
  gen(){
    const neg=Math.random()<0.35; let row;
    do{ row=[0,1,2,3].map(()=>neg?dec(-5,-0.1,1):dec(-2,8,1)); }while(row.filter(x=>x===maxOf(row)).length>1);
    const mx=maxOf(row); const i=row.indexOf(mx);
    return {
      q:`<div class="tbl-wrap"><table class="mono center" style="max-width:420px"><tr><th>state</th>${ACT.map(x=>`<th>${x}</th>`).join("")}</tr><tr><td>s</td>${row.map(x=>`<td>${f(x)}</td>`).join("")}</tr></table></div><p>Which action does the greedy policy take in s (1 = Up, 2 = Down, 3 = Left, 4 = Right), and what is V(s)?</p>`,
      fields:[{label:"action number",answer:i+1,tol:0},{label:"V(s)",answer:mx}],
      sol:`$$\\begin{aligned} V(s) &= \\max(${row.map(x=>k(x)).join(", ")}) \\\\ &= ${k(mx)} \\end{aligned}$$<p>The largest value is in the <b>${ACT[i]}</b> column, so the greedy action is ${ACT[i]} = <b>${i+1}</b>.${neg?" All the values are negative: the greedy action is the least negative one.":""}</p>`
    };
  }},

/* 5 ─ ε-greedy probabilities */
{ id:"w11-egreedy", title:"ε-greedy probabilities",
  desc:"With probability ε pick uniformly from all n actions (best included); otherwise pick the best. P(best) = (1 − ε) + ε/n; P(each other) = ε/n.",
  gen(){
    const n=pick([2,3,4,4,5]); const e=pick([0.1,0.2,0.2,0.3,0.4,0.5]);
    const po=R.r(e/n,4), pb=R.r(1-e+e/n,4);
    return {
      q:`<p>An ε-greedy agent has <b>${n} actions</b> and ε = ${e}. The random choice is made uniformly from all ${n} actions.</p><p>Find the probability of picking the best-known action, and of picking each of the others.</p>`,
      fields:[{label:"P(best)",answer:pb},{label:"P(each other)",answer:po}],
      sol:`$$\\begin{aligned} P(\\text{best}) &= (1 - ${e}) + ${e}\\times\\tfrac{1}{${n}} \\\\ &= ${k(R.r(1-e,4))} + ${k(po)} \\\\ &= ${k(pb)} \\\\[6pt] P(\\text{each other}) &= ${e}\\times\\tfrac{1}{${n}} = ${k(po)} \\end{aligned}$$<p>Check: ${k(pb)} + ${n-1} × ${k(po)} = ${k(R.r(pb+(n-1)*po,4))}.</p>`
    };
  }},

/* 6 ─ decaying ε */
{ id:"w11-decay", title:"Decaying ε",
  desc:"After every episode ε is multiplied by a fixed factor, so after n episodes ε = ε₀ × factor<sup>n</sup>. Give 3 decimal places.",
  gen(){
    const e0=pick([1,1,0.8,0.5]); const fct=pick([0.9,0.9,0.95,0.8,0.99]); const n=int(3,20);
    const raw=e0*fct**n; const ans=R.r(raw,3);
    return {
      q:`<p>ε starts at ${e0} and is multiplied by ${fct} after every episode.</p><p>What is ε after ${n} episodes (3 decimal places)?</p>`,
      fields:[{label:"ε",answer:ans,tol:0.001}],
      sol:`$$\\begin{aligned} \\varepsilon_{${n}} &= ${e0}\\times${fct}^{${n}} \\\\ &= ${k(raw,5)} \\\\ &\\approx ${k(ans,3)} \\end{aligned}$$`
    };
  }},

/* 7 ─ stochastic transition: expected Q */
{ id:"w11-stochastic", title:"Slippery move: expected value",
  desc:"Q(s, a) = Σ P(s′)·[r + γ·V(s′)]. Work out each landing place, weight it by its probability, add.",
  gen(){
    const three=Math.random()<0.5; const ps=three?pick([[0.8,0.1,0.1],[0.7,0.2,0.1],[0.6,0.3,0.1]]):pick([[0.8,0.2],[0.7,0.3],[0.9,0.1],[0.6,0.4]]);
    const V=ps.map(()=>int(0,12)); const r=pick([0,0,-1,-1,1]); const g=pick([0.8,0.9]);
    const each=V.map(v=>R.r(r+g*v,4)); const w=each.map((x,i)=>R.r(ps[i]*x,4)); const Q=R.r(w.reduce((a,b)=>a+b,0),4);
    const names=["s₁","s₂","s₃"];
    const lines=V.map((v,i)=>`s_${i+1}: &\\ ${k(r)} + ${g}\\times${v} = ${k(each[i])} \\\\ &\\quad ${ps[i]}\\times${k(each[i],4,true)} = ${k(w[i])}`).join(" \\\\[4pt] ");
    return {
      q:`<p>Action a from state s lands in ${ps.map((p,i)=>`${names[i]} (V = ${V[i]}) with probability ${p}`).join(", ")}. Every move gives r = ${r}, and γ = ${g}.</p><p>Find Q(s, a).</p>`,
      fields:[{label:"Q(s, a)",answer:Q}],
      sol:`$$\\begin{aligned} ${lines} \\end{aligned}$$$$\\begin{aligned} Q(s,a) &= ${w.map(x=>k(x,4,true)).join(" + ")} \\\\ &= ${k(Q)} \\end{aligned}$$`
    };
  }},

/* 8 ─ SARSA vs Q-learning */
{ id:"w11-sarsa", title:"SARSA vs Q-learning",
  desc:"Q-learning's target uses max Q(s′, ·). SARSA's uses Q(s′, action actually taken). Everything else is the same.",
  gen(){
    const q=dec(0,5,1); const r=pick([0,0,1,-1]); const up=dec(2,9,1); let dn; do{ dn=dec(-2,4,1); }while(dn>=up);
    const a=pick([0.1,0.5,0.5]); const g=pick([0.8,0.9]); const taken=Math.random()<0.75?"Down":"Up";
    const tq=R.r(r+g*up,4), nq=R.r(q+a*(tq-q),4); const qt=taken==="Up"?up:dn; const ts=R.r(r+g*qt,4), ns=R.r(q+a*(ts-q),4);
    return {
      q:`<p>Q(s, a) = ${f(q)}, r = ${f(r)}, α = ${a}, γ = ${g}. In s′ the Q-values are <b>Up ${f(up)}</b> and <b>Down ${f(dn)}</b>. The agent actually takes <b>${taken}</b> next.</p><p>Find the new Q(s, a) under Q-learning and under SARSA.</p>`,
      fields:[{label:"Q-learning",answer:nq},{label:"SARSA",answer:ns}],
      sol:`<p><b>Q-learning</b> (max):</p>$$\\begin{aligned} \\text{target} &= ${k(r)} + ${g}\\times${k(up)} = ${k(tq)} \\\\ Q &\\leftarrow ${k(q)} + ${a}\\times(${k(tq)} - ${k(q)}) \\\\ &= ${k(nq)} \\end{aligned}$$<p><b>SARSA</b> (action taken: ${taken}):</p>$$\\begin{aligned} \\text{target} &= ${k(r)} + ${g}\\times${k(qt,4,true)} = ${k(ts)} \\\\ Q &\\leftarrow ${k(q)} + ${a}\\times(${k(ts)} - ${k(q)}) \\\\ &= ${k(ns)} \\end{aligned}$$<p>${taken==="Up"?"The agent took the best action, so both give the same answer.":"The agent explored into the worse action, so SARSA's value is lower: it is on-policy and accounts for its own exploring."}</p>`
    };
  }},

/* 9 ─ value iteration */
{ id:"w11-valueiter", title:"Value iteration (two iterations)",
  desc:"S1 → S2 → Goal. Right succeeds with probability p, otherwise you stay. Entering the Goal gives +R and ends the episode; other moves give 0. Each iteration uses the <b>previous</b> values.",
  gen(){
    const p=pick([0.5,0.6,0.7,0.8,0.9]); const Rw=pick([10,10,20,5]); const g=pick([0.8,0.9]); const s=R.r(1-p,4);
    const v2a=R.r(p*Rw,4), v1a=0;
    const v2b=R.r(p*Rw+s*g*v2a,4), v1b=R.r(p*g*v2a+s*g*v1a,4);
    return {
      q:`<p>Right succeeds with probability ${p} (otherwise the agent stays put). Entering the Goal gives +${Rw}. γ = ${g}. All values start at 0.</p><p>Find V(S2) and V(S1) after <b>iteration 2</b>.</p>`,
      fields:[{label:"V(S2)",answer:v2b},{label:"V(S1)",answer:v1b}],
      sol:`<p><b>Iteration 1</b> (old values all 0):</p>$$\\begin{aligned} V(S2) &= ${p}\\times${Rw} + ${s}\\times${g}\\times0 = ${k(v2a)} \\\\ V(S1) &= ${p}\\times${g}\\times0 + ${s}\\times${g}\\times0 = 0 \\end{aligned}$$<p><b>Iteration 2</b> (old values: V(S2) = ${k(v2a)}, V(S1) = 0):</p>$$\\begin{aligned} V(S2) &= ${p}\\times${Rw} + ${s}\\times${g}\\times${k(v2a)} \\\\ &= ${k(v2b)} \\\\ V(S1) &= ${p}\\times${g}\\times${k(v2a)} + ${s}\\times${g}\\times0 \\\\ &= ${k(v1b)} \\end{aligned}$$`
    };
  }},

/* 10 ─ reward of c forever vs a goal */
{ id:"w11-forever", title:"Stay forever or go?",
  desc:"A reward of c every step forever is worth c / (1 − γ). Compare it with the discounted goal reward.",
  gen(){
    const c=pick([1,1,2]); const steps=pick([2,3]); const Rw=pick([10,20,15]); const g=pick([0.5,0.8,0.9,0.95]);
    const stay=R.r(c/(1-g),4); const go=R.r(g**(steps-1)*Rw,4);
    return {
      q:`<p>From S1 an agent can <b>stay</b> (reward +${c} every step, forever) or <b>go</b>: ${steps} steps to the Goal, getting 0 on each step except +${Rw} on arrival, after which the episode ends. γ = ${g}.</p><p>Find the return of each option. (If they're equal, either is fine.)</p>`,
      fields:[{label:"stay",answer:stay},{label:"go",answer:go}],
      sol:`$$\\begin{aligned} G_{\\text{stay}} &= \\frac{${c}}{1-${g}} = ${k(stay)} \\\\[6pt] G_{\\text{go}} &= ${g}^{${steps-1}}\\times${Rw} = ${k(go)} \\end{aligned}$$<p>${stay>go?"Staying is worth more, so a reward-maximising agent loiters forever: reward hacking.":stay<go?"Going is worth more, so the agent heads for the Goal.":"They're equal."}</p>`
    };
  }},

/* 11 ─ Q-table size */
{ id:"w11-tablesize", title:"Q-table size",
  desc:"One entry per (state, action) pair: states × actions.",
  gen(){
    const grid=Math.random()<0.5; const w=int(3,10), hh=int(2,10), n=int(5,40); const a=pick([2,3,4,4,8]);
    const S=grid?w*hh:n; const ans=S*a;
    return {
      q:`<p>${grid?`A ${w} × ${hh} grid world (one state per square)`:`A world with ${n} states`}, with <b>${a} actions</b> in every state. How many entries does the Q-table have?</p>`,
      fields:[{label:"entries",answer:ans,tol:0}],
      sol:`$$\\begin{aligned} ${grid?`\\text{states} &= ${w}\\times${hh} = ${S} \\\\ `:""}\\text{entries} &= ${S}\\times${a} \\\\ &= ${ans} \\end{aligned}$$`
    };
  }},

];
})();
