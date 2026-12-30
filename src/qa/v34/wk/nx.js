// 選單的下一層：練習主題、故事屋、塗色本、畫冊、迷宮選單、圖鑑、收集冊、手作
const R=require('../fin/r2.js');(async()=>{const b=await R.launch();for(const q of (process.argv[2]||'c:day').split(',')){const [k,t]=q.split(':');const p=await R.open(b,k,{tod:t,scale:1.5});const O=n=>`/tmp/cz/wk/nx_${k}_${t}_${n}.png`;
await R.go(p,'practice');await R.w(p,1500);for(const c of ['注音','數學']){await p.evaluate(c=>{const e=[...document.querySelectorAll('.pmcat,.pmtab')].find(x=>(x.getAttribute('aria-label')||x.textContent).includes(c));e&&e.click()},c);await R.w(p,2600);await R.clr(p);await p.screenshot({path:O('pr_'+(c==='注音'?'zy':'ma'))})}
for(const s of ['storyhouse','coloring','album','maze33','dex','cbook','craft23']){await R.go(p,s).catch(e=>console.log(s,e.message.slice(0,80)));await R.w(p,3200);await R.clr(p);await p.screenshot({path:O(s)});console.log(s,await p.evaluate(()=>__ev('S.screen')))}
R.errs(p,q);await p.context().close()}await b.close()})();
