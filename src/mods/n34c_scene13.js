/* ================= 3.3 第十三季「好朋友的心」場景（n34c_scene13.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 第 71～75 章的場景（第一階段：class71 冬天早上的星星班教室、field73 操場闖關接力跑道、fair75 春天院子的愛心義賣會），說明在 dev/c33art.txt。
 * window.BG71[k](W,H) 回傳 SVG 內容（橫放、直放各有構圖）；同時登記進 CHBG、RD40BG（別人已經登記的也換成這一張），小動物是 g.c33k：
 *   闖關時頭被卡片、主角擋到會自己收起來、小遊戲借場景只留背景（n33c_scene.js 的規則，這裡接上去）。沒有台詞、沒有文字。
 * 安全：小動物站在草地、地墊上，不站跑道中間、門口、窗台、樓梯；暖爐有圍欄。
 * 原始碼：qa/v33/c33/src（k0_head.js、qa/v321/c32/src 的 kit.js 和 s0.js、a*.js；python3 build33.py 組成），不要直接改這個檔。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const SCN=window.SCN31||{LIB:{},CFG:{}};
/* ---------- 0. 小工具（座標都用 800×400 的設計稿；X、Y 換成畫面，U 是大小） ---------- */
const n=v=>{const x=Math.round(v*10)/10;return Object.is(x,-0)?'0':String(x)};
let W=800,H=400,U=1,LT=false,A=null;            // 每畫一張先設定（A：加漸層用的 id／defs）
let DZ=null;const X=x=>DZ?x*DZ.s+DZ.x:x*W/800,Y=y=>DZ?y*DZ.s+DZ.y:y*H/400,IX=x=>DZ?(x-DZ.x)/DZ.s:x/W*800;   // DZ：整張 800×400 設計稿放大、貼著下緣（跟原本的 wrap 一樣）（第 1～11 章）
const OP=a=>` opacity="${a}"`,WH='#FFFFFF';
const E=(x,y,rx,ry,f,ex='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${ex}/>`;
const C=(x,y,r,f,ex='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${ex}/>`;
const R=(x,y,w,h,f,rx=0,ex='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx?` rx="${n(rx)}"`:''} fill="${f}"${ex}/>`;
const P=(d,f,ex='')=>`<path d="${d}" fill="${f}"${ex}/>`;
const L=(d,c,w,ex='')=>`<path d="${d}" stroke="${c}" stroke-width="${n(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"${ex}/>`;
const T=(x,y,k,s,rot)=>`<g transform="translate(${n(x)} ${n(y)})${rot?` rotate(${rot})`:''}${k!==1?` scale(${(+k).toFixed(3)})`:''}">${s}</g>`;
const at=(x,y,k,s,o)=>{o=o||{};const q=k*U;return `<g transform="translate(${n(X(x))} ${n(Y(y))})${o.r?` rotate(${o.r})`:''} scale(${(o.f?-q:q).toFixed(3)} ${q.toFixed(3)})"${o.a?` opacity="${o.a}"`:''}>${s}</g>`};
const SH=(rx,ry=3)=>E(0,0,rx,ry,'#2A1A4A',OP(.16));
const HI=(x,y,rx,ry,a=.5)=>E(x,y,rx,ry,WH,OP(a));
const rng=s=>{let q=s>>>0||1;return()=>{q^=q<<13;q>>>=0;q^=q>>17;q^=q<<5;q>>>=0;return (q%10000)/10000}};
const mix=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const q=p(a),w=p(b);return '#'+q.map((v,i)=>Math.round(v+(w[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lt=(c,t=.35)=>mix(c,'#FFFFFF',t),dk=(c,t=.18)=>mix(c,'#3A2A5A',t);
const RB=['#FF8A8A','#FFB36A','#FFD95A','#8ED27A','#7EC6F0','#B8A4F4'];
const starD=(x,y,r,q=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,z=i%2?r*q:r;d+=(i?'L':'M')+n(x+z*Math.cos(a))+' '+n(y+z*Math.sin(a))}return d+'Z'};
const heartD=(x,y,r)=>`M${n(x)} ${n(y+r)}C${n(x-r*1.6)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.35)}C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.6)} ${n(y-r*.1)} ${n(x)} ${n(y+r)}Z`;
const flw=(x,y,r,c,m='#FFC94D')=>[0,72,144,216,288].map(a=>E(x+Math.cos(a*Math.PI/180)*r*.72,y+Math.sin(a*Math.PI/180)*r*.72,r*.56,r*.56,c)).join('')+C(x,y,r*.42,m);
const grad=(nm,st,o={})=>{const id=A.id('c33'+nm);if(!A.has[id]){A.has[id]=1;const s=st.map(([p,c,a])=>`<stop offset="${p}" stop-color="${c}"${a==null?'':` stop-opacity="${a}"`}/>`).join('');A.defs(o.rad?`<radialGradient id="${id}">${s}</radialGradient>`:`<linearGradient id="${id}" x1="${o.x1||0}" y1="${o.y1||0}" x2="${o.x2||0}" y2="${o.y2==null?1:o.y2}">${s}</linearGradient>`)}return `url(#${id})`};
const glow=(x,y,r,c='#FFF2B8',a=.55)=>`<circle cx="${n(X(x))}" cy="${n(Y(y))}" r="${n(r*U)}" fill="${grad('gw'+c.slice(1)+Math.round(a*100),[[0,c,a],[.45,c,a*.4],[1,c,0]],{rad:1})}"/>`;
/* ---------- 1. 掛起來的東西：三角旗、星星、愛心、音符、葉子、燈泡、燈籠、雲 ---------- */
const HANG={
 flag:c=>P('M-8 -1H8L0 15Z',c)+P('M-8 -1H-2L0 15Z',WH,OP(.28)),
 star:c=>L('M0 0V4','#C8B8D8',1)+P(starD(0,11,8),c)+HI(-2,8,1.8,1.2,.7),
 heart:c=>L('M0 0V4','#C8B8D8',1)+P(heartD(0,10,6.6),c)+HI(-3,7,1.6,1.2,.7),
 note:c=>R(-7,0,14,17,lt(c,.55),3)+C(-2,12,2.4,c)+L('M.4 12V4.5L4 6','#7A6AA8',1.3),
 leaf:c=>P('M0 0Q9 6 0 17Q-9 6 0 0Z',c)+L('M0 2V14',WH,.9,OP(.5)),
 bulb:c=>R(-1.8,-1,3.6,4,'#8A7AA0',1)+C(0,7,8.4,c,OP(.25))+E(0,7,3.8,4.8,c)+HI(-1.2,5,1,1.6,.8),
 lant:c=>L('M0 0V3','#B89AC8',1)+E(0,11,8,8.6,c)+L('M-3 4Q-6 11 -3 18M3 4Q6 11 3 18',WH,.8,OP(.5))+R(-3.4,2,6.8,2.2,'#FFE08A',1)+R(-3.4,18,6.8,2.2,'#FFE08A',1),
 cloud:c=>L('M0 0V5','#C8D4E8',1)+P('M-10 14Q-12 8 -6 8Q-4 3 1 6Q7 4 8 9Q12 10 9 14Z',c),
 fish:c=>L('M0 0V5','#C8D4E8',1)+E(-1,11,7.4,4.8,c)+P('M5 11L11 6.6V15.4Z',c)+C(-4.4,10,1,'#3A2A4A')+HI(-2,8.6,2.4,1,.6),
 drop:c=>L('M0 0V4','#C8D4E8',1)+P('M0 4Q8 13 0 18Q-8 13 0 4Z',c)+HI(-2,12,1,2,.7),
 book:c=>L('M0 0V4','#C8B8D8',1)+R(-7,4,14,12,c,1.6)+R(-5.4,5.6,10.8,8.8,lt(c,.7),1)+L('M0 5V15',dk(c),1),
 paw:c=>C(0,9,4.4,c)+C(-5.4,4.4,2,c)+C(-1.8,2,2,c)+C(1.8,2,2,c)+C(5.4,4.4,2,c)};
const garl=(x1,y1,x2,y2,sag,kind='flag',cols=RB,step=26,k=1)=>{const a=X(x1),b=X(x2),c=Y(y1),d=Y(y2),s=sag*U*1.0;const m=Math.max(3,Math.round(Math.abs(b-a)/(step*U)));const q=t=>[a+(b-a)*t,(1-t)*(1-t)*c+2*t*(1-t)*((c+d)/2+s*2)+t*t*d];
 let g=L(`M${n(a)} ${n(c)}Q${n((a+b)/2)} ${n((c+d)/2+s*2)} ${n(b)} ${n(d)}`,kind==='bulb'?'#7A6A9A':'#C8A878',1.5*U);const ks=Array.isArray(kind)?kind:[kind];
 for(let i=0;i<m;i++){const t=(i+.5)/m,[px,py]=q(t);const sl=((b-a)?((2*(1-t)*((c+d)/2+s*2-c)+2*t*(d-(c+d)/2-s*2))/(b-a)):0)*40;g+=T(px,py,k*U,HANG[ks[i%ks.length]](cols[i%cols.length]),kind==='flag'?n(sl):0)}return g};
const mob=(L0)=>L0.map(([x,len,kind,c,k=1])=>L(`M${n(X(x))} ${n(Y(0))}V${n(Y(0)+len*U)}`,'#C8BCDC',1.1*U)+T(X(x),Y(0)+len*U,k*U*1.25,HANG[kind](c))).join('');   // 從天花板垂下來
const pend=(x,len,c,k=1,g=1)=>L(`M${n(X(x))} 0V${n(len*U)}`,'#A89AB8',1.6*U)+(g?`<circle cx="${n(X(x))}" cy="${n((len+16*k)*U)}" r="${n(46*k*U)}" fill="${grad('pd',[[0,'#FFF4C0',.7],[1,'#FFF4C0',0]],{rad:1})}"/>`:'')+T(X(x),len*U,k*U,C(0,13,5,'#FFF8D8')+P('M-17 12Q-15 -5 0 -5Q15 -5 17 12Q0 17 -17 12Z',c)+P('M-13 8Q-11 -2 -3 -3',"none",` stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".55"`)+R(-3,-8,6,4,dk(c),1.4));
/* ---------- 2. 牆面：圖案、腰板、海報、時鐘、層架、公布欄 ---------- */
const dots=(y0,y1,kind,cols,o={})=>{const sx=(o.sx||44)*U,sy=(o.sy||30)*U,r=(o.r||2.6)*U;const by=cols.map(()=>'');let row=0;for(let y=Y(y0)+sy*.5;y<Y(y1)-r;y+=sy,row++){let i=0;for(let x=-W*.13+(row%2?sx/2:0);x<W*1.13;x+=sx,i++){const j=(i+row*2)%cols.length;by[j]+=kind==='star'?starD(x,y,r*1.5):kind==='heart'?heartD(x,y,r*1.25):kind==='plus'?`M${n(x-r*1.3)} ${n(y-r*.4)}h${n(r*.9)}v${n(-r*.9)}h${n(r*.8)}v${n(r*.9)}h${n(r*.9)}v${n(r*.8)}h${n(-r*.9)}v${n(r*.9)}h${n(-r*.8)}v${n(-r*.9)}h${n(-r*.9)}Z`:kind==='tri'?`M${n(x-r*1.2)} ${n(y+r)}L${n(x)} ${n(y-r*1.2)}L${n(x+r*1.2)} ${n(y+r)}Z`:kind==='drop'?`M${n(x)} ${n(y-r*1.6)}Q${n(x+r*1.7)} ${n(y+r*.6)} ${n(x)} ${n(y+r)}Q${n(x-r*1.7)} ${n(y+r*.6)} ${n(x)} ${n(y-r*1.6)}Z`:`M${n(x-r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2*r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2*r)} 0Z`}}
 return cols.map((c,j)=>P(by[j],c,OP(o.a||.6))).join('')};
const strp=(y0,y1,c,o={})=>{const w=(o.w||18)*U,g=(o.g||36)*U;let d='';for(let x=-W*.13;x<W*1.13;x+=g)d+=`M${n(x)} ${n(Y(y0))}h${n(w)}V${n(Y(y1))}h${n(-w)}Z`;return P(d,c,OP(o.a||.35))};
const wains=(y0,y1,c,o={})=>{const a=Y(y0),b=Y(y1),h=b-a,w=(o.w||58)*U,ds=o.dots||RB;let g=R(-W,a,W*3,h,c)+R(-W,a-4*U,W*3,5*U,o.rail||'#FFF6E4')+R(-W,b-4*U,W*3,4*U,dk(c,.12),0,OP(.5));let p='',i=0;for(let x=-W*.13+6*U;x<W*1.13;x+=w,i++){p+=R(x,a+7*U,w-10*U,h-16*U,lt(c,.3),6*U,OP(.75))+(o.nodot?'':C(x+(w-10*U)/2,a+7*U+(h-16*U)/2,3.4*U,ds[i%ds.length],OP(.9)))}return g+p};
// 牆上的小圖（40×30）
const ART={
 sun:()=>R(0,0,40,30,'#DDF2FF')+C(20,16,7,'#FFD24D')+[0,45,90,135,180,225,270,315].map(a=>L(`M${n(20+Math.cos(a*.01745)*9.5)} ${n(16+Math.sin(a*.01745)*9.5)}L${n(20+Math.cos(a*.01745)*12.4)} ${n(16+Math.sin(a*.01745)*12.4)}`,'#FFB84A',1.8)).join(''),
 rain:()=>R(0,0,40,30,'#EAF6FF')+['#FF8A8A','#FFD95A','#8ED27A','#7EC6F0'].map((c,i)=>L(`M${7+i*3} 25A${13-i*3} ${13-i*3} 0 0 1 ${33-i*3} 25`,c,2.8)).join('')+E(7,26,5,2.6,WH)+E(33,26,5,2.6,WH),
 flo:()=>R(0,0,40,30,'#FFF3D8')+L('M12 28V17M22 28V13M31 28V18','#6CC07A',1.6)+flw(12,14,5,'#FF9AB8')+flw(22,9.6,5.4,'#B8A4F4')+flw(31,15,4.8,'#FFB36A'),
 house:()=>R(0,0,40,30,'#DDF4E4')+R(12,14,16,12,'#FFE0B0',1)+P('M9 15L20 6L31 15Z','#FF8A7A')+R(18,19,5,7,'#B8784A',1)+C(33,7,3,'#FFD24D')+R(0,26,40,4,'#8ED27A'),
 star:()=>R(0,0,40,30,'#3E4A94')+P(starD(20,14,8),'#FFD95A')+C(8,8,1.4,WH)+C(33,10,1.2,WH)+C(9,23,1.2,WH)+C(31,23,1.6,'#FFB8D8'),
 fish:()=>R(0,0,40,30,'#BDE8FA')+E(18,15,9,5.6,'#FF9A6A')+P('M25 15L33 9V21Z','#FF9A6A')+C(13,13.6,1.4,'#3A2A4A')+C(8,6,1.6,WH,OP(.9))+L('M2 26q5 -3 10 0t10 0t10 0t8 0','#7EC6F0',1.6),
 tooth:()=>R(0,0,40,30,'#D8F4EC')+P('M12 8Q16 5 20 8Q24 5 28 8Q31 13 27 18Q26 25 23 25Q22 19 20 19Q18 19 17 25Q14 25 13 18Q9 13 12 8Z',WH)+C(17,13,1.1,'#3A2A4A')+C(23,13,1.1,'#3A2A4A')+L('M18 16q2 1.8 4 0','#FF8A9A',1.1)+P(starD(33,8,3),'#FFD24D'),
 train:()=>R(0,0,40,30,'#E4F2FF')+R(5,9,30,13,'#7EC6F0',5)+R(9,12,6,5,WH,1.4)+R(17,12,6,5,WH,1.4)+R(25,12,6,5,WH,1.4)+R(5,18,30,2,'#FFD95A')+C(12,23,2.4,'#5A6A8A')+C(28,23,2.4,'#5A6A8A')+L('M2 26H38','#A8B4C8',1.4),
 book:()=>R(0,0,40,30,'#FFE8EE')+P('M6 9Q13 6 20 10V24Q13 20 6 23Z','#7EC6F0')+P('M34 9Q27 6 20 10V24Q27 20 34 23Z','#FF9AB8')+L('M9 12q5 -1.6 8 .6M9 16q5 -1.6 8 .6M31 12q-5 -1.6 -8 .6M31 16q-5 -1.6 -8 .6',WH,1.3)+P(starD(20,5,2.6),'#FFD24D'),
 heart:()=>R(0,0,40,30,'#FFF0E0')+P(heartD(20,15,8),'#FF8AA0')+HI(16,11,2,1.4,.7)+P(heartD(9,22,2.6),'#FFB36A')+P(heartD(32,8,2.6),'#B8A4F4'),
 apple:()=>R(0,0,40,30,'#E8F6DC')+P('M20 11Q12 7 10 15Q10 25 17 25Q20 24 23 25Q30 25 30 15Q28 7 20 11Z','#FF7A7A')+L('M20 11Q20 7 22 5','#8A5A3A',1.6)+E(25,7,3.4,1.8,'#7BC46A',' transform="rotate(-20 25 7)"')+HI(14.6,14,1.4,2.6,.6),
 boat:()=>R(0,0,40,30,'#DDF2FF')+P('M20 5V18H9Z',WH)+P('M21.6 8V18H30Z','#FFD95A')+P('M8 20H32L28 25H12Z','#FF8A7A')+L('M2 27q4 -2.4 8 0t8 0t8 0t8 0t6 0','#7EC6F0',1.8),
 tree:()=>R(0,0,40,30,'#E4F4FF')+R(18.4,17,3.6,9,'#A8743E',1)+C(15,14,6,'#7BC46A')+C(25,14,6,'#6CB85E')+C(20,9,6.6,'#8ED27A')+R(0,26,40,4,'#A8DC8A')+C(33,6,2.6,'#FFD24D'),
 bike:()=>R(0,0,40,30,'#E8F6DC')+C(11,20,6,'none',' stroke="#5A6A8A" stroke-width="2"')+C(29,20,6,'none',' stroke="#5A6A8A" stroke-width="2"')+L('M11 20L17 11H26L29 20M17 11L20 20H11M20 20L26 11M26 11V8H29M15 11H19','#FF8A8A',1.9),
 pal:()=>R(0,0,40,30,'#F4ECFF')+P('M20 5C30 5 34 12 32 18C30 22 26 19 24 21C22 24 26 26 20 26C10 26 7 20 7 15C7 9 13 5 20 5Z','#E8B884')+C(14,12,2,'#FF8A8A')+C(20,9.6,2,'#FFD95A')+C(26,12,2,'#8ED27A')+C(12.6,18,2,'#7EC6F0')+C(18,21,1.8,'#B8A4F4'),
 note:()=>R(0,0,40,30,'#FFF0F6')+L('M14 22V9L27 6V19','#8A7AD0',2.2)+C(11.4,22,3.2,'#8A7AD0')+C(24.4,19,3.2,'#8A7AD0')+P(starD(33,24,2.6),'#FFD24D'),
 drop:()=>R(0,0,40,30,'#E0F6FF')+P('M20 4Q30 17 20 25Q10 17 20 4Z','#7EC6F0')+HI(16.4,17,1.6,3,.7)+C(33,8,2,'#BDE8FA')+C(8,22,2.4,'#BDE8FA'),
 leaf:()=>R(0,0,40,30,'#FFF4DC')+P('M20 3L23 10L30 8L27 15L33 18L25 20L24 25L20 21L16 25L15 20L7 18L13 15L10 8L17 10Z','#FF9A4A')+L('M20 8V28','#C8683A',1.4),
 cup:()=>R(0,0,40,30,'#FFF0E0')+R(12,12,14,13,'#7EC6F0',3)+L('M26 15q5 0 5 3.6t-5 3.6','#7EC6F0',2)+L('M16 9q-2 -2.6 0 -5M22 9q-2 -2.6 0 -5','#C8B8D8',1.4)+P(heartD(19,18,2.8),WH),
 ball:()=>R(0,0,40,30,'#DDF4E4')+C(20,15,10,'#FFD95A')+P('M20 5A10 10 0 0 1 30 15H20Z','#FF8A8A')+P('M20 25A10 10 0 0 1 10 15H20Z','#7EC6F0')+C(20,15,2.4,WH),
 hyd:()=>R(0,0,40,30,'#E8F2FF')+R(14,10,12,15,'#FF7A6A',2.4)+P('M13 11Q20 1 27 11Z','#FF8A7A')+R(11,14,18,4,'#E8604E',2)+C(20,20,2.4,'#FFE08A')+R(12,24,16,3,'#D8503E',1),
 shield:()=>R(0,0,40,30,'#EAF0FF')+P('M20 3L31 7V15Q31 23 20 27Q9 23 9 15V7Z','#5A86D8')+P('M20 6L28 9V15Q28 21 20 24Z','#7EA4E8')+P(starD(20,15,5.4),'#FFD95A'),
 belt:()=>R(0,0,40,30,'#FFF3D8')+C(20,15,10,'none',' stroke="#FF8A6A" stroke-width="5"')+C(20,15,10,'none',' stroke="#FFFFFF" stroke-width="5" stroke-dasharray="7.8 7.9"')};
const pst=(x,y,w,art,fc='#FFD95A',r=0,o={})=>{const h=w*.78,k=(w-6)/40;return at(x,y,o.k||1,R(-w/2+1.6,-h/2+2.4,w,h,'#2A1A4A',3,OP(.12))+R(-w/2,-h/2,w,h,fc,3)+R(-w/2+1.2,-h/2+1.2,w-2.4,2,WH,1,OP(.5))+`<g transform="translate(${n(-w/2+3)} ${n(-h/2+(h-30*k)/2)}) scale(${k.toFixed(3)})">${(ART[art]||ART.star)()}</g>`+(o.pin===0?'':C(0,-h/2+1,2,'#FF6F91')),{r})};
const clock=(x,y,r,c='#B8A4F4',o={})=>at(x,y,1,C(1,2,r+2,'#2A1A4A',OP(.12))+C(0,0,r+2.4,c)+C(0,0,r-.6,WH)+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>C(Math.sin(a*.01745)*(r-3.4),-Math.cos(a*.01745)*(r-3.4),a%90?.7:1.3,'#7A6A9A')).join('')+L(`M0 0L${n(-r*.36)} ${n(-r*.34)}`,'#5A4A7A',2)+L(`M0 0L${n(r*.18)} ${n(-r*.6)}`,'#5A4A7A',1.5)+C(0,0,1.6,'#FF6F91'));
const ITEM={
 books:()=>[['#FF8A8A',15],['#7EC6F0',18],['#FFD95A',14],['#8ED27A',17],['#B8A4F4',15]].map(([c,h],i)=>R(-12+i*5,-h,4.4,h,c,.8)+R(-11.2+i*5,-h+2.4,2.8,1.2,WH,.4,OP(.7))).join(''),
 bookl:()=>[['#FFB36A',16],['#7EC6F0',13],['#FF9AB8',17]].map(([c,h],i)=>R(-9+i*5,-h,4.4,h,c,.8)).join('')+`<g transform="rotate(20 8 0)">${R(6,-15,4.4,15,'#8ED27A',.8)}</g>`,
 plant:()=>P('M-6 -8H6L4.6 0H-4.6Z','#F2A07A')+R(-7,-10,14,3,'#F8B898',1.4)+E(-4,-15,3,6.4,'#5FB46A',' transform="rotate(-24 -4 -15)"')+E(4,-15,3,6.4,'#7BC46A',' transform="rotate(24 4 -15)"')+E(0,-18,3,7,'#6CBE66'),
 jar:()=>R(-6,-14,12,14,'#D8F0FA',3)+R(-5,-9,10,8,'#FFB8CC',2)+R(-6.4,-16.4,12.8,3.6,'#FF8AA0',1.4)+HI(-3.4,-9,1,3.4,.8),
 globe:()=>R(-5,-2,10,2,'#A8743E',1)+L('M0 -2V-5','#A8743E',1.8)+C(0,-12,7.4,'#7EC6F0')+P('M-5 -15Q-2 -18 1 -15Q0 -11 -4 -11ZM1 -9Q5 -11 6 -8Q4 -5 1 -6Z','#8ED27A')+HI(-3,-15,1.6,1.2,.6),
 trophy:()=>R(-5,-3,10,3,'#B88A4A',1)+R(-1.4,-7,2.8,5,'#FFC94D')+P('M-6 -17H6Q6 -7 0 -6.4Q-6 -7 -6 -17Z','#FFD95A')+L('M-6 -15q-4 1 -2 5t3 2M6 -15q4 1 2 5t-3 2','#FFC94D',1.4)+HI(-2.6,-13,1,2.6,.7),
 box:()=>R(-8,-11,16,11,'#FFB8A0',2)+R(-8,-11,16,3.4,'#FF9A80',1.6)+P(starD(0,-4.4,2.8),WH),
 duck:()=>E(0,-4.4,7.4,4.6,'#FFD95A')+C(5,-10,4,'#FFD95A')+P('M8.4 -10l4 1l-4 1.6z','#FF9A4A')+C(5.8,-11,.8,'#3A2A4A')+E(-2,-5,3,2,'#FFE88A'),
 blk:()=>R(-9,-8,8,8,'#FF8A8A',1.4)+R(0,-8,8,8,'#7EC6F0',1.4)+R(-5,-16,8,8,'#FFD95A',1.4)+P(starD(-1,-12,2.4),WH),
 cup:()=>R(-4,-9,8,9,'#FF9AB8',2)+L('M4 -7q3.6 0 3.6 2.6t-3.6 2.4','#FF9AB8',1.4)+HI(-2,-5,.8,2.4,.7),
 cube:()=>R(-6,-12,12,12,'#8ED2C8',2)+R(-3,-9,6,6,WH,1,OP(.6)),
 hat:()=>P('M-9 0Q-9 -10 0 -10Q9 -10 9 0Z','#FFB36A')+R(-11,-2,22,2.6,'#FF9A4A',1.3)};
const shelf=(x,y,w,items,c='#E0A870',k=1)=>at(x,y,k,R(-w/2,1.4,w,3,'#2A1A4A',1,OP(.1))+items.map((it,i)=>T(-w/2+w*(i+.5)/items.length,0,1,ITEM[it]?ITEM[it]():'')).join('')+R(-w/2-3,0,w+6,4.4,c,1.6)+R(-w/2-3,0,w+6,1.4,WH,.7,OP(.4))+P(`M${-w/2+8} 4.4h4v5q-4 0 -4 -5zM${w/2-12} 4.4h4q0 5 -4 5z`,dk(c)));
const board=(x,y,w,h,fc='#D89A5A',bg='#FFF0D8',k=1)=>{const r=rng(Math.round(x*7+y));let g=R(-w/2+1.6,-h/2+2.6,w,h,'#2A1A4A',4,OP(.12))+R(-w/2,-h/2,w,h,fc,4)+R(-w/2+4,-h/2+4,w-8,h-8,bg,2);const cs=['#FFB8CC','#FFE08A','#BFE6FA','#C8ECB0','#D8C8FA','#FFCFA8'];const ks=['heart','star','flw','sun','leaf','drop'];const nx=Math.max(2,Math.floor((w-10)/19)),ny=Math.max(1,Math.floor((h-10)/19));let i=0;for(let a=0;a<nx;a++)for(let b=0;b<ny;b++,i++){const px=-w/2+5+(w-10)*(a+.5)/nx,py=-h/2+5+(h-10)*(b+.5)/ny,c=cs[(i*5+a)%6];const kd=ks[(i*7+b)%6];const col=dk(RB[(i*3+1)%6],.04);g+=T(px,py,1,R(-7.4,-7.4,14.8,14.8,c,1.4)+(kd==='heart'?P(heartD(0,0,3.8),col):kd==='star'?P(starD(0,0,4.8),col):kd==='flw'?flw(0,0,4,col):kd==='sun'?C(0,0,3.6,'#FFB84A'):kd==='leaf'?P('M0 -5Q6 0 0 6Q-6 0 0 -5Z','#7BC46A'):P('M0 -5Q5 2 0 5Q-5 2 0 -5Z','#5AB0E8'))+C(0,-6.4,1.1,'#FF6F91'),n((r()-.5)*14))}return at(x,y,k,g)};
/* ---------- 3. 地面：彩色磁磚、地毯、光斑 ---------- */
const tiles=(y0,o={})=>{const a=Y(y0),b=H+4,vx=W/2,vy=a-(b-a)*(o.v||.75);const rows=[0,.09,.2,.34,.52,.74,1.02].map(t=>a+(b-a)*t);const w0=(o.w||64)*U;const r=rng(o.seed||5);const cs=o.cols||['#FFD0B0','#FFE9A8','#BFE6FA','#D8CCFA','#FFC8D8','#C8ECC0'];let g=o.base?R(-W,a,W*3,b-a,o.base):'';const by=cs.map(()=>'');const px=(x,y)=>vx+(x-vx)*(y-vy)/(a-vy);const m=Math.ceil(W*.75/w0)+1;let ln='';
 for(let j=0;j<rows.length-1;j++)for(let i=-m;i<m;i++){if(r()>(o.p||.42))continue;const x0=vx+i*w0,x1=x0+w0;by[Math.floor(r()*cs.length)]+=`M${n(px(x0,rows[j]))} ${n(rows[j])}L${n(px(x1,rows[j]))} ${n(rows[j])}L${n(px(x1,rows[j+1]))} ${n(rows[j+1])}L${n(px(x0,rows[j+1]))} ${n(rows[j+1])}Z`}
 for(let i=-m;i<=m;i++){const x0=vx+i*w0;ln+=`M${n(x0)} ${n(a)}L${n(px(x0,b))} ${n(b)}`}rows.slice(1,-1).forEach(y=>{ln+=`M${-W} ${n(y)}H${W*2}`});
 return g+cs.map((c,j)=>P(by[j],c,OP(o.a||.55))).join('')+L(ln,o.line||WH,1.4*U,OP(o.la||.55))};
const rug=(x,y,rx,ry,kind='rain',c='#FFC8DC')=>{const q=(f,col)=>E(0,0,rx*f,ry*f,col);let g=E(0,2.4,rx+2,ry+2,'#2A1A4A',OP(.1));if(kind==='rain')g+=[['#FF8A8A',1],['#FFB36A',.85],['#FFD95A',.7],['#8ED27A',.55],['#7EC6F0',.4],['#B8A4F4',.24]].map(([a,f])=>q(f,a)).join('');else g+=q(1,c)+q(.82,lt(c,.4))+E(0,0,rx*.92,ry*.9,'none',` stroke="#FFFFFF" stroke-width="2" stroke-dasharray="8 7" opacity=".9"`)+(kind==='star'?P(starD(0,0,ry*.4),'#FFD95A',OP(.9)):'');return at(x,y,1,g+E(-rx*.3,-ry*.4,rx*.4,ry*.24,WH,OP(.18)))};
const patch=(x,y,w,h,sk,a=.4)=>`<g opacity="${a}">`+[[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>{const x0=X(x)+(i*(w/2+3)+j*sk/2)*U,y0=Y(y)+j*(h/2+3)*U;return P(`M${n(x0)} ${n(y0)}h${n(w/2*U)}l${n(sk/2*U)} ${n(h/2*U)}h${n(-w/2*U)}Z`,'#FFF9DC')}).join('')+'</g>';
/* ---------- 4. 戶外：雲、山、城市剪影、樹、樹籬、籬笆、草、花 ---------- */
const cloud=(x,y,k,a=.96)=>at(x,y,k,P('M-62 8Q-70 -10 -46 -14Q-40 -36 -14 -30Q2 -50 28 -34Q56 -38 56 -14Q76 -8 66 8Z',WH,OP(a))+P('M-60 6Q-30 -2 0 3T64 5L66 8H-62Z','#D4E4F6',OP(.8*a))+L('M-34 -18Q-24 -30 -10 -24M14 -30Q28 -34 38 -24',WH,3,OP(.8)));
const ridge=(y,amp,seed,c,o={})=>{const r=rng(seed),b=Y(y);let d=`M${-W*.3} ${n(b)}`;const st=(o.w||120)*U;for(let x=-W*.3;x<W*1.3;x+=st){const h=amp*U*(.45+r()*.75);d+=o.soft?`Q${n(x+st*.5)} ${n(b-h*1.6)} ${n(x+st)} ${n(b-amp*U*r()*.25)}`:`L${n(x+st*(.35+r()*.3))} ${n(b-h)}L${n(x+st)} ${n(b-amp*U*r()*.3)}`}return P(d+`V${n(b+60*U)}H${-W*.3}Z`,c,OP(o.a||.8))};
const city=(y,hh,seed,c='#A8B8DC',o={})=>{const r=rng(seed),b=Y(y);let g='',w2='',x=-W*.25;while(x<W*1.25){const w=(18+r()*26)*U,h=hh*U*(.35+r()*.75),k=r();g+=`M${n(x)} ${n(b)}V${n(b-h)}${k>.75?`L${n(x+w/2)} ${n(b-h-9*U)}L${n(x+w)} ${n(b-h)}`:`H${n(x+w)}`}V${n(b)}Z`;if(k<.2)g+=`M${n(x+w*.4)} ${n(b-h)}v${n(-8*U)}h${n(3*U)}v${n(8*U)}Z`;if(!LT)for(let j=0;j<4;j++)for(let i=0;i<2;i++)if(r()>.3&&h>(16+j*11)*U)w2+=`M${n(x+w*(.2+i*.38))} ${n(b-h+(6+j*10)*U)}h${n(w*.2)}v${n(4*U)}h${n(-w*.2)}Z`;x+=w+(2+r()*9)*U}return P(g,c,OP(o.a||.6))+(w2?P(w2,o.wc||WH,OP(o.wa||.5)):'')};
const TC={g:['#6CB85E','#8ED27A','#A8E08A'],o:['#F0903A','#FFAE5A','#FFC87A'],r:['#E87A5A','#FF9A7A','#FFB898'],y:['#E8B43A','#FFD05A','#FFE28A'],p:['#F08AB0','#FFACCA','#FFC8DC'],d:['#4E9A52','#6CB86A','#8ACE84'],n:['#24406A','#31527E','#42689A']};
const tree=(x,y,k,c='g',o={})=>{const [a,b,d]=TC[c];return at(x,y,k,(o.sh===0?'':SH(24,3.6))+P('M-4 0Q-3 -16 -5 -30H5Q3 -16 4 0Z',o.tr||'#A8744A')+L('M0 -22L-9 -32M0 -26L8 -34',o.tr||'#A8744A',2.6)+C(-17,-38,15,a)+C(17,-39,15.4,a)+C(0,-34,14,a)+C(-9,-52,16,b)+C(11,-53,15,b)+C(0,-42,16,b)+C(-6,-59,10,d,OP(.85))+[[-18,-40],[14,-46],[2,-60],[-6,-44],[20,-36]].map(([p,q],i)=>C(p,q,2.4,i%2?d:WH,OP(.6))).join(''),{a:o.a,f:o.f})};
const pine=(x,y,k,c='#3E8A5A',o={})=>at(x,y,k,(o.sh===0?'':SH(16,2.8))+R(-2.6,-9,5.2,9,'#8A5A3A',1)+P('M0 -62L13 -38H7L17 -22H9L20 -7H-20L-9 -22H-17L-7 -38H-13Z',c)+P('M0 -62L13 -38H7L17 -22H9L20 -7H0Z','#1E5A40',OP(.18))+(o.snow?P('M0 -62L8 -47Q0 -42 -8 -47ZM-11 -30Q0 -22 11 -30L15 -24Q0 -17 -15 -24Z',WH,OP(.9)):''),{a:o.a});
const trow=(y,seed,k,cs='ogyogr',o={})=>{const r=rng(seed);let g='';const st=(o.st||46)*k*U/1;for(let x=-W*.2,i=0;x<W*1.2;x+=st*(.8+r()*.5),i++)g+=tree(IX(x),y+(r()-.5)*4,k*(.8+r()*.4),cs[Math.floor(r()*cs.length)],{sh:0});return `<g opacity="${o.a||1}">${g}</g>`};
const hedge=(y,seed,k,c='#7FCB72',o={})=>{const r=rng(seed);let d='',d2='';for(let x=-W*.2;x<W*1.2;x+=20*k*U){const q=(12+r()*8)*k*U;d+=`M${n(x-q)} ${n(Y(y))}a${n(q)} ${n(q)} 0 0 1 ${n(2*q)} 0Z`;d2+=`M${n(x-q*.6)} ${n(Y(y)-q*.62)}a${n(q*.5)} ${n(q*.5)} 0 0 1 ${n(q*.8)} ${n(-q*.1)}`}let f='';if(o.f)for(let i=0;i<o.f;i++){const x=-W*.1+r()*W*1.2;f+=flw(x,Y(y)-(3+r()*10)*k*U,3.4*k*U,['#FF9AB8','#FFFFFF','#FFD95A','#C8B4F8'][i%4])}return P(d,c)+L(d2,lt(c,.45),2.4*k*U,OP(.6))+f};
const fence=(y,k,c='#FFFFFF',o={})=>{let d='';const s=k*U,b=Y(y);for(let x=-W*.2;x<W*1.2;x+=15*s){if((o.gap||[]).some(([p,q])=>x>X(p)&&x<X(q)))continue;d+=`M${n(x)} ${n(b)}v${n(-22*s)}l${n(4*s)} ${n(-5*s)}l${n(4*s)} ${n(5*s)}v${n(22*s)}Z`}let rl='';const seg=[[IX(-W*.2),IX(W*1.2)]];(o.gap||[]).forEach(([p,q])=>{const l=seg.pop();seg.push([l[0],p],[q,l[1]])});seg.forEach(([p,q])=>{rl+=R(X(p),b-18*s,X(q)-X(p),3.4*s,c)+R(X(p),b-9*s,X(q)-X(p),3.4*s,c)});return `<g opacity="${o.a||1}">${rl}${P(d,c)}${P(d.replace(/M/g,'M'),'#8AA0C8',OP(.1))}</g>`};
const tuft=(x,y,k,c='#4FA858',c2='#A8E08A')=>at(x,y,k,L('M-3 0Q-5 -7 -8 -9M0 0Q0 -8 -1 -13M3 0Q4 -7 8 -10',c,2)+L('M-1 0Q-2 -5 -4 -8M2 0Q3 -6 4 -9',c2,1.6));
const grass=(y0,y1,m,seed,o={})=>{const r=rng(seed);let a='',b='',f='';for(let i=0;i<(LT?m/3:m);i++){const x=-60+r()*920,t=Math.pow(r(),.8),y=y0+(y1-y0)*t;if((o.no||[]).some(([p,q,s,u])=>x>p&&x<q&&y>s&&y<u))continue;const k=(.55+t*.8)*U*(o.k||1),px=X(x),py=Y(y);const d=`M${n(px-3*k)} ${n(py)}q${n(-2*k)} ${n(-6*k)} ${n(-5*k)} ${n(-8*k)}M${n(px)} ${n(py)}q0 ${n(-7*k)} ${n(-k)} ${n(-12*k)}M${n(px+3*k)} ${n(py)}q${n(k)} ${n(-6*k)} ${n(5*k)} ${n(-9*k)}`;if(r()<.5)a+=d;else b+=d;if(o.fl&&r()<o.fl)f+=L(`M${n(px+8*k)} ${n(py)}v${n(-8*k)}`,'#5FAE58',1.3*k)+flw(px+8*k,py-10*k,3.6*k,['#FF9AB8','#FFFFFF','#FFD95A','#C8B4F8'][Math.floor(r()*4)])}
 return L(a,o.c||'#4FA858',1.9*U,OP(.6))+L(b,o.c2||'#B4EC98',1.8*U,OP(.75))+f};
const bed=(x,y,k,w=70,cs=['#FF9AB8','#FFD95A','#FFFFFF','#B8A4F4','#FFB36A'])=>{let g=E(0,1,w/2+4,4,'#2A1A4A',OP(.12))+P(`M${-w/2} 0Q${-w/2-4} -9 ${-w/2+10} -9H${w/2-10}Q${w/2+4} -9 ${w/2} 0Z`,'#5FB46A')+P(`M${-w/2+4} -3Q0 -8 ${w/2-4} -3`,'none',' stroke="#A8E08A" stroke-width="2" opacity=".6"');const m=Math.round(w/9);for(let i=0;i<m;i++){const px=-w/2+6+(w-12)*i/(m-1),h=9+((i*5)%7);g+=L(`M${n(px)} -5V${-h-3}`,'#4FA858',1.3)+flw(px,-h-5,4,cs[i%cs.length])}return at(x,y,k,g)};
const bushF=(x,y,k,o={})=>at(x,y,k,E(0,0,46,14,'#3E8E4C')+E(-24,-12,24,20,'#4EA45A')+E(20,-16,26,22,'#46984F')+E(-2,-26,20,16,'#62B866')+L('M-40 -18Q-32 -30 -20 -30M8 -36Q20 -40 32 -32','#B4EC98',2.4,OP(.5))+[[-32,-20],[22,-30],[-6,-36],[38,-12],[4,-12]].map(([a,b],i)=>flw(a,b,6,(o.cs||['#FF9AB8','#FFD95A','#FFFFFF','#C8B4F8','#FFB36A'])[i%5])).join(''));
const plantB=(x,y,k,c='#F2A07A')=>at(x,y,k,SH(17,3)+[[-13,-46,-34],[13,-46,34],[-6,-56,-12],[7,-56,14],[-18,-34,-62],[18,-34,62],[0,-50,0]].map(([a,b,r],i)=>E(a,b,6.4,18,i%2?'#6CC07A':'#4FA862',` transform="rotate(${r} ${a} ${b})"`)+L(`M${a} ${b+13}L${a} ${b-12}`,WH,1,` opacity=".35" transform="rotate(${r} ${a} ${b})"`)).join('')+P('M-13 -24H13L10 0H-10Z',c)+R(-15,-28,30,7,lt(c,.25),2.4)+P('M5 -21H12L10 0H4Z','#2A1A4A',OP(.1)));
const lampP=(x,y,k,c='#6A7AA8',o={})=>at(x,y,k,SH(9,2.4)+R(-5,-5,10,5,c,1.6)+R(-1.8,-72,3.6,70,c,1.4)+L('M0 -60Q0 -78 14 -78',c,3)+(o.on?C(16,-70,17,'#FFF0A8',OP(.35)):'')+P('M8 -77H24L21 -66H11Z',lt(c,.2))+R(11,-67,10,3,'#FFF2B8',1),{f:o.f});
/* ---------- 5. 天上的東西 ---------- */
const hotair=(x,y,k,c1='#FF8A8A',c2='#FFD95A')=>at(x,y,k,P('M0 -44Q26 -44 26 -18Q24 0 8 12H-8Q-24 0 -26 -18Q-26 -44 0 -44Z',c1)+P('M0 -44Q12 -44 12 -18Q11 0 4 12H-4Q-11 0 -12 -18Q-12 -44 0 -44Z',c2)+HI(-15,-26,3.4,8,.4)+L('M-7 12L-5 20M7 12L5 20','#A8743E',1.2)+R(-6,20,12,8,'#C88A50',2)+R(-6,20,12,2.4,'#E0A870',1));
const birds=(x,y,k,c='#7A7AAC')=>at(x,y,k,L('M-9 0Q-4.6 -5.6 0 0Q4.6 -5.6 9 0',c,1.9)+L('M13 9Q16.6 4.6 20 9Q23.4 4.6 27 9',c,1.6)+L('M-26 11Q-22.6 6.6 -19 11Q-15.4 6.6 -12 11',c,1.6));
const bfly=(x,y,k,c='#FF9AC8',c2='#FFC8E0')=>at(x,y,k,E(-4.4,-3,5,4,c,' transform="rotate(-24 -4.4 -3)"')+E(4.4,-3,5,4,c,' transform="rotate(24 4.4 -3)"')+E(-3.4,3.2,3.4,2.8,c2)+E(3.4,3.2,3.4,2.8,c2)+R(-.8,-5,1.6,10,'#7A5A8A',.8)+L('M0 -5l-2 -3M0 -5l2 -3','#7A5A8A',.8));
const lib=(nm,x,y,k=1,o={})=>{const I=SCN.LIB[nm];if(!I)return '';return at(x,y,k,(I.air||I.flat||I.wet||o.ns?'':E(0,-1,I.w*.46,2.6,'#2A1A4A',OP(.16)))+I.f(o,A.X),{f:o.flip})};
const ball=(x,y,k,L0=[[-9,-40,'#FF8A8A'],[8,-46,'#FFD95A'],[0,-58,'#7EC6F0']])=>at(x,y,k,L0.map(([a,b,c])=>L(`M0 0Q${n(a*.3)} ${n(b*.5)} ${a} ${b+12}`,'#C8BCDC',1)+E(a,b,9.4,11.6,c)+HI(a-3.4,b-4,2,3.4,.55)+P(`M${a-2} ${b+13}h4l-2 -3z`,dk(c))).join(''));
/* ---------- 6. 小動物：跟第 61～70 章同一套圓潤全身、穿衣服（__MK31；腳底在 x,y，h＝身高） ---------- */
// 闖關的時候只留眨眼睛（每個小朋友一點點），頭、手、尾巴不一直動：手機和舊 iPad 才不會變慢
const still=s=>s.replace(/ class="(a31x[^"]*|blink)"/g,(m,c)=>window.__c33live===2&&c==='blink'?m:'').replace(/ style="transform-box:[^"]*"/g,window.__c33live===2?'$&':'');
const kid=(x,y,h,kind,o={})=>{try{const f=window.__MK31;if(typeof f!=='function')return '';let s=f(kind,o);if(A.stage&&window.__c33live!==1)s=still(s);const i=s.indexOf('>')+1,j=s.lastIndexOf('</svg>');return `<g class="c33k">${at(x,y,h/94,`<g transform="translate(-50 -94)">${s.slice(i,j)}</g>`,{f:o.f})}</g>`}catch(e){return ''}};
/* ---------- 7. 左右的框景（iPad 的故事頁只看得到中間，手機橫放和寬畫面才看得到） ---------- */
const drape=(c1,c2,tie='#FFE08A',wf=.15,hf=.62)=>[-1,1].map(sd=>{const x0=sd<0?-10*U:W+10*U,q=v=>n(x0-sd*v),w=W*wf,h=H*hf;let s=P(`M${q(0)} ${n(-4*U)}H${q(w)}Q${q(w*.8)} ${n(h*.36)} ${q(w*.58)} ${n(h*.62)}Q${q(w*.7)} ${n(h*.8)} ${q(w*.36)} ${n(h)}L${q(0)} ${n(h)}Z`,c1);
 [.2,.38,.56,.74].forEach(f=>{s+=L(`M${q(w*f)} 0Q${q(w*f-6*U)} ${n(h*.34)} ${q(w*(f*.5+.3))} ${n(h*.6)}`,c2,3*U,OP(.5))+L(`M${q(w*f+6*U)} 0Q${q(w*f)} ${n(h*.3)} ${q(w*(f*.5+.34))} ${n(h*.55)}`,WH,1.6*U,OP(.28))});
 return s+P(`M${q(-4)} ${n(-4*U)}H${q(w+6*U)}V${n(12*U)}Q${q(w*.5)} ${n(20*U)} ${q(-4)} ${n(12*U)}Z`,c2,OP(.9))+R(Math.min(+q(w*.44),+q(w*.72)),h*.6-3*U,w*.28,7*U,tie,3.5*U)+C(+q(w*.58),h*.62+9*U,3.8*U,tie)}).join('');
const leafy=(cs=['#3E9050','#2E7A42','#FFB84A'],sides=[-1,1])=>sides.map(sd=>{const x0=sd<0?0:W,d=-sd;let s=L(`M${n(x0-d*20*U)} ${n(-8*U)}q${n(d*60*U)} ${n(26*U)} ${n(d*150*U)} ${n(38*U)}`,'#7A5236',5*U);[[10,6,-30],[32,13,-10],[54,21,8],[76,27,22],[98,33,34],[118,38,46],[22,17,40],[64,30,56],[92,40,64]].forEach(([u,v,a],i)=>{const cx=x0+d*(u-6)*U,cy=(v+8)*U;s+=E(cx,cy,7.6*U,14.6*U,cs[i%3],` transform="rotate(${d*a} ${n(cx)} ${n(cy)})"`)+L(`M${n(cx)} ${n(cy-9*U)}V${n(cy+9*U)}`,WH,.9*U,` opacity=".3" transform="rotate(${d*a} ${n(cx)} ${n(cy)})"`)});return s}).join('');
/* ===== 換花樣的掛飾、手上拿的東西、帽子、小道具（7.2.1 第二輪：每一章掛跟主題有關的東西，小動物做跟那章有關的事） ===== */
const TH0=(c='#C8B8D8')=>L('M0 0V4',c,1);
Object.assign(HANG,{
 ticket:c=>TH0()+P('M-8 4H8V8.4A2.4 2.4 0 0 0 8 13V17H-8V13A2.4 2.4 0 0 0 -8 8.4Z',c)+L('M3.4 5V16',WH,1.1,' stroke-dasharray="1.6 1.8" opacity=".9"')+P(starD(-2.6,10.4,3),WH),
 pin:c=>TH0()+P('M0 20Q-8 11 -7 7A7 7 0 0 1 7 7Q8 11 0 20Z',c)+C(0,8.6,2.8,WH),
 shell:c=>TH0('#C8D4E8')+P('M0 5Q9 5 9 12Q6 18 2 18H-2Q-6 18 -9 12Q-9 5 0 5Z',c)+L('M0 7V17M-4.6 8L-1.4 17M4.6 8L1.4 17',lt(c,.6),1),
 mark:c=>TH0()+P('M-5 4H5V21L0 17L-5 21Z',c)+P(heartD(0,9.6,2.6),WH)+R(-5,4,10,1.8,dk(c,.12)),
 plane:c=>L('M0 0V5','#C8D4E8',1)+P('M-10 9L11 4L2 17L-1 12Z',lt(c,.55))+P('M-1 12L11 4L2 17Z',c)+P('M-10 9L11 4L-1 12Z',lt(c,.8)),
 kite:c=>TH0()+P('M0 4L7 11L0 20L-7 11Z',c)+P('M0 4L7 11H0Z',lt(c,.45))+P('M0 20L-7 11H0Z',dk(c,.1))+L('M0 20q3 3 0 6t1 5',c,1.3),
 snow:c=>TH0('#C8E4F4')+[0,60,120].map(a=>`<path d="M0 3.4V18.6M-2.4 5.6L0 7.8L2.4 5.6M-2.4 16.4L0 14.2L2.4 16.4" transform="rotate(${a} 0 11)" stroke="${c}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`).join(''),
 gem:c=>TH0()+P('M-6 6H6L9 10L0 20L-9 10Z',c)+P('M-6 6H6L3.6 10H-3.6Z',lt(c,.6))+P('M-3.6 10H3.6L0 20Z',lt(c,.3)),
 helmet:c=>TH0()+P('M-8 14Q-8 4 0 4Q8 4 8 14Z',c)+R(-10,13,20,3,dk(c,.12),1.5)+P(starD(0,10,3),'#FFF2B8')+HI(-4,8,1.2,2,.5),
 badge:c=>TH0()+P('M0 4L8 6.6V12Q8 18 0 21Q-8 18 -8 12V6.6Z',c)+P(starD(0,12,4.4),'#FFE08A'),
 bell:c=>TH0()+P('M-7 16Q-6 13 -5.4 10Q-5 4.6 0 4.6Q5 4.6 5.4 10Q6 13 7 16Z',c)+C(0,17.4,2,dk(c))+HI(-2.4,9,1,2.4,.6),
 frame:c=>TH0()+R(-9,4,18,14,c,1.6)+R(-7,6,14,10,'#E8F6FF',1)+P('M-7 16L-2 10L2 14L4 12L7 16Z','#8ED27A')+C(3.6,8.8,1.5,'#FFCB4D'),
 ring:c=>TH0('#C8D4E8')+`<circle cx="0" cy="12" r="6" fill="none" stroke="${WH}" stroke-width="4.6"/><circle cx="0" cy="12" r="6" fill="none" stroke="${c}" stroke-width="4.6" stroke-dasharray="4.7 4.7"/>`,
 mitten:c=>TH0('#C8D4E8')+P('M-6 6Q-6 4 -4 4H4Q6 4 6 6V10Q10 9 10 12Q9 15 5.6 15Q4 20 0 20Q-6 20 -6 13Z',c)+R(-6,4,12,3.6,WH,1.6),
 house:c=>TH0()+R(-6,11,12,9,'#FFF0D0',1)+P('M-9 12L0 4L9 12Z',c)+R(-1.8,14,3.6,6,dk(c,.1),.8),
 bread:c=>TH0()+R(-9,4,18,15,'#C8905A',2)+R(-7.6,5.4,15.2,12.2,'#FFF4DC',1.4)+E(0,11.6,5.4,3.6,'#F0B060')+L('M-2.6 10l1.4 2.4M.2 9.6l1.4 2.4',WH,1.1),
 letter:c=>TH0()+R(-9,5,18,12.6,WH,1.6)+L('M-8.4 6L0 12.4L8.4 6',c,1.6)+R(-9,5,18,12.6,'none',1.6,` stroke="${c}" stroke-width="1.5"`),
 acorn:c=>TH0('#A8885A')+E(0,12.6,5.6,7,'#D89A5A')+P('M-7 10Q-6 4 0 4Q6 4 7 10Z','#8A5E38')+HI(-2,14,1,2.4,.5),
 candy:c=>TH0()+P('M-5 11L-11 6.4V15.6ZM5 11L11 6.4V15.6Z',lt(c,.35))+C(0,11,6,c)+L('M-3.4 7.4Q1 10 -1 16.4M1.6 5.6Q5 10 3.6 15.4',WH,1.4,OP(.8)),
 atom:c=>TH0('#C8D4E8')+[0,60,120].map(a=>`<ellipse cx="0" cy="12" rx="9" ry="3.4" fill="none" stroke="${c}" stroke-width="1.4" transform="rotate(${a} 0 12)"/>`).join('')+C(0,12,2.6,dk(c,.1)),
 umb:c=>TH0()+P('M-9 13Q-8 4 0 4Q8 4 9 13Q6 10.6 4.4 13Q2 10.6 0 13Q-2 10.6 -4.4 13Q-6 10.6 -9 13Z',c)+L('M0 12V19Q0 21.4 2.6 20.6','#A87A5A',1.5),
 medal:c=>P('M-5 0H-1L2 9H-2ZM5 0H1L-2 9H2Z',c)+C(0,13,5.6,'#FFCB4D')+P(starD(0,13,3.4),WH),
 veg:c=>TH0('#A8C08A')+P('M-3.6 7H3.6L.8 21Q0 22 -.8 21Z',c)+L('M0 7Q-4 4 -5 1.6M0 7V1.6M0 7Q4 4 5 1.6','#5FB46A',1.6),
 spoon:c=>TH0()+E(0,9,4.6,5.6,c)+R(-1.3,13,2.6,10,dk(c,.12),1.2)+HI(-1.4,7.6,1,2,.6),
 fin:c=>TH0()+P('M0 3L3 9L9 8L5 13L8 19L0 16L-8 19L-5 13L-9 8L-3 9Z',c)});
// 藤蔓：葉子和小花（森林、花園）
const vine=(x1,y1,x2,y2,sag,seed=1,o={})=>{const r=rng(seed*97+5),a=X(x1),b=X(x2),c=Y(y1),d=Y(y2),s=sag*U,my=(c+d)/2+s*2;const q=t=>[(1-t)*(1-t)*a+2*t*(1-t)*(a+b)/2+t*t*b,(1-t)*(1-t)*c+2*t*(1-t)*my+t*t*d];const m=Math.max(5,Math.round((b-a)/(13*U)));let g=L(`M${n(a)} ${n(c)}Q${n((a+b)/2)} ${n(my)} ${n(b)} ${n(d)}`,o.c||'#5E9A4E',2.2*U),d1='',d2='',f='';for(let i=0;i<m;i++){const [x,y]=q((i+.5)/m),k=U*(.8+r()*.5),dn=i%2?1:-1;const p=`M${n(x)} ${n(y)}q${n(5*k)} ${n(dn*5*k)} ${n(1*k)} ${n(dn*13*k)}q${n(-7*k)} ${n(-dn*5*k)} ${n(-1*k)} ${n(-dn*13*k)}Z`;if(i%3)d1+=p;else d2+=p;if(i%4===2)f+=flw(x,y+2*k,3.2*k,(o.f||['#FF9AB8','#FFFFFF','#FFD95A'])[i%3])}return g+P(d1,o.c1||'#6CC07A')+P(d2,o.c2||'#8ED27A')+f};
// 星座吊飾：星星用細線連起來
const constel=(x,y,k,pts,c='#FFF0B8')=>at(x,y,k,L('M'+pts.map(p=>p.join(' ')).join('L'),'#C8D4FF',1.2,' stroke-dasharray="2.4 3" opacity=".85"')+pts.map(([a,b],i)=>P(starD(a,b,i%2?4:5.4),c)).join(''));
// 手上拿的東西（兩手中間是 0,0；小動物 100×100 的座標）
const HO={
 book:c=>P('M-13 -4Q-6 -7 0 -3V9Q-6 5 -13 8Z',c||'#7EC6F0')+P('M13 -4Q6 -7 0 -3V9Q6 5 13 8Z',lt(c||'#7EC6F0',.35))+L('M-10 -1q4 -1.4 7 .6M-10 3q4 -1.4 7 .6M10 -1q-4 -1.4 -7 .6M10 3q-4 -1.4 -7 .6',WH,1.2),
 sketch:()=>R(-11,-9,22,17,'#FFFFFF',1.6)+R(-11,-9,22,3,'#FF9AB8',1)+L('M-7 4q3 -6 6 -1t6 -3','#7EC6F0',1.6)+C(5,-3,1.8,'#FFCB4D')+L('M11 6L16 -4','#FFB36A',2.4),
 map:()=>P('M-14 -7L-5 -9L5 -6L14 -8V7L5 9L-5 6L-14 8Z','#FFF2CC')+L('M-5 -9V6M5 -6V9','#E0C88A',1)+L('M-10 3Q-4 -4 1 1T10 -3','#FF8A8A',1.7,' stroke-dasharray="2.6 2.4"')+P(starD(10,-3,2.8),'#FF6F91'),
 cam:()=>R(-11,-6,22,14,'#5A6A9A',3)+R(-6,-9,9,4,'#5A6A9A',1.4)+C(0,1,5.4,'#D8E4F8')+C(0,1,3.4,'#3A4A7A')+HI(-1.4,-.6,1,1,.9)+C(7.6,-3,1.4,'#FFD95A'),
 bino:()=>R(-10,-6,8,13,'#5A6A9A',3)+R(2,-6,8,13,'#5A6A9A',3)+R(-3,-3,6,4,'#8A9AC8',1)+E(-6,7,4,1.8,'#BFE6FA')+E(6,7,4,1.8,'#BFE6FA'),
 mag:()=>L('M4 4L12 12','#C8905A',3.4)+C(-1,-2,7.6,'#D8F2FF',OP(.85))+C(-1,-2,7.6,'none',' stroke="#FFB36A" stroke-width="2.6"')+HI(-3.6,-4.6,2,1.4,.9),
 basket:cs=>P('M-12 -1H12L9 10H-9Z','#D89A5A')+L('M-10 3H10M-9.4 6.6H9.4','#B87A42',1.1)+(cs||['#FF8A8A','#FFD95A','#8ED27A']).map((c,i)=>C(-6+i*6,-3,4,c)).join('')+L('M-10 -1Q0 -17 10 -1','#B87A42',2),
 broom:()=>L('M12 -30L-8 14','#C8905A',2.6)+P('M-12 11L-3 15L-7 25Q-14 24 -18 20Z','#FFCB6A')+L('M-12 14l-3 7M-9 16l-3 7','#E0A040',1.1),
 net:()=>L('M-6 12L13 -26','#C8905A',2.4)+E(16,-33,8,9,'#E8F6FF',' opacity=".75" stroke="#7EC6F0" stroke-width="2"')+L('M11 -36L21 -30M12 -30L20 -37','#BFE0F4',.9),
 flask:c=>P('M-3 -11H3V-3L10 8Q10 11 7 11H-7Q-10 11 -10 8L-3 -3Z','#E4F4FF',OP(.95))+P('M-6.4 2H6.4L10 8Q10 11 7 11H-7Q-10 11 -10 8Z',c||'#FF9AB8')+R(-4.4,-13,8.8,2.6,'#C8D8EC',1.2)+C(-2,6,1.4,WH,OP(.8))+C(3,4,1,WH,OP(.8)),
 cup:c=>R(-6,-6,12,12,c||'#FF9AB8',2.6)+L('M6 -3q5 0 5 3.4t-5 3.2',c||'#FF9AB8',2)+L('M-2.6 -9q-2 -2.6 0 -5M2.6 -9q-2 -2.6 0 -5','#FFFFFF',1.5,OP(.8)),
 bag:c=>P('M-10 -3H10L11 12H-11Z',c||'#FFD95A')+L('M-5 -3Q-5 -10 0 -10Q5 -10 5 -3',dk(c||'#FFD95A',.1),1.8)+P(heartD(0,5,3.4),WH),
 coin:()=>C(0,-1,6.4,'#FFCB4D')+C(0,-1,4.6,'#FFE08A')+P(starD(0,-1,3),'#FFB02E'),
 pig:()=>E(0,2,12,8.4,'#FFA8C4')+C(-10,-1,5.6,'#FFB8D0')+E(-14,0,2.6,2,'#F27EA4')+C(-10.6,-3,1,'#3A2A4A')+P('M-10 -6l1 -5l4 4z','#FF9AB8')+R(-2,-7.4,6,1.8,'#D86A90',.8)+R(-7,8,3.6,4,'#F27EA4',1)+R(4,8,3.6,4,'#F27EA4',1),
 ball:()=>C(0,0,8,'#FFFFFF')+P('M0 -8A8 8 0 0 1 8 0H0Z','#FF8A8A')+P('M0 8A8 8 0 0 1 -8 0H0Z','#7EC6F0')+P('M-8 0A8 8 0 0 1 0 -8V0Z','#FFD95A')+C(0,0,1.8,WH),
 snow:()=>C(0,-1,7.4,'#FFFFFF')+E(1,2,5.6,3.6,'#D4E8F8',OP(.8))+HI(-2.6,-4,2,1.4,.9),
 letter:c=>R(-10,-7,20,14,WH,1.6)+L('M-9 -6L0 1L9 -6',c||'#FF8A8A',1.8)+R(-10,-7,20,14,'none',1.6,` stroke="${c||'#FF8A8A'}" stroke-width="1.4"`)+P(heartD(0,3.6,2),c||'#FF8A8A'),
 bread:()=>R(-15,2,30,4,'#C8905A',2)+E(-8,-1,6,4.6,'#F0B060')+E(3,-2,6,5,'#E8A050')+E(11,0,5,4,'#F6C27A')+L('M-10 -3l2 3M-6 -4l2 3M1 -5l2 3M5 -5l2 3',WH,1,OP(.8)),
 ticket:c=>R(-9,-6,18,12,c||'#FFD95A',1.8)+L('M4 -5V5',WH,1.2,' stroke-dasharray="1.8 1.8"')+P(starD(-2.6,0,3.4),WH),
 ruler:()=>`<g transform="rotate(-8)">${R(-18,-3.4,36,7,'#FFE08A',1.2)}${L('M-15 -3V0M-10 -3V1M-5 -3V0M0 -3V1M5 -3V0M10 -3V1M15 -3V0','#C8902E',1.1)}</g>`,
 shovel:()=>L('M8 -16L-6 10','#C8905A',2.8)+P('M-10 7L-1 11L-6 21Q-13 20 -14 14Z','#9AA8C8')+L('M4 -18L12 -14','#C8905A',2.8),
 brushS:()=>L('M8 -8L-3 3','#C8905A',2.8)+P('M-6 0L0 6L-6 11Q-10 9 -10 5Z','#FFE0B0')+L('M-7 4l-2 4M-4 6l-2 4','#D8A868',1),
 paddle:c=>L('M10 -2V-24','#C8905A',2.6)+C(10,-31,9,c||'#FF6A6A')+C(10,-31,6.8,'none',' stroke="#FFFFFF" stroke-width="1.8"')+R(4.6,-33,10.8,4,WH,1),
 plant:()=>P('M-6 0H6L4.6 10H-4.6Z','#E8946A')+R(-7,-2,14,3.6,'#F4B08A',1.4)+L('M0 -2V-9','#5FB46A',2)+E(-4,-10,4.4,2.6,'#8ED27A',' transform="rotate(24 -4 -10)"')+E(4,-11,4.4,2.6,'#6CC07A',' transform="rotate(-24 4 -11)"'),
 wcan:()=>P('M-6 -6H8V8H-6Z','#7EC6F0')+L('M8 4L17 -5','#7EC6F0',3)+L('M-6 -3Q-14 -2 -13 4Q-12 8 -6 6','#5AAAD8',2.2)+E(18,-6,3.4,2.2,'#5AAAD8')+[[20,-1],[23,3],[19,6],[24,9]].map(([a,b])=>E(a,b,1.2,1.9,'#A8E0FA')).join(''),
 egg:()=>E(0,-1,7,9,'#FFF6E4')+C(-2.4,-4,1.6,'#8ED2C8')+C(3,-1,1.8,'#FFB36A')+C(-2,4,1.6,'#B8A4F4'),
 eggs:()=>P('M-12 0H12Q11 9 0 9Q-11 9 -12 0Z','#D89A5A')+E(-5,-2,4,5,'#FFF6E4')+E(2,-3,4,5,'#FFE8D0')+E(8,-1,3.6,4.6,'#FFF6E4')+R(-13,-1,26,3,'#E8B074',1.4),
 gift:c=>R(-9,-5,18,14,c||'#FF9AB8',1.8)+R(-10,-8,20,5,lt(c||'#FF9AB8',.25),1.6)+R(-1.6,-8,3.2,17,WH)+P('M0 -8Q-7 -15 -8 -10Q-7 -7 0 -8ZM0 -8Q7 -15 8 -10Q7 -7 0 -8Z',WH),
 plate:()=>E(0,1,15,4.4,WH)+E(0,0,11,3,'#E8F0FA')+E(-4,-3,5,3.4,'#FFB36A')+E(4,-3,5,3.4,'#8ED27A')+C(0,-5.4,3,'#FF8A8A'),
 clip:()=>R(-9,-9,18,20,'#C8905A',1.8)+R(-7,-6,14,15,WH,1)+R(-4,-11,8,4,'#9AA8C8',1.4)+L('M-4.6 -2l1.4 1.6l2.4 -3M-4.6 4l1.4 1.6l2.4 -3','#5FB46A',1.5)+L('M1 -1H5M1 5H5','#B8C4DC',1.5),
 torch:()=>R(-7,-2.4,14,5,'#FF8A6A',2)+P('M7 -4H11V5H7Z','#FFD95A')+P('M11 -4L30 -13V15L11 5Z','#FFF4B8',OP(.45)),
 rod:()=>L('M-2 6L18 -26','#C8905A',2.2)+L('M18 -26V20','#FFFFFF',.9,OP(.9))+C(18,20,2.4,'#FF6A6A'),
 bottle:c=>R(-4,-8,8,17,c||'#A8E0F4',2.6)+R(-2.4,-12,4.8,4.6,'#FF8A8A',1.2)+R(-4,-2,8,5,WH,0,OP(.75)),
 milk:()=>P('M-6 -6L-3 -11H3L6 -6V9H-6Z',WH)+R(-6,-1,12,6,'#7EC6F0')+C(0,2,2,WH),
 carrot:()=>P('M-5 -6H5L1.4 12Q0 14 -1.4 12Z','#FF9A4A')+L('M-2.6 -1H1M-1 4H2','#E87A2E',1.1)+L('M0 -6Q-6 -11 -7 -15M0 -6V-16M0 -6Q6 -11 7 -15','#5FB46A',2.4),
 dough:()=>E(0,2,13,4,'#E8F0FA')+[[-7,0],[0,-1.6],[7,0]].map(([a,b])=>P(`M${a-4.4} ${b+1}Q${a} ${b-7} ${a+4.4} ${b+1}Z`,'#FFF6E4')+L(`M${a-2} ${b-2.4}l1 2M${a+1} ${b-3}l.4 2.4`,'#E0CCA8',.9)).join(''),
 rlant:()=>L('M8 -2L16 -14','#C8905A',2)+L('M16 -14V-6','#C8905A',1)+E(16,1,7,7.4,'#FF6A5A')+R(12.6,-7.4,6.8,2.4,'#FFD95A',1)+R(12.6,7,6.8,2.4,'#FFD95A',1)+L('M16 9.4V15','#FFD95A',1.6)+P(starD(16,1,3.4),'#FFE08A'),
 cloudp:()=>P('M-15 4Q-17 -4 -9 -4Q-6 -12 2 -8Q11 -11 12 -3Q18 0 13 5Z',WH)+L('M-9 0Q-6 -5 -2 -4','#D8E4F8',1.6),
 icec:()=>P('M-5 -1H5L0 13Z','#F0B878')+C(-2.6,-4,5,'#FFB8D0')+C(3,-4,5,'#FFF0C0')+C(0,-9,4.6,'#B8E8D0'),
 mic:()=>L('M0 10V-2','#5A6A9A',3.4)+C(0,-6,5,'#B8C4E8')+L('M-4 -7H4M-3 -4H3','#7A8AC0',1),
 rockm:()=>P('M-9 4L-6 -5L1 -8L9 -3L10 5L3 8H-6Z','#B8B4D8')+P('M-6 -5L1 -8L2 -1L-4 1Z','#D8D4F0')+C(5,2,1.6,'#9A94C4'),
 flagS:c=>L('M10 12V-28','#D8DCEC',2.2)+P('M11 -28H29V-15H11Z',c||'#FFFFFF')+P(starD(20,-21.6,4.4),'#FFCB4D'),
 whist:()=>P('M-6 -3H8V1H3Q3 7 -2 7Q-7 7 -7 2Z','#FFCB4D')+C(-2,2,2,'#C8902E'),
 note:c=>R(-9,-10,18,20,c||'#FFB8D0',2)+R(-9,-10,4,20,dk(c||'#FFB8D0',.12),1.4)+R(-2,-6,8,5,WH,1),
 tray:()=>R(-15,2,30,3.6,'#C8905A',1.8)+R(-11,-6,7,8.4,'#FFFFFF',1.4)+R(3,-6,7,8.4,'#BFE6FA',1.4)+C(-.6,-1.4,3.4,'#FF9AB8'),
 rope:()=>P('M-14 2Q-30 40 0 42Q30 40 14 2','none',' stroke="#FF9AB8" stroke-width="2.6" stroke-linecap="round"')+R(-16,-3,4,8,'#FFCB4D',1.6)+R(12,-3,4,8,'#FFCB4D',1.6),
 batons:()=>`<g transform="rotate(-24)">${R(-9,-2.2,18,4.4,'#FF6A6A',2)}${R(-3,-2.2,6,4.4,WH)}</g>`};
const hold=(x,y,h,kd,it,o={},...a)=>kid(x,y,h,kd,Object.assign({pose:'hold',happy:1,item:typeof it==='string'&&HO[it]?HO[it](...a):it},o));
// 帽子（頭的中心 50,36；半徑 16；眼睛、嘴巴一定看得到）
const HT={
 hard:(c='#FFCB4D')=>P('M34 29Q34 13 50 13Q66 13 66 29Z',c)+R(30.6,27,38.8,3.6,dk(c,.1),1.8)+R(47.4,12,5.2,15,lt(c,.4),2)+HI(40,20,1.6,3.6,.5),
 safari:(c='#E0BC84')=>E(50,27.4,23,4.4,c)+P('M37 27Q37 13 50 13Q63 13 63 27Z',lt(c,.15))+R(37,22.6,26,3.6,dk(c,.28),0),
 straw:()=>E(50,27,24,4.6,'#F0D080')+P('M38 26.6Q38 14 50 14Q62 14 62 26.6Z','#F8E0A0')+R(38,22.4,24,3.4,'#FF8A8A')+L('M30 28H70','#D8B050',1,OP(.6)),
 chef:()=>C(41,16,7.4,WH)+C(59,16,7.4,WH)+C(50,12,9,WH)+R(38,18,24,9.6,WH,2)+L('M38 25.4H62','#D8E0F0',1.4),
 party:(c='#FF9AB8')=>P('M40 24L50 2L60 24Q50 27.4 40 24Z',c)+L('M43 18L56 15M46 11L58 20',WH,1.8,OP(.8))+C(50,2,3.2,'#FFD95A'),
 cap:(c='#5A86D8')=>P('M34 27Q34 14 50 14Q66 14 66 27Z',c)+P('M50 27H72Q72 31 62 31H50Z',dk(c,.14))+C(50,14,1.8,lt(c,.4))+HI(41,19,2,3,.4),
 crew:(c='#5A6AA8')=>P('M33 22Q50 9 67 22L64 28H36Z',c)+R(35,25.6,30,4,dk(c,.2),1.6)+P(starD(50,20.4,3.4),'#FFD95A'),
 beanie:(c='#FF8A8A')=>P('M34 28Q34 12 50 12Q66 12 66 28Z',c)+R(33,24.6,34,5.6,lt(c,.5),2.6)+C(50,11,4.4,WH),
 band:(c='#FF6A6A')=>P('M34.4 29Q50 22 65.6 29L66 25Q50 18 34 25Z',c),
 swim:(c='#7EC6F0')=>P('M34.4 28Q35 14 50 14Q65 14 65.6 28Q50 22 34.4 28Z',c)+L('M42 17Q50 13 58 17',WH,1.8,OP(.6)),
 gogg:()=>L('M34 27H66','#5A6A9A',2.4)+C(43.4,25.4,5.4,'#BFE6FA',' stroke="#7EC6F0" stroke-width="2"')+C(56.6,25.4,5.4,'#BFE6FA',' stroke="#7EC6F0" stroke-width="2"')+HI(41.6,23.8,1.4,1.2,.9)+HI(54.8,23.8,1.4,1.2,.9),
 leaf:()=>P('M50 20Q42 8 50 2Q58 8 50 20Z','#8ED27A')+L('M50 18V6',WH,1,OP(.6))};
// 場景裡的小道具
const easelP=(x,y,k,art='rain')=>at(x,y,k,SH(17,3)+L('M-13 0L-3 -52M13 0L3 -52M0 -4V-52','#C8905A',2.8)+R(-19,-47,38,30,'#E8B87A',2)+`<g transform="translate(-17 -45) scale(.85 .87)">${(ART[art]||ART.rain)()}</g>`+R(-21,-17,42,3.4,'#B87A42',1.4));
const picnic=(x,y,k,c='#FF9AB8')=>at(x,y,k,E(0,1,46,10,'#2A1A4A',OP(.1))+P('M-40 -7H34L46 7H-46Z',lt(c,.35))+[-26,-6,14].map(a=>P(`M${a} -7h9l3 14h-11z`,c,OP(.55))).join('')+R(-44,-1,88,3,c,0,OP(.4)));
const dfly=(x,y,k,c='#7EC6F0')=>at(x,y,k,E(-7,-4,8,2.6,'#D8F2FF',' opacity=".85" transform="rotate(18 -7 -4)"')+E(7,-4,8,2.6,'#D8F2FF',' opacity=".85" transform="rotate(-18 7 -4)"')+E(-6,1,6.6,2.2,'#D8F2FF',' opacity=".85" transform="rotate(-14 -6 1)"')+E(6,1,6.6,2.2,'#D8F2FF',' opacity=".85" transform="rotate(14 6 1)"')+R(-1.3,-5,2.6,17,c,1.3)+C(0,-6.4,2.8,dk(c,.1)),{r:24});
const beeS=(x,y,k)=>at(x,y,k,E(-2,-7,4.4,5.4,'#E4F4FF',' opacity=".9" transform="rotate(-20 -2 -7)"')+E(4,-7,4,5,'#E4F4FF',' opacity=".9" transform="rotate(20 4 -7)"')+E(0,0,8.4,6,'#FFD04A')+L('M-2.6 -5V5M1.8 -5.4V5.4','#5A3A2A',2.2)+C(-6,-1,1.2,'#3A2A4A')+C(-6.4,2,1.2,'#FF9AB8',OP(.8)));
const hen=(x,y,k,c='#FFFFFF')=>at(x,y,k,SH(11,2)+L('M-2 -2V-6M3 -2V-6','#FFA03A',1.8)+P('M-12 -14Q-14 -5 0 -4Q12 -4 12 -14L16 -20Q8 -18 4 -15Q-2 -12 -4 -20Q-6 -26 -11 -24Q-14 -20 -12 -14Z',c)+P('M-12 -25q-1 -4 2 -3q1 -3 3 0q3 -1 1 3z','#FF6A6A')+P('M-13.6 -21L-18 -19.4L-13.6 -18Z','#FFB03A')+C(-10,-21.4,1.1,'#3A2A4A')+E(3,-10,5,3.2,'#E8E0F0'));
const bird2=(x,y,k,c='#7EC6F0',f)=>at(x,y,k,E(0,-8,9,7,c)+C(-7,-14,5.6,c)+P('M-12 -14.6L-17 -13L-12 -11.6Z','#FFB03A')+C(-8.4,-15,1.1,'#3A2A4A')+E(2,-8,5,3.4,lt(c,.4))+P('M7 -9L17 -12L15 -5Z',dk(c,.1))+L('M-1 -1V-3M3 -1V-3','#FFB03A',1.4),{f});
const parrot=(x,y,k,c='#FF6A5A',f)=>at(x,y,k,P('M4 -6Q12 6 8 24L2 6Z','#5A9AE8')+P('M-8 -24Q-10 -2 4 2Q12 -4 10 -20Q8 -34 -2 -34Q-9 -32 -8 -24Z',c)+P('M0 -20Q12 -18 8 0Q0 -4 0 -20Z','#FFCB4D')+P('M4 -14Q12 -12 8 2Q4 -4 4 -14Z','#5A9AE8')+E(-4,-26,4.6,4.4,WH)+C(-4.4,-26,1.6,'#2A2A4A')+P('M-8 -27Q-15 -26 -11 -18Q-8 -20 -7 -23Z','#4A4A5E'),{f});
const flyk=(x,y,k,c='#FF8A8A',c2='#FFD95A',ln=40)=>at(x,y,k,L(`M0 14Q-6 ${ln*.5} -4 ${ln}`,'#FFFFFF',1,OP(.8))+P('M0 -16L11 0L0 16L-11 0Z',c)+P('M0 -16L11 0H0Z',c2)+P('M0 16L-11 0H0Z',c2)+L('M0 16q5 5 0 9t2 9',c,1.8));
const signB=(x,y,k,pic,c='#C8905A')=>at(x,y,k,SH(9,2)+R(-1.8,-30,3.6,30,c,1)+R(-16,-46,32,22,c,2.6)+R(-13.4,-43.6,26.8,17.2,'#FFF4DC',1.8)+pic);
const ropeB=(xs,y,k=1,c='#FFB36A')=>{let g='';for(let i=0;i<xs.length-1;i++)g+=L(`M${n(X(xs[i]))} ${n(Y(y)-22*k*U)}Q${n((X(xs[i])+X(xs[i+1]))/2)} ${n(Y(y)-13*k*U)} ${n(X(xs[i+1]))} ${n(Y(y)-22*k*U)}`,'#FF6A6A',2.6*k*U);return g+xs.map(x=>at(x,y,k,SH(7,1.8)+R(-1.8,-24,3.6,24,WH,1)+R(-1.8,-18,3.6,6,c)+C(0,-25,2.8,c))).join('')};
const boothT=(x,y,k)=>at(x,y,k,SH(26,3.4)+R(-22,-44,44,44,'#FF8A7A',2)+R(-17,-38,34,18,'#BFE6FA',2)+R(-24,-20,48,4,'#FFF0D8',1.4)+P('M-27 -44H27L23 -56H-23Z','#FFF6E4')+P('M-23 -56h9l-3 12h-9zM-5 -56h9l0 12h-9zM13 -56h9l4 12h-9z','#FF6A6A')+T(0,-13,1,P('M-9 -4H9V0A2 2 0 0 0 9 4V8H-9V4A2 2 0 0 0 -9 0Z','#FFD95A')+P(starD(0,2,3.4),WH)));
const pileS=(x,y,k)=>at(x,y,k,P('M-26 0Q-22 -16 -8 -15Q0 -22 10 -15Q24 -14 27 0Z',WH)+P('M-20 0Q-12 -8 4 -6T24 0Z','#D4E8F8',OP(.8)));
Object.assign(HO,{
 pen:c=>`<g transform="rotate(28)">${R(-2.2,-15,4.4,22,c||'#7EC6F0',1)}${P('M-2.2 7H2.2L0 13Z','#FFE0B0')}${R(-2.2,-17,4.4,4,'#FF9AB8',1)}</g>`,
 trophy:()=>T(0,8,1.3,ITEM.trophy()),plane:()=>T(0,-12,1.3,HANG.plane('#7EC6F0')),starb:()=>P(starD(0,-1,9),'#FFD95A')+HI(-3,-4,1.6,1.2,.8),
 crayon:()=>L('M-3 6L9 -16','#C8905A',2.6)+P('M9 -16l4 -8l-7 5z','#FF9AB8'),bucket:c=>P('M-8 -4H8L6 9H-6Z',c||'#7EC6F0')+L('M-8 -4Q0 -14 8 -4','#8A9AC8',1.8)+E(0,-4,8,2,lt(c||'#7EC6F0',.5))});
// 站在櫃台後面：只露出櫃台上面那一段（上半身）
let HCN=0;const half=(s,cy)=>{const id=A.id('c33hf'+(++HCN));A.defs(`<clipPath id="${id}"><rect x="${n(-W)}" y="${n(-H)}" width="${n(W*3)}" height="${n(H+Y(cy))}"/></clipPath>`);return `<g clip-path="url(#${id})">${s}</g>`};
const dinoB=(x,y,k,c='#8ED2A0',f)=>at(x,y,k,SH(17,2.6)+P('M-20 -6Q-30 -8 -32 -16Q-22 -16 -14 -18Z',c)+E(-2,-13,17,11,c)+E(0,-9,10,6.6,lt(c,.55))+R(-12,-7,7,7,dk(c,.08),2.6)+R(3,-7,7,7,dk(c,.08),2.6)+P('M4 -16Q6 -34 14 -38L22 -28Q14 -22 12 -12Z',c)+C(17,-36,10.4,c)+E(24,-33,6,5,lt(c,.25))+C(18,-38.6,2.3,'#2A2A4A')+C(18.8,-39.4,.8,WH)+C(26,-34.6,.8,dk(c,.4))+L('M21 -30Q25 -28.4 28 -31','#3A5A4A',1.3)+E(13.6,-32.6,2.4,1.6,'#FF9AB8',OP(.7))+[[-14,-22],[-6,-25],[2,-24]].map(([a,b])=>P(`M${a-3} ${b+2}L${a} ${b-5}L${a+3} ${b+2}Z`,'#FFB36A')).join(''),{f});
const foss=(x,y,k,t)=>at(x,y,k,t==='foot'?P('M-6 10Q-10 0 -4 -4L-8 -14L-2 -7L0 -17L3 -7L9 -13L5 -3Q10 2 6 10Q0 14 -6 10Z','#8A5E3C',OP(.55)):t==='bone'?`<g transform="rotate(-18)">${R(-15,-3,30,6,'#F6ECD8',3)}${[[-15,-3],[-15,3],[15,-3],[15,3]].map(([a,b])=>C(a,b,4.4,'#F6ECD8')).join('')}</g>`:[14,10,6].map((r,i)=>`<circle cx="0" cy="0" r="${r}" fill="${i?'none':'#F2E2C4'}" stroke="#D8B88A" stroke-width="2"/>`).join('')+L('M-14 0H-6M0 -14V-6M14 0H6M0 14V6','#D8B88A',1.6));
const SIGNB=(x,y,k,art,fc)=>at(x,y,k,SH(16)+R(-12,-30,3.4,30,'#A8744A',1)+R(8.6,-30,3.4,30,'#A8744A',1))+pst(x,y-40*k,52*k,art,fc,0,{pin:0});
const SG=(a,b)=>A.stage?b:a;   // 闖關畫面（上面有題目列、中間有答案卡）用另一個位置
const ginger=(x,y,k,rf='#FF9AB8')=>at(x,y,k,SH(30,3.6)+R(-24,-34,48,34,'#D8945A',3)+R(-24,-34,48,5,'#E8AC74',2)+P('M-32 -32L0 -62L32 -32Q26 -26 20 -31Q13 -25 6 -31Q0 -25 -6 -31Q-13 -25 -20 -31Q-26 -26 -32 -32Z',WH)+P('M-25 -35L0 -58L25 -35Z',rf)+R(-7,-20,14,20,'#8A5434',6)+C(3.6,-9,1.2,'#FFD95A')+[[-16,-20],[16,-20]].map(([a,b])=>R(a-5,b-5,10,10,'#FFF0B8',2)+L(`M${a} ${b-5}V${b+5}M${a-5} ${b}H${a+5}`,WH,1.4)).join('')+[[-12,-41,'#8ED27A'],[0,-49,'#FFD95A'],[12,-41,'#7EC6F0']].map(([a,b,c])=>C(a,b,2.6,c)).join('')+P('M-22 0q3 -4 6 0t6 0','none',' stroke="#FFFFFF" stroke-width="2"')+R(12,-60,7,14,'#C87A4A',1)+C(15.6,-64,4,WH,OP(.8))+C(19,-70,5,WH,OP(.6)));
const cotton=(x,y,k,c,c2)=>at(x,y,k,SH(14,2.6)+R(-2.4,-30,4.8,30,'#FFF4F8',2)+L('M-2 -8L2.4 -12M-2 -18L2.4 -22','#FF9AB8',2)+C(-11,-38,12,c)+C(11,-38,12,c)+C(0,-50,14,c2)+C(0,-36,12,c2)+HI(-5,-55,4,2.4,.6)+C(12,-44,3,WH,OP(.5)));
const donut=(x,y,k)=>at(x,y,k,L('M0 16V40','#D8C0E0',1.2)+`<circle cx="0" cy="0" r="11" fill="none" stroke="#E8B074" stroke-width="10"/><circle cx="0" cy="-.6" r="11" fill="none" stroke="#FF9AC8" stroke-width="7.4"/>`+[[-9,-6,'#FFE08A'],[2,-12,'#8ED2F4'],[10,-3,'#FFFFFF'],[5,9,'#B8F0A8'],[-7,8,'#FFE08A']].map(([a,b,c],i)=>L(`M${a-1.6} ${b}l3.2 ${i%2?2:-2}`,c,2)).join(''));
const hut=(x,y,k)=>at(x,y,k,SH(34,4)+R(-28,-30,56,30,'#C88A54',2)+[0,1,2,3].map(i=>R(-28,-25+i*7,56,1.4,'#A06A3A',0,OP(.5))).join('')+P('M-36 -28L0 -54L36 -28Z','#E8705A')+P('M-36 -28L0 -54L4 -50L-28 -28Z','#FF9A80')+R(14,-56,7,15,'#9A7A6A',1)+C(18,-62,5,WH,OP(.75))+C(23,-70,6.4,WH,OP(.55))+R(-22,-23,13,12,'#FFF0B0',2)+L('M-15.5 -23V-11M-22 -17H-9',WH,1.4)+R(4,-20,13,20,'#8A5434',2)+C(14,-10,1.3,'#FFD95A'));
const mush3=(x,y,k)=>at(x,y,k,SH(20,3)+R(-13,-26,26,26,'#FFF0DC',6)+P('M-28 -22Q-26 -50 0 -52Q26 -50 28 -22Q0 -14 -28 -22Z','#FF8AA8')+C(-12,-34,4,WH,OP(.85))+C(6,-42,4.6,WH,OP(.85))+C(16,-30,3.4,WH,OP(.85))+P('M-5 0V-10Q0 -17 5 -10V0Z','#B87A54')+C(9,-13,3.4,'#FFE08A'));
const scarf=(c)=>P('M32 58Q50 67 68 58V65Q50 74 32 65Z',c)+P('M60 63L68 82H60L55 66Z',c);
/* ---------- 3.3 場景共用 ---------- */
let CUR='';const D={};
const flwT=(x,y,k,c,m)=>at(x,y,k,L('M0 0V-9','#4FA858',2)+E(-3,-3,3.4,1.8,'#7CCB66',' transform="rotate(24 -3 -3)"')+flw(0,-11,4.6,c,m||(c==='#FFD95A'?'#FF9A4A':'#FFC94D')));
const clipR=(nm,shape)=>{const id=A.id(nm);A.defs(`<clipPath id="${id}">${shape}</clipPath>`);return id};
const F3=s=>`<g class="c33f">${s}</g>`,E3=s=>`<g class="c33e">${s}</g>`;
// 整面底色（左右多畫一截，畫面比例不同也不會露白）
const band=(y0,y1,f)=>R(-W*.5,Y(y0),W*2,Y(y1)-Y(y0)+1,f);
const soft=(x,y,rx,ry,c,a,nm)=>`<ellipse cx="${n(X(x))}" cy="${n(Y(y))}" rx="${n(rx*U)}" ry="${n(ry*U)}" fill="${grad('sf'+(nm||'')+c.slice(1)+Math.round(a*100),[[0,c,a],[.5,c,a*.45],[1,c,0]],{rad:1})}"/>`;
// 斜斜照下來的光
const ray=(pts,c,a,nm)=>P('M'+pts.map(([x,y])=>`${n(X(x))} ${n(Y(y))}`).join('L')+'Z',grad('ry'+nm,[[0,c,a],[1,c,0]]));
const vig=(c,a)=>R(-2,-2,W+4,H+4,grad('vg'+c.slice(1),[[0,c,0],[.62,c,0],[1,c,a]],{rad:1}));
// 木頭地板：透視的長木板，深淺不一樣
const wood=(y0,c1,c2,ln,seed,o)=>{const a=Y(y0),b=H+4,vx=W/2,vy=a-(b-a)*1.1,r=rng(seed),w=(o&&o.w||36)*U,m=Math.ceil(W*.9/w)+3;const px=(x,y)=>vx+(x-vx)*(y-vy)/(a-vy);let g=R(-W*.5,a,W*2,b-a,grad('wd'+seed,[[0,c1],[1,c2]])),l='',j='',A1='',A2='';
 for(let i=-m;i<=m;i++){const x=vx+i*w;l+=`M${n(x)} ${n(a)}L${n(px(x,b))} ${n(b)}`;for(let q=0;q<2;q++){const t0=r()*.7,t1=t0+.16+r()*.3,ya=a+(b-a)*t0,yb=Math.min(b,a+(b-a)*t1),d=`M${n(px(x,ya))} ${n(ya)}L${n(px(x+w,ya))} ${n(ya)}L${n(px(x+w,yb))} ${n(yb)}L${n(px(x,yb))} ${n(yb)}Z`;if(r()<.5)A1+=d;else A2+=d;j+=`M${n(px(x,ya))} ${n(ya)}L${n(px(x+w,ya))} ${n(ya)}`}}
 return g+P(A1,'#FFFFFF',OP(.13))+P(A2,ln,OP(.13))+L(l+j,ln,1.5*U,OP(.42))+R(-W*.5,a,W*2,7*U,ln,0,OP(.16))};
const cupI=c=>E(0,0,9,2.6,'#3A2414',OP(.16))+P('M-7 -12H7L5.6 -1Q0 1.4 -5.6 -1Z',c)+L('M7 -10q5 0 4.4 4t-5.4 3',c,2)+E(0,-12,7,2.2,'#8A5434')+C(-2,-12.4,1.7,WH)+C(2,-12,1.5,'#FFE0EC')+P(heartD(0,-6.4,2.3),WH,OP(.9))+L('M-2.4 -16q-2 -2.6 0 -5t0 -5M2.6 -16q-2 -2.6 0 -5t0 -5',WH,1.5,OP(.75));
const moonD=(x,y,r)=>`M${n(x+r*.5)} ${n(y-r*.866)}A${n(r)} ${n(r)} 0 1 0 ${n(x+r*.5)} ${n(y+r*.866)}A${n(r*.95)} ${n(r*.95)} 0 0 1 ${n(x+r*.5)} ${n(y-r*.866)}Z`;
// 圓圓的笑臉星星、月亮（班級的標誌）
const starF=(r,c='#FFD24A')=>`<path d="${starD(0,0,r,.56)}" fill="${c}" stroke="${c}" stroke-width="${n(r*.3)}" stroke-linejoin="round"/>`+C(-r*.24,-r*.02,r*.085,'#5A3A2A')+C(r*.24,-r*.02,r*.085,'#5A3A2A')+L(`M${n(-r*.14)} ${n(r*.16)}Q0 ${n(r*.32)} ${n(r*.14)} ${n(r*.16)}`,'#5A3A2A',r*.07)+E(-r*.4,r*.14,r*.1,r*.07,'#FF8FA8',OP(.75))+E(r*.4,r*.14,r*.1,r*.07,'#FF8FA8',OP(.75));
const moonF=(r,c='#FFE28A')=>P(moonD(0,0,r),c)+C(-r*.62,-r*.16,r*.085,'#4A4A7A')+C(-r*.24,-r*.16,r*.085,'#4A4A7A')+L(`M${n(-r*.56)} ${n(r*.14)}Q${n(-r*.42)} ${n(r*.3)} ${n(-r*.28)} ${n(r*.14)}`,'#4A4A7A',r*.075);
Object.assign(HO,{starfl:()=>L('M9 14V-26','#D8DCEC',2.2)+P('M10 -26H31L26 -18.5L31 -11H10Z','#FFCB4D')+P(starD(18,-18.4,4.6),WH),moonfl:()=>L('M9 14V-26','#D8DCEC',2.2)+P('M10 -26H31L26 -18.5L31 -11H10Z','#6E8CF0')+P(moonD(18,-18.4,4.6),'#FFF0B0'),
 pom:(c='#FFCB4D')=>[-1,1].map(q=>[0,1,2,3,4,5,6,7].map(i=>L(`M${q*13} -2l${n(Math.cos(i*.785)*8)} ${n(Math.sin(i*.785)*8)}`,i%2?c:lt(c,.45),3)).join('')+C(q*13,-2,3.4,c)).join(''),
 cocoa:c=>P('M-7 -7H7L5.6 5Q0 7.4 -5.6 5Z',c||'#FF8A8A')+L('M7 -5q5 0 4.4 4t-5.4 3',c||'#FF8A8A',2)+E(0,-7,7,2.2,'#8A5434')+C(-1.6,-7.4,1.8,WH)+C(2,-7,1.4,WH)+L('M-2.6 -11q-2 -2.4 0 -5M2.6 -11q-2 -2.4 0 -5',WH,1.4,OP(.8)),
 heartc:()=>C(0,-1,8,'#FF7A9E')+C(0,-1,6.2,'#FFB0C6')+P(heartD(0,-.4,3.8),'#FF5F88')+HI(-3,-4,1.8,1.1,.7),
 cookb:()=>P('M-12 -1H12L9 10H-9Z','#D89A5A')+L('M-10 3H10M-9.4 6.6H9.4','#B87A42',1.1)+[[-7,-3],[0,-4.4],[7,-3]].map(([a,b])=>C(a,b,4.6,'#E8B06A')+C(a-1.4,b-1,.8,'#8A5434')+C(a+1.4,b+.6,.8,'#8A5434')).join(''),
 braid:()=>[['#FF8A8A',-4],['#7EC6F0',0],['#8ED27A',4]].map(([c,q])=>`<ellipse cx="0" cy="${q}" rx="10" ry="4.6" fill="none" stroke="${c}" stroke-width="2.6"/>`).join(''),
 bouq:()=>P('M-7 0H7L2 14H-2Z','#BFE6FA')+[[-6,-3,'#FF9AB8'],[6,-3,'#FFD95A'],[0,-8,'#FFFFFF'],[-3,-1,'#B8A4F4'],[4,-9,'#FF8A8A']].map(([a,b,c])=>flw(a,b,4.4,c)).join('')});
/* ================= 第 71 章：冬天早上的星星班教室（裡面暖呼呼，窗外冷冷的） ================= */
// 大窗戶（中心 x、下緣 y；寬 w、高 h）：外面是冬天的早上，樹枝光光的、風吹著葉子；玻璃上有白白的霧氣，有人用手指畫了愛心
const winW=(x,y,w,h,k)=>{const q=k*U,x0=X(x)-w*q/2,y0=Y(y)-h*q;const cp=clipR('wn'+Math.round(x),`<rect x="0" y="0" width="${w}" height="${h}" rx="12"/>`);const r=rng(711);
 let o=R(0,0,w,h,grad('wsky',[[0,'#9CC4EC'],[.55,'#D3E4F6'],[1,'#F6EEF2']]))+C(w*.7,h*.34,30,'#FFF6D8',OP(.35))+C(w*.7,h*.34,19,'#FFFBEA',OP(.95))+P(`M-6 26q14 -11 28 -4q9 -11 24 -5q14 -4 19 6q9 1 8 8H-6Z`,WH,OP(.75))+P(`M${w*.38} 20q10 -9 22 -3q14 -6 20 5q8 1 8 7H${n(w*.38)}Z`,WH,OP(.6));
 o+=P(`M0 ${h*.74}Q${w*.16} ${h*.58} ${w*.34} ${h*.7}T${w*.66} ${h*.66}T${w} ${h*.7}V${h}H0Z`,'#B9C8E4')+P(`M0 ${h*.84}Q${w*.25} ${h*.73} ${w*.5} ${h*.82}T${w} ${h*.8}V${h}H0Z`,'#A9C9B4')+P(`M0 ${h*.93}Q${w*.3} ${h*.86} ${w*.6} ${h*.92}T${w} ${h*.9}V${h}H0Z`,'#CFE3C2');
 const bare=(a,b,s)=>T(a,b,s,R(-3.4,-30,6.8,30,'#8A6E72',2)+L('M0 -26V-56M0 -34L-15 -52M0 -38L15 -56M-8 -44L-18 -46M8 -47L20 -48M0 -50L-7 -66M0 -52L7 -68M-13 -50L-14 -62M13 -54L15 -66','#8A6E72',3)+[[-18,-46],[20,-48],[-14,-62],[7,-68]].map(([u,v],i)=>E(u,v+3,3,2,i%2?'#F0A04A':'#E8804A',` transform="rotate(${30+i*50} ${u} ${v+3})"`)).join(''));
 o+=bare(w*.17,h*.93,.92)+bare(w*.5,h*.9,.7)+bare(w*.86,h*.94,1)+[[.3,.42],[.36,.52],[.43,.46],[.62,.6],[.74,.55],[.27,.62]].map(([a,b],i)=>E(w*a,h*b,3.6,2.1,['#F0A04A','#E8804A','#F6C25A'][i%3],` transform="rotate(${i*47} ${n(w*a)} ${n(h*b)})"`)).join('')+L(`M${w*.22} ${h*.48}q18 -8 34 0t30 -3q9 -4 6 -10q-4 -4 -8 0M${w*.56} ${h*.56}q16 -7 30 0t26 -4`,WH,2.2,OP(.8));
 // 霧氣：下面和角落白白的
 o+=R(0,h*.5,w,h*.5,grad('fog',[[0,'#FFFFFF',0],[1,'#FFFFFF',.62]]))+E(0,0,w*.16,h*.3,WH,OP(.42))+E(w,0,w*.16,h*.3,WH,OP(.42))+E(w*.09,h*.86,w*.13,h*.2,WH,OP(.4))+P(heartD(w*.835,h*.72,11),'none',` stroke="#9CC4EC" stroke-width="3.4" stroke-linecap="round" opacity=".95"`)+`<path d="M${n(w*.1)} ${n(h*.76)}m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0" fill="none" stroke="#9CC4EC" stroke-width="3" opacity=".9"/>`+C(w*.1-3.6,h*.76-2,1.5,'#9CC4EC')+C(w*.1+3.6,h*.76-2,1.5,'#9CC4EC')+L(`M${n(w*.1-4)} ${n(h*.76+3)}q4 3.6 8 0`,'#9CC4EC',2.2);
 let g=R(-9,-9,w+18,h+18,'#C98A52',16)+R(-6,-6,w+12,h+12,'#F6D9A8',14)+`<g clip-path="url(#${cp})">${o}${P(`M${w*.05} 0L${w*.2} 0L${w*.06} ${h}H${-w*.09}Z`,WH,OP(.2))}</g>`;
 g+=[1/3,2/3].map(f=>R(w*f-3.4,0,6.8,h,'#FFF6E4')+R(w*f+1.4,0,2,h,'#D8B07A',0,OP(.5))).join('')+R(0,h*.32-2.6,w,5.2,'#FFF6E4')+R(0,h*.32+1,w,1.6,'#D8B07A',0,OP(.5));
 g+=R(-16,h+6,w+32,9,'#E8B87A',3)+R(-16,h+6,w+32,3,'#FFE0B0',2)+R(-14,h+15,w+28,3,'#7A4A2A',0,OP(.16));
 // 窗台：小盆栽、毛線球（不站人）
 g+=T(w*.12,h+6,1.05,ITEM.plant())+T(w*.5,h+6,1,P('M-7 -9H7L5.4 0H-5.4Z','#7EC6F0')+R(-8,-11,16,3.4,'#A8DCF6',1.4)+L('M0 -11V-17','#5FB46A',1.8)+flw(0,-20,6,'#FF9AB8'))+T(w*.88,h+6,1,C(-5,-6,6,'#FF8A8A')+C(6,-5.4,5.4,'#FFD95A')+L('M-9.6 -8Q-5 -3 0 -8M-9 -4Q-4 0 0 -4',WH,1,OP(.7))+L('M2 -8Q6 -3 10 -7',WH,1,OP(.7)));
 // 窗簾：紅格子暖暖的
 const cur=sd=>{const a=sd<0?-24:w+24,q=v=>n(a-sd*v);let s=P(`M${q(-6)} -16H${q(50)}Q${q(46)} ${h*.4} ${q(22)} ${h*.62}Q${q(34)} ${h*.84} ${q(28)} ${h+4}H${q(-6)}Z`,grad('cur',[[0,'#FF8F7E'],[1,'#EE6A68']]));s+=[8,20,32].map(v=>L(`M${q(v)} -14Q${q(v)} ${h*.4} ${q(v*.55)} ${h*.6}L${q(v*.7)} ${h+2}`,'#C94A54',2.4,OP(.38))).join('')+[[6,12],[24,18],[40,14],[12,40],[32,42],[8,68],[24,66],[6,100],[20,112],[8,130]].filter(v=>v[1]<h).map(([a1,b])=>C(+q(a1),b,2.5,'#FFF0D0',OP(.9))).join('');return s+R(Math.min(+q(-6),+q(26)),h*.6-4,32,8,'#FFE08A',4)+P(heartD(+q(22),h*.6+1,6),'#FFC93A')};
 g+=cur(-1)+cur(1)+R(-36,-24,w+72,8,'#A8683A',4)+R(-36,-24,w+72,3,'#D89A60',2)+C(-37,-20,6,'#D89A60')+C(w+37,-20,6,'#D89A60');
 return `<g transform="translate(${n(x0)} ${n(y0)}) scale(${q.toFixed(3)})">${g}</g>`};
// 衣帽架：外套、毛帽、圍巾、手套（顏色都不一樣）
const coats=(x,y,k,m=4)=>at(x,y,k,(()=>{const w=m*27+10;let g=R(-w/2,-4,w,9,'#C98A52',3)+R(-w/2,-4,w,3,'#EDB97E',2);const cs=[['#FF8A8A','#FFD95A'],['#7EC6F0','#FF9AB8'],['#FFCB4D','#7EC6F0'],['#8ED27A','#FF8A6A'],['#B8A4F4','#8ED27A']];
 for(let i=0;i<m;i++){const a=-w/2+18+i*27,[c,c2]=cs[i%5];g+=C(a,5,2.6,'#8A5A30');if(i%3===2)g+=P(`M${a-10} 24Q${a-10} 7 ${a} 7Q${a+10} 7 ${a+10} 24Z`,c)+R(a-12,21,24,6.4,lt(c,.5),3)+C(a,6,4,WH)+L(`M${a+2} 27Q${a+8} 38 ${a+3} 50`,c2,5)+L(`M${a+1} 51l0 4M${a+5} 50l1 4`,c2,1.6);
  else g+=P(`M${a-7} 9Q${a} 4 ${a+7} 9L${a+13} 34L${a+8} 36L${a+7} 28V50Q${a} 53 ${a-7} 50V28L${a-8} 36L${a-13} 34Z`,c)+P(`M${a-7} 9Q${a} 15 ${a+7} 9L${a+5} 17Q${a} 20 ${a-5} 17Z`,lt(c,.6))+L(`M${a} 18V50`,dk(c,.16),1.3)+[24,32,40].map(b=>C(a+2.6,b,1.2,WH)).join('')+L(`M${a-7} 47Q${a} 50 ${a+7} 47`,lt(c,.6),2.6)+R(a-12.6,31,5,4.6,c2,2)+R(a+7.8,31,5,4.6,c2,2)}return g})());
// 教室的門：有星星花圈
const doorC=(x,y,k)=>at(x,y,k,R(-36,-128,72,128,'#B8743E',7)+R(-31,-123,62,123,grad('dr',[[0,'#7FCBD6'],[1,'#58AFC2']]),5)+R(-25,-52,50,42,'#A6DEE6',5,OP(.7))+C(0,-88,20,'#FFF6E4')+C(0,-88,16.4,'#E2EEF9')+L('M0 -104V-72M-16 -88H16','#FFF6E4',2.6)+P('M-14 -96Q-6 -103 2 -102L-10 -80Q-16 -86 -14 -96Z',WH,OP(.55))+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return E(Math.cos(a)*21,-88+Math.sin(a)*21,6.4,4.4,i%2?'#5FB46A':'#8ED27A',` transform="rotate(${i*30+90} ${n(Math.cos(a)*21)} ${n(-88+Math.sin(a)*21)})"`)}).join('')+[[0,'#FF7A7A'],[2.1,'#FFD95A'],[4.2,'#FF7A7A']].map(([a,c])=>C(Math.cos(a)*21,-88+Math.sin(a)*21,3,c)).join('')+T(0,-67,1,starF(8))+C(22,-56,3.6,'#FFD95A')+C(21,-57,1.2,WH,OP(.9))+E(0,3,42,6,'#3A2414',OP(.12))+P('M-34 2H34L40 12H-40Z','#FF9A6A')+P('M-28 4H28L31 9H-31Z','#FFC89A'));
// 電暖爐：外面有白色圍欄（小朋友不會碰到）
const heater=(x,y,k)=>at(x,y,k,E(0,0,48,7,'#3A2414',OP(.16))+C(0,-28,62,grad('ht',[[0,'#FFB04A',.5],[1,'#FFB04A',0]],{rad:1}))+R(-26,-52,52,50,'#8A6E9A',9)+R(-26,-52,52,9,'#A98CB8',6)+R(-20,-40,40,30,'#4A3450',6)+R(-18,-38,36,26,grad('hf',[[0,'#FFD86A'],[.6,'#FF9A3A'],[1,'#F2653A']]),5)+L('M-14 -32H14M-14 -25H14M-14 -18H14','#FFF2B8',2.6,OP(.85))+C(-12,-46.6,2.2,'#FFD95A')+C(-5,-46.6,2.2,'#FFFFFF')+R(-22,-3,8,5,'#5A4460',2)+R(14,-3,8,5,'#5A4460',2)+
 `<g stroke="#FFFFFF" stroke-linecap="round" fill="none"><path d="M-42 6V-34M-28 8V-32M-14 9V-31M0 9V-31M14 9V-31M28 8V-32M42 6V-34" stroke-width="3.6"/><path d="M-42 -34Q0 -28 42 -34M-42 -2Q0 5 42 -2" stroke-width="4.6"/></g>`+C(-42,-35,3.6,'#FF9AB8')+C(42,-35,3.6,'#FF9AB8'));
// 矮櫃：一格一格的收納盒，上面有玩具
const cubby=(x,y,k,m)=>at(x,y,k,(()=>{const w=m*30+8;let g=E(0,1,w/2+6,5,'#3A2414',OP(.14))+R(-w/2,-46,w,46,'#E2A866',4)+R(-w/2,-46,w,5,'#FFD9A0',3);const cs=['#FF8A8A','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9AC8'];const ic=[a=>P(starD(...a,4.4),WH),a=>P(heartD(...a,3.8),WH),a=>C(...a,3.4,WH),a=>P(moonD(...a,4),WH)];
 for(let i=0;i<m;i++){const a=-w/2+4+i*30;g+=R(a+1.6,-39,26.8,35,'#9A6434',3,OP(.5));if(i%4===3)g+=[[6,'#7EC6F0',24],[11,'#FF9AB8',27],[16,'#FFD95A',22],[21,'#8ED27A',26]].map(([b,c,h])=>R(a+b-2,-4-h,4.4,h,c,1)).join('');else g+=R(a+3,-30,24,26,cs[i%6],4)+R(a+3,-30,24,5,lt(cs[i%6],.35),3)+ic[i%4]([a+15,-14])}return g})());
D.class71=()=>{const p=A.P,fy=p?196:232,st=A.stage;let s='';
 // 牆：暖暖的杏桃色，小星星壁紙，下面是薄荷綠的腰板
 s+=band(0,fy,grad('wl',[[0,'#FFE9C4'],[.5,'#FFF6E2'],[1,'#FFE4E2']]))+dots(0,fy-38,'star',['#FFD27A','#FFB8C8','#B8DCF4'],{a:.6,r:2.3,sx:50,sy:34})+wains(fy-(p?26:40),fy,'#8FD3C6',{rail:'#FFF8E8',dots:['#FFD95A','#FF9AB8','#FFFFFF','#7EC6F0']});
 s+=wood(fy,'#FFE2B2','#F3BE84','#C07E48',71);
 if(p){
  s+=winW(286,fy-27,176,118,.86)+coats(660,fy-70,.92,3)+at(652,fy-104,1,C(1,2,20,'#3A2414',OP(.12))+C(0,0,20,'#7E8CE8')+C(0,0,16.6,'#5A68C8')+T(0,.6,1,starF(8.4)))+cubby(640,fy+3,.92,4);
  s+=heater(150,fy+16,.92)+soft(150,fy+22,120,50,'#FFB45A',.42,'h');
 }else{
  s+=winW(208,fy-46,214,122,.98)+cubby(214,fy+3,1,7)+T(X(150),Y(fy+3)-46*U,U*1.1,ITEM.globe())+T(X(196),Y(fy+3)-46*U,U*1.1,ITEM.blk())+T(X(300),Y(fy+3)-46*U,U*1.1,ITEM.duck())+T(X(336),Y(fy+3)-46*U,U*1.05,ITEM.bookl());
  // 公布欄：朋友的照片和愛心；上面是星星班的大星星
  s+=at(440,fy-104,.96,R(-60,-34,124,76,'#3A2414',5,OP(.12))+R(-62,-38,124,76,'#C98A52',5)+R(-62,-38,124,3,'#EDB97E',2)+R(-57,-33,114,66,'#BFE6E0',3)+[[-50,-27],[50,-27],[-50,27],[50,27]].map(([a,b])=>P(starD(a,b,3),WH,OP(.8))).join('')+[[-38,-14,'#FF9AB8','#FFE4EC'],[0,-16,'#7EC6F0','#E2F2FC'],[38,-13,'#FFCB4D','#FFF4D0'],[-20,16,'#8ED27A','#E6F6DC'],[20,17,'#B8A4F4','#EEE8FC']].map(([a,b,c,c2],i)=>`<g transform="rotate(${[-5,3,6,4,-4][i]} ${a} ${b})">${R(a-14,b-14,28,29,WH,2)}${R(a-11.6,b-11.6,23.2,18,c2,1.4)}${C(a-4.6,b-.4,5,i%2?'#FFC98A':'#F2DCC0')}${C(a+5,b-.4,5,i%2?'#CBCBDB':'#FFC8D4')}${C(a-6,b-1,.8,'#3A2A3A')}${C(a-3.2,b-1,.8,'#3A2A3A')}${C(a+3.6,b-1,.8,'#3A2A3A')}${C(a+6.4,b-1,.8,'#3A2A3A')}${P(heartD(a,b+10.4,2.4),c)}${C(a,b-14,2,'#FF6A6A')}</g>`).join(''));
  s+=at(578,fy-134,.96,C(1,2.4,21,'#3A2414',OP(.12))+C(0,0,21,'#7E8CE8')+C(0,0,17.6,'#5A68C8')+[[-11,-9],[12,-7],[-10,10],[11,10]].map(([a,b])=>C(a,b,1.1,WH,OP(.85))).join('')+T(0,.6,1,starF(9)));
  s+=coats(578,fy-92,.92,4)+at(578,fy-2,.92,E(0,2,58,4,'#3A2414',OP(.12))+R(-54,-15,108,15,'#E2A866',3)+R(-54,-15,108,4,'#FFD9A0',2)+[['#FF8A8A',-42],['#7EC6F0',-14],['#8ED27A',14],['#FFCB4D',42]].map(([c,a])=>P(`M${a-10} -15V-21Q${a-10} -24 ${a-6} -23.4L${a-2} -19V-15ZM${a+1} -15V-21Q${a+1} -24 ${a+5} -23.4L${a+9} -19V-15Z`,c)+R(a-10,-16.6,19,2,WH,1)).join(''));
  s+=doorC(678,fy+2,1.02)+clock(746,fy-104,13,'#FF9AB8');
  s+=heater(754,fy+22,1)+soft(754,fy+30,150,60,'#FFB45A',.42,'h');
 }
 // 掛飾和燈：手套、毛帽、星星
 const gy=st?(p?70:52):(p?14:12),gk=['mitten','star','mitten','heart'],gc=['#FF8A8A','#FFD24A','#7EC6F0','#FF9AB8','#8ED27A','#FFD24A','#B8A4F4','#FF8A6A'];
 s+=(p?garl(-30,gy,420,gy,13,gk,gc,30)+garl(420,gy,840,gy,13,gk,gc,30):garl(-20,gy,270,gy,12,gk,gc,32)+garl(270,gy,540,gy,12,gk,gc,32)+garl(540,gy,820,gy,12,gk,gc,32));
 if(!st)s+=(p?[[150,24,'#FF9A6A'],[700,30,'#7EB8E8']]:[[60,26,'#FF9A6A'],[368,34,'#FFCB4D'],[640,28,'#7EB8E8']]).map(([x,l,c])=>pend(x,l,c,1.05)).join('');
 // 冬天早上的陽光照進來，窗外是冷的、屋裡是暖的
 if(!LT)s+=ray(p?[[130,fy-24],[430,fy-24],[760,400],[250,400]]:[[112,fy-40],[304,fy-40],[520,400],[250,400]],'#FFF9E4',.42,'w');
 s+=patch(p?330:300,p?276:312,p?120:150,p?44:34,p?40:46,.36);
 // 大星星地毯
 const rx=p?420:452,ry=p?318:346,rw=p?150:172,rh=p?44:40;
 s+=`<g transform="translate(${n(X(rx))} ${n(Y(ry))}) scale(${U.toFixed(3)})">${E(0,4,rw+4,rh+3,'#3A2414',OP(.14))}${[['#FF8A8A',1],['#FFB45E',.88],['#FFE07A',.76],['#9BD98A',.64],['#7EC6F0',.52],['#6A78D8',.4]].map(([c,f])=>E(0,0,rw*f,rh*f,c)).join('')}<g transform="scale(1 ${(rh/rw*1.7).toFixed(3)})">${P(starD(0,0,rw*.27,.52),'#FFE07A',` stroke="#FFE07A" stroke-width="10" stroke-linejoin="round"`)}</g>${E(-rw*.3,-rh*.62,rw*.34,rh*.1,WH,OP(.28))}</g>`;
 if(!LT)s+=vig('#E0782E',.13);
 // 圓桌：熱可可和餅乾
 const tbl=(x,y,k)=>at(x,y,k,E(0,1,56,8,'#3A2414',OP(.16))+R(-6,-30,12,30,'#B8743E',3)+E(0,-1,22,5,'#9A5E30')+E(0,-30,58,14,'#B8743E')+E(0,-33,58,14,'#FFE2B4')+E(0,-33.6,50,11,'#FFF1D6')+E(-14,-37,20,4,WH,OP(.5))+T(-20,-33,1.05,cupI('#FF8A8A'))+T(24,-34,1.05,cupI('#7EC6F0'))+T(2,-29,1,E(0,0,14,4.4,'#D8E0F0')+E(0,-1,14,4.4,WH)+[[-7,-3],[0,-4.6],[7,-3]].map(([a,b],i)=>P(i===1?starD(a,b,5):heartD(a,b,3.8),'#E8A050')).join('')));
 if(p){s+=E3(plantB(752,fy+40,.9,'#7EB8E8'))+tbl(232,280,1.05);
  s+=kid(100,296,72,'cat',{pose:'hold',item:HO.cocoa('#8ED27A'),cl:'#FF8A8A',happy:1,headX:HT.beanie('#7EC6F0')})+kid(386,288,70,'chick',{pose:'wave',cl:'#B8A4F4',headX:scarf('#FF8A6A')})+kid(540,326,72,'bunny',{pose:'sit',cl:'#7EC6F0',happy:1,look:.6})+kid(700,286,72,'bear',{cl:'#8ED27A',pose:'wave',happy:1,headX:HT.beanie('#FFCB4D')});
  s+=F3(at(90,392,1,E(0,1,26,5,'#3A2414',OP(.14))+R(-22,-9,44,9,'#7EC6F0',2)+R(-19,-7.4,38,5,WH,1)+R(-18,-18,38,9,'#FF9AB8',2)+R(-15,-16.4,32,5,WH,1)+T(0,-18,1,starF(6.4))))+F3(at(652,372,1.1,ITEM.blk())+at(716,380,1,E(0,1,14,3,'#3A2414',OP(.14))+C(0,-10,11,'#FF9AB8')+P('M-11 -10Q0 -3 11 -10Q9 -16 0 -16Q-9 -16 -11 -10Z','#FFE07A')));
 }else{
  s+=E3(plantB(28,fy+40,1.15,'#7EB8E8')+at(80,312,1.1,E(0,1,40,6,'#3A2414',OP(.14))+P('M-38 -4Q-42 -34 -8 -38Q34 -40 38 -8Q36 4 0 4Q-34 4 -38 -4Z',grad('bb',[[0,'#B9A6F6'],[1,'#8E7AE0']]))+P('M-24 -28Q-8 -36 8 -34',"none",' stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".5"')+P('M-30 -10Q0 0 34 -14L36 -4Q0 12 -36 -2Z','#FF9AB8')+[[-20,-3],[0,1],[20,-4]].map(([a,b])=>C(a,b,2.4,'#FFF0D0')).join('')))+tbl(246,322,1.12);
  s+=kid(168,334,76,'cat',{pose:'hold',item:HO.cocoa('#8ED27A'),cl:'#FF8A8A',happy:1,look:.7,headX:HT.beanie('#7EC6F0')})+kid(328,338,76,'bunny',{pose:'wave',cl:'#7EC6F0',skirt:'#BFE4FA',happy:1,headX:scarf('#FFCB4D')});
  s+=kid(420,354,74,'bear',{pose:'sit',cl:'#8ED27A',happy:1,look:.6})+at(462,360,1.25,ITEM.blk())+kid(506,356,72,'chick',{pose:'sit',cl:'#B8A4F4',arms:'clap',look:-.6})+kid(620,330,76,'puppy',{pose:'wave',cl:'#FFCB4D',happy:1,headX:HT.beanie('#FF8A8A')});
  s+=F3(at(38,388,1.35,E(0,1,30,5,'#3A2414',OP(.14))+P('M-26 -18H26L20 0H-20Z','#E2A866')+L('M-24 -12H24M-22 -6H22','#B87A42',1.5)+C(-13,-21,8,'#FF8A8A')+C(3,-24,9,'#7EC6F0')+C(16,-20,7.4,'#FFD95A')+L('M-19 -23Q-12 -17 -6 -23M-4 -28Q4 -20 11 -27M10 -21Q16 -16 22 -21',WH,1.3,OP(.7))+L('M20 -20Q40 -14 36 -2Q30 8 48 4','#FFD95A',2)))+(st?'':F3(at(742,384,1.25,E(0,1,26,5,'#3A2414',OP(.14))+R(-22,-9,44,9,'#7EC6F0',2)+R(-19,-7.4,38,5,WH,1)+R(-18,-18,38,9,'#FF9AB8',2)+R(-15,-16.4,32,5,WH,1)+R(-20,-26,36,8,'#8ED27A',2)+R(-17,-24.6,30,4.6,WH,1)+T(0,-26,1,starF(6.4)))));
 }
  return s};
/* ================= 第 73 章：操場的闖關接力跑道（鑽小山洞 → 送沙包 → 跑到終點） ================= */
// 校舍：彩色窗戶、大時鐘（沒有字）、旗子
const school=(x,y,k)=>at(x,y,k,(()=>{let g=E(0,1,150,5,'#2A4A3A',OP(.14))+R(-140,-62,280,62,'#FFE9C8')+R(-140,-62,280,9,'#FFD29A')+P('M-148 -62L-134 -80H134L148 -62Z','#F2866E')+P('M-148 -62L-134 -80H-40L-44 -62Z','#FFA48C',OP(.6));
 g+=R(-34,-88,68,88,'#FFF4DE')+P('M-42 -86L0 -114L42 -86Z','#7EB8E8')+P('M-42 -86L0 -114L6 -110L-30 -86Z','#A6D4F6')+C(0,-84,11,'#FFB45E')+C(0,-84,8.6,WH)+L('M0 -84V-90M0 -84L4 -82','#5A4A7A',1.6)+L('M0 -114V-134','#B8C4DC',2)+P('M1 -134H22L17 -128L22 -122H1Z','#FFCB4D')+P(starD(10,-128,3.4),WH);
 const cs=['#8ED2C8','#FFCB6A','#FF9AB8','#9AC4F4','#B8A4F4','#8ED27A'];[-128,-104,-80,-56,38,62,86,110].forEach((a,i)=>{g+=R(a,-46,18,24,cs[i%6],3)+R(a+2.4,-43.6,13.2,19.2,'#D6F0FF',2)+L(`M${a+9} -43V-25M${a+3} -34H${a+15}`,WH,1.4)+P(`M${a+3} -28L${a+9} -43H${a+13}L${a+6} -26Z`,WH,OP(.4))});
 g+=[-1,1].map(q=>R(q*14-10,-34,20,34,q<0?'#58AFC2':'#6CBECF',3)+R(q*14-6.6,-30,13.2,15,'#CFF0F6',2)).join('')+C(-5,-14,1.4,'#FFD95A')+C(5,-14,1.4,'#FFD95A')+R(-30,-2,60,4,'#E0C090',1);
 return g+[-120,-90,-62,58,92,122].map((a,i)=>C(a,-3,8,i%2?'#7CC870':'#8ED88A')+C(a+8,-2,6,'#6CBC66')).join('')})());
// 小山洞：綠色小山丘，洞口有彩色圈圈（給小朋友鑽的）
const cave=(x,y,k)=>at(x,y,k,E(4,2,84,10,'#5A2A1A',OP(.18))+P('M-82 0Q-78 -50 -44 -62Q-22 -82 8 -76Q42 -78 58 -50Q82 -34 82 0Q0 10 -82 0Z',grad('cv',[[0,'#A8E48A'],[1,'#5DB866']]))+P('M-60 -36Q-46 -60 -24 -64Q-2 -78 22 -70','none',' stroke="#D8F8BC" stroke-width="5" stroke-linecap="round" opacity=".75"')+
 P('M-36 3V-20Q-36 -52 0 -52Q36 -52 36 -20V3Z','#FF7A7A')+P('M-30 4V-20Q-30 -46 0 -46Q30 -46 30 -20V4Z','#FFD24A')+P('M-24 4V-19Q-24 -40 0 -40Q24 -40 24 -19V4Z','#5CC0F0')+P('M-18.6 4V-18Q-18.6 -34 0 -34Q18.6 -34 18.6 -18V4Z',grad('ci',[[0,'#3E4A86'],[1,'#7A86C8']]))+P('M-18.6 4V0Q0 -6 18.6 0V4Z','#C8D4FF',OP(.45))+L('M-27 -20Q-26 -40 -8 -45',WH,2.4,OP(.7))+
 [[-58,-18,'#FFFFFF'],[-50,-42,'#FF9AB8'],[56,-24,'#FFD95A'],[62,-10,'#FFFFFF'],[40,-58,'#FFB36A'],[-14,-66,'#C8B4F8']].map(([a,b,c])=>flw(a,b,5,c)).join('')+T(46,-66,.95,L('M0 6V-24','#FFFFFF',2.4)+P('M1 -24H22L16 -17L22 -10H1Z','#8E7AE8')+P(starD(9,-17,4),'#FFE07A'))+[[-74,-1],[74,0]].map(([a,b])=>L(`M${a-4} ${b}q-2 -7 -6 -9M${a} ${b}q0 -8 -1 -12M${a+4} ${b}q1 -7 5 -9`,'#4FA858',2.2)).join(''));
// 沙包：小袋子（星星、愛心）
const bagS=(x,y,k,c)=>at(x,y,k,E(0,0,10,2.6,'#5A2A1A',OP(.18))+P('M-10 -2Q-12 -12 -5 -12Q0 -9 5 -12Q12 -12 10 -2Q0 2 -10 -2Z',c)+P(starD(0,-6,3.2),WH)+HI(-5.4,-9,2,1.1,.6));
const sandT=(x,y,k)=>at(x,y,k,E(0,1,42,6,'#5A2A1A',OP(.18))+R(-34,-26,5,27,'#B8743E',1)+R(29,-26,5,27,'#B8743E',1)+R(-40,-30,80,7,'#E8A860',2)+R(-40,-30,80,2.6,'#FFD9A0',1)+P('M-40 -23H40V-14Q35 -9 30 -14Q25 -9 20 -14Q15 -9 10 -14Q5 -9 0 -14Q-5 -9 -10 -14Q-15 -9 -20 -14Q-25 -9 -30 -14Q-35 -9 -40 -14Z','#7EC6F0'))+at(x-19*k*U/(W/800),y,k,T(0,-30,1,P('M-13 -11H13L10 0H-10Z','#D89A5A')+L('M-11 -7H11M-10.4 -3.4H10.4','#B87A42',1.2)+[['#FF7A7A',-7],['#FFCB4D',0],['#8ED27A',7]].map(([c,a])=>E(a,-12,5.4,4.4,c)+P(starD(a,-12.4,2),WH)).join('')))+at(x+17*k*U/(W/800),y,k,T(0,-30,1,E(0,-1,15,3.6,'#FFFFFF')+['#7EC6F0','#FF9AB8','#FFCB4D'].map((c,i)=>P(`M${-13+i*9} -2Q${-14+i*9} -10 ${-9+i*9} -10Q${-6+i*9} -8 ${-4+i*9} -10Q${-1+i*9} -9 ${-3+i*9} -2Z`,c)).join('')));
// 終點拱門：氣球、星星
const goalG=(x,y,k)=>at(x,y,k,E(-62,2,16,4,'#5A2A1A',OP(.18))+E(62,2,16,4,'#5A2A1A',OP(.18))+R(-67,-104,10,106,WH,3)+R(57,-104,10,106,WH,3)+[0,1,2,3,4,5].map(i=>P(`M-67 ${-96+i*17}l10 -6v8l-10 6zM57 ${-96+i*17}l10 -6v8l-10 6z`,i%2?'#7EC6F0':'#FF8A8A')).join('')+
 R(-72,-118,144,24,'#FFCB4D',8)+R(-72,-118,144,8,'#FFE79A',6)+R(-66,-112,132,13,WH,4)+Array.from({length:22},(_,i)=>R(-65+i*6,-111.4+(i%2?6:0),6,6,'#5A6AA8',0,OP(.85))).join('')+T(0,-124,1,starF(15))+[[-62,-122],[62,-122]].map(([a,b],j)=>[[-9,2,'#FF8A8A'],[9,3,'#7EC6F0'],[0,-9,'#FFD95A'],[-3,10,'#8ED27A'],[11,-9,'#FF9AC8'],[-12,-9,'#B8A4F4']].map(([u,v,c])=>C(a+u,b+v,9,c)+HI(a+u-3,b+v-3.4,2.4,1.7,.65)).join('')).join('')+
 P('M-58 -40Q0 -32 58 -40','none',' stroke="#FF6A7A" stroke-width="5"')+P('M-58 -41Q0 -33 58 -41','none',' stroke="#FFFFFF" stroke-width="1.4" opacity=".7"')+P(starD(0,-36,7),'#FFE07A'));
// 加油帳篷：星星班（黃）、月亮班（藍）
const tentC=(x,y,k,c,kd)=>at(x,y,k,E(0,1,48,5,'#2A4A3A',OP(.16))+R(-43,-56,4,57,'#FFFFFF',1)+R(39,-56,4,57,'#FFFFFF',1)+R(-40,-50,80,42,lt(c,.72),2,OP(.85))+P('M-50 -54Q-24 -60 0 -88Q24 -60 50 -54Z',c)+P('M-18 -57Q-8 -66 0 -88Q8 -66 18 -57Z',WH,OP(.75))+[-4,-3,-2,-1,0,1,2,3].map(i=>P(`M${i*12.5} -55h12.5v5a6.25 6 0 0 1 -12.5 0z`,i%2?c:WH)).join('')+C(0,-32,13,WH)+T(0,-31.6,1,kd==='moon'?moonF(8.6,'#FFD24A'):starF(8.4))+L('M0 -88V-98',WH,2)+P('M1 -98H15L11 -93.6L15 -89H1Z',dk(c,.06))+R(-34,-12,68,5,'#E0A668',2)+R(-30,-7,4,8,'#B87A42')+R(26,-7,4,8,'#B87A42'));
// 喝水休息的地方：傘、水壺、毛巾、愛心小箱子
const waterT=(x,y,k)=>at(x,y,k,E(0,1,44,6,'#2A4A3A',OP(.16))+R(-2,-94,4,94,'#D8DCEC',1)+P('M-52 -70Q-46 -104 0 -104Q46 -104 52 -70Q43 -76 34.6 -70Q26 -76 17.4 -70Q8.6 -76 0 -70Q-8.6 -76 -17.4 -70Q-26 -76 -34.6 -70Q-43 -76 -52 -70Z','#5CC8C0')+P('M-17.4 -70Q-16 -98 0 -104Q16 -98 17.4 -70Q8.6 -76 0 -70Q-8.6 -76 -17.4 -70Z',WH,OP(.85))+P('M34.6 -70Q32 -94 14 -102Q46 -100 52 -70Q43 -76 34.6 -70ZM-34.6 -70Q-32 -94 -14 -102Q-46 -100 -52 -70Q-43 -76 -34.6 -70Z','#FF9A7A',OP(.95))+R(-36,-26,5,26,'#B8743E',1)+R(31,-26,5,26,'#B8743E',1)+R(-40,-30,80,6,'#FFF4DE',2)+R(-40,-26,80,3,'#E0A668',1)+
 [['#7EC6F0',-31],['#FF9AB8',-21],['#8ED27A',-11]].map(([c,a])=>R(a-3.6,-46,7.2,16,c,2.4)+R(a-2.4,-50,4.8,4.6,WH,1.4)+HI(a-1.4,-40,1,4,.6)).join('')+R(2,-44,15,14,WH,2)+P(heartD(9.5,-36.6,4.4),'#FF7A9E')+R(6,-47,7,3.4,'#FF9AB8',1.4)+R(21,-36,15,6,'#FFE07A',2)+R(21,-41,15,5.4,'#FF9AB8',2));
const cone=(x,y,k,c='#FF8A4A')=>at(x,y,k,E(0,0,12,3,'#5A2A1A',OP(.18))+R(-11,-3.4,22,4.4,dk(c,.1),1.6)+P('M-7 -3L-2.4 -24H2.4L7 -3Z',c)+P('M-5.6 -10L-4.2 -16H4.2L5.6 -10Z',WH)+HI(-2.6,-18,.9,3,.6));
const hoop=(x,y,k,c)=>at(x,y,k,`<ellipse cx="0" cy="2" rx="21" ry="7" fill="none" stroke="#5A2A1A" stroke-width="4" opacity=".16"/><ellipse cx="0" cy="0" rx="21" ry="7" fill="none" stroke="${c}" stroke-width="4.4"/><path d="M-19 -2A21 7 0 0 1 4 -6.8" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".7"/>`);
D.field73=()=>{const p=A.P,st=A.stage,hz=p?168:176,ty=p?236:252;let s='';
 s+=band(0,hz+40,grad('sk',[[0,'#5FB8F4'],[.5,'#A6DCFB'],[1,'#EAF8FF']]));
 s+=soft(p?690:706,p?52:46,130,130,'#FFF2B8',.85,'sn')+at(p?690:706,p?52:46,1,C(0,0,22,'#FFE58A')+C(0,0,17,'#FFF3BC'));
 s+=cloud(120,p?70:58,.95)+cloud(400,p?44:40,.8)+cloud(590,p?100:86,.6,.9)+(p?'':cloud(290,96,.5,.85))+birds(p?300:500,p?90:70,1.1)+hotair(p?520:330,p?78:62,p?.6:.72,'#FF8A8A','#FFE08A')+(p?'':flyk(620,70,1.05,'#8E7AE8','#FFCB4D',44));
 s+=ridge(hz+4,44,731,'#B9DDEB',{soft:1,a:.9,w:170})+ridge(hz+8,26,732,'#A6D9A4',{soft:1,a:.95});
 s+=trow(hz+12,733,.62,'gdygpgd',{st:46})+school(p?250:196,hz+22,p?.78:1)+(p?'':trow(hz+14,735,.5,'gdg',{st:300}));
 s+=fence(hz+26,.7,'#FFFFFF',{a:.95})+hedge(hz+28,734,.6,'#7CCB66',{f:LT?0:16});
 // 草地
 s+=band(hz+26,400,grad('gr',[[0,'#A9E283'],[.35,'#8FD56C'],[1,'#78C45C']]))+[[90,hz+44,160],[420,hz+40,210],[720,hz+48,170]].map(([a,b,w])=>E(X(a),Y(b),w*U,7*U,'#C6F09C',OP(.55))).join('');
 // 跑道：磚紅色，白線彎彎的（越靠近越寬）
 const cv=(y,b)=>`M${n(-W*.5)} ${n(Y(y+b*1.9))}Q${n(W/2)} ${n(Y(y-b*2.1))} ${n(W*1.5)} ${n(Y(y+b*1.9))}`;
 const bt=p?348:358;
 s+=P(cv(ty-2,9)+`V${n(Y(bt+34))}Q${n(W/2)} ${n(Y(bt-10))} ${n(-W*.5)} ${n(Y(bt+34))}Z`,'#C8583E')+P(cv(ty,9)+`V${n(Y(bt+30))}Q${n(W/2)} ${n(Y(bt-13))} ${n(-W*.5)} ${n(Y(bt+30))}Z`,grad('tk',[[0,'#F79A74'],[1,'#EC7C5C']]));
 s+=[[.0,2],[.24,2.4],[.52,3],[.84,3.6]].map(([f,w])=>`<path d="${cv(ty+4+(bt-ty-4)*f,9+f*2.6)}" fill="none" stroke="#FFFFFF" stroke-width="${n(w*U)}" opacity=".92"/>`).join('');
 {const r=rng(739);let d='';for(let i=0;i<(LT?30:90);i++){const x=r()*W,y=Y(ty+10+r()*(bt-ty-20));d+=`M${n(x)} ${n(y)}h${n((3+r()*8)*U)}`}s+=L(d,'#FFC4A4',1.6*U,OP(.5))}
 if(!LT)s+=ray([[660,40],[760,40],[560,400],[120,400]],'#FFF6CC',.26,'f');
 s+=grass(hz+40,ty-8,LT?20:60,736,{fl:.2})+grass(p?368:380,400,LT?10:30,737,{fl:.35,k:1.2});
 // 彩旗
 const gy=st?(p?76:58):(p?22:20);s+=garl(-30,gy,270,gy+4,18,['flag','star'],['#FFCB4D','#7EA0F4','#FF8A8A','#8ED27A','#FFFFFF','#B8A4F4'],24)+garl(270,gy+4,540,gy+4,18,['flag','star'],['#FFCB4D','#7EA0F4','#FF8A8A','#8ED27A','#FFFFFF','#B8A4F4'],24)+garl(540,gy+4,830,gy,18,['flag','star'],['#FFCB4D','#7EA0F4','#FF8A8A','#8ED27A','#FFFFFF','#B8A4F4'],24);
 if(p){
  s+=tentC(200,ty-6,.92,'#FFC23A','star')+tentC(600,ty-6,.92,'#6E94F0','moon');
  s+=kid(320,ty+1,66,'bunny',{pose:'hold',item:HO.starfl(),cl:'#FFCB4D',happy:1})+kid(484,ty+1,66,'mouse',{pose:'hold',item:HO.moonfl(),cl:'#7E9CF0',happy:1});
  s+=cave(150,290,.84)+sandT(422,276,.84)+goalG(650,320,.74)+hoop(330,318,.95,'#FFD95A')+hoop(420,326,1,'#7EC6F0')+cone(250,340,1)+cone(520,344,1.05,'#FFC23A');
  s+=kid(110,386,68,'piglet',{pose:'hold',item:HO.pom('#FFCB4D'),cl:'#FF9AB8',happy:1,headX:HT.band('#FFCB4D')})+kid(300,392,68,'puppy',{pose:'hold',item:HO.pom('#7EA0F4'),cl:'#7E9CF0',happy:1,headX:HT.band('#6E94F0')});
 }else{
  s+=tentC(330,ty-10,1,'#FFC23A','star')+tentC(486,ty-10,1,'#6E94F0','moon')+waterT(66,ty+2,.98);
  s+=kid(252,ty-3,70,'bunny',{pose:'hold',item:HO.starfl(),cl:'#FFCB4D',happy:1,headX:HT.band('#FF8A6A')})+kid(296,ty+1,68,'lamb',{pose:'clap',cl:'#FFCB4D',look:.5})+kid(530,ty-1,68,'mouse',{pose:'hold',item:HO.moonfl(),cl:'#7E9CF0',happy:1})+kid(574,ty+1,70,'puppy',{pose:'wave',cl:'#7E9CF0',happy:1,headX:HT.band('#FFE07A')})+kid(150,ty-3,88,'lamb',{pose:'hold',item:HO.whist(),cl:'#FF8A8A',adult:1,look:.6,headX:HT.cap('#FF8A8A')});
  s+=cave(152,334,1)+hoop(276,328,1.05,'#FFD95A')+hoop(330,332,1.05,'#7EC6F0')+hoop(384,330,1.05,'#8ED27A')+sandT(476,322,1.1)+bagS(424,344,1.1,'#FF9AB8')+bagS(500,344,1.1,'#7EC6F0')+goalG(680,336,1.02)+cone(306,350,1.05)+cone(410,352,1.1,'#FFC23A')+cone(616,352,1.05);
  s+=kid(232,394,80,'piglet',{pose:'hold',item:HO.pom('#FFCB4D'),cl:'#FFCB4D',happy:1,look:.5,headX:HT.band('#FFCB4D')})+kid(560,396,80,'chick',{pose:'hold',item:HO.pom('#7EA0F4'),cl:'#7E9CF0',happy:1,look:-.5});
  s+=F3(bushF(16,398,.8)+bed(120,400,.9,70)+bed(730,400,.9,80));
 }
 s+=bfly(p?560:386,p?210:206,1,'#FFD95A','#FFF0B0')+bfly(p?90:612,p?216:196,.9,'#C8B4F8','#E8DCFF');
 return s};
/* ================= 第 75 章：春天院子的愛心義賣會（幫山羊爺爺的圖書小屋修屋頂） ================= */
// 圖書小屋：屋頂像打開的書；有一塊藍色防水布補著，屋簷下放一個接水的桶子
const bookH=(x,y,k)=>at(x,y,k,E(0,2,92,8,'#2A4A3A',OP(.16))+R(-72,-66,144,66,grad('bh',[[0,'#FFF0D2'],[1,'#F6D8A8']]),4)+R(-72,-12,144,12,'#C98A5C',2,OP(.55))+[-60,-36,-12,12,36,60].map(a=>L(`M${a-10} -6h20`,'#A8683A',1.2,OP(.4))).join('')+
 P('M-92 -58Q-50 -78 0 -62Q50 -78 92 -58L84 -108Q44 -122 0 -106Q-44 -122 -84 -108Z','#5FB0A0')+P('M-86 -64Q-46 -82 0 -67V-102Q-42 -117 -79 -104Z','#FFFDF4')+P('M86 -64Q46 -82 0 -67V-102Q42 -117 79 -104Z','#FFF6E2')+[[-74,-94],[-74,-86],[-73,-78]].map(([a,b])=>L(`M${a} ${b}Q-42 ${b-10} -10 ${b+3}`,'#D8C8B0',1.8,OP(.9))).join('')+[[74,-94],[74,-86]].map(([a,b])=>L(`M${a} ${b}Q42 ${b-10} 10 ${b+3}`,'#D8C8B0',1.8,OP(.9))).join('')+L('M0 -106V-63','#4A9484',3)+
 // 補起來的地方
 `<g transform="rotate(-6 46 -84)">${P('M24 -98L64 -100L68 -74L28 -71Z','#6EA8F0')}${P('M24 -98L64 -100L65 -94L25 -92Z','#A6CCFA')}${[[28,-94],[61,-96],[64,-77],[31,-75]].map(([a,b])=>C(a,b,1.8,WH)).join('')}${L('M40 -98L44 -73M52 -99L56 -74','#4E8ADC',1.2,OP(.6))}</g>`+
 P('M-15 0V-32Q-15 -48 0 -48Q15 -48 15 -32V0Z','#9A5E30')+P('M-12 0V-31.6Q-12 -45 0 -45Q12 -45 12 -31.6V0Z',grad('bd',[[0,'#E8785E'],[1,'#C9543E']]))+C(7,-19,1.8,'#FFE07A')+T(0,-33,1,P('M-7 -3Q-3 -5 0 -2.4Q3 -5 7 -3V4Q3 2.4 0 4.6Q-3 2.4 -7 4Z',WH))+
 [-46,46].map(a=>R(a-16,-46,32,28,'#C98A52',4)+R(a-13,-43,26,22,'#FFF2C0',2)+[['#FF8A8A',-10],['#7EC6F0',-5.4],['#8ED27A',-.8],['#FFCB4D',3.8],['#B8A4F4',8.4]].map(([c,b],i)=>R(a+b-1.6,-22-10-(i%3)*3,4,10+(i%3)*3,c,.8)).join('')+R(a-13,-22,26,2,'#C98A52')+R(a-18,-17,36,5,'#E8A860',1.6)+[-10,0,10].map((b,i)=>flw(a+b,-19.6,3.8,['#FF9AB8','#FFFFFF','#FFD95A'][i])).join('')).join('')+
 R(-30,-1,60,4,'#D8B88A',1.4)+T(74,2,1,P('M-9 -14H9L7 0H-7Z','#7EC6F0')+E(0,-14,9,2.6,'#CDEBFA')+E(0,-14,6.6,1.6,'#5AAEE0')+L('M-9 -14Q0 -26 9 -14','#8A9AC8',1.6))+P('M74 -52q3 5 0 7.6q-3 -2.6 0 -7.6zM74 -34q2.6 4.4 0 6.6q-2.6 -2.2 0 -6.6z','#7EC6F0'));
// 義賣攤位：波浪布棚、愛心牌子、櫃台上擺滿東西（賣的小朋友畫在棚子和櫃台中間）
const stallB=(x,y,k,c)=>at(x,y,k,E(0,2,62,7,'#2A4A3A',OP(.17))+R(-54,-104,5,104,'#F6E2C0',1)+R(49,-104,5,104,'#F6E2C0',1)+R(-50,-98,100,68,lt(c,.72),2,OP(.8))+dotsL(c));
const dotsL=c=>[[-36,-74],[-26,-62],[36,-74],[26,-62],[-38,-88],[38,-88],[0,-90]].map(([a,b],i)=>i%2?P(heartD(a,b,3.2),WH,OP(.85)):P(starD(a,b,3.2),WH,OP(.85))).join('');
const stallF=(x,y,k,c,goods,ic)=>at(x,y,k,R(-58,-36,116,8,'#FFE2B0',2.4)+R(-58,-36,116,3,'#FFF6E2',2)+R(-54,-28,108,28,c,2)+[-3,-2,-1,0,1,2,3].map(i=>R(i*15.4-3.6,-28,7.2,28,WH,0,OP(.42))).join('')+P('M-56 -29H56V-22'+Array.from({length:8},(_,i)=>`a7 7 0 0 1 -14 0`).join('')+'Z',lt(c,.62))+C(0,-12,10,WH)+P(heartD(0,-12,5.8),'#FF6F94')+goods+
 Array.from({length:9},(_,i)=>{const a=-63+i*14,cc=i%2?WH:c;return P(`M${a} -106L${n(-48+(a+63)*96/126)} -125H${n(-48+(a+77)*96/126)}L${a+14} -106Z`,cc)+P(`M${a} -106.6h14v6a7 7 0 0 1 -14 0z`,i%2?'#F4F0FF':dk(c,.05))}).join('')+R(-49,-127,98,4,lt(c,.4),2)+C(0,-127,13,WH)+C(0,-127,11,c)+T(0,-127,1,ic));
const jarC=(a,c,h=15)=>R(a-6,-36-h,12,h,'#E8F6FF',3)+R(a-4.8,-36-h*.62,9.6,h*.56,c,2)+R(a-6.4,-38.4-h,12.8,3.8,dk(c,.05),1.4)+HI(a-3.6,-36-h*.5,1,h*.24,.8);
const GOOD={
 cake:()=>E(-39,-37,14,4,WH)+[[-45,-41],[-39,-43],[-33,-41]].map(([a,b])=>C(a,b,5.4,'#E8B06A')+C(a-1.6,b-1.4,1,'#8A5434')+C(a+1.8,b+.6,1,'#8A5434')).join('')+[[24,'#FF9AB8'],[35,'#FFE07A'],[46,'#B8E4C8']].map(([a,c])=>P(`M${a-4.6} -44H${a+4.6}L${a+3.4} -36H${a-3.4}Z`,'#E8A050')+C(a,-46,5,c)+C(a,-51,2,'#FF5F6E')).join('')+R(-13,-38.4,26,2.6,'#E8A050',1)+[-8,0,8].map((a,i)=>P(i===1?starD(a,-39.6,3.6):heartD(a,-39.4,2.8),['#FF8FB0','#FFD24A','#8ED2C8'][i])).join(''),
 craft:()=>[['#FF8A8A',-46],['#7EC6F0',-36],['#FFCB4D',-26]].map(([c,a])=>`<ellipse cx="${a}" cy="-41" rx="6" ry="4.4" fill="none" stroke="${c}" stroke-width="3"/><ellipse cx="${a}" cy="-41" rx="6" ry="4.4" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="2 3"/>`).join('')+L('M30 -36V-55M49 -36V-55M28 -55H51','#C8905A',2)+[['#B8A4F4',33.6],['#8ED27A',39.6],['#FF9AB8',45.6]].map(([c,a])=>L(`M${a} -55V-46`,'#E8DCC8',1)+P(starD(a,-43.6,3.6),c)).join('')+[['#8ED27A',-11],['#FF9AC8',0],['#B8A4F4',11]].map(([c,a])=>`<ellipse cx="${a}" cy="-37.4" rx="4.8" ry="2.4" fill="none" stroke="${c}" stroke-width="2.2"/>`).join(''),
 flower:()=>[[-44,'#7EC6F0',['#FF9AB8','#FFFFFF','#FFD95A']],[-26,'#FF9A8A',['#B8A4F4','#FFFFFF','#FF9AB8']],[26,'#8ED2C8',['#FFD95A','#FF8A8A','#FFFFFF']],[44,'#FFCB4D',['#FFFFFF','#FF9AC8','#C8B4F8']]].map(([a,c,f])=>L(`M${a} -46L${a-5} -55M${a} -46V-59M${a} -46L${a+5} -55`,'#4FA858',1.8)+flw(a-6,-56,4.2,f[0])+flw(a+6,-56,4.2,f[1])+flw(a,-61,4.6,f[2])+P(`M${a-6} -47H${a+6}L${a+4.4} -36H${a-4.4}Z`,c)+R(a-7,-48.4,14,3.4,lt(c,.4),1.4)).join('')+[-10,0,10].map((a,i)=>flw(a,-38.6,3.2,['#FFD95A','#FFFFFF','#FF9AB8'][i])).join(''),
 books:()=>T(-41,-36,.88,ITEM.books())+T(-22,-36,.8,ITEM.globe())+T(28,-36,.86,R(-13,-6,26,6,'#8ED27A',1.4)+R(-11,-4.8,23,3.4,WH,.8)+R(-11,-12,24,6,'#FF9AB8',1.4)+R(-9,-10.8,21,3.4,WH,.8)+R(-12,-18,23,6,'#7EC6F0',1.4)+R(-10,-16.8,20,3.4,WH,.8))+T(47,-36,.8,R(-9,-12,18,12,'#FF8A6A',2)+C(-5,0,3,'#5A4A6A')+C(5,0,3,'#5A4A6A')+R(-6,-17,8,6,'#FFCB4D',1.4)+R(-4.6,-15.6,5,3.6,'#CDEBFA',1))+P('M-12 -36L-11 -39.4Q-5 -41.4 0 -39Q5 -41.4 11 -39.4L12 -36Z','#7EC6F0')+P('M-10.6 -37.4Q-5 -39.4 0 -37.4Q5 -39.4 10.6 -37.4L10.2 -39.6Q5 -41.2 0 -39Q-5 -41.2 -10.2 -39.6Z',WH)};
// 愛心箱：客人把「愛心幣」放進來，一起修屋頂
const loveBox=(x,y,k)=>at(x,y,k,E(0,1,38,6,'#2A4A3A',OP(.17))+R(-30,-16,60,17,'#E2A866',3)+R(-30,-16,60,5,'#FFD9A0',2)+R(-22,-54,44,39,grad('lb',[[0,'#FF9EBB'],[1,'#FF6F94']]),7)+R(-22,-54,44,9,'#FFC4D6',6)+R(-10,-51,20,3.4,'#A83A5E',1.7)+C(0,-31,11.6,WH)+P(heartD(0,-31,7.4),'#FF5F88')+HI(-3.4,-34.6,2,1.2,.8)+[[-6,-60,-14],[7,-68,10]].map(([a,b,r])=>`<g transform="rotate(${r} ${a} ${b})">${C(a,b,7,'#FFCB4D')}${C(a,b,5.4,'#FFE79A')}${P(heartD(a,b+.4,3),'#FF7A9E')}</g>`).join('')+[[-25,-18],[24,-18],[14,-17]].map(([a,b])=>E(a,b,6,2.8,'#E8A82E')+E(a,b-1.4,6,2.8,'#FFD95A')+P(heartD(a,b-1.4,1.7),'#FF7A9E')).join(''));
const lovb=(x,y,k,L0)=>at(x,y,k,L0.map(([a,b,c])=>L(`M0 0Q${n(a*.3)} ${n(b*.5)} ${a} ${b+9}`,'#E8E0F0',1.1)+P(heartD(a,b,11),c)+HI(a-5,b-5,2.6,2,.6)).join(''));
const petal=(m,seed,y0,y1)=>{const r=rng(seed);let g='';for(let i=0;i<m;i++){const x=X(-20+r()*840),y=Y(y0+(y1-y0)*r()),q=(2+r()*1.6)*U;g+=E(x,y,q,q*.58,i%3?'#FFB8D2':'#FFDCE8',` transform="rotate(${Math.round(r()*180)} ${n(x)} ${n(y)})"`)}return g};
D.fair75=()=>{const p=A.P,st=A.stage,hz=p?164:172;let s='';
 s+=band(0,hz+40,grad('sk',[[0,'#7CC8F6'],[.5,'#BEE6FB'],[.86,'#FFF0E6'],[1,'#FFE6EC']]));
 s+=soft(p?130:110,p?54:48,130,130,'#FFF6C8',.8,'sn')+at(p?130:110,p?54:48,1,C(0,0,20,'#FFEBA0')+C(0,0,15.6,'#FFF7D0'));
 s+=cloud(p?420:270,p?52:46,.85)+cloud(p?660:560,p?92:62,.72)+(p?'':cloud(420,88,.46,.85))+birds(p?560:480,p?62:52,1.1)+(p?'':hotair(664,58,.66,'#FF9AC8','#FFF0B0'));
 s+=ridge(hz+4,46,751,'#C6D8F4',{soft:1,a:.85,w:180})+ridge(hz+8,30,752,'#BFE3B4',{soft:1,a:.95})+trow(hz+13,753,.6,'pgpyppg',{st:44});
 s+=fence(hz+24,.68,'#FFFFFF',{gap:p?[[190,610]]:[[290,510]],a:.95});
 s+=band(hz+24,400,grad('gr',[[0,'#BDEB93'],[.4,'#A2DE7C'],[1,'#86CE68']]))+[[110,hz+42,150],[430,hz+60,220],[700,hz+44,150],[210,340,170],[620,360,180]].map(([a,b,w])=>E(X(a),Y(b),w*U,8*U,'#D6F6AC',OP(.5))).join('');
 // 石板小路：從圖書小屋彎到前面
 {const c0=400,top=hz+(p?46:52);const e=t=>{const y=top+(402-top)*t,w=(p?34:26)+t*(p?150:112),m=c0+Math.sin(t*2.6)*(p?26:30);return [m-w,m+w,y]};let a='',b='';for(let i=0;i<=12;i++){const [l,r1,y]=e(i/12);a+=(i?'L':'M')+n(X(l))+' '+n(Y(y));b='L'+n(X(r1))+' '+n(Y(y))+b}s+=P(a+b+'Z','#E8C79A')+P(a+b+'Z',grad('pt',[[0,'#FFEFD0'],[1,'#F6DAB0']]),` transform="translate(0 ${n(-2*U)})"`);
  const r=rng(757),cs=['#FFE0C8','#E8D8F4','#D4EADC','#FFEBC0','#FBD6DC'];for(let j=0;j<9;j++){const t=(j+.5)/9.2,[l,r1,y]=e(t),m=5;for(let i=0;i<m;i++){const x=l+(r1-l)*((i+.5+(j%2?.24:-.12))/m);if(x<l+5||x>r1-5)continue;const w=(r1-l)/m*.4*(.86+r()*.2);s+=E(X(x),Y(y),w*W/800,(3.4+t*5)*U,cs[Math.floor(r()*5)])}}}
 if(!LT)s+=ray([[60,40],[170,40],[640,400],[250,400]],'#FFF8D4',.24,'f');
 s+=grass(hz+34,396,LT?26:96,754,{fl:.34,no:p?[[210,600,hz,400]]:[[268,540,hz,400]]});
 s+=bookH(400,hz+(p?46:54),p?1.02:1.16);
 // 掛旗和燈籠：愛心、小花
 const gk=['heart','flag','star'],gc=['#FF8FB0','#FFD24A','#8ED2C8','#B8A4F4','#FF9A7A','#8ED27A','#FFFFFF'],gy=st?(p?78:60):(p?26:24);
 s+=garl(-30,gy-6,270,gy,20,gk,gc,24)+garl(270,gy,530,gy,20,gk,gc,24)+garl(530,gy,830,gy-6,20,gk,gc,24);
 const S4={cake:['#FF8FB0',GOOD.cake,()=>T(0,2,.9,P('M-6 -2H6L4.4 6H-4.4Z','#FFE2B0')+C(0,-3,5.6,WH)+C(0,-8,2,'#FF5F6E'))],craft:['#5FBFB4',GOOD.craft,()=>P(starD(0,0,7),'#FFE07A')],flower:['#A98CF0',GOOD.flower,()=>flw(0,0,7,WH)],books:['#FFA64A',GOOD.books,()=>P('M-8 -4Q-4 -6 0 -3Q4 -6 8 -4V5Q4 3 0 5.6Q-4 3 -8 5Z',WH)]};
 const stall=(x,y,k,nm,kd,o)=>{const [c,g,ic]=S4[nm];return stallB(x,y,k,c)+kid(x,y-21*k*U*400/H,70*k,kd,Object.assign({happy:1},o))+stallF(x,y,k,c,g(),ic())};
 if(p){
  s+=tree(26,hz+62,1.5,'p')+tree(778,hz+58,1.5,'p');
  s+=stall(166,hz+106,1.02,'cake','bear',{cl:'#FFE4EC',headX:HT.chef()})+stall(640,hz+106,1.02,'craft','puppy',{cl:'#FFE07A',pose:'wave'});
  s+=lovb(404,hz+110,1,[[-13,-34,'#FF8FB0'],[12,-40,'#FFCB4D'],[0,-56,'#8ED2F4']])+loveBox(404,hz+116,1.02);
  s+=kid(300,318,72,'cat',{pose:'hold',item:HO.heartc(),cl:'#8ED27A',happy:1})+kid(540,316,72,'bunny',{pose:'hold',item:HO.cookb(),cl:'#7EC6F0',happy:1});
  s+=F3(bed(110,372,1,80)+bed(690,376,1,80));
 }else{
  s+=tree(8,hz+76,1.9,'p')+tree(792,hz+72,1.9,'p')+tree(236,hz+36,.9,'p')+tree(566,hz+34,.86,'g');
  s+=stall(126,hz+92,1.06,'cake','bear',{cl:'#FFE4EC',headX:HT.chef()})+stall(674,hz+92,1.06,'craft','puppy',{cl:'#FFE07A',pose:'wave'});
  s+=lovb(302,hz+140,1,[[-12,-84,'#FF8FB0'],[13,-92,'#FFCB4D'],[0,-110,'#8ED2F4']])+lovb(748,hz+104,1,[[-12,-90,'#B8A4F4'],[13,-82,'#8ED2C8'],[1,-108,'#FF9A7A']])+stall(226,hz+152,1.06,'books','chick',{cl:'#8ED2F4',pose:'wave'})+stall(574,hz+152,1.06,'flower','piglet',{cl:'#8ED27A',pose:'wave'});
  s+=loveBox(400,hz+136,1.1);
  s+=kid(330,356,76,'cat',{pose:'hold',item:HO.heartc(),cl:'#8ED27A',happy:1,look:.6})+kid(474,360,76,'bunny',{pose:'hold',item:HO.cookb(),cl:'#7EC6F0',happy:1})+kid(st?650:692,366,94,'lamb',{pose:'hold',item:HO.bouq(),cl:'#FF9A7A',adult:1,look:-.5})+(st?'':kid(740,372,74,'cat',{cl:'#B8A4F4',c:'#E8E0F0',pose:'hold',item:HO.braid(),happy:1,look:-.6}))+kid(120,366,76,'mouse',{cl:'#FFCB4D',pose:'hold',item:HO.heartc(),happy:1,look:.6});
  s+=F3(bushF(10,400,.86,{cs:['#FF9AB8','#FFFFFF','#FFD95A','#FFB36A','#C8B4F8']})+bed(220,402,.95,84)+bed(604,402,.95,84)+bushF(796,402,.8,{cs:['#FFD95A','#FF9AB8','#FFFFFF','#C8B4F8','#FFB36A']}));
 }
 s+=petal(LT?10:34,755,p?110:96,392)+bfly(p?280:352,p?196:226,1,'#FFD95A','#FFF0B0')+bfly(p?560:628,p?236:196,1,'#8ED2F4','#D0F0FF');
 return s};
/* ================= 第二階段：第 71～75 章其他場景 —— 教室裡的（door71、block72、calm72、castle72、shelf74、shop74、pot74） ================= */
// 教室的牆和地板：w＝牆三個顏色、dc＝壁紙小圖顏色、wn＝腰板、f＝地板 [亮,暗,線]
const room3=(fy,o)=>{const p=A.P;return band(0,fy,grad('rw'+o.id,[[0,o.w[0]],[.5,o.w[1]],[1,o.w[2]]]))+dots(0,fy-38,o.dk||'star',o.dc,{a:.55,r:2.3,sx:50,sy:34})+wains(fy-(p?26:40),fy,o.wn,{rail:o.rl||'#FFF8E8',dots:o.nd||['#FFD95A','#FF9AB8','#FFFFFF','#7EC6F0']})+wood(fy,o.f[0],o.f[1],o.f[2],o.sd)};
const gar3=(k,c)=>{const p=A.P,gy=A.stage?(p?70:52):(p?14:12);return p?garl(-30,gy,420,gy,13,k,c,30)+garl(420,gy,840,gy,13,k,c,30):garl(-20,gy,270,gy,12,k,c,32)+garl(270,gy,540,gy,12,k,c,32)+garl(540,gy,820,gy,12,k,c,32)};
const pen3=L0=>A.stage?'':L0.map(([x,l,c])=>pend(x,l,c,1.05)).join('');
// 窗戶：外面是暖起來的院子（草地、樹、花）；ct＝窗簾 [亮,暗]，t＝'spr' 春天／'win' 冬天的晴天
const win3=(x,y,w,h,k,o={})=>{const q=k*U,x0=X(x)-w*q/2,y0=Y(y)-h*q,id='w3'+Math.round(x)+Math.round(w);const cp=clipR(id,`<rect x="0" y="0" width="${w}" height="${h}" rx="12"/>`);const wi=o.t==='win',ct=o.ct||['#9ADCC8','#5FBFA8'];
 let s=R(0,0,w,h,grad('w3s'+(wi?1:0),wi?[[0,'#9CC4EC'],[1,'#EEF4FA']]:[[0,'#86D0FA'],[1,'#EAF9FF']]))+C(w*.76,h*.26,26,'#FFF6C8',OP(.5))+C(w*.76,h*.26,16,'#FFEFA0')+P(`M${w*.08} ${h*.3}q12 -11 26 -4q9 -10 24 -4q13 -3 17 6q9 1 8 8H${w*.08}Z`,WH,OP(.92))+P(`M0 ${h*.74}Q${w*.2} ${h*.56} ${w*.42} ${h*.7}T${w} ${h*.64}V${h}H0Z`,wi?'#B9CCDC':'#B4E4A6')+P(`M0 ${h*.88}Q${w*.3} ${h*.76} ${w*.6} ${h*.86}T${w} ${h*.82}V${h}H0Z`,wi?'#C4DDB4':'#8ED27A');
 s+=[[.18,.86,.52,0],[.5,.82,.4,1],[.86,.88,.56,wi?0:2]].map(([a,b,z,c])=>T(w*a,h*b,z,R(-3.4,-30,6.8,30,'#A8744A',2)+(wi&&c===0?L('M0 -26V-56M0 -34L-15 -52M0 -38L15 -56M0 -50L-7 -66M0 -52L7 -68','#A8744A',3):C(-14,-38,15,['#6CB85E','#F08AB0','#E8B43A'][c])+C(14,-40,15,['#6CB85E','#F08AB0','#E8B43A'][c])+C(0,-52,17,['#8ED27A','#FFACCA','#FFD05A'][c])))).join('');
 let g=R(-9,-9,w+18,h+18,'#C98A52',16)+R(-6,-6,w+12,h+12,'#F6D9A8',14)+`<g clip-path="url(#${cp})">${s}${P(`M${w*.06} 0L${w*.22} 0L${w*.06} ${h}H${-w*.1}Z`,WH,OP(.22))}</g>`+(w>120?[1/3,2/3]:[1/2]).map(f=>R(w*f-3.2,0,6.4,h,'#FFF6E4')).join('')+R(0,h*.34-2.4,w,4.8,'#FFF6E4')+R(-16,h+6,w+32,9,'#E8B87A',3)+R(-16,h+6,w+32,3,'#FFE0B0',2)+(o.its||[['plant',.14],['jar',.86]]).map(([i,a])=>T(w*a,h+6,1,typeof i==='string'?ITEM[i]():i())).join('');
 const cur=sd=>{const a=sd<0?-24:w+24,z=v=>n(a-sd*v);return P(`M${z(-6)} -16H${z(46)}Q${z(42)} ${h*.4} ${z(20)} ${h*.62}Q${z(31)} ${h*.84} ${z(26)} ${h+4}H${z(-6)}Z`,grad('w3c'+ct[0].slice(1),[[0,ct[0]],[1,ct[1]]]))+[8,20,32].map(v=>L(`M${z(v)} -14Q${z(v)} ${h*.4} ${z(v*.55)} ${h*.6}L${z(v*.7)} ${h+2}`,dk(ct[1],.12),2.2,OP(.35))).join('')+R(Math.min(+z(-6),+z(24)),h*.6-4,30,8,'#FFE08A',4)};
 g+=(o.nc?'':cur(-1)+cur(1))+R(-36,-24,w+72,8,'#A8683A',4)+R(-36,-24,w+72,3,'#D89A60',2)+C(-37,-20,6,'#D89A60')+C(w+37,-20,6,'#D89A60');return `<g transform="translate(${n(x0)} ${n(y0)}) scale(${q.toFixed(3)})">${g}</g>`};
const ray3=(x,w,y,a=.42)=>LT?'':ray(A.P?[[x-w,y],[x+w,y],[x+w*2.6,400],[x-w*.2,400]]:[[x-w,y],[x+w,y],[x+w*2.7,400],[x-w*.1,400]],'#FFF9E0',a,'w');
const emblem=(x,y,k)=>at(x,y,k,C(1,2.4,21,'#3A2414',OP(.12))+C(0,0,21,'#7E8CE8')+C(0,0,17.6,'#5A68C8')+T(0,.6,1,starF(9)));
// 積木：有厚度的木頭方塊；形狀 sq、tri、arch、cyl
const blk=(x,y,w,h,c,s='sq')=>{const l=lt(c,.4),d=dk(c,.16);if(s==='tri')return P(`M${x-w/2} ${y}L${x} ${y-h}L${x+w/2} ${y}Z`,c)+P(`M${x} ${y-h}L${x+w/2} ${y}H${x+w*.18}Z`,d,OP(.55))+L(`M${n(x-w*.32)} ${n(y-h*.3)}L${n(x-w*.06)} ${n(y-h*.78)}`,l,2.6);if(s==='arch')return P(`M${x-w/2} ${y}V${y-h}H${x+w/2}V${y}H${x+w*.24}V${n(y-h*.3)}A${n(w*.24)} ${n(w*.24)} 0 0 0 ${x-w*.24} ${n(y-h*.3)}V${y}Z`,c)+R(x-w/2,y-h,w,4.4,l,2)+R(x+w/2-4,y-h+4,4,h-4,d,1,OP(.5));if(s==='cyl')return R(x-w/2,y-h,w,h,grad('cy'+c.slice(1),[[0,l],[.5,c],[1,d]],{x2:1,y2:0}),4)+E(x,y-h+1,w/2,3.4,l);return R(x-w/2,y-h,w,h,c,3.4)+R(x-w/2,y-h,w,4.4,l,2.4)+R(x+w/2-4,y-h+4,4,h-5,d,1.6,OP(.5))+HI(x-w*.28,y-h*.6,w*.05+1,h*.16,.45)};
// 大家都想要的大藍色積木
const bigBlue=(x,y,k)=>at(x,y,k,E(4,2,50,7,'#3A2414',OP(.18))+R(-44,-62,88,62,grad('bb7',[[0,'#7FBCF8'],[1,'#3E86DC']]),9)+P('M-44 -53Q-44 -62 -35 -62H35Q44 -62 44 -53L50 -62Q50 -72 41 -72H-28Q-34 -72 -37 -68Z','#B4DAFF')+P('M44 -53L50 -62V-14Q50 -8 44 -4Z','#2F6EC0')+R(-37,-54,30,7,WH,3.5,OP(.6))+C(0,-28,15,WH,OP(.3))+`<path d="${starD(0,-28,9,.56)}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>`);
const bin3=(x,y,k,c,its)=>at(x,y,k,E(0,1,34,5,'#3A2414',OP(.14))+its+P('M-30 -24H30L25 0H-25Z',c)+R(-32,-28,64,7,lt(c,.35),3)+C(0,-11,6,WH,OP(.9))+P(starD(0,-11,3.6),c));
// 拼在一起的軟墊
const matB=(x,y,w,h,cs)=>{const m=A.P?4:6;let g=P(`M${n(X(x-w/2))} ${n(Y(y-h/2))}H${n(X(x+w/2))}L${n(X(x+w/2+26))} ${n(Y(y+h/2)+5*U)}H${n(X(x-w/2-26))}Z`,'#3A2414',OP(.12));for(let j=0;j<2;j++)for(let i=0;i<m;i++){const e=(u,v)=>[X(x-w/2+w*u+(u-.5)*52*v),Y(y-h/2+h*v)],a=e(i/m,j/2),b=e((i+1)/m,j/2),c=e((i+1)/m,(j+1)/2),d=e(i/m,(j+1)/2);g+=P(`M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}L${n(c[0])} ${n(c[1])}L${n(d[0])} ${n(d[1])}Z`,cs[(i+j*2)%cs.length],` stroke="#FFFFFF" stroke-width="${n(1.6*U)}" stroke-opacity=".7"`)}return g};
const face4=(m)=>C(0,0,11,{happy:'#FFD95A',sad:'#8EC4F4',angry:'#FF9A8A',calm:'#A8E0B0'}[m])+(m==='happy'?C(-4,-2,1.5,'#4A3A4A')+C(4,-2,1.5,'#4A3A4A')+L('M-5 3Q0 8 5 3','#4A3A4A',1.7):m==='sad'?C(-4,-1,1.5,'#4A3A4A')+C(4,-1,1.5,'#4A3A4A')+L('M-4 6Q0 2 4 6','#4A3A4A',1.7)+P('M6 1q2 3.4 0 5q-2 -1.6 0 -5z',WH):m==='angry'?C(-4,0,1.5,'#4A3A4A')+C(4,0,1.5,'#4A3A4A')+L('M-7 -5L-2 -3M7 -5L2 -3M-4 6Q0 3.4 4 6','#4A3A4A',1.7):L('M-6 -1q2 2 4 0M2 -1q2 2 4 0M-3.4 4Q0 6.4 3.4 4','#4A3A4A',1.7));
// 小黃花盆：三朵黃花；s：''＝好好的、'new'＝換了新花盆
const flowY=(x,y,k,o={})=>at(x,y,k,E(0,1,20,4,'#3A2414',OP(.16))+L('M0 -26Q-3 -44 -13 -54M0 -26Q1 -48 0 -68M0 -26Q4 -42 14 -52','#5FB46A',3)+E(-8,-36,8,3.6,'#7CCB66',' transform="rotate(34 -8 -36)"')+E(9,-38,8,3.6,'#6CBE5E',' transform="rotate(-34 9 -38)"')+[[-14,-57,8.4],[14,-55,8.4],[0,-72,10]].map(([a,b,r])=>flw(a,b,r,'#FFD43A','#F0953A')+C(a-r*.16,b-.4,.9,'#7A4A1E')+C(a+r*.16,b-.4,.9,'#7A4A1E')).join('')+(o.nw?P('M-18 -27H18L13 0H-13Z',grad('pn',[[0,'#7ED2E6'],[1,'#45AECC']]))+R(-21,-32,42,8,'#A6E4F2',3.4)+P(heartD(0,-12,5.4),WH):P('M-17 -27H17L12 0H-12Z',grad('po',[[0,'#F6A47C'],[1,'#E27C52']]))+R(-20,-32,40,8,'#FFC0A0',3.4)+P(starD(0,-13,5.6),'#FFF0C8'))+HI(-10,-18,2,6,.4));
// 破掉的花盆：在地上，旁邊沒有小朋友；大人放的小三角錐圍起來
const potBrk=(x,y,k)=>at(x,y,k,E(0,3,64,10,'#3A2414',OP(.14))+P('M-34 2Q-28 -12 -8 -12Q14 -14 26 -2Q30 4 20 6H-26Q-36 6 -34 2Z','#9A6A48')+P('M-22 -4Q-8 -12 8 -9','none',' stroke="#B88660" stroke-width="3" stroke-linecap="round"')+L('M6 -6Q22 -14 34 -8M4 -6Q18 -20 30 -22','#5FB46A',3)+E(20,-12,7,3.2,'#7CCB66',' transform="rotate(-20 20 -12)"')+flw(37,-8,8.4,'#FFD43A','#F0953A')+flw(33,-24,8,'#FFD43A','#F0953A')+[['M-54 6L-46 -14L-30 -8L-34 6Z','#EE8A60'],['M-24 8L-14 -2L0 6Z','#F6A47C'],['M36 8L44 -6L58 0L56 8Z','#E27C52'],['M10 10L20 2L28 10Z','#F6A47C']].map(([d,c])=>P(d,c)+P(d,'none',' stroke="#FFD0B4" stroke-width="1.6" stroke-linejoin="round"')).join('')+C(-62,4,2,'#9A6A48')+C(66,2,2.4,'#9A6A48'));
D.door71=()=>{const p=A.P,fy=p?196:236,st=A.stage;let s=room3(fy,{id:'d71',w:['#FFE2D0','#FFF3E4','#FFDCD6'],dc:['#FFC4A8','#FFD98A','#BFE0F0'],dk:'heart',wn:'#F6B48C',nd:['#FFFFFF','#FFE79A','#FFD0DC'],f:['#FFE2B2','#F0B880','#C07E48'],sd:712});
 // 打開的門：看得到走廊、走廊的窗戶、冬天的樹
 const dk1=p?.98:1.14;s+=at(400,fy+2,dk1,(()=>{const cp=clipR('dr1','<path d="M-58 0V-96Q-58 -146 0 -146Q58 -146 58 -96V0Z"/>');let g=P('M-70 2V-97Q-70 -158 0 -158Q70 -158 70 -97V2Z','#B8743E')+P('M-65 2V-97Q-65 -153 0 -153Q65 -153 65 -97V2Z','#E2A866');
  let v=R(-60,-150,120,152,grad('co1',[[0,'#D4E6F6'],[1,'#F2F0F4']]))+R(-34,-122,68,56,'#FFFFFF',5)+R(-30,-118,60,48,grad('co2',[[0,'#9CC4EC'],[1,'#E4F0FA']]),3)+C(14,-104,8,'#FFF2C0')+T(-14,-70,.62,L('M0 0V-40M0 -20L-14 -38M0 -24L14 -42M0 -36L-6 -52M0 -38L7 -54','#8A6E72',4)+[[-14,-40],[14,-44],[7,-56]].map(([a,b])=>E(a,b,3.4,2,'#F0A04A')).join(''))+T(18,-70,.5,L('M0 0V-40M0 -20L-14 -38M0 -24L14 -42','#8A6E72',4))+R(-2,-118,4,48,WH)+R(-30,-95,60,3.6,WH)+R(-38,-66,76,5,'#C8D8EA',2)+R(-60,-44,120,46,'#C4D4E6')+R(-60,-46,120,4,'#FFFFFF')+P('M-60 2L-34 -26H34L60 2Z','#E4D6C8')+P('M-20 2L-12 -26H12L20 2Z',WH,OP(.4));
  g+=`<g clip-path="url(#${cp})">${v}</g>`;
  // 門板打開靠在左邊的牆上
  g+=P('M-70 0V-98Q-72 -134 -106 -142V8Z',grad('dl1',[[0,'#7FCBD6'],[1,'#4FA6BA']]))+P('M-75 -56V-96Q-78 -118 -100 -126V-56Z','#BFE8F0',OP(.75))+C(-76,-46,3.4,'#FFD95A')+P(heartD(-88,-30,8),WH,OP(.9))+P('M-106 -142V8L-110 10V-144Z','#3E8CA0');
  return g+E(0,8,64,9,'#3A2414',OP(.12))+P('M-52 2H52L62 17H-62Z','#FF9A6A')+P('M-44 4.6H44L51 14H-51Z','#FFD0A6')+P(heartD(0,9,5),'#FF7A6A')+[-26,26].map(a=>P(starD(a,9.4,4),WH)).join('')})());
 // 歡迎的愛心和班級的星星
 s+=(p?garl(210,fy-100,590,fy-100,-10,['heart','star'],['#FF7A9E','#FFD24A','#7EC6F0','#8ED27A'],20,1):'')+at(400,fy-(p?108:184),p?1:1.1,C(0,0,16,'#7E8CE8')+C(0,0,13,'#5A68C8')+T(0,.4,1,starF(7)));
 if(p){s+=coats(94,fy-64,.86,2)+coats(716,fy-64,.86,2)+cubby(716,fy+4,.8,3)+at(92,fy+4,.86,E(0,2,58,4,'#3A2414',OP(.12))+R(-50,-15,100,15,'#E2A866',3)+R(-50,-15,100,4,'#FFD9A0',2)+[['#FF8A8A',-34],['#7EC6F0',0],['#8ED27A',34]].map(([c,a])=>P(`M${a-10} -15V-21Q${a-10} -24 ${a-6} -23.4L${a-2} -19V-15ZM${a+1} -15V-21Q${a+1} -24 ${a+5} -23.4L${a+9} -19V-15Z`,c)).join(''))}
 else{s+=coats(130,fy-94,1.02,5)+at(130,fy-2,1.05,E(0,2,66,4,'#3A2414',OP(.12))+R(-64,-15,128,15,'#E2A866',3)+R(-64,-15,128,4,'#FFD9A0',2)+[['#FF8A8A',-46],['#7EC6F0',-16],['#8ED27A',14],['#FFCB4D',44]].map(([c,a])=>P(`M${a-10} -15V-21Q${a-10} -24 ${a-6} -23.4L${a-2} -19V-15ZM${a+1} -15V-21Q${a+1} -24 ${a+5} -23.4L${a+9} -19V-15Z`,c)+R(a-10,-16.6,19,2,WH,1)).join(''))+cubby(632,fy+3,1.02,5)+pst(588,fy-104,52,'heart','#FF9AB8',-4,{pin:0})+pst(662,fy-112,60,'sun','#FFCB4D',4,{pin:0})+pst(732,fy-100,48,'rain','#7EC6F0',-3,{pin:0})+at(756,fy+2,1,'')+T(X(590),Y(fy+3)-47*U,U*1.05,ITEM.blk())+T(X(676),Y(fy+3)-47*U,U*1.05,ITEM.duck())}
 s+=gar3(['mitten','heart','star'],['#FF8A8A','#FFD24A','#7EC6F0','#FF9AB8','#8ED27A','#B8A4F4'])+pen3(p?[[130,24,'#FFCB4D'],[670,24,'#FF9A6A']]:[[210,28,'#FFCB4D'],[590,28,'#FF9A6A']]);
 // 走廊的光照進來；彎彎的小腳印地毯，帶大家走進教室
 if(!LT)s+=ray(p?[[320,fy+6],[480,fy+6],[640,400],[160,400]]:[[338,fy+6],[462,fy+6],[640,400],[160,400]],'#FFF8E0',.6,'d');
 s+=rug(400,p?330:352,p?150:190,p?34:34,'star','#BFE4F6');
 if(p)s+=E3(plantB(752,fy+66,.86,'#7EB8E8'))+kid(130,300,74,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1,look:.6,headX:scarf('#FFCB4D')})+kid(672,296,74,'bear',{cl:'#8ED27A',pose:'wave',happy:1,look:-.6});
 else s+=E3(plantB(30,fy+50,1.15,'#FF9A7A')+plantB(772,fy+46,1.05,'#7EB8E8'))+kid(118,344,78,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1,look:.6,headX:scarf('#FFCB4D')})+kid(196,356,78,'cat',{cl:'#7EC6F0',pose:'clap',happy:1,look:.6})+kid(620,350,78,'bear',{cl:'#8ED27A',pose:'wave',happy:1,look:-.6})+kid(696,340,76,'puppy',{cl:'#FFCB4D',pose:'hold',item:HO.heartc(),happy:1,look:-.6});
 return s};
const blockRoom=(fy,sd)=>{const p=A.P;let s=room3(fy,{id:'b72',w:['#D8EEFA','#F0FAFF','#DCEFFB'],dc:['#BFDDF4','#FFE0A0','#FFC8D4'],wn:'#8FBCEC',nd:['#FFFFFF','#FFE08A','#FFB0C4','#A8E6B0'],f:['#FFE4B8','#F2C08A','#C48650'],sd});return s};
D.block72=()=>{const p=A.P,fy=p?196:232,st=A.stage;let s=blockRoom(fy,721);
 const bs=(x,k,m)=>at(x,fy+3,k,(()=>{const w=m*34+8;let g=E(0,1,w/2+6,5,'#3A2414',OP(.14))+R(-w/2,-84,w,84,'#E2A866',5)+R(-w/2,-84,w,5,'#FFD9A0',3);const cs=['#FF8A8A','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AC8'];for(let j=0;j<2;j++)for(let i=0;i<m;i++){const a=-w/2+4+i*34,b=-77+j*38;g+=R(a+1.4,b,31,34,'#9A6434',3,OP(.45));const q=(i+j*2)%4,c=cs[(i*2+j)%6],c2=cs[(i*2+j+3)%6];g+=q===0?blk(a+10,b+34,12,12,c)+blk(a+23,b+34,12,12,c2)+blk(a+16.5,b+22,12,12,cs[(i+j)%6]):q===1?blk(a+17,b+34,24,20,c,'arch'):q===2?blk(a+10,b+34,10,24,c,'cyl')+blk(a+23,b+34,10,18,c2,'cyl'):blk(a+17,b+34,24,20,c,'tri')}return g})());
 if(p)s+=win3(230,fy-34,132,92,.94,{ct:['#FFD27A','#F2AC48']})+bs(626,.92,4)+emblem(626,fy-96,.9);
 else s+=win3(640,fy-50,190,112,1,{ct:['#FFD27A','#F2AC48']})+bs(214,1.06,6)+T(X(120),Y(fy+3)-90*U,U*1.1,ITEM.globe())+T(X(262),Y(fy+3)-90*U,U*1.1,ITEM.duck())+pst(150,fy-134,62,'house','#FF9AB8',-3,{pin:0})+pst(236,fy-142,56,'train','#FFCB4D',3,{pin:0})+emblem(330,fy-138,1)+cubby(640,fy+3,.98,5);
 s+=gar3(['flag','star'],['#7EC6F0','#FFD24A','#FF8A8A','#8ED27A','#B8A4F4'])+pen3(p?[[430,30,'#FF8A8A']]:[[60,28,'#8ED27A'],[446,34,'#FF8A8A']])+ray3(p?230:640,p?100:80,fy-20,.4).replace(/^/,'');
 s+=p?matB(400,322,700,132,['#FFB8C4','#FFE29A','#BCE6B4','#BFE0FA','#D8CCFA']):matB(400,336,560,104,['#FFB8C4','#FFE29A','#BCE6B4','#BFE0FA','#D8CCFA']);
 // 蓋到一半的牆和塔
 const half=(x,y,k,f)=>at(x,y,k,E(0,1,64,6,'#3A2414',OP(.15))+blk(-48,0,26,24,'#FF8A8A')+blk(-20,0,28,24,'#FFCB4D')+blk(10,0,28,24,'#8ED27A')+blk(40,0,28,24,'#FF9AC8')+blk(-34,-24,28,22,'#B8A4F4')+blk(-4,-24,28,22,'#FF8A8A','arch')+blk(-34,-46,20,24,'#FFCB4D','cyl')+blk(-34,-70,28,22,'#FF7A7A','tri'),{f});
 if(p)s+=half(160,300,1)+bigBlue(440,340,1.12)+at(650,306,1,E(0,1,26,5,'#3A2414',OP(.14))+blk(-12,0,22,22,'#8ED27A')+blk(12,0,22,22,'#FFCB4D')+blk(0,-22,24,22,'#FF9AC8')+blk(0,-44,24,20,'#B8A4F4','tri'))+kid(280,304,74,'cat',{cl:'#FF9AB8',pose:'sit',happy:1,look:-.6})+kid(706,356,76,'puppy',{cl:'#7EC6F0',pose:'hold',item:T(0,0,1,blk(0,8,18,16,'#FF8A8A')),happy:1});
 else s+=half(212,330,1.1)+bigBlue(404,372,1.3)+at(560,322,1.1,E(0,1,40,5,'#3A2414',OP(.14))+blk(-24,0,24,24,'#FFCB4D')+blk(2,0,24,24,'#7ED2C8')+blk(27,0,22,24,'#FF9AC8')+blk(-11,-24,26,22,'#8ED27A','arch')+blk(17,-24,22,22,'#FF8A8A')+blk(3,-46,30,20,'#B8A4F4','tri'))+kid(124,350,78,'bunny',{cl:'#FF9AB8',pose:'hold',item:T(0,0,1,blk(0,8,18,16,'#FFCB4D')),happy:1,look:.6})+kid(292,342,74,'cat',{cl:'#8ED27A',pose:'sit',happy:1,look:-.6})+kid(636,350,78,'bear',{cl:'#FFCB4D',pose:'wave',happy:1,look:-.5});
 s+=F3(bin3(p?90:40,p?392:392,1.15,'#FF9A7A',blk(-14,-22,18,18,'#7EC6F0')+blk(6,-24,18,18,'#FFCB4D')+blk(18,-20,14,20,'#8ED27A','cyl'))+(p?'':bin3(752,392,1.15,'#7EC6F0',blk(-12,-22,18,18,'#FF8A8A')+blk(8,-22,20,18,'#B8A4F4','tri'))));return s};
D.castle72=()=>{const p=A.P,fy=p?196:232;let s=blockRoom(fy,723);
 if(p)s+=win3(170,fy-34,118,88,.9,{ct:['#FFD27A','#F2AC48']})+cubby(690,fy+4,.84,3)+pst(640,fy-70,52,'house','#FF9AB8',-3,{pin:0});
 else s+=win3(112,fy-52,140,108,1,{ct:['#FFD27A','#F2AC48']})+cubby(112,fy+3,.98,4)+win3(688,fy-52,140,108,1,{ct:['#FFD27A','#F2AC48']})+cubby(688,fy+3,.98,4);
 s+=gar3(['flag','star','heart'],['#7EC6F0','#FFD24A','#FF8A8A','#8ED27A','#B8A4F4'])+pen3(p?[]:[[250,28,'#FF8A8A'],[550,28,'#8ED27A']])+soft(400,p?250:240,p?170:260,p?190:150,'#FFF6C8',.75,'cs');
 s+=p?matB(400,326,700,128,['#FFB8C4','#FFE29A','#BCE6B4','#BFE0FA','#D8CCFA']):matB(400,340,600,100,['#FFB8C4','#FFE29A','#BCE6B4','#BFE0FA','#D8CCFA']);
 // 大家一起蓋的城堡：大藍色積木當城門
 s+=at(400,p?322:344,p?1.02:1.42,(()=>{let g=E(0,3,128,10,'#3A2414',OP(.17));const tw=(x,w,h,c,c2,r)=>{let q='';const m=Math.round(h/24);for(let i=0;i<m;i++)q+=blk(x,-i*24,w,24,i%2?c:c2);return q+blk(x,-m*24,w+12,9,lt(c,.3))+blk(x,-m*24-9,w+6,30,r,'tri')+L(`M${x} ${-m*24-38}v-13`,'#C8905A',2)+P(`M${x+1} ${-m*24-51}h15l-4 5l4 5h-15z`,'#FFD24A')+R(x-5,-m*24+18,10,13,'#5A78C8',5)+R(x-3.4,-m*24+20,6.8,10,'#BFE4FF',3.4)};
  g+=tw(-92,34,96,'#FFB0C0','#FF8AA0','#FF6A7A')+tw(92,34,96,'#BCE6B4','#8ED27A','#4FA872')+tw(-46,28,120,'#FFE29A','#FFCB4D','#FF9A4A')+tw(46,28,120,'#D8CCFA','#B8A4F4','#7E6AD8');
  [-70,70].forEach(a=>{g+=blk(a,0,26,26,'#7ED2C8')+blk(a,-26,26,22,'#FFCB4D')});
  // 城門
  g+=R(-46,-74,92,74,grad('gt7',[[0,'#7FBCF8'],[1,'#3E86DC']]),8)+R(-46,-74,92,7,'#B4DAFF',4)+R(40,-66,6,64,'#2F6EC0',2,OP(.6))+P('M-24 0V-34Q-24 -56 0 -56Q24 -56 24 -34V0Z','#2F62B4')+P('M-20 0V-33Q-20 -52 0 -52Q20 -52 20 -33V0Z',grad('gt8',[[0,'#FFE0A0'],[1,'#F2B45A']]))+L('M0 -52V0M-20 -20H20','#C8803A',1.8)+C(-5,-24,1.8,'#8A5430')+C(5,-24,1.8,'#8A5430')+`<path d="${starD(0,-64,4.6,.56)}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>`;
  g+=[-36,-18,0,18,36].map(a=>blk(a,-74,13,12,a%36?'#FF9AC8':'#FFCB4D')).join('')+blk(0,-86,56,30,'#FF8A8A','arch')+blk(0,-116,38,28,'#FF7A7A','tri')+L('M0 -143v-15','#C8905A',2.4)+P('M1.4 -158h20l-5 6l5 6h-20z','#FF6F94')+P(heartD(9,-152,3.4),WH);
  return g})());
 if(p)s+=kid(110,342,76,'bunny',{cl:'#FF9AB8',pose:'clap',happy:1,look:.6})+kid(696,342,76,'bear',{cl:'#FFCB4D',pose:'wave',happy:1,look:-.6});
 else s+=kid(146,356,80,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1,look:.6})+kid(222,368,80,'cat',{cl:'#8ED27A',pose:'clap',happy:1,look:.5})+kid(584,368,80,'chick',{cl:'#B8A4F4',pose:'clap',happy:1,look:-.5})+kid(660,356,80,'bear',{cl:'#FFCB4D',pose:'wave',happy:1,look:-.6});
 s+=F3(at(p?70:52,392,1.2,blk(-14,0,20,20,'#FF8A8A')+blk(8,0,20,20,'#8ED27A')+blk(-3,-20,20,18,'#FFCB4D','tri'))+at(p?736:752,392,1.2,blk(-10,0,20,20,'#7EC6F0')+blk(12,0,18,24,'#FF9AC8','cyl')))+[[p?250:300,p?236:120],[p?560:500,p?226:112]].map(([x,y],i)=>P(starD(X(x),Y(y),(6+i%2*2)*U,.36),['#FFD24A','#FF9AB8','#7EC6F0','#8ED27A'][i])).join('');return s};
