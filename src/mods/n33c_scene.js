/* ================= 3.2 補齊（7.2.1）場景升級 第二批（n33c_scene.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 第 41～50 章故事頁的 44 張分場景、其他沒設定過的場景（城堡、南極、北極、夜市集、夜營地、火山的樹、海邊…），還有第 3、9、14、38、44、49 章主場景再補一輪。
 * 用 3.1 的升級工具 n31d3_scene.js（SCN31）＋第 1～50 章的換色 n32d（C32SCN.flat／vivid），不改別人的檔、不改場景名字和尺寸。
 * 每張自己的東西寫在 D[k].ex()，回傳這幾層（都是 SVG 字串）：S 天空後面、B 牆面底、g 地面前、G 地面上、R 指定某個原本的東西前／後、E 場景最上層、K 小動物、F 框景。
 *   東西的位置用 800×400 的設計稿座標；故事頁在 iPad 只看得到中間（x 200～600），所以主要的東西放中間，兩邊給手機橫放看。
 * 安全：小動物站人行道、草地、黃線後面；門口、逃生門、滅火器前不放東西；窗邊、陽台不放可以爬的；第 50 章家裡不加任何像危險的東西。
 * 原始碼：qa/v321/c32/src（kit.js 畫圖工具、s1～s4.js 場景、head.js／tail.js；python3 build_n33c.py 組成本檔）。SCN31.on=false 可以整個關掉比對。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const SCN=window.SCN31,C32=window.C32SCN;if(!SCN||!SCN.CFG||!SCN.wrap||!C32||!C32.flat){console.log('n33c: 沒有 SCN31／C32SCN');return}
const C33=window.C33SCN=window.C33SCN||{};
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
// 大熊的衣服：6 套輪流，隔壁章一定不一樣，同一章的每一頁穿同一套（工作服、太空裝照原本）
let CUR='';const CNO={forest:1,lake:2,hall:3,museum:4,rainbow:5,sea:6,cloud:7,ice:8,candy:9,space:10,street:11,castle:3,taiwan:12,dino:16,farm:18,sports:20,market:21,lab:22,garden:23,recycle:24,town:25,spacebase:26,moon:27,observatory:28,digsite:29,arctic:30,antarctic:30};
const chNo=()=>{if(CNO[CUR])return CNO[CUR];const m=/(\d+)[a-z]*$/.exec(CUR);return m?+m[1]:0};
const OUTFIT=[
 {cl:'#FFF6EE',pants:'#C09A6A',v:()=>[59,65.4,71.8,78.2].map(y=>L(`M26 ${y}Q50 ${y+4} 74 ${y}`,'#FF8A8A',2.8)).join('')},                                                       // 紅白條紋＋卡其褲
 {cl:'#FFD95A',pants:'#5AAE84',v:()=>P('M39 58.4H61V68Q66 69.4 74 68.6V84H26V68.6Q34 69.4 39 68Z','#6CC096')+L('M41 59L38 46M59 59L62 46','#6CC096',3.6)+C(41.4,60.6,1.5,'#FFF0B0')+C(58.6,60.6,1.5,'#FFF0B0')+R(45,63.6,10,7,'#5AAE84',1.8)+L('M45 66H55','#A8E4C4',1)},   // 綠色吊帶褲
 {cl:'#FF9E72',pants:'#8A6654',v:()=>[36,43,57,64].map(x=>L(`M${x} 50V82`,'#FFF0DC',2,OP(.7))).join('')+[60,67,74].map(y=>L(`M26 ${y}Q50 ${y+4} 74 ${y}`,'#D8603E',1.7,OP(.55))).join('')+L('M50 57V80','#FFF6EC',2.6)+[62,68,74].map(y=>C(50,y,1.1,'#C8583A')).join('')},   // 橘色格子襯衫
 {cl:'#FFFFFF',pants:'#8C74B4',v:()=>P('M24 48H43.6Q43 64 45.6 82H24Z','#B79CF0')+P('M76 48H56.4Q57 64 54.4 82H76Z','#B79CF0')+L('M43.6 50Q43 64 45.6 82M56.4 50Q57 64 54.4 82','#9A7CDC',1.4)+[61,67,73].map(y=>C(50,y,1.2,'#FFCB4D')).join('')+R(33.4,68,7,1.8,'#8E70D0',.9)},    // 紫色背心
 {cl:'#FF9AB8',pants:'#DDAE5C',v:()=>[[34,60],[43,63.6],[57,63.6],[66,60],[38,69.6],[50,69.8],[62,69.6],[44,76],[56,76]].map(([a,b])=>C(a,b,1.9,'#FFF6FA')).join('')},                   // 粉紅點點＋芥黃褲
 {cl:'#8AD6AC',pants:'#A67A5C',v:()=>P('M28 66.4Q50 71 72 66.4V73.4Q50 78 28 73.4Z','#FFF3C8')+[34,42,50,58,66].map((x,i)=>P(starD(x,70.2+(2-Math.abs(i-2))*1,2.3),'#FFB04A')).join('')}];   // 薄荷綠毛衣＋咖啡褲
const bearO=o=>{if(!o.adult||o.uni||(o.pants&&o.pants!=='#6A78A8')||/^#(FFFFFF|FF8A6A|5A86D8)$/i.test(o.cl||''))return null;return OUTFIT[chNo()%6]};
const bearS=(s,q)=>{const cp=(/clip-path="(url\(#[^"]+\))"/.exec(s)||[])[1];return s.replace(/(?:<circle cx="[\d.]+" cy="[\d.]+" r="1\.6" fill="#FFFFFF" opacity="\.8"\/>){3}/,()=>`<g${cp?` clip-path="${cp}"`:''}>${q.v()}</g>`)};
// 手機橫放闖關：答案卡在上面一大塊，站在中間的小動物往下移、太高的縮小一點，頭才不會被卡片蓋住（o.keep：不動）
const LANDS=()=>A.stage&&!A.P?W/H>2?.742:.6:0;   // 答案卡的下緣（畫面高度的幾成）：手機橫放、iPad
const FRONT={d27_25:1,town:1,pool48:1};   // 這幾張中間是馬路或水：要移就直接站到最前面的人行道、池邊，不會站在馬路上或水裡
const landY=(x,y,h,o)=>{const q=LANDS();if(!q||o.keep)return [y,h];const px=X(x);if(px<W*.16||px>W*.77)return [y,h];const g=U*(o.headX||o.hat?1.09:1),fl=H*(o.lf||.985),lm=H*q;let py=Y(y);if(py-h*g>=lm)return [y,h];py=FRONT[CUR]?fl:Math.min(fl,lm+h*g);if(py-h*g<lm)h=(py-lm)/g;return [DZ?(py-DZ.y)/DZ.s:py/H*400,h]};
// 原本就在場景裡的動物（圖示）：用原來的顏色、畫在最上面，眼睛清楚、不會被草擋住（腳底在 x,y，w＝寬）
const ani=(k,x,y,w,o={})=>{try{let s=String(ICONART[k]||'');const m=/^<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/.exec(s);if(!m)return '';const vb=((m[1].match(/viewBox="([^"]+)"/)||[])[1]||'0 0 64 64').split(/[\s,]+/).map(Number);let h;[y,h]=landY(x,y,w*(o.t||.96),o);w=h/(o.t||.96);const q=w/vb[2],id='c33a'+(++AN).toString(36)+'_';
 const g=m[2].replace(/\bid="([^"]+)"/g,(z,i)=>`id="${id}${i}"`).replace(/url\(#([^)]+)\)/g,(z,i)=>`url(#${id}${i})`).replace(/href="#([^"]+)"/g,(z,i)=>`href="#${id}${i}"`);
 return `<g class="c33k">${at(x,y,1,E(0,-.6,w*.32,w*.05,'#2A1A4A',OP(.16))+`<g transform="scale(${q.toFixed(4)}) translate(${n(-vb[0]-vb[2]/2)} ${n(-vb[1]-vb[3]*(o.b||.97))})">${A.stage&&window.__c33live!==1?still(g):g}</g>`,{f:o.f})}</g>`}catch(e){return ''}};let AN=0;
const kid=(x,y,h,kind,o={})=>{try{const f=window.__MK31;if(typeof f!=='function')return '';const q=kind==='bear'?bearO(o):null;if(q)o=Object.assign({},o,{cl:q.cl,pants:q.pants,pat:'dot'});[y,h]=landY(x,y,h,o);let s=f(kind,o);if(q)s=bearS(s,q);if(A.stage&&window.__c33live!==1)s=still(s);const i=s.indexOf('>')+1,j=s.lastIndexOf('</svg>');return `<g class="c33k">${at(x,y,h/94,`<g transform="translate(-50 -94)">${s.slice(i,j)}</g>`,{f:o.f})}</g>`}catch(e){return ''}};
/* ---------- 7. 左右的框景（iPad 的故事頁只看得到中間，手機橫放和寬畫面才看得到） ---------- */
const drape=(c1,c2,tie='#FFE08A',wf=.15,hf=.62)=>[-1,1].map(sd=>{const x0=sd<0?-10*U:W+10*U,q=v=>n(x0-sd*v),w=W*wf,h=H*hf;let s=P(`M${q(0)} ${n(-4*U)}H${q(w)}Q${q(w*.8)} ${n(h*.36)} ${q(w*.58)} ${n(h*.62)}Q${q(w*.7)} ${n(h*.8)} ${q(w*.36)} ${n(h)}L${q(0)} ${n(h)}Z`,c1);
 [.2,.38,.56,.74].forEach(f=>{s+=L(`M${q(w*f)} 0Q${q(w*f-6*U)} ${n(h*.34)} ${q(w*(f*.5+.3))} ${n(h*.6)}`,c2,3*U,OP(.5))+L(`M${q(w*f+6*U)} 0Q${q(w*f)} ${n(h*.3)} ${q(w*(f*.5+.34))} ${n(h*.55)}`,WH,1.6*U,OP(.28))});
 return s+P(`M${q(-4)} ${n(-4*U)}H${q(w+6*U)}V${n(12*U)}Q${q(w*.5)} ${n(20*U)} ${q(-4)} ${n(12*U)}Z`,c2,OP(.9))+R(Math.min(+q(w*.44),+q(w*.72)),h*.6-3*U,w*.28,7*U,tie,3.5*U)+C(+q(w*.58),h*.62+9*U,3.8*U,tie)}).join('');
const leafy=(cs=['#3E9050','#2E7A42','#FFB84A'],sides=[-1,1])=>sides.map(sd=>{const x0=sd<0?0:W,d=-sd;let s=L(`M${n(x0-d*20*U)} ${n(-8*U)}q${n(d*60*U)} ${n(26*U)} ${n(d*150*U)} ${n(38*U)}`,'#7A5236',5*U);[[10,6,-30],[32,13,-10],[54,21,8],[76,27,22],[98,33,34],[118,38,46],[22,17,40],[64,30,56],[92,40,64]].forEach(([u,v,a],i)=>{const cx=x0+d*(u-6)*U,cy=(v+8)*U;s+=E(cx,cy,7.6*U,14.6*U,cs[i%3],` transform="rotate(${d*a} ${n(cx)} ${n(cy)})"`)+L(`M${n(cx)} ${n(cy-9*U)}V${n(cy+9*U)}`,WH,.9*U,` opacity=".3" transform="rotate(${d*a} ${n(cx)} ${n(cy)})"`)});return s}).join('');
/* ---------- 8. 每一張場景自己的東西 ---------- */
const D={};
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
const parrot=(x,y,k,c='#FF6A5A',f)=>P5S()?at(x,y,k,P5S().perch(P5S().parrot(/^#(5|4)/.test(c)?'b':/^#FF[AB]/.test(c)?'y':'r'),.52),{f}):at(x,y,k,P('M4 -6Q12 6 8 24L2 6Z','#5A9AE8')+P('M-8 -24Q-10 -2 4 2Q12 -4 10 -20Q8 -34 -2 -34Q-9 -32 -8 -24Z',c)+P('M0 -20Q12 -18 8 0Q0 -4 0 -20Z','#FFCB4D')+P('M4 -14Q12 -12 8 2Q4 -4 4 -14Z','#5A9AE8')+E(-4,-26,4.6,4.4,WH)+C(-4.4,-26,1.6,'#2A2A4A')+P('M-8 -27Q-15 -26 -11 -18Q-8 -20 -7 -23Z','#4A4A5E'),{f});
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
/* ===== 第 41 章 捷運 ===== */
D.metro41door={t:'in',light:[.5,.1,'tl'],v:{s:1.14,g:1.3,b:1.22},ex:()=>({
 G:tiles(288,{p:.2,a:.3,w:70,seed:41,line:'#B8BCD0',la:.5,cols:['#D8CCFA','#BFE6FA','#FFE0C0','#C8ECD8']}),
 E:garl(268,18,560,18,12,['ticket','star'],RB,22)+garl(-10,18,130,18,12,'ticket',RB,22)+garl(600,18,810,18,12,'ticket',RB,22)+pst(30,205,24,'train','#4FC4AE',0,{pin:0})+pst(780,205,24,'leaf','#FFB36A',0,{pin:0}),
 K:kid(418,330,64,'bunny',{pose:'hold',item:HO.bag('#8ED2F4'),cl:'#FF9AB8',happy:1,look:.6})+kid(532,334,66,'puppy',{pose:'hold',item:HO.map(),cl:'#8ED27A',look:-.6})+kid(604,336,84,'bear',{pose:'hold',item:HO.ticket('#FF9AB8'),cl:'#7EC6F0',adult:1,pants:'#6A78A8'})+kid(640,342,58,'chick',{cl:'#FF8A80',pose:'wave'})+kid(182,346,62,'cat',{cl:'#FFCB4D'})+lib('potplant',748,318,1.2)})};
D.metro41car={t:'in',light:[.5,.1,'tl'],v:{s:1.14,g:1.3,b:1.22},ex:()=>({
 G:tiles(304,{p:.34,a:.34,w:74,seed:42,line:'#FFFFFF',la:.3,cols:['#C8B8F4','#A8D8F4','#F4C8D8','#B8E4D4']}),
 E:garl(196,48,430,48,9,'leaf',['#FF9A4A','#FFCB4D','#E87A5A','#8ED27A'],20,.9)+garl(430,48,640,48,9,'leaf',['#FF9A4A','#FFCB4D','#E87A5A','#8ED27A'],20,.9)+garl(640,48,810,48,9,'leaf',['#FF9A4A','#FFCB4D','#E87A5A','#8ED27A'],20,.9)+pst(231,118,28,'pal','#FF9AB8',0,{pin:0})+pst(436,118,28,'heart','#7EC6F0',0,{pin:0})+pst(640,118,28,'tree','#FFCB4D',0,{pin:0}),
 K:kid(352,268,72,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1})+kid(300,268,70,'bear',{cl:'#FFCB4D',pose:'sit'})+kid(474,268,72,'lamb',{cl:'#B8A4F4',pose:'sit'})+kid(560,268,68,'chick',{cl:'#FF8A80',pose:'sit',arms:'wave'})+kid(742,268,72,'piglet',{cl:'#8ED2C8',pose:'sit'})+kid(170,268,70,'mouse',{cl:'#7EC6F0',pose:'sit'})})};
D.metro41gate={t:'in',light:[.2,.08,'tl'],v:{s:1.14,g:1.3,b:1.22},ex:()=>({
 B:'',G:tiles(248,{p:.26,a:.34,w:70,seed:43,line:'#C0C2D4',la:.5,cols:['#D8CCFA','#BFE6FA','#FFE0C0','#C8ECD8']}),
 E:garl(196,50,288,50,8,'star',RB,20)+garl(466,50,640,50,10,['star','leaf'],['#FFB36A','#FFD95A','#FF8A8A','#7EC6F0'],22)+pst(340,130,46,'train','#7EC6F0')+pst(452,128,54,'leaf','#FFB36A')+pst(530,128,54,'pal','#FF9AB8')+clock(604,126,18,'#4FC4AE')+pst(668,126,40,'tooth','#8ED27A')+plantB(672,262,.9,'#B8A4F4')+plantB(222,262,.7,'#7EC6F0'),
 K:kid(330,282,78,'bear',{pose:'hold',item:HO.book(),cl:'#8ED2C8',adult:1})+kid(300,288,56,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(470,300,60,'bunny',{pose:'hold',item:HO.bag('#8ED2F4'),cl:'#FF9AB8',happy:1})+kid(712,304,82,'cat',{pose:'hold',item:HO.map(),cl:'#B8A4F4',adult:1})+kid(748,310,58,'mouse',{cl:'#FF8A80',happy:1})+lib('c32luggage',640,304,1.1)})};
D.metro41map={t:'in',light:[.5,.06,'tl'],v:{s:1.14,g:1.3,b:1.22},ex:()=>({
 B:dots(0,284,'dot',['#FFD8A8','#BFE6FA','#FFC8D8','#C8ECC0'],{a:.55,sx:50,sy:36}),
 G:tiles(320,{p:.3,a:.34,w:80,seed:44,line:'#C0C2D4',la:.5,cols:['#D8CCFA','#BFE6FA','#FFE0C0','#C8ECD8']}),
 E:garl(40,6,320,6,12,'pin',RB,24)+garl(320,6,600,6,12,'pin',RB,24)+garl(600,6,820,6,12,'pin',RB,24)+pst(694,176,50,'bike','#FFB36A')+pst(752,176,42,'heart','#B8A4F4')+clock(690,42,17,'#FF9AB8')+pend(628,40,'#4FC4AE',.8),
 K:kid(352,356,66,'cat',{cl:'#FFCB4D',pose:'back'})+kid(476,354,84,'bear',{cl:'#7EC6F0',adult:1,pose:'wave'})+kid(604,356,62,'chick',{cl:'#FF8A80',pose:'back'})+kid(716,360,62,'bunny',{pose:'hold',item:HO.ticket('#FF9AB8'),cl:'#8ED2C8',happy:1})+kid(36,362,64,'piglet',{pose:'hold',item:HO.cam(),cl:'#B8A4F4'})})};
D.home41={t:'in',light:[.18,.25,'tl'],v:{s:1.12,g:1.3,b:1.2},tex:'wood',win:[.06,.29,.1,.48],ex:()=>({
 B:dots(0,256,'heart',['#FFC8A8','#FFD8B8','#F8C8C8'],{a:.75,sx:54,sy:38,r:2.8}),
 G:'',R:[[{b:[160,330,640,376]},'after',rug(400,352,170,25,'rain')]],
 E:garl(264,12,520,12,14,'leaf',['#FF9A4A','#FFCB4D','#E87A5A','#8ED27A','#FFB36A'],20)+garl(520,12,810,12,14,'leaf',['#FF9A4A','#FFCB4D','#E87A5A','#8ED27A','#FFB36A'],20)+pend(456,34,'#FF9A8A',1)+clock(588,88,17,'#8ED27A')+shelf(680,138,110,['books','plant','trophy','globe'],'#D8985A')+shelf(330,172,74,['bookl','cup','duck'],'#D8985A')+plantB(500,300,.92,'#7EC6F0')+plantB(772,306,1.05,'#FFB36A')+lib('c32piggy',590,344,.9)+lib('c32toys',690,350,1.1)+lib('c32cushion',400,360,1.1),
 F:drape('#FFC2A0','#F2986A','#FFF0C0',.1,.7).slice(0,0)})};
/* ===== 第 42 章 圖書館 ===== */
const LBW=['#FFB36A','#7EC6F0','#FF9AB8','#8ED27A','#B8A4F4'];
D.library42desk={t:'in',light:[.5,.1,'tl'],v:{s:1.1,g:1.25,b:1.2},pack:1,tex:'wood',ex:()=>({
 R:[[{b:[84,231,396,300]},'before',kid(214,252,90,'cat',{pose:'hold',item:HO.bag('#B8E4FF'),cl:'#8ED2C8',adult:1,happy:1})]],
 E:garl(190,10,400,10,12,'book',LBW,24)+garl(400,10,610,10,12,'book',LBW,24)+garl(-20,10,190,10,12,'book',LBW,24)+garl(610,10,820,10,12,'book',LBW,24)+pend(338,52,'#FFB36A',1.05)+pend(478,52,'#8ED2C8',1.05)+pend(104,52,'#FF9AB8',1.05)+pend(690,52,'#FFB36A',1.05)+pst(450,204,42,'book','#FF9AB8')+pst(576,204,42,'rain','#7EC6F0')+pst(626,204,38,'star','#FFCB4D')+plantB(428,286,.86,'#7EC6F0')+plantB(660,290,.8,'#FFB36A'),
 K:kid(474,318,60,'bunny',{cl:'#FF9AB8',pose:'hold',item:R(-8,-6,16,12,'#7EC6F0',2)+R(-6.4,-4.6,12.8,9.2,'#EAF6FF',1)})+kid(576,340,62,'puppy',{cl:'#FFCB4D',pose:'hold',item:R(-8,-6,16,12,'#FF8A8A',2)+P(starD(0,0,4),'#FFE08A')})+kid(632,342,60,'mouse',{pose:'hold',item:HO.book('#FFB36A'),cl:'#8ED27A',happy:1})+kid(50,330,64,'lamb',{pose:'hold',item:HO.book(),cl:'#B8A4F4'})})};
D.library42kids={t:'in',light:[.12,.12,'tl'],v:{s:1.12,g:1.28,b:1.2},tex:'wood',ex:()=>({
 B:dots(0,228,'star',['#FFE08A','#FFC8D8','#BFE6FA','#C8E8A8'],{a:.8,sx:56,sy:38,r:2.8}),
 G:'',R:[[{b:[198,306,538,366]},'after',rug(368,336,206,39,'rain')]],
 E:mob([[232,34,'cloud','#FFFFFF',1.2],[300,20,'star','#FFD95A'],[366,34,'heart','#FF9AB8'],[440,20,'cloud','#FFFFFF',1.2],[508,34,'star','#7EC6F0'],[574,20,'heart','#FFB36A'],[650,32,'cloud','#FFFFFF',1.2],[724,20,'star','#B8A4F4'],[40,26,'star','#FF9AB8']])+pst(560,206,38,'fish','#7EC6F0')+pst(620,206,38,'flo','#FF9AB8')+shelf(710,232,90,['blk','globe','bookl'],'#E0A870')+plantB(766,290,1,'#FF9AB8')+lib('c32toys',610,346,1.2)+lib('c32books',250,300,1.2),
 K:kid(352,318,58,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1})+kid(478,316,58,'bear',{cl:'#7EC6F0',pose:'sit',look:-.8})+kid(588,322,60,'chick',{cl:'#8ED27A',pose:'sit',arms:'clap',look:-.8})+kid(182,330,82,'lamb',{pose:'hold',item:HO.note('#FFE08A'),cl:'#B8A4F4',adult:1,look:.8})+kid(132,350,56,'mouse',{cl:'#FFCB4D',pose:'sit',look:.6})})};
D.library42aisle={t:'in',light:[.5,.08,'tl'],v:{s:1.08,g:1.2,b:1.18},pack:1,tex:'wood',ex:()=>({
 G:rug(400,360,250,26,'star','#FFB8A0'),
 E:garl(150,4,400,4,12,'star',LBW,24)+garl(400,4,650,4,12,'star',LBW,24)+garl(-60,4,150,4,12,'star',LBW,24)+garl(650,4,860,4,12,'star',LBW,24)+pend(272,46,'#FF9AB8',1.1)+pend(440,46,'#FFB36A',1.1)+pend(608,46,'#8ED2C8',1.1)+pend(104,46,'#FFB36A',1.1)+lib('c32cart',606,350,1.4)+plantB(560,322,.9,'#7EC6F0')+plantB(752,330,1,'#FF9AB8'),
 K:kid(352,334,66,'bear',{cl:'#FFCB4D',pose:'hold',item:R(-8,-6,16,12,'#8ED27A',2)+R(-6.4,-4.6,12.8,9.2,'#F2FBE8',1)})+kid(474,338,60,'piglet',{cl:'#7EC6F0',pose:'back'})+kid(684,346,62,'cat',{pose:'hold',item:HO.book('#FFB36A'),cl:'#8ED2C8',happy:1})+kid(60,350,64,'bunny',{cl:'#FF9AB8',pose:'sit'})})};
D.library42out={t:'out',light:[.92,.12,'tr'],v:{s:1.12,g:1.25,b:1.22},pack:1,tex:'grass',ex:()=>({
 S:ridge(272,60,42,'#B4CCE8',{soft:1,a:.7})+cloud(640,64,.9)+cloud(200,34,.7),
 R:[[{b:[64,56,560,296]},'before',birds(690,40,1.1)+hotair(640,150,.8,'#FF9A8A','#FFE08A')]],
 G:grass(302,398,70,421,{fl:.2,no:[[190,430,290,400]]}),
 E:garl(66,66,312,66,10,'mark',RB,20)+garl(312,66,558,66,10,'mark',RB,20)+bed(140,300,.95,96)+bed(484,300,.95,96)+pst(230,214,34,'book','#7EC6F0')+pst(398,214,34,'star','#FF9AB8')+lampP(432,306,.95,'#8A7AB8',{f:1})+lib('c32bench',640,322,1.1)+tuft(560,372,1.4)+tuft(120,366,1.4),
 K:kid(352,330,64,'bunny',{cl:'#FF9AB8',pose:'hold',item:R(-8,-6,16,12,'#7EC6F0',2)+R(-6.4,-4.6,12.8,9.2,'#EAF6FF',1)})+kid(474,336,86,'bear',{cl:'#8ED2C8',adult:1,pose:'wave'})+kid(516,344,60,'cat',{pose:'hold',item:HO.book('#8ED27A'),cl:'#FFCB4D',happy:1})+kid(94,342,62,'chick',{cl:'#B8A4F4',pose:'wave'}),
 F:bushF(30,404,1)+bushF(768,404,1.1)+leafy(['#F0903A','#FFAE5A','#8ED27A'])})};
/* ===== 第 43 章 診所 ===== */
const CLT={p:.5,a:.5,w:70,base:'#EEF0FA',cols:['#FFD8DE','#D4EEFA','#FFF0C0','#D8F2DC','#E4DAFA'],line:'#FFFFFF',la:.9};
D.clinic43doc={t:'in',light:[.78,.24,'tr'],v:{s:1.18,g:1.3,b:1.22},win:[.7,.86,.12,.37],ex:()=>({
 B:dots(26,218,'plus',['#FFB8C8','#A8D8F8','#FFE08A','#B8E8C0'],{a:.7,sx:52,sy:36,r:3}),G:tiles(280,Object.assign({seed:431},CLT)),
 E:mob([[214,44,'cloud','#FFFFFF',1.2],[270,28,'heart','#FF9AB8'],[402,40,'star','#FFD95A'],[462,28,'cloud','#FFFFFF',1.2],[524,42,'heart','#7EC6F0'],[40,34,'star','#B8A4F4'],[740,36,'heart','#FF9AB8']])+pst(222,116,44,'apple','#8ED27A')+pst(452,110,46,'heart','#FFB36A')+shelf(222,186,86,['jar','duck','blk'],'#8ED2C8')+shelf(496,188,80,['plant','box','cup'],'#8ED2C8')+rug(640,340,76,17,'rain')+lib('c32toys',668,342,1.05)+plantB(566,298,.95,'#FF9AB8')+plantB(766,300,1,'#7EC6F0'),
 K:kid(204,276,62,'bunny',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(352,306,58,'puppy',{pose:'hold',item:HO.book('#FFB36A'),cl:'#FF8A80',look:.6})+kid(478,314,86,'lamb',{cl:'#7EC6F0',adult:1,pants:'#FFFFFF',pose:'wave'})+kid(612,344,58,'chick',{cl:'#8ED27A',pose:'sit',arms:'clap'})+kid(40,320,66,'cat',{pose:'hold',item:HO.clip(),cl:'#B8A4F4'}),
 F:drape('#8ED8C8','#54B8A4','#FFE08A',.13,.66)})};
D.clinic43dent={t:'in',light:[.2,.24,'tl'],v:{s:1.18,g:1.3,b:1.22},win:[.06,.22,.12,.39],ex:()=>({
 B:dots(26,218,'drop',['#A8DCF8','#FFC8D8','#B8E8D8','#FFE8A8'],{a:.75,sx:52,sy:36,r:3}),G:tiles(280,Object.assign({seed:432},CLT)),
 E:mob([[300,36,'star','#FFD95A'],[448,28,'cloud','#FFFFFF',1.2],[512,44,'drop','#7EC6F0',1.1],[572,28,'cloud','#FFFFFF',1.2],[636,42,'star','#FF9AB8'],[704,28,'drop','#8ED2C8',1.1],[770,40,'cloud','#FFFFFF',1.2]])+pst(470,104,48,'tooth','#4FC4AE')+shelf(580,120,110,['cup','duck','trophy','jar'],'#8ED2C8')+pst(552,186,36,'apple','#8ED27A')+clock(622,186,16,'#FF9AB8')+plantB(520,298,.92,'#FFB36A')+rug(620,344,86,17,'star','#BFE6FA')+'',
 K:kid(474,312,86,'mouse',{cl:'#8ED2C8',adult:1,pants:'#FFFFFF',pose:'wave'})+kid(352,322,58,'puppy',{cl:'#FFCB4D',happy:1})+kid(610,346,60,'bunny',{cl:'#FF9AB8',happy:1})+kid(664,350,84,'bear',{cl:'#7EC6F0',adult:1})+kid(56,330,62,'piglet',{cl:'#B8A4F4'}),
 F:drape('#8CCDF4','#4E9ED0','#FFFFFF',.11,.66).slice(0)})};
D.clinic43med={t:'in',light:[.6,.1,'tr'],v:{s:1.18,g:1.3,b:1.22},ex:()=>({
 B:dots(26,218,'plus',['#B8E8C0','#FFC8D8','#A8D8F8','#FFE8A8'],{a:.75,sx:52,sy:36,r:3}),G:tiles(280,Object.assign({seed:433},CLT)),
 R:[[{b:[40,200,504,214]},'before',kid(300,228,98,'puppy',{pose:'hold',item:HO.book('#FFB36A'),cl:'#FFFFFF',adult:1,happy:1})+kid(388,230,94,'cat',{pose:'hold',item:HO.clip(),cl:'#8ED2C8',adult:1})]],
 E:mob([[540,30,'heart','#FF9AB8'],[700,30,'heart','#FFB36A'],[760,46,'star','#7EC6F0']])+garl(50,46,274,46,8,['heart','star'],RB,24)+garl(274,46,498,46,8,['heart','star'],RB,24)+clock(712,102,18,'#4FC4AE')+pst(552,176,42,'cup','#FFB36A')+pst(616,176,42,'heart','#FF9AB8')+shelf(704,182,86,['jar','plant','box'],'#8ED2C8')+plantB(520,300,.85,'#7EC6F0')+plantB(690,304,1,'#FF9AB8')+lib('c32water',752,304,1.3),
 K:kid(566,322,60,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(474,318,84,'bear',{pose:'hold',item:HO.note('#B8E4FF'),cl:'#7EC6F0',adult:1})+kid(352,320,58,'chick',{cl:'#FF8A80',pose:'wave'})+kid(60,334,64,'cat',{cl:'#B8A4F4',happy:1}),
 F:drape('#A8DC9A','#6CB86A','#FFFFFF',.1,.6)})};
D.clinic43out={t:'out',light:[.1,.1,'tl'],v:{s:1.14,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(282,70,43,'#B8CCEC',{soft:1,a:.75})+cloud(110,60,.85)+cloud(560,96,.7),
 R:[[{b:[96,72,544,288]},'before',birds(64,40,1)+hotair(690,120,.85,'#8ED2C8','#FFE8A8')]],
 G:tiles(311,{p:.55,a:.55,w:78,seed:434,base:'#E6E0EE',cols:['#FFD8C8','#D4E8FA','#FFF0C8','#D8F0DC','#E4DAFA'],line:'#FFFFFF',la:.8}),
 E:garl(100,92,292,92,9,'heart',['#FF9AB8','#FFB36A','#7EC6F0','#8ED27A'],22)+garl(348,92,540,92,9,'heart',['#FF9AB8','#FFB36A','#7EC6F0','#8ED27A'],22)+bed(190,304,1,110)+bed(462,304,1,110)+pst(190,228,40,'heart','#FF9AB8')+pst(450,228,40,'tooth','#7EC6F0')+lampP(566,316,1.05,'#5AA89A')+lib('c32bench',640,330,1.15)+lib('planter',64,326,1.2),
 K:kid(352,330,64,'bunny',{pose:'hold',item:HO.bag('#8ED2C8'),cl:'#FF9AB8',happy:1})+ball(474,304,.8)+kid(474,336,62,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(516,342,86,'bear',{pose:'hold',item:HO.starb(),cl:'#8ED2C8',adult:1})+kid(700,344,62,'mouse',{pose:'hold',item:HO.book('#FFB36A'),cl:'#B8A4F4'})+kid(120,344,64,'cat',{cl:'#7EC6F0',pose:'wave'}),
 F:bushF(28,404,1)+bushF(772,404,1.1)+leafy(['#F0903A','#FFAE5A','#8ED27A'])})};
/* ===== 第 44 章 動物園 ===== */
const AUT=['#F0903A','#FFAE5A','#8ED27A'],STN={p:.5,a:.5,w:78,cols:['#FFDCC0','#F8E8B8','#E4ECD0','#F4D8D0','#E8E0F0'],line:'#FFFFFF',la:.7};
const SIGNB=(x,y,k,art,fc)=>at(x,y,k,SH(16)+R(-12,-30,3.4,30,'#A8744A',1)+R(8.6,-30,3.4,30,'#A8744A',1))+pst(x,y-40*k,52*k,art,fc,0,{pin:0});
const SCULP=[k=>C(0,-9,9,'#FF8A8A')+R(-8,-32,16,16,'#7EC6F0',2)+P('M-10 -32L0 -52L10 -32Z','#FFD95A')+C(0,-57,5,'#8ED27A')+HI(-3,-12,2,2,.6),k=>L('M-14 0Q-16 -34 0 -38Q16 -34 14 0','#B8A4F4',7)+C(0,-16,8,'#FFB36A')+C(-14,-30,4,'#FF9AB8')+HI(-2,-19,2,2,.6)];
D.zoo44gate={t:'out',light:[.1,.1,'tl'],v:{s:1.12,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(236,60,44,'#B4CCE8',{soft:1,a:.75})+city(232,44,441,'#B4C2E2',{a:.55})+cloud(40,50,.7),
 gy:264,G:tiles(264,Object.assign({seed:441},STN)),
 E:garl(206,116,466,116,15,'paw',['#FF9A6A','#FFCB4D','#7EC6F0','#FF9AB8','#8ED27A'],26,1.1)+hotair(560,96,.8,'#FF8A8A','#FFE08A')+birds(556,24,1)+bed(186,280,.9,64)+bed(488,280,.9,64)+garl(26,206,134,206,6,'leaf',RB,18,.8)+SIGNB(560,300,.95,'leaf','#FFB36A')+lib('c32icecart',664,320,1.5)+lib('planter',604,312,1.1),
 K:kid(352,318,64,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})+ball(480,290,.8)+kid(474,320,62,'puppy',{cl:'#7EC6F0',pose:'wave'})+kid(516,326,86,'bear',{pose:'hold',item:HO.map(),cl:'#8ED27A',adult:1})+kid(706,336,60,'chick',{pose:'hold',item:HO.bino(),cl:'#FF8A80',happy:1})+kid(150,322,84,'cat',{pose:'hold',item:HO.icec(),cl:'#B8A4F4',adult:1})+kid(112,326,58,'mouse',{cl:'#FFCB4D'})+kid(748,340,84,'lamb',{pose:'hold',item:HO.sketch(),cl:'#8ED2C8',adult:1}),
 F:bushF(24,404,1)+bushF(776,404,1.05)+leafy(AUT)})};
D.zoo44ele={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(214,64,45,'#B4CCE8',{soft:1,a:.75})+cloud(640,70,.8),
 E:birds(330,60,1.1)+birds(560,110,.9)+lib('haystack',620,284,1.3)+at(566,304,.9,SH(17)+C(0,-16,16,'#FF8A8A')+P('M0 -32A16 16 0 0 1 16 -16H0Z','#FFD95A')+P('M0 0A16 16 0 0 1 -16 -16H0Z','#7EC6F0')+HI(-5,-24,4,2.4,.6))+lib('cairn',700,280,1.4)+grass(262,306,24,443,{no:[[110,650,230,312]]})+grass(338,398,60,444,{fl:.3})+bed(300,344,.8,90)+bed(470,344,.8,90)+SIGNB(690,372,1.15,'heart','#8ED27A'),
 K:kid(600,376,66,'bunny',{cl:'#FF9AB8',pose:'wave',look:-.8})+kid(352,372,58,'puppy',{cl:'#FFCB4D',pose:'back'})+kid(480,374,58,'chick',{cl:'#7EC6F0',pose:'back'})+kid(644,380,88,'bear',{pose:'hold',item:HO.bino(),cl:'#8ED2C8',adult:1,look:-.7})+kid(140,378,64,'cat',{pose:'hold',item:HO.icec(),cl:'#B8A4F4',look:.8,happy:1}),
 F:bushF(22,406,.95)+bushF(778,406,1.05)+leafy(AUT)})};
