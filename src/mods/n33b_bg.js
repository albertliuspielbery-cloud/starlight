/* ================= 3.2 補齊（7.2.1）小遊戲背景 ART33（n33b_bg.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始碼 qa/v321/b32/src/*.js（小幫手沿用 qa/v32/b32/src 的 a0～a6），用 qa/v321/b32/asm.py 組成，不要直接改。介面說明 dev/art33_api.txt。
 * 第一段：純美術，只掛 window.ART33。第二段（最後）：接進遊戲（星光舞台、小小郵差、動物園、腳踏車…），只換背景，不改玩法；ART33.on=false 可以整個關掉。 */
(function(G){try{
/* ---- a0_lib：共用小工具（照 3.1 B31 的 a_lib 複製，id 前綴改 a32；3.2 B32） ---- */
const n=v=>{const x=Math.round(+v*10)/10;return Object.is(x,-0)?'0':String(x)};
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
const eye=(x,y,rx,ry=rx*1.18,c='#2A1E36')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}"/><ellipse cx="${n(x+rx*.32)}" cy="${n(y-ry*.36)}" rx="${n(rx*.42)}" ry="${n(ry*.4)}" fill="#FFFFFF"/><circle cx="${n(x-rx*.35)}" cy="${n(y+ry*.4)}" r="${n(rx*.18)}" fill="#FFFFFF" opacity=".8"/>`;
const eyes2=(x1,x2,y,rx,ry,c)=>`<g class="blink" style="transform-origin:${n((x1+x2)/2)}px ${n(y)}px;transform-box:view-box">${eye(x1,y,rx,ry,c)}${eye(x2,y,rx,ry,c)}</g>`;
const happyEyes=(x1,x2,y,w,c='#2A1E36')=>SL(`M${n(x1-w)} ${n(y+w*.4)} Q${n(x1)} ${n(y-w*.7)} ${n(x1+w)} ${n(y+w*.4)} M${n(x2-w)} ${n(y+w*.4)} Q${n(x2)} ${n(y-w*.7)} ${n(x2+w)} ${n(y+w*.4)}`,c,w*.5);
const cheek=(x,y,r=3.4,op=.55)=>E(x,y,r,r*.62,'#FF9FB0',` opacity="${op}"`);
const smile=(x,y,w=4,h=3,c='#5A2A3A',sw=1.6)=>SL(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h)} ${n(x+w)} ${n(y)}`,c,sw);
const openM=(x,y,w=4,h=4,c='#6A2A3A')=>P(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h*1.6)} ${n(x+w)} ${n(y)}Z`,c)+E(x,y+h*.75,w*.45,h*.3,'#FF8FA0');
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
const P5S=()=>window.PEN5&&!window.P5Goff?window.PEN5:null;
const parrot=(x,y,s,c1='#E8503A',c2='#FFCB4D',c3='#4FA8E8')=>P5S()?T(x,y,s,P5S().perch(P5S().parrot(/^#4/.test(c1)?'b':'r'),.34)):T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+P('M-2 -2 Q-6 10 -4 18 L0 10 L4 18 Q6 10 2 -2Z',c3)+E(0,-8,6,8,c1)+E(-2,-6,3,5,c2,' opacity=".9"')+C(1,-16,5,c1)+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(2.6,-17,1.4,'#FFFFFF')+C(2.8,-17,.8,'#2A1E36')}</g>`+P('M5 -16 Q10 -15 8 -11 Q6 -13 4 -13Z','#F2E2C8')+SL('M-2 2 v3 M2 2 v3','#5A4A4A',1));
const toucan=(x,y,s)=>P5S()?T(x,y,s,P5S().perch(P5S().toucan(),.34)):T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+E(0,-6,6,9,'#2E2E3E')+E(1,-10,4,4,'#FFF6D8')+C(1,-15,5,'#2E2E3E')+C(2.6,-16,1.2,'#FFFFFF')+P('M5 -17 Q18 -17 18 -12 Q14 -10 5 -12Z','#FFA03A')+P('M5 -14 Q14 -12 18 -12 Q12 -10 5 -12Z','#FFD24A')+P('M-3 2 L-1 10 L1 2Z','#2E2E3E'));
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
const arm=(sx,sy,hx,hy,c,c2,w=7.6,cls='',org='')=>{const [g,dg]=shareId('am'+c+c2,'am');const inner=(dg?`<defs>${lg(g,[[0,c],[1,c2]])}</defs>`:'')+SL(`M${n(sx)} ${n(sy)} Q${n((sx+hx)/2+(hx>50?3:-3))} ${n((sy+hy)/2+2)} ${n(hx)} ${n(hy)}`,`url(#${g})`,w)+C(hx,hy,w*.62,c)+hi(hx-1.2,hy-1.4,1.4,1,.45);
 return cls?`<g class="${cls}" style="transform-box:fill-box;transform-origin:${org}">${inner}</g>`:inner};
const arms=(pose,c,c2,o={})=>{const [L,Rr]=HANDS[pose]||HANDS.stand;const sl=o.sl||[38,60],sr=o.sr||[62,60];
 if(pose==='namaste')return arm(sl[0],sl[1],47.4,64,c,c2,o.w)+arm(sr[0],sr[1],52.6,64,c,c2,o.w)+P('M46 66 Q47 56 50 54 Q53 56 54 66 Q50 68 46 66Z',c)+SL('M50 55 V66',c2,.8,' opacity=".6"')+hi(48,58,1,3,.45);
 return arm(sl[0],sl[1],L[0],L[1],c,c2,o.w)+(pose==='wave'?arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w,'a31xarm a31xwv','0% 100%')+`<g opacity=".75">${SL(`M${Rr[0]+6} ${Rr[1]-7} q4 5 2 11 M${Rr[0]+10} ${Rr[1]-10} q5 7 2 15`,'#FFC24D',1.6)}</g>`:arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w))};