D.calm72=()=>{const p=A.P,fy=p?198:234;let s=room3(fy,{id:'c72',w:['#D6E8F4','#ECF6F6','#DDEEF0'],dc:['#FFFFFF','#C4DCF0','#F4D8E4'],wn:'#A8CFE0',nd:['#FFFFFF','#FFE8B0','#E4D0F4'],f:['#F6E0BC','#E4BE90','#B88858'],sd:724});
 s+=[[p?90:300,p?50:64,.56],[p?700:470,p?90:44,.44],[p?440:560,p?36:92,.36]].map(([x,y,k])=>cloud(x,y,k,.95)).join('');
 // 心情臉：開心、難過、生氣、平靜
 const fc=(x,y,k)=>at(x,y,k,R(-60,-20,120,44,'#3A2414',9,OP(.1))+R(-62,-24,124,44,'#FFFDF6',9)+R(-62,-24,124,44,'none',9,' stroke="#8EC4DC" stroke-width="3"')+['happy','sad','angry','calm'].map((m,i)=>T(-44+i*29.4,-2,1,face4(m))).join(''));
 if(p)s+=win3(250,fy-36,130,92,.9,{ct:['#BFD8F6','#8CB4E8']})+fc(640,fy-54,.84);else s+=win3(130,fy-50,150,112,1,{ct:['#BFD8F6','#8CB4E8']})+fc(p?640:360,fy-78,1.1)+shelf(690,fy-96,104,['bookl','plant','jar'],'#D8A878',1.1);
 s+=gar3(['cloud','star','heart'],['#FFFFFF','#FFE08A','#F4B8CC','#B8D4F4','#D4C4F4']);
 // 小帳篷：掛小燈，裡面有軟墊
 const tx=p?610:600,ty=p?fy+62:fy+72;s+=soft(tx,ty-30,p?100:150,p?70:90,'#FFE9A8',.75,'tt')+at(tx,ty,p?1.06:1.36,(()=>{let g=E(0,2,86,9,'#3A2414',OP(.15))+L('M-8 -150L70 0M8 -150L-70 0M0 -152V-140','#C8905A',5);g+=P('M0 -138L-72 0H72Z',grad('tp',[[0,'#FFF6E8'],[1,'#F6DCC4']]))+P('M0 -112Q-18 -60 -44 0H44Q18 -60 0 -112Z','#C49A84')+P('M0 -104Q-16 -56 -38 0H38Q16 -56 0 -104Z',grad('ti',[[0,'#A87A6A'],[1,'#D8A890']]));g+=P('M0 -120Q-14 -60 -60 -2L-72 0L0 -138Z','#FFFDF6')+P('M0 -120Q14 -60 60 -2L72 0L0 -138Z','#FFF4E2')+[[-40,-38],[-52,-16],[-24,-68],[40,-38],[52,-16],[24,-68]].map(([a,b],i)=>P(i%2?heartD(a,b,3.6):starD(a,b,4.4),['#8EC4DC','#F4A8BC','#FFD27A'][i%3])).join('');
  g+=E(-14,-6,24,11,'#8EC4F0')+E(-14,-9,22,9,'#B4DCFA')+E(16,-6,22,10,'#F4A8C4')+E(16,-9,20,8,'#FFCADA')+T(0,-16,.7,P('M-10 0V-12Q-10 -18 -4 -18H4Q10 -18 10 -12V0Z','#C8946A')+C(-7,-19,4.4,'#C8946A')+C(7,-19,4.4,'#C8946A')+C(0,-20,9,'#C8946A')+C(-3,-21,1.3,'#3A2414')+C(3,-21,1.3,'#3A2414')+E(0,-17,3.4,2.4,'#F2DCC0'));
  g+=L('M-66 -8Q-40 -62 -4 -128M66 -8Q40 -62 4 -128','#C8A878',1.4)+[[-56,-28],[-44,-50],[-31,-74],[-18,-100],[56,-28],[44,-50],[31,-74],[18,-100]].map(([a,b],i)=>C(a,b,6,'#FFF0B0',OP(.55))+C(a,b,3,['#FFE07A','#FFC0CC','#BFE4FF'][i%3])).join('');return g})());
 // 安靜的小地毯、聞花香和吹風車（深呼吸）
 s+=rug(p?270:300,p?322:346,p?116:176,p?34:36,'star','#CFE6F6');
 const breath=(x,y,k)=>at(x,y,k,E(0,1,40,6,'#3A2414',OP(.14))+R(-34,-20,68,20,'#E2B07A',4)+R(-34,-20,68,5,'#FFDCAA',3)+T(-18,-20,1,P('M-8 -14H8L6 0H-6Z','#8EC4F0')+L('M0 -14V-30','#5FB46A',2.4)+flw(0,-34,7.4,'#FF9AB8'))+T(16,-20,1,R(-6,-10,12,10,'#FFCB6A',2)+L('M0 -10V-36','#C8905A',2.4)+[0,90,180,270].map((a,i)=>`<path d="M0 -36L0 -49Q9 -47 9 -40Z" fill="${['#FF8A8A','#FFD95A','#7EC6F0','#8ED27A'][i]}" transform="rotate(${a} 0 -36)"/>`).join('')+C(0,-36,2.4,WH)));
 if(p)s+=breath(90,286,1)+kid(196,326,78,'bunny',{cl:'#B8A4F4',pose:'sit',happy:1,look:.4})+kid(334,330,78,'cat',{cl:'#8ED2C8',pose:'sit',happy:1,look:-.4});
 else s+=breath(112,326,1.2)+kid(238,350,82,'bunny',{cl:'#B8A4F4',pose:'sit',happy:1,look:.5})+kid(350,352,82,'cat',{cl:'#8ED2C8',pose:'sit',happy:1,look:-.5})+E3(plantB(760,fy+56,1.15,'#8EC4DC'));
 s+=ray3(p?250:130,p?90:70,fy-22,.42)+F3(at(p?700:470,p?388:388,1.1,E(0,1,28,5,'#3A2414',OP(.12))+R(-24,-9,46,9,'#8EC4F0',2)+R(-21,-7.4,40,5,WH,1)+R(-20,-18,40,9,'#F4A8C4',2)+R(-17,-16.4,34,5,WH,1)));return s};
