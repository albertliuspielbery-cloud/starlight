/* ================= 2.8 寵物走路／轉身系統（n28a_petrig.js）—— 2026-12-05 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 從 petSVG 一處做（接在 n27k 外面）：照每隻的「部位定義」（PET28.def）把腳、頭、五官、尾巴、翅膀／鰭包成 <g class="p8-…">，
 * 走路＝腳交替踏步＋整隻上下 2～3px＋尾巴快搖；轉身＝頭先轉→身體跟上→中間一格（正面或斜側）→新方向，鏡像只在中間那一格切換。
 * 整隻不放大縮小；只轉、移部位。沒有定義的寵物照舊。reduced-motion／body.lite：不走路動畫、轉身直接換。
 * 說明：dev/pet28api.txt */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof petSVG!=='function')return;
const DEF={};let SEQ=0;
const elEnd=(window.__g27pm&&window.__g27pm.elEnd)||function(s,i){const re=/<(\/?)([a-zA-Z]+)\b[^>]*?(\/?)>/g;re.lastIndex=i;let d=0,m;
 while((m=re.exec(s))){if(m[1])d--;else if(!m[3])d++;if(d<=0)return re.lastIndex}return -1};
const MISS={};
function findStart(s,mk){if(mk[0]==='.'){const c=mk.slice(1).replace(/[^\w-]/g,'');const re=new RegExp('<[a-zA-Z]+\\b[^>]*?\\sclass="(?:[^"]*\\s)?'+c+'(?:\\s[^"]*)?"');const m=re.exec(s);return m?m.index:-1}
 const i=s.indexOf(mk);return i}
function origin(s,i){const tag=s.slice(i,s.indexOf('>',i));const m=/transform-origin:\s*([-\d.]+)px\s+([-\d.]+)px/.exec(tag);return m?[+m[1],+m[2]]:null}
// 一項包裝：[角色, 起點(字串|陣列), (n,) ox, oy]
function wrapOne(s,it,D,kind){
 const role=it[0];let mk=it[1],n=1,ox,oy;
 if(it.length>=5){n=it[2];ox=it[3];oy=it[4]}else{ox=it[2];oy=it[3]}
 const mks=Array.isArray(mk)?mk:[mk];const ext=[];
 for(const m of mks){const i=findStart(s,m);if(i<0||s[i]!=='<'){(MISS[kind]=MISS[kind]||[]).push(role+' '+m);return s}
  let e=i;for(let k=0;k<(Array.isArray(mk)?1:n);k++){const j=k===0?i:s.indexOf('<',e);if(j<0||s[j+1]==='/'||(k>0&&s.slice(e,j).trim()))break;const x=elEnd(s,j);if(x<0)return s;e=x}
  if(ox==null){const o=origin(s,i);if(o){ox=o[0];oy=o[1]}}
  ext.push([i,e])}
 ext.sort((a,b)=>a[0]-b[0]);for(let k=1;k<ext.length;k++)if(ext[k][0]<ext[k-1][1])return s;
 if(ox==null){ox=D.cx;oy=D.ground-40}
 let cls='p8p p8-'+role;if(/^leg/.test(role))cls+=ox>=D.cx?' p8lf':' p8lb';
 const st=`style="transform-origin:${ox}px ${oy}px"`;
 let inner=ext.map(([a,b])=>s.slice(a,b)).join('');
 let g=role==='head'?`<g class="${cls}" ${st}><g class="p8-hn" ${st}>${inner}</g></g>`:`<g class="${cls}" ${st}>${inner}</g>`;
 let out='',p=0;ext.forEach(([a,b],k)=>{out+=s.slice(p,a)+(k===0?g:'');p=b});out+=s.slice(p);return out}
