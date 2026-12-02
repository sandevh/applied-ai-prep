/* Week 2 practice: search algorithms traced by hand on fresh random trees and graphs.
   Conventions (the same as the lessons and the lecture):
   - tree search: no explored set, so a node can be on the fringe twice (via different paths)
   - the goal test happens when a node is TAKEN OFF the fringe, not when it is generated
   - children are generated in increasing number order (the "alphabetical order" rule)
   - "expanded" counts every node taken off the fringe, including the goal at the end */
(function(){
const R=window.DrillR; const {int,pick}=R;
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const ord=n=>{ const s=["th","st","nd","rd"], v=n%100; return n+(s[(v-20)%10]||s[v]||s[0]); };
const tbl=(head,rows)=>`<div class="tbl-wrap"><table class="mono center"><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
const grp=t=>{ const o=[]; for(let i=0;i<t.length;i+=3) o.push(t.slice(i,i+3).join(" + ")); return o.join(" \\\\ &\\quad + "); };
const list=a=>a.length?"["+a.join(", ")+"]":"[ ] (empty)";
let uid=0;

/* ---------- random trees (for BFS, DFS, IDS) ---------- */
function randTree(){
  for(;;){
    const l1=int(2,3), l2=int(l1,Math.min(6,l1*2+1)); const levels=[1,l1,l2]; if(Math.random()<0.6) levels.push(int(2,5));
    const N=levels.reduce((a,b)=>a+b,0); if(N<8||N>13) continue;
    const labels=[1,...shuffle([...Array(N-1)].map((_,i)=>i+2))];
    let idx=0; const lv=levels.map(c=>{ const a=labels.slice(idx,idx+c); idx+=c; return a; });
    const parent={}, depth={1:0}, kids={}; labels.forEach(l=>kids[l]=[]);
    let ok=true;
    for(let L=1;L<lv.length&&ok;L++) for(const c of lv[L]){ const cand=lv[L-1].filter(p=>kids[p].length<3); if(!cand.length){ ok=false; break; } const p=pick(cand); kids[p].push(c); parent[c]=p; depth[c]=L; }
    if(!ok) continue;
    for(const k in kids) kids[k].sort((a,b)=>a-b);
    return {N,labels,kids,parent,depth,maxD:lv.length-1};
  }
}
function treeSvg(T,goal){
  const leaves=[]; (function walk(n){ if(!T.kids[n].length) leaves.push(n); else T.kids[n].forEach(walk); })(1);
  const W=Math.max(320,leaves.length*54), H=60+T.maxD*72, X={}, Y={};
  leaves.forEach((l,i)=>X[l]=(i+0.5)*W/leaves.length);
  (function pos(n){ Y[n]=28+T.depth[n]*72; if(T.kids[n].length){ T.kids[n].forEach(pos); X[n]=(X[T.kids[n][0]]+X[T.kids[n][T.kids[n].length-1]])/2; } })(1);
  let s=`<figure class="fig"><svg viewBox="0 0 ${W} ${H}" style="max-width:${Math.min(W,560)}px;font-family:var(--font)" font-size="13">`;
  T.labels.forEach(n=>T.kids[n].forEach(c=>{ s+=`<line x1="${X[n]}" y1="${Y[n]}" x2="${X[c]}" y2="${Y[c]}" stroke="var(--line2)" stroke-width="1.5"/>`; }));
  T.labels.forEach(n=>{ const g=n===goal, st=n===1;
    s+=`<circle cx="${X[n]}" cy="${Y[n]}" r="15" fill="${g?"var(--ok-soft)":st?"var(--accent-soft)":"var(--panel)"}" stroke="${g?"var(--ok)":st?"var(--accent)":"var(--ink2)"}" stroke-width="1.6"/><text x="${X[n]}" y="${Y[n]+5}" text-anchor="middle" font-weight="600" fill="var(--ink)">${n}</text>`; });
  return s+`</svg><figcaption>Start = node 1 (top). Goal = node ${goal} (green). Children are drawn left to right in increasing number order.</figcaption></figure>`;
}
/* BFS / DFS / depth-limited DFS on a tree. Returns the order nodes are taken off and a row per step. */
function blind(T,goal,mode,limit){
  let fr=[1]; const order=[], rows=[];
  while(fr.length){
    const n=fr.shift(); order.push(n);
    if(n===goal){ rows.push([order.length,`<b>${n}</b>`,"goal! stop",list(fr)]); return {order,rows,found:true}; }
    const cut=limit!=null&&T.depth[n]>=limit; const ch=cut?[]:T.kids[n];
    fr=mode==="bfs"?[...fr,...ch]:[...ch,...fr];
    rows.push([order.length,n,cut&&T.kids[n].length?"none (depth limit)":ch.length?ch.join(", "):"none (leaf)",list(fr)]);
  }
  return {order,rows,found:false};
}

/* ---------- random weighted one-way graphs (for UCS, greedy, A*) ---------- */
function randGraph(){
  for(;;){
    const N=int(6,7); const a=N===6?2:pick([2,3]), b=N-2-a;
    const mid=shuffle([...Array(N-2)].map((_,i)=>i+2)); const L1=mid.slice(0,a), L2=mid.slice(a);
    const E=[]; const add=(u,v,w)=>{ if(!E.some(e=>e[0]===u&&e[1]===v)) E.push([u,v,w]); };
    L1.forEach(v=>add(1,v,int(1,9)));
    L1.forEach(u=>{ const t=shuffle(L2).slice(0,int(1,2)); t.forEach(v=>add(u,v,int(1,9))); if(Math.random()<0.3) add(u,N,int(6,14)); });
    if(Math.random()<0.4){ const [u,v]=shuffle(L1); add(u,v,int(1,5)); }
    L2.forEach(v=>{ if(!E.some(e=>e[1]===v)) add(pick(L1),v,int(1,9)); add(v,N,int(1,9)); });
    if(Math.random()<0.25) add(1,N,int(14,20));
    // true cheapest cost to the goal, h*(n), by working backwards
    const adj={}; for(let i=1;i<=N;i++) adj[i]=[]; E.forEach(([u,v,w])=>adj[u].push([v,w]));
    for(const k in adj) adj[k].sort((x,y)=>x[0]-y[0]);
    const hs={[N]:0}; const hstar=n=>{ if(n===N) return 0; if(hs[n]!=null) return hs[n]; let best=Infinity; adj[n].forEach(([v,w])=>best=Math.min(best,w+hstar(v))); return hs[n]=best; };
    let ok=true; for(let i=1;i<=N;i++) if(!Number.isFinite(hstar(i))) ok=false;
    if(!ok) continue;
    const layer={1:0,[N]:3}; L1.forEach(v=>layer[v]=1); L2.forEach(v=>layer[v]=2);
    return {N,E,adj,hstar:hs,L1,L2,layer};
  }
}
function graphSvg(G,h){
  const id="gw2"+(uid++); const cols=[[1],G.L1,G.L2,[G.N]]; const W=560, H=230, X={}, Y={};
  cols.forEach((c,i)=>{ const sorted=c.slice().sort((a,b)=>a-b); sorted.forEach((n,j)=>{ X[n]=50+i*150; Y[n]=(j+0.5)*H/sorted.length+(i%2?6:-6); }); });
  let s=`<figure class="fig"><svg viewBox="0 0 ${W} ${H+(h?14:0)}" style="max-width:${W}px;font-family:var(--font)" font-size="13"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink2)"/></marker></defs>`;
  G.E.forEach(([u,v,w])=>{ const dx=X[v]-X[u], dy=Y[v]-Y[u], d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d;
    const x1=X[u]+ux*17, y1=Y[u]+uy*17, x2=X[v]-ux*19, y2=Y[v]-uy*19; const t=0.42, mx=x1+(x2-x1)*t, my=y1+(y2-y1)*t;
    s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink2)" stroke-width="1.3" marker-end="url(#${id})"/><rect x="${mx-10}" y="${my-9}" width="20" height="16" rx="4" fill="var(--bg)"/><text x="${mx}" y="${my+4}" text-anchor="middle" font-size="12" fill="var(--accent)" font-weight="600">${w}</text>`; });
  for(let n=1;n<=G.N;n++){ const g=n===G.N, st=n===1;
    s+=`<circle cx="${X[n]}" cy="${Y[n]}" r="16" fill="${g?"var(--ok-soft)":st?"var(--accent-soft)":"var(--panel)"}" stroke="${g?"var(--ok)":st?"var(--accent)":"var(--ink2)"}" stroke-width="1.6"/><text x="${X[n]}" y="${Y[n]+5}" text-anchor="middle" font-weight="600" fill="var(--ink)">${n}</text>`;
    if(h) s+=`<text x="${X[n]}" y="${Y[n]+31}" text-anchor="middle" font-size="11" fill="var(--muted)">h=${h[n]}</text>`; }
  return s+`</svg><figcaption>One-way roads: arrows show the direction you may travel; the number on each arrow is its cost. Start = 1, goal = ${G.N}.</figcaption></figure>`;
}
const edgeList=G=>`<p class="small">Roads (from → to: cost): ${G.E.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(([u,v,w])=>`${u}→${v}: ${w}`).join(" · ")}</p>`;
const hList=(G,h)=>`<p class="small">Heuristic h: ${[...Array(G.N)].map((_,i)=>`h(${i+1}) = ${h[i+1]}`).join(" · ")}</p>`;
function makeH(G){ const h={}; for(let n=1;n<=G.N;n++){ const t=G.hstar[n]; h[n]=n===G.N?0:Math.max(0,t-int(0,Math.max(1,Math.round(t*0.45)))); } return h; }
/* best-first tree search: alg = ucs | greedy | astar. Returns null if any choice is a tie (we regenerate). */
function bestFirst(G,h,alg){
  const key=e=>alg==="ucs"?e.g:alg==="greedy"?h[e.n]:e.g+h[e.n];
  const lab=e=>{ const p=e.path.join("→"); return alg==="ucs"?`${p}: ${e.g}`:alg==="greedy"?`${p}: h=${h[e.n]}`:`${p}: ${e.g}+${h[e.n]}=${e.g+h[e.n]}`; };
  let fr=[{n:1,g:0,path:[1]}]; const rows=[], order=[], firstGen={1:{g:0}};
  while(fr.length){
    let bi=0; fr.forEach((e,i)=>{ if(key(e)<key(fr[bi])) bi=i; });
    if(fr.filter(e=>key(e)===key(fr[bi])).length>1) return null;
    const e=fr.splice(bi,1)[0]; order.push(e.n);
    if(order.length>10) return null;
    const sorted=()=>fr.slice().sort((a,b)=>key(a)-key(b)).map(lab).join("<br>")||"(empty)";
    if(e.n===G.N){ rows.push([order.length,`<b>${lab(e)}</b>`,"goal: stop",sorted()]); return {e,rows,order,firstGen,lab}; }
    const kids=G.adj[e.n].map(([v,w])=>({n:v,g:e.g+w,path:[...e.path,v]}));
    kids.forEach(k=>{ if(!firstGen[k.n]) firstGen[k.n]={g:k.g,via:k.path}; });
    fr.push(...kids);
    rows.push([order.length,lab(e),kids.map(k=>k.n).join(", ")||"none",sorted()]);
  }
  return null;
}
const algRule={ucs:"lowest <b>g</b> (cost so far)",greedy:"lowest <b>h</b> (estimated cost to go)",astar:"lowest <b>f = g + h</b>"};
const rules=`<p class="small muted">Rules: tree search (no explored set), the goal test happens when a node is <b>taken off</b> the fringe, children are generated in increasing number order. “Expanded” counts every node taken off the fringe, including the goal. (These questions are built so no two fringe nodes ever tie.)</p>`;
function genBest(alg){
  for(;;){
    const G=randGraph(); const h=alg==="ucs"?null:makeH(G); const r=bestFirst(G,h||{},alg);
    if(!r||r.order.length<4) continue;
    const opt=G.hstar[1];
    if(alg==="greedy"&&r.e.g===opt&&Math.random()<0.6) continue; // show greedy being fooled more often than not
    return {G,h,r,opt};
  }
}

/* ---------- Romania data (as in the lecture map) ---------- */
const ROM_E=[["Arad","Zerind",75],["Arad","Sibiu",140],["Arad","Timisoara",118],["Zerind","Oradea",71],["Oradea","Sibiu",151],["Timisoara","Lugoj",111],["Lugoj","Mehadia",70],["Mehadia","Dobreta",75],["Dobreta","Craiova",120],["Sibiu","Fagaras",99],["Sibiu","Rimnicu Vilcea",80],["Rimnicu Vilcea","Pitesti",97],["Rimnicu Vilcea","Craiova",146],["Craiova","Pitesti",138],["Fagaras","Bucharest",211],["Pitesti","Bucharest",101],["Bucharest","Giurgiu",90],["Bucharest","Urziceni",85],["Urziceni","Hirsova",98],["Hirsova","Eforie",86],["Urziceni","Vaslui",142],["Vaslui","Iasi",92],["Iasi","Neamt",87]];
const SLD={Arad:366,Bucharest:0,Craiova:160,Dobreta:242,Eforie:161,Fagaras:178,Giurgiu:77,Hirsova:151,Iasi:226,Lugoj:244,Mehadia:241,Neamt:234,Oradea:380,Pitesti:98,"Rimnicu Vilcea":193,Sibiu:253,Timisoara:329,Urziceni:80,Vaslui:199,Zerind:374};
const RADJ={}; ROM_E.forEach(([a,b,c])=>{ (RADJ[a]=RADJ[a]||[]).push([b,c]); (RADJ[b]=RADJ[b]||[]).push([a,c]); });

window.DRILLS_W02=[

/* 1 ─ BFS */
{ id:"w02-bfs", title:"Breadth-first search: expansion order",
  desc:"FIFO queue: take from the <b>front</b>, add children to the <b>back</b> in increasing number order. Goal test when a node is taken off.",
  gen(){
    for(;;){
      const T=randTree(); const cand=T.labels.filter(n=>T.depth[n]>=2); const goal=pick(cand);
      const r=blind(T,goal,"bfs"); if(r.order.length<5) continue;
      const k=int(3,r.order.length-1);
      return {
        q:`${treeSvg(T,goal)}<p>Run <b>breadth-first search</b> from node 1 to goal node ${goal}. Children join the back of the queue in increasing number order, and the goal test happens when a node is taken off the fringe.</p><p>(a) How many nodes are taken off the fringe, counting the goal? (b) Which node is taken off <b>${ord(k)}</b>? (Enter its number.)</p>`,
        fields:[{label:"nodes expanded",answer:r.order.length,tol:0},{label:`${ord(k)} node`,answer:r.order[k-1],tol:0}],
        sol:`<p>Keep the fringe as a queue. Each row: take the front node off, then add its children to the back.</p>${tbl(["step","take off","children added","fringe afterwards (front → back)"],r.rows)}<p>Order taken off: ${r.order.join(", ")}. That's <b>${r.order.length}</b> nodes including the goal, and the ${ord(k)} one is <b>${r.order[k-1]}</b>. BFS finishes each level, left to right, before starting the next.</p>`
      };
    }
  }},

/* 2 ─ DFS */
{ id:"w02-dfs", title:"Depth-first search: expansion order",
  desc:"LIFO stack: take from the <b>front</b> (top), put children on the <b>front</b>, keeping them in increasing number order, so the smallest child is taken next.",
  gen(){
    for(;;){
      const T=randTree(); const cand=T.labels.filter(n=>T.depth[n]>=2); const goal=pick(cand);
      const r=blind(T,goal,"dfs"); if(r.order.length<5) continue;
      const k=int(3,r.order.length-1);
      return {
        q:`${treeSvg(T,goal)}<p>Run <b>depth-first search</b> from node 1 to goal node ${goal}. A node's children go on the <b>front</b> of the fringe in increasing number order (so the smallest is taken next). The goal test happens when a node is taken off.</p><p>(a) How many nodes are taken off the fringe, counting the goal? (b) Which node is taken off <b>${ord(k)}</b>?</p>`,
        fields:[{label:"nodes expanded",answer:r.order.length,tol:0},{label:`${ord(k)} node`,answer:r.order[k-1],tol:0}],
        sol:`<p>Keep the fringe as a stack: take the front node off, then put its children on the front, smallest first.</p>${tbl(["step","take off","children added","fringe afterwards (front → back)"],r.rows)}<p>Order taken off: ${r.order.join(", ")}. That's <b>${r.order.length}</b> nodes, and the ${ord(k)} one is <b>${r.order[k-1]}</b>. DFS finishes a whole branch before backing up to try the next one.</p>`
      };
    }
  }},

/* 3 ─ IDS */
{ id:"w02-ids", title:"Iterative deepening",
  desc:"Depth-limited DFS with limit 0, then 1, then 2, … Each iteration starts again from the root. Nodes at the limit are taken off but not given children.",
  gen(){
    const T=randTree(); const cand=T.labels.filter(n=>T.depth[n]>=2); const goal=pick(cand); const d=T.depth[goal];
    let total=0; const parts=[];
    for(let L=0;L<=d;L++){ const r=blind(T,goal,"dfs",L); total+=r.order.length; parts.push(`<li>Limit ${L}: ${r.order.join(", ")} → ${r.found?"<b>goal found</b>":"cutoff"} (${r.order.length} node${r.order.length>1?"s":""})</li>`); }
    return {
      q:`${treeSvg(T,goal)}<p>Run <b>iterative deepening search</b> from node 1 to goal node ${goal} (the root is at depth 0). Each depth-limited search is DFS with children in increasing number order.</p><p>(a) How many depth-limited searches are run, including the successful one? (b) How many nodes are taken off the fringe in total, over all the iterations, counting the goal?</p>`,
      fields:[{label:"iterations",answer:d+1,tol:0},{label:"total taken off",answer:total,tol:0}],
      sol:`<p>The goal is at depth ${d}, so the limits are 0, 1, …, ${d}: that's <b>${d+1}</b> iterations. Each one starts again from node 1:</p><ol class="steps">${parts.join("")}</ol><p>Total: ${parts.map(x=>x.match(/\((\d+) node/)[1]).join(" + ")} = <b>${total}</b> nodes taken off. Notice how the top of the tree is repeated in every iteration.</p>`
    };
  }},

/* 4 ─ UCS */
{ id:"w02-ucs", title:"Uniform-cost search",
  desc:"Always take the fringe node with the lowest path cost so far, g. The goal test happens on removal, so a cheap goal found later still wins.",
  gen(){
    const {G,r,opt}=genBest("ucs"); const k=int(2,r.order.length-1);
    return {
      q:`${graphSvg(G,null)}${edgeList(G)}<p>Run <b>uniform-cost search</b> from 1 to ${G.N}.</p>${rules}<p>(a) What is the cost of the path it returns? (b) How many nodes are expanded? (c) Which node is expanded <b>${ord(k)}</b>?</p>`,
      fields:[{label:"path cost",answer:r.e.g,tol:0},{label:"nodes expanded",answer:r.order.length,tol:0},{label:`${ord(k)} node`,answer:r.order[k-1],tol:0}],
      sol:`<p>Each fringe entry is written as <i>path: g</i>. Every row takes off the entry with the ${algRule.ucs}, then adds its children with g = parent's g + road cost.</p>${tbl(["step","take off","children","fringe afterwards (cheapest first)"],r.rows)}<p>Path: ${r.e.path.join(" → ")}, cost <b>${r.e.g}</b> (UCS is optimal: the cheapest possible is ${opt}). Nodes expanded: ${r.order.join(", ")} = <b>${r.order.length}</b>. The ${ord(k)} is <b>${r.order[k-1]}</b>.</p>`
    };
  }},

/* 5 ─ greedy */
{ id:"w02-greedy", title:"Greedy best-first search",
  desc:"Always take the fringe node with the lowest h. Ignore the cost already paid. It's fast, but it can return an expensive path.",
  gen(){
    const {G,h,r,opt}=genBest("greedy");
    return {
      q:`${graphSvg(G,h)}${edgeList(G)}${hList(G,h)}<p>Run <b>greedy best-first search</b> from 1 to ${G.N}.</p>${rules}<p>(a) What is the cost of the path it returns? (b) How many nodes are expanded?</p>`,
      fields:[{label:"path cost",answer:r.e.g,tol:0},{label:"nodes expanded",answer:r.order.length,tol:0}],
      sol:`<p>Each entry is <i>path: h</i>. Take off the entry with the ${algRule.greedy} each time.</p>${tbl(["step","take off","children","fringe afterwards (lowest h first)"],r.rows)}<p>Path: ${r.e.path.join(" → ")}. Add up its road costs to get <b>${r.e.g}</b>. Expanded: ${r.order.join(", ")} = <b>${r.order.length}</b>.</p><p>${r.e.g>opt?`The cheapest path actually costs ${opt}, so greedy was <b>fooled</b>: it chased low h-values and never looked at the cost it was paying.`:`Here greedy happened to find the cheapest path (${opt}), but it has no guarantee of doing so.`}</p>`
    };
  }},

/* 6 ─ A* */
{ id:"w02-astar", title:"A* search: f = g + h",
  desc:"Always take the fringe node with the lowest f = g + h. With an admissible h (never overestimates), the path it returns is the cheapest.",
  gen(){
    for(;;){
      const {G,h,r,opt}=genBest("astar");
      const cands=Object.keys(r.firstGen).map(Number).filter(n=>n!==1&&n!==G.N&&r.firstGen[n].via.length>=3);
      const cand=cands.length?pick(cands):Object.keys(r.firstGen).map(Number).filter(n=>n!==1&&n!==G.N)[0];
      if(cand==null) continue;
      const fg=r.firstGen[cand];
      return {
        q:`${graphSvg(G,h)}${edgeList(G)}${hList(G,h)}<p>Run <b>A* search</b> from 1 to ${G.N}.</p>${rules}<p>(a) What is f(${cand}) the first time node ${cand} is generated? (b) What is the cost of the path A* returns? (c) How many nodes are expanded?</p>`,
        fields:[{label:`f(${cand})`,answer:fg.g+h[cand],tol:0},{label:"path cost",answer:r.e.g,tol:0},{label:"nodes expanded",answer:r.order.length,tol:0}],
        sol:`<p>Each entry is <i>path: g + h = f</i>. g is the total road cost from node 1 along that path; h is read from the table. Take off the entry with the ${algRule.astar} each time.</p>${tbl(["step","take off","children","fringe afterwards (lowest f first)"],r.rows)}<p>(a) Node ${cand} is first generated via ${fg.via.join(" → ")}: g = ${fg.g}, h = ${h[cand]}, so <b>f = ${fg.g} + ${h[cand]} = ${fg.g+h[cand]}</b>.</p><p>(b) Path ${r.e.path.join(" → ")}, cost <b>${r.e.g}</b>. This h never overestimates, so A* is guaranteed the cheapest (${opt}). (c) Expanded: ${r.order.join(", ")} = <b>${r.order.length}</b>.</p>`
      };
    }
  }},

/* 7 ─ Romania f-values (Mock 1 Q15 style) */
{ id:"w02-romania", title:"A* on the Romania map",
  desc:"Exactly like Mock 1 Q15. g = road kilometres from the <b>question's</b> start city; h = straight-line distance to Bucharest from the table.",
  gen(){
    const cities=Object.keys(SLD).filter(c=>c!=="Bucharest");
    for(;;){
      const S=pick(cities); const [X,w1]=pick(RADJ[S]);
      let path=[S,X], g=w1, roads=[w1];
      if(Math.random()<0.55){ const opts=RADJ[X].filter(([c])=>c!==S); if(!opts.length) continue; const [Y,w2]=pick(opts); path.push(Y); g+=w2; roads.push(w2); }
      const T=path[path.length-1], hT=SLD[T];
      return {
        q:`<figure class="fig"><img src="img/romania.png" alt="Romania road map with straight-line distances to Bucharest" style="background:#fff;border-radius:8px;padding:6px;border:1px solid var(--line);max-width:560px"></figure><p>A* is run from <b>${S}</b> to Bucharest with the straight-line-distance heuristic. What are g(${T}) and f(${T}) when ${T} is generated along the path <b>${path.join(" → ")}</b>?</p>`,
        fields:[{label:`g(${T})`,answer:g,tol:0},{label:`f(${T})`,answer:g+hT,tol:0}],
        sol:`<p>${S} is the start, so g(${S}) = 0. Add the road lengths along the path:</p>$$\\begin{aligned} g(\\text{${T}}) &= ${roads.join(" + ")} \\\\ &= ${g} \\\\ h(\\text{${T}}) &= ${hT} \\\\ f(\\text{${T}}) &= ${g} + ${hT} \\\\ &= ${g+hT} \\end{aligned}$$<p>Traps: giving only h (${hT}, greedy's number) or only g (${g}, UCS's number), or copying g from the Arad example.</p>`
      };
    }
  }},

/* 8 ─ admissible and consistent */
{ id:"w02-admissible", title:"Is the heuristic admissible? Consistent?",
  desc:"Work out the true cheapest cost to the goal, h*(n), for every node, backwards from the goal. Admissible: h(n) ≤ h*(n) everywhere. Consistent: h(n) ≤ cost(n→n′) + h(n′) on every road.",
  gen(){
    const G=randGraph(); const h={};
    for(let n=1;n<=G.N;n++){ const t=G.hstar[n]; h[n]=n===G.N?0:Math.max(0,t-int(0,Math.max(1,Math.round(t*0.5)))); }
    const nOver=pick([0,0,1,1,2]); shuffle([...Array(G.N-1)].map((_,i)=>i+1)).slice(0,nOver).forEach(n=>h[n]=G.hstar[n]+int(1,5));
    const over=[]; for(let n=1;n<G.N;n++) if(h[n]>G.hstar[n]) over.push(n);
    const bad=G.E.filter(([u,v,w])=>h[u]>w+h[v]);
    // h* working, from the goal backwards (by layer)
    const byLayer=[...Array(G.N)].map((_,i)=>i+1).sort((a,b)=>G.layer[b]-G.layer[a]||a-b);
    const lines=byLayer.map(n=>{ if(n===G.N) return `<li>h*(${n}) = 0 (it's the goal)</li>`; const opts=G.adj[n].map(([v,w])=>`${w} + ${G.hstar[v]} = ${w+G.hstar[v]}`); return `<li>h*(${n}) = cheapest of { ${opts.join(" ; ")} } = <b>${G.hstar[n]}</b></li>`; });
    const cmp=[...Array(G.N)].map((_,i)=>i+1).map(n=>[n,h[n],G.hstar[n],h[n]>G.hstar[n]?"<b>overestimates</b>":"ok"]);
    return {
      q:`${graphSvg(G,h)}${edgeList(G)}${hList(G,h)}<p>The goal is node ${G.N}. (a) At how many nodes does h <b>overestimate</b> the true cheapest cost to the goal? (b) Is h admissible? (1 = yes, 0 = no) (c) On how many roads does the consistency check h(n) ≤ cost + h(n′) fail?</p>`,
      fields:[{label:"overestimating nodes",answer:over.length,tol:0},{label:"admissible (1/0)",answer:over.length?0:1,tol:0},{label:"roads failing consistency",answer:bad.length,tol:0}],
      sol:`<p><b>Step 1: true costs.</b> Work backwards from the goal. For each node, try every road out of it: road cost + the true cost from where it leads. Keep the cheapest.</p><ol class="steps">${lines.join("")}</ol><p><b>Step 2: compare.</b></p>${tbl(["node","h","h* (true)","verdict"],cmp)}<p>${over.length?`h overestimates at node${over.length>1?"s":""} ${over.join(", ")}, so it is <b>not admissible</b> (one overestimate is enough).`:"h never overestimates, so it <b>is admissible</b>."}</p><p><b>Step 3: consistency</b>, one road at a time: ${G.E.map(([u,v,w])=>`h(${u}) = ${h[u]} ${h[u]>w+h[v]?"&gt;":"≤"} ${w} + ${h[v]}`).join("; ")}. Failures: <b>${bad.length}</b>${bad.length?` (${bad.map(([u,v])=>`${u}→${v}`).join(", ")})`:""}.${bad.length===0&&over.length===0?" Consistent, and therefore also admissible.":""}${bad.length&&!over.length?" Admissible but not consistent: that can happen.":""}</p>`
    };
  }},

/* 9 ─ counting nodes */
{ id:"w02-count", title:"How fast do search trees grow?",
  desc:"A full tree with branching factor b has bᵏ nodes at depth k. Iterative deepening generates the root d + 1 times, depth 1 d times, …, the deepest level once.",
  gen(){
    const b=int(2,5), d=int(2,b>=4?4:5);
    const lv=[...Array(d+1)].map((_,i)=>b**i); const tot=lv.reduce((a,c)=>a+c,0);
    const ids=lv.reduce((a,c,i)=>a+(d+1-i)*c,0);
    return {
      q:`<p>A tree has branching factor <b>b = ${b}</b>, and the shallowest goal is at depth <b>d = ${d}</b> (the root is depth 0).</p><p>(a) How many nodes are there in total from depth 0 to depth ${d}: \\(1 + b + b^2 + \\dots + b^d\\)? (b) In the worst case, iterative deepening generates \\((d+1)\\cdot 1 + d\\cdot b + (d-1)\\cdot b^2 + \\dots + 1\\cdot b^d\\) nodes. How many is that?</p>`,
      fields:[{label:"nodes to depth d",answer:tot,tol:0},{label:"IDS nodes",answer:ids,tol:0}],
      sol:`<p>Nodes on each level: ${lv.map((v,i)=>`depth ${i}: ${b}<sup>${i}</sup> = ${v}`).join(", ")}.</p>$$\\begin{aligned} \\text{total} &= ${grp(lv.map(String))} \\\\ &= ${tot} \\end{aligned}$$<p>For IDS, level k is regenerated once for every limit from k up to d, which is d + 1 − k times:</p>$$\\begin{aligned} N_{\\text{IDS}} &= ${grp(lv.map((v,i)=>`${d+1-i}\\times${v}`))} \\\\ &= ${ids} \\end{aligned}$$<p>That's ${R.f(100*(ids-tot)/tot,0)}% more than one pass over the tree. The bigger b is, the smaller this extra cost, because more of the tree sits on the deepest level, which IDS generates only once. (The lecture's b = 10, d = 5 example gives about 11%.)</p>`
    };
  }},
];
})();
