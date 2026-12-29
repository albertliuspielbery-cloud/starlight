/* ================= 3.4 主角群來我的家（n36a5_home.js）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 不同時間遇到不同的朋友（家長 12/29 同意）：早上 露比在門口跑步；白天 米亞在手作小工坊旁邊、公主或王子（沒被選到的那一位）在客廳；黃昏 露比；晚上 里歐在後院架望遠鏡看星星。
 * 認識以後才會出現（破完第 2、3、4 章）。點他們會說話；輪流說兩句，第三次用英文打招呼。站在門和門中間的空地，不擋門、不擋按鈕，也不跟主角疊在一起。
 * 時間用 TOD36.phase()（B34），沒有就用手機的時間。台詞 lines/C36_cast.tsv。window.__c36off=1 不出現。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(window.__c36off)return;
const T={ruby:['早安！跑一圈，身體就醒了！','先喝水，再一起跑！'],mia:['我的小車車，輪子一直掉。沒關係，再試一次！','紙箱先不要丟，可以做房子喔！'],leo:['噓，你看！那一顆最亮。','星星都出來了。看完星星，就去睡覺喔。']};
const DUSK=['太陽快下山了，我們再跑一圈！','先喝水，再一起跑！'];   // 黃昏不說早安
const EN={ruby:"Hi! I'm Ruby.",mia:"Hi! I'm Mia.",leo:"Hi! I'm Leo."},NM={ruby:'露比',mia:'米亞',leo:'里歐'},NEED={ruby:2,mia:3,leo:4};
const BOY=()=>{try{return !!ISBOY}catch(e){return window.HERO==='prince'}};
const PRN=()=>{try{return NPCP}catch(e){return '公\u2060主'}};
const TP=()=>BOY()?`${PRN()}說：「我來找你玩了！你在做什麼？」`:'王子說：我來找你玩了！你在做什麼？';
const phase=()=>{try{if(window.TOD36&&TOD36.phase)return TOD36.phase()}catch(e){}const h=new Date().getHours();return h>=5&&h<8?'dawn':h>=8&&h<16?'day':h>=16&&h<18?'dusk':'night'};
const sayR=p=>{try{hush()}catch(e){}try{return Promise.resolve(say(p.filter(Boolean)))}catch(e){return Promise.resolve()}};
const RM=()=>{try{return !!reduced||document.body.classList.contains('lite')}catch(e){return false}};
const cast=(id,pose)=>{try{const P=CAST36.POSES;const L=typeof P==='function'?P(id):P;return CAST36.svg(id,{pose:L&&!L.includes(pose)?'stand':pose,live:!RM()})||''}catch(e){return ''}};
const vb=s=>{const m=/viewBox="[-\d.]+ [-\d.]+ ([\d.]+) ([\d.]+)"/.exec(s);return m?m[1]/m[2]:.7};
const know=id=>{try{if(window.MEET36&&MEET36.met)return !!MEET36.met(id)}catch(e){}return (S.chDone|0)>=NEED[id]};   // 貓頭鷹老師介紹過才會來
/* 望遠鏡（架在地上） */
const SCOPE='<svg viewBox="0 0 120 130" aria-hidden="true"><defs><linearGradient id="c36tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FB4F0"/><stop offset="1" stop-color="#3A66B8"/></linearGradient></defs><path d="M58 72 L30 126 M58 72 L60 128 M58 72 L88 126" stroke="#8A5A34" stroke-width="6" stroke-linecap="round"/><g transform="rotate(-32 58 66)"><rect x="18" y="54" width="70" height="22" rx="9" fill="url(#c36tb)"/><rect x="82" y="49" width="16" height="32" rx="7" fill="#F2C04A"/><rect x="8" y="58" width="14" height="14" rx="5" fill="#2F4A86"/><rect x="24" y="58" width="52" height="5" rx="2.500" fill="#fff" opacity=".4"/></g><circle cx="58" cy="70" r="7" fill="#F2C04A"/></svg>';
let k0={};
const bind=(b,id)=>b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();try{sfx('pop')}catch(_){}const n=k0[id]=(k0[id]||0)+1;b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');if(id==='pal')return sayR([TP()]);sayR([n%3===0?{en:EN[id]}:(id==='ruby'&&phase()==='dusk'?DUSK:T[id])[(n-1)%3]])});
/* 我的家外面：世界座標（高 600、地板 y=520） */
function homeF(){const w=document.querySelector('#screen .h29w'),vp=document.querySelector('#screen .h29vp');if(!w||!vp)return;w.querySelectorAll('.c36h').forEach(x=>x.remove());const ph=phase();
 const L=ph==='dawn'||ph==='dusk'?[{id:'ruby',pose:'run',x:1000,run:1}]:ph==='day'?[{id:'mia',pose:'hold',x:1335}]:[{id:'leo',pose:'point',x:1660,sc:1}];
 L.forEach(q=>{if(!know(q.id))return;const s=cast(q.id,q.pose);if(!s)return;const b=document.createElement('button');b.type='button';b.className='c36h'+(q.run&&!RM()?' run':'');b.setAttribute('aria-label',NM[q.id]);b.innerHTML=(q.sc?`<i class="c36sc">${SCOPE}</i>`:'')+`<span>${s}</span>`;bind(b,q.id);w.appendChild(b);
  const put=()=>{if(!b.isConnected)return;const R0=document.querySelector('#screen .h29'),k=parseFloat(getComputedStyle(R0).getPropertyValue('--k'))||1,H=vp.clientHeight||500,EX=Math.max(0,H/k-600),W=vp.clientWidth||400,tall=R0.classList.contains('tall'),TL=q.id==='leo'&&tall,hh=TL?185:q.id==='leo'?204:262,dy=TL?296:q.id==='leo'?-6:0,bw=hh*k*vb(s);b.style.height=hh*k+'px';b.style.width=bw+'px';b.style.top=((520+34-hh-dy+EX)*k)+'px';let x=q.x*k;const wb=w.getBoundingClientRect(),vr=vp.getBoundingClientRect(),hit=n=>{const e=w.querySelector(`.h29hit[data-k="${n}"]`);const r=e&&e.getBoundingClientRect();return r&&r.width?{l:r.left-wb.left,r:r.right-wb.left}:null};
   // 站在門和門中間的空地，不擋門、不擋主角：橫放＝通往後院的玻璃門前面、存錢小豬和浴室中間；直放＝門口的小路、存錢小豬和手作小工坊中間。先挑看得到、主角不在旁邊的那一個
   if(q.id==='mia'||q.id==='ruby'){const P=hit('piggy5'),B=hit('bath24'),C=hit('craft23'),V=hit('living31'),he=w.querySelector('.h29hero'),pe=w.querySelector('.h29pet'),mid=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {c:(r.left+r.right)/2-wb.left,b:r.bottom}},h=mid(he),pt=mid(pe),low=vr.top+H-H*(tall?.3:1);
     const c=tall?[C&&V?(C.r+V.l)/2+14*k:0,P&&C?(P.r+C.l)/2:0]:[V?V.r+79*k:0,P&&B?(P.r+B.l)/2:0];const L0=vr.left-wb.left,see=v=>v-66*k>=L0&&v+66*k<=L0+W-4,near=v=>[[h,122],[pt,108]].some(z=>z[0]&&z[0].b>low&&Math.abs(z[0].c-v)<z[1]*k);
     const key=tall+'|'+Math.round(W);if(b.__k!==key){b.__k=key;b.__sp=Math.max(0,[c[0]&&see(c[0])&&!near(c[0]),c[1]&&see(c[1])&&!near(c[1]),c[0]&&!near(c[0]),c[1]&&!near(c[1])].findIndex(Boolean))%2}
     x=(c[b.__sp]||c[0]||q.x*k)-bw/2;b.style.zIndex=tall?3:0;const pe2=w.querySelector('.h29pet');if(!tall&&pe2&&b.nextElementSibling!==pe2)w.insertBefore(b,pe2);
     const far=tall?26:b.__sp?26:96;b.style.setProperty('--rx',Math.round(far*k)+'px');b.style.animationDuration=(far>60?4.2:2.4)+'s'}
   else{const r=hit('farm');if(r){x=r.r-bw*.66;b.classList.toggle('tl',TL);if(TL)x=2095*k-bw*1.25-292*k}}
   b.style.left=x+'px'};
  put();setTimeout(()=>{b.__k='';put()},60);setTimeout(put,400);if(window.ResizeObserver){const o=new ResizeObserver(()=>{if(!b.isConnected){o.disconnect();return}put()});o.observe(vp)}})}
