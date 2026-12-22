// 好玩檢查：同一個地方連玩三局（朋友、動作、任務、驚喜有沒有換；等待時間；難度；發光提示）＋大寶石開新地方（不夠／夠）
const L=require('../../s7/lib.js');const path=require('path');
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,n+'.jpg'),type:'jpeg',quality:80});
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1180,height:820},save:L.save40('princess',{chDone:22,progs:Array(22).fill(10)}),v2:{},errs});
 page.on('console',m=>{if(/cam32|n32j5|d32/.test(m.text()))console.log('LOG',m.text())});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);await page.evaluate(()=>{__ev("S.lite=false;S.liteUser=true");document.body.classList.remove('lite')});
 await ev("S.from='park';go('cam32')");await W(900);console.log('大寶石',await ev('BIG31.n()'),'開了',await ev('JSON.stringify(V2.cam32.o)'));
 // 不夠
 await page.click('.cm32st.lk');await W(700);await shot(page,'cm_need');console.log('不夠',await page.evaluate(()=>[...document.querySelectorAll('.b31c button')].map(b=>b.textContent).join('/')));await page.click('.b31ok');await W(500);
 console.log('回地圖',await page.evaluate(()=>!!document.querySelector('.cm32map')&&!document.querySelector('.b31c')));
 // 夠
 await ev('BIG31.add(2)');await ev("go('cam32')");await W(700);await page.click('.cm32st.lk');await W(700);await shot(page,'cm_ask');await page.click('.b31yes');await W(900);await shot(page,'cm_yay');console.log('剩',await ev('BIG31.n()'),'開了',await ev('JSON.stringify(V2.cam32.o)'));
 await page.click('.b31ok');await page.waitForFunction(()=>__cam32.G()&&__cam32.G().q,null,{timeout:15000});console.log('換完直接出發',await page.evaluate(()=>__cam32.G().i+1));
 let prev=null;
 for(let r=1;r<=3;r++){const t0=Date.now();const gaps=[];
  if(r===2){await W(12500);await shot(page,'cm_glow');console.log('發光提示',await page.evaluate(()=>document.querySelectorAll('.cmf.glow').length))}
  const st=await page.evaluate(()=>{const G=__cam32.G();return {F:G.F.map(f=>f.k+':'+f.act),x:G.F.map(f=>Math.round(f.x)),Q:G.PL.Q,lv:G.PL.lv}});let evs=new Set();
  for(let n=0;n<3;n++){await page.waitForFunction(()=>__cam32.G()&&__cam32.G().q&&!__cam32.G().busy,null,{timeout:12000});
   for(let z=0;z<24;z++){const ok=await page.evaluate(()=>{const G=__cam32.G(),d=G.dbg;const t=d.targets();if(!t.length)return 'no';d.aim(t);return d.look(d.frame()).q});const e=await page.evaluate(()=>__cam32.G().ev);if(e)evs.add(e);if(ok===true)break;await W(400)}
   await W(700);const s0=Date.now();await page.click('#cmshut');await page.waitForFunction(n=>{const G=__cam32.G();return G&&(G.qi>n)&&!G.busy},n,{timeout:9000}).catch(()=>console.log('  再試',n));gaps.push(Date.now()-s0);
   const q=await page.evaluate(()=>__cam32.G().qi);if(q<=n)n--}
  await W(500);const s1=Date.now();await page.click('#cmshut');await page.waitForSelector('.cm32deco');gaps.push(Date.now()-s1);const n=await page.evaluate(()=>document.querySelectorAll('.cmth').length);
  await page.click('.cmskb[data-k="heart"]');await page.click('.cmok');await page.waitForSelector('.cm32end');await W(1200);
  console.log(`第${r}局`,JSON.stringify(st),'驚喜',[...evs].join(','),'照片',n,'每步等待ms',gaps.join('/'),'整局(腳本)',Math.round((Date.now()-t0)/1000)+'s','lv→',await ev('V2.cam32.lv'),'存檔V2',await ev('JSON.stringify(V2.cam32).length'));
  if(r<3){await page.click('#cmagain');await page.waitForFunction(()=>__cam32.G()&&__cam32.G().q,null,{timeout:15000})}}
 await page.click('#cmmap');await W(900);await shot(page,'cm_map_s3');console.log('地圖小章',await page.evaluate(()=>document.querySelectorAll('.cm32ink').length));await page.click('#cm32l');await W(400);await page.click('#cm32l');await W(700);await shot(page,'cm_map_s1');
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
