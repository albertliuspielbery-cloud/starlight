// App 2.4 重拍沿用的 2、4、6、7、8 號（用現在的建置照原畫面重拍）。存 raw/<dev>-o<n>.png（8 號連拍 raw/<dev>-o8_<i>.png）
// DEVS=iphone,ipad ONLY=o2,o4,o6,o7,o8 SCALE=1（試拍）  2026-12-01 星光工作室 Starlight Studio
const L=require('./lib');const OUT=__dirname+'/raw/';
const DEVS=(process.env.DEVS||'iphone,ipad').split(','),ONLY=process.env.ONLY?process.env.ONLY.split(','):null;const want=k=>!ONLY||ONLY.includes(k);
(async()=>{const b=await L.chromium.launch();
for(const dev of DEVS){
 const scale=process.env.SCALE?+process.env.SCALE:undefined;
 const scrub=p=>p.evaluate(()=>{document.querySelectorAll('#toast,.toast,.coach,.coachmark,[class*="coach"]').forEach(o=>o.remove())});
 const shot=async(p,k)=>{await p.waitForTimeout(400);await scrub(p);await p.screenshot({path:`${OUT}${dev}-${k}.png`});
  console.log(dev,k,await L.ev(p,'S.screen'),'ov',await p.evaluate(()=>document.querySelectorAll('.overlay').length),'|',await p.evaluate(()=>document.querySelector('#screen').innerText.replace(/\s+/g,' ').slice(0,140)))};
const okOv=async p=>{for(let i=0;i<3;i++){const n=await p.evaluate(()=>{const b=[...document.querySelectorAll('.overlay button')].find(b=>/好棒|好的|知道了/.test(b.textContent));if(b){b.click();return 1}return 0});if(!n)break;await p.waitForTimeout(1200)}await p.waitForTimeout(2500)};
 const pets=['squirrel31','sloth36'];
 // 2 號：王子，第三十八章過關劇情（線索第三段）
 if(want('o2')){const p=await L.open(b,{dev,scale,hero:'prince',v2:{gateTour:1,parkTour:1},save:L.save55('prince',{look:{dress:'b_basic',pet:'dragon'},owned:['dragon']})});
  let ok=false;for(let k=0;k<6&&!ok;k++){await L.clean(p);await L.ev(p,`go('story19',{mode:'seg',c:37,k:${k}})`);await p.waitForTimeout(2600);
   for(let pg=0;pg<4;pg++){const t=await p.evaluate(()=>document.querySelector('#screen').innerText);if(/小守護者記得三件事/.test(t)){ok=true;console.log(' seg k',k,'page',pg);break}
    const n=await p.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(x=>/下一頁|往下|下一|▶/.test(x.textContent+x.getAttribute('aria-label')));if(b){b.click();return 1}return 0});if(!n)break;await p.waitForTimeout(1800)}}
  await p.waitForTimeout(1500);await p.evaluate(()=>{const b=document.querySelector('.st19say .st19bub');b&&b.click()});await p.waitForTimeout(2500);await L.ev(p,'hush()');await shot(p,'o2');console.log(dev,'errs',p.errs);await p.ctx.close()}
 // 4 號：寵物小屋（獨角獸長大，松鼠、樹懶）
 if(want('o4')){const p=await L.open(b,{dev,scale,v2:{gateTour:1,parkTour:1},save:L.save55('princess',{owned:pets})});
  await L.clean(p);await L.ev(p,`(()=>{S.from='park';go('pethouse')})()`);await p.waitForTimeout(2600);await okOv(p);await L.ev(p,'hush()');await shot(p,'o4');console.log(dev,'errs',p.errs);await p.ctx.close()}
 // 6 號：換裝間，化妝分頁
 if(want('o6')){const p=await L.open(b,{dev,scale,v2:{gateTour:1,parkTour:1},save:L.save55('princess',{owned:pets})});
  await L.clean(p);await L.ev(p,`go('wardrobe')`);await p.waitForTimeout(2400);
  const tabs=await p.evaluate(()=>[...document.querySelectorAll('#screen button')].map((b,i)=>i+':'+(b.getAttribute('aria-label')||b.textContent.trim()).slice(0,8)).join(' '));console.log(' tabs',tabs);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('#screen button')].find(x=>/化妝|腮紅|彩妝/.test((x.getAttribute('aria-label')||'')+x.textContent));b&&b.click()});await p.waitForTimeout(1500);await L.ev(p,'hush()');await shot(p,'o6');console.log(dev,'errs',p.errs);await p.ctx.close()}
 // 7 號：王子房間，聖誕節佈置
 if(want('o7')){const p=await L.open(b,{dev,scale,hero:'prince',rtNow:'2026-12-15T10:00',v2:{gateTour:1,parkTour:1},save:L.save55('prince')});await p.addInitScript(()=>{const off=new Date('2026-12-15T10:00:00+08:00').getTime()-Date.now();const n0=Date.now;Date.now=()=>n0()+off});await p.reload();await p.waitForFunction(()=>typeof window.__ev==='function',null,{timeout:90000});await p.waitForTimeout(2500);
  await L.clean(p);await L.ev(p,`go('room')`);await p.waitForTimeout(2800);await okOv(p);
  console.log(' room el',await p.evaluate(()=>[...document.querySelectorAll('#screen *')].filter(e=>/‹|›|👆/.test(e.textContent)&&e.children.length<3).map(e=>e.tagName+'.'+String(e.className).slice(0,30)+'#'+e.id).slice(0,8).join(' ')));
  await p.evaluate(d=>{const r=document.querySelector('.rmscroll');if(r&&r.scrollWidth>r.clientWidth+20){r.scrollLeft=Math.max(0,r.scrollLeft+d)}document.querySelectorAll('.rmswipe').forEach(e=>e.style.visibility='hidden')},+(process.env.RDX||-170));await p.waitForTimeout(1200);
  if(process.env.PAN){await p.evaluate(n=>{const b=[...document.querySelectorAll('#screen button')].find(x=>x.textContent.trim()==='›'||/右/.test(x.getAttribute('aria-label')||''));for(let i=0;i<n;i++)b&&b.click()},+process.env.PAN);await p.waitForTimeout(1500)}await L.ev(p,'hush()');await shot(p,'o7');console.log(dev,'errs',p.errs);await p.ctx.close()}
 // 8 號：第三十六章第一關描寫ㄓ的示範（① 描一描），連拍
 if(want('o8')){const p=await L.open(b,{dev,scale,v2:{gateTour:1,parkTour:1},save:L.save55('princess',{owned:pets})});
  await L.clean(p);await L.ev(p,`(()=>{S.pmode=null;setCh(35);S.prog=10;startLevel(0);S.qs[0]='write:ㄓ:1'})()`);await p.waitForTimeout(1300);
  await p.evaluate(()=>{const o=document.querySelector('.overlay');if(o){const x=o.querySelector('button');if(x)x.click()}});
  const N=+(process.env.N8||24),DT=+(process.env.DT8||400);await p.waitForTimeout(+(process.env.W8||0));
  for(let i=0;i<N;i++){await p.waitForTimeout(DT);await scrub(p);await p.screenshot({path:`${OUT}${dev}-o8_${String(i).padStart(2,'0')}.png`})}
  console.log(dev,'o8 text',await p.evaluate(()=>document.querySelector('#screen').innerText.replace(/\s+/g,' ').slice(0,120)));console.log(dev,'errs',p.errs);await p.ctx.close()}
}
await b.close()})();
