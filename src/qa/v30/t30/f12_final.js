// T30 最後驗：主複本重建後，修正都在、沒有錯誤；證書存成圖片的內容
const T=require('./t30lib.js');const fs=require('fs');const hero=process.env.HERO||'prince';
(async()=>{const b=await T.L.chromium.launch();const {page,ev,W,shot,kill,errs}=await T.open(b,{hero,save:T.L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10)})});const log=(...a)=>console.log(...a);
log('fix flags:',await ev(`JSON.stringify({clk57:CHAPTERS.find(c=>c.s10===57).levels[2].qs,clk60:CHAPTERS.find(c=>c.s10===60).levels[8].qs,tw:ART30.LAND_NAME.tw,css:!!document.getElementById('n30z-css')})`));
await ev(`hush();go('world')`);await W(1200);await kill();await ev(`zy60Show()`);await W(2200);
const data=await ev(`(async()=>{let got=null;const _s=shareFile;shareFile=async(bl,n)=>{got=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(bl)});return 'x'};document.querySelector('#zysave').click();await wait(3500);shareFile=_s;return got})()`);
if(data){fs.writeFileSync(T.OUT+'pv_zy60_saved_'+hero+'.png',Buffer.from(data.split(',')[1],'base64'));log('saved png ok')}else log('no save data');
await kill();await ev(`hush();go('storyhouse')`);await W(1500);await kill();await ev(`hush();readStory(__books30.idx[0])`);await W(1500);for(let k=0;k<8;k++){await ev(`(()=>{const n=document.getElementById('rnext');if(n)n.click()})()`);await W(700)}await W(1800);
log('book0 q:',await ev(`((document.querySelector('.q99')||{}).innerText||'').replace(/\\s+/g,' ')`));await ev(`(()=>{const b=document.querySelector('.q99o[data-o="0"]');if(b)b.click()})()`);await W(2500);log('book0 q2:',await ev(`((document.querySelector('.q99')||{}).innerText||'').replace(/\\s+/g,' ')`));await shot('pv_final_book0q2');
log('TTS raw:',JSON.stringify((await page.evaluate(()=>window.__TTS||[])).filter(x=>!/^speakOne/.test(x))));log('ERRS',JSON.stringify(T.clean(errs).slice(0,8)));await b.close()})();
