// 第三階段語音檢查（VOICE=1）：旅行地圖、大寶石確認、兩輪拍照、相簿、我的畫冊；沒有裝置語音。順便看發光提示、進房間先畫好的縮圖、選風景開窗簾
process.env.VOICE='1';
const L=require('../../s7/lib.js');const path=require('path');
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,n+'.jpg'),type:'jpeg',quality:80});
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],vp:{width:1180,height:820},save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)}),v2:{},errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);const clean=()=>page.evaluate(()=>document.querySelectorAll('#screen .overlay').forEach(o=>o.remove()));
 await page.evaluate(()=>{__ev("S.lite=false;S.liteUser=true");document.body.classList.remove('lite')});
 await ev("S.from='park';go('photo8')");await W(1200);await page.click('.cam32card');await W(2500);
 await page.click('.cm32st.lk');await W(2500);await page.click('.b31ok');await W(500);await ev('BIG31.add(1)');await ev("go('cam32')");await W(2200);await page.click('.cm32st.lk');await W(2200);await page.click('.b31yes');await W(2200);await page.click('.b31ok');
 const rdy=()=>page.waitForFunction(()=>__cam32.G()&&__cam32.G().q&&!__cam32.G().busy,null,{timeout:20000});
 for(let r=0;r<2;r++){await rdy();if(r===0){await W(13500);console.log('發光提示（等 13 秒）',await page.evaluate(()=>document.querySelectorAll('.cmf.glow').length));await shot(page,'cm_glow')}
  await page.evaluate(()=>__cam32.G().dbg.goTo(740,120));await page.click('#cmshut');await W(2600);
  // 拍到別的動作的朋友
  await page.evaluate(()=>{const G=__cam32.G();const j=G.F.findIndex((f,j)=>f.act!==G.q&&f.act!=='peek');G.dbg.goTo(G.F[j].x,G.F[j].y-105)});await page.click('#cmshut');await W(3000);
  for(let n=0;n<8;n++){await rdy();const q=await page.evaluate(()=>__cam32.G().q);if(q==='all')break;
   for(let z=0;z<24;z++){const ok=await page.evaluate(()=>{const G=__cam32.G(),d=G.dbg,t=d.targets();if(!t.length)return 0;d.aim(t);return d.look(d.frame()).q});if(ok)break;await W(400)}
   await W(500);await page.click('#cmshut');await W(2600)}
  await W(2000);await page.click('#cmshut');await page.waitForSelector('.cm32deco',{timeout:15000});await W(3000);await page.click('.cmok');await page.waitForSelector('.cm32end');await W(7000);
  if(r===0){await ev('V2.cam32.lv=2');await page.click('#cmagain')}}
 await page.click('#cmalb');await W(2500);await page.click('.ph8th');await W(2500);await page.evaluate(()=>document.querySelector('.ph8big button').click());await W(300);
 await ev("S.from='home29';go('album')");await W(2500);console.log('我的畫冊照片名字',await page.evaluate(()=>[...document.querySelectorAll('.h25c-photo b')].map(b=>b.textContent).slice(0,3).join(',')));await page.evaluate(()=>{const c=document.querySelector('.h25c-photo');c&&c.click()});await W(2500);
 // 房間：最近幾章先畫好、選風景開窗簾
 await ev("S.from='park';go('room')");await W(14000);await ev("RM.closed=true;rmApply(document.querySelector('.rscene2'))");for(let k=0;k<5;k++){await clean();await page.evaluate(()=>{const h=document.querySelector('.rscene2 .rmhit[data-k="win"]');h&&h.click()});if(await page.waitForSelector('.win9card',{timeout:1500}).then(()=>1,()=>0))break}
 for(const t of [300,700,1500]){await W(t);console.log('打開後已經畫好的縮圖',await page.evaluate(()=>document.querySelectorAll('.win9t.ready').length+' 看得到的 '+document.querySelectorAll('.win9t').length))}await shot(page,'w3_ready');
 const k=await page.evaluate(()=>{const t=document.querySelectorAll('.hm32sea')[1].querySelector('.win9t:not(.lock)');t.click();return t.dataset.k});await W(3500);await clean();console.log('選',k,'窗簾關著？',await ev('RM.closed'));await shot(page,'w3_open');
 const V=await L.voiceDump(page);const bad=[...new Set(V.said.filter(x=>!x.ok).map(x=>x.t))];console.log('TTS',V.tts.length,JSON.stringify(V.tts.slice(0,5)));console.log('said',V.said.length,'未錄音',bad.length,'\n'+bad.join('\n'));
 await ctx.close();console.log('errs',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
