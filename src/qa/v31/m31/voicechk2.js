// 3.1 錄音後檢查（簡版）：第 61～65 章每關第一題＋答對、故事頁，記下退回裝置語音的句子
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const hero=process.env.HERO||'princess';
const {page}=await L.open(b,{ver:'app',hero,owned:['full'],errs,voice:true,save:L.save40(hero,{chDone:65,ch:64,progs:Array(65).fill(10),name:'小美'})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
const close=async()=>{for(let i=0;i<4;i++){await page.evaluate(()=>{const o=document.querySelector('.overlay button');o&&o.click()});await W(250)}};
await W(1500);await close();
for(let ch=61;ch<=65;ch++){
 for(let lv=0;lv<10;lv++){
  await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});S.prog=${lv};startLevel(${lv})})()`);await W(3200);
  const a=await ev(`String(S.ans)`);await page.evaluate(a=>{const e=document.querySelector('#screen [data-v="'+a+'"]');e&&e.click()},a);await W(2600)}
 await ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});if(SCREENS.story){S.from='world';go('story')}})()`);await W(1500);
 for(let p=0;p<10;p++){await page.evaluate(()=>{const n=document.querySelector('#screen .stnext, #screen .nextbtn, #screen button.next');n&&n.click()});await W(2500)}
 const d=await L.voiceDump(page);console.log('ch',ch,'tts so far',(d.tts||[]).length)}
const d=await L.voiceDump(page);const t=[...new Map((d.tts||[]).map(x=>[x.t,x])).values()];
console.log('TTS',t.length,JSON.stringify(t.slice(0,40)));console.log('errs',JSON.stringify(errs.filter(e=>!/promo/.test(e)).slice(0,5)));await b.close()})().catch(e=>console.log('ERR',e.stack));
