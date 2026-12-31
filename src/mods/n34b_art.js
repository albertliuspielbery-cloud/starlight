/* ================= 3.3 第十三季「好朋友的心」美術（n34b_art.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼 qa/v33/b33/src/*.js，用 qa/v33/b33/tools/asm.py 組成，不要直接改。
 * 純美術：載入時只在 window.ART33 加上 friend／friendIn／item／piece／heart…，掛 PET73（溫溫）、S73（衣服，S73.hook() 才登記）；不改玩法、台詞、存檔。 */
(function(G){try{
/* ---- a0_lib：共用小工具（照 3.2 B32 複製，id 前綴 a34） ---- */
const n=v=>{const x=Math.round(+v*10)/10;return Object.is(x,-0)?'0':String(x)};
let U=0;const uid=p=>'a34'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
// 同一張場景（BG61 外層打開 SHR31）裡，顏色一樣的漸層、剪裁只定義一次（id 少、字串小，升級工具也比較快）
let SHR31=null;const shareId=(key,p)=>{if(!SHR31)return [uid(p),true];if(SHR31[key])return [SHR31[key],false];const id=uid(p);SHR31[key]=id;return [id,true]};
const stops=st=>st.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('');
const lg=(id,st,x2=0,y2=1,x1=0,y1=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`;
const rg=(id,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(st)}</radialGradient>`;
const T=(x,y,s,c,ex='')=>`<g transform="translate(${n(x)} ${n(y)})${s!==1?` scale(${(+s).toFixed(3)})`:''}"${ex}>${c}</g>`;
const A=(c,dl,du)=>` class="${c}" style="animation-delay:${dl||0}s${du?`;animation-duration:${du}s`:''}"`;
const D2R=Math.PI/180;
const starP=(cx,cy,R,r,k=5,rot=-90)=>{let d='';for(let i=0;i<k*2;i++){const a=(rot+i*180/k)*D2R,rr=i%2?r:R;d+=(i?'L':'M')+n(cx+rr*Math.cos(a))+' '+n(cy+rr*Math.sin(a))}return d+'Z'};
const star5=(cx,cy,R)=>starP(cx,cy,R,R*.382,5);
const mixc=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const P=p(a),Q=p(b);return '#'+P.map((v,i)=>Math.round(v+(Q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lt=(c,t=.35)=>mixc(c,'#FFFFFF',t),dk=(c,t=.2)=>mixc(c,'#3A2A5A',t);
const shd=(cx,cy,rx,ry,op=.16)=>`<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="#3A2A5A" opacity="${op}"/>`;
const R=(x,y,w,h,f,rx=0,ex='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx?` rx="${n(rx)}"`:''} fill="${f}"${ex}/>`;
const C=(x,y,r,f,ex='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${ex}/>`;
const E=(x,y,rx,ry,f,ex='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${ex}/>`;
const P=(d,f,ex='')=>`<path d="${d}" fill="${f}"${ex}/>`;
const SL=(d,c,w,ex='')=>`<path d="${d}" stroke="${c}" stroke-width="${n(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"${ex}/>`;
const hi=(x,y,rx,ry,op=.55,rot=0)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="#FFFFFF" opacity="${op}"${rot?` transform="rotate(${rot} ${n(x)} ${n(y)})"`:''}/>`;
const rng=seed=>{let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}};
const svgW=(vb,inner,cls='',ex='')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg"${cls?` class="${cls}"`:''} aria-hidden="true"${ex}>${inner}</svg>`;
// 雲
const cloud=(x,y,s,c='#FFFFFF',op=1)=>T(x,y,s,`<path d="M-60 0 Q-62 -22 -38 -24 Q-30 -46 -6 -40 Q8 -58 30 -42 Q56 -46 56 -22 Q76 -18 70 0Z" fill="${c}" opacity="${op}"/><path d="M-50 -5 Q-10 1 58 -5" stroke="#DCE6F4" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/>`);
// 小鳥（遠遠的）
const bird=(x,y,s,c='#6A5A8A')=>T(x,y,s,`<path d="M-8 0 Q-4 -5 0 0 Q4 -5 8 0" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`);
// 眼睛（亮晶晶）
const eye=(x,y,rx,ry=rx*1.18,c='#2A1E36')=>window.A5&&A5.on()?A5.k.eye(x,y,rx,ry,c):`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}"/><ellipse cx="${n(x+rx*.32)}" cy="${n(y-ry*.36)}" rx="${n(rx*.42)}" ry="${n(ry*.4)}" fill="#FFFFFF"/><circle cx="${n(x-rx*.35)}" cy="${n(y+ry*.4)}" r="${n(rx*.18)}" fill="#FFFFFF" opacity=".8"/>`;
const eyes2=(x1,x2,y,rx,ry,c)=>`<g class="blink" style="transform-origin:${n((x1+x2)/2)}px ${n(y)}px;transform-box:view-box">${eye(x1,y,rx,ry,c)}${eye(x2,y,rx,ry,c)}</g>`;
const happyEyes=(x1,x2,y,w,c='#2A1E36')=>SL(`M${n(x1-w)} ${n(y+w*.4)} Q${n(x1)} ${n(y-w*.7)} ${n(x1+w)} ${n(y+w*.4)} M${n(x2-w)} ${n(y+w*.4)} Q${n(x2)} ${n(y-w*.7)} ${n(x2+w)} ${n(y+w*.4)}`,c,w*.5);
const cheek=(x,y,r=3.4,op=.55)=>window.A5&&A5.on()?A5.k.cheek(x,y,r,op):E(x,y,r,r*.62,'#FF9FB0',` opacity="${op}"`);
const smile=(x,y,w=4,h=3,c='#5A2A3A',sw=1.6)=>SL(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h)} ${n(x+w)} ${n(y)}`,c,sw);
const openM=(x,y,w=4,h=4,c='#6A2A3A')=>window.A5&&A5.on()?A5.k.openM(x,y,w,h*1.35,c):P(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h*1.6)} ${n(x+w)} ${n(y)}Z`,c)+E(x,y+h*.75,w*.45,h*.3,'#FF8FA0');
const G0=typeof window!=='undefined'?window:globalThis;

/* ---- a2_frhelp：照 3.1 B31 的 c0_frhelp.js 原樣複製（場景、角色共用小幫手；class 沿用 a31x，CSS 由 n31e 提供） ---- */
/* ---- c0_frhelp：圓潤全身角色小幫手（照 B30 e_friends，class 改 a31x） ---- */
// 手的位置：[左手, 右手]；肩膀 [38,60] [62,60]
const HANDS={stand:[[33,77],[67,77]],talk:[[33,77],[70,68]],happy:[[29,70],[71,70]],wave:[[33,77],[77,42]],namaste:[[48,63],[52,63]]};
const arm=(sx,sy,hx,hy,c,c2,w=7.6,cls='',org='')=>{const [g,dg]=shareId('am'+c+c2,'am');const inner=window.A5&&A5.on()?A5.k.arm(sx,sy,hx,hy,c,c2,w):(dg?`<defs>${lg(g,[[0,c],[1,c2]])}</defs>`:'')+SL(`M${n(sx)} ${n(sy)} Q${n((sx+hx)/2+(hx>50?3:-3))} ${n((sy+hy)/2+2)} ${n(hx)} ${n(hy)}`,`url(#${g})`,w)+C(hx,hy,w*.62,c)+hi(hx-1.2,hy-1.4,1.4,1,.45);
 return cls?`<g class="${cls}" style="transform-box:fill-box;transform-origin:${org}">${inner}</g>`:inner};
const arms=(pose,c,c2,o={})=>{const [L,Rr]=HANDS[pose]||HANDS.stand;const sl=o.sl||[38,60],sr=o.sr||[62,60];
 if(pose==='namaste')return arm(sl[0],sl[1],47.4,64,c,c2,o.w)+arm(sr[0],sr[1],52.6,64,c,c2,o.w)+P('M46 66 Q47 56 50 54 Q53 56 54 66 Q50 68 46 66Z',c)+SL('M50 55 V66',c2,.8,' opacity=".6"')+hi(48,58,1,3,.45);
 return arm(sl[0],sl[1],L[0],L[1],c,c2,o.w)+(pose==='wave'?arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w,'a31xarm a31xwv','0% 100%')+`<g opacity=".75">${SL(`M${Rr[0]+6} ${Rr[1]-7} q4 5 2 11 M${Rr[0]+10} ${Rr[1]-10} q5 7 2 15`,'#FFC24D',1.6)}</g>`:arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w))};
const face=(pose,x1,x2,y,r,my,o={})=>{let s='';
 if(pose==='happy')s+=happyEyes(x1,x2,y,r*1.05,o.ec||'#2A1E36');else s+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(x1,y,r,r*1.2,o.ec)}${eye(x2,y,r,r*1.2,o.ec)}</g>`;
 s+=cheek(x1-r*1.2,y+r*2.1,r*.95)+cheek(x2+r*1.2,y+r*2.1,r*.95);
 if(o.noMouth)return s;
 s+=pose==='talk'?openM((x1+x2)/2,my,3.2,3.4):(pose==='happy'||pose==='wave'?openM((x1+x2)/2,my,3,2.6):smile((x1+x2)/2,my,3.4,2.6));return s};
const body=(c,c2,belly,o={})=>{if(window.A5&&A5.on())return A5.k.body(c,c2,belly,o,'M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z');const g=uid('bd');const bx=o.bx||0;return `<defs>${rg(g,[[0,lt(c,.3)],[.55,c],[1,c2]],.38,.3,.8)}</defs>`+
 P(o.d||'M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z',`url(#${g})`)+(belly?E(50+bx,73,o.bw||10.5,o.bh||11.5,belly)+hi(47+bx,68,3.6,4.4,.3):'')};
const feet=(c,o={})=>{const y=o.y||92;if(window.A5&&A5.on())return A5.k.foot(42,y,o.rx||6.6,o.ry||3.4,c)+A5.k.foot(58,y,o.rx||6.6,o.ry||3.4,c);return E(42,y,o.rx||6.6,o.ry||3.4,c)+E(58,y,o.rx||6.6,o.ry||3.4,c)+hi(40,y-1,2.2,.9,.35)+hi(56,y-1,2.2,.9,.35)};
const headG=(inner,o={})=>`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 92%">${inner}</g>`;
const headBall=(cx,cy,r,c,c2,o5)=>{if(window.A5&&A5.on())return A5.k.ball(cx,cy,r,c,c2,o5);const g=uid('hd');return `<defs>${rg(g,[[0,lt(c,.35)],[.6,c],[1,c2]],.38,.32,.78)}</defs>`+C(cx,cy,r,`url(#${g})`)};

/* ---- b_items：共用的小東西 ---- */
const heart34=(x,y,r)=>`M${n(x)} ${n(y+r*.9)} C${n(x-r*1.5)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.45)} C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.5)} ${n(y-r*.1)} ${n(x)} ${n(y+r*.9)}Z`;

/* ---- c_friends33：第十三季的朋友（圓潤全身，100×100，腳底 y≈94、影子 y≈96；一開始就畫好脖子，頭往下疊在身體上，沒有縫）
 *   donkey71 小驢子朵朵（耳朵 ear：'down' 垂下＝害羞或難過、'half' 一高一低＝好奇、'up' 豎起來＝開心）
 *   rhino72 小犀牛墩墩、cheetah73 小獵豹飛飛、parrot74 小鸚鵡巧巧
 * 姿勢 pose：stand／wave／happy／sad／hold（兩手捧東西 prop）／sit（坐在地上）／run（往右跑）／talk（張嘴說話）。會動的部位：頭 .a31xhd、揮手 .a31xwv、眨眼 .blink、尾巴 .a31xtl、朵朵耳朵 .a34xear ---- */
const FRS33_NAME={donkey71:'小驢子朵朵',rhino72:'小犀牛墩墩',cheetah73:'小獵豹飛飛',parrot74:'小鸚鵡巧巧',goat75:'山羊爺爺'};
// 脖子：頭和身體中間一段同色的（畫在身體前、頭的後面）
const neck34=(c,w,y0=46,y1=64,x=50)=>P(`M${n(x-w)} ${y0} Q${n(x-w*.94)} ${n((y0+y1)/2)} ${n(x-w*1.18)} ${y1} H${n(x+w*1.18)} Q${n(x+w*.94)} ${n((y0+y1)/2)} ${n(x+w)} ${y0}Z`,c);
// 眼睛：平常／開心（彎彎的）／難過（眼睛水水的、眉毛中間往上）
const eyes34=(pose,x1,x2,y,r,o={})=>{const ry=r*(o.k||1.2),bq=y+(o.by||0);
 if(pose==='shy')return [x1,x2].map((x,i)=>E(x,y+r*.35,r*.94,ry*.74,o.ec||'#2A1E36')+E(x-r*.3,y+r*.5,r*.34,ry*.24,'#FFFFFF')+C(x+r*.4,y+r*.1,r*.16,'#FFFFFF',' opacity=".8"')+SL(`M${n(x-r*1.3)} ${n(y-r*.05)} Q${n(x)} ${n(y-r*.95)} ${n(x+r*1.3)} ${n(y-r*.05)}`,o.bc||'#6A4A4A',r*.42)).join('');
 if(pose==='happy'||pose==='run'&&o.runHappy)return happyEyes(x1,x2,y,r*1.08,o.ec||'#2A1E36');
 let s=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(x1,y,r,ry,o.ec)}${eye(x2,y,r,ry,o.ec)}</g>`;
 if(pose==='sad')s+=E(x1-r*.1,y+ry*.52,r*.62,ry*.24,'#BFE4FF',' opacity=".75"')+E(x2-r*.1,y+ry*.52,r*.62,ry*.24,'#BFE4FF',' opacity=".75"')+SL(`M${n(x1-r*1.25)} ${n(bq-ry*1.42)} Q${n(x1)} ${n(bq-ry*1.9)} ${n(x1+r*1.05)} ${n(bq-ry*2.2)} M${n(x2+r*1.25)} ${n(bq-ry*1.42)} Q${n(x2)} ${n(bq-ry*1.9)} ${n(x2-r*1.05)} ${n(bq-ry*2.2)}`,o.bc||'#6A4A4A',r*.5);
 if(pose==='sad'&&o.tear)s+=P(`M${n(x2+r*1.15)} ${n(y+ry*.95)} q${n(r*1.05)} ${n(r*1.7)} 0 ${n(r*2.05)} q${n(-r*1.05)} ${n(-r*.35)} 0 ${n(-r*2.05)}Z`,'#7CC8F8')+hi(x2+r*1,y+ry*1.9,r*.2,r*.36,.8);
 return s};
const mouth34=(pose,x,y,w,o={})=>pose==='sad'?SL(`M${n(x-w*.8)} ${n(y+w*.45)} Q${n(x)} ${n(y-w*.35)} ${n(x+w*.8)} ${n(y+w*.45)}`,o.c||'#6A3A3A',o.sw||1.3):(pose==='happy'||pose==='wave'||pose==='run'||pose==='talk')?openM(x,y,w,w*.72,o.oc||'#7A3440'):smile(x,y,w,w*.62,o.c||'#6A3A3A',o.sw||1.3);
// 手：站著、揮手、開心（兩手舉起來）、難過（兩手放在前面捏著）
// 有手肘的手臂（跑步用）
const armB34=(x1,y1,x2,y2,x3,y3,c,c2,w)=>{const [g,dg]=shareId('am'+c+c2,'am');return (dg?`<defs>${lg(g,[[0,c],[1,c2]])}</defs>`:'')+SL(`M${n(x1)} ${n(y1)} Q${n(x2)} ${n(y2)} ${n(x3)} ${n(y3)}`,`url(#${g})`,w)+C(x3,y3,w*.62,c)+hi(x3-1.2,y3-1.4,1.4,1,.45)};
// 捧在手上的東西（中心 0,0，寬約 18）；hold 的時候畫在手的後面
const PROP34={
 card:()=>`<g transform="rotate(-4)">${R(-9.4,-8,18.8,14.6,'#E9C7D2',2.2)+R(-9.4,-8.8,18.8,14.6,'#FFFDF6',2.2)+R(-8,-7.4,16,11.8,'none',1.6,' stroke="#FFC2D0" stroke-width="1"')+P(heart34(0,-1.6,4),'#FF7F98')+hi(-1.6,-3,1,.6,.7)}</g>`,
 block:()=>R(-10.4,-9,20.8,16,'#2F74C4',2.4)+R(-10.4,-10,20.8,15,'#58A5F0',2.4)+R(-10.4,-10,20.8,5,'#8CC6FA',2.4)+E(-5.2,-10.4,3,1.3,'#8CC6FA')+E(5.2,-10.4,3,1.3,'#8CC6FA')+P(star5(0,0,3.6),'#FFFFFF',' opacity=".85"')+hi(-6.6,-7.6,2.4,.9,.7),
 bag:()=>P('M-9.4 -4 Q-10 -9.4 0 -9.6 Q10 -9.4 9.4 -4 Q11 5.6 6 6.8 Q0 8.4 -6 6.8 Q-11 5.6 -9.4 -4Z','#FF9A4E')+P('M-9.4 -4 Q-10 -9.4 0 -9.6 Q3 -9.6 5 -9 Q-5 -6 -6.4 6.6 Q-11 5 -9.4 -4Z','#FFB878')+SL('M-7.4 -5.6 Q0 -8.4 7.4 -5.6','#FFF1DC',1.2,' stroke-dasharray="1.8 1.6"')+P(star5(.6,0,3.4),'#FFF1DC'),
 pot:()=>SL('M0 -6 V-15','#5FAE5A',1.8)+E(-3.4,-10.4,3.2,1.6,'#7CC96F',' transform="rotate(28 -3.4 -10.4)"')+E(3.4,-11.4,3.2,1.6,'#93D985',' transform="rotate(-28 3.4 -11.4)"')+[0,72,144,216,288].map(a=>C(3.1*Math.cos((a-90)*D2R),-17+3.1*Math.sin((a-90)*D2R),2.6,'#FFD84E')).join('')+C(0,-17,2,'#F29A3A')+P('M-7.6 -4.6 H7.6 L5.8 7 H-5.8Z','#E88A62')+R(-8.6,-7.2,17.2,4,'#F6A47E',1.6)+hi(-4,1,1.1,3,.4),
 book:()=>bookOpen34(0,0,.84),
 box:()=>R(-11,-8.6,22,17,'#C98E56',2)+R(-11,-9.6,22,16.4,'#E6B47C',2)+R(-2.4,-9.6,4.8,16.4,'#F7DDB4')+SL('M-11 -4.6 H11','#C98E56',1)+hi(-7,-7.4,2.6,.8,.5),
 cup:()=>P('M-6 -11 H6 V-5 Q6 2 0 2.6 Q-6 2 -6 -5Z','#FFCB3D')+SL('M-6 -9 H-9 Q-9.4 -3 -5 -2.4 M6 -9 H9 Q9.4 -3 5 -2.4','#F0A92A',1.7)+R(-1.4,2,2.8,3.4,'#F0A92A')+R(-5,4.8,10,3.6,'#8A6AC8',1.4)+P(star5(0,-5,2.8),'#FFF6D2')+hi(-3.6,-8,.9,2.4,.6),
 flag:()=>SL('M-1 8 V-16','#C08A54',1.8)+P('M-.4 -16 Q6 -19 11 -15.6 T18 -16 V-7 Q13 -4.4 8 -7 T-.4 -6.4Z','#FF8A7A')+P(`M9.6 -14.6 a4 4 0 1 0 2.4 6 a3.4 3.4 0 0 1 -2.4 -6Z`,'#FFF3B0'),
 gift:()=>R(-9,-6,18,14,'#FF8FA8',2)+R(-10,-9,20,5,'#FFA9BC',1.6)+R(-1.8,-9,3.6,17,'#FFE27A')+P('M0 -9 Q-7 -15 -7.6 -10.6 Q-7 -8.4 0 -9 Q7 -15 7.6 -10.6 Q7 -8.4 0 -9Z','#FFD24D'),
 none:()=>''};
[1,2,3,4,5].forEach(k=>PROP34['piece'+k]=()=>{const [x,y,w,h]=PBOX[k].split(' ').map(Number),q=21/Math.max(w,h);return `<g transform="scale(${q.toFixed(3)}) translate(${n(-x-w/2)} ${n(-y-h/2)})">${pieceG34(k)}</g>`});
const prop34=(p,x,y,k=1.24)=>PROP34[p]?`<g transform="translate(${x} ${y}) scale(${k})">${PROP34[p]()}</g>`:'';
// 袖子（隊服）：從肩膀往手的方向蓋一小段
const slv34=(x1,y1,x2,y2,c,w)=>{const L=Math.hypot(x2-x1,y2-y1)||1,k=7/L;return SL(`M${n(x1)} ${n(y1)} L${n(x1+(x2-x1)*k)} ${n(y1+(y2-y1)*k)}`,c,w+1.5)+C(x1+(x2-x1)*k*1.18,y1+(y2-y1)*k*1.18,0,c)};
// 手：站著、揮手、開心（兩手舉起來）、難過（兩手放在前面捏著，drop＝垂下來）、捧東西、坐著（手放膝蓋）、跑步
const arms34=(pose,c,c0,w=7.4,o={})=>{const c2=mixc(c,c0,.42);const sl=o.sl||[38,60],sr=o.sr||[62,60];const S2=(l,r)=>o.sleeve?slv34(sl[0],sl[1],l[0],l[1],o.sleeve,w)+slv34(sr[0],sr[1],r[0],r[1],o.sleeve,w):'';
 if(pose==='wave')return arm(sl[0],sl[1],33,77,c,c2,w)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(sr[0],sr[1],78,43,c,c2,w)+(o.sleeve?slv34(sr[0],sr[1],74,54,o.sleeve,w):'')}</g>`+(o.sleeve?slv34(sl[0],sl[1],33,77,o.sleeve,w):'')+`<g opacity=".75">${SL('M84 36 q4 5 2 11 M88 33 q5 7 2 15','#FFC24D',1.6)}</g>`;
 if(pose==='happy')return arm(sl[0],sl[1],22.6,50,c,c2,w)+arm(sr[0],sr[1],77.4,50,c,c2,w)+S2([25,58],[75,58]);
 if(pose==='sad'&&!o.drop||pose==='shy')return arm(sl[0],sl[1]+1,46.4,75,c,c2,w)+arm(sr[0],sr[1]+1,53.6,75,c,c2,w)+SL('M50 71.6 V78',c2,.9,' opacity=".6"')+S2([38,72],[62,72]);
 if(pose==='hold'){const p=o.prop||'none',y=p==='pot'?77:74;const hx=p==='none'?6.4:p==='pot'||p==='cup'||p==='flag'?10.6:13.4;return prop34(p,p==='flag'?46:50,y-(p==='pot'?1:2),p==='pot'?1.1:1.24)+arm(sl[0],sl[1],50-hx,y,c,c2,w)+arm(sr[0],sr[1],50+hx,y,c,c2,w)+S2([34,70],[66,70])}
 if(pose==='sit')return arm(sl[0],sl[1],36.4,77.6,c,c2,w)+arm(sr[0],sr[1],63.6,77.6,c,c2,w)+S2([33,74],[67,74]);
 if(pose==='run')return armB34(sl[0],sl[1],25,68,24.4,57,c,c2,w)+armB34(sr[0],sr[1],72,74,78.6,61.6,c,c2,w)+S2([31,66],[68,68]);
 return arm(sl[0],sl[1],33,77,c,c2,w)+arm(sr[0],sr[1],67,77,c,c2,w)+S2([34,72],[66,72])};
const BODY34='M37.4 57 Q27.6 70 30.8 80.6 Q34 89.8 50 89.8 Q66 89.8 69.2 80.6 Q72.4 70 62.6 57 Q50 51 37.4 57Z';
// 坐著：兩隻腳伸到前面，看得到腳底；跑步：一腳往前踩、一腳往後踢
const sole34=(x,y,c,hoof,sole,k=1)=>E(x+(x<50?2.4:-2.4),y-4.6,7.6*k,5.4*k,c)+E(x,y,6.6*k,5.2*k,hoof)+E(x,y+.6,3.6*k,2.8*k,sole)+[-3.2,0,3.2].map(q=>C(x+q*k,y-3.1*k,1.05*k,sole)).join('')+hi(x-2.6*k,y-3.4*k,1.5,.7,.3);
const sit34=(c,hoof,sole,k=1)=>sole34(35.6,91.4,c,hoof,sole,k)+sole34(64.4,91.4,c,hoof,sole,k);
const fin34=(pose,sh,inner,sit)=>pose==='sit'?shd(50,96,27,3.4)+T(0,5.4,1,inner)+(sit||''):pose==='run'?shd(51,96.6,19,2.6,.13)+SL('M13 55 H21 M8.6 66 H18 M13 77 H20','#FFC24D',2.2,' opacity=".8"')+`<g transform="translate(1 -2.2) rotate(6 50 90)">${inner}</g>`:sh+inner;
const legs34=(c,hoof,o={})=>{const w=o.w||9.4,x1=o.x1||39,x2=100-x1-w;
 if(o.pose==='sit')return '';
 if(o.pose==='run')return SL('M44.6 80 Q42 87.4 33.6 87.6',dk(c,.1),w)+`<g transform="rotate(62 28.6 86.6)">${E(28.6,86.6,(o.rx||5.8)+.4,3.4,hoof)}</g>`+SL('M56 80 Q61.4 84 62.6 88.6',c,w)+`<g transform="rotate(-10 66 92.6)">${E(66,92.6,(o.rx||5.8)+.6,3.2,hoof)+hi(64,91.4,2,.8,.35)}</g>`;
 return R(x1,78,w,14,c,4.4)+R(x2,78,w,14,c,4.4)+E(x1+w/2,92.6,o.rx||5.8,2.8,hoof)+E(x2+w/2,92.6,o.rx||5.8,2.8,hoof)+hi(x1+w/2-1.6,91.6,1.8,.8,.35)+hi(x2+w/2-1.6,91.6,1.8,.8,.35)};
// 鳥的腳（站、跑、坐）和翅膀（當手用：揮、舉、捧、往後擺）
const birdLeg34=(pose,or)=>pose==='sit'?'':pose==='run'?SL('M45 84 Q42 89 35 88.4',dk(or,.08),3)+SL('M36 88.4 L31.4 85 M36 88.4 L30.4 89.6 M36 88.4 L33 92.6',dk(or,.08),2.6)+SL('M56 84 Q60.6 86.6 61.6 91',or,3)+SL('M57.4 93.8 L61.6 91 L63 94.4 M61.6 91 L67.4 92.6',or,2.6):SL('M44 84 V91 M56 84 V91',or,3)+SL('M39.6 93.4 L44 91 L44.6 94 M44 91 L48.6 93.2 M51.4 93.2 L56 91 L55.6 94 M56 91 L60.4 93.4',or,2.6);
const birdSit34=or=>[[37,-1],[63,1]].map(([x,m])=>`<g transform="translate(${x} 91.4) scale(${m} 1)">${E(-2.4,-3.4,4.6,3.4,or)+P('M-4.6 -2 Q-6 -6.6 -2.6 -6.4 Q-1.6 -8.6 1 -7.4 Q3.4 -8.6 5 -6 Q8 -5.4 6.4 -1.6 Q5.6 4.4 .8 4.4 Q-4 4 -4.6 -2Z',or)+SL('M-1.4 -3.6 V.8 M1.8 -4.2 V.8 M4.8 -3 L3.6 .8',dk(or,.12),1,' opacity=".6"')}</g>`).join('');
const wings34=(pose,edge,c2,inn,prop)=>{const wing=(m,rot,cls)=>{const w=P('M0 -2 Q10 2 10.6 14 Q10 24 3 28 Q0 25 -.4 22 Q-3 23 -4.6 19.6 Q-6 6 0 -2Z',edge)+P('M0 -2 Q7.4 2 7.6 13 Q7 21 1.8 24.6 Q-1 22 -2 19 Q-5 6 0 -2Z',c2)+P('M0 -1 Q5 3 5 11 Q4.4 16 .6 18 Q-3 8 0 -1Z',inn)+SL('M1 8 Q3.4 12 2.4 17',c2,1,' opacity=".7"');
  return `<g transform="translate(${m>0?66:34} 53) scale(${m} 1) rotate(${rot})"><g class="${cls||''}" style="transform-box:fill-box;transform-origin:20% 0%">${w}</g></g>`};
 if(pose==='wave')return wing(-1,4)+wing(1,-128,'a31xwv')+`<g opacity=".75">${SL('M90 34 q4 5 2 11 M94 31 q4 7 1 15','#FFC24D',1.6)}</g>`;
 if(pose==='happy')return wing(-1,-96)+wing(1,-96);if(pose==='sad')return wing(-1,16)+wing(1,16);
 if(pose==='hold')return wing(-1,24)+wing(1,24)+prop34(prop,50,76,prop==='pot'?1.14:1.24)+[-1,1].map(m=>`<g transform="translate(${50+m*13.4} 77) scale(${m} 1) rotate(18)">${E(0,0,4.6,3,c2)+E(-.4,-.4,3.2,1.9,inn)}</g>`).join('');if(pose==='run')return wing(-1,-64)+wing(1,-46);if(pose==='sit')return wing(-1,10)+wing(1,10);
 return wing(-1,2)+wing(1,2)};
const FRS33={
 /* 小驢子朵朵：淺灰棕、長長的耳朵、額頭一撮深色瀏海、口鼻淺色、黃色小圍巾 */
 donkey71:(pose='stand',o={})=>{const c='#CDBDB0',c2='#A08D82',lt1='#F4ECE4',mn='#6E5A56',ear=pose==='sad'?'down':(o.ear||'up');const shy=pose==='stand'&&ear==='down';let s='';
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M65 78 Q74 78 75 86',c2,2.6)+P('M73 84 Q79 85 77.4 93 Q72 92 71.6 86Z',mn)}</g>`;
  s+=legs34(c,mn,{pose})+neck34(c,11.4,44,62);
  s+=body(c,c2,lt1,{d:BODY34,bw:10.6,bh:11.6});
  const am=arms34(shy?'shy':pose,c,c2,7.4,{drop:1,prop:o.prop||'card'});if(pose!=='hold')s+=am;
  // 黃色小圍巾（脖子繞一圈，一邊垂下來）
  const yl='#FFD052',yd='#EFAE2C';
  s+=P('M59.4 57.6 Q66 63 65 74 L58.6 75 Q59.4 66 55 60Z',yd)+P('M58.4 57.6 Q64.4 63 63.4 73.4 L57.6 74 Q58 66 54 60Z',yl)+SL('M57.8 70.6 l5.8 -.6 M58.6 74 v2 M61 73.8 v2 M63.2 73.4 v2',yd,1.1);
  // 頭：大大的圓頭、淺色口鼻
  const s_g=uid('ea');
  // 耳朵三種：up 直直往上、side 往旁邊倒、down 從頭旁邊垂下來（葉子形、圓圓的尖端、裡面粉紅、尾端深色一點）；畫的是左耳，右耳鏡像
  const EAR={up:['M-4.6 3 C-9 -6 -8 -18 -3.2 -21 C1.4 -23 6.6 -11 5 3Z','M-2.6 1 C-5.6 -6 -5 -15 -2.4 -17 C.4 -17.6 3.6 -9 2.8 1Z','M-7.3 -13 C-6.4 -17.6 -5 -20 -3.2 -21 C-.4 -22.2 2.4 -18.6 4 -13.4 Q-1.6 -16.4 -7.3 -13Z'],
   side:['M4 -4.6 C-3 -9.6 -14 -10.4 -21.4 -5 C-25.4 -1.6 -24.6 3 -20.4 3 C-13 2 -6 6 3 6Z','M1 -2.4 C-4 -6 -12.6 -6.6 -18.6 -3 C-20.6 -1.4 -20 .6 -18 .4 C-11.6 -.4 -5.4 2.8 1 3Z','M-15.6 -8 C-18 -7.2 -19.8 -6.2 -21.4 -5 C-25.4 -1.6 -24.6 3 -20.4 3 C-18.6 2.8 -17 2.8 -15.4 2.9 Q-19 -2 -15.6 -8Z'],
   down:['M5 -4 C-3 -8 -12 -5 -15 4 C-17.8 13 -17 23 -12.8 25.4 C-8.4 27 -5 18.6 -3.4 11.6 C-2.4 7.6 0 6 5 5.4Z','M1 -1 C-5 -3.4 -10 -.6 -12 6 C-13.8 12.4 -13.4 19 -11.8 20.8 C-9.4 21 -7.4 14.6 -6 9.4 C-5 5.6 -2.6 3.4 1 2.8Z','M-16.7 14.4 C-17 20 -15.6 23.8 -12.8 25.4 C-9.4 26.6 -6.6 22 -4.9 16.8 Q-10.6 19.6 -16.7 14.4Z']};
  const ea=(x,y,m,k,cls)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${m} 1)"><g class="${cls||''}" style="transform-box:fill-box;transform-origin:${k==='up'?'50% 100%':'100% 0%'}">${P(EAR[k][0],`url(#${s_g})`)+P(EAR[k][2],c2,' opacity=".6"')+P(EAR[k][1],'#FFC9C4')+P(EAR[k][1],'#F2A8A6',' opacity=".18"')}</g></g>`;
  let h=`<defs>${lg(s_g,[[0,mixc(c,c2,.3)],[1,lt(c,.1)]],1,0)}</defs>`;const back=[],front=[];
  if(ear==='up'){back.push(ea(40.6,25.4,1,'up','a34xear'),ea(59.4,25.4,-1,'up','a34xear a34xear2'))}
  else if(ear==='half'){back.push(ea(40.6,25.4,1,'up','a34xear'),ea(61,27.6,-1,'side',''))}
  else{front.push(ea(36.6,29,1,'down',''),ea(63.4,29,-1,'down',''))}
  h+=back.join('')+P('M42 23 Q38 15 45 17 Q46 11 51 15.6 Q56 11.6 56.6 17.6 Q62 16.6 58.6 23Z',mn);
  h+=headBall(50,37.4,16.6,c,c2)+front.join('');
  h+=E(50,46.4,11.6,8.6,lt1)+hi(46,41.8,4,1.6,.55,-8)+E(45.8,44.8,1.3,1.6,'#B08E88',' transform="rotate(14 45.8 44.8)"')+E(54.2,44.8,1.3,1.6,'#B08E88',' transform="rotate(-14 54.2 44.8)"');
  // 瀏海（一撮，偏一邊）
  h+=P('M42.6 22.6 Q45 18.6 51 19 Q57.6 19 58.4 23 Q57 28.6 51.6 31.4 Q52.4 28.4 50.6 26.4 Q49 29.6 45.4 30.6 Q46.4 27.6 45 25.6 Q43.4 26.4 41.6 26.8 Q41.4 24.4 42.6 22.6Z',mn)+SL('M46 22 Q49 20.6 52.6 21.6',lt(mn,.3),1.1,' opacity=".7"');
  h+=hi(40.4,28.4,3.4,1.8,.4,-34);
  h+=eyes34(shy?'shy':pose,42,58,36.4,2.85,{bc:shy?'#6E5A56':c2,tear:1});
  // 害羞：臉紅紅的，腮紅上三條小斜線；難過：眉毛往上、嘴角往下、一顆眼淚
  h+=shy?E(36.8,43,4.2,2.9,'#FF8FA4',' opacity=".8"')+E(63.2,43,4.2,2.9,'#FF8FA4',' opacity=".8"')+SL('M34.4 44.2 l1.2 -2.6 M36.8 44.2 l1.2 -2.6 M39.2 44.2 l1.2 -2.6 M59.8 44.2 l1.2 -2.6 M62.2 44.2 l1.2 -2.6 M64.6 44.2 l1.2 -2.6','#F2647E',.8):cheek(37.4,42.6,3,pose==='sad'?.35:.6)+cheek(62.6,42.6,3,pose==='sad'?.35:.6);
  h+=pose==='sad'?SL('M46.8 51.4 Q50 48.2 53.2 51.4','#8A5A54',1.5):shy?SL('M47.8 49.6 Q50 51.4 52.2 49.6','#8A5A54',1.3):mouth34(pose,50,49.8,2.8,{c:'#8A5A54'});
  // 圍巾正面繞在下巴下面（畫在頭後面、身體前面）
  const sc=P('M36.4 53 Q50 62.4 63.6 53 Q66.4 57.4 63 61 Q50 68 37 61 Q33.6 57.4 36.4 53Z',yl)+P('M37 61 Q50 68 63 61 Q64.4 59.6 64.8 58 Q50 65.4 35.2 58 Q35.6 59.6 37 61Z',yd)+SL('M42 57.6 l-1 4.4 M50 60 v4.6 M57.4 58 l1 4.4','#FFE79A',1.2,' opacity=".9"');
  return fin34(pose,shd(50,96,21,3.3),s+sc+(pose==='hold'?am:'')+headG(h),sit34(c,mn,'#A98F88',.94))},
 /* 小犀牛墩墩：灰藍、圓圓胖胖、鼻子上一支圓圓的短角、藍色吊帶褲 */
 rhino72:(pose='stand',o={})=>{const RB='M33.6 57.6 Q22.6 70 26 81.4 Q30 91.4 50 91.4 Q70 91.4 74 81.4 Q77.4 70 66.4 57.6 Q50 50.6 33.6 57.6Z';const c='#AEBFD6',c2='#7F94B4',bl='#4E8AE0',bd='#3A6CC0';let s='';
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M70 78 q6 1 7 7',c2,2.6)+C(77.2,86,2,dk(c2,.2))}</g>`;
  s+=legs34(bl,c2,{w:11.4,x1:37.2,rx:6.8,pose})+(pose==='sit'||pose==='run'?'':SL('M39.6 93 v-1.4 M42.9 93.6 v-1.4 M46.2 93 v-1.4 M53.8 93 v-1.4 M57.1 93.6 v-1.4 M60.4 93 v-1.4','#EAF0F8',1.1));
  s+=neck34(c,14,44,62)+body(c,c2,null,{d:RB});
  // 吊帶褲（下半身＋胸前一片，肩膀兩條帶子、黃釦子、口袋一顆星星）
  const g=uid('ov');s+=`<defs>${lg(g,[[0,lt(bl,.16)],[1,bd]])}<clipPath id="${g}c"><path d="${RB}"/></clipPath></defs>`+SL('M39 59.4 L41 69 M61 59.4 L59 69',bl,4.4)+`<g clip-path="url(#${g}c)">${P('M39 66 H61 Q61.6 72.6 65 73.4 Q72 74 78 77 V94 H22 V77 Q28 74 35 73.4 Q38.4 72.6 39 66Z',`url(#${g})`)+SL('M24 77.4 Q30 74.6 35.4 74.4 M64.6 74.4 Q70 74.6 76 77.4',lt(bl,.4),1,' opacity=".7"')}</g>`+SL('M40 68 H60',lt(bl,.4),1,' stroke-dasharray="1.6 1.6" opacity=".8"');
  s+=C(41,68.6,1.9,'#FFD052')+C(59,68.6,1.9,'#FFD052')+P('M44 74.6 H56 V80 Q50 84.6 44 80Z',bd,' opacity=".55"')+P(star5(50,78.4,2.8),'#FFE08A')+SL('M50 87 V90.6',bd,1.2,' opacity=".6"');
  s+=arms34(pose,c,c2,8.4,{sl:[34.6,60.6],sr:[65.4,60.6],prop:o.prop||'block'});
  // 頭：圓滾滾、大大的方圓口鼻、小耳朵、短短圓圓的角
  let h=E(34.6,22.6,4.4,6.4,c,' transform="rotate(-26 34.6 22.6)"')+E(35.2,23.4,2.3,4,'#FFC4CC',' transform="rotate(-26 35.2 23.4)"')+E(65.4,22.6,4.4,6.4,c,' transform="rotate(26 65.4 22.6)"')+E(64.8,23.4,2.3,4,'#FFC4CC',' transform="rotate(26 64.8 23.4)"');
  h+=headBall(50,36.6,18,c,c2,{fur:0});
  h+=P('M35.4 45 Q35.4 37.6 44 37.4 H56 Q64.6 37.6 64.6 45 Q64.6 55 50 55 Q35.4 55 35.4 45Z',lt(c,.36))+hi(43,40.4,4.4,1.5,.5,-6);
  h+=E(43.4,45,1.6,1.3,c2)+E(56.6,45,1.6,1.3,c2);
  const hg=uid('hn');h+=`<defs>${lg(hg,[[0,'#FFFDF6'],[1,'#EAD9BC']])}</defs>`+E(50,40.4,5.8,2.4,c2,' opacity=".45"')+P('M44.6 40 Q45 30.6 48 26.8 Q50 24.8 52 26.8 Q55 30.6 55.4 40 Q50 43 44.6 40Z',`url(#${hg})`)+hi(48.4,31.4,1.1,3.2,.8,8)+SL('M46 37 Q50 38.8 54 37','#D9C4A0',.9,' opacity=".8"');
  h+=hi(41,24.4,4.6,2,.42,-24)+eyes34(pose,39.2,60.8,33.4,2.8,{bc:c2})+cheek(34.6,41.2,3,.62)+cheek(65.4,41.2,3,.62)+mouth34(pose,50,49,3.4,{c:'#5A5A7A'});
  return fin34(pose,shd(50,96,25,3.5),s+headG(h),sit34(bl,c2,'#C9D6E8',1.08))},
 /* 小獵豹飛飛：淺金黃、圓圓的小黑點、眼睛到嘴巴兩條細線、綠色運動頭帶、長尾巴 */
 cheetah73:(pose='stand',o={})=>{const c='#FFDD90',c2='#E8B455',wt='#FFF8E8',dt='#5A4438';let s='';
  // 長尾巴（尾巴前面幾圈黑環、尾端白色）
  const tl=pose==='sad'?'M62 82 Q74 90 84 88':'M62 82 Q80 88 82 72 Q83 62 77 55';
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 100%">${SL(tl,c2,6)+SL(tl,c,4.8)+(pose==='sad'?SL('M75 88.4 l.6 -4.4 M79.4 89.4 l.2 -4.4',dt,2)+C(84.6,87.8,3,wt):SL('M80 77 l4.6 1 M80.4 70 h4.6 M78.8 63.4 l4.4 -1.6',dt,2.2)+C(76.6,54.4,3,wt))}</g>`;
  s+=legs34(c,wt,{w:8.4,x1:40,rx:5.4,pose})+(pose==='sit'||pose==='run'?'':SL('M42.4 93 v-1.3 M44.6 93.4 v-1.3 M46.6 93 v-1.3 M53.4 93 v-1.3 M55.4 93.4 v-1.3 M57.6 93 v-1.3',c2,.9));
  s+=neck34(c,11,44,62)+body(c,c2,wt,{d:'M38 57 Q30.4 70 33.4 80.6 Q36.6 89.2 50 89.2 Q63.4 89.2 66.6 80.6 Q69.6 70 62 57 Q50 51.6 38 57Z',bw:9.4,bh:11.4});
  s+=[[36.4,68,1.3],[37.4,75,1.5],[39.6,81.4,1.2],[63.6,68,1.3],[62.6,75,1.5],[60.4,81.4,1.2],[42,87.4,1],[58,87.4,1],[43.4,83.4,.9],[56.6,83.4,.9]].map(([x,y,r])=>C(x,y,r,dt)).join('');
  s+=arms34(pose,c,c2,7,{prop:o.prop||'bag'});
  s+=pose==='happy'?[[31,55,1],[69,55,1],[26.6,52.6,.9],[73.4,52.6,.9]].map(([x,y,r])=>C(x,y,r,dt)).join(''):pose==='stand'?[[35.6,66,1],[34,71.6,1],[64.4,66,1],[66,71.6,1]].map(([x,y,r])=>C(x,y,r,dt)).join(''):'';
  // 頭：小圓耳朵（比較低、耳背深色）、白色口鼻、淚線、頭頂小點點、綠色頭帶
  let h=C(36,24.6,5,c)+C(36.2,25,2.9,'#8A6A50')+C(64,24.6,5,c)+C(63.8,25,2.9,'#8A6A50');
  h+=headBall(50,37,16.8,c,c2)+E(50,46,9.4,6.6,wt)+E(43.4,33.4,4.4,5.4,wt,' opacity=".55"')+E(56.6,33.4,4.4,5.4,wt,' opacity=".55"');
  h+=[[36.4,33,.9],[35.4,37.4,1],[36,46,.9],[39,49.4,.8],[63.6,33,.9],[64.6,37.4,1],[64,46,.9],[61,49.4,.8]].map(([x,y,r])=>C(x,y,r,dt)).join('')+[[45,22.6,.9],[50,21.6,1],[55,22.6,.9]].map(([x,y,r])=>C(x,y,r,dt)).join('');
  // 淚線：眼頭往下到嘴角
  h+=SL('M45.6 38.6 Q44.2 42 43.8 46.8 M54.4 38.6 Q55.8 42 56.2 46.8',dt,1.25);
  h+=P('M47.4 42.2 H52.6 Q52 45.2 50 45.4 Q48 45.2 47.4 42.2Z','#7A4A44')+hi(49.2,43,1,.5,.6)+SL('M50 45.4 V47',dt,.9);
  // 綠色運動頭帶（兩條白線、小星星）
  h+=P('M34.4 31.6 Q35 26.4 37.6 24.8 Q50 19.4 62.4 24.8 Q65 26.4 65.6 31.6 Q50 24.8 34.4 31.6Z','#3FB673')+SL('M35.2 29.4 Q50 22.6 64.8 29.4','#EFFFF4',1.2)+P(star5(50,25.4,2.4),'#FFE07A');
  h+=eyes34(pose,42.2,57.8,pose==='sad'?36.8:35.8,2.85,{bc:'#A8783A',by:1.7})+cheek(37.6,42.4,2.6,.55)+cheek(62.4,42.4,2.6,.55)+(pose==='happy'||pose==='run'||pose==='talk'||pose==='wave'?openM(50,47,2.8,2.2,'#7A3440'):pose==='sad'?mouth34('sad',50,48.2,2.4,{c:dt,sw:1.2}):SL('M46.6 47 Q48.4 49 50 47 Q51.6 49 53.4 47',dt,1.1));
  return fin34(pose,shd(50,96,20,3.2),s+headG(h),sit34(c,wt,'#E9B9A8',.92))},
 /* 小鸚鵡巧巧：綠身體、黃肚子、紅色翅膀邊、彎彎的小嘴巴 */
 parrot74:(pose='stand',o={})=>{const c='#6ACB72',c2='#3E9E58',ye='#FFE27C',rd='#F0604E',or='#FFA63E';let s='';
  // 尾巴羽毛（往右下）
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%"${pose==='sit'?' transform="translate(2 -5.4)"':''}>${P('M60 78 Q74 84 79 94 Q68 94 58 86Z',c2)+P('M58 80 Q70 86 73.6 95 Q64 94 56 87Z',rd)+P('M57 82 Q66 88 68 95.4 Q60 94 54 87Z','#5AB4F0')}</g>`;
  // 腳
  s+=birdLeg34(pose,or);
  const g=uid('pb');
  s+=`<defs>${rg(g,[[0,lt(c,.3)],[.55,c],[1,c2]],.38,.28,.82)}</defs>`+P('M50 42 Q67 44 69.4 64 Q70 82 60 87 Q50 91 40 87 Q30 82 30.6 64 Q33 44 50 42Z',`url(#${g})`)+E(50,70.6,12.4,15,ye)+hi(46,60,4.4,4.6,.35)+SL('M44 66 q2 2 4 0 M52 66 q2 2 4 0 M48 71.6 q2 2 4 0 M44 77 q2 2 4 0 M52 77 q2 2 4 0','#F2C24A',1.2,' opacity=".85"');
  s+=wings34(pose,rd,c2,lt(c,.12),o.prop||'pot');
  // 頭：頭頂三根小羽毛、眼睛周圍淺色、彎彎的嘴
  const cr=P('M47 21 Q42 12 45.6 8.6 Q50 13 50 20Z',ye)+P('M50 20.6 Q48.4 9.4 53 5.6 Q56.6 12 53.6 21Z',rd)+P('M53 21 Q55 12.6 60.4 11.6 Q60 18 56 22.6Z',c2);
  let h=pose==='sad'?`<g transform="rotate(46 52 21)">${cr}</g>`:cr;
  h+=headBall(50,34.6,16.4,c,c2)+E(41.8,34,6.2,7,'#F4FFE8')+E(58.2,34,6.2,7,'#F4FFE8')+hi(42.6,22.6,4.4,1.9,.45,-22);
  const bk=uid('bk');h+=`<defs>${lg(bk,[[0,'#FFC765'],[1,'#F08A2A']])}</defs>`;
  // 嘴巴：圓圓的上嘴、尖端往下勾一點點，下面一小片
  if(pose==='happy'||pose==='wave'||pose==='run'||pose==='talk')h+=P('M44.6 42 Q46 50.6 50 50.8 Q54 50.6 55.4 42Z','#9A3A44')+E(50,47.8,2.3,1.5,'#FF8FA0');else h+=E(50,45,4,2.6,'#D8762A');
  h+=P('M42.8 39.4 Q43 34.4 50 34.2 Q57 34.4 57.2 39.4 Q57 43.2 53.6 44 Q52 47.4 50 47.6 Q48 47.4 46.4 44 Q43 43.2 42.8 39.4Z',`url(#${bk})`)+hi(47,37.2,2.2,1.2,.7,-16)+C(47.6,39.6,.65,'#B8682A')+C(52.4,39.6,.65,'#B8682A')+(pose==='sad'?'':SL('M43.6 41.6 Q42.4 41.4 41.8 40.4 M56.4 41.6 Q57.6 41.4 58.2 40.4','#C8702A',1));
  h+=eyes34(pose,41.8,58.2,33.4,2.85,{bc:c2})+E(37,41,3,1.9,'#FF9E86',' opacity=".85"')+E(63,41,3,1.9,'#FF9E86',' opacity=".85"');
  return fin34(pose,shd(50,96,18,3),s+headG(h),birdSit34(or))}
};

/* ---- c_goat：山羊爺爺 goat75（大人比例：頭小、身體和腿長；米白長毛、長鬍子、小圓眼鏡、深綠針織背心、拿一本書） ---- */
const GO={f:'#FFFAF0',f2:'#E6DAC6',face:'#F8EDDC',vest:'#3F7D62',vd:'#2E6350',vl:'#5C9A7E',sh:'#FFF3DC',sh2:'#EAD8B4',pt:'#A98A6C',pd:'#8A6E54',horn:'#D8BE94',horn2:'#B0946A',shoe:'#6E5646'};
// 打開的書（暖紅色書皮，裡面是圖和線，不印字）；shut 合起來抱著
const bookOpen34=(x,y,k=1,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${k})">${P('M-13.4 -5 Q-6 -8.6 0 -5 Q6 -8.6 13.4 -5 L13.4 6.6 Q6 3.4 0 6.6 Q-6 3.4 -13.4 6.6Z','#C8584C')+P('M-12 -6 Q-5.6 -9 0 -5.8 V5 Q-5.6 2.2 -12 5Z','#FFFDF6')+P('M12 -6 Q5.6 -9 0 -5.8 V5 Q5.6 2.2 12 5Z','#FFF6E6')+SL('M0 -5.8 V5','#E0CDB0',.8)+P(star5(-6.4,-1.8,2.6),'#FFCB4D')+SL('M3 -4 Q6.4 -5.4 9.4 -4.4 M3 -1.4 Q6.4 -2.8 9.4 -1.8 M3 1.2 Q5.6 .2 7.6 .6','#C9B79A',.9)}</g>`;
const bookShut34=(x,y,rot=0,k=1)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${k})">${R(-7,-9.6,15,20,'#A8443A',2)+R(-6,-8.6,13.6,18,'#FFF6E6',1.4)+R(-8,-10.4,15,20,'#C8584C',2)+R(-8,-10.4,3,20,'#A8443A',1.4)+P(heart34(1,-2.6,3.6),'#FFD9A0')+SL('M-2.6 5 H4.8','#FFD9A0',1.1)+hi(-1,-8,3,1,.35)}</g>`;
const goArm=(x1,y1,x2,y2,x3,y3)=>{const d=`M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}`;return SL(d,GO.sh2,6.6)+SL(d,GO.sh,5.4)+C(x3,y3,3.5,GO.f)+C(x3,y3,3.5,'none',` stroke="${GO.f2}" stroke-width=".6"`)+hi(x3-1,y3-1,1.1,.8,.8)};
const FRA33={goat75:(pose='stand',o={})=>{const u=uid('go');const DF=`<defs>${rg(u+'f',[[0,'#FFFFFF'],[.6,GO.f],[1,GO.f2]],.4,.34,.78)}${lg(u+'v',[[0,GO.vl],[.35,GO.vest],[1,GO.vd]])}${lg(u+'p',[[0,GO.pt],[1,GO.pd]])}${lg(u+'b',[[0,'#FFFFFF'],[1,'#EFE4D2']])}${lg(u+'h',[[0,GO.horn],[1,GO.horn2]],0,0,0,1)}</defs>`;let L=pose==='sit'||pose==='run'?'':shd(50,96,18,2.8),d='';
  // 小尾巴、褲子、鞋子
  const tl=E(66.4,66,4.4,3,GO.f,' transform="rotate(-24 66.4 66)"')+E(66.8,65.4,2.6,1.6,'#FFFFFF',' transform="rotate(-24 66.8 65.4)"');
  if(pose==='sit'){   // 坐在小木椅上：椅背、椅腳、大腿往前、小腿往下
   L+=shd(50,96,24,3)+R(33.4,40,4.4,54,'#B9824C',2)+R(62.2,40,4.4,54,'#B9824C',2)+R(32.4,44,35.2,6,'#D7A268',3)+R(32.4,55,35.2,5,'#D7A268',2.4)+R(31.6,78,36.8,6,'#C9935A',3)+R(34,82,4.4,13,'#A9743F',2)+R(61.6,82,4.4,13,'#A9743F',2);
   L+=SL('M43 80 V88 M57 80 V88',GO.pd,8.6)+SL('M43 80 V87 M57 80 V87',GO.pt,7.2)+R(38,87.4,10,3.2,lt(GO.pt,.18),1.4)+R(52,87.4,10,3.2,lt(GO.pt,.18),1.4)+E(42,93.4,6.2,3,GO.shoe)+E(58,93.4,6.2,3,GO.shoe)+hi(40,92.4,2,.8,.4)+hi(56,92.4,2,.8,.4)+E(42.6,79.4,6.6,5,GO.pt)+E(57.4,79.4,6.6,5,GO.pt)+hi(41,77.6,2.6,1,.3)+hi(56,77.6,2.6,1,.3)}
  else if(pose==='run'){   // 快步走：前腳踩出去，後腳踮起來
   L+=shd(51,96.4,20,2.6,.14)+tl+SL('M46 66 L40 80 L33.6 87.6',GO.pd,9)+`<g transform="rotate(44 30.6 89.4)">${E(30.6,89.4,6,3,dk(GO.shoe,.12))}</g>`+SL('M54 66 Q61 76 61.6 88',GO.pt,9.4)+R(56.6,86.4,10,3.2,lt(GO.pt,.18),1.4)+E(64,92.6,6.4,3.1,GO.shoe)+hi(62,91.6,2,.8,.4)}
  else L+=tl+P('M39 64 H61 L60.4 91 H51.6 L50 74 L48.4 91 H39.6Z',`url(#${u}p)`)+SL('M44.4 72 V88 M55.6 72 V88',GO.pd,.8,' opacity=".45"')+R(38.8,88.6,10,3.2,lt(GO.pt,.18),1.4)+R(51.2,88.6,10,3.2,lt(GO.pt,.18),1.4)+E(43.4,93.4,6.2,3,GO.shoe)+E(56.6,93.4,6.2,3,GO.shoe)+hi(41.4,92.4,2,.8,.4)+hi(54.6,92.4,2,.8,.4);
  // 襯衫領口、脖子的長毛
  d+=R(44.6,27,10.8,10,GO.f2,4);
  // 身體：奶油色襯衫＋深綠針織背心（麻花和羅紋）
  d+=P('M39.6 35 Q50 31.4 60.4 35 Q65.4 38 65.6 47 Q66.4 58 64.6 68 Q50 72.4 35.4 68 Q33.6 58 34.4 47 Q34.6 38 39.6 35Z',GO.sh);
  d+=P('M41.4 34.2 Q44 41 50 47 Q56 41 58.6 34.2 Q63 36 64.2 40 Q63 45 63.6 50 Q66 60 64.8 68.4 Q50 73 35.2 68.4 Q34 60 36.4 50 Q37 45 35.8 40 Q37 36 41.4 34.2Z',`url(#${u}v)`);
  d+=SL('M41.4 34.4 Q44 41 50 47 Q56 41 58.6 34.4',GO.vl,1.6)+SL('M35.4 66.2 Q50 70.8 64.6 66.2',GO.vl,2.6,' stroke-dasharray="1.1 1.3"');
  [42.6,57.4].forEach(x=>{d+=[50,55,60].map(y=>SL(`M${x-1.8} ${y} q1.8 2.5 3.6 0 M${x-1.8} ${y+2.5} q1.8 -2.5 3.6 0`,GO.vl,1)).join('')});
  d+=[52,57.4,62.8].map(y=>C(50,y,1.25,'#E8C88A')+C(49.6,y-.4,.4,'#FFFFFF')).join('');
  d+=P('M45.6 32 L50 38 L46 41.4 L41.4 35Z M54.4 32 L50 38 L54 41.4 L58.6 35Z','#FFFFFF')+SL('M45.6 32 L50 38 L54.4 32',GO.sh2,.8);
  // 手
  if(pose==='wave')d+=goArm(37.4,41,31,53,40,59)+bookShut34(43.4,59,-8,.92)+C(38.4,60.4,3.4,GO.f)+`<g class="a31xwv" style="transform-box:view-box;transform-origin:63px 41px">${goArm(62.6,41,71,37,73.4,26.6)}</g><g opacity=".75">${SL('M78.6 23 q4 5 2 11 M82.6 20 q5 7 2 15','#FFC24D',1.6)}</g>`;
  else if(pose==='happy')d+=bookShut34(57.4,58.6,8,.92)+goArm(37.4,41,28,41,26,31.4)+goArm(62.6,41,70.6,52,62.4,60);
  else if(pose==='hold')d+=goArm(37.4,41,30,54,39.6,58.4)+goArm(62.6,41,70,54,60.4,58.4)+bookOpen34(50,56.4,1)+C(38.6,58.6,3.2,GO.f)+C(61.4,58.6,3.2,GO.f);
  else if(pose==='sit')d+=goArm(37.4,41,30,54,39.6,58.4)+goArm(62.6,41,70,54,60.4,58.4)+bookOpen34(50,56.4,1)+C(38.6,58.6,3.2,GO.f)+C(61.4,58.6,3.2,GO.f);
  else if(pose==='run')d+=goArm(62.6,41,74,52,75,42)+goArm(37.4,41,27,52,39,59)+bookShut34(43.4,59,-8,.92)+C(38.4,60.4,3.4,GO.f);
  else d+=goArm(62.6,41,69,51,67.4,60.6)+goArm(37.4,41,31,53,40,59)+bookShut34(43.4,59,-8,.92)+C(38.4,60.4,3.4,GO.f);
  // 頭：往後彎的角、垂下來的耳朵、長臉、長鬍子、小圓眼鏡、白眉毛
  let h=P('M43.6 11.4 Q40.6 2.6 32.4 3.4 Q29.6 4.4 31.6 6.4 Q37 6.4 39 13.6Z',`url(#${u}h)`)+P('M56.4 11.4 Q59.4 2.6 67.6 3.4 Q70.4 4.4 68.4 6.4 Q63 6.4 61 13.6Z',`url(#${u}h)`)+SL('M36.4 4.6 l-1 2.4 M39.4 6 l-1.6 2.2 M41.4 8.4 l-2 1.8 M63.6 4.6 l1 2.4 M60.6 6 l1.6 2.2 M58.6 8.4 l2 1.8','#97794F',.8,' opacity=".75"');
  h+=E(34.6,20.4,7,3,GO.f2,' transform="rotate(20 34.6 20.4)"')+E(35,20.6,4.6,1.5,'#F6C8BE',' transform="rotate(20 35 20.6)"')+E(65.4,20.4,7,3,GO.f2,' transform="rotate(-20 65.4 20.4)"')+E(65,20.6,4.6,1.5,'#F6C8BE',' transform="rotate(-20 65 20.6)"');
  // 長鬍子（從下巴垂到胸口，三層）
  h+=P('M41.8 25 Q40.4 36 44.6 43 Q46 40.6 46.6 40.8 Q48 47.6 50.6 50.4 Q52.4 46.4 53 41.4 Q54 41.6 55.2 43.4 Q59.6 36 58.2 25Z',`url(#${u}b)`)+SL('M45 31 Q45.4 36.6 47 40 M50 33 Q50 41 50.6 46.4 M55 31 Q54.8 36.6 53.4 40','#E0D2BC',1);
  h+=E(50,19.4,11.2,12.2,`url(#${u}f)`)+[[42,9.8,3.8],[46,7.6,4.2],[50.4,6.6,4.4],[54.6,7.8,4.2],[58,10,3.6]].map(([x,y,r])=>C(x,y,r,`url(#${u}f)`)).join('')+SL('M44.4 8.6 q1.6 -2.4 3.6 -1.6 M50 6.4 q1.8 -1.6 3.6 -.4 M47 11.4 Q50 9 53 11.4','#DED0BA',.8);
  h+=E(50,25.4,7.2,5.2,'#FFF1E0')+E(50,23.4,2.5,1.7,'#C98A7E')+hi(49.4,22.9,.9,.5,.6);
  h+=P('M44 26 Q47 24.8 50 26.2 Q53 24.8 56 26 Q55.6 29.6 52 28.4 Q50.6 28 50 27.4 Q49.4 28 48 28.4 Q44.4 29.6 44 26Z',`url(#${u}b)`)+SL('M44 26 Q47 24.8 50 26.2 Q53 24.8 56 26','#E2D4BE',.7);
  h+=pose==='happy'?SL('M42.4 19.4 Q44.6 17 46.8 19.4 M53.2 19.4 Q55.4 17 57.6 19.4','#3A2A4A',1.35):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44.6,18.8,1.7,2.05)+eye(55.4,18.8,1.7,2.05)}</g>`;
  h+=C(44.6,18.8,4.3,'#FFFFFF',' opacity=".16"')+C(55.4,18.8,4.3,'#FFFFFF',' opacity=".16"')+C(44.6,18.8,4.3,'none',' stroke="#7A5A42" stroke-width="1.05"')+C(55.4,18.8,4.3,'none',' stroke="#7A5A42" stroke-width="1.05"')+SL('M48.9 18.4 Q50 17.4 51.1 18.4 M40.3 18.4 L38.8 17.6 M59.7 18.4 L61.2 17.6','#7A5A42',1);
  h+=pose==='sad'?SL('M40.8 14.4 Q44 12.6 47.6 10.8 M59.2 14.4 Q56 12.6 52.4 10.8','#FFFFFF',2.4)+SL('M40.8 15.4 Q44 13.8 47.6 12 M59.2 15.4 Q56 13.8 52.4 12','#DCCDB6',.7):SL('M41 13.2 Q44 11.2 47.4 13 M59 13.2 Q56 11.2 52.6 13','#FFFFFF',2.4)+SL('M41 14.2 Q44 12.4 47.4 14 M59 14.2 Q56 12.4 52.6 14','#DCCDB6',.7);
  h+=E(41.6,24,2.3,1.4,'#FF9FA8',' opacity=".5"')+E(58.4,24,2.3,1.4,'#FF9FA8',' opacity=".5"')+(pose==='sad'?SL('M47.8 30.6 Q50 28.6 52.2 30.6','#A05A56',1.1):pose==='happy'||pose==='wave'||pose==='talk'||pose==='run'?P('M47.8 28.8 Q50 32.4 52.2 28.8 Q50 29.6 47.8 28.8Z','#B0525C'):SL('M48 29.4 Q50 31 52 29.4','#A05A56',1));
  return DF+L+(pose==='sit'?T(0,11,1,d+headG(h)):pose==='run'?`<g transform="rotate(4 50 70)">${d+headG(h)}</g>`:d+headG(h))}};

/* ---- c_moon33：月亮班的小朋友 moon73a 小貓、moon73b 小鴨、moon73c 小熊（臉和顏色照遊戲裡的橘色小貓、黃色小鴨、棕色小熊；藍色隊服，胸前一個月亮，不印字） ---- */
const MN={b:'#5B93EA',b2:'#3F74CC',l:'#9CC3FA',w:'#FFFFFF',y:'#FFF0A6'};
const moonP=(x,y,r)=>`<path d="M${n(x+r*.28)} ${n(y-r)} A${n(r)} ${n(r)} 0 1 0 ${n(x+r*.98)} ${n(y+r*.42)} A${n(r*.84)} ${n(r*.84)} 0 0 1 ${n(x+r*.28)} ${n(y-r)}Z" fill="${MN.y}"/>`;
// 背心隊服：蓋住身體上面三分之二，領口、下襬白邊
const kit34=d=>{const g=uid('mk');return `<defs>${lg(g,[[0,lt(MN.b,.14)],[1,MN.b2]])}<clipPath id="${g}c"><path d="${d}"/></clipPath></defs><g clip-path="url(#${g}c)">${P('M22 48 H78 V82.4 Q50 87.4 22 82.4Z',`url(#${g})`)+SL('M24 80.6 Q50 85.6 76 80.6',MN.w,2)+SL('M31 60 Q29.4 70 31.6 78 M69 60 Q70.6 70 68.4 78',MN.l,2,' opacity=".8"')}</g>`+SL('M41 56.4 Q50 61.6 59 56.4',MN.w,2)+C(50,70.4,7.4,'#FFFFFF',' opacity=".18"')+moonP(49.4,70.4,5.4)};
const BODYM='M38 57 Q28.6 70 31.6 80.6 Q35 89.8 50 89.8 Q65 89.8 68.4 80.6 Q71.4 70 62 57 Q50 51.4 38 57Z';
const FRM33={
 moon73a:(pose='stand',o={})=>{const c='#FFCF96',c2='#F4A862',st='#EE9A50',wt='#FFF3E2';let s=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 100%">${SL('M64 82 Q80 88 81.6 73 Q82 66 78 60',c2,6)+SL('M64 82 Q80 88 81.6 73 Q82 66 78 60',c,4.6)+SL('M79 78 l4.4 1.4 M79.6 71 h4.6 M78 64.6 l4.2 -1.8',st,2)}</g>`;
  s+=legs34(c,wt,{w:8.6,x1:39.8,rx:5.6,pose})+neck34(c,11,44,62)+body(c,c2,wt,{d:BODYM,bw:9.6,bh:11})+kit34(BODYM)+arms34(pose,c,c2,7.2,{prop:o.prop||'cup',sleeve:MN.b});
  let h=[[-1,36.4],[1,63.6]].map(([m,x])=>`<g transform="translate(${x} 25) scale(${m} 1)">${P('M9 2 Q-1 5 -4.4 9 Q-7.4 -5 -3 -11.4 Q-1.4 -13 .6 -11 Q7 -5 9 2Z',c)+P('M5.6 .4 Q-.4 2.6 -2.4 5.4 Q-4.4 -4 -2 -7.6 Q4 -3.4 5.6 .4Z','#FFB9BE')}</g>`).join('');
  h+=headBall(50,37,17,c,c2)+SL('M45 21.6 l1 5.6 M50 20.6 v6.8 M55 21.6 l-1 5.6',st,2)+SL('M33.6 38.6 l3.6 .8 M34.6 43 l3.4 -.4 M66.4 38.6 l-3.6 .8 M65.4 43 l-3.4 -.4',st,1.4,' opacity=".75"')+E(50,45.4,8.4,5.6,wt)+hi(42.4,25.4,3.6,1.6,.5,-28);
  h+=eyes34(pose,42.4,57.6,37,2.8,{bc:st})+cheek(37.4,43.4,2.8,.6)+cheek(62.6,43.4,2.8,.6)+P('M48.2 42.4 H51.8 Q51.4 44.4 50 44.6 Q48.6 44.4 48.2 42.4Z','#F27A86')+(pose==='stand'||pose==='hold'||pose==='sit'?SL('M46.8 46 Q48.4 48 50 46 Q51.6 48 53.2 46','#8A4A3A',1.15):mouth34(pose,50,46.4,2.6,{c:'#8A4A3A',sw:1.2}));
  h+=SL('M30.4 41.6 L37 42.6 M30.6 46.4 L37 45.4 M69.6 41.6 L63 42.6 M69.4 46.4 L63 45.4','#FFFFFF',.9,' opacity=".9"');
  return fin34(pose,shd(50,96,20,3.2),s+headG(h),sit34(c,wt,'#FFB9BE',.92))},
 moon73b:(pose='stand',o={})=>{const c='#FFE58A',c2='#F6C544',or='#FF9F43',D='M50 45 Q66 47 68.8 65 Q69.6 82 60 87 Q50 91 40 87 Q30.4 82 31.2 65 Q34 47 50 45Z';let s=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 100%">${P('M62 78 Q73 78 78 70 Q80 82 68 86.4 Q64 86.4 61 84Z',c2)}</g>`+birdLeg34(pose,or);
  s+=body(c,c2,null,{d:D})+kit34(D)+wings34(pose,c2,c,lt(c,.4),o.prop||'bag');
  let h=P('M48.6 21.4 Q43.6 13 48 9.6 Q49.4 14 52 13.4 Q56 9.4 58.4 12.4 Q53 15 52.6 21.4Z',c2)+headBall(50,36,16.6,c,c2)+hi(42,25,4,1.9,.5,-26);
  const bk=uid('dk');h+=`<defs>${lg(bk,[[0,'#FFB55E'],[1,'#F58A2A']])}</defs>`;const op=pose==='happy'||pose==='wave'||pose==='run'||pose==='talk';
  h+=op?P('M42.4 43.4 Q50 54 57.6 43.4Z','#A8483A')+E(50,47.6,3.2,1.6,'#FF8F9C'):pose==='sad'?P('M42.6 46.4 Q50 43.6 57.4 46.4 Q50 48.6 42.6 46.4Z','#D8702A'):P('M42 43.6 Q50 50.4 58 43.6Z','#E07A28');
  h+=P('M40.4 42.8 Q43 39 50 38.8 Q57 39 59.6 42.8 Q55 45.4 50 45.4 Q45 45.4 40.4 42.8Z',`url(#${bk})`)+hi(47,40.8,3,.9,.6)+C(47.6,41.8,.55,'#B85E1E')+C(52.4,41.8,.55,'#B85E1E');
  h+=eyes34(pose,41.6,58.4,34,2.8,{bc:'#C8922A'})+cheek(36.6,41,3,.65)+cheek(63.4,41,3,.65);
  return fin34(pose,shd(50,96,19,3),s+headG(h),birdSit34(or))},
 moon73c:(pose='stand',o={})=>{const c='#C98D60',c2='#A66B42',mz='#F4DCC0';let s=C(66.6,81,4.4,c2)+legs34(c,c2,{w:10,x1:38.4,rx:6.2,pose})+neck34(c,12,44,62)+body(c,c2,mz,{d:BODYM})+kit34(BODYM)+arms34(pose,c,c2,7.8,{prop:o.prop||'bag',sleeve:MN.b});
  let h=[36,64].map(x=>C(x,23.6,6,c)+C(x+(x<50?.5:-.5),24.2,3.4,'#EFC79C')).join('')+headBall(50,37,17.2,c,c2)+E(50,45.6,8.8,6.6,mz)+hi(42,25.4,4,1.9,.42,-26);
  h+=eyes34(pose,42,58,35.6,2.75,{bc:'#7A4A2C'})+cheek(36.8,42,3,.6)+cheek(63.2,42,3,.6)+E(50,42.6,2.9,2,'#5A3628')+hi(49.2,42,1,.5,.6)+(pose==='happy'||pose==='wave'||pose==='run'||pose==='talk'?openM(50,46.4,2.6,2,'#7A3440'):SL('M50 44.4 V46','#5A3628',.9)+mouth34(pose,50,46.6,2.6,{c:'#5A3628',sw:1.2}));
  return fin34(pose,shd(50,96,21,3.2),s+headG(h),sit34(c,c2,mz,.98))}};

/* ---- d_capy：小水豚溫溫 capy33（寵物，100×100；方方圓圓的臉、瞇瞇眼看得到眼睛、頭上一顆小橘子）
 * 會動的部位：.k33hd 頭、.a34xear 耳朵、.blink 眼睛、.k33or 小橘子、.pbbody 身體；走路側面 .k33lgA／.k33lgB 兩組腳。整隻不放大縮小。 ---- */
const CP={c:'#C99A6C',c1:'#E6C49C',c2:'#9C7048',mz:'#E3BF97',belly:'#E8CBA6',dk:'#6E4C34',foot:'#7E5A40',og:'#FFA63C',og2:'#F07F1E',lf:'#5FB85E'};
const cpDefs=g=>`<defs>${rg(g+'b',[[0,CP.c1],[.6,CP.c],[1,CP.c2]],.4,.28,.86)}${rg(g+'h',[[0,'#EBCDA8'],[.6,CP.c],[1,'#AC7E54']],.4,.26,.86)}${rg(g+'o',[[0,'#FFD08A'],[.5,CP.og],[1,CP.og2]],.36,.3,.8)}</defs>`;
const orange34=(g,x,y,r=6.6)=>`<g class="k33or">${C(x,y,r,`url(#${g}o)`)+hi(x-r*.36,y-r*.42,r*.34,r*.2,.7,-24)+[[.1,.3],[.42,.02],[-.3,.36],[.34,.5]].map(([a,b])=>C(x+r*a,y+r*b,r*.07,'#E8761A',' opacity=".6"')).join('')+SL(`M${n(x)} ${n(y-r*.86)} q.4 -2 1.4 -2.8`,'#7A5A34',1.2)+P(`M${n(x+.8)} ${n(y-r-1)} q3 -3.8 7.4 -2.2 q-2.4 4.2 -7.4 2.2z`,CP.lf)+SL(`M${n(x+1.6)} ${n(y-r-1.2)} q2.6 -1.4 5 -1.4`,'#3E9244',.6)}</g>`;
// 瞇瞇眼：眼睛是圓的，上面一片眼皮蓋住三分之一
const cpEye=(x,y,st,lc)=>st==='closed'||st==='happy'?SL(st==='happy'?`M${n(x-3.2)} ${n(y+1)} Q${n(x)} ${n(y-2.4)} ${n(x+3.2)} ${n(y+1)}`:`M${n(x-3.2)} ${n(y+.2)} Q${n(x)} ${n(y+2.6)} ${n(x+3.2)} ${n(y+.2)}`,'#3A2620',1.6):
 `<g class="blink" style="transform-box:fill-box;transform-origin:50% 60%">${window.P9&&P9.ON()?P9.cpEye(x,y):E(x,y+.2,3.3,3.5,'#2E1E1C')+E(x+1.05,y-.5,1.35,1.3,'#FFFFFF')+C(x-1.2,y+1.8,.65,'#FFFFFF',' opacity=".85"')}</g>`+P(`M${n(x-4.1)} ${n(y-.2)} Q${n(x-3.8)} ${n(y-4.8)} ${n(x)} ${n(y-4.8)} Q${n(x+3.8)} ${n(y-4.8)} ${n(x+4.1)} ${n(y-.2)} Q${n(x+2.4)} ${n(y-2.4)} ${n(x)} ${n(y-2.4)} Q${n(x-2.4)} ${n(y-2.4)} ${n(x-4.1)} ${n(y-.2)}Z`,lc||'#D8AF82')+SL(`M${n(x-4)} ${n(y-.1)} Q${n(x-2.4)} ${n(y-2.4)} ${n(x)} ${n(y-2.4)} Q${n(x+2.4)} ${n(y-2.4)} ${n(x+4)} ${n(y-.1)}`,'#5A3A28',1.25);
// 頭（正面）：方方圓圓、又寬又短的口鼻
const cpHead=(g,o={})=>{const st=o.eyes||'open';let h='';
 const er=(x,m,cls)=>`<g class="${cls}" style="transform-box:fill-box;transform-origin:50% 90%">${E(x,25.4,4.6,4.8,CP.c2)+E(x+m*.6,26.2,2.7,3,'#E8B79A')}</g>`;
 h+=er(31,1,o.still?'':'a34xear')+er(69,-1,o.still?'':'a34xear a34xear2');
 h+=P('M26.6 42 Q25.4 27 37 24 Q50 21.4 63 24 Q74.6 27 73.4 42 Q74.4 57.6 62 60 Q50 62 38 60 Q25.6 57.6 26.6 42Z',`url(#${g}h)`)+(window.P9&&P9.ON()?P9.cpHead():hi(38,28.6,6,2,.4,-14));
 h+=SL('M44 25.4 l.8 2.6 M50 24.6 v2.8 M56 25.4 l-.8 2.6',CP.c2,1.1,' opacity=".55"');
 // 口鼻：又寬又方、從眼睛中間一直到下巴；兩個鼻孔分得開開的
 h+=window.P9&&P9.ON()?P9.cpMuz()+hi(45,37.2,4.4,1.2,.5,-5):P('M37 43 Q37.4 36 44 35.4 Q50 34.8 56 35.4 Q62.6 36 63 43 L65.6 51 Q65.6 59.4 50 59.8 Q34.4 59.4 34.4 51Z',CP.mz)+P('M37 43 Q37.4 36 44 35.4 Q50 34.8 56 35.4 Q62.6 36 63 43 Q50 47.6 37 43Z','#CFA073',' opacity=".8"')+hi(45,37.2,4.4,1.2,.45,-5);
 h+=E(43.2,41.6,2.6,1.8,CP.dk,' transform="rotate(-24 43.2 41.6)"')+E(56.8,41.6,2.6,1.8,CP.dk,' transform="rotate(24 56.8 41.6)"')+hi(42.6,40.8,.8,.5,.4)+hi(56.2,40.8,.8,.5,.4);
 h+=SL('M50 45.6 V50.4',CP.dk,1.1,' opacity=".8"')+(o.mouth==='open'?P('M44.4 50.6 Q50 57.8 55.6 50.6 Q50 52.2 44.4 50.6Z','#8A3E44')+E(50,54,2.3,1.1,'#FF9AA4'):SL('M43.4 50.2 Q46.8 53.6 50 50.6 Q53.2 53.6 56.6 50.2',CP.dk,1.3))+[[40,48.8],[39.2,52.4],[60,48.8],[60.8,52.4]].map(([x,y])=>C(x,y,.55,CP.c2)).join('');
 h+=`<g class="k33ey">${cpEye(36.4,36.6,st,'#DCB68C')+cpEye(63.6,36.6,st,'#D2A67A')}</g>`+(window.P9&&P9.ON()?P9.bl(31.2,46.4,4.8,3.2)+P9.bl(68.8,46.4,4.8,3.2):cheek(31.6,45,3.4,.62)+cheek(68.4,45,3.4,.62));
 return h+orange34(g,50,17.4)};
// 正面坐著（平常）
function capySit(o={}){const g=uid('cp');let s=cpDefs(g)+shd(50,96,25,3.3,.15);
 let bd=E(37,92,7.4,3.6,CP.foot)+E(63,92,7.4,3.6,CP.foot)+hi(35,90.8,2.4,.9,.3)+hi(61,90.8,2.4,.9,.3);
 bd+=P('M33 56 Q22.6 68 25.6 81 Q28.6 92.4 50 92.4 Q71.4 92.4 74.4 81 Q77.4 68 67 56Z',`url(#${g}b)`)+(window.P9&&P9.ON()?P9.cpBody():E(50,77,14,13.4,CP.belly)+hi(45,69,4.6,4,.28));
 bd+=SL('M35 65 Q34 76 40.6 82',CP.c2,8.8)+SL('M65 65 Q66 76 59.4 82',CP.c2,8.8)+SL('M35 65 Q34 76 40.6 82',CP.c,7.6)+SL('M65 65 Q66 76 59.4 82',CP.c,7.6)+C(41,82.4,4.3,CP.foot)+C(59,82.4,4.3,CP.foot)+SL('M39.4 85 l.4 -1.8 M42.2 85.4 v-1.8 M57.8 85.4 v-1.8 M60.6 85 l-.4 -1.8','#C9A27E',.8)+(window.P9&&P9.ON()?P9.cpArm():'');
 s+=`<g class="pbbody">${bd}</g><g class="k33hd pbhead" style="transform-box:view-box;transform-origin:50px 60px">${cpHead(g,o)}</g>`;return s+(o.extra||'')}
// 泡溫泉：木桶、熱水、柚子和小花瓣，兩隻手搭在桶邊、瞇著眼睛
function capyBath(o={}){const g=uid('cp');let s=cpDefs(g)+`<defs>${lg(g+'w',[[0,'#E2B27C'],[1,'#B8814C']])}${lg(g+'t',[[0,'#C9F2F4'],[1,'#8FD6E2']])}</defs>`+shd(50,97,38,3,.15);
 s+=E(50,69.6,38,7.4,'#A8733F')+E(50,69.6,35.4,6.2,`url(#${g}t)`);
 s+=`<g transform="translate(0 6)">${P('M33 52 Q26 60 27 68 H73 Q74 60 67 52Z',`url(#${g}b)`)}<g class="k33hd" style="transform-box:view-box;transform-origin:50px 60px">${cpHead(g,Object.assign({eyes:'happy'},o))}</g></g>`;
 s+=P('M14.6 69.6 Q22 75.8 50 75.8 Q78 75.8 85.4 69.6 Q84 66.6 76 66 Q60 71.4 50 71 Q38 71.4 24 66 Q16 66.6 14.6 69.6Z',`url(#${g}t)`,' opacity=".92"')+SL('M28 70.4 q5 2.4 10 1.4 M61 71.8 q6 .8 11 -1.4','#FFFFFF',1.2,' opacity=".8"');
 s+=C(24.6,70.4,3.2,'#FFD84E')+hi(23.6,69.2,1,.6,.7)+E(74,71.6,2.4,1.4,'#FFB3CC',' transform="rotate(-20 74 71.6)"')+E(35,73.4,2.1,1.2,'#FFB3CC',' transform="rotate(24 35 73.4)"');
 // 桶子
 s+=P('M12 70 Q12.6 76 50 77.4 Q87.4 76 88 70 L84 92.4 Q82 96 50 96.4 Q18 96 16 92.4Z',`url(#${g}w)`)+[24,34,45,56,67,77].map(x=>SL(`M${n(x)} ${n(76.6-Math.abs(x-50)*.05)} L${n(50+(x-50)*.9)} 95.6`,'#9A6838',.9,' opacity=".55"')).join('');
 s+=SL('M13.6 79.4 Q50 86.4 86.4 79.4 M15.6 89 Q50 95.6 84.4 89','#8E9AA8',2.4)+SL('M13.8 78.8 Q50 85.8 86.2 78.8','#D8E0E8',.7,' opacity=".8"')+SL('M12.4 70.6 Q22 77 50 77.4 Q78 77 87.6 70.6','#F0CDA0',1.8);
 s+=[[33,73.6],[67,73.6]].map(([x,y])=>E(x,y,5,3.8,CP.c)+E(x,y+1.4,4.4,2.6,CP.foot)+SL(`M${x-2} ${y+3.4} v-1.6 M${x} ${y+3.8} v-1.6 M${x+2} ${y+3.4} v-1.6`,'#C9A27E',.7)).join('');
 s+=[[18,52,0],[83,46,1.2],[90,60,2.2]].map(([x,y,dl])=>`<g class="a34xst" style="animation-delay:-${dl}s">${SL(`M${x} ${y} q-4 -5 0 -9 q4 -4 0 -9`,'#FFFFFF',2.6,' opacity=".9"')+SL(`M${x} ${y} q-4 -5 0 -9 q4 -4 0 -9`,'#CFE6EE',.8,' opacity=".9"')}</g>`).join('');return s}
// 走路（側面，往右）：f 0／1 兩格示意；遊戲裡由 PET28 帶動腳
function capySide(o={}){const g=uid('cp'),f=o.f||0;let s=cpDefs(g)+shd(49,96,34,3.2,.15);
 const leg=(x,far,a)=>`<g transform="rotate(${a} ${x} 76)">${SL(`M${x} 75 V89`,far?CP.c2:CP.c,9)+E(x+1.6,92,5.6,2.9,far?dk(CP.foot,.12):CP.foot)+(far?'':SL(`M${x+2} 93.4 v-1.4 M${x+4.6} 93 v-1.4`,'#C9A27E',.8))}</g>`;const A=f?16:-14,B=-A;
 s+=`<g class="k33lgB">${leg(33,1,B)}</g><g class="k33lgA">${leg(66,1,A)}</g>`;
 s+=P('M11.6 66 Q11 47 32 44.6 Q46 43 58 46 Q74 49 76 64 Q76.6 82 58 83.4 Q40 85.4 24 83 Q12 80.6 11.6 66Z',`url(#${g}b)`)+E(45,80,20,4.6,CP.belly,' opacity=".75"')+hi(32,50,9,2.6,.32,-8)+SL('M22 58 l2.4 2 M30 55 l2.4 2 M40 56 l2.4 2 M26 66 l2.4 2 M36 65 l2.4 2',CP.c2,1.1,' opacity=".5"');
 s+=`<g class="k33lgA">${leg(26,0,A)}</g><g class="k33lgB">${leg(59,0,B)}</g>`;
 let h=P('M56 38 Q57.6 26.6 70 26 Q80 25.6 86.4 31 Q94.6 33 95 42.6 Q95.4 53 88 56.4 Q80 59.6 70 60.4 Q60 62 55 58 Q52.6 48 56 38Z',`url(#${g}h)`)+P('M84 31.6 Q94.6 33 95 42.6 Q95.4 53 88 56.4 Q82 58.6 78.6 58.4 Q75.6 52 77 44.6 Q78.4 36 84 31.6Z',CP.mz)+P('M90.4 34 Q95 36.4 95 42 Q92.6 43.4 90.4 41 Q88.8 37 90.4 34Z',CP.dk)+E(92.4,38.6,.8,1.1,'#3A2620');
 h+=SL('M94 47.6 Q89.4 50.4 84.4 48.6',CP.dk,1.2)+hi(70,30.4,5,1.7,.4,-10)+`<g class="a34xear" style="transform-box:fill-box;transform-origin:50% 90%">${E(63.4,28.4,4.6,4.8,CP.c2)+E(64,29.2,2.6,2.9,'#E8B79A')}</g>`+cpEye(76,38,o.eyes||'open','#D0A376')+cheek(74,46.6,3.2,.6);
 s+=`<g class="k33hd" style="transform-box:view-box;transform-origin:60px 58px">${h+orange34(g,72.4,20)}</g>`;return s}
const PSV34=(c,a='')=>`<svg viewBox="0 0 100 100" ${a||''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-pk="capy33">${c}</svg>`;
const PET73={capy33:(a='')=>PSV34(capySit(),a),pose:(k,act,a='')=>PSV34(act==='bath'||act==='onsen'?capyBath():act==='walk'?capySide():act==='sleep'?capySit({eyes:'closed'}):['eat','play','brush','happy'].includes(act)?capySit({eyes:'happy',mouth:'open'}):capySit(),a),
 frame:(st,a='')=>PSV34(st==='blink'?capySit({eyes:'closed',still:1}):st==='happy'?capySit({eyes:'happy',mouth:'open',still:1}):st==='onsen'?capyBath({still:1}):st==='walk0'?capySide({f:0}):st==='walk1'?capySide({f:1}):capySit({still:1}),a),NAME:{capy33:'小水豚溫溫'}};

/* ---- e_wear33：星星班隊服 team33／b_team33（第 73 章；胸前一顆星星，不印字、不印號碼）、義賣小圍裙 apron75／b_apron75（第 75 章）、友誼手環 wrist33（第 71 章）
 *   照第十二季 S66 的 DRESS／PAT／JK／BOOT、BOY／BJ／BS 表掛法。S73.hook() 可以重複呼叫（第二階段的 n34b2_pets 呼叫）。公主 120×172 座標，王子同一套座標。
 *   （手環的代號用 wrist33：band33 已經是 3.2「我的小樂團」的畫面名字） ---- */
const TM={y:'#FFCB45',y2:'#F3AE22',wt:'#FFFFFF',co:'#FF7A66',co2:'#E45A4C',cl:'#FFA595'};
const AP={c:'#8ADBC0',c2:'#5DBE9F',l:'#C2F0E0',st:'#FFF4E2',pk:'#FFB6C6',pk2:'#F18CA6',ht:'#FF7A8E',ye:'#FFD45E'};
const sleeve34=(col,edge,cuff,hiC)=>{const sl=d=>SL(d,edge,9.8)+SL(d,col,8.4);return sl('M41 85 Q34.4 99 37 107.4')+sl('M79 85 Q85.8 99 84 107.4')+SL('M37.4 90.4 Q34.6 98 35.6 104 M82.6 90.4 Q85.6 98 84.8 104',hiC||'#FFFFFF',1.4,' opacity=".7"')+P('M31.6 101.6 Q37 99.6 42.4 101.6 L42 105.6 Q37 104 32 105.6Z M78.6 101.6 Q84 99.6 89.4 101.6 L89 105.6 Q84 104 79 105.6Z',cuff)};
// 肩膀的泡泡袖蓋成跟袖子同一個顏色
const puff34=(c,e)=>[41.4,78.6].map((x,i)=>E(x,79.6,8.4,7.8,e)+E(x,79.4,7.7,7.1,c)+hi(x-(i?1:3),75.6,3,1.4,.7,i?14:-14)).join('');
// 王子上衣的底（同一個外形，顏色乾淨一點）
const torso34=(a,b)=>{const g=uid('tb');return `<defs>${lg(g,[[0,a],[1,b]])}</defs>`+P('M42 78 Q60 73 78 78 L81 122 Q60 127 39 122Z',`url(#${g})`)};
const bshoe34=(sole,lace)=>[43.4,61.2].map((x,i)=>R(x-.4,160.6,16.8,3,sole,1.4)+SL(`M${n(x+5)} 154.6 h5 M${n(x+4.4)} 157.4 h5`,lace,1.2)).join('');
// 圓角星星（胸前那顆）
const starBig34=(x,y,r)=>`<path d="${starP(x,y,r,r*.5,5)}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="${n(r*.42)}" stroke-linejoin="round"/><path d="${starP(x,y,r*.9,r*.45,5)}" fill="${TM.co}" stroke="${TM.co}" stroke-width="${n(r*.2)}" stroke-linejoin="round"/>`+hi(x-r*.24,y-r*.34,r*.26,r*.14,.6,-24);
const S73DRESS={
 team33:{shape:'short',c:TM.co,l:TM.cl,dk:TM.co2,pat:'s73team',pc:TM.wt,idol:{s51:'team33',sl:TM.wt,se:TM.y2,sh:TM.wt}},
 apron75:{shape:'short',c:AP.pk,l:'#FFD6E0',dk:AP.pk2,pat:'s73apron',pc:AP.c,idol:{s51:'apron75',sl:AP.st,se:'#E8D2B4',sh:AP.c2}}};
const S73BOY={
 b_team33:{n:'星星班隊服',k:'jacket',c:TM.wt,l:TM.wt,p:TM.co,s:TM.wt,s51:{t:'team33'},chapter:73},
 b_apron75:{n:'義賣小圍裙',k:'jacket',c:AP.st,l:'#FFFFFF',p:'#8FA4DC',s:AP.c2,s51:{t:'apron75'},chapter:75}};
S73BOY.team33=Object.assign({},S73BOY.b_team33);S73BOY.apron75=Object.assign({},S73BOY.b_apron75);
const S73PAT={
 // 運動小裙：兩條白邊、黃色小星星
 s73team:(x,y,c,i)=>{if(i!==0)return '';return SL('M31.4 131 Q60 139.6 88.6 131',TM.wt,2.4)+SL('M33 126 Q60 134.2 87 126',TM.y,1.8)+SL('M46 108 Q42.6 118 41 126 M60 108 V130 M74 108 Q77.4 118 79 126',TM.co2,1.1,' opacity=".5"')+SL('M40 110 Q38.6 118 38.6 124','#FFFFFF',1.4,' opacity=".5"')},
 // 圍裙下半：薄荷綠、口袋繡一顆愛心、荷葉邊
 s73apron:(x,y,c,i)=>{if(i!==0)return '';return P('M45 103 Q38.6 116 36.6 131 Q60 139 83.4 131 Q81.4 116 75 103Z',AP.c)+SL('M36.6 131 q3.4 3.6 6.4 1.2 q3 4 6.4 1.4 q3 3.8 6.4 1 q3.2 3.6 6.4 0 q3.4 3.2 6.4 -.6 q3.2 3 6.4 -1 q3 2.6 6.4 -2',AP.l,2.2)+P('M50 112 H70 V121.6 Q70 126 65 126 H55 Q50 126 50 121.6Z',AP.l)+SL('M50 113.4 H70',AP.c2,1)+P(heart34(60,119.4,4),AP.ht)+hi(58.4,117.6,1.1,.7,.6)+SL('M43.6 110 Q41.6 118 41 125','#FFFFFF',1.4,' opacity=".6"')}};
const S73JK={
 // 公主隊服：黃色上衣、白色長袖、珊瑚色滾邊、胸前一顆大星星
 team33:(g,D,J)=>{let o=puff34(TM.wt,'#E2DCEC')+sleeve34(TM.wt,'#E2DCEC',TM.co);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',TM.y)+P('M44.6 78 Q43 88 44 104 H47.6 Q46 90 48.4 79Z M75.4 78 Q77 88 76 104 H72.4 Q74 90 71.6 79Z',TM.y2,' opacity=".6"');
  o+=P('M51 77.4 Q60 85.4 69 77.4 L66.6 76.6 Q60 81.6 53.4 76.6Z',TM.co)+starBig34(60,93,5.2);
  return o+SL('M44.2 103.2 H75.8',TM.co,2)},
 // 公主圍裙：奶油色襯衫、薄荷綠胸前一片、兩條肩帶、繫在腰上
 apron75:(g,D,J)=>{let o=puff34(AP.st,'#E8D6BC')+sleeve34(AP.st,'#E8D6BC',AP.pk);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',AP.st)+[[47.4,88],[47,96],[72.6,88],[73,96]].map(([x,y])=>C(x,y,.9,AP.pk)).join('');
  o+=P('M51 77.4 Q60 84 69 77.4 Q66 82 60 82.8 Q54 82 51 77.4Z',AP.pk);
  o+=SL('M52.4 79.6 L52 88 M67.6 79.6 L68 88',AP.c2,2.6)+P('M50.4 86 H69.6 L72 104 H48Z',AP.c)+SL('M50.6 87 H69.4',AP.l,1.6)+C(52.2,88.6,1.2,AP.ye)+C(67.8,88.6,1.2,AP.ye);
  o+=[0,72,144,216,288].map(a=>C(60+2.4*Math.cos(a*D2R),94.6+2.4*Math.sin(a*D2R),1.7,'#FFFFFF')).join('')+C(60,94.6,1.5,AP.ye);
  return o+R(43.8,101.4,32.4,3.6,AP.c2,1.6)+P('M77 102 q6 -3.6 6.6 .8 q-1.6 3.6 -6.6 1.4z M77 104 q4.6 2 4.4 7.4 q-3.6 -.8 -5.4 -6z',AP.c2)}};
const shoe34=(c,l)=>J=>{const fy=166;return [52,66].map(x=>P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,c)+R(x-5.4,fy+1.4,15,1.9,l,.9)+SL(`M${x-.6} ${fy-2.6} h3.6 M${x+.6} ${fy-.6} h3.6`,l,1)+hi(x+5,fy-1.6,1.8,.7,.5)).join('')};
const S73BOOT={team33:shoe34('#FFFFFF',TM.co),apron75:shoe34(AP.c2,'#FFFFFF')};
const cuffB34=c=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',c);
const S73BJ={
 team33:(g,F,J)=>torso34('#FFD863',TM.y2)+P('M50.6 76.4 Q60 85 69.4 76.4 L67 75.6 Q60 81 53 75.6Z',TM.co)+SL('M45.4 82 Q44 98 43.8 118 M74.6 82 Q76 98 76.2 118',TM.wt,2,' opacity=".95"')+starBig34(60,98,7)+SL('M39.6 119.4 Q60 124.4 80.4 119.4',TM.co,2.6)+SL('M51 126 V148.6 M69.2 126 V148.6',TM.wt,1.5,' opacity=".95"')+bshoe34(TM.co,TM.co),
 apron75:(g,F,J)=>torso34('#FFFAF0','#F3E2C8')+P('M51.4 76.4 Q60 83 68.6 76.4 Q66 81 60 82 Q54 81 51.4 76.4Z',AP.pk)+SL('M51.4 78.6 L50.6 90 M68.6 78.6 L69.4 90',AP.c2,2.8)+P('M48.4 88 H71.6 L75 107 Q80 116 80.8 132 Q60 138.6 39.2 132 Q40 116 45 107Z',AP.c)+SL('M48.8 89.2 H71.2',AP.l,1.7)+SL('M39.4 131.8 Q60 138.4 80.6 131.8',AP.l,2.2)+C(50.8,91,1.3,AP.ye)+C(69.2,91,1.3,AP.ye)+
  R(43.6,106.4,32.8,3.8,AP.c2,1.7)+[0,72,144,216,288].map(a=>C(60+2.7*Math.cos(a*D2R),98+2.7*Math.sin(a*D2R),1.9,'#FFFFFF')).join('')+C(60,98,1.7,AP.ye)+P('M50 114 H70 V123 Q70 127.4 65 127.4 H55 Q50 127.4 50 123Z',AP.l)+SL('M50 115.4 H70',AP.c2,1)+P(heart34(60,120.8,4),AP.ht)+hi(58.4,119,1.1,.7,.6)+bshoe34('#FFFFFF','#FFFFFF')};
const S73BS={team33:J=>cuffB34(TM.co),apron75:J=>cuffB34(AP.pk)};
// 友誼手環：三股彩色編繩、一顆小星星、兩條小流蘇。band＝戴在手腕上那一圈（中心、寬、轉幾度）
const wristBand34=(x,y,w,rot=0)=>`<g class="s73wrist" transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${R(-w/2,-1.9,w,3.8,'#FF8FB0',1.9)+[0,1,2,3,4,5].map(i=>i*w/5-w/2+w/12).filter(v=>v<w/2-1).map((v,i)=>P(`M${n(v)} -1.8 q${n(w/11)} 1.8 0 3.6 h${n(w/12)} q${n(w/11)} -1.8 0 -3.6z`,['#FFD45E','#7CC8F4','#8FDC9A'][i%3])).join('')+`<path d="${starP(0,0,2.6,1.3,5)}" fill="#FFE07A" stroke="#F2A93B" stroke-width=".5" stroke-linejoin="round"/>`}</g>`;
const wristItem34=()=>{const g=uid('wr');let d=shd(50,88,30,4,.14);const N=30,cx=50,cy=47,rx=33,ry=24;const cols=['#FF8FB0','#FFD45E','#7CC8F4','#8FDC9A'];
 // 後半圈
 const seg=(i,f)=>{const a=(i/N)*2*Math.PI,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);const t=Math.atan2(ry*Math.cos(a),-rx*Math.sin(a))/D2R;return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(t)})">${E(0,0,5.2,f?4.6:3.6,cols[i%4],` transform="rotate(${i%2?28:-28})"`)+(f?hi(-1,-1.6,1.9,.8,.55,i%2?28:-28):'')}</g>`};
 for(let i=N/2;i<N;i++)d+=`<g opacity=".86">${seg(i,0)}</g>`;for(let i=0;i<=N/2;i++)d+=seg(i,1);
 // 流蘇、星星墜子
 d+=SL('M84 50 Q92 58 89 68 M84 51 Q87 62 82 72','#FF8FB0',2.6)+SL('M89 68 l-2 6 M89 68 l1 6.4 M89 68 l4 5 M82 72 l-3 5 M82 72 l.4 6 M82 72 l3.4 5','#FFD45E',1.6)+C(89,67.4,2.2,'#7CC8F4')+C(82,71.4,2.2,'#8FDC9A');
 d+=`<path d="${starP(50,73,10.5,5.4,5)}" fill="#FFD84E" stroke="#F2A93B" stroke-width="2.4" stroke-linejoin="round"/>`+hi(46.6,69.4,2.6,1.3,.7,-26)+C(47.4,73.4,.95,'#8A5A2A')+C(52.6,73.4,.95,'#8A5A2A')+SL('M48.6 75.8 q1.4 1.3 2.8 0','#8A5A2A',.8);return d};
const S73X={DRESS:S73DRESS,BOY:S73BOY,DRESS_NAME:{team33:'星星班隊服',b_team33:'星星班隊服',apron75:'義賣小圍裙',b_apron75:'義賣小圍裙'},PROP_NAME:{wrist33:'友誼手環'},PAT:S73PAT,JK:S73JK,BOOT:S73BOOT,BJ:S73BJ,BS:S73BS,
 wrist:{girl:()=>wristBand34(84.2,109.4,9.4,-6),boy:()=>wristBand34(85.2,117,9.4,-4),friend:(x,y,w,r)=>wristBand34(x,y,w||8,r||0)},ICON:{get wrist33(){return svgW('0 0 100 100',wristItem34())}},
 hook:function(){const Ev=G.__ev;if(typeof Ev!=='function')return false;
  try{const S51=G.S51;if(S51){if(typeof S51.hook==='function')S51.hook(true);['PAT','JK','BOOT','BJ','BS'].forEach(k=>{if(!S51[k])S51[k]={}});Object.assign(S51.PAT,S73PAT);Object.assign(S51.JK,S73JK);Object.assign(S51.BOOT,S73BOOT);Object.assign(S51.BJ,S73BJ);Object.assign(S51.BS,S73BS)}}catch(e){console.log('s73 tables',e)}
  try{const DR=Ev('DRESS'),BF=Ev('BFIT');Object.keys(S73DRESS).forEach(k=>{DR[k]=Object.assign({},S73DRESS[k])});Object.keys(S73BOY).forEach(k=>{BF[k]=Object.assign({},S73BOY[k])})}catch(e){console.log('s73 reg',e)}
  if(!S73X.__hat){S73X.__hat=1;try{Ev('princess=window.S73.wrapPrincess(princess);boySVG=window.S73.wrapBoy(boySVG)');if(G.RIG&&G.RIG.girl){G.RIG.girl=S73X.wrapPrincess(G.RIG.girl);if(G.RIG.boy)G.RIG.boy=S73X.wrapBoy(G.RIG.boy)}}catch(e){console.log('s73 hat',e)}}
  return true}};

/* ---- e_wear33b：第十三季商店的衣服和頭飾
 *   raincoat33／b_raincoat33 春天小雨衣（鵝黃雨衣、小鬱金香、水藍雨鞋）、bookworm33／b_bookworm33 小書蟲吊帶裝（藍綠吊帶裝、條紋上衣、胸前一隻戴眼鏡的小書蟲、口袋插一本書）
 *   bow33 亮亮愛心髮夾（王子版 b_heart33 愛心徽章）、knit33 毛球毛線帽（公主王子都能戴） ---- */
const RC={c:'#FFD95E',c2:'#EFB62E',l:'#FFF0B0',bl:'#7CC8F0',b2:'#4E9FD4',pk:'#FF8FA8',gr:'#6CC27A',wt:'#FFFFFF'};
const BW={c:'#5BA7A0',c2:'#3E837E',l:'#9AD4CC',st:'#FFF6E2',s2:'#FF9F7A',wm:'#8ED26A',wd:'#5FAE4A',bk:'#FF7F98',ye:'#FFD45E'};
const tulip34=(x,y,k,c)=>T(x,y,k,SL('M0 0 V9',RC.gr,1.7)+E(-2.6,6,2.8,1.1,RC.gr,' transform="rotate(34 -2.6 6)"')+P('M-3.6 -5 Q-2 -3.2 -1.2 -5.4 L0 -6.4 L1.2 -5.4 Q2 -3.2 3.6 -5 Q4.4 1.6 0 1.8 Q-4.4 1.6 -3.6 -5Z',c));
const worm34=(x,y,k)=>T(x,y,k,[[8,3,3],[4.6,1.4,3.3],[.8,2.4,3.5]].map(([a,b,r])=>C(a,b,r,BW.wd)+C(a-.3,b-.4,r*.86,BW.wm)).join('')+C(-4,-1,4.8,BW.wm)+C(-5.6,-1.6,1.9,'#FFFFFF')+C(-2,-1.6,1.9,'#FFFFFF')+C(-5.4,-1.5,.95,'#2A2A3A')+C(-1.8,-1.5,.95,'#2A2A3A')+C(-5.6,-1.6,1.9,'none',' stroke="#7A5A42" stroke-width=".6"')+C(-2,-1.6,1.9,'none',' stroke="#7A5A42" stroke-width=".6"')+SL('M-5 1.6 q1.2 1 2.4 0',BW.wd,.7)+SL('M-5.4 -5 l-1 -2.4 M-2.4 -5.4 l.8 -2.4',BW.wd,.7)+C(-6.5,-7.6,.8,BW.ye)+C(-1.5,-8,.8,BW.ye));
Object.assign(S73DRESS,{
 raincoat33:{shape:'short',c:RC.c,l:RC.l,dk:RC.c2,pat:'s73rain',pc:RC.wt,idol:{s51:'raincoat33',sl:RC.c,se:RC.c2,sh:RC.bl}},
 bookworm33:{shape:'short',c:BW.c,l:BW.l,dk:BW.c2,pat:'s73book',pc:BW.st,idol:{s51:'bookworm33',sl:BW.st,se:'#E6D4B4',sh:BW.s2}}});
Object.assign(S73BOY,{
 b_raincoat33:{n:'春天小雨衣',k:'jacket',c:RC.c,l:RC.l,p:'#6F8FD0',s:RC.bl,s51:{t:'raincoat33'}},
 b_bookworm33:{n:'小書蟲吊帶裝',k:'jacket',c:BW.st,l:'#FFFFFF',p:BW.c,s:BW.s2,s51:{t:'bookworm33'}}});
S73BOY.raincoat33=Object.assign({},S73BOY.b_raincoat33);S73BOY.bookworm33=Object.assign({},S73BOY.b_bookworm33);
Object.assign(S73PAT,{
 s73rain:(x,y,c,i)=>{if(i!==0)return '';return SL('M60 105 V136',RC.c2,1.3,' opacity=".7"')+[112,122].map(yy=>C(62.6,yy,1.5,RC.wt)).join('')+tulip34(43.6,120,1.05,RC.pk)+tulip34(77,120,1.05,'#FF9F5A')+tulip34(51.6,123,.8,'#B79AF2')+SL('M31.4 131 Q60 139.6 88.6 131',RC.bl,3)+SL('M32 128.2 Q60 136.4 88 128.2',RC.wt,1.2)+SL('M41 109 Q38.6 118 38 126','#FFFFFF',1.4,' opacity=".6"')},
 s73book:(x,y,c,i)=>{if(i!==0)return '';return SL('M31.6 131 Q60 139.4 88.4 131',BW.l,2)+SL('M33 127.8 Q60 135.6 87 127.8',BW.st,1.1,' stroke-dasharray="2.4 2"')+R(40.6,111,13,13,BW.l,2.4)+SL('M40.6 113.6 h13',BW.c2,.9)+R(42.6,104.6,8.6,9,BW.bk,1)+R(43.6,105.6,6.6,2,'#FFFFFF',.6,' opacity=".85"')+R(40.6,113.4,13,10.6,BW.l,2.4)+P(star5(47.2,118.8,3),BW.ye)+R(66.6,111,13,13,BW.l,2.4)+SL('M66.6 113.6 h13',BW.c2,.9)+P(heart34(73.2,118.4,3),BW.bk)}});
Object.assign(S73JK,{
 raincoat33:(g,D,J)=>{let o=puff34(RC.c,RC.c2)+sleeve34(RC.c,RC.c2,RC.bl);
  o+=P('M42 80 Q36 72 47 71.4 Q60 77.6 73 71.4 Q84 72 78 80 Q70 86.6 60 84.6 Q50 86.6 42 80Z',RC.c2)+P('M43.6 79 Q39 73.6 47.6 72.8 Q60 79 72.4 72.8 Q81 73.6 76.4 79 Q69 84 60 82.4 Q51 84 43.6 79Z',RC.l);   // 垂在背後的帽子
  o+=P('M44.6 80 Q60 85 75.4 80 Q78 91 76 104 H44 Q42 91 44.6 80Z',RC.c)+SL('M60 83 V104',RC.c2,1.3)+[88.6,96.4].map(y=>C(62.6,y,1.7,RC.wt)+C(62.6,y,.6,RC.b2)).join('')+SL('M46.4 85 L46 102','#FFFFFF',1.6,' opacity=".6"')+P(heart34(69.6,91.6,3),RC.pk);
  return o+SL('M44.2 103.4 H75.8',RC.c2,1.4)},
 bookworm33:(g,D,J)=>{let o=puff34(BW.st,'#E8D6B4')+sleeve34(BW.st,'#E8D6B4',BW.s2);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',BW.st)+SL('M44.4 84 Q60 87.6 75.6 84 M43.8 90 H76.2 M43.8 96 H76.2',BW.s2,1.5,' opacity=".85"')+P('M51 77.4 Q60 84.4 69 77.4 L67 76.4 Q60 81 53 76.4Z',BW.s2);
  o+=SL('M51.6 79 L52 88 M68.4 79 L68 88',BW.c,3)+P('M49.4 86 H70.6 L73 104 H47Z',BW.c)+SL('M49.8 87.2 H70.2',BW.l,1.5)+C(52,88.4,1.4,BW.ye)+C(68,88.4,1.4,BW.ye)+worm34(59.4,97,1.02);
  return o+R(43.8,102,32.4,3,BW.c2,1.4)}});
const rainBoot34=(c,c2)=>J=>{const fy=166;return [52,66].map(x=>P(`M${x-5.2} ${fy-15} H${x+5} V${fy-3.4} H${x+7} Q${x+10} ${fy-3} ${x+9.8} ${fy+.8} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.8} Q${x-6} ${fy+3.2} ${x-5.6} ${fy}Z`,c)+R(x-6,fy-16.6,11.8,3.4,'#FFFFFF',1.7)+R(x-5.6,fy+1.2,15.4,2,c2,1)+hi(x-2.6,fy-7,1,4,.55)+P(heart34(x+1.4,fy-7,1.7),'#FFFFFF')).join('')};
Object.assign(S73BOOT,{raincoat33:rainBoot34(RC.bl,RC.b2),bookworm33:shoe34(BW.s2,'#FFFFFF')});
Object.assign(S73BJ,{
 raincoat33:(g,F,J)=>torso34('#FFE27A',RC.c2)+P('M38.8 118 Q36.6 128 38.4 137 Q60 142.6 81.6 137 Q83.4 128 81.2 118Z',RC.c)+P('M44 80 Q38 73 48.6 72.6 Q60 80 71.4 72.6 Q82 73 76 80 Q69 86 60 84.4 Q51 86 44 80Z',RC.c2)+P('M45.6 79 Q41 74.4 49 74 Q60 81 71 74 Q79 74.4 74.4 79 Q68 83.8 60 82.2 Q52 83.8 45.6 79Z',RC.l)+SL('M60 84 V139',RC.c2,1.5)+[92,104,116,128].map(y=>C(63,y,2,RC.wt)+C(63,y,.7,RC.b2)).join('')+
  tulip34(47,121,1.25,RC.pk)+tulip34(74.6,121,1.25,'#FF9F5A')+P(heart34(71,96,3.6),RC.pk)+SL('M38.6 136.4 Q60 142 81.4 136.4',RC.bl,2.6)+SL('M44 84 L42.6 114','#FFFFFF',1.8,' opacity=".6"')+[43.4,61.2].map(x=>R(x-1,148,17.6,3.4,'#FFFFFF',1.7)+P(heart34(x+7.4,157,2.4),'#FFFFFF')+R(x-.6,162.4,17.4,2,RC.b2,1)).join(''),
 bookworm33:(g,F,J)=>torso34('#FFFAEE','#F2E2C2')+SL('M42.6 86 Q60 90 77.4 86 M41.6 93 Q60 97 78.4 93 M41 100 H79',BW.s2,1.7,' opacity=".85"')+P('M51 76.4 Q60 84 69 76.4 L67 75.4 Q60 80.6 53 75.4Z',BW.s2)+SL('M50.6 78.4 L49.6 92 M69.4 78.4 L70.4 92',BW.c,3.4)+P('M47.4 90 H72.6 L75 108 L80.4 121 Q60 126.6 39.6 121 L45 108Z',BW.c)+SL('M47.8 91.4 H72.2',BW.l,1.7)+C(50,93.2,1.6,BW.ye)+C(70,93.2,1.6,BW.ye)+worm34(59.2,104,1.24)+SL('M40 120.6 Q60 126 80 120.6',BW.c2,1.6)+
  R(43.6,128,12,13,BW.l,2.4)+R(45.4,122,8.4,8,BW.bk,1)+R(43.6,130,12,11,BW.l,2.4)+P(star5(49.6,136,3),BW.ye)+R(43.4,148.4,13.6,3,BW.l,1.4)+R(63.4,148.4,13.6,3,BW.l,1.4)+bshoe34('#FFFFFF','#FFFFFF')});
Object.assign(S73BS,{raincoat33:J=>cuffB34(RC.bl),bookworm33:J=>cuffB34(BW.s2)});
Object.assign(S73X.DRESS_NAME,{raincoat33:'春天小雨衣',b_raincoat33:'春天小雨衣',bookworm33:'小書蟲吊帶裝',b_bookworm33:'小書蟲吊帶裝'});
// 頭飾（公主 120×172；王子往下 3）
const KN={c:'#FF9A8A',c2:'#E8705E',l:'#FFC8BC',w:'#FFF6EC',w2:'#EADCCB'};
const knitCap34=(x0=0)=>{const g=uid('kn');return `<defs>${rg(g,[[0,KN.l],[.55,KN.c],[1,KN.c2]],.4,.3,.8)}</defs>`+P('M34.6 34 Q32.4 6.6 60 6 Q87.6 6.6 85.4 34 Q60 25 34.6 34Z',`url(#${g})`)+SL('M41 29 Q41 14 53 7.8 M50.6 26.6 Q51 13 58 6.6 M69.4 26.6 Q69 13 62 6.6 M79 29 Q79 14 67 7.8',KN.c2,1.2,' opacity=".5"')+SL('M37.4 22 q3 -4 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t4 0',KN.w,2,' opacity=".95"')+
 P('M32.6 33 Q60 22.4 87.4 33 Q89.4 36 88 40.4 Q60 30.6 32 40.4 Q30.6 36 32.6 33Z',KN.w)+[36,42,48,54,60,66,72,78,84].map(x=>{const y=n(32.6-Math.pow((x-60)/27.4,2)*-3.6-1.6+Math.abs(x-60)*.05);return SL(`M${x} ${y} l${n((x-60)*.03)} 6`,KN.w2,1.2)}).join('')+
 C(60,4.4,7,KN.w2)+C(60,4,6.4,KN.w)+[[56,2],[63,.4],[61,7],[55.6,6.4],[65,5]].map(([x,y])=>SL(`M${x} ${y} q1 -1.4 2 0`,KN.w2,.9)).join('')+P(heart34(60,33.4,2.8),'#FF6F8E')};
const clipH34=()=>`<g transform="translate(86 25) rotate(-20)">${R(-11,-1.6,22,3.6,'#FFB3C4',1.8)+P(heart34(-4.4,-.6,5.4),'#FF6F8E')+hi(-6.6,-2.8,1.3,.8,.8,-30)+P(heart34(5.6,.4,4.2),'#FFC23D')+hi(4,-1.2,1,.6,.8,-30)}</g>`+[[97,17,2.6],[77,13.4,2]].map(([x,y,r])=>P(starP(x,y,r,r*.36,4),'#FFFFFF')).join('');
const HAT34={knit33:(dy,boy)=>`<g class="s73hat" transform="translate(0 ${dy})">${knitCap34()}</g>`,
 bow33:(dy,boy)=>boy?`<g class="s73hat" transform="translate(0 ${dy})">${C(71,92,6.4,'#FFFFFF')+C(71,92,6.4,'none',' stroke="#FFC23D" stroke-width="1.5"')+P(heart34(71,92.4,4),'#FF6F8E')+hi(69.4,90.4,1,.6,.8,-30)}</g>`:`<g class="s73hat" transform="translate(0 ${dy})">${clipH34()}</g>`};
S73X.HAT=HAT34;S73X.HEAD={knit33:{c:KN.c,name:'毛球毛線帽'},bow33:{c:'#FF6F8E',name:'亮亮愛心髮夾'},b_heart33:{c:'#FF6F8E',name:'愛心徽章'}};
const insTop34=(s,add)=>{s=String(s);let i=s.lastIndexOf('</g>');const secs=s.match(/data-rs="([a-z]+)"/g);if(secs&&secs[secs.length-1]==='data-rs="head"')i=s.lastIndexOf('</g>',i-1);return i>0?s.slice(0,i)+add+s.slice(i):s};
const HSEL34=(L,boy)=>{if(!L)return [];const o=[];if(L.head==='knit33')o.push('knit33');if(!boy&&L.clip==='bow33')o.push('bow33');if(boy&&(L.clip==='b_heart33'||L.neck==='b_heart33'||L.clip==='bow33'))o.push('bow33');return o};
// 王子戴毛線帽：先照「沒戴東西」畫頭髮，再把帽子蓋上去；衣服最下面的漸層換成乾淨的陰影
const CLEAN34={b_raincoat33:RC.c2,raincoat33:RC.c2,b_bookworm33:'#E6D2AC',bookworm33:'#E6D2AC'};
const clean34=(s,L)=>{const c=L&&CLEAN34[L.dress];if(!c)return s;const m=String(s).match(/<linearGradient id="[^"]*t"[^>]*>\s*<stop offset="0" stop-color="[^"]*"\/>\s*<stop offset="1" stop-color="(#[0-9a-fA-F]{6})"/);return m?s.split(m[1]).join(c):s};
const bare34=a=>{const A2=[...a],L=a[0];if(L&&L.head==='knit33')A2[0]=Object.assign({},L,{head:''});return A2};
S73X.wrapPrincess=fn=>function(L){const s=fn.apply(this,bare34(arguments)),k=HSEL34(L,false);return k.length?insTop34(s,k.map(x=>HAT34[x](0,false)).join('')):s};
S73X.wrapBoy=fn=>function(L){const s=clean34(fn.apply(this,bare34(arguments)),L),k=HSEL34(L,true);return k.length?insTop34(s,k.map(x=>HAT34[x](3,true)).join('')):s};

/* ---- f_piece33：愛心拼圖五片（黃 打招呼 71、藍 和好 72、綠 加油 73、紫 說實話 74、紅 幫忙 75）
 *   五片用同一條線互相咬合，拼起來剛好是一顆愛心；每片上面一個小圖（不印字）。piece(n)＝單獨一片（置中放大）、heart([1,2])＝拼到一半（還沒有的是虛線）、heart([1,2,3,4,5])＝拼好 ---- */
const HT='M50 91 C32 78 6 58 6 33 C6 17 18 8 30 8 C40 8 47 14 50 22 C53 14 60 8 70 8 C82 8 94 17 94 33 C94 58 68 78 50 91Z';
// 共用的邊（小圓凸出來卡進隔壁那片）：中線 x=50、上橫線 y=43、下橫線 y=68
const TAB={mid:'L50 24 C50 27.4 57.4 23.6 57.4 29.4 C57.4 35.2 50 31.4 50 34.8 L50 43',midR:'L50 34.8 C50 31.4 57.4 35.2 57.4 29.4 C57.4 23.6 50 27.4 50 24 L50 0',
 lh:'L31 43 C27.6 43 31.4 50.4 25.6 50.4 C19.8 50.4 23.6 43 20.2 43 L-4 43',lhR:'L20.2 43 C23.6 43 19.8 50.4 25.6 50.4 C31.4 50.4 27.6 43 31 43 L50 43',
 rh:'L69 43 C72.4 43 68.6 35.6 74.4 35.6 C80.2 35.6 76.4 43 79.8 43 L104 43',rhR:'L79.8 43 C76.4 43 80.2 35.6 74.4 35.6 C68.6 35.6 72.4 43 69 43 L50 43',
 low:'L50 50.2 C50 53.6 42.6 49.8 42.6 55.6 C42.6 61.4 50 57.6 50 61 L50 68',lowR:'L50 61 C50 57.6 42.6 61.4 42.6 55.6 C42.6 49.8 50 53.6 50 50.2 L50 43',
 bt:'L42.4 68 C40 68 42.6 73.2 38.6 73.2 C34.6 73.2 37.2 68 34.8 68 L-4 68',btR:'L34.8 68 C37.2 68 34.6 73.2 38.6 73.2 C42.6 73.2 40 68 42.4 68 L104 68'};
const PCD={1:`M-4 0 L50 0 ${TAB.mid} ${TAB.lh}Z`,2:`M104 0 L104 43 ${TAB.rhR} ${TAB.midR}Z`,3:`M-4 43 ${TAB.lhR} ${TAB.low} ${TAB.bt}Z`,4:`M104 43 L104 68 L50 68 ${TAB.lowR} ${TAB.rh}Z`,5:`M-4 68 ${TAB.btR} L104 104 L-4 104Z`};
const PCC={1:['#FFD23F','#F5B21E','#FFE98F'],2:['#6DBBF5','#3E93DC','#B4DEFF'],3:['#7BD27C','#46AC58','#BDEEB6'],4:['#B79AF2','#8D6BD8','#DCCBFF'],5:['#FF7F86','#E4505F','#FFC0C0']};
const PCN={1:'打招呼',2:'和好',3:'加油',4:'說實話',5:'幫忙'};
// 每片的小圖（白色圓圓的圖案）
const w34='#FFFFFF',hand34=(x,y,k,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${R(-4.6,-1,9.2,9,w34,4)+[[-3.6,-5.6,-8],[-1.2,-7.4,-2],[1.4,-7.2,4],[3.8,-5.2,10]].map(([a,b,r])=>`<rect x="${n(a-1.1)}" y="${n(b)}" width="2.3" height="8" rx="1.15" fill="${w34}" transform="rotate(${r} ${a} ${b+6})"/>`).join('')+`<rect x="-7.4" y="-.6" width="2.6" height="7" rx="1.3" fill="${w34}" transform="rotate(-46 -5 4)"/>`}</g>`;
const PCI={
 1:c=>hand34(27.6,27,1.16,-10)+SL('M37.6 16.4 q3 2.6 2.8 6.6 M40.8 13.2 q4.4 3.8 4 9.6',w34,1.7),
 2:c=>P(heart34(68.6,23.6,6.4),w34)+P(heart34(78.4,28,6.4),w34)+P(heart34(78.4,28,4.4),c[1],' opacity=".55"')+P(heart34(68.6,23.6,4.4),c[1],' opacity=".35"'),
 3:c=>[-1,1].map(m=>`<g transform="translate(${n(30.4+m*5.6)} ${n(59.4)}) rotate(${m*20})">${[0,45,90,135,180,225,270,315].map(a=>C(3.2*Math.cos(a*D2R),-3+3.2*Math.sin(a*D2R),1.9,w34)).join('')+C(0,-3,3,w34)+SL('M0 1.6 V6.2',w34,1.7)}</g>`).join(''),
 4:c=>P('M58.4 48.6 H76.8 Q79.4 48.6 79.4 51.2 V57 Q79.4 59.6 76.8 59.6 H67.4 L62.4 63.8 L63.2 59.6 H58.4 Q55.8 59.6 55.8 57 V51.2 Q55.8 48.6 58.4 48.6Z',w34)+SL('M61.8 53 v.8 M73.4 53 v.8',c[1],2)+SL('M63.8 55 Q67.6 58.4 71.4 55',c[1],1.5),
 5:c=>P(heart34(53,73.6,3.3),w34)+`<g transform="rotate(24 43 77.6)">${R(40.2,74.6,4,6.4,c[2],1.2)}</g>`+P('M44.6 75.8 Q47.4 75.4 49.6 77.4 L51.2 78.8 H56 Q57.8 79.2 57.4 80.8 Q57 82 55.4 82 H52 Q55 83 57.4 81.8 L61 78.4 Q62.8 77.4 63.4 78.8 Q63.8 80 62.8 81 L57.6 85.6 Q55.4 87.2 52.4 86.8 Q48 86 45.2 82.8 L43 80.4Z',w34)+SL('M51.4 82 H55.4 Q57 82 57.4 80.8',c[1],.7,' opacity=".6"')};
const pieceG34=(k,o={})=>{const c=PCC[k],g=uid('pc');return `<g class="a34pc a34pc${k}"><defs><clipPath id="${g}h"><path d="${HT}"/></clipPath><clipPath id="${g}p"><path d="${PCD[k]}"/></clipPath>${rg(g+'f',[[0,c[2]],[.45,c[0]],[1,c[1]]],k%2?.36:.5,.3,.95)}</defs><g clip-path="url(#${g}h)"><g clip-path="url(#${g}p)"><rect x="-6" y="-6" width="112" height="112" fill="url(#${g}f)"/><path d="${HT}" fill="none" stroke="${c[1]}" stroke-width="3.4" opacity=".55"/><path d="${PCD[k]}" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity=".9"/>${k===1?hi(20.6,20,7,3.2,.5,-38):k===2?hi(64.6,14.6,6,2.4,.5,-22):''}</g></g>${PCI[k](c)}</g>`};
const PBOX={1:'2 4 60 50',2:'46 4 52 44',3:'8 39 46 36',4:'40 33 54 38',5:'22 64 56 30'};
const pieceSVG34=k=>{if(!PCD[k])return '';const [x,y,w,h]=PBOX[k].split(' ').map(Number),m=Math.max(w,h)+4;return svgW(`${n(x+w/2-m/2)} ${n(y+h/2-m/2)} ${n(m)} ${n(m)}`,`<g style="filter:drop-shadow(0 1.4px 0 rgba(70,40,90,.28))">${pieceG34(k)}</g>`,'a34piece')};
const heartSVG34=(got,o={})=>{got=got||[];const all=[1,2,3,4,5].every(k=>got.includes(k));let d='';
 d+=`<path d="${HT}" fill="#FFF8EE" stroke="${all?'#FFFFFF':'#E8D6F2'}" stroke-width="${all?5:3}" stroke-linejoin="round"/>`;
 if(!all){const g=uid('hh');d+=`<defs><clipPath id="${g}"><path d="${HT}"/></clipPath></defs><g clip-path="url(#${g})">${[1,2,3,4,5].filter(k=>!got.includes(k)).map(k=>`<path d="${PCD[k]}" fill="${mixc(PCC[k][0],'#FFFFFF',.78)}" stroke="#C9B4DC" stroke-width="1.2" stroke-dasharray="3 2.4"/>`).join('')}</g><path d="${HT}" fill="none" stroke="#C9B4DC" stroke-width="1.4" stroke-dasharray="3 2.4"/>`}
 d+=got.map(k=>pieceG34(k)).join('');if(all)d+=hi(19,18,8,3.4,.4,-40)+[[4,6,3.4],[96,8,3],[93,72,3.4],[10,76,2.8]].map(([x,y,r],i)=>`<g${A('rd4tw',-i*.7,2.6)}>${P(star5(x,y,r),'#FFD84E')}</g>`).join('');
 return svgW('-3 0 106 98',d,'a34heart')};

/* ---- g_card33：第十三季圖卡 ART33.card(詞)（給 A33；圖裡都沒有字）
 *   詞：好朋友 打招呼 新朋友 對不起 沒關係 和好了 加油 拍拍手 你好棒 大家加油 說實話 勇敢 說到做到 幫忙 謝謝你 我來幫你；英文：jam van vet win zip mix。
 *   每一張一眼看得出不一樣：主角不同、背景顏色不同、旁邊的東西不同。 ---- */
const nest34=(s,x,y,w,h)=>{const m=/viewBox="([^"]+)"/.exec(s||'');if(!m)return '';return `<svg x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h||w)}" viewBox="${m[1]}" overflow="visible">${s.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`};
const fr34=(id,o,x,y,w)=>`<svg x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w)}" viewBox="0 0 100 100" overflow="visible">${FR33[id]((o&&o.pose)||'stand',o||{})}</svg>`;
const rb34=(k,p,x,y,w)=>{let s='';try{s=(k!=='hippo43'&&G.roundBody&&G.roundBody(k,p||'stand'))||(G.G25BODY&&G.G25BODY[k]&&G.G25BODY[k](p||'stand'))||''}catch(e){}return s?nest34(s,x,y,w,w):''};
// 說話泡泡
const bub34=(x,y,w,h,inn,tx,ty)=>P(`M${n(x-w*.22)} ${n(y+h*.6)} L${n(tx)} ${n(ty)} L${n(x+w*.1)} ${n(y+h*.8)}Z`,'#FFFFFF')+E(x,y,w,h,'#FFFFFF')+inn;
const tick34=(x,y,k,c='#3FB873')=>SL(`M${n(x-8*k)} ${n(y)} L${n(x-2*k)} ${n(y+7*k)} L${n(x+10*k)} ${n(y-8*k)}`,c,4.6*k);
const ht34=(x,y,r,c='#FF6F8E')=>P(heart34(x,y,r),c)+hi(x-r*.5,y-r*.42,r*.24,r*.16,.7,-30);
const pom34=(x,y,c,k=1)=>T(x,y,k,Array.from({length:12},(_,i)=>`<ellipse cx="0" cy="-5.4" rx="1.9" ry="4.6" fill="${i%2?lt(c,.35):c}" transform="rotate(${i*30})"/>`).join('')+C(0,0,3.4,c));
const flagS34=(x,y,c,m=1)=>`<g transform="translate(${x} ${y}) scale(${m} 1)">${SL('M0 0 V-26','#C08A54',2.4)+P('M1 -26 Q8 -30 14 -26 T22 -27 V-13 Q15 -10 9 -13 T1 -13Z',c)+hi(7,-23,3,1.1,.45)}</g>`;
const spark34=(L,c='#FFB02E')=>L.map(([a,b,x,y])=>SL(`M${a} ${b} L${x} ${y}`,c,2.8)).join('');
const st34=(x,y,r,c='#FFC93D')=>`<path d="${starP(x,y,r,r*.5,5)}" fill="${c}" stroke="${c}" stroke-width="${n(r*.28)}" stroke-linejoin="round"/>`;
// 有背景的小圖（圓角方塊；地板一片）
const scene34=(a,b,fl,s)=>{const g=uid('cg');return svgW('0 0 100 100',`<defs>${lg(g,[[0,a],[1,b]])}<clipPath id="${g}c"><rect x="2" y="2" width="96" height="96" rx="20"/></clipPath></defs><g clip-path="url(#${g}c)">${R(2,2,96,96,`url(#${g})`)+P('M0 80 Q50 73 100 80 V100 H0Z',fl)}${s}</g>`,'a34card')};
const disc34=(c,s)=>svgW('0 0 100 100',C(50,50,48,c)+s,'a34card');
const bigHand34=(x,y,k,rot,c,c2)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${P('M-9 20 V2 Q-14 -2 -13 -7 Q-10 -9 -7 -4 L-5 -1 V-17 Q-5 -20 -2.6 -20 Q-.2 -20 -.2 -17 V-20 Q-.2 -23 2.2 -23 Q4.6 -23 4.6 -20 V-17 Q4.8 -19.6 7 -19.4 Q9.2 -19 9.2 -16.4 V-12 Q9.6 -14 11.4 -13.6 Q13.4 -13 13.2 -10.6 V6 Q13 14 8 20Z',c)+SL('M-.2 -17 V-5 M4.6 -17 V-5 M9.2 -12 V-4',c2,1.1)+R(-10,17,19.4,9,'#6FB4F5',3)+R(-10,17,19.4,3,'#A8D4FF',1.5)}</g>`;
const CARD33={
 '好朋友':()=>scene34('#FFE3EC','#FFF4F0','#FFC9D8',ht34(50,15,8)+ht34(30,20,3.6,'#FFA3B8')+ht34(70,20,3.6,'#FFA3B8')+fr34('donkey71',{pose:'happy'},-3,27,66)+fr34('rhino72',{pose:'happy'},37,27,66)),
 '打招呼':()=>scene34('#FFF0B8','#FFF9E2','#FFD98A',fr34('cheetah73',{pose:'wave'},-4,18,80)+bub34(73,22,21,16,`<g transform="translate(73 23) scale(.62)">${bigHand34(0,2,1,10,'#FFD0A8','#E8A878').replace(/<rect[^>]*>/g,'')}</g>`+SL('M87.4 13 q3 3 2.6 8',"#FFB02E",1.8),58,46)),
 '新朋友':()=>scene34('#DDEFFF','#F2F9FF','#BFDDF5',R(44,12,48,72,'#B97F4C',7)+R(49,17,38,67,'#FFF3CF',4)+P('M49 17 L63 23 V88 L49 84Z','#D9A06A')+C(59.6,54,1.9,'#FFD24D')+fr34('donkey71',{pose:'stand',ear:'half'},38,28,62)+st34(20,22,7)+st34(33,12,4)+st34(12,40,4)+SL('M12 62 q8 -3 14 2 M10 72 q9 -3 16 2','#8FC0EA',2.2)),
 '對不起':()=>scene34('#DCE6FF','#F1F4FF','#BBCBF0',fr34('rhino72',{pose:'sad'},-6,22,76)+bub34(74,27,21,18,`<g transform="translate(74 28)">${P(heart34(0,0,8),'#FF9AAE')+`<g transform="rotate(-24)">${R(-7.4,-3,14.8,6,'#FFE2BE',3)+R(-2.4,-3,4.8,6,'#F6C894')+[-5.4,5.4].map(a=>C(a,0,.7,'#D9A06A')).join('')}</g>`}</g>`,55,51)),
 '沒關係':()=>scene34('#D6F4DA','#F0FBEE','#ACE0B2',fr34('donkey71',{pose:'stand',ear:'up'},-6,24,74)+bub34(73,27,21,18,C(73,27,12.6,'#FFD95A')+SL('M67.4 25.4 q2 -3 4 0 M74.6 25.4 q2 -3 4 0','#5A3A2A',1.8)+SL('M66.8 30 Q73 38 79.2 30','#5A3A2A',2)+cheek(65.4,30,2,.6)+cheek(80.6,30,2,.6),54,50)),
 '和好了':()=>scene34('#E8E0FF','#F8F4FF','#CDBEF2',[['#FF8FA8',33],['#FFD24D',28.6],['#7FD07A',24.2],['#7FB8F5',19.8]].map(([c,r])=>`<path d="M${n(50-r)} 42 A${r} ${r} 0 0 1 ${n(50+r)} 42" stroke="${c}" stroke-width="4.4" fill="none"/>`).join('')+fr34('rhino72',{pose:'stand'},-8,28,64)+fr34('donkey71',{pose:'stand'},44,28,64)+T(50,84,1.3,PROP34.block())+ht34(50,57,4.4)),
 '加油':()=>scene34('#FFE0C4','#FFF4E6','#FFC698',spark34([[12,18,19,24],[8,34,17,36],[88,18,81,24],[92,34,83,36]])+fr34('cheetah73',{pose:'happy'},8,16,84)+flagS34(26,58,'#FF6F8E',-1)+flagS34(74,58,'#5FB878')),
 '拍拍手':()=>scene34('#FFD9EA','#FFF1F7','#FFBAD6',spark34([[50,10,50,20],[28,14,34,23],[72,14,66,23],[14,28,23,33],[86,28,77,33]])+bigHand34(35,62,1.36,24,'#FFD0A8','#E8A878')+`<g transform="translate(100 0) scale(-1 1)">${bigHand34(35,62,1.36,24,'#FFDDBE','#E8B088').replace(/#6FB4F5/g,'#FF9F6A').replace(/#A8D4FF/g,'#FFC8A0')}</g>`),
 '你好棒':()=>scene34('#FFF0A8','#FFFBE4','#FFDD80',C(50,48,33,'#FFFFFF',' opacity=".55"')+`<g transform="translate(47 52) scale(1.5)">${R(-20,-6,9,22,'#6FB4F5',2.6)+P('M-12 -5 H-6 Q0 -10 1 -20 Q2 -25 6 -23 Q10 -20 7 -9 L6.6 -7 H15 Q19.4 -6.6 18.6 -2.6 Q21 -.4 18.6 2.6 Q20 5.6 17 7.8 Q17.6 11 14 13 Q13.4 16 9 16 H-4 Q-8 16 -12 13.4Z','#FFD0A8')+SL('M9 -2.4 H17.6 M9 2.8 H17.8 M9 8 H16.4','#E8A878',1)}</g>`+st34(19,20,7.4)+st34(82,18,8.4)+st34(86,66,5.4)+st34(14,64,5)),
 '大家加油':()=>scene34('#CDEBFF','#EFF9FF','#A6D8F5',flagS34(34,46,'#FF6F8E')+flagS34(66,46,'#FFC23D',-1)+fr34('donkey71',{pose:'happy'},-12,34,56)+fr34('parrot74',{pose:'happy'},56,34,56)+fr34('rhino72',{pose:'happy'},21,36,58)+pom34(11,57,'#FF8FA8',.9)+pom34(89,57,'#FFC23D',.9)),
 '說實話':()=>scene34('#EADFFF','#F9F5FF','#CFBDF2',fr34('parrot74',{pose:'talk'},-10,18,72)+bub34(70,26,24,18,ht34(62,27,6)+tick34(76,26,.82),50,42)+T(76,86,1,P('M-13 -13 L-7 -11 L-4 -14 L-1 -9 L-3 1 H-10Z','#E88A62')+P('M2 -8 L6 -12 L13 -11 L10 1 H1Z','#F6A47E')+P('M-16 1 l5 -4 l3 5Z M11 3 l3 -5 l4 5Z','#E88A62')+E(0,2,13,2.6,'#8A5A3C')+SL('M0 1 Q3 -10 10 -20','#5FAE5A',1.8)+[0,72,144,216,288].map(a=>C(11+3*Math.cos(a*D2R),-22+3*Math.sin(a*D2R),2.5,'#FFD84E')).join('')+C(11,-22,1.9,'#F29A3A'))),
 '勇敢':()=>scene34('#FFD6D0','#FFF1EC','#FFB3A8',spark34([[14,30,22,34],[86,30,78,34],[20,14,26,21],[80,14,74,21]],'#FFD24D')+P('M36 50 Q12 66 12 92 Q30 84 50 88 Q70 84 88 92 Q88 66 64 50Z','#E8505A')+SL('M32 58 Q18 72 17 86 M68 58 Q82 72 83 86','#FF9088',2.4)+(rb34('bunny','stand',12,10,78)||fr34('donkey71',{pose:'stand'},12,10,78))+P('M37 53.6 Q50 60 63 53.6 L61.6 57.6 Q50 63.4 38.4 57.6Z','#E8505A')+st34(50,59.6,4.6,'#FFE27A')),
 '說到做到':()=>scene34('#D2F2E2','#EFFBF5','#A4DDC2',R(54,10,36,34,'#FFFFFF',6)+R(54,10,36,8,'#5FC2A0',4)+[0,1,2,3,4,5].map(i=>R(58+(i%3)*10,22+Math.floor(i/3)*10.4,8,8.4,'#E8F7F0',2)+tick34(62+(i%3)*10,26.4+Math.floor(i/3)*10.4,.36)).join('')+fr34('cheetah73',{pose:'stand'},-10,22,72)+T(77,89,1.24,PROP34.pot())+T(52,58,1,P('M-10 -7 H6 L5 8 H-9Z','#6FB4F5')+SL('M-9 -4 Q-18 -2 -12 7','#4A8FD6',2.4)+SL('M6 2 L15 -5','#6FB4F5',3.6)+E(16,-5.6,3.6,2,'#4A8FD6',' transform="rotate(50 16 -5.6)"')+hi(-6,-3,1.4,3,.5))+SL('M71 56 q2 4 1 7 M75 58 q2 4 1 7 M70 64 q1 3 0 5','#6FC0F5',1.8)),
 '幫忙':()=>scene34('#FFE8C8','#FFF8EC','#F7CD96',fr34('rhino72',{pose:'stand'},-16,24,66)+fr34('donkey71',{pose:'stand'},52,24,66)+R(27,54,46,30,'#C98E56',4)+R(27,52,46,30,'#E6B47C',4)+R(45,52,10,30,'#F7DDB4')+SL('M27 60 H73','#C98E56',1.4)+hi(34,56,5,1.4,.5)+C(28,70,5,'#AEBFD6')+C(72,70,5,'#CDBDB0')+hi(27,68.6,1.3,.9,.5)+hi(71,68.6,1.3,.9,.5)),
 '謝謝你':()=>scene34('#FFDDE4','#FFF5F2','#FFC0CC',ht34(82,18,7)+ht34(68,10,4,'#FFA3B8')+ht34(90,36,3.6,'#FFA3B8')+fr34('parrot74',{pose:'stand'},-12,20,72)+`<g transform="translate(70 62) rotate(8)">${R(-20,-15,40,31,'#EFC2CE',4)+R(-20,-17,40,31,'#FFFDF6',4)+R(-17,-14,34,25,'none',3,' stroke="#FFB8C8" stroke-width="1.6" stroke-dasharray="3 2"')+ht34(0,-2,8)}</g>`),
 '我來幫你':()=>scene34('#D2EEFF','#F1FAFF','#A9D6EE',fr34('goat75',{pose:'stand'},28,2,92).replace(/$/,'')+['#FF8FA8','#FFD24D','#7FB8F5','#8FD88A','#C2A6F5'].map((c,i)=>{const y=68-i*7.6,x=62+(i%2?2:-1);return R(x,y,26,7,dk(c,.12),1.8)+R(x,y-.8,26,6.4,c,1.8)+R(x+2,y+1,22,2.2,'#FFFFFF',1,' opacity=".75"')}).join('')+C(63,72,3.4,GO.f)+C(87,72,3.4,GO.f)+fr34('donkey71',{pose:'happy'},-10,30,64)+spark34([[42,26,46,32],[52,20,53,28]],'#FFC24D')),
 jam:()=>disc34('#FFE6EA',shd(50,90,26,3)+R(26,36,48,50,'#FFD0D8',12)+P('M28 46 Q50 40 72 46 V74 Q72 84 62 84 H38 Q28 84 28 74Z','#F0506E')+[[36,54],[62,50],[42,78],[60,76],[66,64]].map(([x,y])=>C(x,y,1.2,'#FFD98A')).join('')+R(24,22,52,16,'#FFC23D',6)+[30,37,44,51,58,65].map(x=>R(x,24,3,12,'#F5A92A',1.4)).join('')+R(35,54,30,22,'#FFFDF4',6)+P('M50 73 C41 68 42 59 50 60.6 C58 59 59 68 50 73Z','#F0506E')+P('M46 60 L50 62.4 L54 60 L51.4 57.6 L50 59 L48.6 57.6Z','#5FB058')+hi(32.6,58,1.8,9,.6)),
 van:()=>disc34('#DFF0FF',shd(50,84,40,3)+P('M10 34 Q10 26 18 26 H62 Q72 26 78 39 L86 51 Q91 53 91 60 V74 H10Z','#6FB4F5')+P('M10 34 Q10 26 18 26 H62 Q68 26 72 31 H12Z','#A2D2FB')+P('M64 33 H66.6 Q70.6 33 74.4 40 L80 51 H64Z','#EAF7FF')+R(18,34,18,16,'#EAF7FF',3.4)+R(40,34,18,16,'#EAF7FF',3.4)+hi(23,39,3,1.4,.9,-30)+hi(45,39,3,1.4,.9,-30)+R(10,59,81,5,'#FFFFFF')+R(60,55,.9,18,'#4A8FD6')+R(54,66.4,5,1.6,'#FFFFFF',.8)+[[29,74],[72,74]].map(([x,y])=>C(x,y,10.4,'#4A4468')+C(x,y,5,'#D8DCEC')+C(x,y,1.8,'#8E94B0')).join('')+E(89,63,2.2,3,'#FFE27A')+R(8,68,5,5,'#FF7E7E',1.6)),
 vet:()=>disc34('#DDF6E8',(rb34('hippo43','stand',-8,10,76)||fr34('goat75',{pose:'stand'},-8,10,78))+R(48,74,48,6,'#FFFFFF',3)+R(48,78,48,4,'#BFE4D2',2)+R(54,82,4,12,'#9CCDB6')+R(86,82,4,12,'#9CCDB6')+(rb34('dog','stand',47,30,48)||'')+`<g transform="translate(64.6 41.6) rotate(-24)">${R(-4.4,-2.4,8.8,4.8,'#FFFFFF',2)+SL('M-1.4 0 H1.4 M0 -1.4 V1.4','#5FC2A0',1.1)}</g>`+ht34(80,20,5.4)),
 win:()=>disc34('#FFF3C4',shd(50,90,24,3)+P('M30 18 H70 V42 Q70 62 50 64 Q30 62 30 42Z','#FFC93D')+P('M30 18 H42 V60 Q30 56 30 42Z','#FFDC7A')+SL('M30 25 H18 Q18 45 34 48 M70 25 H82 Q82 45 66 48','#F0A52A',5)+R(28,14,44,7,'#FFDC7A',3.4)+R(45,62,10,11,'#F0A52A')+R(33,72,34,7,'#A27EE0',3)+R(29,78,42,10,'#8A6AC8',4)+st34(50,38,8.4,'#FFF6D2')+[['#FF8FA8',14,20,20],['#7FB8F5',86,14,-24],['#8FD88A',12,62,-30],['#FF8FA8',88,58,16],['#FFB02E',22,8,40]].map(([c,x,y,r])=>`<rect x="${x-3}" y="${y-1.6}" width="6" height="3.2" rx="1" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('')),
 zip:()=>disc34('#E6E0FF',P('M20 26 Q34 15 47 23 V90 H20 Q14 60 20 26Z','#7F9CF0')+P('M80 26 Q66 15 53 23 V90 H80 Q86 60 80 26Z','#7F9CF0')+SL('M24 34 Q20 58 24 82 M76 34 Q80 58 76 82','#A9BEFA',2.4)+P('M47 23 L50 50 L53 23Z','#FFF3D4')+R(46.4,49,7.2,41,'#5A6CC4')+Array.from({length:10},(_,i)=>R(i%2?50:46.6,51+i*3.9,3.6,2.5,'#FFE27A',.8)).join('')+[0,1,2,3,4].map(i=>R(45.6-i*.02+i*.6,26+i*4.4,3,2.4,'#FFE27A',.8)+R(51.8-i*.6,26+i*4.4,3,2.4,'#FFE27A',.8)).join('')+R(44.6,43,10.8,11,'#FFB02E',3.6)+hi(47.6,45.4,1.6,1,.7)+R(47,53,6,14,'#FFCF5A',3)+C(50,63,1.4,'#D98F1E')+SL('M66 40 V60 M62.4 56 L66 61 L69.6 56','#FFFFFF',2.6)),
 mix:()=>disc34('#FFEED0',shd(50,90,28,3)+SL('M60 54 L80 14','#C08A54',5.4)+E(81,12.4,4.6,6,'#D9A66E',' transform="rotate(26 81 12.4)"')+E(48,54,35,9.4,'#FFFFFF')+E(48,55,30,7.2,'#F6CB94')+SL('M34 55 q7 -5 14 0 t15 -1','#E0A05E',2.4)+[[38,53,'#FF8FA0'],[52,57,'#7FB8F5'],[62,53,'#FF8FA0']].map(([x,y,c])=>C(x,y,1.8,c)).join('')+P('M13 54 Q15 88 48 88 Q81 88 83 54 Q66 65 48 65 Q30 65 13 54Z','#6FC4E8')+P('M13 54 Q14 68 20 76 Q24 68 22 59Z','#A6DDF5')+[[32,75],[48,78],[64,75]].map(([x,y])=>C(x,y,3,'#FFFFFF',' opacity=".85"')).join('')+SL('M20 34 q-8 -10 4 -16 M23.6 15.4 l1.4 3.4 l-4 1.6 M92 42 q4 10 -6 14','#FFB02E',2.8))};
const card34=w=>{const k=String(w||'').trim(),f=CARD33[k]||CARD33[k.toLowerCase()];try{return f?f():''}catch(e){console.log('card33',k,e);return ''}};

/* ---- h_flag33：積木塔塔頂小旗子 15 面 ART33.item('tw33_star'…)（64×64，旗桿在 x=15.5、腳在 y=60，跟 A33 的退路圖同一個位置，換上去不用調） ---- */
const FCO33={71:['#FF9DB4','#EE6E8E'],72:['#7DBEF8','#4A92DC'],73:['#8AD886','#56B05A'],74:['#BC9CF7','#8F6BDC'],75:['#FFB56E','#EC8A3A']};
const FLG33={
 star:[71,()=>st34(0,0,8.4,'#FFE27A')+C(-2.6,-.6,.9,'#8A5A2A')+C(2.6,-.6,.9,'#8A5A2A')+SL('M-2 2.2 q2 1.8 4 0','#8A5A2A',1)],
 heart:[71,()=>P(heart34(0,0,9.4),'#FFFFFF')+P(heart34(0,.2,6),'#FF7F98')],
 sun:[71,()=>[...Array(8)].map((_,i)=>`<path d="M0 -8 V-11" stroke="#FFE27A" stroke-width="3" stroke-linecap="round" transform="rotate(${i*45})"/>`).join('')+C(0,0,6.6,'#FFE27A')+C(-2.2,-.8,.9,'#8A5A2A')+C(2.2,-.8,.9,'#8A5A2A')+SL('M-2 1.8 q2 1.8 4 0','#8A5A2A',1)],
 cloud:[72,()=>P('M-9.6 5.6 Q-14.4 4.6 -12.6 .2 Q-11.6 -3 -8 -2.6 Q-6.6 -8.8 -.4 -8 Q4 -7.6 5.4 -3.8 Q10.6 -4.6 11.6 0 Q12.4 5 7.6 5.6Z','#FFFFFF')+SL('M-7.6 3 Q0 5 7 3','#CFE4F8',1.4)+C(-2.6,-1.4,.9,'#5A78A8')+C(2.6,-1.4,.9,'#5A78A8')],
 moon:[72,()=>moonP(-1,0,8.6)+st34(6.4,-3.4,2.6,'#FFF0A6')+st34(3.4,4,1.7,'#FFF0A6')],
 bow:[72,()=>['#FF7F88','#FFD24D','#7FD07A','#B79AF2'].map((c,i)=>`<path d="M${n(-11+i*2.5)} 4.6 A${n(11-i*2.5)} ${n(11-i*2.5)} 0 0 1 ${n(11-i*2.5)} 4.6" stroke="${c}" stroke-width="2.6" fill="none"/>`).join('')+E(-10,6,4,2.4,'#FFFFFF')+E(10,6,4,2.4,'#FFFFFF')],
 leaf:[73,()=>P('M-8.4 8 Q-11 -8 9 -10 Q10.4 8 -8.4 8Z','#D8F7B8')+SL('M-9.6 9.6 Q-1 2 5.6 -5.6 M-3.4 3.6 V-2.4 M.8 -.6 H5.6','#5FA84E',1.4)],
 ball:[73,()=>C(0,0,9,'#FFFFFF')+P('M-9 0 A9 9 0 0 1 -3 -8.5 Q-1 0 -3 8.5 A9 9 0 0 1 -9 0Z','#FF8A6A')+P('M9 0 A9 9 0 0 0 3 -8.5 Q1 0 3 8.5 A9 9 0 0 0 9 0Z','#7DBEF8')+C(0,0,2,'#FFD24D')+hi(-3,-5,2.4,1.3,.7,-30)],
 crown:[73,()=>P('M-10 7.6 L-11 -5.6 L-5 .4 L0 -9 L5 .4 L11 -5.6 L10 7.6Z','#FFE27A')+R(-10,4.8,20,3.4,'#FFC23D',1)+C(-11,-6,1.6,'#FF7F98')+C(0,-9.4,1.8,'#FF7F98')+C(11,-6,1.6,'#FF7F98')+C(0,2,1.6,'#7DBEF8')],
 flower:[74,()=>[0,60,120,180,240,300].map(a=>`<circle cx="0" cy="-6" r="4" fill="#FFFFFF" transform="rotate(${a})"/>`).join('')+C(0,0,4,'#FFD24D')+C(-1.2,-.4,.6,'#8A5A2A')+C(1.2,-.4,.6,'#8A5A2A')],
 fish:[74,()=>P('M-5 0 L-12.4 -6 Q-10.4 0 -12.4 6Z','#FFC078')+E(1.6,0,9.4,6.4,'#FFDCA8')+SL('M-1 -5 q3 5 0 10 M2.4 -5.6 q3 5.6 0 11.2','#FFB060',1.3)+C(7,-1.4,1.2,'#3A3A6A')+hi(3,-3.4,2.4,1,.7)],
 bird:[74,()=>P('M-10.6 2.6 Q-6.4 -8.4 2.4 -7.6 Q9 -7 8.8 .4 Q6.6 8 -2.4 7.6 Q-8 7 -10.6 2.6Z','#FFFFFF')+P('M8.6 -2.4 L13 -.4 L8.6 1.4Z','#FFB02E')+C(5,-2.6,1.2,'#3A3A6A')+P('M-5.4 .4 Q0 5.6 3.4 .8 Q-1 -2.4 -5.4 .4Z','#BFE0FB')+cheek(4.6,.8,1.6,.7)],
 book:[75,()=>P('M0 -5.6 Q-6 -9.4 -11.6 -7 V6.6 Q-6 4 0 7.6 Q6 4 11.6 6.6 V-7 Q6 -9.4 0 -5.6Z','#FFFFFF')+SL('M0 -5.6 V7.4','#E8B898',1.3)+P(heart34(-6,-1.4,2.8),'#FF7F98')+st34(6,-1.2,2.6,'#FFC93D')],
 cake:[75,()=>R(-10,-1,20,9.4,'#FFF6E4',2.4)+P('M-10 -.4 q3.3 4.8 6.6 0 q3.3 4.8 6.7 0 q3.3 4.8 6.7 0 V-3 Q10 -4.4 8.4 -4.4 H-8.4 Q-10 -4.4 -10 -3Z','#FF9DB4')+R(-1.1,-9.4,2.2,5.4,'#7DBEF8',1)+P('M0 -13 Q2.2 -10.8 0 -9.2 Q-2.2 -10.8 0 -13Z','#FFC23D')],
 balloon:[75,()=>E(0,-2.4,7.2,8.4,'#FFFFFF')+E(0,-2.4,5.4,6.8,'#FFD6E2',' opacity=".8"')+P('M-1.6 6 L0 4.8 L1.6 6Z','#FFFFFF')+SL('M0 6 q2.8 2 0 5','#FFFFFF',1.2)+hi(-2.4,-5.4,1.6,2.4,.9,20)]};
const FP33='M18 11 Q28.6 5.6 39 10 T60 10.4 V39.6 Q50 44.6 39 40 T18 41Z';
const flag34=id=>{const m=/^tw33_([a-z]+)$/.exec(id),F=m&&FLG33[m[1]];if(!F)return '';const [c,d]=FCO33[F[0]],g=uid('fg');
 return svgW('0 0 64 64',`<defs>${lg(g,[[0,lt(c,.18)],[.3,c],[.52,mixc(c,d,.55)],[.72,c],[1,lt(c,.12)]],1,0)}${lg(g+'p',[[0,'#D9A262'],[1,'#A8713C']],1,0)}<clipPath id="${g}c"><path d="${FP33}"/></clipPath></defs>`+E(16.6,60,8.4,2.2,'#3A2A5A',' opacity=".16"')+R(13.2,6,4.8,54,`url(#${g}p)`,2.4)+C(15.6,6,4.2,'#FFCB3D')+hi(14.4,4.6,1.2,.9,.8)+
  P(FP33,`url(#${g})`)+`<g clip-path="url(#${g}c)">${SL('M18 14 Q28.6 8.6 39 13 T60 13.4 M18 38 Q28.6 34 39 37 T60 36.6','#FFFFFF',1.2,' opacity=".75" stroke-dasharray="2.6 2"')}</g>`+`<g transform="translate(39 25)">${F[1]()}</g>`,'s13flg')};

/* ---- i_cert33：章節小圖 chic(71～75)、「星光好朋友」獎狀 certHTML(o)（欄位跟 A33 的退路一樣：name、hero、pet、date；字從 window.S13FIN 讀，沒有就回傳 '' 走退路） ---- */
const CHI33={71:['donkey71',{pose:'wave'}],72:['rhino72',{pose:'hold'}],73:['cheetah73',{pose:'run'}],74:['parrot74',{pose:'hold'}],75:['goat75',{pose:'hold'}]};
const chic34=c=>{const d=CHI33[c];if(!d)return '';const k=c-70,q=PCC[k],g=uid('ci');return svgW('0 0 64 64',`<defs>${rg(g,[[0,'#FFFFFF'],[.7,q[2]],[1,q[0]]],.42,.34,.76)}<clipPath id="${g}c"><path d="M-6 -20 H70 V34 A26 26 0 0 1 6 34 L-6 34Z"/></clipPath></defs>`+C(32,33,29.6,q[1])+C(32,32,29.6,q[0])+C(32,32,25.6,`url(#${g})`)+`<g clip-path="url(#${g}c)">${fr34(d[0],d[1],c===75?3:5,c===75?4:4,c===75?58:54)}</g>`+C(50.6,50.6,11.6,'#FFFFFF')+C(50.6,50.6,11.6,'none',` stroke="${q[1]}" stroke-width="1.6"`)+nest34(pieceSVG34(k),41,41,19.2,19.2))};
// 獎狀中間：拼好的愛心，旁邊朵朵和飛飛…小小的一排
const certArt34=()=>svgW('0 0 200 190',`<g>${Array.from({length:12},(_,i)=>`<path d="M100 88 L${n(100+112*Math.cos((i*30-6)*D2R))} ${n(88+112*Math.sin((i*30-6)*D2R))} L${n(100+112*Math.cos((i*30+6)*D2R))} ${n(88+112*Math.sin((i*30+6)*D2R))}Z" fill="#FFE9A8" opacity=".55"/>`).join('')}</g>`+nest34(heartSVG34([1,2,3,4,5]),24,2,152,142)+P('M20 150 Q100 172 180 150 L188 176 Q100 196 12 176Z','#FF8FA8')+P('M20 150 Q100 172 180 150 L181 154 Q100 176 19 154Z','#FFC0CE')+P('M12 176 L2 164 L20 156Z M188 176 L198 164 L180 156Z','#E0607E')+[52,76,100,124,148].map((x,i)=>st34(x,170-Math.abs(i-2)*2.2,i===2?7:5.4,'#FFF3B0')).join(''));
const CERTCSS33=`.cert13b .certin{background:radial-gradient(circle at 50% 38%,#FFFDF2 0,#FFF6F8 46%,#FFE9EE 100%);border-color:#E7A6B8}.cert13b .certrib{background:linear-gradient(90deg,#FF8FA8,#FFB45C);box-shadow:0 3px 0 #D96A84}.cert13b .certtt{color:#B9406A;text-shadow:0 2px 0 #FFE4EC}.cert13b .c3badge svg{height:100%;width:auto}.cert3.cert13b .certart .c3badge{height:102%}.cert13b #certok{min-height:44px}.cert13b .certart{gap:2px}.cert13b .certart .d33{height:84%}.cert13b .certart .u{height:58%}
.cert13b .s13stamps{display:flex!important;gap:2px;width:auto!important;transform:none!important}.cert13b .s13stamps svg{width:26px!important;height:26px!important}`;
const certHTML34=o=>{const F=G.S13FIN||{};o=o||{};if(!F.cert_title)return '';const e=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const nm=String(o.name||'').trim();
 return `<div class="card certcard cert3 cert13 cert13b" role="dialog" aria-label="${e(F.cert_title)}獎狀"><div class="certin"><div class="certrib">獎　狀</div><div class="certtt">${e(F.cert_title)}</div><div class="certto">頒給：<b>${e(nm||F.cert_to||'')}</b></div><div class="certbody">${(F.cert_body||[]).map(s=>s==='<br>'?'<br>':`<span>${e(s)}</span>`).join('')}</div><div class="certart"><span>${o.hero||''}</span><span class="c3badge">${certArt34()}</span><span class="d33">${ART33.friend('donkey71',{pose:'happy'})}</span><span class="u">${o.pet||''}</span></div><div class="certfoot"><div><div class="certsig">${e(F.cert_sign||'')}</div><div class="certdt">${e(o.date||'')}</div></div><span class="c3mini s13stamps">${[1,2,3,4,5].map(k=>pieceSVG34(k)).join('')}</span></div></div><button class="btn" id="certok">好棒！</button></div>`};

/* ---- k_gift33：第十三季小客人的五樣禮物（64×64，G33ART）、塗色頁 col33_73「闖關接力賽」（200×200，COL33）、手作友誼手環（CR33，200×200 手作格式） ---- */
const W64x=s=>svgW('0 0 64 64',s,'g25art');
const bubs34=L=>L.map(([x,y,r,c])=>C(x,y,r,c||'#CDEBFF',' opacity=".85"')+C(x,y,r,'none',' stroke="#FFFFFF" stroke-width=".9" opacity=".9"')+hi(x-r*.36,y-r*.4,r*.3,r*.2,.95,-30)).join('');
// 積木（正面＋上面亮一點）：矩形、圓柱、三角屋頂、拱門
const blk34={
 sq:(x,y,w,h,c)=>R(x,y,w,h,dk(c,.16),2.4)+R(x,y,w,h-2,c,2.4)+R(x+1.4,y+1.2,w-2.8,2.6,lt(c,.45),1.2),
 roof:(x,y,w,h,c)=>P(`M${n(x+w/2)} ${n(y)} Q${n(x+w/2+2)} ${n(y)} ${n(x+w/2+3)} ${n(y+1.6)} L${n(x+w)} ${n(y+h-2)} Q${n(x+w)} ${n(y+h)} ${n(x+w-2)} ${n(y+h)} H${n(x+2)} Q${n(x)} ${n(y+h)} ${n(x)} ${n(y+h-2)} L${n(x+w/2-3)} ${n(y+1.6)} Q${n(x+w/2-2)} ${n(y)} ${n(x+w/2)} ${n(y)}Z`,c)+P(`M${n(x+w/2)} ${n(y+1)} L${n(x+w*.2)} ${n(y+h-3)} H${n(x+w*.38)}Z`,lt(c,.4)),
 arch:(x,y,w,h,c)=>P(`M${n(x)} ${n(y+h)} V${n(y+2.4)} Q${n(x)} ${n(y)} ${n(x+2.4)} ${n(y)} H${n(x+w-2.4)} Q${n(x+w)} ${n(y)} ${n(x+w)} ${n(y+2.4)} V${n(y+h)} H${n(x+w*.74)} A${n(w*.24)} ${n(w*.24)} 0 0 0 ${n(x+w*.26)} ${n(y+h)}Z`,c)+R(x+1.6,y+1.2,w-3.2,2.6,lt(c,.45),1.2)};
const parrotB34=()=>{   // 鸚鵡泡泡瓶：綠瓶身、黃肚子、紅翅膀邊、頭是蓋子
 return P('M20 34 Q20 28 26 27 H38 Q44 28 44 34 V52 Q44 57 38 57 H26 Q20 57 20 52Z','#5FC46A')+E(32,46,8,9,'#FFE27C')+SL('M29 43 q1.4 1.4 2.8 0 M33 43 q1.4 1.4 2.8 0 M31 47.6 q1.4 1.4 2.8 0','#F0BE40',.9)+P('M20 34 Q15 38 17 48 Q21 46 21.6 38Z','#F0604E')+P('M20.4 34.6 Q17 38.6 18.4 45 Q21 43.4 21.4 38Z','#3E9E58')+P('M44 34 Q49 38 47 48 Q43 46 42.4 38Z','#F0604E')+P('M43.6 34.6 Q47 38.6 45.6 45 Q43 43.4 42.6 38Z','#3E9E58')+
  R(27.4,23,9.2,6,'#3E9E58',2)+C(32,17,9,'#6ACB72')+E(27.8,16.4,3.4,3.8,'#F4FFE8')+E(36.2,16.4,3.4,3.8,'#F4FFE8')+eye(28.2,16.6,1.5,1.8)+eye(35.8,16.6,1.5,1.8)+P('M28.6 19 Q29 16.8 32 16.8 Q35 16.8 35.4 19 Q34.4 21 33 21.2 L32 23 L31 21.2 Q29.6 21 28.6 19Z','#FFB04A')+P('M30.6 9.6 Q28.4 5 30.4 3.6 Q32.6 6 32.4 9Z','#FFE27C')+P('M32.4 9.2 Q32 4 34.6 2.4 Q36.4 6 34.4 9.6Z','#F0604E')+hi(23.4,36,1.3,6,.45)+hi(27.4,10.6,2.4,1.1,.5,-24)};
const G33ART={
 cr33_band:()=>W64x(E(32,58,23,2.4,'#3A2A5A',' opacity=".14"')+`<g transform="translate(1 -2) scale(.56)">${wristItem34().replace(/<ellipse[^>]*fill="#3A2A5A"[^>]*\/>/,'')}</g>`+[['#FF8FB0',12,52],['#7CC8F4',20,55],['#FFD45E',28,53.4]].map(([c,x,y])=>C(x,y,3.6,c)+C(x,y,1,'#FFFFFF')+hi(x-1.2,y-1.4,1,.6,.7)).join('')+R(41,42,14,13,'#8FDC9A',2)+R(39.6,40,16.8,3.6,'#F6D9A8',1.4)+R(39.6,53.4,16.8,3.6,'#F6D9A8',1.4)+SL('M41 45.4 H55 M41 48.4 H55 M41 51.4 H55','#5FBE72',.9)+SL('M41 50 Q34 47 34 53','#5FBE72',1.1)),
 rm33_blocks:()=>W64x(E(32,58,27,2.8,'#3A2A5A',' opacity=".14"')+blk34.arch(7,38,28,19,'#5EAAF2')+blk34.sq(37,38,19,19,'#FFCB3D')+`<path d="${starP(46.4,48,5,2.4,5)}" fill="#FFFFFF" opacity=".85"/>`+blk34.sq(11,23,20,15.6,'#7BD27C')+P(heart34(21,31,4),'#FFFFFF',' opacity=".85"')+blk34.sq(39,25.4,15,13,'#B79AF2')+blk34.roof(9,8,24,15.4,'#FF7F86')+blk34.roof(37,11.4,19,14.4,'#FF9F5A')),
 bt33_bubble:()=>W64x(E(32,59,17,2.4,'#3A2A5A',' opacity=".14"')+parrotB34()+bubs34([[52,16,5.4],[58,27,3.4,'#E2D4FF'],[50,28,2.4,'#FFD9E8'],[11,18,4,'#FFD9E8'],[7,29,2.6],[14,9,2.4,'#E2D4FF']])),
 rm33_nook:()=>W64x(E(32,59,28,2.6,'#3A2A5A',' opacity=".14"')+E(36,57,24,3.4,'#C6ADF8')+E(36,57,17,2.2,'#E6DAFF')+
  R(5,14,21,43,'#C98E56',2)+R(7,16,17,11.4,'#8A5E3A',1)+R(7,29.4,17,11.4,'#8A5E3A',1)+R(7,42.8,17,11.4,'#8A5E3A',1)+[[8,17.6,3,9.8,'#FF8FA8'],[11.4,18.6,2.6,8.8,'#FFD45E'],[14.4,17.4,3,10,'#6FB4F5'],[17.8,19,2.6,8.4,'#8FDC9A'],[8,31.4,2.8,9.4,'#B79AF2'],[11.2,30.6,3,10.2,'#FF9F5A'],[8,45,3,9.2,'#6FB4F5'],[11.4,44.4,2.8,9.8,'#FF8FA8'],[14.6,45.6,3,8.6,'#FFD45E']].map(([x,y,w,h,c])=>R(x,y,w,h,c,.7)+R(x,y+1.4,w,.9,'#FFFFFF',0,' opacity=".6"')).join('')+C(20,37,3.2,'#FFE2B0')+C(17.8,34.4,1.3,'#E0B070')+C(22.2,34.4,1.3,'#E0B070')+hi(19,36,1,.6,.6)+SL('M18.6 53.8 Q20 49 23 47','#5FAE5A',1)+E(22,47.6,1.8,1,'#8FDC9A')+R(4,12.4,23,3,'#E0AC74',1.4)+
  P('M30 56 Q27 42 38 37 Q50 34 56 43 Q61 51 58 56 Q44 60 30 56Z','#7BC8A4')+P('M34 47 Q42 41 53 46 Q58 50 57 54 Q44 57.4 33 54Z','#A4E0C4')+hi(41,40,5,1.6,.45,-14)+
  `<g transform="translate(45 47) rotate(-8) scale(.62)">${P('M-12 -5 Q-6 -8.6 0 -5 Q6 -8.6 12 -5 L12 6 Q6 3 0 6 Q-6 3 -12 6Z','#C8584C')+P('M-10.6 -6 Q-5 -9 0 -5.8 V4.6 Q-5 2 -10.6 4.6Z M10.6 -6 Q5 -9 0 -5.8 V4.6 Q5 2 10.6 4.6Z','#FFFDF6')+st34(-5.4,-1.6,2.2)+SL('M2.6 -3.6 Q5.6 -5 8.4 -4 M2.6 -.8 Q5.6 -2.2 8.4 -1.2','#C9B79A',.9)}</g>`+
  SL('M57 37 V14 Q57 9 51.4 9','#8E9ACB',1.8)+P('M44 15 Q44.4 6.6 50 6.6 Q55.6 6.6 56 15Z','#FFD45E')+E(50,15,6,1.6,'#FFF3B8')+P('M44 15.6 L38 33 H62 L56 15.6Z','#FFF3B8',' opacity=".28"')),
 col33_73:()=>''};
/* 塗色頁：飛飛舉著沙包跑向終點 */
const CK34='#4A3A6A',cl34=(d,w=2)=>SL(d,CK34,w),ce34=(x,y,r=2.6)=>C(x,y,r,CK34)+C(x+r*.35,y-r*.4,r*.36,'#FFFFFF');
const COL33={id:'col33_73',n:'闖關接力賽',ch:73,g25:1,lv47:3,lw43:5,r:[
 ['rect','x="0" y="0" width="200" height="200"'],                                   // 0 天空
 ['circle','cx="30" cy="34" r="15"'],                                               // 1 太陽
 ['path','d="M70 40 Q68 28 80 28 Q86 16 98 22 Q110 18 112 30 Q122 32 118 42 H76 Q70 43 70 40Z"'], // 2 雲
 ['path','d="M0 128 Q40 104 92 118 T200 110 V200 H0Z"'],                            // 3 草地
 ['path','d="M0 160 H200 V200 H0Z"'],                                               // 4 跑道
 ['path','d="M6 160 Q8 100 46 100 Q84 100 86 160Z"'],                               // 5 小山洞
 ['path','d="M26 160 Q28 124 46 124 Q64 124 66 160Z"'],                             // 6 洞口
 ['path','d="M112 142 Q92 146 92 126 Q92 116 98 110 L104 114 Q100 122 102 128 Q106 134 114 130Z"'], // 7 尾巴
 ['path','d="M120 150 L104 164 L110 174 L130 160Z"'],['path','d="M140 150 L154 160 L150 178 L162 178 L166 156 L150 144Z"'], // 8、9 腳
 ['path','d="M112 126 Q112 108 132 108 Q152 108 152 128 Q152 158 132 158 Q112 158 112 126Z"'],   // 10 身體
 ['ellipse','cx="132" cy="136" rx="11" ry="14"'],                                   // 11 肚子
 ['path','d="M146 112 Q160 100 164 84 L174 88 Q172 110 152 124Z"'],['path','d="M118 112 Q104 112 96 100 L88 106 Q98 122 114 124Z"'], // 12、13 手
 ['path','d="M156 64 Q170 56 184 66 Q190 78 182 88 Q168 94 158 86 Q150 76 156 64Z"'], // 14 沙包
 ['circle','cx="112" cy="62" r="8"'],['circle','cx="146" cy="60" r="8"'],            // 15、16 耳朵
 ['circle','cx="130" cy="82" r="26"'],                                              // 17 頭
 ['ellipse','cx="131" cy="95" rx="13" ry="9"'],                                     // 18 口鼻
 ['path','d="M105 74 Q108 64 114 62 Q130 52 147 62 Q153 65 155 74 Q130 60 105 74Z"']],  // 19 頭帶
 deco43:cl34('M30 12 v-5 M52 34 h5 M46 18 l4 -4 M14 18 l-4 -4 M8 34 h-5',2.2)+ce34(121,82,3.4)+ce34(141,82,3.4)+cl34('M126 86 Q123 92 122 99 M136 86 Q139 92 140 99',1.8)+P('M127.6 90 H134.4 Q134 94 131 94.4 Q128 94 127.6 90Z',CK34)+cl34('M126 98 Q131 104 136 98',1.8)+[[114,96],[111,88],[149,96],[151,88],[124,60],[131,58],[138,60],[118,118],[146,118],[117,148],[146,148],[97,122]].map(([x,y])=>C(x,y,1.7,CK34)).join('')+
  P(star5(170,75,7),'none',` stroke="${CK34}" stroke-width="1.8" stroke-linejoin="round"`)+cl34('M160 66 Q170 61 181 68',1.4)+cl34('M0 180 H22 M38 180 H64 M80 180 H100 M180 180 H200',2)+cl34('M12 128 q5 -7 10 -3 M70 126 q5 -4 10 1',1.6)+cl34('M84 82 H96 M80 92 H92',2.2)};
const COL33DEMO=['#DDF2FF','#FFD84E','#FFFFFF','#A6DE8C','#F0967A','#7BD27C','#6A5AA0','#FFDD90','#FFDD90','#FFDD90','#FFDD90','#FFF8E8','#FFDD90','#FFDD90','#FF9A4E','#FFDD90','#FFDD90','#FFDD90','#FFF8E8','#3FB673'];
const colMini33=()=>COL33.r.map(([t,a],k)=>`<${t} ${a} fill="${COL33DEMO[k]||'#FFFFFF'}" stroke="${CK34}" stroke-width="5" stroke-linejoin="round"/>`).join('')+COL33.deco43;
const colPage34=mini=>{const u=uid('bc');return W64x(`<defs>${lg(u+'p',[[0,'#FFFFFF'],[1,'#F3ECFF']])}<clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs>`+E(33,60,24,2.6,'#3A2A5A',' opacity=".16"')+`<g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${mini}</svg></g><rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9"/></g>`+`<g transform="rotate(32 52 50)">${R(49.6,34,5,17,'#FF7F98',1)+P('M49.6 51 H54.6 L52.1 56Z','#FFE2BE')+R(49.6,32,5,3,'#FFC0CE',1)}</g>`)};
G33ART.col33_73=()=>colPage34(colMini33());
/* 手作友誼手環（m9zj 手作格式）：紙圈＋小珠子＋星星墜子＋流蘇 */
const circ34=(x,y,r)=>`M${x-r} ${y} a${r} ${r} 0 1 0 ${r*2} 0 a${r} ${r} 0 1 0 ${-r*2} 0Z`;
const NEWCR33={bracelet33:{n:'手作友誼手環',gift:'cr33_band',piece:circ34(100,88,68)+circ34(100,88,44),cut:[circ34(100,88,68).replace(/Z$/,''),circ34(100,88,44).replace(/Z$/,'')],anim:'sway',org:[100,20],vb:[26,14,148,182],hang:1,
 over:(u,c)=>`<circle cx="100" cy="88" r="62" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-dasharray="7 6" opacity=".6"/><circle cx="100" cy="88" r="50" fill="none" stroke="${c[1]}" stroke-width="2.4" opacity=".45"/>`,
 parts:{tassel:{at:[100,170],z:'back',box:[74,146,52,50],d:u=>`<path d="M88 152 V176 M112 152 V176" stroke="#FF8FB0" stroke-width="5" stroke-linecap="round"/>${[80,86,92].map((x,i)=>`<path d="M88 174 L${x} 195" stroke="${['#FFD45E','#FF8FB0','#7CC8F4'][i]}" stroke-width="3.6" stroke-linecap="round"/>`).join('')}${[108,114,120].map((x,i)=>`<path d="M112 174 L${x} 195" stroke="${['#8FDC9A','#FFD45E','#B79AF2'][i]}" stroke-width="3.6" stroke-linecap="round"/>`).join('')}`},
  beads:{at:[100,34],z:'front',box:[52,16,96,44],d:u=>[[58,51,'#FF8FB0'],[71,40,'#FFD45E'],[85,33.6,'#7CC8F4'],[100,31.4,'#8FDC9A'],[115,33.6,'#B79AF2'],[129,40,'#FF9F5A'],[142,51,'#FF8FB0']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="8.4" fill="${c}"/><circle cx="${x-2.6}" cy="${y-3}" r="2.6" fill="#FFFFFF" opacity=".7"/>`).join('')},
  star:{at:[100,148],z:'front',box:[76,122,48,48],d:u=>`<path d="${starP(100,146,21,10.6,5)}" fill="#FFD84E" stroke="#F2A93B" stroke-width="4" stroke-linejoin="round"/><circle cx="94.6" cy="146" r="2" fill="#8A5A2A"/><circle cx="105.4" cy="146" r="2" fill="#8A5A2A"/><path d="M96.6 151 Q100 154.6 103.4 151" stroke="#8A5A2A" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="93" cy="138" r="3" fill="#FFFFFF" opacity=".7"/>`}}}};
const NEWSAMPLE33={bracelet33:{k:'bracelet33',c:5,s:[],t:[]}};

/* ---- l_room33：房間「好朋友角落」：photo33 好朋友照片牆（完成一章多一張）、mail33 謝謝卡小信箱；給 A33 的 roomPlace／roomThumb／ROOMPOS（座標照 A33 的退路，掛在牆上） ---- */
const ROOMPOS33={photo33:[78,13,110,77],mail33:[206,108,68,68],pillow33:[62,156,66],phone33:[704,214,104]};
const chD34=()=>{try{return +G.__ev('S.chDone|0')||0}catch(e){return 75}};
const PH33=[['donkey71',71,'#FFE08A','#FFC23D',{pose:'happy'}],['rhino72',72,'#BFE0FF','#6DBBF5',{pose:'hold'}],['cheetah73',73,'#C6EFC0','#6CC870',{pose:'run'}],['parrot74',74,'#E2D4FF','#A98CF2',{pose:'hold'}],['goat75',75,'#FFD6DC','#FF8A98',{pose:'hold'}]];
const photoWall34=(all)=>{const g=uid('pw'),dn=all?99:chD34();const pos=[[10,12,-4],[60,9,3],[110,12,-3],[35,62,3],[86,62,-4]];let s=`<defs>${lg(g,[[0,'#FBE2B8'],[1,'#EFC98E']])}${pos.map((_,i)=>`<clipPath id="${g}c${i}"><rect x="3.4" y="3.4" width="33.2" height="31.6" rx="2"/></clipPath>`).join('')}</defs>`;
 s+=R(2,5,156,108,'#8A5E3A',11,' opacity=".22"')+R(1,1,158,108,'#B97F4C',10)+R(1,1,158,4,'#DBA66E',4)+R(7,7,146,96,`url(#${g})`,6);
 // 軟木板的小點、彩帶
 s+=[[24,58],[82,54],[134,60],[20,92],[142,92],[80,98]].map(([x,y])=>C(x,y,1.2,'#D9A868')).join('')+SL('M7 14 Q40 24 80 14 T153 14','#FFFFFF',1.4,' opacity=".9"')+[18,34,50,66,82,98,114,130,146].map((x,i)=>P(`M${x-4} ${n(17.4+Math.sin(i*1.4)*2)} h8 l-4 7Z`,['#FF8FA8','#FFD45E','#7CC8F4','#8FDC9A','#C6ADF8'][i%5])).join('');
 pos.forEach(([x,y,r],i)=>{const [k,c,a,b,o]=PH33[i],on=dn>=c;s+=`<g transform="translate(${x} ${y}) rotate(${r} 20 22)">${R(1,2,40,45,'#7A5434',3,' opacity=".22"')+R(0,0,40,45,on?'#FFFFFF':'#FFF6E4',3)+R(3.4,3.4,33.2,31.6,on?a:'#F0E2C6',2)}`+(on?`<g clip-path="url(#${g}c${i})">${E(20,36,22,8,b,' opacity=".55"')+fr34(k,o,i===4?1:2.4,i===4?1.6:3.4,i===4?37:34)}</g>`+P(heart34(20,39.4,2.8),b):SL('M12 26 Q20 12 28 26','#DCCBA6',2,' stroke-dasharray="3 3"')+P(star5(20,20,6),'#E2D1AC')+SL('M14 39.6 H26','#E6D8B8',2))+C(20,1.4,3,['#FF7F98','#5EAAF2','#6CC870','#A98CF2','#FFB02E'][i])+hi(19,.4,1,.7,.7)+'</g>'});
 return s+P(heart34(16,82,5),'#FF8FA0')+P(heart34(146,80,5),'#FF8FA0')};
const mailBox34=()=>{const g=uid('mb');return `<defs>${lg(g,[[0,'#FFAABB'],[.55,'#FF8097'],[1,'#E65C77']])}${lg(g+'d',[[0,'#FFFFFF'],[1,'#FFE4EA']])}</defs>`+R(16,84,68,8,'#C98E56',4)+R(16,84,68,3,'#E8B884',1.5)+P('M26 92 L32 100 H36 V92Z M74 92 L68 100 H64 V92Z','#A8713C')+
 P('M10 84 V44 Q10 20 34 20 H66 Q90 20 90 44 V84Z',`url(#${g})`)+P('M52 84 V44 Q52 30 42 24 H66 Q90 20 90 44 V84Z','#D84E6C',' opacity=".22"')+P('M16 80 V45 Q16 27 33 27 Q50 27 50 45 V80Z',`url(#${g}d)`)+R(22,46,22,6,'#C8506C',3)+R(22,46,22,2.4,'#9E3A54',1.2)+P(heart34(33,64,8.4),'#FF7F98')+hi(29,60,2,1.2,.7,-30)+hi(60,27,16,2.4,.45)+
 // 露出來的一張謝謝卡
 `<g transform="rotate(-7 33 42)">${R(23.4,31,19,16,'#FFFDF4',1.6)+R(25,32.6,15.8,12,'none',1,' stroke="#FFC2D0" stroke-width=".9"')+P(heart34(33,39,3),'#FFB02E')}</g>`+R(22,46,22,6,'#C8506C',3)+
 // 小旗子、花
 R(80,30,4,24,'#8A5E3A',2)+P('M84 30 H98 L94 36 L98 42 H84Z','#FFD45E')+hi(88,32.6,3,1,.6)+T(66,64,1,[0,72,144,216,288].map(a=>C(5*Math.cos((a-90)*D2R),5*Math.sin((a-90)*D2R),3.8,'#FFFFFF')).join('')+C(0,0,3,'#FFD45E'))+T(76,74,.62,[0,72,144,216,288].map(a=>C(5*Math.cos((a-90)*D2R),5*Math.sin((a-90)*D2R),3.8,'#FFE9A8')).join('')+C(0,0,3,'#FF9F5A'))};
const ROOM33={photo33:()=>['0 0 160 116',photoWall34()],mail33:()=>['0 0 100 100',mailBox34()],pillow33:()=>['0 0 100 100',pillowH34()],phone33:()=>['0 0 100 100',phoneB34()]};
const roomPlace34=id=>{const f=ROOM33[id];if(!f)return '';const p=ROOMPOS33[id],[vb,s]=f();return `<svg data-s13="${id}" data-id="${id}" class="s13rm s11rm s11rm-${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]||p[2]}" viewBox="${vb}" overflow="visible">${s}</svg>`};
const roomThumb34=id=>{const f=ROOM33[id];if(!f)return '';const [vb,s]=id==='photo33'?['0 0 160 116',photoWall34(1)]:f();return svgW(vb,s)};

/* ---- m_shop33：第十三季商店的圖（100×100，ART33.item(id)）、房間 pillow33／phone33（roomPlace）、農場 daisy33 四個階段（ART33.farm）、溫泉木桶前後兩層（PET73.TUB）、塗色本 ALB33 六張、手作 card33／puppet33（CR33）、廚師 愛心餅乾的零件 ---- */
const I34=s=>svgW('0 0 100 100',s,'a34it');
const grd34=(c,k='l')=>{const g=uid('it');return [`<defs>${k==='r'?rg(g,[[0,lt(c,.45)],[.55,c],[1,dk(c,.16)]],.38,.3,.8):lg(g,[[0,lt(c,.28)],[1,dk(c,.12)]])}</defs>`,`url(#${g})`]};
/* 房間 */
const pillowH34=()=>{const [d,f]=grd34('#FF8FA8','r');return d+E(50,86,34,5,'#4A3A7A',' opacity=".18"')+P('M50 84 C28 72 8 54 10 34 C12 18 32 12 44 24 Q48 28 50 33 Q52 28 56 24 C68 12 88 18 90 34 C92 54 72 72 50 84Z',f)+P('M50 78 C32 68 15 52 16.6 35 C18 24 33 19 42.4 28.4 Q47 33 50 39 Q53 33 57.6 28.4 C67 19 82 24 83.4 35 C85 52 68 68 50 78Z','none',' stroke="#FFE3EA" stroke-width="1.8" stroke-dasharray="4 3.4" stroke-linecap="round"')+hi(28,31,8,4.6,.5,-36)+
 `<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(40,47,2.7,3.2)+eye(60,47,2.7,3.2)}</g>`+cheek(33,54,4,.7)+cheek(67,54,4,.7)+smile(50,53,4,3.4,'#A8405A',1.8)+P('M26 74 Q18 84 12 80 Q16 72 24 70Z','#FF8FA8',' opacity="0"')};
const phoneB34=()=>{const [d,f]=grd34('#FF7F86');return d+E(50,96,30,3.6,'#3A2A5A',' opacity=".18"')+`<g transform="translate(4 7.6) scale(.92)">`+R(22,14,56,80,f,7)+R(27,26,46,64,'#FFF3DC',5)+R(27,26,46,40,'#CFEBFA',5)+hi(38,34,7,3,.7,-30)+R(27,64,46,3,'#E4666E')+R(18,8,64,11,'#FFCB3D',5.5)+R(18,8,64,4,'#FFE28A',2)+P('M34 8 Q36 0 50 0 Q64 0 66 8Z','#FF7F86')+C(50,2,3.4,'#FFE28A')+
 // 兩個紙杯用線連起來
 SL('M39 45 Q50 60 61 45','#8A7AB8',1.6)+[[38,42,'#7CC8F0','#4E9FD4',-16],[62,42,'#8FDC9A','#5FBE72',16]].map(([x,y,c,c2,r])=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M-6.4 -7 H6.4 L4.6 6 H-4.6Z',c)+E(0,-7,6.4,2,'#FFFFFF')+E(0,-7,4.9,1.3,c2)+P(star5(0,-.4,2.6),'#FFFFFF')}</g>`).join('')+
 P(heart34(50,34,4),'#FF6F8E')+T(50,78,1,R(-13,-7,26,14,'#FFFFFF',3)+[-7,0,7].map((x,i)=>C(x,-2.4,2,['#FF8FA8','#FFD45E','#7CC8F0'][i])+C(x,3,2,['#8FDC9A','#B79AF2','#FF9F5A'][i])).join(''))+R(26,90,48,4,'#E4666E',2)};
/* 小雛菊種子袋、四個階段 */
const daisy34=(x,y,k,o={})=>T(x,y,k,Array.from({length:10},(_,i)=>`<ellipse cx="0" cy="-7.4" rx="2.5" ry="5.4" fill="${i%2?'#FFFFFF':'#F4EEFF'}" transform="rotate(${i*36+(o.r||0)})"/>`).join('')+C(0,0,4.2,'#FFC93D')+C(-1.2,-1.2,1.2,'#FFE79A')+(o.f?C(-1.6,.2,.6,'#7A5A2A')+C(1.6,.2,.6,'#7A5A2A')+SL('M-1.2 1.6 q1.2 1 2.4 0','#7A5A2A',.6):''));
const soil34=()=>shd(50,91,28,3)+E(50,85,27,7.4,'#A8764E')+E(50,83,25,5.6,'#C08A5C')+[[34,83],[44,85],[58,84],[67,82.6]].map(([x,y])=>C(x,y,1.2,'#8A5E3A')).join('');
const FARM34={daisy33:k=>{const lf=(x,y,r,s=1)=>E(x,y,8*s,3.4*s,'#7CCB6A',` transform="rotate(${r} ${x} ${y})"`)+SL(`M${n(x-5*s*Math.cos(r*D2R))} ${n(y-5*s*Math.sin(r*D2R))} L${n(x+5*s*Math.cos(r*D2R))} ${n(y+5*s*Math.sin(r*D2R))}`,'#5FAE4A',.8);
 let d=soil34();if(k<=0)return d+[[40,79],[50,77.4],[60,79]].map(([x,y])=>E(x,y,2.6,1.8,'#F2E2B8')+hi(x-.8,y-.6,.9,.5,.7)).join('');
 if(k===1)return d+SL('M50 82 V70','#7CCB6A',2.6)+lf(44.4,69,24,.86)+lf(55.6,69,-24,.86);
 if(k===2)return d+SL('M50 82 V52 M50 76 Q40 70 36 60 M50 76 Q60 70 64 60','#6CBA5C',2.6)+lf(40,79,18)+lf(60,79,-18)+lf(43,70,30,.8)+lf(57,70,-30,.8)+[[50,50],[36,58],[64,58]].map(([x,y])=>P(`M${x-4} ${y+3} Q${x-4.6} ${y-6} ${x} ${y-8} Q${x+4.6} ${y-6} ${x+4} ${y+3} Q${x} ${y+6} ${x-4} ${y+3}Z`,'#FFFFFF')+P(`M${x-4.4} ${y+4} Q${x-4} ${y-1} ${x-1.4} ${y+.6} L${x} ${y-1.6} L${x+1.4} ${y+.6} Q${x+4} ${y-1} ${x+4.4} ${y+4} Q${x} ${y+7} ${x-4.4} ${y+4}Z`,'#8ED27A')).join('');
 return d+SL('M50 82 V40 M50 76 Q37 68 31 52 M50 76 Q63 68 69 52 M50 78 Q44 72 41 66 M50 78 Q56 72 60 67','#6CBA5C',2.6)+lf(37,80,14,1.1)+lf(63,80,-14,1.1)+lf(42,70,34,.8)+lf(58,71,-34,.8)+daisy34(50,37,1.35,{f:1})+daisy34(30,49,1.08,{r:12})+daisy34(70,49,1.08,{r:-8})+daisy34(40,63,.72,{r:20})+daisy34(61,64,.72)}};
const seedD34=()=>{const [d,f]=grd34('#8FDC9A');return d+shd(50,91,24,3.4)+P('M26 22 H74 L72 88 Q50 92 28 88Z',f)+P('M26 22 H74 V31 Q50 35 26 31Z','#FFFFFF',' opacity=".55"')+SL('M29 26.4 H71','#5FBE72',1.4,' stroke-dasharray="3 2.6"')+E(50,58,18,20,'#FFFDF4')+SL('M50 74 V60','#6CBA5C',2.4)+E(44,69,5.4,2.4,'#7CCB6A',' transform="rotate(24 44 69)"')+E(56,69,5.4,2.4,'#7CCB6A',' transform="rotate(-24 56 69)"')+daisy34(50,54,1.3,{f:1})+hi(32,48,2,12,.4)+[[80,84],[86,80],[84,88]].map(([x,y])=>E(x,y,2.6,1.7,'#F2E2B8')).join('')};
/* 溫泉木桶：後面（桶口、熱水）、前面（桶身、熱氣），寵物放中間 */
const TUB34={vb:'0 0 100 100',
 back:()=>{const g=uid('tb');return `<defs>${lg(g,[[0,'#C9F2F4'],[1,'#8FD6E2']])}</defs>`+shd(50,97,38,3,.15)+E(50,69.6,38,7.4,'#A8733F')+E(50,69.6,35.4,6.2,`url(#${g})`)},
 front:(o={})=>{const g=uid('tf');let s=`<defs>${lg(g+'w',[[0,'#E2B27C'],[1,'#B8814C']])}${lg(g+'t',[[0,'#C9F2F4'],[1,'#8FD6E2']])}</defs>`+(o.empty?'':P('M14.6 69.6 Q22 75.8 50 75.8 Q78 75.8 85.4 69.6 Q84 66.6 76 66 Q60 71.4 50 71 Q38 71.4 24 66 Q16 66.6 14.6 69.6Z',`url(#${g}t)`,' opacity=".92"'))+SL('M28 70.4 q5 2.4 10 1.4 M61 71.8 q6 .8 11 -1.4','#FFFFFF',1.2,' opacity=".8"')+C(24.6,70.4,3.2,'#FFD84E')+hi(23.6,69.2,1,.6,.7)+(o.empty?C(62,70,3.4,'#FFA63C')+E(65,66.6,2,1,'#5FB85E',' transform="rotate(-24 65 66.6)"')+C(46,71,2.8,'#FFD84E'):'')+E(74,71.6,2.4,1.4,'#FFB3CC',' transform="rotate(-20 74 71.6)"')+E(35,73.4,2.1,1.2,'#FFB3CC',' transform="rotate(24 35 73.4)"');
  s+=P('M12 70 Q12.6 76 50 77.4 Q87.4 76 88 70 L84 92.4 Q82 96 50 96.4 Q18 96 16 92.4Z',`url(#${g}w)`)+[24,34,45,56,67,77].map(x=>SL(`M${n(x)} ${n(76.6-Math.abs(x-50)*.05)} L${n(50+(x-50)*.9)} 95.6`,'#9A6838',.9,' opacity=".55"')).join('')+SL('M13.6 79.4 Q50 86.4 86.4 79.4 M15.6 89 Q50 95.6 84.4 89','#8E9AA8',2.4)+SL('M13.8 78.8 Q50 85.8 86.2 78.8','#D8E0E8',.7,' opacity=".8"')+SL('M12.4 70.6 Q22 77 50 77.4 Q78 77 87.6 70.6','#F0CDA0',1.8);
  s+=(o.empty?[[34,58,0],[50,52,.9],[66,58,1.8]]:[[16,52,0],[84,48,1.2]]).map(([x,y,dl])=>`<g class="a34xst" style="animation-delay:-${dl}s">${SL(`M${x} ${y} q-4 -5 0 -9 q4 -4 0 -9`,'#CFE6EE',3.4,' opacity=".8"')+SL(`M${x} ${y} q-4 -5 0 -9 q4 -4 0 -9`,'#FFFFFF',2.2)}</g>`).join('');return s}};
const onsenI34=()=>TUB34.back()+TUB34.front({empty:1})+`<g transform="translate(26 40) scale(.7)">${P('M-3 26 V-14','none')+R(-2,-10,3.6,34,'#C98E56',1.6)+P('M1 -10 Q12 -15 24 -9 V6 Q12 0 1 6Z','#6FA8F5')+SL('M7 0 q-2 -3 0 -5 q2 -2 0 -5 M12.6 -.6 q-2 -3 0 -5 q2 -2 0 -5 M18 0 q-2 -3 0 -5 q2 -2 0 -5','#FFFFFF',1.5)}</g>`;
/* 浴室 */
const soap34=()=>shd(50,86,32,4)+P('M16 62 Q18 82 50 83 Q82 82 84 62 Q66 70 50 70 Q34 70 16 62Z','#8FD8E8')+E(50,62,34,9,'#BFEAF4')+E(50,62.6,28,6.4,'#E4F8FC')+P(heart34(50,50,17),'#FF9DB4')+P(heart34(50,48.4,17),'#FFB8C8')+P(heart34(50,47.6,11),'none',' stroke="#FFFFFF" stroke-width="2" opacity=".85"')+hi(41,40,4,2.2,.8,-34)+bubs34([[72,46,6.4],[79,34,4,'#E2D4FF'],[66,31,3.4,'#FFD9E8'],[25,46,4.6],[20,36,3,'#E2D4FF'],[31,34,2.6]])+hi(28,75,5,1.6,.5,12);
const wand34=()=>shd(52,91,26,3.4)+`<g transform="rotate(-24 50 60)">${R(46.4,46,7.2,42,'#B79AF2',3.4)+R(46.4,46,2.6,42,'#D8C8FA',1.3)+[54,64,74].map((y,i)=>P(star5(50,y,2.4),['#FFE27A','#FFFFFF','#FFE27A'][i])).join('')+P(starP(50,28,21,12.4,5),'none',' stroke="#8E6BD6" stroke-width="5.6" stroke-linejoin="round"')+P(starP(50,28,21,12.4,5),'#CDEBFF',' opacity=".55" stroke="#C9B4F8" stroke-width="2.2" stroke-linejoin="round"')+hi(43,22,4,2,.9,-30)}</g>`+bubs34([[74,24,9],[86,42,5.4,'#E2D4FF'],[69,46,4.6,'#FFD9E8'],[86,14,4.4,'#D8F6E0'],[64,10,3.4,'#FFD9E8']]);
/* 手作：立體愛心卡、紙袋小手偶（200×200 手作格式） */
const CARDP='M34 60 Q34 50 44 50 H156 Q166 50 166 60 V160 Q166 170 156 170 H44 Q34 170 34 160Z',BAGP='M58 36 H142 V150 Q142 172 122 172 H78 Q58 172 58 150Z';
Object.assign(NEWCR33,{
 card33:{n:'立體愛心卡',gift:'mk33_card',piece:CARDP,cut:[CARDP.replace(/Z$/,'')],anim:'bob',org:[100,170],vb:[22,14,156,168],hang:0,
  over:(u,c)=>`<path d="M100 52 V168" stroke="${c[1]}" stroke-width="3" opacity=".5"/><path d="M42 60 H92 V160 H42Z M108 60 H158 V160 H108Z" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="6 5" opacity=".7"/>`,
  parts:{pop:{at:[100,100],z:'front',box:[52,56,96,88],d:u=>`<path d="M60 128 L78 104 M140 128 L122 104" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".9"/><path d="${heart34(100,104,35)}" fill="#C8405E" opacity=".35" transform="translate(4 7)"/><path d="${heart34(100,102,35)}" fill="#FF6F8E"/><path d="${heart34(100,101,24)}" fill="none" stroke="#FFD3DD" stroke-width="3" stroke-dasharray="6 5"/><ellipse cx="82" cy="84" rx="8" ry="4.6" fill="#FFFFFF" opacity=".6" transform="rotate(-34 82 84)"/>`},
   stars:{at:[100,34],z:'front',box:[52,16,96,38],d:u=>[[62,36,10,'#FFD45E'],[100,28,12,'#7CC8F0'],[138,36,10,'#8FDC9A']].map(([x,y,r,c])=>`<path d="M${x} ${y+r} V54" stroke="#C8B8E0" stroke-width="2.4"/><path d="${starP(x,y,r,r*.5,5)}" fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`).join('')},
   bow:{at:[100,160],z:'front',box:[76,146,48,30],d:u=>`<path d="M100 160 L80 150 Q76 160 80 170Z M100 160 L120 150 Q124 160 120 170Z" fill="#B79AF2"/><circle cx="100" cy="160" r="5" fill="#8E6BD6"/>`}}},
 puppet33:{n:'紙袋小手偶',gift:'mk33_puppet',piece:BAGP,cut:[BAGP.replace(/Z$/,'')],anim:'sway',org:[100,172],vb:[30,6,140,180],hang:0,
  over:(u,c)=>`<path d="M58 100 H142" stroke="${c[1]}" stroke-width="3" opacity=".55"/><path d="M58 100 Q100 112 142 100 V106 Q100 118 58 106Z" fill="${c[1]}" opacity=".28"/><path d="M68 44 V94" stroke="#FFFFFF" stroke-width="4" opacity=".4" stroke-linecap="round"/>`,
  parts:{ears:{at:[100,30],z:'back',box:[52,6,96,42],d:u=>`<path d="M66 44 Q56 12 72 8 Q86 10 84 42Z M134 44 Q144 12 128 8 Q114 10 116 42Z" fill="#C98E56"/><path d="M69 40 Q63 18 72 15 Q80 17 79 40Z M131 40 Q137 18 128 15 Q120 17 121 40Z" fill="#FFC4CC"/>`},
   face:{at:[100,72],z:'front',box:[68,52,64,40],d:u=>`<circle cx="82" cy="68" r="8" fill="#2E1E2A"/><circle cx="118" cy="68" r="8" fill="#2E1E2A"/><circle cx="85" cy="65" r="2.8" fill="#FFFFFF"/><circle cx="121" cy="65" r="2.8" fill="#FFFFFF"/><ellipse cx="72" cy="82" rx="6" ry="3.6" fill="#FF9FB0" opacity=".7"/><ellipse cx="128" cy="82" rx="6" ry="3.6" fill="#FF9FB0" opacity=".7"/><ellipse cx="100" cy="82" rx="6" ry="4.4" fill="#8A4A3A"/>`},
   smile:{at:[100,104],z:'front',box:[78,94,44,28],d:u=>`<path d="M80 100 Q100 126 120 100Z" fill="#C8506C"/><ellipse cx="100" cy="112" rx="9" ry="5" fill="#FF9AAE"/>`},
   scarf:{at:[100,138],z:'front',box:[54,126,92,40],d:u=>`<path d="M56 128 Q100 146 144 128 V140 Q100 158 56 140Z" fill="#FFD052"/><path d="M116 142 L124 168 H108Z" fill="#EFAE2C"/>`}}}});
Object.assign(NEWSAMPLE33,{card33:{k:'card33',c:1,s:[],t:[]},puppet33:{k:'puppet33',c:3,s:[],t:[]}});
const crI34=(k,x)=>{const c=NEWCR33[k];return `<svg x="0" y="0" width="100" height="100" viewBox="${c.vb.join(' ')}">${Object.values(c.parts).filter(p=>p.z==='back').map(p=>p.d('i')).join('')}<path d="${c.piece}" fill="${x}" fill-rule="evenodd"/>${c.over('i',[lt(x,.3),dk(x,.14)])}${Object.values(c.parts).filter(p=>p.z!=='back').map(p=>p.d('i')).join('')}</svg>`};
/* 愛心餅乾：烤好的餅乾、果醬（四色）、小水果；cook33_cookie＝裝飾好的一盤 */
const cookP34=(x,y,k)=>T(x,y,k,E(1,15,17,4,'#8A5A2C',' opacity=".25"')+P(heart34(0,1.6,16),'#C98A48')+P(heart34(0,0,16),'#EDBE7E')+P(heart34(0,-.4,13.4),'none',' stroke="#D9A05C" stroke-width="1.4" stroke-dasharray="1.6 3" stroke-linecap="round"')+hi(-8,-8,3.4,1.8,.5,-34));
const JAM34={straw:['#F0506E','#FF8FA0'],blue:['#6A6AD8','#9A9AF4'],orange:['#FF9A3C','#FFC07A'],milk:['#FFF6E4','#FFFFFF']};
const jam34=(x,y,k,c='straw')=>T(x,y,k,P(heart34(0,0,9.6),JAM34[c][0])+P(heart34(-.6,-1,6.4),JAM34[c][1],' opacity=".55"')+hi(-4,-4.6,2,1.1,.75,-34));
const FRU34={berry:(x,y,k)=>T(x,y,k,C(0,0,4.2,'#5A66C8')+C(-1.2,-1.2,1.4,'#8E9AEC')+P(starP(0,-.4,1.8,.9,5),'#3E489A')),straw:(x,y,k)=>T(x,y,k,P('M-4 -2.4 Q0 -4.4 4 -2.4 Q4.4 2.6 0 5.4 Q-4.4 2.6 -4 -2.4Z','#F04A5E')+[[-1.6,.2],[1.6,.2],[0,2.6]].map(([a,b])=>C(a,b,.5,'#FFE2A0')).join('')+P('M-3.4 -2.6 L0 -4.8 L3.4 -2.6 L0 -1.8Z','#6CC27A')),banana:(x,y,k)=>T(x,y,k,C(0,0,4.2,'#FFE48A')+C(0,0,3,'#FFF3BE')+[0,120,240].map(a=>C(1.2*Math.cos(a*D2R),1.2*Math.sin(a*D2R),.5,'#A8803A')).join('')),kiwi:(x,y,k)=>T(x,y,k,C(0,0,4.2,'#8CC63E')+C(0,0,1.6,'#EAF6C8')+Array.from({length:8},(_,i)=>C(2.6*Math.cos(i*45*D2R),2.6*Math.sin(i*45*D2R),.45,'#3A4A1E')).join(''))};
const cookie34=()=>shd(50,90,38,4)+E(50,76,42,13,'#9AD6EE')+E(50,73.6,42,13,'#D4F1FB')+E(50,73.6,34,9.6,'#FFFFFF')+cookP34(28,60,1.02)+jam34(28,59,1.02,'orange')+FRU34.banana(28,56.6,1.1)+cookP34(72,60,1.02)+jam34(72,59,1.02,'milk')+FRU34.berry(68.6,57,.9)+FRU34.kiwi(75.6,57.6,.9)+cookP34(50,44,1.34)+jam34(50,43,1.34,'straw')+FRU34.straw(50,40,1.5)+[[14,28,3.4],[86,26,4],[80,12,2.6]].map(([x,y,r])=>P(starP(x,y,r,r*.38,4),'#FFD45E')).join('');
/* 場地和地方的圖示 */
const garden34=()=>{const g=uid('gd');return `<defs>${lg(g,[[0,'#A8DEFF'],[1,'#F2FBFF']])}<clipPath id="${g}c"><rect x="8" y="8" width="84" height="84" rx="16"/></clipPath></defs><g clip-path="url(#${g}c)">${R(8,8,84,84,`url(#${g})`)+E(26,24,10,4,'#FFFFFF')+E(33,21,7,5,'#FFFFFF')+C(78,22,7,'#FFE27A')+
 R(30,34,14,38,'#D9C8F8')+R(56,34,14,38,'#D9C8F8')+R(40,44,20,28,'#EADFFF')+P('M28 35 L37 18 L46 35Z M54 35 L63 18 L72 35Z','#FF9DB4')+SL('M37 18 V11 M63 18 V11','#B98450',1.4)+P('M37 11 L45 14 L37 17Z','#FFD45E')+P('M63 11 L71 14 L63 17Z','#7CC8F0')+P('M44 72 V60 A6 6 0 0 1 56 60 V72Z','#A884E6')+[[35,44],[61,44]].map(([x,y])=>R(x,y,4.6,7,'#FFF3B8',2.3)).join('')+[40,46,52,58].map(x=>R(x-.6,40,4,5,'#EADFFF')).join('')+
 P('M4 74 Q50 62 96 74 V96 H4Z','#9ADB82')+P('M40 72 Q44 82 34 94 H66 Q56 82 60 72Z','#F6E2B4')+[[16,80,'#FF8FA8'],[24,86,'#FFD45E'],[76,86,'#B79AF2'],[85,80,'#FF8FA8'],[12,90,'#FFFFFF'],[88,90,'#FFFFFF']].map(([x,y,c])=>[0,72,144,216,288].map(a=>C(x+2.4*Math.cos(a*D2R),y+2.4*Math.sin(a*D2R),1.9,c)).join('')+C(x,y,1.5,'#FFF3B8')).join('')}</g>`+R(8,8,84,84,'none',16,' stroke="#FFFFFF" stroke-width="3"')};
const playI34=()=>{const g=uid('py');return `<defs>${lg(g,[[0,'#E2F8EF'],[1,'#C6EEDF']])}<clipPath id="${g}c"><rect x="8" y="8" width="84" height="84" rx="16"/></clipPath></defs><g clip-path="url(#${g}c)">${R(8,8,84,84,`url(#${g})`)+[[20,22],[44,18],[68,24],[84,40],[16,44]].map(([x,y])=>P(star5(x,y,2.6),'#FFFFFF')).join('')+R(8,64,84,30,'#FFE9B4')+P('M8 64 H36 L26 94 H8Z M64 64 H92 V94 H74Z','#FFD3DC')+R(30,30,3.6,46,'#F5A623',1.8)+R(50,30,3.6,46,'#F5A623',1.8)+P('M22 31 Q26 14 42 14 Q58 14 62 31 Q57 35 52 31 Q47 35 42 31 Q37 35 32 31 Q27 35 22 31Z','#FF7F98')+SL('M52 47 Q66 50 68 64 Q70 74 84 74','#2F8FD4',10)+SL('M52 46 Q66 49 68 63 Q70 73 84 73','#7FD2FA',7)+R(27,45,28,5,'#FF8FA8',2.4)+R(30,50,23,18,'#FFF3D6',2)+SL('M24 78 L28 47','#7BD67F',3)+[55,63,71].map(y=>SL(`M${n(26.4-(y-50)*.08)} ${y} h4`,'#A6E8A0',2.6)).join('')}${nest34(PET73.capy33(),28,54,40,40)}</g>`+R(8,8,84,84,'none',16,' stroke="#FFFFFF" stroke-width="3"')};
/* 塗色本「好朋友」六張（200×200；格式同 ALB32） */
const rgn=(t,a)=>[t,a];const RCT='x="0" y="0" width="200" height="200"';
const FACEL=(x,y,w=9,r=2.8)=>ce34(x-w,y,r)+ce34(x+w,y,r);
const DONK=(x,y)=>({r:[rgn('path',`d="M${x-14} ${y-20} Q${x-26} ${y-44} ${x-18} ${y-58} Q${x-6} ${y-54} ${x-4} ${y-22}Z"`),rgn('path',`d="M${x+14} ${y-20} Q${x+26} ${y-44} ${x+18} ${y-58} Q${x+6} ${y-54} ${x+4} ${y-22}Z"`),rgn('path',`d="M${x-18} ${y+16} Q${x-34} ${y+42} ${x-24} ${y+64} Q${x} ${y+74} ${x+24} ${y+64} Q${x+34} ${y+42} ${x+18} ${y+16}Z"`),rgn('ellipse',`cx="${x}" cy="${y+46}" rx="14" ry="17"`),rgn('circle',`cx="${x}" cy="${y}" r="26"`),rgn('path',`d="M${x-12} ${y-22} Q${x-4} ${y-34} ${x+4} ${y-28} Q${x+14} ${y-30} ${x+13} ${y-20} Q${x+4} ${y-10} ${x-4} ${y-8} Q${x-2} ${y-16} ${x-12} ${y-22}Z"`),rgn('ellipse',`cx="${x}" cy="${y+13}" rx="17" ry="12"`),rgn('path',`d="M${x-22} ${y+20} Q${x} ${y+36} ${x+22} ${y+20} L${x+24} ${y+30} Q${x} ${y+46} ${x-24} ${y+30}Z"`)],
 l:FACEL(x,y-2,11)+cl34(`M${x-6} ${y+15} Q${x} ${y+20} ${x+6} ${y+15}`,1.8)+C(x-5,y+9,1.2,CK34)+C(x+5,y+9,1.2,CK34)});
const CAPYL=(x,y)=>({r:[rgn('ellipse',`cx="${x-24}" cy="${y-18}" rx="6" ry="6.4"`),rgn('ellipse',`cx="${x+24}" cy="${y-18}" rx="6" ry="6.4"`),rgn('path',`d="M${x-32} ${y+6} Q${x-34} ${y-22} ${x} ${y-24} Q${x+34} ${y-22} ${x+32} ${y+6} Q${x+30} ${y+28} ${x} ${y+28} Q${x-30} ${y+28} ${x-32} ${y+6}Z"`),rgn('path',`d="M${x-17} ${y+2} Q${x} ${y-10} ${x+17} ${y+2} Q${x+22} ${y+24} ${x} ${y+25} Q${x-22} ${y+24} ${x-17} ${y+2}Z"`),rgn('circle',`cx="${x}" cy="${y-33}" r="9.6"`),rgn('path',`d="M${x+1} ${y-43} Q${x+6} ${y-54} ${x+17} ${y-50} Q${x+13} ${y-41} ${x+1} ${y-43}Z"`)],
 l:cl34(`M${x-25} ${y-5} Q${x-19} ${y-11} ${x-13} ${y-5} M${x+13} ${y-5} Q${x+19} ${y-11} ${x+25} ${y-5}`,2.4)+C(x-6,y+4,1.7,CK34)+C(x+6,y+4,1.7,CK34)+cl34(`M${x} ${y+8} V${y+13} M${x-7} ${y+13} Q${x-3} ${y+17} ${x} ${y+13} Q${x+3} ${y+17} ${x+7} ${y+13}`,1.7)});
const ALB33={pals:(()=>{const D=DONK(100,84),K2=CAPYL(100,86);return [
 {id:'ab33_hello',n:'朵朵說你好',r:[rgn('rect',RCT),rgn('path','d="M0 158 Q100 142 200 158 V200 H0Z"'),rgn('circle','cx="32" cy="36" r="15"'),rgn('path','d="M136 34 Q134 22 146 22 Q152 12 163 18 Q176 16 177 27 Q186 30 182 38 H142 Q136 39 136 34Z"'),...D.r,rgn('path','d="M124 104 Q146 96 152 74 L164 78 Q160 108 130 120Z"'),rgn('path','d="M76 104 Q62 116 60 134 L71 137 Q74 122 84 116Z"'),rgn('path','d="M24 176 Q18 160 32 164 Q40 152 46 166 Q58 168 48 178 Q38 188 24 176Z"'),rgn('path','d="M152 180 Q146 164 160 168 Q168 156 174 170 Q186 172 176 182 Q166 192 152 180Z"')],
  deco43:D.l+cl34('M32 15 v-6 M53 36 h6 M47 21 l4 -4 M17 21 l-4 -4 M11 36 h-6',2)+cl34('M172 66 q6 6 4 16 M181 60 q8 10 6 24',2.4)+cl34('M36 176 v10 M164 180 v10',2)},
 {id:'ab33_castle',n:'一起蓋城堡',r:[rgn('rect',RCT),rgn('path','d="M0 164 H200 V200 H0Z"'),rgn('path','d="M22 164 V112 H70 V164Z"'),rgn('path','d="M130 164 V112 H178 V164Z"'),rgn('path','d="M70 164 V126 H130 V164 H116 Q116 142 100 142 Q84 142 84 164Z"'),rgn('path','d="M26 112 V78 H66 V112Z"'),rgn('path','d="M134 112 V78 H174 V112Z"'),rgn('path','d="M20 78 L46 38 L72 78Z"'),rgn('path','d="M128 78 L154 38 L180 78Z"'),rgn('path','d="M74 126 V98 H126 V126Z"'),rgn('path','d="M46 38 V18 L66 25 L46 32Z"'),rgn('path','d="M154 38 V18 L174 25 L154 32Z"'),rgn('circle','cx="100" cy="62" r="17"'),rgn('rect','x="86" y="170" width="28" height="22" rx="4"'),rgn('circle','cx="40" cy="182" r="10"'),rgn('path','d="M146 194 L160 172 L174 194Z"')],
  deco43:FACEL(100,59,6,2.2)+cl34('M94 67 Q100 72 106 67',1.8)+cl34('M100 40 v-6 M121 62 h6 M79 62 h-6 M115 47 l4 -4 M85 47 l-4 -4',2)+P(star5(46,95,8),'none',` stroke="${CK34}" stroke-width="2" stroke-linejoin="round"`)+P(heart34(154,95,7),'none',` stroke="${CK34}" stroke-width="2"`)+cl34('M22 138 H70 M130 138 H178 M46 112 V138 M154 112 V138',1.8)+P(star5(100,112,7),'none',` stroke="${CK34}" stroke-width="2" stroke-linejoin="round"`)},
 {id:'ab33_medal',n:'飛飛的獎牌',r:[rgn('rect',RCT),rgn('path','d="M0 150 H200 V200 H0Z"'),rgn('circle','cx="78" cy="42" r="9"'),rgn('circle','cx="122" cy="42" r="9"'),rgn('path','d="M76 100 Q66 128 74 152 Q100 162 126 152 Q134 128 124 100Z"'),rgn('circle','cx="100" cy="68" r="31"'),rgn('ellipse','cx="100" cy="82" rx="15" ry="10"'),rgn('path','d="M71 58 Q73 46 80 42 Q100 32 120 42 Q127 46 129 58 Q100 42 71 58Z"'),rgn('path','d="M84 98 L100 124 L116 98 L108 98 L100 112 L92 98Z"'),rgn('circle','cx="100" cy="134" r="14"'),rgn('path','d="M76 104 Q52 96 44 72 L56 67 Q64 86 82 92Z"'),rgn('path','d="M124 104 Q148 96 156 72 L144 67 Q136 86 118 92Z"'),rgn('path','d="M126 146 Q156 150 160 122 L171 124 Q168 164 126 158Z"'),rgn('path','d="M10 20 L34 26 L16 42Z"'),rgn('path','d="M190 20 L166 26 L184 42Z"')],
  deco43:FACEL(100,67,12,3.4)+cl34('M92 73 Q89 79 88 86 M108 73 Q111 79 112 86',1.8)+P('M96.6 77 H103.4 Q103 81 100 81.4 Q97 81 96.6 77Z',CK34)+cl34('M93 86 Q100 93 107 86',1.8)+P(star5(100,134,8),'none',` stroke="${CK34}" stroke-width="2" stroke-linejoin="round"`)+[[76,72],[80,86],[124,72],[120,86],[82,146],[118,146],[90,40],[110,40],[100,37]].map(([x,y])=>C(x,y,1.8,CK34)).join('')+cl34('M0 12 Q100 34 200 12',2)},
 {id:'ab33_flower',n:'巧巧和小黃花',r:[rgn('rect',RCT),rgn('path','d="M0 160 H200 V200 H0Z"'),rgn('path','d="M48 92 Q30 108 36 138 Q60 158 88 138 Q96 108 78 92Z"'),rgn('ellipse','cx="62" cy="126" rx="16" ry="20"'),rgn('path','d="M58 40 Q50 20 60 12 Q68 22 66 38Z"'),rgn('path','d="M66 38 Q68 18 80 16 Q82 30 74 42Z"'),rgn('circle','cx="63" cy="64" r="27"'),rgn('path','d="M52 70 Q54 60 63 60 Q72 60 74 70 Q72 76 67 77 L63 84 L59 77 Q54 76 52 70Z"'),rgn('path','d="M82 98 Q104 100 116 82 L122 90 Q114 114 86 116Z"'),rgn('path','d="M38 98 Q22 114 28 136 L38 132 Q36 118 44 108Z"'),rgn('path','d="M124 126 H176 L168 166 H132Z"'),rgn('path','d="M118 114 H182 V128 H118Z"'),rgn('path','d="M148 114 V74 H153 V114Z"'),...[0,1,2,3,4].map(i=>{const a=(-90+i*72)*D2R;return rgn('circle',`cx="${n(150.5+15*Math.cos(a))}" cy="${n(60+15*Math.sin(a))}" r="10.4"`)}),rgn('circle','cx="150.5" cy="60" r="9"'),rgn('path','d="M148 100 Q132 98 130 84 Q146 82 150 96Z"'),rgn('path','d="M153 104 Q168 102 172 90 Q156 86 152 98Z"')],
  deco43:FACEL(63,58,11,3.4)+cl34('M55 116 q3 3 6 0 M63 116 q3 3 6 0 M59 126 q3 3 6 0 M55 136 q3 3 6 0 M63 136 q3 3 6 0',1.6)+cl34('M52 156 v8 M74 156 v8 M46 166 h12 M68 166 h12',2.4)+ce34(147,59,1.5)+ce34(154,59,1.5)+cl34('M147.4 63 q3 2.4 6 0',1.3)+cl34('M100 60 q8 -8 16 0',1.8)},
 {id:'ab33_story',n:'爺爺念故事',r:[rgn('rect',RCT),rgn('ellipse','cx="100" cy="176" rx="92" ry="20"'),rgn('path','d="M14 30 H54 V160 H14Z"'),rgn('path','d="M20 38 H48 V74 H20Z"'),rgn('path','d="M20 82 H48 V118 H20Z"'),rgn('path','d="M76 92 Q66 126 72 158 H130 Q136 126 126 92Z"'),rgn('path','d="M84 34 Q76 14 62 18 Q60 26 72 30 L80 42Z"'),rgn('path','d="M118 34 Q126 14 140 18 Q142 26 130 30 L122 42Z"'),rgn('ellipse','cx="101" cy="58" rx="25" ry="27"'),rgn('path','d="M82 70 Q80 98 92 110 Q100 118 110 110 Q122 98 120 70 Q101 84 82 70Z"'),rgn('path','d="M64 122 Q82 112 101 124 V156 Q82 146 64 154Z"'),rgn('path','d="M138 122 Q120 112 101 124 V156 Q120 146 138 154Z"'),rgn('circle','cx="166" cy="140" r="17"'),rgn('path','d="M150 176 Q148 156 166 156 Q184 156 182 176Z"'),rgn('path','d="M150 62 Q152 40 168 40 Q184 40 186 62Z"')],
  deco43:FACEL(101,55,10,2.8)+C(91,55,8,'none',` stroke="${CK34}" stroke-width="2"`)+C(111,55,8,'none',` stroke="${CK34}" stroke-width="2"`)+cl34('M99 55 h4 M95 70 Q101 75 107 70',1.8)+cl34('M71 130 q12 -4 23 2 M71 138 q12 -4 23 2 M108 132 q12 -6 23 -2 M108 140 q12 -6 23 -2',1.5)+FACEL(166,138,5.4,2)+cl34('M162 145 Q166 149 170 145',1.5)+cl34('M168 40 V24 M24 44 v24 M30 44 v24 M36 46 v22 M42 44 v24 M24 88 v24 M30 90 v22 M36 88 v24',1.8)},
 {id:'ab33_bath',n:'溫溫泡湯',r:[rgn('rect',RCT),rgn('path','d="M0 150 H200 V200 H0Z"'),rgn('path','d="M10 150 V70 Q30 60 50 70 V150Z"'),rgn('path','d="M150 150 V70 Q170 60 190 70 V150Z"'),rgn('ellipse','cx="100" cy="122" rx="66" ry="14"'),...K2.r,rgn('path','d="M34 122 Q100 146 166 122 L156 180 Q100 194 44 180Z"'),rgn('path','d="M37 138 Q100 160 163 138 L161 148 Q100 170 39 148Z"'),rgn('circle','cx="52" cy="122" r="7"'),rgn('path','d="M138 118 q6 -8 12 0 q-2 8 -6 8 q-5 0 -6 -8Z"')],
  deco43:K2.l+cl34('M60 152 L64 184 M84 158 L86 188 M116 158 L114 188 M140 152 L136 184',1.8)+cl34('M34 52 q-8 -9 0 -18 q8 -8 0 -16 M168 48 q-8 -9 0 -18 q8 -8 0 -16',2.4)+cl34('M20 84 v50 M30 80 v56 M40 84 v50 M160 84 v50 M170 80 v56 M180 84 v50',1.4)}]})()};
const ALBC33={ab33_hello:['#DDF2FF','#A6DE8C','#FFD84E','#FFFFFF','#CDBDB0','#CDBDB0','#CDBDB0','#F4ECE4','#CDBDB0','#6E5A56','#F4ECE4','#FFD052','#CDBDB0','#CDBDB0','#FF8FA8','#B79AF2'],
 ab33_castle:['#FFF3DC','#F2C894','#6FB4F5','#6FB4F5','#FFCB3D','#8FDC9A','#8FDC9A','#FF7F86','#FF7F86','#B79AF2','#FFCB3D','#FF9F5A','#FFE27A','#FF8FA8','#7CC8F0','#FF9F5A'],
 ab33_medal:['#FFE9F0','#F0967A','#E8B455','#E8B455','#FFDD90','#FFDD90','#FFF8E8','#3FB673','#6FB4F5','#FFCB3D','#FFDD90','#FFDD90','#FFDD90','#FF8FA8','#7CC8F0'],
 ab33_flower:['#EFE8FF','#F2C894','#6ACB72','#FFE27C','#FFE27C','#F0604E','#6ACB72','#FFA63E','#3E9E58','#3E9E58','#E88A62','#F6A47E','#5FAE5A','#FFD84E','#FFD84E','#FFD84E','#FFD84E','#FFD84E','#F29A3A','#8FDC9A','#8FDC9A'],
 ab33_story:['#FFF1DC','#C6ADF8','#C98E56','#FF8FA8','#7CC8F0','#3F7D62','#D8BE94','#D8BE94','#FFFAF0','#FFFFFF','#FFFDF6','#FFF6E6','#CDBDB0','#FFD052','#FFD45E'],
 ab33_bath:['#DFF6EE','#D8C8A8','#8FCB9A','#8FCB9A','#A8E4EE','#9C7048','#9C7048','#C99A6C','#E3BF97','#FFA63C','#5FB85E','#D9A268','#9EA8B8','#FFD84E','#FFB3CC']};
const albThumb34=Q=>svgW('0 0 200 200',Q.r.map(([t,a],k)=>`<${t} ${a} fill="${(ALBC33[Q.id]||[])[k]||'#FFFFFF'}" stroke="${CK34}" stroke-width="4" stroke-linejoin="round"/>`).join('')+Q.deco43);
const albCover34=()=>shd(50,91,32,3.4)+R(20,11,62,78,'#E4607E',5)+R(20,11,60,76,'#FF8FA8',5)+R(20,11,8,76,'#E4607E',4)+R(33,18,42,42,'#FFFFFF',4)+`<svg x="35" y="20" width="38" height="38" viewBox="0 0 200 200">${albThumb34(ALB33.pals[0]).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`+P(heart34(54,72.6,7),'#FFF3D0')+hi(50,69,2,1.1,.8,-30)+SL('M36 72 h7 M65 72 h7','#FFD3DD',2)+`<g transform="rotate(30 84 70)">${R(80,48,8,30,'#6FB4F5',1.6)+P('M80 78 H88 L84 87Z','#FFE2BE')+R(80,44,8,5,'#FF8FA8',1.6)}</g>`;
/* 登記：ART33.item(id)／roomPlace／farm */
const wearI34=(k,boy)=>{   // 衣服圖示：掛在衣架上
 const Q={raincoat33:()=>P('M50 24 Q36 24 28 32 L16 54 L27 60 L33 50 V84 Q50 89 67 84 V50 L73 60 L84 54 L72 32 Q64 24 50 24Z',RC.c)+P('M37 27 Q50 40 63 27 Q66 34 60 38 Q50 43 40 38 Q34 34 37 27Z',RC.l)+SL('M50 41 V86',RC.c2,1.6)+[50,60,70].map(y=>C(54,y,2.2,'#FFFFFF')).join('')+tulip34(40,72,1.5,RC.pk)+tulip34(61.6,72,1.5,'#FF9F5A')+SL('M33.4 82 Q50 87 66.6 82',RC.bl,3)+P(heart34(60.4,51,3.8),RC.pk)+SL('M18 53.4 L27.6 58.6 M82 53.4 L72.4 58.6',RC.bl,2.6),
  bookworm33:()=>P('M50 24 Q38 24 30 30 L20 46 L30 53 L35 46 V60 H65 V46 L70 53 L80 46 L70 30 Q62 24 50 24Z',BW.st)+SL('M35 36 H65 M35 43 H65 M35 50 H65',BW.s2,2,' opacity=".85"')+SL('M39 27 L41 46 M61 27 L59 46',BW.c,4.4)+P(boy?'M36 44 H64 L67 88 H52.6 L50 68 L47.4 88 H33Z':'M36 44 H64 L74 86 Q50 91 26 86Z',BW.c)+SL('M36.6 46 H63.4',BW.l,2)+C(41,47.6,2,BW.ye)+C(59,47.6,2,BW.ye)+worm34(49.4,57,1.36)+SL(boy?'M34 85 h13 M53 85 h13':'M27 84 Q50 89 73 84',BW.l,2.4)}[k];
 return shd(50,93,28,3)+SL('M50 18 q0 -6 5 -6 q4.4 0 4.4 4 q0 4 -6 5 L50 23','#B0A4C8',2.4)+SL('M30 30 L50 22 L70 30','#C98E56',3)+Q()};
const SHOP33I={
 raincoat33:()=>I34(wearI34('raincoat33')),b_raincoat33:()=>I34(wearI34('raincoat33',1)),bookworm33:()=>I34(wearI34('bookworm33')),b_bookworm33:()=>I34(wearI34('bookworm33',1)),
 bow33:()=>I34(shd(50,82,28,3)+`<g transform="translate(50 50) scale(3)">${clipH34().replace(/translate\(86 25\)/,'translate(0 0)').replace(/<path d="[^"]*" fill="#FFFFFF"\/>\s*$/,'').replace(/<path d="[^"]*" fill="#FFFFFF"\/>\s*$/,'')}</g>`+[[80,24,6],[22,30,4.4],[84,66,3.6]].map(([x,y,r])=>P(starP(x,y,r,r*.36,4),'#FFD45E')).join('')),
 b_heart33:()=>I34(shd(50,88,26,3)+C(50,50,31,'#F0A92A')+C(50,48.6,31,'#FFD45E')+C(50,48.6,25,'#FFFFFF')+P(heart34(50,51,16),'#FF6F8E')+hi(41,42,4,2.2,.7,-32)+hi(34,30,7,3,.7,-36)),
 knit33:()=>I34(shd(50,86,32,4)+`<g transform="translate(50 47) scale(1.24) translate(-60 -21)">${knitCap34()}</g>`),
 pillow33:()=>I34(pillowH34()),phone33:()=>I34(phoneB34()),daisy33:()=>I34(seedD34()),onsen33:()=>I34(onsenI34()),soap33:()=>I34(soap34()),wand33:()=>I34(wand34()),
 alb33_pals:()=>I34(albCover34()),mk33_card:()=>I34(shd(50,95,30,3)+crI34('card33','#FFE9B8')),mk33_puppet:()=>I34(shd(50,95,24,3)+crI34('puppet33','#E6B47C')),ck33_cookie:()=>I34(cookie34()),cook33_cookie:()=>I34(cookie34()),tower33_garden:()=>I34(garden34()),play33:()=>I34(playI34())};
const SHOP33N={raincoat33:'春天小雨衣',b_raincoat33:'春天小雨衣',bookworm33:'小書蟲吊帶裝',b_bookworm33:'小書蟲吊帶裝',bow33:'亮亮愛心髮夾',b_heart33:'愛心徽章',knit33:'毛球毛線帽',pillow33:'愛心抱枕',phone33:'紙杯小電話亭',daisy33:'小雛菊種子',onsen33:'水豚溫泉木桶',soap33:'愛心肥皂盤',wand33:'泡泡魔棒',alb33_pals:'好朋友塗色本',mk33_card:'立體愛心卡',mk33_puppet:'紙袋小手偶',ck33_cookie:'愛心餅乾',tower33_garden:'城堡花園',play33:'寵物遊戲室'};

/* ---- x_css33：第十三季的部位動畫（class 前綴 a34x）；只動部位、整隻不放大縮小。lite／減少動態一律停 ---- */
const CSS33=`.a34xear{animation:a34xEar 6.4s ease-in-out infinite}@keyframes a34xEar{0%,80%,100%{transform:rotate(0)}84%{transform:rotate(-9deg)}88%{transform:rotate(4deg)}92%{transform:rotate(-4deg)}}
.a34xear2{animation-delay:-2.6s;animation-duration:7.8s}
.a34xst{animation:a34xSt 4s ease-in-out infinite;opacity:0}@keyframes a34xSt{0%{opacity:0;transform:translateY(6px)}30%{opacity:.95}100%{opacity:0;transform:translateY(-10px)}}
@media (prefers-reduced-motion:reduce){.a34xear,.a34xst{animation:none!important}.a34xst{opacity:.9}}
body.lite .a34xear,body.lite .a34xst{animation:none!important}body.lite .a34xst{opacity:.9}`;

/* ---- y_export33：掛到 window.ART33（保留 3.2 的 zoo／visitor／part／kid…，只加新的） ---- */
G.PET73=PET73;G.PET73_NAME={capy33:'小水豚溫溫'};
const ART33=G.ART33=G.ART33||{};const _h33=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const POSE33=['stand','wave','happy','sad','hold','sit','run','talk'];
// 沒有的姿勢用最接近的
const PNEAR33={push:'hold',carry:'hold',give:'hold',read:'hold',point:'wave',clap:'happy',jump:'happy',cheer:'happy',walk:'run',cry:'sad',shy:'stand',down:'stand',front:'stand'};
const FR33=Object.assign({},FRS33,FRA33,FRM33);
// 介面（common33）：friend(id,{pose,ear,back})；也收 friend(id,'wave')。沒有的 id 回傳 ''（對方走退路）；沒畫的姿勢先用 stand
const opt33=o=>typeof o==='string'?{pose:o}:(o||{});
const pose33=(id,p)=>{p=p||'stand';return POSE33.includes(p)?p:(PNEAR33[p]||'stand')};
// 之後幾段（商店、小客人的禮物…）的圖登記在這裡，ART33.item(id) 就拿得到
const ITEMX33=ART33.ITEMX=ART33.ITEMX||{};Object.keys(SHOP33I).forEach(k=>{ITEMX33[k]=SHOP33I[k]});
Object.assign(ART33,{
 friendIn:(id,o)=>{o=opt33(o);if(o.pose==='shy')o=Object.assign({},o,{pose:'stand',ear:'down'});return _h33(FR33,id)?FR33[id](pose33(id,o.pose),o):''},
 friend:(id,o)=>{const s=ART33.friendIn(id,o);return s?svgW('0 0 100 100',s,'a34fr a34-'+id):''},
 FRIEND_NAME:Object.assign(ART33.FRIEND_NAME||{},FRS33_NAME,{moon73a:'月亮班小貓',moon73b:'月亮班小鴨',moon73c:'月亮班小熊'}),
 ITEM_NAME:Object.assign(ART33.ITEM_NAME||{},{wrist33:'友誼手環',capy33:'小水豚溫溫'},SHOP33N),
 item:id=>id==='wrist33'?S73X.ICON.wrist33:id==='capy33'?PET73.capy33():/^piece(33_)?([1-5])$/.test(id)?pieceSVG34(+id.slice(-1)):id==='heart33'?heartSVG34([1,2,3,4,5]):/^tw33_/.test(id)?flag34(id):(ITEMX33[id]?ITEMX33[id]():''),
 piece:k=>pieceSVG34(+k),PIECE_NAME:PCN,heart:got=>heartSVG34(got||[1,2,3,4,5]),
 card:w=>card34(w),CARDS:Object.keys(CARD33),chic:c=>chic34(+c),cert:()=>certArt34(),certHTML:o=>certHTML34(o),
 list33:()=>({friends:Object.keys(FR33),poses:POSE33,props:Object.keys(PROP34),ears:['down','half','up'],cards:Object.keys(CARD33),items:['wrist33','capy33','heart33','piece1～5'].concat(Object.keys(FLG33).map(k=>'tw33_'+k),Object.keys(ITEMX33)),wear:Object.keys(S73DRESS)})});
ART33.roomPlace=roomPlace34;ART33.roomThumb=roomThumb34;ART33.ROOMPOS=ROOMPOS33;ART33.ROOMSLOT33={pillow33:'h33',phone33:'h33'};ART33.farm=(id,k)=>FARM34[id]?svgW('0 0 100 100',FARM34[id](Math.max(0,Math.min(3,k|0))),'a34farm'):'';
ART33.cookie={base:(x,y,k)=>cookP34(x,y,k),jam:(x,y,k,c)=>jam34(x,y,k,c),JAMS:Object.keys(JAM34),fruit:(id,x,y,k)=>FRU34[id]?FRU34[id](x,y,k):'',FRUITS:Object.keys(FRU34)};
PET73.toy={onsen33:()=>svgW('0 0 100 100',onsenI34(),'p33toy')};PET73.TUB=TUB34;G.ALB33={pals:ALB33.pals,COLORS:ALBC33,thumb:albThumb34};
// 給 B33 其他檔用的畫圖工具（n34b3～n34b5）
G.B34KIT={n,uid,lg,rg,T,R,C,E,P,SL,hi,eye,eyes34,mouth34,arms34,legs34,fin34,sit34,neck34,body,headBall,headG,cheek,smile,openM,happyEyes,starP,star5,heart34,mixc,lt,dk,shd,cloud,arm,armB34,prop34,PROP34,svgW,D2R,hi34:hi,st34,ht34,bub34,fr34,nest34,daisy34,blk34,bubs34};
G.G33ART=G33ART;G.COL33={P:COL33,DEMO:COL33DEMO};G.CR33={NEWCR:NEWCR33,NEWSAMPLE:NEWSAMPLE33,GIFTK:{cr33_band:'bracelet33',mk33_card:'card33',mk33_puppet:'puppet33'}};
G.S73=Object.assign(G.S73||{},S73X);
if(typeof document!=='undefined'){try{if(!document.getElementById('a34xcss')){const st=document.createElement('style');st.id='a34xcss';st.textContent=CSS33+CERTCSS33;(document.head||document.documentElement).appendChild(st)}}catch(e){}}

}catch(e){try{console.log("n34b_art",e);G.__n34berr=String(e&&e.stack||e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);