// 頭上戴的（帽子、髮夾、寶寶的捲毛）畫在整張圖最外層：收進「頭」那一組，頭往前移、點頭的時候才會跟著走
const HATG=/^<g\b[^>]*\stransform="[^"]*translate\(\s*-85[ ,]+-24\s*\)\s*"/;
function hats(s){const h=s.indexOf('<g class="p8-hn"');if(h<0)return s;let i=s.indexOf('>')+1,T='',o=s.slice(0,i);const end=s.lastIndexOf('</svg>');
 while(i<end){const j=s.indexOf('<',i);if(j<0||j>=end||s[j+1]==='/')break;const e=elEnd(s,j);if(e<0)return s;const x=s.slice(j,e);if(HATG.test(x))T+=x;else o+=s.slice(i,j)+x;i=e}
 if(!T)return s;o+=s.slice(i);const k=o.indexOf('<g class="p8-hn"'),e=elEnd(o,k);if(k<0||e<0)return s;return o.slice(0,e-4)+T+o.slice(e-4)}
function rig(kind,s){const D=DEF[kind];if(!D||typeof s!=='string'||s.indexOf('<svg')!==0||s.indexOf('p8r')>0)return s;
 try{if(D.pre)s=D.pre(s)}catch(e){}
 for(const it of D.wrap||[]){try{s=wrapOne(s,it,D,kind)}catch(e){}}
 try{s=hats(s)}catch(e){}
 const te=s.indexOf('>')+1,ce=s.lastIndexOf('</svg>');if(te<=0||ce<te)return s;
 const u='p8'+(++SEQ)+'_';let fr='';try{if(D.front)fr=`<g class="p8front">${D.front(u)}</g>`}catch(e){}
 const org=`style="transform-origin:${D.cx}px ${D.ground}px"`;
 let tag=s.slice(0,te-1);
 const cl=`p8r p8v-${D.view} p8g-${D.gait} p8n${D.face}`+(fr?' p8hasf':'');
 if(/\sclass="/.test(tag))tag=tag.replace(/\sclass="/,` class="${cl} `);else tag+=` class="${cl}"`;
 tag+=` data-p8k="${kind}"`;
 const vb=/viewBox="([^"]+)"/.exec(tag);const vv=vb?vb[1].split(/[\s,]+/).map(Number):[0,0,100,100];const mx=D.mirX!=null?D.mirX:vv[0]+vv[2]/2;
 let wb='';try{if(D.walk)wb=`<g class="p8wbm" style="transform-origin:${D.cx}px ${D.ground}px"><g class="p8wb">${D.walk(u)}</g></g>`}catch(e){}
 const k100=vv[2]/100;tag+=` style="--p8lift:${((D.lift||5)*k100).toFixed(2)};--p8bb:${((D.bob||2.5)*k100).toFixed(2)};"`.replace(/" style="/,'');
 if(/\sstyle="[^"]*"[^>]*\sstyle="/.test(tag)){const m2=/ style="(--p8lift[^"]*)"$/.exec(tag);if(m2){tag=tag.slice(0,m2.index);tag=tag.replace(/\sstyle="/,` style="${m2[1]}`)}}
 return tag+'>'+`<g class="p8bob" ${org}><g class="p8mir" style="transform-origin:${mx}px ${D.ground}px">`+wb+s.slice(te,ce)+`</g>${fr}</g>`+s.slice(ce)}
{const _ps=petSVG;petSVG=function(kind,acc,a){const s=_ps.apply(this,arguments);try{return rig(kind,s)}catch(e){return s}}}

