/* ================= 3.4 願望星（n36a_wish.js）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 家長 12/28～12/29 定案：爸媽在家長專區送（好好吃飯、不挑食、有禮貌、好好說話、收玩具、準時刷牙、睡覺；12/29 19:07 再加勇敢、幫忙做家事、和別人分享），掛在房間看得到；也可以用 10 顆大寶石換一顆金色的。
 *  - 每位小朋友一份：V2.wish36={l:[[顏色,'月/日']…最近 60 顆], n:總共幾顆, c:{顏色:各幾顆}, q:[還沒飛進房間的], d:今天日期, k:今天送了幾顆}。送了不收回、沒有扣掉的功能。
 *  - 爸媽一天最多送 3 顆，可以一次選好幾件事，送出以前再確認一次（12/30）；金色的不算在裡面。
 *  - 孩子下次進房間：星星從窗戶飛進來掛好，說「叮！有人送你一顆願望星！」＋是哪一件事。每 10 顆窗外多一個星座。
 *  - 收藏櫃（n29e_home.js）第一格「願望星」：每一種拿了幾顆、拿到哪些星座；點了會說是因為哪一件事。資料由 WISH36.cab() 給，不存進 KEEP29。
 *  - 圖：B34 的 WISHART36（star、room、constel）；還沒有就用這裡簡單的星星，不會壞。
 * window.WISH36={list(),count(),pend(),give(c),left(),gold(),openParent(),NAMES}。台詞 lines/W36_wish.tsv。window.__w36off=1 整個關掉。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(window.__w36off||typeof SCREENS==='undefined')return;
const T={in:'叮！有人送你一顆願望星！',y:'黃色願望星，是因為你好好吃飯。',g:'綠色願望星，是因為每樣菜你都吃一口。',p:'粉紅色願望星，是因為你很有禮貌。',b:'藍色願望星，是因為你好好說話。',o:'橘色願望星，是因為你自己收玩具。',v:'紫色願望星，是因為你準時刷牙、睡覺。',r:'紅色願望星，是因為你很勇敢。',w:'白色願望星，是因為你幫忙做家事。',n:'彩虹願望星，是因為你和別人分享。',gold:'金色願望星，是你自己存寶石換來的。',cab:'你的願望星，都會收在這裡！',
 hang:'掛在房間裡，一閃一閃的，好漂亮！',ten:'十顆願望星，連成一個新的星座！',q:'十顆大寶石，換一顆金色願望星，好嗎？',few:'大寶石還不夠，慢慢存就可以了。'};
const CON=['小船座','風箏座','小傘座','鯨魚座','茶壺座','蝴蝶座','火車座','皇冠座'];
const WHY={y:'好好吃飯',g:'不挑食',p:'有禮貌',b:'好好說話、不吵鬧',o:'自己收玩具',v:'準時刷牙、睡覺',r:'勇敢',w:'幫忙做家事',n:'和別人分享'};
const CN={y:'黃色',g:'綠色',p:'粉紅',b:'藍色',o:'橘色',v:'紫色',r:'紅色',w:'白色',n:'彩虹',gold:'金色'};
const COL={y:['#FFF0A8','#FFC83A','#C98A10'],g:['#D2F5C0','#6CC86A','#2F8A42'],p:['#FFD8E8','#FF8FB8','#C84A80'],b:['#CFE8FF','#5FA8F0','#2A68B8'],o:['#FFDDBB','#FF9A48','#C2601A'],v:['#E6D8FF','#A07AE8','#6040B0'],r:['#FFD0CC','#F0605A','#A82424'],w:['#FFFFFF','#DCE4F8','#8492BE'],n:['#FFE0F0','#B9A0FF','#7E5CC4'],gold:['#FFFBE0','#FFD24D','#B8860B']};
const KEY=['y','g','p','b','o','v','r','w','n'],DAYMAX=3,KEEP=60,HANG=12;
const esc=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const day=()=>new Date(Date.now()+8*3600e3).toISOString().slice(0,10);
const md=()=>{const d=new Date();return `${d.getMonth()+1}/${d.getDate()}`};
const st=()=>{let o=V2.wish36;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.wish36={l:[],n:0,q:[],d:'',k:0};if(!Array.isArray(o.l))o.l=[];if(!Array.isArray(o.q))o.q=[];if(!(+o.n>=0))o.n=o.l.length;if(!o.c||typeof o.c!=='object'||Array.isArray(o.c)){o.c={};o.l.forEach(x=>{if(x&&x[0])o.c[x[0]]=(o.c[x[0]]||0)+1})}if(o.d!==day()){o.d=day();o.k=0}return o};
const sv=()=>{try{save()}catch(e){}try{save2()}catch(e){}};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const sayR=p=>{try{hush()}catch(e){}try{return Promise.resolve(say(p.filter(Boolean)))}catch(e){return Promise.resolve()}};
const W=ms=>new Promise(r=>setTimeout(r,ms));
let gk=0;const star=(c,a='',pic=0)=>{try{if(window.WISHART36&&WISHART36.star){const s=WISHART36.star(c,{lit:0,plain:pic?0:1});if(s)return s}}catch(e){}
 const C=COL[c]||COL.y,g='w36g'+(++gk).toString(36);return `<svg viewBox="0 0 100 100" ${a} aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset="1" stop-color="${C[1]}"/></linearGradient></defs><path d="M50 8 Q55 8 58 16 L66 33 Q68 37 73 38 L90 41 Q99 43 93 51 L81 63 Q78 66 79 71 L82 88 Q83 97 74 93 L55 84 Q50 82 45 84 L26 93 Q17 97 18 88 L21 71 Q22 66 19 63 L7 51 Q1 43 10 41 L27 38 Q32 37 34 33 L42 16 Q45 8 50 8Z" fill="url(#${g})"/><ellipse cx="40" cy="36" rx="9" ry="5" fill="#fff" opacity=".6" transform="rotate(-30 40 36)"/></svg>`};
const night=()=>{try{if(window.TOD36&&TOD36.phase)return TOD36.phase()==='night'}catch(e){}const h=new Date().getHours();return h<5||h>=18};
const W36=window.WISH36={T,WHY,KEY,CON,DAYMAX,star,
 list:()=>st().l.slice(),count:()=>+st().n||0,pend:()=>st().q.slice(),left:()=>Math.max(0,DAYMAX-(+st().k||0)),
 give(c){if(!WHY[c]||W36.left()<=0)return false;const o=st();o.q.push([c,md()]);o.k=(+o.k||0)+1;sv();return true},
 gold(){const o=st();o.q.push(['gold',md()]);sv();return true},
 /* 收藏櫃：每一種幾顆、拿到的星座 */
 cab(){const o=st(),L=[];KEY.concat('gold').forEach(k=>{const n=+o.c[k]||0;if(n>0)L.push({cat:'wish36',id:k,name:`${CN[k]} ${n} 顆`,svg:star(k,'',1),t:'',fresh:false})});
  const nc=Math.min(CON.length,Math.floor((+o.n||0)/10));for(let i=0;i<nc;i++){let s='';try{s=window.WISHART36&&WISHART36.constel?WISHART36.constel(i,{night:true}):''}catch(e){}if(s)L.push({cat:'wish36',id:'c'+i,name:CON[i],svg:`<svg viewBox="0 0 124 124" aria-hidden="true"><rect x="3" y="3" width="118" height="118" rx="26" fill="#2B2570"/><rect x="7" y="7" width="110" height="110" rx="22" fill="none" stroke="#6E62C8" stroke-width="2"/>${s.replace('<svg ','<svg x="6" y="20" width="112" height="84" ')}</svg>`,t:'',fresh:false})}return L},
 cabTap(id){const m=/^c(\d)$/.exec(id);sayR([m?CON[+m[1]]+'！':T[id]||T.hang])},cabNone(){sayR([T.cab])}};
