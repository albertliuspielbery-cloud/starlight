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
 dawn:{'#84CEF8':'#A9C6F2','#DDF4FF':'#FFDCCB','#9ED8F8':'#A9C6F2','#E6F7FF':'#FFDCCB','#7CCBF6':'#9CC0F2','#8FD3F6':'#8DB9F0','#6FBFF2':'#8DB9F0','#79C8F4':'#8DB9F0','#BFE4FA':'#F8CBDA','#CBEAFB':'#F8CBDA','#FFF1DC':'#FFE7B4','#FFF3DC':'#FFE7B4','#7CC8F4':'#A9C6F2','#DDF3FF':'#FFDCCB'},
 dusk:{'#84CEF8':'#8A78C8','#DDF4FF':'#FFB48E','#9ED8F8':'#8A78C8','#E6F7FF':'#FFB48E','#6FBFF2':'#5F64BC','#79C8F4':'#5F64BC','#BFE4FA':'#EE93A6','#CBEAFB':'#EE93A6','#FFF1DC':'#FFD28A','#FFF3DC':'#FFD28A','#7CC8F4':'#8A78C8','#DDF3FF':'#FFB48E'},
 night:{'#84CEF8':'#1A1F5E','#DDF4FF':'#5450A6','#9ED8F8':'#1A1F5E','#E6F7FF':'#5450A6','#8FD3F6':'#11143F','#6FBFF2':'#11143F','#79C8F4':'#11143F','#BFE4FA':'#2B2F80','#CBEAFB':'#2B2F80','#FFF1DC':'#7C69C2','#FFF3DC':'#7C69C2','#7CC8F4':'#1A1F5E','#DDF3FF':'#5450A6'}};
// 每個時段：戶外、門框、室內各一種調法 [乘, 加, 鮮豔]
const TONE={dawn:{out:[[1,.965,.96],[0,.012,.02],.9],map:[[1,.965,.96],[0,.012,.02],.9],frame:[[1,.99,.98],[0,0,0],1],in:[[1,.98,.955],[0,0,0],1],hall:[[1,.98,.955],[0,0,0],1]},
 dusk:{out:[[.97,.83,.74],[.02,.005,.05],1],map:[[.97,.83,.74],[.02,.005,.05],1],frame:[[1,.92,.88],[0,0,0],1.05],in:[[1,.94,.87],[0,0,0],1.03],hall:[[1,.93,.86],[0,0,0],1.03]},
 night:{out:[[.39,.51,.67],[.02,.035,.12],1.02],map:[[.4,.55,.66],[.015,.03,.12],1.55,1.45],frame:[[.97,.9,.97],[.01,.01,.03],1.08],in:[[.95,.875,.8],[0,0,.01],1.05],hall:[[.84,.77,.86],[.03,.01,.03],1.05]}};
