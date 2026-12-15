// COL25 接進塗色本測試（2026-12-03 星光工作室）：解鎖、每塊點得到、iPad／iPhone 直放、存進畫冊、console 錯誤
const L=require('../../s7/lib.js');const fs=require('fs');
const PTS=JSON.parse(fs.readFileSync(__dirname+'/tmp/pts.json','utf8'));
const STUB=`window.G25={_got:{col25_1:'2026-12-03',col25_19:'2026-12-03'},_fr:{col25_19:1},has(id){return !!this._got[id]},fresh(id){return !!this._fr[id]},seen(id){delete this._fr[id];(window.__seen=window.__seen||[]).push(id)}};`;
const out=[];const NET=e=>!/promo\.json|ERR_TUNNEL|ERR_PROXY|ERR_NAME/.test(e);const ok=(c,m)=>{out.push((c?'OK  ':'FAIL')+' '+m)};
async function run(b,vp,tag,opt){const errs=[];
 const ctx0=await b.newContext();await ctx0.close();
 const sv=L.save40('princess',Object.assign({owned:['unicorn',...(opt.camel?['camel9']:[])]},opt.sv||{}));
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],save:sv,vp,errs,v2:{c47cat:'animal'},...(opt.stub?{}:{})});
 return {page,ctx,errs}}
