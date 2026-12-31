/* ================= 3.3 客廳、我的家重排（n34b7_livhome.js，B33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼 qa/v33/b33/src7/*.js，用 qa/v33/b33/tools/asm7.py 組成，不要直接改。接點：patches/9zzn_b33.py（n29e 我的家、n32j4 挪一挪）。
 * 客廳 living31：場景照畫面比例鋪滿，直放自己的擺法；還沒換到的東西畫淡淡的實物＋大寶石顆數（不再是虛線框）；點開的小視窗畫彩色的東西和要幾顆。
 *   挪一挪：橫放存 V2.hm32.liv（跟以前一樣的 800×450 座標，舊位置不會跑）；直放另外存 V2.hm32.livp。
 * 我的家 home29：直放＝一整間看得到的兩層小房子（屋頂、六個房間、雲朵電梯），後院三塊地一頁看完；橫放把最上面那排畫往下移、彩虹整道看得到。
 * 書房 study31：場景照畫面比例鋪滿，直放、橫放各有擺法；小黑板、書架、書桌、地球儀重畫，四樣都看得到。客廳、書房後面換成奶油色的牆。
 * 沒有新的寶石、存檔規則、可以買的東西；沒有新台詞。 */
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

/* ================= 一、客廳 living31：場景照畫面比例鋪滿；直放有自己的擺法；還沒換到的東西畫淡淡的實物＋大寶石顆數 ================= */
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const paleC=(c,t=.6)=>mixc(c,'#F3E8F2',t);
const pale=(s,t)=>String(s||'').replace(/#([0-9A-Fa-f]{6})\b/g,m=>paleC(m,t));   // 淡淡的實物：每個顏色都調淡，形狀和細節留著
const LF=(k,i)=>{try{return LIV31.F[k](i||0)}catch(e){return ''}};
const bx=(s,vb)=>`<svg viewBox="${vb||'0 0 100 100'}" aria-hidden="true">${s}</svg>`;
const heart=(x,y,r)=>`M${n(x)} ${n(y+r)} C${n(x-r*1.5)} ${n(y)} ${n(x-r*.9)} ${n(y-r*1.1)} ${n(x)} ${n(y-r*.35)} C${n(x+r*.9)} ${n(y-r*1.1)} ${n(x+r*1.5)} ${n(y)} ${n(x)} ${n(y+r)}Z`;
// 窗戶（外面是藍天小山）＋窗簾：中心 x、上緣 y
const winSc=(x,y,w,h,cur,fr='#FFFFFF')=>{const g=uid('w');const X=x-w/2;return `<defs>${lg(g,[[0,'#9ED8F8'],[1,'#E6F7FF']])}</defs>`+R(X-8,y-8,w+16,h+16,dk(fr,.08),10)+R(X-6,y-6,w+12,h+12,fr,9)+`<clipPath id="${g}c"><rect x="${n(X)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="5"/></clipPath><g clip-path="url(#${g}c)">`+(NT()?skyNt(X,y,w,h):R(X,y,w,h,`url(#${g})`)+C(X+w*.76,y+h*.24,w*.1,'#FFE27A')+C(X+w*.76,y+h*.24,w*.15,'#FFE27A',' opacity=".35"')+
 E(X+w*.3,y+h*.3,w*.15,h*.06,'#FFFFFF')+E(X+w*.37,y+h*.25,w*.09,h*.07,'#FFFFFF')+P(`M${n(X)} ${n(y+h*.76)} Q${n(X+w*.3)} ${n(y+h*.5)} ${n(X+w*.62)} ${n(y+h*.74)} Q${n(X+w*.84)} ${n(y+h*.6)} ${n(X+w)} ${n(y+h*.7)} V${n(y+h)} H${n(X)}Z`,'#A9E08C')+P(`M${n(X)} ${n(y+h*.9)} Q${n(X+w*.5)} ${n(y+h*.74)} ${n(X+w)} ${n(y+h*.92)} V${n(y+h)} H${n(X)}Z`,'#86CE74')+[[.2,'#FF9AB8'],[.45,'#FFE27A'],[.8,'#FFFFFF']].map(([a,c])=>C(X+w*a,y+h*.93,2.6,c)).join(''))+P(`M${n(X+w*.36)} ${n(y)} H${n(X+w*.56)} L${n(X+w*.24)} ${n(y+h)} H${n(X+w*.04)}Z`,'#FFFFFF',` opacity="${NT()?.08:.2}"`)+'</g>'+
 R(x-2.5,y,5,h,fr)+R(X,y+h*.5-2.5,w,5,fr)+R(X-14,y+h+6,w+28,9,'#F0C08C',4)+(cur?[-1,1].map(q=>{const a=x+q*(w/2+13),b=x+q*w*.2;return P(`M${n(a)} ${n(y-12)} H${n(b)} Q${n(x+q*w*.3)} ${n(y+h*.42)} ${n(x+q*(w/2-2))} ${n(y+h*.6)} L${n(x+q*(w/2+2))} ${n(y+h+4)} H${n(a)}Z`,cur)+SL(`M${n(x+q*(w/2+4))} ${n(y-6)} Q${n(x+q*w*.42)} ${n(y+h*.4)} ${n(x+q*(w/2+4))} ${n(y+h-4)}`,lt(cur,.4),2,' opacity=".8"')+E(x+q*(w/2+3),y+h*.6,7,4,dk(cur,.14))}).join('')+R(X-22,y-17,w+44,6,'#D89A66',3)+C(X-22,y-14,5,'#FFD45E')+C(X+w+22,y-14,5,'#FFD45E'):'')};
const bunting=(x1,x2,y,sag,sz,cs)=>{let p='';const k=Math.max(3,Math.round((x2-x1)/(sz*2.1)));const Y=q=>y+Math.sin(q*Math.PI)*sag;p+=SL(Array.from({length:17},(_,i)=>`${i?'L':'M'}${n(x1+(x2-x1)*i/16)} ${n(Y(i/16))}`).join(' '),'#D8B48C',1.8);for(let i=0;i<k;i++){const q=(i+.5)/k,x=x1+(x2-x1)*q;p+=P(`M${n(x-sz*.62)} ${n(Y(q))} H${n(x+sz*.62)} L${n(x)} ${n(Y(q)+sz*1.3)}Z`,cs[i%cs.length])+(i%2?C(x,Y(q)+sz*.42,sz*.2,'#FFFFFF'):P(star5(x,Y(q)+sz*.45,sz*.27),'#FFFFFF'))}return p};
const RB5=['#FF9AB8','#FFD45E','#8FD8F8','#A8E29A','#C6ADF8'];
function livBG(W,H,fy,port){if(window.LIV5&&LIV5.on())try{return LIV5.livBG(W,H,fy,port,NT())}catch(e){console.log('liv5 bg',e)}   // 7.5.1：hero/liv5.js
 const g=uid('lv');const s=port?1:H/450,nt=NT();let d=`<defs>${lg(g+'a',nt?[[0,'#FFE6C2'],[1,'#FFD3B4']]:[[0,'#FFF9EE'],[1,'#FFE9D8']])}${lg(g+'f',nt?[[0,'#EFC68E'],[1,'#D29C66']]:[[0,'#F4D5A6'],[1,'#DDAE7C']])}${lg(g+'w',nt?[[0,'#E4CCF6'],[1,'#D2B6F0']]:[[0,'#EADCF8'],[1,'#DCCBF2']])}</defs>`+R(0,0,W,fy,`url(#${g}a)`);
 // 壁紙：直條＋小愛心小星星
 for(let x=10;x<W;x+=44)d+=R(x,0,18,fy,'#FFFFFF',0,' opacity=".34"');
 {let i=0;for(let y=26;y<fy-80;y+=46)for(let x=(i++%2?41:19);x<W;x+=88)d+=(i%2?P(heart(x+22,y,4.4),'#FFC9D6',' opacity=".6"'):P(star5(x+22,y,5),'#FFDFA0',' opacity=".75"'))}
 const cv=port?46:56;d+=R(0,fy-cv,W,cv,`url(#${g}w)`)+R(0,fy-cv-5,W,8,'#F6EEFD',3);for(let x=8;x<W;x+=64)d+=R(x,fy-cv+9,52,cv-22,'#F6EEFD',7,' opacity=".75"');d+=R(0,fy-8,W,9,'#C9B4E6');
 // 地板
 d+=R(0,fy,W,H-fy,`url(#${g}f)`);{let y=fy,h=12,i=0;while(y<H){d+=R(0,y,W,1.4,'#B98A62',0,' opacity=".3"');for(let x=(i%2?-20:40);x<W;x+=110+h)d+=R(x,y,1.4,h,'#B98A62',0,' opacity=".24"');y+=h;h*=1.22;i++}}
 // 窗戶、窗簾、陽光
 const bq=port?-1:1,wx=port?W*.81:W/2,wy=port?H*.085:30+(H-450)*.32,ww=port?W*.235:118,wh=port?Math.min(H*.115,110):106;
 d+=P(`M${n(wx-ww*.4)} ${n(wy+wh*.8)} H${n(wx+ww*.4)} L${n(wx+bq*ww*1.5)} ${n(H*.96)} H${n(wx+bq*ww*.1)}Z`,nt?'#F2E6FF':'#FFF6C8',` opacity="${nt?.1:.2}"`)+(nt?glowNt(W*.5,fy*.62,W*.5,fy*.5,.5)+glowNt(port?W*.5:W*.42,port?fy+(H-fy)*.6:H*.86,W*.46,(H-fy)*.5,.7):'')+winSc(wx,wy,ww,wh,'#FFC46E');
 d+=port?bunting(-6,W+6,8,14,15,RB5):bunting(-6,W/2-86,8,14,14,RB5)+bunting(W/2+86,W+6,8,14,14,RB5);if(nt)d+=port?lampStr(-6,W+6,4,20,9,.9):lampStr(-6,W/2-86,4,20,7,.9)+lampStr(W/2+86,W+6,4,20,7,.9);
 // 地毯
 const rx=port?W*.5:W*.42,ry=port?fy+(H-fy)*.74:H*.885,ra=port?W*.45:W*.3,rb=port?(H-fy)*.2:42;[[1,'#FFC4D6'],[.9,'#FFF3E2'],[.8,'#FFD6E2'],[.52,'#FFE7EE']].forEach(([k,c])=>{d+=E(rx,ry,ra*k,rb*k,c)});for(let i=0;i<16;i++){const a=i*Math.PI/8;d+=C(rx+ra*.85*Math.cos(a),ry+rb*.85*Math.sin(a),2.6,'#FFB2C8')}d+=P(heart(rx,ry-2,port?17:13),'#FFB2C8',' opacity=".8"');
 return svgW(`0 0 ${n(W)} ${n(H)}`,d)}
/* 擺法：直放 [中心 x（寬 400 的比例）、底 y、寬、高]；橫放用原本 800×450 的位置（左右撐開到整個畫面） */
const LAND={frame0:[24,50,90,72],frame1:[126,40,90,72],frame2:[228,50,90,72],cert:[496,46,212,106],craft:[505,158,190,92],tent:[14,226,132,144],sofa:[150,246,204,136],toybox:[446,298,92,78],piano:[566,236,150,122],table:[358,276,74,46],vase:[352,234,48,48],fruit:[394,240,44,44],toy0:[250,372,62,62],toy1:[322,384,62,62],toy2:[394,372,62,62],study:[718,96,80,196]};
const WALLK=/^(frame|cert|craft)/;
let LGEO=null;
function livGeo(W,H){const r=W/H,port=r<1.1;let vw,vh;if(port){vw=cl(660*r,400,520);vh=vw/r}else if(r>=800/450){vh=450;vw=450*r}else{vw=800;vh=800/r}const G={port,W:vw,H:vh,fy:port?vh*.53:297+(vh-450)*.66,store:port?'livp':'liv',ex:vh-450};
 G.wallMax=port?G.fy-6:292+G.ex*.66;G.floorMin=port?G.fy+14:310+G.ex*.66;G.floorMax=vh-2;
 if(port){const f=G.f=cl(vh/770,.84,1.06),fl=vh-G.fy,X=x=>x/400*vw,B=(cx,by,w,h)=>[X(cx)-w/2,by-h,w,h],cw=vw*.585,ch=Math.min(vh*.165,cw*.6),b1=G.fy+fl*.215,b2=G.fy+fl*.6,b3=G.fy+fl*.95;
  const top=(cx,t,w,h)=>[X(cx)-w/2,t,w,h];const tw=78*f,sy=b1-4;
  G.box={cert:[8,vh*.068,cw,ch],frame0:top(50,vh*.256,tw,62*f),frame1:top(138,vh*.247,tw,62*f),frame2:top(226,vh*.256,tw,62*f),craft:top(138,vh*.35,190*f,88*f),study:B(346,G.fy+8,88*f,214*f),
   sofa:B(112,b1,204*f,136*f),table:B(262,sy,76*f,46*f),vase:B(248,sy-42*f,46*f,46*f),fruit:B(280,sy-41*f,42*f,42*f),tent:B(78,b2,140*f,152*f),piano:B(312,b2-10*f,156*f,126*f),toybox:B(336,b3,98*f,82*f),toy0:B(58,b3-4,64*f,64*f),toy1:B(136,b3,64*f,64*f),toy2:B(214,b3-4,64*f,64*f)};
  G.in=(k,x,y)=>{const q=y/800;return [x/400*vw,WALLK.test(k)?q/.53*G.fy:G.fy+(q-.53)/.47*fl]};G.out=(k,x,y)=>[x/vw*400,800*(WALLK.test(k)?y/G.fy*.53:.53+(y-G.fy)/fl*.47)]}
 else{const sx=vw/800,oy=k=>WALLK.test(k)?G.ex*.4:G.ex*.66;G.in=(k,x,y,w)=>[(x+w/2)*sx-w/2,y+oy(k)];G.out=(k,x,y,w)=>[(x+w/2)/sx-w/2,y-oy(k)];G.box={};Object.keys(LAND).forEach(k=>{const [x,y,w,h]=LAND[k];const p=G.in(k,x,y,w);G.box[k]=[p[0],p[1],w,h]})}
 // 直放存的是「腳」的位置（不同手機高度不一樣也不會歪）
 G.blocks=[G.box.study];return G}
window.__b33lg=()=>{if(!LGEO)return null;const G=LGEO;return {W:G.W,H:G.H,wallMax:G.wallMax,floorMin:G.floorMin,floorMax:G.floorMax,blocks:G.blocks,store:G.store,
 load:(it,p)=>{const b=it.get(),h=G.port?b[3]:0;const q=G.in(it.key,p[0],p[1],b[2]);return [q[0],q[1]-h]},save:(it,x,y)=>{const b=it.get(),h=G.port?b[3]:0;return G.out(it.key,x,y+h,b[2])}}};
const keyOf=(el,cnt)=>{const a=el.dataset.a||(el.classList.contains('l31tb')?'table':'');if(!a)return '';cnt[a]=cnt[a]||0;const k=a+(a==='frame'||a==='toy'?cnt[a]:'');cnt[a]++;return k};
const zoneW=k=>WALLK.test(k);
function livLay(root){const wr=root.querySelector('.l31wrap'),st=root.querySelector('.l31st');if(!wr||!st)return;const W=wr.clientWidth,H=wr.clientHeight;if(W<40||H<40)return;const G=LGEO=livGeo(W,H);
 wr.classList.remove('l31scroll','l31port');wr.scrollLeft=0;st.style.width=W+'px';st.style.height=H+'px';root.classList.toggle('b33p',G.port);try{document.getElementById('screen').style.setProperty('--b33t',wr.getBoundingClientRect().top.toFixed(0)+'px')}catch(e){}
 const bk=n(G.W)+'_'+n(G.H)+(NT()?'n':'');const bg=st.querySelector('.l31bg');if(bg&&bg.__k!==bk){bg.__k=bk;bg.innerHTML=livBG(G.W,G.H,G.fy,G.port)}
 let sv={};try{sv=(V2.hm32||{})[G.store]||{}}catch(e){}const cnt={};const L=[];
 st.querySelectorAll(':scope>.l31it').forEach(el=>{const k=keyOf(el,cnt);let b=G.box[k];if(!b)return;b=b.slice(0,4);const mn=45*G.W/W;if(b[2]<mn){b[0]-=(mn-b[2])/2;b[2]=mn}if(b[3]<mn){b[1]-=mn-b[3];b[3]=mn}b[0]=cl(b[0],0,G.W-b[2]);const pc=(x,y)=>[(x/G.W*100).toFixed(3)+'%',(y/G.H*100).toFixed(3)+'%'];const [l,t]=pc(b[0],b[1]),[w,h]=pc(b[2],b[3]);Object.assign(el.style,{left:l,top:t,width:w,height:h});el.__hm32d={l,t};el.style.setProperty('--u',(W/G.W).toFixed(4));
  const mv=k!=='study'&&!((/^(frame|tent|sofa|toybox|piano)/.test(k))&&!el.classList.contains('on'))&&!(el.classList.contains('l31toy')&&el.querySelector('.b33pt'));const p=sv[k];
  if(mv&&Array.isArray(p)&&isFinite(p[0])&&isFinite(p[1])){let [x,y]=G.in(k,+p[0],+p[1],b[2]);if(G.port)y-=b[3];if(zoneW(k))y=cl(y,2,G.wallMax-b[3]);else y=cl(y+b[3],G.floorMin,G.floorMax)-b[3];x=cl(x,0,G.W-b[2]);const q=pc(x,y);el.style.left=q[0];el.style.top=q[1];b[4]=y}
  if(!zoneW(k)&&k!=='study')L.push([el,(b[4]!=null?b[4]:b[1])+b[3]]);if(/^(vase|fruit)$/.test(k)&&!(p&&mv))L[L.length-1][1]+=60});
 if(G.port)L.sort((a,b)=>a[1]-b[1]).forEach(([el],i)=>{el.style.zIndex=String(2+Math.min(i,12))})}
// 空的玩具格、手作格：淡淡的實物
const TOYP=[()=>shd(50,90,28,4)+C(30,30,11,'#C98A5A')+C(70,30,11,'#C98A5A')+E(50,72,25,20,'#D9A06B')+C(50,42,24,'#D9A06B')+E(50,50,11,8,'#F6DEC4')+C(41,39,3,'#3A2A3A')+C(59,39,3,'#3A2A3A')+E(50,47,3.4,2.4,'#6A3A2A')+SL('M45 53 Q50 57 55 53','#6A3A2A',2)+E(30,68,8,11,'#C98A5A')+E(70,68,8,11,'#C98A5A')+E(38,88,10,7,'#C98A5A')+E(62,88,10,7,'#C98A5A'),
 ()=>shd(50,90,28,4)+C(50,58,31,'#FF8A9A')+P('M50 27 A31 31 0 0 1 81 58 L50 58Z M50 89 A31 31 0 0 1 19 58 L50 58Z','#FFD45E')+C(50,58,8,'#FFFFFF')+hi(38,42,7,5,.6,-30),
 ()=>shd(50,90,34,4)+R(16,56,32,32,'#7EC6F0',5)+R(52,56,32,32,'#FF9AB8',5)+R(34,22,32,32,'#FFD45E',5)+P(star5(32,72,9),'#FFFFFF')+P(heart(68,72,8),'#FFFFFF')+C(50,38,8,'#FFFFFF')];
const CRP=[()=>P('M10 54 L90 18 L58 84 L46 60Z','#7EC6F0')+P('M90 18 L46 60 L48 78Z','#A8DCF8'),()=>P('M12 56 H88 L74 80 H26Z','#FF9AB8')+P('M50 12 V52 H22Z','#FFD45E')+P('M54 22 V52 H78Z','#FFE9A8'),()=>SL('M50 52 V92','#6FB85E',5)+[0,72,144,216,288].map(a=>C(50+17*Math.cos(a*D2R),38+17*Math.sin(a*D2R),12,'#FF9AB8')).join('')+C(50,38,10,'#FFE27A'),
 ()=>R(36,12,28,8,'#C98A5A',3)+E(50,50,30,32,'#FF8A7A')+SL('M34 26 Q24 50 34 76 M50 20 V80 M66 26 Q76 50 66 76','#FFC3A8',3)+R(38,80,24,7,'#C98A5A',3),()=>P('M50 10 L82 82 H18Z','#C6ADF8')+C(50,12,8,'#FFE27A')+P(star5(48,54,10),'#FFFFFF')+E(50,83,34,6,'#A88BE8'),()=>P(heart(50,50,30),'#FF7F9E')+hi(36,38,7,5,.6,-30)];
{const t5=(A,K)=>K.forEach((k,i)=>{const f=A[i];A[i]=()=>window.TOY5&&TOY5.on()?TOY5.s(k):f()});t5(TOYP,['bear','ball','blocks']);t5(CRP,['plane','boat','flower','lantern','hat','heart'])}   // 7.5.0：小玩具換成新畫風（hero/toy5.js）
const LF5=k=>window.TOY5&&TOY5.on()?TOY5.s(k):LF(k);
function livSkin(){const root=document.querySelector('#screen .liv31:not(.stu31)');if(!root)return;root.classList.add('b33l');
 // 還沒換到的：淡淡的實物
 root.querySelectorAll('.l31fu:not(.on),.l31fr:not(.on),.l31door:not(.on)').forEach(b=>{const a=b.dataset.a,sv=b.querySelector(':scope>svg');if(!sv)return;const door=a==='study';sv.outerHTML=bx(pale(LF(a==='frame'?'frame':door?'studyDoor':a,+b.dataset.i||0),door?.5:.56),a==='frame'?'0 0 100 80':door?'0 0 100 200':'');b.classList.add('b33no')});
 root.querySelectorAll('.l31toy').forEach((b,i)=>{const d=b.querySelector('.l31dash');if(d)d.outerHTML=`<span class="b33pt">${bx(pale(TOYP[i%3](),.56))}</span>`});
 root.querySelectorAll('.l31cr .l31cg i').forEach((c,i)=>{if(!c.innerHTML.trim())c.innerHTML=`<span class="b33pt">${bx(pale(CRP[i%6](),.62))}</span>`});
 const e=root.querySelector('.l31cert .l31empty');if(e){e.parentNode.innerHTML=[0,1,2,3].map(i=>`<span class="b33pt">${bx(pale(LF('cert',i),.62))}</span>`).join('')}
 // 獎狀：橫的小圖切掉上下空白，才能排大一點
 try{const c=root.querySelector('.l31cert'),L=window.LIV31S&&LIV31S.certs?LIV31S.certs():[];if(c){[...c.children].forEach((sp,i)=>{const v=sp.querySelector('svg');if(v&&(sp.classList.contains('b33pt')||(L[i]&&L[i][0]==='cert')))v.setAttribute('viewBox','2 5 96 76')});c.classList.toggle('b33c3',c.children.length>8)}}catch(e){}
 livLay(root);}
if(typeof SCREENS.living31==='function'){const _l=SCREENS.living31;const f=function(){LGEO=null;const r=_l.apply(this,arguments);try{shopArt();livSkin()}catch(e){console.log('b33 liv',e)}
  const ro=()=>{const q=document.querySelector('#screen .liv31.b33l');if(!q||S.screen!=='living31'){removeEventListener('resize',ro);return}try{livLay(q)}catch(e){}};addEventListener('resize',ro);return r};Object.assign(f,_l);SCREENS.living31=f}
/* 點開的小視窗：畫出是什麼東西（彩色的），下面排出要幾顆大寶石、已經有幾顆 */
const LIDS=['sofa31','toybox31','tent31','piano31','frame31_1','frame31_2','frame31_3','study31'];
function shopArt(){try{const B=window.BIG31;if(!B||!B.SHOP)return;LIDS.forEach(id=>{const it=B.SHOP[id];if(it&&!it.__b33){it.__b33=1;it.sil=it.art}})}catch(e){}}
setTimeout(shopArt,0);setTimeout(shopArt,800);
try{const B=window.BIG31;if(B&&typeof B.buy==='function'){const _b=B.buy;B.buy=function(id){shopArt();const it=B.SHOP&&B.SHOP[id];const own=it&&it.owned&&it.owned();const r=_b.apply(this,arguments);try{if(it&&!own&&LIDS.concat(['play33']).includes(id)){const c=[...document.querySelectorAll('.b31c')].pop(),q=c&&c.querySelector('.b31cost');if(q&&!c.querySelector('.b33gn')){const h=B.n();q.insertAdjacentHTML('afterend',`<p class="b33gn" aria-hidden="true">${Array.from({length:it.cost|0},(_,i)=>`<i class="${i<h?'on':''}">${B.art(26)}</i>`).join('')}</p>`)}}}catch(e){}return r}}}catch(e){}

/* ================= 二、我的家 home29 直放：一整間看得到的兩層小房子（屋頂＋樓上＋樓下＋雲朵電梯），後院三塊地由遠到近 =================
 * n29e 原本的門、小豬、櫃子、小屋、農場的圖和點擊都照用，只換位置；接點在 patches/9zzn_b33.py（__b33hk 鏡頭、__b33hp 位置、__b33cam、__b33walk 走路、__b33in 進場、__b33draw 背景）。
 * 座標：房子在 x＝HX0～1560，後院在 1560～1560+VW（同 n29e 的世界座標，地板 y=520 → 直放改成 G=460）。 */
const HS=1560,FY9=520;let HG=null;
window.__b33hk=(W,H,k)=>{if(H<=W){HG=null;return k}k=Math.min(W/760,H/1100);const VW=W/k,VH=H/k,EX=Math.max(0,VH-600);const G=460,FH=cl((VH-140-130)/2,430,585);
 HG={k,VW,VH,EX,G,FH,up:G-FH,ceil:G-2*FH,x0:HS-VW,h0:G+14-(FY9+28),h1:G-FH+14-(FY9+28),lift:HS-VW+VW*.607,cx:[.15,.405,.829].map(q=>HS-VW+VW*q)};
 const e=cl((VH-1100)/440,0,1);Object.assign(HG,{e,farm:{x:HS+VW*.5,y:470,s:1+.14*e},hut:{x:HS+VW*.765,y:470-262-34*e-30*e-70*e,s:1+.16*e},pet:{x:HS+VW*.275,y:470-262-34*e-86-190*e,s:.92+.24*e}});return k};
const FLR9={room:[0,1],bath24:[1,1],cab:[2,1],piggy5:[0,0],craft23:[1,0],living31:[2,0]};
window.__b33hp=p=>{const g=HG;if(!g)return {x:p.x,y:FY9,s:1,wx:p.x,wy:0};const f=FLR9[p.k];
 if(f){const x=g.cx[f[0]],y=f[1]?g.up:g.G;return {x,y,s:.95,wx:x+[72,66,-86][f[0]]+(p.k==='piggy5'?26:0),wy:f[1]?g.h1:g.h0}}
 const q=p.k==='farm'?g.farm:p.k==='play33'?g.hut:p.k==='pethouse'?g.pet:null;if(!q)return {x:p.x,y:FY9,s:1,wx:p.x,wy:0};
 const y=q.y+26-(FY9+28);return {x:q.x,y:q.y,s:q.s,wx:q.x+(p.k==='farm'?0:p.k==='play33'?-150*q.s:128*q.s),wy:y}};
window.__b33cam=(x,k)=>HG?(x<HS?HG.x0:HS)*k:0;
window.__b33in=(p,x)=>{const g=HG;if(!g)return [300,0,180,0];if(p){const q=__b33hp(p);return [q.wx,q.wy,q.wx-104<g.x0+40?q.wx+110:q.wx-104,q.wy]}if(x!=null&&x>HS)return [HS+g.VW*.5,g.h0+8,HS+g.VW*.5-110,g.h0+8];const a=g.x0+g.VW*.28;return [a,g.h0,a-108,g.h0]};
// 走路：同一層直直走；換樓層先走到雲朵電梯、坐上去、再走；去後院從樓下走出去
window.__b33walk=o=>{const g=HG;if(!g)return;const inH=o.hx<HS,toH=o.x<HS;const fl=o.hy<(g.h0+g.h1)/2&&inH?1:0;let ty,tf=0;
 if(o.y&&typeof o.y==='object'){ty=o.y.hy;tf=toH&&ty<(g.h0+g.h1)/2?1:0}else if(toH){tf=o.y!=null&&o.y<g.up+34?1:0;ty=tf?g.h1:g.h0}else ty=o.y==null?g.h0+8:cl(o.y,g.pet.y+20,560)-(FY9+28);
 const x=toH?cl(o.x,g.x0+74,HS-74):cl(o.x,HS+70,HS+g.VW-70);const Q=[];const lift=(a,b)=>{Q.push([g.lift,a]);Q.push([g.lift,b,1])};
 if(inH&&toH){if(fl!==tf)lift(fl?g.h1:g.h0,tf?g.h1:g.h0)}else if(inH){if(fl)lift(g.h1,g.h0);Q.push([HS+50,g.h0])}else if(toH){Q.push([HS-50,g.h0]);if(tf)lift(g.h0,g.h1)}
 Q.push([x,ty]);let hx=o.hx,hy=o.hy,px=o.px,py=o.py;const cloudEl=o.w.querySelector('.b33lift');
 const go1=()=>{if(!o.live())return;const q=Q.shift();if(!q){o.hero.classList.remove('walk');o.done();o.cb&&o.cb();return}const d=Math.hypot(q[0]-hx,q[1]-hy);if(d<4){go1();return}
  const dir=q[0]>=hx?1:-1;const dur=o.rm()?0:q[2]?.95:Math.min(2.2,d/560+.12);hx=q[0];hy=q[1];if(q[2]){px=hx+30;py=hy}else{px=hx-dir*(Q.length&&Q[0][2]?34:108);py=hy;if(hx<HS&&px<g.x0+50)px=hx+108;if(px>HS+g.VW-40)px=hx-108}
  o.hero.classList.toggle('walk',!!dur&&!q[2]);if(q[2]&&cloudEl){cloudEl.style.transition=dur?`transform ${dur}s linear`:'none';cloudEl.style.transform=`translateY(${n(hy-g.h0)}px)`}else if(cloudEl&&Q.length&&Q[0][2]&&Math.abs(q[0]-g.lift)<2){cloudEl.style.transition=dur?`transform ${Math.max(.2,dur)}s ease-in-out`:'none';cloudEl.style.transform=`translateY(${n(hy-g.h0)}px)`}
  o.step(hx,hy,px,py,dur);o.timer(go1,dur*1000+20)};go1()};
/* ---------- 房子 ---------- */
const tree9=(x,y,s,fr)=>window.HOUSE36&&HOUSE36.tree?HOUSE36.tree(x,y,s,fr):T(x,y,s,shd(0,2,46,8,.14)+R(-11,-74,22,76,'#B07A4A',8)+R(-11,-74,8,76,'#C48E5C',4)+C(0,-126,58,'#7FD078')+C(-40,-98,38,'#6CC468')+C(40,-98,38,'#6CC468')+C(-16,-150,26,'#A6E894',' opacity=".8"')+(fr?[[-30,-108],[22,-136],[34,-90],[-4,-96]].map(([a,b])=>C(a,b,8,fr)+C(a-2.4,b-2.4,2.2,'#FFFFFF',' opacity=".8"')).join(''):''));
const flw9=(x,y,s,c)=>window.HOUSE36&&HOUSE36.flw?HOUSE36.flw(x,y,s,c):T(x,y,s,SL('M0 0 V-18','#5DAA5A',2.6)+E(5,-7,5,2.4,'#7FCF74',' transform="rotate(-30 5 -7)"')+[0,72,144,216,288].map(a=>C(5.4*Math.cos(a*D2R),-22+5.4*Math.sin(a*D2R),4,c)).join('')+C(0,-22,3,'#FFE27A'));
const bush9=(x,y,s,c='#7FCF78')=>window.HOUSE36&&HOUSE36.bush?HOUSE36.bush(x,y,s):T(x,y,s,C(-26,-16,20,c)+C(26,-16,20,c)+C(0,-26,26,lt(c,.14))+R(-46,-16,92,16,c,8)+C(-12,-28,5,'#FF9AB8')+C(16,-20,5,'#FFE27A')+C(-28,-12,4,'#FFFFFF'));
const lampH=(x,y,len,c='#FFC860')=>E(x,y+len+30,42,16,'#FFF6C8',' opacity=".6"')+SL(`M${n(x)} ${n(y)} V${n(y+len)}`,'#C8A070',3)+C(x,y+len+22,7,'#FFFBE6')+P(`M${n(x-23)} ${n(y+len+20)} Q${n(x)} ${n(y+len-12)} ${n(x+23)} ${n(y+len+20)}Z`,c)+R(x-23,y+len+17,46,5,lt(c,.45),2.5);
const picA=[(w,h)=>R(-w/2,-h/2,w,h,'#CFEFFF',5)+C(w*.24,-h*.2,h*.14,'#FFD84A')+P(`M${-w/2} ${h*.3} Q${-w*.2} ${-h*.12} ${w*.08} ${h*.22} Q${w*.28} 0 ${w/2} ${h*.2} V${h/2} H${-w/2}Z`,'#8ED87A'),(w,h)=>R(-w/2,-h/2,w,h,'#FFE6EF',5)+P(heart(0,h*.04,h*.26),'#FF7FA8')+hi(-h*.12,-h*.08,h*.06,h*.04,.7),(w,h)=>R(-w/2,-h/2,w,h,'#FFF6CF',5)+P(star5(0,h*.02,h*.34),'#FFC93F')+C(-w*.34,-h*.28,3,'#FF9AB8')+C(w*.34,h*.26,3,'#7EC6F0'),(w,h)=>R(-w/2,-h/2,w,h,'#E6F7DC',5)+SL(`M0 ${h*.4} V${-h*.04}`,'#5DAA5A',4)+[0,72,144,216,288].map(a=>C(h*.15*Math.cos(a*D2R),-h*.12+h*.15*Math.sin(a*D2R),h*.12,'#C6ADF8')).join('')+C(0,-h*.12,h*.09,'#FFE27A')];
const pic9=(x,y,w,h,i,fr)=>T(x,y,1,SL(`M${-w*.3} ${-h/2-8} L0 ${-h/2-22} L${w*.3} ${-h/2-8}`,'#C8A070',2)+R(-w/2-8,-h/2-8,w+16,h+16,fr,9)+R(-w/2-8,-h/2-8,w+16,5,lt(fr,.4),3)+picA[i%4](w,h));
function houseSVG(u){const g=HG,{x0,G,FH,up,ceil,VW,EX,cx,lift}=g;const id=uid('hs');const a=x0+16,b=HS-14,mid=(a+b)/2,top=-EX;let d=`<defs>${lg(id+'s',[[0,'#8FD4FB'],[1,'#E4F6FF']])}${lg(id+'r',[[0,'#FF9C8C'],[1,'#EB6A72']])}${lg(id+'g',[[0,'#A6E584'],[1,'#78CB64']])}${lg(id+'f',[[0,'#F4CD9C'],[1,'#DDA676']])}${lg(id+'l',[[0,'#8E9BEA'],[.6,'#C9B8F6'],[1,'#FFDDEB']])}</defs>`;
 // 天空、遠山、草地
 d+=R(x0-20,top,VW+20,600+EX,`url(#${id}s)`)+C(b-46,top+66,34,'#FFE27A')+C(b-46,top+66,50,'#FFE27A',' opacity=".3"')+cloud(a+70,top+70,.72)+cloud(mid+110,top+44,.5)+P(`M${x0-20} 470 Q${n(x0+120)} 380 ${n(mid)} 430 T${HS} 400 V600 H${x0-20}Z`,'#BDEBA0')+R(x0-20,G+20,VW+20,140,`url(#${id}g)`);
 // 煙囪、屋頂
 const rt=Math.max(top+16,ceil-250),rh=ceil-rt;d+=R(b-168,rt+rh*.1,52,rh*.7,'#F2B48C',5)+R(b-176,rt+rh*.1-12,68,16,'#E0946C',5)+(rh>150?[[0,0,11],[14,-26,8],[4,-48,6]].map(([x,y,r])=>C(b-142+x,rt+rh*.1-28+y,r,'#FFFFFF',' opacity=".85"')).join(''):'');
 const sh=Math.min(150,rh*.7);d+=P(`M${a-14} ${n(ceil+6)} L${n(a+sh)} ${n(rt+10)} Q${n(a+sh+4)} ${n(rt)} ${n(a+sh+16)} ${n(rt)} H${n(b-sh-16)} Q${n(b-sh-4)} ${n(rt)} ${n(b-sh)} ${n(rt+10)} L${b+12} ${n(ceil+6)}Z`,`url(#${id}r)`)+`<clipPath id="${id}rc"><path d="M${a-14} ${n(ceil+6)} L${n(a+sh)} ${n(rt)} H${n(b-sh)} L${b+12} ${n(ceil+6)}Z"/></clipPath><g clip-path="url(#${id}rc)">`;
 for(let y=rt+30,i=0;y<ceil+6;y+=30,i++)d+=SL(Array.from({length:Math.ceil(VW/44)+2},(_,j)=>`${j?'':'M'+n(a-40+(i%2?22:0))+' '+n(y)} q22 18 44 0`).join(' '),'#D8585F',2.6,' opacity=".45"');d+='</g>'+SL(`M${n(a+sh+10)} ${n(rt+6)} H${n(b-sh-10)}`,'#FFC7B8',5,' opacity=".8"');
 // 小閣樓圓窗（亮著燈）
 {const r=Math.min(44,rh*.27),y=rt+rh*.56;d+=C(mid,y,r+9,'#FFF3E0')+C(mid,y,r,'#FFE58E')+`<clipPath id="${id}ow"><circle cx="${n(mid)}" cy="${n(y)}" r="${n(r)}"/></clipPath><g clip-path="url(#${id}ow)">${P(`M${n(mid-r)} ${n(y-r)} H${n(mid-r*.35)} Q${n(mid-r*.5)} ${n(y)} ${n(mid-r)} ${n(y+r*.5)}Z M${n(mid+r)} ${n(y-r)} H${n(mid+r*.35)} Q${n(mid+r*.5)} ${n(y)} ${n(mid+r)} ${n(y+r*.5)}Z`,'#FF9AB8')}</g>`+P(star5(mid,y+r*.06,r*.36),'#FFFFFF')+R(mid-r-12,y+r+3,2*r+24,9,'#F2C08C',4)}
 d+=R(a-22,ceil-2,b-a+44,16,'#FFF3E0',8)+R(a-22,ceil+9,b-a+44,5,'#E8C8A0',2.5);
 // 兩層的牆（六個房間六種顏色）
 const bd=[a+12,(cx[0]+cx[1])/2,lift-54,lift+54,b-12];const COL=[[['#FFDDE9','#FFC9DB'],['#DDF1FF','#C5E6FC'],0,['#FFF1CC','#FFE3A6']],[['#FFE3D2','#FFD0B8'],['#FFF0C8','#FFE2A0'],0,['#DDF6DC','#C2EBC4']]];
 d+=R(a,ceil+12,b-a,G-ceil-12,'#FFF6E8');
 [[up,0],[G,1]].forEach(([fy,r])=>{const cy=fy-FH+(r?22:14);
  [0,1,3].forEach(i=>{const X=bd[i],w=bd[i+1]-X,c=COL[r][i];const q=id+r+i;d+=`<defs>${lg(q,[[0,c[0]],[1,c[1]]])}</defs>`+R(X,cy,w,fy-cy,`url(#${q})`);for(let x=X+12;x<X+w-10;x+=34)d+=R(x,cy,14,fy-cy-86,'#FFFFFF',0,' opacity=".28"');
   d+=R(X,fy-86,w,86,lt(c[1],.55))+R(X,fy-91,w,8,'#FFFFFF',3);for(let x=X+8;x+34<X+w;x+=44)d+=R(x,fy-74,34,58,'#FFFFFF',6,' opacity=".5"');d+=R(X,fy-9,w,9,dk(c[1],.1))});
  // 吊燈、彩旗、圖畫、小窗（樓層越高放越多）
  const gap=FH-402*.95-22;d+=bunting(bd[0]+4,bd[2]-4,cy+4,10,12,RB5)+bunting(bd[3]+4,bd[4]-4,cy+4,8,12,RB5);
  const m01=bd[1],hy=fy-402*.95;
  if(gap>110){const y=cy+34+(gap-50)/2,h=Math.min(86,gap-64);const A=r?[[cx[0],2,'#7EC6F0'],[cx[1],0,'#FF9AB8']]:[[cx[0],3,'#FFD45E'],[cx[1],1,'#8FD0B4']];
   if(r)d+=winSc(cx[0],y-h/2,h*1.25,h,'#FF9AB8')+pic9(cx[1],y,h*1.1,h*.84,0,'#F0B070')+winSc(cx[2],y-h/2,h*1.4,h,'#8FD8A0');else d+=pic9(cx[0],y,h*1.1,h*.84,1,'#F0B070')+winSc(cx[1],y-h/2,h*1.25,h,'#8FC8F4')+pic9(cx[2]-h*.72,y,h*.98,h*.8,2,'#FF9AB8')+pic9(cx[2]+h*.72,y,h*.98,h*.8,3,'#7EC6F0');
   d+=lampH(m01,cy,Math.max(16,gap*.34))}
  else d+=lampH(m01,cy,Math.max(12,gap*.4))
 });
 // 門旁邊的小東西
 const sc9=(x,y)=>R(x-5,y,10,26,'#D89A66',4)+P(`M${n(x-15)} ${n(y+4)} L${n(x-9)} ${n(y-20)} H${n(x+9)} L${n(x+15)} ${n(y+4)}Z`,'#FFE8A8')+E(x,y+6,26,12,'#FFF6C8',' opacity=".45"');
 d+=sc9(bd[1],up-196)+sc9(bd[1],G-196);
 // 雲朵電梯
 {const y1=ceil+30,w=88;d+=R(lift-54,ceil+14,108,G-ceil-14,'#F2DDBE')+P(`M${n(lift-w/2)} ${G} V${n(y1+44)} A44 44 0 0 1 ${n(lift+w/2)} ${n(y1+44)} V${G}Z`,`url(#${id}l)`);for(let i=0;i<13;i++){const y=y1+44+i*(G-y1-90)/12,x=lift+((i*37)%56-28);d+=P(star5(x,y,3+i%3),'#FFFFFF',` opacity="${i%2?.9:.55}"`)}
  d+=SL(`M${n(lift-w/2+6)} ${n(y1+34)} V${G-4} M${n(lift+w/2-6)} ${n(y1+34)} V${G-4}`,'#FFD45E',4)+[up,G].map(y=>R(lift-54,y-9,108,9,'#D9B98E')).join('')}
 // 樓板、地板
 d+=[[up,0],[G,1]].map(([y,r])=>R(a,y,b-a,r?30:24,`url(#${id}f)`,4)+R(a,y,b-a,4,'#FFE6C4')+Array.from({length:Math.ceil((b-a)/76)},(_,i)=>R(a+22+i*76,y+4,1.8,r?26:20,'#B98A62',0,' opacity=".35"')).join('')).join('');
 d+=`<g class="b33lift">${E(lift,G+12,44,9,'#FFFFFF')+C(lift-26,G+6,13,'#FFFFFF')+C(lift+26,G+6,13,'#FFFFFF')+C(lift-6,G+1,16,'#FFFFFF')+C(lift+12,G+2,13,'#FFFFFF')+E(lift,G+18,38,4,'#D6E6FA')}</g>`;
 // 外牆、地基、花圃、小路
 d+=R(a-6,ceil+12,14,G-ceil+18,'#FFF9EE',4)+R(b-8,ceil+12,14,G-ceil+18,'#FFF9EE',4)+R(b+4,ceil+12,3,G-ceil+18,'#E8D4B8')+R(a-10,G+30,b-a+20,12,'#D8B490',4);for(let i=0;i<Math.ceil((b-a)/52);i++)d+=R(a-4+i*52,G+32,46,8,'#E6C8A6',3);
 d+=P(`M${n(lift-40)} ${G+42} H${n(lift+40)} Q${n(lift+90)} 560 ${HS+30} 556 V592 Q${n(lift-40)} 600 ${n(lift-70)} 600 H${n(lift-90)} Q${n(lift-30)} 560 ${n(lift-40)} ${G+42}Z`,'#F8E8C8');
 [[.05,'#FF9AB8'],[.11,'#FFE27A'],[.18,'#FFFFFF'],[.25,'#C6ADF8'],[.33,'#FF9AB8'],[.4,'#FFE27A'],[.47,'#FFFFFF']].forEach(([q,c],i)=>{d+=flw9(x0+VW*q,G+(i%2?78:64),1.1,c)});d+=bush9(x0+34,G+58,.8)+bush9(x0+VW*.52,G+56,.62);return d}
/* ---------- 後院：遠（寵物小屋）→ 中（遊戲室）→ 近（農場） ---------- */
function yardSVG(){const g=HG,{VW,EX,e}=g,X=q=>HS+VW*q,top=-EX,id=uid('yd');const P0=g.pet,H0=g.hut,F0=g.farm,hz=P0.y-60;let d=`<defs>${lg(id+'s',[[0,'#8FD4FB'],[1,'#E8F8FF']])}${lg(id+'a',[[0,'#CDF0AE'],[1,'#AEE392']])}${lg(id+'b',[[0,'#B2E694'],[1,'#94D87C']])}${lg(id+'c',[[0,'#98DC7E'],[1,'#74C862']])}</defs>`+R(HS,top,VW+30,600+EX,`url(#${id}s)`);
 const sky=hz-top;d+=C(X(.84),top+70,36,'#FFE27A')+C(X(.84),top+70,54,'#FFE27A',' opacity=".3"');
 {const cx=X(.52),cy=hz+20,r=Math.min(VW*.44,sky*.86);['#FF9AB0','#FFD98A','#A8E6A0','#9CD6FA','#C9B4F6'].forEach((c,i)=>{const q=r-i*15;d+=SL(`M${n(cx-q)} ${n(cy)} A${n(q)} ${n(q)} 0 0 1 ${n(cx+q)} ${n(cy)}`,c,15,' opacity=".62" style="stroke-linecap:butt"')})}
 d+=cloud(X(.2),top+Math.min(120,sky*.3),.95)+cloud(X(.6),top+Math.min(210,sky*.46),.7)+cloud(X(.93),top+Math.min(250,sky*.6),.55)+bird(X(.42),top+70,1.8)+bird(X(.5),top+96,1.4);
 d+=P(`M${HS} ${n(hz+34)} Q${n(X(.2))} ${n(hz-46)} ${n(X(.46))} ${n(hz+10)} T${n(X(1.04))} ${n(hz-22)} V600 H${HS}Z`,'#D6F3BC')+P(`M${HS} ${n(P0.y-30)} Q${n(X(.3))} ${n(P0.y-84)} ${n(X(.62))} ${n(P0.y-26)} T${n(X(1.04))} ${n(P0.y-8)} V600 H${HS}Z`,`url(#${id}a)`);
 d+=tree9(X(.6),P0.y-6,.72,'#FF8A80')+tree9(X(.045),P0.y+6,.8)+tree9(X(.95),H0.y-54,.86,'#FFB25E');
 d+=P(`M${HS} ${n(H0.y+20)} Q${n(X(.36))} ${n(H0.y-14)} ${n(X(.56))} ${n(H0.y-40)} Q${n(X(.8))} ${n(H0.y-66)} ${n(X(1.04))} ${n(H0.y-34)} V600 H${HS}Z`,`url(#${id}b)`);
 d+=P(`M${HS} ${n(F0.y-92)} Q${n(X(.3))} ${n(F0.y-128)} ${n(X(.6))} ${n(F0.y-96)} T${n(X(1.04))} ${n(F0.y-108)} V600 H${HS}Z`,`url(#${id}c)`);
 // 彎彎的小路：後門 → 農場前 → 遊戲室 → 寵物小屋
 const pt=(w,c)=>SL(`M${HS-20} 566 H${n(X(.72))} C${n(X(1.02))} 566 ${n(X(1.04))} ${n(H0.y+96)} ${n(X(.84))} ${n(H0.y+40)} C${n(X(.72))} ${n(H0.y+10)} ${n(X(.52))} ${n(H0.y+34)} ${n(X(.4))} ${n(P0.y+44)} L${n(P0.x+4)} ${n(P0.y+12)}`,c,w);d+=pt(50,'#EBD4A4')+pt(42,'#FBEBCB');
 [[.05,F0.y-150,'#FF9AB8'],[.12,F0.y-172,'#FFFFFF'],[.2,F0.y-140,'#FFE27A'],[.46,F0.y-150,'#C6ADF8'],[.93,H0.y+70,'#FF9AB8'],[.52,P0.y+20,'#FFFFFF'],[.04,P0.y+60,'#FFE27A'],[.62,P0.y+34,'#FF9AB8'],[.05,592,'#FFFFFF'],[.42,594,'#FF9AB8'],[.6,592,'#FFE27A'],[.86,594,'#C6ADF8'],[.96,560,'#FF9AB8']].forEach(([q,y,c],i)=>{d+=flw9(X(q),y,1+(i%3)*.12,c)});
 d+=bush9(X(.94),F0.y-104,.8)+bush9(X(.34),P0.y+66+20*e,.66,'#8AD680');
 // 屋子的外牆（左邊一條，知道是從這裡走出來）
 d+=R(HS-20,top,34,G9(),'#FFF9EE')+R(HS+12,top,4,G9(),'#E8D4B8');return d}
const G9=()=>460+HG.EX+34;
window.__b33HG=()=>HG;
window.__b33draw=(w,tall,u)=>{const root=w.closest('.h29');if(root)root.classList.toggle('b33t',!!(tall&&HG));let v=w.querySelector(':scope>.h29t33');if(!tall||!HG){if(v)v.remove();return}
 if(!v){v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('class','h29t33');v.setAttribute('preserveAspectRatio','xMinYMax meet');v.setAttribute('aria-hidden','true');const pl=w.querySelector('.h29pl');w.insertBefore(v,pl)}
 v.setAttribute('viewBox',`0 ${n(-HG.EX)} 2900 ${n(600+HG.EX)}`);v.innerHTML=`<g>${yardSVG()}</g><g>${window.HOUSE36&&HOUSE36.tall?'':houseSVG(u)}</g>`};
/* ---------- 橫放（iPad、手機橫的）：最上面那排畫往下移、彩虹整道看得到 ---------- */
function land9(){try{const v=document.querySelector('#screen .h29 .h29w>svg.h29bg');if(!v||v.__b33)return;v.__b33=1;[[180,-200],[700,-230],[1200,-190],[450,-190],[960,-200]].forEach(([x,y])=>{const g=v.querySelector(`:scope>g[transform="translate(${x} ${y})"]`);if(g)g.setAttribute('transform',`translate(${x} ${x===960?-112:-118})`)});
 const rb=[...v.querySelectorAll(':scope>g[opacity=".55"]')].find(g=>/A520 520/.test(g.innerHTML));if(rb){rb.setAttribute('transform',`translate(${HS+640} 430) scale(.68) translate(${-(HS+640)} 40)`);const sun=v.querySelector(':scope>g[transform="translate(2700 70)"]');if(sun)v.insertBefore(rb,sun)}
 }catch(e){console.log('b33 land',e)}}
if(typeof SCREENS.home29==='function'){const _h=SCREENS.home29;const f=function(){const r=_h.apply(this,arguments);land9();return r};Object.assign(f,_h);SCREENS.home29=f}

const css7=document.createElement('style');css7.id='b33lhcss';css7.textContent=`
.b33l .l31st{isolation:isolate;border-radius:20px;box-shadow:0 0 0 3px rgba(255,236,190,.5)}.b33l .l31wrap{align-items:stretch;justify-content:flex-start;border-radius:20px;background:#FFF3E6}
.b33l .l31it.b33no>svg{opacity:.92}.b33pt{display:block;width:100%;height:100%}.b33pt svg{width:100%;height:100%;display:block}
.b33l .l31g{right:auto;left:50%;bottom:-6px;transform:translateX(-50%);font-size:18px;line-height:26px;border-radius:15px;padding:0 9px 0 6px;box-shadow:0 2px 5px rgba(60,40,90,.25)}.b33l .l31g svg{width:20px;height:20px;flex:none}.b33l .l31door .l31g{bottom:34%}
.b33l .l31cert span{min-width:0;min-height:0}.b33l .l31fr .l31g{bottom:50%;transform:translate(-50%,50%)}.b33l .l31cert{padding:5px;border-radius:14px;background:rgba(255,255,255,.5);box-shadow:inset 0 0 0 3px rgba(232,184,122,.55);box-sizing:border-box}
.b33l.b33p .l31cert{grid-template-columns:repeat(4,1fr)!important;gap:3px 5px}.b33l.b33p .l31cert.b33c3{grid-template-rows:repeat(3,1fr)}
.b33l .l31it:focus-visible{outline:4px solid #FFC93F;outline-offset:2px;border-radius:14px}
@media (max-width:420px){.b33l .l31g{font-size:16px;line-height:23px;padding:0 7px 0 5px}.b33l .l31g svg{width:17px;height:17px}}@media (max-height:430px){.b33l .l31g{font-size:15px;line-height:20px;padding:0 6px 0 4px}.b33l .l31g svg{width:15px;height:15px}}
.b33l.b33p~.hm32bar{top:max(4px,calc(var(--b33t,100px) - 54px));bottom:auto;left:auto;right:8px;transform:none;padding:5px 8px;gap:8px}.b33l.b33p~.hm32bar .btn,.b33l.b33p~.hm32bar .btn2{min-height:46px}.b33l.b33p~.hm32bar .hm32tip{display:none}
.b33gn{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;margin:2px auto 8px;max-width:210px}.b33gn i{width:30px;height:30px;opacity:.3;display:block}.b33gn i.on{opacity:1}.b33gn svg{width:100%;height:100%;display:block}
.h29.b33t .h29w>svg.h29bg{display:none}.h29.b33t .h29vp{background:#8FD4FB}.h29.yard.tall.b33t .h33gop{display:none!important}
.h29.b33t .h29go{top:auto;bottom:8px;margin:0;height:56px;min-width:60px}.h29.b33t .h29hit[data-k="farm"] .nm{top:-8px;bottom:auto;left:50%}
.h29.b33t .h29hit .nm{top:calc(var(--k)*-34px - 10px);padding:2px 10px;font-size:max(15px,calc(var(--k)*25px))}.h29.b33t .h29hit[data-k="cab"] .nm,.h29.b33t .h29hit[data-k="piggy5"] .nm{top:-4px}
.h29:not(.tall) .h29hit:not([data-k="farm"]):not([data-k="play33"]) .nm{top:calc(var(--k)*-20px - 10px)}@media (max-height:430px){.h29:not(.tall) .h29hit .nm{font-size:14px;padding:2px 6px}}
.h29.b33t .h29hits{z-index:1}.h29.b33t .h29hero,.h29.b33t .h29pet{z-index:2}
`;document.head.appendChild(css7);

/* ================= 三、書房 study31：跟客廳同一個做法——場景照畫面比例鋪滿、直放自己的擺法；黑板、書架、書桌、地球儀重畫 ================= */
const CK5=['#FF8A9E','#7EC6F0','#FFD45E','#8ED27A','#B8A4F4','#FFAE6A'];
const STU={
 // 小黑板 220×156：粉筆畫（太陽、小房子、花、彩虹），沒有字
 board:()=>{const ch=(d,c,w=3)=>SL(d,c,w,' opacity=".92"');return R(3,5,214,140,'#8E5A30',12)+R(0,0,214,138,'#D89A5C',12)+R(4,3,206,6,'#F2C48C',4)+R(12,12,190,114,'#2F7A62',7)+R(12,12,190,114,'#3C8E72',7,' opacity=".6"')+P('M20 20 L70 20 L24 80Z','#FFFFFF',' opacity=".07"')+
  C(44,42,12,'none',' stroke="#FFE27A" stroke-width="3.4"')+[0,45,90,135,180,225,270,315].map(a=>ch(`M${n(44+17*Math.cos(a*D2R))} ${n(42+17*Math.sin(a*D2R))} L${n(44+23*Math.cos(a*D2R))} ${n(42+23*Math.sin(a*D2R))}`,'#FFE27A')).join('')+
  ch('M84 104 V74 L108 52 L132 74 V104Z','#FFFFFF')+ch('M101 104 V86 H115 V104','#FFC3D4')+ch('M120 80 h7 v8 h-7Z','#BFE8FF',2.4)+
  ['#FF9AAE','#FFE27A','#A8E8B8'].map((c,i)=>ch(`M${146+i*6} 60 A${22-i*6} ${22-i*6} 0 0 1 ${190-i*6} 60`,c,3.4)).join('')+
  ch('M168 108 V88','#A8E8B8')+[0,72,144,216,288].map(a=>C(168+7*Math.cos(a*D2R),80+7*Math.sin(a*D2R),4.4,'none',' stroke="#FFB3CC" stroke-width="2.6"')).join('')+C(168,80,3,'#FFE27A')+ch('M22 110 q8 -7 16 0 q8 -7 16 0 q8 -7 16 0','#BFE8FF')+P(heart(66,86,6),'none',' stroke="#FFB3CC" stroke-width="2.8"')+
  R(8,132,198,12,'#C8843F',4)+R(8,132,198,4,'#F2C48C',2)+[[26,'#FFFFFF'],[46,'#FFB3CC'],[64,'#FFE27A'],[82,'#A8E8FF']].map(([x,c])=>R(x,127,14,6,c,3)).join('')+R(150,122,34,12,'#7A62C8',3)+R(150,130,34,5,'#EDE6FB',2)},
 // 書架 170×250：四層書和小玩具，下面兩扇門
 books:()=>{const bk=(x,y,w,h,c,r)=>`<g${r?` transform="rotate(${r} ${x} ${y})"`:''}>${R(x,y-h,w,h,c,1.8)+R(x+w*.22,y-h+4,w*.56,3,lt(c,.6),1)+R(x+w*.22,y-9,w*.56,2.4,lt(c,.6),1)}</g>`;const row=(x,y,L)=>{let s='',q=x;L.forEach(([w,h,c,r])=>{s+=bk(q,y,w,h,c,r);q+=w+1+(r?5:0)});return s};
  let s=shd(85,248,82,5,.18)+R(4,6,162,240,'#A86C3A',8)+R(0,2,162,240,'#D89A5C',8)+R(9,12,144,168,'#F7E0B8',4)+R(9,12,144,8,'#8E5A30',2,' opacity=".22"');
  [54,96,138,180].forEach(y=>{s+=R(9,y,144,7,'#C8843F',1)+R(9,y,144,2,'#F2C48C')+R(9,y+7,144,4,'#8E5A30',0,' opacity=".16"')});
  s+=row(14,54,[[11,30,CK5[0]],[9,26,CK5[1]],[13,33,CK5[2]],[10,28,CK5[3]],[11,31,CK5[4]]])+T(98,54,.36,shd(0,0,30,5)+P('M-20 0 L-15 -30 H15 L20 0Z','#8FCBF4')+C(-14,-44,16,'#7CCB6A')+C(14,-44,16,'#7CCB6A')+C(0,-56,18,'#93D97F'))+row(116,54,[[10,32,CK5[5]],[12,27,CK5[1]],[9,30,CK5[0]]]);
  s+=row(14,96,[[10,29,CK5[4]],[12,32,CK5[5]]])+T(56,96,.42,E(0,-28,24,26,'#D9A06B')+C(-17,-62,9,'#D9A06B')+C(17,-62,9,'#D9A06B')+C(0,-48,21,'#D9A06B')+E(0,-42,9,7,'#F6DEC4')+C(-8,-51,2.8,'#3A2A3A')+C(8,-51,2.8,'#3A2A3A')+E(0,-45,3,2.2,'#6A3A2A')+E(0,-24,12,14,'#F0CDA4')+E(-16,-5,10,6,'#D9A06B')+E(16,-5,10,6,'#D9A06B'))+row(76,96,[[11,30,CK5[2]],[10,33,CK5[1]],[12,27,CK5[0]],[10,31,CK5[3]],[11,28,CK5[4],8]]);
  s+=row(14,138,[[12,28,CK5[1]],[10,32,CK5[0]],[11,29,CK5[3]],[10,33,CK5[5]],[12,26,CK5[4]]])+R(82,114,34,24,'#FF9AB8',4)+R(82,114,34,8,'#FFC3D4',3)+P(star5(99,129,6),'#FFFFFF')+row(121,138,[[10,30,CK5[2]],[11,27,CK5[1]],[9,32,CK5[0]]]);
  s+=T(32,180,.44,P('M-14 -14 Q-20 -52 0 -78 Q20 -52 14 -14Z','#FFFFFF')+P('M-11 -54 Q-6 -70 0 -78 Q6 -70 11 -54Z','#FF8A9E')+C(0,-40,7,'#7EC6F0')+P('M-14 -26 L-26 -6 L-11 -12Z M14 -26 L26 -6 L11 -12Z','#FF8A9E')+P('M-8 -13 Q0 8 8 -13Z','#FFC93F'))+row(52,180,[[12,31,CK5[3]],[10,28,CK5[2]],[11,33,CK5[4]],[12,29,CK5[0]],[10,32,CK5[1]],[11,27,CK5[5]],[10,30,CK5[3]]]);
  return s+R(9,192,70,44,'#E8B47C',5)+R(83,192,70,44,'#E8B47C',5)+R(15,198,58,32,'#F2C894',4)+R(89,198,58,32,'#F2C894',4)+P(star5(44,214,8),'#FFE9A8')+P(heart(118,213,7),'#FFB3CC')+C(74,214,3,'#8E5A30')+C(88,214,3,'#8E5A30')+R(-3,-1,168,9,'#E8B47C',4)+R(-3,-1,168,3,'#F6D4A4',2)},
 // 書桌＋小椅子 260×200
 desk:()=>{const u=uid('dk');return `<defs>${rg(u,[[0,'#FFF2B0'],[1,'#FFE27A']]).replace(/<stop offset="1"[^>]*>/,'<stop offset="1" stop-color="#FFE27A" stop-opacity="0"/>')}</defs>`+shd(130,194,120,6,.18)+R(16,98,12,94,'#B87A44',3)+R(150,98,96,90,'#D89A5C',6)+R(156,104,84,24,'#F2C894',4)+R(156,132,84,24,'#F2C894',4)+R(156,160,84,22,'#F2C894',4)+[116,144,171].map((y,i)=>C(198,y,4,CK5[i*2])).join('')+R(4,86,252,16,'#C8843F',6)+R(4,84,252,9,'#E8B47C',5)+R(10,85,240,3,'#F8DCB0',2)+
  C(64,52,44,`url(#${u})`)+SL('M34 84 L30 44 L56 26','#7A62C8',6)+C(30,44,5,'#5A46A8')+P('M42 30 L66 12 Q82 22 80 40Z','#9A84E8')+P('M46 31 L67 16','none',' stroke="#CFC2FA" stroke-width="3" stroke-linecap="round"')+C(66,30,7,'#FFF6C8')+E(34,84,17,5,'#5A46A8')+
  P('M84 84 L92 64 Q108 58 122 66 Q136 58 152 64 L160 84Z','#FFFFFF')+P('M122 66 V84','none',' stroke="#D8CCEC" stroke-width="2"')+C(106,73,5,'#FFD45E')+P('M96 80 Q104 72 114 80','none',' stroke="#8ED27A" stroke-width="3" stroke-linecap="round"')+P(heart(140,73,5.6),'#FF9AB8')+P('M82 84 H162 L160 88 H84Z','#7EC6F0')+`<g transform="rotate(-24 158 70)">${R(150,62,30,6,'#FFB84E',2)+P('M150 62 L142 65 L150 68Z','#FFE0C0')+R(176,62,6,6,'#FF8A9E',2)}</g>`+
  R(186,72,46,11,CK5[0],3)+R(190,61,40,11,CK5[1],3)+R(186,51,44,10,CK5[2],3)+[77,66,55].map(y=>R(222,y-3,6,6,'#FFFFFF',1,' opacity=".75"')).join('')+T(208,51,.34,C(0,-22,22,'#FF6F6F')+P('M0 -40 Q2 -54 12 -56','none',' stroke="#7A5A3A" stroke-width="5" stroke-linecap="round"')+E(12,-46,10,5,'#7CCB6A',' transform="rotate(-24 12 -46)"')+hi(-8,-30,5,8,.6,20))+
  // 椅子（在桌子前面一點）
  R(58,116,8,40,'#C8843F',3)+R(116,116,8,40,'#C8843F',3)+R(54,92,74,34,'#FF9AB8',12)+R(60,97,62,22,'#FFC3D4',9)+P(heart(91,107,8),'#FFFFFF')+R(50,146,82,13,'#FFB3CC',7)+R(50,153,82,8,'#F27EA4',4)+R(56,160,8,34,'#B87A44',3)+R(118,160,8,34,'#B87A44',3)+R(74,158,7,30,'#A86C3A',3)+R(101,158,7,30,'#A86C3A',3)},
 // 地球儀（站在地上的木架）120×170；.a31xspin 是原本轉的那一層
 globe:()=>{const u=uid('gb');return `<defs>${rg(u,[[0,'#A8E2FF'],[.7,'#6CC0F2'],[1,'#4FA4DC']])}<clipPath id="${u}c"><circle cx="60" cy="58" r="42"/></clipPath></defs>`+shd(60,164,42,5,.18)+P('M58 116 L30 162 M62 116 L90 162 M60 116 V160','none',' stroke="#B87A44" stroke-width="8" stroke-linecap="round"')+R(36,138,48,6,'#D89A5C',3)+R(48,106,24,12,'#C8843F',5)+
  P('M93 25 A47 47 0 0 1 60 106 A47 47 0 0 1 27 91','none',' stroke="#F2B840" stroke-width="6" stroke-linecap="round"')+C(60,58,42,`url(#${u})`)+`<g clip-path="url(#${u}c)"><g class="a31xspin" style="animation-duration:20s">${P('M28 40 Q38 22 54 30 Q62 38 52 48 Q46 60 38 56 Q30 52 28 40Z M42 62 Q54 58 56 70 Q52 88 46 90 Q40 78 42 62Z M66 28 Q84 20 98 34 Q100 46 88 48 Q76 52 70 44 Q64 36 66 28Z M72 54 Q86 50 92 62 Q88 80 78 84 Q70 72 72 54Z','#8EDB7E')+C(50,36,4,'#C8F0B0')+C(86,36,5,'#C8F0B0')}</g></g>`+hi(44,36,9,6,.55,-34)+C(91,27,5,'#FFD45E')+C(29,90,5,'#FFD45E')}
};
Object.keys(STU).forEach(k=>{const f=STU[k];STU[k]=()=>{if(window.LIV5&&LIV5.on())try{return LIV5.STU[k]()}catch(e){console.log('stu5',k,e)}return f()}});
const STVB={board:'0 0 220 148',books:'-4 -3 172 254',desk:'0 0 260 200',globe:'8 8 104 162'};
/* 背景：奶油薄荷色壁紙、窗戶、地圖、時鐘、望遠鏡、地毯、懶骨頭和小熊看書 */
const bean=(x,y,s)=>T(x,y,s,shd(0,2,74,8,.16)+P('M-70 -8 Q-78 -52 -36 -74 Q0 -92 40 -72 Q78 -50 70 -8 Q40 6 0 5 Q-42 6 -70 -8Z','#8FCBF4')+P('M-54 -12 Q-58 -46 -28 -62 Q0 -72 30 -60 Q56 -44 54 -12 Q20 -2 -54 -12Z','#A8DAFA')+P('M-36 -74 Q-20 -58 -14 -28 M40 -72 Q24 -56 18 -28','none',' stroke="#6DB0E0" stroke-width="2.4" stroke-linecap="round" opacity=".7"')+
 T(0,-22,.92,E(0,-18,24,24,'#D9A06B')+C(-19,-62,10,'#C98A5A')+C(19,-62,10,'#C98A5A')+C(-19,-62,5,'#F2C6A0')+C(19,-62,5,'#F2C6A0')+C(0,-48,24,'#D9A06B')+E(0,-41,11,8,'#F6DEC4')+C(-9,-51,3,'#3A2A3A')+C(9,-51,3,'#3A2A3A')+E(0,-45,3.4,2.4,'#6A3A2A')+SL('M-4 -39 Q0 -36 4 -39','#6A3A2A',2)+E(-26,10,12,8,'#C98A5A')+E(26,10,12,8,'#C98A5A')+P('M-28 -20 Q-14 -30 0 -20 Q14 -30 28 -20 V2 Q14 -8 0 2 Q-14 -8 -28 2Z','#FFFFFF')+P('M-28 -20 Q-14 -30 0 -20 V2 Q-14 -8 -28 2Z','#FFF1DC')+P('M-28 2 Q-14 -8 0 2 Q14 -8 28 2 V6 Q14 -4 0 6 Q-14 -4 -28 6Z','#FF8A9E')+C(-14,-14,4,'#FFD45E')+P(heart(14,-14,4.4),'#FF9AB8')+E(-27,-8,6,8,'#C98A5A')+E(27,-8,6,8,'#C98A5A')));
const wmap=(x,y,w,h)=>R(x-6,y-6,w+12,h+12,'#C8843F',8)+R(x-3,y-3,w+6,h+6,'#F2C894',6)+R(x,y,w,h,'#BFE8FA',4)+T(x,y,1,P(`M${n(w*.08)} ${n(h*.24)} Q${n(w*.2)} ${n(h*.1)} ${n(w*.33)} ${n(h*.24)} Q${n(w*.3)} ${n(h*.46)} ${n(w*.2)} ${n(h*.46)} Q${n(w*.1)} ${n(h*.42)} ${n(w*.08)} ${n(h*.24)}Z M${n(w*.24)} ${n(h*.54)} Q${n(w*.36)} ${n(h*.52)} ${n(w*.33)} ${n(h*.7)} Q${n(w*.28)} ${n(h*.9)} ${n(w*.25)} ${n(h*.84)}Z`,'#A8E08C')+P(`M${n(w*.45)} ${n(h*.24)} Q${n(w*.62)} ${n(h*.08)} ${n(w*.9)} ${n(h*.24)} Q${n(w*.88)} ${n(h*.46)} ${n(w*.68)} ${n(h*.44)} Q${n(w*.5)} ${n(h*.42)} ${n(w*.45)} ${n(h*.24)}Z M${n(w*.48)} ${n(h*.5)} Q${n(w*.62)} ${n(h*.46)} ${n(w*.6)} ${n(h*.66)} Q${n(w*.54)} ${n(h*.86)} ${n(w*.5)} ${n(h*.72)}Z`,'#FFD98A')+E(w*.8,h*.72,w*.09,h*.1,'#FFB3CC')+P(`M${n(w*.2)} ${n(h*.34)} Q${n(w*.5)} ${n(h*.02)} ${n(w*.78)} ${n(h*.7)}`,'none',' stroke="#FF7F9E" stroke-width="2.4" stroke-dasharray="4 5" stroke-linecap="round"')+P(starP(w*.78,h*.68,6,2,4),'#FF7F9E'));
const scope=(x,y,s)=>T(x,y,s,shd(0,2,34,5,.16)+P('M0 -58 L-26 0 M0 -58 L26 0 M0 -58 V-4','none',' stroke="#B87A44" stroke-width="7" stroke-linecap="round"')+`<g transform="rotate(-28 0 -64)">${R(-46,-76,84,22,'#9A84E8',7)+R(-46,-76,84,7,'#C6B8FA',4)+R(34,-81,18,32,'#7A62C8',5)+R(-58,-72,14,14,'#FFD45E',4)}</g>`+C(0,-60,7,'#FFD45E'));
const clockP=(x,y,r)=>C(x,y,r+4,'#C8843F')+C(x,y,r,'#FFFDF4')+[0,90,180,270].map(a=>C(x+r*.76*Math.cos(a*D2R),y+r*.76*Math.sin(a*D2R),r*.09,CK5[a/90])).join('')+SL(`M${n(x)} ${n(y)} V${n(y-r*.56)} M${n(x)} ${n(y)} L${n(x+r*.4)} ${n(y+r*.16)}`,'#6A4A8A',r*.13)+C(x,y,r*.12,'#FF8A9E');
function stuBG(G){if(window.LIV5&&LIV5.on())try{return LIV5.stuBG(G,NT())}catch(e){console.log('stu5 bg',e)}
 const {W,H,fy,port}=G,g=uid('sb');const nt=NT();let d=`<defs>${lg(g+'a',nt?[[0,'#FFEFC8'],[1,'#FFDFB6']]:[[0,'#F4FBEF'],[1,'#FFF3DA']])}${lg(g+'f',nt?[[0,'#EFC68E'],[1,'#D29C66']]:[[0,'#F4D5A6'],[1,'#DDAE7C']])}${lg(g+'w',nt?[[0,'#BFE6C4'],[1,'#9FD4AE']]:[[0,'#CFEBD2'],[1,'#B4DDBE']])}</defs>`+R(0,0,W,fy,`url(#${g}a)`);
 for(let x=10;x<W;x+=44)d+=R(x,0,18,fy,'#FFFFFF',0,' opacity=".42"');{let i=0;for(let y=26;y<fy-70;y+=46)for(let x=(i++%2?41:19);x<W;x+=88)d+=i%2?P(star5(x+22,y,5),'#FFD98A',' opacity=".8"'):P(starP(x+22,y,6,2,4),'#A8D8F0',' opacity=".8"')}
 const cv=port?46:56;d+=R(0,fy-cv,W,cv,`url(#${g}w)`)+R(0,fy-cv-5,W,8,'#F4FCF2',3);for(let x=8;x<W;x+=64)d+=R(x,fy-cv+9,52,cv-22,'#E6F6E4',7,' opacity=".8"');d+=R(0,fy-8,W,9,'#94C8A4')+R(0,fy,W,H-fy,`url(#${g}f)`);
 {let y=fy,h=12,i=0;while(y<H){d+=R(0,y,W,1.4,'#B98A62',0,' opacity=".3"');for(let x=(i%2?-20:40);x<W;x+=110+h)d+=R(x,y,1.4,h,'#B98A62',0,' opacity=".24"');y+=h;h*=1.22;i++}}
 const q=G.win;d+=P(`M${n(q[0]-q[2]*.4)} ${n(q[1]+q[3]*.8)} H${n(q[0]+q[2]*.4)} L${n(q[0]-q[2]*.7)} ${n(H*.96)} H${n(q[0]-q[2]*2.2)}Z`,nt?'#F2E6FF':'#FFF6C8',` opacity="${nt?.1:.22}"`)+(nt?glowNt(W*.5,fy*.6,W*.5,fy*.5,.5)+glowNt(W*.5,fy+(H-fy)*.6,W*.46,(H-fy)*.5,.7):'')+winSc(q[0],q[1],q[2],q[3],'#8FD0A8');
 d+=bunting(-6,W+6,port?6:4,port?13:16,port?14:13,['#7EC6F0','#FFD45E','#FF9AB8','#8ED27A','#B8A4F4'])+(nt?lampStr(-6,W+6,2,port?19:22,port?9:15,.9):'');
 const r=G.rug;[[1,'#9CCBF0'],[.91,'#FFF6E2'],[.82,'#BFE0F8'],[.5,'#D8EEFC']].forEach(([k,c])=>{d+=E(r[0],r[1],r[2]*k,r[3]*k,c)});for(let i=0;i<16;i++){const a=i*Math.PI/8;d+=P(star5(r[0]+r[2]*.865*Math.cos(a),r[1]+r[3]*.865*Math.sin(a),4),'#FFD45E')}
 if(G.map)d+=wmap(...G.map);if(G.clk)d+=clockP(...G.clk);if(G.sc)d+=scope(...G.sc);if(G.plant){const [x,y,s]=G.plant;d+=T(x,y,s,shd(0,2,24,4,.16)+P('M-17 0 L-21 -30 H21 L17 0Z','#FFB46A')+R(-24,-36,48,9,'#FF9A5A',4)+[[-24,-70,-34],[22,-78,30],[-5,-96,-6],[26,-50,54],[-30,-46,-56]].map(([a,b,k])=>SL(`M${a*.2} -34 Q${a*.4} -50 ${a} ${b}`,'#5DAA5A',2.6)+E(a,b,9,20,'#7CCB6A',` transform="rotate(${k} ${a} ${b})"`)).join(''))}
 (G.pile||[]).forEach(([x,y,s,k])=>{d+=T(x,y,s,shd(0,2,32,4,.16)+[0,1,2,3].slice(0,k).map(i=>R(-28+(i%2)*5,-11*(i+1),52-(i%3)*4,10.4,CK5[(i*2+k)%6],3)+R(14+(i%2)*3,-11*(i+1)+2.4,7,5.6,'#FFFFFF',1,' opacity=".8"')).join(''))});
 return svgW(`0 0 ${n(W)} ${n(H)}`,d+bean(...G.bean))}
function stuGeo(W,H){const r=W/H,port=r<1.1;let vw,vh;if(port){vw=cl(660*r,400,520);vh=vw/r}else if(r>=800/450){vh=450;vw=450*r}else{vw=800;vh=800/r}const G={port,W:vw,H:vh,fy:port?vh*.5:290+(vh-450)*.62};const fl=vh-G.fy;
 const B=(cx,by,w,h)=>[cx-w/2,by-h,w,h];
 if(port){const f=cl(vh/770,.8,1.08),X=x=>x/400*vw;const bw=212*f,kh=Math.min(254*f,G.fy+18-vh*.255),kw=kh*172/254;
  G.box={board:[X(14),vh*.072,bw,bw*148/220],books:B(X(388)-kw/2,G.fy+18,kw,kh),desk:B(X(146),G.fy+fl*.33,262*f,202*f),globe:B(X(332),G.fy+fl*.5,112*f,174*f)};
  const ww=Math.min(X(112),vh*.17);G.win=[X(318),vh*.075,ww,Math.min(vh*.125,ww*1.02)];G.rug=[vw/2,G.fy+fl*.74,vw*.47,fl*.2];G.bean=[X(118),G.fy+fl*.955,1.12*f];G.pile=[[X(262),G.fy+fl*.93,1.05*f,3],[X(338),G.fy+fl*.975,.95*f,2]];G.plant=null;G.map=[X(20),vh*.285,X(128),X(128)*.6];G.clk=null}
 else{const s=vh/450,sx=vw/800,X=x=>x*sx;G.box={board:[X(40),44*s,206*s,206*s*148/220],books:B(X(672),G.fy+14*s,172*s,254*s),desk:B(X(206),G.fy+100*s,250*s,192*s),globe:B(X(556),G.fy+86*s,100*s,155*s)};G.win=[X(400),46*s,132*s,116*s];G.rug=[X(430),G.fy+110*s,X(250),38*s];G.bean=[X(424),G.fy+132*s,.86*s];G.pile=[[X(646),G.fy+136*s,.95*s,3],[X(66),G.fy+134*s,.9*s,2]];G.plant=[X(776),G.fy+62*s,1.05*s];G.sc=[X(405),G.fy+18*s,.86*s];G.map=[X(486)+8*s,60*s,X(64)+30*s,58*s];if(G.map[0]+G.map[2]>X(672)-96*s)G.map=null}
 return G}
function stuLay(root){const wr=root.querySelector('.l31wrap'),st=root.querySelector('.l31st');if(!wr||!st)return;const W=wr.clientWidth,H=wr.clientHeight;if(W<40||H<40)return;const G=stuGeo(W,H);wr.classList.remove('l31scroll','l31port');wr.scrollLeft=0;st.style.width=W+'px';st.style.height=H+'px';
 const bk=n(G.W)+'_'+n(G.H)+(NT()?'n':''),bg=st.querySelector('.l31bg');if(bg&&bg.__k!==bk){bg.__k=bk;bg.innerHTML=stuBG(G)}
 const Z={books:2,board:2,globe:4,desk:3};st.querySelectorAll(':scope>.l31it').forEach(el=>{const k=el.dataset.a,b=G.box[k];if(!b)return;const p=(v,t)=>(v/t*100).toFixed(3)+'%';Object.assign(el.style,{left:p(b[0],G.W),top:p(b[1],G.H),width:p(b[2],G.W),height:p(b[3],G.H),zIndex:String(Z[k]||2)})})}
/* 客廳、書房：後面的牆蓋滿整個畫面（奶油色），標題是木牌 */
// 矮櫃：一格一格放玩具和手作（房間在平板橫放時，下面空的地方用它填滿）
const lowShelf=(x,y,w,h)=>{const k=Math.max(3,Math.round(w/(h*1.35))),A=[TOYP[0],CRP[3],TOYP[1],CRP[2],TOYP[2],CRP[1],()=>LF5('fruit'),CRP[4],()=>LF5('vase'),CRP[0]],cw=(w-10)/k,s=(h-30)/100;let d=E(x+w/2,y+h+2,w*.5,7,'#6A3A1A',' opacity=".2"')+R(x,y+4,w,h-4,'#B87A44',12)+R(x+5,y+14,w-10,h-24,'#F7E0B8',6)+R(x+5,y+14,w-10,9,'#8E5A30',2,' opacity=".2"');
 for(let i=0;i<k;i++){d+=T(x+5+cw*(i+.5)-50*s,y+h-12-96*s,s,A[i%A.length]());if(i)d+=R(x+5+cw*i-3.5,y+12,7,h-20,'#D89A5C')}return d+R(x,y+h-14,w,12,'#C8843F',5)+R(x-6,y,w+12,14,'#E8B47C',7)+R(x-2,y+1.5,w+4,4,'#F8DCB0',2)};
// 房間左右空的地方（手機橫放）：左邊盆栽、右邊立燈和書
const sideDeco=(gl,gr,W,H)=>{let d='';const y=H-9;if(gl>62){const s=Math.min(gl/88,1.4);d+=T(gl/2,y,s,shd(0,2,24,4,.16)+P('M-17 0 L-21 -30 H21 L17 0Z','#8FCBF4')+R(-24,-36,48,9,'#6DB8E4',4)+[[-22,-70,-34],[21,-78,30],[-5,-96,-6],[24,-50,54],[-27,-46,-56]].map(([a,b,k])=>SL(`M${a*.2} -34 Q${a*.4} -50 ${a} ${b}`,'#5DAA5A',2.6)+E(a,b,9,20,'#7CCB6A',` transform="rotate(${k} ${a} ${b})"`)).join(''))}
 if(gr>62){const s=Math.min(gr/72,1.4);d+=T(W-gr/2,y,s,C(-8,-108,34,'#FFF0A8',' opacity=".45"')+shd(-8,1,18,4,.16)+R(-10.5,-100,5,100,'#C8843F',2)+E(-8,-1,15,4.4,'#A86C3A')+P('M-26 -96 L-18 -126 H2 L10 -96Z','#FFB3CC')+R(-26,-99,36,5,'#FF8FB4',2)+[0,1,2].map(i=>R(6+(i%2)*2,-9*(i+1),24-(i%3)*3,8.4,CK5[i*2],2.4)).join(''))}return d};
function hallPg(W,H,low,sd){const g=uid('hp'),fy=low?low[1]+low[3]*.62:H*.92;let d=`<defs>${lg(g,[[0,'#FFEFD8'],[1,'#FFF7E8']])}${lg(g+'f',[[0,'#EBC493'],[1,'#D3A06C']])}</defs>`+R(0,0,W,fy,`url(#${g})`);for(let x=0;x<W;x+=50)d+=R(x,0,23,fy,'#FFFFFF',0,' opacity=".4"');let i=0;for(let y=34;y<fy-20;y+=70)for(let x=(i++%2?62:18);x<W;x+=116)d+=i%2?P(star5(x,y,6),'#FFD98A',' opacity=".7"'):P(heart(x,y,5),'#FFC3CE',' opacity=".65"');d+=R(0,fy-11,W,12,'#FFFFFF')+R(0,fy,W,H-fy,`url(#${g}f)`);for(let y=fy+14;y<H;y+=15)d+=R(0,y,W,1.4,'#B07F50',0,' opacity=".32"');if(low)d+=lowShelf(...low);if(sd)d+=sideDeco(sd[0],sd[1],W,H);return svgW(`0 0 ${n(W)} ${n(H)}`,d,'',' preserveAspectRatio="none"')}
function hallBG(low,sd){let e=document.getElementById('b33hbg');if(!e){e=document.createElement('div');e.id='b33hbg';const sky=document.getElementById('sky');if(sky&&sky.parentNode)sky.parentNode.insertBefore(e,sky.nextSibling);else document.body.insertBefore(e,document.body.firstChild)}const k=innerWidth+'x'+innerHeight+(low?'_'+low.map(v=>Math.round(v)).join():'')+(sd?'s'+sd.map(v=>Math.round(v/4)).join():'');if(e.dataset.k!==k){e.dataset.k=k;e.innerHTML=hallPg(innerWidth,innerHeight,low,sd)}}
window.__b33hallBG=()=>hallBG();
// 浴室（選單和玩的畫面）：只換外面的牆和標題木牌，裡面是 C33 的，不動
if(typeof SCREENS.bath24==='function'){const _l=SCREENS.bath24;const f=function(){const r=_l.apply(this,arguments);try{hallBG()}catch(e){}return r};Object.assign(f,_l);SCREENS.bath24=f}
if(typeof SCREENS.living31==='function'){const _l=SCREENS.living31;const f=function(){const r=_l.apply(this,arguments);try{hallBG()}catch(e){}return r};Object.assign(f,_l);SCREENS.living31=f}
if(typeof SCREENS.home29==='function'){const _l=SCREENS.home29;const f=function(){const r=_l.apply(this,arguments);try{hallBG()}catch(e){}return r};Object.assign(f,_l);SCREENS.home29=f}
// 房間：場景下面還空著一大條（平板橫放）就放矮櫃
let RO7=null;if(typeof SCREENS.room==='function'){const _l=SCREENS.room;const f=function(){const r=_l.apply(this,arguments);try{const go=()=>{if(S.screen!=='room')return;const sc=document.querySelector('#screen .rscene2'),w=document.querySelector('#screen .rwrap');if(!sc||!w)return hallBG();const q=sc.getBoundingClientRect(),v=(sc.closest('.rmscroll')||sc).getBoundingClientRect(),gap=innerHeight-q.bottom;hallBG(!w.classList.contains('deco')&&v.width>v.height*1.2&&innerWidth>=700&&gap>84&&q.height>60?[v.left+6,q.bottom+20,v.width-12,Math.min(gap-34,150)]:null,!w.classList.contains('deco')&&innerHeight<500&&innerWidth>innerHeight?[v.left+Math.max(0,(v.width-q.width)/2),innerWidth-v.right+Math.max(0,(v.width-q.width)/2)]:null)};go();requestAnimationFrame(go);[120,420,800].forEach(t=>setTimeout(go,t));const sc=document.querySelector('#screen .rscene2');if(RO7)RO7.disconnect();if(sc&&typeof ResizeObserver==='function'){RO7=new ResizeObserver(()=>requestAnimationFrame(go));RO7.observe(sc)}}catch(e){console.log('b33 room bg',e)}return r};Object.assign(f,_l);SCREENS.room=f}
if(typeof SCREENS.study31==='function'){const _s=SCREENS.study31;const f=function(){const r=_s.apply(this,arguments);try{hallBG();const root=document.querySelector('#screen .stu31');if(root){root.classList.add('b33s');root.querySelectorAll('.l31it[data-a]').forEach(b=>{const k=b.dataset.a;if(STU[k]){b.innerHTML=bx(STU[k](),STVB[k]);b.setAttribute('aria-label',{board:'小黑板',books:'書架',desk:'書桌',globe:'地球儀'}[k])}});stuLay(root)}}catch(e){console.log('b33 stu',e)}
  const ro=()=>{const q=document.querySelector('#screen .stu31.b33s');if(!q||S.screen!=='study31'){removeEventListener('resize',ro);return}try{hallBG();stuLay(q)}catch(e){}};addEventListener('resize',ro);return r};Object.assign(f,_s);SCREENS.study31=f}
const cssS=document.createElement('style');cssS.id='b33stcss';cssS.textContent=`
/* 手機橫放：標題和按鈕放到最上面那排，場景才會大 */
@media (orientation:landscape) and (max-height:500px){body:is([data-scr="room"],[data-scr="cbook"],[data-scr="coloring"]) #screen>.park:not(.c43):not(.reader)>.phead,#screen .h29>.phead,#screen .liv31>.phead{position:absolute!important;left:50%!important;top:-52px!important;transform:translateX(-50%);width:auto!important;height:46px!important;z-index:6;gap:10px;flex-wrap:nowrap;margin:0!important;padding:0!important;max-width:calc(100% - 330px);background:none!important;box-shadow:none!important;display:flex;align-items:center}
 body:is([data-scr="room"],[data-scr="cbook"],[data-scr="coloring"],[data-scr="home29"],[data-scr="living31"],[data-scr="study31"]) #screen .phead>.phsp{display:none}body:is([data-scr="room"],[data-scr="cbook"],[data-scr="coloring"],[data-scr="home29"],[data-scr="living31"],[data-scr="study31"]) #screen .phead>.ub22src{position:absolute!important;width:1px!important;height:1px!important;min-width:0!important;min-height:0!important;padding:0!important;overflow:hidden}
 body:is([data-scr="room"],[data-scr="cbook"],[data-scr="coloring"],[data-scr="home29"],[data-scr="living31"],[data-scr="study31"],[data-scr="play33"],[data-scr="bath24"]) #screen .phead .gtitle{font-size:19px!important;padding:1px 16px 3px;flex:0 0 auto;white-space:nowrap;margin:0}
 .room2:not(.deco) .rscene2{width:min(100%,calc((100vh - 70px)*2))}}
@media (orientation:landscape) and (max-height:500px) and (max-width:760px){body[data-scr="room"] #screen>.park:not(.c43):not(.reader)>.phead.phead{gap:8px;left:calc(50% + 12px)!important}body[data-scr="room"] #screen .phead .gtitle{display:none}}
#b33hbg{display:none;position:fixed;inset:0;z-index:0;pointer-events:none}#b33hbg svg{width:100%;height:100%;display:block}body[data-scr="living31"] #b33hbg,body[data-scr="study31"] #b33hbg,body[data-scr="home29"] #b33hbg,body[data-scr="room"] #b33hbg,body[data-scr="play33"] #b33hbg,body[data-scr="bath24"] #b33hbg{display:block}body.b33cabon #b33hbg{display:none!important}
.b33s .l31st{isolation:isolate;border-radius:20px;box-shadow:0 0 0 4px #E2AE72,0 6px 14px rgba(110,70,30,.25)}.b33s .l31wrap{align-items:stretch;justify-content:flex-start;border-radius:20px;background:#FFF6E6;overflow:visible;margin:0 4px 5px}.b33l .l31st{box-shadow:0 0 0 4px #E2AE72,0 6px 14px rgba(110,70,30,.25)}.b33l .l31wrap{overflow:visible;margin:0 4px 5px}
.b33s .l31it:focus-visible{outline:4px solid #FFC93F;outline-offset:2px;border-radius:14px}
/* 我的家：後院鈕放右下角，不壓門牌；門牌的字往上一點，不蓋住門上的小圖 */
.h29:not(.b33t) .h29go{top:auto;bottom:12px;margin:0}.h29:not(.tall) .h29hit:is([data-k="room"],[data-k="bath24"],[data-k="craft23"]) .nm{top:calc(var(--k)*-52px - 12px)!important}
.b33l:not(.b33p) .l31it[data-a="sofa"] .l31g{left:24%}
.liv31>.phead .gtitle,.h29>.phead .gtitle,.pr33>.phead .gtitle,.bt24>.phead .gtitle,body[data-scr="room"] #screen>.park>.phead .gtitle{width:max-content;max-width:100%;flex:0 1 auto;margin:0 auto;padding:3px 20px 5px;box-sizing:border-box;border-radius:15px;background:linear-gradient(180deg,#FFF6D8,#FFD982);border:3px solid #B87A3A;box-shadow:0 3px 0 #9C5F2C,inset 0 0 0 2px #FFFDF2;color:#7A3E0A;text-shadow:0 1px 0 #FFFFFF;line-height:1.25}
`;document.head.appendChild(cssS);

}catch(e){console.log("n34b7",e);window.__n34b7err=String(e&&e.stack||e)}}).toString()+')()')})();
