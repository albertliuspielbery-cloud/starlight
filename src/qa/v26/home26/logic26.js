// HOME26 邏輯檢查（不截圖）：禮物表、第 21～40 章資料、LAST=40、舊存檔接續、手作／塗色安裝
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:40,ch:39}),v2:{gateTour:1,parkSeen:{}}});
const ev=s=>page.evaluate(x=>__ev(x),s);
console.log(await ev(`JSON.stringify({n:G25.ITEMS.length,f:[21,28,32,40].map(c=>G25.forCh(c)),d:Object.keys(__v25data.ch).length,
 who:[21,40].map(c=>__v25.D(c).who+'/'+__v25.D(c).name+'/'+__v25.D(c).gift+'/'+__v25.D(c).ph),
 col:[window.__col25&&__col25.IDX.col26_32,window.__col25&&__col25.IDX.col26_39,PICS.length],cr:!!__H23.art.CR.stars26&&window.__H23ORD.join(','),crok:H26.craftOK()})`));
const T=async(name,vis,chDone)=>{const r=await ev(`(()=>{S.chDone=${chDone};V2.g25=${JSON.stringify({got:{},fresh:{},visit:vis,box:[]})};return JSON.stringify(__v25.guestToday())})()`);console.log(name,r)};
await T('新 2.5 存檔走到第 20 章',{ch:20,round:1,day:'2020-1-1'},40);
await T('2.5 已進第二輪 r2=3',{ch:20,round:2,r2:3,day:'2020-1-1'},40);
await T('第 40 章來過',{ch:40,round:1,day:'2020-1-1'},40);
await T('第 40 章來過 第二輪 r2=5',{ch:40,round:2,r2:5,day:'2020-1-1'},40);
await T('只破 25 章、來過 25',{ch:25,round:1,day:'2020-1-1'},25);
await T('只破 25 章、第二輪 r2=2、來過 20',{ch:20,round:2,r2:2,day:'2020-1-1'},25);
// 全部 20 樣 give（quiet），看各自出現的地方
await ev(`(()=>{V2.g25={got:{},fresh:{},visit:{ch:40,round:1},box:[]};G25.ITEMS.filter(x=>/26_/.test(x.id)).forEach(x=>G25.give(x.id,{quiet:true}));save2()})()`);
console.log('has all',await ev(`G25.ITEMS.filter(x=>/26_/.test(x.id)).every(x=>G25.has(x.id))`));
await ev(`go('room')`);await page.waitForTimeout(1500);
console.log('shelf on',await ev(`JSON.stringify(H25.shelf.list())`),'choices',await ev(`H25.shelf.all().filter(x=>/rm26/.test(x)).length`));
await ev(`H25.showRoomItem('rm26_campfire')`);await page.waitForTimeout(1500);
console.log('room see',await ev(`JSON.stringify({s:S.screen,shelf:document.querySelectorAll('.rscene2 svg.h25sh .h25it').length,tab:!!document.querySelector('.h25box .h25hl, .h25o.h25hl')})`));
await ev(`G25SEE.craft('cr26_hat')`);await page.waitForTimeout(2000);
console.log('craft',await ev(`JSON.stringify({s:S.screen,opts:[...document.querySelectorAll('.cr23opt')].map(b=>b.dataset.k).join(','),nw:!!document.querySelector('.cr23opt[data-k="hat26"] .cr23new')})`));
await ev(`G25SEE.color('col26_39')`);await page.waitForTimeout(1500);
console.log('color',await ev(`JSON.stringify({s:S.screen,cat:V2.c47cat,cards:[122,123].map(i=>!!document.querySelector('.ccard[data-i="'+i+'"]'))})`));
await ev(`G25SEE.bath('bt26_rocket')`);await page.waitForTimeout(2000);
console.log('bath',await ev(`JSON.stringify({s:S.screen,nw:!!document.querySelector('.bt24opt[data-k="bath"] .bt24new')})`));
console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