const shelfR=(br)=>()=>{const p=A.P,fy=p?198:236;let s=room3(fy,{id:'s74',w:['#FFF0C4','#FFF9E6','#FFEBC8'],dc:['#FFE08A','#FFC8B0','#C8E8C0'],wn:'#A6D8A0',nd:['#FFFFFF','#FFE27A','#FF9AB8'],f:['#FFE2B2','#F0BA80','#C07E48'],sd:741});
 const cx=p?300:300;
 if(p)s+=win3(300,fy-70,210,96,.84,{ct:['#FFC4A8','#F29A78'],its:[['jar',.12],['duck',.88]]})+emblem(690,fy-90,.86);
 else s+=win3(300,fy-98,250,106,.98,{ct:['#FFC4A8','#F29A78'],its:[['jar',.1],['duck',.9]]})+at(560,fy-104,1,R(-50,-34,100,68,'#C98A52',5)+R(-46,-30,92,60,'#FFFDF6',3)+[[-28,-12,'#FFD43A'],[0,-14,'#FF9AB8'],[28,-12,'#7EC6F0']].map(([a,b,c],i)=>L(`M${a} ${b+30}V${b+6}`,'#5FB46A',2)+flw(a,b,7+i%2,c)).join('')+L('M-40 24H40','#B8743E',3))+emblem(654,fy-128,1)+doorC(738,fy+2,1);
 // 矮櫃：上面放玩具和大家種的小黃花
 s+=at(cx,fy+(p?20:26),p?1.02:1.3,(()=>{let g=E(0,2,146,8,'#3A2414',OP(.15))+R(-134,-74,268,74,'#E2A866',6)+R(-140,-80,280,10,'#FFD9A0',5)+R(-140,-80,280,3.4,WH,1.7,OP(.5));const cs=['#FF8A8A','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4'];for(let i=0;i<5;i++){const a=-129+i*52;g+=R(a+2,-64,46,58,'#9A6434',4,OP(.45));g+=i%2?[[8,'#7EC6F0',38],[16,'#FF9AB8',44],[24,'#FFD95A',36],[32,'#8ED27A',42],[40,'#B8A4F4',38]].map(([b,c,h])=>R(a+b-2,-6-h,6.4,h,c,1.4)+R(a+b-1,-h,4.4,2,WH,.8,OP(.7))).join(''):R(a+5,-44,40,38,cs[i],5)+R(a+5,-44,40,8,lt(cs[i],.35),4)+P(i===2?heartD(a+25,-22,6):starD(a+25,-22,7),WH)}return g})());
 const ty=fy+(p?20:26),tk=p?1.02:1.3,top=v=>Y(ty)-80*tk*U+(v||0);const on=(a,k,c)=>T(X(cx)+a*tk*U,top(),U*k,c);
 s+=on(-104,1.3,ITEM.globe())+on(-64,1.3,ITEM.blk())+on(74,1.3,ITEM.duck())+on(112,1.3,E(0,-9,12,9,'#C8946A')+C(9,-20,7,'#C8946A')+C(5,-26,2.8,'#C8946A')+C(13,-26,2.8,'#C8946A')+C(7,-20.6,1.1,'#3A2414')+C(12,-20.6,1.1,'#3A2414')+E(9.6,-17,3,2.2,'#F2DCC0'));
 if(!br)s+=soft(cx,(top()-34*U)/H*400,70,60,'#FFF6C0',.8,'fl')+T(X(cx)+4*tk*U,top(),1,'')+at(cx+(p?2:4),(top()+1)/H*400,p?1.12:1.36,flowY(0,0,1).replace(/^<g[^>]*>/,'').replace(/<\/g>$/,''));
 else s+=E(X(cx)+4*tk*U,top()+2,18*U,3.4*U,'#9A6A48',OP(.5));
 s+=gar3(['flower','star'].map(k=>HANG[k]?k:'heart'),['#FFD24A','#FF9AB8','#8ED27A','#7EC6F0','#FFB36A'])+pen3(p?[[600,26,'#FF9A7A']]:[[60,28,'#FF9A7A'],[470,30,'#8ED27A']])+ray3(300,p?150:110,fy-(p?56:76),.36);
 s+=rug(p?420:400,p?340:362,p?140:200,p?30:28,'star',br?'#FFE2C0':'#FFD8A8');
 if(br)s+=potBrk(p?300:300,p?302:330,p?1.05:1.3)+cone(p?150:206,p?316:346,p?1.05:1.3)+cone(p?456:396,p?318:350,p?1.05:1.3)+E3(plantB(p?736:640,fy+(p?56:44),1.1,'#8EC4DC'));
 else if(p)s+=E3(plantB(742,fy+50,.9,'#8EC4DC'))+kid(600,306,76,'bear',{cl:'#7EC6F0',pose:'hold',item:HO.book(),happy:1,look:-.4})+kid(120,350,76,'bunny',{cl:'#FF9AB8',pose:'hold',item:HO.wcan(),happy:1,look:.4});
 else s+=E3(plantB(34,fy+56,1.15,'#8EC4DC'))+kid(500,344,80,'bunny',{cl:'#FF9AB8',pose:'hold',item:HO.wcan(),happy:1,look:-.6})+kid(584,358,80,'bear',{cl:'#7EC6F0',pose:'sit',happy:1,look:.5})+at(640,372,1.2,ITEM.blk())+kid(696,362,78,'chick',{cl:'#B8A4F4',pose:'sit',happy:1,look:-.6});
 return s};
