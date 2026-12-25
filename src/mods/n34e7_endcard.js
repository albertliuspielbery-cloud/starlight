/* ================= 3.3 結束卡、確認卡、提示卡換成奶油色（n34e7_endcard.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換樣子：句子、語音、寶石、按鈕做的事都沒有動。跟過關卡（n34a6）、換裝間的小卡（n34b8）同一套：奶油底、紫色抬頭、金邊。
 * 做法：小卡一出現就看它是不是深色的；是的話加 .e34（樣式在最下面），再把裡面「在淺底上看不清楚」的字、框、格子換成看得清楚的顏色。
 *       選起來、灰掉這些狀態變了會重新看一次，所以每個遊戲自己的樣式不用改。
 * 不動的：家長專區、家長鎖、購買頁、獎狀、已經是淺色的卡、n34a6（.c34）和 n34b8（.win9card .g31bag .ptpanel）管的卡。
 * window.__e34old=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const SKIP='.left,.hub,.setup,.iapcard,.certcard,.s10zc,.c34,.win9card,.g31bag,.ptpanel,.s12nbcard,.s13nbcard,.no34';
const INK='#4A3560',SOFT='#6E5A86',LINE='#EBC98A';
const num=s=>{const m=/rgba?\(([^)]+)\)/.exec(s||'');if(!m)return null;const p=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1]};
const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const over=(t,b)=>[0,1,2].map(i=>t[i]*t[3]+b[i]*(1-t[3])).concat(1);
// 這個東西自己的底色：漸層取平均；圖片當作不知道
const own=cs=>{const im=cs.backgroundImage;if(im&&im!=='none'){const a=(im.match(/rgba?\([^)]+\)/g)||[]).map(num).filter(Boolean);if(/url\(/.test(im)&&!a.length)return 'img';if(a.length){const n=a.length,s=[0,0,0,0];a.forEach(c=>{s[3]+=c[3]/n;for(let i=0;i<3;i++)s[i]+=c[i]*c[3]});const w=s[3]*n||1;return [s[0]/w,s[1]/w,s[2]/w,s[3]]}}const c=num(cs.backgroundColor);return c&&c[3]>.01?c:null};
const CREAM=[255,248,233,1];
const PILL='.btn,.btn2,.xclose,.win9x,.speak,.spk22,.pbtn';
function base(e,card){const L=[];let p=e;while(p&&p!==card.parentNode){if(p===card)break;const c=own(getComputedStyle(p));if(c==='img')return null;if(c){L.push(c);if(c[3]>.98)break}p=p.parentElement}let b=CREAM;for(let i=L.length-1;i>=0;i--)b=over(L[i],b);return b}
const put=(e,k,v)=>{(e.__e34=e.__e34||{})[k]=1;e.style.setProperty(k,v,'important')};
const undo=e=>{if(e.__e34){Object.keys(e.__e34).forEach(k=>e.style.removeProperty(k));e.__e34=null}};
const hue=c=>{const [r,g,b]=c,mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx-mn<34)return INK;if(r>=g&&g>=b)return '#B24A0E';if(r>=b&&b>g)return r-b<26?'#7A46B4':'#C8326A';if(g>=r&&g>=b)return '#2B7A40';return b-r<46?SOFT:'#2F62B4'};
function tune(card,root){const all=[root,...root.querySelectorAll('*')].filter(e=>e!==card&&e.nodeType===1&&!(card.__h2&&card.__h2!==e&&card.__h2.contains(e))&&!e.closest('svg')&&e.tagName!=='CANVAS'&&e.tagName!=='IMG'&&e.tagName!=='BR');all.forEach(undo);
 // 1 格子和框
 for(const e of all){if(e.matches(PILL)||e.closest(PILL)||e===card.__h2)continue;const cs=getComputedStyle(e),c=own(cs);if(cs.display==='none')continue;const w=e.offsetWidth,h=e.offsetHeight;if(c&&c!=='img'){const dk=lum(c)<.2;if(dk&&c[3]>.08){if(c[3]>.7&&(e.tagName==='BUTTON'&&h<62||h<35&&e.textContent.trim()))continue;put(e,'background',c[3]>.7&&h>62&&w<card.offsetWidth*.6?'#FFFFFF':'rgba(150,110,210,.13)')}else if(!dk&&c[3]<.45&&lum(c)>.6)put(e,'background',e.tagName==='BUTTON'&&h<62?'#EFE2FB':'rgba(255,255,255,.86)');else if(lum(c)>.8&&c[3]>.7&&w>46&&h>30&&cs.boxShadow==='none'&&(cs.borderTopStyle==='none'||!parseFloat(cs.borderTopWidth)))put(e,'box-shadow','0 0 0 2px #F0DDB4')}
  const bw=parseFloat(cs.borderTopWidth)||0;if(bw&&cs.borderTopStyle!=='none'){const b=num(cs.borderTopColor);if(b&&b[3]>.05){const k=base(e.parentElement||card,card);if(k&&cr(over(b,k),k)<1.35)put(e,'border-color',LINE)}}}
 // 2 字
 for(const e of all){let t='';for(const n of e.childNodes)if(n.nodeType===3)t+=n.nodeValue;t=t.trim();if(!t||e===card.__h2)continue;const cs=getComputedStyle(e),c=num(cs.color);if(!c)continue;const k=base(e,card);if(!k)continue;
  // 有自己顏色的大按鈕（粉紅、藍綠、紫）本來就配好字的顏色，不改
  const bt=e.closest('button');if(bt&&card.contains(bt)){const q=own(getComputedStyle(bt));if(q&&q!=='img'&&q[3]>.9&&lum(q)<.6)continue}
  if(/^[★☆\s]+$/.test(t)){if(lum(k)>.5){const y=c[0]>200&&c[2]<170&&c[3]>.6&&+cs.opacity>.6;put(e,'color',y?'#FFB400':'#D9CDEB');put(e,'opacity','1');put(e,'text-shadow','none')}continue}
  const big=parseFloat(cs.fontSize)>=24,op=+cs.opacity,r=cr(over([c[0],c[1],c[2],c[3]*(op>.3?op:1)],k),k);if(r>=(big?3:4.2))continue;if(lum(k)>.4){put(e,'color',hue(c));put(e,'text-shadow','none');if(op>.3&&op<.9)put(e,'opacity','1')}else if(lum(k)<.18)put(e,'color','#FFF6DC')}}
// 抬頭：一行放得下就一行（字縮到 20 為止），左右兩欄的卡片讓抬頭自己站一整排
const LOW=()=>innerHeight<=480&&innerWidth>innerHeight;
const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const ph=e=>{try{const t=e.textContent.trim(),i=t.indexOf('和');if(!e.children.length&&i>4&&t.length-i>4&&t.length>11){e.innerHTML=`<span class="sp34">${esc(t.slice(0,i))}</span><span class="sp34">${esc(t.slice(i))}</span>`;return}window.PH34&&PH34(e)}catch(x){}};
const seg=h=>{if(h.children.length)return;const L=h.textContent.trim().match(/[^，。！？、；：]+[，。！？、；：]*/g);if(L&&L.length>1)h.innerHTML=L.map(x=>`<span class="sg34">${esc(x)}</span>`).join('');else ph(h)};
/* 「回遊樂園」的小箭頭本來晚一點才補上去，按鈕會變寬、換行，整張卡跟著動：卡片一出來就先放好（樣子和底版 z7 的一樣） */
const AR='<svg viewBox="0 0 24 24" aria-hidden="true" class="z7ar"><circle cx="12" cy="12" r="11" fill="url(#z7gold) #E0A43A" stroke="#8A5A14" stroke-width="1"/><path d="M4.6 8.6 Q7 3.6 12.6 3" stroke="#FFFFFF" stroke-width="1.4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M13.6 6.6 L8 12 L13.6 17.4" stroke="#4A2E8A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.6 12 H17.4" stroke="#4A2E8A" stroke-width="3" stroke-linecap="round"/></svg>';
const BACK=/^(回首頁|回遊樂園|回遊樂園大門|回到分類|回分類|回到遊戲|回地圖|回到地圖|回大地圖|回故事屋|回到故事屋|回去|返回|回上一頁|離開.{0,4})$/;
const arrows=r=>r.querySelectorAll('button.btn,button.btn2').forEach(b=>{if(b.children.length||b.classList.contains('z7nb')||b.classList.contains('p88back'))return;const t=b.textContent.trim();if(!BACK.test(t))return;b.classList.add(b.classList.contains('btn2')?'z7back':'z7backp');b.innerHTML=`<span class="z7arw">${AR}</span><span>${esc(t)}</span>`});
/* 「收藏櫃新收藏」：放進卡片裡、按鈕的上面，不蓋字也不蓋臉。它晚 0.4 秒才來，先留好位置 */
const AG0=/^\s*再(玩|跳|挖|拼|騎)一次/,AGN=/再(玩|挖|做|拍|騎|蓋|飛|刷|跳|走|送|種)/;let WE=null;
{const G=window.GC29;if(G&&typeof G.watchEnd==='function'){const _w=G.watchEnd;G.watchEnd=function(a,b,c,live){WE={live,t:Date.now()};return _w.apply(this,arguments)}}}
function badge(c){if(window.__e34cold)return;const g=c.querySelector('.gc9got:not(.in34)');let h=c.querySelector('.gc9hold');if(!g&&(h||c.querySelector('.gc9got')))return;const b=[...c.querySelectorAll('button')].find(x=>AG0.test(x.textContent));if(!b)return;const row=b.closest('.row')||b;
 if(!g){let on=false;try{on=!!(WE&&WE.live&&WE.live())}catch(e){}if(!on)return;h=document.createElement('div');h.className='gc9hold';h.setAttribute('aria-hidden','true');row.parentNode.insertBefore(h,row);return}
 WE=null;g.classList.add('in34');if(h)h.replaceWith(g);else row.parentNode.insertBefore(g,row)}
