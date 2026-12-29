// A34 測試共用（2026-12-29 星光工作室）：開好遊戲、進迷宮大冒險
process.env.APPURL=process.env.APPURL||'http://127.0.0.1:8982/index.html';const L=require('../../v33/shots33/lib.js');
L.DEV.ipad={viewport:{width:1180,height:820},deviceScaleFactor:1,isMobile:false};L.DEV.iphone={viewport:{width:402,height:874},deviceScaleFactor:1,isMobile:true};L.DEV.land={viewport:{width:874,height:402},deviceScaleFactor:1,isMobile:true};L.DEV.tport={viewport:{width:820,height:1180},deviceScaleFactor:1,isMobile:false};L.DEV.small={viewport:{width:375,height:667},deviceScaleFactor:1,isMobile:true};
L.start=async(b,dev,{hero='princess',scale=1,n=75,v2={},pet}={})=>{const s=L.save55(hero,{progs:Array(n).fill(10),ch:Math.max(0,n-1),chDone:n});if(pet)s.look.pet=pet;const p=await L.open(b,{dev,hero,save:s,scale,v2});await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';go('maze33')})()`);await p.waitForTimeout(1600);return p};
L.adv=async(p,lv,seed,ms=2200)=>{await L.ev(p,`(()=>{going=false;SCREENS.maze33({adv:${lv}${seed!=null?`,seed:${seed}`:''}})})()`);await p.waitForTimeout(ms)};
L.P=n=>require('path').join(__dirname,n);module.exports=L;
