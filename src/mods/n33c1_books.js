/* ================= 3.2 補齊（7.2.1）故事書內頁背景（n33c1_books.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 故事屋第 0～16 本（carrot…metro）和第 21、22 本的內頁：背景換成現在的水準；角色、對話泡泡、道具照原本的意思擺，文字、錄音、小問題都不動。
 * 背景兩種來源：① 遊戲裡升級好的場景（小動物先收起來）② 這裡畫的故事書專用背景（房間、臥室、浴室、森林、公園、四季、街道、診間門口、夜窗），再交給 3.1 的升級工具加光和質感。
 * 安全：等紅燈站人行道；只有綠燈才走斑馬線；垃圾車在馬路上、排隊的人在人行道；月台站在黃線後面。診所標誌用愛心，不用十字。
 * 白天的房間＝明亮的暖色；晚上＝點燈的暖色房間，關燈睡覺才用夜晚的紫藍色。
 * window.__c33bk0=1 看改之前的樣子（比對用）。原始碼：qa/v321/c32/bk（python3 build_bk.py 組成本檔），不要直接改這個檔。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
// 檔名排在 n33c_scene.js 前面，所以等場景工具都載好才開始（最多試幾次）
const SCN=window.SCN31,C33=window.C33SCN;if(!SCN||!SCN.CFG||!SCN.wrap||!C33||!C33.cfg||!window.ART99||!ART99.books){if(TRY<40)setTimeout(()=>MAIN(TRY+1),TRY<3?0:100);else console.log('n33c1: 少了要用的東西');return}
const n=v=>{const x=Math.round(v*10)/10;return Object.is(x,-0)?'0':String(x)};
let W=800,H=400,U=1,LT=false,A=null,DZ=null;const X=x=>x,Y=y=>y,IX=x=>x;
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
const bird2=(x,y,k,c='#7EC6F0',f)=>at(x,y,k,E(0,-8,9,7,c)+C(-7,-14,5.6,c)+P('M-12 -14.6L-17 -13L-12 -11.6Z','#FFB03A')+C(-8.4,-15,1.1,'#3A2A4A')+E(2,-8,5,3.4,lt(c,.4))+P('M7 -9L17 -12L15 -5Z',dk(c,.1))+L('M-1 -1V-3M3 -1V-3','#FFB03A',1.4),{f});
const pileS=(x,y,k)=>at(x,y,k,P('M-26 0Q-22 -16 -8 -15Q0 -22 10 -15Q24 -14 27 0Z',WH)+P('M-20 0Q-12 -8 4 -6T24 0Z','#D4E8F8',OP(.8)));
/* 原本故事書的角色、泡泡、小道具（v4.7 ART99 的畫法，抄過來用，樣子不變） */
const H9=(()=>{let U=0;const RK=Math.random().toString(36).slice(2,6);const id=p=>'q9'+p+RK+(++U);
const f=n=>Math.round(n*10)/10;
const stops=st=>st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('');
const lg=(i,st,x2=0,y2=1)=>`<linearGradient id="${i}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`;
const rg=(i,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}">${stops(st)}</radialGradient>`;
const glow=(i,c,a=.7)=>rg(i,[[0,c,a],[.45,c,a*.35],[1,c,0]]);
const star5=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+f(cx+r*Math.cos(a))+' '+f(cy+r*Math.sin(a))}return d+'Z'};
const heartP=(cx,cy,s)=>`M${f(cx)} ${f(cy+s*.9)}C${f(cx-s*1.3)} ${f(cy+s*.1)} ${f(cx-s*.9)} ${f(cy-s*.9)} ${f(cx)} ${f(cy-s*.35)}C${f(cx+s*.9)} ${f(cy-s*.9)} ${f(cx+s*1.3)} ${f(cy+s*.1)} ${f(cx)} ${f(cy+s*.9)}Z`;
const BOY=()=>window.HERO==='prince';
const look=o=>Object.assign({},S.look,o||{});
const pj=()=>look({dress:BOY()?'b_pajama':'pajama',head:'',prop:'',back:'',wrist:''});
const plain=()=>look({prop:'',back:''});
const svgOf=s=>{const m=String(s||'').match(/<svg[\s\S]*<\/svg>/);return m?m[0]:''};
const place=(svg,x,y,w,h,vb,extra)=>{let s=svgOf(svg);if(!s)return '';s=s.replace(/^<svg /,`<svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" preserveAspectRatio="xMidYMax meet" `);if(vb)s=s.replace(/viewBox="[^"]*"/,`viewBox="${vb}"`);if(extra)s=s.replace(/<\/svg>$/,extra+'</svg>');return s};
const skin=()=>{try{return (typeof SKT!=='undefined'&&SKT[S.look.skin])||SKIN}catch(e){return '#FFE4D4'}};
// 主角：cx 中心、fy 腳的位置、h 高度；o.eyes='closed'、o.mouth='open'
function hero(cx,fy,h,lk,o={}){const w=h*120/172;let ex='';const by=BOY()?51:53;
 if(o.eyes==='closed')ex+=[51,69].map(x=>`<ellipse cx="${x}" cy="${by}" rx="6.4" ry="6.2" fill="${skin()}"/><path d="M${x-4.5} ${by+.5}Q${x} ${by+4} ${x+4.5} ${by+.5}" fill="none" stroke="#3A2A5C" stroke-width="1.5" stroke-linecap="round"/>`).join('');
 if(o.mouth==='open')ex+=`<ellipse cx="60" cy="${BOY()?61:63}" rx="4.2" ry="5" fill="#B3364F"/><ellipse cx="60" cy="${BOY()?63:65}" rx="2.6" ry="1.8" fill="#FF8FA3"/>`;
 return place(princess(lk||look()),cx-w/2,fy-h,w,h,null,ex)}
// 主角的臉、手在場景裡的位置
const heroPt=(cx,fy,h,ux,uy)=>{const k=h/172;return [f(cx-60*k+ux*k),f(fy-h+uy*k)]};
function heroHead(cx,cy,w,lk,closed){const h=w*.9;const by=BOY()?51:53;const ex=closed?[51,69].map(x=>`<ellipse cx="${x}" cy="${by}" rx="6.4" ry="6.2" fill="${skin()}"/><path d="M${x-4.5} ${by+.5}Q${x} ${by+4} ${x+4.5} ${by+.5}" fill="none" stroke="#3A2A5C" stroke-width="1.5" stroke-linecap="round"/>`).join(''):'';
 return place(princess(lk||pj()),cx-w/2,cy-h/2,w,h,'22 8 76 68',ex)}
const pet=(cx,fy,w)=>place(myPet(),cx-w/2,fy-w*110/120,w,w*110/120);
const ani=(k,cx,cy,w,flip)=>{const s=place(animal(k),cx-w/2,cy-w/2,w,w);return flip?`<g transform="translate(${f(cx*2)} 0) scale(-1 1)">${s}</g>`:s};
const icon=(e,cx,cy,w,rot)=>{const s=place(ICONART[e],cx-w/2,cy-w/2,w,w);return rot?`<g transform="rotate(${rot} ${f(cx)} ${f(cy)})">${s}</g>`:s};
// ---- 動物角色：現有的頭＋新畫的身體 ----
const BODY={bunny:['#F6F0FF','#FFFFFF','#E3D8F5'],bear:['#C47E4C','#F2C9A0','#9A5E34'],lion:['#F5A83A','#FFE0A0','#D9822A'],squirrel:['#D98E55','#F8D7B5','#B06A38'],hedgehog:['#C9A27E','#F4DCC2','#8B6450'],
 duck:['#FFDF5E','#FFF2B0','#F0B030'],owl:['#A98ADE','#E8DDFF','#7E62B8'],dogshiba:['#E8954A','#FFE6C8','#B86A2A'],dogcorgi:['#E8954A','#FFFFFF','#B86A2A'],dogfu:['#A86E44','#F1D1A8','#7A4A2A'],kitten:['#FFC07A','#FFE8C8','#E09A50'],sheep:['#F4F0FA','#FFFFFF','#B8AFC8']};
function crit(k,x,fy,s,o={}){if(window.ST26CRIT){try{const _r=window.ST26CRIT(k,x,fy,s,o);if(_r)return _r}catch(e){console.log('st26 crit',e)}}const [c,b,dk]=BODY[k]||BODY.bunny;const fl=o.flip?-1:1;const pose=o.pose||'down';
 const arm=(sx,pth)=>`<path d="${pth}" stroke="${o.coat||c}" stroke-width="15" stroke-linecap="round" fill="none"/>`;
 const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="8.5" fill="${b}"/>`;
 let A='';const L=[-30,-92],R=[30,-92];
 const P={down:[[-42,-46],[42,-46]],up:[[-48,-150],[48,-150]],hold:[[-16,-62],[16,-62]],wave:[[-42,-46],[50,-150]],point:[[-42,-46],[70,-92]],hug:[[16,-70],[-16,-74]],hip:[[-42,-60],[42,-60]],mic:[[-42,-46],[14,-110]]}[pose]||[[-42,-46],[42,-46]];
 const [l,r]=P;A+=arm(-1,`M${L[0]} ${L[1]} Q${f((L[0]+l[0])/2-10)} ${f((L[1]+l[1])/2)} ${l[0]} ${l[1]}`)+arm(1,`M${R[0]} ${R[1]} Q${f((R[0]+r[0])/2+10)} ${f((R[1]+r[1])/2)} ${r[0]} ${r[1]}`);
 let g=`<ellipse cx="0" cy="2" rx="40" ry="7" fill="#2A2050" opacity=".14"/>`;
 g+=`<path d="M-22 -30 V-6 Q-22 2 -14 2 H-8 Q-4 2 -4 -6 V-30Z M22 -30 V-6 Q22 2 14 2 H8 Q4 2 4 -6 V-30Z" fill="${o.pants||dk}"/>`;
 if(o.bag)g+=`<rect x="-40" y="-104" width="80" height="66" rx="16" fill="${o.bag}"/>`;
 g+=`<path d="M-32 -102 Q-42 -60 -35 -26 Q0 -16 35 -26 Q42 -60 32 -102 Q0 -116 -32 -102Z" fill="${c}"/><ellipse cx="0" cy="-60" rx="20" ry="26" fill="${b}"/>`;
 if(o.coat)g+=`<path d="M-33 -102 Q-43 -60 -37 -22 H-6 L0 -100 L6 -22 H37 Q43 -60 33 -102 Q0 -114 -33 -102Z" fill="${o.coat}"/><path d="M0 -100 V-22" stroke="${o.trim||'#9FC8F0'}" stroke-width="2"/><rect x="12" y="-70" width="14" height="12" rx="3" fill="none" stroke="${o.trim||'#9FC8F0'}" stroke-width="2"/>`;
 if(o.apron)g+=`<path d="M-22 -92 H22 V-30 Q0 -22 -22 -30Z" fill="${o.apron}"/><path d="M-22 -92 Q0 -84 22 -92" stroke="#fff" stroke-width="2" fill="none"/>`;
 if(o.vest)g+=`<path d="M-33 -100 Q-42 -60 -36 -28 H36 Q42 -60 33 -100 L14 -104 L0 -70 L-14 -104Z" fill="${o.vest}"/><path d="M-36 -54 H36 M-35 -40 H35" stroke="#E8F0F8" stroke-width="5"/>`;
 if(o.shawl)g+=`<path d="M-36 -104 Q0 -60 36 -104 Q20 -82 0 -78 Q-20 -82 -36 -104Z" fill="${o.shawl}"/>`;
 g+=A+hand(l[0],l[1])+hand(r[0],r[1]);
 if(o.cane)g+=`<path d="M${r[0]} ${r[1]} V0 M${r[0]} ${r[1]} q0 -12 -10 -12" stroke="#8A5A3A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 g+=place(animal(k),-52,-206,104,104);
 if(o.scarf)g+=`<path d="M-30 -104 Q0 -92 30 -104 L30 -94 Q0 -82 -30 -94Z" fill="${o.scarf}"/><path d="M14 -96 l8 26 l-12 2Z" fill="${o.scarf}"/>`;
 if(o.glasses)g+=`<g fill="none" stroke="#5A4A7A" stroke-width="3"><circle cx="-12" cy="-148" r="9"/><circle cx="12" cy="-148" r="9"/><path d="M-3 -148 H3"/></g>`;
 if(o.cheek)g+=`<ellipse cx="22" cy="-136" rx="14" ry="11" fill="#FF8FA3" opacity=".75"/>`;
 if(o.band)g+=`<path d="M-44 -150 Q0 -118 44 -150" stroke="#FFFFFF" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 if(o.closed){const E={bear:[[40,54],[61,54]],bunny:[[40,60],[60,60]],squirrel:[[34,58],[54,58]],lion:[[42,47],[58,47]],duck:[[39,52],[61,52]]}[k];const fc=o.face||b;if(E)g+=E.map(([ex,ey])=>{const X=f(-52+ex*1.04),Y=f(-206+ey*1.04);return `<ellipse cx="${X}" cy="${Y}" rx="7" ry="7" fill="${fc}"/><path d="M${X-5} ${Y}Q${X} ${f(+Y+4.5)} ${f(+X+5)} ${Y}" stroke="#3A2A5C" stroke-width="2" fill="none" stroke-linecap="round"/>`}).join('')}
 if(o.item)g+=o.item;
 s*=1.1;return `<g transform="translate(${f(x)} ${f(fy)}) scale(${f(s*fl*100)/100} ${f(s*100)/100})">${g}</g>`}
// ---- 小物件 ----
const bubble=(x,y,r)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#FFFFFF" fill-opacity=".55" stroke="#BFE6FF" stroke-width="1.2"/><circle cx="${f(x-r*.35)}" cy="${f(y-r*.35)}" r="${f(r*.22)}" fill="#fff"/>`;
const sparkles=(pts,c='#FFD24D')=>pts.map(([x,y,r])=>`<path d="${star5(x,y,r||7)}" fill="${c}"/>`).join('');
const hearts=(pts,c='#FF6F8E')=>pts.map(([x,y,s])=>`<path d="${heartP(x,y,s||9)}" fill="${c}"/>`).join('');
const say=(x,y,w,h,inner,tail='l')=>{const tx=tail==='l'?x+w*.25:x+w*.75;return `<g><path d="M${x+16} ${y}H${x+w-16}Q${x+w} ${y} ${x+w} ${y+16}V${y+h-16}Q${x+w} ${y+h} ${x+w-16} ${y+h}H${tx+12}L${tail==='l'?tx-10:tx+16} ${y+h+18}L${tx-6} ${y+h}H${x+16}Q${x} ${y+h} ${x} ${y+h-16}V${y+16}Q${x} ${y} ${x+16} ${y}Z" fill="#FFFFFF" stroke="#D8CCF2" stroke-width="2.5"/>${inner}</g>`};
const lines=(pts,c='#FFFFFF',w=4)=>`<g stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none">${pts.map(p=>`<path d="${p}"/>`).join('')}</g>`;
const moon=(x,y,r,c='#FFF4C8')=>`<path d="M${f(x)} ${f(y-r)}A${r} ${r} 0 1 0 ${f(x+r*.9)} ${f(y+r*.45)}A${f(r*.78)} ${f(r*.78)} 0 1 1 ${f(x)} ${f(y-r)}Z" fill="${c}"/>`;
const sun=(x,y,r)=>{const g=id('s');return `<defs>${glow(g,'#FFF1B0',.85)}</defs><circle cx="${x}" cy="${y}" r="${r*3}" fill="url(#${g})"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFD84D"/>`};
const cloud=(x,y,w,c='#FFFFFF',op=1)=>`<path d="M${f(x)} ${f(y)}h${f(w)}q${f(w*.12)} 0 ${f(w*.1)} ${f(-w*.14)}q${f(-w*.04)} ${f(-w*.2)} ${f(-w*.26)} ${f(-w*.16)}q${f(-w*.1)} ${f(-w*.24)} ${f(-w*.34)} ${f(-w*.12)}q${f(-w*.26)} ${f(-w*.1)} ${f(-w*.3)} ${f(w*.14)}q${f(-w*.2)} ${f(w*.06)} ${f(-w*.14)} ${f(w*.28)}Z" fill="${c}" opacity="${op}"/>`;
const tree=(x,fy,s,c='#5FBF6E',c2='#8FDB8A')=>`<g transform="translate(${x} ${fy}) scale(${s})"><path d="M-9 0 V-70 Q-9 -78 0 -80 Q9 -78 9 -70 V0Z" fill="#9A6A44"/><circle cx="0" cy="-110" r="46" fill="${c}"/><circle cx="-34" cy="-86" r="30" fill="${c}"/><circle cx="34" cy="-86" r="30" fill="${c}"/><circle cx="-12" cy="-126" r="20" fill="${c2}" opacity=".7"/></g>`;
const flowers=(pts)=>pts.map(([x,y,c])=>`<g transform="translate(${x} ${y})"><path d="M0 0 V12" stroke="#4FA85E" stroke-width="2.4"/>${[0,72,144,216,288].map(a=>`<circle cx="${f(5*Math.cos(a*Math.PI/180))}" cy="${f(5*Math.sin(a*Math.PI/180))}" r="4" fill="${c}"/>`).join('')}<circle r="3" fill="#FFE27A"/></g>`).join('');
const carrot=(x,y,s,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-22 -10 Q0 -20 22 -10 L4 96 Q0 104 -4 96Z" fill="#FF8A2E"/><path d="M-14 6 H4 M-10 26 H8 M-6 48 H6 M-3 70 H4" stroke="#E06A12" stroke-width="3" stroke-linecap="round"/><path d="M0 -14 Q-20 -50 -30 -46 Q-16 -30 -4 -14 M0 -14 Q0 -56 10 -60 Q10 -34 4 -14 M2 -14 Q24 -46 34 -40 Q18 -28 6 -12" fill="#4FB86A"/></g>`;
const snail=(x,fy,s,flip)=>window.CAST5&&CAST5.wired&&window.SEA33&&SEA33.extra?`<g transform="translate(${x} ${fy}) scale(${flip?-s:s} ${s}) translate(-64 -123) scale(1.34)">${String(SEA33.extra.snail()).replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</g>`:`<g transform="translate(${x} ${fy}) scale(${flip?-s:s} ${s})"><path d="M-46 0 Q-50 -14 -38 -16 L30 -16 Q44 -16 50 -34 Q54 -46 62 -40 Q66 -30 58 -14 Q50 0 30 0Z" fill="#F2D27A"/><path d="M56 -40 L52 -58 M62 -40 L66 -58" stroke="#E0B85A" stroke-width="3" stroke-linecap="round"/><circle cx="52" cy="-60" r="4" fill="#3A2A5C"/><circle cx="66" cy="-60" r="4" fill="#3A2A5C"/><circle cx="-6" cy="-40" r="32" fill="#D98A5A"/><path d="M-6 -40 m-22 0 a22 22 0 1 1 22 22 a15 15 0 1 1 -15 -15 a8 8 0 1 1 8 8" stroke="#A8603A" stroke-width="4" fill="none"/><circle cx="58" cy="-26" r="2" fill="#3A2A5C"/><path d="M52 -18 q5 4 10 0" stroke="#3A2A5C" stroke-width="2" fill="none"/></g>`;
const ball=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FF6F7A"/><path d="M${x-r} ${y} Q${x} ${y-r*.6} ${x+r} ${y} M${x} ${y-r} Q${x+r*.5} ${y} ${x} ${y+r}" stroke="#FFFFFF" stroke-width="${f(r*.18)}" fill="none"/>`;
const vase=(x,fy,s,broken)=>broken?`<g transform="translate(${x} ${fy}) scale(${s})"><path d="M-30 0 L-18 -18 L-6 -4Z" fill="#7FB8FF"/><path d="M0 0 L10 -22 L22 -2Z" fill="#9FCBFF"/><path d="M26 0 L36 -10 L42 0Z" fill="#7FB8FF"/><path d="M-44 0 l6 -8 l6 8Z" fill="#9FCBFF"/>${flowers([[-60,-6,'#FF8FB1']])}</g>`:`<g transform="translate(${x} ${fy}) scale(${s})"><path d="M-16 0 Q-26 -30 -12 -50 V-62 H12 V-50 Q26 -30 16 0Z" fill="#7FB8FF"/><path d="M-12 -40 H12" stroke="#fff" stroke-width="3"/>${flowers([[-8,-76,'#FF8FB1'],[8,-80,'#FFD24D']])}</g>`;
const pot=(x,fy,s,fl='🌻')=>`<g transform="translate(${x} ${fy}) scale(${s})"><path d="M-26 -40 H26 L20 0 H-20Z" fill="#E8905A"/><rect x="-30" y="-48" width="60" height="12" rx="4" fill="#F2A878"/></g>${icon(fl,x,fy-40*s-34*s,72*s)}`;
const blocks=(x,fy,fall)=>{const C=['#FF8FB1','#7FC8FF','#FFD24D','#9FE6A8','#B99CFF'];return fall?C.map((c,i)=>`<rect x="${x-60+i*26}" y="${fy-22-(i%2)*8}" width="24" height="22" rx="4" fill="${c}" transform="rotate(${(i-2)*14} ${x-48+i*26} ${fy-10})"/>`).join(''):C.map((c,i)=>`<rect x="${x-12}" y="${fy-24*(i+1)}" width="26" height="23" rx="4" fill="${c}"/>`).join('')};
const bunting=(y,x0=0,x1=800)=>{let d=`<path d="M${x0} ${y} Q${(x0+x1)/2} ${y+30} ${x1} ${y}" stroke="#B99CFF" stroke-width="2" fill="none"/>`;const C=['#FF8FB1','#FFD24D','#7FC8FF','#9FE6A8'];for(let i=0;i<14;i++){const t=(i+.5)/14,x=x0+(x1-x0)*t,yy=y+30*4*t*(1-t)*1;d+=`<path d="M${f(x-10)} ${f(yy)} L${f(x+10)} ${f(yy)} L${f(x)} ${f(yy+20)}Z" fill="${C[i%4]}"/>`}return d};
const truck=(x,fy,s,kind)=>{const c=kind==='fire'?'#E8403A':kind==='recycle'?'#3AA0D8':'#F2F2F2',c2=kind==='trash'?'#FFC83A':'#FFFFFF';
 return `<g transform="translate(${x} ${fy}) scale(${s})"><rect x="-120" y="-90" width="160" height="70" rx="10" fill="${c}"/><path d="M40 -76 H80 Q96 -76 100 -60 L108 -36 V-20 H40Z" fill="${c}"/><path d="M50 -70 H78 Q86 -70 90 -60 L96 -44 H50Z" fill="#BFE6FF"/><rect x="-120" y="-50" width="160" height="12" fill="${c2}"/>${kind==='recycle'?`<path d="M-56 -72 l10 -14 l10 14Z M-66 -56 l-8 -14 h16Z M-30 -56 l8 -14 h-16Z" fill="#FFFFFF" opacity=".9"/>`:''}${kind==='fire'?`<rect x="-112" y="-108" width="130" height="10" rx="4" fill="#C9D0E2"/><path d="M-100 -108 V-98 M-80 -108 V-98 M-60 -108 V-98 M-40 -108 V-98 M-20 -108 V-98 M0 -108 V-98" stroke="#9AA6C2" stroke-width="3"/><rect x="30" y="-92" width="20" height="8" rx="3" fill="#4F7AE8"/>`:''}<circle cx="-80" cy="-14" r="17" fill="#3A3A5A"/><circle cx="-80" cy="-14" r="7" fill="#C9D0E2"/><circle cx="64" cy="-14" r="17" fill="#3A3A5A"/><circle cx="64" cy="-14" r="7" fill="#C9D0E2"/><rect x="96" y="-36" width="10" height="8" rx="2" fill="#FFE27A"/></g>`};
const notes=(pts,c='#7A5AC0')=>pts.map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M0 0 V-22 L14 -26 V-4" stroke="${c}" stroke-width="3" fill="none"/><ellipse cx="-4" cy="0" rx="6" ry="4.5" fill="${c}"/><ellipse cx="10" cy="-4" rx="6" ry="4.5" fill="${c}"/></g>`).join('');
const moodCloud=(x,y,c,o={})=>{let d='';if(o.rain)d+=lines([0,1,2].map(i=>`M${x-24+i*24} ${y+26} l-4 14`),'#6FA8E8',4);
 if(c==='rainbow'){const g=id('m');d+=`<defs>${lg(g,[[0,'#FF8FB1'],[.33,'#FFD24D'],[.66,'#7FD8A8'],[1,'#7FB8FF']],1,0)}</defs>`+cloud(x-50,y+18,100,`url(#${g})`)}else d+=cloud(x-50,y+18,100,c);
 d+=`<circle cx="${x-14}" cy="${y+2}" r="3" fill="#3A2A5C"/><circle cx="${x+14}" cy="${y+2}" r="3" fill="#3A2A5C"/>`;
 d+=o.face==='sad'?`<path d="M${x-8} ${y+14} q8 -6 16 0" stroke="#3A2A5C" stroke-width="2.5" fill="none"/>`:o.face==='mad'?`<path d="M${x-8} ${y+13} h16" stroke="#3A2A5C" stroke-width="2.5"/><path d="M${x-20} ${y-6} l10 4 M${x+20} ${y-6} l-10 4" stroke="#3A2A5C" stroke-width="2.5"/>`:o.face==='calm'?`<path d="M${x-6} ${y+12} h12" stroke="#3A2A5C" stroke-width="2.5"/>`:`<path d="M${x-8} ${y+10} q8 8 16 0" stroke="#3A2A5C" stroke-width="2.5" fill="none"/>`;
 if(o.spark)d+=lines([`M${x+50} ${y-16} l12 -10`,`M${x+54} ${y} l16 0`,`M${x-50} ${y-16} l-12 -10`],'#FF6F5E',4);
 return d};
const tub=(back)=>back?`<ellipse cx="420" cy="368" rx="210" ry="18" fill="#7FB0C8" opacity=".35"/>`:`<path d="M232 256 H608 Q600 352 540 360 H300 Q240 352 232 256Z" fill="#FFFFFF" stroke="#B8CCE6" stroke-width="3"/><rect x="222" y="246" width="396" height="20" rx="10" fill="#FFFFFF" stroke="#B8CCE6" stroke-width="3"/><path d="M290 360 l-12 22 h16 l8 -20Z M550 360 l12 22 h-16 l-8 -20Z" fill="#E8B860"/><path d="M240 252 Q258 222 282 240 Q300 214 326 236 Q342 214 366 238 L470 238 Q492 214 516 236 Q540 216 560 240 Q584 222 600 252Z" fill="#FFFFFF"/>`;
const rubberDuck=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="8" rx="20" ry="12" fill="#FFD84D"/><circle cx="12" cy="-6" r="10" fill="#FFD84D"/><path d="M20 -6 l10 3 -10 3Z" fill="#FF9A3C"/><circle cx="14" cy="-9" r="1.8" fill="#3A2A5C"/></g>`;
const body2=(x,y,s,coat,trim)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-30 0 Q-36 60 -34 92 H34 Q36 60 30 0 Q0 -12 -30 0Z" fill="${coat}"/><path d="M0 -4 V90" stroke="${trim}" stroke-width="2"/><path d="M-30 6 Q-48 40 -40 62" stroke="${coat}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M30 6 Q48 40 40 62" stroke="${coat}" stroke-width="16" stroke-linecap="round" fill="none"/><rect x="-26" y="92" width="18" height="16" rx="6" fill="#5A4A7A"/><rect x="8" y="92" width="18" height="16" rx="6" fill="#5A4A7A"/><rect x="10" y="34" width="14" height="12" rx="3" fill="none" stroke="${trim}" stroke-width="2"/></g>`;
const owlDoc=(x,fy,s,o={})=>(window.ST26DOC&&window.ST26DOC('owl',x,fy,s,o))||`<g transform="translate(${x} ${fy}) scale(${s})">${body2(0,-110,1,'#FFFFFF','#7FC8FF')}${place(animal('owl'),-52,-210,104,104)}${o.scope!==false?'<path d="M-15 -98 q-8 -10 -4 -18 M15 -98 q8 -10 4 -18" stroke="#3A6AB8" stroke-width="4" fill="none"/>':''}</g>`;
const nurse=(x,fy,s)=>(window.ST26DOC&&window.ST26DOC('nurse',x,fy,s,{}))||`<g transform="translate(${x} ${fy}) scale(${s})">${body2(0,-108,.9,'#FFFFFF','#FF8FB1')}${place(animal('bunny'),-37,-174,74,74)}</g>`;
const zz=(x,y)=>`<text x="${x}" y="${y}" font-size="26" font-weight="700" fill="#FFF4C8" opacity=".9">z</text><text x="${x+20}" y="${y-24}" font-size="20" font-weight="700" fill="#FFF4C8" opacity=".7">z</text>`;
const sweat=(x,y)=>`<path d="M${x} ${y} q-7 10 0 14 q7 -4 0 -14Z" fill="#9FD8FF"/>`;
const ache=(x,y)=>lines([`M${x} ${y} l10 -10`,`M${x+6} ${y+10} l14 -4`,`M${x-4} ${y-6} l2 -14`],'#FF5A5A',4);
const motion=(x,y,dir=1)=>lines([0,1,2].map(i=>`M${x} ${y+i*14} h${-30*dir}`),'#FFFFFF',4);
const momSq=(x,fy,o={})=>crit('squirrel',x,fy,.98,Object.assign({apron:'#FF9FC6'},o));
const momDuck=(x,fy,o={})=>crit('duck',x,fy,1,Object.assign({scarf:'#FF8FB1'},o));
const police=(x,fy,s,o={})=>crit('dogcorgi',x,fy,s,Object.assign({coat:'#3A5AA8',trim:'#FFD24D'},o));
const fireDog=(x,fy,s,o={})=>crit('dogshiba',x,fy,s,Object.assign({coat:'#E8403A',trim:'#FFD24D'},o));
const kitten=(x,y,w)=>ani('kitten',x,y,w);
const fbAt=(k,o,cx,fy,h,head)=>{if(window.ST26FB){try{const _r=window.ST26FB(k,o||{},cx,fy,h);if(_r)return _r}catch(e){console.log('st26 fb',e)}}let b='';try{b=(typeof window.roundBody==='function'&&window.roundBody(k,o&&o.pose==='wave'?'wave':'stand'))||(typeof window.fullBody==='function'?window.fullBody(k,o||{}):'')}catch(e){}return b?place(b,cx-h*.5,fy-h*.96,h,h):head()};
const tPolice=(x,fy,s,o={})=>crit('dogcorgi',x,fy,s,Object.assign({vest:'#C6E84A'},o));
const mood=(cx,fy,h,c,o)=>moodCloud(cx,fy-h-44,c,o);
const cleaner=(x,fy,s,o={})=>crit('dogfu',x,fy,s,Object.assign({vest:'#FFB020'},o));
const grandma=(x,fy,s,o={})=>crit('bunny',x,fy,s,Object.assign({glasses:1,shawl:'#C8A0D8',pose:'down'},o));
return {crit,hero,heroPt,heroHead,pet,ani,icon,bubble,sparkles,hearts,say,lines,carrot,snail,ball,vase,pot,blocks,notes,moodCloud,rubberDuck,owlDoc,nurse,zz,sweat,ache,motion,fbAt,place,look,pj,plain,skin,momSq,momDuck,police,fireDog,kitten,tPolice,cleaner,grandma,mood,rg}})();
const sunI2=(x,y,r)=>[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*.01745),s=Math.sin(a*.01745);return L(`M${n(x+c*r*1.4)} ${n(y+s*r*1.4)}L${n(x+c*r*1.8)} ${n(y+s*r*1.8)}`,'#FFB82E',3)}).join('')+C(x,y,r,'#FFD84D')+HI(x-r*.3,y-r*.35,r*.3,r*.2,.7);
const moonI2=(x,y,r)=>P(`M${n(x+r*.2)} ${n(y-r)}A${r} ${r} 0 1 0 ${n(x+r)} ${n(y+r*.4)}A${n(r*.82)} ${n(r*.82)} 0 0 1 ${n(x+r*.2)} ${n(y-r)}Z`,'#FFC93C');
const half9=(s,cy)=>`<defs><clipPath id="bk3hf"><rect x="-400" y="-400" width="1600" height="${400+cy}"/></clipPath></defs><g clip-path="url(#bk3hf)">${s}</g>`;
const grad15=c=>lt(c,.12);
/* ================= 故事書專用背景（800×400；地板線 y=300） ================= */
const FW=(y,h,f)=>R(-400,y,1600,h,f);
let CN=0;const clipR=(x,y,w,h,r,s)=>{const i=A.id('cp'+(++CN));A.defs(`<clipPath id="${i}"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}"/></clipPath>`);return `<g clip-path="url(#${i})">${s}</g>`};
const NC=['#FFF6D0','#FFE9A8'];
const starsN=(seed,m,x0,x1,y0,y1,k=1)=>{const r=rng(seed*7919+13);for(let i=0;i<9;i++)r();let a='',b='';const nx=Math.max(2,Math.round(Math.sqrt(m*(x1-x0)/(y1-y0)))),ny=Math.max(2,Math.ceil(m/nx));for(let i=0;i<m;i++){const x=x0+(x1-x0)*((i%nx)+.1+r()*.8)/nx,y=y0+(y1-y0)*(Math.floor(i/nx)+.1+r()*.8)/ny,q=(1.6+r()*2.6)*k;if(i%4===0)a+=starD(x,y,q*1.7);else b+=`M${n(x-q*.5)} ${n(y)}a${n(q*.5)} ${n(q*.5)} 0 1 0 ${n(q)} 0a${n(q*.5)} ${n(q*.5)} 0 1 0 ${n(-q)} 0`}return P(a,NC[0])+P(b,NC[0],OP(.75))};
const snowB=(seed,m)=>{const r=rng(seed*7919+13);for(let i=0;i<9;i++)r();let d='';const nx=Math.round(Math.sqrt(m*2.6));for(let i=0;i<m;i++){const x=800*((i%nx)+r())/nx,y=8+290*(Math.floor(i/nx)+r())/Math.ceil(m/nx),q=2+r()*3.4;d+=`M${n(x-q)} ${n(y)}a${n(q)} ${n(q)} 0 1 0 ${n(q*2)} 0a${n(q)} ${n(q)} 0 1 0 ${n(-q*2)} 0`}return P(d,WH,OP(.95))};
const moonB=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*3}" fill="${grad('mnh',[[0,'#FFF4C8',.6],[.4,'#FFF4C8',.22],[1,'#FFF4C8',0]],{rad:1})}"/>`+P(`M${n(x+r*.3)} ${n(y-r)}A${r} ${r} 0 1 0 ${n(x+r)} ${n(y+r*.35)}A${n(r*.8)} ${n(r*.8)} 0 0 1 ${n(x+r*.3)} ${n(y-r)}Z`,'#FFF2B8')+E(x-r*.5,y+r*.2,r*.16,r*.24,WH,OP(.6));
const sunB=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*3.2}" fill="${grad('snh',[[0,'#FFF3B0',.85],[.45,'#FFF3B0',.3],[1,'#FFF3B0',0]],{rad:1})}"/>`+C(x,y,r,'#FFD84D')+C(x,y,r*.8,'#FFE27A')+HI(x-r*.34,y-r*.36,r*.3,r*.2,.75);
/* 窗戶：t＝day／night／rain／rbow／eve；ct＝窗簾顏色（0＝沒有）；arch＝拱形 */
const winB=(x,y,w,h,o={})=>{const t=o.t||'day',nt=t==='night';const sk={day:['#86D0FF','#E4F6FF'],night:['#20286E','#5E60C4'],rain:['#A4B8D6','#D6E2EF'],rbow:['#92D6FF','#EEFAFF'],eve:['#7E72DC','#FFC4B4']}[t];const gy=y+h,cx=x+w/2;
 let s=R(x,y,w,h,grad('wn'+t,[[0,sk[0]],[1,sk[1]]]));
 if(nt)s+=starsN(o.sd||7,16,x+4,x+w-4,y+4,y+h*.6,.8)+moonB(x+w*.7,y+h*.3,h*.13);
 else if(t==='rain')s+=T(x+w*.3,y+h*.3,w/210,P('M-62 8Q-70 -10 -46 -14Q-40 -36 -14 -30Q2 -50 28 -34Q56 -38 56 -14Q76 -8 66 8Z','#8E9CB8'))+T(x+w*.76,y+h*.24,w/260,P('M-62 8Q-70 -10 -46 -14Q-40 -36 -14 -30Q2 -50 28 -34Q56 -38 56 -14Q76 -8 66 8Z','#A4B0C8'));
 else{s+=C(x+w*.76,y+h*.22,h*.24,'#FFF3B0',OP(.4))+C(x+w*.76,y+h*.22,h*.12,t==='eve'?'#FFE0A0':'#FFD84D')+T(x+w*.28,y+h*.3,w/230,P('M-62 8Q-70 -10 -46 -14Q-40 -36 -14 -30Q2 -50 28 -34Q56 -38 56 -14Q76 -8 66 8Z',WH,OP(.95)));
  if(t==='rbow')s+=['#FF9AB0','#FFC27A','#FFE98A','#A8E6A0','#9AD0FF','#C8B0F8'].map((c,i)=>`<path d="M${n(x+w*.06+i*4)} ${n(gy-h*.12)}A${n(w*.44-i*4)} ${n(h*.62-i*4)} 0 0 1 ${n(x+w*.94-i*4)} ${n(gy-h*.12)}" stroke="${c}" stroke-width="4.4" fill="none"/>`).join('')}
 const g1=nt?'#3E4696':t==='rain'?'#8EB49A':'#A6E090',g2=nt?'#2E3678':t==='rain'?'#74A084':'#7ACB72';
 s+=P(`M${x} ${n(gy-h*.2)}Q${n(x+w*.28)} ${n(gy-h*.36)} ${n(x+w*.56)} ${n(gy-h*.2)}T${n(x+w)} ${n(gy-h*.24)}V${gy}H${x}Z`,g1)+[[.16,.2,0],[.36,.24,1],[.86,.22,0]].map(([a,b,c])=>R(x+w*a-1.4,gy-h*b,2.8,h*.12,nt?'#2A2E66':'#A8744A')+C(x+w*a,gy-h*(b+.06),h*.1,nt?'#363E88':t==='rain'?'#6A9A7A':c?'#FFB8CC':'#6CC072')+C(x+w*a-h*.03,gy-h*(b+.09),h*.05,nt?'#4A52A0':t==='rain'?'#86B090':c?'#FFD4E0':'#A2E092')).join('')+R(x+w*.56,gy-h*.26,w*.13,h*.16,nt?'#4A4E9E':'#FFE8C8')+P(`M${n(x+w*.53)} ${n(gy-h*.26)}L${n(x+w*.625)} ${n(gy-h*.38)}L${n(x+w*.72)} ${n(gy-h*.26)}Z`,nt?'#5A4E9E':'#FF9A84')+R(x+w*.6,gy-h*.22,w*.05,h*.07,nt?'#FFE08A':'#9AD4F4',1)+P(`M${x} ${n(gy-h*.1)}Q${cx} ${n(gy-h*.2)} ${x+w} ${n(gy-h*.08)}V${gy}H${x}Z`,g2);
 if(t==='rain'){const r=rng(31);let d='';for(let i=0;i<22;i++){const a=x+r()*w,b=y+r()*h*.8;d+=`M${n(a)} ${n(b)}l-3 10`}s+=L(d,'#F4FAFF',1.8,OP(.85))}
 const fr=o.fr||(nt?'#E8DCFF':WH),rx=o.arch?Math.min(w,h)*.46:10;
 let g=R(x-9,y-9,w+18,h+18,dk(fr,.14),rx+6)+R(x-8,y-9,w+16,h+16,fr,rx+5)+clipR(x,y,w,h,rx,s+R(cx-3,y,6,h,fr)+R(x,y+h*.52-3,w,6,fr)+P(`M${n(x+w*.08)} ${n(y+h*.5)}L${n(x+w*.3)} ${y}H${n(x+w*.4)}L${n(x+w*.14)} ${n(y+h*.6)}Z`,WH,OP(nt?.08:.22)))+R(x-16,gy+7,w+32,9,fr,3)+R(x-16,gy+13,w+32,3,dk(fr,.12),1.5);
 if(o.pl!==0)g+=T(x+w*.16,gy+8,.9,ITEM.plant());
 if(o.ct){const c=o.ct,d2=dk(c,.14),l2=lt(c,.3),ch=h+44,ty=y-22;[-1,1].forEach(sd=>{const x0=sd<0?x-30:x+w+30,q=v=>n(x0-sd*v);g+=P(`M${q(-6)} ${ty}H${q(34)}Q${q(32)} ${n(ty+ch*.4)} ${q(12)} ${n(ty+ch*.62)}Q${q(26)} ${n(ty+ch*.84)} ${q(22)} ${n(ty+ch)}H${q(-10)}Q${q(-2)} ${n(ty+ch*.6)} ${q(-6)} ${ty}Z`,c)+L(`M${q(6)} ${ty+4}Q${q(8)} ${n(ty+ch*.4)} ${q(2)} ${n(ty+ch*.6)}M${q(18)} ${ty+4}Q${q(18)} ${n(ty+ch*.36)} ${q(6)} ${n(ty+ch*.6)}M${q(2)} ${n(ty+ch*.68)}Q${q(8)} ${n(ty+ch*.84)} ${q(6)} ${n(ty+ch-4)}`,d2,2,OP(.6))+L(`M${q(27)} ${ty+4}Q${q(26)} ${n(ty+ch*.34)} ${q(14)} ${n(ty+ch*.54)}`,l2,2.4,OP(.8))+R(Math.min(x0-sd*-8,x0-sd*18),ty+ch*.6,26,7,'#FFE08A',3.5)});
  g+=R(x-46,ty-9,w+92,7,'#D9A25E',3.5)+C(x-47,ty-5.5,6,'#F0C27A')+C(x+w+47,ty-5.5,6,'#F0C27A')}
 return g};
