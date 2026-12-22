/* ================= 3.2 小小郵差「寄我的畫」（n32j1_post.js，D32）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 1. 小小郵差開始選單多一張「寄我的畫」（我的畫冊裡有畫才出現；畫冊存在 IndexedDB starlight-album，只讀不改）。
 *    挑一張畫（縮圖格子）→ 挑一位朋友（見過的小客人，最多 6 張大卡，圓潤全身）→ 照原本玩一局，最後一封信就是她的畫，
 *    朋友站在那一家門口；送到後朋友在門口揮手收下，說謝謝，並說明天會來找你玩。一天寄一封（第二次念「明天再寄給下一位朋友吧！」）。
 *    接法：包 window.__PP24 的 letter／q／got（m9zt 留的掛鉤）、PK96.ppNumQ（最後一封不出門牌題），房子點錯時先接手（念 PM32 那句，不念顏色題）。
 * 2. 隔天那位朋友多來一次（今天的小客人以外，另外排、一天只來一次，不動 n25g／n31d 的排隊）：
 *    遊樂園「我的家」區多一張「朋友帶畫來了」→ 畫面 pm32visit：叮咚＋原本的「〇〇來找你玩了！」→ 拿著她的畫說謝謝 → 明信片（畫掛在朋友家牆上）
 *    → 送一個小禮物（用 2.9 郵差郵票 GC29.give('stamp')，現有的圖；郵票都有了就送一顆寶石）→ 說再見。
 * 存檔：V2.pm32={sent:寄出的日子, vd:多來的那天, q:[{ch,who,pic:畫的id,th:小縮圖 dataURL,day:寄出的日子}]（最多 3 封）}。
 * 台詞 lines/PM32_post.tsv（PM32_）；叮咚、來找你玩、禮物、再見、收藏櫃那幾句用 V25／GC29 錄好的。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.postgame!=='function')return;
/*PM32LINES*/
const PL={
PM32_card:'寄我的畫給朋友！',
PM32_pick:'要寄哪一張畫呢？',
PM32_who:'要寄給哪一位朋友呢？',
PM32_go:'你的畫放在最後一封信裡，出發送信吧！',
PM32_last:'最後一封信是你的畫！送到朋友的家吧！',
PM32_again:'看一看，朋友站在哪一家的門口呢？',
PM32_got:'收到你的畫了！謝謝你！',
PM32_tmr:'明天，朋友會來找你玩喔！',
PM32_once:'明天再寄給下一位朋友吧！',
PM32_thx:'謝謝你寄畫給我，我好喜歡！',
PM32_wall:'你看，我把你的畫掛在我家的牆上了！'
};
/*PM32END*/
const OLD={ding:'叮咚！',gift:'我還帶了一份禮物給你！',open:'點一下，打開禮物！',keep:'放進我的家的收藏櫃囉！',bye:'今天玩得好開心，謝謝你！',gem1:'送你一顆寶石！'};
const GC=()=>window.GC29||null;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd=k=>{try{sfx(k)}catch(e){}};
const sv=()=>{try{save2()}catch(e){}};
const td=()=>{try{return today()}catch(e){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}};
let UQ=0;const uid=p=>(p||'pm32')+(++UQ).toString(36)+Math.random().toString(36).slice(2,6);
function sayL(list){const a=(Array.isArray(list)?list:[list]).filter(x=>typeof x==='string'&&x);const q=[];a.forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});
 if(!q.length)return Promise.resolve();try{hush()}catch(e){}try{return Promise.resolve(say(q)).catch(()=>{})}catch(e){return Promise.resolve()}}
const race=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
const wt=ms=>new Promise(r=>setTimeout(r,ms));
const PPN=()=>{try{return typeof PP_N==='number'?PP_N:6}catch(e){return 6}};
function body(k,pose){let s='';try{if(typeof window.roundBody==='function')s=roundBody(k,pose||'stand')}catch(e){}
 if(!s){try{const f=window.G25BODY&&G25BODY[k];if(typeof f==='function')s=f(pose==='wave'?'wave':'stand')}catch(e){}}return String(s||'')}
function inner(svg){const m=String(svg||'').match(/^\s*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/);if(!m)return null;const vb=(m[1].match(/viewBox="([^"]+)"/)||[])[1]||'0 0 100 100';return {vb,body:m[2]}}
function st(){let o=V2.pm32;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.pm32={};if(!Array.isArray(o.q))o.q=[];return o}

/* ---------- 畫冊（只讀） ---------- */
async function pics(){try{if(typeof ADB==='undefined')return [];const a=await ADB.all();return (a||[]).filter(r=>r&&r.blob).slice(0,12)}catch(e){return []}}
async function picById(id){try{if(typeof ADB==='undefined')return null;const a=await ADB.all();return (a||[]).find(r=>r&&r.id===id)||null}catch(e){return null}}
function shrink(blob,W,q){return new Promise(res=>{try{const u=URL.createObjectURL(blob);const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,W);
  const s=Math.min(im.width,im.height);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,W,W);res(c.toDataURL('image/jpeg',q||.8))}catch(e){res('')}URL.revokeObjectURL(u)};im.onerror=()=>{URL.revokeObjectURL(u);res('')};im.src=u}catch(e){res('')}})}

/* ---------- 朋友：見過的小客人（明信片盒裡的），不夠 3 位再補完成過的章節朋友 ---------- */
function friends(){const V=window.__v25;if(!V||typeof V.D!=='function')return [];const out=[],seen=new Set();
 const add=ch=>{if(out.length>=6||seen.has(ch))return;let d=null;try{d=V.D(ch)}catch(e){}if(!d||!d.who||seen.has('w:'+d.who))return;if(!body(d.who,'stand'))return;seen.add(ch);seen.add('w:'+d.who);out.push({ch,who:d.who,name:d.name||'好朋友',come:d.come})};
 try{const box=(window.G25&&G25.st().box)||[];box.slice().sort((a,b)=>String(b.day||'').localeCompare(String(a.day||''))).forEach(x=>add(+x.ch))}catch(e){}
 if(out.length<3){const n=Math.min(+S.chDone||0,(typeof CHAPTERS!=='undefined'?CHAPTERS.length:65));for(let c=n;c>=1&&out.length<6;c--)add(c)}
 return out}

/* ---------- 圖 ---------- */
// 選單卡（120×80）：天空、信封、裡面一張小畫、愛心
function cardPic(){const g=uid('cs'),h=uid('cg');return `<svg viewBox="0 0 120 80" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD6E8"/><stop offset="1" stop-color="#FFF3DA"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BE07A"/><stop offset="1" stop-color="#5FBF62"/></linearGradient></defs>
 <rect width="120" height="80" rx="10" fill="url(#${g})"/><path d="M0 60 Q30 52 60 58 Q90 64 120 54 V80 H0Z" fill="url(#${h})"/>
 <g transform="rotate(-8 46 40)"><rect x="24" y="16" width="44" height="46" rx="3" fill="#FFFFFF"/><rect x="28" y="20" width="36" height="30" rx="2" fill="#BFE6FF"/><circle cx="56" cy="27" r="5" fill="#FFD24D"/><path d="M28 50 L38 36 L46 44 L52 38 L64 50Z" fill="#7FD08A"/><path d="M33 44 l3 -6 l3 6Z" fill="#FF8FB8"/></g>
 <rect x="58" y="34" width="50" height="34" rx="5" fill="#FFFFFF"/><path d="M59 36 L83 52 L107 36" fill="none" stroke="#F4C2D4" stroke-width="2.4" stroke-linejoin="round"/>
 <path d="M96 58 Q88 52 89 47 Q90 43 94 44 Q96 45 96 47 Q96 45 98 44 Q102 43 103 47 Q104 52 96 58Z" fill="#FF6F9E"/><ellipse cx="74" cy="22" rx="10" ry="4" fill="#FFFFFF" opacity=".75"/><ellipse cx="18" cy="14" rx="9" ry="3.6" fill="#FFFFFF" opacity=".7"/></svg>`}
