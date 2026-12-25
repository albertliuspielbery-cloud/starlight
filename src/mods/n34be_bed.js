/* ================= 3.3 睡前準備重畫（n34be_bed.js，B33）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼 qa/v33/b33/src13/*.js，用 qa/v33/b33/tools/asm13.py 組成，不要直接改。接點：patches/9zzn_b33.py 的 HOOK（n26g_game.js 的 bedGame 一開始先問 window.__b34bed；沒有這個檔就照原本玩）。
 * 五步都是整間畫滿的房間（晚上：窗外藍夜、小燈串亮著，不蓋灰紗）：掛著三件睡衣挑一件（主角全身換上）、洗手台、上廁所和洗手、書桌和地毯上收東西、床邊跟爸爸媽媽和寵物說晚安。
 * 題目、台詞、寶石、存檔、「去刷牙」都用原本的；沒有新台詞、沒有新的錄音。標題木牌顯示「睡前準備」。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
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
const eye=(x,y,rx,ry=rx*1.18,c='#2A1E36')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}"/><ellipse cx="${n(x+rx*.32)}" cy="${n(y-ry*.36)}" rx="${n(rx*.42)}" ry="${n(ry*.4)}" fill="#FFFFFF"/><circle cx="${n(x-rx*.35)}" cy="${n(y+ry*.4)}" r="${n(rx*.18)}" fill="#FFFFFF" opacity=".8"/>`;
const eyes2=(x1,x2,y,rx,ry,c)=>`<g class="blink" style="transform-origin:${n((x1+x2)/2)}px ${n(y)}px;transform-box:view-box">${eye(x1,y,rx,ry,c)}${eye(x2,y,rx,ry,c)}</g>`;
const happyEyes=(x1,x2,y,w,c='#2A1E36')=>SL(`M${n(x1-w)} ${n(y+w*.4)} Q${n(x1)} ${n(y-w*.7)} ${n(x1+w)} ${n(y+w*.4)} M${n(x2-w)} ${n(y+w*.4)} Q${n(x2)} ${n(y-w*.7)} ${n(x2+w)} ${n(y+w*.4)}`,c,w*.5);
const cheek=(x,y,r=3.4,op=.55)=>E(x,y,r,r*.62,'#FF9FB0',` opacity="${op}"`);
const smile=(x,y,w=4,h=3,c='#5A2A3A',sw=1.6)=>SL(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h)} ${n(x+w)} ${n(y)}`,c,sw);
const openM=(x,y,w=4,h=4,c='#6A2A3A')=>P(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h*1.6)} ${n(x+w)} ${n(y)}Z`,c)+E(x,y+h*.75,w*.45,h*.3,'#FF8FA0');
const G0=typeof window!=='undefined'?window:globalThis;

/* ---- 晚上（真的時間 19 點以後）：窗外亮亮的藍夜、小燈串亮著、牆和地板溫暖的燈光色；人、寵物、家具不蓋東西 ---- */
const NT=()=>{try{const s=typeof rtSlot==='function'?rtSlot():'';return s==='night'||s==='late'}catch(e){return false}};
// 窗玻璃裡的夜景：左上 x,y、寬 w、高 h（外面自己剪形狀）
const skyNt=(x,y,w,h)=>{const g=uid('nk');const S=[[.12,.14,1.3],[.3,.3,1],[.46,.12,1.5],[.2,.5,1],[.6,.36,1.1],[.88,.5,1.3],[.52,.54,.9],[.9,.1,1]];const q=Math.min(w,h);
 return `<defs>${lg(g,[[0,'#3450B4'],[.62,'#6C8CE4'],[1,'#F2C2E2']])}${rg(g+'m',[[0,'#FFF6D0',.6],[1,'#FFF6D0',0]])}<mask id="${g}k"><rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#fff"/><circle cx="${n(x+w*.76+q*.07)}" cy="${n(y+h*.26-q*.05)}" r="${n(q*.105)}" fill="#000"/></mask></defs>`+R(x,y,w,h,`url(#${g})`)+S.map(([a,b,r],i)=>i%3?C(x+w*a,y+h*b,r*Math.max(.8,q/110),'#FFF6D8',' opacity=".85"'):P(starP(x+w*a,y+h*b,3.6*Math.max(.8,q/110),1,4),'#FFF6D8')).join('')+C(x+w*.76,y+h*.26,q*.3,`url(#${g}m)`)+`<g mask="url(#${g}k)">${C(x+w*.76,y+h*.26,q*.13,'#FFF1B8')}</g>`+
 E(x+w*.28,y+h*.42,w*.15,h*.05,'#A9B8F4',' opacity=".8"')+E(x+w*.35,y+h*.38,w*.09,h*.06,'#A9B8F4',' opacity=".8"')+P(`M${n(x)} ${n(y+h*.76)} Q${n(x+w*.3)} ${n(y+h*.52)} ${n(x+w*.62)} ${n(y+h*.74)} Q${n(x+w*.84)} ${n(y+h*.6)} ${n(x+w)} ${n(y+h*.7)} V${n(y+h)} H${n(x)}Z`,'#6C84D8')+P(`M${n(x)} ${n(y+h*.9)} Q${n(x+w*.5)} ${n(y+h*.74)} ${n(x+w)} ${n(y+h*.92)} V${n(y+h)} H${n(x)}Z`,'#4C66C0')+
 T(x+w*.3,y+h*.84,Math.max(.7,q/110),P('M-8 0 V-9 L0 -16 L8 -9 V0Z','#8A84DC')+R(-2.6,-8,5.2,5.4,'#FFE27A',1))}; // 遠遠的小房子亮著燈
// 小燈串：一段 x1～x2 垂 sag，k 顆
const lampStr=(x1,x2,y,sag,k,s=1)=>{const g=uid('ls'),CC=['#FFE27A','#FFB6D8','#BFE4FF','#C8F2C4','#FFD0A0'];const Y=q=>y+Math.sin(q*Math.PI)*sag;let o=`<defs>${rg(g,[[0,'#FFF2B4',.9],[.35,'#FFEBA0',.4],[1,'#FFE490',0]])}</defs>`+SL(Array.from({length:17},(_,i)=>`${i?'L':'M'}${n(x1+(x2-x1)*i/16)} ${n(Y(i/16))}`).join(' '),'#C99A6A',1.6);for(let i=0;i<k;i++){const q=(i+.5)/k,x=x1+(x2-x1)*q;o+=T(x,Y(q),s,C(0,9,20,`url(#${g})`)+R(-2.6,0,5.2,4,'#B9834F',1)+E(0,9,4.4,6,CC[i%5])+E(-1.3,7.4,1.3,2,'#FFFFFF',' opacity=".85"'))}return o};
// 牆上一圈暖暖的燈光、地板中間亮
const glowNt=(x,y,rx,ry,op=.7)=>{const g=uid('gn');return `<defs>${rg(g,[[0,'#FFF0B0',op],[.4,'#FFE79C',op*.5],[1,'#FFDF90',0]])}</defs>`+E(x,y,rx,ry,`url(#${g})`)};

/* ---- 睡前準備：晚上的房間和浴室、家具（座標＝畫面的 px；s＝大小） ---- */
const hrt=(x,y,r)=>`M${n(x)} ${n(y+r)} C${n(x-r*1.5)} ${n(y)} ${n(x-r*.9)} ${n(y-r*1.1)} ${n(x)} ${n(y-r*.35)} C${n(x+r*.9)} ${n(y-r*1.1)} ${n(x+r*1.5)} ${n(y)} ${n(x)} ${n(y+r)}Z`;
const G3=(st,...a)=>{const g=uid('g');return [`<defs>${lg(g,st,...a)}</defs>`,`url(#${g})`]};   // [定義, 用法]
const GP=(d,c1,c2,ex='')=>{const [a,b]=G3([[0,c1],[1,c2]]);return a+P(d,b,ex)};
const GR3=(x,y,w,h,c1,c2,rx,ex='')=>{const [a,b]=G3([[0,c1],[1,c2]]);return a+R(x,y,w,h,b,rx,ex)};
const DOTL=(d,c='#FFFFFF',w=2,op=.8)=>SL(d,c,w,` stroke-dasharray="${n(w*2.6)} ${n(w*2.8)}" opacity="${op}"`);
// 她房間的牆是什麼顏色就用什麼顏色（晚上燈光照著的樣子，跟 9zzn 的 WALLN 一樣）
const WN={pink:['#FFD9C6','#FFC6BF','#FF9FB2','#F6A3B4','#FFC4CB'],blue:['#CFDFFF','#B7CFFC','#FFF0A8','#93B2EE','#BCD0FB'],mint:['#D6F4DE','#BCEACF','#8FDCB9','#86CDA8','#C2EBD2'],purple:['#E4D2FF','#D0BAFC','#B294FA','#A98EE8','#D4C0FC'],rainbow:['#FFF0E6','#FFE2DE','#FFC24D','#F2B8CC','#FFD9E2'],b81navy:['#C6DAFC','#AAC6F6','#FFFFFF','#5F86D2','#7FA2E4']};
const boyH=()=>{try{return window.HERO==='prince'}catch(e){return false}};
const wallN=()=>{let k='';try{k=roomGet('wall')}catch(e){}return WN[k]||(boyH()?WN.b81navy:WN.pink)};
const BEDC={basic:['#FFB3D1','#FF8DBB'],canopy:['#D2BBFF','#B294F2'],star:['#6E74DC','#4F54BE'],cloud:['#CFE2FF','#A6C6F8'],b81bed:['#7FA6EC','#5580D6']};
const bedCol=()=>{let k='';try{k=roomGet('bed')}catch(e){}return BEDC[k]||(boyH()?BEDC.b81bed:BEDC.basic)};
/* 窗戶＋窗簾（晚上）：中心 x、上緣 y */
const winN=(x,y,w,h,cu)=>{const X=x-w/2,g=uid('w');return R(X-9,y-9,w+18,h+18,'#E9C9A4',12)+R(X-6,y-6,w+12,h+12,'#FFFFFF',10)+`<clipPath id="${g}"><rect x="${n(X)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6"/></clipPath><g clip-path="url(#${g})">${skyNt(X,y,w,h)}</g>`+R(x-2.5,y,5,h,'#FFFFFF')+R(X,y+h*.5-2.5,w,5,'#FFFFFF')+R(X-15,y+h+7,w+30,10,'#F0C08C',5)+R(X-15,y+h+7,w+30,4,'#FFDDB4',2)+
 [-1,1].map(q=>{const a=x+q*(w/2+16),b=x+q*w*.2;return GP(`M${n(a)} ${n(y-14)} H${n(b)} Q${n(x+q*w*.3)} ${n(y+h*.42)} ${n(x+q*(w/2-2))} ${n(y+h*.6)} Q${n(x+q*(w/2-6))} ${n(y+h*.84)} ${n(x+q*(w/2+1))} ${n(y+h+5)} H${n(a)}Z`,lt(cu,.18),dk(cu,.06))+[.32,.4].map(k=>SL(`M${n(x+q*w*k)} ${n(y-8)} Q${n(x+q*w*(k+.06))} ${n(y+h*.36)} ${n(x+q*(w/2+3))} ${n(y+h*.55)}`,lt(cu,.45),2.2,' opacity=".6"')).join('')+C(x+q*(w/2+2),y+h*.6,6,'#FFD87A')+C(x+q*(w/2+1),y+h*.59,2,'#FFF3C4')}).join('')+R(X-26,y-20,w+52,7,'#D89A66',3.5)+C(X-26,y-16.5,6,'#FFD45E')+C(X+w+26,y-16.5,6,'#FFD45E')};
