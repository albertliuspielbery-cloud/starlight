// ART26 檢查：App 版開遊戲，畫 20 位客人、20 張明信片、15 樣禮物，看有沒有錯誤、id 重複、黑色、價格字（2026-12-03 星光工作室）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess'),errs});
 const r=await page.evaluate(()=>{const W=window,out={miss:[],dup:[],black:[],price:[],url:[]};
  const keys=['cow','owl','bee','penguin','pigeon','robot','rover','flyingsquirrel','pangolin','polarbear','dongdong','leopardcat','sheep','bunny43','dogcorgi','sloth','ladybug','salmon','dogshiba','monkey'];
  const gifts=['rm26_cart','rm26_rainbowjar','rm26_bins','rm26_lamp','rm26_moonpillow','rm26_penguin','rm26_kitchen','rm26_lights','rm26_sloth','rm26_campfire','bt26_watercan','bt26_rocket','bt26_egg','bt26_pigsponge','bt26_salmon'];
  const S=[];keys.forEach(k=>['stand','wave'].forEach(p=>S.push(['body '+k+' '+p,W.G25BODY&&W.G25BODY[k]?W.G25BODY[k](p):''])));
  for(let c=21;c<=40;c++)S.push(['pc '+c,W.G25PC&&W.G25PC[c]?W.G25PC[c]():'']);
  gifts.forEach(id=>{S.push(['art '+id,W.G25ART&&W.G25ART[id]?W.G25ART[id](64):'']);if(id.startsWith('bt26'))S.push(['tub '+id,W.G25TUB&&W.G25TUB[id]?'<svg>'+W.G25TUB[id](0,0,1)+'</svg>':''])});
  const host=document.createElement('div');host.style.cssText='position:fixed;left:-9999px;top:0;width:800px';document.body.appendChild(host);
  const all=new Map();let html='';
  S.forEach(([n,s])=>{if(!s||s.length<200){out.miss.push(n);return}
   const ids=[...s.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);const set=new Set(ids);if(set.size!==ids.length)out.dup.push(n+' 圖內重複');
   ids.forEach(i=>{if(all.has(i)&&all.get(i)!==n)out.dup.push(n+' 跟 '+all.get(i)+' 重複 '+i);all.set(i,n)});
   [...s.matchAll(/url\(#([^)]+)\)/g)].forEach(m=>{if(!set.has(m[1]))out.url.push(n+' '+m[1])});
   if(/#000000|#000"|"black"/i.test(s))out.black.push(n);if(/\d\s*元|特價/.test(n.startsWith('pc')?s:''))out.price.push(n);html+=s});
  host.innerHTML=html;out.rendered=host.querySelectorAll('svg').length;out.total=S.length;
  out.meta=gifts.filter(id=>!(W.G25META[id]&&W.G25META[id].name)).length;out.old=['squirrel','bear'].map(k=>!!(W.G25BODY[k]&&W.G25BODY[k]('stand'))).join(',')+' pc1:'+!!W.G25PC[1]()+' rm25:'+!!W.G25ART.rm25_rainbow(48);
  return out});
 console.log(JSON.stringify(r));console.log('errors:',errs.length?errs:'none');
 // 第 21 章明信片截一張（App 實際畫的，iPad 尺寸）
 await page.evaluate(()=>{const d=document.createElement('div');d.id='a26shot';d.style.cssText='position:fixed;left:0;top:0;width:1180px;height:820px;background:#fff;z-index:99999;display:flex;flex-wrap:wrap;align-content:flex-start';
  [21,25,34,39].forEach(c=>{const x=document.createElement('div');x.style.cssText='width:590px;height:295px';x.innerHTML=window.G25PC[c]().replace('<svg ','<svg width="590" height="295" ');d.appendChild(x)});
  ['cow','salmon','bunny43','dogshiba'].forEach(k=>{const x=document.createElement('div');x.style.cssText='width:200px;height:200px';x.innerHTML=window.G25BODY[k]('wave').replace('<svg ','<svg width="200" height="200" ');d.appendChild(x)});
  ['rm26_campfire','bt26_rocket'].forEach(k=>{const x=document.createElement('div');x.style.cssText='width:190px;height:200px;display:flex;align-items:center;justify-content:center';x.innerHTML=window.G25ART[k](120);d.appendChild(x)});
  document.body.appendChild(d)});
 await page.waitForTimeout(500);await page.screenshot({path:__dirname+'/shot_app_ipad.jpg',type:'jpeg',quality:80});
 await b.close()})();
