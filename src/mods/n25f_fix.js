/* ================= 2.5 FIX25 畫面與小修（n25f_fix.js）—— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/fix25.txt。配合 patches/9n_fix25.py（排隊／分餅乾／紅綠燈改用 art()、火箭小寫）。
 * 1. 題目畫面暗紗：第 1～11、15 章夜景 50%→30%（.rd40sbg.f25dim）；第 26～55 章白天場景用淡紗（.day，月球、天文台、夜市除外）。
 * 2. 第 21～24 章章節地圖白紗 50%（55＋38）→ 14%。
 * 3. 遊樂園：小小廚師、挖化石的紗 66%→約 35%；存錢小豬借第 31 章客廳、世界大拼圖借第 52 章、英文動一動借第 20 章、手作小工坊借第 45 章兒童畫展區
 *    （做法照 m9zc：遊戲外框的 background-image，不加元素、不擋點擊）。
 * 4. 答案卡圖：🦕 🦄 ❤️ 🖤 🩳 🥽；第 46 章大冒險 🙈 🧸。
 * 5. 收銀台文具店／玩具店背景的貨架牌子不再寫「牛奶餅乾」。
 * 6. 手機章節地圖：關卡名字畫面上至少 14px。
 * 7. 腳踏車小路：字母牌照學過的小寫（a～k，完成第 51～54 章再加 l～s）。
 * 8. 第 48 章大獎：泳池小鴨水晶球 rm25_pool48（G25.give；已過第 48 章的存檔進遊樂園時悄悄補進去）。
 * 沒有新台詞。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
const F25=window.F25={ver:'2026-12-03'};
const uniq=s=>{try{const V=window.__v22vis;return V&&V.uniq?V.uniq(s):s}catch(e){return s}};
const css=t=>{const st=document.createElement('style');st.id='f25css';st.textContent=t;document.head.appendChild(st)};

/* ---------- 1. 題目畫面暗紗 ---------- */
const OLDN=['forest','lake','hall','museum','rainbow','sea','cloud','ice','candy','space','street','school15'];
const NIGHT=['moon','observatory','market35','town'];
const DAY25=['spacebase','digsite','polar30','home31','stationery32','kitchen33','party34','rainforest36','meadow37','creek38','safety39','camp40',
 'metro41','library42','clinic43','zoo44','museum45','fire46','police47','pool48','park49','home50','sky51','map52','river53','biome54','volcano55'];
const isDay=k=>{k=String(k||'');if(!k||NIGHT.includes(k)||/night|fin\d/.test(k))return false;return DAY25.includes(k)||DAY25.some(b=>k.indexOf(b)===0)};
F25.isDay=isDay;
try{const R=window.RD40BG;if(R&&typeof R.stageBackdrop==='function'&&!R.__f25){R.__f25=1;const _sb=R.stageBackdrop;
 R.stageBackdrop=function(stage,key){const r=_sb.apply(this,arguments);try{const d=stage&&stage.querySelector(':scope>.rd40sbg');if(d){
  if(isDay(key))d.classList.add('day');d.classList.toggle('f25dim',OLDN.includes(key))}}catch(e){}return r}}}catch(e){console.log('f25 veil',e)}

