// 第二階段 b ②：存錢小豬咚咚改成做大寶石的地方、舊存款換大寶石、家長專區、20 顆以上的大東西用大寶石換、時鐘（A31 2026-12-15）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const VPH=process.env.VP==='phone';
const {page}=await L.open(b,{vp:VPH?{width:390,height:844}:{width:1180,height:820},ver:'app',owned:['full'],errs,v2:{pig:{bal:47,goal:null,got:[],log:[]}},save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),wallet:45,sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const SH=new Set((process.env.SHOT||'').split(','));const shot=n=>page.screenshot({path:`shots/pg_${n}${VPH?'_ph':''}.jpg`,type:'jpeg',quality:74});
console.log('init',await ev(`JSON.stringify({err:window.__pig31err||window.__big31err||'',bal:V2.pig&&V2.pig.bal,w:S.wallet,n:BIG31.n(),pigOn:BIG31.pigOn&&BIG31.pigOn(),clk:Object.keys(BIG31.SHOP).filter(k=>/^clk30/.test(k)),old:Object.keys(BIG31.SHOP).filter(k=>/^old:/.test(k)).length})`));
await ev(`S.from='park';go('piggy5')`);await W(1500);if(SH.has('cv'))await shot('cv');
console.log('convert:',await ev(`JSON.stringify({ov:!!document.querySelector('.p31cv'),bal:V2.pig.bal,w:S.wallet,n:BIG31.n(),cv:V2.big31.cv,txt:(document.querySelector('.p31cvn')||{}).textContent})`));
await ev(`document.querySelector('#p31cvok').click()`);await W(1200);if(SH.has('pig'))await shot('pig');
for(let k=0;k<9;k++){await ev(`__pig31feed()`);await W(120)}if(SH.has('feed9'))await shot('feed9');
for(let k=0;k<11;k++){await ev(`__pig31feed()`);await W(140)}await W(600);if(SH.has('spit'))await shot('spit');await W(4200);
console.log('after 20:',await ev(`JSON.stringify(S.__pig31())`),'bub:',await ev(`(document.querySelector('#pg5bub')||{}).textContent`));
await ev(`V2.big31.m=5;save2()`);await ev(`__pig31feed()`);await W(500);console.log('full:',await ev(`JSON.stringify(S.__pig31())+' '+(document.querySelector('#pg5bub')||{}).textContent`));
await ev(`V2.big31.m=0;__PIGGY.addCoins(2,'test');toast('咚咚幫你存了 2 元！')`);await W(300);console.log('addCoins fed:',await ev(`BIG31.fed()`),'toast:',await ev(`[...document.querySelectorAll('.toast,#toast')].map(t=>t.textContent).join('|')`));
await ev(`document.querySelector('#p31shop').click()`);await W(1000);if(SH.has('shop'))await shot('shop');
console.log('bag groups:',await ev(`[...document.querySelectorAll('.g31scroll h4')].map(h=>h.textContent+':'+h.nextElementSibling.children.length).join(' ')`),'mk:',await ev(`!!document.querySelector('.g31mk')`));
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());BIG31.openBag()`);await W(500);await ev(`document.querySelector('.g31mk').click()`);await W(700);console.log('bag mk → pig card:',await ev(`!!document.querySelector('#p31go')`));
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());BIG31.buy('clk30_bear')`);await W(700);console.log('clock buy:',await ev(`(document.querySelector('.b31c h2')||{}).textContent+' '+(document.querySelector('.b31cost')||{}).textContent`));
await ev(`document.querySelector('.b31yes')&&document.querySelector('.b31yes').click()`);await W(900);console.log('clock own:',await ev(`BIG31.SHOP.clk30_bear.owned()`));
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());homeHub()`);await W(700);console.log('hub row:',await ev(`(document.querySelector('.hrow[data-k="pig5"] small')||{}).textContent`));
await ev(`document.querySelector('.hrow[data-k="pig5"]').click()`);await W(700);if(SH.has('parent'))await shot('parent');console.log('parent:',await ev(`(document.querySelector('.pg5hub h2')||{}).textContent`));
await ev(`hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('wardrobe')`);await W(1200);
const big=await ev(`(()=>{const b=[...document.querySelectorAll('.opt[data-id]')].find(b=>{const it=ITEM[b.dataset.id];return it&&!it.chapter&&it.price>=20&&it.price<999&&!owns(it.id)});return b?b.dataset.id:''})()`);
console.log('wardrobe big item:',big,await ev(`(document.querySelector('.opt[data-p31]')||{}).textContent+' '+(document.querySelector('.opt[data-p31]')||{getAttribute:()=>''}).getAttribute('aria-label')`));if(SH.has('ward'))await shot('ward');
if(big){await ev(`document.querySelector('.opt[data-id="${big}"]').click()`);await W(800);console.log('big buy card:',await ev(`(document.querySelector('.b31c')||{}).textContent`));if(SH.has('wardbuy'))await shot('wardbuy')}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,8));await b.close()})();
