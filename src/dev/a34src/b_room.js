// 房間：新的一格「好朋友角落」pal33（第 72 章好朋友照片牆、第 74 章謝謝卡小信箱，兩個都有可以一起放）。圖：B33 的 ART33.roomPlace／roomThumb／ROOMPOS 有就用，沒有用這裡的。
const SLOTS13=[['pal33','好朋友角落',SZ.c0+1]];
if(!ROOMITEMS.pal33)ROOMITEMS.pal33=[['none','空空的角落',0]];
ROOM13.forEach(([s,v,nm,c])=>{RMPRIZE.push([s,v,nm,c]);if(ROOMITEMS[s])ROOMITEMS[s].push([v,nm,999])});
const BOTH='pal33both',BOTHN='好朋友照片牆和謝謝卡小信箱';
RMPRIZE.push(['pal33',BOTH,BOTHN,SZ.c0+3]);ROOMITEMS.pal33.push([BOTH,BOTHN,999]);
const RPOS={photo33:[@@POS@@],mail33:[@@POSM@@]};   // 退路位置 [x,y,寬,高]：照片牆、信箱都掛在牆上，地上給寵物走
// 照片牆：這一季認識的朋友，完成一章多一張（全身照）
const PHOTOW=[['donkey71',71],['rhino72',72],['cheetah73',73],['parrot74',74],['goat75',75]];
const FRC=['#FFD24D','#7FB8F5','#8FD88A','#C8A8F5','#FF9AAE'];
const PH_ROOM={
 photo33:()=>{const g=gid();const cell=(i,x,y)=>{const [k,c]=PHOTOW[i];const on=(S.chDone|0)>=c;return `<g transform="translate(${x} ${y}) rotate(${[-3,2,-2,3,-2][i]} 21 24)"><rect width="42" height="48" rx="4" fill="${on?'#FFFFFF':'#FBF4E4'}"/><rect x="3" y="3" width="36" height="36" rx="3" fill="${on?FRC[i]:'#EFE4CC'}" opacity="${on?.55:.7}"/>${on?`<svg x="3" y="3" width="36" height="36" viewBox="0 0 100 100">${friendIn(k,{pose:'wave',ear:'up'})}</svg>`:'<path d="M21 14 l2.6 5.4 6 .8 -4.4 4.2 1.1 6 -5.3 -2.9 -5.3 2.9 1.1 -6 -4.4 -4.2 6 -.8Z" fill="#DCCDA8"/>'}<circle cx="21" cy="1" r="3" fill="${FRC[(i+2)%5]}"/></g>`};
  return `<svg viewBox="0 0 160 112" class="s13ph" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2D2A0"/><stop offset="1" stop-color="#DCAE70"/></linearGradient></defs><rect x="1" y="1" width="158" height="110" rx="10" fill="#C08A50"/><rect x="6" y="6" width="148" height="100" rx="6" fill="url(#${g})"/>${cell(0,10,9)}${cell(1,59,8)}${cell(2,108,9)}${cell(3,34,58)}${cell(4,84,58)}<path d="M18 88 C12 84 11 79 14 77 C17 75 20 77 20 80 C20 77 24 75 26 78 C28 82 24 86 18 88Z" fill="#FF7A92"/><path d="M142 88 C136 84 135 79 138 77 C141 75 144 77 144 80 C144 77 148 75 150 78 C152 82 148 86 142 88Z" fill="#FF7A92"/></svg>`},
 mail33:()=>{const g=gid();return `<svg viewBox="0 0 100 100" class="s13ml1" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9FB4"/><stop offset="1" stop-color="#E8607E"/></linearGradient></defs><rect x="22" y="78" width="56" height="10" rx="4" fill="#C08A50"/><path d="M28 88 V96 M72 88 V96" stroke="#A87440" stroke-width="5" stroke-linecap="round"/><path d="M12 80 V40 Q12 16 36 16 H64 Q88 16 88 40 V80Z" fill="url(#${g})"/><path d="M20 76 V42 Q20 25 36 25 Q52 25 52 42 V76Z" fill="#FFF1F4"/><rect x="27" y="42" width="18" height="5" rx="2.5" fill="#C8506C"/><path d="M36 70 C27 64 26 57 30 54 C34 53 36 56 36 58 C36 56 39 53 42 54 C46 57 45 64 36 70Z" fill="#FF6F8E"/><rect x="74" y="18" width="5" height="26" rx="2.5" fill="#8A5A30"/><path d="M79 18 H96 L91 25 L96 32 H79Z" fill="#FFD24D"/><path d="M60 28 Q72 28 76 40" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/></svg>`}};
const phRoom=id=>{const f=PH_ROOM[id];return typeof f==='function'?f():''};
const roomArt=id=>{try{const A=ART();if(A&&typeof A.roomPlace==='function'){const r=A.roomPlace(id);if(r)return r}}catch(e){console.log('room71',e)}
 const p=((ART()||{}).ROOMPOS||{})[id]||RPOS[id];return phRoom(id).replace('<svg ',`<svg data-s13="${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]||p[2]}" `)};
const tabOn=s=>{try{return S.screen==='room'&&!!document.querySelector(`.tab[data-s="${s}"][aria-selected="true"]`)}catch(e){return false}};
const slotVal=s=>{try{if(tabOn(s)){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}return roomGet(s)};
{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{const v=slotVal('pal33');
  if(v===BOTH)R.bg=(R.bg||'')+roomArt('photo33')+roomArt('mail33');else if(v==='photo33'||v==='mail33')R.bg=(R.bg||'')+roomArt(v)}catch(e){console.log('room13',e)}return R}}
