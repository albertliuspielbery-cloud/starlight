// 和 A30 一起建置的整合測試（mix/）：小客人第 56 章、第 56 章題目畫面背景
const L=require('../../s7/lib.js');const OUT='/home/claude/w/s7_b30/qa/v30/b30/shots/';const CH=+(process.argv[2]||56);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:process.argv[3]||'princess',owned:['full'],save:L.save40('princess',{chDone:CH,ch:CH-1,progs:Array(CH).fill(10).concat([0,0,0,0,0])}),v2:{g25:{got:{},fresh:{},visit:{ch:CH-1,round:1}}},errs,voice:true});
 const info=await page.evaluate(()=>__ev(`({n:CHAPTERS.length,bg:CHAPTERS.slice(55).map(c=>c.bg)})`));console.log(JSON.stringify(info));
 await page.evaluate(()=>__ev("go('visit25')"));await page.waitForTimeout(3500);
 await page.screenshot({path:OUT+`visit${CH}_1.jpg`,type:'jpeg',quality:75});
 for(let i=0;i<3;i++){const ok=await page.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(x=>/明信片|打開|看看|下一步|好|繼續/.test(x.textContent)&&x.offsetParent);if(b){b.click();return b.textContent}return ''});console.log('click',ok);await page.waitForTimeout(2500)}
 await page.screenshot({path:OUT+`visit${CH}_2.jpg`,type:'jpeg',quality:75});
 const said=await page.evaluate(()=>(window.__V&&__V.said||[]).map(x=>x.t||x).slice(-5));console.log('said',JSON.stringify(said));
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,8)));await b.close()})();
