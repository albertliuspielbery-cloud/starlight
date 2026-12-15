// M30：大地圖、故事、小遊戲、寵物小屋、故事屋預覽（iPhone）。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const E=process.env;
(async()=>{const b=await L.chromium.launch();
for(const dev of (E.DEVS||'iphone').split(',')){const p=await L.open(b,{dev,scale:1,v2:{gateTour:1,parkTour:1,festAutoOff:true,parkSeen:{puzzle9:3,bath24:3}},save:L.save55('princess',{liteUser:true,lite:false})});
 for(const sc of (E.SC||'world,vine6,chef5,photo8,storyhouse').split(',')){await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('${sc}')})()`);await p.waitForTimeout(2500);
  await L.ev(p,'hush()');const t=await p.evaluate(()=>[...document.querySelectorAll('#screen button')].slice(0,14).map(b=>(b.id||b.className).slice(0,24)+':'+b.innerText.replace(/\s+/g,'').slice(0,8)).join(' | '));console.log(sc,'::',t);
  await p.screenshot({path:`${__dirname}/raw/x-${dev}-${sc}.jpg`,type:'jpeg',quality:60})}
 await p.ctx.close()}
await b.close()})();