const XS='xmlns="http://www.w3.org/2000/svg"';
const thumbOne=id=>{try{const A=ART();if(A&&typeof A.roomThumb==='function'){const t=A.roomThumb(id);if(t)return t}}catch(e){}return phRoom(id).replace('<svg ',`<svg ${XS} `)};
const EMPTY=`<svg ${XS} viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" rx="14" fill="#E8F4FF"/><path d="M0 74 H100" stroke="#C8D8E8" stroke-width="3"/><rect x="22" y="20" width="56" height="40" rx="4" fill="none" stroke="#B8CCE0" stroke-width="3" stroke-dasharray="4 6"/></svg>`;
function thumb(v){if(v===BOTH){const a=thumbOne('photo33'),b=thumbOne('mail33');return `<svg ${XS} viewBox="0 0 200 100">${nest(a,4,6,116,88)}${nest(b,124,0,74,98)}</svg>`}
 if(v==='photo33'||v==='mail33')return thumbOne(v);return EMPTY}
const fillT=(host,v,wide)=>{if(!host)return;host.innerHTML=`<span class="s13rt${wide?' s13w':''}">${thumb(v)}</span>`};
// 信箱：點一下，掉出一張謝謝卡，念一句謝謝的話（照順序，不連續重複）
let thK=-1;const THX=X.THANKS33||[];const TCARD=i=>{const c=['#FFE1EA','#E3F0FF','#E5F6E2','#FFF2CC','#EFE6FF','#FFE7D6'][i%6];const ic=['💗','🌼','⭐','🌈','🎈','🍀'][i%6];return `<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="3" y="3" width="114" height="84" rx="12" fill="#fff"/><rect x="8" y="8" width="104" height="74" rx="9" fill="${c}"/>${hasIA(ic)?nest(ICONART[ic],35,14,50,50):''}<path d="M34 73 H86" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/></svg>`};
const popCard=(x,y)=>{thK=(thK+1)%Math.max(1,THX.length);document.querySelectorAll('.s13tc').forEach(e=>e.remove());const d=document.createElement('div');d.className='s13tc';d.innerHTML=TCARD(thK)+`<b>${esc(THX[thK]||'')}</b>`;const w=Math.min(230,innerWidth*.5);d.style.width=w+'px';d.style.left=Math.max(8,Math.min(innerWidth-w-8,x-w/2))+'px';d.style.top=Math.max(8,Math.min(innerHeight-w*.95-8,y-w*.9))+'px';document.body.appendChild(d);d.onclick=()=>d.remove();setTimeout(()=>{if(d.isConnected)d.remove()},4200);try{sfx('gem')}catch(e){}say([THX[thK]||''])};
// 房間的牆壁上面有一層透明的「點牆壁」，信箱要自己放一顆透明按鈕在上面（最小 44px；位置用信箱畫出來的位置算）
const mailBtn=()=>{try{const old=document.querySelector('.s13mlb');const e=S.screen==='room'?document.querySelector('[data-s13="mail33"]'):null;const wl=document.querySelector('.rfxwall');const host=wl&&wl.parentElement;if(!e||!host){if(old)old.remove();return}
 const F=host.getBoundingClientRect(),r=e.getBoundingClientRect();if(!F.width||!r.width)return;const w=Math.max(48,r.width),h=Math.max(48,r.height);const b=old&&old.parentElement===host?old:document.createElement('button');if(b!==old){if(old)old.remove();b.className='rmhit s13mlb';b.setAttribute('aria-label','謝謝卡小信箱');b.onclick=ev=>{ev.stopPropagation();const q=b.getBoundingClientRect();popCard(q.left+q.width/2,q.top+q.height*.2)};host.appendChild(b)}
 b.style.cssText=`left:${((r.left+r.width/2-w/2-F.left)/F.width*100).toFixed(2)}%;top:${((r.top+r.height/2-h/2-F.top)/F.height*100).toFixed(2)}%;width:${(w/F.width*100).toFixed(2)}%;height:${(h/F.height*100).toFixed(2)}%;z-index:1`}catch(e){console.log('mail33',e)}};
document.addEventListener('click',()=>{if(S.screen==='room')setTimeout(mailBtn,90)},true);addEventListener('resize',()=>{if(S.screen==='room')setTimeout(mailBtn,200)});
{const _sh=show;show=function(){try{document.querySelectorAll('.s13tc').forEach(e=>e.remove())}catch(e){}return _sh.apply(this,arguments)}}
{const _rm=SCREENS.room;SCREENS.room=function(sel){
  try{SLOTS13.forEach(([s,n,c])=>{const want=s13Open(c-1)&&S.chDone>=c;const k=ROOMSLOTS.findIndex(x=>x[0]===s);if(want&&k<0)ROOMSLOTS.push([s,n]);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel===s)sel='bed'})}catch(e){}
  const r=_rm.call(this,sel);[60,500].forEach(t=>setTimeout(mailBtn,t));
  try{SLOTS13.forEach(([s])=>{const tab=document.querySelector(`.tab[data-s="${s}"]`);if(tab){const ti=tab.querySelector('.p88ti');if(ti)fillT(ti,roomGet(s),roomGet(s)===BOTH)}});
   if(sel==='pal33')document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const v=b.dataset.v;const th=b.querySelector('.p88th');if(th)fillT(th,v,v===BOTH);else if(!b.querySelector('.s13rt'))b.insertAdjacentHTML('afterbegin',`<span class="s13rt s13sm">${thumb(v)}</span>`)})}catch(e){console.log('room13thumb',e)}
  return r}}