const face=(pose,x1,x2,y,r,my,o={})=>{let s='';
 if(pose==='happy')s+=happyEyes(x1,x2,y,r*1.05,o.ec||'#2A1E36');else s+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(x1,y,r,r*1.2,o.ec)}${eye(x2,y,r,r*1.2,o.ec)}</g>`;
 s+=cheek(x1-r*1.2,y+r*2.1,r*.95)+cheek(x2+r*1.2,y+r*2.1,r*.95);
 if(o.noMouth)return s;
 s+=pose==='talk'?openM((x1+x2)/2,my,3.2,3.4):(pose==='happy'||pose==='wave'?openM((x1+x2)/2,my,3,2.6):smile((x1+x2)/2,my,3.4,2.6));return s};
const body=(c,c2,belly,o={})=>{const g=uid('bd');const bx=o.bx||0;return `<defs>${rg(g,[[0,lt(c,.3)],[.55,c],[1,c2]],.38,.3,.8)}</defs>`+
 P(o.d||'M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z',`url(#${g})`)+(belly?E(50+bx,73,o.bw||10.5,o.bh||11.5,belly)+hi(47+bx,68,3.6,4.4,.3):'')};
const feet=(c,o={})=>{const y=o.y||92;return E(42,y,o.rx||6.6,o.ry||3.4,c)+E(58,y,o.rx||6.6,o.ry||3.4,c)+hi(40,y-1,2.2,.9,.35)+hi(56,y-1,2.2,.9,.35)};
const headG=(inner,o={})=>`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 92%">${inner}</g>`;
const headBall=(cx,cy,r,c,c2)=>{const g=uid('hd');return `<defs>${rg(g,[[0,lt(c,.35)],[.6,c],[1,c2]],.38,.32,.78)}</defs>`+C(cx,cy,r,`url(#${g})`)};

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
const swingSet=(x,y,s,kc='#F4E0C8')=>{const sw=(cx,who,dl)=>`<g class="a31xhang" style="transform-box:view-box;transform-origin:${cx}px -96px;animation-duration:2.6s;animation-delay:-${dl}s">${SL(`M${cx-10} -96 V-30 M${cx+10} -96 V-30`,'#B8AEDC',1.6)+R(cx-13,-32,26,5,'#FF8A80',2)+(who?T(cx,-30,1.6,E(0,-6,6,6,kc)+C(-4,-17,2.6,kc)+C(4,-17,2.6,kc)+C(0,-14,7,kc)+C(-2.4,-14.4,.9,'#2A1E36')+C(2.4,-14.4,.9,'#2A1E36')+cheek(-4,-12,1.2,.7)+cheek(4,-12,1.2,.7)+P('M-7 -19 Q0 -25 7 -19Z','#FFD84A')+SL('M-3 0 l-3 5 M3 0 l3 5',kc,2.4)):'')}</g>`;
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

/* ---- b0_kit：小遊戲背景共用（3.2 補齊；漸層只定義一次、房子、樹、街道小東西） ---- */
let DF=null;   // 目前這張圖的漸層收集：{m:{key:id},s:''}
const gid=(key,mk)=>{if(!DF){const id=uid('x');return id}if(DF.m[key])return DF.m[key];const id=uid('g');DF.m[key]=id;DF.s+=mk(id);return id};
const scene33=fn=>{const o=DF;DF={m:{},s:''};const o2=SHR31;SHR31={};try{const d=fn();return `<defs>${DF.s}</defs>`+d}finally{DF=o;SHR31=o2}};
const LG=(key,st,x2=0,y2=1)=>'url(#'+gid('l'+key,i=>lg(i,st,x2,y2))+')';
const RG=(key,st,cx=.4,cy=.32,r=.72)=>'url(#'+gid('r'+key,i=>rg(i,st,cx,cy,r))+')';
const vol=c=>RG('v'+c,[[0,lt(c,.42)],[.55,c],[1,dk(c,.14)]]);      // 圓的東西：左上亮、右下深
const wallG=c=>LG('w'+c,[[0,lt(c,.4)],[1,dk(c,.05)]]);
const pat33=(key,w,h,c)=>'url(#'+gid('p'+key,i=>`<pattern id="${i}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${c}</pattern>`)+')';
const glow33=(x,y,r,c,op=.8)=>C(x,y,r,RG('gl'+c+op,[[0,c,op],[.5,c,op*.35],[1,c,0]],.5,.5,.5));
// 圓樹：樹幹＋一團一團有明暗的葉子＋亮點，樹冠輕晃
const treeV=(x,y,s,c='#6CC46A',o={})=>{const b=[[-17,-44,15],[17,-46,16],[0,-60,19],[-8,-38,14],[9,-36,14]];const sn=o.snow;
 return T(x,y,s,E(0,1,22,4,'#3A2A5A',' opacity=".16"')+P('M-4.4 0 Q-2.6 -16 -5 -30 L5 -30 Q2.6 -16 4.4 0 Q0 2 -4.4 0Z',LG('trk',[[0,'#B8845A'],[1,'#8A5E3E']],1,0))+SL('M0 -22 L-8 -32 M0 -26 L8 -36','#8A5E3E',2.4)+
  `<g class="rd4sw" style="animation-duration:${(6+(x%5)*.4).toFixed(1)}s">`+b.map(([a,q,r],i)=>C(a,q,r,vol(i<2?dk(c,.08):i<3?c:lt(c,.1)))).join('')+[[-10,-56],[8,-66],[16,-50],[-20,-42],[2,-44]].map(([a,q],i)=>E(a,q,3.4,1.9,'#FFFFFF',` opacity="${i%2?.28:.4}" transform="rotate(-24 ${a} ${q})"`)).join('')+
  (o.fr?[[-14,-40],[4,-54],[14,-42],[-4,-66],[20,-54]].map(([a,q])=>C(a,q,2.6,o.fr)+C(a-.8,q-.8,.8,'#FFFFFF',' opacity=".7"')).join(''):'')+
  (sn?P('M-30 -50 Q-26 -62 -16 -58 Q-14 -78 0 -78 Q16 -80 18 -61 Q30 -62 32 -48 Q24 -54 17 -51 Q8 -62 0 -58 Q-10 -62 -15 -50 Q-22 -56 -30 -50Z','#FFFFFF',' opacity=".96"'):'')+'</g>')};
// 松樹（下雪、遠景）
const pineV=(x,y,s,c='#4FA07A',sn)=>T(x,y,s,E(0,1,16,3,'#3A2A5A',' opacity=".14"')+R(-2.6,-10,5.2,11,'#8A5E3E',1.4)+[[0,20],[-13,17],[-25,13]].map(([b,w],i)=>P(`M0 ${b-34} Q${w*.5} ${b-18} ${w} ${b-10} Q0 ${b-5} ${-w} ${b-10} Q${-w*.5} ${b-18} 0 ${b-34}Z`,vol(i?lt(c,.06*i):dk(c,.05)))+(sn?P(`M0 ${b-34} Q${w*.36} ${b-23} ${w*.62} ${b-18} Q${w*.3} ${b-20} 0 ${b-17} Q${-w*.3} ${b-20} ${-w*.62} ${b-18} Q${-w*.36} ${b-23} 0 ${b-34}Z`,'#FFFFFF',' opacity=".95"'):'')).join(''));
const flw=(x,y,s,c,h=9)=>T(x,y,s,SL(`M0 0 Q1 ${-h/2} 0 ${-h}`,'#5DAA5A',1.3)+P(`M0 ${-h*.4} q4 -3 5 0 q-3 2 -5 0z`,'#6CBC5E')+[0,72,144,216,288].map(a=>C(2.7*Math.cos(a*D2R),-h+2.7*Math.sin(a*D2R),2.1,c)).join('')+C(0,-h,1.6,'#FFE08A'));
const grassy=(x,y,s,c='#5DB058')=>T(x,y,s,P('M-9 0 Q-9 -7 -12 -11 Q-6 -8 -5 -2 Q-5 -11 -4 -15 Q-1 -9 0 -2 Q2 -10 6 -14 Q4 -7 4 -2 Q8 -7 12 -9 Q8 -4 8 0Z',c));
const bushV=(x,y,s,c='#5DB866',fl=['#FF8FB8','#FFFFFF','#FFD24D'],sn)=>T(x,y,s,E(0,1,30,4,'#3A2A5A',' opacity=".15"')+C(-16,-9,12,vol(dk(c,.08)))+C(16,-9,12,vol(dk(c,.05)))+C(0,-14,15,vol(c))+(sn?P('M-28 -10 Q-27 -22 -15 -22 Q-10 -31 1 -31 Q12 -31 16 -22 Q27 -21 28 -9 Q23 -13 18 -9 Q13 -14 7 -10 Q1 -16 -6 -10 Q-12 -14 -18 -9 Q-23 -13 -28 -10Z','#FFFFFF'):[[-18,-13],[-6,-20],[8,-18],[18,-11],[0,-10]].map(([a,b],i)=>C(a,b,2.6,fl[i%fl.length])+C(a,b,1,'#FFE9A0')).join(''))+hi(-6,-22,5,2,.4,-20));
const lampV=(x,y,s,lit,sn)=>T(x,y,s,E(0,1,9,2,'#3A2A5A',' opacity=".18"')+(lit?glow33(0,-78,34,'#FFF0B0',.75)+E(0,2,34,6,'#FFF3C0',' opacity=".28"'):'')+R(-5,-6,10,6,'#5A6494',2)+R(-2,-70,4,66,LG('lmp',[[0,'#7E8AC0'],[1,'#56608E']],1,0),2)+R(-6,-72,12,3.4,'#56608E',1.6)+P('M-6 -72 L-8 -86 H8 L6 -72Z',lit?'#FFF2B8':'#EAF4FF')+P('M-10 -86 Q0 -97 10 -86Z','#6A76AC')+C(0,-95,2.2,'#6A76AC')+SL('M-3 -84 L-2 -74','#FFFFFF',1.4,' opacity=".8"')+(sn?P('M-10 -86 Q0 -99 10 -86 Q5 -89 0 -87 Q-5 -89 -10 -86Z','#FFFFFF'):'')+T(0,-58,1,P('M-3 0 Q-12 -2 -13 6 Q-6 8 -3 3Z','#8ED27A')+C(-9,5,2.6,'#FF8FB8')+C(-5,7,2.2,'#FFD24D')));
// 信箱（原創：圓頂小郵筒，信封圖案，沒有字）
const postBox=(x,y,s,c='#4FB07A')=>T(x,y,s,E(0,1,12,2.4,'#3A2A5A',' opacity=".18"')+R(-3,-14,6,14,'#7A84A8',2)+P('M-11 -14 V-34 Q-11 -44 0 -44 Q11 -44 11 -34 V-14 Q0 -11 -11 -14Z',LG('pb'+c,[[0,lt(c,.3)],[1,dk(c,.12)]],1,0))+R(-7,-35,14,3,dk(c,.45),1.5)+R(-7,-29,14,10,'#FFFFFF',2)+SL('M-6.4 -28 L0 -23.4 L6.4 -28','#FF9AB8',1.2)+hi(-6,-39,3,1.4,.5,-30));
const fenceP=(x1,x2,y,s,c='#FFFFFF',sn)=>{let d=R(x1,y-15*s,x2-x1,2.6*s,dk(c,.07),1)+R(x1,y-7*s,x2-x1,2.6*s,dk(c,.07),1),p='',q='';for(let x=x1;x<x2-5*s;x+=9*s){p+=`M${n(x)} ${n(y)}v${n(-16*s)}l${n(2.7*s)} ${n(-3.4*s)}l${n(2.7*s)} ${n(3.4*s)}v${n(16*s)}z`;if(sn)q+=`M${n(x-.4*s)} ${n(y-15.4*s)}l${n(3.1*s)} ${n(-5*s)}l${n(3.1*s)} ${n(5*s)}q${n(-3.1*s)} ${n(-2*s)} ${n(-6.2*s)} 0z`}
 return d+P(p,LG('fn'+c,[[0,c],[1,dk(c,.1)]]))+(q?P(q,'#FFFFFF'):'')};
const benchV=(x,y,s,sn)=>T(x,y,s,E(0,1,30,3.4,'#3A2A5A',' opacity=".16"')+R(-24,-12,3.4,13,'#6A7098',1.4)+R(21,-12,3.4,13,'#6A7098',1.4)+[[-28,-27],[-28,-20]].map(([a,b])=>R(a,b,56,5,LG('bn',[[0,'#E8B078'],[1,'#C8864E']]),2)).join('')+R(-30,-13.6,60,5.4,LG('bn2',[[0,'#F0BC86'],[1,'#C07E48']]),2.4)+SL('M-22 -25.6 H8','#FFFFFF',1,' opacity=".45"')+(sn?P('M-30 -13 Q-20 -20 0 -18 Q22 -20 30 -13Z M-28 -27 Q-14 -32 0 -30 Q16 -33 28 -27Z','#FFFFFF'):''));
const winD=(x,y,w,h,o={})=>R(x-2.2,y-2.2,w+4.4,h+4.4,'#FFFFFF',2.6)+(o.cls?`<rect class="${o.cls}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="1.6" fill="#5A5F78"/>`:R(x,y,w,h,o.lit?LG('wl',[[0,'#FFF3BE'],[1,'#FFD070']]):LG('wd',[[0,'#A8DCF8'],[1,'#E4F6FF']]),1.6))+
 (o.cu===0?'':P(`M${n(x)} ${n(y)} h${n(w*.42)} Q${n(x+w*.3)} ${n(y+h*.5)} ${n(x)} ${n(y+h*.74)}Z M${n(x+w)} ${n(y)} h${n(-w*.42)} Q${n(x+w*.7)} ${n(y+h*.5)} ${n(x+w)} ${n(y+h*.74)}Z`,o.cu||'#FFD6E4',' opacity=".85"'))+SL(`M${n(x+w/2)} ${n(y)} v${n(h)} M${n(x)} ${n(y+h*.52)} h${n(w)}`,'#FFFFFF',1.3)+(o.lit?'':P(`M${n(x+w*.58)} ${n(y+h*.1)} l${n(w*.2)} 0 l${n(-w*.26)} ${n(h*.34)} l${n(-w*.1)} 0Z`,'#FFFFFF',' opacity=".6"'))+
 (o.box===0?'':R(x-3.4,y+h+2,w+6.8,4,'#B87C4E',1.6)+[0,1,2,3].map(i=>C(x+w*(.08+i*.28),y+h+1,2.1,(o.fl||['#FF7FA8','#FFD24D','#FFFFFF','#C49CFF'])[i%4])).join('')+SL(`M${n(x-1)} ${n(y+h+2.6)} h${n(w+2)}`,'#6CBC5E',1.2));
// 有細節的房子（腳底 y）：o={w,h,c 牆,r 屋頂,k 樣式 0 磚 1 木板 2 點點,door,lit,snow,ch 煙囪,dorm 小天窗,aw 遮雨棚顏色,cls 窗子 class}
const houseD=(x,y,s,o={})=>{const w=o.w||76,h=o.h||60,c=o.c||'#FFE0C8',r=o.r||'#F08A7A',rh=o.rh||30,lit=o.lit,sn=o.snow;let d=E(4,2,w/2+14,4.6,'#3A2A5A',' opacity=".17"');
 if(o.ch!==0){const cx=o.chx||w*.24;d+=R(cx,-h-rh-8,10,rh,LG('chm',[[0,'#E8A088'],[1,'#B87060']],1,0),1.4)+R(cx-2,-h-rh-11,14,4.4,'#A86454',1.6)+(sn?R(cx-2,-h-rh-13.4,14,3.6,'#FFFFFF',1.8):'')+`<g>${[0,1,2].map(i=>`<g class="rd4up" style="animation-duration:9s;animation-delay:-${i*3}s">${C(cx+5+i*2,-h-rh-16,3+i*1.2,'#FFFFFF',' opacity=".55"')}</g>`).join('')}</g>`}
 d+=R(-w/2,-h,w,h,wallG(c),3);
 if(o.k===1)d+=SL(Array.from({length:Math.floor(h/8)},(_,i)=>`M${n(-w/2)} ${n(-h+6+i*8)} H${n(w/2)}`).join(' '),dk(c,.1),.8,' opacity=".6"');
 else if(o.k===2)d+=Array.from({length:12},(_,i)=>C(-w/2+7+(i*13)%(w-10),-h+9+((i*17)%(h-22)),1.3,'#FFFFFF',' opacity=".75"')).join('');
 else d+=[[-w/2+3,-h+12],[-w/2+3,-26],[w/2-13,-h+16],[w/2-13,-20],[-w/2+10,-h+17]].map(([a,b])=>R(a,b,10,4,dk(c,.12),1,' opacity=".5"')).join('');
 d+=R(-w/2,-7,w,7,dk(c,.17),2)+R(w/2-8,-h,8,h,'#3A2A5A',0,' opacity=".06"')+R(-w/2,-h,w,7,'#3A2A5A',0,' opacity=".08"');
 // 屋頂（瓦片花紋、屋簷、亮邊）
 const rp=o.gable?`M${-w/2-9} ${-h+4} L0 ${-h-rh-6} L${w/2+9} ${-h+4}Z`:`M${-w/2-10} ${-h+4} L${-w*.32} ${-h-rh} Q0 ${-h-rh-3} ${w*.32} ${-h-rh} L${w/2+10} ${-h+4}Z`;
 d+=P(rp,LG('rf'+r,[[0,lt(r,.24)],[1,dk(r,.1)]]))+P(rp,pat33('tile'+r,9,7,SL('M0 0 Q4.5 7 9 0',dk(r,.2),1,' opacity=".55"')))+R(-w/2-11,-h+1.6,w+22,4.6,dk(r,.2),2.3)+SL(`M${-w/2-8} ${-h+2.8} H${w/2+4}`,'#FFFFFF',1,' opacity=".4"');
 if(sn)d+=P(o.gable?`M${-w/2-11} ${-h+3} L0 ${-h-rh-9} L${w/2+11} ${-h+3} Q${w*.34} ${-h-2} ${w*.26} ${-h-6} Q${w*.1} ${-h-rh*.5} 0 ${-h-rh*.66} Q${-w*.1} ${-h-rh*.5} ${-w*.26} ${-h-6} Q${-w*.34} ${-h-2} ${-w/2-11} ${-h+3}Z`:`M${-w/2-6} ${-h-4} L${-w*.33} ${-h-rh-3} Q0 ${-h-rh-7} ${w*.33} ${-h-rh-3} L${w/2+6} ${-h-4} Q${w*.36} ${-h-12} ${w*.24} ${-h-5} Q${w*.08} ${-h-14} ${-w*.04} ${-h-6} Q${-w*.2} ${-h-15} ${-w*.3} ${-h-6} Q${-w*.4} ${-h-10} ${-w/2-6} ${-h-4}Z`,'#FFFFFF');
 if(o.gable&&o.dorm!==0)d+=C(0,-h-rh*.3,6.6,'#FFFFFF')+(o.cls?`<circle class="${o.cls}" cx="0" cy="${n(-h-rh*.3)}" r="5" fill="#5A5F78"/>`:C(0,-h-rh*.3,5,lit?'#FFE08A':'#BFE6FA'))+SL(`M0 ${n(-h-rh*.3-5)} v10 M-5 ${n(-h-rh*.3)} h10`,'#FFFFFF',1);
 else if(o.dorm)d+=P(`M-11 ${-h-6} V${-h-18} L0 ${-h-27} L11 ${-h-18} V${-h-6}Z`,lt(c,.2))+P(`M-14 ${-h-17} L0 ${-h-29} L14 ${-h-17} L11 ${-h-16} L0 ${-h-25} L-11 ${-h-16}Z`,dk(r,.12))+R(-5.4,-h-17,10.8,9.6,lit?'#FFE08A':'#BFE6FA',2)+SL(`M0 ${-h-17} v9.6`,'#FFFFFF',1);
 // 門（台階、門燈、花圈）、窗
 const dc=o.door||'#C8805A',dx=o.dx||0,dw=15,dh=27;
 d+=R(dx-dw/2-6,-2.6,dw+12,4,'#E8E0EC',1.6)+P(`M${dx-dw/2-2.4} 0 V${-dh+5} Q${dx-dw/2-2.4} ${-dh-3.4} ${dx} ${-dh-3.4} Q${dx+dw/2+2.4} ${-dh-3.4} ${dx+dw/2+2.4} ${-dh+5} V0Z`,'#FFFFFF')+P(`M${dx-dw/2} -1.6 V${-dh+6} Q${dx-dw/2} ${-dh} ${dx} ${-dh} Q${dx+dw/2} ${-dh} ${dx+dw/2} ${-dh+6} V-1.6Z`,LG('dr'+dc,[[0,lt(dc,.18)],[1,dk(dc,.12)]]))+C(dx,-dh+8.6,3.2,lit?'#FFF0B0':'#E4F6FF')+C(dx+dw/2-3,-12,1.2,'#FFE08A')+SL(`M${dx-4} -14 v9 M${dx} -14 v9`,'#FFFFFF',.9,' opacity=".3"');
 const ww=o.ww||14,wh=o.wh||15,wy=-h+15;[[-1,-w/2+8],[1,w/2-8-ww]].forEach(([k,a])=>{if(Math.abs(a+ww/2-dx)<ww/2+dw/2+4)return;d+=winD(a,wy,ww,wh,{lit,cls:o.cls,cu:o.cu})});
 if(o.aw)d+=P(`M${dx-15} ${-dh-2} Q${dx} ${-dh-13} ${dx+15} ${-dh-2} l-2 5 q-3.2 3 -6.5 0 q-3.2 3 -6.5 0 q-3.2 3 -6.5 0 q-3.2 3 -6.5 0Z`,o.aw)+SL(`M${dx-7} ${-dh-8} L${dx-8} ${-dh+3} M${dx+7} ${-dh-8} L${dx+8} ${-dh+3}`,'#FFFFFF',2.6,' opacity=".7"');
 if(o.ivy)d+=[[-w/2+2,-10],[-w/2+4,-18],[-w/2+1,-26],[-w/2+5,-34],[-w/2+2,-42]].map(([a,b],i)=>C(a,b,4-i*.4,i%2?'#6CBC5E':'#7FCB6C')).join('');
 return T(x,y,s,d)};
// 遠景的小鎮剪影（一片淡淡的顏色、窗子是一條 path）
const farTown=(x1,x2,y,s,seed,c,lit)=>{const r=rng(seed);let p='',q='';for(let x=x1;x<x2;){const w=(20+r()*26)*s,h=(22+r()*40)*s,k=r();p+=`M${n(x)} ${n(y+8*s)}V${n(y-h)}`+(k<.4?`l${n(w/2)} ${n(-w*.42)}l${n(w/2)} ${n(w*.42)}`:k<.55?`q${n(w/2)} ${n(-w*.5)} ${n(w)} 0`:`h${n(w)}`)+`V${n(y+8*s)}z`;for(let b=y-h+6*s;b<y-6*s;b+=10*s)for(let a=x+4*s;a<x+w-6*s;a+=8*s)if(r()>.4)q+=`M${n(a)} ${n(b)}h${n(3.4*s)}v${n(4.4*s)}h${n(-3.4*s)}z`;x+=w+r()*7*s}
 return P(p,c)+P(q,lit?'#FFE9A0':'#FFFFFF',` opacity="${lit?.85:.5}"`)};
// 地面的花、草、小石頭（避開 x 在 [a,b] 的地方）
const meadow=(x1,x2,y1,y2,s,seed,k,o={})=>{const r=rng(seed);let d='',g1='',g2='';for(let i=0;i<k*2;i++){const x=x1+r()*(x2-x1),y=y1+r()*(y2-y1),t=(y-y1)/(y2-y1||1),q=s*(.7+t*.7);if(o.no&&o.no(x,y))continue;const p=`M${n(x)} ${n(y)}q${n(-1*q)} ${n(-4*q)} ${n(-3*q)} ${n(-6*q)}M${n(x)} ${n(y)}q${n(.4*q)} ${n(-5*q)} 0 ${n(-8*q)}M${n(x)} ${n(y)}q${n(1.4*q)} ${n(-4*q)} ${n(4*q)} ${n(-5.4*q)}`;if(r()<.55)g1+=p;else g2+=p}
 d+=`<path d="${g1}" stroke="${o.c1||'#4FA452'}" stroke-width="${n(1.3*s)}" fill="none" stroke-linecap="round" opacity=".5"/><path d="${g2}" stroke="${o.c2||'#C8F2A0'}" stroke-width="${n(1.3*s)}" fill="none" stroke-linecap="round" opacity=".75"/>`;
 if(!o.nof)for(let i=0;i<k;i++){const x=x1+r()*(x2-x1),y=y1+8*s+r()*(y2-y1-8*s),t=(y-y1)/(y2-y1||1);if(o.no&&o.no(x,y))continue;d+=flw(x,y,s*(.6+t*.55),(o.fl||['#FF8FB8','#FFFFFF','#FFD24D','#C49CFF','#FF9A7A'])[i%(o.fl||'12345').length])}return d};
const raysV=(x,y,len,k,c,op=.16)=>`<g class="rd4tw" style="animation-duration:9s">${Array.from({length:k},(_,i)=>{const a=(40+i*(110/(k-1)))*D2R,b=a+.09;return P(`M${n(x)} ${n(y)} L${n(x+len*Math.cos(a))} ${n(y+len*Math.sin(a))} L${n(x+len*Math.cos(b))} ${n(y+len*Math.sin(b))}Z`,c,` opacity="${op}"`)}).join('')}</g>`;
const snowmanV=(x,y,s)=>T(x,y,s,E(0,1,20,3.6,'#3A2A5A',' opacity=".15"')+C(0,-15,16,vol('#F4F8FF'))+C(0,-38,11.4,vol('#F8FAFF'))+SL('M-13 -20 L-26 -30 M13 -20 L26 -28','#9A6A42',2.2)+P('M-11 -30 Q0 -24 11 -30 L10 -26 Q0 -20 -10 -26Z','#FF7F9F')+R(4,-27,5,13,'#FF7F9F',2)+eye(-4,-40,1.6,2)+eye(4,-40,1.6,2)+P('M0 -37 L9 -35 L0 -34Z','#FF9A4A')+cheek(-7,-35,2,.6)+cheek(7,-35,2,.6)+smile(0,-33.4,2.4,1.6,'#5A4A6A',1)+[-20,-12].map(b=>C(0,b,1.6,'#5A4A6A')).join('')+R(-11,-50,22,4,'#5A6AA8',2)+R(-7.6,-62,15.2,13,'#5A6AA8',2.4)+R(-7.6,-53,15.2,3,'#FF7F9F'));
const catWall=(x,y,s,c='#FFB870')=>T(x,y,s,SL('M9 -4 Q20 -2 17 8 Q15 14 19 16',c,3)+E(1,-7,9,8,vol(c))+C(-3,-18,7,vol(c))+P('M-9 -21 L-8.4 -29 L-3 -24Z M3 -21 L2.4 -29 L-3 -24Z',c)+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(-5.6,-18,1.1,1.4)+eye(-.6,-18,1.1,1.4)}</g>`+E(-3,-15.6,1,.7,'#FF8FA8')+cheek(-7,-15.4,1.4,.6)+cheek(1.2,-15.4,1.4,.6)+E(-3,-1,3,2,lt(c,.3))+E(3,-1,3,2,lt(c,.3)));

/* ---- b1_town：小鎮街道（小小郵差、選單背景、腳踏車戴安全帽的背景）。800×400；iPad 的郵差場景只看得到下面 y 178～400，手機看得到整張中間 ---- */
const PAL33={
 day:{sky:['#5FB8F8','#A9DDFF','#EAF8FF'],far:'#B4D4F0',hill:['#A9DBC0','#8FD08A'],gr:['#A6E27C','#62BE60'],pv:['#FBEEDA','#E8CFAA'],cb:'#E2C7A0',lit:0,tr:['#6CC662','#84D272','#5AB868']},
 dusk:{sky:['#F2809A','#FFB48A','#FFE6B4'],far:'#D8A2C0',hill:['#C9A8A0','#A8B878'],gr:['#B6CC70','#669E58'],pv:['#FBE0C4','#DDB48E'],cb:'#D2A680',lit:1,tr:['#8DB45A','#A8BE62','#76A658']},
 rain:{sky:['#8CA6CE','#B6CAE4','#DEE8F2'],far:'#A8BAD4',hill:['#A0BEBC','#86B892'],gr:['#90CC8A','#4F9E6A'],pv:['#DCD8E2','#B8B4C6'],cb:'#A8A6BC',lit:1,tr:['#5FB070','#72BC7A','#4F9E68']},
 snow:{sky:['#8FBCEE','#C6E0F8','#F4F9FF'],far:'#BACFEA',hill:['#D3E2F2','#E6EFF9'],gr:['#FFFFFF','#DCE9F7'],pv:['#F2F6FC','#D2DEEE'],cb:'#C2D0E4',lit:1,snow:1,tr:['#6DB59A','#7EC0A4','#5EA890']},
 night:{sky:['#23246E','#4C46A4','#9A82D2'],far:'#5A56A8',hill:['#4A5A98','#3E7484'],gr:['#5A9E7A','#2F6A5A'],pv:['#CFC2E6','#9A8EC4'],cb:'#8478B2',lit:1,night:1,tr:['#4A9276','#58A082','#3E8470']}};
const HC33=[['#FFDCC4','#F0806E','#4F9FE8'],['#D6ECFF','#5F8FE0','#FF8FA8'],['#FFF0BC','#F2A23C','#5DB46A'],['#E6DAFF','#9A78E0','#F2B030'],['#FFD6E2','#E8688E','#4FB8A8'],['#D8F4DC','#4FAA78','#F0806E']];
const paveV=(x1,x2,y1,y2,P0,seed,s=1)=>{const r=rng(seed),vx=(x1+x2)/2,vy=y1-(y2-y1)*2.4,X=(u,y)=>vx+u*(y-vy)/(y2-vy);let a='',b='',c='';const U=(x2-x1)*.95;   // 石板有透視：往遠方收
 for(let y=y1+2.5,k=0;y<y2-2;k++){const h=(5.4+k*2.4)*s,yb=Math.min(y+h-1.6,y2);for(let u=-U-(k%2)*18*s;u<U;){const w=(34+r()*16)*s,g=1.6;const q=`M${n(X(u+g,y)+1.4)} ${n(y)}H${n(X(u+w-g,y)-1.4)}Q${n(X(u+w-g,y))} ${n(y)} ${n(X(u+w-g,y)+.3)} ${n(y+1.4)}L${n(X(u+w-g,yb))} ${n(yb)}H${n(X(u+g,yb))}Z`,z=r();if(z<.4)a+=q;else if(z<.72)b+=q;else c+=q;u+=w}y+=h}
 return P(a,'#FFFFFF',' opacity=".36"')+P(b,P0.cb,' opacity=".3"')+P(c,'#FFFFFF',' opacity=".16"')};
const puddle=(x,y,s,dl=0)=>T(x,y,s,E(0,0,26,5.4,'#FFFFFF',' opacity=".5"')+E(0,.6,24,4.4,LG('pud',[[0,'#D4E6FA'],[1,'#8FB4E0']]))+`<g class="i33rip" style="animation-delay:-${dl}s">${E(-5,0,7,1.7,'none',' stroke="#FFFFFF" stroke-width="1"')+E(9,1,5,1.2,'none',' stroke="#FFFFFF" stroke-width=".9"')}</g>`);
const palmV=(x,y,s)=>T(x,y,s,E(0,1,16,3,'#3A2A5A',' opacity=".14"')+SL('M0 0 Q5 -26 -3 -56','#B98A5C',5)+SL('M-1.4 -6 h4 M.6 -16 h4 M1 -27 h4 M0 -38 h4','#9A6E44',1.2)+`<g class="rd4sw" style="animation-duration:7s">`+[[-150,1],[-180,.9],[-35,1],[0,.9],[-95,.8],[-120,.86],[-62,.86]].map(([a,k],i)=>`<g transform="translate(-3 -57) rotate(${a}) scale(${k})">${P('M0 0 Q18 -11 36 3 Q20 -1 0 3Z',i%2?'#5DB866':'#74CC74')}</g>`).join('')+C(-5,-53,2.8,'#A8744A')+C(1,-52,2.8,'#B98458')+'</g>');
const cabinV=(x,y,s,L)=>houseD(x,y,s,Object.assign({w:74,h:48,c:'#D8A06A',r:'#5FA87C',k:1,gable:1,rh:34,door:'#8A5E3E',cu:'#FFE8B8'},L));
const townBG=(kind='day',o={})=>scene33(()=>{const L=PAL33[kind]||PAL33.day,hood=o.hood||(L.snow?'snow':'town'),W=800,H=400,li=L.lit,sn=L.snow;const HB=(k,e={})=>{const q=HC33[k%6];return Object.assign({c:q[0],r:q[1],door:q[2],lit:li,snow:sn,fl:sn?['#FFFFFF']:undefined},e)};
 let d=R(-400,-10,1600,420,LG('sky'+kind,[[0,L.sky[0]],[.55,L.sky[1]],[.78,L.sky[2]]]));
 // 天上
 if(kind==='day')d+=glow33(662,74,120,'#FFF6C8',.9)+`<g class="a31xspin" style="animation-duration:60s;transform-box:fill-box;transform-origin:50% 50%">${Array.from({length:12},(_,i)=>P('M656 26 L662 12 L668 26Z','#FFE48A',` transform="rotate(${i*30} 662 74)"`)).join('')}</g>`+C(662,74,34,RG('sun',[[0,'#FFF8D0'],[.6,'#FFDF78'],[1,'#FFC64A']]))+raysV(662,74,420,5,'#FFFFFF',.1);
 else if(kind==='dusk')d+=glow33(560,214,170,'#FFF0B0',.95)+C(560,214,40,RG('sun2',[[0,'#FFF6CC'],[1,'#FFC76A']]))+[[120,60],[250,34],[700,52],[430,40]].map(([x,y],i)=>`<g class="rd4tw" style="animation-delay:-${i}s">${P(star5(x,y,3.4),'#FFF6D0')}</g>`).join('');
 else if(kind==='night')d+=glow33(650,72,110,'#FFF3C0',.8)+P('M662 36 a38 38 0 1 0 26 60 a30 30 0 1 1 -26 -60z','#FFF2B8')+starsTw(W,H,1,33,34,.5);
 d+='<g class="b33sky"></g>';
 d+=clouds(W,H,1.15,kind==='rain'?71:kind.length*13+7,kind==='rain'?8:6,.04,.36,kind==='rain'?.8:kind==='night'?.22:.96);
 if(kind==='rain')d+=[[80,46,1.5],[300,30,1.7],[560,50,1.6],[760,34,1.4]].map(([x,y,s],i)=>`<g class="rd4dr" style="animation-delay:-${i*9}s">${cloud(x,y,s,'#A3B4D2',.75)}</g>`).join('');
 // 遠山、遠方小鎮
 d+=hills(W,236,1,L.hill[0],34,o.seed||41);
 if(hood==='beach'){d+=R(-400,212,1600,70,LG('sea'+kind,[[0,kind==='dusk'?'#F2A8A8':'#6CC4F0'],[1,kind==='dusk'?'#FFD0A8':'#A8E4F8']]))+foam(W,232,.8,0)+foam(W,250,1,2)+sailFar(250,226,1.8)+sailFar(560,222,1.4,'#FFE27A')+islandFar(410,222,.86,true)}
 else d+=farTown(-60,488,238,1.05,57,L.far,li)+farTown(580,860,238,1.05,63,L.far,li)+`<g>${T(400,241,.66,R(-13,-66,26,70,LG('tw'+kind,[[0,lt(L.far,.45)],[1,L.far]]),2)+P('M-18 -66 L0 -96 L18 -66Z',dk(L.far,.12))+C(0,-50,9,'#FFFFFF')+SL('M0 -50 V-56 M0 -50 L4 -47',dk(L.far,.4),1.6)+R(-5,-34,10,12,li?'#FFE9A0':'#FFFFFF',4,' opacity=".9"'))}</g>`;
 d+='<g class="b33sky2"></g>';
 d+=hills(W,262,1,L.hill[1],22,43)+R(-400,262,1600,150,LG('gb'+kind,[[0,L.gr[0]],[1,L.gr[1]]]));
 // 後排：小一點、淡一點的房子和樹
 const back=[[292,268,.62,0],[508,268,.64,3],[352,264,.5,4],[452,264,.5,2]];
 if(hood==='forest')d+=[[250,.8],[285,1],[330,.86],[468,.9],[506,.7],[562,.62],[20,1],[780,1]].map(([x,s],i)=>pineV(x,268,s*1.25,i%2?'#5EA88A':'#6CB48E',sn)).join('');
 else if(hood!=='beach')d+=back.map(([x,y,s,k])=>houseD(x,y,s,HB(k,{ch:0,box:0}))).join('');
 d+=`<g opacity=".34">${R(-400,196,1600,80,LG('hz'+kind,[[0,lt(L.sky[2],.2),0],[1,lt(L.sky[2],.2),1]]))}</g>`;
 // 中排：樹、有細節的房子
 const TR=(x,y,s,k=0)=>hood==='forest'||(sn&&k===1)?pineV(x,y,s*1.3,L.tr[k%3],sn):hood==='beach'?palmV(x,y,s*1.35):treeV(x,y,s,L.tr[k%3],{snow:sn,fr:kind==='day'&&k===2?'#FF8A7A':0});
 d+=TR(36,284,1.15,1)+TR(150,282,.95,0)+TR(262,280,.86,2)+TR(546,280,.9,1)+TR(652,282,.98,2)+TR(768,284,1.2,0);
 const HS=hood==='forest'?[cabinV(92,292,1.02,{lit:li,snow:sn}),cabinV(206,290,.92,{lit:li,snow:sn,c:'#C8905E',r:'#E08A5A'}),cabinV(598,290,.94,{lit:li,snow:sn,c:'#E0AC78',r:'#D8697A'}),cabinV(712,292,1.04,{lit:li,snow:sn,r:'#4F8FB8'})]
  :[houseD(92,292,1.06,HB(0,{k:1,w:82,h:64,dorm:1,aw:'#FFFFFF',dx:0})),houseD(206,290,.98,HB(1,{k:2,w:70,h:62,gable:1,rh:36,chx:-24})),houseD(598,290,.98,HB(2,{k:0,w:72,h:60,gable:1,rh:34,ivy:!sn})),houseD(712,292,1.08,HB(hood==='beach'?4:3,{k:1,w:82,h:64,dorm:1,aw:'#FFE27A'}))];
 d+=HS.join('');
 // 人行道、石板路、矮籬笆
 d+=P('M372 268 Q392 262 428 268 Q446 286 486 302 H314 Q354 286 372 268Z',LG('pv'+kind,[[0,L.pv[0]],[1,L.pv[1]]]));
 d+=fenceP(18,60,297,.95,'#FFFFFF',sn)+fenceP(128,170,297,.95,'#FFFFFF',sn)+fenceP(632,674,297,.95,'#FFFFFF',sn)+fenceP(752,800,297,.95,'#FFFFFF',sn);
 d+=bushV(256,298,.72,L.tr[0],undefined,sn)+bushV(548,298,.72,L.tr[1],undefined,sn);
 d+=R(-400,299,1600,58,LG('st'+kind,[[0,L.pv[0]],[1,L.pv[1]]]))+paveV(-20,820,300,357,L,91)+R(-400,297.4,1600,3.2,'#FFFFFF',0,' opacity=".85"')+R(-400,300.6,1600,2.4,dk(L.pv[1],.12),0,' opacity=".5"');
 if(li&&!L.night)d+=[156,644].map(x=>E(x,318,70,13,'#FFF0B8',' opacity=".35"')).join('');
 if(kind==='rain')d+=puddle(268,338,1.3,0)+puddle(520,322,1,1)+puddle(660,344,1.4,.5)+puddle(120,322,.9,1.6);
 d+=lampV(156,304,1.06,li,sn)+lampV(644,304,1.06,li,sn)+(li?`<g class="a31xglow33"></g>`:'')+postBox(290,308,.95)+benchV(532,309,.94,sn);
 d+=hood==='beach'?umbrella(478,312,.8,'#FF9AB8','#FFFFFF')+shell(452,352,1.6)+starfish(560,350,1.6):kind==='snow'?snowmanV(470,318,.72):kind==='rain'?T(476,312,.9,E(0,1,12,2.4,'#3A2A5A',' opacity=".16"')+P('M-9 0 L-7 -22 H7 L9 0Z','#B8A4F4')+R(-9,-24,18,4,'#9A88E0',2)+SL('M-3 -24 L-7 -46 M3 -24 L6 -44','#7A84A8',1.8)+P('M-12 -44 Q-7 -58 -3 -45Z','#FF8FB8')+P('M2 -43 Q6 -56 11 -42Z','#FFD24D')):catWall(470,310,.92);
 // 前面的草地和花（下面兩角留給鴿子和主角）
 d+=P('M-400 362 Q-200 350 0 356 Q200 348 400 354 Q600 348 800 356 Q1000 350 1200 362 V412 H-400Z',LG('fg'+kind,[[0,L.gr[0]],[1,L.gr[1]]]))+SL('M-400 362 Q-200 350 0 356 Q200 348 400 354 Q600 348 800 356 Q1000 350 1200 362','#FFFFFF',2,' opacity=".4"');
 d+=sn?Array.from({length:18},(_,i)=>E(20+i*46,372+(i*7)%22,14,2.4,'#C8DAEE',' opacity=".5"')).join('')+bushV(214,392,.95,L.tr[2],undefined,1)+bushV(590,394,.95,L.tr[0],undefined,1):meadow(0,800,360,400,1.05,17,30,{c1:dk(L.gr[1],.12),c2:lt(L.gr[0],.5)})+bushV(214,392,.95,L.tr[2])+bushV(590,394,.95,L.tr[0]);
 if(kind==='day'||kind==='dusk')d+=butterfly(330,300,.7,'#FFB8D4',1)+butterfly(500,250,.62,'#C8B8FF',3)+birds(300,110,1.1,kind==='dusk'?'#A86A8A':'#6A86B8');
 if(kind==='day')d+=sparrow(430,346,1.15,.6)+sparrow(450,350,1,.2);
 if(kind==='night'||kind==='dusk')d+=Array.from({length:9},(_,i)=>`<g class="rd4fl" style="animation-delay:-${i*.9}s">${glow33(60+i*86,300+(i*37)%80,8,'#FFF4A0',.9)}</g>`).join('');
 return d});
// 三間門牌房子（郵差的答案）：保留 .ppdoor／.ppin／.ppwin／.ppknob／.ppnum 和門的顏色、屋頂圖案、信箱位置（送信動畫飛到 75%、75%）
const HOOD33={town:{r:'#E87E6A',c:'#FFEFD8',k:0},forest:{r:'#5FAE78',c:'#F4D2A4',k:1},beach:{r:'#58A8E4',c:'#FFF6E2',k:1},snow:{r:'#A08AE0',c:'#FFF3EA',k:2,sn:1}};
const doorHouse=(old,hood)=>{const q=HOOD33[hood]||HOOD33.town;const ico=(old.match(/<g transform="translate\(50 35\) scale\(\.95\)">[\s\S]*?<\/g>(?=<rect class="ppwin")/)||[''])[0]||((old.match(/<g transform="translate\(50 35\)[\s\S]*?(?=\s*<rect class="ppwin")/)||[''])[0]);const num=(old.match(/<g class="ppnum">[\s\S]*?<\/g>/)||[''])[0];const dm=old.match(/class="ppdoor"[^>]*fill="([^"]+)" stroke="([^"]+)"/);if(!ico||!dm)return old;const dc=dm[1],ds=dm[2];
 return `<svg viewBox="0 0 100 124" aria-hidden="true">`+scene33(()=>{let d=E(50,120,47,4.2,'#1A1238',' opacity=".26"');
  d+=R(70,10,10,24,LG('ch',[[0,'#F0AE98'],[1,'#BE7664']],1,0),1.4)+R(68,8,14,4.6,'#A86454',1.6)+(q.sn?R(68,5.6,14,3.6,'#FFFFFF',1.8):'')+[0,1,2].map(i=>`<g class="rd4up" style="animation-duration:8s;animation-delay:-${i*2.6}s">${C(75+i*1.6,4-i*2,2.6+i,'#FFFFFF',' opacity=".6"')}</g>`).join('');
  d+=R(12,48,76,70,wallG(q.c),3.4)+(q.k===1?SL('M12 60 H88 M12 70 H88 M12 80 H88 M12 90 H88 M12 100 H88',dk(q.c,.12),.8,' opacity=".6"'):q.k===2?[[20,86],[30,92],[24,102],[74,84],[80,106],[18,58],[82,58]].map(([a,b])=>C(a,b,1.3,'#FFFFFF',' opacity=".8"')).join(''):[[14,84],[14,92],[20,88],[78,104],[72,108],[14,57],[79,57]].map(([a,b])=>R(a,b,7,3,dk(q.c,.14),.8,' opacity=".55"')).join(''));
  d+=R(12,110,76,8,dk(q.c,.18),2)+R(80,48,8,70,'#3A2A5A',0,' opacity=".06"')+R(12,48,76,8,'#3A2A5A',0,' opacity=".09"');
  // 屋頂
  const rp='M1.6 53 L46 8.4 Q50 5 54 8.4 L98.4 53 Q99 56.4 95.4 56.4 H4.6 Q1 56.4 1.6 53Z';
  d+=P(rp,LG('rf',[[0,lt(q.r,.26)],[1,dk(q.r,.1)]]))+P(rp,pat33('tl',9,7,SL('M0 0 Q4.5 7 9 0',dk(q.r,.2),1,' opacity=".5"')))+R(1.4,52.6,97.2,4.6,dk(q.r,.2),2.3)+SL('M6 53.6 H90','#FFFFFF',1,' opacity=".45"')+SL('M12 46 L48 11','#FFFFFF',2.2,' opacity=".35"');
  if(q.sn)d+=P('M-.4 54 L46 5.6 Q50 2 54 5.6 L100.4 54 Q92 50 86 45 Q78 47 74 36 Q64 37 62 24 Q56 14 50 13 Q44 14 38 24 Q36 37 26 36 Q22 47 14 45 Q8 50 -.4 54Z','#FFFFFF');
  d+=C(50,36,16.4,dk(q.r,.22))+C(50,35,14.6,'#FFFFFF')+ico;
  // 窗：外框、窗台花（亮燈由 .ppwin 的 CSS 控制）
  [[17,62],[66,62]].forEach(([x,y])=>{d+=R(x-2,y-2,21,21,'#FFFFFF',4)+`<rect class="ppwin" x="${x}" y="${y}" width="17" height="17" rx="3"/>`+P(`M${x} ${y} h7 q-1.6 8 -7 12z M${x+17} ${y} h-7 q1.6 8 7 12z`,'#FFD6E4',' opacity=".8"')+SL(`M${x+8.5} ${y} v17 M${x} ${y+8.6} h17`,'#FFFFFF',1.5)});
  const fb=(x,k)=>R(x-3,80.6,23,5,'#B87C4E',2)+(q.sn?P(`M${x-3} 81 q5 -5 11 -2.4 q7 -3.6 12 2.4z`,'#FFFFFF'):[0,1,2].map(i=>C(x+2+i*6.6,79.4,3,['#FF7FA8','#FFD24D','#C49CFF','#FFFFFF'][(i+k)%4])+C(x+2+i*6.6,79.4,1.1,'#FFF3C0')).join(''));d+=fb(17,0);
  // 門（門框、台階、門燈、花圈在門旁）
  d+=R(31,115.4,38,4.4,'#EDE6F2',2)+R(34,112.6,32,3.6,'#FFFFFF',1.8)+P('M34.4 116 V82 Q34.4 67.4 50 67.4 Q65.6 67.4 65.6 82 V116Z','#FFFFFF')+`<path class="ppin" d="M37 118 V82 Q37 70 50 70 Q63 70 63 82 V118Z" fill="#FFE9A0"/><path class="ppdoor" d="M37 118 V82 Q37 70 50 70 Q63 70 63 82 V118Z" fill="${dc}" stroke="${ds}" stroke-width="1.6"/><circle class="ppknob" cx="57.5" cy="96" r="2.2" fill="#FFE27A" stroke="#A8782A" stroke-width=".8"/>`;
  d+=num;
  // 草叢、信箱
  d+=(q.sn?P('M8 119 Q10 108 18 110 Q26 104 31 119Z','#FFFFFF'):C(13,113,6.4,vol('#6CC46A'))+C(21,111,7.4,vol('#7FD078'))+C(28,114,5,vol('#5DB866'))+[[12,110],[20,107],[27,112]].map(([a,b],i)=>C(a,b,1.8,['#FF8FB8','#FFFFFF','#FFD24D'][i])).join(''));
  d+=R(74.4,99,2.8,19,LG('mp',[[0,'#8A94B8'],[1,'#56608A']],1,0),1)+R(67.6,87.6,16,11.6,LG('mb',[[0,'#7AD29A'],[1,'#3A9A62']]),3.4)+R(70.6,91.4,10,2.2,'#1F5A3C',1.1)+hi(71,89.4,2.4,.9,.6)+(q.sn?P('M66.6 89 Q70 84.4 76 85.4 Q82 84 84.6 89Z','#FFFFFF'):'');
  return d})+`</svg>`};
// 房子後面的街道（下半部）：1000×360 的一條街，當 .pphouses 的背景
const yardBG=(kind='day',hood)=>scene33(()=>{const L=PAL33[kind]||PAL33.day,W=1000,H=360,sn=L.snow;let d=R(0,0,W,H,LG('ys'+kind,[[0,L.sky[1]],[.5,L.sky[2]]]))+hills(W,150,1.4,L.hill[0],30,51)+farTown(-20,1020,158,1.3,77,L.far,L.lit)+hills(W,186,1.4,L.hill[1],20,52)+R(0,184,W,H,LG('yg'+kind,[[0,L.gr[0]],[1,L.gr[1]]]));
 const TR=(x,y,s,k)=>hood==='forest'?pineV(x,y,s*1.4,L.tr[k%3],sn):hood==='beach'?palmV(x,y,s*1.4):treeV(x,y,s,L.tr[k%3],{snow:sn});
 d+=TR(48,218,1.7,0)+TR(168,206,1.3,1)+TR(832,206,1.3,2)+TR(956,218,1.7,1)+TR(330,196,1,2)+TR(670,196,1,0);
 d+=fenceP(-10,1010,236,1.7,'#FFFFFF',sn)+bushV(110,246,1.3,L.tr[2],undefined,sn)+bushV(890,246,1.3,L.tr[0],undefined,sn);
 d+=R(0,268,W,92,LG('yp'+kind,[[0,L.pv[0]],[1,L.pv[1]]]))+paveV(-20,1020,270,360,L,97,1.4)+R(0,265,W,4,'#FFFFFF',0,' opacity=".85"')+R(0,269,W,3,dk(L.pv[1],.12),0,' opacity=".45"');
 d+=lampV(34,276,1.5,L.lit,sn)+lampV(966,276,1.5,L.lit,sn);if(kind==='rain')d+=puddle(180,330,1.7,0)+puddle(830,318,1.5,1);
 if(!sn)d+=[[250,256],[290,260],[700,258],[745,262],[70,262],[930,262]].map(([x,y],i)=>flw(x,y,1.8,['#FF8FB8','#FFD24D','#C49CFF'][i%3])).join('');
 return d});

/* ---- b2_stage：星光舞台（IST.bg 的替身）。三種舞台 night 星空／day 白天／rainbow 彩虹派對，candy＝我的小舞台用的粉彩天空 ----
 *   要留給遊戲每一格控制的東西（class 不能改）：.icl 烏雲（第一個子元素灰雲、最後一個白雲）、.ibu 十顆燈泡、.ifl 七盞腳燈（第一個燈、最後一個光暈）、.iwin 小鎮窗戶、.irb 彩虹、.imood 灰灰的一層、.ibm 光束、#<g>beam 的 stop
 *   stageGeo(W,H)：舞台的位置，給 D32 的「我的小樂團」用。 */
const stageGeo=(W,H)=>{const port=W<H*1.05,hw=port?W*.375:Math.min(W*.3,300),cx=W/2,top=H*(port?.23:.2),fl=H*.8;
 return {port,cx,hw,top,fl,front:H*.93,spots:port?[-.78,-.42,.42,.78].map((k,i)=>({x:cx+k*hw,y:H*(i%3?.835:.865)})):[-.8,-.47,.47,.8].map((k,i)=>({x:cx+k*hw,y:H*(i%3?.845:.875)})),hero:{x:cx,y:H*.95},left:cx-hw,right:cx+hw}};
const SK33={night:{sky:['#1E1F66','#4A3FA0','#A07CCB'],hill:['#4C4C9C','#3C6480'],lawn:['#5C9C7C','#2C5E58'],wall:['#4A3AA0','#251C62'],cur:['#B82F78','#FF86BC'],trim:['#FFE69A','#E8A63A'],floor:['#C6B8FF','#7462D8'],lip:['#9A88F0','#5A48B8'],tr:['#4C947A','#5CA688'],bk:'#6A58CC'},
 day:{sky:['#5FB6F8','#A8DCFF','#F0FAFF'],hill:['#A6D8C4','#92D08E'],lawn:['#A8E47E','#5DB85C'],wall:['#7FC8F4','#CFEEFF'],cur:['#F0607E','#FFA0B0'],trim:['#FFF0B0','#F2B23C'],floor:['#FFE0B4','#E8AE6E'],lip:['#F6C488','#D08E4E'],tr:['#64C062','#82D272'],bk:'#FFFFFF'},
 rainbow:{sky:['#FF9AC4','#FFC6DC','#FFF0D6'],hill:['#D8B8E8','#B8DCA8'],lawn:['#B8E89A','#74C47C'],wall:['#FFC2DE','#FFE9F4'],cur:['#8A66E0','#BEA2FF'],trim:['#FFF2B8','#F4B84A'],floor:['#FFD2E6','#E88CBC'],lip:['#F2A6CC','#C868A2'],tr:['#6CC476','#8AD684'],bk:'#FFFFFF'},
 candy:{sky:['#7FB2FF','#FFC6E6','#FFE8B8'],hill:['#B8C0EA','#A8D4A0'],lawn:['#AEE48C','#6ABF6A'],wall:['#5A48B4','#2C2270'],cur:['#D2457F','#FF8CBE'],trim:['#FFE69A','#E8A63A'],floor:['#CFC2FF','#7E6CDC'],lip:['#A290F2','#6250C0'],tr:['#64C062','#82D272'],bk:'#7A68D8'}};
// 觀眾：圓潤全身、坐著、斜斜看舞台，有的拍手、揮手、拿小燈
const fanM=(x,y,k,kind,cl,side,v,i)=>`<g class="i33sway" style="animation-delay:-${(i*.37%2.3).toFixed(2)}s;transform-origin:${n(x)}px ${n(y)}px">${kidM(x,y,k,kind,{pose:'sit',cl,look:v===2?side*.4:side,happy:true,arms:v===1?'clap':v===3?'wave':'',hat:v===2?'bow':undefined})}</g>`;
const FANS=[['bear','#7EC6F0',1],['bunny','#FF9AB8',3],['chick','#8ED27A',0],['cat','#B8A4F4',1],['piglet','#FFCB4D',2],['puppy','#FF8A80',3],['mouse','#8ED2C8',1],['lamb','#7EC6F0',3]];
const stageBG=(W,H,g,kind='night',o={})=>{const K=SK33[kind]||SK33.night,Q=stageGeo(W,H),{port,cx,hw,top,fl,front}=Q,u=Math.min(W/(port?600:1000),H/(port?640:500)),mini=W<=320,nt=kind==='night';const L=v=>v*u;
 const defs=`<defs><linearGradient id="${g}beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".8"/><stop offset="1" stop-color="#FFF6C8" stop-opacity="0"/></linearGradient><radialGradient id="${g}fg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C0" stop-opacity=".95"/><stop offset="1" stop-color="#FFF6C0" stop-opacity="0"/></radialGradient></defs>`;
 return defs+scene33(()=>{const hz=H*.62,lit=nt;let d=R(-40,-10,W+80,H+20,LG('sk'+kind,[[0,K.sky[0]],[.42,K.sky[1]],[.72,K.sky[2]]]));
 // 天空
 if(nt){d+=glow33(W*.86,H*.15,L(120),'#FFF3C0',.85)+T(W*.86,H*.15,u*1.25,P('M8 -26 a27 27 0 1 0 18 42 a21 21 0 1 1 -18 -42z','#FFF2B8')+C(-6,4,2.4,'#F2D88A')+C(-12,-6,1.6,'#F2D88A'));const r=rng(77);for(let i=0;i<(mini?12:34);i++)d+=`<g class="rd4tw" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2.4+r()*2).toFixed(1)}s">${P(star5(r()*W,r()*H*.42,L(2+r()*3.6)),['#FFF2B0','#FFFFFF','#FFD0E8','#C8E4FF'][i%4])}</g>`}
 else if(kind==='day')d+=glow33(W*.12,H*.14,L(130),'#FFF6C8',.95)+C(W*.12,H*.14,L(30),RG('sun',[[0,'#FFF8D0'],[.6,'#FFDF78'],[1,'#FFC64A']]))+raysV(W*.12,H*.14,L(420),5,'#FFFFFF',.12)+clouds(W,H,u*1.1,21,5,.03,.3);
 else d+=clouds(W,H,u*1.1,33,5,.04,.32)+(kind==='rainbow'?Array.from({length:14},(_,i)=>`<g class="rd4tw" style="animation-delay:-${(i*.5%3).toFixed(1)}s">${(i%2?P(heartP((i*137%100)/100*W,H*(.06+(i*53%34)/100),L(6)),'#FFFFFF',' opacity=".85"'):P(star5((i*137%100)/100*W,H*(.06+(i*53%34)/100),L(5)),'#FFF2B0'))}</g>`).join(''):'');
 // 彩虹（遊戲控制淡入）
 const Rr=Math.min(W*.47,H*.74);d+=`<g class="irb" opacity="0">${['#FF7F9F','#FFB45A','#FFE27A','#7FE3A0','#7FC8FF','#B99CFF'].map((c,i)=>P(`M${n(cx-Rr+i*L(13))} ${n(hz+L(20))} A${n(Rr-i*L(13))} ${n(Rr-i*L(13))} 0 0 1 ${n(cx+Rr-i*L(13))} ${n(hz+L(20))}`,'none',` stroke="${c}" stroke-width="${n(L(13.4))}"`)).join('')}</g>`;
 // 遠山、遠方的城、山丘
 d+=hills(W,hz+L(6),u,K.hill[0],54,61)+(mini?'':farTown(-20,W+20,hz+L(14),u*1.5,63,nt?'#6A60B4':kind==='day'?'#B6D6F2':'#E6BEDA',nt))+hills(W,hz+L(40),u,K.hill[1],24,62);
 d+=R(-40,hz+L(36),W+80,H,LG('lw'+kind,[[0,K.lawn[0]],[1,K.lawn[1]]]));
 // 小鎮的房子（窗戶一盞一盞亮起來）
 const HX=port?[[.02,.95],[.98,.95]]:[[.035,1.16],[.125,1.02],[.875,1.02],[.965,1.16]];
 d+=HX.map(([x,s],i)=>treeV(W*x+(x<.5?L(48):-L(48)),hz+L(50),u*s*1.05,K.tr[i%2])).join('')+HX.map(([x,s],i)=>{const q=HC33[[0,1,2,3][i]];return houseD(W*x,hz+L(56),u*s*1.12,{w:76,h:58,c:q[0],r:q[1],door:q[2],k:i%3,gable:i%2,rh:32,cls:'iwin',lit:0,dorm:i%2?undefined:0,cu:i%2?undefined:'#FFE8C0'})}).join('');
 if(!mini)d+=fenceP(-10,cx-hw-L(24),hz+L(66),u*1.1)+fenceP(cx+hw+L(24),W+10,hz+L(66),u*1.1);
 // 灰灰的一層（遊戲讓它慢慢變亮）、烏雲
 d+=`<rect class="imood" x="-40" y="-10" width="${W+80}" height="${H+20}" fill="#4A4E70" opacity=".5"/>`;
 const cl=(k,x,y,s)=>{const p=`M${n(-46*s)} ${n(14*s)} Q${n(-62*s)} ${n(-4*s)} ${n(-38*s)} ${n(-11*s)} Q${n(-34*s)} ${n(-36*s)} ${n(-8*s)} ${n(-29*s)} Q${n(8*s)} ${n(-48*s)} ${n(30*s)} ${n(-29*s)} Q${n(58*s)} ${n(-31*s)} ${n(53*s)} ${n(-4*s)} Q${n(68*s)} ${n(12*s)} ${n(44*s)} ${n(18*s)} Q0 ${n(24*s)} ${n(-46*s)} ${n(14*s)}Z`;
  const face=(c1,c2,m)=>[-14,14].map(a=>SL(`M${n((a-5)*s)} ${n(-3*s)} q${n(5*s)} ${n((m?5:-4)*s)} ${n(10*s)} 0`,c1,2.4*s)).join('')+SL(m?`M${n(-5*s)} ${n(6*s)} q${n(5*s)} ${n(5*s)} ${n(10*s)} 0`:`M${n(-4*s)} ${n(9*s)} q${n(4*s)} ${n(-4*s)} ${n(8*s)} 0`,c1,2.2*s)+E(-25*s,5*s,4.6*s,3*s,c2,' opacity=".75"')+E(25*s,5*s,4.6*s,3*s,c2,' opacity=".75"');
  return `<g class="icl" data-k="${k}" transform="translate(${n(x)} ${n(y)})"><g class="icg">${P(p,RG('cg',[[0,'#B4B9D0'],[.6,'#8D93AE'],[1,'#6C7292']],.42,.2,.9))+hi(-14*s,-22*s,9*s,3.4*s,.35,-12)+face('#555B78','#9AA0BC',0)}</g><g class="icw" opacity="0">${P(p,RG('cw',[[0,'#FFFFFF'],[.65,'#FFFAFE'],[1,'#FFD9EC']],.42,.2,.95))+hi(-14*s,-22*s,9*s,3.4*s,.9,-12)+face('#FF7FB4','#FFB3D4',1)}</g></g>`};
 (port?[[.13,.075,.8],[.5,.05,.95],[.87,.085,.8],[.3,.165,.7],[.7,.165,.7]]:[[.07,.14,.95],[.225,.075,.85],[.5,.085,.9],[.775,.075,.85],[.93,.3,.86]]).forEach(([x,y,s],k)=>d+=cl(k,x*W,y*H,L(s*1.12)));
 // 舞台：外框、背幕
 const ax=cx-hw,bx=cx+hw,sp=top+(fl-top)*.42,arch=`M${n(ax)} ${n(fl)} V${n(sp)} Q${n(ax)} ${n(top)} ${n(cx)} ${n(top)} Q${n(bx)} ${n(top)} ${n(bx)} ${n(sp)} V${n(fl)}Z`,cp=uid('ar');DF.s+=`<clipPath id="${cp}"><path d="${arch}"/></clipPath>`;
 d+=E(cx,H*.945,hw+L(80),L(20),'#1E1440',' opacity=".2"');
 let b=P(arch,LG('wa'+kind,[[0,K.wall[0]],[1,K.wall[1]]]));
 if(nt||kind==='candy'){b+=glow33(cx,top+(fl-top)*.45,hw*.8,'#B49CFF',.5)+T(cx+hw*.4,top+(fl-top)*.3,u*1.5,P('M6 -20 a21 21 0 1 0 14 33 a16.4 16.4 0 1 1 -14 -33z','#FFE9A0'))+[[-.5,.32,7],[-.28,.18,5],[-.1,.34,4],[.12,.15,6],[-.62,.56,4],[.62,.5,5],[-.36,.52,3.6],[.2,.44,3.6]].map(([x,y,r],i)=>SL(`M${n(cx+x*hw)} ${n(top)} V${n(top+(fl-top)*y)}`,'#CFC2FF',L(.8),' opacity=".5"')+`<g class="rd4tw" style="animation-delay:-${i*.4}s">${P(star5(cx+x*hw,top+(fl-top)*y,L(r*1.5)),'#FFE27A')}</g>`).join('')+P(`M${n(ax)} ${n(fl)} V${n(fl-L(60))} Q${n(cx-hw*.6)} ${n(fl-L(96))} ${n(cx-hw*.2)} ${n(fl-L(56))} Q${n(cx+hw*.2)} ${n(fl-L(100))} ${n(cx+hw*.62)} ${n(fl-L(58))} Q${n(cx+hw*.85)} ${n(fl-L(80))} ${n(bx)} ${n(fl-L(64))} V${n(fl)}Z`,K.bk,' opacity=".55"')}
 else if(kind==='day'){const sy=fl-L(20);b+=Array.from({length:15},(_,i)=>{const a=(180+i*12.86-3.2)*D2R,c=(180+i*12.86+3.2)*D2R,l=hw*1.7;return P(`M${n(cx)} ${n(sy)} L${n(cx+l*Math.cos(a))} ${n(sy+l*Math.sin(a))} L${n(cx+l*Math.cos(c))} ${n(sy+l*Math.sin(c))}Z`,'#FFFFFF',' opacity=".34"')}).join('')+C(cx,sy,L(92),RG('sb',[[0,'#FFF6C0'],[.7,'#FFDA6A'],[1,'#FFC04A']]))+[[-.55,.42,.9],[.52,.34,1.05],[-.2,.24,.7]].map(([x,y,s])=>cloud(cx+x*hw,top+(fl-top)*y,L(s*.62))).join('')}
 else b+=['#FF9CB8','#FFC48A','#FFE795','#A4E8B4','#9AD4FF','#CDB6FF'].map((c,i)=>P(`M${n(cx-hw*.78+i*L(17))} ${n(fl)} A${n(hw*.78-i*L(17))} ${n(Math.min(hw*.78,(fl-top)*.8)-i*L(17))} 0 0 1 ${n(cx+hw*.78-i*L(17))} ${n(fl)}`,'none',` stroke="${c}" stroke-width="${n(L(17.4))}" opacity=".9"`)).join('')+[[-.78,0],[.78,0]].map(([x])=>cloud(cx+x*hw,fl-L(8),L(.95))).join('')+[[-.5,.2],[.46,.16],[.1,.13],[-.2,.3],[.64,.34]].map(([x,y],i)=>`<g class="rd4tw" style="animation-delay:-${i*.5}s">${P(heartP(cx+x*hw,top+(fl-top)*y,L(8)),'#FFFFFF',' opacity=".9"')}</g>`).join('');
 // 地板（透視木板、反光、星星圖案）
 b+=P(`M${n(ax)} ${n(fl-L(26))} H${n(bx)} V${n(fl+4)} H${n(ax)}Z`,LG('fb'+kind,[[0,dk(K.floor[1],.12)],[1,K.floor[0]]]));
 d+=`<g clip-path="url(#${cp})">${b}`;
 // 上面的燈架、光束
 d+=R(ax,top+(sp-top)*.62,hw*2,L(5),'#6A74A4',L(2),' opacity=".9"')+[-.62,-.3,0,.3,.62].map((k,i)=>T(cx+k*hw,top+(sp-top)*.62+L(5),u*1.1,R(-2,0,4,5,'#56608E',1)+`<g transform="rotate(${-k*42})">${P('M-7 4 H7 L10 19 H-10Z',LG('lp',[[0,'#7E8AC0'],[1,'#4A5486']],1,0))+E(0,19,10,3.6,['#FFE27A','#FF9CC4','#FFFFFF','#9AD4FF','#B8F0B0'][i])}</g>`)).join('');
 d+=`<g class="ibm" opacity="0">${[[-.62,-.5,-.08],[.62,.08,.5],[-.3,-.62,-.3],[.3,.3,.62],[0,-.2,.2]].map(([a,p,q])=>P(`M${n(cx+a*hw-L(7))} ${n(top+(sp-top)*.62+L(24))} L${n(cx+p*hw)} ${n(fl)} H${n(cx+q*hw)} L${n(cx+a*hw+L(7))} ${n(top+(sp-top)*.62+L(24))}Z`,`url(#${g}beam)`,' opacity=".75"')).join('')}</g>`;
 // 側幕（一折一折）和中間垂下來的布幔
 const cg=LG('cu'+kind,[[0,dk(K.cur[0],.12)],[.18,K.cur[1]],[.36,K.cur[0]],[.55,K.cur[1]],[.74,K.cur[0]],[.9,K.cur[1]],[1,dk(K.cur[0],.1)]],1,0);
 const side=k=>{const X=v=>n(cx+k*v);const w1=hw,w2=hw*.7,w3=hw*.8,ty=top+(fl-top)*.62;return P(`M${X(w1+4)} ${n(top-4)} H${X(hw*.5)} Q${X(hw*.62)} ${n(top+(fl-top)*.4)} ${X(w3)} ${n(ty)} Q${X(w2+hw*.02)} ${n(ty+(fl-ty)*.4)} ${X(w2)} ${n(fl)} H${X(w1+4)}Z`,cg)+[.58,.68,.78,.88].map((q,i)=>SL(`M${X(hw*q)} ${n(top)} Q${X(hw*(q+.06))} ${n(top+(fl-top)*.4)} ${X(hw*(.84+i*.036))} ${n(ty)} Q${X(hw*(.74+i*.06))} ${n(ty+(fl-ty)*.4)} ${X(hw*(.74+i*.065))} ${n(fl)}`,i%2?'#FFFFFF':dk(K.cur[0],.25),L(2.4),` opacity="${i%2?.26:.3}"`)).join('')+
   P(`M${X(hw*.785)} ${n(ty-L(7))} Q${X(hw*.9)} ${n(ty+L(3))} ${X(hw*1.02)} ${n(ty-L(5))} V${n(ty+L(6))} Q${X(hw*.9)} ${n(ty+L(14))} ${X(hw*.785)} ${n(ty+L(4))}Z`,LG('tr'+kind,[[0,K.trim[0]],[1,K.trim[1]]]))+C(cx+k*hw*.79,ty+L(2),L(6),K.trim[0])+SL(`M${X(hw*.79)} ${n(ty+L(8))} v${n(L(18))}`,K.trim[1],L(4))};
 d+=side(-1)+side(1);
 const sw=5,sx=hw*2/sw;let val='',fr='',va2='';for(let i=0;i<sw;i++){const x=ax+i*sx,h=(fl-top)*(i===2?.12:i%4?.15:.22)+(i%4?0:0),y0=top+(sp-top)*(i===2?-.05:i%4?.0:.42);val+=P(`M${n(x-4)} ${n(top-8)} H${n(x+sx+4)} V${n(y0+h*.3)} Q${n(x+sx/2)} ${n(y0+h*1.75)} ${n(x-4)} ${n(y0+h*.3)}Z`,cg);va2+=[.28,.5,.72].map(q=>SL(`M${n(x+sx*q)} ${n(top-6)} Q${n(x+sx*(q+(.5-q)*.4))} ${n(y0+h*.6)} ${n(x+sx/2)} ${n(y0+h*.98)}`,'#FFFFFF',L(1.8),' opacity=".22"')).join('');fr+=SL(`M${n(x-2)} ${n(y0+h*.3)} Q${n(x+sx/2)} ${n(y0+h*1.75)} ${n(x+sx+2)} ${n(y0+h*.3)}`,K.trim[1],L(5))+SL(`M${n(x-2)} ${n(y0+h*.3)} Q${n(x+sx/2)} ${n(y0+h*1.75)} ${n(x+sx+2)} ${n(y0+h*.3)}`,K.trim[0],L(2.2),` stroke-dasharray="${n(L(1))} ${n(L(5))}"`)}
 d+=val+va2+fr+'</g>';
 // 金色拱門、柱子、燈泡、中間的星星
 const ring=`M${n(ax)} ${n(fl)} V${n(sp)} Q${n(ax)} ${n(top)} ${n(cx)} ${n(top)} Q${n(bx)} ${n(top)} ${n(bx)} ${n(sp)} V${n(fl)}`;
 d+=P(ring,'none',` stroke="${dk(K.trim[1],.25)}" stroke-width="${n(L(17))}"`)+P(ring,'none',` stroke="${LG('go'+kind,[[0,K.trim[0]],[1,K.trim[1]]])}" stroke-width="${n(L(13))}"`)+P(ring,'none',` stroke="#FFFFFF" stroke-width="${n(L(2))}" opacity=".55" transform="translate(${n(-L(3))} ${n(-L(3))})"`);
 [-1,1].forEach(k=>{const x=cx+k*hw;d+=R(x-L(13),fl-L(18),L(26),L(20),LG('ba'+kind,[[0,K.trim[0]],[1,K.trim[1]]]),L(3))+R(x-L(16),fl-L(4),L(32),L(8),K.trim[1],L(3))+R(x-L(12),sp-L(6),L(24),L(8),K.trim[0],L(3))});
 // 曲線上的點（跟拱門同一條二次曲線）
 const qb=t=>{const q=t<.5?[[ax,sp],[ax,top],[cx,top],t*2]:[[cx,top],[bx,top],[bx,sp],t*2-1],v=q[3],a=(1-v)*(1-v),m=2*v*(1-v),e=v*v;return [a*q[0][0]+m*q[1][0]+e*q[2][0],a*q[0][1]+m*q[1][1]+e*q[2][1]]};
 d+=Array.from({length:10},(_,k)=>{const [x,y]=qb((k+.5)/10);return `<circle class="ibu" data-k="${k}" cx="${n(x)}" cy="${n(y)}" r="${n(L(port?7:6.4))}" fill="#8A84A8"/>`+C(x-L(2),y-L(2),L(1.8),'#FFFFFF',' opacity=".75"')}).join('');
 d+=T(cx,top-L(2),u*1.15,[0,45,90,135,180,225,270,315].map(a=>E(0,-22,5,9,K.cur[1],` transform="rotate(${a})"`)).join('')+C(0,0,21,LG('st'+kind,[[0,K.trim[0]],[1,K.trim[1]]]))+C(0,0,16.6,'#FFFFFF',' opacity=".35"')+P(star5(0,1,14),'#FFFFFF')+hi(-7,-10,5,2,.6,-30));
 // 舞台地板前緣
 d+=P(`M${n(ax-L(24))} ${n(fl)} H${n(bx+L(24))} L${n(bx+L(52))} ${n(front)} H${n(ax-L(52))}Z`,LG('fl'+kind,[[0,K.floor[0]],[1,K.floor[1]]]));
 let pl='';for(let i=0;i<=16;i++){const t=i/16;pl+=`M${n(ax-L(24)+t*(hw*2+L(48)))} ${n(fl)}L${n(ax-L(52)+t*(hw*2+L(104)))} ${n(front)}`}
 d+=SL(pl,dk(K.floor[1],.18),L(1.3),' opacity=".45"')+[.3,.62].map(t=>SL(`M${n(ax-L(24)-L(28)*t)} ${n(fl+(front-fl)*t)} H${n(bx+L(24)+L(28)*t)}`,dk(K.floor[1],.15),L(1),' opacity=".3"')).join('')+E(cx,fl+(front-fl)*.5,hw*.62,(front-fl)*.36,'#FFFFFF',' opacity=".3"')+E(cx,fl+(front-fl)*.52,hw*.4,(front-fl)*.24,'none',` stroke="#FFFFFF" stroke-width="${n(L(2))}" opacity=".6"`)+T(cx,fl+(front-fl)*.52,1,`<g transform="scale(1 .36)">${P(star5(0,0,L(34)),K.trim[0],' opacity=".75"')}</g>`)+SL(`M${n(ax-L(24))} ${n(fl+1)} H${n(bx+L(24))}`,'#FFFFFF',L(2.4),' opacity=".55"');
 d+=P(`M${n(ax-L(52))} ${n(front)} H${n(bx+L(52))} L${n(bx+L(46))} ${n(H+6)} H${n(ax-L(46))}Z`,LG('li'+kind,[[0,K.lip[0]],[1,K.lip[1]]]))+R(ax-L(54),front-L(2),hw*2+L(108),L(5),lt(K.lip[0],.5),L(2.4));
 {const N=port?7:11,ww=(hw*2+L(92))/N;let sc='';for(let i=0;i<N;i++)sc+=`Q${n(ax-L(46)+ww*(i+.5))} ${n(front+L(22))} ${n(ax-L(46)+ww*(i+1))} ${n(front+L(4))}`;d+=P(`M${n(ax-L(46))} ${n(front+L(4))} ${sc}Z`,K.cur[1],' opacity=".9"')+Array.from({length:N-1},(_,i)=>P(star5(ax-L(46)+ww*(i+1),front+L(9),L(5)),K.trim[0])).join('')}
 // 腳燈
 d+=Array.from({length:7},(_,k)=>{const x=cx-hw*.92+k*(hw*1.84/6),y=front-L(6);return `<g class="ifl" data-k="${k}"><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(L(12))}" ry="${n(L(6.4))}" fill="#8A84A8"/><path d="M${n(x-L(13))} ${n(y+L(1))} a${n(L(13))} ${n(L(7))} 0 0 0 ${n(L(26))} 0z" fill="${dk(K.lip[1],.2)}"/><ellipse class="iflg" cx="${n(x)}" cy="${n(y-L(12))}" rx="${n(L(28))}" ry="${n(L(20))}" fill="url(#${g}fg)" opacity="0"/></g>`}).join('');
 // 兩邊的觀眾（圓潤全身，坐在長椅上看舞台，輕輕搖）；草地小花、彩燈
 if(!mini){
  if(port){const xs=(ax-L(26))/2;[[-1,xs],[1,W-xs]].forEach(([k,x],a)=>[.53,.645,.76].forEach((y,i)=>{const Y=H*y,q=FANS[(a*3+i)%8];d+=R(x-L(33),Y-L(3),L(66),L(8),LG('bx'+kind,[[0,'#F0BC86'],[1,'#B97A48']]),L(3))+P(`M${n(x-L(30))} ${n(Y+L(5))} H${n(x+L(30))} L${n(x+L(25))} ${n(Y+L(17))} H${n(x-L(25))}Z`,K.cur[1])+SL(`M${n(x-L(27))} ${n(Y+L(17))} H${n(x+L(27))}`,K.trim[0],L(2.6))+fanM(x,Y,L(.78),q[0],q[1],-k,q[2],a*3+i)}))}
  else{const by=H*.682,x0=L(30),x1=ax-L(62);[[-1,x0,x1],[1,W-x1,W-x0]].forEach(([k,a,b],z)=>{const n4=4,st=(b-a)/n4;d+=T((a+b)/2,by+L(3),1,E(0,L(16),(b-a)/2+L(10),L(5),'#1E1440',' opacity=".18"')+R(-(b-a)/2-L(4),-L(4),b-a+L(8),L(7),LG('be'+kind,[[0,'#F4C48E'],[1,'#C0824E']]),L(3))+[-.42,0,.42].map(q=>R(q*(b-a)-L(2.4),L(2),L(5),L(14),'#A06C40',L(1.4))).join(''));for(let i=0;i<n4;i++){const q=FANS[z*4+i];d+=fanM(a+st*(i+.5),by-L(1)+(i%2?0:L(2)),L(.82),q[0],q[1],-k,q[2],z*4+i)}});
   d+=meadow(0,ax-L(56),H*.79,H*.99,u*1.15,71,7,{c1:dk(K.lawn[1],.14),c2:lt(K.lawn[0],.4)})+meadow(bx+L(56),W,H*.79,H*.99,u*1.15,73,7,{c1:dk(K.lawn[1],.14),c2:lt(K.lawn[0],.4)});
   // 彩燈：從舞台拉到兩邊的柱子
   [[ax-L(4),sp-L(8),L(12),hz-L(150)],[bx+L(4),sp-L(8),W-L(12),hz-L(150)]].forEach(([p,q,r1,r2])=>{const mx=(p+r1)/2,my=Math.max(q,r2)+L(30);d+=SL(`M${n(p)} ${n(q)} Q${n(mx)} ${n(my)} ${n(r1)} ${n(r2)}`,nt?'#8A7CC8':'#FFFFFF',L(1.8),' opacity=".8"')+Array.from({length:7},(_,i)=>{const t=(i+.7)/7.4,x=(1-t)*(1-t)*p+2*t*(1-t)*mx+t*t*r1,y=(1-t)*(1-t)*q+2*t*(1-t)*my+t*t*r2,c=['#FFE27A','#FF9CC4','#9AD4FF','#B8F0B0'][i%4];return `<g class="rd4tw" style="animation-delay:-${(i*.45).toFixed(2)}s;animation-duration:2.6s">${glow33(x,y+L(5),L(11),c,.7)}</g>`+E(x,y+L(5),L(3.6),L(4.6),c)+R(x-L(1.8),y-L(1),L(3.6),L(3),'#7A70B0',1)}).join('')})}
 }
 return d})};

/* ---- b3_zoo：小小攝影師的動物園（ZOO8.bg 的替身）5600×1000。動物的站位 SLOTS、岩石平台、樹枝、水池、牌子的位置都跟原本一樣（m8_photo_art.js 367 行起），只換樣子 ---- */
const RKC=['#D9CDBF','#A79A8E'];
// 岩石平台：頂面在 top（cx±w/2），底在 top+h；有亮面、暗面、裂縫、青苔、旁邊小石頭
const rockV=(cx,top,w,h,o={})=>{const a=o.c||RKC,l=cx-w/2,r=cx+w/2,b=top+h;const k=w/200;let d=E(cx,b+2,w/2+54*k,16*k,'#3A2A5A',' opacity=".16"');
 d+=P(`M${n(l-46*k)} ${n(b)} Q${n(l-44*k)} ${n(b-h*.2)} ${n(l-26*k)} ${n(b-h*.3)} Q${n(l-34*k)} ${n(top+h*.5)} ${n(l-12*k)} ${n(top+h*.34)} Q${n(l-20*k)} ${n(top+h*.12)} ${n(l+2)} ${n(top+8*k)} Q${n(l+6*k)} ${n(top)} ${n(l+24*k)} ${n(top)} H${n(r-24*k)} Q${n(r-6*k)} ${n(top)} ${n(r-2)} ${n(top+8*k)} Q${n(r+18*k)} ${n(top+h*.16)} ${n(r+12*k)} ${n(top+h*.36)} Q${n(r+34*k)} ${n(top+h*.52)} ${n(r+28*k)} ${n(b-h*.26)} Q${n(r+46*k)} ${n(b-h*.18)} ${n(r+48*k)} ${n(b)} Q${n(cx)} ${n(b+10*k)} ${n(l-46*k)} ${n(b)}Z`,LG('rk'+a[0],[[0,lt(a[0],.2)],[.5,a[0]],[1,a[1]]]));
 // 右邊暗面、左邊亮面、一層一層
 d+=P(`M${n(r-2)} ${n(top+8*k)} Q${n(r+18*k)} ${n(top+h*.16)} ${n(r+12*k)} ${n(top+h*.36)} Q${n(r+34*k)} ${n(top+h*.52)} ${n(r+28*k)} ${n(b-h*.26)} Q${n(r+46*k)} ${n(b-h*.18)} ${n(r+48*k)} ${n(b)} H${n(cx+w*.2)} Q${n(cx+w*.34)} ${n(b-h*.3)} ${n(cx+w*.2)} ${n(top+h*.52)} Q${n(cx+w*.36)} ${n(top+h*.3)} ${n(cx+w*.28)} ${n(top+16*k)}Z`,dk(a[1],.1),' opacity=".32"');
 d+=P(`M${n(l+4*k)} ${n(top+20*k)} Q${n(l-6*k)} ${n(top+h*.2)} ${n(l+20*k)} ${n(top+h*.36)} Q${n(l+4*k)} ${n(top+h*.5)} ${n(l+10*k)} ${n(b-h*.3)} Q${n(l+34*k)} ${n(b-h*.42)} ${n(l+44*k)} ${n(top+h*.38)} Q${n(l+30*k)} ${n(top+h*.2)} ${n(l+38*k)} ${n(top+20*k)}Z`,'#FFFFFF',' opacity=".26"');
 d+=P(`M${n(l+6*k)} ${n(top+4*k)} Q${n(cx)} ${n(top-7*k)} ${n(r-6*k)} ${n(top+4*k)} Q${n(r-14*k)} ${n(top+20*k)} ${n(cx+20*k)} ${n(top+17*k)} Q${n(cx-30*k)} ${n(top+25*k)} ${n(l+18*k)} ${n(top+17*k)}Z`,lt(a[0],.5))+SL([[.24,.3],[.44,.5],[.66,.24],[.8,.66],[.3,.72]].map(([p,q])=>`M${n(l+w*p)} ${n(top+h*q)} q${n(10*k)} ${n(8*k)} ${n(6*k)} ${n(20*k)} q${n(-8*k)} ${n(8*k)} ${n(4*k)} ${n(18*k)}`).join(' '),dk(a[1],.2),3*k,' opacity=".4"');
 if(o.moss!==0)d+=P(`M${n(l+2*k)} ${n(top+5*k)} Q${n(l+20*k)} ${n(top-8*k)} ${n(l+46*k)} ${n(top+1)} q${n(-4*k)} ${n(13*k)} ${n(-14*k)} ${n(8*k)} q${n(-4*k)} ${n(18*k)} ${n(-12*k)} ${n(5*k)} q${n(-12*k)} ${n(7*k)} ${n(-18*k)} ${n(-9*k)}Z`,o.moss||'#86C870')+P(`M${n(r-44*k)} ${n(b-8*k)} q${n(10*k)} ${n(-18*k)} ${n(26*k)} ${n(-9*k)} q${n(18*k)} ${n(-13*k)} ${n(34*k)} ${n(6*k)} q${n(20*k)} ${n(-2*k)} ${n(24*k)} ${n(15*k)}Z`,o.moss||'#7CC068');
 [[l-58*k,b+3,17],[l-30*k,b+7,11],[r+56*k,b+4,15],[r+30*k,b+8,9]].forEach(([x,y,z])=>d+=P(`M${n(x-z*k)} ${n(y)} Q${n(x-z*1.1*k)} ${n(y-z*1.1*k)} ${n(x-z*.2*k)} ${n(y-z*1.25*k)} Q${n(x+z*k)} ${n(y-z*1.1*k)} ${n(x+z*1.1*k)} ${n(y)}Z`,vol(a[0])));
 return d};
// 大樹：樹幹＋樹皮＋一團團葉子（樹冠中心 (x,top)）
const bigTreeV=(x,base,top,k,c,o={})=>{const tw=15*k,cc=o.cc||[[-78,14,64],[78,10,66],[-40,-52,66],[44,-56,68],[0,-88,64],[0,-14,78],[-108,40,38],[110,36,40]];
 let d=E(x,base+3,108*k,15*k,'#3A2A5A',' opacity=".15"')+P(`M${n(x-tw*1.9)} ${n(base+4)} Q${n(x-tw*.7)} ${n(base-22*k)} ${n(x-tw*.72)} ${n((base+top)/2)} Q${n(x-tw*.8)} ${n(top+90*k)} ${n(x-tw*1.6)} ${n(top+20*k)} H${n(x+tw*1.9)} Q${n(x+tw*.9)} ${n(top+90*k)} ${n(x+tw*.86)} ${n((base+top)/2)} Q${n(x+tw*.9)} ${n(base-22*k)} ${n(x+tw*2)} ${n(base+4)} Q${n(x)} ${n(base-6*k)} ${n(x-tw*1.9)} ${n(base+4)}Z`,LG('bk'+(o.bark||'#9A6A44'),[[0,lt(o.bark||'#9A6A44',.24)],[.6,o.bark||'#9A6A44'],[1,dk(o.bark||'#9A6A44',.2)]],1,0));
 d+=SL([0,1,2,3,4].map(i=>`M${n(x-tw*.4+(i%3)*tw*.42)} ${n(base-30*k-i*(base-top)*.15)} q${n(-3*k)} ${n(-12*k)} ${n(1*k)} ${n(-26*k)}`).join(' '),dk(o.bark||'#9A6A44',.25),2.4*k,' opacity=".5"');
 d+=`<g class="rd4sw" style="animation-duration:9s">`+cc.map(([a,b,r],i)=>C(x+a*k,top+b*k,r*k,vol(i<2||i>5?dk(c,.12):i<4?c:lt(c,.07)))).join('')+[[-60,-70],[20,-120],[70,-80],[-20,-60],[50,-20],[-90,0],[100,0],[0,-20]].map(([a,b],i)=>E(x+a*k,top+b*k,14*k,6*k,'#FFFFFF',` opacity="${i%2?.16:.26}" transform="rotate(-22 ${n(x+a*k)} ${n(top+b*k)})"`)).join('')+(o.fr?[[-70,-20],[-30,-90],[30,-70],[74,-30],[10,0],[-50,30],[60,30]].map(([a,b])=>C(x+a*k,top+b*k,7*k,vol(o.fr))).join(''):'')+'</g>';return d};
const fernV=(x,y,s,c='#4FA054')=>T(x,y,s,[-62,-36,-12,14,40,64].map((a,i)=>`<g transform="rotate(${a})">${P('M0 0 Q-5 -22 0 -42 Q5 -22 0 0Z',i%2?c:lt(c,.16))+SL('M0 -3 V-36','#FFFFFF',.9,' opacity=".25"')}</g>`).join(''));
const poolV=(cx,cy,rx,ry,c1,c2,rim)=>E(cx,cy+4,rx+18,ry+14,dk(rim,.14))+E(cx,cy-1,rx+14,ry+10,rim)+E(cx,cy+3,rx,ry,LG('pl'+c1,[[0,c1],[1,c2]]))+P(`M${cx-rx*.9} ${n(cy-ry*.3)} Q${cx} ${n(cy-ry*1.06)} ${cx+rx*.9} ${n(cy-ry*.3)} Q${cx} ${n(cy-ry*.7)} ${cx-rx*.9} ${n(cy-ry*.3)}Z`,'#FFFFFF',' opacity=".28"')+[[-.55,.1,.2],[.15,.45,.26],[.55,-.05,.16],[-.2,-.35,.2],[-.35,.62,.18],[.42,.2,.12]].map(([a,b,w],i)=>`<g class="rd4tw" style="animation-delay:-${i*.6}s;animation-duration:4s">${SL(`M${n(cx+a*rx-w*rx/2)} ${n(cy+b*ry)} q${n(w*rx/4)} -6 ${n(w*rx/2)} 0 q${n(w*rx/4)} 6 ${n(w*rx/2)} 0`,'#FFFFFF',3,' opacity=".65"')}</g>`).join('');
const lilyV=(x,y,s,fl)=>T(x,y,s,E(0,2,28,9,'#2A6A9A',' opacity=".18"')+P('M0 0 L26 -5 A27 9 0 1 0 27 4Z',vol('#6CC46A'))+(fl?[-50,-25,0,25,50].map(a=>P('M0 0 Q-5 -9 0 -17 Q5 -9 0 0Z',a%50?'#FFB4D2':'#FF90BC',` transform="translate(-8 -2) rotate(${a})"`)).join('')+C(-8,-5,2.6,'#FFE08A'):''));
const reedV=(x,y,s)=>T(x,y,s,[[-12,-76,-6],[-3,-96,2],[8,-84,8],[17,-62,14],[-20,-54,-14]].map(([a,b,c],i)=>SL(`M${a*.4} 0 Q${a} ${b*.5} ${a+c*.4} ${b}`,i%2?'#5E9A48':'#74B456',4)+(i<3?R(a+c*.4-4,b-24,8,24,LG('cat',[[0,'#B07A4A'],[1,'#7E5232']],1,0),4):'')).join(''));
const bambooV=(x,y,h,k)=>{let d='';for(let i=0,b=0;b<h;i++,b+=38*k)d+=R(x-5.4*k,y-b-36*k,10.8*k,36*k,LG('bm',[[0,'#B4E07A'],[.5,'#86C452'],[1,'#5E9A3A']],1,0),4*k)+R(x-6.6*k,y-b-38*k,13.2*k,4*k,'#5E9A34',2*k);
 [[.35,1],[.55,-1],[.75,1],[.92,-1]].forEach(([q,z],i)=>{const b=y-h*q;d+=[0,26,52].map(a=>P(`M0 0 Q${z*16} -9 ${z*36} -2 Q${z*18} 5 0 0Z`,i%2?'#7FD05C':'#5DB446',` transform="translate(${n(x+z*5*k)} ${n(b)}) rotate(${z*(a-20)}) scale(${k})"`)).join('')});return d};
const signV=(x,y,k)=>{let ic='';try{ic=G.ZOO8.signIcon(k)}catch(e){}return `<g class="z8sign" data-hot="${k}">`+E(x,y+2,22,5,'#3A2A5A',' opacity=".16"')+R(x-6,y-108,12,110,LG('sg',[[0,'#D8A06A'],[1,'#96643A']],1,0),4)+SL(`M${x-2} ${y-96} V${y-12}`,'#FFFFFF',1.6,' opacity=".25"')+C(x,y-137,41,'#96643A')+C(x,y-140,41,LG('sg2',[[0,'#FFE9C4'],[1,'#EBC08A']]))+C(x,y-140,34,'#FFF9EC')+`<g transform="translate(${x} ${y-140})">${ic}</g>`+hi(x-20,y-168,8,3.4,.7,-30)+`</g>`};
const zooBG=()=>scene33(()=>{const W=5600,H=1000,HZ=430,r=rng(4421);let d=R(0,0,W,HZ+60,LG('zs',[[0,'#6CC2FA'],[.55,'#B4E2FF'],[1,'#F0FAFF']]));
 // 天空：太陽、雲
 d+=glow33(980,250,190,'#FFF6C8',.9)+C(980,250,46,RG('sun',[[0,'#FFF8D0'],[.6,'#FFDF78'],[1,'#FFC64A']]));
 for(let x=140;x<W;x+=430+r()*220)d+=`<g class="rd4dr" style="animation-delay:-${n(r()*40)}s">${cloud(x,236+r()*66,1.2+r()*.8)}</g>`;
 // 遠方：城市剪影、摩天輪、熱氣球、山
 d+=farTown(-20,W+20,HZ+6,2.5,59,'#C2D4F4')+farTown(-60,W+20,HZ+10,1.7,83,'#AFC6EE');
 [[1720,330,72],[4720,336,66]].forEach(([x,y,q])=>{d+=SL(`M${x-q*.55} ${HZ+6} L${x} ${y} L${x+q*.55} ${HZ+6}`,'#9AB0E0',6)+`<g class="a31xspin" style="animation-duration:70s;transform-box:fill-box;transform-origin:50% 50%">`+C(x,y,q,'none',' stroke="#9AB0E0" stroke-width="6"')+C(x,y,q*.7,'none',' stroke="#B4C6EE" stroke-width="3"')+Array.from({length:8},(_,i)=>{const a=i*45*D2R;return SL(`M${x} ${y} L${n(x+q*Math.cos(a))} ${n(y+q*Math.sin(a))}`,'#B4C6EE',3)+C(x+q*Math.cos(a),y+q*Math.sin(a),12,['#FF9FB8','#FFD98A','#9ADCC0','#C4B0FF'][i%4])}).join('')+'</g>'+C(x,y,9,'#FFFFFF')});
 [[2300,262,'#FF9FB8','#FFE6A0'],[3560,250,'#9ADCC0','#FFFFFF'],[5120,268,'#C4B0FF','#FFE6A0']].forEach(([x,y,a,b],i)=>d+=`<g class="rd4bob" style="animation-delay:-${i*2}s">${T(x,y,1.2,P('M-26 0 Q-26 -34 0 -34 Q26 -34 26 0 Q22 18 8 30 H-8 Q-22 18 -26 0Z',a)+P('M-9 30 Q-16 4 -9 -33 Q0 -36 9 -33 Q16 4 9 30Z',b)+hi(-14,-16,4,9,.5,16)+SL('M-7 30 L-5 40 M7 30 L5 40','#8A7A9A',1.4)+R(-6,40,12,9,'#C08A5A',2))}</g>`);
 d+=hills(W,HZ+20,3.2,'#A6D8B8',26,45);
 for(let x=-10,i=0;x<W+40;x+=74+r()*34,i++)d+=C(x,HZ+4,36+r()*16,vol(['#86CC7C','#74BE72','#98D688'][i%3]));
 d+=R(0,HZ-60,W,70,LG('hz',[[0,'#FFFFFF',0],[1,'#FFFFFF',.35]]));
 // 遊客走的步道：石板＋後面欄杆、花台（遊客腳底 y 474～488）
 d+=R(0,HZ+8,W,64,LG('wk',[[0,'#F6E8D4'],[1,'#E2CDAE']]));{let a='',b='';for(let x=-10,i=0;x<W;x+=58,i++){a+=`M${x} ${HZ+12}h52v16h-52z`;b+=`M${x+26} ${HZ+32}h54v22h-54z`}d+=P(a,'#FFFFFF',' opacity=".3"')+P(b,'#D8BE98',' opacity=".3"')}
 {let p='';for(let x=6;x<W;x+=30)p+=`M${x} ${HZ+14}v-32q4 -6 8 0v32z`;d+=R(0,HZ-10,W,6,'#FFFFFF',3)+R(0,HZ+3,W,5,'#F2E8F4',2)+P(p,LG('rl',[[0,'#FFFFFF'],[1,'#E2D8EC']]))}
 d+='<g class="z33ppl"></g>';   // 遊客放這裡：步道上、樹籬和大樹後面
 // 地面分區（交界柔和）
 const gy=HZ+68;d+=R(0,gy,W,H-gy,LG('g0',[[0,'#B4E88E'],[1,'#74BF62']]));
 d+=P(`M600 ${H} Q640 ${gy+90} 700 ${gy} H2470 Q2550 ${gy+40} 2560 ${gy+130} L2545 ${H}Z`,LG('g1',[[0,'#FBE8A8'],[1,'#E2BC6C']]))+P(`M3750 ${H} Q3770 ${gy+80} 3800 ${gy} H4300 Q4330 ${gy+80} 4320 ${H}Z`,LG('g2',[[0,'#F8D2A4'],[1,'#DE9C68']]))+P(`M4310 ${H} Q4316 ${gy+60} 4310 ${gy} H4890 Q4910 ${gy+70} 4890 ${H}Z`,LG('g3',[[0,'#94D47E'],[1,'#4F9E58']]))+P(`M4880 ${H} Q4896 ${gy+60} 4900 ${gy} H${W} V${H}Z`,LG('g4',[[0,'#FFFFFF'],[1,'#D8E8F8']]));
 // 地面的光斑、紋路
 [[380,900,190],[1120,820,260],[1760,900,280],[3480,880,200],[4040,920,190],[4680,900,190],[4960,820,90]].forEach(([x,y,w],i)=>d+=E(x,y,w,w*.2,'#FFFFFF',` opacity="${i===6?.5:.2}"`));
 {let a='';for(let i=0;i<130;i++){const x=690+r()*1810,y=gy+16+r()*(H-gy-24);a+=`M${n(x)} ${n(y)}q2 -10 -2 -16M${n(x+5)} ${n(y)}q0 -11 3 -18M${n(x+9)} ${n(y)}q3 -8 8 -11`}d+=SL(a,'#C89E48',2.4,' opacity=".6"')}
 {let a='';for(let i=0;i<46;i++){const x=3800+r()*500,y=gy+14+r()*(H-gy-24);a+=`M${n(x)} ${n(y)}q9 -4 20 0`}d+=SL(a,'#B87444',2.4,' opacity=".35"')}
 d+=meadow(10,600,gy+20,H-10,2.1,31,20,{c1:'#5AA850',c2:'#D8F8B0'})+meadow(2580,3250,gy+16,760,2.1,37,14,{c1:'#5AA850',c2:'#D8F8B0'})+meadow(3280,3740,gy+20,H-10,2.1,39,16,{c1:'#5AA850',c2:'#D8F8B0'})+meadow(4330,4880,gy+16,H-10,2,43,12,{c1:'#3E8448',c2:'#B8E89A',fl:['#FFFFFF','#FFE27A','#FFB4D2']});
 // 步道前的矮樹籬、花台（一段一段，站在樹籬後面看動物）
 for(let x=30,i=0;x<4890;x+=236,i++){if(x>3230&&x<3300)continue;d+=T(x,gy+10,1,R(0,-24,206,26,LG('hg',[[0,'#8AD47A'],[1,'#58A858']]),12)+Array.from({length:9},(_,k)=>C(12+k*23,-23,12,vol(k%2?'#7CC96C':'#8ED67C'))).join('')+[14,50,88,128,170].map((a,k)=>C(a,-24+(k%2)*8,4.4,['#FF8FB8','#FFFFFF','#FFD24D','#C49CFF'][(k+i)%4])+C(a,-24+(k%2)*8,1.6,'#FFF0B0')).join(''))}
 for(let x=150;x<W-100;x+=620)d+=lampV(x,HZ+40,1.5,false);
 // ── 猴子山 ──
 d+=bigTreeV(100,962,330,1.05,'#6CC46A',{fr:'#FFB84A'})+P('M92 470 Q150 436 238 440 Q246 447 238 454 Q160 452 104 494Z',LG('br',[[0,'#A87650'],[1,'#7E5436']]))+C(244,432,20,vol('#7ED078'))+C(262,440,14,vol('#6CC46A'));
 d+=SL('M78 470 Q66 560 72 636','#D8B484',5)+`<g class="rd4sw" style="transform-origin:50% 0%;animation-duration:4s">${C(72,664,30,'none',' stroke="#5A5478" stroke-width="14"')+C(72,664,30,'none',' stroke="#8A84A8" stroke-width="3" opacity=".7"')}</g>`;
 d+=rockV(335,562,200,330)+T(470,884,1,R(-6,-150,12,152,LG('po',[[0,'#D8A06A'],[1,'#96643A']],1,0),5)+R(-60,-112,120,10,'#C08A5A',5)+SL('M-50 -108 V-60 M50 -108 V-54','#D8B484',4)+E(-50,-52,15,6,'#FF9A7A')+E(50,-46,15,6,'#7EC6F0'))+bushV(560,700,1.6)+bushV(30,740,1.4,'#6CC46A');
 // ── 草原 ──
 [[760,522,1.5],[1500,516,1.2],[2300,520,1.6]].forEach(([x,y,s])=>d+=`<g opacity=".75">${acacia(x,y,s*1.3)}</g>`);
 d+=E(1310,816,150,19,'#3A2A5A',' opacity=".14"')+P('M1282 818 Q1296 780 1288 690 Q1280 600 1298 520 Q1256 452 1196 344 L1214 336 Q1276 432 1306 474 Q1352 424 1410 336 L1428 344 Q1370 440 1322 526 Q1312 610 1322 700 Q1326 780 1344 818 Q1312 808 1282 818Z',LG('ac',[[0,'#B88254'],[.6,'#94623C'],[1,'#74492C']],1,0));
 d+=`<g class="rd4sw" style="animation-duration:10s">`+[[1310,336,236,44,'#58A452'],[1190,318,130,34,'#6CB85E'],[1440,314,128,34,'#66B05A'],[1290,296,190,40,'#84CC70'],[1350,274,130,28,'#A0DC86']].map(([x,y,a,b,c])=>E(x,y,a,b,vol(c))).join('')+[[1230,282],[1330,264],[1430,300],[1160,312]].map(([x,y])=>E(x,y,26,6,'#FFFFFF',' opacity=".28"')).join('')+'</g>';
 d+=rockV(2165,604,170,290,{c:['#E4C49A','#B08A62'],moss:'#C8C06A'})+rockV(1470,560,90,40,{c:['#E4C49A','#B08A62'],moss:0})+T(1980,560,1,P('M-34 0 Q-30 -60 -12 -84 Q0 -100 12 -80 Q30 -56 34 0Z',vol('#D89A5E'))+SL('M-14 -40 q4 -10 2 -20 M10 -30 q6 -10 2 -24','#B0743E',3,' opacity=".5"'));
 d+=[[720,640],[860,980],[1240,960],[1760,980],[2060,660],[2290,760],[2480,880]].map(([x,y],i)=>T(x,y,1.7+i%3*.2,grassy(0,0,1.6,'#D8B050')+grassy(12,2,1.2,'#E8C870'))).join('')+poolV(2466,606,58,17,'#A8E0F4','#5CB4DC','#E8CC90');
 // ── 水池 ──
 d+=[[2600,520,1.5],[3180,520,1.6]].map(([x,y,s],i)=>treeV(x,y+20,s*1.3,i?'#6CC46A':'#7ED078')).join('');
 d+=T(2890,640,1,P('M-150 30 Q-150 -24 -96 -30 Q-80 -72 -30 -58 Q0 -90 36 -60 Q86 -76 98 -28 Q150 -22 152 30Z',vol('#C4B8AE'))+P('M-26 -56 Q0 -70 26 -56 L34 132 H-34Z',LG('wf',[[0,'#E4F8FF'],[1,'#8ED4F2']]))+`<g class="rd4tw" style="animation-duration:2s">${SL('M-14 -44 V110 M2 -50 V120 M16 -44 V108','#FFFFFF',4,' opacity=".75"')}</g>`+C(-86,-22,14,vol('#8ED27A'))+C(96,-18,15,vol('#7CC868')));
 d+=poolV(2890,874,372,120,'#8EE0F4','#3E9FD2','#9AD8A4')+[[2590,868,1.1,1],[3204,934,1,0],[2836,800,1,1],[2990,968,.9,0],[2700,958,.8,1]].map(([x,y,s,q])=>lilyV(x,y,s*1.1,q)).join('')+rockV(3060,792,110,40,{moss:0});
 d+=reedV(2516,880,1)+reedV(2552,900,.8)+reedV(3262,884,1.05)+reedV(3238,914,.8)+E(2890,762,64,10,'#FFFFFF',' opacity=".5"');
 // ── 竹林 ──
 for(let x=3292,i=0;x<3800;x+=32+r()*22,i++)d+=`<g opacity="${(.7+r()*.3).toFixed(2)}">${bambooV(x,HZ+96+r()*70,250+r()*130,1+r()*.2)}</g>`;
 d+=bigTreeV(3690,782,372,.95,'#6CC46A',{cc:[[-62,-12,56],[74,-20,58],[10,-58,72],[60,-70,50],[-40,-62,52]]})+P('M3690 446 Q3630 440 3552 449 Q3546 456 3553 463 Q3634 462 3688 478Z',LG('br',[[0,'#A87650'],[1,'#7E5436']]))+C(3546,440,18,vol('#7ED078'))+C(3530,452,12,vol('#6CC46A'));
 d+=T(3390,800,1,E(0,2,86,10,'#3A2A5A',' opacity=".14"')+[-70,70].map(a=>R(a-7,-86,14,88,LG('po',[[0,'#D8A06A'],[1,'#96643A']],1,0),6)).join('')+R(-86,-92,172,13,LG('pl0',[[0,'#EDBB86'],[1,'#B87C4E']]),6)+R(-78,-44,156,10,'#C08A5A',5))+bushV(3760,900,1.5)+rockV(3330,690,60,26,{moss:0});
 // ── 澳洲區 ──
 d+=E(4042,824,124,15,'#3A2A5A',' opacity=".15"')+P('M4018 824 Q4030 760 4026 640 Q4022 470 4032 330 H4056 Q4058 470 4056 640 Q4056 760 4070 824 Q4044 814 4018 824Z',LG('eu',[[0,'#FFF6E6'],[.6,'#E6D6BE'],[1,'#C2AC90']],1,0))+SL('M4034 420 q8 12 2 30 M4046 560 q-8 14 0 34 M4034 690 q8 12 4 32 M4050 760 q-6 8 -4 22','#C89A78',4,' opacity=".55"');
 d+=P('M4032 440 Q3980 408 3904 412 Q3898 419 3905 426 Q3974 424 4032 470Z',LG('eb',[[0,'#F2E4CE'],[1,'#CDB898']]))+P('M4052 536 Q4110 500 4194 498 Q4201 505 4194 512 Q4114 518 4054 566Z',LG('eb',[[0,'#F2E4CE'],[1,'#CDB898']]));
 d+=`<g class="rd4sw" style="animation-duration:9s">`+[[4044,270,92,60],[3956,322,62,42],[4134,322,66,44],[3884,398,32,24],[4212,476,30,22],[4000,240,60,40],[4090,236,62,40]].map(([x,y,a,b],i)=>E(x,y,a,b,vol(i%2?'#8CC8A4':'#A2D6B6'))).join('')+[[4010,226],[4100,250],[3950,306],[4150,304]].map(([x,y])=>E(x,y,18,5,'#FFFFFF',' opacity=".35"')).join('')+'</g>';
 d+=rockV(4250,620,76,34,{c:['#F0A878','#C0714A'],moss:0})+[[3830,700],[3990,960],[4110,700],[4290,960]].map(([x,y])=>grassy(x,y,2.6,'#C8984E')).join('')+[[3840,560],[4270,570]].map(([x,y])=>bushV(x,y,1.2,'#8CC090',['#FF9A7A','#FFE27A','#FFFFFF'])).join('');
 // ── 台灣森林 ──
 [[4370,540,1.7],[4470,532,1.4],[4720,536,1.6],[4840,544,1.8]].forEach(([x,y,s],i)=>d+=`<g opacity=".8">${treeV(x,y,s,['#5CAE62','#4F9E58'][i%2])}</g>`);
 d+=bigTreeV(4560,832,318,1.25,'#54A85A')+[[4330,830],[4430,880],[4700,870],[4860,840],[4350,994],[4480,1000],[4640,1002],[4760,1000],[4880,996]].map(([x,y],i)=>fernV(x,y,1+i%3*.2,i%2?'#4FA054':'#5DB25C')).join('')+T(4740,760,1,E(0,2,56,8,'#3A2A5A',' opacity=".16"')+R(-52,-26,104,28,LG('lg',[[0,'#B07E54'],[1,'#7E5436']]),13)+E(50,-12,9,14,'#E8C496')+E(50,-12,5,8,'none',' stroke="#B07E54" stroke-width="1.6"')+[[-26,-28],[-10,-31],[12,-28]].map(([a,b],i)=>R(a-2,b-2,4,8,'#FFF4E4',2)+P(`M${a-8} ${b} Q${a} ${b-12} ${a+8} ${b}Z`,i%2?'#FFB84A':'#F0806E')).join(''));
 // ── 北極熊、企鵝 ──
 d+=P('M4906 720 Q4912 640 4950 622 Q4964 552 5030 570 Q5060 508 5110 548 Q5160 540 5176 612 Q5196 650 5190 722 Q5040 734 4906 720Z',LG('ic',[[0,'#FFFFFF'],[1,'#B4DAF4']]))+P('M4950 622 Q4990 640 5010 720 H4906 Q4912 640 4950 622Z M5110 548 Q5120 620 5104 722 H5190 Q5196 650 5176 612 Q5160 540 5110 548Z','#9ACBEE',' opacity=".4"')+SL('M4984 612 l16 34 M5060 580 l-8 40 M5140 600 l10 40','#FFFFFF',5,' opacity=".9"');
 d+=poolV(5085,924,112,62,'#B4EAFA','#58AEE0','#EAF6FF')+[[5140,900,.8],[5030,950,.7]].map(([x,y,s])=>T(x,y,s,P('M-26 0 L-18 -12 H16 L26 0 Q0 8 -26 0Z','#FFFFFF')+P('M-26 0 Q0 8 26 0 L20 8 Q0 14 -20 8Z','#A8D4F0'))).join('');
 d+=R(5192,HZ+30,16,H,LG('dv',[[0,'#FFFFFF'],[1,'#C4DCF2']],1,0),6);
 d+=P(`M5222 ${H-78} L5232 646 Q5242 612 5276 614 L5412 614 Q5434 620 5430 652 L5446 ${H-78} Q5334 ${H-62} 5222 ${H-78}Z`,LG('ic2',[[0,'#FFFFFF'],[.4,'#DDF0FC'],[1,'#94C8EC']]))+P(`M5380 616 L5412 614 Q5434 620 5430 652 L5446 ${H-78} H5392 Q5404 760 5380 616Z`,'#7EBCE6',' opacity=".35"')+P('M5236 634 Q5250 612 5276 613 H5412 Q5432 618 5430 636 Q5400 644 5380 634 Q5350 648 5320 634 Q5280 648 5236 634Z','#FFFFFF')+SL('M5262 680 l16 60 M5310 690 l-10 70 M5352 700 l12 60','#FFFFFF',5,' opacity=".85"');
 d+=poolV(5480,942,106,56,'#B4EAFA','#58AEE0','#EAF6FF')+Array.from({length:26},(_,i)=>`<g class="rd4tw" style="animation-delay:-${(i*.3%3).toFixed(1)}s">${P(star5(4920+r()*660,HZ+110+r()*440,4+r()*4),'#FFFFFF')}</g>`).join('');
 // 分區之間的樹叢
 [660,2520,3260,3800,4300,4900].forEach((x,i)=>{d+=i>4?T(x,HZ+104,1.9,C(-16,-9,14,vol('#F4FAFF'))+C(16,-9,13,vol('#EAF4FF'))+C(0,-15,17,vol('#FFFFFF'))):bushV(x,HZ+108,2.2,['#6CC46A','#7ED078'][i%2])});
 d+=signV(46,820,'flash')+signV(620,800,'feed');
 return d});
// 遊客：圓潤全身、有眼睛有嘴巴；大人是大人比例（MK adult）。n 固定同一個人；回傳 100×100 的內容（腳底 y≈94）
const visitor=k=>{const r=rng(k*97+13);for(let i=0;i<3;i++)r();const ad=k%3!==1,girl=r()<.5,cl=['#FF8FAB','#6CB8F0','#FFC24D','#7ED08A','#B89CF6','#FF9A6A','#5CC4B4'][(k*5+2)%7];const hs=girl?['pony','twin','bob'][k%3]:['boy','boy2'][k%2];
 const hat=k%4===0?P('M32 24 Q50 14 68 24 Q50 29 32 24Z','#FFF0C0')+P('M38 22 Q39 8 50 8 Q61 8 62 22 Q50 26 38 22Z','#FFF6D8')+SL('M38.4 20.4 Q50 24.6 61.6 20.4',cl,2.6):k%4===2?P('M36 24 Q36 10 50 10 Q64 10 64 24 Q50 20 36 24Z','#6C8CE0')+P('M60 22 Q72 20 74 26 Q66 27 58 25Z','#4F6CC4'):'';
 const camera=R(41,69,18,12,'#5A6494',3)+R(46,66.4,8,4,'#5A6494',1.4)+C(50,75,4.4,'#DDEEFF')+C(50,75,2.4,'#5A8AD8')+C(56.4,71.6,1.2,'#FFD84D')+SL('M42 70 Q38 58 42 50 M58 70 Q62 58 58 50','#7E8AC0',1.4);
 const pose=k%5===0?'wave':k%5===3?'hold':'stand';const o={pose,adult:ad,cl,hairS:hs,pants:['#5A6AA8','#7A6A9A','#4F8A8A'][k%3],headX:hat,item:k%2?T(0,0,1,P('M-4 0 L0 12 L4 0Z','#E8B070')+C(0,-3,5,'#FFB8D2')+C(0,-9,4,'#FFF2D8')):undefined};if(girl)o.skirt=['#FF9FC0','#8FC8F4','#FFD27A'][k%3];
 let s=MK('human',o);if(ad&&pose==='stand')s+=camera;if(!ad&&k%2)s+=SL('M68 78 Q74 50 70 22','#FFFFFF',1.4)+E(70,10,10,12.4,vol(['#FF7A9A','#FFD24D','#6CC4F4'][k%3]))+hi(66,5,2.6,3.6,.7,20)+P('M68 22 h4 l-2 -3z',['#FF7A9A','#FFD24D','#6CC4F4'][k%3]);return s};

/* ---- b4_bike：腳踏車小路的公園地圖（河濱公園）。車道、馬路、斑馬線、虛線是遊戲原本畫的（安全教學，位置和樣子不動），這裡只換草地、河、每一塊草地上的東西和邊邊 ----
 *   bikeGround：畫在「橫的」座標（直放時遊戲整組轉），取代原本的草地＋河；bikeDeco：直立的東西，座標已經換算好 */
const BKP={sun:{gr:['#BDEB98','#8FD47C'],st:'#D2F4B0',wa:['#8EDCFA','#4FA8E8'],bank:'#F2E2C0',tr:['#6CC46A','#84D272','#5AB868'],lit:0,ed:'#6FB862'},rain:{gr:['#A6D49C','#74B482'],st:'#B8DEB0',wa:['#A8C4E4','#6C92C8'],bank:'#D6D0D0',tr:['#5FB070','#72BC7A','#4F9E68'],lit:1,ed:'#5E9E72'},dusk:{gr:['#D2DA8C','#9CB868'],st:'#E2E2A0',wa:['#FFC4A0','#D08AA8'],bank:'#F4D6B0',tr:['#8DB45A','#A8BE62','#76A658'],lit:1,ed:'#8CA456'}};
const bikeGround=(VW,o)=>{const K=BKP[o.kind]||BKP.sun,k0=o.kind||'sun';let d=R(-610,-400,VW+1220,392,K.gr[0])+R(-610,506,VW+1220,400,K.wa[1])+R(-610,-10,VW+1220,520,LG('bg'+k0,[[0,K.gr[0]],[1,K.gr[1]]]));
 // 割過的草（一條深一條淺）、光斑
 let p='';for(let x=-60-52*11;x<VW+600;x+=52)p+=`M${x} -10h26l-40 480h-26z`;d+=P(p,K.st,' opacity=".34"');
 const r=rng(o.seed||5);d+=Array.from({length:9},()=>E(r()*VW,r()*430,50+r()*60,16+r()*18,'#FFFFFF',' opacity=".12"')).join('');
 // 河：步道、河岸、河水、波光
 const wv=(y,a)=>{let q=`M-610 ${y}`;for(let x=-610;x<VW+600;x+=100)q+=` q25 ${-a} 50 0 t50 0`;return q};
 d+=P(wv(441,5)+` V510 H-610Z`,K.bank)+P(wv(447,5)+` V510 H-610Z`,dk(K.bank,.14))+P(wv(451,5)+` V510 H-610Z`,LG('bw'+k0,[[0,K.wa[0]],[1,K.wa[1]]]))+SL(wv(453.4,5),'#FFFFFF',2.4,' opacity=".75"');
 for(let i=0;i<Math.round(VW/70);i++){const x=20+i*70+r()*30,y=466+r()*26;d+=`<g class="rd4tw" style="animation-delay:-${n(r()*4)}s;animation-duration:4s">${SL(`M${n(x)} ${n(y)} q8 -4 16 0 q8 4 16 0`,'#FFFFFF',2.4,' opacity=".7"')}</g>`}
 return d};
// 馬路過河的橋：欄杆（畫在馬路上面、車道下面）
const bikeBridge=(x0,x1)=>[[x0-8],[x1+1]].map(([x])=>R(x,440,7,70,LG('bb',[[0,'#FFFFFF'],[1,'#C8C0DC']],1,0),2)+[440,462,484].map(y=>R(x-1.6,y,10.2,9,'#B8AED0',2.4)+R(x-.6,y+.6,8,3,'#FFFFFF',1.4,' opacity=".7"')).join('')).join('');
const duckV=(x,y,s,c='#FFFFFF',dl=0)=>`<g class="a31xswim" style="animation-delay:-${dl}s;animation-duration:9s">${T(x,y,s,E(0,2,15,2.6,'#FFFFFF',' opacity=".5"')+P('M-13 -2 Q-15 -10 -9 -7 Q-2 -11 6 -7 Q12 -5 11 0 Q6 4 -3 3 Q-11 3 -13 -2Z',vol(c))+C(9,-12,5.2,vol(c))+P('M13 -13 l6 2 l-6 2z','#FFA03A')+C(10.6,-13.2,1,'#2A1E36')+cheek(8,-10,1.4,.6)+P('M-7 -4 Q-1 -8 3 -3 Q-2 0 -7 -4Z',dk(c,.08)))}</g>`;
const picnicV=(x,y,s)=>T(x,y,s,P('M-36 2 L-22 -20 H24 L38 2Z','#FF8FA8')+P('M-29 -9 H31 L38 2 H-36Z M-8 -20 L-16 2 H4 L6 -20Z','#FFFFFF',' opacity=".45"')+E(-10,-9,7,2.6,'#FFFFFF')+C(-12,-11,2.2,'#FF6A5A')+C(-8,-11,2.2,'#FFCB4D')+R(8,-22,17,12,LG('pk',[[0,'#E8B878'],[1,'#B8804A']]),3)+SL('M10 -22 Q16.5 -33 23 -22','#B8804A',2)+P('M9 -22 q8 -5 15 0z','#FFFFFF')+C(0,-4,2.8,'#FFA040'));
const gazeboV=(x,y,s)=>T(x,y,s,E(0,2,38,6,'#3A2A5A',' opacity=".16"')+P('M-34 0 L-28 -8 H28 L34 0Z','#F2E6D4')+[-25,-9,9,25].map(a=>R(a-2,-42,4,36,LG('gz',[[0,'#FFFFFF'],[1,'#D8CCE4']],1,0),1.4)).join('')+R(-27,-20,16,3,'#FFFFFF',1)+R(11,-20,16,3,'#FFFFFF',1)+P('M-38 -40 Q0 -84 38 -40 Q0 -47 -38 -40Z',LG('gr',[[0,'#FFA6B8'],[1,'#E8688E']]))+SL('M0 -70 Q-20 -56 -22 -42 M0 -70 Q20 -56 22 -42 M0 -70 V-44','#FFFFFF',1.6,' opacity=".5"')+C(0,-72,3.4,'#FFD84D'));
const fountV=(x,y,s)=>T(x,y,s,E(0,2,36,7,'#3A2A5A',' opacity=".14"')+P('M-34 -10 H34 Q32 4 0 5 Q-32 4 -34 -10Z',LG('ft',[[0,'#F4F0FA'],[1,'#C4BCD8']]))+E(0,-10,34,8,'#FFFFFF')+E(0,-10,30,6.4,LG('fw',[[0,'#A8E4FA'],[1,'#5CB4E8']]))+R(-3.4,-34,6.8,24,LG('ft2',[[0,'#FFFFFF'],[1,'#CFC6E0']],1,0),2)+E(0,-34,14,4,'#FFFFFF')+E(0,-34.6,11.6,2.8,'#8ED4F6')+`<g class="rd4tw" style="animation-duration:1.8s">${SL('M0 -38 Q-9 -56 -15 -36 M0 -38 Q9 -56 15 -36 M0 -38 V-54 M-12 -33 Q-20 -28 -22 -13 M12 -33 Q20 -28 22 -13','#DDF6FF',2.6,' opacity=".95"')}</g>`);
const pondV=(x,y,s)=>T(x,y,s,E(0,-6,44,17,'#F2E2C0')+E(0,-6,39,14,LG('pd',[[0,'#A8E6FA'],[1,'#58B4E8']]))+P('M-32 -12 Q0 -24 32 -12 Q0 -17 -32 -12Z','#FFFFFF',' opacity=".5"'))+duckV(x-10*s,y-6*s,s*.82,'#FFFFFF',1)+duckV(x+17*s,y-1*s,s*.5,'#FFE27A',2)+T(x,y,s,E(27,-2,7,2.6,'#6CC46A')+C(27,-4,2.4,'#FF9FC8')+E(-29,-13,6,2.2,'#6CC46A'));
const flowerBedV=(x,y,s)=>T(x,y,s,E(0,1,42,7,'#3A2A5A',' opacity=".12"')+E(0,-5,40,11,'#C8925E')+E(0,-6,37,9,'#7A5638')+[['#FF8FB8',-26,-6],['#FFD24D',-15,-11],['#FF8FB8',-5,-5],['#C49CFF',6,-11],['#FFFFFF',16,-5],['#FF9A7A',26,-9],['#C49CFF',-17,-2],['#FFD24D',4,-1],['#FF8FB8',22,-1]].map(([c,a,b])=>flw(a,b,1.25,c,9)).join(''));
const swingV=(x,y,s)=>T(x,y,s,E(0,1,38,4.4,'#3A2A5A',' opacity=".14"')+SL('M-34 0 L-27 -54 L-20 0 M20 0 L27 -54 L34 0','#6C8CE0',3.6)+R(-30,-57,60,5,'#4F6CC4',2.4)+`<g class="a31xhang" style="transform-box:view-box;transform-origin:-9px -53px;animation-duration:3s">${SL('M-15 -53 V-17 M-3 -53 V-17','#C8C0DC',1.5)+R(-18,-18,18,4.4,'#FF8A80',2)}</g><g class="a31xhang" style="transform-box:view-box;transform-origin:11px -53px;animation-duration:3.4s;animation-delay:-1.4s">${SL('M5 -53 V-19 M17 -53 V-19','#C8C0DC',1.5)+R(2,-20,18,4.4,'#FFD24D',2)}</g>`);
const slideV=(x,y,s)=>T(x,y,s*.62,slide(-10,0,1));
// blocks：每一塊草地 {x,y,w,h}（畫面座標，中心點）；edge：畫布 {W,H,port}
const bikeDeco=(o)=>{const K=BKP[o.kind]||BKP.sun,r=rng(o.seed||9);let d='';const it=[];
 const L=['tree','flower','pond','picnic','tree2','gaze','bench','fount','swing','slide','tree','flower'];let q=o.first||0;
 o.blocks.forEach((b,i)=>{const s=Math.max(.5,Math.min(1.35,b.w/118,b.h/72)),k=L[(q+i)%L.length],y=b.y+b.h*.36,x=b.x,t=s*.86;const put=(yy,f)=>it.push([yy,f]);const cx=b.w/2-14*s;
  if(k==='tree'){put(y,()=>treeV(x-24*s,y-4*s,t*.86,K.tr[i%3],{fr:i%2?'#FF8A7A':0}));put(y+2,()=>treeV(x+20*s,y,t*.7,K.tr[(i+1)%3])+bushV(x+cx*.72,y+3*s,t*.4,K.tr[(i+2)%3]))}
  else if(k==='tree2'){put(y,()=>treeV(x+18*s,y-3*s,t*.9,K.tr[(i+1)%3])+benchV(x-20*s,y+2*s,t*.62)+flw(x-cx*.85,y+4*s,t*1.1,'#FF8FB8')+flw(x-cx*.7,y+6*s,t*.9,'#FFD24D'))}
  else if(k==='flower')put(y,()=>flowerBedV(x,y+1*s,t*1.12));
  else if(k==='pond')put(y,()=>pondV(x,y,t*1.05)+reedsS(x+36*s,y-6*s,t*.4));
  else if(k==='picnic')put(y,()=>treeV(x+30*s,y-8*s,t*.74,K.tr[i%3])+picnicV(x-10*s,y+3*s,t*.98));
  else if(k==='gaze')put(y,()=>gazeboV(x,y+2*s,t*.86)+bushV(x-cx*.82,y+4*s,t*.42,K.tr[i%3])+bushV(x+cx*.82,y+4*s,t*.42,K.tr[(i+1)%3]));
  else if(k==='bench')put(y,()=>lampV(x-cx*.7,y,t*.62,K.lit)+benchV(x+4*s,y+1*s,t*.86)+bushV(x+cx*.78,y+3*s,t*.42,K.tr[i%3]));
  else if(k==='fount')put(y,()=>fountV(x,y+2*s,t*1.02)+flw(x-cx*.85,y+4*s,t*1.1,'#FFFFFF')+flw(x+cx*.85,y+4*s,t*1.1,'#FF8FB8'));
  else if(k==='swing')put(y,()=>swingV(x,y+3*s,t));
  else put(y,()=>slideV(x,y+3*s,t))});
 // 邊邊：上面一排樹、左右兩邊的樹叢和花（不碰到車道）
 (o.rim||[]).forEach(([x,y,s,k],i)=>it.push([y,()=>k==='b'?bushV(x,y,s,K.tr[i%3]):k==='f'?flw(x,y,s,['#FF8FB8','#FFD24D','#FFFFFF','#C49CFF'][i%4]):k==='l'?lampV(x,y,s,K.lit):treeV(x,y,s,K.tr[i%3])]));
 (o.water||[]).forEach(([x,y,s,k],i)=>it.push([y,()=>k==='boat'?sailV(x,y,s,['#FF9AB8','#FFE27A'][i%2]):k==='lily'?lilyV(x,y,s,1):duckV(x,y,s,i%2?'#FFE27A':'#FFFFFF',i)]));
 it.sort((a,b)=>a[0]-b[0]).forEach(z=>d+=z[1]());return d};
const reedsS=(x,y,s)=>reedV(x,y,s);
const sailV=(x,y,s,c)=>`<g class="a31xswim" style="animation-duration:12s">${T(x,y,s,E(0,6,24,3,'#FFFFFF',' opacity=".5"')+P('M-20 -2 H20 Q16 8 0 8 Q-16 8 -20 -2Z',LG('sb1',[[0,'#D89A5E'],[1,'#A06A3C']]))+R(-1,-34,2,32,'#8A5E3E')+P('M2 -33 Q18 -20 17 -5 H2Z',c)+P('M-2 -28 Q-13 -16 -13 -5 H-2Z','#FFFFFF')+P('M0 -36 l9 3 l-9 3z','#FF6F96'))}</g>`;

/* ---- b5_river：河濱自行車道（A32「兜風」），1600×500，左右無縫；far（天空、山、對岸、大橋）／mid（河面、草坡、樹、長椅、路燈）／near（車道、前面草地） ---- */
const RVP={day:{sky:['#5CB8F8','#A8DEFF','#F2FBFF'],m1:'#B0CCEE',m2:'#A4D8C4',far:'#BCD6F0',bank:['#A8E08C','#7CC878'],wa:['#A4E4FA','#5CB8EC','#3E9CDC'],gr:['#B4EA8C','#6CC468'],lane:['#F6BE96','#E89E76'],tr:['#6CC46A','#84D272','#5AB868'],cl:'#FFFFFF',lit:0,sun:1},
 rain:{sky:['#8CA6CE','#B8CCE4','#E2EAF4'],m1:'#A2B4D0',m2:'#94B8B4',far:'#AEBED6',bank:['#94C890','#6CA880'],wa:['#C0D4EA','#8CA8D0','#6C8CC0'],gr:['#A4D498','#64AC78'],lane:['#E0B09C','#C08E80'],tr:['#5FB070','#72BC7A','#4F9E68'],cl:'#D4DEEC',lit:1,rain:1},
 dusk:{sky:['#EE7C9C','#FFB08C','#FFE8B8'],m1:'#C49AC4',m2:'#B8A6A0',far:'#D8A2C0',bank:['#C4C47C','#94AC68'],wa:['#FFD8A8','#F2A09C','#B87CA8'],gr:['#CCD47C','#8CB05C'],lane:['#F4B48E','#D88E70'],tr:['#8DB45A','#A8BE62','#76A658'],cl:'#FFE2D0',lit:1,sun:2}};
const RW=1600;
// 左右接得起來：靠邊的東西在另一邊再畫一次
const wr33=(x,h,f)=>f(x)+(x<h?f(x+RW):'')+(x>RW-h?f(x-RW):'');
const wave33=(base,A,bot,c,x='')=>{let d='';for(let i=0;i<=80;i++){const t=i/80*Math.PI*2;let y=base;A.forEach(([a,k,p])=>y+=a*Math.sin(k*t+p));d+=(i?'L':'M')+n(i*20)+' '+n(y)}return P(d+`V${bot}H0Z`,c,x)};
const WY=[[4,2,.4],[2.4,5,1.2]];   // 草坡上緣
const slopeY=x=>{let y=352;const t=x/RW*Math.PI*2;WY.forEach(([a,k,p])=>y+=a*Math.sin(k*t+p));return y};
const riverBG=(layer,kind)=>{const K=RVP[kind]||RVP.day,k=RVP[kind]?kind:'day';const R0=o=>o;void R0;
 if(layer==='far')return scene33(()=>{let d=R(0,0,RW,500,LG('rs'+k,[[0,K.sky[0]],[.3,K.sky[1]],[.52,K.sky[2]],[1,K.wa[1]]]));
  if(K.sun===1)d+=glow33(1230,92,120,'#FFF3B0',.8)+C(1230,92,34,vol('#FFDA5C'));if(K.sun===2)d+=glow33(860,196,190,'#FFF0B8',.9)+C(860,200,46,LG('su'+k,[[0,'#FFF6C8'],[1,'#FFC46C']]));
  d+=wave33(196,[[30,2,.6],[16,5,2.1],[9,9,.7]],300,LG('m1'+k,[[0,K.m1],[1,lt(K.m1,.3)]]))+wave33(222,[[14,3,1.4],[8,7,.3]],300,LG('m2'+k,[[0,lt(K.m2,.15)],[1,K.m2]]));
  [[120,70,1],[420,46,.72],[720,86,.9],[1010,52,.7],[1420,64,.86],[1560,112,.6]].forEach(([x,y,s])=>d+=wr33(x,100,q=>cloud(q,y,s,K.cl,.95)));
  d+=farTown(30,560,246,.8,91,K.far,K.lit)+farTown(1010,1570,246,.8,97,K.far,K.lit);
  // 對岸的樹和小房子
  d+=wave33(250,[[3,4,.2]],300,LG('bk'+k,[[0,K.bank[0]],[1,K.bank[1]]]));
  for(let i=0;i<20;i++){const x=20+i*80+(i*37%30),s=.42+(i*7%5)*.04;d+=wr33(x,40,q=>i%4===3?pineV(q,258,s*1.1,dk(K.tr[i%3],.06)):treeV(q,258,s,K.tr[i%3]))}
  [[236,0],[340,3],[1130,2],[1290,1],[1460,4]].forEach(([x,h],i)=>{const q=HC33[h];d+=houseD(x,258,.5,{c:q[0],r:q[1],door:q[2],lit:K.lit,gable:i%2})});
  d+=R(0,256,RW,7,LG('dk'+k,[[0,'#F6EEDC'],[1,'#D8CCB8']]))+R(0,262,RW,240,LG('w0'+k,[[0,K.wa[0]],[.35,K.wa[1]],[1,K.wa[2]]]));
  // 大橋：兩個拱、橋墩、吊索、小車
  const bx=600,bw=380,by=236,a1='#FFFFFF',a2=k==='rain'?'#B4BEDA':k==='dusk'?'#F4C0C8':'#C6D4EE';
  [0,1].forEach(j=>{const x=bx+j*bw/2,w=bw/2;let c='';for(let i=1;i<9;i++){const t=i/9,yy=by-4*66*t*(1-t);c+=`M${n(x+w*t)} ${n(yy)}V${by}`}d+=SL(c,a1,1.6,' opacity=".85"')+SL(`M${x} ${by}Q${x+w/2} ${by-132} ${x+w} ${by}`,dk(a2,.12),8)+SL(`M${x} ${by}Q${x+w/2} ${by-132} ${x+w} ${by}`,a1,4.4)});
  d+=[0,1,2].map(j=>{const x=bx+j*bw/2;return R(x-7,by,14,44,LG('pr'+k,[[0,a1],[1,a2]],1,0),2)+E(x,by+45,13,3,'#FFFFFF',' opacity=".55"')}).join('')+R(bx-60,by-4,bw+120,10,LG('dc'+k,[[0,a1],[1,a2]]),4)+SL(`M${bx-56} ${by-9}H${bx+bw+56}`,a2,1.6)+[[bx+70,'#FF8F9C'],[bx+240,'#FFD75A'],[bx+330,'#7CC4FF']].map(([x,c])=>P(`M${x-11} ${by-4}V${by-9}Q${x-9} ${by-10} ${x-6} ${by-10}L${x-3} ${by-15}H${x+4}L${x+7} ${by-10}Q${x+11} ${by-10} ${x+11} ${by-4}Z`,c)+R(x-2,by-13.6,5,3.4,'#EAF8FF',1)).join('');
  return d});
 if(layer==='mid')return scene33(()=>{let d='';
  // 河面：一條一條亮亮的水光，天上的顏色映在水裡
  const r=rng(k.length*31+7);let a='',b='';for(let i=0;i<64;i++){const y=272+Math.pow(r(),.8)*66,x=r()*RW,w=16+(y-262)*.7*(.6+r());const s=`M${n(x)} ${n(y)}q${n(w/2)} ${n(-2.4)} ${n(w)} 0`;const s2=x+w>RW?`M${n(x-RW)} ${n(y)}q${n(w/2)} ${n(-2.4)} ${n(w)} 0`:'';if(i%3)a+=s+s2;else b+=s+s2}
  d+=SL(a,'#FFFFFF',1.8,' opacity=".5"')+SL(b,lt(K.wa[0],.3),3,' opacity=".6"');
  if(K.sun===2)d+=Array.from({length:7},(_,i)=>E(860+(i%2?8:-6),272+i*10,40-i*3,2.6,'#FFF3C8',' opacity=".75"')).join('');
  d+=sailV(698,306,.86,'#FF9AB8')+sailV(1180,292,.7,'#FFE27A')+duckV(520,322,.9,'#FFFFFF',1)+duckV(556,330,.6,'#FFE27A',2)+duckV(1390,326,.86,'#FFFFFF',3)+duckV(1124,322,.7,'#FFE27A',4);
  if(K.rain)d+=[[90,300],[410,322],[700,296],[840,330],[1060,304],[1290,312],[1520,328]].map(([x,y],i)=>`<g class="i33rip" style="animation-delay:-${(i*.4).toFixed(1)}s"><ellipse cx="${x}" cy="${y}" rx="13" ry="3.6" fill="none" stroke="#FFFFFF" stroke-width="1.8" opacity=".85"/></g>`).join('');
  // 岸邊的石頭、蘆葦、草坡
  d+=wave33(350,WY.map(([q,w,p])=>[q,w,p]),420,LG('gs'+k,[[0,K.gr[0]],[1,K.gr[1]]]));
  let e='';for(let i=0;i<=80;i++){const x=i*20;e+=(i?'L':'M')+x+' '+n(slopeY(x)-2)}d+=SL(e,lt(K.gr[0],.45),4,' opacity=".9"');
  for(let i=0;i<22;i++){const x=30+i*73+(i*29%22),y=slopeY(x)+3;d+=wr33(x,20,q=>E(q,y,8+i%3*2,4.6,vol(i%2?'#D8D2DE':'#C6C0D0')))}
  [150,480,900,1260,1575].forEach((x,i)=>d+=wr33(x,40,q=>reedsS(q,slopeY(x)+4,.62+i%2*.1)));
  d+=meadow(0,RW,364,392,1.1,51,26,{c1:dk(K.gr[1],.06),c2:lt(K.gr[0],.35)});
  // 樹、長椅、路燈、小東西
  const T1=[[60,384,1.5,0],[210,376,1.1,1],[410,386,1.6,2],[640,378,1.24,0],[840,386,1.56,1],[1066,378,1.16,2],[1236,386,1.6,0],[1490,380,1.3,1]];
  const I=[];T1.forEach(([x,y,s,c],i)=>I.push([y,()=>wr33(x,80,q=>treeV(q,y,s,K.tr[c],{fr:i%3===1&&k==='day'?'#FF8A7A':0}))]));
  [[300,388],[730,388],[1150,388],[1570,388]].forEach(([x,y])=>I.push([y,()=>wr33(x,60,q=>lampV(q,y,1.16,K.lit))]));
  [[530,389,1],[1370,389,1]].forEach(([x,y,s])=>I.push([y+1,()=>benchV(x,y,s*1.06)]));
  [[136,390,.72,0],[336,391,.6,1],[590,391,.7,2],[930,391,.74,0],[1106,391,.6,1],[1306,391,.7,2]].forEach(([x,y,s,c])=>I.push([y,()=>bushV(x,y,s,K.tr[c])]));
  I.push([387,()=>gazeboV(980,388,1.0)]);I.sort((a,b)=>a[0]-b[0]).forEach(z=>d+=z[1]());return d});
 return scene33(()=>{let d='';const cl=['#FF8FB8','#FFD24D','#FFFFFF','#C49CFF'];
  // 車道：y 392～462，中線 428
  d+=R(0,388,RW,78,LG('sh'+k,[[0,'#FFFFFF'],[1,dk(K.lane[1],.12)]]))+R(0,392,RW,70,LG('la'+k,[[0,K.lane[0]],[1,K.lane[1]]]))+R(0,394,RW,2.4,'#FFFFFF',0,' opacity=".7"')+R(0,458,RW,2.4,'#FFFFFF',0,' opacity=".7"');
  const r=rng(77);let sp='';for(let i=0;i<150;i++){const x=6+r()*(RW-12),y=398+r()*58;sp+=`M${n(x)} ${n(y)}h2`}d+=SL(sp,dk(K.lane[1],.1),1.8,' opacity=".4"');
  for(let i=0;i<20;i++)d+=R(i*80+18,426,44,4.4,'#FFFFFF',2,' opacity=".95"');
  // 地上的腳踏車圖案
  [440,1240].forEach(x=>d+=`<g transform="translate(${x} 410) scale(1 .62)" stroke="#FFFFFF" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"><circle cx="-16" cy="4" r="10"/><circle cx="16" cy="4" r="10"/><path d="M-16 4L-6 -12H9L16 4M-6 -12L1 4H-16M9 -12L1 4M-10 -12H-3M9 -12L7 -18H13"/></g>`);
  if(K.rain)d+=[[180,440,1],[700,410,.8],[1010,446,1],[1480,412,.8]].map(([x,y,s],i)=>puddle(x,y,s,i*.5)).join('');
  // 前面草地
  d+=R(0,463,RW,37,LG('fg'+k,[[0,K.gr[0]],[1,dk(K.gr[1],.06)]]));let e='';for(let x=0;x<RW;x+=16)e+=`M${x} 466l4 ${-8-(x*7%5)}l4 ${8+(x*7%5)-1}M${x+7} 466l3 -6l4 6`;d+=SL(e,dk(K.gr[1],.05),2.2);
  d+=meadow(0,RW,474,497,1.5,33,30,{c1:dk(K.gr[1],.12),c2:lt(K.gr[0],.3)});
  for(let i=0;i<34;i++){const x=24+i*47+(i*31%19),y=480+(i*13%17);d+=wr33(x,12,q=>flw(q,y,1.5+(i%3)*.16,cl[i%4]))}
  [[90,1],[620,0],[1120,2],[1400,1]].forEach(([x,c])=>d+=bushV(x,500,.86,K.tr[c]));return d})};

/* ---- b6_more：雨林盪藤蔓三層背景、回收分類四個地方、世界大拼圖的書桌 ---- */
/* 一、雨林：每塊 400×450（左右多畫 100，樹葉可以伸到隔壁），layer 0 遠／1 中／2 前 */
const VPV={day:{far:['#D6F4D4','#A8DFB6','#8CD2A6'],tk:['#B98458','#80563A'],lf:['#5CBF62','#7ED070','#48AC5A','#94DC7C'],fr:['#2F9A50','#47B060','#64C474'],gr:['#9CDE78','#5CB458'],wa:['#A8E8FA','#4FB0E4'],m:.42},
 rain:{far:['#D2E4DE','#A8CCBC','#8EBCAA'],tk:['#9C7856','#6C503A'],lf:['#52AC6C','#6CBC7E','#3C965C','#80CA8C'],fr:['#2E8A54','#3E9C62','#56B076'],gr:['#84C888','#4C9E62'],wa:['#B4D6EA','#6A9CC8'],m:.5},
 night:{far:['#7488C4','#5E78B0','#50689E'],tk:['#7E6484','#54425E'],lf:['#3E8A80','#4E9A88','#367A78','#62B0A0'],fr:['#2E6A66','#3A7A72','#4C9084'],gr:['#4C8C74','#2E6656'],wa:['#5C8CD0','#2E5496'],m:.16}};
const leafV=(x,y,sz,rot,c)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)})">${P(`M0 0Q${n(sz*.42)} ${n(-sz*.4)} ${n(sz)} 0Q${n(sz*.42)} ${n(sz*.4)} 0 0Z`,LG('lv'+c,[[0,lt(c,.22)],[1,dk(c,.12)]]))+P(`M0 0Q${n(sz*.42)} ${n(-sz*.4)} ${n(sz)} 0Z`,'#FFFFFF',' opacity=".12"')+SL(`M${n(sz*.06)} 0H${n(sz*.9)}`+[.24,.4,.56,.72].map(t=>`M${n(sz*t)} 0L${n(sz*(t+.12))} ${n(-sz*.17*(1.15-t))}M${n(sz*t)} 0L${n(sz*(t+.12))} ${n(sz*.17*(1.15-t))}`).join(''),lt(c,.55),1.5,' opacity=".7"')}</g>`;
const hibV=(x,y,s,c)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-6" rx="4.6" ry="6.6" fill="${vol(c)}" transform="rotate(${a})"/>`).join('')}${C(0,0,2.8,'#FFE27A')}${SL('M0 0L5 -6','#FFD24D',1.4)}${C(5.4,-6.4,1.4,'#FFF0B0')}</g>`;
const vineTile=(layer,k,route,seed)=>scene33(()=>{const K=VPV[k]||VPV.day,r=rng(seed*7919+layer*31+5),nt=k==='night';let d='';
 if(layer===0){   // 遠的：800 寬左右相接，一塊拿一半（seed 單雙）
  const off=seed%2?400:0,W8=800,q8=rng(77),wv=(y,A,c,o)=>{let p='';for(let i=0;i<=40;i++){const t=i/40*6.2832;let v=y;A.forEach(([a,m,f])=>v+=a*Math.sin(m*t+f));p+=(i?'L':'M')+n(i*20)+' '+n(v)}return P(p+'V452H0Z',c,o||'')};
  const far=(x,y,s,c)=>T(x,y,s,R(-4,-40,8,42,dk(c,.2),2)+C(-18,-46,17,vol(dk(c,.05)))+C(18,-46,17,vol(dk(c,.03)))+C(0,-62,21,vol(c))+C(-3,-42,16,vol(lt(c,.08)))+hi(-8,-70,6,3,nt?.14:.3,-28)),w2=(x,f)=>f(x)+(x<90?f(x+W8):'')+(x>W8-90?f(x-W8):'');
  d+=wv(236,[[20,1,.4],[12,3,1.7]],LG('f0'+k,[[0,lt(K.far[0],.25)],[1,K.far[0]]]));
  d+=P('M556 222Q572 214 588 222L598 330H546Z',LG('wf'+k,[[0,'#FFFFFF'],[1,K.wa[0]]]),' opacity=".92"')+SL('M563 230V324M572 226V328M582 230V324','#FFFFFF',2,' opacity=".8"')+E(572,330,38,8,'#FFFFFF',' opacity=".6"');
  for(let i=0;i<13;i++){const x=10+i*62+q8()*26,s=1+q8()*.45,y=306+q8()*12;if(Math.abs(x-572)<44)continue;d+=w2(x,z=>far(z,y,s,i%2?K.far[1]:lt(K.far[1],.18)))}
  d+=wv(334,[[9,2,.6],[5,5,2]],LG('f1'+k,[[0,K.far[1]],[1,K.far[2]]]))+R(0,250,W8,90,LG('ms'+k,[[0,'#FFFFFF',0],[.5,'#FFFFFF',K.m],[1,'#FFFFFF',0]]));
  for(let i=0;i<10;i++){const x=30+i*80+q8()*34,s=1.5+q8()*.5,y=384+q8()*16;d+=w2(x,z=>far(z,y,s,i%2?K.far[2]:dk(K.far[2],.07)))}
  return `<g transform="translate(${-off} 0)">${d}${R(0,330,W8,122,LG('mt'+k,[[0,'#FFFFFF',0],[1,'#FFFFFF',K.m*.9]]))}</g>`}
 if(layer===1){const tree=(x,w,cy,q)=>{let t='';const g=LG('tk'+k,[[0,lt(K.tk[0],.22)],[.45,K.tk[0]],[1,K.tk[1]]],1,0);
   const B=[];for(let j=0;j<11;j++){const a=j/11*6.283,R1=1+q()*.3;B.push([x+Math.cos(a)*76*R1,cy-6+Math.sin(a)*36*R1,30+q()*16,j])}B.push([x-20,cy-14,46,1],[x+30,cy-4,44,2]);B.sort((a,b)=>a[1]-b[1]);
   // 後面一層深色的樹葉
   t+=[-62,-22,24,64].map(dx=>C(x+dx,cy+22,34,vol(dk(K.lf[2],.1)))).join('');
   t+=P(`M${n(x-w/2-20)} 452Q${n(x-w/2-2)} 424 ${n(x-w/2+2)} 380Q${n(x-w/2+6)} 260 ${n(x-w/3)} ${n(cy)}H${n(x+w/3)}Q${n(x+w/2-6)} 260 ${n(x+w/2-2)} 380Q${n(x+w/2+2)} 424 ${n(x+w/2+22)} 452H${n(x+5)}L${n(x)} 436L${n(x-6)} 452Z`,g);
   let bk='';for(let j=0;j<7;j++){const yy=cy+70+j*42+q()*16,xx=x-w*.28+q()*w*.45;bk+=`M${n(xx)} ${n(yy)}q${n(3+q()*3)} ${n(9+q()*8)} 0 ${n(20+q()*12)}`}t+=SL(bk,K.tk[1],2.4,' opacity=".6"')+SL(`M${n(x-w*.32)} 410Q${n(x-w*.3)} 300 ${n(x-w*.24)} ${n(cy+50)}`,'#FFFFFF',4,' opacity=".22"');
   t+=E(x-w*.3,372,8,14,K.lf[1],' opacity=".8"')+E(x+w*.24,300,6,11,K.lf[0],' opacity=".8"');
   // 樹幹上的小香菇、樹枝
   const s1=q()<.5?1:-1;t+=SL(`M${n(x)} ${n(cy+132)}Q${n(x+s1*42)} ${n(cy+100)} ${n(x+s1*78)} ${n(cy+110)}`,K.tk[1],9)+SL(`M${n(x)} ${n(cy+129)}Q${n(x+s1*42)} ${n(cy+97)} ${n(x+s1*76)} ${n(cy+107)}`,lt(K.tk[0],.15),3.4,' opacity=".7"')+[0,1,2].map(i=>leafV(x+s1*(56+i*12),cy+108,24,s1>0?[-40,10,48][i]:[220,170,132][i],K.lf[i])).join('');
   t+=[0,1].map(i=>P(`M${n(x-s1*w*.42)} ${n(346+i*20)}q${-s1*8} -12 ${-s1*20} 0q${s1*8} 5 ${s1*20} 0z`,vol(nt?'#C88AB0':'#FF9A7A'))).join('');
   t+=B.map(([a,b,q1,j])=>C(a,b,q1,vol(K.lf[j%4]))).join('')+B.filter((_,j)=>j%2).map(([a,b,q1])=>hi(a-q1*.34,b-q1*.42,q1*.28,q1*.13,nt?.16:.34,-28)).join('');
   // 垂下來的藤蔓（細細的，跟玩法的藤蔓分得開）
   [-54,48].forEach((dx,j)=>{const len=90+q()*120,lx=x+dx+q()*16,ly=cy+26;t+=SL(`M${n(lx)} ${n(ly)}q${n(7)} ${n(len/2)} 0 ${n(len)}`,K.lf[2],2.6);for(let i=1;i<6;i++)t+=leafV(lx+(i%2?3:-1)+3,ly+len*i/6,14,i%2?24:156,K.lf[(i+j)%4])});
   const hc=nt?['#C87AB8','#E88AA8','#9A8AE0']:['#FF7A9A','#FF9A5A','#FF6AA8','#FFC24D'];for(let i=0;i<(route==='up'?6:3);i++)t+=hibV(x-70+q()*140,cy-24+q()*54,1.1+q()*.4,hc[i%hc.length]);
   return t};
  d+=[20,150,290,400].map((x,i)=>C(x+r()*30,430,44,vol(dk(K.lf[i%3],.12)))).join('');
  const nT=1+(seed%2);for(let i=0;i<nT;i++)d+=tree(nT>1?[86,316][i]+r()*20:200+r()*60-30,36+r()*12,92+r()*34,r);
  if(route==='down'){d+=P('M-4 398Q100 388 200 398T404 398V452H-4Z',LG('rb'+k,[[0,K.wa[0]],[1,K.wa[1]]]))+SL('M0 398Q100 388 200 398T400 398','#FFFFFF',3,' opacity=".7"')+SL(`M${n(30+r()*60)} 414h34M${n(180+r()*60)} 428h44M${n(300+r()*40)} 412h26M${n(90+r()*60)} 440h30`,'#FFFFFF',2.6,' opacity=".65"')+[[60,400],[222,396],[356,402]].map(([x,y],i)=>E(x+r()*20,y,20-i*3,8,vol(nt?'#8A88B0':'#C8C4CE'))).join('')+[[130,420],[286,436]].map(([x,y])=>E(x,y,17,5,'#5CBA62')+P(`M${x} ${y}l16 -4l-2 5z`,K.wa[0])+C(x-3,y-4,3.4,'#FF9FC8')+C(x-3,y-5,1.6,'#FFE6F0')).join('')+bushV(4,446,1.1,K.lf[2],nt?['#C87AB8','#E8E0FF','#9A8AE0']:undefined)+bushV(398,448,1,K.lf[0],nt?['#C87AB8','#E8E0FF','#9A8AE0']:undefined)}
  else d+=[[24,1.3],[150,1.1],[262,1.4],[372,1.15]].map(([x,s],i)=>i%2?fernV(x+r()*20,446,s*1.1,K.lf[i%4]):bushV(x+r()*20,448,s,K.lf[i%4],nt?['#C87AB8','#E8E0FF','#9A8AE0']:undefined)).join('');
  if(route==='up'&&!nt)d+=parrot(70+r()*40,206,.62)+(seed%2?toucan(330,214,.6):'');
  return d}
 // 前面：上面垂下來的大葉子、下面的草地、大葉子、小香菇、花
 for(let i=0;i<5;i++)d+=leafV(-10+i*96+r()*50,-10,72+r()*48,58+r()*62,K.fr[i%3]);
 d+=P('M-4 424Q96 408 200 420T404 424V452H-4Z',LG('gd'+k,[[0,K.gr[0]],[1,K.gr[1]]]))+SL('M0 424Q98 408 200 420T400 424',lt(K.gr[0],.5),3,' opacity=".8"')+[20,96,170,250,330,388].map((x,i)=>grassy(x+r()*14,430+r()*12,1.1,i%2?dk(K.gr[1],.1):lt(K.gr[0],.2))).join('');
 [0,1,2].forEach(j=>{const x=40+j*150+r()*50;[-118,-96,-74,-56].forEach((a,i)=>{if((i+j)%4===3)return;d+=leafV(x+(i-1.5)*5,452,58+r()*44,a+r()*8,K.fr[(i+j)%3])})});
 const fc=nt?['#C87AB8','#FFE27A','#9A8AE0']:['#FF7A9A','#FFD24D','#FFFFFF'];[100,206,300,378].forEach((x,i)=>d+=flw(x+r()*20,444,1.7,fc[i%3]));
 if(seed%2)d+=T(120+r()*150,440,1.25,E(0,2,12,3,'#2A1E50',' opacity=".18"')+R(-4,-10,8,13,'#FFF4E0',4)+P('M-14 -8Q-12 -24 0 -24Q12 -24 14 -8Q0 -4 -14 -8Z',vol(nt?'#C86A9A':'#FF6F6A'))+C(-5,-15,2.4,'#FFFFFF')+C(4,-18,2,'#FFFFFF')+C(7,-11,1.8,'#FFFFFF'));
 return d});

