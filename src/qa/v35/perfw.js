// 換裝間的速度（手機慢 4 倍）：node perfw.js <hero>
const R=require('/home/claude/w/s7/qa/v34/fin/r2.js');(async()=>{const hero=process.argv[2]||'princess';const b=await R.launch();const p=await R.open(b,'c',{hero,tod:'day'});await R.w(p,900);const cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
await R.ev(p,`(()=>{try{ITEMS.forEach(i=>{S.owned=S.owned||{};if(Array.isArray(S.owned)){if(!S.owned.includes(i.id))S.owned.push(i.id)}else S.owned[i.id]=1})}catch(e){}S.tutWard=1;S.newPrize=null;window.__LT=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>__LT.push(Math.round(e.duration)))).observe({entryTypes:['longtask']})})()`);
const out=[];const T=async(name,js)=>{const r=await p.evaluate(async([js])=>{const t0=performance.now();__LT.length=0;window.__ev(js);const t1=performance.now();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const t2=performance.now();return [Math.round(t1-t0),Math.round(t2-t0)]},[js]);await R.w(p,3500);const lt=await R.ev(p,'[__LT.length,Math.max(0,...__LT),__LT.reduce((a,b)=>a+b,0)]');out.push(name+' 開 '+r.join('/')+' 之後長工作 '+lt.join('/'))};
await T('換裝間',`go('wardrobe')`);const n=await R.ev(p,`[...document.querySelectorAll('#tabs button,.tabs button')].map(x=>x.textContent.trim())`);
for(const t of ['裙子','衣服','頭飾','道具','飾品','鞋子','寵物']){const i=n.indexOf(t);if(i<0)continue;await T(t,`[...document.querySelectorAll('#tabs button,.tabs button')][${i}].click()`)}
// 換一件衣服：預覽圖重畫
await T('換一件',`[...document.querySelectorAll('#tabs button,.tabs button')][3].click()`);await T('點第 3 件',`document.querySelectorAll('#opts button')[3].click()`);
console.log(hero,process.env.APPURL.slice(16,21),'\n '+out.join('\n '));await b.close()})()
