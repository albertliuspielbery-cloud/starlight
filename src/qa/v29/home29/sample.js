const L=require('../../s7/lib.js');const {chromium}=require('playwright');
const sz=process.argv[2]||'pad';const VP={pad:{width:1180,height:820},ph:{width:390,height:844},land:{width:844,height:390},se:{width:375,height:667}}[sz];
(async()=>{const b=await chromium.launch();
const {page,errs}=await L.open(b,{ver:'app',owned:['full'],vp:VP,save:L.save40('princess',{chDone:55,progs:Array(55).fill(10),ch:54})});
await page.evaluate(()=>{__ev("S.lite=false");document.body.classList.remove('lite')});
const sh=async n=>page.screenshot({path:`s_${sz}_${n}.jpg`,type:'jpeg',quality:72});
const scr=()=>page.evaluate(()=>__ev('S.screen'));
// 收藏品樣本
await page.evaluate(()=>{const it=[['fossil','a','三角龍化石','#E0B07A'],['fossil','b','菊石化石','#C8A070'],['photo','c','長頸鹿照片','#7FC8FF'],['recipe','d','香蕉鬆餅','#FFB13A'],['stamp','e','台灣郵票','#8BD88A'],['write','f','字卡 ㄅ','#FF8FB8'],['space','g','土星貼紙','#A88BFF']];
 KEEP29.add('write','z',{name:'字卡 ㄆ'});it.forEach(([c,i,n,col])=>KEEP29.add(c,i,{name:n,svg:`<svg viewBox="0 0 60 60"><circle cx="30" cy="32" r="24" fill="${col}"/><circle cx="22" cy="24" r="7" fill="#fff" opacity=".6"/></svg>`}))});
await page.evaluate(()=>__ev("go('park')"));await page.waitForTimeout(1200);
await page.evaluate(()=>{const z=document.querySelector('[data-gz-zone="home"],.gzz[data-z="home"],[data-z="home"]');z&&z.click()});await page.waitForTimeout(1200);await sh('0gate');
await page.evaluate(()=>__ev("go('home29')"));await page.waitForTimeout(1800);await sh('1hall');
await page.evaluate(()=>document.querySelector('.h29hit[data-k="room"]').click());await page.waitForTimeout(sz==='pad'?700:900);await sh('2door');
await page.waitForFunction(()=>__ev('S.screen')==='room',null,{timeout:8000}).catch(()=>{});await page.waitForTimeout(1500);
await page.evaluate(()=>document.querySelectorAll('.overlay .btn,.overlay button').forEach(b=>/好棒/.test(b.textContent)&&b.click()));await page.waitForTimeout(500);await sh('3room');
await page.evaluate(()=>document.querySelector('#screen .p88back').click());await page.waitForTimeout(1500);
await page.click('.h29gor');await page.waitForTimeout(900);await sh('4walk');await page.waitForTimeout(2500);
await page.evaluate(()=>document.querySelector('.h29hit[data-k="farm"]').click());await page.waitForTimeout(600);await page.waitForFunction(()=>!document.querySelector('.h29hero.walk'),null,{timeout:6000}).catch(()=>{});await sh('5farm');
await page.waitForTimeout(1500);if(await scr()==='farm'){await page.evaluate(()=>document.querySelector('#screen .p88back').click());await page.waitForTimeout(1500)}
await page.evaluate(()=>document.querySelector('.h29hit[data-k="cab"]').click());await page.waitForTimeout(1000);await page.waitForTimeout(3500);await sh('6cab');
await page.click('.h29it');await page.waitForTimeout(600);await sh('7big');
console.log(await scr(),errs.filter(e=>!/promo/.test(e)).slice(0,5));await b.close()})();
