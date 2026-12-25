// 全部畫面用 iPhone 402x874（含瀏海安全區）拍一輪：node aud.js [K=a,b]  星光工作室 Starlight Studio
const L=require('../../s7/lib.js');const fs=require('fs');const OUT=__dirname+'/aud/';
(async()=>{const b=await L.chromium.launch();const errs=[];const log=[];
 const {ctx,page}=await L.open(b,{ver:'app',owned:['full'],errs,vp:{width:402,height:874},save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10),wallet:300,liteUser:true,lite:false}),v2:{gateTour:1,big:20}});
 const s=await ctx.newCDPSession(page);await s.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:62,topMax:62,bottom:34,bottomMax:34}});
 const ev=x=>page.evaluate(x=>{try{return __ev(x)}catch(e){return 'ERR '+e.message}},x),w=t=>page.waitForTimeout(t),clr=()=>page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await w(700);await clr();
 const all=JSON.parse(await ev('JSON.stringify(Object.keys(SCREENS))'));log.push('ALL '+all.join(' '));
 const list=(process.env.K||'').split(',').filter(Boolean);
 for(const k of (list.length?list:all.filter(k=>!/^(story|guide|limit|rest|chend|finale|wardrobe)$/.test(k)).concat(['wardrobe']))){
  try{await clr();await ev(`S.from='park';show('${k}')`);await w(1500);await page.evaluate(()=>{[...document.querySelectorAll('button')].filter(x=>x.textContent.trim()==='跳過'&&!x.closest('#screen')).forEach(x=>x.click())});await w(250);if(/title|map|world|pethouse|room/.test(k)){await clr();await w(200)}const sc=await ev('S.screen');
   const ov=await page.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();return o?o.innerText.slice(0,60).replace(/\s+/g,' '):''});
   await page.screenshot({path:OUT+k+'_0.jpg',type:'jpeg',quality:70});
   const did=await page.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>30&&r.height>30&&r.top<innerHeight&&r.bottom>0&&!e.disabled};
     const root=[...document.querySelectorAll('.overlay')].pop()||document.querySelector('#screen');const B=[...root.querySelectorAll('button')].filter(vis);
     const g=B.find(x=>/^(開始|出發|開始！|出發！|開始玩|好|知道了|開始做)/.test(x.textContent.trim()));if(g){g.click();return 'btn '+g.textContent.trim().slice(0,12)}
     const c=B.find(x=>{const r=x.getBoundingClientRect();return r.width>70&&r.height>70&&r.top>150});if(c){c.click();return 'card '+c.className+' '+c.textContent.trim().slice(0,12)}return ''});
   await w(2600);await page.screenshot({path:OUT+k+'_1.jpg',type:'jpeg',quality:70});log.push([k,sc,ov,did,await ev('S.screen')].join(' | '))}catch(e){log.push(k+' ERR '+e.message.slice(0,120))}
  fs.writeFileSync(OUT+'log.txt',log.join('\n'))}
 log.push('ERRS '+JSON.stringify(errs.filter(e=>!/promo|ERR_|Failed to load/.test(e)).slice(0,8)));fs.writeFileSync(OUT+'log.txt',log.join('\n'));await b.close()})().catch(e=>{fs.writeFileSync(OUT+'FAIL.txt',String(e.stack));process.exit(1)});
