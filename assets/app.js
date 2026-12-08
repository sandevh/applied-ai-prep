/* ============ Applied AI Prep — shell, progress & quiz engine ============ */
window.QB = window.QB || [];

const PAGES = [
  {grp:"Start"},
  {id:"home", href:"index.html", t:"Overview", n:"·"},
  {id:"w00", href:"w00.html", t:"Maths toolkit", wk:0},
  {id:"ideas", href:"ideas.html", t:"Big ideas", n:"★"},
  {grp:"Weeks"},
  {id:"w01", href:"w01.html", t:"Intro & History of AI", wk:1},
  {id:"w02", href:"w02.html", t:"Search", wk:2},
  {id:"w03", href:"w03.html", t:"Adversarial Games", wk:3},
  {id:"w04", href:"w04.html", t:"Agents & Environments", wk:4},
  {id:"w05", href:"w05.html", t:"Logic & Knowledge Rep.", wk:5},
  {id:"w07", href:"w07.html", t:"Machine Learning", wk:7},
  {id:"w08", href:"w08.html", t:"Neural Networks", wk:8},
  {id:"w09", href:"w09.html", t:"Deep Learning & Vision", wk:9},
  {id:"w10", href:"w10.html", t:"Generative AI & LLMs", wk:10},
  {id:"w11", href:"w11.html", t:"Reinforcement Learning", wk:11},
  {grp:"Exam practice"},
  {id:"rev", href:"revision.html", t:"Quick revision", n:"R"},
  {id:"mocks", href:"mocks.html", t:"Mock Tests 1 & 2", n:"M"},
  {id:"past", href:"past-papers.html", t:"Past papers", n:"P"},
  {id:"practice", href:"practice.html", t:"Question bank", n:"Q"},
  {id:"cheat", href:"cheatsheet.html", t:"Cheat sheet", n:"C"},
];

/* Quick revision chapters: one sidebar entry (like Past papers) that opens into this list on any revision page. */
const REVS = [
  {id:"rev", href:"revision.html", t:"Start here", n:"R"},
  {id:"r00", href:"w00-rev.html", t:"Maths you need", n:"00"},
  {id:"r01", href:"w01-rev.html", t:"Intro & History of AI", n:"01"},
  {id:"r02", href:"w02-rev.html", t:"Search", n:"02"},
  {id:"r03", href:"w03-rev.html", t:"Adversarial Games", n:"03"},
  {id:"r04", href:"w04-rev.html", t:"Agents & Environments", n:"04"},
  {id:"r05", href:"w05-rev.html", t:"Logic", n:"05"},
  {id:"r07", href:"w07-rev.html", t:"Machine Learning", n:"07"},
  {id:"r08", href:"w08-rev.html", t:"Neural Networks", n:"08"},
  {id:"r09", href:"w09-rev.html", t:"Deep Learning & Vision", n:"09"},
  {id:"r10", href:"w10-rev.html", t:"Generative AI & LLMs", n:"10"},
  {id:"r11", href:"w11-rev.html", t:"Reinforcement Learning", n:"11"},
];
const isRevPage = p => p==="rev" || /^r\d\d$/.test(p);

