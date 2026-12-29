/* ================= 3.4 早上、白天、黃昏、晚上（n36b2_tod.js，B34）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * TOD36.phase() → 'dawn'（5–8）／'day'（8–16）／'dusk'（16–18）／'night'（18–5）。家長選項 V2.tod36：'day' 固定白天、'night' 固定晚上，其他＝跟著時間。測試：window.__TOD36='night'。
 * 做法：場景照原本畫好，每一個顏色換成那個時段的顏色（天空、草地、房子、室內各有自己的調法），太陽換成月亮，窗戶和路燈點亮，再加星星、燈光、螢火蟲。
 *       都在點陣化以前做完，一個時段一張小圖，不會每次重算。白天完全不動。
 * TOD36.svg(inner,phase,{kind,…}) 任何一段場景 svg 都可以用（第二階段的地圖、我的家、小遊戲選單會用到）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const PH=['dawn','day','dusk','night'];
const now=()=>{try{if(typeof rtNow==='function')return rtNow()}catch(e){}return window.__rtNow?new Date(window.__rtNow):new Date()};
function phase(){const t=window.__TOD36;if(PH.includes(t))return t;try{const v=V2&&V2.tod36;if(v==='day'||v==='night')return v}catch(e){}const h=now().getHours();return h>=5&&h<8?'dawn':h>=8&&h<16?'day':h>=16&&h<18?'dusk':'night'}
const n=v=>{const x=Math.round(+v*100)/100;return Object.is(x,-0)?'0':String(x)};
const op=o=>` opacity="${n(o)}"`;
/* ---------- 1. 顏色 ---------- */
const SKY={// 天空的三段、窗戶裡的兩段
 dawn:{'#6FBFF2':'#8DB9F0','#79C8F4':'#8DB9F0','#BFE4FA':'#F8CBDA','#CBEAFB':'#F8CBDA','#FFF1DC':'#FFE7B4','#FFF3DC':'#FFE7B4','#7CC8F4':'#A9C6F2','#DDF3FF':'#FFDCCB'},
 dusk:{'#6FBFF2':'#5F64BC','#79C8F4':'#5F64BC','#BFE4FA':'#EE93A6','#CBEAFB':'#EE93A6','#FFF1DC':'#FFD28A','#FFF3DC':'#FFD28A','#7CC8F4':'#8A78C8','#DDF3FF':'#FFB48E'},
 night:{'#6FBFF2':'#11143F','#79C8F4':'#11143F','#BFE4FA':'#2B2F80','#CBEAFB':'#2B2F80','#FFF1DC':'#7C69C2','#FFF3DC':'#7C69C2','#7CC8F4':'#1A1F5E','#DDF3FF':'#5450A6'}};
// 每個時段：戶外、門框、室內各一種調法 [乘, 加, 鮮豔]
const TONE={dawn:{out:[[1,.965,.96],[0,.012,.02],.9],frame:[[1,.99,.98],[0,0,0],1],in:[[1,.97,.94],[0,0,0],1]},
 dusk:{out:[[.97,.83,.74],[.02,.005,.05],1],frame:[[1,.92,.88],[0,0,0],1.05],in:[[1,.92,.82],[0,0,0],1.04]},
 night:{out:[[.36,.47,.64],[.02,.035,.12],1.02],frame:[[.97,.9,.97],[.01,.01,.03],1.08],in:[[.97,.86,.72],[0,0,0],1.06]}};
