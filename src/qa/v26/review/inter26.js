// 2.6 送禮去看看：浴室／手作／塗色本／房間（獨立審查）
const {L,ok,res,mk}=require('./h.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10)}),v2:{gateTour:1}});
 const {ev,w,until}=mk(page);const clr=()=>page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await clr();
 ok(await ev(`G25.ITEMS.filter(x=>/^(rm|bt|cr|col)26_/.test(x.id)).length===20&&[21,30,40].every(c=>G25.forCh(c))`),'G25.ITEMS 有 20 樣 2.6 禮物');
 ok(await ev(`(()=>{const ids=G25.ITEMS.map(x=>x.id);return ids.length===new Set(ids).size})()`),'禮物 id 不重複');
 ok(await ev(`G25.ITEMS.filter(x=>/26_/.test(x.id)).every(x=>typeof (window.G25ART||{})[x.id]==='function'&&/<svg/.test(G25ART[x.id](64)))`),'20 樣都有 G25ART 圖');
 await ev(`['col26_32','col26_39','bt26_salmon','bt26_watercan','bt25_dino','cr26_hat','cr26_stars','cr26_butterfly','rm26_lights','rm26_sloth'].forEach(id=>G25.give(id,{quiet:true}))`);
 // 塗色本
 ok(await ev(`G25SEE.color('col26_32')===true`),'G25SEE.color(col26_32) 帶得過去');await w(2000);
 const col=await page.evaluate(()=>({scr:__ev('S.screen'),txt:document.querySelector('#screen').textContent.slice(0,0),hl:document.querySelectorAll('.ccard.g22newc').length,cat:/我的家禮物/.test(document.querySelector('#screen').textContent)}));
 ok(col.scr==='coloring'&&col.cat&&col.hl>0,'塗色本打開「我的家禮物」、那張發光 '+JSON.stringify(col));
 await ev(`colorPic(__col25.IDX.col26_32)`);await w(1500);ok(await ev(`!G25.fresh('col26_32')&&S.screen`),'打開塗色頁後「新」清掉 '+await ev('S.screen'));
 const nreg=await page.evaluate(()=>document.querySelectorAll('#screen svg [data-i],#screen svg path[data-r],#screen svg .c43r').length);console.log('  塗色頁 區塊',nreg);
 await page.screenshot({path:__dirname+'/inter26_col.jpg',type:'jpeg',quality:70});
 const pic=await ev(`(()=>{const i=PICS.findIndex(p=>p.g25==='col26_39');if(i<0)return 'none';try{return i+':'+(PICS[i].n||PICS[i].name||'')}catch(e){return 'e'}})()`);ok(pic!=='none','col26_39 在 PICS '+pic);
 // 開一張塗色頁塗一塊
 const opened=await ev(`(()=>{try{const i=PICS.findIndex(p=>p.g25==='col26_39');if(typeof openPic==='function'){openPic(i);return 'openPic'}return 'no openPic'}catch(e){return 'err '+e.message}})()`);console.log('  open',opened);
 // 浴室
 await clr();ok(await ev(`G25SEE.bath('bt26_salmon')===true`),'G25SEE.bath(bt26_salmon)');await w(2400);
 const bs=await page.evaluate(()=>({scr:__ev('S.screen'),pulse:!!document.querySelector('.bt24opt[data-k="bath"].h25pulse'),nw:!!document.querySelector('.bt24opt[data-k="bath"] .bt24new')}));
 ok(bs.scr==='bath24'&&bs.pulse,'帶到浴室，「洗澡」選項發亮標新 '+JSON.stringify(bs));
 await ev(`(()=>{const A=__BT24.art;const s=A.sceneTub({hero:A.heroLook(),water:1,foam:1,duck:true,floats:' ',seed:3});const d=document.createElement('div');d.id='tubt';d.style.cssText='position:fixed;inset:0;z-index:9999;background:#fff';d.innerHTML='<svg viewBox="0 0 500 400" style="width:100%;height:100%">'+s+'</svg>';document.body.appendChild(d)})()`);
 const tb=await until(`document.querySelectorAll('.h26tb').length>=2`,3000);
 const tbs=await page.evaluate(()=>[...document.querySelectorAll('.h26tb,.h25tb')].map(g=>g.dataset.k+':'+Math.round(g.getBoundingClientRect().width)));
 ok(tb,'浴缸出現 2.6 玩具 '+JSON.stringify(tbs));
 if(tb){await page.evaluate(()=>{const g=document.querySelector('.h26tb[data-k="bt26_salmon"]');const r=g.getBoundingClientRect();g.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:r.x+r.width/2,clientY:r.y+r.height/2}))});await w(400);
  ok(await page.evaluate(()=>!!document.querySelector('.h26fx')),'點小鮭魚會噴水');
  await page.screenshot({path:__dirname+'/inter26_bath.jpg',type:'jpeg',quality:70})}
 await page.evaluate(()=>{const d=document.querySelector('#tubt');d&&d.remove()});
 // 手作
 await clr();ok(await ev(`G25SEE.craft('cr26_hat')===true`),'G25SEE.craft(cr26_hat)');await w(2400);
 const cr=await page.evaluate(()=>({scr:__ev('S.screen'),opts:[...document.querySelectorAll('.cr23opt')].map(b=>b.dataset.k),nw:[...document.querySelectorAll('.cr23new')].map(x=>x.parentElement.dataset.k+':'+x.textContent)}));
 ok(cr.scr==='craft23'&&['stars26','hat26','butterfly26'].every(k=>cr.opts.includes(k))&&cr.nw.some(x=>/hat26:新/.test(x)),'手作：3 種新作品在選單，派對帽標新 '+JSON.stringify(cr));
 // 做一次派對帽
 await page.evaluate(()=>{const b=document.querySelector('.cr23opt[data-k="hat26"]');b&&b.click()});await w(1500);
 const crs=await page.evaluate(()=>({scr:__ev('S.screen'),btn:[...document.querySelectorAll('#screen button')].map(b=>b.textContent.trim()).filter(Boolean).slice(0,8)}));console.log('  craft after pick',JSON.stringify(crs));
 // 房間：擺飾架
 await clr();ok(await ev(`G25SEE.room('rm26_lights')===true`),'G25SEE.room(rm26_lights)');await w(2500);
 const sh=await ev(`JSON.stringify({list:H25.shelf.list(),all:H25.shelf.all().map(x=>x.id||x).filter(x=>/26_/.test(x))})`);
 ok(/rm26_lights/.test(sh),'擺飾架：'+sh);
 const glow=await page.evaluate(()=>!!document.querySelector('.h25glow'));ok(glow,'掛的燈串在發亮');
 const e=errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));ok(!e.length,'沒有錯誤 '+JSON.stringify(e.slice(0,6)));
 console.log('SUMMARY inter26',res.filter(x=>x[0]).length+'/'+res.length);
 await b.close()})();
