// 小客人完整流程（獨立審查）：HERO=princess|prince VP=pad|phone START=0（從第 START+1 章開始）VOICE=1
const {L,ok,res,mk}=require('./h.js');
const hero=process.env.HERO||'princess',phone=process.env.VP==='phone',start=+process.env.START||0;
const vp=phone?{width:390,height:844}:{width:1180,height:820};
const tag=(phone?'ph':'pad')+'_'+hero;
(async()=>{const b=await L.chromium.launch();const errs=[];
 const progs=Array(20).fill(10).concat(Array(35).fill(0));
 const v2={gateTour:1,parkSeen:{}};
 if(start)v2.g25={got:{},fresh:{},visit:{ch:start,day:'2000-1-1',round:1},box:[]};
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,vp,save:L.save40(hero,{chDone:20,ch:19,progs}),v2,voice:true});
 const {ev,w,until,playStage}=mk(page);
 const shot=async n=>page.screenshot({path:__dirname+`/${tag}_${n}.jpg`,type:'jpeg',quality:70});
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 ok(await ev(`!!V2.g25`),tag+' 存檔有 V2.g25（舊存檔自動補）');
 for(let day=0;day<2;day++){
  const ch=start+1+day;
  if(day){await ev(`(()=>{const v=V2.g25.visit;v.day='2000-1-1';if(v.cur)v.cur.day='2000-1-1';v.wd='2000-1-1';try{const X=window.__rv181;const r=X.D();r.d.done=0;r.d.shown=0}catch(e){}})()`);await ev(`go('title')`);await w(1200)}
  const gt=await ev(`JSON.stringify(__v25.guestToday())`);ok(new RegExp('"ch":'+ch+',').test(gt),`${tag} 第${day+1}天 客人是第${ch}章 ${gt}`);
  // 首頁入口
  const q=await ev(`(()=>{const q=document.querySelector('#quest');return q?q.className+'|'+q.textContent+'|'+!!q.querySelector('svg.g25body'):'none'})()`);
  ok(/v25t/.test(q)&&/小客人/.test(q),tag+' 首頁小任務換成小客人 '+q);
  await page.evaluate(()=>{window.__V.said=[]});
  await ev(`go('park')`);await w(2600);
  const said=await page.evaluate(()=>window.__V.said.map(x=>x.t));
  const gd=await ev(`JSON.stringify(__v25.D(${ch}))`).then(JSON.parse);
  ok(said.includes('叮咚！')&&said.includes(gd.come)&&!said.includes('歡迎來到星光遊樂園！想玩什麼呢？'),`${tag} 進遊樂園：叮咚＋「${gd.come}」 said=${JSON.stringify(said.slice(0,4))}`);
  ok(await page.evaluate(()=>!document.querySelector('#rv181')),tag+' 有客人時星星小考沒自動跳');
  const pk=await page.evaluate(()=>{const g=document.querySelector('.gzt[data-z="home"] .v25dg');return g?{body:!!g.querySelector('svg.g25body'),n:document.querySelectorAll('.gzt[data-z="home"] .v25dg').length,tag:!!document.querySelector('.gzt[data-z="home"] .v25tag')}:null});
  ok(pk&&pk.body&&pk.n===1,tag+' 大門「我的家」：客人全身站門邊 '+JSON.stringify(pk));
  if(day===0)await shot('park');
  // 點「我的家」區
  await page.evaluate(()=>{const t=document.querySelector('.gzt[data-z="home"]');t&&t.click()});await w(1200);
  const card=await page.evaluate(()=>{const c=document.querySelector('.pcard[data-k="visit25"]');if(!c)return null;const r=c.getBoundingClientRect();return {body:!!c.querySelector('svg.g25body'),vis:r.width>0&&!c.classList.contains('gzoff'),txt:c.textContent,first:c.parentElement.firstElementChild===c||getComputedStyle(c).order==='-2'}});
  ok(card&&card.body&&card.vis,tag+' 我的家區第一張卡：今天的小客人（全身）'+JSON.stringify(card));
  await page.evaluate(()=>{document.querySelector('.pcard[data-k="visit25"]').click()});
  ok(await until(`!!document.querySelector('#v25play')`,8000),tag+' 明信片出現');
  await w(800);
  const pc=await page.evaluate(async()=>{const img=document.querySelector('.v25pc .v25pci img');if(!img)return null;const t=await fetch(img.src).then(r=>r.text()).catch(e=>'');return {len:t.length,g25pc:/class="g25pc"/.test(t),body:/g25body/.test(t),w:img.naturalWidth,stamp:!!document.querySelector('.v25stamp svg.g25body'),txt:[...document.querySelectorAll('.v25pct p')].map(p=>p.textContent)}});
  ok(pc&&pc.g25pc&&pc.w>0,tag+' 明信片圖是 G25PC 新畫的（客人全身）'+JSON.stringify(pc&&{len:pc.len,g:pc.g25pc,b:pc.body,w:pc.w,stamp:pc.stamp}));
  console.log('  card text:',JSON.stringify(pc&&pc.txt));
  const sceneBody=await page.evaluate(()=>{const s=document.querySelector('.v25st svg.v25bg svg.v25gs');return !!s&&/g25wv|data-an|blink/.test(s.innerHTML)&&s.getAttribute('viewBox')==='0 0 100 100'});
  ok(sceneBody,tag+' 小客人畫面：客人全身');
  if(day===0)await shot('card');
  // 陪玩
  const ch0=await ev('S.ch');await page.click('#v25play');
  ok(await until(`S.screen==='stage'&&S.pmode&&S.pmode.k==='v25'`,6000),tag+' 陪玩進 stage');
  const qs=await ev(`JSON.stringify({qs:S.qs,ch:S.ch,lv:LEVELS.length,name:LEVELS[0].name})`);console.log('  stage',qs);
  const pq=JSON.parse(qs);ok(pq.qs.length===2&&/:h22:u\d+/.test(pq.qs[0])&&(/^warm:/.test(pq.qs[1])||/zhuyin|letter/.test(pq.qs[1]))&&pq.ch===ch-1,tag+' 2 題：動手玩＋注音/字母複習，在第'+ch+'章場景');
  if(day===0)await w(1500);
  if(day===0&&phone)await shot('stage');
  const r=await playStage(90000);console.log('  play',JSON.stringify(r));
  ok(await until(`S.screen==='visit25'&&!!document.querySelector('svg.v25draw')`,8000),tag+' 2 題玩完回小客人畫面（回信）'+JSON.stringify(r));
  ok(await ev(`S.ch===${ch0}&&!S.pmode&&LEVELS===CHAPTERS[${ch0}].levels&&V2.qret==null`),tag+' 章節換回原本 '+await ev(`S.ch+'/'+JSON.stringify(S.pmode)`));
  ok(await ev(`window.__rv181.D().d.done===1`),tag+' 星星小考算做完');
  // 回信
  const bx=await page.locator('svg.v25draw').boundingBox();
  await page.mouse.move(bx.x+40,bx.y+bx.height*.4);await page.mouse.down();for(let i=0;i<10;i++)await page.mouse.move(bx.x+40+i*10,bx.y+bx.height*.4+Math.sin(i)*15);await page.mouse.up();
  await page.click('.v25tools button[data-t="heart"]');await page.mouse.click(bx.x+bx.width*.7,bx.y+bx.height*.6);
  if(day===0)await shot('reply');
  await page.click('#v25send');
  ok(await until(`!!document.querySelector('#v25gift')`,6000),tag+' 寄出後出現禮物盒');
  const gid=gd.gift;await page.click('#v25gift');
  ok(await until(`!!document.querySelector('.g25card .g25see')`,5000)&&await ev(`G25.has('${gid}')`),tag+' 禮物卡，G25.has('+gid+')');
  await w(900);if(day===0)await shot('gift');
  const kind=await ev(`G25.item('${gid}').kind`);
  await page.click('.g25card .g25see');await w(2600);
  const want={room:'room',bath:'bath24',craft:'craft23',color:'coloring'}[kind];
  const scr=await ev('S.screen');
  const hl=await page.evaluate(k=>{if(k==='color')return !!document.querySelector('#screen .glow, #screen [class*="glow"], #screen [class*="hl"], #screen [class*="new"]');return true},kind);
  ok(scr===want,`${tag} 去看看（${kind}）→ ${scr}`);
  if(kind==='craft')ok(await page.evaluate(()=>/新/.test(document.querySelector('#screen').textContent)),tag+' 小工坊新作品標「新！」');
  if(day===0)await shot('see');
  ok(await ev(`__v25.guestToday().done===true&&V2.g25.box.length===${day+1}`),tag+' 今天做完、明信片盒 '+await ev('V2.g25.box.length')+' 張');
 }
 // 明信片盒
 await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await ev(`go('park')`);await w(1500);
 ok(await page.evaluate(()=>!document.querySelector('.gzt[data-z="home"] .v25dg')),tag+' 做完後大門不再站客人');
 await ev(`go('pcbox25')`);await w(1500);
 const nb=await page.evaluate(()=>document.querySelectorAll('.pcb25 button').length);ok(nb===2,tag+' 明信片盒 2 張');
 await page.click('.pcb25 button');await w(1000);
 ok(await page.evaluate(()=>!!document.querySelector('.v25big .v25rv .v25ink polyline')),tag+' 打開明信片看得到回信');
 await shot('box');
 await page.click('#v25story');await w(2000);ok(/story19|storyhouse/.test(await ev('S.screen')),tag+' 看故事 → '+await ev('S.screen'));
 // 語音
 const V=await L.voiceDump(page);
 const bad=V.said.filter(x=>!x.ok);const tts=V.tts;
 ok(!bad.length,tag+' say 的每一句都有錄音 bad='+JSON.stringify(bad.slice(0,8).map(x=>x.t+' @'+x.w)));
 ok(!tts.length,tag+' 裝置語音 0 次 '+JSON.stringify(tts.slice(0,5)));
 const pr=Object.keys(V.probe).filter(k=>/V25|小客人|叮咚|明信片/.test(k));if(pr.length)console.log('  probe miss',pr.slice(0,10));
 const e=errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));ok(!e.length,tag+' 沒有錯誤 '+JSON.stringify(e.slice(0,6)));
 console.log('SUMMARY',tag,res.filter(x=>x[0]).length+'/'+res.length);
 await b.close()})();