const INR={night:{'#9AD684':'#3B5A78','#5FBC62':'#4E9A5C'},dusk:{'#9AD684':'#A8A468'}};   // 室內窗戶外面的草地
const LIT={'#FFF9DC':1,'#FFF3B0':1};   // 拱門邊上的小燈：不變暗
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
const toH=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('').toUpperCase();
const CC={};
function tone(c,ph,kind){c=String(c||'');if(/^#[0-9a-f]{3}$/i.test(c))c='#'+[1,2,3].map(i=>c[i]+c[i]).join('');if(!/^#[0-9a-f]{6}$/i.test(c))return c;c=c.toUpperCase();const k=c+ph+kind;if(CC[k])return CC[k];
 if(SKY[ph]&&SKY[ph][c])return CC[k]=SKY[ph][c];if(LIT[c])return c;if(kind==='in'&&INR[ph]&&INR[ph][c])return CC[k]=INR[ph][c];const t=(TONE[ph]||{})[kind];if(!t)return c;const a=hx(c),l=a[0]*.3+a[1]*.59+a[2]*.11;return CC[k]=toH(a.map((v,i)=>(l+(v-l)*t[2])*t[0][i]+t[1][i]))}
/* ---------- 2. 小零件 ---------- */
let UN=0;function Ink(){const u='t36'+(++UN).toString(36)+'_',D=[],K={};const add=(k,f)=>{if(!K[k]){K[k]=u+Object.keys(K).length;D.push(f(K[k]))}return `url(#${K[k]})`},st=a=>a.map(q=>`<stop offset="${q[0]}" stop-color="${q[1]}"${q[2]!=null?` stop-opacity="${n(q[2])}"`:''}/>`).join('');
 return {W:(c,a=.6)=>add('w'+c+a,i=>`<radialGradient id="${i}">${st([[0,c,a],[.35,c,a*.55],[.7,c,a*.14],[1,c,0]])}</radialGradient>`),R:(a,b)=>add('r'+a+b,i=>`<radialGradient id="${i}" cx=".38" cy=".3" r=".8">${st([[0,a],[1,b]])}</radialGradient>`),L:(...a)=>add('l'+JSON.stringify(a),i=>`<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${st(a)}</linearGradient>`),def:()=>D.length?`<defs>${D.join('')}</defs>`:''}}
const C=(x,y,r,f,e='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${e}/>`,E=(x,y,a,b,f,e='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}"${e}/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}"${e}/>`,S=(d,c,w,o=1)=>`<path d="${d}" stroke="${c}" stroke-width="${n(w)}" fill="none" stroke-linecap="round"${o<1?op(o):''}/>`;
const spk=(x,y,r,c='#FFFFFF',o=1)=>P(`M${n(x)} ${n(y-r)}Q${n(x+r*.14)} ${n(y-r*.14)} ${n(x+r)} ${n(y)}Q${n(x+r*.14)} ${n(y+r*.14)} ${n(x)} ${n(y+r)}Q${n(x-r*.14)} ${n(y+r*.14)} ${n(x-r)} ${n(y)}Q${n(x-r*.14)} ${n(y-r*.14)} ${n(x)} ${n(y-r)}Z`,c,o<1?op(o):'');
const rng=sd=>{let x=sd*7919+13;return ()=>{x=(x*16807)%2147483647;return x/2147483647}};
/* 月亮：胖胖的彎月，暗的那一面看得到一點點 */
const moon=(I,x,y,r)=>C(x,y,r*4.600,I.W('#C9D4FF',.42))+C(x,y,r*2.200,I.W('#FFF6CC',.62))+C(x,y,r,'#6A6CBC',op(.38))+`<g transform="translate(${n(x)} ${n(y)}) rotate(-24) scale(${n(r)})">`+P('M.61 -.792A1 1 0 1 0 .61 .792A.8 .8 0 0 1 .61 -.792Z',I.L([0,'#FFFCE6'],[1,'#FFD36A']))+C(-.66,-.12,.13,'#EDB850',op(.5))+C(-.4,.5,.1,'#EDB850',op(.45))+C(-.42,-.56,.075,'#EDB850',op(.4))+S('M-.86 -.2Q-.8 -.56 -.5 -.76','#FFFFFF',.07,.8)+'</g>';
/* 星空：小點、大一點的四角星、淡淡的銀河 */
const stars=(I,W,H,u,k,sd=3)=>{const r=rng(sd);let s='';for(let i=0;i<k;i++){const x=r()*W,y=Math.pow(r(),1.250)*H,q=r();s+=C(x,y,(.55+q*.85)*u,['#FFFFFF','#FFF4C8','#D3E0FF'][i%3],op(.45+q*.55))}for(let i=0;i<k/7;i++){const x=(i+.2+r()*.6)/(k/7)*W,y=(.04+r()*.8)*H,q=(2.200+r()*2.400)*u;s+=C(x,y,q*1.700,I.W('#DCE6FF',.5))+spk(x,y,q,i%2?'#FFFFFF':'#FFF3BF')}return s};
const milky=(I,W,H)=>{let s='';const r=rng(8);for(let i=0;i<9;i++){const t=(i+.5)/9;s+=E(W*(.02+t*.96),H*(.86-t*.72+(r()-.5)*.12),W*(.1+r()*.05),H*(.13+r()*.07),I.W(i%2?'#A99BFF':'#8FB4FF',.24))}return s};
/* 螢火蟲 */
const fly=(I,x,y,u)=>C(x,y,7*u,I.W('#F2FF9A',.75))+C(x,y,1.700*u,'#FCFFD6');
/* ---------- 3. 整段場景換時段 ----------
 * inner：場景的 svg 內容（可以有 <defs>）。o.kind(el) → 'out'／'in'／'frame'／''（不變）；o.back、o.front：(I)=>字串，放在天空後面、最上面；o.into：[[選擇器,(I)=>字串],…] */
function svg(inner,ph,o={}){if(ph==='day'||!PH.includes(ph))return inner;try{
 const t=document.createElement('template');t.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;const root=t.content.firstChild,I=Ink();const gr={};root.querySelectorAll('linearGradient,radialGradient').forEach(g=>gr[g.id]=g);const made={};
 const stops=g=>[...g.children].map(c=>(c.getAttribute('stop-color')||'').toUpperCase()).join();
 const kindOf=o.kind||(()=>'out');const night=ph==='night',lamp=night||ph==='dusk';
 const url=(v,k)=>{const id=(/^url\(#([^)]+)\)$/.exec(v)||[])[1],g=gr[id];if(!g)return v;const nid=id+'_'+k;if(!made[nid]){const c=g.cloneNode(true);c.id=nid;[...c.children].forEach(q=>q.setAttribute('stop-color',tone(q.getAttribute('stop-color'),ph,k)));made[nid]=c;g.after(c)}return `url(#${nid})`};
 const els=[...root.querySelectorAll('path,rect,circle,ellipse,line,polygon,polyline')].filter(e=>!e.closest('defs,clipPath,mask'));const add=(e,h)=>{const q=document.createElement('template');q.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${h}</svg>`;[...q.content.firstChild.childNodes].reverse().forEach(c=>e.after(c))};
 for(const e of els){const k=kindOf(e);if(!k)continue;const f=e.getAttribute('fill'),s=e.getAttribute('stroke');
  if(f&&f.startsWith('url(')){const g=gr[f.slice(5,-1)],st=g?stops(g):'';
   if(st==='#FFF8DC,#FFE9A0'&&e.tagName==='circle'&&k!=='frame'){// 太陽：晚上變月亮；早上、黃昏由 o.sun 決定位置
    const a=e.previousElementSibling,x=+e.getAttribute('cx'),y=+e.getAttribute('cy'),r=+e.getAttribute('r');if(a&&a.tagName==='circle')a.remove();const q=o.sun?o.sun(x,y,r,k):[x,y,r];if(q)add(e,night?moon(I,q[0],q[1],q[2]*1.200):sunD(I,q[0],q[1],q[2],ph));e.remove();continue}
   e.setAttribute('fill',url(f,k))}
  else if(f==='#A4D4F2'&&lamp&&k!=='in'){// 房子的窗戶點亮
   const w=+e.getAttribute('width')||6,x=(+e.getAttribute('x')||0)+w/2,y=(+e.getAttribute('y')||0)+(+e.getAttribute('height')||6)/2;e.setAttribute('fill','#FFE07A');add(e,C(x,y,w*(night?2.300:1.500),I.W('#FFD774',night?.75:.45)));continue}
  else if(f&&f!=='none')e.setAttribute('fill',tone(f,ph,k));
  if(s&&s!=='none'){if(s.startsWith('url('))e.setAttribute('stroke',url(s,k));else e.setAttribute('stroke',tone(s,ph,k))}}
 const ins=(ref,h,where)=>{const q=document.createElement('template');q.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${h}</svg>`;const f=document.createDocumentFragment();[...q.content.firstChild.childNodes].forEach(c=>f.appendChild(c));where==='after'?ref.after(f):ref.appendChild(f)};
 (o.into||[]).forEach(([sel,fn,first])=>{const e=typeof sel==='function'?sel(root):root.querySelector(sel);if(e)first?ins(e.firstElementChild,fn(I),'after'):ins(e,fn(I))});
 if(o.back){const f=[...root.children].find(c=>c.tagName!=='defs');if(f)ins(f,o.back(I),'after')}
 if(o.front)ins(root,o.front(I));
 const d=I.def();if(d)root.insertAdjacentHTML('afterbegin',d);return root.innerHTML}catch(e){console.log('tod36',e);return inner}}
