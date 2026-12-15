// 浴室新流程：洗手、睡前準備走完＋截圖（2026-12-03 星光工作室）
const L=require('../../s7/lib.js');const OUT=__dirname+'/';
const shot=process.argv[2]==='shot';const vp=process.argv[3]==='phone'?{width:390,height:844}:{width:1180,height:820};
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,progs:Array(55).fill(10)}),errs,vp});
 if(!shot)await page.emulateMedia({reducedMotion:'reduce'});
 const ev=s=>page.evaluate(s);const W=ms=>page.waitForTimeout(ms);
 const G=()=>ev(()=>{const G=window.__G26B;return G?{si:G.si,tip:G.tipK,h:!!G.h}:null});
 const down=(x,y)=>ev(`(()=>{const G=window.__G26B;if(G&&G.h&&G.h.down)return G.h.down({x:${x},y:${y}});return 'noh'})()`);
 const up=()=>ev(`(()=>{const G=window.__G26B;if(G&&G.h&&G.h.up)G.h.up({x:0,y:0})})()`);
 const move=(x,y)=>ev(`(()=>{const G=window.__G26B;if(G&&G.h&&G.h.move)G.h.move({x:${x},y:${y}})})()`);
 const waitTip=async(k,t=15000)=>{const t0=Date.now();while(Date.now()-t0<t){const g=await G();if(g&&g.tip===k&&g.h)return true;await W(150)}console.log('timeout tip',k,JSON.stringify(await G()));return false};
 await ev(()=>__ev("go('bath24')"));await W(1200);await L.closeOverlays(page);
 const opts=await ev(()=>[...document.querySelectorAll('#bt24opts .bt24opt')].map(b=>b.dataset.k));console.log('opts',opts.join(','));
 // ---- 洗手 ----
 await page.click('#bt24opts .g26o[data-k="wash"]');await W(300);await page.click('#bt24go');await W(800);
 await waitTip('w_open');await down(236,204);
 await waitTip('w_wet');await down(262,330);await W(shot?2800:2800);await up();
 await waitTip('w_soap');await down(394,206);
 await waitTip('w_rub',8000);
 for(let k=0;k<10;k++){if((await G()).tip==="w_rinse")break;await down(220,300);for(let i=0;i<14;i++){await move(220+(i%2)*80,300);await W(shot?60:30)}await up();await W(shot?2900:700);
   if(shot&&k===1){await page.screenshot({path:OUT+'bath_wash.jpg',type:'jpeg',quality:85})}}
 await waitTip('w_rinse');await down(262,330);await W(3200);await up();
 await waitTip('w_cup');await page.click('#g26cup');await waitTip('w_cup2');await down(236,204);
 await waitTip('w_off');await down(236,204);
 await waitTip('w_dry');await down(452,160);for(let i=0;i<20;i++){await move(230+(i%2)*60,300);await W(80)}await W(2500);await up();
 await W(shot?2600:900);const end=await ev(()=>{const o=document.querySelector('.g26ov h2');return o&&o.textContent});console.log('wash end:',end);
 if(shot)await page.screenshot({path:OUT+'bath_wash_end.jpg',type:'jpeg',quality:80});
 // ---- 睡前準備 ----
 await ev(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());__ev("SCREENS.bath24()")});await W(800);
 await page.click('#bt24opts .g26o[data-k="bed"]');await W(300);await page.click('#bt24go');await W(800);
 await page.waitForSelector('.g26pj');if(shot){await W(600);await page.screenshot({path:OUT+'bath_bed_pj.jpg',type:'jpeg',quality:85})}
 await page.click('.g26pj >> nth=1');
 await waitTip('n_brush');
 const useBrush=process.argv[4]==='brush';
 if(useBrush){await page.click('#g26gob');await W(1500);console.log('brush started',await ev(()=>__ev('(window.__BT24.G().G||{}).mode')));
   // 用原本刷牙的測試鉤子直接做完
   await ev(()=>{const st=window.__BT24.G();st.finish('brush')});await W(2500);}
 else{await page.click('#g26done');}
 await waitTip('n_toilet',20000);await page.click('#g26fl');await page.waitForSelector('#g26wh',{timeout:8000});await page.click('#g26wh');
 const tidy=await (async()=>{const t0=Date.now();while(Date.now()-t0<15000){const g=await G();if(g&&(g.tip==='n_toys'||g.tip==='n_bag')&&g.h)return g.tip;await W(150)}})();console.log('tidy',tidy);
 if(shot){await W(500);await page.screenshot({path:OUT+'bath_bed_tidy.jpg',type:'jpeg',quality:85})}
 for(const [x,y] of [[90,330],[190,360],[300,340],[410,360],[250,300]]){await down(x,y);await W(250)}
 await waitTip('n_night',15000);
 const who=await ev(()=>[...document.querySelectorAll('.g26who')].map(g=>g.dataset.k));console.log('who',who.join(','));
 for(const x of [150,270]){await down(x,250);await W(400)}
 if(shot){await W(1200);await page.screenshot({path:OUT+'bath_bed_night.jpg',type:'jpeg',quality:85})}
 for(const x of [390,180,320]){await down(x,250);await W(400)}
 await W(shot?6000:2500);const end2=await ev(()=>{const o=document.querySelector('.g26ov h2');return o&&o.textContent});console.log('bed end:',end2);
 const n=await ev(()=>__ev('JSON.stringify(V2.bath26)'));console.log('save',n);
 const tts=await ev(()=>__ev('typeof window.__ttsCount!=="undefined"?__ttsCount:"n/a"'));
 if(process.env.VOICE==='1'){const d=await L.voiceDump(page);console.log('裝置語音',d.tts.filter(x=>!/speakOne/.test(x.w)).length,'（沒錄音只出字幕',d.tts.filter(x=>/speakOne/.test(x.w)).length,'）');require('fs').writeFileSync(__dirname+'/said_'+require('path').basename(__filename,'.js')+'.json',JSON.stringify(d.said.filter(x=>!x.ok).map(x=>x.t)));console.log('said',d.said.length,'沒錄音',d.said.filter(x=>!x.ok).length)}
 console.log('errs',errs.filter(e=>!/promo\.json|Failed to load resource/.test(e)).join('\n')||'none');
 await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
