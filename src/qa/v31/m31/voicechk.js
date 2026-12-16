// 3.1 錄音後檢查：玩第 61～65 章，記下所有退回裝置語音（speechSynthesis）的句子。用法：CH="princess:61,prince:62" node voicechk.js
const R=require('../a31/r2lib.js');const L=R.L;
const HOOK=`(()=>{window.__tts=[];try{const SP=SpeechSynthesis.prototype;const o=SP.speak;SP.speak=function(u){try{window.__tts.push(String(u&&u.text||''))}catch(e){}return o.call(this,u)}}catch(e){}})()`;
(async()=>{try{const b=await L.chromium.launch();const out={};console.log('start');
for(const it of (process.env.CH||'princess:61').split(',')){const [hero,c]=it.split(':');const ch=+c;
 const save=L.save40(hero,{chDone:65,ch:ch-1,progs:Array(65).fill(10).map((v,i)=>i<ch-1?10:0),sound:true,vo:true,voice:true,music:false,name:'小美'});
 console.log('open');const g=await R.open(b,{hero,save,pre:[HOOK]});console.log('opened',Object.keys(g));
 await g.page.waitForFunction(()=>window.__ev&&__ev('!!(VO.idx&&VO.files&&VO.got>=VO.files.length)'),null,{timeout:300000}).catch(()=>console.log('packs not loaded'));
 const r=await R.playChapter(g,ch,{wrong:true,deadline:Date.now()+520000,maxSteps:420});
 const t=await g.page.evaluate(()=>window.__tts);out[it]={levels:(r&&r.lv||[]).length,tts:[...new Set(t)].filter(x=>x.trim())};
 console.log(it,'levels',out[it].levels,'tts',out[it].tts.length,JSON.stringify(out[it].tts.slice(0,12)),'errs',JSON.stringify(g.errs.slice(0,3)));
 await g.page.context().close()}
await b.close()}catch(e){console.log('ERR',e.stack)}})();