/* 二、回收分類：公園、海邊、廚房、教室（800×400；iPad 看得到下面 y 155～400，中間留給要分類的東西） */
const recBG=k=>scene33(()=>{let d='';
 if(k==='park'){const L=PAL33.day;d+=R(0,0,800,400,LG('rps',[[0,L.sky[0]],[.45,L.sky[1]],[.62,L.sky[2]]]))+sunAt(700,60,1)+cloud(150,64,.8)+cloud(420,40,.6)+cloud(590,96,.5)+hills(800,236,1,L.hill[0],30,12)+farTown(-20,820,240,.9,33,L.far)+hills(800,258,1,L.hill[1],16,5)
   +[[30,1],[96,.8],[230,.7],[330,.66],[470,.7],[560,.66],[690,.82],[776,1]].map(([x,s],i)=>treeV(x,266,s,L.tr[i%3])).join('')+P('M0 262Q200 250 400 258T800 258V400H0Z',LG('rpg',[[0,'#B4EA8C'],[1,'#6CC264']]))
   +P('M330 262Q372 256 414 262Q470 300 640 400H150Q330 316 330 262Z',LG('rpp',[[0,'#FBEEDA'],[1,'#EBD2AC']]))+SL('M330 262Q330 316 150 400M414 262Q470 300 640 400','#FFFFFF',3,' opacity=".7"')
   +swingV(112,316,1.08)+gazeboV(660,306,1.06)+fountV(520,296,.74)+slideV(252,300,1.1)+lampV(196,328,1.02,0)+lampV(596,328,1.02,0)+benchV(716,340,1.1)+flowerBedV(712,386,1.1)+flowerBedV(566,372,.8)+bushV(8,330,1,L.tr[0])+bushV(790,330,1,L.tr[2])+picnicV(96,378,1.1)+meadow(0,176,334,396,1.2,17,8,{c1:'#5DB45A',c2:'#D2F4B0'})+meadow(640,800,344,396,1.2,19,8,{c1:'#5DB45A',c2:'#D2F4B0'})+flw(140,392,1.6,'#FF8FB8')+flw(20,392,1.6,'#FFD24D')+flw(660,396,1.6,'#FFFFFF')+flw(748,390,1.6,'#C49CFF')}
 else if(k==='beach'){d+=R(0,0,800,400,LG('rbs',[[0,'#4FB4F6'],[.3,'#A8E0FF'],[.55,'#EAF9FF']]))+sunAt(110,64,1)+cloud(300,60,.8)+cloud(520,90,.56)+cloud(690,50,.7)+islandFar(600,214,1.2,true)
   +R(0,212,800,90,LG('rbw',[[0,'#5CC0F0'],[.6,'#7CD8F0'],[1,'#B8F0F2']]))+SL('M40 230h40M190 244h56M330 226h40M470 248h60M650 238h46M720 256h40M110 262h50M400 266h44','#FFFFFF',2.4,' opacity=".65"')+sailV(220,232,.8,'#FF9AB8')+sailV(452,224,.56,'#FFE27A')
   +P('M0 290Q100 276 200 288T400 286T600 288T800 280V400H0Z',LG('rba',[[0,'#FFEFC8'],[1,'#F0CC8A']]))+`<g class="a31xswim" style="animation-duration:6s">${SL('M-20 290Q100 276 200 288T400 286T600 288T820 280','#FFFFFF',6,' opacity=".95"')}</g>`+SL('M-20 299Q100 285 200 297T400 295T600 297T820 289','#FFFFFF',2,' opacity=".6"')
   +[[70,'#FF9AB8'],[126,'#8ACBF8']].map(([x,c],i)=>T(x,300,.94,E(0,2,28,4,'#3A2A5A',' opacity=".14"')+R(-22,-40,44,42,LG('hu'+i,[[0,'#FFFFFF'],[1,'#F4E6EE']]),2)+[-16,-4,8].map(q=>R(q,-40,6,42,c,0,' opacity=".6"')).join('')+P('M-28 -38L0 -64L28 -38Z',vol(c))+R(-7,-24,14,26,'#FFF3D2',2)+C(4,-11,1.4,'#E8A05A'))).join('')
   +palmV(20,330,2.1)+palmV(768,322,2.3)+umbrella(662,352,1.5,'#FF8FA8','#FFFFFF')+T(704,366,1,P('M-40 0L-28 -16H34L46 0Z',LG('tw',[[0,'#8AD4FF'],[1,'#5CB4F0']]))+P('M-24 0L-14 -16H-4L-12 0ZM10 0L14 -16H24L22 0Z','#FFFFFF',' opacity=".6"'))+sandcastle(196,356,1.2)+starfish(300,378,1.7)+shell(520,384,1.7,'#FFC8D8')+shell(92,384,1.6,'#FFE0B0')+shell(420,392,1.4)+T(566,374,1,C(0,-12,13,vol('#FFFFFF'))+P('M0 -25A13 13 0 0 1 11 -5L0 -12Z','#FF8FA8')+P('M-11 -5A13 13 0 0 1 0 -25L0 -12Z','#FFD75A')+P('M11 -5A13 13 0 0 1 -11 -5L0 -12Z','#7CC8FA')+hi(-4,-18,3,2,.7,-30)+E(0,2,12,2.4,'#3A2A5A',' opacity=".14"'))
   +SL('M250 330q8 3 16 0M470 340q8 3 16 0M360 366q8 3 16 0M620 392q8 3 16 0M40 350q8 3 16 0','#E4BC78',2,' opacity=".8"')}
 else if(k==='kitchen'){const w='#FFFFFF';d+=R(0,0,800,330,LG('rkw',[[0,'#FFF3DC'],[1,'#FFE6CC']]))+R(0,150,800,96,pat33('rkt',34,24,R(0,0,34,24,'#DDF2F0')+R(1.6,1.6,30.8,20.8,'#F4FCFA',3)+R(1.6,1.6,30.8,5,'#FFFFFF',2,' opacity=".8"')))+R(0,146,800,6,'#F2C48E')
   // 窗戶
   +R(304,60,192,150,'#FFFFFF',10)+R(314,70,172,130,LG('rkv',[[0,'#7CC8FA'],[.6,'#D8F2FF']]),5)+P('M314 172Q360 154 400 168T486 164V195Q486 200 481 200H319Q314 200 314 195Z','#9CDA84')+treeV(346,188,.62,'#6CC46A')+treeV(452,190,.72,'#84D272')+cloud(420,104,.34)+R(396,70,8,130,'#FFFFFF')+R(314,130,172,7,'#FFFFFF')+P('M296 56H504Q500 88 478 92Q440 78 400 92Q360 78 322 92Q300 88 296 56Z',vol('#FF9FB4'))+SL('M322 60Q326 80 322 90M360 60V82M400 60V90M440 60V82M478 60Q474 80 478 90','#FFFFFF',2.4,' opacity=".5"')
   // 吊架和鍋子、架子
   +SL('M40 158H280','#B8885A',5)+[[70,'#FF9A6A'],[126,'#7CC4F0'],[182,'#FFD26A'],[236,'#8AD08A']].map(([x,c],i)=>`<g class="i33sway" style="transform-origin:${x}px 158px;animation-delay:-${i*.5}s">${SL(`M${x} 158V174`,'#C8C4D8',2.4)+(i%2?E(x,192,17,17,vol(c))+E(x,192,11,11,dk(c,.14)):P(`M${x-17} 176H${x+17}V192Q${x+17} 206 ${x} 206Q${x-17} 206 ${x-17} 192Z`,vol(c))+R(x-22,180,6,5,dk(c,.2),2)+R(x+16,180,6,5,dk(c,.2),2))}</g>`).join('')
   +R(40,96,224,8,LG('rks',[[0,'#F0C48C'],[1,'#C8925A']]),3)+[[62,'#8AD08A'],[96,'#FF9FB4'],[130,'#FFD26A']].map(([x,c])=>R(x-13,64,26,32,'#FFFFFF',5,' opacity=".9"')+R(x-11,74,22,20,vol(c),4)+R(x-14,58,28,8,'#E8A86A',3)).join('')+plantPot(188,96,.7,'#FF9A7A')+[222,238].map(x=>E(x,82,12,14,LG('rkp',[[0,'#FFFFFF'],[1,'#CDE0F4']]))).join('')
   // 流理台、瓦斯爐、冰箱
   +R(0,240,640,14,LG('rkc',[[0,'#FFFFFF'],[1,'#DCD6E6']]),4)+R(0,254,640,76,LG('rkb',[[0,'#8FD4CC'],[1,'#5CB4AE']]))+[10,116,222,328,434,540].map((x,i)=>R(x,262,96,60,'#FFFFFF',6,' opacity=".22"')+R(x+36,268,24,5,'#FFF3D2',2.4)).join('')+E(400,240,46,6,'#B8C4D8')+SL('M400 236V214Q400 204 412 206','#B8C0D4',6)
   +R(82,226,130,14,'#6A7098',4)+[112,182].map(x=>E(x,227,22,4,'#4A5078')).join('')+souppot(114,226,.9)+steam(114,186,.9)+R(166,206,40,18,vol('#FF9A6A'),5)+R(158,206,56,5,'#E8804E',2)+R(204,204,26,5,'#8A5E3E',2)
   +R(660,96,124,238,LG('rkf',[[0,'#FFFFFF'],[1,'#CFE2F6']],1,0),12)+SL('M662 176H782','#B4CCE8',3)+R(672,116,6,44,'#9CB8DC',3)+R(672,192,6,60,'#9CB8DC',3)+P('M724 124l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z','#FFD75A')+R(738,202,24,20,'#FFF3D2',2)+C(750,212,5,'#FF9FB4')
   +R(0,326,800,74,LG('rkfl',[[0,'#F6DDB8'],[1,'#E2BC8C']]))+SL('M0 344H800M0 368H800M120 326L70 400M240 326L210 400M360 326L352 400M480 326L494 400M600 326L636 400M720 326L778 400','#FFFFFF',2,' opacity=".6"')+R(0,322,800,6,'#FFFFFF')+E(400,378,190,20,'#FFB4C4')+E(400,378,168,16,'#FFD0DA')+E(400,378,140,12,'#FFB4C4',' opacity=".7"')
   +T(560,250,1,E(0,-10,36,8,'#FFFFFF')+E(0,-12,34,6,'#DCEBFA')+C(-14,-22,11,vol('#FF6F6A'))+C(6,-24,11,vol('#FFB43A'))+C(20,-20,9,vol('#8AD06A'))+P('M-26 -18Q-18 -4 0 -6Q-6 4 -24 -4Q-32 -10 -26 -18Z',vol('#FFE05A')))+plantPot(482,240,.72,'#8A9AE8')}
 else{d+=R(0,0,800,300,LG('rsw',[[0,'#FFF6E0'],[1,'#FFE8D0']]))+wallDots(800,0,220,1,9,'#FFFFFF')+R(0,238,800,64,LG('rsb',[[0,'#A8DCF8'],[1,'#7CBEEA']]))+R(0,234,800,7,'#FFFFFF')
   // 黑板（粉筆畫的太陽、小花、彩虹，沒有字）
   +R(286,76,230,136,LG('rsk',[[0,'#E8B47A'],[1,'#B97E48']]),8)+R(296,86,210,116,LG('rsg',[[0,'#4E9A78'],[1,'#37785C']]),4)+`<g opacity=".92">${C(336,118,11,'none',' stroke="#FFE27A" stroke-width="3"')+SL('M336 98v-6M336 144v-6M316 118h-6M362 118h-6M322 104l-4 -4M350 104l4 -4M322 132l-4 4M350 132l4 4','#FFE27A',3)+['#FF9FB4','#FFE27A','#9CE0B0'].map((c,i)=>SL(`M${392+i*7} 170A${40-i*7} ${40-i*7} 0 0 1 ${472-i*7} 170`,c,4)).join('')+SL('M330 188V168M330 178q-8 -8 -12 0M330 178q8 -8 12 0','#9CE0B0',3)+C(330,160,6,'#FF9FB4')+SL('M362 190h110','#FFFFFF',2.4,' opacity=".6"')}</g>`+R(300,202,202,8,'#F6D2A0',3)+R(330,198,18,5,'#FFFFFF',2)+R(354,198,14,5,'#FF9FB4',2)+R(374,198,14,5,'#FFE27A',2)
   +wallClock(566,108,1.1,9,0)+winBig(120,70,150,136)+bunting(290,40,560,40,22,1,['#FF9FB4','#FFD26A','#8AD08A','#7CC4F0','#C4A8FF'])
   +bookcase(668,300,1.18)+cubbies(206,304,.9)+frameArt(566,176,1)
   +planks(800,400,300,1,'#F6D8A8','#E2B47C',4)+R(0,298,800,5,'#FFFFFF')+E(400,372,220,24,'#FFB4C4')+E(400,372,196,19,'#FFE0A8')+E(400,372,168,15,'#A8E0C0')+E(400,372,138,11,'#A8D4FA')
   +desk(84,352,1.05)+desk(724,356,1.05)+plantPot(776,300,1,'#FF9A7A')+beanBag(560,346,.9,'#C4A8FF')+T(300,340,.9,E(0,2,20,3.4,'#3A2A5A',' opacity=".14"')+R(-3,-14,6,14,'#C8925A',2)+E(0,-1,14,4,'#E0AC74')+C(0,-32,19,vol('#5CB8F2'))+P('M-14 -40Q-6 -48 2 -42Q0 -34 -8 -34ZM4 -32Q14 -36 16 -28Q10 -18 4 -24Z','#8ED27A')+SL('M-16 -50A22 22 0 0 1 14 -14','#E8A05A',2.6))}
 return d});
