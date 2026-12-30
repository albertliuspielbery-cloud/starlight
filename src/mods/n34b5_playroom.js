/* ================= 3.3 寵物遊戲室（n34b5_playroom.js，B33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼 qa/v33/b33/src5/*.js，用 qa/v33/b33/tools/asm5.py 組成，不要直接改。
 * 畫面 SCREENS.play33。入口：我的家後院最右邊的小木屋（patches/9zzn_b33.py）、寵物小屋右上角。完成第 20 章看得到；10 顆大寶石換（BIG31.SHOP.play33，只用遊戲裡的寶石），換之前也能進去看。
 * 玩具：溜滑梯、彈跳床、球池、隧道；換到水豚溫泉木桶 onsen33 多一個木桶。寵物最多 5 隻，超過就輪流從牆上的小門進出。
 * 拖寵物到玩具上（或點玩具）牠就玩；點寵物會跳一下。右上角：挪一挪（玩具位置）、換顏色（牆 3 色、地板 3 色）。每天第一次有一隻躲起來只露尾巴。
 * 只有開心：沒有餓、沒有髒、沒有倒數、不催她回來。整隻寵物不放大縮小：位置、轉一點點角度＋頭、尾巴、手、腳、耳朵各自動；流暢模式、減少動態停在一格（一樣能拖、能玩）。
 * 存檔 V2.play33={w,f,l:{},p:{},d,n}，只存代號和數字；舊存檔沒有就用預設。台詞 lines/P33_play.tsv。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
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

/* ---- 寵物遊戲室：房間＋溜滑梯、球池、隧道、彈跳床。虛擬座標：橫放高 600、直放寬 400，玩具用「位置表」擺（之後挪一挪、拖拉都用這一份） ---- */
const TH={mint:{w1:'#E2F8EF',w2:'#C6EEDF',pt:'#FFFFFF',p1:'#FFC9B8',p2:'#FFB09C',rail:'#FFF8EE'},sky:{w1:'#E4F3FF',w2:'#C8E4FA',pt:'#FFFFFF',p1:'#FFE6A6',p2:'#FFD27A',rail:'#FFFDF4'},lav:{w1:'#F1E9FF',w2:'#DCCDF8',pt:'#FFFFFF',p1:'#BFEBD8',p2:'#9ADCC2',rail:'#FFFDF8'}};
const paw=(x,y,s,c,r=0,op=1)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${r}) scale(${s})" fill="${c}" opacity="${op}"><ellipse cx="0" cy="3" rx="6" ry="5"/><ellipse cx="-7" cy="-4" rx="2.5" ry="3.3"/><ellipse cx="-2.6" cy="-7.4" rx="2.5" ry="3.4"/><ellipse cx="2.6" cy="-7.4" rx="2.5" ry="3.4"/><ellipse cx="7" cy="-4" rx="2.5" ry="3.3"/></g>`;
const rstar=(x,y,r,c,ex='')=>`<path d="${starP(x,y,r,r*.52,5)}" fill="${c}" stroke="${c}" stroke-width="${n(r*.34)}" stroke-linejoin="round"${ex}/>`;
const GB=(x,y,r,c)=>{const g=uid('gb');return `<defs>${rg(g,[[0,lt(c,.6)],[.45,c],[1,dk(c,.16)]],.36,.3,.8)}</defs>`+C(x,y,r,`url(#${g})`)+hi(x-r*.34,y-r*.4,r*.26,r*.16,.85,-30)};
const BC=['#FF7F9E','#FFC93F','#5EC2F2','#7BD67F','#B493F4','#FF9F5A'];
// 地板三種顏色
const MATD=q=>`M34 124 Q34 98 140 98 Q246 98 246 124 Q246 150 140 ${n(150+q*.9)} Q34 150 34 124Z`;
const FLR=[['#FFE9B4','#FFD3DC','#CFEBFB','#DDF3CF'],['#D3EDFB','#BFE2F6','#DDF6EE','#C6EBDC'],['#FFE0EA','#F1DFFB','#FFF0DA','#E6E0FD']];const THK=['mint','sky','lav'];
// 寵物進出的小門（牆上的圓拱門，裡面看得到走廊的光）
const DOOR={land:[.675,118,136],port:[.62,84,104]};
/* 房間 */
function roomBG(W,H,fy,th,port,fl){let FG='';const t=TH[th]||TH.mint,g=uid('rm');let d=`<defs>${lg(g+'w',[[0,t.w1],[1,t.w2]])}${lg(g+'p',[[0,t.p1],[1,t.p2]])}${lg(g+'s',[[0,'#9EDBFF'],[1,'#E9F8FF']])}${lg(g+'b',[[0,'#FFF6D8'],[1,'#FFE9A8']],1,1)}${rg(g+'r',[[0,'#FFFFFF',.55],[1,'#FFFFFF',0]])}</defs>`;
 d+=R(-2,-2,W+4,fy+4,`url(#${g}w)`)+(NT()?glowNt(W*.5,fy*.55,W*.6,fy*.62,.75):'');
 // 壁紙：星星和腳印
 const r=rng(33);for(let y=46,i=0;y<fy-84;y+=52,i++)for(let x=(i%2?18:52);x<W;x+=78)d+=(i+Math.round(x/78))%2?paw(x,y,.62,t.pt,-14+r()*28,.75):rstar(x,y,4.4,t.pt,' opacity=".8"');
 // 下面的彩色軟墊牆
 const ph=port?62:78;d+=R(-2,fy-ph,W+4,ph,`url(#${g}p)`);for(let x=0;x<W;x+=port?66:92){const w=port?66:92;d+=R(x+5,fy-ph+9,w-10,ph-16,lt(t.p1,.32),11)+hi(x+w*.36,fy-ph+18,w*.2,3,.5)}
 d+=R(-2,fy-ph-7,W+4,9,t.rail,4)+SL(`M0 ${n(fy-ph+3)} H${W}`,dk(t.p2,.16),1.2,' opacity=".35"');
 // 大窗戶（圓拱）、窗外的草地和雲
 const wx=port?W*.79:W*.475,ww=port?104:170,wy=port?52:58,wh=port?138:176;
 const arch=(a,k)=>`M${n(wx-ww/2+a)} ${n(wy+wh-a)} V${n(wy+ww/2)} A${n(ww/2-a)} ${n(ww/2-a)} 0 0 1 ${n(wx+ww/2-a)} ${n(wy+ww/2)} V${n(wy+wh-a)}Z`;
 d+=P(arch(-9),'#E9B57C')+P(arch(-9),'none',' stroke="#CF935A" stroke-width="2"')+`<clipPath id="${g}c"><path d="${arch(0)}"/></clipPath><g clip-path="url(#${g}c)">`+(NT()?skyNt(wx-ww/2,wy,ww,wh):R(wx-ww/2,wy,ww,wh,`url(#${g}s)`)+C(wx+ww*.24,wy+wh*.3,ww*.11,'#FFE27A')+C(wx+ww*.24,wy+wh*.3,ww*.17,'#FFE27A',' opacity=".3"')+
  E(wx-ww*.2,wy+wh*.38,ww*.17,8,'#FFFFFF',' opacity=".95"')+E(wx-ww*.12,wy+wh*.34,ww*.1,9,'#FFFFFF',' opacity=".95"')+P(`M${n(wx-ww/2)} ${n(wy+wh*.76)} Q${n(wx-ww*.2)} ${n(wy+wh*.56)} ${n(wx+ww*.1)} ${n(wy+wh*.74)} Q${n(wx+ww*.34)} ${n(wy+wh*.6)} ${n(wx+ww/2)} ${n(wy+wh*.72)} V${wy+wh} H${n(wx-ww/2)}Z`,'#A9E08C')+P(`M${n(wx-ww/2)} ${n(wy+wh*.88)} Q${n(wx)} ${n(wy+wh*.76)} ${n(wx+ww/2)} ${n(wy+wh*.9)} V${wy+wh} H${n(wx-ww/2)}Z`,'#86CE74')+
  [[-.3,.86],[.02,.84],[.3,.9]].map(([a,b],i)=>C(wx+ww*a,wy+wh*b,3.4,['#FF9AB8','#FFE27A','#FFFFFF'][i])).join(''))+P(`M${n(wx-ww*.1)} ${wy} L${n(wx+ww*.16)} ${wy} L${n(wx-ww*.2)} ${wy+wh} L${n(wx-ww*.46)} ${wy+wh}Z`,'#FFFFFF',` opacity="${NT()?.08:.2}"`)+'</g>'+
  R(wx-3,wy,6,wh,'#E9B57C')+R(wx-ww/2,wy+wh*.52,ww,6,'#E9B57C')+R(wx-ww/2-16,wy+wh+4,ww+32,11,'#F3C692',5)+R(wx-ww/2-16,wy+wh+4,ww+32,4,'#FFE0B6',2);
 // 窗台上的小盆栽
 d+=T(wx+ww*.3,wy+wh+4,1,P('M-9 -13 H9 L7 0 H-7Z','#FF9F7E')+R(-10,-16,20,5,'#FFB79C',2)+SL('M0 -16 V-28','#5FB05E',2)+E(-5,-26,6,3.4,'#7FCF74',' transform="rotate(30 -5 -26)"')+E(5,-28,6,3.4,'#93DB85',' transform="rotate(-30 5 -28)"')+C(0,-33,4,'#FF9AC0')+C(0,-33,1.6,'#FFF0B0'));
 if(NT())d+=port?lampStr(-6,W+6,3,22,9,.9):lampStr(-6,W*.5,3,18,8)+lampStr(W*.5,W+6,3,18,8);
 // 三角旗（腳印、骨頭、星星輪流）
 {const cols=['#FF9AB8','#FFD45E','#8FD8F8','#A8E29A','#C6ADF8'];const y0=port?14:16,sag=port?16:26;let p='';const k=Math.max(5,Math.round(W/(port?46:62)));for(let i=1;i<k;i++){const q=i/k,x=q*W,y=y0+Math.sin(q*Math.PI*(port?1:2))*sag*(port?1:.5)+(port?0:8);const c=cols[i%5];p+=`<g class="pr33fl" style="animation-delay:-${(i%4)*.7}s">${P(`M${n(x-14)} ${n(y)} H${n(x+14)} L${n(x)} ${n(y+29)}Z`,c)+hi(x-6,y+5,5,1.6,.5)}${i%2?paw(x,y+12,.62,'#FFFFFF',0,.95):rstar(x,y+11,4,'#FFFFFF')}</g>`}
  FG=SL(`M0 ${n(y0+(port?0:8))} `+Array.from({length:25},(_,i)=>{const q=i/24;return `L${n(q*W)} ${n(y0+Math.sin(q*Math.PI*(port?1:2))*sag*(port?1:.5)+(port?0:8))}`}).join(' '),'#E8C8A0',2.4)+p}
 // 牆上的爬爬層板（小魚抱枕、毛線球、相框）
 const shelf=(x,y,w,c)=>R(x,y,w,9,c,4.5)+R(x,y,w,3.6,lt(c,.4),2)+P(`M${x+10} ${y+9} v8 q0 3 3 3 h2 l8 -11Z M${x+w-10} ${y+9} v8 q0 3 -3 3 h-2 l-8 -11Z`,dk(c,.16));
 const yarn=(x,y,q,c)=>T(x,y,q,C(0,0,10,c)+SL('M-8 -4 Q0 -10 8 -3 M-9 2 Q0 -4 9 4 M-5 8 Q2 2 8 -5',lt(c,.45),1.4)+hi(-4,-5,2.6,1.6,.6)+SL('M8 6 q8 4 5 10',c,1.6));
 const fishC=(x,y,q)=>T(x,y,q,P('M14 0 L26 -9 V9Z','#5EB8E8')+E(0,0,17,10,'#8FD8F8')+E(2,4,11,4.6,'#D6F2FF')+C(-9,-2,1.8,'#2A3A5A')+SL('M0 -7 q4 7 0 14','#5EB8E8',1.4)+hi(-4,-6,5,1.6,.6));
 const jar=(x,y,q)=>T(x,y,q,R(-11,-27,22,27,'#F2FBFF',5,' opacity=".9"')+R(-9,-32,18,7,'#FFB84A',3)+[[-5,-6,'#E8B878'],[4,-5,'#D89A5A'],[-1,-13,'#E8B878'],[6,-13,'#D89A5A'],[-6,-18,'#D89A5A']].map(([a,b,c])=>P(`M${a-3} ${b} q-2 -3 1 -3 h4 q3 0 1 3 q2 3 -1 3 h-4 q-3 0 -1 -3Z`,c)).join('')+hi(-6,-18,1.6,6,.8));
 const frame=(x,y,w,h,c,bg,inn)=>R(x,y,w,h,c,6)+R(x+5,y+5,w-10,h-10,bg,3)+inn+hi(x+w*.3,y+3,w*.2,1.4,.6);
 if(port){d+=frame(18,62,56,48,'#F0A860','#FFF6E6',paw(46,88,1.3,'#FF9AB8'))+frame(84,48,46,54,'#8FCBF0','#FFFDF2',rstar(107,75,11,'#FFD45E'))+shelf(150,150,86,'#F0B070')+yarn(172,139,1,'#FF9AB8')+fishC(206,140,.8)}
 else{const q=W/1050;d+=frame(W*.262,82,72,60,'#F0A860','#FFF6E6',paw(W*.262+36,115,1.7,'#FF9AB8'))+frame(W*.262+16,156,58,46,'#8FCBF0','#FFFDF2',rstar(W*.262+45,179,11,'#FFD45E'))+shelf(W*.615,164,112,'#F0B070')+yarn(W*.615+26,152,1.15,'#FF9AB8')+fishC(W*.615+72,153,1)+shelf(W*.755,140,124,'#8FD0B4')+jar(W*.755+28,140,1.05)+T(W*.755+84,140,1,P('M-13 -15 H13 L10 0 H-10Z','#B493F4')+P('M-13 -15 H13 L12.4 -11 H-12.4Z','#CDB6FA')+[[-8,-26,-24],[0,-32,0],[8,-26,24]].map(([a,b,r2])=>E(a,b,5,13,'#7BCB74',` transform="rotate(${r2} ${a} ${b})"`)).join(''))+shelf(W*.885,196,100,'#F0B070')+rstar(W*.885+30,178,13,'#FFD45E')+C(W*.885+26,176,1.5,'#7A5A2A')+C(W*.885+34,176,1.5,'#7A5A2A')+SL(`M${n(W*.885+27)} 181 q3 3 6 0`,'#7A5A2A',1.3)+yarn(W*.885+72,185,1,'#8FCBF0')}
 {const [dx,dw,dh]=DOOR[port?'port':'land'],x=W*dx,a=(q)=>`M${n(x-dw/2+q)} ${fy+1} V${n(fy-dh+dw/2)} A${n(dw/2-q)} ${n(dw/2-q)} 0 0 1 ${n(x+dw/2-q)} ${n(fy-dh+dw/2)} V${fy+1}Z`;
  d+=P(a(-9),'#C98E56')+P(a(-9),'none',' stroke="#A8713C" stroke-width="1.6"')+`<defs>${lg(g+'dr',[[0,'#7A6AB8'],[1,'#B9A6E8']])}</defs>`+P(a(0),`url(#${g}dr)`)+`<clipPath id="${g}dc"><path d="${a(0)}"/></clipPath><g clip-path="url(#${g}dc)">${E(x,fy+4,dw*.52,dh*.2,'#FFE9A8',' opacity=".75"')+P(`M${n(x-dw*.3)} ${fy+2} L${n(x-dw*.12)} ${n(fy-dh*.34)} H${n(x+dw*.12)} L${n(x+dw*.3)} ${fy+2}Z`,'#FFF3CC',' opacity=".6"')}</g>`+C(x,fy-dh-1,port?10:13,'#FFF6E4')+C(x,fy-dh-1,port?10:13,'none',' stroke="#C98E56" stroke-width="2.4"')+paw(x,fy-dh,port?.7:.9,'#FF9AB8')+hi(x-dw*.36,fy-dh+dw*.24,3,9,.4,24)}
 // 地板：四種顏色的拼接軟墊（有遠近）
 const fc=FLR[fl||0]||FLR[0],vx=W/2,vy=fy-(port?420:520),rows=port?7:6,cols=port?6:12;const Y=[];for(let i=0;i<=rows;i++)Y.push(fy+(H-fy)*Math.pow(i/rows,1.32));d+=R(-2,fy,W+4,H-fy+4,fc[0]);
 const X=(c,y)=>vx+(c-cols/2)*(W*1.5/cols)*((y-vy)/(H-vy));for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=Y[i],b=Y[i+1];d+=P(`M${n(X(j,a))} ${n(a)} L${n(X(j+1,a))} ${n(a)} L${n(X(j+1,b))} ${n(b)} L${n(X(j,b))} ${n(b)}Z`,fc[(j+i*3)%4],' stroke="#FFFFFF" stroke-width="2" stroke-opacity=".75"')}
 // 拼圖的小圓榫
 for(let i=1;i<rows;i++)for(let j=0;j<cols;j++){const y=Y[i],x=(X(j,y)+X(j+1,y))/2,k=(y-vy)/(H-vy);if(x>-20&&x<W+20)d+=E(x,y-1.5*k,7*k,5*k,fc[(j+i*3)%4],' stroke="#FFFFFF" stroke-width="1.6" stroke-opacity=".7"')+R(x-6*k,y+.4,12*k,3.4*k,fc[(j+i*3)%4])}
 d+=P(`M-2 ${fy} H${W+2} V${fy+7} H-2Z`,'#8A6A9A',' opacity=".12"');
 // 圓地毯
 const rx=port?W*.5:W*.5,ry=port?H*.735:H*.84,rw=port?178:Math.min(W*.3,330),rh=port?66:78;d+=E(rx,ry+5,rw+4,rh+2,'#8A6A9A',' opacity=".12"')+['#C6ADF8','#8FD8F8','#A8E29A','#FFE07A','#FFB0C4'].map((c,i)=>E(rx,ry,rw*(1-i*.1),rh*(1-i*.1),c)).join('')+E(rx,ry,rw*.5,rh*.5,'#FFF8EC')+paw(rx,ry-2,port?2.1:2.6,'#FFC9D6',0,1);
 // 光：窗戶照進來
 d+=P(`M${n(wx-ww*.42)} ${n(wy+wh+14)} L${n(wx+ww*.42)} ${n(wy+wh+14)} L${n(wx+ww*.2)} ${H} L${n(wx-ww*1.3)} ${H}Z`,`url(#${g}r)`,` opacity="${NT()?.12:.32}"`);if(NT())d+=glowNt(W*.5,fy+(H-fy)*.45,W*.56,(H-fy)*.55,.45);
 // 玩具籃、小球
 const bask=(x,y,q)=>T(x,y,q,shd(0,2,32,4)+[[-14,-36,'#FF7F9E'],[2,-42,'#5EC2F2'],[17,-36,'#FFC93F']].map(([a,b,c])=>GB(a,b,11,c)).join('')+T(-2,-46,.9,P('M-14 -3 q-4 -6 2 -7 q2 -5 6 0 l10 6 q6 -2 6 4 q2 6 -5 5 q-3 5 -7 0 l-9 -5 q-4 1 -3 -3Z','#FFF6E4'))+P('M-29 -34 H29 L23 0 H-23Z','#E0A060')+SL('M-27 -24 H27 M-25.4 -13 H25.4','#C4824A',2.4)+[-16,-5,6,17].map(a=>SL(`M${a} -33 L${n(a*.8)} -1`,'#C4824A',1.6,' opacity=".7"')).join('')+R(-31,-38,62,8,'#F0B878',4));
 if(!port)d+=bask(W*.79,fy+22,1.02)+GB(W*.85,fy+42,9,'#B493F4')+GB(W*.39,H*.93,11,'#7BD67F');else d+=bask(W*.9,fy+20,.72)+GB(W*.11,H*.655,7,'#5EC2F2')+GB(W*.93,H*.945,9,'#FF9F5A');
 return `<svg class="pr33bg" viewBox="0 0 ${n(W)} ${n(H)}" preserveAspectRatio="none" aria-hidden="true">${d}</svg><svg class="pr33bg pr33fs" style="height:${n(8000/H)}%" viewBox="0 0 ${n(W)} 80" preserveAspectRatio="none" aria-hidden="true">${FG}</svg>`}