// ---------- 狀態：存在「容器」上（畫面重畫 svg 也不會忘記方向） ----------
const ST=new WeakMap();
const still=()=>document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches;
function svgOf(el){if(!el)return null;if(el.matches&&el.matches('svg.p8r'))return el;return el.querySelector?el.querySelector('svg.p8r'):null}
function keyOf(el){return el}
function stOf(el){const k=keyOf(el);let st=ST.get(k);if(!st){const sv=svgOf(el);const D=sv&&DEF[sv.dataset.p8k]||{};st={dir:D.face||'R',walk:false,stage:0,flip:false,want:null,tm:0,center:false};ST.set(k,st)}return st}
const HEAD=[[0,0],[-1.5,-4],[-3,-8],[-4,-10],[-1.5,-4],[0,0]],LEG=[0,0,8,12,8,4],FX=[1,.5,0,0,.5,1];
function apply(el){const sv=svgOf(el);if(!sv)return;const st=stOf(el);const D=DEF[sv.dataset.p8k];if(!D)return;
 const n=st.stage,ns=D.face==='L'?-1:1,mir=D.mirror!==false&&D.view!=='front'||D.mirror===true;
 st.flip=mir&&st.dir!==D.face;
 const c=sv.classList;c.toggle('p8w',!!st.walk);c.toggle('p8tn',n>0);for(let k=1;k<=5;k++)c.toggle('p8s'+k,n===k);c.toggle('p8flip',st.flip);c.toggle('p8dL',st.dir==='L');c.toggle('p8nomir',!mir);c.toggle('p8fol',!!st.fol);
 let hx=0,hr=0,lg=0,fx=0,hy=0;
 if(D.view==='front'){const ds=st.dir==='R'?1:-1;const lk=(D.look||3)*(mir?ns:ds)*(st.center&&!n?0:FX[n]);fx=lk;hx=lk*.5;hr=lk*.8;if(st.walk&&D.walk){hx+=(D.walkHx||8)*ds*FX[n];hy=D.walkHy!=null?D.walkHy:7}}
 else{hx=HEAD[n][0]*ns;hr=HEAD[n][1]*ns;lg=LEG[n]}
 const S=sv.style;S.setProperty('--p8hx',hx);S.setProperty('--p8hr',hr);S.setProperty('--p8lg',lg);S.setProperty('--p8fx',fx);S.setProperty('--p8hy',hy)}
function face(el,dir){if(!el||(dir!=='L'&&dir!=='R'))return;const st=stOf(el);
 if(st.stage){st.want=dir;return}if(st.dir===dir){st.center=false;apply(el);return}
 if(still()){st.dir=dir;st.stage=0;apply(el);return}
 st.want=null;st.center=false;let k=1;const step=()=>{st.stage=k;if(k===3)st.dir=dir;apply(el);k++;
  if(k<=5)st.tm=setTimeout(step,k===4?120:90);else st.tm=setTimeout(()=>{st.stage=0;apply(el);if(st.want&&st.want!==st.dir){const w=st.want;st.want=null;face(el,w)}},90)};step()}
function walk(el,on){if(!el)return;const st=stOf(el);st.walk=!!on&&!still();if(on)st.center=false;apply(el)}
function setDir(el,dir){const st=stOf(el);st.dir=dir;st.stage=0;apply(el)}
// 自動模式：看容器在畫面上的位置
const FOL=new Set();let RAF=0,LT=0;
function follow(el,opt){if(!el)return;const st=stOf(el);st.fol=Object.assign({min:.4},opt||{});st.lx=null;st.lm=0;st.acc=0;if(!st.fol.ref)st.fol.ref=el.parentElement;FOL.add(el);apply(el);if(!RAF)RAF=requestAnimationFrame(tick)}
function unfollow(el){FOL.delete(el)}
function tick(t){RAF=0;const gap=t-LT;if(gap<44&&gap>=0){if(FOL.size)RAF=requestAnimationFrame(tick);return}const fr=Math.max(1,Math.min(3,gap/16.7));LT=t;for(const el of FOL){if(!el.isConnected){FOL.delete(el);continue}const st=stOf(el);if(!st.fol){FOL.delete(el);continue}
  const r=el.getBoundingClientRect();let rx=0,ry=0;const rf=st.fol.ref;if(rf&&rf.isConnected){const q=rf.getBoundingClientRect();rx=q.left;ry=q.top}const x=r.left+r.width/2-rx,y=r.top-ry;if(st.lx==null){st.lx=x;st.ly=y;st.lm=0;continue}
  const dx=x-st.lx,dy=y-st.ly;st.lx=x;st.ly=y;
  if(Math.abs(dx)>st.fol.min*fr||Math.abs(dy)>st.fol.min*fr){st.lm=t;if(!st.walk)walk(el,true);st.acc=Math.sign(dx)===Math.sign(st.acc)?st.acc+dx:dx;
   if(Math.abs(st.acc)>3){const d=(st.fol.inv?-1:1)*st.acc>0?'R':'L';if(d!==st.dir||st.stage)face(el,d);}}
  else if(st.walk&&t-st.lm>250)walk(el,false);
  else if(!st.walk&&st.lm&&t-st.lm>2500&&!st.center){const sv=svgOf(el);const D=sv&&DEF[sv.dataset.p8k];if(D&&D.view==='front'){st.center=true;apply(el)}}
  const sv=svgOf(el);if(sv&&!sv.style.getPropertyValue('--p8hx'))apply(el)}
 if(FOL.size)RAF=requestAnimationFrame(tick)}
