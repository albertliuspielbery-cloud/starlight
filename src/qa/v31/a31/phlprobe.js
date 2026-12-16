// iPhone 橫放：題目列、題型區的大小，每個題型原本要多大（A31 審查修正）
const L=require('../../s7/lib.js');
const VP={width:844,height:390};
const CODES=(process.env.CODES||'seat31:who,seat31:2-3,seat31:form,pv31:ten,pv31:build:23,ten31:9+2,tally31:beat,tally31:paint,clk31:10,ph31:p,train31:ㄇㄠ|ㄕㄨ,order31:paint,zpic31:貓|帽|書|樹,blend31:sat,num31:10,ok31:61,pat31:beat,quest31:61,pv31:read').split(',');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:VP,ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:60,progs:Array(65).fill(10),diff:'mid',sound:true})});
const ev=s=>page.evaluate(s=>__ev(s),s);const W=ms=>page.waitForTimeout(ms);
for(const code of CODES){const ch=code.startsWith('pv31')?64:code.startsWith('tally31:paint')||code.startsWith('clk31')||code.startsWith('order31')?63:code.startsWith('ten31')||code.startsWith('tally31:beat')||code.startsWith('pat31')?62:61;
 await ev(`hush();try{clearEnd()}catch(e){};document.querySelectorAll('.overlay').forEach(o=>o.remove());setCh(${ch-1});S.level=1;S.prog=1;S.q=0;S.qs=[${JSON.stringify(code)},'quiz:樂器教室'];go('stage')`);await W(1200);
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1500);
 const o=await page.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)};const pl=document.querySelector('.play');const root=pl&&pl.firstElementChild;
  const pr=document.querySelector('.stage .talk')||document.querySelector('.stage .prompt');
  return {stage:R(document.querySelector('.stage')),prompt:R(pr),promptCls:pr&&pr.className,play:R(pl),root:root&&[root.className,root.scrollWidth,root.scrollHeight,root.style.transform],kids:root?[...root.children].map(c=>(c.className||c.tagName)+':'+c.scrollWidth+'x'+c.scrollHeight).join(' | '):''}});
 console.log(code,JSON.stringify(o))}
console.log('ERRS',errs.filter(e=>!/promo.json|ERR_TUNNEL/.test(e)).slice(0,5));await b.close()})();