/* 第一顆「再玩一次」出來以後，不管卡片裡又多了什麼，它都留在原來的地方（手快的小朋友才不會點空） */
// 卡片在正中間，所以位置＝（視窗高－卡片高）／2＋按鈕在卡片裡的高度；進場的縮放、位移都不算進去
const yOf=(b,c,ov)=>{const B=b.getBoundingClientRect(),K=c.getBoundingClientRect(),z=K.height/(c.offsetHeight||1)||1;return (ov.clientHeight-c.offsetHeight)/2+(B.top-K.top)/z};
function still(c,reset){const ov=c.parentNode;if(!ov||!c.isConnected)return;if(reset){c.__st=null;c.style.removeProperty('translate')}if(c.style.zoom||c.scrollHeight>c.clientHeight+3){return}let q=c.__st;const b=[...c.querySelectorAll('.btn,.btn2')].find(x=>AGN.test(x.textContent)&&x.offsetWidth);if(!b){c.__st=null;return}
 const y=yOf(b,c,ov);if(!q||q.b!==b||Date.now()-q.t>6000){if(!q||q.b!==b)c.__st={b,y,t:Date.now()};return}
 let d=q.y-y;const H=ov.clientHeight,top=(H-c.offsetHeight)/2;d=Math.max(6-top,Math.min(H-6-top-c.offsetHeight,d));if(Math.abs(d)<1)c.style.removeProperty('translate');else c.style.setProperty('translate','0 '+Math.round(d)+'px','important')}