const winBig=(x,y,w,h)=>R(x-9,y-9,w+18,h+18,'#FFFFFF',9)+R(x,y,w,h,LG('wbg',[[0,'#7CC8FA'],[.7,'#E0F5FF']]),5)+P(`M${x} ${y+h*.74}Q${x+w*.3} ${y+h*.6} ${x+w*.6} ${y+h*.72}T${x+w} ${y+h*.68}V${y+h}H${x}Z`,'#9CDA84')+treeV(x+w*.24,y+h*.94,h/190,'#6CC46A')+treeV(x+w*.8,y+h*.96,h/170,'#84D272')+cloud(x+w*.62,y+h*.3,w/330)+R(x+w/2-3.4,y,6.8,h,'#FFFFFF')+R(x,y+h*.46,w,6,'#FFFFFF')+P(`M${x-16} ${y-14}H${x+w*.2}Q${x+w*.16} ${y+h*.5} ${x-10} ${y+h*.8}Z`,vol('#FFC46A'),' opacity=".95"')+P(`M${x+w+16} ${y-14}H${x+w*.8}Q${x+w*.84} ${y+h*.5} ${x+w+10} ${y+h*.8}Z`,vol('#FFC46A'),' opacity=".95"')+R(x-24,y-20,w+48,9,'#C8925A',4);

