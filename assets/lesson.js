/* ============ Lesson engine ============
   A lesson is <article class="lesson" data-next="…" data-next-title="…"> holding <section class="step"> blocks.
   Steps appear one at a time. A step that contains questions (.ask) only lets you continue once you've answered them.

   Question markup
   - Choice:  <div class="ask choice" data-answer="b" [data-predict]>
                <p class="prompt">…</p>
                <div class="opts"><button class="opt" data-k="a">…</button>…</div>
                <div class="why" data-k="a">feedback for a</div>…
                <div class="after">shown once answered</div></div>
     data-predict = a guess before the explanation: any answer moves you on.
   - Number:  <div class="ask num"><p class="prompt">…</p>
                <div class="fields"><label class="field">z = <input data-answer="0.8" [data-tol="0.01"]></label>…</div>
                <div class="hint">…</div><div class="after">worked solution</div></div>
   Videos:    <div class="video" data-yt="ID" data-title="…" data-by="…" data-len="12 min" [data-start="90"]>why watch</div>
   Maths:     \( inline \) and $$ display $$ (KaTeX)
*/
(function(){
const KEY="aaiprep_lessons_v1";
const LS={
  get(){ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } },
  set(s){ try{ localStorage.setItem(KEY,JSON.stringify(s)); }catch(e){} },
  upd(id,fn){ const s=this.get(); s[id]=s[id]||{}; fn(s[id]); this.set(s); }
};
window.LessonStore=LS;

const el=(tag,attrs={},...kids)=>{ const e=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs)){ if(k==="class") e.className=v; else if(k==="html") e.innerHTML=v; else if(k.startsWith("on")) e.addEventListener(k.slice(2),v); else e.setAttribute(k,v); }
  kids.flat().forEach(c=>c!=null&&e.append(c)); return e; };

function renderMath(root){
  if(!window.renderMathInElement) return;
  renderMathInElement(root,{delimiters:[{left:"$$",right:"$$",display:true},{left:"\\(",right:"\\)",display:false}],throwOnError:false});
}
window.renderLessonMath=renderMath;

/* accept 0.8, .8, −0.3 (unicode minus), 1,5 (comma decimal), 3/4 */
function parseNum(s){
  s=String(s).trim().replace(/[−–]/g,"-").replace(/\s+/g,"");
  if(!s) return null;
  if(/^-?\d*[.,]?\d+\/-?\d*[.,]?\d+$/.test(s)){ const [a,b]=s.split("/").map(x=>+x.replace(",",".")); return b?a/b:null; }
  s=s.replace(",",".");
  const v=Number(s); return Number.isFinite(v)?v:null;
}
window.parseNum=parseNum;

/* ---------- choice questions ---------- */
function setupChoice(q){
  const ans=q.dataset.answer, predict=q.hasAttribute("data-predict");
  const whys=[...q.querySelectorAll(".why")], after=q.querySelector(".after");
  whys.forEach(w=>w.hidden=true); if(after) after.hidden=true;
  if(!q.querySelector(".t")) q.prepend(el("span",{class:"t"},predict?"Make a guess":"Your turn"));
  if(predict && !q.querySelector(".note")) q.querySelector(".prompt")?.after(el("p",{class:"note"},"Guessing wrong is fine. You're about to find out why."));
  q.querySelectorAll(".opt").forEach(o=>o.addEventListener("click",()=>{
    if(q.classList.contains("done")) return;
    const k=o.dataset.k, right=k===ans;
    whys.forEach(w=>{ w.hidden=w.dataset.k!==k; w.classList.toggle("good",right); w.classList.toggle("bad",!right); });
    o.classList.add(right?"right":"wrong");
    if(right || predict){
      if(!right){ const r=q.querySelector(`.opt[data-k="${ans}"]`); r&&r.classList.add("right");
        const rw=q.querySelector(`.why[data-k="${ans}"]`); if(rw){ rw.hidden=false; rw.classList.add("good"); } }
      finish(q);
    }
  }));
}

/* ---------- number questions ---------- */
function setupNum(q){
  const inputs=[...q.querySelectorAll("input[data-answer]")];
  const hint=q.querySelector(".hint"), after=q.querySelector(".after");
  if(hint) hint.hidden=true; if(after) after.hidden=true;
  if(!q.querySelector(".t")) q.prepend(el("span",{class:"t"},"Your turn: work it out"));
  inputs.forEach(i=>{ i.type="text"; i.inputMode="decimal"; i.autocomplete="off"; i.spellcheck=false; });
  const msg=el("span",{class:"msg"});
  const show=el("button",{type:"button",hidden:""},"Show me how");
  const check=el("button",{type:"button",class:"primary"},"Check");
  let tries=0;
  function doCheck(){
    if(q.classList.contains("done")) return;
    let allOk=true, empty=false;
    inputs.forEach(i=>{
      const v=parseNum(i.value), a=+i.dataset.answer, tol=i.dataset.tol!=null?+i.dataset.tol:0.011;
      const f=i.closest(".field")||i;
      if(v===null){ empty=true; allOk=false; f.classList.remove("ok","bad"); return; }
      const ok=Math.abs(v-a)<=tol+1e-9; f.classList.toggle("ok",ok); f.classList.toggle("bad",!ok); if(!ok) allOk=false;
    });
    if(empty && !q.querySelector(".field.bad")){ msg.textContent="Fill in every box first."; msg.className="msg"; return; }
    if(allOk){ msg.textContent="Correct!"; msg.className="msg ok"; finish(q); return; }
    tries++;
    msg.textContent=tries===1?"Not quite. Green boxes are right; have another go at the red ones.":"Still not right. Use the hint, or see the working.";
    msg.className="msg no";
    if(hint) hint.hidden=false;
    show.hidden=false;
  }
  check.addEventListener("click",doCheck);
  inputs.forEach(i=>i.addEventListener("keydown",e=>{ if(e.key==="Enter") doCheck(); }));
  show.addEventListener("click",()=>{ inputs.forEach(i=>{ const f=i.closest(".field")||i; if(!f.classList.contains("ok")){ i.value=i.dataset.show||i.dataset.answer; f.classList.remove("bad"); } }); msg.textContent="Read the working, then make sure you could do it yourself."; msg.className="msg"; finish(q); });
  const btns=el("div",{class:"btns"},check,show,msg);
  (q.querySelector(".fields")||inputs[inputs.length-1]).after(btns);
}

