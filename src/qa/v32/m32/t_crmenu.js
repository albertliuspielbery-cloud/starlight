// 手作小工坊選單：每種大小「開始做！」「我的作品」都看得到、點得到
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();let bad=0;
 for(const [n,w,h] of [['land',844,390],['sel',667,375],['se',375,667],['phone',390,844],['ipad',1180,820],['ipadp',820,1180]]){const errs=[];
  const {page:p}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:w,height:h},save:Object.assign(L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),name:'小美'}),{liteUser:true,wallet:500})});
  await p.waitForTimeout(2200);await p.evaluate(()=>__ev(`S.from='park';go('craft23')`)).catch(async e=>{console.log('go',e.message.slice(0,80))});await p.waitForTimeout(1500);
  const r=await p.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)};const m=document.querySelector('.cr23menu');return {menu:R(m),par:m&&R(m.parentElement),pc:m&&m.parentElement.className,mc:R(document.querySelector('.cr23mc')),go:R(document.querySelector('.cr23go')),gal:R(document.querySelector('.cr23gal')),opts:document.querySelectorAll('.cr23opt').length,last:R([...document.querySelectorAll('.cr23opt')].pop()),scr:(typeof __ev==='function')&&__ev('S.screen'),big:R(document.querySelector('.cr23big'))}});
  console.log(n,JSON.stringify(r));if(!r.go||r.go[3]>h||r.gal&&r.gal[3]>h)bad++;
  await p.screenshot({path:`qa/v32/m32/crm_${n}.jpg`,type:'jpeg',quality:60});
  await p.evaluate(()=>__ev(`go('world')`));await p.waitForTimeout(700);const m=await p.evaluate(()=>{const e=document.querySelector('.wnode.now')||[...document.querySelectorAll('.wnode.open,.wnode.done')].pop();if(!e)return 'none '+document.querySelectorAll('.wnode').length+' '+__ev('S.screen');const r=e.getBoundingClientRect();return [e.dataset.i,Math.round(r.top),Math.round(r.bottom)]});console.log(n,'地圖現在這章',m);if(!m||m[1]<0||m[2]>h)bad++;
  if(n==='ipad')await p.screenshot({path:'qa/v32/m32/world.jpg',type:'jpeg',quality:60});await p.close()}
 console.log(bad?'FAIL '+bad:'OK');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
