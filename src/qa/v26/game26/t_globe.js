// 地球儀國旗：點 5 國看小卡國旗（2026-12-03 星光工作室）
const L=require('../../s7/lib.js');const OUT=__dirname+'/';const vp=process.argv[2]==='phone'?{width:390,height:844}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)}),errs,vp});
 await page.emulateMedia({reducedMotion:'reduce'});const ev=(f,a)=>page.evaluate(f,a);const W=ms=>page.waitForTimeout(ms);
 await ev(()=>__ev("go('globe8')"));await W(2500);await L.closeOverlays(page);
 const menu=await ev(()=>{const m=document.getElementById('gl8menu');return m&&!m.hidden});console.log('menu open',menu);
 if(menu)await ev(()=>{const m=document.getElementById('gl8menu');m.hidden=true});
 for(const k of ['tw','jp','br','gb','ke','ar2']){
  await ev(k=>{const G=window.__gl8;const c=G.ctr(k).c;G.panTo(c[0],c[1],10)},k);await W(700);
  const p=await ev(k=>{const I=window.__gl8.ctr(k);return {x:I.X,y:I.Y}},k);
  await ev(([x,y])=>window.__gl8.tap(x,y),[p.x,p.y]);await W(500);
  const r=await ev(()=>{const c=document.getElementById('gl8card');const b=c&&c.querySelector('.gl8txt b');const f=b&&b.querySelector('.g26flag');return {name:b&&b.textContent,flag:!!f,w:f&&f.getBoundingClientRect().width,h:f&&f.getBoundingClientRect().height}});
  console.log(k,JSON.stringify(r));
  if(k==='tw'||k==='br')await page.screenshot({path:OUT+`globe_${k}${vp.width<500?'_phone':''}.jpg`,type:'jpeg',quality:80})}
 if(process.env.VOICE==='1'){const d=await L.voiceDump(page);console.log('裝置語音',d.tts.filter(x=>!/speakOne/.test(x.w)).length,'（沒錄音只出字幕',d.tts.filter(x=>/speakOne/.test(x.w)).length,'）');require('fs').writeFileSync(__dirname+'/said_'+require('path').basename(__filename,'.js')+'.json',JSON.stringify(d.said.filter(x=>!x.ok).map(x=>x.t)));console.log('said',d.said.length,'沒錄音',d.said.filter(x=>!x.ok).length)}
 console.log('errs',errs.filter(e=>!/promo\.json|Failed to load resource/.test(e)).join('\n')||'none');await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