function finish(q){
  if(q.classList.contains("done")) return;
  q.classList.add("done");
  const after=q.querySelector(".after"); if(after) after.hidden=false;
  q.querySelectorAll(".btns button").forEach(b=>b.disabled=true);
  q.dispatchEvent(new CustomEvent("ask-done",{bubbles:true}));
}

/* ---------- videos ---------- */
function setupVideo(v){
  const id=v.dataset.yt, start=v.dataset.start?`&start=${+v.dataset.start}`:"";
  const why=v.innerHTML.trim(); v.innerHTML="";
  const card=el("button",{type:"button",class:"vc","aria-label":"Play video: "+v.dataset.title},
    el("span",{class:"play"}),
    el("span",{},el("div",{class:"vt"},v.dataset.title),
      el("div",{class:"vm"},`${v.dataset.by} · ${v.dataset.len} · plays here, nothing loads until you press play`),
      why?el("div",{class:"vw",html:why}):null));
  card.addEventListener("click",()=>{
    const f=el("div",{class:"frame"},el("iframe",{src:`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start}`,title:v.dataset.title,allow:"autoplay; encrypted-media; picture-in-picture; fullscreen",allowfullscreen:"",loading:"lazy"}));
    card.replaceWith(f);
  });
  v.append(card,el("a",{class:"vlink",href:`https://www.youtube.com/watch?v=${id}${start?"&t="+v.dataset.start+"s":""}`,target:"_blank",rel:"noopener"},"Open on YouTube ↗"));
}

/* ---------- steps ---------- */
function setupLesson(art){
  const id=document.body.dataset.lesson;
  const steps=[...art.querySelectorAll(":scope > .step")];
  if(!steps.length) return;
  const saved=LS.get()[id]||{};
  let reached=Math.min(saved.r||0,steps.length-1);

  const bar=el("div",{class:"lesson-bar"});
  const label=el("span"); const fill=el("i"); const track=el("div",{class:"track"},fill);
  const allBtn=el("button",{type:"button",title:"Show every step at once, for revision"},"Show all");
  bar.append(label,track,allBtn);
  art.before(bar);
  allBtn.addEventListener("click",()=>{ art.classList.toggle("show-all"); allBtn.textContent=art.classList.contains("show-all")?"Step by step":"Show all"; });

  function paint(){
    steps.forEach((s,i)=>s.classList.toggle("on",i<=reached));
    const n=reached+1; label.textContent=`Step ${n} of ${steps.length}`; fill.style.width=(100*n/steps.length)+"%";
    steps.forEach((s,i)=>{ const c=s.querySelector(":scope > .continue"); if(c) c.hidden=i!==reached; });
  }
  steps.forEach((s,i)=>{
    if(i===steps.length-1) return;
    const btn=el("button",{type:"button",class:"primary"},"Continue");
    const wait=el("span",{class:"wait"});
    const row=el("div",{class:"continue"},btn,wait);
    s.append(row);
    const gate=()=>{ const open=[...s.querySelectorAll(".ask")].filter(a=>!a.classList.contains("done"));
      btn.disabled=open.length>0 && i>=(saved.r||0); wait.textContent=btn.disabled?(open.length>1?"Answer the questions above to continue":"Answer the question above to continue"):""; };
    gate(); s.addEventListener("ask-done",gate);
    btn.addEventListener("click",()=>{
      reached=i+1; LS.upd(id,o=>{ o.r=Math.max(o.r||0,reached); }); paint();
      steps[reached].scrollIntoView({behavior:"smooth",block:"start"});
      if(reached===steps.length-1) complete();
    });
  });
  function complete(){ LS.upd(id,o=>{ o.done=1; }); }
  // the last step gets a finish box
  const last=steps[steps.length-1];
  const nx=art.dataset.next;
  last.append(el("div",{class:"finish"},
    el("h3",{},"Lesson complete"),
    el("div",{},"Before you move on: close your eyes and explain this lesson's main idea out loud in two sentences. If you can't, go back one step."),
    nx?el("a",{class:"next btn primary",href:nx},`Next: ${art.dataset.nextTitle||"next lesson"} →`):null));
  if(reached===steps.length-1) complete();
  paint();
}

document.addEventListener("DOMContentLoaded",()=>{
  const art=document.querySelector("article.lesson");
  renderMath(document.querySelector("main")||document.body);
  document.querySelectorAll(".ask.choice").forEach(setupChoice);
  document.querySelectorAll(".ask.num").forEach(setupNum);
  document.querySelectorAll(".video[data-yt]").forEach(setupVideo);
  if(art) setupLesson(art);
});
})();
