// 3.3 商店素材共用：真的操作餅乾、積木塔、迷宮（截圖和影片都用）。2026-12-25 星光工作室 Starlight Studio
const cookie=async(p,w,{free=0,stop='ready',diff='mid',slow=1}={})=>{
 await p.evaluate(d=>__ev('hush();S.from="park";go("cookie34",'+JSON.stringify({diff:d,test:1})+')'),diff);await w(1700);
 await p.evaluate(m=>document.querySelector(`.ckpk button[data-m="${m}"]`).click(),free);await w(1400);
 const M=p.mouse,S=()=>p.evaluate(()=>__CK34.state());const Z=()=>p.evaluate(()=>{const z=__CK34.api().z,r=document.querySelector('.ckst').getBoundingClientRect();return {cx:z.cx+r.left,cy:z.cy+r.top,s:z.s,fx:z.fx+r.left,fy:z.fy+r.top,fh:z.fh}});
 const btn=async k=>{const r=await (await p.$(`.ckt[data-k="${k}"]`)).boundingBox();return [r.x+r.width/2,r.y+r.height/2]};
 const T0=Date.now();let tp=0;
 while(Date.now()-T0<60000){const st=await S();if(!st||st.ph==='end')break;const z=await Z(),P=(x,y)=>[z.cx+x*z.s,z.cy+y*z.s];
  if(st.ph==='tray'){await M.click(z.fx,z.fy-z.fh*.5);await w(1000);continue}
  if(st.ph==='ready')return 'ready';
  if(st.ph==='work'&&st.step){const q=st.step;if(stop===q.t+'0')return q;
   if(q.t==='jam'){const c=q.c||'straw';await M.click(...await btn(c));await w(150);
    if(q.p==='dots'){const L=[[],[],[[-42,-30],[42,-30]],[[-46,-34],[46,-34],[0,24]],[[-50,-38],[50,-38],[0,-10],[0,42]],[[-56,-36],[56,-36],[0,-18],[-30,18],[30,18]]][q.n];for(const [x,y] of L){await M.move(...P(x,y));await M.down();await w(260);await M.up();await w(160)}}
    else if(q.p==='ring'){const R=await p.evaluate(()=>__CK34.goal({steps:[{t:'jam',c:'straw',p:'ring'}]}).jam[0].p);await M.move(...P(...R[0]));await M.down();for(const a of R)await M.move(...P(...a),{steps:2*slow});await M.up()}
    else{await M.move(...P(-78,-40));await M.down();let k=0;for(let y=-60;y<=64;y+=17){const x=(k++%2?-1:1)*Math.max(16,84-Math.max(0,y));await M.move(...P(x,y),{steps:7*slow});if((await S()).ph!=='work')break}await M.up()}
    if(st.free){await p.click('.ckok');await w(600)}else await w(400);continue}
   if(q.t==='top'||q.t==='seq'){if(st.free){for(const [k,x,y] of [['straw',0,-12],['kiwi',-50,-34],['marsh',50,-34],['orange',0,38]]){const a=await btn(k);await M.move(...a);await M.down();await M.move(...P(x,y),{steps:9*slow});await M.up();await w(180)}await p.click('.ckok');await w(600);continue}
    const k=q.need;if(!k){await w(300);continue}const a=await btn(k);tp++;const L=[[-50,-38],[50,-38],[0,-10],[-30,18],[30,18],[0,44]][st.d.top%6];await M.move(...a);await M.down();await M.move(...P(...L),{steps:9*slow});await M.up();await w(260);continue}
   if(q.t==='pearl'){await M.click(...await btn(q.c||'mix'));await w(150);await M.move(...P(-50,-30));await M.down();for(let i=0;i<14;i++){await M.move(...P(-50+i*8,-30+(i%3)*22));await w(60)}await M.up();if(st.free){await p.click('.ckok')}await w(500);continue}}
  await w(200)}
 return 'end'};
module.exports={cookie};