D.zoo44gir={t:'out',light:[.1,.1,'tl'],v:{s:1.12,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(214,64,46,'#B4CCE8',{soft:1,a:.75})+cloud(480,66,.75),
 E:birds(330,46,1.1)+birds(120,100,.9)+lib('haystack',590,300,1.1)+lib('cairn',60,290,1.4)+lib('mound',700,300,1.1)+grass(262,306,26,445,{no:[[130,590,230,312]]})+grass(338,398,60,446,{fl:.3})+bed(300,344,.8,90)+bed(470,344,.8,90)+SIGNB(690,372,1.15,'tree','#FFB36A'),
 K:kid(352,372,58,'mouse',{cl:'#FF9AB8',pose:'back'})+kid(478,374,60,'bunny',{cl:'#7EC6F0',pose:'wave'})+kid(604,376,64,'piglet',{pose:'hold',item:HO.bino(),cl:'#8ED27A',happy:1,look:-.8})+kid(648,380,88,'cat',{pose:'hold',item:HO.icec(),cl:'#B8A4F4',adult:1,look:-.6})+kid(130,378,64,'puppy',{pose:'hold',item:HO.sketch(),cl:'#FFCB4D',look:.8}),
 F:bushF(22,406,.95)+bushF(778,406,1.05)+leafy(AUT)})};
D.zoo44info={t:'out',light:[.9,.1,'tr'],v:{s:1.12,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(236,60,47,'#B4CCE8',{soft:1,a:.75})+city(232,44,447,'#B4C2E2',{a:.55})+cloud(60,40,.7),
 gy:248,G:tiles(248,Object.assign({seed:447},STN)),
 E:garl(118,152,366,152,6,'paw',['#FF9A6A','#FFCB4D','#7EC6F0','#FF9AB8'],24,.9)+hotair(480,70,.75,'#8ED2C8','#FFE8A8')+birds(530,40,1)+pst(160,250,30,'star','#FFCB4D',0,{pin:0})+pst(240,250,30,'heart','#FF9AB8',0,{pin:0})+pst(320,250,30,'leaf','#8ED27A',0,{pin:0})+bed(640,266,1,130)+lib('c32bench',500,300,1.2)+lib('planter',428,296,1.1)+lampP(770,300,1.1,'#7A8AB8',{f:1}),
 K:kid(352,320,62,'chick',{cl:'#FF8A80',pose:'wave'})+kid(474,326,64,'bunny',{pose:'hold',item:HO.cam(),cl:'#7EC6F0',happy:1})+kid(610,320,62,'puppy',{cl:'#FFCB4D',pose:'back'})+kid(654,324,86,'bear',{cl:'#8ED2C8',adult:1,pose:'wave'})+kid(64,330,84,'lamb',{pose:'hold',item:HO.map(),cl:'#B8A4F4',adult:1})+kid(104,334,58,'mouse',{pose:'hold',item:HO.bino(),cl:'#FF9AB8',happy:1}),
 F:bushF(24,404,1)+bushF(776,404,1.05)+leafy(AUT)})};
