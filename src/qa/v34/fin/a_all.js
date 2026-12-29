// 改過的畫面一次看：我的家朋友、大門提示、認識新朋友、評分卡、合照、農場、浴室
const R=require('./lib.js');(async()=>{const b=await R.chromium.launch();const T=(process.env.K||'a,c').split(',');
for(const k of T){const hero=k==='b'||k==='d'?'prince':'princess';
 {const p=await R.open(b,k,{ph:'day',hero});await R.ev(p,`(()=>{const o=V2.wish36=V2.wish36||{};Object.assign(o,{l:o.l||[],c:o.c||{},q:['y','g']})})()`);await R.go(p,'park');await R.w(p,2300);await R.clean(p);await R.w(p,200);await R.shot(p,`v_${k}_park`);
  await R.ev(p,`(()=>{hush();MEET36.open('mia',{again:1})})()`);await R.w(p,900);await R.shot(p,`v_${k}_meet`);await R.clean(p);
  for(const ph of ['dusk','night']){await p.evaluate(x=>{window.__TOD36=x},ph);await R.go(p,'farm');await R.w(p,1500);await R.clean(p);await R.w(p,200);await R.shot(p,`v_${k}_farm_${ph}`)}
  console.log(k,p.errs.slice(0,3));await p.ctx.close()}}
await b.close()})();
