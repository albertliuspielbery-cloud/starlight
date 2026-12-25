const L=require('../shots33/lib');(async()=>{const b=await L.chromium.launch();
for(const [dev,vp,ch] of [['iphone',null,75],['iphone',[956,440],75],['ipad',null,40],['iphone',null,3]]){const p=await L.open(b,{dev,save:L.save55('princess',{progs:Array(75).fill(0).map((x,i)=>i<ch?10:0),ch:ch-1,chDone:ch}),scale:1});if(vp)await p.setViewportSize({width:vp[0],height:vp[1]});await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('world')})()");await p.waitForTimeout(3500);await L.clean(p);
 const r=await p.evaluate(async()=>{const sc=[...document.querySelectorAll('#screen, #screen *')].filter(e=>e.scrollHeight>e.clientHeight+500&&/auto|scroll/.test(getComputedStyle(e).overflowY)).sort((a,b)=>b.scrollHeight-a.scrollHeight)[0];if(!sc)return '找不到捲動區';const R=()=>{const v=sc.getBoundingClientRect();return [...document.querySelectorAll('.arc.zz35')].filter(a=>{const q=a.getBoundingClientRect();return q.bottom>v.top&&q.top<v.bottom}).length};
  const raf=()=>new Promise(r=>requestAnimationFrame(()=>r()));let bad=0,n=0,hid=[];const H=sc.scrollHeight;
  for(let k=0;k<3;k++)for(let y=0;y<H;y+=[300,1500,4000][k]){sc.scrollTop=y;await raf();await raf();n++;if(R())bad++;hid.push(document.querySelectorAll('.arc.zz35').length)}
  for(let i=0;i<30;i++){sc.scrollTop=Math.random()*H;await raf();await raf();n++;if(R())bad++}
  return `捲 ${n} 次，畫面裡有空白段 ${bad} 次；藏起來的段數 ${Math.min(...hid)}～${Math.max(...hid)}／${document.querySelectorAll('.arc').length}，總高 ${H}`});
 console.log(dev,vp||'直',ch,r);
 // 轉方向
 const v=p.viewportSize();await p.setViewportSize({width:v.height,height:v.width});await p.waitForTimeout(900);console.log('  轉方向後空白段',await p.evaluate(()=>[...document.querySelectorAll('.arc.zz35')].filter(a=>{const q=a.getBoundingClientRect();return q.bottom>0&&q.top<innerHeight}).length),p.errs.slice(0,2));
 // 遮罩蓋滿：叫一張小卡，看四個角的底色都有變暗
 await p.ctx.close()}
 // 遮罩
 for(const [w,h] of [[440,956],[956,440],[1032,1376],[1376,1032]]){const p=await L.open(b,{dev:'ipad',save:L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75}),scale:1});await p.setViewportSize({width:w,height:h});await L.clean(p);await L.ev(p,"(()=>{hush();going=false;go('world')})()");
  await p.waitForTimeout(3500);const o=await p.evaluate(()=>[...document.querySelectorAll('.overlay')].map(o=>o.innerText.slice(0,14)));const n=`/tmp/s35/dim_${w}.png`;await p.screenshot({path:n});console.log(w+'x'+h,o,await p.evaluate(()=>{const e=[...document.querySelectorAll('.overlay .card')].pop();return e?getComputedStyle(e).getPropertyValue('--dim35')+' '+getComputedStyle(e).boxShadow.slice(0,90):''}));await p.ctx.close()}
 await b.close()})()
