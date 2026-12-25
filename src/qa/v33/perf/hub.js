// 家長專區：最後一列有沒有被「回到遊戲」蓋住（手機直橫、iPad、已買／沒買）
const L=require('../shots33/lib');
(async()=>{const b=await L.chromium.launch();const SV=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 for(const [n,dev,owned,sz] of [['own','iphone',['full']],['own390','iphone',['full'],[390,844]],['own375','iphone',['full'],[375,667]],['buy','iphone',[]],['land','iphone',['full'],[844,390]],['ipad','ipad',['full']]]){const p=await L.open(b,{dev,owned,save:SV,scale:1.5});if(sz){await p.setViewportSize({width:sz[0],height:sz[1]});await p.waitForTimeout(500)}
  await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('title')})()");await p.waitForTimeout(1200);await L.ev(p,'homeHub()');await p.waitForTimeout(1200);
  await p.screenshot({path:`/tmp/s35/h_${n}.png`});
  console.log(n,await p.evaluate(()=>{const h=document.querySelector('.card.hub');const R=[...h.querySelectorAll('.hrow')];const x=[...h.querySelectorAll('button')].pop();const f=()=>R.map(r=>{const q=r.getBoundingClientRect(),v=x.getBoundingClientRect();return r.dataset.k+(q.bottom>v.top+1&&q.top<v.bottom?'(疊'+Math.round(q.bottom-v.top)+')':'')}).join(' ');const a=f();h.scrollTop=1e5;return 'scroll '+h.scrollHeight+'/'+h.clientHeight+' 開頭:'+a+' ｜捲到底:'+f()}));
  await p.screenshot({path:`/tmp/s35/h_${n}_b.png`});await p.ctx.close()}
 await b.close()})()
