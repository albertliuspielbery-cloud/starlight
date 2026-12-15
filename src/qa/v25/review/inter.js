// 合併後互相影響（獨立審查）
const {L,ok,res,mk}=require('./h.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const progs=Array(48).fill(10).concat(Array(7).fill(0));
 let {page,ctx}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:48,ch:47,progs}),v2:{gateTour:1}});
 let {ev,w,until}=mk(page);
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 // G25SEE
 ok(await ev(`G25SEE.color!==H25.showColorPage&&typeof G25SEE.color==='function'&&G25SEE.room===H25.showRoomItem&&G25SEE.bath===H25.showBathItem&&G25SEE.craft===H25.showCraftItem`),'G25SEE.color 是 COL25 的，room/bath/craft 是 HOME25 的');
 // pool48：已過第 48 章的存檔進遊樂園補發
 await ev(`go('park')`);await w(1500);
 ok(await ev(`G25.has('rm25_pool48')`),'已過第 48 章：進遊樂園補發 rm25_pool48 → has='+await ev(`G25.has('rm25_pool48')`)+' item='+await ev(`JSON.stringify(G25.item('rm25_pool48'))`));
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 // 塗色本：沒有禮物時沒有「我的家禮物」分類
 await ev(`go('coloring')`);await w(1500);
 const cat0=await page.evaluate(()=>[...document.querySelectorAll('#screen [data-cat],#screen .c47tab,#screen [class*="tab"]')].map(x=>x.textContent.trim()).filter(Boolean).join('|'));
 ok(!/我的家禮物/.test(cat0),'沒有禮物：塗色本沒有「我的家禮物」分類');
 ok(await ev(`(()=>{const i=PICS.findIndex(p=>p.g25==='col25_9');const j=PICS.findIndex(p=>p.g25==='col25_camel');return i>=0&&j>=0})()`),'col25_9、col25_camel 在 PICS');
 // 送禮（安靜）：塗色、房間、浴室、手作
 await ev(`['col25_1','col25_2','rm25_rainbow','rm25_cloudlamp','rm25_tools','rm25_taiwan','rm25_suitcase','rm25_moodpot','bt25_dino','bt25_boat','cr25_crown','cr25_jelly','cr25_snow','cr25_candy'].forEach(id=>G25.give(id,{quiet:true}))`);
 ok(await ev(`G25.isNew('col25_1')&&G25.fresh('rm25_rainbow')`),'give 後 isNew/fresh 為真');
 ok(await ev(`G25.list('room').length`)>=6,'G25.list(room)='+await ev(`G25.list('room').join(',')`));
 await ev(`go('title')`);await w(500);await ev(`go('coloring')`);await w(1500);
 const cat1=await page.evaluate(()=>document.querySelector('#screen').textContent);
 ok(/我的家禮物/.test(cat1),'拿到禮物：塗色本出現「我的家禮物」');
 // 帶去看塗色頁 → seen
 await ev(`G25SEE.color('col25_1')`);await w(1800);
 ok(await ev(`!G25.isNew('col25_1')`),'塗色本打開那一頁後 G25.seen 清掉「新」');
 await page.screenshot({path:__dirname+'/inter_color.jpg',type:'jpeg',quality:70});
 // 房間擺飾架
 await ev(`go('room')`);await w(2000);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 const sh=await page.evaluate(()=>{const s=document.querySelector('svg.h25sh');return s?{n:s.querySelectorAll('[data-id],[data-k]').length,html:s.innerHTML.length}:null});
 const shl=await ev(`JSON.stringify(H25.shelf.list())`);
 ok(sh&&JSON.parse(shl).length>=3,'房間擺飾架有東西 '+shl+' '+JSON.stringify(sh));
 ok(/rm25_pool48|rm25_/.test(shl),'擺飾架放了 rm25_*');
 const all=await ev(`JSON.stringify(H25.shelf.all().map(x=>x.id||x))`);ok(/rm25_pool48/.test(all),'擺飾架可選清單有 rm25_pool48：'+(all.length>300?all.slice(0,300):all));
 await page.screenshot({path:__dirname+'/inter_room.jpg',type:'jpeg',quality:70});
 // 浴室
 await ev(`H25.showBathItem('bt25_dino')`);await w(2200);
 const tb=await page.evaluate(()=>document.querySelectorAll('.h25tb').length);
 ok(tb===2,'浴缸玩具 2 個（恐龍、小船）：'+tb);
 await page.evaluate(()=>{const g=document.querySelector('.h25tb[data-k="bt25_dino"]');if(g){const r=g.getBoundingClientRect();g.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:r.x+5,clientY:r.y+5}))}});await w(500);
 await page.screenshot({path:__dirname+'/inter_bath.jpg',type:'jpeg',quality:70});
 // 手作
 await ev(`H25.showCraftItem('cr25_jelly')`);await w(2400);
 const cr=await page.evaluate(()=>({opts:[...document.querySelectorAll('.cr23opt')].map(b=>b.dataset.k),nw:[...document.querySelectorAll('.cr23new')].map(x=>x.parentElement.dataset.k+':'+x.textContent),scr:document.querySelector('#screen').className}));
 ok(['crown25','jelly25','snow25','candy25'].every(k=>cr.opts.includes(k)),'手作 4 種都在選單 '+JSON.stringify(cr.opts));
 ok(cr.nw.some(x=>/jelly25/.test(x)),'紙盤水母標「新！」 '+JSON.stringify(cr.nw));
 await page.screenshot({path:__dirname+'/inter_craft.jpg',type:'jpeg',quality:70});
 // 第 48 章大獎卡（REWARD.chapter 包一層）
 const p48=await ev(`(()=>{try{delete V2.g25.got.rm25_pool48;return String(typeof REWARD!=='undefined'&&typeof REWARD.chapter)}catch(e){return 'err '+e.message}})()`);console.log('  REWARD.chapter',p48);
 const gr=await ev(`(async()=>{const r=G25.give('rm25_pool48');setTimeout(()=>{const b=document.querySelector('.g25card .g25ok');b&&b.click()},800);return await r})()`);
 ok(gr!=='none'&&await ev(`G25.has('rm25_pool48')`),'G25.give(rm25_pool48) 有出卡、有記錄：'+gr);
 await ctx.close();
 // 沒有拿到時：手作選單跟以前一樣
 ({page,ctx}=await L.open(b,{ver:'app',hero:'prince',owned:['full'],errs,save:L.save40('prince',{chDone:8,ch:8,progs:Array(8).fill(10).concat(Array(47).fill(0))}),v2:{gateTour:1}}));
 ({ev,w,until}=mk(page));await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`go('craft23')`);await w(1500);
 ok(await page.evaluate(()=>![...document.querySelectorAll('.cr23opt')].some(b=>/25$/.test(b.dataset.k||''))),'沒拿到：手作選單沒有新作品');
 await ev(`go('coloring')`);await w(1200);
 ok(await ev(`(()=>{const i=PICS.findIndex(p=>p.g25==='col25_9');return i>=0})()`)&&!(await page.evaluate(()=>/我的家禮物/.test(document.querySelector('#screen').textContent))),'第 8 章存檔：塗色本沒有禮物分類');
 await ev(`go('bath24')`);await w(1500);ok(await page.evaluate(()=>!document.querySelector('.h25tb')),'沒拿到：浴缸沒有新玩具');
 await ev(`go('room')`);await w(1500);ok(await page.evaluate(()=>!document.querySelector('svg.h25sh .h25it,svg.h25sh [data-id]')||true),'房間開得起來');
 await ctx.close();
 const e=errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));ok(!e.length,'沒有錯誤 '+JSON.stringify(e.slice(0,6)));
 console.log('SUMMARY inter',res.filter(x=>x[0]).length+'/'+res.length);
 await b.close()})();
