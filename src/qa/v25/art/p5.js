const L=require('../../s7/lib');const fs=require('fs');const OUT=__dirname+'/work/';
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),tutWard:1}),v2:{s3pw:1,gateTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const cnt=()=>page.evaluate(()=>{const sc=document.querySelector('#screen');const svs=[...sc.querySelectorAll('svg')].filter(s=>!s.parentElement.closest('svg')).map(s=>{const r=s.getBoundingClientRect();return [r.width*r.height,s.querySelectorAll('*').length]}).sort((a,b)=>b[0]-a[0]);return svs[0]?svs[0][1]:0});
 const out=[];
 for(let c=0;c<55;c++){const o={c:c+1};
  for(const off of (c<11?[false,true]:[false])){await ev(`(()=>{__art24.scene.off=${off};try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;setCh(${c});go('story')})()`);await page.waitForTimeout(1200);o[off?'storyOff':'story']=await cnt();
   await ev(`(()=>{try{hush()}catch(e){}going=false;setCh(${c});S.prog=10;go('map')})()`);await page.waitForTimeout(1200);o[off?'mapOff':'map']=await cnt()}
  await ev(`__art24.scene.off=false`);out.push(o)}
 fs.writeFileSync(OUT+'nodes.json',JSON.stringify(out));console.log(out.map(o=>JSON.stringify(o)).join('\n'));await b.close()})();
