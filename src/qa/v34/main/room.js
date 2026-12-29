const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();
for(const dev of ['ipad','iphone']){const p=await L.open(b,{dev,owned:['full'],save:L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75}),scale:.6});await L.clean(p);
 await L.ev(p,`(()=>{hush();going=false;S.from='park';go('room')})()`);await p.waitForTimeout(2600);await L.clean(p);
 console.log(dev,await p.evaluate(()=>{const o=[];const w=(e,d)=>{if(d>5||!e)return;const r=e.getBoundingClientRect();if(r.width<40)return;o.push(' '.repeat(d)+e.tagName+'.'+String(e.className.baseVal??e.className).slice(0,40)+'#'+e.id+' '+[r.x,r.y,r.width,r.height].map(Math.round));[...e.children].slice(0,8).forEach(c=>w(c,d+1))};w(document.querySelector('#screen'),0);return o.slice(0,46).join('\n')}));
 await p.screenshot({path:`/home/claude/w/s7/qa/v34/main/room_${dev}.png`});await p.close()}
await b.close()})()
