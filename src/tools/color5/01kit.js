/* ================= 塗色本新線稿（hero/color5.js）—— 2026-12-31 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 舊的簡單線稿重畫成新的一頁，接在所有舊頁後面（顏色是用「第幾頁第幾塊」存的，舊頁一塊都不能動）。
 * 沒塗過的舊頁：換成新的；塗過的舊頁：作品原樣留著，新的排在它前面。window.L5off=1 可以整組關掉。
 * page() 的先後順序就是存檔用的編號：上架以後不能調動順序、不能插隊、不能刪，新的一律加在最後面；每一頁裡區塊的順序也不能再動。
 * 200×200；r＝可以塗的區塊（後面的蓋住前面的），deco＝線條（不能塗）。 */
try{
window.COLOR5=(()=>{
const n=v=>{const x=Math.round(+v*10)/10;return Object.is(x,-0)?'0':String(x)},K='#3A2E5C',W='#FFFFFF',PK='#FFB3C9';
const NP={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,A:7,Z:0};
/* 把一段路徑搬到 (x,y)、放大 s 倍；f=-1 左右翻面 */
const xf=(d,x=0,y=0,s=1,f=1)=>{const T=d.match(/[a-zA-Z]|-?\d*\.?\d+/g)||[];let o='',i=0,c='M';while(i<T.length){if(/[a-zA-Z]/.test(T[i]))c=T[i++];const u=c.toUpperCase(),m=NP[u],ab=c===u;if(!m){if(u!=='Z')throw new Error('path '+d.slice(0,60));o+=c;if(i<T.length&&!/[a-zA-Z]/.test(T[i]))throw new Error('path2 '+d.slice(0,80));continue}const v=T.slice(i,i+m).map(Number);i+=m;let w;if(u==='A')w=[v[0]*s,v[1]*s,v[2]*f,v[3],f<0?1-v[4]:v[4],(ab?x:0)+f*s*v[5],(ab?y:0)+s*v[6]];else if(u==='H')w=[(ab?x:0)+f*s*v[0]];else if(u==='V')w=[(ab?y:0)+s*v[0]];else w=v.map((q,k)=>k%2?(ab?y:0)+s*q:(ab?x:0)+f*s*q);o+=c+w.map(n).join(' ')}return o};
const P=d=>['path',`d="${d}"`],dot=(x,y,a,b=a)=>`M${n(x-a)} ${n(y)}A${n(a)} ${n(b)} 0 1 0 ${n(x+a)} ${n(y)}A${n(a)} ${n(b)} 0 1 0 ${n(x-a)} ${n(y)}Z`,box=(x,y,w,h,r=3)=>{r=Math.min(r,w/2,h/2);return `M${n(x+r)} ${n(y)}H${n(x+w-r)}Q${n(x+w)} ${n(y)} ${n(x+w)} ${n(y+r)}V${n(y+h-r)}Q${n(x+w)} ${n(y+h)} ${n(x+w-r)} ${n(y+h)}H${n(x+r)}Q${n(x)} ${n(y+h)} ${n(x)} ${n(y+h-r)}V${n(y+r)}Q${n(x)} ${n(y)} ${n(x+r)} ${n(y)}Z`};
const C=(x,y,r)=>P(dot(x,y,r)),E=(x,y,a,b)=>P(dot(x,y,a,b)),R=(x,y,w,h,r)=>P(box(x,y,w,h,r));
const L=(d,w=2.2,c=K)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,D=(x,y,r,c=K)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${c}"/>`,El=(x,y,a,b,c=K,o='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${c}"${o}/>`,Fi=(d,c=K)=>`<path d="${d}" fill="${c}"/>`;
const T=(x,y,s,d,f=1)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${n(f*s*100)/100} ${n(s*100)/100})">${d}</g>`;
const both=d=>d+xf(d,0,0,1,-1);
const star=(x,y,r,f=.5)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,z=i%2?r*f:r;d+=(i?'L':'M')+n(x+z*Math.cos(a))+' '+n(y+z*Math.sin(a))}return d+'Z'},heart=(x,y,s)=>`M${n(x)} ${n(y+s)}C${n(x-s*1.7)} ${n(y-s*.2)} ${n(x-s*.9)} ${n(y-s*1.2)} ${n(x)} ${n(y-s*.35)}C${n(x+s*.9)} ${n(y-s*1.2)} ${n(x+s*1.7)} ${n(y-s*.2)} ${n(x)} ${n(y+s)}Z`;
const cloud=(x,y,s=1)=>xf('M-26 10Q-34 8 -31 0Q-27 -7 -18 -5Q-13 -18 1 -14Q14 -18 18 -4Q30 -6 31 3Q31 10 24 10Z',x,y,s);
const curl=(cx,cy,rx,ry,k,a0=0,a1=360,b=.58)=>{let d='',Q=[];for(let i=0;i<=k;i++){const a=(a0+(a1-a0)*i/k)*Math.PI/180;Q.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}d=`M${n(Q[0][0])} ${n(Q[0][1])}`;for(let i=1;i<Q.length;i++){const w=Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1])*b;d+=`A${n(w)} ${n(w)} 0 0 1 ${n(Q[i][0])} ${n(Q[i][1])}`}return d+'Z'};
/* 手臂、腿：從 (x0,y0) 到 (x1,y1)，尾端是圓的手（r） */
const limb=(x0,y0,x1,y1,w,r=0)=>{const l=Math.hypot(x1-x0,y1-y0)||1,u=(x1-x0)/l,v=(y1-y0)/l,h=w/2,a=[x0-v*h,y0+u*h],b=[x0+v*h,y0-u*h];if(!r)return `M${n(a[0])} ${n(a[1])}L${n(x1-v*h)} ${n(y1+u*h)}L${n(x1+v*h)} ${n(y1-u*h)}L${n(b[0])} ${n(b[1])}Z`;const k=Math.sqrt(Math.max(0,r*r-h*h)),cx=x1-u*k,cy=y1-v*k;return `M${n(a[0])} ${n(a[1])}L${n(cx-v*h)} ${n(cy+u*h)}A${n(r)} ${n(r)} 0 1 0 ${n(cx+v*h)} ${n(cy-u*h)}L${n(b[0])} ${n(b[1])}Z`};
const petal=(x,y,r,k=5,a=.62,b=.62)=>{let d='';for(let i=0;i<k;i++){const t=-Math.PI/2+i*2*Math.PI/k;d+=dot(x+Math.cos(t)*r*a,y+Math.sin(t)*r*a,r*b)}return d};
/* 眼睛、臉 */
const eye=(x,y,k=1)=>El(x,y,4.5*k,5.7*k)+D(x+1.5*k,y-2.1*k,1.8*k,W)+D(x-1.5*k,y+2.3*k,.9*k,W);
const shutE=(x,y,k=1)=>L(`M${n(x-5*k)} ${n(y)}q${n(5*k)} ${n(5*k)} ${n(10*k)} 0`,2.4*k);
const joyE=(x,y,k=1)=>L(`M${n(x-5*k)} ${n(y+2*k)}q${n(5*k)} ${n(-7*k)} ${n(10*k)} 0`,2.4*k);
const mo=(x,y,k=1,o)=>o==='o'?`<path d="M${n(x-6.4*k)} ${n(y)}Q${n(x)} ${n(y+2.4*k)} ${n(x+6.4*k)} ${n(y)}Q${n(x+5.4*k)} ${n(y+9*k)} ${n(x)} ${n(y+9*k)}Q${n(x-5.4*k)} ${n(y+9*k)} ${n(x-6.4*k)} ${n(y)}Z" fill="#fff" stroke="${K}" stroke-width="${n(2*k)}" stroke-linejoin="round"/>`:L(`M${n(x-5*k)} ${n(y)}q${n(5*k)} ${n(5*k)} ${n(10*k)} 0`,2.2*k);
const chk=(x,y,k=1)=>El(x,y,4.4*k,2.8*k,PK,' opacity=".85"');
/* 太陽花、雲上的小臉 */
const smile=(x,y,k=1)=>eye(x-7*k,y,.62*k)+eye(x+7*k,y,.62*k)+mo(x,y+5*k,.62*k)+chk(x-13*k,y+5*k,.7*k)+chk(x+13*k,y+5*k,.7*k);
/* ---------- 坐著的小動物：(0,0) 是腳底中間，大約 100 高 ---------- */
const EAR={
 cat:{b:()=>both('M-29 -70L-29 -97Q-28 -103 -22 -99L-6 -88Z'),d:both('M-24 -80L-24 -92L-15 -86')},
 dog:{f:()=>both('M-19 -89C-36 -95 -44 -76 -38 -58C-34 -48 -25 -52 -25 -62C-25 -72 -23 -80 -19 -89Z'),d:''},
 rabbit:{b:()=>both('M-20 -84C-29 -102 -29 -130 -18 -132C-7 -132 -4 -106 -5 -88Z'),d:both('M-18 -122Q-22 -108 -15 -94')},
 bear:{b:()=>both(dot(-22,-86,11)),d:both('M-27 -88Q-24 -94 -18 -91')},
 hamster:{b:()=>both(dot(-23,-85,9.6)),d:both('M-27 -87Q-24 -92 -19 -90')},
 pig:{b:()=>both('M-27 -76L-30 -98Q-29 -103 -23 -100Q-10 -96 -7 -88Z'),d:both('M-25 -84L-25 -94')},
 sheep:{b:()=>both('M-25 -74C-40 -84 -48 -74 -43 -66C-39 -60 -30 -60 -24 -64Z'),d:''},
 lion:{b:()=>both(dot(-21,-86,9.6)),d:''},
 fox:{b:()=>both('M-30 -70L-33 -100Q-32 -106 -26 -102L-6 -88Z'),d:both('M-27 -78L-28 -94L-17 -87')},
 panda:{b:()=>both(dot(-22,-86,11)),d:''},frog:{b:()=>both(dot(-16,-88,13)),d:''},monkey:{b:()=>both(dot(-31,-68,11)),d:both('M-35 -71Q-31 -76 -27 -71')},sloth:{b:()=>'',d:''},koala:{b:()=>both(dot(-30,-82,15)),d:both('M-38 -84Q-32 -92 -24 -86')}};
