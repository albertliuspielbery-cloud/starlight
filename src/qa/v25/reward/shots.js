// 全破存檔（章節獎品＋隨機獎品池都已拿完＋遊樂園禮物都拿到）和第 1 章新存檔：換裝間、房間、收集冊截圖＋文字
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
 }else{
  sv=L.save40('princess',{chDone:0,ch:0,progs:Array(55).fill(0),wallet:0,tutWard:1});
 }
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2});
 const out={};
 const snap=async(scr,file,extra)=>{await page.evaluate(s=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());hush&&hush();go('${s}')})()`),scr);
  await page.waitForTimeout(3500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));if(extra)await extra();await page.waitForTimeout(600);
  await page.screenshot({path:file});out[scr]=await page.evaluate(()=>document.querySelector('#screen')?document.querySelector('#screen').innerText.slice(0,3000):document.body.innerText.slice(0,3000))};
 await snap('wardrobe',`${mode}_wardrobe.png`);
 out.wardCount=await page.evaluate(()=>{const a=[...document.querySelectorAll('.ward .opt')];return {opts:a.length,locked:a.filter(x=>x.classList.contains('locked')).length}});
 await snap('room',`${mode}_room.png`);
 await snap('cbook',`${mode}_cbook.png`);
 // 收集冊各分頁的「已收集 X／共 Y」
 out.cbTabs=await page.evaluate(async()=>{const r=[];const tabs=[...document.querySelectorAll('.cb19 [data-tab], .cb19 .cbtab, .cb19 button')].filter(b=>b.offsetParent);
   for(const t of tabs){const name=t.textContent.trim();if(!name||name.length>8)continue;t.click();await new Promise(z=>setTimeout(z,900));const tx=document.querySelector('.cb19')?document.querySelector('.cb19').innerText:'';const m=tx.match(/已收集[^\n]{0,20}/g);r.push([name,m?m.slice(0,2):null])}
   return r});
 out.state=await page.evaluate(()=>__ev(`({chDone:S.chDone,owned:S.owned.length,room:S.roomOwned.length,wallet:S.wallet,rw:Object.keys(RW_W).map(t=>t+':'+rwAvail(t)).join(' ')})`));
 fs.writeFileSync(`shots_${mode}.json`,JSON.stringify(out,null,1));
 console.log(JSON.stringify(out.state),JSON.stringify(out.wardCount),JSON.stringify(out.cbTabs));console.log(errs.filter(e=>!/promo/.test(e)).slice(0,6));
 await b.close()})();