// 最後一封信（照原本信的大小 132×92）：信封、她的畫（拍立得的樣子）、愛心封蠟
function letterSVG(img){const g=uid('lt');return `<svg viewBox="0 0 132 92" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFF0F6"/></linearGradient><clipPath id="${g}c"><rect x="17" y="18" width="46" height="44" rx="2"/></clipPath></defs>
 <rect x="4" y="6" width="124" height="82" rx="8" fill="#000" opacity=".18"/><rect x="2" y="2" width="124" height="82" rx="8" fill="url(#${g})" stroke="#F4C2D4" stroke-width="2"/>
 <path d="M4 6 L64 46 L124 6" fill="none" stroke="#F8D8E4" stroke-width="2.4" stroke-linejoin="round"/>
 <g transform="rotate(-6 40 44)"><rect x="12" y="13" width="56" height="64" rx="3" fill="#3A2A5A" opacity=".16" transform="translate(2 2)"/><rect x="12" y="13" width="56" height="64" rx="3" fill="#FFFFFF"/>
  ${img?`<image href="${img}" x="17" y="18" width="46" height="44" preserveAspectRatio="xMidYMid slice" clip-path="url(#${g}c)"/>`:`<rect x="17" y="18" width="46" height="44" fill="#BFE6FF"/>`}
  <path d="M26 70 H54" stroke="#F4C2D4" stroke-width="3" stroke-linecap="round"/></g>
 <circle cx="98" cy="56" r="17" fill="#FF8FB8"/><circle cx="98" cy="56" r="13" fill="#FF6F9E"/><path d="M98 64 Q89 58 90 52 Q91 48 95 49 Q97 50 98 52 Q99 50 101 49 Q105 48 106 52 Q107 58 98 64Z" fill="#FFFFFF"/>
 <ellipse cx="92" cy="47" rx="4" ry="2" fill="#FFFFFF" opacity=".6"/></svg>`}
// 圓潤全身（站著／揮手兩張疊起來，輪流顯示＝手在揮）
function figHTML(who,cls){const s=body(who,'stand'),w=body(who,'wave');return `<span class="pm32fig ${cls||''}${w&&!RM()?' pm32swap':''}"><span class="p1">${s}</span>${w?`<span class="p2">${w}</span>`:''}</span>`}
// 小畫框（朋友手上拿著的、牆上掛著的）
function frameHTML(img,cls){return `<span class="pm32frame ${cls||''}"><img src="${img}" alt="" draggable="false"></span>`}

/* ---------- 1. 開始選單「寄我的畫」 ---------- */
const PM={active:null,miss:0};
const GLU={hint:'拖到發亮的圓圈裡面喔！',ok:'黏好了！'};   // 手作小工坊錄好的句子
function mkCard(){const wrap=document.getElementById('gc9menu');if(!wrap||wrap.querySelector('.pm32opt')||S.screen!=='postgame')return;
 pics().then(list=>{if(!list.length||S.screen!=='postgame'||!wrap.isConnected||wrap.querySelector('.pm32opt'))return;
  const row=wrap.querySelector('.gc9row');if(!row)return;const n=row.querySelectorAll('.gc9opt').length+1;row.className=row.className.replace(/\bn\d\b/,'n'+n);
  row.insertAdjacentHTML('beforeend',`<button class="ch5opt gc9opt pm32opt" data-v="mine" aria-label="寄我的畫"><span class="gc9pic">${cardPic()}</span><b>寄我的畫</b></button>`);
  const me=row.querySelector('.pm32opt');let on=false;
  me.onclick=()=>{on=true;row.querySelectorAll('.gc9opt').forEach(x=>x.classList.toggle('sel',x===me));snd('pop');sayL([PL.PM32_card])};
  row.querySelectorAll('.gc9opt:not(.pm32opt)').forEach(b=>b.addEventListener('click',()=>{on=false;me.classList.remove('sel')}));
  wrap.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('#gc9go');if(!g||!on)return;e.stopImmediatePropagation();e.preventDefault();snd('pop');startMine(wrap,list)},true)})}
function startMine(wrap,list){const o=st();if(o.sent===td()){const me=wrap.querySelector('.pm32opt');if(me&&!me.querySelector('.pm32tmr')){me.insertAdjacentHTML('beforeend','<small class="pm32tmr">明天再寄</small>')}if(me){me.classList.remove('shake');void me.offsetWidth;me.classList.add('shake')}sayL([PL.PM32_once]);return}
 const urls=new Map();const url=r=>{if(!urls.has(r.id))urls.set(r.id,URL.createObjectURL(r.blob));return urls.get(r.id)};const free=()=>{urls.forEach(u=>{try{URL.revokeObjectURL(u)}catch(e){}});urls.clear()};
 const pk=document.createElement('div');pk.className='pm32pick';wrap.appendChild(pk);let pic=list[0],fr=null;const FR=friends();
 const close=()=>{free();pk.remove()};
 const step1=()=>{pk.innerHTML=`<div class="pm32pc"><div class="pm32ph"><b>要寄哪一張畫呢？</b></div><div class="pm32grid">${list.map(r=>`<button type="button" class="pm32pi${r===pic?' sel':''}" data-id="${r.id}" aria-label="${esc(r.name||'我的畫')}"><img src="${url(r)}" alt="" draggable="false"></button>`).join('')}</div>
   <div class="pm32row"><button type="button" class="btn2" id="pm32back">回上一步</button><button type="button" class="btn" id="pm32next">下一步</button></div></div>`;
  pk.querySelectorAll('.pm32pi').forEach(b=>b.onclick=()=>{pic=list.find(r=>String(r.id)===b.dataset.id)||pic;pk.querySelectorAll('.pm32pi').forEach(x=>x.classList.toggle('sel',x===b));snd('pop')});
  pk.querySelector('#pm32back').onclick=()=>{snd('pop');try{hush()}catch(e){}close()};pk.querySelector('#pm32next').onclick=()=>{snd('pop');step2()};sayL([PL.PM32_pick])};
 const step2=()=>{if(!FR.length){close();return}fr=fr||FR[0];
  pk.innerHTML=`<div class="pm32pc"><div class="pm32ph"><b>要寄給哪一位朋友呢？</b></div><div class="pm32fr n${FR.length}">${FR.map((f,i)=>`<button type="button" class="pm32fi${f===fr?' sel':''}" data-i="${i}" aria-label="${esc(f.name)}">${figHTML(f.who,'still')}<b>${esc(f.name)}</b></button>`).join('')}</div>
   <div class="pm32row"><button type="button" class="btn2" id="pm32back">回上一步</button><button type="button" class="btn" id="pm32next">出發！</button></div></div>`;
  pk.querySelectorAll('.pm32fi').forEach(b=>b.onclick=()=>{fr=FR[+b.dataset.i];pk.querySelectorAll('.pm32fi').forEach(x=>x.classList.toggle('sel',x===b));snd('pop')});
  pk.querySelector('#pm32back').onclick=()=>{snd('pop');step1()};
  pk.querySelector('#pm32next').onclick=async()=>{snd('pop');const b=pk.querySelector('#pm32next');b.disabled=true;
   const [img,th]=await Promise.all([shrink(pic.blob,240,.82),shrink(pic.blob,112,.72)]);free();
   PM.active={id:pic.id,img,th,ch:fr.ch,who:fr.who,name:fr.name,come:fr.come};PM.miss=0;
   if(S.screen!=='postgame')return;
   const G=GC();if(G){G.v.postgame='sun';G.last.postgame='mine';G.goPP=1}PM.going=1;SCREENS.postgame()};
  sayL([PL.PM32_who])};
 step1()}

/* ---------- 包 __PP24：最後一封＝她的畫 ----------
 * 12/22 晚上改：這一局只送 3 封（兩封一般信，第三封就是她的畫）；不等開場，第一封信馬上可以送，開場那句邊玩邊聽
 * （patches/9zzh_d32.py 在 base 的郵差留了 window.__pm32N、window.__pm32in）。 */