/* ===== 第 45 章 美術館 ===== */
const MUR=(L0)=>L0.map(([x,y,r,c,k])=>k==='arc'?`<path d="M${n(X(x)-r*U)} ${n(Y(y))}A${n(r*U)} ${n(r*U)} 0 0 1 ${n(X(x)+r*U)} ${n(Y(y))}" stroke="${c}" stroke-width="${n(r*.34*U)}" fill="none" opacity=".5"/>`:k==='half'?P(`M${n(X(x)-r*U)} ${n(Y(y))}A${n(r*U)} ${n(r*U)} 0 0 1 ${n(X(x)+r*U)} ${n(Y(y))}Z`,c,OP(.5)):C(X(x),Y(y),r*U,c,OP(.45))).join('');
const BLOCK=(x,y,k,j)=>at(x,y,k,SH(18)+R(-15,-16,30,16,'#F4F0FA',2)+R(-15,-16,30,4,WH,1.4)+T(0,-16,.8,SCULP[j%2]()));
D.museum45lobby={t:'in',light:[.16,.24,'tl'],v:{s:1.14,g:1.28,b:1.2},tex:'wood',win:[.04,.26,.1,.62],ex:()=>({
 B:MUR([[300,250,70,'#FFD8C0','half'],[600,120,56,'#D8CCFA'],[700,250,80,'#BFE6FA','arc'],[430,60,34,'#FFE9A8'],[520,256,60,'#C8ECC8','half'],[760,70,40,'#FFC8DC']]),
 R:[[{b:[250,228,392,276]},'before',kid(330,268,86,'lamb',{pose:'hold',item:HO.mag(),cl:'#B8A4F4',adult:1,happy:1})]],
 E:garl(284,6,456,6,9,'frame',RB,22)+garl(506,6,800,6,12,'frame',RB,24)+pst(420,190,46,'pal','#FF9AB8')+pst(738,170,46,'flo','#7EC6F0')+BLOCK(462,302,1.15,0)+plantB(520,298,.95,'#FFB36A')+BLOCK(744,310,1.2,1),
 K:kid(352,328,60,'chick',{pose:'hold',item:HO.map(),cl:'#FF8A80',happy:1})+kid(500,332,62,'bunny',{cl:'#8ED27A',pose:'hold',item:R(-9,-7,18,14,'#FFD95A',1.6)+R(-7,-5,14,10,WH,1)+P(heartD(0,0,3),'#FF8AA0')})+kid(590,334,84,'bear',{pose:'hold',item:HO.cam(),cl:'#7EC6F0',adult:1})+kid(632,340,60,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(110,344,64,'cat',{cl:'#8ED2C8'})})};
D.museum45kids={t:'in',light:[.5,.06,'tl'],v:{s:1.14,g:1.28,b:1.2},tex:'wood',ex:()=>({
 B:MUR([[66,206,64,'#FFD8DC','half'],[178,60,40,'#D8F0E0'],[600,60,40,'#D4EAFA'],[716,206,64,'#E4DAFA','half'],[290,60,24,'#FFE9A8'],[520,60,24,'#FFE0C8']])+wains(212,256,'#F6D8E4',{dots:['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4']}),
 E:garl(170,38,330,38,9,'star',RB,22)+garl(476,38,640,38,9,'star',RB,22)+lib('c32bench',612,326,1.15)+at(716,330,1.25,SH(16)+L('M-10 0L-2 -46M10 0L2 -46M6 -14L9 0','#B8864A',2.4))+pst(716,284,50,'house','#FFD27A',0,{pin:0})+plantB(262,282,.75,'#7EC6F0')+plantB(538,282,.75,'#FFB36A'),
 K:kid(352,330,62,'bunny',{cl:'#FF9AB8',pose:'back'})+kid(474,332,62,'puppy',{pose:'hold',item:HO.sketch(),cl:'#8ED27A',happy:1,look:-.6})+kid(566,336,86,'bear',{pose:'hold',item:HO.mag(),cl:'#7EC6F0',adult:1,look:-.7})+kid(680,342,64,'cat',{cl:'#FFCB4D',pose:'paint',prop:'brush',look:.6})+kid(110,338,64,'mouse',{cl:'#B8A4F4',pose:'clap'})+kid(156,342,84,'lamb',{pose:'hold',item:HO.map(),cl:'#8ED2C8',adult:1}),
 F:drape('#F2A0B8','#D8708E','#FFE08A',.1,.62)})};
D.museum45sculpt={t:'in',light:[.5,.06,'tl'],v:{s:1.14,g:1.28,b:1.2},tex:'wood',ex:()=>({
 B:MUR([[128,206,74,'#BFE6FA','half'],[400,206,86,'#FFD8C0','half'],[672,206,74,'#D8CCFA','half'],[264,96,30,'#FFE9A8'],[540,96,30,'#C8ECC8'],[40,70,34,'#FFC8DC'],[764,80,36,'#FFE0C0']])+wains(212,256,'#D8E4FA',{dots:['#7EC6F0','#FFCB4D','#FF9AB8','#8ED27A','#B8A4F4']}),
 E:garl(176,38,346,38,9,'gem',RB,22)+garl(456,38,626,38,9,'gem',RB,22)+pst(262,174,46,'pal','#FF9AB8')+pst(536,174,46,'rain','#7EC6F0')+plantB(214,284,.8,'#FFB36A')+plantB(590,284,.8,'#8ED2C8'),
 K:kid(352,342,62,'piglet',{cl:'#8ED27A',pose:'back'})+kid(480,344,62,'chick',{pose:'hold',item:HO.sketch(),cl:'#FF8A80',happy:1})+kid(604,346,86,'cat',{pose:'hold',item:HO.mag(),cl:'#7EC6F0',adult:1})+kid(646,350,60,'bunny',{cl:'#FFCB4D',pose:'clap'})+kid(110,350,64,'bear',{pose:'hold',item:HO.map(),cl:'#B8A4F4',look:.7}),
 F:drape('#9CC8F2','#5E98D8','#FFE08A',.1,.62)})};
D.museum45out={t:'out',light:[.9,.1,'tr'],v:{s:1.14,g:1.28,b:1.22},ex:()=>({
 S:ridge(284,70,48,'#B4CCE8',{soft:1,a:.75})+city(290,120,452,'#B4C2E6',{a:.6})+cloud(30,120,.7),
 G:tiles(288,Object.assign({seed:452},STN)),
 E:birds(560,40,1.1)+hotair(650,120,.75,'#B8A4F4','#FFE08A')+garl(84,112,236,100,8,'frame',RB,22)+garl(504,100,604,116,6,'frame',RB,22)+garl(262,84,478,84,14,'star',['#FFE08A','#FFB8D0','#BFE6FA','#FFFFFF'],24)+bed(160,300,1,110)+bed(556,300,1,96)+lampP(228,314,1.05,'#7A8AB8')+BLOCK(530,336,1.5,0)+lib('c32bench',640,340,1.15),
 K:kid(352,328,62,'bunny',{cl:'#FF9AB8',pose:'hold',item:R(-9,-7,18,14,'#FFD95A',1.6)+R(-7,-5,14,10,WH,1)+C(0,0,3.4,'#FFB84A')})+kid(474,334,62,'mouse',{pose:'hold',item:HO.mag(),cl:'#8ED27A',happy:1})+kid(600,344,86,'bear',{cl:'#7EC6F0',adult:1,pose:'wave'})+kid(120,340,64,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(74,344,84,'lamb',{pose:'hold',item:HO.map(),cl:'#B8A4F4',adult:1}),
 F:bushF(24,404,1)+bushF(776,404,1.05)+leafy(AUT)})};
D.fin45={t:'in',light:[.5,.06,'tl'],v:{s:1.14,g:1.28,b:1.2},tex:'wood',objs:['BG41'],ex:()=>({
 B:MUR([[60,206,60,'#D8F0E0','half'],[740,206,60,'#E4DAFA','half'],[250,206,54,'#FFE0C0','half'],[560,206,54,'#D4EAFA','half']])+wains(214,264,'#F8D4E0',{dots:RB}),
 K:[[60,322,'bunny','#FF9AB8'],[112,330,'puppy','#7EC6F0'],[166,322,'chick','#8ED27A'],[218,332,'mouse','#FFCB4D'],[582,332,'cat','#8ED2C8'],[636,322,'bear','#FFB078'],[690,331,'piglet','#7EC6F0'],[744,322,'lamb','#B8A4F4']].map(([x,y,a,c],i)=>kid(x,y,62,a,{cl:c,pose:i%3===1?'wave':'clap',happy:1})).join(''),
 F:drape('#E8607E','#B83A5C','#FFE08A',.1,.6)})};
/* ===== 第 46 章 消防局 ===== */
D.fire46out={t:'out',light:[.9,.12,'tr'],v:{s:1.14,g:1.3,b:1.22},pack:1,ex:()=>({
 S:ridge(280,70,49,'#B4CCE8',{soft:1,a:.75})+city(290,120,461,'#B4C2E6',{a:.6})+cloud(300,96,.6)+cloud(620,60,.8),
 E:birds(330,40,1.1)+hotair(250,60,.6,'#FFD95A','#FF8A8A')+garl(100,130,366,130,9,'bell',RB,22)+garl(390,130,654,130,9,'bell',RB,22)+pst(289,232,30,'hyd','#FFE08A',0,{pin:0})+pst(462,232,30,'shield','#FFE08A',0,{pin:0})+bed(116,298,.7,34)+bed(640,298,.7,34),
 K:kid(60,298,60,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(710,298,60,'bunny',{cl:'#FF9AB8',pose:'wave'})+kid(746,298,78,'bear',{pose:'hold',item:HO.sketch(),cl:'#8ED2C8',adult:1}),
 F:bushF(24,406,1)+bushF(776,406,1.05)+leafy(['#3E9050','#5FB46A','#FFB84A'])})};
const FTL={p:.34,a:.42,w:74,cols:['#FFD0C4','#CFE6FA','#FFEAB8','#D8E0F8','#D4F0DC'],line:'#FFFFFF',la:.7};
D.fire46truck={t:'in',light:[.16,.24,'tl'],v:{s:1.14,g:1.3,b:1.22},pack:1,win:[.06,.23,.12,.37],ex:()=>({
 B:'',G:tiles(264,Object.assign({seed:462},FTL)),
 R:[[{b:[-400,80,1200,200]},'after',dots(0,198,'star',['#FFC8B0','#FFE0A0','#C8E0F8'],{a:.8,sx:52,sy:36,r:2.8})]],
 E:garl(190,10,400,10,13,'helmet',RB,23)+garl(400,10,610,10,13,'helmet',RB,23)+garl(-10,10,190,10,13,'helmet',RB,23)+garl(610,10,810,10,13,'helmet',RB,23)+pst(330,78,52,'hyd','#FF8A7A')+pst(398,78,52,'shield','#7EC6F0')+clock(456,74,17,'#FFCB4D')+shelf(538,120,96,['hat','hat','hat'],'#E0A870')+pst(538,162,38,'belt','#8ED27A')+lib('c32bucket',640,316,1.1),
 K:kid(530,330,84,'puppy',{cl:'#FFCB4D',adult:1,pants:'#5A6AA0',pose:'wave'})+kid(574,336,60,'bunny',{cl:'#FF9AB8',pose:'clap'})+kid(616,340,60,'chick',{pose:'hold',item:HO.clip(),cl:'#8ED27A',happy:1})+kid(80,356,62,'mouse',{pose:'hold',item:HO.sketch(),cl:'#7EC6F0',happy:1,look:.8})+kid(748,350,64,'cat',{pose:'hold',item:HO.torch(),cl:'#B8A4F4'})})};
D.fire46gear={t:'in',light:[.5,.2,'tl'],v:{s:1.14,g:1.3,b:1.22},pack:1,win:[.38,.62,.15,.46],ex:()=>({
 B:'',G:tiles(264,Object.assign({seed:463},FTL)),
 R:[[{b:[-400,0,1200,264]},'after',dots(0,198,'star',['#FFC8B0','#FFE0A0','#C8E0F8'],{a:.8,sx:52,sy:36,r:2.8})]],
 E:pst(362,228,40,'hyd','#FFE08A')+pst(412,228,40,'heart','#FFFFFF')+pst(462,228,40,'shield','#FFE08A')+lib('c32kit',300,300,1.3)+lib('c32bucket',512,302,1.2),
 K:kid(348,334,58,'chick',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(474,334,60,'bunny',{cl:'#FF9AB8',pose:'sit',arms:'wave'})+kid(568,322,86,'puppy',{pose:'hold',item:HO.clip(),cl:'#FFCB4D',adult:1,pants:'#5A6AA0'})+kid(616,330,60,'mouse',{cl:'#8ED27A',pose:'clap'})+kid(228,326,64,'bear',{pose:'hold',item:HO.sketch(),cl:'#7EC6F0',look:.8,happy:1})})};
D.fire46drill={t:'in',light:[.5,.08,'tl'],v:{s:1.14,g:1.3,b:1.22},ex:()=>({
 B:dots(28,196,'dot',['#FFD8B0','#BFE0F4','#C8E8C8','#F8CCD8'],{a:.65,sx:48,sy:34})+wains(214,280,'#B4E0C8',{dots:['#FFCB4D','#FF9AB8','#7EC6F0','#FFFFFF']}),
 G:tiles(280,Object.assign({seed:464},FTL)),
 E:pst(326,126,52,'hyd','#FF8A7A')+pst(396,126,52,'heart','#FFCB4D')+pst(466,126,52,'shield','#7EC6F0'),
 K:kid(270,312,60,'mouse',{cl:'#FFCB4D',look:.9})+kid(338,312,58,'bunny',{cl:'#FF9AB8',look:.9})+kid(470,312,60,'chick',{cl:'#7EC6F0',look:.9})+kid(526,312,84,'puppy',{cl:'#FF8A6A',adult:1,pants:'#5A6AA0',pose:'wave'})})};
/* ===== 第 47 章 派出所 ===== */
const SUM=['#3E9050','#5FB46A','#FFB84A'];
const BADGE=(x,y,k)=>at(x,y,k,P('M0 -14L12 -10V1Q12 10 0 15Q-12 10 -12 1V-10Z','#5A86D8')+P('M0 -10L8.4 -7V1Q8.4 7 0 11Q-8.4 7 -8.4 1V-7Z','#8EB0EE')+P(starD(0,0,6),'#FFD95A'));
D.police47out={t:'out',light:[.1,.12,'tl'],v:{s:1.14,g:1.3,b:1.2},ex:()=>({
 S:ridge(286,70,50,'#B4CCE8',{soft:1,a:.75})+city(298,120,471,'#B4C2E6',{a:.6})+cloud(420,64,.75)+cloud(700,90,.7),
 E:birds(330,40,1.1)+hotair(706,150,.7,'#FF8A8A','#FFE08A')+garl(168,130,384,130,9,'star',RB,22)+garl(384,130,600,130,9,'star',RB,22)+bed(470,300,.9,90)+bed(560,300,.9,70)+pst(334,250,32,'shield','#7EC6F0',0,{pin:0})+pst(434,250,32,'heart','#FF9AB8',0,{pin:0}),
 K:kid(352,305,60,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})+kid(452,306,82,'puppy',{cl:'#5A86D8',adult:1,pants:'#3E5A9A',pose:'wave'})+kid(496,306,58,'chick',{pose:'hold',item:HO.bag('#FFB36A'),cl:'#FFCB4D',happy:1})+kid(700,304,60,'mouse',{pose:'hold',item:HO.clip(),cl:'#8ED27A'})+kid(740,305,80,'lamb',{pose:'hold',item:HO.book('#7EC6F0'),cl:'#B8A4F4',adult:1})+kid(90,304,60,'cat',{cl:'#FF8A80',pose:'wave'}),
 F:bushF(24,406,1)+bushF(776,406,1.05)+leafy(SUM)})};
D.police47desk={t:'in',light:[.84,.24,'tr'],v:{s:1.14,g:1.3,b:1.2},win:[.74,.93,.12,.39],ex:()=>({
 B:dots(46,196,'star',['#FFE08A','#B8D4FA','#FFC8D8','#C8ECC8'],{a:.75,sx:52,sy:36,r:2.8}),
 G:tiles(264,Object.assign({seed:472},FTL)),
 R:[[{b:[-400,246,1200,344]},'before',kid(396,284,116,'puppy',{pose:'hold',item:HO.clip(),cl:'#5A86D8',adult:1,happy:1})+kid(560,284,112,'bear',{pose:'hold',item:HO.book('#7EC6F0'),cl:'#5A86D8',adult:1})],
  [{b:[-400,246,1200,344]},'after',[30,140,250,360,470,580,690,800].map((x,i)=>at(x,330,1,R(-46,-66,92,58,'#A8BEF0',9,OP(.55))+(i%2?P(starD(0,-37,11),'#FFE08A',OP(.95)):P(heartD(0,-38,8),'#FFC8D8',OP(.95))))).join('')]],
 E:garl(310,48,556,48,12,'badge',RB,22)+pst(344,112,48,'shield','#7EC6F0')+pst(412,112,48,'heart','#FF9AB8')+pst(480,112,48,'house','#FFCB4D')+clock(534,110,17,'#8ED27A')+shelf(440,184,120,['books','trophy','plant','hat'],'#8AA4E0'),
 K:kid(60,386,66,'bunny',{cl:'#FF9AB8',pose:'wave'})+kid(108,390,86,'lamb',{pose:'hold',item:HO.gift(),cl:'#B8A4F4',adult:1})+kid(616,386,64,'chick',{cl:'#FFCB4D',pose:'back'})})};
D.police47road={t:'out',light:[.88,.12,'tr'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({gy:240,
 S:ridge(224,70,51,'#B4CCE8',{soft:1,a:.75})+cloud(330,70,.8)+cloud(620,40,.7),
 G:tiles(240,Object.assign({seed:473},STN,{w:60})),
 E:birds(440,40,1.1)+hotair(330,60,.7,'#B8A4F4','#FFE08A')+garl(0,112,196,112,12,'bulb',RB,22)+garl(196,112,476,112,14,'bulb',RB,22)+garl(476,112,652,112,12,'bulb',RB,22)+garl(652,112,820,112,12,'bulb',RB,22)+lib('planter',210,286,1.15)+lib('planter',470,286,1.15)+lib('cafe',598,300,1.2)+lampP(436,300,1.15,'#7A8AB8')+lampP(180,304,1.1,'#7A8AB8',{f:1})+lib('c32icecart',740,300,1.35),
 K:kid(352,304,60,'bunny',{pose:'hold',item:HO.bag('#FFB36A'),cl:'#FF9AB8',happy:1})+kid(484,306,62,'puppy',{pose:'hold',item:HO.clip(),cl:'#8ED27A'})+kid(524,308,84,'cat',{pose:'hold',item:HO.book('#7EC6F0'),cl:'#7EC6F0',adult:1})+kid(690,314,60,'mouse',{cl:'#FFCB4D',pose:'wave'})+kid(110,314,84,'bear',{cl:'#8ED2C8',adult:1})+kid(74,316,58,'chick',{pose:'hold',item:HO.gift(),cl:'#FF8A80'}),
 F:leafy(SUM)})};
D.police47door={t:'in',light:[.56,.24,'tl'],v:{s:1.14,g:1.28,b:1.2},win:[.5,.67,.16,.41],ex:()=>({
 B:dots(0,220,'heart',['#FFD0B8','#FFE0A8','#C8E4F8','#FFC8D8'],{a:.8,sx:54,sy:38,r:2.8})+wains(224,288,'#FFCFA8',{dots:RB}),
 G:tiles(288,{p:.45,a:.5,w:74,seed:474,cols:['#FFDCC0','#FFEAB8','#DCE8FA','#F8D4DC','#D8F0DC'],line:'#FFFFFF',la:.75}),
 E:pst(326,102,46,'house','#7EC6F0')+pst(600,96,48,'rain','#FF9AB8')+pst(662,96,48,'flo','#8ED27A')+shelf(626,172,120,['globe','books','trophy','cup'],'#D8985A')+clock(332,176,17,'#B8A4F4')+pend(456,36,'#FFB36A',.9)+rug(430,356,120,20,'rain'),
 K:kid(596,348,88,'lamb',{pose:'hold',item:HO.book('#7EC6F0'),cl:'#7EC6F0',adult:1,look:-.8})+kid(642,352,60,'cat',{pose:'hold',item:HO.gift(),cl:'#FFCB4D',look:-.8}),
 F:''})};
/* ===== 第 48 章 游泳池 ===== */
const caus=(y0,y1,seed,m)=>{const r=rng(seed);let d='';for(let i=0;i<(m||40);i++){const x=-60+r()*920,y=y0+(y1-y0)*Math.pow(r(),.8),w=(9+r()*16);d+=`M${n(X(x))} ${n(Y(y))}q${n(w*.25*U)} ${n(-4*U)} ${n(w*.5*U)} 0q${n(w*.25*U)} ${n(4*U)} ${n(w*.5*U)} 0`}return L(d,WH,1.7*U,OP(.6))};
const ringF=(x,y,k,c='#FF8A8A',c2='#FFFFFF')=>at(x,y,k,E(0,2,19,7.4,'#2A6AA0',OP(.16))+`<ellipse cx="0" cy="0" rx="14" ry="5.4" fill="none" stroke="${c}" stroke-width="7"/>`+`<ellipse cx="0" cy="0" rx="14" ry="5.4" fill="none" stroke="${c2}" stroke-width="7" stroke-dasharray="7 8.6"/>`+L('M-14 -4Q-8 -8 0 -8',WH,1.6,OP(.8)));
const duckF=(x,y,k)=>at(x,y,k*1.6,E(0,-.6,9,2.6,WH,OP(.5))+ITEM.duck());
const PT={p:.55,a:.6,w:62,cols:['#FFDCC8','#CDEBFA','#FFF0C0','#D8F2E0'],line:'#FFFFFF',la:.9};
const guard=(x,y,k)=>at(x,y,k,SH(20,3)+L('M-15 0L-10 -52M15 0L10 -52M-13 -18H13M-12 -34H12','#FFFFFF',3.4)+R(-15,-56,30,6,'#FF8A7A',2)+R(-15,-78,4,24,'#FF8A7A',1.6)+R(11,-78,4,24,'#FF8A7A',1.6)+P('M-26 -88Q0 -112 26 -88Z','#FFD95A')+P('M-9 -88Q0 -112 9 -88Z',WH)+L('M0 -88V-56','#E0E6F0',2)+C(0,-22,7,'none',' stroke="#FF8A8A" stroke-width="4"')+C(0,-22,7,'none',' stroke="#FFFFFF" stroke-width="4" stroke-dasharray="5.4 5.6"'));
D.pool48out={t:'out',light:[.1,.12,'tl'],v:{s:1.14,g:1.3,b:1.2},ex:()=>({
 S:ridge(286,70,52,'#B4D4EC',{soft:1,a:.75})+city(292,90,481,'#B4CCE8',{a:.55})+cloud(300,60,.75)+cloud(700,120,.65),
 G:tiles(296,Object.assign({seed:481},PT)),
 E:birds(240,50,1.1)+hotair(650,120,.7,'#FF9AB8','#FFE08A')+garl(136,146,306,146,10,'fish',RB,24)+garl(430,146,600,146,10,'fish',RB,24)+bed(190,304,.95,110)+bed(520,304,.95,80)+lib('surf',632,300,1.2)+plantB(300,312,.85,'#FFB36A')+plantB(436,312,.85,'#FF9AB8')+ringF(700,368,1.4,'#FFCB4D'),
 K:kid(352,330,62,'bunny',{cl:'#7EC6F0',pose:'wave',happy:1})+kid(474,336,62,'chick',{pose:'hold',item:HO.ball(),cl:'#FF8A80',happy:1})+kid(518,340,86,'bear',{pose:'hold',item:HO.bucket('#FFD95A'),cl:'#8ED2C8',adult:1})+kid(120,342,62,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(76,346,84,'cat',{pose:'hold',item:HO.bottle(),cl:'#B8A4F4',adult:1}),
 F:bushF(24,406,1)+bushF(776,406,1.05)+leafy(SUM)})};
D.pool48warm={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.28,b:1.18},pack:1,ex:()=>({
 S:ridge(146,60,53,'#B4D4EC',{soft:1,a:.75})+cloud(560,44,.7),
 R:[[{b:[-400,336,1200,410]},'after',tiles(303,Object.assign({seed:482},PT))],[{b:[-400,253,1200,303]},'after',caus(258,300,482,40)],[{b:[-400,200,1200,336]},'after',dots(170,250,'dot',['#FFE0C0','#CDEBFA','#D8F2E0'],{a:.8,sx:46,sy:26,r:4})]],
 E:birds(330,30,1)+garl(-10,58,130,58,12,'ring',RB,22)+garl(204,58,470,58,16,'ring',RB,22)+garl(470,58,810,58,16,'ring',RB,22)+guard(330,250,.95)+ringF(560,280,1.1,'#FF8A8A')+duckF(250,284,1)+plantB(600,246,.75,'#FFB36A')+plantB(420,246,.75,'#7EC6F0')+lib('c32bucket',632,346,1.1),
 K:kid(352,352,64,'bunny',{cl:'#FF9AB8',pose:'stretch',happy:1})+kid(478,354,64,'puppy',{cl:'#FFCB4D',pose:'stretch',happy:1})+kid(546,356,88,'bear',{cl:'#FF8A6A',adult:1,pants:'#5A86C8',pose:'stretch'})+kid(650,362,62,'chick',{cl:'#7EC6F0',pose:'stretch'})+kid(230,358,62,'mouse',{cl:'#8ED27A',pose:'stretch'})+kid(480,238,54,'cat',{pose:'hold',item:HO.bucket('#FF9AB8'),cl:'#B8A4F4',happy:1}),
 F:leafy(SUM)})};
D.pool48shallow={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.28,b:1.18},pack:1,ex:()=>({
 S:ridge(146,60,54,'#B4D4EC',{soft:1,a:.75})+cloud(330,56,.7),
 R:[[{b:[-400,209,1200,410]},'after',caus(216,398,483,70)],[{b:[-400,167,1200,200]},'after',dots(170,200,'dot',['#FFD0B0','#CDEBFA','#D8F2E0'],{a:.8,sx:40,sy:18,r:3.4})]],
 E:birds(500,30,1)+garl(-10,54,210,54,14,['drop','fish'],RB,22)+garl(210,54,470,54,16,['drop','fish'],RB,22)+garl(470,54,810,54,16,['drop','fish'],RB,22)+guard(660,204,.92)+ringF(452,262,1.25,'#FFCB4D')+ringF(214,250,1.1,'#7EC6F0','#FFFFFF')+duckF(384,292,1.15)+duckF(620,336,1.3)+at(496,370,1.1,E(0,3,18,5,'#2A6AA0',OP(.14))+C(0,-10,14,WH)+P('M0 -24A14 14 0 0 1 12 -17L0 -10Z','#FF8A8A')+P('M14 -10A14 14 0 0 1 8 1L0 -10Z','#FFD95A')+P('M-14 -10A14 14 0 0 1 -9 -20.6L0 -10Z','#7EC6F0')+P('M-8 1A14 14 0 0 1 -14 -9L0 -10Z','#8ED27A')+HI(-4,-18,3,1.6,.7))+plantB(330,196,.62,'#FFB36A')+plantB(590,196,.62,'#7EC6F0')+tiles(352,Object.assign({seed:485},PT,{base:'#F8EAD8',w:84}))+R(-W,Y(346),W*3,8*U,WH)+R(-W,Y(346)+8*U,W*3,2*U,'#C8D8E8',0,OP(.7)),
 K:kid(400,195,50,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1})+kid(446,195,50,'puppy',{cl:'#FFCB4D',pose:'sit',arms:'wave'})+kid(494,194,68,'bear',{pose:'hold',item:HO.icec(),cl:'#FF8A6A',adult:1,pants:'#5A86C8'})+kid(206,194,52,'chick',{pose:'hold',item:HO.bucket('#FF9AB8'),cl:'#8ED27A'})+kid(236,194,68,'cat',{pose:'hold',item:HO.ball(),cl:'#B8A4F4',adult:1}),
 F:leafy(SUM)})};
D.pool48rest={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.28,b:1.18},pack:1,ex:()=>({
 S:ridge(146,60,55,'#B4D4EC',{soft:1,a:.75})+cloud(420,48,.7),
 R:[[{b:[-400,200,1200,336]},'after',caus(206,250,484,36)],[{b:[-400,254,1200,260]},'before',tiles(258,Object.assign({seed:484},PT))]],
 E:ringF(300,226,1,'#FF8A8A')+ringF(660,232,1,'#FFCB4D')+duckF(540,240,.9)+lib('melon',300,300,1.3)+lib('c32icecart',620,330,1.6)+plantB(246,290,.95,'#FF9AB8')+plantB(546,300,.9,'#FFB36A')+lib('c32basket',500,384,1.2),
 K:kid(352,346,62,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(486,346,62,'bunny',{cl:'#FF9AB8',pose:'hold',item:R(-5,-9,10,13,'#FFB36A',2)+L('M1 -9L4 -15','#FF8A8A',1.8)})+kid(582,350,88,'bear',{pose:'hold',item:HO.ball(),cl:'#8ED2C8',adult:1})+kid(664,350,62,'mouse',{cl:'#8ED27A',pose:'wave'})+kid(740,350,64,'cat',{pose:'hold',item:HO.bucket('#FFD95A'),cl:'#B8A4F4',happy:1}),
 F:bushF(776,406,1)+leafy(SUM)})};
/* ===== 第 49 章 公園 ===== */
const HEL=(c='#FF8A8A')=>P('M34.6 31Q33 14 50 14Q67 14 65.4 31Q50 25 34.6 31Z',c)+L('M43 26Q42 19 44 16M50 25V15M57 26Q58 19 56 16',WH,1.6,OP(.7))+L('M36 31Q37 46 48 51M64 31Q63 46 52 51','#5A6A8A',1.1,OP(.7));   // 安全帽（戴在頭上）
D.park49out={t:'out',light:[.1,.12,'tl'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({gy:264,
 S:ridge(252,70,56,'#B4D0E8',{soft:1,a:.75})+city(262,80,491,'#B4C6E6',{a:.5})+cloud(60,130,.6)+cloud(330,60,.7),
 G:tiles(264,Object.assign({seed:491},STN)),
 E:birds(400,60,1.1)+hotair(460,110,.7,'#FF8A8A','#FFE08A')+garl(196,196,378,196,10,'kite',RB,20)+bed(150,282,.95,70)+bed(430,282,.95,64)+lampP(462,300,1.1,'#5AA87A',{f:1})+lib('c32bench',100,312,1.2)+bfly(330,150,1)+bfly(560,200,.9,'#FFCB4D','#FFE8A0'),
 K:kid(352,326,64,'bunny',{cl:'#FF9AB8',pose:'wave',headX:HEL('#7EC6F0')})+kid(478,330,62,'cat',{cl:'#8ED27A',headX:HEL('#FF8A8A'),happy:1})+kid(520,336,86,'bear',{pose:'hold',item:HO.bottle(),cl:'#7EC6F0',adult:1})+kid(690,344,62,'puppy',{cl:'#FFCB4D',headX:HEL('#B8A4F4')})+kid(200,334,84,'lamb',{pose:'hold',item:HO.bag('#8ED27A'),cl:'#B8A4F4',adult:1}),
 F:bushF(24,400,1)+bushF(776,400,1.05)+leafy(SUM)})};
D.park49check={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.26,b:1.2},water:1,o:{shimmer:false},pack:1,ex:()=>({
 S:ridge(130,60,57,'#B4CCE8',{soft:1,a:.8})+city(140,70,492,'#B4C6E8',{a:.7}),
 G:grass(180,398,110,492,{fl:.16}),
 E:cloud(500,60,.75)+birds(330,56,1.1)+hotair(560,84,.62,'#FF9AB8','#FFE08A')+lib('sail',520,162,.7)+tree(110,206,1.05,'g')+tree(40,226,1.3,'d')+tree(560,204,1,'g')+tree(690,232,1.4,'d')+bed(140,300,.95,70)+bed(560,300,.95,80)+lib('c32bench',628,266,1.1)+bfly(300,150,1)+bfly(500,230,1,'#FFCB4D','#FFE8A0')+lib('c32kit',478,346,1.1),
 K:kid(548,352,66,'bunny',{cl:'#FF9AB8',pose:'wave',headX:HEL('#7EC6F0')})+kid(596,358,88,'bear',{pose:'hold',item:HO.flagS('#FF9AB8'),cl:'#8ED2C8',adult:1})+kid(720,350,62,'chick',{cl:'#FF8A80',headX:HEL('#FFCB4D')})+kid(156,374,62,'puppy',{pose:'hold',item:HO.ball(),cl:'#FFCB4D',happy:1}),
 F:leafy(SUM)})};
D.park49path={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.26,b:1.2},water:1,o:{shimmer:false},ex:()=>({
 S:ridge(130,60,58,'#B4CCE8',{soft:1,a:.8})+city(140,70,493,'#B4C6E8',{a:.7}),G:grass(180,398,120,493,{fl:.18}),
 E:cloud(330,66,.7)+birds(420,50,1.1)+hotair(540,80,.62,'#B8A4F4','#FFE08A')+lib('sail',470,162,.7)+tree(150,212,1.15,'d')+tree(700,206,1.1,'g')+tree(770,240,1.4,'d')+tree(560,186,.62,'g',{a:.95})+bed(130,300,1,90)+bed(720,340,1,90)+bfly(300,150,1)+bfly(600,150,.9,'#FFCB4D','#FFE8A0'),
 K:kid(640,300,80,'lamb',{pose:'hold',item:HO.bag('#8ED27A'),cl:'#B8A4F4',adult:1})+kid(608,302,56,'mouse',{cl:'#8ED27A',pose:'wave'})+kid(80,350,64,'chick',{pose:'hold',item:HO.icec(),cl:'#FF8A80',happy:1})+kid(120,356,84,'bear',{pose:'hold',item:HO.cam(),cl:'#7EC6F0',adult:1}),
 F:leafy(SUM)})};
D.park49cross={t:'out',light:[.1,.1,'tl'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({gy:296,
 S:ridge(160,60,59,'#B4CCE8',{soft:1,a:.8})+cloud(330,60,.8)+cloud(560,84,.6),
 G:tiles(303,Object.assign({seed:494},STN)),
 E:birds(440,40,1.1)+hotair(560,60,.7,'#FF8A8A','#FFE08A')+bed(560,320,1,110)+bed(700,320,1,90)+lampP(640,340,1.25,'#7A8AB8',{f:1}),
 K:kid(352,344,62,'bunny',{pose:'hold',item:HO.bottle(),cl:'#FF9AB8',happy:1})+kid(478,348,62,'puppy',{cl:'#FFCB4D',headX:HEL('#7EC6F0')})+kid(520,352,86,'bear',{pose:'hold',item:HO.bag('#8ED27A'),cl:'#8ED2C8',adult:1})+kid(700,352,84,'cat',{pose:'hold',item:HO.icec(),cl:'#B8A4F4',adult:1})+kid(740,356,60,'chick',{cl:'#FF8A80'}),
 F:bushF(776,406,.9)+leafy(SUM)})};
/* ===== 第 50 章 家裡（小偵探）：只加牆面、燈、海報、地板花樣；不加爬得到的、會絆倒的、燙的、尖的、繩子 ===== */
D.home50out={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.26,b:1.2},pack:1,ex:()=>({
 S:ridge(290,80,60,'#B4CCE8',{soft:1,a:.8})+city(296,80,501,'#B4C6E8',{a:.5})+cloud(400,40,.7),
 R:[[{b:[120,289,600,303]},'before',trow(294,501,.8,'gdggyg',{a:.75})+hedge(300,502,1.2,'#7FCB72',{f:26})]],
 G:grass(302,398,90,503,{fl:.12,no:[[210,350,290,400]]}),
 E:birds(560,60,1.1)+hotair(690,130,.7,'#B8A4F4','#FFE08A')+garl(166,132,356,132,8,'heart',RB,20)+bed(200,304,.95,84)+lib('kite',90,110,1.2)+bfly(350,330,.9)+bfly(500,300,1,'#FFCB4D','#FFE8A0'),
 K:kid(474,352,60,'bunny',{cl:'#FF9AB8',pose:'wave'})+kid(520,356,84,'lamb',{pose:'hold',item:HO.basket(),cl:'#7EC6F0',adult:1})+kid(110,356,62,'puppy',{pose:'hold',item:HO.gift(),cl:'#FFCB4D',happy:1}),
 F:leafy(SUM)})};
D.home50a={t:'in',light:[.16,.25,'tl'],v:{s:1.12,g:1.28,b:1.2},tex:'wood',win:[.08,.25,.14,.47],ex:()=>({
 B:dots(0,204,'star',['#FFD0A8','#FFC8D8','#C8E0F8','#FFE8A8'],{a:.85,sx:54,sy:38,r:2.8})+wains(208,272,'#FFCFB4',{dots:RB}),
 R:[[{b:[224,307,576,353]},'after',rug(400,330,176,30,'rain')]],
 E:garl(226,8,480,8,13,'house',RB,23)+garl(480,8,810,8,13,'house',RB,23)+pst(296,120,50,'rain','#7EC6F0')+pst(486,120,50,'heart','#FF9AB8')+clock(536,90,17,'#8ED27A')+pend(330,34,'#FFB36A',.9)+shelf(640,96,120,['globe','duck','trophy','plant'],'#D8985A')+pst(746,110,46,'flo','#FFCB4D')})};
D.home50b={t:'in',light:[.6,.06,'tl'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({
 B:dots(0,118,'heart',['#FFC8C0','#FFE0A0','#C0E4F4'],{a:.8,sx:54,sy:34,r:2.8}),
 G:tiles(280,{p:.5,a:.5,w:72,seed:502,cols:['#FFD8C0','#FFECB8','#D0E8FA','#D4F0DC','#F8D4E0'],line:'#FFFFFF',la:.85}),
 E:[['#FFD8DC',38],['#D4EEFA',150],['#FFF0C4',262],['#D8F2DC',374]].map(([c,x])=>R(X(x),Y(54),100*U,44*U,c,6*U,OP(.85))+C(X(x+(x===38||x===262?90:10)),Y(76),2.6*U,'#FFB36A')).join('')+garl(490,10,810,10,13,'veg',RB,23)+pst(560,78,48,'apple','#FF9A8A')+clock(560,142,17,'#8ED2C8')+pst(664,204,28,'sun','#FFCB4D',-6,{pin:0})+pst(702,150,26,'fish','#FF9AB8',7,{pin:0})+pst(772,120,48,'cup','#7EC6F0')+pst(772,176,44,'leaf','#8ED27A')})};
D.home50c={t:'in',light:[.5,.06,'tl'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({
 B:dots(0,140,'drop',['#A8DCF8','#FFC8D8','#FFE8A8','#B8E8D8'],{a:.8,sx:52,sy:36,r:3}),
 G:tiles(280,{p:.5,a:.55,w:66,seed:503,cols:['#FFD8E0','#FFF0C0','#D4F0E4','#E0DAFA','#C8EAFA'],line:'#FFFFFF',la:.9}),
 E:mob([[150,30,'fish','#FF9A6A',1.1],[214,46,'drop','#7EC6F0',1.1],[278,30,'fish','#FFCB4D',1.1],[342,46,'drop','#8ED2C8',1.1],[520,34,'fish','#FF9AB8',1.1],[764,40,'drop','#7EC6F0',1.1]])+pst(340,104,50,'fish','#FFCB4D')+pst(510,104,46,'tooth','#FF9AB8')+pst(210,130,46,'boat','#7EC6F0')+pst(90,130,46,'drop','#8ED27A')+[[92,196,9],[118,186,6],[150,198,8],[196,190,10],[226,200,6],[70,204,5]].map(([x,y,r])=>C(X(x),Y(y),r*U,WH,OP(.75))+C(X(x)-r*.3*U,Y(y)-r*.3*U,r*.25*U,WH)).join('')+shelf(742,150,70,['duck','cup'],'#8ED2C8')})};
D.home50d={t:'out',light:[.88,.12,'tr'],v:{s:1.12,g:1.26,b:1.2},pack:1,ex:()=>({
 S:ridge(140,60,61,'#B4CCE8',{soft:1,a:.8})+city(170,90,504,'#B4C6E8',{a:.5})+cloud(520,64,.75)+cloud(90,90,.6),
 G:tiles(288,{p:.5,a:.55,w:70,seed:504,cols:['#FFDCC0','#FFEAB8','#DCE8FA','#F8D4DC','#D8F0DC'],line:'#FFFFFF',la:.8}),
 E:birds(330,76,1.1)+hotair(560,76,.62,'#FF8A8A','#FFE08A')+garl(300,30,560,30,12,'bulb',RB,24)+garl(560,30,810,30,12,'bulb',RB,24)+bfly(420,120,1)})};
D.fin50={t:'out',light:[.5,.1,'tl'],v:{s:1.14,g:1.3,b:1.2},objs:['BG46'],ex:()=>({gy:248,
 S:ridge(200,80,62,'#B4CCE8',{soft:1,a:.8})+city(236,110,505,'#B4C6E8',{a:.6})+cloud(210,70,.8)+cloud(600,84,.75),
 G:tiles(248,Object.assign({seed:505},STN)),
 E:hotair(60,120,.75,'#FF8A8A','#FFE08A')+hotair(740,110,.7,'#7EC6F0','#FFFFFF')+birds(200,60,1.1)+bed(210,256,.9,80)+bed(590,256,.9,80),
 K:[[46,330,'bunny','#FF9AB8'],[96,338,'puppy','#7EC6F0'],[146,326,'chick','#8ED27A'],[196,336,'mouse','#FFCB4D'],[604,336,'cat','#8ED2C8'],[654,326,'bear','#FFB078'],[704,338,'piglet','#7EC6F0'],[754,330,'lamb','#B8A4F4']].map(([x,y,a,c],i)=>kid(x,y,62,a,{cl:c,pose:i%3===1?'wave':'clap',happy:1})).join(''),
 F:leafy(SUM)})};
/* ===== 其他沒設定過的場景 ===== */
const P5S=()=>window.PEN5&&!window.P5Goff?window.PEN5:null;
const peng=(x,y,k,o={})=>P5S()?at(x,y,k,`<path d="M-2.6 -29"/><g transform="scale(.6) translate(-50 -91)">${P5S().peng({pose:o.up?'wave':'stand',sc:o.sc})}</g>`,{f:o.f}):at(x,y,k,SH(12,2.4)+E(-5,-1.4,5,2.4,'#FFA84A')+E(5,-1.4,5,2.4,'#FFA84A')+E(0,-18,13,17,'#4A5A9A')+E(-12.4,-17,3.4,9,'#3E4C88',` transform="rotate(${o.up?48:14} -12.4 -22)"`)+E(12.4,-17,3.4,9,'#3E4C88',` transform="rotate(${o.up?-48:-14} 12.4 -22)"`)+E(0,-15,9,12.6,WH)+C(0,-32,10,'#4A5A9A')+E(-4,-31,4.6,5,WH)+E(4,-31,4.6,5,WH)+C(-3.6,-32,1.7,'#2A1E36')+C(3.6,-32,1.7,'#2A1E36')+C(-3,-32.7,.6,WH)+C(4.2,-32.7,.6,WH)+P('M-2.6 -29H2.6L0 -25.6Z','#FFA84A')+E(-6.6,-28.6,1.8,1.1,'#FF9AB0',OP(.7))+E(6.6,-28.6,1.8,1.1,'#FF9AB0',OP(.7))+(o.sc?R(-8,-25,16,4,o.sc,2)+R(4,-24,4,9,o.sc,1.6):''),{f:o.f});
const berg=(x,y,k)=>at(x,y,k,P('M-40 0L-30 -22L-14 -30L-4 -46L12 -30L26 -26L40 0Z','#F4FBFF')+P('M-4 -46L12 -30L8 0H-6L2 -24Z','#CDE6F6')+P('M12 -30L26 -26L40 0H20Z','#DCEEFA')+E(0,1,46,4,WH,OP(.4)));
const spk=(y0,y1,m,seed,c=WH,a=.9)=>{const r=rng(seed);let d='';for(let i=0;i<m;i++){const x=X(-40+r()*880),y=Y(y0+(y1-y0)*r()),q=(1.6+r()*2.6)*U;d+=`M${n(x)} ${n(y-q)}Q${n(x)} ${n(y)} ${n(x+q)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y+q)}Q${n(x)} ${n(y)} ${n(x-q)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y-q)}Z`}return P(d,c,OP(a))};
const fire=(x,y,k,c)=>{let g='';for(let i=0;i<12;i++){const a=i*Math.PI/6,co=Math.cos(a),si=Math.sin(a);g+=L(`M${n(co*7)} ${n(si*7)}L${n(co*21)} ${n(si*21)}`,c[i%c.length],2,OP(.9))+C(co*26,si*26,1.9,c[(i+1)%c.length])}return at(x,y,k,C(0,0,30,c[0],OP(.12))+g+C(0,0,2.4,WH))};
const flies=(m,seed,y0,y1)=>{const r=rng(seed);let g='';for(let i=0;i<m;i++){const x=20+r()*760,y=y0+(y1-y0)*r();g+=glow(x,y,8,'#FFF2A0',.6)+C(X(x),Y(y),1.5*U,'#F8FFC0')}return g};
const NTC=['#24406A','#31527E','#5A7AB0'];
D.castle={t:'nt',dz:1,light:[.78,.15,'tr'],v:{s:1.12,g:1.2,b:1.12},moon:{a:.3},ex:()=>({
 S:'',R:[[{f:'cb\\d+h0\\)'},'before',ridge(300,90,71,'#4A3E8E',{soft:1,a:.75})+city(306,60,701,'#5A4CA0',{a:.8,wc:'#FFE8A0',wa:.75})+fire(236,70,.9,['#FFB8D8','#FFE08A','#B8E4FF'])+fire(560,54,.75,['#B8F0D8','#FFD0F0','#FFF0B0'])+fire(330,36,.55,['#FFE08A','#FFB8A8','#D8C8FF'])]],
 E:garl(60,250,250,286,16,'bulb',['#FFE08A','#FFB8D8','#B8E4FF','#C8F0B8'],22)+garl(550,286,740,250,16,'bulb',['#FFE08A','#FFB8D8','#B8E4FF','#C8F0B8'],22)+flies(LT?5:12,702,300,380)+grass(330,396,60,703,{c:'#4E5CA8',c2:'#8E9CE0',fl:.3,no:[[330,470,300,400]]}),
 K:kid(300,372,58,'bunny',{cl:'#FF9AB8',skirt:'#FFC8DC',hat:'bow',happy:1})+kid(256,376,60,'bear',{cl:'#7EC6F0',hat:'crown'})+kid(496,374,58,'cat',{cl:'#B8A4F4',skirt:'#D8CCFA',pose:'wave'})+kid(540,378,60,'puppy',{cl:'#FFCB4D'})+kid(176,382,80,'lamb',{cl:'#8ED2C8',adult:1})+kid(624,382,58,'chick',{cl:'#FF8A80',happy:1}),
 F:''})};
D.antarctic={t:'out',light:[.12,.36,'tl'],v:{s:1.14,g:1.3,b:1.2},water:1,o:{tex:'snow'},det:[['snowglints',0,0,{n:16}]],ex:()=>({
 S:ridge(224,90,72,'#C8DCF2',{a:.8})+cloud(480,56,.8)+cloud(690,100,.6),
 E:berg(300,256,.9)+berg(560,250,.75)+birds(400,120,1.1,'#6A7AAC')+at(250,268,1.2,E(0,2,20,3.4,WH,OP(.5))+P('M-16 1Q-14 -12 0 -12Q12 -12 18 -2Q10 -4 6 1Z','#5A7EB0')+C(-8,-5,1.3,'#1E2A4A')+L('M-2 -13Q-6 -22 -11 -21M-2 -13Q2 -22 7 -21','#BDE8FA',2))+lib('sled',600,346,1.4)+lib('snowman',520,322,1.25)+lib('pennant',470,300,1.1)+garl(566,206,640,220,5,'mitten',RB,16,.8)+spk(294,396,LT?10:34,721)+L(`M${n(X(420))} ${n(Y(398))}Q${n(X(470))} ${n(Y(350))} ${n(X(600))} ${n(Y(346))}`,'#B8D4EE',3*U,OP(.6)),
 K:peng(352,316,1.25,{up:1,sc:'#FF8A8A'})+peng(384,322,1,{sc:'#FFCB4D'})+peng(474,330,1.3,{sc:'#7ED0A0'})+peng(700,340,1.4,{up:1,f:1,sc:'#B8A4F4'})+peng(738,346,1.1,{sc:'#FF9AB8'})+peng(180,336,1.2,{sc:'#7EC6F0'})})};
D.arctic={t:'nt',light:[.5,.2,'tl'],v:{s:1.14,g:1.25,b:1.14},water:1,moon:{a:.16,ha:.3,hc:'#8AE8D0',hc2:'#B8D8FF'},o:{tex:'snow'},det:[['snowglints',0,0,{n:16}]],ex:()=>({
 R:[[{b:[-400,164,1200,228]},'before',ridge(222,110,73,'#4E5EA8',{a:.8})]],
 E:pine(22,298,1.1,'#4A8A9A',{snow:1})+pine(176,300,.9,'#5A9AA8',{snow:1})+pine(700,300,1,'#4A8A9A',{snow:1})+pine(752,308,1.25,'#5A9AA8',{snow:1})+lib('igloo',330,322,1.7)+glow(338,316,30,'#FFE0A0',.55)+lib('snowman',474,326,1.25)+lib('sled',600,350,1.35)+lib('mlantern',404,330,1.2)+glow(404,316,26,'#FFE0A0',.6)+spk(290,396,LT?10:36,731,'#E8F4FF'),
 K:kid(290,350,60,'bear',{cl:'#FF8A80',happy:1})+kid(560,352,60,'bunny',{cl:'#7EC6F0',pose:'wave'})+kid(640,356,62,'puppy',{cl:'#FFCB4D'})+kid(180,356,60,'cat',{cl:'#8ED27A'})})};
D.market35night={t:'nt',light:[.9,.12,'tr'],v:{s:1.12,g:1.2,b:1.12},moon:{a:.3},ex:()=>({
 G:tiles(252,{p:.4,a:.3,w:66,seed:351,cols:['#8A7AD0','#B88AC8','#7A8AD8','#D89AB8'],line:'#C8B8F0',la:.25}),
 E:garl(-20,64,196,64,16,'lant',RB,30)+garl(196,64,420,64,18,'lant',RB,30)+garl(420,64,620,64,18,'lant',RB,30)+garl(620,64,830,64,16,'lant',RB,30)+glow(90,300,70,'#FFD890',.4)+glow(264,296,66,'#FFD890',.4)+glow(536,296,66,'#FFD890',.4)+glow(704,300,70,'#FFD890',.4)+flies(LT?4:9,352,150,340),
 K:kid(270,330,60,'bunny',{pose:'hold',item:HO.bag('#FF9AB8'),cl:'#FF9AB8',happy:1})+kid(232,334,80,'bear',{pose:'hold',item:HO.cup(),cl:'#7EC6F0',adult:1})+kid(530,334,60,'cat',{cl:'#FFCB4D',pose:'wave'})+kid(574,338,60,'mouse',{pose:'hold',item:HO.rlant(),cl:'#8ED27A',happy:1})+kid(100,340,62,'puppy',{cl:'#B8A4F4'})+kid(700,342,82,'lamb',{pose:'hold',item:HO.icec(),cl:'#FF8A80',adult:1})+kid(742,346,58,'chick',{cl:'#8ED2C8',pose:'wave'}),
 F:''})};
D.camp40night={t:'nt',light:[.84,.13,'tr'],v:{s:1.14,g:1.25,b:1.14},moon:{a:.34},o:{tex:'grass',texC:['#3E6E5A','#8AC8A0'],texN:150},ex:()=>({
 R:[[{b:[-400,132,1200,256]},'before',ridge(200,110,74,'#4A5698',{soft:1,a:.7})]],
 E:garl(290,150,520,150,20,'bulb',['#FFE08A','#FFB8D8','#B8E4FF','#C8F0B8'],24)+garl(520,150,760,140,20,'bulb',['#FFE08A','#FFB8D8','#B8E4FF','#C8F0B8'],24)+lib('tent',640,286,1.8)+glow(640,274,40,'#FFE0A0',.4)+lib('telescope',560,318,1.4)+lib('c32clamp',330,300,1.2)+glow(330,284,24,'#FFE6A0',.6)+lib('c32cocoa',500,374,1.1)+tree(36,300,1.6,'n')+tree(770,308,1.7,'n')+grass(268,396,60,741,{c:'#3E7A5E',c2:'#8AD0A0'})+flies(LT?5:14,742,190,380),
 K:kid(286,350,60,'bunny',{cl:'#FF9AB8',pose:'sit',look:.8,happy:1})+kid(530,352,60,'puppy',{cl:'#FFCB4D',pose:'sit',look:-.8})+kid(580,356,80,'bear',{cl:'#7EC6F0',adult:1,look:-.8})+kid(210,356,62,'cat',{cl:'#B8A4F4',pose:'sit',look:.8})+kid(690,356,60,'mouse',{cl:'#8ED27A',pose:'wave'})})};
D.volcano55tree={t:'out',light:[.9,.14,'tr'],v:{s:1.12,g:1.25,b:1.2},water:1,o:{shimmer:false,tex:'leaves'},ex:()=>({
 R:[[{b:[-400,192,1200,400]},'before',ridge(198,70,75,'#B8A8DC',{soft:1,a:.7})+cloud(400,100,.7)]],
 E:birds(420,60,1.1)+lib('sail',410,226,.9)+lib('isle',460,218,.8)+tree(60,296,1.2,'o')+tree(420,262,.9,'y')+tree(760,286,1.4,'r')+grass(262,396,80,751,{c:'#A8883A',c2:'#F0D88A',fl:.16})+lib('leafpile',470,344,1.4)+lib('c32bench',300,322,1.3)+lib('c32basket',240,356,1.3)+bfly(500,180,1,'#FF9A4A','#FFC88A'),
 K:kid(352,346,62,'bunny',{pose:'hold',item:HO.cam(),cl:'#FF9AB8',happy:1})+kid(478,360,62,'bear',{cl:'#8ED27A',pose:'wave'})+kid(150,356,62,'cat',{pose:'hold',item:HO.bino(),cl:'#7EC6F0'})+kid(194,360,84,'lamb',{pose:'hold',item:HO.cam(),cl:'#B8A4F4',adult:1}),
 F:leafy(['#F0903A','#FFAE5A','#E87A5A'])})};
D.p24beach={t:'out',light:[.8,.1,'tr'],v:{s:1.12,g:1.25,b:1.2},water:1,o:{tex:'sand'},det:[['glints',0,0,{n:12}]],ex:()=>({
 R:[[{b:[-400,196,1200,286]},'before',ridge(200,60,76,'#A8CCE4',{soft:1,a:.8})+birds(420,110,1.1)+hotair(260,110,.6,'#FF9A8A','#FFE08A')]],
 E:lib('isle',300,214,1.1)+lib('sail',430,226,1)+lib('sail',610,216,.7)+lib('buoy',540,248,.8)+at(130,300,1.35,SH(26,3.4)+L('M0 0V-58','#F0E8E0',3)+P('M-36 -54Q0 -88 36 -54Z','#FF8A8A')+P('M-12 -54Q-7 -76 0 -76Q7 -76 12 -54Z',WH))+at(676,300,1.35,SH(26,3.4)+L('M0 0V-58','#F0E8E0',3)+P('M-36 -54Q0 -88 36 -54Z','#7EC6F0')+P('M-12 -54Q-7 -76 0 -76Q7 -76 12 -54Z','#FFF0B0'))+at(470,316,1.2,SH(24,3)+R(-20,-14,40,14,'#F2D08A',2)+R(-24,-24,11,24,'#F2D08A',2)+R(13,-24,11,24,'#F2D08A',2)+R(-6,-30,12,16,'#F8DC9A',2)+L('M0 -30V-40','#C89A6A',1.4)+P('M0 -40L9 -37L0 -34Z','#FF8A9A')+R(-4,-8,8,8,'#D8B06A',3))+lib('c32bucket',500,322,1)+lib('shellset',300,344,1.3)+lib('starfish',240,372,1.2)+lib('starfish',560,366,1),
 K:kid(352,318,58,'bunny',{pose:'hold',item:HO.ball(),cl:'#FF9AB8',happy:1})+kid(430,322,56,'chick',{cl:'#7EC6F0',pose:'sit'})+kid(170,320,60,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(622,322,82,'bear',{pose:'hold',item:HO.bucket(),cl:'#8ED2C8',adult:1})+kid(724,322,60,'cat',{cl:'#B8A4F4',pose:'sit'}),
 F:''})};
/* ===== 主場景再補一輪：第 3、9、14、38、44、49 章（闖關、地圖、故事都用；答案卡在中間、主角在右下、左下角有題號點，東西避開） ===== */
const SG=(a,b)=>A.stage?b:a;   // 闖關畫面（上面有題目列、中間有答案卡）用另一個位置
const chand=(x,y,k)=>at(x,y,k,L('M0 -60V-24','#E8C060',2)+L('M-34 -6Q-30 8 0 8Q30 8 34 -6M-20 -8Q-18 2 0 2Q18 2 20 -8M0 -26V10','#F0CC70',2.6)+[-34,-20,0,20,34].map((a,i)=>R(a-2,-16+(i%2)*2,4,9,'#FFF8E8',1)+E(a,-19+(i%2)*2,2.4,4,'#FFE08A')+HI(a,-19,.8,1.6,.9)).join('')+[-28,-14,0,14,28].map((a,i)=>P(`M${a} ${8-Math.abs(a)*.16}l3 6l-3 6l-3 -6Z`,['#D8F0FF','#FFE0F0','#E8DCFF'][i%3])).join('')+P('M0 -30l5 6l-5 5l-5 -5Z','#FFE08A'));
const winv=x=>P(`M${n(X(x))} ${n(Y(250))}V${n(Y(230))}Q${n(X(x+24))} ${n(Y(216))} ${n(X(x+50))} ${n(Y(228))}Q${n(X(x+72))} ${n(Y(222))} ${n(X(x+88))} ${n(Y(230))}V${n(Y(250))}Z`,'#A8DC94')+[[18,224,9,'#7CC870'],[34,228,7,'#8ED27A'],[62,222,10,'#6CBC66'],[78,228,7,'#8ED27A']].map(([a,b,r,c])=>C(X(x+a),Y(b),r*U,c)+R(X(x+a)-1.2*U,Y(b),2.4*U,Y(250)-Y(b),'#A8744A')).join('')+R(X(x+42.6),Y(204),2.8*U,Y(250)-Y(204),'#d382b4');
const tableP=(x,y,k)=>at(x,y,k,SH(44,4)+P('M-40 -26H40L44 -2Q30 2 22 -2Q11 3 0 -1Q-11 3 -22 -2Q-30 2 -44 -2Z','#FFFDF8')+P('M-40 -26H40L41 -18Q30 -13 20 -18Q10 -13 0 -18Q-10 -13 -20 -18Q-30 -13 -41 -18Z','#FFC8DC')+R(-12,-40,24,14,'#FFE0EC',2)+R(-8,-50,16,10,'#FFFFFF',2)+P('M-12 -36q4 5 8 0t8 0t8 0V-40H-12Z','#FF9AB8')+C(0,-53,3,'#FF6A7A')+T(-28,-26,.8,ITEM.cup())+T(28,-26,.8,ITEM.jar())+C(-20,-29,3,'#FFB36A')+C(18,-29,3,'#8ED27A'));
const dkid=(x,y,h,kd,o)=>kid(x,y,h,kd,o);
D.d27_3={main:1,dz:1,ex:()=>({
 G:tiles(270,{p:.5,a:.4,w:60,seed:33,cols:['#FFE4F0','#E8D8FF','#FFF0D0','#FFD0E4'],line:'#FFE8F4',la:.55})+rug(400,346,150,32,'star','#E6D2FF'),
 E:[196,356,516,36,676].map(winv).join('')+garl(148,A.stage?84:70,316,A.stage?84:70,12,['heart','star'],['#FFE08A','#FFFFFF','#C8E4FF','#FFD0E4'],22)+garl(316,A.stage?84:70,484,A.stage?84:70,12,['heart','star'],['#FFE08A','#FFFFFF','#C8E4FF','#FFD0E4'],22)+garl(484,A.stage?84:70,652,A.stage?84:70,12,['heart','star'],['#FFE08A','#FFFFFF','#C8E4FF','#FFD0E4'],22)+chand(236,A.stage?44:48,.8)+chand(564,A.stage?44:48,.8)+tableP(566,322,.95),
 K:kid(206,318,60,'mouse',{cl:'#7EC6F0',pose:'play',prop:'violin'})+kid(246,322,60,'cat',{cl:'#FFCB4D',pose:'play',prop:'flute'})+kid(306,346,66,'bunny',{cl:'#FF9AB8',skirt:'#FFD0E4',pose:'wave',happy:1,hat:'bow'})+kid(350,348,68,'bear',{cl:'#7E9AE0',happy:1})+kid(446,348,66,'puppy',{cl:'#8ED27A',happy:1,look:.6})+kid(490,346,64,'piglet',{cl:'#B8A4F4',skirt:'#DCCEFF',pose:'wave',happy:1})+ani('🐱',256,390,52)}),
 port:()=>({G:rug(400,346,130,28,'star','#E6D2FF'),E:[196,356,516].map(winv).join(''),K:kid(262,336,54,'bunny',{cl:'#FF9AB8',skirt:'#FFD0E4',pose:'wave',happy:1})+kid(300,340,56,'bear',{cl:'#7E9AE0',happy:1})})};
const ginger=(x,y,k,rf='#FF9AB8')=>at(x,y,k,SH(30,3.6)+R(-24,-34,48,34,'#D8945A',3)+R(-24,-34,48,5,'#E8AC74',2)+P('M-32 -32L0 -62L32 -32Q26 -26 20 -31Q13 -25 6 -31Q0 -25 -6 -31Q-13 -25 -20 -31Q-26 -26 -32 -32Z',WH)+P('M-25 -35L0 -58L25 -35Z',rf)+R(-7,-20,14,20,'#8A5434',6)+C(3.6,-9,1.2,'#FFD95A')+[[-16,-20],[16,-20]].map(([a,b])=>R(a-5,b-5,10,10,'#FFF0B8',2)+L(`M${a} ${b-5}V${b+5}M${a-5} ${b}H${a+5}`,WH,1.4)).join('')+[[-12,-41,'#8ED27A'],[0,-49,'#FFD95A'],[12,-41,'#7EC6F0']].map(([a,b,c])=>C(a,b,2.6,c)).join('')+P('M-22 0q3 -4 6 0t6 0','none',' stroke="#FFFFFF" stroke-width="2"')+R(12,-60,7,14,'#C87A4A',1)+C(15.6,-64,4,WH,OP(.8))+C(19,-70,5,WH,OP(.6)));
const cotton=(x,y,k,c,c2)=>at(x,y,k,SH(14,2.6)+R(-2.4,-30,4.8,30,'#FFF4F8',2)+L('M-2 -8L2.4 -12M-2 -18L2.4 -22','#FF9AB8',2)+C(-11,-38,12,c)+C(11,-38,12,c)+C(0,-50,14,c2)+C(0,-36,12,c2)+HI(-5,-55,4,2.4,.6)+C(12,-44,3,WH,OP(.5)));
const donut=(x,y,k)=>at(x,y,k,L('M0 16V40','#D8C0E0',1.2)+`<circle cx="0" cy="0" r="11" fill="none" stroke="#E8B074" stroke-width="10"/><circle cx="0" cy="-.6" r="11" fill="none" stroke="#FF9AC8" stroke-width="7.4"/>`+[[-9,-6,'#FFE08A'],[2,-12,'#8ED2F4'],[10,-3,'#FFFFFF'],[5,9,'#B8F0A8'],[-7,8,'#FFE08A']].map(([a,b,c],i)=>L(`M${a-1.6} ${b}l3.2 ${i%2?2:-2}`,c,2)).join(''));
D.d27_9={main:1,dz:1,ex:()=>({
 R:[[{f:'ca\\d+h1\\)'},'before',P(`M${n(X(150))} ${n(Y(262))}A${n(250*U)} ${n(210*U)} 0 0 1 ${n(X(650))} ${n(Y(262))}`,'none',` stroke="#FF9AB8" stroke-width="${n(9*U)}" opacity=".45"`)+['#FFC88A','#FFF0A0','#B8F0B8','#A8DCFA','#D0BCFA'].map((c,i)=>P(`M${n(X(150+9*(i+1)))} ${n(Y(262))}A${n((250-9*(i+1))*U)} ${n((210-9*(i+1))*U)} 0 0 1 ${n(X(650-9*(i+1)))} ${n(Y(262))}`,'none',` stroke="${c}" stroke-width="${n(9*U)}" opacity=".45"`)).join('')+ridge(250,96,91,'#F4C8F0',{soft:1,a:.85})+ridge(256,70,92,'#D8C8FA',{soft:1,a:.8,w:90})]],
 E:(A.night?'':hotair(70,20,1.1,'#FF9AC8','#FFF0B0')+hotair(716,-6,1,'#8ED2F4','#FFE0F0'))+SG(cloud(170,-60,1)+cloud(640,-90,.9),'')+donut(224,130,1)+donut(588,110,.85)+cotton(140,322,1,'#FFC8E4','#FFE0F0')+cotton(300,316,.86,'#C8E8FF','#E4F4FF')+cotton(676,324,1,'#D8C8FF','#ECE0FF')+cotton(470,314,.8,'#FFF0B8','#FFF8DC')+ginger(200,318,.92)+ginger(610,316,.92,'#8ED2F4')+garl(236,286,574,286,10,['heart','star'],['#FF9AB8','#FFD95A','#8ED2F4','#B8F0A8','#C8B4F8'],20,.8)+E(X(400),Y(388),90*U,8*U,'#FFE8C8',OP(.8))+[[340,372],[372,378],[410,374],[446,380]].map(([x,y],i)=>at(x,y,.9,E(0,0,13,4.6,'#D8985A')+E(0,-1.4,13,4.6,'#EDB878')+C(-4,-2,1.4,'#8A5434')+C(4,-1,1.4,'#8A5434')+C(0,-3,1.2,'#8A5434'))).join(''),
 K:kid(330,354,66,'bunny',{cl:'#8ED2F4',pose:'hold',happy:1,item:L('M0 4V-12',WH,2)+C(0,-17,7,'#FF8AB8')+L('M0 -17m-4 0a4 4 0 1 0 4 -4',WH,1.6)})+kid(446,356,66,'bear',{cl:'#FFCB4D',pose:'wave',happy:1})+kid(236,358,62,'chick',{cl:'#B8A4F4',happy:1})+kid(540,360,62,'mouse',{cl:'#FF9AB8',pose:'clap'})+ani('🐰',190,390,50)}),
 port:()=>({E:cotton(320,318,.9,'#C8E8FF','#E4F4FF')+ginger(256,320,.9)+cotton(540,316,.9,'#D8C8FF','#ECE0FF'),K:kid(300,352,54,'bear',{cl:'#FFCB4D',pose:'wave',happy:1})})};
D.mood14={main:1,ex:()=>({
 R:[[{f:'m\\d+h2\\)'},'before',ridge(226,70,141,'#B8CCEC',{soft:1,a:.7})+trow(218,142,.42,'gdgpgy',{a:.8})],[{f:'m\\d+pa\\)'},'before',fence(246,.78,'#FFFFFF',{gap:[[352,448]],a:.95})+hedge(240,143,.6,'#8ED27A',{f:LT?0:20})]],
 E:hotair(690,SG(70,116),.7,'#FF9AB8','#FFE8A8')+birds(560,96,1)+tree(40,300,1.1,'p')+tree(748,292,1.05,'p')+grass(262,396,LT?20:80,144,{fl:.25,no:[[230,570,250,400]]})+lib('c32bench',640,300,1)+bfly(330,250,1)+bfly(520,266,.9,'#8ED2F4','#C8E8FF')+duckF(604,266,.5)+bed(290,300,.7,60)+bed(520,300,.7,60),
 K:kid(252,326,56,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})+kid(212,330,56,'puppy',{pose:'hold',item:HO.wcan(),cl:'#FFCB4D',happy:1,look:.6})+kid(384,330,54,'cat',{pose:'hold',item:HO.plant(),cl:'#8ED2F4',happy:1})+kid(424,332,54,'bear',{cl:'#8ED27A',pose:'wave',happy:1})+kid(596,336,54,'lamb',{cl:'#B8A4F4',pose:'clap'})}),
 port:()=>({E:bfly(180,330,1),K:kid(150,346,58,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})})};
const hut=(x,y,k)=>at(x,y,k,SH(34,4)+R(-28,-30,56,30,'#C88A54',2)+[0,1,2,3].map(i=>R(-28,-25+i*7,56,1.4,'#A06A3A',0,OP(.5))).join('')+P('M-36 -28L0 -54L36 -28Z','#E8705A')+P('M-36 -28L0 -54L4 -50L-28 -28Z','#FF9A80')+R(14,-56,7,15,'#9A7A6A',1)+C(18,-62,5,WH,OP(.75))+C(23,-70,6.4,WH,OP(.55))+R(-22,-23,13,12,'#FFF0B0',2)+L('M-15.5 -23V-11M-22 -17H-9',WH,1.4)+R(4,-20,13,20,'#8A5434',2)+C(14,-10,1.3,'#FFD95A'));
// 小木橋：兩頭都踩在草地上，中間跨過小溪
const brg=(x,y,k)=>at(x,y,k,E(0,13,40,5,'#1E6A9A',OP(.22))+P('M-62 6Q0 -26 62 6L60 14Q0 -16 -60 14Z','#B87A48')+P('M-62 6Q0 -26 62 6L62 9Q0 -23 -62 9Z','#E2AE78')+[-50,-38,-26,-14,-2,10,22,34,46].map(a=>{const t=a/62,b=6-16*(1-t*t)+1;return L(`M${a} ${n(b)}l1.4 7`,'#9A6236',1.3)}).join('')+[-52,-27,0,27,52].map(a=>{const t=a/62,b=6-16*(1-t*t);return R(a-1.8,b-21,3.6,23,'#A86C3E',1.4)+C(a,b-21,2.5,'#C8905A')}).join('')+P('M-52 -11Q0 -38 52 -11','none',' stroke="#C8905A" stroke-width="3.4" stroke-linecap="round"')+P('M-52 -3Q0 -29 52 -3','none',' stroke="#B87A48" stroke-width="2.2" stroke-linecap="round"')+E(-62,9,9,3.4,'#6CBE52')+E(62,9,9,3.4,'#6CBE52'));
D.creek38={main:1,ex:()=>({
 R:[[{f:'ck[#\\d]+m3\\)'},'after',hut(180,216,.95)+trow(204,381,.34,'ogdyog',{a:.9,st:70})]],
 E:P(`M${n(X(596))} ${n(Y(232))}Q${n(X(600))} ${n(Y(270))} ${n(X(572))} ${n(Y(300))}Q${n(X(548))} ${n(Y(330))} ${n(X(500))} ${n(Y(346))}L${n(X(508))} ${n(Y(364))}Q${n(X(590))} ${n(Y(346))} ${n(X(604))} ${n(Y(306))}Q${n(X(620))} ${n(Y(270))} ${n(X(604))} ${n(Y(232))}Z`,'#5CC4EC',OP(.0))+grass(214,392,LT?24:90,382,{fl:.22,no:[[270,580,196,400]]})+SG(cloud(420,58,.8),'')+hotair(SG(610,700),SG(84,124),.62,'#FF9A8A','#FFE08A')+lib('tent',90,264,1.7)+pine(248,236,.7,'#4E9A62')+pine(640,232,.85,'#4E9A62')+pine(560,226,.6,'#5AA86E')+lib('flowerbed',240,300,1.1)+bfly(330,240,1,'#FFB36A','#FFE0B0')+bfly(560,250,1)+lib('c32basket',212,366,1.2)+brg(364,298,1),
 K:kid(132,292,54,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(238,338,56,'bunny',{pose:'hold',item:HO.bino(),cl:'#FF9AB8',happy:1})+kid(200,336,76,'bear',{pose:'hold',item:HO.net(),cl:'#7EC6F0',adult:1})+kid(536,356,56,'cat',{pose:'hold',item:HO.mag(),cl:'#B8A4F4',happy:1})}),
 port:()=>({E:grass(248,392,40,383,{fl:.2,no:[[150,620,196,400]]})+brg(396,316,1),K:hold(196,318,46,'bunny','bino',{cl:'#FF9AB8',look:.7})})};
D.zoo44={main:1,ex:()=>({
 S:ridge(214,64,444,'#B4CCE8',{soft:1,a:.75})+city(214,56,448,'#B4C2E2',{a:.5}),
 E:SG(cloud(330,60,.7),'')+hotair(SG(620,690),SG(64,116),.62,'#FF8A8A','#FFE08A')+birds(430,60,1.1)+garl(300,150,480,140,12,['paw','leaf'],RB,20)+garl(480,140,700,130,12,['paw','leaf'],RB,20)+grass(250,392,LT?20:80,449,{fl:.3,no:[[240,620,240,400]]})+bed(560,266,.85,90)+bed(300,280,.8,64)+tree(770,262,1.05,'o')+lampP(476,290,1,'#7A8AB8')+lib('planter',630,330,1.1)+bfly(300,220,1),
 K:kid(118,296,54,'mouse',{cl:'#FF9AB8',pose:'back'})+kid(152,300,74,'bear',{cl:'#8ED2C8',adult:1,pose:'wave'})+kid(372,316,56,'bunny',{pose:'hold',item:HO.sketch(),cl:'#7EC6F0',happy:1})+kid(408,320,76,'cat',{pose:'hold',item:HO.bag('#8ED27A'),cl:'#B8A4F4',adult:1})+kid(444,322,54,'chick',{cl:'#FF8A80',pose:'wave'})+kid(524,362,54,'puppy',{pose:'hold',item:HO.cam(),cl:'#FFCB4D',happy:1})}),
 port:()=>({S:ridge(214,54,444,'#B4CCE8',{soft:1,a:.75}),K:kid(330,330,52,'bunny',{cl:'#7EC6F0',happy:1})+kid(390,334,72,'cat',{pose:'hold',item:HO.map(),cl:'#B8A4F4',adult:1})})};
D.park49={main:1,ex:()=>({
 S:ridge(130,60,495,'#B4CCE8',{soft:1,a:.8})+city(140,70,496,'#B4C6E8',{a:.7}),G:grass(180,392,LT?24:90,497,{fl:.22}),
 E:hotair(SG(330,120),SG(66,110),.6,'#B8A4F4','#FFE08A')+SG(cloud(560,54,.65),'')+lib('sail',470,162,.7)+tree(270,196,.66,'g')+tree(596,188,.62,'d')+tree(700,214,1,'g')+bed(90,214,.7,70)+bed(700,320,.8,70)+lampP(306,236,.95,'#5AA87A')+rug(150,340,54,12,'star','#FFB8B0')+lib('c32basket',182,338,1)+bfly(250,250,1)+bfly(610,220,.9,'#FFCB4D','#FFE8A0'),
 K:kid(128,340,54,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1})+kid(160,336,54,'puppy',{cl:'#FFCB4D',pose:'sit',arms:'wave'})+kid(604,322,72,'bear',{pose:'hold',item:HO.flagS('#FF9AB8'),cl:'#7EC6F0',adult:1})+kid(570,326,52,'chick',{cl:'#FF8A80',pose:'wave'})+kid(272,330,54,'cat',{cl:'#8ED27A',happy:1,headX:HEL('#7EC6F0')})}),
 port:()=>({S:ridge(130,50,495,'#B4CCE8',{soft:1,a:.8}),E:tree(700,216,.8,'g'),K:kid(690,280,60,'bear',{pose:'hold',item:HO.ball(),cl:'#7EC6F0',adult:1})+kid(610,284,46,'chick',{cl:'#FF8A80',pose:'wave'})})};
/* ===== 第 41～43、45～48、50 章主場景：故事最後一頁用的就是主場景，跟著補一輪，才不會跟前面幾頁差很多 ===== */
D.metro41={main:1,ex:()=>({
 G:tiles(288,{p:.2,a:.3,w:70,seed:411,line:'#B8BCD0',la:.5,cols:['#D8CCFA','#BFE6FA','#FFE0C0','#C8ECD8']}),
 E:SG(garl(258,16,520,16,12,['ticket','cloud'],RB,22)+garl(520,16,790,16,12,['ticket','cloud'],RB,22),'')+pst(31,214,22,'train','#4FC4AE',0,{pin:0})+pst(776,214,22,'leaf','#FFB36A',0,{pin:0})+lib('c32luggage',398,346,1),
 K:kid(250,336,56,'cat',{pose:'hold',item:HO.ticket('#FF9AB8'),cl:'#FFCB4D',happy:1})+kid(300,334,74,'bear',{pose:'hold',item:HO.cam(),cl:'#7EC6F0',adult:1})+kid(334,338,52,'chick',{cl:'#FF8A80',pose:'wave'})+kid(470,336,56,'bunny',{pose:'hold',item:HO.ticket(),cl:'#FF9AB8',happy:1})+kid(510,338,54,'puppy',{cl:'#8ED27A'})}),
 port:()=>({G:tiles(300,{p:.2,a:.3,w:70,seed:411,line:'#B8BCD0',la:.5,cols:['#D8CCFA','#BFE6FA','#FFE0C0','#C8ECD8']}),K:kid(286,326,50,'bunny',{pose:'hold',item:HO.book(),cl:'#FF9AB8',happy:1})+kid(376,328,68,'bear',{pose:'hold',item:HO.bag('#8ED2F4'),cl:'#7EC6F0',adult:1})+kid(462,328,48,'chick',{cl:'#FFCB4D',pose:'wave'})})};
D.library42={main:1,ex:()=>({
 B:dots(0,244,'star',['#FFE0A8','#FFC8D0','#C8E4F8','#D4ECC0'],{a:.8,sx:52,sy:36,r:2.8}),
 E:SG(garl(196,10,400,10,12,'book',LBW,24)+garl(400,10,604,10,12,'book',LBW,24),'')+rug(430,352,118,26,'rain')+pst(412,232,34,'book','#FF9AB8',0,{pin:0})+plantB(220,284,.7,'#7EC6F0'),
 K:kid(374,350,56,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1,look:.6})+kid(432,344,56,'bear',{cl:'#7EC6F0',pose:'sit'})+kid(486,350,54,'mouse',{cl:'#FFCB4D',pose:'sit',look:-.6})+kid(300,344,76,'lamb',{pose:'hold',item:HO.book('#FF9AB8'),cl:'#B8A4F4',adult:1,look:.8})}),
 port:()=>({B:dots(0,262,'star',['#FFE0A8','#FFC8D0','#C8E4F8','#D4ECC0'],{a:.8,sx:52,sy:36,r:2.8}),E:rug(200,366,72,17,'rain'),K:kid(120,364,50,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1,look:.6})+kid(260,366,50,'mouse',{cl:'#FFCB4D',pose:'sit',look:-.6})})};
