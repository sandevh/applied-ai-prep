/* Week 9 practice: every question is generated fresh, with a worked solution */
(function(){
const R=window.DrillR; const {int,pick,dec,f,k}=R;
const sum=a=>a.reduce((s,v)=>s+v,0);
const mat=(n,m,fn)=>[...Array(n)].map((_,i)=>[...Array(m)].map((_,j)=>fn(i,j)));
/* a grid as a small table; hl = list of [row, col] to highlight */
const grid=(M,label,hl=[])=>`<div style="display:inline-block;vertical-align:top;margin:0 14px 8px 0">${label?`<div class="small muted">${label}</div>`:""}<table class="mono center" style="width:auto;border-collapse:collapse">${M.map((row,i)=>`<tr>${row.map((v,j)=>`<td style="min-width:2.2em;padding:3px 6px;border:1px solid var(--line)${hl.some(([a,b])=>a===i&&b===j)?";background:var(--hl);font-weight:700":""}">${String(v).replace("-","−")}</td>`).join("")}</tr>`).join("")}</table></div>`;
const patchCells=(r,c,f)=>{ const o=[]; for(let a=0;a<f;a++) for(let b=0;b<f;b++) o.push([r+a,c+b]); return o; };
const convAt=(I,F,r,c)=>{ let s=0; for(let a=0;a<F.length;a++) for(let b=0;b<F.length;b++) s+=I[r+a][c+b]*F[a][b]; return s; };
const conv=(I,F)=>{ const o=I.length-F.length+1; return mat(o,o,(i,j)=>convAt(I,F,i,j)); };
/* step-per-row working for one convolution cell */
const convWork=(I,F,r,c)=>{ const fz=F.length; const rows=[]; let tot=0;
  for(let a=0;a<fz;a++){ const prods=[]; let rs=0; for(let b=0;b<fz;b++){ const x=I[r+a][c+b], w=F[a][b]; prods.push(`${k(x,4,true)}{\\cdot}${k(w,4,true)}`); rs+=x*w; } tot+=rs; rows.push(`\\text{row ${a+1}: } & ${prods.join(" + ")} = ${k(rs)}`); }
  rows.push(`\\text{total: } & ${tot}`); return `$$\\begin{aligned} ${rows.join(" \\\\ ")} \\end{aligned}$$`; };
const ord=["1st","2nd","3rd","4th","5th"];

window.DRILLS_W09=[

/* 1 ─ image size in numbers */
{ id:"w09-pixels", title:"How many numbers is an image?",
  desc:"height × width × channels (1 for greyscale, 3 for colour).",
  gen(){
    const s=pick([28,32,64,96,100,128,224]); const col=Math.random()<0.6; const c=col?3:1; const n=s*s*c;
    return {
      q:`<p>A ${s} × ${s} ${col?"colour (RGB)":"greyscale"} image. How many numbers represent it?</p>`,
      fields:[{label:"numbers",answer:n,tol:0}],
      sol:`$$\\begin{aligned} ${s}\\times${s} &= ${s*s} \\text{ pixels} \\\\ ${s*s}\\times${c} &= ${n} \\end{aligned}$$<p>${col?"Three channels: red, green and blue.":"Greyscale has one channel."}</p>`
    };
  }},

/* 2 ─ one convolution output cell */
{ id:"w09-conv-cell", title:"One convolution output",
  desc:"Place the filter on the patch, multiply cell by cell, add the products. Stride 1, no padding.",
  gen(){
    const n=pick([4,5,5]); const fz=n===4?pick([2,3]):3; const bin=Math.random()<0.5;
    const I=mat(n,n,()=>bin?int(0,1):int(0,5)); const F=mat(fz,fz,()=>bin?int(0,1):pick([-1,0,1,1,2]));
    const o=n-fz+1; const r=int(0,o-1), c=int(0,o-1); const v=convAt(I,F,r,c);
    return {
      q:`<div>${grid(I,`Image (${n} × ${n})`,patchCells(r,c,fz))}${grid(F,`Filter (${fz} × ${fz})`)}</div><p>The feature map is ${o} × ${o}. What is its value at row ${r+1}, column ${c+1}? (Its patch is highlighted.)</p>`,
      fields:[{label:"value",answer:v,tol:0}],
      sol:`<p>Patch: rows ${r+1}–${r+fz}, columns ${c+1}–${c+fz}. Each product is image × filter.</p>${convWork(I,F,r,c)}`
    };
  }},

/* 3 ─ a whole (small) feature map */
{ id:"w09-conv-map", title:"A whole feature map",
  desc:"4 × 4 image, 3 × 3 filter, stride 1, no padding: the filter fits in 2 × 2 positions.",
  gen(){
    const I=mat(4,4,()=>int(0,4)); const F=mat(3,3,()=>pick([-1,0,0,1,1,2])); const M=conv(I,F);
    const pos=[[0,0],[0,1],[1,0],[1,1]]; const names=["top-left","top-right","bottom-left","bottom-right"];
    return {
      q:`<div>${grid(I,"Image (4 × 4)")}${grid(F,"Filter (3 × 3)")}</div><p>Compute all four values of the 2 × 2 feature map.</p>`,
      fields:pos.map(([i,j],t)=>({label:names[t],answer:M[i][j],tol:0})),
      sol:pos.map(([i,j],t)=>`<p><b>${names[t]}</b> (rows ${i+1}–${i+3}, columns ${j+1}–${j+3}):</p>${convWork(I,F,i,j)}`).join("")+`<p>Feature map: ${M.map(r=>r.join(" ")).join(" / ")}.</p>`
    };
  }},

/* 4 ─ which filter produced this map? */
{ id:"w09-which-filter", title:"Which filter made this map?",
  desc:"Mock 2 Q1 style. Check the top-left cell for every option, cross out mismatches, then test the survivors on more cells.",
  gen(){
    let I,opts,ans,maps;
    do{ I=mat(5,5,()=>int(0,1)); opts=[...Array(4)].map(()=>mat(3,3,()=>int(0,1)));
      maps=opts.map(F=>conv(I,F)); ans=int(0,3);
    }while(maps.some((m,i)=>i!==ans&&JSON.stringify(m)===JSON.stringify(maps[ans]))||new Set(opts.map(o=>JSON.stringify(o))).size<4);
    const T=maps[ans]; const cells=[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]];
    let alive=[0,1,2,3]; const steps=[];
    for(const [i,j] of cells){ if(alive.length===1) break;
      const vals=alive.map(o=>({o,v:maps[o][i][j]})); const keep=vals.filter(x=>x.v===T[i][j]).map(x=>x.o);
      steps.push(`<p>Cell (row ${i+1}, col ${j+1}), target <b>${T[i][j]}</b>: ${vals.map(x=>`option ${x.o+1} → ${x.v} ${x.v===T[i][j]?"✓":"✗"}`).join(", ")}.</p>`); alive=keep; }
    return {
      q:`<div>${grid(I,"Image (5 × 5)")}${grid(T,"Feature map (3 × 3)")}</div><p>Stride 1, no padding. Which filter produced the map?</p><div>${opts.map((F,i)=>grid(F,`Option ${i+1}`)).join("")}</div>`,
      fields:[{label:"option number",answer:ans+1,tol:0}],
      sol:`${steps.join("")}<p>Only option <b>${ans+1}</b> survives. Its full map is ${T.map(r=>r.join(" ")).join(" / ")}.</p><p>With 0/1 grids, each value is simply the number of cells that are 1 in both the patch and the filter.</p>`
    };
  }},

/* 5 ─ output size and depth */
{ id:"w09-outsize", title:"Convolution output size",
  desc:"width = (n + 2p − f)/s + 1, rounding down before adding 1. Depth = number of filters.",
  gen(){
    let n,fz,p,s;
    do{ n=pick([7,10,28,32,56,64,128,224,227]); fz=pick([1,3,3,5,7,11]); p=pick([0,0,1,2,3]); s=pick([1,1,2,2,4]); }while(n+2*p<fz||fz>n);
    const K=pick([2,6,16,32,64,96]); const C=pick([1,3,16,64]); const top=n+2*p-fz; const w=Math.floor(top/s)+1;
    return {
      q:`<p>Input ${n} × ${n} × ${C}. A convolutional layer has ${K} filters of size ${fz} × ${fz}, stride ${s}, padding ${p}.</p><p>Find the output width and depth.</p>`,
      fields:[{label:"width",answer:w,tol:0},{label:"depth",answer:K,tol:0}],
      sol:`$$\\begin{aligned} n + 2p - f &= ${n} + ${2*p} - ${fz} = ${top} \\\\ ${top} \\div ${s} &= ${f(top/s,2)}${top%s?` \\to ${Math.floor(top/s)}`:""} \\\\ \\text{width} &= ${Math.floor(top/s)} + 1 = ${w} \\end{aligned}$$<p>${top%s?"The division wasn't exact, so it was rounded down. ":""}Depth = number of filters = <b>${K}</b> (the input's ${C} channel${C>1?"s are":" is"} combined inside each filter). Output: ${w} × ${w} × ${K}.</p>`
    };
  }},

/* 6 ─ parameters of a conv layer */
{ id:"w09-params", title:"Parameters in a convolutional layer",
  desc:"(f × f × input channels + 1 bias) × number of filters.",
  gen(){
    const fz=pick([1,3,3,5,7]), C=pick([1,3,3,16,32,64]), K=pick([2,4,8,16,32,64]);
    const wpf=fz*fz*C, tot=(wpf+1)*K;
    return {
      q:`<p>A layer receives an input with ${C} channel${C>1?"s":""} and applies ${K} filters, each ${fz} × ${fz}. How many weights does each filter have, and how many trainable parameters does the layer have (including biases)?</p>`,
      fields:[{label:"weights per filter",answer:wpf,tol:0},{label:"total parameters",answer:tot,tol:0}],
      sol:`$$\\begin{aligned} ${fz}\\times${fz}\\times${C} &= ${wpf} \\text{ weights} \\\\ ${wpf} + 1 &= ${wpf+1} \\text{ per filter} \\\\ ${wpf+1}\\times${K} &= ${tot} \\end{aligned}$$<p>Each filter spans all ${C} input channel${C>1?"s":""}, and has one bias. The image's height and width don't matter.</p>`
    };
  }},

/* 7 ─ max pooling */
{ id:"w09-maxpool", title:"2 × 2 max pooling",
  desc:"Split into non-overlapping 2 × 2 blocks (stride 2) and keep the largest value of each.",
  gen(){
    const M=mat(4,4,()=>int(0,99)); const B=[[0,0],[0,2],[2,0],[2,2]]; const names=["top-left","top-right","bottom-left","bottom-right"];
    const blk=([r,c])=>[M[r][c],M[r][c+1],M[r+1][c],M[r+1][c+1]];
    return {
      q:`${grid(M,"Feature map (4 × 4)")}<p>Apply 2 × 2 max pooling with stride 2.</p>`,
      fields:B.map((b,t)=>({label:names[t],answer:Math.max(...blk(b)),tol:0})),
      sol:`$$\\begin{aligned} ${B.map((b,t)=>`\\text{${names[t]}: } & \\max(${blk(b).join(", ")}) = ${Math.max(...blk(b))}`).join(" \\\\ ")} \\end{aligned}$$<p>Pooled map: ${Math.max(...blk(B[0]))} ${Math.max(...blk(B[1]))} / ${Math.max(...blk(B[2]))} ${Math.max(...blk(B[3]))}.</p>`
    };
  }},

/* 8 ─ average pooling */
{ id:"w09-avgpool", title:"2 × 2 average pooling",
  desc:"Same blocks as max pooling, but keep each block's mean (add the four, divide by 4).",
  gen(){
    const M=mat(4,4,()=>int(0,40)); const B=[[0,0],[0,2],[2,0],[2,2]]; const names=["top-left","top-right","bottom-left","bottom-right"];
    const blk=([r,c])=>[M[r][c],M[r][c+1],M[r+1][c],M[r+1][c+1]];
    return {
      q:`${grid(M,"Feature map (4 × 4)")}<p>Apply 2 × 2 <b>average</b> pooling with stride 2.</p>`,
      fields:B.map((b,t)=>({label:names[t],answer:sum(blk(b))/4,tol:0.01})),
      sol:`$$\\begin{aligned} ${B.map((b,t)=>`\\text{${names[t]}: } & \\tfrac{${blk(b).join(" + ")}}{4} = \\tfrac{${sum(blk(b))}}{4} = ${k(sum(blk(b))/4)}`).join(" \\\\[4pt] ")} \\end{aligned}$$`
    };
  }},

/* 9 ─ ReLU then max pool */
{ id:"w09-relu-pool", title:"ReLU, then max pooling",
  desc:"ReLU turns every negative value into 0; then 2 × 2 max pooling with stride 2.",
  gen(){
    const M=mat(4,4,()=>int(-9,9)); const Rl=M.map(r=>r.map(v=>Math.max(0,v)));
    const B=[[0,0],[0,2],[2,0],[2,2]]; const names=["top-left","top-right","bottom-left","bottom-right"];
    const blk=(X,[r,c])=>[X[r][c],X[r][c+1],X[r+1][c],X[r+1][c+1]];
    return {
      q:`${grid(M,"Feature map after convolution")}<p>Apply ReLU, then 2 × 2 max pooling (stride 2). Give the four outputs.</p>`,
      fields:B.map((b,t)=>({label:names[t],answer:Math.max(...blk(Rl,b)),tol:0})),
      sol:`<p>After ReLU (negatives → 0):</p>${grid(Rl,"")}$$\\begin{aligned} ${B.map((b,t)=>`\\text{${names[t]}: } & \\max(${blk(Rl,b).join(", ")}) = ${Math.max(...blk(Rl,b))}`).join(" \\\\ ")} \\end{aligned}$$<p>A block that was all negative becomes 0.</p>`
    };
  }},

/* 10 ─ one CNN stage: conv then pool */
{ id:"w09-stage", title:"One CNN stage: conv → ReLU → pool",
  desc:"Convolution size with (n + 2p − f)/s + 1, ReLU keeps the size, 2 × 2 pooling with stride 2 halves it. Depth = filters.",
  gen(){
    const n=pick([8,16,28,32,56,64,224]); const fz=pick([3,3,5]); const p=pick([0,(fz-1)/2]); const K=pick([2,8,16,32,64]); const C=pick([1,3]);
    const cw=(n+2*p-fz)+1; const pw=Math.floor((cw-2)/2)+1;
    return {
      q:`<p>Input ${n} × ${n} × ${C}. Stage: convolution with ${K} filters of ${fz} × ${fz}, stride 1, padding ${p}; then ReLU; then 2 × 2 max pooling with stride 2.</p><p>Find the width after the convolution, the width after pooling, and the final depth.</p>`,
      fields:[{label:"width after conv",answer:cw,tol:0},{label:"width after pool",answer:pw,tol:0},{label:"depth",answer:K,tol:0}],
      sol:`$$\\begin{aligned} \\text{conv: } & \\frac{${n} + ${2*p} - ${fz}}{1} + 1 = ${cw} \\\\ \\text{ReLU: } & ${cw} \\text{ (unchanged)} \\\\ \\text{pool: } & \\left\\lfloor\\frac{${cw} - 2}{2}\\right\\rfloor + 1 = ${pw} \\end{aligned}$$<p>Depth = ${K} filters; pooling keeps it. Output: ${pw} × ${pw} × ${K}.</p>`
    };
  }},

/* 11 ─ MobileNet saving */
{ id:"w09-mobilenet", title:"Standard vs depthwise-separable convolution",
  desc:"Standard: k × k × C<sub>in</sub> × C<sub>out</sub>. Depthwise: k × k × C<sub>in</sub>. Pointwise: C<sub>in</sub> × C<sub>out</sub>. (Weights only.)",
  gen(){
    const ci=pick([8,16,32,64,128]), co=pick([16,32,64,128,256]); const kz=3;
    const std=kz*kz*ci*co, dw=kz*kz*ci, pw=ci*co, tot=dw+pw;
    return {
      q:`<p>${ci} input channels, ${co} output channels, ${kz} × ${kz} filters. How many weights does a standard convolution need, and how many does MobileNet's depthwise + pointwise version need?</p>`,
      fields:[{label:"standard",answer:std,tol:0},{label:"depthwise + pointwise",answer:tot,tol:0}],
      sol:`$$\\begin{aligned} \\text{standard} &= ${kz}\\times${kz}\\times${ci}\\times${co} = ${std} \\\\ \\text{depthwise} &= ${kz}\\times${kz}\\times${ci} = ${dw} \\\\ \\text{pointwise} &= ${ci}\\times${co} = ${pw} \\\\ \\text{together} &= ${dw} + ${pw} = ${tot} \\end{aligned}$$<p>About ${f(std/tot,1)} times fewer weights.</p>`
    };
  }},

/* 12 ─ stacked 3x3 filters (VGG) */
{ id:"w09-vgg", title:"Stacked 3 × 3 filters (VGG)",
  desc:"Each extra 3 × 3 layer widens the view by 2. Weights are proportional to 9 per layer, against f × f for one big filter.",
  gen(){
    const L=pick([2,3,4,5]); const rf=2*L+1;
    return {
      q:`<p>${L} convolutional layers of 3 × 3 are stacked. What size of area (one side) does a unit in the top layer see, how many weights is the stack proportional to, and how many would one filter covering that area need?</p>`,
      fields:[{label:"area side",answer:rf,tol:0},{label:"stack",answer:9*L,tol:0},{label:"one big filter",answer:rf*rf,tol:0}],
      sol:`$$\\begin{aligned} \\text{area} &= 3 + 2\\times(${L} - 1) = ${rf} \\\\ \\text{stack} &= ${L}\\times(3\\times3) = ${9*L} \\\\ \\text{one } ${rf}\\times${rf} &= ${rf*rf} \\end{aligned}$$<p>The stack sees the same ${rf} × ${rf} area with fewer weights and ${L} ReLUs instead of one.</p>`
    };
  }},

/* 13 ─ mini-batches */
{ id:"w09-batches", title:"Mini-batches and epochs",
  desc:"One weight update per batch. Updates per epoch = training images ÷ batch size.",
  gen(){
    const B=pick([16,32,50,64,100,128,256]); const nb=int(20,800); const N=B*nb; const E=pick([5,10,20,50]);
    return {
      q:`<p>A training set has ${N} images and the batch size is ${B}. How many updates happen in one epoch, and in ${E} epochs?</p>`,
      fields:[{label:"per epoch",answer:nb,tol:0},{label:`${E} epochs`,answer:nb*E,tol:0}],
      sol:`$$\\begin{aligned} \\text{per epoch} &= ${N} \\div ${B} = ${nb} \\\\ ${E} \\text{ epochs} &= ${nb}\\times${E} = ${nb*E} \\end{aligned}$$`
    };
  }},
];
})();
