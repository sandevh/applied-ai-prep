/* Week 5 practice: random propositional formulas, every answer worked out by brute force, with step-per-line solutions.
   Each gen() also returns `meta` (ignored by the drill engine) so the answers can be re-checked independently. */
(function(){
const R=window.DrillR; const {int,pick}=R;

/* ---------- formulas ---------- */
const V=n=>({t:"var",n}), N=a=>({t:"not",a}), B=(t,a,b)=>({t,a,b});
const isBin=e=>e.t!=="var"&&e.t!=="not";
const TEX={and:"\\land",or:"\\lor",imp:"\\Rightarrow",iff:"\\Leftrightarrow"};
function tex(e){
  if(e.t==="var") return e.n;
  if(e.t==="not") return "\\lnot "+(isBin(e.a)?"("+tex(e.a)+")":tex(e.a));
  const w=c=> isBin(c) && !(c.t===e.t && (e.t==="and"||e.t==="or")) ? "("+tex(c)+")" : tex(c);
  return w(e.a)+" "+TEX[e.t]+" "+w(e.b);
}
const M=s=>`\\(${s}\\)`;
function vars(e,s=new Set()){ if(e.t==="var") s.add(e.n); else { vars(e.a,s); if(e.b) vars(e.b,s); } return s; }
function ev(e,m){ switch(e.t){ case "var": return m[e.n]; case "not": return !ev(e.a,m); case "and": return ev(e.a,m)&&ev(e.b,m);
  case "or": return ev(e.a,m)||ev(e.b,m); case "imp": return !ev(e.a,m)||ev(e.b,m); case "iff": return ev(e.a,m)===ev(e.b,m); } }
function subs(e,out=[],seen=new Set()){ if(e.t==="var") return out; subs(e.a,out,seen); if(e.b) subs(e.b,out,seen); const k=tex(e); if(!seen.has(k)){ seen.add(k); out.push(e); } return out; }
const TF=b=>b?"\\mathrm{T}":"\\mathrm{F}", tf=b=>b?"T":"F";
function rows(vs){ const out=[]; const n=vs.length; for(let i=0;i<2**n;i++){ const m={}; vs.forEach((v,j)=>m[v]=!!((i>>(n-1-j))&1)); out.push(m); } return out; }
function rnd(vs,ops,ok=["and","or","imp","imp","iff","or","and"]){
  if(ops===0){ const v=V(pick(vs)); return Math.random()<0.3?N(v):v; }
  const l=int(0,ops-1); let e=B(pick(ok),rnd(vs,l,ok),rnd(vs,ops-1-l,ok));
  if(Math.random()<0.12) e=N(e);
  return e;
}
function rndAll(vs,ops,ok){ let e; do{ e=rnd(vs,ops,ok); }while(vars(e).size<vs.length); return e; }
function ttable(cols,vs,mark){ // cols: array of exprs; mark(row model) -> bool to bold the row
  const head=vs.map(v=>`<th>${v}</th>`).join("")+cols.map(c=>`<th>${M(tex(c))}</th>`).join("");
  const body=rows(vs).map(m=>{ const b=mark&&mark(m); const td=x=>`<td>${b?"<b>"+x+"</b>":x}</td>`;
    return "<tr>"+vs.map(v=>td(tf(m[v]))).join("")+cols.map(c=>td(tf(ev(c,m)))).join("")+"</tr>"; }).join("");
  return `<div class="tbl-wrap"><table class="mono center">${"<tr>"+head+"</tr>"+body}</table></div>`;
}
function stepLines(e,m){ // one line per sub-formula, inside out
  return subs(e).map(s=> s.t==="not"
    ? `${tex(s)} &= \\lnot ${TF(ev(s.a,m))} = ${TF(ev(s,m))}`
    : `${tex(s)} &= ${TF(ev(s.a,m))} ${TEX[s.t]} ${TF(ev(s.b,m))} = ${TF(ev(s,m))}`).join(" \\\\ ");
}
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=int(0,i); [a[i],a[j]]=[a[j],a[i]]; } return a; };