const INR={night:{'#9AD684':'#3B5A78','#5FBC62':'#4E9A5C'},dusk:{'#9AD684':'#A8A468'}};   // 室內窗戶外面的草地
const LIT={'#FFE58E':1,'#FFF9DC':1,'#FFF3B0':1};   // 拱門邊上的小燈：不變暗
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
const toH=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('').toUpperCase();
const CC={};
function tone(c,ph,kind){c=String(c||'');if(/^#[0-9a-f]{3}$/i.test(c))c='#'+[1,2,3].map(i=>c[i]+c[i]).join('');if(!/^#[0-9a-f]{6}$/i.test(c))return c;c=c.toUpperCase();const k=c+ph+kind;if(CC[k])return CC[k];
 if(SKY[ph]&&SKY[ph][c])return CC[k]=SKY[ph][c];if(LIT[c])return c;if(kind==='in'&&INR[ph]&&INR[ph][c])return CC[k]=INR[ph][c];const t=(TONE[ph]||{})[kind];if(!t)return c;const a=hx(c),l=a[0]*.3+a[1]*.59+a[2]*.11,f=t[3]&&l>.62?1-(l-.62)*t[3]:1;return CC[k]=toH(a.map((v,i)=>(l+(v-l)*t[2])*f*t[0][i]+t[1][i]))}
/* ---------- 2. 小零件 ---------- */
let UN=0;function Ink(){const u='t36'+(++UN).toString(36)+'_',D=[],K={};const add=(k,f)=>{if(!K[k]){K[k]=u+Object.keys(K).length;D.push(f(K[k]))}return `url(#${K[k]})`},st=a=>a.map(q=>`<stop offset="${q[0]}" stop-color="${q[1]}"${q[2]!=null?` stop-opacity="${n(q[2])}"`:''}/>`).join('');
 return {W:(c,a=.6)=>add('w'+c+a,i=>`<radialGradient id="${i}">${st([[0,c,a],[.35,c,a*.55],[.7,c,a*.14],[1,c,0]])}</radialGradient>`),R:(a,b)=>add('r'+a+b,i=>`<radialGradient id="${i}" cx=".38" cy=".3" r=".8">${st([[0,a],[1,b]])}</radialGradient>`),L:(...a)=>add('l'+JSON.stringify(a),i=>`<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${st(a)}</linearGradient>`),def:()=>D.length?`<defs>${D.join('')}</defs>`:''}}
const C=(x,y,r,f,e='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${e}/>`,E=(x,y,a,b,f,e='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}"${e}/>`,P=(d,f,e='')=>`<path d="${d}" fill="${f}"${e}/>`,Sk=(d,c,w,o=1)=>`<path d="${d}" stroke="${c}" stroke-width="${n(w)}" fill="none" stroke-linecap="round"${o<1?op(o):''}/>`;
const spk=(x,y,r,c='#FFFFFF',o=1)=>P(`M${n(x)} ${n(y-r)}Q${n(x+r*.14)} ${n(y-r*.14)} ${n(x+r)} ${n(y)}Q${n(x+r*.14)} ${n(y+r*.14)} ${n(x)} ${n(y+r)}Q${n(x-r*.14)} ${n(y+r*.14)} ${n(x-r)} ${n(y)}Q${n(x-r*.14)} ${n(y-r*.14)} ${n(x)} ${n(y-r)}Z`,c,o<1?op(o):'');
const rng=sd=>{let x=sd*7919+13;return ()=>{x=(x*16807)%2147483647;return x/2147483647}};
/* 月亮：胖胖的彎月，暗的那一面看得到一點點 */
const moon=(I,x,y,r)=>C(x,y,r*4.600,I.W('#C9D4FF',.42))+C(x,y,r*2.200,I.W('#FFF6CC',.62))+C(x,y,r,'#6A6CBC',op(.38))+`<g transform="translate(${n(x)} ${n(y)}) rotate(-24) scale(${n(r)})">`+P('M.61 -.792A1 1 0 1 0 .61 .792A.8 .8 0 0 1 .61 -.792Z',I.L([0,'#FFFCE6'],[1,'#FFD36A']))+C(-.66,-.12,.13,'#EDB850',op(.5))+C(-.4,.5,.1,'#EDB850',op(.45))+C(-.42,-.56,.075,'#EDB850',op(.4))+Sk('M-.86 -.2Q-.8 -.56 -.5 -.76','#FFFFFF',.07,.8)+'</g>';
/* 星空：小點、大一點的四角星、淡淡的銀河 */
const stars=(I,W,H,u,k,sd=3)=>{const r=rng(sd);let s='';for(let i=0;i<k;i++){const x=r()*W,y=Math.pow(r(),1.250)*H,q=r();s+=C(x,y,(.55+q*.85)*u,['#FFFFFF','#FFF4C8','#D3E0FF'][i%3],op(.45+q*.55))}for(let i=0;i<k/7;i++){const x=(i+.2+r()*.6)/(k/7)*W,y=(.04+r()*.8)*H,q=(2.200+r()*2.400)*u;s+=C(x,y,q*1.700,I.W('#DCE6FF',.5))+spk(x,y,q,i%2?'#FFFFFF':'#FFF3BF')}return s};
const milky=(I,W,H)=>{let s='';const r=rng(8);for(let i=0;i<9;i++){const t=(i+.5)/9;s+=E(W*(.02+t*.96),H*(.86-t*.72+(r()-.5)*.12),W*(.1+r()*.05),H*(.13+r()*.07),I.W(i%2?'#A99BFF':'#8FB4FF',.24))}return s};
/* 螢火蟲 */
const fly=(I,x,y,u)=>C(x,y,7*u,I.W('#F2FF9A',.75))+C(x,y,1.700*u,'#FCFFD6');
/* ---------- 3. 整段場景換時段 ----------
 * 直接在字串上換顏色（不拆成網頁元素，舊手機也快）。inner：MENU34.body 的結果（最前面一段 <defs> 是漸層）。
 * o.k：'out' 戶外／'in' 室內／'frame' 門框；o.cut(s) → [[哪一種, 字串],…] 分段用不同調法；o.sun(x,y,r,哪一種) → 新位置或 null；o.back(I)、o.front(I)：加在天空後面、最上面 */
const SKY3={dawn:['#8DB9F0','#F8CBDA','#FFE7B4'],dusk:['#5F64BC','#EE93A6','#FFD28A'],night:['#11143F','#2B2F80','#7C69C2']},mixH=(a,b,t)=>{const A=hx(a),B=hx(b);return toH(A.map((v,i)=>v+(B[i]-v)*t))};
const HEX=/#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b/g,GLASS={'#A4D4F2':1,'#A8DAF6':1,'#BFE9FF':1};
const recolor=(s,ph,k)=>s.replace(HEX,c=>tone(c,ph,k));
const num=(t,a)=>{const m=new RegExp('(?:^|\\s)'+a+'="(-?[\\d.]+)').exec(t);return m?+m[1]:0};
function svg(inner,ph,o={}){if(ph==='day'||!PH.includes(ph))return inner;try{
 const I=Ink(),night=ph==='night',lamp=night||ph==='dusk';let defs='',s=String(inner);const m=/^\s*<defs>([\s\S]*?)<\/defs>/.exec(s);if(m){defs=m[1];s=s.slice(m[0].length)}
 const sunG={},glowG={};defs.replace(/<radialGradient id="([^"]+)"[^>]*>([\s\S]*?)<\/radialGradient>/g,(a,id,b)=>{if(b.includes('stop-color="#FFF8DC"'))sunG[id]=1;else if(b.includes('stop-color="#FFF3C4"'))glowG[id]=1;return a});
 const P0=o.cut?o.cut(s):[[o.k||'out',s]];const used={};let skyId='';if(!o.cut&&(o.k||'out')==='out'){const f=/^\s*<rect [^>]*fill="url\(#([^)]+)\)"/.exec(s),g=f&&new RegExp('id="'+f[1]+'"[^>]*>([\\s\\S]*?)</linearGradient>').exec(defs),c=g&&/stop-color="(#[0-9A-Fa-f]{6})"/.exec(g[1]);if(c){const q=hx(c[1]);if(q[2]>q[0]+.08&&q[2]>.55)skyId=f[1]}}
 const out=P0.map(([k,t])=>{if(!k)return [k,t];used[k]=1;
  if(k!=='frame'){
   // 太陽（後面有一圈光暈）：晚上變成月亮；早上、黃昏換位置和顏色
   t=t.replace(/<circle [^>]*fill="url\(#([^)]+)\)"[^>]*\/>(<circle [^>]*fill="url\(#([^)]+)\)"[^>]*\/>)?/g,(a,g1,b,g2)=>{if(!(glowG[g1]&&b&&sunG[g2]))return a;const x=num(b,'cx'),y=num(b,'cy'),r=num(b,'r'),q=o.sun?o.sun(x,y,r,k):[x,y,r];return q?'\u0001'+(night?moon(I,q[0],q[1],q[2]*1.200):sunD(I,q[0],q[1],q[2],ph))+'\u0002':''});
   // 窗戶點亮
   if(lamp&&k==='out')t=t.replace(/<rect ([^>]*)fill="(#[0-9A-F]{6})"([^>]*)\/>/g,(a,p,c,q)=>{if(!GLASS[c])return a;const w=num(p,'width'),h=num(p,'height');return '\u0001'+`<rect ${p}fill="#FFE07A"${q}/>`+C(num(p,'x')+w/2,num(p,'y')+h/2,w*(night?2.300:1.500),I.W('#FFD774',night?.75:.45))+'\u0002'})}
  t=t.split(/(\u0001[\s\S]*?\u0002)/).map(q=>q[0]==='\u0001'?q.slice(1,-1):recolor(q,ph,k).replace(/url\(#([^)]+)\)/g,(a,id)=>defs.includes(`id="${id}"`)?`url(#${id}_${k})`:a)).join('');return [k,t]});
 let d='';if(defs)for(const k in used)d+=recolor(defs,ph,k).replace(/ id="([^"]+)"/g,(a,id)=>` id="${id}_${k}"`);
 if(skyId)d=d.replace(new RegExp('(id="'+skyId+'_out"[^>]*>)([\\s\\S]*?)(</linearGradient>)'),(a,x,b,z)=>{const m=b.match(/<stop [^>]*>/g)||[],T3=SKY3[ph];return x+m.map((t,i)=>{const v=m.length<2?0:i/(m.length-1);const c=v<=.5?mixH(T3[0],T3[1],v*2):mixH(T3[1],T3[2],v*2-1);return t.replace(/stop-color="[^"]*"/,`stop-color="${c}"`)}).join('')+z});
 let b=out.map(q=>q[1]).join('');
 if(o.back){const e=b.indexOf('/>')+2;b=b.slice(0,e)+o.back(I)+b.slice(e)}
 if(o.front)b+=o.front(I);
 return (d?`<defs>${d}</defs>`:'')+I.def()+b}catch(e){console.log('tod36',e);return inner}}
/* 找一個 <g …> 的範圍（從 a 開始，回傳結束的位置） */
const gEnd=(s,a)=>{const re=/<g[\s>]|<\/g>/g;re.lastIndex=a;let n0=0,m;while((m=re.exec(s))){n0+=m[0]==='</g>'?-1:1;if(!n0)return m.index+4}return s.length};
/* 早上和黃昏的太陽 */
const sunD=(I,x,y,r,ph)=>ph==='dusk'?C(x,y,r*6,I.W('#FFB25E',.6))+C(x,y,r*2.300,I.W('#FFE08A',.8))+C(x,y,r*1.250,I.L([0,'#FFE58E'],[1,'#FF8A4C'])):C(x,y,r*6.500,I.W('#FFE9A8',.7))+C(x,y,r*2.400,I.W('#FFFFFF',.7))+C(x,y,r*1.250,I.R('#FFFDF0','#FFD878'));
/* ---------- 4. 遊樂園大門 ---------- */
const Z={story:'#FFA8D0',games:'#8CC8FF',home:'#FFD873',practice:'#8FE8AE'},ZI=['story','games','home','practice'];
function gateBG(inner,W,H,key,ph){const b=key.slice(2).split('_').map(s=>s.split(',').map(Number)).map(q=>({x:q[0],y:q[1],w:q[2],h:q[3]}));const p=W<H*1.020,low=H<330,u=p?W/390:Math.min(W/1090,H/640)*1.200,hx0=W/2,hy=H-(low?16:p?30:26),hz=p?b[0].y+b[0].h*.5:b[0].y+b[0].h*.6,fy=hy+(p?20:18)*u,fw=p?W*.2:W*.27,ly=fy+1*u-67*1.060*u,night=ph==='night';
 // 早上從左邊升起來，黃昏在右邊慢慢下去
 const sun=(x,y,r)=>ph==='night'?[p?W*.905:x,p?b[0].y+4*u:y+4*u,r*(p?1.150:1.300)]:ph==='dusk'?[W*(p?.94:.965),p?b[0].y+22*u:hz-136*u,r*(p?1.250:1.700)]:[W*(p?.052:.06),p?b[0].y+4*u:74*u,r*(p?1.050:1.600)];
 const back=I=>{let s='';if(night){s+=E(W/2,hz+10*u,W*.7,90*u,I.W('#C49BFF',.42))+milky(I,W,hz)+stars(I,W,hz-6*u,u,p?70:120)}
  else if(ph==='dusk'){const r=rng(4);s+=E(W*.8,hz,W*.7,110*u,I.W('#FFC878',.6))+Array.from({length:p?7:12},()=>spk(r()*W,(8+r()*60)*u,(1.600+r()*1.600)*u,'#FFFFFF',.75)).join('')+[[.16,.42,.2],[.62,.3,.26],[.34,.62,.24],[.88,.55,.2]].map(q=>E(W*q[0],hz*q[1],W*q[2],5*u,'#FFD9C4',op(.34))+E(W*(q[0]+.05),hz*q[1]+7*u,W*q[2]*.6,3*u,'#FFB9C0',op(.36))).join('')}
  else{const x=W*.06,y=74*u;s+=E(W*.2,hz,W*.8,120*u,I.W('#FFF0BE',.75))+[-34,-14,6,26,48].map((a,i)=>`<g transform="translate(${n(p?W*.052:x)} ${n(p?b[0].y+4*u:y)}) rotate(${a})">${P(`M0 0L${n(W*.75)} ${n(-22*u)}V${n(22*u)}Z`,'#FFFFFF',op(i%2?.1:.16))}</g>`).join('')}return s};
 const front=I=>{let s='';if(ph==='dawn'){const r=rng(6);
   s+=[[.12,8,.3],[.5,22,.36],[.86,6,.3],[.3,46,.26],[.74,54,.3]].map(q=>E(W*q[0],hz+q[1]*u,W*q[2],13*u,I.W('#FFFFFF',.85))).join('');for(let i=0;i<(p?12:22);i++)s+=spk(r()*W,hz+(40+r()*(H-hz-60*u)/u)*u,(1.800+r()*2)*u,'#FFFFFF',.9);return s}
  const a=night?1:.55;
  // 遠遠的山邊有一層薄薄的光、前面的草地暗一點，燈光才會亮
  if(night)s+=E(W*.5,hz+2*u,W*.75,24*u,I.W('#B9B4FF',.5))+P(`M0 ${n(hz)}H${n(W)}V${n(H)}H0Z`,I.L([0,'#0B1040',0],[.5,'#0B1040',.03],[1,'#0B1040',.12]));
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
function gateArch(inner,W,H,key,ph){const m=/^ga_(story|games|home|practice)([\d.]+)$/.exec(key);if(!m)return svg(inner,ph,{k:'frame'});const id=m[1],lb=+m[2],room=id==='story'||id==='practice',night=ph==='night';
 const u=Math.min(W/172,H/206),px=6*u,bw=W-2*px,tp=15*u,by=H-lb*.62,t=11*u,iw=bw-2*t,ih=by-(tp+t),v=Math.min(iw/140,ih/168);
 const into=[];const lamp=night||ph==='dusk',a=night?1:.55;
 if(room){if(lamp)into.push([I=>E(iw/2,ih*.1,iw*.8,ih*.5,I.W('#FFE6A0',.5*a))+(night?P(`M0 0H${n(iw)}V${n(ih)}H0Z`,I.W('#FFF2CC',0))+E(0,ih*.5,iw*.26,ih*.6,I.W('#3A2060',.42))+E(iw,ih*.5,iw*.26,ih*.6,I.W('#3A2060',.42))+(id==='story'?spk(iw*.46,ih*.3,2.400*v)+spk(iw*.55,ih*.34,1.800*v)+C(iw*.55,ih*.28,3.200*v,'#FFF0B0'):''):'')])}
 else{into.push([I=>night?stars(I,iw,ih*.5,v*.9,26,id==='home'?5:9):ph==='dusk'?E(iw*.7,ih*.6,iw*.7,ih*.24,I.W('#FFC878',.6)):E(iw*.3,ih*.6,iw*.7,ih*.24,I.W('#FFF3CC',.8)),1]);
  if(lamp&&id==='games')into.push([I=>{const g=ih*.62,x=iw*.4,r=Math.min(iw*.29,ih*.25),y=g-r-10*v;let s=C(x,y,r*1.500,I.W('#FFB8E0',.4*a))+C(x,y,13*v,I.W('#FFF0A8',.95*a));for(let i=0;i<20;i++){const q=i/20*Math.PI*2,c=['#FFE27A','#FFB3CF','#A9DCFF','#BDF0C4'][i%4],X=x+Math.cos(q)*r,Y=y+Math.sin(q)*r;s+=C(X,Y,5.400*v,I.W(c,.85*a))+C(X,Y,1.500*v,'#FFFDEB')}
   s+=E(iw*.83,g+4*v,30*v,24*v,I.W('#FFD98A',.62*a));for(let i=0;i<9;i++){const t2=.04+i/9,X=iw*.5+iw*.58*t2,Y=g-8*v-Math.abs(Math.sin(t2*5.200+.4))*ih*.27*(1-t2*.25);s+=C(X,Y,4.600*v,I.W('#FFE27A',.8*a))+C(X,Y,1.200*v,'#FFFDEB')}return s}]);
  if(night)into.push([I=>{const r=rng(id==='home'?21:33);return Array.from({length:4},()=>fly(I,(.08+r()*.84)*iw,ih*(.72+r()*.2),v*.8)).join('')}])}
 const inn=I=>into.filter(q=>!q[1]).map(q=>q[0](I)).join(''),inb=I=>into.filter(q=>q[1]).map(q=>q[0](I)).join('');
 // 門裡面的景和門框分開調色；加的東西放在門裡面那一段（不會跑出門外）
 const cut=s=>{const a0=s.indexOf(`<g clip-path="url(#gt34${id})">`);if(a0<0)return [['frame',s]];const e=gEnd(s,a0),mid=s.slice(a0,e-8),q=mid.indexOf('/>')+2;return [['frame',s.slice(0,a0)],[room?'in':'out',mid.slice(0,q)],['','\u0003'],[room?'in':'out',mid.slice(q)],['','\u0004</g></g>'],['frame',s.slice(e)]]};
 const r=svg(inner,ph,{cut,front:I=>'\u0005'+inb(I)+'\u0005'+inn(I),sun:(x,y,r)=>night?[x,y,r*.95]:ph==='dusk'?[iw*(id==='home'?.12:.9),ih*.4,r*1.100]:[iw*(id==='home'?.14:.88),ih*.34,r*1.100]});const z=r.split('\u0005');return z.length===3?z[0].replace('\u0003',()=>z[1]).replace('\u0004',()=>z[2]):r}
/* ---------- 5. 接到 MENU34.paint：白天照舊，其他時段先換好顏色再點陣化；換時段淡入 ---------- */
const RM=()=>{try{return MENU34.RM()}catch(e){return false}};
function hook(TRY){const M=window.MENU34;if(!M||!M.paint||!M.body){if(TRY<60)setTimeout(()=>hook(TRY+1),TRY<4?0:100);return}
 if(M.paint.__t36)return;hookSvg();const _p=M.paint;const f=function(el,name,o){const k=String(o&&o.key||(typeof name==='string'?name:''));let g=null,q=null;if(typeof name==='function'&&/^(gt\d|ga_)/.test(k))g=ph=>(w,h)=>{const s=M.body(name,w,h);return k.startsWith('ga_')?gateArch(s,w,h,k,ph):gateBG(s,w,h,k,ph)};
   else if(el&&el.classList&&(el.classList.contains('m34bg')||el.classList.contains('m34pd'))&&(q=kindBG(name,k)))g=ph=>(w,h,o2)=>scene(M.body(name,w,h,o2),w,h,q[0],q[1],ph);
  if(!g)return _p.apply(this,arguments);const go=(e2,nm,oo)=>{const ph=phase();if(e2&&e2.__t36&&e2.__t36!==ph&&!(oo&&oo.warm)&&e2.querySelector(':scope>.m34cv'))return slow(e2,ph,()=>ph==='day'?[nm,oo||{}]:[g(ph),Object.assign({},oo,{key:k})]);if(ph==='day')return fade(e2,ph,()=>_p.call(M,e2,nm,oo));return fade(e2,ph,()=>_p.call(M,e2,g(ph),Object.assign({},oo,{key:k+'@'+ph})))};reg(el,name,o,go);return go(el,name,o)};f.__t36=1;M.paint=f;mark();if(window.GATE34)try{GATE34.run()}catch(e){}}
/* 換時段：一次只畫一張、一張分成好幾條，一個畫面畫一條（大圖一次畫完會卡住）；畫好再淡入 */
const raf1=()=>new Promise(r=>{let d=0;const f=()=>{if(!d){d=1;r()}};requestAnimationFrame(f);setTimeout(f,120)});let QU=Promise.resolve();
async function bands(s,w,h){s=String(s||'');if(!s)return null;if(!/^<svg[^>]*xmlns=/.test(s))s=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');s=s.replace('<svg ',`<svg width="${w}" height="${h}" `);const im=new Image();const ok=await new Promise(r=>{im.onload=()=>r(1);im.onerror=()=>r(0);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});if(!ok)return null;await raf1();
 const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),k=Math.max(1,Math.min(20,Math.ceil(w*h/240000)));for(let i=0;i<k;i++){const y0=Math.round(h*i/k),y1=Math.round(h*(i+1)/k);x.save();x.beginPath();x.rect(0,y0,w,y1-y0);x.clip();x.drawImage(im,0,0,w,h);x.restore();if(k>1)await raf1()}return c}
let nQ=0,CM=[];const flush=async()=>{if(--nQ>0||!CM.length)return;await raf1();const L=CM;CM=[];L.forEach(f=>{try{f()}catch(e){}})};
function slow(el,ph,mk){nQ++;return QU=QU.then(async()=>{const M=MENU34,on=()=>el.isConnected&&phase()===ph;if(!on())return;await raf1();const w=Math.round(el.clientWidth||el.offsetWidth),h=Math.round(el.clientHeight||el.offsetHeight);if(w<4||h<4)return;const [nm,o]=mk(),key='t36|'+(o&&o.key||(typeof nm==='string'?nm:'f'))+'|'+ph+'|'+w+'x'+h;
  const s=M.tidy(M.svg(nm,w,h,o),w,h,o&&o.zones);await raf1();const c=await bands(s,Math.round(w*M.DPR()),Math.round(h*M.DPR()));if(!c||!on())return;CM.push(()=>{if(!on())return;el.__m34k=key;el.__t36=ph;c.className='m34cv';const olds=[...el.querySelectorAll('.m34cv')];olds.forEach(x=>x.classList.add('t36old'));el.insertBefore(c,el.firstChild);if(RM()||!c.animate)olds.forEach(x=>x.remove());else olds.forEach(x=>{x.animate([{opacity:1},{opacity:0}],{duration:1200,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>x.remove()})})}).catch(e=>console.log('t36 slow',e)).then(flush)}
function fade(el,ph,go){let old=null;try{const c=el&&el.querySelector(':scope>.m34cv');if(c&&el.__t36&&el.__t36!==ph&&!RM()){old=document.createElement('canvas');old.width=c.width;old.height=c.height;old.getContext('2d').drawImage(c,0,0);old.className='m34cv t36old'}if(el)el.__t36=ph}catch(e){}const r=go();if(!old)return r;const done=v=>{try{el.querySelectorAll('.t36old').forEach(x=>x.remove());const c=el.querySelector(':scope>.m34cv');if(c){c.after(old);old.animate([{opacity:1},{opacity:0}],{duration:1200,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>old.remove()}}catch(e){}return v};return r&&r.then?r.then(done):done(r)}
/* ---------- 6. 會動的：螢火蟲、流星（只在大門、晚上；少動、lite 不放） ---------- */
function mark(){const ph=phase(),b=document.body;if(!b)return;PH.forEach(x=>b.classList.toggle('t36-'+x,x===ph));try{const g=document.querySelector('#screen>.park.gzgate .gt34bg');b.classList.toggle('t36gate',!!g);if(!g)return;let q=g.querySelector('.t36fx');const want=ph==='night'&&!(window.MENU34&&MENU34.LITE&&MENU34.LITE())&&!RM();if(!want){if(q)q.remove();return}if(q)return;q=document.createElement('div');q.className='t36fx';q.setAttribute('aria-hidden','true');q.innerHTML='<u></u>'+[[6,82],[19,90],[31,78],[69,80],[82,91],[94,76]].map((p,i)=>`<i style="left:${p[0]}%;top:${p[1]}%;animation-delay:-${(i*1.300).toFixed(1)}s,-${(i*.7).toFixed(1)}s"></i>`).join('');g.appendChild(q)}catch(e){}}
let last='';function tick(force){const ph=phase();if(ph===last&&!force)return;last=ph;mark();try{refresh()}catch(e){console.log('t36 r',e)}}
setInterval(()=>{if(!document.hidden)tick()},30000);try{const _go=go;go=function(k){const r=_go.apply(this,arguments);if(k!=='park')setTimeout(mark,700);return r}}catch(e){}document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(tick,300)});
try{const _g=SCREENS.park;if(typeof _g==='function')SCREENS.park=function(){const r=_g.apply(this,arguments);mark();setTimeout(mark,400);setTimeout(mark,1500);return r}}catch(e){}
/* ---------- 7. 其他畫面 ---------- */
/* 小遊戲選單的大背景、遊樂園四區（卡片不動，像掛著的照片） */
const BGK={pk_home:'out',pt_home:'out',pl_home0:'out',pl_home1:'out',pk_games:'out',pt_games:'out',pl_games0:'out',pl_games1:'out',pl_games2:'out',pl_nook:'out',pl_nook2:'out',pk_story:'in',pt_story:'in',pl_rug:'in',
 hp_menu:'out',rc_menu:'out',po_menu:'out',bg_street:'out',bg_pond:'out',bg_dig:'out',ba_room:'in',bg_kit:'in',bg_craft:'in',pcroom:'in',pcwall:'in',m6bgvine:'out',m6bgphoto:'out',m6bgbike:'out',m6bgpuzzle:'in',m6bgdent:'in'};
const kindBG=(name,key)=>{const m=/^(m6bg[a-z]+)/.exec(key);if(m)return BGK[m[1]]?[m[1],BGK[m[1]]]:null;return typeof name==='string'&&BGK[name]?[name,BGK[name]]:null};
const BULB=['#FFE27A','#FFB3CF','#A9DCFF','#BDF0C4'];
const bulb=(I,x,y,r,i,a=1)=>C(x,y,r*3.400,I.W(BULB[i%4],.8*a))+C(x,y,r,BULB[i%4])+C(x-r*.3,y-r*.3,r*.34,'#FFFFFF');
const ropeB=(I,W,u,y0,sag,m,dy,r,a)=>{let s='';for(let i=0;i<m;i++){const t=(i+.5)/m,x=-8+(W+16)*t;s+=bulb(I,x,y0+sag*4*t*(1-t)+dy,r,i,a)}return s};
function scene(inner,W,H,nm,k,ph){const night=ph==='night',dusk=ph==='dusk',a=night?1:.55,p=W<560,u=W<H?W/390:Math.min(W/1090,H/640)*1.200;
 const strip=/^pl_/.test(nm),tile=/^pt_/.test(nm),head=/^pk_/.test(nm),uh=p?W/390:Math.min(W/1090,H/190)*1.120;
 if(k==='in'){return svg(inner,ph,{k,front:I=>strip||tile?(night?P(`M0 0H${n(W)}V${n(H)}H0Z`,'#2A1A50',op(.12)):''):night||dusk?E(W*.5,H*.04,W*.62,H*.5,I.W('#FFE2A0',.42*a))+E(W*.5,H*.86,W*.42,H*.2,I.W('#FFE2A0',.3*a))+(night?E(0,H*.55,W*.24,H*.62,I.W('#2C1A58',.4))+E(W,H*.55,W*.24,H*.62,I.W('#2C1A58',.4)):''):E(W*.2,H*.1,W*.7,H*.6,I.W('#FFF3C8',.4))})}
 return svg(inner,ph,{k,sun:head&&!night?(x,y,r)=>[ph==='dawn'?W*.07:W*.93,H*(p?.34:.3),r*1.150]:!night?(x,y,r)=>[x,y+r*1.600,r*1.100]:null,
  back:strip||tile?null:I=>{const h=head?H*.78:H*.56,v=head?uh:u;return night?E(W/2,h,W*.7,h*.4,I.W('#C49BFF',.4))+milky(I,W,h)+stars(I,W,h,v,Math.round((p?46:86)*(head?.8:1)),nm.length+3):dusk?E(W*.85,h,W*.6,h*.5,I.W('#FFC878',.6)):E(W*.12,h,W*.6,h*.5,I.W('#FFF0BE',.8))},
  front:I=>{let s='';if(tile){if(!night)return s;const r=rng(31);for(let i=0;i<Math.round(W*H/52000)+3;i++){const x=r()*W,y=r()*H;s+=fly(I,x,y,(p?.9:1.200))}const A=W*.2;for(let i=0;i<3;i++){const y=H*(i+.5)/3;s+=E(W/2+A*Math.sin(y/H*Math.PI*2),y,W*.2,H*.09,I.W('#FFDFA0',.34))}return s}
   if(strip){if(night)s+=E(W/2,H*.86,W*.3,H*.5,I.W('#FFDFA0',.42));return s}
   if(ph==='dawn'){for(const q of [[.15,.2],[.5,.26],[.85,.2]])s+=E(W*q[0],H*(head?.8:.66),W*q[1],H*.05,I.W('#FFFFFF',.8));return s}
   if(head){const g=H*(nm==='pk_games'?.82:.8);s+=E(W/2,H*1.02,W*.3,H*.24,I.W('#FFE2A6',.6*a));
    if(nm==='pk_home')s+=ropeB(I,W,uh,uh,(p?9:12)*uh,p?9:20,3*uh,3.200*uh,a);
    else{const x=W*(p?.24:.2),y=H*.4,r=(p?47:58)*uh;s+=C(x,y,r*1.500,I.W('#FFB8E0',.4*a))+C(x,y,12*uh,I.W('#FFF0A8',.9*a));for(let i=0;i<22;i++){const q=i/22*Math.PI*2;s+=bulb(I,x+Math.cos(q)*r,y+Math.sin(q)*r,1.900*uh,i,a)}
     const x0=W*(p?.5:.42),x1=W*(p?1.030:.76);for(let i=0;i<13;i++){const t=(i+.5)/13;s+=bulb(I,x0+(x1-x0)*t,g-10*uh-Math.abs(Math.sin(t*Math.PI*2*.9+.5))*H*(p?.38:.44)*(1-t*.3)-3*uh,1.500*uh,i,a)}
     s+=E(W*(p?.82:.86),g-14*uh,56*uh,44*uh,I.W('#FFD98A',.6*a))+ropeB(I,W,uh,uh,(p?9:12)*uh,p?8:19,1*uh,2.200*uh,a)}}
   if(night){const r=rng(17);for(let i=0;i<(p?7:12);i++){const x=r()*W,y=H*(head?.84:.6)+r()*H*(head?.14:.36);s+=fly(I,x,y,(head?uh:u)*(.8+r()*.4))}}
   return s}})}
/* 星光王國大地圖：地面變成晚上，小路亮起來，每一章的地標腳下有燈光 */
function worldS(inner,W,H,ph){const night=ph==='night',a=night?1:ph==='dusk'?.55:0;const m=/<path d="(M[^"]+)"[^>]*stroke="#FFF1D0" stroke-width="2[56]"/.exec(inner);let pts=[];if(m){const q=m[1].split(/[MC]/).filter(Boolean).map(t=>t.trim().split(/[\s,]+/).map(Number).slice(-2));pts=q.length===9?q.slice(2,7):q.slice(1,6)}
 const LM=[];if(!m)inner.replace(/<ellipse ([^>]*)fill="#FFFFFF" opacity="\.26"[^>]*\/>/g,(z,q)=>{LM.push([num(q,'cx'),num(q,'cy'),num(q,'rx')]);return z});
 let r=svg(inner,ph,{k:m?'map':'out'});const I=Ink();let s='';
 if(m)s+=`<g opacity="${a}">`+pts.map(q=>E(q[0],q[1]+30,150,92,I.W('#FFD98A',.55))).join('')+Sk(m[1],'#FFE9A8',11,.2)+`<path d="${m[1]}" stroke="#FFF3C0" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 13"/></g><g opacity="${ph==='dawn'?1:0}">`+pts.map(q=>E(q[0]+60,q[1],190,60,I.W('#FFFFFF',.35))).join('')+'</g>';
 else if(a){s+=LM.map(q=>E(q[0],q[1]-34,q[2]*1.200,84,I.W('#FFE2A0',.42*a))+E(q[0],q[1]+2,q[2]*1.100,22,I.W('#FFE7B0',.6*a))).join('');if(night){const R0=rng(Math.round((LM[0]||[7])[0])+LM.length);const w=W/(+(/scale\(([\d.]+)\)/.exec(inner)||[0,1])[1]),h=H/(+(/scale\(([\d.]+)\)/.exec(inner)||[0,1])[1]);for(let i=0;i<14;i++)s+=fly(I,R0()*w,h*.1+R0()*h*.86,1.100)}}
 const e=r.lastIndexOf('</g>');return e<0?r:I.def()+r.slice(0,e)+s+r.slice(e)}
/* MENU34.svg：大地圖、四區的地面是直接拿字串去畫的 */
function hookSvg(){const M=window.MENU34;if(!M||!M.svg||M.svg.__t36)return;const _s=M.svg;const f=function(name,W,H){const r=_s.apply(this,arguments),ph=phase();if(ph==='day'&&!(typeof name==='function'&&/^(world|chapters)$/.test(S.screen||'')&&/stroke="#FFF1D0" stroke-width="2[56]"/.test(r)))return r;let g=null;try{if(typeof name==='string'){if(/^pt_/.test(name)&&BGK[name])g=b=>scene(b,W,H,name,BGK[name],ph)}else if(typeof name==='function'&&/^(world|chapters)$/.test(S.screen||'')){g=b=>worldS(b,W,H,ph);clearTimeout(stT);stT=setTimeout(stripT,0)}}catch(e){}
  if(!g)return r;const i=r.indexOf('>')+1,j=r.lastIndexOf('</svg>');return r.slice(0,i)+g(r.slice(i,j))+r.slice(j)};f.__t36=1;M.svg=f}
/* 星光迷宮選單：晚上用原本就有的夜景（加月亮星星）；早上、黃昏在畫好的圖上染色 */
function hookMaze(TRY){const Z=window.MZMENU34;if(!Z||!Z.park){if(TRY<60)setTimeout(()=>hookMaze(TRY+1),TRY<4?0:120);return}if(Z.park.__t36)return;const _p=Z.park;const f=async function(el,W,H,geo,night){const ph=night?'night':phase();const last=el&&el.__t36m;if(el&&last&&last!==ph){el.__mk='';try{for(const k of [...Z.RC.keys()])if(/^park/.test(k))Z.RC.delete(k)}catch(e){}}if(el)el.__t36m=ph;
  const r=await _p.call(this,el,W,H,geo,ph==='night');if(ph==='day'||!el||el.__t36m!==ph)return r;const c=el.querySelector('canvas');if(!c||c.__t36===ph)return r;c.__t36=ph;const x=c.getContext('2d'),w=c.width,h=c.height;x.save();x.setTransform(1,0,0,1,0,0);
  if(ph==='night'){const k=w/W,o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(W)} ${n(H)}">`,I=Ink(),p=W<H*1.050,u=p?W/390:W/1088,gy=geo.gy;let s=stars(I,W,geo.hy*.9,u,p?26:50,5);const rr=rng(9);for(let i=0;i<(p?8:14);i++)s+=fly(I,rr()*W,gy+(.1+rr()*.8)*(H-gy),u*(.9+rr()*.4));s+=E(W*(geo.cx||.5),gy+(H-gy)*.6,W*.28,(H-gy)*.42,I.W('#FFE2A6',.5));
   for(let i=0;i<(p?10:20);i++){const t=(i+.5)/(p?10:20);s+=bulb(I,W*(.03+.94*t),geo.hy*(.62+.12*Math.sin(t*Math.PI*6)),2.300*u,i)}
   const im=await new Promise(q=>{const m=new Image();m.onload=()=>q(m);m.onerror=()=>q(null);m.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(o.replace('<svg ',`<svg width="${w}" height="${h}" `)+I.def()+s+'</svg>')});if(im)x.drawImage(im,0,0,w,h)}
  else{x.globalCompositeOperation='multiply';const g=x.createLinearGradient(0,0,0,h);(ph==='dusk'?[[0,'#C98AC8'],[.12,'#FFA8A0'],[.5,'#FFC9A0'],[1,'#FFD2A6']]:[[0,'#D8CBF6'],[.14,'#FFDCE0'],[.6,'#FFF2E0'],[1,'#FFF6E6']]).forEach(q=>g.addColorStop(q[0],q[1]));x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='screen';const g2=x.createRadialGradient(ph==='dusk'?w*.9:w*.1,h*.05,0,ph==='dusk'?w*.9:w*.1,h*.05,w*.6);g2.addColorStop(0,ph==='dusk'?'rgba(255,170,90,.55)':'rgba(255,236,180,.6)');g2.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=g2;x.fillRect(0,0,w,h)}
  x.restore();return r};f.__t36=1;Z.park=f}
/* 我的家外面：網頁裡的圖，直接換顏色（換時段時整個畫面重畫，不用記原本的顏色） */
const SKH={night:['#11143F','#3A3A90'],dusk:['#6A6AC0','#FFB79A'],dawn:['#9CC0F2','#FFDCCB']},SKT=['#8FD8FF','#8FD4FB'],SKB=['#DDF4FF','#E4F6FF','#E8F8FF'];
function paintDOM(root,ph,kindOf){const at=['fill','stroke','stop-color'];root.querySelectorAll('*').forEach(e=>{if(e.__t36p)return;e.__t36p=1;const k=kindOf(e);if(!k)return;for(const a of at){const v=e.getAttribute(a);if(!v||v[0]!=='#')continue;const V=(v.length===4?'#'+[1,2,3].map(i=>v[i]+v[i]).join(''):v).toUpperCase();const q=a==='stop-color'&&SKT.includes(V)?SKH[ph][0]:a==='stop-color'&&SKB.includes(V)?SKH[ph][1]:tone(V,ph,k==='hall'&&window.HOUSE36?'in':k);if(q!==v)e.setAttribute(a,q);if(a==='stop-color'&&SKB.includes(V)&&e.previousElementSibling&&!e.previousElementSibling.previousElementSibling){const m=e.cloneNode();m.__t36p=1;m.setAttribute('offset','.52');m.setAttribute('stop-color',{night:'#232869',dusk:'#D98AAE',dawn:'#F6CBDD'}[ph]);e.before(m)}}})}
const NS='http://www.w3.org/2000/svg';const gx=(h,cls)=>{const t=document.createElement('template');t.innerHTML=`<svg xmlns="${NS}"><g${cls?` class="${cls}"`:''}>${h}</g></svg>`;return t.content.firstChild.firstChild};
function homeP(){const w=document.querySelector('#screen .h29w'),ph=phase();if(!w||ph==='day')return;const night=ph==='night',a=night?1:.55;const HO=1560;
 const yardX=(I,x0,x1,y0,hz,mx,my,u)=>{let s='';if(night){const r=rng(5);s+=`<g transform="translate(${n(x0)} ${n(y0)})">`+milky(I,x1-x0,hz-y0)+stars(I,x1-x0,(hz-y0)*.92,u,Math.round((x1-x0)/11),4)+'</g>'+moon(I,mx,my,44)+E((x0+x1)/2,hz,(x1-x0)*.7,90,I.W('#C49BFF',.4))}else s+=sunD(I,ph==='dusk'?mx:x0+(x1-x0)*.14,my+(ph==='dusk'?60:50),40,ph)+E(mx,hz,(x1-x0)*.7,130,I.W(ph==='dusk'?'#FFC878':'#FFF0BE',.6));return s};
 const flies=(I,x0,x1,y0,y1,k)=>{const r=rng(23);let s='';for(let i=0;i<k;i++)s+=`<g class="t36fy" style="animation-delay:-${(i*.8).toFixed(1)}s">${fly(I,x0+r()*(x1-x0),y0+r()*(y1-y0),2.400)}</g>`;return s};
 // 橫放：屋裡一長排＋右邊後院
 const bg=w.querySelector(':scope>svg.h29bg');if(bg&&!bg.__t36){bg.__t36=ph;let house=false;const top=[...bg.children];const hs=new Set();for(const e of top){if(e.tagName==='rect'&&e.getAttribute('x')==='0'&&e.getAttribute('y')==='-600')house=true;if(house)hs.add(e)}
  const T0=e=>{let q=e;while(q.parentNode&&q.parentNode!==bg)q=q.parentNode;return q};const isY=q=>{const m=/translate\((-?[\d.]+)/.exec(q.getAttribute('transform')||'')||(!q.getAttribute('transform')&&q.tagName==='g'&&!/^<(path|rect)/.test(q.innerHTML)?/translate\((-?[\d.]+)/.exec(q.innerHTML):null);if(q.classList.contains('h31yd')||q.querySelector&&q.querySelector('.h31yd'))return true;if(m)return +m[1]>HO+30;const x=+q.getAttribute('x');if(x>HO)return true;const d=/^M\s*(-?[\d.]+)/.exec((q.getAttribute('d')||(q.firstElementChild&&q.firstElementChild.getAttribute&&q.firstElementChild.getAttribute('d'))||''));return d?+d[1]>=HO:false};
  const sk=top.find(e=>e.tagName==='rect'&&+e.getAttribute('x')===HO);const I=Ink();const sun=bg.querySelector(':scope>g[transform="translate(2700 70)"]');if(sun)sun.remove();
  bg.querySelectorAll('.h29bird').forEach(e=>e.remove());if(night)bg.querySelectorAll('.h29bf').forEach(e=>e.remove());
  if(night)[...bg.querySelectorAll('g[opacity=".55"]')].filter(e=>/A520 520/.test(e.innerHTML)).forEach(e=>e.remove());
  paintDOM(bg,ph,e=>{const q=T0(e);if(q.tagName==='defs')return 'hall';if(e.classList.contains('h29cl')||/^#7CD66A$/i.test(e.getAttribute('fill')||'')&&/^M-58 -90/.test(e.getAttribute('d')||''))return 'out'; /* 通往後院的玻璃門：外面的草地和雲跟著時段 */return !hs.has(q)||isY(q)?'out':'hall'});
  {const g=bg.querySelector('linearGradient[id$="gr"]');if(g){const c=ph==='night'?['#4E7C78','#33605F']:ph==='dusk'?['#A8B872','#83A05E']:['#A6DE8C','#7CC86C'];[...g.children].forEach((x,i)=>x.setAttribute('stop-color',c[i]))}}
  if(sk){const x=yardX(I,HO,2900,-240,FYH-90,2560,60,2.200);sk.after(gx(x))}
  let L='';if(night||ph==='dusk'){[320,800,1300].forEach(x=>{L+=C(x,86,150,I.W('#FFE6A0',.62*a))+E(x,FYH+10,200,46,I.W('#FFE6A0',.45*a))});L+=E(1690,FYH+20,190,60,I.W('#FFE0A0',.6*a));if(night)L+=flies(I,HO+80,2880,FYH-150,FYH+50,12)}
  bg.appendChild(gx(I.def()+L))}
 // 直放：兩層小房子和後院
 const v=w.querySelector(':scope>svg.h29t33');if(v&&v.children.length===2&&!v.__t36k){v.__t36k=1;const [yd,hs]=v.children,I=Ink();const rk=yd.querySelector(':scope>rect'),bx=[+rk.getAttribute('x'),+rk.getAttribute('y'),+rk.getAttribute('width'),+rk.getAttribute('height')];
  const suns=(g)=>[...g.querySelectorAll(':scope>circle')].filter(c=>c.getAttribute('fill')==='#FFE27A'&&+c.getAttribute('r')>=30);const sy=suns(yd),sh=suns(hs);const P1=c=>[+c.getAttribute('cx'),+c.getAttribute('cy')];
  const pY=sy[0]?P1(sy[0]):[bx[0]+bx[2]*.84,bx[1]+70],pH=sh[0]?P1(sh[0]):null;sy.concat(sh).forEach(c=>c.remove());
  if(night)[...yd.querySelectorAll(':scope>path[opacity=".62"]')].forEach(e=>e.remove());
  const hk=[...hs.children].filter(e=>e.tagName!=='defs'),wallI=hk.findIndex(e=>e.getAttribute('fill')==='#FFF6E8');const outS=new Set(hk.slice(0,wallI<0?6:wallI));const T1=(e,g)=>{let q=e;while(q.parentNode&&q.parentNode!==g)q=q.parentNode;return q};const oS=hk.filter(e=>e.dataset&&e.dataset.o==='1'),lastS=new Set(oS.length?oS:hk.slice(-12));
  paintDOM(yd,ph,()=>'out');paintDOM(hs,ph,e=>{const q=T1(e,hs);if(q.tagName==='defs'){const id=(e.closest('linearGradient,radialGradient')||{}).id||'';return /(s|r|g)$/.test(id)?'out':'hall'}return outS.has(q)||lastS.has(q)?'out':'hall'});
  rk.after(gx((s=>I.def()+s)(yardX(I,bx[0],bx[0]+bx[2],bx[1],bx[1]+bx[3]*.36,pY[0],pY[1],1.800))));
  const h0=hs.querySelector(':scope>rect');if(h0&&pH){const J=Ink(),X0=+h0.getAttribute('x'),Y0=+h0.getAttribute('y'),WW=+h0.getAttribute('width');h0.after(gx((s=>J.def()+s)(night?`<g transform="translate(${n(X0)} ${n(Y0)})">`+stars(J,WW,420,1.800,60,6)+'</g>'+moon(J,pH[0]-6,pH[1]+4,34):sunD(J,ph==='dusk'?pH[0]:X0+90,pH[1]+14,28,ph))))}
  if(night||ph==='dusk'){const K=Ink(),L=[...hs.querySelectorAll('ellipse')].filter(e=>/^#FFF6C8$/i.test(e.getAttribute('fill')||'')).map(e=>C(+e.getAttribute('cx'),+e.getAttribute('cy'),96,K.W('#FFE6A0',.55*a))).join('');const at=[...hs.querySelectorAll('circle')].find(e=>/^#FFE58E$/i.test(e.getAttribute('fill')||''));const s=L+(at?C(+at.getAttribute('cx'),+at.getAttribute('cy'),+at.getAttribute('r')*2.200,K.W('#FFE58E',.8*a)):'');hs.appendChild(gx(K.def()+s));if(night){const J=Ink(),f=flies(J,bx[0]+30,bx[0]+bx[2]-30,300,580,10);yd.appendChild(gx(J.def()+f))}}}
 // 門、農場、寵物小屋
 const pl=w.querySelector(':scope>svg.h29pl');if(pl&&!pl.querySelector('.t36pl')){paintDOM(pl,ph,e=>{const g=e.closest('.h29dr');const k=g&&g.dataset.k;return /^(pethouse|farm|play33)$/.test(k||'')?'out':g?'hall':'out'});const I=Ink();let s='';if(night||ph==='dusk'){pl.querySelectorAll('.h29dr[data-k="pethouse"] rect[fill],.h29dr[data-k="play33"] rect[fill]').forEach(()=>{});
   pl.querySelectorAll('.h29dr').forEach(g=>{if(/^(pethouse|play33)$/.test(g.dataset.k))g.querySelectorAll('rect').forEach(r=>{const f=(r.__t36o||'');if(+r.getAttribute('width')===44&&+r.getAttribute('height')===44){r.setAttribute('fill','#FFE07A');const J=Ink(),c=C(+r.getAttribute('x')+22,+r.getAttribute('y')+22,62,J.W('#FFD774',.8*a));r.after(gx(J.def()+c))}})})}
  pl.appendChild(gx(I.def()+s,'t36pl'))}}
const FYH=520;
{const _h=SCREENS.home29;if(typeof _h==='function'){const f=function(){const r=_h.apply(this,arguments);try{homeP()}catch(e){console.log('t36 home',e)}return r};Object.assign(f,_h);SCREENS.home29=f}
 const _d=window.__b33draw;if(typeof _d==='function')window.__b33draw=function(){const r=_d.apply(this,arguments);try{const v=document.querySelector('#screen .h29w>svg.h29t33');if(v)v.__t36k=0;setTimeout(()=>{try{homeP()}catch(e){console.log('t36 home2',e)}},0)}catch(e){}return r}}
/* 農場、房間、寵物小屋的窗戶：跟同一個時間走 */
try{if(typeof rtSlot==='function'){const _r=rtSlot;rtSlot=function(){const b=_r.apply(this,arguments);if(arguments.length)return b;let fx='';try{fx=V2&&V2.tod36}catch(e){}const t=window.__TOD36;const p=phase();if(PH.includes(t)||fx==='day'||fx==='night')return p==='day'?(/morning|noon|afternoon/.test(b)?b:'afternoon'):p==='night'?(/night|late/.test(b)?b:'night'):p;return p==='night'&&b==='dusk'?'night':p==='dusk'&&b==='afternoon'?'dusk':p==='dawn'&&b==='morning'?'dawn':b}}}catch(e){}
try{const _f=SCREENS.farm;if(typeof _f==='function'){const f=function(){const r=_f.apply(this,arguments);try{const e=document.querySelector('#screen .farm');if(e)e.classList.toggle('night',phase()==='night')}catch(e){}return r};Object.assign(f,_f);SCREENS.farm=f}}catch(e){}
/* 大地圖：離開再回來，上一個時段留下來的圖要重畫 */
let wph='';{const _w=SCREENS.world;if(typeof _w==='function')SCREENS.world=function(){const r=_w.apply(this,arguments);try{const ph=phase();document.querySelectorAll('#screen .world.w6').forEach(w=>{PH.forEach(x=>w.classList.toggle('t36w-'+x,x===ph));w.querySelectorAll('.arc').forEach(a=>{if(a.__on&&(wph&&wph!==ph||a.__cv&&a.__cv.__ph&&a.__cv.__ph!==ph)){a.__on=0;if(a.__cv)a.__cv.width=a.__cv.height=0}})});wph=ph;stripT()}catch(e){}return r}}
/* ---------- 8. 時段換了：畫過的背景重畫（淡入）；大地圖、四區、我的家、迷宮選單用一層夜空慢慢蓋住再打開 ---------- */
const REG=new Set();const reg=(el,name,o,fn)=>{if(REG.size>60)REG.forEach(q=>{if(!q.el.isConnected)REG.delete(q)});for(const q of REG)if(q.el===el){REG.delete(q);break}REG.add({el,name,o,fn})};
let VL=null,vN=0;const veilEl=()=>{if(!VL||!VL.isConnected){VL=document.createElement('div');VL.className='t36veil';VL.setAttribute('aria-hidden','true');VL.style.display='none';document.body.appendChild(VL)}return VL};
function veil(cb){const d=veilEl(),my=++vN;d.classList.remove('t36vo');d.style.display='block';const off=()=>{if(my!==vN)return;d.classList.add('t36vo');d.classList.remove('t36vi');setTimeout(()=>{if(my===vN){d.style.display='none';d.classList.remove('t36vo')}},900)};if(RM()){try{cb()}catch(e){}d.style.display='none';return}requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('t36vi')));setTimeout(()=>{let r=null;try{r=cb()}catch(e){console.log('t36 veil',e)}let k=0;const go=()=>{if(!k){k=1;setTimeout(off,r&&r.then?120:420)}};if(r&&r.then){r.then(go,go);setTimeout(go,6000)}else go()},420)}
/* 四區的地面：一整張背景圖換掉；上面的景（.m34pd）由 slow() 換 */
function tileT(p){const g=p.querySelector(':scope>.pgrid'),Z=__pk34.ZN[p.dataset.gz],ph=phase(),M=MENU34;if(!g||!Z)return QU;nQ++;return QU=QU.then(async()=>{const tw=g.clientWidth,th=Math.round(tw<560?tw*1.9:tw*.9),d=Math.min(1.5,M.DPR());if(tw<60)return;const c=await bands(M.svg(Z.tl,tw,th),Math.round(tw*d),Math.round(th*d));if(!c||!g.isConnected||phase()!==ph)return;const b=await new Promise(r=>c.toBlob(r));if(!b||!g.isConnected)return;const u=URL.createObjectURL(b);await new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u});CM.push(()=>{const o=g.__m34u;g.__m34u=u;g.style.setProperty('--tl',`url(${u})`);if(o)setTimeout(()=>URL.revokeObjectURL(o),1500)})}).catch(e=>console.log('t36 tile',e)).then(flush)}
let stT=0;function stripT(){try{const ip=document.querySelector('#screen .world.w6 .iapmap');if(!ip)return;const b=ip.style.background;if(!b)return;if(b!==ip.__t36n)ip.__t36d=b;const ph=phase();ip.style.background=ph==='day'?ip.__t36d:ip.__t36d.replace(/rgb\((\d+), ?(\d+), ?(\d+)\)|#[0-9a-fA-F]{6}/g,(q,r,g,l)=>tone(r!=null?toH([r/255,g/255,l/255]):q,ph,'map'));ip.__t36n=ip.style.background}catch(e){}}
async function worldT(){const X=window.WORLD6,w=document.querySelector('#screen .world.w6'),M=MENU34;if(!X||!X.art||!w)return false;const ph=phase(),wb=w.querySelector('.wbody'),t=wb.scrollTop,h=wb.clientHeight,on=()=>w.isConnected&&phase()===ph;const L=[...w.querySelectorAll('.arc')].filter(a=>a.__w&&a.__cv).map(a=>({a,d:Math.max(0,a.__y-t-h,t-a.__y-a.__h)})).sort((p,q)=>p.d-q.d);if(!L.length)return false;const dn=L.filter(q=>q.a.__on===1).map(q=>q.a);
 PH.forEach(x=>w.classList.toggle('t36w-'+x,x===ph));wph=ph;stripT();
 for(const {a} of L.slice(0,4)){await raf1();if(!on())return true;gnd(a)}
 for(const a of dn){await raf1();if(!on())return true;const v=a.__cv,m=a.__w<560?X.PT:X.WD,s=M.svg(X.art(+a.dataset.a,m,a.dataset.dim||'','d'),a.__w,a.__bh);const c=await bands(s,v.width,v.height);if(!on()||a.__cv!==v)return true;if(c&&v.width){const x=v.getContext('2d');x.clearRect(0,0,v.width,v.height);x.drawImage(c,0,0);v.__ph=ph;c.width=c.height=0}}
 (async()=>{for(const {a} of L.slice(4)){await raf1();if(!on())return;gnd(a)}L.forEach(({a})=>{if(a.__on===1&&!dn.includes(a)){a.__on=0;a.__cv.width=a.__cv.height=0}});wb.dispatchEvent(new Event('scroll'))})();return true;
 function gnd(a){const b=a.querySelector('.w6bg'),o=b&&b.querySelector(':scope>svg');if(!o)return;const m=a.__w<560?X.PT:X.WD,h2=M.svg(X.art(+a.dataset.a,m,'','b'),a.__w,a.__bh),q=document.createElement('template');q.innerHTML=h2;const A=[...o.querySelectorAll('*')],B=[...q.content.firstElementChild.querySelectorAll('*')];
  if(A.length!==B.length||A.some((e,i)=>e.tagName!==B[i].tagName)){o.replaceWith(q.content.firstElementChild);return}
  A.forEach((e,i)=>{for(const k of ['fill','stroke','stop-color','opacity']){const v=B[i].getAttribute(k);if(v!=null&&!/^url/.test(v)&&v!==e.getAttribute(k))e.setAttribute(k,v)}})}}
function refresh(){const sc=S.screen||'';REG.forEach(q=>{if(q.el.isConnected)try{q.fn(q.el,q.name,q.o)}catch(e){}else REG.delete(q)});
 if(sc==='park'){const p=document.querySelector('#screen>.park.m34pk');if(p&&window.__pk34)veil(()=>tileT(p))}
 else if(/^(world|chapters)$/.test(sc)&&window.WORLD6&&WORLD6.art&&document.querySelector('#screen .world.w6 .w6bg'))veil(()=>S.screen===sc?worldT():0);
 else if(/^(world|chapters|home29)$/.test(sc)&&!document.querySelector('#screen .h29cab,#screen .overlay'))veil(()=>{if(S.screen===sc){const y=(document.querySelector('#screen .w6>.wbody')||{}).scrollTop;try{H29.last=null}catch(e){}SCREENS[sc]();if(y!=null)requestAnimationFrame(()=>{const b=document.querySelector('#screen .w6>.wbody');if(b)b.scrollTop=y})}});
 else if(sc==='maze33'&&document.querySelector('#screen .mz33.mzmenu')&&!document.querySelector('#screen .overlay'))veil(()=>{if(document.querySelector('#screen .mz33.mzmenu'))SCREENS.maze33()});
 else if(sc==='room'&&!document.querySelector('#screen .overlay'))veil(()=>{if(S.screen==='room')SCREENS.room()})}
addEventListener('tod36',()=>tick(1));
hookSvg();hookMaze(0);
window.TOD36={v:2,phase,paintDOM,tone,svg,scene,moon,stars,Ink,tick,mark,refresh,PH,BGK};
{const s=document.createElement('style');s.id='css36b2';s.textContent=`.t36old{z-index:1}
.t36fx{position:absolute;inset:0;pointer-events:none}.t36fx i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:#FBFFCB;box-shadow:0 0 8px 4px rgba(238,255,140,.55);animation:t36fl 7s ease-in-out infinite,t36bk 2.600s ease-in-out infinite}
@keyframes t36fl{0%,100%{transform:translate(0,0)}25%{transform:translate(16px,-20px)}50%{transform:translate(34px,-6px)}75%{transform:translate(12px,-30px)}}@keyframes t36bk{0%,100%{opacity:1}50%{opacity:.2}}
.t36fx u{position:absolute;left:19%;top:19%;width:110px;height:3px;border-radius:3px;background:linear-gradient(90deg,#FFFFFF,rgba(255,255,255,0));transform:rotate(-24deg);opacity:0;animation:t36sh 13s linear infinite}@keyframes t36sh{0%,91%{opacity:0;transform:rotate(-24deg) translateX(120px)}93%{opacity:1}97%{opacity:0;transform:rotate(-24deg) translateX(-150px)}100%{opacity:0}}
body.t36-night .gt34bg .m34life .a,body.t36-night .gt34bg .m34life .b{opacity:.28}body.t36-night .gt34bg .m34life .c,body.t36-night .gt34bg .m34life .d{display:none}body.t36-dusk .gt34bg .m34life .a,body.t36-dusk .gt34bg .m34life .b{filter:brightness(.82) sepia(1) hue-rotate(-62deg) saturate(1.5)}
body.t36gate #sky>svg circle[mask],body.t36gate #sky>svg circle[filter]{opacity:0}
body.t36-night .gt34{background:#3F5C74}body.t36-dusk .gt34{background:#A9A56E}
.t36fy{animation:t36bk 3s ease-in-out infinite}.t36veil{position:fixed;inset:0;z-index:99990;pointer-events:none;opacity:0;transition:opacity .4s ease;background:radial-gradient(circle at 20% 30%,#FFF6CC 0 1.500px,#0000 2.500px),radial-gradient(circle at 70% 20%,#FFFFFF 0 1.500px,#0000 2.500px),radial-gradient(circle at 48% 62%,#FFE9A8 0 2px,#0000 3px),radial-gradient(circle at 84% 72%,#FFFFFF 0 1.500px,#0000 2.500px),linear-gradient(180deg,#141A4E,#4A3288)}.t36veil.t36vi{opacity:1}.t36veil.t36vo{opacity:0;transition-duration:.8s}
.world.w6.t36w-night>.wbody{background:#3F5A72}.world.w6.t36w-dusk>.wbody{background:#B5B47C}#screen>.park.m34pk[data-m34="games"]>.pgrid.pgrid,#screen>.park.m34pk[data-m34="home"]>.pgrid.pgrid{transition:background-color .6s}body.t36-night #screen>.park.m34pk:is([data-m34="games"],[data-m34="home"])>.pgrid.pgrid{background-color:#4A7A80}
@media (orientation:portrait){.h29vp.h29vp{background-color:#A9DE8E}body.t36-dawn .h29vp.h29vp{background-color:#A6D98C}body.t36-dusk .h29vp.h29vp{background-color:#A9A56E}body.t36-night .h29vp.h29vp{background-color:#2F6068}}body.lite .t36fy{animation:none}body.lite .t36fx{display:none}@media (prefers-reduced-motion:reduce){.t36fx{display:none}}`;document.head.appendChild(s)}
hook(0);last=phase();setTimeout(veilEl,1500);
}catch(e){console.log('n36b2',e);window.__t36err=String(e&&e.stack||e)}}).toString()+')()')})();