/* 家具 */
const rugB=(x,y,rx,ry,c)=>rug(x,y,rx,ry,'star',c);
const sofaB=(x,fy,c,o={})=>{const d=dk(c,.16),l=lt(c,.26),k=o.k||1;return T(x,fy,k,E(0,1,136,7,'#2A1A4A',OP(.14))+[-108,96].map(a=>R(a,-14,12,14,'#8E5E3A',3)).join('')+R(-112,-112,224,84,grad('sf'+c.slice(1),[[0,l],[1,c]]),32)+R(-100,-104,200,8,WH,4,OP(.28))+L('M0 -104V-62',d,2,OP(.5))+R(-104,-66,102,36,l,13)+R(2,-66,102,36,l,13)+R(-98,-62,90,6,WH,3,OP(.35))+R(8,-62,90,6,WH,3,OP(.35))+R(-112,-38,224,28,grad('sg'+c.slice(1),[[0,c],[1,d]]),11)+R(-134,-76,38,68,grad('sh'+c.slice(1),[[0,l],[1,d]]),17)+R(96,-76,38,68,grad('sh'+c.slice(1),[[0,l],[1,d]]),17)+(o.pil===0?'':T(-66,-78,1,`<g transform="rotate(-10)">${R(-18,-17,36,34,'#FFE08A',9)}${P(starD(0,0,9),WH)}</g>`)+T(66,-78,1,`<g transform="rotate(9)">${R(-18,-17,36,34,'#FFB0C8',9)}${P(heartD(0,0,8),WH)}</g>`)))};
const caseB=(x,fy,o={})=>{const nt=o.n,c=nt?'#8A6A9E':'#D89A60',d=dk(c,.22),b=nt?'#5E4A86':'#F3D3A4';const its=o.its||[['books','bookl'],['duck','plant','jar'],['blk','globe']];return at(x,fy,1,E(0,1,68,5,'#2A1A4A',OP(.14))+R(-62,-168,124,168,grad('cs'+(nt?1:0),[[0,lt(c,.16)],[1,c]]),9)+R(-54,-160,108,152,b,5)+[-112,-60,-8].map((y,i)=>its[i].map((it,j)=>T(-54+108*(j+.5)/its[i].length,y,1.32,ITEM[it]())).join('')+R(-54,y,108,6,c)+R(-54,y+5,108,2.4,d,0,OP(.5))).join('')+R(-62,-172,124,8,lt(c,.22),4)+L('M-57 -160V-10',WH,1.6,OP(.3))+T(0,-172,1.5,ITEM.trophy()))};
// 床：x＝左邊；床頭上緣 y≈190，床墊 y 262～330；q＝有沒有鋪好的被子（角色要躺進去的時候 q:0，被子畫在角色前面）
const bedB=(x,o={})=>{const nt=o.n,c=o.c||'#FFA6CA',wd=nt?'#A07AAE':'#E0A468',w2=dk(wd,.2);const sh=nt?'#D6CCF2':WH;
 let s=E(x+105,374,132,8,'#2A1A4A',OP(.16))+P(`M${x-10} 372V236Q${x-10} 192 ${x+38} 188H${x+172}Q${x+220} 192 ${x+220} 236V372Z`,grad('bd'+(nt?1:0),[[0,lt(wd,.2)],[1,wd]]))+P(`M${x+4} 300V240Q${x+4} 206 ${x+42} 203H${x+168}Q${x+206} 206 ${x+206} 240V300Z`,lt(wd,.38),OP(nt?.5:.85))+P(starD(x+105,232,15),'#FFE08A',OP(nt?.75:1))+C(x+64,236,4,WH,OP(.6))+C(x+146,236,4,WH,OP(.6))+C(x-4,186,8,lt(wd,.2))+C(x+214,186,8,lt(wd,.2));
 s+=R(x-8,262,226,74,sh,17)+R(x-8,318,226,18,dk(sh,.1),8)+E(x+56,264,50,20,nt?'#EEE8FF':WH)+E(x+56,271,44,10,dk(sh,.07),OP(.7))+L(`M${x+22} 258q14 -8 30 -6`,WH,3,OP(.8));
 if(o.q!==0)s+=P(`M${x+92} 264Q${x+150} 250 ${x+222} 264L${x+226} 338Q${x+150} 350 ${x+72} 338Q${x+74} 292 ${x+92} 264Z`,grad('qt'+c.slice(1),[[0,lt(c,.22)],[1,c]]))+P(`M${x+92} 264Q${x+150} 250 ${x+222} 264L${x+223} 278Q${x+150} 266 ${x+84} 280Z`,lt(c,.62))+[[118,300],[160,292],[196,306],[136,326],[180,328]].map(([a,b],i)=>P(i%2?heartD(x+a,b,5):starD(x+a,b,7),WH,OP(.75))).join('');
 return s+R(x-14,336,238,22,grad('bf'+(nt?1:0),[[0,lt(wd,.16)],[1,w2]]),10)+R(x-12,350,15,24,w2,5)+R(x+207,350,15,24,w2,5)+R(x-6,339,222,4,WH,2,OP(.3))};
