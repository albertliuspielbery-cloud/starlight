// 最後驗（mix）：遊樂園送星星月亮鐘、第 57 章小客人送咕咕鐘→房間、第 60 章結局頁；node t_final.js <hero> <WxH>
const L=require('../../s7/lib.js');const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';const hero=process.argv[2]||'prince';const vp=(process.argv[3]||'390x844').split('x').map(Number);
const shot=async(p,n)=>p.screenshot({path:OUT+`fin_${n}_${hero}_${vp[0]}.jpg`,type:'jpeg',quality:70});
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],save:L.save40(hero,{chDone:57,ch:56,progs:Array(57).fill(10).concat([0,0,0])}),v2:{g25:{got:{},fresh:{},visit:{ch:56,round:1}}},errs,vp:{width:vp[0],height:vp[1]},voice:true});
 // 1. 遊樂園：送星星月亮鐘
 await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev("go('park')")});await page.waitForTimeout(1200);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));await page.waitForTimeout(2600);
 const g1=await page.evaluate(()=>!!document.querySelector('.g25card'));console.log('gift card',g1);if(g1)await shot(page,'gift');
 await page.evaluate(()=>{const b=document.querySelector('.g25ok');if(b)b.click()});await page.waitForTimeout(500);
 // 2. 第 57 章小客人：直接送咕咕鐘，去看看
 await page.evaluate(()=>{G25.give('clk30_cuckoo',{quiet:true});G25SEE.clock('clk30_cuckoo')});await page.waitForTimeout(2500);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 const ck=await page.evaluate(()=>{const c=document.querySelector('.rscene2 .rtclock');if(!c)return null;const r=c.getBoundingClientRect();return {cls:c.className,w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y)}});console.log('clock',JSON.stringify(ck));
 await page.evaluate(()=>{window.__rtNow=new Date(2026,11,8,15,0,10).getTime()});await page.click('.rscene2 .rtclock',{force:true});await page.waitForTimeout(1200);await shot(page,'cuckoo');await page.waitForTimeout(3000);
 const pk=await page.evaluate(()=>{const p=document.querySelector('.c30pick');if(!p)return null;const r=p.getBoundingClientRect();return {n:p.children.length,x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),bw:Math.round(p.children[0].getBoundingClientRect().width)}});console.log('picker',JSON.stringify(pk));await shot(page,'picker');
 const said=await page.evaluate(()=>(window.__V&&__V.said||[]).map(x=>x.t||x).filter(t=>/點|時鐘|禮物/.test(t)));console.log('said',JSON.stringify(said));
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