D.clinic43={main:1,ex:()=>({
 B:dots(26,210,'plus',['#FFB8C8','#A8D8F8','#FFE08A','#B8E8C0'],{a:.65,sx:52,sy:36,r:3}),G:tiles(272,Object.assign({seed:435},CLT)),
 E:SG(garl(230,14,440,14,11,['heart','cloud'],['#FF9AB8','#FFB36A','#7EC6F0','#8ED27A'],23)+garl(440,14,650,14,11,['heart','cloud'],['#FF9AB8','#FFB36A','#7EC6F0','#8ED27A'],23),''),
 K:kid(62,302,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(106,302,50,'bunny',{cl:'#FF9AB8',pose:'sit'})+kid(200,330,74,'bear',{pose:'hold',item:HO.note('#B8E4FF'),cl:'#7EC6F0',adult:1})+kid(410,344,52,'chick',{cl:'#8ED27A',pose:'sit',arms:'clap'})+kid(470,336,74,'lamb',{cl:'#8ED2C8',adult:1,pants:'#FFFFFF',pose:'wave'})}),
 port:()=>({B:dots(26,240,'plus',['#FFB8C8','#A8D8F8','#FFE08A','#B8E8C0'],{a:.65,sx:52,sy:36,r:3}),G:tiles(280,Object.assign({seed:435},CLT)),K:kid(66,306,46,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(258,306,46,'bunny',{cl:'#FF9AB8',pose:'sit'})+kid(440,342,68,'lamb',{cl:'#8ED2C8',adult:1,pants:'#FFFFFF',pose:'wave'})})};
D.museum45={main:1,ex:()=>({
 B:MUR([[72,206,70,'#FFD8DC','half'],[228,206,64,'#D8F0E0','half'],[372,206,64,'#FFE9C0','half'],[526,206,64,'#D4EAFA','half'],[694,206,70,'#E4DAFA','half']])+wains(212,256,'#F8DCC8',{dots:['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4']}),
 E:SG(garl(130,38,400,38,9,['frame','gem'],RB,24)+garl(400,38,670,38,9,['frame','gem'],RB,24),''),
 K:kid(300,322,56,'chick',{cl:'#FF8A80',pose:'back'})+kid(338,324,56,'bunny',{pose:'hold',item:HO.book('#B8A4F4'),cl:'#8ED27A',happy:1})+kid(440,330,74,'bear',{pose:'hold',item:HO.sketch(),cl:'#7EC6F0',adult:1,look:-.6})+kid(480,334,54,'puppy',{cl:'#FFCB4D',pose:'wave'})}),
 port:()=>({B:dots(34,216,'star',['#FFD0D8','#FFE0A8','#C8E4F8','#D4ECC0'],{a:.7,sx:52,sy:36,r:2.8})+wains(216,264,'#F8DCC8',{dots:['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4']}),K:kid(180,372,66,'bear',{pose:'hold',item:HO.mag(),cl:'#7EC6F0',adult:1,look:-.6})+kid(290,374,50,'chick',{cl:'#FF8A80',pose:'wave'})})};
D.fire46={main:1,ex:()=>({
 R:[[{f:'w\\)$'},'after',dots(0,198,'star',['#FFC8B0','#FFE0A0','#C8E0F8'],{a:.8,sx:52,sy:36,r:2.8})]],
 G:tiles(264,Object.assign({seed:465},FTL)),
 E:SG(garl(-10,12,250,12,13,['helmet','star'],RB,23)+garl(250,12,550,12,13,['helmet','star'],RB,23)+garl(550,12,810,12,13,['helmet','star'],RB,23),''),
 K:kid(596,338,76,'puppy',{cl:'#FFCB4D',adult:1,pants:'#5A6AA0',pose:'wave'})+kid(558,344,54,'chick',{cl:'#8ED27A',pose:'clap'})+kid(632,344,56,'bunny',{pose:'hold',item:HO.cam(),cl:'#FF9AB8',happy:1})}),
 port:()=>({R:[[{f:'w\\)$'},'after',dots(0,214,'star',['#FFC8B0','#FFE0A0','#C8E0F8'],{a:.8,sx:52,sy:36,r:2.8})]],G:tiles(280,Object.assign({seed:465},FTL)),K:kid(150,374,70,'puppy',{cl:'#FFCB4D',adult:1,pants:'#5A6AA0',pose:'wave'})+kid(260,376,50,'bunny',{pose:'hold',item:HO.clip(),cl:'#FF9AB8',happy:1})})};
D.police47={main:1,ex:()=>({
 B:dots(46,196,'star',['#FFE08A','#B8D4FA','#FFC8D8','#C8ECC8'],{a:.75,sx:52,sy:36,r:2.8}),
 G:tiles(264,Object.assign({seed:475},FTL)),
 E:SG(garl(-20,46,190,46,11,['badge','star'],RB,22)+garl(190,46,376,46,11,['badge','star'],RB,22)+garl(424,46,590,46,11,['badge','star'],RB,22),''),
 K:kid(300,334,74,'lamb',{pose:'hold',item:HO.torch(),cl:'#B8A4F4',adult:1})+kid(340,338,54,'chick',{cl:'#FFCB4D',pose:'wave'})+kid(430,290,52,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1})+kid(232,336,56,'cat',{pose:'hold',item:HO.letter(),cl:'#8ED27A',happy:1})}),
 port:()=>({B:dots(46,212,'star',['#FFE08A','#B8D4FA','#FFC8D8','#C8ECC8'],{a:.75,sx:52,sy:36,r:2.8}),G:tiles(280,Object.assign({seed:475},FTL)),K:kid(560,304,46,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1})+kid(340,348,66,'lamb',{pose:'hold',item:HO.bag('#FFB36A'),cl:'#B8A4F4',adult:1})})};
