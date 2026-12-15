// 首頁（固定晚上、寵物走動、按鈕、家長專區）＋我的家連起來（2026-12-05 星光工作室）
const L=require('./lib29');const HERO=process.env.HERO||'princess';const VPN=process.env.VP||'pad';
const vp=VPN==='phone'?{width:390,height:844}:{width:1180,height:820};const tag=HERO+'_'+VPN;
(async()=>{const b=await L.chromium.launch();const {page:p}=await L.open(b,{hero:HERO,vp});
 await p.evaluate(()=>{window.__tts=0;try{speechSynthesis.speak=function(){window.__tts++}}catch(e){}});
 const E=s=>L.ev(p,s),w=ms=>p.waitForTimeout(ms),log=(...a)=>console.log(tag,...a);
 const clr=()=>p.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 const toTitle=async h=>{await p.evaluate(h=>{window.__H28H=h},h);await E(`(S.lite=false,document.body.classList.remove('lite'),going=false,go('title'),1)`);await w(1500);await clr()};
 // 1 固定晚上
 const ph=[];for(const h of [10,17,21]){await toTitle(h);ph.push(h+':'+await p.evaluate(()=>{const t=document.querySelector('.title');return t&&(t.dataset.ph||t.className)}))}
 log('時段',ph.join(' '));
 // 2 寵物走動
 const pos=[];for(let i=0;i<6;i++){pos.push(await p.evaluate(()=>{const e=document.querySelector('.title .petw');if(!e)return null;const r=e.getBoundingClientRect();return Math.round(r.x)+','+Math.round(r.y)}));await w(1200)}
 const pr=await p.evaluate(()=>{const e=document.querySelector('.title .pr');if(!e)return null;const r=e.getBoundingClientRect();return Math.round(r.x)+'-'+Math.round(r.right)});
 log('寵物位置',pos.join(' '),'主角x',pr);await L.shot(p,'home_'+tag);
 // 3 按鈕
 const nav=[];for(const [sel] of [['#go'],['#quest'],['#dress'],['#parkbtn']]){await toTitle(21);await p.locator(sel).first().click({timeout:4000}).catch(e=>nav.push(sel+' 點不到'));await w(1800);
  nav.push(sel+'→'+await E('S.screen')+'/'+await p.evaluate(()=>[...document.querySelectorAll('.overlay')].map(o=>o.textContent.trim().slice(0,10)).join('/')))}
 log('按鈕',nav.join(' | '));
 // 4 家長專區
 await toTitle(21);await p.locator('#pzone').first().click({timeout:4000}).catch(()=>{});await w(1200);
 const pq=await p.evaluate(()=>{const o=document.querySelector('.overlay');if(!o)return 'no overlay';const m=o.textContent.match(/(\d+)\s*[×x]\s*(\d+)/);const i=o.querySelector('input');if(!m||!i)return 'no q:'+o.textContent.slice(0,30);i.value=String(m[1]*m[2]);i.dispatchEvent(new Event('input',{bubbles:true}));const ok=[...o.querySelectorAll('button')].find(b=>/確定/.test(b.textContent));ok&&ok.click();return m[0]});
 await w(1500);
 const pa=await p.evaluate(()=>{const o=[...document.querySelectorAll('.overlay')].pop();if(!o)return 'none';const rows=[...o.querySelectorAll('button,.row,[class*=row],li')].filter(e=>e.offsetParent);
   const pig=rows.filter(e=>/存錢小豬/.test(e.textContent)).map(e=>({c:e.className,svg:e.querySelectorAll('svg,img').length,emoji:/[\u{1F300}-\u{1FAFF}]/u.test(e.textContent),h:Math.round(e.getBoundingClientRect().height)}));
   const set=rows.filter(e=>/遊戲設定/.test(e.textContent)&&e.textContent.length<40).map(e=>({c:e.className,h:Math.round(e.getBoundingClientRect().height)}));
   const hs=rows.filter(e=>e.tagName==='BUTTON').map(e=>Math.round(e.getBoundingClientRect().height));
   const fs=[...o.querySelectorAll('*')].filter(e=>e.offsetParent&&e.childNodes.length&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>parseFloat(getComputedStyle(e).fontSize));
   return {pig,set,btnH:[Math.min(...hs),Math.max(...hs)],minFont:Math.min(...fs)}});
 log('家長專區',pq,JSON.stringify(pa));await L.shot(p,'parent_'+tag);
 // 5 我的家：大門→我的家→走走我的家
 await clr();await E(`(going=false,go('park'),1)`);await w(1600);await clr();
 await p.evaluate(()=>{const t=document.querySelector('.gzt[data-z=home]');t&&t.click()});await w(900);
 for(let i=0;i<2&&await E('S.screen')!=='home29';i++){await p.evaluate(()=>{const c=[...document.querySelectorAll('.pcard[data-k=home29]')].find(e=>e.offsetParent);c&&c.click()});await w(1200)}
 log('走走我的家',await E('S.screen'));await w(1200);await L.shot(p,'h29_'+tag+'_0');
 const petAt=()=>p.evaluate(()=>{const e=document.querySelector('#screen .h29pet,#screen [class*=h29p] svg,#screen .p8r');if(!e)return null;const r=e.getBoundingClientRect();return Math.round(r.x)});
 const res=[];
 for(const k of ['room','bath24','piggy5','cab','craft23','GOR','pethouse','farm','GOL']){
  if(k==='GOR'||k==='GOL'){await p.evaluate(k=>{const b=document.querySelector(k==='GOR'?'.h29gor':'.h29gol');b&&b.click()},k);await w(3200);res.push(k);continue}
  const px0=await petAt();
  const ok=await p.evaluate(k=>{const b=document.querySelector('.h29hit[data-k="'+k+'"]');if(!b)return false;b.click();return true},k);
  let s='';for(let i=0;i<14;i++){await w(500);s=await E('S.screen');if(s!=='home29'||await p.evaluate(()=>!!document.querySelector('.h29cab')))break}
  const px1=await petAt();
  if(k==='cab'){await w(800);const c=await p.evaluate(()=>{const c=document.querySelector('.h29cab');return c?c.querySelectorAll('svg').length+' svg / '+c.textContent.trim().slice(0,60):'no cab'});res.push('cab:'+c);await L.shot(p,'h29_'+tag+'_cab');
   await p.evaluate(()=>{const c=document.querySelector('.h29cab');const x=c&&[...c.querySelectorAll('button')].find(b=>/關|回|×|✕/.test(b.textContent+b.className+(b.getAttribute('aria-label')||'')));if(x)x.click();else if(c)c.remove()});await w(800);continue}
  await w(1500);
  if(k==='bath24'){await p.evaluate(()=>{const b=document.querySelector('.bt24go')||[...document.querySelectorAll('#screen button')].find(x=>x.offsetParent&&/洗|開始/.test(x.textContent));b&&b.click()});await w(2500);await L.shot(p,'h29_'+tag+'_bath')}
  if(k==='pethouse'){const q=[];for(let i=0;i<4;i++){q.push(await p.evaluate(()=>[...document.querySelectorAll('#screen .pbig,#screen .p19pal')].slice(0,2).map(e=>Math.round(e.getBoundingClientRect().x)).join('/')));await w(1300)}res.push('小屋寵物x '+q.join(' '));await L.shot(p,'h29_'+tag+'_pethouse')}
  const lbl=await p.evaluate(()=>{const b=document.querySelector('#screen .p88back');return b?b.textContent.trim():'none'});
  await p.evaluate(()=>{const b=document.querySelector('#screen .p88back');b&&b.click()});await w(1800);
  let s2=await E('S.screen');
  res.push(`${k}:${ok?'':'沒門 '}進→${s} 寵物${px0}→${px1} 返回[${lbl}]→${s2}`)}
 res.forEach(x=>log(x));
 log('TTS',await p.evaluate(()=>window.__tts),'errs',JSON.stringify(L.fe(p.errs).slice(0,6)));await b.close()})();