/* ---------- 2. 第 21～24 章章節地圖白紗 → 14% ---------- */
const mapVeil=()=>{try{if(S.screen!=='map'||!(S.ch>=20&&S.ch<=23))return;const sv=document.querySelector('#screen .mapsvg');if(!sv)return;let n=0;
 sv.querySelectorAll('rect[x="-400"][y="0"]').forEach(r=>{if(r.dataset.f25)return;const o=+r.getAttribute('opacity');if(o>=.3&&/^#F/i.test(r.getAttribute('fill')||'')){r.setAttribute('opacity',n++?'0':'.14');r.dataset.f25='veil'}})}catch(e){}};
/* ---------- 6. 手機章節地圖：關卡名字至少 14px ---------- */
const mapLab=()=>{try{if(S.screen!=='map')return;document.querySelectorAll('#screen .mapsvg .nlab').forEach(t=>{const m=t.getScreenCTM();if(!m)return;const k=Math.hypot(m.a,m.b);if(!(k>0))return;
 const cur=parseFloat(t.dataset.f25fs||t.style.fontSize||getComputedStyle(t).fontSize)||26;if(!t.dataset.f25fs)t.dataset.f25fs=cur;const want=14.5/k;t.style.fontSize=(Math.max(cur,want)).toFixed(1)+'px'})}catch(e){}};
{const _map=SCREENS.map;if(typeof _map==='function')SCREENS.map=function(){const r=_map.apply(this,arguments);const f=()=>{mapVeil();mapLab()};try{f();requestAnimationFrame(f);setTimeout(f,350)}catch(e){}return r}}
{let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{try{if(S.screen==='map')mapLab()}catch(e){}},420)})}

/* ---------- 3. 遊樂園小遊戲背景 ---------- */
const topOf=(e,root)=>{let x=e;while(x.parentNode&&x.parentNode!==root)x=x.parentNode;return x.parentNode===root?x:null};
const dropTop=(sv,sel,max=80)=>{const gone=new Set();sv.querySelectorAll(sel).forEach(e=>{const t=topOf(e,sv);if(!t||gone.has(t)||t.tagName==='defs'||t.querySelectorAll('*').length>max)return;gone.add(t)});gone.forEach(t=>t.remove());return gone.size};
const VL=(c)=>`linear-gradient(180deg,rgba(${c},.5),rgba(${c},.3) 16%,rgba(${c},.3) 84%,rgba(${c},.42))`;
const PB={chef5:{k:'kitchen33',host:'.ch5',pos:'center bottom',veil:VL('34,26,92')},
 fossil26:{k:'digsite',host:'.f26',pos:'center bottom',veil:VL('30,18,40'),clean:sv=>dropTop(sv,'[fill="#FFF4E0"],[stroke="#FFF4E0"]')},
 piggy5:{k:'home31',host:'.pg5',pos:'center bottom',veil:VL('34,26,92')},
 puzzle9:{k:'map52pole',host:'.pz9',pos:'center center',veil:VL('34,26,92')},
 eact:{k:'sports',host:'.eact',pos:'center bottom',veil:VL('34,26,92')},
 craft23:{k:'museum45kids',host:'.cr23',pos:'center bottom',veil:VL('34,26,92')}};
F25.PB=PB;
const bgFn=k=>{try{return (typeof CHBG!=='undefined'&&CHBG[k])||(window.BG51||{})[k]||(window.BG41||{})[k]||(window.BG46||{})[k]||null}catch(e){return null}};
const addBg=scr=>{try{const c=PB[scr];if(!c||S.screen!==scr)return;const fn=bgFn(c.k);if(!fn)return;const host=document.querySelector('#screen '+c.host);if(!host)return;
 const r=host.getBoundingClientRect();if(r.width<40||r.height<40)return;
 const W=Math.max(200,Math.round(r.width)),H=Math.max(160,Math.round(r.height));if(host.dataset.f25bg===W+'x'+H)return;
 let body='';const pv=window.__mkVeil,pp=window.__mkPlain;window.__mkVeil=0;window.__mkPlain=0;try{body=fn(W,H)}finally{window.__mkVeil=pv;window.__mkPlain=pp}
 const t=document.createElement('div');t.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice">${String(body).replace(/<text[\s\S]*?<\/text>/g,'')}</svg>`;
 const sv=t.firstElementChild;if(!sv)return;try{if(c.clean)c.clean(sv)}catch(e){}
 let x=sv.outerHTML;if(!/xmlns:xlink=/.test(x)&&/xlink:/.test(x))x=x.replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" ');
 host.style.setProperty('background-image',`${c.veil},url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(x)}")`,'important');
 host.style.setProperty('background-size','100% 100%,cover','important');host.style.setProperty('background-position',`center,${c.pos}`,'important');host.style.setProperty('background-repeat','no-repeat','important');
 host.dataset.f25bg=W+'x'+H;host.dataset.v22bg=W+'x'+H;host.classList.add('v22bgon','f25bgon')}catch(e){console.log('f25 bg',scr,e)}};
F25.addBg=scr=>{try{const h=document.querySelector('#screen '+(PB[scr]||{}).host);if(h)delete h.dataset.f25bg}catch(e){}addBg(scr)};
Object.keys(PB).forEach(scr=>{const f=SCREENS[scr];if(typeof f!=='function')return;SCREENS[scr]=function(){const r=f.apply(this,arguments);
 try{addBg(scr);requestAnimationFrame(()=>addBg(scr));setTimeout(()=>addBg(scr),450)}catch(e){}return r}});
{let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{try{if(PB[S.screen])addBg(S.screen)}catch(e){}},460)})}
// 遊戲畫面換了外框（例如英文動一動開始玩）：再補一次背景
{let mo=null,pend=0;const watch=()=>{try{if(mo)return;const sc=document.querySelector('#screen');if(!sc)return;mo=new MutationObserver(()=>{if(pend)return;pend=1;requestAnimationFrame(()=>{pend=0;try{if(PB[S.screen])addBg(S.screen)}catch(e){}})});mo.observe(sc,{childList:true,subtree:true})}catch(e){}};
 Object.keys(PB).forEach(scr=>{const f=SCREENS[scr];if(typeof f!=='function')return;SCREENS[scr]=function(){const r=f.apply(this,arguments);watch();return r}})}

