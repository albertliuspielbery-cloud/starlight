// 故事小事件截圖：node t1.js <寬x高,寬x高> <princess|prince> <章,章|all> <輸出資料夾> [lite]
const L=require('/home/claude/w/s7_a31/qa/s7/lib.js');const fs=require('fs');
const ALL=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,46,47,48,49,50,51,52,53,54,55];
(async()=>{const vps=process.argv[2].split(',').map(s=>s.split('x').map(Number)),hero=process.argv[3]||'princess',chs=process.argv[4]==='all'?ALL:process.argv[4].split(',').map(Number),out=process.argv[5],lite=process.argv[6]==='lite';
fs.mkdirSync(out,{recursive:true});const b=await L.chromium.launch();const errs=[];
for(const [w,h] of vps){const {page,ctx}=await L.open(b,{vp:{width:w,height:h},ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:70,ch:69,progs:Array(70).fill(10)})});
 page.on('console',m=>{const t=m.text();if(/st33|n33|st19|st26|st27/.test(t))errs.push('log '+t)});
 const ev=s=>page.evaluate(s=>__ev(s),s);await page.waitForTimeout(1500);await ev(`S.lite=${lite};document.body.classList.toggle('lite',${lite});0`);
 for(const c of chs){await ev(`go('story19',{mode:'full',c:${c-1}});0`);
  await page.waitForFunction(()=>document.querySelector('.st19 #next'),null,{timeout:20000}).catch(()=>errs.push('no story '+c));
  for(let k=0;k<20;k++){const t=await ev(`(document.querySelector('.st19text')||{}).textContent||''`);const j=await ev(`ST33.NEW[${c-1}].indexOf(${JSON.stringify(t)})`);
   if(j>=0){await page.waitForTimeout(k&&j===0?1100:950);
    const m=await ev(`(()=>{const s=document.querySelector('.st19stage .scene'),a=s&&s.querySelector('.actors');if(!a)return 'NO SCENE';const R=s.getBoundingClientRect();const o=[...a.children].map(x=>x.getBoundingClientRect()).filter(r=>r.width);const p=s.querySelector('.st19comp');const q=p&&p.getBoundingClientRect();
      const out=o.filter(r=>r.left<R.left-2||r.right>R.right+2||r.top<R.top-2).length;const big=o.reduce((m,r)=>Math.max(m,r.height),0);return [Math.round(R.width)+'x'+Math.round(R.height),'h'+Math.round(big),out?'OUT'+out:'',q?'pet'+Math.round(q.height):'nopet',s.classList.contains('s33')?'':'NOTNEW',document.documentElement.scrollWidth>innerWidth?'HSCROLL':''].filter(Boolean).join(' ')})()`);
    console.log(w+'x'+h,c+'-'+(j+1),m);await page.screenshot({path:`${out}/${w}_${c}_${j+1}.jpg`,type:'jpeg',quality:82});if(j===3)break}
   await ev(`(()=>{const n=document.querySelector('.st19 #next');n.disabled=false;n.click()})();0`);await page.waitForTimeout(j>=0?60:80)}
 }await ctx.close()}
console.log('errors',JSON.stringify([...new Set(errs)].slice(0,12)));await b.close()})();