const TAIL={cat:'M22 -4C42 -2 50 -18 45 -34C42 -42 51 -46 56 -38C64 -18 48 10 20 6Z',dog:'M22 -8C34 -8 42 -18 42 -30C42 -38 52 -38 52 -29C52 -12 40 2 22 4Z',rabbit:dot(27,-9,10),bear:'',hamster:'',pig:'',sheep:'',lion:'M22 -6C38 -4 48 -14 48 -28L54 -28C56 -8 42 4 22 3Z',fox:'M20 -2C36 4 60 0 60 -26C60 -40 50 -48 46 -52C44 -38 36 -34 30 -26C26 -18 24 -10 20 -2Z',panda:'',frog:'',monkey:'M22 -4C44 0 54 -14 48 -30C44 -40 54 -44 58 -36C68 -12 48 12 20 6Z',sloth:'',koala:''};
const BODY='M-14 -46C-25 -36 -29 -20 -28 -10C-27 -1 -17 0 0 0C17 0 27 -1 28 -10C29 -20 25 -36 14 -46Z';
const AR={down:'M-13 -36C-15 -24 -14 -12 -14 -6C-14 1 -2 1 -2 -6L-2 -28Z',up:'M-15 -42C-26 -42 -36 -50 -40 -60C-44 -69 -55 -64 -51 -55C-46 -42 -34 -28 -17 -26Z',hold:'M-18 -40C-26 -32 -22 -20 -10 -20C-3 -20 -3 -30 -9 -31C-13 -32 -12 -38 -8 -42Z',side:'M-15 -42C-26 -40 -36 -32 -40 -26C-44 -18 -34 -14 -30 -21C-26 -26 -18 -28 -12 -30Z'};
/* o：al/ar 手（down/up/hold/side/''）、e 眼（shut/joy）、m 'o' 張嘴、bow 蝴蝶結、tail false、body 換身體、hat、sc 圍巾 */
const pal=(A,k,x,y,s=1,o={})=>{const f=o.f||1,g=(d,a)=>{if(d)A(P(xf(d,x,y,s,f)));if(a)A.d(T(x,y,s,a,f))},w=2.2/Math.sqrt(s);const H=EAR[k],mz=k==='pig'||k==='frog'?null:1,al=o.al==null?'down':o.al,ar=o.ar==null?'down':o.ar;
 if(o.tail!==false)g(TAIL[k]);g(both(dot(-17,-4,12,6.4)));g(k==='sheep'?curl(0,-24,24,21,11):BODY);if(k!=='sheep'&&k!=='hamster')g(dot(0,-19,13.4,15));if(k==='hamster')g(dot(0,-20,16,16));
 if(k==='lion')g(curl(0,-66,33,31,13));if(H.b&&!o.noear)g(H.b(),H.d?L(H.d,w):'');
 g(k==='pig'||k==='bear'||k==='panda'?dot(0,-66,31,26):k==='hamster'?'M0 -92C22 -92 33 -78 34 -62C35 -46 20 -40 0 -40C-20 -40 -35 -46 -34 -62C-33 -78 -22 -92 0 -92Z':k==='frog'?dot(0,-64,32,24):k==='rabbit'?dot(0,-66,28,25):dot(0,-66,30,26));
 if(k==='sheep')g(curl(0,-86,17,9,8));if(k==='panda'){g(both('M-7 -72C-10 -80 -20 -78 -21 -68C-22 -60 -12 -56 -8 -62C-6 -66 -6 -68 -7 -72Z'))}
 if(k==='sloth')g('M0 -86C16 -88 25 -78 25 -64C25 -50 14 -44 0 -44C-14 -44 -25 -50 -25 -64C-25 -78 -16 -88 0 -86Z');if(k==='monkey')g('M0 -80C6 -90 24 -86 23 -70C22 -62 24 -56 19 -50C13 -42 -13 -42 -19 -50C-24 -56 -22 -62 -23 -70C-24 -86 -6 -90 0 -80Z');
 if(k==='pig')g(dot(0,-58,11.6,8.4));else if(k==='fox')g('M-29 -62C-18 -66 -8 -60 0 -52C8 -60 18 -66 29 -62C26 -46 12 -40 0 -40C-12 -40 -26 -46 -29 -62Z');else if(k==='bear'||k==='dog'||k==='lion'||k==='koala'&&0)g(dot(0,-56,13,9.4));
 if(H.f)g(H.f());
 if(o.sc)g('M-22 -46Q0 -36 22 -46L24 -39Q0 -28 -24 -39Z');
 const ey=o.e==='shut'?shutE:o.e==='joy'?joyE:eye,ex=k==='frog'?16:k==='panda'?13.5:12.5,eyY=k==='frog'?-88:-68;let d=ey(-ex,eyY,1)+ey(ex,eyY,1);
 const ny=k==='pig'?-58:-61;if(k==='pig')d+=El(-4,ny,1.8,2.7)+El(4,ny,1.8,2.7)+mo(0,-48.4,.8,o.m);else if(k==='frog')d+=L('M-15 -62Q0 -48 15 -62',2.4)+D(-3,-72,1.1)+D(3,-72,1.1);else if(k==='koala')d+=El(0,-62,5.4,7.4)+mo(0,-52,.7,o.m);
 else{d+=(k==='cat'||k==='rabbit'||k==='hamster'?Fi('M-3.6 -62.6H3.6Q3.4 -59 0 -58.2Q-3.4 -59 -3.6 -62.6Z'):El(0,ny,4.4,3.2)+D(-1.2,ny-1,1,W))+(o.m==='o'?mo(0,-55,.9,'o'):L('M0 -58V-55M0 -55q-4 4.4 -8 1M0 -55q4 4.4 8 1',2))}
 d+=k==='frog'?chk(-23,-64,1.1)+chk(23,-64,1.1):chk(-21,-59,1.05)+chk(21,-59,1.05);if(k==='cat')d+=L('M-25 -62l-12 -2M-25 -57l-11 3M25 -62l12 -2M25 -57l11 3',1.7)+L('M-6 -91v6M0 -92v8M6 -91v6',2);if(k==='hamster')d+=L('M-5 -91Q0 -82 5 -91',2);if(k==='dog'&&o.spot)d+='';if(k==='sloth')d+=L('M-17 -70q-6 3 -8 8M17 -70q6 3 8 8',3.4);
 A.d(T(x,y,s,d,f));
 const pw=(q,a)=>a==='down'?L('M-10 -5v3.6M-6 -5v3.6',1.7):'';g(al?AR[al]:'',al==='down'?L('M-10 -4v3.4M-6.4 -4v3.4',1.7):'');if(ar){A(P(xf(AR[ar],x,y,s,-f)));if(ar==='down')A.d(T(x,y,s,L('M-10 -4v3.4M-6.4 -4v3.4',1.7),-f))}
 A.d(T(x,y,s,L('M-22 -5v3.4M-17 -4.6v3.4M22 -5v3.4M17 -4.6v3.4',1.7),f));
 if(o.bow){g('M0 -40C-8 -50 -18 -48 -17 -40C-18 -32 -8 -31 0 -40C8 -31 18 -32 17 -40C18 -48 8 -50 0 -40Z');A.d(T(x,y,s,D(0,-40,3.4)+L('M-6 -40h-6M6 -40h6',1.8),f))}
 return {at:(a,b)=>[x+f*s*a,y+s*b]}};