/* 早上和黃昏的太陽 */
const sunD=(I,x,y,r,ph)=>ph==='dusk'?C(x,y,r*6,I.W('#FFB25E',.6))+C(x,y,r*2.300,I.W('#FFE08A',.8))+C(x,y,r*1.250,I.L([0,'#FFE58E'],[1,'#FF8A4C'])):C(x,y,r*6.500,I.W('#FFE9A8',.7))+C(x,y,r*2.400,I.W('#FFFFFF',.7))+C(x,y,r*1.250,I.R('#FFFDF0','#FFD878'));
/* ---------- 4. 遊樂園大門 ---------- */
const Z={story:'#FFA8D0',games:'#8CC8FF',home:'#FFD873',practice:'#8FE8AE'},ZI=['story','games','home','practice'];
function gateBG(inner,W,H,key,ph){const b=key.slice(2).split('_').map(s=>s.split(',').map(Number)).map(q=>({x:q[0],y:q[1],w:q[2],h:q[3]}));const p=W<H*1.020,low=H<330,u=p?W/390:Math.min(W/1090,H/640)*1.200,hx0=W/2,hy=H-(low?16:p?30:26),hz=p?b[0].y+b[0].h*.5:b[0].y+b[0].h*.6,fy=hy+(p?20:18)*u,fw=p?W*.2:W*.27,ly=fy+1*u-67*1.060*u,night=ph==='night';
 // 早上從左邊升起來，黃昏在右邊慢慢下去
 const sun=(x,y,r)=>ph==='night'?[p?W*.905:x,p?b[0].y+4*u:y+4*u,r*(p?1.150:1.300)]:ph==='dusk'?[W*(p?.94:.965),p?b[0].y+22*u:hz-136*u,r*(p?1.250:1.700)]:[W*(p?.05:.046),p?b[0].y+18*u:hz-138*u,r*(p?1.250:1.700)];
 const back=I=>{let s='';if(night){s+=E(W/2,hz+10*u,W*.7,90*u,I.W('#C49BFF',.42))+milky(I,W,hz)+stars(I,W,hz-6*u,u,p?70:120)}
  else if(ph==='dusk'){const r=rng(4);s+=E(W*.8,hz,W*.7,110*u,I.W('#FFC878',.6))+Array.from({length:p?7:12},()=>spk(r()*W,(8+r()*60)*u,(1.600+r()*1.600)*u,'#FFFFFF',.75)).join('')+[[.16,.42,.2],[.62,.3,.26],[.34,.62,.24],[.88,.55,.2]].map(q=>E(W*q[0],hz*q[1],W*q[2],5*u,'#FFD9C4',op(.34))+E(W*(q[0]+.05),hz*q[1]+7*u,W*q[2]*.6,3*u,'#FFB9C0',op(.36))).join('')}
  else{const x=W*.046,y=hz-138*u;s+=E(W*.2,hz,W*.8,120*u,I.W('#FFF0BE',.75))+[-34,-14,6,26,48].map((a,i)=>`<g transform="translate(${n(p?W*.05:x)} ${n(p?b[0].y+18*u:y)}) rotate(${a})">${P(`M0 0L${n(W*.75)} ${n(-22*u)}V${n(22*u)}Z`,'#FFFFFF',op(i%2?.1:.16))}</g>`).join('')}return s};
 const front=I=>{let s='';if(ph==='dawn'){const r=rng(6);
   s+=[[.12,8,.3],[.5,22,.36],[.86,6,.3],[.3,46,.26],[.74,54,.3]].map(q=>E(W*q[0],hz+q[1]*u,W*q[2],13*u,I.W('#FFFFFF',.85))).join('');for(let i=0;i<(p?12:22);i++)s+=spk(r()*W,hz+(40+r()*(H-hz-60*u)/u)*u,(1.800+r()*2)*u,'#FFFFFF',.9);return s}
  const a=night?1:.55;
  // 遠遠的山邊有一層薄薄的光、前面的草地暗一點，燈光才會亮
  if(night)s+=E(W*.5,hz+2*u,W*.75,24*u,I.W('#B9B4FF',.5))+P(`M0 ${n(hz)}H${n(W)}V${n(H)}H0Z`,I.L([0,'#0B1040',0],[.5,'#0B1040',.06],[1,'#0B1040',.24]));
  // 門裡面的燈光照到外面的草地和小路
  s+=b.map((q,i)=>E(q.x+q.w/2,q.y+q.h*.48,q.w*.86,q.h*.66,I.W(Z[ZI[i]]||'#FFE9A0',.5*a))+E(q.x+q.w/2,q.y+q.h+4*u,q.w*.62,30*u,I.W('#FFE0A0',.8*a))).join('');
  // 廣場的光、兩支路燈
  s+=E(hx0,hy+2*u,W*(p?.4:.26),30*u,I.W('#FFE2A6',.85*a));
  const lampG=x=>E(x,fy+2*u,92*u,22*u,I.W('#FFD98A',.85*a))+C(x,ly,64*u,I.W('#FFD98A',.62*a))+C(x,ly,24*u,I.W('#FFF3C0',.9*a))+C(x,ly,10.200*u,I.R('#FFFFFF','#FFE48A'))+C(x-3*u,ly-3*u,2.600*u,'#FFFFFF');s+=lampG(fw)+lampG(W-fw);
  // 上面的一串小燈泡（在小旗子中間）
  const m=(p?9:20)+1,sag=(p?8:10)*u;for(let i=0;i<m;i++){const t=Math.min(.997,Math.max(.003,(i)/(m-1))),x=-8+(W+16)*t,y=1*u+sag*4*t*(1-t),c=['#FFE27A','#FFB3CF','#A9DCFF','#BDF0C4'][i%4];s+=C(x,y+4*u,11*u,I.W(c,.75*a))+C(x,y+4*u,3*u,c)+C(x-.8*u,y+3.200*u,1*u,'#FFFFFF')}
  if(night){const r=rng(12);let k=0;for(let i=0;i<60&&k<(p?9:15);i++){const x=r()*W,y=hz+(20+r()*(H-hz-40*u)/u)*u;if(b.some(q=>x>q.x-6*u&&x<q.x+q.w+6*u&&y<q.y+q.h+6*u)||Math.abs(x-hx0)<W*.17)continue;k++;s+=fly(I,x,y,u*(.8+r()*.4))}}
  return s};
 return svg(inner,ph,{sun,back,front})}