/* 溜滑梯：0 0 380 340，地面 y=326；滑道中線 CH(t) */
const CH=t=>{const a=[126,158],b=[182,168],c=[196,282],e=[318,292],u=1-t;const f=i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*e[i];return [f(0),f(1)]};
const CHA=t=>{const p=CH(Math.max(0,t-.02)),q=CH(Math.min(1,t+.02));return Math.atan2(q[1]-p[1],q[0]-p[0])/D2R};
const CP=(dx,dy)=>`M${126+dx} ${158+dy} C${182+dx} ${168+dy} ${196+dx} ${282+dy} ${318+dx} ${292+dy} L${346+dx} ${293+dy}`;
const TOY={
 slide:{vb:[380,340],gy:326,nm:'溜滑梯',back:()=>{const g=uid('sl');return `<defs>${lg(g+'c',[[0,'#7FD2FA'],[1,'#3FA4E6']])}${lg(g+'p',[[0,'#FFD36A'],[1,'#F5A623']],1,0)}${lg(g+'r',[[0,'#FF9CB2'],[1,'#F0607F']])}</defs>`+shd(190,328,172,9,.13)+
   // 後面兩根柱子、屋頂
   R(44,30,10,294,'#E89A2E',5)+R(112,30,10,294,'#E89A2E',5)+P('M14 50 Q22 8 84 4 Q146 8 154 50 Q143 62 131 50 Q119 62 107 50 Q95 62 84 50 Q72 62 60 50 Q48 62 37 50 Q25 62 14 50Z',`url(#${g}r)`)+P('M38 50 Q42 12 84 4 Q60 14 60 50 Q48 62 37 50Z M107 50 Q108 14 84 4 Q124 12 131 50 Q119 62 107 50Z','#FFF3EC',' opacity=".92"')+rstar(84,4,6.4,'#FFD84E')+hi(52,22,12,3.4,.55,-30)+
   // 平台後欄杆
   R(46,104,76,8,'#7BD67F',4)+[58,72,86,100].map(x=>R(x,108,6,44,'#A6E8A0',3)).join('')+
   // 滑道的遠邊和滑道面
   SL(CP(8,-17),'#2F8FD4',13)+SL(CP(5,-5),`url(#${g}c)`,30)+SL(CP(6,-12),'#C4EEFF',4,' opacity=".75"')},
  front:()=>{const g=uid('sf');return `<defs>${lg(g+'p',[[0,'#FFD36A'],[1,'#F5A623']],1,0)}${lg(g+'n',[[0,'#8FDCFF'],[1,'#4FB0EC']])}</defs>`+
   // 滑道近邊（矮矮的，只蓋到屁股）、支架
   P('M232 268 L226 324 H238 L246 278Z','#E89A2E')+SL(CP(-3,9),'#2F8FD4',15)+SL(CP(-3,7),`url(#${g}n)`,12)+SL(CP(-4,4),'#E4F8FF',2.6,' opacity=".9"')+
   // 平台、前面兩根柱子、爬梯
   R(26,152,106,15,'#FF8FA8',7)+R(26,152,106,5.6,'#FFC0CD',3)+R(24,160,12,166,`url(#${g}p)`,6)+R(122,160,12,166,`url(#${g}p)`,6)+R(30,120,9,42,`url(#${g}p)`,4.5)+
   P('M36 176 H122 V262 Q79 246 36 262Z','#FFF3D6')+P('M36 176 H122 V186 H36Z','#FFE09A',' opacity=".8"')+paw(79,218,2.3,'#FFB84A')+[[52,196,'#FF9AB8'],[106,198,'#8FD8F8'],[52,244,'#A8E29A'],[106,242,'#C6ADF8']].map(([x,y,c])=>C(x,y,4.4,c)).join('')+
   SL('M10 324 L22 158 M-2 324 L12 158','#7BD67F',7)+[188,216,244,272,300].map((y,i)=>SL(`M${n(10.6-(y-158)*.074)} ${y} L${n(21-(y-158)*.066)} ${y}`,'#A6E8A0',7)).join('')+
   // 下面的軟墊
   E(338,326,40,8,'#FF9AB8')+E(338,322,38,7.4,'#FFC0D0')+hi(326,320,14,2,.6)}},
 pit:{vb:[340,230],gy:216,nm:'球池',back:()=>{const g=uid('pb');let d=`<defs>${lg(g+'i',[[0,'#8E74DC'],[1,'#B9A2F4']])}</defs>`+shd(170,218,160,9,.13)+P('M22 118 Q24 84 170 80 Q316 84 318 118 V176 H22Z',`url(#${g}i)`)+SL('M22 116 Q26 84 170 80 Q314 84 318 116','#D8C8FF',13)+SL('M26 112 Q32 83 170 78 Q308 83 314 112','#FFFFFF',3,' opacity=".6"');
   const r=rng(7);for(let i=0;i<17;i++){const x=40+i*16.4,y=108-Math.sin((i+.5)/17*Math.PI)*12+r()*5;d+=GB(x,y,12.6,BC[(i*5+2)%6])}return d},
  front:()=>{const g=uid('pf');let d=`<defs>${lg(g+'w',[[0,'#FFD76E'],[1,'#F8AE3C']])}${lg(g+'q',[[0,'#FFF1C4'],[1,'#FFD98A']])}</defs>`;const r=rng(21);
   for(let i=0;i<16;i++)d+=GB(34+i*18.2,126+r()*5+Math.sin((i+.5)/16*Math.PI)*8,13,BC[(i*7+1)%6]);for(let i=0;i<17;i++)d+=GB(28+i*17.8,143+r()*5+Math.sin((i+.5)/17*Math.PI)*8,13.4,BC[(i*5)%6]);
   d+=P('M10 146 Q170 176 330 146 V194 Q330 208 312 211 Q170 226 28 211 Q10 208 10 194Z',`url(#${g}w)`)+[[-1,60],[0,170],[1,280]].map(([k,x])=>P(`M${x-44} ${n(168-Math.abs(k)*8)} Q${x} ${n(176-Math.abs(k)*6)} ${x+44} ${n(168-Math.abs(k)*8+(k?0:0))} V${n(202-Math.abs(k)*4)} Q${x} ${n(210-Math.abs(k)*3)} ${x-44} ${n(202-Math.abs(k)*4)}Z`,`url(#${g}q)`)+(k===0?paw(x,190,1.7,'#FF9F5A'):rstar(x,184,10,k<0?'#FF8FA8':'#6CC4F0'))).join('')+
    SL('M12 148 Q170 178 328 148','#FFF3CE',14)+SL('M18 145 Q170 173 322 145','#FFFFFF',3,' opacity=".85"');return d}},
 tunnel:{vb:[360,200],gy:186,nm:'隧道',back:()=>{const g=uid('tb');return `<defs>${rg(g+'d',[[0,'#3E2E6E'],[1,'#6A54A8']],.5,.5,.6)}</defs>`+shd(180,189,166,9,.13)+E(44,106,34,78,'#FFB13C')+E(44,106,26,68,`url(#${g}d)`)+E(316,106,34,78,'#FFB13C')+E(316,106,26,68,`url(#${g}d)`)},
  front:()=>{const g=uid('tf');const cs=['#FF8FA8','#FFC93F','#7BD67F','#5EC2F2','#B493F4'];let d=`<defs>${cs.map((c,i)=>lg(g+i,[[0,lt(c,.45)],[.4,c],[1,dk(c,.16)]])).join('')}</defs>`;
   const seg=(x1,x2,i,k)=>P(`M${x1} ${n(30+k)} Q${n((x1+x2)/2)} ${n(20+k)} ${x2} ${n(30+(k?k:0))} C${x2+20} 60 ${x2+20} 152 ${x2} 183 Q${n((x1+x2)/2)} 187 ${x1} 183 C${x1+20} 152 ${x1+20} 60 ${x1} ${n(30+k)}Z`,`url(#${g+i})`);
   // 蓋住身體的外殼：從左邊洞口的右半圈到右邊洞口的左半圈
   for(let i=0;i<5;i++)d+=seg(50+i*48,50+(i+1)*48,i,0);d+=[1,2,3,4].map(i=>SL(`M${50+i*48} 30 C${70+i*48} 60 ${70+i*48} 152 ${50+i*48} 183`,'#FFFFFF',3.4,' opacity=".75"')).join('')+hi(116,40,40,5,.5,-1)+hi(226,40,40,5,.45,1);
   d+=paw(196,108,2.5,'#FFFFFF',0,.92)+rstar(104,108,10,'#FFFFFF',' opacity=".92"')+rstar(286,108,10,'#FFFFFF',' opacity=".92"');
   // 洞口的軟圈（右半）
   d+=SL('M44 28 C88 34 88 178 44 184','#FFD36A',11)+SL('M46 27 C84 34 88 100 84 128','#FFF3CE',3,' opacity=".85"');return d+`<g class="pr33lip">${SL('M316 28 C272 34 272 178 316 184','#FFD36A',11)}</g>`}},
 tramp:{vb:[280,210],gy:196,nm:'彈跳床',back:()=>{const g=uid('jb');return shd(140,198,122,8,.13)+R(40,130,9,62,'#8E9ACB',4.5)+R(231,130,9,62,'#8E9ACB',4.5)+SL('M58 118 V44 Q58 28 74 28 H206 Q222 28 222 44 V118','#FFB13C',9)+SL('M62 60 V44 Q62 32 74 32 H140','#FFE09A',2.6)+R(104,20,72,17,'#FF8FA8',8.5)+hi(124,24,14,2,.6)},
  mat:()=>{const y=124;return E(140,y,112,30,'#4E62B8')+`<path class="pr33k1" d="${MATD(0)}" fill="#5E78D4"/><g class="pr33k2">`+E(140,y,78,17,'#7C96EC')+rstar(140,y,12,'#B8C8FF',' opacity=".85"')+`</g><ellipse class="pr33k3" cx="140" cy="${y+2}" rx="40" ry="9" fill="#26357E" opacity="0"/>`},
  matTo:(sv,dip,up)=>{const q=dip||0,sh=1-Math.min(.5,(up||0)/230),L=sv.__m||(sv.__m=['.pr33k1','.pr33k2','.pr33k3'].map(c=>sv.querySelector(c)));L[0].setAttribute('d',MATD(q));L[1].setAttribute('transform',`translate(0 ${n(q*.8)})`);const e=L[2];if(up===undefined)e.setAttribute('opacity','0');else{e.setAttribute('cy',n(126+q*.8));e.setAttribute('rx',n(40*sh));e.setAttribute('ry',n(9*sh));e.setAttribute('opacity',n(.34*sh))}},
  front:()=>{const g=uid('jf');return `<defs>${lg(g,[[0,'#7BE0C4'],[1,'#3FB89A']])}</defs>`+R(66,146,9,48,'#A8B4E0',4.5)+R(205,146,9,48,'#A8B4E0',4.5)+R(60,190,21,7,'#7A86B8',3.5)+R(199,190,21,7,'#7A86B8',3.5)+`<path d="M22 124 Q22 86 140 86 Q258 86 258 124 Q258 162 140 162 Q22 162 22 124Z M36 124 Q36 150 140 150 Q244 150 244 124 Q244 98 140 98 Q36 98 36 124Z" fill="url(#${g})" fill-rule="evenodd" clip-path="inset(0)"/>`}}};
