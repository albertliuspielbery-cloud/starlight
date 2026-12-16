// 上方列：寶石、大寶石、喇叭鈕的位置（iPhone 直放）（A31 審查修正）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:390,height:844},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:60,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
await ev(`hush();setCh(60);S.level=1;S.prog=1;S.q=0;S.qs=['quiz:樂器教室'];go('stage')`);await page.waitForTimeout(1500);
console.log(await ev(`(()=>{const o=[];const bar=document.getElementById('wallet');let p=bar;for(let i=0;i<3&&p;i++){const cs=getComputedStyle(p);o.push((p.id||p.className)+' '+JSON.stringify(p.getBoundingClientRect())+' pos='+cs.position+' disp='+cs.display+' w='+cs.width+' flex='+cs.flex+' gap='+cs.gap+' pad='+cs.padding);p=p.parentElement}
 [...bar.parentElement.children].forEach(c=>{const r=c.getBoundingClientRect();o.push('  child '+(c.id||c.className)+' x='+Math.round(r.x)+' w='+Math.round(r.width)+' pos='+getComputedStyle(c).position)});
 [...bar.children].forEach(c=>{const r=c.getBoundingClientRect();o.push('  in '+(c.className||c.tagName)+' x='+Math.round(r.x)+' w='+Math.round(r.width)+' fs='+getComputedStyle(c).fontSize)});return o.join('\\n')})()`));
await page.screenshot({path:'shots/hud_ph_before.jpg',clip:{x:0,y:0,width:390,height:90}});
await b.close()})();