/* ---------- CNF, same four steps as the converter widget (assets/logic.js) ---------- */
const O=(a,b)=>B("or",a,b), A_=(a,b)=>B("and",a,b), I=(a,b)=>B("imp",a,b);
function map(e,f){ const r=f(e); if(r) return r; if(e.t==="var") return e; if(e.t==="not") return N(map(e.a,f)); return B(e.t,map(e.a,f),map(e.b,f)); }
const elimIff=e=>map(e,x=>x.t==="iff"?A_(I(elimIff(x.a),elimIff(x.b)),I(elimIff(x.b),elimIff(x.a))):null);
const elimImp=e=>map(e,x=>x.t==="imp"?O(N(elimImp(x.a)),elimImp(x.b)):null);
function pushNot(e){
  if(e.t==="var") return e;
  if(e.t==="not"){ const a=e.a; if(a.t==="var") return e; if(a.t==="not") return pushNot(a.a);
    if(a.t==="and") return O(pushNot(N(a.a)),pushNot(N(a.b))); if(a.t==="or") return A_(pushNot(N(a.a)),pushNot(N(a.b))); }
  return B(e.t,pushNot(e.a),pushNot(e.b));
}
function dist(e){
  if(e.t==="and") return A_(dist(e.a),dist(e.b));
  if(e.t==="or"){ const a=dist(e.a), b=dist(e.b);
    if(a.t==="and") return A_(dist(O(a.a,b)),dist(O(a.b,b)));
    if(b.t==="and") return A_(dist(O(a,b.a)),dist(O(a,b.b)));
    return O(a,b); }
  return e;
}
function rawClauses(e){ const cs=[]; (function c(x){ if(x.t==="and"){ c(x.a); c(x.b); } else { const l=[]; (function g(y){ if(y.t==="or"){ g(y.a); g(y.b); } else l.push(y.t==="not"?"¬"+y.a.n:y.n); })(x); cs.push(l); } })(e); return cs; }
function conjLines(e){ const parts=[]; (function c(x){ if(x.t==="and"){ c(x.a); c(x.b); } else parts.push(x); })(e);
  const w=p=>parts.length>1&&isBin(p)?"("+tex(p)+")":tex(p);
  return parts.map((p,i)=>(i?"\\land\\;&":"&")+w(p)).join(" \\\\ "); }
const litTex=l=>l.startsWith("¬")?"\\lnot "+l.slice(1):l;
const clauseTex=c=>c.length?(c.length>1?"("+c.map(litTex).join(" \\lor ")+")":litTex(c[0])):"\\square";
const clauseTxt=c=>c.length?c.join(" ∨ "):"□";
const neg=l=>l.startsWith("¬")?l.slice(1):"¬"+l;