/* 客廳：白天，沒被選到的那一位 */
function livF(){const it0=document.querySelector('#screen .liv31 .l31it'),host=it0&&it0.parentElement;if(!host||phase()!=='day'||(S.chDone|0)<5)return;host.querySelectorAll('.c36p').forEach(x=>x.remove());let s='';try{s=window.CASTST36?CASTST36.partner():''}catch(e){}if(!s)return;const b=document.createElement('button');b.type='button';b.className='c36p';b.setAttribute('aria-label',BOY()?'公主':'王子');b.innerHTML=`<span>${s}</span>`;b.style.aspectRatio=String(vb(s));bind(b,'pal');host.appendChild(b)}
const wrap=(k,f)=>{const _s=SCREENS[k];if(typeof _s!=='function')return;const g=function(){const r=_s.apply(this,arguments);try{f();setTimeout(()=>{if(S.screen===k&&!document.querySelector('#screen .c36h,#screen .c36p'))f()},500)}catch(e){console.log('c36 '+k,e)}return r};Object.assign(g,_s);SCREENS[k]=g};
wrap('home29',homeF);wrap('living31',livF);
/* 遊戲選單旁邊的朋友：手作小工坊＝米亞、英文動一動＝露比，點了說一句 */
const MENU={craft23:['mia',['今天想做什麼呢？','我的小車車，輪子一直掉。沒關係，再試一次！']],eact:['ruby',['準備好了嗎？跟我一起動！','先喝水，再一起跑！']]};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.m34kp');const m=b&&MENU[S.screen];if(!m||!b.querySelector('svg'))return;const n=k0['m'+S.screen]=(k0['m'+S.screen]||0)+1;sayR([n%3===0?{en:EN[m[0]]}:m[1][(n-1)%3]])});
window.CASTHOME36={phase,homeF,livF};
const css=document.createElement('style');css.id='c36hcss';css.textContent=`
.c36h,.c36p{position:absolute;border:0;background:none;padding:0;margin:0;cursor:pointer;z-index:3;-webkit-tap-highlight-color:transparent}.c36h span,.c36p span{display:block;width:100%;height:100%}.c36h svg,.c36p svg{width:100%;height:100%;display:block;overflow:visible}
.c36h.run{animation:c36run 7s ease-in-out infinite}@keyframes c36run{0%,6%{transform:translateX(0) scaleX(1)}44%{transform:translateX(var(--rx)) scaleX(1)}50%{transform:translateX(var(--rx)) scaleX(-1)}94%{transform:translateX(0) scaleX(-1)}100%{transform:translateX(0) scaleX(1)}}.c36h.run span{animation:c36bob .42s ease-in-out infinite alternate}@keyframes c36bob{to{transform:translateY(-5%)}}
.c36sc{position:absolute;right:86%;bottom:0;width:62%;aspect-ratio:120/130;transform:scaleX(-1)}.c36h.tl .c36sc{right:auto;left:88%;transform:none}.c36h.hop>span,.c36p.hop>span{animation:c36hop .5s ease-out}@keyframes c36hop{35%{transform:translateY(-8%)}}
.c36p{height:30%;left:16%;bottom:7%}
@media (prefers-reduced-motion:reduce){.c36h.run,.c36h.run span{animation:none}}`;document.head.appendChild(css);
}catch(e){console.log('n36a5',e)}}).toString()+')()')})();
