/* ================= 3.3 舊的迷宮題換新（n34d3_mazeq.js，D33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 闖關、自由練習裡的兩種走格子題，換成跟「星光迷宮」一樣的畫面和走法：
 *   1. 走到蘑菇小屋（base BUILD.maze，4×4～6×6）：樹、珊瑚、雪、糖果、雲……照那一章的地方當牆，主角真的走過去。
 *   2. 踩石頭、地圖帶路（h22、h24 的 maze:h22:…）：踏腳石放在那個地方的小路上，外面一圈牆，寵物用走的。
 * 手指拖著走，也可以照舊點旁邊的格子。題目、答案（S.ans）、對錯、提示、跳過、語音、存檔全部是原本的程式在跑：
 *   這裡只換畫面；手指走到哪一格，就替她點那一格原本的按鈕。拖著走碰到牆只掉葉子，不算錯；點牆還是照舊。
 * 沒有 C33 的 MAZEART33 或出錯，就是原本的樣子。window.__mq34off=1 可以整個關掉（比較用）。沒有新台詞。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof BUILD==='undefined'||typeof BUILD.maze!=='function')return;
const API=()=>window.__MZ33&&__MZ33.API?__MZ33.API():null;const ART=()=>{const M=window.MAZEART33;return M&&M.on!==false&&typeof M.theme==='function'&&typeof M.bake==='function'?M:null};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};const DPR=()=>Math.min(2,window.devicePixelRatio||1);
const $1=(s,r)=>r.querySelector(s),$a=(s,r)=>[...r.querySelectorAll(s)];
/* 這一章用哪個地方：先看關卡的場景，再看章 */
const DEC={forest:'forest',rainbow:'rainbow',sea:'sea',cloud:'cloud',ice:'ice',candy:'candy',space:'space',lake:'sea',garden:'forest',farm:'forest'};
const CHP={1:'forest',2:'rainbow',3:'cloud',4:'sea',5:'rainbow',6:'sea',7:'cloud',8:'ice',9:'candy',10:'space',13:'cloud',14:'rainbow',15:'rainbow',17:'cloud',20:'rainbow',21:'candy',22:'space',25:'rainbow',26:'space',27:'space',28:'ice',31:'candy',32:'rainbow',33:'candy',34:'candy',35:'rainbow',38:'sea',39:'cloud',41:'cloud',42:'rainbow',43:'cloud',45:'rainbow'};
let lastP='';
function place(base){try{const pr=!!(S.pmode&&S.pmode.k);if(!pr){const d=((LEVELS[S.level]||{}).decor)||'';if(DEC[d])return DEC[d];return CHP[(S.ch|0)+1]||'forest'}
 // 自由練習：學過的地方輪流
 const n=S.chDone|0,L=[['forest',1],['rainbow',5],['sea',6],['cloud',7],['ice',8],['candy',9],['space',10]].filter(q=>q[1]===1||n>=q[1]).map(q=>q[0]);const M=L.filter(x=>x!==lastP);return lastP=(M.length?M:L)[Math.floor(Math.random()*(M.length||L.length))]}catch(e){return 'forest'}}