/* ---------- 4. 答案卡圖 ---------- */
const defIcon=(k,get)=>{try{if(typeof ICONART==='undefined')return;const d=Object.getOwnPropertyDescriptor(ICONART,k);if(d&&(d.get||d.value))return;let ov=null;
 Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return ov!=null?ov:uniq(get())}catch(e){return ov||''}},set(v){ov=v}})}catch(e){console.log('f25 icon',k,e)}};
const heart=(a,b,c)=>{let s='';try{s=String(ICONART['💛']||'')}catch(e){}if(!/stop-color="#FFD84A"/.test(s))s=`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="f25h" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="#FFF6C0"/><stop offset="0.55" stop-color="#FFD84A"/><stop offset="1" stop-color="#F2A93B"/></radialGradient></defs><ellipse cx="32" cy="58.4" rx="18" ry="2.8" fill="#3A2A5A" opacity=".14"/><path d="M32 54 C10 40 6 28 10 20 C14 11 26 9 32 19 C38 9 50 11 54 20 C58 28 54 40 32 54Z" fill="url(#f25h)"/><path d="M15 22 Q17 15 24 14.6" stroke="#fff" stroke-width="3.2" fill="none" opacity=".7" stroke-linecap="round"/></svg>`;
 return s.replace('stop-color="#FFF6C0"',`stop-color="${a}"`).replace('stop-color="#FFD84A"',`stop-color="${b}"`).replace('stop-color="#F2A93B"',`stop-color="${c}"`)};
