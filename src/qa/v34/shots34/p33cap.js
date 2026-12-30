// 寵物遊戲室：同一次進去連拍，挑有在玩的那一張。DEVS=iphone,ipad PETS=… N=張數 GAP=間隔  2026-12-31 星光工作室 Starlight Studio
const L=require('../../v33/shots33/lib');const E=process.env,PETS=(E.PETS||'kitty,puppy,dino,redpanda44,hamster31').split(',');
(async()=>{const b=await L.chromium.launch();for(const dev of (E.DEVS||'iphone,ipad').split(',')){const p=await L.open(b,{dev,hero:'princess',v2:{gateTour:1,parkTour:1,festAutoOff:true,parkSeen:{}},save:L.save55('princess',{chDone:75,ch:74,progs:Array(75).fill(10),name:'',room:{wall:'blue',bed:'canopy',rug:'rainbow'},liteUser:true,lite:false})});
 await L.clean(p);await L.ev(p,`(()=>{const P=${JSON.stringify(PETS)};S.owned=S.owned.filter(x=>!P.includes(x));window.__pr33={own:1,pets:P};hush();going=false;S.from='park';go('play33')})()`);await p.waitForTimeout(5200);
 for(let i=0;i<+(E.N||9);i++){await p.evaluate(()=>{document.querySelectorAll('#toast,.toast,.coach,.coachmark,[class*="coach"]').forEach(o=>o.remove())});await L.ev(p,'hush()');await p.screenshot({path:`/tmp/cz/pc_${dev}_${i}.png`});await p.waitForTimeout(+(E.GAP||1700))}
 console.log(dev,'錯誤',p.errs);await p.ctx.close()}await b.close()})()