/* ---------- 房間：掛起來 ---------- */
const scene=()=>document.querySelector('#screen .rscene2');
// 沒有 B34 的圖時：12 個位置（場景寬高的百分比），避開窗戶、床、主角的頭
const POS=[[33,17],[38,10],[43,20],[48,12],[53,18],[58,9],[62,16],[29,9],[45,7],[55,25],[36,25],[65,8]];
const fallback=(L)=>{let h='';L.forEach(([c],i)=>{const [x,y]=POS[i];h+=`<i class="w36s" data-i="${i}" style="left:${x}%;height:${y}%;animation-delay:${(i*.37%2).toFixed(2)}s"><b></b><span role="button" tabindex="0" data-c="${c}" aria-label="願望星">${star(c)}</span></i>`});return h};
function mount(){const sc=scene();if(!sc)return null;let la=sc.querySelector('.w36l');if(!la){la=document.createElement('div');la.className='w36l';sc.appendChild(la)}
 const L=st().l.slice(-HANG),nt=night();la.classList.toggle('nt',nt);la.classList.toggle('calm',RM());let h='';try{if(window.WISHART36&&WISHART36.room)h=WISHART36.room(L.map(x=>x[0]),{night:nt,calm:RM()})||''}catch(e){console.log('w36 room',e)}
 la.innerHTML=h||fallback(L);if(h)la.querySelectorAll('.w36h[data-k]').forEach(g=>{g.dataset.c=g.dataset.k;g.setAttribute('role','button');g.setAttribute('aria-label','願望星')});
 const nC=Math.floor((+st().n||0)/10);if(nC>0){try{if(window.WISHART36&&WISHART36.constel){const s=WISHART36.constel((nC-1)%CON.length,{night:nt});if(s){const d=document.createElement('div');d.className='w36c';d.innerHTML=s;d.dataset.n=(nC-1)%CON.length;const w=WISHART36.WIN;if(w){d.style.left=w.x/8+'%';d.style.top=w.y/4+'%';d.style.width=w.w/8+'%';d.style.height=w.h/4+'%'}la.appendChild(d)}}}catch(e){}}
 return la}