/* 房間底：牆（壁紙）、小燈串、腰板、木地板、地毯。fy＝牆和地板的交界；rug＝[x,y,rx,ry] */
function bedBG(W,H,fy,s,o={}){const off=o.off,c=off?['#5A68C6','#8590E2','#C9CEF8','#6E7AD2','#8F9AE8']:wallN(),g=uid('br'),b=boyH();let d=`<defs>${lg(g+'a',[[0,c[0]],[1,c[1]]])}${lg(g+'f',off?[[0,'#8E88D0'],[1,'#6F6ABC']]:[[0,'#EDC28C'],[1,'#CF9660']])}${lg(g+'c',[[0,lt(c[4],.1)],[1,c[3]]])}</defs>`+R(0,0,W,fy+2,`url(#${g}a)`);
 for(let x=8*s;x<W;x+=46*s)d+=R(x,0,20*s,fy,'#FFFFFF',0,` opacity="${off?.07:.22}"`);
 {let i=0;for(let y=30*s;y<fy-70*s;y+=50*s)for(let x=(i++%2?64:18)*s;x<W;x+=92*s)d+=(i%2?(b||off?P(star5(x,y,6*s),'#FFE27A',' opacity=".8"'):P(hrt(x,y,5*s),c[2],' opacity=".6"')):P(starP(x,y,6*s,2*s,4),'#FFFFFF',' opacity=".85"'))}
 if(!off)d+=glowNt(W*.5,fy*.55,W*.62,fy*.6,.5);
 const cv=(o.cv||66)*s;d+=R(0,fy-cv,W,cv,`url(#${g}c)`)+R(0,fy-cv-6*s,W,9*s,off?'#D9DDFC':'#FFFFFF',3)+R(0,fy-cv+2*s,W,2*s,c[3],0,' opacity=".6"');for(let x=8*s;x<W;x+=74*s)d+=`<rect x="${n(x)}" y="${n(fy-cv+12*s)}" width="${n(60*s)}" height="${n(cv-30*s)}" rx="${n(8*s)}" fill="none" stroke="#FFFFFF" stroke-width="${n(2.4*s)}" opacity=".6"/>`;
 d+=R(0,fy-9*s,W,11*s,off?'#D9DDFC':'#FFFFFF')+R(0,fy+1,W,H-fy,`url(#${g}f)`);{let y=fy+2,h=13*s,i=0;while(y<H){d+=R(0,y,W,1.6,off?'#565096':'#A96F3C',0,' opacity=".3"');for(let x=(i%2?-30:50)*s;x<W;x+=(120*s+h))d+=R(x,y,1.6,h,off?'#565096':'#A96F3C',0,' opacity=".22"');y+=h;h*=1.22;i++}}
 if(o.rug){const [x,y,rx,ry]=o.rug,q=b?['#5F86D2','#A9C2F0','#D5E2FA','#FFE27A']:['#FF93BE','#FFC3DA','#FFE6EF','#FF93BE'];d+=glowNt(x,y,rx*1.5,ry*1.9,.75)+E(x,y+4*s,rx+5*s,ry+4*s,'#7A4A2A',' opacity=".16"')+E(x,y,rx,ry,q[0])+E(x,y,rx-9*s,ry-7*s,q[1])+`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx-9*s)}" ry="${n(ry-7*s)}" fill="none" stroke="#FFFFFF" stroke-width="${n(3*s)}" stroke-dasharray="${n(8*s)} ${n(8*s)}" opacity=".9"/>`+E(x,y,rx*.62,ry*.58,q[2]);for(let i=0;i<10;i++){const a=i*Math.PI/5+.3;d+=P(b?star5(x+rx*.78*Math.cos(a),y+ry*.76*Math.sin(a),5*s):hrt(x+rx*.78*Math.cos(a),y+ry*.76*Math.sin(a),4.6*s),q[3])}}
 {const k=Math.max(2,Math.round(W/(210*s)));for(let i=0;i<k;i++)d+=lampStr(W/k*i-3,W/k*(i+1)+3,o.sy||5*s,17*s,Math.max(4,Math.round(W/k/(34*s))),.95*s)}
 return d}
/* 床頭櫃＋檯燈（亮著） */
const lampTb=(x,by,s,b)=>T(x,by,s,glowNt(0,-104,120,104,.85)+shd(0,1,38,5,.18)+GR3(-34,-62,68,60,'#EBC08A','#C99058',7)+R(-38,-68,76,10,'#F6D5A4',5)+[-50,-26].map(y=>`<rect x="-26" y="${y}" width="52" height="19" rx="5" fill="#FFE3BC" stroke="#C99058" stroke-width="1.6"/>`+C(0,y+9.5,3,'#FFC24D')).join('')+R(-27,-3,8,6,'#A87040',2)+R(19,-3,8,6,'#A87040',2)+
 E(0,-70,17,4.4,b?'#5A8CE0':'#B99CF2')+R(-3,-92,6,22,b?'#7FA6E8':'#CDB6F8',3)+GP('M-18 -124 H18 L28 -90 Q0 -84 -28 -90Z','#FFF3BE','#FFD56A')+SL('M-27 -91 Q0 -85 27 -91',b?'#7FA6E8':'#FF9CC4',3.4)+hi(-10,-110,3,9,.7,14));
/* 牆上的架子＋東西 */
const shelfN=(x,y,s,b)=>T(x,y,s,R(-62,0,124,9,'#E2A96A',4.5)+R(-62,0,124,4,'#F6D09A',2)+P('M-48 9v7q0 3 3 3h2l8 -10Z M48 9v7q0 3 -3 3h-2l-8 -10Z','#B87F48')+[[-50,-32,11,'#FF8FAB'],[-38,-28,10,'#8ED8F4'],[-27,-34,11,'#FFD27A'],[-15,-26,9,'#A8E08C']].map(([a,t,w,c])=>R(a,t,w,-t,c,2)+R(a+w*.25,t+5,w*.5,3,'#FFFFFF',1,' opacity=".8"')).join('')+T(14,0,1,P('M-10 -13 H10 L8 0 H-8Z',b?'#7FA6E8':'#FF9F7E')+R(-11,-16,22,5,lt(b?'#7FA6E8':'#FF9F7E',.35),2)+[[-6,-24,-26],[6,-25,26],[0,-30,0]].map(([a,q,r])=>E(a,q,4,9,'#7CC86E',` transform="rotate(${r} ${a} ${q})"`)).join(''))+C(44,-13,13,'#FFF0B0',' opacity=".5"')+P(star5(44,-12,11),'#FFD45E')+hi(41,-15,2.4,1.6,.8));
const picN=(x,y,w,h,inn,c='#E8B06A')=>SL(`M${n(x-w*.2)} ${n(y)} L${n(x)} ${n(y-h*.24)} L${n(x+w*.2)} ${n(y)}`,'#C99A6A',1.8)+C(x,y-h*.24,3,'#FFD45E')+R(x-w/2,y,w,h,c,8)+R(x-w/2+5,y+5,w-10,h-10,'#FFFDF4',5)+inn;
const moonPic=(x,y,r)=>`<path d="M${n(x+r*.35)} ${n(y-r)} A${n(r)} ${n(r)} 0 1 0 ${n(x+r)} ${n(y+r*.42)} A${n(r*.82)} ${n(r*.82)} 0 0 1 ${n(x+r*.35)} ${n(y-r)}Z" fill="#FFD45E"/>`;
/* 正面看的床：x 中心、by 床尾的地上、w 床寬、h 床頭到床尾的高。back＝床頭板、枕頭；front＝棉被（人畫在兩層中間） */
function bedF(x,by,w,h){const [c1,c2]=bedCol(),b=boyH(),X=k=>x+w*k,Y=k=>by-h*k,z=w/200;const wd='#E6B27A',w2='#B97F48';
 const back=shd(x,by-2,w*.62,h*.055,.2)+GP(`M${n(X(-.52))} ${n(Y(.2))} V${n(Y(.84))} Q${n(X(-.52))} ${n(Y(.95))} ${n(X(-.4))} ${n(Y(.95))} Q${n(X(-.2))} ${n(Y(1.06))} ${n(x)} ${n(Y(1.06))} Q${n(X(.2))} ${n(Y(1.06))} ${n(X(.4))} ${n(Y(.95))} Q${n(X(.52))} ${n(Y(.95))} ${n(X(.52))} ${n(Y(.84))} V${n(Y(.2))}Z`,lt(wd,.12),w2)+P(`M${n(X(-.45))} ${n(Y(.4))} V${n(Y(.82))} Q${n(X(-.45))} ${n(Y(.9))} ${n(X(-.37))} ${n(Y(.9))} Q${n(X(-.18))} ${n(Y(1))} ${n(x)} ${n(Y(1))} Q${n(X(.18))} ${n(Y(1))} ${n(X(.37))} ${n(Y(.9))} Q${n(X(.45))} ${n(Y(.9))} ${n(X(.45))} ${n(Y(.82))} V${n(Y(.4))}Z`,'#F7D3A2')+
  P(b?star5(x,Y(.955),11*z):hrt(x,Y(.95),9*z),b?'#FFD45E':'#FF8FB8')+[-1,1].map(q=>GR3(X(q*.5)-8*z,Y(.93),16*z,h*.7,'#F2C48C','#BC824A',7*z)+C(X(q*.5),Y(.945),11*z,'#F6CF9C')+hi(X(q*.5)-3*z,Y(.945)-4*z,3.4*z,2.2*z,.65)).join('')+
  // 床墊、枕頭
  R(X(-.47),Y(.66),w*.94,h*.3,'#FFFFFF',14*z)+GP(`M${n(X(-.36))} ${n(Y(.88))} Q${n(x)} ${n(Y(.94))} ${n(X(.36))} ${n(Y(.88))} Q${n(X(.43))} ${n(Y(.76))} ${n(X(.36))} ${n(Y(.61))} Q${n(x)} ${n(Y(.57))} ${n(X(-.36))} ${n(Y(.61))} Q${n(X(-.43))} ${n(Y(.76))} ${n(X(-.36))} ${n(Y(.88))}Z`,'#FFFFFF',b?'#DCE8FC':'#FFE9F1')+DOTL(`M${n(X(-.32))} ${n(Y(.85))} Q${n(x)} ${n(Y(.905))} ${n(X(.32))} ${n(Y(.85))}`,b?'#A9C2F0':'#FFB6D2',2*z);
 // 棉被：上緣 .56，往床尾變寬，垂到地上
 const top=.565,q=`M${n(X(-.485))} ${n(Y(top))} Q${n(x)} ${n(Y(top+.035))} ${n(X(.485))} ${n(Y(top))} L${n(X(.555))} ${n(Y(.26))} V${n(Y(.075))} Q${n(X(.555))} ${n(Y(.05))} ${n(X(.52))} ${n(Y(.05))} H${n(X(-.52))} Q${n(X(-.555))} ${n(Y(.05))} ${n(X(-.555))} ${n(Y(.075))} V${n(Y(.26))}Z`;
 let st='';const r=rng(9);for(let i=0;i<5;i++)for(let j=0;j<4;j++){const px=X(-.4+i*.2+(j%2?.1:0)),py=Y(.46-j*.115);if(px>X(.5))continue;st+=(i+j)%2?P(star5(px,py,6.4*z),'#FFE79A'):b?P(starP(px,py,6*z,2*z,4),'#FFFFFF',' opacity=".9"'):P(hrt(px,py,5*z),'#FFFFFF',' opacity=".85"')}
 const front=R(X(-.5),by-h*.075,13*z,h*.075,w2,3*z)+R(X(.5)-13*z,by-h*.075,13*z,h*.075,w2,3*z)+GP(q,lt(c1,.12),c2)+(()=>{const u=uid('bk');return `<defs>${rg(u,[[0,'#FFFFFF',.3],[1,'#FFFFFF',0]])}</defs>`+E(x,Y(.39),w*.34,h*.2,`url(#${u})`)})()+SL(`M${n(X(-.555))} ${n(Y(.262))} Q${n(x)} ${n(Y(.225))} ${n(X(.555))} ${n(Y(.262))}`,dk(c2,.1),2.4*z,' opacity=".35"')+st+DOTL(`M${n(X(-.53))} ${n(Y(.085))} H${n(X(.53))}`,'#FFFFFF',2.4*z,.8);
 // 反摺的白邊
 const fold=GP(`M${n(X(-.49))} ${n(Y(top+.012))} Q${n(x)} ${n(Y(top+.05))} ${n(X(.49))} ${n(Y(top+.012))} L${n(X(.505))} ${n(Y(top-.085))} Q${n(x)} ${n(Y(top-.045))} ${n(X(-.505))} ${n(Y(top-.085))}Z`,'#FFFFFF',b?'#E6EEFC':'#FFEEF4')+DOTL(`M${n(X(-.485))} ${n(Y(top-.06))} Q${n(x)} ${n(Y(top-.02))} ${n(X(.485))} ${n(Y(top-.06))}`,b?'#A9C2F0':'#FFB6D2',2*z);
 return {back,front:front+fold,py:Y(.74),ty:Y(top)}}