const picOf=c=>[...c.children].find(e=>e!==c.__h2&&!e.matches('.xclose,button,.row,p,h2,h3')&&e.offsetWidth>40&&(e.tagName==='svg'||e.tagName==='IMG'||e.tagName==='CANVAS'||e.querySelector('svg,img,canvas'))&&!e.textContent.trim()&&!e.querySelector('button'));
function head(c){const y=c.scrollTop;head0(c);if(y&&c.scrollTop!==y)c.scrollTop=y;still(c)}
function head0(c){const h=c.__h2,ov=c.parentNode;if(!c.isConnected)return;c.classList.remove('row34','ls34');c.style.removeProperty('zoom');c.style.removeProperty('max-height');if(c.__pic){c.__pic.classList.remove('pic34');c.__pic=null}const low=LOW();
 {c.style.removeProperty('max-width');const o=getComputedStyle(ov),av=ov.clientWidth-parseFloat(o.paddingLeft)-parseFloat(o.paddingRight);if(av>200&&c.offsetWidth>av+1){c.style.setProperty('max-width',av+'px','important')}}
 if(!ov.__fx){const o=getComputedStyle(ov);ov.__fx=o.position==='absolute'&&/center/.test(o.placeItems||o.alignItems)?1:2}ov.classList.toggle('fx34',low&&ov.__fx===1);
 // 比放得下的地方還高：最高就到那裡，裡面自己捲
 const oc=getComputedStyle(ov),ah=ov.clientHeight-parseFloat(oc.paddingTop)-parseFloat(oc.paddingBottom),tall=()=>{if(ah>160&&c.offsetHeight>ah+1)c.style.setProperty('max-height',Math.floor(ah)+'px','important')};tall();
 const cs=getComputedStyle(c),row=/flex/.test(cs.display)&&cs.flexDirection==='row',big=()=>c.scrollHeight>c.clientHeight+3;if(h&&row)c.classList.add('row34');
 const fit=()=>{if(!h)return;h.style.removeProperty('font-size');h.classList.remove('two34');let f=parseFloat(getComputedStyle(h).fontSize);if(low&&f>23)h.style.setProperty('font-size',(f=23)+'px','important');const lim=()=>h.scrollWidth>h.clientWidth+1;while(lim()&&f>19){f-=1;h.style.setProperty('font-size',f+'px','important')}if(lim()){h.classList.add('two34');seg(h);f=low?19:21;h.style.setProperty('font-size',f+'px','important');const w=h.clientWidth-32,wd=()=>[...h.querySelectorAll('.sg34')].some(x=>x.offsetWidth>w);while(wd()&&f>16)h.style.setProperty('font-size',(--f)+'px','important')}};fit();
 // 手機橫放：放不下就圖在左、字在右；還是差一點點就整張縮小一點
 if(low&&!row&&(/grid/.test(cs.display)||big())){const p=picOf(c);if(p){c.__pic=p;p.classList.add('pic34');p.classList.toggle('wide34',p.children.length>1&&[...p.children].filter(x=>x.offsetWidth>40).length>1);c.style.setProperty('--n',[...c.children].filter(x=>x!==p&&x!==h&&!x.matches('.xclose')&&x.offsetHeight>0).length||1);c.classList.add('ls34');fit()}}
 // 右上角的「新收藏」小牌子放到抬頭下面
 if(h&&!row)for(const e of c.children){if(e===h||e.matches('.xclose,.prmx,button'))continue;if(e.__tp){e.style.removeProperty('top');e.__tp=0}if(getComputedStyle(e).position==='absolute'&&e.offsetTop<h.offsetHeight-2&&e.offsetHeight<c.offsetHeight*.6){e.__tp=1;e.style.setProperty('top',h.offsetHeight+6+'px','important')}}
 if(big()&&ah>160){for(const z of [.94,.88,.82,.76]){c.style.zoom=z;c.style.setProperty('max-height',Math.floor(ah/z)+'px','important');if(!big())break}if(big()){c.style.removeProperty('zoom');c.style.removeProperty('max-height');tall()}}}
