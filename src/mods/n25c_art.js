/* ================= 2.5 禮物美術（n25c_art.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 繪製） =================
 * 原始碼：qa/v25/art25/src/art25.js（＋panda_reg.js），由 src/assemble.py 組成 mods/n25c_art.js，不要直接改 mods。
 * window.G25ART[id](size) → 64×64 的 <svg>（每次呼叫漸層 id 都不同；沒有黑色描邊；影子 cy≈60.5；閃光在 <g class="g22fx">）。
 * window.G25TUB[id](x,y,s) → 浴缸裡用的 <g>（跟 m9zr duck(u,x,y,s) 同用法）。window.G25META[id] → 名稱、建議位置。
 * 說明：dev/art25.txt。沒有台詞。 */
(function(G){try{
const A=G.G25ART=G.G25ART||{};const TUB=G.G25TUB=G.G25TUB||{};const META=G.G25META=G.G25META||{};
const N=v=>(+v).toFixed(1);
let UID=0;const uid=p=>'a25'+p+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const lg=(id,a,b,x2=0,y2=1,x1=0,y1=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const lgs=(id,st,x2=0,y2=1,x1=0,y1=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('')}</linearGradient>`;
const rg=(id,a,b,cx=.4,cy=.35,r=.75)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const rgs=(id,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('')}</radialGradient>`;
const star=(cx,cy,R,k=.48,rot=0)=>{let d='';for(let i=0;i<10;i++){const a=(-90+rot+i*36)*Math.PI/180,r=i%2?R*k:R;d+=(i?'L':'M')+N(cx+r*Math.cos(a))+' '+N(cy+r*Math.sin(a))}return d+'Z'};
// 圓角星星（用二次曲線把尖角磨圓）
const rstar=(cx,cy,R,k=.5,rot=0)=>{const P=[];for(let i=0;i<10;i++){const a=(-90+rot+i*36)*Math.PI/180,r=i%2?R*k:R;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}
 const mid=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];let d='';
 for(let i=0;i<10;i++){const p=P[i],a=P[(i+9)%10],b=P[(i+1)%10];const s=mid(p,a,.18),e=mid(p,b,.18);d+=(i?'L':'M')+N(s[0])+' '+N(s[1])+'Q'+N(p[0])+' '+N(p[1])+' '+N(e[0])+' '+N(e[1])}return d+'Z'};
const spark=(x,y,r)=>`M${N(x)} ${N(y-r)} Q${N(x+r*.18)} ${N(y-r*.18)} ${N(x+r)} ${N(y)} Q${N(x+r*.18)} ${N(y+r*.18)} ${N(x)} ${N(y+r)} Q${N(x-r*.18)} ${N(y+r*.18)} ${N(x-r)} ${N(y)} Q${N(x-r*.18)} ${N(y-r*.18)} ${N(x)} ${N(y-r)}Z`;
const heart=(x,y,s)=>`M${N(x)} ${N(y+s*.9)} C${N(x-s*1.3)} ${N(y+s*.1)} ${N(x-s*1.1)} ${N(y-s*.9)} ${N(x)} ${N(y-s*.35)} C${N(x+s*1.1)} ${N(y-s*.9)} ${N(x+s*1.3)} ${N(y+s*.1)} ${N(x)} ${N(y+s*.9)}Z`;
const shadow=(cx=32,rx=22)=>`<ellipse cx="${cx}" cy="60.5" rx="${rx}" ry="2.6" fill="#3A2A5A" opacity=".16"/>`;
const EYE='#3A2A5C';
const eye=(x,y,r=1.9)=>`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(r)}" ry="${N(r*1.18)}" fill="${EYE}"/><circle cx="${N(x+r*.38)}" cy="${N(y-r*.45)}" r="${N(r*.42)}" fill="#fff"/>`;
const blush=(x,y,rx=2.4,ry=1.4)=>`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${rx}" ry="${ry}" fill="#FF8FAB" opacity=".55"/>`;
const smile=(x,y,w=2.6,c=EYE,sw=1.2)=>`<path d="M${N(x-w)} ${N(y)} Q${N(x)} ${N(y+w*.9)} ${N(x+w)} ${N(y)}" stroke="${c}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;
const face=(x,y,s=1)=>eye(x-4.2*s,y,1.8*s)+eye(x+4.2*s,y,1.8*s)+blush(x-7*s,y+3*s,2.2*s,1.3*s)+blush(x+7*s,y+3*s,2.2*s,1.3*s)+smile(x,y+3*s,2.2*s,EYE,1.2*s);
const hiL=(d,w=1.6,o=.75)=>`<path d="${d}" stroke="#fff" stroke-width="${w}" fill="none" opacity="${o}" stroke-linecap="round"/>`;
// 平滑封閉曲線（Catmull-Rom → 三次貝茲）
const smooth=(P,t=.5)=>{const n=P.length;let d='M'+N(P[0][0])+' '+N(P[0][1]);for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];
 const c1=[p1[0]+(p2[0]-p0[0])*t/3,p1[1]+(p2[1]-p0[1])*t/3],c2=[p2[0]-(p3[0]-p1[0])*t/3,p2[1]-(p3[1]-p1[1])*t/3];d+=`C${N(c1[0])} ${N(c1[1])} ${N(c2[0])} ${N(c2[1])} ${N(p2[0])} ${N(p2[1])}`}return d+'Z'};
const wrap=(inner,size,vb='0 0 64 64')=>`<svg viewBox="${vb}"${size?` width="${size}" height="${size}"`:''} aria-hidden="true" class="g25art">${inner}</svg>`;
const FX=(a)=>`<g class="g22fx">${a}</g>`;

const ART={};

/* ---------- 第 5 章 彩虹城堡：彩虹窗邊吊飾 ---------- */
ART.rm25_rainbow=u=>{const C=['#FF8FA3','#FFB36B','#FFE07A','#8FE0A6','#8CC8FF','#B9A2FF'];const cx=32,cy=36;
 const arcs=C.map((c,i)=>{const r=21-i*2.5;return `<path d="M${N(cx-r)} ${cy} A${N(r)} ${N(r)} 0 0 1 ${N(cx+r)} ${cy}" stroke="${c}" stroke-width="2.7" fill="none"/>`}).join('');
 const cloud=(x,y,f)=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-9 4 Q-12 4 -12 0.5 Q-12 -3.5 -8 -3.6 Q-7.6 -8.6 -2.4 -8.4 Q1 -11.6 5 -8.6 Q9.6 -8.8 9.8 -4.2 Q13 -3.4 12.6 0.4 Q12.4 4 9 4Z" fill="url(#${u}c)"/>
  <path d="M-8.4 -1.4 Q-7.8 -4.8 -4.4 -5" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`;
 return `<defs>${lg(u+'c','#FFFFFF','#E3E6FF')}${lgs(u+'g',[[0,'#FFFFFF',.95],[.5,'#E6F4FF',.85],[1,'#FFD6EC',.9]],1,1)}${rgs(u+'h',[[0,'#FFF6C8',.9],[1,'#FFF6C8',0]])}</defs>
 <path d="M32 3.6 V18" stroke="#C9A6F0" stroke-width="1.1"/><circle cx="32" cy="4" r="3.2" fill="#D4F0FF" opacity=".9"/><circle cx="31" cy="3" r="1" fill="#fff"/>
 <circle cx="32" cy="34" r="27" fill="url(#${u}h)" opacity=".5"/>
 ${arcs}<path d="M${cx-19.6} ${cy-1.4} A19.6 19.6 0 0 1 ${cx+2} ${cy-19.4}" stroke="#fff" stroke-width=".9" fill="none" opacity=".75" stroke-linecap="round"/>
 ${cloud(13.4,38,1)}${cloud(50.6,38,-1)}
 ${face(13.2,34.6,.55)}${face(50.8,34.6,.55)}
 <path d="M32 18.6 V40" stroke="#C9A6F0" stroke-width=".9"/><path d="M13 42 V49 M51 42 V49" stroke="#C9A6F0" stroke-width=".9"/>
 <g transform="translate(32 47)"><path d="M0 -6.6 L5.6 -2.4 L3.4 5.6 L0 8 L-3.4 5.6 L-5.6 -2.4Z" fill="url(#${u}g)"/><path d="M0 -6.6 L0 8 M-5.6 -2.4 L5.6 -2.4 M-3.4 5.6 L0 -2.4 L3.4 5.6" stroke="#fff" stroke-width=".7" opacity=".9" fill="none"/><path d="M-4.4 -2 L-2.2 4" stroke="#FFB3D8" stroke-width="1.2" opacity=".8"/><path d="M4.2 -1.6 L2.4 4" stroke="#9FD8FF" stroke-width="1.2" opacity=".8"/></g>
 ${[[13,51.6,'#FFD6EC'],[51,51.6,'#D4ECFF']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="${c}"/><circle cx="${x-.8}" cy="${y-.8}" r=".8" fill="#fff"/>`).join('')}
 ${FX(`<circle cx="7" cy="57" r="1.6" fill="#FF8FA3" opacity=".8"/><circle cx="20" cy="59" r="1.3" fill="#FFE07A"/><circle cx="44" cy="59" r="1.4" fill="#8FE0A6"/><circle cx="57" cy="56" r="1.6" fill="#B9A2FF" opacity=".85"/><path d="${spark(56,12,3.4)}" fill="#FFE27A"/><path d="${spark(8,15,2.4)}" fill="#FFF3C4"/>`)}`};

/* ---------- 第 7 章 雲朵天空城：雲朵小夜燈 ---------- */
ART.rm25_cloudlamp=u=>`<defs>${rgs(u+'g',[[0,'#FFF4C2',.95],[.55,'#FFF4C2',.4],[1,'#FFF4C2',0]])}${rg(u+'c','#FFFFFF','#FFE8B0',.42,.32,.8)}${lg(u+'b','#D7BEFF','#A27CF2')}${lg(u+'t','#FFFFFF','#EBDDFF')}</defs>${shadow(32,20)}
 <circle cx="32" cy="30" r="29" fill="url(#${u}g)"/>
 <path d="M14 42 Q7.4 42 7.6 35 Q8 29 14 29.2 Q14.4 20.6 23 20 Q26 13 33.6 13.4 Q42 13.8 43.6 21.6 Q50.6 21 53 27.6 Q57.6 29 57 35.4 Q56.4 42 50 42Z" fill="url(#${u}c)"/>
 <path d="M12.4 33 Q12.6 29.6 16.4 29.6 M24 22.6 Q26.4 16.6 32.4 16.4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
 ${face(32.4,30.6,1.05)}
 <path d="M47 23.8 Q49.4 23.4 50.6 25.6" stroke="#FFDA80" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".7"/>
 <rect x="18" y="42" width="28" height="4" rx="2" fill="url(#${u}t)"/>
 <path d="M16 57.6 Q16 47 32 46.6 Q48 47 48 57.6 Q48 59 46 59 H18 Q16 59 16 57.6Z" fill="url(#${u}b)"/>
 <path d="M21 50.6 Q32 48 43 50.6" stroke="#fff" stroke-width="1.5" fill="none" opacity=".55" stroke-linecap="round"/>
 <circle cx="32" cy="54" r="2.8" fill="#FFB3D1"/><circle cx="31.2" cy="53.2" r=".9" fill="#fff"/>
 ${FX(`<path d="${rstar(54,11,4.2)}" fill="#FFE27A"/><path d="${rstar(10,16,3)}" fill="#FFF3B0"/><circle cx="58" cy="23" r="1.4" fill="#FFF3B0"/><circle cx="6" cy="26" r="1.2" fill="#FFE27A"/>`)}`;

/* ---------- 第 11 章 小小職人街：小小工具架 ---------- */
ART.rm25_tools=u=>{const holes=[];for(let y=0;y<4;y++)for(let x=0;x<5;x++)holes.push(`<circle cx="${N(15.6+x*8.2)}" cy="${N(19+y*8.6)}" r=".95" fill="#B87A44" opacity=".45"/>`);
 return `<defs>${lg(u+'w','#F7D39C','#E0A866')}${lg(u+'e','#E8B57A','#C98A4C')}${lg(u+'m','#F2F5FB','#B9C3D8',1,1)}${lg(u+'h','#FFE58A','#FFBE3A')}${lg(u+'p','#FF9FC0','#F0709C')}${lg(u+'k','#A8DCFF','#6FB2F0',1,1)}</defs>${shadow(32,25)}
 <rect x="9" y="12" width="46" height="39" rx="5" fill="url(#${u}w)"/><path d="M12 15.6 Q12 14 14 14 H40" stroke="#FFF2D8" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/>${holes.join('')}
 <g transform="rotate(-6 19 30)"><rect x="17.6" y="24" width="3.4" height="22" rx="1.7" fill="url(#${u}p)"/><path d="M18.6 26 V43" stroke="#fff" stroke-width=".9" opacity=".6"/><path d="M11.6 19.4 Q11.6 17.2 13.8 17.2 H25 Q27.6 17.2 27.6 20 V23.2 Q27.6 25.4 25 25.4 H13.8 Q11.6 25.4 11.6 23.2Z" fill="url(#${u}m)"/><path d="M13.6 19 H24" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></g>
 <g transform="rotate(4 32 32)"><path d="M29.6 21 Q28 16.4 30.6 15.4 L31 19.6 H33 L33.4 15.4 Q36 16.4 34.4 21 Q33.4 23 33.4 25 V43.6 Q33.4 46 32 46 Q30.6 46 30.6 43.6 V25 Q30.6 23 29.6 21Z" fill="url(#${u}k)"/><path d="M31.4 26 V42" stroke="#fff" stroke-width=".9" opacity=".7" stroke-linecap="round"/></g>
 <g><rect x="42.4" y="20" width="5.4" height="12" rx="2.7" fill="url(#${u}h)"/><path d="M43.6 22 V29.6" stroke="#fff" stroke-width="1" opacity=".75" stroke-linecap="round"/><rect x="44.3" y="31.6" width="1.6" height="12" fill="url(#${u}m)"/><path d="M44.3 43.6 L45.1 46.4 L45.9 43.6Z" fill="#AEB8D0"/></g>
 <rect x="6" y="50" width="52" height="5.6" rx="2.6" fill="url(#${u}e)"/><path d="M9 51.6 H55" stroke="#FFE2B8" stroke-width="1" opacity=".8" stroke-linecap="round"/>
 <rect x="10" y="55.4" width="3.4" height="4.4" rx="1" fill="#C98A4C"/><rect x="50.6" y="55.4" width="3.4" height="4.4" rx="1" fill="#C98A4C"/>
 <rect x="11" y="46" width="22" height="4" rx="1" fill="#FFE58A"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${N(13+i*2.6)} 46 V${i%2?47.4:48.2}" stroke="#D9A13A" stroke-width=".7"/>`).join('')}
 <circle cx="44" cy="46.6" r="4" fill="#FF9FC0"/><circle cx="44" cy="46.6" r="1.6" fill="#FFE0EC"/><path d="M47.6 48.6 H51.4" stroke="#FFE58A" stroke-width="1.6" stroke-linecap="round"/>
 <path d="M7.6 13 Q8 5.6 16 5.4 Q24 5.6 24.4 13Z" fill="url(#${u}h)"/><rect x="5.6" y="12" width="21" height="2.8" rx="1.4" fill="#FFBE3A"/><path d="M15.6 5.6 V12" stroke="#FFF3B0" stroke-width="1.6"/><path d="M10 10 Q10.6 7.4 13 6.6" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".85"/>
 ${FX(`<path d="${spark(52,7,3.4)}" fill="#FFE27A"/><path d="${spark(37,6.6,2.2)}" fill="#FFF3C4"/>`)}`};

/* ---------- 第 12 章 台灣環島：台灣島掛畫（只畫島的形狀，不畫國旗） ---------- */
// 經緯度（約略海岸線，順時針從北端富貴角開始）
const TW=[[121.54,25.30],[121.70,25.19],[121.80,25.13],[122.00,25.01],[121.90,24.84],[121.84,24.62],[121.80,24.42],[121.66,24.12],[121.60,23.92],[121.52,23.62],[121.42,23.33],[121.30,23.04],[121.17,22.79],[121.00,22.62],[120.90,22.36],[120.88,22.12],[120.84,21.92],[120.74,21.94],[120.70,22.12],[120.60,22.32],[120.46,22.47],[120.31,22.58],[120.24,22.73],[120.15,22.95],[120.08,23.10],[120.10,23.30],[120.14,23.50],[120.18,23.72],[120.28,23.92],[120.36,24.08],[120.48,24.26],[120.62,24.46],[120.76,24.66],[120.90,24.82],[121.02,24.97],[121.18,25.07],[121.38,25.16]];
const twPath=(x0,y0,k)=>{const P=TW.map(([lo,la])=>[x0+(lo-120.9)*k*.915,y0+(23.6-la)*k]);return smooth(P,.45)};
const twPt=(lo,la,x0,y0,k)=>[x0+(lo-120.9)*k*.915,y0+(23.6-la)*k];
ART.rm25_taiwan=u=>{const x0=33,y0=35.2,k=10.2;const P=(lo,la)=>twPt(lo,la,x0,y0,k);
 const band=[[121.62,24.86],[121.40,24.40],[121.18,23.95],[121.02,23.45],[120.90,22.95],[120.84,22.45],[120.80,22.6],[120.86,23.1],[120.94,23.6],[121.08,24.05],[121.28,24.45],[121.50,24.88]].map(([lo,la])=>P(lo,la));
 const hump=(x,y,h,snow)=>{const w=h*1.25;return `<path d="M${N(x-w)} ${N(y+h*.5)} Q${N(x-w*.45)} ${N(y-h*.2)} ${N(x-w*.12)} ${N(y-h*.5)} Q${N(x)} ${N(y-h*.62)} ${N(x+w*.12)} ${N(y-h*.5)} Q${N(x+w*.45)} ${N(y-h*.2)} ${N(x+w)} ${N(y+h*.5)}Z" fill="url(#${u}m)"/>`+(snow?`<path d="M${N(x-w*.3)} ${N(y-h*.22)} Q${N(x-w*.12)} ${N(y-h*.5)} ${N(x)} ${N(y-h*.58)} Q${N(x+w*.12)} ${N(y-h*.5)} ${N(x+w*.3)} ${N(y-h*.22)} Q${N(x+w*.15)} ${N(y-h*.3)} ${N(x)} ${N(y-h*.18)} Q${N(x-w*.15)} ${N(y-h*.3)} ${N(x-w*.3)} ${N(y-h*.22)}Z" fill="#fff"/>`:'')+`<path d="M${N(x-w*.55)} ${N(y+h*.1)} Q${N(x-w*.35)} ${N(y-h*.22)} ${N(x-w*.16)} ${N(y-h*.38)}" stroke="#fff" stroke-width=".8" fill="none" opacity=".55" stroke-linecap="round"/>`};
 const mts=`<path d="${smooth(band,.5)}" fill="#7CCB98" opacity=".75"/>`+hump(...P(121.32,24.42),4.2)+hump(...P(120.97,23.5),6,1)+hump(...P(120.86,22.82),4);
 const [px,py]=P(119.58,23.56),[gx,gy]=P(121.49,22.66),[lx,ly]=P(121.55,22.05);
 return `<defs>${lg(u+'f','#F6CF8E','#D99A55',1,1)}${lg(u+'s','#CFF0FF','#8FD2F7')}${lg(u+'l','#B8F0A8','#6FCF8A',.6,1,.4,0)}${lg(u+'m','#8FD6A0','#4FA97A')}<clipPath id="${u}k"><rect x="11.6" y="14.6" width="40.8" height="41" rx="3"/></clipPath></defs>${shadow(32,20)}
 <path d="M32 3.6 L16 12.6 M32 3.6 L48 12.6" stroke="#C99A6A" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle cx="32" cy="3.6" r="2" fill="#FFB3D1"/>
 <rect x="8" y="11" width="48" height="48.4" rx="5.6" fill="url(#${u}f)"/><path d="M11 14.6 Q11 13.4 12.6 13.4 H44" stroke="#FFE9C4" stroke-width="1.4" fill="none" stroke-linecap="round"/>
 <rect x="11.6" y="14.6" width="40.8" height="41" rx="3" fill="url(#${u}s)"/>
 <g clip-path="url(#${u}k)">
  <circle cx="17.6" cy="20.4" r="3.4" fill="#FFE27A"/><circle cx="16.8" cy="19.6" r="1.1" fill="#fff" opacity=".8"/>
  <path d="M43 20 Q43.4 17.6 45.8 17.8 Q47 16 49 17.2 Q51 17.2 50.8 19.4 Q51.6 21 49.6 21.4 H44.2 Q42.4 21.2 43 20Z" fill="#fff" opacity=".9"/>
  ${[[15,32],[46,45],[18,49],[47,30]].map(([x,y])=>`<path d="M${x-3} ${y} q1.5 -1.4 3 0 t3 0" stroke="#fff" stroke-width="1" fill="none" opacity=".8" stroke-linecap="round"/>`).join('')}
  <g transform="translate(17 41)"><path d="M-4 0 H4 L2.6 2.4 H-2.6Z" fill="#FF9FB8"/><path d="M0 -.4 V-7.4 L3.6 -1.4Z" fill="#fff"/><path d="M-.6 -.4 V-6 L-3 -1.4Z" fill="#FFE27A"/></g>
  <g transform="translate(47.4 38)"><path d="M0 2 Q-1 -1.6 -3.4 -2.6 Q-1.6 -3.2 0 -1.2 Q1.6 -3.2 3.4 -2.6 Q1 -1.6 0 2Z" fill="#7FB0E0"/><path d="M-3 4 q1.5 -1.2 3 0 t3 0" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round"/></g>
 </g>
 <path d="${twPath(x0+.5,y0+.7,k)}" fill="#2F8F7A" opacity=".18"/>
 <path d="${twPath(x0,y0,k)}" fill="url(#${u}l)"/>
 ${mts}
 <path d="M${N(P(121.36,25.05)[0])} ${N(P(121.36,25.05)[1])} Q${N(P(121.0,24.7)[0])} ${N(P(121.0,24.7)[1])} ${N(P(120.6,24.2)[0])} ${N(P(120.6,24.2)[1])}" stroke="#fff" stroke-width="1.1" fill="none" opacity=".6" stroke-linecap="round"/>
 <path d="${heart(P(120.5,23.05)[0],P(120.5,23.05)[1],1.6)}" fill="#FF8FB8"/>
 <ellipse cx="${N(px)}" cy="${N(py)}" rx="1.3" ry="1.8" fill="#7FCF8A"/><circle cx="${N(px-1.8)}" cy="${N(py+2.2)}" r=".8" fill="#7FCF8A"/>
 <circle cx="${N(gx)}" cy="${N(gy)}" r=".9" fill="#7FCF8A"/><ellipse cx="${N(lx)}" cy="${N(ly)}" rx="1.1" ry="1.3" fill="#7FCF8A"/>
 ${FX(`<path d="${spark(55,8,3.2)}" fill="#FFE27A"/><path d="${spark(9,8,2.2)}" fill="#FFF3C4"/>`)}`};

/* ---------- 第 13 章 環遊世界：旅行小皮箱 ---------- */
ART.rm25_suitcase=u=>`<defs>${lg(u+'b','#9FE6D2','#4FBFA6',1,1)}${lg(u+'s','#E2A66A','#B9773E')}${lg(u+'g','#FFE89A','#F2B83A')}${lg(u+'e','#7FD9FF','#4FA8F0',1,1)}</defs>${shadow(32,25)}
 <path d="M24 21 V16.4 Q24 12.6 28 12.6 H36 Q40 12.6 40 16.4 V21" stroke="url(#${u}s)" stroke-width="3.6" fill="none" stroke-linecap="round"/>
 <path d="M38.6 15.4 Q44 15 46.6 19.4" stroke="#C99A6A" stroke-width=".9" fill="none"/><g transform="rotate(16 49 23)"><rect x="45" y="18.6" width="8" height="10" rx="1.6" fill="#FFE27A"/><circle cx="49" cy="21" r="1" fill="#E2A64A"/><path d="M47 24.4 H51 M47 26.4 H50" stroke="#E2A64A" stroke-width=".8" stroke-linecap="round"/></g>
 <rect x="7.6" y="20" width="48.8" height="36.6" rx="6" fill="url(#${u}b)"/>
 <path d="M10.6 25 Q10.6 23 12.6 23 H50" stroke="#D8FFF4" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/>
 <path d="M8 38.4 H56" stroke="#3FA58E" stroke-width="1" opacity=".45"/>
 <rect x="17" y="20" width="4.6" height="36.6" fill="url(#${u}s)"/><rect x="42.4" y="20" width="4.6" height="36.6" fill="url(#${u}s)"/>
 <rect x="16.4" y="36" width="5.8" height="5" rx="1" fill="url(#${u}g)"/><rect x="41.8" y="36" width="5.8" height="5" rx="1" fill="url(#${u}g)"/>
 ${[[9.6,22],[54.4,22],[9.6,54.6],[54.4,54.6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="url(#${u}g)"/>`).join('')}
 <g transform="translate(32 29) rotate(-8)"><circle r="5.4" fill="url(#${u}e)"/><path d="M-3.4 -2.4 Q-1 -4 .6 -2 Q2.4 -1.6 1.6 .6 Q-.6 1.4 -1.6 3 Q-3.6 2 -3.4 -2.4Z M2.6 1.6 Q4 1.2 4.2 2.6 Q3.4 3.6 2.4 3.4Z" fill="#9FE6A6"/><circle cx="-2" cy="-3" r="1" fill="#fff" opacity=".7"/></g>
 <g transform="translate(32 47.4) rotate(6)"><rect x="-6.4" y="-4.2" width="12.8" height="8.4" rx="2" fill="#FFF6E8"/><path d="M-4.4 1 L3.4 -2.6 L4.6 -1.6 L1.6 .4 L2.4 3 L1.4 3.4 L-.4 1.2 L-3 2.4 L-3.8 3.6 L-4.6 3.4 L-4 1.6Z" fill="#FF8FA8"/></g>
 <path d="${rstar(12.6,46,3.8)}" fill="#FFE27A" transform="rotate(-10 12.6 46)"/><path d="${heart(52,30.4,2.6)}" fill="#FFB3D1"/>
 <rect x="12" y="56.4" width="5" height="3.4" rx="1.4" fill="#B9773E"/><rect x="47" y="56.4" width="5" height="3.4" rx="1.4" fill="#B9773E"/>
 ${FX(`<path d="${spark(55,8,3.4)}" fill="#FFE27A"/><path d="${spark(9,12,2.4)}" fill="#FFF3C4"/>`)}`;

/* ---------- 第 14 章 心情花園：心情小花盆 ---------- */
ART.rm25_moodpot=u=>{const fl=(x,y,c,cc,r=4.4,n=6,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})">${Array.from({length:n},(_,i)=>`<ellipse cx="0" cy="${N(-r)}" rx="${N(r*.62)}" ry="${N(r*.9)}" fill="${c}" transform="rotate(${N(i*360/n)})"/>`).join('')}<circle r="${N(r*.62)}" fill="${cc}"/><circle cx="${N(-r*.2)}" cy="${N(-r*.22)}" r="${N(r*.2)}" fill="#fff" opacity=".8"/></g>`;
 return `<defs>${lg(u+'p','#FFC2D6','#F48AAE')}${lg(u+'r','#FFD8E6','#FFAFC8')}${lg(u+'l','#A8EBA0','#5FC47E')}</defs>${shadow(32,18)}
 <path d="M32 40 Q31 30 21 22 M32 40 Q32.6 27 33 16 M32 40 Q34 31 44 24.6" stroke="#5FC47E" stroke-width="1.8" fill="none" stroke-linecap="round"/>
 <path d="M26.6 31 Q20.6 30.6 19.6 25.6 Q25.4 25.4 26.6 31Z" fill="url(#${u}l)"/><path d="M38 31.6 Q44.6 32 46 27 Q39.4 26.6 38 31.6Z" fill="url(#${u}l)"/><path d="M32.4 36 Q27 34 26.6 29.6 Q31.6 30.6 32.4 36Z" fill="url(#${u}l)"/>
 ${fl(20.4,21.4,'#FFE07A','#FFB34D',5,6,10)}${fl(33,15,'#FF9FC4','#FFE07A',5.4,5,0)}${fl(45,23.4,'#9FCBFF','#FFF3B0',4.8,6,-12)}
 <path d="${heart(33,15.6,1.6)}" fill="#FF6F9E" opacity=".75"/>
 <path d="M13.6 40 H50.4 L46.6 57 Q46 59.6 43.4 59.6 H20.6 Q18 59.6 17.4 57Z" fill="url(#${u}p)"/>
 <rect x="11.4" y="37.6" width="41.2" height="6.4" rx="3.2" fill="url(#${u}r)"/><path d="M14.6 39.6 H40" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>
 <path d="M19.6 47 Q20.4 53 22 57" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/>
 ${eye(27.4,49.6,1.9)}${eye(36.6,49.6,1.9)}${blush(23.4,53.2,2.6,1.5)}${blush(40.6,53.2,2.6,1.5)}${smile(32,52.6,2.6)}
 ${FX(`<path d="${spark(54,10,3.4)}" fill="#FFE27A"/><path d="${heart(10,14,2.2)}" fill="#FFB3D1"/><path d="${heart(55.6,36,1.8)}" fill="#FFB3D1"/>`)}`};

/* ---------- 第 15 章 回到天空：星星吊飾 ---------- */
ART.rm25_starmobile=u=>{const S=[[12.6,34,'#FFE27A','#FFB84D',5.4],[22.6,45,'#FFB3D1','#FF7FAE',4.8],[42,44,'#A8D8FF','#6FAEF0',4.8],[51.6,33,'#C9B2FF','#9C7CF0',5.2]];
 return `<defs>${lg(u+'r','#FFE89A','#E8B24A',1,0)}${S.map((s,i)=>rg(u+'s'+i,'#FFFFFF',s[3],.45,.35,.9)).join('')}${rg(u+'m','#FFF8D6','#FFD24D',.4,.35,.9)}</defs>
 <path d="M32 1.6 V9" stroke="#C99A6A" stroke-width="1.1"/><circle cx="32" cy="2.6" r="1.8" fill="#FFB3D1"/>
 ${S.map(([x,y])=>`<path d="M${x} ${y<40?16.6:15.8} V${N(y-4)}" stroke="#C9A6F0" stroke-width=".8"/>`).join('')}<path d="M32 12 V21" stroke="#C9A6F0" stroke-width=".8"/>
 <path d="M8 18 Q32 6 56 18" stroke="url(#${u}r)" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="8" cy="18" r="2" fill="#FFE27A"/><circle cx="56" cy="18" r="2" fill="#FFE27A"/><circle cx="32" cy="11.6" r="2.2" fill="#FFE27A"/>
 ${S.map(([x,y,c,c2,r],i)=>`<g transform="rotate(${[-8,6,-6,8][i]} ${x} ${y})"><path d="${rstar(x,y,r+.6,.5)}" fill="url(#${u}s${i})"/><ellipse cx="${N(x-r*.3)}" cy="${N(y-r*.35)}" rx="${N(r*.26)}" ry="${N(r*.16)}" fill="#fff" opacity=".85" transform="rotate(-30 ${N(x-r*.3)} ${N(y-r*.35)})"/></g>`).join('')}
 <g transform="translate(32 33)"><path d="M3.4 -10.4 A11 11 0 1 0 8.6 6.4 A8.6 8.6 0 1 1 3.4 -10.4Z" fill="url(#${u}m)"/>${eye(-2.8,-.4,1.5)}${blush(-5.6,2.4,1.8,1.1)}<path d="M-4.6 3.6 Q-2.6 5.4 -.6 3.8" stroke="${EYE}" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M-6.8 -6 Q-5 -8.4 -2 -9.2" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".85"/></g>
 <path d="M32 44.4 V50.6" stroke="#C9A6F0" stroke-width=".8"/><path d="${heart(32,53,2.6)}" fill="#FF9FC4"/>
 ${FX(`<path d="${spark(6,48,2.6)}" fill="#FFF3C4"/><path d="${spark(58,50,3)}" fill="#FFE27A"/><circle cx="16" cy="56" r="1.2" fill="#FFE27A"/><circle cx="48" cy="57" r="1.1" fill="#C9B2FF"/>`)}`};

/* ---------- 第 16 章 時光恐龍谷：恐龍噴水玩具（浴缸） ---------- */
// 原點在身體中間；水面線約 y=+10；s=1 時寬約 64（跟 m9zr 的浴缸小鴨同大小）
const dinoG=(u,spray=true,wave=true)=>`<defs>${lg(u+'d','#B8F2A8','#5FCB86',.3,1)}${lg(u+'b','#E8FFD8','#BDF0B0')}${lg(u+'k','#FFD38A','#FFA35A')}</defs>
 ${spray?`<g class="g25spray"><path d="M14 -24 Q16 -36 26 -34" stroke="#9FD8FF" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M14 -24 Q10 -38 1 -34" stroke="#9FD8FF" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M14 -24 V-38" stroke="#BFE6FF" stroke-width="2.6" stroke-linecap="round"/>${[[27,-31.6,2.2],[0,-31,2],[14,-40.6,2.2],[30,-26,1.5],[-3,-26,1.4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#BFE6FF"/><circle cx="${N(x-r*.3)}" cy="${N(y-r*.3)}" r="${N(r*.35)}" fill="#fff"/>`).join('')}</g>`:''}
 ${[[-17,-9.6,4.4],[-9,-13.4,5],[-.6,-14.6,5]].map(([x,y,r])=>`<path d="M${N(x-r)} ${N(y+r*.9)} Q${N(x-r*.2)} ${N(y-r*1.1)} ${N(x)} ${N(y-r*.9)} Q${N(x+r*.4)} ${N(y-r*.5)} ${N(x+r)} ${N(y+r*.9)}Z" fill="url(#${u}k)"/>`).join('')}
 <path d="M-30 6 Q-34 1 -30 -2 Q-26 -3 -22 -2 Q-18 -12 -4 -11.6 Q4 -11.4 6 -14 Q6 -26 16 -26.6 Q28 -27 29 -16 Q30 -9 24 -6 Q20 -4 20 2 Q20 12 2 12 H-20 Q-28 12 -30 6Z" fill="url(#${u}d)"/>
 <path d="M-8 1 Q2 10 14 2 Q8 -2 -8 1Z" fill="url(#${u}b)"/>
 <ellipse cx="22" cy="-15.4" rx="2.2" ry="2.6" fill="${EYE}"/><circle cx="22.9" cy="-16.4" r=".9" fill="#fff"/>${blush(24.6,-10.4,2.6,1.5)}
 <path d="M26 -9.6 Q27.6 -8 29 -9.4" stroke="#2F7A4E" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="27.6" cy="-19" r=".7" fill="#2F7A4E" opacity=".6"/>
 <path d="M10 -22 Q13 -25.6 18 -25" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/><path d="M-20 -3.6 Q-14 -8 -6 -8.4" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
 ${[[-14,-1,1.6],[-6,-4.4,1.3],[6,-6,1.4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4FB57A" opacity=".45"/>`).join('')}
 ${wave?`<path d="M-26 9 Q-14 14 0 12 Q14 14 22 8" stroke="#8FD0FF" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>`:''}`;
ART.bt25_dino=u=>`${shadow(32,22)}<path d="M5 52 Q18 46 32 52 Q46 58 59 52" stroke="#8FD0FF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><g transform="translate(30 41) scale(.88)">${dinoG(u)}</g>${FX(`<path d="${spark(55,14,3.2)}" fill="#FFE27A"/><circle cx="7" cy="20" r="1.8" fill="#FFB3D1"/>`)}`;
TUB.bt25_dino=(x=0,y=0,s=1)=>`<g class="g25tub" transform="translate(${x} ${y}) scale(${s})">${dinoG(uid('td'),true,false)}</g>`;

/* ---------- 第 17 章 交通小城市：小船玩具（浴缸） ---------- */
const boatG=(u,wave=true)=>`<defs>${lg(u+'h','#FF9FB4','#F26A8A')}${lg(u+'s','#FFFFFF','#E4EEFF',1,0)}${lg(u+'y','#FFF0A0','#FFCB3A',1,0)}</defs>
 <path d="M2 -32 V4" stroke="#D9A160" stroke-width="2.2" stroke-linecap="round"/><path d="M3 -31 L12 -28.6 L3 -26Z" fill="#8CC8FF"/><path d="${rstar(6.4,-28.6,1.6)}" fill="#fff"/>
 <path d="M4.6 -25 Q18 -12 23 0 H4.6Z" fill="url(#${u}s)"/><path d="M4.6 -16.6 Q11 -11 14.6 -6 L17.6 -1.6 Q11 -9 4.6 -12.6Z" fill="#FFB3D1" opacity=".8"/>
 <path d="M-.6 -21 Q-12 -8 -16.4 1 H-.6Z" fill="url(#${u}y)"/><path d="M-3.6 -15 Q-9 -8 -11 -2" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
 <path d="M-28 2 H30 Q29 14 18 15.6 H-16 Q-26 14 -28 2Z" fill="url(#${u}h)"/><rect x="-29.6" y="0" width="61" height="4.6" rx="2.3" fill="#FFF2F6"/><path d="M-24 7.6 Q-20 13.4 -12 14" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".6"/>
 ${eye(-5,8.4,1.6)}${eye(5,8.4,1.6)}${blush(-9,11,2,1.2)}${blush(9,11,2,1.2)}${smile(0,10.4,2)}
 <circle cx="18" cy="8.6" r="2.6" fill="#BFE6FF"/><circle cx="17.4" cy="8" r=".9" fill="#fff"/><circle cx="-18" cy="8.6" r="2.6" fill="#BFE6FF"/><circle cx="-18.6" cy="8" r=".9" fill="#fff"/>
 ${wave?`<path d="M-34 15 Q-24 11 -16 15 Q-6 19 4 15 Q14 11 24 15 Q30 17 34 15" stroke="#8FD0FF" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>`:''}`;
ART.bt25_boat=u=>`${shadow(32,24)}<path d="M4 54 Q18 48 32 54 Q46 60 60 54" stroke="#8FD0FF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><g transform="translate(31 39) scale(.86)">${boatG(u)}</g>${FX(`<path d="${spark(54,12,3.2)}" fill="#FFE27A"/><circle cx="9" cy="17" r="1.8" fill="#BFE6FF"/><circle cx="12" cy="26" r="1.2" fill="#BFE6FF"/>`)}`;
TUB.bt25_boat=(x=0,y=0,s=1)=>`<g class="g25tub" transform="translate(${x} ${y}) scale(${s})">${boatG(uid('tb'),false)}</g>`;

/* ---------- 第 48 章大獎：泳池小鴨水晶球 ---------- */
ART.rm25_pool48=u=>`<defs>${lg(u+'k','#F4FBFF','#CDEBFF')}${lg(u+'w','#8EDBFF','#3FA8E8')}${lg(u+'b','#D7BEFF','#9A72EE')}${lg(u+'r','#FFB3CF','#FF6F96')}${rg(u+'d','#FFF4B0','#FFCF3A')}<clipPath id="${u}c"><circle cx="32" cy="29" r="20.6"/></clipPath></defs>${shadow(32,20)}
 <circle cx="32" cy="29" r="22" fill="#E9F7FF" opacity=".7"/>
 <g clip-path="url(#${u}c)"><rect x="8" y="6" width="48" height="48" fill="url(#${u}k)"/>
  <path d="M15 19 Q15.6 17 17.6 17.4 Q18.6 15.6 20.6 16.6 Q22.4 16.6 22.2 18.6 Q22.8 20 21 20.2 H16.4 Q14.6 20 15 19Z" fill="#fff"/>
  <rect x="8" y="30" width="48" height="5" fill="#E8F4FF"/>${[0,1,2,3,4,5].map(i=>`<path d="M${11+i*8} 30 V35" stroke="#C4DEF4" stroke-width=".8"/>`).join('')}
  <rect x="8" y="35" width="48" height="20" fill="url(#${u}w)"/>
  ${[[14,40],[30,44],[44,40],[20,49],[40,50]].map(([x,y])=>`<path d="M${x-3} ${y} q1.5 -1.2 3 0 t3 0" stroke="#fff" stroke-width=".9" fill="none" opacity=".75" stroke-linecap="round"/>`).join('')}
  <g stroke="#E8EEF8" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M44 42 V26 Q44 23.4 46.6 23.4"/><path d="M49 42 V26 Q49 23.4 51.6 23.4"/><path d="M44 30 H49 M44 34.4 H49 M44 38.6 H49"/></g>
  <ellipse cx="27" cy="38.4" rx="9.4" ry="4.4" fill="url(#${u}r)"/><ellipse cx="27" cy="37.8" rx="4.4" ry="1.8" fill="#7FCBF5"/>${[[-1],[1]].map(([s])=>`<path d="M${27+s*4.6} 35.2 Q${27+s*8.4} 35.4 ${27+s*9} 38 Q${27+s*7.6} 40.6 ${27+s*5} 41.6 Q${27+s*6.4} 38.6 ${27+s*4.6} 35.2Z" fill="#fff" opacity=".92"/>`).join('')}
  <path d="M19.4 35.6 Q19 30.6 23.4 30.6 Q26.6 31.4 30 31 Q29.6 25.6 33.4 24.6 Q37.8 24 38.4 28.4 Q38.6 31.4 36 32.6 Q37 35 34 36.4 Q26 38 19.4 35.6Z" fill="url(#${u}d)"/>
  <path d="M38 27.6 Q41.6 27.4 41.6 29 Q40.4 30.4 37.6 29.6Z" fill="#FF9A3C"/><circle cx="35.2" cy="27.6" r="1.1" fill="${EYE}"/><circle cx="35.6" cy="27.2" r=".4" fill="#fff"/>${blush(36.4,30.4,1.3,.8)}
  <path d="M24 33.4 Q27.6 35.6 31 33.4" stroke="#F2B21A" stroke-width="1" fill="none" stroke-linecap="round"/>
  ${[[17,30,1.4],[14,25,1],[52,44,1.2],[22,46,1]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".8"/>`).join('')}
 </g>
 <path d="M16.6 17 Q21 10.6 28.6 9" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="14.6" cy="22" r="1.3" fill="#fff" opacity=".85"/><path d="M47 40 Q49.6 36 50.4 31" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".5"/>
 <path d="M15 49 Q32 52.6 49 49 L51.4 57 Q51.8 59.6 49 59.6 H15 Q12.2 59.6 12.6 57Z" fill="url(#${u}b)"/><path d="M16 51.6 Q32 54.4 48 51.6" stroke="#fff" stroke-width="1.2" fill="none" opacity=".55" stroke-linecap="round"/>
 <path d="${rstar(32,55.6,2.6)}" fill="#FFE27A"/>
 ${FX(`<path d="${spark(55,9,3.4)}" fill="#FFE27A"/><path d="${spark(9,12,2.4)}" fill="#FFF3C4"/><circle cx="56" cy="24" r="1.4" fill="#BFE6FF"/>`)}`;

/* ---------- 明信片盒（n＝盒裡張數；0＝蓋著） ---------- */
const card=(x,y,rot,c,u)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-9" y="-6.4" width="18" height="12.8" rx="1.4" fill="#FFFDF6"/><rect x="-7.6" y="-5" width="8.4" height="10" rx="1" fill="${c}"/><path d="M-7 3.4 Q-4.6 .6 -2.4 2.4 Q-1 1 .2 3.4 V4 H-7Z" fill="#fff" opacity=".7"/><circle cx="-5" cy="-2.6" r="1.3" fill="#FFF3B0"/>
 <rect x="3.4" y="-5" width="4.2" height="4.6" rx=".6" fill="#FFB3D1"/><path d="M2.4 1.4 H7.6 M2.4 3.4 H6.6" stroke="#C9B6E6" stroke-width=".8" stroke-linecap="round"/></g>`;
ART.pc25_box=(u,n=3)=>{n=Math.max(0,+n||0);const open=n>0;const cs=[['#9FD8FF',-12,23.4,26.6],['#FFD38A',4,32.6,24.4],['#B8F0A8',14,41.4,27]].slice(0,n>=3?3:n);
 return `<defs>${lg(u+'b','#D9C4FF','#A788F0')}${lg(u+'l','#FFC2D8','#F48AB0')}${lg(u+'i','#8C6CD8','#B89CF6')}${lg(u+'r','#FFE89A','#F2B83A')}</defs>${shadow(32,25)}
 ${open?`<path d="M9 31 L13 14.4 Q13.6 12.6 15.4 12.6 H48.6 Q50.4 12.6 51 14.4 L55 31Z" fill="url(#${u}l)" opacity=".95"/><path d="M15.4 15.6 H46" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>
  <path d="M9 31 H55 V35 H9Z" fill="url(#${u}i)"/>${cs.map(([c,r,x,y])=>card(x,y,r,c,u)).join('')}`:''}
 <path d="M8 31 H56 V54 Q56 58.6 51.4 58.6 H12.6 Q8 58.6 8 54Z" fill="url(#${u}b)"/>
 <path d="M11 35 Q11 52 13 55" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".5"/>
 ${[[16,40],[48,50],[17,52],[46,38]].map(([x,y])=>`<path d="${heart(x,y,1.6)}" fill="#fff" opacity=".45"/>`).join('')}
 ${open?'':`<path d="M6 25.6 Q6 23.6 8 23.6 H56 Q58 23.6 58 25.6 V31.6 Q58 33 56.6 33 H7.4 Q6 33 6 31.6Z" fill="url(#${u}l)"/><path d="M9 26.6 H48" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>`}
 <rect x="28.4" y="${open?31:23.6}" width="7.2" height="${open?27.6:35}" fill="url(#${u}r)" opacity=".95"/>
 <g transform="translate(32 45)"><rect x="-9" y="-6" width="18" height="12" rx="2" fill="#FFFDF6"/><path d="M-9 -5 L0 1.4 L9 -5" stroke="#F48AB0" stroke-width="1.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${heart(0,2.6,1.6)}" fill="#FF8FB8"/></g>
 ${open?'':`<g transform="translate(32 22.6)"><path d="M0 1 Q-7 -6 -8.6 -1.4 Q-8.4 2.6 0 1Z M0 1 Q7 -6 8.6 -1.4 Q8.4 2.6 0 1Z" fill="url(#${u}r)"/><circle cy="1" r="2.2" fill="#FFD24D"/></g>`}
 ${FX(`<path d="${spark(56,10,3.2)}" fill="#FFE27A"/><path d="${spark(8,16,2.2)}" fill="#FFF3C4"/>`)}`};

/* ---------- 門框（遊樂園「我的家」卡：back → 客人 → front，viewBox 0 0 60 80） ---------- */
// 門洞：x 12～48、y 10～76（拱形頂在 y≈10）
const arch=(x1,x2,yT,yB)=>{const r=(x2-x1)/2;return `M${x1} ${yB} V${yT+r} A${r} ${r} 0 0 1 ${x2} ${yT+r} V${yB}Z`};
const doorBack=u=>`<defs>${lg(u+'in','#FFF1CC','#FFD796')}${rgs(u+'lt',[[0,'#FFFBE8',.95],[1,'#FFFBE8',0]])}${lg(u+'fl','#E6B07A','#C98A52')}</defs>
 <path d="${arch(12,48,10,76)}" fill="url(#${u}in)"/><ellipse cx="30" cy="30" rx="16" ry="18" fill="url(#${u}lt)"/>
 <path d="M12 64 H48 V76 H12Z" fill="url(#${u}fl)"/><path d="M12 64 H48" stroke="#F6D2A6" stroke-width="1"/>
 <rect x="16" y="40" width="8" height="12" rx="1.4" fill="#FFE3B0" opacity=".8"/><path d="M38 28 h5 v8 h-5Z" fill="#FFC9DC" opacity=".6"/>`;
const doorFront=u=>`<defs>${lg(u+'fr','#FFFFFF','#EADFF8',1,0)}${lg(u+'dr','#C9875A','#9A5A34',1,0)}${lg(u+'st','#E6E0F0','#C4BAD8')}</defs>
 <path d="M6 78 V28 A24 24 0 0 1 54 28 V78 H48 V28 A18 18 0 0 0 12 28 V78Z" fill="url(#${u}fr)"/>
 <path d="M8.6 74 V28.6 Q9.6 9 28 6.8" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 <path d="M12 28 A18 18 0 0 1 16 16.6" stroke="#D8C8EE" stroke-width="1.2" fill="none"/>
 <path d="M12 76 V27 Q12 16 18 12.6 L4.6 18 Q2.6 19 2.6 22 V79.4 Z" fill="url(#${u}dr)"/>
 <path d="M5.4 24 Q7 20 10 18.4" stroke="#E2A97A" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".8"/>
 <path d="${heart(7.4,34,2.4)}" fill="#FF9FC4"/><circle cx="9.4" cy="50" r="1.6" fill="#FFD24D"/>
 <path d="M4 62 L11 60 M4 70 L11 68.6" stroke="#B9774A" stroke-width=".9" opacity=".6"/>
 <path d="M3 76 H57 Q58 80 56 80 H4 Q2 80 3 76Z" fill="url(#${u}st)"/>
 <g transform="translate(30 3.6)"><path d="${heart(0,0,2.8)}" fill="#FF8FB8"/></g>`;
ART.door25_back=u=>doorBack(u);
ART.door25_front=u=>doorFront(u);
ART.door25=u=>doorBack(u+'b')+`<g transform="translate(40 52)"><circle r="9" fill="#9FE6A6"/>${face(0,0,.9)}</g>`+doorFront(u+'f');

/* ---------- 答案卡 🐼 熊貓（照 animal() 的 100×100 頭像畫法，跟排隊題的兔子、小熊同大小） ---------- */
const pandaInner=u=>`<defs>${rg(u+'h','#FFFFFF','#E9E6F4',.45,.38,.8)}${lg(u+'k','#5C5676','#3E3A52')}</defs>
 <circle cx="27" cy="33" r="12.4" fill="url(#${u}k)"/><circle cx="73" cy="33" r="12.4" fill="url(#${u}k)"/><circle cx="27" cy="33" r="5.6" fill="#7A7494" opacity=".6"/><circle cx="73" cy="33" r="5.6" fill="#7A7494" opacity=".6"/>
 <circle cx="50" cy="60" r="31" fill="url(#${u}h)"/>
 <ellipse cx="37.6" cy="56" rx="8.4" ry="10.4" fill="url(#${u}k)" transform="rotate(28 37.6 56)"/><ellipse cx="62.4" cy="56" rx="8.4" ry="10.4" fill="url(#${u}k)" transform="rotate(-28 62.4 56)"/>
 <g class="blink" style="transform-origin:50px 55px"><circle cx="39" cy="55" r="4.6" fill="#fff"/><circle cx="61" cy="55" r="4.6" fill="#fff"/><ellipse cx="39.6" cy="55.6" rx="3.2" ry="3.8" fill="${EYE}"/><ellipse cx="60.4" cy="55.6" rx="3.2" ry="3.8" fill="${EYE}"/><circle cx="40.8" cy="54" r="1.3" fill="#fff"/><circle cx="61.6" cy="54" r="1.3" fill="#fff"/></g>
 <ellipse cx="30" cy="68" rx="5" ry="3.2" fill="#FF8FAB" opacity=".6"/><ellipse cx="70" cy="68" rx="5" ry="3.2" fill="#FF8FAB" opacity=".6"/>
 <ellipse cx="50" cy="73" rx="10" ry="7" fill="#F6F3FB"/><ellipse cx="50" cy="68.6" rx="4.4" ry="3" fill="#3E3A52"/><ellipse cx="49" cy="67.8" rx="1.4" ry=".8" fill="#fff" opacity=".7"/>
 <path d="M46 74 Q50 77.6 54 74" fill="none" stroke="#3E3A52" stroke-width="2" stroke-linecap="round"/>
 <path d="M30 41 Q37 32.6 48 31.6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`;
A.ans_panda=function(size){return wrap(pandaInner(uid('pd')),size,'0 0 100 100')};
G.__panda25=function(){return wrap(pandaInner(uid('pd')),0,'0 0 100 100')};

/* ---------- 掛上 window.G25ART ---------- */
const NAME={rm25_rainbow:'彩虹窗邊吊飾',rm25_cloudlamp:'雲朵小夜燈',rm25_tools:'小小工具架',rm25_taiwan:'台灣島掛畫',rm25_suitcase:'旅行小皮箱',rm25_moodpot:'心情小花盆',rm25_starmobile:'星星吊飾',
 bt25_dino:'恐龍噴水玩具',bt25_boat:'小船玩具',rm25_pool48:'泳池小鴨水晶球',pc25_box:'明信片盒',door25:'門框',door25_back:'門框（門裡面）',door25_front:'門框（門框和門板）',ans_panda:'熊貓（答案卡）'};
const PLACE={rm25_rainbow:'hang',rm25_cloudlamp:'shelf',rm25_tools:'shelf',rm25_taiwan:'wall',rm25_suitcase:'shelf',rm25_moodpot:'shelf',rm25_starmobile:'hang',bt25_dino:'tub',bt25_boat:'tub',rm25_pool48:'shelf',pc25_box:'shelf',door25:'park',door25_back:'park',door25_front:'park',ans_panda:'icon'};
const KIND={bt25_dino:'bath',bt25_boat:'bath'};
Object.keys(ART).forEach(id=>{
 const vb=id.indexOf('door25')===0?'0 0 60 80':'0 0 64 64';
 A[id]=function(size,n){return wrap(ART[id](uid(id.slice(0,2)+id.slice(-3)),n),size,vb)};
 META[id]={name:NAME[id]||id,kind:KIND[id]||(id.indexOf('rm25')===0?'room':''),place:PLACE[id]||'',vb};
});
META.ans_panda={name:NAME.ans_panda,kind:'',place:'icon',vb:'0 0 100 100'};
}catch(e){try{console.log('n25c_art',e)}catch(_){}}})(window);

/* 答案卡 🐼：登記進 ICONART（照 m9zu 的做法：getter，每次讀都是新的漸層 id；已經有人登記就不蓋掉；之後別人再指定，用別人的） */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof ICONART==='undefined'||typeof window.__panda25!=='function')return;
const k='🐼';const own=Object.getOwnPropertyDescriptor(ICONART,k);
if(own){window.__art25reg={panda:'kept'};return}
let ov=null;Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return ov!=null?ov:window.__panda25()}catch(e){return ov||''}},set(v){ov=v}});
window.__art25reg={panda:'added'};
}catch(e){console.log('n25c_art panda',e)}}).toString()+')()')})();