D.pool48={main:1,ex:()=>({
 S:ridge(146,60,56,'#B4D4EC',{soft:1,a:.75})+SG(cloud(330,50,.7),''),
 R:[[{f:'wa\\)$'},'after',caus(206,330,486,LT?16:60)],[{f:'dk\\)$',l:1},'after',tiles(342,Object.assign({seed:486},PT,{w:84}))],[{f:'dk\\)$'},'after',dots(170,200,'dot',['#FFD0B0','#CDEBFA','#D8F2E0'],{a:.8,sx:40,sy:18,r:3.4})]],
 E:garl(-10,56,210,56,14,['ring','shell'],RB,22)+garl(210,56,440,56,15,['ring','shell'],RB,22)+garl(440,56,660,56,14,['ring','shell'],RB,22)+ringF(330,232,1,'#FFCB4D')+duckF(470,300,1.1)+duckF(250,310,.9)+ringF(560,320,1,'#B8A4F4')+plantB(300,188,.55,'#FFB36A')+plantB(480,188,.55,'#7EC6F0'),
 K:kid(392,191,44,'bunny',{pose:'hold',item:HO.icec(),cl:'#FF9AB8',happy:1})+kid(424,191,56,'bear',{pose:'hold',item:HO.bucket('#FF9AB8'),cl:'#FF8A6A',adult:1,pants:'#5A86C8'})+kid(228,380,58,'puppy',{cl:'#FFCB4D',pose:'stretch',happy:1})+kid(284,382,56,'chick',{cl:'#8ED27A',pose:'stretch'})+kid(340,384,76,'cat',{cl:'#7EC6F0',adult:1,pants:'#5A86C8',pose:'stretch'})}),
 port:()=>({S:ridge(134,54,56,'#B4D4EC',{soft:1,a:.75}),R:[[{f:'wa\\)$'},'after',caus(206,338,486,LT?10:34)],[{f:'dk\\)$',l:1},'after',tiles(350,Object.assign({seed:486},PT,{w:84}))]],E:duckF(560,310,1),K:kid(226,384,50,'puppy',{cl:'#FFCB4D',pose:'stretch',happy:1})+kid(326,385,48,'chick',{cl:'#8ED27A',pose:'stretch'})})};
D.home50={main:1,ex:()=>({
 B:dots(0,204,'star',['#FFD0A8','#FFC8D8','#C8E0F8','#FFE8A8'],{a:.85,sx:54,sy:38,r:2.8})+wains(208,272,'#FFCFB4',{dots:RB}),
 R:[[{b:[224,307,576,353]},'after',rug(400,330,176,30,'rain')]],
 E:SG(garl(226,8,480,8,13,'star',RB,23)+garl(480,8,810,8,13,'star',RB,23),'')+pst(556,112,44,'heart','#FF9AB8'),
 K:hold(172,356,78,'bear','clip',{cl:'#7EC6F0',adult:1,look:.7})+hold(214,362,56,'bunny','mag',{cl:'#FF9AB8',look:.7,headX:HT.cap('#5A86D8')})+hold(608,356,56,'puppy','sketch',{cl:'#FFCB4D',look:-.7})}),
 port:()=>({B:dots(0,212,'star',['#FFD0A8','#FFC8D8','#C8E0F8','#FFE8A8'],{a:.85,sx:54,sy:38,r:2.8})+wains(216,280,'#FFCFB4',{dots:RB}),K:hold(290,364,48,'bunny','mag',{cl:'#FF9AB8',look:-.7,headX:HT.cap('#5A86D8')})})};