/* ---------- 小朋友（全身、有脖子、有兩隻手）：(0,0) 是腳底中間，大約 122 高 ----------
 * o：h 頭髮（bob/twin/pony/boy/bun/curly/cap）、lh/rh 兩隻手的位置、dress、sit（坐著：腿短）、e、m、apron、bag */
const kid=(A,x,y,s=1,o={})=>{const f=o.f||1,g=(d,a)=>{if(d)A(P(xf(d,x,y,s,f)));if(a)A.d(T(x,y,s,a,f))},h=o.h||'bob',lh=o.lh||[-27,-40],rh=o.rh||[27,-40],lg=o.sit?-22:0;const hy=-97;
 if(o.back)o.back(g);
 if(h==='bob')g(`M-27 ${hy+2}C-31 ${hy-32} 31 ${hy-32} 27 ${hy+2}C29 ${hy+16} 28 ${hy+24} 25 ${hy+27}H-25C-28 ${hy+24} -29 ${hy+16} -27 ${hy+2}Z`);
 if(h==='long')g(`M-26 ${hy}C-30 ${hy-34} 30 ${hy-34} 26 ${hy}L29 ${hy+48}Q15 ${hy+54} 0 ${hy+50}Q-15 ${hy+54} -29 ${hy+48}Z`);
 if(h==='twin')g(both(`M-24 ${hy-6}C-40 ${hy-16} -50 ${hy} -44 ${hy+16}C-40 ${hy+26} -30 ${hy+22} -30 ${hy+10}C-30 ${hy+4} -26 ${hy} -24 ${hy-6}Z`),D(-28,hy-5,2.6)+D(28,hy-5,2.6));
 if(h==='pony')g(`M14 ${hy-22}C34 ${hy-34} 50 ${hy-20} 46 ${hy+2}C44 ${hy+16} 34 ${hy+14} 34 ${hy+4}C34 ${hy-6} 28 ${hy-10} 16 ${hy-10}Z`);
 if(h==='curly')g(curl(0,hy-3,31,27,13,140,400));
 if(!o.nolegs){g(box(-13,-38,12,32+0*lg,3)+box(1,-38,12,32,3));g(both('M-1 -11V0H-18Q-20 -11 -9 -11Z'),L('M-15 -3.4H-4M15 -3.4H4',1.6))}
 g(limb(-13,-62,lh[0],lh[1],9.6,7)+limb(13,-62,rh[0],rh[1],9.6,7));
 if(o.dress)g('M-15 -68Q0 -60 15 -68L17 -44L28 -20Q0 -10 -28 -20L-17 -44Z',L('M-17 -44Q0 -38 17 -44',2)+L('M-10 -38Q-14 -26 -15 -17M10 -38Q14 -26 15 -17',1.8));
 else{g('M-13 -38H13L15 -16H1.6L0 -28L-1.6 -16H-15Z');g('M-15 -68Q0 -60 15 -68L17 -34H-17Z')}
 {const sl=(sx,q)=>{const dx=q[0]-sx,dy=q[1]+62,l=Math.hypot(dx,dy)||1;return limb(sx*.8,-62,sx+dx/l*15,-62+dy/l*15,14)};g(sl(-13,lh)+sl(13,rh))}
 if(o.mid)o.mid(g);
 g(`M-7 ${hy+20}V-62Q0 -57 7 -62V${hy+20}Z`);g(dot(0,hy,27,25));
 const ey=o.e==='shut'?shutE:o.e==='joy'?joyE:eye;let d=ey(-10.5,hy+3,.92)+ey(10.5,hy+3,.92)+L(`M-15 ${hy-6}q4.6 -3 9 -.6M6 ${hy-6.6}q4.6 -2.4 9 .6`,1.7)+(o.m===0?'':mo(0,hy+12,.92,o.m||''))+chk(-18,hy+11)+chk(18,hy+11);
 if(h==='boy')g(`M-28 ${hy+1}C-34 ${hy-32} -8 ${hy-34} 0 ${hy-29}C12 ${hy-36} 34 ${hy-26} 28 ${hy+1}C24 ${hy-8} 18 ${hy-12} 10 ${hy-12}C2 ${hy-10} -4 ${hy-14} -8 ${hy-13}C-14 ${hy-13} -24 ${hy-8} -28 ${hy+1}Z`);
 else if(h==='curly')g(curl(0,hy-16,20,9,7,170,370)+'');
 else if(h==='cap'){g(`M-28 ${hy-2}C-32 ${hy-34} 32 ${hy-34} 28 ${hy-2}Q0 ${hy-14} -28 ${hy-2}Z`);g(`M-20 ${hy-8}Q0 ${hy-18} 20 ${hy-8}Q26 ${hy-2} 14 ${hy-2}Q0 ${hy-7} -14 ${hy-2}Q-26 ${hy-2} -20 ${hy-8}Z`)}
 else{if(h==='bun')g(both(dot(-15,hy-26,10)));g(`M-28 ${hy+3}C-32 ${hy-34} 32 ${hy-34} 28 ${hy+3}C24 ${hy-6} 16 ${hy-9} 9 ${hy-10}C6 ${hy-14} 2 ${hy-14} 0 ${hy-12}C-4 ${hy-8} -20 ${hy-10} -28 ${hy+3}Z`)}
 A.d(T(x,y,s,d+(o.deco||''),f));if(o.hat)o.hat(g,hy);if(o.it)o.it(g);return {at:(a,b)=>[x+f*s*a,y+s*b]}};