// 彈跳床的軟墊圈：後半圈在寵物後面、前半圈在前面
TOY.tramp.ring=half=>{const g=uid('rg');return `<defs>${lg(g,[[0,half?'#6ADABA':'#9CEBD4'],[1,half?'#38AE90':'#5CCFAE']])}</defs>`+(half?SL('M27 124 Q29 157 140 157 Q251 157 253 124',`url(#${g})`,17)+SL('M30 121 Q36 150 140 150.6 Q244 150 250 121','#D8FFF2',3,' opacity=".8"')+[[52,146,'#FFE07A'],[96,155,'#FF9AB8'],[140,157,'#FFFFFF'],[184,155,'#8FD8F8'],[228,146,'#FFE07A']].map(([x,y,c])=>rstar(x,y,4.4,c)).join('')+R(66,160,9,34,'#A8B4E0',4.5)+R(205,160,9,34,'#A8B4E0',4.5)+R(60,190,21,7,'#7A86B8',3.5)+R(199,190,21,7,'#7A86B8',3.5):SL('M27 124 Q29 91 140 91 Q251 91 253 124',`url(#${g})`,14))};
TOY.onsen={vb:[100,100],gy:96,nm:'溫泉木桶',back:()=>PET73.TUB.back(),front:()=>PET73.TUB.front()};
const TNM={slide:'溜滑梯',tramp:'彈跳床',pit:'球池',tunnel:'隧道',onsen:'溫泉木桶'};
// 位置表 [中心 x（比例）, 地面 y, 大小]；橫放高 600、直放寬 400（直放的地面 y 是比例）。有溫泉木桶的時候用後面兩份
const LAY={land:{slide:[.262,440,1.0],tunnel:[.25,588,.8],tramp:[.535,548,.92],pit:[.822,566,.95]},port:{slide:[.535,.505,.84],tramp:[.255,.71,.68],pit:[.735,.735,.6],tunnel:[.5,.955,.7]},
 landT:{slide:[.255,436,.98],tunnel:[.245,588,.78],tramp:[.5,516,.86],onsen:[.615,592,1.5],pit:[.838,556,.9]},portT:{slide:[.535,.49,.82],tramp:[.255,.68,.66],pit:[.735,.7,.58],tunnel:[.655,.96,.58],onsen:[.17,.93,1.12]}};
const PETK={land:124,port:102};
/* 寵物：坐姿的加兩隻手（舉高用）；部位用 CSS 變數動，整隻不放大縮小 */
const ARMC=window.PET5?{kitty:'#FFC886',puppy:'#F2D6AC',piggy:'#FFC3D2',fawn:'#DDA56C',teddy:'#CF9765',pupshiba:'#EF9C52',leopardcat:'#DCB478'}:{fawn:'#D9A06B'};const NOARM={owlet:1,penguin:1,capy33:1,koala32:1,sloth36:1,frogprince:1,dino:1,dragon:1,stardrake:1};
const petS=k=>{let s='';try{s=String(petSVG(k,'')||'')}catch(e){}if(!s)return '';const D=window.PET28&&PET28.DEF[k];
 if(D&&!NOARM[k]&&D.view==='front'&&/class="[^"]*pbbody/.test(s)){const m=/class="[^"]*pbbody[^"]*"[^>]*>([\s\S]{0,1200})/.exec(s);const c=ARMC[k]||(m&&(/fill="(#[0-9A-Fa-f]{6})"/.exec(m[1])||[])[1])||'#F0D2A8';const pw=lt(c,.35);
  const arm=(sg)=>`<g class="pr33arm ${sg<0?'l':'r'}" style="transform-origin:${50+sg*17}px 72px"><path d="M${50+sg*17} 72 Q${50+sg*27} 66 ${50+sg*31} 53" stroke="${c}" stroke-width="9.4" fill="none" stroke-linecap="round"/><ellipse cx="${50+sg*31.4}" cy="51" rx="5.4" ry="5.8" fill="${pw}"/><circle cx="${50+sg*30}" cy="49" r="1.6" fill="#fff" opacity=".6"/></g>`;
  const i=s.search(/<g class="p8p p8-head"/);if(i>0)s=s.slice(0,i)+arm(-1)+arm(1)+s.slice(i)}
 return s};

/* ---- 動作：每種玩具一個 pose(t)→{x,y,r 位置（玩具座標，腳底中心）, a 手舉多高 0～1, h 頭轉幾度, hy 頭上下, tl 尾巴, lg 腳收 0～1, er 耳朵, w 走路, f 面向, dip 床面凹多少, clip} ---- */
const ez=t=>t<0?0:t>1?1:t*t*(3-2*t),seg=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),mixn=(a,b,t)=>a+(b-a)*t;
const ACT={
 slide:{T:8000,pose:t=>{   // 坐在上面搖一搖 → 咻～滑下來 → 坐在軟墊上笑 → 走回梯子 → 一格一格爬上去
  if(t<1100){const q=t/1100;return {x:84,y:154,r:0,a:ez(seg(q,.55,1)),h:Math.sin(q*9)*4,tl:Math.sin(q*18)*12,er:0}}
  if(t<2300){const q=Math.pow((t-1100)/1200,1.55),k=Math.min(1,q);if(k<.06){const z=k/.06;const p=CH(0);return {x:mixn(84,p[0],z),y:mixn(154,p[1],z),r:6*z,a:1,h:-6*z,tl:-20,er:-14}}const p=CH(k);const A=CHA(k);return {x:p[0],y:p[1]+1,r:A*.42,a:1,h:-8,tl:-26+Math.sin(t/60)*6,er:-20}}
  if(t<3700){const q=(t-2300)/1400;const p=[mixn(318,338,ez(seg(q,0,.16))),mixn(293,318,ez(seg(q,0,.16)))-Math.abs(Math.sin(seg(q,.16,.4)*Math.PI))*12];return {x:p[0],y:p[1],r:mixn(8,0,ez(seg(q,0,.2))),a:q<.7?1-ez(seg(q,.45,.7)):0,h:Math.sin(q*12)*5,tl:Math.sin(q*40)*14,er:0,over:1}}
  if(t<5700){const q=(t-3700)/2000;return {x:mixn(338,12,q),y:mixn(318,332,ez(seg(q,0,.12))),w:1,f:'L',over:1,sh:1}}
  if(t<7350){const q=(t-5700)/1650,m=Math.min(4.999,q*5),i=Math.floor(m),u=ez(seg(m-i,.25,.9)),k=(i+u)/5;return {x:mixn(10,24,k),y:mixn(328,164,k),r:(i%2?1:-1)*Math.sin((m-i)*Math.PI)*5,a:.62+.38*Math.sin((m-i)*Math.PI),h:-5,tl:(i%2?1:-1)*12,lg:Math.sin((m-i)*Math.PI),over:1}}
  const k=ez((t-7350)/650);return {x:mixn(24,84,k),y:mixn(164,154,k)-Math.sin(k*Math.PI)*22,r:0,a:.6*(1-k),h:0,tl:-10*(1-k),er:-8*(1-k),lg:Math.sin(k*Math.PI),over:k<.5}}},
 tramp:{T:3000,pose:t=>{   // 蹲 → 高高跳 → 落地床面凹下去（跳兩下，第二下比較高）
  const J=[[0,1300,78],[1300,3000,112]];const [a,b,H]=t<1300?J[0]:J[1],q=(t-a)/(b-a);const s0=.17,s1=.86;
  if(q<s0){const z=Math.sin(q/s0*Math.PI);return {x:140,y:126+z*13,r:0,a:.1,h:4*z,hy:2*z,tl:6,lg:0,er:6*z,dip:z*16}}
  if(q<s1){const z=(q-s0)/(s1-s0);const u=4*z*(1-z);return {x:140,y:126-H*u,r:Math.sin(z*Math.PI*2)*5,a:ez(Math.min(1,u*1.6)),h:-7*u,tl:-20*u,lg:u,er:z<.5?14*(1-z*2):-22*(z*2-1),dip:0}}
  const z=Math.sin((q-s1)/(1-s1)*Math.PI);return {x:140,y:126+z*15,r:0,a:.2,h:5*z,hy:2.4*z,tl:8,er:-10*z,dip:z*18}}},
 pit:{T:5200,pose:t=>{   // 躲在球裡 → 噗！冒出來揮手 → 左右晃 → 再鑽下去
  const q=t/5200;if(q<.14)return {x:170,y:300,hide:1,dig:1};
  if(q<.26){const k=ez(seg(q,.14,.26));return {x:170,y:mixn(300,150,k)-Math.sin(k*Math.PI)*22,r:0,a:k,h:-6,tl:0,er:-12,pop:1}}
  if(q<.8){const k=seg(q,.26,.8);return {x:170+Math.sin(k*Math.PI*2)*42,y:150+Math.sin(k*22)*3,r:Math.sin(k*Math.PI*2)*5,a:.62+.38*Math.sin(k*26),h:Math.sin(k*13)*6,tl:0,er:Math.sin(k*20)*8}}
  const k=ez(seg(q,.8,.93));return {x:170,y:mixn(150,300,k),r:0,a:1-k,h:3,er:0,hide:k>=.98?1:0}}},
 tunnel:{T:12000,pose:t=>{   // 左邊走進去 → 裡面咚咚咚 → 右邊走出來笑一笑 → 轉身再走回來
  const q=t/12000,h=q<.5,z=h?q*2:q*2-1,X=v=>h?v:360-v,f=h?'R':'L',g=h?'L':'R',o={y:177,f,sh:1};
  if(z<.3)return Object.assign(o,{x:X(mixn(-30,150,z/.3)),w:1});
  if(z<.42)return Object.assign(o,{x:X(mixn(150,232,seg(z,.3,.42))),w:1,bump:1,sh:0});
  if(z<.66)return Object.assign(o,{x:X(mixn(232,390,seg(z,.42,.66))),w:1});
  if(z<.88)return Object.assign(o,{x:X(390),h:Math.sin(seg(z,.66,.88)*14)*5,a:Math.sin(seg(z,.66,.88)*Math.PI),tl:Math.sin(z*90)*12});
  return Object.assign(o,{x:X(390),f:g})}}};

