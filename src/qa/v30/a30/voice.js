// 語音檢查：新題型和你好的 key 不會走到裝置語音（TTS）
const L=require('../../s7/lib.js');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,voice:true,save:L.save40('princess',{chDone:60,ch:55,progs:Array(60).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`setCh(55);startLevel(0)`);await page.waitForTimeout(800);await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);
for(const c of ['hello30:th|vn|jp','pass30:th','pin30:ㄒㄧㄠˇ','ear30:ㄣㄥ','quest30:56','flag30:vn']){await ev(`hush();S.lock=false;S.qs=[${JSON.stringify(c)},'quiz:亞洲鄰居'];S.q=0;renderQ()`);await page.waitForTimeout(4000);
 await ev(`try{S.__auto&&S.__auto()}catch(e){}`);await page.waitForTimeout(5000)}
const d=await L.voiceDump(page);console.log('TTS',d.tts.length,JSON.stringify(d.tts.slice(0,5)));
const miss=d.said.filter(x=>!x.ok).map(x=>x.t);console.log('said',d.said.length,'沒錄音（新台詞，正常）',miss.length,JSON.stringify(miss.slice(0,8)));
console.log('ERRS',errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