/* 三、世界大拼圖：小探險家的書桌（從上面看），東西擺在四周，中間放地圖 */
const deskBG33=(W,H)=>scene33(()=>{const u=Math.min(1.1,Math.max(.5,Math.min(W/900,H/520))),port=H>W;let d=R(0,0,W,H,LG('dkw',[[0,'#EDBE8A'],[1,'#C98F5C']]));const r=rng(21),ph=74*u;
 for(let y=0,i=0;y<H;y+=ph,i++){d+=R(0,y,W,ph,i%2?'#FFFFFF':'#8A5A34',0,` opacity="${i%2?.07:.05}"`)+SL(`M0 ${n(y)}H${W}`,'#A06C40',1.6,' opacity=".45"')+SL(`M0 ${n(y+2)}H${W}`,'#FFFFFF',1.4,' opacity=".3"');for(let j=0;j<4;j++){const x=r()*W,yy=y+ph*(.25+r()*.5);d+=SL(`M${n(x)} ${n(yy)}q${n(50*u)} ${n(-5*u)} ${n(110*u)} 0t${n(90*u)} 0`,'#A8713F',1.6,' opacity=".28"')}const q=(i*313%W);d+=SL(`M${n(q)} ${n(y)}V${n(y+ph)}`,'#A06C40',1.6,' opacity=".4"')}
 d+=`<g opacity=".5">${glow33(W*.16,H*.02,Math.max(W,H)*.6,'#FFF6D8',.7)}</g>`;
 const it=(x,y,s,rot,inner)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${n(s*u)})">${inner}</g>`,sh=(w,h,rx=6)=>R(-w/2+4,-h/2+7,w,h,'#5A3418',rx,' opacity=".22"');
 const photo=(c1,c2,art)=>sh(92,104,5)+R(-46,-52,92,104,'#FFFFFF',5)+R(-38,-44,76,68,LG('ph'+c1,[[0,c1],[1,c2]]),3)+art;
 const comp=sh(96,96,48)+C(0,0,48,LG('cm',[[0,'#FFE08A'],[1,'#E0A040']]))+C(0,0,40,'#FFFDF2')+C(0,0,40,'none',' stroke="#E8C890" stroke-width="2"')+Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45})">${R(-1.6,-37,3.2,i%2?5:9,'#C89A5A',1.4)}</g>`).join('')+`<g class="i33sway" style="transform-origin:0px 0px">${P('M0 -27L8 0H-8Z','#FF6F7A')+P('M0 27L8 0H-8Z','#7CA8E8')}</g>`+C(0,0,5,'#FFFFFF')+hi(-16,-22,10,4,.8,-34);
 const mag=E(8,14,36,32,'#5A3418',' opacity=".18"')+R(-6,34,12,56,LG('mh',[[0,'#E89A5A'],[1,'#B46A34']]),6)+C(0,0,38,LG('mr',[[0,'#FFE08A'],[1,'#E0A040']]))+C(0,0,30,'#D8F2FF',' opacity=".85"')+hi(-10,-12,12,6,.95,-36);
 const cray=c=>R(-7+3,-40+5,14,84,'#5A3418',5,' opacity=".18"')+R(-7,-34,14,74,LG('cr'+c,[[0,lt(c,.25)],[1,dk(c,.12)]],1,0),3)+P('M-7 -34L-3 -48H3L7 -34Z',lt(c,.3))+R(-7,-20,14,5,'#FFFFFF',0,' opacity=".6"')+R(-7,28,14,5,'#FFFFFF',0,' opacity=".6"');
 const boat=sh(90,40,20)+P('M-46 -6H46Q38 24 0 24Q-38 24 -46 -6Z',vol('#FF8F7A'))+R(-2,-60,4,54,'#A8704A',2)+P('M4 -58Q36 -34 32 -12H4Z','#FFFFFF')+P('M-4 -50Q-28 -30 -28 -12H-4Z','#FFE27A')+SL('M-38 4H38','#FFFFFF',3,' opacity=".6"');
 const book=sh(120,86,8)+R(-60,-43,120,86,vol('#7C9CF0'),8)+R(-60,-43,14,86,'#5C7CD4',6)+R(-32,-24,76,48,'#FFF6E0',5)+C(6,0,16,vol('#6CC8F4'))+P('M-4 -8Q4 -14 12 -8Q10 0 2 0ZM8 4Q16 0 18 6Q12 12 8 10Z','#8ED27A')+P('M44 43V62L50 56L56 62V43Z','#FF8FA8');
 const plane=E(10,18,46,12,'#5A3418',' opacity=".16"')+P('M-54 0Q-54 -9 -40 -9H34Q54 -8 56 0Q54 8 34 9H-40Q-54 9 -54 0Z',vol('#FFFFFF'))+P('M-6 -6L-26 -44H-10L18 -6ZM-6 6L-26 44H-10L18 6Z',vol('#8AC8FA'))+P('M-44 -6L-56 -24H-46L-32 -6ZM-44 6L-56 24H-46L-32 6Z',vol('#FF9FB4'))+[-20,-8,4,16].map(q=>C(q,0,3,'#7CB8E8')).join('')+P('M36 -7Q50 -6 53 0Q50 6 36 7Z','#BFE4FA');
 const ph1=photo('#8AD4FF','#E8F8FF',P('M-38 24L-14 -14L8 24Z','#9CB4E0')+P('M-14 -14L-7 -3L-14 -6L-20 -3Z','#FFFFFF')+P('M-38 24Q0 8 38 24Z','#8ED27A')+C(20,-28,7,'#FFE27A')),ph2=photo('#FFC49A','#FFF0CC',P('M-38 24V8Q-10 -2 38 10V24Z','#F0CC88')+P('M2 12L20 -16L38 12V14H2Z','#E8B070')+P('M20 -16L38 12H28Z','#CF9458')+C(-20,-26,7,'#FFF3B8'));
 const star=it2=>P(star5(0,0,16),LG('ds',[[0,'#FFE88A'],[1,'#FFBE4A']]))+hi(-4,-5,4,2,.7,-30);
 if(port){d+=it(W*.1,H*.2,.7,-14,ph1)+it(W*.92,H*.19,.72,12,comp)+it(W*.08,H*.93,.8,-20,cray('#FF8FA8'))+it(W*.17,H*.95,.8,-8,cray('#FFD24D'))+it(W*.9,H*.92,.74,16,boat)+it(W*.52,H*.955,.8,-6,plane)+it(W*.3,H*.17,.8,10,star())}
 else{d+=it(W*.075,H*.13,.96,-12,ph1)+it(W*.17,H*.125,.8,9,ph2)+it(W*.27,H*.15,.9,-14,star())+it(W*.93,H*.115,1,14,comp)+it(W*.8,H*.13,.86,-8,plane)+it(W*.06,H*.905,1,-10,book)+it(W*.165,H*.91,.86,24,cray('#FF8FA8'))+it(W*.19,H*.915,.86,12,cray('#FFD24D'))+it(W*.216,H*.91,.86,-4,cray('#6CC8A0'))+it(W*.4,H*.925,.9,0,boat)+it(W*.56,H*.9,.8,58,mag)+it(W*.7,H*.93,.8,18,star())}
 return d+R(0,0,W,H,LG('dkv',[[0,'#5A3418',0],[.8,'#5A3418',0],[1,'#5A3418',.22]]))});

