/* ================= 3.2 第十二季美術 ART32（n32e_art.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始碼 qa/v32/b32/src/*.js，用 qa/v32/b32/tools/asm.py 組成，不要直接改。介面說明 dev/art32_api.txt。
 * 純美術：載入時只把 ART32、BG66、PET66、S66 掛在 window，不改遊戲（S66.hook() 由之後的 n32g 呼叫）。a0～a6 是照 3.1 B31 複製的小幫手。 */
(function(G){try{
/* ---- a0_lib：共用小工具（照 3.1 B31 的 a_lib 複製，id 前綴改 a32；3.2 B32） ---- */
const n=v=>{const x=Math.round(+v*10)/10;return Object.is(x,-0)?'0':String(x)};
// 故事用（NK）：場景裡不畫小朋友和玩偶（主角、朋友、寵物會站在前面，蓋住只剩半截會怪怪的）。畫場景的時候才打開
let NK=false;
let U=0;const uid=p=>'a32'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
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

/* ---- a1_help：照 3.1 B31 的 b_help.js 原樣複製（場景、角色共用小幫手；class 沿用 a31x，CSS 由 n31e 提供） ---- */
/* ---- b_help：場景小幫手（照 B30 f_scenes／f_scenes2 的小幫手，class 前綴改 a31x） ---- */
const sc=(W,H)=>{const Pp=H>W;return {Pp,s:Pp?Math.min(W/330,H/640):Math.min(W/800,H/450)}};
const skyBG=(W,H,c1,c2,c3)=>{const g=uid('sk');return `<defs>${lg(g,c3?[[0,c1],[.6,c2],[1,c3]]:[[0,c1],[1,c2]])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`)};
const sunAt=(x,y,s)=>`<g${A('rd4tw',0,7)}>${C(x,y,50*s,'#FFF4C8',' opacity=".5"')}</g>`+C(x,y,26*s,'#FFE6A0')+C(x-7*s,y-7*s,8*s,'#FFFFFF',' opacity=".55"');
const clouds=(W,H,s,seed,k=5,y0=.06,y1=.3,op=.95)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-300+r()*(W+600),y=H*(y0+r()*(y1-y0));d+=`<g${A('rd4dr',-r()*40,40+r()*30)}>${cloud(x,y,s*(.5+r()*.5),'#FFFFFF',op)}</g>`}return d};
const birds=(x,y,s,c)=>`<g${A('rd4dr',-3,30)}>${bird(x,y,s*1.4,c)+bird(x+22*s,y+8*s,s*1.1,c)+bird(x-18*s,y+12*s,s,c)}</g>`;
const hills=(W,gy,s,c,amp,seed,op=1)=>{const r=rng(seed);let d=`M-400 ${n(gy)}`;const k=9;for(let i=0;i<=k;i++){const x=-400+(W+800)*i/k,y=gy-amp*s*(.4+r()*.8);d+=` Q${n(x-(W+800)/k/2)} ${n(y-amp*s*.3)} ${n(x)} ${n(y)}`}return P(d+` V${n(gy+40*s)} H-400Z`,c,op<1?` opacity="${op}"`:'')};
const groundB=(W,H,gy,c1,c2,curve=0)=>{const g=uid('gb');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+P(`M-400 ${n(gy)} Q${n(W/2)} ${n(gy-curve)} ${n(W+400)} ${n(gy)} V${n(H+10)} H-400Z`,`url(#${g})`)};
const tuft=(x,y,s,c='#5DAA5A')=>T(x,y,s,P('M-8 0 Q-6 -10 -3 -2 Q-1 -14 1 -2 Q4 -11 6 -1 Q8 -6 9 0Z',c));
const flower=(x,y,s,c)=>T(x,y,s,SL('M0 0 V-10','#5DAA5A',1.6)+[0,72,144,216,288].map(a=>C(4*Math.cos(a*D2R),-12+4*Math.sin(a*D2R),3,c)).join('')+C(0,-12,2.2,'#FFE08A'));
const flowersRow=(W,H,y,s,seed,k=10,cols=['#FF9AB8','#FFCB4D','#B8A4F4','#FFFFFF'])=>{const r=rng(seed);let d='';s*=1.7;k=Math.round(k*1.4);for(let i=0;i<k;i++){const x=-300+r()*(W+600);if(x>W*.3&&x<W*.7)continue;d+=flower(x,y+r()*20*s,s*(.8+r()*.5),cols[i%cols.length])+tuft(x+12*s,y+14*s+r()*10*s,s)}return d};
const butterfly=(x,y,s,c,dl=0)=>(s*=1.6,0)||`<g${A('a31xbf',dl,7+dl)}>${T(x,y,s,E(-4,-2,4.4,3.4,c,' transform="rotate(-25 -4 -2)"')+E(4,-2,4.4,3.4,c,' transform="rotate(25 4 -2)"')+E(-3,3,3,2.2,lt(c,.3))+E(3,3,3,2.2,lt(c,.3))+R(-.7,-4,1.4,8,'#5A4A6A',.7))}</g>`;
// 小動物路人（圓潤全身，很小，左右慢慢走、會眨眼）
const critter=(x,y,s,kind,c,o={})=>{if(window.MK5&&!window.C5off&&typeof window.__MK31==='function')try{const cs=['#7EC6F0','#FF9AB8','#FFD95A','#8AD6AC','#B8A4F4'],m=window.__MK31(kind==='bunny'||kind==='cat'?kind:'bear',{c,cl:o.bag||cs[Math.abs(Math.round(x*7+y))%5],headX:o.hat?`<path d="M36.6 27.4C38 18.6 43.4 14.6 50 14.6C56.6 14.6 62 18.6 63.4 27.4C56 24.4 44 24.4 36.6 27.4Z" fill="${o.hat}"/>`:''}),i=m.indexOf('>')+1,j=m.lastIndexOf('</svg>'),q=s*.8;const g=`<g transform="translate(${n(x)} ${n(y)}) scale(${q.toFixed(3)}) translate(-50 -95)">${m.slice(i,j)}</g>`;return o.walk===false?g:`<g${A('a31xwk',-(o.dl||0),o.du||18)}>${g}</g>`}catch(e){console.log('critter5',e)}s*=1.9;const ear=kind==='bunny'?E(-4,-30,2.6,7,c)+E(4,-30,2.6,7,c)+E(-4,-30,1.2,4.6,'#FFC8D4')+E(4,-30,1.2,4.6,'#FFC8D4'):kind==='cat'?P('M-9 -24 L-7 -32 L-2 -27Z M9 -24 L7 -32 L2 -27Z',c):C(-7,-26,3.4,c)+C(7,-26,3.4,c);
 const body=E(-3,-1,3,1.6,dk(c,.15))+E(3,-1,3,1.6,dk(c,.15))+E(0,-8,8,8,c)+E(0,-6,4.6,4.4,'#FFF6EA',' opacity=".8"')+(o.bag?R(5,-12,6,7,o.bag,2):'')+ear+C(0,-20,9,c)+hi(-3,-25,3,1.6,.4)+
  `<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3.2,-20,1.3,'#2A1E36')+C(3.2,-20,1.3,'#2A1E36')}</g>`+cheek(-5.6,-17,1.6,.6)+cheek(5.6,-17,1.6,.6)+smile(0,-17,1.6,1.2,'#5A2A3A',.8)+(o.hat?P('M-8 -27 Q0 -34 8 -27Z',o.hat):'');
 const inner=T(x,y,s,shd(0,0,8,1.6)+body);return o.walk===false?inner:`<g${A('a31xwk',-(o.dl||0),o.du||18)}>${inner}</g>`};
const lantern=(x,y,s,c)=>(s*=1.5,0)||`<g${A('rd4sw',-(x%5),5)}>${T(x,y,s,SL('M0 -12 V0','#8A6A4A',1.2)+E(0,8,8,9,c)+E(0,8,8,9,'#FFFFFF',' opacity=".12"')+R(-4,-1,8,2.4,'#FFCB4D',1)+R(-4,15,8,2.4,'#FFCB4D',1)+SL('M0 17 V22','#FFCB4D',1.2)+hi(-3,5,2,3.4,.5))}</g>`;
const bunting=(x1,y1,x2,y2,sag,s,cols,flags)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#B8A8D8',1.4*s);const k=Math.max(3,Math.round(Math.abs(x2-x1)/(26*s)));
 for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2;
  if(flags){const c=flags[i%flags.length];d+=`<g${A('a31xfl',-(i%4),3.4)}>${T(x-9*s,y,s*.15,flagIn(c))}</g>`}else d+=`<g${A('a31xfl',-(i%4),3.4)}>${P(`M${n(x-7*s)} ${n(y)} L${n(x+7*s)} ${n(y)} L${n(x)} ${n(y+14*s)}Z`,cols[i%cols.length])}</g>`}return d};
const stall=(x,y,s,c1,c2,goods)=>{s*=1.4;let d=R(-34,-48,4,48,'#A8743E')+R(30,-48,4,48,'#A8743E')+R(-38,-22,76,22,'#C8925A',3)+R(-38,-22,76,4,'#E0B07A',2);
 for(let i=0;i<6;i++)d+=P(`M${-40+i*13.4} -62 h13.4 v14 q-6.7 6 -13.4 0z`,i%2?c1:c2);d+=R(-40,-66,80,6,c1,3)+hi(-30,-62,6,1.4,.4);
 const gc=goods||['#FFB84A','#FF7A6A','#8ED27A'];for(let i=0;i<9;i++)d+=C(-28+(i%5)*13+(i>4?6:0),-26-(i>4?7:0),5.2,gc[i%gc.length])+hi(-30+(i%5)*13+(i>4?6:0),-28-(i>4?7:0),1.6,1,.5);
 return T(x,y,s,shd(0,2,42,4)+d)};
const house=(x,y,s,w,h,c,roof,win='#BFE6FA')=>{s*=1.3;let d=R(-w/2,-h,w,h,c,2)+P(`M${-w/2-4} ${-h} L0 ${-h-w*.42} L${w/2+4} ${-h}Z`,roof)+R(-6,-16,12,16,dk(c,.25),6);
 for(let r=0;r<Math.floor((h-20)/18);r++)for(let k=0;k<2;k++)d+=R(-w/2+6+k*(w-22),-h+8+r*18,10,11,win,2)+R(-w/2+5+k*(w-22),-h+18+r*18,12,2,'#FFFFFF',1);return T(x,y,s,d+hi(-w/2+5,-h+6,2,h*.3,.25))};
const railing=(W,y,s,c='#C8925A')=>{let d=R(-400,y,W+800,5*s,c,2*s)+R(-400,y+18*s,W+800,4*s,c,2*s);for(let x=-400;x<W+400;x+=34*s)d+=R(x,y,4*s,34*s,dk(c,.1),2*s);return d+R(-400,y,W+800,1.6*s,'#FFFFFF',0,' opacity=".35"')};
const water=(W,y0,y1,c1,c2,s,seed)=>{const g=uid('wa');const r=rng(seed);let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,y0,W+800,y1-y0,`url(#${g})`);
 for(let i=0;i<14;i++){const x=-300+r()*(W+600),y=y0+10*s+r()*(y1-y0-14*s);d+=`<g${A('rd4tw',-r()*3,3+r()*2)}>${SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-4*s)} ${n(16*s)} 0`,'#FFFFFF',1.8*s,' opacity=".6"')}</g>`}return d};
const fish=(x,y,s,c)=>`<g${A('a31xwk',-x%7,12)}>${T(x,y,s,E(0,0,7,4.4,c)+P('M6 0 l6 -4 v8z',c)+C(-3,-1,1.2,'#2A1E36'))}</g>`;
const ship=(x,y,s,o={})=>`<g${A('rd4bob',0,5)}>${T(x,y,s,(o.beam?P('M14 44 L-10 120 H74 L50 44Z','#FFF6C8',' opacity=".35"'):'')+shipIn())}</g>`;
const gearSh=(x,y,r,c,teeth,spin)=>{let t='';for(let i=0;i<teeth;i++)t+=R(-r*.14,-r-r*.18,r*.28,r*.36,c,r*.05,` transform="rotate(${n(i*360/teeth)})"`);
 const inner=t+C(0,0,r,c)+C(0,0,r*.7,dk(c,.08))+C(0,0,r*.22,lt(c,.4))+[0,60,120,180,240,300].map(a=>C(r*.45*Math.cos(a*D2R),r*.45*Math.sin(a*D2R),r*.1,lt(c,.25))).join('')+hi(-r*.4,-r*.45,r*.3,r*.12,.4,-30);
 return T(x,y,1,spin?`<g class="a31xspin" style="animation-duration:${Math.abs(spin)}s${spin<0?';animation-direction:reverse':''}">${inner}</g>`:inner)};
const acacia=(x,y,s)=>T(x,y,s,P('M-2 0 Q-2 -24 -10 -40 M2 0 Q2 -24 10 -40','none',' stroke="#8A5E3A" stroke-width="4" stroke-linecap="round"')+E(0,-44,40,8,'#6AA84E')+E(-12,-48,22,6,'#7CBC5A')+E(14,-47,18,5,'#7CBC5A')+hi(-14,-49,8,1.4,.3));
const dune=(W,gy,s,c,amp,seed)=>hills(W,gy,s,c,amp,seed);
const jeep=(x,y,s)=>T(x,y,s,shd(0,2,46,4)+R(-42,-30,84,24,'#E8B84A',8)+P('M-26 -30 L-18 -52 H22 L30 -30Z','#D8A83A')+R(-16,-48,15,15,'#E4F8FF',2)+R(2,-48,15,15,'#E4F8FF',2)+R(-44,-16,88,5,'#C8963A',2)+C(-24,-6,11,'#5A4A6A')+C(24,-6,11,'#5A4A6A')+C(-24,-6,4.4,'#C8C0D8')+C(24,-6,4.4,'#C8C0D8')+R(42,-28,8,12,'#5A4A6A',3)+hi(-32,-25,8,2,.5));
const zebra=(x,y,s)=>T(x,y,s,E(0,-14,12,8,'#FFFFFF')+SL('M-6 -21 v13 M-1 -22 v14 M4 -21 v13','#4A4050',2)+E(12,-22,4,6,'#FFFFFF',' transform="rotate(30 12 -22)"')+C(15,-27,4,'#FFFFFF')+C(16.4,-28,.9,'#2A1E36')+R(-9,-8,2.6,10,'#FFFFFF',1)+R(6,-8,2.6,10,'#FFFFFF',1)+R(-9,0,2.6,2,'#4A4050',1)+R(6,0,2.6,2,'#4A4050',1));
const giraffe=(x,y,s)=>T(x,y,s,E(0,-22,12,7,'#FFCB4D')+P('M6 -26 L12 -54 L17 -53 L12 -24Z','#FFCB4D')+E(16,-56,6,4,'#FFCB4D')+SL('M14 -60 v-4 M18 -60 v-4','#C8822A',1.4)+C(17,-56,.9,'#2A1E36')+[[-4,-22],[4,-24],[10,-40],[-8,-20],[13,-48]].map(([a,b])=>E(a,b,2.4,1.8,'#E8962A')).join('')+R(-9,-17,2.6,17,'#F2B840',1)+R(7,-17,2.6,17,'#F2B840',1));
const wildebeest=(x,y,s)=>T(x,y,s,E(0,-10,9,5.4,'#6A5A62')+E(9,-12,3.4,4,'#6A5A62')+R(-6,-6,1.8,7,'#6A5A62')+R(4,-6,1.8,7,'#6A5A62')+SL('M8 -16 l-2 -3 M11 -16 l2 -3','#6A5A62',1));
const umbrella=(x,y,s,c1,c2)=>T(x,y,s,R(-1.6,-60,3.2,60,'#E8E0EA')+P('M-36 -56 Q0 -84 36 -56Z',c1)+P('M-12 -56 Q-6 -78 0 -78 Q6 -78 12 -56Z',c2)+P('M-36 -56 Q-24 -62 -12 -56 Q0 -62 12 -56 Q24 -62 36 -56','none',` stroke="${dk(c1,.1)}" stroke-width="1"`));
const sandcastle=(x,y,s)=>T(x,y,s,R(-20,-18,40,18,'#F2D08A',2)+R(-24,-30,12,30,'#F2D08A',2)+R(12,-30,12,30,'#F2D08A',2)+R(-6,-36,12,18,'#F8DC9A',2)+SL('M0 -36 V-46','#C89A6A',1.2)+P('M0 -46 L8 -43 L0 -40Z','#FF8A9A')+R(-4,-10,8,10,'#D8B070',4));
const crab=(x,y,s)=>`<g${A('a31xwk',-2,9)}>${T(x,y,s,E(0,-5,8,5.4,'#FF7A6A')+C(-9,-9,3,'#FF7A6A')+C(9,-9,3,'#FF7A6A')+SL('M-5 -1 l-4 3 M5 -1 l4 3','#E8604E',1.4)+C(-3,-11,1.8,'#FFFFFF')+C(3,-11,1.8,'#FFFFFF')+C(-3,-11,.9,'#2A1E36')+C(3,-11,.9,'#2A1E36')+cheek(-5,-5,1.4,.7)+cheek(5,-5,1.4,.7))}</g>`;
const kiwiBird=(x,y,s)=>T(x,y,s,E(0,-10,10,9,'#A8865E')+SL('M8 -14 Q16 -10 20 -6','#E8C89A',1.6)+C(5,-14,1.2,'#2A1E36')+SL('M-3 -1 v4 M3 -1 v4','#E8A860',1.4));
const bush=(x,y,s,c)=>T(x,y,s,C(-14,-8,14,dk(c,.08))+C(10,-10,16,c)+C(-2,-18,14,lt(c,.12))+C(22,-4,10,dk(c,.12))+hi(-4,-24,5,2.4,.35)+[[-8,-14],[12,-18],[4,-6]].map(([a,b])=>C(a,b,2.2,'#FFFFFF',' opacity=".55"')).join(''));
const fgC=(W,H,s,c='#5DAA5A',fc=['#FF9AB8','#FFCB4D','#FFFFFF'])=>{let d='';const y=H+6*s;
 d+=bush(-40*s,y,s*2.6,c)+bush(W*.03,y+10*s,s*2,dk(c,.06))+bush(W+40*s,y,s*2.6,c)+bush(W*.97,y+12*s,s*2,dk(c,.06));
 [[.01,-50],[.07,-30],[.95,-48],[.9,-26]].forEach(([x,dy],i)=>d+=flower(W*x,y+dy*s,s*1.8,fc[i%fc.length]));return d};
// 大地圖般的格子路面
const cobble=(W,H,gy,s,c1,c2)=>{let d=groundB(W,H,gy,c1,c2);const r=rng(57);for(let i=0;i<60;i++){const x=-300+r()*(W+600),y=gy+8*s+r()*(H-gy);d+=E(x,y,7*s,3*s,'#FFFFFF',' opacity=".14"')}return d};
const starsTw=(W,H,s,seed,k,y1)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-200+r()*(W+400),y=r()*H*y1;d+=`<g${A('rd4tw',-r()*3,2.6+r()*2)}>${P(star5(x,y,(3+r()*4)*s),['#FFE08A','#FFFFFF','#FFB8D8','#B8E4FF'][i%4])}</g>`}return d};
// 五位筆友站成一排（場景用；部位會動）

// ---- 小幫手 ----
const seaTex=(W,y0,y1,s,seed)=>{const r=rng(seed);let d='';for(let i=0;i<22;i++){const x=-380+r()*(W+760),y=y0+8*s+r()*(y1-y0-10*s),w=(10+r()*26)*s;d+=SL(`M${n(x)} ${n(y)} h${n(w)}`,'#FFFFFF',1.4*s,` opacity="${(.25+r()*.3).toFixed(2)}"`)}
 for(let i=0;i<8;i++){const x=-300+r()*(W+600),y=y0+r()*(y1-y0);d+=`<g${A('rd4tw',-r()*3,2+r()*2)}>${P(star5(x,y,2.6*s),'#FFFFFF',' opacity=".8"')}</g>`}return d};
const foam=(W,y,s,dl=0)=>{let p=`M-400 ${n(y)}`;for(let x=-400;x<W+400;x+=30*s)p+=` q${n(7.5*s)} ${n(-5*s)} ${n(15*s)} 0 q${n(7.5*s)} ${n(5*s)} ${n(15*s)} 0`;return `<g${A('a31xswim',dl,7)}>${SL(p,'#FFFFFF',3*s,' opacity=".85"')}</g>`};
const sandTex=(W,H,y0,s,seed)=>{const r=rng(seed);let d='';for(let i=0;i<40;i++){const x=-380+r()*(W+760),y=y0+6*s+r()*(H-y0);d+=C(x,y,(.8+r()*1.4)*s,i%3?'#D8B070':'#FFFFFF',' opacity=".45"')}
 for(let i=0;i<8;i++){const x=-300+r()*(W+600),y=y0+14*s+r()*(H-y0-20*s);d+=SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-3*s)} ${n(16*s)} 0`,'#D8B070',1.2*s,' opacity=".5"')}return d};
const grassTex=(W,H,y0,s,seed,c='#5DA855')=>{const r=rng(seed);let d='';for(let i=0;i<46;i++){const x=-380+r()*(W+760),y=y0+8*s+r()*(H-y0);d+=SL(`M${n(x)} ${n(y)} l${n(-2*s)} ${n(-5*s)} M${n(x)} ${n(y)} l${n(2*s)} ${n(-6*s)}`,c,1.2*s,' opacity=".45"')}return d};
const rowBoat=(x,y,s,o={})=>`<g${A('a31xswim',o.dl||0,o.du||9)}>${T(x,y,s,shd(0,6,26,3,.18)+P('M-24 0 H24 Q20 9 0 10 Q-20 9 -24 0Z',o.bc||'#C8834A')+R(-24,-2,48,3,lt(o.bc||'#C8834A',.2),1.4)+
 E(0,-8,7,7,o.c||'#C8A07A')+C(0,-17,6.4,o.c||'#C8A07A')+C(-4,-22,2.4,o.c||'#C8A07A')+C(4,-22,2.4,o.c||'#C8A07A')+C(-2,-17.6,.9,'#2A1E36')+C(2,-17.6,.9,'#2A1E36')+cheek(-3.6,-15,1.3,.6)+cheek(3.6,-15,1.3,.6)+(o.hat?P('M-7 -21 Q0 -28 7 -21Z',o.hat):'')+
 `<g class="a31xoar" style="transform-box:fill-box;transform-origin:50% 10%">${SL('M4 -10 L16 8','#9A6A3A',1.8)+E(17,9,2.4,4,'#9A6A3A',' transform="rotate(-30 17 9)"')}</g>`)}</g>`;
const gullFly=(x,y,s,dl=0)=>`<g${A('rd4dr',-dl,30+dl*2)}>${T(x,y,s,`<g class="a31xflap" style="transform-box:fill-box;transform-origin:100% 100%">${P('M0 0 Q-8 -8 -16 -4 Q-8 -3 0 2Z','#FFFFFF')}</g><g class="a31xflap" style="transform-box:fill-box;transform-origin:0% 100%;animation-direction:reverse">${P('M0 0 Q8 -8 16 -4 Q8 -3 0 2Z','#FFFFFF')}</g>`+E(0,1,4,2.4,'#FFFFFF')+P('M3 0 l3 .6 l-3 .8z','#FFB84A')+P('M-16 -4 l3 1 M16 -4 l-3 1','none',' stroke="#A8B4C8" stroke-width="1.4"'))}</g>`;
const gullStand=(x,y,s)=>T(x,y,s,shd(0,0,7,1.4)+SL('M-2 0 V-5 M2 0 V-5','#FFB84A',1.2)+E(0,-9,6,5,'#FFFFFF')+P('M-6 -10 Q-2 -6 4 -8 L2 -12Z','#A8B4C8')+C(4,-15,3.6,'#FFFFFF')+C(5,-15.6,.8,'#2A1E36')+P('M7 -15 l4 .8 l-4 .8z','#FFB84A'));
const monkeyHang=(x,y,s,c='#A8744E',dl=0)=>`<g class="a31xhang" style="transform-box:fill-box;transform-origin:50% 0%;animation-delay:-${dl}s">${T(x,y,s,SL('M0 -40 V-16','#4E9A50',2.4)+SL('M0 -16 L-2 -6',c,3)+C(-2,-5,2.4,c)+E(0,6,8,9,c)+E(0,8,4.6,5,'#F6D8B8')+SL('M6 10 Q16 14 12 22 Q8 26 12 28',c,2.2)+SL('M-5 12 l-4 6 M5 13 l3 6',c,3)+
 C(-8,-2,3,c)+C(8,-2,3,c)+C(-8,-2,1.6,'#F6D8B8')+C(8,-2,1.6,'#F6D8B8')+C(0,-3,7.6,c)+E(0,-2,5.4,4.6,'#F6D8B8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-2.4,-4,1.1,'#2A1E36')+C(2.4,-4,1.1,'#2A1E36')}</g>`+SL('M-1.6 0 Q0 1.4 1.6 0','#7A4E2E',.8))}</g>`;
const parrot=(x,y,s,c1='#E8503A',c2='#FFCB4D',c3='#4FA8E8')=>T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+P('M-2 -2 Q-6 10 -4 18 L0 10 L4 18 Q6 10 2 -2Z',c3)+E(0,-8,6,8,c1)+E(-2,-6,3,5,c2,' opacity=".9"')+C(1,-16,5,c1)+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(2.6,-17,1.4,'#FFFFFF')+C(2.8,-17,.8,'#2A1E36')}</g>`+P('M5 -16 Q10 -15 8 -11 Q6 -13 4 -13Z','#F2E2C8')+SL('M-2 2 v3 M2 2 v3','#5A4A4A',1));
const toucan=(x,y,s)=>T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+E(0,-6,6,9,'#2E2E3E')+E(1,-10,4,4,'#FFF6D8')+C(1,-15,5,'#2E2E3E')+C(2.6,-16,1.2,'#FFFFFF')+P('M5 -17 Q18 -17 18 -12 Q14 -10 5 -12Z','#FFA03A')+P('M5 -14 Q14 -12 18 -12 Q12 -10 5 -12Z','#FFD24A')+P('M-3 2 L-1 10 L1 2Z','#2E2E3E'));
const sheepG=(x,y,s,dl=0)=>`<g${A('a31xwk',-dl,26)}>${T(x,y,s,shd(0,4,10,2)+R(-6,0,2,5,'#5A4A5E',1)+R(4,0,2,5,'#5A4A5E',1)+E(0,-4,9,6.4,'#FFFFFF')+C(-5,-8,4,'#FFFFFF')+C(2,-9,4.4,'#FFFFFF')+C(6,-6,3.6,'#FFFFFF')+E(10,-2,3.4,2.8,'#5A4A5E')+C(11,-2.6,.6,'#FFFFFF'))}</g>`;
const cow=(x,y,s,dl=0)=>`<g${A('a31xwk',-dl,34)}>${T(x,y,s,shd(0,4,13,2)+[-8,-3,4,9].map(a=>R(a-1,-1,2.4,6,'#E8E0E8',1)).join('')+E(0,-6,13,7,'#FFFFFF')+E(-4,-8,4,3,'#5A4A5E')+E(5,-5,3,2.4,'#5A4A5E')+E(14,-9,5,4.4,'#FFFFFF')+E(17,-7,3,2.2,'#FFC8D4')+C(13,-11,.8,'#2A1E36')+P('M11 -13 l-2 -3 M15 -13 l1 -3','none',' stroke="#C8B8A8" stroke-width="1.2"'))}</g>`;
const swan=(x,y,s,dl=0)=>`<g${A('a31xswim',dl,10)}>${T(x,y,s,E(0,2,14,2,'#FFFFFF',' opacity=".4"')+P('M-12 0 Q-12 -8 0 -6 Q8 -6 10 -2 Q10 2 0 2 Q-10 2 -12 0Z','#FFFFFF')+SL('M6 -4 Q8 -14 4 -18','#FFFFFF',3)+C(4,-18,3,'#FFFFFF')+P('M6 -19 l4 1 l-4 1.4z','#FFA03A')+C(4.6,-19,.6,'#2A1E36'))}</g>`;
const smoke=(x,y,s)=>[0,1,2].map(i=>`<g${A('rd4up',-i*3,9)}>${C(x+i*3*s,y,(5+i*2)*s,'#FFFFFF',' opacity=".75"')}</g>`).join('');
const cabin=(x,y,s,c='#B57A48')=>T(x,y,s,shd(0,2,34,4)+R(-28,-30,56,30,c,2)+[0,1,2,3].map(i=>R(-28,-26+i*7,56,1.4,dk(c,.15))).join('')+P('M-34 -30 L0 -50 L34 -30Z','#C8504A')+R(14,-52,7,14,'#8A6A5A')+R(-20,-24,12,10,'#FFE8A0',1.6)+R(8,-24,12,10,'#FFE8A0',1.6)+R(-5,-16,10,16,dk(c,.25),3))+smoke(x+17*s,y-58*s,s);
const lily=(x,y,s,frog)=>T(x,y,s,E(0,0,10,3.4,'#5DAA5A')+P('M0 0 L10 -1 L9 2Z','#7FC8E8')+(frog?E(0,-3,4.4,3,'#7CCB6A')+C(-2,-6,1.8,'#7CCB6A')+C(2,-6,1.8,'#7CCB6A')+C(-2,-6,.8,'#2A1E36')+C(2,-6,.8,'#2A1E36')+cheek(-3,-3,1,.6)+cheek(3,-3,1,.6):C(3,-2,2.2,'#FF9AB8')));
const hippoHead=(x,y,s,dl=0)=>`<g${A('a31xswim',dl,12)}>${T(x,y,s,E(0,2,16,2.4,'#FFFFFF',' opacity=".35"')+E(0,0,12,5,'#9A8AA8')+C(-6,-4,2.6,'#9A8AA8')+C(6,-4,2.6,'#9A8AA8')+C(-6,-4,1.2,'#FFC8D4')+C(6,-4,1.2,'#FFC8D4')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3,-2,1.1,'#2A1E36')+C(3,-2,1.1,'#2A1E36')}</g>`+E(0,2,6,2,'#B8A8C8'))}</g>`;
const egret=(x,y,s)=>T(x,y,s,SL('M-1 0 V-9 M2 0 V-9','#E8B04A',1.2)+E(0,-13,5,4,'#FFFFFF')+SL('M3 -15 Q6 -22 3 -26','#FFFFFF',2)+C(3,-26,2.2,'#FFFFFF')+P('M5 -26 l5 1 l-5 1z','#FFB84A'));
const reeds=(x,y,s,c='#7CA84A')=>T(x,y,s,[[-6,-30],[-2,-38],[3,-34],[7,-26],[0,-24]].map(([a,b],i)=>SL(`M${a*.4} 0 Q${a} ${b/2} ${a*1.2} ${b}`,i%2?dk(c,.1):c,2)+E(a*1.2,b,2,4,'#C8A05A')).join(''));
const camelR=(x,y,s,o={})=>T(x,y,s,shd(0,2,12,2)+[-6,-2,4,8].map(a=>R(a-1,-6,2,8,'#B87A3E',1)).join('')+E(0,-9,10,5.4,'#D89A5A')+E(-3,-13,3.4,3,'#D89A5A')+E(3,-13,3.4,3,'#D89A5A')+SL('M9 -10 Q14 -18 16 -18','#D89A5A',3.4)+C(16,-18,2.4,'#D89A5A')+(o.rider?C(0,-20,4,o.rider)+P('M-4 -21 Q0 -28 4 -21Z',o.hat||'#4FC4AE')+R(-5,-17,10,4,o.cloth||'#FF8A80',2):'')+(o.bag?R(-8,-12,6,5,o.bag,1.4):''));
const mudHouse=(x,y,s,c='#E8C08A')=>T(x,y,s,shd(0,2,22,3)+R(-18,-22,36,22,c,2)+R(-18,-24,36,3,lt(c,.2),1)+R(-6,-14,8,14,dk(c,.3),4)+R(6,-18,6,6,dk(c,.25),1)+R(-14,-18,5,5,dk(c,.25),1));
const pine=(x,y,s,c='#3E8A6A')=>T(x,y,s,R(-1.4,-6,2.8,6,'#7A5A3A')+P('M0 -34 L10 -16 H5 L12 -6 H-12 L-5 -16 H-10Z',c)+P('M0 -34 L-10 -16 H-5 L-12 -6 H-4Z',dk(c,.08),' opacity=".6"'));
const sailFar=(x,y,s,c='#FFFFFF')=>`<g${A('a31xswim',-x%5,14)}>${T(x,y,s,P('M-8 0 H8 L6 3 H-6Z','#C8834A')+P('M0 0 V-12 L7 -1Z',c)+P('M-1 -10 L-6 -1 H-1Z',lt(c,.1)))}</g>`;
const islandFar=(x,y,s,lh)=>T(x,y,s,E(0,0,40,6,'#8ED27A',' opacity=".85"')+C(-10,-3,8,'#6CB860')+C(6,-4,10,'#5DAA5A')+(lh?R(22,-26,6,22,'#FFFFFF',1)+R(22,-20,6,4,'#E8503A')+R(22,-12,6,4,'#E8503A')+P('M21 -26 H29 L25 -31Z','#E8503A')+`<g${A('rd4tw',0,2)}>${C(25,-28,4,'#FFE08A',' opacity=".6"')}</g>`:''));
const dolphin=(x,y,s)=>`<g${A('rd4bob',-1,4)}>${T(x,y,s,P('M-14 4 Q-10 -12 6 -12 Q14 -12 16 -6 Q10 -8 6 -6 Q0 -2 -4 6Z','#7EA8D8')+P('M-2 -11 L2 -18 L5 -11Z','#6A98C8')+P('M-14 4 L-20 2 L-18 8Z','#6A98C8')+C(10,-9,.9,'#2A1E36')+P('M-6 -4 Q2 -6 8 -6 Q4 -2 -4 0Z','#E8F2FF',' opacity=".7"'))+[[-16,10],[-10,12],[-20,12]].map(([a,b])=>C(x+a*s,y+b*s,2*s,'#FFFFFF',' opacity=".8"')).join('')}</g>`;
const starfish=(x,y,s,c='#FF9A6A')=>T(x,y,s,P(starP(0,0,6,2.6,5),c)+C(0,0,1.2,'#FFFFFF',' opacity=".6"'));
const shell=(x,y,s,c='#FFD8C8')=>T(x,y,s,P('M-5 0 Q-6 -6 0 -7 Q6 -6 5 0Z',c)+SL('M0 -6 V0 M-3 -5 L-2 0 M3 -5 L2 0',dk(c,.15),.8));
const hedge=(x,y,s,c='#4E9A50')=>T(x,y,s,shd(0,1,9,1.6)+E(0,-6,8,7,c)+hi(-3,-9,2.4,1.4,.3));
const cypress=(x,y,s)=>T(x,y,s,shd(0,1,6,1.4)+P('M0 -36 Q8 -20 6 -4 Q0 0 -6 -4 Q-8 -20 0 -36Z','#3E8A50')+P('M0 -36 Q-4 -20 -2 -4 Q-6 -2 -6 -4 Q-8 -20 0 -36Z','#2E7A44',' opacity=".6"'));
const jet=(x,y,s)=>`<g${A('rd4tw',-x%3,1.6)}>${SL(`M${n(x)} ${n(y)} Q${n(x-4*s)} ${n(y-16*s)} ${n(x-8*s)} ${n(y-4*s)} M${n(x)} ${n(y)} Q${n(x+4*s)} ${n(y-16*s)} ${n(x+8*s)} ${n(y-4*s)}`,'#DFF6FF',2*s)}</g>`;
const peacockS=(x,y,s)=>T(x,y,s,P('M0 -6 Q-16 -26 -2 -30 Q0 -20 0 -6Z M0 -6 Q16 -26 2 -30 Q0 -20 0 -6Z','#4FC4AE',' opacity=".85"')+[[-8,-22],[0,-27],[8,-22],[-11,-14],[11,-14]].map(([a,b])=>C(a,b,1.8,'#2E6AB8')).join('')+E(0,-4,4,6,'#2E6AB8')+C(1,-11,2.6,'#2E6AB8')+SL('M-1 0 v3 M1 0 v3','#C8A060',1));
const smallEle=(x,y,s,dl=0)=>`<g${A('a31xwk',-dl,30)}>${T(x,y,s,shd(0,2,14,2)+[-8,-3,4,8].map(a=>R(a-1.6,-5,3.2,7,'#A8B0CE',1.4)).join('')+E(0,-9,12,8,'#B9C0DA')+C(12,-11,6,'#B9C0DA')+E(9,-12,3,4,'#F4C4D4')+SL('M17 -10 Q20 -4 18 0','#B9C0DA',2.6)+C(14,-12,.8,'#2A1E36')+R(-6,-17,12,4,'#FF9A6A',2))}</g>`;
const tentShadow=(x,y,s)=>E(x,y,46*s,6*s,'#7A5A3A',' opacity=".14"');
const rug=(x,y,s,c1,c2)=>`<g${A('a31xfl',-x%3,4)}>${T(x,y,s,R(-10,0,20,26,c1,1)+R(-8,3,16,20,'none',0,` stroke="${c2}" stroke-width="1.4"`)+P('M0 6 L5 13 L0 20 L-5 13Z',c2)+SL('M-9 26 v3 M-5 26 v3 M-1 26 v3 M3 26 v3 M7 26 v3',c2,1))}</g>`;
const pot=(x,y,s,c)=>T(x,y,s,shd(0,0,7,1.4)+P('M-6 0 Q-9 -6 -5 -11 H5 Q9 -6 6 0Z',c)+R(-4,-13,8,3,dk(c,.15),1)+SL('M-5 -6 H5','#FFFFFF',1,' opacity=".5"'));
const cloudsNear=(x,y,s)=>[[-60,10,.5],[50,16,.45],[-20,26,.6],[30,0,.35]].map(([a,b,k],i)=>`<g${A('rd4dr',-i*2,18)}>${cloud(x+a*s,y+b*s,s*k,'#FFFFFF',.92)}</g>`).join('');
const sparks=(x,y,s,k=6)=>`<g${A('rd4tw',0,2.4)}>${Array.from({length:k},(_,i)=>P(star5(x+Math.cos(i*1.3)*40*s,y+Math.sin(i*1.7)*26*s,(2+i%3)*s),'#FFF2A8')).join('')}</g>`;
const footprints=(x,y,s)=>T(x,y,s,[0,1,2,3,4].map(i=>E(i*14,(i%2)*6,3,2,'#D8B070',' opacity=".45"')).join(''));

// ---- 10 張場景重畫 ----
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

/* ---- a3_mini：照 3.1 B31 的 e_mini.js 原樣複製（場景、角色共用小幫手；class 沿用 a31x，CSS 由 n31e 提供） ---- */
/* ---- e_mini：場景裡的小朋友（動物）——圓潤全身、穿衣服、會眨眼、頭會晃；姿勢 stand／wave／clap／play／paint／sit／back ---- */
const MKC={human:['#FFE4D4','#F2C4AE'],bunny:['#FFFFFF','#E2DCEC'],cat:['#FFC98A','#E8A060'],bear:['#C8946A','#A07048'],puppy:['#F2DCC0','#D8B890'],piglet:['#FFC8D4','#EFA2B6'],mouse:['#CBCBDB','#A8A8BE'],chick:['#FFE27A','#F2C040'],lamb:['#FFF6E8','#E8D8C0']};
// 手上的道具（hx,hy＝右手；lx,ly＝左手）
const MPROP={
 drum:()=>T(50,76,1,R(-11,-5,22,12,'#E8504A',2)+E(0,-5,11,3.4,'#FFF8EC')+E(0,7,11,3,'#C8403A')+[-7,-2,3,8].map(a=>SL(`M${a} -3 L${a+2} 6`,'#FFE08A',1)).join(''))+`<g class="a31xwv" style="transform-box:view-box;transform-origin:36px 68px;animation-duration:.5s">${SL('M36 68 L46 64','#E8C090',1.8)+C(46,64,1.6,'#FFF2DE')}</g><g class="a31xwv" style="transform-box:view-box;transform-origin:64px 68px;animation-duration:.5s;animation-delay:-.25s">${SL('M64 68 L54 64','#E8C090',1.8)+C(54,64,1.6,'#FFF2DE')}</g>`,
 flute:()=>R(30,47,40,3.4,'#D8B070',1.6)+[38,43,48,53,58].map(x=>C(x,48.7,.8,'#8A6A3A')).join('')+R(30,47,3,3.4,'#B8884A',1),
 violin:()=>`<g transform="rotate(-28 40 58)">${E(40,62,7,9,'#C8702E')+E(40,55,5.4,6,'#C8702E')+R(39,36,2.4,16,'#6A3A2A',1)+SL('M38 52 V68 M41.6 52 V68','#FFE8C8',.5)+E(40,60,2,1,'#6A3A2A')}</g>`+`<g class="a31xwv" style="transform-box:view-box;transform-origin:66px 66px;animation-duration:1.2s">${SL('M66 66 L40 50','#E8D8C0',1.4)}</g>`,
 guitar:()=>`<g transform="rotate(32 50 68)">${E(50,72,10,8,'#E8A050')+E(50,64,7.6,6,'#E8A050')+C(50,69,2.6,'#8A5A3A')+R(48.6,40,2.8,24,'#9A6A42',1)+R(47.6,37,4.8,5,'#7A4A2A',1)+SL('M49.4 44 V76 M50.6 44 V76','#FFF2DE',.4)}</g>`,
 tri:()=>SL('M64 70 L60 54','#B8B0C8',1)+P('M54 58 L66 58 L60 47Z','none',' stroke="#C8C8D8" stroke-width="1.8"')+`<g class="a31xwv" style="transform-box:view-box;transform-origin:34px 68px;animation-duration:.6s">${SL('M34 68 L54 54','#C8C8D8',1.4)}</g>`,
 maracas:()=>`<g class="a31xmar" style="transform-box:view-box;transform-origin:32px 70px">${maraca(32,70,28,58,'#FF8A80')}</g><g class="a31xmar" style="transform-box:view-box;transform-origin:68px 70px;animation-delay:-.2s">${maraca(68,70,72,58,'#FFCB4D')}</g>`,
 tamb:()=>`<g class="a31xmar" style="transform-box:view-box;transform-origin:68px 66px">${C(70,56,8,'none',' stroke="#E8B060" stroke-width="3"')+C(70,56,6.4,'#FFF6E0',' opacity=".9"')+[0,90,180,270].map(a=>C(70+8*Math.cos(a*D2R),56+8*Math.sin(a*D2R),1.6,'#FFD24D')).join('')}</g>`,
 brush:()=>palette(31,77,-10)+`<g class="a31xwv" style="transform-box:view-box;transform-origin:68px 62px;animation-duration:2s">${brushB(68,62,76,46,'#FF6A5A')}</g>`,
 script:()=>`<g transform="rotate(-8 50 70)">${R(40,62,20,14,'#FFFFFF',1.4)+SL('M43 66 h14 M43 69 h11 M43 72 h13','#C8C0D8',1)}</g>`,
 ribbon:()=>SL('M68 72 L74 50','#C8925A',1.6)+`<g class="a31xfl" style="animation-duration:1.8s">${SL('M74 50 Q86 40 80 30 Q72 20 86 12','#FF7A9A',2.4)}</g>`,
 flower:()=>SL('M66 74 L70 58','#5DAA5A',1.4)+[0,72,144,216,288].map(a=>C(70+3*Math.cos(a*D2R),56+3*Math.sin(a*D2R),2.4,'#FF9AB8')).join('')+C(70,56,1.8,'#FFE08A'),
 star:()=>SL('M68 72 L72 52','#C8925A',1.6)+P(star5(72,50,5),'#FFCB4D'),
 card:()=>R(54,58,16,12,'#FFF6E0',1.4)+P(star5(62,64,3),'#FF9AB8')
};
// 人物頭髮（2.2 人物圖示／公主王子那套：短髮、馬尾、雙辮、妹妹頭、捲短髮，輪流）
const HAIRC31=['#6A4A3A','#4A3A42','#8A5A3A','#5A3A2A'],HAIRS31=['boy','pony','twin','bob','boy2'];
const hsum31=s=>{let t=0;for(const ch of String(s))t+=ch.charCodeAt(0);return t};
function hairMK(st,hc,hy){const cap=`M34 ${hy-1} Q32.6 ${hy-20} 50 ${hy-19.6} Q67.4 ${hy-20} 66 ${hy-1} Q63.6 ${hy-11} 56 ${hy-12} Q51 ${hy-8.6} 45 ${hy-12.6} Q39 ${hy-10} 34 ${hy-1}Z`;
 let b='',f=P(cap,hc)+hi(42,hy-15.6,5,1.6,.35,-10);
 if(st==='boy')f+=P(`M48 ${hy-19} q4 -5 8 -2 q-4 0 -5 3z`,hc);
 else if(st==='boy2')f=P(`M33.6 ${hy} Q31 ${hy-21} 50 ${hy-20.6} Q69 ${hy-21} 66.4 ${hy} Q64 ${hy-9} 58 ${hy-10.6} Q54 ${hy-7.6} 50 ${hy-11} Q46 ${hy-7.6} 42 ${hy-10.6} Q36 ${hy-9} 33.6 ${hy}Z`,hc)+[38,44,50,56,62].map((x,i)=>C(x,hy-17+(i%2)*1.4,4.2,hc)).join('')+hi(42,hy-17,4,1.4,.3,-10);
 else if(st==='pony'){b=P(`M61 ${hy-13} Q77 ${hy-11} 73 ${hy+8} Q71 ${hy+17} 64 ${hy+19} Q68 ${hy+6} 61 ${hy-2}Z`,hc);f+=C(64.4,hy-11.4,2.6,'#FF8FB8')+C(63.8,hy-12,.9,'#FFFFFF',' opacity=".7"')}
 else if(st==='twin'){b=E(30.6,hy+6,5.4,9.4,hc,` transform="rotate(12 30.6 ${hy+6})"`)+E(69.4,hy+6,5.4,9.4,hc,` transform="rotate(-12 69.4 ${hy+6})"`);f+=C(34.6,hy-3,2.6,'#FF8FB8')+C(65.4,hy-3,2.6,'#FF8FB8')}
 else if(st==='bob'){b=P(`M32.6 ${hy+9} Q29.6 ${hy-4} 34 ${hy-8} L66 ${hy-8} Q70.4 ${hy-4} 67.4 ${hy+9} Q62 ${hy+11} 60 ${hy+4} L40 ${hy+4} Q38 ${hy+11} 32.6 ${hy+9}Z`,hc);f+=P(`M54 ${hy-17} q6 -2.6 8.4 1.6 q-5 1.4 -8.4 -1.6z`,'#FFCB4D')}
 return [b,f]}
// 圓潤全身小人物：頭和身體是同一隻（同一個漸層，脖子、肩膀、手臂上段是毛色／膚色），衣服從胸口開始；
// 'back' 不再畫純背面，改成斜側面（看得到眼睛和臉）；o.adult 大人比例（頭小一點、身體和腿長一點）；o.faceX 畫在臉的底色（眼睛下面）；o.noEyes 自己畫眼睛；o.backX 畫在最後面（變色龍的背鰭）
function MK(kind,o={}){let pose=o.pose||'stand';
 if(pose==='back'){pose=o.sitb?'sit':(o.cheer?'wave':'stand');o=Object.assign({},o,{look:(o.look||1)*1.5,arms:o.cheer&&o.sitb?'wave':o.arms})}
 const M5=window.MK5&&!window.C5off?window.MK5:null,[c,c2]=o.c?[o.c,dk(o.c,.15)]:(MKC[kind]||MKC.bear);const cl=o.cl||'#7EC6F0',cl2=dk(cl,.16);
 const sit=pose==='sit',ad=!!o.adult&&!sit,K=.86;const by=sit?6:0,bA=ad?-10:0,b2=by+bA;
 const [gF,dF]=shareId('mf'+c+c2+b2,'mf'),[gH,dH]=shareId('mh'+c+c2+b2+(ad?1:0),'mh'),[gC,dC]=shareId('mc'+cl,'mc'),[cp,dP]=shareId('mk'+b2,'mk');
 const hc0=[44,26+b2,64],hcH=ad?[50+(44-50)/K,(52+by)+((26+b2)-(52+by)-bA)/K,64/K]:hc0;
 const FS=stops([[0,lt(c,.34)],[.34,c],[1,c2]]);
 const df=(dF?`<radialGradient id="${gF}" gradientUnits="userSpaceOnUse" cx="${n(hc0[0])}" cy="${n(hc0[1])}" r="${n(hc0[2])}">${FS}</radialGradient>`:'')+(dH?`<radialGradient id="${gH}" gradientUnits="userSpaceOnUse" cx="${n(hcH[0])}" cy="${n(hcH[1])}" r="${n(hcH[2])}">${FS}</radialGradient>`:'')+(dC?lg(gC,[[0,lt(cl,.12)],[1,cl2]]):'');
 let s=(df?`<defs>${df}</defs>`:'')+shd(50,96,sit?24:20,3.2);
 if(o.backX)s+=o.backX;
 const tail=M5?M5.tail(kind,c,c2):{cat:SL('M62 84 Q78 84 75 68',c,3.8),bunny:C(68,84,5,'#FFFFFF'),piglet:SL('M66 82 q7 -2 5 -7 q-4 -2 -2 3',c2,2),mouse:SL('M62 86 Q80 92 78 74 Q77 68 73 70',c2,2.4),puppy:SL('M64 82 Q74 78 72 68',c,3.8),bear:C(66,84,4,c2),chick:'',lamb:C(66,82,4.6,c)}[kind]||'';
 const tail2=o.tailX!=null?o.tailX:tail;
 if(tail2)s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 100%">${tail2}</g>`;
 // 腳（大人穿長褲）
 if(M5&&sit);else if(sit)s+=E(41,90,7,4.6,c2)+E(59,90,7,4.6,c2)+E(36,91,3.4,3.4,dk(c2,.08))+E(64,91,3.4,3.4,dk(c2,.08));
 else if(M5)s+=o.noleg?'':M5.legs(c2,ad?(o.pants||'#6A78A8'):c2,ad?72:80,o.shoe||(ad?'#5A4A5A':''));
 else{const ly=ad?72:80,lc=ad?(o.pants||'#6A78A8'):c2;s+=R(40,ly,8.4,92-ly,lc,4.2)+R(51.6,ly,8.4,92-ly,lc,4.2)+E(44,92.6,5.6,2.8,o.shoe||dk(c2,.12))+E(56,92.6,5.6,2.8,o.shoe||dk(c2,.12))+hi(42,91.8,1.8,.7,.35)+hi(54,91.8,1.8,.7,.35)}
 // 身體：毛色／膚色和頭同一個漸層；肩膀一路接到頭下面
 const bd=`M37 ${53+b2} Q40 ${45+b2} 50 ${45+b2} Q60 ${45+b2} 63 ${53+b2} Q71 ${58+b2} 70.6 ${71+b2} Q70.4 ${88.4+b2} 50 ${88.8+b2} Q29.6 ${88.4+b2} 29.4 ${71+b2} Q29 ${58+b2} 37 ${53+b2}Z`;
 s+=(dP?`<clipPath id="${cp}"><path d="${bd}"/></clipPath>`:'')+P(bd,`url(#${gF})`);
 // 衣服從胸口開始（領口 y≈64）
 const ny=64+b2;
 const sw=ad?[29.6,44.4,55.6,70.4]:[38.2,43.8,56.2,61.8];   // 背心（小朋友、動物）／短袖（大人）：肩帶蓋過肩膀，領口在胸口
 s+=`<g clip-path="url(#${cp})">`+P(`M20 ${ny+3} H${sw[0]} V${40+b2} H${sw[1]} V${ny-1.6} Q50 ${ny+4.4} ${sw[2]} ${ny-1.6} V${40+b2} H${sw[3]} V${ny+3} H80 V100 H20Z`,`url(#${gC})`)+
  SL(`M${sw[1]} ${ny-1.6} Q50 ${ny+4.4} ${sw[2]} ${ny-1.6}`,lt(cl,.45),1.6)+(M5?M5.cloth(cl,ny,b2,sw,o.pat||o.item||o.hold||o.prop||o.skirt||ad):'')+hi(35,ny+9,1.8,6,.3)+hi((sw[0]+sw[1])/2-1,50+b2,1,4,.35,0)+'</g>'+(M5?M5.neck(c2,(ad?42:51)+b2,M5.lum(c))+(sit?M5.sit(c,c2):''):'');
 if(o.skirt)s+=P(`M33 ${77+b2} Q50 ${75+b2} 67 ${77+b2} L71 ${89+b2} Q50 ${94+b2} 29 ${89+b2}Z`,o.skirt)+SL(`M30.6 ${88+b2} Q50 ${93+b2} 69.4 ${88+b2}`,'#FFFFFF',1.2,' opacity=".6"');
 s+=o.pat==='star'?P(star5(56,74+b2,2.6),'#FFFFFF',' opacity=".9"'):o.pat==='dot'?[[44,72],[55,76],[48,82]].map(([a,b])=>C(a,b+b2,1.6,'#FFFFFF',' opacity=".8"')).join(''):'';
 // 手（上段是毛色／膚色，從肩膀出來）
 const W=6.4,ac=c,ac2=c2,L=34.6,Rr=65.4,y0=60+b2,hd=ad?6:0;let ar='';
 if(pose==='wave')ar=arm(L,y0,33,76+b2+hd,ac,ac2,W)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(Rr,y0,76,44+b2,ac,ac2,W)}</g>`;
 else if(pose==='clap')ar=`<g class="a31xclap" style="transform-box:view-box;transform-origin:${L}px ${y0}px">${arm(L,y0,47,66+b2,ac,ac2,W)}</g><g class="a31xclap a31xclap2" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,53,66+b2,ac,ac2,W)}</g>`;
 else if(pose==='play'||pose==='paint'){const pr=o.prop||'drum';const hp={drum:[[36,68],[64,68]],flute:[[34,50],[60,49]],violin:[[38,58],[66,66]],guitar:[[42,72],[58,62]],tri:[[34,68],[64,70]],maracas:[[32,70],[68,70]],tamb:[[34,74],[68,66]],brush:[[33,77],[68,62]],script:[[42,70],[58,70]],ribbon:[[33,77],[68,72]],flower:[[33,77],[66,74]],star:[[33,77],[68,72]],card:[[52,66],[66,66]]}[pr]||[[33,77],[67,77]];
  ar=arm(L,y0,hp[0][0],hp[0][1]+b2,ac,ac2,W)+arm(Rr,y0,hp[1][0],hp[1][1]+b2,ac,ac2,W)+(MPROP[pr]?`<g transform="translate(0 ${b2})">${MPROP[pr]()}</g>`:'')}
 else if(pose==='stretch')ar=`<g class="a31xwv" style="transform-box:view-box;transform-origin:${L}px ${y0}px;animation-duration:2.4s">${arm(L,y0,30,40+b2,ac,ac2,W)}</g><g class="a31xwv" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px;animation-duration:2.4s;animation-delay:-1.2s">${arm(Rr,y0,70,40+b2,ac,ac2,W)}</g>`;
 else if(pose==='chalk')ar=arm(L,y0,33,77+b2,ac,ac2,W)+arm(Rr,y0,62,84+b2,ac,ac2,W)+R(60,84+b2,4,8,o.chalk||'#FF9AB8',1.4);
 else if(pose==='push')ar=arm(L,y0,40,72+b2,ac,ac2,W)+arm(Rr,y0,60,72+b2,ac,ac2,W);
 else if(pose==='pat'){const pt=o.patTo||[84,70];ar=arm(L,y0,33,77+b2+hd,ac,ac2,W)+`<g class="a31xpat" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,pt[0],pt[1]+b2,ac,ac2,W)}</g>`}   // 輕輕拍：右手伸出去（o.patTo＝手的位置）
 else if(pose==='hold')ar=arm(L,y0,42,70+b2,ac,ac2,W)+arm(Rr,y0,58,70+b2,ac,ac2,W)+(o.item?T(50,70+b2,1,o.item):'')+C(42,70+b2,3.4,ac)+C(58,70+b2,3.4,ac);
 else if(sit&&o.arms==='clap')ar=`<g class="a31xclap" style="transform-box:view-box;transform-origin:${L}px ${y0}px">${arm(L,y0,47,68+b2,ac,ac2,W)}</g><g class="a31xclap a31xclap2" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,53,68+b2,ac,ac2,W)}</g>`;
 else if(sit&&o.arms==='wave')ar=arm(L,y0,34,78+b2,ac,ac2,W)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(Rr,y0,76,46+b2,ac,ac2,W)}</g>`;
 else ar=arm(L,y0,33,77+b2+hd,ac,ac2,W)+arm(Rr,y0,67,77+b2+hd,ac,ac2,W);
 if(o.hold)ar+=`<g transform="translate(0 ${b2})">${MPROP[o.hold]?MPROP[o.hold]():''}</g>`;
 // 頭（和身體同一個漸層，底下沒有一圈邊）
 const hy=36+by;let h='';
 const ears={bunny:()=>E(42,hy-20,4.4,12,c,' transform="rotate(-8 42 '+(hy-20)+')"')+E(58,hy-20,4.4,12,c,' transform="rotate(8 58 '+(hy-20)+')"')+E(42,hy-20,2,8,'#FFC8D4',' transform="rotate(-8 42 '+(hy-20)+')"')+E(58,hy-20,2,8,'#FFC8D4',' transform="rotate(8 58 '+(hy-20)+')"'),
  cat:()=>P(`M33 ${hy-6} L34 ${hy-22} L45 ${hy-14}Z M67 ${hy-6} L66 ${hy-22} L55 ${hy-14}Z`,c)+P(`M35.6 ${hy-9} L36 ${hy-18} L42 ${hy-13}Z M64.4 ${hy-9} L64 ${hy-18} L58 ${hy-13}Z`,'#FFC0CC'),
  human:()=>'',
  bear:()=>C(35,hy-12,6,c)+C(65,hy-12,6,c)+C(35,hy-12,3,c2)+C(65,hy-12,3,c2),
  puppy:()=>'',piglet:()=>P(`M36 ${hy-9} L37 ${hy-19} L45 ${hy-13}Z M64 ${hy-9} L63 ${hy-19} L55 ${hy-13}Z`,c2),
  mouse:()=>C(33,hy-12,8,c)+C(67,hy-12,8,c)+C(33,hy-12,5,'#FFC8D4')+C(67,hy-12,5,'#FFC8D4'),chick:()=>SL(`M50 ${hy-16} q-2 -6 2 -8 M50 ${hy-16} q3 -5 6 -4`,c2,1.6),
  lamb:()=>E(32,hy-2,6,3,c2,' transform="rotate(20 32 '+(hy-2)+')"')+E(68,hy-2,6,3,c2,' transform="rotate(-20 68 '+(hy-2)+')"')};
 const [hb,hf]=kind==='human'?hairMK(o.hairS||HAIRS31[hsum31(cl+kind)%5],o.hc||HAIRC31[hsum31(cl)%4],hy):['',''];
 h+=hb+(o.ear!=null?o.ear:M5?M5.ear(kind,hy,gH,c,c2):(ears[kind]||ears.bear)());
 if(o.under)h=o.under+h;
 if(M5)h+=M5.head(kind,hy,gH,c,c2)+(o.ear==null||kind==='lamb'?M5.over(kind,hy,gH,c,c2):'');
 else{h+=C(50,hy,16,`url(#${gH})`)+hi(44,hy-9,4.4,2,.45,-20);
 if(kind==='lamb')h+=[[38,hy-12],[44,hy-15],[50,hy-16],[56,hy-15],[62,hy-12]].map(([x,y])=>C(x,y,4,'#FFFFFF')).join('');
 if(kind==='puppy'&&o.ear==null)h+=E(34,hy-2,5,9,'#B8885A',' transform="rotate(18 34 '+hy+')"')+E(66,hy-2,5,9,'#B8885A',' transform="rotate(-18 66 '+hy+')"')}
 if(o.faceX)h+=o.faceX;
 {const h0=h.length;
  if(M5)h+=M5.stripe(kind,hy,c2)+(o.faceX?'':M5.muz(kind,hy,c));else{if(kind==='cat')h+=SL(`M46 ${hy-14} v4 M50 ${hy-15} v5 M54 ${hy-14} v4`,c2,1.6);
  if(kind==='bear'||kind==='puppy')h+=E(50,hy+6,7,5,lt(c,.4))}
  // 眼睛一定看得到（開心也是睜眼）
  if(!o.noEyes)h+=o.happy?eye(44,hy-.4,2.6,3.1)+eye(56,hy-.4,2.6,3.1):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,hy,2.4,2.9)}${eye(56,hy,2.4,2.9)}</g>`;
  h+=cheek(39.6,hy+5,2.4,.6)+cheek(60.4,hy+5,2.4,.6);
  if(M5)h+=M5.nose(kind,hy,c,c2)+(o.mouth==='sad'&&o.tear?P(`M${57} ${hy+3} q2.4 4.6 0 7 q-2.4 -2.4 0 -7z`,'#7EC6F0'):'')+M5.mouth(kind,hy,o.mouth==='sad'?'sad':o.mouth==='o'?'o':pose==='clap'||o.happy||pose==='play'&&o.prop!=='flute'?'open':'',pose==='play'&&o.prop==='flute')+M5.whisk(kind,hy);
  else{if(kind==='piglet')h+=E(50,hy+5,4.4,3,c2)+C(48.6,hy+5,.9,'#C86A84')+C(51.4,hy+5,.9,'#C86A84');
  else if(kind==='chick')h+=P(`M47 ${hy+4} L53 ${hy+4} L50 ${hy+8}Z`,'#FF9A3A');
  else if(kind==='human')h+=E(50,hy+4,1.2,.9,'#E8A898');
  else h+=E(50,hy+4,1.8,1.3,kind==='bunny'||kind==='mouse'?'#FF8FA8':'#5A3A3A');
  if(o.mouth==='sad')h+=SL(`M47 ${hy+9} Q50 ${hy+6.6} 53 ${hy+9}`,'#5A3A3A',1.2)+(o.tear?P(`M${57} ${hy+2} q2 4 0 6 q-2 -2 0 -6z`,'#7EC6F0'):'');
  else if(o.mouth==='o')h+=E(50,hy+8,1.8,2,'#6A2A3A');
  else if(kind!=='chick')h+=(pose==='clap'||o.happy||pose==='play'&&o.prop!=='flute')?openM(50,hy+8,2,1.8):pose==='play'&&o.prop==='flute'?'':smile(50,hy+8,2,1.4,'#5A3A3A',1.1);
  if(kind==='cat'||kind==='mouse')h+=SL(`M40 ${hy+5} l-6 -1 M40 ${hy+7} l-6 1 M60 ${hy+5} l6 -1 M60 ${hy+7} l6 1`,'#FFFFFF',.7,' opacity=".9"')}
  if(o.look){h=h.slice(0,h0)+`<g transform="translate(${n(o.look*3.6)} 0)">${h.slice(h0)}</g>`}}
 h+=hf;
 if(o.hat)h+=o.hat==='crown'?P(`M40 ${hy-12} L42 ${hy-20} L46 ${hy-15} L50 ${hy-22} L54 ${hy-15} L58 ${hy-20} L60 ${hy-12}Z`,'#FFCB4D'):o.hat==='bow'?P(`M56 ${hy-14} q6 -6 10 -1 q-4 4 -10 1z M56 ${hy-14} q6 6 10 1 q-4 -4 -10 -1z`,'#FF8FB8')+C(57,hy-14,1.8,'#FF6FA0'):
  o.hat==='beret'?E(50,hy-14,13,4.4,'#E85A7A')+C(50,hy-19,2,'#E85A7A'):o.hat==='ears'?P(`M38 ${hy-10} L40 ${hy-22} L47 ${hy-14}Z M62 ${hy-10} L60 ${hy-22} L53 ${hy-14}Z`,'#3A3A4A')+R(36,hy-13,28,3,'#3A3A4A',1.5):'';
 if(o.headX)h+=o.headX;
 if(o.bow)h=`<g transform="translate(0 7) rotate(${o.look?o.look*4:0} 50 ${hy+16})">${h}</g>`;
 if(ad)h=`<g transform="translate(0 ${bA}) translate(50 ${52+by}) scale(${K}) translate(-50 ${-(52+by)})">${h}</g>`;
 return s+ar+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:${(3.6+(kind.length%4)*.5).toFixed(1)}s">${h}</g>`}
// 放到場景：腳底在 (x,y)，k＝大小（1＝高 94）
const benchSeat=(x,y,w,s,c='#E8B87A')=>T(x,y,s,shd(0,2,w/2+4,4)+R(-w/2,-12,w,10,c,4)+R(-w/2,-12,w,3,lt(c,.3),2)+R(-w/2+6,-2,5,8,dk(c,.2),1)+R(w/2-11,-2,5,8,dk(c,.2),1));
// 觀眾（坐著、斜側面看舞台；有的轉頭看鏡頭笑、揮手、拍手）：side＝1 看右邊、-1 看左邊
const audM=(x,y,k,kind,cl,side,v=0)=>kidM(x,y,k,kind,{pose:'sit',cl,look:v===2?0:side,happy:v===2||v===3,arms:v===1?'clap':v===3?'wave':''});
const kidM=(x,y,k,kind,o={})=>{const inner=T(x-50*k,y-94*k,k,MK(kind,o));return o.walk?`<g class="a31xwk" style="animation-duration:${o.du||20}s;animation-delay:-${o.dl||0}s">${inner}</g>`:inner};

/* ---- a4_props：照 3.1 B31 的 e_props.js 原樣複製（場景、角色共用小幫手；class 沿用 a31x，CSS 由 n31e 提供） ---- */
/* ---- e_props：第十一季場景用的小物件（學校、教室、操場、禮堂、書桌） ---- */
// 小朋友（動物）全身：圓潤小身體＋書包＋黃色通學帽（場景路人用；很小、左右走、會眨眼）
const kid=(x,y,s,kind,c,o={})=>critter(x,y,s,kind,c,Object.assign({bag:'#FF8FB8',hat:'#FFD84A'},o));
// 麻雀（跳跳）
const sparrow=(x,y,s,dl=0)=>`<g class="rd4bob" style="animation-duration:${(2.4+dl%1.4).toFixed(1)}s;animation-delay:-${dl}s">${T(x,y,s,shd(0,0,6,1.2)+SL('M-1 -1 v-3 M2 -1 v-3','#C8884A',1)+E(0,-7,6,4.4,'#B8865A')+E(1,-6,3.6,2.6,'#F4E4CC')+C(5,-10,3.4,'#9A6A42')+C(6.2,-10.6,.8,'#2A1E36')+P('M8.4 -10 l3 .8 l-3 .8z','#5A4A3A')+P('M-6 -8 l-5 -2 l2 4z','#8A5E3A')+E(-1,-8,3.4,2,'#8A5E3A',' transform="rotate(-20 -1 -8)"'))}</g>`;
// 飄落的葉子
const leaves=(x,y,s,k,seed,cols=['#8ED27A','#FFCB4D','#6CC46A'])=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const lx=x+(r()-.5)*120*s,ly=y+r()*40*s;
 d+=`<g class="a31xleaf" style="animation-delay:-${(r()*9).toFixed(1)}s;animation-duration:${(8+r()*5).toFixed(1)}s">${E(lx,ly,4*s,2*s,cols[i%cols.length],` transform="rotate(${Math.round(r()*180)} ${n(lx)} ${n(ly)})"`)}</g>`}return d};
// 大樹（圓圓的樹冠，部分會輕晃）
const bigTree=(x,y,s,c='#5DB866',o={})=>{let d=shd(0,2,54,6)+P('M-9 0 Q-6 -40 -12 -64 M9 0 Q6 -40 12 -64','none',' stroke="#9A6A42" stroke-width="7" stroke-linecap="round"')+R(-9,-60,18,60,'#A8744A',6)+SL('M-3 -10 V-50','#C8925A',2,' opacity=".6"');
 d+=`<g class="rd4sw" style="animation-duration:7s">`+C(-40,-80,32,dk(c,.12))+C(36,-82,34,dk(c,.1))+C(0,-104,42,c)+C(-26,-118,28,lt(c,.08))+C(28,-120,26,lt(c,.12))+C(0,-70,30,c)+hi(-14,-128,12,5,.35,-20)+
  [[-30,-96],[20,-110],[36,-86],[-8,-84],[-40,-70]].map(([a,b],i)=>C(a,b,3.4,i%2?'#FFFFFF':'#FFB8CC',' opacity=".75"')).join('')+(o.nest?E(30,-96,9,4,'#9A6A42')+C(26,-100,3.4,'#8ECAF0')+C(33,-101,3.4,'#8ECAF0'):'')+'</g>';
 return T(x,y,s,d)};
// 長椅
const bench=(x,y,s,c='#C8925A')=>T(x,y,s,shd(0,2,32,3)+R(-30,-22,60,5,c,2)+R(-30,-14,60,5,dk(c,.08),2)+R(-28,-30,56,5,lt(c,.1),2)+R(-26,-12,4,12,'#7A6A8A',1)+R(22,-12,4,12,'#7A6A8A',1)+hi(-20,-29,8,1,.4));
// 國旗旗桿（臺灣國旗：紅底、藍色左上角、白色太陽 12 道光芒）
const flagTW=(w)=>{const h=w*2/3;let d=R(0,0,w,h,'#E8303A')+R(0,0,w/2,h/2,'#1E3A9A');const cx=w/4,cy=h/4,r1=h*.15,r2=h*.2;
 for(let i=0;i<12;i++){const a=i*30*D2R,b=(i*30+15)*D2R,c2=(i*30-15)*D2R;d+=P(`M${n(cx+r2*1.5*Math.cos(a))} ${n(cy+r2*1.5*Math.sin(a))} L${n(cx+r1*Math.cos(b))} ${n(cy+r1*Math.sin(b))} L${n(cx+r1*Math.cos(c2))} ${n(cy+r1*Math.sin(c2))}Z`,'#FFFFFF')}
 return d+C(cx,cy,r1*.95,'#1E3A9A')+C(cx,cy,r1*.8,'#FFFFFF')};
const flagpole=(x,y,s)=>T(x,y,s,shd(0,2,14,2.4)+R(-10,-6,20,6,'#C8C0D8',2)+R(-2,-150,4,146,'#E4E0EC',2)+C(0,-152,4,'#FFCB4D')+`<g class="a31xfl" style="animation-duration:2.8s">${T(2,-146,1,flagTW(42))}</g>`);
// 學校大樓（奶油色牆、磚紅色走廊、一排排窗戶、中間鐘塔；沒有校名、校徽、文字）
const school=(x,y,s,o={})=>{const fl=o.fl||3,w=o.w||340,fh=44,h=fl*fh+16;let d=shd(0,3,w/2+14,6);
 d+=R(-w/2,-h,w,h,'#FFF2DE',3)+R(-w/2,-h,w,5,'#F6DCC0',2);
 for(let f=0;f<fl;f++){const fy=-h+14+f*fh;
  for(let wx=-w/2+10;wx<w/2-30;wx+=33){if(Math.abs(wx+12)<30&&f===fl-1)continue;d+=R(wx,fy+4,24,24,'#BFE6FA',3)+R(wx+2,fy+6,7,20,'#FFFFFF',1.6,' opacity=".5"')+R(wx,fy+16,24,2,'#FFFFFF',0,' opacity=".6"');
   if((wx*7+f*13)%5===0)d+=P(`M${wx+2} ${fy+6} Q${wx+8} ${fy+16} ${wx+4} ${fy+26} H${wx+2}Z`,'#FFB8CC',' opacity=".8"');
   if((wx*3+f*11)%7===0)d+=C(wx+18,fy+24,3,'#6CC46A')+R(wx+15,fy+25,6,3,'#E8896A',1)}
  d+=R(-w/2,fy+fh-10,w,5,'#E8896A',1)+R(-w/2,fy+fh-5,w,3,'#F2A88A',0)}
 for(let px=-w/2+4;px<w/2;px+=66)d+=R(px,-h+8,4,h-8,'#F6DCC0',1);
 d+=P(`M${-w/2-12} ${-h+2} L${-w/2+14} ${-h-20} H${w/2-14} L${w/2+12} ${-h+2}Z`,'#E07A5A')+R(-w/2-12,-h,w+24,5,'#C8604A',2)+hi(-w/4,-h-12,w/6,2,.35);
 // 入口（中間一樓，玻璃門）
 d+=R(-30,-40,60,40,'#E8896A',4)+R(-24,-34,48,34,'#CDEBFA',3)+SL('M0 -34 V0','#FFFFFF',1.6)+R(-34,-46,68,8,'#C8604A',3);
 // 鐘塔（時間 7:50 左右，早上）
 const tw=-h-62;d+=R(-28,tw,56,64,'#FFE8CC',3)+R(-28,tw,56,5,'#F6DCC0',2)+P(`M-36 ${tw} L0 ${tw-34} L36 ${tw}Z`,'#E07A5A')+C(0,tw+28,17,'#FFFFFF')+C(0,tw+28,17,'none',' stroke="#E8896A" stroke-width="2.6"')+
  [0,90,180,270].map(a=>C(13*Math.cos(a*D2R),tw+28+13*Math.sin(a*D2R),1.4,'#C8A8D8')).join('')+SL(`M0 ${tw+28} L-2 ${tw+17} M0 ${tw+28} L9 ${tw+31}`,'#5A4A6A',2.2)+C(0,tw+28,2,'#5A4A6A')+
  P(`M-6 ${tw-34} h12 v-4 h-12z`,'#FFCB4D')+T(0,tw-44,1,`<g class="rd4sw">${C(0,0,6,'#FFCB4D')+P('M-6 0 Q0 9 6 0Z','#F2B020')+hi(-2,-2,1.6,1,.6)}</g>`);
 return T(x,y,s,d)};
// 簡單的遠景樹（一排圓圓的）
const treeRow=(W,y,s,seed,c='#7CC872')=>{const r=rng(seed);let d='';for(let x=-380;x<W+380;x+=46*s+r()*30*s){const k=(.8+r()*.5)*s;d+=T(x,y,k,R(-3,-14,6,14,'#A8744A',2)+C(0,-26,18,r()<.5?c:dk(c,.08))+C(-10,-20,11,lt(c,.08))+hi(-6,-34,5,2,.3))}return d};
// 溜滑梯（平台＋屋頂＋梯子＋滑道）
const slide=(x,y,s)=>T(x,y,s,shd(10,2,80,6)+R(-40,-86,6,86,'#7EC6F0',2)+R(-2,-86,6,86,'#7EC6F0',2)+[0,1,2,3,4,5].map(i=>R(-38,-14-i*13,36,4,'#FFCB4D',2)).join('')+
 R(-44,-92,52,8,'#FF8A80',3)+P('M-48 -92 L-18 -122 L12 -92Z','#B8A4F4')+P('M-18 -122 L-6 -110 L-30 -110Z','#D0C2FA')+R(-46,-94,56,3,'#FFFFFF',1,' opacity=".4"')+
 P('M8 -90 Q30 -88 52 -40 Q62 -16 86 -10 L88 0 Q56 2 44 -30 Q30 -70 8 -78Z','#FFB84A')+P('M10 -86 Q30 -84 48 -42 Q58 -20 84 -12','none',' stroke="#FFE08A" stroke-width="3" stroke-linecap="round"')+R(80,-10,10,10,'#E89A3A',2));
// 盪鞦韆（架子＋兩個鞦韆，一個有小朋友在盪）
const swingSet=(x,y,s,kc='#F4E0C8')=>{const sw=(cx,who,dl)=>`<g class="a31xhang" style="transform-box:view-box;transform-origin:${cx}px -96px;animation-duration:2.6s;animation-delay:-${dl}s">${SL(`M${cx-10} -96 V-30 M${cx+10} -96 V-30`,'#B8AEDC',1.6)+R(cx-13,-32,26,5,'#FF8A80',2)+(who&&!NK?T(cx,-30,1.6,E(0,-6,6,6,kc)+C(-4,-17,2.6,kc)+C(4,-17,2.6,kc)+C(0,-14,7,kc)+C(-2.4,-14.4,.9,'#2A1E36')+C(2.4,-14.4,.9,'#2A1E36')+cheek(-4,-12,1.2,.7)+cheek(4,-12,1.2,.7)+P('M-7 -19 Q0 -25 7 -19Z','#FFD84A')+SL('M-3 0 l-3 5 M3 0 l3 5',kc,2.4)):'')}</g>`;
 return T(x,y,s,shd(0,2,60,4)+SL('M-54 0 L-44 -98 L-34 0 M34 0 L44 -98 L54 0','#7A8AD8',4)+R(-46,-100,92,6,'#7A8AD8',3)+sw(-18,true,0)+sw(18,false,1.3))};
// 跳格子（粉筆畫的格子：單格雙格，格子裡是小圓點，不寫字）
const hopGrid=(x,y,s,c='#FFFFFF')=>{const cell=(cx,cy)=>R(cx-11,cy-8,22,16,'none',1,` stroke="${c}" stroke-width="1.8" opacity=".9"`);let d='';
 const L=[[0,0],[0,-16],[-11,-32],[11,-32],[0,-48],[-11,-64],[11,-64],[0,-80]];L.forEach(([a,b],i)=>{d+=cell(a,b);d+=Array.from({length:Math.min(i+1,5)},(_,k)=>C(a-6+k*3,b,1,c,' opacity=".9"')).join('')});
 d+=P('M0 -96 Q-12 -96 -11 -88 H11 Q12 -96 0 -96Z','none',` stroke="${c}" stroke-width="1.8" opacity=".9"`)+P(star5(18,-4,4),'#FFCB4D',' opacity=".8"')+C(-20,-30,4,'none',' stroke="#FF9AB8" stroke-width="1.6"');
 return T(x,y,s,`<g transform="skewX(-14) scale(1 .62)">${d}</g>`+beanbag(16,-46,20))};
// 飲水機（不鏽鋼，水龍頭；旁邊小水滴）
const fountain=(x,y,s)=>T(x,y,s,shd(0,1,14,2)+R(-12,-34,24,34,'#D8DEEA',3)+R(-12,-34,24,6,'#EEF2F8',2)+R(-8,-26,16,10,'#BFC8D8',2)+R(-2,-40,4,7,'#A8B4C8',1)+`<g class="rd4tw">${P('M4 -38 q2 3 0 5 q-2 -2 0 -5z','#7EC6F0')}</g>`+hi(-8,-30,2,6,.4));
// 黑板（綠色，上面是粉筆畫：太陽、花、星星、ㄅ形狀的小圖，不寫字）
const chalkboard=(x,y,s,w=180,h=96)=>T(x,y,s,R(-w/2-6,-h-6,w+12,h+12,'#C8925A',4)+R(-w/2,-h,w,h,'#3E7A5E',2)+R(-w/2,-h,w,h*.3,'#4A8A6A',2,' opacity=".5"')+
 C(-w/2+28,-h+26,12,'none',' stroke="#FFF2A8" stroke-width="2"')+[0,45,90,135,180,225,270,315].map(a=>SL(`M${n(-w/2+28+16*Math.cos(a*D2R))} ${n(-h+26+16*Math.sin(a*D2R))} l${n(5*Math.cos(a*D2R))} ${n(5*Math.sin(a*D2R))}`,'#FFF2A8',1.6)).join('')+
 [[0,-h+40],[26,-h+52],[-22,-h+60]].map(([a,b],i)=>P(star5(a,b,6),['#FFFFFF','#FFB8CC','#B8E4FF'][i],' opacity=".85"')).join('')+
 SL(`M${w/2-50} ${-28} q6 -14 12 0 q6 -14 12 0 q6 -14 12 0`,'#FFFFFF',1.8,' opacity=".8"')+C(w/2-24,-h+30,9,'none',' stroke="#FFB8CC" stroke-width="1.8"')+SL(`M${w/2-24} ${-h+39} V${-h+60} M${w/2-30} ${-h+48} q6 4 12 0`,'#8ED27A',1.6)+
 R(-w/2-6,-4,w+12,7,'#B07A4A',2)+R(-w/2+20,-6,10,3,'#FFFFFF',1)+R(-w/2+36,-6,8,3,'#FFB8CC',1)+R(w/2-40,-7,14,4,'#E8D8C8',1));
// 課表（圖示，不是字）：5 天 × 4 節
const ICO=[(x,y)=>R(x-5,y-4,10,8,'#7EC6F0',1.4)+SL(`M${x} ${y-4} V${y+4}`,'#FFFFFF',1),            // 書
 (x,y)=>SL(`M${x-2} ${y+3} V${y-5} L${x+4} ${y-6} V${y+2}`,'#B48CF0',1.6)+C(x-3,y+3,2.2,'#B48CF0')+C(x+3,y+2,2.2,'#B48CF0'), // 音樂
 (x,y)=>C(x,y,4.6,'#FF8A80')+SL(`M${x-4.6} ${y} Q${x} ${y+3} ${x+4.6} ${y}`,'#FFFFFF',1),                                     // 球
 (x,y)=>SL(`M${x-4} ${y+4} L${x+3} ${y-3}`,'#C8925A',2)+C(x+4,y-4,2.4,'#FF9AB8'),                                              // 畫筆
 (x,y)=>C(x,y+1,4,'#FF6A5A')+SL(`M${x} ${y-3} q1 -2 3 -3`,'#5DAA5A',1.2),                                                    // 蘋果（午餐）
 (x,y)=>P(star5(x,y,4.6),'#FFCB4D')];                                                                                          // 星星
const timetable=(x,y,s,seed=62)=>{const r=rng(seed);let d=R(-44,-38,88,76,'#FFFFFF',4)+R(-44,-38,88,12,'#FFD8E4',4)+R(-44,-30,88,4,'#FFD8E4');
 ['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4'].forEach((c,i)=>d+=C(-32+i*16,-32,3.4,c));
 for(let rr=0;rr<4;rr++)for(let cc=0;cc<5;cc++){const cx=-32+cc*16,cy=-16+rr*14;d+=R(cx-7,cy-6,14,12,rr%2?'#F6F2FC':'#FFFFFF',1.6);d+=ICO[Math.floor(r()*ICO.length)](cx,cy)}
 return T(x,y,s,shd(0,40,40,2,.1)+d+C(0,-42,2.6,'#FF8A80')+hi(-36,-34,8,1.4,.4))};
// 書包（打開的，裡面有書）
const schoolBag=(x,y,s,c='#FF8FB8',open=true)=>T(x,y,s,shd(0,1,22,3)+(open?R(-12,-42,6,20,'#7EC6F0',1)+R(-4,-46,6,24,'#FFCB4D',1)+R(4,-40,6,18,'#8ED27A',1):'')+R(-20,-30,40,30,c,7)+P('M-20 -24 Q0 -40 20 -24 V-16 H-20Z',dk(c,.12))+R(-6,-14,12,8,lt(c,.3),2)+C(0,-10,1.6,'#FFE08A')+
 SL('M-14 -30 Q-18 -44 -6 -44 M14 -30 Q18 -44 6 -44','#E2607A',2.4)+hi(-14,-24,3,2,.4)+R(-17,-6,10,5,'#FFFFFF',1.4)+P(star5(-12,-3.6,1.6),'#FFCB4D'));
// 名字貼紙（一張貼紙：皇冠、星星小牌子，不寫字）
const stickerSheet=(x,y,s,rot=-8)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-18,-13,36,26,'#FFFFFF',2)+R(-18,-13,36,26,'none',2,' stroke="#E8E0F2" stroke-width="1"')+[[-9,-5],[9,-5],[-9,6],[9,6]].map(([a,b],i)=>R(a-7,b-4,14,8,['#FFE08A','#FFD8E4','#D8ECFF','#E0F4D8'][i],3)+P(star5(a-3.6,b,2),'#FF9AB8')+R(a-.4,b-1,5,2,'#C8B8E0',1)).join('')}</g>`);
// 鬧鐘
const alarm=(x,y,s,c='#FF8A80')=>T(x,y,s,shd(0,1,12,2)+C(-7,-24,4,dk(c,.1))+C(7,-24,4,dk(c,.1))+C(0,-14,12,c)+C(0,-14,9,'#FFFFFF')+SL('M0 -14 L0 -21 M0 -14 L5 -12','#5A4A6A',1.6)+R(-9,-3,4,4,'#B8AEDC',1)+R(5,-3,4,4,'#B8AEDC',1)+hi(-5,-20,2,1,.6));
// 檯燈（暖光）
const lamp=(x,y,s)=>T(x,y,s,`<g class="rd4tw" style="animation-duration:5s">${P('M-6 -62 L-46 8 H40 Z','#FFF2B8',' opacity=".35"')}</g>`+shd(0,1,16,2.4)+R(-14,-5,28,5,'#B8A4F4',2)+SL('M0 -5 L-8 -40 L2 -62','#9A88E0',3.4)+P('M-14 -70 Q2 -84 16 -66 L8 -58 Q0 -66 -8 -60Z','#B8A4F4')+E(2,-61,6,2.4,'#FFF6C8'));
// 小盆栽
const plantPot=(x,y,s,c='#E8896A')=>T(x,y,s,shd(0,0,10,1.6)+P('M-8 0 Q-10 -8 -9 -12 H9 Q10 -8 8 0Z',c)+R(-10,-14,20,4,dk(c,.1),2)+`<g class="rd4sw">${E(-4,-22,4,9,'#4FBF5A',' transform="rotate(-20 -4 -22)"')+E(4,-24,4,10,'#3EA650',' transform="rotate(18 4 -24)"')+E(0,-28,3.4,8,'#62CE5E')}</g>`);
// 金魚缸
const fishBowl=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+C(0,-16,16,'#DFF4FF',' opacity=".9"')+P('M-15 -12 Q0 -6 15 -12 Q14 0 0 1 Q-14 0 -15 -12Z','#9AD8F6',' opacity=".8"')+R(-10,-32,20,4,'#C8E8F8',2)+
 `<g class="a31xswim" style="animation-duration:5s">${E(-2,-12,4.4,3,'#FF9A4A')+P('M2 -12 l4 -3 v6z','#FF9A4A')+C(-4,-13,.8,'#2A1E36')}</g>`+`<g class="rd4up" style="animation-duration:4s">${C(4,-18,1.2,'#FFFFFF')}</g>`+hi(-8,-24,3,5,.55,-20));
// 睡覺的小貓（尾巴會搖、身體輕輕起伏）
const sleepCat=(x,y,s,c='#F4C890')=>T(x,y,s,E(0,2,30,6,'#B8A4F4')+E(0,0,28,5,'#D8CCFA')+`<g class="a31xtl" style="transform-box:fill-box;transform-origin:100% 50%">${SL('M-14 -4 Q-30 -6 -26 -16',c,4)}</g>`+
 `<g class="rd4bob" style="animation-duration:3.6s">${E(0,-8,16,9,c)+C(12,-12,8,c)+P('M7 -18 L9 -24 L13 -19Z M14 -19 L18 -24 L19 -17Z',c)+SL('M9 -12 q1.6 1.4 3.2 0 M14 -12 q1.6 1.4 3.2 0','#5A3A3A',1)+cheek(10,-9,1.4,.6)+cheek(17,-9,1.4,.6)+SL('M-6 -14 q3 -2 6 0 M-2 -6 q3 -2 6 0','#E8A860',1.4,' opacity=".6"')}</g>`+
 `<g class="a31xst" style="animation-duration:3.6s">${SL('M24 -24 h4 l-4 5 h4','#8A7AD8',1.2)}</g>`);
// 窗戶（白天或晚上）
const windowV=(x,y,s,night,w=120,h=100)=>{const g=uid('wn');let d=`<defs>${lg(g,night?[[0,'#4A5ABE'],[1,'#8A86DE']]:[[0,'#9ED8F8'],[1,'#E0F4FF']])}</defs>`+R(-w/2-6,-h-6,w+12,h+12,'#FFFFFF',4)+R(-w/2,-h,w,h,`url(#${g})`,2);
 if(night){d+=P(`M${w/4} ${-h*.72} a12 12 0 1 0 8 18 a9 9 0 1 1 -8 -18z`,'#FFF2B8')+[[-.3,-.8],[-.1,-.55],[.1,-.85],[-.38,-.4],[.36,-.3]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.7}s">${P(star5(a*w,b*h,2.6+i%2),'#FFFFFF')}</g>`).join('')+
  E(0,-8,w/2,12,'#5A7AC8',' opacity=".6"')+[[-.3,-.24],[.15,-.18],[.32,-.36]].map(([a,b],i)=>`<g class="rd4fl" style="animation-delay:-${i*2}s">${C(a*w,b*h,1.8,'#FFF29A')+C(a*w,b*h,4,'#FFF29A',' opacity=".3"')}</g>`).join('')}
 else d+=C(w*.28,-h*.72,10,'#FFF2B8')+`<g class="rd4dr" style="animation-duration:30s">${cloud(-w*.18,-h*.6,.32)}</g>`+
  // 場景升級（n31d4 開著、不是 lite）：窗外遠遠的山和房子（越遠越淡）
  ((()=>{try{return typeof G.__b31up==='function'&&G.__b31up()}catch(e){return false}})()?P(`M${-w/2} ${-h*.3} Q${-w*.3} ${-h*.5} ${-w*.08} ${-h*.36} Q${w*.12} ${-h*.56} ${w*.32} ${-h*.38} L${w/2} ${-h*.42} V0 H${-w/2}Z`,'#C4D4EE',' opacity=".7"')+
   [[-.46,.22,.16],[-.28,.3,.12],[-.14,.18,.14],[.04,.26,.12],[.2,.2,.16],[.36,.3,.12]].map(([a,b,c])=>R(a*w,-h*b,c*w,h*b,'#D4DEF0',1,' opacity=".85"')+R(a*w+c*w*.25,-h*b+h*.05,c*w*.2,h*.04,'#FFFFFF',.5,' opacity=".7"')).join(''):'')+C(-w*.3,-12,22,'#8ED27A')+C(-w*.1,-6,18,'#7CC46A')+C(w*.3,-8,20,'#8ED27A');
 d+=SL(`M0 ${-h} V0 M${-w/2} ${-h/2} H${w/2}`,'#FFFFFF',4);
 return T(x,y,s,d)};
const curtains=(x,y,s,w,h,c='#FFB8CC')=>T(x,y,s,`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:6s">${P(`M${-w/2-14} ${-h-10} Q${-w/2+16} ${-h/2} ${-w/2-4} 0 H${-w/2-22} V${-h-10}Z`,c)+SL(`M${-w/2-16} ${-h} V-6`,lt(c,.3),1.4,' opacity=".6"')}</g>`+
 `<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:6.6s">${P(`M${w/2+14} ${-h-10} Q${w/2-16} ${-h/2} ${w/2+4} 0 H${w/2+22} V${-h-10}Z`,c)}</g>`+R(-w/2-26,-h-14,w+52,6,'#C8925A',3));
// 氣球（一串，會上下飄）
const balloons=(x,y,s,cols,dl=0)=>`<g class="rd4bob" style="animation-duration:4.6s;animation-delay:-${dl}s">${T(x,y,s,cols.map((c,i)=>{const bx=(i-(cols.length-1)/2)*14,by=-60-(i%2)*14;return SL(`M0 0 Q${bx*.4} ${by/2} ${bx} ${by+12}`,'#C8C0D8',.9)+E(bx,by,9,11,c)+P(`M${bx-2} ${by+11} h4 l-2 3z`,dk(c,.1))+hi(bx-3,by-4,2.4,3.4,.55,-20)}).join(''))}</g>`;
// 彩色紙花（往下飄）
const confetti=(W,H,s,k,seed)=>{const r=rng(seed);let d='';const cs=['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'];for(let i=0;i<k;i++){const x=-200+r()*(W+400),y=r()*H*.5;
 d+=`<g class="a31xconf" style="animation-delay:-${(r()*8).toFixed(1)}s;animation-duration:${(7+r()*5).toFixed(1)}s">${i%3?R(x,y,5*s,3*s,cs[i%6],1,` transform="rotate(${Math.round(r()*90)} ${n(x)} ${n(y)})"`):C(x,y,2.4*s,cs[i%6])}</g>`}return d};
// 掛布條（沒有字：星星、愛心、大星星）
const banner=(x,y,s,w=300)=>T(x,y,s,SL(`M${-w/2-20} -10 Q0 6 ${w/2+20} -10`,'#C8B8E0',1.6)+P(`M${-w/2} -8 Q0 6 ${w/2} -8 L${w/2-8} 30 Q0 44 ${-w/2+8} 30Z`,'#FFF6E0')+P(`M${-w/2} -8 Q0 6 ${w/2} -8 L${w/2-2} 4 Q0 18 ${-w/2+2} 4Z`,'#FF9AB8')+
 P(star5(0,18,13),'#FFCB4D')+P(star5(0,18,6),'#FFFFFF',' opacity=".7"')+[-1,1].map(k=>[60,110].map((dx,i)=>i?P(star5(k*dx,20,6),'#7EC6F0'):P(heartP(k*dx,18,6),'#FF8A80')).join('')).join('')+
 P(`M${-w/2+8} 30 l-6 14 l12 -6z M${w/2-8} 30 l6 14 l-12 -6z`,'#FF9AB8'));
const heartP=(x,y,r)=>`M${n(x)} ${n(y+r*.9)} C${n(x-r*1.4)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.45)} C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.4)} ${n(y-r*.1)} ${n(x)} ${n(y+r*.9)}Z`;
// 椅子（禮堂、教室；背面）
const chairB=(x,y,s,c='#B8A4F4')=>T(x,y,s,shd(0,1,12,2)+R(-10,-34,20,18,c,4)+R(-10,-34,20,5,lt(c,.25),3)+R(-11,-18,22,5,dk(c,.12),2)+R(-9,-14,3,14,'#9A88C8',1)+R(6,-14,3,14,'#9A88C8',1));
// 課桌（側面看，桌上有餐盤）
const desk=(x,y,s,o={})=>T(x,y,s,shd(0,1,34,3)+R(-32,-38,64,7,'#E8C090',2)+R(-32,-31,64,4,'#C8985A',1)+R(-28,-27,4,27,'#A8B4C8',1)+R(24,-27,4,27,'#A8B4C8',1)+R(-22,-27,44,10,'#F2D8B0',1)+
 (o.tray?R(-18,-44,26,6,'#E4E8F0',2)+C(-12,-46,4,'#FFFFFF')+C(-12,-47,3,'#FFF2C8')+C(-2,-46,3.4,'#8ED27A')+C(4,-46,3,'#FF9A6A')+R(12,-50,7,12,'#7EC6F0',2):'')+(o.cup?R(14,-48,6,10,'#FF9AB8',2):''));
// 打菜的小幫手（全身：白帽、口罩、圍裙，拿湯勺）
const helperKid=(x,y,s,c,kind='bear',ladle=true)=>{const ear=kind==='bunny'?E(-4,-31,2.4,6,c)+E(4,-31,2.4,6,c):C(-7,-27,3.4,c)+C(7,-27,3.4,c);
 return T(x,y,s*1.9,shd(0,0,8,1.6)+E(-3,-1,3,1.6,dk(c,.15))+E(3,-1,3,1.6,dk(c,.15))+E(0,-8,8,8,c)+P('M-6 -13 H6 Q7 -6 5 0 H-5 Q-7 -6 -6 -13Z','#FFFFFF')+ear+C(0,-20,9,c)+
  `<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3.2,-21,1.3,'#2A1E36')+C(3.2,-21,1.3,'#2A1E36')}</g>`+cheek(-6,-18,1.4,.6)+cheek(6,-18,1.4,.6)+R(-5,-19,10,5,'#FFFFFF',2)+SL('M-5 -18 l-3 -2 M5 -18 l3 -2','#E4E8F0',.6)+
  C(-4,-29,3.6,'#FFFFFF')+C(0,-31,4.2,'#FFFFFF')+C(4,-29,3.6,'#FFFFFF')+R(-6,-29,12,4,'#FFFFFF',1)+
  (ladle?`<g class="rd4sw" style="animation-duration:2.4s">${SL('M7 -10 L12 -22','#A8B4C8',1.4)+E(12.6,-23,3,1.8,'#C8D0DC')}</g>`:''))};
// 湯桶、飯桶（不鏽鋼，熱氣往上飄）
const steam=(x,y,s,k=3)=>Array.from({length:k},(_,i)=>`<g class="rd4up" style="animation-duration:${(3.6+i*.6).toFixed(1)}s;animation-delay:-${(i*1.2).toFixed(1)}s">${SL(`M${n(x+(i-1)*8*s)} ${n(y)} q${n(-4*s)} ${n(-6*s)} 0 ${n(-12*s)} q${n(4*s)} ${n(-6*s)} 0 ${n(-12*s)}`,'#FFFFFF',2.4*s,' opacity=".75"')}</g>`).join('');
const souppot=(x,y,s,fill='#FFD27A')=>T(x,y,s,shd(0,1,22,3)+R(-20,-30,40,30,'#C8D0DC',5)+R(-20,-30,40,7,'#E4E8F0',3)+E(0,-30,19,4,fill)+R(-26,-24,6,4,'#A8B4C8',2)+R(20,-24,6,4,'#A8B4C8',2)+hi(-12,-20,3,6,.4))+steam(x,y-36*s,s);
const tray=(x,y,s,items)=>T(x,y,s,R(-24,-8,48,8,'#D8DEEA',2)+R(-22,-12,44,6,'#EEF2F8',2)+items);
// 倉鼠籠（教室角落的豆豆；滾輪會轉）
const hamCage=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-8,68,8,'#7EC6F0',3)+R(-34,-56,68,48,'#FFFFFF',4,' opacity=".25"')+Array.from({length:9},(_,i)=>SL(`M${-30+i*7.5} -56 V-8`,'#C8D0DC',1)).join('')+P('M-34 -56 Q0 -76 34 -56Z','none',' stroke="#C8D0DC" stroke-width="1.6"')+
 E(0,-10,30,3,'#FFE8B0')+`<g class="a31xspin" style="animation-duration:5s">${C(-16,-30,14,'none',' stroke="#FFB84A" stroke-width="2.4"')+SL('M-30 -30 H-2 M-16 -44 V-16','#FFB84A',1.2)}</g>`+
 T(14,-12,.28,`<g>${E(50,72,28,22,'#F2B872')+E(50,77,18,15,'#FFF4E2')+C(31,27,7.4,'#D8965A')+C(69,27,7.4,'#D8965A')+E(50,44,23,19.6,'#F2B872')+E(30.6,52,9.4,8.6,'#FFD9A8')+E(69.4,52,9.4,8.6,'#FFD9A8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(41.4,43,3.6,'#2A1E36')+C(58.6,43,3.6,'#2A1E36')}</g>`+E(50,49,2.4,1.6,'#FF8FA8')}</g>`)+R(-6,-18,10,6,'#8ECAF0',2));
// 布告欄（小朋友的畫）
const board=(x,y,s,w=110,h=64)=>T(x,y,s,R(-w/2-4,-h-4,w+8,h+8,'#C8925A',3)+R(-w/2,-h,w,h,'#F2D8B0',2)+[[-36,-40,'#FFE8F0'],[-6,-44,'#E8F4FF'],[26,-38,'#F0FFE8'],[-24,-14,'#FFF6D8'],[12,-16,'#F4ECFF']].map(([a,b,c],i)=>`<g transform="rotate(${(i%2?4:-5)} ${a} ${b})">${R(a-13,b-11,26,22,c,1.4)+C(a,b-12,1.8,'#FF8A80')+
 [()=>C(a,b,5,'#FFCB4D'),()=>P(heartP(a,b,5),'#FF8FB8'),()=>P('M'+(a-8)+' '+(b+6)+' L'+a+' '+(b-6)+' L'+(a+8)+' '+(b+6)+'Z','#8ED27A'),()=>P(star5(a,b,6),'#7EC6F0'),()=>E(a,b,7,4,'#B8A4F4')][i]()}</g>`).join(''));
// 櫃子（後面放書包的小格子）
const cubbies=(x,y,s,cols=5,seed=4)=>{const r=rng(seed);const bc=['#FF8FB8','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9A6A'];let d=R(-cols*14-4,-62,cols*28+8,62,'#E8C090',3);
 for(let rr=0;rr<2;rr++)for(let c=0;c<cols;c++){const cx=-cols*14+c*28+14,cy=-44+rr*28;d+=R(cx-12,cy-14,24,24,'#FFF2DE',2);if(r()<.8)d+=R(cx-8,cy-8,16,16,bc[(c+rr*2)%6],4)+R(cx-4,cy-2,8,4,'#FFFFFF',1,' opacity=".5"')}return T(x,y,s,shd(0,1,cols*14+6,3)+d)};
// 牆上的時鐘
const wallClock=(x,y,s,hh=12,mm=0)=>{const a1=(hh%12+mm/60)*30*D2R,a2=mm*6*D2R;return T(x,y,s,C(0,0,16,'#FFFFFF')+C(0,0,16,'none',' stroke="#B8A4F4" stroke-width="3"')+[0,90,180,270].map(a=>C(12*Math.cos(a*D2R),12*Math.sin(a*D2R),1.3,'#C8B8E0')).join('')+SL(`M0 0 L${n(7*Math.sin(a1))} ${n(-7*Math.cos(a1))} M0 0 L${n(11*Math.sin(a2))} ${n(-11*Math.cos(a2))}`,'#5A4A6A',2)+C(0,0,1.8,'#5A4A6A'))};
// 舞台布幕
const stageCurtain=(W,H,s,y0,h,c='#B86AD8')=>{const g=uid('cu');let d=`<defs>${lg(g,[[0,lt(c,.2)],[.5,c],[1,dk(c,.12)]],1,0)}</defs>`;
 const side=(x0,dir)=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8s">${P(`M${n(x0)} ${n(y0)} H${n(x0+dir*110*s)} Q${n(x0+dir*70*s)} ${n(y0+h*.5)} ${n(x0+dir*96*s)} ${n(y0+h)} H${n(x0)}Z`,`url(#${g})`)+[30,60,86].map(k=>SL(`M${n(x0+dir*k*s)} ${n(y0+8*s)} Q${n(x0+dir*(k-14)*s)} ${n(y0+h*.5)} ${n(x0+dir*(k-4)*s)} ${n(y0+h)}`,dk(c,.2),2*s,' opacity=".5"')).join('')+C(x0+dir*92*s,y0+h*.56,6*s,'#FFCB4D')}</g>`;
 d+=side(W*.08-30*s,1)+side(W*.92+30*s,-1);
 let v=`M${W*.02} ${y0}`;for(let x=W*.02;x<W*.98;x+=40*s)v+=` q${n(20*s)} ${n(22*s)} ${n(40*s)} 0`;d+=R(W*.02,y0-30*s,W*.96,30*s,dk(c,.08))+P(v+` V${n(y0-30*s)} H${W*.02}Z`,c)+R(W*.02,y0-32*s,W*.96,5*s,'#FFCB4D');
 return d};
const spotlight=(x,y,s,c='#FFF6C8',rot=0)=>`<g class="rd4tw" style="animation-duration:4s">${T(x,y,s,`<g transform="rotate(${rot})">${P('M-8 0 L-70 260 H70 L8 0Z',c,' opacity=".28"')}</g>`)}</g>`;
const podium=(x,y,s)=>T(x,y,s,shd(0,1,26,3)+P('M-20 0 L-16 -40 H16 L20 0Z','#C8925A')+R(-24,-48,48,9,'#E8C090',3)+P(star5(0,-22,7),'#FFCB4D')+hi(-12,-30,2,8,.3)+
 `<g class="rd4sw">${[-12,-4,6,14].map((a,i)=>SL(`M${a*.4} -48 Q${a*.7} -58 ${a} -64`,'#5DAA5A',1.2)+C(a,-66,4,['#FF8FB8','#FFCB4D','#FF8A80','#B8A4F4'][i])).join('')}</g>`);
// 吊扇（教室天花板，會轉）
const ceilingFan=(x,y,s)=>T(x,y,s,R(-1.6,0,3.2,16,'#C8C0D8')+`<g class="a31xspin" style="animation-duration:2.2s">${[0,120,240].map(a=>`<g transform="rotate(${a})">${E(22,0,22,4.4,'#E4E0EC')+E(22,-1,18,2,'#FFFFFF',' opacity=".5"')}</g>`).join('')}</g>`.replace('<g class="a31xspin"','<g transform="translate(0 18)"><g class="a31xspin"')+'</g>'+C(0,18,6,'#B8B0CC')+C(0,18,2.4,'#E8E4F0'));
// 日光燈
const tubeLight=(x,y,s,w=90)=>T(x,y,s,R(-w/2,0,w,7,'#E8E4F0',3)+R(-w/2+4,6,w-8,4,'#FFFDF0',2)+`<g class="rd4tw" style="animation-duration:6s">${R(-w/2,9,w,3,'#FFF8D0',1.5,' opacity=".6"')}</g>`);
// 高書櫃（書、玩偶兔子全身坐著、小球）
const bookcase=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-150,68,150,'#C8925A',4)+R(-30,-146,60,142,'#F2D8B0',2)+[-102,-56].map(y=>R(-30,y,60,5,'#C8925A')).join('')+
 [0,1,2,3,4,5].map(i=>R(-28+i*8,-144+(i%3)*4,7,40-(i%3)*4,['#FF8A80','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9AB8'][i],1.4)).join('')+
 T(-10,-60,1,E(0,-8,8,8,'#FFFFFF')+E(-4,-24,2.4,7,'#FFFFFF')+E(4,-24,2.4,7,'#FFFFFF')+C(0,-16,7,'#FFFFFF')+C(-2.4,-16,1,'#2A1E36')+C(2.4,-16,1,'#2A1E36')+cheek(-4,-13,1.4,.7)+cheek(4,-13,1.4,.7)+E(-4,0,3,2,'#F4E8F4')+E(4,0,3,2,'#F4E8F4'))+
 C(16,-66,8,'#FF8FB8')+SL('M8 -66 Q16 -62 24 -66','#FFFFFF',1.4)+R(-26,-38,24,32,'#B8E4FF',2)+R(2,-30,24,24,'#FFE08A',3)+P(star5(14,-18,5),'#FFFFFF'));
// 書桌椅（背面）
const deskChair=(x,y,s,c='#7EC6F0')=>T(x,y,s,shd(0,1,26,3)+R(-22,-60,44,30,c,8)+R(-18,-56,36,6,lt(c,.3),3)+R(-24,-30,48,8,dk(c,.12),3)+R(-20,-22,4,22,'#9AA4C0',2)+R(16,-22,4,22,'#9AA4C0',2));
// 相框（小朋友畫的家）
const frameArt=(x,y,s,rot=0)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-20,-16,40,32,'#E8B87A',3)+R(-16,-12,32,24,'#FFFFFF',1)+P('M-8 6 V-2 L0 -8 L8 -2 V6Z','#FF9AB8')+R(-2,0,4,6,'#B8A4F4')+C(9,-7,3,'#FFCB4D')+SL('M-14 8 H14','#8ED27A',2)}</g>`);
// 小水壺（貼著名字貼紙）
const bottle=(x,y,s,c='#8ED27A')=>T(x,y,s,R(-5,-24,10,24,c,4)+R(-4,-28,8,5,dk(c,.15),2)+R(-4,-14,8,5,'#FFFFFF',1.4)+P(star5(-1.6,-11.6,1.4),'#FF9AB8')+hi(-2.4,-20,1,4,.5));
// 舞台背板（彩虹拱門、星星）
const stageBack=(x,y,s)=>T(x,y,s,[['#FF9AB8',120],['#FFCB4D',108],['#8ED27A',96],['#7EC6F0',84],['#B8A4F4',72]].map(([c,r])=>P(`M${-r} 0 A${r} ${r*.78} 0 0 1 ${r} 0 H${r-12} A${r-12} ${(r-12)*.78} 0 0 0 ${-r+12} 0Z`,c,' opacity=".9"')).join('')+
 cloud(-104,4,.5)+cloud(104,4,.5)+[[-60,-70],[0,-90],[60,-70],[-30,-40],[30,-40]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.6}s">${P(star5(a,b,7),'#FFFFFF')}</g>`).join(''));
// 鋼琴（小小的直立琴）
const pianoS=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+R(-28,-46,56,46,'#8A6AD8',4)+R(-28,-46,56,8,'#A88AE8',3)+R(-24,-24,48,8,'#FFFFFF',1)+[0,1,2,3,4,5,6].map(i=>i%3!==2?R(-20+i*6.6,-24,3.4,5,'#3A2A5A',.6):'').join('')+R(-26,-16,4,16,'#6A4AB8')+R(22,-16,4,16,'#6A4AB8')+
 `<g class="a31xst">${SL('M14 -60 v-10 l6 -2 v9','#FF9AB8',1.6)+C(13,-60,2,'#FF9AB8')}</g>`+P('M-16 -46 L-6 -58 L-2 -46Z','#FFFFFF',' opacity=".9"'));
// 舞台前一排盆花
const flowerRowS=(x1,x2,y,s)=>{let d='';const k=Math.max(3,Math.round((x2-x1)/(34*s)));for(let i=0;i<=k;i++){const x=x1+(x2-x1)*i/k;d+=T(x,y,s,P('M-9 0 Q-10 -9 -8 -12 H8 Q10 -9 9 0Z','#E8896A')+R(-10,-14,20,4,'#C8604A',2)+C(-5,-18,5,['#FF9AB8','#FFCB4D','#FF8A80','#B8A4F4'][i%4])+C(4,-19,5,['#FFCB4D','#FF8A80','#B8A4F4','#FF9AB8'][i%4])+C(0,-24,5,'#FFFFFF')+C(0,-20,2,'#FFE08A'))}return d};
// 沙坑（小水桶、鏟子）
const sandbox=(x,y,s)=>T(x,y,s,E(0,0,50,12,'#C8925A')+E(0,-2,45,10,'#F6DC9A')+[[-20,-4],[12,-1],[26,-5]].map(([a,b])=>E(a,b,8,2.4,'#E8C878')).join('')+R(-6,-16,12,12,'#FF8A80',2)+R(-8,-18,16,3,'#E8604E',1)+SL('M14 -14 L22 -4','#7EC6F0',2)+E(23,-3,3,2,'#7EC6F0'));

/* ---- a5_props2：照 3.1 B31 的 e_props2.js 原樣複製（場景、角色共用小幫手；class 沿用 a31x，CSS 由 n31e 提供） ---- */
/* ---- e_props2：藝術節場景小物件（樂器、譜架、畫架、佈景、後台、戶外舞台、光線、地板） ---- */
// 光束（窗光、舞台燈），慢慢亮暗
const beam=(pts,op=.22,c='#FFFFFF',du=7)=>`<g class="rd4tw" style="animation-duration:${du}s">${P('M'+pts.map(p=>p.map(n).join(' ')).join(' L')+'Z',c,` opacity="${op}"`)}</g>`;
const dustSpk=(x,y,w,h,s,seed,k=8)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++)d+=`<g class="rd4tw" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2.4+r()*2).toFixed(1)}s">${C(x+r()*w,y+r()*h,(1+r()*1.4)*s,'#FFFFFF',' opacity=".8"')}</g>`;return d};
// 透視木地板（一條條木板、接縫錯開、亮面）
const planks=(W,H,fy,s,c1='#F2D2A0',c2='#DDB07A',seed=7)=>{const g=uid('pk');const r=rng(seed);let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);
 const vx=W/2,vy=fy-H*.9;const n0=26;for(let i=0;i<=n0;i++){const xb=-400+(W+800)*i/n0;const xt=vx+(xb-vx)*((fy-vy)/(H+10-vy));d+=SL(`M${n(xt)} ${n(fy)} L${n(xb)} ${n(H+10)}`,dk(c2,.1),1.1*s,' opacity=".45"')}
 for(let k=0;k<7;k++){const t=(k+1)/8,y=fy+(H-fy)*t*t*1.05;for(let i=0;i<n0;i++){if((i+k)%3)continue;const xa=-400+(W+800)*i/n0,xa2=-400+(W+800)*(i+1)/n0;const tt=(y-vy)/(H+10-vy);const x1=vx+(xa-vx)*tt,x2=vx+(xa2-vx)*tt;d+=SL(`M${n(x1)} ${n(y)} L${n(x2)} ${n(y)}`,dk(c2,.12),1*s,' opacity=".4"')}}
 for(let i=0;i<14;i++){const x=-300+r()*(W+600),y=fy+8*s+r()*(H-fy-10*s);d+=SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-1*s)} ${n(16*s)} 0`,lt(c1,.3),1.2*s,' opacity=".5"')}
 return d+R(-400,fy,W+800,3*s,'#FFFFFF',0,' opacity=".4"')};
// 牆（漸層＋小花紋）、護牆板、踢腳板
const roomWall=(W,H,fy,s,c1,c2,wc,seed)=>{let d=wallBG(W,H,c1,c2)+wallDots(W,0,fy-70*s,s,seed,lt(wc,.2));d+=R(-400,fy-62*s,W+800,62*s,wc)+R(-400,fy-64*s,W+800,5*s,lt(wc,.35))+R(-400,fy-8*s,W+800,8*s,dk(wc,.12));
 for(let x=-380;x<W+380;x+=74*s)d+=R(x,fy-52*s,64*s,38*s,'none',3*s,` stroke="${lt(wc,.3)}" stroke-width="${n(1.6*s)}"`);return d};
// 音符飄
const notesUp=(x,y,s,k,seed,cols=['#B8A4F4','#FF9AB8','#7EC6F0','#FFCB4D'])=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const nx=x+(r()-.5)*80*s,ny=y+r()*30*s;
 d+=`<g class="rd4up" style="animation-duration:${(6+r()*4).toFixed(1)}s;animation-delay:-${(r()*8).toFixed(1)}s">${T(nx,ny,s*(1+r()*.5),i%2?SL('M0 0 v-9 l6 -2 v8',cols[i%4],1.6)+C(-1.6,0,2.2,cols[i%4])+C(4.4,-2,2.2,cols[i%4]):SL('M0 0 v-10 q4 2 5 6',cols[i%4],1.6)+C(-1.8,0,2.4,cols[i%4]))}</g>`}return d};
// 臺灣傳統大鼓（紅色鼓身、金色鼓釘、木架）
const bigDrum=(x,y,s)=>T(x,y,s,shd(0,2,42,5)+SL('M-30 0 L-22 -40 M30 0 L22 -40 M-26 -14 H26','#8A5A3A',4)+E(0,-40,34,10,'#C8403A')+R(-34,-62,68,22,'#D84A40')+E(0,-40,34,10,'#B8362F',' opacity=".6"')+
 [-28,-14,0,14,28].map(a=>C(a,-60,1.6,'#FFCB4D')+C(a,-42,1.6,'#FFCB4D')).join('')+E(0,-62,34,10,'#F6E6C8')+E(0,-62,26,7,'#EED8B0')+hi(-22,-54,3,6,.35)+
 SL('M20 -66 L40 -84','#C8925A',2.6)+C(40,-84,3,'#E8504A')+SL('M-20 -66 L-36 -86','#C8925A',2.6)+C(-36,-86,3,'#E8504A'));
// 鑼（木架上掛著，會輕輕晃）
const gong=(x,y,s)=>T(x,y,s,shd(0,2,30,4)+R(-30,-96,6,96,'#9A6A42',2)+R(24,-96,6,96,'#9A6A42',2)+R(-34,-100,68,8,'#B8844E',3)+
 `<g class="rd4sw" style="transform-box:view-box;transform-origin:0px -92px;animation-duration:4s">${SL('M-8 -92 L-6 -78 M8 -92 L6 -78','#5A4A3A',1.2)+C(0,-56,22,'#E8B040')+C(0,-56,17,'#F2C860')+C(0,-56,6,'#E0A030')+hi(-8,-66,5,3,.5,-30)}</g>`+
 SL('M26 -20 L40 -44','#C8925A',2.2)+E(41,-46,4,5,'#E8504A'));
// 木琴（彩虹色琴鍵）
const xylo=(x,y,s)=>T(x,y,s,shd(0,2,40,4)+SL('M-34 0 L-30 -26 M34 0 L30 -26','#9A6A42',3)+R(-40,-34,80,8,'#C8925A',3)+['#FF6A5A','#FF9A4A','#FFCB4D','#8ED27A','#5AB4F0','#7A8AE8','#B48CF0'].map((c,i)=>R(-36+i*10.4,-42+i*1.2,9,14-i*1.2,c,2)+C(-31.5+i*10.4,-37,1,'#FFFFFF',' opacity=".8"')).join('')+
 SL('M20 -48 L34 -60','#C8925A',1.6)+C(34,-60,2.4,'#FF9AB8')+SL('M24 -46 L40 -54','#C8925A',1.6)+C(40,-54,2.4,'#FF9AB8'));
// 大提琴（立著）
const cello=(x,y,s)=>T(x,y,s,shd(0,1,14,2.4)+SL('M0 0 V-8','#5A4A4A',1.4)+E(0,-26,16,20,'#C86A2E')+E(0,-50,12,14,'#C86A2E')+R(-2,-112,4,56,'#5A3A2A',1.4)+E(0,-114,4,5,'#5A3A2A')+SL('M-1.4 -100 V-14 M1.4 -100 V-14','#FFE8C8',.5)+
 R(-6,-36,12,2.4,'#3A2A2A',1)+P('M-6 -40 q-2 4 0 8 M6 -40 q2 4 0 8','none',' stroke="#5A2A1A" stroke-width="1.4"')+hi(-8,-40,3,10,.25));
const violinWall=(x,y,s,rot=-20)=>T(x,y,s,`<g transform="rotate(${rot})">${E(0,8,9,11,'#C8702E')+E(0,-6,7,8,'#C8702E')+R(-1.4,-30,2.8,20,'#5A3A2A',1)+E(0,-32,2.6,3.4,'#5A3A2A')+SL('M-1 -26 V16 M1 -26 V16','#FFE8C8',.4)+hi(-4,-6,2,5,.3)}</g>`);
const guitarWall=(x,y,s,rot=12)=>T(x,y,s,`<g transform="rotate(${rot})">${E(0,14,15,13,'#F0A850')+E(0,-2,11,10,'#F0A850')+C(0,8,4,'#8A5A3A')+R(-2,-44,4,36,'#9A6A42',1)+R(-3.4,-52,6.8,9,'#7A4A2A',1.4)+R(-6,18,12,2.4,'#7A4A2A',1)+SL('M-1 -44 V20 M1 -44 V20','#FFF2DE',.4)+hi(-6,4,2.4,6,.3)}</g>`);
const trumpet=(x,y,s)=>T(x,y,s,R(-20,-4,26,5,'#F2C040',2)+P('M6 -6 L20 -12 L20 4 L6 -1Z','#F2C040')+R(-12,-10,3,6,'#E8B030',1)+R(-6,-10,3,6,'#E8B030',1)+R(0,-10,3,6,'#E8B030',1)+C(-22,-1.6,2.4,'#E8B030')+hi(-10,-3,6,1,.6));
const fluteCup=(x,y,s)=>T(x,y,s,shd(0,1,10,2)+R(-9,-16,18,16,'#7EC6F0',3)+[-5,-1,3,6].map((a,i)=>R(a,-46+i*3,2.6,32,'#D8B070',1.2)+[0,1,2,3].map(k=>C(a+1.3,-40+i*3+k*5,.6,'#8A6A3A')).join('')).join('')+hi(-6,-12,1.6,3,.4));
const musicStand=(x,y,s,c='#7A6AB8')=>T(x,y,s,shd(0,1,14,2)+SL('M-12 0 L0 -6 L12 0 M0 -6 V-44','none',0)+SL('M-12 0 L0 -8 L12 0 M0 -8 V-46',c,2.2)+P('M-18 -46 L18 -46 L16 -70 L-16 -70Z',c)+R(-15,-68,30,20,'#FFFFFF',1)+
 [0,1,2,3,4].map(i=>SL(`M-13 ${-65+i*3.4} H13`,'#C8C0D8',.5)).join('')+C(-8,-58,1.4,'#5A4A6A')+C(-2,-61,1.4,'#5A4A6A')+C(5,-56,1.4,'#5A4A6A')+SL('M-6.6 -58 v-6 M-.6 -61 v-6 M6.4 -56 v-6','#5A4A6A',.6));
const metronome=(x,y,s)=>T(x,y,s,shd(0,1,12,2)+P('M-11 0 L-5 -30 H5 L11 0Z','#C8925A')+R(-8,-12,16,8,'#E8C090',1)+`<g class="a31xmet" style="transform-box:view-box;transform-origin:0px -6px">${SL('M0 -6 L0 -34','#5A4A6A',1.4)+R(-2.4,-28,4.8,4,'#FFCB4D',1)}</g>`+hi(-6,-20,1.4,6,.3));
const pianoU=(x,y,s,c='#8A6AD8')=>T(x,y,s,shd(0,2,46,4)+R(-44,-70,88,70,c,5)+R(-44,-70,88,8,lt(c,.2),4)+R(-40,-58,80,14,dk(c,.12),2)+R(-38,-40,76,10,'#FFFFFF',1)+Array.from({length:14},(_,i)=>R(-37+i*5.4,-40,.6,10,'#C8C0D8')).join('')+[0,1,3,4,5,7,8,10,11,12].map(i=>R(-35+i*5.4,-40,3.2,6,'#3A2A5A',.6)).join('')+
 R(-42,-30,4,30,dk(c,.15))+R(38,-30,4,30,dk(c,.15))+R(-16,-82,32,12,'#FFFFFF',1)+[0,1,2].map(i=>SL(`M-14 ${-79+i*3} H14`,'#C8C0D8',.5)).join('')+hi(-34,-64,10,1.4,.4)+C(30,-76,5,'#FFCB4D')+P(star5(30,-76,3.4),'#FFFFFF'));
const tambWall=(x,y,s)=>T(x,y,s,C(0,0,9,'none',' stroke="#E8B060" stroke-width="3.4"')+C(0,0,7.4,'#FFF6E0')+[0,72,144,216,288].map(a=>C(9*Math.cos(a*D2R),9*Math.sin(a*D2R),1.8,'#FFD24D')).join('')+SL('M0 -9 V-14','#C8B8A8',1));
const triWall=(x,y,s)=>T(x,y,s,SL('M0 -10 V-16','#C8B8A8',1)+P('M-7 4 L7 4 L0 -9Z','none',' stroke="#C8C8D8" stroke-width="2"'));
// 掛樂器的洞洞板
const pegboard=(x,y,s,w,h)=>T(x,y,s,R(-w/2,-h,w,h,'#F2DEC0',4)+R(-w/2,-h,w,h,'none',4,' stroke="#D8B888" stroke-width="2"')+(()=>{let d='';for(let i=0;i<w/14;i++)for(let j=0;j<h/14;j++)d+=C(-w/2+8+i*14,-h+8+j*14,.9,'#D8B888');return d})());
// 樂器櫃（每一格有虛線輪廓＝放回原來的地方；有的已經放好）
const instCab=(x,y,s)=>{let d=shd(0,2,92,6)+R(-90,-118,180,118,'#C8925A',5)+R(-84,-112,168,106,'#FFF2DE',3)+R(-84,-62,168,5,'#C8925A')+R(-2,-112,4,106,'#C8925A');
 const sil=(cx,cy,art,full)=>full?T(cx,cy,1,art):`<g opacity=".55">${T(cx,cy,1,art).replace(/fill="#(?!FFFFFF)[0-9A-Fa-f]{6}"/g,'fill="none" stroke="#B8A4D8" stroke-width="1.6" stroke-dasharray="3 2"')}</g>`;
 d+=sil(-60,-72,R(-14,-12,28,14,'#E8504A',2)+E(0,-12,14,4,'#FFF8EC'),true)+sil(-22,-70,violinWall(0,0,.9,-80).replace(/^<g transform="translate\(0 0\)">/,'<g>'),false)+sil(22,-80,R(-20,-3,40,5,'#D8B070',2),true)+sil(62,-74,C(0,0,10,'#FFF6E0')+C(0,0,10,'none',' stroke="#E8B060" stroke-width="3"'),false);
 d+=sil(-58,-22,guitarWall(0,0,.62,70),false)+sil(-20,-20,trumpet(0,0,1.2),true)+sil(22,-24,P('M-10 6 L10 6 L0 -12Z','none',' stroke="#C8C8D8" stroke-width="2.4"'),true)+sil(62,-24,maraca(-6,8,-2,-6,'#FF8A80')+maraca(6,8,2,-6,'#FFCB4D'),false);
 return T(x,y,s,d+hi(-80,-108,30,2,.4))};
// 四個小樂隊的地墊（顏色＋圖示旗子）：k 0 敲(紅)、1 吹(藍)、2 拉(綠)、3 彈(黃)
const FAMC=['#FF8A80','#7EC6F0','#8ED27A','#FFCB4D'];
const famIcon=(k)=>[()=>R(-7,-3,14,8,'#E8504A',2)+E(0,-3,7,2.4,'#FFF8EC')+SL('M4 -6 L9 -12','#C8925A',1.4),()=>R(-9,-2,18,3,'#D8B070',1.2)+C(-4,-.5,.6,'#8A6A3A')+C(1,-.5,.6,'#8A6A3A')+C(5,-.5,.6,'#8A6A3A'),
 ()=>`<g transform="rotate(-30)">${E(0,2,4,5,'#C8702E')+E(0,-4,3,3.4,'#C8702E')+R(-.6,-12,1.2,8,'#5A3A2A')}</g>`+SL('M-8 6 L8 -8','#E8D8C0',1),()=>R(-9,-5,18,9,'#FFFFFF',1)+[0,1,2].map(i=>R(-6+i*5,-5,2.6,5,'#3A2A5A',.5)).join('')][k]();
const famMat=(x,y,s,k,w=120)=>T(x,y,s,E(0,0,w/2,w*.16,FAMC[k],' opacity=".85"')+E(0,0,w/2-6,w*.16-4,'none',` stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5 5" opacity=".8"`)+
 R(w/2-14,-58,3,58,'#C8B8D8',1)+`<g class="a31xfl">${P(`M${w/2-11} -58 L${w/2+16} -50 L${w/2-11} -40Z`,FAMC[k])}</g>`+C(w/2+22,-62,11,'#FFFFFF')+T(w/2+22,-62,1,famIcon(k)));
// 坐墊（音樂會一排一排）
const cushion=(x,y,s,c)=>T(x,y,s,E(0,2,16,5,dk(c,.18))+E(0,0,16,5,c)+E(-4,-1.6,6,1.4,'#FFFFFF',' opacity=".4"'));
// 小舞台（矮平台＋布幕＋燈）
const miniStage=(x,y,s,w=260,c='#FF8FB8')=>T(x,y,s,shd(0,6,w/2+10,6)+R(-w/2,-14,w,16,'#C8925A',3)+R(-w/2,-14,w,4,'#E8B87A',2)+R(-w/2+10,2,w-20,10,'#A87444',2)+
 `<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:7s">${P(`M${-w/2} -110 H${-w/2+40} Q${-w/2+24} -60 ${-w/2+32} -14 H${-w/2}Z`,c)}</g>`+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:7.6s">${P(`M${w/2} -110 H${w/2-40} Q${w/2-24} -60 ${w/2-32} -14 H${w/2}Z`,c)}</g>`+
 (()=>{let v=`M${-w/2} -110`;for(let xx=-w/2;xx<w/2;xx+=26)v+=` q13 12 26 0`;return R(-w/2,-122,w,12,dk(c,.1))+P(v+` V-122 H${-w/2}Z`,c)})()+R(-w/2,-124,w,3,'#FFCB4D'));
// 畫架（畫布上的畫 art：0 太陽房子、1 花、2 彩虹、3 獅子、4 草稿線條）
const ARTS=[()=>R(-18,-14,36,28,'#CDEBFF')+C(10,-6,5,'#FFCB4D')+R(-12,0,14,10,'#FF9AB8')+P('M-14 0 L-5 -8 L4 0Z','#E85A5A')+R(-18,10,36,4,'#8ED27A'),
 ()=>R(-18,-14,36,28,'#FFF6E8')+[0,72,144,216,288].map(a=>C(4*Math.cos(a*D2R),-2+4*Math.sin(a*D2R),4,'#FF8FB8')).join('')+C(0,-2,2.6,'#FFCB4D')+SL('M0 2 V12','#5DAA5A',1.6),
 ()=>R(-18,-14,36,28,'#EAF6FF')+[['#FF6A5A',14],['#FFCB4D',11],['#8ED27A',8],['#5AB4F0',5]].map(([c,r])=>P(`M${-r} 8 A${r} ${r} 0 0 1 ${r} 8`,'none',` stroke="${c}" stroke-width="2.6"`)).join(''),
 ()=>R(-18,-14,36,28,'#FFF2D8')+C(0,0,9,'#F2B23A')+C(0,0,6,'#FFD27A')+C(-2,-1,.9,'#3A2A2A')+C(2,-1,.9,'#3A2A2A')+R(-18,10,36,4,'#C8E890'),
 ()=>R(-18,-14,36,28,'#FFFFFF')+SL('M-12 6 L-4 -6 L4 6Z M6 -8 a5 5 0 1 0 .1 0 M-14 10 Q0 4 14 10','#B8B0C8',1,' stroke-dasharray="2 1.4"'),
 ()=>R(-19,-15,38,30,'#FFD8E8',2)+R(-15,-11,30,22,'#FFFFFF',1.4)+R(-11,-2,22,9,'#B8A4F4',1)+P('M-11 -2 Q0 -8 11 -2Z','#FF8FB8')+P(star5(0,-6,3),'#FFCB4D')+SL('M-9 -9 v-3 l3 -1 v3 M7 -9 v-3 l3 -1 v3','#7EC6F0',.8)+C(14,10,5,'#FF6A8A')+P(star5(14,10,3),'#FFE08A')];
const easel=(x,y,s,art=0)=>T(x,y,s,shd(0,2,20,3)+SL('M-14 0 L-4 -60 M14 0 L4 -60 M0 -4 L0 -54','#B8844E',3)+R(-16,-26,32,4,'#9A6A42',1.4)+T(0,-44,1,R(-21,-17,42,34,'#FFFFFF',2)+ARTS[art%ARTS.length]()));
const paintCans=(x,y,s)=>T(x,y,s,[['#FF6A5A',-18],['#FFCB4D',0],['#5AB4F0',18]].map(([c,a],i)=>shd(a,1,8,1.6)+R(a-7,-14+i,14,14-i,'#D8DEEA',2)+E(a,-14+i,7,2.4,c)+P(`M${a-7} ${-12+i} q2 6 3 0 q1 5 2 1 V${-14+i}Z`,c)+SL(`M${a+4} ${-14+i} L${a+10} ${-26+i}`,'#C8925A',1.4)).join(''));
const brushJar=(x,y,s)=>T(x,y,s,R(-6,-14,12,14,'#BFE6FA',3)+['#FF6A5A','#FFCB4D','#8ED27A','#B48CF0'].map((c,i)=>SL(`M${-3+i*2} -12 L${-6+i*4} -30`,'#E8C090',1.4)+C(-6+i*4,-31,1.6,c)).join('')+hi(-3,-10,1,3,.5));
// 大佈景板（左邊上好色、右邊還是草稿線）＋梯子
const backdrop=(x,y,s,w=260,h=130)=>{const g=uid('bk');return T(x,y,s,shd(0,2,w/2,6)+R(-w/2-6,-h-6,w+12,h+12,'#C8925A',3)+`<defs><clipPath id="${g}"><rect x="${-w/2}" y="${-h}" width="${w/2+10}" height="${h}"/></clipPath></defs>`+R(-w/2,-h,w,h,'#FFFFFF')+
 `<g clip-path="url(#${g})">${R(-w/2,-h,w,h,'#FFE0B8')+C(-w*.3,-h*.7,18,'#FFCB4D')+P(`M${-w/2} ${-h*.3} Q${-w*.3} ${-h*.6} ${-w*.1} ${-h*.35} Q${w*.1} ${-h*.55} ${w*.2} ${-h*.3} V0 H${-w/2}Z`,'#FF9A6A')+P(`M${-w/2} ${-h*.15} Q${-w*.2} ${-h*.35} ${w*.1} ${-h*.15} V0 H${-w/2}Z`,'#E8604E')}</g>`+
 SL(`M${10} ${-h*.3} Q${w*.2} ${-h*.55} ${w*.4} ${-h*.32} M10 ${-h*.15} Q${w*.25} ${-h*.3} ${w/2} ${-h*.14} M${w*.3} ${-h*.72} a14 14 0 1 0 .1 0`,'#9A90B8',1.4,' stroke-dasharray="4 3"')+P(`M${w*.12} ${-h*.6} l6 -10 l6 10 l-6 -4z`,'#7EC6F0',' opacity=".8"')+
 R(-w/2-10,-4,12,4,'#9A6A42')+R(w/2-2,-4,12,4,'#9A6A42'))};
const ladder=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+SL('M-12 0 L-6 -90 M12 0 L6 -90','#C8925A',3)+[0,1,2,3,4].map(i=>SL(`M${-11+i*1.2} ${-14-i*17} H${11-i*1.2}`,'#C8925A',2.4)).join(''));
const sinkOut=(x,y,s)=>T(x,y,s,shd(0,1,22,3)+R(-20,-30,40,30,'#D8DEEA',4)+R(-22,-34,44,6,'#EEF2F8',3)+R(-2,-48,4,14,'#A8B4C8',1)+R(-2,-48,10,4,'#A8B4C8',1)+`<g class="rd4tw">${P('M7 -42 q2 4 0 6 q-2 -2 0 -6z','#7EC6F0')}</g>`+C(14,-36,3.6,'#FFE08A')+R(-14,-24,10,8,'#7EC6F0',2));
// 佈景工作室（木屋，門打開看得到紙板樹和雲）
const workshop=(x,y,s)=>T(x,y,s,shd(0,3,96,6)+R(-90,-100,180,100,'#E8C090',3)+[0,1,2,3,4,5].map(i=>R(-90,-96+i*16,180,1.4,'#C8985A')).join('')+P('M-100 -98 L0 -140 L100 -98Z','#C8604A')+R(-100,-100,200,6,'#A84A3A',2)+
 R(-50,-80,100,80,'#FFF2DE',2)+P('M-40 0 L-40 -40 Q-40 -54 -30 -54 Q-20 -54 -20 -40 L-20 0Z','#8ED27A')+R(-32,-14,4,14,'#9A6A42')+cloud(14,-54,.3)+P(star5(30,-30,9),'#FFCB4D')+R(-50,-80,100,6,'#C8985A')+
 R(-60,-84,10,84,'#B8844E')+R(50,-84,10,84,'#B8844E')+R(-88,-70,30,24,'#BFE6FA',2)+R(58,-70,30,24,'#BFE6FA',2)+SL('M-73 -70 V-46 M73 -70 V-46','#FFFFFF',2));
// 秋天的樹（橘黃葉子）
const autumnTree=(x,y,s,c1='#FFB84A',c2='#FF8A4A')=>bigTree(x,y,s,c1).replace(/#5DB866/g,c1)+T(x,y,s,`<g class="rd4sw" style="animation-duration:7s">${C(-30,-90,14,c2,' opacity=".85"')+C(24,-112,12,c2,' opacity=".8"')+C(8,-70,10,'#FFD27A',' opacity=".8"')}</g>`);
// 道具箱、服裝架、化妝鏡（燈泡會閃）、地上的電線（貼好膠帶）
const propBox=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+P('M-24 -36 L-30 -46 L-4 -50Z','#FFCB4D')+P(star5(-14,-46,6),'#FFE08A')+R(-28,-30,56,30,'#C8925A',3)+R(-28,-30,56,6,'#E8B87A',2)+SL('M-28 -16 H28','#A87444',2)+
 SL('M10 -30 L18 -52','#C8925A',2)+P(star5(18,-54,6),'#FFCB4D')+E(-2,-34,10,5,'#FF8FB8')+C(-10,-36,4,'#FFFFFF')+C(0,-38,3,'#FFFFFF'));
const costumeRack=(x,y,s)=>T(x,y,s,shd(0,1,46,3)+SL('M-44 0 V-92 M44 0 V-92 M-48 -92 H48','#A8B4C8',3)+SL('M-48 0 h10 M38 0 h10','#A8B4C8',3)+
 [['#FFCB4D',-30,'lion'],['#FF9AB8',-8,'dress'],['#7EC6F0',14,'cape'],['#8ED27A',34,'vest']].map(([c,a,k])=>SL(`M${a} -92 v6`,'#8A94A8',1.2)+(k==='lion'?C(a,-70,14,'#E8902A')+C(a,-70,10,'#F2B23A')+C(a,-70,5,'#FFD27A'):k==='dress'?P(`M${a-6} -86 H${a+6} L${a+12} -50 H${a-12}Z`,c)+P(star5(a,-66,3),'#FFFFFF'):k==='cape'?P(`M${a-8} -86 H${a+8} L${a+10} -44 Q${a} -40 ${a-10} -44Z`,c):P(`M${a-8} -86 H${a+8} V-58 H${a-8}Z`,c)+C(a,-76,1.4,'#FFCB4D')+C(a,-68,1.4,'#FFCB4D'))).join(''));
const vanity=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+R(-30,-30,60,30,'#E8C090',3)+R(-26,-90,52,56,'#FFFFFF',4)+R(-22,-86,44,48,'#DCEEFA',3)+SL('M-14 -80 L-4 -70 M6 -84 L14 -76','#FFFFFF',2,' opacity=".8"')+
 [[-26,-88],[-26,-70],[-26,-52],[26,-88],[26,-70],[26,-52],[-10,-92],[10,-92]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.4}s;animation-duration:2.4s">${C(a,b,3.4,'#FFF2A8')}</g>`).join('')+R(-14,-34,8,4,'#FF8FB8',2)+C(12,-33,3,'#B8A4F4'));
const cableTaped=(x,y,s)=>T(x,y,s,SL('M-70 0 Q-40 -6 -10 0 T50 0 Q70 2 74 -6','#5A5A6A',2.4)+[-56,-24,8,40].map(a=>R(a-5,-4,10,7,'#FFCB4D',1)).join('')+C(76,-8,6,'none',' stroke="#5A5A6A" stroke-width="2.4"'));
// 舞台布景：草原（小獅子和小貓的戲）
const lionSet=(x,y,s,w=300,h=130)=>T(x,y,s,R(-w/2,-h,w,h,'#FFE8C0')+C(w*.28,-h*.7,18,'#FFCB4D')+C(w*.28,-h*.7,26,'#FFE08A',' opacity=".4"')+P(`M${-w/2} ${-h*.3} Q${-w*.2} ${-h*.5} 0 ${-h*.32} Q${w*.25} ${-h*.5} ${w/2} ${-h*.3} V0 H${-w/2}Z`,'#C8E080')+
 P(`M${-w*.3} ${-h*.32} Q${-w*.3} ${-h*.6} ${-w*.34} ${-h*.7} M${-w*.3} ${-h*.32} Q${-w*.28} ${-h*.6} ${-w*.24} ${-h*.7}`,'none',' stroke="#9A6A42" stroke-width="4"')+E(-w*.29,-h*.74,40,9,'#7CB85A')+cloud(-w*.08,-h*.8,.3));
// 戶外大舞台（桁架、彩色燈、星星背板、喇叭、彩帶）
const bigStage=(x,y,s,w=420)=>{let d=shd(0,8,w/2+20,10)+R(-w/2,-20,w,24,'#C8925A',4)+R(-w/2,-20,w,6,'#E8B87A',3)+R(-w/2+16,4,w-32,14,'#A87444',3);
 d+=R(-w/2+20,-200,w-40,180,'#FFF0F6')+P(`M${-w/2+20} -200 H${w/2-20} V-20 H${-w/2+20}Z`,'none',' stroke="#FFD8E8" stroke-width="2"')+[['#FF9AB8',150],['#FFCB4D',130],['#8ED27A',110],['#7EC6F0',90],['#B8A4F4',70]].map(([c,r])=>P(`M${-r} -20 A${r} ${r*.95} 0 0 1 ${r} -20 H${r-14} A${r-14} ${(r-14)*.95} 0 0 0 ${-r+14} -20Z`,c,' opacity=".85"')).join('')+P(star5(0,-120,22),'#FFFFFF',' opacity=".9"')+(()=>{let g='',v=`M${-w/2+20} -196`;for(let x=-w/2+20;x<w/2-20;x+=30)v+=` q15 16 30 0`;g+=SL(v,'#FFB8D8',3);for(let x=-w/2+35;x<w/2-20;x+=30)g+=[0,72,144,216,288].map(a=>C(x+3*Math.cos(a*D2R),-188+3*Math.sin(a*D2R),2.6,['#FF8FB8','#FFCB4D','#B8A4F4'][Math.abs(Math.round(x))%3])).join('')+C(x,-188,1.6,'#FFFFFF');
 [[-150,-160],[-110,-176],[110,-176],[150,-160],[-170,-120],[170,-120],[-60,-170],[60,-170]].forEach(([a,b],i)=>{g+=`<g class="rd4tw" style="animation-delay:-${i*.4}s">${i%3?P(star5(a,b,7),['#FFCB4D','#7EC6F0','#FF9AB8'][i%3]):SL(`M${a} ${b} v-9 l7 -2 v8`,'#B8A4F4',2)+C(a-2,b,2.6,'#B8A4F4')+C(a+5,b-2,2.6,'#B8A4F4')}</g>`});return g})();
 d+=SL(`M${-w/2} -20 V-230 M${w/2} -20 V-230 M${-w/2-6} -230 H${w/2+6}`,'#B8B0C8',8)+SL(`M${-w/2} -20 V-230 M${w/2} -20 V-230 M${-w/2-6} -230 H${w/2+6}`,'#D8D2E4',3);
 for(let i=0;i<11;i++){const lx=-w/2+20+i*(w-40)/10;d+=`<g class="rd4tw" style="animation-delay:-${(i*.35).toFixed(2)}s;animation-duration:1.8s">${C(lx,-222,5,['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4'][i%5])+C(lx,-222,9,'#FFFFFF',' opacity=".25"')}</g>`}
 const spk=(sx)=>R(sx-16,-60,32,60,'#4A4A6A',4)+C(sx,-42,9,'#6A6A8A')+C(sx,-42,4,'#8A8AA8')+C(sx,-16,6,'#6A6A8A');d+=spk(-w/2-26)+spk(w/2+26);
 for(let i=0;i<9;i++){const sx=-w/2+40+i*(w-80)/8;d+=`<g class="a31xfl" style="animation-delay:-${i*.3}s;animation-duration:${(2.4+i%3*.4).toFixed(1)}s">${SL(`M${sx} -230 q${i%2?6:-6} 20 0 40 q${i%2?-6:6} 18 0 34`,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5],3)}</g>`}
 return T(x,y,s,d)};
const balloonArch=(x,y,s,w=120,h=150,cols=['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'])=>{let d='';for(let i=0;i<=14;i++){const t=i/14,a=Math.PI*t;const bx=-w/2*Math.cos(a),by=-h*Math.sin(a);d+=E(bx,by,9,10.6,cols[i%cols.length])+hi(bx-3,by-4,2.2,3,.5,-20)}return `<g class="rd4bob" style="animation-duration:5s">${T(x,y,s,d)}</g>`};
const picnicMat=(x,y,s,c1='#FF9AB8',c2='#FFFFFF',w=120)=>T(x,y,s,P(`M${-w/2} 0 L${-w/2+14} -26 H${w/2-14} L${w/2} 0Z`,c1)+[0,1,2,3,4].map(i=>P(`M${-w/2+i*w/5+(i?0:0)} 0 L${-w/2+14+i*(w-28)/5} -26 H${-w/2+14+(i+.5)*(w-28)/5} L${-w/2+(i+.5)*w/5} 0Z`,c2,' opacity=".55"')).join(''));
// 吊燈（暖光）、一串小燈泡、舞台腳燈
const pendant=(x,y,s,c='#FFCB4D')=>T(x,y,s,SL('M0 0 V40','#C8B8A8',1.4)+P('M-16 52 Q0 30 16 52Z',c)+E(0,52,16,3,dk(c,.12))+`<g class="rd4tw" style="animation-duration:5s">${C(0,56,10,'#FFF6C8',' opacity=".7"')+P('M-14 54 L-40 120 H40 L14 54Z','#FFF6C8',' opacity=".14"')}</g>`);
const stringLights=(x1,y1,x2,y2,sag,s,k=12)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#8A7AB8',1.2*s);for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2;
 d+=`<g class="rd4tw" style="animation-delay:-${(i*.37%2).toFixed(2)}s;animation-duration:2.2s">${C(x,y+5*s,3.6*s,['#FFE08A','#FFB8CC','#B8E4FF','#C8F0B0'][i%4])+C(x,y+5*s,7*s,'#FFFFFF',' opacity=".25"')}</g>`}return d};
const footLights=(x1,x2,y,s)=>{let d='';const k=Math.max(4,Math.round((x2-x1)/(40*s)));for(let i=0;i<=k;i++){const x=x1+(x2-x1)*i/k;d+=R(x-6*s,y-6*s,12*s,7*s,'#5A4A6A',2*s)+`<g class="rd4tw" style="animation-delay:-${(i*.3).toFixed(1)}s;animation-duration:3s">${E(x,y-7*s,6*s,3*s,'#FFF2A8')+P(`M${n(x-6*s)} ${n(y-7*s)} L${n(x-14*s)} ${n(y-40*s)} H${n(x+14*s)} L${n(x+6*s)} ${n(y-7*s)}Z`,'#FFF6C8',' opacity=".2"')}</g>`}return d};
// 鼓組（小鼓、中鼓、銅鈸）
const drumKit=(x,y,s)=>T(x,y,s,shd(0,2,40,4)+E(0,-14,22,20,'#5AB4F0')+E(0,-14,16,14,'#FFF8EC')+E(0,-14,5,4,'#E8E8F0')+R(-34,-34,20,16,'#5AB4F0',3)+E(-24,-34,10,3,'#FFF8EC')+R(16,-36,18,14,'#5AB4F0',3)+E(25,-36,9,3,'#FFF8EC')+
 SL('M-44 0 L-40 -60 M44 0 L40 -66','#B8B0C8',1.6)+`<g class="rd4sw" style="animation-duration:2s">${E(-40,-62,14,3,'#F2C860')+E(40,-68,12,3,'#F2C860')}</g>`+P(star5(0,-14,4),'#FFCB4D'));
// 樂器家族的牆上圓牌（只有圖示）
const famBadge=(x,y,s,k)=>T(x,y,s,C(0,0,18,FAMC[k])+C(0,0,14,'#FFFFFF')+T(0,2,1.3,famIcon(k))+C(0,-20,2,'#C8B8A8'));
// 懶骨頭椅、高盆栽
const beanBag=(x,y,s,c='#B8A4F4')=>T(x,y,s,shd(0,2,26,4)+P('M-24 0 Q-30 -26 -8 -30 Q10 -38 22 -22 Q30 -8 24 0Z',c)+P('M-14 -10 Q0 -22 16 -10','none',` stroke="${lt(c,.3)}" stroke-width="3" stroke-linecap="round"`)+hi(-10,-22,6,3,.35,-20));
const tallPlant=(x,y,s)=>T(x,y,s,shd(0,1,14,2)+P('M-12 0 Q-14 -16 -10 -22 H10 Q14 -16 12 0Z','#FF9A6A')+R(-13,-26,26,5,'#E8804A',2)+`<g class="rd4sw" style="animation-duration:6s">${[[-14,-60,-30],[12,-66,25],[-4,-80,-5],[16,-44,40],[-18,-40,-45]].map(([a,b,r])=>E(a,b,7,18,'#5DAA5A',` transform="rotate(${r} ${a} ${b})"`)+SL(`M${a*.3} -24 L${a} ${b}`,'#4E9A4E',1.2)).join('')}</g>`);
// 後台：吊桿繩子和沙包、腳架燈、星星門
const flyRail=(x,y,s)=>T(x,y,s,R(-4,-140,8,140,'#9A88B8',2)+[0,1,2,3].map(i=>SL(`M${-20+i*13} -150 V${-30-i*16}`,'#C8B8A8',1.6)+R(-26+i*13,-30-i*16,12,14,'#B8A078',3)).join('')+R(-30,-152,70,6,'#8A78A8',2));
const spotStand=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+SL('M-14 0 L0 -54 L14 0 M0 0 V-54','#5A5A6A',2.4)+`<g class="rd4sw" style="animation-duration:5s">${R(-12,-70,24,18,'#4A4A6A',4)+E(12,-61,4,8,'#FFF2A8')+`<g class="rd4tw">${P('M14 -66 L60 -90 L60 -30 L14 -56Z','#FFF6C8',' opacity=".25"')}</g>`}</g>`);
const starDoor=(x,y,s)=>T(x,y,s,R(-26,-96,52,96,'#C8925A',4)+R(-22,-92,44,92,'#E8B87A',3)+P(star5(0,-62,12),'#FFCB4D')+C(16,-44,2.6,'#FFE08A')+R(-30,-100,60,6,'#A87444',2));
const benchBottles=(x,y,s)=>T(x,y,s,shd(0,1,40,3)+R(-38,-22,76,6,'#E8C090',2)+R(-34,-16,4,16,'#C8925A')+R(30,-16,4,16,'#C8925A')+['#8ED27A','#FF9AB8','#7EC6F0','#FFCB4D'].map((c,i)=>R(-30+i*14,-40,9,18,c,3)+R(-29+i*14,-43,7,4,dk(c,.15),1.4)).join('')+R(14,-28,26,6,'#FFFFFF',2));
// 天花板垂下來的彩帶
const ceilRibbons=(W,s,y,k,seed)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-200+r()*(W+400);if(x>W*.3&&x<W*.7)continue;const c=['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5];d+=`<g class="a31xfl" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2.6+r()).toFixed(1)}s">${SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(20*s)} 0 ${n(40*s)} q${n(-8*s)} ${n(18*s)} 0 ${n(36*s)}`,c,3*s)}</g>`}return d};
// 天花板垂下來的紙星星（長短不一、慢慢晃）
const starMobile=(x,y,s,k=5,seed=1)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const dx=(i-(k-1)/2)*22*s,len=(30+r()*60)*s,c=['#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A','#B8A4F4'][i%5];
 d+=`<g class="rd4sw" style="transform-box:view-box;transform-origin:${n(x+dx)}px ${n(y)}px;animation-duration:${(3+r()*2).toFixed(1)}s;animation-delay:-${(r()*3).toFixed(1)}s">${SL(`M${n(x+dx)} ${n(y)} V${n(y+len)}`,'#C8B8D8',1*s)+P(star5(x+dx,y+len+8*s,9*s),c)+P(star5(x+dx,y+len+8*s,4*s),'#FFFFFF',' opacity=".5"')}</g>`}return d};
// 藝術節海報（大舞台、星星、音符；沒有字）
const festPoster=(x,y,s,rot=0,c='#FFD8E8')=>T(x,y,s,`<g transform="rotate(${rot})">${R(-24,-32,48,64,'#FFFFFF',3)+R(-21,-29,42,58,c,2)+P('M-16 18 H16 V12 H-16Z','#C8925A')+P('M-14 12 V-6 Q0 -18 14 -6 V12Z','#B86AD8')+P('M-10 12 V-3 Q0 -12 10 -3 V12Z','#FFF6E0')+P(star5(0,-2,5),'#FFCB4D')+
 SL('M-14 -20 v-5 l4 -1 v4','#7EC6F0',1)+C(-15,-20,1.6,'#7EC6F0')+P(star5(13,-22,3.4),'#FF8A80')+C(-17,22,2,'#FF8A80')+C(0,24,2,'#8ED27A')+C(17,22,2,'#7EC6F0')+C(0,-31,2,'#FF6A8A')}</g>`);
// 照片框（小朋友的合照：圓圓的頭＋身體）
const photoFrame=(x,y,s,rot=0)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-20,-16,40,32,'#E8B87A',3)+R(-16,-12,32,24,'#D8F0FF',1)+R(-16,4,32,8,'#BFE8A8')+[[-9,'#FFFFFF','#FF9AB8'],[0,'#FFC98A','#7EC6F0'],[9,'#C8946A','#FFCB4D']].map(([a,c,cl])=>E(a,6,4,4,cl)+C(a,-1,4,c)+C(a-1.4,-1.4,.6,'#2A1E36')+C(a+1.4,-1.4,.6,'#2A1E36')).join('')}</g>`);
// 掛勾小架子（帽子、彩帶、小鼓）
const hookShelf=(x,y,s)=>T(x,y,s,R(-40,-4,80,6,'#C8925A',2)+[-28,-8,12,30].map(a=>SL(`M${a} 2 v8 q0 3 3 3`,'#A87444',1.6)).join('')+P('M-34 10 Q-28 4 -22 10 L-24 20 H-32Z','#FFCB4D')+`<g class="a31xfl">${SL('M-8 13 q4 10 -1 18 q-4 8 1 14','#FF9AB8',2.4)}</g>`+R(6,12,12,10,'#E8504A',2)+E(12,12,6,2,'#FFF8EC')+C(33,18,5,'#7EC6F0')+
 R(-36,-22,14,18,'#7EC6F0',2)+R(-20,-18,10,14,'#FF8A80',2)+P(star5(8,-12,7),'#FFE08A')+C(26,-10,7,'#8ED27A')+hi(-34,-18,2,4,.4));
// 音符小彩旗
const noteFlags=(x1,y1,x2,y2,sag,s)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#C8B8E0',1.2*s);const k=Math.max(3,Math.round(Math.abs(x2-x1)/(34*s)));
 for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2,c=['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5];
  d+=`<g class="a31xfl" style="animation-delay:-${i%4}s">${T(x,y,s,R(-8,0,16,18,c,2)+SL('M-1 13 v-8 l5 -1.4 v7','#FFFFFF',1.2)+C(-2,13,1.8,'#FFFFFF')+C(3,11.6,1.8,'#FFFFFF'))}</g>`}return d};
// 牆面佈置（左右兩邊；中間上方留給題目卡）
const wallDeco=(W,H,top,s,Pp,ch)=>{let d='';const X=(a,b)=>W*(Pp&&b!=null?b:a);
 if(ch===61){d+=noteFlags(X(.28,.06),H*(Pp?.13:.15),X(.44,.44),H*(Pp?.12:.14),18*s,s)+noteFlags(X(.56,.56),H*(Pp?.12:.14),X(.74,.94),H*(Pp?.13:.15),18*s,s)+
  festPoster(X(.3,.36),top-(Pp?190:165)*s,s*(Pp?1:1.05),-3)+photoFrame(X(.39,.6),top-(Pp?205:182)*s,s,4)+(Pp?'':photoFrame(X(.62),top-182*s,s,-4)+festPoster(X(.7),top-170*s,s,3,'#DCEEFF'))+hookShelf(X(.82,.78),top-(Pp?150:140)*s,s);
  [0,1,2].forEach(i=>{d+=frameArt(X(.06+i*.06,.08+i*.1),top-(Pp?230:200)*s+(i%2)*8*s,s*.9,i%2?5:-5)})}
 if(ch===62){d+=noteFlags(X(-.05,-.05),top-48*s,X(.36,.4),top-40*s,16*s,s)+noteFlags(X(.64,.6),top-40*s,X(1.05,1.05),top-48*s,16*s,s)+
  festPoster(X(.2,.2),top-(Pp?110:96)*s,s*.95,-3)+photoFrame(X(.3,.8),top-(Pp?118:104)*s,s,4)+(Pp?'':festPoster(X(.8),top-96*s,s*.95,3,'#E0F4D8')+photoFrame(X(.7),top-104*s,s,-4)+hookShelf(X(.08),top-80*s,s*.9))}
 return d};

/* ---- a6_sc：照 3.1 e_scenes／e_scenes2 開頭的小幫手 ---- */
const X_=(W,Pp)=>(a,b)=>W*(Pp&&b!=null?b:a);
const wallBG=(W,H,c1,c2)=>{const g=uid('wl');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`)};
const floorWood=(W,H,fy,s,c1='#EECB98',c2='#DDB07A')=>{const g=uid('fw');let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);for(let y=fy+14*s,k=0;y<H;y+=18*s+k*3*s,k++)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,dk(c2,.06),1.2*s,' opacity=".5"');
 const r=rng(fy|0);for(let i=0;i<26;i++){const x=-300+r()*(W+600),y=fy+r()*(H-fy);d+=SL(`M${n(x)} ${n(y)} v${n(14*s)}`,dk(c2,.08),1*s,' opacity=".4"')}return d+R(-400,fy,W+800,4*s,'#FFFFFF',0,' opacity=".35"')};
const wallDots=(W,y0,y1,s,seed,c='#FFFFFF')=>{const r=rng(seed);let d='';for(let i=0;i<40;i++){const x=-380+r()*(W+760),y=y0+r()*(y1-y0);d+=i%3?C(x,y,2*s,c,' opacity=".5"'):P(star5(x,y,3.4*s),c,' opacity=".5"')}return d};
const kidsC=['#7EC6F0','#FF9AB8','#FFCB4D','#8ED27A','#B8A4F4','#FF8A80'];
// 牆上的小星星彩旗（左右兩段，中間留空）
const flagsTop=(W,H,s,y=.05)=>bunting(-400,H*y,W*.36,H*(y-.01),26*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'])+bunting(W*.64,H*(y-.01),W+400,H*y,26*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A']);
const cabinetLow=(x,y,s,w=110,c='#E8C090')=>T(x,y,s,shd(0,2,w/2+4,4)+R(-w/2,-44,w,44,c,4)+R(-w/2,-44,w,6,lt(c,.2),3)+R(-w/2+6,-34,w/2-9,28,lt(c,.15),2)+R(3,-34,w/2-9,28,lt(c,.15),2)+C(-4,-20,1.6,'#9A6A42')+C(4,-20,1.6,'#9A6A42'));
const toyCorner=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-14,16,14,'#FF8A80',2)+R(-18,-14,16,14,'#7EC6F0',2)+R(-26,-28,16,14,'#FFCB4D',2)+P(star5(-18,-21,3),'#FFFFFF')+C(14,-10,10,'#8ED27A')+SL('M4 -10 Q14 -4 24 -10','#FFFFFF',1.6)+
 T(30,0,.42,E(0,-8,8,8,'#C8946A')+C(-6,-24,4,'#C8946A')+C(6,-24,4,'#C8946A')+C(0,-18,9,'#C8946A')+C(-3,-19,1.2,'#2A1E36')+C(3,-19,1.2,'#2A1E36')+E(0,-15,3,2,'#E8C8A8')));
const roundTable=(x,y,s,c='#FFE0A8')=>T(x,y,s,shd(0,2,46,6)+R(-3,-26,6,26,'#C8925A')+E(0,-28,46,11,dk(c,.1))+E(0,-31,46,11,c)+R(-24,-38,18,12,'#FFFFFF',1,' transform="rotate(-8 -15 -32)"')+R(4,-40,20,13,'#FFF6D8',1,' transform="rotate(6 14 -34)"')+
 ['#FF6A5A','#FFCB4D','#5AB4F0','#8ED27A'].map((cc,i)=>R(-6+i*5,-34+i%2,3.4,9,cc,1,` transform="rotate(${70+i*6} ${-4+i*5} -30)"`)).join('')+P(star5(14,-35,3),'#FF9AB8'));
const kidChair=(x,y,s,c)=>T(x,y,s,shd(0,1,11,2)+R(-10,-30,20,16,c,4)+R(-11,-16,22,5,dk(c,.12),2)+R(-9,-12,3,12,'#B8B0C8',1)+R(6,-12,3,12,'#B8B0C8',1));
const bouquet=(x,y,s)=>T(x,y,s,P('M-6 0 L0 -16 L6 0Z','#B8E4FF')+[[-5,-20,'#FF8FB8'],[3,-22,'#FFCB4D'],[-1,-27,'#FF8A80'],[6,-17,'#B8A4F4']].map(([a,b,c])=>C(a,b,4,c)+C(a,b,1.4,'#FFFFFF')).join(''));

/* ---- b_css32：第十二季新的部位動畫（class 前綴 a32x）；整隻角色不放大縮小，只動部位。lite／減少動態一律停 ---- */
const CSS32=`.a32xear{animation:a32xEar 7s ease-in-out infinite;transform-box:fill-box}
@keyframes a32xEar{0%,82%,100%{transform:rotate(0)}85%{transform:rotate(-12deg)}88%{transform:rotate(5deg)}91%{transform:rotate(-7deg)}94%{transform:rotate(0)}}
.a32xear2{animation-delay:-3.1s;animation-duration:8.6s}
.a32xyo{animation:a32xYo 15s linear infinite}@keyframes a32xYo{0%,71%,85%,100%{opacity:1}72%,84%{opacity:0}}
.a32xyc{opacity:0;animation:a32xYc 15s linear infinite}@keyframes a32xYc{0%,71%,85%,100%{opacity:0}72%,84%{opacity:1}}
.a32xym{opacity:0;animation:a32xYm 15s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0%}@keyframes a32xYm{0%,71%,85%,100%{opacity:0;transform:scaleY(.3)}74%,82%{opacity:1;transform:scaleY(1)}}
.a32xys{animation:a32xYs 15s linear infinite}@keyframes a32xYs{0%,71%,85%,100%{opacity:1}72%,84%{opacity:0}}
.a32xbre{animation:a32xBre 3.8s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes a32xBre{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.045)}}
.a32xhb{animation:a32xHb 3.8s ease-in-out infinite}@keyframes a32xHb{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.2px)}}
.a32xzz{animation:a32xZz 4.2s ease-in-out infinite;opacity:0}@keyframes a32xZz{0%{opacity:0;transform:translate(0,4px)}25%{opacity:1}100%{opacity:0;transform:translate(6px,-14px)}}
.a32xbr{animation:a32xBr 5s ease-in-out infinite;transform-box:view-box}@keyframes a32xBr{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}
.a32xlf{animation:a32xLf 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 50%}@keyframes a32xLf{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.a32xstp{animation:a32xStp 2.6s ease-in-out infinite;transform-box:view-box}@keyframes a32xStp{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-14deg)}80%{transform:rotate(4deg)}}
.a32xbub{animation:a32xBub 6s ease-in infinite;opacity:0}@keyframes a32xBub{0%{opacity:0;transform:translate(0,0)}12%{opacity:.95}100%{opacity:0;transform:translate(8px,-90px)}}
.a32xglow{animation:a32xGlow 4.4s ease-in-out infinite}@keyframes a32xGlow{0%,100%{opacity:.75}50%{opacity:1}}
.a32xdrip{animation:a32xDrip 3s ease-in infinite;opacity:0}@keyframes a32xDrip{0%,40%{opacity:0;transform:translateY(0)}50%{opacity:1}90%{opacity:1;transform:translateY(16px)}100%{opacity:0;transform:translateY(18px)}}
.a32xknee{animation:a32xKnee 3.4s ease-in-out infinite;transform-box:view-box}@keyframes a32xKnee{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.a32xswim{animation:a32xSwim 9s ease-in-out infinite alternate}@keyframes a32xSwim{from{transform:translateX(-14px)}to{transform:translateX(14px)}}/* 身體拼圖的臉：A32 的格子 .s12fslot[data-p] */
.s12fbox:not(:has([data-p="ears"])) .a32xrl-ears,.s12fbox:not(:has([data-p="brows"])) .a32xrl-brows{display:inline}
.s12fbox:not(:has([data-p="ears"])) .a32xgh-ears,.s12fbox:not(:has([data-p="brows"])) .a32xgh-brows,.s12fbox:has(.done[data-p="eyes"]) .a32xgh-eyes,.s12fbox:has(.done[data-p="nose"]) .a32xgh-nose,.s12fbox:has(.done[data-p="mouth"]) .a32xgh-mouth,.s12fbox:has(.done[data-p="ears"]) .a32xgh-ears,.s12fbox:has(.done[data-p="brows"]) .a32xgh-brows{display:none}
.a32xtbub{animation:a32xTb 3.6s ease-in infinite;opacity:0}@keyframes a32xTb{0%{opacity:0;transform:translate(0,0)}15%{opacity:.95}100%{opacity:0;transform:translate(2px,-40px)}}
@media (prefers-reduced-motion:reduce){.a32xear,.a32xyo,.a32xyc,.a32xym,.a32xys,.a32xbre,.a32xhb,.a32xzz,.a32xbr,.a32xlf,.a32xstp,.a32xbub,.a32xglow,.a32xdrip,.a32xknee,.a32xswim,.a32xtbub{animation:none!important}.a32xzz{opacity:.8}}
body.lite .a32xear,body.lite .a32xyo,body.lite .a32xyc,body.lite .a32xym,body.lite .a32xys,body.lite .a32xbre,body.lite .a32xhb,body.lite .a32xzz,body.lite .a32xbr,body.lite .a32xlf,body.lite .a32xstp,body.lite .a32xbub,body.lite .a32xglow,body.lite .a32xdrip,body.lite .a32xknee,body.lite .a32xswim,body.lite .a32xtbub{animation:none!important}body.lite .a32xzz{opacity:.8}`;

/* ---- c_chars32：第十二季角色（圓潤全身，100×100，腳底 y≈94、影子 y≈96）
 *   sheep_nurse 綿羊護理師咩咩阿姨（大人比例：頭小、身體長，比小朋友高；淺粉色護理師衣服和小帽子，不畫紅十字；愛心名牌、筆記、印章）
 *   kala 喀啦先生（淺木頭色關節小人偶，圓圓胖胖；關節是圓球；不是骷髏、身上不畫骨頭）
 *   elephant66 小象鼻鼻（花圈）、giraffe67 小長頸鹿高高（運動頭帶）、hippo68 小河馬咕嚕（粉紫色、餐巾、湯匙）、beaver69 小河狸牙牙（大門牙、扁尾巴、牙刷）
 * 會動的部位：頭 .a31xhd、揮手 .a31xwv、眨眼 .blink、尾巴 .a31xtl、印章 .a32xstp、象鼻 .a32xlf ---- */
const FRS32_NAME={sheep_nurse:'綿羊護理師咩咩阿姨',kala:'喀啦先生',elephant66:'小象鼻鼻',giraffe67:'小長頸鹿高高',hippo68:'小河馬咕嚕',beaver69:'小河狸牙牙'};
// 身體小博士筆記（青綠色封面、星星圓章）、印章（木頭把手、粉紅印面）
const noteBook32=(x,y,rot=0,k=1)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${k})">${R(-10,-12,20,24,'#3E9A8A',2.6)+R(-9,-13,19,24,'#5CC4B0',2.4)+R(-9,-13,3.4,24,'#48AE9C',1.4)+C(1.4,-3,5.4,'#FFFFFF',' opacity=".9"')+P(star5(1.4,-3,3.4),'#FFCB4D')+R(-4,5,11,2,'#FFFFFF',1,' opacity=".85"')+R(-3,8.4,9,1.6,'#FFFFFF',.8,' opacity=".6"')+hi(-4,-9,3,1,.5)}</g>`;
const stamp32=(x,y,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${C(0,-9,3.6,'#C8925A')+hi(-1.2,-10.4,1.2,.8,.5)+R(-1.6,-7,3.2,5,'#B07E4A',1)+R(-5.4,-2.6,10.8,4.4,'#FF8FB0',1.6)+R(-5,1.4,10,1.6,'#E86A90',.8)}</g>`;
const heartP32=(x,y,r)=>`M${n(x)} ${n(y+r*.9)} C${n(x-r*1.5)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.45)} C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.5)} ${n(y-r*.1)} ${n(x)} ${n(y+r*.9)}Z`;
const NU={wool:['#FFFDFB','#E2D8EC'],face:['#FFEDE2','#F2CDBE'],dress:['#FFE0EC','#F8BCD2'],dk:'#E896B4',shoe:'#E07FA2',hand:'#F8E4DA'};
const nurseArm=(x1,y1,x2,y2,x3,y3)=>{const d=x3==null?`M${x1} ${y1} L${x2} ${y2}`:`M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}`;const hx=x3==null?x2:x3,hy=x3==null?y2:y3;
 return SL(d,'#DCD2E6',6)+SL(d,'#FBF8FC',4.8)+C(hx,hy,3.2,NU.hand)+C(hx-.8,hy-.9,1,'#FFFFFF',' opacity=".6"')};
const FRS32={
 sheep_nurse:(pose='stand')=>{const u=uid('nu');let d=`<defs>${rg(u+'f',[[0,NU.face[0]],[1,NU.face[1]]],.42,.36,.72)}${lg(u+'d',[[0,NU.dress[0]],[1,NU.dress[1]]])}${rg(u+'w',[[0,NU.wool[0]],[1,NU.wool[1]]],.4,.3,.8)}</defs>`;
  d+=shd(50,96,18,2.8);
  // 腿（白襪）、粉紅鞋
  d+=R(44.2,77,4.8,15,'#FFFFFF',2.4)+R(51,77,4.8,15,'#FFFFFF',2.4)+SL('M44.6 84 h4 M51.4 84 h4','#F0E8F2',1)+E(46,93.2,5.6,3.2,NU.shoe)+E(54.6,93.2,5.6,3.2,NU.shoe)+E(44.6,92.2,2,1,'#FFFFFF',' opacity=".55"')+E(53.2,92.2,2,1,'#FFFFFF',' opacity=".55"');
  // 護理師洋裝（淺粉、白領子、白釦子、口袋插一支筆、下襬一圈白邊）
  d+=P('M38.6 49 Q34.6 66 31.4 81 Q50 87.6 68.6 81 Q65.4 66 61.4 49Z',`url(#${u}d)`)+SL('M31.8 80.6 Q50 86.6 68.2 80.6','#FFFFFF',2.4)+SL('M36.4 62 Q35 70 34 77','#FFFFFF',1.4,' opacity=".4"');
  d+=P('M40.4 31.4 Q50 28.6 59.6 31.4 Q63.4 33.6 63 41 L62 51 H38 L37 41 Q36.6 33.6 40.4 31.4Z',`url(#${u}d)`)+R(37.6,48.4,24.8,3.4,'#F2A6C2',1.6);
  d+=P('M44 30.4 Q50 33.4 56 30.4 L57.4 33.6 Q53 37 50 35.6 Q47 37 42.6 33.6Z','#FFFFFF')+[39,44,57].map(y=>C(50,y,1.1,'#FFFFFF')).join('');
  d+=R(53.6,56,8.6,7.4,'#FFF0F6',2.2)+R(55.2,51.6,1.6,7,'#7EC6F0',.8)+R(57.6,52.4,1.6,6,'#FFCB4D',.8);
  // 愛心名牌（左胸）
  d+=P(heartP32(44,40,3.4),'#FFFFFF')+P(heartP32(44,40,2.4),'#FF8FB0')+R(41.6,44.4,4.8,1.2,'#FFFFFF',.6);
  // 泡泡袖＋羊毛袖口
  d+=C(38.8,35,5.2,`url(#${u}d)`)+C(61.2,35,5.2,`url(#${u}d)`)+hi(37.6,33.2,1.8,1.1,.7)+hi(60,33.2,1.8,1.1,.7);
  // 手（動作）：左手抱筆記，右手拿印章／揮手
  let pr='';
  if(pose==='wave')d+=nurseArm(37,38,36,52,42,56)+noteBook32(42,58,-12)+`<g class="a31xwv" style="transform-box:view-box;transform-origin:63px 37px">${nurseArm(63,37,71,32,72.6,22.6)}</g>`+`<g opacity=".75">${SL('M77 20 q4 5 2 11 M81 17 q5 7 2 15','#FFC24D',1.6)}</g>`;
  else if(pose==='stamp')d+=noteBook32(50,62,0,1.15)+nurseArm(37,38,38,52,44,60)+`<g class="a32xstp" style="transform-origin:62px 40px">${nurseArm(63,37,64,48,57,54)+stamp32(57,56,0)}</g>`;
  else if(pose==='talk')d+=nurseArm(37,38,36,52,42,56)+noteBook32(42,58,-12)+nurseArm(63,37,70,44,70.6,36)+stamp32(70.6,38,8);
  else d+=nurseArm(37,38,36,52,42,56)+noteBook32(42,58,-12)+nurseArm(63,37,65,48,64.6,57)+stamp32(64.6,60,4);
  d+=pr;
  // 頭：脖子、羊臉（橢圓）、垂下來的羊耳朵、頭頂和兩側捲捲的白羊毛、淺粉小帽子（帽子上是小愛心，不是紅十字）
  d+=R(47.4,27,5.2,6,NU.face[1],2.4);
  d+=E(36.4,22.6,6,2.8,NU.face[1],' transform="rotate(24 36.4 22.6)"')+E(36.8,22.8,3.8,1.4,'#FFC8D6',' transform="rotate(24 36.8 22.8)"')+E(63.6,22.6,6,2.8,NU.face[1],' transform="rotate(-24 63.6 22.6)"')+E(63.2,22.8,3.8,1.4,'#FFC8D6',' transform="rotate(-24 63.2 22.8)"');
  d+=E(50,20.6,11,12,`url(#${u}f)`);
  const woolPts=[[40,11,5],[45,7.6,5.4],[50,6.6,5.6],[55,7.6,5.4],[60,11,5],[38.4,16,4.2],[61.6,16,4.2],[44,12,4.4],[50,11.4,4.6],[56,12,4.4]];
  d+=woolPts.map(([x,y,r])=>C(x,y,r,`url(#${u}w)`)).join('')+woolPts.slice(0,7).map(([x,y,r])=>SL(`M${n(x-r*.4)} ${n(y+r*.1)} q${n(r*.4)} ${n(-r*.55)} ${n(r*.7)} 0`,'#D8CCE4',.8,' opacity=".8"')).join('')+[[43,8,1.6],[49,7,1.8],[56,8.6,1.6]].map(([x,y,r])=>hi(x,y,r,r*.6,.8)).join('');
  d+=`<g transform="rotate(-8 50 4)">${P('M41.6 6 Q50 -1.4 58.4 6 L57.4 8.6 Q50 6 42.6 8.6Z','#FFD2E2')+P('M42.6 8.6 Q50 6 57.4 8.6 L57 10 Q50 7.8 43 10Z','#F2A6C2')+P(heartP32(50,3.6,1.8),'#FF7FA6')+hi(45.4,4.4,2,.8,.6)}</g>`;
  // 臉（長睫毛、溫柔的笑）
  const eyesN=pose==='happy'?SL('M43.6 21 Q45.6 19 47.6 21 M52.4 21 Q54.4 19 56.4 21','#3A2A4A',1.3):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(45.6,21,1.75,2.1)+eye(54.4,21,1.75,2.1)}</g>`;
  d+=eyesN+SL('M43.4 19.2 l-1.2 -1 M56.6 19.2 l1.2 -1','#3A2A4A',.8)+E(42.6,24.8,2.3,1.4,'#FF9AB0',' opacity=".55"')+E(57.4,24.8,2.3,1.4,'#FF9AB0',' opacity=".55"');
  d+=E(50,25.4,1.5,1,'#E88AA4')+(pose==='talk'?P('M47.8 27 Q50 30.2 52.2 27 Q50 27.8 47.8 27Z','#C85A74'):SL('M47.6 27.2 Q50 29.4 52.4 27.2','#C85A74',1.1));
  return `<g class="b32sheep">${d}</g>`},   // b32sheep：故事頁、小客人畫面認得她是大人，畫高一點（n32f）
 kala:(pose='stand')=>{const u=uid('ka');const W1='#F7DDB4',W2='#E8BE86',W3='#D2A068';
  let d=`<defs>${lg(u+'l',[[0,W1],[1,W2]],1,0)}${rg(u+'b',[[0,'#FCE8C8'],[.6,W1],[1,W2]],.4,.32,.8)}${rg(u+'j',[[0,'#FFF0D8'],[.7,'#F0CC96'],[1,W3]],.38,.32,.75)}</defs>`;
  const seg=(a,b,w=6.6)=>SL(`M${n(a[0])} ${n(a[1])} L${n(b[0])} ${n(b[1])}`,W3,w+1)+SL(`M${n(a[0])} ${n(a[1])} L${n(b[0])} ${n(b[1])}`,`url(#${u}l)`,w)+SL(`M${n(a[0]+(b[1]-a[1])*.08)} ${n(a[1]-(b[0]-a[0])*.08)} L${n(b[0]+(b[1]-a[1])*.08)} ${n(b[1]-(b[0]-a[0])*.08)}`,'#FFFFFF',1.2,' opacity=".35"');
  const jt=(p,r=3.9)=>C(p[0],p[1],r,`url(#${u}j)`)+hi(p[0]-r*.3,p[1]-r*.35,r*.36,r*.24,.6);
  const hand=p=>C(p[0],p[1],3.9,`url(#${u}b)`)+hi(p[0]-1.2,p[1]-1.3,1.3,.9,.55);
  const foot=(x,y,side)=>E(x,y,5.8,3.1,W2)+E(x-side*.4,y-.8,4.4,2,W1)+hi(x-1.6,y-1.4,1.6,.6,.5);
  const bend=pose==='bend',sit=pose==='sit';const dy=bend?6:0;
  let s=d+shd(50,96,20,3.2);
  // 腳（站：直直的；彎膝蓋：膝蓋往外彎、身體低一點；坐：坐在小凳子上）
  let LH=[44.4,70+dy],RH=[55.6,70+dy],LK=bend?[36.4,82]:[43.6,81.6],RK=bend?[63.6,82]:[56.4,81.6],LF=[42.2,92.4],RF=[57.8,92.4];
  if(sit){LH=[44.4,72];RH=[55.6,72];LK=[38,76];RK=[62,76];LF=[37,92];RF=[63,92];s+=R(32,72,36,6,'#B8D8F0',3)+R(35,78,4,14,'#9AC0E0',1.6)+R(61,78,4,14,'#9AC0E0',1.6)}
  s+=seg(LH,LK)+seg(LK,[LF[0],LF[1]-3])+seg(RH,RK)+seg(RK,[RF[0],RF[1]-3])+foot(LF[0],LF[1],-1)+foot(RF[0],RF[1],1)+jt(LK,3.8)+jt(RK,3.8);
  // 身體（圓圓胖胖的蛋形）、腰的圓球、屁股
  const T0=dy;s+=E(50,67+T0,10.6,5.6,`url(#${u}b)`)+jt(LH,3.7)+jt(RH,3.7)+jt([50,62.6+T0],4.2);
  s+=P(`M50 ${33.6+T0} Q67 ${34+T0} 66.4 ${48+T0} Q65.6 ${61.4+T0} 50 ${61.8+T0} Q34.4 ${61.4+T0} 33.6 ${48+T0} Q33 ${34+T0} 50 ${33.6+T0}Z`,`url(#${u}b)`);
  s+=SL(`M41 ${40+T0} Q38.6 ${48+T0} 41 ${56+T0} M58 ${38+T0} Q61.4 ${45+T0} 59.6 ${52+T0} M46 ${44+T0} q2 4 0 8`,W3,.9,' opacity=".35"')+hi(42,40+T0,4,7,.35,-12);
  // 手（站：放下；揮手；開心：張開；彎手肘：手肘彎起來，像在秀力氣）
  const LS=[35.4,39.6+T0],RS=[64.6,39.6+T0];let LE,LW,RE,RW,wv=false;
  if(bend){LE=[25.4,47+T0];LW=[27.6,34+T0];RE=[74.6,47+T0];RW=[72.4,34+T0]}
  else if(pose==='wave'){LE=[30.6,51];LW=[30.4,62.6];RE=[73,33];RW=[77.6,21.6];wv=true}
  else if(pose==='happy'){LE=[27.6,47];LW=[21,38];RE=[72.4,47];RW=[79,38]}
  else if(pose==='card'){LE=[30.6,51];LW=[30.4,62.6];RE=[72,47];RW=[76,38]}
  else if(sit){LE=[33,50];LW=[38,60];RE=[67,50];RW=[62,60]}
  else{LE=[31,51.4];LW=[30.6,63];RE=[69,51.4];RW=[69.4,63]}
  s+=seg(LS,LE)+seg(LE,LW)+jt(LE,3.6)+hand(LW);
  const R1=seg(RS,RE)+seg(RE,RW)+jt(RE,3.6)+hand(RW);
  s+=wv?`<g class="a31xwv" style="transform-box:view-box;transform-origin:${RS[0]}px ${RS[1]}px">${R1}</g><g opacity=".75">${SL('M82 18 q4 5 2 11 M86 15 q5 7 2 15','#FFC24D',1.6)}</g>`:R1;
  s+=jt(LS,4.3)+jt(RS,4.3);
  if(pose==='card')s+=`<g transform="translate(80 26) rotate(12)">${R(-12,-6,24,12,'#FFFFFF',6)+R(-12,-6,24,12,'none',6,' stroke="#E8DCC8" stroke-width="1.2"')+C(-12,-4,3.6,'#FFFFFF')+C(-12,4,3.6,'#FFFFFF')+C(12,-4,3.6,'#FFFFFF')+C(12,4,3.6,'#FFFFFF')+hi(-4,-3,5,1.2,.5)}</g>`;
  if(bend)s+=`<g opacity=".7">${SL('M19 42 q-3 3 -1 7 M81 42 q3 3 1 7 M30 84 q-3 3 -1 6 M70 84 q3 3 1 6','#C8925A',1.2)}</g>`;
  // 脖子、頭（圓圓的木頭球，有眼睛、笑臉、腮紅）
  let h=jt([50,32.2+T0],3.4)+C(50,18.6+T0,12.6,`url(#${u}b)`)+hi(44,11+T0,4.6,2.2,.5,-20)+SL(`M58 ${10+T0} q3 4 2 9`,W3,.8,' opacity=".3"');
  h+=pose==='happy'?happyEyes(45,55,19+T0,2.4):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(45,19+T0,2.1,2.5)+eye(55,19+T0,2.1,2.5)}</g>`;
  h+=cheek(41,23.6+T0,2.6,.6)+cheek(59,23.6+T0,2.6,.6)+(pose==='talk'||bend?openM(50,25+T0,2.6,2.2):smile(50,25+T0,2.8,2,'#8A4A3A',1.3));
  return s+headG(h)},
 elephant66:(pose='stand')=>{const c='#BFCBEA',c2='#94A2D0',pk='#FFC8D8';let s=shd(50,96,22,3.4);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M64 80 q7 2 8 8','#A8B4DC',2)+P('M70 86 q4 0 3 5 q-3 -1 -4 -4z',c2)}</g>`;
  s+=R(39,80,10,12,c,4.4)+R(51,80,10,12,c,4.4)+E(44,92.6,5.6,2.6,'#E8ECF8')+E(56,92.6,5.6,2.6,'#E8ECF8')+SL('M41 92.4 v-1.4 M44 93 v-1.4 M47 92.4 v-1.4 M53 92.4 v-1.4 M56 93 v-1.4 M59 92.4 v-1.4','#FFFFFF',1);
  s+=body(c,c2,'#DDE4F6');
  const fl=(x,y,cc)=>[0,72,144,216,288].map(a=>C(x+2.4*Math.cos(a*D2R),y+2.4*Math.sin(a*D2R),1.8,cc)).join('')+C(x,y,1.2,'#FFE08A');
  if(pose==='wave')s+=arm(38,60,33,77,c,c2,7.4)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.4)}</g>`;
  else if(pose==='happy')s+=arms('happy',c,c2,{w:7.4});
  else s+=arms('stand',c,c2,{w:7.4})+SL('M67 77 Q70 70 68 64','#6CB86A',1.2)+fl(68,63,'#FF9AB8');
  // 頭：大耳朵、長長的鼻子（彎起來）、頭上的小花圈
  let h=P('M36 30 Q18 20 15 34 Q14 48 30 46 Q36 42 37 38Z',c)+P('M34 32 Q21 25 19 35 Q19 44 30 43Z',pk)+P('M64 30 Q82 20 85 34 Q86 48 70 46 Q64 42 63 38Z',c)+P('M66 32 Q79 25 81 35 Q81 44 70 43Z',pk);
  h+=headBall(50,36,17.4,c,c2,{fur:0})+hi(43,27,4.6,2,.45,-20);
  const trunk=pose==='happy'?'M50 44 Q50 54 56 58 Q62 60 64 54':pose==='stand'?'M50 44 Q50 56 58 60 Q64 62 66 57':'M50 44 Q49 56 46 62 Q44 66 40 64';
  h+=`<g class="a32xlf" style="transform-box:view-box;transform-origin:50px 46px;animation-duration:4.4s">${SL(trunk,c2,7.4)+SL(trunk,c,6)+SL('M48 50 h4 M48 54 h4',c2,.8,' opacity=".6"')}</g>`;
  h+=pose==='happy'?happyEyes(42.4,57.6,35,2.7):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.4,35,2.6,3.2)}${eye(57.4,35,2.6,3.2)}</g>`;
  h+=cheek(37,41,2.8,.6)+cheek(63,41,2.8,.6)+smile(44.6,45.4,1.6,1.2,'#5A4A6A',1)+smile(55.4,45.4,1.6,1.2,'#5A4A6A',1);
  h+=SL('M35 26 Q50 14 65 26','#7CC46A',2.4)+[[36,25,'#FF9AB8'],[42,20.6,'#FFFFFF'],[50,18.8,'#FFCB4D'],[58,20.6,'#B8A4F4'],[64,25,'#FF9AB8']].map(([x,y,cc])=>fl(x,y,cc)).join('')+[[39,22.6],[46,19.4],[54,19.4],[61,22.6]].map(([x,y])=>E(x,y,2,1,'#6CB86A')).join('');
  return s+headG(h)},
 giraffe67:(pose='stand')=>{const c='#FFD670',c2='#E8B040',sp='#E89A4A';let s=shd(50,96,20,3.2);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M64 80 q7 3 8 9','#E8B040',2)+P('M70 87 q4 1 3 6 q-4 -1 -5 -4z','#B87A3A')}</g>`;
  s+=R(40,79,8.6,13,c,4)+R(51.4,79,8.6,13,c,4)+E(44.3,92.6,5,2.6,'#9A6A42')+E(55.7,92.6,5,2.6,'#9A6A42');
  s+=body(c,c2,'#FFF2C8')+[[38,70,3],[62,68,2.6],[40,80,2.2],[60,80,2.4]].map(([x,y,r])=>E(x,y,r,r*.8,sp,' opacity=".85"')).join('');
  // 運動頭帶的顏色也做成手腕的護腕
  if(pose==='wave')s+=arm(38,60,33,77,c,c2,7)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7)+R(72,45,8,3.4,'#5AB4F0',1.6,' transform="rotate(-50 76 46.7)"')}</g>`;
  else if(pose==='happy')s+=arms('happy',c,c2,{w:7});
  else s+=arms('stand',c,c2,{w:7})+R(63,71,8,3.4,'#5AB4F0',1.6,' transform="rotate(20 67 72.7)"');
  // 長脖子（同一個顏色接到頭）、頭、小角、運動頭帶
  let h=P('M44 62 Q43 46 45.4 34 H54.6 Q57 46 56 62Z',c)+[[48,44,2],[52.6,51,2.2],[47.6,56,1.6]].map(([x,y,r])=>E(x,y,r,r*.8,sp,' opacity=".85"')).join('')+SL('M55.4 36 Q57 48 56 60','#E8B040',1.6,' opacity=".6"');
  h+=SL('M43 18 V9 M57 18 V9','#C8904A',2.4)+C(43,8.4,2.4,'#9A6A42')+C(57,8.4,2.4,'#9A6A42');
  h+=E(35,22,5,2.4,c,' transform="rotate(-24 35 22)"')+E(65,22,5,2.4,c,' transform="rotate(24 65 22)"')+E(35.4,22,3,1.2,'#FFC8D4',' transform="rotate(-24 35.4 22)"')+E(64.6,22,3,1.2,'#FFC8D4',' transform="rotate(24 64.6 22)"');
  h+=headBall(50,25,13.4,c,c2)+E(50,31.4,9,6.4,'#FFE8A8')+E(47.4,31,1,.8,'#9A6A42')+E(52.6,31,1,.8,'#9A6A42')+E(56,19,2.4,1.8,sp,' opacity=".8"')+hi(44,17.4,3.6,1.6,.45,-20);
  h+=R(36.8,14,26.4,5,'#5AB4F0',2.4)+R(36.8,15.6,26.4,1.4,'#FFFFFF',.6,' opacity=".9"')+P(star5(44,16.4,1.8),'#FFE08A');
  h+=pose==='happy'?happyEyes(44.4,55.6,24.4,2.4):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44.4,24.4,2.2,2.7)}${eye(55.6,24.4,2.2,2.7)}</g>`;
  h+=cheek(40,28.6,2.2,.6)+cheek(60,28.6,2.2,.6)+(pose==='happy'||pose==='wave'?openM(50,34.6,2.2,1.8):smile(50,34.6,2.4,1.6,'#8A4A3A',1.2));
  return s+headG(h)},
 hippo68:(pose='stand')=>{const c='#E2BCEA',c2='#C49AD2',pk='#FFC8DC';let s=shd(50,96,24,3.4);
  s+=R(38.6,80,10.4,12,c,4.6)+R(51,80,10.4,12,c,4.6)+E(43.8,92.6,5.8,2.6,c2)+E(56.2,92.6,5.8,2.6,c2)+SL('M41 92.6 v-1.2 M43.8 93 v-1.2 M46.6 92.6 v-1.2 M53.4 92.6 v-1.2 M56.2 93 v-1.2 M59 92.6 v-1.2','#F4E4F8',1);
  s+=body(c,c2,'#F6E2F8',{d:'M34 58 Q25 72 31 85 Q50 94 69 85 Q75 72 66 58 Q50 51 34 58Z',bw:12,bh:12.6});
  // 小餐巾（白底、粉紅格子邊）
  s+=P('M38 57 Q50 62 62 57 L58 70 Q50 74 42 70Z','#FFFFFF')+SL('M38.4 57.6 Q50 62.6 61.6 57.6','#FF9AB8',1.6)+SL('M42.4 69.6 Q50 73.4 57.6 69.6','#FF9AB8',1.2,' stroke-dasharray="2 2"')+C(50,59.4,1.4,'#FF9AB8');
  const spoon=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})">${R(-1,-14,2,12,'#C8CCDC',1)+E(0,-16.6,3,4,'#DDE0EA')+hi(-1,-17.6,1,1.6,.7)}</g>`;
  if(pose==='wave')s+=arm(38,60,33,77,c,c2,7.8)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.8)}</g>`;
  else if(pose==='happy')s+=arms('happy',c,c2,{w:7.8})+spoon(71,70,-20);
  else s+=arm(38,60,33,77,c,c2,7.8)+spoon(67.6,76,8)+arm(62,60,67,77,c,c2,7.8);
  // 頭：圓滾滾、大大的嘴巴鼻子、小耳朵
  let h=C(37,23,4.4,c2)+C(37,23,2.4,pk)+C(63,23,4.4,c2)+C(63,23,2.4,pk);
  h+=headBall(50,35,17,c,c2,{fur:0})+E(50,44.4,14.6,10,'#EED4F4')+E(44.6,40.6,1.8,1.4,'#A880B8')+E(55.4,40.6,1.8,1.4,'#A880B8')+hi(42,24.4,5,2,.45,-20);
  h+=pose==='happy'?happyEyes(42.6,57.4,30.4,2.6):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.6,30.4,2.5,3)}${eye(57.4,30.4,2.5,3)}</g>`;
  h+=cheek(35,39,3,.6)+cheek(65,39,3,.6)+(pose==='happy'||pose==='talk'?openM(50,47.4,3.4,2.4):smile(50,47.4,4,2,'#8A4A6A',1.3));
  return s+headG(h)},
 beaver69:(pose='stand')=>{const c='#C8945E',c2='#A06E40',fc='#F6E0C4';let s=shd(50,96,22,3.4);
  // 扁扁的尾巴（深一點、格紋）
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 20%">${P('M60 82 Q74 76 82 84 Q84 92 74 94 Q64 94 60 88Z','#8A5E3A')+SL('M66 82 L72 93 M72 80 L78 92 M64 87 L80 86','#6E4A2E',.8,' opacity=".6"')+hi(72,82,4,1.2,.3,10)}</g>`;
  s+=R(39,80,9.4,12,c,4.4)+R(51.6,80,9.4,12,c,4.4)+E(43.7,92.6,5.6,2.6,'#8A5E3A')+E(56.3,92.6,5.6,2.6,'#8A5E3A');
  s+=body(c,c2,fc);
  const brush=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})">${R(-1.6,-6,3.2,20,'#5CC4B0',1.6)+R(-2.4,-14,4.8,8,'#FFFFFF',1.4)+SL('M-2 -12 h4 M-2 -9.6 h4','#D8EEF8',.8)+hi(-.8,0,.6,4,.5)}</g>`;
  if(pose==='wave')s+=arm(38,60,33,77,c,c2,7.4)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.4)+brush(77,40,20)}</g>`;
  else if(pose==='happy')s+=arms('happy',c,c2,{w:7.4})+brush(72,64,30);
  else s+=arms('stand',c,c2,{w:7.4})+brush(68,72,14);
  // 頭：小圓耳朵、淺色臉、兩顆大門牙
  let h=C(36,24,4.4,c2)+C(36,24,2.4,'#E8B890')+C(64,24,4.4,c2)+C(64,24,2.4,'#E8B890');
  h+=headBall(50,36,17,c,c2)+E(50,43,11.4,8.6,fc)+hi(43,26,4.6,2,.4,-20)+E(50,40,3,2.2,'#6A3A2A')+hi(49.2,39.2,1,.6,.6);
  h+=R(46.6,45.2,3.2,5.4,'#FFFFFF',1)+R(50.2,45.2,3.2,5.4,'#FFFFFF',1)+SL('M50 45.6 V50.4','#E8E0EA',.6)+SL('M45.6 45 Q50 46.6 54.4 45','#8A4A3A',1.1);
  h+=pose==='happy'?happyEyes(42.6,57.4,33,2.6):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.6,33,2.5,3)}${eye(57.4,33,2.5,3)}</g>`;
  h+=cheek(36.6,40,2.8,.6)+cheek(63.4,40,2.8,.6)+SL('M40 43 l-6 -1 M40 45 l-6 1 M60 43 l6 -1 M60 45 l6 1','#8A5E3A',.6,' opacity=".6"');
  return s+headG(h)}
};

/* ---- c_koala：小無尾熊呼呼 koala32（寵物，100×100，正面坐著抱小樹枝；腳底 y≈94、影子 y≈96）
 * 會動的部位（class）：.k32hd 頭（睡覺時跟著呼吸上下）、.k32ea 耳朵（.a32xear 偶爾抖一抖）、.blink 眼睛、.a32xyo／.a32xyc／.a32xym 打哈欠（睜眼→瞇眼＋張大嘴）、
 *   .k32br 小樹枝和兩隻手（輕輕晃）、.k32lf 葉子、.pbbody 身體（走路時換成站起來的身體）、.a32xbre 睡覺呼吸（只有肚子起伏）、.a32xzz 睡覺的 Z。整隻不放大縮小。
 * st（樣張用的靜態格）：{eyes:'closed'} 眨眼、{ear:1} 耳朵抖、{yawn:1} 打哈欠、{sleep:1,br:0|1} 睡覺吸氣吐氣；遊戲裡不用 st，動畫自己跑。 */
const KO={c:'#B0ABC2',c1:'#D8D3E6',c2:'#8E88A6',ear:'#F7F5FC',belly:'#F2EEF8',nose:'#5C5474',pk:'#FFB8C8',lf:'#8FCDB2',lf2:'#6CB596',st:'#A0785A'};
const koDefs=g=>`<defs>${rg(g+'b',[[0,KO.c1],[.6,KO.c],[1,KO.c2]],.4,.3,.85)}${rg(g+'h',[[0,'#E4E0EE'],[.62,KO.c],[1,KO.c2]],.38,.3,.8)}${rg(g+'n',[[0,'#7A7294'],[1,KO.nose]],.35,.3,.8)}</defs>`;
// 毛茸茸的大耳朵（外圈一圈小圓、裡面白色絨毛）
const koEar=(x,y,side,tw,cls)=>{const r=11.6;let e=C(x,y,r,KO.c);for(let i=0;i<10;i++){const a=(side<0?150+i*24:30-i*24)*D2R;e+=C(x+Math.cos(a)*r*.94,y+Math.sin(a)*r*.94,3.3,i%2?KO.c:lt(KO.c,.08))}
 e+=C(x+side*.6,y+.8,7.6,KO.ear)+[0,1,2,3,4].map(i=>{const a=(200+i*30)*D2R;return C(x+side*.6+Math.cos(a)*6.2*side,y+.8+Math.sin(a)*6.2,2.2,KO.ear)}).join('')+E(x+side*1.6,y+2.4,3.6,3,'#E8E4F2',' opacity=".8"')+(window.P9&&P9.ON()?P9.koEar(x,side):hi(x-side*4,y-5,2.6,1.4,.45));
 const org=`${n(x+side*7)}px ${n(y+9)}px`;
 return `<g class="k32ea${cls?' '+cls:''}" style="transform-box:view-box;transform-origin:${org}"${tw?` transform="rotate(${-side*20} ${n(x+side*7)} ${n(y+9)})"`:''}>${e}</g>`};
// 尤加利小樹枝（圓圓的藍綠色葉子）
const koBranch=(o={})=>{let d=SL('M36 93 Q50 80 61 70 Q71 61 80 50',KO.st,2.6)+SL('M70 62 Q78 64 84 62',KO.st,1.5)+SL('M76 55 Q74 48 76 42',KO.st,1.4);
 if(window.P9&&P9.ON())d+=P9.koTwig();const lf=(x,y,r,c,sw)=>window.P9&&P9.ON()?`<g class="k32lf${o.still?'':' a32xlf'}" style="animation-delay:-${(x%3).toFixed(1)}s">${P9.koLeaf(x,y,r,c)}</g>`:`<g class="k32lf${o.still?'':' a32xlf'}" style="animation-delay:-${(x%3).toFixed(1)}s">${E(x,y,4.4,2.8,c,` transform="rotate(${r} ${x} ${y})"`)+SL(`M${n(x-3*Math.cos(r*D2R))} ${n(y-3*Math.sin(r*D2R))} L${n(x+3*Math.cos(r*D2R))} ${n(y+3*Math.sin(r*D2R))}`,'#FFFFFF',.6,' opacity=".5"')}</g>`;
 d+=lf(82,47,-50,KO.lf)+lf(76,40,-100,KO.lf2)+lf(86,55,0,KO.lf2)+lf(87,62,20,KO.lf)+lf(80,66,60,KO.lf2)+lf(73,46,-140,KO.lf)+lf(83,40,-60,KO.lf);return d};
function koalaSit(o={}){const g=uid('ko');const st=o.st||{};const slp=!!(o.sleep||st.sleep);const br=st.br?1:0;let s=koDefs(g)+shd(50,96,26,3.4,.15);
 // 身體（坐著；腳掌有淡粉肉墊）＋肚子
 let bd=E(38.6,92.2,7.4,3.8,KO.c2)+E(61.4,92.2,7.4,3.8,KO.c2)+E(38.6,91.4,3.6,1.8,'#C8B8D0',' opacity=".8"')+E(61.4,91.4,3.6,1.8,'#C8B8D0',' opacity=".8"');
 const P9N=window.P9&&P9.ON();bd+=E(50,73,25,21,`url(#${g}b)`)+(P9N?P9.koBody()+hi(34,64,6,3,.36,-30):hi(34,64,6,3,.3,-30)+E(26,79,3,4,KO.c2,' opacity=".4"')+E(74,79,3,4,KO.c2,' opacity=".4"'));
 const belly=E(50,77.6+(br?-.8:0),15.4+(br?.6:0),(br?15.2:13.8),KO.belly)+E(50,72,9,3,'#FFFFFF',' opacity=".35"')+(P9N?P9.koBelly():'');
 bd+=st.sleep?belly:`<g class="${slp?'a32xbre':''}">${belly}</g>`;
 s+=`<g class="pbbody">${bd}</g>`;
 // 小樹枝和兩隻手（手握住樹枝）
 const hands=C(46,80,4.6,KO.c)+C(63,68.4,4.6,KO.c)+hi(44.8,78.6,1.6,1,.45)+hi(61.8,67,1.6,1,.45)+SL('M44 82.6 l1 -1.2 M46.4 83.4 l.6 -1.4 M61 71 l1 -1.2 M63.4 71.8 l.6 -1.4',KO.c2,.7);
 const armsD=SL('M31 64 Q33 76 44.6 80',KO.c,7.6)+SL('M69 63 Q68 67 63 68.4',KO.c,7.6);
 if(!o.noBranch)s+=`<g class="pbbody"><g class="k32br${o.still||st.sleep?'':' a32xbr'}" style="transform-origin:50px 86px">${armsD+koBranch(o)+hands}</g></g>`;
 else s+=`<g class="pbbody">${SL('M31 64 Q33 74 40 80',KO.c,7.6)+SL('M69 64 Q67 74 60 80',KO.c,7.6)+C(40.6,80.4,4.4,KO.c)+C(59.4,80.4,4.4,KO.c)}</g>`;
 // 頭（大大的圓頭、毛茸茸的大耳朵、大鼻子）
 let h=koEar(27,28,-1,!!st.ear,o.still||slp?'':'a32xear')+koEar(73,28,1,false,o.still||slp?'':'a32xear a32xear2');
 h+=E(50,42,23.4,20.6,`url(#${g}h)`)+(P9N?P9.koHead():hi(40,28,7,2.6,.45,-18))+E(50,54.4,9.6,5.4,'#E4E0EE',' opacity=".7"');
 h+=P9N?P9.bl(33.2,50.4,5.2,3.4)+P9.bl(66.8,50.4,5.2,3.4):cheek(33.4,49,3.6,.55)+cheek(66.6,49,3.6,.55);
 const closed=SL('M36.4 41.4 q3.4 2.8 6.8 0 M56.8 41.4 q3.4 2.8 6.8 0','#3A2E46',1.6);
 const yawnEyes=SL('M36 40 q3.6 -2.2 7.2 .6 M56.8 40.6 q3.6 -2.8 7.2 -.6','#3A2E46',1.6);
 const openEyes=P9N?P9.eyes([[38.8,41.6,4.3,5.2],[61.2,41.6,4.3,5.2]]):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(40,41,3,3.6)}${eye(60,41,3,3.6)}</g>`;
 if(slp)h+=closed;
 else if(st.yawn)h+=yawnEyes;
 else if(st.eyes==='closed')h+=closed;
 else if(o.happy)h+=happyEyes(40,60,41,2.8);
 else h+=o.still?openEyes:`<g class="a32xyo">${openEyes}</g><g class="a32xyc" opacity="0">${yawnEyes}</g>`;
 h+=E(50,47.6,6.6,8.2,`url(#${g}n)`)+hi(47.8,44,1.9,2.8,.5,-10)+C(52.6,51.6,.9,'#FFFFFF',' opacity=".35"')+(P9N?P9.koNose():'');
 const sm=SL('M46.6 57.6 Q50 60.4 53.4 57.6','#5A3A4A',1.3),ym=E(50,61.4,3.8,4.6,'#7A3A52')+E(50,63.8,2.4,1.6,'#FF8FA8')+hi(48.8,59.2,1,.6,.5);
 if(slp)h+=SL('M47.4 58 Q50 59.4 52.6 58','#5A3A4A',1.1);
 else if(st.yawn)h+=ym;
 else h+=o.still?sm:`<g class="a32xys">${sm}</g><g class="a32xym" opacity="0">${ym}</g>`;
 const hb=slp&&!st.sleep?' a32xhb':'';const hy=st.sleep&&br?-1.8:0;
 s+=`<g class="k32hd pbhead${hb}" style="transform-box:view-box;transform-origin:50px 62px"${hy?` transform="translate(0 ${hy})"`:''}>${h}</g>`;
 if(slp)s+=[[76,30,4.6,0],[83,20,3.6,1.4],[88,10,3,2.8]].map(([x,y,k,dl])=>`<g class="${st.sleep?'':'a32xzz'}" style="animation-delay:-${dl}s"${st.sleep?' opacity=".9"':''}>${SL(`M${x} ${y} h${k} l-${k} ${k} h${k}`,'#8A7AD8',1.6)}</g>`).join('');
 if(o.extra)s+=o.extra;return s}
const PSV66=(c,a='',vb)=>`<svg viewBox="${vb||'0 0 100 100'}" ${a||''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" data-pk="koala32">${c}</svg>`;
const SPK66=(x,y,r)=>P(star5(x,y,r),'#FFF2A8');
const bub66=pts=>pts.map(([x,y,r],k)=>`<g class="rd4bob" style="animation-delay:${k*.3}s">${C(x,y,r,'#E8F8FF',' opacity=".85" stroke="#9AD8F2" stroke-width="1"')}${C(x-r*.35,y-r*.35,r*.3,'#FFFFFF')}</g>`).join('');
function koalaPose(act,a=''){
 if(act==='sleep')return PSV66(koalaSit({sleep:1}),a);
 if(act==='yawn')return PSV66(koalaSit({st:{yawn:1}}),a);
 if(act==='eat')return PSV66(koalaSit({happy:1,extra:`<g class="rd4tw">${SPK66(84,30,3.4)}</g>`}),a);
 if(act==='play')return PSV66(koalaSit({happy:1,noBranch:1,extra:`<g transform="translate(16 82)">${C(0,0,8,'#FF9AB8')+SL('M-8 0 Q0 4 8 0','#FFFFFF',1.6)}</g><g class="rd4tw">${SPK66(84,30,4)}</g>`}),a);
 if(act==='bath')return PSV66(koalaSit({happy:1,noBranch:1,extra:bub66([[16,34,6],[84,26,7],[12,70,5],[88,68,5]])}),a);
 if(act==='brush')return PSV66(koalaSit({happy:1,extra:`<g class="rd4tw">${[[16,26,5],[86,30,4],[12,72,4]].map(([x,y,r])=>SPK66(x,y,r)).join('')}</g>`}),a);
 return PSV66(koalaSit(),a)}
const PET66={
 koala32:(a='',acc,st)=>PSV66(koalaSit(st&&typeof st==='object'?{st}:{}),a),
 pose:(kind,act,a)=>koalaPose(act,a),
 preview:(kind,a)=>PSV66(koalaSit(),a),
 frame:(st,a)=>PSV66(koalaSit({st,still:1}),a),   // 樣張：靜態一格
 sil:(kind,a='',c='#8C7CE6')=>{let s=PET66.koala32().replace(/<ellipse cx="50" cy="96"[^>]*\/>/,'');
  s=s.replace(/fill="(?!none)[^"]*"/g,`fill="${c}"`).replace(/stroke="(?!none)[^"]*"/g,`stroke="${c}"`).replace(/\s(?:stop-|fill-)?opacity="[^"]*"/g,'').replace(/<g class="blink"[\s\S]*?<\/g>/,'');return a?s.replace('<svg ',`<svg ${a} `):s},
 anchor:{koala32:{h:[50,22],n:[50,62],s:.72}},
 p19:{koala32:{hd:'pb',pv:[50,60]}},
 NAME:{koala32:'小無尾熊呼呼'},
 // 2.8 走路系統定義（第二階段 n32g 會 PET28.def；站起來走路的身體用 PET28.quad 的 front，跟倉鼠一樣）
 rig:{koala32:{view:'front',face:'R',gait:'step',cx:50,ground:96,look:4,walkHx:9,walkHy:8,wrap:[['sit','.pbbody'],['head','.k32hd'],['face','.blink']]}}
};

/* ---- e_col32：顏色更豐富（12/22 家長：「場景顏色可以多一些」）。牆面分色＋壁紙花紋（彩色點點／條紋／星星／小花／三角）、彩色腰板、
 *   彩色地墊（拼圖地墊）、彩虹地毯、條紋地毯、跳格子（沒有數字）、彩色磁磚。紅橙黃綠藍紫都出現；彩度提高但不刺眼、不變暗。 ---- */
const RB32=['#FF7E7E','#FFA552','#FFD84D','#7ED67A','#5EC2F2','#A98CF2'];
// 壁紙小花
const flw32=(x,y,s,c)=>[0,1,2,3,4].map(k=>{const a=k*72*D2R;return C(x+3.4*s*Math.cos(a),y+3.4*s*Math.sin(a),2.6*s,c,' opacity=".6"')}).join('')+C(x,y,1.8*s,'#FFFFFF',' opacity=".85"');
// 牆：上面壁紙（漸層＋花紋）、下面彩色腰板（一格一格的板子）、上緣扶手條、踢腳板。o={a,b,pat,pc,sp,w1,w2,rail}
const wallC32=(W,H,fy,s,o)=>{const g=uid('wc'),top=fy-70*s,pc=o.pc||RB32,sp=(o.sp||46)*s,pat=o.pat||'dots';let d=`<defs>${lg(g,[[0,o.a],[1,o.b]])}</defs>`+R(-400,-10,W+800,fy+10,`url(#${g})`);let i=0;
 if(pat==='stripe'){for(let x=-400;x<W+400;x+=sp,i++)d+=R(x,-10,sp/2,top+10,o.s2||'#FFFFFF',0,' opacity=".28"')+R(x+sp/2-1.4*s,-10,2.8*s,top+10,pc[i%pc.length],0,' opacity=".4"');}
 else for(let y=20*s,r=0;y<top-10*s;y+=sp*.8,r++)for(let x=-400+(r%2?sp/2:0);x<W+400;x+=sp,i++){const c=pc[(i+r*2)%pc.length];
  d+=pat==='star'?P(star5(x,y,5*s),c,' opacity=".6"'):pat==='heart'?P(heartP(x,y,4.4*s),c,' opacity=".55"'):pat==='tri'?P(`M${n(x-5.4*s)} ${n(y-4*s)} L${n(x+5.4*s)} ${n(y-4*s)} L${n(x)} ${n(y+5.4*s)}Z`,c,' opacity=".55"'):pat==='flower'?flw32(x,y,s,c):C(x,y,3.8*s,c,' opacity=".55"')}
 const pw=72*s;d+=R(-400,top,W+800,70*s,o.w1);for(let x=-400,k=0;x<W+400;x+=pw,k++)d+=R(x+8*s,top+12*s,pw-16*s,46*s,o.w2||lt(o.w1,.22),6*s)+(o.wd?C(x+pw/2,top+35*s,5*s,pc[k%pc.length],' opacity=".85"'):'');
 return d+R(-400,top-7*s,W+800,9*s,o.rail||'#FFFFFF')+R(-400,top-7*s,W+800,2.6*s,'#FFFFFF',0,' opacity=".6"')+R(-400,fy-9*s,W+800,9*s,dk(o.w1,.16))};
// 彩色拼圖地墊（有一點透視）：cx 中心、y 最上面那排；nx×ny 格
const matsC32=(cx,y,s,nx,ny,sz=34,cols=RB32)=>{let d='',yy=y;for(let r=0;r<ny;r++){const k0=1+r*.12,k1=1+(r+1)*.12,w0=sz*s*k0,w1=sz*s*k1,h=sz*s*.4*k0;
  for(let c=0;c<nx;c++){const xa=cx+(c-nx/2)*w0,xb=xa+w0,xc=cx+(c+1-nx/2)*w1,xd=cx+(c-nx/2)*w1,cl=cols[(c+r*2)%cols.length];
   d+=P(`M${n(xa)} ${n(yy)} L${n(xb)} ${n(yy)} L${n(xc)} ${n(yy+h)} L${n(xd)} ${n(yy+h)}Z`,cl)+E((xa+xb+xc+xd)/4,yy+h/2,h*.26,h*.17,lt(cl,.3))+SL(`M${n(xa+2*s)} ${n(yy+1.4*s)} H${n(xb-2*s)}`,'#FFFFFF',1.2*s,' opacity=".55"')}yy+=h}
 return d};
// 彩虹圓地毯（一圈一圈）
const rugC32=(x,y,s,rx,ry,cols=RB32,op=1)=>{let d=E(x,y+3*s,rx*s,ry*s,'#000000',' opacity=".06"');cols.forEach((c,i)=>{const k=1-i/(cols.length+1);d+=E(x,y,rx*s*k,ry*s*k,c,op<1?` opacity="${op}"`:'')});
 return d+E(x,y,rx*s*.9,ry*s*.9,'none',` stroke="#FFFFFF" stroke-width="${n(1.6*s)}" stroke-dasharray="${n(5*s)} ${n(7*s)}" opacity=".7"`)+E(x,y,rx*s/(cols.length+1)*.9,ry*s/(cols.length+1)*.9,'#FFFFFF',' opacity=".85"')};
// 條紋長地毯（梯形，有流蘇）
const stripRug32=(x,y,s,w,h,cols=RB32)=>{let d=P(`M${n(x-w*s/2+8*s)} ${n(y)} L${n(x+w*s/2-8*s)} ${n(y)} L${n(x+w*s/2)} ${n(y+h*s)} L${n(x-w*s/2)} ${n(y+h*s)}Z`,'#FFFFFF');const k=cols.length;
 for(let i=0;i<k;i++){const t0=i/k,t1=(i+.62)/k;const xa=x-w*s/2+8*s*(1-t0),xb=x-w*s/2+8*s*(1-t1);d+=P(`M${n(xa+0)} ${n(y+h*s*t0)} L${n(x+(x-xa))} ${n(y+h*s*t0)} L${n(x+(x-xb))} ${n(y+h*s*t1)} L${n(xb)} ${n(y+h*s*t1)}Z`,cols[i])}
 for(let t=0;t<=1.001;t+=.1){const xx=x-w*s/2+w*s*t;d+=SL(`M${n(xx)} ${n(y+h*s)} v${n(4*s)}`,'#FFFFFF',1.6*s)}return d};
// 跳格子（彩色格子，不寫數字）：x,y 最下面那格的中心，往上排
const hopC32=(x,y,s,cols=RB32)=>{let d='';const L=[[0],[-.5,.5],[0],[-.5,.5],[0]];let yy=y;L.forEach((row,r)=>{const k=1-r*.08,w=30*s*k,h=18*s*k;row.forEach((o,j)=>{const xx=x+o*w;const cl=cols[(r*2+j)%cols.length];
  d+=P(`M${n(xx-w/2+2*s*k)} ${n(yy-h)} L${n(xx+w/2-2*s*k)} ${n(yy-h)} L${n(xx+w/2)} ${n(yy)} L${n(xx-w/2)} ${n(yy)}Z`,cl,' opacity=".9"')+P(star5(xx,yy-h/2,3*s*k),'#FFFFFF',' opacity=".75"')});yy-=h+2*s*k});
 return d+P(`M${n(x-14*s)} ${n(yy)} Q${n(x)} ${n(yy-18*s)} ${n(x+14*s)} ${n(yy)}Z`,cols[5%cols.length],' opacity=".9"')};
// 彩色磁磚牆（浴室、洗手台）：o={a,b,line,band:[c...],band2}
const tileC32=(W,H,fy,s,o)=>{const g=uid('tc');let d=`<defs>${lg(g,[[0,o.a],[1,o.b]])}</defs>`+R(-400,-10,W+800,fy+10,`url(#${g})`);const t=26*s,r=rng(o.seed||5);
 for(let y=fy-t;y>-10;y-=t)for(let x=-400;x<W+400;x+=t)if(r()<.07)d+=R(x+1,y+1,t-2,t-2,(o.acc||RB32)[(r()*6)|0],2*s,' opacity=".35"');
 for(let y=fy;y>-10;y-=t)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,'#FFFFFF',1.4*s,' opacity=".9"');for(let x=-400;x<W+400;x+=t)d+=SL(`M${n(x)} -10 V${n(fy)}`,'#FFFFFF',1.4*s,' opacity=".9"');
 const by=fy-78*s,bc=o.band||RB32;for(let x=-400,i=0;x<W+400;x+=t,i++)d+=R(x,by,t,t,bc[i%bc.length])+(i%2?P(star5(x+t/2,by+t/2,5*s),'#FFFFFF',' opacity=".85"'):C(x+t/2,by+t/2,4*s,'#FFFFFF',' opacity=".8"'));
 return d+R(-400,by-3*s,W+800,3*s,'#FFFFFF')+R(-400,by+t,W+800,3*s,'#FFFFFF')+R(-400,fy-6*s,W+800,6*s,o.line||'#9ACDE0')};
// 彩色地磚（有透視、隔幾格一塊彩色）
const floorC32=(W,H,fy,s,o)=>{const g=uid('fc');let d=`<defs>${lg(g,[[0,o.a],[1,o.b]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);const vx=W/2,vy=fy-H*.9,N=24,M=7,cols=o.acc||RB32;
 const X0=(i,y)=>{const xb=-400+(W+800)*i/N;return vx+(xb-vx)*((y-vy)/(H+10-vy))};const Yk=k=>fy+(H-fy)*(k/M)*(k/M)*1.1;
 for(let k=0;k<M;k++)for(let i=0;i<N;i++)if((i+k)%o.every===0){const y0=Yk(k),y1=Math.min(H+10,Yk(k+1));d+=P(`M${n(X0(i,y0))} ${n(y0)} L${n(X0(i+1,y0))} ${n(y0)} L${n(X0(i+1,y1))} ${n(y1)} L${n(X0(i,y1))} ${n(y1)}Z`,cols[(i*2+k)%cols.length],' opacity=".4"')}
 for(let i=0;i<=N;i++)d+=SL(`M${n(X0(i,fy))} ${n(fy)} L${n(X0(i,H+10))} ${n(H+10)}`,'#FFFFFF',1.2*s,' opacity=".9"');for(let k=1;k<M;k++)d+=SL(`M-400 ${n(Yk(k))} H${n(W+400)}`,'#FFFFFF',1.2*s,' opacity=".9"');return d};

/* ---- e_scenes32：第 66～70 章主場景（BG66[key](W,H) → SVG 內容；左右各多畫 400；H>W 直放重排；上中留題目卡、中間答案卡、右下主角；沒有文字、沒有英文字母）
 *   check66 健康檢查室（幼兒園教室佈置出來的小角落，不是醫院）、gym67 律動教室、snack68 點心餐桌、bath69 家裡浴室、night70 主角房間晚上。
 *   標準照 3.1 升級後：遠景（窗外山、房子、樹）＋中景（家具、道具、小朋友）＋前景框景（只放左右角落）、窗光光束、會動的小生命；不加暗紗、不畫血、不畫解剖圖、不畫針筒。 ---- */
const SCN32_NAME={check66:'健康檢查室',gym67:'律動教室',snack68:'點心餐桌',bath69:'家裡浴室',night70:'主角的房間（晚上）'};
const KM=(x,y,k,kind,o)=>NK?'<g class="b32k0"></g>':kidM(x,y,k,kind,o||{});   // 空的 b32k0：升級工具（n32e5）要知道「角色層」在哪
// 玩偶一律畫全身坐著（頭、身體、手、腳都看得到；家長最怕只露一顆頭）：屁股在 (0,0)，約 50 高。bear 小熊、bunny 小兔
const plushT=(x,y,s,kind,c,c2,tie='#FF8FB8',nosh)=>{if(NK)return '';const g=uid('pt'),b=kind==='bunny';const dc=dk(c,.12);
 return T(x,y,s,`<defs>${rg(g,[[0,lt(c,.45)],[.65,c],[1,dc]],.4,.32,.75)}</defs>`+(nosh?'':shd(0,1,20,3.4,.18))+
  (b?[[-5.6,-9],[5.6,9]].map(([a,r])=>E(a,-54,4,12,`url(#${g})`,` transform="rotate(${r} ${a} -46)"`)+E(a,-53,1.9,8.4,c2,` transform="rotate(${r} ${a} -46)"`)).join(''):[-10,10].map(a=>C(a,-44,5.6,`url(#${g})`)+C(a,-43.6,3,c2)).join(''))+
  E(0,-14,13.4,13.6,`url(#${g})`)+E(0,-12,8.4,8.8,c2)+[[-1],[1]].map(([d])=>E(d*13,-17,4.6,8.2,`url(#${g})`,` transform="rotate(${d*-30} ${d*13} -17)"`)+E(d*11,-4.6,8,5.8,`url(#${g})`)+E(d*13.4,-4.6,4.2,4.2,c2)).join('')+
  E(0,-34,14,12.4,`url(#${g})`)+E(0,-29.8,6,4.4,c2)+E(0,-31.8,2,1.4,'#8A5A4A')+SL('M-2.8 -28.8 Q-1.4 -27 0 -28.8 Q1.4 -27 2.8 -28.8','#8A5A4A',1)+eye(-5.4,-35.4,1.7,2.1)+eye(5.4,-35.4,1.7,2.1)+cheek(-9.4,-30.8,2.4,.6)+cheek(9.4,-30.8,2.4,.6)+
  P('M0 -22 L-7 -26 V-18Z M0 -22 L7 -26 V-18Z',tie)+C(0,-22,2,dk(tie,.12))+hi(-5,-42,4,1.8,.5,-14))};
// 籃子：跟木地板分得開的顏色、有邊、有編織紋；上面的東西先畫（在籃子裡面）
const basketS=(x,y,s,c,inner)=>T(x,y,s,shd(0,1,29,4.4,.2)+inner+P('M-23 0 Q-27 -10 -27 -20 H27 Q27 -10 23 0 Q0 3 -23 0Z',c)+[-14,-7].map(b=>SL(`M${-25.6-b*.12} ${b} Q0 ${b+3} ${25.6+b*.12} ${b}`,dk(c,.18),1.4)).join('')+[-16,-5.5,5.5,16].map(a=>SL(`M${a} -18 L${n(a*.86)} -1`,'#FFFFFF',1.4,' opacity=".45"')).join('')+R(-30,-24.5,60,7,dk(c,.16),3.5)+R(-28,-23.6,56,2.4,'#FFFFFF',1.2,' opacity=".45"'));
// 窗外（白天：秋天的樹、遠山、房子、小鳥；晚上：月亮、星星、亮燈的房子、螢火蟲）
function winView32(x,y,s,w,h,o={}){const g=uid('wv'),cp=uid('wc');const nt=!!o.night;
 let d=`<defs>${lg(g,nt?[[0,'#2E3A8E'],[.6,'#5A5EB8'],[1,'#8E86D8']]:[[0,'#8FD0F6'],[.7,'#CDEBFB'],[1,'#F4FBFF']])}<clipPath id="${cp}"><rect x="${n(-w/2)}" y="${n(-h)}" width="${n(w)}" height="${n(h)}" rx="2"/></clipPath></defs>`;
 d+=R(-w/2-7,-h-7,w+14,h+14,'#FFFFFF',5)+R(-w/2-7,-4,w+14,9,'#F2ECF8',3);
 let v=R(-w/2,-h,w,h,`url(#${g})`);
 if(nt){v+=`<g class="a32xglow">${C(w*.26,-h*.72,22,'#FFF6C8',' opacity=".25"')}</g>`+P(`M${n(w*.26)} ${n(-h*.86)} a14 14 0 1 0 10 22 a10.6 10.6 0 1 1 -10 -22z`,'#FFF2B0');
  const r=rng(o.seed||7);for(let i=0;i<9;i++)v+=`<g class="rd4tw" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2+r()*2).toFixed(1)}s">${P(star5(-w/2+r()*w,-h+r()*h*.55,1.6+r()*1.8),'#FFFFFF')}</g>`;
  v+=P(`M${-w/2} ${-h*.26} Q${-w*.2} ${-h*.4} ${w*.05} ${-h*.3} Q${w*.3} ${-h*.42} ${w/2} ${-h*.3} V0 H${-w/2}Z`,'#4A4C9E',' opacity=".8"');
  [[-.4,.26,.2],[-.12,.32,.16],[.14,.24,.18],[.34,.3,.14]].forEach(([a,b,c],i)=>{v+=R(a*w,-h*b,c*w,h*b,'#5C5AAE')+P(`M${n(a*w-3)} ${n(-h*b)} L${n(a*w+c*w/2)} ${n(-h*b-12)} L${n(a*w+c*w+3)} ${n(-h*b)}Z`,'#4E4CA0')+R(a*w+c*w*.3,-h*b+8,c*w*.36,8,'#FFE89A',1,' opacity=".9"')});
  v+=[[-.3,-.42],[.18,-.5],[.36,-.2]].map(([a,b],i)=>`<g class="rd4fl" style="animation-delay:-${i*1.6}s">${C(a*w,b*h,1.8,'#FFF29A')+C(a*w,b*h,4.4,'#FFF29A',' opacity=".3"')}</g>`).join('')}
 else{v+=C(w*.3,-h*.76,11,'#FFF4C8')+`<g class="rd4dr" style="animation-duration:34s">${cloud(-w*.16,-h*.66,.34)}</g><g class="rd4dr" style="animation-duration:46s;animation-delay:-10s">${cloud(w*.3,-h*.5,.24,'#FFFFFF',.9)}</g>`;
  v+=P(`M${-w/2} ${-h*.32} Q${-w*.28} ${-h*.52} ${-w*.06} ${-h*.38} Q${w*.14} ${-h*.56} ${w*.34} ${-h*.4} L${w/2} ${-h*.44} V0 H${-w/2}Z`,'#C6D8EE',' opacity=".8"');
  [[-.44,.24,.16,'#FFE0C0','#F28A6A'],[-.22,.3,.13,'#FFF2D8','#7EA8E8'],[.12,.22,.15,'#FFE8EE','#F2A0B8'],[.32,.28,.13,'#F2F8E0','#8EC87A']].forEach(([a,b,c,wc,rc])=>{v+=R(a*w,-h*b,c*w,h*b,wc,1)+P(`M${n(a*w-2)} ${n(-h*b)} L${n(a*w+c*w/2)} ${n(-h*b-10)} L${n(a*w+c*w+2)} ${n(-h*b)}Z`,rc)+R(a*w+c*w*.32,-h*b+6,c*w*.34,7,'#BFE6FA',1)});
  v+=`<g class="rd4dr" style="animation-duration:26s">${bird(-w*.1,-h*.8,1.1)+bird(-w*.02,-h*.74,.9)}</g>`;
  const tr=(tx,ty,k,c1,c2)=>T(tx,ty,k,R(-2.4,-18,4.8,18,'#A8744A',2)+C(0,-30,16,c1)+C(-10,-24,10,c2)+C(9,-24,10,lt(c1,.1))+hi(-5,-38,5,2,.35));
  v+=tr(-w*.36,0,1,'#FFB84A','#FF9A4A')+tr(w*.06,2,.8,'#F2C85A','#E8A040')+tr(w*.38,0,1.1,'#FF9A6A','#F28A4A')+`<g class="a31xleaf">${E(-w*.2,-h*.5,2.6,1.6,'#FFB84A')}</g><g class="a31xleaf" style="animation-delay:-4s">${E(w*.2,-h*.6,2.6,1.6,'#FF9A4A')}</g>`}
 d+=`<g clip-path="url(#${cp})">${v}</g>`+SL(`M0 ${-h} V0 M${-w/2} ${-h/2} H${w/2}`,'#FFFFFF',4)+R(-w/2,-h,w,h,'none',2,' stroke="#E8E0F2" stroke-width="1.4"')+hi(-w*.3,-h*.8,w*.08,h*.04,.35,-30);
 return T(x,y,s,d)}
// 長頸鹿身高尺（彩色一格一格、刻度線，沒有數字）
const giraffeChart=(x,y,s,h=200)=>{const cols=['#FF9AA8','#FFB878','#FFE07A','#9ADE8A','#7EC6F0','#B8A4F4'];let d=shd(0,2,30,4)+R(-20,-h,40,h,'#FFF6E0',8)+R(-20,-h,40,h,'none',8,' stroke="#F2D8A8" stroke-width="2"');
 const k=6,sh=(h-40)/k;for(let i=0;i<k;i++)d+=R(-14,-sh*(i+1),12,sh-2,cols[i],3);
 for(let t=0;t<=(h-40);t+=10)d+=R(2,-t-1,t%50?7:12,1.6,'#C8A878',.6);
 d+=E(-6,-h+8,9,11,'#FFD670')+[[-12,-h+4],[-2,-h+12],[-8,-h+16]].map(([a,b])=>E(a,b,2.6,2,'#E89A4A')).join('')+T(-2,-h-8,1,E(0,0,12,9,'#FFD670')+SL('M-5 -8 v-6 M5 -8 v-6','#C8904A',2)+C(-5,-14.4,2,'#9A6A42')+C(5,-14.4,2,'#9A6A42')+eye(-4,-1,1.6,2)+eye(4,-1,1.6,2)+cheek(-8,3,2,.6)+cheek(8,3,2,.6)+smile(0,4,2.4,1.6,'#8A4A3A',1)+E(0,6,6,3,'#FFE8A8'));
 return T(x,y,s,d)};
// 視力表（大小不同的「缺一角的圓圈」，不是字母）＋小指示棒
const eyeChart=(x,y,s)=>{let d=shd(0,4,34,3)+R(-34,-120,68,120,'#FFFFFF',5)+R(-34,-120,68,10,'#BFE6D4',5)+R(-30,-104,60,100,'none',3,' stroke="#E8F2EC" stroke-width="1.4"');
 const ring=(cx,cy,r,rot)=>`<g transform="rotate(${rot} ${n(cx)} ${n(cy)})">${C(cx,cy,r,'none',` stroke="#5A6A8A" stroke-width="${n(r*.42)}"`)+R(cx+r*.5,cy-r*.22,r*.9,r*.44,'#FFFFFF')}</g>`;
 d+=ring(0,-86,9,0)+ring(-10,-62,6,90)+ring(10,-62,6,270)+[-15,0,15].map((a,i)=>ring(a,-42,4,[180,0,90][i])).join('')+[-18,-6,6,18].map((a,i)=>ring(a,-24,2.8,[90,180,270,0][i])).join('');
 return T(x,y,s,d+SL('M30 -10 L52 30','#C8925A',2.4)+C(30,-10,2,'#FF9AB8'))};
// 摺疊屏風（三片，粉彩點點）
const screen3=(x,y,s)=>{let d=shd(0,2,74,5);[['#FFA8C4',-72,-6],['#8ED4F8',-24,0],['#FFD970',24,6]].forEach(([c,a,sk])=>{d+=P(`M${a} 0 V-112 Q${a+24} -${118+sk} ${a+48} -112 V0Z`,c)+R(a+2,-4,44,4,dk(c,.08),1);const r=rng(a+99);for(let i=0;i<9;i++)d+=C(a+8+r()*32,-100+r()*90,2.4,'#FFFFFF',' opacity=".75"')});
 d+=[-72,-24,24,72].map(a=>R(a-2,-114,4,114,'#E8D8F0',2)).join('');return T(x,y,s,d)};
// 體重計（圓圓的，指針會輕輕晃）
const scaleToy=(x,y,s)=>T(x,y,s,shd(0,2,26,4)+R(-24,-14,48,14,'#B8E4D8',7)+R(-22,-16,44,6,'#DDF4EC',4)+E(-10,-7,5,2,'#FFFFFF',' opacity=".6"')+E(10,-7,5,2,'#FFFFFF',' opacity=".6"')+R(-9,-34,18,18,'#FFFFFF',9)+C(0,-25,6.6,'#FFF6E0')+`<g class="a32xknee" style="transform-origin:0px -25px">${SL('M0 -25 L0 -30.6','#FF7A8A',1.4)}</g>`+C(0,-25,1.2,'#5A6A8A'));
// 小桌子：一疊身體小博士筆記、印台和印章、筆筒、小盆栽
const deskNotes=(x,y,s)=>T(x,y,s,shd(0,2,52,5)+R(-50,-46,100,8,'#F2C890',3)+R(-46,-38,6,38,'#D8A868')+R(40,-38,6,38,'#D8A868')+R(-46,-14,92,3,'#D8A868')+
 [0,1,2].map(i=>R(-38+i*1.6,-56-i*5,26,6,['#5CC4B0','#7EC6F0','#FF9AB8'][i],1.6)+R(-30+i*1.6,-55-i*5,10,1.6,'#FFFFFF',.6,' opacity=".8"')).join('')+P(star5(-24,-71,2.6),'#FFCB4D')+
 R(-2,-54,18,8,'#E86A90',2)+R(0,-53,14,5,'#FF9AB8',1.4)+T(26,-46,1,C(0,-14,3.4,'#C8925A')+R(-1.4,-11,2.8,5,'#B07E4A',1)+R(-5,-6,10,6,'#FF8FB0',1.6))+
 R(34,-62,10,16,'#B8A4F4',2)+R(35,-72,2,12,'#FFCB4D',1)+R(38,-70,2,10,'#7EC6F0',1)+R(41,-73,2,13,'#FF8A80',1));
// 小朋友的畫（三張，用夾子掛在繩子上）
const drawingsLine=(x1,x2,y,s)=>{let d=SL(`M${n(x1)} ${n(y)} Q${n((x1+x2)/2)} ${n(y+10*s)} ${n(x2)} ${n(y)}`,'#C8B8D8',1.2*s);const k=3;for(let i=0;i<k;i++){const t=(i+.5)/k,px=x1+(x2-x1)*t,py=y+10*s*4*t*(1-t);
 d+=`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:${(4+i).toFixed(1)}s">${T(px,py,s,R(-12,0,24,20,'#FFFFFF',1.4)+[()=>C(0,10,5,'#FFCB4D')+SL('M-7 17 H7','#8ED27A',2),()=>P(heartP(0,10,6),'#FF9AB8'),()=>E(-3,10,4,5,'#7EC6F0')+E(4,9,3,4,'#B8A4F4')][i]()+R(-2,-3,4,5,'#FFB84A',1))}</g>`}return d};
// 五種感覺海報（眼睛、耳朵、鼻子、嘴巴、手；只有圖）
const senseIcon=(k,x,y,r)=>{let d=C(x,y,r,['#E0F2FF','#FFE6EE','#FFF2D0','#FFE0E0','#E6F8E0'][k]);
 if(k===0)d+=E(x,y,r*.62,r*.36,'#FFFFFF')+C(x,y,r*.28,'#5A6AA8')+C(x+r*.08,y-r*.08,r*.09,'#FFFFFF');
 else if(k===1)d+=P(`M${n(x-r*.2)} ${n(y+r*.5)} Q${n(x-r*.55)} ${n(y-r*.1)} ${n(x-r*.1)} ${n(y-r*.55)} Q${n(x+r*.5)} ${n(y-r*.6)} ${n(x+r*.4)} ${n(y)} Q${n(x+r*.3)} ${n(y+r*.3)} ${n(x+r*.05)} ${n(y+r*.4)}Z`,'#FFC8B4')+SL(`M${n(x-r*.05)} ${n(y-r*.25)} q${n(r*.25)} 0 ${n(r*.2)} ${n(r*.3)}`,'#E89A8A',r*.1);
 else if(k===2)d+=P(`M${n(x)} ${n(y-r*.5)} Q${n(x+r*.12)} ${n(y+r*.1)} ${n(x+r*.36)} ${n(y+r*.3)} Q${n(x)} ${n(y+r*.55)} ${n(x-r*.36)} ${n(y+r*.3)} Q${n(x-r*.12)} ${n(y+r*.1)} ${n(x)} ${n(y-r*.5)}Z`,'#FFC8A8')+C(x-r*.14,y+r*.3,r*.08,'#C88A7A')+C(x+r*.14,y+r*.3,r*.08,'#C88A7A');
 else if(k===3)d+=P(`M${n(x-r*.5)} ${n(y-r*.05)} Q${n(x)} ${n(y-r*.25)} ${n(x+r*.5)} ${n(y-r*.05)} Q${n(x)} ${n(y+r*.6)} ${n(x-r*.5)} ${n(y-r*.05)}Z`,'#FF8FA0')+E(x,y+r*.2,r*.2,r*.1,'#FFC0C8');
 else d+=E(x,y+r*.15,r*.3,r*.34,'#FFD8C4')+[-.3,-.1,.1,.3].map((a,i)=>R(x+a*r-r*.08,y-r*.55,r*.16,r*.5,'#FFD8C4',r*.08)).join('')+R(x+r*.25,y-r*.05,r*.4,r*.16,'#FFD8C4',r*.08,` transform="rotate(-35 ${n(x+r*.3)} ${n(y)})"`);
 return d};
const sensePoster=(x,y,s)=>T(x,y,s,R(-74,-34,148,50,'#FFFFFF',8)+R(-74,-34,148,10,'#FFE2A8',8)+[0,1,2,3,4].map(i=>senseIcon(i,-56+i*28,-6,11)).join('')+R(-44,10,88,2.4,'#E8E0F2',1));
const SCN32={
 /* 66 健康檢查室：幼兒園教室的一角佈置成健康檢查站——長頸鹿身高尺、圓圈視力表、屏風、體重計、蓋章的小桌子；小朋友排隊 */
 check66:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#C4EBFB',b:'#A6DCF4',pat:'dots',w1:'#6FD0B4',rail:'#FFF2C0',wd:1})+planks(W,H,fy,s,'#F4C584','#DEA462',662);
  const wx=X(.84,.8),wy=fy-64*s,ww=Pp?110:136,wh=Pp?120:112;
  d+=winView32(wx,wy,s,ww,wh)+curtains(wx,wy,s,ww,wh,'#FFD2A8')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx-(Pp?40:30)*s,H],[wx-(Pp?240:330)*s,H]],.07)+dustSpk(wx-230*s,wy-40*s,220*s,H-wy,s,663,9)+sparrow(wx-ww*.3*s,wy+2*s,s*1.2,1.2);
  d+=flagsTop(W,H,s)+drawingsLine(X(.54,.36),X(.7,.66),fy-150*s,s)+sensePoster(X(.36,.5),fy-112*s,s*(Pp?.7:.9))+(Pp?'':wallClock(X(.47),fy-150*s,s*1.1,9,0));
  d+=(Pp?'':giraffeChart(X(W>H*2.2?.05:.08),fy+(W>H*2.2?20:6)*s,s*1.05,W>H*2.2?108:210))+eyeChart(X(.24,.42),fy-56*s,s*(Pp?.8:.95));
  d+=screen3(X(.48,.56),fy+12*s,s*(Pp?.7:.9))+cabinetLow(X(.68,.84),fy+18*s,s*(Pp?.8:1),120,'#FFA88A')+fishBowl(X(.65,.8),fy-26*s,s*1.1)+plantPot(X(.73,.9),fy-24*s,s*1.4,'#7EC6F0');
  d+=deskNotes(X(.6,.3),fy+(Pp?88:62)*s,s*(Pp?.9:1))+scaleToy(X(.34,.66),fy+(Pp?62:44)*s,s*1.1);
  d+=rugC32(X(.24,.3),H*(Pp?.86:.9),s,(Pp?120:190),(Pp?20:26))+[0,1,2,3].map(i=>T(X(.13,.18)+i*56*s,H*(Pp?.86:.9),s,P('M-8 -2 Q-6 -8 0 -6 Q6 -8 8 -2 Q4 2 0 1 Q-4 2 -8 -2Z',RB32[i+1],' opacity=".85"'))).join('');
  const K=Pp?1:1.05;
  d+=(Pp?giraffeChart(X(0,.085),fy+268*s,s*.88,132):KM(X(.1),fy+118*s,s*K,'bunny',{pose:'stand',cl:kidsC[1],skirt:'#FF9AB8'}))+KM(X(.2,.25),fy+(Pp?248:160)*s,s*K,'bear',{pose:'wave',cl:kidsC[0]})+KM(X(.3,.42),fy+(Pp?262:168)*s,s*K,'piglet',{pose:'stand',cl:kidsC[3],skirt:'#FFCB4D'})+KM(X(.4,.59),fy+(Pp?248:172)*s,s*K,'puppy',{pose:'clap',cl:kidsC[4]});
  if(!Pp)d+=tallPlant(X(.02),H+8*s,s*1.3);
  return d},
 gym67:(W,H)=>SCN32x.gym67(W,H),snack68:(W,H)=>SCN32x.snack68(W,H),bath69:(W,H)=>SCN32x.bath69(W,H),night70:(W,H)=>SCN32x.night70(W,H)
};
const SCN32x={};

/* ---- e_scenes32b：第 67～70 章主場景（律動教室、點心餐桌、家裡浴室、晚上的房間） ---- */
// 律動教室的東西：鏡子牆＋扶手、肋木、彩色軟墊、呼拉圈、彩帶棒、小平衡木、球
const mirrorWall=(x1,x2,y1,y2,s)=>{const g=uid('mr');let d=`<defs>${lg(g,[[0,'#DDF0FA'],[.5,'#F2FAFF'],[1,'#CDE6F4']],1,1)}</defs>`+R(x1-6*s,y1-6*s,x2-x1+12*s,y2-y1+12*s,'#E8D8C8',4*s)+R(x1,y1,x2-x1,y2-y1,`url(#${g})`,2*s);
 for(let x=x1+70*s;x<x2;x+=110*s)d+=SL(`M${n(x)} ${n(y1)} V${n(y2)}`,'#FFFFFF',2*s,' opacity=".8"');
 for(let x=x1+20*s;x<x2;x+=110*s)d+=P(`M${n(x)} ${n(y2)} L${n(x+26*s)} ${n(y1)} L${n(x+40*s)} ${n(y1)} L${n(x+14*s)} ${n(y2)}Z`,'#FFFFFF',' opacity=".45"');
 const by=y2-26*s;d+=R(x1-10*s,by,x2-x1+20*s,6*s,'#D8A86E',3*s)+R(x1-10*s,by,x2-x1+20*s,2*s,'#F2D2A2',1*s);for(let x=x1+20*s;x<x2;x+=130*s)d+=R(x-2*s,by,4*s,26*s,'#C8925A',1*s);return d};
const wallBars=(x,y,s,h=170)=>T(x,y,s,shd(0,2,30,4)+R(-28,-h,7,h,'#D8A86E',3)+R(21,-h,7,h,'#D8A86E',3)+Array.from({length:9},(_,i)=>R(-22,-h+14+i*((h-24)/8),44,4.4,i%2?'#F2C890':'#E8B878',2)).join('')+hi(-25,-h+20,1.6,30,.35));
const gymMat=(x,y,s,w,c)=>T(x,y,s,P(`M${-w/2} 0 L${-w/2+12} -26 H${w/2-12} L${w/2} 0Z`,c)+P(`M${-w/2} 0 H${w/2} V6 H${-w/2}Z`,dk(c,.14))+SL(`M${-w/2+16} -13 H${w/2-16}`,'#FFFFFF',1.4,' opacity=".5" stroke-dasharray="4 4"'));
const hoop=(x,y,s,c,rot=0)=>T(x,y,s,`<g transform="rotate(${rot})">${E(0,-24,18,24,'none',` stroke="${dk(c,.12)}" stroke-width="5.6"`)+E(0,-24,18,24,'none',` stroke="${c}" stroke-width="4"`)+SL('M-12 -42 Q-17 -32 -17 -20','#FFFFFF',1.4,' opacity=".6"')}</g>`);
const ballS=(x,y,s,c1,c2,bob)=>`<g${bob?` class="rd4bob" style="animation-duration:${bob}s"`:''}>${T(x,y,s,shd(0,2,11,2)+C(0,-10,10,c1)+P('M-10 -10 Q0 -4 10 -10 Q0 -16 -10 -10Z',c2)+hi(-4,-15,3,1.6,.6))}</g>`;
const ribbonStick=(x,y,s,c)=>T(x,y,s,SL('M0 0 L-8 -40','#C8925A',2.4)+`<g class="a32xlf" style="transform-box:view-box;transform-origin:-8px -40px;animation-duration:2.6s">${SL('M-8 -40 Q8 -56 -2 -66 Q-14 -76 4 -90 Q16 -98 8 -110',c,4)}</g>`);
const beamLow=(x,y,s)=>T(x,y,s,shd(0,2,60,4)+R(-58,-16,116,8,'#F2C890',3)+R(-58,-16,116,3,'#FFE2B8',2)+R(-48,-8,8,8,'#C8925A',1)+R(40,-8,8,8,'#C8925A',1));
const speaker=(x,y,s)=>T(x,y,s,shd(0,1,14,2)+R(-13,-36,26,36,'#8A84C8',4)+C(0,-24,7,'#5A5498')+C(0,-24,3,'#B8B4E8')+C(0,-8,4,'#5A5498'));
// 點心：長桌（格子桌巾）、餐盤、杯子、湯鍋、圖片菜單、飲水機、洗手台
const plateFood=(x,y,s,k)=>T(x,y,s,E(0,0,16,5,'#E8E4F0')+E(0,-1,14,4,'#FFFFFF')+[()=>E(-4,-3,6,3,'#FFFFFF')+E(-4,-3.6,5,2.4,'#F6F2E8')+C(5,-3,2.6,'#6CC46A')+C(8,-2,2,'#5DAA5A'),()=>C(-5,-3,3,'#FF6A5A')+C(0,-3.4,3,'#FFCB4D')+C(5,-3,3,'#8ED27A'),()=>E(-3,-3,5,2.6,'#F6F2E8')+P('M2 -2 Q6 -8 10 -2Z','#FFB84A')+C(-6,-4,1.6,'#FF8A80')][k%3]());
const cupW=(x,y,s,c)=>T(x,y,s,P('M-4 0 L-5 -11 H5 L4 0Z',c,' opacity=".9"')+R(-4.4,-8,8.8,6,'#9AD8F6',1,' opacity=".9"')+hi(-2.4,-8,.8,2.6,.6));
const longTable=(x1,x2,y,s)=>{const g=uid('tc');let d=`<defs><pattern id="${g}" width="${n(16*s)}" height="${n(16*s)}" patternUnits="userSpaceOnUse"><rect width="${n(16*s)}" height="${n(16*s)}" fill="#FFFFFF"/><rect width="${n(8*s)}" height="${n(16*s)}" fill="#FF8A80" opacity=".5"/><rect width="${n(16*s)}" height="${n(8*s)}" fill="#FF8A80" opacity=".5"/></pattern></defs>`;
 d+=E((x1+x2)/2,y+40*s,(x2-x1)/2+16*s,8*s,'#3A2A5A',' opacity=".12"')+R(x1+10*s,y,8*s,40*s,'#C8925A')+R(x2-18*s,y,8*s,40*s,'#C8925A')+P(`M${n(x1-8*s)} ${n(y-14*s)} H${n(x2+8*s)} L${n(x2+14*s)} ${n(y+14*s)} H${n(x1-14*s)}Z`,`url(#${g})`)+R(x1-14*s,y+12*s,x2-x1+28*s,4*s,'#F2B8B0',1);
 return d};
const soupPot=(x,y,s)=>T(x,y,s,shd(0,2,24,3)+R(-26,-20,52,20,'#F2D2A2',3)+R(-22,-4,6,4,'#C8925A')+R(16,-4,6,4,'#C8925A')+R(-14,-40,28,20,'#FF9A8A',6)+E(0,-40,15,4,'#E87A6A')+R(-18,-36,4,4,'#E87A6A',2)+R(14,-36,4,4,'#E87A6A',2)+C(0,-45,2.4,'#FFFFFF')+
 [0,1,2].map(i=>`<g class="rd4up" style="animation-duration:6s;animation-delay:-${i*2}s">${SL(`M${-6+i*6} -48 q-4 -6 0 -12 q4 -6 0 -12`,'#FFFFFF',2.4,' opacity=".8"')}</g>`).join(''));
const menuBoard=(x,y,s)=>T(x,y,s,R(-70,-58,140,82,'#C8925A',6)+R(-64,-52,128,70,'#FFF8EC',4)+[[-40,-30,0],[0,-30,1],[40,-30,2],[-40,2,3],[0,2,4],[40,2,5]].map(([a,b,k])=>C(a,b,12,['#FFE6CC','#E6F8E0','#FFE0E8','#E0F2FF','#FFF2C8','#F0E6FF'][k])+[
 ()=>E(a,b+3,8,4,'#E8E0F2')+E(a,b,7,5,'#FFFFFF'),()=>C(a-3,b-2,4,'#6CC46A')+C(a+3,b-3,4,'#5DAA5A')+R(a-1,b,2,6,'#8ED27A'),()=>C(a,b,6,'#FF6A5A')+SL(`M${a} ${b-6} q2 -3 4 -2`,'#5DAA5A',1.4),
 ()=>R(a-4,b-6,8,12,'#FFFFFF',2)+R(a-4,b-1,8,7,'#9AD8F6',2),()=>E(a,b+2,7,4,'#F6E8C8')+P(`M${a-6} ${b+1} Q${a} ${b-8} ${a+6} ${b+1}Z`,'#FFB84A'),()=>C(a-3,b,3,'#B88AE8')+C(a+2,b-2,3,'#A07AD8')+C(a+1,b+3,3,'#B88AE8')][k]()).join(''));
const dispenser=(x,y,s)=>T(x,y,s,shd(0,2,18,3)+R(-16,-58,32,58,'#E8F4FA',5)+R(-12,-96,24,38,'#BFE6FA',8)+R(-12,-80,24,22,'#7EC6F0',4,' opacity=".7"')+hi(-6,-88,2,6,.6)+R(-6,-44,12,8,'#5AAEE0',2)+R(-2,-36,4,6,'#5AAEE0',1)+`<g class="a32xdrip">${E(0,-28,1.4,2,'#7EC6F0')}</g>`+R(-10,-14,20,4,'#C8D8E8',2));
const sinkWall=(x,y,s)=>T(x,y,s,shd(0,2,26,3)+R(-26,-36,52,10,'#FFFFFF',4)+P('M-24 -26 H24 Q20 -6 0 -4 Q-20 -6 -24 -26Z','#F2F6FA')+R(-3,-56,6,20,'#C8CCDC',2)+R(-3,-56,14,5,'#C8CCDC',2)+R(-6,-4,12,22,'#E8ECF2',2)+
 E(-14,-38,5,3,'#FF9AB8')+hi(-15,-39,2,1,.6)+R(-60,-70,30,4,'#C8925A',2)+[-56,-44].map((a,i)=>R(a,-66,10,24,['#8ED27A','#FFCB4D'][i],2)).join('')+R(30,-96,40,44,'#E8F4FA',6)+R(33,-93,34,38,'#D4ECF8',4)+hi(42,-86,5,8,.5,20));
// 浴室：磁磚牆、浴缸（泡泡、小鴨）、淋浴簾、洗手台和圓鏡、牙刷杯、毛巾架、小窗、踏墊
const tileWall=(W,H,fy,s)=>{const g=uid('tl');let d=`<defs>${lg(g,[[0,'#E6F6FA'],[1,'#D2EEF4']])}</defs>`+R(-400,-10,W+800,fy+10,`url(#${g})`);
 for(let y=fy;y>-10;y-=26*s)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,'#FFFFFF',1.4*s,' opacity=".9"');for(let x=-400;x<W+400;x+=26*s)d+=SL(`M${n(x)} -10 V${n(fy)}`,'#FFFFFF',1.4*s,' opacity=".9"');
 const by=fy-78*s;d+=R(-400,by,W+800,26*s,'#FFE6EE');for(let x=-400,i=0;x<W+400;x+=26*s,i++)d+=i%2?P(star5(x+13*s,by+13*s,5*s),'#FFFFFF',' opacity=".9"'):C(x+13*s,by+13*s,4*s,'#BFE6FA');
 return d+R(-400,fy-6*s,W+800,6*s,'#C8E4EE')};
const floorTiles=(W,H,fy,s)=>{const g=uid('ft');let d=`<defs>${lg(g,[[0,'#F4F0FA'],[1,'#E4DEF0']])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);
 const vx=W/2,vy=fy-H*.9;for(let i=0;i<=24;i++){const xb=-400+(W+800)*i/24;const xt=vx+(xb-vx)*((fy-vy)/(H+10-vy));d+=SL(`M${n(xt)} ${n(fy)} L${n(xb)} ${n(H+10)}`,'#FFFFFF',1.2*s,' opacity=".9"')}
 for(let k=1;k<7;k++){const y=fy+(H-fy)*(k/7)*(k/7)*1.1;d+=SL(`M-400 ${n(y)} H${n(W+400)}`,'#FFFFFF',1.2*s,' opacity=".9"')}return d};
const bubC=(x,y,r,dl=0,rise)=>`<g${rise?` class="a32xbub" style="animation-delay:-${dl}s;animation-duration:${(5+dl%3).toFixed(1)}s"`:''}>${C(x,y,r,'#FFFFFF',' opacity=".85" stroke="#B8E0F2" stroke-width=".8"')+C(x-r*.35,y-r*.35,r*.28,'#FFFFFF')}</g>`;
const duckT=(x,y,s,dl=0)=>`<g class="rd4bob" style="animation-duration:3.2s;animation-delay:-${dl}s">${T(x,y,s,E(0,-6,9,6,'#FFD84A')+C(6,-13,5,'#FFD84A')+P('M10 -13 l5 1 l-5 2z','#FF9A4A')+C(7,-14.4,.9,'#2A1E36')+E(-3,-6,4,2.4,'#FFE88A')+hi(4,-16,1.6,.9,.6))}</g>`;
const bathtub=(x,y,s)=>{let d=shd(0,4,96,6)+[-70,70].map(a=>P(`M${a-6} 0 Q${a} -10 ${a+6} 0Z`,'#C8B8E0')).join('')+P('M-90 -70 H90 Q92 -10 60 -4 H-60 Q-92 -10 -90 -70Z','#FFFFFF')+P('M-84 -66 H84 Q84 -40 70 -30 H-70 Q-84 -40 -84 -66Z','#EAF6FC');
 d+=P('M-84 -62 Q-40 -70 0 -62 Q40 -70 84 -62 V-56 H-84Z','#BFE6FA',' opacity=".9"')+R(-94,-74,188,8,'#F4F0FA',4)+hi(-60,-30,20,4,.4);
 const r=rng(691);let b='';for(let i=0;i<22;i++)b+=bubC(-80+r()*160,-74-r()*14,(3+r()*5),0,false);d+=b;
 d+=duckT(-30,-70,1.3,0)+duckT(36,-72,1,1.4)+[0,1,2,3,4,5].map(i=>bubC(-60+i*24,-90-(i%2)*8,(3+i%3),i*1.1,true)).join('');
 return T(x,y,s,d)};
const showerSet=(x,y,s)=>T(x,y,s,R(-2,-200,4,90,'#C8CCDC',2)+R(-2,-200,30,4,'#C8CCDC',2)+E(30,-194,10,4,'#B8BCD0')+[0,1,2].map(i=>`<g class="a32xdrip" style="animation-delay:-${i}s">${E(24+i*6,-186,1,1.8,'#9AD8F6')}</g>`).join('')+
 R(-120,-226,250,4,'#D8D2E8',2)+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:0% 0%;animation-duration:7s">${P('M-118 -222 Q-110 -150 -120 -80 H-86 Q-80 -150 -90 -222Z','#FFD8E6')+[-112,-104,-96].map(a=>SL(`M${a} -220 Q${a+3} -150 ${a-2} -84`,'#FFFFFF',1.4,' opacity=".6"')).join('')+[[-108,-180],[-100,-130],[-110,-110]].map(([a,b])=>C(a,b,3,'#FFFFFF',' opacity=".8"')).join('')}</g>`);
const roundMirror=(x,y,s)=>T(x,y,s,C(0,0,34,'#F2D8B8')+C(0,0,29,'#DDF2FA')+P('M-18 -14 L-6 -24 L-2 -20 L-14 -10Z','#FFFFFF',' opacity=".7"')+P('M6 14 L16 6 L18 9 L8 17Z','#FFFFFF',' opacity=".5"')+R(-30,-36,60,4,'#E8C8A0',2,' opacity="0"'));
const brushCup=(x,y,s)=>T(x,y,s,R(-6,-12,12,12,'#B8A4F4',3)+R(-4,-26,2.6,16,'#FF9AB8',1.2)+R(-4.6,-30,3.8,5,'#FFFFFF',1)+R(1.4,-24,2.6,14,'#7EC6F0',1.2)+R(.8,-28,3.8,5,'#FFFFFF',1)+hi(-3,-8,1,3,.5));
const pasteTube=(x,y,s)=>T(x,y,s,P('M-12 -2 L8 -5 L10 1 L-12 2Z','#FFFFFF')+R(8,-5,5,6,'#7EC6F0',1)+SL('M-8 -1 H4','#7EC6F0',1.4));
const towelRack=(x,y,s)=>T(x,y,s,R(-40,-2,80,4,'#C8CCDC',2)+C(-40,0,3,'#B8BCD0')+C(40,0,3,'#B8BCD0')+[[-24,'#FFB8CC','#FFFFFF'],[6,'#BFE6FA','#FFFFFF'],[28,'#FFE08A','#FFFFFF']].map(([a,c1,c2],i)=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:${(5+i).toFixed(1)}s">${R(a-12,0,24,58-i*8,c1,3)+R(a-12,40-i*8,24,6,c2,1)+R(a-12,48-i*8,24,3,c2,1)}</g>`).join(''));
const smallWindow=(x,y,s)=>T(x,y,s,R(-34,-30,68,60,'#FFFFFF',5)+R(-28,-24,56,48,'#E4F4FF',3)+SL('M0 -24 V24 M-28 0 H28','#FFFFFF',3)+P('M-28 -24 L-8 -24 L-28 -4Z','#FFFFFF',' opacity=".55"')+R(-38,28,76,6,'#F2ECF8',3)+T(18,28,.9,plantPot(0,0,1.2,'#FF9AB8')));
const bathMat=(x,y,s)=>T(x,y,s,E(0,0,50,12,'#FFC8DA')+E(0,-1,44,9,'#FFDDE8')+[-30,-15,0,15,30].map(a=>C(a,0,2.4,'#FFFFFF',' opacity=".8"')).join(''));
const stoolS=(x,y,s)=>T(x,y,s,shd(0,2,18,3)+R(-18,-24,36,8,'#8ED27A',4)+R(-14,-16,6,16,'#6CB86A',2)+R(8,-16,6,16,'#6CB86A',2));
const basket=(x,y,s)=>T(x,y,s,shd(0,2,22,3)+P('M-20 0 L-24 -36 H24 L20 0Z','#E8C890')+[-28,-20,-12].map(b=>SL(`M-23 ${b} H23`,'#C8A068',1.6)).join('')+P('M-18 -36 Q-10 -46 0 -40 Q10 -48 18 -36Z','#BFE6FA'));
// 晚上的房間：小床（星星被子）、床頭櫃和小夜燈（暖暖的光）、身高尺（亮的格子）、書架、星星吊飾、圓地毯、拖鞋
const bedS=(x,y,s)=>T(x,y,s,shd(0,4,96,6)+R(-96,-96,16,96,'#C8925A',5)+P('M-96 -96 Q-88 -120 -80 -96Z','#C8925A')+P(star5(-88,-78,6),'#FFE08A',' opacity=".9"')+R(-90,-46,182,22,'#E8B878',4)+R(84,-60,10,60,'#C8925A',4)+R(-86,-30,8,30,'#B07E4A')+R(78,-30,8,30,'#B07E4A')+
 E(-58,-56,26,12,'#FFFFFF')+E(-58,-58,22,8,'#F4F0FF')+P('M-34 -64 Q20 -74 88 -60 L88 -40 Q20 -36 -40 -40Z','#9EC2F2')+P('M-34 -64 Q20 -74 88 -60 L88 -54 Q20 -66 -34 -58Z','#BFD8FA')+
 [[-10,-54],[16,-58],[44,-54],[70,-56],[2,-46],[32,-46],[60,-46]].map(([a,b],i)=>P(star5(a,b,i%2?2.6:3.4),'#FFE07A')).join('')+SL('M-38 -41 Q20 -36 88 -42','#FFFFFF',2,' opacity=".7"')+
 plushT(-60,-60,.62,'bunny','#FFB8D0','#FFF2F6','#7EC6F0'));
const nightLamp=(x,y,s)=>{const g=uid('nl');return T(x,y,s,`<defs>${rg(g,[[0,'#FFF2B8',.85],[.45,'#FFE08A',.32],[1,'#FFE08A',0]],.5,.5,.5)}</defs>`+`<g class="a32xglow">${C(0,-70,110,`url(#${g})`)}</g>`+shd(0,2,34,4)+R(-32,-46,64,46,'#C8925A',4)+R(-28,-40,56,16,'#E8B878',3)+C(0,-32,2,'#8A5E3A')+R(-28,-20,56,16,'#E8B878',3)+C(0,-12,2,'#8A5E3A')+
 R(-4,-62,8,16,'#FFFFFF',2)+P('M-18 -62 Q-18 -84 0 -86 Q18 -84 18 -62Z','#FFE6A0')+P('M-18 -62 Q-18 -84 0 -86 Q-8 -78 -10 -62Z','#FFF6D0')+C(-7,-74,2,'#FFFFFF',' opacity=".8"')+C(5,-70,2.4,'#FFD06A',' opacity=".8"')+
 R(10,-54,16,8,'#7EC6F0',2)+R(12,-58,12,4,'#FF9AB8',2)+T(-20,-46,1,C(0,-8,8,'#FFFFFF')+C(0,-8,6,'#F4F0FF')+SL('M0 -8 V-12 M0 -8 L3 -6','#5A5A8A',1)+C(-5,-15,2,'#FF9AB8')+C(5,-15,2,'#FF9AB8')))};
const heightRuler=(x,y,s,lit=3)=>{const cols=['#FF9AA8','#FFB878','#FFE07A','#9ADE8A','#7EC6F0','#B8A4F4'];let d=R(-16,-190,32,190,'#FFF6E0',6)+R(-16,-190,32,190,'none',6,' stroke="#E8D2A8" stroke-width="2"');
 for(let i=0;i<6;i++){const y0=-30*(i+1)-4;const on=i<lit;d+=(on?`<g class="a32xglow" style="animation-delay:-${i*.6}s">${R(-20,y0-2,40,30,cols[i],5,' opacity=".35"')}</g>`:'')+R(-10,y0,20,26,on?cols[i]:'#EDE6F4',4)+(on?P(star5(0,y0+13,5),'#FFFFFF',' opacity=".9"'):'')}
 for(let t=0;t<180;t+=10)d+=R(10,-t-6,t%30?4:6,1.4,'#C8A878',.6);return T(x,y,s,d+T(0,-196,1,[0,1,2,3,4,5,6,7,8,9].map(i=>SL(`M${n(11*Math.cos(i*.628))} ${n(11*Math.sin(i*.628))} L${n(15*Math.cos(i*.628))} ${n(15*Math.sin(i*.628))}`,'#FFC040',2.4)).join('')+C(0,0,9,'#FFD670')+eye(-3,-1,1.2,1.5)+eye(3,-1,1.2,1.5)+smile(0,3,2,1.2,'#8A4A3A',.9)))};
const shelfN=(x,y,s)=>T(x,y,s,shd(0,1,40,3)+R(-40,-110,80,110,'#C8925A',4)+R(-36,-106,72,102,'#E8C8A0',2)+[-72,-38].map(b=>R(-36,b,72,5,'#C8925A')).join('')+
 [[0,'#FF9AB8',30],[8,'#7EC6F0',34],[16,'#FFCB4D',28],[24,'#8ED27A',32]].map(([a,c,h])=>R(a,-72-h,7,h,c,1)).join('')+plushT(-18,-72,.6,'bear','#C8946A','#F2DCC0','#FF8A80',1)+
 R(-30,-36,50,6,'#B8A4F4',2)+R(-28,-30,46,6,'#FF9AB8',2)+C(20,-14,9,'#FFCB4D')+P(star5(20,-14,5),'#FFFFFF'));
const rugStar=(x,y,s)=>T(x,y,s,E(0,0,110,22,'#C8B8F0')+E(0,-1,98,17,'#DCD2F8')+[-60,-30,0,30,60].map((a,i)=>P(star5(a,(i%2)*4-2,5),'#FFF2A8',' opacity=".9"')).join(''));
const slippers=(x,y,s)=>T(x,y,s,E(-8,0,9,4,'#FFC8DA')+E(10,2,9,4,'#FFC8DA')+P('M-15 -1 Q-8 -8 -1 -1Z','#FFFFFF')+P('M3 1 Q10 -6 17 1Z','#FFFFFF')+C(-8,-3,1.6,'#FF9AB8')+C(10,-1,1.6,'#FF9AB8'));
const bottleShelf=(x,y,s)=>T(x,y,s,R(-34,0,68,6,'#FFFFFF',3)+R(-30,6,6,6,'#E0E4F0',1)+R(24,6,6,6,'#E0E4F0',1)+[[-24,'#FF9AB8',22],[-10,'#7EC6F0',28],[4,'#B8E4C8',20],[18,'#FFE08A',24]].map(([a,c,h])=>R(a-5,-h,10,h,c,3)+R(a-3,-h-4,6,5,dk(c,.15),1.4)+hi(a-2,-h+5,1,h*.25,.5)).join('')+E(28,-4,6,4,'#FFE6A0'));
const frameN=(x,y,s,k)=>T(x,y,s,R(-20,-16,40,32,'#E8C090',3)+R(-16,-12,32,24,k?'#2E3A8E':'#DDF0FF',1)+(k?P('M2 -6 a5 5 0 1 0 4 8 a4 4 0 1 1 -4 -8z','#FFF2B0')+P(star5(-8,-4,2),'#FFFFFF')+P(star5(-4,5,1.6),'#FFFFFF'):C(-6,0,5,'#FFCB4D')+P('M-16 12 Q-4 2 6 8 Q12 4 16 8 V12Z','#8ED27A')));
const moonLight=(x,y,s)=>T(x,y,s,`<g class="a32xglow">${C(0,0,26,'#FFF2B8',' opacity=".35"')}</g>`+P('M4 -14 a14 14 0 1 0 10 22 a11 11 0 1 1 -10 -22z','#FFF2B0')+C(-3,2,1.4,'#F2D88A')+C(-6,-4,1,'#F2D88A'));
const toyChest=(x,y,s)=>T(x,y,s,shd(0,2,30,4)+R(-28,-30,56,30,'#8ED2C8',4)+R(-28,-34,56,8,'#6CBEB2',4)+P(star5(0,-16,6),'#FFFFFF')+plushT(-9,-33,.62,'bear','#C8946A','#F2DCC0','#FFCB4D',1)+C(16,-40,6,'#FF9AB8')+hi(14,-42,2,1,.6));
Object.assign(SCN32x,{
 /* 67 律動教室：鏡子牆和扶手、肋木、彩色軟墊、呼拉圈、彩帶、小平衡木；小朋友在伸展 */
 gym67:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#FFD8B4',b:'#FFC796',pat:'stripe',w1:'#6EB6F0',rail:'#FFE27A',wd:1})+planks(W,H,fy,s,'#F6CA88','#E0A864',672);
  const wx=X(.86,.82),wy=fy-64*s,ww=Pp?100:130,wh=Pp?120:118;
  d+=winView32(wx,wy,s,ww,wh,{seed:5})+curtains(wx,wy,s,ww,wh,'#BFE6FA')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx-(Pp?40:20)*s,H],[wx-(Pp?220:320)*s,H]],.07)+dustSpk(wx-220*s,wy-30*s,210*s,H-wy,s,673,8);
  d+=flagsTop(W,H,s)+mirrorWall(X(.18,.08),X(.6,.7),fy-170*s,fy-6*s,s)+mirrorDeco(X(.18,.08),X(.6,.7),fy-170*s,fy-6*s,s)+wallBars(X(.06,.08),fy+4*s,s*(Pp?.9:1.05))+hookRail(X(.685,.9),fy-124*s,s*(Pp?.7:.85));
  d+=hoop(X(.725,.86),fy+6*s,s,'#FF9AB8',-8)+hoop(X(.755,.9),fy+8*s,s*.9,'#8ED27A',6)+speaker(X(.6,.18),fy+10*s,s*1.1)+notesUp(X(.6,.18),fy-40*s,s,5,674)+wallClock(X(.42,.5),fy-196*s,s,10,0);
  d+=gymMat(X(.24,.3),fy+64*s,s,140,'#FF8FB0')+gymMat(X(.46,.68),fy+70*s,s,140,'#5EC2F2')+gymMat(X(.34,.5),fy+124*s,s,150,'#FFD84D')+hopC32(X(.86,.62),fy+(Pp?400:172)*s,s*(Pp?1.1:1.15))+matsC32(X(.9,.86),fy+(Pp?70:36)*s,s*(Pp?.8:.9),3,2,30)+beamLow(X(.62,.4),fy+(Pp?190:126)*s,s*(Pp?.8:1));
  d+=ballS(X(.56,.78),fy+(Pp?120:96)*s,s*1.2,'#FF8A80','#FFFFFF',2.2)+ballS(X(.16,.2),fy+(Pp?330:170)*s,s,'#7EC6F0','#FFFFFF')+ribbonStick(X(.68,.88),fy+(Pp?210:150)*s,s,'#FF8FB8');
  const K=Pp?1:1.05;
  d+=KM(X(.22,.34),fy+(Pp?262:118)*s,s*K,'cat',{pose:'stretch',cl:kidsC[2]})+(Pp?'':KM(X(.44),fy+126*s,s*K,'bunny',{pose:'stretch',cl:kidsC[4],skirt:'#B8A4F4'}))+KM(X(.34,.56),fy+(Pp?248:172)*s,s*K,'puppy',{pose:'wave',cl:kidsC[0]})+KM(X(.1,.14),fy+(Pp?250:178)*s,s*K,'mouse',{pose:'clap',cl:kidsC[3],skirt:'#8ED27A'});
  d+=T(X(.02,.04),H+6*s,s*1.2,shd(0,2,30,4)+P('M-28 0 L-32 -30 H32 L28 0Z','#C8B8E8')+SL('M-30 -14 H30','#B0A0D8',1.6)+C(-14,-34,9,'#FF8A80')+C(4,-36,10,'#FFCB4D')+C(20,-32,8,'#8ED27A')+hi(-16,-38,2.4,1.2,.6));
  return d},
 /* 68 點心餐桌：長桌、格子桌巾、餐盤、水杯，小朋友坐好慢慢吃；圖片菜單、湯鍋冒煙、飲水機、洗手台 */
 snack68:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#FFF0A6',b:'#FFE07E',pat:'dots',w1:'#86D27A',rail:'#FFFFFF',wd:1})+planks(W,H,fy,s,'#F4C584','#DEA462',682);
  const wx=X(.13,.2),wy=fy-64*s,ww=Pp?100:130,wh=Pp?120:112;
  d+=winView32(wx,wy,s,ww,wh,{seed:9})+curtains(wx,wy,s,ww,wh,'#FFE08A')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx+(Pp?200:330)*s,H],[wx+(Pp?40:30)*s,H]],.07)+dustSpk(wx,wy-30*s,240*s,H-wy,s,683,8)+sparrow(wx+ww*.32*s,wy+2*s,s*1.2,.6);
  d+=flagsTop(W,H,s)+menuBoard(X(.38,.5),fy-96*s,s*(Pp?.75:.95))+wallClock(X(.58,.86),fy-150*s,s*1.1,10,0)+sinkWall(X(.9,.84),fy+20*s,s*(Pp?.8:1))+dispenser(X(.76,.6),fy+20*s,s*(Pp?.8:1));
  d+=soupPot(X(.62,.3),fy+(Pp?60:40)*s,s*(Pp?.9:1))+plantPot(X(.27,.06),fy-24*s,s*1.4,'#FF9A6A')+cabinetLow(X(.27,.08),fy+18*s,s*(Pp?.6:.8),90,'#FF9E8A');
  const tx1=X(.12,.04),tx2=X(.62,.9),ty=fy+(Pp?238:116)*s,k0=Pp?48:60,dk0=Pp?72:90;const K=Pp?1:1.05;
  d+=KM(tx1+k0*s,ty-4*s,s*K,'bear',{pose:'sit',cl:kidsC[0]})+KM(tx1+(k0+dk0)*s,ty-4*s,s*K,'piglet',{pose:'sit',cl:kidsC[1],skirt:'#FF9AB8'})+KM(tx1+(k0+dk0*2)*s,ty-4*s,s*K,'chick',{pose:'sit',cl:kidsC[3]})+(Pp?'':KM(tx1+330*s,ty-4*s,s*K,'lamb',{pose:'sit',cl:kidsC[4]}));
  d+=longTable(tx1,tx2,ty,s)+[0,1,2,3].filter(i=>!Pp||i<3).map(i=>plateFood(tx1+k0*s+i*dk0*s,ty-4*s,s*1.1,i)+cupW(tx1+(k0+26)*s+i*dk0*s,ty-4*s,s*1.1,'#FFFFFF')).join('')+T(Pp?tx1+(k0+dk0*1.5+4)*s:(tx1+tx2)/2+10*s,ty-6*s,s,bouquet(0,0,1.2));
  d+=`<g class="a31xbf">${T(X(.24,.3),fy-30*s,s,E(-4,-2,4.4,3.4,'#FFB8D4',' transform="rotate(-25 -4 -2)"')+E(4,-2,4.4,3.4,'#FFB8D4',' transform="rotate(25 4 -2)"')+R(-.6,-6,1.2,8,'#6A4A5A',.6))}</g>`;
  d+=basketS(X(.06,.12),H-8*s,s*1.1,'#7EC6F0',C(-2,-36,7,'#B88AE8')+C(-12,-28,8.4,'#FF6A5A')+C(5,-30,8.4,'#FFCB4D')+C(17,-27,7.4,'#8ED27A')+hi(-14,-32,2.4,1.2,.6)+hi(3,-34,2.4,1.2,.6));
  return d},
 /* 69 家裡浴室：浴缸泡泡和小鴨、淋浴簾、洗手台和圓鏡子、牙刷杯（粉紅、藍）、毛巾架、小窗戶、踏墊 */
 bath69:(W,H,o={})=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.52:.62);const nt=!!o.night;let d=tileC32(W,H,fy,s,{a:'#B2E6F8',b:'#94D6EE',band:['#FF8FB0','#FFD84D','#7ED67A','#5EC2F2','#A98CF2','#FFA552'],seed:69,line:'#8CC8DE'})+floorC32(W,H,fy,s,{a:'#FFF4E2',b:'#F2E2C8',every:3})+bathUpper(W,H,fy,s,X,Pp,nt);
  d+=(nt?smallWindowN(X(.44,.5),fy-170*s,s*(Pp?.8:1))+nightGlow(X(.68,.74),fy-120*s,s):smallWindow(X(.44,.5),fy-170*s,s*(Pp?.8:1))+beam([[X(.44,.5)-28*s,fy-194*s],[X(.44,.5)+28*s,fy-194*s],[X(.44,.5)+120*s,H],[X(.44,.5)-60*s,H]],.07));
  d+=showerSet(X(.2,.26),fy+4*s,s*(Pp?.8:1.15))+bathtub(X(.2,.3),fy+(Pp?70:74)*s,s*(Pp?.8:1.3))+bottleShelf(X(.06,.1),fy-60*s,s*(Pp?.8:1.1));
  d+=roundMirror(X(.68,.74),fy-120*s,s*(Pp?.8:1.3))+T(X(.68,.74),fy+(Pp?20:22)*s,s*(Pp?.85:1.3),shd(0,2,30,3)+R(-30,-50,60,10,'#FFFFFF',4)+P('M-28 -40 H28 Q24 -18 0 -16 Q-24 -18 -28 -40Z','#F2F6FA')+R(-7,-16,14,16,'#E8ECF2',2)+R(-3,-66,6,16,'#C8CCDC',2)+R(-3,-66,14,4,'#C8CCDC',2)+`<g class="a32xdrip">${E(9,-58,1.2,1.8,'#9AD8F6')}</g>`)+
   brushCup(X(.68,.74)-26*s,fy-42*s,s*1.4)+pasteTube(X(.68,.74)+22*s,fy-42*s,s*1.3)+E(X(.68,.74)+36*s,fy-44*s,7,4,'#FFE6A0');
  d+=towelRack(X(.9,.9),fy-130*s,s*(Pp?.8:1.25))+basket(X(.84,.9),fy+28*s,s*(Pp?.8:1.1));
  d+=bathMat(X(.44,.5),fy+(Pp?190:118)*s,s*(Pp?.8:1.4))+T(X(.66,.7),fy+(Pp?220:150)*s,s*1.2,`<g class="rd4bob" style="animation-duration:4s">${P('M-16 0 H16 Q12 8 0 8 Q-12 8 -16 0Z','#FF9A6A')+R(-1,-20,2,20,'#C8925A')+P('M1 -20 L14 -6 H1Z','#FFFFFF')}</g>`)+stoolS(X(.54,.62),fy+(Pp?130:70)*s,s*(Pp?.9:1.4))+T(X(.54,.62),fy+(Pp?104:38)*s,s*1.3,`<g class="a32xswim">${E(0,0,7,4,'#FF9A6A')+P('M6 0 l6 -4 v8z','#FF9A6A')+C(-3,-1,1,'#2A1E36')}</g>`);
  d+=[0,1,2,3].map(i=>bubC(X(.3,.4)+(i-1.5)*40*s,fy-120*s+(i%2)*16*s,(4+i)*s,i*1.3,true)).join('');
  d+=T(X(.055,.1),H-8*s,s*1.1,shd(0,1,25,4,.2)+R(-22,-28,44,28,'#FFD9E6',6)+R(-24,-31,48,8,'#FF9AB8',4)+P(star5(0,-11,6),'#FFFFFF')+duckT(0,-30,1.2,0));
  return d},
 /* 70 主角的房間（晚上）：窗外月亮星星、小夜燈暖暖亮著、星星被子的小床、身高尺、書架、星星吊飾；不加暗紗，房間是溫暖的藍紫色 */
 night70:(W,H,o={})=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.52:.62);const day=!!o.day;let d=day?wallC32(W,H,fy,s,{a:'#FFE6A0',b:'#FFD682',pat:'star',w1:'#FF9EB4',rail:'#FFFFFF',wd:1})+planks(W,H,fy,s,'#F2C486','#DCA462',704):wallC32(W,H,fy,s,{a:'#8C88E0',b:'#A49CEC',pat:'star',pc:['#FFE08A','#FFB8D8','#9FE8FF','#B8F0A8'],w1:'#6C64C8',w2:'#8279D6',rail:'#FFE08A',wd:1})+planks(W,H,fy,s,'#E6B88E','#C8946C',702);
  d+=R(-400,-10,W+800,H+20,'#FFFFFF',0,' opacity="0"');
  const wx=X(.42,.5),wy=fy-74*s,ww=Pp?110:140,wh=Pp?120:118;
  d+=day?winView32(wx,wy,s,ww,wh,{seed:3})+curtains(wx,wy,s,ww,wh,'#FFD2E2')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx+(Pp?120:200)*s,H],[wx-(Pp?60:80)*s,H]],.1,'#FFF6C8')+dustSpk(wx-80*s,wy,240*s,H-wy,s,707,9):winView32(wx,wy,s,ww,wh,{night:1,seed:3})+curtains(wx,wy,s,ww,wh,'#D8C8F8');
  d+=stringLights(-200,H*.07,X(.3,.4),H*.1,22*s,s,9)+stringLights(X(.56,.62),H*.1,W+200,H*.07,22*s,s,9)+starMobile(X(.16,.16),0,s,5,705)+heightRuler(X(NK?.69:.775,NK?.8:.88),fy-2*s,s*(Pp?.8:W>H*2.2?.6:1.02),day?5:4)+shelfN(X(.875,.7),fy+10*s,s*(Pp?.8:1.25))+frameN(X(.12,.2),fy-150*s,s,0)+frameN(X(.24,.3),fy-128*s,s*.8,1);
  d+=bedS(X(.17,.26),fy+(Pp?208:96)*s,s*(Pp?.8:1.25))+(day?dayTable(X(.37,.6),fy+(Pp?54:44)*s,s*(Pp?.8:1.05)):nightLamp(X(.37,.6),fy+(Pp?54:44)*s,s*(Pp?.8:1.05)))+(NK?'':toyChest(X(.765,.84),fy+(Pp?190:72)*s,s));
  d+=plushT(X(.265,.36),fy+(Pp?162:34)*s,s*(Pp?.5:.72),'bear','#F2B87A','#FFF0DC','#8ED27A');
  d+=rugC32(X(.5,.42),fy+(Pp?262:132)*s,s*(Pp?.8:1.2),110,22,RB32,day?1:.85)+P(star5(X(.5,.42),fy+(Pp?262:132)*s,6*s),'#FFE08A')+slippers(X(.34,.6),fy+(Pp?214:110)*s,s*1.3)+T(X(.56,.34),fy+(Pp?256:120)*s,s,cushion(0,0,1.4,'#FF8FB8'))+T(X(.6,.44),fy+(Pp?266:128)*s,s,cushion(0,0,1.2,'#5EC2F2'));
  const r=rng(706);if(!day)for(let i=0;i<10;i++)d+=`<g class="rd4tw" style="animation-delay:-${(r()*3).toFixed(1)}s">${P(star5(-300+r()*(W+600),r()*(fy-90*s),(2+r()*2)*s),'#FFF6C8',' opacity=".7"')}</g>`;
  d+=plushT(X(.085,.13),H-12*s,s*(Pp?1.15:1.35),'bear','#FFF4E8','#FFD9C4','#FF8FB8');
  return d}
});
// 鏡子上的倒影（淡淡的軟墊、窗光）和小朋友貼的星星、愛心貼紙；鏡子旁邊的掛勾（毛巾、水壺、小外套）
const mirrorDeco=(x1,x2,y1,y2,s)=>{let d='';const w=x2-x1,h=y2-y1;
 d+=R(x1+w*.08,y2-h*.3,w*.26,h*.14,'#FFC8DA',3*s,' opacity=".35"')+R(x1+w*.42,y2-h*.32,w*.26,h*.14,'#C8E6FA',3*s,' opacity=".4"')+R(x1+w*.74,y1+h*.18,w*.16,h*.36,'#FFFFFF',3*s,' opacity=".45"')+E(x1+w*.6,y2-h*.18,w*.05,h*.06,'#FF8A80',' opacity=".3"');
 d+=[[.06,.12,'#FFCB4D',1],[.14,.2,'#FF9AB8',0],[.9,.14,'#8ED27A',1],[.5,.1,'#7EC6F0',0],[.3,.16,'#B8A4F4',1],[.7,.12,'#FF8A80',0]].map(([a,b,c,st])=>st?P(star5(x1+w*a,y1+h*b,7*s),c):P(heartP(x1+w*a,y1+h*b,6*s),c)).join('');
 d+=[.2,.5,.8].map(a=>T(x1+w*a,y2-28*s,s,P('M-6 0 L0 -4 L6 0 L0 4Z','#FF9AB8')+C(0,0,1.6,'#FFFFFF'))).join('');return d};
const hookRail=(x,y,s)=>T(x,y,s,R(-44,-3,88,6,'#C8925A',3)+[-30,-10,10,30].map(a=>SL(`M${a} 3 v6 q0 3 3 3`,'#A87444',1.6)).join('')+
 `<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:5s">${R(-40,10,20,30,'#FFB8CC',3)+R(-40,32,20,3,'#FFFFFF',1)}</g>`+R(-16,12,10,22,'#7EC6F0',3)+R(-15,8,8,5,'#5AA0D8',2)+SL('M-11 8 Q-11 2 -7 2','#5AA0D8',1.2)+
 R(4,12,10,22,'#8ED27A',3)+R(5,8,8,5,'#5FB86A',2)+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:6s">${P('M20 10 H40 L42 40 H18Z','#FFCB4D')+SL('M30 12 V40','#F2B42A',1)+C(27,20,1.2,'#FFFFFF')+C(27,28,1.2,'#FFFFFF')}</g>`);
// 浴室上半部牆：吊掛小盆栽、小魚和泡泡的壁貼、放小鴨和瓶子的小架子、星星吊飾（避開上方題目列和中間答案卡）
const bathUpper=(W,H,fy,s,X,Pp,nt)=>{let d='';
 d+=T(X(.585,.62),0,s,SL('M0 0 V70','#C8B8A8',1.2)+`<g class="rd4sw" style="transform-box:view-box;transform-origin:0px 0px;animation-duration:7s">${P('M-14 70 Q-14 92 0 92 Q14 92 14 70Z','#FFB8CC')+R(-16,66,32,6,'#FF9AB8',3)+[[-14,64,-40],[12,62,40],[0,58,0],[-18,80,-70],[18,80,70]].map(([a,b,r])=>E(a,b,4,10,'#6CC46A',` transform="rotate(${r} ${a} ${b})"`)).join('')}</g>`);
 const fish=(x,y,k,c,dl)=>`<g class="a32xswim" style="animation-delay:-${dl}s">${T(x,y,k,E(0,0,10,6,c)+P('M8 0 l8 -6 v12z',c)+C(-4,-1,1.4,'#3A2A4A')+SL('M-1 -4 q2 4 0 8','#FFFFFF',1,' opacity=".6"'))}</g>`;
 d+=fish(X(.27,.2),fy-178*s,s*1.1,'#FF9A6A',0)+fish(X(.6,.8),fy-170*s,s,'#7EC6F0',3)+fish(X(.78,.62),fy-120*s,s*.9,'#FFCB4D',5)+[[.24,-190],[.36,-130],[.56,-200],[.72,-160],[.84,-200]].map(([a,b],i)=>C(X(a,a),fy+b*s,(4+i%3*2)*s,'#FFFFFF',' opacity=".75" stroke="#B8E0F2" stroke-width=".8"')).join('');
 d+=T(X(.315,.3),fy-(Pp?250:104)*s,s*(Pp?.8:1),R(-40,0,80,6,'#FFFFFF',3)+R(-36,6,6,6,'#E0E4F0',1)+R(30,6,6,6,'#E0E4F0',1)+duckT(-22,0,1,.4)+duckT(-4,0,.8,1.6)+R(12,-20,10,20,'#B8E4C8',3)+R(14,-24,6,5,'#8ED2AE',1.4)+T(30,0,.8,plantPot(0,0,1,'#FFCB4D')));
 if(nt)d+=R(-400,-10,W+800,fy+10,'#5A5AA8',0,' opacity=".06"');
 return d};
const smallWindowN=(x,y,s)=>T(x,y,s,R(-34,-30,68,60,'#FFFFFF',5)+R(-28,-24,56,48,'#4A56B0',3)+P('M8 -18 a8 8 0 1 0 6 12 a6 6 0 1 1 -6 -12z','#FFF2B0')+P(star5(-14,-10,2.4),'#FFFFFF')+P(star5(-6,8,1.8),'#FFFFFF')+SL('M0 -24 V24 M-28 0 H28','#FFFFFF',3)+R(-38,28,76,6,'#F2ECF8',3)+T(18,28,.9,plantPot(0,0,1.2,'#FF9AB8')));
const nightGlow=(x,y,s)=>{const g=uid('ng');return T(x,y,s,`<defs>${rg(g,[[0,'#FFF2B8',.6],[1,'#FFF2B8',0]],.5,.5,.5)}</defs><g class="a32xglow">${C(0,0,90,`url(#${g})`)}</g>`)};
const dayTable=(x,y,s)=>T(x,y,s,shd(0,2,34,4)+R(-32,-46,64,46,'#C8925A',4)+R(-28,-40,56,16,'#E8B878',3)+C(0,-32,2,'#8A5E3A')+R(-28,-20,56,16,'#E8B878',3)+C(0,-12,2,'#8A5E3A')+
 R(-4,-62,8,16,'#FFFFFF',2)+P('M-18 -62 Q-18 -84 0 -86 Q18 -84 18 -62Z','#F2E6C8')+R(-20,-54,22,6,'#FFB8CC',2)+R(-18,-60,18,6,'#7EC6F0',2)+T(18,-46,1,R(-6,-14,12,14,'#FFFFFF',2)+R(-4,-12,8,6,'#FFE08A',1)+P(star5(0,-20,3),'#FFCB4D')));
SCN32x.bathN69=(W,H)=>SCN32x.bath69(W,H,{night:1});SCN32x.morning70=(W,H)=>SCN32x.night70(W,H,{day:1});

/* ---- e_scenes32c：第 66～70 章其他場景（每章 3～4 張；直放另外構圖）
 *   sense66 感覺探索角、gate66／gate68 幼兒園門口（早上／放學）、field67 操場、sunny67 曬太陽喝牛奶的小陽台、slide68 食物滑水道（身體裡的繪本樂園：嘴巴→食道→胃→小腸→大腸，沒有真實器官）、
 *   wash68 洗手台、class69 星星班教室、cert70 季完結頒獎（教室佈置）、bathN69 晚上的浴室、morning70 早晨的房間（身高尺）。 ---- */
Object.assign(SCN32_NAME,{sense66:'感覺探索角',gate66:'幼兒園門口（早上）',field67:'操場',sunny67:'小陽台喝牛奶',slide68:'食物滑水道',wash68:'洗手台',gate68:'幼兒園門口（放學）',class69:'星星班教室',bathN69:'晚上的浴室',morning70:'早晨的房間（身高尺）',cert70:'頒獎狀（星星班）'});
// ---- 小東西 ----
const mysteryBox=(x,y,s)=>T(x,y,s,shd(0,2,30,4)+R(-28,-44,56,44,'#FFB8CC',6)+R(-28,-44,56,10,'#FF9AB8',5)+C(0,-22,11,'#7A4A6A')+P('M-11 -22 Q-4 -10 0 -22 Q4 -10 11 -22 Q11 -34 0 -33 Q-11 -34 -11 -22Z','#C8A8E8',' opacity=".9"')+
 [[-20,-36],[20,-36],[-20,-8],[20,-8]].map(([a,b])=>P(star5(a,b,3),'#FFFFFF',' opacity=".85"')).join('')+P('M-8 -50 Q0 -60 8 -50','none',' stroke="#FFE08A" stroke-width="3"')+P('M0 -46 L-10 -54 L-10 -42Z M0 -46 L10 -54 L10 -42Z','#FFE08A'));
const blindfold=(x,y,s)=>T(x,y,s,R(-16,-5,32,9,'#B8A4F4',4.5)+SL('M-16 0 Q-24 4 -26 12 M16 0 Q24 4 26 12','#B8A4F4',2.4)+P(star5(-7,-1,2.4),'#FFFFFF')+P(star5(7,-1,2.4),'#FFFFFF'));
const orangeF=(x,y,s)=>T(x,y,s,C(0,-7,7,'#FFA040')+C(0,-7,7,'none',' stroke="#F28A2A" stroke-width=".8" opacity=".5"')+E(1,-14,2.6,1.4,'#6CC46A')+hi(-2.6,-9.6,2,1.2,.6));
const bellS=(x,y,s)=>T(x,y,s,P('M-6 0 Q-7 -10 0 -12 Q7 -10 6 0Z','#FFD24D')+R(-7,-1,14,3,'#F2B42A',1.4)+C(0,3,1.8,'#E89A2A')+C(0,-13,1.6,'#F2B42A')+hi(-3,-7,1,2.4,.6));
const fabrics=(x,y,s)=>T(x,y,s,[['#FFC8DA',-14],['#BFE6FA',0],['#E6F8D8',14]].map(([c,a],i)=>R(a-6,-10-i*2,12,10,c,3)+SL(`M${a-4} ${-6-i*2} q2 -2 4 0 q2 2 4 0`,dk(c,.12),.8)).join(''));
const textureBoard=(x,y,s)=>T(x,y,s,R(-54,-40,108,60,'#C8925A',5)+R(-50,-36,100,52,'#FFF6E6',3)+
 C(-30,-12,12,'#FFE0EC')+[0,1,2,3,4,5,6,7].map(i=>C(-30+9*Math.cos(i*.8),-12+9*Math.sin(i*.8),2.4,'#FFB8D0')).join('')+
 R(-12,-24,24,24,'#E0F2FF',4)+[0,1,2].map(i=>[0,1,2].map(j=>C(-6+i*6,-18+j*6,1.8,'#9AD0F0')).join('')).join('')+
 C(30,-12,12,'#F2FBE8')+SL('M20 -14 q5 -6 10 0 q5 6 10 0 M20 -8 q5 -6 10 0 q5 6 10 0','#9AD888',1.6));
const kgBuilding=(x,y,s,eve)=>{const wc=eve?'#FFE4D0':'#FFF4E4',rc=eve?'#F08A6A':'#FF9A7A';return T(x,y,s,shd(0,3,190,8)+R(-180,-140,360,140,wc,6)+P('M-196 -138 Q0 -200 196 -138 L184 -126 Q0 -184 -184 -126Z',rc)+
 [-130,-70,70,130].map(a=>R(a-22,-108,44,40,eve?'#FFE89A':'#BFE6FA',8)+SL(`M${a} -108 V-68 M${a-22} -88 H${a+22}`,'#FFFFFF',2.4)+R(a-26,-66,52,6,'#FFFFFF',3)+(eve?'':hi(a-12,-98,5,8,.45,20))).join('')+
 R(-36,-90,72,90,'#FFCB4D',10)+R(-30,-84,60,84,'#FFE08A',8)+SL('M0 -84 V0','#F2B42A',2)+C(-8,-40,2.4,'#C8925A')+C(8,-40,2.4,'#C8925A')+
 C(0,-160,22,'#FFFFFF')+P(star5(0,-160,15),'#FFCB4D')+[[-150,-24,'#FF9AB8'],[-120,-20,'#FFE08A'],[120,-22,'#B8A4F4'],[150,-20,'#8ED27A']].map(([a,b,c])=>C(a,b,10,c)+C(a,b,4,'#FFFFFF',' opacity=".6"')).join('')+
 [[-176,-150],[176,-150]].map(([a,b])=>P(heartP(a,b,8),'#FF8FB0')).join(''))};
const gateArch=(x,y,s)=>T(x,y,s,R(-110,-110,16,110,'#8ED2C8',4)+R(94,-110,16,110,'#8ED2C8',4)+P('M-110 -104 Q0 -170 110 -104 L110 -90 Q0 -150 -110 -90Z','#FFB8CC')+
 [-70,-35,0,35,70].map((a,i)=>C(a,-128+Math.abs(a)*.28,8,['#FFCB4D','#7EC6F0','#FF8A80','#8ED27A','#B8A4F4'][i])+P(star5(a,-128+Math.abs(a)*.28,4),'#FFFFFF')).join('')+
 [-170,-150,-130,130,150,170].map(a=>R(a-3,-60,6,60,'#FFFFFF',2)+P(`M${a-3} -60 L${a} -66 L${a+3} -60Z`,'#FFFFFF')).join('')+R(-176,-44,72,5,'#FFFFFF',2)+R(104,-44,72,5,'#FFFFFF',2)+R(-176,-24,72,5,'#FFFFFF',2)+R(104,-24,72,5,'#FFFFFF',2));
const cone=(x,y,s,c='#FF9A6A')=>T(x,y,s,shd(0,1,9,2)+R(-9,-3,18,3,dk(c,.1),1)+P('M-6 -3 L0 -22 L6 -3Z',c)+R(-4.4,-12,8.8,3,'#FFFFFF',1));
const trackLines=(W,y,s)=>{let d='';for(let i=0;i<3;i++)d+=SL(`M-400 ${n(y+i*26*s)} Q${n(W/2)} ${n(y+i*26*s-30*s)} ${n(W+400)} ${n(y+i*26*s)}`,'#FFFFFF',3*s,' opacity=".85"');return d};
const milkCup=(x,y,s)=>T(x,y,s,P('M-5 0 L-6 -13 H6 L5 0Z','#FFFFFF')+R(-6.2,-13,12.4,3,'#BFE6FA',1)+hi(-3,-9,1,3,.6));
const milkJug=(x,y,s)=>T(x,y,s,P('M-10 0 Q-12 -20 -8 -28 L-6 -34 H6 L8 -28 Q12 -20 10 0Z','#FFFFFF')+SL('M10 -24 Q18 -20 10 -10','#E8ECF4',3)+R(-7,-36,14,4,'#7EC6F0',2)+P('M-8 -18 Q0 -22 8 -18 V-8 Q0 -4 -8 -8Z','#BFE6FA')+P(heartP(0,-14,3),'#FFFFFF')+hi(-6,-24,1.4,6,.5));
const sunbed=(x,y,s,c)=>T(x,y,s,shd(0,2,36,4)+R(-34,-18,68,8,c,4)+R(-30,-10,4,10,dk(c,.2),1)+R(26,-10,4,10,dk(c,.2),1)+R(-34,-34,12,18,lt(c,.2),4));
const towelHooks=(x,y,s,k=5)=>T(x,y,s,R(-k*16,-2,k*32,6,'#C8925A',3)+Array.from({length:k},(_,i)=>{const a=-k*16+16+i*32,c=['#FF9AB8','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4'][i%5];return SL(`M${a} 2 v6`,'#A87444',1.6)+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:${(4+i*.6).toFixed(1)}s">${R(a-10,8,20,26,c,3)+R(a-10,26,20,3,'#FFFFFF',1)+P(star5(a,16,3),'#FFFFFF',' opacity=".8"')}</g>`}).join(''));
const washSteps=(x,y,s)=>T(x,y,s,R(-62,-30,124,52,'#FFFFFF',6)+R(-62,-30,124,8,'#BFE6FA',6)+[0,1,2,3].map(i=>{const a=-44+i*29;return C(a,-2,11,['#E0F2FF','#FFE6EE','#FFF2D0','#E6F8E0'][i])+
 [()=>E(a-3,0,4,5,'#FFD8C4')+E(a+3,0,4,5,'#FFD8C4')+SL(`M${a} -10 v4`,'#7EC6F0',1.6),()=>C(a-4,-4,3,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"')+C(a+3,0,4,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"')+E(a,4,6,3,'#FFD8C4'),
  ()=>E(a-2,0,5,6,'#FFD8C4')+[0,1,2].map(k=>SL(`M${a-6+k*3} ${-8+k} l2 3`,'#7EC6F0',1.2)).join(''),()=>R(a-6,-6,12,10,'#FFB8CC',2)+E(a,4,5,3,'#FFD8C4')][i]()}).join('')+[-29.5,-.5,28.5].map(a=>P(`M${a-2} -3 l4 3 l-4 3z`,'#C8B8E0')).join(''));
const troughSink=(x,y,s)=>T(x,y,s,shd(0,4,150,7)+R(-146,-34,292,34,'#DDF2FA',8)+R(-150,-40,300,10,'#FFFFFF',5)+R(-140,-30,280,8,'#BFE6FA',4,' opacity=".9"')+
 [-100,-34,34,100].map((a,i)=>R(a-3,-66,6,26,'#C8CCDC',2)+R(a-3,-66,16,5,'#C8CCDC',2)+`<g class="a32xdrip" style="animation-delay:-${i*.7}s">${E(a+11,-56,1.2,1.8,'#9AD8F6')}</g>`+R(a-26,-54,8,14,['#FF9AB8','#7EC6F0','#8ED27A','#FFCB4D'][i],3)+R(a-25,-58,6,4,'#FFFFFF',1)).join('')+
 [-120,-60,0,60,120].map((a,i)=>`<g class="a32xbub" style="animation-delay:-${i*1.1}s">${C(a,-44,3+i%3,'#FFFFFF',' opacity=".85" stroke="#B8E0F2" stroke-width=".8"')}</g>`).join(''));
const toothChart=(x,y,s,gaps=[2,6])=>T(x,y,s,R(-70,-46,140,74,'#FFFFFF',8)+R(-70,-46,140,12,'#FFD2E2',8)+P('M-56 -18 Q0 -34 56 -18 Q56 -4 0 -8 Q-56 -4 -56 -18Z','#FFB8C8')+
 Array.from({length:8},(_,i)=>{const a=-49+i*14,b=-20-Math.sin(i/7*Math.PI)*6;return gaps.includes(i)?C(a,b+3,2.6,'#FFFFFF',' opacity=".5" stroke="#FFC8D4" stroke-dasharray="1.6 1.4"'):R(a-5.6,b-2,11.2,12,'#FFFFFF',4)+hi(a-2,b+2,1.2,2.6,.7)}).join('')+
 [0,1,2,3,4].map(i=>P(star5(-40+i*20,14,5),i<3?'#FFCB4D':'#EDE6F4')).join(''));
const tableRound=(x,y,s,c='#FFE0A8')=>T(x,y,s,shd(0,2,44,6)+R(-3,-26,6,26,'#C8925A')+E(0,-28,44,10,dk(c,.1))+E(0,-31,44,10,c));
const certTable=(x,y,s)=>T(x,y,s,shd(0,2,60,6)+R(-56,-40,112,8,'#FFFFFF',3)+P('M-56 -32 H56 V-6 Q0 6 -56 -6Z','#FFD2E2')+SL('M-56 -20 Q0 -6 56 -20','#FFFFFF',1.4,' stroke-dasharray="3 3"')+
 [-30,0,30].map((a,i)=>`<g transform="rotate(${(i-1)*6} ${a} -46)">${R(a-12,-56,24,16,'#FFF6E0',2)+R(a-10,-54,20,12,'none',1.4,' stroke="#F2C860" stroke-width="1"')+C(a+7,-44,3.4,'#FF8FB0')+P(`M${a+5} -42 l-2 6 l2 -1.4 l2 1.4z`,'#FF8FB0')}</g>`).join('')+P(star5(44,-48,7),'#FFCB4D'));
const bigBanner=(x,y,s)=>T(x,y,s,SL('M-150 -6 Q0 16 150 -6','#C8B8E0',1.6)+P('M-140 -4 Q0 16 140 -4 L130 26 Q0 42 -130 26Z','#FFF6E0')+[-100,-60,-20,20,60,100].map((a,i)=>P(star5(a,14+(a*a)/10000*-6,7),['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'][i])).join(''));
// 食物滑水道：嘴巴大門（笑臉拱門）→ 長長的滑水道（食道）→ 圓圓的泡泡池（胃，會攪一攪）→ 彎彎曲曲的河道（小腸，亮晶晶的營養球）→ 粗粗的隧道（大腸）→ 星星出口門
const riceRider=(x,y,s,dl=0)=>`<g class="rd4bob" style="animation-duration:2.4s;animation-delay:-${dl}s">${T(x,y,s,E(0,2,14,5,'#FF9AB8')+E(0,1,10,3,'#FFC8DA')+E(0,-8,8,9,'#FFFFFF')+E(0,-8,8,9,'none',' stroke="#D8C2E6" stroke-width="1.4"')+C(-3,-10,1.2,'#3A2A4A')+C(3,-10,1.2,'#3A2A4A')+cheek(-5,-7,1.6,.6)+cheek(5,-7,1.6,.6)+smile(0,-6,1.8,1.2,'#8A4A5A',.9)+SL('M-8 -6 l-5 -4 M8 -6 l5 -4','#FFFFFF',2))}</g>`;
const stationNo=(x,y,s,k,c)=>T(x,y,s,C(0,0,13,'#FFFFFF')+C(0,0,10.6,c)+`<text x="0" y="5" text-anchor="middle" font-size="15" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">${k}</text>`);
Object.assign(SCN32x,{
 /* 66 感覺探索角：猜猜箱、眼罩、橘子和小鈴鐺、軟軟的布、摸一摸板、香香的花；小朋友圍著桌子 */
 sense66:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#FFF0A0',b:'#FFDE78',pat:'flower',w1:'#FF9E8A',rail:'#FFFFFF',wd:1})+planks(W,H,fy,s,'#F4C584','#DEA462',6612);
  const wx=X(.14,.2),wy=fy-64*s,ww=Pp?100:126,wh=Pp?118:110;
  d+=winView32(wx,wy,s,ww,wh,{seed:11})+curtains(wx,wy,s,ww,wh,'#C8E8B8')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx+(Pp?200:320)*s,H],[wx+(Pp?40:30)*s,H]],.07)+dustSpk(wx,wy-30*s,240*s,H-wy,s,6613,8)+sparrow(wx+ww*.3*s,wy+2*s,s*1.1,.4);
  d+=bunting(-400,H*.05,W*.34,H*.04,24*s,s,['#FFCB4D','#FF9AB8','#8ED27A','#7EC6F0'])+bunting(W*.66,H*.04,W+400,H*.05,24*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#8ED27A']);
  d+=textureBoard(X(.4,.56),fy-104*s,s*(Pp?.75:.95))+sensePoster(X(.66,.5),fy-150*s,s*(Pp?.6:.8))+wallClock(X(.84,.88),fy-150*s,s,10,0)+cubbies(X(.84,.8),fy+8*s,s*(Pp?.7:.9),5,6614)+plantPot(X(.27,.06),fy-24*s,s*1.4,'#FF9A6A');
  d+=stripRug32(X(.5,.5),fy+(Pp?110:70)*s,s,(Pp?250:340),(Pp?70:60))+tableRound(X(.52,.5),fy+(Pp?120:86)*s,s*(Pp?1:1.25),'#7ED0F2')+mysteryBox(X(.52,.5),fy+(Pp?88:46)*s,s*(Pp?.8:.95))+blindfold(X(.4,.32),fy+(Pp?80:48)*s,s)+orangeF(X(.62,.68),fy+(Pp?84:52)*s,s*1.2)+bellS(X(.66,.74),fy+(Pp?84:50)*s,s*1.2)+fabrics(X(.36,.28),fy+(Pp?90:58)*s,s)+T(X(.69,.62),fy+(Pp?78:46)*s,s,bouquet(0,0,1.3));
  d+=fishBowl(X(.84,.8),fy-50*s,s);const K=Pp?1:1.05;
  d+=KM(X(.14,.15),fy+(Pp?248:150)*s,s*K,'lamb',{pose:'clap',cl:kidsC[5]})+KM(X(.3,.36),fy+(Pp?262:170)*s,s*K,'cat',{pose:'wave',cl:kidsC[2]})+KM(X(.72,.57),fy+(Pp?248:172)*s,s*K,'bear',{pose:'stand',cl:kidsC[3]});
  d+=basketS(X(.06,.12),H-8*s,s*1.1,'#B8A4F4',C(3,-36,7,'#FF8A80')+C(-11,-29,8,'#FFA040')+C(5,-29,8,'#FFA040')+C(18,-27,7,'#FFCB4D')+E(-10,-37,2.6,1.3,'#6CC46A')+hi(-14,-32,2.2,1.2,.6)+hi(2,-32,2.2,1.2,.6));
  return d},
 /* 66／68 幼兒園門口：圓頂小房子、彩色拱門、秋天的樹；早上（藍天）／放學（橘粉色天空、有大人來接） */
 gate66:(W,H)=>SCN32x.kgate(W,H,0),gate68:(W,H)=>SCN32x.kgate(W,H,1),
 kgate:(W,H,eve)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.5:.6);let d=eve?skyBG(W,H,'#FFB08A','#FFD8B4','#FFF0DA'):skyBG(W,H,'#5DB6F0','#A6DAF8','#E2F4FF');
  d+=(eve?C(X(.82,.8),H*(Pp?.12:.16),40*s,'#FFDCA0',' opacity=".8"')+C(X(.82,.8),H*(Pp?.12:.16),24*s,'#FFC870'):sunAt(X(.86,.84),H*(Pp?.06:.1),s))+clouds(W,H,s,eve?681:661,5,.04,.2)+birds(X(.24,.3),H*.12,s,eve?'#B87A7A':'#7A8AB8');
  d+=hills(W,gy-46*s,s,eve?'#E8B09A':'#98D284',34,eve?682:662)+treeRow(W,gy-20*s,s*.8,eve?683:663,eve?'#F2A060':'#E8C060');
  d+=kgBuilding(X(.5,.5),gy-4*s,s*(Pp?.62:.82),eve)+groundB(W,H,gy,eve?'#F0D0AA':'#F0D6A8','#E0B888');
  d+=P(`M${n(X(.5,.5)-40*s)} ${n(gy)} L${n(X(.5,.5)+40*s)} ${n(gy)} L${n(X(.5,.5)+(Pp?130:220)*s)} ${n(H+10)} L${n(X(.5,.5)-(Pp?130:220)*s)} ${n(H+10)}Z`,eve?'#FFDDB8':'#FFE6BC',' opacity=".95"')+hopC32(X(.54,.5),gy+(Pp?236:150)*s,s*(Pp?1:1.05));
  d+=gateArch(X(.5,.5),gy+40*s,s*(Pp?.7:1))+autumnTree(X(.1,.08),gy+30*s,s*(Pp?.8:1.05))+autumnTree(X(.9,.92),gy+20*s,s*(Pp?.7:.95),'#FF9A6A','#F28A4A')+leaves(X(.1,.08),gy-90*s,s,6,684,['#FFB84A','#FF8A4A','#FFD27A']);
  d+=flowersRow(W,H,gy+20*s,s,eve?685:665,8)+bench(X(.2,.22),gy+(Pp?150:84)*s,s*(Pp?.9:1.1))+butterfly(X(.3,.2),gy+20*s,s,'#FFB8D4',1);
  const K=Pp?1:1.05;
  if(eve){d+=KM(X(.24,.17),gy+(Pp?262:170)*s,s*K*1.15,'human',{pose:'wave',adult:true,cl:'#9AB8E8',hairS:'bob'})+KM(X(.34,.38),gy+(Pp?264:176)*s,s*K,'bunny',{pose:'wave',cl:kidsC[1],skirt:'#FF9AB8',walk:Pp?0:1,du:22})+KM(X(.68,.59),gy+(Pp?248:178)*s,s*K,'puppy',{pose:'stand',cl:kidsC[0]})}
  else d+=KM(X(.28,.16),gy+(Pp?250:172)*s,s*K,'piglet',{pose:'wave',cl:kidsC[3],skirt:'#FFCB4D'})+KM(X(.4,.37),gy+(Pp?264:178)*s,s*K,'mouse',{pose:'stand',cl:kidsC[4],walk:Pp?0:1,du:24})+KM(X(.7,.59),gy+(Pp?248:176)*s,s*K,'chick',{pose:'wave',cl:kidsC[0]});
  return d},
 /* 67 操場：跑道線、溜滑梯、盪鞦韆、沙坑、角錐；小朋友跑跑跳跳 */
 field67:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.46:.54);let d=skyBG(W,H,'#5DB6F0','#A8DCF8','#E4F6FF');
  d+=sunAt(X(.12,.16),H*(Pp?.06:.1),s)+clouds(W,H,s,671,6,.04,.22)+birds(X(.7,.6),H*.12,s,'#7A8AB8');
  d+=hills(W,gy-34*s,s,'#96D282',32,672)+treeRow(W,gy-10*s,s*.85,673,'#5DBE5A');
  d+=groundB(W,H,gy,'#86D46A','#62BE52')+P(`M-400 ${n(gy+40*s)} Q${n(W/2)} ${n(gy+10*s)} ${n(W+400)} ${n(gy+40*s)} V${n(H+10)} H-400Z`,'#F49C6E')+trackLines(W,gy+56*s,s);
  d+=slide(X(.16,.2),gy+30*s,s*(Pp?.7:.9))+swingSet(X(.82,.78),gy+34*s,s*(Pp?.7:.9))+sandbox(X(.62,.3),gy+(Pp?200:44)*s,s*(Pp?.8:.9));
  d+=cone(X(.3,.44),gy+(Pp?150:110)*s,s*1.2)+cone(X(.46,.62),gy+(Pp?160:118)*s,s*1.2,'#FFCB4D')+cone(X(.62,.8),gy+(Pp?150:110)*s,s*1.2)+ballS(X(.5,.5),gy+(Pp?220:150)*s,s*1.3,'#FF8A80','#FFFFFF',2);
  d+=butterfly(X(.4,.4),gy-10*s,s,'#FFCB4D',0)+butterfly(X(.7,.6),gy+10*s,s,'#B8A4F4',2);const K=Pp?1:1.05;
  d+=KM(X(.24,.17),gy+(Pp?276:182)*s,s*K,'puppy',{pose:'wave',cl:kidsC[0],walk:Pp?0:1,du:12})+KM(X(.4,.38),gy+(Pp?290:190)*s,s*K,'cat',{pose:'stretch',cl:kidsC[2]})+KM(X(.66,.59),gy+(Pp?276:186)*s,s*K,'bunny',{pose:'clap',cl:kidsC[1],skirt:'#FF9AB8',walk:Pp?0:1,du:16});
  d+=bushC32(X(.02,.04),H+6*s,s);
  return d},
 /* 67 小陽台：曬曬太陽、喝牛奶；小圓桌、牛奶壺和杯子、盆花、躺椅 */
 sunny67:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.48:.56);let d=skyBG(W,H,'#6CC0F4','#B2E2FA','#FFF2DC');
  d+=sunAt(X(.84,.8),H*(Pp?.06:.12),s*1.3)+clouds(W,H,s,6711,5,.04,.2)+birds(X(.3,.3),H*.14,s,'#7A8AB8');
  d+=hills(W,gy-40*s,s,'#A0D88C',30,6712)+treeRow(W,gy-18*s,s*.8,6713,'#62C25E')+T(X(.5,.5),gy-18*s,s,R(-400,-10,800,10,'#FFFFFF',0,' opacity=".0"'));
  d+=groundB(W,H,gy,'#F2CC98','#E0B07A')+(()=>{let g='';for(let x=-400;x<W+400;x+=40*s)g+=SL(`M${n(x)} ${n(gy)} L${n(x+(x-W/2)*.5)} ${n(H+10)}`,'#E0C49A',1.2*s,' opacity=".6"');return g})();
  d+=fenceWood(W,gy+4*s,s)+beam([[X(.84,.8)-30*s,H*.1],[X(.84,.8)+30*s,H*.1],[X(.4,.4),H],[X(.1,.1),H]],.07,'#FFF6C8');
  d+=T(X(.16,.12),gy+30*s,s*(Pp?.9:1.1),pot(0,0,2.6,'#FF9A6A'))+bush(X(.06,.06),gy+20*s,s*1.2,'#7CC46A')+T(X(.92,.9),gy+30*s,s*(Pp?.9:1.1),pot(0,0,2.6,'#7EC6F0'))+flowersRow(W,H,gy+14*s,s,6714,7);
  d+=bigTree(X(.04,.02),gy+60*s,s*(Pp?.9:1.15),'#7CC872')+sparrow(X(.3,.3),gy-34*s,s*1.2,.4)+sparrow(X(.62,.7),gy-34*s,s*1.1,1.6)+flowerBox(X(.38,.4),gy-36*s,s)+flowerBox(X(.7,.66),gy-36*s,s);
  d+=sunbed(X(.86,.18),gy+(Pp?140:96)*s,s*(Pp?.9:1.3),'#FFB8CC')+picnicMat(X(.22,.3),gy+(Pp?180:128)*s,s*(Pp?.8:1.2),'#BFE6FA','#FFFFFF')+milkCup(X(.18,.26),gy+(Pp?172:118)*s,s*1.2)+T(X(.27,.34),gy+(Pp?172:118)*s,s*1.2,E(0,-2,8,3,'#F2D2A0')+C(-3,-3,2,'#C8925A')+C(3,-2,2,'#C8925A'))+
   sunUmbrella(X(.52,.5),gy+(Pp?130:104)*s,s*(Pp?1:1.25))+tableRound(X(.52,.5),gy+(Pp?130:104)*s,s*(Pp?1:1.3),'#FFFFFF')+milkJug(X(.48,.46),gy+(Pp?92:62)*s,s*1.2)+[0,1,2].map(i=>milkCup(X(.54,.54)+i*16*s,gy+(Pp?94:64)*s,s*1.2)).join('')+T(X(.62,.6),gy+(Pp?190:140)*s,s*1.3,'<g class="rd4sw">'+P('M-8 0 L-10 -14 H10 L8 0Z','#7EC6F0')+SL('M10 -12 Q20 -14 22 -6','#7EC6F0',2.4)+'</g>');
  d+=butterfly(X(.24,.3),gy-20*s,s,'#FFB8D4',1)+butterfly(X(.7,.7),gy-6*s,s,'#FFCB4D',3);const K=Pp?1:1.05;
  d+=KM(X(.36,.2),gy+(Pp?264:172)*s,s*K,'chick',{pose:'hold',cl:kidsC[3],item:milkCup(0,0,1.2)})+KM(X(.66,.55),gy+(Pp?266:176)*s,s*K,'bear',{pose:'hold',cl:kidsC[0],item:milkCup(0,0,1.2)})+(Pp?'':KM(X(.14),gy+178*s,s*K,'lamb',{pose:'wave',cl:kidsC[1]}));
  return d},
 /* 68 食物滑水道：身體裡的繪本樂園（圓圓、亮亮的；沒有真實器官、沒有血） */
 slide68:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const g1=uid('sl');let d=`<defs>${lg(g1,[[0,'#FFD2E2'],[.35,'#FFE6C4'],[.68,'#D8F4DC'],[1,'#DCD4FF']],1,1)}</defs>`+R(-400,-10,W+800,H+20,`url(#${g1})`);
  const r=rng(681);for(let i=0;i<26;i++){const x=-300+r()*(W+600),y=r()*H;d+=`<g class="rd4bob" style="animation-duration:${(4+r()*3).toFixed(1)}s;animation-delay:-${(r()*4).toFixed(1)}s">${C(x,y,(6+r()*18)*s,['#FFFFFF','#FFB8D0','#FFD69A','#C8B8FF','#A8E8BC','#9AD8F6'][i%6],' opacity=".5"')}</g>`}
  const tube=(dd,w,c1,c2)=>SL(dd,c2,w+6*s)+SL(dd,c1,w)+SL(dd,'#FFFFFF',w*.18,' opacity=".55" stroke-dasharray="2 14"');
  // 位置（橫放：左上→右下；直放：上→下來回）
  const P1=Pp?[X(0,.24),H*.13]:[X(.1),H*.24],P2=Pp?[X(0,.7),H*.33]:[X(.38),H*.42],P3=Pp?[X(0,.3),H*.55]:[X(.66),H*.36],P4=Pp?[X(0,.68),H*.73]:[X(.56),H*.74],P5=Pp?[X(0,.3),H*.9]:[X(.9),H*.8];
  [[P1,'#FF7FA0',90],[[(P1[0]+P2[0])/2,(P1[1]+P2[1])/2+30*s],'#FFA552',80],[P2,'#FFD84D',100],[[P3[0],P3[1]+70*s],'#7ED67A',110],[P4,'#A98CF2',100],[P5,'#FFB84A',80]].forEach(([p,c,r0])=>{const gz=uid('zn');d+=`<defs>${rg(gz,[[0,c,.45],[1,c,0]])}</defs>`+C(p[0],p[1],r0*s*(Pp?1:1.3),`url(#${gz})`)});
  // 1 嘴巴大門（笑臉拱門、白白的牙齒、粉紅舌頭滑梯起點）
  d+=T(P1[0],P1[1],s*(Pp?.9:1.2),P('M-60 30 Q-60 -40 0 -40 Q60 -40 60 30Z','#FF7FA0')+P('M-46 30 Q-46 -26 0 -26 Q46 -26 46 30Z','#C85A7A')+[-30,-15,0,15,30].map(a=>R(a-6,-26+Math.abs(a)*.12,12,12,'#FFFFFF',4)).join('')+P('M-30 30 Q0 4 30 30Z','#FF8FA8')+C(-40,-46,6,'#FFE08A')+C(40,-46,6,'#FFE08A'));
  // 2 食道：長長的滑水道
  d+=tube(`M${n(P1[0]+20*s)} ${n(P1[1]+30*s)} Q${n((P1[0]+P2[0])/2)} ${n(P1[1]+80*s)} ${n(P2[0]-30*s)} ${n(P2[1])}`,32*s,'#FFC27A','#FF9A3C');
  // 3 胃：圓圓的泡泡池（會轉的漩渦）
  d+=T(P2[0],P2[1],s*(Pp?.95:1.25),E(0,10,64,40,'#FFC93C')+E(0,6,56,32,'#FFE680')+E(0,4,48,26,'#7ED6F0')+`<g class="a31xspin" style="animation-duration:16s">${SL('M-30 4 Q-20 -14 0 -10 Q20 -6 18 8 Q14 18 0 14','#FFFFFF',3,' opacity=".8"')}</g>`+[[-30,-10],[24,-16],[34,12]].map(([a,b],i)=>`<g class="a32xbub" style="animation-delay:-${i*1.4}s">${C(a,b,5,'#FFFFFF',' opacity=".9" stroke="#9AD8F2" stroke-width="1"')}</g>`).join(''));
  // 4 小腸：彎彎曲曲的河道（亮晶晶的營養球）
  const sx=P3[0],sy=P3[1];let zz=`M${n(P2[0]+50*s)} ${n(P2[1]+8*s)} Q${n(sx-40*s)} ${n(sy-40*s)} ${n(sx)} ${n(sy)}`;for(let i=0;i<4;i++)zz+=` q${n((i%2?-1:1)*60*s)} ${n(18*s)} 0 ${n(36*s)}`;
  d+=tube(zz,26*s,'#A6EBAF','#5CC57A')+[0,1,2,3,4,5].map(i=>`<g class="rd4tw" style="animation-delay:-${i*.5}s">${C(sx+(i%2?-30:30)*s,sy+18*s+i*24*s,4*s,['#FFCB4D','#FF8A80','#8ED27A'][i%3])}</g>`).join('');
  // 5 大腸：粗粗的彩色隧道，通到星星出口門
  d+=tube(`M${n(sx)} ${n(sy+144*s)} Q${n(P4[0]-40*s)} ${n(P4[1]+10*s)} ${n(P4[0]+40*s)} ${n(P4[1])} Q${n(P5[0]-60*s)} ${n(P4[1]-20*s)} ${n(P5[0]-30*s)} ${n(P5[1]-10*s)}`,40*s,'#C8B4FF','#9A7CF0');
  d+=T(P5[0],P5[1],s*(Pp?.8:1),P('M-40 0 Q-40 -76 0 -76 Q40 -76 40 0',`none`,' stroke="#FF7E7E" stroke-width="5"')+P('M-34 0 Q-34 -70 0 -70 Q34 -70 34 0','none',' stroke="#FFD84D" stroke-width="5"')+P('M-28 0 Q-28 -64 0 -64 Q28 -64 28 0','none',' stroke="#5EC2F2" stroke-width="5"')+R(-26,-56,52,56,'#FFB84A',8)+R(-21,-51,42,51,'#FFD98A',6)+P(star5(0,-28,10),'#FFFFFF')+C(14,-24,2.4,'#FFE08A')+R(-30,-60,60,8,'#6CB86A',4));
  // 站牌（1～5）
  [[P1,'#FF6F96'],[P2,'#FF9A3C'],[P3,'#F2B400'],[[sx+70*s,sy+90*s],'#3FB565'],[P4,'#8A6AE8']].forEach(([p,c],i)=>d+=stationNo(p[0]+(i===0?60:i===1?60:i===2?50:0)*s,p[1]-(i===0?40:i===1?40:i===2?10:30)*s,s,i+1,c));
  // 坐在小泳圈上的飯粒（就是「變小的一口飯」）
  d+=riceRider((P1[0]+P2[0])/2,P1[1]+66*s,s*1.5,0)+riceRider(P2[0]+10*s,P2[1]-4*s,s*1.4,1.2)+riceRider(sx+20*s,sy+60*s,s*1.2,.6)+(NK?'':riceRider(P4[0],P4[1]+6*s,s*1.4,1.8))+[[.3,.08],[.78,.12],[.18,.6],[.86,.5],[.42,.9]].map(([a,b],i)=>`<g class="rd4bob" style="animation-delay:-${i}s">${P(heartP(X(a,a),H*b,9*s),['#FFB8D0','#FFE08A','#C8E8FF','#D8F2C8','#E8D8FF'][i])}</g>`).join('');
  return d},
 /* 68 洗手台：長長的洗手槽、肥皂、洗手步驟圖（只有圖）、毛巾掛勾；小朋友在洗手台後面洗手（看得到臉） */
 wash68:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.58);let d=tileC32(W,H,fy,s,{a:'#C2F0D6',b:'#A2E2C0',band:['#5EC2F2','#FFD84D','#FF8FB0','#A98CF2','#FFA552','#7ED67A'],seed:68,line:'#82C6A2'})+floorC32(W,H,fy,s,{a:'#F4EEFA',b:'#E4DAF0',every:4});
  d+=washSteps(X(.5,.5),fy-124*s,s*(Pp?.7:1.25))+towelHooks(X(.17,.5),fy-200*s,s*(Pp?.7:1.2),5)+smallWindow(X(.86,.84),fy-150*s,s*(Pp?.8:1.3))+soapWall(X(.72,.2),fy-110*s,s*1.2)+mirrorStrip(X(.3,.3),X(.7,.7),fy-60*s,s);
  d+=beam([[X(.86,.84)-28*s,fy-174*s],[X(.86,.84)+28*s,fy-174*s],[X(.7,.7),H],[X(.5,.5),H]],.06)+plantPot(X(.06,.08),fy-24*s,s*1.3,'#FF9AB8');
  const K=Pp?1:1.05,ty=fy+(Pp?232:96)*s;
  d+=KM(X(.32,.26),ty+6*s,s*K,'bunny',{pose:'hold',cl:kidsC[1],skirt:'#FF9AB8'})+KM(X(.5,.5),ty+6*s,s*K,'bear',{pose:'hold',cl:kidsC[0]})+(Pp?'':KM(X(.68),ty+6*s,s*K,'piglet',{pose:'hold',cl:kidsC[3],skirt:'#FFCB4D'}));
  d+=troughSink(X(.5,.5),ty+40*s,s*(Pp?.6:1))+stoolS(X(.16,.14),fy+(Pp?220:150)*s,s*1.3)+T(X(.84,.8),fy+(Pp?220:150)*s,s*1.2,basket(0,0,1));
  return d},
 /* 69 星星班教室：小圓桌、牙齒換牙表（星星貼紙）、黑板上畫笑臉牙齒（沒有字）、置物格；小朋友開心笑 */
 class69:(W,H)=>SCN32x.classRoom(W,H,0),cert70:(W,H)=>SCN32x.classRoom(W,H,1),
 classRoom:(W,H,fest)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#FFE0BE',b:'#FFD0A2',pat:'tri',w1:'#8E9CF0',rail:'#FFF2C0',wd:1})+planks(W,H,fy,s,'#F4C584','#DEA462',6912);
  const wx=X(.86,.84),wy=fy-64*s,ww=Pp?100:126,wh=Pp?118:110;
  d+=winView32(wx,wy,s,ww,wh,{seed:13})+curtains(wx,wy,s,ww,wh,'#FFD2E2')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx-(Pp?40:30)*s,H],[wx-(Pp?240:320)*s,H]],.07)+dustSpk(wx-230*s,wy-40*s,220*s,H-wy,s,6913,8);
  d+=fest?ceilRibbons(W,s,0,12,6914)+bigBanner(X(.5,.5),H*.16,s*(Pp?.7:1))+balloons(X(.08,.1),fy-60*s,s*1.3,['#FF8A80','#FFCB4D','#7EC6F0'])+balloons(X(.7,.9),fy-80*s,s*1.2,['#B8A4F4','#FF9AB8','#8ED27A'],1):flagsTop(W,H,s);
  d+=chalkboard(X(.4,.56),fy-60*s,s*(Pp?.7:1),180,96)+T(X(.4,.56),fy-60*s,s*(Pp?.7:1),C(-40,-50,16,'none',' stroke="#FFFFFF" stroke-width="2"')+P('M-48 -46 Q-40 -38 -32 -46','none',' stroke="#FFFFFF" stroke-width="2"')+R(-44,-44,8,6,'#FFFFFF',2,' opacity=".9"')+C(-46,-54,1.6,'#FFFFFF')+C(-34,-54,1.6,'#FFFFFF')+P(star5(30,-60,10),'none',' stroke="#FFE08A" stroke-width="2"')+R(4,-36,12,14,'none',3,' stroke="#FFFFFF" stroke-width="2"')+R(22,-36,12,14,'none',3,' stroke="#FFFFFF" stroke-width="2"')+R(40,-36,12,14,'none',3,' stroke="#FFFFFF" stroke-width="2" stroke-dasharray="2 2"'));
  d+=toothChart(X(.14,.18),fy-(Pp?120:104)*s,s*(Pp?.52:.9))+cubbies(X(.16,.84),fy+8*s,s*(Pp?.7:.9),5,6915)+wallClock(X(.66,.56),fy-(Pp?190:150)*s,s,9,30)+plantPot(X(.7,.12),fy-24*s,s*1.3,'#7EC6F0');
  d+=fest?rugC32(X(.5,.5),fy+(Pp?150:104)*s,s*(Pp?.9:1),170,30)+certTable(X(.5,.5),fy+(Pp?150:96)*s,s*(Pp?.9:1.1))+podium(X(.62,.72),fy+(Pp?110:60)*s,s*.9):rugC32(X(.5,.5),fy+(Pp?140:100)*s,s*(Pp?.9:1),170,30)+tableRound(X(.5,.5),fy+(Pp?130:92)*s,s*(Pp?1:1.2),'#FFD25A')+T(X(.5,.5),fy+(Pp?100:58)*s,s,R(-20,-6,14,10,'#FFFFFF',1)+R(2,-8,16,11,'#FFF6D8',1)+R(-6,-12,4,10,'#FF8A80',1,' transform="rotate(70 -4 -7)"')+P(star5(22,-6,3),'#FF9AB8'));
  const K=Pp?1:1.05;
  d+=KM(X(.2,.16),fy+(Pp?250:160)*s,s*K,'bunny',{pose:fest?'clap':'wave',cl:kidsC[1],skirt:'#FF9AB8',happy:1})+KM(X(.34,.38),fy+(Pp?264:172)*s,s*K,'mouse',{pose:fest?'clap':'stand',cl:kidsC[4],happy:1})+KM(X(.66,.59),fy+(Pp?248:174)*s,s*K,'cat',{pose:fest?'clap':'wave',cl:kidsC[2],happy:1});
  if(fest)d+=confetti(W,H,s,22,6916);
  d+=T(X(.06,.12),H-8*s,s*1.1,shd(0,1,28,4.4,.2)+R(-25,-26,50,26,'#B8A4F4',5)+R(-27,-30,54,8,'#9A88E0',4)+P(star5(0,-12,6),'#FFFFFF',' opacity=".9"')+plushT(-7,-29,.72,'bear','#FFF4E8','#FFD9C4','#7EC6F0',1)+C(17,-37,7,'#FFCB4D')+hi(15,-40,2.2,1.1,.6));
  return d}
});
const flowerBox=(x,y,s)=>T(x,y,s,R(-26,-10,52,12,'#E8A878',3)+[-18,-6,6,18].map((a,i)=>SL(`M${a} -10 V-20`,'#5DAA5A',1.4)+C(a,-22,4,['#FF8FB8','#FFCB4D','#FFFFFF','#B8A4F4'][i])+C(a,-22,1.4,'#FFE08A')).join(''));
const sunUmbrella=(x,y,s)=>T(x,y,s,R(-1.6,-110,3.2,84,'#E8E0EA')+P('M-60 -104 Q0 -150 60 -104Z','#FF9AB8')+P('M-20 -104 Q-10 -142 0 -146 Q10 -142 20 -104Z','#FFFFFF')+P('M-60 -104 Q-50 -98 -40 -104 Q-30 -98 -20 -104 Q-10 -98 0 -104 Q10 -98 20 -104 Q30 -98 40 -104 Q50 -98 60 -104','none',' stroke="#FF9AB8" stroke-width="3"'));
const soapWall=(x,y,s)=>T(x,y,s,R(-10,-30,20,30,'#FFFFFF',5)+R(-8,-26,16,18,'#FFC8DA',3)+R(-3,-38,6,8,'#C8CCDC',2)+R(-3,-38,14,4,'#C8CCDC',2)+`<g class="a32xbub">${C(12,-24,3,'#FFFFFF',' opacity=".85" stroke="#B8E0F2" stroke-width=".8"')}</g>`);
const mirrorStrip=(x1,x2,y,s)=>R(x1,y-30*s,x2-x1,26*s,'#E4F4FC',4*s)+R(x1,y-30*s,x2-x1,26*s,'none',4*s,` stroke="#FFFFFF" stroke-width="${n(3*s)}"`)+[.2,.55,.8].map(a=>P(`M${n(x1+(x2-x1)*a)} ${n(y-6*s)} L${n(x1+(x2-x1)*a+14*s)} ${n(y-30*s)} L${n(x1+(x2-x1)*a+22*s)} ${n(y-30*s)} L${n(x1+(x2-x1)*a+8*s)} ${n(y-6*s)}Z`,'#FFFFFF',' opacity=".6"')).join('');
// 草叢＋小花（左下角前景）、木頭欄杆
const bushC32=(x,y,s)=>T(x,y,s,E(0,-4,44,16,'#3E8A4A')+E(-24,-16,22,18,'#4A9A58')+E(18,-20,24,20,'#459450')+E(-2,-28,18,14,'#5AAA68')+[[-30,-22,'#FFD24D'],[20,-30,'#FF8FB8'],[-8,-36,'#FFFFFF'],[34,-14,'#B8A4F4']].map(([dx,dy,c])=>C(dx,dy,4.6,c)+C(dx,dy,1.8,'#FFB830')).join(''));
const fenceWood=(W,y,s)=>{let d=R(-400,y-30*s,W+800,5*s,'#E8C090',2)+R(-400,y-16*s,W+800,5*s,'#E8C090',2);for(let x=-400;x<W+400;x+=24*s)d+=R(x,y-40*s,9*s,40*s,'#F2D2A2',3*s)+R(x,y-40*s,3*s,40*s,'#FFFFFF',1,' opacity=".35"');return d};
Object.keys(SCN32x).filter(k=>!/^(kgate|classRoom)$/.test(k)).forEach(k=>{if(!SCN32[k])SCN32[k]=(W,H)=>SCN32x[k](W,H)});

/* ---- f_hero32：小博士白袍 coat32／b_coat32（第 66 章；口袋插一支筆，不畫紅十字）、月亮睡衣 pj32／b_pj32（第 69 章）、小放大鏡 mag32（第 68 章，拿在右手的道具）。
 *   照第九季 S51 的 DRESS／PAT／JK／BOOT、BOY／BJ／BS 表掛法（同 3.1 的 S61X）；公主 120×172 座標，王子同一套座標。S66.hook() 可以重複呼叫。 ---- */
const CO={w:'#FFFFFF',w2:'#E6ECF6',e:'#D2DAEA',bl:'#7EC6F0',bl2:'#5AAEE0',pk:'#FFD2E2'};
const PJ={c:'#B9C6F6',l:'#DFE6FF',dk:'#8E9EDC',st:'#FFE07A',wt:'#FFFFFF',mn:'#FFF2B0',mo:'#FFE383'};
const sleeve66=(col,edge,cuff,hi)=>{const sl=d=>SL(d,edge,9.8)+SL(d,col,8.4);let o=sl('M41 85 Q34.4 99 37 107.4')+sl('M79 85 Q85.8 99 84 107.4');
 o+=SL('M37.4 90.4 Q34.6 98 35.6 104 M82.6 90.4 Q85.6 98 84.8 104',hi||'#FFFFFF',1.4,' opacity=".7"');
 return o+P('M31.6 101.6 Q37 99.6 42.4 101.6 L42 105.6 Q37 104 32 105.6Z M78.6 101.6 Q84 99.6 89.4 101.6 L89 105.6 Q84 104 79 105.6Z',cuff)};
const pen66=(x,y,c=CO.bl)=>R(x-1,y-8,2.2,9,c,1)+R(x-1.2,y-9.6,2.6,2.4,dk(c,.2),1)+SL(`M${x+1} ${y-8} v5`,'#C8CCDC',.8);
const pocket66=(x,y,w=8,h=6.4)=>R(x,y,w,h,CO.w2,1.6)+SL(`M${x} ${y+1.4} H${x+w}`,CO.e,.9);
// 彎彎的月亮（r 半徑、rot 轉幾度）；胸前那個大的會閉眼睛睡覺
const moonP66=(x,y,r,c=PJ.mo,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${n(r*10)/10/10})">${P('M2.6 -9.6 A10 10 0 1 0 9.8 4.6 A8.4 8.4 0 0 1 2.6 -9.6Z',c)}</g>`;
const moonBig66=(x,y,r)=>moonP66(x,y,r)+SL(`M${n(x-r*.62)} ${n(y+r*.02)} q${n(r*.16)} ${n(r*.16)} ${n(r*.32)} 0`,'#8A6A3A',r*.11)+SL(`M${n(x-r*.5)} ${n(y+r*.4)} q${n(r*.14)} ${n(r*.12)} ${n(r*.28)} 0`,'#C87A5A',r*.1)+C(x-r*.62,y+r*.26,r*.12,'#FFB0A8',' opacity=".8"');
const starBtn=(x,y,r=1.8)=>P(star5(x,y,r),PJ.st)+C(x,y,r*.3,'#FFFFFF',' opacity=".8"');
// 小放大鏡（拿在右手；hx,hy＝手、朝右上）
const mag66=(hx,hy,k=1)=>`<g class="s66mag" transform="translate(${n(hx)} ${n(hy)}) rotate(-34) scale(${k})">${R(-1.6,-1,3.2,12,'#C8925A',1.6)+R(-2,7,4,5,'#A8744A',1.6)+R(-1.4,-4,2.8,4,'#B8BCD0',1)+
 C(0,-12,8.4,'#9AA4C8')+C(0,-12,6.8,'#E4F6FF',' opacity=".92"')+P('M-4.6 -15 Q-3 -18.4 .6 -18.2','none',' stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"')+C(3,-9,1.2,'#FFFFFF',' opacity=".8"')}</g>`;
const S66DRESS={
 coat32:{shape:'short',c:CO.w,l:CO.w,dk:CO.e,pat:'s66coat',pc:CO.bl,idol:{s51:'coat32',sl:CO.w,se:CO.e,sh:CO.bl}},
 pj32:{shape:'short',c:PJ.c,l:PJ.l,dk:PJ.dk,pat:'s66pj',pc:PJ.st,idol:{s51:'pj32',sl:PJ.c,se:PJ.dk,sh:PJ.wt}}};
const S66BOY={
 b_coat32:{n:'小博士白袍',k:'jacket',c:CO.w,l:CO.w,p:'#8C96D8',s:CO.bl,s51:{t:'coat32'},chapter:66},
 b_pj32:{n:'月亮睡衣',k:'jacket',c:PJ.c,l:PJ.l,p:PJ.c,s:'#FFFFFF',s51:{t:'pj32'},chapter:69}};
S66BOY.coat32=Object.assign({},S66BOY.b_coat32);S66BOY.pj32=Object.assign({},S66BOY.b_pj32);
const S66PAT={
 s66coat:(x,y,c,i)=>{if(i!==0)return '';return SL('M60 106 V138',CO.e,1.4)+pocket66(39,118,10,8)+pocket66(71,118,10,8)+SL('M31.4 131 Q60 139.6 88.6 131',CO.bl,1.8)+SL('M40 110 Q38.6 120 39 128','#FFFFFF',1.6,' opacity=".8"')},
 s66pj:(x,y,c,i)=>{if(i!==0)return '';return [[41,115,3.8,-14],[56,124,4.6,8],[72,115,3.8,-20],[82,127,3.8,14],[40,130,4,20],[68,133.4,3.2,-8]].map(([a,b,r,t])=>moonP66(a,b,r,PJ.mo,t)).join('')+[[49,133],[63,113]].map(([a,b])=>P(star5(a,b,1.4),PJ.wt,' opacity=".85"')).join('')+SL('M30.6 132.6 Q60 141 89.4 132.6',PJ.wt,2)}};
const S66JK={
 // 公主白袍：長袖、粉紅襯衫的小 V 領、白翻領、胸前口袋插一支藍筆、淺藍釦子、小星星徽章
 coat32:(g,D,J)=>{let o=sleeve66(CO.w,CO.e,CO.bl);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',CO.w)+P('M54 78.6 L60 88 L66 78.6 Q60 81 54 78.6Z',CO.pk);
  o+=P('M53 77.6 L60 90 L50.6 86 L46.4 80Z M67 77.6 L60 90 L69.4 86 L73.6 80Z',CO.w2)+SL('M53 77.6 L60 90 L67 77.6',CO.e,1);
  o+=SL('M60 90 V104',CO.e,1.2)+[94,99].map(y=>C(62.4,y,1.2,CO.bl)).join('')+pocket66(65.4,88,7,5.6)+pen66(67.4,89.6)+P(star5(50,95,2.2),'#FFCB4D');
  return o+SL('M47.6 84 Q46.6 90 47.6 96','#FFFFFF',1.2,' opacity=".6"')+SL('M44.2 103.4 H75.8',CO.e,1.2)},
 // 公主月亮睡衣：長袖、白色滾邊小圓領、胸前一個睡著的大月亮、袖口白邊
 pj32:(g,D,J)=>{let o=sleeve66(PJ.c,PJ.dk,PJ.wt,PJ.l);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',PJ.c)+P('M51 77.4 Q60 84 69 77.4 Q66 81.6 60 82.4 Q54 81.6 51 77.4Z',PJ.wt);
  o+=moonBig66(59.4,93.4,7.4)+moonP66(48.6,87,2,PJ.mo,-16)+moonP66(72,98.6,2,PJ.mo,16)+P(star5(71,87.6,1.3),PJ.wt,' opacity=".9"');
  return o+SL('M44.2 103.4 H75.8',PJ.wt,1.6)}};
const S66BOOT={
 coat32:J=>{const fy=166;return [52,66].map(x=>P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,CO.bl)+R(x-3.6,fy-4.6,9.6,2.4,'#FFFFFF',1.2)+hi(x+4,fy-2,2.4,.8,.5)).join('')},
 // 毛毛拖鞋（白色、鞋面一個月亮）
 pj32:J=>{const fy=166;return [52,66].map(x=>E(x+2,fy+.6,8.6,3.6,'#F4F0FF')+P(`M${x-5} ${fy} Q${x+2} ${fy-7} ${x+9} ${fy} Z`,'#FFFFFF')+moonP66(x+2.4,fy-2,2.2)+hi(x-1.6,fy-2.6,1.8,.7,.5)).join('')}};
const S66BJ={
 coat32:(g,F,J)=>P('M39 112 Q37 124 38 132 L47 131 Q45 122 46 114Z M81 112 Q83 124 82 132 L73 131 Q75 122 74 114Z',CO.w)+SL('M38.2 131.6 L46.8 131 M81.8 131.6 L73.2 131',CO.bl,1.4)+
  P('M52 76.6 L60 92 L68 76.6 Q60 80 52 76.6Z',CO.pk)+P('M51 76.4 L60 92 L48.6 88 L43.6 80Z M69 76.4 L60 92 L71.4 88 L76.4 80Z',CO.w2)+SL('M51 76.4 L60 92 L69 76.4',CO.e,1)+
  SL('M60 92 V118',CO.e,1.3)+[98,105,112].map(y=>C(63,y,1.4,CO.bl)).join('')+pocket66(66,90,9,7)+pen66(68.6,92)+pocket66(42,106,9,7)+P(star5(48,96,2.4),'#FFCB4D')+SL('M45 84 Q43.6 92 44.6 100','#FFFFFF',1.4,' opacity=".5"'),
 pj32:(g,F,J)=>P('M50.6 76.4 Q60 84 69.4 76.4 Q66 81 60 82 Q54 81 50.6 76.4Z',PJ.wt)+moonBig66(59.6,98,9.4)+[[46.6,88,2.8,-16],[74,90,2.6,14],[47,111,3,18],[73.4,112,3,-14]].map(([a,b,r,t])=>moonP66(a,b,r,PJ.mo,t)).join('')+P(star5(71,102.6,1.5),PJ.wt,' opacity=".9"')+SL('M39.4 118 Q60 123 80.6 118',PJ.wt,1.8)+
  [[49.6,131,2.8,-12],[70,139,2.8,14],[50.4,147,2.6,10],[70,152,2.2,-10]].map(([a,b,r,t])=>moonP66(a,b,r,PJ.mo,t)).join('')};
const S66BS={
 coat32:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',CO.bl),
 pj32:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',PJ.wt)};
// 道具 mag32（給 look.prop 用；公主右手在 (84,112) 附近、王子 (85,118)）
const S66PROP={mag32:mag66(86,110,1),b_mag32:mag66(87,116,1.05)};
const S66X={DRESS:S66DRESS,BOY:S66BOY,DRESS_NAME:{coat32:'小博士白袍',b_coat32:'小博士白袍',pj32:'月亮睡衣',b_pj32:'月亮睡衣'},PROP:S66PROP,PROP_NAME:{mag32:'小放大鏡'},
 PAT:S66PAT,JK:S66JK,BOOT:S66BOOT,BJ:S66BJ,BS:S66BS,
 ICON:{get mag32(){return svgW('60 74 52 52',mag66(86,110,1.4))}},
 hook:function(){const E=G.__ev;if(typeof E!=='function')return false;
  try{const S51=G.S51;if(S51){if(typeof S51.hook==='function')S51.hook(true);['PAT','JK','BOOT','BJ','BS'].forEach(k=>{if(!S51[k])S51[k]={}});Object.assign(S51.PAT,S66PAT);Object.assign(S51.JK,S66JK);Object.assign(S51.BOOT,S66BOOT);Object.assign(S51.BJ,S66BJ);Object.assign(S51.BS,S66BS)}}catch(e){console.log('s66 tables',e)}
  try{const DR=E('DRESS'),BF=E('BFIT');Object.keys(S66DRESS).forEach(k=>{DR[k]=Object.assign({},S66DRESS[k])});Object.keys(S66BOY).forEach(k=>{BF[k]=Object.assign({},S66BOY[k])})}catch(e){console.log('s66 reg',e)}
  return true}};

/* ---- g_card32：phonics 圖卡（給 A32：ART32.card(word)；字表照 dev/levels12.md 的 25 個字）。100×100、淡色圓底；人物和動物都是全身、頭身相連；圖裡沒有字。
 *   cat cap dog pot top kid hat hot hop big bag bat red pen ten hen bed net fan fin leg log lip lid pet ---- */
const CBG32={cat:'#FFF0DC',cap:'#E4F2FF',dog:'#FFF2E0',pot:'#FFE8E4',top:'#F0EAFF',kid:'#E8F8EC',hat:'#FFF6D8',hot:'#FFE6DC',hop:'#E6F8E4',big:'#EAF2FF',bag:'#FFEAF2',bat:'#EFEAFF',
 red:'#FFE8E8',pen:'#E6F2FF',ten:'#FFF6E0',hen:'#FFF4E4',bed:'#EEF0FF',net:'#E6F8F2',fan:'#FFEEF6',fin:'#E2F4FF',leg:'#F0F8E6',log:'#F6EEE2',lip:'#FFEEF2',lid:'#EEF6FF',pet:'#FFF2E6'};
// 小朋友（全身）：用遊戲裡小朋友 MK human 的畫法（圓臉、大眼睛、粉紅腮紅，頭身相連）；leg 腿旁邊有柔柔的光、lip 粉紅嘴唇
const kidC32=(o={})=>o.pose==='wave'?MK('human',{pose:'wave',cl:'#7ED67A',hairS:'boy',happy:1}):
 o.pose==='one'?(()=>{const sk='#F6CDB6',q=.8;   // 腿長一點、抬起一隻腳，看得清楚「腳」
   return shd(48,95,15,2.6)+E(56,84,26,13,'#FFE27A',' opacity=".6"')+SL('M45 66 V89',sk,7.4)+SL('M45 84 V89','#FFFFFF',7.6)+E(43.6,92,6.2,3.4,'#FF7E7E')+SL('M55 66 L69 80',sk,7.4)+SL('M66.4 77.4 L69.4 80.4','#FFFFFF',7.6)+`<g transform="rotate(-42 73 84)">${E(73,84,6.2,3.4,'#FF7E7E')}</g>`+
    `<g class="rd4tw">${P(star5(86,70,4.4),'#FFB84A')+P(star5(28,82,3.6),'#FFB84A')+P(star5(84,88,2.6),'#FF9AB8')}</g>`+T(50-50*q,0,q,MK('human',{cl:'#FFA552',hairS:'pony',happy:1,shoe:'none'}).replace(/<ellipse[^>]*fill="#3A2A5A"[^>]*\/>/,''))})():
 MK('human',{cl:'#FF9AB8',hairS:'bob',headX:P('M45.6 43 Q48 41.4 50 42.5 Q52 41.4 54.4 43 Q50 47.8 45.6 43Z','#FF7C9C')+SL('M46.4 43.2 Q50 44.5 53.6 43.2','#E0567E',.7)+`<circle cx="50" cy="44.2" r="7" fill="none" stroke="#FFC23C" stroke-width="1.1" stroke-dasharray="1.6 2" stroke-linecap="round"/>`})+`<g class="rd4tw">${P(heartP(75,34,4.4),'#FF8FB8')+P(star5(26,30,3.6),'#FFD25A')}</g>`;
const CARD32={
 cat:()=>shd(50,94,22,3)+P('M66 82 Q86 80 82 62 Q80 56 76 60 Q80 72 64 76Z','#FFB25C')+E(48,74,18,16,'#FFB25C')+E(48,78,10,10,'#FFE2B8')+E(40,90,6,4,'#FFB25C')+E(56,90,6,4,'#FFB25C')+P('M32 34 L34 16 L44 28Z M68 34 L66 16 L56 28Z','#FFB25C')+P('M35 30 L36 21 L41 28Z M65 30 L64 21 L59 28Z','#FFC8D4')+C(50,40,17,'#FFB25C')+SL('M42 26 l2 6 M50 24 v6 M58 26 l-2 6','#E88A3A',1.6)+eye(44,40,2.2,2.6)+eye(56,40,2.2,2.6)+E(50,45,2,1.4,'#FF8FA0')+smile(47.6,47,2.4,1.6,'#8A4A3A',1.2)+smile(52.4,47,2.4,1.6,'#8A4A3A',1.2)+SL('M34 44 h-8 M34 47 l-7 2 M66 44 h8 M66 47 l7 2','#C88A5A',1)+cheek(40,46,2.4,.6)+cheek(60,46,2.4,.6)+hi(42,30,4,2,.4),
 dog:()=>shd(50,94,22,3)+P('M66 80 Q80 76 78 64','none',' stroke="#F2DCC0" stroke-width="6" stroke-linecap="round"')+E(50,74,18,16,'#F2DCC0')+E(50,78,10,10,'#FFF6EA')+E(41,90,6,4,'#F2DCC0')+E(59,90,6,4,'#F2DCC0')+C(50,40,17,'#F2DCC0')+E(33,42,6,11,'#C89A6A',' transform="rotate(16 33 42)"')+E(67,42,6,11,'#C89A6A',' transform="rotate(-16 67 42)"')+E(50,48,8,6,'#FFF6EA')+eye(44,38,2.2,2.6)+eye(56,38,2.2,2.6)+E(50,45,2.6,2,'#5A3A3A')+P('M47 50 Q50 54 53 50Z','#FF8FA0')+cheek(40,46,2.4,.6)+cheek(60,46,2.4,.6)+R(40,56,20,4,'#FF8A80',2)+C(50,60,2.4,'#FFD84D')+hi(42,30,4,2,.4),
 hen:()=>shd(50,94,22,3)+SL('M44 82 V92 M56 82 V92','#FFA552',2.4)+SL('M40 93 h8 M52 93 h8','#FFA552',2)+P('M28 66 Q26 44 46 42 Q50 30 60 34 Q70 40 66 52 Q78 54 76 68 Q72 84 50 84 Q30 84 28 66Z','#FFFFFF')+E(48,66,12,8,'#F2EEE8',' transform="rotate(-20 48 66)"')+P('M58 30 Q60 22 64 28 Q68 22 69 30 Q72 28 70 34Z','#FF6F6F')+P('M68 42 L78 45 L68 48Z','#FFC93C')+E(67,50,2.4,3.4,'#FF6F6F')+eye(62,40,2,2.4)+cheek(58,46,2.4,.6)+P('M28 60 Q16 52 20 66 Q24 70 30 68Z','#F2EEE8')+hi(40,52,6,3,.5),
 bat:()=>shd(50,92,18,3)+P('M50 54 Q34 34 14 40 Q20 46 18 52 Q26 50 28 58 Q34 54 40 62Z M50 54 Q66 34 86 40 Q80 46 82 52 Q74 50 72 58 Q66 54 60 62Z','#A98CF2')+P('M50 54 Q36 40 20 42 Q26 48 26 52 Q32 52 34 58 Q38 56 42 60Z M50 54 Q64 40 80 42 Q74 48 74 52 Q68 52 66 58 Q62 56 58 60Z','#C8B4FF')+E(50,64,13,15,'#8E72DE')+E(50,68,8,9,'#C8B4FF')+P('M40 44 L42 32 L48 42Z M60 44 L58 32 L52 42Z','#8E72DE')+eye(45,58,2.2,2.6)+eye(55,58,2.2,2.6)+smile(50,63,3,2,'#3A2A5A',1.4)+R(46.6,63.4,1.8,2,'#FFFFFF',.5)+R(51.6,63.4,1.8,2,'#FFFFFF',.5)+cheek(42,62,2.2,.6)+cheek(58,62,2.2,.6)+SL('M45 79 v6 M55 79 v6','#8E72DE',2.4)+hi(44,52,3,1.6,.4),
 pet:()=>shd(50,94,22,3)+E(50,70,20,20,'#F2B872')+E(50,74,12,12,'#FFF4E2')+C(34,46,6,'#F2B872')+C(66,46,6,'#F2B872')+C(34,46,3.4,'#FFC8D4')+C(66,46,3.4,'#FFC8D4')+C(50,54,15,'#F2B872')+E(50,60,9,6,'#FFF4E2')+eye(44,52,2.2,2.6)+eye(56,52,2.2,2.6)+E(50,58,1.8,1.4,'#FF8FA0')+cheek(40,58,2.6,.6)+cheek(60,58,2.6,.6)+E(50,70,5,6,'#C89A5A')+C(45,68,3,'#F2B872')+C(55,68,3,'#F2B872')+E(42,90,6,3,'#FFB0C0')+E(58,90,6,3,'#FFB0C0')+hi(42,44,4,2,.4),
 big:()=>shd(46,94,32,3.4)+R(26,64,10,26,'#9CB8E0',4)+R(56,64,10,26,'#9CB8E0',4)+E(46,60,28,20,'#AFC8EC')+R(38,66,10,24,'#AFC8EC',4)+R(64,66,10,24,'#AFC8EC',4)+E(46,64,18,10,'#C4D6F2')+P('M72 50 Q90 54 86 78 Q84 84 80 80 Q82 62 70 60Z','#AFC8EC')+C(68,44,16,'#AFC8EC')+E(56,42,9,13,'#C4D6F2')+eye(70,40,2.2,2.6)+cheek(74,48,2.6,.6)+hi(60,36,5,2.4,.4)+T(16,88,1,shd(0,4,6,1.4)+E(0,0,6,5,'#C8C0C8')+C(-4,-5,2.6,'#C8C0C8')+C(3,-5,2.6,'#C8C0C8')+C(-1,-2,.8,'#2A1E36')+C(2,-2,.8,'#2A1E36')),
 hop:()=>`<path d="M14 84 Q30 40 50 50" stroke="#B8E8C4" stroke-width="3" fill="none" stroke-dasharray="3 5" stroke-linecap="round"/>`+shd(60,94,14,2.4,.1)+T(58,52,1,E(0,8,16,12,'#6CCB5F')+E(0,12,9,7,'#C8F0B8')+P('M-12 12 Q-26 24 -20 32 Q-14 30 -10 22Z M12 12 Q26 24 20 32 Q14 30 10 22Z','#5DBE5A')+C(-8,-6,6,'#6CCB5F')+C(8,-6,6,'#6CCB5F')+C(-8,-6,4,'#FFFFFF')+C(8,-6,4,'#FFFFFF')+C(-7,-5.6,2.2,'#2A1E36')+C(9,-5.6,2.2,'#2A1E36')+smile(0,6,6,3,'#2E7A3A',1.6)+cheek(-10,4,2.4,.6)+cheek(10,4,2.4,.6)+SL('M-10 18 Q-18 22 -22 18 M10 18 Q18 22 22 18','#5DBE5A',3))+`<g class="rd4tw">${P(star5(82,30,4),'#FFE08A')}</g>`,
 fin:()=>shd(48,92,26,3)+T(48,56,1,P('M-30 0 Q-14 -22 10 -16 Q28 -10 32 0 Q28 10 10 16 Q-14 22 -30 0Z','#5EC2F2')+P('M30 0 L46 -16 Q42 0 46 16Z','#5EC2F2')+P('M-4 -18 Q4 -36 18 -32 Q12 -22 10 -16Z','#FFA552')+E(-4,6,16,7,'#9ADCF8')+eye(-18,-3,2.6,3)+smile(-24,4,3,2,'#2A5A8A',1.4)+cheek(-16,4,2.4,.6)+SL('M2 -10 q4 10 0 20 M10 -10 q4 10 0 20','#FFFFFF',1.6,' opacity=".5"'))+`<g class="rd4tw">${C(62,26,9,'none',' stroke="#FFE08A" stroke-width="2.4" stroke-dasharray="3 4"')+P(star5(74,18,3.4),'#FFE08A')}</g>`+[[20,24,3],[16,36,2]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"')).join(''),
 kid:()=>kidC32({pose:'wave',sh:'#7ED67A'}),
 leg:()=>kidC32({pose:'one',sh:'#FFA552'}),
 lip:()=>kidC32({pose:'lip',sh:'#FF9AB8'}),
 cap:()=>shd(50,80,30,3)+P('M22 62 Q20 30 50 28 Q80 30 78 62Z','#5EC2F2')+P('M50 28 Q36 32 34 62 H50Z','#8ED4F8')+P('M18 62 H90 Q92 70 80 70 H22 Q16 68 18 62Z','#3A9AD8')+C(50,28,3.4,'#FFFFFF')+P(star5(48,48,7),'#FFFFFF')+hi(36,38,4,8,.35,-20),
 pot:()=>shd(50,88,32,3)+R(20,40,60,42,'#FF7E7E',10)+R(20,40,60,10,'#FF9A9A',6)+R(10,46,12,6,'#E85A5A',3)+R(78,46,12,6,'#E85A5A',3)+P('M18 40 Q50 22 82 40Z','#FFB0A8')+R(44,24,12,6,'#E85A5A',3)+E(50,64,8,6,'#FFFFFF',' opacity=".5"')+hi(28,52,3,10,.4),
 top:()=>shd(50,90,18,3)+`<g class="rd4tw">${SL('M18 56 q-6 6 0 12 M82 56 q6 6 0 12','#C8B4FF',2.4)}</g>`+P('M50 88 L30 56 Q30 40 50 38 Q70 40 70 56Z','#A98CF2')+P('M50 88 L36 58 Q40 46 50 46Z','#FFD84D')+P('M50 88 L64 58 Q60 46 50 46Z','#FF7E7E')+E(50,50,20,6,'#7ED67A')+R(47,22,6,18,'#FFA552',3)+C(50,22,4,'#FF7E7E')+hi(40,48,3,1.4,.6),
 hat:()=>shd(50,80,36,3.4)+E(50,68,40,12,'#FFD86A')+E(50,66,40,11,'#FFE48A')+P('M28 66 Q28 34 50 34 Q72 34 72 66Z','#FFD86A')+R(28,54,44,8,'#FF8FB8',3)+T(66,56,1,[0,72,144,216,288].map(a=>C(4*Math.cos(a*D2R),4*Math.sin(a*D2R),3.4,'#FFFFFF')).join('')+C(0,0,2.6,'#FFCB4D'))+hi(38,42,4,7,.4,-20),
 hot:()=>shd(50,90,26,3)+`<g class="rd4bob">${SL('M38 32 q-6 -8 0 -14 q6 -6 0 -14 M50 30 q-6 -8 0 -14 q6 -6 0 -14 M62 32 q-6 -8 0 -14 q6 -6 0 -14','#FFB0A0',3)}</g>`+R(28,40,40,46,'#FF7E7E',10)+P('M68 50 Q84 50 82 64 Q80 76 66 72','none',' stroke="#FF7E7E" stroke-width="6" stroke-linecap="round"')+E(48,42,20,5,'#A8603A')+E(48,42,16,3.4,'#C87848')+P(heartP(48,64,7),'#FFFFFF',' opacity=".85"')+hi(34,52,3,9,.4),
 bag:()=>shd(50,90,26,3)+P('M38 30 Q38 16 50 16 Q62 16 62 30','none',' stroke="#E86A9A" stroke-width="5"')+R(24,28,52,58,'#FF8FB8',14)+R(32,54,36,24,'#FFB8D2',8)+R(32,54,36,6,'#FF6FA0',3)+C(50,64,3,'#FFFFFF')+R(24,40,6,30,'#E86A9A',3)+R(70,40,6,30,'#E86A9A',3)+P(star5(50,40,5),'#FFE08A')+hi(32,36,3,8,.4),
 red:()=>shd(50,93,12,2.2)+SL('M50 66 Q44 76 51 82 Q56 88 50 93','#C88A8A',1.8)+(()=>{const g=uid('rb');return `<defs>${rg(g,[[0,'#FF9A94'],[.45,'#FF5A5A'],[1,'#E83E48']],.38,.3,.8)}</defs>`+`<g class="rd4bob">${P('M50 62 Q24 50 24 32 Q24 8 50 8 Q76 8 76 32 Q76 50 50 62Z',`url(#${g})`)+P('M45.6 66.6 L50 60.6 L54.4 66.6 Q50 68.6 45.6 66.6Z','#E83E48')+hi(38,22,6,9,.6,28)+hi(33,36,2.2,3.4,.45,20)}</g>`})(),
 pen:()=>shd(50,86,24,3)+`<g transform="rotate(-38 50 50)">${R(44,12,12,62,'#5EC2F2',5)+R(44,12,12,14,'#3A9AD8',5)+P('M44 74 L50 88 L56 74Z','#FFE8C8')+P('M48.4 84 L50 88 L51.6 84Z','#2A3A5A')+R(56,16,3,24,'#C8D8E8',1.4)+hi(47,30,1.4,10,.5)}</g>`+`<path d="M22 86 Q30 80 38 86 Q46 92 54 86" stroke="#5EC2F2" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 ten:()=>R(12,28,76,44,'#FFFFFF',8)+R(12,28,76,44,'none',8,' stroke="#E8C890" stroke-width="2.4"')+SL('M12 50 H88 M27.2 28 V72 M42.4 28 V72 M57.6 28 V72 M72.8 28 V72','#E8C890',1.6)+[...Array(10)].map((_,i)=>C(19.6+(i%5)*15.2,39+Math.floor(i/5)*22,5.6,RB32[i%6])+hi(17.6+(i%5)*15.2,37+Math.floor(i/5)*22,1.6,1,.6)).join(''),
 bed:()=>shd(50,86,36,3)+R(14,40,8,44,'#C8925A',3)+R(78,52,8,32,'#C8925A',3)+R(16,60,68,16,'#E8B878',4)+R(18,52,64,12,'#FFFFFF',5)+R(40,50,42,16,'#A98CF2',6)+R(40,50,42,5,'#C8B4FF',3)+[50,62,74].map(x=>P(star5(x,60,2.6),'#FFE08A')).join('')+E(28,52,9,6,'#FFFFFF')+E(28,52,9,6,'none',' stroke="#E8E0F4" stroke-width="1.2"')+hi(20,46,1.4,6,.4),
 net:()=>shd(50,90,24,3)+`<g transform="rotate(-24 50 50)">${R(47,46,6,46,'#E8B878',3)+E(50,30,20,18,'#FFFFFF',' opacity=".6"')+E(50,30,20,18,'none',' stroke="#5EC2F2" stroke-width="3.4"')+SL('M34 22 L66 38 M34 38 L66 22 M42 14 L46 46 M54 14 L58 46','#9ADCF8',1.2)+P('M32 34 Q50 56 68 34','none',' stroke="#9ADCF8" stroke-width="1.6"')}</g>`+`<g class="rd4tw">${T(78,22,1,E(-4,-2,4.4,3.4,'#FFB8D4',' transform="rotate(-25 -4 -2)"')+E(4,-2,4.4,3.4,'#FFB8D4',' transform="rotate(25 4 -2)"')+R(-.6,-6,1.2,8,'#6A4A5A',.6))}</g>`,
 fan:()=>shd(50,88,24,3)+[...Array(7)].map((_,i)=>{const a=(-60+i*20)*D2R,a2=(-60+(i+1)*20)*D2R;return P(`M50 80 L${n(50+40*Math.sin(a))} ${n(80-40*Math.cos(a))} A40 40 0 0 1 ${n(50+40*Math.sin(a2))} ${n(80-40*Math.cos(a2))}Z`,i%2?'#FFFFFF':RB32[i%6])}).join('').replace(/^/,'')+P('M50 80 L15 60 L22 52Z','none')+C(50,80,4,'#C8925A')+P('M44 80 L50 92 L56 80Z','#C8925A')+E(50,50,8,4,'#FFFFFF',' opacity=".3"'),
 log:()=>shd(50,84,34,3)+R(18,48,58,30,'#C8925A',15)+E(76,63,12,15,'#E8B878')+E(76,63,8,10,'#D8A060','')+E(76,63,4,5,'#E8B878')+SL('M26 56 H62 M24 68 H58','#A8743A',1.6,' opacity=".6"')+SL('M40 48 Q40 36 48 34','#5DBE5A',2.4)+E(50,32,6,3.4,'#7ED67A',' transform="rotate(-20 50 32)"')+E(40,36,5,3,'#62C25E',' transform="rotate(30 40 36)"')+hi(28,52,8,2,.3),
 lid:()=>shd(50,90,22,3)+R(30,50,40,38,'#BFE6FA',8)+R(30,50,40,38,'#FFFFFF',8,' opacity=".25"')+E(50,72,14,8,'#FF9AB8')+R(28,46,44,8,'#9AD0F0',3)+`<g class="rd4bob">${T(50,26,1,E(0,4,24,5,'#FF7E7E')+R(-24,-2,48,8,'#FF7E7E',4)+R(-5,-8,10,6,'#E85A5A',3)+hi(-12,0,6,1.4,.5))}</g>`+P(star5(78,40,3.4),'#FFE08A')+P(star5(22,36,2.6),'#FFE08A')};
const card32=w=>{const f=CARD32[w];if(!f)return '';return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="a32xcard a32xcard-${w}" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="${CBG32[w]||'#F4F0FA'}"/>${f()}</svg>`};

/* ---- g_dental32：小牙醫刷刷牙用的圖（給 A32）。全部圓潤、卡通，不畫牙齦細節、不畫血、不畫針筒。
 *   ART32.dental(animal,state)：animal＝dog cat bear bunny hippo beaver（陸地）otter dolphin seal（海底）；100×100。
 *     sit＝坐牙醫椅全身（會眨眼）；open／smile／scared＝鏡頭拉近的半身：坐在牙醫椅上，看得到頭、肩膀、圍兜、身體、椅背和扶手（頭身相連，不只畫頭）。
 *     open 張大嘴（可以刷），smile 刷完拿小鏡子笑，scared 怕怕、伸手握住主角的手。三個狀態構圖一樣，嘴巴位置 MG32。
 *   ART32.germ(k)：糖糖小細菌（亮亮的顏色、毛茸茸、調皮不可怕，沒有尖刺），k＝0～5。
 *   ART32.dentBG(kind,W,H)：room 幼兒園牙醫角／sea 海底牙醫站（預設 800×450，H>W 直放重排）；前中背景＋會動的小生命，中間下方留給病人和嘴巴特寫。ART32.dentChair()：牙醫椅 100×100。
 *   ART32.teeth(n,brushed)：疊在 open 上的牙齒（上下各 n/2 顆，位置跟 open 的嘴巴對齊），class 'a32xtooth' data-i 可以點。 ---- */
const DTA={dog:{c:'#F2DCC0',c2:'#D8B890',ear:'floppy',ec:'#C89A6A'},cat:{c:'#FFC98A',c2:'#E8A060',ear:'pointy'},bear:{c:'#C8946A',c2:'#A07048',ear:'round'},bunny:{c:'#FFFFFF',c2:'#E2DCEC',ear:'long'},
 hippo:{c:'#E2BCEA',c2:'#C49AD2',ear:'small',wide:1},beaver:{c:'#C8945E',c2:'#A06E40',ear:'round',buck:1},otter:{c:'#B8926E',c2:'#94704E',ear:'small',whisk:1,face:'#F2E2D0'},dolphin:{c:'#9CC8F0',c2:'#6EA2DC',ear:'none',snout:1,face:'#E8F4FF'},seal:{c:'#BCC8D8',c2:'#96A4BA',ear:'none',whisk:1,face:'#EEF2F8',spot:1}};
const dEars=(a,cx,cy,r)=>{const A=DTA[a]||DTA.dog;const c=A.c,c2=A.c2;
 if(A.ear==='floppy')return E(cx-r*.9,cy+r*.1,r*.32,r*.6,A.ec||c2,` transform="rotate(16 ${n(cx-r*.9)} ${n(cy+r*.1)})"`)+E(cx+r*.9,cy+r*.1,r*.32,r*.6,A.ec||c2,` transform="rotate(-16 ${n(cx+r*.9)} ${n(cy+r*.1)})"`);
 if(A.ear==='pointy')return P(`M${n(cx-r*.85)} ${n(cy-r*.3)} L${n(cx-r*.7)} ${n(cy-r*1.15)} L${n(cx-r*.2)} ${n(cy-r*.8)}Z M${n(cx+r*.85)} ${n(cy-r*.3)} L${n(cx+r*.7)} ${n(cy-r*1.15)} L${n(cx+r*.2)} ${n(cy-r*.8)}Z`,c)+P(`M${n(cx-r*.72)} ${n(cy-r*.5)} L${n(cx-r*.66)} ${n(cy-r*.95)} L${n(cx-r*.36)} ${n(cy-r*.76)}Z M${n(cx+r*.72)} ${n(cy-r*.5)} L${n(cx+r*.66)} ${n(cy-r*.95)} L${n(cx+r*.36)} ${n(cy-r*.76)}Z`,'#FFC8D4');
 if(A.ear==='round')return C(cx-r*.72,cy-r*.72,r*.3,c2)+C(cx+r*.72,cy-r*.72,r*.3,c2)+C(cx-r*.72,cy-r*.72,r*.16,'#F2C8A8')+C(cx+r*.72,cy-r*.72,r*.16,'#F2C8A8');
 if(A.ear==='long')return E(cx-r*.34,cy-r*1.2,r*.22,r*.62,c)+E(cx+r*.34,cy-r*1.2,r*.22,r*.62,c)+E(cx-r*.34,cy-r*1.16,r*.1,r*.44,'#FFC8D4')+E(cx+r*.34,cy-r*1.16,r*.1,r*.44,'#FFC8D4');
 if(A.ear==='small')return C(cx-r*.7,cy-r*.76,r*.2,c2)+C(cx+r*.7,cy-r*.76,r*.2,c2);return ''};
// 臉（cx,cy 中心、r 半徑；mouth＝smile／open／oh；eyes＝open／happy／up／worry）
function dFace(a,cx,cy,r,mouth,eyes){const A=DTA[a]||DTA.dog,n5=window.D5&&!window.C5off?D5.face(DTA[a]?a:'dog',cx,cy,r,mouth,eyes):'';if(n5)return n5+dMouth(A,cx,cy,r,mouth);const g=uid('df');let d=`<defs>${rg(g,[[0,lt(A.c,.3)],[.6,A.c],[1,A.c2]],.38,.32,.8)}</defs>`+dEars(a,cx,cy,r)+C(cx,cy,r,`url(#${g})`)+hi(cx-r*.4,cy-r*.55,r*.26,r*.12,.45,-20);
 if(A.face)d+=E(cx,cy+r*.28,r*.62,r*.5,A.face);if(A.spot)d+=[[-.5,-.5,.08],[.56,-.4,.06],[.3,-.72,.05]].map(([a2,b2,k2])=>C(cx+r*a2,cy+r*b2,r*k2,A.c2,' opacity=".7"')).join('');if(A.wide)d+=E(cx,cy+r*.36,r*.7,r*.44,lt(A.c,.25));
 const ey=cy-r*.18,ex=r*.36;
 if(eyes==='happy')d+=happyEyes(cx-ex,cx+ex,ey,r*.12);
 else if(eyes==='worry')d+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(cx-ex,ey,r*.1,r*.13)+eye(cx+ex,ey,r*.1,r*.13)}</g>`+SL(`M${n(cx-ex-r*.14)} ${n(ey-r*.24)} L${n(cx-ex+r*.12)} ${n(ey-r*.3)} M${n(cx+ex+r*.14)} ${n(ey-r*.24)} L${n(cx+ex-r*.12)} ${n(ey-r*.3)}`,'#5A4A6A',r*.05);
 else if(eyes==='up')d+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(cx-ex,ey-r*.04,r*.1,r*.13)+eye(cx+ex,ey-r*.04,r*.1,r*.13)}</g>`;
 else d+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(cx-ex,ey,r*.11,r*.14)+eye(cx+ex,ey,r*.11,r*.14)}</g>`;
 d+=cheek(cx-r*.58,cy+r*.14,r*.14,.6)+cheek(cx+r*.58,cy+r*.14,r*.14,.6);
 if(A.snout)d+=E(cx,cy+r*.34,r*.36,r*.22,lt(A.c,.2));
 if(!A.snout&&!A.wide)d+=E(cx,cy+r*.06,r*.12,r*.09,'#6A4A4A');else if(A.wide)d+=E(cx-r*.18,cy+r*.18,r*.06,r*.05,'#A880B8')+E(cx+r*.18,cy+r*.18,r*.06,r*.05,'#A880B8');
 if(A.whisk)d+=SL(`M${n(cx-r*.3)} ${n(cy+r*.12)} l${n(-r*.4)} ${n(-r*.06)} M${n(cx-r*.3)} ${n(cy+r*.2)} l${n(-r*.4)} ${n(r*.06)} M${n(cx+r*.3)} ${n(cy+r*.12)} l${n(r*.4)} ${n(-r*.06)} M${n(cx+r*.3)} ${n(cy+r*.2)} l${n(r*.4)} ${n(r*.06)}`,'#8A6A4A',r*.03,' opacity=".7"');
 return d+dMouth(A,cx,cy,r,mouth)}
function dMouth(A,cx,cy,r,mouth){let d='';const my=cy+r*.38;
 if(mouth==='big'){const m2=cy+r*.28;d+=P(`M${n(cx-r*.56)} ${n(m2)} Q${n(cx)} ${n(m2-r*.14)} ${n(cx+r*.56)} ${n(m2)} Q${n(cx+r*.52)} ${n(m2+r*.7)} ${n(cx)} ${n(m2+r*.72)} Q${n(cx-r*.52)} ${n(m2+r*.7)} ${n(cx-r*.56)} ${n(m2)}Z`,'#8A3A54')+E(cx,m2+r*.5,r*.3,r*.14,'#FF9AB0')+hi(cx+r*.1,m2+r*.46,r*.08,r*.03,.35)}
 else if(mouth==='open'){d+=P(`M${n(cx-r*.46)} ${n(my-r*.08)} Q${n(cx)} ${n(my-r*.2)} ${n(cx+r*.46)} ${n(my-r*.08)} Q${n(cx+r*.42)} ${n(my+r*.5)} ${n(cx)} ${n(my+r*.52)} Q${n(cx-r*.42)} ${n(my+r*.5)} ${n(cx-r*.46)} ${n(my-r*.08)}Z`,'#8A3A54')+E(cx,my+r*.36,r*.24,r*.12,'#FF9AB0')}
 else if(mouth==='oh')d+=E(cx,my+r*.06,r*.1,r*.12,'#8A3A54');
 else d+=P(`M${n(cx-r*.26)} ${n(my-r*.02)} Q${n(cx)} ${n(my+r*.3)} ${n(cx+r*.26)} ${n(my-r*.02)} Q${n(cx)} ${n(my+r*.08)} ${n(cx-r*.26)} ${n(my-r*.02)}Z`,'#8A3A54')+R(cx-r*.16,my,r*.32,r*.08,'#FFFFFF',r*.03);
 if(A.buck&&mouth!=='open'&&mouth!=='big')d+=R(cx-r*.1,my+r*.02,r*.09,r*.14,'#FFFFFF',r*.02)+R(cx+r*.01,my+r*.02,r*.09,r*.14,'#FFFFFF',r*.02);
 return d}
// 張嘴特寫（open）的嘴巴位置；ART32.teeth 的牙齒跟它對齊
const MG32={cx:50,cy:38,r:29};
const teeth32=(n2=10,brushed=false,G=MG32)=>{const cx=G.cx,cy=G.cy,r=G.r,my=cy+r*.28;let d='';const half=Math.max(2,Math.min(8,Math.round(n2/2))),span=r*.84,w=span/half,h=r*.19;
 for(let row=0;row<2;row++)for(let i=0;i<half;i++){const x=cx-span/2+w*(i+.5),u=(x-cx)/(r*.56),tt=(x-(cx-r*.56))/(r*1.12);
  const y=row?my+r*.68*Math.sqrt(Math.max(0,1-u*u))-h-r*.03:my-r*.28*tt*(1-tt)+r*.02;
  d+=`<g class="a32xtooth" data-i="${row*half+i}">${R(x-w*.45,y,w*.9,h,'#FFFFFF',w*.3)+R(x-w*.45,row?y:y+h*.72,w*.9,h*.28,'#EEF4FA',w*.14)+hi(x-w*.15,y+h*.38,w*.1,h*.2,.75)}</g>`}
 if(brushed)d+=`<g class="rd4tw">${[[cx-r*.3,my+r*.06],[cx+r*.34,my+r*.1],[cx+r*.04,my+r*.62]].map(([x,y])=>P(star5(x,y,r*.08),'#FFF2A8')).join('')}</g>`;return d};
const dentChairIn=()=>shd(50,94,36,3.4)+R(46,70,8,22,'#C8CCDC',2)+E(50,92,20,4,'#B8BCD0')+P('M18 62 Q16 50 26 50 H70 Q80 50 82 60 L84 70 H20Z','#7CD8C0')+P('M60 22 Q58 14 66 14 H74 Q80 14 80 22 V60 H62Z','#7CD8C0')+P('M60 22 Q58 14 66 14 H74 Q72 16 70 22 V60 H62Z','#A8EAD8')+R(16,58,10,6,'#5CC4A8',3)+R(80,58,10,6,'#5CC4A8',3)+SL('M80 20 Q90 6 76 2 Q64 0 60 8','#C8CCDC',2.4)+E(58,10,8,5,'#FFF2B0')+E(58,10,5,3,'#FFFFFF');
// 鏡頭拉近的半身：椅背、頭枕、扶手、身體、圍兜、手（頭畫在最上面，跟身體連在一起）
const cuBody=(a,st)=>{const A=DTA[a]||DTA.dog,c=A.c,c2=A.c2,gb=uid('cb'),gc=uid('cc');
 let d=`<defs>${lg(gc,[[0,'#B4F0DE'],[1,'#68C9B0']])}${rg(gb,[[0,lt(c,.3)],[.6,c],[1,c2]],.45,.3,.9)}</defs>`;
 d+=R(12,46,76,62,`url(#${gc})`,18)+hi(20,58,3.4,12,.35)+R(20,0,60,36,`url(#${gc})`,16)+hi(28,6,7,2.4,.45);
 d+=R(-2,80,28,11,'#5CC4A8',5.5)+R(74,80,28,11,'#5CC4A8',5.5)+hi(7,82,6,1.6,.45)+hi(83,82,6,1.6,.45);
 d+=P('M21 106 Q19 74 31 64 Q50 56 69 64 Q81 74 79 106Z',`url(#${gb})`);
 d+=P('M31 67 Q18 71 13 81 Q13 87 19 86 Q24 78 34 75Z',c)+E(16,83,6.4,4.4,c2)+hi(14,81.6,2,1,.4);
 if(st==='scared')d+=P('M69 67 Q80 64 85 57 Q90 60 89 65 Q83 73 67 75Z',c)+R(93,50,14,15,'#FFB8CC',6)+E(88,60,5.6,4.4,c2)+C(91.5,58.5,4.6,'#FFE4D4')+hi(90,57,1.6,1,.6);
 else if(st==='smile')d+=P('M69 67 Q82 67 84 58 Q88 56 90 59 Q88 73 67 75Z',c)+R(85,45,3,12,'#FFCB4D',1.5)+C(86.5,39,8.6,'#FFCB4D')+C(86.5,39,6.8,'#DFF4FF')+hi(84.6,36.6,2,3,.85,-20)+E(87,57,5,4,c2);
 else d+=P('M69 67 Q82 71 87 81 Q87 87 81 86 Q76 78 66 75Z',c)+E(84,83,6.4,4.4,c2)+hi(82,81.6,2,1,.4);
 d+=P('M33 64 Q50 72 67 64 L70 91 Q60 97 50 97 Q40 97 30 91Z','#C6EAFB')+SL('M30.6 90.6 Q40 96.4 50 96.4 Q60 96.4 69.4 90.6','#8FCFF2',1.8)+[[38,84],[62,84],[50,92]].map(([x,y])=>C(x,y,1.2,'#FFFFFF',' opacity=".8"')).join('')+
  P('M44 76 Q44 71.6 47 71.6 Q50 72.6 53 71.6 Q56 71.6 56 76 Q56 82 54 87.6 Q53 89.6 52 87.6 L50 82.6 L48 87.6 Q47 89.6 46 87.6 Q44 82 44 76Z','#FFFFFF')+hi(47,75,1.2,2,.9)+
  SL('M33 64 Q50 59 67 64','#9AB0C8',.9)+C(34,64.4,1.6,'#9AB0C8')+C(66,64.4,1.6,'#9AB0C8')+hi(38,68,4,1.4,.45);
 return d};
const DENT={
 dental:(a,st)=>{a=DTA[a]?a:'dog';st=st||'sit';let d='';
  if(st==='sit'){const A=DTA[a];const g=uid('db'),s5=window.D5&&!window.C5off?D5.sit(a):'';if(s5)d+=dentChairIn()+s5;else d+=dentChairIn()+`<defs>${rg(g,[[0,lt(A.c,.3)],[.6,A.c],[1,A.c2]],.38,.3,.8)}</defs>`+E(46,66,16,12,`url(#${g})`)+E(46,70,9,7,lt(A.c,.4))+E(36,76,5,3.4,A.c2)+E(56,76,5,3.4,A.c2)+C(32,60,4.4,A.c)+C(60,60,4.4,A.c)+P('M34 58 Q46 66 58 58 L56 64 Q46 70 36 64Z','#BFE6FA')+dFace(a,46,40,15,'smile','open')}
  else{const G=MG32;d+=cuBody(a,st);
   if(st==='open')d+=dFace(a,G.cx,G.cy,G.r,'big','up')+teeth32(10,false,G);
   else if(st==='smile')d+=dFace(a,G.cx,G.cy,G.r,'smile','happy')+`<g class="rd4tw">${[[14,18],[74,10],[10,56]].map(([x,y])=>P(star5(x,y,4),'#FFF2A8')).join('')}</g>`;
   else d+=dFace(a,G.cx,G.cy,G.r,'oh','worry')}
  return svgW('0 0 100 100',d,'a32xdent a32xdent-'+a+' a32xdent-'+st)},
 germ:k=>{k=(k|0)%6;const c=['#8EDB6A','#FF9AC8','#FFB65C','#7CCCF6','#B9A0FF','#FFD65A'][k],g=uid('gm'),cx=50,cy=54;
  const fz=(R0,N,amp,ph)=>{let q='';for(let i=0;i<N;i++){const a0=i/N*Math.PI*2+ph,a1=(i+1)/N*Math.PI*2+ph,am=(a0+a1)/2;q+=(i?'':`M${n(cx+R0*Math.cos(a0))} ${n(cy+R0*Math.sin(a0))}`)+` Q${n(cx+(R0+amp*2)*Math.cos(am))} ${n(cy+(R0+amp*2)*Math.sin(am))} ${n(cx+R0*Math.cos(a1))} ${n(cy+R0*Math.sin(a1))}`}return q+'Z'};
  let s=`<defs>${rg(g,[[0,lt(c,.55)],[.62,lt(c,.08)],[1,dk(c,.06)]],.42,.36,.72)}</defs>`+shd(50,93,22,3,.12)+E(40,88,6,4,dk(c,.05))+E(60,88,6,4,dk(c,.05));
  s+=P(fz(29,24,2.2,.13),lt(c,.35),' opacity=".55"')+P(fz(27,34,1.5,0),`url(#${g})`);
  s+=[...Array(12)].map((_,i)=>{const a=i/12*Math.PI*2+.3,r1=20,r2=25;return SL(`M${n(cx+r1*Math.cos(a))} ${n(cy+r1*Math.sin(a))} Q${n(cx+(r1+3)*Math.cos(a+.12))} ${n(cy+(r1+3)*Math.sin(a+.12))} ${n(cx+r2*Math.cos(a+.05))} ${n(cy+r2*Math.sin(a+.05))}`,'#FFFFFF',1.2,' opacity=".38"')}).join('');
  s+=hi(39,38,8,4,.55,-24)+hi(62,70,4,2,.25,-24);
  s+=SL('M46 28 Q42 18 48 16 Q53 15 51 21','#FFFFFF',3.2,' opacity=".0"')+SL('M47 28 Q43 19 48.6 17 Q53 16 51 21',lt(c,.2),3.4)+SL('M53 28 Q56 20 61 21 Q64 23 61 26',lt(c,.2),3)+C(51,21,1.6,lt(c,.5));
  const W2=(x,y)=>SL(`M${n(x-3.6)} ${n(y+1)} Q${n(x)} ${n(y-3)} ${n(x+3.6)} ${n(y+1)}`,'#3A2A4A',1.8);
  const F=[()=>eye(42,50,3.6,4.4)+eye(58,50,3.6,4.4)+P('M43 60 Q50 67 57 60 Q50 63 43 60Z','#7A3A54')+R(48.6,60.6,3,2.4,'#FFFFFF',.8),
   ()=>eye(42,50,3.6,4.4)+W2(58,50)+P('M44 60 Q50 65 56 60Z','#7A3A54')+E(52.6,63.4,2.6,2.2,'#FF8FA8'),
   ()=>eye(42,49,4,4.8)+eye(58,49,4,4.8)+E(50,62,3.2,3.6,'#7A3A54')+E(50,63.6,1.8,1.2,'#FF8FA8'),
   ()=>E(42,50,3.6,4.2,'#FFFFFF')+E(58,50,3.6,4.2,'#FFFFFF')+C(44,50.6,2.4,'#3A2A4A')+C(60,50.6,2.4,'#3A2A4A')+C(44.6,49.6,.8,'#FFFFFF')+C(60.6,49.6,.8,'#FFFFFF')+SL('M44 61 Q50 64 56 59','#7A3A54',1.8),
   ()=>happyEyes(42,58,50,3.4,'#3A2A4A')+P('M43 59 Q50 68 57 59Z','#7A3A54')+E(50,64,2.6,1.6,'#FF8FA8'),
   ()=>eye(42,50,3.6,4.4)+eye(58,50,3.6,4.4)+P('M42 60 Q50 66 58 60 Q50 62.4 42 60Z','#7A3A54')+R(45.6,60.6,2.6,2,'#FFFFFF',.6)+R(51.8,60.6,2.6,2,'#FFFFFF',.6)][k];
  return svgW('0 0 100 100',s+F()+cheek(34,58,3.4,.6)+cheek(66,58,3.4,.6),'a32xgerm')},
 dentChair:k=>svgW('0 0 100 100',k==='sea'?dentChairIn().replace(/#7CD8C0/g,'#8ECDF4').replace(/#A8EAD8/g,'#C4E8FA').replace(/#5CC4A8/g,'#5EA8E0'):dentChairIn(),'a32xchair'),
 dentBG:(kind,W,H)=>{W=W||800;H=H||450;const {Pp,s}=sc(W,H);const X=X_(W,Pp);let d='';
  if(kind==='sea'){const g=uid('sea'),fy=H*(Pp?.8:.82);d+=`<defs>${lg(g,[[0,'#A2E8FC'],[.45,'#4DB8EE'],[1,'#3486CE']])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`);
   d+=[0,1,2,3].map(i=>`<g class="rd4tw" style="animation-duration:${6+i}s">${P(`M${n(X(.1+i*.25))} -10 L${n(X(.18+i*.25))} -10 L${n(X(.3+i*.25))} ${n(H)} L${n(X(.14+i*.25))} ${n(H)}Z`,'#FFFFFF',' opacity=".12"')}</g>`).join('');
   d+=P(`M-400 ${n(fy-30*s)} `+[...Array(14)].map((_,i)=>`Q${n(-400+(i+.5)*(W+800)/14)} ${n(fy-(i%3?78:58)*s)} ${n(-400+(i+1)*(W+800)/14)} ${n(fy-30*s)}`).join(' ')+` V${n(H)} H-400Z`,'#7CC6EE',' opacity=".55"');
   d+=[[.12,.55],[.36,.7],[.66,.6],[.9,.72]].map(([a,k])=>T(X(a),fy-24*s,s*k,SL('M0 0 V-40 M0 -16 Q-12 -20 -16 -36 M0 -26 Q12 -28 16 -44 M-16 -36 Q-22 -44 -20 -52','#A8D8F4',6,' opacity=".7"'))).join('');
   d+=`<g class="a32xswim" style="animation-duration:14s">${[[.52,.2],[.56,.16],[.6,.21],[.55,.25],[.63,.17]].map(([a,b])=>T(X(a),H*b,s*.7,E(0,0,6,3.6,'#FFF2A8')+P('M5 0 l5 -4 v8z','#FFF2A8')+C(-2.4,-.8,.9,'#2A1E36'))).join('')}</g>`;
   d+=P(`M-400 ${n(fy)} Q${n(W*.3)} ${n(fy-14*s)} ${n(W*.6)} ${n(fy-4*s)} T${n(W+400)} ${n(fy-8*s)} V${n(H+10)} H-400Z`,'#F6D492')+[...Array(10)].map((_,i)=>C(X(.05+i*.1),fy+(10+i%3*12)*s,(1.6+i%2)*s,'#E2C48C')).join('');
   const kelp=(x,y,k,c,du)=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:${du}s">${T(x,y,k,[-8,0,8].map((o,j)=>SL(`M${o} 0 Q${o-10} -20 ${o} -40 Q${o+10} -58 ${o} ${-70-j*8}`,j===1?lt(c,.12):c,6)).join(''))}</g>`;
   d+=kelp(X(.06),fy+6*s,s*1.1,'#4FAF6A',5)+kelp(X(.2),fy,s*.8,'#6CC46A',6)+kelp(X(.8),fy,s*.9,'#5ABA70',5.5)+kelp(X(.95),fy+6*s,s*1.2,'#4FAF6A',6.5);
   const coralB=(x,y,k,c)=>T(x,y,k,SL('M0 0 V-24 M0 -10 Q-10 -14 -13 -28 M0 -18 Q10 -20 13 -34 M-13 -28 Q-18 -32 -18 -40 M13 -34 Q18 -38 16 -46',c,5.4)+[[0,-24],[-18,-40],[16,-46],[-13,-28],[13,-34]].map(([a,b])=>C(a,b,3.2,lt(c,.3))).join(''));
   d+=coralB(X(.14),fy+4*s,s*1.2,'#FF8FB8')+coralB(X(.88),fy+4*s,s*1.1,'#FFB84A')+coralB(X(.3),fy+8*s,s*.8,'#B8A4F4');
   d+=[[.24,'#FF8FB8'],[.72,'#FFB84A'],[.8,'#B8A4F4']].map(([a,c])=>T(X(a),fy+10*s,s,C(-10,-10,9,c)+C(4,-18,11,lt(c,.15))+C(14,-6,8,dk(c,.08))+[[-10,-14],[4,-22],[14,-10]].map(([x,y])=>C(x,y,2,'#FFFFFF',' opacity=".6"')).join(''))).join('');
   d+=T(X(.66),fy+14*s,s,`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:4s">${[-12,-6,0,6,12].map(o=>SL(`M${o*.6} 0 Q${o} -10 ${o*1.3} -18`,'#FFB8D8',4)+C(o*1.3,-18,2.4,'#FFE0EE')).join('')}</g>`+E(0,0,12,4,'#E888B8'));
   d+=T(X(.44),fy+16*s,s*.8,E(0,0,30,10,'#A8B4C8')+E(-14,-6,16,9,'#BCC6D6')+hi(-16,-10,6,2,.4))+T(X(.9),fy+22*s,s,starfish(0,0,2.4))+T(X(.12),fy+26*s,s,shell(0,0,2.4))+T(X(.56),fy+28*s,s,shell(0,0,1.8,'#FFE0EC'));
   d+=`<g class="a32xswim" style="animation-duration:11s">${T(X(.34),fy+18*s,s,shd(0,4,10,2)+E(0,0,10,7,'#FF8A6A')+E(-11,-2,4,3,'#FF8A6A')+E(11,-2,4,3,'#FF8A6A')+SL('M-6 -6 v-5 M6 -6 v-5','#FF8A6A',1.6)+C(-6,-12,2,'#FFFFFF')+C(6,-12,2,'#FFFFFF')+C(-6,-12,1,'#2A1E36')+C(6,-12,1,'#2A1E36')+smile(0,1,3,2,'#A84A3A',1.2)+hi(-3,-3,3,1.4,.4))}</g>`;
   d+=[[.24,.32,'#FFCB4D'],[.74,.26,'#FF9A6A'],[.46,.12,'#B8A4F4'],[.9,.42,'#7EE0C8']].map(([a,b,c],i)=>`<g class="a32xswim" style="animation-delay:-${i*2}s">${T(X(a),H*b,s*1.4,E(0,0,10,6,c)+P('M8 0 l8 -6 v12z',c)+C(-4,-1,1.4,'#2A1E36')+SL('M-1 -4 q2 4 0 8','#FFFFFF',1,' opacity=".6"'))}</g>`).join('');
   d+=[...Array(10)].map((_,i)=>`<g class="a32xbub" style="animation-delay:-${(i*.7).toFixed(1)}s;animation-duration:${(5+i%3).toFixed(1)}s">${C(X(.06+i*.1),fy-(i%4)*30*s,(3+i%3*2)*s,'#FFFFFF',' opacity=".7"')+C(X(.06+i*.1)-1.2*s,fy-(i%4)*30*s-1.2*s,1.2*s,'#FFFFFF')}</g>`).join('');
   d+=`<g class="a32xswim" style="animation-duration:16s;animation-delay:-5s">${T(X(.8,.72),H*(Pp?.42:.36),s*(Pp?1.3:1.1),E(-22,-2,6,4,'#8ED29A',' transform="rotate(-20 -22 -2)"')+E(18,10,6,4,'#8ED29A',' transform="rotate(30 18 10)"')+E(-14,12,5,3.4,'#8ED29A')+E(0,0,20,14,'#6CBF7A')+E(0,-2,16,11,'#9AD8A4')+[[-6,-6],[6,-6],[0,3],[-9,3],[9,3]].map(([x,y])=>E(x,y,3.4,2.6,'#6CBF7A',' opacity=".7"')).join('')+C(-26,-6,7,'#9AD8A4')+eye(-28,-8,1.4,1.7)+smile(-25,-4,2.4,1.4,'#3A6A4A',1)+cheek(-30,-4,1.4,.6)+hi(-6,-8,5,2,.35))}</g>`+(Pp?`<g class="a32xswim" style="animation-duration:10s">${T(X(.3),H*.5,s*1.3,E(0,0,10,6,'#FF8FB8')+P('M8 0 l8 -6 v12z','#FF8FB8')+C(-4,-1,1.4,'#2A1E36'))}</g>`:'');
   d+=kelp(X(-.02),H+10*s,s*1.8,'#3E9A5A',7)+kelp(X(1.02),H+10*s,s*1.7,'#3E9A5A',6)}
  else{const fy=H*(Pp?.56:.62);
   d+=wallC32(W,H,fy,s,{a:'#BDEBF8',b:'#A0DDF2',pat:'heart',w1:'#FFB08A',rail:'#FFFFFF',wd:1})+floorC32(W,H,fy,s,{a:'#F8F2FC',b:'#EAE0F4',every:3})+flagsTop(W,H,s);
   const wx=X(.64,.78),wy=fy-(Pp?190:62)*s;
   d+=winView32(wx,wy,s,120,100,{seed:21})+curtains(wx,wy,s,120,100,'#BFE6FA')+sparrow(wx-34*s,wy+1*s,s,1)+T(wx+30*s,wy-2*s,s*.8,plantPot(0,0,1,'#FFCB4D'))+
    beam([[wx-60*s,wy-100*s],[wx+60*s,wy-100*s],[wx+20*s,H],[wx-150*s,H]],.08);
   d+=T(X(.2,.26),fy-(Pp?300:158)*s,s*1.35,R(-46,-38,92,76,'#FFFFFF',8)+R(-46,-38,92,14,'#7CD8C0',8)+P('M-16 -16 Q-16 -24 -9 -24 Q-4 -22 1 -24 Q8 -24 8 -16 Q8 -4 4 8 Q3 11 1 8 L-4 -1 L-9 8 Q-11 11 -12 8 Q-16 -4 -16 -16Z','#F4FBFF')+eye(-8,-12,1.8,2.2)+eye(1,-12,1.8,2.2)+smile(-3.6,-5,3,2,'#5A6A8A',1.2)+cheek(-12,-7,1.8,.6)+cheek(5,-7,1.8,.6)+
    T(20,-4,1,R(-2,-20,4,26,'#7EC6F0',2)+R(-4,-26,8,8,'#FFFFFF',2)+R(-3,-25,6,3,'#FF9AB8',1))+[[14,-26,3],[28,-14,2.4],[22,-30,1.8]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' stroke="#B8E0F2" stroke-width=".8"')).join('')+P(star5(-34,-20,4),'#FFCB4D')+P(star5(34,22,3.4),'#FF9AB8'));
   d+=T(X(.52,.62),0,s*(Pp?1.2:1.5),`<g class="rd4sw" style="transform-box:view-box;transform-origin:0px 0px;animation-duration:6s">${SL('M0 0 V36','#C8B8A8',1.2)+SL('M-30 40 Q0 32 30 40','#E8B878',2.4)+SL('M-30 40 V56 M0 36 V64 M30 40 V54','#C8B8A8',1)+P(star5(-30,62,7),'#FFCB4D')+T(0,72,.55,P('M-12 -10 Q-12 -18 -6 -18 Q0 -16 6 -18 Q12 -18 12 -10 Q12 0 8 10 Q6 14 4 10 L0 2 L-4 10 Q-6 14 -8 10 Q-12 0 -12 -10Z','#FFFFFF')+eye(-4,-8,1.6,2)+eye(4,-8,1.6,2)+smile(0,-2,3,2,'#5A6A8A',1.2))+P(heartP(30,60,6),'#FF9AB8')}</g>`);
   d+=wallClock(X(.44,.2),fy-(Pp?190:156)*s,s,10,0);
   d+=rugC32(X(.5),fy+(Pp?150:70)*s,s,150,26);
   const toothM=(x,y,k)=>T(x,y,k,shd(0,0,12,2)+P('M-12 -30 Q-12 -40 -5 -40 Q0 -38 5 -40 Q12 -40 12 -30 Q12 -16 8 -4 Q6 0 4 -4 L0 -14 L-4 -4 Q-6 0 -8 -4 Q-12 -16 -12 -30Z','#FFFFFF')+E(4,-16,5,10,'#EEF4FA')+hi(-6,-32,2.4,4,.8)+eye(-4,-28,1.6,2)+eye(4,-28,1.6,2)+smile(0,-23,2.6,1.8,'#5A6A8A',1)+cheek(-7,-24,1.6,.6)+cheek(7,-24,1.6,.6));
   d+=T(X(.36,.14),fy+16*s,s*(Pp?.9:1.15),shd(0,2,52,5)+R(-48,-158,96,158,'#FFFFFF',8)+R(-48,-158,96,12,'#7CD8C0',8)+R(-42,-142,84,130,'#D9F2EA',4)+R(-42,-100,84,4,'#B8E6D4',2)+R(-42,-58,84,4,'#B8E6D4',2)+
    toothM(-18,-102,.9)+toothM(16,-102,1.1)+brushCup(-26,-60,1.3)+brushCup(-6,-60,1.3)+brushCup(14,-60,1.3)+T(32,-60,1,R(-6,-12,12,12,'#FFB8CC',3)+R(-2,-24,2.6,14,'#8ED27A',1.2)+R(-2.6,-28,3.8,5,'#FFFFFF',1))+
    pasteTube(-18,-18,1.2)+pasteTube(16,-22,1.1)+T(26,-14,1,duckT(0,0,.9,.6))+R(-42,-142,42,130,'#FFFFFF',4,' opacity=".16"')+R(0,-142,42,130,'#FFFFFF',4,' opacity=".1"')+SL('M-36 -118 L-22 -132 M-30 -104 L-14 -120 M8 -40 L20 -52','#FFFFFF',2,' opacity=".7"')+C(-4,-78,2,'#B8E6D4')+C(4,-78,2,'#B8E6D4'));
   const fishS=(c,f)=>`<g transform="scale(${f?-1:1} 1)">${E(0,0,9,6,c)+P('M7 0 l8 -6 v12z',c)+C(-4,-1.4,1.3,'#2A1E36')+SL('M-1 -4 q2 4 0 8','#FFFFFF',1,' opacity=".6"')}</g>`;
   const tx=X(.86,.8),ty=fy+(Pp?-8:18)*s,tg=uid('ft');
   d+=cabinetLow(tx,ty,s*1.15,124,'#FFFFFF')+T(tx,ty-50.6*s,s*1.15,`<defs>${lg(tg,[[0,'#DDF6FF'],[1,'#8ED2F4']])}</defs>`+R(-52,-62,104,62,`url(#${tg})`,6,' opacity=".94"')+P('M-50 -2 Q-20 -12 0 -6 Q24 -12 50 -4 V-1 H-50Z','#F2DCA8')+
    [[-34,5],[36,6.4]].map(([x,du])=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:${du}s">${SL(`M${x} -4 Q${x-6} -20 ${x+2} -32 Q${x+8} -42 ${x+2} -50`,'#6CC46A',4)}</g>`).join('')+C(-12,-5,3,'#FF9AB8')+C(-4,-4,2.4,'#B8A4F4')+C(20,-5,3,'#FFCB4D')+
    `<g class="a32xswim">${T(-6,-36,1,fishS('#FF9A6A'))}</g><g class="a32xswim" style="animation-delay:-4s;animation-duration:7s">${T(12,-20,.8,fishS('#FFCB4D',1))}</g>`+
    [0,1,2].map(i=>`<g class="a32xtbub" style="animation-delay:-${i*1.2}s">${C(28+i*3,-10,1.6+i*.5,'#FFFFFF',' opacity=".85"')}</g>`).join('')+R(-56,-66,112,7,'#7CD8C0',3)+hi(-42,-48,3,10,.55));
   if(Pp)d+=T(X(.27,.2),fy+(Pp?60:44)*s,s,shd(0,2,40,4)+R(-38,-22,76,10,'#FFCB8A',5)+R(-34,-12,6,14,'#E8A868',2)+R(28,-12,6,14,'#E8A868',2)+T(-14,-22,.9,C(0,-10,8,'#C8946A')+C(-6,-17,3,'#C8946A')+C(6,-17,3,'#C8946A')+eye(-3,-11,1.2,1.4)+eye(3,-11,1.2,1.4)+E(0,-7,2,1.4,'#6A4A4A')+E(0,4,9,7,'#C8946A'))+T(16,-24,1,R(-10,-2,20,4,'#7EC6F0',1)+R(-10,-6,20,4,'#FF9AB8',1)));
   d+=T(X(.52,.38),fy-(Pp?170:60)*s,s,R(-44,0,88,6,'#FFFFFF',3)+R(-40,6,6,8,'#E0E4F0',1)+R(34,6,6,8,'#E0E4F0',1)+T(-26,0,1,R(-7,-20,14,3,'#E8B878',1)+P('M-6 -17 L6 -17 L0 -10Z M-6 -3 L6 -3 L0 -10Z','#BFE6FA')+P('M-4 -5 L4 -5 L0 -9Z','#FFCB4D')+R(-7,-3,14,3,'#E8B878',1))+T(0,0,.8,C(0,-10,8,'#FFFFFF')+C(-6,-17,3,'#FFFFFF')+C(6,-17,3,'#FFFFFF')+C(-6,-17,1.6,'#FFC8D4')+C(6,-17,1.6,'#FFC8D4')+eye(-3,-11,1.2,1.4)+eye(3,-11,1.2,1.4)+E(0,-7,1.6,1.2,'#FF9AB0')+E(0,4,9,7,'#FFFFFF'))+T(26,0,1,plantPot(0,0,1,'#B8A4F4')))+
    [[.45,.4,-96,'#FFCB4D'],[.53,.6,-120,'#FF9AB8'],[.4,.7,-60,'#7EC6F0'],[.58,.32,-70,'#8ED27A']].map(([a,b,y,c],i)=>i%2?P(heartP(X(a,b),fy+(Pp?y*1.6:y)*s,5*s),c,' opacity=".55"'):P(star5(X(a,b),fy+(Pp?y*1.6:y)*s,6*s),c,' opacity=".55"')).join('');
   d+=(Pp?T(X(.17,.12),H-(Pp?120:26)*s,s,shd(0,2,26,4)+P('M-24 -20 L24 -20 L20 0 L-20 0Z','#E8B878')+SL('M-22 -12 H22 M-21 -6 H21','#D09A5A',1.4)+C(-10,-24,7,'#FF9AB8')+C(6,-26,8,'#7EC6F0')+C(16,-22,5,'#FFCB4D')+hi(-12,-27,2,1.2,.6)+hi(4,-29,2.4,1.4,.6)):'')+
   plantPot(X(.03,.06),H-(Pp?30:16)*s,s*2.4,'#7EC6F0')+plantPot(X(.97,.94),H-(Pp?24:12)*s,s*2,'#FF9AB8')}
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="a32xscene a32xdbg" aria-hidden="true">${d}</svg>`},
 teeth:(nn,b)=>svgW('0 0 100 100',teeth32(nn||10,!!b,MG32),'a32xteeth')};

/* ---- g_items32：故事道具小圖、小客人禮物（64×64）、塗色頁「彩虹餐盤」、手作紙杯傳聲筒、房間佈置（身高尺 ruler32、小夜燈 lamp32） ---- */
const I100=c=>svgW('0 0 100 100',c,'a32xitem');
const W64=c=>svgW('0 0 64 64',c,'g25art');
// 故事頁道具（100×100，A32、n32f 用 ART32.item(id)）
const ITEMS32={
 notebook32:()=>I100(shd(50,88,30,3)+T(50,52,2.4,noteBook32(0,0,-6))),
 stamp32:()=>I100(shd(50,88,20,3)+T(50,70,3,stamp32(0,0,0))),
 orange32:()=>I100(shd(50,88,24,3)+T(50,82,4,orangeF(0,0,1))),
 bone32:()=>I100(shd(50,84,34,3)+`<g transform="rotate(-24 50 52)">${T(50,52,2,[['#E2B878',1.2],['#FFF1D2',0]].map(([c,e])=>R(-13,-4.4-e,26,8.8+e*2,c,3)+[[-14,-4.6],[-14,4.6],[14,-4.6],[14,4.6]].map(([x,y])=>C(x,y,5.4+e,c)).join('')).join('')+SL('M-9 1.8 H9','#F3D9A8',1.4)+hi(-15,-6.4,2.2,1.3,.9)+hi(-2,-2.4,7,1,.9))}</g>`),
 spoon32:()=>I100(shd(50,88,24,3)+T(50,50,2.4,`<g transform="rotate(30)">${R(-1.6,-4,3.2,22,'#C8CCDC',1.6)+E(0,-10,6,8,'#DDE0EA')+hi(-2,-12,1.6,3,.7)}</g>`)),
 rice32:()=>I100(shd(50,88,30,3)+P('M22 54 Q50 92 78 54Z','#FF9AB8')+E(50,54,28,6,'#FFB8CC')+P('M25 52 Q28 34 50 33 Q72 34 75 52 Q50 60 25 52Z','#E6CFA6')+P('M27 51 Q30 36 50 35 Q70 36 73 51 Q50 58 27 51Z','#FFFDF6')+[[40,45],[52,42],[61,47],[47,50],[56,51]].map(([x,y])=>E(x,y,3,1.6,'#EFE0C4')).join('')+P(star5(50,72,5),'#FFFFFF')),
 gauze32:()=>I100(shd(50,86,26,3)+R(26,32,48,44,'#8FC4EA',8)+R(28.4,34.4,43.2,39.2,'#E9F6FF',6)+SL('M33 44 H67 M33 54 H67 M33 64 H67','#B4DAF2',1.8)+SL('M40 39 V69 M50 39 V69 M60 39 V69','#B4DAF2',1.8)+hi(36,40,6,2,.7)),
 toothbox32:()=>I100(shd(50,86,28,3)+R(24,46,52,34,'#FFB8D0',8)+R(22,40,56,12,'#FF9AB8',6)+C(50,40,5,'#FFE08A')+T(50,64,1.4,R(-6,-6,12,12,'#FFFFFF',4)+hi(-2,-3,1.4,2.4,.7))+P(star5(32,62,3),'#FFFFFF')+P(star5(68,62,3),'#FFFFFF')),
 toothbrush32:()=>I100(shd(50,88,26,3)+`<g transform="rotate(-30 50 50)">${R(46,24,8,58,'#5CC4B0',4)+R(44,14,12,16,'#FFFFFF',3)+SL('M46 18 h8 M46 22 h8 M46 26 h8','#D8EEF8',1)+hi(48,40,1.2,10,.5)}</g>`),
 pea32:()=>I100(shd(50,86,30,3)+`<g transform="rotate(-20 50 50)">${P('M12.6 46.8 L64 40.6 L68.6 57.4 L12.6 59.6Z','#A8D3EE')+P('M14 48 L64 42 L68 56 L14 58Z','#F4FBFF')+R(64,42,12,16,'#7EC6F0',2)+SL('M22 50 H56','#7EC6F0',2)}</g>`+C(30,30,8,'#BFF0D8')+C(28,28,2.6,'#FFFFFF')),
 milk32:()=>I100(shd(50,88,22,3)+P('M30 24 H70 L65 84 Q50 89 35 84Z','#8FC4EA')+P('M32.6 26.4 H67.4 L62.8 82 Q50 86 37.2 82Z','#DDF1FD')+P('M34 40 H66 L62.6 81 Q50 85 37.4 81Z','#FFFFFF')+E(50,40,16,3.6,'#F4ECDC')+E(50,40,14,2.6,'#FFFDF6')+P(heartP(50,62,7),'#FFB1C8')+hi(39,56,1.8,11,.9)),
 heart32:()=>I100(P(heartP(50,48,26),'#FF8FB8')+hi(38,38,6,3,.55,-20)),
 flower32:()=>I100(shd(50,88,18,3)+T(50,90,2.6,bouquet(0,0,1))),
 pj32:()=>I100(shd(50,90,30,3)+P('M28 30 L40 22 Q50 28 60 22 L72 30 L80 46 L70 50 V84 H30 V50 L20 46Z','#B9C6F6')+P('M40 22 Q50 32 60 22','none',' stroke="#FFFFFF" stroke-width="3"')+moonBig66(49,54,13)+[[37,38,3.6,-14],[63,40,3.4,12],[37,74,3.6,16],[62,75,4,-12]].map(([x,y,r,t])=>moonP66(x,y,r,PJ.mo,t)).join('')+P(star5(64,58,2.4),'#FFFFFF')),
 coat32:()=>I100(shd(50,90,30,3)+P('M28 30 L40 22 Q50 28 60 22 L72 30 L80 50 L70 54 V86 H30 V54 L20 50Z','#FFFFFF')+P('M28 30 L40 22 Q50 28 60 22 L72 30 L80 50 L70 54 V86 H30 V54 L20 50Z','none',' stroke="#D2DAEA" stroke-width="2"')+P('M44 23 L50 40 L56 23','none',' stroke="#D2DAEA" stroke-width="2"')+R(58,40,10,8,'#E6ECF6',2)+R(60,34,3,10,'#7EC6F0',1)+[50,60,70].map(y=>C(50,y,1.8,'#7EC6F0')).join('')+R(20,46,10,4,'#7EC6F0',2)+R(70,46,10,4,'#7EC6F0',2)),
 mag32:()=>svgW('60 74 52 52',mag66(86,110,1.4),'a32xitem')
};
ITEMS32.b_coat32=ITEMS32.coat32;ITEMS32.b_pj32=ITEMS32.pj32;
// ---- 小客人禮物（64×64，G25ART 用） ----
const cupS=(x,y,k,c,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${k})">${P('M-8 -10 H8 L6 10 H-6Z',c)+E(0,-10,8,2.4,lt(c,.35))+E(0,-10,6,1.6,dk(c,.15))+R(-7,-2,14,3,'#FFFFFF',1,' opacity=".7"')+hi(-4,-4,1,3,.6)}</g>`;
const G32ART={
 cr32_cupphone:()=>W64(E(32,58,24,2.4,'#3A2A5A',' opacity=".14"')+SL('M18 34 Q32 44 46 30','#FF8FB8',1.4)+cupS(16,36,1.3,'#7EC6F0',-14)+cupS(48,30,1.3,'#FFCB4D',14)+P(star5(16,38,2.4),'#FFFFFF')+P(heartP(48,32,2.6),'#FFFFFF')),
 rm32_rope:()=>W64(E(32,56,22,2.4,'#3A2A5A',' opacity=".14"')+SL('M14 40 Q12 18 32 16 Q52 18 50 40','#FF8FB8',2.6)+SL('M14 40 Q12 18 32 16 Q52 18 50 40','#FFFFFF',1,' stroke-dasharray="2 4" opacity=".7"')+R(10,38,8,16,'#FFCB4D',3)+R(46,38,8,16,'#7EC6F0',3)+hi(12,42,1,3,.6)+hi(48,42,1,3,.6)),
 col32_68:()=>'',
 bt32_cup:()=>W64(E(32,58,18,2.4,'#3A2A5A',' opacity=".14"')+P('M18 22 H46 L43 56 Q32 60 21 56Z','#C8945E')+E(32,22,14,3.6,'#E0B080')+E(32,22,11,2.4,'#8A5E3A')+C(32,38,8,'#F6E0C4')+R(29,40,3,4,'#FFFFFF',1)+R(32.4,40,3,4,'#FFFFFF',1)+C(28.6,35.6,1.2,'#3A2A3A')+C(35.4,35.6,1.2,'#3A2A3A')+E(32,38,1.8,1.2,'#6A3A2A')+C(24,28,2.6,'#A06E40')+C(40,28,2.6,'#A06E40')+SL('M46 30 Q54 32 52 42 Q50 48 44 46','#C8945E',3)+hi(22,30,1.4,6,.4)),
 rm32_poster:()=>W64(E(32,59,20,2.2,'#3A2A5A',' opacity=".14"')+R(12,6,40,50,'#FFFFFF',3)+R(12,6,40,10,'#5CC4B0',3)+[0,1,2,3,4].map(i=>{const x=[20,32,44,26,38][i],y=[28,28,28,44,44][i];return C(x,y,5.4,['#E0F2FF','#FFF2D0','#FFE6EE','#E6F8E0','#F0E6FF'][i])+[()=>E(x,y,3,1.8,'#FFFFFF')+C(x,y,1.3,'#5A6AA8'),()=>R(x-3.6,y-1,7.2,2,'#C8A878',1),()=>C(x,y,2.6,'#FFCB4D'),()=>R(x-2,y-3,4,5,'#FFFFFF',1.4),()=>P(`M${x+1} ${y-3} a3 3 0 1 0 2.4 4.6 a2.4 2.4 0 1 1 -2.4 -4.6z`,'#FFE08A')][i]()}).join('')+P(star5(32,11,3),'#FFFFFF'))
};
// 塗色頁 col32_68「彩虹餐盤」（200×200；格式同 COL31）
const CINK32='#4A3A6A';const cdl32=(d,w=2)=>SL(d,CINK32,w);const ceye32=(x,y,r=2)=>C(x,y,r,CINK32)+C(x+r*.35,y-r*.4,r*.35,'#FFFFFF');
const COL32={id:'col32_68',n:'彩虹餐盤',ch:68,g25:1,lv47:3,lw43:5,r:[
 ['rect','x="0" y="0" width="200" height="200"'],                          // 0 背景
 ['path','d="M0 150 H200 V200 H0Z"'],                                       // 1 桌巾
 ['ellipse','cx="94" cy="116" rx="78" ry="46"'],                           // 2 大餐盤
 ['ellipse','cx="94" cy="112" rx="62" ry="34"'],                           // 3 餐盤中間
 ['circle','cx="60" cy="104" r="15"'],                                     // 4 紅番茄
 ['path','d="M84 86 Q96 80 104 90 L100 124 Q92 128 86 122Z"'],            // 5 黃玉米
 ['circle','cx="128" cy="98" r="11"'],                                     // 6 綠花椰菜 1
 ['circle','cx="140" cy="110" r="10"'],                                    // 7 綠花椰菜 2
 ['path','d="M128 110 L126 128 H138 L134 112Z"'],                          // 8 花椰菜梗
 ['circle','cx="70" cy="132" r="7"'],['circle','cx="82" cy="136" r="7"'],['circle','cx="76" cy="124" r="7"'],   // 9～11 紫葡萄
 ['path','d="M112 128 Q122 118 136 126 Q140 136 128 140 Q114 140 112 128Z"'], // 12 橘色紅蘿蔔片
 ['path','d="M168 76 H192 L188 146 Q180 150 172 146Z"'],                   // 13 水杯
 ['path','d="M170 100 H190 L188 144 Q180 147 172 144Z"'],                  // 14 杯子裡的水
 ['path','d="M30 30 Q40 18 54 24 Q62 16 72 24 Q82 22 82 32 Q84 38 74 38 H36 Q26 38 30 30Z"'],  // 15 雲
 ['circle','cx="160" cy="32" r="14"']],                                    // 16 太陽
 deco43:cdl32('M60 89 l-3 -5 M60 89 l3 -5',2)+cdl32('M88 94 H100 M87 102 H101 M86 110 H100 M86 118 H98',1.4)+cdl32('M122 92 q4 -4 8 0 M134 104 q4 -4 8 0',1.4)+cdl32('M118 132 q8 -4 16 -2',1.4)+
  ceye32(150,128,1.6)+ceye32(162,128,1.6)+cdl32('M152 134 Q156 137 160 134',1.4)+cdl32('M160 12 v-4 M180 32 h6 M176 18 l4 -4',2)+cdl32('M0 170 H200 M40 150 V200 M80 150 V200 M120 150 V200 M160 150 V200',1)};
const COL32DEMO=['#FFF4E6','#FFD2DA','#FFFFFF','#F6F2FA','#FF6A5A','#FFD84A','#7CC86A','#6CB85A','#8ED27A','#A07AD8','#B88AE8','#9A70D0','#FFA05A','#DFF4FF','#9AD8F6','#FFFFFF','#FFD24D'];
const colMini32=()=>COL32.r.map(([t,a],k)=>`<${t} ${a} fill="${COL32DEMO[k]||'#FFFFFF'}" stroke="${CINK32}" stroke-width="5" stroke-linejoin="round"/>`).join('')+COL32.deco43;
G32ART.col32_68=()=>{const u=uid('bc');return svgW('0 0 64 64',`<defs>${lg(u+'p',[[0,'#FFFFFF'],[1,'#F3ECFF']])}<clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs>`+E(33,60,24,2.6,'#3A2A5A',' opacity=".16"')+`<g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${colMini32()}</svg></g><rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9"/></g>`,'g25art')};
// 手作紙杯傳聲筒（m9zj 手作格式 200×200；照 3.1 的手作沙鈴）：一個紙杯＋線＋另一個杯子＋貼紙；杯底戳洞要請大人幫忙
const CUPP='M60 50 H140 L126 176 Q100 186 74 176Z';
const NEWCR32={cupphone32:{n:'手作紙杯傳聲筒',gift:'cr32_cupphone',piece:CUPP,cut:[CUPP.replace(/Z$/,'')],anim:'sway',org:[100,40],vb:[40,10,120,180],hang:0,
 over:(u,c)=>`<ellipse cx="100" cy="50" rx="40" ry="9" fill="#FFFFFF" opacity=".5"/><path d="M74 62 L84 168" stroke="#FFFFFF" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
 parts:{string:{at:[100,30],z:'front',box:[70,10,60,30],d:u=>`<path d="M100 44 Q120 20 150 26" stroke="#FF8FB8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="100" cy="44" r="3" fill="#FF8FB8"/>`},
  cup2:{at:[100,110],z:'front',box:[78,90,44,40],d:u=>`<path d="M84 96 H116 L112 128 Q100 132 88 128Z" fill="#FFCB4D"/><ellipse cx="100" cy="96" rx="16" ry="4" fill="#FFE89A"/>`},
  star:{at:[100,150],z:'front',box:[82,132,36,36],d:u=>`<path d="${star5(100,150,14)}" fill="#FFD86A"/><circle cx="95" cy="145" r="2.4" fill="#FFFFFF" opacity=".8"/>`}}}};
const NEWSAMPLE32={cupphone32:{k:'cupphone32',c:5,s:[],t:[]}};
// ---- 房間佈置：身高尺 ruler32（牆上；lit＝亮幾格）、小夜燈 lamp32（on＝亮著）；100×100（身高尺 60×200 的直條，畫在 100×100 裡置中） ----
const RULC=['#FF9AA8','#FFB878','#FFE07A','#9ADE8A','#7EC6F0','#B8A4F4','#FF9AC8'];
const ruler32=(lit=0,o={})=>{const N=14;lit=Math.max(0,Math.min(N,lit|0));let d=R(36,4,28,92,'#FFF6E0',6)+R(36,4,28,92,'none',6,' stroke="#E8D2A8" stroke-width="1.6"');
 const sh=84/N;for(let i=0;i<N;i++){const y=90-sh*(i+1);const on=i<lit;d+=(on&&!o.still?`<g class="a32xglow" style="animation-delay:-${(i*.4).toFixed(1)}s">${R(37,y-.6,26,sh+1.2,RULC[i%7],2,' opacity=".35"')}</g>`:'')+R(42,y+.6,12,sh-1.2,on?RULC[i%7]:'#EDE6F4',2)+(on?P(star5(48,y+sh/2,2),'#FFFFFF',' opacity=".9"'):'')}
 for(let t=0;t<=84;t+=6)d+=R(56,90-t-.5,t%30?4:6,1,'#C8A878',.4);
 return d+T(50,4,1,C(0,0,8,'#FFD670')+eye(-2.8,-.6,1.1,1.4)+eye(2.8,-.6,1.1,1.4)+smile(0,2.6,1.8,1.1,'#8A4A3A',.8)+C(-6,-6,2,'#FFD670')+C(6,-6,2,'#FFD670'))};
const lamp32=(on=true)=>{const g=uid('lp');return `<defs>${rg(g,[[0,'#FFF2B8',.85],[.5,'#FFE08A',.3],[1,'#FFE08A',0]],.5,.5,.5)}</defs>`+(on?`<g class="a32xglow h32glow">${C(50,46,46,`url(#${g})`)}</g>`:'')+shd(50,92,18,2.6)+
 R(42,80,16,12,'#C8925A',4)+R(46,66,8,16,'#FFFFFF',3)+P('M28 66 Q28 34 50 32 Q72 34 72 66Z',on?'#FFE6A0':'#E8E0D0')+P('M28 66 Q28 34 50 32 Q38 40 36 66Z',on?'#FFF6D0':'#F4EEE4')+
 C(40,50,3,on?'#FFFFFF':'#FFFFFF',' opacity=".7"')+C(58,46,3.4,on?'#FFD06A':'#DCD2C0',' opacity=".8"')+C(52,58,2.4,on?'#FFD06A':'#DCD2C0',' opacity=".7"')+R(28,64,44,4,on?'#F2C860':'#D8CCB8',2)+(on?P(star5(50,20,3),'#FFF2A8',' class="rd4tw"'):'')};
const ROOM32={ruler32:(lit)=>ruler32(lit==null?(G.__h32lit||0):lit),lamp32:(on)=>lamp32(on==null?!(G.__h32lampOff):on)};
const ROOM32_NAME={ruler32:'彩虹身高尺',lamp32:'蘑菇小夜燈'};

/* ---- g_piece32：身體拼圖零件（給 A32 的 body32；名字照 dev/a32.txt）。五官和滑水道分開，滑水道一律 st_ 開頭。
 *   face（300×300，遊戲裡小朋友的圓臉＋頭髮＋脖子、肩膀、衣服；還沒放五官的位置是淡淡的虛線影子；五官位置照 A32 n32a2 的 FSL：眉毛 22/23/56/15、眼睛 20/38/60/17、鼻子 36/55/28/15、嘴巴 30/70/40/15、耳朵 1/40 和 83/40 16×24，單位％）
 *   eyes ears nose mouth brows（100×40）、ear_l ear_r（30×50）、joint_sticker（60×60，喀啦先生關節貼紙）、st_mouth st_eso st_stom st_small st_large（64×64，滑水道五站，顏色同 slide68）。 ---- */
// 五官的形狀（100×40、30×50 自己的座標）；放到臉上時照 A32 格子的大小（meet）換算，跟影子完全同一個位置
const FQ32={brows:[66,69,168,45,100,40],eyes:[60,114,180,51,100,40],nose:[108,165,84,45,100,40],mouth:[90,210,120,45,100,40],ear_l:[3,120,48,72,30,50],ear_r:[249,120,48,72,30,50]};
const fput=(k,c)=>{const [x,y,w,h,vw,vh]=FQ32[k],q=Math.min(w/vw,h/vh);return `<g transform="translate(${n(x+(w-vw*q)/2)} ${n(y+(h-vh*q)/2)}) scale(${q.toFixed(4)})">${c}</g>`};
const FSK='#FFE0CF',FHC='#8A5A3A';   // 臉邊緣、耳朵同一個膚色（接起來沒有縫）；頭髮
const FP32={
 eyes:()=>[20,80].map(x=>E(x,20,14.6,18.4,'#FFFFFF')+eye(x,20.6,11.6,15.4,'#4A2E26')+E(x,28.4,6.6,4.6,'#9A6248',' opacity=".75"')).join(''),
 brows:()=>SL('M8 33 Q17 25 28 30','#9A6A48',4.6)+SL('M72 30 Q83 25 92 33','#9A6A48',4.6),
 nose:()=>E(50,18,8.6,6.4,'#F4AE98')+hi(47,15.6,2.6,1.6,.7),
 mouth:()=>P('M27 6 Q50 13 73 6 Q70 32 50 32 Q30 32 27 6Z','#C2486E')+P('M31.4 8.2 Q50 14 68.6 8.2 L67.4 13 Q50 18 32.6 13Z','#FFFFFF')+E(50,27,11,4.6,'#FF9AAE'),
 // 耳朵：圓圓的，靠臉那一邊慢慢變透明，跟臉同色，疊上去看不到邊
 ear:(r,fade)=>{const g=uid('er');return `<g transform="${r?'translate(30 0) scale(-1 1)':''}">`+(fade?`<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="30" y2="0">${stops([[0,FSK,1],[.78,FSK,1],[.96,FSK,0],[1,FSK,0]])}</linearGradient></defs>`+P('M30 9 Q24 6 17 7 Q3 10 3.4 25 Q4 41 17 43.6 Q24 44.6 30 41Z',`url(#${g})`):E(16,25,12.6,18.4,FSK))+E(13.6,25,6.4,10.4,'#FFB9A6',' opacity=".75"')+hi(9,16,1.8,3.4,.55,18)+'</g>'}};
// 還沒放五官時的淡淡虛線影子
const GSH=' fill="#FFFFFF" fill-opacity=".42" stroke="#E0A890" stroke-width="W" stroke-dasharray="D" stroke-linecap="round" stroke-linejoin="round"';
const gsh=(w,a)=>GSH.replace('"W"',`"${w}"`).replace('"D"',`"${a}"`);
const FG32={
 eyes:()=>[20,80].map(x=>`<ellipse cx="${x}" cy="20" rx="13.6" ry="17.4"${gsh(1.8,'3.4 4')}/>`).join(''),
 brows:()=>[['M8 33 Q17 25 28 30'],['M72 30 Q83 25 92 33']].map(([d])=>`<path d="${d}" fill="none" stroke="#E0A890" stroke-width="2.2" stroke-dasharray="3 4.4" stroke-linecap="round"/>`).join(''),
 nose:()=>`<ellipse cx="50" cy="18" rx="7.8" ry="5.6"${gsh(1.8,'2.8 3.6')}/>`,
 mouth:()=>`<path d="M27.6 6.6 Q50 13.4 72.4 6.6 Q69.4 31.4 50 31.4 Q30.6 31.4 27.6 6.6Z"${gsh(1.9,'3.4 4')}/>`,
 ear_l:()=>`<path d="M27 10 Q22 7 17 7 Q4 10 4.4 25 Q5 41 17 43 Q22 44 27 40"${gsh(1.6,'3 3.6')}/>`,ear_r:()=>`<g transform="translate(30 0) scale(-1 1)">${FG32.ear_l()}</g>`};
const PSV=(vb,c,k='')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="a32xpiece${k}" aria-hidden="true">${c}</svg>`;
const PC32={
 // 遊戲裡小朋友的臉（圓臉、粉紅腮紅），下面帶到脖子、肩膀和衣服；每個五官的位置有淡淡的虛線影子。
 // 這一題沒有要放的五官（簡單級的耳朵、眉毛）直接畫好（.a32xrl，CSS 看 A32 有沒有那一格；放好了影子就收起來）
 face:()=>{const f=uid('pf'),h=uid('ph'),c=uid('pc'),bg=uid('pb'),cp=uid('pk');
  const gh=(p,ks)=>`<g class="a32xgh a32xgh-${p}">${ks.map(k=>fput(k,FG32[k]())).join('')}</g>`;
  const rl=(p,s)=>`<g class="a32xrl a32xrl-${p}" display="none">${s}</g>`;
  return PSV('0 0 300 300',`<defs>${rg(f,[[0,'#FFF3EA'],[.62,'#FFE8DA'],[1,FSK]],.44,.4,.62)}${lg(h,[[0,'#A8714A'],[1,FHC]])}${lg(c,[[0,'#8ED4F8'],[1,'#5EB4EC']])}${lg(bg,[[0,'#DDF1FF'],[1,'#EFE6FF']])}<clipPath id="${cp}"><rect x="8" y="8" width="284" height="284" rx="38"/></clipPath></defs>`+
   // 圓角的小鏡子（照鏡子看自己的臉），身體到鏡子邊邊就收住，不會像半個人浮在半空
   R(1,1,298,298,'#FFFFFF',44)+R(1,1,298,298,'none',44,' stroke="#C9B6F2" stroke-width="2"')+R(8,8,284,284,`url(#${bg})`,38)+P('M30 96 L96 24 H128 L30 132Z','#FFFFFF',' opacity=".45"')+`<g clip-path="url(#${cp})">`+
   // 身體：肩膀、衣服、領子（畫在頭後面，跟頭連在一起）
   P('M34 300 Q38 262 92 250 Q120 244 150 244 Q180 244 208 250 Q262 262 266 300Z',`url(#${c})`)+R(124,236,52,34,'#FBD3BF',18)+P('M96 251 Q122 246 126 252 Q136 276 150 280 Q164 276 174 252 Q178 246 204 251 Q196 284 150 292 Q104 284 96 251Z','#FFFFFF')+P('M126 254 Q136 274 150 277 Q164 274 174 254 Q164 268 150 268 Q136 268 126 254Z','#FBD3BF')+P(star5(150,288,9),'#FFCB4D')+hi(66,274,10,5,.35,-24)+'</g>'+
   // 頭（圓圓的）
   E(150,152,112,104,`url(#${f})`)+
   // 耳朵沒有要放的時候直接畫好
   rl('ears',fput('ear_l',FP32.ear(0,1))+fput('ear_r',FP32.ear(1,1)))+
   // 腮紅、額頭亮亮
   E(86,196,18,11,'#FF9FB0',' opacity=".55"')+E(214,196,18,11,'#FF9FB0',' opacity=".55"')+
   // 頭髮：瀏海圓圓的，貼著頭；上面一撮翹翹的、一個小星星髮夾
   P('M37 140 Q24 20 150 22 Q276 20 263 140 Q250 88 206 76 Q176 100 128 74 Q70 78 37 140Z',`url(#${h})`)+P('M136 27 Q140 9 162 13 Q149 16 151 29Z',FHC)+hi(100,46,30,8,.32,-16)+
   T(214,60,1,P(star5(0,0,15),'#FFD25A')+P(star5(0,0,8),'#FFEFA8'))+
   gh('brows',['brows'])+gh('eyes',['eyes'])+gh('nose',['nose'])+gh('mouth',['mouth'])+gh('ears',['ear_l','ear_r'])+rl('brows',fput('brows',FP32.brows())),' a32xpiece-face')},
 eyes:()=>PSV('0 0 100 40',FP32.eyes()),brows:()=>PSV('0 0 100 40',FP32.brows()),nose:()=>PSV('0 0 100 40',FP32.nose()),mouth:()=>PSV('0 0 100 40',FP32.mouth()),
 ears:()=>PSV('0 0 100 40',`<svg x="10" y="0" width="24" height="40" viewBox="0 0 30 50">${FP32.ear(0)}</svg><svg x="66" y="0" width="24" height="40" viewBox="0 0 30 50">${FP32.ear(1)}</svg>`),
 ear_l:()=>PSV('0 0 30 50',FP32.ear(0,1)),ear_r:()=>PSV('0 0 30 50',FP32.ear(1,1)),
 joint_sticker:()=>{const g=uid('js');return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" class="a32xpiece" aria-hidden="true"><defs>${rg(g,[[0,'#FFF2A8'],[1,'#FFC93C']],.4,.35,.7)}</defs>${C(30,31,26,'#000000',' opacity=".08"')}${['#FF7E7E','#FFA552','#7ED67A','#5EC2F2','#A98CF2'].map((c,i)=>P(`M30 30 L${n(30+28*Math.cos((i*72-90)*D2R))} ${n(30+28*Math.sin((i*72-90)*D2R))} A28 28 0 0 1 ${n(30+28*Math.cos((i*72-18)*D2R))} ${n(30+28*Math.sin((i*72-18)*D2R))}Z`,c)).join('')}${C(30,30,21,`url(#${g})`)}${P(star5(30,31,13),'#FFFFFF')}${C(30,31,3,'#FFCB4D')}${hi(22,20,5,2.4,.7,-30)}</svg>`},
 st:(k)=>{const W=s=>`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" class="a32xpiece a32xst-${k}" aria-hidden="true">${C(32,32,30,'#FFFFFF')}${s}</svg>`;
  if(k==='mouth')return W(C(32,32,30,'#FFE0EA')+P('M8 46 Q8 12 32 12 Q56 12 56 46Z','#FF7FA0')+P('M14 46 Q14 20 32 20 Q50 20 50 46Z','#C2486E')+[18,25,32,39,46].map(x=>R(x-3,20+Math.abs(x-32)*.18,6,6,'#FFFFFF',2)).join('')+P('M20 46 Q32 32 44 46Z','#FF9AB0')+hi(20,16,5,2,.5));
  if(k==='eso')return W(C(32,32,30,'#FFF0DC')+SL('M14 14 Q20 34 50 50','#FF9A3C',15)+SL('M14 14 Q20 34 50 50','#FFC27A',10)+SL('M14 14 Q20 34 50 50','#FFFFFF',2,' stroke-dasharray="2 7" opacity=".8"'));
  if(k==='stom')return W(C(32,32,30,'#FFF8D8')+E(32,38,24,15,'#FFC93C')+E(32,36,20,11,'#FFE680')+E(32,35,16,8,'#7ED6F0')+SL('M22 35 Q28 29 36 31 Q42 33 40 37','#FFFFFF',2,' opacity=".85"')+C(20,22,3,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"')+C(44,20,2.4,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"'));
  if(k==='small')return W(C(32,32,30,'#E6F8E8')+SL('M12 16 Q32 8 46 16 Q52 24 32 26 Q14 28 16 36 Q20 44 46 42 Q54 48 34 54','#5CC57A',10)+SL('M12 16 Q32 8 46 16 Q52 24 32 26 Q14 28 16 36 Q20 44 46 42 Q54 48 34 54','#A6EBAF',6)+[[30,12],[22,30],[40,44]].map(([x,y],i)=>C(x,y,2.2,['#FFCB4D','#FF8A80','#FFFFFF'][i])).join(''));
  if(k==='large')return W(C(32,32,30,'#EEE8FF')+SL('M14 52 V22 Q14 12 24 12 H40 Q50 12 50 22 V52','#9A7CF0',13)+SL('M14 52 V22 Q14 12 24 12 H40 Q50 12 50 22 V52','#C8B4FF',8)+P(star5(32,40,6),'#FFD84D')+hi(18,20,2,5,.5));
  return ''}};
const PIECE32={face:PC32.face,eyes:PC32.eyes,brows:PC32.brows,nose:PC32.nose,mouth:PC32.mouth,ears:PC32.ears,ear_l:PC32.ear_l,ear_r:PC32.ear_r,joint_sticker:PC32.joint_sticker,
 st_mouth:()=>PC32.st('mouth'),st_eso:()=>PC32.st('eso'),st_stom:()=>PC32.st('stom'),st_small:()=>PC32.st('small'),st_large:()=>PC32.st('large')};
// 喀啦先生（ART32.friend('kala',pose)，100×100）手肘、膝蓋圓球的真正位置（％）：A32 的 JP 寫的是 A32 自己畫的人偶，請照這個表放貼紙格子
const KALAPOS32={stand:{elbow:[[31,51.4],[69,51.4]],knee:[[43.6,81.6],[56.4,81.6]]},bend:{elbow:[[25.4,53],[74.6,53]],knee:[[36.4,82],[63.6,82]]}};

/* ---- g_shop32：第十二季商店的圖（content32 第六節）。id 先用 B32 建議的名字（A32 的 a32.txt 定了以後對齊，ART32.ALIAS 可以加對照）
 *   衣服：dcoat32／b_dcoat32 小牙醫外套（薄荷綠）、run32／b_run32 晨跑運動服；頭飾：clip32 牙刷髮夾（王子是牙刷徽章）、mask32 星星眼罩
 *   房間：pillow32 小綿羊抱枕、guess32 五感猜猜箱（玩具）；農場：carrot32 紅蘿蔔種子（4 個長大階段 ART32.farm）；寵物小屋：euca32 尤加利攀爬架
 *   浴室：brushrack32 牙刷架、sand32 刷牙小沙漏、bath32_tub 泡泡大浴缸（浴室升級）、bath32_duck 小鴨架
 *   大寶石：alb32_body 塗色圖集「身體小博士」（6 張線稿 ALB32）、mk32_teeth 紙盤笑笑牙齒、mk32_scope 紙捲小望遠鏡（手作 CR32）、ck32_roll 彩虹蔬菜捲、dent32_sea 海底牙醫站 ---- */
// 衣服畫法（S51 表）：小牙醫外套＝白袍同一個樣子換成薄荷綠＋牙齒徽章；晨跑運動服＝運動上衣＋條紋、短褲（公主是運動短裙）
const DC={w:'#A8E8D4',w2:'#C8F2E6',e:'#7CCDB4',bl:'#FFFFFF',pk:'#FFE6EE'};
const toothBadge=(x,y,k=1)=>T(x,y,k,C(0,0,4.4,'#FFFFFF')+P('M-2.4 -2.4 Q0 -3.6 2.4 -2.4 Q3 1 1.4 3 L.6 1.2 L-.6 1.2 L-1.4 3 Q-3 1 -2.4 -2.4Z','#5CC4B0'));
const RN={c:'#FF9A8A',l:'#FFC8BC',dk:'#E8786A',st:'#FFFFFF',sh:'#7EC6F0'};
Object.assign(S66DRESS,{
 dcoat32:{shape:'short',c:DC.w,l:DC.w2,dk:DC.e,pat:'s66dent',pc:DC.bl,idol:{s51:'dcoat32',sl:DC.w,se:DC.e,sh:'#5CC4B0'}},
 run32:{shape:'short',c:RN.c,l:RN.l,dk:RN.dk,pat:'s66run',pc:RN.st,idol:{s51:'run32',sl:RN.c,se:RN.dk,sh:RN.sh}}});
Object.assign(S66BOY,{
 b_dcoat32:{n:'小牙醫外套',k:'jacket',c:DC.w,l:DC.w2,p:'#7E8AD0',s:'#5CC4B0',s51:{t:'dcoat32'}},
 b_run32:{n:'晨跑運動服',k:'tee',shorts:1,c:RN.c,l:RN.l,p:'#5A72D0',s:RN.sh,s51:{t:'run32'}}});
S66BOY.dcoat32=Object.assign({},S66BOY.b_dcoat32);S66BOY.run32=Object.assign({},S66BOY.b_run32);
Object.assign(S66X.DRESS_NAME,{dcoat32:'小牙醫外套',b_dcoat32:'小牙醫外套',run32:'晨跑運動服',b_run32:'晨跑運動服'});
Object.assign(S66PAT,{
 s66dent:(x,y,c,i)=>{if(i!==0)return '';return SL('M60 106 V138',DC.e,1.4)+R(39,118,10,8,DC.w2,1.6)+R(71,118,10,8,DC.w2,1.6)+SL('M31.4 131 Q60 139.6 88.6 131','#FFFFFF',1.8)},
 s66run:(x,y,c,i)=>{if(i!==0)return '';return SL('M33 120 L38 136 M87 120 L82 136','#FFFFFF',2.4)+SL('M31 131 Q60 139 89 131','#FFFFFF',2)}});
Object.assign(S66JK,{
 dcoat32:(g,D,J)=>{let o=sleeve66(DC.w,DC.e,'#FFFFFF');o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',DC.w)+P('M54 78.6 L60 88 L66 78.6 Q60 81 54 78.6Z',DC.pk)+
  P('M53 77.6 L60 90 L50.6 86 L46.4 80Z M67 77.6 L60 90 L69.4 86 L73.6 80Z',DC.w2)+SL('M60 90 V104',DC.e,1.2)+[94,99].map(y=>C(62.4,y,1.2,'#FFFFFF')).join('')+toothBadge(69,92,1)+SL('M44.2 103.4 H75.8',DC.e,1.2);return o},
 run32:(g,D,J)=>{let o=P('M44 80 Q36 84 35 92 L41 94 Q42 88 46 85Z M76 80 Q84 84 85 92 L79 94 Q78 88 74 85Z',RN.c)+SL('M36 90 L41 92 M84 90 L79 92','#FFFFFF',1.6);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',RN.c)+SL('M53 77.6 Q60 83.4 67 77.6','#FFFFFF',2.2)+SL('M46 84 L46 103 M74 84 L74 103','#FFFFFF',2)+P(star5(60,92,4),'#FFFFFF');return o}});
Object.assign(S66BOOT,{
 dcoat32:S66BOOT.coat32,
 run32:J=>{const fy=166;return [52,66].map(x=>R(x-4.4,fy-10,8.8,6,'#FFFFFF',2)+P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,RN.sh)+SL(`M${x-5.4} ${fy+1.8} H${x+9.6}`,'#FFFFFF',1.4)).join('')}});
Object.assign(S66BJ,{
 dcoat32:(g,F,J)=>P('M39 112 Q37 124 38 132 L47 131 Q45 122 46 114Z M81 112 Q83 124 82 132 L73 131 Q75 122 74 114Z',DC.w)+P('M52 76.6 L60 92 L68 76.6 Q60 80 52 76.6Z',DC.pk)+P('M51 76.4 L60 92 L48.6 88 L43.6 80Z M69 76.4 L60 92 L71.4 88 L76.4 80Z',DC.w2)+
  SL('M60 92 V118',DC.e,1.3)+[98,105,112].map(y=>C(63,y,1.4,'#FFFFFF')).join('')+toothBadge(70,96,1.2),
 run32:(g,F,J)=>SL('M52 76.6 Q60 83 68 76.6','#FFFFFF',2.6)+SL('M43 81 L41.6 112 M77 81 L78.4 112','#FFFFFF',2.2)+P(star5(60,94,5),'#FFFFFF')+R(45.4,155,13.2,3,'#FFFFFF',1.4)+R(61.4,155,13.2,3,'#FFFFFF',1.4)});
Object.assign(S66BS,{dcoat32:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z','#FFFFFF'),run32:J=>''});
// 頭飾（公主 120×172；王子往下 3）：星星眼罩推在額頭上、牙刷髮夾（王子：胸前牙刷徽章）
const HAT66={
 mask32:(dy,boy)=>`<g class="s66hat" transform="translate(0 ${dy})">${SL('M30 30 Q60 22 90 30','#B8A4F4',3)+P('M44 22 Q52 16 60 22 Q68 16 76 22 Q78 32 68 34 Q60 30 52 34 Q42 32 44 22Z','#8E7CE0')+P(star5(52,26,3.4),'#FFE07A')+P(star5(68,26,3.4),'#FFE07A')+hi(48,22,3,1,.5)}</g>`,
 clip32:(dy,boy)=>boy?`<g class="s66hat" transform="translate(0 ${dy})">${C(70,92,6,'#FFFFFF')+C(70,92,6,'none',' stroke="#5CC4B0" stroke-width="1.4"')+`<g transform="rotate(-35 70 92)">${R(68.8,86,2.4,11,'#5CC4B0',1.2)+R(68,83,4,5,'#FFFFFF',1)+SL('M68.4 84.4 h3.2','#BFE6FA',.6)}</g>`}</g>`:
  `<g class="s66hat" transform="translate(0 ${dy})"><g transform="rotate(-28 84 24)">${R(76,22,18,4.4,'#5CC4B0',2.2)+R(90,19.6,7,9,'#FFFFFF',2)+SL('M91 21 v6 M93.4 21 v6 M95.6 21 v6','#BFE6FA',.8)+hi(79,23,3,.8,.6)}</g></g>`};
const HEAD66={mask32:{c:'#8E7CE0',name:'星星眼罩'},clip32:{c:'#5CC4B0',name:'牙刷髮夾'},b_badge32:{c:'#5CC4B0',name:'牙刷徽章'}};
const insTop66=(s,add)=>{let i=s.lastIndexOf('</g>');const secs=s.match(/data-rs="([a-z]+)"/g);if(secs&&secs[secs.length-1]==='data-rs="head"')i=s.lastIndexOf('</g>',i-1);return i>0?s.slice(0,i)+add+s.slice(i):s};
S66X.HAT=HAT66;S66X.HEAD=HEAD66;
// 頭上（look.head＝mask32）、髮夾（look.clip＝clip32）；王子的牙刷徽章 b_badge32（look.clip 或 look.neck）
const HSEL66=(look,boy)=>{if(!look)return [];const o=[];if(look.head==='mask32')o.push('mask32');if(!boy&&look.clip==='clip32')o.push('clip32');if(boy&&(look.clip==='b_badge32'||look.neck==='b_badge32'||look.clip==='clip32'))o.push('clip32');return o};
S66X.wrapPrincess=fn=>function(look){const s=fn.apply(this,arguments);const k=HSEL66(look,false);if(!k.length)return s;return insTop66(s,k.map(x=>HAT66[x](0,false)).join(''))};
// 王子的衣服：原本的漸層最下面混了深藍色，珊瑚、薄荷綠、淡藍會變得灰灰髒髒 → 換成同色系的乾淨陰影（跟公主那套一樣亮）
const CLEAN66={b_run32:RN.dk,run32:RN.dk,b_dcoat32:'#74CDB4',dcoat32:'#74CDB4',b_pj32:'#94A6F2',pj32:'#94A6F2'};
const clean66=(s,look)=>{const c=look&&CLEAN66[look.dress];if(!c)return s;const m=String(s).match(/<linearGradient id="[^"]*t"[^>]*>\s*<stop offset="0" stop-color="[^"]*"\/>\s*<stop offset="1" stop-color="(#[0-9a-fA-F]{6})"/);return m?s.split(m[1]).join(c):s};
// 星星眼罩推在額頭上，不是帽子：先照「沒戴東西」畫頭髮（不然原本的程式會把頭頂頭髮壓平），再把眼罩畫上去
S66X.wrapBoy=fn=>function(look){const A2=[...arguments];if(look&&look.head==='mask32')A2[0]=Object.assign({},look,{head:''});const s=clean66(fn.apply(this,A2),look);const k=HSEL66(look,true);if(!k.length)return s;return insTop66(s,k.map(x=>HAT66[x](3,true)).join(''))};
// 房間玩具、家具（100×100；ROOM32 也登記，房間裡用 roomPlace）
// 小綿羊抱枕：圓圓的小綿羊趴著睡覺（捲捲白毛、閉眼睛、粉紅腮紅，跟咩咩阿姨同一家），影子貼著底
const cloudPillow=()=>{const g=uid('lb'),f=uid('lf');const wool=[[34,40,12],[48,33,13],[63,34,13],[76,42,12],[84,54,11],[80,66,10],[66,68,11],[50,68,11],[37,66,10]];
 return `<defs>${rg(g,[[0,'#FFFFFF'],[.65,'#FCFAFF'],[1,'#E6DEF2']],.42,.3,.75)}${rg(f,[[0,'#FFF3EA'],[1,'#FBDCCD']],.42,.36,.75)}</defs>`+E(53,76.4,39,4.6,'#4A3A7A',' opacity=".2"')+E(53,76,31,3,'#4A3A7A',' opacity=".16"')+
  C(91,57,5.4,'#FFFFFF')+C(91,57,5.4,'none',' stroke="#E6DEF2" stroke-width=".8"')+E(70,75,7,3.6,'#F3CDBB')+wool.map(([x,y,r])=>C(x,y,r,`url(#${g})`)).join('')+E(58,53,26,19,'#FDFBFF')+
  [[52,44],[66,46],[76,56],[62,59]].map(([x,y])=>SL(`M${x-4.6} ${y} a4.6 4.6 0 1 1 6 4.2`,'#E2D8EE',1.5)).join('')+
  E(18.6,55,7.6,4.2,'#FBDCCD',' transform="rotate(24 18.6 55)"')+E(18.8,55.3,4.8,2.3,'#FFB9C4',' transform="rotate(24 18.8 55.3)"')+E(49.6,54,7.6,4.2,'#FBDCCD',' transform="rotate(-24 49.6 54)"')+E(49.4,54.3,4.8,2.3,'#FFB9C4',' transform="rotate(-24 49.4 54.3)"')+
  E(26,74.4,6.4,3.6,'#F3CDBB')+E(42,74.8,6.4,3.6,'#F3CDBB')+E(34,60,15.4,13.6,`url(#${f})`)+[[25,49,6],[33.6,46,7],[42.4,49,6]].map(([x,y,r])=>C(x,y,r,'#FFFFFF')).join('')+SL('M31 46.4 a3.4 3.4 0 1 1 4.6 3','#E2D8EE',1.3)+
  SL('M24.6 60 q3 2.9 6 0 M37.4 60 q3 2.9 6 0','#5A4258',1.7)+cheek(24.4,65,3.2,.75)+cheek(43.6,65,3.2,.75)+E(34,64.2,1.9,1.4,'#F2919F')+SL('M31.4 67 q2.6 2.2 5.2 0','#B8607A',1.2)+hi(62,38,8,3,.7,-8)+hi(40,38,3,1.4,.6,-20)};
const senseToy=()=>T(50,92,1.3,mysteryBox(0,0,1).replace(/^<g transform="translate\(0 0\)">/,''));
Object.assign(ROOM32,{pillow32:()=>cloudPillow(),guess32:()=>`<g class="h32guess">${T(50,90,1.25,shd(0,2,30,4)+R(-28,-44,56,44,'#FFB8CC',6)+R(-28,-44,56,10,'#FF9AB8',5)+C(0,-22,11,'#7A4A6A')+P('M-11 -22 Q-4 -10 0 -22 Q4 -10 11 -22 Q11 -34 0 -33 Q-11 -34 -11 -22Z','#C8A8E8',' opacity=".9"')+P(star5(-18,-34,3),'#FFFFFF')+P(star5(18,-34,3),'#FFFFFF')+P('M-8 -50 Q0 -60 8 -50','none',' stroke="#FFE08A" stroke-width="3"'))}</g>`});
Object.assign(ROOM32_NAME,{pillow32:'小綿羊抱枕',guess32:'五感猜猜箱'});
// 猜猜箱打開時跑出來的東西（點一下隨機一樣）
const GUESS32=[['orange','橘子',()=>orangeF(0,0,1)],['bell','小鈴鐺',()=>bellS(0,0,1)],['flower','香香的花',()=>bouquet(0,0,1)],['duck','小鴨子',()=>duckT(0,0,.8,0)],['ball','軟軟的球',()=>ballS(0,0,.7,'#FF8A80','#FFFFFF')]];
// 寵物小屋玩具：尤加利攀爬架（呼呼最喜歡）
const eucaFrame=()=>shd(50,92,34,3)+R(28,20,6,72,'#C8925A',3)+R(66,20,6,72,'#C8925A',3)+[34,52,70].map(y=>R(28,y,44,5,'#E8B878',2.4)).join('')+R(22,86,56,6,'#A87444',3)+
 [[30,18],[70,16],[50,30],[36,48],[64,62],[44,74]].map(([x,y],i)=>E(x,y,5,3.2,i%2?'#6CB596':'#8FCDB2',` transform="rotate(${i*40} ${x} ${y})"`)).join('')+SL('M30 18 Q50 6 70 16','#8A6A4A',1.6);
// 浴室：牙刷架、刷牙小沙漏、小鴨架、泡泡大浴缸（圖示）
const brushRack=()=>shd(50,88,26,3)+R(24,30,52,10,'#FFFFFF',5)+R(26,40,48,4,'#E0E8F4',2)+[34,46,58,70].map((x,i)=>R(x-1.6,14,3.2,26,['#FF9AB8','#7EC6F0','#8ED27A','#FFCB4D'][i],1.4)+R(x-2.4,8,4.8,8,'#FFFFFF',1.4)+SL(`M${x-2} 10 h4 M${x-2} 13 h4`,'#D8EEF8',.6)).join('')+R(30,44,40,40,'#BFE6FA',8)+P(heartP(50,62,8),'#FFFFFF')+hi(36,52,2,8,.5);
const sandGlass=(t=0)=>shd(50,90,20,3)+R(32,14,36,6,'#C8925A',3)+R(32,82,36,6,'#C8925A',3)+R(34,20,3,62,'#E8B878',1.4)+R(63,20,3,62,'#E8B878',1.4)+P('M38 20 H62 Q62 40 50 51 Q38 40 38 20Z','#E4F6FF',' opacity=".9"')+P('M38 82 H62 Q62 62 50 51 Q38 62 38 82Z','#E4F6FF',' opacity=".9"')+
 P('M42 26 H58 Q57 38 50 46 Q43 38 42 26Z','#FF9AB8')+P('M41 82 H59 Q56 72 50 70 Q44 72 41 82Z','#FF9AB8')+`<g class="rd4tw">${R(49,50,2,20,'#FF9AB8',1)}</g>`+hi(40,30,1.2,6,.6);
const duckRack=()=>shd(50,90,36,3)+R(12,56,76,7,'#DCCBF8',3.5)+R(16,63,6,8,'#C6B4EA',1)+R(78,63,6,8,'#C6B4EA',1)+R(12,30,76,6,'#DCCBF8',3)+R(16,36,6,8,'#C6B4EA',1)+R(78,36,6,8,'#C6B4EA',1)+
 [[24,56,1],[44,56,.8],[64,56,1],[34,30,.8],[58,30,.9]].map(([x,y,k],i)=>T(x,y,k*1.2,E(0,-6,9,6,['#FFD84A','#FF9AB8','#7EC6F0','#8ED27A','#FFD84A'][i])+C(6,-13,5,['#FFD84A','#FF9AB8','#7EC6F0','#8ED27A','#FFD84A'][i])+P('M10 -13 l5 1 l-5 2z','#FF9A4A')+C(7,-14.4,.9,'#2A1E36'))).join('');
const bubbleTubIcon=()=>shd(50,90,40,3)+P('M12 52 H88 Q86 84 60 86 H40 Q14 84 12 52Z','#FFC8DA')+R(8,48,84,8,'#FFFFFF',4)+[[20,44,8],[32,36,10],[46,32,11],[60,36,10],[74,42,9],[84,48,6],[40,44,7],[56,44,7]].map(([x,y,r],i)=>C(x,y,r,['#FFFFFF','#E8F6FF','#FFF0F6','#F2ECFF'][i%4],' stroke="#B8E0F2" stroke-width=".8"')).join('')+
 [[26,22,4],[70,18,5],[50,12,3]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' opacity=".8" stroke="#9AD8F2" stroke-width=".8"')).join('')+P(star5(30,68,4),'#FFFFFF')+P(heartP(64,68,4),'#FFFFFF')+R(26,86,8,6,'#FFCB4D',2)+R(66,86,8,6,'#FFCB4D',2);
// 農場：紅蘿蔔 4 個階段（0 種子、1 發芽、2 葉子長大、3 拔起來的大紅蘿蔔）
const carrotStage=k=>{let d=shd(50,90,26,3)+E(50,84,26,7,'#B8865A');
 if(k===0)return d+E(50,82,10,4,'#8A5E3A')+[[44,80],[50,79],[56,81]].map(([x,y])=>E(x,y,1.6,1,'#F2D8B0')).join('');
 if(k===1)return d+SL('M50 82 V70','#5DAA5A',2)+E(45,68,5,3,'#7CC46A',' transform="rotate(-30 45 68)"')+E(55,66,5,3,'#6CB85A',' transform="rotate(30 55 66)"');
 if(k===2)return d+P('M44 82 Q50 90 56 82Z','#FF9A4A')+[[-24,-30],[-8,-38],[8,-38],[24,-30]].map(([a,b],i)=>SL(`M50 82 Q${50+a*.4} ${82+b*.6} ${50+a} ${82+b}`,'#5DAA5A',2)+E(50+a,82+b,5,8,i%2?'#6CB85A':'#7CC46A',` transform="rotate(${a} ${50+a} ${82+b})"`)).join('');
 return shd(50,92,22,3)+P('M38 42 Q50 36 62 42 Q60 70 50 92 Q40 70 38 42Z','#FF9A4A')+SL('M42 52 h6 M54 60 h5 M44 68 h5','#E8783A',1.4)+[[-14,-14],[-4,-22],[6,-22],[16,-14]].map(([a,b],i)=>SL(`M50 40 Q${50+a*.4} ${40+b*.6} ${50+a} ${40+b}`,'#5DAA5A',2)+E(50+a,40+b,4,7,i%2?'#6CB85A':'#7CC46A',` transform="rotate(${a*2} ${50+a} ${40+b})"`)).join('')+hi(44,50,2,8,.4)+eye(46,56,1.6,2)+eye(54,56,1.6,2)+smile(50,62,2.4,1.6,'#8A3A2A',1)};
const seedPack=()=>shd(50,90,26,3)+R(26,16,48,70,'#FFF2D8',4)+R(26,16,48,14,'#8ED27A',4)+T(50,82,.62,carrotStage(3).replace(/<ellipse cx="50" cy="92"[^>]*\/>/,'').replace(/^/,'<g transform="translate(-50 -92)">')+'</g>')+[[34,24],[50,22],[66,24]].map(([x,y])=>E(x,y,2,1.2,'#FFFFFF')).join('');
// 小小廚師：彩虹蔬菜捲（餅皮捲已經切好的蔬菜，不用刀火）
const vegRoll=()=>shd(50,88,34,3)+E(50,80,36,8,'#FFFFFF')+E(50,79,32,6,'#F2EEF8')+[[30,'#FF6A5A'],[44,'#FFCB4D'],[58,'#8ED27A'],[72,'#B88AE8']].map(([x,c])=>`<g transform="rotate(-10 ${x} 62)">${E(x,62,9,14,'#F6E2B8')+E(x,52,7,4,c)+E(x,52,4,2.4,'#FFFFFF',' opacity=".5"')}</g>`).join('');
// 手作：紙盤笑笑牙齒、紙捲小望遠鏡（m9zj 手作格式）
const PLATE='M30 100 A70 70 0 1 0 170 100 A70 70 0 1 0 30 100Z';const ROLL='M76 30 H124 V176 H76Z';
Object.assign(NEWCR32,{
 teeth32:{n:'紙盤笑笑牙齒',gift:'mk32_teeth',piece:PLATE,cut:[PLATE.replace(/Z$/,'')],anim:'bob',org:[100,100],vb:[20,20,160,160],hang:0,
  over:(u,c)=>`<path d="M50 100 Q100 160 150 100 Q100 132 50 100Z" fill="#E8607A"/>`,
  parts:{teeth:{at:[100,110],z:'front',box:[56,98,88,22],d:u=>[64,80,96,112,128].map(x=>`<rect x="${x}" y="100" width="14" height="14" rx="4" fill="#FFFFFF"/>`).join('')},
   tongue:{at:[100,128],z:'front',box:[84,118,32,20],d:u=>`<ellipse cx="100" cy="128" rx="14" ry="8" fill="#FF9AB0"/>`},
   eyes:{at:[100,66],z:'front',box:[66,54,68,26],d:u=>`<circle cx="78" cy="66" r="9" fill="#3A2A4A"/><circle cx="122" cy="66" r="9" fill="#3A2A4A"/><circle cx="81" cy="62" r="3" fill="#FFFFFF"/><circle cx="125" cy="62" r="3" fill="#FFFFFF"/>`}}},
 scope32:{n:'紙捲小望遠鏡',gift:'mk32_scope',piece:ROLL,cut:[ROLL.replace(/Z$/,'')],anim:'sway',org:[100,30],vb:[50,10,100,180],hang:0,
  over:(u,c)=>`<path d="M84 34 V172" stroke="#FFFFFF" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
  parts:{lens:{at:[100,30],z:'front',box:[70,18,60,24],d:u=>`<ellipse cx="100" cy="30" rx="26" ry="8" fill="#BFE6FA"/><ellipse cx="94" cy="28" rx="8" ry="2.4" fill="#FFFFFF"/>`},
   band:{at:[100,100],z:'front',box:[72,90,56,20],d:u=>`<rect x="74" y="92" width="52" height="16" rx="4" fill="#FF9AB8"/>`},
   star:{at:[100,146],z:'front',box:[82,128,36,36],d:u=>`<path d="${star5(100,146,14)}" fill="#FFD86A"/>`}}}});
Object.assign(NEWSAMPLE32,{teeth32:{k:'teeth32',c:2,s:[],t:[]},scope32:{k:'scope32',c:4,s:[],t:[]}});
// 塗色圖集「身體小博士」6 張（200×200；格式同 ALB31）
const cr32=(t,a)=>[t,a];
const kid32=(x,y,k=1)=>[cr32('circle',`cx="${x}" cy="${y}" r="${18*k}"`),cr32('path',`d="M${x-16*k} ${y+50*k} Q${x-18*k} ${y+22*k} ${x} ${y+18*k} Q${x+18*k} ${y+22*k} ${x+16*k} ${y+50*k}Z"`)];
const kidD32=(x,y,k=1)=>ceye32(x-6*k,y-2*k,2*k)+ceye32(x+6*k,y-2*k,2*k)+cdl32(`M${x-5*k} ${y+7*k} Q${x} ${y+11*k} ${x+5*k} ${y+7*k}`,1.6);
const ALB32={body:[
 {id:'ab32_sense',n:'五種感覺',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M0 160 H200 V200 H0Z"'),...kid32(100,70),cr32('circle','cx="34" cy="40" r="16"'),cr32('circle','cx="166" cy="40" r="16"'),cr32('circle','cx="34" cy="120" r="16"'),cr32('circle','cx="166" cy="120" r="16"'),cr32('circle','cx="100" cy="166" r="16"')],
  deco43:kidD32(100,70)+cdl32('M26 40 Q34 32 42 40 Q34 48 26 40Z',1.6)+cdl32('M160 36 Q170 30 172 40 Q170 48 162 46',1.6)+cdl32('M30 118 Q34 110 38 118 Q34 128 30 118Z',1.6)+cdl32('M158 120 Q166 128 174 120',1.6)+cdl32('M94 160 v-6 M100 158 v-8 M106 160 v-6 M92 166 H108',1.6)},
 {id:'ab32_kala',n:'喀啦先生',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M0 170 H200 V200 H0Z"'),cr32('circle','cx="100" cy="42" r="22"'),cr32('path','d="M74 72 Q100 64 126 72 Q132 100 126 124 Q100 132 74 124 Q68 100 74 72Z"'),
  cr32('circle','cx="66" cy="80" r="8"'),cr32('circle','cx="134" cy="80" r="8"'),cr32('circle','cx="52" cy="110" r="7"'),cr32('circle','cx="148" cy="110" r="7"'),cr32('circle','cx="84" cy="140" r="8"'),cr32('circle','cx="116" cy="140" r="8"'),cr32('circle','cx="80" cy="162" r="7"'),cr32('circle','cx="120" cy="162" r="7"')],
  deco43:ceye32(92,40,2.4)+ceye32(108,40,2.4)+cdl32('M93 50 Q100 55 107 50',1.8)+cdl32('M66 80 L52 110 L58 128 M134 80 L148 110 L142 128 M84 140 L80 162 M116 140 L120 162',3)+cdl32('M30 40 q6 -6 12 0 M158 40 q6 -6 12 0',1.6)},
 {id:'ab32_tall',n:'量身高',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M0 170 H200 V200 H0Z"'),cr32('path','d="M30 20 H58 V170 H30Z"'),...kid32(120,64),cr32('path','d="M30 54 H100"')],
  deco43:kidD32(120,64)+[40,60,80,100,120,140,160].map(y=>cdl32(`M30 ${y} H${y%40?40:46}`,1.6)).join('')+cdl32('M150 30 l4 9 10 2 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -2Z',1.6)},
 {id:'ab32_brush',n:'刷刷牙',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M0 160 H200 V200 H0Z"'),...kid32(90,66),cr32('path','d="M120 80 L160 40 L166 46 L126 86Z"'),cr32('path','d="M156 34 L170 20 L180 30 L166 44Z"'),cr32('circle','cx="40" cy="40" r="12"'),cr32('circle','cx="160" cy="120" r="10"')],
  deco43:kidD32(90,66)+cdl32('M84 76 h12',2)+cdl32('M162 24 l10 10 M166 22 l10 10',1.4)+cdl32('M150 112 a10 10 0 0 0 20 0',1.4)},
 {id:'ab32_slide',n:'食物滑水道',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M20 30 Q40 10 60 30 Q50 40 40 40 Q30 40 20 30Z"'),cr32('path','d="M40 40 Q50 90 100 90 Q120 90 120 110 Q120 130 150 130 Q180 130 180 160 V180 H160 V160 Q160 150 150 150 Q100 150 100 110 Q80 110 70 100 Q20 90 30 40Z"'),cr32('circle','cx="100" cy="100" r="14"'),cr32('ellipse','cx="150" cy="140" rx="10" ry="8"')],
  deco43:ceye32(96,98,2)+ceye32(104,98,2)+cdl32('M96 106 Q100 109 104 106',1.4)+cdl32('M24 30 h32',1.4)+[[60,60],[130,170],[170,110]].map(([x,y])=>cdl32(`M${x} ${y} l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1Z`,1.4)).join('')},
 {id:'ab32_sleep',n:'晚安睡覺',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M20 120 H180 V170 H20Z"'),cr32('path','d="M20 90 H40 V170 H20Z"'),cr32('ellipse','cx="64" cy="112" rx="24" ry="12"'),cr32('path','d="M70 120 Q120 100 180 118 V150 Q120 140 70 150Z"'),cr32('circle','cx="64" cy="98" r="16"'),cr32('path','d="M150 20 a24 24 0 1 0 20 38 a18 18 0 1 1 -20 -38Z"')],
  deco43:cdl32('M56 98 q4 3 8 0 M66 98 q4 3 8 0',1.6)+cdl32('M110 60 h10 l-10 10 h10 M130 40 h8 l-8 8 h8',1.8)+cdl32('M30 30 l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1Z',1.4)}]};
const ALBDEMO32=['#E8F6FF','#FFE6EE','#FFD8C8','#FFB8CC','#FFE08A','#8ED27A','#B8A4F4','#7EC6F0','#FFCB4D','#FF9AB8','#FFFFFF','#FFFFFF','#FFFFFF','#FFFFFF'];
const albThumb32=P=>svgW('0 0 200 200',P.r.map(([t,a],k)=>`<${t} ${a} fill="${ALBDEMO32[k%ALBDEMO32.length]}" stroke="${CINK32}" stroke-width="4" stroke-linejoin="round"/>`).join('')+P.deco43);
const albCover=()=>shd(50,90,30,3)+R(24,14,52,72,'#5CC4B0',4)+R(28,18,44,64,'#FFFFFF',3)+`<svg x="30" y="22" width="40" height="40" viewBox="0 0 200 200">${albThumb32(ALB32.body[0]).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`+R(30,66,40,5,'#BFF0D8',2)+R(34,74,32,4,'#FFE08A',2)+R(20,14,8,72,'#48AE9C',3);
// 海底牙醫站（大寶石場地）圖示
const seaDentIcon=()=>{const g=uid('sd');return `<defs>${lg(g,[[0,'#9EDCF8'],[1,'#4A9AD8']])}</defs>`+R(10,10,80,80,`url(#${g})`,14)+[[24,70,'#FF9AB8'],[72,74,'#FFCB4D']].map(([x,y,c])=>SL(`M${x} 90 Q${x-6} ${y} ${x} ${y-14} Q${x+6} ${y-24} ${x} ${y-30}`,c,4)).join('')+T(50,60,1,R(-16,-12,32,22,'#FFFFFF',8)+R(-12,-30,4,20,'#C8CCDC',2)+C(-10,-30,5,'#FFE08A'))+[[30,30,4],[64,24,3],[44,20,2.6]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' opacity=".7"')).join('')};
Object.assign(ITEMS32,{
 dcoat32:()=>I100(shd(50,90,30,3)+P('M28 30 L40 22 Q50 28 60 22 L72 30 L80 50 L70 54 V86 H30 V54 L20 50Z',DC.w)+P('M44 23 L50 40 L56 23','none',` stroke="${DC.e}" stroke-width="2"`)+toothBadge(62,46,1.8)+[52,62,72].map(y=>C(50,y,1.8,'#FFFFFF')).join('')),
 run32:()=>I100(shd(50,90,30,3)+P('M30 28 L40 22 Q50 28 60 22 L70 28 L78 40 L70 44 V66 H30 V44 L22 40Z',RN.c)+SL('M40 22 Q50 30 60 22','#FFFFFF',2.4)+SL('M34 40 V64 M66 40 V64','#FFFFFF',2.4)+P(star5(50,46,5),'#FFFFFF')+R(32,68,16,16,'#5A72D0',3)+R(52,68,16,16,'#5A72D0',3)+SL('M34 70 V84 M66 70 V84','#FFFFFF',1.6)),
 clip32:()=>I100(shd(50,86,24,3)+`<g transform="rotate(-28 50 50)">${R(22,44,46,12,'#5CC4B0',6)+R(64,38,18,24,'#FFFFFF',5)+SL('M67 42 v16 M72 42 v16 M77 42 v16','#BFE6FA',1.6)+hi(30,47,8,2,.6)}</g>`),
 mask32:()=>I100(shd(50,82,30,3)+SL('M12 46 Q50 34 88 46','#B8A4F4',4)+P('M22 40 Q36 28 50 40 Q64 28 78 40 Q82 60 64 62 Q50 56 36 62 Q18 60 22 40Z','#8E7CE0')+P(star5(36,46,7),'#FFE07A')+P(star5(64,46,7),'#FFE07A')+hi(30,38,6,2,.5)),
 pillow32:()=>I100(cloudPillow()),guess32:()=>I100(ROOM32.guess32()),
 carrot32:()=>I100(seedPack()),euca32:()=>I100(eucaFrame()),brushrack32:()=>I100(brushRack()),sand32:()=>I100(sandGlass()),bath32_duck:()=>I100(duckRack()),bath32_tub:()=>I100(bubbleTubIcon()),
 alb32_body:()=>I100(albCover()),mk32_teeth:()=>I100(shd(50,90,34,3)+C(50,50,36,'#FFF6E8')+C(50,50,36,'none',' stroke="#F2D8B0" stroke-width="3"')+P('M24 52 Q50 84 76 52 Q50 66 24 52Z','#E8607A')+[30,38,46,54,62].map(x=>R(x,52,7,8,'#FFFFFF',2)).join('')+C(38,36,5,'#3A2A4A')+C(62,36,5,'#3A2A4A')+C(40,34,1.6,'#FFFFFF')+C(64,34,1.6,'#FFFFFF')),
 mk32_scope:()=>I100(shd(50,90,26,3)+`<g transform="rotate(-30 50 50)">${R(38,14,24,72,'#F2D8B0',4)+R(38,40,24,10,'#FF9AB8',2)+E(50,14,12,4,'#BFE6FA')+P(star5(50,66,6),'#FFD86A')}</g>`),
 ck32_roll:()=>I100(vegRoll()),dent32_sea:()=>I100(seaDentIcon())});
ITEMS32.b_dcoat32=ITEMS32.dcoat32;ITEMS32.b_run32=ITEMS32.run32;
// 王子的牙刷徽章、小牙醫遊樂園卡片圖示
ITEMS32.b_badge32=()=>I100(shd(50,88,26,3)+C(50,50,30,'#FFFFFF')+C(50,50,30,'none',' stroke="#5CC4B0" stroke-width="5"')+C(50,50,24,'#E8FAF4')+`<g transform="rotate(-35 50 50)">${R(46,26,8,40,'#5CC4B0',4)+R(44,16,12,16,'#FFFFFF',4)+R(44,16,12,16,'none',4,' stroke="#BFE6FA" stroke-width="1.6"')+SL('M47 19 v10 M50 19 v10 M53 19 v10','#7EC6F0',1.4)}</g>`+hi(38,36,6,3,.6,-30));
ITEMS32.dent32=()=>I100(shd(50,90,32,3)+R(14,14,72,72,'#BFEFE4',18)+P('M30 40 Q30 28 39 28 Q45 29 50 31 Q55 29 61 28 Q70 28 70 40 Q70 54 64 68 Q62 76 58 72 Q55 64 54 60 Q50 58 46 60 Q45 64 42 72 Q38 76 36 68 Q30 54 30 40Z','#FFFFFF')+eye(43,44,2.4,2.8)+eye(57,44,2.4,2.8)+smile(50,52,4,3,'#5A6A8A',1.6)+cheek(38,50,2.6,.6)+cheek(62,50,2.6,.6)+`<g transform="rotate(30 74 30)">${R(70,10,8,30,'#FF9AB8',4)+R(68,6,12,10,'#FFFFFF',3)}</g>`+[[22,24,3],[80,62,2.4]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' opacity=".8"')).join(''));
const FARM32={carrot32:carrotStage};
// 掛進遊戲（S66.hook 會一起做）：頭飾畫在公主／王子頭上；小放大鏡加進道具表 IDOL.PR（王子沒有自己的會用公主那張）
const _hk66=S66X.hook;S66X.hook=function(){const r=_hk66.apply(this,arguments);const E=G.__ev;if(typeof E!=='function')return r;
 if(!G.__s66wrap){G.__s66wrap=1;
  try{E('princess=window.S66.wrapPrincess(princess);boySVG=window.S66.wrapBoy(boySVG)');if(G.RIG&&G.RIG.girl){G.RIG.girl=S66X.wrapPrincess(G.RIG.girl);if(G.RIG.boy)G.RIG.boy=S66X.wrapBoy(G.RIG.boy)}}catch(e){console.log('s66 hat',e)}
  try{E('(()=>{const _p=IDOL.PR;IDOL.PR=g=>{const o=_p(g);try{o.mag32=window.S66.PROP.mag32}catch(e){}return o}})()')}catch(e){console.log('s66 prop',e)}}
 return r};

/* ---- y_export32：掛到 window（ART32、BG66、PET66、S66） ---- */
const _h32=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const FR32=(typeof FRS32!=='undefined')?FRS32:{};const FR32_NAME=(typeof FRS32_NAME!=='undefined')?FRS32_NAME:{};
const BGS32=(typeof SCN32!=='undefined')?SCN32:{};const SCENE32_NAME=(typeof SCN32_NAME!=='undefined')?SCN32_NAME:{};
const ITEM32=Object.assign({koala32:()=>PET66.koala32()},(typeof ITEMS32!=='undefined')?ITEMS32:{});
const POSE32=['stand','wave','happy','talk'];
const fpose32=(k,p)=>{p=p||'stand';if(POSE32.includes(p))return p;if(k==='kala'&&(p==='bend'||p==='sit'||p==='card'))return p;if(k==='sheep_nurse'&&p==='stamp')return p;return 'stand'};
// 畫一張場景（BG66 和 ART32.scene 同一條路）：故事、小客人、明信片、繪本不放小朋友（n32f 的 window.__b32nk 判斷；也可以 BG66[k](W,H,{kids:0})）
const drawS32=(k,W,H,o)=>{let d;const nk0=NK;try{NK=o&&o.kids!=null?!o.kids:!!(G.__b32nk&&G.__b32nk())}catch(e){NK=false}const nk=NK;SHR31={};try{d=BGS32[k](W,H)}finally{SHR31=null;NK=nk0}
 try{if(typeof G.__b32scan==='function'){const r=G.__b32scan(k,d,W,H,nk);if(typeof r==='string')d=r}}catch(e){}return d};
const ART32={
 scene:(k,W,H)=>{W=W||800;H=H||450;if(!_h32(BGS32,k))return '';const d=drawS32(k,W,H);return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="a32xscene" aria-hidden="true">${d}</svg>`},
 friend:(id,pose)=>_h32(FR32,id)?svgW('0 0 100 100',FR32[id](fpose32(id,pose)),'a32xfr a32x-'+id):'',
 friendIn:(id,pose)=>_h32(FR32,id)?FR32[id](fpose32(id,pose)):'',
 item:id=>_h32(ITEM32,id)?ITEM32[id]():(id==='ruler32'||id==='lamp32')?G.S66.roomThumb(id):'',
 card:w=>card32(String(w||'').toLowerCase()),      // phonics 圖卡（levels12.md 的 25 個字）；沒有的回傳 ''（A32 用 ART31.card／ICONART 退路）
 piece:id=>_h32(PIECE32,id)?PIECE32[id]():'',    // 身體拼圖零件（名字照 a32.txt；滑水道 st_ 開頭）
 kalaPos:pose=>KALAPOS32[pose==='bend'?'bend':'stand'],   // 喀啦先生手肘、膝蓋的位置（％）
 dental:(animal,state)=>DENT.dental(animal,state),germ:k=>DENT.germ(k),dentBG:(kind,W,H)=>DENT.dentBG(kind,W,H),dentChair:k=>DENT.dentChair(k),teeth:(nn,b)=>DENT.teeth(nn,b),   // 小牙醫的圖
 farm:(id,stage)=>FARM32[id]?svgW('0 0 100 100',FARM32[id](Math.max(0,Math.min(3,stage|0))),'a32xfarm'):'',
 list:()=>({scenes:Object.keys(BGS32),friends:Object.keys(FR32),poses:POSE32.concat(['bend','sit','card','stamp']),items:Object.keys(ITEM32),cards:Object.keys(CARD32),pieces:Object.keys(PIECE32),pets:['koala32'],dental:Object.keys(DTA),room:Object.keys(ROOM32),album:ALB32.body.map(P=>P.id),crafts:Object.keys(NEWCR32)}),
 ALIAS:{},
 FRIEND_NAME:FR32_NAME,SCENE_NAME:SCENE32_NAME
};
G.ART32=ART32;
G.BG66=Object.assign(G.BG66||{});Object.keys(BGS32).forEach(k=>{G.BG66[k]=function(W,H,o){return drawS32(k,W,H,o)}});   // 場景升級（n32e5）在這裡記下每一層的位置
G.BG66_CH={66:'check66',67:'gym67',68:'snack68',69:'bath69',70:'night70'};
// 故事頁（A32 的 pgBg）：第 1 頁 BG66_OPEN，第 2～4 頁輪流 BG66_STORY，最後一頁主場景；季完結 BG66_FIN。每一關輪流的場景建議 BG66_LV（最後一個在後半段才出現，不劇透）
G.BG66_OPEN={66:'check66',67:'gym67',68:'snack68',69:'bath69',70:'night70'};
G.BG66_STORY={66:['gate66','check66','sense66'],67:['gym67','gym67','field67'],68:['snack68','slide68','wash68'],69:['bath69','class69','bathN69'],70:['night70','night70','morning70']};G.BG66_FIN='cert70';
G.BG66_LV={66:['check66','sense66','gate66'],67:['gym67','field67','sunny67'],68:['snack68','slide68','wash68','gate68'],69:['bath69','class69','bathN69'],70:['night70','morning70','cert70']};
G.PET66=PET66;G.PET66_NAME={koala32:'小無尾熊呼呼'};
const S66=G.S66||{};S66.LIVE=true;if(typeof S66X!=='undefined')Object.assign(S66,S66X);G.S66=S66;
// 房間佈置（S66.ROOM／roomPlace／roomThumb／ROOMPOS；房間座標 800×400（SCREENS.room 的 svg.bg），同 3.1 的 S61）。格子 id 見 dev/art32_api.txt
const ROOMPOS32={ruler32:[712,40,120],lamp32:[592,258,84],pillow32:[119,159,84],guess32:[446,322,72]};
S66.ROOM=ROOM32;S66.ROOM_NAME=ROOM32_NAME;S66.ROOMPOS=ROOMPOS32;
S66.roomPlace=(id,x,y,w)=>{const f=ROOM32[id];if(!f)return '';const p=ROOMPOS32[id]||[0,0,100];x=x!=null?x:p[0];y=y!=null?y:p[1];w=w!=null?w:p[2];
 return `<svg class="s66rm s11rm s11rm-${id} h32rm" data-id="${id}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w)}" viewBox="0 0 100 100" overflow="visible">${f()}</svg>`};
S66.roomThumb=id=>{const f=ROOM32[id];return f?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#FFF4E8"/>${id==='ruler32'?ruler32(6,{still:1}):f()}</svg>`:''};
// A32 讀 ART32 上的房間介面（n32a1 健康角落 body32、n32c3 商店 ready()）；商店的小綿羊抱枕、五感猜猜箱放在 B32 的房間格子 h32「小博士玩具」
ART32.roomPlace=(id,x,y,w)=>S66.roomPlace(id,x,y,w);ART32.roomThumb=id=>S66.roomThumb(id);ART32.ROOMPOS=ROOMPOS32;ART32.ROOMSLOT32={pillow32:'h32',guess32:'h32'};
ART32.hook=()=>{try{S66.hook()}catch(e){console.log('art32 hook',e)}return true};
S66.ruler=(lit,a)=>svgW('0 0 100 100',ruler32(lit),'h32ruler',a?' '+a:'');S66.lamp=(on,a)=>svgW('0 0 100 100',lamp32(on),'h32lamp',a?' '+a:'');
S66.GUESS=GUESS32;S66.FARM=FARM32;
G.G32ART=G32ART;G.COL32={P:COL32,DEMO:COL32DEMO};G.CR32={NEWCR:NEWCR32,NEWSAMPLE:NEWSAMPLE32,GIFTK:{cr32_cupphone:'cupphone32',mk32_teeth:'teeth32',mk32_scope:'scope32'}};
G.ALB32={body:ALB32.body,DEMO:ALBDEMO32,NAME:{body32:'身體小博士'},thumb:albThumb32};
PET66.toy={euca32:()=>svgW('0 0 100 100',eucaFrame(),'p32toy')};
if(typeof document!=='undefined'){try{if(!document.getElementById('a32xcss')){const st=document.createElement('style');st.id='a32xcss';st.textContent=CSS32;(document.head||document.documentElement).appendChild(st)}}catch(e){}}

}catch(e){try{console.log("n32e_art",e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);