window.DRILLS_W05=[

/* 1 ─ evaluate in one model */
{ id:"w05-eval", title:"Evaluate a sentence in one model",
  desc:"Work from the inside out, one step per line. Type <b>1</b> for true, <b>0</b> for false. Remember: ⇒ is false only for T ⇒ F; ⇔ is true when both sides match.",
  gen(){
    const vs=["P","Q","R"]; const e=rndAll(vs,int(2,3)); const m={}; vs.forEach(v=>m[v]=Math.random()<0.5); const val=ev(e,m)?1:0;
    return {
      q:`<p>Evaluate ${M(tex(e))} in the model ${vs.map(v=>`${v} = ${tf(m[v])}`).join(", ")}.</p>`,
      fields:[{label:"value (1/0)",answer:val,tol:0}],
      sol:`$$\\begin{aligned} ${stepLines(e,m)} \\end{aligned}$$<p>So the sentence is <b>${val?"true (1)":"false (0)"}</b>.</p>`,
      meta:{kind:"eval",f:e,m,val}
    };
  }},

/* 2 ─ truth table: count models and classify */
{ id:"w05-tt", title:"Truth table: count the models",
  desc:"Build the truth table. How many rows make the sentence true? Then classify it: <b>2</b> = valid (all rows), <b>1</b> = satisfiable but not valid, <b>0</b> = unsatisfiable (no rows).",
  gen(){
    let e;
    if(Math.random()<0.35){
      const [X,Y]=shuffle([V("A"),V("B")]);
      e=pick([()=>O(X,N(X)), ()=>I(A_(X,I(X,Y)),Y), ()=>B("iff",I(X,Y),I(N(Y),N(X))), ()=>A_(A_(I(X,Y),X),N(Y)), ()=>A_(O(X,Y),A_(N(X),N(Y))), ()=>B("iff",X,N(X)), ()=>I(A_(I(X,Y),N(Y)),N(X)), ()=>O(I(X,Y),I(Y,X))])();
    } else { const vs=pick([["A","B"],["A","B","C"],["A","B","C"]]); e=rndAll(vs,int(vs.length-1,3)); }
    const vs=[...vars(e)].sort(); const all=rows(vs); const k=all.filter(m=>ev(e,m)).length; const n=all.length;
    const cls=k===n?2:k===0?0:1; const name=["unsatisfiable","satisfiable but not valid","valid"][cls];
    return {
      q:`<p>Sentence: ${M(tex(e))}</p><p>In how many rows of its truth table is it true, and is it valid (2), satisfiable but not valid (1) or unsatisfiable (0)?</p>`,
      fields:[{label:"true rows",answer:k,tol:0},{label:"class (2/1/0)",answer:cls,tol:0}],
      sol:`<p>${vs.length} symbols give ${M(`2^${vs.length} = ${n}`)} rows. Work out each part, inside out, then the whole sentence (last column; true rows in bold):</p>${ttable(subs(e),vs,m=>ev(e,m))}<p>True in <b>${k}</b> of ${n} rows, so it is <b>${name}</b>: class <b>${cls}</b>.</p>`,
      meta:{kind:"tt",f:e,k,cls}
    };
  }},

/* 3 ─ entailment by truth table */
{ id:"w05-entail", title:"Does the KB entail α?",
  desc:"List every row, keep the rows where <b>all</b> KB sentences are true, and check α in each. One counter-example (KB true, α false) means not entailed. Type <b>1</b> for entailed, <b>0</b> for not.",
  gen(){
    const vs=["P","Q","R"]; const want=Math.random()<0.5; let s1,s2,a,kbRows,ent,tries=0;
    do{ s1=rnd(vs,1); s2=rnd(vs,int(0,1)); a=rnd(vs,int(0,1),["and","or","imp"]);
        const kb=m=>ev(s1,m)&&ev(s2,m); kbRows=rows(vs).filter(kb); ent=kbRows.every(m=>ev(a,m)); tries++;
    }while((kbRows.length===0||kbRows.length===8||ent!==want||tex(s1)===tex(s2))&&tries<500);
    const ce=kbRows.find(m=>!ev(a,m));
    const show=m=>vs.map(v=>`${v} = ${tf(m[v])}`).join(", ");
    return {
      q:`<p>KB = { ${M(tex(s1))}, ${M(tex(s2))} }. Query α = ${M(tex(a))}.</p><p>How many rows make the KB true, and does KB ⊨ α (1 = yes, 0 = no)?</p>`,
      fields:[{label:"KB-true rows",answer:kbRows.length,tol:0},{label:"entailed (1/0)",answer:ent?1:0,tol:0}],
      sol:`<p>Columns: the two KB sentences, then α. Rows where the KB is true are in bold.</p>${ttable([s1,s2,a],vs,m=>ev(s1,m)&&ev(s2,m))}<p>The KB is true in <b>${kbRows.length}</b> rows.</p>${ent?`<p>α is true in every one of them, so there is no counter-example: <b>KB ⊨ α</b> (answer 1).</p>`:`<p>Counter-example: ${show(ce)}. Here both KB sentences are true but α is false, so <b>KB ⊭ α</b> (answer 0).</p>`}`,
      meta:{kind:"entail",s1,s2,a,kbRows:kbRows.length,ent}
    };
  }},

/* 4 ─ CNF conversion */
{ id:"w05-cnf", title:"Convert to CNF",
  desc:"Four steps, in order: remove ⇔, remove ⇒, push ¬ in (De Morgan, double negation), distribute ∨ over ∧. Then count the clauses and the literals (every letter, with or without ¬).",
  gen(){
    let e,s1,s2,s3,s4,cs,tries=0;
    for(;;){ tries++; if(tries>5000) break;
      const L=shuffle(["A","B","C","D"]); let i=0; const ops=int(2,3);
      const leaf=()=>{ const v=V(L[i++]); return Math.random()<0.25?N(v):v; };
      const build=k=>{ if(k===0) return leaf(); const l=int(0,k-1); let x=B(pick(["and","or","imp","imp","iff"]),build(l),build(k-1-l)); if(Math.random()<0.15) x=N(x); return x; };
      e=build(ops);
      const nIff=JSON.stringify(e).split('"iff"').length-1, nImp=JSON.stringify(e).split('"imp"').length-1;
      if(nIff>1||nIff+nImp===0) continue;
      s1=elimIff(e); s2=elimImp(s1); s3=pushNot(s2); s4=dist(s3); cs=rawClauses(s4);
      const keys=cs.map(c=>[...c].sort().join("|"));
      const clean=cs.every(c=>new Set(c).size===c.length && !c.some(l=>c.includes(neg(l)))) && new Set(keys).size===keys.length;
      const lits=cs.reduce((s,c)=>s+c.length,0);
      if(clean && cs.length<=6 && lits<=14) break;
    }
    const lits=cs.reduce((s,c)=>s+c.length,0);
    const same=(x,y)=>tex(x)===tex(y);
    const blk=(name,x,prev,why)=>`<li><b>${name}.</b> ${prev&&same(x,prev)?"Nothing to do here.":why}${prev&&same(x,prev)?"":`$$\\begin{aligned} ${conjLines(x)} \\end{aligned}$$`}</li>`;
    return {
      q:`<p>Convert ${M(tex(e))} to CNF. How many clauses does it have, and how many literals in total?</p>`,
      fields:[{label:"clauses",answer:cs.length,tol:0},{label:"literals",answer:lits,tol:0}],
      sol:`<ol class="steps">${blk("Remove ⇔",s1,e,"Replace α ⇔ β with (α ⇒ β) ∧ (β ⇒ α):")}${blk("Remove ⇒",s2,s1,"Replace every α ⇒ β with ¬α ∨ β (if α is a bracket, the ¬ goes in front of the whole bracket):")}${blk("Push ¬ in",s3,s2,"De Morgan flips ∧/∨ as the ¬ moves inside; ¬¬α becomes α:")}${blk("Distribute ∨ over ∧",s4,s3,"α ∨ (β ∧ γ) becomes (α ∨ β) ∧ (α ∨ γ):")}</ol><p>Final CNF, one clause per line:</p>$$\\begin{aligned} ${cs.map((c,i)=>(i?"\\land\\;&":"&")+clauseTex(c)).join(" \\\\ ")} \\end{aligned}$$<p><b>${cs.length}</b> clauses, with ${cs.map(c=>c.length).join(" + ")} = <b>${lits}</b> literals.</p>`,
      meta:{kind:"cnf",f:e,clauses:cs,n:cs.length,lits}
    };
  }},

/* 5 ─ one resolution step */
{ id:"w05-resolve", title:"Resolve two clauses",
  desc:"Cancel the one complementary pair, OR together everything left from both clauses, and merge duplicates. How many literals are in the resolvent? (0 means the empty clause □.)",
  gen(){
    const L=shuffle(["A","B","C","D","E"]); const x=L[0]; const pool=L.slice(1);
    const sx=Math.random()<0.5; const p1=sx?x:"¬"+x, p2=neg(p1);
    const k1=int(0,3), k2=int(Math.random()<0.1?0:1,3);
    const o1=shuffle(pool).slice(0,k1).map(v=>Math.random()<0.4?"¬"+v:v);
    const o2=[]; shuffle(pool).slice(0,k2).forEach(v=>{ const ex=o1.find(l=>l.replace("¬","")===v); o2.push(ex!==undefined?ex:(Math.random()<0.4?"¬"+v:v)); });
    const c1=shuffle([p1,...o1]), c2=shuffle([p2,...o2]);
    const joined=[...o1,...o2]; const res=[...new Set(joined)]; const dup=joined.length-res.length;
    return {
      q:`<p>Resolve ${M(clauseTex(c1))} with ${M(clauseTex(c2))}. How many literals does the resolvent have?</p>`,
      fields:[{label:"literals",answer:res.length,tol:0}],
      sol:`$$\\begin{aligned} \\text{cancel} &: ${litTex(p1)} \\text{ and } ${litTex(p2)} \\\\ \\text{left in 1st} &: ${o1.length?o1.map(litTex).join(",\\ "):"\\text{nothing}"} \\\\ \\text{left in 2nd} &: ${o2.length?o2.map(litTex).join(",\\ "):"\\text{nothing}"} \\\\ \\text{resolvent} &= ${clauseTex(res)} \\end{aligned}$$<p>${dup?`${dup===1?"One literal appears":"Some literals appear"} in both clauses and is kept only once (X ∨ X = X). `:""}${res.length?`The resolvent has <b>${res.length}</b> literal${res.length===1?"":"s"}.`:`Nothing is left: the <b>empty clause □</b>, a contradiction. <b>0</b> literals.`}</p>`,
      meta:{kind:"resolve",c1,c2,n:res.length}
    };
  }},

/* 6 ─ refutation proof on a Horn KB */
{ id:"w05-refute", title:"Resolution refutation: count the steps",
  desc:"Convert each rule to a clause, add the negated query, then always resolve the newest clause with the KB clause that cancels one of its letters, until you reach □. How many resolution steps? How many KB clauses were never used?",
  gen(){
    let facts,rules,query,dis,letters,li,nodes;
    do{
      letters=shuffle(["A","B","C","D","E","F","G","H","J","K"]); li=0; facts=[]; rules=[]; nodes=0;
      const build=(d,force)=>{ const at=letters[li++]; nodes++;
        if(!force&&(d===0||Math.random()<0.35)){ facts.push(at); return at; }
        const k=pick([1,1,2]); const prem=[]; for(let i=0;i<k;i++) prem.push(build(d-1,false)); rules.push({prem,head:at}); return at; };
      query=build(int(2,3),true);
    }while(nodes<3||nodes>7);
    const tree=[...facts,...rules.map(r=>r.head)];
    dis=[]; const nd=int(1,2);
    for(let i=0;i<nd;i++){ const fresh=letters[li++]; if(Math.random()<0.5) dis.push({fact:fresh}); else dis.push({prem:[pick(tree)],head:fresh}); }
    // KB clauses in a shuffled order
    let kb=[...facts.map(f=>({fact:f})),...rules,...dis].map(c=>c.fact?{txt:c.fact,clause:[c.fact],pos:c.fact,isFact:true}:{txt:`${c.prem.join(" ∧ ")} ⇒ ${c.head}`,clause:[...c.prem.map(p=>"¬"+p),c.head],pos:c.head});
    kb=shuffle(kb); kb.forEach((c,i)=>c.id=i+1);
    const negId=kb.length+1;
    // linear resolution from the negated query
    let goal=[query], cur=negId, n=negId, used=new Set(); const lines=[];
    while(goal.length){ const g=goal[0]; const src=kb.find(c=>c.pos===g); used.add(src.id);
      const prem=src.clause.filter(l=>l!==g).map(l=>l.slice(1)); goal=[...goal.slice(1),...prem]; n++;
      lines.push({id:n,clause:goal.map(x=>"¬"+x),from:`resolve ${cur} and ${src.id}, cancel ${g}`}); cur=n; }
    const steps=lines.length, unused=kb.length-used.size;
    const row=(id,c,from)=>`<tr><td>${id}</td><td>${c}</td><td style="font-family:var(--font)">${from}</td></tr>`;
    return {
      q:`<p>KB: ${kb.map(c=>`<span class="mono">${c.txt}</span>`).join(", ")}. Prove <b>${query}</b> by resolution refutation.</p><p>How many resolution steps does it take to reach □, and how many KB clauses are never used?</p>`,
      fields:[{label:"steps",answer:steps,tol:0},{label:"unused KB clauses",answer:unused,tol:0}],
      sol:`<div class="tbl-wrap"><table class="mono"><tr><th>#</th><th>Clause</th><th style="font-family:var(--font)">Where it came from</th></tr>${kb.map(c=>row(c.id,clauseTxt(c.clause),c.isFact?"given (a fact)":"given: "+c.txt+" in CNF")).join("")}${row(negId,"¬"+query,"negated query")}${lines.map(l=>row(l.id,clauseTxt(l.clause),l.from)).join("")}</table></div><p>Each step cancels one letter from the newest clause and may add the conditions of the rule used. After <b>${steps}</b> steps nothing is left: □, so the KB entails ${query}.</p><p>Clauses used: ${[...used].sort((a,b)=>a-b).join(", ")}. ${unused?`Never used: ${kb.filter(c=>!used.has(c.id)).map(c=>c.id).join(", ")}, so <b>${unused}</b> unused.`:"Every clause was used: <b>0</b> unused."}</p>`,
      meta:{kind:"refute",kb:kb.map(c=>c.clause),query,steps,unused}
    };
  }},
];
})();
