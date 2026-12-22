// 沒有錄音的句子實際走到哪裡：speechSynthesis.speak 有沒有被叫（真正的裝置語音）、speakOne（安靜等待版）
process.env.VOICE='1';const L=require('../../../s7/lib.js');(async()=>{const b=await L.chromium.launch();const logs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],voice:true});page.on('console',m=>{if(/notts/.test(m.text()))logs.push(m.text())});
 await page.evaluate(()=>{window.__real=0;const P=SpeechSynthesis.prototype,o=P.speak;P.speak=function(){window.__real++;return o.apply(this,arguments)}});
 const run=async(t,w)=>{const r=await page.evaluate(([t,w])=>{const a=__V.tts.length,p=Object.values(__V.play).reduce((x,y)=>x+y,0);__ev('say(['+JSON.stringify(t)+'])');return new Promise(res=>setTimeout(()=>res({sound:__ev('S.sound'),speakOne:__V.tts.slice(a).map(x=>x.t),played:Object.values(__V.play).reduce((x,y)=>x+y,0)-p,real:window.__real}),w))},[t,w]);console.log(t,JSON.stringify(r))};
 await run('換到花朵燈了！房間變得好漂亮！',2500);await run('要用一顆大寶石換雲朵抱枕嗎？',2500);await run('收集一顆大寶石，就可以換五感猜猜箱喔！',3500);await run('猜猜看，箱子裡是什麼？',2500);
 console.log('notts',logs.join(' / '));await b.close()})();
