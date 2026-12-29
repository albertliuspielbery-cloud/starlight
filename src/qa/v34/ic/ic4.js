// iCloud 之四：這台有兩位小朋友（弟弟有照片、畫），接回只有一位的那一份 → 回到還原前：弟弟的照片、畫還在嗎；手作、收藏櫃接回來的樣子
const I=require('./iclib.js');const FILL=require('./fill.js');const {T}=I;
(async()=>{const b=await I.chromium.launch();const cloud=new I.Cloud();
 let a=await I.device(b,cloud,I.mk(30,'平板姊'),{dev:'iPad'});await a.ev(FILL(30,4));await I.on(a);const id=await I.id(a);await a.go('room',1500);await a.shot('ic4_roomA');await a.ctx.close();
 const jpg='data:image/jpeg;base64,'+'A'.repeat(4000);const ph=n=>JSON.stringify(Array.from({length:n},(_,k)=>({t:Date.now()+k,k:'lion',q:'q'+k,d:jpg})));
 const g=await I.device(b,cloud,I.mk(12,'姊姊',undefined,{ls:{pp4prof:JSON.stringify({cur:'c1',next:3,kids:[{id:'c1',hero:'princess',chosen:1},{id:'c2',hero:'prince',chosen:1}]}),'pp4@c2:prince':I.save(9,'prince',{name:'弟弟'}),'pp4v2@c2':I.v2(),'pp4photo8':ph(5),'pp4photo8@c2':ph(7)}}),{dev:'iPhone'});
 // 弟弟畫一張塗色、畫冊一張
 await g.ev(`profGo('c2')`);await g.W(6500);await g.clean();await g.ev(`(async()=>{const cv=document.createElement('canvas');cv.width=cv.height=40;cv.getContext('2d').fillRect(0,0,40,40);paintGet()[3]=cv.toDataURL('image/png');paintSave();await new Promise(r=>cv.toBlob(async bl=>{await ADB.put({id:5,pic:3,name:'弟弟的畫',blob:bl});r()}));return 1})()`);await g.W(700);await g.ev(`profGo('c1')`);await g.W(6500);await g.clean();
 const n0=await g.J(`[JSON.parse(__rawLS.get('pp4photo8')||'[]').length,JSON.parse(__rawLS.get('pp4photo8@c2')||'[]').length]`);const t=await I.take(g,id);let s=await I.see(g);const n1=await g.J(`[JSON.parse(__rawLS.get('pp4photo8')||'[]').length,JSON.parse(__rawLS.get('pp4photo8@c2')||'[]').length]`);T('接回只有一位的那份',s.name==='平板姊',[s,n0,n1]);
 await g.go('room',1600);await g.shot('ic4_roomB');await g.go('craft23',1200);await g.shot('ic4_craft');const u=await I.undo(g);await g.ev(`profGo('c2')`);await g.W(6500);await g.clean();s=await I.see(g);const z=await g.J(`(async()=>({ph:__PH8.albumGet().length,paint:Object.keys(paintGet()).length,album:(await ADB.all()).length}))()`);
 T('回到還原前：弟弟的進度回來了',s.name==='弟弟'&&s.done===9,s);T('回到還原前：弟弟拍的 7 張照片還在（卡片寫「畫的圖和照片不會動」）',z.ph===7,z);T('回到還原前：弟弟的塗色、畫冊還在',z.paint===1&&z.album===1,z);T('沒有錯誤',!g.errs.length,g.errs.slice(0,3));await g.ctx.close();
 I.sum();await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