/* ---- b7_table：戴安全帽那一步，主角站在公園的桌子後面（桌布一路蓋到地上，不會看到身體被切掉的地方）。600×300 ---- */
const helmTable=(kind='sun')=>scene33(()=>{const q=kind==='dusk'?['#FFD9B8','#F2A08C']:kind==='rain'?['#DDE8F8','#8FB4E0']:['#FFFFFF','#FF9DB6'];
 let d=E(300,198,300,9,'#3A2A5A',' opacity=".16"');
 // 桌面
 d+=P('M44 0H556L598 40H2Z',LG('tt'+kind,[[0,lt(q[1],.62)],[1,lt(q[1],.4)]]));
 let g='';for(let i=0;i<=12;i++){const a=44+i*512/12,b=2+i*596/12;if(i%2===0&&i<12)g+=`M${n(a)} 0H${n(a+512/12)}L${n(b+596/12)} 40H${n(b)}Z`}d+=P(g,q[1],' opacity=".3"')+P('M32 12H568L581 25H19Z',q[1],' opacity=".28"')+SL('M44 1H556','#FFFFFF',2,' opacity=".8"');
 // 前面垂下來的格子桌布
 let sc='M2 40H598V184';for(let i=0;i<12;i++){const x=598-i*596/12;sc+=`Q${n(x-596/24)} ${200} ${n(x-596/12)} 184`}
 d+=P(sc+'Z',LG('tc'+kind,[[0,lt(q[1],.5)],[1,lt(q[1],.28)]]));let v='',h='';for(let i=0;i<12;i+=2){const x=2+i*596/12;v+=`M${n(x)} 40h${n(596/12)}V184h-${n(596/12)}Z`}for(let y=40;y<180;y+=72)h+=`M2 ${y}H598v36H2Z`;
 d+=P(v,q[1],' opacity=".34"')+P(h,q[1],' opacity=".3"')+R(2,38,596,5,'#FFFFFF',2,' opacity=".85"')+R(2,43,596,7,dk(q[1],.2),0,' opacity=".22"')+SL('M120 60Q112 120 122 182M300 60Q308 120 298 182M478 60Q470 120 480 182',dk(q[1],.18),3,' opacity=".16"');
 // 桌上：小花瓶、水壺（右邊留給安全帽）
 d+=T(112,26,1,E(0,1,17,4,'#3A2A5A',' opacity=".18"')+SL('M-3 -22Q-8 -40 -14 -48M0 -22Q1 -44 0 -56M3 -22Q9 -38 15 -44','#5DAA5A',2.4)+P('M-11 -26H11Q9 -18 13 -9Q14 0 6 0H-6Q-14 0 -13 -9Q-9 -18 -11 -26Z',LG('vs',[[0,'#A8E0FA'],[1,'#5CB0E8']]))+hi(-6,-12,2,6,.6)+[[-14,-50,'#FF8FB8'],[0,-60,'#FFD24D'],[15,-47,'#C49CFF']].map(([x,y,c])=>[0,72,144,216,288].map(a=>C(x+5*Math.cos(a*D2R),y+5*Math.sin(a*D2R),4.2,c)).join('')+C(x,y,3,'#FFF3B8')).join(''))
  +T(168,30,1,E(0,1,12,3.4,'#3A2A5A',' opacity=".18"')+R(-9,-40,18,40,LG('bt',[[0,'#A6E8C4'],[1,'#4FB48A']],1,0),5)+R(-6,-50,12,11,'#FFFFFF',3)+R(-9,-26,18,10,'#FFFFFF',0,' opacity=".7"')+hi(-4,-30,1.6,7,.7));
 return d});