// 蓋在角色前面的被子
const quiltB=(x0,x1,y,c)=>P(`M${x0} 338V${y+24}Q${x0+4} ${y+2} ${x0+44} ${y}Q${n((x0+x1)/2)} ${y-14} ${x1-16} ${y-4}Q${x1+4} ${y} ${x1+4} ${y+24}V338Q${n((x0+x1)/2)} 348 ${x0} 338Z`,grad('qb'+c.slice(1),[[0,lt(c,.2)],[1,dk(c,.08)]]))+P(`M${x0} ${y+30}V${y+24}Q${x0+4} ${y+2} ${x0+44} ${y}Q${n((x0+x1)/2)} ${y-14} ${x1-16} ${y-4}Q${x1+4} ${y} ${x1+4} ${y+20}Q${n((x0+x1)/2)} ${y+4} ${x0} ${y+30}Z`,lt(c,.6))+[0,1,2,3,4,5].map(i=>{const x=x0+30+(x1-x0-60)*i/5,b=y+36+(i%2)*(338-y-56)*.5;return P(i%2?heartD(x,b,5.4):starD(x,b,7.4),'#FFF0B0',OP(.9))}).join('')+L(`M${x0+40} ${y+28}Q${x0+34} ${y+44} ${x0+38} 330M${x1-40} ${y+22}Q${x1-32} ${y+44} ${x1-36} 330`,dk(c,.14),2,OP(.45));
const standB=(x,fy,o={})=>{const nt=o.n,c=nt?'#8A6A9E':'#D89A60';return `<circle cx="${x}" cy="${fy-92}" r="${o.g||92}" fill="${grad('lm'+(nt?1:0),[[0,'#FFE6A0',nt?.8:.6],[.4,'#FFD890',nt?.34:.22],[1,'#FFD890',0]],{rad:1})}"/>`+at(x,fy,1,E(0,0,32,4,'#2A1A4A',OP(.14))+R(-28,-58,56,56,grad('ns'+(nt?1:0),[[0,lt(c,.2)],[1,c]]),6)+R(-22,-50,44,18,lt(c,.4),4)+R(-22,-28,44,18,lt(c,.4),4)+C(0,-41,2.6,'#FFE08A')+C(0,-19,2.6,'#FFE08A')+R(-31,-62,62,7,lt(c,.3),3.5)+R(-3,-86,6,24,'#C8B0E0')+E(0,-62,12,3.4,'#B89AD8')+P('M-22 -84L-14 -114H14L22 -84Z',nt||o.on?'#FFD98A':'#FFF1C2')+R(-21,-87,42,4,'#F2B84A',2)+HI(-8,-100,3,9,.5))};
/* 牆和地板 */
const roomB=(o={})=>{const w=o.w||['#FFF1D6','#FFE2BE'];let s=FW(0,300,grad('wl',[[0,w[0]],[1,w[1]]]));
 if(o.plank){let d='',e='';for(let x=-60;x<900;x+=52){d+=`M${x} 0V300`;e+=`M${x+8} ${40+(x*7)%150}q5 14 0 30M${x+30} ${150+(x*5)%90}q-4 12 0 24`}s+=L(d,dk(w[1],.16),2.4,OP(.55))+L(e,dk(w[1],.12),1.6,OP(.5))}
 else s+=dots(0,o.wy||232,o.dk||'star',o.dc||['#FFFFFF','#FFD8A8','#FFC8D0','#C8E4F8'],{a:o.da||.75,sx:54,sy:38,r:3});
 if(o.wn!==0)s+=wains(o.wy||232,300,o.wn||'#FFD2A8',{dots:o.nd||RB,rail:o.rl});
 const f=o.f||['#F0C894','#DCA670'];s+=FW(300,100,grad('fl',[[0,f[0]],[1,f[1]]]));
 let d='';[312,330,354,384].forEach(y=>d+=`M-60 ${y}H860`);let e='';for(let i=0;i<34;i++){const y=[300,312,330,354][i%4],y2=[312,330,354,384][i%4],x=(i*131)%860-20;e+=`M${x} ${y}L${n(x+(x-400)*.05)} ${y2}`}
 return s+L(d,dk(f[1],.14),1.6,OP(.45))+L(e,dk(f[1],.14),1.4,OP(.4))+FW(297,5,o.bb||WH)};
const G9={};   // 各種背景
G9.living=o=>{const T0={cream:{w:['#FFF3DC','#FFE4C0'],wn:'#FFCF9E',sofa:'#7EB8F4',ct:'#FFB0C8',rg:'#FFC2D6'},peach:{w:['#FFF0F0','#FFDCD8'],wn:'#FFC4C0',sofa:'#8CCBE8',ct:'#9ED8C8',rg:'#FFE0A8',dk:'heart'},ache:{w:['#EEF4FF','#DCE8FA'],wn:'#BCD2F2',sofa:'#7EB8F4',ct:'#C8B8F0',rg:'#D8CCFA'}}[o.th||'cream'];
 return roomB(T0)+winB(258,56,150,116,{t:o.t||'day',ct:T0.ct})+(o.np?'':pst(494,92,64,'sun','#FFC86A',0,{pin:0})+pst(566,118,42,'heart','#FF9AB8',4,{pin:0}))+shelf(624,150,104,['plant','trophy','bookl'],'#E0A870')+caseB(104,306)+sofaB(622,322,T0.sofa)+(o.pt===0?'':plantB(470,306,.86,'#7EC6F0'))+rugB(340,362,186,26,T0.rg)};
G9.cabin=o=>roomB({w:['#F8E0B4','#EEC88E'],plank:1,wn:0,f:['#D8A46C','#BC8450'],bb:'#C8925A'})+FW(286,12,'#D8A262')+FW(286,3,'#F0C48A')+winB(262,58,136,112,{t:o.t||'day',ct:'#FFC46A',fr:'#FFF4DC'})+garl(-20,20,210,20,12,['acorn','leaf'],['#FF9A4A','#FFCB4D','#E87A5A','#8ED27A'],24)+garl(450,20,820,20,16,['acorn','leaf'],['#FF9A4A','#FFCB4D','#E87A5A','#8ED27A'],24)+pst(500,104,58,'tree','#C8843E',0,{pin:0})+shelf(628,146,110,['jar','bookl','plant'],'#C8844A')+caseB(104,306,{its:[['books','jar'],['plant','bookl','cup'],['blk','duck']]})+sofaB(634,322,'#8ED2A0')+(o.pt===0?'':plantB(476,306,.8,'#F2A07A'))+rugB(330,362,190,26,'#FFC8A0');
// 臥室：t＝day／rain／rbow（白天）；lamp（晚上點燈）；night（關燈睡覺）
G9.bed=o=>{const nt=o.t==='night',lp=o.t==='lamp',bx=o.bx||470;const Z=nt?{w:['#6E68C8','#8E86DC'],wn:'#5E58B4',dc:['#FFE9A8','#C8C0FF','#FFC8E0'],da:.6,f:['#9A7AA8','#7A5E92'],bb:'#A89AE0',nd:['#A8A0F0','#FFC8E0','#FFE08A'],rl:'#A89AE8'}:lp?{w:['#FBE2C2','#F2C8A0'],wn:'#E6B088',dc:['#FFF4DC','#FFD28A','#FFC0C8'],f:['#D8A472','#B88454'],bb:'#FFE8CC'}:{w:['#FFF4E4','#FFE4DC'],wn:'#FFC8D4',dc:['#FFFFFF','#FFD0DC','#FFE2A0','#C4E8E0'],f:['#F0CA9A','#DCA876']};
 const wx=o.wx||(bx+36);
 return roomB(Z)+winB(wx,42,138,108,{t:nt||lp?'night':o.t||'day',ct:nt?'#A48CE8':lp?'#F09AB0':'#8ED2C4',pl:0})+(o.np||o.war?(o.war?pst(452,104,52,'star','#FFC86A',3,{pin:0}):''):pst(236,86,58,nt||lp?'star':'rain',nt?'#A89AE8':'#FFC86A',-3,{pin:0}))+(o.war||o.nc?'':caseB(104,306,{n:nt}))+shelf(o.war||o.nc?120:0,o.war||o.nc?140:-90,96,['books','duck','plant'],nt?'#A88ABE':'#E0A870')+(o.war?plantB(60,306,.8,'#FFB36A'):'')+(o.bed===0?'':bedB(bx,{n:nt,q:o.q,c:o.c}))+(o.nl?'':standB(bx+262>770?bx-52:bx+262,330,{n:nt||lp,on:1,g:nt?84:lp?150:70}))+(o.war?wardB(616,308):'')+rugB(o.rx||320,364,176,25,nt?'#8A78CC':'#FFD0B8')};
const wardB=(x,fy)=>at(x,fy,1,E(0,2,104,6,'#2A1A4A',OP(.16))+R(-96,-212,192,212,grad('wa',[[0,'#EDB67C'],[1,'#D2935A']]),12)+R(-104,-220,208,14,'#F4C690',6)+R(-88,-200,88,192,'#A8704A',5)+R(-80,-188,72,5,'#E8DCF4',2)+[[-62,'#8EC6F4'],[-40,'#FFB0C8'],[-22,'#FFE08A']].map(([a,c])=>L(`M${a} -186q-1 5 0 7`,'#E8DCF4',2)+P(`M${a-12} -172L${a} -180L${a+12} -172L${a+10} -116Q${a} -110 ${a-10} -116Z`,c)+P(starD(a,-146,4.4),WH,OP(.85))).join('')+R(-86,-46,84,38,'#C88A5C',4)+[-70,-46,-22].map((a,i)=>E(a,-20,10,7,RB[(i*2+1)%6])).join('')+P('M4 -200L86 -210V2L4 -8Z',grad('wd',[[0,'#F6CC98'],[1,'#E0A468']]))+P('M14 -188L76 -196V-108L14 -106Z','#FFE6C4',OP(.7))+P('M14 -96L76 -98V-14L14 -18Z','#FFE6C4',OP(.7))+P(starD(45,-150,13),'#FFFFFF',OP(.85))+C(14,-102,4.4,'#FFE08A'));
G9.bath=o=>{const nt=o.t==='night';let s=FW(0,300,grad('bw',[[0,nt?'#A8DCEE':'#C4EEF2'],[1,nt?'#C8EAF2':'#E2F8F4']]));let d='';for(let x=-40;x<860;x+=40)d+=`M${x} 0V300`;for(let y=20;y<300;y+=40)d+=`M-60 ${y}H860`;s+=L(d,WH,2.4,OP(.8));
 const r=rng(69);[...Array(16)].forEach(()=>{const x=-40+40*Math.floor(r()*22),y=20+40*Math.floor(r()*5);s+=R(x+3,y+3,34,34,['#FFE0A8','#FFC8DC','#C8E8FF','#D4F0C0'][Math.floor(r()*4)],5,OP(.6))});
 for(let i=-1;i<21;i++){const x=i*42-10;s+=R(x,220,39,26,RB[(i+6)%6],5)+P(i%2?starD(x+19.5,233,7.4):heartD(x+19.5,232.6,6.4),WH,OP(.9))}
 s+=FW(300,100,'#F4EAD8')+tiles(300,{p:.62,a:.7,w:70,seed:61,cols:['#FFD8A8','#FFC8D4','#BFE6FA','#D4F0C8','#E4D8FC'],line:WH,la:.9})+FW(296,6,WH);
 s+=winB(118,54,96,84,{t:nt?'night':'day',pl:0})+T(166,146,.0001,'');
 s+=at(0,0,1,R(590,84,142,8,'#E8B45E',4)+C(590,88,6,'#F6CE86')+C(732,88,6,'#F6CE86')+P('M606 90H654V190Q630 200 606 190Z','#FF9FC0')+P('M606 168H654V178H606Z',WH,OP(.8))+P(heartD(630,140,9),WH,OP(.8))+P('M666 90H714V174Q690 184 666 174Z','#9ADCB0')+P('M666 152H714V162H666Z',WH,OP(.8))+P(starD(690,126,10),WH,OP(.8)));
 s+=shelf(o.sink?236:270,190,92,['duck','jar','plant'],'#FFFFFF',1)+at(o.sink?560:470,0,1,L('M0 0V34','#C8B8D8',1.6)+T(0,58,1.5,ITEM.plant()));
 s+=`<circle cx="400" cy="-20" r="150" fill="${grad('bl',[[0,'#FFF6D0',nt?.75:.45],[1,'#FFF6D0',0]],{rad:1})}"/>`;
 if(o.sink)s+=at(400,0,1,R(-78,30,156,164,'#F2B46A',72)+R(-70,38,140,148,WH,66)+R(-62,46,124,132,grad('mr',[[0,'#E8F8FF'],[1,'#B4DEF4']]),60)+P('M-40 120L6 52H26L-30 142Z',WH,OP(.6))+P('M-10 148L36 80H44L2 156Z',WH,OP(.45))+E(0,298,70,6,'#2A1A4A',OP(.12))+R(-26,284,52,30,'#E4EEF8',8)+P('M-116 238H116Q110 284 62 292H-62Q-110 284 -116 238Z',grad('sk',[[0,WH],[1,'#DCE8F4']]))+R(-124,228,248,18,WH,9)+R(-116,240,232,4,'#CCDAEA',2)+L('M0 228V206Q0 196 12 198H20','#9AB0CC',7)+C(-18,222,5,'#7EC6F0')+C(18,222,5,'#FF8A8A')+T(-92,228,1.2,ITEM.jar())+T(96,228,1.1,ITEM.duck()));
 else s+=E(420,372,220,12,'#2A1A4A',OP(.12));
 return s+rugB(o.sink?400:640,o.sink?376:380,o.sink?130:70,o.sink?17:12,'#FFC8DC')};
