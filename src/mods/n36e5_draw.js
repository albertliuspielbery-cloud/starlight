/* ================= 3.4（7.4.1）我的家：把不會動的先畫成一張圖（n36e5_draw.js）—— 2026-12-30 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 新的圖細節多（七千多個小元件），全部放在網頁裡走路會卡。屋裡、寵物小屋、農場各畫成一張圖（canvas），網頁裡只留會動的：小豬、金幣、雲朵電梯、時鐘、要打開的那扇門。
 * 同樣的大小和時段會留著重複用。圖畫不出來就直接放在網頁裡（慢一點，但是看得到）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__h36t,H=window.HOUSE36;if(!X||!H||!H.tall)return;const {ink,G,GW,R,C,E,P,L,T,n,clock,ph,BOY}=X;const HO=1560,FY=520,WX=1690;
/* ---------- 時段的顏色（照 n36b2_tod.js；屋裡 in、屋外 out） ---------- */
const SK={night:['#11143F','#3A3A90'],dusk:['#6A6AC0','#FFB79A'],dawn:['#9CC0F2','#FFDCCB']},ST=/^#8FD(8FF|4FB)$/,SB=/^#(DDF4FF|E4F6FF|E8F8FF)$/;
const paint=(s,k,p)=>{if(p==='day'||!window.TOD36||!TOD36.tone)return s;const m={};return s.replace(/#[0-9A-Fa-f]{6}\b/g,c=>{const V=c.toUpperCase();return m[V]||(m[V]=ST.test(V)?SK[p][0]:SB.test(V)?SK[p][1]:TOD36.tone(V,p,k))})};
const uid=s=>s;
const glow=(x,y,r,p)=>p==='night'||p==='dusk'?C(x,y,r,GW('#FFE6A0',p==='night'?.5:.28)):'';
/* 門、櫃子、桌子放在屋裡那一張上面 */
const inPL=()=>__H29ART.PL.filter(p=>/^(door|cab|pig)$/.test(p.kind));
const pics=(pos,p)=>inPL().map(q=>{const o=pos(q);return `<g transform="translate(${n(o.x)} ${n(o.y)}) scale(${o.s})">${paint(H.art(q),'in',p)}</g>`}).join('');
const still={
 tall:(g,p)=>{const s=H.tall('',g);const parts=s.split(/(?=<g data-o="1">)/).map(q=>{if(!q.startsWith('<g data-o="1">'))return paint(q,'in',p);let d=0,i=0;const re=/<g\b|<\/g>/g;let m;while((m=re.exec(q))){d+=m[0]==='</g>'?-1:1;if(!d){i=re.lastIndex;break}}return paint(q.slice(0,i),'out',p)+paint(q.slice(i),'in',p)});
  let o=parts.join('');if(p==='night')o=o.replace(/<circle [^>]*data-o="1"\/>/,'');
  const r=X.rng(31);const sky=p==='night'?Array.from({length:26},()=>C(g.x0+r()*g.VW,-g.EX+r()*110,1.2+r()*1.6,'#FFF6D8',X.O(.9))).join(''):'';
  // 星星要在屋頂後面：放在第一個屋外群組的前面
  o=o.replace('<g data-o="1">',sky+'<g data-o="1">');
  return o+(p==='night'||p==='dusk'?ink(()=>C(g.attic[0],g.attic[1],g.attic[2]*2.4,GW('#FFE58E',p==='night'?.85:.5))):'')+pics(q=>__b33hp(q),p)+ink(()=>(g.lamps||[]).map(q=>glow(q[0],q[1],100,p)).join(''))},
 wide:(EX,p)=>paint(H.hall('',HO,FY,EX),'in',p)+paint(R(HO-14,-600,34,FY+680,'#FFF3E2')+R(HO+14,-600,8,FY+680,'#E8C8A8'),'in',p)+(()=>{const s=H.back('',HO-40,FY);const i=s.indexOf('<g clip-path'),j=s.indexOf('</g>',s.indexOf('L8 -206Z',i))+4;return paint(s.slice(0,i),'in',p)+paint(s.slice(i,j),'out',p)+paint(s.slice(j),'in',p)})()+pics(q=>({x:q.x,y:FY,s:1}),p)+ink(()=>[320,800,1300].map(x=>glow(x,86,140,p)).join(''))};
/* 寵物小屋晚上亮著的窗戶 */
const litHut=p=>p==='night'||p==='dusk'?ink(()=>[-90,90].map(x=>C(x,-168,64,GW('#FFD774',p==='night'?.8:.45))+R(x-22,-188,44,34,'#FFE07A',6)+R(x-1.5,-188,3,34,'#FFF6DC')+R(x-22,-169,44,3,'#FFF6DC')).join('')):'';
/* ---------- 畫成圖 ---------- */
const KEEP=new Map(),MAXK=6;const dpr=()=>Math.min(2,window.devicePixelRatio||1);
const ras=(key,vb,w,h,make)=>{if(KEEP.has(key)){const v=KEEP.get(key);KEEP.delete(key);KEEP.set(key,v);return v}
 const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(n).join(' ')}" preserveAspectRatio="none">${make()}</svg>`;const d=dpr();const pr=MENU34.raster(s,Math.round(w*d),Math.round(h*d)).then(c=>{if(!c){KEEP.delete(key);return {svg:s}}return {cv:c}});KEEP.set(key,pr);while(KEEP.size>MAXK)KEEP.delete(KEEP.keys().next().value);return pr};
const put=(w,cls,bx,pr,my,anim)=>{let e=w.querySelector(':scope>.'+cls);if(!e){e=document.createElement('div');e.className='h36c '+cls;e.setAttribute('aria-hidden','true');const pl=w.querySelector(':scope>.h29pl');w.insertBefore(e,cls==='h36room'?pl:pl.nextSibling)}
 Object.assign(e.style,{left:bx[0]+'px',top:bx[1]+'px',width:bx[2]+'px',height:bx[3]+'px'});
 pr.then(r=>{if(!e.isConnected||w.__h36n!==my)return;e.textContent='';if(r.cv){let c=r.cv;if(c.isConnected){const q=document.createElement('canvas');q.width=c.width;q.height=c.height;q.getContext('2d').drawImage(c,0,0);c=q}e.appendChild(c)}else{const t=document.createElement('div');t.innerHTML=r.svg;const v=t.firstElementChild;if(v)e.appendChild(v)}e.classList.add('on')});return e};
let CN=0;
function sync(){const w=document.querySelector('#screen .h29w'),vp=document.querySelector('#screen .h29vp'),root=document.querySelector('#screen .h29');if(!w||!vp||!root||S.screen!=='home29')return;const pl=w.querySelector(':scope>.h29pl');if(!pl)return;
 const k=parseFloat(root.style.getPropertyValue('--k'))||1,HH=vp.clientHeight,EX=-(+((pl.getAttribute('viewBox')||'0 0').split(' ')[1])||0),tall=root.classList.contains('tall'),g=tall&&window.__b33HG?__b33HG():null,p=ph();if(tall&&!g)return;
 const key=[tall?'t':'w',Math.round(vp.clientWidth),HH,Math.round(k*1000),p,BOY()?'b':'g',dpr()].join('|');if(w.__h36k===key&&w.querySelector(':scope>.h36room'))return;w.__h36k=key;const my=w.__h36n=++CN;root.classList.add('h36r');
 // 屋裡（存錢小豬身上會變的東西不在這裡，所以可以留著用）
 const VH=600+EX;put(w,'h36room',tall?[g.x0*k,0,g.VW*k,VH*k]:[0,0,WX*k,VH*k],ras('room|'+key,tall?[g.x0,-EX,g.VW,VH]:[0,-EX,WX,VH],tall?g.VW*k:WX*k,VH*k,()=>tall?still.tall(g,p):still.wide(EX,p)),my);
 // 會動的：雲朵電梯、時鐘
 let lv=w.querySelector(':scope>.h36lv');if(!lv){lv=document.createElementNS('http://www.w3.org/2000/svg','svg');lv.setAttribute('class','h36lv');lv.setAttribute('preserveAspectRatio','xMinYMax meet');lv.setAttribute('aria-hidden','true');w.insertBefore(lv,pl)}lv.setAttribute('viewBox',pl.getAttribute('viewBox'));
 if(tall&&!g.cloud)H.tall('',g);const ck=tall?g.ck:[440,-104,42];lv.innerHTML=(tall?paint(g.cloud||'','in',p):'')+(ck?paint(ink(()=>clock(...ck)),'in',p):'');
 // 小豬、金幣、寵物小屋、農場
 const at=(k0)=>{const q=__H29ART.PL.find(z=>z.k===k0);return tall?__b33hp(q):{x:q.x,y:FY,s:1}};
 const one=(cls,k0,b,make,kd,ex)=>{const o=at(k0),s=o.s;put(w,cls,[(o.x+b[0]*s)*k,(o.y+b[1]*s+EX)*k,b[2]*s*k,b[3]*s*k],kd==='live'?Promise.resolve({svg:`<svg viewBox="${b.join(' ')}" aria-hidden="true">${paint(make(),'in',p)}</svg>`}):ras(cls+'|'+[Math.round(b[2]*s*k),p,dpr()].join('|'),b,b[2]*s*k,b[3]*s*k,()=>paint(make(),kd,p)+(ex?ex(p):'')),my)};
 one('h36pig','piggy5',[-72,-256,148,136],()=>H.pig('pig'),'live');one('h36coin','piggy5',[-16,-278,32,32],()=>H.pig('coin'),'live');
 one('h36hut','pethouse',[-184,-400,368,420],()=>H.art(__H29ART.PL.find(z=>z.k==='pethouse')),'out',litHut);one('h36farm','farm',[-262,-206,528,232],()=>H.art(__H29ART.PL.find(z=>z.k==='farm')),'out')}
const hook=()=>{const w=document.querySelector('#screen .h29w'),pl=w&&w.querySelector(':scope>.h29pl');if(!pl)return;sync();if(!pl.__h36o){pl.__h36o=new MutationObserver(()=>{clearTimeout(pl.__h36t);pl.__h36t=setTimeout(sync,30)});pl.__h36o.observe(pl,{attributes:true,attributeFilter:['viewBox']})}};
if(typeof SCREENS.home29==='function'){const _h=SCREENS.home29;const f=function(){const r=_h.apply(this,arguments);try{hook();setTimeout(sync,120)}catch(e){console.log('n36e5',e)}return r};Object.assign(f,_h);SCREENS.home29=f}
window.HOUSE36.sync=sync;window.HOUSE36.keep=KEEP;
const css=document.createElement('style');css.id='h36cvcss';css.textContent=`
.h36c{position:absolute;pointer-events:none;opacity:0;transition:opacity .22s}.h36c.on{opacity:1}.h36c>canvas,.h36c>svg{display:block;width:100%!important;height:100%!important}
.h29w>svg.h36lv{overflow:visible}
.h29.h36r .h29pl .h29dr:is([data-k="room"],[data-k="bath24"],[data-k="craft23"],[data-k="living31"]):not(.open)>*{display:none}
.h36pig.on{animation:h36pb 2.6s ease-in-out infinite}@keyframes h36pb{50%{transform:translateY(-3.5%)}}.h36coin.on{animation:h36cn 2.6s ease-in-out infinite}@keyframes h36cn{0%,100%{transform:translateY(0);opacity:1}50%{transform:translateY(50%);opacity:.3}}
.h29 .h29hits{z-index:1}body.lite .h36c{animation:none!important;transition:none}@media (prefers-reduced-motion:reduce){.h36c{animation:none!important;transition:none}}
`;document.head.appendChild(css);
}catch(e){console.log('n36e5',e)}}).toString()+')()')})();