D.shelf74=shelfR(0);D.shelf74b=shelfR(1);
D.shop74=()=>{const p=A.P,fy=p?196:232;let s=room3(fy,{id:'h74',w:['#FFE0E8','#FFF4F6','#FFE2DC'],dc:['#FFC0D0','#FFE29A','#BFE6F0'],dk:'heart',wn:'#F4A6B8',nd:['#FFFFFF','#FFE79A','#BFE6FA'],f:['#FFE6C4','#F0C090','#C08454'],sd:743});
 // 後面的架子：水果、麵包、玩具、花（標籤只有圖，沒有數字）
 const rack=(x,k,m,sd)=>at(x,fy+3,k,(()=>{const w=m*44+12;let g=E(0,1,w/2+6,5,'#3A2414',OP(.14))+R(-w/2,-126,w,126,'#F0C48A',6)+R(-w/2+5,-120,w-10,116,'#FFF1D8',4);const it=[()=>[-10,0,10].map(a=>C(a,-7,7,'#FF6F6F')+L(`M${a} -13v-3`,'#5A8A3A',1.6)).join('')+C(-5,-17,7,'#FF8A7A')+C(5,-17,7,'#FF6F6F'),()=>[-10,0,10].map(a=>E(a,-6,8,6,'#F0B060')+L(`M${a-3} -9l2 3M${a+1} -9l2 3`,WH,1.2)).join(''),()=>[-9,3,13].map((a,i)=>P(`M${a-3} -3L${a+2} -20L${a+5} -3Z`,'#FF9A4A')+L(`M${a+2} -20l-3 -5M${a+2} -20l3 -5`,'#5FB46A',2)).join(''),()=>R(-14,-16,12,16,'#7EC6F0',3)+R(-12,-20,8,5,WH,1.6)+R(2,-16,12,16,'#FF9AB8',3)+R(4,-20,8,5,WH,1.6),()=>ITEM.duck()+T(14,0,.8,ITEM.blk()),()=>[-10,2,12].map((a,i)=>C(a,-8,8,['#FFD24A','#B8A4F4','#8ED27A'][i])+P(starD(a,-8,4),WH)).join(''),()=>[-9,1,11].map((a,i)=>L(`M${a} 0V-13`,'#5FB46A',2)+flw(a,-17,5.4,['#FF9AB8','#FFD95A','#B8D8FA'][i])).join('')+R(-14,-7,30,7,'#E8A878',2)];
  for(let j=0;j<3;j++){const y=-84+j*40;g+=R(-w/2+2,y,w-4,6,'#D89A5A',2)+R(-w/2+2,y,w-4,2,'#FFDCA8',1);for(let i=0;i<m;i++)g+=T(-w/2+28+i*44,y,1,it[(i+j*3+sd)%7]())+R(-w/2+18+i*44,y+1,20,9,WH,2)+C(-w/2+28+i*44,y+5.4,2.6,['#FF8A8A','#FFCB4D','#8ED27A','#7EC6F0'][(i+j)%4])}return g})());
 const cn=(x,y,k)=>{const cv=(()=>{let g='';for(let i=0;i<13;i++){const a=-117+i*18,c=i%2?WH:'#FF7F96';g+=P(`M${a} -148L${n(-98+(a+117)*196/234)} -172H${n(-98+(a+135)*196/234)}L${a+18} -148Z`,c)+P(`M${a} -148.6h18v8a9 8 0 0 1 -18 0z`,i%2?'#F4F0FF':'#EE6A84')}return g})();
  return [at(x,y,k,E(0,2,124,9,'#3A2414',OP(.16))+R(-106,-150,6,150,'#F0D4A8',2)+R(100,-150,6,150,'#F0D4A8',2)),
   at(x,y,k,R(-116,-58,232,12,'#FFE2B0',5)+R(-116,-58,232,4,'#FFF6E2',3)+R(-108,-46,216,46,'#7ED2C8',4)+[-5,-3,-1,1,3,5].map(i=>R(i*18-6,-46,12,46,WH,0,OP(.38))).join('')+`<path d="${starD(0,-22,12,.56)}" fill="#FFE07A" stroke="#FFE07A" stroke-width="5" stroke-linejoin="round"/>`+
    // 玩具收銀機（按鍵是彩色圓點）
    T(76,-58,1,R(-24,-30,48,30,'#FF9AB8',6)+R(-24,-30,48,8,'#FFC4D4',5)+R(-18,-46,30,18,'#8E7AE0',4)+R(-14,-42,22,10,'#CFF0E4',2)+P(heartD(-3,-37,3.4),'#5FB46A')+[0,1,2].map(j=>[0,1,2].map(i=>C(-13+i*9,-18+j*6.4,2.5,['#FFFFFF','#FFE07A','#BFE6FA'][(i+j)%3])).join('')).join('')+R(-22,-3,44,4,'#D86A90',1.6))+
    T(-90,-58,1,P('M-22 -14H22L17 0H-17Z','#D89A5A')+L('M-19 -9H19M-18 -4.6H18','#B87A42',1.4)+[[-13,-16,'#FF6F6F'],[-3,-18,'#FFD24A'],[8,-16,'#FF9A4A'],[15,-15,'#8ED27A']].map(([a,b,c])=>C(a,b,6.4,c)).join(''))+T(-54,-58,.62,E(0,-2,18,4,WH)+[[-8,-6],[0,-8],[8,-6]].map(([a,b],i)=>P(i===1?starD(a,b,6):heartD(a,b,4.6),'#E8A050')).join(''))+cv+R(-100,-176,200,6,'#FFB0C0',3)+C(0,-172,19,WH)+C(0,-172,16,'#FF7F96')+T(0,-171,1,P('M-9 -5H9L7 8H-7Z','#FFE27A')+L('M-5 -5Q-5 -12 0 -12Q5 -12 5 -5','#FFE27A',2.4)+P(heartD(0,2,3.4),'#FF7F96')))]};
 if(p){s+=rack(170,.86,3,0)+rack(640,.86,3,3);const [b,f]=cn(400,fy+78,.98);s+=b+kid(400,fy+52,80,'bunny',{cl:'#FFCB4D',pose:'wave',happy:1})+f}
 else{s+=rack(140,1.06,4,0)+rack(664,1.06,4,3);const [b,f]=cn(400,fy+86,1.16);s+=b+kid(372,fy+42,84,'bunny',{cl:'#FFCB4D',happy:1})+kid(432,fy+42,84,'puppy',{cl:'#8ED27A',pose:'wave',happy:1})+f}
 s+=gar3(['heart','flag','star'],['#FF9AB8','#FFD24A','#7EC6F0','#8ED27A','#B8A4F4']);
 const bask=(c)=>T(0,0,1,HO.basket(['#FF8A8A','#FFD95A','#8ED27A']));
 if(p)s+=kid(180,344,78,'cat',{cl:'#7EC6F0',pose:'hold',item:bask(),happy:1,look:.6})+kid(634,342,78,'bear',{cl:'#FF9AB8',pose:'hold',item:HO.bag('#FFD95A'),happy:1,look:-.6});
 else s+=kid(196,358,84,'cat',{cl:'#7EC6F0',pose:'hold',item:bask(),happy:1,look:.6})+kid(116,346,80,'chick',{cl:'#B8A4F4',pose:'clap',happy:1,look:.6})+kid(612,360,84,'bear',{cl:'#FF9AB8',pose:'hold',item:HO.bag('#FFD95A'),happy:1,look:-.6})+kid(694,350,80,'mouse',{cl:'#FFB36A',pose:'hold',item:HO.coin(),happy:1,look:-.6});
 return s+F3(at(p?90:52,394,1.2,E(0,1,34,5,'#3A2414',OP(.14))+P('M-30 -22H30L24 0H-24Z','#FF9A7A')+L('M-27 -15H27M-25 -8H25',WH,2,OP(.7))+L('M-20 -22Q0 -48 20 -22','#D8704E',4)))};
