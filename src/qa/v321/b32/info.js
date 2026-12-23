// 讀資料：圖鑑、故事書、圓潤全身名單
const L=require('/home/claude/w/s7_b31/qa/s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const save={look:{dress:'basic',pet:'unicorn'},owned:['kitten','puppy'],wallet:3439,progs:Array(70).fill(10),ch:69,chDone:70,diff:'mid',sound:false,music:false,voice:true,name:'',vo:true,rest:0};
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save,port:9722,vp:{width:1180,height:820},v2:{gateTour:1}});
 const ev=s=>page.evaluate(x=>{try{return __ev(x)}catch(e){return 'ERR '+e.message}},s);
 console.log('AN',await ev(`Object.keys(AN).map(k=>k+(roundBody.has(k)?'+':'-')).join(' ')`));
 console.log('DEX',await ev(`DEX.map(d=>d[0]+(roundBody.has(d[0])?'+':'-')+d[1]).join(' ')`));
 console.log('BOOK',await ev(`STORYBOOK.map((b,i)=>i+':'+b.c+(roundBody.has(b.c)?'+':'-')+'|'+b.t+'|'+(b.art||b.id||b.k||'')+'|'+b.p.length+'|'+Object.keys(b).join('')).join('\\n')`));
 console.log('ART',await ev(`Object.keys(ART99.books).map(k=>k+':'+ART99.books[k].length).join(' ')`));
 console.log('G25',await ev(`Object.keys(window.G25BODY||{}).join(' ')`));
 console.log('A31',await ev(`JSON.stringify([Object.keys(window.ART31||{}),Object.keys(window.ART32||{}),Object.keys(window.ROUND31||{}),Object.keys(window.ART33||{})])`));
 await ev(`go('storyhouse')`);await page.waitForTimeout(2500);
 console.log(await page.evaluate(()=>[...document.querySelectorAll('.scover')].slice(0,3).map(e=>e.outerHTML.slice(0,700)).join('\n\n')));
 console.log(await page.evaluate(()=>{const s=document.querySelector('.sgrid');return s.outerHTML.length+' '+s.parentElement.outerHTML.slice(0,900)}));
 console.log('errs',errs);await b.close()})();