/* 側面看的床（房間裡的家具） */
function bedS(x,by,s){const [c1,c2]=bedCol(),b=boyH();return T(x,by,s,shd(0,0,150,9,.18)+GP('M-150 0 V-128 Q-150 -164 -118 -164 Q-104 -182 -84 -166 V0Z','#F0C592','#BC824A')+P(b?star5(-117,-132,13):hrt(-117,-132,11),b?'#FFD45E':'#FF8FB8')+R(-146,-64,290,48,'#FFFFFF',14)+GP('M-122 -104 Q-122 -120 -104 -120 H-58 Q-42 -120 -44 -104 L-46 -84 Q-46 -72 -60 -72 H-104 Q-120 -72 -120 -84Z','#FFFFFF',b?'#DCE8FC':'#FFE4EE')+GP('M-76 -78 Q-20 -96 60 -86 Q120 -80 140 -76 V-22 Q140 -12 128 -12 H-64 Q-76 -12 -76 -22Z',lt(c1,.1),c2)+GP('M-84 -80 Q-30 -100 -14 -94 Q-24 -54 -18 -12 H-66 Q-78 -12 -78 -24Z','#FFFFFF',b?'#E6EEFC':'#FFEEF4')+[[20,-62],[64,-40],[108,-60],[30,-30]].map(([a,q],i)=>i%2?P(star5(a,q,8),'#FFE79A'):P(hrt(a,q,6.4),'#FFFFFF',' opacity=".85"')).join('')+GR3(132,-100,18,100,'#F0C592','#BC824A',8)+C(141,-104,10,'#F2C48C')+R(-146,-14,284,10,'#C98F58',5))}
/* 書桌＋椅子＋小檯燈：桌面 y＝by-118s */
const deskN=(x,by,s,b)=>T(x,by,s,shd(0,0,128,8,.18)+R(-118,-108,12,108,'#C08650',4)+R(106,-108,12,108,'#C08650',4)+GR3(20,-108,94,72,'#F0C592','#CC945C',6)+[-102,-70].map(y=>`<rect x="28" y="${y}" width="78" height="26" rx="6" fill="#FFE6C2" stroke="#CC945C" stroke-width="2"/>`+C(67,y+13,4,'#FFC24D')).join('')+GR3(-128,-122,256,16,'#FFD9A6','#E2A96A',8)+
 T(-46,0,1,GP('M-34 -62 Q-36 -112 0 -112 Q36 -112 34 -62Z',b?'#A9C6FA':'#FFC0DA',b?'#7FA6EC':'#FF9CC2')+P(b?star5(0,-88,9):hrt(0,-88,8),'#FFFFFF')+R(-37,-66,74,13,b?'#8FB2F2':'#FFAACB',6)+SL('M-28 -54 L-32 0 M28 -54 L32 0','#C08650',7)));
/* 書包（正面、上蓋打開）：0 點在底部中間，高 150 */
function bagN(x,by,s,o={}){const b=boyH(),c=b?'#6FA0F0':'#FF8FB4',d=b?'#4A78D8':'#EE6C98',l=lt(c,.45);return T(x,by,s,shd(0,1,72,8,.2)+SL('M-22 -138 Q-22 -168 0 -168 Q22 -168 22 -138',d,9)+GP('M-62 -20 Q-74 -128 -44 -140 Q0 -150 44 -140 Q74 -128 62 -20 Q62 0 42 0 H-42 Q-62 0 -62 -20Z',c,d)+E(0,-131,45,11,dk(d,.38))+(o.n?[...Array(o.n)].map((_,i)=>R(-34+i*17,-146-(i%2)*6,15,24,['#FFD45E','#8ED8F4','#A8E08C','#C6ADF8'][i%4],3)).join(''):'')+P('M-52 -126 Q0 -114 52 -126 L54 -108 Q0 -94 -54 -108Z',l)+DOTL('M-48 -112 Q0 -99 48 -112','#FFFFFF',2.4,.9)+
 GP('M-42 -66 Q0 -58 42 -66 V-20 Q42 -10 30 -10 H-30 Q-42 -10 -42 -20Z',l,c)+SL('M-42 -58 Q0 -49 42 -58','#FFFFFF',2.6,' opacity=".85"')+R(-6,-60,12,15,'#FFD45E',4)+P(star5(0,-30,11),'#FFF3B8')+GP('M-62 -70 Q-80 -66 -78 -34 Q-76 -14 -62 -14Z',c,d)+GP('M62 -70 Q80 -66 78 -34 Q76 -14 62 -14Z',c,d)+hi(-46,-96,5,20,.45,8))}
/* 玩具箱（打開） */
function boxN(x,by,s,o={}){const b=boyH(),c=b?'#7FB4F4':'#FFB0CE',d=b?'#5A8CE0':'#F285B0';return T(x,by,s,shd(0,1,88,9,.2)+GP('M-84 -96 Q-90 -142 -76 -150 H76 Q90 -142 84 -96Z',lt(c,.25),c)+P(b?star5(0,-122,12):hrt(0,-122,10),'#FFFFFF')+R(-84,-102,168,18,dk(d,.4),6)+(o.n?[...Array(o.n)].map((_,i)=>C(-48+i*32,-94-(i%2)*4,15,['#FFD45E','#8ED8F4','#A8E08C','#C6ADF8'][i%4])).join(''):'')+GP('M-84 -88 H84 L76 -12 Q75 0 62 0 H-62 Q-75 0 -76 -12Z',c,d)+R(-90,-94,180,14,lt(c,.4),7)+[-44,0,44].map((a,i)=>P(star5(a,-42,i===1?17:11),'#FFF3B8')).join('')+DOTL('M-74 -72 H74','#FFFFFF',2.4,.8)+hi(-66,-48,4,20,.45,4))}
// 要收的東西（0 點在底部中間，高大約 60～80）
const IT3={pencil:()=>shd(0,1,46,5,.18)+GR3(-46,-38,92,37,'#A6DCFF','#5AA8E8',18)+DOTL('M-36 -27 H34','#FFFFFF',2.6,.95)+R(30,-33,9,13,'#FFD45E',3)+P(star5(-6,-14,8),'#FFF3B8')+R(-30,-52,9,18,'#FFC24D',2)+P('M-30 -52 L-25.500 -62 L-21 -52Z','#FFE4C4')+R(-14,-49,9,15,'#FF8FAB',2)+P('M-14 -49 L-9.500 -59 L-5 -49Z','#FFE4C4')+hi(-28,-31,9,2.4,.7),
 bottle:()=>shd(0,1,26,4,.18)+SL('M-20 -62 Q-44 -44 -26 -14','#FFC24D',4)+GR3(-22,-66,44,66,'#BDEBFF','#5FB4EC',15)+R(-22,-46,44,20,'#FFFFFF',0,' opacity=".65"')+P(star5(0,-36,8),'#FFC24D')+GP('M-23 -64 Q-23 -86 0 -86 Q23 -86 23 -64Z','#FF9CC4','#F0709E')+R(-25,-68,50,8,'#FFC2DA',4)+SL('M2 -86 V-96 Q2 -102 9 -102 H16','#FFFFFF',5.500)+SL('M2 -86 V-96 Q2 -102 9 -102 H16','#8ED8F4',2.6)+SL('M-13 -56 V-10','#FFFFFF',3.4,' opacity=".75"')+hi(-10,-76,5,3,.7,-20),
 books:()=>shd(0,1,46,5,.18)+[['#FF8FAB',-42,84],['#8ED0F6',-38,78],['#FFD27A',-41,80]].map(([c,a,w],i)=>GR3(a,-18-i*19,w,18,lt(c,.15),c,4)+R(a+w-14,-15-i*19,11,12,'#FFFDF4',1)+SL(`M${a+8} ${-13-i*19} V${-5-i*19}`,'#FFFFFF',2.4,' opacity=".8"')).join('')+P(star5(-8,-47,6),'#FFFFFF',' opacity=".9"'),
 book:()=>shd(0,1,48,5,.18)+P('M0 -8 Q-24 -20 -50 -12 V-58 Q-24 -66 0 -54 Q24 -66 50 -58 V-12 Q24 -20 0 -8Z','#8E7AE0')+P('M0 -12 Q-22 -23 -45 -16 V-59 Q-22 -66 0 -55Z','#FFFDF6')+P('M0 -12 Q22 -23 45 -16 V-59 Q22 -66 0 -55Z','#FFF4DC')+C(-23,-42,9,'#FFD45E')+SL('M-36 -26 Q-22 -31 -8 -25','#A8E08C',3.4)+[[-49,-46],[-41,-38],[-33,-30]].map(([a])=>SL(`M9 ${a+2} Q22 ${a-5} 37 ${a-1}`,'#D8B8E8',2.6)).join(''),
 teddy:()=>shd(0,1,32,5,.18)+E(0,-22,24,22,'#D9A06B')+C(-17,-78,10,'#C98A5A')+C(17,-78,10,'#C98A5A')+C(-17,-78,5,'#F2C6A0')+C(17,-78,5,'#F2C6A0')+C(0,-62,25,'#D9A06B')+E(0,-54,12,9,'#F6DEC4')+eye(-9,-65,3.2)+eye(9,-65,3.2)+E(0,-58,3.6,2.6,'#6A3A2A')+smile(0,-53,4,3)+cheek(-16,-56,4)+cheek(16,-56,4)+E(0,-20,14,13,'#F6DEC4')+E(-24,-30,8,12,'#C98A5A',' transform="rotate(30 -24 -30)"')+E(24,-30,8,12,'#C98A5A',' transform="rotate(-30 24 -30)"')+E(-16,-4,11,7,'#C98A5A')+E(16,-4,11,7,'#C98A5A')+P('M-10 -38 L0 -33 L10 -38 V-28 L0 -33 L-10 -28Z','#FF8FAB'),
 ball:()=>{const g=uid('bl');return `<defs>${rg(g,[[0,'#FFB0C4'],[1,'#FF6F96']],.36,.3,.8)}</defs>`+shd(0,1,30,5,.18)+C(0,-32,32,`url(#${g})`)+SL('M-31 -38 Q0 -18 31 -38','#FFFFFF',7)+P(star5(0,-34,12),'#FFE27A')+hi(-13,-50,8,5,.65,-30)},
 car:()=>shd(0,1,48,5,.18)+GP('M-48 -14 Q-50 -34 -34 -36 L-22 -56 Q-18 -60 -10 -60 H14 Q22 -60 27 -54 L36 -36 Q50 -34 48 -14Z','#FF9A6A','#F06A4A')+P('M-24 -37 L-15 -52 H-2 V-37Z M4 -37 V-52 H14 Q19 -52 22 -48 L28 -37Z','#D6F2FF')+R(-50,-18,100,7,'#FFD45E',3)+[-26,26].map(a=>C(a,-11,12,'#4A3A5A')+C(a,-11,5,'#E8E0F4')).join('')+hi(-30,-29,8,2.6,.6),
 yoyo:()=>shd(0,1,26,5,.18)+SL('M0 -28 Q22 -84 6 -92 Q-10 -96 -6 -80','#8E7AE0',3)+C(0,-28,28,'#7FC8F4')+C(0,-28,20,'#B8E6FF')+P(star5(0,-28,12),'#FFD45E')+hi(-10,-42,7,4,.7,-30)};
