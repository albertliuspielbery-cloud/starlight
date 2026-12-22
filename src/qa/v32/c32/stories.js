// C32：第 1～50 章完整故事每一頁的畫面縮圖（CHS；OUT 資料夾）
const L=require('../../s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const errs=[];const OUT=process.env.OUT||'st';fs.mkdirSync(OUT,{recursive:true});const [a,z]=(process.env.CHS||'1-50').split('-').map(Number);
const {page}=await L.open(b,{vp:process.env.VP==='phone'?{width:390,height:844}:process.env.VP==='land'?{width:844,height:390}:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10),liteUser:true,lite:false})});
const ev=s=>page.evaluate(s=>__ev(s),s);const idx=[];
for(const c of (process.env.LIST?process.env.LIST.split(',').map(Number):Array.from({length:(z||a)-a+1},(_,i)=>a+i))){for(let t=0;t<10;t++){await L.closeOverlays(page);await ev(`(()=>{try{hush();going=false}catch(e){}setCh(${c-1});go('story19',{c:${c-1},mode:'full'})})()`);await page.waitForTimeout(600);if(await ev('S.screen')==='story19'&&await ev(`S.ch`)===c-1&&await page.$('.st19frame'))break;await page.waitForTimeout(400)}
 if(process.env.WAIT)await page.waitForTimeout(+process.env.WAIT);
 for(let i=0;i<+(process.env.MAXP||14);i++){if(await ev('S.screen')!=='story19')break;const pg=await page.evaluate(()=>{const e=document.querySelector('.st19pg'),t=document.querySelector('.st19text');return [e?e.textContent.trim():'',t?t.textContent.trim().slice(0,60):'']});const f=await page.$('.st19frame');if(!f)break;const bb=await f.boundingBox();
  await page.screenshot({path:`${OUT}/s${String(c).padStart(2,'0')}_${i+1}.jpg`,type:'jpeg',quality:80,clip:bb});idx.push([c,i+1,pg[1]]);const [n,m]=pg[0].split('/').map(x=>+x);if(!m||n>=m)break;
  await page.evaluate(()=>{const n=document.querySelector('#next');if(n){n.disabled=false;n.click()}});await page.waitForTimeout(450)}
 }
fs.writeFileSync(`${OUT}/idx_${a}.json`,JSON.stringify(idx));console.log(idx.length,'ERRS',JSON.stringify(errs.filter(e=>!/ERR_TUNNEL|promo/.test(e)).slice(0,4)));await b.close()})();
