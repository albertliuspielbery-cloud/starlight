// 全破存檔：(1) 收集冊每個分頁「已收集 X／共 Y」 (2) 過關獎品類型分布（用遊戲自己的 pickReward） (3) 過關獎品卡截圖
const L=require('../../s7/lib');const fs=require('fs');
const mode=process.argv[2]||'full';
const d1=JSON.parse(fs.readFileSync('dump1.json')),d2=JSON.parse(fs.readFileSync('dump2.json')),cr=JSON.parse(fs.readFileSync('chrw_princess.json'));
(async()=>{const b=await L.chromium.launch();const errs=[];let sv,v2={};
 if(mode==='full'){
  const own=new Set(['basic','star','rose','unicorn']);cr.forEach(r=>r.owned.forEach(x=>own.add(x)));
  d1.items.forEach(i=>{if(i.reward||i.box||i.petgift)own.add(i.id)});
  const d3=JSON.parse(fs.readFileSync('dump3_princess.json'));
  const room=d3.roomLeft.map(x=>x.split(':').slice(0,2).join(':')).concat(d3.RMPRIZE.map(x=>x.split(':').slice(0,2).join(':')));
  sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1,owned:[...own],roomOwned:room});
  const g={own:{},got:{},fresh:{}};d2.g22.forEach(x=>{g.own[x.id]=1;g.got[x.ch+'-'+x.lv]=x.id});v2={g22:g};
 }else sv=L.save40('princess',{chDone:0,ch:0,progs:Array(55).fill(0),wallet:0,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2});
 const out={};
 await page.evaluate(()=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());go('cbook')})()`));await page.waitForTimeout(3000);
 out.cb=await page.evaluate(async()=>{const r=[];const tabs=[...document.querySelectorAll('.cbtab')];for(const t of tabs){t.click();await new Promise(z=>setTimeout(z,1000));document.querySelectorAll('.overlay').forEach(o=>o.remove());
   const tx=(document.querySelector('.cb19')||document.body).innerText;const m=tx.match(/已收集\s*\d+\s*／\s*共\s*\d+/g);r.push([t.innerText.trim(),m?[...new Set(m)].join(' | '):null])}return r});
 console.log(JSON.stringify(out.cb));
 if(mode==='full'){
  out.dist=await page.evaluate(()=>__ev(`(()=>{const h0=S.rwHist.slice();const c={};for(let i=0;i<3000;i++){const t=pickReward();c[t]=(c[t]||0)+1}S.rwHist=h0;save18();return c})()`));
  console.log('dist',JSON.stringify(out.dist));
  out.open=await page.evaluate(()=>__ev(`(()=>{const games=Object.keys(G22.GAMENAME);const r={};const c0=S.chDone;
   for(let c=0;c<=55;c+=1){S.chDone=c;r[c]=games.filter(g=>{try{return G22.gameOpen(g)}catch(e){return false}})}S.chDone=c0;return {games:games.map(g=>g+':'+G22.GAMENAME[g]),r}})()`));
  console.log('open',JSON.stringify(out.open).slice(0,1500));
  // 過關獎品卡：第 3 章第 4 關（舊章節重玩）
  for(const want of ['wheel']){
   await page.evaluate(()=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();setCh(2);S.level=3;S.q=0;S.lvMiss=0;go('stage')})()`));
   await page.waitForTimeout(3500);
   await page.evaluate(w=>__ev(`(()=>{document.querySelectorAll('.stage .overlay').forEach(o=>o.remove());S.rwHist=[];const _p=pickReward;pickReward=function(){pickReward=_p;return '${w}'};levelDone()})()`),want);
   await page.waitForTimeout(2200);await page.mouse.click(590,600);await page.waitForTimeout(2500);
   await page.screenshot({path:`full_reward_${want}.png`});
  }
  // 第 48 章章末大獎卡
  await page.evaluate(()=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();setCh(47);S.level=9;S.q=0;S.lvMiss=0;go('stage')})()`));
  await page.waitForTimeout(3500);
  await page.evaluate(()=>__ev(`(()=>{document.querySelectorAll('.stage .overlay').forEach(o=>o.remove());levelDone()})()`));
  await page.waitForTimeout(2200);await page.mouse.click(590,600);await page.waitForTimeout(2500);
  await page.evaluate(()=>{const b=document.querySelector('.overlay #next');if(b)b.click()});await page.waitForTimeout(2500);
  await page.screenshot({path:'full_ch48_prize.png'});
  out.ch48=await page.evaluate(()=>{const o=document.querySelector('.overlay .card');return o?o.innerText:''});
  // 房間：佈置房間打開玩具那一格
  await page.evaluate(()=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush();S.room.toy='castle';go('room')})()`));
  await page.waitForTimeout(3000);
  await page.evaluate(()=>{const b=document.querySelector('.rmdeco');if(b)b.click()});await page.waitForTimeout(1500);
  await page.evaluate(()=>{const t=document.querySelector('.rside .tab[data-s="toy"]');if(t)t.click()});await page.waitForTimeout(2500);
  await page.screenshot({path:'full_room_toys.png'});
  out.toys=await page.evaluate(()=>[...document.querySelectorAll('.ropt')].map(b=>b.innerText.trim()).join('、'));
 }
 fs.writeFileSync(`fullrw_${mode}.json`,JSON.stringify(out,null,1));console.log(errs.filter(e=>!/promo/.test(e)).slice(0,6));
 await b.close()})();