/* ===== 第 1～11、15、25 章夜景版：這幾章的故事頁用的是這一版，也要有中景和小動物 ===== */
const NB=['#FFE08A','#FFB8D8','#B8E4FF','#C8F0B8','#D8C8FF'];
D.forest={main:1,dz:1,ex:()=>({
 E:garl(110,176,400,150,24,['bulb','leaf','bulb','acorn'],NB,26)+garl(400,150,690,176,24,['bulb','leaf','bulb','acorn'],NB,26)+lib('tent',560,332,1.1)+mush3(330,318,.8)+flies(LT?4:10,611,280,380),
 K:kid(300,344,72,'bear',{pose:'hold',item:HO.bino(),cl:'#7EC6F0',adult:1,happy:1})+kid(340,350,54,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(478,344,54,'lamb',{pose:'hold',item:HO.map(),cl:'#FF9AB8',happy:1})+kid(516,348,54,'mouse',{pose:'hold',item:HO.torch(),cl:'#8ED27A'})})};
const mush3=(x,y,k)=>at(x,y,k,SH(20,3)+R(-13,-26,26,26,'#FFF0DC',6)+P('M-28 -22Q-26 -50 0 -52Q26 -50 28 -22Q0 -14 -28 -22Z','#FF8AA8')+C(-12,-34,4,WH,OP(.85))+C(6,-42,4.6,WH,OP(.85))+C(16,-30,3.4,WH,OP(.85))+P('M-5 0V-10Q0 -17 5 -10V0Z','#B87A54')+C(9,-13,3.4,'#FFE08A'));
D.lake={main:1,dz:1,ex:()=>({
 E:fire(330,70,.8,['#FFB8D8','#FFE08A','#B8E4FF'])+fire(420,48,.55,['#C8F0B8','#FFD0F0','#FFF0B0'])+garl(243,250,480,238,24,'lant',NB,26)+garl(480,238,712,250,24,'lant',NB,26)+sailN(430,262,.8)+sailN(560,256,.6,'#FFD0E4')+at(520,384,1,E(0,2,44,9,'#FF9AB8')+E(0,1,40,7.4,'#FFD0E0'))+lib('c32basket',548,382,.9)+grass(356,396,LT?10:30,622,{c:'#2E6A6A',c2:'#5AA89A',fl:.35}),
 K:kid(300,386,60,'bunny',{pose:'hold',item:HO.torch(),cl:'#FF9AB8',happy:1})+kid(344,390,78,'bear',{pose:'hold',item:HO.cup(),cl:'#7EC6F0',adult:1})+kid(474,388,58,'cat',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(516,386,56,'puppy',{cl:'#8ED27A',pose:'sit',arms:'wave'})})};
const sailN=(x,y,k,c='#FFF0C8')=>at(x,y,k,E(0,4,26,3,'#FFE08A',OP(.35))+P('M-24 -8H24L16 4H-16Z','#A86A4A')+R(-1,-46,2,38,'#D8B48A')+P('M3 -46V-12H24Z',c)+P('M-3 -40V-12H-18Z','#FFB8C8')+C(0,-50,3,'#FFE08A'));
D.hall={main:1,dz:1,ex:()=>({
 G:tiles(270,{p:.5,a:.26,w:60,seed:33,cols:['#B8A4F4','#8E9AF0','#D8B8FF','#FFB8E0'],line:'#D8CCFF',la:.4})+rug(400,346,150,32,'star','#B8A4F4'),
 E:garl(148,72,316,72,12,['heart','star'],NB,22)+garl(316,72,484,72,12,['heart','star'],NB,22)+garl(484,72,652,72,12,['heart','star'],NB,22)+chand(236,50,.8)+chand(564,50,.8)+tableP(566,322,.95),
 K:kid(206,318,60,'mouse',{cl:'#7EC6F0',pose:'play',prop:'violin'})+kid(246,322,60,'cat',{cl:'#FFCB4D',pose:'play',prop:'flute'})+kid(306,346,64,'bunny',{cl:'#FF9AB8',skirt:'#FFD0E4',pose:'wave',happy:1,hat:'bow'})+kid(352,340,64,'bear',{pose:'hold',item:HO.starb(),cl:'#7E9AE0',happy:1})+kid(446,340,62,'puppy',{pose:'hold',item:HO.gift(),cl:'#8ED27A',happy:1,look:.6})+kid(490,346,62,'piglet',{cl:'#FFB8D8',skirt:'#FFE0F0',pose:'wave',happy:1})})};
D.museum={main:1,dz:1,ex:()=>({
 G:rug(400,344,140,26,'star','#7E8AE0'),
 E:garl(52,46,280,46,12,'gem',NB,24)+garl(280,46,520,46,12,'gem',NB,24)+garl(520,46,762,46,12,'gem',NB,24)+at(566,300,.8,SH(16,3)+R(-14,-22,28,22,'#E8ECFA',2)+R(-17,-26,34,6,WH,2)+C(0,-38,12,'#FF8A8A')+C(-9,-50,7,'#FFD95A')+C(9,-52,8,'#8ED2F4')),
 K:kid(300,344,56,'bunny',{cl:'#FF9AB8',pose:'back'})+kid(342,346,56,'chick',{pose:'hold',item:HO.sketch(),cl:'#8ED27A',happy:1})+kid(446,340,76,'bear',{cl:'#FFB36A',adult:1,pose:'wave'})+kid(490,346,56,'puppy',{pose:'hold',item:HO.mag(),cl:'#7EC6F0',happy:1})})};
D.rainbow={main:1,dz:1,ex:()=>({
 E:fire(250,54,.9,['#FFB8D8','#FFE08A','#B8E4FF'])+fire(556,60,.8,['#B8F0D8','#FFD0F0','#FFF0B0'])+garl(110,290,336,268,16,'bulb',NB,24)+garl(464,268,690,290,16,'bulb',NB,24)+[[296,322,.62,'g'],[504,322,.62,'g'],[176,326,.7,'p'],[590,332,.7,'p']].map(([x,y,k,c])=>tree(x,y,k,c)).join('')+bed(496,390,.8,56)+flies(LT?4:9,631,300,390),
 K:kid(346,370,74,'bear',{pose:'hold',item:HO.torch(),cl:'#7EC6F0',adult:1,happy:1})+kid(234,372,54,'mouse',{cl:'#8ED27A',pose:'wave'})+kid(484,370,56,'lamb',{pose:'hold',item:HO.gift('#FFD95A'),cl:'#FF9AB8',happy:1})+kid(522,374,56,'piglet',{cl:'#FFCB4D',pose:'wave'})})};
const fishS=(x,y,k,c,c2,f)=>at(x,y,k,P('M-16 0Q-6 -13 10 -7Q18 -3 18 0Q18 3 10 7Q-6 13 -16 0Z',c)+P('M-13 0L-26 -9Q-22 0 -26 9Z',c2)+P('M-2 -9Q4 -16 9 -8Z',c2)+C(10,-2,2.6,WH)+C(10.6,-2,1.5,'#2A2A4A')+L('M0 -6Q-3 0 0 6',c2,2)+E(7,3,2.4,1.4,'#FF9AB8',OP(.8)),{f});
const jelly=(x,y,k,c,c2)=>at(x,y,k,L('M-12 0q-4 9 0 16t0 14M-4 1q4 9 0 17t0 15M4 1q-4 9 0 17t0 15M12 0q4 9 0 16t0 14',c2,2.2,OP(.8))+P('M-20 2Q-22 -26 0 -26Q22 -26 20 2Q15 6 10 2Q5 6 0 2Q-5 6 -10 2Q-15 6 -20 2Z',c,OP(.92))+HI(-7,-17,5,3.4,.55)+C(-6,-7,2.2,'#3A2A5A')+C(6,-7,2.2,'#3A2A5A')+L('M-2.6 -3.4Q0 -1 2.6 -3.4','#3A2A5A',1.3)+C(-10,-3.6,2,'#FF8AA8',OP(.6))+C(10,-3.6,2,'#FF8AA8',OP(.6)));
const horse=(x,y,k,c,c2)=>at(x,y,k,L('M2 -2Q14 6 6 14Q-2 18 -3 11Q-2 7 2 10',c,5)+P('M-8 -34Q-12 -48 2 -50Q14 -50 12 -38Q20 -30 14 -14Q10 0 2 0Q-6 -4 -2 -14Q2 -24 -4 -30Z',c)+P('M-7 -44L-20 -39Q-20 -35 -7 -37Z',c)+P('M14 -30Q24 -28 20 -16Q14 -16 13 -20Z',c2)+L('M0 -26H9M1 -19H11M1 -12H9',c2,1.8)+P('M0 -50l1 -7l4 4l4 -4l0 8Z',c2)+C(-1,-43,2.6,WH)+C(-1.4,-43,1.6,'#2A2A4A')+C(3,-39,2,'#FF8AA8',OP(.6)));
D.sea={main:1,dz:1,ex:()=>({
 E:jelly(290,140,1.05,'#FFB8E0','#FFD8EE')+jelly(520,120,.85,'#C8B8FF','#E0D8FF')+jelly(474,176,.6,'#A8E8F0','#D0F6FA')+[[330,206,.7],[352,220,.6],[312,224,.6],[338,238,.55]].map(([x,y,k],i)=>fishS(x,y,k,['#FFD95A','#FFB36A','#FF9AB8','#8ED27A'][i],'#FFF0C0')).join('')+fishS(500,240,.95,'#B8A4F4','#E0D4FF',1)+horse(286,318,.9,'#FFCB5A','#FF9A5A')+horse(552,318,.85,'#FF9AC0','#FFD0E4')+at(400,352,1,E(0,3,64,10,'#1E6A7A',OP(.35))+[[-44,-2,'#FF9AB8'],[-22,2,'#FFD95A'],[22,2,'#8ED2F4'],[44,-2,'#B8A4F4']].map(([a,b,c])=>P(starD(a,b,7),c)).join('')+P('M-12 0Q-14 -14 0 -16Q14 -14 12 0Z','#FFE0EC')+L('M-6 -1L-3 -14M0 0V-15M6 -1L3 -14','#FFB0C8',1.4)+C(0,-3,4,WH))+[[300,96],[312,78],[486,90],[500,70],[430,130],[360,160],[446,250]].map(([x,y],i)=>`<circle cx="${n(X(x))}" cy="${n(Y(y))}" r="${n((2.6+i%3)*U)}" fill="none" stroke="#D8F6FF" stroke-width="${n(1.3*U)}" opacity=".7"/>`).join('')+garl(330,262,470,262,16,'fish',['#FF9AB8','#FFD95A','#8ED27A','#FFB36A'],24,.9)})};
D.cloud={main:1,dz:1,ex:()=>({
 E:garl(186,196,400,170,30,['cloud','star'],NB,26)+garl(400,170,622,178,30,['cloud','star'],NB,26)+hotair(330,120,.8,'#FFB36A','#FFE8B0')+at(474,352,1,L('M-26 0Q-26 -34 0 -34Q26 -34 26 0','#FF9AB8',5)+L('M-21 0Q-21 -28 0 -28Q21 -28 21 0','#FFE08A',5)+L('M-16 0Q-16 -22 0 -22Q16 -22 16 0','#8ED2F4',5)+C(-24,-1,7,WH)+C(-16,1,6,WH)+C(24,-1,7,WH)+C(16,1,6,WH)),
 K:kid(330,348,60,'bunny',{cl:'#FF9AB8',happy:1,pose:'wave'})+kid(376,342,76,'lamb',{pose:'hold',item:HO.starb(),cl:'#B8A4F4',adult:1,happy:1})+kid(420,348,58,'chick',{cl:'#7EC6F0',pose:'clap'})+kid(530,352,58,'mouse',{cl:'#FFCB4D',pose:'wave',happy:1})})};
const scarf=(c)=>P('M32 58Q50 67 68 58V65Q50 74 32 65Z',c)+P('M60 63L68 82H60L55 66Z',c);
D.ice={main:1,dz:1,ex:()=>({
 E:garl(118,250,296,312,16,'snow',NB,24)+garl(520,316,700,250,16,'snow',NB,24)+lib('sled',556,356,1.3)+lib('snowman',470,318,1)+lib('c32cocoa',330,362,.9)+[[250,300],[330,290],[448,284],[540,296],[400,380],[480,372]].map(([x,y])=>P(starD(X(x),Y(y),3.4*U,.3),WH,OP(.8))).join(''),
 K:kid(270,350,74,'bear',{cl:'#7EC6F0',adult:1,happy:1,headX:scarf('#FF8A8A')})+kid(312,354,56,'bunny',{cl:'#FF9AB8',happy:1,headX:scarf('#FFD95A')})+kid(500,350,56,'puppy',{cl:'#FFCB4D',pose:'wave',headX:scarf('#7ED0A0')})})};
D.candy={main:1,dz:1,ex:()=>{A.night=1;const r=D.d27_9.ex();A.night=0;return {
 R:[[{f:'ca\\d+h1\\)'},'before',ridge(250,96,91,'#B070C8',{soft:1,a:.7})+ridge(256,70,92,'#8E68C8',{soft:1,a:.75,w:90})]],
 E:fire(300,90,.8,['#FFB8D8','#FFE08A','#B8E4FF'])+fire(520,70,.7,['#C8F0B8','#FFD0F0','#FFF0B0'])+fire(410,50,.5,['#FFE08A','#D8C8FF','#FFB8A8'])+r.E+garl(140,250,400,232,20,'candy',NB,26)+garl(400,232,660,250,20,'candy',NB,26),K:r.K}}};
const bub=C(50,35,29,'#D8F0FF',OP(.2))+`<circle cx="50" cy="35" r="29" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity=".85"/>`+L('M31 22Q36 13 45 11',WH,3,OP(.8));
D.space={main:1,dz:1,ex:()=>({
 E:[[330,120,20,'#FFB36A','#FFD8A0'],[470,84,13,'#7ED0C0','#C8F4E8']].map(([x,y,q,c,c2])=>at(x,y,1,C(0,0,q,c)+E(-q*.3,-q*.35,q*.42,q*.26,c2,OP(.8))+C(q*.4,q*.3,q*.18,dk(c),OP(.5))+C(-q*.2,q*.5,q*.13,dk(c),OP(.5)))).join('')+at(330,120,1,E(0,2,34,8,'none',' stroke="#FFE8C0" stroke-width="3" opacity=".75" transform="rotate(-14)"'))+garl(108,222,400,206,26,'star',NB,26)+garl(400,206,690,222,26,'star',NB,26)+lib('rocket',560,336,1.25)+[[300,366],[440,372],[520,364]].map(([x,y],i)=>at(x,y,1,E(0,0,16,4,'#5A4A9A',OP(.8))+E(0,-1,11,2.6,'#3A2E70',OP(.8)))).join(''),
 K:kid(300,350,60,'bunny',{pose:'hold',item:HO.cam(),cl:'#FF9AB8',happy:1,headX:bub})+kid(346,346,78,'bear',{pose:'hold',item:HO.starb(),cl:'#FFFFFF',pants:'#D8E0F4',adult:1,headX:bub})+kid(468,350,58,'chick',{cl:'#7EC6F0',pose:'wave',headX:bub})+kid(510,354,58,'mouse',{pose:'hold',item:HO.map(),cl:'#FFCB4D',happy:1,headX:bub})})};
D.street={main:1,dz:1,ex:()=>({
 E:fire(330,70,.7,['#FFB8D8','#FFE08A','#B8E4FF'])+fire(500,60,.6,['#C8F0B8','#FFD0F0','#FFF0B0'])+garl(146,120,400,112,34,'bulb',NB,24)+garl(400,112,656,120,34,'bulb',NB,24)+garl(176,176,400,170,26,['bread','letter'],NB,24,.9)+garl(400,170,628,176,26,['bread','letter'],NB,24,.9),
 K:kid(268,288,40,'bunny',{pose:'hold',item:HO.bread(),cl:'#FF9AB8',happy:1})+kid(214,302,60,'bear',{pose:'hold',item:HO.bag('#F0C890'),cl:'#7EC6F0',adult:1,happy:1})+kid(552,290,40,'chick',{cl:'#FFCB4D',pose:'wave'})+kid(604,304,60,'cat',{pose:'hold',item:HO.letter(),cl:'#8ED27A',adult:1})+kid(636,312,46,'puppy',{cl:'#FF9AB8',happy:1})})};
D.school15={main:1,ex:()=>({
 E:garl(262,236,430,212,18,'plane',NB,24)+garl(430,212,690,240,20,'plane',NB,24)+lib('telescope',500,336,1.2)+lib('c32basket',330,366,.9)+grass(300,392,LT?10:34,651,{c:'#4A5AA8',c2:'#8E9AE0',fl:.3})+flies(LT?4:9,652,280,380),
 K:kid(300,354,58,'bunny',{pose:'hold',item:HO.book(),cl:'#FF9AB8',happy:1})+kid(352,350,58,'puppy',{cl:'#8ED27A',pose:'wave'})+kid(466,344,76,'bear',{pose:'hold',item:HO.torch(),cl:'#7EC6F0',adult:1,happy:1})+kid(540,350,56,'chick',{pose:'hold',item:HO.map(),cl:'#FFCB4D',happy:1})})};
D.town={main:1,ex:()=>({
 S:fire(330,60,.6,['#FFB8D8','#FFE08A','#B8E4FF'])+fire(470,50,.5,['#C8F0B8','#FFD0F0','#FFF0B0']),
 E:garl(306,152,494,152,18,'bulb',NB,24),
 K:kid(350,290,46,'bunny',{pose:'hold',item:HO.letter(),cl:'#FF9AB8',happy:1})+kid(444,292,62,'bear',{pose:'hold',item:HO.bag('#8ED2C8'),cl:'#7EC6F0',adult:1})+kid(574,292,46,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(230,292,46,'cat',{pose:'hold',item:HO.book('#FFB36A'),cl:'#8ED27A',happy:1})})};
/* ===== 第 1～16 章闖關主場景（第 3、9、14 章在 s4）：中景小動物做跟那一章有關的事 ===== */
D.d27_1={main:1,dz:1,ex:()=>({   // 星光森林：看地圖探險、採蘑菇、看小鳥
 R:[[{f:'fo\\d+gr\\)'},'before',trow(286,11,.42,'gdgy',{a:.75,st:62})]],
 E:signB(322,322,.9,P('M-8 -35H4V-39L11 -33L4 -27V-31H-8Z','#8ED27A'))+lib('log',420,318,.9)+bird2(410,300,.8,'#7EC6F0')+bird2(434,302,.7,'#FFB36A',1)+mush3(478,314,.5)+bfly(372,300,.9,'#FFB36A','#FFE0A8')+grass(306,392,LT?8:30,11,{fl:.35,no:[[330,500,300,400]]}),
 K:hold(296,352,76,'bear','map',{cl:'#7EC6F0',adult:1,headX:HT.safari()})+hold(340,352,56,'puppy','bino',{cl:'#FFCB4D',look:.7})+hold(486,352,56,'mouse','basket',{cl:'#8ED27A'},['#FF8AA8','#FFF0DC','#FF8AA8'])+hold(524,350,56,'lamb','mag',{cl:'#FF9AB8',look:-.7})+ani('🐰',238,384,58)+ani('🦔',562,392,52,{f:1})+at(632,348,1,SH(20,3)+P('M-17 0Q-18 -14 -14 -18H14Q18 -14 17 0Q0 5 -17 0Z','#A8744A')+E(0,-18,14,5,'#E8B884')+E(0,-18,9,3,'none',' stroke="#C88A54" stroke-width="1.4"')+E(0,-18,4,1.4,'none',' stroke="#C88A54" stroke-width="1.2"'))+ani('🐿️',632,333,54,{f:1})}),
 port:()=>({R:[[{f:'fo\\d+gr\\)'},'before',trow(286,11,.42,'gdgy',{a:.75,st:62})]],E:signB(262,326,.8,P('M-8 -35H4V-39L11 -33L4 -27V-31H-8Z','#8ED27A')),K:hold(330,336,52,'puppy','bino',{cl:'#FFCB4D',look:.7})+hold(372,332,68,'bear','map',{cl:'#7EC6F0',adult:1,headX:HT.safari()})+ani('🐰',290,378,48)})};
D.d27_2={main:1,dz:1,ex:()=>({   // 月亮湖：畫湖景、餵鴨子、野餐
 R:[[{f:'lk\\d+h1\\)'},'before',ridge(214,52,21,'#A8CCE8',{soft:1,a:.75})+trow(208,22,.32,'gdgp',{a:.85,st:70})]],
 E:sailN(470,262,.7,'#FFFFFF')+sailN(560,258,.5,'#FFE0EC')+dfly(330,250,.8)+dfly(548,300,.7,'#B8A4F4')+picnic(300,390,.9)+lib('c32basket',330,386,.85)+easelP(520,386,.92,'boat')+bed(420,396,.7,60)+[[372,346],[384,350],[396,346]].map(([a,b])=>C(X(a),Y(b),1.6*U,'#FFE8B8')).join(''),
 K:kid(282,390,50,'cat',{cl:'#FFCB4D',pose:'sit',happy:1,arms:'wave'})+hold(368,388,56,'bunny','basket',{cl:'#FF9AB8'},['#F6D29A','#FFE8C0','#F6D29A'])+hold(408,390,76,'bear','bread',{cl:'#7EC6F0',adult:1,headX:HT.straw()})+kid(558,390,58,'lamb',{cl:'#8ED27A',pose:'paint',prop:'brush',look:-1,headX:HT.leaf()})}),
 port:()=>({R:[[{f:'lk\\d+h1\\)'},'before',ridge(214,52,21,'#A8CCE8',{soft:1,a:.75})]],E:easelP(256,384,.8,'boat')+sailN(420,262,.6,'#FFFFFF'),K:kid(290,386,50,'lamb',{cl:'#8ED27A',pose:'paint',prop:'brush',look:-1})+hold(338,386,50,'bunny','basket',{cl:'#FF9AB8'},['#F6D29A','#FFE8C0','#F6D29A'])})};
D.d27_4={main:1,dz:1,ex:()=>({   // 魔法博物館：聽導覽、畫畫、放大鏡看展品
 G:tiles(272,{p:.4,a:.32,w:60,seed:44,cols:['#FFE0B0','#FFD0C0','#E8D8FF','#CFE6FA'],line:'#FFF0D4',la:.45})+rug(410,346,150,28,'star','#FFB8A8'),
 E:SG(garl(60,48,290,48,10,'gem',['#8ED2F4','#FF9AB8','#FFD95A','#B8A4F4'],25)+garl(290,48,530,48,10,'gem',['#8ED2F4','#FF9AB8','#FFD95A','#B8A4F4'],25)+garl(530,48,740,48,10,'gem',['#8ED2F4','#FF9AB8','#FFD95A','#B8A4F4'],25),'')+at(446,302,.8,SH(16,3)+R(-14,-24,28,24,'#FFFDF8',2)+R(-17,-28,34,6,WH,2)+P('M-9 -28Q-9 -44 0 -44Q9 -44 9 -28Z','#8ED2C8')+L('M-9 -36q-6 0 -5 5M9 -36q6 0 5 5','#5AB0A4',2.4)+P(starD(0,-36,4),'#FFE08A')),
 K:hold(334,348,78,'lamb','paddle',{cl:'#B8A4F4',adult:1,pants:'#5A6AA0'},'#FFB36A')+hold(384,350,56,'bunny','sketch',{cl:'#FF9AB8',look:.6})+hold(480,348,56,'chick','mag',{cl:'#8ED27A',look:-.9})+hold(526,350,56,'puppy','cam',{cl:'#7EC6F0',look:-.6})+ani('🐱',300,386,46,{keep:1})}),
 port:()=>({G:rug(330,350,100,22,'star','#FFB8A8'),K:hold(280,352,70,'lamb','paddle',{cl:'#B8A4F4',adult:1,pants:'#5A6AA0'},'#FFB36A')+hold(334,354,50,'bunny','sketch',{cl:'#FF9AB8',look:-.6})})};
const ropeK=(x,y,h,kd,cl)=>kid(x,y,h,kd,{cl,pose:'hold',happy:1,item:HO.rope()});
D.d27_5={main:1,dz:1,ex:()=>({   // 彩虹城堡：坐蹺蹺板、跳繩、畫彩虹、放風箏
 R:[[{f:'rb\\d+h1\\)'},'before',ridge(280,56,51,'#B8D4F0',{soft:1,a:.8})],[{f:'rb\\d+h2\\)'},'before',trow(304,52,.42,'pgpgy',{a:.95,st:88})]],
 E:hedge(308,53,.42,'#7FCB72',{f:LT?0:16})+flyk(664,214,1.1,'#FF9AB8','#FFE08A',150)+easelP(330,356,.95,'rain')+at(360,360,1,R(-6,-9,12,9,'#FF8A8A',2)+E(0,-9,6,1.8,'#FFC0C0'))+bed(470,398,.7,60)+grass(318,396,LT?8:26,55,{fl:.4,no:[[350,470,300,400]]}),
 K:kid(126,347,40,'chick',{cl:'#FF9AB8',pose:'sit',happy:1,look:.8})+kid(174,333,40,'mouse',{cl:'#8ED27A',pose:'sit',happy:1,look:-.8,arms:'wave'})+kid(296,358,58,'cat',{cl:'#FFCB4D',pose:'paint',prop:'brush',look:.8,hat:'beret'})+ropeK(486,354,58,'bunny','#7EC6F0')+kid(540,350,76,'bear',{cl:'#B8A4F4',adult:1,happy:1,pose:'clap'})+kid(610,362,56,'puppy',{cl:'#FF8A80',pose:'hold',happy:1,look:.8,item:L('M4 -2L52 -108',WH,1.1,OP(.85))})+ani('🐰',378,390,52)}),
 port:()=>({R:[[{f:'rb\\d+h2\\)'},'before',trow(304,52,.42,'pgpgy',{a:.95,st:88})]],E:easelP(248,362,.8,'rain'),K:kid(282,364,50,'cat',{cl:'#FFCB4D',pose:'paint',prop:'brush',look:-.8,hat:'beret'})+ropeK(344,362,50,'bunny','#7EC6F0')})};
D.d27_6={main:1,dz:1,ex:()=>({   // 海底王國：潛水拍照、撿海底的垃圾、海馬和水母
 R:[[{f:'se\\d+sd\\)'},'before',ridge(296,58,61,'#2E9ADC',{soft:1,a:.45})+[[250,292,.8],[560,294,.7],[330,293,.55]].map(([x,y,k])=>at(x,y,k,P('M-16 0Q-18 -22 -9 -34M-4 0Q-8 -30 2 -46M8 0Q4 -20 14 -32','none',' stroke="#2FA890" stroke-width="5" stroke-linecap="round" opacity=".7"'))).join('')]],
 E:jelly(290,140,1.05,'#FFB8E0','#FFD8EE')+jelly(540,118,.85,'#D0C0FF','#E8DCFF')+[[330,206,.7],[352,220,.6],[312,224,.6],[338,238,.55]].map(([x,y,k],i)=>fishS(x,y,k,['#FFD95A','#FFB36A','#FF9AB8','#8ED27A'][i],'#FFF0C0')).join('')+fishS(500,240,.95,'#B8A4F4','#E0D4FF',1)+horse(284,318,.9,'#FFCB5A','#FF9A5A')+horse(556,320,.8,'#FF9AC0','#FFD0E4')+SG(garl(300,6,500,6,14,'shell',['#FFB8D8','#FFE08A','#B8F0E0','#D8C8FF'],26),'')+at(400,362,1,[[-34,-2,'#FF9AB8'],[34,-2,'#B8A4F4'],[-18,3,'#FFD95A'],[18,3,'#8ED2F4']].map(([a,b,c])=>P(starD(a,b,6),c)).join('')+P('M-11 0Q-13 -13 0 -15Q13 -13 11 0Z','#FFE0EC')+L('M-6 -1L-3 -13M0 0V-14M6 -1L3 -13','#FFB0C8',1.4))+[[322,300],[330,284],[458,296],[466,282],[430,130],[360,160]].map(([x,y],i)=>`<circle cx="${n(X(x))}" cy="${n(Y(y))}" r="${n((2.4+i%3)*U)}" fill="none" stroke="#E8FAFF" stroke-width="${n(1.3*U)}" opacity=".85"/>`).join(''),
 K:hold(338,350,60,'puppy','cam',{cl:'#FFB36A',look:.8,headX:bub})+hold(462,350,60,'bunny','bag',{cl:'#FF9AB8',look:-.8,headX:bub},'#8ED27A')}),
 port:()=>({E:jelly(270,196,.8,'#FFB8E0','#FFD8EE')+fishS(360,232,.8,'#FFD95A','#FFF0C0')+horse(250,340,.8,'#FFCB5A','#FF9A5A'),K:hold(330,352,54,'puppy','cam',{cl:'#FFB36A',look:.8,headX:bub})})};
D.d27_7={main:1,dz:1,ex:()=>({   // 雲朵天空城：捏雲朵、替雲朵畫顏色、射紙飛機、在雲上跳
 E:SG(mob([[300,26,'cloud','#FFFFFF',1.2],[352,46,'star','#FFD95A'],[446,40,'cloud','#FFE0EC',1.2],[500,24,'star','#FF9AB8']]),'')+at(474,350,1,L('M-26 0Q-26 -34 0 -34Q26 -34 26 0','#FF9AB8',5)+L('M-21 0Q-21 -28 0 -28Q21 -28 21 0','#FFE08A',5)+L('M-16 0Q-16 -22 0 -22Q16 -22 16 0','#8ED2F4',5)+C(-24,-1,7,WH)+C(-16,1,6,WH)+C(24,-1,7,WH)+C(16,1,6,WH))+at(596,268,1.2,HANG.plane('#FF9AB8'))+at(640,240,.9,HANG.plane('#8ED2F4'))+birds(560,230,.9,'#8A9AD8'),
 K:hold(326,350,58,'bunny','cloudp',{cl:'#FF9AB8'})+kid(372,346,78,'lamb',{cl:'#B8A4F4',adult:1,happy:1,pose:'paint',prop:'brush'})+kid(420,344,56,'chick',{cl:'#7EC6F0',pose:'stretch',happy:1})+hold(534,350,58,'mouse','plane',{cl:'#FFCB4D',look:.8})}),
 port:()=>({E:at(300,262,1.1,HANG.plane('#FF9AB8')),K:hold(284,356,52,'bunny','cloudp',{cl:'#FF9AB8'})+hold(340,358,52,'mouse','plane',{cl:'#FFCB4D',look:.8})})};
// 雪地小燈籠（取代原本變淡以後像半顆蛋的冰燈）
const lantS=(x,y,k)=>at(x,y,k,C(0,-17,20,'#FFE9A0',OP(.35))+SH(12,2.4)+R(-9,-4,18,4,'#7A8AC0',1.6)+R(-8,-25,16,21,'#8FA0D4',3)+R(-5.6,-22.6,11.2,16.4,'#FFF3B8',2)+P('M0 -19Q4.4 -13 0 -8.4Q-4.4 -13 0 -19Z','#FFB23E')+P('M-10 -25H10L6 -31H-6Z','#7A8AC0')+E(0,-31,6,2,WH)+E(-6,-25.4,5,1.8,WH)+L('M-4 -31Q0 -38 4 -31','#7A8AC0',1.8));
D.d27_8={main:1,dz:1,ex:()=>({   // 冰雪城堡：堆雪人、滑雪橇、丟雪球
 R:[[{f:'ic\\d+s2\\)'},'before',[[250,.5],[286,.62],[330,.46],[500,.56],[540,.7],[576,.5]].map(([x,k])=>pine(x,284,k,'#6AAE9A',{snow:1,sh:0})).join('')]],
 E:garl(150,262,300,300,12,'snow',['#FFFFFF','#D8F2FF','#B8E4FF'],24)+garl(500,300,664,262,12,'snow',['#FFFFFF','#D8F2FF','#B8E4FF'],24)+at(290,358,1,SH(18,3)+C(0,-10,13,WH)+C(0,-28,9,WH)+E(3,-6,9,6,'#D4E8F8',OP(.6))+C(-3,-30,1.3,'#3A3A5A')+C(3,-30,1.3,'#3A3A5A')+P('M0 -28L8 -26L0 -25Z','#FF9A4A')+L('M-12 -14L-22 -22M12 -14L22 -22','#A8744A',2))+pileS(556,356,.9)+[[250,300],[448,300],[400,384],[480,340]].map(([x,y])=>P(starD(X(x),Y(y),3.4*U,.3),WH,OP(.9))).join(''),
 K:ani('🐧',378,352,60)+ani('🐧',440,356,48,{f:1})+lantS(196,372,1)+lantS(604,374,1)+hold(246,356,76,'bear','shovel',{cl:'#7EC6F0',adult:1,headX:HT.beanie('#FF8A8A')+scarf('#FF8A8A')})+hold(326,364,54,'bunny','snow',{cl:'#FF9AB8',look:-.7,headX:scarf('#FFD95A')})+kid(502,378,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,arms:'wave',headX:HT.beanie('#5AB4A0')})+kid(546,346,56,'mouse',{cl:'#B8A4F4',pose:'push',look:-.8,happy:1,headX:HT.beanie('#8A9AE8')})}),
 port:()=>({E:at(290,358,.9,SH(18,3)+C(0,-10,13,WH)+C(0,-28,9,WH)+C(-3,-30,1.3,'#3A3A5A')+C(3,-30,1.3,'#3A3A5A')+P('M0 -28L8 -26L0 -25Z','#FF9A4A')+L('M-12 -14L-22 -22M12 -14L22 -22','#A8744A',2)),K:ani('🐧',400,330,46)+hold(248,360,50,'bunny','snow',{cl:'#FF9AB8',look:.7,headX:scarf('#FFD95A')})+hold(336,360,66,'bear','shovel',{cl:'#7EC6F0',adult:1,headX:HT.beanie('#FF8A8A')})})};
D.d27_10={main:1,dz:1,ex:()=>({   // 星空神殿：捕星星、看望遠鏡、對照星圖
 E:constel(150,106,1.1,[[-34,8],[-16,-12],[6,-4],[24,-20],[36,2]],'#FFF6C8')+constel(676,150,1,[[-28,-14],[-8,2],[14,-6],[8,-28],[30,-34]],'#FFF6C8')+constel(330,146,1,[[-30,14],[-10,-8],[10,8],[28,-12]],'#FFF6C8')+[[372,276,6],[410,262,5],[392,292,4]].map(([x,y,r])=>P(starD(X(x),Y(y),r*U),'#FFE27A')).join('')+rug(404,352,130,20,'star','#C8B8FF')+lib('c32crystal',350,320,.6),
 K:hold(306,354,78,'bear','map',{cl:'#FFFFFF',pants:'#D8E0F4',adult:1,headX:bub})+hold(356,356,58,'chick','net',{cl:'#7EC6F0',look:.6,headX:bub})+hold(466,352,58,'bunny','sketch',{cl:'#FF9AB8',look:.9,headX:bub})+hold(552,356,58,'mouse','starb',{cl:'#FFCB4D',headX:bub})}),
 port:()=>({E:constel(330,186,1,[[-34,8],[-16,-12],[6,-4],[24,-20],[36,2]],'#FFF6C8'),K:hold(280,356,68,'bear','map',{cl:'#FFFFFF',pants:'#D8E0F4',adult:1,headX:bub})+hold(334,358,50,'chick','net',{cl:'#7EC6F0',headX:bub})})};
D.d27_11={main:1,dz:1,ex:()=>({   // 小小職人街：麵包師傅、郵差、畫家（都在人行道，馬路空著）
 R:[[{f:'ast\\d+sw\\)'},'before',city(262,52,111,'#D8C4E0',{a:.55,wc:'#FFF0C8'})]],
 E:at(176,246,1,L('M0 -30H18','#8A6A4A',2.4)+T(12,-30,1.2,HANG.bread('#E8A050')))+at(626,246,1,L('M0 -30H-18','#8A6A4A',2.4)+T(-12,-30,1.2,HANG.letter('#FF7A7A')))+easelP(286,392,.92,'house')+bird2(420,384,.7,'#FFB36A')+bird2(446,390,.65,'#7EC6F0',1),
 K:hold(150,350,74,'bear','bread',{cl:'#FFFFFF',adult:1,pants:'#7A8AB8',headX:HT.chef()})+hold(190,372,54,'bunny','bag',{cl:'#FF9AB8',look:-.8},'#F0C890')+kid(326,394,58,'cat',{cl:'#B8A4F4',pose:'paint',prop:'brush',look:-.9,hat:'beret'})+hold(626,364,76,'puppy','letter',{cl:'#6ABF8A',adult:1,pants:'#4A6A8A',headX:HT.cap('#4FA878')})+kid(582,390,54,'mouse',{cl:'#FFCB4D',pose:'wave',happy:1,look:.8})+ani('🐱',100,356,46)}),
 port:()=>({E:easelP(246,392,.8,'house'),K:kid(284,394,50,'cat',{cl:'#B8A4F4',pose:'paint',prop:'brush',look:-.9,hat:'beret'})+hold(338,394,66,'bear','bread',{cl:'#FFFFFF',adult:1,pants:'#7A8AB8',headX:HT.chef()})})};
D.taiwan={main:1,dz:1,ex:()=>({   // 台灣環島：排隊買票（白色圍籬後面，離鐵軌遠）、插秧、燈塔拍照
 R:[[{f:'atw\\d+m2\\)'},'before',ridge(196,58,121,'#7AB4DC',{soft:1,a:.6})]],
 E:fence(383,.62,'#FFFFFF',{})+boothT(132,396,.92)+hotair(560,70,.7,'#FFB36A','#FFF0C0')+[[70,296],[96,298],[150,300],[176,304],[204,308],[52,318],[118,320],[190,326]].map(([x,y])=>at(x,y,.7,L('M-3 0Q-4 -6 -6 -8M0 0V-10M3 0Q4 -6 6 -8','#4FA858',2))).join(''),
 K:hold(116,306,40,'cat','plant',{cl:'#FFCB4D',headX:HT.straw()})+hold(168,312,50,'bear','basket',{cl:'#7EC6F0',adult:1,headX:HT.straw()},['#8ED27A','#6CC07A','#8ED27A'])+hold(680,232,34,'lamb','cam',{cl:'#FF9AB8'})+hold(178,398,54,'bunny','ticket',{cl:'#FF9AB8',look:-.8})+hold(214,398,72,'puppy','ticket',{cl:'#8ED27A',adult:1,look:-.8},'#8ED2F4')+hold(252,398,54,'mouse','bag',{cl:'#FFCB4D',look:-.8})+hold(540,398,54,'chick','flagS',{cl:'#7EC6F0'},'#FF9AB8')+hold(584,398,72,'lamb','cam',{cl:'#B8A4F4',adult:1,look:-.8})}),
 port:()=>({E:fence(383,.62,'#FFFFFF',{})+boothT(250,398,.8),K:hold(288,398,48,'bunny','ticket',{cl:'#FF9AB8',look:-.8})+hold(326,398,62,'puppy','ticket',{cl:'#8ED27A',adult:1,look:-.8},'#8ED2F4')})};
D.world13={main:1,ex:()=>({   // 環遊世界：看地圖、拍照、拿機票、搖小旗
 R:[[{f:'w\\d+sea\\)'},'before',ridge(258,34,131,'#B8A0E0',{soft:1,a:.45})]],
 E:grass(334,396,LT?8:30,133,{fl:.4,no:[[200,330,330,400]]})+fence(337,.42,'#FFFFFF',{a:.95})+at(560,120,1.1,HANG.plane('#FFFFFF')),
 K:hold(170,372,56,'mouse','flagS',{cl:'#8ED27A'},'#7EC6F0')+hold(352,372,58,'bunny','map',{cl:'#FF9AB8',headX:HT.straw()})+hold(446,372,78,'bear','bino',{cl:'#7EC6F0',adult:1,look:.6,headX:HT.safari()})+hold(484,376,56,'puppy','cam',{cl:'#FFCB4D',look:.7})+hold(588,376,56,'chick','ticket',{cl:'#FF8A80'})}),
 port:()=>({K:hold(300,362,50,'bunny','map',{cl:'#FF9AB8'})+hold(170,366,50,'puppy','cam',{cl:'#FFCB4D',look:.7})})};
D.d27_15={main:1,ex:()=>({   // 天空學校的操場：跳繩、跳格子、傳球、老師吹哨子
 R:[[{f:'s\\d+h2\\)'},'before',ridge(252,46,151,'#B8D4F0',{soft:1,a:.75})],[{f:'s\\d+hl\\)'},'before',trow(272,152,.42,'gpgyg',{a:.95,st:74})]],
 E:[[330,150,1.2,3],[392,112,1,4],[470,160,1.1,1],[556,196,.9,2]].map(([x,y,k,i])=>at(x,y,k,HANG.plane(RB[i]))+L(`M${n(X(x-14))} ${n(Y(y+7))}q${n(-14*U)} ${n(8*U)} ${n(-30*U)} ${n(2*U)}`,WH,1.4*U,' stroke-dasharray="4 5" opacity=".8"')).join('')+at(662,150,1.1,HANG.kite('#FF9AB8'))+at(620,176,.9,HANG.kite('#7EC6F0'))+grass(296,392,LT?8:26,153,{fl:.35,no:[[360,470,340,400],[210,300,300,400]]}),
 K:ropeK(330,350,58,'bunny','#FF9AB8')+kid(412,360,56,'puppy',{cl:'#FFCB4D',pose:'stretch',happy:1})+hold(496,350,56,'chick','ball',{cl:'#8ED27A',look:.8})+hold(562,346,78,'bear','whist',{cl:'#7EC6F0',adult:1,headX:HT.cap('#5A86D8')})+kid(606,362,56,'mouse',{cl:'#B8A4F4',pose:'wave',happy:1,look:-.8})}),
 port:()=>({R:[[{f:'s\\d+hl\\)'},'before',trow(272,152,.42,'gpgyg',{a:.95,st:74})]],K:ropeK(120,340,50,'bunny','#FF9AB8')+hold(240,342,66,'bear','whist',{cl:'#7EC6F0',adult:1,headX:HT.cap('#5A86D8')})+hold(330,356,48,'chick','ball',{cl:'#8ED27A'})})};
D.dino={main:1,dz:1,ex:()=>({   // 恐龍谷：刷化石、量腳印、照顧恐龍蛋和恐龍寶寶
 R:[[{f:'bdn\\d+h1\\)'},'before',ridge(270,48,161,'#C88AB0',{soft:1,a:.5})]],
 E:dinoB(120,352,.95)+dinoB(612,352,.8,'#8ED2F4',1)+foss(462,362,.9,'foot')+foss(352,384,.8,'bone')+grass(306,392,LT?6:22,163,{c:'#7A9A4A',c2:'#C8D88A',fl:.3,no:[[340,510,300,400]]}),
 K:hold(212,372,56,'puppy','egg',{cl:'#FFCB4D',look:-.8,headX:HT.safari()})+hold(326,350,58,'bunny','brushS',{cl:'#FF9AB8',look:.7,headX:HT.safari('#F0C890')})+hold(370,352,78,'bear','ruler',{cl:'#7EC6F0',adult:1,look:.7,headX:HT.safari()})+hold(504,356,56,'mouse','mag',{cl:'#8ED27A',look:-.8,headX:HT.safari('#F0C890')})+hold(556,352,56,'lamb','sketch',{cl:'#B8A4F4',look:.8})}),
 port:()=>({E:dinoB(252,358,.85),K:hold(300,360,50,'bunny','brushS',{cl:'#FF9AB8',look:-.7,headX:HT.safari('#F0C890')})+hold(346,360,66,'bear','ruler',{cl:'#7EC6F0',adult:1,look:-.7,headX:HT.safari()})})};
/* ===== 第 17～28 章闖關主場景 ===== */
D.traffic17={main:1,ex:()=>({   // 交通小城市：導護老師帶過馬路，大家在人行道等（馬路、斑馬線空著）
 R:[[{f:'t\\d+mt\\)'},'before',city(150,60,171,'#B8CCEA',{a:.6,wc:'#FFF6D8'})]],
 E:tree(148,262,.62,'g')+tree(716,262,.62,'p')+bed(52,352,.8,64)+bed(752,346,.8,64)+plantB(300,398,.6,'#FFB36A'),
 K:kid(66,266,48,'bear',{cl:'#8ED27A',pose:'sit',happy:1})+hold(100,262,44,'mouse','book',{cl:'#FF9AB8'},'#FFD95A')+hold(166,386,78,'lamb','paddle',{cl:'#FFB03A',adult:1,pants:'#5A6AA0',headX:HT.cap('#FFB03A')},'#4FBE7A')+kid(206,390,56,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})+hold(242,392,56,'chick','bag',{cl:'#7EC6F0'},'#FF9AB8')+hold(560,388,76,'puppy','bag',{cl:'#B8A4F4',adult:1,look:-.7},'#8ED27A')+kid(602,392,56,'mouse',{cl:'#FFCB4D',happy:1,look:-.7,pose:'wave'})}),
 port:()=>({K:hold(110,374,66,'lamb','paddle',{cl:'#FFB03A',adult:1,pants:'#5A6AA0',headX:HT.cap('#FFB03A')},'#4FBE7A')+kid(210,378,48,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})})};
D.farm={main:1,dz:1,ex:()=>({   // 開心農場：拔蘿蔔、撿雞蛋、擠牛奶、澆水
 R:[[{f:'bfm\\d+h1\\)'},'before',ridge(240,56,181,'#9AD0A8',{soft:1,a:.6})+trow(232,182,.34,'gdgy',{a:.8,st:96})]],
 E:hen(372,344,.9)+hen(396,360,.85,'#F6D8A8')+hen(338,374,.8,'#FFE8C0')+[[352,362],[366,372],[384,376]].map(([a,b])=>C(X(a),Y(b),1.5*U,'#FFE08A')).join('')+grass(320,394,LT?6:20,183,{fl:.5,no:[[60,270,340,400],[330,470,300,400]]}),
 K:hold(120,362,56,'bunny','carrot',{cl:'#FF9AB8',headX:HT.straw()})+hold(178,366,54,'mouse','basket',{cl:'#8ED27A'},['#FF9A4A','#FF9A4A','#8ED27A'])+hold(312,352,78,'bear','eggs',{cl:'#7EC6F0',adult:1,look:.7,headX:HT.straw()})+hold(498,358,56,'puppy','milk',{cl:'#FFCB4D'})+hold(540,396,56,'cat','wcan',{cl:'#B8A4F4',look:.7})+hold(462,346,54,'chick','broom',{cl:'#FF8A80'})}),
 port:()=>({E:hen(300,372,.8)+hen(330,384,.75,'#F6D8A8'),K:hold(262,364,68,'bear','eggs',{cl:'#7EC6F0',adult:1,look:.7,headX:HT.straw()})+hold(360,366,50,'bunny','carrot',{cl:'#FF9AB8'})})};
D.festival19={main:1,ex:()=>({   // 節日和家人：端菜、包水餃、提燈籠，全家圍一桌
 B:dots(24,228,'heart',['#FFC0A8','#FFD890','#FFB8B8'],{a:.6,sx:58,sy:40,r:2.6}),
 G:rug(396,352,190,36,'star','#FFC48A'),
 E:pst(496,196,40,'fish','#FFB03A',0,{pin:0})+pst(212,196,36,'heart','#FF7A6A',0,{pin:0})+at(140,394,.9,SH(14,2.6)+P('M-13 -18H13Q15 0 9 0H-9Q-15 0 -13 -18Z','#FF6A5A')+R(-15,-21,30,5,'#FFD95A',2)+C(0,-9,5,'#FFD95A')+C(-7,-24,5,'#FFA03A')+C(2,-26,5.4,'#FFB04A')+C(9,-23,4.6,'#FFA03A')),
 K:hold(180,334,76,'bear','plate',{cl:'#FF8A7A',adult:1,look:.7})+kid(232,374,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,look:.8,arms:'clap'})+hold(533,322,74,'lamb','dough',{cl:'#FFB36A',adult:1,look:-.7})+kid(520,374,50,'cat',{cl:'#8ED27A',pose:'sit',happy:1,look:-.8})+hold(330,392,54,'bunny','rlant',{cl:'#FF9AB8'})+hold(452,392,54,'chick','rlant',{cl:'#7EC6F0'})}),
 port:()=>({K:hold(150,352,50,'bunny','rlant',{cl:'#FF9AB8'})+hold(330,346,66,'bear','plate',{cl:'#FF8A7A',adult:1,look:-.7})})};
D.sports={main:1,dz:1,ex:()=>({   // 星光運動會：接力、彩帶操、裁判、領獎
 S:cloud(330,110,.7),
 E:[[40,266,.8],[64,270,.7],[742,266,.8]].map(([x,y,k])=>bed(x,y,k,50)).join('')+lib('c32water',210,300,.7),
 K:hold(330,344,58,'bunny','batons',{cl:'#FF9AB8',look:.7,headX:HT.band('#FF6A6A')})+kid(388,352,58,'puppy',{cl:'#7EC6F0',pose:'stretch',happy:1,look:-.7,headX:HT.band('#5A9AE8')})+hold(142,342,78,'bear','whist',{cl:'#FFFFFF',adult:1,pants:'#5A6AA0',look:.8,headX:HT.cap('#FF8A6A')})+kid(448,340,56,'mouse',{cl:'#B8A4F4',pose:'play',prop:'ribbon',happy:1})+kid(500,354,56,'cat',{cl:'#8ED27A',pose:'play',prop:'ribbon',happy:1})+(A.stage?'':hold(667,352,50,'chick','trophy',{cl:'#FFCB4D'}))+kid(200,376,54,'lamb',{cl:'#FF8A80',pose:'clap',happy:1})}),
 port:()=>({K:hold(244,360,68,'bear','whist',{cl:'#FFFFFF',adult:1,pants:'#5A6AA0',look:.8,headX:HT.cap('#FF8A6A')})+hold(312,368,52,'bunny','batons',{cl:'#FF9AB8',look:.7,headX:HT.band('#FF6A6A')})+kid(362,362,50,'puppy',{cl:'#7EC6F0',pose:'stretch',happy:1,headX:HT.band('#5A9AE8')})})};
D.market={main:1,ex:()=>({   // 星光小超市：排隊結帳、推購物車、挑冰品
 B:dots(66,140,'dot',['#FFD8A8','#FFC8C8','#C8E8D8'],{a:.7,sx:44,sy:26,r:2.6}),
 R:[[{b:[288,248,576,312]},'before',A.stage?'':kid(440,262,92,'cat',{cl:'#FF8A6A',adult:1,happy:1,headX:HT.cap('#FF8A6A')})]],   // 闖關時店員剛好在答案卡後面，先不畫
 G:tiles(296,{p:.42,a:.4,w:66,seed:21,cols:['#FFE0C0','#FFF0C0','#D4EEFA','#FFD8DC','#D8F2DC'],line:'#FFFFFF',la:.7})+rug(400,366,150,22,'star','#BFE6FA'),
 E:[[300,350],[352,352],[404,354],[456,356]].map(([x,y])=>at(x,y+18,.8,E(-5,0,4,2,'#7EC6F0',OP(.7))+E(5,0,4,2,'#7EC6F0',OP(.7)))).join(''),
 K:hold(314,354,78,'bear','basket',{cl:'#7EC6F0',adult:1,look:.7})+hold(356,362,56,'bunny','bag',{cl:'#FF9AB8',look:.7},'#8ED27A')+hold(402,364,56,'puppy','milk',{cl:'#FFCB4D',look:.7})+kid(236,374,58,'mouse',{cl:'#8ED27A',pose:'push',happy:1,look:-.8})+hold(556,354,56,'chick','icec',{cl:'#B8A4F4',look:.7})+hold(604,350,76,'lamb','clip',{cl:'#FF9AB8',adult:1,look:-.6})}),
 port:()=>({G:tiles(296,{p:.42,a:.4,w:66,seed:21,cols:['#FFE0C0','#FFF0C0','#D4EEFA','#FFD8DC','#D8F2DC'],line:'#FFFFFF',la:.7})})};
