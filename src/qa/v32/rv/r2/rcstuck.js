// 回收手作「請大人幫忙」會不會卡住：用真的滑鼠點，三件作品各試很多次；卡住以後怎麼出來、材料有沒有少
const X=require('./lib.js');
(async()=>{const b=await X.L.chromium.launch();const c=await X.ctx(b,{ls:X.base({pp4:X.save({progs:Array(70).fill(10),ch:69,chDone:70,wallet:500}),pp4v2:X.v2({rc32:{m:{box:9,bottle:9,roll:9},n:1}})})});const g=await X.boot(c,'32');await g.W(3000);const {ev,W,page}=g;await ev(`S.lite=false;document.body.classList.remove('lite')`);
 const R={ok:0,stuck:0};let shotd=0;const neg=[];
 for(let i=0;i<24;i++){await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());S.from='park';go('craft23')`);await W(700);await ev(`__RC32.make('roll')`);await W(250);await ev(`document.querySelector('#rc32next').click()`);await W(500);
  const r=await page.evaluate(()=>{const e=document.querySelector('#rc32ask');if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]});if(!r){console.log(i,'沒有按鈕');continue}
  await page.evaluate(()=>{window.__d=null;document.querySelector('#rc32ask').addEventListener('click',()=>{const t=performance.now();requestAnimationFrame(n=>{window.__d=n-t})},{once:true})});
  const n0=g.errs.length;await page.mouse.click(r[0],r[1]);await W(i%3*7);let ok=false;for(let k=0;k<16;k++){await W(250);if(await ev(`!!__RC32.M()&&__RC32.M().step>=2`)){ok=true;break}}
  neg.push(+((await page.evaluate(()=>window.__d))||0).toFixed(1));if(ok)R.ok++;else{R.stuck++;if(!shotd){shotd=1;await g.shot('rc_stuck');console.log('卡住時',await ev(`JSON.stringify({step:__RC32.M().step,busy:__RC32.M().busy,btn:document.querySelector('#rc32ask').disabled})`),'錯誤',g.errs.slice(n0).slice(0,1));await W(6000);console.log('  再等 6 秒',await ev(`__RC32.M().step`));await ev(`document.querySelector('.p88back').click()`);await W(900);console.log('  按返回 →',await ev(`S.screen+' 材料 '+JSON.stringify(V2.rc32.m)`))}}}
 console.log('24 次：做得下去',R.ok,'卡住',R.stuck,'第一格動畫時間－按下去的時間(毫秒)',neg.join(' '));await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
