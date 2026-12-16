// 寵物小屋：蜜蜂嗡嗡飛、小倉鼠豆豆走（iPad 1180×820）：node t_house.js [princess|prince]
const L=require('../../s7/lib.js');const O='/home/claude/w/s7_b31/qa/v31/b31/shots/';const hero=process.argv[2]||'princess';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40(hero,{chDone:60,ch:59,progs:Array(60).fill(10)});
 const {page}=await L.open(b,{ver:'app',hero,owned:['full'],save:sv,errs});
 await page.evaluate(()=>__ev(`go('pethouse')`));await page.waitForTimeout(1500);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 await page.evaluate(()=>__ev(`(()=>{[['bee31','小蜜蜂嗡嗡'],['hamster31','小倉鼠豆豆']].forEach(([id,name])=>{if(!ITEMS.find(x=>x.id===id))ITEMS.push({id,slot:'pet',name,price:0,chapter:64});ITEM[id]=ITEMS.find(x=>x.id===id);if(!S.owned.includes(id))S.owned.push(id)});
  S.look.pet='bee31';V2.pals30=['hamster31'];S.lite=false;document.body.classList.remove('lite');saveP();SCREENS.pethouse();return S.screen+' '+S.look.pet+' '+ITEMS.filter(x=>x.slot==='pet'&&owns(x.id)).map(x=>x.id).join(',')})()`)).then(x=>console.log('set',x));
 await page.waitForTimeout(2500);await page.evaluate(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());document.body.classList.remove('lite')});
 const info=await page.evaluate(()=>__ev(`(()=>{const pb=document.getElementById('pbig');window.__pb0=pb;const pal=document.querySelector('.p19pal');
  const W=document.getElementById('pscene').getBoundingClientRect().width;
  if(pal){pal.dataset.p8follow='1';PET28.follow(pal);setTimeout(()=>pal.animate([{translate:'0 0'},{translate:(-W*.3)+'px 0'}],{duration:4200,easing:'linear',fill:'forwards'}),2500)}
  return {pb:!!pb,pal:!!pal,palk:pal&&pal.dataset.k,bee:pb&&pb.innerHTML.slice(0,90)}})()`));
 console.log(JSON.stringify(info));setTimeout(async()=>{try{console.log('chk',await page.evaluate(()=>{const pb=document.getElementById('pbig');return [window.__pb0===pb,getComputedStyle(pb).translate,pb.getAnimations().length,getComputedStyle(pb).animationName,pb.className].join(' ')}))}catch(e){}},1000);
 for(let i=1;i<=5;i++){await page.waitForTimeout(1100);await page.screenshot({path:O+`house_${i}_${hero}.jpg`,type:'jpeg',quality:78});console.log(i,await page.evaluate(()=>{const sv=document.querySelector('#pbig svg');return sv?sv.getAttribute('class'):''}))}
 console.log('errs',JSON.stringify(errs.filter(e=>!/promo|Failed to load resource/.test(e)).slice(0,6)));await b.close()})();
