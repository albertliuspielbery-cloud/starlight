/* ================= 3.4 闖關裡的小迷宮（n36d6_lvmaze.js，A34）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 第 2～44 章（LIST 那幾章）的第 10 關，題目裡換一題成「那一章的小迷宮」，放在最後一題；原本的開場句、其他題目、獎品都不動。
 *   第 2～20 章換掉一題「綜合」（mix 抽到的）；第 21 章以後換掉一題那一章的三選一。季末（5、10、15…45）、第 11、14 章、防災（39）不換。
 * 題型 mz36:章：迷宮用 MZGEN36（6×6～8×6，照年齡；手機直的是 6×6～6×8），玩法、帶路、接朋友、鑰匙門都是星光迷宮那一套（n34d_maze.js 的 q36）。
 *   鑰匙的字＝那一章教的注音或字母（TEACH），前面的章還沒教字就輪流用學過的注音、數字、字母；要接的朋友＝那一章出題的朋友；地方照那一章（__MQ34.place）。
 * 走到小屋＝答對（right），星星、寶石、紀錄都走原本的流程。撿錯鑰匙不扣分（可能只是路過），跟星光迷宮一樣笑一笑跳回去。8 秒沒動、一直繞，寵物會帶路。
 * window.MZLV36={LIST,TEACH,spec(章,寬,高),has,frames}。沒有新台詞。window.__mzlv36off=1 不換。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof BUILD==='undefined'||!window.MZADV36||!window.MZGEN36||!window.__MZ33||!__MZ33.run)return;
const M33=window.__MZ33,G36=window.MZGEN36,GN=window.MZGEN33,DR=window.MZDRAW33;
const LIST=[2,3,4,6,7,8,9,12,13,16,17,18,19,21,22,23,24,26,27,28,29,31,32,33,34,36,37,38,41,42,43,44];
const TEACH={26:'ㄅㄆAB',27:'ㄇㄈCD',28:'ㄉㄊEF',29:'ㄋㄌGH',31:'ㄍㄎK',32:'ㄏLM',33:'ㄐㄑN',34:'ㄒOP',36:'ㄓㄔQ',37:'ㄕRS',38:'ㄖTU',41:'ㄙWX',42:'ㄧYZ',43:'ㄨab',44:'ㄩcd'};
const L1='手指拖著走，把走散的朋友帶回小屋吧！',L2='大家都回到小屋了！';
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
/* ---------- 鑰匙的字 ---------- */
const LOOK=['ㄇㄈㄩ','ㄋㄌㄎㄅ','ㄉㄌ','ㄗㄙㄕ','ㄓㄔ','ㄠㄡㄆ','ㄧㄒ','IJL','OQCGD','MNW','UV','PRB','EF','XYK','bd','ab','cd'];const like=(a,b)=>LOOK.some(g=>g.includes(a)&&g.includes(b));
const kindOf=c=>/[ㄅ-ㄩ]/.test(c)?'zy':'ab';
let last={};
function sym(ch,n){const T=TEACH[ch];if(!T){const k=['num','zy','ab'][ch%3];let s=null;try{s=M33.symbols(k,n)}catch(e){}return s&&s.length>=n?{k,s}:{k:'num',s:shuf(['1','2','3','4','5']).slice(0,n)}}
 const c=[...T],a=shuf(c).find(x=>x!==last[ch])||c[0];last[ch]=a;const k=kindOf(a),low=/[a-z]/.test(a);let P=[];Object.keys(TEACH).forEach(q=>{if(+q<=ch)P.push(...[...TEACH[q]].filter(x=>kindOf(x)===k&&/[a-z]/.test(x)===low))});if(P.length<n+2&&!low)P=P.concat(k==='zy'?[...'ㄅㄆㄇㄈ']:[...'ABCDE']);if(low)P=[...'abcdef'].slice(0,ch>=44?6:5);
 const o=[a];for(const x of shuf([...new Set(P)])){if(o.length>=n)break;if(!o.includes(x)&&!o.some(y=>like(x,y)))o.push(x)}for(const x of shuf(k==='zy'?[...'ㄅㄆㄇㄈㄉㄊㄋ']:low?[...'aefgh']:[...'ABCDEFGH'])){if(o.length>=n)break;if(!o.includes(x)&&!o.some(y=>like(x,y)))o.push(x)}return {k,s:o}}