D.pot74=()=>{const p=A.P,fy=p?204:240;let s=room3(fy,{id:'p74',w:['#DDF2DC','#F4FBEC','#E6F4DA'],dc:['#BFE4B4','#FFE08A','#FFC8D4'],wn:'#F6D08A',nd:['#FFFFFF','#8ED27A','#FF9AB8'],f:['#FFE6BE','#F0C48C','#C08A54'],sd:745});
 // 一整面大窗戶，陽光照在種花的長桌上
 s+=p?win3(400,fy-54,280,126,1,{ct:['#FFE08A','#F2BE4A'],its:[]}):win3(400,fy-62,430,140,1.02,{ct:['#FFE08A','#F2BE4A'],its:[]});
 if(!p)s+=shelf(84,fy-96,96,['plant','jar','plant'],'#D8A060',1.1)+shelf(716,fy-96,96,['plant','cup','plant'],'#D8A060',1.1)+pst(84,fy-52,48,'flo','#8ED27A',-3,{pin:0})+pst(716,fy-52,48,'sun','#FFCB4D',3,{pin:0});
 s+=gar3(['leaf','flag','heart'],['#8ED27A','#FFD24A','#FF9AB8','#7EC6F0','#6CC07A']);
 if(!LT)s+=ray(p?[[200,fy-60],[600,fy-60],[760,400],[60,400]]:[[210,fy-60],[590,fy-60],[760,400],[120,400]],'#FFFBE0',.55,'p');
 const bx=400,by=p?fy+58:fy+78,bk=p?1.02:1.36,bw=p?150:196;
 s+=at(bx,by,bk,E(0,2,bw+10,10,'#3A2414',OP(.15))+[-bw+14,bw-26].map(a=>R(a,-52,13,52,'#B8743E',3)).join('')+R(-bw+20,-22,bw*2-40,8,'#C98A52',3)+R(-bw,-66,bw*2,16,'#E8B078',6)+R(-bw,-66,bw*2,5,'#FFDDAE',4));
 const top=Y(by)-66*bk*U,on=(a,k,c)=>T(X(bx)+a*bk*U,top,U*k*bk,c);
 s+=soft(bx,(top-44*U)/H*400,p?80:110,p?56:90,'#FFF8C8',.85,'pf')+on(0,p?1.24:1.3,flowY(0,0,1,{nw:1}).replace(/^<g[^>]*>/,'').replace(/<\/g>$/,''));
 // 澆水壺、小鏟子、土、小苗
 s+=on(p?-60:-72,1,E(0,1,20,3,'#3A2414',OP(.12))+R(-15,-26,28,26,'#5CB8E8',6)+L('M12 -16L27 -32','#5CB8E8',6)+E(29,-34,6,4,'#8AD0F4')+P('M-15 -22Q-30 -20 -28 -8Q-26 0 -14 -4','none',' stroke="#3F9CD0" stroke-width="4"')+R(-13,-23,24,5,'#A8E0FA',2)+P(heartD(-1,-10,4.4),WH))+on(p?62:74,1,E(0,1,22,3,'#3A2414',OP(.12))+P('M-18 0Q-20 -30 -13 -34H13Q20 -30 18 0Z','#F0C48A')+R(-13,-24,26,14,WH,3,OP(.9))+L('M0 -12V-20','#5FB46A',2)+E(-4,-19,4,2,'#7CCB66')+E(4,-19,4,2,'#7CCB66')+E(0,-34,13,3.4,'#8A5E40'));
 if(!p)s+=on(-128,.9,[-18,0,18].map((a,i)=>P(`M${a-7} -12H${a+7}L${a+5} 0H${a-5}Z`,['#FF9A7A','#FFCB4D','#B8A4F4'][i])+L(`M${a} -12V-22`,'#5FB46A',2)+E(a-4,-22,4.6,2.4,'#8ED27A',` transform="rotate(20 ${a-4} -22)"`)+E(a+4,-23,4.6,2.4,'#7CCB66',` transform="rotate(-20 ${a+4} -23)"`)).join(''))+on(132,.95,L('M-10 -2L-24 -20','#C8905A',4)+P('M-12 -6L2 -2L-2 4Q-12 6 -14 0Z','#9AA8C8')+[8,24].map((a,i)=>P(`M${a-7} -12H${a+7}L${a+5} 0H${a-5}Z`,['#7EC6F0','#FF9AC8'][i])+L(`M${a} -12V-20`,'#5FB46A',2)+flw(a,-24,5,i?'#FFFFFF':'#FFB36A')).join(''));
 if(p)s+=kid(130,350,80,'bunny',{cl:'#FF9AB8',pose:'hold',item:HO.wcan(),happy:1,look:.6})+kid(676,348,80,'cat',{cl:'#8ED27A',pose:'clap',happy:1,look:-.6})+F3(bed(400,392,1,96,['#FFD43A','#FFFFFF','#FF9AB8']));
 else s+=kid(150,368,86,'bunny',{cl:'#FF9AB8',pose:'hold',item:HO.wcan(),happy:1,look:.7})+kid(236,382,84,'chick',{cl:'#7EC6F0',pose:'clap',happy:1,look:.5})+kid(580,382,84,'cat',{cl:'#8ED27A',pose:'hold',item:HO.plant(),happy:1,look:-.6})+kid(664,368,86,'bear',{cl:'#FFCB4D',pose:'wave',happy:1,look:-.6})+E3(plantB(34,fy+60,1.2,'#FF9A7A')+plantB(766,fy+60,1.2,'#7EC6F0'));
 return s};