function tap(ev){const t=ev.target.closest&&ev.target.closest('.w36l [data-c],.w36c');if(!t)return;ev.stopPropagation();ev.preventDefault();try{sfx('pop')}catch(e){}
 if(t.classList.contains('w36c'))return sayR([CON[+t.dataset.n]+'！']);t.classList.remove('tp');void t.offsetWidth;t.classList.add('tp');sayR([T[t.dataset.c]||T.hang])}
document.addEventListener('click',tap,true);
let busy=false;
async function arrive(){if(busy||!st().q.length||S.screen!=='room')return;const sc=scene();if(!sc)return;if(document.querySelector('#screen .overlay')){setTimeout(arrive,1500);return}busy=true;
 try{const n0=+st().n||0;const q=st().q.slice(0,3);   // 一顆一顆拿：存進去的同時才從等待的清單拿掉，中途離開或關掉都不會少
  for(let i=0;i<q.length&&S.screen==='room';i++){const o=st();if(!o.q.length)break;q[i]=o.q.shift();o.l.push(q[i]);if(o.l.length>KEEP)o.l=o.l.slice(-KEEP);o.n=(+o.n||0)+1;o.c[q[i][0]]=(+o.c[q[i][0]]||0)+1;sv();const la=mount();if(!la)break;
   const all=[...la.querySelectorAll('[data-c]')].filter(e=>!e.classList.contains('w36c'));const me=all[all.length-1];
   if(me){const r=me.getBoundingClientRect(),v=sc.getBoundingClientRect();const wx=v.left+v.width*.78,wy=v.top+v.height*.24;const fly=document.createElement('div');fly.className='w36fly';fly.innerHTML=star(q[i][0]);const z=Math.max(40,Math.min(r.width,120));if(me.ownerSVGElement)me.__top=r.bottom-z*1.1;fly.style.cssText=`left:${r.left}px;top:${me.__top||r.top}px;width:${z}px;height:${z}px`;document.body.appendChild(fly);me.style.opacity=0;
    try{sfx('gem')}catch(e){}const sp=sayR([i||q[i][0]==='gold'?null:T.in,{pause:200},T[q[i][0]]].filter(Boolean));
    if(RM()){await W(200)}else{try{await fly.animate([{transform:`translate(${wx-r.left}px,${wy-(me.__top||r.top)}px) rotate(-40deg)`,opacity:0},{transform:`translate(${(wx-r.left)*.72}px,${(wy-r.top)*.4-40}px) rotate(20deg)`,opacity:1,offset:.35},{transform:'translate(0,0) rotate(0)',opacity:1}],{duration:1700,easing:'cubic-bezier(.4,.1,.3,1)'}).finished}catch(e){await W(300)}}
    me.style.opacity='';fly.remove();try{if(!RM()&&typeof burstEl==='function')burstEl(me,14)}catch(e){}await Promise.race([sp,W(9000)])}
   if(S.screen!=='room')break}
  if(S.screen==='room'){const c0=Math.floor(n0/10),c1=Math.floor((+st().n||0)/10);mount();if(c1>c0)await sayR([T.ten,{pause:200},CON[(c1-1)%CON.length]+'！']);else if(n0===0)await sayR([T.hang])}
 }catch(e){console.log('w36 arrive',e)}busy=false;if(st().q.length)setTimeout(arrive,600)}
{const _r=SCREENS.room;if(typeof _r==='function'){const f=function(){const r=_r.apply(this,arguments);try{mount();setTimeout(()=>{try{if(S.screen==='room'){if(!scene()?.querySelector('.w36l'))mount();arrive()}}catch(e){}},1200)}catch(e){console.log('w36 mount',e)}return r};Object.assign(f,_r);SCREENS.room=f}}
/* ---------- 遊樂園大門、我的家：有星星在等的小牌子（點了去房間） ---------- */
const notePos=b=>{try{if(!b.isConnected)return;b.classList.remove('sm');b.style.right=b.style.top='';const c=document.querySelector('#screen .rvchip'),g=document.querySelector('#screen .gzc');if(S.screen!=='park'||!c||!g)return;const r=b.getBoundingClientRect(),q=g.getBoundingClientRect(),k=c.getBoundingClientRect(),o=(b.offsetParent||document.body).getBoundingClientRect();if(!q.width||!k.width||r.left>=q.right+4||r.top>=q.bottom)return;b.classList.add('sm');b.style.right=Math.round(o.right-k.left+10)+'px';b.style.top=Math.round((k.top+k.bottom)/2-24-o.top)+'px'}catch(e){}};
addEventListener('resize',()=>setTimeout(()=>{const b=document.querySelector('#screen .w36n');if(b)notePos(b)},260));
function note(){document.querySelectorAll('.w36n').forEach(x=>x.remove());const n=st().q.length;if(!n)return;const h=document.getElementById('screen');if(!h)return;const b=document.createElement('button');b.type='button';b.className='w36n';b.setAttribute('aria-label',`有 ${n} 顆願望星在房間等你`);b.innerHTML=star(st().q[0][0])+(n>1?`<b>${n}</b>`:'');b.onclick=()=>{try{sfx('pop')}catch(e){}b.remove();S.from=S.screen==='home29'?'home29':'park';go('room')};h.appendChild(b);[0,300,1000].forEach(t=>setTimeout(()=>notePos(b),t))}
['park','home29'].forEach(k=>{const _s=SCREENS[k];if(typeof _s!=='function')return;const f=function(){const r=_s.apply(this,arguments);setTimeout(()=>{try{if(S.screen===k)note()}catch(e){}},350);return r};Object.assign(f,_s);SCREENS[k]=f});
/* ---------- 10 顆大寶石換一顆金色的（寶石袋、咚咚旁邊的「用大寶石換」） ---------- */
try{if(window.BIG31)BIG31.SHOP.wish36={id:'wish36',grp:'home',cost:10,name:'金色願望星',kind:'wish',need:T.few,ask:T.q,yay:T.gold,art:()=>star('gold'),owned:()=>false,give(){W36.gold()}}}catch(e){}
/* ---------- 家長專區：送願望星 ---------- */
/* 12/30 家長：可以一次選好幾件事，送出以前再確認一次 */
const lab=k=>WHY[k].split('、').map((x,i,A)=>`<i>${x}${i<A.length-1?'、':''}</i>`).join('');   // 長的名字固定在頓號後面換行（iPhone 不會自己在頓號斷行，字會跑出框）
const CK='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5 L10 17.500 L19.500 7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
W36.openParent=function(){const nm=(()=>{try{return (S.name||'').trim()}catch(e){return ''}})();const L=st().q.concat(st().l.slice().reverse()).slice(0,6);const sel=[];
 const ov=overlay(screen,`<div class="card left w36p"><h2>送願望星</h2><p class="w36t"></p><p class="small w36h">選孩子今天做到的事，可以一次選好幾個。</p>
  <div class="w36g">${KEY.map(k=>`<button class="w36b" type="button" data-c="${k}" aria-pressed="false" aria-label="${WHY[k]}"><em>${CK}</em><span>${star(k,'',1)}</span><b>${lab(k)}</b></button>`).join('')}</div>
  <div class="w36rr"><span class="lab">最近送的</span><p class="w36r">${L.length?L.map(([c,d])=>`<span>${star(c)}<small>${d||''}</small></span>`).join(''):'<small>還沒有送過</small>'}</p></div>
  <p class="small w36q"><span class="sg36">目前總共 <b class="w36tot"></b> 顆。</span><span class="sg36">孩子也可以用 10 顆大寶石換一顆金色的。</span></p>
  <div class="row w36bt"><button class="btn2" id="w36hb" type="button">返回</button><button class="btn" id="w36go" type="button"></button></div></div>`);
 const tip=$('.w36t',ov),go=$('#w36go',ov);let tm=0;
 const upd=()=>{const n=W36.left(),m=sel.length;clearTimeout(tm);tip.classList.remove('no');tip.textContent=!n?'今天的 3 顆都送出了，明天再送':m?`選了 ${m} 顆，今天最多可以送 ${n} 顆`:`今天還可以送 ${n} 顆`;$('.w36tot',ov).textContent=W36.count()+st().q.length;
  $$('.w36b',ov).forEach(b=>{b.disabled=!n;b.setAttribute('aria-pressed',sel.includes(b.dataset.c))});go.disabled=!m;go.textContent=m?`送出 ${m} 顆`:n?'先選一個':'明天再送'};upd();
 $$('.w36b',ov).forEach(b=>b.onclick=()=>{const c=b.dataset.c,i=sel.indexOf(c);if(i>=0)sel.splice(i,1);else if(sel.length>=W36.left()){upd();tip.textContent=`今天最多再送 ${W36.left()} 顆，先取消一個再選`;tip.classList.remove('no');void tip.offsetWidth;tip.classList.add('no');tm=setTimeout(upd,2600);try{sfx('pop')}catch(e){}return}else sel.push(c);try{sfx('pop')}catch(e){}upd()});
 const ask=()=>{if(!sel.length||$('.w36ask',screen))return;const m=sel.length;const q=overlay(screen,`<div class="card w36ask" role="dialog" aria-label="確認送出"><h2>要送出這 ${m} 顆嗎？</h2><div class="w36al">${sel.map(k=>`<p><span>${star(k,'',1)}</span><b>${WHY[k]}</b></p>`).join('')}</div><p class="small w36am">${nm?esc(nm):'孩子'}下次打開房間，星星會飛進來掛好，告訴他是因為哪一件事。送出以後不能收回。</p><div class="row"><button class="btn2 w36no" type="button">再想想</button><button class="btn w36yes" type="button">送出</button></div></div>`);
  try{window.SEG36&&SEG36($('.w36am',q))}catch(e){}
  $('.w36no',q).onclick=()=>{try{sfx('pop')}catch(e){}q.remove()};
  $('.w36yes',q).onclick=()=>{const ok=sel.filter(c=>W36.give(c));q.remove();if(!ok.length){sel.length=0;upd();return}try{sfx('gem')}catch(e){}try{toast(`送出 ${ok.length} 顆願望星了`)}catch(e){}
   const r=$('.w36r',ov),e=r.querySelector(':scope>small');if(e)e.remove();ok.forEach(c=>r.insertAdjacentHTML('afterbegin',`<span>${star(c)}<small>${md()}</small></span>`));while(r.children.length>6)r.lastChild.remove();sel.length=0;upd()}};
 go.onclick=ask;try{if(window.SEG36)SEG36($('.w36h',ov))}catch(e){}
 $('#w36hb',ov).onclick=()=>{ov.remove();try{homeHub()}catch(e){}};return ov};
