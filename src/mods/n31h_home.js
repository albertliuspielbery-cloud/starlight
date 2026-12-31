/* ================= 3.1 我的家：客廳、書房、鏡頭拉遠、二樓窗戶、後院遊戲區（n31h_home.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 客廳 SCREENS.living31（免費；我的家手作小工坊右邊多一扇門，patches/9zzd_b31.py 加的）：
 *   畫廊牆 3 個畫框（各 1 顆大寶石，掛她最近的 3 張畫）、獎狀牆（免費：每完成 10 章一張獎狀、第 60 章獎盃、第 65 章星光小藝術家）、手作展示 6 格、玩具角 3 格、
 *   花瓶和水果盤、家具 4 樣（沙發、玩具箱、小帳篷、小鋼琴，各 2 顆大寶石）。沒換到的是淡淡的剪影＋大寶石顆數，點了走 BIG31.buy。
 * 書房 SCREENS.study31：客廳右邊的門，12 顆大寶石換；書桌、書架、小黑板、地球儀（會轉）。
 * 我的家（home29）：鏡頭拉遠（patch 改 k，主角和寵物跟著鏡頭一起畫小一點、不做縮放動畫）、直放手機上方加二樓窗戶、後院農場右邊加遊戲區空地。
 * 存檔：V2.liv31={own:{id:1}}（每個小朋友一份；舊存檔沒有就是都還沒換）。台詞 lines/H31_home.tsv；沒錄音只出字幕。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
const L=()=>window.LIV31,A=()=>window.ART31;
const sv2=()=>{try{save2()}catch(e){}};
const RM=()=>{try{return !!S.lite||document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const st=()=>{let o=V2.liv31;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.liv31={};if(!o.own||typeof o.own!=='object')o.own={};return o};
const own=id=>!!st().own[id];
const T={liv:'客廳！',hi:'這是客廳！可以掛你的畫、放你的手作和玩具。',art:'這是你畫的畫！',noart:'去塗色本畫一張畫，就會掛在這裡喔！',cert:'這些是你拿到的獎狀！好棒！',
 craft:'這是你做的手作！',nocraft:'去手作小工坊做一個手作，就會放在這裡喔！',toy:'玩具角！',fruit:'水果盤，香香甜甜！',vase:'花瓶裡的小花，好漂亮！',
 sofa:'軟綿綿的沙發！',tent:'小帳篷，躲貓貓！',piano:'叮咚叮咚，小鋼琴！',box:'玩具箱打開囉！',study:'歡迎來到書房！',globe:'地球儀轉呀轉！',books:'書架上好多書！',board:'小黑板，可以畫畫寫字！',desk:'這是書房的小書桌！'};
const sayT=k=>{try{hush()}catch(e){}try{say([T[k]||k])}catch(e){}};
const CN=['零','一','兩','三','四','五','六','七','八','九','十','十一','十二'];
// 大寶石兌換（登記方式照 A31 的 BIG31.SHOP）
const SHOP31=[['sofa31','沙發',2,'sofa'],['toybox31','玩具箱',2,'toybox'],['tent31','小帳篷',2,'tent'],['piano31','小鋼琴',2,'piano'],
 ['frame31_1','畫框',1,'frame'],['frame31_2','畫框',1,'frame'],['frame31_3','畫框',1,'frame'],['study31','書房',12,'studyDoor']];
const F=(k,i)=>{try{return L().F[k](i||0)}catch(e){return ''}};
const VB={frame:'0 0 100 80',studyDoor:'0 0 100 200'};
const silB=(art,i)=>{try{const v=(VB[art]||'0 0 100 100').split(' ');return L().sil(F(art,i),'',+v[2],+v[3])}catch(e){return ''}};
const box=(s,vb,par)=>`<svg viewBox="${vb||'0 0 100 100'}"${par?` preserveAspectRatio="${par}"`:''} aria-hidden="true">${s}</svg>`;
function regShop(){try{const B=window.BIG31;if(!B||!B.SHOP)return false;SHOP31.forEach(([id,nm,cost,art],i)=>{if(B.SHOP[id])return;
 B.SHOP[id]={id,cost,name:nm,kind:'living31',grp:'home',has:id==='study31'?'書房已經打開囉！':`${nm}已經在客廳了！`,need:`收集${CN[cost]}顆大寶石，就可以換${nm}喔！`,ask:`要用${CN[cost]}顆大寶石換${nm}嗎？`,yay:id==='study31'?'書房打開了！':`${nm}搬進客廳了！`,
  art:()=>box(F(art,i),VB[art]),sil:()=>box(silB(art,i),VB[art]),owned:()=>own(id),give:()=>{st().own[id]=1;sv2()}}});return true}catch(e){console.log('liv31 shop',e);return false}}
if(!regShop())setTimeout(regShop,0);
const gemB=cost=>{let g='';try{g=window.BIG31&&BIG31.art?BIG31.art(18):''}catch(e){}return `<span class="l31g">${g}<b>×${cost}</b></span>`};
const buy=(id,re)=>{try{if(!window.BIG31){sayT('noart');return}BIG31.buy(id,{host:document.getElementById('screen')||undefined,onDone:()=>{try{if(own(id)&&typeof re==='function')re()}catch(e){}}})}catch(e){console.log('liv31 buy',e)}};
const pct=(x,y,w,h)=>`left:${(x/8).toFixed(2)}%;top:${(y/4.5).toFixed(2)}%;width:${(w/8).toFixed(2)}%;height:${(h/4.5).toFixed(2)}%`;
const bump=el=>{if(RM()||!el)return;el.classList.remove('l31b');void el.offsetWidth;el.classList.add('l31b')};
function note(i){try{const C=window.__ac31||(window.__ac31=new (window.AudioContext||window.webkitAudioContext)());[523,659,784].forEach((f,k)=>{const t=C.currentTime+k*.16,o=C.createOscillator(),g=C.createGain();o.type='triangle';o.frequency.value=f*(i?1.12:1);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.2,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.connect(g);g.connect(C.destination);o.start(t);o.stop(t+.55)})}catch(e){}}
// 獎狀：每完成 10 章一張；第 60 章獎盃（H30）；第 65 章星光小藝術家
// 獎狀牆：每 10 章一張（第 10～60 章）、第 60 章獎盃、第 65 章「星光小藝術家」徽章；最多 8 個，兩排放得下（不再擠掉第 10 章）
function certs(){const a=[];let d=0;try{d=S.chDone|0}catch(e){}for(let c=10;c<=Math.min(d,60);c+=10)a.push(['cert',c/10]);try{if(window.H30&&H30.trophies().length)a.push(['trophy',0])}catch(e){}if(d>=65)a.push(['star65',0]);if(d>=70)a.push(['s12',0]);return a}
const certArt=(k,v)=>{if(k!=='s12')return F(k,v);try{const t=window.ART32&&ART32.item?ART32.item('notebook32'):'';if(t)return t.replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'')}catch(e){}return F('cert',7)};
function toys(){const r=[];try{const tl=ROOMITEMS.toy||[];for(const t of tl){if(t[0]==='none')continue;if(rOwn('toy',t[0]))r.push(t[0]);}}catch(e){}return r.slice(-3)}
function toyArt(v){try{const had=Object.prototype.hasOwnProperty.call(S.room,'toy'),old=S.room.toy;S.room.toy=v;let s='';try{s=String(roomSVG().toy||'')}finally{if(had)S.room.toy=old;else delete S.room.toy}return /^\s*<svg/i.test(s)?s:''}catch(e){return ''}}
function crafts(){try{const H=window.__H23;if(!H||!H.works)return [];return H.works().slice(-6).map(w=>H.workSVG(w))}catch(e){return []}}
function stage(bgKey,items,cls){return `<div class="l31wrap ${cls||''}"><div class="l31st"><div class="l31bg">${A()?A().scene(bgKey,800,450):''}</div>${items}</div></div>`}
function layout(root){const wr=root.querySelector('.l31wrap'),stg=root.querySelector('.l31st');if(!wr||!stg)return;const W=wr.clientWidth,H=wr.clientHeight;if(!W||!H)return;
 let w,h;const port=W/H<1.4;if(!port){w=Math.min(W,H*16/9);h=w*9/16}else{h=Math.min(H,W*1.2);w=h*16/9}stg.style.width=w+'px';stg.style.height=h+'px';wr.classList.toggle('l31scroll',w>W+2);
 wr.classList.toggle('l31port',port&&h<H-4);wr.style.setProperty('--fy',((H-h)/2+h*.66)+'px');
 if(w>W+2&&!wr.__sc){wr.__sc=1;wr.scrollLeft=(w-W)/2}}
let tok=0;
SCREENS.living31=function(){const my=++tok;const live=()=>my===tok&&S.screen==='living31';regShop();
 const fr=[[24,50,90,72],[126,40,90,72],[228,50,90,72]];let it='';
 fr.forEach(([x,y,w,h],i)=>{const id='frame31_'+(i+1);it+=`<button type="button" class="l31it l31fr${own(id)?' on':''}" data-a="frame" data-i="${i}" data-id="${id}" style="${pct(x,y,w,h)}" aria-label="畫框">${own(id)?`<span class="l31frb">${box(F('frame',i),VB.frame)}</span><span class="l31pic"></span>`:box(silB('frame',i),VB.frame)+gemB(1)}</button>`});
 const C=certs();it+=`<button type="button" class="l31it l31cert${C.length>8?' c5':''}" data-a="cert" style="${pct(496,46,212,106)}" aria-label="獎狀牆">${C.length?C.map(([k,v])=>`<span>${box(certArt(k,v))}</span>`).join(''):`<span class="l31empty">${box(F('cert',0))}</span>`}</button>`;
 const cw=crafts();it+=`<button type="button" class="l31it l31cr" data-a="craft" style="${pct(505,158,190,92)}" aria-label="手作展示">${box(F('shelf6'),'0 0 100 98','none')}<span class="l31cg">${Array.from({length:6},(_,i)=>`<i>${cw[i]||''}</i>`).join('')}</span></button>`;
 const FUR=[['tent31','tent',14,226,132,144],['sofa31','sofa',150,246,204,136],['toybox31','toybox',446,298,92,78],['piano31','piano',566,236,150,122]];
 FUR.forEach(([id,k,x,y,w,h])=>{it+=`<button type="button" class="l31it l31fu${own(id)?' on':''}" data-a="${k}" data-id="${id}" style="${pct(x,y,w,h)}" aria-label="${(SHOP31.find(s=>s[0]===id)||[])[1]||''}">${own(id)?box(F(k)):box(silB(k))+gemB(2)}</button>`});
 it+=`<div class="l31it l31tb" style="${pct(358,276,74,46)}"><svg viewBox="0 0 100 60" aria-hidden="true">${F('table')||`<rect x="4" y="6" width="92" height="10" rx="4" fill="#C8925A"/><rect x="12" y="16" width="8" height="44" fill="#A87444"/><rect x="80" y="16" width="8" height="44" fill="#A87444"/>`}</svg></div>`;
 it+=`<button type="button" class="l31it" data-a="vase" style="${pct(352,234,48,48)}" aria-label="花瓶">${box(F('vase'))}</button><button type="button" class="l31it" data-a="fruit" style="${pct(394,240,44,44)}" aria-label="水果盤">${box(F('fruit'))}</button>`;
 const ty=toys();[[250,372,62,62],[322,384,62,62],[394,372,62,62]].forEach(([x,y,w,h],i)=>{const v=ty[i];it+=`<button type="button" class="l31it l31toy" data-a="toy" style="${pct(x,y,w,h)}" aria-label="玩具角">${v?toyArt(v):`<span class="l31dash"></span>`}</button>`});
 it+=`<button type="button" class="l31it l31door${own('study31')?' on':''}" data-a="study" data-id="study31" style="${pct(718,96,80,196)}" aria-label="書房">${box(F('studyDoor'),VB.studyDoor)}${own('study31')?'':gemB(12)}</button>`;
 screen.innerHTML=`<div class="liv31"><div class="phead"><button class="btn2 small p88back" id="l31back" type="button">回我的家</button><h2 class="gtitle">客廳</h2><span class="phsp"></span></div>${stage('living31',it)}</div>`;
 const root=screen.querySelector('.liv31');layout(root);
 // 畫廊：她最近的 3 張畫
 (async()=>{try{if(typeof ADB==='undefined')return;const list=await ADB.all();if(!live())return;const pics=list.slice(0,3);
  root.querySelectorAll('.l31fr.on').forEach(b=>{const i=+b.dataset.i;const r=pics[i];const sp=b.querySelector('.l31pic');if(sp&&r){try{sp.innerHTML=`<img alt="" src="${urlOf(r)}">`}catch(e){}}else if(sp)sp.innerHTML=`<span class="l31pe">${box(P31STAR)}</span>`})}catch(e){console.log('liv31 art',e)}})();
 const re=()=>{if(live())SCREENS.living31()};
 root.querySelectorAll('.l31it[data-a]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.a,id=b.dataset.id;try{sfx('pop')}catch(e){}
  if(id&&!own(id)){buy(id,re);return}bump(b);
  if(a==='frame'){sayT(b.querySelector('img')?'art':'noart')}else if(a==='cert')sayT('cert');else if(a==='craft')sayT(cw.length?'craft':'nocraft');else if(a==='toy')sayT('toy');
  else if(a==='piano'){note(0);sayT('piano')}else if(a==='study'){go('study31')}else sayT(a==='toybox'?'box':a)}));
 root.querySelector('#l31back').onclick=()=>{tok++;try{hush()}catch(e){}go('park')};
 const ro=()=>{if(!live()){removeEventListener('resize',ro);return}layout(root)};addEventListener('resize',ro);
 V2.liv31n=(V2.liv31n||0)+1;sv2();if(V2.liv31n<=2)setTimeout(()=>{if(live())sayT('hi')},400)};
const P31STAR=`<circle cx="50" cy="50" r="30" fill="#FFF6E0"/><path d="M50 26 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2Z" fill="#FFE08A"/>`;
SCREENS.study31=function(){const my=++tok;const live=()=>my===tok&&S.screen==='study31';
 if(!own('study31')){go('living31');return}
 const it=[['board',60,60,240,150],['books',530,112,170,182],['desk',230,250,250,150],['globe',520,262,110,110]].map(([k,x,y,w,h])=>`<button type="button" class="l31it" data-a="${k}" style="${pct(x,y,w,h)}" aria-label="${k}">${box(F(k==='books'?'bookcase':k))}</button>`).join('');
 screen.innerHTML=`<div class="liv31 stu31"><div class="phead"><button class="btn2 small p88back" id="l31back" type="button">回客廳</button><h2 class="gtitle">書房</h2><span class="phsp"></span></div>${stage('study31',it)}</div>`;
 const root=screen.querySelector('.liv31');layout(root);
 root.querySelectorAll('.l31it[data-a]').forEach(b=>b.addEventListener('click',()=>{try{sfx('pop')}catch(e){}bump(b);const a=b.dataset.a;if(a==='globe'){b.classList.add('l31spin');setTimeout(()=>b.classList.remove('l31spin'),1600)}sayT(a)}));
 root.querySelector('#l31back').onclick=()=>{tok++;try{hush()}catch(e){}go('living31')};
 const ro=()=>{if(!live()){removeEventListener('resize',ro);return}layout(root)};addEventListener('resize',ro);
 V2.stu31n=(V2.stu31n||0)+1;sv2();if(V2.stu31n<=2)setTimeout(()=>{if(live())sayT('study')},400)};
// 書房回客廳、客廳回我的家：客廳是從我的家走進去的（patch 把 living31 加進 PLACES）
/* ---------- 我的家（home29）：直放二樓窗戶、後院遊戲區空地 ---------- */
const UP=()=>{let s='<g class="h31up" aria-hidden="true">';
 [66,570,1430].forEach((x,i)=>{s+=`<g transform="translate(${x} -170)"><rect x="-58" y="-66" width="116" height="104" rx="14" fill="#E8B07A"/><rect x="-50" y="-58" width="100" height="88" rx="10" fill="#FFF2C0"/><rect x="-50" y="-58" width="100" height="88" rx="10" fill="#FFE08A" opacity=".55" class="h31lit" style="animation-delay:-${i}s"/>`+
  `<path d="M-50 -58 Q-30 -10 -46 30 H-50Z M50 -58 Q30 -10 46 30 H50Z" fill="${['#FF9AB8','#B8E4FF','#C8F0B0'][i]}"/><rect x="-2" y="-58" width="4" height="88" fill="#E8B07A"/>`+
  (i===1?`<g opacity=".5"><ellipse cx="18" cy="18" rx="14" ry="10" fill="#8A6A9A"/><circle cx="20" cy="2" r="9" fill="#8A6A9A"/><path d="M13 -4 l2 -8 l5 5z M27 -4 l-2 -8 l-5 5z" fill="#8A6A9A"/></g>`:i===2?`<g opacity=".5"><circle cx="-14" cy="-6" r="12" fill="#8A6A9A"/><path d="M-32 30 Q-32 8 -14 8 Q4 8 4 30Z" fill="#8A6A9A"/></g>`:'')+`<rect x="-60" y="30" width="120" height="8" rx="4" fill="#C8925A"/></g>`});
 return s+'</g>'};