/* ================= 第二階段：院子、操場、義賣攤位、圖書小屋裡面、星光舞台（yard71、tunnel73、finish73、booth75、nook75、stage75） ================= */
const bareT=(x,y,k)=>at(x,y,k,SH(26,4)+P('M-7 2Q-3 -30 -6 -62H6Q3 -30 8 2Z','#9A7462')+L('M0 -56V-104M0 -60L-26 -92M0 -66L27 -98M-14 -78L-34 -82M14 -84L36 -84M0 -88L-14 -118M0 -92L15 -120M-24 -90L-26 -108M25 -96L30 -112','#9A7462',5)+[[-34,-82],[36,-84],[-26,-108],[30,-112],[15,-120],[-14,-118],[-20,-88],[21,-93],[0,-104]].map(([a,b],i)=>E(a,b+4,5,3.4,['#F0A04A','#E8804A','#F6C25A'][i%3],` transform="rotate(${i*47} ${a} ${b+4})"`)).join(''));
const leafs3=(m,sd,y0,y1)=>{const r=rng(sd);let g='';for(let i=0;i<m;i++){const x=X(r()*800),y=Y(y0+(y1-y0)*r());g+=E(x,y,(4+r()*2)*U,(2.2+r())*U,['#F0A04A','#E8804A','#F6C25A','#D8683A'][i%4],` transform="rotate(${Math.round(r()*180)} ${n(x)} ${n(y)})"`)}return g};
const pileL=(x,y,k)=>at(x,y,k,E(0,2,40,6,'#3A2A1A',OP(.14))+P('M-38 2Q-28 -20 -8 -22Q12 -26 24 -14Q36 -8 38 2Z','#E8944A')+[[-24,-4,'#F6C25A'],[-12,-14,'#D8683A'],[2,-18,'#F6C25A'],[14,-10,'#D8683A'],[26,-4,'#F0A04A'],[-2,-6,'#FFD27A'],[-18,-10,'#FFD27A']].map(([a,b,c],i)=>E(a,b,7,4,c,` transform="rotate(${i*50} ${a} ${b})"`)).join(''));
// 溜滑梯：樓梯在左、滑下來往右；出口前面空著，不站小朋友
const slide3=(x,y,k,f)=>at(x,y,k,E(40,4,110,9,'#2A3A2A',OP(.14))+[-34,2].map(a=>R(a,-104,8,106,'#5CA8E8',3)).join('')+[0,1,2,3,4].map(i=>R(-32,-20-i*18,38,6,'#FFD95A',3)).join('')+R(-38,-110,54,9,'#FF8A7A',4)+R(-38,-142,6,36,'#5CA8E8',3)+R(10,-142,6,36,'#5CA8E8',3)+P('M-46 -140L-11 -170L24 -140Z','#FF8A7A')+P('M-46 -140L-11 -170L-7 -166L-38 -140Z','#FFB4A4')+`<path d="${starD(-11,-150,5,.56)}" fill="#FFE07A" stroke="#FFE07A" stroke-width="2" stroke-linejoin="round"/>`+P('M12 -106Q44 -100 62 -52Q78 -10 128 -8L130 2Q70 4 50 -40Q34 -80 10 -90Z',grad('sl3',[[0,'#FFD86A'],[1,'#F6A83A']]))+P('M12 -106Q44 -100 62 -52Q78 -10 128 -8','none',' stroke="#FFF0B8" stroke-width="5" stroke-linecap="round"')+R(56,-24,6,26,'#5CA8E8',2)+E(140,4,30,6,'#F6DDA4'),{f});
const swing3=(x,y,k)=>at(x,y,k,E(0,3,92,8,'#2A3A2A',OP(.13))+L('M-78 0L-62 -112M-46 0L-62 -112M78 0L62 -112M46 0L62 -112','#8E7AE0',7)+L('M-70 -112H70','#B8A6F6',9)+[[-28,'#FF8A8A'],[28,'#5CC4B0']].map(([a,c])=>L(`M${a-12} -110V-34M${a+12} -110V-34`,'#9AA4C4',2.4)+R(a-17,-36,34,8,c,4)+R(a-17,-36,34,3,lt(c,.45),2)).join(''));
const sandb=(x,y,k)=>at(x,y,k,E(0,6,86,12,'#2A3A2A',OP(.13))+P('M-78 -14H78L88 8H-88Z','#C98A52')+P('M-70 -10H70L78 4H-78Z',grad('sb3',[[0,'#FFEBB8'],[1,'#F2CE8C']]))+R(-90,6,180,8,'#E8B078',4)+T(-26,0,1,P('M-14 0L-11 -20H11L14 0Z','#F6DCA0')+[-9,0,9].map(a=>R(a-3,-26,6,7,'#F6DCA0',1)).join(''))+T(28,2,1,P('M-9 -14H9L7 0H-7Z','#FF7A8A')+L('M-9 -14Q0 -24 9 -14','#D85A6A',2))+L('M52 0L64 -16','#5CA8E8',4)+P('M46 4l8 -7l5 5l-8 6z','#5CA8E8'));
D.yard71=()=>{const p=A.P,st=A.stage,hz=p?168:176;let s=band(0,hz+40,grad('ys',[[0,'#9CC8F0'],[.55,'#CFE4F6'],[1,'#FBF0E6']]));
 s+=soft(p?640:660,p?56:54,120,120,'#FFF2C4',.8,'ys')+at(p?640:660,p?56:54,1,C(0,0,20,'#FFEBAA')+C(0,0,15,'#FFF7D6'))+cloud(170,p?66:56,.86)+cloud(430,p?40:40,.66,.9)+birds(p?330:330,p?88:84,1,'#8A8AB0');
 s+=ridge(hz+4,42,711,'#C4D4EA',{soft:1,a:.9,w:170})+ridge(hz+8,26,712,'#B9D4B4',{soft:1})+[60,120,300,360,470,560,740].map((x,i)=>pine(x,hz+14,.62+(i%3)*.1,i%2?'#5AA07A':'#6AAE86',{sh:0})).join('')+school(p?600:640,hz+20,p?.6:.78);
 s+=fence(hz+26,.72,'#FFFFFF',{gap:p?[[330,470]]:[[372,440]],a:.96})+(p?'':at(406,hz+27,.8,[-1,1].map(q=>R(q*42-4,-46,8,46,'#C98A52',2)+C(q*42,-48,6,'#FFD24A')).join('')+P('M-46 -48Q0 -78 46 -48','none',' stroke="#C98A52" stroke-width="6" stroke-linecap="round"')));
 s+=band(hz+26,400,grad('yg',[[0,'#D2E0A0'],[.4,'#BCD488'],[1,'#A2C470']]))+[[110,hz+46,160],[430,hz+56,210],[700,hz+44,160],[260,350,180],[620,366,190]].map(([a,b,w])=>E(X(a),Y(b),w*U,8*U,'#E4ECB8',OP(.55))).join('');
 // 彎彎的小路
 s+=P(`M${n(X(p?360:388))} ${n(Y(hz+27))}Q${n(X(p?330:360))} ${n(Y(270))} ${n(X(p?270:330))} ${n(Y(320))}T${n(X(p?260:300))} ${n(Y(404))}H${n(X(p?560:510))}Q${n(X(p?500:470))} ${n(Y(340))} ${n(X(p?470:440))} ${n(Y(290))}T${n(X(p?440:424))} ${n(Y(hz+27))}Z`,grad('yp',[[0,'#FBEBCC'],[1,'#EFD4A4']]));
 s+=grass(hz+36,396,LT?20:60,713,{c:'#8AA85A',c2:'#E4F0A8',no:[[300,500,hz,400]]})+leafs3(LT?16:44,714,hz+44,394);
 if(p)s+=bareT(60,hz+64,1)+slide3(150,300,.86)+bareT(760,hz+70,1.1)+swing3(620,286,.78)+pileL(700,352,1)+kid(410,322,74,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1,headX:scarf('#FFCB4D')})+kid(560,344,74,'bear',{cl:'#8ED27A',pose:'wave',happy:1,headX:HT.beanie('#FF8A8A')})+kid(120,366,74,'cat',{cl:'#7EC6F0',pose:'clap',happy:1,headX:HT.beanie('#FFCB4D')});
 else s+=bareT(40,hz+72,1.4)+slide3(138,308,1.08)+swing3(664,300,1.02)+bareT(782,hz+80,1.35)+sandb(560,364,.92)+pileL(276,376,1.05)+kid(358,350,78,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1,headX:scarf('#FFCB4D')})+kid(416,342,78,'bear',{cl:'#8ED27A',pose:'wave',happy:1,look:-.4,headX:HT.beanie('#FF8A8A')})+kid(84,372,80,'cat',{cl:'#7EC6F0',pose:'clap',happy:1,look:.5,headX:HT.beanie('#FFCB4D')})+kid(476,374,80,'chick',{cl:'#B8A4F4',pose:'hold',item:HO.shovel(),happy:1,look:.5,headX:scarf('#FF8A6A')});
 s+=E3([[p?200:220,p?120:128],[p?520:520,p?140:120],[p?640:350,p?190:150]].map(([x,y],i)=>L(`M${n(X(x))} ${n(Y(y))}q${n(20*U)} ${n(-9*U)} ${n(38*U)} 0t${n(32*U)} ${n(-3*U)}q${n(9*U)} ${n(-5*U)} ${n(5*U)} ${n(-11*U)}q${n(-5*U)} ${n(-4*U)} ${n(-9*U)} 0`,WH,2.4*U,OP(.8))+E(X(x)+58*U,Y(y)+9*U,4.6*U,2.6*U,'#F0A04A',` transform="rotate(${30+i*50} ${n(X(x)+58*U)} ${n(Y(y)+9*U)})"`)).join(''));
 return s};