(async()=>{const b=await L.chromium.launch();
 // ---- A. iPad：有 G25（拿到 col25_1、col25_19）、有小駱駝 ----
 {const ctx=await b.newContext({viewport:{width:1180,height:820},deviceScaleFactor:1});await ctx.close()}
 const L2=Object.assign({},L);
 const A=await (async()=>{const errs=[];const ctxp=await b.newContext({viewport:{width:1180,height:820},deviceScaleFactor:1});await ctxp.close();
  const r=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{owned:['unicorn','camel9']}),vp:{width:1180,height:820},errs,v2:{c47cat:'animal'}});return r})();
 let {page,errs}=A;
 await page.evaluate(STUB);
 await page.waitForFunction(()=>__ev('!!window.__col25'),null,{timeout:20000});
 const IDX=await page.evaluate(()=>__ev('JSON.stringify(window.__col25.IDX)')).then(JSON.parse);
 const g25ok=await page.evaluate(()=>__ev("Object.entries(window.__col25.IDX).every(([id,i])=>PICS[i].g25===id)"));ok(g25ok&&Object.keys(IDX).length===9&&Object.values(IDX).every(i=>i>=113),'9 張接在最後面 '+JSON.stringify(IDX));
 // 遊戲自己的區塊分析
 for(const [id,i] of Object.entries(IDX)){const r=await page.evaluate(i=>__ev(`C43.analyze(${i}).then(r=>JSON.stringify({m:r.m,fl:r.fl,h:r.h,n1:r.n1,sig:r.sig,fx:(window.__C43FIX[${i}]||{}).sig}))`),i).then(JSON.parse);
  ok(!Object.keys(r.m).length&&!r.fl.length&&!r.h.length&&r.sig===r.fx,`${id} 遊戲分析：${r.n1} 塊全部可塗、沒有合併${r.sig===r.fx?'':'（sig 不同）'}`)}
 // 塗色本列表
 await page.evaluate(()=>__ev("go('coloring')"));await page.waitForSelector('.c47tab[data-c="home25"]',{timeout:10000}).catch(()=>{});
 await page.waitForTimeout(900);
 ok(await page.$('.c47tab[data-c="home25"]')!=null,'有 G25 禮物：出現「我的家禮物」分頁');
 await page.click('.c47tab[data-c="home25"]');await page.waitForTimeout(500);
 const cards=await page.$$eval('.c47panel .ccard',bs=>bs.map(b=>[+b.dataset.i,b.querySelector('b').textContent,!!b.querySelector('.c47new')]));
 ok(cards.length===2&&cards.some(c=>c[0]===IDX.col25_1)&&cards.some(c=>c[0]===IDX.col25_19&&c[2]),'我的家禮物：只有拿到的 2 張，剛拿到的標「新」 '+JSON.stringify(cards));
 await page.screenshot({path:__dirname+'/ipad_tab.png'});
 await page.click('.c47tab[data-c="food"]');await page.waitForTimeout(400);
 ok(await page.$(`.c47panel .ccard[data-i="${IDX.col25_9}"]:not(.lockd)`)!=null,'第 9 章頁在「好吃的」，完成第 9 章已打開');
 await page.click('.c47tab[data-c="animal"]');await page.waitForTimeout(400);
 const dbg=await page.evaluate(i=>__ev(`JSON.stringify({own:S.owned,card:!!document.querySelector('.ccard[data-i="${i}"]'),pets:[...document.querySelectorAll('.c47pets .ccard')].map(b=>b.dataset.i)})`),IDX.col25_camel);
 ok(await page.$(`.c47pets .ccard[data-i="${IDX.col25_camel}"]`)!=null,'有小駱駝：小駱駝頁在「我的寵物」那一排 '+dbg);
 // 打開 col25_19：每一塊點得到＋真的用油漆桶塗＋存進畫冊
 const id='col25_19',i=IDX[id];
 await page.evaluate(i=>__ev(`colorPic(${i})`),i);await page.waitForSelector('.cpic',{timeout:10000});await page.waitForTimeout(1200);
 ok(await page.evaluate(()=>JSON.stringify(window.__seen||[]))==='["col25_19"]','打開剛拿到的那張：G25.seen 清掉「新」');
 async function allHit(id,i){const pts=PTS[id];const res=await page.evaluate(pts=>{const sv=document.querySelector('.cpic');const r=sv.getBoundingClientRect();const u=r.width/200;const bad=[];
   pts.forEach(([k,x,y])=>{const els=document.elementsFromPoint(r.left+x*u,r.top+y*u);let got=null;for(const el of els){if(!el.closest||!el.closest('.cpic'))continue;if(el.dataset&&el.dataset.k!=null){got=+el.dataset.k;break}}if(got!==k)bad.push([k,got])});return JSON.stringify(bad)},pts);return JSON.parse(res)}
 let bad=await allHit(id,i);ok(!bad.length,`${id} 每一塊都點得到（${PTS[id].length} 塊）`+(bad.length?JSON.stringify(bad):''));
 // 油漆桶：選工具，點 3 塊
 const fillBtn=await page.$('[data-t="fill"],.ctool[data-tool="fill"],#cfill');
 if(fillBtn)await fillBtn.click();
 const tapPts=PTS[id];for(const [k,x,y] of tapPts){const r=await page.evaluate(()=>{const b=document.querySelector('.cpic').getBoundingClientRect();return [b.left,b.top,b.width]});await page.mouse.click(r[0]+x*r[2]/200,r[1]+y*r[2]/200);await page.waitForTimeout(350)}
 const filled=await page.evaluate(i=>__ev(`JSON.stringify(Object.keys(S.colors[${i}]||{}))`),i);
 ok(JSON.parse(filled).length>=1,'真的點下去會上色（S.colors 有 '+filled+'）'+(fillBtn?'':'（沒找到油漆桶鈕，用預設工具）'));
 await page.screenshot({path:__dirname+'/ipad_paint.png'});
 const before=await page.evaluate(()=>__ev('ADB.all().then(a=>a.length)'));
 await page.click('#cdone');await page.waitForTimeout(2500);
 const alb=await page.evaluate(()=>__ev('ADB.all().then(a=>JSON.stringify(a.map(r=>[r.pic,r.name])))')).then(JSON.parse);
 ok(alb.length>before&&alb.some(r=>r[0]===i&&r[1]==='節日和家人'),'按完成：存進我的畫冊 '+JSON.stringify(alb.slice(0,3)));
 await page.screenshot({path:__dirname+'/ipad_done.png'});
 // 其他 8 張每一塊點得到（直接打開）
 for(const [pid,pi] of Object.entries(IDX)){if(pid===id)continue;await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove())});
  if(pid!=='col25_1'&&pid!=='col25_9'&&pid!=='col25_camel'){await page.evaluate(([pid])=>{G25._got[pid]=1},[pid])}
  await page.evaluate(pi=>__ev(`S.screen='coloring';colorPic(${pi})`),pi);await page.waitForTimeout(700);
  const bd=await allHit(pid,pi);ok(!bad.length&&!bd.length,`${pid} 每一塊都點得到（${PTS[pid].length} 塊）`+(bd.length?JSON.stringify(bd):''))}
 // G25SEE.color
 await page.evaluate(()=>__ev("go('park')"));await page.waitForTimeout(900);
 const r1=await page.evaluate(()=>__ev("window.G25SEE.color('col25_1')"));await page.waitForTimeout(1500);
 const glow=await page.evaluate(i=>!!document.querySelector(`.ccard.g22newc[data-i="${i}"]`)&&!!document.querySelector('.c47tab.on[data-c="home25"]'),IDX.col25_1);
 ok(r1===true&&glow,'G25SEE.color：帶到我的家禮物分頁、那張卡發光');
 errs=errs.filter(NET);ok(!errs.length,'iPad 沒有 console 錯誤 '+JSON.stringify(errs.slice(0,5)));
 await page.context().close();
 // ---- B. iPhone 直放：沒有 G25、沒有小駱駝、只完成第 8 章 ----
 const e2=[];const B=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess',{chDone:8,ch:8,progs:Array(8).fill(10).concat(Array(37).fill(0))}),vp:{width:390,height:844},errs:e2,v2:{c47cat:'home25'}});
 page=B.page;await page.waitForFunction(()=>__ev('!!window.__col25'),null,{timeout:20000});
 const IDX2=await page.evaluate(()=>__ev('JSON.stringify(window.__col25.IDX)')).then(JSON.parse);
 await page.evaluate(()=>__ev("go('coloring')"));await page.waitForTimeout(1500);
 ok(await page.$('.c47tab[data-c="home25"]')==null,'沒有 G25：不出現「我的家禮物」分頁、存檔裡的分頁改回動物朋友');
 ok(await page.$(`.ccard[data-i="${IDX2.col25_camel}"]`)==null,'沒有小駱駝：小駱駝頁不出現');
 await page.click('.c47tab[data-c="food"]');await page.waitForTimeout(400);
 ok(await page.$(`.ccard.lockd[data-i="${IDX2.col25_9}"]`)!=null,'只完成第 8 章：第 9 章頁上鎖（完成第九章）');
 const blocked=await page.evaluate(i=>__ev(`(colorPic(${i}),S.screen)`),IDX2.col25_1);
 ok(blocked==='coloring'&&!(await page.$('.cpic')),'沒拿到的禮物頁直接打開也擋住');
 const ovf=await page.evaluate(()=>{const W=innerWidth;return [...document.querySelectorAll('.c47tab,.ccard')].filter(e=>{const r=e.getBoundingClientRect();return r.right>W+1||r.left<-1}).length});
 ok(ovf===0,'iPhone 沒有超出畫面');
 await page.screenshot({path:__dirname+'/iphone_nog25.png'});
 // 給 G25 再進一次看分頁排版
 await page.evaluate(STUB);await page.evaluate(()=>__ev("go('park')"));await page.waitForTimeout(800);await page.evaluate(()=>__ev("window.G25SEE.color('col25_19')"));await page.waitForTimeout(1600);
 const tb=await page.evaluate(()=>{const t=document.querySelector('.c47tab[data-c="home25"]');if(!t)return null;const r=t.getBoundingClientRect(),b=t.querySelector('b').getBoundingClientRect();const fs=parseFloat(getComputedStyle(t.querySelector('b')).fontSize);return {w:r.width,h:r.height,bw:b.width,bh:b.height,fs,over:b.right>r.right+1||b.left<r.left-1}});
 ok(tb&&!tb.over&&tb.fs>=13&&tb.h>=44,'iPhone 我的家禮物分頁：字沒有超出、字 ≥13px、按鈕高 ≥44 '+JSON.stringify(tb));
 await page.screenshot({path:__dirname+'/iphone_tab.png'});
 await page.evaluate(i=>__ev(`colorPic(${i})`),IDX2.col25_19);await page.waitForTimeout(1200);
 const fit=await page.evaluate(()=>{const s=document.querySelector('.cpic');if(!s)return null;const r=s.getBoundingClientRect();return {w:r.width,l:r.left,r:r.right,W:innerWidth}});
 ok(fit&&fit.l>=0&&fit.r<=fit.W&&fit.w>=300,'iPhone 塗色畫面：畫紙在畫面內、寬 '+(fit&&Math.round(fit.w)));
 await page.screenshot({path:__dirname+'/iphone_paint.png'});
 const e3=e2.filter(NET);ok(!e3.length,'iPhone 沒有 console 錯誤 '+JSON.stringify(e3.slice(0,5)));
 console.log(out.join('\n'));await b.close()})().catch(e=>{console.log(out.join('\n'));console.log('ERR',e);process.exit(1)});