const YARD=()=>`<g class="h31yd" aria-hidden="true" transform="translate(2722 520)"><ellipse cx="0" cy="22" rx="124" ry="24" fill="#F6E2A8"/><ellipse cx="0" cy="18" rx="112" ry="18" fill="#FFF0C0"/>`+
 [-100,-60,-20,20,60,100].map((x,i)=>`<rect x="${x-3}" y="${-34+((i%2)*4)}" width="6" height="40" rx="3" fill="#FFFFFF"/>`).join('')+`<rect x="-106" y="-24" width="212" height="6" rx="3" fill="#FFFFFF"/>`+
 `<circle cx="-60" cy="14" r="14" fill="#FF8A80"/><path d="M-74 14 Q-60 22 -46 14" stroke="#fff" stroke-width="3" fill="none"/><ellipse cx="30" cy="22" rx="28" ry="7" fill="none" stroke="#7EC6F0" stroke-width="5"/><ellipse cx="70" cy="16" rx="22" ry="6" fill="none" stroke="#B8A4F4" stroke-width="5"/>`+
 `<g transform="translate(0 -70)"><rect x="-4" y="0" width="8" height="70" fill="#C8925A"/><rect x="-46" y="-34" width="92" height="40" rx="10" fill="#FFF6E0" stroke="#FFCB4D" stroke-width="4"/><path d="M0 -26 l6 12 13 2 -10 9 3 13 -12 -7 -12 7 3 -13 -10 -9 13 -2Z" fill="#FFCB4D"/></g></g>`;
