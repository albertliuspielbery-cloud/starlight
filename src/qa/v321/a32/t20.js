// 小手指：node t20.js <寬x高> <princess|prince> <章,章> <輸出資料夾> [ev=只看小事件] [lite]
const L=require('/home/claude/w/s7_a31/qa/s7/lib.js');const fs=require('fs');
(async()=>{const [w,h]=process.argv[2].split('x').map(Number),hero=process.argv[3],chs=process.argv[4].split(',').map(Number),out=process.argv[5],only=process.argv.includes('ev'),lite=process.argv.includes('lite');
fs.mkdirSync(out,{recursive:true});const b=await L.chromium.launch();const errs=[];
const {page,ctx}=await L.open(b,{vp:{width:w,height:h},ver:'app',hero,owned:['full'],errs,save:L.save40(hero,{chDone:70,ch:69,progs:Array(70).fill(10)})});
page.on('console',m=>{const t=m.text();if(/st33|n33|st19|st26|st27/.test(t))errs.push('log '+t)});
const ev=s=>page.evaluate(s=>__ev(s),s);await page.waitForTimeout(1500);await ev(`S.lite=${lite};document.body.classList.toggle('lite',${lite});0`);
for(const c of chs){await page.waitForTimeout(500);await ev(`go('story19',{mode:'full',c:${c-1}});0`);await page.waitForTimeout(1100);let n=0;
 for(let k=0;k<24;k++){const ok=await page.waitForFunction(()=>document.querySelector('.st19 #next'),null,{timeout:15000}).catch(()=>0);if(!ok)break;
  const t=await ev(`(document.querySelector('.st19text')||{}).textContent||''`);const j=await ev(`((ST26.NEW||{})[${c-1}]||[]).indexOf(${JSON.stringify(t)})`);
  if(!only||j>=0){await page.waitForFunction(()=>document.querySelector('.st19fing.on'),null,{timeout:3500}).catch(()=>0);await page.waitForTimeout(260);n++;
   const m=await ev(`(()=>{const f=document.querySelector('.st19fing');if(!f.classList.contains('on'))return '沒有手指 '+document.querySelector('.st19').className;const r=f.getBoundingClientRect(),F=document.querySelector('.st19frame').getBoundingClientRect();const x=r.left+r.width*.44,y=r.top+r.height*.1;const g=[...document.querySelectorAll('.st19tap')].filter(e=>e.getAnimations().some(a=>a.effect&&a.effect.getTiming().iterations===Infinity)).map(e=>(e.getAttribute('class')||e.tagName).slice(0,30));f.style.visibility='hidden';const e=document.elementFromPoint(x,y);f.style.visibility='';const a=e&&e.closest('.st19tap');return '指 '+(a?a.tagName+'.'+(a.getAttribute('class')||''):'空的 '+(e&&e.tagName+'.'+(e.getAttribute('class')||'')))+(r.left<F.left-1||r.right>F.right+1||r.bottom>F.bottom+6?' 出框':'')})()`);
   const sp=await ev(`(()=>{const s=document.querySelector('.st19say');return s?(s.classList.contains('st19nr')?'旁白':'有人說'):'-'})()`);
   console.log(`${c}-${n}${j>=0?'*'+(j+1):''} [${sp}] ${m} ｜ ${t.slice(0,34)}`);const r=await page.evaluate(()=>{const r=document.querySelector('.st19frame').getBoundingClientRect();return {x:Math.max(0,r.left),y:Math.max(0,r.top),width:Math.min(innerWidth-Math.max(0,r.left),r.width),height:Math.min(innerHeight-Math.max(0,r.top),r.height+8)}});
   await page.screenshot({path:`${out}/${String(c).padStart(2,'0')}_${String(n).padStart(2,'0')}.jpg`,type:'jpeg',quality:80,clip:r})}
  const more=await ev(`(()=>{const n=document.querySelector('.st19 #next');if(!n)return 0;const l=!/下一頁/.test(n.textContent);if(l)return 0;n.disabled=false;n.click();return 1})()`);if(!more)break;await page.waitForTimeout(60)}}
console.log('errors',JSON.stringify([...new Set(errs)].filter(e=>!/promo\.json/.test(e)).slice(0,12)));await b.close()})();
