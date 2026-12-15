// M30：3.0 第十季畫面預覽（關卡、護照本）。2026-12-08 星光工作室 Starlight Studio
const L=require('./lib');const E=process.env;
(async()=>{const b=await L.chromium.launch();const dev=E.DEV||'iphone';
 const p=await L.open(b,{dev,scale:1,v2:{gateTour:1,parkTour:1,festAutoOff:true},save:L.save55('princess',{liteUser:true,lite:false})});
 const w=t=>p.waitForTimeout(t);const shot=k=>p.screenshot({path:`${__dirname}/raw/z-${dev}-${k}.jpg`,type:'jpeg',quality:60});
 for(const [ch,lv,t] of [[56,0,''],[57,3,''],[58,0,'flag30'],[59,0,'hello30'],[60,0,'']]){await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(${ch-1});S.prog=10;startLevel(${lv});${t?`S.qs[0]=${JSON.stringify(t)}`:''}})()`);await w(1300);
  await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});await w(2800);await L.ev(p,'hush()');console.log(ch,await L.ev(p,'JSON.stringify(S.qs)'));await shot('lv'+ch)}
 await L.clean(p);await L.ev(p,`(()=>{try{Object.keys(window.__s10data.COUNTRY).slice(0,14).forEach(k=>PASS30.add(k))}catch(e){console.log(e)}S.from='park';go('pass30')})()`);await w(2000);
 await p.evaluate(()=>{const b=document.querySelector('#ps30book');b&&b.click()});await w(1500);await L.ev(p,'hush()');await shot('book');
 console.log('errs',p.errs);await b.close()})();
