/* Search visualiser: BFS, DFS, DLS, IDS, UCS, Greedy, A* on Romania (lecture map) or the A–O tree */
(function(){
const ROM_POS={Arad:[76,184],Zerind:[90,124],Oradea:[136,56],Sibiu:[256,234],Timisoara:[80,354],Lugoj:[194,414],Mehadia:[194,480],Dobreta:[190,540],Craiova:[320,560],"Rimnicu Vilcea":[296,300],Fagaras:[410,246],Pitesti:[424,360],Bucharest:[550,430],Giurgiu:[516,530],Urziceni:[636,396],Hirsova:[760,396],Eforie:[796,496],Vaslui:[716,250],Iasi:[670,144],Neamt:[560,104]};
const ROM_E=[["Arad","Zerind",75],["Arad","Sibiu",140],["Arad","Timisoara",118],["Zerind","Oradea",71],["Oradea","Sibiu",151],["Timisoara","Lugoj",111],["Lugoj","Mehadia",70],["Mehadia","Dobreta",75],["Dobreta","Craiova",120],["Sibiu","Fagaras",99],["Sibiu","Rimnicu Vilcea",80],["Rimnicu Vilcea","Pitesti",97],["Rimnicu Vilcea","Craiova",146],["Craiova","Pitesti",138],["Fagaras","Bucharest",211],["Pitesti","Bucharest",101],["Bucharest","Giurgiu",90],["Bucharest","Urziceni",85],["Urziceni","Hirsova",98],["Hirsova","Eforie",86],["Urziceni","Vaslui",142],["Vaslui","Iasi",92],["Iasi","Neamt",87]];
const SLD={Arad:366,Bucharest:0,Craiova:160,Dobreta:242,Eforie:161,Fagaras:178,Giurgiu:77,Hirsova:151,Iasi:226,Lugoj:244,Mehadia:241,Neamt:234,Oradea:380,Pitesti:98,"Rimnicu Vilcea":193,Sibiu:253,Timisoara:329,Urziceni:80,Vaslui:199,Zerind:374};
// A–O binary tree from the BFS/DFS/IDS slides
const T_LET="ABCDEFGHIJKLMNO".split("");
const TREE_POS={}; const TREE_E=[];
T_LET.forEach((c,i)=>{ const lvl=Math.floor(Math.log2(i+1)); const idx=i+1-2**lvl; const n=2**lvl; TREE_POS[c]=[ (idx+0.5)*840/n, 50+lvl*120 ]; if(i>0) TREE_E.push([T_LET[Math.floor((i-1)/2)],c,1]); });

function build(edges, directed){ const adj={}; edges.forEach(([a,b,c])=>{ (adj[a]=adj[a]||[]).push([b,c]); if(!directed)(adj[b]=adj[b]||[]).push([a,c]); adj[b]=adj[b]||[]; });
  for(const k in adj) adj[k].sort((x,y)=>x[0].localeCompare(y[0])); return adj; }

function makeVis(root){
  const S={graph:"romania",alg:"astar",mode:"tree",start:"Arad",goal:"Bucharest",limit:2};
  const ctr=h("div",{class:"row"});
  const selG=h("select",{},h("option",{value:"romania"},"Romania map"),h("option",{value:"tree"},"A–O tree (lecture)"));
  const selA=h("select",{},...[["bfs","Breadth-first (FIFO)"],["dfs","Depth-first (LIFO)"],["dls","Depth-limited"],["ids","Iterative deepening"],["ucs","Uniform-cost (lowest g)"],["greedy","Greedy best-first (lowest h)"],["astar","A* (lowest f = g + h)"]].map(([v,t])=>h("option",{value:v},t)));
  const selM=h("select",{},h("option",{value:"tree"},"Tree search (as in slides)"),h("option",{value:"graph"},"Graph search (closed set)"));
  const selS=h("select"), selGoal=h("select"); const limI=h("input",{type:"number",value:2,min:0,style:"width:64px"});
  const bStep=h("button",{class:"primary"},"Step"), bRun=h("button",{},"Run to end"), bReset=h("button",{},"Reset");
  ctr.append(selG,selA,selM);
  const ctr2=h("div",{class:"row"},"Start ",selS," Goal ",selGoal,h("span",{class:"lim"}," Limit ",limI),bStep,bRun,bReset);
  const svgWrap=h("div"); const info=h("div",{class:"row small"}); const log=h("div",{class:"log"});
  root.append(ctr,ctr2,svgWrap,info,log);

  let G, POS, H, run;
  function setGraph(){
    if(S.graph==="romania"){ G=build(ROM_E); POS=ROM_POS; H=SLD; }
    else { G=build(TREE_E,true); POS=TREE_POS; H=null; }
    const names=Object.keys(POS).sort((a,b)=>S.graph==="tree"?0:a.localeCompare(b));
    selS.innerHTML=""; selGoal.innerHTML="";
    names.forEach(n=>{selS.append(h("option",{value:n},n)); selGoal.append(h("option",{value:n},n));});
    if(S.graph==="romania"){ if(!POS[S.start]) S.start="Arad"; if(!POS[S.goal]) S.goal="Bucharest"; }
    else { S.start="A"; if(!POS[S.goal]) S.goal="M"; }
    selS.value=S.start; selGoal.value=S.goal;
    [...selA.options].forEach(o=>o.disabled = (S.graph==="tree" && (o.value==="greedy"||o.value==="astar")));
    if(S.graph==="tree" && (S.alg==="greedy"||S.alg==="astar")){ S.alg="bfs"; selA.value="bfs"; }
    reset();
  }
  const hval=n=> S.graph==="romania" ? (S.goal==="Bucharest"? SLD[n] : null) : 0;

  function reset(){
    S.start=selS.value; S.goal=selGoal.value; S.alg=selA.value; S.mode=selM.value; S.limit=+limI.value||0;
    ctr2.querySelector(".lim").style.display=(S.alg==="dls")?"":"none";
    const n0={s:S.start,g:0,d:0,path:[S.start]};
    run={fringe:[n0],closed:new Set(),expanded:[],done:false,found:null,step:0,ids:0,cutoff:false,lines:[]};
    if(S.alg==="ids"){ run.ids=0; run.limit=0; run.lines.push("— Iteration with depth limit 0 —"); }
    if((S.alg==="greedy"||S.alg==="astar") && hval(S.start)==null){ run.lines.push("Note: straight-line distances are only given TO BUCHAREST, so set the goal to Bucharest for Greedy / A*."); run.done=true; }
    log.textContent=""; draw(); writeLog();
  }
  const key=n=>{ if(S.alg==="ucs") return n.g; if(S.alg==="greedy") return hval(n.s); if(S.alg==="astar") return n.g+hval(n.s); return 0; };
  const lab=n=>{ const hv=hval(n.s); if(S.alg==="astar") return `${n.s}(${n.g}+${hv}=${n.g+hv})`; if(S.alg==="greedy") return `${n.s}(h=${hv})`; if(S.alg==="ucs") return `${n.s}(g=${n.g})`; return n.s; };

  function step(){
    if(run.done) return;
    const lim = S.alg==="dls"?S.limit : S.alg==="ids"?run.limit : Infinity;
    if(!run.fringe.length){
      if(S.alg==="ids" && run.cutoff && run.limit<20){ run.limit++; run.cutoff=false; run.closed=new Set(); run.fringe=[{s:S.start,g:0,d:0,path:[S.start]}]; run.expanded=[]; run.lines.push(`— Fringe empty with cutoff → restart with depth limit ${run.limit} —`); draw(); writeLog(); return; }
      run.done=true; run.lines.push(run.cutoff?"FAILURE (cutoff): goal not within the depth limit.":"FAILURE: fringe empty, no solution."); writeLog(); draw(); return;
    }
    // choose
    let i=0;
    if(["ucs","greedy","astar"].includes(S.alg)){ let best=Infinity; run.fringe.forEach((n,j)=>{ const k=key(n); if(k<best){best=k;i=j;} }); }
    const n=run.fringe.splice(i,1)[0];
    run.step++;
    if(S.mode==="graph" && run.closed.has(n.s)){ run.lines.push(`${run.step}. ${n.s} already expanded → skip (graph search)`); draw(); writeLog(); return; }
    run.expanded.push(n.s);
    if(n.s===S.goal){ run.done=true; run.found=n; run.lines.push(`${run.step}. Choose ${lab(n)} → GOAL. Path: ${n.path.join(" → ")}   cost ${n.g}`); draw(); writeLog(); return; }
    run.closed.add(n.s);
    let kids=[];
    if(n.d>=lim){ run.cutoff=true; }
    else kids=(G[n.s]||[]).map(([c,w])=>({s:c,g:n.g+w,d:n.d+1,path:[...n.path,c]})).filter(k=>S.mode==="graph"?!run.closed.has(k.s):true);
    if(S.alg==="dfs"||S.alg==="dls"||S.alg==="ids") run.fringe=[...kids,...run.fringe]; else run.fringe=[...run.fringe,...kids];
    run.lines.push(`${run.step}. Expand ${lab(n)}${n.d>=lim?"  [depth limit reached: no successors]":""}\n   fringe = [${run.fringe.map(lab).join(", ")}]`);
    if(run.step>400){ run.done=true; run.lines.push("Stopped after 400 steps — tree search is looping (try graph search). This is why DFS is NOT complete in spaces with loops."); }
    draw(); writeLog();
  }
  function writeLog(){ log.textContent=run.lines.join("\n"); log.scrollTop=log.scrollHeight;
    info.innerHTML=`<span class="pill">expanded ${run.expanded.length}</span> <span class="pill">fringe ${run.fringe.length}</span>`+(run.found?` <span class="pill" style="color:var(--ok)">path cost ${run.found.g}</span>`:""); }

  function draw(){
    const W=S.graph==="romania"?860:840, Hh=S.graph==="romania"?600:540;
    const inF=new Set(run.fringe.map(n=>n.s)); const exp=new Set(run.expanded);
    const pathSet=new Set(); if(run.found){ const p=run.found.path; for(let i=0;i<p.length-1;i++) pathSet.add(p[i]+"|"+p[i+1]); }
    let s=`<svg viewBox="0 0 ${W} ${Hh}" style="font-family:var(--font)">`;
    const edges=S.graph==="romania"?ROM_E:TREE_E;
    edges.forEach(([a,b,c])=>{ const [x1,y1]=POS[a],[x2,y2]=POS[b]; const on=pathSet.has(a+"|"+b)||pathSet.has(b+"|"+a);
      s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${on?"var(--ok)":"var(--line2)"}" stroke-width="${on?4:1.6}"/>`;
      if(S.graph==="romania") s+=`<text x="${(x1+x2)/2+4}" y="${(y1+y2)/2-4}" font-size="13" fill="var(--muted)">${c}</text>`; });
    for(const [n,[x,y]] of Object.entries(POS)){
      const st = n===S.goal?"goal": exp.has(n)?"exp": inF.has(n)?"fr":"";
      const fill={goal:"var(--ok-soft)",exp:"var(--ink)",fr:"var(--hl)","":"var(--panel)"}[st];
      const strokeC={goal:"var(--ok)",exp:"var(--ink)",fr:"var(--warn)","":"var(--line2)"}[st];
      s+=`<circle cx="${x}" cy="${y}" r="${S.graph==="tree"?18:9}" fill="${fill}" stroke="${strokeC}" stroke-width="2"/>`;
      if(S.graph==="tree") s+=`<text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="600" fill="${st==="exp"?"var(--bg)":"var(--ink)"}">${n}</text>`;
      else { s+=`<text x="${x+12}" y="${y-10}" font-size="14" font-weight="600" fill="var(--ink)">${n}</text>`;
        if(SLD[n]!=null && S.goal==="Bucharest") s+=`<text x="${x+12}" y="${y+18}" font-size="12" fill="var(--muted)">h=${SLD[n]}</text>`; }
    }
    s+=`</svg>`; svgWrap.innerHTML=s;
  }
  selG.onchange=()=>{S.graph=selG.value; setGraph();};
  [selA,selM,selS,selGoal,limI].forEach(e=>e.onchange=reset);
  bStep.onclick=step; bReset.onclick=reset; bRun.onclick=()=>{ let k=0; while(!run.done && k++<500) step(); };
  selA.value=S.alg; setGraph();
  root.append(h("p",{class:"small muted"},"Legend: dark = expanded, amber = in the fringe, green = goal / final path. Children are generated in alphabetical order (the usual textbook convention). The goal test happens when a node is chosen for expansion, as in the lecture pseudocode."));
}
document.addEventListener("prep-ready",()=>document.querySelectorAll("[data-widget=search]").forEach(makeVis));
})();
