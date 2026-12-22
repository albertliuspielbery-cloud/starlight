if(process.env.TAG!=="skipall"&&process.argv[2]==="never")process.exit(0);
// 第三階段前的小修：窗簾自動打開、縮圖先放圓章、最近幾章先畫、第十二季那排
const L=require('./lib.js');const path=require('path');
const VP={ipad:{width:1180,height:820},phone:{width:390,height:844}};
const shot=(page,n)=>page.screenshot({path:path.join(__dirname,'shots',n+'.jpg'),type:'jpeg',quality:78});
(async()=>{const b=await L.chromium.launch();const errs=[];const w=process.argv[2]||'ipad';
 const {page}=await L.open(b,{ver:'app',owned:['full'],vp:VP[w],save:L.save40('princess',{chDone:70,progs:Array(70).fill(10)}),v2:{},errs});
 const ev=s=>page.evaluate(s=>__ev(s),s);
 const clean=()=>page.evaluate(()=>{document.querySelectorAll('#screen .overlay').forEach(o=>o.remove());try{__ev("S.lite=false");document.body.classList.remove('lite')}catch(e){}});
 console.log('chapters',await ev("CHAPTERS.length+'/'+S.chDone"));
 await ev("S.from='park';go('room')");await page.waitForTimeout(1500);await clean();
 const open=async()=>{for(let k=0;k<6;k++){await clean();await page.evaluate(()=>{const h=document.querySelector('.rscene2 .rmhit[data-k="win"]');h&&h.click()});if(await page.waitForSelector('.win9card',{timeout:1500}).then(()=>1,()=>0))return 1}return 0};
 await ev("RM.closed=true;rmApply(document.querySelector('.rscene2'))");
 console.log('open',await open());await page.evaluate(()=>{const g=document.querySelector('.win9g');});await page.waitForTimeout(150);await shot(page,`w3_medal_${w}`);
 console.log('rows',await page.evaluate(()=>[...document.querySelectorAll('.hm32sea')].map(x=>x.querySelector('.hm32sl').textContent+':'+[...x.querySelectorAll('.win9t')].map(t=>t.dataset.k+(t.classList.contains('lock')?'*':'')).join(' ')).join('\n')));
 await page.evaluate(()=>{const g=[...document.querySelectorAll('.hm32sea')];const s=g.find(x=>/第十二季/.test(x.textContent));s&&s.scrollIntoView({block:'center'})});
 await page.waitForTimeout(9000);await shot(page,`w3_s12_${w}`);
 console.log('s12 ready',await page.evaluate(()=>{const s=[...document.querySelectorAll('.hm32sea')].find(x=>/第十二季/.test(x.textContent));return s?s.querySelectorAll('.win9t.ready').length+'/'+s.querySelectorAll('.win9t').length:'none'}));
 const k=await page.evaluate(()=>{const s=[...document.querySelectorAll('.hm32sea')].find(x=>/第十二季/.test(x.textContent));const t=s.querySelector('.win9t:not(.lock)');t.click();return t.dataset.k});
 await page.waitForTimeout(3500);await clean();await page.waitForTimeout(300);await shot(page,`w3_done_${w}`);
 console.log('chosen',k,'closed',await ev("RM.closed"),'cls',await page.evaluate(()=>document.querySelector('.rscene2').className));
 // 閒的時候先畫最近幾章：清掉記憶不容易，直接看下一次打開時已經好的張數
 await ev("go('park')");await page.waitForTimeout(600);await ev("S.from='park';go('room')");await page.waitForTimeout(9000);const n0=await ev("window.__win9rn");await open();await page.waitForTimeout(400);
 console.log('rasters so far',n0,'ready at open',await page.evaluate(()=>document.querySelectorAll('.win9t.ready').length));
 console.log('errs',errs.filter(e=>!/promo\.json|ERR_TUNNEL/.test(String(e))).slice(0,6));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