/* ---- y_export：window.ART33 ---- */
const ART33=G.ART33=G.ART33||{};
Object.assign(ART33,{on:true,ver:'2026-12-23',town:(k,o)=>townBG(k,o),yard:(k,h)=>yardBG(k,h),doorHouse});
Object.assign(ART33,{stage:(W,H,g,k)=>blink33(stageBG(W,H,g||uid('ist'),k)),stageGeo});
// 眨眼睛錯開：每個人慢一點、快一點，不會同一秒一起閉眼
let BLN=0;const blink33=s=>String(s).replace(/class="blink" style="/g,()=>`class="blink" style="animation-delay:-${((BLN++*4.73)%16).toFixed(2)}s;`);
Object.assign(ART33,{zoo:()=>zooBG(),visitor:k=>blink33(visitor(k)),part:(k,x,y,s,o={})=>{const F={tree:()=>treeV(x,y,s,o.c,o),pine:()=>pineV(x,y,s,o.c,o.snow),bush:()=>bushV(x,y,s,o.c),lamp:()=>lampV(x,y,s,o.lit),bench:()=>benchV(x,y,s),flower:()=>flw(x,y,s,o.c||'#FF8FB8'),fence:()=>fenceP(x,x+(o.w||100),y,s),house:()=>houseD(x,y,s,o)};return F[k]?scene33(F[k]):''}});
Object.assign(ART33,{bikeGround:(VW,o)=>scene33(()=>bikeGround(VW,o)),bikeBridge:(a,b)=>scene33(()=>bikeBridge(a,b)),bikeDeco:o=>scene33(()=>bikeDeco(o))});
Object.assign(ART33,{kid:(kind,o)=>'<svg viewBox="0 0 100 100" aria-hidden="true">'+blink33(scene33(()=>MK(kind,o||{})))+'</svg>'});
{const RC={};ART33.river=(layer,kind)=>{const k=(layer||'far')+'|'+(kind||'day');return RC[k]||(RC[k]=riverBG(layer||'far',kind||'day'))}}
Object.assign(ART33,{vineTile,recBG,deskBG:deskBG33});
Object.assign(ART33,{helmTable});

}catch(e){try{console.log("n33b_bg",e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);
/*WIRE*/
/* ======== 接進遊戲（只換背景，不動玩法） ======== */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const A=window.ART33;if(!A||typeof SCREENS==='undefined')return;
const ON=()=>A.on!==false;const G9=window.GC29;const $o=s=>document.querySelector(s);const NS='http://www.w3.org/2000/svg';
const mk=h=>{const t=document.createElementNS(NS,'g');t.innerHTML=h;return t};
const LITE=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
/* ---------- 1. 星光舞台 ---------- */
try{const _bg=IST.bg;IST.bg=function(W,H,g){if(!ON())return _bg.apply(this,arguments);try{let k='candy';if(S.screen==='idolstage')k=(G9&&G9.v&&G9.v.idolstage)||'night';return A.stage(W,H,g,k)}catch(e){console.log('n33b stage',e);return _bg.apply(this,arguments)}};IST.bg.__old=_bg}catch(e){console.log('n33b ist',e)}
/* ---------- 2. 小鎮街道：小小郵差、選單後面、戴安全帽後面 ---------- */
const PP={hood:null,kind:'day'};
if(G9&&typeof G9.scene==='function'){const _sc=G9.scene;G9.scene=function(kind){if(!ON())return _sc.apply(this,arguments);try{let k=kind||'day',hood=null;if(S.screen==='postgame'&&$o('.ppscene')){hood=PP.hood;if(hood==='snow'&&k!=='rain')k='snow';PP.kind=k}return A.town(k,{hood:k==='snow'?null:hood==='snow'?null:hood})}catch(e){console.log('n33b town',e);return _sc.apply(this,arguments)}}}
try{const P=window.__PP24;if(P&&typeof P.house==='function'){const RF={'#5FA86A':'forest','#4F8FD0':'beach','#8A70C8':'snow'};const _b=P.bg,_h=P.house;
 P.bg=function(){PP.hood=null;return _b.apply(this,arguments)};
 P.house=function(h){const s=_h.apply(this,arguments);if(!ON())return s;try{const m=String(s).match(/<path d="M3 52[^>]*fill="([^"]+)"/);PP.hood=(m&&RF[m[1]])||'town';return A.doorHouse(s,PP.hood)}catch(e){console.log('n33b house',e);return s}}}}catch(e){console.log('n33b pp',e)}
// 天氣跟著選的玩法走：晴天送信、送包裹不下雨；下雨天送信一定下雨（雪村：晴天送信＝出太陽的雪地，送包裹＝下雪）
try{const d0=Object.getOwnPropertyDescriptor(window,'__pp24wx');let ov=d0?d0.value:undefined;Object.defineProperty(window,'__pp24wx',{configurable:true,enumerable:true,set(v){ov=v},get(){if(ov)return ov;try{if(!ON()||S.screen!=='postgame'||!G9||!G9.v||!G9.v.postgame)return undefined;const v=G9.v.postgame;if(v==='rain')return 'rain';const h=V2.p24&&V2.p24.pp&&V2.p24.pp.last;if(h==='snow')return v==='sun'?'sun':'snow';return ['sun','rainbow','wind'][Math.floor(Math.random()*3)]}catch(e){return undefined}}})}catch(e){console.log('n33b wx',e)}
const YARD=new Map();
// 「信被雨淋濕了」那一步：晴天、送包裹的時候畫面上先飄一陣小雨，信擦乾就停（玩法和台詞照原本）
function showerFix(){const L=document.getElementById('ppletter'),sc=$o('.ppscene');if(!L||!sc)return;new MutationObserver(()=>{const w=L.querySelector('.gc9wet'),o=sc.querySelector('.b33shower');if(!w){if(o)o.remove();return}if(o||sc.querySelector('.p24wx.wx-rain'))return;
  const d=document.createElement('div');d.className='p24wx b33shower';d.setAttribute('aria-hidden','true');d.innerHTML=Array.from({length:14},(_,i)=>`<i class="dr" style="--y:${(8+(i*37)%72)}%;left:${3+i*7}%;--d:${(.8+(i%4)*.12).toFixed(2)}s;--dl:-${((i*.31)%1.2).toFixed(2)}s"><svg viewBox="0 0 12 18"><path d="M6 1Q11 9 11 12.4A5 5 0 0 1 1 12.4Q1 9 6 1Z" fill="#7CC4F4"/><ellipse cx="4.2" cy="11.6" rx="1.2" ry="2" fill="#fff" opacity=".8"/></svg></i>`).join('');sc.appendChild(d)}).observe(L,{childList:true})}
// 太陽、彩虹畫在天空那一層（在遠山、房子後面），不蓋到主角；照畫面看得到的範圍放位置
function skyFix(){try{const sc=$o('.ppscene'),root=$o('.postgame'),sv=sc&&sc.querySelector('svg.bg'),g=sv&&sv.querySelector('.b33sky');if(!g)return;const wx=root.dataset.p24wx,k=PP.kind,r=sc.getBoundingClientRect();if(r.width<50)return;const s=Math.max(r.width/800,r.height/400),y0=400-r.height/s,rt=400+r.width/s/2;let h='';
  if(wx==='sun'&&/^(day|snow)$/.test(k)&&!(k==='day'&&y0<40&&rt>690)){const [x,y,q]=y0>40?[PP.hood==='beach'?322:533,y0+29,18]:[Math.min(660,rt-58),64,30];h=`<circle cx="${x}" cy="${y}" r="${q*2.5}" fill="#FFF3B8" opacity=".38"/><circle cx="${x}" cy="${y}" r="${q*1.6}" fill="#FFF0A8" opacity=".5"/>`+Array.from({length:12},(_,i)=>`<path d="M${x-q*.16} ${y-q*1.2}L${x} ${y-q*1.62}L${x+q*.16} ${y-q*1.2}Z" fill="#FFD75A" transform="rotate(${i*30} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${q}" fill="#FFD04A"/><circle cx="${x-q*.22}" cy="${y-q*.24}" r="${q*.66}" fill="#FFE88C" opacity=".85"/>`}
  const g2=sv.querySelector('.b33sky2');if(g2){let q='';if(wx==='rainbow'&&k!=='rain'){const R0=y0>40?112:176,cy=y0>40?y0+122:268;q=['#FF9DB4','#FFC58A','#FFEB9A','#A8E4A8','#9AD0FF','#C8B0FF'].map((c,i)=>`<path d="M${400-R0+i*R0*.07} ${cy}A${R0-i*R0*.07} ${R0-i*R0*.07} 0 0 1 ${400+R0-i*R0*.07} ${cy}" stroke="${c}" stroke-width="${(R0*.075).toFixed(1)}" fill="none" opacity=".8"/>`).join('')}g2.innerHTML=q}
  g.innerHTML=h}catch(e){console.log('n33b sky',e)}}
function postFix(){const sc0=$o('.ppscene');if(sc0&&ON()){[0,60,400].forEach(t=>setTimeout(skyFix,t));if(typeof ResizeObserver==='function')new ResizeObserver(skyFix).observe(sc0)}
 const hs=document.getElementById('pphouses');if(!hs||!ON())return;const key=PP.kind+'|'+(PP.hood||'');if(!YARD.has(key)){const s=`<svg xmlns="${NS}" viewBox="0 0 1000 360" width="1000" height="360" preserveAspectRatio="xMidYMax slice">${A.yard(PP.kind,PP.kind==='snow'?null:PP.hood)}</svg>`;YARD.set(key,URL.createObjectURL(new Blob([s],{type:'image/svg+xml'})))}
 hs.classList.add('b33yard');hs.style.backgroundImage=`url(${YARD.get(key)})`}
if(SCREENS.postgame){const _p=SCREENS.postgame;SCREENS.postgame=function(){const r=_p.apply(this,arguments);try{postFix();showerFix()}catch(e){console.log('n33b post',e)}return r}}
/* ---------- 3. 動物園：場景、遊客 ---------- */
try{const Z=window.ZOO8;if(Z&&typeof Z.bg==='function'){const _z=Z.bg;let C=null;Z.bg=function(){if(!ON())return _z.apply(this,arguments);if(!C){try{C=A.zoo()}catch(e){console.log('n33b zoo',e);return _z.apply(this,arguments)}}return C}}}catch(e){console.log('n33b zoo0',e)}
function zooFolk(wEl){if(!ON())return;wEl.querySelectorAll('g.z9bg').forEach(bg=>{if(bg.dataset.b33)return;bg.dataset.b33=1;const sv=bg.closest('svg'),slot=sv&&sv.querySelector('.z33ppl');const n0=Math.floor(Math.random()*40);
  bg.querySelectorAll('.z9ppl').forEach((p,i)=>{const f=p.firstElementChild;if(!f)return;const k=n0+i,kid=k%3===1,s=kid?.8:1.04;f.innerHTML=`<g transform="translate(${-50*s} ${-94*s}) scale(${s})"><g class="i33step" style="animation-delay:-${(i*.17%.6).toFixed(2)}s">${A.visitor(k)}</g></g>`;const o=p.parentNode;if(slot&&o&&o.parentNode===bg)slot.appendChild(o)});
  // 幾位站著看動物的（大人帶小朋友）
  if(slot){let h='';[430,1080,1900,2760,3420,4460,5060].forEach((x,i)=>{if(Math.random()<.35)return;const a=n0+20+i*3;h+=[[a-a%3,1.04,0],[a-a%3+1,.8,58]].map(([k,s,dx])=>`<g transform="translate(${x+dx+Math.random()*30|0} ${486}) scale(1.45) translate(${-50*s} ${-94*s}) scale(${s})">${A.visitor(k)}</g>`).join('')});const g=mk(h);while(g.firstChild)slot.appendChild(g.firstChild)}})}
if(SCREENS.photo8){const _f=SCREENS.photo8;SCREENS.photo8=function(){const r=_f.apply(this,arguments);try{const w=document.getElementById('ph8w');if(w){zooFolk(w);new MutationObserver(()=>{try{zooFolk(w)}catch(e){console.log('n33b folk',e)}}).observe(w,{childList:true,subtree:true})}}catch(e){console.log('n33b photo',e)}return r};Object.keys(_f).forEach(k=>{if(!(k in SCREENS.photo8))SCREENS.photo8[k]=_f[k]})}
/* ---------- 4. 腳踏車小路：公園地圖（車道、馬路、斑馬線是原本的，不動） ---------- */
function bikeFix(svg){if(!ON()||!window.__BK8||typeof window.__BK8.G!=='function')return;const X=window.__BK8.G(),M=X&&X.M,G=X&&X.G;const base=svg.querySelector(':scope>g'),deco=svg.querySelector(':scope>g.bk8deco');if(!M||!G||!base||!deco||base===deco||base.dataset.b33)return;base.dataset.b33=1;
 const PORT=X.PORT,vb=svg.viewBox.baseVal,VW=PORT?vb.height:vb.width,C=M.C,R=M.R,cR=M.cR,SX=(VW-160)/(C-1),SY=350/(R-1),kind=(G9&&G9.v&&G9.v.bike8)||'sun',seed=Math.floor(Math.random()*900)+1;
 const F=(c,r)=>{const x=80+c*SX,y=70+r*SY;return PORT?[y,x]:[x,y]};const x0=80+cR*SX+SX*.3,x1=80+cR*SX+SX*.7;
 // 草地、河：換掉前面三個（草地、河、波紋）
 const K=[...base.children],first=K.find(e=>e.getAttribute('stroke')==='#E9B98E');K.slice(0,3).forEach(e=>e.remove());base.insertBefore(mk(A.bikeGround(VW,{kind,seed})),base.firstChild);if(first)base.insertBefore(mk(A.bikeBridge(x0,x1)),first);
 // 草地上的東西
 const blocks=[];for(let r=0;r<R-1;r++)for(let c=0;c<C-1;c++){if(c===cR)continue;const [x,y]=F(c+.5,r+.5);blocks.push({x,y,w:(PORT?SY:SX)-46,h:(PORT?SX:SY)-46})}
 for(let r=0;r<R-1;r++){const [x,y]=F(cR+.5,r+.5);void x;void y}
 const ns=[X.XY(G.start),X.XY(G.fin)],near=(x,y,d)=>ns.some(p=>Math.abs(p[0]-x)<d&&Math.abs(p[1]-y)<d+30);const rim=[],water=[];let i=0;
 if(!PORT){for(let x=22;x<VW-10;x+=58,i++){if(x>x0-26&&x<x1+26)continue;if(near(x,44,52))continue;rim.push(i%3===2?[x,44,.62,'b']:[x,44,.5+(i%2)*.06,'t'])}
  for(let y=92;y<430;y+=62,i++)[24,VW-24].forEach((x,z)=>{if(near(x,y,50))return;rim.push((i+z)%3===0?[x,y,.5,'t']:(i+z)%3===1?[x,y,.6,'b']:[x,y,1.4,'f'])});
  [[.12,.9,'boat'],[.3,.9,''],[.36,1,''],[.62,1,'lily'],[.78,.95,''],[.92,.85,'boat'],[.5,.8,'lily']].forEach(([q,s,k])=>{const x=q*VW;if(x>x0-50&&x<x1+50)return;water.push([x,k==='boat'?490:486+(q*70%8),s,k])})}
 else{for(let y=100;y<VW-20;y+=66,i++){if(y>x0-20&&y<x1+34)continue;if(near(24,y,46))continue;rim.push(i%3===2?[24,y,.6,'b']:[24,y,.52,'t'])}
  for(let x=70;x<430;x+=62,i++){if(near(x,52,50))continue;rim.push(i%2?[x,50,.6,'b']:[x,50,.52,'t'])}
  [[.16,.95,''],[.3,.8,'lily'],[.42,.9,''],[.7,.85,'lily'],[.86,1,'']].forEach(([q,s,k])=>{const y=q*VW;if(y>x0-40&&y<x1+40)return;water.push([474,y,s*.9,k])})}
 const fin=deco.querySelector('.bk8fin');while(deco.firstChild&&deco.firstChild!==fin)deco.firstChild.remove();deco.insertBefore(mk(A.bikeDeco({kind,seed,first:seed%12,blocks,rim,water})),deco.firstChild)}
function helmFix(){try{const f=$o('.bk8helm .bk8hf');if(!f||!ON()||f.querySelector('.b33tb'))return;const face=f.querySelector('.bk8face');if(!face)return;const d=document.createElement('div');d.className='b33tb';d.setAttribute('aria-hidden','true');d.innerHTML=`<svg viewBox="0 0 600 300">${A.helmTable((G9&&G9.v&&G9.v.bike8)||'sun')}</svg>`;face.after(d)}catch(e){console.log('n33b helm',e)}}
if(SCREENS.bike8){const _k=SCREENS.bike8;SCREENS.bike8=function(){const r=_k.apply(this,arguments);try{const bst=document.getElementById('bk8st');if(bst){helmFix();new MutationObserver(helmFix).observe(bst,{childList:true})}const sv=document.getElementById('bk8map');if(sv)new MutationObserver(()=>{try{bikeFix(sv)}catch(e){console.log('n33b bike',e)}}).observe(sv,{childList:true})}catch(e){console.log('n33b bk',e)}return r}}
/* ---------- 5. 雨林盪藤蔓：三層背景換成有光影的（位置、捲動照原本） ---------- */
const URL33=new Map(),imgURL=(key,vb,w,h,f)=>{if(!URL33.has(key)){const x=`<svg xmlns="${NS}" viewBox="${vb}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax slice">${f()}</svg>`;URL33.set(key,URL.createObjectURL(new Blob([x],{type:'image/svg+xml'})))}return URL33.get(key)};
function vineFix(L,li){if(!ON())return;const st=$o('#vn29st');if(!st)return;const k=st.dataset.w||'day';[...L.children].forEach((sv,i)=>{if(sv.tagName.toLowerCase()!=='svg')return;const h=sv.innerHTML;const rt=li!==1?'mid':/M0 404 Q100 396/.test(h)?'down':/q6 -6 12 0 q6 -6 12 0/.test(h)?'up':'mid';
  const v=li===0?i%2:li===1?1+i%4:1+i%5;const u=imgURL(['vn',li,k,rt,v].join('|'),li===0?'0 0 400 450':'-100 0 600 450',li===0?800:1200,900,()=>A.vineTile(li,k,rt,v));
  const d=document.createElement('div');d.className='vn33t'+(li===0?' far':'');const im=new Image();im.alt='';im.draggable=false;im.src=u;d.appendChild(im);sv.replaceWith(d)})}
if(SCREENS.vine6){const _v=SCREENS.vine6;SCREENS.vine6=function(){const r=_v.apply(this,arguments);try{[0,1,2].forEach(i=>{const L=document.getElementById('vnL'+i);if(!L)return;const f=()=>{try{vineFix(L,i)}catch(e){console.log('n33b vine',e)}};f();new MutationObserver(f).observe(L,{childList:true})})}catch(e){console.log('n33b vn',e)}return r}}
/* ---------- 6. 回收分類：公園、海邊、廚房、教室 ---------- */
function recFix(){const sc=document.getElementById('rcscene');if(!sc||!ON())return;const rt=sc.closest('.rcsort'),k=rt&&rt.dataset.p24,bg=sc.querySelector('.p24rcbg');if(!bg||!/^(park|beach|kitchen|school)$/.test(k||'')||bg.dataset.b33)return;bg.dataset.b33=1;rt.classList.add('b33rc');bg.innerHTML=`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${A.recBG(k).replace(/x="-400"/g,'x="-401"')}</svg>`;sc.querySelectorAll('.gc9rcf').forEach(e=>e.remove())}
if(SCREENS.recyclesort){const _r=SCREENS.recyclesort;SCREENS.recyclesort=function(){const r=_r.apply(this,arguments);try{recFix()}catch(e){console.log('n33b rc',e)}return r}}
/* ---------- 7. 世界大拼圖：地圖放在小探險家的書桌上 ---------- */
if(SCREENS.puzzle9){const _q=SCREENS.puzzle9;SCREENS.puzzle9=function(){const r=_q.apply(this,arguments);try{const h=$o('#screen .pz9');if(h&&ON()&&!h.querySelector('.b33desk')){h.classList.add('b33pz');const d=document.createElement('div');d.className='b33desk';d.setAttribute('aria-hidden','true');h.insertBefore(d,h.firstChild);let last='';
  const fit=()=>{const w=Math.round(d.clientWidth),t=Math.round(d.clientHeight);if(w<60||t<60||last===w+'x'+t)return;last=w+'x'+t;d.innerHTML=`<svg viewBox="0 0 ${w} ${t}" preserveAspectRatio="none">${A.deskBG(w,t)}</svg>`};fit();
  if(typeof ResizeObserver==='function')new ResizeObserver(fit).observe(d);const off=()=>{if(h.style.backgroundImage&&h.style.backgroundImage!=='none')h.style.setProperty('background-image','none','important')};off();new MutationObserver(off).observe(h,{attributes:true,attributeFilter:['style']})}}catch(e){console.log('n33b pz',e)}return r}}
/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n33bcss';css.textContent=`
.i33sway{animation:i33sway 2.3s ease-in-out infinite;transform-box:view-box}@keyframes i33sway{0%,100%{transform:rotate(-2.6deg)}50%{transform:rotate(2.6deg)}}
.i33rip{animation:i33rip 2.2s ease-out infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes i33rip{0%{opacity:0;transform:scale(.4)}35%{opacity:1}100%{opacity:0;transform:scale(1.5)}}
.i33step{animation:i33step .62s ease-in-out infinite}@keyframes i33step{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.4px)}}
.gc9is .gc9istint,.gc9is .gc9israin{display:none!important}
.gc9bk-rain .gc9bktint{background:rgba(70,90,140,.07)!important}.gc9bk-dusk .gc9bktint{background:linear-gradient(180deg,rgba(255,150,100,.16),rgba(255,200,130,.06))!important}
.gc9hb>.gc9hbg{filter:none!important}
.gc9pp .ppletter{z-index:2}.farm svg.bg circle[cx="688.0"][cy="60.0"]{display:none}
.gc9pp .p24wx .sun,.gc9pp .p24wx .rb,.gc9pp .p24wx .cl{display:none!important}
/* 下雪、下雨沒有蝴蝶 */
.postgame[data-p24hood="snow"] .gc9fly svg[data-an="butterfly"],.postgame[data-p24wx="snow"] .gc9fly svg[data-an="butterfly"],.postgame[data-p24wx="rain"] .gc9fly svg[data-an="butterfly"]{display:none!important}
/* 戴安全帽：主角站在公園的桌子後面 */
.bk8hf .b33tb{position:absolute;left:-25%;top:91.5%;width:150%;aspect-ratio:600/300;pointer-events:none}.bk8hf .b33tb svg{display:block;width:100%;height:100%;overflow:visible}.bk8hf:has(.b33tb) .bk8stool{display:none}.gc9hb .bk8hf .b33tb~.bk8hw.off{top:77%;left:60%;animation:none}
.vn29L .vn33t{position:relative;height:100%;aspect-ratio:400/450;flex:none}.vn29L .vn33t img{position:absolute;left:-25%;top:0;width:150%;height:100%;display:block;pointer-events:none}.vn29L .vn33t.far{overflow:hidden}.vn29L .vn33t.far img{left:-.3%;width:100.6%}
/* 農場、浮沉、其他借用章節場景的小遊戲：蓋在背景上那層白霧調淡，顏色才會亮 */
.dball svg.bg rect[x="-400"][opacity=".5"]{opacity:.14}
.rcsort.b33rc .p24rcbg svg{filter:none!important}.rcsort.b33rc .p24rcbg::after{background:radial-gradient(ellipse 30% 58% at 50% 50%,rgba(255,255,255,.5),rgba(255,255,255,0))!important}
.pz9.b33pz{isolation:isolate}.b33desk{position:absolute;left:0;right:0;top:46px;bottom:0;z-index:-1;border-radius:22px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,217,138,.55)}.b33desk svg{display:block;width:100%;height:100%}
/* 飄來飄去的雲不要蓋到舞台、房子、地圖；郵差的小路上不要有人從主角後面走過（只露半個） */
.gc9pz .gc9pza,.gc9rcs .gc9walk,.gc9is .gc9cl,.gc9pp .gc9cl,.gc9pp .gc9walk,[class*="gc9bk-"] .gc9cl{display:none!important}
.postgame .pphouses.b33yard{background-size:cover;background-position:50% 100%;border-radius:22px;margin:0 12px 10px;box-shadow:inset 0 0 0 2px rgba(255,217,138,.55)}
.postgame .pphouses.b33yard.p24route::before{display:none}
.postgame .ppscene{box-shadow:0 0 0 2px rgba(255,217,138,.55)}
@media (max-height:500px){.postgame .pphouses.b33yard{margin:0 0 4px}}
body.lite .i33sway,body.lite .i33rip,body.lite .i33step{animation:none}
@media (prefers-reduced-motion:reduce){.i33sway,.i33rip,.i33step{animation:none}}`;document.head.appendChild(css);
}catch(e){console.log('n33b_bg wire',e)}}).toString()+')()')})();
