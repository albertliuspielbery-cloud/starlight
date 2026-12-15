const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10)})});
await page.evaluate(()=>__ev(`go('room')`));await page.waitForTimeout(2500);
const h=await page.evaluate(()=>JSON.stringify([...document.querySelectorAll('#screen .rmhit,#screen .rtclock,#screen .r99pot,#screen .rmball')].map(b=>({c:b.className,a:b.getAttribute('aria-label'),d:Object.assign({},b.dataset),s:b.getAttribute('style')}))));console.log(h);const r=await page.evaluate(()=>{const svgs=[...document.querySelectorAll('#screen svg')].filter(s=>s.getBoundingClientRect().width>400);const s=svgs[0];if(!s)return 'nosvg';
 const cls=new Map();s.querySelectorAll('[class]').forEach(e=>{const c=e.getAttribute('class');cls.set(c,(cls.get(c)||0)+1)});
 return JSON.stringify({vb:s.getAttribute('viewBox'),n:svgs.length,cls:[...cls.entries()].slice(0,80),top:[...s.children].map(c=>c.tagName+'.'+(c.getAttribute('class')||'')+'#'+(c.id||'')).slice(0,40),btns:[...document.querySelectorAll('#screen button')].map(b=>b.className+':'+b.textContent.trim().slice(0,8)).slice(0,30)})});
console.log(r);await page.screenshot({path:'shots/z_room.jpg',type:'jpeg',quality:70});await b.close()})();