// 操場的底：天空、校舍、樹、跑道（ty＝跑道上緣、bt＝下緣）
const track3=(ty,bt,o)=>{const p=A.P,st=A.stage,hz=p?160:168;let s=band(0,hz+40,grad('ts',[[0,'#5FB8F4'],[.5,'#A6DCFB'],[1,'#EAF8FF']]))+soft(o.sx,50,130,130,'#FFF2B8',.85,'ts')+at(o.sx,50,1,C(0,0,22,'#FFE58A')+C(0,0,17,'#FFF3BC'))+cloud(o.sx>400?160:620,p?64:56,.9)+cloud(410,42,.7,.92)+birds(o.sx>400?320:500,76,1.1);
 s+=ridge(hz+4,44,o.sd,'#B9DDEB',{soft:1,a:.9,w:170})+ridge(hz+8,26,o.sd+1,'#A6D9A4',{soft:1,a:.95})+trow(hz+12,o.sd+2,.62,'gdygpgd',{st:46})+school(o.hx,hz+22,p?.66:.86)+fence(hz+26,.7,'#FFFFFF',{a:.95})+hedge(hz+28,o.sd+3,.6,'#7CCB66',{f:LT?0:16});
 s+=band(hz+26,400,grad('tg',[[0,'#A9E283'],[.35,'#8FD56C'],[1,'#78C45C']]))+[[90,hz+44,160],[420,hz+40,210],[720,hz+48,170]].map(([a,b,w])=>E(X(a),Y(b),w*U,7*U,'#C6F09C',OP(.55))).join('');
 const cv=(y,b)=>`M${n(-W*.5)} ${n(Y(y+b*1.9))}Q${n(W/2)} ${n(Y(y-b*2.1))} ${n(W*1.5)} ${n(Y(y+b*1.9))}`;
 s+=P(cv(ty-2,8)+`V${n(Y(bt+32))}Q${n(W/2)} ${n(Y(bt-8))} ${n(-W*.5)} ${n(Y(bt+32))}Z`,'#C8583E')+P(cv(ty,8)+`V${n(Y(bt+28))}Q${n(W/2)} ${n(Y(bt-11))} ${n(-W*.5)} ${n(Y(bt+28))}Z`,grad('tk3',[[0,'#F79A74'],[1,'#EC7C5C']]))+[[0,2],[.24,2.4],[.52,3],[.84,3.6]].map(([f,w])=>`<path d="${cv(ty+4+(bt-ty-4)*f,8+f*2.6)}" fill="none" stroke="#FFFFFF" stroke-width="${n(w*U)}" opacity=".92"/>`).join('');
 s+=grass(hz+40,ty-8,LT?16:44,o.sd+5,{fl:.2})+grass(p?372:384,400,LT?10:26,o.sd+6,{fl:.35,k:1.2});const gy=st?(p?76:58):(p?22:20),gc=['#FFCB4D','#7EA0F4','#FF8A8A','#8ED27A','#FFFFFF','#B8A4F4'];
 return s+garl(-30,gy,270,gy+4,18,['flag','star'],gc,24)+garl(270,gy+4,540,gy+4,18,['flag','star'],gc,24)+garl(540,gy+4,830,gy,18,['flag','star'],gc,24)};
D.tunnel73=()=>{const p=A.P,ty=p?246:262,bt=p?346:356;let s=track3(ty,bt,{sx:p?690:120,sd:761,hx:p?250:600});
 if(p)s+=tentC(170,ty-6,.8,'#FFC23A','star')+tentC(650,ty-6,.8,'#6E94F0','moon')+cave(400,322,1.42)+hoop(400,344,1.2,'#FFD95A')+hoop(400,358,1.3,'#7EC6F0')+cone(180,340,1.1)+cone(620,340,1.1,'#FFC23A')+kid(120,388,76,'bunny',{cl:'#FFCB4D',pose:'hold',item:HO.pom('#FFCB4D'),happy:1,look:.5,headX:HT.band('#FFCB4D')})+kid(686,390,76,'puppy',{cl:'#7E9CF0',pose:'hold',item:HO.pom('#7EA0F4'),happy:1,look:-.5,headX:HT.band('#6E94F0')});
 else s+=tentC(96,ty-6,1.05,'#FFC23A','star')+tentC(704,ty-6,1.05,'#6E94F0','moon')+kid(176,ty+2,76,'cat',{cl:'#FFCB4D',pose:'clap',happy:1,look:.5})+kid(626,ty+2,76,'mouse',{cl:'#7E9CF0',pose:'hold',item:HO.moonfl(),happy:1,look:-.5})+cave(376,330,1.86)+hoop(520,344,1.3,'#FFD95A')+hoop(586,350,1.35,'#7EC6F0')+hoop(652,346,1.3,'#8ED27A')+at(246,352,1.2,E(0,2,30,5,'#5A2A1A',OP(.15))+P('M-28 -4H24L30 3H-30Z','#7ED2C8')+R(-30,2,60,4,'#4FB0A6',2))+cone(196,356,1.2)+cone(500,360,1.1,'#FFC23A')+kid(92,394,86,'bunny',{cl:'#FFCB4D',pose:'hold',item:HO.pom('#FFCB4D'),happy:1,look:.6,headX:HT.band('#FF8A6A')})+kid(738,396,86,'puppy',{cl:'#7E9CF0',pose:'hold',item:HO.pom('#7EA0F4'),happy:1,look:-.6,headX:HT.band('#FFE07A')})+F3(bed(400,400,.9,90)+bushF(12,400,.7));
 return s+bfly(p?600:470,p?214:214,1,'#FFD95A','#FFF0B0')};
D.finish73=()=>{const p=A.P,ty=p?248:262,bt=p?346:356;let s=track3(ty,bt,{sx:p?110:660,sd:771,hx:p?590:170});
 // 頒獎的小檯子和獎牌桌（沒有數字：星星、月亮、愛心）
 const med=(x,y,k)=>at(x,y,k,E(0,1,48,6,'#2A4A3A',OP(.16))+R(-38,-30,5,30,'#B8743E',1)+R(33,-30,5,30,'#B8743E',1)+R(-44,-34,88,7,'#FFFFFF',3)+P('M-44 -28H44V-16'+Array.from({length:8},()=>'a5.5 5.5 0 0 1 -11 0').join('')+'Z','#FFB0C4')+[-28,-10,8,26].map((a,i)=>L(`M${a-5} -35L${a} -46L${a+5} -35`,['#FF7A8A','#5CA8F0','#8ED27A','#B8A4F4'][i],3)+C(a,-39,5.6,'#FFCB4D')+P(starD(a,-39,3.4),WH)).join(''));
 if(p)s+=tentC(140,ty-6,.8,'#FFC23A','star')+tentC(670,ty-6,.8,'#6E94F0','moon')+goalG(400,328,1.16)+med(400,396,.86)+kid(110,384,76,'chick',{cl:'#7E9CF0',pose:'hold',item:HO.moonfl(),happy:1,look:.6})+kid(690,390,76,'bunny',{cl:'#FFCB4D',pose:'clap',happy:1,look:-.6});
 else s+=tentC(90,ty-6,1.05,'#FFC23A','star')+tentC(222,ty-12,1,'#6E94F0','moon')+med(700,ty+2,1.15)+kid(156,ty,76,'bunny',{cl:'#FFCB4D',pose:'hold',item:HO.starfl(),happy:1,look:.5})+kid(570,ty+2,76,'cat',{cl:'#7E9CF0',pose:'clap',happy:1,look:-.5})+goalG(400,338,1.46)+cone(226,356,1.15)+cone(590,358,1.15,'#FFC23A')+kid(90,394,88,'chick',{cl:'#7E9CF0',pose:'hold',item:HO.moonfl(),happy:1,look:.6})+kid(180,398,86,'puppy',{cl:'#7E9CF0',pose:'clap',happy:1,look:.6,headX:HT.band('#FFE07A')})+kid(640,398,86,'lamb',{cl:'#FFCB4D',pose:'clap',happy:1,look:-.6})+kid(724,394,88,'piglet',{cl:'#FFCB4D',pose:'hold',item:HO.pom('#FFCB4D'),happy:1,look:-.6});
 {const r=rng(777);s+=E3([...Array(LT?14:34)].map((_,i)=>{const x=X(r()*800),y=Y((A.stage?90:40)+r()*(p?150:140)),c=['#FFCB4D','#7EA0F4','#FF8A8A','#8ED27A','#B8A4F4'][i%5];return i%3?`<rect x="${n(x)}" y="${n(y)}" width="${n(7*U)}" height="${n(4*U)}" rx="1.4" fill="${c}" transform="rotate(${Math.round(r()*180)} ${n(x)} ${n(y)})"/>`:C(x,y,2.6*U,c)}).join(''))}
 return s};
// 春天院子的底
const spring3=(hz,sd)=>{const p=A.P;return band(0,hz+40,grad('zs',[[0,'#7CC8F6'],[.5,'#BEE6FB'],[.86,'#FFF0E6'],[1,'#FFE6EC']]))+soft(p?130:110,50,130,130,'#FFF6C8',.8,'zs')+at(p?130:110,50,1,C(0,0,20,'#FFEBA0')+C(0,0,15.6,'#FFF7D0'))+cloud(p?420:290,48,.85)+cloud(p?660:600,p?90:64,.72)+ridge(hz+4,46,sd,'#C6D8F4',{soft:1,a:.85,w:180})+ridge(hz+8,30,sd+1,'#BFE3B4',{soft:1,a:.95})+trow(hz+13,sd+2,.6,'pgpyppg',{st:44})+fence(hz+24,.68,'#FFFFFF',{a:.95})+band(hz+24,400,grad('zg',[[0,'#BDEB93'],[.4,'#A2DE7C'],[1,'#86CE68']]))+[[110,hz+42,150],[430,hz+60,220],[700,hz+44,150],[210,340,170],[620,360,180]].map(([a,b,w])=>E(X(a),Y(b),w*U,8*U,'#D6F6AC',OP(.5))).join('')};
D.booth75=()=>{const p=A.P,st=A.stage,hz=p?164:172;let s=spring3(hz,781);s+=(p?'':bookH(690,hz+50,.8))+grass(hz+34,396,LT?24:80,784,{fl:.34,no:[[200,600,hz+40,400]]});
 const gk=['heart','flag','star'],gc=['#FF8FB0','#FFD24A','#8ED2C8','#B8A4F4','#FF9A7A','#8ED27A','#FFFFFF'],gy=st?(p?78:60):(p?26:24);s+=garl(-30,gy-6,270,gy,20,gk,gc,24)+garl(270,gy,530,gy,20,gk,gc,24)+garl(530,gy,830,gy-6,20,gk,gc,24);
 s+=p?tree(30,hz+60,1.4,'p')+tree(778,hz+56,1.4,'p'):tree(52,hz+74,1.8,'p')+tree(566,hz+36,.86,'g')+tree(212,hz+36,.9,'p');
 // 大攤位：手作卡片和友誼手環
 const bx=400,by=p?316:352,bk=p?1.02:1.42;s+=E(X(400),Y(by+(p?10:12)),(p?170:250)*U,(p?26:30)*U,'#F6E4BC',OP(.9));
 const cv=()=>{let g='';for(let i=0;i<13;i++){const a=-117+i*18,c=i%2?WH:'#5FBFB4';g+=P(`M${a} -158L${n(-98+(a+117)*196/234)} -184H${n(-98+(a+135)*196/234)}L${a+18} -158Z`,c)+P(`M${a} -158.6h18v8a9 8 0 0 1 -18 0z`,i%2?'#F2FBFA':'#46A69A')}return g};
 const card=(a,b,c,i,r)=>`<g transform="translate(${a} ${b}) rotate(${r})">${R(-11,-22,22,22,WH,2)+R(-9.4,-20.4,18.8,18.8,c,1.6)+[P(heartD(0,-11,5.4),'#FF6F94'),flw(0,-11,5,'#FFD43A','#F0953A'),P(starD(0,-11,6),'#FFFFFF'),C(0,-11,5.4,'#FFE07A')+C(-1.8,-12,.8,'#4A3A4A')+C(1.8,-12,.8,'#4A3A4A')+L('M-2 -9.4q2 1.6 4 0','#4A3A4A',.9)][i]}</g>`;
 const brd=(a,c)=>`<ellipse cx="${a}" cy="-62" rx="7" ry="5" fill="none" stroke="${c}" stroke-width="3.6"/><ellipse cx="${a}" cy="-62" rx="7" ry="5" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-dasharray="2 3"/>`;
 s+=at(bx,by,bk,E(0,3,126,9,'#2A4A3A',OP(.16))+R(-106,-160,6,160,'#F0D4A8',2)+R(100,-160,6,160,'#F0D4A8',2)+R(-100,-150,200,92,'#E6F6F2',3,OP(.72))+L('M-96 -142Q0 -132 96 -142','#C8A070',1.6)+[-78,-52,52,78].map((a,i)=>`<g>${R(a-10,-137+(i%3?2:0),20,16,WH,1.6)}${P(i%2?heartD(a,-128,4.4):starD(a,-128,5),['#FF8FB0','#FFD24A','#7EC6F0','#B8A4F4'][i])}${R(a-2,-141,4,7,'#FFB04A',1)}</g>`).join(''));
 s+=kid(p?330:370,by-(p?26:62),p?82:88,'bunny',{cl:'#FFCB4D',happy:1})+kid(p?470:432,by-(p?26:62),p?82:88,'bear',{cl:'#8ED27A',pose:'wave',happy:1});
 s+=at(bx,by,bk,R(-116,-58,232,12,'#FFE2B0',5)+R(-116,-58,232,4,'#FFF6E2',3)+R(-108,-46,216,46,'#FF9AB8',4)+[-5,-3,-1,1,3,5].map(i=>R(i*18-6,-46,12,46,WH,0,OP(.36))).join('')+P('M-110 -47H110V-38'+Array.from({length:16},()=>'a6.9 6.9 0 0 1 -13.75 0').join('')+'Z','#FFF4F8')+C(0,-18,15,WH)+P(heartD(0,-17.4,9),'#FF6F94')+card(-96,-58,'#FFD0DE',0,-6)+card(-74,-58,'#CFE8FB',1,4)+card(-52,-58,'#FFE08A',2,-3)+card(-86,-50,'#BFEAD2',3,3)+brd(48,'#FF8A8A')+brd(62,'#7EC6F0')+brd(76,'#FFCB4D')+brd(55,'#8ED27A')+brd(69,'#B8A4F4')+R(86,-78,18,20,'#C8905A',3)+[90,95,100].map((a,i)=>L(`M${a} -78v-10`,['#FF8A8A','#7EC6F0','#8ED27A'][i],3)).join('')+cv()+R(-100,-188,200,6,'#8ED8CE',3)+C(0,-184,18,WH)+C(0,-184,15,'#5FBFB4')+P(heartD(0,-183.4,8.4),'#FFFFFF'));
 s+=loveBox(p?640:590,p?338:368,p?1:1.24);
 if(p)s+=kid(150,350,80,'cat',{cl:'#7EC6F0',pose:'hold',item:HO.heartc(),happy:1,look:.6})+kid(700,376,78,'chick',{cl:'#B8A4F4',pose:'clap',happy:1,look:-.6})+F3(bed(130,396,1,90)+bed(690,400,.9,80));
 else s+=kid(196,364,86,'cat',{cl:'#7EC6F0',pose:'hold',item:HO.heartc(),happy:1,look:.6})+kid(118,356,84,'mouse',{cl:'#FFB36A',pose:'clap',happy:1,look:.6})+kid(676,376,104,'lamb',{cl:'#FF9A7A',pose:'hold',item:HO.bouq(),adult:1,look:-.5})+(st?'':kid(738,384,82,'chick',{cl:'#B8A4F4',pose:'hold',item:HO.heartc(),happy:1,look:-.6}))+F3(bushF(10,402,.8,{cs:['#FF9AB8','#FFFFFF','#FFD95A','#FFB36A','#C8B4F8']})+bed(280,403,.9,90));
 return s+petal(LT?8:26,785,p?110:96,392)};
