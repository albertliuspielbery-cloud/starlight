// 第二階段 b：B31 的塗色圖集（藝術節／我的家／我的寵物）接進塗色本、用大寶石換、塗的時候不扣寶石；B31 的客廳家具登記在寶石袋（A31 2026-12-15）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';
const {page}=await L.open(b,{vp:VPH?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),wallet:30})});
if(process.env.MERGED!=='1')for(const f of ['n31e_art.js','n31g_pets.js','n31h_home.js']){const p='/home/claude/w/s7_b31/mods/'+f;if(fs.existsSync(p))await page.addScriptTag({path:p}).catch(e=>console.log('addB',f,e.message))}
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=new Set((process.env.SHOT||'').split(','));const shot=n=>page.screenshot({path:`shots/al_${n}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:74});
// 測試時 B31 是事後插進來的：手動把三集接上（正式建置時 setTimeout 0 會自己接）
console.log('add:',await ev(`(()=>{const r=${process.env.MERGED==='1'?'true':'__SHOP31.addAlbums()'};try{window.LIV31S&&LIV31S.reg&&LIV31S.reg()}catch(e){}return r+' '+JSON.stringify(Object.fromEntries(Object.entries(__SHOP31.ALBIDX).map(([k,v])=>[k,v.length])))})()`));
const shop=JSON.parse(await ev(`JSON.stringify(Object.values(BIG31.SHOP).filter(x=>!/^old:/.test(x.id)).map(x=>[x.id,x.cost,x.grp]))`));
console.log('shop items:',shop.length,'total:',shop.reduce((t,x)=>t+x[1],0),shop.map(x=>x[0]).join(','));
await ev(`V2.c47cat='alb31';S.from='park';go('coloring')`);await W(1500);
console.log('tab:',await ev(`JSON.stringify({tab:!!document.querySelector('.c47tab[data-c="alb31"]'),covers:document.querySelectorAll('.a31buy').length,cards:document.querySelectorAll('.c47panel .ccard:not(.a31buy)').length,cols:(document.querySelector('.c47tabs')||{style:{}}).style.gridTemplateColumns})`));
if(SH.has('locked'))await shot('locked');
await ev(`BIG31.add(8,'test');document.querySelector('.a31buy[data-alb="alb31_fest"]').click()`);await W(800);await ev(`document.querySelector('.b31yes').click()`);await W(1200);await ev(`document.querySelector('.b31ok')&&document.querySelector('.b31ok').click()`);await W(1500);
console.log('after buy:',await ev(`JSON.stringify({has:BIG31.has('alb31_fest'),covers:document.querySelectorAll('.a31buy').length,cards:[...document.querySelectorAll('.c47panel .ccard:not(.a31buy)')].map(b=>PICS[+b.dataset.i]&&PICS[+b.dataset.i].n),cat:V2.c47cat})`));
if(SH.has('owned'))await shot('owned');
const i=await ev(`__SHOP31.ALBIDX.alb31_fest[0]`);const w0=await ev(`S.wallet`);await ev(`colorPic(${i})`);await W(1500);
console.log('color free:',await ev(`S.screen`),'wallet',w0,'→',await ev(`S.wallet`));if(SH.has('paint'))await shot('paint');
await ev(`hush();go('coloring')`);await W(800);const j=await ev(`PICS.findIndex(p=>p&&!p.alb31&&!p.blank&&!p.ch&&!p.petKind&&!p.gift25&&!p.dino31)`);const w1=await ev(`S.wallet`);await ev(`colorPic(${j})`);await W(1200);
console.log('normal page still costs:',w1,'→',await ev(`S.wallet`));
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('park')`);await W(800);await ev(`BIG31.openBag()`);await W(900);
console.log('bag groups:',await ev(`[...document.querySelectorAll('.g31scroll h4')].map(h=>h.textContent+':'+h.nextElementSibling.children.length).join(' ')`));if(SH.has('bag'))await shot('bag');
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
