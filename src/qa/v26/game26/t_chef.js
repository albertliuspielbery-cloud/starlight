// 小小廚師新點心：剉冰、飯糰、生日蛋糕各做完一局（2026-12-03 星光工作室）
const L=require('../../s7/lib.js');const OUT=__dirname+'/';const vp=process.argv[2]==='phone'?{width:390,height:844}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)}),errs,vp});
 await page.emulateMedia({reducedMotion:'reduce'});const ev=(f,a)=>page.evaluate(f,a);const W=ms=>page.waitForTimeout(ms);
 for(const [mode,diff] of [['ice','mid'],['rice','easy'],['cake','hard']]){
  await ev(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev("go('chef5')")});await W(1000);await L.closeOverlays(page);
  await page.click(`#ch5modes .g26c[data-v="${mode}"]`);await page.click(`#ch5diffs .ch5opt[data-v="${diff}"]`);
  const sel=await ev(()=>[...document.querySelectorAll('#ch5modes .ch5opt.sel')].map(b=>b.dataset.v).join());await page.click('#ch5go');await W(600);
  let shot=0;for(let g=0;g<3;g++){const st=await ev(()=>window.__CH26.state());
   // 先放錯一次（應該彈回）
   const wrong=st.seq[0]==='wrap'?'nori':null;if(wrong)await ev(k=>window.__CH26.place(k),wrong);
   for(const k of st.seq){await ev(k=>window.__CH26.place(k),k);await W(120)}
   if(!shot&&mode!=='cake'||(mode==='cake'&&!shot)){shot=1;await W(400);await page.screenshot({path:OUT+`chef_${mode}.jpg`,type:'jpeg',quality:80})}
   await page.waitForSelector('#ch5nums .ch5num',{timeout:8000});
   if(mode==='rice')await page.click('#ch5nums .ch5num[data-v="tri"]');else await page.click(`#ch5nums .ch5num[data-v="${st.seq.length}"]`);
   await W(mode==='rice'?2000:3500)}
  await page.waitForSelector('#g26cagain',{timeout:10000}).catch(()=>{});const end=await ev(()=>!!document.querySelector('#g26cagain'));
  console.log(mode,diff,'sel',sel,'done',end)}
 if(process.env.VOICE==='1'){const d=await L.voiceDump(page);console.log('裝置語音',d.tts.filter(x=>!/speakOne/.test(x.w)).length,'（沒錄音只出字幕',d.tts.filter(x=>/speakOne/.test(x.w)).length,'）');require('fs').writeFileSync(__dirname+'/said_'+require('path').basename(__filename,'.js')+'.json',JSON.stringify(d.said.filter(x=>!x.ok).map(x=>x.t)));console.log('said',d.said.length,'沒錄音',d.said.filter(x=>!x.ok).length)}
 console.log('errs',errs.filter(e=>!/promo\.json|Failed to load resource/.test(e)).join('\n')||'none');await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