try{if(typeof homeHub==='function'){const _h=homeHub;homeHub=function(){const r=_h.apply(this,arguments);try{const ov=$$('.overlay').pop(),card=ov&&$('.card.hub',ov);if(card&&!$('.hrow[data-k="wish36"]',card)){const b=document.createElement('button');b.className='hrow';b.dataset.k='wish36';const n=W36.left();
   b.innerHTML=`<span class="hic">${star('y')}</span><span class="htx"><b>送願望星</b><small>${n?`今天還可以送 ${n} 顆`:'今天的都送出了'}・掛在孩子的房間</small></span><i>›</i>`;
   const x=$('#hubx',card);const put=()=>{const sec=$('.s8sec[data-sec="learn"]',card);if(!sec||b.parentNode===sec)return;const rs=[...sec.querySelectorAll('.hrow')];rs.length?rs[rs.length-1].after(b):sec.appendChild(b)};x?x.before(b):card.appendChild(b);put();setTimeout(put,0);setTimeout(put,60);b.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();W36.openParent()}}}catch(e){console.log('w36 hub',e)}return r};window.__homeHub=homeHub}}catch(e){console.log('w36 hub0',e)}
const css=document.createElement('style');css.id='w36css';css.textContent=`
.hub .hic>svg:not([width]){width:40px;height:40px;flex:none}
.w36l{position:absolute;inset:0;pointer-events:none;z-index:2}.w36l [data-c],.w36c{pointer-events:auto;cursor:pointer}
.w36s{position:absolute;top:0;width:0;transform-origin:50% 0;animation:w36sw 4.6s ease-in-out infinite alternate}.w36s>b{position:absolute;left:-.75px;top:0;bottom:0;width:1.5px;background:linear-gradient(#FFFFFF00,#E8D8F8)}.w36s>span{position:absolute;top:100%;left:0;width:max(44px,3.4vh);height:max(44px,3.4vh);transform:translate(-50%,-10%)}.w36s svg{width:100%;height:100%;display:block}
.w36l.nt .w36s svg{filter:drop-shadow(0 0 6px #FFF3B0)}.w36l.calm .w36s{animation:none}@keyframes w36sw{from{transform:rotate(-2.2deg)}to{transform:rotate(2.2deg)}}
.w36l .tp{animation:w36tp .5s ease-out}@keyframes w36tp{30%{filter:brightness(1.35) drop-shadow(0 0 10px #FFF3B0)}}
.w36c{position:absolute;left:71.3%;top:15.3%;width:13.9%;height:20.9%}.w36c svg{width:100%;height:100%}
.w36fly{position:fixed;z-index:60;pointer-events:none}.w36fly svg{width:100%;height:100%;filter:drop-shadow(0 0 10px #FFE27A)}
.w36n{position:absolute;right:max(12px,env(safe-area-inset-right));top:72px;width:64px;height:64px;border:0;padding:6px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#FFFFFF,#FFF3D0);box-shadow:0 3px 10px #4A2A7A40;z-index:6;animation:w36nb 2.4s ease-in-out infinite}.w36n svg{width:100%;height:100%;display:block}.w36n.sm{width:48px;height:48px;padding:4px}.w36n.sm b{min-width:20px;height:20px;font-size:13px;line-height:20px;right:-5px;top:-4px}.w36n b{position:absolute;right:-2px;top:-2px;min-width:24px;height:24px;border-radius:12px;background:#FF6FA8;color:#fff;font-size:15px;line-height:24px;text-align:center}@keyframes w36nb{50%{transform:translateY(-6px)}}body.lite .w36n{animation:none}
.w36p.w36p{padding-bottom:0!important;gap:8px}.w36p>*{flex:none}.w36p .w36g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:1fr;gap:10px;margin:4px 0;align-self:stretch}
.w36b{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:104px;padding:8px 3px 8px;border:3px solid #E6D8F4;border-radius:18px;background:#FFFDF8;color:#4A2F6E;font:inherit;cursor:pointer}.w36b span{flex:none;width:54px;height:60px}.w36b svg{width:100%;height:100%}
.w36b b{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:15px;line-height:1.2;text-align:center;white-space:nowrap}.w36b i{display:block;font-style:normal}
.w36b em{position:absolute;right:-7px;top:-7px;width:26px;height:26px;border-radius:50%;background:#3FA56A;border:2px solid #fff;display:none;align-items:center;justify-content:center;box-shadow:0 2px 6px #2A1A5A55}.w36b em svg{width:16px;height:16px}.w36b[aria-pressed="true"]{border-color:#FFC83A;background:#FFF1C4}.w36b[aria-pressed="true"] em{display:flex}.w36b:disabled{opacity:.45}.w36b:active{background:#FFF3D0}
.w36t{text-wrap:balance;font-weight:700;margin:0;color:#FFE27A;font-size:18px;line-height:1.35;min-height:24px}.w36t.no{animation:w36no .4s}@keyframes w36no{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}.w36p p.small{margin:0}
.w36rr{align-self:stretch}.w36r{display:flex;flex-wrap:wrap;gap:8px;min-height:30px;margin:4px 0 0}.w36r span{display:flex;flex-direction:column;align-items:center;width:40px}.w36r svg{width:30px;height:30px}.w36r small{font-size:12px}
.w36bt.w36bt{position:sticky;bottom:0;z-index:3;align-self:stretch;display:flex;flex-wrap:nowrap;gap:10px;margin:0 -26px!important;padding:12px 26px max(16px,env(safe-area-inset-bottom));background:#251F64;border-top:1px solid #FFFFFF1F}.w36bt .btn2,.w36bt .btn{margin:0;min-width:0;white-space:nowrap}.w36bt .btn2{flex:none}.w36bt .btn{flex:1;padding-left:8px;padding-right:8px;letter-spacing:.06em;font-size:clamp(20px,3vw,26px)}.w36bt .btn:disabled{opacity:.5}
.w36ask{max-width:min(calc(100vw - 40px),440px)!important}.w36al{display:flex;flex-direction:column;gap:8px;align-self:stretch}.w36al p{display:flex;align-items:center;gap:12px;margin:0;padding:6px 14px;border-radius:16px;background:#FFFDF8;color:#4A2F6E;text-align:left}.w36al span{flex:none;width:44px;height:48px}.w36al svg{width:100%;height:100%;display:block}.w36al b{font-size:18px;line-height:1.3}.w36am{line-height:1.6}.w36ask .row{display:flex;gap:10px;justify-content:center;flex-wrap:nowrap}.w36ask .row button{margin:0;white-space:nowrap}
@media (max-width:360px){.w36b b{font-size:13px}}
@media (max-height:900px) and (orientation:landscape){.w36b{min-height:88px;padding:5px 4px 6px;gap:2px}.w36b span{width:46px;height:50px}}
@media (max-height:500px){.w36p.w36p{gap:6px;padding-top:12px!important}.w36p h2{line-height:1.2}.w36p p.small{font-size:14px;line-height:1.4}.w36p .w36g{grid-template-columns:repeat(5,minmax(0,1fr))}.w36bt.w36bt{padding:8px 26px max(8px,env(safe-area-inset-bottom))}.w36al{flex-direction:row}.w36al p{flex:1;flex-direction:column;gap:2px;padding:6px;text-align:center}.w36al b{font-size:15px}}
@media (prefers-reduced-motion:reduce){.w36s,.w36n{animation:none}}`;document.head.appendChild(css);
}catch(e){console.log('n36a',e)}}).toString()+')()')})();