/* ---------- 浴室（同一個家、晚上） ---------- */
function bathN(W,H,fy,s,o={}){const g=uid('ba');let d=`<defs>${lg(g+'a',[[0,'#D9EEFF'],[1,'#EFE6FF']])}${lg(g+'f',[[0,'#BFE6F2'],[1,'#96CCE0']])}</defs>`+R(0,0,W,fy+2,`url(#${g}a)`);
 const a=44*s;let p='';for(let j=0;j*a<fy;j++)for(let i=0;i*a<W+a;i++)p+=`M${n(i*a+3)} ${n(j*a+3)}h${n(a-6)}v${n(a-6)}h${n(6-a)}Z`;d+=P(p,'#FFFFFF',' opacity=".42"');const r=rng(17),cs=['#FFD3E4','#FFEDB8','#CFF0DA','#BFE0FA'];for(let j=0;j*a<fy-60*s;j++)for(let i=0;i*a<W;i++)if(r()<.09)d+=R(i*a+3,j*a+3,a-6,a-6,cs[(i+j)%4],7*s,' opacity=".9"');
 d+=glowNt(W*.5,fy*.5,W*.6,fy*.6,.6)+R(0,fy-34*s,W,30*s,'#FFFFFF',0,' opacity=".75"')+[...Array(Math.ceil(W/(30*s)))].map((_,i)=>P(`M${n(i*30*s)} ${n(fy-19*s)}l${n(10*s)} ${n(-9*s)}l${n(10*s)} ${n(9*s)}l${n(-10*s)} ${n(9*s)}Z`,i%2?'#FFC6DA':'#A9DBF2')).join('')+R(0,fy-5*s,W,8*s,'#FFFFFF');
 d+=R(0,fy+2,W,H-fy,`url(#${g}f)`);let l='';const vx=W/2;for(let i=-9;i<=9;i++)l+=`M${n(vx+i*70*s)} ${n(fy+2)}L${n(vx+i*150*s)} ${n(H)}`;let y=fy+18*s,h=20*s;while(y<H){l+=`M0 ${n(y)}H${n(W)}`;h*=1.3;y+=h}d+=SL(l,'#FFFFFF',1.8,' opacity=".5"');
 if(o.rug){const [x,y1,rx,ry]=o.rug;d+=glowNt(x,y1,rx*1.4,ry*1.8,.6)+E(x,y1+4*s,rx+4*s,ry+3*s,'#3A6A8A',' opacity=".14"')+E(x,y1,rx,ry,boyH()?'#7FA6EC':'#FF9CC4')+E(x,y1,rx-8*s,ry-6*s,boyH()?'#CFE0FC':'#FFD6E6')+`<ellipse cx="${n(x)}" cy="${n(y1)}" rx="${n(rx-8*s)}" ry="${n(ry-6*s)}" fill="none" stroke="#FFFFFF" stroke-width="${n(3*s)}" stroke-dasharray="${n(8*s)} ${n(8*s)}"/>`}
 {const k=Math.max(2,Math.round(W/(210*s)));for(let i=0;i<k;i++)d+=lampStr(W/k*i-3,W/k*(i+1)+3,5*s,17*s,Math.max(4,Math.round(W/k/(34*s))),.95*s)}
 return d}
/* 洗手台：木櫃＋白色台面＋水龍頭；台面 y＝by-150s。o.on 開水 */
const vanN=(x,by,s,o={})=>T(x,by,s,shd(0,1,112,9,.18)+GR3(-104,-132,208,128,boyH()?'#D6E6FF':'#FFE0EC',boyH()?'#9DBFF4':'#F6B6CE',14)+[-52,52].map(a=>`<rect x="${a-44}" y="-112" width="88" height="94" rx="10" fill="${boyH()?'#F2F7FF':'#FFF1F6'}" stroke="${boyH()?'#7FA6E8':'#F09CBC'}" stroke-width="2.4"/>`+C(a+(a<0?32:-32),-66,5,'#FFC24D')+P(boyH()?star5(a,-66,11):hrt(a,-66,10),boyH()?'#A9C6FA':'#FFC2D8')).join('')+R(-92,-6,14,8,boyH()?'#6F92D0':'#D88AA8',3)+R(78,-6,14,8,boyH()?'#6F92D0':'#D88AA8',3)+GR3(-116,-152,232,24,'#FFFFFF','#DCE8F6',12)+E(0,-150,62,11,'#C4DCF0')+E(0,-149,52,7.6,o.on?'#8FD6FA':'#E2EEFA')+
 SL('M0 -152 V-186 Q0 -200 14 -200 H20 Q30 -200 30 -188','#AEBCD8',11)+SL('M0 -152 V-186 Q0 -198 12 -199','#E6EDF8',3.4)+R(-28,-176,18,9,'#FF9CC4',4.5)+R(-14,-174,14,6,'#AEBCD8',3)+(o.on?SL('M30 -184 V-152','#9FDBFF',8,' opacity=".9"')+SL('M31 -182 V-154','#FFFFFF',2,' opacity=".8"'):'')+
 T(-82,-152,1,R(-13,-34,26,34,'#FFD27A',6)+R(-13,-34,26,8,'#FFE6B0',4)+SL('M-5 -34 L-10 -62','#FF7FA8',5)+R(-15,-72,8,15,'#FFFFFF',2,' transform="rotate(-10 -11 -64)"')+SL('M6 -34 L12 -60','#6FB4F0',5)+R(9,-70,8,15,'#FFFFFF',2,' transform="rotate(12 13 -62)"'))+T(84,-152,1,GR3(-13,-34,26,34,'#C8F2D8','#7CD0A0',8)+R(-6,-44,12,11,'#FFFFFF',3)+SL('M0 -44 V-52 H-12','#FFFFFF',5)+P(star5(0,-17,6),'#FFFFFF')));
/* 圓鏡子：裡面照出主角的頭（inn＝0 點在脖子附近的半身圖） */
const mirN=(x,y,r,inn)=>{const g=uid('mi');return `<defs><clipPath id="${g}"><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/></clipPath>${lg(g+'m',[[0,'#E6F6FF'],[1,'#B8DCF4']])}</defs>`+C(x,y,r*1.62,'#FFF0B0',' opacity=".28"')+C(x,y+4,r+13,'#C98F58',' opacity=".5"')+C(x,y,r+12,'#F2C48C')+C(x,y,r+7,'#FFE0B4')+C(x,y,r,`url(#${g}m)`)+`<g clip-path="url(#${g})">${inn}</g>`+P(`M${n(x-r*.62)} ${n(y-r*.5)} Q${n(x-r*.4)} ${n(y-r*.78)} ${n(x-r*.1)} ${n(y-r*.86)}`,'none',` stroke="#FFFFFF" stroke-width="${n(r*.09)}" stroke-linecap="round" opacity=".7"`)+[...Array(9)].map((_,i)=>{const a=(-162+i*18)*D2R;return C(x+(r+10)*Math.cos(a),y+(r+10)*Math.sin(a),r*.075,'#FFF6CC')+C(x+(r+10)*Math.cos(a),y+(r+10)*Math.sin(a),r*.17,'#FFEFA8',' opacity=".4"')}).join('')};
/* 馬桶（正面，蓋子打開）：0 點在底部中間，高 210。o.f＝沖水 */
const wcN=(x,by,s,o={})=>T(x,by,s,shd(0,1,62,9,.18)+GR3(-52,-212,104,74,'#FFFFFF','#D8E4F4',16)+R(-58,-218,116,14,'#FFFFFF',7)+R(-58,-207,116,3,'#C8D6EA',1.5)+`<g class="be34lv">${R(20,-198,26,12,'#FFC24D',6)+C(26,-192,5,'#FFE27A')}</g>`+GP('M-46 -140 Q-50 -204 0 -204 Q50 -204 46 -140 Q0 -128 -46 -140Z','#FFFFFF','#E4EDF9')+`<path d="M-37 -143 Q-40 -194 0 -194 Q40 -194 37 -143" fill="none" stroke="#D3DFF0" stroke-width="3"/>`+GP('M-60 -128 Q-64 -72 -34 -46 L-30 -8 Q-30 0 -20 0 H20 Q30 0 30 -8 L34 -46 Q64 -72 60 -128Z','#FFFFFF','#D4E0F2')+E(0,-130,64,21,'#FFFFFF')+E(0,-130,64,21,'none',' stroke="#CFDCEE" stroke-width="2.4"')+E(0,-129,46,13.500,o.f?'#7CCBF6':'#BFE0F6')+(o.f?`<g class="be34sw">${SL('M-28 -129 Q-6 -141 18 -133 Q32 -126 10 -122 Q-12 -120 -16 -127','#FFFFFF',3.4)}</g>`:E(-10,-131,14,3.6,'#FFFFFF',' opacity=".6"'))+hi(-44,-96,4,18,.8,14)+P(hrt(0,-62,8),'#FFC2D8'));
const rollN=(x,y,s)=>T(x,y,s,R(-26,-26,52,8,'#D89A66',4)+C(0,-4,19,'#FFFFFF')+C(0,-4,6,'#E2C8A8')+P('M-19 -4 V34 Q-10 30 0 34 V15Z','#F6FAFF')+SL('M-19 22 Q-10 18 0 22','#DCE6F4',1.6));
const towN=(x,y,s)=>T(x,y,s,R(-52,-6,104,8,'#D89A66',4)+C(-52,-2,6,'#FFD45E')+C(52,-2,6,'#FFD45E')+GR3(-40,-2,36,66,'#FFC0DA','#FF97BE',5)+R(-40,46,36,6,'#FFFFFF',0,' opacity=".8"')+GR3(4,-2,36,54,'#B8E2FF','#84BEF0',5)+R(4,36,36,6,'#FFFFFF',0,' opacity=".8"'));