/* ---- 玩一次的流程（從走到玩具旁邊開始，到玩完站在旁邊）：dur 毫秒、at(t)→pose、out 出來的位置；skip＝直接拖上去時跳過前面幾毫秒 ---- */
const arcP=(a,b,h,q)=>({x:mixn(a[0],b[0],q),y:mixn(a[1],b[1],q)-Math.sin(q*Math.PI)*h,r:0,a:.8,h:-4,lg:Math.sin(q*Math.PI),tl:-14,er:-10});
const PLAY={
 slide:{in:[8,330],out:[338,330],dur:9700,skip:1650,at:t=>ACT.slide.pose((5700+t)%8000)},   // 爬梯子 → 坐好 → 咻～ → 笑
 tramp:{in:[140,204],out:[300,204],dur:6900,skip:0,at:t=>t<450?Object.assign(arcP([140,204],[140,128],40,t/450),{over:t<300}):t<6450?ACT.tramp.pose(t-450):Object.assign(arcP([140,128],[300,204],54,(t-6450)/450),{over:1})},
 pit:{in:[-14,218],out:[356,218],dur:6100,skip:0,at:t=>t<560?Object.assign(arcP([-14,218],[170,250],150,t/560),{over:t<400}):t<5400?ACT.pit.pose(728+(t-560)*.9):Object.assign(arcP([170,250],[356,218],140,(t-5400)/700),{over:t>5650})},
 tunnel:{in:[-30,178],out:[390,186],dur:5000,skip:0,at:t=>ACT.tunnel.pose(t*.99)},
 onsen:{in:[-20,98],out:[120,98],dur:8600,skip:0,at:t=>t<520?Object.assign(arcP([-20,98],[50,93],56,t/520),{over:t<380}):t<8080?{x:50,y:93+Math.sin(t/620)*.7,r:0,h:Math.sin(t/900)*2.4,er:Math.sin(t/500)*3,bath:1}:Object.assign(arcP([50,93],[120,98],56,(t-8080)/520),{over:t>8230})}};