// 測試：某一格的靜態 svg
function demo(kind,dir,frame){let s=petSVG(kind,'');const D=DEF[kind];if(!D)return s;
 const box=document.createElement('div');box.innerHTML=s;const sv=box.firstElementChild;const st={dir:dir||D.face,walk:false,stage:0};ST.set(box,st);
 const m=/^(walk|turn)(\d)$/.exec(frame||'');sv.classList.add('p8demo','g7on');
 if(m&&m[1]==='walk'){st.walk=true;sv.style.setProperty('--p8d',(-.14*(+m[2]))+'s')}
 if(m&&m[1]==='turn'){const k=+m[2];if(D.walk)st.walk=true;st.stage=[0,1,2,3,4,5][k]||0;st.dir=k>=3?(dir==='R'?'L':'R'):dir}
 apply(box);if(m&&m[1]==='turn'&&+m[2]>=3){/* 中間以後已是新方向 */}
 return box.innerHTML}
// 坐姿 pb 類（身體同一套）共用：把兩隻前掌和腳趾拆開
const PB={pre:s=>s.replace(/<path d="M40 94 v-2 M43 94 v-2 M56 94 v-2 M59 94 v-2"([^>]*?)\/>/,'<path d="M40 94 v-2 M43 94 v-2"$1/><path d="M56 94 v-2 M59 94 v-2"$1/>'),
 legs:[['legA',['<ellipse cx="42" cy="93"','<path d="M40 94 v-2 M43 94 v-2"'],42,95],['legB',['<ellipse cx="58" cy="93"','<path d="M56 94 v-2 M59 94 v-2"'],58,95]]};
// 坐姿正面寵物「站起來走路」的身體（朝右畫；head 沿用原圖）。o:{c 身體色, c2 肚子／腳掌色, sh 暗面色, tail:'curl'|'long'|'puff'|'none'|svg字串, deco:身體花紋 svg, y:身體中心 y}
function quad(o){return u=>{const c=o.c,c2=o.c2||'#FFF6EC',sh=o.sh||c,y=o.y||73,ly=y+3,ft=o.foot||c2;
 const T={curl:`<path d="M30 ${y-2} C19 ${y-4} 15 ${y-14} 19 ${y-20} C21 ${y-23} 25 ${y-21} 24 ${y-18} C22 ${y-13} 25 ${y-8} 31 ${y-7}Z" fill="${c}"/>`,
  long:`<path d="M30 ${y} C15 ${y} 9 ${y-12} 13 ${y-22} C15 ${y-26} 19 ${y-24} 18 ${y-20} C15 ${y-12} 21 ${y-6} 31 ${y-6}Z" fill="${c}"/>`,
  puff:`<circle cx="27" cy="${y-5}" r="6.5" fill="${c2}"/>`,none:''};
 const tl=(T[o.tail||'curl']!=null?T[o.tail||'curl']:o.tail);
 const leg=(x,col,role)=>`<g class="p8p p8-${role} ${x>=50?'p8lf':'p8lb'}" style="transform-origin:${x}px ${ly}px"><rect x="${x-4.6}" y="${ly-2}" width="9.2" height="${97-ly-1}" rx="4.6" fill="${col}"/><ellipse cx="${x+.8}" cy="95" rx="5.6" ry="3.4" fill="${ft}"/></g>`;
 return `<defs><linearGradient id="${u}q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${sh}"/></linearGradient></defs>`+
  `<g class="p8p p8-tail" style="transform-origin:30px ${y-4}px">${tl}</g>`+leg(38,sh,'legB')+leg(62,sh,'legA')+
  `<ellipse cx="50" cy="${y}" rx="23" ry="14" fill="url(#${u}q)"/><ellipse cx="53" cy="${y+6}" rx="13" ry="6" fill="${c2}"/>`+(o.deco||'')+`<path d="M50 ${y-6} Q53 ${y-20} 62 ${y-22} Q71 ${y-20} 71 ${y-8} Q66 ${y-4} 50 ${y-6}Z" fill="${c}"/>`+
  `<path d="M36 ${y-9} Q48 ${y-14} 62 ${y-11}" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>`+leg(30,c,'legA')+leg(70,c,'legB')}}