function gateArch(inner,W,H,key,ph){const m=/^ga_(story|games|home|practice)([\d.]+)$/.exec(key);if(!m)return svg(inner,ph,{kind:()=>'frame'});const id=m[1],lb=+m[2],room=id==='story'||id==='practice',night=ph==='night';
 const u=Math.min(W/172,H/206),px=6*u,bw=W-2*px,tp=15*u,by=H-lb*.62,t=11*u,iw=bw-2*t,ih=by-(tp+t),v=Math.min(iw/140,ih/168);
 const cp='url(#gt34'+id+')';const kind=e=>{const c=e.closest('[clip-path]');return c&&c.getAttribute('clip-path')===cp?(room?'in':'out'):'frame'};
 const box=r=>{const c=[...r.querySelectorAll('[clip-path]')].find(e=>e.getAttribute('clip-path')===cp);return c&&c.firstElementChild};
 const into=[];const lamp=night||ph==='dusk',a=night?1:.55;
 if(room){if(lamp)into.push([box,I=>E(iw/2,ih*.1,iw*.8,ih*.5,I.W('#FFE6A0',.5*a))+(night?P(`M0 0H${n(iw)}V${n(ih)}H0Z`,I.W('#FFF2CC',0))+E(0,ih*.5,iw*.26,ih*.6,I.W('#3A2060',.42))+E(iw,ih*.5,iw*.26,ih*.6,I.W('#3A2060',.42))+(id==='story'?spk(iw*.46,ih*.3,2.400*v)+spk(iw*.55,ih*.34,1.800*v)+C(iw*.55,ih*.28,3.200*v,'#FFF0B0'):''):'')])}
 else{into.push([box,I=>night?stars(I,iw,ih*.5,v*.9,26,id==='home'?5:9):ph==='dusk'?E(iw*.7,ih*.6,iw*.7,ih*.24,I.W('#FFC878',.6)):E(iw*.3,ih*.6,iw*.7,ih*.24,I.W('#FFF3CC',.8)),1]);
  if(lamp&&id==='games')into.push([box,I=>{const g=ih*.62,x=iw*.4,r=Math.min(iw*.29,ih*.25),y=g-r-10*v;let s=C(x,y,r*1.500,I.W('#FFB8E0',.4*a))+C(x,y,13*v,I.W('#FFF0A8',.95*a));for(let i=0;i<20;i++){const q=i/20*Math.PI*2,c=['#FFE27A','#FFB3CF','#A9DCFF','#BDF0C4'][i%4],X=x+Math.cos(q)*r,Y=y+Math.sin(q)*r;s+=C(X,Y,5.400*v,I.W(c,.85*a))+C(X,Y,1.500*v,'#FFFDEB')}
   s+=E(iw*.83,g+4*v,30*v,24*v,I.W('#FFD98A',.62*a));for(let i=0;i<9;i++){const t2=.04+i/9,X=iw*.5+iw*.58*t2,Y=g-8*v-Math.abs(Math.sin(t2*5.200+.4))*ih*.27*(1-t2*.25);s+=C(X,Y,4.600*v,I.W('#FFE27A',.8*a))+C(X,Y,1.200*v,'#FFFDEB')}return s}]);
  if(night)into.push([box,I=>{const r=rng(id==='home'?21:33);return Array.from({length:4},()=>fly(I,(.08+r()*.84)*iw,ih*(.72+r()*.2),v*.8)).join('')}])}
 return svg(inner,ph,{kind,into,sun:(x,y,r)=>night?[x,y,r*.95]:ph==='dusk'?[iw*(id==='home'?.12:.9),ih*.4,r*1.100]:[iw*(id==='home'?.14:.88),ih*.34,r*1.100]})}
