// iPhone 390×844 抽驗：遊戲開始後沒有超出畫面；收藏櫃分類列
const L=require('./lib29');const G='vine6,rocket26,photo8,chef5,cashier,floatsink,postgame,dance,fossil26,eact,home29'.split(',');
(async()=>{const b=await L.chromium.launch();const {page:p}=await L.open(b,{hero:'princess',vp:{width:390,height:844}});await L.nolite(p);
 for(const g of G){await L.clean(p);await L.ev(p,`(S.from='park',going=false,go('${g}'),1)`);await p.waitForTimeout(1800);
  for(let i=0;i<2;i++){await p.evaluate(()=>{const vis=e=>e&&e.offsetParent;const c=[...document.querySelectorAll('.gb9card,.gc9mc,.vn29card,.r29card,.ph9card,.ch5opt')].find(vis);if(c&&!document.querySelector('.gb9card.sel'))c.click();const go=[...document.querySelectorAll('button')].find(x=>vis(x)&&/開始|出發/.test(x.textContent));go&&go.click()});await p.waitForTimeout(900)}
  await p.waitForTimeout(2500);
  const r=await p.evaluate(()=>{const W=innerWidth,H=innerHeight;const out=[];
   [...document.querySelectorAll('button,[role=button]')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('.h29w,.h29world')).forEach(e=>{const r=e.getBoundingClientRect();if(r.width<2)return;if(r.left<-2||r.right>W+2||r.bottom>H+2)out.push((e.id||e.className.split(' ')[0]||e.textContent.trim().slice(0,6))+'@'+Math.round(r.left)+','+Math.round(r.top)+','+Math.round(r.right))});
   return {sw:document.documentElement.scrollWidth,out:out.slice(0,5)}});
  console.log(g,await L.ev(p,'S.screen'),'scrollW',r.sw,'出界',r.out.join(' ')||'無');await L.shot(p,'ph_'+g)}
 // 收藏櫃分類列（直放）
 await L.ev(p,`(going=false,go('home29'),1)`);await p.waitForTimeout(1500);
 await p.evaluate(()=>{const b=document.querySelector('.h29hit[data-k="cab"]');b&&b.click()});await p.waitForTimeout(5000);
 console.log('cab',await p.evaluate(()=>{const c=document.querySelector('.h29cab');if(!c)return 'no cab';const bs=[...c.querySelectorAll('button')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return e.textContent.trim().slice(0,3)+':'+Math.round(r.left)+'-'+Math.round(r.right)});const row=c.querySelector('button').parentElement;return bs.join(' ')+' | row overflow-x='+getComputedStyle(row).overflowX+' sw='+row.scrollWidth+' cw='+row.clientWidth}));
 await L.shot(p,'ph_cab');console.log('errs',JSON.stringify(L.fe(p.errs).slice(0,5)));await b.close()})();