/* ---------- 頁 ---------- */
const PG=[],BG=['rect','x="0" y="0" width="200" height="200"'];
const page=(id,old,fn,o={})=>{PG.push({id,old,fn,o})};
const make=q=>{if(q.r)return q;const r=[],dl=[];const A=(...z)=>z.forEach(v=>{if(!v)return;r.push(typeof v==='string'?P(v):v)});A.d=s=>{if(s)dl.push([r.length,s])};
 A.bg=()=>A(BG);A.gr=(y=160,a=12)=>A(P(`M0 ${y}Q50 ${y-a} 104 ${y-2}T200 ${y-4}V200H0Z`));A.sun=(x,y,r=15,f)=>{A(C(x,y,r));A.d([0,45,90,135,180,225,270,315].map(a=>{const t=a*Math.PI/180;return L(`M${n(x+Math.cos(t)*(r+5))} ${n(y+Math.sin(t)*(r+5))}L${n(x+Math.cos(t)*(r+10))} ${n(y+Math.sin(t)*(r+10))}`,2.6)}).join('')+(f?smile(x,y-1,r/17):''))};
 A.cl=(x,y,s=1,f)=>{A(P(cloud(x,y,s)));if(f)A.d(smile(x,y-1*s,.8*s))};A.st=(x,y,r,f)=>{A(P(star(x,y,r)));if(f)A.d(eye(x-r*.24,y,r/38)+eye(x+r*.24,y,r/38)+mo(x,y+r*.2,r/34))};A.ht=(x,y,s)=>A(P(heart(x,y,s)));
 A.tree=(x,y,s=1,k=0)=>{A(P(xf('M-6 0Q-3 -16 -5 -30H5Q3 -16 7 0Z',x,y,s)));A(k?P(xf('M0 -84L22 -52H13L28 -26H-28L-13 -52H-22Z',x,y,s)):P(xf('M-22 -26C-38 -28 -36 -50 -24 -52C-26 -70 -6 -76 2 -66C16 -76 32 -62 26 -50C38 -46 34 -26 20 -26C8 -20 -10 -20 -22 -26Z',x,y,s)));A.d(T(x,y,s,k?L('M-8 -40q8 5 16 0M-6 -60q6 4 12 0',2):L('M-18 -44q5 -6 11 -2M8 -54q6 -4 10 1M2 -34q5 4 10 0',2)))};
 A.fl=(x,y,r=11,o={})=>{const h=o.h||0;if(h){A.d(L(`M${n(x)} ${n(y+r*.6)}V${n(y+h)}`,3));if(o.leaf!==0)A(P(xf('M0 0C4 -12 16 -14 22 -10C20 -2 10 4 0 0Z',x,y+h*.76,r/13))),A(P(xf('M0 0C4 -12 16 -14 22 -10C20 -2 10 4 0 0Z',x,y+h*.62,r/13,-1)))}const k=o.k||5;A(P(curl(x,y,r*.74,r*.74,k,-90-180/k,270-180/k,.66)));A(C(x,y,r*.4));};
 A.gs=(...z)=>A.d(z.map(q=>L(`M${q[0]} ${q[1]}q-2 -6 -5 -8M${q[0]} ${q[1]}v-10M${q[0]} ${q[1]}q2 -6 5 -8`,2)).join(''));A.sp=(...z)=>A.d(z.map(q=>L(`M${q[0]} ${q[1]-4}v8M${q[0]-4} ${q[1]}h8`,2)).join(''));A.dt=(...z)=>A.d(z.map(q=>D(q[0],q[1],q[2]||1.8)).join(''));
 A.pal=(k,x,y,s,o)=>pal(A,k,x,y,s,o);A.kid=(x,y,s,o)=>kid(A,x,y,s,o);
 A.bee=(x,y,s=1)=>{s*=1.25;A(P(xf('M-1 -8C-20 -14 -24 -34 -10 -34C-2 -34 2 -22 2 -10C4 -24 14 -32 20 -26C26 -18 14 -8 -1 -8Z',x,y,s)));A(P(xf(dot(0,0,18,13),x,y,s)));A.d(T(x,y,s,L('M-4 -11.6Q-8 0 -4 11.6M4 -11.6Q0 0 4 11.6',3.4)+D(10,-2,1.8)+L('M9 3q3 2 5 -1',1.6)+L('M12 -10q3 -6 7 -6M8 -11q1 -7 5 -9',1.8)))};
 A.bird=(x,y,s=1,f=1)=>{A(P(xf('M-14 2L-30 -4L-28 8L-12 8Z',x,y,s,f)));A(P(xf('M-18 4C-18 -12 -4 -18 6 -14C8 -24 26 -24 26 -10C26 8 14 16 0 16C-12 16 -18 12 -18 4Z',x,y,s,f)));A(P(xf('M-10 0C-4 -8 8 -6 10 2C6 12 -8 12 -10 0Z',x,y,s,f)));A.d(T(x,y,s,D(17,-12,2.6)+D(17.8,-13,.9,W)+`<path d="M25 -12L35 -8L25 -5Z" fill="#fff" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`+L('M-2 16v7M6 15v7',2),f))};
 q.fn(A);q.r=r;q.deco=dl.map(z=>z[1]);q.cut=dl;return q};