// 圖書小屋裡面：兩面牆的書、小沙發、窗戶、檯燈；br＝下雨漏水的那一天（水桶接著水）
const nookR=br=>()=>{const p=A.P,fy=p?198:236;let s=band(0,fy,grad('nw',[[0,'#F2D2A0'],[1,'#E8BE88']]));{let d='';for(let x=-W*.2;x<W*1.2;x+=44*U)d+=`M${n(x)} 0V${n(Y(fy))}`;s+=L(d,'#CF9E66',2*U,OP(.55))}
 s+=wood(fy,'#F6D4A0','#DCA468','#A8683A',782)+band(fy-6,fy,'#C98A52');
 // 屋頂的木樑
 s+=P(`M${n(-W*.1)} ${n(Y(p?34:46))}L${n(W/2)} ${n(Y(p?-26:-40))}L${n(W*1.1)} ${n(Y(p?34:46))}V${n(-20*U)}H${n(-W*.1)}Z`,'#C98A52')+L(`M${n(-W*.1)} ${n(Y(p?36:48))}L${n(W/2)} ${n(Y(p?-22:-36))}L${n(W*1.1)} ${n(Y(p?36:48))}`,'#9A5E30',7*U);
 const cs=['#FF8A8A','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9AC8','#7ED2C8','#FFB36A'];
 const bcase=(x,k,m,h,sd)=>at(x,fy+3,k,(()=>{const r=rng(sd*77+3),w=m*40+12,H0=h*40+14;let g=E(0,1,w/2+6,5,'#3A2414',OP(.16))+R(-w/2,-H0,w,H0,'#B8743E',6)+R(-w/2+5,-H0+6,w-10,H0-12,'#8A5230',3)+R(-w/2-5,-H0-6,w+10,9,'#D89A5C',4);for(let j=0;j<h;j++){const y=-H0+8+(j+1)*40-6;let a=-w/2+9;while(a<w/2-12){const q=r();if(q<.08){g+=T(a+9,y,.92,[ITEM.plant,ITEM.globe,ITEM.duck,ITEM.jar][Math.floor(r()*4)]());a+=20;continue}const bw=4.6+r()*3.6,bh=20+r()*9,c=cs[Math.floor(r()*8)];g+=R(a,y-bh,bw,bh,c,1)+R(a+1,y-bh+3,bw-2,1.8,WH,.6,OP(.7));a+=bw+.8}g+=R(-w/2+4,y,w-8,5,'#D89A5C',2)}return g})());
 if(p)s+=bcase(140,.94,3,4,1)+bcase(660,.94,3,4,2)+win3(400,fy-50,78,96,.94,{ct:['#F6B0A0','#E08A7A'],t:br?'spr':'spr',its:[['plant',.5]]});
 else s+=bcase(124,1.06,5,4,1)+bcase(676,1.06,5,4,2)+win3(400,fy-54,150,110,1,{ct:['#F6B0A0','#E08A7A'],its:[['plant',.16],['jar',.84]]});
 if(br){const x0=X(400),k=(p?.94:1)*U,wx=p?78:150,wh=p?96:110,yt=Y(fy-(p?50:54));s+=R(x0-wx/2*k,yt-wh*k,wx*k,wh*k,'#7C93B4',10*k,OP(.62));let d='';const r=rng(99);for(let i=0;i<(p?14:26);i++){const x=x0+(r()-.5)*wx*.92*k,y=yt-wh*k*(.96-r()*.8);d+=`M${n(x)} ${n(y)}l${n(-3*k)} ${n(12*k)}`}s+=L(d,'#E4F0FC',2*U,OP(.9))}
 // 掛著的小燈、旗子
 s+=garl(p?60:250,p?70:58,p?740:550,p?70:58,p?10:12,['bulb'],['#FFE07A','#FFB0C0','#BFE4FF','#C8F0B8'],22);
 s+=rug(400,p?330:350,p?160:220,p?36:36,'star','#FFC8B0');
 // 爺爺的搖椅式小沙發、落地燈、小桌子（書和熱茶）
 const arm=(x,y,k)=>at(x,y,k,E(0,3,62,8,'#3A2414',OP(.16))+[-40,34].map(a=>R(a,-10,8,12,'#8A5230',2)).join('')+P('M-46 -40Q-50 -108 0 -110Q50 -108 46 -40Z',grad('ar3',[[0,'#7CBFA4'],[1,'#4E9A7E']]))+R(-44,-42,88,26,'#8ED0B6',12)+R(-58,-62,22,52,'#5CAA8C',11)+R(36,-62,22,52,'#5CAA8C',11)+R(-26,-82,52,34,'#FFE2B0',10)+P(heartD(0,-64,8),'#FF9A7A')+HI(-26,-94,9,4,.4));
 const fl=(x,y,k)=>soft(x,y-(p?52:92),p?80:110,p?80:100,'#FFE6A0',.7,'lp')+at(x,y,k,E(0,1,20,4,'#3A2414',OP(.16))+R(-16,-5,32,6,'#8A5230',3)+R(-2,-116,4,112,'#A8683A',2)+P('M-26 -112L-15 -146H15L26 -112Q0 -104 -26 -112Z','#FFDD8A')+P('M-15 -146H15L17 -140H-17Z','#FFF0C0'));
 const tbl3=(x,y,k)=>at(x,y,k,E(0,1,38,6,'#3A2414',OP(.15))+R(-4,-38,8,38,'#A8683A',2)+E(0,-1,16,4,'#8A5230')+E(0,-40,36,9,'#D89A5C')+E(0,-42,36,9,'#F2C48A')+T(-12,-43,.9,R(-13,-6,26,6,'#8ED27A',1.4)+R(-11,-12,24,6,'#FF9AB8',1.4)+R(-12,-18,23,6,'#7EC6F0',1.4)+R(-9,-10.8,21,3.4,WH,.8)+R(-10,-16.8,20,3.4,WH,.8))+T(17,-43,.86,cupI('#FFCB6A')));
 const pail=(x,y,k)=>at(x,y,k,E(0,1,26,5,'#3A2414',OP(.17))+E(0,4,44,7,'#A8D8F4',OP(.55))+P('M-22 -34H22L17 0H-17Z',grad('pl3',[[0,'#8AC8F4'],[1,'#5AA0DC']]))+E(0,-34,22,6,'#CFEAFB')+E(0,-34,17,4.2,'#5CB4EC')+L('M-22 -34Q0 -62 22 -34','#8A9AC0',2.6)+L('M-9 -36q9 -5 18 0','#FFFFFF',1.8,OP(.9)));
 if(p){s+=fl(120,fy+50,.92)+arm(230,fy+66,.92)+(br?pail(560,306,1.05):tbl3(600,300,1.05));if(!br)s+=kid(520,346,78,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1,look:-.4})+kid(660,356,78,'bear',{cl:'#7EC6F0',pose:'hold',item:HO.book(),happy:1,look:-.6})}
 else{s+=fl(266,fy+52,1.12)+arm(196,fy+84,1.2)+(br?pail(534,330,1.3):tbl3(560,340,1.25));if(!br)s+=kid(404,356,82,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1,look:-.4})+kid(488,364,82,'chick',{cl:'#FFCB4D',pose:'sit',happy:1,look:-.5})+kid(650,370,84,'bear',{cl:'#7EC6F0',pose:'hold',item:HO.book(),happy:1,look:-.6})+E3(plantB(766,fy+72,1.15,'#FF9A7A'))}
 if(br){const x=p?560:534,y0=p?40:44,y1=p?276:280;s+=E3([.1,.36,.62,.86].map((f,i)=>P(`M${n(X(x))} ${n(Y(y0+(y1-y0)*f)-9*U)}q${n(6*U)} ${n(9*U)} 0 ${n(14*U)}q${n(-6*U)} ${n(-5*U)} 0 ${n(-14*U)}z`,'#5CB4EC',OP(.95))).join('')+E(X(x),Y(y0),20*U,5*U,'#A8784A',OP(.6))+C(X(x),Y(y0)+3*U,3.4*U,'#5CB4EC'))+F3(at(p?660:664,p?350:366,1.2,E(0,1,30,5,'#3A2414',OP(.14))+[['#8ED27A',0],['#FF9AB8',1],['#7EC6F0',2],['#FFCB4D',3]].map(([c,i])=>R(-22+i%2*3,-9-i*9,42,9,c,2)+R(-19+i%2*3,-7.4-i*9,38,5,WH,1)).join('')+P('M-30 -34Q0 -56 32 -34Q30 -26 0 -30Q-28 -26 -30 -34Z','#6EA8F0',OP(.94))+L('M-22 -36Q0 -48 22 -36','#A6CCFA',2)))}
 else s+=ray3(400,p?50:74,fy-20,.42);
 return s};
D.nook75=nookR(0);D.nook75b=nookR(1);
// 星光舞台（季完結）：傍晚的春天院子，屋頂修好的圖書小屋在後面；舞台中間留空
D.stage75=()=>{const p=A.P,st=A.stage,hz=p?160:168;let s=band(0,hz+44,grad('fs',[[0,'#6E7AD8'],[.42,'#C69AE4'],[.76,'#FFBFA8'],[1,'#FFE4B0']]));
 {const r=rng(791);s+=[...Array(LT?14:34)].map((_,i)=>{const x=X(r()*800),y=Y(r()*(hz*.62));return i%5?C(x,y,(1+r()*1.4)*U,'#FFF8DC',OP(.9)):P(starD(x,y,4.4*U,.36),'#FFF0B0')}).join('')}
 s+=at(p?660:690,p?50:46,1,C(0,0,34,'#FFF4C8',OP(.25))+P(moonD(0,0,18),'#FFF2B8'))+cloud(p?200:180,p?80:70,.8,.5)+cloud(p?520:520,p?48:50,.6,.45);
 s+=ridge(hz+4,46,792,'#A89AD8',{soft:1,a:.85,w:180})+ridge(hz+8,30,793,'#B4B48E',{soft:1,a:.95})+trow(hz+13,794,.6,'pgpyppg',{st:44})+fence(hz+24,.68,'#FFF4E4',{a:.95})+band(hz+24,400,grad('fg3',[[0,'#C4DC88'],[.4,'#A8CE74'],[1,'#84B45E']]));
 // 修好的圖書小屋：書本屋頂完整了，窗戶亮著
 const hs=(x,y,k)=>soft(x,y-40,110,p?70:90,'#FFE6A0',.7,'hs')+bookH(x,y,k).replace(/<g transform="rotate\(-6 46 -84\)">[\s\S]*?<\/g>/,'').replace(/<g transform="translate\(74 2\)">[\s\S]*?<\/g>/,'').replace(/<path d="M74 -52q3 5[^>]*\/>/,'').replace(/#FFF2C0/g,'#FFE27A');
 s+=p?hs(400,hz+40,.96):hs(150,hz+52,1.06)+tree(620,hz+40,1.1,'p')+tree(720,hz+52,1.6,'p')+tree(16,hz+60,1.5,'p');if(p)s+=tree(60,hz+58,1.3,'p')+tree(750,hz+56,1.3,'p');
 const gy=st?(p?78:60):(p?24:22);s+=[[-30,270],[270,530],[530,830]].map(([a,b])=>garl(a,gy,b,gy,22,['bulb','heart','star'],['#FFE07A','#FF9AB8','#FFFFFF','#BFE4FF','#C8F0B8'],24)).join('');
 // 圓圓的木頭舞台，邊邊有燈和花
 const sx=400,sy=p?330:344,rx=p?172:270,ry=p?40:46;s+=soft(sx,sy-20,p?190:320,p?90:100,'#FFF2B8',.6,'st')+E(X(sx),Y(sy)+18*U,rx*U+8*U,ry*U,'#3A2A3A',OP(.2))+P(`M${n(X(sx)-rx*U)} ${n(Y(sy))}V${n(Y(sy)+16*U)}A${n(rx*U)} ${n(ry*U)} 0 0 0 ${n(X(sx)+rx*U)} ${n(Y(sy)+16*U)}V${n(Y(sy))}Z`,'#B8743E')+E(X(sx),Y(sy),rx*U,ry*U,grad('sg3',[[0,'#FFDDAE'],[1,'#EDB478']]))+[.2,.4,.6,.8].map(f=>L(`M${n(X(sx)+(f-.5)*2*rx*U)} ${n(Y(sy)-ry*U*Math.sqrt(1-Math.pow((f-.5)*2,2)))}V${n(Y(sy)+ry*U*Math.sqrt(1-Math.pow((f-.5)*2,2)))}`,'#D89A5C',1.8*U,OP(.6))).join('')+`<ellipse cx="${n(X(sx))}" cy="${n(Y(sy))}" rx="${n(rx*.7*U)}" ry="${n(ry*.68*U)}" fill="none" stroke="#FFF4DC" stroke-width="${n(3*U)}" stroke-dasharray="${n(9*U)} ${n(8*U)}" opacity=".85"/>`;
 for(let i=0;i<15;i++){const a=Math.PI*(.04+.92*i/14),x=X(sx)+Math.cos(a)*rx*U,y=Y(sy)+13*U+Math.sin(a)*ry*U;s+=(i%2?C(x,y,9*U,'#FFF0A8',OP(.4))+C(x,y,4*U,'#FFF6D0'):T(x,y,U*1.1,flw(0,0,6,['#FF9AB8','#FFD95A','#FFFFFF','#C8B4F8'][i/2%4|0],'#FFB04A')))}
 s+=(p?bed(110,374,1,90)+bed(700,378,1,90):bed(64,372,1.1,96)+bed(736,372,1.1,96))+lovb(p?150:120,p?286:318,1.1,[[-14,-46,'#FF8FB0'],[13,-52,'#FFD24A'],[0,-72,'#8ED2F4']])+lovb(p?650:680,p?286:318,1.1,[[-14,-50,'#B8A4F4'],[13,-44,'#8ED2C8'],[0,-70,'#FF9A7A']])+grass(hz+40,p?290:300,LT?12:40,795,{fl:.3,c:'#6E9A4E',c2:'#E8F4A8'});
 return s+E3(petal(LT?8:22,796,p?120:110,390)+[[220,130],[330,170],[480,120],[590,176],[140,210],[660,150]].map(([x,y])=>glow(x,y,9,'#FFF2A0',.7)+C(X(x),Y(y),1.8*U,'#FFFBD8')).join(''))};
/* ================= 第三階段：城堡花園（castlegarden72）——積木塔的新場地；中間的石板圓台空著，留給積木 ================= */
const castleG=(x,y,k)=>at(x,y,k,(()=>{const tw=(a,w,h,c,r,fl)=>R(a-w/2,-h,w,h,c,3)+R(a-w/2,-h,w*.32,h,WH,3,OP(.28))+R(a+w*.24,-h,w*.26,h,'#6A5AA8',2,OP(.1))+R(a-w/2-3,-h-5,w+6,8,lt(c,.4),3)+P(`M${a-w/2-6} ${-h-4}L${a} ${n(-h-w*1.35)}L${a+w/2+6} ${-h-4}Q${a} ${-h+3} ${a-w/2-6} ${-h-4}Z`,r)+P(`M${a-w/2-6} ${-h-4}L${a} ${n(-h-w*1.35)}L${n(a-w*.1)} ${-h-1}Z`,WH,OP(.26))+(fl?L(`M${a} ${n(-h-w*1.35)}v-15`,'#B89AD8',1.8)+P(`M${a} ${n(-h-w*1.35-15)}h15l-4 5l4 5h-15z`,fl):'')+P(`M${a-w*.14} ${-h+w*.86}V${-h+w*.5}a${n(w*.14)} ${n(w*.14)} 0 0 1 ${n(w*.28)} 0V${-h+w*.86}Z`,'#7E9CE8')+P(`M${a-w*.14} ${-h+w*.86}V${-h+w*.5}a${n(w*.14)} ${n(w*.14)} 0 0 1 ${n(w*.14)} ${n(-w*.14)}V${-h+w*.86}Z`,'#BFD6FF');
 const cren=(a,b,y,c)=>{let g='';for(let i=a;i<b-5;i+=13)g+=R(i,y-7,8,9,c,1.6);return g};
 return E(0,1,112,9,'#2A4A3A',OP(.14))+tw(-26,30,124,'#F6E0F4','#8E9CF0','#FFD24A')+tw(34,26,108,'#FBE6EE','#F08AB4','#8ED2F4')+R(-92,-52,184,52,'#FBEAF2',3)+cren(-90,90,-52,'#FFF4FA')+R(-92,-52,184,5,'#F0CFE2',0,OP(.7))+[[-70,-24],[-48,-12],[56,-26],[72,-10],[-60,-38],[44,-10]].map(([a,b])=>R(a,b,13,6,'#EBC8DE',2,OP(.75))).join('')+tw(-90,30,84,'#FBE6EE','#F08AB4','#8ED27A')+tw(90,30,84,'#F6E0F4','#8E9CF0','#FF9AB8')+R(-34,-78,68,78,'#FFF2F8',4)+cren(-34,34,-78,'#FFFFFF')+C(0,-60,9,'#FFE08A')+P(heartD(0,-59.6,5),'#FF7A9E')+P('M-19 0V-26A19 19 0 0 1 19 -26V0Z','#C98A5A')+P('M-15 0V-26A15 15 0 0 1 15 -26V0Z','#E8B07A')+L('M0 0V-41','#C98A5A',1.6)+C(-4,-18,1.6,'#FFE08A')+C(4,-18,1.6,'#FFE08A')})());
const topia=(x,y,k,c='#5CB46A')=>at(x,y,k,SH(20,3.4)+P('M-13 -14H13L10 0H-10Z','#E89A7A')+R(-15,-17,30,6,'#F4B496',2)+R(-2,-30,4,14,'#9A6A44')+C(0,-42,17,c)+C(0,-68,12,c)+C(0,-87,8,c)+HI(-6,-48,5,4,.28)+HI(-4,-72,4,3,.28)+HI(-3,-89,2.6,2,.3)+[[8,-38,'#FF9AB8'],[-9,-36,'#FFFFFF'],[5,-64,'#FFE07A'],[-5,-62,'#FF9AB8']].map(([a,b,q])=>C(a,b,2.4,q)).join(''));
const fount=(x,y,k)=>at(x,y,k,E(0,4,72,13,'#2A4A3A',OP(.13))+P('M-66 -16H66Q64 6 0 7Q-64 6 -66 -16Z','#E4DCF2')+E(0,-16,66,11,'#F6F0FC')+E(0,-16,57,8,'#7ECBF2')+E(-14,-18,26,3,'#C6ECFC',OP(.8))+P('M-7 -14L-5 -52H5L7 -14Z','#E4DCF2')+P('M-30 -56H30Q26 -42 0 -42Q-26 -42 -30 -56Z','#EDE6F8')+E(0,-56,30,6,'#F9F5FE')+E(0,-56,24,4,'#8ED4F6')+L('M0 -58V-78',WH,5,OP(.8))+L('M0 -78Q-22 -92 -30 -58M0 -78Q22 -92 30 -58M0 -78Q-9 -90 -12 -58M0 -78Q9 -90 12 -58','#BEE8FC',3,OP(.95))+L('M-29 -52Q-42 -44 -44 -20M29 -52Q42 -44 44 -20','#BEE8FC',2.8,OP(.9))+[[-34,-72],[34,-70],[-48,-34],[49,-36],[0,-88]].map(([a,b])=>C(a,b,2,WH,OP(.95))).join(''));
const roseA=(x,y,k)=>at(x,y,k,SH(40,4)+L('M-32 0V-62Q-32 -100 0 -100Q32 -100 32 -62V0','#FFFFFF',5)+L('M-24 0V-62Q-24 -91 0 -91Q24 -91 24 -62V0','#F0E6FA',3)+[...Array(17)].map((_,i)=>{const q=i/16,a=q<.28?-28:q>.72?28:-Math.cos((q-.28)/.44*Math.PI)*29,b=q<.28?-q/.28*62:q>.72?-(1-q)/.28*62:-62-Math.sin((q-.28)/.44*Math.PI)*34;return C(a+(i%2?3:-3),b,6.6,'#62B86A')+(i%2?flw(a-2,b-1,4.4,['#FF8FB0','#FFFFFF','#FFB4CC'][i%3],'#FFD24A'):'')}).join(''));
const gardenG=o=>{o=o||{};const p=A.P,hz=p?210:206,cy=p?338:346;let s='';
 if(o.sky)s+=band(0,hz+40,grad('cg',[[0,'#8FD3F8'],[.6,'#CDEBFC'],[1,'#F2FBFF']]))+soft(p?660:680,54,130,130,'#FFF4C4',.85,'cg')+at(p?660:680,54,1,C(0,0,22,'#FFE795')+C(0,0,17,'#FFF5CC'))+cloud(170,p?60:56,.9)+cloud(p?430:450,p?96:44,.7,.92)+birds(560,90,1);
 s+=ridge(hz+6,46,721,'#BFE0EE',{soft:1,a:.9,w:180})+ridge(hz+10,28,722,'#B2DFA8',{soft:1})+trow(hz+14,723,.62,'gdgpgyg',{st:42})+castleG(p?210:226,hz+20,p?.95:1.22);
 s+=hedge(hz+24,724,.86,'#6CC070',{f:LT?6:22})+band(hz+22,400,grad('gg',[[0,'#B4E68C'],[.4,'#98DA76'],[1,'#7CC860']]))+[[110,hz+44,150],[430,hz+40,230],[700,hz+50,150]].map(([a,b,w])=>E(X(a),Y(b),w*U,7*U,'#CCF2A2',OP(.55))).join('');
 // 從城堡走過來的小路，接到中間的石板圓台
 const cx=p?210:226;s+=P(`M${n(X(cx)-15*U)} ${n(Y(hz+21))}Q${n(X(cx)+10*U)} ${n(Y(hz+58))} ${n(X(400)-110*U)} ${n(Y(cy)-6*U)}L${n(X(400)-20*U)} ${n(Y(cy)-26*U)}Q${n(X(cx)+100*U)} ${n(Y(hz+44))} ${n(X(cx)+15*U)} ${n(Y(hz+21))}Z`,'#F6E6CC');
 const rx=p?150:226,ry=p?32:38;s+=E(X(400),Y(cy)+7*U,rx*U+5*U,ry*U,'#A89AC4',OP(.55))+E(X(400),Y(cy),rx*U,ry*U,'#E9E2F4')+E(X(400),Y(cy),rx*.86*U,ry*.84*U,'#F8F4FD')+E(X(400),Y(cy),rx*.5*U,ry*.48*U,'#EFE8F8')+[...Array(16)].map((_,i)=>{const a=i/16*Math.PI*2;return L(`M${n(X(400)+Math.cos(a)*rx*.5*U)} ${n(Y(cy)+Math.sin(a)*ry*.48*U)}L${n(X(400)+Math.cos(a)*rx*U)} ${n(Y(cy)+Math.sin(a)*ry*U)}`,'#D6CCE8',1.8*U)}).join('');
 s+=grass(hz+30,392,LT?16:54,725,{fl:.4,no:[[400-rx-20,400+rx+20,cy-60,cy+50]]});
 if(p)s+=roseA(110,hz+72,.9)+fount(640,hz+66,.86)+topia(60,330,1)+topia(745,334,1,'#4FA862')+bed(130,382,1.1,84)+bed(680,384,1.1,84)+(o.kid?kid(230,372,74,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})+kid(570,374,74,'bear',{cl:'#7EC6F0',pose:'wave',happy:1}):'');
 else s+=roseA(438,hz+34,.8)+fount(640,hz+60,1.12)+topia(66,318,1.15)+topia(752,322,1.2,'#4FA862')+topia(96,hz+50,.7,'#6CC46E')+bed(110,372,1.2,104)+bed(694,374,1.2,104)+(o.kid?kid(160,352,80,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1,look:.4})+kid(642,350,80,'bear',{cl:'#7EC6F0',pose:'wave',happy:1,look:-.4}):'')+F3(bushF(8,402,.9)+bushF(790,402,1));
 return s+bfly(p?540:520,p?256:250,1,'#FFB0CC','#FFE0EC')+(LT?'':bfly(p?300:270,p?290:300,.9,'#FFD95A','#FFF0B0'))};
D.castlegarden72=()=>gardenG({sky:1,kid:1});
/* ================= 點心廚房（kitchen34）——「愛心餅乾」用：牆、窗戶、烤箱、層架在後面，下面是大木桌；o.ty＝桌子後緣在畫面的比例，o.part＝'wall'／'table'／都畫 ================= */
const ovenG=(x,y,k)=>at(x,y,k,R(-46,-104,92,106,'#5FB8AE',10)+R(-46,-104,92,30,'#8ED8CE',10)+R(-46,-82,92,8,'#8ED8CE')+[-30,-12,30].map((a,i)=>C(a,-90,6,WH)+L(`M${a} -90l${[3,-3,2][i]} -4`,'#5FA89E',2)).join('')+R(2,-96,16,11,'#3E5A6A',2)+C(7,-90.4,1.6,'#FFE07A')+C(13,-90.4,1.6,'#FFE07A')+R(-37,-68,74,8,'#E8F6F2',4)+R(-38,-56,76,46,'#3E4A5E',7)+R(-34,-52,68,38,grad('ov',[[0,'#FFB45A'],[1,'#FF8A4A']]),5)+L('M-34 -28H34','#8A5A4A',2)+[-20,0,20].map(a=>P(heartD(a,-35,7),'#F0BE7A')+P(heartD(a,-35.6,4.6),'#FFDDA0')).join('')+P('M-30 -50L-14 -50L-28 -18H-34V-46Z',WH,OP(.28))+R(-44,-6,88,5,'#4E9A92',2));
const kjar=(x,y,k,c,lid)=>at(x,y,k,E(0,0,11,2.4,'#3A2414',OP(.14))+R(-10,-24,20,24,'#F2FAFF',5)+R(-8.4,-17,16.8,15.6,c,4)+R(-9,-29,18,6,lid,2.4)+HI(-6,-14,1.5,5,.6)+P(heartD(0,-9,3.2),WH,OP(.9)));
const kwhisk=c=>L('M0 0V20',c,3.4)+`<path d="M0 20Q-9 32 0 42Q9 32 0 20M0 20Q-4 32 0 42Q4 32 0 20" fill="none" stroke="#B8C4D8" stroke-width="1.7"/>`,kspat=c=>L('M0 0V24',c,3.4)+R(-6,23,12,18,lt(c,.35),4),kmitt=c=>P('M-9 6Q-9 0 -3 0H4Q10 0 10 6V26Q10 34 1 34Q-9 34 -9 26V21Q-16 22 -17 16Q-17 11 -12 11Q-9 11 -9 13Z',c)+R(-9,0,19,6,WH,2)+P(heartD(1,19,4.6),WH,OP(.9));
const kbowl=(x,y,k)=>at(x,y,k,E(0,2,36,6,'#3A2414',OP(.15))+P('M-34 -22H34Q32 2 0 3Q-32 2 -34 -22Z','#8EC8F4')+P('M-30 -14H30Q28 -8 26 -6H-26Q-28 -8 -30 -14Z',WH,OP(.4))+E(0,-22,34,8,'#BFE2FA')+E(0,-21,28,5.6,'#FFF2D8')+L('M8 -22L30 -54','#E8A860',4.6)+E(6,-22,8,3.4,'#FFE3B0'));
const kpin=(x,y,k,r)=>at(x,y,k,`<g transform="rotate(${r})">`+E(0,9,46,4,'#3A2414',OP(.13))+R(-54,-4,108,8,'#C98A52',4)+R(-36,-9,72,18,grad('kp',[[0,'#F8D8A6'],[1,'#DDA566']]),8)+HI(-10,-5,20,1.8,.5)+'</g>');
const kitchenG=o=>{o=o||{};const p=A.P,T0=(o.ty||(p?.27:.52))*400,wall=o.part!=='table',tab=o.part!=='wall';let s='';
 if(wall){const q=p?.92:Math.min(1.08,T0/208);
  s+=band(0,T0+12,grad('kw',[[0,'#FFE9CC'],[.6,'#FFF6E4'],[1,'#FFEBD2']]))+dots(0,T0-46*q,'heart',['#FFD2BC','#FFE3A0','#CFEBDD'],{a:.5,r:2.2,sx:48,sy:32});
  {const h=11*U*q,w=17*U*q,y0=Y(T0)-h*3.6;let a='',b='',i=0;for(let y=y0,j=0;j<4;j++,y+=h)for(let x=-W*.05-(j%2)*w/2;x<W*1.05;x+=w,i++){const d=`M${n(x+1)} ${n(y+1)}h${n(w-2)}v${n(h-2)}h${n(-w+2)}z`;if((i*7+j*3)%5===0)b+=d;else a+=d}s+=R(-W*.5,y0-4*U,W*2,h*4+16*U,'#EAF4EE')+P(a,'#FFFFFF')+P(b,'#BFE8DA')+R(-W*.5,y0-6*U,W*2,5*U,'#F6CFA0')}
  if(p){s+=win3(400,T0-20,120,84,.86,{ct:['#FFC0CC','#F08CA4'],its:[['plant',.2],['jar',.82]]})+ovenG(92,T0+20,.9);
   s+=at(690,T0-66,.84,R(-46,0,92,4.4,'#E0A870',1.6))+kjar(652,T0-66,.72,'#FF9AB8','#8ED2C8')+kjar(690,T0-66,.72,'#FFD95A','#FF8A8A')+kjar(728,T0-66,.72,'#8EC8F4','#FFCB4D')}
  else{s+=win3(318,T0-28,166,122,q,{ct:['#FFC0CC','#F08CA4'],its:[['plant',.14],['jar',.86]]})+ovenG(66,T0+16,1.24*q);
   s+=at(478,T0-74*q,1*q,R(-52,0,104,4.6,'#E0A870',1.6)+R(-52,0,104,1.6,WH,.7,OP(.4)))+[['#FF9AB8','#8ED2C8',446],['#FFD95A','#FF8A8A',478],['#8EC8F4','#FFCB4D',510]].map(([a,b,x])=>kjar(x,T0-74*q,.96*q,a,b)).join('')+at(478,T0-66*q,.9*q,[-34,-8,20].map((a,i)=>T(a,2,1,L('M0 -2V2','#A8744A',2)+[kwhisk('#FF8A8A'),kspat('#7EC6F0'),kmitt('#FFB36A')][i])).join(''));
   s+=at(690,T0-88*q,1.1*q,R(-74,0,148,4.6,'#E0A870',1.6))+shelf(690,T0-88*q,140,['cup','plant','cube','cup'],'#E0A870',1.1*q)+shelf(690,T0-136*q,140,['jar','globe','plant','jar'],'#E0A870',1.1*q)}
  const gy=p?8:8;s+=gar3(['heart','flag','cookb0'].filter(k=>HANG[k]),['#FF9AB8','#FFD24A','#8ED2C8','#FFB36A','#B8A4F4'])+(p?'':pend(190,30,'#FF8A8A',.95)+pend(596,26,'#5FBFB4',.95))}
 if(tab){const a=Y(T0),b=H+6,vx=W/2,m=p?4:7;s+=R(-W*.5,a-3*U,W*2,8*U,'#3A2414',0,OP(.14))+R(-W*.5,a,W*2,b-a,grad('kt',[[0,'#F9D7A4'],[.5,'#F2C388'],[1,'#E6AC6C']]));
  let l='',g1='';const vy=a-(b-a)*2.2,px=(x,y)=>vx+(x-vx)*(y-vy)/(a-vy),w=W/m;for(let i=-m;i<=m*2;i++){const x=i*w-W*.02;l+=`M${n(x)} ${n(a)}L${n(px(x,b))} ${n(b)}`;if(i%2)g1+=`M${n(x)} ${n(a)}L${n(x+w)} ${n(a)}L${n(px(x+w,b))} ${n(b)}L${n(px(x,b))} ${n(b)}Z`}
  s+=P(g1,WH,OP(.12))+L(l,'#C98A4E',1.6*U,OP(.42));{const r=rng(341);let k='';for(let i=0;i<(LT?8:22);i++){const x=r()*W,y=a+(b-a)*(.08+r()*.9),q=(12+r()*26)*U;k+=`M${n(x)} ${n(y)}q${n(q*.5)} ${n((r()-.5)*4*U)} ${n(q)} 0`}s+=L(k,'#C98A4E',1.3*U,OP(.3))}
  s+=R(-W*.5,a,W*2,4*U,'#FFE9C4')+R(-W*.5,a+4*U,W*2,2.4*U,'#C98A4E',0,OP(.25));
  // 格子布（放盤子的地方）
  if(o.mat){const [mx,my0,mw,mh0]=o.mat,tp0=Math.max(my0-mh0/2,a+7*U),mh=my0+mh0/2-tp0,my=tp0+mh/2,id=clipR('km',`<rect x="${n(mx-mw/2)}" y="${n(my-mh/2)}" width="${n(mw)}" height="${n(mh)}" rx="${n(18*U)}"/>`),c=mw/9;let g=R(mx-mw/2,my-mh/2,mw,mh,'#FFF4F6');for(let x=mx-mw/2;x<mx+mw/2;x+=c*2)g+=R(x,my-mh/2,c,mh,'#FFB6C8',0,OP(.55));for(let y=my-mh/2;y<my+mh/2;y+=c*2)g+=R(mx-mw/2,y,mw,c,'#FF9CB4',0,OP(.4));s+=R(mx-mw/2+3*U,my-mh/2+6*U,mw,mh,'#8A5230',18*U,OP(.2))+`<g clip-path="url(#${id})">${g}</g>`+`<rect x="${n(mx-mw/2+5*U)}" y="${n(my-mh/2+5*U)}" width="${n(mw-10*U)}" height="${n(mh-10*U)}" rx="${n(14*U)}" fill="none" stroke="#FFFFFF" stroke-width="${n(2.6*U)}" stroke-dasharray="${n(8*U)} ${n(7*U)}"/>`}
  // 麵粉、餅乾模
  const r=rng(77);for(let i=0;i<(LT?6:20);i++)s+=E(X(p?40+r()*150:20+r()*170),Y(p?T0+100+r()*40:T0+100+r()*70),(1+r()*3)*U,(.7+r()*1.6)*U,WH,OP(.75));
  if(!p)s+=kbowl(74,T0+(400-T0)*.42,1.02)+kpin(118,T0+(400-T0)*.8,.95,-14)+at(52,T0+(400-T0)*.72,1,`<path d="${heartD(0,0,13)}" fill="none" stroke="#7E94B8" stroke-width="4"/><path d="${heartD(0,-1,13)}" fill="none" stroke="#C8D6EC" stroke-width="2.4"/>`)}
 return s};
D.kitchen34=()=>kitchenG({});
/* ---------- 第 51～60 章重畫（App 3.5）：scene5/*.js 由 build.py 放進這裡，跟上面共用同一套畫圖工具 ---------- */
/*SC5*/
/* ---------- 接上遊戲 ---------- */
let RUN=0;const run=(w,h,o,fn)=>{const k0=[W,H,U,DZ,LT,A,CUR];W=w;H=h;U=o.px?1:(h>w?Math.min(w/330,h/640):Math.min(w/800,h/450)/(8/9));DZ=o.px?{s:1,x:0,y:0}:null;LT=!!o.lite;CUR=o.k||'';const defs=[],u='k34'+(++RUN).toString(36)+'_',seen={};const id=q=>seen[q]||(seen[q]=u+q);A={id,defs:x=>defs.push(x),has:{},X:{id,addDefs:x=>defs.push(x)},P:h>w,stage:!!o.stage};
 try{const s=fn();return `<defs>${defs.join('')}</defs>`+s}finally{[W,H,U,DZ,LT,A,CUR]=k0}};
window.C34KIT={run,unit:u=>{U=u},rng,grad,E,C,R,P,L,T,at,HI,cloud,birds,ridge,trow,hedge,tree,pine,grass,tuft,bed,bushF,mush3,lib,ginger,cotton,donut,bfly,flwT,hotair,flyk,bird2,ball,lampP,starF,moonF,soft,castleG,kitchen:(w,h,o)=>run(w,h,o||{},()=>kitchenG(o)),garden:(w,h,o)=>run(w,h,o||{},()=>gardenG(o)),garl};
const LITE=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const stageOn=(w,h)=>{try{return S.screen==='stage'&&!S.pmode&&!(w===800&&h===400)}catch(e){return false}};
const MEM=new Map();
const draw=(k,w,h)=>{const st=stageOn(w,h),lt=LITE(),key=[k,Math.round(w),Math.round(h),st?1:0,lt?1:0].join('|');let s=MEM.get(key);if(!s){s=run(w,h,{k,stage:st,lite:lt},()=>D[k]());if(MEM.size>10)MEM.delete(MEM.keys().next().value);MEM.set(key,s)}
 const c='c'+(++RUN).toString(36);s=s.replace(/(\bid="|url\(#)([\w-]+)/g,'$1$2'+c);   // 同一張同時出現兩次，漸層 id 也不會重複
 try{const C3=window.C33SCN;if(C3&&C3.cutS&&C3.ctx)s=C3.cutS(s,C3.ctx(),k)}catch(e){}return s};
const B=window.BG71=window.BG71||{};Object.keys(D).forEach(k=>{B[k]=(w,h)=>{try{return draw(k,w||800,h||400)}catch(e){console.log('bg71',k,e);return ''}}});
const reg=()=>{try{Object.keys(D).forEach(k=>{if(typeof CHBG!=='undefined')CHBG[k]=B[k];if(window.RD40BG)RD40BG[k]=(w,h)=>CHBG[k](w,h)})}catch(e){console.log('n34c reg',e)}};reg();
window.C34SCN={D,draw,reg,names:Object.keys(D),B,ev:c=>eval(c)};
// 第九、十季的故事頁、題目直接拿 BG51／BG56
if(!window.SC5off&&window.SCN31&&SCN31.CFG)Object.keys(D).forEach(k=>{if(/(5[1-9]|60)/.test(k))delete SCN31.CFG[k]});   // 重畫的這些不用再疊 3.1 的加強層
[window.BG51,window.BG56].forEach(G5=>{if(G5)Object.keys(G5).forEach(k=>{if(D[k]&&!window.SC5off)G5[k]=B[k]})});
}catch(e){console.log('n34c',e);window.__c34err=String(e&&e.stack||e)}}).toString()+')()')})();