function check(kind){MISS[kind]=[];const s=petSVG(kind,'');return {miss:MISS[kind],roles:(s.match(/p8-[a-zA-Z]+/g)||[]).join(' ')}}
// ---------- 接到畫面 ----------
// 1) 會移動的寵物：房間 .rpet（來回走、跑去玩）、關卡地圖 #token（跟著主角沿路走）→ 自動模式
// 2) 原本用整張 scaleX 翻面的「轉圈」反應（寵物小屋／首頁 pk6spin、pk6chase、pk6glide，答對 x91spin，pk-spin）→ 改成系統轉身（轉過去再轉回來），整張不翻
const SPIN={pk6spin:[0,400],pk6chase:[0,300,600],pk6glide:[250],x91spin:[0,420],'pk-spin':[0,350,700]};
function spin(el,times){const sv=svgOf(el);if(!sv||!DEF[sv.dataset.p8k])return;const st=stOf(el);const d0=st.dir;
 times.forEach((t,i)=>setTimeout(()=>{if(el.isConnected)face(el,i%2?d0:(d0==='R'?'L':'R'))},t));
 setTimeout(()=>{if(el.isConnected&&!st.walk)face(el,d0)},(times[times.length-1]||0)+560)}
function hook(root){try{(root.querySelectorAll?root.querySelectorAll('svg.p8r'):[]).forEach(sv=>{
  const rp=sv.closest('.rpet');if(rp){if(!FOL.has(rp))follow(rp,{ref:rp.closest('.rscene2')||rp.parentElement});return}
  const tk=sv.closest('#token');if(tk){if(!FOL.has(sv))follow(sv,{ref:sv.closest('svg.mapsvg')||tk});return}
  const fw=sv.closest('[data-p8follow]');if(fw&&!FOL.has(fw))follow(fw)})}catch(e){}}
try{new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList'){m.addedNodes.forEach(n=>{if(n.nodeType===1&&(n.matches('svg.p8r')||n.querySelector('svg.p8r')))hook(n.parentElement||n)})}
  else if(m.type==='attributes'){const t=m.target;if(!t.classList)continue;for(const k in SPIN){if(t.classList.contains(k)&&!(m.oldValue||'').split(/\s+/).includes(k)){const sv=t.querySelector&&t.querySelector('svg.p8r');if(sv)spin(sv.parentElement===t?t:sv.parentElement,SPIN[k]);break}}}}})
 .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true})}catch(e){}
setTimeout(()=>hook(document),400);
window.PET28={PB,quad,spin,hook,def:(k,D)=>{DEF[k]=Object.assign({view:'side',face:'R',gait:'walk4',cx:50,ground:96,wrap:[]},D)},DEF,walk,face,setDir,follow,unfollow,demo,check,state:el=>stOf(el),apply};