/* ---------- 5. 接到 MENU34.paint：白天照舊，其他時段先換好顏色再點陣化；換時段淡入 ---------- */
const RM=()=>{try{return MENU34.RM()}catch(e){return false}};
function hook(TRY){const M=window.MENU34;if(!M||!M.paint||!M.body){if(TRY<60)setTimeout(()=>hook(TRY+1),TRY<4?0:100);return}
 if(M.paint.__t36)return;const _p=M.paint;const f=function(el,name,o){const ph=phase(),k=String(o&&o.key||'');if(ph==='day'||typeof name!=='function'||!/^(gt\d|ga_)/.test(k)){return fade(el,ph,()=>_p.apply(this,arguments))}
  const fn=(w,h)=>{const s=M.body(name,w,h);return k.startsWith('ga_')?gateArch(s,w,h,k,ph):gateBG(s,w,h,k,ph)};return fade(el,ph,()=>_p.call(this,el,fn,Object.assign({},o,{key:k+'@'+ph})))};f.__t36=1;M.paint=f;mark();if(window.GATE34)try{GATE34.run()}catch(e){}}
function fade(el,ph,go){let old=null;try{const c=el&&el.querySelector(':scope>.m34cv');if(c&&el.__t36&&el.__t36!==ph&&!RM()){old=document.createElement('canvas');old.width=c.width;old.height=c.height;old.getContext('2d').drawImage(c,0,0);old.className='m34cv t36old'}if(el)el.__t36=ph}catch(e){}const r=go();if(!old)return r;const done=v=>{try{el.querySelectorAll('.t36old').forEach(x=>x.remove());const c=el.querySelector(':scope>.m34cv');if(c){c.after(old);old.animate([{opacity:1},{opacity:0}],{duration:1200,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>old.remove()}}catch(e){}return v};return r&&r.then?r.then(done):done(r)}
/* ---------- 6. 會動的：螢火蟲、流星（只在大門、晚上；少動、lite 不放） ---------- */
function mark(){const ph=phase(),b=document.body;if(!b)return;PH.forEach(x=>b.classList.toggle('t36-'+x,x===ph));try{const g=document.querySelector('#screen>.park.gzgate .gt34bg');b.classList.toggle('t36gate',!!g);if(!g)return;let q=g.querySelector('.t36fx');const want=ph==='night'&&!(window.MENU34&&MENU34.LITE&&MENU34.LITE())&&!RM();if(!want){if(q)q.remove();return}if(q)return;q=document.createElement('div');q.className='t36fx';q.setAttribute('aria-hidden','true');q.innerHTML='<u></u>'+[[6,82],[19,90],[31,78],[69,80],[82,91],[94,76]].map((p,i)=>`<i style="left:${p[0]}%;top:${p[1]}%;animation-delay:-${(i*1.300).toFixed(1)}s,-${(i*.7).toFixed(1)}s"></i>`).join('');g.appendChild(q)}catch(e){}}
let last='';function tick(force){const ph=phase();if(ph===last&&!force)return;last=ph;mark();try{if(S.screen==='park'&&window.GATE34)GATE34.run()}catch(e){}}
setInterval(()=>{if(!document.hidden)tick()},30000);try{const _go=go;go=function(k){const r=_go.apply(this,arguments);if(k!=='park')setTimeout(mark,700);return r}}catch(e){}document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(tick,300)});
try{const _g=SCREENS.park;if(typeof _g==='function')SCREENS.park=function(){const r=_g.apply(this,arguments);mark();setTimeout(mark,400);setTimeout(mark,1500);return r}}catch(e){}
window.TOD36={v:1,phase,tone,svg,moon,stars,Ink,tick,mark,PH};
{const s=document.createElement('style');s.id='css36b2';s.textContent=`.t36old{z-index:1}
.t36fx{position:absolute;inset:0;pointer-events:none}.t36fx i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:#FBFFCB;box-shadow:0 0 8px 4px rgba(238,255,140,.55);animation:t36fl 7s ease-in-out infinite,t36bk 2.600s ease-in-out infinite}
@keyframes t36fl{0%,100%{transform:translate(0,0)}25%{transform:translate(16px,-20px)}50%{transform:translate(34px,-6px)}75%{transform:translate(12px,-30px)}}@keyframes t36bk{0%,100%{opacity:1}50%{opacity:.2}}
.t36fx u{position:absolute;left:19%;top:19%;width:110px;height:3px;border-radius:3px;background:linear-gradient(90deg,#FFFFFF,rgba(255,255,255,0));transform:rotate(-24deg);opacity:0;animation:t36sh 13s linear infinite}@keyframes t36sh{0%,91%{opacity:0;transform:rotate(-24deg) translateX(120px)}93%{opacity:1}97%{opacity:0;transform:rotate(-24deg) translateX(-150px)}100%{opacity:0}}
body.t36-night .gt34bg .m34life .a,body.t36-night .gt34bg .m34life .b{opacity:.28}body.t36-night .gt34bg .m34life .c,body.t36-night .gt34bg .m34life .d{display:none}body.t36-dusk .gt34bg .m34life .a,body.t36-dusk .gt34bg .m34life .b{filter:brightness(.82) sepia(1) hue-rotate(-62deg) saturate(1.5)}
body.t36-night.t36gate #sky>svg circle[mask],body.t36-night.t36gate #sky>svg circle[filter]{opacity:0}
body.t36-night .gt34{background:#3F5C74}body.t36-dusk .gt34{background:#A9A56E}
body.lite .t36fx{display:none}@media (prefers-reduced-motion:reduce){.t36fx{display:none}}`;document.head.appendChild(s)}
hook(0);last=phase();
}catch(e){console.log('n36b2',e);window.__t36err=String(e&&e.stack||e)}}).toString()+')()')})();
