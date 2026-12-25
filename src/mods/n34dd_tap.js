/* ================= 3.3 畫面剛打開就點，也要有反應（n34dd_tap.js，D33）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 換頁的時候有一層星星（#wipe）蓋著擋手指，舊手機會多蓋一陣子。畫面已經看得到，她點下去卻點在星星上，按鈕收不到。
 * 這裡記下那一下點在哪裡，星星讓開就替她按一次。只有每天會點的畫面：首頁三顆按鈕、大地圖、章節地圖、遊樂園大門和四區、我的家、自由練習、遊戲選單的卡片。
 * 一定不替她按的：
 *  1. 畫面出現以前點的。
 *  2. 連點：換頁前後在同一個地方又點（包括等不及多點幾下），才不會一路點進別的地方。替她按完，同一個地方緊接著再點也不算。
 *  3. 鎖著的、要買的、要大寶石的卡片；家長專區、購買、刪除、返回、關閉（不在名單裡，名字裡有這些字的也擋）。
 *  4. 有視窗打開的時候。
 * 要加別的畫面：TAP34.add('畫面代號','按鈕的選擇器')。window.__d34oldtap=1 看改之前的樣子。沒有新台詞。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const SEL={title:'#go,#quest,#dress,#parkbtn',world:'.wnode',map:'.node',park:'.gzt,.gzci,.pcard',home29:'.h29hit,.h29go',practice:'.pmcat,.tcard','*':'.m34c,.m34go'};
const NOCLS=/lock|(^|[\s_-])lk([\s_-]|$)|gem34|m6v|buy|shop|iap|pay|del|trash|parent|pzone|back|close|ub22|soon/i,NOTXT=/購買|解鎖|刪除|刪掉|家長|爸爸媽媽|大寶石|[×xX✕]\s*\d/;
const NEAR=56;let T0=0,T1=0,dn=null,taps=[],PR=null;const API={why:'',SEL,bad:b=>bad(b),add:(k,q)=>{SEL[k]=SEL[k]?SEL[k]+','+q:q}};window.TAP34=API;const why=t=>{API.why=t};
const host=()=>document.querySelector('#screen'),busy=()=>!!document.querySelector('.overlay,.gztour,.coach');
{const _g=go;go=function(){if(!going)T0=performance.now();return _g.apply(this,arguments)}}
{const _s=show;show=function(){const r=_s.apply(this,arguments);T1=performance.now();dn=null;return r}}
const cls=b=>String((b.className&&b.className.baseVal!=null?b.className.baseVal:b.className)||'');
const paid=b=>{try{return b.matches('.wnode')&&window.__appOpen&&!window.__appOpen(+b.dataset.i)}catch(e){return false}};   // 還沒買的章節會跳出購買說明，不替她按
const bad=b=>b.disabled||paid(b)||b.getAttribute('aria-disabled')==='true'||'lock' in (b.dataset||{})||NOCLS.test(cls(b))||NOTXT.test(b.textContent||'');
const at=(x,y)=>{const q=[SEL[S.screen],SEL['*']].filter(Boolean).join(',');for(const t of document.elementsFromPoint(x,y)){if(t.closest('#wipe'))continue;const b=t.closest(q);return b&&host().contains(b)?b:null}return null};
// 同一顆按鈕（畫面重畫過也認得）
const key=b=>{const d=b.dataset||{};return [b.id,cls(b).split(/\s+/)[0],d.k||d.z||d.i||d.c||d.m||d.s||d.id||(b.textContent||'').replace(/\s+/g,'').slice(0,12)].join('|')};
// 畫面剛排好的時候卡片會移動：她點的是哪一顆，就按那一顆
const again=(x,y,k)=>{const a=at(x,y);if(a&&key(a)===k)return a;const q=[SEL[S.screen],SEL['*']].filter(Boolean).join(',');return [...host().querySelectorAll(q)].find(b=>{return key(b)===k&&b.getClientRects().length>0})||null};
const press=(b,x,y)=>{if(typeof b.click==='function')b.click();else b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}))};
document.addEventListener('pointerdown',e=>{const t=e.target,w=!!(t&&t.closest&&t.closest('#wipe')),q={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};dn=null;const old=taps;taps=old.filter(a=>q.t-a.t<6000).concat(q).slice(-12);
 if(!w||window.__d34oldtap||e.isPrimary===false)return;if(q.t<=T1)return why('畫面還沒出現');if(busy())return why('有視窗');
 // 連點：開始換頁前 2.5 秒內、或換頁途中，在同一個地方點過
 if(old.some(a=>a.t<=T1&&a.t>T0-2500&&Math.hypot(a.x-q.x,a.y-q.y)<NEAR))return why('連點');
 q.s=S.screen;q.T1=T1;dn=q},true);
document.addEventListener('pointercancel',()=>{dn=null},true);
// 剛替她按完，同一個地方緊接著又點：不算，才不會連著按到下一個畫面的東西
window.addEventListener('click',e=>{if(PR&&e.isTrusted&&performance.now()-PR.t<650&&Math.hypot(e.clientX-PR.x,e.clientY-PR.y)<NEAR){e.stopImmediatePropagation();e.preventDefault();why('連點')}},true);
document.addEventListener('pointerup',e=>{const d=dn;dn=null;if(!d||e.pointerId!==d.id||Math.hypot(e.clientX-d.x,e.clientY-d.y)>30||S.screen!==d.s||T1!==d.T1)return;const b0=at(d.x,d.y);if(!b0)return why('那裡沒有按鈕');if(bad(b0))return why('不替按這一種');
 const k0=key(b0),n0=taps.length&&taps[taps.length-1].t;let done=0;const real=c=>{if(c.target&&c.target.closest&&c.target.closest('#screen')&&!c.target.closest('#wipe'))done=1},end=()=>window.removeEventListener('click',real,true),t0=performance.now();window.addEventListener('click',real,true);   // 掛在 window：卡片自己的程式會把點擊攔下來，掛在 document 會看不到，變成按兩次
 const fire=()=>{if(done||S.screen!==d.s||T1!==d.T1||busy()||taps[taps.length-1].t!==n0){why('停下來：'+(done?'她自己點到了':busy()?'有視窗':'換了畫面或又點了別的'));return end()}
  if(going){if(performance.now()-t0<4000)setTimeout(fire,40);else end();return}end();const b=again(d.x,d.y,k0);if(!b||bad(b))return why('按鈕不在了');why('替按');PR=null;press(b,d.x,d.y);PR={x:d.x,y:d.y,t:performance.now()}};setTimeout(fire,40)},true);
}catch(e){console.log('n34dd',e)}}).toString()+')()')})();