const MINE_N=3;
window.__pm32in=()=>{if(!PM.active||S.screen!=='postgame')return null;return race(sayL([PL.PM32_go]),7000)};
const notesOn=()=>document.querySelectorAll('#ppnotes i.on').length;
const lastRound=()=>!!PM.active&&S.screen==='postgame'&&notesOn()===PPN()-1;
function hookPP(){const P=window.__PP24;if(!P||P.__pm32)return;P.__pm32=1;
 const _l=P.letter,_q=P.q,_g=P.got,_r=P.res;
 // 住戶裡不要出現跟朋友同一種動物（不然會有兩隻一樣的）
 P.res=function(n){let r=_r.apply(this,arguments);try{const w=PM.active&&PM.active.who;if(w&&Array.isArray(r)&&r.includes(w)){const alt=['kitten','bunny','dog','duck','squirrel','hedgehog','pig','bear'].filter(k=>!r.includes(k)&&k!==w&&AN[k]);r=r.map(k=>k===w?(alt.shift()||k):k)}}catch(e){}return r};
 P.letter=function(h,lm,r){try{if(PM.active&&r===PPN()-1&&S.screen==='postgame'){Promise.resolve().then(decorate);return letterSVG(PM.active.img)}}catch(e){console.log('pm32 letter',e)}return _l.apply(this,arguments)};
 P.q=function(h,mode,r){try{if(PM.active&&r===PPN()-1)return PL.PM32_last}catch(e){}return _q.apply(this,arguments)};
 P.got=async function(el,h,r){try{if(PM.active&&r===PPN()-1)return await gotMine(el)}catch(e){console.log('pm32 got',e)}return _g.apply(this,arguments)};
 try{const K=window.PK96;if(K&&typeof K.ppNumQ==='function'&&!K.__pm32){K.__pm32=1;const _n=K.ppNumQ;K.ppNumQ=function(){if(lastRound())return null;return _n.apply(this,arguments)}}}catch(e){}}
hookPP();
// 朋友站在那一家門口（門左邊），屋頂上一顆愛心
function decorate(){try{const L=document.getElementById('ppletter');if(!L||!PM.active)return;const k=L.dataset.k;const b=document.querySelector(`#pphouses .pph[data-k="${k}"]`);if(!b||b.querySelector('.pm32side'))return;
 b.classList.add('pm32home');b.insertAdjacentHTML('beforeend',`<span class="pm32side" aria-hidden="true">${figHTML(PM.active.who,'wave')}</span><span class="pm32heart" aria-hidden="true">♥</span>`);
 b.setAttribute('aria-label',(PM.active.name||'朋友')+'的家')}catch(e){console.log('pm32 deco',e)}}
// 點錯：念 PM32 那句（不念顏色題）；第二次錯發光提示
function guard(){const hs=document.getElementById('pphouses');if(!hs||hs.__pm32)return;hs.__pm32=1;
 hs.addEventListener('click',e=>{if(!lastRound())return;const L=document.getElementById('ppletter');if(!L||L.style.visibility==='hidden')return;const b=e.target.closest&&e.target.closest('.pph');if(!b||b.disabled)return;
  if(b.dataset.k===L.dataset.k)return;e.stopImmediatePropagation();e.preventDefault();PM.miss++;snd('wrong');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
  if(PM.miss>=2){const t=hs.querySelector(`.pph[data-k="${L.dataset.k}"]`);if(t)t.classList.add('hintglow')}sayL([PL.PM32_again])},true)}
