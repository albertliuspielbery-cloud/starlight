// M30：找第 1 張的大場景＋小遊戲進行中畫面（iPhone 預覽）。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const E=process.env;
(async()=>{const b=await L.chromium.launch();const dev=E.DEV||'iphone';
 const p=await L.open(b,{dev,scale:1,v2:{gateTour:1,parkTour:1,festAutoOff:true,parkSeen:{puzzle9:3,bath24:3,vine6:3,chef5:3,photo8:3}},save:L.save55('princess',{liteUser:true,lite:false})});
 const w=t=>p.waitForTimeout(t);const shot=k=>p.screenshot({path:`${__dirname}/raw/y-${dev}-${k}.jpg`,type:'jpeg',quality:60});
 const clickTxt=async(sel,re)=>p.evaluate(([sel,re])=>{const e=[...document.querySelectorAll(sel)].find(x=>new RegExp(re).test(x.innerText.replace(/\s+/g,'')));if(e){e.click();return true}return false},[sel,re]);
 for(const ch of (E.CHS||'6,26,36,44,51').split(',').filter(Boolean)){await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${ch-1});S.prog=10;startLevel(0);S.qs[0]='zhuyin'})()`);await w(1300);
  await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});await w(2600);await L.ev(p,'hush()');await shot('lv'+ch)}
 if(!E.NOGAME){
 await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('vine6')})()`);await w(2000);console.log('vine',await clickTxt('#screen button','十個十個'));await w(300);await clickTxt('#screen button','開始|出發|玩');await w(4000);await L.ev(p,'hush()');await shot('vine6');
 await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('chef5')})()`);await w(2000);console.log('chef',await clickTxt('#screen button','水果剉冰'));await w(300);await clickTxt('#screen button','開始做');await w(4000);await L.ev(p,'hush()');await shot('chef5');
 await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('photo8')})()`);await w(2000);console.log('photo',await clickTxt('#screen button','出發'));await w(4500);await L.ev(p,'hush()');await shot('photo8');
 await L.clean(p);await L.ev(p,`(()=>{setCh(50);S.from='park';go('story')})()`).catch(e=>console.log('story',e.message));await w(3000);await L.ev(p,'hush()');await shot('story');}
 console.log('errs',p.errs);await b.close()})();