const REST2={slide:2900,tramp:2600,pit:3000,tunnel:4300,onsen:4000};
const lite33=()=>{try{return !!S.lite||document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* ---- 存檔 V2.play33={w 牆,f 地板,l／p 玩具位置（橫放／直放）{代號:[x,y]},d 哪一天找到躲貓貓,n 來過幾次}；買到＝BIG31.has('play33') ---- */
const st33=()=>{let o=V2.play33;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.play33={};['l','p'].forEach(k=>{if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});o.w=(o.w|0)%3;o.f=(o.f|0)%3;return o};
const sv33=()=>{try{save2()}catch(e){}};
const own33=()=>{try{return !!(window.BIG31&&BIG31.has('play33'))}catch(e){return false}};
const tubOn=()=>{try{return !!(window.__has33&&__has33('onsen33'))&&!!(window.PET73&&PET73.TUB)}catch(e){return false}};
const day33=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
/*P33LINES*/
const PT={hi:'寵物遊戲室到了，大家一起玩！',tip:'把寵物拖到玩具上，牠就玩給你看！',slide:'溜滑梯！咻，溜下來囉！',tramp:'小彈跳床！跳跳跳，跳得好高！',pit:'球池！噗，從球球裡冒出來了！',tunnel:'隧道！鑽進去，從另一頭出來囉！',onsen:'溫泉木桶！泡湯囉，暖呼呼！',
 hide:'咦？誰躲起來了？找一找，那條搖來搖去的尾巴！',found:'找到你了！你好會找喔！',look:'哇，好好玩的地方！收集十顆大寶石，就可以換寵物遊戲室！',need:'再存一些大寶石，就可以換寵物遊戲室喔！',ask:'要用十顆大寶石換寵物遊戲室嗎？',yay:'寵物遊戲室打開了！帶大家進去玩吧！',has:'寵物遊戲室已經打開囉！',color:'換顏色！牆壁和地板都可以換喔！',wall:'牆壁換好了，好漂亮！',floor:'地板換好了，好漂亮！',mvok:'玩具放好了！'};
/*P33END*/
let sayT0=0;const sayP=(k,gap)=>{const t=Date.now();if(gap&&t-sayT0<gap)return;sayT0=t;try{hush()}catch(e){}try{say([PT[k]||k])}catch(e){}};
const ton=(L)=>{try{L.forEach(([f,d,l])=>tone(f,d,l||.08,'triangle',.05))}catch(e){}};
const SND={slide:()=>ton([[988,1.4,.1],[880,1.52,.1],[784,1.64,.1],[659,1.76,.1],[523,1.9,.16]]),tramp:()=>ton([[392,.6],[587,.68],[392,1.9],[698,1.98],[392,3.6],[587,3.68],[392,4.9],[784,4.98]]),pit:()=>ton([[523,.5],[659,.62],[784,.74],[988,.9,.14]]),tunnel:()=>ton([[440,.4],[494,.8],[523,1.2],[587,1.6],[784,2.6,.14]]),onsen:()=>ton([[523,.5,.2],[659,.8,.2],[784,1.1,.3]])};
/* ---- 寵物名單：有的寵物、不含水裡的；現在帶著的排第一，其他每次輪流 ---- */
const AQ={dolphin:1};
const pets33=()=>{let a=[];try{a=ITEMS.filter(x=>x.slot==='pet'&&owns(x.id)&&!AQ[x.id]).map(x=>x.id)}catch(e){}a=[...new Set(a)];const c=(()=>{try{return S.look.pet}catch(e){return ''}})();const r=a.filter(k=>k!==c);const o=st33(),q=r.length?(o.n|0)*4%r.length:0;const L=r.slice(q).concat(r.slice(0,q));return a.includes(c)?[c].concat(L):L};
/* ================= 畫面 ================= */
let TK=0,RAFID=0;const MAXP=5;
SCREENS.play33=function(a){const my=++TK;const live=()=>my===TK&&S.screen==='play33';cancelAnimationFrame(RAFID);
 const o0=Object.assign({},window.__pr33||{},a||{});const mine=o0.own!=null?!!o0.own:own33();const cfg=st33();if(mine&&!o0.demo){cfg.n=(cfg.n|0)+1;sv33()}
 const HANDI='<svg viewBox="3.5 2.5 23 28" aria-hidden="true"><path d="M9 17 V8.5 a2 2 0 0 1 4 0 V15 V6 a2 2 0 0 1 4 0 V15 V7.5 a2 2 0 0 1 4 0 V16 V11 a2 2 0 0 1 4 0 V19 q0 9 -8 10 q-6 0 -9 -5 L5 18.5 a2 2 0 0 1 3 -2.4Z" fill="#FFE4D4"/></svg>',PAINTI='<svg viewBox="2 2.4 28.4 27.4" aria-hidden="true"><path d="M16 4 Q29 5 28.6 16 Q28 23 21 21.4 Q17 20.6 18 24.6 Q18.6 28.6 14 28 Q3.6 26 3.6 16 Q4 5 16 4Z" fill="#FFE9CC"/><circle cx="10" cy="13" r="2.8" fill="#FF7F98"/><circle cx="16.4" cy="9.4" r="2.8" fill="#FFC93D"/><circle cx="22.6" cy="13" r="2.8" fill="#5EB8F0"/><circle cx="9.6" cy="19.6" r="2.8" fill="#7BD27C"/></svg>';
 screen.innerHTML=`<div class="pr33${mine?'':' prev'}"><div class="phead"><button class="btn2 small p88back" id="pr33back" type="button">回我的家</button><h2 class="gtitle">寵物遊戲室</h2>${mine?`<span class="pr33tl"><button type="button" class="btn2 small pr33b" data-b="mv" aria-label="挪一挪"><i>${HANDI}</i><span>挪一挪</span></button><button type="button" class="btn2 small pr33b" data-b="cl" aria-label="換顏色"><i>${PAINTI}</i><span>換顏色</span></button></span>`:'<span class="phsp"></span>'}</div><div class="pr33st"></div></div>`;
 try{window.__b33hallBG&&window.__b33hallBG()}catch(e){}
 const root=screen.querySelector('.pr33'),stg=root.querySelector('.pr33st');let clean=[];const bye=()=>{TK++;cancelAnimationFrame(RAFID);clean.forEach(f=>{try{f()}catch(e){}});clean=[]};
 $('#pr33back').onclick=()=>{try{hush()}catch(e){}go(window.__p33from==='pethouse'?'pethouse':'home29')};   // 換場時畫面自己會停；先停掉的話，換場被擋下來就會卡住
 /* ---------- 場景 ---------- */
 let G=null;const TY={};   // G 目前的尺寸；TY 玩具 {id,el,sl,s,x0,y0（畫面 px 左上）,busy}
 const all=o0.pets?o0.pets.map(x=>Array.isArray(x)?x[0]:x):pets33();const act=[];
 const build=()=>{const W=stg.clientWidth,H=stg.clientHeight;if(W<40||H<40)return false;const port=W/H<.95,k=port?W/400:H/600,vw=W/k,vh=H/k,fy=port?vh*.34:338,fit=port?Math.max(.8,Math.min(1,vh/800)):1;const tb=tubOn()||o0.tub;const base=LAY[(port?'port':'land')+(tb?'T':'')],sav=st33()[port?'p':'l'];
  G={W,H,port,k,vw,vh,fy,fit,pw:PETK[port?'port':'land']*k*fit,base,key:port?'p':'l',door:[vw*DOOR[port?'port':'land'][0],fy+12]};
  act.forEach(o=>{o.e.remove()});stg.querySelectorAll('.pr33bg,.pr33t,.pr33mvl,.pr33hl').forEach(e=>e.remove());if(DR){const d=DR.o;DR=null;root.classList.remove('dragon');d.e.classList.remove('drag');d.rr=0;if(d.st==='drag'){d.st='idle';d.until=now+900}}
  const h=roomBG(vw,vh,fy,THK[o0.w!=null?o0.w:cfg.w],port,o0.f!=null?o0.f:cfg.f)+Object.keys(base).map(id=>{const T0=TOY[id],[cx,gy,sc]=base[id];const s=sc*k*fit;let x=cx*vw,y=port?gy*vh:gy;const P0=sav[id];if(Array.isArray(P0)&&isFinite(P0[0])&&isFinite(P0[1])){const c=clampToy(id,P0[0],P0[1],sc*fit);x=c[0];y=c[1]}
   const w=T0.vb[0]*s,hh=T0.vb[1]*s;TY[id]=Object.assign(TY[id]||{},{id,s,sc:sc*fit,x,y});const sv=(c,i)=>`<svg class="${c}" viewBox="0 0 ${T0.vb.join(' ')}" aria-hidden="true">${i}</svg>`;
   return `<div class="pr33t t-${id}" data-toy="${id}" style="width:${n(w)}px;height:${n(hh)}px">${sv('pr33b1',T0.back()+(id==='tramp'?T0.ring(0):''))}${id==='tramp'?sv('pr33m',T0.mat(0)):''}<div class="pr33sl"></div>${sv('pr33f',id==='tramp'?T0.ring(1):T0.front())}</div>`}).join('')+(mine?`<div class="pr33hl">${Object.keys(base).map(id=>`<button type="button" class="pr33hit" data-hit="${id}" aria-label="${TNM[id]}"></button>`).join('')}</div>`:'');   // 點玩具的框在最底層：寵物不管站在玩具前面還是後面，手指都先碰到寵物
  stg.insertAdjacentHTML('afterbegin',h);Object.keys(TY).forEach(id=>{if(!base[id]){delete TY[id];return}const q=TY[id];q.el=stg.querySelector(`[data-toy="${id}"]`);q.sl=q.el.querySelector('.pr33sl');q.mt=q.el.querySelector('.pr33m');q.dp='';const b=q.hit=stg.querySelector(`[data-hit="${id}"]`);posToy(q);if(b)b.onclick=e=>{if(eat&&e.detail)return;tapToy(id)}});
  act.forEach(o=>{o.e.style.width=o.e.style.height=G.pw+'px';if(o.st==='play'&&TY[o.toy])TY[o.toy].sl.appendChild(o.e);else{stg.appendChild(o.e);o.x=Math.max(30,Math.min(G.vw-30,o.fx*G.vw));o.y=Math.max(G.fy+30,Math.min(G.vh-12,G.fy+o.fyq*(G.vh-G.fy)));if(o.st==='walk'){o.st='idle';o.until=0;wk(o,0)}free(o)}});
  if(hid)tail();return true};
 function clampToy(id,x,y,sc){const T0=TOY[id],w=T0.vb[0]*sc,port=G.port,lo=G.fy+(id==='slide'?70:port?60:90);return [Math.max(w/2+4,Math.min(G.vw-w/2-4,x)),Math.max(lo,Math.min(G.vh-8,y))]}
 function posToy(q){const T0=TOY[q.id];q.px=q.x*G.k-T0.vb[0]*q.s/2;q.py=q.y*G.k-T0.gy*q.s;q.el.style.left=n(q.px)+'px';q.el.style.top=n(q.py)+'px';q.el.style.zIndex=Math.round(q.y);if(q.hit)Object.assign(q.hit.style,{left:n(q.px-4)+'px',top:n(q.py-4)+'px',width:n(T0.vb[0]*q.s+8)+'px',height:n(T0.vb[1]*q.s+8)+'px',zIndex:Math.round(q.y)})}
 const toStage=(q,p)=>[(q.px+p[0]*q.s)/G.k,(q.py+p[1]*q.s)/G.k];
 /* ---------- 寵物 ---------- */
 const face=(o,f)=>{if(o.f===f)return;o.f=f;try{PET28.face(o.e,f)}catch(e){}},wk=(o,on)=>{on=!!on;if(o.w===on)return;o.w=on;try{PET28.walk(o.e,on)}catch(e){}};
 // 頭、尾巴、前後腳、耳朵、手：直接改那個零件的 transform（不用會往下傳的變數，舊平板才順）
 const PQ={hn:'.p8-hn',tl:'.p8-tail',lf:'.p8lf',lb:'.p8lb',eL:'.p8-earL',eR:'.p8-earR',aL:'.pr33arm.l',aR:'.pr33arm.r'};
 const part=(o,k,v)=>{if(o.v[k]===v)return;o.v[k]=v;const L=o.q[k]||(o.q[k]=[...o.e.querySelectorAll(PQ[k])]);for(const e of L)e.style.transform=v};
 const vars=(o,p)=>{const h=n(p.h||0),hy=n(p.hy||0),lg=Math.round((p.lg||0)*50)/50,er=n(p.er||0),a=Math.round((p.a||0)*50)/50,F=o.view==='front';
  part(o,'hn',+h||+hy?`translateY(${hy}px) rotate(${h}deg)`:'');part(o,'tl',+p.tl?`rotate(${n(p.tl)}deg)`:'');part(o,'lf',lg?(F?`translateY(${n(lg*-3)}px)`:`rotate(${n(lg*-26)}deg)`):'');part(o,'lb',lg?(F?`translateY(${n(lg*-3)}px)`:`rotate(${n(lg*30)}deg)`):'');part(o,'eL',+er?`rotate(${er}deg)`:'');part(o,'eR',+er?`rotate(${er}deg)`:'');if(a>.04){part(o,'aL',`rotate(${n((1-a)*-72)}deg)`);part(o,'aR',`rotate(${n((1-a)*72)}deg)`)}
  const c=o.e.classList,s=(k,b)=>{b=!!b;if(o.c[k]!==b){o.c[k]=b;c.toggle(k,b)}};s('arm',a>.04&&!p.w);s('gs',p.sh);s('bath',p.bath)};
 const XF=(o,x,y,r)=>{const s=`translate(${n(x-G.pw*o.cx)}px,${n(y-G.pw*o.g)}px)${r?` rotate(${n(r)}deg)`:''}`;if(o.xf!==s){o.xf=s;o.e.style.transform=s}};
 const free=(o,lift)=>{XF(o,o.x*G.k,(o.y-(lift||0))*G.k,o.rr||0);const z=o.st==='drag'?5000:Math.round(o.y);if(o.z!==z){o.z=z;o.e.style.zIndex=z}o.fx=o.x/G.vw;o.fyq=(o.y-G.fy)/(G.vh-G.fy)};
 const mk=kind=>{const e=document.createElement('div');e.className='pr33p';e.innerHTML='<i class="pr33gs"></i>'+petS(kind)+'<b class="pr33g"></b>';const D=(window.PET28&&PET28.DEF[kind])||{cx:50,ground:96};const sv=e.querySelector('svg');const o={kind,e,v:{},c:{},q:{},view:D.view||'',cx:.5,g:.96,x:0,y:0,fx:.5,fyq:.5,st:'idle',until:0,f:'',w:false,toy:null};
  if(sv){sv.classList.add('g7on');sv.querySelectorAll('ellipse').forEach(q=>{const op=+q.getAttribute('opacity');if(op>0&&op<.3&&+q.getAttribute('cy')>=D.ground-6)q.style.display='none'});const vb=(sv.getAttribute('viewBox')||'0 0 100 100').split(/[\s,]+/).map(Number);o.g=(D.ground-vb[1])/vb[3];o.cx=(D.cx-vb[0])/vb[2]}
  e.style.transformOrigin=`${n(o.cx*100)}% ${n(o.g*100)}%`;return o};
 const clearPose=o=>vars(o,{sh:1});
 const seg=o=>{const p=o.pts.shift();o.tx=p[0];o.ty=p[1];if(Math.abs(o.tx-o.x)>9)face(o,o.tx>o.x?'R':'L')};
 const goTo=(o,x,y,cb,sp,tm)=>{o.cb=cb;o.e.classList.toggle('run',!!tm);o.gx=x;o.gy=y;o.sp=sp||(G.port?74:96);if(lite33()){o.x=x;o.y=y;o.st='idle';o.until=now+1200;free(o);o.cb=null;cb&&cb();return}o.pts=route([o.x,o.y],[x,y],o);if(tm){let l=0,a=[o.x,o.y];o.pts.forEach(q=>{l+=Math.hypot(q[0]-a[0],q[1]-a[1]);a=q});o.sp=Math.max(230,Math.min(640,l/tm))}o.st='walk';seg(o);wk(o,1);clearPose(o)};
 const hop=(o,x,y,h,d,cb)=>{o.st='hop';o.h0=[o.x,o.y];o.h1=[x,y];o.hh=h;o.hd=d;o.t0=now;o.cb=cb;wk(o,0)};
 // 玩具會遮住東西的地方（玩具座標）。寵物休息的地方不能被玩具遮住，走路也繞開
 const OCC={slide:[[28,150,122,326],[122,150,250,270],[230,230,330,312]],tunnel:[[6,10,354,180]],tramp:[[8,84,272,196]],pit:[[4,66,336,216]],onsen:[[2,50,98,96]]};
 const cov=(x,y)=>{let m=0;const bw=G.pw/G.k*.6,bh=G.pw/G.k*.74,x0=x-bw/2,y0=y-bh;for(const id in TY){const q=TY[id];if(q.y<=y-2)continue;const T0=TOY[id];for(const r of OCC[id]){const a=q.x+(r[0]-T0.vb[0]/2)*q.sc,b=q.y+(r[1]-T0.gy)*q.sc,c=q.x+(r[2]-T0.vb[0]/2)*q.sc,d=q.y+(r[3]-T0.gy)*q.sc;const w=Math.min(c,x+bw/2)-Math.max(a,x0),h=Math.min(d,y)-Math.max(b,y0);if(w>0&&h>0)m+=w*h/(bw*bh)}}return m};
 // 兩隻疊在一起多少（0＝分得開）；寵物大小算進去
 const lap=(ax,ay,bx,by)=>{const p=G.pw/G.k;return Math.max(0,1-Math.abs(ax-bx)/(p*.78))*Math.max(0,1-Math.abs(ay-by)/(p*.66))};
 const gone=p=>p.st==='hid'||p.st==='wait'||(hid&&hid.o===p)||p.e.classList.contains('fade');
 const crowd=(x,y,me)=>{let c=0;for(const p of act){if(p===me||gone(p)||p.st==='drag')continue;if(p.st==='play'){const q=TY[p.toy];if(q){const e=toStage(q,PLAY[p.toy].out);c+=lap(x,y,e[0],e[1])*.35}}else if(p.st==='walk')c+=lap(x,y,p.gx,p.gy);else if(p.st==='hop')c+=lap(x,y,p.h1[0],p.h1[1]);else c+=lap(x,y,p.x,p.y)}return c};
 const blk=(x,y)=>{let m=0;const bw=G.pw/G.k*.6,bh=G.pw/G.k*.74;for(const id in TY){const q=TY[id];if(q.y>y-2)continue;const T0=TOY[id];for(const r of OCC[id]){const w=Math.min(q.x+(r[2]-T0.vb[0]/2)*q.sc,x+bw/2)-Math.max(q.x+(r[0]-T0.vb[0]/2)*q.sc,x-bw/2),h=Math.min(q.y+(r[3]-T0.gy)*q.sc,y)-Math.max(q.y+(r[1]-T0.gy)*q.sc,y-bh);if(w>0&&h>0)m+=w*h/(bw*bh)}}return m};
 const best=(me,N,gen)=>{let b=null,bs=1e9;for(let i=0;i<N;i++){const [x,y,x0]=gen();const c=cov(x,y)*3+crowd(x,y,me)*5+blk(x,y)*.5+(x0||0);if(c<bs){bs=c;b=[x,y];if(c<.03)break}}return b};
 const rnd=()=>[40+Math.random()*(G.vw-80),G.fy+26+Math.random()*(G.vh-G.fy-38)];
 const spot=me=>best(me,46,rnd);
 // 讓開一點：在附近找空的地方
 const aside=me=>best(me,46,()=>{const a=Math.random()*6.283,r=(.6+Math.random()*1.9)*G.pw/G.k;return [Math.max(40,Math.min(G.vw-40,me.x+Math.cos(a)*r)),Math.max(G.fy+26,Math.min(G.vh-12,me.y+Math.sin(a)*r*.8)),r/2600]});
 const still=(x,y,me)=>{let c=0;for(const p of act)if(p!==me&&p.st==='idle'&&!gone(p))c=Math.max(c,lap(x,y,p.x,p.y));return c};   // 走路也不要穿過坐著的
 const clear=(a,b,m,me)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),N=Math.ceil(L/14);for(let i=1;i<N;i++){const x=a[0]+(b[0]-a[0])*i/N,y=a[1]+(b[1]-a[1])*i/N;if(cov(x,y)>m||still(x,y,me)>m)return false}return true};
 // 走哪裡：直直走得到就直走；會走到玩具後面就繞（小格子找最短的路）
 const route=(a,b,me)=>{if(clear(a,b,.22,me))return [b];const cw=36,ch=24,nx=Math.max(2,Math.floor((G.vw-40)/cw)),ny=Math.max(2,Math.floor((G.vh-10-G.fy-14)/ch));const P=(i)=>[20+(i%nx+.5)*cw,G.fy+16+(Math.floor(i/nx)+.5)*ch],N=nx*ny,near=p=>{let k=0,d=1e9;for(let i=0;i<N;i++){const q=P(i),e=Math.hypot(q[0]-p[0],q[1]-p[1]);if(e<d){d=e;k=i}}return k};
  const C=[];for(let i=0;i<N;i++){const p=P(i);C[i]=1+cov(p[0],p[1])*16+still(p[0],p[1],me)*22}const s0=near(a),g=near(b),D=Array(N).fill(1e9),V=[],pr=[];D[s0]=0;for(let n0=0;n0<N;n0++){let u=-1,m=1e9;for(let i=0;i<N;i++)if(!V[i]&&D[i]<m){m=D[i];u=i}if(u<0||u===g)break;V[u]=1;const ux=u%nx,uy=Math.floor(u/nx);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const x=ux+dx,y=uy+dy;if(x<0||y<0||x>=nx||y>=ny)continue;const v=y*nx+x,w=m+Math.hypot(dx*1.5,dy)*C[v];if(w<D[v]){D[v]=w;pr[v]=u}}}
  let L=[];for(let u=g;u!=null&&u!==s0;u=pr[u])L.unshift(P(u));L.pop();L.push(b);const R=[];let c=a;while(L.length){let i=L.length-1;while(i>0&&!clear(c,L[i],.24,me))i--;c=L[i];R.push(c);L=L.slice(i+1)}return R};
 const leave=o=>{const q=TY[o.toy];if(q){if(q.busy===o)q.busy=null;q.el.classList.remove('bump','dig');q.sl.style.zIndex='';if(q.mt){TOY.tramp.matTo(q.mt,0);q.dp=''}}if(o.toy){o.toy=null;stg.appendChild(o.e);o.z=null;o.xf='';o.e.style.visibility=''}clearPose(o)};
 function endPlay(o){const q=TY[o.toy];const p=toStage(q,PLAY[o.toy].out);leave(o);o.x=Math.max(30,Math.min(G.vw-30,p[0]));o.y=Math.max(G.fy+26,Math.min(G.vh-10,p[1]));o.st='idle';o.rr=0;o.until=now+900+Math.random()*1200;face(o,'R');free(o);if(o.by){o.by=0;try{PET28.react&&PET28.react(o.e,'hop')}catch(e){}}}
 function startPlay(o,id,skip,by){const q=TY[id];if(!q)return;if(q.busy&&q.busy!==o)eject(q.busy);if(o.toy&&o.toy!==id)leave(o);q.busy=o;o.toy=id;o.by=by;o.call=0;o.e.classList.remove('run');wk(o,0);o.rr=0;q.sl.appendChild(o.e);o.z=null;o.e.style.zIndex='';o.xf='';o.st='play';o.t0=now-(skip?PLAY[id].skip:0);if(id==='tunnel')face(o,'R');if(lite33())o.until=now+3200;playAt(o)}
 function eject(o,cb){const q=TY[o.toy];if(!q)return;const p=toStage(q,PLAY[o.toy].out),c=toStage(q,[TOY[o.toy].vb[0]/2,TOY[o.toy].gy-20]);leave(o);o.x=c[0];o.y=c[1];hop(o,Math.max(30,Math.min(G.vw-30,p[0])),Math.max(G.fy+26,Math.min(G.vh-10,p[1])),60,cb?300:460,cb||(()=>{o.st='idle';o.until=now+900}))}
 function playAt(o){const q=TY[o.toy],D=PLAY[o.toy];if(!q||!D)return;let t=now-o.t0;const lt=lite33();if(lt){if(now>o.until){endPlay(o);return}t=REST2[o.toy]}else if(t>=D.dur){endPlay(o);return}
  const p=D.at(t);XF(o,p.x*q.s,p.y*q.s,p.r||0);vars(o,p);const vis=p.hide?'hidden':'';if(o.vis!==vis){o.vis=vis;o.e.style.visibility=vis}
  const zz=p.over?'5':'';if(q.zz!==zz){q.zz=zz;q.sl.style.zIndex=zz}const c=q.el.classList;if(!!p.dig!==!!q.dg){q.dg=!!p.dig;c.toggle('dig',q.dg)}if(!!p.bump!==!!q.bm){q.bm=!!p.bump;c.toggle('bump',q.bm)}
  if(p.f)face(o,p.f);wk(o,p.w);if(q.mt){const d=Math.round((p.dip||0)*2)/2,u=Math.round(Math.max(0,126-p.y)/4)*4,ky=d+'_'+u;if(q.dp!==ky){q.dp=ky;TOY.tramp.matTo(q.mt,d,u)}}}
 const goPlay=(o,id,by)=>{const q=TY[id];if(!q||q.busy&&q.busy!==o)return false;q.busy=o;o.want=id;o.call=by?1:0;const p=toStage(q,PLAY[id].in);goTo(o,Math.max(16,p[0]),Math.min(G.vh-8,p[1]),()=>{o.want=null;if(TY[id]&&TY[id].busy===o)startPlay(o,id,0,by);else{o.st='idle';o.until=now+500}},0,by?1.7:0);return true};
 const drop=o=>{o.call=0;if(o.want){const q=TY[o.want];if(q&&q.busy===o)q.busy=null;o.want=null}};
 // 自己找事做：玩具（一半）、散步、坐著看看
 function think(o){if(MV||(hid&&hid.o===o))return;if(lite33()){o.until=now+1e9;return}   // 流暢模式：她拖、她點才動
  if(all.length>act.length&&now>swapT&&!o.by&&!act.some(p=>p.out)){swapT=now+42000;o.out=1;const [x,y]=G.door;goTo(o,x,y,()=>{if(!o.out)return;o.e.classList.add('fade');setTimeout(()=>{if(!live()||!o.out)return;const i=act.indexOf(o);o.e.remove();const nk=all.find(k=>!act.some(p=>p.kind===k));if(i>=0){act.splice(i,1);if(nk){all.push(all.splice(all.indexOf(o.kind),1)[0]);add(nk,0)}}},520)});return}
  const f=Object.values(TY).filter(q=>!q.busy).sort(()=>Math.random()-.5);const pl=act.filter(p=>p.st==='play'||p.want).length;if(f.length&&pl<(act.length>3?3:2)&&Math.random()<.62){goPlay(o,f[0].id);return}
  if(Math.random()<.6){const [x,y]=spot(o);goTo(o,x,y,()=>{o.st='idle';o.until=now+1500+Math.random()*2600});return}
  o.until=now+1800+Math.random()*2200;face(o,Math.random()<.5?'L':'R')}
 const add=(k,dl)=>{const o=mk(k);act.push(o);o.e.style.width=o.e.style.height=G.pw+'px';stg.appendChild(o.e);[o.x,o.y]=G.door;o.e.classList.add('fade');free(o);clearPose(o);o.st='wait';o.until=now+(dl||0);hookPet(o);return o};
 /* ---------- 拖拉、點一下 ---------- */
 let DR=null,MV=null,hid=null,swapT=0,now=performance.now(),eat=0,sepT=0;
 const over=(cx,cy)=>{const R=stg.getBoundingClientRect(),x=cx-R.left,y=cy-R.top;let b=null,bd=1e9;Object.values(TY).forEach(q=>{const w=TOY[q.id].vb[0]*q.s,h=TOY[q.id].vb[1]*q.s,m=Math.max(10,w*.06);if(x>q.px-m&&x<q.px+w+m&&y>q.py-m&&y<q.py+h+m){const d=Math.hypot(x-q.px-w/2,(y-q.py-h/2));if(d<bd){bd=d;b=q}}});return b};
 // 手指按下的地方抓得到哪一隻：先看閒著的，再看正在玩的；疊在一起時抓最前面、中心最近的那隻
 const solid=(x,y)=>Object.values(TY).some(q=>OCC[q.id].some(r=>{const T0=TOY[q.id];return x>q.px+r[0]*q.s&&x<q.px+r[2]*q.s&&y>q.py+r[1]*q.s&&y<q.py+r[3]*q.s}));
 const pick=(cx,cy)=>{const R=stg.getBoundingClientRect(),on=solid(cx-R.left,cy-R.top);let L=[];for(const o of act){if(gone(o)&&!(o.out&&o.st!=='hid')||o.vis==='hidden')continue;const pl=o.st==='play',r=o.e.getBoundingClientRect(),d=Math.hypot((cx-r.left-r.width*.5)/(r.width*.42),(cy-r.top-r.height*.56)/(r.height*.47));if(d<(pl?.95:on?1.02:1.35))L.push({o,d,pl,z:pl?TY[o.toy].y:o.y})}
  const f=L.filter(q=>!q.pl);if(f.length)L=f;L.sort((a,b)=>b.z-a.z);let b=null,bs=9;L.forEach((q,i)=>{const c=q.d+Math.min(i,2)*.16;if(c<bs){bs=c;b=q}});return b};
 stg.addEventListener('pointerdown',e=>{eat=0;if(!mine||MV||!live()||e.button>0)return;if(DR){if(DR.id!==e.pointerId&&DR.o.e.isConnected)return;const d=DR.o;DR=null;root.classList.remove('dragon');d.e.classList.remove('drag');d.rr=0;if(d.st==='drag'){d.st='idle';d.until=now+600}}
  if(e.target.closest&&e.target.closest('.pr33cp,.pr33mvl,.pr33tail,.pr33buy'))return;const h=pick(e.clientX,e.clientY);if(!h)return;e.preventDefault();e.stopPropagation();eat=1;if(h.o.out){h.o.out=0;h.o.e.classList.remove('fade')}const R=stg.getBoundingClientRect();DR={o:h.o,id:e.pointerId,X:e.clientX,Y:e.clientY,mv:0,toy:h.d>.74&&!h.pl&&solid(e.clientX-R.left,e.clientY-R.top)?over(e.clientX,e.clientY):null};try{h.o.e.setPointerCapture(e.pointerId)}catch(_){}},true);
 function hookPet(o){if(!mine)return;
  o.e.addEventListener('pointermove',e=>{if(!DR||DR.o!==o||e.pointerId!==DR.id)return;if(!DR.mv&&Math.hypot(e.clientX-DR.X,e.clientY-DR.Y)<9)return;const R=stg.getBoundingClientRect();
   if(!DR.mv){DR.mv=1;drop(o);o.cb=null;o.tc=now;o.e.classList.remove('run');const was=o.st==='play';if(was)leave(o);o.out=0;wk(o,0);o.st='drag';o.e.classList.remove('fade');o.e.classList.add('drag');root.classList.add('dragon');vars(o,{a:.5,lg:.8,tl:10});try{sfx('pop')}catch(_){}try{o.e.setPointerCapture(e.pointerId)}catch(_){}}
   o.x=(e.clientX-R.left)/G.k;o.y=(e.clientY-R.top)/G.k+G.pw/G.k*.5;o.rr=Math.max(-9,Math.min(9,(e.clientX-DR.X)*.05));free(o);const q=over(e.clientX,e.clientY);Object.values(TY).forEach(t=>t.el.classList.toggle('hot',t===q))});
  const up=e=>{if(!DR||DR.o!==o||e.pointerId!==DR.id)return;const D=DR;DR=null;root.classList.remove('dragon');Object.values(TY).forEach(t=>t.el.classList.remove('hot'));o.e.classList.remove('drag');
   if(!D.mv){if(e.type==='pointerup'){if(D.toy)tapToy(D.toy.id);else tapPet(o)}return}o.rr=0;o.tc=now;const q=e.type==='pointerup'?over(e.clientX,e.clientY):null;if(q&&!(hid&&hid.toy===q.id)){startPlay(o,q.id,1,1);sayP(q.id);try{SND[q.id]()}catch(_){}return}
   if(q&&hid&&hid.toy===q.id){found();}
   const y=Math.max(G.fy+26,Math.min(G.vh-10,o.y)),x=Math.max(30,Math.min(G.vw-30,o.x));o.z=null;hop(o,x,y,o.y<y-6?10:0,Math.max(160,Math.min(420,Math.abs(y-o.y)*1.6)),()=>{o.st='idle';o.until=now+1100;clearPose(o);ton([[523,0,.06]])})};
  o.e.addEventListener('pointerup',up);o.e.addEventListener('pointercancel',up)}
 function tapPet(o){try{sfx('pop')}catch(e){}o.tc=now;if(o.st==='idle'||o.st==='walk'){drop(o);o.cb=null;o.out=0;wk(o,0);o.st='idle';o.until=now+1500;try{PET28.react&&PET28.react(o.e,['hop','five','hug'][Math.floor(Math.random()*3)])}catch(e){}}try{burstEl(o.e,8)}catch(e){}}
 // 點玩具：最近的一隻馬上跑過去（大約兩秒內就開始玩）；都在忙就請自己跑去玩的那隻過來
 let PD=null;
 function tapToy(id,qt){if(!mine||MV)return;PD=null;if(hid&&hid.toy===id){found();return}const q=TY[id],w=q.busy;if(w&&w.st==='play'){if(!qt)sayP('tip',5000);return}if(!qt)try{sfx('pop')}catch(e){}if(w&&w.call&&['walk','hop'].includes(w.st)){if(!qt)sayP(id,2500);return}
  const g=toStage(q,PLAY[id].in),near=L=>L.sort((a,b)=>Math.hypot(a.x-g[0],a.y-g[1])-Math.hypot(b.x-g[0],b.y-g[1]))[0],ok=o=>!o.out&&!o.call&&!(hid&&hid.o===o)&&!(DR&&DR.o===o);
  const c=near(act.filter(o=>ok(o)&&(o.st==='idle'||o.st==='walk')&&!o.e.classList.contains('fade')))||act.find(o=>o.out&&o.st==='walk'&&!o.call&&!o.e.classList.contains('fade')&&!(DR&&DR.o===o))||near(act.filter(o=>ok(o)&&(o.st==='wait'||o.st==='hop')));if(w&&w!==c){drop(w);w.cb=null;wk(w,0);w.st='idle';w.until=now+500}
  if(c){drop(c);c.cb=null;c.out=0;c.e.classList.remove('fade');goPlay(c,id,1);if(!qt)sayP(id,2500);return}
  const p=act.find(o=>ok(o)&&o.st==='play'&&!o.by)||act.filter(o=>ok(o)&&o.st==='play'&&now-o.t0>1500).sort((a,b)=>a.t0-b.t0)[0];if(!p){PD={id,t:now,n:now+250};if(!qt)sayP(id,2500);return}q.busy=p;eject(p,()=>{p.st='idle';p.until=now+900;p.call=0;if(TY[id]&&TY[id].busy===p)goPlay(p,id,1)});p.call=1;if(!qt)sayP(id,2500)}
 // 坐著的疊在一起了：比較久沒被碰的那隻走開一點（剛被她放下、摸過的不動）
 function apart(t){const L=act.filter(o=>o.st==='idle'&&!o.out&&!o.want&&!gone(o)&&!(DR&&DR.o===o));for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(lap(a.x,a.y,b.x,b.y)<.1)continue;const m=(a.tc||0)<=(b.tc||0)?a:b;if(t-(m.tc||-9e9)<2400)continue;const [x,y]=aside(m);if(lap(x,y,(m===a?b:a).x,(m===a?b:a).y)>.08)continue;goTo(m,x,y,()=>{m.st='idle';m.until=Math.max(m.until,now+900+Math.random()*1500)},G.port?110:140);return}}
 /* ---------- 每天第一次：一隻躲起來，只露出尾巴搖啊搖 ---------- */
 const TAILS={};const tailOf=k=>{if(k in TAILS)return TAILS[k];let r='';try{const d=document.createElement('div');d.style.cssText='position:absolute;left:-999px;top:0;width:200px;height:200px;visibility:hidden';d.innerHTML=petS(k);document.body.appendChild(d);const sv=d.querySelector('svg'),t=sv&&([...sv.querySelectorAll('.p8mir .p8-tail')].find(x=>!x.closest('.p8wb'))||sv.querySelector('.p8-tail'));if(t){const M=t.getCTM(),b=t.getBBox();if(M&&b.width>3&&b.height>3){const I=t.cloneNode(true);I.removeAttribute('style');const df=[...sv.querySelectorAll('defs')].map(x=>x.outerHTML).join('');const m=Math.max(b.width,b.height);r=`<svg viewBox="${n(b.x-2)} ${n(b.y-2)} ${n(b.width+4)} ${n(b.height+4)}" overflow="visible" style="width:${n(b.width/m*100)}%;height:${n(b.height/m*100)}%">${df}${I.outerHTML}</svg>`}}d.remove()}catch(e){}return TAILS[k]=r};
 function tail(){if(!hid||!TY[hid.toy])return;const q=TY[hid.toy];q.el.querySelectorAll('.pr33tail').forEach(e=>e.remove());const e=document.createElement('div');e.className='pr33tail';e.innerHTML='<b>'+tailOf(hid.o.kind)+'</b><i></i><i></i><i></i>';const [x,y,w]=hid.toy==='pit'?[128,22,96]:[316,66,96];Object.assign(e.style,{left:n(x*q.s)+'px',top:n(y*q.s)+'px',width:n(w*q.s)+'px',height:n(w*q.s)+'px'});e.onclick=ev=>{ev.stopPropagation();found()};q.sl.appendChild(e)}
 const RTAIL={piggy:1,fawn:1,teddy:1,sloth36:1,pigeon:1,moonrabbit:1,cloudy:1};   // 圓球形、太細的尾巴單獨看認不出來，有別隻就不選
 function hide(){let c=act.filter(o=>tailOf(o.kind));if(!c.length)return;const g=c.filter(o=>!RTAIL[o.kind]);if(g.length)c=g;const o=c[Math.floor(Math.random()*c.length)];const toy=Math.random()<.6?'pit':'tunnel';const q=TY[toy];if(!q)return;q.busy=o;hid={o,toy};o.st='hid';o.e.style.visibility='hidden';o.e.style.pointerEvents='none';tail();setTimeout(()=>{if(live()&&hid){sayP('hide');const t=stg.querySelector('.pr33tail');t&&t.classList.add('big')}},13000)}
 function found(){if(!hid)return;const {o,toy}=hid;hid=null;TY[toy].el.querySelectorAll('.pr33tail').forEach(e=>e.remove());o.e.classList.remove('fade');o.e.style.visibility='';o.e.style.pointerEvents='';o.vis='';cfg.d=day33();sv33();startPlay(o,toy,0,1);o.t0=now-(toy==='pit'?620:2900);sayP('found');try{sfx('gem')}catch(e){}try{burstEl(TY[toy].el,20)}catch(e){}setTimeout(()=>{if(live())sayP('tip')},2600)}
 /* ---------- 挪一挪 ---------- */
 function move(on){if(on){if(MV)return;try{act.forEach(o=>{if(o.st==='play')eject(o);drop(o)})}catch(e){}const L=document.createElement('div');L.className='pr33mvl hm32layer'+(lite33()?' still':'');stg.appendChild(L);const bar=document.createElement('div');bar.className='hm32bar';bar.innerHTML=`<span class="hm32tip">${HANDI}<b>把玩具拖到喜歡的地方</b></span><button type="button" class="btn2 hm32reset">放回原位</button><button type="button" class="btn hm32ok">放好了</button>`;screen.appendChild(bar);MV={L,bar};
   root.classList.add('mving');bar.querySelector('.hm32ok').onclick=()=>{try{sfx('gem')}catch(e){}move(0);sayP('mvok')};bar.querySelector('.hm32reset').onclick=()=>{try{sfx('pop')}catch(e){}st33()[G.key]={};sv33();build();stg.appendChild(L);hand();sayP('都放回原位了！')};hand();sayP('挪一挪！把東西拖到你喜歡的地方！')}
  else if(MV){root.classList.remove('mving');MV.L.remove();MV.bar.remove();MV=null}}
 function hand(){MV.L.innerHTML='';Object.values(TY).sort((a,b)=>a.y-b.y).forEach((q,i)=>{const w=TOY[q.id].vb[0]*q.s,h=TOY[q.id].vb[1]*q.s,d=document.createElement('div');d.className='hm32h';d.style.cssText=`left:${n(q.px)}px;top:${n(q.py)}px;width:${n(w)}px;height:${n(h)}px;animation-delay:-${i*.23}s`;MV.L.appendChild(d);let s0=null;
   d.onpointerdown=e=>{e.preventDefault();e.stopPropagation();try{d.setPointerCapture(e.pointerId)}catch(_){}s0=[e.clientX,e.clientY,q.x,q.y];d.classList.add('drag');try{sfx('pop')}catch(_){}};
   d.onpointermove=e=>{if(!s0)return;const c=clampToy(q.id,s0[2]+(e.clientX-s0[0])/G.k,s0[3]+(e.clientY-s0[1])/G.k,q.sc);q.x=c[0];q.y=c[1];posToy(q);d.style.left=n(q.px)+'px';d.style.top=n(q.py)+'px'};
   const up=()=>{if(!s0)return;s0=null;d.classList.remove('drag');st33()[G.key][q.id]=[Math.round(q.x*10)/10,Math.round(q.y*10)/10];sv33();ton([[660,0],[784,.09],[988,.18,.12]]);hand()};d.onpointerup=up;d.onpointercancel=up})}
 /* ---------- 換顏色 ---------- */
 function colors(){const old=stg.querySelector('.pr33cp');if(old){old.remove();return}const c=document.createElement('div');c.className='pr33cp';const row=(k,t,L)=>`<div class="pr33cr"><b>${t}</b>${L.map((s,i)=>`<button type="button" data-k="${k}" data-i="${i}" class="${cfg[k]===i?'on':''}" aria-label="${t}${i+1}">${s}</button>`).join('')}</div>`;
  const sw=q=>`<svg viewBox="0 0 40 40" aria-hidden="true">${q}</svg>`;c.innerHTML=row('w','牆壁',THK.map(k=>sw(R(0,0,40,27,TH[k].w2)+R(0,25,40,15,TH[k].p1)+paw(20,13,.9,'#FFFFFF'))))+row('f','地板',FLR.map(f=>sw(f.map((q,i)=>R((i%2)*20,Math.floor(i/2)*20,20,20,q)).join(''))))+'<button type="button" class="btn pr33co">好了</button>';stg.appendChild(c);
  c.onpointerdown=e=>e.stopPropagation();c.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,i=+b.dataset.i;if(cfg[k]===i)return;cfg[k]=i;sv33();try{sfx('gem')}catch(e){}build();stg.appendChild(c);c.querySelectorAll(`[data-k="${k}"]`).forEach(x=>x.classList.toggle('on',+x.dataset.i===i));sayP(k==='w'?'wall':'floor',1200)});c.querySelector('.pr33co').onclick=()=>{try{sfx('pop')}catch(e){}c.remove()}}
 if(mine){root.querySelector('[data-b="mv"]').onclick=()=>{const c=stg.querySelector('.pr33cp');if(c)c.remove();if(hid){sayP('hide');return}move(MV?0:1)};root.querySelector('[data-b="cl"]').onclick=()=>{if(MV)return;try{sfx('pop')}catch(e){}colors();if(stg.querySelector('.pr33cp'))sayP('color')}}
 /* ---------- 每一格 ---------- */
 let last=now;const frame=t=>{if(!live()){return}RAFID=requestAnimationFrame(frame);if(document.hidden||window.__pr33stop){last=t;return}const dtR=Math.min(500,t-last),dt=Math.min(100,dtR);last=t;now=t;if(t>sepT&&!MV){sepT=t+260;apart(t)}if(PD&&t>PD.n){const d=PD;PD=null;if(t-d.t<8000){tapToy(d.id,1);if(PD)PD.t=d.t}}
  for(let i=0;i<act.length;i++){const o=act[i];switch(o.st){
   case 'play':playAt(o);break;
   case 'walk':{const hd=!!(DR&&DR.o===o);wk(o,!hd);if(hd)break;if(!o.call&&!o.out&&t>(o.gvT||0)){const i0=i;let w=0;for(let k=0;k<i0;k++){const p=act[k];if(p.st!=='walk'||gone(p))continue;const z=G.pw/G.k,X=p.x-o.x,Y=p.y-o.y;if(Math.abs(X)<z*1.15&&Math.abs(Y)<z*.95&&X*(o.tx-o.x)+Y*(o.ty-o.y)>0){w=1;break}}
    if(w){if(!o.gv)o.gv=t+1500;if(t<o.gv){wk(o,0);break}o.gvT=t+2200}o.gv=0}
    let v=o.sp*(o.call?dtR:dt)/1000,end=0;while(v>0){const dx=o.tx-o.x,dy=o.ty-o.y,d=Math.hypot(dx,dy);if(d<=v||d<1){v-=d;o.x=o.tx;o.y=o.ty;if(o.pts.length){seg(o);continue}end=1;break}o.x+=dx/d*v;o.y+=dy/d*v;v=0}
    if(end){wk(o,0);o.st='idle';o.until=t+900;free(o);const cb=o.cb;o.cb=null;cb&&cb()}else free(o);break}
   case 'hop':{const q=Math.min(1,(t-o.t0)/o.hd);o.x=mixn(o.h0[0],o.h1[0],q);o.y=mixn(o.h0[1],o.h1[1],ez(q));free(o,Math.sin(q*Math.PI)*o.hh);if(q>=1){const cb=o.cb;o.cb=null;o.st='idle';o.until=t+700;cb&&cb()}break}
   case 'wait':if(t>=o.until){o.e.classList.remove('fade');const [x,y]=spot(o);goTo(o,x,y,()=>{o.st='idle';o.until=now+600+Math.random()*1500})}break;
   case 'idle':if(t>=o.until&&!o.out&&!(DR&&DR.o===o))think(o);break}}};
 const start=()=>{if(!live())return;if(!build()){setTimeout(start,60);return}now=performance.now();swapT=now+42000;const L=all.slice(0,o0.max||MAXP);if(!L.length)L.push('unicorn');
  if(!mine){L.slice(0,3).forEach((k,i)=>{const o=add(k,0);o.e.classList.remove('fade');const id=['slide','tramp','pit'][i];o.st='idle';startPlay(o,id,1);o.t0-=i*900+400});prev();setTimeout(()=>{if(live())sayP('look')},700)}
  else{L.forEach((k,i)=>add(k,i*(G.port?1100:750)));if(lite33())act.forEach(o=>{o.e.classList.remove('fade');[o.x,o.y]=spot(o);o.st='idle';o.until=now+1e9;free(o)});const fresh=cfg.d!==day33()&&!o0.nohide;if(fresh)hide();setTimeout(()=>{if(live())sayP(hid?'hide':(cfg.n|0)<=3?'tip':'hi')},700)}
  RAFID=requestAnimationFrame(frame)};
 /* ---------- 還沒換到：看得到裡面，寵物正在玩；下面一張大卡 ---------- */
 function prev(){const c=document.createElement('div');c.className='pr33buy';let g='';try{g=BIG31.art()}catch(e){}c.innerHTML=`<div class="pr33bt"><span class="pr33bn">${Array.from({length:10},(_,i)=>`<i class="${(()=>{try{return BIG31.n()>i}catch(e){return false}})()?'on':''}">${g}</i>`).join('')}</span></div><button type="button" class="btn pr33by"><i>${g}</i>×10</button>`;stg.appendChild(c);
  c.querySelector('.pr33by').onclick=()=>{reg33();if(!window.BIG31||!BIG31.SHOP.play33||document.querySelector('.b31c'))return;try{sfx('pop')}catch(e){}BIG31.buy('play33',{onDone:()=>{if(own33()&&live()){bye();SCREENS.play33()}}})};
  stg.addEventListener('click',e=>{if(e.target.closest('.pr33buy'))return;sayP('look',4000);c.classList.remove('nudge');void c.offsetWidth;c.classList.add('nudge')})}
 let rz=0;const ro=()=>{clearTimeout(rz);rz=setTimeout(()=>{if(!live()){removeEventListener('resize',ro);return}if(MV)move(0);const c=stg.querySelector('.pr33cp');build();if(c)stg.appendChild(c);const b=stg.querySelector('.pr33buy');if(b)stg.appendChild(b)},120)};addEventListener('resize',ro);clean.push(()=>removeEventListener('resize',ro));
 start();
 window.__PR33={act,TY,G:()=>G,cfg,pick:(x,y)=>{const h=pick(x,y);return h?act.indexOf(h.o):-1},tap:tapToy,lap,tailOf,hid:()=>hid,start:(i,id)=>startPlay(act[i],id,1,1),seek:(i,id,ms)=>{window.__pr33stop=1;const o=act[i];if(o.toy!==id){now=performance.now();startPlay(o,id,0)}now=o.t0+ms;playAt(o)},put:(i,x,y)=>{const o=act[i];if(o.st==='play')leave(o);wk(o,0);o.st='idle';o.until=1e12;o.e.classList.remove('fade');o.x=x*G.vw;o.y=y*G.vh;free(o);clearPose(o)},move,colors,found}};