// 朋友家門口（近景的背景，800×500）
function doorBG(){const u=uid('db');return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD4FA"/><stop offset="1" stop-color="#E4F6FF"/></linearGradient><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E2"/><stop offset="1" stop-color="#FFE6C6"/></linearGradient><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A4E086"/><stop offset="1" stop-color="#5FBF68"/></linearGradient><linearGradient id="${u}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset="1" stop-color="#FFC98A"/></linearGradient></defs>
 <rect width="800" height="500" fill="url(#${u}s)"/><g class="pm32wc"><ellipse cx="690" cy="66" rx="54" ry="18" fill="#fff"/><ellipse cx="664" cy="54" rx="26" ry="20" fill="#fff"/><ellipse cx="708" cy="48" rx="30" ry="24" fill="#fff"/></g>
 <rect x="36" y="70" width="560" height="350" rx="10" fill="url(#${u}w)"/><path d="M10 84 L70 8 H562 L622 84Z" fill="#FF9F8A"/><path d="M10 84 H622 V96 H10Z" fill="#F07F6E"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${92+i*70} 20 q18 22 36 0 M${64+i*76} 50 q20 24 40 0" stroke="#FFC0B0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`).join('')}
 <path d="M150 420 V200 Q150 130 226 130 Q302 130 302 200 V420Z" fill="#C98A5A"/><path d="M162 420 V204 Q162 144 226 144 Q290 144 290 204 V420Z" fill="url(#${u}i)"/><path d="M190 214 h72 M190 214 v-26 h72 v26" stroke="#E8A86A" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M302 420 V196 L366 224 V420Z" fill="#6FB6EE"/><circle cx="352" cy="320" r="6" fill="#FFE27A"/>
 <rect x="418" y="164" width="132" height="116" rx="12" fill="#FFFFFF"/><rect x="428" y="174" width="112" height="96" rx="6" fill="#BFE6FF"/><path d="M484 174 V270 M428 222 H540" stroke="#fff" stroke-width="7"/><path d="M428 174 q26 34 0 74Z M540 174 q-26 34 0 74Z" fill="#FFB8D0"/><rect x="410" y="280" width="148" height="24" rx="8" fill="#C98A5A"/>${[430,462,494,526].map((x,i)=>`<circle cx="${x+4}" cy="276" r="11" fill="${['#FF8FB8','#FFD24D','#FF9F6A','#C8A8FF'][i]}"/><circle cx="${x+4}" cy="276" r="4" fill="#fff"/>`).join('')}
 <path d="M0 410 Q200 396 420 408 T800 400 V500 H0Z" fill="url(#${u}g)"/><path d="M168 418 H292 Q330 460 380 500 H96 Q140 460 168 418Z" fill="#F6DDB4"/><ellipse cx="220" cy="446" rx="30" ry="8" fill="#E8C692"/><ellipse cx="250" cy="478" rx="38" ry="9" fill="#E8C692"/>
 <g><rect x="676" y="330" width="9" height="88" rx="4" fill="#B8865A"/><path d="M640 300 Q640 276 664 276 H704 Q726 276 726 300 V334 H640Z" fill="#7FC8FF"/><path d="M640 300 Q640 276 660 276 Q680 276 680 300 V334 H640Z" fill="#5FA8E8"/><path d="M650 306 H670" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M712 288 v-22 h16 v10 h-10" fill="#FF7A8A"/></g>
 ${[[606,430,'#FF9FC0'],[636,456,'#FFFFFF'],[742,440,'#FFD24D'],[772,470,'#C8A8FF'],[40,450,'#FF9FC0'],[70,474,'#FFD24D']].map(([x,y,c])=>`<path d="M${x} ${y} v16" stroke="#4FA85C" stroke-width="4"/><circle cx="${x}" cy="${y-4}" r="9" fill="${c}"/><circle cx="${x}" cy="${y-4}" r="3.4" fill="#FFE27A"/>`).join('')}</svg>`}
// 送到了：近景。朋友（全身）和她的畫都放大；朋友跳一下；點朋友＝跳跳揮手 → 抱抱 → 轉圈圈的愛心，輪流；按「繼續」才往下
async function gotMine(el){const a=PM.active;if(!a)return;const box=(el&&el.closest&&el.closest('.pph'))||el;const sd=box&&box.querySelector('.pm32side');if(sd)sd.remove();
 // 畫送到了就先存（中途離開也算）
 const o=st();o.sent=td();o.q=o.q.filter(x=>x&&x.day!==td());o.q.push({ch:a.ch,who:a.who,pic:a.id,th:a.th,day:td()});while(o.q.length>3)o.q.shift();sv();a.done=1;
 const host=document.querySelector('.postgame')||screen;let hero='';try{hero=princess(Object.assign({},S.look,{pet:''}))}catch(e){try{hero=princess(S.look)}catch(_){}}
 const ov=document.createElement('div');ov.className='pm32cu'+(RM()?' calm':'');
 ov.innerHTML=`${doorBG()}<p class="pm32ct"></p><div class="pm32cs"><button type="button" class="pm32cf" aria-label="${esc(a.name||'朋友')}"><span class="pm32sh"></span><span class="pm32cj">${figHTML(a.who,'wave')}</span></button><button type="button" class="pm32cp" aria-label="我的畫">${frameHTML(a.img||a.th,'')}</button><div class="pm32ch"><span class="pm32sh"></span>${hero}</div><span class="pm32cha" aria-hidden="true">${typeof CHAND!=='undefined'?CHAND:''}</span></div><button type="button" class="btn pm32cg" hidden>繼續</button>`;
 host.appendChild(ov);const t=ov.querySelector('.pm32ct'),fr=ov.querySelector('.pm32cf'),cp=ov.querySelector('.pm32cp'),cg=ov.querySelector('.pm32cg'),sg=ov.querySelector('.pm32cs');
 const on=()=>ov.isConnected&&S.screen==='postgame';const ton=(f,d,l)=>{try{tone(f,d,l,'triangle',.06)}catch(e){}};
 const fx=(c,n,at)=>{if(RM())return;const r=sg.getBoundingClientRect(),q=(at||fr).getBoundingClientRect();for(let i=0;i<n;i++){const e=document.createElement('i');e.className='pm32hf';e.textContent=c;e.style.left=(q.left-r.left+q.width*(.12+.76*Math.random()))+'px';e.style.top=(q.top-r.top+q.height*(.05+.4*Math.random()))+'px';e.style.animationDelay=(i*.09).toFixed(2)+'s';e.style.color=c==='★'?'#FFC93C':['#FF6F9E','#FF9FC0','#FF7A8A'][i%3];sg.appendChild(e);setTimeout(()=>e.remove(),1900)}};
 const act=(c,ms)=>{ov.classList.remove('hop','hug','sway');void ov.offsetWidth;ov.classList.add(c);clearTimeout(act.t);act.t=setTimeout(()=>ov.classList.remove(c),ms)};
 let talk=true,n=0,said=0;
 const hop=()=>{act('hop',1300);[660,880,1047].forEach((f,i)=>ton(f,i*.08,.12));fx('♥',6)};
 fr.onclick=()=>{ov.querySelector('.pm32cha').classList.add('off');const k=n++%3;if(k===0){hop()}else if(k===1){act('hug',1700);[523,659,784].forEach((f,i)=>ton(f,i*.12,.2));fx('♥',10,sg)}else{act('sway',1500);[784,988,784].forEach((f,i)=>ton(f,i*.1,.12));fx('★',8)}
  if(!talk&&!said){said=1;t.textContent=ht(PL.PM32_thx);sayL([PL.PM32_thx])}};
 cp.onclick=()=>{ton(988,0,.1);ton(1319,.08,.14);fx('★',7,cp);cp.classList.remove('wg');void cp.offsetWidth;cp.classList.add('wg')};
 t.textContent=ht(PL.PM32_got);snd('gem');setTimeout(()=>{if(on())hop()},RM()?0:420);try{burstEl(cp,18)}catch(e){}
 (async()=>{await Promise.all([race(sayL([PL.PM32_got]),4500),wt(1500)]);if(!on())return;if(!said){t.textContent=ht(PL.PM32_tmr);await race(sayL([PL.PM32_tmr]),4500)}talk=false})();
 setTimeout(()=>{if(on())cg.hidden=false},1500);
 await new Promise(res=>{cg.onclick=()=>{snd('pop');try{hush()}catch(e){}res()}});clearTimeout(act.t);ov.remove()}
// 結束卡：寫一行「明天〇〇會帶著你的畫來找你玩！」
function watchEnd(){let n=0;const t=setInterval(()=>{try{if(S.screen!=='postgame'||++n>3000){clearInterval(t);return}
  const b=document.getElementById('ppagain');if(!b||!b.offsetParent)return;clearInterval(t);const a=PM.active;if(!a||!a.done){PM.active=null;return}
  const card=b.closest('.card');if(card&&!card.querySelector('.pm32end')){const row=card.querySelector('.row');const d=document.createElement('div');d.className='pm32end';
   d.innerHTML=`<span class="pm32ef">${figHTML(a.who,'still')}</span>${frameHTML(a.th||a.img,'')}<span class="pm32et">明天${esc(a.name)}會帶著你的畫來找你玩！</span>`;if(row)row.before(d);else card.appendChild(d)}
  PM.active=null}catch(e){clearInterval(t)}},300)}
{const _p=SCREENS.postgame;SCREENS.postgame=function(){const G=GC();const game=!!(G&&G.goPP);const mine=!!PM.going;PM.going=0;if(!game||!mine)PM.active=null;PM.miss=0;try{window.__pm32N&&__pm32N(PM.active?MINE_N:6)}catch(e){}
 hookPP();const r=_p.apply(this,arguments);
 try{if(!game)setTimeout(mkCard,0);else if(PM.active){guard();watchEnd()}}catch(e){console.log('pm32 wrap',e)}return r}}

/* ---------- 2. 隔天朋友多來一次 ---------- */
function pending(){try{const o=st();if(o.vd===td())return null;const d=td();return o.q.find(x=>x&&x.day&&x.day!==d&&x.who)||null}catch(e){return null}}
const ICON=()=>{const p=pending();return p?`<span class="pm32pcard">${figHTML(p.who,'still')}${p.th?frameHTML(p.th,'mini'):''}</span>`:''};
function mkPark(grid){if(!grid||grid.querySelector('[data-k="pm32visit"]'))return;const p=pending();if(!p)return;
 const b=document.createElement('button');b.className='pcard';b.dataset.k='pm32visit';b.dataset.gz='home';
 b.innerHTML=`<span class="pic">${ICON()}</span><b>朋友帶畫來了</b><span>${esc(nameOf(p))}來找你玩</span>`;
 try{if(document.querySelector('#screen>.park.gzon')&&window.__gate&&__gate.cur!=='home')b.classList.add('gzoff')}catch(e){}
 grid.insertBefore(b,grid.firstChild)}
function nameOf(p){try{const d=window.__v25&&__v25.D(p.ch);if(d&&d.name)return d.name}catch(e){}return '好朋友'}
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{pm32visit:'home'})}catch(e){}
try{const d=Object.getOwnPropertyDescriptor(window,'__gateExt');const fix=()=>{try{if(S.screen==='park')mkPark(document.querySelector('#screen>.park>.pgrid'))}catch(e){}};
 if(d&&d.get){Object.defineProperty(window,'__gateExt',{configurable:true,get(){fix();return d.get.call(window)},set(v){d.set&&d.set.call(window,v)}})}
 else{let X=window.__gateExt;Object.defineProperty(window,'__gateExt',{configurable:true,get(){fix();return X},set(v){X=v}})}}catch(e){console.log('pm32 ext',e)}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkPark(document.querySelector('#screen>.park>.pgrid'))}catch(e){console.log('pm32 park',e)}return r}}
try{PARKS.push('pm32visit')}catch(e){}
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="pm32visit"]');if(!c)return;
 e.stopImmediatePropagation();e.preventDefault();snd('pop');try{hush()}catch(_){}S.from='park';go('pm32visit')}catch(_){}},true);

let vTok=0;
// 我家的牆（800×400）：壁紙、窗戶（雲在飄）、木地板、地毯
function wallBG(){const u=uid('wb');return `<defs><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4F3FF"/><stop offset="1" stop-color="#FFF1E2"/></linearGradient><linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDBE88"/><stop offset="1" stop-color="#CF9560"/></linearGradient><clipPath id="${u}c"><rect x="70" y="52" width="120" height="104" rx="6"/></clipPath></defs><rect x="-400" width="1600" height="400" fill="url(#${u}w)"/>
 ${Array.from({length:27},(_,i)=>`<path d="M${-396+i*60} 0 V290" stroke="#FFFFFF" stroke-width="16" opacity=".5"/>`).join('')}${Array.from({length:26},(_,i)=>`<path transform="translate(${-366+i*60} ${36+(i%3)*78})" d="M0 5 Q-8 0 -5 -4.4 Q-2 -7 0 -3 Q2 -7 5 -4.4 Q8 0 0 5Z" fill="#FFC4D8" opacity=".8"/>`).join('')}
 <rect x="-400" y="286" width="1600" height="12" fill="#FFFFFF"/><rect x="-400" y="298" width="1600" height="102" fill="url(#${u}f)"/>${[320,346,374].map(y=>`<path d="M-400 ${y} H1200" stroke="#B97E4A" stroke-width="2" opacity=".35"/>`).join('')}
 <ellipse cx="400" cy="354" rx="300" ry="34" fill="#FFC9DC"/><ellipse cx="400" cy="354" rx="270" ry="27" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 9"/>
 <rect x="60" y="42" width="140" height="124" rx="12" fill="#FFFFFF"/><g clip-path="url(#${u}c)"><rect x="70" y="52" width="120" height="104" fill="#A8DCFA"/><g class="pm32wc"><ellipse cx="120" cy="84" rx="26" ry="9" fill="#fff"/><ellipse cx="112" cy="77" rx="13" ry="10" fill="#fff"/><ellipse cx="130" cy="75" rx="14" ry="12" fill="#fff"/></g><path d="M66 140 Q100 116 134 134 T196 128 V160 H66Z" fill="#8FD68A"/></g><path d="M130 52 V156 M70 104 H190" stroke="#fff" stroke-width="7"/>
 <g transform="translate(690 196)"><path d="M-26 90 L-32 44 H32 L26 90Z" fill="#7FC8FF"/><rect x="-36" y="36" width="72" height="13" rx="6" fill="#A8DCFF"/><path d="M0 40 Q-34 20 -40 -14 Q-10 -8 0 22 Q8 -20 38 -30 Q36 10 4 40Z" fill="#6FCB7A"/><path d="M0 38 Q-6 -6 4 -34 Q18 -4 4 38Z" fill="#8FDB8A"/></g>`}
SCREENS.pm32visit=function(){const my=++vTok;const live=()=>my===vTok&&S.screen==='pm32visit';const p=pending();
 const from=S.from==='home29'?'home29':'park';
 if(!p){setTimeout(()=>{try{go('park')}catch(e){}},0);return}
 const d=(()=>{try{return window.__v25.D(p.ch)}catch(e){return null}})()||{name:'好朋友',come:''};
 let hero='';try{hero=princess(S.look)}catch(e){}
 screen.innerHTML=`<div class="pm32v"><div class="phead"><button class="btn2 small p88back" id="pm32vb" type="button">回遊樂園</button><h2 class="gtitle">朋友帶畫來了</h2><span class="phsp"></span></div>
  <div class="pm32vs${RM()?' calm':''}" id="pm32vs"><svg class="pm32vbg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${wallBG()}</svg>
   <span class="pm32tg" id="pm32tg" hidden><i></i></span>
   <button type="button" class="pm32vf" id="pm32vf" aria-label="${esc(d.name||'朋友')}"><span class="pm32vj">${figHTML(p.who,'wave')}</span></button><div class="pm32vme">${hero}</div>
   <div class="pm32cd" id="pm32cd" role="button" tabindex="0" aria-label="謝謝卡" hidden>${postcard(p,d,p.th)}</div></div>
  <div class="pm32vp" id="pm32vp"></div></div>`;
 const back=()=>{vTok++;try{hush()}catch(e){}go(from)};document.getElementById('pm32vb').onclick=back;
 const vs=document.getElementById('pm32vs'),pnl=document.getElementById('pm32vp'),fig=document.getElementById('pm32vf'),tg=document.getElementById('pm32tg'),cd=document.getElementById('pm32cd');
 picById(p.pic).then(r=>{if(r&&r.blob&&live())shrink(r.blob,360,.85).then(u=>{const im=cd.querySelector('image');if(u&&im&&live())im.setAttribute('href',u)})});
 const text=(t,html)=>{pnl.innerHTML=`<p class="pm32vt">${esc(ht(t))}</p>${html?`<div class="pm32vbt">${html}</div>`:''}`};
 const ton=(f,dl,l)=>{try{tone(f,dl,l,'triangle',.06)}catch(e){}};
 fig.onclick=()=>{fig.classList.remove('hop');void fig.offsetWidth;fig.classList.add('hop');[660,880,1047].forEach((f,i)=>ton(f,i*.08,.12));try{burstEl(fig,10)}catch(e){}};
 let placed=false,talk=0;
 // 1. 叮咚，朋友走進來、說謝謝；謝謝卡馬上可以動手貼（邊聽邊貼）
 const s1=async()=>{if(!live())return;if(!RM())fig.classList.add('walk');text(d.come||'朋友來找你玩了！');const t0=++talk;const sp=race(sayL([OLD.ding,d.come]),6500);
  setTimeout(()=>{if(!live()||placed)return;tg.hidden=false;cd.hidden=false;cd.classList.add('in')},RM()?200:1500);
  await Promise.all([sp,wt(1800)]);if(!live()||placed||talk!==t0)return;text(PL.PM32_thx);await Promise.all([race(sayL([PL.PM32_thx]),5000),wt(1500)]);if(!live()||placed||talk!==t0)return;ask()};
 let aT=0;const ask=()=>{if(!live()||placed)return;text(GLU.hint);sayL([GLU.hint]);tg.classList.add('hot');cd.classList.add('hint');clearTimeout(aT);aT=setTimeout(ask,10000)};
 // 2. 把謝謝卡拖到牆上發亮的圓圈（點一下卡片也會自己貼上去）
 const put=()=>{if(placed||!live())return;placed=true;talk++;clearTimeout(aT);cd.classList.remove('hint','drag','in');cd.classList.add('on');cd.style.left=cd.style.top='';tg.hidden=true;snd('gem');setTimeout(()=>{if(live())try{burstEl(cd,22)}catch(e){}},RM()?0:380);fig.onclick();s3()};
 let dr=null;cd.addEventListener('pointerdown',e=>{if(placed||!live())return;e.preventDefault();const r=vs.getBoundingClientRect(),q=cd.getBoundingClientRect();dr={id:e.pointerId,x:e.clientX,y:e.clientY,l:q.left-r.left+q.width/2,t:q.top-r.top+q.height/2,mv:0};try{cd.setPointerCapture(e.pointerId)}catch(_){}clearTimeout(aT);cd.classList.remove('hint');tg.classList.add('hot')});
 cd.addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(!dr.mv&&Math.hypot(dx,dy)>8){dr.mv=1;cd.classList.remove('in');cd.classList.add('drag');snd('pop')}if(dr.mv){cd.style.left=(dr.l+dx)+'px';cd.style.top=(dr.t+dy)+'px'}});
 const upd=e=>{if(!dr||e.pointerId!==dr.id)return;const q=dr;dr=null;if(placed)return;if(!q.mv)return put();const a=cd.getBoundingClientRect(),b=tg.getBoundingClientRect();const D=Math.hypot(a.left+a.width/2-b.left-b.width/2,a.top+a.height/2-b.top-b.height/2);
  if(e.type==='pointerup'&&D<Math.max(b.width*.95,a.width*.55))return put();cd.classList.remove('drag');cd.style.left=cd.style.top='';snd('hop');aT=setTimeout(ask,1200)};
 cd.addEventListener('pointerup',upd);cd.addEventListener('pointercancel',upd);cd.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();put()}});
 // 3. 貼好了：看卡片（她的畫掛在朋友家的牆上），接著朋友自己把禮物拿出來
 const s3=async()=>{text(PL.PM32_wall);await Promise.all([race(sayL([GLU.ok,PL.PM32_wall]),7000),wt(2200)]);if(live())s4()};
 // 4. 小禮物（郵票；都有了就一顆寶石）
 const s4=()=>{if(!live())return;const u=uid('gb');pnl.innerHTML=`<p class="pm32vt">${esc(ht(OLD.gift))}</p><div class="pm32vbt"><button type="button" class="pm32gift" id="pm32gift" aria-label="打開禮物"><svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB8D4"/><stop offset="1" stop-color="#FF7FAE"/></linearGradient></defs><rect x="10" y="26" width="44" height="30" rx="5" fill="url(#${u})"/><rect x="7" y="18" width="50" height="11" rx="4" fill="#FF9FC4"/><rect x="28" y="18" width="8" height="38" fill="#FFE27A"/><path d="M32 18 Q20 4 16 12 Q16 18 32 18 Q44 18 48 12 Q44 4 32 18Z" fill="#FFE27A"/><ellipse cx="18" cy="31" rx="5" ry="2.4" fill="#fff" opacity=".5"/></svg></button></div>`;
  race(sayL([OLD.gift,OLD.open]),8000);document.getElementById('pm32gift').onclick=()=>{snd('gem');open4()}};
 // 5. 打開禮物，朋友揮手說再見（同一個畫面，不用再按一次）
 const open4=()=>{if(!live())return;let g=null;const G=GC();
  try{const K=window.KEEP29;const L=(G&&G.KEEPS&&G.KEEPS.stamp)||[];const left=L.filter(x=>!(K&&K.has('stamp',x[0])));if(G&&left.length)g=G.give('stamp',left[Math.floor(Math.random()*left.length)][0])}catch(e){console.log('pm32 gift',e)}
  const o=st();o.vd=td();const i=o.q.indexOf(p);if(i>=0)o.q.splice(i,1);sv();if(!g){try{S.wallet+=1;save();renderBar()}catch(e){}}
  pnl.innerHTML=`<div class="pm32got"><span class="pm32gi">${g?g.svg:(()=>{try{return art('💎')}catch(e){return ''}})()}</span><span>${g?`<small>收藏櫃新收藏</small><b>${esc(g.name)}</b>`:'<b>送你一顆寶石！</b>'}</span></div><div class="pm32vbt"><button type="button" class="btn" id="pm32thx">${from==='home29'?'回我的家':'回遊樂園'}</button></div>`;
  try{burstEl(pnl.querySelector('.pm32gi'),14)}catch(e){}fig.onclick();sayL([g?OLD.keep:OLD.gem1,OLD.bye]);document.getElementById('pm32thx').onclick=()=>{snd('pop');back()}};
 setTimeout(s1,RM()?0:300)};
