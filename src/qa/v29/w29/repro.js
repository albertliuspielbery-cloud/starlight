// 重現：第 55 章存檔、各季寫過字（BAG.w），玩「描描寫寫」記下每題的字
const L=require('../../s7/lib.js');
const MODE=process.argv[2]||'all';
(async()=>{const b=await L.chromium.launch();const {page,errs}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),diff:'mid'})});
const out=await page.evaluate(([MODE])=>__ev(`(async()=>{
 const learn='ㄅㄆㄇㄈㄉㄊㄋㄌABCDEFGHIJㄍㄎㄏㄐㄑㄒKLMNOPㄓㄔㄕㄖㄗㄘQRSTUVㄙㄧㄨㄩWXYZabcdㄚㄛㄜㄝefghijkㄞㄟㄠㄡlmnopqrs';
 const MODE=${JSON.stringify(MODE)};
 BAG.w={};const d='2026-11-20';
 // 各季寫過：每個字都有 ③ 紀錄
 if(MODE!=='none')[...learn].forEach(c=>{BAG.w[c]={n:1,best:3,d:[d],rev:0,ord:0,off:0,asst:0,st:{1:d,2:d,3:d},d3:{[d]:3},back:false,last:{date:d,stage:3,stars:3,asst:0}}});
 if(MODE==='back')BAG.w['ㄚ'].back=true;
 saveBag();
 const sleep=t=>new Promise(r=>setTimeout(r,t));const runs=[];
 const pt=SCREENS.practice;const idle=async()=>{for(let k=0;k<60&&going;k++)await sleep(100)};go('practice');await sleep(300);await idle();
 const cards=[...document.querySelectorAll('.tcard')].map(x=>x.dataset.k).filter(k=>/write/.test(k));
 for(let r=0;r<4;r++){await idle();startPractice(PTOPICS.some(t=>t[0]==='write4')?'write4':'write');for(let k=0;k<40&&!(S.screen==='stage'&&__WR.state());k++)await sleep(150);const row=[];
  for(let i=0;i<5;i++){const s=__WR.state();row.push(S.screen==='stage'&&s&&s?s.ch+'/'+(s.stage+1):'?:'+S.qs[S.q]);if(i<4){S.q++;renderQ();for(let k=0;k<20&&!(__WR.state()&&__WR.state().code===String(S.qs[S.q]));k++)await sleep(100)}}
  runs.push(row.join(' '));endPractice();go('practice');await sleep(200)}
 return JSON.stringify({cards,runs})})()`),[MODE]);
console.log(MODE,out);console.log(errs.filter(e=>!/promo.json/.test(e)).slice(0,5));await b.close()})();
