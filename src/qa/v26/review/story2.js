// 2.6 故事審查 2：第 45 章美術館掛她的畫、第 50 章她的房間找危險、故事屋翻書（舊 1 本＋第九季 2 本）
const {L,ok,res,mk}=require('./h.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const progs=Array(55).fill(10);progs[49]=9;
 const {page}=await L.open(b,{ver:'app',hero:'princess',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs,wallet:500,tutWard:1,room:{wall:'mint',bed:'star',rug:'heart',curtain:'lace',lamp:'flower'}}),voice:true});
 const {ev,w,until}=mk(page);const clr=()=>page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await clr();
 // 45：先「塗」一張畫
 const k=await ev(`(()=>{const i=PICS.findIndex(p=>p&&p.r&&!p.col25);S.colors=S.colors||{};S.colors[i]={0:'#FF5A8A',1:'#5AB4FF',2:'#FFD24D',3:'#6FE3A8'};save();V2.wallPic7=i;save2();return i})()`);
 const m=await ev(`JSON.stringify(Object.keys(CHBG).filter(k=>/^(museum45|home41)/.test(k)).map(k=>{const s=CHBG[k]();return k+':'+(s.indexOf('preserveAspectRatio="xMidYMid slice"')>=0?'她的畫':'原圖')}))`);
 ok(/museum45[^"]*:她的畫/.test(m)&&/home41:她的畫/.test(m),'第 41／45 章背景金框換成她的畫 '+m);
 ok(await ev(`ST26.myPic()===${k}`),'myPic 是牆上那張');
 // 第 45 章故事開場畫面
 await ev(`(()=>{setCh(44);S.prog=0;go('story')})()`);await w(2500);
 const sc45=await page.evaluate(()=>{const s=document.querySelector('.st19 .scene');return s?s.innerHTML.indexOf('xMidYMid slice')>=0:null});
 console.log('  第 45 章開場（館外，沒有金框）');
 await page.screenshot({path:__dirname+'/story45.jpg',type:'jpeg',quality:70});
 // 50：她的房間
 await clr();
 await ev(`(()=>{const h=document.createElement('div');h.id='t50';h.style.cssText='position:fixed;inset:20px;z-index:9999;background:#fff;border-radius:16px;padding:10px';document.body.appendChild(h);const box=document.createElement('div');h.appendChild(box);
  window.__m50=__danger8.mount(box,'home50r',{hard:true});__m50.fit(1120,760,0)})()`);await w(800);
 const items=JSON.parse(await ev(`JSON.stringify(__m50.act.map(x=>({id:x.id,x:x.x,y:x.y})))`));
 const bg=await page.evaluate(()=>{const s=document.querySelector('#t50 svg');return s?(s.innerHTML.match(/viewBox="0 0 800 400"/g)||[]).length:0});
 ok(bg>0,'第 50 章用她佈置的房間 '+JSON.stringify(items));
 await page.screenshot({path:__dirname+'/story50_before.jpg',type:'jpeg',quality:70});
 for(const it of items){await page.evaluate(id=>{const c=document.querySelector(`#t50 .d8hit[data-id="${id}"]`);c&&c.dispatchEvent(new MouseEvent('click',{bubbles:true}))},it.id);await w(1300)}
 const fixed=await ev(`[...__m50.fixed].length`);ok(fixed===items.length,`危險點 ${items.length} 個都點得到、修好 ${fixed}`);
 await page.screenshot({path:__dirname+'/story50_after.jpg',type:'jpeg',quality:70});
 await page.evaluate(()=>document.querySelector('#t50').remove());
 // 故事屋：第九季 2 本＋舊書 1 本
 const books=JSON.parse(await ev(`JSON.stringify(STORYBOOK.map((B,i)=>({i,id:B.id||'',t:B.t})))`));
 const pick=[books.find(x=>x.id==='earthspin'),books.find(x=>x.id==='dropjourney'),books[4]].filter(Boolean);
 for(const bk of pick){await ev(`(()=>{hush();document.querySelectorAll('.overlay').forEach(o=>o.remove());go('storyhouse')})()`);await w(1000);
  await ev(`readStory(${bk.i})`);await w(1500);const n=await ev(`STORYBOOK[${bk.i}].p.length`);const r=[];
  for(let p=0;p<n;p++){r.push(await page.evaluate(()=>{const s=document.querySelector('.rscene');return s?(s.classList.contains('r99art')?'圖':'舊')+(s.innerHTML.length>3000?'':'?'):'無'}));
   if(p<n-1){const has=await page.evaluate(()=>!!document.querySelector('#rnext'));if(!has){r.push('沒有下一頁鈕');break}await page.click('#rnext');await w(600)}}
  ok(r.every(x=>x==='圖'),`故事屋《${bk.t}》${n} 頁翻完：${r.join(' ')}`)}
 const V=await L.voiceDump(page);const realT=V.tts.filter(x=>!/speakOne/.test(x.w));
 ok(!realT.length,'speechSynthesis 0 次 '+JSON.stringify(realT.slice(0,3)));
 const e=errs.filter(e=>!/promo\.json|ERR_TUNNEL|favicon/.test(e));ok(!e.length,'沒有錯誤 '+JSON.stringify(e.slice(0,6)));
 console.log('SUMMARY story2',res.filter(x=>x[0]).length+'/'+res.length);
 await b.close()})();