// 明信片（800×520）：左邊朋友家的牆（壁紙、畫框裡是她的畫、小盆栽、朋友站在旁邊）；右邊郵票、郵戳、幾個字
function postcard(p,d,img){const u=uid('pc');const b=inner(body(p.who,'wave'))||inner(body(p.who,'stand'));
 return `<svg viewBox="0 0 800 520" class="pm32pcsvg" aria-hidden="true"><defs><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3E0"/><stop offset="1" stop-color="#FFE2C4"/></linearGradient>
 <linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C27A"/><stop offset="1" stop-color="#C8904A"/></linearGradient><linearGradient id="${u}fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8B884"/><stop offset="1" stop-color="#C89060"/></linearGradient>
 <clipPath id="${u}c"><rect x="24" y="24" width="440" height="472" rx="16"/></clipPath><clipPath id="${u}i"><rect x="150" y="96" width="176" height="176" rx="4"/></clipPath></defs>
 <rect x="8" y="12" width="784" height="500" rx="26" fill="#3A2A5A" opacity=".18"/><rect x="4" y="4" width="784" height="500" rx="26" fill="#FFFDF6"/>
 <g clip-path="url(#${u}c)"><rect x="24" y="24" width="440" height="472" fill="url(#${u}w)"/>
  ${Array.from({length:9},(_,i)=>`<path d="M${44+i*50} 24 V380" stroke="#FFD6C0" stroke-width="10" opacity=".55"/>`).join('')}${Array.from({length:8},(_,i)=>`<circle cx="${69+i*50}" cy="${60+(i%2)*40}" r="5" fill="#FFC2D4" opacity=".7"/>`).join('')}
  <rect x="24" y="380" width="440" height="12" fill="#E8C090"/><rect x="24" y="392" width="440" height="104" fill="url(#${u}fl)"/>${[0,1,2,3].map(i=>`<path d="M24 ${410+i*24} H464" stroke="#B88050" stroke-width="2" opacity=".35"/>`).join('')}
  <rect x="134" y="80" width="208" height="208" rx="10" fill="#3A2A5A" opacity=".18" transform="translate(4 6)"/><rect x="134" y="80" width="208" height="208" rx="10" fill="url(#${u}f)"/><rect x="146" y="92" width="184" height="184" rx="5" fill="#FFFFFF"/>
  ${img?`<image href="${img}" x="150" y="96" width="176" height="176" preserveAspectRatio="xMidYMid slice" clip-path="url(#${u}i)"/>`:''}
  <path d="M238 80 L238 52 M222 52 H254" stroke="#B88050" stroke-width="4" stroke-linecap="round"/><circle cx="238" cy="50" r="7" fill="#FF8FB8"/>
  <path d="M146 98 L190 98 L146 142Z" fill="#FFFFFF" opacity=".35"/>
  <g><path d="M60 380 L52 330 H108 L100 380Z" fill="#FF9F7A"/><rect x="48" y="322" width="64" height="12" rx="5" fill="#FFB89A"/><path d="M80 324 Q62 300 52 282 Q70 286 80 306 Q86 278 104 270 Q100 296 82 324Z" fill="#6FCB7A"/><circle cx="56" cy="278" r="9" fill="#FFD24D"/></g>
  ${b?`<ellipse cx="392" cy="452" rx="56" ry="10" fill="#3A2A5A" opacity=".18"/><svg x="318" y="268" width="150" height="190" viewBox="${b.vb}" preserveAspectRatio="xMidYMax meet">${b.body}</svg>`:''}
  <path d="M424 120 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2Z" fill="#FFE27A"/><path d="M86 150 Q96 140 104 150 Q96 162 86 150Z" fill="#FF8FB8"/></g>
 <path d="M500 50 V470" stroke="#E8DCF4" stroke-width="3" stroke-dasharray="10 10"/>
 <g transform="translate(652 40)"><rect width="110" height="128" rx="6" fill="#FFFFFF" stroke="#F4C2D4" stroke-width="4" stroke-dasharray="8 6"/><rect x="12" y="12" width="86" height="104" rx="4" fill="#FFE3EE"/>
  <path d="M55 92 Q26 72 30 52 Q34 38 48 42 Q53 44 55 50 Q57 44 62 42 Q76 38 80 52 Q84 72 55 92Z" fill="#FF6F9E"/><ellipse cx="44" cy="52" rx="6" ry="3" fill="#FFFFFF" opacity=".6"/></g>
 <g transform="translate(560 120)" opacity=".55"><circle r="46" fill="none" stroke="#9A86C8" stroke-width="4"/><circle r="34" fill="none" stroke="#9A86C8" stroke-width="2.4"/><path d="M-30 -4 Q0 -18 30 -4 M-30 8 Q0 -6 30 8" stroke="#9A86C8" stroke-width="3" fill="none"/></g>
 <text x="540" y="262" font-size="34" fill="#5A3E9A" style="font-family:var(--cjk,inherit)">謝謝你的畫！</text>
 <text x="534" y="318" font-size="27" fill="#6A5A8A" style="font-family:var(--cjk,inherit)">我把它掛在牆上，</text>
 <text x="534" y="366" font-size="27" fill="#6A5A8A" style="font-family:var(--cjk,inherit)">每天都看得到。</text>
 <path d="M540 400 H760 M540 444 H760" stroke="#E8DCF4" stroke-width="3"/>
 <text x="760" y="434" font-size="30" fill="#5A3E9A" text-anchor="end" style="font-family:var(--cjk,inherit)">${esc(ht(d.name||'好朋友'))}</text></svg>`}

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n32j1-post';css.textContent=`
.pm32opt{position:relative}.pm32tmr{position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:10px;background:#FFE27A;color:#5A3E9A;font-size:14px}
.pm32pick{position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box;background:rgba(20,16,60,.45)}
.pm32pc{width:min(720px,100%);max-height:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:24px;background:linear-gradient(170deg,#4A3A9A,#2E2470);color:#fff;box-shadow:0 0 0 3px #FFE27A,0 8px 0 rgba(0,0,0,.25)}
.pm32ph b{font-weight:400;font-size:22px}
.pm32grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;overflow:auto;min-height:0;padding:4px}
.pm32pi{aspect-ratio:1;padding:6px;border:4px solid transparent;border-radius:16px;background:#FFFFFF;cursor:pointer}
.pm32pi img{width:100%;height:100%;object-fit:cover;border-radius:8px;display:block}
.pm32pi.sel{border-color:#FFD24D;box-shadow:0 0 0 3px rgba(255,210,77,.5)}
.pm32fr{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;overflow:auto;min-height:0;padding:4px}
.pm32fr.n1,.pm32fr.n2{grid-template-columns:repeat(2,minmax(0,200px));justify-content:center}
.pm32fi{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px 8px;border:4px solid transparent;border-radius:18px;background:#FFFFFF;color:#3A2A55;font:inherit;cursor:pointer;min-height:44px}
.pm32fi .pm32fig{width:min(120px,100%)}.pm32fi b{font-weight:400;font-size:18px}.pm32fi.sel{border-color:#FFD24D;box-shadow:0 0 0 3px rgba(255,210,77,.5)}
.pm32row{display:flex;gap:12px;justify-content:center}.pm32row .btn,.pm32row .btn2{min-height:52px;min-width:7em}
.pm32fig{position:relative;display:block;aspect-ratio:1}.pm32fig>span{position:absolute;inset:0;display:block}.pm32fig svg{width:100%;height:100%;display:block}
.pm32fig>.p2{opacity:0}
.pm32fig.wave.pm32swap>.p1{animation:pm32a .8s steps(1) infinite}.pm32fig.wave.pm32swap>.p2{animation:pm32b .8s steps(1) infinite}
@keyframes pm32a{0%{opacity:0}50%{opacity:1}}@keyframes pm32b{0%{opacity:1}50%{opacity:0}}
.pm32frame{display:block;padding:4%;background:linear-gradient(170deg,#F2C27A,#C8904A);border-radius:6px;box-shadow:0 3px 0 rgba(0,0,0,.18)}
.pm32frame img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border:3px solid #FFF;border-radius:2px;box-sizing:border-box}
.postgame .pph.pm32home .ppres{display:none}
.pm32side{position:absolute;left:-24%;bottom:-3%;width:58%;z-index:2;pointer-events:none}
.pm32heart{position:absolute;left:50%;top:-6%;transform:translateX(-50%);color:#FF6F9E;font-size:clamp(18px,3vw,30px);text-shadow:0 2px 0 #fff;pointer-events:none;animation:pm32hb 1.2s ease-in-out infinite}
@keyframes pm32hb{50%{transform:translate(-50%,-5px)}}
.pm32cu{position:fixed;inset:0;z-index:46;overflow:hidden;display:flex;flex-direction:column;align-items:center;background:#BFE6FF;--f:min(56vh,35vw)}
.pm32cu>svg{position:absolute;inset:0;width:100%;height:100%}.pm32wc{animation:pm32wc 14s ease-in-out infinite alternate}@keyframes pm32wc{to{transform:translateX(-46px)}}
.pm32ct{position:relative;z-index:3;margin:max(14px,env(safe-area-inset-top)) 12px 0;padding:8px 22px;border-radius:22px;background:rgba(255,253,246,.96);color:#3A2A55;font-size:clamp(18px,2.6vw,26px);line-height:1.35;text-align:center;box-shadow:0 4px 0 rgba(40,30,80,.16)}
.pm32cs{position:absolute;left:0;right:0;top:0;bottom:5%;z-index:2}
.pm32cf{position:absolute;left:calc(50% - var(--f)*1.12);bottom:0;width:var(--f);aspect-ratio:1;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s ease}
.pm32cf .pm32fig{width:100%}.pm32cj,.pm32vj{display:block}.pm32sh{position:absolute;left:22%;right:22%;bottom:-1%;height:7%;border-radius:50%;background:rgba(58,42,90,.18)}
.pm32ch{position:absolute;left:calc(50% + var(--f)*.4);bottom:-1%;width:calc(var(--f)*.72);transition:transform .45s ease}.pm32ch svg{position:relative;width:100%;height:auto;display:block}
.pm32cp{position:absolute;left:calc(50% - var(--f)*.3);bottom:calc(var(--f)*.1);width:calc(var(--f)*.66);padding:0;border:0;background:none;cursor:pointer;transform:rotate(5deg);filter:drop-shadow(0 6px 8px rgba(40,30,80,.25));z-index:3;-webkit-tap-highlight-color:transparent}.pm32cp .pm32frame{border-radius:10px}.pm32cp img{border-width:6px}
.pm32cu.hop .pm32cj{animation:pm32jp .42s ease-in-out 3}@keyframes pm32jp{0%,100%{transform:translateY(0)}45%{transform:translateY(-13%)}}
.pm32cu.hug .pm32cf{transform:translateX(calc(var(--f)*.6)) rotate(7deg);z-index:4}.pm32cu.hug .pm32ch{transform:translateX(calc(var(--f)*-.06)) rotate(-5deg)}.pm32cu.hug .pm32cp{opacity:0}.pm32cp{transition:opacity .25s}
.pm32cu.sway .pm32cj{animation:pm32sw .5s ease-in-out 3}@keyframes pm32sw{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.pm32cp.wg{animation:pm32wg .5s ease-in-out}@keyframes pm32wg{0%,100%{transform:rotate(5deg)}30%{transform:rotate(-3deg)}65%{transform:rotate(9deg)}}
.pm32hf{position:absolute;z-index:5;font-style:normal;font-size:clamp(22px,4vw,40px);pointer-events:none;opacity:0;animation:pm32hf 1.5s ease-out both}@keyframes pm32hf{0%{opacity:0;transform:translateY(10px)}20%{opacity:1}100%{opacity:0;transform:translateY(-110px)}}
.pm32cha{position:absolute;left:calc(50% - var(--f)*.72);bottom:calc(var(--f)*.04);width:calc(var(--f)*.2);z-index:4;pointer-events:none;opacity:0;animation:pm32ha 1.3s ease-in-out 3.2s infinite}.pm32cha svg{width:100%;height:auto;display:block}.pm32cha.off{display:none}@keyframes pm32ha{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:1;transform:translateY(-12px)}}
.pm32cg{position:absolute!important;right:max(18px,2.5vw);bottom:max(18px,env(safe-area-inset-bottom));z-index:6;min-height:60px;min-width:7.5em;font-size:22px}.pm32cg[hidden]{display:none}
@media (orientation:portrait){.pm32cu{--f:min(38vh,52vw)}.pm32cs{bottom:15%}.pm32cf{left:3%}.pm32ch{left:auto;right:3%;width:calc(var(--f)*.76)}.pm32cp{left:50%;margin-left:calc(var(--f)*-.5);width:var(--f);bottom:calc(var(--f)*1.14)}.pm32cha{left:calc(3% + var(--f)*.4)}.pm32cu.hug .pm32cf{transform:translateX(calc(var(--f)*.28)) rotate(7deg)}.pm32cu.hug .pm32cp{opacity:1}.pm32cg{left:0;right:0;margin:0 auto;width:min(70vw,320px)}}
@media (orientation:landscape) and (max-height:500px){.pm32cu{--f:min(60vh,34vw)}.pm32ct{margin-top:6px;padding:4px 16px;font-size:17px}.pm32cg{min-height:48px;font-size:18px;min-width:6em}.pm32cs{bottom:3%}}
.pm32cu.calm .pm32cj,.pm32cu.calm .pm32cha,.pm32cu.calm .pm32wc,.pm32cu.calm .pm32cp{animation:none!important}.pm32cu.calm .pm32cha{opacity:1}
.pm32end{display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 0 2px;padding:6px 10px;border-radius:16px;background:#FFF3F8;color:#5A3E9A;font-size:16px;text-align:left}
.pm32end .pm32ef{width:54px;flex:none}.pm32end .pm32frame{width:46px;flex:none}.pm32end .pm32et{line-height:1.35}
.pm32pcard{position:relative;display:block;width:100%;height:100%}.pm32pcard .pm32fig{position:absolute;left:4%;bottom:0;width:70%}.pm32pcard .pm32frame.mini{position:absolute;right:2%;top:8%;width:42%;transform:rotate(8deg)}
.pm32v{display:flex;flex-direction:column;height:100%;gap:6px;box-sizing:border-box;min-height:0}
.pm32vs{position:relative;flex:1 1 auto;min-height:200px;margin:0 10px;border-radius:22px;overflow:hidden}
.pm32vbg{position:absolute;inset:0;width:100%;height:100%}
.pm32vf{position:absolute;left:7%;bottom:3%;width:min(30%,46vh,300px);z-index:3;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.pm32vf.hop .pm32vj{animation:pm32jp .42s ease-in-out 3}
.pm32vf .pm32fig{width:100%}
.pm32vf.walk{animation:pm32walk 1.4s ease-out both}
@keyframes pm32walk{from{transform:translateX(-120%)}to{transform:none}}
/* 謝謝卡：從朋友手邊拖到牆上發亮的圓圈；貼好以後放大一點掛在牆上 */
.pm32vs{--cw:min(40%,62vh,470px)}.pm32tg{position:absolute;left:50%;top:32%;width:min(24%,190px);aspect-ratio:1;transform:translate(-50%,-50%);z-index:2;pointer-events:none}.pm32tg[hidden]{display:none}
.pm32tg i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,rgba(255,243,160,.95),rgba(255,233,120,.35) 70%);border:5px dashed #FFFFFF;box-sizing:border-box;box-shadow:0 0 22px 8px rgba(255,233,120,.8);animation:pm32tg 1.1s ease-in-out infinite alternate}@keyframes pm32tg{from{opacity:.55}to{opacity:1}}
.pm32cd{position:absolute;left:47%;top:76%;width:calc(var(--cw)*.72);transform:translate(-50%,-50%);z-index:4;cursor:grab;touch-action:none;filter:drop-shadow(0 5px 6px rgba(40,30,80,.25));transition:left .45s ease,top .45s ease,width .45s ease}.pm32cd[hidden]{display:none}.pm32cd svg{display:block;width:100%;height:auto;max-height:none;pointer-events:none}
.pm32cd.drag{cursor:grabbing;transition:none}.pm32cd.in{animation:pm32ci .6s ease-out both}@keyframes pm32ci{from{opacity:0;left:22%}}.pm32cd.hint{animation:pm32ch 1.2s ease-in-out infinite}@keyframes pm32ch{0%,100%{margin-top:0}50%{margin-top:-14px}}
.pm32cd.on{left:50%;top:37%;width:var(--cw);cursor:default}
.pm32vs.calm .pm32tg i,.pm32vs.calm .pm32cd,.pm32vs.calm .pm32vj,.pm32vs.calm .pm32wc{animation:none!important;transition:none}
.pm32vme{position:absolute;right:8%;bottom:2%;width:min(22%,34vh,220px);z-index:2}.pm32vme svg{width:100%;height:auto;display:block}
.pm32vp{flex:0 0 auto;margin:0 10px 8px;padding:10px 14px;border-radius:20px;background:#FFFDF6;color:#3A2A55;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;min-height:64px;box-shadow:0 4px 0 rgba(40,30,80,.15)}
.pm32vt{margin:0;font-size:clamp(17px,2.4vw,22px);line-height:1.4;flex:1 1 260px;text-align:center}
.pm32vbt{display:flex;gap:10px;justify-content:center}.pm32vbt .btn,.pm32vbt .btn2{min-height:52px;min-width:7em}
.pm32gift{width:84px;height:84px;padding:0;border:0;background:none;cursor:pointer;animation:pm32hb2 1.4s ease-in-out infinite}.pm32gift svg{width:100%;height:100%}
@keyframes pm32hb2{50%{transform:translateY(-6px)}}
.pm32got{display:flex;align-items:center;gap:10px}.pm32gi{width:72px;height:72px;flex:none}.pm32gi svg{width:100%;height:100%;display:block}.pm32got small{display:block;font-size:14px;color:#6A5A8A}.pm32got b{font-weight:400;font-size:20px}
.pm32pcov{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box;background:rgba(30,20,70,.45)}
.pm32post{display:flex;flex-direction:column;align-items:center;gap:8px;width:min(720px,100%);max-height:100%}
.pm32pcsvg{width:100%;height:auto;max-height:calc(100% - 64px);display:block}
.pm32post .btn{min-height:52px;min-width:8em}
@media (orientation:landscape) and (max-height:500px){.pm32vs{min-height:120px}.pm32vp{padding:6px 10px;min-height:52px}.pm32vf{width:min(22%,170px)}.pm32vme{width:min(16%,120px)}.pm32vs{--cw:min(40%,56vh)}.pm32ph b{font-size:18px}.pm32grid{grid-template-columns:repeat(auto-fill,minmax(84px,1fr))}.pm32fr{grid-template-columns:repeat(6,1fr)}.pm32fi .pm32fig{width:min(84px,100%)}.pm32fi b{font-size:15px}.pm32pc{padding:8px 10px;gap:6px}.pm32row .btn,.pm32row .btn2{min-height:46px}}
@media (max-width:500px){.pm32fr{grid-template-columns:repeat(2,1fr)}.pm32grid{grid-template-columns:repeat(3,1fr)}}
/* 手機橫放：說話和禮物放右邊一欄，左邊整個高度給朋友和牆 */
@media (orientation:landscape) and (max-height:500px){.pm32v{display:grid;grid-template-columns:minmax(0,1fr) 204px;grid-template-rows:minmax(0,1fr);gap:0}.pm32v .phead{position:absolute;left:0;top:0;right:0;height:0;min-height:0;margin:0;padding:0;overflow:visible}.pm32v .phead .gtitle,.pm32v .phead .phsp{display:none}.pm32v .pm32vs{grid-column:1;grid-row:1;min-height:0;margin:14px 6px 8px 8px}.pm32v .pm32vp{grid-column:2;grid-row:1;align-self:center;margin:0 8px 0 0;flex-direction:column;flex-wrap:nowrap;padding:12px 10px}.pm32v .pm32vt{flex:none;font-size:17px}.pm32v .pm32got{flex-direction:column;text-align:center;gap:4px}.pm32v .pm32vbt{width:100%}.pm32v .pm32vbt .btn{width:100%;min-width:0;min-height:48px;font-size:17px;padding:4px 6px;letter-spacing:.04em;box-sizing:border-box}.pm32v .pm32vf{width:min(28%,40vh)}.pm32v .pm32vme{width:min(20%,30vh)}}
@media (orientation:portrait){.pm32vf{width:min(42%,300px);left:4%}.pm32vme{width:min(32%,230px);right:4%}.pm32vs{--cw:min(88%,560px)}.pm32tg{top:26%;width:min(34%,190px)}.pm32cd{top:60%;width:calc(var(--cw)*.62)}.pm32cd.on{top:28%}}
@media (prefers-reduced-motion:reduce){.pm32fig>span,.pm32heart,.pm32gift,.pm32vf.walk{animation:none!important}}
body.lite .pm32fig>span,body.lite .pm32heart,body.lite .pm32gift{animation:none!important}`;document.head.appendChild(css);
window.__PM32={PL,PM,st,pending,friends,letterSVG,postcard,cardPic};
}catch(e){console.log('n32j1_post',e)}}).toString()+')()')})();