const RED=()=>heart('#FFD3DA','#FF5C74','#E0304E'),BLK=()=>heart('#9C96AC','#575068','#35303F');
['❤️','❤','♥️'].forEach(k=>defIcon(k,RED));defIcon('🖤',BLK);
defIcon('🦕',()=>typeof animal==='function'?animal('dino'):'');
defIcon('🦄',()=>typeof unicorn==='function'?unicorn():'');
defIcon('🥽',()=>ICONART['i:s46goggles']||ICONART['🤿']||'');
defIcon('🩳',()=>{const g='f25sh';return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ED4FF"/><stop offset="1" stop-color="#5FA8F0"/></linearGradient></defs>
<ellipse cx="32" cy="58" rx="20" ry="2.8" fill="#3A2A5A" opacity=".14"/><path d="M13 14 H51 L56 50 Q46 53 37 50 L32 30 L27 50 Q18 53 8 50Z" fill="url(#${g})"/>
<rect x="13" y="12" width="38" height="8" rx="3" fill="#FFFFFF"/><path d="M29 20 Q27 27 24 28 M35 20 Q37 27 40 28" stroke="#FF8FB8" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M12 44 L26 46 M38 46 L52 44" stroke="#FFFFFF" stroke-width="2.4" opacity=".75" stroke-linecap="round"/><path d="M15 24 Q14 34 12 40" stroke="#fff" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/><circle cx="46" cy="30" r="2.6" fill="#FFE27A"/></svg>`});
// 第 46 章大冒險：ic8 找 S46.QI[emoji] → ICONART['i:s46'+名字]
try{const Q=window.S46&&S46.QI;if(Q){[['🙈','f25hide'],['🧸','f25teddy']].forEach(([e,n])=>{if(!Q[e])Q[e]=n;defIcon('i:s46'+Q[e],()=>ICONART[e]||'')})}}catch(e){console.log('f25 q46',e)}
css('.qp>svg,.ff>svg,.car>svg{display:block;width:1.25em;height:1.25em}.ff>svg{width:1.5em;height:1.5em}.car>svg{width:1.6em;height:1.6em}'
 +'.rd40sbg.f25dim i{background:radial-gradient(ellipse 72% 62% at 50% 44%,rgba(12,10,44,.3),rgba(12,10,44,.13) 70%,rgba(12,10,44,.05))}'
 +'.f25bgon .gtitle,.f25bgon .psub{text-shadow:0 2px 6px rgba(20,14,60,.85),0 0 2px rgba(20,14,60,.6)}');

/* ---------- 5. 收銀台：文具店、玩具店的貨架牌子 ---------- */
const SIGN={book:'文具用品',toy:'好玩玩具',fruit:'新鮮水果'};
const fixSign=()=>{try{if(S.screen!=='cashier')return;const root=document.querySelector('#screen .cashier');if(!root)return;const shop=root.dataset.p24;const w=SIGN[shop];if(!w)return;
 root.querySelectorAll('.cfloor svg text').forEach(t=>{if(t.textContent==='牛奶餅乾')t.textContent=w})}catch(e){}};
{let mo=null;const _ca=SCREENS.cashier;if(typeof _ca==='function')SCREENS.cashier=function(){const r=_ca.apply(this,arguments);
 try{if(mo)mo.disconnect();mo=new MutationObserver(()=>{if(S.screen!=='cashier'){mo.disconnect();return}fixSign()});mo.observe(document.querySelector('#screen'),{childList:true,subtree:true,attributes:true,attributeFilter:['data-p24']});fixSign()}catch(e){}return r}}

/* ---------- 7. 學過的小寫（腳踏車、火箭共用） ---------- */
const LOWFB={43:'ab',44:'cd',46:'ef',47:'gh',48:'ij',49:'k',51:'lm',52:'no',53:'pq',54:'rs'};
const learnedLow=()=>{const o=new Set();let ok=false;
 try{[window.__s7,window.__s8,window.__s9].forEach(z=>{if(!z||z.off)return;const CH=z.CH7||z.CH8||z.CH9,D=z.D7||z.D8||z.D9;if(!CH||!D)return;ok=true;
  CH.forEach(c=>{if(S.chDone>c-1)String((D[c]||{}).learn||'').split('').forEach(x=>{if(/^[a-z]$/.test(x))o.add(x)})})})}catch(e){}
 if(!ok)Object.entries(LOWFB).forEach(([c,s])=>{if(S.chDone>=+c)s.split('').forEach(x=>o.add(x))});
 return [...o].sort()};
window.__f25low=learnedLow;
const rng=a=>{const out=[];let i=0;while(i<a.length){let j=i;while(j+1<a.length&&a[j+1].charCodeAt(0)===a[j].charCodeAt(0)+1)j++;out.push(j-i>=2?a[i]+'～'+a[j]:a.slice(i,j+1).join(' '));i=j+1}return out.join(' ')};
window.__f25abLabel=up=>{const lo=learnedLow();return rng(up)+(lo.length>=3?'　'+rng(lo):'')};

/* ---------- 7b. 腳踏車小路：字母牌照學過的小寫 ---------- */
const bikeFix=()=>{try{const B=window.__BK8;if(!B||typeof B.G!=='function')return;const o=B.G();const G=o&&o.G;if(!G||G.__f25||!Array.isArray(G.letters)||!G.letters.length)return;G.__f25=1;
 let L=learnedLow();if(L.length<'abcdefghijk'.length)L='abcdefghijk'.split('');const n=G.letters.length;if(L.length<n)return;
 const ri=k=>Math.floor(Math.random()*k);let ls;
 if(G.diff==='easy'){const a=L.slice();for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}ls=a.slice(0,n).sort()}else{const s=ri(L.length-n+1);ls=L.slice(s,s+n)}
 G.letters.forEach((x,i)=>{if(!x.got)x.l=ls[i]});
 document.querySelectorAll('#bk8plates .bk8plate').forEach(p=>{const x=G.letters[+p.dataset.i];const t=p.querySelector('text');if(x&&t)t.textContent=x.l});
 const got=document.querySelector('#bk8got');if(got){const is=got.querySelectorAll('i');G.letters.forEach((x,i)=>{if(is[i]&&(x.got||G.diff!=='easy'))is[i].textContent=x.l})}}catch(e){console.log('f25 bike',e)}};
{let mo=null;const _bk=SCREENS.bike8;if(typeof _bk==='function')SCREENS.bike8=function(){const r=_bk.apply(this,arguments);
 try{if(mo)mo.disconnect();mo=new MutationObserver(()=>{if(S.screen!=='bike8'){mo.disconnect();return}bikeFix()});mo.observe(document.querySelector('#screen'),{childList:true,subtree:true})}catch(e){}return r}}
F25.bikeFix=bikeFix;

/* ---------- 8. 第 48 章大獎 ---------- */
const P48='rm25_pool48';
const g25=()=>{try{return window.G25&&typeof G25.give==='function'&&typeof G25.has==='function'?G25:null}catch(e){return null}};
try{if(typeof REWARD!=='undefined'&&typeof REWARD.chapter==='function'){const _rc=REWARD.chapter;REWARD.chapter=function(card,finish){
 if(S.ch!==47||!g25()||S.pmode)return _rc.apply(this,arguments);let done=false;
 const fin=function(){if(done)return;done=true;const a=arguments,self=this;try{const G=g25();if(G&&!G.has(P48)){const p=G.give(P48);if(p&&typeof p.then==='function'){p.then(()=>finish.apply(self,a),()=>finish.apply(self,a));return}}}catch(e){console.log('f25 p48',e)}return finish.apply(self,a)};
 return _rc.call(this,card,fin)}}}catch(e){console.log('f25 rw48',e)}
// 已經過了第 48 章的存檔：進遊樂園時悄悄放進去（不跳卡）
{const _pk=SCREENS.park;if(typeof _pk==='function')SCREENS.park=function(){const r=_pk.apply(this,arguments);try{const G=g25();if(G&&S.chDone>=48&&!G.has(P48))G.give(P48,{quiet:true})}catch(e){console.log('f25 p48 catch',e)}return r}}

}catch(e){console.log('n25f_fix',e)}}).toString()+')()')})();