/* 蘑菇小屋（題目說的就是蘑菇小屋，每個地方都是這一間） */
const MUSH=lit=>{const w=lit?'#FFE98A':'#A9D3EA';return `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="mqr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8E86"/><stop offset="1" stop-color="#E8505A"/></linearGradient><linearGradient id="mqs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBEE"/><stop offset="1" stop-color="#F3DDB8"/></linearGradient></defs><ellipse cx="60" cy="113" rx="44" ry="6" fill="#2A2A4A" opacity=".2"/><path d="M34 58H86Q84 82 92 106Q94 113 86 113H34Q26 113 28 106Q36 82 34 58Z" fill="url(#mqs)"/><path d="M6 60Q8 10 60 8Q112 10 114 60Q114 72 100 71Q60 80 20 71Q6 72 6 60Z" fill="url(#mqr)"/><path d="M16 48Q22 22 48 16" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>${[[38,30,8],[72,24,9],[94,46,8],[24,56,6],[58,50,9],[84,64,5]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.82}" fill="#fff"/>`).join('')}<path d="M50 113V94Q50 82 60 82Q70 82 70 94V113Z" fill="#A9683A"/><path d="M60 84V112" stroke="#8A5230" stroke-width="2" opacity=".6"/><circle cx="66" cy="99" r="2.4" fill="#FFE27A"/>${[40,80].map(x=>`<circle cx="${x}" cy="90" r="7.4" fill="#fff"/><circle cx="${x}" cy="90" r="5.4" fill="${w}"/><path d="M${x} 85V95M${x-5} 90H${x+5}" stroke="#fff" stroke-width="1.8"/>`).join('')}${lit?'<circle cx="40" cy="90" r="14" fill="#FFE98A" opacity=".3"/><circle cx="80" cy="90" r="14" fill="#FFE98A" opacity=".3"/>':''}</svg>`};
/* 掉幾片葉子（珊瑚、雪花、星星…照地方的顏色） */
function bits(host,x,y,z,T,n){if(RM())return;const c=(T&&T.chip)||['#66C169','#B6EE96'];for(let i=0;i<n;i++){const e=document.createElement('i');e.className='mqb';e.style.cssText=`left:${x}px;top:${y}px;width:${z}px;height:${z}px;background:${c[i%c.length]};--x:${((Math.random()-.5)*z*5).toFixed(0)}px;--y:${(z*(1.6+Math.random()*2)).toFixed(0)}px`;host.appendChild(e);setTimeout(()=>e.remove(),700)}}
/* 拖著走的時候，「往右、往右、往右」不要一直念：同一個方向 1.2 秒內只念一次 */
const Q={drag:0,t:0,w:''};
{const _s=say;say=function(p){try{if(Q.drag){const L=(Array.isArray(p)?p:[p]).filter(x=>typeof x==='string');if(L.length===1&&/^往[上下左右]/.test(L[0])){const n=Date.now();if(L[0]===Q.w&&n-Q.t<1200)return Promise.resolve();Q.w=L[0];Q.t=n}}}catch(e){}return _s.apply(this,arguments)}}
/* 手指：el(x,y)＝手指下面那一格；go(el,中間嗎)＝試著走過去 */
function finger(host,o){let d=null,dn=0;const inC=(el,e,k)=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;return x>k&&x<1-k&&y>k&&y<1-k};
 host.style.touchAction='none';
 host.addEventListener('pointerdown',e=>{if(d||e.button>0)return;d={id:e.pointerId,x:e.clientX,y:e.clientY,mv:0,bad:0};o.touch&&o.touch()});
 const mv=e=>{if(!d||d.id!==e.pointerId)return;if(!d.mv&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<9)return;if(!d.mv){d.mv=1;try{host.setPointerCapture(e.pointerId)}catch(_){}}if(d.bad||S.lock)return;const el=o.at(e.clientX,e.clientY);if(!el)return;Q.drag=1;try{if(o.go(el,k=>inC(el,e,k),e)==='bad')d.bad=1}finally{Q.drag=0}};
 host.addEventListener('pointermove',mv);const up=e=>{if(!d||e&&e.pointerId!=null&&e.pointerId!==d.id)return;if(d.mv)dn=Date.now();d=null};['pointerup','pointercancel','lostpointercapture'].forEach(k=>host.addEventListener(k,up));
 // 拖完放手的那一下不算點
 host.addEventListener('click',e=>{if(Date.now()-dn<260){e.stopPropagation();e.preventDefault();return}
  // 點到兩格中間的縫：算最近的那一格
  if(!e.target.closest('button')){const el=o.at(e.clientX,e.clientY);if(el&&inC(el,e,-.12))el.click()}},true);
 const off=()=>{if(!host.isConnected){document.removeEventListener('visibilitychange',off);removeEventListener('blur',off);return}d=null};document.addEventListener('visibilitychange',off);addEventListener('blur',off)}
const cellFrom=(host,sel)=>(x,y)=>{// 用格子的位置算，手指在牆上也找得到是哪一格
 const L=host.__cells||(host.__cells=$a(sel,host));const a=L[0].getBoundingClientRect(),z=L[L.length-1].getBoundingClientRect();const W=host.__w,H=host.__h;const cx=Math.floor((x-a.left)/((z.right-a.left)/W)),cy=Math.floor((y-a.top)/((z.bottom-a.top)/H));if(cx<-1||cy<-1||cx>W||cy>H)return null;return L[Math.max(0,Math.min(H-1,cy))*W+Math.max(0,Math.min(W-1,cx))]};
/* 橫放的手機：題目放左邊、迷宮放中間用滿整個高度、主角在右邊（不然一格只有 20 幾點，手指太難走） */
const SIDE=()=>innerHeight<=520&&innerWidth>innerHeight*1.2;const side=play=>{const s=play.closest('.stage');if(s)s.classList.toggle('mqL',SIDE())};
{const _r=renderQ;renderQ=function(){try{$a('.stage.mqL',document).forEach(e=>e.classList.remove('mqL'))}catch(e){}return _r.apply(this,arguments)}}
/* 可以用的地方多大 */
const room=play=>{const W=play.clientWidth,H=play.clientHeight;const o=[...play.children].filter(e=>!e.classList.contains('mazewrap')&&!e.classList.contains('h22mzw')&&getComputedStyle(e).position!=='absolute').reduce((s,e)=>s+e.offsetHeight+10,0);return [W,Math.max(120,H-o)]};
const watch=(play,host,f)=>{let k='',t=0;const run=()=>{if(!host.isConnected){try{ro.disconnect()}catch(e){}removeEventListener('resize',later);return}side(play);const [w,h]=room(play);const n=Math.round(w)+'x'+Math.round(h);if(n===k||w<40)return;k=n;f(w,h)};const later=()=>{clearTimeout(t);t=setTimeout(run,60)};let ro=null;try{ro=new ResizeObserver(later);ro.observe(play)}catch(e){}addEventListener('resize',later);run();return run};

/* ================= 1. 走到蘑菇小屋 ================= */
function skin1(play){const wrap=$1('.mazewrap',play),mz=$1('.maze',play),A=API(),M=ART();if(!wrap||!mz||!A||!M)return;const cells=$a('.cell',mz),N=Math.round(Math.sqrt(cells.length));if(N<3||N*N!==cells.length)return;const T=M.theme(place(1),0);const calm=RM();
 const op=cells.map(c=>!c.classList.contains('tree')),open=op.map((v,i)=>{if(!v)return 0;const x=i%N,y=i/N|0;return (y>0&&op[i-N]?1:0)|(x<N-1&&op[i+1]?2:0)|(y<N-1&&op[i+N]?4:0)|(x>0&&op[i-1]?8:0)});const goal=N*N-1;
 wrap.classList.add('mq34');wrap.__w=wrap.__h=N;mz.__w=mz.__h=N;const lay=document.createElement('div');lay.className='mql';wrap.appendChild(lay);const hs=document.createElement('div');hs.className='mqh';hs.innerHTML=MUSH(false);lay.appendChild(hs);
 let c=40,cv=null,act=null;const st={cur:0,q:[],x:0,y:0,ph:0,t:0,run:0,done:0};
 const px=i=>(.35+(i%N)+.5)*c,py=i=>(.35+(i/N|0)+.72)*c;
 const put=f=>{if(!act)return;act.set(f);act.put(st.x,st.y,0);act.z(20+Math.round(st.y/c*2)*2+1)};
 watch(play,wrap,(W,H)=>{c=Math.min(Math.min(W*.985,H*.985,640)/(N+.7),104);const s=c*(N+.7);wrap.style.cssText=`width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;aspect-ratio:auto;flex:none`;mz.style.inset='auto';mz.style.gap='0';mz.style.left=mz.style.top=(c*.35).toFixed(1)+'px';mz.style.width=mz.style.height=(c*N).toFixed(1)+'px';
  const b=T.bake({cols:N,rows:N,open},{cell:c,dpr:DPR()});b.className='mqc';b.style.left=b.style.top=(c*.35-b.__mz.pad).toFixed(1)+'px';if(cv)cv.remove();cv=b;wrap.insertBefore(b,wrap.firstChild);
  const hz=c*1.36;hs.style.cssText=`left:${(px(goal)-hz/2).toFixed(1)}px;top:${((.35+N)*c-c*.06-hz).toFixed(1)}px;width:${hz.toFixed(1)}px;height:${hz.toFixed(1)}px;z-index:${20+Math.round((N-.1)*2)*2-2}`;
  if(act)act.rm();const hh=Math.max(c*1.24,40);const F=A.heroFrames(Math.round(hh));act=A.Actor(lay,'',hh*A.HV[2]/172,hh*A.HV[3]/172,A.HFOOT,F);st.x=px(st.cur);st.y=py(st.cur);st.q=[];put('idle');F.ready.then(()=>{if(wrap.isConnected&&!st.run)put('idle')})});
 const step=now=>{if(!wrap.isConnected){st.run=0;return}const dt=Math.min(.05,(now-st.t)/1000||.016);st.t=now;if(!st.q.length){st.run=0;put('idle');if(st.done)cheer();return}let d=(calm?1e6:c*Math.min(11,3.4+st.q.length*1.7))*dt;while(d>0&&st.q.length){const g=st.q[0],dx=px(g)-st.x,dy=py(g)-st.y,L=Math.hypot(dx,dy);if(L<=d){st.x=px(g);st.y=py(g);d-=L;st.q.shift()}else{st.x+=dx/L*d;st.y+=dy/L*d;d=0}}st.ph+=dt*11;put('w'+(Math.floor(st.ph*1.5)%8));if(Math.floor(st.ph*.36)!==st.sf){st.sf=Math.floor(st.ph*.36);A.FX.step()}requestAnimationFrame(step)};
 const cheer=()=>{hs.innerHTML=MUSH(true);A.FX.home();if(calm){put('c1');return}let i=0;const f=()=>{if(!wrap.isConnected)return;put(i%2?'c1':'c2');if(i++<9)setTimeout(f,220);else put('idle')};f()};
 const moved=i=>{st.cur=i;st.q.push(i);if(i===goal)st.done=1;if(!st.run){st.run=1;st.t=performance.now();requestAnimationFrame(step)}};
 // 原本的按鈕照舊；走成功了就讓主角走過去
 const adj=(a,b)=>Math.abs(a%N-b%N)+Math.abs((a/N|0)-(b/N|0))===1;const tap=i=>{const L=S.lock;const ok=!L&&op[i]&&adj(st.cur,i);const r=orig[i].call(cells[i]);if(ok)moved(i);else if(!L&&!op[i]){const k=c*.13;A.FX.leaf();bits(lay,px(i),py(i)-c*.5,k,T,6)}return r};const orig=cells.map(x=>x.onclick||(()=>{}));cells.forEach((x,i)=>x.onclick=()=>tap(i));
 let bt=0;finger(wrap,{at:cellFrom(mz,'.cell'),go:(el,mid,e)=>{const i=cells.indexOf(el);if(i<0||i===st.cur)return;if(!op[i]){const n=performance.now();if(n-bt>900&&mid(.2)){bt=n;A.FX.leaf();const r=lay.getBoundingClientRect(),z=r.width/lay.offsetWidth||1;bits(lay,(e.clientX-r.left)/z,(e.clientY-r.top)/z,c*.13,T,4)}return}
   // 手指畫得快：中間的格子一格一格幫她走
   const P=new Int16Array(N*N).fill(-1),D=new Int16Array(N*N).fill(-1),q=[st.cur];D[st.cur]=0;for(let k=0;k<q.length;k++){const a=q[k];if(a===i)break;for(const [w,b] of [[1,-N],[2,1],[4,N],[8,-1]])if(open[a]&w&&D[a+b]<0){D[a+b]=D[a]+1;P[a+b]=a;q.push(a+b)}}if(D[i]<1||D[i]>5||D[i]===1&&!mid(.1))return;const path=[];for(let a=i;a!==st.cur;a=P[a])path.unshift(a);for(const a of path){if(S.lock)break;tap(a)}}});
 play.__mq={st,N,tap}}

/* ================= 2. 踩石頭、地圖帶路 ================= */
function skin2(play){const box=$1('.h22mzw',play),grid=$1('.h22mz',play),tok=$1('.h22tok',play),A=API(),M=ART();if(!box||!grid||!A||!M)return;const cells=$a('.h22mc',grid);const w=+grid.style.getPropertyValue('--w'),h=+grid.style.getPropertyValue('--h');if(!(w>1&&h>1)||cells.length!==w*h)return;const map=box.classList.contains('h22map');const T=M.theme(place(0),0);
 box.classList.add('mq34b');if(map)box.classList.add('mp');grid.__w=w;grid.__h=h;const open=cells.map((_,i)=>{const x=i%w,y=i/w|0;return (y>0?1:0)|(x<w-1?2:0)|(y<h-1?4:0)|(x>0?8:0)});let cv=null,c=60;
 watch(play,grid,(W,H)=>{c=Math.min(W*.985/(w+.7),H*.985/(h+.7),118);grid.style.width=(c*(w+.7)).toFixed(1)+'px';grid.style.height=(c*(h+.7)).toFixed(1)+'px';grid.style.gridTemplateColumns=`repeat(${w},${c.toFixed(2)}px)`;grid.style.gridTemplateRows=`repeat(${h},${c.toFixed(2)}px)`;grid.style.setProperty('--c',c.toFixed(1)+'px');const b=T.bake({cols:w,rows:h,open},{cell:c,dpr:DPR()});b.className='mqc';b.style.left=b.style.top=(c*.35-b.__mz.pad).toFixed(1)+'px';if(cv)cv.remove();cv=b;grid.insertBefore(b,grid.firstChild)});
 const sv=tok&&tok.querySelector('svg');if(sv)sv.classList.add('g7on');const cur=()=>cells.findIndex(x=>x.classList.contains('tokon'));let wt0=0;
 // 寵物用走的：移動的時候腳會動，往左往右會轉身
 const orig=cells.map(x=>x.onclick||(()=>{}));const tap=i=>{const a=cur(),L=S.lock;const m0=S.miss;const r=orig[i].call(cells[i]);const b=cur();if(b!==a&&b>=0){A.FX.step();try{if(b%w!==a%w)PET28.face(tok,b%w>a%w?'R':'L');PET28.walk(tok,true);clearTimeout(wt0);wt0=setTimeout(()=>PET28.walk(tok,false),340)}catch(e){}return 'ok'}if(!L&&S.miss>m0)return 'bad';return r};cells.forEach((x,i)=>x.onclick=()=>{tap(i)});
 let lt=-1;finger(grid,{touch:()=>{lt=-1},at:cellFrom(grid,'.h22mc'),go:(el,mid)=>{const i=cells.indexOf(el),a=cur();if(i<0||a<0)return;if(i===a){lt=-1;return}if(i===lt||Math.abs(i%w-a%w)+Math.abs((i/w|0)-(a/w|0))!==1||!map&&(el.classList.contains('been')||el.classList.contains('st')))return;if(!mid(.2))return;lt=i;return tap(i)}})}

/* ================= 接上 ================= */
{const _m=BUILD.maze;BUILD.maze=function(play){const r=_m.apply(this,arguments);if(r===false||window.__mq34off)return r;try{if($1('.mazewrap .maze',play))skin1(play);else if($1('.h22mz',play))skin2(play)}catch(e){console.log('mq34',e)}return r}}
{const s=document.createElement('style');s.id='mq34css';s.textContent=`
.mqc{position:absolute;pointer-events:none;z-index:0}.mql{position:absolute;inset:0;pointer-events:none;z-index:3}.mqh{position:absolute;filter:drop-shadow(0 0 7px rgba(255,240,170,.95))}.mqh svg{width:100%;height:100%;display:block}
.mq34{max-width:none!important;max-height:none!important;filter:drop-shadow(0 8px 12px rgba(20,20,60,.3))}.mq34 .maze{z-index:2}.mq34 .mtoken{display:none!important}
.stage .mq34 .maze .cell,.stage.rd40on .mq34 .maze .cell{background:none!important;border:0!important;box-shadow:none!important;border-radius:50%;animation:none;padding:0;touch-action:none}.mq34 .cell>svg{display:none}
.mq34 .cell::before,.mq34 .cell::after{content:'';position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none}
.mq34 .cell.seen::before{width:24%;height:24%;background:#FF9FC4;opacity:.85;box-shadow:0 0 0 2px rgba(255,255,255,.8)}
.mq34 .cell.near::after{width:52%;height:52%;border:4px solid #FFAE1F;background:rgba(255,236,150,.7);box-sizing:border-box;box-shadow:0 0 0 2px rgba(255,255,255,.85),0 0 10px rgba(255,190,60,.9);animation:mqn 1.3s ease-in-out infinite}.mq34 .cell.near.goal::after{width:96%;height:96%;top:50%}
.mq34 .cell.hintglow::after{width:78%;height:78%;border:5px solid #FF9A2A;background:rgba(255,226,120,.8);box-shadow:0 0 18px 5px rgba(255,214,90,.95);box-sizing:border-box;animation:mqn .8s ease-in-out infinite}@keyframes mqn{0%,100%{opacity:.78}50%{opacity:1}}
.mqb{position:absolute;border-radius:60% 20% 60% 20%;pointer-events:none;z-index:900;animation:mqb .68s ease-out forwards}@keyframes mqb{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(200deg);opacity:0}}
.mq34b .h22mz{padding:0!important;gap:0!important;border:0!important;background:none!important;box-shadow:none!important;aspect-ratio:auto!important;max-width:none!important;justify-content:center;align-content:center;filter:drop-shadow(0 8px 12px rgba(20,20,60,.3))}
.mq34b .h22mc{z-index:1;margin:calc(var(--c)*.085);touch-action:none;overflow:visible}.mq34b .h22tok{z-index:3}.mq34b .h22tok svg{width:96%;height:96%;filter:none;overflow:visible}
.mq34b .h22mc.stone{border-radius:47% 53% 45% 55%/52% 46% 54% 48%!important;background:radial-gradient(circle at 34% 24%,#FFFFFF 0,#FBF7EE 45%,#E4DBCB 100%)!important;box-shadow:0 calc(var(--c)*.06) 0 #B9AC98,0 calc(var(--c)*.1) 7px rgba(40,30,20,.35)}.mq34b .h22mc.stone:nth-child(3n){border-radius:54% 46% 52% 48%/46% 54% 48% 52%!important}.mq34b .h22mc.stone:nth-child(4n+1){border-radius:50% 50% 44% 56%/55% 48% 52% 45%!important}
.mq34b .h22mc.st{border-radius:26%;background:#FFF3C4;box-shadow:0 calc(var(--c)*.05) 0 #DDBB6A,0 calc(var(--c)*.08) 6px rgba(40,30,20,.3)}
.mq34b .h22mc.stone.been{background:radial-gradient(circle at 34% 24%,#FFF6C8 0,#FFE08A 60%,#F2BE4A 100%)!important;color:#5A3A10}
.mq34b .h22mc.near{box-shadow:0 calc(var(--c)*.06) 0 #C99A3A,0 0 0 4px #FFC23A,0 0 14px 4px rgba(255,214,90,.9)}
.mq34b .h22mc.hintglow{box-shadow:0 0 0 6px #FF9A2A,0 0 20px 7px rgba(255,214,90,.95)}
.mq34b.mp .h22mc:not(.pl):not(.st){background:none!important;box-shadow:none}.mq34b.mp .h22mc:not(.pl):not(.st)::after{content:'';width:20%;height:20%;border-radius:50%;background:rgba(150,110,60,.28)}.mq34b.mp .h22mc:not(.pl):not(.st).been::after{background:#FF9FC4;box-shadow:0 0 0 2px #fff;width:26%;height:26%}
.mq34b.mp .h22mc:not(.pl):not(.st).near::after{width:54%;height:54%;background:rgba(255,236,150,.6);border:3px solid #FFC23A;box-sizing:border-box;box-shadow:0 0 10px rgba(255,214,90,.9)}.mq34b.mp .h22mc:not(.pl):not(.st).hintglow::after{width:76%;height:76%;background:rgba(255,226,120,.85);border:5px solid #FF9A2A;box-sizing:border-box}
.mq34b.mp .h22mc.pl{border-radius:20%;background:#FFFDF5!important;box-shadow:0 calc(var(--c)*.05) 0 #D8B98A,0 calc(var(--c)*.09) 7px rgba(40,30,20,.3)}.mq34b.mp .h22mc.pl.near{box-shadow:0 0 0 4px #FFC23A,0 0 14px 4px rgba(255,214,90,.9)}.mq34b.mp .h22mc.pl.been{background:#FFE9A8!important}
.mq34b .h22mc.stone.end::after{bottom:4%;background:#FFE3EC;border-radius:8px;padding:1px 5px;font-weight:800;font-size:clamp(11px,calc(var(--c)*.17),15px)}.mq34b .h22mc.stone.end b,.mq34b .h22mc.stone.end .h22lob{transform:translateY(-10%)}
.mq34b .h22mc small{font-size:clamp(11px,calc(var(--c)*.19),17px)}.mq34b .h22mc b{font-size:calc(var(--c)*.42)}.mq34b .h22mc .h24zy{font-size:calc(var(--c)*.44)}.mq34b .h22mc .h24eq{font-size:calc(var(--c)*.27)}

.stage.mqL .talk{position:absolute!important;left:12px;top:10px;width:32%;height:auto!important;flex-direction:column;align-items:flex-start;gap:6px;z-index:2}.stage.mqL .talk .helper{width:64px!important;height:64px!important;flex:none;margin:0 0 0 6px}.stage.mqL .talk .bubble{width:100%;flex:none;box-sizing:border-box;min-height:0;height:auto!important;padding:8px 10px!important}.stage.mqL .talk .bubble::before,.stage.mqL .talk .bubble::after{display:none}.stage.mqL .talk .prompt{font-size:18px!important;line-height:1.4!important;white-space:normal}.stage.mqL .talk .speak{position:absolute!important;right:4px;top:-66px;width:56px!important;height:56px!important}
.stage.mqL .play{position:absolute!important;left:calc(32% + 20px);right:112px;top:8px;bottom:8px;width:auto!important;height:auto!important;margin:0!important;padding:0!important;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:visible}.stage.mqL .cast{position:absolute!important;left:14px;right:14px;bottom:12px;pointer-events:none}
@media (prefers-reduced-motion:reduce){.mq34 *,.mq34b *{animation:none!important}}body.lite .mq34 *,body.lite .mq34b *{animation:none!important}
`;document.head.appendChild(s)}
window.__MQ34={place,skin1,skin2};
}catch(e){console.log('n34d3 mazeq',e)}}).toString()+')()')})();
