/* Propositional logic toolkit: parser, printer, truth tables, CNF (step by step), resolution, forward chaining */
(function(){
/* ---------- parser ---------- */
function tokenize(s){
  const out=[]; let i=0;
  const syms=[["<=>","iff"],["<->","iff"],["⇔","iff"],["↔","iff"],["=>","imp"],["->","imp"],["⇒","imp"],["→","imp"],
    ["/\\","and"],["∧","and"],["&","and"],["^","and"],["\\/","or"],["∨","or"],["|","or"],["¬","not"],["~","not"],["!","not"],["(","("],[")",")"]];
  while(i<s.length){
    if(/\s/.test(s[i])){ i++; continue; }
    let m=syms.find(([k])=>s.startsWith(k,i)); if(m){ out.push(m[1]); i+=m[0].length; continue; }
    const w=s.slice(i).match(/^[A-Za-z][A-Za-z0-9_]*/);
    if(w){ const u=w[0].toUpperCase(); if(u==="AND"||u==="OR"||u==="NOT") out.push(u.toLowerCase()); else if(w[0]==="v") out.push("or"); else out.push({v:w[0]}); i+=w[0].length; continue; }
    throw new Error("Unexpected character '"+s[i]+"'");
  }
  return out;
}
function parse(s){
  const t=tokenize(s); let p=0;
  const peek=()=>t[p], eat=x=>{ if(t[p]!==x) throw new Error("Expected "+x); p++; };
  function iff(){ let a=imp(); while(peek()==="iff"){ p++; a={t:"iff",a,b:imp()}; } return a; }
  function imp(){ const a=or(); if(peek()==="imp"){ p++; return {t:"imp",a,b:imp()}; } return a; }
  function or(){ let a=and(); while(peek()==="or"){ p++; a={t:"or",a,b:and()}; } return a; }
  function and(){ let a=un(); while(peek()==="and"){ p++; a={t:"and",a,b:un()}; } return a; }
  function un(){ const k=peek(); if(k==="not"){ p++; return {t:"not",a:un()}; }
    if(k==="("){ p++; const e=iff(); eat(")"); return e; }
    if(k&&k.v){ p++; return {t:"var",n:k.v}; } throw new Error("Unexpected end of formula"); }
  const e=iff(); if(p<t.length) throw new Error("Unexpected token near position "+p); return e;
}
const OPS={iff:" ⇔ ",imp:" ⇒ ",or:" ∨ ",and:" ∧ "};
const isBin=x=>x.t!=="var"&&x.t!=="not";
function str(e){
  if(e.t==="var") return e.n;
  if(e.t==="not") return "¬"+(isBin(e.a)?"("+str(e.a)+")":str(e.a));
  const w=c=> isBin(c) && !(c.t===e.t && (e.t==="and"||e.t==="or")) ? "("+str(c)+")" : str(c);
  return w(e.a)+OPS[e.t]+w(e.b);
}
function vars(e,set=new Set()){ if(e.t==="var") set.add(e.n); else { vars(e.a,set); if(e.b) vars(e.b,set);} return set; }
function ev(e,m){ switch(e.t){ case "var": return m[e.n]; case "not": return !ev(e.a,m); case "and": return ev(e.a,m)&&ev(e.b,m);
  case "or": return ev(e.a,m)||ev(e.b,m); case "imp": return !ev(e.a,m)||ev(e.b,m); case "iff": return ev(e.a,m)===ev(e.b,m);} }

/* ---------- CNF ---------- */
const N=a=>({t:"not",a}), O=(a,b)=>({t:"or",a,b}), A=(a,b)=>({t:"and",a,b}), I=(a,b)=>({t:"imp",a,b});
function map(e,f){ const r=f(e); if(r) return r; if(e.t==="var") return e; if(e.t==="not") return N(map(e.a,f)); return {t:e.t,a:map(e.a,f),b:map(e.b,f)}; }
const elimIff=e=>map(e,x=>x.t==="iff"?A(I(elimIff(x.a),elimIff(x.b)),I(elimIff(x.b),elimIff(x.a))):null);
const elimImp=e=>map(e,x=>x.t==="imp"?O(N(elimImp(x.a)),elimImp(x.b)):null);
function pushNot(e){
  if(e.t==="var") return e;
  if(e.t==="not"){ const a=e.a;
    if(a.t==="var") return e;
    if(a.t==="not") return pushNot(a.a);
    if(a.t==="and") return O(pushNot(N(a.a)),pushNot(N(a.b)));
    if(a.t==="or") return A(pushNot(N(a.a)),pushNot(N(a.b))); }
  return {t:e.t,a:pushNot(e.a),b:pushNot(e.b)};
}
function dist(e){
  if(e.t==="and") return A(dist(e.a),dist(e.b));
  if(e.t==="or"){ const a=dist(e.a), b=dist(e.b);
    if(a.t==="and") return A(dist(O(a.a,b)),dist(O(a.b,b)));
    if(b.t==="and") return A(dist(O(a,b.a)),dist(O(a,b.b)));
    return O(a,b); }
  return e;
}
function clauses(e){ // CNF expr -> array of literal arrays
  const cs=[]; (function c(x){ if(x.t==="and"){ c(x.a); c(x.b); } else { const lits=[]; (function l(y){ if(y.t==="or"){ l(y.a); l(y.b);} else lits.push(y.t==="not"?"¬"+y.a.n:y.n); })(x); cs.push([...new Set(lits)]); } })(e);
  return cs;
}
const neg=l=>l.startsWith("¬")?l.slice(1):"¬"+l;
const taut=c=>c.some(l=>c.includes(neg(l)));
const cstr=c=>c.length?"("+c.join(" ∨ ")+")":"□ (empty clause)";
function toCNFSteps(e){
  const s1=elimIff(e), s2=elimImp(s1), s3=pushNot(s2), s4=dist(s3);
  return [["Original",e],["1. Eliminate ⇔  (α⇔β ≡ (α⇒β)∧(β⇒α))",s1],["2. Eliminate ⇒  (α⇒β ≡ ¬α∨β)",s2],["3. Move ¬ inwards (De Morgan, ¬¬α ≡ α)",s3],["4. Distribute ∨ over ∧",s4]];
}

/* ---------- resolution ---------- */
function resolve(kbClauses, goalClausesNeg, cap=3000){
  const key=c=>[...c].sort().join("|");
  const all=[]; const seen=new Map();
  function add(c,from,tag){ c=[...new Set(c)].sort(); if(taut(c)) return null; const k=key(c); if(seen.has(k)) return null; const o={c,from,tag,id:all.length+1}; all.push(o); seen.set(k,o); return o; }
  kbClauses.forEach(c=>add(c,null,"KB")); goalClausesNeg.forEach(c=>add(c,null,"¬query"));
  let i=0;
  for(let a=0;a<all.length && all.length<cap;a++){
    for(let b=0;b<a;b++){
      const A_=all[a].c, B_=all[b].c;
      for(const l of A_){ if(B_.includes(neg(l))){
        const r=[...A_.filter(x=>x!==l),...B_.filter(x=>x!==neg(l))];
        const o=add(r,[all[b],all[a]],"res");
        if(o && o.c.length===0) return {ok:true,all,empty:o};
      } }
    }
  }
  return {ok:false,all};
}
function proofLines(empty){
  const used=new Set(); (function walk(o){ if(!o||used.has(o)) return; used.add(o); if(o.from) o.from.forEach(walk); })(empty);
  const list=[...used].sort((x,y)=>x.id-y.id); const num=new Map(); list.forEach((o,i)=>num.set(o,i+1));
  return list.map(o=>`${String(num.get(o)).padStart(2)}. ${cstr(o.c).padEnd(30)} ${o.from?"resolve "+num.get(o.from[0])+" & "+num.get(o.from[1]):o.tag==="KB"?"given":"negated query"}`);
}

/* ---------- forward chaining (Horn) ---------- */
function fc(rules, facts, q){
  const count=rules.map(r=>r.prem.length); const inferred=new Set(); const agenda=[...facts]; const log=[];
  while(agenda.length){ const p=agenda.shift();
    if(p===q){ log.push(`pop ${p} → it is the query. ENTAILED.`); return {ok:true,log}; }
    if(inferred.has(p)) continue; inferred.add(p); log.push(`pop ${p}: mark as true`);
    rules.forEach((r,i)=>{ if(r.prem.includes(p)){ count[i]--; log.push(`   rule ${r.prem.join(" ∧ ")} ⇒ ${r.c}: premises left = ${count[i]}`); if(count[i]===0){ agenda.push(r.c); log.push(`   all premises true → add ${r.c} to agenda`);} } });
  }
  log.push(`agenda empty → ${q} NOT entailed`); return {ok:false,log};
}

/* ---------- widgets ---------- */
function splitKB(s){ return s.split(/[\n,;]+/).map(x=>x.trim()).filter(Boolean); }

function tt(root){
  const kb=h("textarea",{rows:3,style:"width:100%;font-family:var(--mono)"}); kb.value="P ∧ Q";
  const q=h("input",{type:"text",style:"width:100%;font-family:var(--mono)",value:"P"});
  const b=h("button",{class:"primary"},"Build truth table"); const out=h("div");
  root.append(h("div",{class:"small muted"},"Knowledge base (one sentence per line or comma-separated):"),kb,h("div",{class:"small muted",style:"margin-top:6px"},"Query α:"),q,h("div",{class:"row"},b),out);
  b.onclick=()=>{ try{
    const K=splitKB(kb.value).map(parse), Q=parse(q.value);
    const vs=[...new Set([...K.flatMap(k=>[...vars(k)]),...vars(Q)])].sort(); if(vs.length>6) throw new Error("Use at most 6 symbols");
    let rows="", ent=true, kbSat=false, qValid=true;
    for(let m=0;m<2**vs.length;m++){ const md={}; vs.forEach((v,i)=>md[v]=!!((m>>(vs.length-1-i))&1));
      const kv=K.every(k=>ev(k,md)), qv=ev(Q,md); if(kv){ kbSat=true; if(!qv) ent=false; } if(!qv) qValid=false;
      rows+=`<tr style="${kv?"background:var(--accent-soft)":""}">${vs.map(v=>`<td>${md[v]?"T":"F"}</td>`).join("")}${K.map(k=>`<td>${ev(k,md)?"T":"F"}</td>`).join("")}<td><b>${kv?"T":"F"}</b></td><td><b style="color:${kv&&!qv?"var(--bad)":"inherit"}">${qv?"T":"F"}</b></td></tr>`; }
    out.innerHTML=`<div class="tbl-wrap"><table class="mono"><tr>${vs.map(v=>`<th>${v}</th>`).join("")}${K.map(k=>`<th>${str(k)}</th>`).join("")}<th>KB</th><th>α = ${str(Q)}</th></tr>${rows}</table></div>
      <div class="box ${ent?"ok":"trap"}"><span class="t">Result</span>${!kbSat?"KB is <b>unsatisfiable</b> (true in no model), so it entails everything vacuously.": ent?"<b>KB ⊨ α</b>: α is true in every row where KB is true (highlighted rows).":"<b>KB ⊭ α</b>: there is a highlighted row (KB true) where α is false."}${qValid?" α is also <b>valid</b> (true in every model).":""}</div>`;
  }catch(e){ out.innerHTML=`<div class="box trap"><span class="t">Error</span>${e.message}</div>`; } };
  b.onclick();
}
function cnf(root){
  const inp=h("input",{type:"text",style:"flex:1;font-family:var(--mono)",value:"B1 ⇔ (P1 ∨ P2)"}); const b=h("button",{class:"primary"},"Convert to CNF"); const out=h("div");
  const ex=h("select",{},...["B1 ⇔ (P1 ∨ P2)","(P ⇒ P) ⇔ Q","¬(A ∧ B) ⇒ C","(A ∨ B) ⇒ (C ∧ D)","A ⇔ B","¬(P ⇒ Q)","(P ∧ Q) ∨ (R ∧ S)"].map(x=>h("option",{},x)));
  ex.onchange=()=>{ inp.value=ex.value; b.onclick(); };
  root.append(h("div",{class:"row"},inp,b),h("div",{class:"row small"},"Examples: ",ex),out);
  b.onclick=()=>{ try{ const e=parse(inp.value); const st=toCNFSteps(e); const cs=clauses(st[4][1]); const kept=cs.filter(c=>!taut(c));
    out.innerHTML=`<div class="tbl-wrap"><table>${st.map(([n,x])=>`<tr><td class="small" style="width:42%">${n}</td><td class="mono">${str(x)}</td></tr>`).join("")}
    <tr><td class="small">Clauses</td><td class="mono">${cs.map(c=>cstr(c)+(taut(c)?" <span class='muted'>(always true)</span>":"")).join(" ∧ ")}</td></tr>
    ${kept.length!==cs.length?`<tr><td class="small">Simplified (drop always-true clauses)</td><td class="mono">${kept.length?kept.map(cstr).join(" ∧ "):"True"}</td></tr>`:""}</table></div>`;
  }catch(e){ out.innerHTML=`<div class="box trap"><span class="t">Error</span>${e.message}</div>`; } };
  b.onclick();
}
function res(root){
  const kb=h("textarea",{rows:4,style:"width:100%;font-family:var(--mono)"}); kb.value="A ∨ B\nA ⇒ C\nB ⇒ C";
  const q=h("input",{type:"text",style:"width:100%;font-family:var(--mono)",value:"C"}); const b=h("button",{class:"primary"},"Prove by resolution"); const out=h("div");
  const ex=h("select",{},h("option",{value:"0"},"Lecture: A∨B, A⇒C, B⇒C ⊢ C?"),h("option",{value:"1"},"Mock 1 Q14: ¬A∨B, A∨C, ¬B∨D ⊢ C∨D?"),h("option",{value:"2"},"Tweety: Bird⇒Feathers, Bird ⊢ Feathers?"),h("option",{value:"3"},"Not entailed: A∨B ⊢ A?"));
  const EX=[["A ∨ B\nA ⇒ C\nB ⇒ C","C"],["¬A ∨ B\nA ∨ C\n¬B ∨ D","C ∨ D"],["Bird ⇒ Feathers\nBird","Feathers"],["A ∨ B","A"]];
  ex.onchange=()=>{ [kb.value,q.value]=EX[+ex.value]; b.onclick(); };
  root.append(h("div",{class:"row small"},"Load: ",ex),h("div",{class:"small muted"},"KB (any propositional sentences, one per line; converted to CNF automatically):"),kb,h("div",{class:"small muted",style:"margin-top:6px"},"Query α to prove:"),q,h("div",{class:"row"},b),out);
  b.onclick=()=>{ try{
    const K=splitKB(kb.value).flatMap(s=>clauses(dist(pushNot(elimImp(elimIff(parse(s)))))));
    const nq=clauses(dist(pushNot(elimImp(elimIff(N(parse(q.value)))))));
    const r=resolve(K,nq);
    const head=`<p class="small">KB clauses: <span class="mono">${K.map(cstr).join(", ")}</span><br>Negated query ¬α in CNF: <span class="mono">${nq.map(cstr).join(", ")}</span></p>`;
    if(r.ok) out.innerHTML=head+`<div class="log">${proofLines(r.empty).join("\n")}</div><div class="box ok"><span class="t">Result</span>Empty clause derived, so KB ∧ ¬α is unsatisfiable and <b>KB ⊨ α</b>.</div>`;
    else out.innerHTML=head+`<div class="box trap"><span class="t">Result</span>No new clauses can be derived (${r.all.length} clauses in total) and the empty clause never appears, so <b>KB ⊭ α</b>.</div>`;
  }catch(e){ out.innerHTML=`<div class="box trap"><span class="t">Error</span>${e.message}</div>`; } };
  b.onclick();
}
function fcw(root){
  const kb=h("textarea",{rows:7,style:"width:100%;font-family:var(--mono)"}); kb.value="P ⇒ Q\nL ∧ M ⇒ P\nB ∧ L ⇒ M\nA ∧ P ⇒ L\nA ∧ B ⇒ L\nA\nB";
  const q=h("input",{type:"text",value:"Q",style:"width:80px;font-family:var(--mono)"}); const b=h("button",{class:"primary"},"Run forward chaining"); const out=h("div");
  root.append(h("div",{class:"small muted"},"Horn KB: rules like “A ∧ B ⇒ C” and facts like “A”, one per line:"),kb,h("div",{class:"row"},"Query: ",q,b),out);
  b.onclick=()=>{ try{ const rules=[], facts=[];
    splitKB(kb.value).forEach(s=>{ const e=parse(s); if(e.t==="var") facts.push(e.n); else if(e.t==="imp"){ const prem=[]; (function c(x){ if(x.t==="and"){c(x.a);c(x.b);} else if(x.t==="var") prem.push(x.n); else throw new Error("Premises must be a conjunction of symbols"); })(e.a); if(e.b.t!=="var") throw new Error("Conclusion must be one symbol"); rules.push({prem,c:e.b.n}); } else throw new Error("Not a Horn clause: "+s); });
    const r=fc(rules,facts,q.value.trim()); out.innerHTML=`<div class="log">${r.log.join("\n")}</div>`;
  }catch(e){ out.innerHTML=`<div class="box trap"><span class="t">Error</span>${e.message}</div>`; } };
  b.onclick();
}
window.Logic={parse,str,toCNFSteps,clauses,resolve,taut};
document.addEventListener("prep-ready",()=>{
  document.querySelectorAll("[data-widget=truthtable]").forEach(tt);
  document.querySelectorAll("[data-widget=cnf]").forEach(cnf);
  document.querySelectorAll("[data-widget=resolution]").forEach(res);
  document.querySelectorAll("[data-widget=fc]").forEach(fcw);
});
})();
