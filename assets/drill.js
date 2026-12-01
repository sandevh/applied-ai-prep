/* ============ Drill engine: endless practice with fresh numbers ============
   A drill is {id, title, desc, gen()} where gen() returns
   {q: "question html", fields:[{label, answer, tol?, show?}], sol: "worked solution html"}.
   Mount with <div class="drills" data-set="DRILLS_W08"></div>. Needs lesson.js (maths + number parsing). */
(function(){
const KEY="aaiprep_drills_v1";
const load=()=>{ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } };
const save=s=>{ try{ localStorage.setItem(KEY,JSON.stringify(s)); }catch(e){} };

/* number helpers shared by drill sets */
const R={
  int:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
  pick:a=>a[Math.floor(Math.random()*a.length)],
  dec:(a,b,dp=1)=>{ const f=10**dp; return Math.round((a+Math.random()*(b-a))*f)/f; },
  r:(x,dp=4)=>{ const f=10**dp; return Math.round((x+Number.EPSILON)*f)/f; },
};
/* format for display: up to dp decimals, no trailing zeros, real minus sign */
R.f=(x,dp=4)=>{ let s=String(R.r(x,dp)); if(s==="-0") s="0"; return s.replace("-","−"); };
/* format for inside KaTeX: negative numbers in brackets when asked */
R.k=(x,dp=4,br=false)=>{ const s=String(R.r(x,dp)).replace(/^-0$/,"0"); return (br&&x<0)?`(${s})`:s; };
window.DrillR=R;

const el=(tag,attrs={},...kids)=>{ const e=document.createElement(tag);
  for(const [k,v] of Object.entries(attrs)){ if(k==="class") e.className=v; else if(k==="html") e.innerHTML=v; else if(k.startsWith("on")) e.addEventListener(k.slice(2),v); else e.setAttribute(k,v); }
  kids.flat().forEach(c=>c!=null&&e.append(c)); return e; };

function mountDrill(d, host){
  const st=load(); const rec=st[d.id]||{right:0,tries:0,streak:0};
  const score=el("span",{class:"streak"});
  const paintScore=()=>{ score.textContent=`${rec.right} right of ${rec.tries} tried · streak ${rec.streak}`; };
  const qbox=el("div",{class:"qbox"});
  const fields=el("div",{class:"fields"});
  const msg=el("span",{class:"msg"});
  const sol=el("div",{class:"sol"}); sol.hidden=true;
  const check=el("button",{type:"button",class:"primary"},"Check");
  const show=el("button",{type:"button"},"Show solution");
  const next=el("button",{type:"button"},"New question");
  const card=el("div",{class:"drill ask"},
    el("div",{style:"display:flex;gap:10px;align-items:baseline;flex-wrap:wrap"},el("h3",{},d.title),score),
    el("p",{class:"dd",html:d.desc}), qbox, fields, el("div",{class:"btns"},check,show,next,msg), sol);
  host.append(card);
  let cur=null, counted=false;
  function fresh(){
    cur=d.gen(); counted=false;
    qbox.innerHTML=cur.q; sol.innerHTML=cur.sol; sol.hidden=true;
    fields.innerHTML=""; msg.textContent=""; msg.className="msg"; card.classList.remove("done");
    cur.fields.forEach(f=>{ const i=el("input",{type:"text",inputmode:"decimal",autocomplete:"off",spellcheck:"false"});
      i.dataset.answer=f.answer; if(f.tol!=null) i.dataset.tol=f.tol;
      i.addEventListener("keydown",e=>{ if(e.key==="Enter") doCheck(); });
      fields.append(el("label",{class:"field",html:f.label+" ="},i)); });
    window.renderLessonMath&&window.renderLessonMath(card);
  }
  function record(ok){ if(counted) return; counted=true; rec.tries++; if(ok){ rec.right++; rec.streak++; } else rec.streak=0; const s=load(); s[d.id]=rec; save(s); paintScore(); }
  function doCheck(){
    let all=true, empty=false;
    fields.querySelectorAll("input").forEach(i=>{ const v=window.parseNum(i.value), a=+i.dataset.answer, tol=i.dataset.tol!=null?+i.dataset.tol:0.011;
      const f=i.closest(".field"); if(v===null){ empty=true; all=false; f.classList.remove("ok","bad"); return; }
      const ok=Math.abs(v-a)<=tol+1e-9; f.classList.toggle("ok",ok); f.classList.toggle("bad",!ok); if(!ok) all=false; });
    if(empty && !fields.querySelector(".bad")){ msg.textContent="Fill in every box first."; msg.className="msg"; return; }
    if(all){ msg.textContent="Correct! Try another."; msg.className="msg ok"; card.classList.add("done"); record(true); }
    else { msg.textContent="Not quite. Fix the red boxes, or show the solution."; msg.className="msg no"; record(false); }
  }
  check.addEventListener("click",doCheck);
  show.addEventListener("click",()=>{ sol.hidden=false; record(false); });
  next.addEventListener("click",fresh);
  paintScore(); fresh();
}

document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll(".drills[data-set]").forEach(host=>{ (window[host.dataset.set]||[]).forEach(d=>mountDrill(d,host)); });
});
})();