/* Weeks rebuilt as short lessons. The sidebar lists these under the week instead of the page's headings. */
const LESSONS = {
  w00: [
    {href:"w00-1.html", t:"Negative numbers & order of operations"},
    {href:"w00-2.html", t:"Reading the symbols, and Σ"},
    {href:"w00-3.html", t:"Powers, functions, max & argmax"},
    {href:"w00-4.html", t:"The number e, sigmoid & softmax"},
    {href:"w00-5.html", t:"ln, log₂, cross-entropy & entropy"},
    {href:"w00-6.html", t:"Slopes & gradient descent"},
    {href:"w00-7.html", t:"The chain rule"},
    {href:"w00-8.html", t:"Vectors, dot products & counting"},
    {href:"w00-9.html", t:"Probability, averages & proportions"},
    {href:"w00-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w02: [
    {href:"w02-1.html", t:"What is a search problem?"},
    {href:"w02-2.html", t:"The to-do list and breadth-first search"},
    {href:"w02-3.html", t:"Depth-first search, and getting stuck in loops"},
    {href:"w02-4.html", t:"How good is an algorithm?"},
    {href:"w02-5.html", t:"Depth limits and iterative deepening"},
    {href:"w02-6.html", t:"Uniform-cost search"},
    {href:"w02-7.html", t:"Heuristics and greedy best-first search"},
    {href:"w02-8.html", t:"A* search"},
    {href:"w02-9.html", t:"Admissible heuristics: why A* is optimal"},
    {href:"w02-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w03: [
    {href:"w03-1.html", t:"Games are a different kind of search"},
    {href:"w03-2.html", t:"Minimax: assume the opponent plays perfectly"},
    {href:"w03-3.html", t:"Deeper trees, and the cost of minimax"},
    {href:"w03-4.html", t:"Alpha-beta pruning: skipping work that can't matter"},
    {href:"w03-5.html", t:"Alpha and beta in full"},
    {href:"w03-6.html", t:"Cut-offs and evaluation functions"},
    {href:"w03-7.html", t:"Dice and hidden cards"},
    {href:"w03-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w04: [
    {href:"w04-1.html", t:"Sense, decide, act"},
    {href:"w04-2.html", t:"Doing the right thing"},
    {href:"w04-3.html", t:"PEAS: describing the job"},
    {href:"w04-4.html", t:"How hard is the agent's world?"},
    {href:"w04-5.html", t:"Five kinds of agent"},
    {href:"w04-6.html", t:"Writing a problem down"},
    {href:"w04-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w05: [
    {href:"w05-1.html", t:"Facts a computer can reason with"},
    {href:"w05-2.html", t:"If… then: the arrow that confuses everyone"},
    {href:"w05-3.html", t:"Entailment, validity and satisfiability"},
    {href:"w05-4.html", t:"Rewriting sentences"},
    {href:"w05-5.html", t:"Converting to CNF step by step"},
    {href:"w05-6.html", t:"Resolution: proof by contradiction"},
    {href:"w05-7.html", t:"Chaining and Prolog"},
    {href:"w05-8.html", t:"First-order logic"},
    {href:"w05-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w07: [
    {href:"w07-1.html", t:"What machine learning is"},
    {href:"w07-2.html", t:"Getting the data ready"},
    {href:"w07-3.html", t:"Split, scale, and don't leak"},
    {href:"w07-4.html", t:"Fitting a straight line"},
    {href:"w07-5.html", t:"Finding the best line"},
    {href:"w07-6.html", t:"Decision trees and Gini"},
    {href:"w07-7.html", t:"Entropy, and when to stop"},
    {href:"w07-8.html", t:"Distance and nearest neighbours"},
    {href:"w07-9.html", t:"Finding groups with k-means"},
    {href:"w07-10.html", t:"Reading a confusion matrix"},
    {href:"w07-11.html", t:"Precision, recall and F1"},
    {href:"w07-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w08: [
    {href:"w08-1.html", t:"One neuron makes a decision"},
    {href:"w08-2.html", t:"Learning from a mistake"},
    {href:"w08-3.html", t:"What one neuron can't do"},
    {href:"w08-4.html", t:"Layers of neurons"},
    {href:"w08-5.html", t:"Activation functions & softmax"},
    {href:"w08-6.html", t:"How a network learns"},
    {href:"w08-7.html", t:"Training well, testing honestly"},
    {href:"w08-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w09: [
    {href:"w09-1.html", t:"An image is a grid of numbers"},
    {href:"w09-2.html", t:"Features, and why hand-made ones failed"},
    {href:"w09-3.html", t:"Convolution by hand"},
    {href:"w09-4.html", t:"Reading feature maps"},
    {href:"w09-5.html", t:"From convolution to a CNN layer"},
    {href:"w09-6.html", t:"Stride, padding and output size"},
    {href:"w09-7.html", t:"ReLU and pooling"},
    {href:"w09-8.html", t:"A whole CNN, and how it learns"},
    {href:"w09-9.html", t:"Famous CNNs"},
    {href:"w09-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w10: [
    {href:"w10-1.html", t:"One token at a time"},
    {href:"w10-2.html", t:"Same question, different answers"},
    {href:"w10-3.html", t:"Cutting text into tokens"},
    {href:"w10-4.html", t:"Embeddings: giving tokens meaning"},
    {href:"w10-5.html", t:"Attention and the transformer"},
    {href:"w10-6.html", t:"How an LLM learns"},
    {href:"w10-7.html", t:"Using LLMs critically"},
    {href:"w10-8.html", t:"Generating images, and the risks"},
    {href:"w10-practice.html", t:"Practice & exam questions", practice:true},
  ],
  w11: [
    {href:"w11-1.html", t:"Learning from rewards"},
    {href:"w11-2.html", t:"Adding up the future"},
    {href:"w11-3.html", t:"Values and the Bellman idea"},
    {href:"w11-4.html", t:"Q-learning: one update by hand"},
    {href:"w11-5.html", t:"Watching values spread"},
    {href:"w11-6.html", t:"Explore or exploit?"},
    {href:"w11-7.html", t:"Value iteration and SARSA"},
    {href:"w11-8.html", t:"When rewards go wrong"},
    {href:"w11-practice.html", t:"Practice & exam questions", practice:true},
  ],
};
window.LESSONS = LESSONS;

/* ---------- two ways to study: interactive lessons or textbook chapters ----------
   The original long chapters live on as wXX-book.html. The choice is remembered in this browser,
   and any page opened in the "wrong" version is sent to its equivalent in the chosen one.
   (The quick revision chapters, wXX-rev.html, are a separate section and are never redirected.) */
const MODE_KEY = "aaiprep_mode";
const BOOK = new Set(["w00","w02","w03","w04","w05","w07","w08","w09","w10","w11","ideas"]);
/* which textbook section each lesson covers: {week: {lessonNumber: "anchor", ...}} (first anchor = where the lesson starts) */
const LESSON_ANCHORS = {
  w00: {1:"arithmetic", 2:"notation", 3:"powers", 4:"exp-log", 5:"exp-log", 6:"slope", 7:"chain", 8:"vectors", 9:"probability"},
  w02: {1:"problem",2:"fringe",3:"dfs",4:"judging",5:"dls-ids",6:"ucs",7:"heuristics",8:"astar",9:"admissible"},
  w03: {1:"why",2:"minimax",3:"minimax",4:"alphabeta",5:"alphabeta",6:"limits",7:"chance"},
  w10: {1:"genai", 2:"nexttoken", 3:"tokens", 4:"embeddings", 5:"attention", 6:"training", 7:"prompting", 8:"images"},
  w11: {1:"loop", 2:"return", 3:"mdp", 4:"qlearning", 5:"qtable", 6:"explore", 7:"valueiter", 8:"rewards"},
  w04: {1:"agents", 2:"rationality", 3:"peas", 4:"envtypes", 5:"agenttypes", 6:"problems"},
  w05: {1:"kr", 2:"prop", 3:"basics", 4:"equiv", 5:"cnf", 6:"resolution", 7:"chaining", 8:"fol"},
  w07: {1:"foundations", 2:"pipeline", 3:"pipeline", 4:"linreg", 5:"gd", 6:"trees", 7:"trees", 8:"eval", 9:"unsupervised", 10:"eval", 11:"eval"},
  w09: {1:"images", 2:"features", 3:"convolution", 4:"convolution", 5:"cnn", 6:"cnn", 7:"relu-pool", 8:"architecture", 9:"history"},
  w08: {1:"motivation", 2:"learning", 3:"limits", 4:"mlp", 5:"activation", 6:"training", 7:"problems"},
};
/* textbook anchors that map to a lesson other than the obvious one */
const ANCHOR_LESSON = {
  w00: {"exam-skills":1, sigma:2, "logic-sets":2, functions:3, partial:6, grids:8, stats:9, summary:9, quiz:"practice"},
  w02: {tree:1, bfs:2, graph:3, compare:6, greedy:7, summary:9, check:9, visualiser:"practice", quiz:"practice"},
  w03: {types:1, formal:1, tool:5, imperfect:7, summary:7, check:7, quiz:"practice"},
  w10: {nexttoken:1, position:4, hallucination:7, ethics:8, summary:"practice", check:"practice", quiz:"practice"},
  w11: {values:3, worked2:4, sarsa:7, connections:8, summary:"practice", check:"practice", quiz:"practice"},
  w04: {trends:6, summary:"practice", check:"practice", quiz:"practice"},
  w05: {prolog:7, proscons:8, summary:"practice", check:"practice", quiz:"practice"},
  w07: {types:1, rl:1, eval:10, check:"practice", quiz:"practice"},
  w09: {"why-dl":2, hierarchy:8, check:"practice", quiz:"practice"},
  w08: {perceptron:1, bp:6, evaluation:7, summary:7, check:"practice", quiz:"practice"},
};
function getMode(){ try{ return localStorage.getItem(MODE_KEY); }catch(e){ return null; } }
function setMode(m){ try{ localStorage.setItem(MODE_KEY, m); }catch(e){} }
function lessonForAnchor(id, anchor){
  const extra=(ANCHOR_LESSON[id]||{})[anchor]; if(extra!=null) return extra;
  const la=LESSON_ANCHORS[id]||{}; for(const [n,a] of Object.entries(la)) if(a===anchor) return +n;
  return null;
}
/* the same place in the other version, or null if this page has only one version */
function equivalentPage(file, hash, mode){
  const m=/^(w\d\d|ideas)(?:-(\d+|practice|book))?\.html$/.exec(file);
  if(!m || !BOOK.has(m[1])) return null;
  const id=m[1], suf=m[2];
  if(suf==="practice") return null;                       // practice works in both versions
  if(mode==="book"){
    if(suf==="book") return null;
    if(suf && /^\d+$/.test(suf)){ const a=(LESSON_ANCHORS[id]||{})[suf]; return `${id}-book.html${a?"#"+a:""}`; }
    return `${id}-book.html${hash||""}`;
  }
  if(mode==="lessons"){
    if(suf!=="book") return null;
    if(id==="ideas") return `ideas.html${hash||""}`;         // the course map keeps the same section ids
    const n=hash?lessonForAnchor(id, hash.slice(1)):null;
    if(n==="practice") return `${id}-practice.html`;
    return n?`${id}-${n}.html`:`${id}.html`;
  }
  return null;
}
(function redirectToChosenMode(){
  const mode=getMode(); if(!mode) return;
  const file=location.pathname.split("/").pop()||"index.html";
  const t=equivalentPage(file, location.hash, mode);
  if(t) location.replace(t);
})();
function modeHref(href){
  const mode=getMode()||"lessons";
  const [file,hash]=href.split("#");
  return equivalentPage(file, hash?"#"+hash:"", mode) || href;
}
function switchMode(to){
  setMode(to);
  const file=location.pathname.split("/").pop()||"index.html";
  const t=equivalentPage(file, location.hash, to);
  if(t) location.href=t; else location.reload();
}
window.getMode=getMode; window.setMode=setMode; window.switchMode=switchMode; window.modeHref=modeHref;

function lessonDone(href){
  try{ const s=JSON.parse(localStorage.getItem("aaiprep_lessons_v1"))||{}; return !!(s[href.replace(".html","")]||{}).done; }catch(e){ return false; }
}
window.lessonDone = lessonDone;

/* ---------- storage (safe) ---------- */
const Store = {
  k: "aaiprep_v1",
  get(){ try{ return JSON.parse(localStorage.getItem(this.k)) || {q:{}, tot:{}, done:{}}; }catch(e){ return {q:{}, tot:{}, done:{}}; } },
  set(s){ try{ localStorage.setItem(this.k, JSON.stringify(s)); }catch(e){} },
  upd(fn){ const s=this.get(); s.q=s.q||{}; s.tot=s.tot||{}; s.done=s.done||{}; fn(s); this.set(s); }
};

/* ---------- tiny DOM helper ---------- */
function h(tag, attrs={}, ...kids){
  const e=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs||{})){
    if(k==="class") e.className=v;
    else if(k==="html") e.innerHTML=v;
    else if(k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if(v!==false && v!=null) e.setAttribute(k, v===true?"":v);
  }
  for(const c of kids.flat()){ if(c==null) continue; e.append(c.nodeType?c:document.createTextNode(c)); }
  return e;
}
window.h = h;

/* ---------- theme ---------- */
(function(){ try{ const t=localStorage.getItem("aaiprep_theme"); if(t) document.documentElement.dataset.theme=t; }catch(e){} })();
function toggleTheme(){
  const cur=document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  const nx= cur==="dark"?"light":"dark";
  document.documentElement.dataset.theme=nx;
  try{ localStorage.setItem("aaiprep_theme", nx);}catch(e){}
}

/* ---------- progress helpers ---------- */
function weekStats(wk){
  const s=Store.get(); let c=0, a=0;
  for(const [id,v] of Object.entries(s.q||{})){
    if(id.startsWith("w"+wk+"-")){ a++; if(v==="c") c++; }
  }
  return {correct:c, answered:a, total:(s.tot||{})["w"+wk]||0};
}

/* ---------- sidebar ---------- */
function buildNav(){
  const page=document.body.dataset.page;
  const isBook=document.body.dataset.mode==="book";
  const side=h("nav",{id:"sidebar"},
    h("div",{class:"brand"},"Applied AI"),
    h("div",{class:"sub"},"6COSC020W · exam study guide"));
  for(const p of PAGES){
    if(p.grp){ side.append(h("div",{class:"grp"},p.grp)); continue; }
    let pct="";
    if(p.wk!=null){ const st=weekStats(p.wk); if(st.total) pct=`${st.correct}/${st.total}`; }
    const num=p.wk!=null?String(p.wk).padStart(2,"0"):(p.n||"·");
    const open=p.id===page || (p.id==="rev" && isRevPage(page));
    const a=h("a",{class:"nav"+(open?" active":""),href:modeHref(p.href)}, h("span",{class:"num"},num), h("span",{class:"lbl"},p.t), h("span",{class:"pct"},pct));
    side.append(a);
    if(p.id==="rev" && open){
      const toc=h("div",{class:"toc revtoc"});
      REVS.forEach(r=>{
        toc.append(h("a",{href:r.href,class:r.id===page?"on":""},h("span",{class:"ck"},r.n),r.t));
        if(r.id===page){
          const sub=h("div",{class:"toc2"});
          document.querySelectorAll("main h2[id]").forEach(x=>sub.append(h("a",{href:"#"+x.id},x.dataset.short||x.textContent)));
          toc.append(sub);
        }
      });
      side.append(toc);
    } else if(p.id===page){
      const toc=h("div",{class:"toc"});
      if(LESSONS[page] && !isBook){
        const here=location.pathname.split("/").pop()||"index.html";
        LESSONS[page].forEach((l,i)=>toc.append(h("a",{href:l.href,class:l.href===here?"on":""},
          h("span",{class:"ck"},lessonDone(l.href)?"✓":(l.practice?"◆":String(i+1))), l.t)));
      } else {
        document.querySelectorAll("main h2[id]").forEach(x=>toc.append(h("a",{href:"#"+x.id},x.dataset.short||x.textContent)));
        if(isBook && LESSONS[page]) toc.append(h("a",{href:page+"-practice.html"},h("span",{class:"ck"},"◆"),"Practice (fresh numbers)"));
      }
      side.append(toc);
    }
  }
  const cur=getMode()||"lessons";
  side.append(h("div",{class:"modesw"},
    h("span",{class:"small muted"},"Studying with"),
    h("div",{class:"seg"},
      h("button",{class:cur==="lessons"?"on":"",onclick:()=>cur!=="lessons"&&switchMode("lessons"),title:"Short step-by-step lessons with questions"},"Lessons"),
      h("button",{class:cur==="book"?"on":"",onclick:()=>cur!=="book"&&switchMode("book"),title:"Full textbook-style chapters"},"Textbook"))));
  side.append(h("div",{class:"tools"},
    h("button",{onclick:toggleTheme,title:"Toggle dark mode"},"Theme")));
  document.body.prepend(side);
  const mb=h("button",{id:"menuBtn",onclick:()=>document.body.classList.toggle("nav-open")},"Menu");
  document.body.prepend(mb);
  side.addEventListener("click",e=>{ if(e.target.closest("a")) document.body.classList.remove("nav-open"); });
  // Each page rebuilds the sidebar, so keep its scroll position between pages, and make sure the current page's entry is visible.
  const NAV_SCROLL="aaiprep_navscroll";
  const saved=sessionStorage.getItem(NAV_SCROLL);
  if(saved!==null) side.scrollTop=+saved;
  const here=side.querySelector(".toc a.on")||side.querySelector("a.nav.active");
  if(here){ const r=here.getBoundingClientRect(), s=side.getBoundingClientRect(); if(r.top<s.top||r.bottom>s.bottom) side.scrollTop+=r.top-s.top-s.height/2; }
  addEventListener("pagehide",()=>sessionStorage.setItem(NAV_SCROLL,side.scrollTop));
}

/* ---------- auto ids for h2 ---------- */
function slugify(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,50); }
function ensureIds(){ document.querySelectorAll("main h2").forEach(x=>{ if(!x.id) x.id=slugify(x.textContent); }); }

/* ---------- pager ---------- */
function buildPager(){
  if(document.body.dataset.lesson) return; // lessons have their own "Next" link
  const page=document.body.dataset.page; const list=isRevPage(page)?REVS:PAGES.filter(p=>p.id);
  const i=list.findIndex(p=>p.id===page); if(i<0) return;
  const main=document.querySelector("main .wrap")||document.querySelector("main");
  const pg=h("div",{class:"pager"});
  if(i>0) pg.append(h("a",{class:"card",href:list[i-1].href},h("div",{class:"n"},"← Previous"),h("div",{},list[i-1].t))); else pg.append(h("span"));
  if(i<list.length-1) pg.append(h("a",{class:"card",href:list[i+1].href,style:"text-align:right"},h("div",{class:"n"},"Next →"),h("div",{},list[i+1].t)));
  main.append(pg);
}

/* ---------- explanations: per-week override files (assets/x-*.js) + automatic review link ---------- */
window.EXPL = window.EXPL || {};
function explainOf(q){
  let e = window.EXPL[q.id] || q.explain || "";
  if(q.week!=null && !/class="review"/.test(e)){
    const pg="w"+String(q.week).padStart(2,"0")+".html";
    e += `<p class="review">Review: <a href="${pg}">${q.week===0?"Maths toolkit":"Week "+q.week+" chapter"}</a></p>`;
  }
  return e;
}
window.explainOf = explainOf;

/* =================== QUESTION FIGURES =================== */
/* q.fig specs (drawn as theme-aware SVG):
   {type:"gametree", tree:[[3,12,8],[2,4,6]], root:"MAX"}   arrays alternate MAX/MIN from the root;
        a chance node is {p:[0.7,0.3], c:[child, child], next:"MIN"}
   {type:"tree", levels:[["A"],["B","C"],…], hl:["K"]}       complete binary tree with labels
   {type:"graph", nodes:{S:[x,y],…}, edges:[["S","A",1],…], h:{S:7,…}, hpos:{A:[dx,dy,"start"]}}
   {type:"grids", items:[{label, m:[[…]], blocks:2, rows:[…], cols:[…], hl:[[r,c],…]} | {op:"×"}]}
   {type:"neuron", x:[…], w:[…], b:0.6, act:"step: 1 if z > 0"}
   {type:"mlp", x:[…], hidden:[{w:[…], b, act}], out:{w:[…], b, act}}                                  */
const QF=(function(){
  const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const num=v=>typeof v==="number"?String(v).replace("-","−"):esc(v);
  const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||13}" fill="${o.f||"var(--ink)"}" text-anchor="${o.a||"middle"}"${o.w?` font-weight="${o.w}"`:""}${o.halo?` paint-order="stroke" stroke="var(--panel)" stroke-width="4" stroke-linejoin="round"`:""}>${t}</text>`;
  const svg=(w,h,body,max)=>`<svg viewBox="0 0 ${w} ${h}" style="max-width:${max||w}px;min-width:${Math.round(Math.min(w,560)*0.8)}px;width:100%;height:auto;font-family:var(--font)" role="img"><defs><marker id="qfa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink2)"/></marker></defs>${body}</svg>`;
  function gametree(f){
    let leaves=0; const DY=72, LW=46;
    function build(n,type,path,depth){
      if(typeof n==="number") return {leaf:true,v:n,path,depth,x:30+(leaves++)*LW+LW/2};
      if(Array.isArray(n)){ const kids=n.map((c,i)=>build(c,type==="MAX"?"MIN":"MAX",path+(i+1),depth+1)); return {type,kids,path,depth}; }
      const kids=n.c.map((c,i)=>build(c,n.next||"MIN",path+(i+1),depth+1)); return {type:"CH",p:n.p,kids,path,depth};
    }
    const root=build(f.tree,f.root||"MAX","",0);
    (function pos(n){ if(!n.leaf){ n.kids.forEach(pos); n.x=(n.kids[0].x+n.kids[n.kids.length-1].x)/2; } n.y=24+n.depth*DY; })(root);
    let maxD=0,out=""; (function md(n){ maxD=Math.max(maxD,n.depth); if(!n.leaf) n.kids.forEach(md); })(root);
    (function draw(n){
      if(n.leaf) return;
      n.kids.forEach((c,i)=>{ const y2=c.leaf?c.y-14:c.y-12; out+=`<line x1="${n.x}" y1="${n.y+12}" x2="${c.x}" y2="${y2}" stroke="var(--ink2)" stroke-width="1.3"/>`;
        if(n.type==="CH") out+=T((n.x+c.x)/2+(c.x<n.x?-10:10),(n.y+y2)/2+4,n.p[i],{s:12,f:"var(--accent)",w:600,a:c.x<n.x?"end":"start"});
        draw(c); });
    })(root);
    (function nodes(n){
      const lab=n.path?"A"+n.path:"";
      if(n.leaf){ out+=`<rect x="${n.x-17}" y="${n.y-14}" width="34" height="26" rx="5" fill="var(--panel)" stroke="var(--line2)"/>`+T(n.x,n.y+4,num(n.v),{w:600})+T(n.x,n.y+28,lab,{s:10.5,f:"var(--muted)"}); return; }
      if(n.type==="MAX") out+=`<polygon points="${n.x},${n.y-13} ${n.x+15},${n.y+12} ${n.x-15},${n.y+12}" fill="var(--accent-soft)" stroke="var(--accent)"/>`;
      else if(n.type==="MIN") out+=`<polygon points="${n.x-15},${n.y-12} ${n.x+15},${n.y-12} ${n.x},${n.y+13}" fill="var(--warn-soft)" stroke="var(--warn)"/>`;
      else out+=`<circle cx="${n.x}" cy="${n.y}" r="13" fill="var(--purple-soft)" stroke="var(--purple)"/>`+T(n.x,n.y+4,"?",{s:12,f:"var(--purple)",w:700});
      out+=T(n.x+20,n.y+4,(n.path?lab+" ":"")+(n.type==="CH"?"chance":n.type),{s:11,f:"var(--muted)",a:"start"});
      n.kids.forEach(nodes);
    })(root);
    const W=60+leaves*LW, H=24+maxD*DY+60;
    const legend=T(8,H-4,"▲ MAX   ▼ MIN"+(JSON.stringify(f.tree).includes('"p"')?"   ○ chance":"")+"   leaves read left to right",{s:11,f:"var(--muted)",a:"start"});
    return svg(W,H+6,out+legend,Math.min(W*1.15,700));
  }
  function tree(f){
    const L=f.levels, W=Math.max(320,L[L.length-1].length*44+20), DY=58, hl=new Set(f.hl||[]); let out="";
    const P=L.map((lv,d)=>lv.map((_,i)=>[ (W/lv.length)*(i+.5), 22+d*DY ]));
    L.forEach((lv,d)=>{ if(d) lv.forEach((_,i)=>{ const [x,y]=P[d][i], [px,py]=P[d-1][Math.floor(i/2)]; out+=`<line x1="${px}" y1="${py+12}" x2="${x}" y2="${y-12}" stroke="var(--ink2)" stroke-width="1.2"/>`; }); });
    L.forEach((lv,d)=>lv.forEach((t,i)=>{ const [x,y]=P[d][i]; const on=hl.has(t);
      out+=`<circle cx="${x}" cy="${y}" r="13" fill="${on?"var(--ok-soft)":"var(--panel)"}" stroke="${on?"var(--ok)":"var(--line2)"}" stroke-width="${on?2:1}"/>`+T(x,y+4.5,esc(t),{w:600}); }));
    return svg(W,22+(L.length-1)*DY+24,out,Math.min(W*1.2,620));
  }
  function graph(f){
    let out=""; const N=f.nodes, H=f.h||{}; const R=17;
    (f.edges||[]).forEach(([a,b,w])=>{ const [x1,y1]=N[a],[x2,y2]=N[b], dx=x2-x1, dy=y2-y1, d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d;
      out+=`<line x1="${x1+ux*R}" y1="${y1+uy*R}" x2="${x2-ux*(R+2)}" y2="${y2-uy*(R+2)}" stroke="var(--ink2)" stroke-width="1.3" marker-end="url(#qfa)"/>`;
      const mx=(x1+x2)/2-uy*11, my=(y1+y2)/2+ux*11+4; out+=T(mx,my,num(w),{s:12.5,f:"var(--accent)",w:700,halo:1}); });
    Object.entries(N).forEach(([k,[x,y]])=>{ out+=`<circle cx="${x}" cy="${y}" r="${R}" fill="var(--panel)" stroke="var(--line2)"/>`+T(x,y+5,esc(k),{w:700});
      if(k in H){ const p=(f.hpos||{})[k]; out+=p?T(x+p[0],y+p[1],"h = "+num(H[k]),{s:11.5,f:"var(--warn)",w:600,a:p[2]||"middle"}):T(x,y+R+15,"h = "+num(H[k]),{s:11.5,f:"var(--warn)",w:600}); } });
    const xs=Object.values(N).map(p=>p[0]), ys=Object.values(N).map(p=>p[1]);
    return svg(Math.max(...xs)+50,Math.max(...ys)+(Object.keys(H).length?44:30),out+(Object.keys(H).length?T(8,14,"edge numbers = step costs · h = heuristic",{s:11,f:"var(--muted)",a:"start"}):""),600);
  }
  function grids(f){
    let x=10, out="", H=0; const C=30;
    f.items.forEach(it=>{
      if(it.op){ it._x=x; x+=34; return; }
      const m=it.m, rows=m.length, cols=m[0].length, ox=x+(it.rows?34:0)+(it.label&&it.label.length*6.2>cols*30?(it.label.length*6.2-cols*30)/2:0), oy=30+(it.cols?20:0);
      if(it.label) out+=T(ox+cols*C/2,18,esc(it.label),{s:12,f:"var(--muted)"});
      if(it.cols) it.cols.forEach((c,k)=>out+=T(ox+k*C+C/2,oy-6,esc(c),{s:11,f:"var(--muted)"}));
      if(it.rows) it.rows.forEach((r,k)=>out+=T(ox-6,oy+k*C+C/2+4,esc(r),{s:11,f:"var(--muted)",a:"end"}));
      const hl=new Set((it.hl||[]).map(p=>p.join(",")));
      const pal=["var(--accent-soft)","var(--ok-soft)","var(--warn-soft)","var(--purple-soft)"];
      m.forEach((row,r)=>row.forEach((v,k)=>{ let fill="var(--panel)";
        if(it.blocks){ const b=it.blocks, br=Math.floor(r/b), bc=Math.floor(k/b), nb=Math.ceil(cols/b); fill=pal[(br*nb+bc)%4]; }
        if(hl.has(r+","+k)) fill="var(--hl)";
        out+=`<rect x="${ox+k*C}" y="${oy+r*C}" width="${C}" height="${C}" fill="${fill}" stroke="var(--line2)"/>`+T(ox+k*C+C/2,oy+r*C+C/2+4.5,num(v),{s:12.5}); }));
      it._x=x; it._mid=oy+rows*C/2; H=Math.max(H,oy+rows*C+10); x=Math.max(ox+cols*C+16, it.label?ox+cols*C/2+it.label.length*3.1+16:0);
    });
    f.items.forEach(it=>{ if(it.op) out+=T(it._x+12,(H)/2+12,esc(it.op),{s:20,f:"var(--ink2)"}); });
    return svg(x,H,out,Math.min(x*1.2,680));
  }
  function neuron(f){
    const n=f.x.length, gap=54, H=Math.max(140,n*gap+20), cy=H/2; let out="";
    f.x.forEach((v,i)=>{ const y=cy+(i-(n-1)/2)*gap;
      out+=`<circle cx="44" cy="${y}" r="20" fill="var(--panel)" stroke="var(--line2)"/>`+T(44,y+4.5,num(v),{w:600})+T(14,y+4,`x${"₁₂₃₄₅"[i]}`,{s:11.5,f:"var(--muted)"});
      out+=`<line x1="64" y1="${y}" x2="232" y2="${cy+(y-cy)*.15}" stroke="var(--ink2)" stroke-width="1.3" marker-end="url(#qfa)"/>`;
      if(f.w) out+=T(130,y+(cy-y)*.36-7,`w${"₁₂₃₄₅"[i]} = ${num(f.w[i])}`,{s:12,f:"var(--accent)",w:600,halo:1}); });
    out+=`<circle cx="270" cy="${cy}" r="36" fill="var(--accent-soft)" stroke="var(--accent)"/>`+T(270,cy-2,"Σ + b",{w:700})+T(270,cy+16,f.b!=null?"b = "+num(f.b):"",{s:11.5,f:"var(--muted)"});
    out+=`<line x1="306" y1="${cy}" x2="336" y2="${cy}" stroke="var(--ink2)" marker-end="url(#qfa)"/>`+T(321,cy-8,"z",{s:12,f:"var(--muted)"});
    out+=`<rect x="338" y="${cy-24}" width="150" height="48" rx="8" fill="var(--hl)" stroke="var(--warn)"/>`+T(413,cy-3,"activation",{w:600,s:12.5})+T(413,cy+14,esc(f.act||""),{s:11,f:"var(--ink2)"});
    out+=`<line x1="488" y1="${cy}" x2="520" y2="${cy}" stroke="var(--ink2)" marker-end="url(#qfa)"/>`+T(534,cy+5,"y",{w:700});
    return svg(550,H,out,600);
  }
  function mlp(f){
    const H=200; let out=""; const xin=f.x, hid=f.hidden;
    const yi=i=>H/2+(i-(xin.length-1)/2)*80, yh=j=>H/2+(j-(hid.length-1)/2)*90;
    xin.forEach((v,i)=>{ hid.forEach((hn,j)=>{ out+=`<line x1="66" y1="${yi(i)}" x2="232" y2="${yh(j)}" stroke="var(--ink2)" stroke-width="1.2"/>`+T(66+(232-66)*.2,yi(i)+(yh(j)-yi(i))*.2+(yh(j)>yi(i)?13:-5),num(hn.w[i]),{s:12,f:"var(--accent)",w:700,halo:1}); }); });
    hid.forEach((hn,j)=>{ out+=`<line x1="304" y1="${yh(j)}" x2="440" y2="${H/2}" stroke="var(--ink2)" stroke-width="1.2"/>`+T(304+(440-304)*.5,yh(j)+(H/2-yh(j))*.5-7,num(f.out.w[j]),{s:12,f:"var(--accent)",w:700,halo:1}); });
    xin.forEach((v,i)=>out+=`<circle cx="46" cy="${yi(i)}" r="20" fill="var(--panel)" stroke="var(--line2)"/>`+T(46,yi(i)+4.5,num(v),{w:600})+T(14,yi(i)+4,`x${"₁₂₃"[i]}`,{s:11.5,f:"var(--muted)"}));
    hid.forEach((hn,j)=>out+=`<rect x="232" y="${yh(j)-24}" width="72" height="48" rx="10" fill="var(--accent-soft)" stroke="var(--accent)"/>`+T(268,yh(j)-4,`h${"₁₂₃"[j]} · ${esc(hn.act||"")}`,{s:11.5,w:600})+T(268,yh(j)+13,"b = "+num(hn.b),{s:11,f:"var(--muted)"}));
    out+=`<rect x="440" y="${H/2-24}" width="84" height="48" rx="10" fill="var(--hl)" stroke="var(--warn)"/>`+T(482,H/2-4,"out · "+esc(f.out.act||"linear"),{s:11.5,w:600})+T(482,H/2+13,"b = "+num(f.out.b),{s:11,f:"var(--muted)"});
    return svg(540,H,out+T(8,H-6,"numbers on lines = weights",{s:11,f:"var(--muted)",a:"start"}),600);
  }
  const R={gametree,tree,graph,grids,neuron,mlp};
  return f=>{ try{ return R[f.type]?R[f.type](f):""; }catch(e){ console.error("figure",e); return ""; } };
})();
window.QF=QF;
/* stem + figure + "Given" table + "Find" line, shared by both quiz modes */
function qBody(q, stemHtml){
  const out=[h("div",{class:"stem",html:stemHtml})];
  if(q.fig) out.push(h("div",{class:"qfig",html:QF(q.fig)}));
  if(q.given&&q.given.length){
    const t=h("table",{class:"given-t"});
    q.given.forEach(([k,v])=>t.append(h("tr",{},h("th",{html:k}),h("td",{html:String(v)}))));
    out.push(h("div",{class:"given"},h("div",{class:"gh"},"Given"),t));
  }
  if(q.find) out.push(h("div",{class:"find",html:"<b>Find:</b> "+q.find}));
  return out;
}

/* =================== QUIZ ENGINE =================== */
/* Question schema:
   {id:"w2-01", week:2, topic:"BFS", type:"mcq"|"tf"|"num"|"multi", diff:1|2|3,
    stem:"html", img:"img/x.png", options:[{id:"a",t:"html"}], answer:"a" | true | 236 | ["a","c"],
    tol:0.01, explain:"html", src:"Mock 1 Q5" }                                                     */

/* ---------- theory / calculation filter ----------
   "Calculation" = you have to work it out: numbers, search and game-tree traces, CNF, resolution,
   chaining, convolution, pooling… Every numeric-entry question counts; the rest are listed by id. */
const CALC_IDS=new Set(("h10-01 h10-05 h11-06 h2-01 h2-04 h2-05 h3-02 h3-03 h3-04 h5-01 h5-03 h5-06 h5-07 h5-09 h7-01 h7-02 h7-04 h7-05 h8-01 h8-05 h9-03 h9-05 "+
  "m1-11 m1-12 m1-13 m1-14 m2-01 m2-09 m24-08 m24-09 m24-10 m24-12 m24-13 m24-14 "+
  "p21-a04 p21-b04 p21-b05 p21-b06 p21-b07 p21-b08 p21-b09 p21-b10 p21-b11 p21-b12 p21-b13 p21-b14 p21-b15 p21-b16 p21-b17 p21-b18 p21-b19 p21-b20 "+
  "p22-01 p22-03 p22-04 p22-10 p23-02 p23-06 p23-08 p23-11 p23-19 p23-27 p23-29 p23-30 p24-02 p25-01 p25-03 p25-18 p25-29 "+
  "t1206-16 t1206-17 t1206-18 t1206-22 t1206-23 t1206-25 t1206-27 t1206-28 "+
  "w0-11 w0-15 w0-32 w10-16 w10-18 w11-27 w11-35 w11-37 w2-03 w2-04 w2-05 w2-16 w2-22 w2-27 w3-08 w3-13 w3-14 w3-15 w3-16 w3-32 "+
  "w5-04 w5-05 w5-09 w5-10 w5-16 w5-20 w5-21 w5-22 w5-23 w5-24 w5-25 w5-28 w5-29 w5-31 w7-16 w7-29 w7-33 w8-10 "+
  "w9-11 w9-12 w9-17 w9-22 w9-23 w9-28 w9-36 x10-01 x10-02 x10-03 x11-01 x11-02 x11-03 x11-04 x11-05 "+
  "x2-01 x2-02 x2-03 x2-04 x2-05 x2-06 x2-08 x2-15 x3-01 x3-02 x3-03 x3-04 x3-05 x3-06 x3-07 x3-08 x3-10 "+
  "x5-01 x5-02 x5-03 x5-04 x5-05 x5-06 x5-07 x5-08 x5-14 x5-15 x7-01 x7-02 x7-03 x7-04 x7-05 x7-07 x7-08 x7-14 "+
  "x8-01 x8-02 x8-04 x8-05 x8-06 x8-07 x8-12 x9-01 x9-02 x9-03 x9-04 x9-05 x9-06 x9-09 z1205-03 z1205-12 z1205-13 "+
  "x3-14 t1206-21 w2-23 w5-15 w5-17").split(" "));
function isCalc(q){ return q.type==="num" || CALC_IDS.has(q.id); }
const KIND_KEY="prep-qkind";
function getKind(){ try{ return localStorage.getItem(KIND_KEY)||""; }catch(e){ return ""; } }
function setKind(k){
  try{ localStorage.setItem(KIND_KEY,k); }catch(e){}
  document.body.dataset.qk=k;
  document.querySelectorAll(".qk-bar input").forEach(i=>{ i.checked=(i.dataset.k===k); });
  document.dispatchEvent(new Event("qkind"));
}
function showsKind(q){ const k=getKind(); return !k || (k==="calc")===isCalc(q); }
window.showsKind=showsKind;
function kindBar(){
  const bar=h("div",{class:"qk-bar"},h("span",{class:"qk-t"},"Show"));
  [["theory","Theory questions only"],["calc","Calculations only"]].forEach(([k,t])=>{
    const cb=h("input",{type:"checkbox","data-k":k}); cb.checked=getKind()===k;
    cb.addEventListener("change",()=>setKind(cb.checked?k:""));
    bar.append(h("label",{},cb," "+t));
  });
  bar.append(h("span",{class:"qk-note"},"Leave both unticked to see everything. Calculations include search and game-tree traces and logic working (CNF, resolution, chaining)."));
  return bar;
}
function mountKindBar(){
  const first=document.querySelector("main .quiz, main #ictBox"); if(!first) return;
  const lead=["past","mocks","practice"].includes(document.body.dataset.page) && document.querySelector("main .lead");
  const bar=kindBar();
  if(lead) lead.after(bar); else first.before(bar);
}
/* After the filter changes (or on first render): renumber the visible questions, update the count, and say so if none are left. */
function wireKind(el,list,qs,upd){
  const empty=h("p",{class:"muted qk-empty"}); el.append(empty);
  const run=()=>{
    let n=0; list.querySelectorAll(":scope>.q").forEach(b=>{ if(getComputedStyle(b).display!=="none"){ const t=b.querySelector(".tag.qn"); if(t) t.textContent=String(++n).padStart(2,"0"); } });
    const k=getKind(); empty.textContent=(qs.length&&!n&&k)?(k==="calc"?"No calculation questions in this set.":"No theory questions in this set."):"";
    empty.style.display=empty.textContent?"":"none"; upd();
  };
  if(el._kindRun) document.removeEventListener("qkind",el._kindRun);
  el._kindRun=run; document.addEventListener("qkind",run); run();
}

function renderQuestion(q, n){
  const s=Store.get(); const prev=(s.q||{})[q.id];
  const box=h("div",{class:"q", "data-id":q.id, "data-kind":isCalc(q)?"calc":"theory"});
  const diffName={1:"core",2:"exam-level",3:"stretch"}[q.diff||2];
  box.append(h("div",{class:"meta"},
    h("span",{class:"tag qn"},String(n).padStart(2,"0")),
    q.week!=null?h("span",{class:"tag"},q.week===0?"Maths":`Week ${q.week}`):null,
    q.topic?h("span",{class:"tag"},q.topic):null,
    h("span",{class:"tag d"+(q.diff||2)},diffName),
    q.pts?h("span",{class:"tag"},q.pts+" pts"):null,
    q.src?h("span",{class:"tag"},q.src):null,
    q.offsyl?h("span",{class:"tag offsyl",title:"From an older paper: this topic isn't taught in this year's content"},"Off-syllabus"):null,
    prev?h("span",{class:"tag "+(prev==="c"?"d1":"d3")},prev==="c"?"previously correct":"previously missed"):null
  ));
  box.append(...qBody(q,q.stem));
  if(q.img) box.append(h("img",{src:q.img,alt:q.alt||"question figure",class:"figure"}));
  const name="q_"+q.id;
  let getVal;
  if(q.type==="tf"){
    q.options=[{id:"T",t:"True"},{id:"F",t:"False"}];
  }
  if(q.type==="num"){
    const inp=h("input",{type:"number",step:"any",placeholder:"answer"});
    box.append(h("div",{class:"opts"},h("label",{},"Your answer: ",inp)));
    inp.addEventListener("keydown",e=>{ if(e.key==="Enter") check(); });
    getVal=()=>inp.value===""?null:parseFloat(inp.value);
  } else {
    const multi=q.type==="multi";
    const opts=h("div",{class:"opts"});
    for(const o of q.options){
      const inp=h("input",{type:multi?"checkbox":"radio",name,value:o.id});
      opts.append(h("label",{class:"opt","data-opt":o.id},inp,
        q.type==="tf"?null:h("span",{class:"ol"},o.id.toUpperCase()),
        h("div",{html:o.t})));
    }
    box.append(opts);
    getVal=()=>{
      const ch=[...box.querySelectorAll("input:checked")].map(i=>i.value);
      if(!ch.length) return null; return multi?ch.sort():ch[0];
    };
  }
  const verdict=h("span",{class:"verdict"});
  const btnCheck=h("button",{class:"primary",onclick:()=>check()},"Check");
  const btnReveal=h("button",{onclick:()=>reveal(true)},"Reveal answer");
  box.append(h("div",{class:"actions"},btnCheck,btnReveal,verdict));
  box.append(h("div",{class:"expl",html:"<b>Answer: "+answerText(q)+"</b><div>"+explainOf(q)+"</div>"}));

  function answerText(q){
    if(q.type==="tf") return (q.answer===true||q.answer==="T")?"True":"False";
    if(q.type==="num") return String(q.answer);
    if(q.type==="multi") return q.answer.map(x=>x.toUpperCase()).join(", ");
    return q.answer.toUpperCase();
  }
  function isRight(v){
    if(v==null) return null;
    if(q.type==="tf") return v===((q.answer===true||q.answer==="T")?"T":"F");
    if(q.type==="num") return Math.abs(v-q.answer)<= (q.tol!=null?q.tol:0.011);
    if(q.type==="multi") return JSON.stringify(v)===JSON.stringify([...q.answer].sort());
    return v===q.answer;
  }
  function mark(){
    const right = q.type==="tf" ? [((q.answer===true||q.answer==="T")?"T":"F")] : (q.type==="multi"?q.answer:[q.answer]);
    box.querySelectorAll(".opt").forEach(o=>{
      const id=o.dataset.opt; const picked=o.querySelector("input").checked;
      if(right.includes(id)) o.classList.add("is-right"); else if(picked) o.classList.add("is-wrong");
    });
  }
  function check(){
    const v=getVal(); const r=isRight(v);
    if(r===null){ verdict.textContent="Pick / enter an answer first."; verdict.className="verdict"; return; }
    box.classList.remove("correct","wrong"); box.classList.add(r?"correct":"wrong","revealed");
    verdict.textContent=r?"Correct":"Not quite — read the explanation";
    verdict.className="verdict "+(r?"ok":"no");
    mark();
    Store.upd(s=>{ s.q[q.id]=r?"c":"w"; });
    box.dispatchEvent(new CustomEvent("answered",{bubbles:true}));
  }
  function reveal(){ box.classList.add("revealed"); mark(); }
  box._reset=()=>{ box.classList.remove("correct","wrong","revealed"); verdict.textContent="";
    box.querySelectorAll("input").forEach(i=>{ if(i.type==="number") i.value=""; else i.checked=false; });
    box.querySelectorAll(".opt").forEach(o=>o.classList.remove("is-right","is-wrong")); };
  return box;
}

function renderQuizInto(el, qs, opts={}){
  el.innerHTML="";
  const head=h("div",{class:"quiz-head"});
  const score=h("span",{class:"score"});
  const list=h("div");
  const upd=()=>{
    const s=Store.get(); let c=0,a=0; const shown=qs.filter(showsKind);
    shown.forEach(q=>{ const v=s.q[q.id]; if(v){a++; if(v==="c")c++;} });
    score.innerHTML=`<b>${c}</b> correct · ${a} of ${shown.length} attempted`;
  };
  head.append(score, h("span",{},
    h("button",{onclick:()=>list.querySelectorAll(".q").forEach(b=>b.classList.add("revealed"))},"Reveal all"), " ",
    h("button",{onclick:()=>{ list.querySelectorAll(".q").forEach(b=>b._reset()); }},"Clear answers"), " ",
    h("button",{onclick:()=>{ if(confirm("Forget your saved results for these questions?")){ Store.upd(s=>qs.forEach(q=>delete s.q[q.id])); upd(); list.querySelectorAll(".q").forEach(b=>b._reset()); } }},"Reset record")
  ));
  qs.forEach((q,i)=>list.append(renderQuestion(q,i+1)));
  el.append(head,list);
  el.addEventListener("answered",upd); wireKind(el,list,qs,upd);
}
window.renderQuizInto=renderQuizInto;

/* ---------- open (theory) mode: question → think → reveal full answer ---------- */
const OPT_DEP=/which (of the|statement|statements|description|sentence|list|is the correct|is correct)|select all|following|best (described|classified|characterises|reflects)|…\s*$|\.\.\.\s*$/i;
function answerTextOf(q){
  if(q.type==="tf") return (q.answer===true||q.answer==="T")?"True":"False";
  if(q.type==="num") return String(q.answer);
  const ids=q.type==="multi"?q.answer:[q.answer];
  return ids.map(id=>{ const o=(q.options||[]).find(o=>o.id===id); return o?o.t:id; }).join("<br>");
}
function renderOpen(q,n){
  const s=Store.get(); const prev=(s.q||{})[q.id];
  const box=h("div",{class:"q open","data-id":q.id,"data-kind":isCalc(q)?"calc":"theory"});
  const diffName={1:"core",2:"exam-level",3:"stretch"}[q.diff||2];
  box.append(h("div",{class:"meta"},
    h("span",{class:"tag qn"},String(n).padStart(2,"0")),
    q.topic?h("span",{class:"tag"},q.topic):null,
    h("span",{class:"tag d"+(q.diff||2)},diffName),
    q.type==="num"?h("span",{class:"tag"},"calculation"):null,
    prev?h("span",{class:"tag "+(prev==="c"?"d1":"d3")},prev==="c"?"you got this":"you missed this"):null));
  let stem=q.open||q.stem;
  if(q.type==="tf" && !q.open) stem="True or false, and why? "+stem;
  box.append(...qBody(q,stem));
  if(q.img) box.append(h("img",{src:q.img,alt:q.alt||"question figure",class:"figure"}));
  if(!q.open && (q.type==="multi"||(q.type==="mcq"&&OPT_DEP.test(q.stem)))){
    const ul=h("ul",{class:"small",style:"margin:.2em 0 .6em"}); q.options.forEach(o=>ul.append(h("li",{html:o.t}))); box.append(h("div",{class:"small muted"},q.type==="multi"?"Decide which of these are correct:":"Consider these options:"),ul);
  }
  const ans=h("div",{class:"expl",html:`<b>Answer</b><div style="margin:.3em 0 .6em">${answerTextOf(q)}</div><b>Explanation</b><div>${explainOf(q)}</div>`});
  const self=h("span",{class:"self",style:"display:none"},
    h("span",{class:"small muted"},"How did you do? "),
    h("button",{onclick:()=>mark("c")},"I got it")," ",
    h("button",{onclick:()=>mark("w")},"I missed it"));
  const btn=h("button",{class:"primary",onclick:()=>{ box.classList.toggle("revealed"); const on=box.classList.contains("revealed"); btn.textContent=on?"Hide answer":"Show answer"; self.style.display=on?"":"none"; }},"Show answer");
  function mark(v){ Store.upd(st=>{ st.q[q.id]=v; }); box.classList.remove("correct","wrong"); box.classList.add(v==="c"?"correct":"wrong"); box.dispatchEvent(new CustomEvent("answered",{bubbles:true})); }
  box.append(h("div",{class:"actions"},btn,self),ans);
  box._reset=()=>{ box.classList.remove("revealed","correct","wrong"); btn.textContent="Show answer"; self.style.display="none"; };
  return box;
}
function renderOpenInto(el,qs){
  el.innerHTML="";
  const score=h("span",{class:"score"}); const list=h("div");
  const upd=()=>{ const s=Store.get(); let c=0,a=0; const shown=qs.filter(showsKind); shown.forEach(q=>{ const v=s.q[q.id]; if(v){a++; if(v==="c")c++;} }); score.innerHTML=`<b>${c}</b> marked “got it” · ${a} of ${shown.length} self-checked`; };
  el.append(h("div",{class:"quiz-head"},score,h("span",{},
    h("button",{onclick:()=>list.querySelectorAll(".q").forEach(b=>{ b.classList.add("revealed"); })},"Show all answers")," ",
    h("button",{onclick:()=>list.querySelectorAll(".q").forEach(b=>b._reset())},"Hide all"))),list);
  qs.forEach((q,i)=>list.append(renderOpen(q,i+1)));
  el.addEventListener("answered",upd); wireKind(el,list,qs,upd);
}
window.renderOpenInto=renderOpenInto;

function mountQuizzes(){
  // record totals per week so the sidebar can show progress
  const byWeek={}; QB.forEach(q=>{ if(q.week!=null) byWeek[q.week]=(byWeek[q.week]||0)+1; });
  Store.upd(s=>{ for(const [w,n] of Object.entries(byWeek)) s.tot["w"+w]=n; });
  document.querySelectorAll(".quiz[data-week]").forEach(el=>{
    const wk=+el.dataset.week; const topic=el.dataset.topic;
    let qs=QB.filter(q=>q.week===wk && (!topic || q.topic===topic));
    if(el.dataset.mode==="open") renderOpenInto(el,qs); else renderQuizInto(el,qs);
  });
  document.querySelectorAll(".quiz[data-set]").forEach(el=>{
    const set=window[el.dataset.set]||[]; renderQuizInto(el,set);
  });
}

/* ---------- revision chapters: <div class="asked" data-q="ICT 2025 Q4; Mock 1 Q6"> → linked pills ---------- */
const PAPER_LINKS = [
  [/^ICT 2025/, "past-papers.html#ict2025"], [/^ICT 2024/, "past-papers.html#ict2024"], [/^2024 Mock/, "past-papers.html#mock2024"],
  [/^ICT 2023/, "past-papers.html#ict2023"], [/^2022 Mock/, "past-papers.html#mock2022"], [/^ICT 2021/, "past-papers.html#ict2021"],
  [/^Mock 1/, "mocks.html#mock1"], [/^Mock 2/, "mocks.html#mock2"],
  [/^Zoom/, "practice.html#zoom-0512"], [/^Team/, "practice.html#team-0612"],
];
function renderAsked(){
  document.querySelectorAll(".asked[data-q]").forEach(el=>{
    el.append(h("span",{},"Asked in:"));
    el.dataset.q.split(";").map(s=>s.trim()).filter(Boolean).forEach(q=>{
      const hit=PAPER_LINKS.find(([re])=>re.test(q));
      el.append(hit?h("a",{class:"pill",href:hit[1]},q):h("span",{class:"pill"},q));
    });
  });
}

/* ---------- "mark as studied" toggles on h2 ---------- */
function studiedToggles(){
  const page=document.body.dataset.page;
  if(LESSONS[page] && document.body.dataset.mode!=="book") return; // lesson weeks track progress per lesson instead
  document.querySelectorAll("main h2[id]:not(.nodone)").forEach(x=>{
    const key=page+"#"+x.id; const s=Store.get();
    const cb=h("input",{type:"checkbox"}); cb.checked=!!(s.done||{})[key];
    cb.addEventListener("change",()=>Store.upd(st=>{ if(cb.checked) st.done[key]=1; else delete st.done[key]; }));
    x.append(h("label",{class:"done-toggle",title:"Tick when you understand this section"},cb,"studied"));
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  ensureIds();
  renderAsked();
  document.body.dataset.qk=getKind();
  mountKindBar();
  mountQuizzes();
  buildNav();
  studiedToggles();
  buildPager();
  document.dispatchEvent(new Event("prep-ready"));
  // Links like ideas.html#learning: the smooth initial scroll is interrupted when the nav and quizzes are built, so jump again once they exist.
  if(location.hash){
    const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(t) setTimeout(()=>t.scrollIntoView({behavior:"instant",block:"start"}),0);
  }
});