D.lab={main:1,ex:()=>({   // 科學實驗室：戴護目鏡做實驗、放大鏡觀察、記錄
 G:tiles(296,{p:.4,a:.42,w:66,seed:22,cols:['#D4EEFA','#E4DAFA','#FFF0C0','#D8F2DC'],line:'#FFFFFF',la:.75}),
 E:SG(mob([[232,40,'atom','#FF9AB8',1.2],[534,58,'atom','#7EC6F0',1.1]]),'')+at(236,384,1,SH(20,3)+R(-20,-15,40,15,'#8ED2C8',3)+R(-17,-12,34,9,'#D8F6F0',2)+T(-8,-14,.8,ITEM.jar())+T(8,-14,.8,ITEM.cube())),
 K:hold(326,360,58,'bunny','flask',{cl:'#FF9AB8',look:.6,headX:HT.gogg()},'#FF9AB8')+hold(372,364,58,'puppy','flask',{cl:'#FFCB4D',look:-.6,headX:HT.gogg()},'#7EC6F0')+hold(470,356,80,'lamb','clip',{cl:'#FFFFFF',adult:1,pants:'#7A8AB8',look:-.7,headX:HT.gogg()})+hold(520,362,58,'chick','mag',{cl:'#8ED27A',look:.7})+hold(214,358,56,'mouse','sketch',{cl:'#B8A4F4',look:-.8})}),
 port:()=>({G:tiles(296,{p:.4,a:.42,w:66,seed:22,cols:['#D4EEFA','#E4DAFA','#FFF0C0','#D8F2DC'],line:'#FFFFFF',la:.75}),K:hold(140,362,50,'bunny','flask',{cl:'#FF9AB8',headX:HT.gogg()},'#FF9AB8')+hold(270,360,68,'lamb','clip',{cl:'#FFFFFF',adult:1,pants:'#7A8AB8',look:-.7,headX:HT.gogg()})})};
D.garden={main:1,ex:()=>({   // 植物小花園：種花、澆水、量高度、觀察昆蟲
 R:[[{f:'gdh1\\)'},'before',ridge(178,58,231,'#B8D8F0',{soft:1,a:.8})]],
 E:beeS(470,300,.8)+beeS(210,250,.7)+bfly(546,264,1)+bfly(320,280,.9,'#FFB36A','#FFE0A8')+bed(200,394,.8,60)+bed(530,396,.8,70)+vine(96,232,300,232,10,23,{f:['#FF9AB8','#FFFFFF','#FFD95A']}),
 K:hold(150,362,78,'bear','shovel',{cl:'#7EC6F0',adult:1,look:.6,headX:HT.straw()})+hold(318,354,58,'bunny','wcan',{cl:'#FF9AB8',look:-.8})+hold(362,362,56,'puppy','plant',{cl:'#FFCB4D'})+hold(492,362,56,'mouse','mag',{cl:'#B8A4F4',look:.7})+hold(618,348,56,'chick','ruler',{cl:'#FF8A80',look:.7})+hold(656,350,74,'lamb','sketch',{cl:'#8ED27A',adult:1,look:-.6})}),
 port:()=>({E:beeS(300,300,.7),K:hold(130,336,48,'bunny','plant',{cl:'#FF9AB8'})+hold(290,352,64,'bear','shovel',{cl:'#7EC6F0',adult:1,look:-.6,headX:HT.straw()})})};
D.recycle={main:1,ex:()=>({   // 環保小尖兵：瓶子、紙張分類，撿垃圾、掃地
 R:[[{f:'rch1\\)'},'before',ridge(176,64,241,'#B8A8E4',{soft:1,a:.6})]],
 E:hedge(258,242,.5,'#7FCB72',{f:LT?0:18})+[[540,276,1],[572,268,.8]].map(([x,y,k],i)=>at(x,y,k,L('M0 0V-26','#C8D0E4',2)+[0,90,180,270].map(a=>`<path d="M0 -26Q8 -30 4 -40Q-3 -36 0 -26Z" fill="${RB[(a/90+i)%6]}" transform="rotate(${a} 0 -26)"/>`).join('')+C(0,-26,2,WH))).join('')+grass(262,396,LT?8:24,243,{fl:.35,no:[[300,510,250,400],[60,290,250,370]]}),
 K:hold(188,392,56,'bunny','bottle',{cl:'#FF9AB8',look:-.6})+hold(286,366,56,'puppy','note',{cl:'#FFCB4D',look:-.8},'#E8D8B8')+hold(116,392,56,'mouse','bucket',{cl:'#B8A4F4',look:.6},'#8ED27A')+hold(540,364,78,'bear','broom',{cl:'#7EC6F0',adult:1,headX:HT.cap('#4FA878')})+hold(584,376,56,'chick','bag',{cl:'#8ED27A',look:-.7},'#8ED2C8')}),
 port:()=>({K:hold(120,366,50,'bunny','bottle',{cl:'#FF9AB8',look:-.6})+hold(290,358,66,'bear','broom',{cl:'#7EC6F0',adult:1,headX:HT.cap('#4FA878')})})};
D.d27_25={main:1,ex:()=>({   // 社區小幫手：郵差送信、消防員打招呼、等公車（都在人行道）
 R:[[{f:'tnh\\d*\\)'},'before',ridge(150,60,251,'#B8E0F4',{soft:1,a:.8})]],
 E:bed(590,300,.6,50)+bird2(250,394,.6,'#FFB36A')+bird2(270,396,.55,'#7EC6F0',1),
 K:hold(56,300,58,'bear','torch',{cl:'#FF8A5A',adult:1,pants:'#5A6AA0',look:.6,headX:HT.hard('#FF6A5A')})+kid(132,301,42,'chick',{cl:'#FFCB4D',pose:'wave',happy:1,look:-.6})+hold(208,300,58,'puppy','letter',{cl:'#6ABF8A',adult:1,pants:'#4A6A8A',look:.6,headX:HT.cap('#4FA878')})+kid(304,301,42,'bunny',{cl:'#FF9AB8',happy:1,pose:'clap',look:-.8})+hold(476,300,58,'lamb','bag',{cl:'#B8A4F4',adult:1,look:.6},'#8ED2C8')+kid(636,288,38,'mouse',{cl:'#8ED27A',pose:'sit',happy:1})+hold(716,300,42,'cat','book',{cl:'#FFB36A'})})};
D.spacebase={main:1,ex:()=>({   // 火箭出發：在安全線後面看火箭
 R:[[{f:'hill1\\)'},'before',ridge(226,40,261,'#B8CCEC',{soft:1,a:.7})]],
 G:tiles(264,{p:.3,a:.34,w:64,seed:26,cols:['#D4E4FA','#FFF0C8','#E4DAFA','#FFD8D0'],line:'#FFFFFF',la:.6}),
 E:ropeB([452,500,548,596,644],332,.9,'#FFB36A')+at(420,268,.8,HANG.plane('#FFFFFF'))+birds(330,120,.9,'#8A9AC8'),
 K:hold(470,360,58,'puppy','cam',{cl:'#FFCB4D',look:-.9})+hold(516,358,78,'bear','clip',{cl:'#5A9AE0',adult:1,look:-.8,headX:HT.hard()})+hold(560,362,58,'bunny','bino',{cl:'#FF9AB8',look:-.9})+hold(606,362,56,'mouse','flagS',{cl:'#8ED27A',look:-.7},'#FF9AB8')+hold(646,340,56,'chick','sketch',{cl:'#B8A4F4',look:-.8})}),
 port:()=>({E:ropeB([70,170,270,370],350,.8,'#FFB36A'),K:hold(150,384,62,'bear','clip',{cl:'#5A9AE0',adult:1,look:.6,headX:HT.hard()})+hold(260,384,48,'bunny','bino',{cl:'#FF9AB8',look:-.6})})};
D.moon={main:1,ex:()=>({   // 月亮探險：挖土、撿石頭、插旗子、拍地球
 R:[[{f:'g1\\)'},'before',ridge(248,34,271,'#5A5AA8',{soft:1,a:.7})]],
 E:constel(330,96,1.1,[[-34,8],[-14,-10],[6,2],[26,-14]],'#FFF6C8')+at(268,372,1,SH(16,2.6)+P('M-18 0Q-14 -12 0 -12Q14 -12 18 0Z','#B8B0E0')+C(-6,-6,2.4,'#D8D4F4')+C(5,-4,1.8,'#D8D4F4'))+lib('c32crystal',480,338,.55),
 K:hold(304,360,58,'bunny','shovel',{cl:'#FFFFFF',look:-.8,headX:bub})+hold(348,352,78,'bear','rockm',{cl:'#FFFFFF',pants:'#D8E0F4',adult:1,headX:bub})+hold(424,354,58,'mouse','flagS',{cl:'#8ED2F4',headX:bub},'#FFB8D8')+hold(516,352,58,'chick','cam',{cl:'#FFCB4D',look:.9,headX:bub})+hold(576,366,58,'puppy','mag',{cl:'#FFFFFF',look:-.8,headX:bub})}),
 port:()=>({K:hold(130,348,50,'bunny','shovel',{cl:'#FFFFFF',look:-.6,headX:bub})+hold(270,350,66,'bear','rockm',{cl:'#FFFFFF',pants:'#D8E0F4',adult:1,headX:bub})})};
D.observatory={main:1,ex:()=>({   // 星星和星座：看望遠鏡、對星圖、裹著毯子喝熱可可
 R:[[{f:'hill2\\)'},'before',ridge(252,60,281,'#3E3A86',{soft:1,a:.8})+trow(254,282,.34,'n',{a:.9,st:84})]],
 E:constel(330,120,1.1,[[-30,-14],[-10,-24],[10,-16],[26,4],[8,16],[-12,8]],'#FFF2B8')+constel(690,190,.9,[[-24,10],[-6,-10],[12,4],[28,-14]],'#FFF2B8')+lib('c32clamp',508,366,.9)+grass(300,396,LT?6:22,283,{c:'#4A5A9A',c2:'#8E9AE0',fl:.25}),
 K:hold(328,344,56,'bunny','cup',{cl:'#FF9AB8',headX:scarf('#FFD95A')})+hold(368,348,56,'mouse','cup',{cl:'#8ED27A',look:-.6,headX:scarf('#FF9AB8')},'#7EC6F0')+hold(470,352,78,'bear','map',{cl:'#7E9AE0',adult:1})+kid(570,346,58,'puppy',{cl:'#FFCB4D',happy:1,look:.9,pose:'pat',patTo:[74,56]})+hold(540,368,56,'chick','sketch',{cl:'#B8A4F4',look:.8})}),
 port:()=>({K:hold(110,352,50,'bunny','cup',{cl:'#FF9AB8',headX:scarf('#FFD95A')})+hold(260,356,66,'bear','map',{cl:'#7E9AE0',adult:1})})};
/* ===== 第 29～40 章闖關主場景（第 38 章在 s4） ===== */
D.digsite={main:1,ex:()=>({   // 地底挖化石：量土、刷化石、挖土（戴安全帽）
 B:foss(330,236,.8,'bone')+foss(560,250,.7,'foot')+foss(470,214,.8,'shell')+foss(196,226,.7,'shell'),
 E:at(566,392,1,SH(15,2.6)+R(-16,-14,32,14,'#C8905A',2)+R(-13,-11,26,8,'#A87444',1.4)+`<g transform="translate(0 -14) scale(.8)">${P('M-14 0Q-10 -8 0 -8Q10 -8 14 0Z','#F6ECD8')}</g>`),
 K:hold(300,360,58,'bunny','brushS',{cl:'#FF9AB8',look:.6,headX:HT.hard()})+hold(346,366,56,'mouse','mag',{cl:'#8ED27A',look:-.6,headX:HT.hard('#FF9A5A')})+hold(448,352,78,'bear','ruler',{cl:'#7EC6F0',adult:1,headX:HT.hard()})+hold(512,362,56,'puppy','shovel',{cl:'#FFCB4D',look:-.7,headX:HT.hard('#7EC6F0')})+hold(604,362,56,'chick','clip',{cl:'#B8A4F4',look:-.7,headX:HT.hard()})}),
 port:()=>({K:hold(170,358,50,'bunny','brushS',{cl:'#FF9AB8',look:.6,headX:HT.hard()})+hold(300,354,66,'bear','ruler',{cl:'#7EC6F0',adult:1,look:-.6,headX:HT.hard()})})};
D.polar30={main:1,ex:()=>({   // 冰雪極地：冰上釣魚、滑雪橇、丟雪球、數企鵝（離海邊遠遠的）
 R:[[{f:'sea\\)'},'before',ridge(224,40,301,'#C8E0F4',{soft:1,a:.85})]],
 E:pileS(562,372,.9)+[[180,340],[300,330],[440,350],[520,330],[640,366]].map(([x,y])=>P(starD(X(x),Y(y),3.4*U,.3),WH,OP(.95))).join(''),
 K:hold(206,356,56,'chick','bino',{cl:'#8ED27A',look:-.8,headX:HT.beanie('#FFCB4D')})+hold(356,384,78,'bear','rod',{cl:'#7EC6F0',adult:1,look:.6,headX:HT.beanie('#FF8A8A')+scarf('#FF8A8A')})+kid(318,388,52,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1,look:.8,headX:scarf('#FFD95A')})+kid(482,364,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,arms:'wave',headX:HT.beanie('#5AB4A0')})+hold(536,374,56,'mouse','snow',{cl:'#B8A4F4',look:.6,headX:scarf('#7ED0A0')})}),
 port:()=>({K:hold(150,362,64,'bear','bino',{cl:'#7EC6F0',adult:1,headX:HT.beanie('#FF8A8A')+scarf('#FF8A8A')})+hold(300,368,48,'mouse','snow',{cl:'#B8A4F4',headX:scarf('#7ED0A0')})})};
D.home31={main:1,ex:()=>({   // 我的存錢小豬：存硬幣、數錢、記帳
 B:dots(8,226,'star',['#FFD8A8','#FFC8D0','#FFE8A0','#D4E4F8'],{a:.8,sx:56,sy:38,r:2.8}),
 E:pst(470,150,44,'house','#8ED2C8',0,{pin:0})+pst(530,160,36,'star','#FFB36A',0,{pin:0})+[[404,364],[414,368],[396,370],[424,364]].map(([a,b])=>at(a,b,1,E(0,0,5,2.6,'#E8A82E')+E(0,-1,5,2.6,'#FFD95A'))).join('')+at(560,364,1,SH(9,2)+T(0,0,1.5,ITEM.jar())),
 K:hold(338,372,58,'bunny','coin',{cl:'#FF9AB8',look:.7})+kid(446,374,52,'puppy',{cl:'#7EC6F0',pose:'sit',happy:1,look:-.7,arms:'clap'})+kid(412,290,54,'cat',{cl:'#8ED27A',pose:'sit',happy:1})+hold(610,356,78,'bear','pig',{cl:'#FFB36A',adult:1,look:-.7})+hold(530,378,56,'mouse','clip',{cl:'#B8A4F4',look:-.6})}),
 port:()=>({B:dots(8,240,'star',['#FFD8A8','#FFC8D0','#FFE8A0','#D4E4F8'],{a:.8,sx:56,sy:38,r:2.8}),K:hold(190,366,50,'bunny','coin',{cl:'#FF9AB8',look:.7})+hold(330,360,48,'mouse','pig',{cl:'#B8A4F4',look:-.6})})};
D.stationery32={main:1,ex:()=>({   // 小小文具店：試筆、挑本子、量長度、店員結帳
 R:[[{b:[575,242,753,308]},'before',kid(648,268,92,'cat',{cl:'#8ED2C8',adult:1,happy:1,headX:HT.cap('#5AB4A0')})]],
 E:SG(mob([[250,30,'plane','#FF9AB8',1.1],[300,16,'mark','#FFD95A'],[400,28,'plane','#7EC6F0',1.1],[455,14,'mark','#8ED27A'],[540,26,'plane','#FFB36A',1.1]]),'')+rug(388,368,140,24,'star','#FFD8E4'),
 K:hold(216,356,58,'puppy','pen',{cl:'#FFCB4D',look:-.7},'#FF8A8A')+hold(322,364,58,'bunny','note',{cl:'#FF9AB8'},'#B8E4FF')+hold(370,358,78,'bear','bag',{cl:'#7EC6F0',adult:1,look:-.5},'#FFB36A')+hold(454,366,56,'mouse','ruler',{cl:'#B8A4F4',look:.5})+hold(540,362,56,'chick','note',{cl:'#8ED27A',look:.8},'#FFE08A')}),
 port:()=>({E:rug(210,366,64,17,'star','#FFD8E4'),K:hold(130,362,50,'bunny','note',{cl:'#FF9AB8'},'#B8E4FF')+hold(280,362,50,'puppy','pen',{cl:'#FFCB4D',look:-.7},'#FF8A8A')})};
D.kitchen33={main:1,ex:()=>({   // 廚房小幫手：洗菜、端菜、擺碗筷（爐子前面只有大人）
 G:tiles(296,{p:.42,a:.42,w:66,seed:33,cols:['#FFE0C0','#D4EEFA','#FFF0C0','#D8F2DC'],line:'#FFFFFF',la:.75}),
 E:SG(garl(250,8,572,8,10,['veg','spoon'],['#FF8A6A','#8EB8E8','#8ED27A','#FFB36A'],27),''),
 K:kid(155,290,54,'mouse',{cl:'#8ED27A',happy:1,look:-.6,headX:HT.chef()})+hold(500,340,82,'bear','plate',{cl:'#FFFFFF',adult:1,pants:'#7A8AB8',look:-.6,headX:HT.chef()})+hold(290,364,58,'bunny','tray',{cl:'#FF9AB8',look:-.7,headX:HT.chef()})+hold(394,368,56,'puppy','basket',{cl:'#FFCB4D',look:-.6},['#FF8A6A','#8ED27A','#FFB36A'])+hold(448,376,56,'chick','dough',{cl:'#7EC6F0'})+hold(570,366,56,'cat','carrot',{cl:'#B8A4F4',look:-.6})}),
 port:()=>({G:tiles(300,{p:.42,a:.42,w:66,seed:33,cols:['#FFE0C0','#D4EEFA','#FFF0C0','#D8F2DC'],line:'#FFFFFF',la:.75}),K:hold(330,356,50,'bunny','tray',{cl:'#FF9AB8',look:-.7,headX:HT.chef()})})};
D.party34={main:1,ex:()=>({   // 好朋友的生日會：送禮物、拍手唱歌、端果汁
 E:SG(mob([[250,34,'candy','#FF9AB8',1.1],[306,20,'candy','#7EC6F0',1.1],[470,20,'candy','#FFB36A',1.1],[540,36,'candy','#8ED27A',1.1]]),'')+[[220,372],[300,384],[420,378],[520,386],[480,360],[600,370],[360,390],[560,356]].map(([a,b],i)=>at(a,b,1,i%2?C(0,0,2.4,RB[i%6]):`<path d="M-4 0Q-2 -4 0 0T4 0" fill="none" stroke="${RB[i%6]}" stroke-width="1.8" stroke-linecap="round"/>`)).join(''),
 K:hold(476,358,58,'bunny','gift',{cl:'#FF9AB8',look:-.7,headX:HT.party('#7EC6F0')},'#FFD95A')+kid(522,366,56,'puppy',{cl:'#8ED27A',pose:'clap',happy:1,look:-.7,headX:HT.party('#FF9AB8')})+hold(604,354,78,'bear','tray',{cl:'#B8A4F4',adult:1,look:-.6,headX:HT.party('#FFB36A')})+kid(254,386,54,'chick',{cl:'#7EC6F0',pose:'play',prop:'maracas',happy:1,headX:HT.party('#8ED27A')})+kid(366,388,54,'mouse',{cl:'#FFCB4D',pose:'stretch',happy:1,headX:HT.party('#FF8A8A')})}),
 port:()=>({K:kid(250,372,48,'chick',{cl:'#7EC6F0',pose:'play',prop:'maracas',happy:1,headX:HT.party('#8ED27A')})+hold(350,366,48,'bunny','gift',{cl:'#FF9AB8',look:-.7,headX:HT.party('#7EC6F0')},'#FFD95A')})};
D.market35={main:1,ex:()=>({   // 週末小市集：逛攤位、買杯子、提燈籠
 G:tiles(262,{p:.36,a:.26,w:64,seed:35,cols:['#C8B4F8','#FFC8E4','#B8D4FF','#FFE0B8'],line:'#E4D8FF',la:.35}),
 E:lib('c32flies',190,330,.8),
 K:hold(296,334,58,'bunny','cup',{cl:'#FF9AB8',look:-.6},'#FFD95A')+hold(342,336,80,'bear','bag',{cl:'#7E9AE0',adult:1,look:-.6},'#FF9AB8')+hold(440,360,58,'puppy','icec',{cl:'#FFCB4D'})+hold(518,336,80,'lamb','basket',{cl:'#8ED2C8',adult:1,look:.6})+hold(562,340,58,'mouse','gift',{cl:'#B8A4F4',look:.7},'#8ED2F4')+hold(180,350,58,'chick','rlant',{cl:'#FF8A80'})+kid(640,318,54,'cat',{cl:'#FFB36A',pose:'wave',happy:1,look:.7})}),
 port:()=>({K:hold(160,346,50,'bunny','cup',{cl:'#FF9AB8'},'#FFD95A')+hold(300,350,66,'bear','bag',{cl:'#7E9AE0',adult:1,look:-.6},'#FF9AB8')})};
D.rainforest36={main:1,ex:()=>({   // 熱帶雨林：看鸚鵡、記錄植物、找小動物
 R:[[{f:'rf\\w*gr\\)'},'before',[[120,.7],[300,.6],[420,.75],[600,.62],[690,.8]].map(([x,k])=>at(x,316,k,[-62,-34,0,34,62].map((a,i)=>E(0,-26,8,28,i%2?'#4E9A52':'#62B45E',` transform="rotate(${a} 0 0)"`)).join('')+flw(0,-12,6,'#FF9AB8'))).join('')]],
 E:parrot(166,206,1,'#FF7A6A')+parrot(664,214,1,'#5AB8E8',1)+parrot(640,220,.8,'#FFB03A',1)+vine(236,60,558,60,26,36,{f:['#FFB36A','#FF9AB8','#FFFFFF']})+bfly(420,300,1,'#7EC6F0','#C8E8FF'),
 K:hold(222,372,56,'mouse','map',{cl:'#FFCB4D',headX:HT.safari('#F0C890')})+hold(310,358,80,'bear','bino',{cl:'#8ED2C8',adult:1,look:-.7,headX:HT.safari()})+hold(356,364,58,'bunny','mag',{cl:'#FF9AB8',look:.7,headX:HT.safari('#F0C890')})+hold(500,362,58,'puppy','sketch',{cl:'#B8A4F4',look:.6,headX:HT.safari()})+hold(546,374,56,'chick','cam',{cl:'#FF8A80',look:.8})}),
 port:()=>({E:parrot(210,262,.7,'#FF7A6A'),K:hold(160,364,64,'bear','bino',{cl:'#8ED2C8',adult:1,look:.6,headX:HT.safari()})+hold(310,368,50,'bunny','mag',{cl:'#FF9AB8',look:-.7,headX:HT.safari('#F0C890')})})};
D.meadow37={main:1,ex:()=>({   // 昆蟲小世界：捕蟲網、放大鏡看瓢蟲、畫蝴蝶
 R:[[{f:'md\\w*h1\\)'},'before',ridge(200,60,371,'#B8D8F4',{soft:1,a:.8})],[{f:'md\\w*gr\\)'},'before',trow(246,372,.36,'gdgpg',{a:.9,st:92})]],
 E:beeS(560,262,.9)+beeS(500,250,.7)+dfly(330,262,1)+dfly(196,250,.8,'#FF9AB8')+bfly(390,250,1.1,'#FFB36A','#FFE0A8'),
 K:hold(248,350,58,'puppy','mag',{cl:'#FFCB4D',look:.7,headX:HT.straw()})+hold(340,354,58,'bunny','net',{cl:'#FF9AB8',headX:HT.straw()})+hold(430,350,80,'bear','clip',{cl:'#7EC6F0',adult:1,look:.6,headX:HT.safari()})+hold(480,360,56,'chick','sketch',{cl:'#8ED27A',look:.7})+hold(572,350,58,'mouse','net',{cl:'#B8A4F4',look:-.6})}),
 port:()=>({E:beeS(330,300,.8)+dfly(180,300,.8),K:hold(140,356,50,'bunny','net',{cl:'#FF9AB8',headX:HT.straw()})+hold(310,356,50,'puppy','mag',{cl:'#FFCB4D',look:-.6})})};
D.safety39={main:1,ex:()=>({   // 颱風和地震：躲到桌子下面、整理防災包、檢查手電筒
 G:tiles(280,{p:.42,a:.4,w:66,seed:39,cols:['#D4E4FA','#FFE8C8','#D8F0DC','#E4DAFA'],line:'#FFFFFF',la:.6}),
 E:SG(mob([[430,24,'umb','#7EC6F0',1.1],[620,20,'cloud','#FFFFFF',1.1],[668,34,'umb','#FFB36A',1.1],[716,18,'cloud','#D8ECFA',1.1]]),''),
 K:kid(368,308,48,'mouse',{cl:'#8ED27A',pose:'sit',look:.7})+kid(432,308,48,'bunny',{cl:'#FF9AB8',pose:'sit',look:-.7})+hold(262,352,80,'bear','clip',{cl:'#7EC6F0',adult:1,look:.7})+hold(508,352,58,'puppy','torch',{cl:'#FFCB4D',look:.4})+hold(566,366,56,'chick','bottle',{cl:'#B8A4F4',look:.7})+hold(610,350,78,'lamb','bag',{cl:'#FF8A7A',adult:1,look:-.6},'#FF8A6A')}),
 port:()=>({G:tiles(288,{p:.42,a:.4,w:66,seed:39,cols:['#D4E4FA','#FFE8C8','#D8F0DC','#E4DAFA'],line:'#FFFFFF',la:.6}),K:kid(214,352,40,'bunny',{cl:'#FF9AB8',pose:'sit',look:.6})+kid(318,352,40,'mouse',{cl:'#8ED27A',pose:'sit',look:-.6})+hold(110,374,62,'bear','clip',{cl:'#7EC6F0',adult:1,look:.7})})};
const IST=()=>{try{return /^story/.test(S.screen)}catch(e){return false}};
D.camp40={main:1,ex:()=>({   // 森林露營大會：彈吉他、唱歌、喝熱可可、看星星（離營火遠遠的，旁邊有大人）
 R:[[{f:'cp\\w*gr\\)'},'before',ridge(262,46,401,'#7AAE8E',{soft:1,a:.7})]],
 E:(IST()?'':lib('c32stump',560,372,1))+constel(470,70,1,[[-30,8],[-12,-8],[8,2],[26,-12]],'#FFF6C8')+bed(660,392,.8,60),
 K:kid(278,342,54,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1,look:.8,arms:'clap'})+hold(230,372,56,'mouse','cup',{cl:'#8ED27A',look:.7},'#FFB36A')+(IST()?   // 故事頁的營火在右邊：大家都在左邊，離火遠遠的
  kid(352,346,80,'bear',{cl:'#7E9AE0',adult:1,pose:'play',prop:'guitar',happy:1})+kid(470,374,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,look:-.8,arms:'wave'}):
  kid(516,352,80,'bear',{cl:'#7E9AE0',adult:1,pose:'play',prop:'guitar',happy:1})+kid(562,364,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,look:-.8,arms:'wave'})+hold(610,356,56,'chick','torch',{cl:'#FF8A80',look:.6}))}),
 port:()=>({K:hold(110,366,48,'mouse','cup',{cl:'#8ED27A',look:.7},'#FFB36A')+kid(236,376,64,'bear',{cl:'#7E9AE0',adult:1,pose:'play',prop:'guitar',happy:1})})};
/* ---------- 9. 接上工具 ---------- */
C33.D=D;
// 圖層：list＝[{i,def,tag,fill,x0,y0,x1,y1,act}]；回傳每一層要插在第幾個元素的前面或後面（離線預覽也用這一段）
C33.plan=(list,w,h,lay)=>{const V=list.filter(e=>!e.def);const full=e=>e.x0<=-.3*w&&e.x1>=1.25*w;const sky=V.find(e=>!e.act&&e.y0<=2&&e.y1-e.y0>=.1*h&&full(e))||V[0];const out=[];
 const si=V.indexOf(sky);let bi=si;while(bi+1<V.length&&full(V[bi+1])&&!V[bi+1].act&&V[bi+1].y1<.97*h&&!(V[bi+1].tag==='path'&&V[bi+1].y1>=.97*h))bi++;
 let gi=lay.gy!=null?V.findIndex(e=>!e.act&&full(e)&&Math.abs(e.y0/h*400-lay.gy)<4&&e.y1>=.8*h):V.findIndex((e,j)=>j>si&&!e.act&&full(e)&&e.y0>=.3*h&&e.y0<=.9*h&&e.y1>=.97*h);let ge=gi;if(gi>=0)while(ge+1<V.length){const e=V[ge+1];if(!e.act&&e.y0>=V[gi].y0-3&&((full(e)&&e.y1>=.97*h&&e.y0<V[gi].y0+.04*h)||e.line||(full(e)&&e.y1-e.y0<12)||(/^(path|line)$/.test(e.tag)&&(!e.fill||e.fill==='none'))))ge++;else break}
 const near=b=>{let m=1e9,r=null;V.forEach(e=>{const d=Math.abs(e.x0/w*800-b[0])+Math.abs(e.y0/h*400-b[1])+Math.abs(e.x1/w*800-b[2])+Math.abs(e.y1/h*400-b[3]);if(d<m){m=d;r=e}});return m<60?r:null};
 if(lay.S)out.push([sky?sky.i:null,'after',lay.S]);if(lay.B)out.push([V[bi]?V[bi].i:null,'after',lay.B]);if(lay.g)out.push([gi>=0?V[gi].i:null,gi>=0?'before':'end',lay.g]);if(lay.G)out.push([gi>=0?V[ge].i:null,gi>=0?'after':'end',lay.G]);
 (lay.R||[]).forEach(([q,how,s])=>{if(!s)return;const e=q.b?near(q.b):q.f?(q.l?V.slice().reverse():V).find(e=>new RegExp(q.f).test(e.fill||'')):null;if(e)out.push([e.i,how,s]);else{C33.miss=C33.miss||[];C33.miss.push(JSON.stringify(q));}});
 [['e',lay.E],['',lay.K],['f',lay.F]].forEach(([c,s])=>{if(s)out.push([null,'end',c?`<g class="c33${c}">${s}</g>`:s])});return out};