/* ---- 主角穿選好的睡衣（全身）、掛著的睡衣、爸爸媽媽（大人比例） ---- */
const PJC={'#FFC0DA':['#FFEAF3','#FF9CC6','#DE6EA2'],'#D9C8FF':['#F1EAFF','#BBA0F8','#8F73DA'],'#A8E6C8':['#E6FBF0','#82D8AE','#52AC84'],'#9FC8FF':['#E4F1FF','#84B6F8','#5688DA'],'#FFD98A':['#FFF5DA','#FFCC6A','#DE9E3E']};
const pjc=c=>PJC[c]||PJC['#FFC0DA'];
// 照原本的星星睡衣畫，只把藍色換成選的顏色（頭髮、眼睛、皮膚不動）
function pjHero(c){const [l,m,d]=pjc(c);let s='';try{const b=boyH();s=String(princess(Object.assign({},S.look,{dress:b?'b_pajama':'pajama',head:'',prop:'',back:'',wrist:'',neck:'',shoe:'',ear:'',clip:''})));
 const M=b?{'#8F9FFF':m,'#474FAA':d,'#5A6AD8':mixc(m,d,.45),'#BFC8FF':l,'#6A71C2':d}:{'#E4E8FF':l,'#F3F5FF':lt(l,.5),'#F4F6FF':lt(l,.5),'#B2BCF9':mixc(l,m,.6),'#7F8FF2':m,'#636BC0':d,'#6169BD':d,'#5C63B4':d};
 s=s.replace(/#[0-9A-Fa-f]{6}\b/g,h=>M[h.toUpperCase()]||h);const i=s.lastIndexOf('</svg>');if(i>0)s=s.slice(0,i)+capN(c,60,b?29:31,b?47:49)+s.slice(i)}catch(e){console.log('be34 hero',e)}return s}
// 睡帽：跟睡衣同一個顏色，一看就知道換好了。x,y＝帽沿中間，w＝帽沿寬
function capN(c,x,y,w){const [l,m,d]=pjc(c),k=w/92;return T(x,y,k,GP('M-45 2 Q-45 -38 -6 -50 Q34 -60 66 -34 Q75 -24 72 -8 Q56 -28 42 -27 Q47 -12 45 2 Q0 -14 -45 2Z',mixc(l,m,.5),mixc(m,d,.22))+SL('M42 -27 Q32 -40 14 -47',d,2.6,' opacity=".32"')+[[-20,-20],[8,-32],[30,-14]].map(([a,b],i)=>P(star5(a,b,i===1?8:6),'#FFF0A0')).join('')+SL('M71 -10 V0',d,2.4)+P(star5(71,7,10),'#FFD45E')+GP('M-48 0 Q0 -18 48 0 Q52 9 48 13 Q0 -5 -48 13 Q-52 9 -48 0Z',lt(l,.35),l)+SL('M-43 7.500 Q0 -9 43 7.500',m,2.2,' stroke-dasharray="5 5" opacity=".8"'))}
const dayHero=()=>{try{return String(princess(Object.assign({},S.look,{prop:'',back:''})))}catch(e){return ''}};
// 半身（躺在床上、鏡子裡）：用浴室原本的圖，脖子以下有衣服
const bustN=(c,eyes,mouth)=>{try{return window.__BT24.art.bust({wear:'pj',c,eyes,mouth},uid('b'))+capN(c,0,boyH()?-32:-30,96)}catch(e){return ''}};
/* 掛在衣架上的睡衣：0 點在掛勾，往下大約 150 */
function pjG(c,b){const [l,m,d]=pjc(c),k=[[-20,66],[16,58],[-6,92],[26,96],[-30,108],[6,120]];const hook=SL('M0 6 V0 Q0 -9 8 -9 Q15 -9 14 -2','#B98A5A',3.4)+SL('M-36 26 Q0 0 36 26','#C98F58',5);
 if(b)return hook+GP('M-24 20 Q0 32 24 20 L52 36 Q58 40 55 48 L46 74 Q44 78 39 76 L35 74 V104 Q0 112 -35 104 V74 L-39 76 Q-44 78 -46 74 L-55 48 Q-58 40 -52 36Z',lt(m,.2),m)+P('M-22 20 Q0 40 22 20 L15 18 Q0 28 -15 18Z',l)+SL('M0 34 V104',d,1.8,' opacity=".5"')+[46,64,82].map(y=>C(0,y,3,'#FFFFFF')).join('')+GP('M-31 108 Q0 114 31 108 L34 158 Q34 163 29 163 H9 Q4 163 4 158 L0 128 L-4 158 Q-4 163 -9 163 H-29 Q-34 163 -34 158Z',m,mixc(m,d,.35))+[[-22,54],[20,66],[-18,90],[22,92],[-20,136],[20,142]].map(([x,y])=>P(star5(x,y,5.6),'#FFF0A8')).join('')+R(14,48,15,16,l,3,' opacity=".9"');
 return hook+GP('M-22 20 Q0 34 22 20 L30 52 Q48 96 54 132 Q28 146 0 144 Q-28 146 -54 132 Q-48 96 -30 52Z',l,m)+GP('M-22 20 Q-46 22 -48 44 Q-40 54 -27 48Z',lt(l,.3),mixc(l,m,.5))+GP('M22 20 Q46 22 48 44 Q40 54 27 48Z',lt(l,.3),mixc(l,m,.5))+SL('M-29 54 Q0 64 29 54',d,2.4,' opacity=".55"')+SL('M-52 130 Q-40 138 -27 134 Q-14 144 0 138 Q14 144 27 134 Q40 138 52 130','#FFFFFF',5,' opacity=".9"')+P('M-20 19 Q0 40 20 19 L13 17 Q0 27 -13 17Z','#FFFFFF')+k.map(([x,y],i)=>P(star5(x,y,i%2?4.4:6),'#FFE27A')).join('')+P('M0 50 L-11 44 V58Z M0 50 L11 44 V58Z','#FFD45E')+C(0,51,3,'#FFF3C4')}
/* 爸爸、媽媽：120×240，頭身大約五比一；o.w＝揮手（手臂那一組 class be34wv） */
const famLook=()=>{let hair='#8A5238',skin='#FFE4D4';try{const L=window.__BT24.art.heroLook();hair=L.hair||hair;skin=L.skin||skin}catch(e){}return {hair,skin}};
const armD=(x1,y1,x2,y2,x3,y3,c,sk,w=13)=>SL(`M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}`,c,w)+C(x3+(x3-x2)*.18,y3+(y3-y2)*.18,6.8,sk);
const faceA=(y,sk,o)=>E(60,y,18.5,18,sk)+E(41.5,y+2,3,4.4,sk)+E(78.500,y+2,3,4.4,sk)+`<g class="blink" style="transform-origin:60px ${y}px;transform-box:view-box">${eye(53,y+.5,2.9,o.f?3.9:3.500)}${eye(67,y+.5,2.9,o.f?3.9:3.500)}</g>`+(o.f?SL(`M49.6 ${y-2.600} l-2.600 -1.8 M70.4 ${y-2.600} l2.600 -1.8`,'#3A2A3A',1.3):'')+cheek(47,y+7,3.6,.6)+cheek(73,y+7,3.6,.6)+E(60,y+4.600,1.3,1,dk(sk,.16));
function dadS(o={}){const {skin}=famLook(),hc='#4E3A42',sk=skin,tp='#8CC6F4',t2='#5E9BE0';return shd(60,234,34,4.6,.2)+
 GP('M42 128 H78 L77 226 Q77 229 74 229 H64 Q61 229 61 226 L60 146 L59 226 Q59 229 56 229 H46 Q43 229 43 226Z','#7C8AC8','#5A66A8')+SL('M60 134 V150','#4A5694',1.4,' opacity=".5"')+[[-1,49],[1,71]].map(([q,x])=>GP(`M${x-10} 236 Q${x-12} 224 ${x} 223 Q${x+12} 224 ${x+10} 236Z`,'#B8875A','#8C5F3A')+SL(`M${x-7} 229 Q${x} 226 ${x+7} 229`,'#FFE6C2',2.4)).join('')+
 armD(37,78,25,104,30,132,t2,sk)+GP('M46 64 Q60 70 74 64 Q88 67 90 80 L84 134 Q60 141 36 134 L30 80 Q32 67 46 64Z',tp,t2)+[92,106,120].map(y=>SL(`M35 ${y} Q60 ${y+6} 85 ${y}`,'#FFFFFF',2.4,' opacity=".32"')).join('')+P('M50 62 L60 78 L70 62 L64 60 H56Z','#FFFFFF')+P(hrt(76,92,4.4),'#FFE27A')+R(35.5,130,49,6,t2,3)+
 R(54,54,12,13,dk(sk,.07),5)+P('M40 40 Q38 16 60 15 Q82 16 80 40 L78 46 Q80 34 74 29 Q60 34 47 28 Q41 34 42 46Z',hc)+faceA(40,sk,{})+P('M40.500 38 Q37 14 58 13 Q84 11 80.500 38 Q79 28 72 25 Q62 30 50 25 Q42 28 40.500 38Z',hc)+hi(55,18,8,2.2,.35,-8)+SL('M48.500 33.500 Q53 31.200 57 33 M63 33 Q67 31.200 71.500 33.500',hc,2)+
 `<g fill="none" stroke="#6A4A3A" stroke-width="1.5"><circle cx="53" cy="41" r="6.4"/><circle cx="67" cy="41" r="6.4"/><path d="M59.400 40.500h1.200"/></g>`+smile(60,48.500,5,4,'#8A3A4A',1.8)+
 (o.w?`<g class="be34wv" style="transform-origin:84px 78px;transform-box:view-box">${armD(83,78,96,74,93,47,t2,sk)}</g>`:armD(83,78,95,104,90,132,t2,sk))}
function momS(o={}){const {skin,hair}=famLook(),b=boyH(),hc='#84583F',sk=skin,tp='#FFE9A8',t2='#F6C85E',sr='#FFF1DC';return shd(60,234,32,4.6,.2)+
 GP('M72 46 Q92 50 93 72 Q93 88 82 96 Q86 82 82 70 Q78 60 70 54Z',lt(hc,.14),dk(hc,.16))+GP('M39 34 Q37 12 60 12 Q83 12 81 34 Q82 46 77 54 Q60 62 43 54 Q38 46 39 34Z',lt(hc,.14),dk(hc,.16))+
 [51,69].map(x=>R(x-4.500,192,9,34,sk,4)+GP(`M${x-9} 235 Q${x-11} 223 ${x} 222 Q${x+11} 223 ${x+9} 235Z`,'#FFC2DA','#F08AB4')+C(x,227,2.4,'#FFFFFF')).join('')+
 GP('M45 97 H75 L77 114 Q86 160 88 198 Q74 205 60 204 Q46 205 32 198 Q34 160 43 114Z','#FFC4DA','#F79ABB')+[[46,150],[72,144],[58,172],[80,182],[40,186]].map(([x,y])=>P(hrt(x,y,3.4),'#FFFFFF')).join('')+SL('M33 194 Q46 201 60 200 Q74 201 87 194','#FFFFFF',2.4,' opacity=".7"')+
 armD(40,78,28,102,34,126,t2,sk,12)+GP('M47 64 Q60 70 73 64 Q85 67 86 80 L83 150 Q78 154 72 152 L69 96 Q60 100 51 96 L48 152 Q42 154 37 150 L34 80 Q35 67 47 64Z',tp,t2)+P('M50 63 Q60 76 70 63 L69 100 Q60 104 51 100Z',sr)+C(60,84,1.8,'#F589B2')+C(60,93,1.8,'#F589B2')+
 R(54.500,54,11,13,dk(sk,.07),5)+faceA(41,sk,{f:1})+GP('M40 42 Q35 13 60 12 Q85 13 80 42 Q79 30 70 24 Q64 32 50 33 Q42 35 40 42Z',lt(hc,.12),hc)+SL('M44 24 Q52 16 64 16','#FFFFFF',2.4,' opacity=".35"')+SL('M48.500 34 Q52.500 32 56.500 33.500 M63.500 33.500 Q67.500 32 71.500 34',dk(hc,.1),1.5)+smile(60,49,5,4,'#C0466A',1.8)+C(77,50,4,'#FF8FB0')+C(76,49,1.3,'#FFFFFF',' opacity=".7"')+
 (o.w?`<g class="be34wv" style="transform-origin:81px 78px;transform-box:view-box">${armD(80,78,93,74,89,49,t2,sk,12)}</g>`:armD(80,78,92,102,86,126,t2,sk,12))}
const FAMS={dad:dadS,mom:momS};

/* ---- 五個步驟的畫面：g＝{W,H,t（提示框下緣）,b（下面按鈕上緣）,m:'p'直放／'l'平板橫放／'s'手機橫放,rx（右邊文字欄的左緣，只有 's'）} ---- */
const cu3=()=>boyH()?'#7FA6EC':'#FF9CC4';
const svgAt=(s,x,y,w,h,ex='')=>{s=String(s||'');const i=s.indexOf('<svg');if(i<0)return '';return s.slice(i).replace(/^<svg\b([^>]*)>/,(m,a)=>`<svg x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" overflow="visible"${ex}${a.replace(/\s(x|y|width|height|class|overflow)="[^"]*"/g,'')}>`)};
// 主角全身：腳站在 (x,fy)，高 h
const heroAt=(s,x,fy,h,cls='be34h')=>`<g class="${cls}">${shd(x,fy-h*.008,h*.2,h*.022,.2)}${svgAt(s,x-h*60/172,fy-h*.975,h*120/172,h)}</g>`;
const spk34=(x,y,r,c)=>P(starP(x,y,r,r*.26,4),c);
const pill=(x,y,t,s=1)=>T(x,y,s,R(-34,-16,68,32,'#FFFFFF',16)+`<rect x="-34" y="-16" width="68" height="32" rx="16" fill="none" stroke="#FFB6D2" stroke-width="2.4"/><text x="0" y="6.5" text-anchor="middle" font-size="19" font-weight="700" fill="#6A4AB0">${t}</text>`);
/* 1. 換睡衣 */
function sc1(g,st){const {W,H,t,m}=g;const cs=st.cols,b=boyH();let d='',B=[];
 if(m==='p'){const s=Math.min(1.5,W/394),big=W>600,av=H-t,cw=Math.min(W*.31,230),rk=Math.min(av*.4,cw*1.42),fy=t+rk+Math.max(16*s,(av-rk)*.42);const hh=Math.min(H-t-rk-26*s,W*.98);const hf=H-14*s-(big?H*.02:0);
  d=bedBG(W,H,fy,s,{rug:[W/2,hf-12*s,W*.4,Math.min(46*s,(H-fy)*.26)]})+lampTb(W*.13,fy+34*s,1.05*s,b)+(big?bedS(W*.86,fy+70*s,1.02*s):T(W*.87,fy+40*s,1.1*s,IT3.teddy()));
  d+=R(W*.03,t+12*s,W*.94,8*s,'#D89A66',4*s)+C(W*.03,t+16*s,7*s,'#FFD45E')+C(W*.97,t+16*s,7*s,'#FFD45E');
  cs.forEach((c,i)=>B.push({k:i,x:W*.5+(i-1)*W*.317-cw/2,y:t+14*s,w:cw,h:rk}));d+=heroAt(st.pj?pjHero(st.pj):dayHero(),W/2,hf,hh);g.hy=hf-hh*.6;g.hx=W/2;g.hh=hh}
 else{const sm=m==='s',s=sm?H/420:Math.min(1.5,H/620),R1=sm?g.rx-8:W*.97,L1=sm?W*.27:W*.42,t1=sm?16*s:t+6*s,fy=H*(sm?.66:.64),cw=(R1-L1)/3-10*s,rk=Math.min(H*(sm?.78:.5),cw*(sm?1.78:1.42)),c2=Math.min(cw,rk/1.36),hh=sm?H*.86:Math.min((H-t)*.92,H*.68),hx=sm?W*.135:W*.23,hf=H-(sm?10:22)*s;
  d=bedBG(W,H,fy,s,{rug:[hx,hf-8*s,hh*.46,sm?20:36*s]});if(sm)d+=lampTb(g.rx+(W-g.rx)*.84,fy+44*s,1*s,b)+T(g.rx+(W-g.rx)*.42,fy+56*s,1.2*s,IT3.teddy());else d+=winN(W*.065+30*s,t+20*s,96*s,92*s,cu3())+bedS(W*.72,fy+66*s,1.2*s)+lampTb(W*.93,fy+40*s,1.15*s,b)+T(W*.5,fy+78*s,1.2*s,IT3.teddy());
  d+=R(L1-4*s,t1+8*s,R1-L1+8*s,8*s,'#D89A66',4*s)+C(L1-4*s,t1+12*s,7*s,'#FFD45E')+C(R1+4*s,t1+12*s,7*s,'#FFD45E');
  cs.forEach((c,i)=>B.push({k:i,x:L1+(R1-L1)*(i+.5)/3-c2/2,y:t1+10*s,w:c2,h:rk}));d+=heroAt(st.pj?pjHero(st.pj):dayHero(),hx,hf,hh);g.hy=hf-hh*.6;g.hx=hx;g.hh=hh}
 return {d,B:B.map(q=>{const c=cs[q.k],on=st.pj===c;return Object.assign(q,{cls:'be34pj'+(on?' on':''),lab:['第一件','第二件','第三件'][q.k],svg:`<svg viewBox="-62 -14 124 178" aria-hidden="true">${on?SL('M0 6 V0 Q0 -9 8 -9 Q15 -9 14 -2','#B98A5A',3.4)+SL('M-36 26 Q0 0 36 26','#C98F58',5)+SL('M-36 26 H36','#C98F58',4):pjG(c,b)}</svg><b>${['第一件','第二件','第三件'][q.k]}</b>`})})}}
/* 2、3. 浴室：step 2 刷牙（洗手台前）、3 上廁所、洗手。wash＝洗手（水開著、有泡泡） */
function bathSc(g,st){const {W,H,t,b,m}=g,pj=st.pj,b0=boyH(),two=st.view==='sink';let d='',B=[];const face=(x,y,r)=>mirN(x,y,r,`<g transform="translate(${n(x)} ${n(y+r*.1)}) scale(${(r/82).toFixed(3)})">${bustN(pj,st.wash===2?'happy':'open',st.wash===2?'open':'smile')}</g>`);
 const foam=(x,y,s)=>[[0,0,13],[-15,5,10],[14,6,11],[-4,-13,8],[9,-11,7],[24,-3,6],[-25,-4,6]].map(([a,q,r])=>C(x+a*s,y+q*s,r*s,'#FFFFFF',' opacity=".92"')+hi(x+a*s-r*s*.3,y+q*s-r*s*.35,r*s*.3,r*s*.2,1)+`<circle cx="${n(x+a*s)}" cy="${n(y+q*s)}" r="${n(r*s)}" fill="none" stroke="#BDE4F8" stroke-width="1.4"/>`).join('');
 if(m==='p'){const s=Math.min(1.55,W/394),fl=b-t,fy=t+fl*.62;
  if(two){const vs=Math.min(W*.58/232,fl*.4/150),vx=W*.665,vb=Math.min(b-20*s,fy+fl*.2),top=vb-150*vs,r=Math.min(W*.2,(top-50*vs-t-34*s)/2.3),my=Math.max(t+r+22*s,top-52*vs-r*1.02);const hh=Math.min(fl*.74,W*.86),hf=Math.min(b-8*s,vb+22*s);
   d=bathN(W,H,fy,s,{rug:[W*.36,Math.min(H-24*s,hf-2*s),W*.31,22*s]})+(r>W*.12?towN(W*.17,t+34*s,.95*s):'')+face(vx,my,r)+vanN(vx,vb,vs,{on:st.wash?1:0});d+=heroAt(pjHero(pj),W*.235,hf,hh);if(st.wash){d+=foam(vx-6*vs,top-6*vs,1.15*vs)+foam(vx+26*vs,top-14*vs,.6*vs)}
   B.push({k:'sink',x:vx-116*vs,y:top-56*vs,w:232*vs,h:206*vs,lab:'洗手台'});g.hx=vx;g.hy=top-30*vs}
  else{const ws=Math.min(W*.4/128,fl*.58/214),wx=W*.565,wb=Math.min(b-26*s,fy+fl*.17),hh=Math.min(fl*.6,W*.72);
   d=bathN(W,H,fy,s,{rug:[W*.5,Math.min(H-26*s,wb+8*s),W*.42,24*s]});const py=t+fl*.05;{const wy=t+30*s,wh=Math.min(76*s,wb+18*s-hh-wy-34*s);if(wh>34*s)d+=winN(W*.2,wy,88*s,wh,cu3())}d+=rollN(wx+92*ws,wb-128*ws,1.05*ws)+(W>600?towN(W*.62,py+30*s,1.1*s):picN(W*.68,py+34*s,62*s,54*s,P(hrt(W*.68,py+60*s,11*s),'#FF9CC4')));
   d+=wcN(wx,wb,ws,{f:st.f});d+=heroAt(pjHero(pj),W*.2,wb+18*s,hh);B.push({k:'wc',x:wx-66*ws,y:wb-222*ws,w:132*ws,h:224*ws,lab:'沖水'});g.hx=wx;g.hy=wb-130*ws}}
 else{const sm=m==='s',s=sm?H/420:Math.min(1.5,H/620),R1=sm?g.rx:W,fy=H*(sm?.66:.64),hh=sm?H*.84:Math.min((H-t)*.88,H*.64),hf=H-(sm?12:26)*s,vs=(sm?.86:1.18)*s,vx=R1*(sm?.5:.42),vb=fy+(sm?66:58)*s,top=vb-150*vs,r=Math.min((sm?46:66)*s,(top-48*vs-(sm?26*s:t+10*s))/2.2),ws=(sm?.98:1.3)*s,wx=sm?R1*.85:W*.8,wb=vb+4*s;
  d=bathN(W,H,fy,s,{rug:[two?R1*(sm?.33:.3):R1*(sm?.62:.66),hf-6*s,R1*.27,(sm?16:28)*s]})+face(vx,top-46*vs-r*1.02,r)+vanN(vx,vb,vs,{on:st.wash?1:0})+(sm?'':winN(W*.1,t+30*s,110*s,96*s,cu3())+towN(W*.615,t+44*s,1.2*s)+T(W*.95,fy+66*s,1.1*s,GP('M-34 -46 H34 L28 0 H-28Z','#F2CFA0','#D9A266')+R(-39,-52,78,10,'#FFE2B4',5)+[['#FF9AB8',-18],['#8ED8F4',4],['#FFE07A',22]].map(([c,a])=>E(a,-56,14,9,c)).join('')))+rollN(wx+98*ws,wb-126*ws,1*ws)+wcN(wx,wb,ws,{f:st.f});
  if(st.wash)d+=foam(vx-6*vs,top-6*vs,1.15*vs)+foam(vx+26*vs,top-14*vs,.6*vs);
  d+=heroAt(pjHero(pj),two?R1*(sm?.2:.215):R1*(sm?.2:.615),hf,hh);
  if(two)B.push({k:'sink',x:vx-116*vs,y:top-56*vs,w:232*vs,h:206*vs,lab:'洗手台'});else B.push({k:'wc',x:wx-66*ws,y:wb-222*ws,w:132*ws,h:224*ws,lab:'沖水'});g.hx=two?vx:wx;g.hy=two?top-30*vs:wb-130*ws;
  if(sm&&!two)g.no=1}
 return {d,B}}
/* 4. 收書包／玩具：兩樣在書桌上、兩樣在地毯上 */
function sc4(g,st){const {W,H,t,m}=g,b=boyH();let d='',B=[];const box=(x,by,s,k)=>st.bag?bagN(x,by,s,{n:k}):boxN(x,by,s*1.02,{n:k});const nd=st.it.filter(q=>q.done).length;let P4=[],bx;
 if(m==='p'){const s=Math.min(1.6,W/394),av=H-t,fy=t+av*.5,ds=Math.min(W*.6/256,av*.24/122),dx=W*.335,db=fy+av*.1,dt=db-122*ds,is=Math.min(1.12*s,av/520*1.15);
  d=bedBG(W,H,fy,s,{rug:[W*.47,H-av*.12,W*.45,av*.1]})+winN(W*.24,t+34*s,Math.min(104*s,W*.27),Math.min(92*s,dt-t-128*s>60*s?92*s:Math.max(46*s,dt-t-128*s)),cu3())+shelfN(W*.72,t+av*.13,1.02*s,b)+deskN(dx,db,ds,b);
  d+=heroAt(pjHero(st.pj),W*.8,fy+av*.13,Math.min(av*.42,W*.62));bx={x:W*.735,by:H-av*.055,s:Math.min(1.12*s,W*.4/150)};P4=[[dx-68*ds,dt+2],[dx+66*ds,dt+2],[W*.145,H-av*.17],[W*.36,H-av*.045]];P4.is=is}
 else if(m==='l'){const s=Math.min(1.5,H/620),av=H-t,fy=t+av*.55,ds=1.36*s,dx=W*.44,db=fy+58*s,dt=db-122*ds;
  d=bedBG(W,H,fy,s,{rug:[W*.5,H-av*.13,W*.34,av*.11]})+winN(W*.2,t+30*s,150*s,116*s,cu3())+shelfN(W*.64,t+av*.15,1.25*s,b)+picN(W*.42,t+30*s,84*s,66*s,moonPic(W*.42,t+63*s,15*s))+bedS(W*.13,fy+66*s,1.18*s)+lampTb(W*.955,fy+34*s,1.1*s,b)+deskN(dx,db,ds,b);
  d+=heroAt(pjHero(st.pj),W*.665,fy+av*.17,av*.6);bx={x:W*.855,by:H-av*.05,s:(st.bag?1.5:1.28)*s};P4=[[dx-84*ds,dt+2],[dx+72*ds,dt+2],[W*.36,H-av*.07],[W*.55,H-av*.035]];P4.is=1.3*s}
 else{const s=H/420,fy=H*.62,ds=.98*s,dx=g.rx*.27,db=fy+58*s,dt=db-122*ds;
  d=bedBG(W,H,fy,s,{rug:[g.rx*.5,H-34*s,g.rx*.44,30*s]})+winN(g.rx*.27,28*s,104*s,Math.min(84*s,dt-150*s>40*s?dt-130*s:56*s),cu3())+shelfN(g.rx*.62,96*s,1*s,b)+deskN(dx,db,ds,b);
  d+=heroAt(pjHero(st.pj),g.rx*.66,H-22*s,H*.72);bx={x:g.rx+(W-g.rx)*.42,by:H-12*s,s:Math.min(1.3*s,(H-t-14)/172)};P4=[[dx-70*ds,dt+2],[dx+66*ds,dt+2],[g.rx*.14,H-14*s],[g.rx*.42,H-8*s]];P4.is=1.12*s}
 st.it.forEach((q,i)=>{const p=P4[st.pos[i]];q.p=p;if(!q.done){const w=Math.max(56,100*P4.is),h=Math.max(56,96*P4.is);B.push({k:'it'+i,x:p[0]-w/2,y:p[1]-h*.94,w,h:h,lab:q.n,cls:'be34it',svg:`<svg viewBox="-52 -96 104 104" aria-hidden="true">${IT3[q.k]()}</svg>`})}});
 g.bx=bx;g.is=P4.is;d+=`<g class="be34bx">${box(bx.x,bx.by,bx.s,nd)}</g>`;const bw=(st.bag?160:184)*bx.s;B.unshift({k:'box',x:bx.x-bw/2,y:bx.by-(st.bag?172:152)*bx.s,w:bw,h:(st.bag?172:152)*bx.s,lab:st.bag?'書包':'玩具箱',cls:'be34bb'});
 return {d,B}}
/* 5. 說晚安：主角坐在床上蓋著被子，爸爸媽媽站在床的兩邊，寵物在地毯上；off＝關燈，睡著了 */
function sc5(g,st){const {W,H,t,m}=g,b=boyH(),off=st.off;let d='',B=[],F;
 if(m==='p'){const s=Math.min(1.6,W/394),av=H-t;const fh=Math.min(av*.66,W*.84),fs=fh/236,w=Math.min(W*.46,av*.36),by=H-av*.13,h=Math.min(w*1.5,av*.62);F={s,fy:by-h*.52,x:W/2,by,w,h,k:w*.0037,fs,dx:Math.min(w*.5+34*fs,W/2-40*fs),fb:by-12*s,pet:[W*.25,H-av*.012,Math.min(W*.42,av*.3)],rug:[W/2,H-av*.09,W*.47,av*.085]};
  d=bedBG(W,H,F.fy,s,{rug:F.rug,off});const wy=t+26*s,top=by-h*1.1;if(top-wy>70*s)d+=winN(W*.2,wy,Math.min(92*s,W*.24),Math.min(74*s,top-wy-10*s),cu3())+picN(W*.79,wy+2*s,66*s,54*s,moonPic(W*.79,wy+29*s,12*s))}
 else{const sm=m==='s',s=sm?H/420:Math.min(1.5,H/620),R1=sm?g.rx:W,av=H-(sm?12*s:t),x=sm?R1*.5:W*.5,w=(sm?.42:.44)*av,by=H-av*(sm?.07:.09),h=Math.min(w*1.5,av*.84),fs=av*(sm?.86:.84)/236;F={s,fy:H*(sm?.62:.6),x,by,w,h,k:w*.0037,fs,dx:w*.5+44*fs,fb:by-10*s,pet:sm?[R1+(W-R1)*.4,H-10*s,Math.min(168*s,(H-t)*.92)]:[W*.8,H-av*.03,av*.42],rug:sm?[x,H-22*s,R1*.46,26*s]:[x,H-av*.09,W*.33,av*.1]};
  d=bedBG(W,H,F.fy,s,{rug:F.rug,off});if(!sm)d+=winN(W*.14,t+30*s,150*s,120*s,cu3())+deskN(W*.12,F.fy+62*s,1.12*s,b)+T(W*.085,F.fy+62*s-120*1.12*s,1.05*s,IT3.books())+shelfN(W*.84,t+86*s,1.3*s,b)+picN(W*.7,t+26*s,80*s,66*s,moonPic(W*.7,t+58*s,15*s))+lampOff(W*.93,F.fy+44*s,1.2*s,b,off);else d+=winN(R1-84*s,34*s,84*s,76*s,cu3())}
 const f=bedF(F.x,F.by,F.w,F.h);const hy=F.by-F.h*(off?.775:.865);
 const kid=`<g class="be34k" transform="translate(${n(F.x)} ${n(hy)}) scale(${F.k.toFixed(3)})">${bustN(st.pj,off?'closed':st.happy?'happy':'open',off?'smile':'open')}</g>`;
 const at5=(sg,s)=>`<g transform="translate(${n(F.x+sg*F.dx-60*F.fs)} ${n(F.fb-236*F.fs)}) scale(${F.fs.toFixed(3)})">${s}</g>`,arms=[];
 const fam=(k,sg)=>{let s=FAMS[k]({w:st.said[k]?1:0});const i=s.indexOf('<g class="be34wv"');if(i>=0){arms.push(at5(sg,s.slice(i)));s=s.slice(0,i)}return at5(sg,s)};
 if(!off)d+=fam('dad',-1)+fam('mom',1);
 d+=`<g class="be34bed">${f.back}${kid}${f.front}</g>`+arms.join('');
 if(off)d+=[[.32,.36,1],[.44,.6,.75],[.53,.8,.55]].map(([a,q,z],i)=>`<g class="be34z" style="animation-delay:${i*.5}s">${T(F.x+F.w*a,hy-F.w*q*.62,F.w/200*z*1.2,SL('M-9 -9 H9 L-9 9 H9','#FFF3C4',5))}</g>`).join('');
 const tag=(x,y)=>`<g class="be34tg">${P(hrt(x+34*F.s,y-30*F.s,11*F.s),'#FF7FA8')}${pill(x,y,'晚安',Math.max(.86,F.s*.95))}</g>`;
 const pet=st.pet?svgAt(st.petS,F.pet[0]-F.pet[2]/2,F.pet[1]-F.pet[2]*.95,F.pet[2],F.pet[2]):'';if(st.pet)d+=`<g class="be34pt${st.said.pet?' hop':''}">${shd(F.pet[0],F.pet[1]-F.pet[2]*.04,F.pet[2]*.33,F.pet[2]*.05,.18)}${pet}</g>`;
 if(!off){const tw=100*F.fs,th=228*F.fs;[['dad',-1,'爸爸'],['mom',1,'媽媽']].forEach(([k,q,nm])=>{const x=F.x+q*F.dx;B.push({k,x:Math.max(0,x-tw/2),y:F.fb-th,w:Math.min(tw,W-Math.max(0,x-tw/2)),h:th,lab:nm});if(st.said[k])d+=tag(Math.max(42*F.s,Math.min(W-42*F.s,x)),F.fb-96*F.fs)});
  if(st.pet){B.push({k:'pet',x:F.pet[0]-F.pet[2]/2,y:F.pet[1]-F.pet[2]*.95,w:F.pet[2],h:F.pet[2],lab:st.petN||'小寵物'});if(st.said.pet)d+=tag(Math.max(42*F.s,Math.min(W-42*F.s,F.pet[0])),F.pet[1]-F.pet[2]*.06)}}
 g.at={dad:[F.x-F.dx,F.fb-190*F.fs],mom:[F.x+F.dx,F.fb-190*F.fs],pet:[F.pet[0],F.pet[1]-F.pet[2]*.7]};
 return {d,B}}
const lampOff=(x,by,s,b,off)=>off?lampTb(x,by,s,b).replace(/<defs>.*?<\/defs><ellipse[^>]*>/,'').replace(/#FFF3BE/g,'#B9BEEC').replace(/#FFD56A/g,'#959CDC'):lampTb(x,by,s,b);

/* ---- 流程：照原本的五步（題目、台詞、寶石、存檔都用原本的），只換畫面。a＝n26g_game.js 交出來的東西（patches/9zzn_b33.py 的 HOOK） ---- */
const CALM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const ITN={books:'書',book:'圖畫書',pencil:'鉛筆盒',bottle:'水壺',teddy:'小熊',ball:'球',car:'小車車',yoyo:'溜溜球'};
// 提示框換行：先在標點後面換，一句太長才在詞和詞中間換（只加標記，字和原本一樣）
const TW=['先換上|睡衣。|你想穿|哪一件呢？','睡覺前|一定要|刷牙。|要去|刷牙嗎？','睡覺前，|先去|上廁所。|上完|記得|沖水。','上完廁所，|要洗手喔！','把玩具|收進|玩具箱，|點一下|就收好了。','把明天|要帶的|東西|收進|書包，|點一下|就收好了。','最後，|跟家人|說晚安。|點一點，|跟大家|說晚安！'];
const fmtTip=()=>{const e=document.getElementById('bt24tip');if(!e)return;const t=e.textContent,q=TW.find(x=>x.replace(/\|/g,'')===t);if(!q)return;let cl=[[]];q.split('|').forEach(w=>{cl[cl.length-1].push(w);if(/[，。！？]$/.test(w))cl.push([])});e.innerHTML='<span class="be34t">'+cl.filter(c=>c.length).map(c=>'<span>'+c.map(w=>'<span>'+w+'</span>').join('')+'</span>').join('')+'</span>'};
window.__b34bed=function(a0){const a=Object.assign({},a0,{tip:(k,m)=>{a0.tip(k,m);fmtTip()}});const root=document.querySelector('#screen .bt24');if(!root)return false;const {G,live,later,tip,say26,next,finish,tools,btn,MODE26,snd,calm}=a;const L0=(()=>{try{return a.ART().heroLook()}catch(e){return {boy:boyH()}}})();const $=q=>root.querySelector(q);
 const stage=$('#bt24stage'),title=$('.phead .gtitle');let box=null,cur=null,st={cols:L0.boy?['#9FC8FF','#A8E6C8','#FFD98A']:['#FFC0DA','#D9C8FF','#A8E6C8'],pj:null},busy=0,ro=null,lk='';
 const pj0=()=>st.pj||(L0.boy?'#9FC8FF':'#FFC0DA');
 // 我的畫面：跟浴室外框同一個位置
 function mount(){stage.hidden=true;root.classList.add('be34on');if(title)title.textContent='睡前準備';if(!box){box=document.createElement('div');box.className='be34'+(CALM()?' still':'');box.innerHTML='<div class="be34s"></div><div class="be34l"></div><div class="be34f"></div>';root.insertBefore(box,root.querySelector('#bt24top'));
   if(typeof ResizeObserver==='function'){ro=new ResizeObserver(()=>{if(!box||!box.isConnected){ro&&ro.disconnect();return}draw()});ro.observe(root);['#bt24tipw','#bt24tools'].forEach(q=>{const e=$(q);if(e)ro.observe(e)})}else addEventListener('resize',rz)}}
 const rz=()=>{if(!box||!box.isConnected){removeEventListener('resize',rz);return}draw()};
 function unmount(){if(ro){ro.disconnect();ro=null}if(box){box.remove();box=null}root.classList.remove('be34on','be34L');if(title)title.textContent='浴室';lk=''}
 function geo(){const rr=root.getBoundingClientRect(),z=rr.width/(root.offsetWidth||1)||1,ph=$('.phead');root.classList.toggle('be34L',innerWidth>innerHeight*1.15&&innerHeight<=500);let top=0;if(ph&&getComputedStyle(ph).position!=='absolute')top=Math.round((ph.getBoundingClientRect().bottom-rr.top)/z)+5;box.style.top=top+'px';const W=box.clientWidth,H=box.clientHeight,b=box.getBoundingClientRect(),y=e=>{const r=e.getBoundingClientRect();return [(r.top-b.top)/z,(r.bottom-b.top)/z,(r.left-b.left)/z]};const t=y($('#bt24tipw')),tl=$('#bt24tools'),bt=tl&&!tl.classList.contains('empty')&&tl.offsetHeight?y(tl)[0]:H;const m=root.classList.contains('be34L')?'s':W>H*1.1?'l':'p';return {W,H,t:Math.round(t[1]+6),b:Math.round(Math.min(H,bt-6)),m,rx:Math.round(t[2]-6)}}
 function draw(force){if(!box||!cur||!live())return;const g=geo();if(g.W<120||g.H<120)return;const k=JSON.stringify([g.W,g.H,Math.round(g.t/3),Math.round(g.b/3),g.m,g.rx]);if(!force&&k===lk)return;lk=k;const q=cur.fn(g,cur.st);cur.g=g;box.querySelector('.be34s').innerHTML=`<svg viewBox="0 0 ${g.W} ${g.H}" width="${g.W}" height="${g.H}" aria-hidden="true">${q.d}</svg>`;
  const l=box.querySelector('.be34l');l.innerHTML='';q.B.forEach(o=>{const b=document.createElement('button');b.type='button';b.className='be34b '+(o.cls||'');b.dataset.k=o.k;b.setAttribute('aria-label',o.lab||'');Object.assign(b.style,{left:n(o.x)+'px',top:n(o.y)+'px',width:n(Math.max(44,o.w))+'px',height:n(Math.max(44,o.h))+'px'});if(o.svg)b.innerHTML=o.svg;b.onclick=()=>{if(live()&&cur&&cur.tap)cur.tap(o.k,b)};l.appendChild(b)})}
 const show=(fn,s,tap)=>{mount();cur={fn,st:s,tap};draw(true)};
 function spark(x,y,k=7){if(!box)return;const f=box.querySelector('.be34f'),e=document.createElement('span');e.className='be34sp';e.style.left=n(x)+'px';e.style.top=n(y)+'px';let s='';for(let i=0;i<k;i++){const q=i/k*Math.PI*2,r=40+(i%3)*14;s+=spk34(80+Math.cos(q)*r,80+Math.sin(q)*r,8+(i%2)*5,['#FFE27A','#FFFFFF','#FFB3D1','#9FDBFF'][i%4])}e.innerHTML=`<svg viewBox="0 0 160 160" aria-hidden="true">${s}</svg>`;f.appendChild(e);setTimeout(()=>e.remove(),calm?400:1100)}
 function glow(b){if(!b)return;b.classList.remove('be34gl');void b.offsetWidth;b.classList.add('be34gl')}
 /* 1. 換睡衣 */
 function s1(){busy=0;tools('');tip('n_pj',true);say26('n_hello','n_pj');show(sc1,st,(k,b)=>{if(busy)return;busy=1;st.pj=st.cols[+k];b.classList.add('pick');snd('ding22');
   later(()=>{draw(true);spark(cur.g.hx,cur.g.hy,9);say26('n_pj_ok');later(()=>next(s2),calm?200:2200)},500)})}
 /* 2. 刷牙：去玩原本的刷牙，或「已經刷好了」 */
 function s2(){busy=0;G.h=null;tip('n_brush');tools(btn('g26gob','去刷牙',a.ART().stepIcon('tooth'))+btn('g26done','已經刷好了',a.ART().stepIcon('check'),'btn2'));
  const go=()=>{if(busy)return;busy=1;snd('pop');let bt=null;try{bt=window.__BT24.G&&__BT24.G()}catch(e){}if(!bt||typeof bt.start!=='function'){say26('n_brushed');next(s3);return}
   G.inBrush=1;window.__G26B=null;unmount();cur=null;stage.hidden=false;const scr=document.getElementById('screen');
   const mo=new MutationObserver(()=>{const ov=scr.querySelector('.bt24ov');if(!ov)return;mo.disconnect();ov.remove();window.__G26B=G;G.inBrush=0;try{hush()}catch(e){}tools('');stage.innerHTML='';show(bathSc,{pj:pj0(),view:'sink',wash:0});say26('n_brush_back');later(()=>{G.si=1;next(s3)},calm?200:1800)});
   mo.observe(scr,{childList:true,subtree:true});const stop=()=>{if(S.screen!=='bath24'||!root.isConnected){mo.disconnect();return}if(G.inBrush)setTimeout(stop,1500)};setTimeout(stop,1500);bt.start('brush')};
  show(bathSc,{pj:pj0(),view:'sink'},k=>{if(k==='sink')go()});$('#g26gob').onclick=go;$('#g26done').onclick=()=>{if(busy)return;busy=1;snd('pop');say26('n_brushed');spark(cur.g.hx,cur.g.hy-20,6);later(()=>next(s3),calm?200:2000)}}
 /* 3. 上廁所：沖水 → 洗手 */
 function s3(){busy=0;const q={pj:pj0(),view:'wc'};tip('n_toilet');tools(btn('g26fl','沖水','<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#D8ECF8"/><path d="M18 30 Q32 18 46 30 Q32 40 22 32" stroke="#5AA8E8" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'));
  const wash=()=>{if(busy!==2)return;busy=3;snd('ding22');q.wash=2;tools('');draw(true);spark(cur.g.hx,cur.g.hy-10,8);say26('n_wash_ok');later(()=>next(s4),calm?200:2200)};
  const flush=()=>{if(busy)return;busy=1;snd('pop');q.f=1;draw(true);try{tone(300,0,.4,'sine',.05);tone(220,.2,.5,'sine',.04)}catch(e){}say26('n_flush_ok');
   later(()=>{q.f=0;q.view='sink';tools(btn('g26wh','洗手',window.__G26&&__G26.optIcon?__G26.optIcon('wash'):''));tip('n_wash');busy=2;draw(true);$('#g26wh').onclick=wash},calm?200:1800)};
  show(bathSc,q,k=>{if(k==='wc')flush();else if(k==='sink')wash()});$('#g26fl').onclick=flush}
 /* 4. 整理書包或玩具：點一下就飛進去 */
 function s4(){busy=0;const bag=Math.random()<.5;MODE26.bed.steps[3]=bag?'整理書包':'整理玩具';a.dots();const it=(bag?['books','book','pencil','bottle']:['teddy','ball','car','yoyo']).map(k=>({k,n:ITN[k],done:0}));const q={pj:pj0(),bag,it,pos:a.shuffle2([0,1,2,3])};let bad=0;tools('');tip(bag?'n_bag':'n_toys');
  show(sc4,q,(k,b)=>{if(busy)return;if(k==='box'){if(++bad>=2)box.querySelectorAll('.be34it').forEach(glow);return}const i=+String(k).slice(2),o=it[i];if(!o||o.done)return;o.done=1;snd('pop');const nd=it.filter(x=>x.done).length;try{tone(560+nd*110,0,.16,'triangle',.08)}catch(e){}
   const g=cur.g,f=document.createElement('span');f.className='be34fly';Object.assign(f.style,{left:b.style.left,top:b.style.top,width:b.style.width,height:b.style.height});f.innerHTML=b.innerHTML;const hx=parseFloat(b.style.left)+parseFloat(b.style.width)/2,hy=parseFloat(b.style.top)+parseFloat(b.style.height)/2,tx=g.bx.x,ty=g.bx.by-(bag?138:104)*g.bx.s;f.style.setProperty('--dx',n(tx-hx)+'px');f.style.setProperty('--dy',n(ty-hy)+'px');f.style.setProperty('--my',n(Math.min(ty,hy)-hy-60)+'px');
   b.remove();box.querySelector('.be34f').appendChild(f);if(nd===4)busy=1;setTimeout(()=>{f.remove();if(!live()||!box)return;draw(true);spark(tx,ty,5)},calm?50:600);
   if(nd===4)later(()=>{snd('ding22');say26(bag?'n_bag_ok':'n_toys_ok');later(()=>next(s5),calm?200:2200)},700)})}
 /* 5. 說晚安 */
 function s5(){busy=0;let pet=null;try{const p=S.look&&S.look.pet;if(p&&owns(p))pet=p}catch(e){}const who=['dad','mom'].concat(pet?['pet']:[]);const q={pj:pj0(),pet,said:{},petS:'',petN:''};try{if(pet){q.petS=petSVG(pet,'');const o=ITEMS.find(x=>x.id===pet);q.petN=o&&o.name||''}}catch(e){}tools('');tip('n_night');
  show(sc5,q,k=>{if(busy||q.said[k])return;q.said[k]=1;snd('pop');draw(true);const p=cur.g.at[k];if(p)spark(p[0],p[1],6);say26('n_gn_'+k);
   if(who.every(w=>q.said[w])){busy=1;later(()=>{q.happy=1;later(()=>{q.off=1;draw(true);snd('ding22');say26('n_sleep');later(()=>{finish('bed');endPic(q)},calm?300:3200)},200)},1600)}})}
 // 結束卡的小圖：睡著了
 function endPic(q){try{const e=document.querySelector('#screen .g26ov .bt24ep, .g26ov .bt24ep');if(!e)return;const r=sc5({W:500,H:400,t:14,b:400,m:'l',rx:500},{pj:q.pj,pet:q.pet,petS:q.petS,said:{},off:1});e.innerHTML=`<svg class="bt24svg" viewBox="0 0 500 400" aria-hidden="true">${r.d}</svg>`}catch(x){console.log('be34 end',x)}}
 window.__BE34={st,get cur(){return cur},draw:()=>draw(true)};s1();return true};

{const c=document.createElement('style');c.id='n34be-css';c.textContent=`
.be34{position:absolute;left:4px;right:4px;bottom:4px;top:0;z-index:1;border-radius:26px;overflow:hidden;isolation:isolate;box-shadow:0 0 0 4px rgba(255,255,255,.8);background:#FFDCCB}
.be34s,.be34l,.be34f{position:absolute;inset:0}.be34s svg{display:block;position:absolute;left:0;top:0}.be34f{pointer-events:none;z-index:3}.be34l{z-index:2}
.be34b{position:absolute;padding:0;margin:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;font:inherit;touch-action:manipulation;border-radius:22px}.be34b svg{display:block;width:100%;height:100%;overflow:visible;pointer-events:none}.be34b:focus-visible{outline:4px solid #FFC93F;outline-offset:2px}
.be34pj svg{height:calc(100% - 30px)}.be34pj b{position:absolute;left:50%;bottom:0;transform:translateX(-50%);background:#FFFFFF;color:#5A3A8C;font-size:17px;line-height:1;padding:6px 12px 7px;border-radius:15px;box-shadow:0 3px 0 rgba(120,70,60,.2);white-space:nowrap}
.be34pj svg{transform-origin:50% 0;animation:be34sw 3.2s ease-in-out infinite}.be34pj:nth-child(2) svg{animation-delay:-1s}.be34pj:nth-child(3) svg{animation-delay:-2s}@keyframes be34sw{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}.be34pj.pick b,.be34pj.on b{background:#FFE07A}
.be34it{animation:be34bo 2.6s ease-in-out infinite}.be34it:nth-child(3){animation-delay:-.7s}.be34it:nth-child(4){animation-delay:-1.4s}.be34it:nth-child(5){animation-delay:-2s}@keyframes be34bo{0%,100%{transform:none}50%{transform:translateY(-5px)}}
.be34gl{animation:be34gl .5s ease-in-out 4!important}@keyframes be34gl{0%,100%{transform:none}50%{transform:translateY(-12px) rotate(4deg)}}
.be34fly{position:absolute;animation:be34fly .6s ease-in forwards}.be34fly svg{display:block;width:100%;height:100%;overflow:visible}@keyframes be34fly{0%{transform:none}45%{transform:translate(calc(var(--dx)*.45),var(--my)) rotate(-12deg)}100%{transform:translate(var(--dx),var(--dy)) rotate(10deg);opacity:.2}}
.be34sp{position:absolute;width:160px;height:160px;margin:-80px 0 0 -80px;animation:be34sp 1.05s ease-out forwards}.be34sp svg{display:block;width:100%;height:100%}@keyframes be34sp{0%{transform:scale(.3);opacity:0}30%{opacity:1}100%{transform:scale(1.15);opacity:0}}
.be34wv{animation:be34wv .5s ease-in-out infinite alternate}@keyframes be34wv{from{transform:rotate(-12deg)}to{transform:rotate(7deg)}}
.be34pt.hop{animation:be34hp .45s ease-in-out 3}@keyframes be34hp{50%{transform:translateY(-12px)}}
.be34sw{animation:be34sr .7s linear infinite;transform-origin:0 -129px;transform-box:view-box}.be34z{animation:be34z 2.6s ease-in-out infinite}@keyframes be34z{0%,100%{opacity:.35}50%{opacity:1}}
.be34tg{pointer-events:none}.be34t{display:block}.be34t span{display:inline-block;max-width:100%}
.be34on.be34L .be34pj b{font-size:15px;padding:4px 6px 5px}
@media (orientation:portrait) and (max-width:560px){.bt24.be34on .bt24act{min-width:0!important;flex:0 1 auto;padding:6px 14px 6px 10px!important;font-size:18px!important;gap:6px}.bt24.be34on .bt24act .bt24ai{width:40px;height:34px}.bt24.be34on>.bt24tools{flex-wrap:nowrap;gap:8px;padding-left:8px;padding-right:8px}}
.be34.still *,body.lite .be34 *{animation:none!important}.be34.still .be34sp,body.lite .be34 .be34sp{opacity:1}
/* 版面：直放、平板＝星星、提示在上面，按鈕在最下面；手機橫放＝都在右邊 */
#screen .bt24.be34on{grid-template-columns:minmax(0,1fr)!important;grid-template-areas:"head" "top" "tip" "." "tools"!important;grid-template-rows:auto auto auto minmax(0,1fr) auto!important;align-content:stretch!important;height:100%}
.bt24.be34on>.c5fr{visibility:hidden}.bt24.be34on>:is(.bt24top,.bt24tipw,.bt24tools){z-index:2}.bt24.be34on>.bt24tools{flex-direction:row!important;max-width:640px;width:100%!important;padding-bottom:16px;align-self:end!important;justify-self:center}
@media (orientation:landscape) and (min-height:501px){.bt24.be34on>.bt24tools{justify-self:end;justify-content:flex-end;padding-right:30px;padding-bottom:22px}.bt24.be34on .bt24act{min-height:64px!important;font-size:22px!important;padding:6px 22px!important}}
#screen .bt24.be34on.be34L{grid-template-columns:minmax(0,1fr) minmax(0,36%)!important;grid-template-areas:"head head" ". top" ". tip" ". tools"!important;grid-template-rows:auto auto auto minmax(0,1fr)!important}.bt24.be34on.be34L>.bt24tools{flex-direction:column!important;align-self:end!important;padding-bottom:14px;gap:8px}
#screen .bt24.be34on.be34L>.bt24tipw{padding:0 10px 0 0}
`;document.head.appendChild(c)}

}catch(e){console.log("n34be",e);window.__n34beerr=String(e&&e.stack||e)}}).toString()+')()')})();