const tubB=()=>P('M228 262H612Q606 350 546 362H294Q234 350 228 262Z',grad('tb',[[0,WH],[1,'#D4E4F2']]))+P('M246 282Q252 336 300 350',"none",` stroke="${WH}" stroke-width="8" stroke-linecap="round" opacity=".9"`)+R(216,248,408,22,WH,11)+R(222,264,396,5,'#C4D6E8',2.5)+[[292,362],[548,362]].map(([x,y])=>P(`M${x-14} ${y-6}Q${x-18} ${y+18} ${x-4} ${y+20}H${x+10}Q${x+18} ${y+14} ${x+14} ${y-6}Z`,'#F0BE62')+HI(x-5,y+4,2.6,6,.5)).join('')+[330,420,510].map((x,i)=>P(i%2?heartD(x,308,10):starD(x,310,12),['#FFB0C8','#9AD4F4','#FFE08A'][i],OP(.8))).join('')+P('M232 254Q250 222 276 240Q296 212 322 236Q340 212 366 238L474 238Q494 212 518 236Q542 214 562 240Q588 220 608 254Z',WH)+[[262,240,11],[312,232,13],[344,240,9],[500,236,12],[540,232,13],[584,244,10]].map(([x,y,r])=>C(x,y,r,'#E4F6FF',OP(.8))+HI(x-r*.35,y-r*.35,r*.3,r*.22,.9)).join('');
G9.cdoor=()=>roomB({w:['#E6F6F2','#D4EEEA'],dk:'heart',dc:['#FFFFFF','#FFD0DC','#BFE4F4','#FFE6B0'],wn:'#A8DCD0',nd:['#FFFFFF'],f:['#EEF0FA','#DCE2F2']})+tiles(302,{p:.5,a:.55,w:70,seed:43,cols:['#FFD8DE','#D4EEFA','#FFF0C0','#D8F2DC','#E4DAFA'],line:WH,la:.9})+mob([[236,30,'cloud','#FFFFFF',1.2],[560,44,'star','#FFCB4D'],[600,24,'heart','#FF9AB8'],[190,50,'heart','#7EC6F0']])+pst(160,122,58,'heart','#8ED2C8',0,{pin:0})+pst(640,120,58,'apple','#FFB36A',0,{pin:0})+shelf(636,204,96,['duck','plant','blk'],'#8ED2C8')+
 at(400,304,1,R(-112,-258,224,258,WH,14)+R(-104,-250,208,250,'#BCE0DC',10)+R(-96,-242,192,242,grad('dr',[[0,'#FFF8E4'],[1,'#FFEBC8']]),6)+R(-96,-60,192,60,'#F4DDB4')+T(-34,-64,1.5,ITEM.plant())+R(-30,-152,58,44,'#D4EEFA',5)+P(heartD(-1,-130,12),'#FF9AB8')+P('M36 -242L96 -242V0L36 10Z',grad('d2',[[0,'#8ED2C8'],[1,'#6ABCB0']]))+P('M44 -230L88 -232V-120L44 -118Z','#D8F6F0')+C(46,-104,5,'#FFE08A')+R(-62,-300,124,38,WH,12)+R(-58,-296,116,30,'#6AC4B8',9)+P(heartD(-30,-281,10),WH)+L('M-6 -286Q-8 -274 4 -274Q16 -274 14 -286M4 -274V-270Q4 -266 14 -267',WH,2.6)+C(17,-267,3,'#FFE08A')+P(starD(42,-281,8),'#FFE08A'))+plantB(96,316,1.05,'#FFB36A')+plantB(716,316,1.05,'#7EC6F0')+rugB(400,350,150,20,'#BFE4F4');