/* ================= 接到我的家：後院的小木屋（patches/9zzn_b33.py 讓 n29e 認得 play33）、寵物小屋裡的入口、寶石袋 ================= */
const open20=()=>{try{return (S.chDone|0)>=20}catch(e){return false}};
function reg33(){const b=window.BIG31;if(!b||!b.SHOP)return;if(b.SHOP.play33)return;b.SHOP.play33={id:'play33',grp:'home',cost:10,name:'寵物遊戲室',kind:'place',need:PT.need,ask:PT.ask,yay:PT.yay,has:PT.has,art:()=>window.ART33&&ART33.item?ART33.item('play33'):'',owned:own33,give:()=>{b.own('play33')},hide:()=>!open20()}}
reg33();setTimeout(reg33,0);
// 後院小木屋（座標：地面中間 0,0，往上是負的；大約 236×250）
window.__pr33hut=u=>{const ow=own33();let d=E(0,2,136,17,'#3A2A4A',' opacity=".12"')+E(0,6,150,20,'#F6E2A8')+E(0,3,138,15,'#FFF0C0');
 // 旁邊的小溜滑梯
 d+=`<g transform="translate(56 -140) scale(.42)">${P('M40 40 h14 v292 h-14Z M6 40 h14 v292 h-14Z','#F5A623')+SL('M-2 90 C70 110 80 250 176 300 L214 306','#2F8FD4',44)+SL('M-2 84 C70 104 80 244 176 294 L214 300','#7FD2FA',32)+SL('M0 72 C74 92 84 232 178 282','#E4F8FF',6,' opacity=".9"')}</g>`;
 const g=u+'ph';d+=`<defs>${lg(g+'w',[[0,'#FFF6E2'],[1,'#FFE3B4']])}${lg(g+'r',[[0,'#FF9CB2'],[1,'#EE607F']])}${lg(g+'d',[[0,'#8FD8F8'],[1,'#4FA8E4']])}</defs>`+R(-96,-150,170,152,`url(#${g}w)`,14)+R(-96,-16,170,18,'#8FD0B4',8)+[[-84,'#FF9AB8'],[-58,'#FFD45E'],[32,'#8FDC9A'],[58,'#C6ADF8']].map(([x,c])=>C(x,-7,4.4,c)).join('');
 d+=P('M-116 -138 Q-108 -222 -11 -236 Q86 -222 94 -138 Q78 -120 62 -138 Q46 -120 29 -138 Q9 -118 -11 -138 Q-31 -118 -51 -138 Q-68 -120 -84 -138 Q-100 -120 -116 -138Z',`url(#${g}r)`)+P('M-84 -138 Q-78 -208 -11 -236 Q-46 -204 -51 -138 Q-68 -120 -84 -138Z M29 -138 Q26 -204 -11 -236 Q56 -208 62 -138 Q46 -120 29 -138Z','#FFF3EC',' opacity=".9"')+st34b(-11,-242,15)+hi(-70,-196,16,6,.5,-40);
 d+=P('M-48 2 V-66 A37 37 0 0 1 26 -66 V2Z','#B97A4C')+P('M-41 2 V-65 A30 30 0 0 1 19 -65 V2Z',`url(#${g}d)`)+paw(-11,-62,1.9,'#FFFFFF')+C(10,-32,4.6,'#FFD45E')+hi(-31,-56,3,12,.5);
 d+=[[-74,-96],[50,-96]].map(([x,y])=>C(x,y,17,'#FFFFFF')+C(x,y,13,'#BFE6FA')+SL(`M${x-13} ${y} H${x+13} M${x} ${y-13} V${y+13}`,'#FFFFFF',3)).join('')+GB(-104,-6,10,'#FF7F9E')+GB(-122,-3,8,'#5EC2F2')+GB(-90,-2,7,'#FFC93F');
 if(!ow){let a='';try{a=String(BIG31.art())}catch(e){}d+=`<g class="h33tag" transform="translate(-11 -166)">${R(-44,-18,88,36,'#4A3A92',18)+R(-44,-18,88,36,'none',18,' stroke="#FFE27A" stroke-width="3"')}${a?a.replace(/<svg /,'<svg x="-37" y="-13" width="26" height="26" '):''}<text x="14" y="8" text-anchor="middle" font-size="22" font-weight="900" fill="#FFF3C8" font-family="inherit">×10</text></g>`}
 return `<g class="h29dr" data-k="play33">${d}</g>`};