/* ---------- 朋友：那一章出題的朋友，沒有走路關節圖的用站著、揮手兩張，走路是小跳步 ---------- */
const body=(k,p)=>{try{return String(roundBody(k,p||'stand')||'')}catch(e){return ''}};
const has=k=>body(k).length>200;
const FZ={dolphin:1,elephant:1.1};
function frames(k,px,o){const key='lv'+k+px;if(o.FC[key])return o.FC[key];const F=o.FC[key]={hopw:1},w=Math.round(px*1.12*o.DPR()),fix=s=>s.replace(/viewBox="[^"]*"/,`viewBox="${o.FV}"`);F.ready=(async()=>{F.idle=await o.raster(fix(body(k)),w,w);const v=body(k,'wave');F.c1=v.length>200?await o.raster(fix(v),w,w):F.idle;F.hop=F.idle;return F})();return F}
function friends(ch){const L=(CHAPTERS[ch-1]||{}).levels||[],h=[];L.forEach(l=>{const k=l.h0||l.helper;if(k&&k!=='star'&&!h.includes(k)&&has(k))h.push(k)});const a=h.filter(k=>k!=='owl'||h.length<3),b=[a[0],...shuf(a.slice(1))].filter(Boolean);while(b.length<2)b.push(['bunny','bear'].find(k=>!b.includes(k)));return b}
/* ---------- 大小 ---------- */
function spec(ch,w,h){const port=w<h?1:0,big=ch>=26?8:ch>=11?7:6,q=port?GN.MG.port:GN.MG.land;let c=port?6:big,r=port?big:6;const p=()=>Math.min(w/(c+q.l+q.r),h/(r+q.t+q.b));while(p()<46&&(c>5||r>5)){if(w/(c+q.l+q.r)<h/(r+q.t+q.b)?c>5:r<=5)c--;else r--}return {cols:c,rows:r,port,p:p()}}
const gadsOf=(ch,pl)=>ch<11?[]:ch<26||/^(rainbow|cloud)$/.test(pl)?['spring']:[ch%2?'spring':'portal'];
function gen(ch,w,h,pl,fun,nk,seed){const s=spec(ch,w,h);let m=null;for(let i=0;i<8&&!m;i++)m=G36.make({cols:s.cols,rows:s.rows,port:s.port,seed:((seed!=null?seed:Math.random()*4e9)+i*7919)>>>0,gads:i<5?gadsOf(ch,pl):[],keys:i<6?nk:2,friends:2,gems:2,fun:i<6?fun:[],want:.38,far:3,maxOff:5,tries:6});return m}
/* ---------- 題型 ---------- */
const PLC={4:'rainbow',28:'space'};   // 博物館不是海底；星星和星座用星空
const place=()=>{try{const c=(S.ch|0)+1;if(PLC[c])return PLC[c];const p=window.__MQ34&&__MQ34.place(1);return p||'forest'}catch(e){return 'forest'}};
const SIDE=()=>innerHeight<=520&&innerWidth>innerHeight*1.2;
function build(play,sp,arg){const ch=+arg||(S.ch|0)+1,pl=place(),nk=ch>=16?3:2,sy=sym(ch,nk);const stg=play.closest('.stage');if(stg){stg.classList.toggle('mqL',SIDE());stg.classList.add('mz36s')}
 setPrompt(ht(L1),[ht(L1)],sp);const host=document.createElement('div');host.className='mzqh';play.appendChild(host);
 let K=null,over=0,ro=null,sz='',tm=0;
 // 卡片剛好包住迷宮（旁邊看得到那一章的風景）；兩邊有空位就把朋友、寵物放在外面
 const PT=()=>innerHeight>innerWidth,fitH=()=>{const pt=PT(),tb=innerWidth>700,hb=pt?tb?78:58:0;host.style.width=host.style.height=host.style.flex='';host.classList.remove('in');host.classList.toggle('pt',pt);host.classList.toggle('tb',pt&&tb);const W=play.clientWidth-8,H=play.clientHeight-hb;if(W<60||H<60)return;
  const s=K?{cols:K.g.m.cols,rows:K.g.m.rows,port:K.g.m.port}:spec(ch,W,H),q=s.port?GN.MG.port:GN.MG.land,p=Math.min(W/(s.cols+q.l+q.r),H/(s.rows+q.t+q.b),124);
  if(pt){const h=Math.min(H,Math.round((s.rows+q.t+q.b)*p+Math.min(40,p*.7)));if(H-h>20){host.style.flex='0 0 auto';host.style.height=h+hb+'px'}return}
  const w=Math.min(W,Math.round((s.cols+q.l+q.r)*p+Math.min(46,p*.6)));host.style.width=w+'px';host.classList.toggle('in',!SIDE()&&(play.clientWidth-w)/2<86)};fitH();
 const alive=()=>host.isConnected&&S.screen==='stage';const seen=V2.mzlv36||0;
 const EMB={host,sym:sy,fr:friends(ch),hand:seen<2,q:{place:pl,tone:0,gads:gadsOf(ch,pl),size:'q',keys:nk,friends:2,nfun:1},
  make:(w,h,fun)=>gen(ch,w,h,pl,['bunny','flutter','chest','petal'].includes(fun[0])?fun:['chest'],nk,window.__mzlvseed),
  touch:()=>{try{idleArm()}catch(e){}},
  start:k=>{K=k;sz=host.clientWidth+'x'+host.clientHeight;const re=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!alive()){ro&&ro.disconnect();return}const n=host.clientWidth+'x'+host.clientHeight;if(n===sz||host.clientWidth<80)return;sz=n;if(K.g.state==='play')K.g.api.relay()},120)};addEventListener('resize',function rz(){if(!alive()){removeEventListener('resize',rz);return}setTimeout(()=>{if(alive()){if(stg)stg.classList.toggle('mqL',SIDE());fitH()}},90)});try{ro=new ResizeObserver(re);ro.observe(host)}catch(e){}
   // 一直沒動：寵物先帶路
   const w=()=>{if(!alive()||over)return;if(!K.g.moved&&!K.g.down&&K.g.state==='play'&&!document.body.classList.contains('speaking'))K.ask(true);if(!K.g.moved)setTimeout(w,9000)};setTimeout(w,11000)},
  fin:k=>{if(over)return;over=1;const g=k.g,h=g.house&&g.house.querySelector('span');if(h)h.innerHTML=DR.piece('house',true)[0];if(g.house)g.house.classList.add('lit');M33.FX.home();V2.mzlv36=Math.min(9,seen+1);try{save2()}catch(e){}setTimeout(()=>{if(alive())right(g.house||host,[praise(),{pause:250},ht(L2)])},k.calm?60:420)}};
 S.ans=sy.s[0];S.hint=()=>{if(K&&!over)K.ask()};S.__auto=()=>{if(!K||over)return;K.g.fr.forEach(f=>{if(f.m==='wait')f.m='in'});EMB.fin(K)};
 M33.run({q36:EMB})}
