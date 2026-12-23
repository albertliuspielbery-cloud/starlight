// 1 流暢模式／減少動態：能玩、動畫停 2 三首都滿了要換掉哪一首 3 客廳小鋼琴播歌 4 舊存檔 5 十位樂手都上過台
const L=require('../../s7/lib.js');const path=require('path');
(async()=>{const b=await L.chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const errs=[];
 const song=(m,c)=>({m,b:['deer','bear','kitten','bunny'],o:[1,1,0,0],p:[0,1,0,0],e:'04m210cn000gn200kn400ob00100p11',L:4,c,d:'2026-12-20'});
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1180,height:820},save:L.save40('princess',{chDone:70,progs:Array(70).fill(10),sound:true}),v2:{bd33:{n:3,s:[song('day','star'),song('night','heart'),song('rainbow','moon')]},big31:{n:5,own:{piano31:1}},liv31:{own:{piano31:1}}},errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const shot=n=>page.screenshot({path:path.join(__dirname,`bd2_${n}.jpg`),type:'jpeg',quality:82});
 const enter=async()=>{for(let i=0;i<8;i++){await ev("go('band33')");await W(1100);if(await page.evaluate(()=>!!(window.BAND33&&BAND33.G()&&document.querySelector('#bdgo'))))return}};
 // 小鋼琴
 await ev("S.lite=false;S.liteUser=true;S.from='park';go('living31')");await W(2500);const own=await page.evaluate(()=>{const p=document.querySelector('.liv31 .l31it[data-a="piano"]');return p&&p.className});console.log('鋼琴',own);
 if(/ on/.test(own||'')){await page.click('.liv31 .l31it[data-a="piano"]');await W(2200);await shot('piano');console.log('播放中',await page.evaluate(()=>BAND33.playing()));await page.click('.bdpi [data-i="0"]');await W(600);await page.waitForFunction(()=>!BAND33.playing(),null,{timeout:20000});console.log('播完自己停 OK');await page.click('.bdpi [data-i="1"]');await W(500);await ev("go('park')");await W(500);console.log('離開客廳就停',!(await page.evaluate(()=>BAND33.playing())))}
 // 三首都滿
 await ev("S.lite=false;S.from='park'");await enter();await page.evaluate(()=>{const g=BAND33.G();g.api.tapMem(1);g.api.tapMem(2)});await W(300);await page.click('#bdgo');await page.waitForFunction(()=>BAND33.G().mode==='show',null,{timeout:9000});await page.evaluate(()=>{BAND33.G().api.PO.L=4});
 await page.waitForFunction(()=>BAND33.G().mode==='replay',null,{timeout:30000});await W(800);await page.click('#bdstop');await page.waitForSelector('.bdcv');await page.click('.bdcv [data-c="berry"]');await W(900);await shot('full');await page.click('.bdcv [data-i="1"]');await page.waitForSelector('.bdend');console.log('換掉第 2 首',await ev("V2.bd33.s.map(x=>x.c+':'+x.b[0]).join()"));
 await page.click('#bdx');await W(800);console.log('回',await ev('S.screen'));
 // 什麼都沒點也有歌
 await enter();await page.click('#bdgo');await page.waitForFunction(()=>BAND33.G().mode==='show',null,{timeout:9000});await page.waitForFunction(()=>BAND33.G().P.k>52,null,{timeout:20000});console.log('都沒點，樂手自己開始',await page.evaluate(()=>BAND33.G().mem.map(m=>m.on).join()));
 // 換過十位
 await enter();await page.evaluate(async()=>{const g=BAND33.G();for(const k of Object.keys(BAND33.MU)){if(!g.mem.some(m=>m.id===k)){g.api.swap(k);await new Promise(r=>setTimeout(r,520))}}for(let i=0;i<4;i++)if(!g.mem[i].on)g.api.tapMem(i)});await W(500);console.log('徽章',await ev("KEEP29.list('stage').filter(x=>/^bd33/.test(x.id)).length+' 個，最大 '+Math.max(...KEEP29.list('stage').map(x=>x.svg.length))"));
 // 流暢模式
 await ev("S.lite=true");await page.evaluate(()=>document.body.classList.add('lite'));await enter();for(const i of [0,1,2,3]){await page.click(`.bdm.s${i} .bdhit`);await W(150)}await W(900);await shot('calm');console.log('流暢模式 動畫',await page.evaluate(()=>{const n={};document.getAnimations().forEach(a=>{const t=a.effect&&a.effect.target;if(t&&t.closest('.bd33')&&a.playState==='running'){const k=a.animationName||'js';n[k]=(n[k]||0)+1}});return JSON.stringify(n)}),await page.evaluate(()=>BAND33.G().mem.map(m=>m.on).join()));
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e.message.split('\n')[0]);process.exit(1)});
