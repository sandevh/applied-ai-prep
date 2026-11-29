/* Week 9 widgets: convolution stepper, pooling, output-size calculator */
(function(){
function gridInputs(rows,cols,vals){ const g=h("div",{class:"grid",style:`grid-template-columns:repeat(${cols},44px)`}); const cells=[];
  for(let i=0;i<rows;i++){ cells.push([]); for(let j=0;j<cols;j++){ const c=h("input",{type:"text",value:vals?.[i]?.[j]??0}); cells[i].push(c); g.append(c);} } return {g,cells,get:()=>cells.map(r=>r.map(c=>+c.value||0))}; }
function conv(root){
  const PRE={
    "Lecture: X image with X filter":[[[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,1,0,1,0],[1,0,0,0,1]],[[1,0,1],[0,1,0],[1,0,1]]],
    "Lecture: X image with diagonal filter":[[[1,0,0,0,1],[0,1,0,1,0],[0,0,1,0,0],[0,1,0,1,0],[1,0,0,0,1]],[[1,0,0],[0,1,0],[0,0,1]]],
    "Mock 2 Q1 (filter E)":[[[1,1,1,0,0],[0,1,1,1,0],[0,0,1,1,1],[0,0,1,1,0],[0,1,1,0,0]],[[0,1,0],[1,1,1],[0,1,0]]],
    "Vertical edge detector":[[[10,10,10,0,0],[10,10,10,0,0],[10,10,10,0,0],[10,10,10,0,0],[10,10,10,0,0]],[[1,0,-1],[1,0,-1],[1,0,-1]]]
  };
  const sel=h("select",{},...Object.keys(PRE).map(k=>h("option",{},k)));
  const imgBox=h("div"), filBox=h("div"), outBox=h("div"), info=h("div",{class:"log",style:"margin-top:8px"});
  const bStep=h("button",{class:"primary"},"Next position"), bAll=h("button",{},"Compute all"), bReset=h("button",{},"Reset");
  root.append(h("div",{class:"row"},sel,bStep,bAll,bReset),
    h("div",{class:"row",style:"align-items:flex-start;gap:22px"},h("div",{},h("div",{class:"small muted"},"Image (editable)"),imgBox),h("div",{},h("div",{class:"small muted"},"Filter (editable)"),filBox),h("div",{},h("div",{class:"small muted"},"Feature map"),outBox)),info);
  let I,F,pos,out,imgG,filG;
  function load(){ const [im,fi]=PRE[sel.value]; imgG=gridInputs(im.length,im[0].length,im); filG=gridInputs(3,3,fi); imgBox.innerHTML=""; imgBox.append(imgG.g); filBox.innerHTML=""; filBox.append(filG.g);
    [...imgG.cells.flat(),...filG.cells.flat()].forEach(c=>c.oninput=reset); reset(); }
  function reset(){ I=imgG.get(); F=filG.get(); const n=I.length-2, m=I[0].length-2; out=Array.from({length:n},()=>Array(m).fill(null)); pos=0; draw(); info.textContent="Press “Next position”: the 3×3 window slides left→right, top→bottom (stride 1, no padding)."; }
  function calc(k){ const n=I.length-2,m=I[0].length-2, i=Math.floor(k/m), j=k%m; let s=0, terms=[]; for(let a=0;a<3;a++) for(let b=0;b<3;b++){ s+=I[i+a][j+b]*F[a][b]; terms.push(`${I[i+a][j+b]}×${F[a][b]}`); } out[i][j]=s; return {i,j,s,terms}; }
  function draw(hl){ imgG.cells.flat().forEach(c=>c.style.background=""); if(hl){ for(let a=0;a<3;a++) for(let b=0;b<3;b++) imgG.cells[hl.i+a][hl.j+b].style.background="var(--hl)"; }
    const g=h("div",{class:"grid",style:`grid-template-columns:repeat(${out[0].length},44px)`}); out.forEach((r,i)=>r.forEach((v,j)=>g.append(h("div",{class:"cell"+(hl&&hl.i===i&&hl.j===j?" hl":"")},v==null?"":String(v)))));
    outBox.innerHTML=""; outBox.append(g); }
  bStep.onclick=()=>{ const tot=out.length*out[0].length; if(pos>=tot){ pos=0; out=out.map(r=>r.map(()=>null)); } const r=calc(pos++); draw(r); info.textContent=`Position (${r.i+1},${r.j+1}): ${r.terms.join(" + ")} = ${r.s}`; };
  bAll.onclick=()=>{ const tot=out.length*out[0].length; for(let k=0;k<tot;k++) calc(k); pos=tot; draw(); info.textContent="Done. Large values = strong match between the filter's pattern and that part of the image."; };
  bReset.onclick=load; sel.onchange=load; load();
}
function pool(root){
  const PRE={"Lecture example":[[31,15,28,184],[0,100,70,38],[12,12,7,2],[12,12,45,6]],"Mock 2 Q9":[[34,3,99,66],[0,34,70,38],[11,12,12,2],[12,11,45,6]]};
  const sel=h("select",{},...Object.keys(PRE).map(k=>h("option",{},k))); const box=h("div"), out=h("div");
  root.append(h("div",{class:"row"},sel," 2×2 window, stride 2"),h("div",{class:"row",style:"align-items:flex-start;gap:26px"},h("div",{},h("div",{class:"small muted"},"Feature map (editable)"),box),out));
  let G; const COL=["var(--accent-soft)","var(--hl)","var(--ok-soft)","var(--bad-soft)"];
  function load(){ G=gridInputs(4,4,PRE[sel.value]); G.cells.forEach((r,i)=>r.forEach((c,j)=>{ c.style.background=COL[(i>1?2:0)+(j>1?1:0)]; c.oninput=run; })); box.innerHTML=""; box.append(G.g); run(); }
  function run(){ const m=G.get(); const blk=(i,j)=>[m[i][j],m[i][j+1],m[i+1][j],m[i+1][j+1]];
    const mk=(f)=>{ const g=h("div",{class:"grid",style:"grid-template-columns:repeat(2,52px)"}); [[0,0],[0,2],[2,0],[2,2]].forEach(([i,j],k)=>g.append(h("div",{class:"cell",style:`width:52px;background:${COL[k]}`},String(Math.round(f(blk(i,j))*100)/100)))); return g; };
    out.innerHTML=""; out.append(h("div",{},h("div",{class:"small muted"},"Max pooling"),mk(a=>Math.max(...a))),h("div",{style:"margin-top:10px"},h("div",{class:"small muted"},"Average pooling"),mk(a=>a.reduce((s,x)=>s+x,0)/4))); }
  sel.onchange=load; load();
}
function size(root){
  const mk=v=>h("input",{type:"number",value:v,style:"width:70px"}); const n=mk(32),f=mk(5),p=mk(0),s=mk(1),k=mk(2); const out=h("div");
  root.append(h("div",{class:"row"},"Input size n ",n," filter f ",f," padding p ",p," stride s ",s," number of filters ",k),out);
  function run(){ const o=Math.floor((+n.value - +f.value + 2*+p.value)/(+s.value))+1; out.innerHTML=`<div class="formula">output = ⌊(n − f + 2p) / s⌋ + 1 = ⌊(${n.value} − ${f.value} + 2·${p.value}) / ${s.value}⌋ + 1 = <b>${o}</b><span class="cap">output volume = ${o} × ${o} × ${k.value} (depth = number of filters)</span></div>`; }
  [n,f,p,s,k].forEach(e=>e.oninput=run); run();
}
document.addEventListener("prep-ready",()=>{
  document.querySelectorAll("[data-widget=conv]").forEach(conv);
  document.querySelectorAll("[data-widget=pool]").forEach(pool);
  document.querySelectorAll("[data-widget=convsize]").forEach(size);
});
})();
