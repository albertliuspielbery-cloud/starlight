// 多個小朋友：窗外、挪位置、回收材料、小夜燈、旅行地圖、第十二季商店、筆記、舞步不互相影響；沒有購買快取的重開
const X=require('./lib.js');
(async()=>{const b=await X.L.chromium.launch();
 const mk=(n,nm)=>X.save({progs:Array(n).fill(10),ch:n-1,chDone:n,wallet:500,name:nm});
 const ls=X.base({pp4prof:JSON.stringify({cur:'c1',next:3,kids:[{id:'c1',hero:'princess',chosen:1},{id:'c2',hero:'princess',chosen:1}]}),pp4:mk(70,'大寶'),'pp4@c2':mk(70,'二寶'),'pp4v2@c2':X.v2({}),pp4v2:X.v2({big31:{n:20,d:'',m:0,cv:1}})});
 const c=await X.ctx(b,{ls});let g=await X.boot(c,'32');await g.W(3000);
 const K=`JSON.stringify({kid:KID.id,name:S.name,win:V2['win9_'+HERO]||'',hm:V2.hm32||null,rc:V2.rc32||null,lamp:V2.h32lamp||false,cam:V2.cam32||null,shop:V2.shop12||null,big:BIG31.n(),own:BIG31.has('ck32_roll'),nb:V2.nb32||null,dn:V2.dn32n||0,rk:V2.rk32||null,pm:V2.pm32||null,room:S.room,keep:Object.keys(V2.keep29||{}),photo:__PH8.albumGet().length,w:S.wallet})`;
 console.log('A 開始',await g.ev(K));
 // 真的操作：挪位置（拖）、換窗外、小夜燈、回收送材料、買
 await g.ev(`S.room=Object.assign(S.room||{},{body32:'body32both'});save();go('room')`);await g.W(2500);await g.ev(`document.querySelectorAll('.overlay').forEach(o=>o.remove())`);
 await g.ev(`document.querySelector('.hm32btn').click()`);await g.W(900);await g.shot('kid_move1');
 const hs=JSON.parse(await g.page.evaluate(()=>JSON.stringify([...document.querySelectorAll('.hm32h')].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.left+r.width/2),Math.round(r.top+r.height/2),Math.round(r.width),Math.round(r.height)]}))));console.log('可以挪的',await g.ev(`JSON.stringify(__HM32.items('room').map(x=>x.key+':'+x.zone))`),hs.length);
 for(let i=0;i<hs.length;i++){const h=JSON.parse(await g.page.evaluate(i=>{const r=document.querySelector('.hm32h[data-i="'+i+'"]').getBoundingClientRect();return JSON.stringify([r.left+r.width/2,r.top+r.height/2])},i));await g.page.mouse.move(h[0],h[1]);await g.page.mouse.down();await g.page.mouse.move(h[0]-60,h[1]+20,{steps:6});await g.page.mouse.move(h[0]-90-i*10,h[1]+10,{steps:6});await g.page.mouse.up();await g.W(350)}
 await g.shot('kid_move2');console.log('挪完',await g.ev(`JSON.stringify(V2.hm32)`));await g.ev(`document.querySelector('.hm32ok').click()`);await g.W(500);
 await g.ev(`document.dispatchEvent&&(()=>{const e=document.querySelector('.rscene2 [data-id="lamp32"]');if(e)e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))})()`);await g.W(400);
 await g.ev(`V2.win9_princess=(__WIN9.places().filter(p=>__WIN9.doneCh(p.c)).slice(-1)[0]||{}).k;save2();__RC32.grant();__RC32.grant();__RC32.grant();V2.cam32={o:{'70':1,'5':1},v:{},s:{'5':1},l:{},lv:1};V2.shop12={carrot32:1};BIG31.own('ck32_roll');BIG31.spend(3);KEEP29.add('dance','mv32_x',{name:'x',svg:'<svg></svg>'});save2()`);
 await g.ev(`go('room')`);await g.W(2500);await g.shot('kid_c1_room');const a1=await g.ev(K);console.log('A 之後',a1);
 const pos=`JSON.stringify(__HM32.items('room').map(x=>[x.key,...x.get().slice(0,2).map(v=>Math.round(v))]))`;const p1=await g.ev(pos);
 await g.ev(`profGo('c2')`);await g.W(9000);console.log('B 換到二寶',await g.ev(K));await g.ev(`go('room')`);await g.W(2500);await g.shot('kid_c2_room');
 await g.ev(`V2.hm32={room:{toy:[10,320]},liv:{}};V2.win9_princess='forest';V2.h32lamp=false;__RC32.grant();save2()`);await g.W(500);
 await g.ev(`profGo('c1')`);await g.W(9000);const a2=await g.ev(K);console.log('A 回來',a1===a2?'完全一樣':'不一樣 '+a2);await g.ev(`go('room')`);await g.W(2500);const p2=await g.ev(pos);console.log('位置',p1===p2?'一樣':p1+' → '+p2);
 // 手機直放、橫放看同一個位置
 for(const [n,w,h] of [['ph',390,844],['land',844,390]]){await g.page.setViewportSize({width:w,height:h});await g.W(700);await g.ev(`go('room')`);await g.W(2200);await g.shot('kid_c1_room_'+n);console.log(n,await g.ev(pos))}
 await g.page.setViewportSize({width:1180,height:820});await g.W(500);await g.ev(`go('room')`);await g.W(1500);console.log('轉回來',(await g.ev(pos))===p1);
 // 新增第三位
 await g.ev(`profAdd()`);await g.W(9000);console.log('C 新小朋友',await g.ev(K),await g.ev('S.chDone+" "+S.screen'));console.log('ERR',X.clean(g.errs).slice(0,8));
 // 沒有購買快取的重開（重裝、換 iPad）：馬上進房間、換裝間
 await g.ev(`profGo('c1')`);await g.W(8000);await g.ev(`S.owned.push('dcoat32');S.look.dress='dcoat32';S.look.head='mask32';S.owned.push('mask32');S.roomOwned.push('h32:pillow32','h32:guess32');S.room.h32='h32both';save();save2()`);await g.W(300);const B4=await g.ev(`JSON.stringify([S.look,S.room,S.roomOwned.slice().sort(),S.chDone,S.ch,S.owned.length,S.wallet])`);
 await g.page.evaluate(()=>window.__rawLS.del('pp4iap'));await g.page.close();g=await X.boot(c,'32',{wait:0});await g.ev(`go('room')`).catch(()=>{});await g.W(1200);await g.ev(`go('wardrobe')`).catch(()=>{});console.log('一開機',await g.ev('S.chDone+" ch"+S.ch'));await g.W(9000);await g.ev(`go('title')`);await g.W(2500);const A4=await g.ev(`JSON.stringify([S.look,S.room,S.roomOwned.slice().sort(),S.chDone,S.ch,S.owned.length,S.wallet])`);console.log('沒有購買快取重開',A4===B4?'完全一樣':'不一樣\n '+B4+'\n '+A4);await g.ev(`go('room')`);await g.W(2000);await g.shot('kid_nocache_room');console.log('ERR',X.clean(g.errs).slice(0,8));
 await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