function dress(ov){if(window.__e34old||window.__e34cold||!ov||!ov.classList)return;
 // 火箭：卡片做好先收著，等落地走完才放回畫面 → 放回來的時候再換
 if(!ov.isConnected){if(ov.__wt)return;ov.__wt=1;ov.style.visibility='hidden';let n=0;const wt=()=>{if(ov.isConnected){ov.__wt=0;ov.style.visibility='';dress(ov)}else if(n++<3000)setTimeout(wt,100);else ov.style.visibility=''};setTimeout(wt,100);return}
 if(!ov.__w34){ov.__w34=1;new MutationObserver(()=>{try{dress(ov)}catch(e){}}).observe(ov,{childList:true})}const c=ov.querySelector(':scope>.card');if(c&&c.classList.contains('c34')&&!c.__bg){c.__bg=1;badge(c);const m2=new MutationObserver(()=>{if(!c.isConnected){m2.disconnect();return}badge(c)});m2.observe(c,{childList:true})}if(!c||c.classList.contains('e34')||c.matches(SKIP)||ov.classList.contains('v34'))return;
 if(c.querySelector('#pg,#s3pw,#iapldx,#gans,input[type=password]'))return;const P=ov.parentNode;if(P&&P.querySelector&&P.querySelector(':scope>.overlay>.card.hub,:scope>.overlay>.card.left:not(.about)')&&!P.querySelector(':scope>.overlay>.card.left')?.contains(c)&&P.lastElementChild===ov&&P.querySelectorAll(':scope>.overlay').length>1)return;
 const bg=own(getComputedStyle(c));if(!bg||bg==='img'||bg[3]<.5||lum(bg)>.2)return;
 const cs=getComputedStyle(c);const bd=parseFloat(cs.borderLeftWidth)||0,ar=/grid|flex/.test(cs.display);
 // 邊框粗了，裡面的寬度要跟原本一樣（按鈕才不會被擠到下一行）
 const pad=()=>{['--pl','--pr'].forEach(k=>c.style.removeProperty(k));c.classList.remove('pd34');const q=getComputedStyle(c);const L=Math.max(4,parseFloat(q.paddingLeft)+bd-4),R=Math.max(4,parseFloat(q.paddingRight)+bd-4),B=Math.max(6,parseFloat(q.paddingBottom)+bd-4),T=Math.max(6,parseFloat(q.paddingTop)+bd-4);c.style.setProperty('--pl',L+'px');c.style.setProperty('--pr',R+'px');c.style.setProperty('--pb',B+'px');c.style.setProperty('--pt',T+'px');c.classList.add('pd34')};
 ov.classList.add('ov34e');c.classList.add('e34');try{window.__dim35&&__dim35(ov)}catch(e){}arrows(c);badge(c);c.querySelectorAll('p').forEach(x=>{if(!x.closest('button'))ph(x)});const hset=()=>{let h=c.querySelector(':scope>h2');if(!h&&ar){h=c.querySelector(':scope>.pkL>h2,:scope>.pkR>h2,:scope>.r26er>h2,:scope>.f26er>h2');if(h)c.insertBefore(h,c.firstChild)}if(h&&ar&&h.textContent.trim()){c.__h2=h;h.classList.add('hd34');c.classList.add('h34')}else{c.__h2=null;c.classList.remove('h34')}};
 pad();hset();const rs=()=>{if(!c.isConnected){removeEventListener('resize',rs);return}pad();c.__st=null;c.style.removeProperty('translate');head(c)};addEventListener('resize',rs);head(c);setTimeout(()=>head(c),420);try{document.fonts.ready.then(()=>head(c))}catch(e){}
 tune(c,c);let q=new Set(),t=0;const run=()=>{t=0;if(!c.isConnected){mo.disconnect();return}const L=[...q];q.clear();mo.disconnect();badge(c);if(L.includes(c)&&(c.__h2?!c.contains(c.__h2):c.querySelector(':scope>h2')))hset();L.forEach(e=>{if(e.isConnected&&c.contains(e))tune(c,e)});if(L.includes(c))head(c);else still(c);watch()};
 const mo=new MutationObserver(m=>{for(const r of m){let e=r.target;if(e.nodeType!==1)e=e.parentElement;if(!e||e.closest('svg'))continue;q.add(e===c?c:e)}if(q.size){if(!t)t=requestAnimationFrame(run);clearTimeout(c.__t34);c.__t34=setTimeout(()=>{q.add(c);if(!t)run()},320)}});
 const watch=()=>mo.observe(c,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','disabled','aria-pressed','hidden']});watch();setTimeout(()=>{if(c.isConnected){q.add(c);run()}},650)}
const _ov=overlay;overlay=function(){const ov=_ov.apply(this,arguments);Promise.resolve().then(()=>{try{dress(ov)}catch(e){console.log('n34e7',e)}});return ov};
// 有新版本的小卡不是用 overlay 叫的
new MutationObserver(m=>{for(const r of m)for(const a of r.addedNodes)if(a.nodeType===1&&a.classList.contains('updpop')&&a.querySelector('#updgo'))try{dress(a)}catch(e){}}).observe(document.body,{childList:true});
window.CARD34E={dress,tune};
const css=document.createElement('style');css.id='n34e7-css';css.textContent=`
/* 變暗的底蓋滿整個螢幕；卡片再寬也不會撐出畫面 */
.ov34e.ov34e{background:rgba(40,24,96,.52)!important;box-shadow:0 0 0 var(--dim35,60vmax) rgba(40,24,96,.52)!important;border-radius:0!important;grid-template-columns:minmax(0,1fr)}.ov34e>.card.e34.e34{min-width:0}
.ov34e>.card.e34.e34{--gold:#8A46B4;color:#4A3560;background:linear-gradient(180deg,#FFFEF9,#FFF3DC);border:4px solid #F4C65E;border-radius:32px;box-shadow:0 0 0 3px rgba(255,244,206,.55),0 14px 34px rgba(40,18,90,.42),inset 0 0 0 3px #FFFFFF}
.ov34e>.card.e34.pd34.pd34{padding:var(--pt) var(--pr) var(--pb) var(--pl)!important}
.ov34e>.card.e34 h2{color:#8A46B4;text-shadow:none}
.ov34e>.card.e34 :is(.btn2,.xclose){--gold:#FFD98A}.ov34e>.card.e34 :is(.earn b,.gold,.bt24gem){color:#C8551E}
.ov34e>.card.e34 :is(.btn[disabled],.btn.dimm){opacity:1;filter:none;background:#E9DFCC;color:#6B5D49;box-shadow:0 4px 0 #CDBE9F}
#screen:has(.ov34e) .phead{z-index:auto!important}
/* 紫色抬頭 */
.ov34e>.card.e34.h34.pd34{padding-top:0!important}
.ov34e>.card.e34.h34>h2.hd34{order:-1;flex:none;align-self:stretch;justify-self:stretch;grid-column:1/-1;box-sizing:border-box;width:auto;min-width:0;max-width:none;margin:0 calc(-1*var(--pr)) 0 calc(-1*var(--pl));padding:7px 16px 9px;border-radius:26px 26px 0 0;color:#fff;font-weight:400;line-height:1.25;text-align:center;white-space:nowrap;overflow:hidden;text-shadow:0 2px 0 rgba(70,30,130,.55);background:radial-gradient(60% 120% at 50% 0,rgba(255,240,190,.55),rgba(255,240,190,0)),linear-gradient(180deg,#B98CF2,#8D5FDB)}
.ov34e>.card.e34.h34>h2.hd34.two34{white-space:normal;text-wrap:balance}
.ov34e>.card.e34.h34:has(>:is(.xclose,.p52x))>h2.hd34{padding-left:54px;padding-right:54px}
.ov34e>.card.e34.row34{flex-wrap:wrap;align-content:center;row-gap:8px}.ov34e>.card.e34.row34>h2.hd34{flex:0 0 calc(100% + var(--pl) + var(--pr))}
.ov34e>.card.e34.h34>.xclose{order:-2;top:4px;margin:6px calc(8px - var(--pr)) -46px 0}
/* 手機橫放：整個螢幕都可以用；圖在左邊、字和按鈕在右邊 */
.ov34e.fx34{position:fixed;inset:0;z-index:40;border-radius:0;padding:8px}
.fx34>.card.e34,.ov34e>.card.ls34{gap:8px}
.ov34e>.card.e34.ls34.ls34{display:grid!important;grid-template-columns:auto minmax(0,1fr)!important;grid-template-rows:none!important;grid-auto-rows:auto!important;column-gap:20px;row-gap:7px;align-items:center;align-content:center;justify-items:center;width:auto;min-width:min(480px,92vw);max-width:min(680px,96vw)}
.ov34e>.card.ls34>*{grid-column:2!important;grid-row:auto!important;max-width:100%}.ov34e>.card.ls34>h2.hd34{grid-column:1/-1!important;grid-row:1!important;order:-1;max-width:none}.ov34e>.card.ls34>.xclose{grid-column:1/-1!important;grid-row:1!important;justify-self:end;align-self:start;margin:0 calc(8px - var(--pr)) 0 0;z-index:7}
.ov34e>.card.ls34>.pic34{grid-column:1!important;grid-row:2 / span var(--n)!important;align-self:center;width:min(30vw,46vh);height:auto;max-height:62vh;margin:0}.ov34e>.card.ls34>.pic34 :is(svg,img){max-width:100%;max-height:60vh}.ov34e>.card.ls34>.pic34.wide34{width:auto;max-width:44vw}
@media (max-height:480px) and (orientation:landscape){.ov34e>.card.e34.h34>h2.hd34{padding:3px 14px 5px}.ov34e>.card.e34>p{line-height:1.4}.ov34e>.card.e34 .row{gap:10px}}
.ov34e>.card.e34>.pg5opts{align-self:stretch}
/* 「收藏櫃新收藏」：一條小牌子，在按鈕上面 */
.overlay>.card .gc9got.in34,.overlay>.card .gc9hold{position:static;display:flex;flex-direction:row;align-items:center;gap:8px;width:auto;max-width:100%;min-height:50px;box-sizing:border-box;padding:4px 16px 4px 6px;margin:0 auto;border-radius:18px;text-align:left}
.overlay>.card .gc9got.in34{background:#FFFFFF;box-shadow:0 0 0 2.5px #F4C65E,0 3px 8px rgba(160,100,40,.18)}.overlay>.card .gc9got.in34 .gc9gi{width:42px;height:42px}.overlay>.card .gc9got.in34 .gc9gt{text-align:left}.overlay>.card .gc9got.in34 small{font-size:14px;color:#6A5A8A!important}.overlay>.card .gc9got.in34 b{font-size:16px;color:#3A2A55!important}.overlay>.card .gc9hold{visibility:hidden}
.ov34e>.card.e34 p{text-wrap:balance}.ov34e>.card.e34 .sg34{display:inline-block;white-space:nowrap}.ov34e>.card.e34 .sp34{display:inline-block}
.ov34e>.card.e34 .p23cd{flex-wrap:nowrap;white-space:nowrap;gap:2px;font-size:14px}.ov34e>.card.e34 .p23cd s{flex:none;width:8px;height:8px;border-width:1.5px}
/* 我的小舞台演完的卡 */
#screen .r99end{--gold:#8A46B4;color:#4A3560;background:linear-gradient(180deg,#FFFEF9,#FFF3DC);border:4px solid #F4C65E;border-radius:32px;padding:0 14px 14px;overflow:hidden;box-shadow:0 0 0 3px rgba(255,244,206,.55),0 14px 34px rgba(40,18,90,.42)}
#screen .r99end h2{margin:0 -14px 10px;padding:7px 16px 9px;color:#fff;font-weight:400;text-shadow:0 2px 0 rgba(70,30,130,.55);background:radial-gradient(60% 120% at 50% 0,rgba(255,240,190,.55),rgba(255,240,190,0)),linear-gradient(180deg,#B98CF2,#8D5FDB)}
`;document.head.appendChild(css);
}catch(e){console.log('n34e7',e);window.__e34err=String(e&&e.stack||e)}}).toString()+')()')})();