BUILD.mz36=function(play,sp,arg){try{return build(play,sp,arg)}catch(e){console.log('mz36 lv',e);window.__mzlverr=String(e&&e.stack||e);play.innerHTML='';S.__auto=null;return BUILD.quiz(play,sp,'')}};
{const _r=renderQ;renderQ=function(){try{document.querySelectorAll('.stage.mz36s').forEach(e=>e.classList.remove('mz36s'))}catch(e){}return _r.apply(this,arguments)}}
// 迷宮自己會帶路，不用「還在想嗎？」那幾句
{const _i=idleArm;idleArm=function(){try{if(S.screen==='stage'&&typeof curType==='function'&&curType()==='mz36'){idleClear();return}}catch(e){}return _i.apply(this,arguments)}}
try{Object.assign(TNAME,{mz36:'走迷宮'})}catch(e){}try{const l=AB.find(x=>x[0]==='life');if(l&&!l[3].includes('mz36'))l[3].push('mz36')}catch(e){}   // 學習報告：跟原本的迷宮一樣算「生活與自然」
/* ---------- 第 10 關換一題 ---------- */
function swap(i){const ch=(S.ch|0)+1;if(window.__mzlv36off||i!==9||S.pmode||!LIST.includes(ch)||!Array.isArray(S.qs)||S.qs.some(q=>/^mz36/.test(q)))return;const L=LEVELS[i];if(!L||L.reward!=='chapter')return;const q=S.qs;let at=-1;
 if(ch>=21){at=q.findIndex(x=>/^quiz:/.test(x));if(at<0)at=q.length-1}else{const own=L.qs.filter(x=>x!=='mix').map(x=>String(x).split(':')[0]);for(let k=0;k<q.length;k++){const t=String(q[k]).split(':')[0],j=own.indexOf(t);if(j>=0)own.splice(j,1);else{at=k;break}}if(at<0)at=q.length-1}
 q.splice(at,1);q.push('mz36:'+ch)}
{const _s=startLevel;startLevel=function(i){const q0=S.qs,r=_s.apply(this,arguments);try{if(S.qs!==q0&&S.level===i)swap(i)}catch(e){console.log('mz36 swap',e)}return r}}
window.MZLV36={LIST,TEACH,spec,gen,gadsOf,sym,friends,has,frames,place,swap};
{const s=document.createElement('style');s.textContent=`
.stage.mz36s .cast{display:none!important}.stage.mz36s .play{padding:0 4px!important;margin-bottom:40px!important;align-items:center!important;justify-content:stretch!important;min-height:0;display:flex!important;flex-direction:column!important}.mzqh{position:relative;flex:1 1 0;width:100%;min-width:0;min-height:0}
.mz33.mzq6{position:absolute;inset:0;height:auto;width:auto;padding:0!important;overflow:visible!important}.mzq6 .mzsc{border-radius:24px!important;box-shadow:0 0 0 4px #fff,0 8px 18px rgba(40,30,80,.35)!important}
.mzq6 .mzhud{position:absolute;right:calc(100% + 12px)!important;left:auto!important;top:6px!important;bottom:auto!important;width:auto!important;height:auto!important;padding:0!important;display:flex;flex-direction:column!important;align-items:flex-end;justify-content:flex-start!important;gap:8px;z-index:4}.mzq6 .mzfs,.mzq6 .mztr{flex-direction:column!important;width:auto!important;min-height:0;padding:6px!important;gap:3px!important;border-radius:24px!important;background:rgba(255,255,255,.9)!important}.mzq6 .mzf{width:54px;height:54px}.mzq6 .mztr i{width:36px;height:36px}
.mzq6 .mzpb{left:calc(100% + 12px)!important;right:auto!important;bottom:6px!important;top:auto!important;width:78px;height:62px}.mzq6 .mztip{font-size:20px}
.mzqh.in .mzhud{left:6px!important;right:auto!important;top:6px!important;align-items:flex-start}.mzqh.in .mzfs,.mzqh.in .mztr{flex-direction:row!important}.mzqh.in .mzf{width:32px;height:32px}.mzqh.in .mztr i{width:24px;height:24px}.mzqh.in .mzpb{left:auto!important;right:6px!important;bottom:6px!important}
.stage.mz36s.mqL .play{right:14px!important;bottom:10px!important;margin:0!important;overflow:visible!important}.stage.mz36s.mqL .mzhud{top:auto!important;bottom:2px!important;right:calc(100% + 76px)!important}.stage.mz36s.mqL .mzfs,.stage.mz36s.mqL .mztr{flex-direction:row!important;padding:3px 8px!important}.stage.mz36s.mqL .mzpb{left:auto!important;right:calc(100% + 10px)!important;bottom:2px!important}
.mzqh.pt .mzsc{margin-bottom:58px}.mzqh.pt .mzhud{top:auto!important;bottom:3px!important;left:4px!important;right:auto!important;flex-direction:row!important;align-items:center}.mzqh.pt .mzfs,.mzqh.pt .mztr{flex-direction:row!important;padding:3px 8px!important}.mzqh.pt .mzf{width:36px;height:36px}.mzqh.pt .mztr i{width:26px;height:26px}.mzqh.pt .mzpb{bottom:1px!important;right:4px!important;left:auto!important;width:68px;height:54px}.mzqh.pt .mztip{font-size:17px;max-width:94%;width:max-content}
.mzqh.pt.tb .mzsc{margin-bottom:78px}.mzqh.pt.tb .mzfs,.mzqh.pt.tb .mztr{padding:5px 12px!important;gap:6px!important}.mzqh.pt.tb .mzf{width:52px;height:52px}.mzqh.pt.tb .mztr i{width:36px;height:36px}.mzqh.pt.tb .mzpb{width:92px;height:70px}.mzqh.pt.tb .mztip{font-size:20px}
@media (max-height:500px){.mzq6 .mzsc{border-radius:18px!important}.mzq6 .mzf{width:32px;height:32px}.mzq6 .mztr i{width:24px;height:24px}.mzq6 .mzpb{width:58px!important;height:50px!important;border-radius:26px}.mzq6 .mztip{font-size:16px;max-width:92%}}
`;document.head.appendChild(s)}
}catch(e){console.log('n36d6',e)}}).toString()+')()')})();
