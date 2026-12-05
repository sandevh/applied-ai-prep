/* Minimax / alpha-beta visualiser. Trees are nested arrays; leaves are numbers. Levels alternate MAX/MIN from the root. */
(function(){
const PRESETS={
  "Lecture 2-ply (3 12 8 | 2 4 6 | 14 5 2)":"[[3,12,8],[2,4,6],[14,5,2]]",
  "Mock 1 Q11 (3-ply)":"[[[20,4],[2,1]],[[100,8],[6,12]]]",
  "Mock 1 Q12 (13 12 3 | 6 2 4 | 1 2 9)":"[[13,12,3],[6,2,4],[1,2,9]]",
  "Bad ordering (no pruning)":"[[2,4,6],[3,12,8],[14,5,2]]",
  "3-ply practice":"[[[3,5],[6,9]],[[1,2],[0,-1]]]",
  "4-ply practice":"[[[[8,7],[3,9]],[[9,8],[2,4]]],[[[1,8],[8,9]],[[9,9],[3,4]]]]"
};
function make(root){
  const sel=h("select",{},...Object.keys(PRESETS).map(k=>h("option",{value:k},k)));
  const inp=h("input",{type:"text",style:"flex:1;min-width:240px;font-family:var(--mono)"});
  const rootT=h("select",{},h("option",{value:"MAX"},"Root = MAX"),h("option",{value:"MIN"},"Root = MIN"));
  const bMM=h("button",{class:"primary"},"Run minimax"), bAB=h("button",{},"Run alpha-beta"), bStep=h("button",{},"Step alpha-beta"), bClr=h("button",{},"Clear");
  const svgW=h("div"), log=h("div",{class:"log gt-log"}), res=h("div",{class:"row small"}), cur=h("div",{class:"gt-cur"});
  cur.hidden=true;
  root.append(h("div",{class:"row"},sel,rootT), h("div",{class:"row"},inp), h("div",{class:"row"},bMM,bAB,bStep,bClr), res, h("div",{class:"gt-split"},h("div",{class:"gt-tree"},cur,svgW),log));
  let T, layout, events=[], ptr=0, mode=null;

  function parse(){ try{ T=JSON.parse(inp.value); }catch(e){ log.textContent="Could not parse the tree. Use nested arrays, e.g. [[3,12,8],[2,4,6]]"; return false; } return true; }
  function build(node, depth, path){ const isLeaf=typeof node==="number";
    return {leaf:isLeaf, v:isLeaf?node:null, depth, path, kids:isLeaf?[]:node.map((c,i)=>build(c,depth+1,path+String.fromCharCode(49+i))), val:null, pruned:false, seen:false, a:null, b:null}; }
  const typeOf=d=> ((rootT.value==="MAX")===(d%2===0))?"MAX":"MIN";
  function doLayout(n){ let leaves=[]; (function walk(x){ if(x.leaf||!x.kids.length) leaves.push(x); else x.kids.forEach(walk); })(n);
    const maxD=Math.max(...leaves.map(l=>l.depth)); const W=Math.max(520,leaves.length*64), H=90+maxD*96;
    leaves.forEach((l,i)=>{ l.x=(i+0.5)*W/leaves.length; });
    (function pos(x){ x.y=40+x.depth*96; if(!x.leaf){ x.kids.forEach(pos); x.x=(x.kids[0].x+x.kids[x.kids.length-1].x)/2; } })(n);
    return {W,H}; }
  function name(n){ return n.path===""?"root":"A"+n.path; }

  function minimax(n){ if(n.leaf){ n.val=n.v; n.seen=true; return n.v; }
    const t=typeOf(n.depth); const vals=n.kids.map(minimax); n.val=t==="MAX"?Math.max(...vals):Math.min(...vals); n.seen=true;
    events.push(`${name(n)} (${t}) = ${t.toLowerCase()}(${vals.join(", ")}) = ${n.val}`); return n.val; }

  function ab(n,alpha,beta){
    n.a=alpha; n.b=beta;
    if(n.leaf){ n.val=n.v; n.seen=true; events.push({n,msg:`leaf ${name(n)} = ${n.v}`}); return n.v; }
    const t=typeOf(n.depth); let v=t==="MAX"?-Infinity:Infinity;
    for(let i=0;i<n.kids.length;i++){
      const c=n.kids[i]; const cv=ab(c,alpha,beta);
      if(t==="MAX"){ v=Math.max(v,cv);
        if(v>=beta){ const pr=n.kids.slice(i+1); pr.forEach(markPruned); n.val=v; n.seen=true;
          events.push({n,val:v,msg:`${name(n)} (MAX): v = ${v} ≥ β = ${fmt(beta)} → MIN above will never allow this. PRUNE ${pr.map(name).join(", ")||"(nothing left)"}`}); return v; }
        alpha=Math.max(alpha,v); }
      else { v=Math.min(v,cv);
        if(v<=alpha){ const pr=n.kids.slice(i+1); pr.forEach(markPruned); n.val=v; n.seen=true;
          events.push({n,val:v,msg:`${name(n)} (MIN): v = ${v} ≤ α = ${fmt(alpha)} → MAX above already has ${fmt(alpha)}. PRUNE ${pr.map(name).join(", ")||"(nothing left)"}`}); return v; }
        beta=Math.min(beta,v); }
      events.push({n,msg:`${name(n)} (${t}): after ${name(c)} → v = ${v}, α = ${fmt(alpha)}, β = ${fmt(beta)}`});
    }
    n.val=v; n.seen=true; events.push({n,val:v,msg:`${name(n)} (${t}) returns ${v}`}); return v; }
  function markPruned(n){ n.pruned=true; n.kids.forEach(markPruned); }
  const fmt=x=>x===Infinity?"+∞":x===-Infinity?"−∞":x;

  function draw(showUpTo){
    const {W,H}=layout; let s=`<svg viewBox="0 0 ${W} ${H}" style="font-family:var(--font)">`;
    (function edges(n){ n.kids.forEach((c,i)=>{ const pr=c.pruned;
      s+=`<line x1="${n.x}" y1="${n.y+16}" x2="${c.x}" y2="${c.y-16}" stroke="${pr?"var(--bad)":"var(--line2)"}" stroke-width="1.6" ${pr?'stroke-dasharray="5 4"':""}/>`;
      s+=`<text x="${(n.x+c.x)/2+(c.x<n.x?-6:6)}" y="${(n.y+c.y)/2}" font-size="11" text-anchor="${c.x<n.x?"end":"start"}" fill="${pr?"var(--bad)":"var(--muted)"}">${name(c)}${pr?" ✕":""}</text>`; edges(c); }); })(T);
    (function nodes(n){
      if(n.leaf){ s+=`<rect x="${n.x-18}" y="${n.y-14}" width="36" height="28" rx="6" fill="${n.pruned?"var(--bad-soft)":n.seen?"var(--panel)":"var(--bg)"}" stroke="${n.pruned?"var(--bad)":"var(--line2)"}"/>
        <text x="${n.x}" y="${n.y+5}" text-anchor="middle" font-size="14" font-weight="600" fill="${n.pruned?"var(--bad)":"var(--ink)"}">${n.v}</text>`; }
      else { const t=typeOf(n.depth); const up=t==="MAX";
        const pts= up?`${n.x},${n.y-18} ${n.x-20},${n.y+14} ${n.x+20},${n.y+14}`:`${n.x},${n.y+18} ${n.x-20},${n.y-14} ${n.x+20},${n.y-14}`;
        s+=`<polygon points="${pts}" fill="${n.pruned?"var(--bad-soft)":up?"var(--accent-soft)":"var(--hl)"}" stroke="${up?"var(--accent)":"var(--warn)"}" stroke-width="1.5"/>`;
        if(n.val!=null && !n.pruned) s+=`<text x="${n.x}" y="${n.y+(up?9:2)}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${n.val}</text>`;
        if(n.depth===0) s+=`<text x="${n.x+28}" y="${n.y}" font-size="12" fill="var(--muted)">${t}</text>`;
        n.kids.forEach(nodes); }
    })(T);
    // level labels
    const maxD=Math.round((H-90)/96); for(let d=0; d<maxD; d++) s+=`<text x="6" y="${44+d*96}" font-size="11" fill="var(--muted)">${typeOf(d)}</text>`;
    s+="</svg>"; svgW.innerHTML=s;
  }
  function fresh(){ if(!parse()) return false; T=build(T,0,""); layout=doLayout(T); events=[]; ptr=0; res.innerHTML=""; log.textContent=""; cur.hidden=true; cur.textContent=""; draw(); return true; }
  function countLeaves(n){ return n.leaf?1:n.kids.reduce((a,c)=>a+countLeaves(c),0); }
  function countPrunedLeaves(n){ return n.leaf?(n.pruned?1:0):n.kids.reduce((a,c)=>a+countPrunedLeaves(c),0); }
  bMM.onclick=()=>{ if(!fresh()) return; const v=minimax(T); log.textContent=events.join("\n"); res.innerHTML=`<span class="pill">root value ${v}</span> <span class="pill">leaves evaluated ${countLeaves(T)}</span>`; draw(); };
  function runAB(){ if(!fresh()) return null; const v=ab(T,-Infinity,Infinity); return v; }
  bAB.onclick=()=>{ const v=runAB(); if(v==null) return; log.textContent=events.map(e=>e.msg).join("\n");
    const pr=[]; (function f(n){ n.kids.forEach(c=>{ if(c.pruned && !n.pruned) pr.push(name(c)); f(c); }); })(T);
    res.innerHTML=`<span class="pill">root value ${v}</span> <span class="pill">pruned branches: ${pr.join(", ")||"none"}</span> <span class="pill">leaves evaluated ${countLeaves(T)-countPrunedLeaves(T)} of ${countLeaves(T)}</span>`; draw(); };
  bStep.onclick=()=>{
    if(mode!=="step"){ const v=runAB(); if(v==null) return; mode="step"; const all=events.slice();
      // reset visual state, then replay
      (function rs(n){ n.seen=false; n.val=null; n._pr=n.pruned; n.pruned=false; n.kids.forEach(rs); })(T);
      bStep._ev=all; ptr=0; log.textContent=""; cur.hidden=true; draw(); }
    const all=bStep._ev; if(ptr>=all.length){ mode=null; return; }
    const e=all[ptr++]; e.n.seen=true; if(e.n.leaf) e.n.val=e.n.v; else if(e.val!=null) e.n.val=e.val;
    if(/PRUNE/.test(e.msg)) { (function mk(n){ if(n._pr) n.pruned=true; n.kids.forEach(mk); })(e.n); }
    log.querySelectorAll(".now").forEach(x=>x.classList.remove("now"));
    log.append(h("div",{class:"now"},e.msg)); log.scrollTop=log.scrollHeight;
    cur.hidden=false; cur.innerHTML=`<b>Step ${ptr} of ${all.length}:</b> `; cur.append(e.msg); draw();
    if(ptr>=all.length){ mode=null; res.innerHTML=`<span class="pill">done — root value ${T.val}</span>`; }
  };
  bClr.onclick=()=>{ mode=null; fresh(); };
  sel.onchange=()=>{ inp.value=PRESETS[sel.value]; mode=null; fresh(); };
  inp.onchange=rootT.onchange=()=>{ mode=null; fresh(); };
  inp.value=PRESETS[sel.value]; fresh();
  root.append(h("p",{class:"small muted"},"▲ = MAX node, ▼ = MIN node. Edit the nested array to enter any tree (left-to-right = order searched). Red dashed branches are pruned. Branch names follow the mock's convention: A1, A12, A123…"));
}
document.addEventListener("prep-ready",()=>document.querySelectorAll("[data-widget=gametree]").forEach(make));
})();