/* 窗外的夜空（第 2 本第 3 頁） */
G9.nwin=()=>FW(0,400,grad('nw',[[0,'#5E58B8'],[1,'#7A70D0']]))+dots(0,400,'star',['#A8A0F0','#C8B8FF'],{a:.5,sx:60,sy:44,r:3})+R(118,8,564,376,'#C8B4F0',30)+R(122,10,556,368,'#E4D8FF',28)+clipR(146,32,508,324,18,R(146,32,508,324,grad('ns2',[[0,'#1B2268'],[.6,'#3E46A8'],[1,'#8A7AD8']]))+starsN(21,60,150,650,38,240,1.5)+P('M146 120Q330 60 654 150L654 190Q330 96 146 170Z',WH,OP(.07))+moonB(520,130,48)+[[250,104,10],[330,190,8],[420,84,8],[222,214,7],[600,236,8],[392,226,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r*2.6}" fill="${grad('sth',[[0,'#FFF4C8',.5],[1,'#FFF4C8',0]],{rad:1})}"/>`+P(starD(x,y,r),'#FFF0B0')).join('')+ridge(300,60,11,'#4A4AA8',{a:.9,soft:1})+trow(316,12,.5,'n',{a:.95,st:60})+P('M100 356V322Q260 290 420 318T700 312V356Z','#2E3478')+[[214,322],[300,318],[470,324],[590,322]].map(([x,y],i)=>R(x-14,y-20,28,20,'#4A4E9A',2)+P(`M${x-19} ${y-19}L${x} ${y-36}L${x+19} ${y-19}Z`,['#7A62B8','#6A72C8'][i%2])+R(x-5,y-14,10,9,'#FFE08A',1.5)).join(''))+R(394,32,12,324,'#E4D8FF')+R(146,190,508,12,'#E4D8FF')+R(396,32,4,324,WH,0,OP(.5))+R(104,368,592,20,'#F0E8FF',7)+R(104,381,592,6,'#B8A4E4',3)+T(190,370,1.7,ITEM.plant())+T(610,370,1.7,ITEM.duck())+drape('#9A84E4','#7E6ACC','#FFE08A',.16,1.02);
/* ---------- 戶外 ---------- */
const skyB=(c,h=300)=>FW(0,h,grad('sky',[[0,c[0]],[1,c[1]]]));
const DAY=['#7CCBFF','#E6F7FF'];
const bigT=(x,y,k,o={})=>{const c=o.c||['#4DA45A','#6AC070','#98DE86'];const p=[[-48,-104,33],[48,-106,34],[0,-98,38],[-34,-140,34],[34,-144,34],[0,-166,33]];return at(x,y,k,E(0,3,54,7,'#1E4A2A',OP(.18))+P('M-14 2Q-8 -44 -13 -92H13Q8 -44 15 2Q24 4 32 6Q12 9 0 6Q-14 10 -32 6Q-20 4 -14 2Z',grad('bk',[[0,'#8A5A36'],[.5,'#B07A4A'],[1,'#8A5A36']],{x2:1,y2:0}))+L('M-5 -10Q-2 -40 -6 -72M5 -6Q3 -34 6 -60M0 -20V-34','#7A4E30',2,OP(.6))+L('M-4 -70L-30 -98M4 -74L32 -104','#9A6A42',7)+p.map(([a,b,r])=>C(a,b,r,c[0])).join('')+p.map(([a,b,r])=>C(a-3,b-6,r*.8,c[1])).join('')+p.map(([a,b,r])=>E(a-r*.24,b-r*.42,r*.42,r*.26,c[2],OP(.85))).join('')+[[-58,-98],[-20,-112],[24,-100],[56,-112],[-38,-150],[14,-150],[40,-134],[-6,-182],[-12,-132]].map(([a,b],i)=>o.ap?C(a,b,4.4,'#FF7A6A')+HI(a-1.4,b-1.6,1.2,.9,.8):i%2?flw(a,b,4,o.fl||WH):L(`M${a-4} ${b+2}q4 -6 8 0`,c[2],2)).join(''),{f:o.f})};
const pathB=(d,w)=>P(d,grad('pth',[[0,'#FBEBC6'],[1,'#EACD94']]))+(w||'');
const peb=(seed,m,x0,x1,y0,y1,c='#D8B880')=>{const r=rng(seed);let d='';for(let i=0;i<m;i++)d+=E(x0+r()*(x1-x0),y0+r()*(y1-y0),2+r()*3,1.2+r()*1.4,c,OP(.7));return d};
const mushB=(x,y,k,c='#FF7A8A')=>at(x,y,k,SH(12,2.4)+R(-5,-16,10,16,'#FFF4E0',4)+P('M-17 -13Q-15 -32 0 -33Q15 -32 17 -13Q0 -7 -17 -13Z',c)+C(-7,-22,2.8,WH)+C(4,-26,3.2,WH)+C(10,-18,2.2,WH));
const logB=(x,y,k)=>at(x,y,k,SH(38,4)+R(-36,-20,68,20,grad('lg',[[0,'#B8804E'],[1,'#8E5E38']]),9)+L('M-28 -14H10M-20 -7H20','#7A4E30',1.8,OP(.5))+E(32,-10,7,10,'#F0CC94')+E(32,-10,4,6,'none',' stroke="#C8965A" stroke-width="1.6"')+E(-20,-20,10,4,'#7ACB72')+T(4,-20,.5,mushI()));
const mushI=()=>R(-5,-16,10,16,'#FFF4E0',4)+P('M-17 -13Q-15 -32 0 -33Q15 -32 17 -13Q0 -7 -17 -13Z','#FFB36A')+C(-6,-22,2.6,WH)+C(6,-24,3,WH);
const lawnB=(gy,c=['#A6E48C','#6CC468'],amp=14)=>P(`M-400 ${gy+4}Q-160 ${gy-amp} 60 ${gy}T460 ${gy-4}T860 ${gy}T1200 ${gy}V410H-400Z`,grad('lw',[[0,c[0]],[1,c[1]]]))+L(`M-60 ${gy+2}Q-20 ${gy-amp*.7} 60 ${gy}T460 ${gy-4}T860 ${gy}`,lt(c[0],.4),3,OP(.7));
// 森林：v＝0～4（同一片森林的不同地方）；path 小路；pic 野餐墊；party 派對
G9.forest=o=>{const v=o.v||0;const F=[{t:[[46,300,1.45],[150,276,.86],[742,304,1.5],[636,276,.82]],p:1},{t:[[24,304,1.5],[676,274,.86],[770,300,1.4],[214,270,.74]],p:1},{t:[[70,298,1.36],[196,272,.78],[776,306,1.55],[590,270,.72]],p:1},{t:[[8,302,1.5],[128,274,.86],[700,284,1.1],[792,304,1.36]],p:1},{t:[[40,300,1.4],[178,272,.8],[640,272,.8],[764,302,1.44]],p:0}][v%5];
 let s=skyB(DAY)+sunB([650,150,240,560,668][v%5],64,24)+cloud(150+v*60,84,.9)+cloud(470-v*36,54,.66,.9)+ridge(238,70,21+v,'#B4DCEC',{soft:1,a:.9})+trow(246,31+v,.56,'gdgdg',{a:.55,st:44})+P('M-400 262Q-100 226 200 250T620 244T1200 252V330H-400Z','#A2DC90')+trow(262,41+v,.7,'gdgpgyd',{a:.92,st:80});
 s+=lawnB(270);
 if(o.path!==0&&F.p)s+=[pathB('M300 402Q352 344 402 316Q446 292 470 274H504Q486 300 470 326Q450 356 452 402Z')+peb(5,14,350,450,320,394),pathB('M470 402Q452 350 420 320Q384 292 372 272H402Q424 292 470 318Q560 356 610 402Z')+peb(6,14,450,560,330,394),pathB('M-20 372Q180 336 400 344T820 326V362Q600 368 400 380T-20 402Z')+peb(7,18,60,740,352,376),pathB('M-20 366Q200 352 420 356T820 344V380Q620 384 420 390T-20 402Z')+peb(8,18,60,740,362,388)][v%4];
 s+=F.t.map(([x,y,k],i)=>bigT(x,y,k,i===2&&v%2===0?{ap:1}:{fl:['#FFB8D0','#FFFFFF','#FFE08A'][i%3]})).join('');
 s+=grass(284,396,LT?26:74,51+v,{fl:.4,no:[[330,480,290,400]]})+bushF([188,120,690,250,110][v%5],316,.46)+mushB([250,612,230,560,246][v%5],330,.9)+mushB([270,634,252,582,268][v%5],338,.62,'#FFB36A')+logB([640,196,150,640,650][v%5],344,.86)+bfly([300,560,470,250,540][v%5],180,1.1)+bfly([540,250,300,500,250][v%5],214,.9,'#7EC6F0','#C8E8FF')+bird2([660,212,164,656,668][v%5],328,.9,['#7EC6F0','#FFB36A'][v%2],v%2)+bed([90,720,60,90,90][v%5],394,.9,70)+bed([726,80,740,736,736][v%5],396,.9,70);
 if(o.pic)s+=at(400,372,1,E(0,8,236,26,'#1E4A2A',OP(.12))+P('M-184 -30H184L230 22H-230Z','#FFF0F0')+[-150,-90,-30,30,90,150].map((a,i)=>P(`M${a-15} -30h30l${n(a*.05+7)} 52h${n(-44)}Z`,'#FF9AB0',OP(.75))).join('')+[-16,2].map(y=>R(-206,y,412,9,'#FF9AB0',0,OP(.35))).join('')+P('M-184 -30H184L230 22H-230Z','none',' stroke="#FFFFFF" stroke-width="3" stroke-dasharray="9 7"'));
 if(o.party)s+=garl(40,70,400,60,26,['star','leaf','heart'],RB,28,1.2)+garl(400,60,760,70,26,['star','leaf','heart'],RB,28,1.2)+ball(150,236,1.1)+ball(660,232,1.1)+at(400,310,1,E(0,52,130,9,'#1E4A2A',OP(.16))+R(-104,0,12,52,'#C08850',3)+R(92,0,12,52,'#C08850',3)+R(-124,-14,248,18,'#FFFFFF',7)+P('M-124 -2H124V14Q110 26 96 14Q82 26 68 14Q54 26 40 14Q26 26 12 14Q-2 26 -16 14Q-30 26 -44 14Q-58 26 -72 14Q-86 26 -100 14Q-112 26 -124 14Z','#FFB8CC')+T(-88,-14,1.5,ITEM.jar())+T(90,-14,1.5,ITEM.plant()));
 return s+vine(-30,-6,200,-6,16,3+v)+vine(600,-6,830,-6,16,8+v)};
// 公園：gy 地面線；sl 溜滑梯；nest 樹上的鳥巢；sky 天空多一點；t rbow 彩虹
G9.park=o=>{const gy=o.sky?326:262;let s=skyB(DAY,gy+60)+sunB(o.sky?700:690,56,24)+cloud(150,82,1)+cloud(430,50,.76,.92)+(o.sky?cloud(262,196,.72,.9)+cloud(604,232,.86,.9)+hotair(660,150,.8):'')+(o.rb?['#FF9AB0','#FFC27A','#FFE98A','#A8E6A0','#9AD0FF','#C8B0F8'].map((c,i)=>`<path d="M${352+i*9} ${gy-20}A${222-i*9} ${196-i*9} 0 0 1 ${796-i*9} ${gy-20}" stroke="${c}" stroke-width="9.6" fill="none" opacity=".85"/>`).join(''):'');
 s+=city(gy-8,62,14,'#B4CCEA',{a:.55,wc:'#FFFFFF'})+trow(gy-2,15,.62,'gdgpgyg',{a:.95,st:66})+hedge(gy+6,16,.62,'#7CCB72',{f:LT?6:26})+lawnB(gy,undefined,8);
 if(!o.sky)s+=pathB(`M-20 ${gy+38}Q200 ${gy+20} 420 ${gy+26}T820 ${gy+34}V${gy+58}Q620 ${gy+50} 420 ${gy+50}T-20 ${gy+66}Z`)+peb(17,16,40,760,gy+34,gy+52);
 s+=bigT(108,gy+18,1.62,{fl:'#FFE08A'});if(o.nest)s+=at(186,gy-106,1.1,L('M-60 14Q-20 0 34 4','#9A6A42',10)+P('M-26 0Q-24 20 2 20Q28 20 30 0Z','#B8804A')+L('M-24 4L26 10M-22 12L28 4M-14 17L20 16','#8A5A34',2)+E(2,0,28,6,'#D8A468')+E(-6,-4,5,7,'#FFF6E4')+E(6,-5,5,7,'#E4F4FF'));
 if(!o.sky)s+=at(350,gy+30,1,E(0,2,60,5,'#1E4A2A',OP(.16))+R(-46,-20,8,22,'#7A5A48',2)+R(38,-20,8,22,'#7A5A48',2)+R(-56,-26,112,10,'#E0A468',4)+R(-56,-48,112,9,'#E8B47C',4)+R(-56,-36,112,8,'#E0A468',4)+R(-52,-47,104,2,WH,1,OP(.4)));
 if(o.sl)s+=slideB(560,gy+60);
 s+=grass(gy+16,396,LT?18:60,18,{fl:.42,no:o.sl?[[520,800,260,400]]:[]})+bed(214,394,.9,66)+(o.sl?bed(766,398,.8,56):bed(720,392,1,76))+(o.sky?'':bushF(o.sl?456:690,gy+20,.4))+bfly(o.sky?300:470,o.sky?270:210,1,'#FFB36A','#FFE0A8');return s};
const slideB=(x,y)=>at(x,y,1,E(100,4,156,12,'#1E4A2A',OP(.13))+E(236,-2,46,10,'#FFE6B4')+[-6,62].map(a=>R(a,-206,12,208,grad('sp',[[0,'#8CC4F8'],[1,'#5A94E0']],{x2:1,y2:0}),4)).join('')+[0,1,2,3,4,5].map(i=>R(0,-178+i*30,68,8,'#FFD95A',4)+R(2,-177+i*30,62,2.4,WH,1,OP(.6))).join('')+P('M70 -210Q124 -194 152 -92Q172 -22 234 -12L236 8Q150 6 130 -84Q106 -178 66 -192Z',grad('sc',[[0,'#FF9A8A'],[1,'#F4626E']]))+L('M78 -200Q124 -182 148 -86Q166 -12 234 -2',WH,4,OP(.55))+L('M72 -212Q128 -198 156 -94Q176 -26 234 -16','#FFD0C8',4)+R(-22,-218,104,18,'#FFB0C8',6)+R(-18,-216,96,4,WH,2,OP(.5))+R(-18,-270,9,56,'#FF8FB1',3)+R(69,-270,9,56,'#FF8FB1',3)+L('M-14 -238H74','#FF8FB1',4)+P('M-36 -266L30 -310L96 -266Z','#FFD24D')+P('M-36 -266L30 -310L8 -266ZM52 -266L30 -310L96 -266Z','#FFB84A')+P('M-36 -266H96V-260Q85 -254 74 -260Q63 -254 52 -260Q41 -254 30 -260Q19 -254 8 -260Q-3 -254 -14 -260Q-25 -254 -36 -260Z','#FFF0C0')+C(30,-312,6,'#FF7A8A'));
// 四季：同一座小山坡，冬天→融雪→春天
G9.season=o=>{const s0=o.s,wi=s0==='winter',me=s0==='melt';const g=wi?['#FFFFFF','#DCEAFA']:me?['#D8EEC0','#A2D68C']:['#B0EA94','#74CC70'];
 let s=skyB(wi?['#A8CCF4','#F0F7FF']:DAY)+(wi?`<circle cx="650" cy="70" r="80" fill="${grad('wsn',[[0,'#FFF8E0',.9],[1,'#FFF8E0',0]],{rad:1})}"/>`+C(650,70,20,'#FFF4D0'):sunB(650,64,28))+cloud(180,80,.9)+cloud(470,56,.7,.9);
 s+=ridge(232,96,71,wi?'#C4D6F0':'#AED4E8',{a:.95,w:190})+(wi||me?`<g opacity="${wi?1:.7}">${P('M40 176L78 140L116 178L98 172L84 182L66 170ZM404 168L446 126L488 170L466 164L448 176L428 162Z',WH)}</g>`:'');
 s+=[[250,250,.62],[300,254,.8],[352,250,.56],[520,250,.7],[574,254,.86],[626,250,.6],[700,254,.8]].map(([x,y,k])=>pine(x,y,k,wi?'#6AA88E':'#5AAE72',{snow:wi,sh:0})).join('');
 s+=P(`M-400 262Q-60 230 200 254T640 246T1200 254V320H-400Z`,wi?'#EEF5FF':me?'#C4E6AC':'#A8E290')+lawnB(292,g,18);
 const br='M-14 6Q-8 -50 -12 -104Q-30 -120 -52 -150L-46 -156Q-26 -132 -8 -122Q-6 -150 -18 -178L-10 -181Q2 -154 4 -126Q18 -140 40 -166L47 -161Q28 -128 12 -108Q8 -50 16 6Z';
 s+=at(132,306,1.12,E(0,6,48,7,'#2A3A5A',OP(.14))+P(br,grad('sbk',[[0,'#8A5A36'],[.5,'#B4804E'],[1,'#8A5A36']],{x2:1,y2:0}))+(wi?L('M-50 -154Q-34 -138 -16 -126M-16 -180Q-6 -164 -3 -146M44 -164Q34 -150 22 -138',WH,7)+L('M-10 -40q4 -12 0 -26',WH,3,OP(.6)):(me?[[-50,-156,16],[-14,-184,17],[44,-168,17],[8,-150,14]]:[[-56,-150,32],[-16,-186,36],[42,-170,36],[6,-144,30],[-34,-126,24],[36,-134,24]]).map(([a,b,r],i)=>C(a,b,r,me?'#A8DC88':'#FFB4D0')+E(a-r*.26,b-r*.34,r*.46,r*.32,me?'#CFF0B0':'#FFD8E6')+(me?'':flw(a+r*.3,b+r*.2,4.6,WH,'#FF8AB0'))).join('')));
 if(wi)s+=[[60,350,.9],[700,340,1.1],[620,372,.8]].map(([x,y,k])=>pileS(x,y,k)).join('')+[[250,340],[330,372],[560,346],[470,380],[180,376]].map(([x,y])=>P(starD(x,y,4,.3),'#BCD8F6',OP(.9))).join('')+snowB(75,LT?26:80)+at(716,330,1,SH(14,2)+R(-2,-34,4,34,'#B8804E')+P('M2 -34L30 -26L2 -18Z','#FF8A8A'))+fence(300,.6,'#FFFFFF',{gap:[[200,640]],a:.95});
 else s+=grass(300,396,LT?18:60,76,{fl:me?.1:.5})+(me?[[80,338,46,9],[250,372,40,8],[620,344,54,10],[712,378,44,8]].map(([x,y,a,b])=>E(x,y+2,a,b,'#BCD8EE',OP(.6))+E(x,y,a,b,WH)).join('')+E(410,356,92,15,'#8ED2F4',OP(.75))+E(392,352,46,5,WH,OP(.5))+[[540,330],[330,330],[660,376],[196,340]].map(([x,y])=>at(x,y,1,L('M0 0V-9','#5FB46A',2.4)+E(-4,-10,4.6,2.6,'#8ED27A',' transform="rotate(24 -4 -10)"')+E(4,-11,4.6,2.6,'#6CC07A',' transform="rotate(-24 4 -11)"'))).join(''):bed(230,372,1,76)+bed(640,360,1,80)+bed(560,394,1,76)+bed(76,392,1,70)+bfly(300,180,1)+bfly(640,220,1,'#FFB36A','#FFE0A8')+bird2(208,330,.9,'#7EC6F0')+mushB(716,352,.9));
 return s};
// 街道：前面和後面都有人行道，馬路在中間（y 264～330）。zeb 斑馬線；lt 行人號誌 red／green；tr 大樹；eve 晚上的巷口
const SHOP=[['#FFC2A8','#FF8A7A','bread'],['#FFE0A0','#FFB84A','flower'],['#B4DCFF','#5AA8F0','book'],['#D4C4FF','#9A84E8','note'],['#FFCCDC','#FF8FB4','cup'],['#BCE8C4','#5FBE80','star'],['#FFD8B0','#FF9A5A','letter']];
const shopB=(x,w,h,i,ev)=>{const [c,a,ic]=SHOP[i%7];const by=242,ty=by-h;let s=R(x,ty,w,h,grad('sh'+(i%7)+(ev?1:0),[[0,ev?mix(c,'#8A7AD0',.34):lt(c,.2)],[1,ev?mix(c,'#8A7AD0',.2):c]]))+R(x-4,ty-8,w+8,12,ev?mix(a,'#6A5AB0',.35):a,4)+R(x-2,ty-6,w+4,3,WH,1.5,OP(.45));const nx=Math.max(2,Math.floor((w-14)/36)),ny=Math.max(1,Math.floor((h-78)/36));
 for(let r=0;r<ny;r++)for(let k=0;k<nx;k++){const px=x+w*(k+.5)/nx-11,py=ty+14+r*36;s+=R(px-2,py-2,26,28,WH,4)+R(px,py,22,24,ev?((r*3+k+i)%4?'#FFE49A':'#8A84C8'):'#A8DCFA',3)+L(`M${px+11} ${py}V${py+24}M${px} ${py+12}H${px+22}`,WH,2)+(ev?'':P(`M${px+3} ${py+10}L${px+9} ${py}H${px+14}L${px+5} ${py+16}Z`,WH,OP(.5)))+((r+k+i)%3?'':R(px-3,py+23,28,6,'#C88A5A',2)+[4,11,18].map((q,z)=>C(px+q,py+21,3.4,['#FF8FB1','#FFD24D','#FFFFFF'][z])).join(''))}
 const sy=by-54;s+=R(x+8,sy,w-16,54,ev?'#FFE9B0':'#FFF8EC',4)+R(x+13,sy+14,w*.42,28,ev?'#FFF6D4':'#C4E8FA',4)+P(`M${n(x+16)} ${sy+38}L${n(x+30)} ${sy+14}H${n(x+38)}L${n(x+22)} ${sy+42}Z`,WH,OP(.6))+R(x+w-46,sy+10,28,44,ev?'#B87A4A':'#C88A5A',4)+R(x+w-42,sy+15,20,20,ev?'#FFE9A0':'#BFE6FA',3)+C(x+w-23,sy+36,1.8,'#FFE08A');
 const m=Math.max(4,Math.round((w+4)/18)),q=(w+4)/m;for(let k=0;k<m;k++)s+=P(`M${n(x-2+k*q)} ${sy-6}h${n(q)}v15q${n(-q/2)} 7 ${n(-q)} 0Z`,k%2?WH:(ev?mix(a,'#6A5AB0',.2):a));
 s+=R(x+w/2-22,sy-26,44,18,WH,6)+T(x+w/2,sy-27,.78,({flower:c2=>flw(0,11,7,c2),cup:c2=>T(0,17,1.1,R(-5,-9,10,9,c2,2.4)+L('M5 -7q4 0 4 2.6t-4 2.4',c2,1.6)),ball:c2=>C(0,11,7,c2)+P('M0 4A7 7 0 0 1 7 11H0Z',WH,OP(.8))+P('M0 18A7 7 0 0 1 -7 11H0Z',WH,OP(.8))}[ic]||(c2=>HANG[ic](c2)))(a));return s};
const zebB=xc=>[0,1,2,3,4].map(i=>{const y=267+i*12.6,k=(y-262)/68,a=66+k*22,b=66+((y+8-262)/68)*22;return P(`M${n(xc-a)} ${n(y)}H${n(xc+a)}L${n(xc+b)} ${n(y+8.4)}H${n(xc-b)}Z`,WH,OP(.96))}).join('');
const pedL=(x,y,on)=>at(x,y,1,E(0,2,15,4,'#2A2A4A',OP(.18))+R(-4,-150,8,150,grad('pl',[[0,'#7A86AC'],[.5,'#A8B4D4'],[1,'#6A769C']],{x2:1,y2:0}),2)+R(-10,-8,20,8,'#6A769C',3)+R(-29,-232,58,102,'#3A4066',13)+R(-25,-228,50,94,'#2A2E50',10)+C(0,-204,20,on==='red'?'#FF5A5A':'#5A3A48')+C(0,-158,20,on==='green'?'#3FD88A':'#2E4A48')+`<g fill="${WH}" opacity="${on==='red'?1:.3}"><circle cx="0" cy="-213" r="4"/><rect x="-4" y="-208" width="8" height="11" rx="3"/><rect x="-3.6" y="-199" width="3" height="10" rx="1.4"/><rect x=".6" y="-199" width="3" height="10" rx="1.4"/></g><g stroke="${WH}" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="${on==='green'?1:.3}"><path d="M1 -161L0 -154L-6 -146M0 -154L6 -147M1 -160L-6 -156M1 -160L7 -155"/><circle cx="2" cy="-167" r="2.4" fill="${WH}"/></g>`+(on==='green'?`<circle cx="0" cy="-158" r="38" fill="${grad('gg',[[0,'#7AF0B0',.55],[1,'#7AF0B0',0]],{rad:1})}"/>`:on==='red'?`<circle cx="0" cy="-204" r="38" fill="${grad('gr',[[0,'#FF9A8A',.55],[1,'#FF9A8A',0]],{rad:1})}"/>`:'')+HI(-14,-214,3,7,.3));
G9.street=o=>{const ev=o.eve;let s=skyB(ev?['#4E48A8','#FFB8A8']:DAY,250)+(ev?starsN(81,26,0,800,8,110,1.1)+moonB(660,58,20)+cloud(210,90,.8,.4):sunB(706,50,20)+cloud(150,62,.8)+cloud(450,46,.62,.9))+city(236,120,82,ev?'#7E70C4':'#BCD4F0',{a:.7,wc:ev?'#FFE49A':'#FFFFFF'});
 const B=[[-70,104,140],[36,112,150],[150,104,132],[256,112,158],[370,106,138],[478,112,150],[592,104,134],[698,120,154]];s+=B.map(([x,w,h],i)=>shopB(x,w,h,i,ev)).join('');
 s+=FW(240,26,ev?'#CDB8D8':'#F2E4D0')+L('M-60 252H860',ev?'#B09CC4':'#DCC8AE',1.6)+[...Array(24)].map((_,i)=>`M${-40+i*38} 240l${n((-40+i*38-400)*.03)} 26`).reduce((a,d)=>a+L(d,ev?'#B09CC4':'#DCC8AE',1.4),'');
 if(!o.tr)s+=bigT(556,256,.62,{fl:'#FFB8D0',c:ev?['#4A7A86','#5E9494','#86B4A4']:undefined});s+=bigT(128,256,.6,{c:ev?['#4A7A86','#5E9494','#86B4A4']:undefined});
 s+=[[214,256],[650,256]].map(([x,y])=>(ev?`<circle cx="${x+14}" cy="${y-72}" r="56" fill="${grad('sl',[[0,'#FFF0A8',.75],[1,'#FFF0A8',0]],{rad:1})}"/>`:'')+lampP(x,y,1.02,ev?'#5A5288':'#6A7AA8',{on:ev})).join('')+at(366,256,.9,SH(10,2)+R(-9,-30,18,28,'#FF6A6A',4)+P('M-9 -28Q-9 -38 0 -38Q9 -38 9 -28Z','#FF8A80')+R(-5,-25,10,3,'#7A2A3A',1))+bed(440,258,.6,60)+bed(760,258,.6,50);
 s+=FW(264,5,ev?'#E4D4E8':'#FFF8EC')+FW(268,62,grad('rd',[[0,ev?'#6E68A0':'#8C92B4'],[1,ev?'#5C5690':'#7A80A4']]))+R(-400,268,1600,4,'#2A2A4A',0,OP(.12))+[...Array(12)].map((_,i)=>R(-30+i*76,297,40,5,WH,2,OP(.85))).join('');
 if(o.zeb)s+=R(o.zeb-112,295,224,9,ev?'#655F98':'#8389AC')+zebB(o.zeb);
 s+=FW(329,8,ev?'#EADCF0':'#FFFAF0')+FW(335,3,ev?'#A894C0':'#D4BE9E')+FW(337,64,grad('nsw',[[0,ev?'#CDB8D8':'#F6E8D4'],[1,ev?'#B8A2C8':'#E8D2B4']]))+tiles(338,{p:.4,a:.5,w:74,seed:83,cols:ev?['#D8B8E0','#C8C0F0','#F0C8C8']:['#FFD8C0','#FFECC0','#D8ECF6','#E4DCFA'],line:ev?'#E8DCF4':'#FFFFFF',la:.75});
 if(o.zeb)s+=[...Array(9)].map((_,i)=>R(o.zeb-88+i*20,342,14,9,'#FFD24D',3)).join('');   // 斑馬線前面的黃色等候線
 if(o.lt)s+=pedL(o.lx||262,352,o.lt);
 if(o.tr)s+=bigT(560,258,1.5,{ap:0,fl:'#FFE08A'});
 return s+bed(36,396,1,70)+bed(766,396,1,70)};
/* ---------- 交給升級工具（光、質感、暗角），同一種只做一次 ---------- */
const BK=window.BK33={};let UQ=0;
const CF={living:{t:'in',win:[258/800,408/800,.14,.43],light:[.42,.2,'tl'],tex:'wood'},cabin:{t:'in',win:[262/800,398/800,.145,.425],light:[.42,.2,'tl'],tex:'wood'},bath:{t:'in',light:[.5,.05,'tl']},cdoor:{t:'in',light:[.5,.08,'tl']},forest:{t:'out',tex:'grass'},park:{t:'out',tex:'grass'},season:{t:'out'},street:{t:'out',tex:'paving'},nwin:{t:'in',light:[.65,.32,'tr']}};
const scene=(nm,o={})=>{const key='bk33'+nm+JSON.stringify(o).replace(/[^a-z0-9]/gi,'');
 if(!BK[key]){BK[key]=function(){LT=!!(typeof S!=='undefined'&&S.lite);const defs=[],has={},A0=A;CN=0;A={id:q=>'bk3_'+q,defs:x=>defs.push(x),has,X:{id:q=>'bk3_'+q,addDefs:x=>defs.push(x)},P:false,stage:false};try{const s=G9[nm](o);return `<defs>${defs.join('')}</defs>`+s}finally{A=A0}};
  let d=CF[nm]||{t:'in'};if(nm==='bed'){const bx=o.bx||470,wx=o.wx||(bx+36);d=o.t==='night'||o.t==='lamp'?{t:'in',light:[(bx+200)/800,.5,'tr'],tex:'wood'}:{t:'in',win:[wx/800,(wx+138)/800,.1,.375],light:[wx/800+.08,.15,'tr'],tex:'wood'}}
  if(nm==='forest'||nm==='park'||nm==='street'||nm==='season')d=Object.assign({light:[nm==='forest'?[.81,.19,.3,.7,.83][(o.v||0)%5]:.84,.15,nm==='forest'&&(o.v===1||o.v===2)?'tl':'tr'],o:{shimmer:false}},d);if(nm==='season'&&o.s==='winter')d=Object.assign({},d,{tex:'snow'});if(o.eve)d=Object.assign({},d,{light:[.82,.14,'tr'],o:{noBeams:1,shimmer:false}});
  SCN.CFG[key]=C33.cfg(key,d);SCN.CFG[key].water=false;SCN.wrap(BK,key)}
 let s='';try{s=BK[key](800,400)}catch(e){console.log('bk33',nm,e)}return s.split('bk3_').join('bk3'+(++UQ).toString(36)+'_')};
/* 遊戲裡升級好的場景：小動物收起來；hide＝場景裡本來就有、跟這一頁的角色同一種的也收起來 */
const SIG={};const sig=e=>{if(SIG[e]!=null)return SIG[e];let m=[];try{m=(String(ICONART[e]||'').match(/ d="[^"]{24,}"/g)||[]).sort((a,b)=>b.length-a.length)}catch(x){}return SIG[e]=m[0]?m[0].slice(4,60):''};
const old=(k,hide,np)=>{let s='';try{const f=/^d27_/.test(k)?(window.RD40BG||{})[k]:CHBG[k];s=f?f(800,400):''}catch(e){console.log('bk33 old',k,e)}if(!s)return '';
 try{const t=document.createElement('div');t.innerHTML='<svg>'+s+'</svg>';const v=t.firstChild;v.querySelectorAll('.c33k').forEach(e=>e.remove());if(np)v.querySelectorAll('path').forEach(e=>{const q=e.getAttribute('d')||'';if(/^M-?[\d.]+ -?[\d.]+h[\d.]+v-[\d.]+h[\d.]+v[\d.]+h/.test(q)||/^M-1\.4 -4 ?H1\.4/.test(q))e.remove()});(hide||[]).forEach(e=>{const q=sig(e);if(!q)return;[...v.children].forEach(c=>{if(/^(defs|style)$/i.test(c.tagName)||c.innerHTML.indexOf(q)<0)return;if(c.children.length>3||c.innerHTML.length>16000)[...c.querySelectorAll('g,svg')].reverse().forEach(g=>{if(g.parentNode&&g.innerHTML.indexOf(q)>=0&&g.innerHTML.length<9000)g.remove()});else c.remove()})});return v.innerHTML}catch(e){return s}};
/* ================= 頁面用的小東西（跟著新畫風重畫） ================= */
const tbl=(x,fy,w,h,c='#D89A60')=>at(x,fy,1,E(0,1,w*.56,6,'#2A1A4A',OP(.14))+R(-w/2+8,-h+6,9,h-6,dk(c,.16),3)+R(w/2-17,-h+6,9,h-6,dk(c,.16),3)+R(-w/2,-h,w,12,lt(c,.18),5)+R(-w/2+3,-h+1.6,w-6,2.6,WH,1.3,OP(.45)));
const jarC=(x,y)=>at(x,y,1,R(-25,-50,50,52,'#DDF2FC',12,OP(.92))+[[-11,-12,'#FF8FB1'],[9,-13,'#7FC8FF'],[-2,-24,'#FFD24D'],[-13,-32,'#9FE6A8'],[12,-32,'#FF9A5A'],[2,-39,'#B99CFF']].map(([a,b,c])=>C(a,b,8,c)+L(`M${a-5} ${b-3}q5 4 10 0`,WH,1.8,OP(.8))+HI(a-3,b-4,2,1.3,.7)).join('')+R(-27,-58,54,11,'#FF9AB8',5)+HI(-17,-30,2.6,11,.75));
const thk=(x,y,rx,ry,dots2,inner)=>dots2.map(([a,b,r])=>C(a,b,r,WH)+C(a,b,r,'none',' stroke="#D8CCF2" stroke-width="2"')).join('')+E(x,y,rx,ry,WH,' stroke="#D8CCF2" stroke-width="2.5"')+inner;
const xx=(x,y,q,c='#FF6F8E')=>L(`M${x-q} ${y-q}L${x+q} ${y+q}M${x+q} ${y-q}L${x-q} ${y+q}`,c,6);
const coralB=(x,fy,k,c='#FF8FA8')=>at(x,fy,k,P('M-40 2Q-52 -46 -36 -92Q-28 -98 -26 -86Q-26 -62 -18 -54Q-22 -98 -8 -130Q2 -138 6 -126Q2 -96 10 -58Q18 -66 20 -98Q24 -110 34 -102Q40 -58 38 2Z',grad('co'+c.slice(1),[[0,lt(c,.4)],[1,c]]))+L('M-30 -76Q-28 -40 -18 -14M-2 -112Q-2 -60 0 -20M28 -88Q28 -50 20 -16',lt(c,.55),4,OP(.8))+[[-24,-30],[-10,-70],[6,-40],[24,-60],[14,-16]].map(([a,b])=>C(a,b,4,lt(c,.6))).join('')+E(0,3,46,6,'#0E5A8A',OP(.25)));
// 車子：fy＝輪子底；kind trash 黃色垃圾車、recycle 藍色回收車、fire 消防車（車頭在右邊）
const truckB=(x,fy,s,kind)=>{const c={trash:'#FFC93A',recycle:'#5AB0EC',fire:'#F2584C'}[kind],d=dk(c,.2),l=lt(c,.34);const wh=a=>C(a,-15,17,'#4A4A70')+C(a,-15,11,'#6A6A94')+C(a,-15,6,'#E4E8F6')+HI(a-5,-22,3,2,.5);
 let g=E(-6,2,124,7,'#2A2A4A',OP(.2))+R(-122,-98,164,78,grad('tk'+kind,[[0,l],[1,c]]),11)+R(-122,-34,164,14,d,4)+P('M40 -84H78Q94 -84 99 -66L109 -42Q111 -20 104 -20H40Z',grad('tk'+kind,[[0,l],[1,c]]))+P('M52 -75H76Q84 -75 88 -64L95 -45H52Z','#C8ECFC')+P('M56 -46L68 -75H76L64 -46Z',WH,OP(.6))+R(-116,-94,152,4,WH,2,OP(.5))+R(40,-28,68,8,d,3)+R(98,-40,9,10,'#FFF0A8',3)+R(-126,-40,6,12,'#FF7A6A',2);
 if(kind==='trash')g+=R(-122,-62,164,10,WH,0,OP(.9))+R(-112,-104,64,8,d,3)+P('M-122 -90L-140 -78V-40L-122 -30Z',d)+T(-40,-74,1,P('M-8 -7H8L6 10H-6Z','#5FBE80')+R(-10,-11,20,4,'#4FA86E',2)+L('M-3 -3V6M3 -3V6',WH,1.8))+P(heartD(6,-74,7),WH);
 if(kind==='recycle')g+=R(-122,-56,164,8,WH,0,OP(.9))+T(-40,-76,1.05,[0,120,240].map(a=>`<path d="M-9 -8A12 12 0 0 1 7 -10l3 -5l2 13l-12 -1l4 -3A7 7 0 0 0 -5 -4Z" fill="${WH}" transform="rotate(${a})"/>`).join(''));
 if(kind==='fire')g+=R(-122,-60,164,9,'#FFE08A',0)+R(-108,-90,30,24,'#C8ECFC',4)+R(-72,-90,30,24,'#C8ECFC',4)+P(starD(-14,-78,9),'#FFE08A')+R(54,-96,24,12,'#5A9AF0',5)+R(58,-94,7,5,WH,2,OP(.6));
 return at(x,fy,s,g+wh(-82)+wh(66))};
const bagB=(x,fy,k,c)=>at(x,fy,k,E(0,1,27,4,'#2A1A4A',OP(.14))+P('M-24 0Q-34 -34 -14 -48L-9 -56Q0 -52 9 -56L14 -48Q34 -34 24 0Q0 5 -24 0Z',grad('bg'+c.slice(1),[[0,lt(c,.35)],[1,c]]))+P('M-9 -56L-15 -68Q-6 -63 0 -66Q6 -63 15 -68L9 -56Q0 -52 -9 -56Z',lt(c,.2))+L('M-10 -52Q0 -47 10 -52',WH,2.6)+HI(-13,-26,3.4,9,.5));
const inBag=c=>`<g transform="translate(0 -58) scale(.8)">${P('M-24 26Q-34 -8 -14 -22L-9 -30Q0 -26 9 -30L14 -22Q34 -8 24 26Q0 31 -24 26Z',c)+P('M-9 -30L-15 -42Q-6 -37 0 -40Q6 -37 15 -42L9 -30Q0 -26 -9 -30Z',lt(c,.25))+HI(-13,0,3.4,9,.5)}</g>`;
// 長在土裡的大紅蘿蔔：葉子在上面、上半截露出來
const bigCar=(x,y)=>at(x,y,1,E(0,10,64,12,'#1E4A2A',OP(.12))+L('M-4 -84Q-34 -116 -48 -112M-2 -86Q-16 -130 -18 -140M2 -86Q12 -132 22 -138M6 -84Q34 -112 50 -106','#4FA85E',7)+[[-50,-112,-60],[-34,-108,-30],[-20,-138,-12],[-10,-116,-10],[22,-138,14],[13,-114,12],[52,-106,62],[36,-104,34]].map(([a,b,r])=>E(a,b,9,17,'#6CC872',` transform="rotate(${r} ${a} ${b})"`)).join('')+P('M-42 6Q-52 -50 -32 -76Q0 -98 32 -76Q52 -50 42 6Z',grad('cr',[[0,'#FFB05A'],[1,'#FF8A34']]))+L('M-36 -44Q-26 -40 -18 -42M34 -58Q24 -54 16 -56M-38 -18Q-24 -14 -10 -17M36 -26Q22 -22 14 -25','#E8701E',3.4,OP(.7))+HI(-20,-60,6,13,.45)+P('M-70 12Q-62 -12 -38 -8Q-24 -16 -8 -6Q10 -14 28 -6Q56 -14 70 12Q0 22 -70 12Z','#A8744A')+[[-46,2],[-14,4],[20,2],[46,5]].map(([a,b])=>E(a,b,6,3,'#C8946A')).join(''));
const crab=(s)=>s;
const tick=(x,y,c='#FF8FB1')=>L(`M${x-9} ${y}l6 7l13 -14`,c,5);
const bdg=(x,y,r,inner,c='#E4D8FA')=>C(x,y+2,r,'#2A1A4A',OP(.1))+C(x,y,r,WH,` stroke="${c}" stroke-width="3"`)+inner;
const txt=(x,y,s,t,c='#7A5AC0')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="700" fill="${c}">${t}</text>`;
const foot=(pts,c='#C8A872')=>pts.map(([x,y])=>E(x,y,6,3,c)).join('');
/* ================= 每一本書的每一頁（文字見 STORYBOOK[i].p[j]） ================= */
const N9={};
const {crit,hero,heroPt,heroHead,pet,ani,icon,bubble,sparkles,hearts,say,lines,carrot,snail,vase,pot,blocks,notes,moodCloud,rubberDuck,owlDoc,nurse,zz,sweat,ache,motion,fbAt,place,look,pj,plain,skin,momSq,momDuck,police,fireDog,tPolice,cleaner,grandma,mood}=H9;const redBall=H9.ball;
const carI=(x,y,s,r)=>carrot(x,y,s,r);
// 0 小兔子的大紅蘿蔔
N9.carrot=[
 ()=>scene('forest',{v:3})+bigCar(500,344)+crit('bunny',330,366,.82,{pose:'up'})+sparkles([[430,218,8],[584,226,7],[556,180,5]]),
 ()=>scene('forest',{v:3})+motion(300,262)+crit('bunny',384,352,.86,{pose:'hold',item:carI(12,-88,.8,-24)})+E(384,378,46,6,'#1E4A2A',OP(.16))+sparkles([[292,176,7],[476,160,8],[494,236,6]])+hearts([[470,128,10]]),
 ()=>scene('forest',{v:2})+crit('bunny',216,372,.76,{pose:'hold',item:carI(10,-84,.72,-24)})+crit('squirrel',462,374,.78,{pose:'hip'})+crit('hedgehog',590,376,.74,{pose:'hip'})+say(480,118,108,46,txt(534,149,22,'咕嚕～','#B07A4A'),'l'),
 ()=>scene('forest',{v:2})+crit('bunny',262,372,.82,{pose:'point',item:carI(76,-104,.8,-70)})+crit('squirrel',472,374,.78,{pose:'up'})+crit('hedgehog',588,376,.72,{pose:'up'})+say(176,70,150,64,carI(216,84,.32,-30)+hearts([[270,100,13]]),'l'),
 ()=>scene('forest',{v:4,pic:1})+crit('bunny',272,378,.74,{pose:'hold',item:carI(0,-84,.5,-10)})+crit('squirrel',402,382,.74,{pose:'hold',item:carI(0,-84,.5,10)})+crit('hedgehog',532,382,.7,{pose:'hold',item:carI(0,-86,.5,-10)})+hearts([[334,178,10],[468,170,12],[402,150,9]])];
// 1 怕黑的小熊
const bearBed=(x,cl)=>`<g>${place(animal('bear'),x+2,174,112,112)}</g>`+(cl?`<g transform="translate(${x+2} 174) scale(1.12)"><ellipse cx="40" cy="54" rx="8" ry="8" fill="#C47E4C"/><ellipse cx="61" cy="54" rx="8" ry="8" fill="#C47E4C"/><path d="M34 54 q6 5 12 0 M55 54 q6 5 12 0" stroke="#3A2A5C" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`:'')+quiltB(x-2,x+222,276,'#9AA8F4');
N9.bear=[
 ()=>scene('bed',{t:'night',bx:400,q:0})+bearBed(400)+sweat(526,196)+sweat(394,204),
 ()=>scene('bed',{t:'night',bx:400,q:0})+crit('bear',500,330,.68,{pose:'down'})+quiltB(398,622,288,'#9AA8F4')+fbAt('owl',{pose:'up'},366,204,104,()=>ani('owl',366,150,80))+say(176,54,150,68,R(214,64,56,46,'#2A3480',6)+P(starD(228,78,4.4),'#FFF0B0')+P(starD(236,98,3.4),'#FFF0B0')+C(253,82,10,'#FFF2B8')+C(258,79,8.4,'#2A3480')+R(210,60,64,54,'none',8,' stroke="#C8B0F0" stroke-width="4"'),'r'),
 ()=>scene('nwin'),
 ()=>scene('bed',{t:'night',bx:500})+crit('bear',380,356,.84,{pose:'up'})+sparkles([[300,120,8],[462,120,6],[486,180,7]],'#FFF4C8')+hearts([[306,176,10]]),
 ()=>scene('bed',{t:'night',bx:400,q:0})+bearBed(400,1)+`<g transform="translate(400 0)">${zz(160,216)}</g>`+hearts([[384,220,7]])];
// 2 不刷牙的小獅子
N9.lion=[
 ()=>scene('living',{th:'cream',pt:0,np:1})+tbl(222,356,74,58)+jarC(222,300)+crit('lion',340,368,.88,{pose:'hold',item:place(ICONART['🍭'],-34,-150,70,70)})+thk(506,132,66,50,[[424,206,5],[444,184,8]],icon('🪥',496,128,76,18)+xx(540,154,13)),
 ()=>scene('living',{th:'cream',pt:0,np:1})+crit('lion',360,368,.9,{pose:'hold',cheek:1,band:1})+ache(446,214)+thk(530,138,58,48,[[452,196,5],[470,178,8]],icon('🦷',530,140,64)+L('M572 104l10 -10M584 122l14 -4M562 92l2 -14','#FF6A6A',4)),
 ()=>old('clinic43dent')+crit('lion',384,376,.88,{pose:'down',band:1})+owlDoc(566,376,.94)+say(430,60,150,72,icon('🦷',472,97,52)+icon('🪥',532,97,46,18)+sparkles([[504,76,6]]),'r'),
 ()=>scene('bath',{sink:1,t:'day'})+crit('lion',400,384,.82,{pose:'hold',item:place(ICONART['🪥'],-10,-150,50,50)})+bubble(452,204,10)+bubble(470,184,7)+bubble(440,172,6)+bdg(536,134,30,sunI2(536,134,11))+bdg(536,206,30,moonI2(536,206,13)),
 ()=>scene('forest',{v:0})+crit('lion',400,372,.98,{pose:'up'})+sparkles([[352,176,9],[450,172,9],[400,142,7],[292,126,8],[510,116,8]],'#FFF1A0')+lines(['M272 206 l-30 -10','M272 236 l-34 0','M528 206 l30 -10','M528 236 l34 0'],'#FF9A3C',5)];
// 3 再試一次的小鳥
N9.bird=[
 ()=>scene('park',{nest:1})+E(500,378,54,7,'#1E4A2A',OP(.16))+ani('bird',500,322,130)+sparkles([[436,272,9],[564,266,8],[500,244,7]],'#FFC83A')+say(556,196,92,48,txt(602,229,26,'咚！'),'l'),
 ()=>scene('park',{nest:1})+E(500,378,54,7,'#1E4A2A',OP(.16))+ani('bird',500,322,130)+sweat(466,296)+thk(610,196,48,34,[[556,252,4],[568,236,7]],`<g opacity=".95">${ani('bird',604,196,44)}</g>`+txt(638,208,28,'?')),
 ()=>scene('park',{nest:1})+E(452,380,52,7,'#1E4A2A',OP(.16))+ani('bird',452,324,126)+ani('butterfly',596,238,94)+say(530,100,130,60,hearts([[595,130,13]])+sparkles([[562,130,6],[628,130,6]]),'r'),
 ()=>scene('park',{sky:1})+lines(['M180 336 Q300 306 360 226 Q400 176 470 156'],'#FFFFFF',4).replace('fill="none"','fill="none" stroke-dasharray="10 12"')+ani('bird',506,146,122)+lines(['M420 122 h-40','M420 142 h-56','M420 162 h-40'],'#FFFFFF',4),
 ()=>scene('park',{sky:1,rb:1})+ani('bird',356,190,112)+ani('butterfly',486,238,78)+hearts([[424,136,10]])+sparkles([[292,126,7],[548,196,7]])];
// 4 誠實的小松鼠
const brk=(x,y)=>vase(x,y,1,true)+E(x-4,y+3,46,5,'#9AD4F4',OP(.45));
N9.squirrel=[
 ()=>scene('cabin',{pt:0})+tbl(458,350,92,66,'#C8844E')+crit('squirrel',262,368,.8,{pose:'up'})+redBall(384,244,21)+motion(352,234)+brk(458,374)+lines(['M430 268 l-12 -14','M458 262 l0 -18','M486 268 l12 -13'],'#FF6F7A',4),
 ()=>scene('cabin',{pt:0})+tbl(458,350,92,66,'#C8844E')+brk(452,376)+crit('squirrel',346,372,.84,{pose:'hip'})+sweat(392,222)+sweat(300,230),
 ()=>scene('cabin',{pt:0})+crit('squirrel',268,370,.8,{pose:'hold'})+momSq(516,372,{flip:1})+say(168,96,134,54,txt(235,131,24,'對不起'),'l'),
 ()=>scene('cabin',{pt:0})+momSq(436,370,{pose:'hug'})+crit('squirrel',384,376,.72,{pose:'hug'})+hearts([[330,176,12],[518,166,10],[436,128,9]]),
 ()=>scene('cabin',{pt:0,t:'rbow'})+crit('squirrel',284,372,.78,{pose:'point'})+pot(400,376,1.12)+momSq(520,372,{pose:'point',flip:1})+sparkles([[372,214,7],[444,206,6]])];
// 5 迷路的小鴨子
const mkt2=()=>old('market');
const vest5=(x,fy,s,o)=>police(x,fy,s,o);
N9.duck=[
 ()=>mkt2()+momDuck(300,384,{pose:'hold'})+crit('duck',432,388,.64,{pose:'up'})+sparkles([[482,226,7],[522,256,6]]),
 ()=>mkt2()+crit('duck',400,386,.72,{pose:'down'})+sweat(446,252)+bdg(494,214,24,txt(494,226,34,'?'))+bdg(312,236,19,txt(312,245,26,'?','#B99CFF')),
 ()=>mkt2()+E(326,389,52,9,'none',' stroke="#FFC93A" stroke-width="4.5" stroke-dasharray="9 6"')+crit('duck',326,386,.7,{pose:'down'})+vest5(500,388,.9,{pose:'wave',flip:1}),
 ()=>mkt2()+crit('duck',306,388,.68,{pose:'down'})+vest5(470,388,.92,{pose:'mic',flip:1,item:`<rect x="-24" y="-126" width="10" height="26" rx="4" fill="#3A3A5A" transform="scale(-1 1)"/>`})+lines(['M560 156 q14 16 0 32','M576 146 q22 26 0 52','M592 136 q30 36 0 72'],'#7A5AC0',4.5),
 ()=>mkt2()+momDuck(362,386,{pose:'hug'})+crit('duck',434,390,.64,{pose:'hug',flip:1})+hearts([[322,176,12],[480,166,10],[400,136,9]])];
// 6 公主的晚安時間（晚上：前四頁點著燈，最後一頁關燈睡覺）
N9.night=[
 ()=>scene('bath',{t:'night'})+hero(420,352,232,look({head:'',prop:'',back:'',neck:''}))+tubB()+[[262,222,14],[300,206,10],[530,210,12],[578,222,9],[330,186,8],[486,150,6],[352,142,5],[552,168,7]].map(([x,y,r])=>bubble(x,y,r)).join('')+rubberDuck(502,224)+lines(['M296 196 q-10 -20 0 -40 q10 -20 0 -40','M566 188 q10 -20 0 -40 q-10 -20 0 -40'],'#FFFFFF',4),
 ()=>scene('bath',{sink:1,t:'night'})+hero(400,378,204,pj())+(()=>{const [x,y]=heroPt(400,378,204,60,63);return place(ICONART['🪥'],x+2,y-24,54,54)+bubble(x-16,y-6,6)+bubble(x-26,y-20,4)+sparkles([[x+50,y-40,6]],'#FFFFFF')})(),
 ()=>scene('bed',{t:'lamp',war:1,bed:0,bx:200,wx:250,rx:360})+at(196,372,1,E(0,2,36,5,'#2A1A4A',OP(.14))+[['#B8A4F4',-14],['#FFB0C8',4],['#8EC6F4',18]].map(([c,a])=>E(a,-36,15,11,c)).join('')+P('M-32 -34H32L25 0H-25Z','#E0AC6C')+L('M-29 -24H29M-27 -13H27','#C08A4E',2)+R(-35,-38,70,7,'#F0C48A',3.5))+hero(360,370,212,pj())+sparkles([[296,184,7],[430,164,8],[442,250,6]],'#FFC83A'),
 ()=>scene('bed',{t:'lamp',bx:430})+hero(320,366,208,pj())+(()=>{const [x,y]=heroPt(320,366,208,60,113);return `<g transform="translate(${x-43} ${y-26})"><path d="M0 4 L43 10 L86 4 L86 57 L43 63 L0 57Z" fill="#FF8FB1"/><path d="M3 2 Q21 -2 42 6 V58 Q21 52 3 54Z" fill="#FFFDF5"/><path d="M83 2 Q64 -2 44 6 V58 Q64 52 83 54Z" fill="#FFF6E2"/><path d="M10 20H34M10 30H34M52 20H76M52 30H76" stroke="#C9B8E8" stroke-width="1.6" stroke-linecap="round"/></g>`})()+pet(552,310,108)+sparkles([[418,214,6],[452,190,4],[402,176,4]],'#FFC83A'),
 ()=>scene('bed',{t:'night',bx:430,q:0,np:1})+heroHead(494,240,108,pj(),true)+quiltB(428,652,274,'#9AA8F4')+pet(602,296,66)+C(440,200,6,WH,OP(.9))+C(414,178,10,WH,OP(.9))+E(304,120,104,66,WH,OP(.93))+E(304,120,104,66,'none',' stroke="#D8CCF2" stroke-width="3"')+moonI2(264,112,20)+P(starD(322,96,13),'#FFC83A')+P(starD(356,140,9),'#FF8FB1')+L('M268 158q20 -14 38 0t38 0','#9FB4FF',4.4)+`<g transform="translate(10 0)">${zz(548,206)}</g>`];
// 7 海豚的新朋友（白天的海底；場景裡的海豚、章魚、烏龜先收起來）
const sea2=()=>old('d27_6',['🐬','🐠','🐙','🐢']);
N9.dolphin=[
 ()=>sea2()+ani('dolphin',330,206,150)+ani('fish',500,178,76)+ani('fish',586,244,64)+motion(246,186)+bubble(424,130,8)+bubble(446,102,5),
 ()=>sea2()+coralB(566,392,.86,'#FFB36A')+ani('fish',430,304,104,1)+coralB(512,398,1.12)+at(384,232,1,C(0,0,4,WH,OP(.9))+C(14,0,4,WH,OP(.9))+C(28,0,4,WH,OP(.9))),
 ()=>sea2()+ani('dolphin',282,216,150)+ani('fish',506,276,78,1)+coralB(570,396,1.05)+say(312,70,144,58,txt(384,107,25,'你好！','#3E98DC'),'l'),
 ()=>sea2()+ani('fish',400,226,132,1)+sparkles([[322,156,8],[488,156,8],[474,300,6]],'#FFF1A0')+hearts([[400,122,12]])+bubble(312,278,8),
 ()=>sea2()+ani('dolphin',236,186,130)+ani('fish',384,232,78,1)+ani('octopus',500,284,122)+ani('turtle',596,214,104,1)+hearts([[388,146,9],[520,166,10]])+[[300,110,6],[460,96,5],[640,130,7]].map(([x,y,r])=>bubble(x,y,r)).join('')];
// 8 慢慢走的小蝸牛
const party=(x,fy)=>at(x,fy,1,E(0,1,22,4,'#1E4A2A',OP(.16))+R(-5,-84,10,86,'#B07A4A',3)+P('M-44 -96H40L56 -80L40 -62H-44Q-50 -62 -50 -68V-90Q-50 -96 -44 -96Z','#FFD95A')+P('M-42 -92H38L41 -89H-46Z',WH,OP(.5))+txt(-3,-71,19,'派對')+flw(-52,-92,6,'#FF9AB8'));
N9.snail=[
 ()=>scene('forest',{v:2})+party(630,352)+snail(196,374,.84)+crit('bunny',330,370,.74,{pose:'wave'})+ani('turtle',490,344,118),
 ()=>scene('forest',{v:2})+crit('bunny',560,326,.4)+ani('turtle',632,316,62)+snail(292,378,1)+foot([[212,384],[190,386],[168,384]])+sweat(364,296),
 ()=>scene('forest',{v:2})+crit('bunny',500,368,.82,{pose:'wave',flip:1})+ani('turtle',624,346,108,1)+snail(270,378,.92)+say(410,72,128,62,snail(474,120,.42),'r'),
 ()=>scene('forest',{v:3})+foot([[250,388],[226,389],[202,388],[178,389]])+snail(330,382,.92)+ani('turtle',478,350,122)+hearts([[404,250,11]]),
 ()=>scene('forest',{v:4,party:1})+icon('🎂',400,254,92)+snail(214,384,.82)+crit('bunny',540,380,.76,{pose:'up'})+ani('turtle',644,352,104,1)+sparkles([[300,150,7],[500,146,7]])];
// 9 雪人和春天
N9.snow=[
 ()=>scene('season',{s:'winter'})+E(400,356,72,8,'#8AA8D0',OP(.35))+ani('snowman',400,276,176)+crit('bunny',266,378,.66,{pose:'up',scarf:'#FF6F7A'})+crit('bear',540,378,.66,{pose:'up',scarf:'#7FB8FF'}),
 ()=>scene('season',{s:'winter'})+E(350,356,72,8,'#8AA8D0',OP(.35))+E(526,362,44,6,'#8AA8D0',OP(.35))+ani('snowman',350,276,176)+ani('penguin',526,304,122)+icon('❄️',250,120,42)+icon('❄️',600,96,36)+icon('❄️',470,150,30),
 ()=>scene('season',{s:'melt'})+ani('snowman',400,304,124)+sweat(352,292)+sweat(446,300)+sweat(340,322),
 ()=>scene('season',{s:'melt'})+icon('💧',360,252,86)+L('M384 304Q398 330 428 350','#8ED2F4',6,' stroke-dasharray="2 12"')+E(486,366,36,8,'#A8744A')+E(486,363,28,5,'#C08A5A')+icon('🌱',486,328,84)+sparkles([[540,268,6],[436,268,5]]),
 ()=>scene('season',{s:'spring'})+E(400,356,46,8,'#A8744A')+icon('🌷',400,284,150)+ani('butterfly',536,196,86)+ani('bird',272,186,76)+sparkles([[330,216,7],[482,250,6]])];
// 10 消防小橘救小貓（人都站在人行道；消防車停在馬路上）
N9.fire=[
 ()=>scene('street',{tr:1})+fireDog(300,388,.9,{pose:'hip'})+lines(['M384 206 q14 14 0 28','M398 198 q22 22 0 44'],'#7A5AC0',4)+say(424,150,100,48,txt(474,183,24,'喵～'),'r'),
 ()=>scene('street',{tr:1})+L('M470 150Q556 128 646 140','#9A6A42',13)+fbAt('kitten',{pose:'up'},584,142,104,()=>H9.kitten(590,96,70))+sweat(634,72)+say(384,56,102,48,txt(435,89,24,'喵～'),'r'),
 ()=>scene('street',{tr:1})+fireDog(266,388,.86,{pose:'down'})+crit('dogfu',440,388,.92,{pose:'point',flip:1,coat:'#E8403A',trim:'#FFD24D'})+say(250,82,158,72,truckB(330,140,.42,'fire')+L('M300 104L372 92','#9AA6C2',5),'r'),
 ()=>scene('street',{tr:1})+truckB(236,324,1,'fire')+L('M236 226L512 178','#8E9AC0',15)+L('M236 226L512 178','#E4E8F6',9)+L('M242 225L508 179','#8E9AC0',9,' stroke-dasharray="3 13" stroke-linecap="butt"')+C(236,226,13,'#B8402E')+C(236,226,6,'#FFE08A')+R(456,170,104,34,'#FFD95A',7)+R(456,180,104,6,WH,0,OP(.6))+fireDog(508,184,.58,{pose:'hold',item:fbAt('kitten',{pose:'up'},0,-26,82,()=>place(animal('kitten'),-30,-110,60,60))})+P('M456 176H560V197Q560 204 553 204H463Q456 204 456 197Z',grad('bkt',[[0,'#FFE07A'],[1,'#F8BE3A']]))+R(456,182,104,5,WH,0,OP(.7)),
 ()=>scene('street',{})+fireDog(330,390,.92,{pose:'hold',item:fbAt('kitten',{pose:'up'},0,-26,82,()=>place(animal('kitten'),-34,-112,68,68))})+crit('dogfu',510,390,.9,{pose:'up',coat:'#E8403A',trim:'#FFD24D'})+hearts([[264,180,12],[420,150,10]])];
// 11 圓圓教大家過馬路（等的時候都在人行道黃線後面；綠燈亮了才走斑馬線）
const lk=(x,y)=>L(`M${x-8} ${y}h-46l12 -11M${x-54} ${y}l12 11M${x+8} ${y}h46l-12 -11M${x+54} ${y}l-12 11`,'#7A5AC0',5);
N9.cross=[
 ()=>scene('street',{zeb:510})+tPolice(330,390,.96,{pose:'mic',item:`<rect x="12" y="-124" width="16" height="9" rx="4" fill="#C0C8D8"/>`})+say(404,134,116,50,txt(462,168,23,'嗶嗶！'),'l'),
 ()=>scene('street',{zeb:560})+crit('bunny',290,390,.72,{pose:'down',bag:'#FF8FB1'})+crit('duck',430,392,.68,{pose:'wave',bag:'#7FB8FF'}),
 ()=>scene('street',{zeb:570,lt:'red',lx:236})+tPolice(400,390,.94,{pose:'point',flip:1})+say(452,92,150,68,C(488,126,17,'#FF5A5A')+R(480,122,16,8,WH,2)+C(560,126,17,'#3FCF80')+L('M552 127l6 6l10 -12',WH,4),'l'),
 ()=>scene('street',{zeb:570})+icon('🚗',150,290,84)+crit('bunny',300,390,.72,{pose:'point',flip:1,bag:'#FF8FB1'})+crit('duck',430,392,.68,{pose:'point',bag:'#7FB8FF'})+bdg(366,196,.01,'')+R(290,176,150,40,WH,20,OP(.92))+lk(365,196),
 ()=>scene('street',{zeb:418,lt:'green',lx:228})+crit('bunny',376,326,.6,{pose:'wave',bag:'#FF8FB1'})+crit('duck',460,324,.56,{pose:'wave',bag:'#7FB8FF'})+tPolice(586,392,.84,{pose:'up'})];
// 12 小診所，不害怕
const cw=()=>old('clinic43',0,1)+R(97,38,200,68,'#3A3A6A',14)+R(104,45,186,54,'#2A2A54',10)+T(158,54,1.7,HANG.bell('#FFCB4D').replace(/M0 0V4/,'M0 0'))+txt(134,68,.01,'')+txt(238,90,46,'3','#FFE27A')+L('M197 56V88','#5A5A8A',2);
const table12=x=>tbl(x,352,132,70);
N9.clinic=[
 ()=>scene('living',{th:'peach',pt:0})+hero(380,370,206,look({prop:'',back:''}))+`<path d="M336 252 Q380 240 424 252 L436 320 Q426 326 412 320 L402 268 Q380 262 358 268 L348 320 Q334 326 324 320Z" fill="#FFB0C8" opacity=".95"/>`+pet(520,374,96)+lines(['M440 226 l14 -6','M444 242 l18 0'],'#B99CFF',3)+say(434,140,100,46,txt(484,172,22,'咳咳'),'l'),
 ()=>cw()+half9(nurse(606,268,1),204)+fbAt('duck',{pose:'wave'},250,372,112,()=>place(animal('duck'),204,270,70,70))+hero(428,374,196,plain())+pet(536,376,84),
 ()=>scene('cdoor',{})+hero(300,374,200,plain())+pet(456,376,94)+lines(['M232 196 q-20 -10 -40 0','M232 216 q-24 -10 -48 0'],'#8ECBF0',4)+say(480,146,160,56,hearts([[534,173,12]])+L('M560 174h48','#C9B8E8',6),'l'),
 ()=>old('clinic43doc',0,1)+hero(330,374,194,plain())+owlDoc(520,374,1)+`<path d="M505 278 Q494 326 448 324 Q388 316 346 286" stroke="#3A6AB8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="342" cy="284" r="10" fill="#C9D6E8" stroke="#3A6AB8" stroke-width="4"/>`+pet(646,378,82)+hearts([[384,232,10],[416,206,7]]),
 ()=>old('clinic43doc',0,1)+hero(330,374,194,plain(),{mouth:'open'})+owlDoc(540,374,1)+P('M476 254L346 238V262L476 268Z','#FFF3A0',OP(.8))+R(472,252,34,14,'#5A6A9A',5)+R(470,250,8,18,'#FFD95A',3)+say(210,120,92,48,txt(256,153,24,'啊～'),'r'),
 ()=>old('clinic43doc',0,1)+hero(286,374,194,plain())+owlDoc(464,374,1)+table12(620)+place(ICONART['🥛'],570,226,58,58)+at(652,284,1,P('M-22 -44H22L24 0H-24Z',WH)+P('M-22 -44H22L23 -34H-23Z','#8EC6F4')+P(heartD(0,-17,9),'#FF8FB1')+L('M-12 -44Q-12 -56 0 -56Q12 -56 12 -44','#8EC6F4',3))+bdg(560,150,34,L('M560 150V128M560 150L574 158','#3A2A5C',4.4)+[0,90,180,270].map(a=>C(560+26*Math.cos(a*.01745),150+26*Math.sin(a*.01745),2.2,'#B99CFF')).join(''),'#C9B8E8'),
 ()=>cw()+pet(208,376,92)+hero(330,374,196,plain())+nurse(480,376,1.14)+C(408,288,20,'#FFE27A')+C(408,288,20,'none',' stroke="#FFFFFF" stroke-width="3"')+P(starD(408,288,13),'#FF8FB1')+sparkles([[402,186,7],[260,196,6],[566,190,6]])];
// 13 心情小雲朵（同一間白天的房間，天氣跟著故事）
const md=(o)=>scene('bed',Object.assign({bx:470,np:1},o));
N9.mood=[
 ()=>md({t:'day'})+hero(330,372,204,plain())+mood(330,372,204,'rainbow')+sparkles([[232,200,6],[430,190,6]],'#FFC83A'),
 ()=>md({t:'day'})+hero(300,372,204,plain())+mood(300,372,204,'#FFE27A')+pet(424,376,98)+icon('🌸',404,268,44)+L('M224 120l-14 -10M376 120l14 -10M300 72v-14','#FFB82E',4),
 ()=>md({t:'day'})+hero(280,372,204,plain())+mood(280,372,204,'#FF8A8A',{face:'mad',spark:1})+E(410,388,72,6,'#2A1A4A',OP(.12))+blocks(410,390,true),
 ()=>md({t:'day'})+hero(320,372,204,plain(),{eyes:'closed'})+mood(320,372,204,'#FFD0D0',{face:'calm'})+[1,2,3,4,5].map((q,i)=>bdg(204,116+i*46,19,txt(204,123+i*46,21,q),'#B99CFF')).join('')+lines(['M404 236 q20 -8 40 0','M404 256 q24 -8 48 0'],'#8ECBF0',4),
 ()=>md({t:'rain'})+hero(300,372,204,plain())+mood(300,372,204,'#8FB8F0',{face:'sad',rain:1}),
 ()=>md({t:'rain'})+hero(300,372,204,plain())+pet(400,378,110)+mood(300,372,204,'#B8D4F8',{face:'calm'})+hearts([[374,190,10],[424,168,8]]),
 ()=>md({t:'rbow'})+hero(320,372,204,plain())+pet(438,376,98)+mood(320,372,204,'rainbow')+sparkles([[222,200,7],[420,190,7],[452,140,5]],'#FFC83A')];
// 14 溜滑梯排排隊
N9.slide=[
 ()=>scene('park',{sl:1})+hero(214,394,180,plain())+crit('bunny',320,388,.64,{pose:'up'})+crit('bear',436,392,.66,{pose:'point'})+pet(512,394,66),
 ()=>scene('park',{sl:1})+crit('bear',540,372,.7,{pose:'up'})+crit('bunny',446,386,.64,{pose:'hip',flip:1})+crit('squirrel',616,388,.62,{pose:'hip'})+lines(['M452 240 l-16 -10','M628 240 l16 -10'],'#FF6F7A',4)+sweat(566,212),
 ()=>scene('park',{sl:1})+hero(320,394,196,plain())+crit('bear',470,386,.66,{pose:'down'})+crit('squirrel',580,390,.6,{pose:'down'})+say(176,96,118,52,txt(235,130,24,'排隊'),'r'),
 ()=>scene('park',{sl:1})+hero(196,394,166,plain())+[[292,'bunny'],[384,'bear'],[476,'squirrel']].map(([x,k])=>crit(k,x,388,.58,{pose:'down'})).join('')+L('M672 152q46 42 48 104','#FF6F7A',5)+L('M710 246l11 14l8 -15','#FF6F7A',5),
 ()=>scene('park',{sl:1})+hero(320,394,196,plain())+crit('squirrel',468,388,.66,{pose:'down'})+sweat(502,252)+say(170,96,132,52,txt(236,130,23,'你先玩'),'r'),
 ()=>scene('park',{sl:1})+hero(250,394,194,plain())+pet(338,396,72)+crit('bear',408,390,.62,{pose:'up'})+crit('bunny',506,392,.58,{pose:'up'})+crit('squirrel',604,390,.6,{pose:'up'})+hearts([[330,166,10],[462,176,9]])+sparkles([[560,140,8]])];
// 15 垃圾車來了！（垃圾車在馬路上，大家在人行道排隊）
const kit15=()=>old('kitchen33');
N9.trash=[
 ()=>scene('street',{eve:1})+truckB(546,324,.98,'trash')+notes([[452,206],[494,184,.8],[414,176,.7]],'#FFFFFF')+hero(286,394,188,plain())+pet(390,394,74),
 ()=>kit15()+hero(316,376,200,plain())+tbl(548,360,220,72,'#8ED2C8')+icon('i:petbottle',478,258,64)+icon('i:e5box',550,262,66)+icon('i:e5tincan',620,262,60)+bagB(450,390,.92,'#7FB8FF')+bagB(520,392,.92,'#8EDC9C'),
 ()=>kit15()+hero(330,376,200,plain())+icon('i:foodbin',508,330,116)+bdg(462,208,36,icon('i:e5bpeel',462,208,50,-20))+bdg(558,208,36,icon('i:e5leftover',558,208,50))+L('M478 250l10 18M480 270l9 0l1 -10M542 250l-10 18M540 270l-9 0l-1 -10','#7A5AC0',4),
 ()=>kit15()+hero(330,376,200,plain())+bdg(466,222,50,icon('i:petbottle',472,208,58,128)+[[438,238],[446,250],[436,254],[452,240]].map(([x,y])=>P(`M${x} ${y-6}q-5 8 0 10q5 -2 0 -10Z`,'#6CC4F4')).join(''))+L('M524 244h28M541 233l12 11l-12 11','#7A5AC0',5)+bdg(606,250,50,icon('i:petflat',606,250,76))+pet(500,382,100),
 ()=>scene('street',{eve:1})+truckB(222,324,.94,'trash')+truckB(570,324,.94,'recycle')+hero(296,396,158,plain())+crit('bunny',420,394,.56,{pose:'hold',item:inBag('#8EDC9C')})+crit('bear',530,396,.6,{pose:'hold',item:inBag('#7FB8FF')})+notes([[330,196,.8],[368,178,.6]],'#FFFFFF'),
 ()=>scene('street',{eve:1})+truckB(566,324,.98,'recycle')+cleaner(470,392,.94,{pose:'up'})+hero(290,394,190,plain())+sparkles([[384,176,8],[548,170,7]]),
 ()=>scene('park',{})+`<circle cx="400" cy="196" r="150" fill="${'#FFF8D8'}" opacity=".35"/>`+(()=>{return `<defs>${H9.rg('bk3e',[[0,'#A8E6FF'],[1,'#4FA8E8']],.38,.32,.8)}</defs>`})()+at(400,196,1,C(0,0,100,'url(#bk3e)')+P('M-62 -42q22 -22 52 -10q12 32 -20 42q-32 0 -32 -32ZM22 10q32 -10 54 12q-12 42 -44 40q-20 -20 -10 -52ZM-22 64q22 -10 32 10q-22 16 -32 -10ZM30 -70q24 4 34 24q-18 6 -30 -4Z','#86DCA0')+P('M-58 -44q20 -16 44 -8q-20 4 -40 20Z','#B4F0C0')+HI(-40,-58,24,13,.4)+C(-30,-6,7.4,'#3A2A5C')+C(30,-6,7.4,'#3A2A5C')+C(-27.6,-8.6,2.4,WH)+C(32.4,-8.6,2.4,WH)+E(-46,14,10,6,'#FF9AB8',OP(.7))+E(46,14,10,6,'#FF9AB8',OP(.7))+L('M-26 24q26 24 52 0','#3A2A5C',5))+bdg(204,214,44,icon('i:petbottle',204,214,58))+L('M258 214h32l-9 -8M290 214l-9 8','#7A5AC0',5)+bdg(598,214,44,icon('i:waterbottle',598,214,60))+L('M508 214h34l-9 -8M542 214l-9 8','#7A5AC0',5)+hearts([[400,74,13]])];
// 16 坐捷運的小乘客（月台上都在黃線後面；先下後上）
N9.metro=[
 ()=>old('metro41gate')+hero(300,394,190,plain())+pet(402,394,76)+crit('bear',520,396,.84,{pose:'wave'}),
 ()=>old('metro41')+crit('bear',216,384,.74)+hero(340,390,184,plain())+crit('bunny',462,386,.68)+pet(566,390,70),
 ()=>old('metro41door')+crit('bunny',492,352,.62,{pose:'wave'})+L('M556 300v50M545 339l11 12l11 -12','#7A5AC0',6)+hero(300,394,178,plain())+pet(390,394,64)+L('M306 194l60 -4','#4FA8E8',.01),
 ()=>old('metro41car')+hero(310,388,200,plain())+at(462,384,1,E(0,2,40,5,'#2A1A4A',OP(.14)))+icon('🍪',462,304,52)+at(462,384,1,R(-40,-66,80,68,grad15('#FF9AB8'),12)+L('M-26 -64Q-26 -92 0 -92Q26 -92 26 -64','#E86A90',5)+P(heartD(0,-32,12),WH,OP(.85)))+bdg(588,150,40,icon('🍪',588,150,48)+L('M562 124L614 176','#FF5A5A',7),'#FF5A5A'),
 ()=>old('metro41car')+hero(300,390,198,plain())+grandma(490,392,.92,{cane:1,pose:'point',flip:1})+say(180,96,132,58,hearts([[246,126,13]]),'r'),
 ()=>old('metro41car')+pet(524,254,86)+hero(320,390,198,plain())+(()=>{const [x,y]=heroPt(320,390,198,60,63);return `<rect x="${x-3}" y="${y-14}" width="6" height="22" rx="3" fill="${skin()}" stroke="#E8B8A0" stroke-width="1"/>`})()+say(372,150,96,46,txt(420,182,22,'噓～'),'l'),
 ()=>old('metro41gate')+hero(290,394,190,plain())+pet(396,394,78)+grandma(530,396,.88,{pose:'wave',cane:0})+hearts([[418,186,11]])+sparkles([[214,200,7],[616,190,7]])];
/* ---------- 第 21 本《地球轉一圈》、第 22 本《一滴水的旅行》：背景補一輪 ---------- */
const B6=window.__b26||{};
const NEND='" opacity=".08"/>';   // n26f bedroom({night}) 最後一筆
const rest=s=>{const i=s.indexOf(NEND);return i<0?null:s.slice(i+NEND.length).replace(/<rect width="800" height="400" fill="#0A0A30" opacity="[.\d]+"\/>/,'<rect width="800" height="400" fill="#0A0A30" opacity=".1"/>')};
const rm=()=>scene('bed',{t:'night',bed:0,bx:250,wx:546,np:1,nc:1,nl:1,rx:400});   // 只留故事裡那一盞燈（＝太陽）
const EXR={};   // 河流場景再加的一層
const fl9=(L0,k=.7)=>L0.map(([x,y])=>bed(x,y,k,56)).join('');
EXR.river53peak=()=>cloud(120,150,.7,.9)+cloud(560,190,.5,.8)+birds(600,120,1,'#7A8AC0')+[[196,376,.9],[232,392,1.1],[20,372,1],[560,392,.9],[620,380,1.15],[660,396,.9],[752,384,1.2],[790,396,1]].map(([x,y,k])=>pine(x,y,k,'#4E9A78',{snow:1})).join('')+[[180,250],[300,300],[600,300],[250,340]].map(([x,y])=>P(starD(x,y,3.4,.3),WH,OP(.8))).join('')+P('M300 396Q340 372 384 396ZM100 398Q130 382 160 398ZM470 398Q510 376 552 398Z','#FFFFFF',OP(.85))+[['M250 196L214 262L262 246L248 300L300 236L292 200Z',.12],['M150 300L190 262L206 300L170 340Z',.1],['M470 210L520 262L486 256L548 316L500 306L452 236Z',.1],['M560 300L600 330L570 350Z',.08],['M330 230L322 290L352 262Z',.09]].map(([d,a])=>P(d,WH,OP(a))).join('')+P('M206 226l26 10l-16 6zM520 230l-24 14l20 2zM272 270l24 8l-20 8z',WH,OP(.8))+at(236,330,.9,flw(0,0,5,'#FFD95A')+flw(14,4,4.4,'#FF9AB8')+flw(-12,5,4.4,WH))+at(520,350,.9,flw(0,0,5,'#FF9AB8')+flw(14,4,4.4,'#FFD95A'));
EXR.river53stream=()=>[[150,232,.42,'g'],[186,230,.5,'p'],[222,232,.4,'g'],[262,230,.46,'y'],[330,230,.42,'g'],[470,230,.44,'g'],[508,230,.5,'p'],[546,232,.4,'g'],[590,230,.46,'y'],[640,232,.42,'g']].map(([x,y,k,c])=>tree(x,y,k,c)).join('')+cloud(400,90,.6,.9)+birds(320,90,1,'#7A8AC0')+fl9([[230,300],[600,290],[256,396],[560,398],[660,352]])+mushB9(300,372,.9)+bfly(280,250,1)+bfly(560,230,1,'#FFB36A','#FFE0A8')+grass(250,396,LT?10:30,531,{fl:.5,no:[[330,470,240,400]]});
EXR.river53lake=()=>[[40,222,.42,'g'],[80,220,.5,'p'],[124,222,.4,'g'],[300,218,.42,'g'],[344,218,.46,'y'],[390,218,.42,'p'],[640,220,.44,'g'],[690,222,.5,'y'],[740,222,.42,'p']].map(([x,y,k,c])=>tree(x,y,k,c)).join('')+cloud(470,70,.7,.9)+birds(250,80,1,'#7A8AC0')+[[190,280],[236,304],[660,268],[620,300],[330,326]].map(([x,y])=>E(x,y,17,5,'#5FBE80')+flw(x+4,y-4,5,'#FFB8D0')).join('')+fl9([[300,396],[430,390],[560,396],[650,372]])+dfly9(420,190)+grass(350,396,LT?8:24,532,{fl:.5});
EXR.river53sea=()=>[[330,222,.44,'g'],[372,220,.5,'p'],[420,220,.42,'g'],[470,220,.46,'y'],[520,220,.42,'g'],[600,222,.46,'p']].map(([x,y,k,c])=>tree(x,y,k,c)).join('')+cloud(150,80,.7,.9)+birds(520,140,1,'#7A8AC0')+fl9([[110,330],[230,352],[320,322],[60,392]])+bfly(260,250,1)+[[430,380],[520,346]].map(([x,y])=>P(starD(x,y,8,.5),'#FF9A7A')).join('')+grass(300,392,LT?8:22,533,{fl:.5,no:[[360,800,240,400]]});
EXR.river53=()=>fl9([[470,392],[560,372],[350,394]])+bfly(480,250,1,'#FFB36A','#FFE0A8')+[[360,232,.4,'g'],[300,236,.36,'y'],[540,236,.4,'p']].map(([x,y,k,c])=>tree(x,y,k,c)).join('');
EXR.sky51night=()=>constel9(250,90)+trow(300,511,.42,'n',{a:.85,st:64})+[[330,330],[470,336],[700,340]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#FFF0A8"/>`).join('');
const mushB9=(x,y,k)=>mushB(x,y,k),dfly9=(x,y)=>bfly(x,y,1,'#7EC6F0','#C8E8FF');
const constel9=(x,y)=>L(`M${x-34} ${y+8}L${x-14} ${y-10}L${x+8} ${y}L${x+28} ${y-16}L${x+46} ${y+4}`,'#C8D4FF',1.3,' stroke-dasharray="2.4 3" opacity=".85"')+[[-34,8],[-14,-10],[8,0],[28,-16],[46,4]].map(([a,b],i)=>P(starD(x+a,y+b,i%2?4:5.4),'#FFF6C8')).join('');
const exr=(k,s)=>{const A0=A;LT=!!(typeof S!=='undefined'&&S.lite);const defs=[];A={id:q=>'bk3'+k+'_'+q+(++UQ).toString(36),defs:x=>defs.push(x),has:{},X:{id:q=>q,addDefs:x=>defs.push(x)},P:false,stage:false};const id0=A.id,seen={};A.id=q=>seen[q]||(seen[q]=id0(q));try{const e=EXR[k]();return s+`<defs>${defs.join('')}</defs>`+e}catch(x){console.log('bk33 ex',k,x);return s}finally{A=A0}};
const withEx=fn=>()=>{const keep={};Object.keys(EXR).forEach(k=>{const f=CHBG[k];if(typeof f!=='function')return;keep[k]=f;CHBG[k]=function(w,h){const s=f.apply(this,arguments);return w===800&&h===400?exr(k,s):s}});try{return fn()}finally{Object.keys(keep).forEach(k=>{CHBG[k]=keep[k]})}};
/* ---------- 第 17～20 本：場景升級以後多出來的小動物，跟角色疊到的收起來（照 n33a 的做法：沒疊到的才留） ---------- */
const tuck=s=>{if(typeof s!=='string'||s.indexOf('c33k')<0)return s;try{const t=document.createElement('div');t.innerHTML='<svg>'+s+'</svg>';const v=t.firstChild;const kids=[...v.children];const bx=[];const num=(e,a)=>parseFloat(e.getAttribute(a));
 kids.forEach(e=>{const g=e.tagName.toLowerCase()==='svg'?[e]:[...e.querySelectorAll('svg[x][width]')].filter(q=>!q.closest('.c33k'));g.forEach(q=>{let x=num(q,'x'),y=num(q,'y'),w=num(q,'width'),h=num(q,'height');if(!(w>30&&h>30))return;let p=q.parentNode,a=1,b=0,c=1,d=0;while(p&&p!==v){const m=/translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*\)(?:\s*scale\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+))?\s*\))?/.exec(p.getAttribute&&p.getAttribute('transform')||'');if(m){const sx=m[3]==null?1:+m[3],sy=m[4]==null?sx:+m[4];x=x*sx+ +m[1];w*=sx;if(w<0){x+=w;w=-w}y=y*sy+ +m[2];h*=sy}p=p.parentNode}bx.push([x+w*.14,y,x+w*.86,y+h])})});
 v.querySelectorAll('.c33k').forEach(e=>{const g=e.firstElementChild,m=/translate\((-?[\d.]+) (-?[\d.]+)\).*?scale\((-?[\d.]+)/.exec(g&&g.getAttribute('transform')||'');if(!m)return;const X0=+m[1],Y0=+m[2],k=Math.abs(+m[3])||1,l=X0-24*k,r=X0+24*k,tp=Y0-94*k;if(bx.some(q=>r>q[0]-6&&l<q[2]+6&&Y0>q[1]&&tp<q[3]))e.remove()});return v.innerHTML}catch(e){console.log('bk33 tuck',e);return s}};
/* 場景升級以後疊到的東西：第 18 本的畫蓋住牆上原本那一幅（剛好掛在金框的位置）；第 20 本的湯鍋放回爐子上、清潔劑收進高櫃子 */
const reArt=(x0,y0,w,h,nx,ny,f)=>o=>{let s=o();const rs=(a,b)=>{if(s.indexOf(a)<0){console.log('bk33 reArt',a);return}s=s.replace(a,b)};rs(`<rect x="${x0-8}" y="${y0-8}" width="${w+16}"`,`<rect x="${nx-8}" y="${ny-8}" width="${w+16}"`);rs(`<rect x="${x0-4}" y="${y0-4}" width="${w+8}"`,`<rect x="${nx-4}" y="${ny-4}" width="${w+8}"`);rs(`<g transform="translate(${x0} ${y0}) scale(`,`<g transform="translate(${nx} ${ny}) scale(`);if(f)f(rs);return tuck(s)};
const MEND={mypainting5:reArt(400,70,180,126,310,114,rs=>{rs('<g transform="translate(632 180)">','<g transform="translate(546 226)">')}),mypainting6:reArt(330,60,170,118,315,118),mypainting7:reArt(340,60,170,118,315,118),
 homedetective3:()=>tuck(old('home50b'))+R(398,212,122,9,'#4A4A68',4)+E(459,212,44,4,'#FF9A6A',OP(.8))+icon('i:s46hotpot',459,177,110)+L('M446 134q-8 -9 0 -18q8 -9 0 -18M470 138q-8 -9 0 -18q8 -9 0 -18','#FFFFFF',3.4,OP(.9))+hero(300,398,256,look({prop:''}))+pet(180,398,100)+say(478,24,152,66,txt(554,67,26,'熱的不碰','#FF6F91'),'l'),
 homedetective4:()=>tuck(old('home50b'))+R(496,34,128,84,WH,9)+R(504,42,112,68,'#E6D8F6',5)+R(504,102,112,8,'#C8A0D8',2)+icon('i:s46detergent',560,74,56)+R(616,66,5,20,'#FFC94D',2.5)+L('M522 168Q500 146 512 126','#7FB8FF',4,' stroke-dasharray="8 7"')+P('M504 130L513 119L521 131Z','#7FB8FF')+hero(330,398,256,look({prop:''}))+pet(200,398,100)+say(396,170,150,70,txt(471,214,26,'收高高','#7A5AC0'),'l')};
/* ---------- 防災包（3.2 我畫的小東西 c32kit）：紅色十字換成愛心。第 39、46、49 章場景和故事書第 19 本都用這一個 ---------- */
try{const K9=SCN.LIB&&SCN.LIB.c32kit;if(K9)K9.f=()=>R(-11,-18,22,18,'#FF9A6A',4)+R(-11,-18,22,5,'#FFB88A',3)+C(0,-8.6,4.8,WH)+P(heartD(0,-8.8,3),'#FF7A9A')+L('M-5 -18q5 -6 10 0','#E8784A',1.8)+R(12,-14,5,14,'#9FD8F4',2)+R(13,-16,3,3,'#7FB8E8',1)+R(-9,-16,2.4,13,WH,1.2,OP(.3))}catch(e){console.log('n33c1 kit',e)}
/* ---------- 接到故事屋 ---------- */
const nfix=s=>String(s).replace(/<path d="M-1\.6 -2\.6 h3\.2[^>]*\/>/g,`<path d="${heartD(0,-.6,2.6)}" fill="#FF8FB1"/>`);   // 護理師帽子上的十字換成愛心
const put=(id,j,fn)=>{const A9=ART99.books[id];if(!A9||typeof A9[j]!=='function'||A9[j].__c33)return 0;const old0=A9[j];const g=function(){if(window.__c33bk0)return old0.apply(this,arguments);let s='';const A0=A,df=[],pf='bk3p'+(++UQ).toString(36)+'_';A={id:q=>pf+q,defs:x=>df.push(x),has:{},X:{id:q=>pf+q,addDefs:x=>df.push(x)},P:false,stage:false};LT=!!(typeof S!=='undefined'&&S.lite);try{s=fn(old0);if(s&&df.length)s=`<defs>${df.join('')}</defs>`+s}catch(e){console.log('n33c1',id,j,e);s=''}finally{A=A0}return s||old0.apply(this,arguments)};g.__c33=1;g.__old=old0;A9[j]=g;return 1};
function inst(){let c=0;Object.keys(N9).forEach(id=>N9[id].forEach((fn,j)=>{c+=put(id,j,()=>nfix(fn()).split('bk3hf').join('bk3hf'+(++UQ).toString(36)).split('bk3e"').join('bk3e'+UQ.toString(36)+'"').split('#bk3e)').join('#bk3e'+UQ.toString(36)+')'))}));
 const E1=ART99.books.earthspin;if(E1&&E1.length>8&&!E1[0].__c33){
  const bedH=(o,cl)=>scene('bed',{t:'night',bx:220,wx:540,q:0,np:1,nc:1,rx:560})+heroHead(284,o.sit?218:240,o.sit?124:108,pj(),cl)+quiltB(218,442,274,'#9AA8F4')+pet(560,376,100);
  c+=put('earthspin',0,()=>bedH({})+say(300,56,188,92,sunI2(358,102,20)+txt(434,120,52,'?'),'l')+sparkles([[500,40,6]],'#FFE27A'));
  [1,2,3,4,5].forEach(j=>{c+=put('earthspin',j,o=>{const r=rest(o());return r==null?'':rm()+r})});
  c+=put('earthspin',7,o=>withEx(o)().replace(/<path d="M657\.2 56A24[^>]*\/>/,''));   // 場景本來就有月亮，多的那一個拿掉
  c+=put('earthspin',8,()=>bedH({sit:1},true)+say(326,70,158,74,moonI2(370,107,20)+txt(434,118,30,'Zz','#9A7AE0'),'l')+`<g transform="translate(-206 6)">${zz(560,180)}</g>`)}
 if(ART99.books.dropjourney)[0,1,2,3,4,5,6,7,8].forEach(j=>{c+=put('dropjourney',j,o=>withEx(o)())});
 ['libvoice','mypainting','orangehelmet','homedetective'].forEach(id=>(ART99.books[id]||[]).forEach((f,j)=>{const m=MEND[id+j];c+=put(id,j,m?o=>m(o):o=>tuck(o()))}));return c}
// 第 23、24 本（還用「場景＋角色排一排」的頁）：場景裡的路人小動物收起來，跟第 25 本以後一樣，才不會跟故事角色重複、疊在一起
const quiet=()=>{try{const sc=document.querySelector('#screen .reader.r99 .rscene:not(.r99art)>svg.bg');if(!sc||sc.__c33q)return;sc.__c33q=1;if(window.__c33bk0)return;sc.querySelectorAll('.c33k').forEach(e=>{e.style.display='none'});sc.querySelectorAll('.a30xwk').forEach(e=>{if(e.querySelector('.blink'))e.style.display='none'})}catch(e){console.log('bk33 quiet',e)}};
try{const wt=()=>{const el=document.querySelector('#screen');if(!el||el.__c33o||typeof MutationObserver==='undefined')return;el.__c33o=1;new MutationObserver(quiet).observe(el,{childList:true})};wt();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wt)}catch(e){}
window.BKS33={n:0,scene,old,G9,N9,tuck,inst};const go33=()=>{window.BKS33.n+=inst()};go33();setTimeout(go33,0);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go33);
}catch(e){console.log('n33c1',e);window.__c33bkerr=String(e&&e.stack||e)}};MAIN(0)}).toString()+')()')})();