C33.draw=(k,w,h,ctx)=>{const d=D[k];if(!d||!d.ex)return null;CUR=k;const P0=h>w;if(P0&&!d.port)return null;W=w;H=h;U=Math.min(w/800,h/450)/(8/9);if(P0)U=Math.min(w/330,h/640);DZ=null;if(d.dz){const s=Math.max(w,h)/800;DZ={s,x:(w-800*s)/2,y:h-400*s};U=s}LT=!!ctx.lite;A={id:ctx.id,defs:ctx.defs,has:ctx.has||{},X:ctx.X||{id:ctx.id,addDefs:ctx.defs},P:P0,stage:!!ctx.stage};const r=(P0?d.port:d.ex)(A);if(LT&&r)r.S=r.S||'';return r};
SCN.LIB.c33ex={fx:1,lite:1,f:(o,Z)=>{const m=/^c33kk(.*)$/.exec(Z.id('c33kk'));const k=o.k||(m?m[1]:'');if(window.__c33off)return null;const lay=C33.draw(k,Z.W,Z.H,{id:Z.id,defs:Z.addDefs,lite:Z.lite,X:Z,stage:(+SCN.__band||0)>0});if(!lay)return null;
 const list=Z.kids.map((e,i)=>{const def=Z.isDef(i);const b=def?null:Z.B(i);return b?{i,def,tag:e.tagName.toLowerCase(),fill:e.getAttribute('fill')||'',x0:b.x,y0:b.y,x1:b.x+b.w,y1:b.y+b.h,act:Z.actor(i)}:{i,def:true}});
 return C33.plan(list,Z.W,Z.H,lay).map(([i,how,s])=>[i==null?null:Z.kids[i],how,s])}};
// 太多小元素的場景（書架幾千本書）：連在一起、不會動的包成一組，工具才不會量幾千次
const pack=(str,keep)=>{const re=/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;let m,dep=0,s0=0;const L0=[];while((m=re.exec(str))){if(m[1]){dep--;if(dep===0)L0.push([s0,re.lastIndex,L0.t,L0.a]);continue}if(dep===0){s0=m.index;L0.t=m[2];L0.a=m[3]}if(m[4]){if(dep===0)L0.push([s0,re.lastIndex,m[2],m[3]])}else dep++}
 if(L0.length<300)return str;let out='',run=[];const num=(a,q)=>{const z=a.match(new RegExp('\\s'+q+'="(-?[\\d.]+)"'));return z?+z[1]:NaN};
 const small=e=>{const t=str.slice(e[0],e[1]);if(/^defs$/i.test(e[2])||/\sclass="/.test(t))return false;if(e[2]==='rect'){const w=num(e[3],'width'),h=num(e[3],'height');return w<60&&h<60}return t.length<420&&e[2]!=='g'&&!/url\(#/.test(e[3])&&e[2]!=='path'};
 const fl=()=>{if(run.length>6)out+='<g>'+run.map(e=>str.slice(e[0],e[1])).join('')+'</g>';else out+=run.map(e=>str.slice(e[0],e[1])).join('');run=[]};
 L0.forEach(e=>{if(small(e)){run.push(e);if(run.length>=160)fl()}else{fl();out+=str.slice(e[0],e[1])}});fl();return out};
C33.pack=pack;
const PM=new Map();
function pre(o,k){const f=o&&o[k];if(typeof f!=='function'||f.__c33||f.__s31)return false;const d=D[k];const g=function(w,h){let r=f.apply(this,arguments);if(typeof r!=='string'||SCN.on===false)return r;const mm=PM.get(r);if(mm)return mm;const r0=r;try{r=C32.flat(r.replace(/<(circle|ellipse|rect|path)(\s[^>]*?)\s(mask|clip-path)="([^"]+)"([^>]*?)\/>/g,'<g $3="$4"><$1$2$5/></g>'));   // 單一形狀直接帶遮罩（城堡的月亮）：外面包一層，放大的時候遮罩才會一起搬
  if(d.sub)d.sub.forEach(([a,b])=>{r=a.slice(0,3)==='re:'?r.replace(new RegExp(a.slice(3),'g'),b):r.split(a).join(b)});
  if(d.gr)Object.keys(d.gr).forEach(q=>{r=r.replace(new RegExp('(<(?:linear|radial)Gradient id="'+q+'"[^>]*>)[\\s\\S]*?(</(?:linear|radial)Gradient>)'),(m,a,b)=>a+d.gr[q].map((c,i,Z)=>`<stop offset="${i/(Z.length-1)}" stop-color="${c}"/>`).join('')+b)});
  if(d.pack)r=pack(r);const art=[];r=r.replace(/<svg [^>]*xMidYMid slice"[^>]*>[\s\S]*?<\/svg>/g,m=>{art.push(m);return `<g data-art="${art.length-1}"></g>`});   // 金框裡她塗的畫：顏色原封不動
  r=C32.vivid(k,r);if(art.length)r=r.replace(/<g data-art="(\d+)"><\/g>/g,(m,i)=>art[+i])}catch(e){console.log('n33c pre',k,e);r=r0}PM.set(r0,r);if(PM.size>8)PM.delete(PM.keys().next().value);return r};g.__c33=1;o[k]=g;return true}
C33.cfg=(k,d)=>{const c={auto:1,vivid:d.v||{s:1.12,g:1.28,b:1.2},light:d.light?{fx:d.light[0],fy:d.light[1],from:d.light[2]}:undefined,water:d.water?undefined:false,maxObjs:0,det:[]};if(d.t==='out')c.haze=false;   // 平的東西（步道、門、紅毯）不要自動加明暗；遠景自己畫，不再蓋霧
 if(d.t==='in'){c.indoor=1;c.wall=1;if(d.win)c.det.push(['c32win',0,0,{win:[d.win,[]],skew:.8,pa:.62,ph:.24,ba:.14}]);c.det.unshift(['c32wall',0,0,{}])}
 if(d.t==='nt'){c.night=1;c.glowR=230;c.det.push(['c32moon',0,0,d.moon||{a:.34}])}if(d.tex)c.tex=d.tex;if(d.o)Object.assign(c,d.o);if(!c.light)delete c.light;if(c.water===undefined)delete c.water;c.det=c.det.concat([['c33ex',0,0,{}]],d.det||[]);return c};
function inst(){let c=0;Object.keys(SCN.CFG).forEach(k=>{if(SCN.CFG[k]&&SCN.CFG[k].water===true)delete SCN.CFG[k].water});   // water:true 工具看不懂（第 2 章夜景版會整張退回舊圖）→ 改成自動找水面
 const CB=typeof CHBG!=='undefined'?CHBG:null;Object.keys(D).forEach(k=>{const d=D[k];if(d.main){const M=SCN.CFG[k];if(M&&!M.__c33){Object.defineProperty(M,'__c33',{value:1,enumerable:false});M.det=(M.det||[]).concat([['c33ex',0,0,{}]]);if(d.o)Object.assign(M,d.o)}c++;return}
  if(!SCN.CFG[k])SCN.CFG[k]=C33.cfg(k,d);[CB].concat((d.objs||[]).map(q=>window[q])).forEach(o=>{if(o&&pre(o,k)&&SCN.wrap(o,k))c++})});return c}
// 第 23 章闖關用的花園是很早以前存起來的舊圖（3.2 升級沒有套到）→ 改成每次拿現在升級好的
const gd23=()=>{try{const R=window.RD40BG;if(R&&typeof R.garden==='function'&&!R.garden.__c33&&typeof CHBG!=='undefined'&&CHBG.garden){const old=R.garden;const g=function(W,H){if(SCN.on===false)return old.apply(this,arguments);const v=window.__mkVeil;window.__mkVeil=1;try{let d=CHBG.garden(W,H);if(H>W)d+=`<rect x="-400" y="0" width="${W+800}" height="${H}" fill="#FFFFFF" opacity=".18"/>`;return d}finally{window.__mkVeil=v}};g.__c33=1;R.garden=g}}catch(e){console.log('n33c garden',e)}};
gd23();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',gd23);if(typeof window.addEventListener==='function')window.addEventListener('load',gd23);   // 舊的那一份是頁面載好才登記的，所以載好再換一次
C33.install=inst;C33.n=inst();
/* ---------- 10. 第 1～11、15、25 章白天版：原本的動物圖示被「夜景變白天」的換色一起變淡，眼睛像不見了 → 換色的時候先拿出來，換好再放回去（原來的顏色） ---------- */
(()=>{const V=window.__v22vis,R0=window.RD40BG,A0=window.A27BG;if(!V||typeof V.uniq!=='function'||!R0||!A0||V.__c33)return;V.__c33=1;const u0=V.uniq;let DAY=0;const ART=[],IDX=new Map();
 const sg=s=>String(s||'').replace(/\bid="[^"]*"|url\(#[^)]*\)|href="#[^"]*"/g,'').replace(/^<svg[^>]*>/,'').slice(0,900);
 // 這幾隻位置不好（浮在樹頂、草莖穿過臉、被裁掉一半）→ 這裡收起來，由場景自己的 K 層畫在好的位置
 const DROP={1:['🐿️','🐰','🦔'],3:['🐱'],4:['🐱'],5:['🐰'],8:['🐰','🐧'],9:['🐰'],11:['🐱']};const DS={};const drop=n=>DS[n]||(DS[n]=(DROP[n]||[]).map(k=>sg(ICONART[k])));
 V.uniq=function(s){if(!DAY)return u0.apply(this,arguments);const t=String(s==null?'':s);const m=/^<svg\b[^>]*>/.exec(t);if(!m)return u0.apply(this,arguments);const q=sg(t);if(drop(DAY).indexOf(q)>=0)return m[0]+'<g></g></svg>';let i=IDX.get(q);if(i==null){i=ART.length;ART.push(t);IDX.set(q,i)}return m[0]+`<g data-c33i="${i}"></g></svg>`};
 const back=s=>typeof s==='string'&&s.indexOf('data-c33i')>=0?s.replace(/<g data-c33i="(\d+)"[^>]*?(?:\/>|><\/g>)/g,(m,i)=>'<g>'+String(u0(ART[+i])).replace(/^<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'')+'</g>'):s;
 const wr=(o,k,n)=>{const f=o[k];if(typeof f!=='function'||f.__c33d)return;const g=function(){const p=DAY;DAY=window.__c33bk1?0:n;let r;try{r=f.apply(this,arguments)}finally{DAY=p}return p?r:back(r)};try{Object.assign(g,f)}catch(e){}g.__c33d=1;o[k]=g};
 const go=()=>Object.keys(A0).forEach(n=>{wr(A0,n,+n);if(R0['d27_'+n])wr(R0,'d27_'+n,+n)});C33.dayfix=go;go();
 const C25=SCN.CFG.d27_25;if(C25)C25.sub=(C25.sub||[]).concat([['re:(<ellipse cx="0" cy="-7" rx="9" ry="6" fill=")#[0-9a-fA-F]{3,6}','$1#B4ACE0'],['re:(<circle cx="7" cy="-13" r="4" fill=")#[0-9a-fA-F]{3,6}','$1#9C94D0'],['re:(<circle cx="8" cy="-14" r="0?\\.9" fill=")#[0-9a-fA-F]{3,6}','$1#2E2450']]);   // 第 25 章的鴿子：眼睛和身體顏色回來
 const C8=SCN.CFG.d27_8;if(C8)C8.sub=(C8.sub||[]).concat([['translate(296 372) scale(1.5)','translate(296 -2400) scale(0.01)'],['translate(520 376) scale(1.4)','translate(520 -2400) scale(0.01)']]);   // 第 8 章：變淡以後像半顆蛋的冰燈收起來（換成雪地小燈籠）
 setTimeout(go,0);if(typeof window.addEventListener==='function')window.addEventListener('load',()=>setTimeout(go,0))})();
/* ---------- 10b. 第 56～60 章闖關（每一關換場景）：中間的小動物原本在白紗下面（眼睛淡淡的），手機橫放還被答案卡蓋到 → 拿到最上面，需要時往下移 ---------- */
try{const R1=window.RD40BG;const up=(k)=>{const f=R1&&R1[k];if(typeof f!=='function'||f.__c33u)return;const g=function(w,h){const r=f.apply(this,arguments);if(typeof r!=='string'||SCN.on===false||h>w*1.05)return r;try{const t=document.createElement('div');t.innerHTML='<svg>'+r+'</svg>';const v=t.firstChild;let o='';
  [...v.querySelectorAll('.a30xwk')].filter(e=>e.querySelector('.blink')).forEach(e=>{const q=e.querySelector('g[transform]');const m=q&&/^translate\((-?[\d.]+)[ ,]+(-?[\d.]+)\)\s*scale\((-?[\d.]+)/.exec(q.getAttribute('transform'));if(!m)return;const y=+m[2],s=Math.abs(+m[3]),lm=h*(w/h>2?.742:.6),d=Math.max(0,Math.min(h*.975,Math.max(y,lm+38*s))-y);e.remove();o+=`<g class="c33k"${d>.5?` transform="translate(0 ${n(d)})"`:''}>${e.outerHTML}</g>`});return o?v.innerHTML+o:r}catch(e){return r}};try{Object.assign(g,f)}catch(e){}g.__c33u=1;R1[k]=g};
 const upAll=()=>['market56','square57','falls58','savanna59','beach60'].forEach(up);upAll();setTimeout(upAll,0);if(typeof window.addEventListener==='function')window.addEventListener('load',()=>setTimeout(upAll,0))}catch(e){console.log('n33c up',e)}
/* ---------- 10c. 誰在借場景：小動物只有「本來就是看場景」的地方才畫 ----------
 *   整張（full）：闖關畫面、開場故事、故事頁、章節地圖、房間窗外（room、home29、living31、study31）、去旅行拍照（cam32）、繪本
 *   沒有小動物（nok）：章節結束慶祝、小劇場、小客人明信片、相簿、世界地圖縮圖 —— 前面已經有角色
 *   只有背景（bg）：其他全部（遊樂園的小遊戲、練習、闖關裡面自己有場景的題目…）只留天空、牆、地面、遠景、光；小動物、前景小東西、框景都不畫 */
const CTXS={story:'full',story19:'full',storyhouse:'full',map:'full',chapters:'full',room:'full',home29:'full',living31:'full',study31:'full',cam32:'full',chend:'nok',finale:'nok',theater93:'nok',visit25:'nok',album:'nok',world:'nok',limit:'nok',title:'nok',pcbox25:'nok'};
let CTX='';const ctx=()=>{if(window.__c33ctx)return window.__c33ctx;if(CTX)return CTX;try{return CTXS[S.screen]||'bg'}catch(e){return 'full'}};
const cutG=(s,re,ok)=>{let o='',p=0,m;re.lastIndex=0;while((m=re.exec(s))){if(m.index<p)continue;o+=s.slice(p,m.index);const t=/<g\b[^>]*?(\/?)>|<\/g>/g;t.lastIndex=m.index;let d=0,q;while((q=t.exec(s))){if(q[0]==='</g>'){if(--d===0)break}else if(!q[1])d++;else if(d===0)break}const e=q?t.lastIndex:s.length;if(ok&&!ok(s.slice(m.index,e)))o+=s.slice(m.index,e);p=e;re.lastIndex=p}return p?o+s.slice(p):s};
// 第 56～70 章別人畫的小朋友（沒有我的記號）：從眼睛（.blink）或頭（.a31xhd，笑瞇瞇的眼睛沒有 .blink）往外找到整隻
const kidsOf=root=>{const out=[],seen=new Set();root.querySelectorAll('.blink,.a31xhd').forEach(b=>{if(b.closest('.c33k,defs'))return;const w=b.closest('.a30xwk,.a31xwk');let t=w;if(!w){let e=b.parentNode;while(e&&e!==root&&e.nodeType===1&&e.tagName.toLowerCase()==='g'){if(/scale\(/.test(e.getAttribute('transform')||'')&&e.childElementCount>=6){if(e.querySelectorAll('.blink').length>2||e.querySelectorAll('.a31xhd').length>1)break;t=e}e=e.parentNode}}if(t&&!seen.has(t)){seen.add(t);out.push(t)}});return out};C33.kidsOf=kidsOf;
const ctxS=(r,c,k)=>{if(typeof r!=='string'||c==='full')return r;try{if(r.indexOf('class="c33')>=0)r=cutG(r,c==='nok'?/<g class="c33k"/g:/<g class="c33[kefp]"/g);if(r.indexOf('class="a30xwk"')>=0)r=cutG(r,/<g class="a30xwk"/g,t=>t.indexOf('class="blink"')>=0);
  if(c==='bg'&&/6\d$/.test(k||'')&&/class="(blink|a31xhd)/.test(r)){const t=document.createElement('div');t.innerHTML='<svg>'+r+'</svg>';const q=kidsOf(t.firstChild);if(q.length){q.forEach(e=>e.remove());r=t.firstChild.innerHTML}}return r}catch(e){return r}};
C33.ctx=ctx;C33.cutS=ctxS;
['c32put','c32front'].forEach(k=>{const I=SCN.LIB[k];if(!I||I.__c33)return;I.__c33=1;const f=I.f;I.f=function(){const r=f.apply(this,arguments);return Array.isArray(r)?r.map(x=>Array.isArray(x)&&typeof x[2]==='string'?[x[0],x[1],`<g class="c33p">${x[2]}</g>`]:x):r}});
const ctxW=(o,k)=>{const f=o&&o[k];if(typeof f!=='function'||f.__c33c)return;const g=function(){const r=f.apply(this,arguments);return ctxS(r,ctx(),k)};try{Object.assign(g,f)}catch(e){}g.__c33c=1;o[k]=g};
const ctxAll=()=>{const ks=[...new Set(Object.keys(SCN.CFG).concat(...['BG56','BG61','BG66'].map(q=>Object.keys(window[q]||{}))))];[typeof CHBG!=='undefined'?CHBG:null,window.RD40BG,window.BG36,window.BG41,window.BG46,window.BG51,window.BG56,window.BG61,window.BG66].forEach(o=>{if(o)ks.forEach(k=>{if(o[k])ctxW(o,k)})})};
const ctxB=()=>{const R=window.RD40BG;if(!R||typeof R.stageBackdrop!=='function'||R.stageBackdrop.__c33c)return;const f=R.stageBackdrop;const g=function(st){const p=CTX;try{CTX=st&&st.classList&&st.classList.contains('stage')&&S.screen==='stage'&&!S.pmode?'full':'bg'}catch(e){}try{return f.apply(this,arguments)}finally{CTX=p}};try{Object.assign(g,f)}catch(e){}g.__c33c=1;R.stageBackdrop=g};
const ctxGo=()=>{ctxAll();ctxB()};ctxGo();setTimeout(ctxGo,0);if(typeof window.addEventListener==='function')window.addEventListener('load',()=>{setTimeout(ctxGo,0);setTimeout(ctxGo,1500)});
/* ---------- 10e. 第 23 章故事頁：踏腳石剛好在兔子和松鼠頭頂，看起來像光圈 → 故事頁不畫（闖關、地圖照舊） ---------- */
try{const C=typeof CHBG!=='undefined'?CHBG:null;const st=()=>{const f=C&&C.garden;if(typeof f!=='function'||f.__c33st)return;const g=function(){const r=f.apply(this,arguments);if(typeof r!=='string'||!/^(story|story19)$/.test(S.screen))return r;try{const t=document.createElement('div');t.innerHTML='<svg>'+r+'</svg>';const L=[...t.querySelectorAll('ellipse')];
  L.forEach((e,i)=>{const b=L[i+1],c=L[i+2];if(!b||!c)return;const v=(q,a)=>parseFloat(q.getAttribute(a));if(e.nextElementSibling!==b||b.nextElementSibling!==c||e.getAttribute('opacity')!=='.55'&&e.getAttribute('opacity')!=='0.55'||c.getAttribute('opacity')!=='.5'&&c.getAttribute('opacity')!=='0.5')return;if(Math.abs(v(e,'rx')/v(b,'rx')-1.05)<.02&&Math.abs(v(c,'rx')/v(b,'rx')-.35)<.02&&Math.abs(v(e,'cx')-v(b,'cx'))<.2){[e,b,c].forEach(q=>q.setAttribute('data-c33st','1'))}});
  const X=t.querySelectorAll('[data-c33st]');X.forEach(q=>q.remove());C33.stones=X.length;return t.firstChild.innerHTML}catch(e){return r}};try{Object.assign(g,f)}catch(e){}g.__c33st=1;C.garden=g};
 st();setTimeout(st,0);if(typeof window.addEventListener==='function')window.addEventListener('load',()=>setTimeout(st,1600))}catch(e){console.log('n33c stone',e)}
/* ---------- 10f. 故事頁：背景小動物收起來以後，場景工具多加在牠腳下的那一塊影子還在（第 52 章第 4 頁）→ 拿掉（小動物自己本來就有影子） ---------- */
try{const orphan=()=>{try{if(!/^(story|story19)$/.test(S.screen))return;document.querySelectorAll('#screen .scene svg.bg').forEach(v=>{const K=[...v.querySelectorAll('.st33bk')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>4);if(!K.length)return;[...v.children].forEach(e=>{if(e.tagName.toLowerCase()!=='ellipse'||!/^url\(#s31/.test(e.getAttribute('fill')||''))return;const r=e.getBoundingClientRect();if(!r.width||r.width/r.height<3)return;const x=r.left+r.width/2,y=r.top+r.height/2;if(K.some(k=>Math.abs(x-k.left-k.width/2)<k.width*.35&&Math.abs(y-k.bottom)<k.height*.2&&r.width<k.width*2.2&&r.width>k.width*.4)){e.remove();C33.orph=(C33.orph||0)+1}})})}catch(e){console.log('n33c orphan',e)}};
 let q=0;const kick=()=>{if(q||!/^(story|story19)$/.test(S.screen))return;q=1;requestAnimationFrame(()=>{q=0;orphan();setTimeout(orphan,160);setTimeout(orphan,620)})};
 const on2=()=>{const el=document.querySelector('#screen');if(!el||el.__c33o2||typeof MutationObserver==='undefined')return;el.__c33o2=1;new MutationObserver(kick).observe(el,{childList:true,subtree:true})};on2();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',on2)}catch(e){console.log('n33c orph',e)}
/* ---------- 10d. 闖關時：被題目、答案卡、遊戲板擋到頭（或擋掉一大半）的小動物先收起來，換題露出來再回來 ---------- */
const settleK=()=>{try{if(S.screen!=='stage')return;const st=document.querySelector('#screen .stage'),bg=st&&st.querySelector(':scope>.rd40sbg');if(!bg)return;const K=bg.__c33K||(bg.__c33K=[...bg.querySelectorAll('.c33k')].concat(kidsOf(bg)));if(!K.length)return;const F=st.getBoundingClientRect(),R=[];
  // 蓋在場景上面、不透明的東西：卡片、題目、板子整塊算；主角、寵物、圖只算身體中間
  const walk=p=>{for(const e of p.children){if(e===bg)continue;const c=getComputedStyle(e);if(c.display==='none'||c.visibility==='hidden'||parseFloat(c.opacity)<.4)continue;const b=e.getBoundingClientRect(),t=e.tagName.toLowerCase();
    if(t==='svg'||t==='img'||t==='canvas'){if(b.height>44&&b.width>24&&b.height<F.height*.8)R.push([b.left+b.width*.2,b.top+b.height*.06,b.right-b.width*.2,b.bottom]);continue}
    const m=/rgba?\(([^)]+)\)/.exec(c.backgroundColor),q=m?m[1].split(','):[],a=q.length?(q[3]==null?1:parseFloat(q[3])):0;if((a>.35||/gradient|url/.test(c.backgroundImage))&&b.width>20&&b.height>16){if(!(b.width>=F.width*.97&&b.height>=F.height*.97)){R.push([b.left,b.top,b.right,b.bottom]);continue}}walk(e)}};walk(st);
  const hit=(x,y)=>x<F.left||x>F.right||y<F.top||y>F.bottom?-1:R.some(q=>x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])?1:0;
  const res=K.map(e=>{const b=e.getBoundingClientRect();if(b.width<6||b.height<8)return 0;let hd=0,hn=0,al=0,n=0;[.12,.3,.52,.74,.92].forEach((v,j)=>[.32,.5,.68].forEach(u=>{const h=hit(b.left+b.width*u,b.top+b.height*v);if(h<0)return;n++;al+=h;if(j<2){hn++;hd+=h}}));return n&&(hn&&hd/hn>=.3||al/n>.4)?1:0});
  K.forEach((e,i)=>{const v=res[i]?'0':'';if(e.style.opacity!==v){e.style.transition='opacity .25s';e.style.opacity=v}});C33.hid=res.reduce((a,b)=>a+b,0)}catch(e){console.log('n33c settle',e)}};C33.settle=settleK;
try{let t1=0,t2=0,last=0;const later=()=>{if(S.screen!=='stage')return;clearTimeout(t2);t2=setTimeout(settleK,1000);if(t1)return;t1=setTimeout(()=>{t1=0;last=Date.now();settleK()},Date.now()-last>1600?260:700)};   // 換題以後看一次、停下來再看一次；一直有小星星在飛的時候，最多 0.7 秒看一次
 const on=()=>{const el=document.querySelector('#screen');if(!el||el.__c33s||typeof MutationObserver==='undefined')return;el.__c33s=1;new MutationObserver(L=>{if(S.screen==='stage'&&L.some(m=>m.type==='childList'&&!(m.target.closest&&m.target.closest('.rd40sbg'))))later()}).observe(el,{childList:true,subtree:true});window.addEventListener('resize',later)};on();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',on)}catch(e){console.log('n33c obs',e)}
/* ---------- 11. 第 38 章小橋：原本架在草地上 → 收起來，改成跨過小溪的橋（場景自己畫） ---------- */
try{const A3=window.A27&&A27.ADD3,P3=window.A27&&A27.P3;if(A3&&P3&&A3.creek38&&!A3.creek38.__c33){const f0=A3.creek38;const g=(w,h,u)=>{const a=f0(w,h,u);return SCN.on===false?a:Object.assign({},a,{fg:a.fg.split(P3.bridge(w*.72,h*.83,u*1.1)).join('')})};try{Object.assign(g,f0)}catch(e){}g.__c33=1;A3.creek38=g}}catch(e){console.log('n33c br',e)}
/* ---------- 12. 答案卡「白色的 V 字」：台灣黑熊換成圓潤全身，胸前的 V 字畫大、畫清楚 ---------- */
try{const vb=()=>{const u='c33v'+(++AN).toString(36);const g=(q,a,b,c)=>`<radialGradient id="${u}${q}" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;const f=q=>`url(#${u}${q})`;
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${g('b','#6A6480','#413C54','#2A2638')}${g('e','#FFFFFF','#FFF8E8','#F2E2C0')}</defs>`+E(50,95.6,27,3.4,'#2A1A4A',OP(.18))
  +E(38.6,90.6,10,6.4,f('b'))+E(61.4,90.6,10,6.4,f('b'))+E(35.6,92.4,4.6,3,'#8A829C',OP(.75))+E(64.4,92.4,4.6,3,'#8A829C',OP(.75))
  +P('M25.4 55Q15 62 16.6 73Q18 80.4 24 78.6Q30.4 76 31.6 66Z',f('b'))+P('M74.6 55Q85 62 83.4 73Q82 80.4 76 78.6Q69.6 76 68.4 66Z',f('b'))
  +P('M50 45Q75 46 76.4 69Q77 90.4 50 91Q23 90.4 23.6 69Q25 46 50 45Z',f('b'))
  +P('M27.4 53.6Q31.4 49.4 36.4 51.6Q43 55.4 50 66.6Q57 55.4 63.6 51.6Q68.6 49.4 72.6 53.6Q74 58.6 69 61.8Q60.6 67.6 54.8 80Q50 86.6 45.2 80Q39.4 67.6 31 61.8Q26 58.6 27.4 53.6Z',f('e'))+L('M33 55.6Q42.4 61.4 50 73.4Q55 65.6 60 60.6','#FFFFFF',2.2,OP(.8))
  +C(26.6,15.6,9,f('b'))+C(73.4,15.6,9,f('b'))+C(26.6,16.4,4.8,'#A07E86')+C(73.4,16.4,4.8,'#A07E86')
  +P('M50 7Q80 8 80 32Q79 54.6 50 55Q21 54.6 20 32Q20 8 50 7Z',f('b'))+E(37,17,9,4.4,'#FFFFFF',' opacity=".2" transform="rotate(-24 37 17)"')
  +E(50,41.4,14,10.4,'#E6C49C')+E(47,38.4,7,3.4,'#FFFFFF',OP(.35))+E(50,36.4,5,3.6,'#1E1A28')+E(48.6,35.2,1.6,.9,'#FFFFFF',OP(.8))+L('M50 40V43.4M50 43.4Q46.6 47.4 43 44.4M50 43.4Q53.4 47.4 57 44.4','#4A3440',1.8)
  +C(36.6,29.6,5.4,'#FFFFFF')+C(63.4,29.6,5.4,'#FFFFFF')+C(37.4,30,4.1,'#1E1A28')+C(62.6,30,4.1,'#1E1A28')+C(38.8,28.4,1.5,'#FFFFFF')+C(64,28.4,1.5,'#FFFFFF')+E(28.6,39.4,4.6,2.8,'#FF9AB0',OP(.55))+E(71.4,39.4,4.6,2.8,'#FF9AB0',OP(.55))+'</svg>'};
 if(typeof ICONART!=='undefined')Object.defineProperty(ICONART,'i:vmark',{configurable:true,enumerable:true,get:vb,set(){}})}catch(e){console.log('n33c vmark',e)}
}catch(e){console.log('n33c',e);window.__c33err=String(e&&e.stack||e)}}).toString()+')()')})();
