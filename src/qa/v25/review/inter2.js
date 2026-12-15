// 修正後複驗＋p19park／星星小考／朋友求救（獨立審查）
const {L,ok,res,mk}=require('./h.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 let {page,ctx}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:48,ch:47,progs:Array(48).fill(10).concat(Array(7).fill(0))}),v2:{gateTour:1}});
 let {ev,w,until,playStage}=mk(page);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`go('park')`);await w(1500);
 ok(await ev(`G25.has('rm25_pool48')`),'已過第 48 章：進遊樂園悄悄補發 rm25_pool48');
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`go('room')`);await w(2000);
 ok(/rm25_pool48/.test(await ev(`JSON.stringify(H25.shelf.list())`)),'rm25_pool48 自動放上擺飾架 '+await ev(`JSON.stringify(H25.shelf.list())`));
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await page.screenshot({path:__dirname+'/sum_room_pool48.jpg',type:'jpeg',quality:70});
 // 第 48 章過關大獎：REWARD.chapter 包一層 → 出 G25 禮物卡
 await ev(`(()=>{delete V2.g25.got.rm25_pool48;going=false;S.pmode=null;setCh(47)})()`);
 const r48=await ev(`(()=>{window.__fin=0;try{(()=>{const ov=overlay(document.querySelector('#screen'),'<div class="card" id="rw48"></div>');return REWARD.chapter(ov.querySelector('#rw48'),function(){window.__fin=1})})();return 'called'}catch(e){return 'err '+e.message}})()`);
 await w(1500);
 const card=await page.evaluate(()=>!!document.querySelector('.g25card'));
 console.log('  REWARD.chapter',r48,'g25card',card,'fin',await ev('window.__fin'));
 if(!card){for(let k=0;k<5&&!(await page.evaluate(()=>!!document.querySelector('.g25card')));k++){await page.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();const bt=o&&o.querySelector('button');bt&&bt.click()});await w(1200)}}
 const card2=await page.evaluate(()=>!!document.querySelector('.g25card'));
 if(card2)await page.screenshot({path:__dirname+'/sum_pool48_card.jpg',type:'jpeg',quality:70});
 await page.evaluate(()=>{const b=document.querySelector('.g25card .g25ok');b&&b.click()});await w(800);
 ok(card2&&await ev(`G25.has('rm25_pool48')`),'第 48 章大獎：出禮物卡並記錄 (fin='+await ev('window.__fin')+')');
 // 浴缸：遊戲裡真的 sceneTub（patch 9m 掛鉤）
 await ev(`['bt25_dino','bt25_boat'].forEach(id=>G25.give(id,{quiet:true}))`);
 const tub=await ev(`(()=>{try{const A=__BT24.art;const s=A.sceneTub({hero:A.heroLook(),water:1,foam:1,duck:true,floats:' ',seed:3});return (s.match(/h25tb/g)||[]).length}catch(e){return 'err '+e.message}})()`);
 ok(tub===2,'浴缸畫法（patch 9m 掛鉤）放進恐龍、小船：'+tub);
 await ctx.close();
 // p19park 選 1 關 → 提示卡上有小客人 → 做完可以進遊樂園；星星小考不重考；朋友求救、小任務 +3 關掉
 ({page,ctx}=await L.open(b,{ver:'app',hero:'prince',owned:['full'],errs,save:L.save40('prince',{chDone:5,ch:5,progs:[10,10,10,10,10].concat(Array(50).fill(0))}),v2:{gateTour:1,p19park:true,p19n:1}}));
 ({ev,w,until,playStage}=mk(page));
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 ok(await ev(`questToday()===null&&sosToday()===null`),'有客人：小任務 +3、朋友求救不出現');
 await ev(`go('park')`);await w(1500);
 const gate=await page.evaluate(()=>{const g=document.querySelector('.pr19gate');return g?{msg:(g.querySelector('.pr19msg')||g).textContent.slice(0,80),v25:!!g.querySelector('.pr19v25')}:null});
 ok(gate&&gate.v25,'p19park 1 關：提示卡有小客人入口 '+JSON.stringify(gate));
 await page.click('.pr19gate .pr19v25');await until(`!!document.querySelector('#v25play')`,6000);
 await page.click('#v25play');await until(`S.screen==='stage'`,5000);
 const r=await playStage(90000);
 ok(await until(`S.screen==='visit25'`,6000)&&await ev(`__p19.left()===0&&window.__rv181.D().d.done===1`),'小客人陪玩算 1 關、星星小考算做完 '+JSON.stringify(r));
 await page.evaluate(()=>document.querySelector('#v25back').click());await w(2500);
 ok(await ev(`S.screen==='park'`)&&await page.evaluate(()=>!document.querySelector('#rv181')&&!document.querySelector('.pr19gate')),'返回進得去遊樂園，星星小考不再跳 '+await ev('S.screen'));
 await ev(`go('title')`);await w(800);await ev(`go('park')`);await w(1500);
 ok(await page.evaluate(()=>!document.querySelector('#rv181')),'再進遊樂園：星星小考當天不重考');
 const e=errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));ok(!e.length,'沒有錯誤 '+JSON.stringify(e.slice(0,6)));
 console.log('SUMMARY inter2',res.filter(x=>x[0]).length+'/'+res.length);
 await b.close()})();
