const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',hero:process.env.H||'princess',owned:['full'],errs});
await page.evaluate(k=>{window.__K=[k]},process.env.H==='prince'?'b':'g');const r=await page.evaluate(()=>__ev(`(()=>{const out={items:{},bb:{},pa:{},err:[]};
 const IT=typeof ITEMS!=='undefined'?ITEMS:Object.entries(ITEM).map(([id,v])=>Object.assign({id},v));
 IT.forEach(it=>{const s=it.slot;if(!s)return;(out.items[s]=out.items[s]||[]).push(it.id+(it.boy?'(b)':'')+(it.girl?'(g)':''))});
 const box=document.createElement('div');box.style.cssText='position:fixed;left:0;top:0;width:240px;height:344px;';document.body.appendChild(box);
 const SL=['head','neck','ear','clip','prop','back','wrist'];
 for(const k of (window.__K||['g','b'])){window.HERO=k==='b'?'prince':'princess';
  IT.forEach(it=>{if(!SL.includes(it.slot))return;const look={dress:k==='b'?'b_basic':'basic',hair:'brown'};look[it.slot]=it.id;
   try{const s=k==='b'?boySVG(look,''):(window.HERO='princess',princess(look,''));box.innerHTML=s;const sv=box.querySelector('svg');sv.style.width='240px';sv.style.height='344px';
    const gs=[...sv.querySelectorAll('g.fx8[data-fx8]')];if(!gs.length){out.err.push(k+':'+it.slot+':'+it.id+' nofx');return}
    // bbox of content only (exclude fx children)
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;gs.forEach(g=>{[...g.children].forEach(c=>{if(/fx8|mask|linearGradient/.test((c.getAttribute('class')||'')+c.tagName)||c.tagName==='mask'||c.tagName==='linearGradient')return;if(c.tagName==='g'&&c.getAttribute('mask'))return;try{const bb=c.getBBox();if(!bb.width&&!bb.height)return;x0=Math.min(x0,bb.x);y0=Math.min(y0,bb.y);x1=Math.max(x1,bb.x+bb.width);y1=Math.max(y1,bb.y+bb.height)}catch(e){}})});
    if(x0<1e9)out.bb[k+':'+it.slot+':'+it.id]=[x0,y0,x1-x0,y1-y0].map(v=>Math.round(v*10)/10)}catch(e){out.err.push(k+':'+it.id+' '+e.message)}})}
 window.HERO='princess';
 IT.filter(it=>it.slot==='petacc').forEach(it=>{try{box.innerHTML='<svg viewBox="0 0 120 110">'+petAcc(it.id,'zz')+'</svg>';const g=box.querySelector('g.fx8pa');const bb=(g||box.querySelector('svg')).getBBox();out.pa[it.id]=[bb.x,bb.y,bb.width,bb.height].map(v=>Math.round(v*10)/10)}catch(e){out.err.push('pa '+it.id+' '+e.message)}});
 box.remove();return JSON.stringify(out)})()`));
require('fs').writeFileSync(process.env.H?'probe_'+process.env.H+'.json':'probe.json',r);const o=JSON.parse(r);
for(const s in o.items)console.log(s,o.items[s].length,o.items[s].join(' '));console.log('err',o.err.slice(0,30),o.err.length);console.log('bb',Object.keys(o.bb).length,'pa',Object.keys(o.pa).length);
console.log(errs.slice(0,5));await b.close()})();
