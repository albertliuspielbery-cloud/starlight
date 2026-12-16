// 動物寶寶等題組裡的動物答案卡：哪些只有頭
const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
 const r=await page.evaluate(()=>__ev(`(()=>{const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});const set=new Set();
  const add=o=>{if(o&&typeof o[0]==='string'&&/\\p{Extended_Pictographic}/u.test(o[0]))set.add(o[0])};
  (typeof BABY!=='undefined'?BABY:[]).forEach(q=>{add([q[0]]);add(q[2]);(q[3]||[]).forEach(add)});
  (typeof ANIMALQ!=='undefined'?ANIMALQ:[]).forEach(q=>{add(q[1]);(q[2]||[]).forEach(add)});
  (typeof HABITAT!=='undefined'?HABITAT:[]).forEach(q=>{add([q[0]])});
  ['🐄','🐮','🐰','🐇','🐒','🐵','🐎','🐴','🐕','🐶','🐈','🐱','🐑','🐏','🐖','🐷','🐀','🐭','🐅','🐯','🐦','🐤','🐟','🐢','🐻','🐿️','🦓','🐌'].forEach(e=>set.add(e));
  return [...set].map(e=>'<div style="display:inline-block;width:96px;text-align:center;font:12px sans-serif;margin:2px"><div style="width:80px;height:80px;margin:auto;background:#F6F2FF;border-radius:12px">'+art(e)+'</div>'+e+'</div>').join('')})()`));
 await page.evaluate(h=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;padding:6px;overflow:hidden';d.innerHTML=h;d.querySelectorAll('svg').forEach(s=>{s.style.width='100%';s.style.height='100%'});d.querySelectorAll('.emoji').forEach(s=>s.style.fontSize='56px');document.body.appendChild(d)},r);
 await page.waitForTimeout(500);await page.screenshot({path:__dirname+'/ani.png'});await b.close()})();