if(SCREENS.home29){const _h=SCREENS.home29;SCREENS.home29=function(){const r=_h.apply(this,arguments);try{const bg=document.querySelector('.h29 .h29w>svg.h29bg');if(bg&&!bg.querySelector('.h31yd')){bg.insertAdjacentHTML('beforeend',UP()+YARD())}}catch(e){console.log('h31 home29',e)}return r}}
/* ---------- CSS ---------- */
const css=document.createElement('style');css.id='h31css';css.textContent=`
.liv31{display:flex;flex-direction:column;height:100%;min-height:0}
.l31wrap{flex:1;min-height:0;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}
.l31wrap.l31scroll{overflow-x:auto;overflow-y:hidden;justify-content:flex-start;-webkit-overflow-scrolling:touch}
.l31st{position:relative;flex:0 0 auto;border-radius:18px;overflow:hidden}
.l31wrap.l31port{border-radius:18px;background:linear-gradient(#FFF3E6 0,#FFEEDD var(--fy),#EFCB98 var(--fy),#E2B47C 100%)}.l31port .l31st{border-radius:0}
.stu31 .l31wrap.l31port{background:linear-gradient(#F2F6FF 0,#E4ECFA var(--fy),#E8C496 var(--fy),#D0A06C 100%)}
.l31bg,.l31bg svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.l31it{position:absolute;border:0;background:none;padding:0;margin:0;cursor:pointer;min-width:44px;min-height:44px}
.l31it>svg{width:100%;height:100%;display:block;overflow:visible}
.l31fr{display:block}.l31fr .l31frb,.l31fr .l31frb svg{position:absolute;inset:0;width:100%;height:100%}
.l31fr .l31pic{position:absolute;left:12%;top:15%;width:76%;height:70%;display:flex;align-items:center;justify-content:center;overflow:hidden;border-radius:4px}
.l31fr .l31pic img{width:100%;height:100%;object-fit:cover}.l31pe,.l31pe svg{width:100%;height:100%}
.l31g{position:absolute;right:-6px;bottom:-8px;display:flex;align-items:center;gap:1px;background:#2E1B5E;border:2px solid #F7C948;border-radius:12px;padding:0 6px;color:#FFE9A8;font-size:16px;line-height:22px;white-space:nowrap}.l31g svg{width:16px;height:16px}
.l31cert{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:1fr 1fr;gap:4%}.l31cert.c5{grid-template-columns:repeat(5,1fr)}.l31cert span,.l31cert span svg{width:100%;height:100%;display:block}
.l31cr .l31cg{position:absolute;left:6%;top:7%;width:88%;height:86%;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:6% 6%}.l31cr .l31cg i{display:block;min-height:0}.l31cr .l31cg i svg{width:100%;height:100%}
.l31cr>svg{position:absolute;inset:0}.l31tb{pointer-events:none}.l31tb svg{width:100%;height:100%}
.l31toy svg{width:100%;height:100%}.l31dash{display:block;width:80%;height:80%;margin:10%;border:3px dashed rgba(184,164,244,.7);border-radius:16px}
.l31door{z-index:1}
.l31b{animation:l31b .5s ease-out}@keyframes l31b{0%,100%{translate:0 0}40%{translate:0 -8%}}
.l31spin svg .a31xspin{animation-duration:1s!important}
.h31lit{animation:h31lit 6s ease-in-out infinite}@keyframes h31lit{0%,100%{opacity:.35}50%{opacity:.75}}
.h29:not(.tall) .h31up{display:none}
@media (prefers-reduced-motion:reduce){.l31b,.h31lit{animation:none}}body.lite .l31b,body.lite .h31lit{animation:none}`;document.head.appendChild(css);
window.LIV31S={own,certs,toys,SHOP:SHOP31,reg:regShop};
}catch(e){console.log('n31h_home',e)}}).toString()+')()')})();