const st34b=(x,y,r)=>`<path d="${starP(x,y,r,r*.5,5)}" fill="#FFD84E" stroke="#FFD84E" stroke-width="${n(r*.3)}" stroke-linejoin="round"/>`;
// 完成第 20 章才蓋好；沒到就跟以前一樣是空地
window.__pr33pl=PL=>{try{const i=PL.findIndex(p=>p.k==='play33');if(open20()){if(i<0)PL.push({k:'play33',x:2704,kind:'play33',n:'寵物遊戲室'})}else if(i>=0)PL.splice(i,1)}catch(e){}};
if(typeof SCREENS.home29==='function'){const _h=SCREENS.home29;const f=function(){const r=_h.apply(this,arguments);try{const root=screen.querySelector('.h29');if(root&&open20()){root.classList.add('b33hut');window.__p33from='';const vp=root.querySelector('.h29vp');if(vp&&!vp.querySelector('.h33gop')){const b=document.createElement('button');b.type='button';b.className='h29go h33gop';b.setAttribute('aria-label','去寵物遊戲室');b.innerHTML='<span>遊戲室</span><svg viewBox="0 0 24 24"><path d="M8 4 L17 12 L8 20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';b.onclick=e=>{e.stopPropagation();const h=root.querySelector('.h29hit[data-k="play33"]');if(h)h.click()};vp.appendChild(b)}}}catch(e){console.log('pr33 home',e)}return r};Object.assign(f,_h);SCREENS.home29=f}
// 寵物小屋右上角：遊戲室
if(typeof SCREENS.pethouse==='function'){const _p=SCREENS.pethouse;const f=function(){const r=_p.apply(this,arguments);const put=()=>{try{if(S.screen!=='pethouse'||!open20())return;const h=screen.querySelector('.phead');if(!h||h.querySelector('.pr33go'))return;const b=document.createElement('button');b.type='button';b.className='btn2 small pr33go';b.setAttribute('aria-label','寵物遊戲室');b.innerHTML=`<i>${ART33.item('play33')}</i><span>遊戲室</span>`;b.onclick=()=>{try{sfx('pop');hush()}catch(e){}window.__p33from='pethouse';go('play33')};const sp=h.querySelector('.phsp');sp?sp.replaceWith(b):h.appendChild(b)}catch(e){}};put();setTimeout(put,120);return r};Object.assign(f,_p);SCREENS.pethouse=f}
const css33=document.createElement('style');css33.id='pr33css';css33.textContent=`
.pr33{display:flex;flex-direction:column;height:100%;min-height:0}.pr33mvl{position:absolute;inset:0;z-index:5500}.pr33st{isolation:isolate;flex:1;min-height:0;position:relative;overflow:hidden;border-radius:22px;box-shadow:0 0 0 3px rgba(255,236,190,.55);touch-action:none;user-select:none;-webkit-user-select:none}
.pr33 .phead{position:relative}.pr33tl{display:flex;gap:8px;margin-left:auto}.pr33b{display:inline-flex;align-items:center;gap:4px;min-height:46px;padding:0 12px 0 6px;white-space:nowrap}.pr33b i,.pr33go i{width:30px;height:30px;display:block}.pr33b i svg,.pr33go i svg{width:100%;height:100%;display:block}
.pr33go{display:inline-flex;align-items:center;gap:4px;min-height:46px;padding:0 12px 0 6px;margin-left:auto}
@media (max-width:699px),(max-height:499px){.pr33tl{position:absolute;right:8px;top:calc(100% + 8px);z-index:20;margin:0}.pr33b{width:50px;height:50px;padding:0;justify-content:center;border-radius:50%;box-shadow:0 3px 0 rgba(0,0,0,.2),0 0 0 3px #FFE27A}.pr33b span{display:none}.pr33 .pr33b i,.pr33 .pr33b i svg{width:34px;height:34px;flex:none}}
@media (max-width:560px) and (orientation:portrait){.pr33 .phead .gtitle{position:absolute;left:0;right:0;margin:0 auto;text-align:center;pointer-events:none}.pr33go{width:50px;height:50px;padding:0;justify-content:center}.pr33go span{display:none}.pr33go i{width:40px;height:40px}}
.pr33bg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;will-change:transform}
.pr33t{position:absolute;pointer-events:none}.pr33t>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.pr33hl{position:absolute;inset:0;z-index:1;pointer-events:none}.pr33hit{position:absolute;border:0;background:none;padding:0;margin:0;cursor:pointer;pointer-events:auto;min-width:44px;min-height:44px}.pr33t>.pr33b1{z-index:1}.pr33t>.pr33m{z-index:2}.pr33sl{position:absolute;inset:0;z-index:3;pointer-events:none}.pr33t>.pr33f{z-index:4}
.dragon .pr33t::before,.pr33t.hot::before{content:'';position:absolute;inset:-6px;border:4px dashed #FFD84E;border-radius:26px;z-index:0;background:rgba(255,240,170,.25)}.pr33t.hot::before{border-style:solid;background:rgba(255,236,140,.5)}
.pr33p{position:absolute;left:0;top:0;will-change:transform;pointer-events:none;touch-action:none;transition:opacity .45s}.pr33g{position:absolute;left:9%;right:9%;top:9%;bottom:0;border-radius:50%;pointer-events:auto;cursor:grab;touch-action:none}.pr33p.fade .pr33g{pointer-events:none}.pr33p.fade{opacity:0}.pr33p.drag .pr33g{cursor:grabbing}.pr33p.drag{filter:drop-shadow(0 12px 6px rgba(60,40,90,.28))}.prev .pr33g{pointer-events:none}.pr33p.run svg.p8r.p8w .p8p,.pr33p.run svg.p8r.p8w .p8-hn,.pr33p.run svg.p8r.p8w .p8bob{animation-duration:.3s!important}.pr33p.run svg.p8r.p8g-walk4 .p8bob{animation-duration:.15s!important}.pr33p>svg{width:100%;height:100%;display:block;overflow:visible;position:relative;pointer-events:none}
.pr33gs{position:absolute;left:20%;right:20%;top:91%;height:9%;border-radius:50%;background:#3A2A6A;opacity:0}.pr33p.gs .pr33gs{opacity:.16}
.pr33t.t-pit .pr33sl{clip-path:inset(-400% -90% 12% -90%)}.pr33t.t-onsen .pr33sl{clip-path:inset(-300% -200% 5% -200%)}
.pr33fl{animation:pr33fl 4.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0%}@keyframes pr33fl{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
.pr33t .pr33p svg.p8r .p8-tail{animation:none}
.pr33p.bath svg .blink{animation:none!important;transform:scaleY(.14)!important}
.pr33arm{opacity:0}.pr33p.arm .pr33arm{opacity:1}
/* 新模型的寵物前腳畫出來了：舉手的時候前腳收起來，不然會多兩隻 */
.pr33p.arm svg:is(${['kitty','puppy','piggy','fawn','teddy','pupshiba','leopardcat'].map(k=>`[data-p8k="${k}"]`).join(',')}) .p8-sit :is(.p8-legA,.p8-legB){opacity:0}
.pr33t.dig>.pr33f{animation:pr33dig .32s ease-in-out infinite}@keyframes pr33dig{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.pr33t.bump>.pr33f{animation:pr33bmp .4s ease-in-out infinite;transform-origin:50% 100%}@keyframes pr33bmp{0%,100%{transform:rotate(-.6deg)}50%{transform:rotate(.6deg)}}
.pr33tail{position:absolute;pointer-events:auto;cursor:pointer;min-width:44px;min-height:44px}.pr33tail b{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;transform-origin:50% 100%;animation:pr33tl .7s ease-in-out infinite;filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 3px #FFF3B8)}@keyframes pr33tl{0%,100%{transform:rotate(-17deg)}50%{transform:rotate(17deg)}}.pr33tail.big b{animation-duration:.42s}
.pr33tail i{position:absolute;width:16%;height:16%;border-radius:50%;background:radial-gradient(circle,#fff 0 24%,#FFE27A 26% 60%,rgba(255,226,122,0) 64%);animation:pr33tw 1.6s ease-in-out infinite}.pr33tail i:nth-of-type(1){left:-10%;top:24%}.pr33tail i:nth-of-type(2){right:-12%;top:8%;animation-delay:-.55s}.pr33tail i:nth-of-type(3){right:0;top:60%;animation-delay:-1.1s}@keyframes pr33tw{0%,100%{opacity:0}50%{opacity:1}}
.pr33cp{position:absolute;right:10px;top:10px;z-index:6000;background:rgba(255,253,246,.97);border-radius:22px;padding:12px;box-shadow:0 0 0 4px #FFD45E,0 10px 24px rgba(60,40,90,.3);display:flex;flex-direction:column;gap:10px;align-items:center}.pr33cr{display:flex;align-items:center;gap:8px}.pr33cr b{width:3em;color:#5A3E9A;font-size:18px}.pr33cr button{width:54px;height:54px;border-radius:16px;border:4px solid #E4DAF4;padding:0;overflow:hidden;background:#fff;cursor:pointer}.pr33cr button.on{border-color:#FF9F43}.pr33cr button svg{width:100%;height:100%;display:block}.pr33co{min-height:46px}
@media (max-width:699px),(max-height:499px){.pr33cp{right:8px;top:68px;padding:9px;gap:7px}.pr33cr button{width:48px;height:48px}.pr33cr b{font-size:16px;width:2.4em}}
@media (max-height:499px){.pr33cp{right:126px;top:6px}}
.mving .pr33tl{visibility:hidden}@media (max-width:699px) and (orientation:portrait){.mving~.hm32bar{top:112px;bottom:auto}}
.pr33buy{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:6000;display:flex;align-items:center;gap:14px;padding:8px 10px 8px 18px;border-radius:40px;background:rgba(62,46,140,.95);box-shadow:0 0 0 4px #FFE27A,0 10px 24px rgba(40,20,80,.4);max-width:calc(100% - 20px);box-sizing:border-box}.pr33bn{display:grid;grid-template-columns:repeat(10,26px);gap:4px}.pr33bn i{width:26px;height:26px;opacity:.42;display:block}.pr33bn i.on{opacity:1}.pr33bn svg,.pr33by svg{width:100%;height:100%;display:block}.pr33by{display:flex;align-items:center;gap:4px;min-height:56px;white-space:nowrap;font-size:22px}.pr33by i{width:32px;height:32px;display:block}
@media (max-width:699px){.pr33buy{gap:10px;padding:7px 8px 7px 14px}.pr33bn{grid-template-columns:repeat(5,24px);gap:3px 5px}.pr33bn i{width:24px;height:24px}}
@media (max-height:499px){.pr33buy{top:6px;padding:4px 6px 4px 14px}.pr33by{min-height:46px}.pr33bn{grid-template-columns:repeat(10,20px)}.pr33bn i{width:20px;height:20px}}
.pr33buy.nudge{animation:pr33nd .5s ease-in-out}@keyframes pr33nd{0%,100%{transform:translateX(-50%) rotate(0)}30%{transform:translateX(-50%) rotate(-2deg)}70%{transform:translateX(-50%) rotate(2deg)}}
.h29.b33hut .h31yd{display:none}.h33gop{right:8px;display:none!important}.h29.yard.tall .h33gop{display:flex!important}
.lite .pr33fl,.lite .pr33t>.pr33f,.lite .pr33tail *,.lite .pr33buy{animation:none!important}@media (prefers-reduced-motion:reduce){.pr33fl,.pr33t>.pr33f,.pr33tail *,.pr33buy{animation:none!important}}
`;document.head.appendChild(css33);

}catch(e){console.log("n34b5",e);window.__n34b5err=String(e&&e.stack||e)}}).toString()+')()')})();
