// 首頁現在的樣子（只看，不改）：iPad 橫、iPad 直、iPhone 直、iPhone 橫；公主、王子
const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();const O='/home/claude/w/s7/qa/v34/main/hm_';
for(const [n,vp,hero,sc] of [['pad',{width:1180,height:820},'princess',2],['pv',{width:820,height:1180},'prince',1],['ph',{width:402,height:874},'princess',3],['pl',{width:874,height:402},'prince',2]]){const p=await L.open(b,{dev:n==='pad'||n==='pv'?'ipad':'iphone',hero,owned:['full'],save:L.save55(hero,{look:{dress:hero==='prince'?'b_basic':'basic',pet:'unicorn'},progs:Array(75).fill(10),ch:74,chDone:75}),scale:sc});await p.setViewportSize(vp);await L.clean(p);
 const nm=await L.ev(p,`Object.keys(SCREENS).filter(k=>/title|home$|start|splash|menu/i.test(k)).join(',')`);
 await L.ev(p,`(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());hush();going=false;go('title')})()`).catch(e=>console.log('title?',String(e).slice(0,120)));await p.waitForTimeout(3500);
 console.log(n,nm,'現在畫面=',await L.ev(p,'S.screen'),'|',await p.evaluate(()=>[...document.querySelectorAll('#screen *')].filter(e=>!e.closest('svg')).slice(0,70).map(e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).join('.'):'')).join(' ')));
 await p.screenshot({path:O+n+'.png'});console.log('錯誤',p.errs.slice(0,2).join('|')||'沒有');await p.close()}
await b.close()})()
