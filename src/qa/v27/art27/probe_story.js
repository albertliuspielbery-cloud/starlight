const L=require('../../s7/lib');
const CH=(process.argv[2]||'33').split(',').map(Number);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const VP=(process.env.VP||'1180x820').split('x').map(Number);const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),tutWard:1}),v2:{s3pw:1,gateTour:1},vp:{width:VP[0],height:VP[1]}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 for(const c of CH){await ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;setCh(${c-1});go('story')})()`);await page.waitForTimeout(1500);
 const r=await ev(`(()=>{const sc=document.querySelector('#screen');const out=[];sc.querySelectorAll('svg').forEach(s=>{const r=s.getBoundingClientRect();if(r.width>40)out.push([s.parentElement.className&&s.parentElement.className.baseVal!=null?s.parentElement.className.baseVal:s.parentElement.className,s.getAttribute('class'),s.getAttribute('viewBox'),Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),s.querySelectorAll('*').length].join('|'))});return out.slice(0,30).join('\\n')})()`);
 console.log('== ch',c);console.log(r);
 await page.screenshot({path:__dirname+`/story_${c}.jpg`,type:'jpeg',quality:70})}
 await b.close()})();