// ---------- CSS ----------
const W='svg.p8r.p8w:is(.g7on,.p8demo,.p8fol):not(.p8tn)';
const CSS=`
svg.p8r .p8front{display:none}
svg.p8r.p8hasf.p8s3 .p8mir{visibility:hidden}svg.p8r.p8hasf.p8s3 .p8front{display:inline}
svg.p8r.p8flip .p8mir{transform:scaleX(-1)}
svg.p8r .p8-head{transform:translate(calc(var(--p8hx,0)*1px),calc(var(--p8hy,0)*1px)) rotate(calc(var(--p8hr,0)*1deg));transition:transform .09s ease-out}
svg.p8r .p8-face{transform:translateX(calc(var(--p8fx,0)*1px));transition:transform .09s ease-out}
svg.p8r .p8lf{transform:rotate(calc(var(--p8lg,0)*1deg));transition:transform .09s ease-out}
svg.p8r .p8lb{transform:rotate(calc(var(--p8lg,0)*-1deg));transition:transform .09s ease-out}
svg.p8r.p8tn .p8-tail{transform:rotate(-8deg);transition:transform .09s}
${W} .p8bob,${W} .p8p,${W} .p8-hn{animation-duration:.56s;animation-iteration-count:infinite;animation-timing-function:ease-in-out;animation-delay:var(--p8d,0s)}
${W} .p8-hn{animation-name:p8nod}
${W} .p8-tail{animation-name:p8tl}
${W} .p8-earL,${W} .p8-earR{animation-name:p8ear}
${W} .p8-legB,${W} .p8-wingR,${W} .p8-earR{animation-delay:calc(var(--p8d,0s) - .28s)}
@keyframes p8nod{0%,50%,100%{transform:rotate(0)}25%,75%{transform:rotate(2deg)}}
@keyframes p8tl{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(9deg)}}
@keyframes p8ear{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
/* walk4 四腳對角 */
${W}.p8g-walk4 .p8bob{animation-name:p8bob2;animation-duration:.28s}
${W}.p8g-walk4 .p8-legA,${W}.p8g-walk4 .p8-legB{animation-name:p8sw4;animation-timing-function:linear}
@keyframes p8bob2{0%,100%{transform:translateY(0)}50%{transform:translateY(calc(var(--p8bb,2.5)*-1px))}}
@keyframes p8sw4{0%,100%{transform:rotate(18deg)}25%{transform:translateY(calc(var(--p8lift,5)*-1px)) rotate(0deg)}50%{transform:rotate(-18deg)}75%{transform:rotate(0deg)}}
/* walk2 兩腳搖擺 */
${W}.p8g-walk2 .p8bob{animation-name:p8sway3}
${W}.p8g-walk2 .p8-legA,${W}.p8g-walk2 .p8-legB{animation-name:p8sw2}
@keyframes p8sway3{0%,100%{transform:rotate(-3deg)}25%,75%{transform:translateY(-1.5px) rotate(0)}50%{transform:rotate(3deg)}}
@keyframes p8sw2{0%,50%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(calc(var(--p8lift,5)*-1px)) rotate(-12deg)}}
/* step 正面原地踏步 */
${W}.p8g-step .p8bob{animation-name:p8sway2}
${W}.p8g-step .p8-legA,${W}.p8g-step .p8-legB{animation-name:p8lift}
@keyframes p8sway2{0%,100%{transform:rotate(-2deg)}25%,75%{transform:translateY(calc(var(--p8bb,2.5)*-1px)) rotate(0)}50%{transform:rotate(2deg)}}
@keyframes p8lift{0%,50%,100%{transform:translateY(0)}20%,30%{transform:translateY(calc(var(--p8lift,5)*-1px))}}
/* waddle 企鵝 */
${W}.p8g-waddle .p8bob{animation-name:p8sway6}
${W}.p8g-waddle .p8-legA,${W}.p8g-waddle .p8-legB{animation-name:p8lift}
${W}.p8g-waddle .p8-wingL{animation-name:p8wdl}${W}.p8g-waddle .p8-wingR{animation-name:p8wdr}
@keyframes p8sway6{0%,100%{transform:rotate(-6deg)}25%,75%{transform:translateY(-1.5px) rotate(0)}50%{transform:rotate(6deg)}}
@keyframes p8wdl{0%,100%{transform:rotate(8deg)}50%{transform:rotate(16deg)}}
@keyframes p8wdr{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(-16deg)}}
/* hop 兔子跳 */
${W}.p8g-hop .p8bob{animation-name:p8hop}
${W}.p8g-hop .p8-legA{animation-name:p8hopf}${W}.p8g-hop .p8-legB{animation-name:p8hopb;animation-delay:var(--p8d,0s)}
@keyframes p8hop{0%,90%,100%{transform:translateY(0)}20%{transform:translateY(-3px)}45%{transform:translateY(-6px)}70%{transform:translateY(-2.5px)}}
@keyframes p8hopf{0%,90%,100%{transform:rotate(0)}40%,55%{transform:rotate(-18deg)}}
@keyframes p8hopb{0%,90%,100%{transform:rotate(0)}15%,35%{transform:rotate(22deg)}}
/* swim 游 */
${W}.p8g-swim .p8bob{animation-name:p8swim;animation-duration:1.12s}
${W}.p8g-swim .p8-tail{animation-name:p8tl12}
${W}.p8g-swim .p8-wingL,${W}.p8g-swim .p8-wingR,${W}.p8g-swim .p8-fin{animation-name:p8fin}
${W}.p8g-swim .p8-legA,${W}.p8g-swim .p8-legB{animation-name:p8pad}
@keyframes p8swim{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-2px) rotate(3deg)}}
@keyframes p8tl12{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}
@keyframes p8fin{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(14deg)}}
@keyframes p8pad{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}
/* fly 飛 */
${W}.p8g-fly .p8bob{animation-name:p8fly;animation-duration:1.12s}
${W}.p8g-fly .p8-wingL{animation-name:p8fl;animation-duration:.28s}${W}.p8g-fly .p8-wingR{animation-name:p8fr;animation-duration:.28s;animation-delay:var(--p8d,0s)}
@keyframes p8fly{0%,100%{transform:translateY(-3px)}50%{transform:translateY(-6px)}}
@keyframes p8fl{0%,100%{transform:rotate(0)}50%{transform:rotate(25deg)}}
@keyframes p8fr{0%,100%{transform:rotate(0)}50%{transform:rotate(-25deg)}}
svg.p8r .p8wb{display:none}svg.p8r.p8w .p8wb{display:inline}svg.p8r.p8w .p8-sit{display:none}
svg.p8r.p8dL.p8nomir .p8wbm{transform:scaleX(-1)}
${W} .p8wb .p8-legA,${W} .p8wb .p8-legB{animation-name:p8sw4;animation-timing-function:linear}
/* 畫面：整張翻面／整張上下晃換掉（只對有部位定義的寵物） */
.rpet.rmwalk:has(svg.p8r){animation-name:p8rmpace!important}
@keyframes p8rmpace{0%,100%{transform:translateX(0)}45%,50%{transform:translateX(-40%)}}
.rmwalk svg.p8r,.rmrun svg.p8r,.rmgo svg.p8r{animation:none!important}
.pk6w.pk6spin:has(svg.p8r){animation-name:p8pk6spin!important}
@keyframes p8pk6spin{0%,100%{transform:translateY(0)}25%{transform:translateY(-10%)}50%{transform:translateY(-14%)}75%{transform:translateY(-6%)}}
.pk6w.pk6chase:has(svg.p8r){animation-name:p8pk6chase!important}
@keyframes p8pk6chase{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(6%)}40%{transform:translateX(-6%)}80%{transform:translateX(-3%)}}
.pk6w.pk6glide:has(svg.p8r){animation-name:p8pk6gl!important}
@keyframes p8pk6gl{0%,100%{transform:translateX(0)}30%,50%{transform:translateX(6%) translateY(-3%)}}
.pet.x91spin:has(svg.p8r){animation-name:p8x91!important}
@keyframes p8x91{0%,100%{transform:translateY(0)}25%{transform:translateY(-14px)}50%{transform:translateY(-16px)}75%{transform:translateY(-6px)}}
.pk-spin svg.p8r{animation:none!important}
svg.p8r.p8demo,svg.p8r.p8demo *{animation-play-state:paused!important;transition:none!important}
svg.p8r.p8demo:not(.p8w) *{animation:none!important}
body.lite svg.p8r:not(.p8demo) *{transition:none!important}
body.lite svg.p8r:not(.p8demo) .p8p,body.lite svg.p8r:not(.p8demo) .p8bob,body.lite svg.p8r:not(.p8demo) .p8-hn{animation:none!important}
@media (prefers-reduced-motion:reduce){svg.p8r *{transition:none!important}svg.p8r .p8p,svg.p8r .p8bob,svg.p8r .p8-hn{animation:none!important}}`;
{const st=document.createElement('style');st.id='p28rig';st.textContent=CSS;document.head.appendChild(st)}
}catch(e){console.log('n28a_petrig',e)}}).toString()+')()')})();
