// 2.8 寵物整合測：房間走路（8 隻）、地圖跟走、小屋、首頁點寵物、寵物頭上配件。HERO VP=ipad|iphone PETS=a,b
const L=require('../../s7/lib.js');const HERO=process.env.HERO||'princess';const VPN=process.env.VP||'ipad';
const VP={ipad:{width:1180,height:820},iphone:{width:390,height:844}}[VPN];const D=__dirname+'/';const tag='pet_'+HERO+'_'+VPN;
const PETS=(process.env.PETS||'camel9,dolphin,bluebird,frogprince,spotdog46,puppy,unicorn,penguin').split(',');
(async()=>{const b=await L.chromium.launch();const errs=[];
 const {page}=await L.open(b,{ver:'app',hero:HERO,owned:['full'],errs,vp:VP,save:L.save40(HERO,{chDone:56,ch:54,progs:Array(55).fill(10),tutWard:1,look:{dress:HERO==='prince'?'b_basic':'basic',pet:PETS[0]}})});
 await page.clock.setFixedTime(new Date(2026,11,4,10,0));
 const E=s=>page.evaluate(s=>__ev(s),s);const w=ms=>page.waitForTimeout(ms);const log=(...a)=>console.log(tag,...a);
 const clr=()=>page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()));
 const unlite=()=>E(`(S.lite=false,document.body.classList.remove('lite'),1)`);
 await page.addInitScript(()=>{window.__tts=0;try{SpeechSynthesis.prototype.speak=function(){window.__tts++}}catch(e){}});await page.evaluate(()=>{window.__tts=0;try{SpeechSynthesis.prototype.speak=function(){window.__tts++}}catch(e){}});
 // 取樣：整張翻面、外框大小變化、頭身距離、隻數
 const samp=sel=>page.evaluate(sel=>{const sv=document.querySelector(sel);if(!sv)return null;const r=sv.getBoundingClientRect();let fl=0,sc=[];
  for(let e=sv;e&&e!==document.body;e=e.parentElement){const m=getComputedStyle(e).transform;if(m&&m.startsWith('matrix(')){const v=m.slice(7).split(',').map(Number);if(v[0]<0)fl++;const s=Math.hypot(v[0],v[1]);if(Math.abs(s-1)>.02)sc.push(e.tagName+'.'+[...e.classList].join('.')+':'+s.toFixed(2))}}
  const H=sv.querySelector('.p8-head');let gap=null;if(H&&H.getClientRects().length){const h=H.getBoundingClientRect();
   const parts=[...sv.querySelectorAll('.p8p,.p8-body,.p8-sit')].filter(p=>!p.closest('.p8-head')&&!p.querySelector('.p8-head')&&!/p8-(tail|earL|earR|wing|wingL|wingR)\b/.test(p.getAttribute('class'))&&p.getClientRects().length&&getComputedStyle(p).display!=='none'&&getComputedStyle(p).opacity!=='0'&&!p.closest('[style*="display:none"],[style*="display: none"]'));
   let best=1e9;for(const p of parts){const q=p.getBoundingClientRect();if(q.width<1)continue;const dx=Math.max(0,q.left-h.right,h.left-q.right),dy=Math.max(0,q.top-h.bottom,h.top-q.bottom);best=Math.min(best,Math.hypot(dx,dy))}gap=parts.length?+best.toFixed(1):null}
  const cls=[...sv.classList].filter(c=>/^p8(w|dL|tn|s\d|v-|g-)/.test(c)||c==='g7on').join(',');
  return {x:Math.round(r.left),w:+r.width.toFixed(1),h:+r.height.toFixed(1),fl,sc:sc.join(' '),gap,cls,n:document.querySelectorAll(sel.split(' ')[0]+' svg.p8r').length}},sel);
 const watch=async(sel,n,dt,label)=>{const st={walk:0,turn:0,flip:0,scale:new Set(),hmin:1e9,hmax:0,gapMax:0,nMax:0,samples:0,xs:new Set()};
  for(let i=0;i<n;i++){const s=await samp(sel);if(s){st.samples++;if(/p8w/.test(s.cls))st.walk++;if(/p8tn|p8s\d/.test(s.cls))st.turn++;if(s.fl)st.flip++;if(s.sc)st.scale.add(s.sc);st.hmin=Math.min(st.hmin,s.h);st.hmax=Math.max(st.hmax,s.h);if(s.gap!=null)st.gapMax=Math.max(st.gapMax,s.gap);st.nMax=Math.max(st.nMax,s.n);st.xs.add(s.x)}await w(dt)}
  const out={label,samples:st.samples,walk:st.walk,turn:st.turn,flip:st.flip,scale:[...st.scale].slice(0,3).join(' | '),hRatio:+(st.hmax/st.hmin).toFixed(3),gapMax:st.gapMax,nMax:st.nMax,moved:st.xs.size>2};log(JSON.stringify(out));return out};
 const bad=[];const chk=(o,ok,m)=>{if(!ok)bad.push(o.label+': '+m)};
 await clr();
 // 1. 房間：8 隻走路
 for(const k of PETS){await E(`(S.look.pet='${k}',going=false,go('room'),1)`);await w(900);await clr();await unlite();
  const o=await watch('.rpet svg',36,170,'房間 '+k);
  chk(o,o.flip===0,'整張翻面 '+o.flip);chk(o,o.hRatio<1.03,'外框大小變 '+o.hRatio);chk(o,o.gapMax<4,'頭身分離 '+o.gapMax+'px');chk(o,o.nMax<=1,'兩隻 '+o.nMax);chk(o,o.walk>0,'沒看到走路');chk(o,!o.scale,'有 scale:'+o.scale);
  // 走路中截圖：等到 p8w
  for(let i=0;i<30;i++){const s=await samp('.rpet svg');if(s&&/p8w/.test(s.cls))break;await w(120)}
  const bx=await page.evaluate(()=>{const el=document.querySelector('.rpet');const r0=el.getBoundingClientRect();if(r0.left<0||r0.right>innerWidth)el.scrollIntoView({inline:'center',block:'nearest'});const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}});
  const pad=40;await page.screenshot({path:D+tag+'_room_'+k+'.jpg',type:'jpeg',quality:75,clip:{x:Math.max(0,bx.x-pad),y:Math.max(0,bx.y-pad),width:Math.min(VP.width-Math.max(0,bx.x-pad),bx.w+2*pad),height:Math.min(VP.height-Math.max(0,bx.y-pad),bx.h+2*pad)}});
 }
 // 連拍：camel9 spotdog46 frogprince puppy
 if(process.env.FRAMES!=='0')for(const k of (process.env.FR||'camel9,spotdog46,frogprince,puppy').split(',')){await E(`(S.look.pet='${k}',going=false,go('room'),1)`);await w(900);await clr();await unlite();let n=0;
  for(let i=0;i<60&&n<10;i++){const s=await samp('.rpet svg');if(s&&/p8w|p8tn|p8s\d/.test(s.cls)){const bx=await page.evaluate(()=>{const el=document.querySelector('.rpet');const r0=el.getBoundingClientRect();if(r0.left<0||r0.right>innerWidth)el.scrollIntoView({inline:'center',block:'nearest'});const r=el.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}});
   await page.screenshot({path:D+'fr_'+tag+'_'+k+'_'+String(n).padStart(2,'0')+'.png',clip:{x:Math.max(0,bx.x-15),y:Math.max(0,bx.y-15),width:Math.min(VP.width-Math.max(0,bx.x-15),bx.w+30),height:Math.min(VP.height-Math.max(0,bx.y-15),bx.h+30)}});n++;await w(60)}else await w(90)}}
 await E(`(S.look.pet='${PETS[PETS.length-1]}',going=false,go('room'),1)`);await w(900);await clr();await unlite();await w(2500);
 // 點寵物：跑過去
 await page.evaluate(()=>{const p=document.querySelector('.rpet');p&&p.click()});{const o=await watch('.rpet svg',12,150,'房間點寵物 '+PETS[PETS.length-1]);chk(o,o.flip===0&&o.hRatio<1.03,'點寵物 flip/scale')}
 // 2. 寵物戴頭上配件：轉身時配件在頭裡
 const pa=await E(`(()=>{const P=window.FX8&&FX8.PA;if(!P)return 'noPA';const ks=Object.keys(P).filter(k=>P[k]&&P[k][1]<30);return ks.join(',')})()`);log('頭上配件',String(pa).slice(0,200));
 const acc=String(pa).split(',')[0];
 if(acc&&!/noPA/.test(acc))for(const k of ['camel9','dolphin','puppy']){await E(`(S.look.pet='${k}',S.look.petacc='${acc}',going=false,go('room'),1)`);await w(900);await clr();await unlite();
  const r=await page.evaluate(()=>{const sv=document.querySelector('.rpet svg');if(!sv)return 'nosvg';const a=sv.querySelector('[class*=pacc],[data-pacc],.fx8-petacc,.fx8pa');const inHead=a?!!a.closest('.p8-head'):null;return {acc:a?a.getAttribute('class'):null,inHead}});
  const o=await watch('.rpet svg',30,170,'房間配件 '+k+'+'+acc);log('配件位置',k,JSON.stringify(r));chk(o,o.flip===0&&o.hRatio<1.03&&o.gapMax<4,'配件寵物 flip/scale/gap');
  if(k==='camel9')await page.screenshot({path:D+tag+'_acc_'+k+'.jpg',type:'jpeg',quality:75})}
 await E(`(S.look.petacc='',1)`);
 // 3. 地圖跟主角走
 await E(`(S.look.pet='unicorn',document.querySelectorAll('.overlay').forEach(o=>o.remove()),setCh(0),S.progs[0]=10,S.prog=5,S.walkFrom=4,going=false,go('map'),1)`);await unlite();
 {const o=await watch('#token svg.p8r',16,160,'地圖跟走 unicorn');chk(o,o.flip===0&&o.hRatio<1.03,'地圖 flip/scale');chk(o,o.nMax<=1,'地圖兩隻')}
 // 4. 寵物小屋
 await E(`(S.look.pet='fox',going=false,go('pethouse'),1)`);await w(1200);await clr();await unlite();
 {const n=await page.evaluate(()=>document.querySelectorAll('svg.p8r').length);log('小屋 p8r',n);
  await page.locator('.pbig').first().click({timeout:3000}).catch(()=>log('pbig click fail'));const o=await watch('.pbig svg.p8r',14,130,'小屋點寵物 fox');chk(o,o.flip===0,'小屋翻面');
  await page.screenshot({path:D+tag+'_pethouse.jpg',type:'jpeg',quality:70})}
 // 5. 首頁點寵物（多點幾次看不同反應）
 await E(`(S.look.pet='kitty',going=false,go('title'),1)`);await w(1500);await clr();await unlite();
 for(let t=0;t<4;t++){await page.evaluate(()=>{const p=document.querySelector('.title .petw,.title .pk6w');p&&p.click()});const o=await watch('.title .petw svg,.title .pk6w svg',10,130,'首頁點寵物 #'+t);chk(o,o.flip===0&&o.hRatio<1.03,'首頁 flip/scale '+o.scale);await w(600)}
 log('TTS',await page.evaluate(()=>window.__tts));
 log('問題',bad.length?bad.join(' ; '):'無');
 log('errs',JSON.stringify(errs.filter(e=>!/promo|ERR_TUNNEL/.test(e)).slice(0,8)));await b.close()})();
