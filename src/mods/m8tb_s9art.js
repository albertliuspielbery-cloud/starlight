/* ================= m8tb_s9art 第九季「星光地球探險」第五十一～五十五章 美術 —— 2026-11-28 星光工作室 Starlight Studio =================
 * 著作權與 IP：本檔所有場景、角色（機器人嘀嘀全身版、小水滴滴滴、大樹爺爺、駱駝爺爺、小駱駝……）、星光熱氣球、衣服、物品、圖樣都是星光工作室原創，
 * 著作權與 IP 屬於星光工作室 Starlight Studio。不用任何有版權的角色、品牌；不畫國旗（台灣畫成島的形狀）；地圖上沒有字。
 * 世界地圖、地球的陸地輪廓取自 Natural Earth（public domain，公有領域）經 qa/globe/geo.json 再簡化（qa/v24/s9art/tools/geo9.py）。
 * 結構照第八季 m8sb_s8art.js（把 46 換成 51）；介面說明 dev/art9_api.md：
 *   BG51.xxx(W,H)     場景（回傳 SVG 內容字串，不含 <svg> 外框；左右各多畫 400 給寬螢幕；沒有文字；H>W 直放時重新排版；上方中間留給題目卡、右下留給主角、中間留給答案卡）
 *   BG51_CH／BG51_STORY／BG51_OPEN／BG51_FIN＝fin55
 *   OBJ51[k]           題目物件 64×64；install51() 登記成 ICONART['i:s51'+k]，章節圓章 i:s51c51～i:s51c55、大地圖第十一段 i:s51arc
 *   CH51[k].f(e)       新朋友 100×100 全身（腳 y≈94、影子 y=96）；e＝happy／talk
 *   PET51.camel9(a)    寵物小駱駝 120×120；CAMEL9(e,a) 表情版；PET51.pose(act)；CAMEL9STAND() 朋友版
 *   S51                熱氣球 BALLOON、世界地圖 worldMap／地球 globe、衣服 explorer9／coat9、房間 globe9／cal9、徽章、獎狀、遊樂園禮物圖、hook()
 * 動畫只用遊戲現有的 rd4tw／rd4dr／rd4bob／rd4sw／blink（地球儀表面另加 s51spin）；角色沒有整體放大縮小。
 * 開關：S51.LIVE；設 window.S9ART=false 可以整個換回暫代圖。 */
(function(G){'use strict';
const S51=G.S51={ver:'2026-11-28',LIVE:true};
const n=v=>(+v).toFixed(1);
// 遊戲裡的變數（DRESS、BFIT、princess……）在主程式的閉包裡，模組要用 window.__ev 拿
const EV=k=>{try{return typeof G.__ev==='function'?G.__ev(k):undefined}catch(e){return undefined}};
const rng=seed=>{let x=seed;return()=>{x=(x*9301+49297)%233280;return x/233280}};
const A=(c,dl,du,ex)=>` class="${c}" style="animation-delay:${dl}s${du?`;animation-duration:${du}s`:''}${ex?';'+ex:''}"`;
const T=(x,y,s,c,extra='')=>`<g transform="translate(${n(x)} ${n(y)}) scale(${(+s).toFixed(3)})"${extra}>${c}</g>`;
let U=0;const uid=p=>'s51'+p+(++U)+Math.random().toString(36).slice(2,5);
const stops=st=>st.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('');
const lg=(id,st,x2=0,y2=1,x1=0,y1=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`;
const rg=(id,st,cx=.5,cy=.5,r=.5,fx,fy)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx!=null?` fx="${fx}" fy="${fy}"`:''}>${stops(st)}</radialGradient>`;
const gl=(i,a,b,x2=0,y2=1)=>lg(i,[[0,a],[1,b]],x2,y2);
const star5=(cx,cy,R,r=R*.46)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,rr=i%2?r:R;d+=(i?'L':'M')+n(cx+rr*Math.cos(a))+' '+n(cy+rr*Math.sin(a))}return d+'Z'};
const spark=(cx,cy,r)=>`M${n(cx)} ${n(cy-r)}Q${n(cx+r*.16)} ${n(cy-r*.16)} ${n(cx+r)} ${n(cy)}Q${n(cx+r*.16)} ${n(cy+r*.16)} ${n(cx)} ${n(cy+r)}Q${n(cx-r*.16)} ${n(cy+r*.16)} ${n(cx-r)} ${n(cy)}Q${n(cx-r*.16)} ${n(cy-r*.16)} ${n(cx)} ${n(cy-r)}Z`;
const heartP=(cx,cy,s)=>`M${n(cx)} ${n(cy+s*.9)}C${n(cx-s*1.3)} ${n(cy+s*.1)} ${n(cx-s*.9)} ${n(cy-s*.9)} ${n(cx)} ${n(cy-s*.35)}C${n(cx+s*.9)} ${n(cy-s*.9)} ${n(cx+s*1.3)} ${n(cy+s*.1)} ${n(cx)} ${n(cy+s*.9)}Z`;
const mixc=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const P=p(a),Q=p(b);return '#'+P.map((v,i)=>Math.round(v+(Q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const sc=(W,H)=>{const P=H>W;return {P,s:P?Math.min(W/330,H/640):Math.min(W/800,H/450)}};
const shd=(cx,cy,rx,ry,op=.16,c='#2A2050')=>`<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}" opacity="${op}"/>`;
const R=(x,y,w,h,f,rx=0,ex='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx?` rx="${n(rx)}"`:''} fill="${f}"${ex}/>`;
const cloud=(x,y,s,c='#FFFFFF',op=1)=>T(x,y,s,`<path d="M-60 0 Q-62 -22 -38 -24 Q-30 -46 -6 -40 Q8 -58 30 -42 Q56 -46 56 -22 Q76 -18 70 0Z" fill="${c}" opacity="${op}"/><path d="M-52 -4 Q-20 2 60 -4" stroke="#DCE6F4" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>`);
// 第七季的城市配色（虛構，不是任何真實捷運或場館）：薄荷綠、珊瑚粉、星星金、淡紫
const C7={mint:'#4FC4AE',mintL:'#BFEFE3',coral:'#FF8A80',coralD:'#E2635C',gold:'#FFCB4D',lav:'#A99BE8',sky:'#7EC6F0',ink:'#3A3150'};
// 第八季的安全小隊配色（虛構）：消防紅、警察藍、泳池藍綠、草地綠、星星金
const C8={red:'#F0604A',redD:'#C8432F',redL:'#FF9A80',blue:'#4A72C8',blueD:'#2E4E9A',blueL:'#9EC0F2',aqua:'#4CC8E0',aquaL:'#BFF0F8',green:'#6CC46A',greenD:'#4A9A4A',gold:'#FFCB4D',goldD:'#E0A030',neon:'#D8F04A',neonD:'#B8D02A',mint:'#4FC4AE',coral:'#FF8A80',lav:'#A99BE8',sky:'#7EC6F0',ink:'#3A3150',exit:'#3CC07A'};
const BOYH=()=>{try{return G.HERO==='prince'}catch(e){return false}};
// 亮晶晶的大眼睛（眨眼用 class="blink"）
const eye=(x,y,rx,ry=rx*1.18,c='#2A1E36')=>{const g=uid('ey');return `<defs>${rg(g,[[0,mixc(c,'#7A6AA8',.55)],[.7,c],[1,c]],.5,.75,.6)}</defs><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="url(#${g})"/><ellipse cx="${n(x+rx*.3)}" cy="${n(y-ry*.38)}" rx="${n(rx*.42)}" ry="${n(ry*.36)}" fill="#FFFFFF"/><circle cx="${n(x-rx*.34)}" cy="${n(y+ry*.4)}" r="${n(rx*.17)}" fill="#FFFFFF" opacity=".85"/>`};
const eyes2=(x1,x2,y,rx,ry,c)=>`<g class="blink" style="transform-origin:${n((x1+x2)/2)}px ${n(y)}px">${eye(x1,y,rx,ry,c)}${eye(x2,y,rx,ry,c)}</g>`;
const cheek=(x,y,r=3.4,c='#FF9FB0',op=.55)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r*.66)}" fill="${c}" opacity="${op}"/>`;
const smile=(x,y,w=4,h=3,c='#5A2A3A',sw=1.6)=>`<path d="M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h)} ${n(x+w)} ${n(y)}" stroke="${c}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;
const openSmile=(x,y,w=4.4,h=4.4,c='#5A2A3A')=>`<path d="M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h*1.5)} ${n(x+w)} ${n(y)}Z" fill="${c}"/><path d="M${n(x-w*.5)} ${n(y+h*.7)} Q${n(x)} ${n(y+h*1.1)} ${n(x+w*.5)} ${n(y+h*.7)}" stroke="#FF8FA0" stroke-width="${n(h*.5)}" stroke-linecap="round" fill="none"/>`;
// 通用身體（梨形，光從左上來）：o.c 毛色、o.c2 暗面、o.belly、o.hand、o.feet、o.pose（手的位置，同 m99zzzy 的 ARM）、o.coat 衣服色、o.outfit／prop／front／back／tail／head／hat
const ARM7={down:[[32,79],[68,79]],wave:[[32,79],[73,44]],hold:[[44,72],[56,72]],side:[[32,79],[72,70]],up:[[27,48],[73,48]],sideL:[[28,70],[68,79]],stop:[[32,79],[74,50]],hip:[[34,72],[72,70]]};
function body7(o){const g=uid('b7');const c=o.coat||o.c,c2=o.coat2||o.c2;const [L,Rr]=ARM7[o.pose||'down'];
 let s=`<defs>${rg(g+'b',[[0,mixc(c,'#FFFFFF',.35)],[.55,c],[1,c2]],.38,.3,.75)}${lg(g+'l',[[0,c],[1,c2]])}</defs>${shd(50,96,o.sh||22,3.4)}`;
 if(o.back)s+=o.back;if(o.tail)s+=o.tail;
 // 腳
 s+=`<path d="M40 80 V90 Q40 94 44 94 H47 Q49 94 49 90 V80Z M51 80 V90 Q51 94 53 94 H56 Q60 94 60 90 V80Z" fill="${o.pants||c2}"/>`;
 s+=`<ellipse cx="44.5" cy="93.4" rx="6.2" ry="3" fill="${o.shoe||o.feet}"/><ellipse cx="55.5" cy="93.4" rx="6.2" ry="3" fill="${o.shoe||o.feet}"/><ellipse cx="43" cy="92.4" rx="2.4" ry="1" fill="#FFFFFF" opacity=".35"/><ellipse cx="54" cy="92.4" rx="2.4" ry="1" fill="#FFFFFF" opacity=".35"/>`;
 // 身體
 s+=`<path d="M38 56 Q30 70 34 82 Q50 90 66 82 Q70 70 62 56 Q50 51 38 56Z" fill="url(#${g}b)"/>`;
 if(o.belly)s+=`<ellipse cx="50" cy="72" rx="9.6" ry="10.6" fill="${o.belly}" opacity=".95"/><ellipse cx="47.6" cy="68" rx="4" ry="4.6" fill="#FFFFFF" opacity=".3"/>`;
 s+=`<path d="M35 78 Q50 88 65 78" stroke="${c2}" stroke-width="2" fill="none" opacity=".35"/>`;
 if(o.outfit)s+=o.outfit;
 // 手（袖子顏色 sleeve；暗面描一條）
 const sh=[[39.5,61],[60.5,61]],sl=o.sleeve||c;
 const arm=(a,b)=>{const mx=n((a[0]+b[0])/2+(b[0]<50?-3:3)),my=n((a[1]+b[1])/2+2);return `<path d="M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}" stroke="${mixc(sl,'#000000',.18)}" stroke-width="8.6" stroke-linecap="round" fill="none"/><path d="M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}" stroke="${sl}" stroke-width="7" stroke-linecap="round" fill="none"/>`};
 s+=arm(sh[0],L)+arm(sh[1],Rr);
 if(o.prop)s+=o.prop;
 s+=`<circle cx="${L[0]}" cy="${L[1]}" r="4.2" fill="${o.hand}"/><circle cx="${Rr[0]}" cy="${Rr[1]}" r="4.2" fill="${o.hand}"/><circle cx="${L[0]-1.2}" cy="${L[1]-1.4}" r="1.3" fill="#FFFFFF" opacity=".4"/><circle cx="${Rr[0]-1.2}" cy="${Rr[1]-1.4}" r="1.3" fill="#FFFFFF" opacity=".4"/>`;
 if(o.front)s+=o.front;
 s+=o.head||'';if(o.hat)s+=o.hat;
 return s}
const W7=(s,a='')=>`<svg viewBox="0 0 100 100" ${a} aria-hidden="true" overflow="visible">${s}</svg>`;

// 第九季「星光地球探險」配色（虛構）：海洋藍、森林綠、沙漠黃、冰原白藍、火山橘、星星金
const C9={sea:'#5AB4EC',seaD:'#3A8AD0',seaL:'#B8E4FA',green:'#6CC46A',greenD:'#4A9A4A',greenL:'#BFE8A8',sand:'#F2C86A',sandD:'#D8A048',sandL:'#FBE6B0',ice:'#EAF6FF',iceD:'#B8DCF2',lava:'#FF7A4A',lavaD:'#E0502E',gold:'#FFCB4D',goldD:'#E0A030',lav:'#A99BE8',pink:'#FF9AC8',coral:'#FF8A80',ink:'#3A3150',sky:'#7EC6F0',khaki:'#D8B878',khakiD:'#B89458',brown:'#9A6A42'};

/* ===================== 場景共用小零件（第九季：高空、大片的顏色；共用第八季的樹、花、草叢） ===================== */
const skySum=(g)=>lg(g,[[0,'#6EC4F4'],[.55,'#BDE6FA'],[1,'#F2FAEE']]);
const sunP=(x,y,s)=>`<g${A('rd4tw',0,5)}><circle cx="${n(x)}" cy="${n(y)}" r="${n(34*s)}" fill="#FFF6C8" opacity=".45"/></g><circle cx="${n(x)}" cy="${n(y)}" r="${n(22*s)}" fill="#FFE27A"/><circle cx="${n(x-6*s)}" cy="${n(y-6*s)}" r="${n(7*s)}" fill="#FFFFFF" opacity=".5"/>`;
// 夏天的綠樹（樹冠：暗面、亮面、亮點）
const GTC=[['#7CC860','#58A048','#B8E888'],['#6AB858','#4A9040','#A8E080'],['#8CD068','#62A84C','#C8F098']];
function gtree(x,y,s,k=0,trunk='#9A6A42'){const [c1,c2,c3]=GTC[k%3];const g=uid('gt');
 return `<defs>${rg(g,[[0,c3],[.55,c1],[1,c2]],.38,.3,.75)}</defs>`+shd(x,y+2*s,30*s,5*s,.14)
 +`<path d="M${n(x-5*s)} ${n(y)} L${n(x-3*s)} ${n(y-36*s)} L${n(x+3*s)} ${n(y-36*s)} L${n(x+5*s)} ${n(y)}Z" fill="${trunk}"/>`
 +`<path d="M${n(x-38*s)} ${n(y-52*s)} Q${n(x-44*s)} ${n(y-82*s)} ${n(x-18*s)} ${n(y-90*s)} Q${n(x-6*s)} ${n(y-114*s)} ${n(x+18*s)} ${n(y-102*s)} Q${n(x+44*s)} ${n(y-100*s)} ${n(x+40*s)} ${n(y-74*s)} Q${n(x+52*s)} ${n(y-54*s)} ${n(x+28*s)} ${n(y-42*s)} Q${n(x)} ${n(y-32*s)} ${n(x-20*s)} ${n(y-40*s)} Q${n(x-42*s)} ${n(y-38*s)} ${n(x-38*s)} ${n(y-52*s)}Z" fill="url(#${g})"/>`
 +[[-18,-84,6],[6,-96,5],[-28,-62,4],[22,-70,4.4]].map(([dx,dy,r])=>`<circle cx="${n(x+dx*s)}" cy="${n(y+dy*s)}" r="${n(r*s)}" fill="${c3}" opacity=".75"/>`).join('')}
const bush=(x,y,s,c='#6CC46A',fl)=>`${shd(x,y,30*s,4*s,.12)}<path d="M${n(x-30*s)} ${n(y)} Q${n(x-34*s)} ${n(y-20*s)} ${n(x-16*s)} ${n(y-22*s)} Q${n(x-8*s)} ${n(y-36*s)} ${n(x+8*s)} ${n(y-28*s)} Q${n(x+26*s)} ${n(y-32*s)} ${n(x+30*s)} ${n(y)}Z" fill="${c}"/><path d="M${n(x-20*s)} ${n(y-16*s)} Q${n(x-10*s)} ${n(y-26*s)} ${n(x)} ${n(y-22*s)}" stroke="#FFFFFF" stroke-width="${n(2*s)}" fill="none" opacity=".3" stroke-linecap="round"/>`
 +(fl?[[-16,-14],[4,-22],[18,-10]].map(([dx,dy],k)=>`<circle cx="${n(x+dx*s)}" cy="${n(y+dy*s)}" r="${n(3.4*s)}" fill="${['#FF9AC8','#FFE27A','#FFFFFF'][k]}"/>`).join(''):'');
function flowers(x0,x1,y,s,seed){const r=rng(seed);let d='';for(let x=x0;x<x1;x+=(18+r()*26)*s){const yy=y+r()*8*s,c=['#FF9AC8','#FFE27A','#FFFFFF','#B89CFF','#FF8A80'][Math.floor(r()*5)];
 d+=`<path d="M${n(x)} ${n(yy)} V${n(yy-8*s)}" stroke="#5AA04A" stroke-width="${n(1.4*s)}"/>`+[0,72,144,216,288].map(a=>`<ellipse cx="${n(x)}" cy="${n(yy-10.4*s)}" rx="${n(1.8*s)}" ry="${n(2.6*s)}" fill="${c}" transform="rotate(${a} ${n(x)} ${n(yy-8*s)})"/>`).join('')+`<circle cx="${n(x)}" cy="${n(yy-8*s)}" r="${n(1.4*s)}" fill="#FFCB4D"/>`}return d}
// 長椅
const benchS=(x,y,w,s,c='#E8A65A')=>shd(x+w/2,y+2*s,w*.55,4*s,.14)+R(x,y-22*s,w,6*s,c,2*s)+R(x,y-34*s,w,6*s,c,2*s)+R(x+6*s,y-16*s,5*s,16*s,'#7A7E92')+R(x+w-11*s,y-16*s,5*s,16*s,'#7A7E92')+R(x,y-34*s,w,2*s,'#FFFFFF',0,' opacity=".4"');
// 磁磚地板（透視）
function tiles(W,H,FY,s,c1,c2,step=46){let d=R(-400,FY,W+800,H-FY+10,c1);for(let x=-400;x<W+400;x+=step*s)d+=`<path d="M${n(x)} ${n(FY)} L${n(x+(x-W/2)*.5)} ${H}" stroke="${c2}" stroke-width="${n(1.2*s)}"/>`;
 for(let k=1;k<6;k++){const y=FY+(H-FY)*Math.pow(k/6,1.5);d+=`<path d="M-400 ${n(y)} H${W+400}" stroke="${c2}" stroke-width="${n(1.2*s)}"/>`}return d}
// 室內牆（上淺下深＋護牆板）
function wallIn(W,H,FY,s,g,c1,c2,wain){let d=`<defs>${lg(g+'w',[[0,c1],[1,c2]])}</defs>`+R(-400,0,W+800,FY,`url(#${g}w)`);
 if(wain)d+=R(-400,FY-H*.16,W+800,H*.16,wain)+R(-400,FY-H*.16,W+800,3*s,mixc(wain,'#FFFFFF',.4));
 d+=R(-400,FY-6*s,W+800,6*s,mixc(c2,'#000000',.12));return d}
// 盆栽
const plantS=(x,y,s,c='#E8A07A')=>`${shd(x,y,16*s,3*s,.14)}<path d="M${n(x-12*s)} ${n(y-20*s)} H${n(x+12*s)} L${n(x+9*s)} ${n(y)} H${n(x-9*s)}Z" fill="${c}"/>${[[-10,-44,-24],[8,-50,20],[0,-58,0],[-14,-32,-40],[14,-34,40]].map(([dx,dy,a])=>`<ellipse cx="${n(x+dx*s)}" cy="${n(y+dy*s)}" rx="${n(6*s)}" ry="${n(12*s)}" fill="#6CC46A" transform="rotate(${a} ${n(x+dx*s)} ${n(y+dy*s)})"/>`).join('')}<path d="M${n(x-12*s)} ${n(y-20*s)} H${n(x+12*s)}" stroke="#FFFFFF" stroke-width="${n(2*s)}" opacity=".4"/>`;
// 三角彩旗
function bunting(x0,x1,y,sag,s,cols){let d=`<path d="M${n(x0)} ${n(y)} Q${n((x0+x1)/2)} ${n(y+sag)} ${n(x1)} ${n(y)}" stroke="#B8A890" stroke-width="${n(1.6*s)}" fill="none"/>`;let k=0;
 for(let x=x0+14*s;x<x1-6*s;x+=34*s){const t=(x-x0)/(x1-x0),yy=y+2*sag*t*(1-t);d+=`<path d="M${n(x-11*s)} ${n(yy)} L${n(x+11*s)} ${n(yy)} L${n(x)} ${n(yy+20*s)}Z" fill="${cols[k++%cols.length]}"/>`}return d}
// 陸地輪廓（Natural Earth 公有領域 → qa/globe/geo.json → tools/geo9.py 簡化）：360×180，x＝經度＋180、y＝90－緯度；每一圈用 | 分開
const GEO9={"as": "297 40 299 40 301 37 304 36 311 42 315 42 313 45 311 45 310 49 308 50 310 53 309 55 306 56 307 53 305 52 305 50 301 51 302 49 298 51 300 53 302 52 299 55 302 58 302 62 296 67 290 70 288 68 286 70 289 75 289 78 285 81 280 77 279 81 283 85 284 89 281 87 278 82 279 79 277 73 274 74 274 70 271 67 267 68 260 74 260 80 258 82 254 74 253 69 250 69 246 65 237 64 237 63 234 63 229 60 228 61 231 65 231 64 232 66 234 66 236 64 237 66 240 68 239 69 235 73 224 77 222 72 215 62 216 53 210 54 206 52 206 50 209 49 215 48 220 49 222 48 220 46 229 48 230 50 229 52 234 53 233 49 235 49 234 48 233 49 230 46 233 45 233 43 229 43 226 42 228 40 229 40 231 38 241 39 240 38 241 36 249 35 253 36 257 36 260 39 263 39 267 41 272 39 277 40 279 38 288 41|321 93 321 99 320 98 318 98 319 97 318 95 314 94 313 94 312 93 313 92 314 92 312 92 310 91 312 90 314 91 314 93 316 93 317 92|296 85 297 83 299 85 297 87 299 89 295 94 290 93 289 90|303 89 305 88 304 90 301 90 300 90 301 91 303 91 302 92 303 95 302 95 303 94 302 95 301 93 300 93 300 96 300 96 299 93 300 89 301 89|288 96 293 97 296 98 291 98 285 97 286 96|284 91 286 93 286 96 285 96 281 93 278 88 275 84 278 85 281 88 282 89 284 90 283 91|306 82 305 84 304 84 304 83 303 82 302 83 302 82 306 81 305 80|302 72 302 76 304 76 304 77 302 76 301 76 301 76 300 74 301 72|322 51 320 55 317 55 316 56 315 55 311 56 312 57 311 59 310 58 309 57 313 55 316 54 317 53 317 53 319 52 320 49 321 49|325 46 325 46 326 47 323 48 322 47 321 48 320 48 320 47 321 47 322 44|274 9 276 9 280 10 280 11 278 11 271 10|319 14 325 14 324 15 321 15 317 15|240 14 248 13 249 14 248 14 240 15|323 36 325 41 323 41 323 42 324 44 323 43 322 44 322 43 322 37 323 36|311 48 311 45 313 45 315 42 311 42 304 36 300 37 298 40 288 41 279 38 277 40 272 39 267 41 263 39 260 39 257 36 253 36 249 35 241 36 240 38 242 39 240 39 241 20 248 22 247 19 249 17 253 17 252 19 254 22 251 24 252 24 255 22 253 19 255 17 255 19 262 18 260 16 281 14 284 12 291 13 294 15 289 16 307 16 311 19 312 18 320 18 319 18 320 17 339 19 341 21 350 21 350 20 356 20 370 24 367 26 360 24 357 25 359 28 350 30 344 30 342 32 343 34 337 39 336 33 344 27 340 30 339 28 337 29 334 30 335 31 322 31 315 35 321 37 320 42 315 47", "eu": "195 10 197 10 202 11 199 11 197 13 196 13 190 10|204 24 198 27 197 29 199 30 194 35 190 30 187 32 185 30 186 27 199 20 203 20 211 20 208 22 210 22 210 25 212 27 208 30 201 29 202 27 205 25|210 45 208 48 203 50 204 52 202 54 199 48 194 44 192 45 193 46 198 50 197 50 196 52 195 50 190 46 187 46 186 43 188 41 183 39 185 37 189 36 188 33 191 32 190 34 191 36 203 36 201 33 202 32 204 33 203 31 208 30 207 32 211 34 213 37 211 37 212 38 220 40 220 42 215 44 212 43|172 53 171 53 170 51 171 47 178 47 183 48 179 52 175 54|174 36 173 38 170 38 171 37 170 36 172 35 174 35|177 37 175 34 174 35 174 33 175 31 177 31 176 32 178 32 177 34 178 34 180 37 182 37 181 39 175 40 177 39 175 38 176 38 175 36|166 24 165 24 166 25 161 26 157 26 158 26 156 25 158 25 156 24 156 24 159 24|234 16 236 15 236 15 240 14 240 15 235 18 236 18 238 19 232 18 232 17 234 16|240 38 240 40 232 38 228 40 226 42 229 44 227 45 229 48 227 49 217 45 220 40 212 38 211 37 213 37 207 32 209 30 208 30 212 27 210 26 210 22 209 21 212 20 221 22 218 24 213 23 217 26 217 25 220 26 222 24 224 24 224 21 226 22 226 23 239 21 240 22|186 40 188 41 186 43 187 46 181 47 178 47 179 44 175 41 178 41 178 40 182 39", "af": "219 95 221 105 215 110 216 114 213 116 212 119 208 123 200 125 192 108 194 101 192 95 189 91 189 86 188 85 186 86 184 84 171 85 163 78 162 75 163 73 164 66 170 60 171 57 174 54 178 55 190 53 191 53 190 56 199 60 202 57 209 59 214 59 214 62 213 61 217 68 218 71 223 77 223 78 225 80 231 78 229 85|230 102 230 105 230 106 227 115 225 116 224 115 223 112 224 110 224 106 226 106 229 102", "na": "39 20 44 21 52 20 66 22 71 23 74 21 78 22 82 21 84 23 86 21 84 20 85 18 93 23 94 20 97 20 99 21 99 23 94 23 86 29 85 31 88 33 98 35 100 39 101 37 100 35 104 34 102 31 103 30 102 28 106 28 110 29 112 32 115 30 118 34 124 37 124 38 120 40 114 40 109 43 115 41 116 44 120 43 120 44 115 46 114 46 116 45 113 45 109 47 110 48 104 50 104 53 104 51 104 54 99 59 100 65 96 60 94 60 85 60 83 63 82 68 84 71 89 71 90 69 93 68 91 74 95 74 97 76 96 79 98 81 103 81 102 83 101 81 99 83 94 80 92 77 76 72 66 58 65 60 70 67 56 50 55 42 57 43 57 41 53 39 46 32 33 29 28 31 29 29 22 34 15 36 23 31 18 31 18 30 15 30 14 28 19 25 15 26 12 24 18 24 14 21 23 19|92 16 88 15 87 14 83 13 88 13 89 14 100 15 98 16|124 39 123 40 126 41 126 42 127 41 127 42 126 43 126 42 125 43 121 42 123 39|96 25 100 26 97 26 94 27 93 26 94 24|101 18 111 20 113 21 111 21 118 23 116 25 112 24 115 27 111 26 114 28 105 25 101 25 106 24 107 22 101 20 90 19 91 17 94 16 94 18 98 16 99 18|86 16 90 16 86 18 84 17|57 14 61 12 64 12 64 13|58 16 64 16 60 19 57 19 54 18 56 16 55 16|72 14 74 14 74 15 68 16 66 15 68 15 62 15 65 14 71 14 70 14 70 13|74 17 76 19 79 20 77 20 78 21 67 22 63 20 68 20 62 20 62 19 64 19 61 18 62 17 70 17 72 18 72 18 72 17|80 17 78 17 83 16 82 17 84 17 83 18 82 19 78 18|82 13 82 14 82 15 79 14 78 14 77 14|84 9 88 9 92 10 94 11 91 12 87 12 86 11 87 11 84 10 83 10|88 8 104 7 118 7 103 11 105 12 102 12 99 14 90 14 92 12 95 12 92 12 95 11 93 10 98 10|108 72 106 72 106 71 108 71 107 70 110 70 112 71|133 7 153 6 159 7 149 8 168 9 160 10 162 10 160 11 162 13 158 13 160 14 159 15 161 16 156 17 158 18 155 18 158 19 154 19 154 20 158 20 140 24 139 26 137 27 137 30 132 29 126 24 129 20 125 20 126 19 129 19 124 18 125 17 123 15 107 12 114 11 112 10 117 8 136 8|98 67 102 68 106 70 102 70 103 70 102 69 98 67 95 68", "sa": "111 143 112 144 115 145 114 145 109 145 105 143 109 144 110 143|122 124 123 127 122 128 118 129 118 131 115 131 116 133 113 136 114 137 111 141 112 142 109 144 105 142 104 139 106 137 104 137 107 132 106 133 109 122 110 110 110 108 104 105 99 95 100 93 99 92 100 89 103 86 102 82 104 79 108 78 108 81 110 78 112 79 118 79 118 80 122 83 126 84 126 88 127 88 129 86 130 88 129 90 131 91 140 93 145 96 145 99 141 103 139 112 132 115 131 119 126 124|128 86 127 88 126 88 126 84", "oc": "321 93 328 96 327 97 331 100 328 100 325 98 323 98 323 99 321 99|357 130 356 131 355 131 355 130 354 130 355 127 353 124 355 127 355 126 356 128 358 128|350 134 353 130 354 131 353 133 353 134 348 137 346 136|328 131 328 131 328 133 326 134 325 131|306 122 298 125 295 124 296 122 293 116 294 116 294 112 301 110 306 104 310 105 312 101 317 102 315 105 317 106 321 107 322 101 326 109 333 115 333 121 330 127 324 129 321 128 318 124 317 125 318 123 316 125 311 122", "an": "131 168 135 168 136 168 137 170 132 171 126 171|106 161 108 161 108 160 110 159 112 161 111 162 108 162 105 162|0 175 37 175 26 174 27 172 23 171 34 170 25 169 22 167 29 167 35 165 66 164 79 165 76 163 104 164 111 163 113 162 112 160 113 157 122 153 114 158 118 161 119 164 109 167 103 167 106 168 102 168 105 170 122 173 137 172 151 170 144 170 144 168 162 165 164 164 164 164 173 161 207 160 214 158 219 160 234 156 241 158 249 158 250 160 248 160 249 161 248 162 250 162 254 160 268 156 276 157 283 156 286 157 294 156 300 157 315 155 318 157 326 157 351 162 344 166 345 168 347 169 342 169 340 171 349 174 360 175", "tw": "301.01 67.38 300.90 67.62 300.84 68.08 300.74 68.04 300.58 67.64 300.32 67.45 300.07 66.85 300.13 66.35 301.04 64.97 301.59 64.72 301.91 64.94 301.93 65.03 301.82 65.18 301.83 65.47 301.61 65.95 301.40 66.83"};
/* ===================== 世界地圖、地球（正射投影）；沒有任何字 ===================== */
const RINGS9={};Object.keys(GEO9).forEach(k=>{RINGS9[k]=GEO9[k].split('|').map(r=>{const a=r.trim().split(/\s+/).map(Number);const p=[];for(let i=0;i+1<a.length;i+=2)p.push([a[i],a[i+1]]);return p})});
const CK9=['asia','europe','africa','namerica','samerica','oceania','antarctica'];
const CG9={asia:'as',europe:'eu',africa:'af',namerica:'na',samerica:'sa',oceania:'oc',antarctica:'an'};
// 每一洲的顏色（主色、暗面）、名牌位置（360×180 座標）
S51.CONT={
 asia:{n:'亞洲',c:'#FFB870',d2:'#F0964A',lab:[268,42]},
 europe:{n:'歐洲',c:'#B8A4F4',d2:'#9480DC',lab:[200,40]},
 africa:{n:'非洲',c:'#F6D46A',d2:'#E0B048',lab:[200,88]},
 namerica:{n:'北美洲',c:'#86D88E',d2:'#5CB868',lab:[80,42]},
 samerica:{n:'南美洲',c:'#5CCCB0',d2:'#3AA890',lab:[120,112]},
 oceania:{n:'大洋洲',c:'#FF9EB4',d2:'#E87A94',lab:[318,116]},
 antarctica:{n:'南極洲',c:'#FFFFFF',d2:'#CFE6F6',lab:[180,168]},
 taiwan:{n:'台灣',c:'#6CC46A',d2:'#4A9A4A',lab:[301,66]}};
S51.OCEAN={pacific:{n:'太平洋',lab:[345,92]},atlantic:{n:'大西洋',lab:[148,70]},indian:{n:'印度洋',lab:[255,108]},arctic:{n:'北冰洋',lab:[190,8]},southern:{n:'南冰洋',lab:[90,152]}};
// 五大洋的大概範圍（360×180；只畫淡淡的波紋，給「點一點」用）
const OCEANZ={pacific:'M300 30 L330 30 L360 40 L360 150 L300 150 L290 120 L300 95Z M0 40 L60 40 L75 60 L95 85 L105 100 L105 150 L0 150Z',
 atlantic:'M95 22 L160 20 L178 32 L172 60 L170 80 L195 120 L200 150 L105 150 L112 110 L120 95 L100 70Z',
 indian:'M222 95 L240 80 L262 80 L282 92 L300 98 L295 150 L200 150 L205 120Z',
 arctic:'M0 0 L360 0 L360 22 L0 22Z',southern:'M0 150 L360 150 L360 160 L0 160Z'};
S51.OCEANZ=OCEANZ;
const ringPath=(r,f)=>'M'+r.map(p=>{const q=f?f(p):p;return n(q[0])+' '+n(q[1])}).join(' L')+'Z';
S51.contPath=(k,f)=>{const R=RINGS9[CG9[k]||k];return R?R.map(r=>ringPath(r,f)).join(''):''};
// 台灣放大版（地圖上才看得到；以島的中心放大 3.2 倍）
const TWC=[301,66.4];
S51.TW_BIG=(sc=3.2)=>ringPath(RINGS9.tw[0],p=>[TWC[0]+(p[0]-TWC[0])*sc,TWC[1]+(p[1]-TWC[1])*sc]);
S51.CONT.taiwan.d=S51.TW_BIG();
CK9.forEach(k=>{S51.CONT[k].d=S51.contPath(k)});
// 小小的「家」記號（台灣上方：粉紅愛心房子，不是國旗）
const homePin=(x,y,s)=>T(x,y,s,`<path d="M0 0 Q-7 -9 -7 -15 A7 7 0 0 1 7 -15 Q7 -9 0 0Z" fill="#FF6F91"/><path d="M-3.6 -14 L0 -17.4 L3.6 -14 V-10.6 H-3.6Z" fill="#FFFFFF"/><circle cx="-4" cy="-19" r="1.6" fill="#FFFFFF" opacity=".55"/>`);
S51.homePin=homePin;
// 世界地圖（W×H 內容）：o.ocean 五大洋波紋區、o.dim 變淡的洲、o.glow 發亮的洲、o.noTW 不畫台灣、o.bg 海的底色（false＝不畫）、o.pin 台灣上的家記號（預設有）
S51.worldMap=(W,H,o={})=>{const g=uid('wm');const sx=W/360,sy=H/180,s=Math.min(sx,sy);const f=p=>[p[0]*sx,p[1]*sy];
 let d=`<defs>${lg(g+'s',[[0,'#8FD4F8'],[.5,'#62B8EE'],[1,'#4AA2E0']])}${rg(g+'gl',[[0,'#FFF6C8',.9],[1,'#FFF6C8',0]])}<clipPath id="${g}c"><rect x="0" y="0" width="${n(W)}" height="${n(H)}" rx="${n(10*s)}"/></clipPath></defs><g clip-path="url(#${g}c)">`;
 if(o.bg!==false)d+=R(0,0,W,H,`url(#${g}s)`);
 // 海上的小波紋（淡淡的）
 const r=rng(52);for(let k=0;k<26;k++){const x=r()*W,y=r()*H;d+=`<path d="M${n(x)} ${n(y)} q${n(5*s)} ${n(-3*s)} ${n(10*s)} 0 t${n(10*s)} 0" stroke="#FFFFFF" stroke-width="${n(1.1*s)}" fill="none" opacity=".35" stroke-linecap="round"/>`}
 if(o.ocean)Object.keys(OCEANZ).forEach(k=>{d+=`<path class="s51oc" data-k="${k}" d="${OCEANZ[k].replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,(m,a,b)=>n(a*sx)+' '+n(b*sy))}" fill="#FFFFFF" opacity="${o.glow===k?.35:.001}"/>`});
 const dim=o.dim||[];
 CK9.forEach(k=>{const C=S51.CONT[k];const p=S51.contPath(k,f);const op=dim.includes(k)?.35:1;
  if(o.glow===k)d+=`<path d="${p}" fill="none" stroke="#FFF6A8" stroke-width="${n(7*s)}" stroke-linejoin="round" opacity=".9"/>`;
  d+=`<g class="s51ct" data-k="${k}" opacity="${op}"><path d="${p}" fill="${C.d2}" stroke="${C.d2}" stroke-width="${n(2.4*s)}" stroke-linejoin="round" transform="translate(0 ${n(1.4*s)})"/><path d="${p}" fill="${C.c}" stroke="${C.c}" stroke-width="${n(1.6*s)}" stroke-linejoin="round"/></g>`});
 // 亮點（左上）
 d+=`<path d="M${n(60*sx)} ${n(24*sy)} q${n(10*sx)} ${n(-6*sy)} ${n(22*sx)} ${n(-4*sy)}" stroke="#FFFFFF" stroke-width="${n(2*s)}" fill="none" opacity=".5" stroke-linecap="round"/>`;
 if(!o.noTW){const tw=ringPath(RINGS9.tw[0],p=>{const q=[TWC[0]+(p[0]-TWC[0])*3.4,TWC[1]+(p[1]-TWC[1])*3.4];return f(q)});
  d+=`<g class="s51ct s51tw" data-k="taiwan"><circle cx="${n(TWC[0]*sx)}" cy="${n(TWC[1]*sy)}" r="${n(7*s)}" fill="#FFFFFF" opacity=".5"/><path d="${tw}" fill="#4FB85A" stroke="#FFFFFF" stroke-width="${n(1*s)}" stroke-linejoin="round"/>${o.pin!==false?homePin(TWC[0]*sx+.4*s,TWC[1]*sy-5*s,s*.55):''}</g>`}
 return d+'</g>'};
// ---------- 地球（正射投影） ----------
const D2R=Math.PI/180;
function view9(lon0,lat0){const l=lon0*D2R,p=lat0*D2R;return {e:[-Math.sin(l),Math.cos(l),0],nn:[-Math.sin(p)*Math.cos(l),-Math.sin(p)*Math.sin(l),Math.cos(p)],f:[Math.cos(p)*Math.cos(l),Math.cos(p)*Math.sin(l),Math.sin(p)]}}
const v3=(lon,lat)=>{const l=lon*D2R,p=lat*D2R;return [Math.cos(p)*Math.cos(l),Math.cos(p)*Math.sin(l),Math.sin(p)]};
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// 一圈陸地投影到圓盤上（背面的點推到邊上；整圈都在背面就不畫）
function projRing(r,V,cx,cy,R){let vis=0;const pts=r.map(([x,y])=>{const P=v3(x-180,90-y);let X=dot3(P,V.e),Y=dot3(P,V.nn);const Z=dot3(P,V.f);if(Z>=0)vis++;else{const L=Math.hypot(X,Y)||1;X/=L;Y/=L}return [cx+R*X,cy-R*Y]});
 return vis?ringPath(pts):''}
S51.globeIn=(o={})=>{const g=uid('gb');const cx=100,cy=o.stand?92:100,R=o.r||(o.stand?70:88);const lon=o.lon==null?121:o.lon,lat=o.lat==null?14:o.lat;const V=view9(lon,lat);
 let d=`<defs>${rg(g+'o',[[0,'#A8E2FF'],[.55,'#5CB8F0'],[1,'#2E7CC8']],.36,.3,.8)}${rg(g+'h',[[0,'#FFFFFF',.55],[1,'#FFFFFF',0]],.3,.25,.5)}${rg(g+'gl',[[.7,'#BFEFFF',.0],[.86,'#BFEFFF',.55],[1,'#BFEFFF',0]],.5,.5,.5)}<clipPath id="${g}c"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>`;
 if(o.stand){d+=shd(cx,190,46,5,.16)+`<path d="M${cx-34} 188 Q${cx-34} 172 ${cx} 170 Q${cx+34} 172 ${cx+34} 188Z" fill="#C8925A"/><path d="M${cx-30} 182 Q${cx} 176 ${cx+30} 182" stroke="#E8B884" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="${cx-5}" y="160" width="10" height="14" rx="3" fill="#B07A48"/>`;
  d+=`<path d="M${cx+R*.62} ${cy+R*.86} A${R+8} ${R+8} 0 1 0 ${cx-R*.86} ${cy-R*.62}" stroke="#E8B040" stroke-width="5" fill="none" stroke-linecap="round" transform="rotate(-18 ${cx} ${cy})"/>`}
 if(o.glowRing!==false)d+=`<circle cx="${cx}" cy="${cy}" r="${R*1.16}" fill="url(#${g}gl)"/>`;
 d+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${g}o)"/><g clip-path="url(#${g}c)">`;
 CK9.forEach(k=>{const C=S51.CONT[k];const p=RINGS9[CG9[k]].map(r=>projRing(r,V,cx,cy,R)).join('');if(p)d+=`<path class="s51gct" data-k="${k}" d="${p}" fill="${o.glow===k?'#FFF2A0':C.c}" stroke="${C.d2}" stroke-width="1.2" stroke-linejoin="round"/>`});
 if(o.tw!==false){const P=v3(121,23.7);if(dot3(P,V.f)>0){const X=cx+R*dot3(P,V.e),Y=cy-R*dot3(P,V.nn);const tw=RINGS9.tw[0].map(([x,y])=>{const Q=v3(x-180,90-y);return [X+(cx+R*dot3(Q,V.e)-X)*3,Y+(cy-R*dot3(Q,V.nn)-Y)*3]});
  d+=`<g class="s51gtw" data-k="taiwan"><circle cx="${n(X)}" cy="${n(Y)}" r="6" fill="#FFFFFF" opacity=".55"/><path d="${ringPath(tw)}" fill="#3FAE52" stroke="#FFFFFF" stroke-width="1"/>${o.pin?homePin(X+.6,Y-5,.7):''}</g>`}}
 // 白天、晚上：太陽照過來的經度 o.sun（春分秋分，太陽在赤道上）
 if(o.night){const S=v3(o.sun==null?lon:o.sun,0);const sx=dot3(S,V.e),sy=dot3(S,V.nn),sz=dot3(S,V.f);const a=Math.atan2(-sy,sx)*180/Math.PI;const rx=Math.max(.01,R*Math.abs(sz));const sw=sz>0?1:0;
  d+=`<g transform="rotate(${n(a)} ${cx} ${cy})"><path class="s51night" d="M${cx} ${cy-R} A${R} ${R} 0 0 0 ${cx} ${cy+R} A${n(rx)} ${R} 0 0 ${sw} ${cx} ${cy-R}Z" fill="#1E2460" opacity=".55"/></g>`;
  const rr=rng(Math.round(lon*7+(o.sun||0)));for(let k=0;k<14;k++){const t=rr()*Math.PI*2,q=Math.sqrt(rr())*R*.92;const x=cx+q*Math.cos(t),y=cy+q*Math.sin(t);const dx=(x-cx)/R,dy=-(y-cy)/R,dz=Math.sqrt(Math.max(0,1-dx*dx-dy*dy));if(dx*sx+dy*sy+dz*sz<-.12)d+=`<path d="${star5(x,y,2.2)}" fill="#FFF3B0" opacity=".9"/>`}}
 d+=`</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${g}h)"/><path d="M${cx-R*.62} ${cy-R*.4} Q${cx-R*.5} ${cy-R*.68} ${cx-R*.22} ${cy-R*.8}" stroke="#FFFFFF" stroke-width="${n(R*.07)}" fill="none" opacity=".55" stroke-linecap="round"/>`;
 return d};
S51.globe=(o={})=>`<svg viewBox="0 0 200 200" ${o.a||''} aria-hidden="true">${S51.globeIn(o)}</svg>`;
/* ===================== 第九季的場景零件：熱氣球、高空的雲、山、四季的樹、棕櫚、仙人掌、冰、波浪 ===================== */
// 高空的天空（上淡下暖）：k＝dawn 清晨、day 白天、dusk 黃昏、night 晚上、space 很高很高
const SKY9={dawn:[[0,'#8EC4F2'],[.5,'#C8E0FA'],[.82,'#FFE2CC'],[1,'#FFD0B8']],day:[[0,'#6EC0F4'],[.6,'#B8E2FA'],[1,'#EAF8FF']],dusk:[[0,'#8E9AE8'],[.5,'#E8B4D8'],[.85,'#FFC89A'],[1,'#FFB27A']],
 night:[[0,'#1E2460'],[.6,'#3A3E8A'],[1,'#5A5AA8']],space:[[0,'#2A2A6E'],[.55,'#4A4AA0'],[1,'#7A7AC8']],pale:[[0,'#9ED2F6'],[.6,'#D2ECFC'],[1,'#F4FBFF']],winter:[[0,'#A8C8EC'],[.6,'#D8E8F8'],[1,'#F2F6FC']]};
const skyBG=(W,H,g,k='day',h=H)=>`<defs>${lg(g,SKY9[k]||SKY9.day)}</defs>`+R(-400,0,W+800,h,`url(#${g})`);
const stars9=(W,H,seed,cnt,y1=H*.5,op=.9)=>{const r=rng(seed);let d='';for(let k=0;k<cnt;k++){const x=-400+r()*(W+800),y=r()*y1,s=1+r()*2.2;d+=k%4?`<circle cx="${n(x)}" cy="${n(y)}" r="${n(s*.6)}" fill="#FFFFFF" opacity="${n(op*(.4+r()*.6))}"/>`:`<g${A('rd4tw',r()*3,3+r()*2)}><path d="${spark(x,y,s*2.2)}" fill="#FFF6C8" opacity="${op}"/></g>`}return d};
// 蓬蓬的大朵雲（底平）
const puff=(x,y,s,c='#FFFFFF',sh='#DCE6F6',op=1)=>T(x,y,s,`<g opacity="${op}"><path d="M-80 0 Q-92 -18 -70 -26 Q-66 -50 -40 -46 Q-28 -72 0 -62 Q22 -80 44 -56 Q72 -60 72 -32 Q96 -28 88 0Z" fill="${c}"/><path d="M-80 0 Q-40 8 88 0 Q60 -10 20 -8 Q-30 -12 -80 0Z" fill="${sh}" opacity=".7"/><path d="M-56 -30 Q-44 -44 -28 -42 M-4 -56 Q12 -64 26 -54" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/></g>`);
// 雲海（一整片，從 y 往下）
function cloudSea(W,H,y,s,c='#FFFFFF',sh='#E2E8F8',seed=1){const r=rng(seed);let d=`<path d="M-400 ${n(y)} `;for(let x=-400;x<=W+400;x+=60*s){d+=`Q${n(x+30*s)} ${n(y-(16+r()*22)*s)} ${n(x+60*s)} ${n(y)} `}d+=`V${n(H+10)} H-400Z" fill="${c}"/>`;
 d+=`<path d="M-400 ${n(y+18*s)} `;for(let x=-400;x<=W+400;x+=80*s){d+=`Q${n(x+40*s)} ${n(y+(4-r()*14)*s)} ${n(x+80*s)} ${n(y+18*s)} `}d+=`V${n(H+10)} H-400Z" fill="${sh}" opacity=".6"/>`;return d}
// 大地的弧線（從高空看下去的地球邊）：海、陸地色塊、大氣的光
function earthCurve(W,H,y,s,o={}){const g=uid('ec');const Rr=(W+800)*(o.k||.95),cx=W/2,cy=y+Rr;
 let d=`<defs>${rg(g+'e',[[0,'#7ED0F8'],[.93,'#4AA8E8'],[1,'#3A8AD0']],.5,.5,.5)}${rg(g+'a',[[.9,'#CFF0FF',0],[.97,'#E8FAFF',.8],[1,'#FFFFFF',0]],.5,.5,.5)}<clipPath id="${g}c"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(Rr)}"/></clipPath></defs>`;
 d+=`<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(Rr*1.04)}" fill="url(#${g}a)"/><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(Rr)}" fill="url(#${g}e)"/><g clip-path="url(#${g}c)">`;
 const r=rng(o.seed||51);const cols=o.land||['#86D88E','#F6D46A','#5CC48A','#FFB870'];
 for(let k=0;k<9;k++){const x=-400+r()*(W+800),yy=y+(16+r()*(H-y)/s*.8)*s,w=(80+r()*170)*s,h=(16+r()*34)*s;const c=cols[k%cols.length];
  d+=`<path d="M${n(x-w)} ${n(yy)} Q${n(x-w*.6)} ${n(yy-h)} ${n(x)} ${n(yy-h*.8)} Q${n(x+w*.7)} ${n(yy-h*1.1)} ${n(x+w)} ${n(yy)} Q${n(x+w*.4)} ${n(yy+h*.9)} ${n(x-w*.3)} ${n(yy+h*.6)}Z" fill="${c}"/>`}
 for(let k=0;k<9;k++){const x=-400+r()*(W+800),yy=y+(4+r()*80)*s;d+=`<ellipse cx="${n(x)}" cy="${n(yy)}" rx="${n((30+r()*50)*s)}" ry="${n(5*s)}" fill="#FFFFFF" opacity=".75"/>`}
 d+=`</g><path d="M${n(cx-Rr*.3)} ${n(y+6*s)} Q${n(cx)} ${n(y-1*s)} ${n(cx+Rr*.2)} ${n(y+5*s)}" stroke="#FFFFFF" stroke-width="${n(3*s)}" fill="none" opacity=".5" stroke-linecap="round"/>`;return d}
// ---------- 星光熱氣球（160×220；主角和寵物坐在籃子裡） ----------
const BHW=[[4,0],[5,12],[8,22],[13,32],[20,41],[30,50],[42,57],[56,60],[70,57],[84,48],[96,37],[106,28],[113,22],[118,20]];
const bhw=y=>{for(let i=1;i<BHW.length;i++){const [y0,w0]=BHW[i-1],[y1,w1]=BHW[i];if(y<=y1)return w0+(w1-w0)*(y-y0)/(y1-y0)}return 20};
const GORE=[-90,-54,-18,18,54,90].map(a=>Math.sin(a*D2R));
const GOREC=['#FF9AC8','#B8A4F4','#FFE27A','#7EC6F0','#86D88E'];
function envelope(g,cols=GOREC){let d='';const ys=[];for(let y=4;y<=118;y+=6)ys.push(y);if(ys[ys.length-1]!==118)ys.push(118);
 for(let k=0;k<5;k++){const a=GORE[k],b=GORE[k+1];const L=ys.map(y=>[80+a*bhw(y),y]),Rt=ys.slice().reverse().map(y=>[80+b*bhw(y),y]);d+=`<path d="${ringPath(L.concat(Rt))}" fill="${cols[k]}"/>`}
 // 中間金色那一片的大星星
 d+=`<path d="${star5(80,58,15)}" fill="#FFFFFF" opacity=".95"/><path d="${star5(80,58,9)}" fill="#FFE27A"/>`;
 // 立體感：右下暗、左上亮
 d+=`<path d="${ringPath(ys.map(y=>[80-bhw(y),y]).concat(ys.slice().reverse().map(y=>[80+bhw(y),y])))}" fill="url(#${g}sh)"/>`;
 d+=`<path d="M48 22 Q34 40 34 62" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/><circle cx="56" cy="16" r="3" fill="#FFFFFF" opacity=".6"/>`;
 // 裙邊（金色）＋小三角旗
 d+=`<path d="M60 116 Q80 122 100 116 L98 124 Q80 129 62 124Z" fill="#F2B23A"/>`+[64,72,80,88,96].map((x,k)=>`<path d="M${x-3} ${123+Math.abs(k-2)*.4} L${x+3} ${123+Math.abs(k-2)*.4} L${x} ${129}Z" fill="${['#FF9AC8','#7EC6F0','#FFFFFF','#86D88E','#B8A4F4'][k]}"/>`).join('');
 return d}
S51.balloonIn=(o={})=>{const g=uid('bl');let d=`<defs>${rg(g+'sh',[[0,'#FFFFFF',.28],[.45,'#FFFFFF',0],[.8,'#3A2A6A',.12],[1,'#3A2A6A',.26]],.34,.26,.8)}${lg(g+'k',[[0,'#E8B070'],[1,'#B87A42']])}${lg(g+'f',[[0,'#FFF2A0'],[.5,'#FFB84A'],[1,'#FF7A4A']])}<clipPath id="${g}in"><rect x="0" y="0" width="160" height="168"/></clipPath></defs>`;
 d+=`<g${A('rd4bob',0,o.still?0:4.6)}>`;
 if(o.shadow)d+=shd(80,216,40,4,.14);
 d+=envelope(g,o.cols);
 // 繩子
 d+=`<path d="M62 125 L58 165 M70 127 L68 165 M90 127 L92 165 M98 125 L102 165" stroke="#B88A5A" stroke-width="1.6" stroke-linecap="round"/>`;
 // 噴火口（小火焰）
 d+=`<rect x="72" y="130" width="16" height="6" rx="2" fill="#8A8EA8"/>`+(o.flame===false?'':`<g${A('rd4tw',0,1.1)}><path d="M80 128 Q74 122 77 116 Q79 120 80 112 Q83 119 84 116 Q86 123 80 128Z" fill="url(#${g}f)"/></g>`);
 // 主角、寵物（籃子邊以下切掉）
 let ins='';
 if(!o.noHero){const h=o.hero||heroNow9();if(h)ins+=nestSVG(h,o.pet===''||o.noPet?80:66,106,o.heroW||74)}
 if(!o.noPet){const p=o.pet||petNow9();if(p)ins+=nestSVG(p,94,124,o.petW||54,true)}
 d+=`<g clip-path="url(#${g}in)">${ins}</g>`;
 // 籃子
 d+=`<path d="M52 166 H108 L104 206 Q103 212 96 212 H64 Q57 212 56 206Z" fill="url(#${g}k)"/>`;
 for(let x=58;x<106;x+=8)d+=`<path d="M${x} 168 Q${x+1} 190 ${x+(x-80)*.06} 210" stroke="#A86A36" stroke-width="1.2" fill="none" opacity=".6"/>`;
 [176,186,196,204].forEach(y=>{d+=`<path d="M${53+(y-166)*.1} ${y} H${107-(y-166)*.1}" stroke="#F2C890" stroke-width="1.6" opacity=".6"/>`});
 d+=`<rect x="49" y="161" width="62" height="9" rx="4.5" fill="#C8884A"/><rect x="52" y="162.4" width="40" height="2.6" rx="1.3" fill="#FFFFFF" opacity=".4"/>`;
 d+=`<path d="${star5(80,190,6)}" fill="#FFE27A" opacity=".95"/>`;
 return d+'</g>'};
S51.BALLOON=(o={})=>`<svg viewBox="0 0 160 220" ${o.a||''} aria-hidden="true" overflow="visible">${S51.balloonIn(o)}</svg>`;
// 把一張完整的 <svg> 放進去（x 中心、y 上緣、寬 w；保留它自己的 viewBox）
function nestSVG(svg,cx,y,w,isPet){svg=String(svg).trim();const m0=svg.match(/^<svg\b[^>]*>/);if(!m0)return '';const root=m0[0];const m=root.match(/viewBox="([^"]+)"/);const vb=m?m[1].split(/[\s,]+/).map(Number):[0,0,100,100];const h=w*vb[3]/vb[2];
 return root.replace(/\s(width|height|style|class|x|y|overflow)="[^"]*"/g,'').replace(/^<svg\b/,`<svg x="${n(cx-w/2)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" overflow="visible"`)+svg.slice(root.length)}
// 目前的主角、寵物（遊戲裡才拿得到；拿不到就空白）
function heroNow9(){try{const look=EV('S.look');const boy=EV('typeof ISBOY!=="undefined"&&ISBOY')||G.HERO==='prince';const f=EV(boy?'boySVG':'princess');return typeof f==='function'?f(look):''}catch(e){return ''}}
function petNow9(){try{const k=EV('S.look&&S.look.pet');if(!k)return '';const f=EV('typeof petSVG==="function"?petSVG:null');let v='';try{v=f?f(k,''):''}catch(e){}if(v&&/<svg/.test(v))return v;const ia=EV('ICONART');return (ia&&(ia['pet:'+k]||ia[k]))||''}catch(e){return ''}}
// ---------- 山 ----------
function mountain9(x,y,w,h,c,c2,snow,seed=3){const g=uid('mt');const r=rng(seed);const pk=x+w*(.42+r()*.16);
 let d=`<defs>${lg(g,[[0,c],[1,c2]])}</defs><path d="M${n(x)} ${n(y)} Q${n(x+w*.22)} ${n(y-h*.45)} ${n(pk-w*.08)} ${n(y-h*.94)} Q${n(pk)} ${n(y-h*1.02)} ${n(pk+w*.08)} ${n(y-h*.92)} Q${n(x+w*.8)} ${n(y-h*.42)} ${n(x+w)} ${n(y)}Z" fill="url(#${g})"/>`;
 d+=`<path d="M${n(pk+w*.06)} ${n(y-h*.92)} Q${n(x+w*.78)} ${n(y-h*.42)} ${n(x+w)} ${n(y)} H${n(pk+w*.1)} Q${n(pk+w*.2)} ${n(y-h*.5)} ${n(pk+w*.06)} ${n(y-h*.92)}Z" fill="${c2}" opacity=".35"/>`;
 if(snow)d+=`<path d="M${n(pk-w*.17)} ${n(y-h*.68)} Q${n(pk-w*.09)} ${n(y-h*.93)} ${n(pk)} ${n(y-h*1.01)} Q${n(pk+w*.1)} ${n(y-h*.92)} ${n(pk+w*.18)} ${n(y-h*.66)} Q${n(pk+w*.12)} ${n(y-h*.6)} ${n(pk+w*.06)} ${n(y-h*.7)} Q${n(pk)} ${n(y-h*.6)} ${n(pk-w*.06)} ${n(y-h*.7)} Q${n(pk-w*.12)} ${n(y-h*.6)} ${n(pk-w*.17)} ${n(y-h*.68)}Z" fill="#FFFFFF"/><path d="M${n(pk-w*.08)} ${n(y-h*.86)} Q${n(pk-w*.04)} ${n(y-h*.96)} ${n(pk)} ${n(y-h*.99)}" stroke="#E8F2FF" stroke-width="${n(w*.012)}" fill="none"/>`;
 return d}
// ---------- 四季的樹（場景用，沒有臉）：k＝spring 春（粉紅花＋嫩綠）、summer 夏（濃綠）、autumn 秋（橘紅）、winter 冬（光禿樹枝＋一點雪） ----------
const SEAS9={spring:['#A8E080','#7CC060','#D8F4B8','#FFB8D4'],summer:['#5CB85A','#3E9A48','#9ADC7A','#FFE27A'],autumn:['#FFA84A','#E8742E','#FFD27A','#F25A3A'],winter:['#D8E6F2','#B0C4DA','#FFFFFF','#FFFFFF']};
S51.SEASON_C={spring:'#FFB8D4',summer:'#7EC6F0',autumn:'#FFA84A',winter:'#CFE4F6'};
function branches9(x,y,s,c){return `<path d="M${n(x)} ${n(y-60*s)} Q${n(x-20*s)} ${n(y-88*s)} ${n(x-46*s)} ${n(y-100*s)} M${n(x-22*s)} ${n(y-86*s)} Q${n(x-26*s)} ${n(y-106*s)} ${n(x-18*s)} ${n(y-124*s)} M${n(x+2*s)} ${n(y-66*s)} Q${n(x+24*s)} ${n(y-96*s)} ${n(x+50*s)} ${n(y-104*s)} M${n(x+26*s)} ${n(y-94*s)} Q${n(x+30*s)} ${n(y-114*s)} ${n(x+22*s)} ${n(y-130*s)} M${n(x)} ${n(y-70*s)} Q${n(x+2*s)} ${n(y-110*s)} ${n(x-2*s)} ${n(y-138*s)}" stroke="${c}" stroke-width="${n(7*s)}" fill="none" stroke-linecap="round"/>`}
function bigTree9(x,y,s,k='autumn',o={}){const g=uid('bt');const [c1,c2,c3,acc]=SEAS9[k]||SEAS9.summer;const tr='#9A6A42',trD='#7A4E2E';
 let d=`<defs>${rg(g,[[0,c3],[.55,c1],[1,c2]],.38,.3,.75)}${lg(g+'t',[[0,'#B07A4E'],[1,trD]],1,0)}</defs>`+shd(x,y+3*s,64*s,8*s,.15);
 // 樹根、樹幹
 d+=`<path d="M${n(x-30*s)} ${n(y)} Q${n(x-14*s)} ${n(y-6*s)} ${n(x-12*s)} ${n(y-30*s)} L${n(x-9*s)} ${n(y-70*s)} H${n(x+9*s)} L${n(x+12*s)} ${n(y-30*s)} Q${n(x+14*s)} ${n(y-6*s)} ${n(x+32*s)} ${n(y)}Z" fill="url(#${g}t)"/>`;
 d+=`<path d="M${n(x-5*s)} ${n(y-14*s)} Q${n(x-6*s)} ${n(y-40*s)} ${n(x-3*s)} ${n(y-64*s)}" stroke="#C8925A" stroke-width="${n(2.4*s)}" fill="none" opacity=".6" stroke-linecap="round"/><ellipse cx="${n(x+3*s)}" cy="${n(y-40*s)}" rx="${n(3*s)}" ry="${n(4*s)}" fill="${trD}"/>`;
 if(k==='winter'){d+=branches9(x,y,s,tr);
  d+=[[-46,-100],[-18,-124],[50,-104],[22,-130],[-2,-138]].map(([dx,dy])=>`<ellipse cx="${n(x+dx*s)}" cy="${n(y+dy*s-3*s)}" rx="${n(9*s)}" ry="${n(3.6*s)}" fill="#FFFFFF"/>`).join('');
  d+=`<path d="M${n(x-20*s)} ${n(y-86*s)} q${n(8*s)} ${n(-5*s)} ${n(14*s)} 0" stroke="#FFFFFF" stroke-width="${n(3*s)}" fill="none" stroke-linecap="round"/>`;
  return d+(o.ground!==false?`<ellipse cx="${n(x)}" cy="${n(y+2*s)}" rx="${n(50*s)}" ry="${n(7*s)}" fill="#FFFFFF" opacity=".9"/>`:'')}
 // 樹冠：三大團
 const blob=(cx,cy,r)=>`<path d="M${n(cx-r)} ${n(cy+r*.2)} Q${n(cx-r*1.1)} ${n(cy-r*.6)} ${n(cx-r*.4)} ${n(cy-r*.86)} Q${n(cx)} ${n(cy-r*1.22)} ${n(cx+r*.5)} ${n(cy-r*.86)} Q${n(cx+r*1.12)} ${n(cy-r*.5)} ${n(cx+r)} ${n(cy+r*.2)} Q${n(cx+r*.7)} ${n(cy+r*.8)} ${n(cx)} ${n(cy+r*.66)} Q${n(cx-r*.7)} ${n(cy+r*.8)} ${n(cx-r)} ${n(cy+r*.2)}Z" fill="url(#${g})"/>`;
 d+=blob(x-40*s,y-96*s,40*s)+blob(x+42*s,y-98*s,40*s)+blob(x,y-128*s,50*s);
 d+=[[-52,-118,6],[-14,-158,7],[28,-150,5],[56,-118,5],[-30,-140,4]].map(([dx,dy,r])=>`<circle cx="${n(x+dx*s)}" cy="${n(y+dy*s)}" r="${n(r*s)}" fill="${c3}" opacity=".8"/>`).join('');
 if(k==='spring')d+=Array.from({length:16},(_,i)=>{const r=rng(55+i);const a=r()*Math.PI*2,q=r();const cx=x+Math.cos(a)*q*72*s,cy=y-112*s+Math.sin(a)*q*44*s;return `<g transform="translate(${n(cx)} ${n(cy)})">${[0,72,144,216,288].map(t=>`<ellipse cx="0" cy="${n(-2.6*s)}" rx="${n(1.8*s)}" ry="${n(2.8*s)}" fill="${acc}" transform="rotate(${t})"/>`).join('')}<circle r="${n(1.4*s)}" fill="#FFF2A0"/></g>`}).join('');
 if(k==='summer')d+=[[-30,-104],[20,-120],[50,-92],[-6,-140]].map(([dx,dy])=>`<circle cx="${n(x+dx*s)}" cy="${n(y+dy*s)}" r="${n(3.6*s)}" fill="#FF8A6A"/><circle cx="${n(x+dx*s-1*s)}" cy="${n(y+dy*s-1*s)}" r="${n(1.2*s)}" fill="#FFFFFF" opacity=".6"/>`).join('');
 if(k==='autumn'){d+=Array.from({length:10},(_,i)=>{const r=rng(80+i);const cx=x+(r()-.5)*150*s,cy=y-120*s+r()*70*s;return `<path d="${leafP(cx,cy,4.4*s,r()*180)}" fill="${r()<.5?acc:'#FFD27A'}"/>`}).join('');
  if(o.fall!==false)d+=Array.from({length:7},(_,i)=>{const r=rng(90+i);const cx=x+(r()-.5)*190*s,cy=y-50*s+r()*46*s;return `<g${A('rd4dr',i*.7,5+r()*3)}><path d="${leafP(cx,cy,4.6*s,r()*180)}" fill="${['#F25A3A','#FFA84A','#FFD27A'][i%3]}"/></g>`}).join('')}
 return d}
// 一片葉子（rot 度）
const leafP=(x,y,r,rot=0)=>{const c=Math.cos(rot*D2R),si=Math.sin(rot*D2R);const P=(a,b)=>n(x+a*c-b*si)+' '+n(y+a*si+b*c);return `M${P(-r,0)} Q${P(-r*.2,-r*.9)} ${P(r,0)} Q${P(-r*.2,r*.9)} ${P(-r,0)}Z`};
// 棕櫚樹、仙人掌、針葉樹、小冰山
function palm9(x,y,s,lean=1){const g=uid('pm');let d=`<defs>${lg(g,[[0,'#7CD06A'],[1,'#3E9A48']])}</defs>`+shd(x+10*s*lean,y+2*s,22*s,3*s,.14);
 d+=`<path d="M${n(x-4*s)} ${n(y)} Q${n(x+4*s*lean)} ${n(y-50*s)} ${n(x+18*s*lean)} ${n(y-96*s)} L${n(x+24*s*lean)} ${n(y-94*s)} Q${n(x+12*s*lean)} ${n(y-50*s)} ${n(x+6*s)} ${n(y)}Z" fill="#B88A5A"/>`;
 for(let k=0;k<7;k++)d+=`<path d="M${n(x+4*s)} ${n(y-k*13*s-8*s)} h${n(8*s)}" stroke="#9A6A42" stroke-width="${n(1.6*s)}" transform="rotate(${-12*lean} ${n(x)} ${n(y)})"/>`;
 const tx=x+21*s*lean,ty=y-96*s;[[-60,-8],[-30,-20],[0,-24],[30,-20],[60,-6],[-80,10],[80,12]].forEach(([dx,dy])=>{d+=`<path d="M${n(tx)} ${n(ty)} Q${n(tx+dx*s*.5)} ${n(ty+dy*s-14*s)} ${n(tx+dx*s)} ${n(ty+dy*s+14*s)} Q${n(tx+dx*s*.5)} ${n(ty+dy*s-2*s)} ${n(tx)} ${n(ty)}Z" fill="url(#${g})"/>`});
 d+=`<circle cx="${n(tx-4*s)}" cy="${n(ty+4*s)}" r="${n(4*s)}" fill="#8A5A30"/><circle cx="${n(tx+4*s)}" cy="${n(ty+5*s)}" r="${n(4*s)}" fill="#9A6A3A"/>`;return d}
function cactus9(x,y,s,c='#5CB85A',fl=true){const g=uid('cc');const d2=mixc(c,'#000000',.2);let d=`<defs>${lg(g,[[0,mixc(c,'#FFFFFF',.25)],[1,d2]],1,0)}</defs>`+shd(x,y,20*s,3*s,.14);
 d+=`<path d="M${n(x-9*s)} ${n(y)} V${n(y-58*s)} Q${n(x-9*s)} ${n(y-70*s)} ${n(x)} ${n(y-70*s)} Q${n(x+9*s)} ${n(y-70*s)} ${n(x+9*s)} ${n(y-58*s)} V${n(y)}Z" fill="url(#${g})"/>`;
 d+=`<path d="M${n(x-8*s)} ${n(y-28*s)} H${n(x-18*s)} Q${n(x-24*s)} ${n(y-28*s)} ${n(x-24*s)} ${n(y-36*s)} V${n(y-48*s)} Q${n(x-24*s)} ${n(y-54*s)} ${n(x-19*s)} ${n(y-54*s)} Q${n(x-14*s)} ${n(y-54*s)} ${n(x-14*s)} ${n(y-48*s)} V${n(y-38*s)} H${n(x-8*s)}Z" fill="url(#${g})"/>`;
 d+=`<path d="M${n(x+8*s)} ${n(y-36*s)} H${n(x+16*s)} Q${n(x+22*s)} ${n(y-36*s)} ${n(x+22*s)} ${n(y-44*s)} V${n(y-56*s)} Q${n(x+22*s)} ${n(y-61*s)} ${n(x+18*s)} ${n(y-61*s)} Q${n(x+13*s)} ${n(y-61*s)} ${n(x+13*s)} ${n(y-56*s)} V${n(y-46*s)} H${n(x+8*s)}Z" fill="url(#${g})"/>`;
 d+=`<path d="M${n(x-3*s)} ${n(y-4*s)} V${n(y-62*s)}" stroke="#FFFFFF" stroke-width="${n(2*s)}" opacity=".35" stroke-linecap="round"/>`;
 for(let k=0;k<6;k++)d+=`<path d="M${n(x+(k%2?5:-5)*s)} ${n(y-(10+k*9)*s)} l${n((k%2?2:-2)*s)} ${n(-1.4*s)}" stroke="#FFF6C8" stroke-width="${n(1*s)}" stroke-linecap="round"/>`;
 if(fl)d+=`<g transform="translate(${n(x)} ${n(y-71*s)})">${[0,72,144,216,288].map(t=>`<ellipse cx="0" cy="${n(-3*s)}" rx="${n(2.4*s)}" ry="${n(3.4*s)}" fill="#FF8AB8" transform="rotate(${t})"/>`).join('')}<circle r="${n(2*s)}" fill="#FFE27A"/></g>`;
 return d}
function pine9(x,y,s,c='#4A9A6A',snow){let d=shd(x,y,16*s,3*s,.12)+R(x-2.4*s,y-12*s,4.8*s,12*s,'#8A5A3A');
 [[0,38,22],[14,30,17],[26,22,12]].forEach(([dy,h,w])=>{d+=`<path d="M${n(x-w*s)} ${n(y-(10+dy)*s)} L${n(x)} ${n(y-(10+dy+h)*s)} L${n(x+w*s)} ${n(y-(10+dy)*s)}Z" fill="${c}"/>`;if(snow)d+=`<path d="M${n(x-w*.45*s)} ${n(y-(10+dy+h*.55)*s)} L${n(x)} ${n(y-(10+dy+h)*s)} L${n(x+w*.45*s)} ${n(y-(10+dy+h*.55)*s)} Q${n(x)} ${n(y-(10+dy+h*.45)*s)} ${n(x-w*.45*s)} ${n(y-(10+dy+h*.55)*s)}Z" fill="#FFFFFF"/>`});return d}
const iceberg9=(x,y,s)=>`<path d="M${n(x-40*s)} ${n(y)} L${n(x-28*s)} ${n(y-30*s)} L${n(x-10*s)} ${n(y-44*s)} L${n(x+8*s)} ${n(y-34*s)} L${n(x+22*s)} ${n(y-50*s)} L${n(x+42*s)} ${n(y)}Z" fill="#F4FBFF"/><path d="M${n(x+8*s)} ${n(y-34*s)} L${n(x+22*s)} ${n(y-50*s)} L${n(x+42*s)} ${n(y)} H${n(x+10*s)}Z" fill="#C8E2F4"/><path d="M${n(x-28*s)} ${n(y-30*s)} L${n(x-10*s)} ${n(y-44*s)} L${n(x-14*s)} ${n(y-20*s)}Z" fill="#FFFFFF"/>`;
// 海浪
function waves9(W,y,s,c='#FFFFFF',op=.5,seed=1){const r=rng(seed);let d='';for(let k=0;k<14;k++){const x=-400+r()*(W+800),yy=y+r()*30*s;d+=`<path d="M${n(x)} ${n(yy)} q${n(8*s)} ${n(-5*s)} ${n(16*s)} 0 t${n(16*s)} 0" stroke="${c}" stroke-width="${n(2*s)}" fill="none" opacity="${op}" stroke-linecap="round"/>`}return d}
// 熱氣（溫泉）
const steam9=(x,y,s,k=0)=>`<g${A('rd4dr',k*.8,5)}>${[[0,0,8],[8,-14,6],[-4,-26,7],[6,-40,5]].map(([dx,dy,r])=>`<circle cx="${n(x+dx*s)}" cy="${n(y+dy*s)}" r="${n(r*s)}" fill="#FFFFFF" opacity=".55"/>`).join('')}</g>`;
// 小鳥（遠遠的）
const birds9=(x,y,s)=>[[0,0],[16,-8],[30,2]].map(([dx,dy])=>`<path d="M${n(x+dx*s-5*s)} ${n(y+dy*s)} Q${n(x+dx*s-2*s)} ${n(y+dy*s-4*s)} ${n(x+dx*s)} ${n(y+dy*s)} Q${n(x+dx*s+2*s)} ${n(y+dy*s-4*s)} ${n(x+dx*s+5*s)} ${n(y+dy*s)}" stroke="#6A6A9A" stroke-width="${n(1.6*s)}" fill="none" stroke-linecap="round"/>`).join('');
/* ===================== 題目物件 OBJ51（64×64 內容；install51() 登記成 ICONART['i:s51'+k]） =====================
 * 有現成的動物圖（ICONART 的 emoji 圖、AN 的全身角色）就借來用（getter，讀的時候才拿）；拿不到就畫自己的簡單版 */
const OBJ51=G.OBJ51={};const ON=G.OBJ51_NAME={};
const o64=(k,nm,f)=>{ON[k]=nm;Object.defineProperty(OBJ51,k,{enumerable:true,configurable:true,get:f})};
const sh64=(cx=32,rx=22)=>`<ellipse cx="${cx}" cy="60.5" rx="${rx}" ry="2.6" fill="#3A2A5A" opacity=".16"/>`;
const inner64=svg=>{const s=String(svg||'');const m=s.match(/viewBox="([^"]+)"/);const vb=m?m[1].split(/[\s,]+/).map(Number):[0,0,64,64];const body=s.replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
 const k=Math.min(64/vb[2],64/vb[3]);return `<g transform="translate(${n(32-(vb[0]+vb[2]/2)*k)} ${n(32-(vb[1]+vb[3]/2)*k)}) scale(${n(k*1000)/1000})">${body}</g>`};
const borrowIA=(e)=>{try{const IA=EV('ICONART');const v=IA&&IA[e];return v?inner64(v):''}catch(x){return ''}};
const borrowAN=(k,dy=0)=>{try{const AN=EV('AN');const v=AN&&AN[k];return v?`<g transform="translate(0 ${dy}) scale(.64)">${v}</g>`:''}catch(x){return ''}};
// --- 七大洲（單獨一塊，放大到 64×64）、台灣 ---
const BB9={};Object.keys(RINGS9).forEach(k=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;RINGS9[k].forEach(r=>r.forEach(([x,y])=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}));BB9[k]=[x0,y0,x1,y1]});
const contIcon=(k)=>{const C=S51.CONT[k];const gk=CG9[k]||'tw';let [x0,y0,x1,y1]=BB9[gk];if(k==='asia'){x1=Math.min(x1,330)}if(k==='namerica'){x0=Math.max(x0,10)}
 const kk=Math.min(54/(x1-x0),50/(y1-y0));const f=p=>[32+(p[0]-(x0+x1)/2)*kk,31+(p[1]-(y0+y1)/2)*kk];const d=RINGS9[gk].map(r=>ringPath(r,f)).join('');
 return sh64(32,22)+`<path d="${d}" fill="${C.d2}" transform="translate(0 1.6)" stroke="${C.d2}" stroke-width="1.6" stroke-linejoin="round"/><path d="${d}" fill="${C.c}" stroke="${C.c}" stroke-width="1.2" stroke-linejoin="round"/>`+(k==='antarctica'?`<path d="${d}" fill="none" stroke="#B8DCF2" stroke-width="1.4"/>`:'')};
// 南極洲用「從南極正上方往下看」的樣子（圓圓一大塊，才認得出來）
const antIcon=()=>{const f=p=>{const lon=(p[0]-180)*D2R,r=(90-(90-p[1])*-1)*0;const lat=90-p[1];const rr=(90+lat)*0.78;return [32+rr*Math.sin(lon),31-rr*Math.cos(lon)*-1]};
 const d=RINGS9.an.map(r=>ringPath(r,p=>{const lon=(p[0]-180)*D2R,lat=90-p[1];const rr=(90+lat)*.86;return [32+rr*Math.sin(lon),31+rr*Math.cos(lon)]})).join('');
 return sh64(32,22)+`<path d="${d}" fill="#CFE6F6" transform="translate(0 1.6)" stroke="#CFE6F6" stroke-width="2" stroke-linejoin="round"/><path d="${d}" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#B8DCF2" stroke-width="1"/><path d="M22 22 Q26 18 32 17" stroke="#E4F4FF" stroke-width="2" fill="none" stroke-linecap="round"/>`};
CK9.forEach(k=>o64(k,S51.CONT[k].n,()=>k==='antarctica'?antIcon():contIcon(k)));
o64('taiwan','台灣',()=>{const [x0,y0,x1,y1]=BB9.tw;const kk=46/(y1-y0);const f=p=>[32+(p[0]-(x0+x1)/2)*kk,31+(p[1]-(y0+y1)/2)*kk];const d=RINGS9.tw.map(r=>ringPath(r,f)).join('');
 return `<circle cx="32" cy="32" r="28" fill="#BFE6FA"/>${[[14,18],[48,46],[12,46]].map(([x,y])=>`<path d="M${x} ${y} q3 -2 6 0 t6 0" stroke="#FFFFFF" stroke-width="1.4" fill="none" opacity=".8"/>`).join('')}<path d="${d}" fill="#3E9A48" transform="translate(.8 1.4)"/><path d="${d}" fill="#6CC46A"/><path d="M30 20 L31.6 30 L29.6 40" stroke="#4A9A4A" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>${homePin(33,16,.6)}`});
o64('ocean','大海',()=>{const g=uid('oc');return `<defs>${lg(g,[[0,'#8FD4F8'],[1,'#3A8AD0']])}</defs><rect x="4" y="10" width="56" height="44" rx="14" fill="url(#${g})"/>${[18,30,42].map((y,k)=>`<path d="M${10+k*3} ${y} q5 -4 10 0 t10 0 t10 0" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')}<circle cx="16" cy="16" r="2" fill="#FFFFFF" opacity=".6"/>`});
o64('earth','地球',()=>inner64(S51.globe({lon:121,lat:14,pin:1})));
o64('earthday','地球一半亮一半暗',()=>inner64(S51.globe({lon:121,lat:14,night:1,sun:211})));
o64('map','世界地圖',()=>`${sh64()}<path d="M4 14 L22 10 L42 14 L60 10 V52 L42 56 L22 52 L4 56Z" fill="#E8F6FF"/><svg x="6" y="16" width="52" height="30" viewBox="0 0 360 180" preserveAspectRatio="none">${S51.worldMap(360,180,{pin:false})}</svg><path d="M22 10 V52 M42 14 V56" stroke="#BFD8EE" stroke-width="1.4"/><path d="M4 14 L22 10 L42 14 L60 10 V52 L42 56 L22 52 L4 56Z" fill="none" stroke="#C8925A" stroke-width="1.6" stroke-linejoin="round"/>`);
o64('globe','地球儀',()=>inner64(S51.globe({stand:1,lon:121,pin:1})));
o64('compass','指南針',()=>{const g=uid('cp');return `${sh64()}<defs>${rg(g,[[0,'#FFFFFF'],[1,'#E8EEF8']])}</defs><circle cx="32" cy="31" r="26" fill="#E8B040"/><circle cx="32" cy="31" r="21" fill="url(#${g})"/>${[0,90,180,270].map(a=>`<path d="M32 12 V16" stroke="#9AA4C8" stroke-width="2" transform="rotate(${a} 32 31)"/>`).join('')}<path d="M32 13 L37 31 H27Z" fill="#F0604A"/><path d="M32 49 L37 31 H27Z" fill="#8A9AB8"/><circle cx="32" cy="31" r="3" fill="#E8B040"/><circle cx="32" cy="4" r="3.4" fill="none" stroke="#E8B040" stroke-width="2"/><path d="M18 20 Q22 14 28 12" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>`});
o64('telescope','望遠鏡',()=>`${sh64()}<path d="M30 40 L20 58 M34 40 L44 58 M32 40 V58" stroke="#9A6A42" stroke-width="3" stroke-linecap="round"/>${scope9(32,30,-24,2.6)}`);
o64('balloon','熱氣球',()=>inner64(S51.BALLOON({noHero:1,noPet:1,still:1})));
// --- 地形、天氣 ---
o64('mountain','高山',()=>sh64(32,28)+mountain9(4,58,56,48,'#8ACB7A','#5A9A5A',false,4));
o64('snowpeak','有雪的高山',()=>sh64(32,28)+mountain9(4,58,56,52,'#9AA8C8','#6A7AA0',true,5));
o64('hill','小山',()=>sh64(32,26)+`<path d="M6 58 Q14 30 32 28 Q50 30 58 58Z" fill="#8ED07A"/><path d="M14 46 Q20 34 30 32" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>`);
o64('river','大河',()=>`<rect x="4" y="6" width="56" height="52" rx="10" fill="#A8DC88"/><path d="M14 6 Q30 18 22 30 Q14 44 34 58 H52 Q32 44 40 30 Q48 16 30 6Z" fill="#5AB4EC"/><path d="M24 12 Q32 20 28 28 M30 40 Q34 48 40 54" stroke="#FFFFFF" stroke-width="1.8" fill="none" opacity=".8" stroke-linecap="round"/>`);
o64('stream','小溪',()=>`<rect x="4" y="6" width="56" height="52" rx="10" fill="#B8E098"/><path d="M26 6 Q32 16 28 26 Q24 38 34 58 H40 Q30 38 34 26 Q38 16 32 6Z" fill="#7ECCF2"/>${[[14,20],[48,40],[12,48]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="3.4" fill="#C8C0CE"/>`).join('')}`);
o64('lake','湖',()=>`<rect x="4" y="6" width="56" height="52" rx="10" fill="#A8DC88"/><ellipse cx="32" cy="34" rx="22" ry="14" fill="#5AB4EC"/><ellipse cx="26" cy="30" rx="10" ry="3" fill="#FFFFFF" opacity=".4"/>${pine9(10,26,.4)+pine9(54,30,.36)}`);
o64('sea','大海',()=>`<rect x="4" y="6" width="56" height="52" rx="10" fill="#BFE6FA"/><rect x="4" y="28" width="56" height="30" rx="0" fill="#4AA2E0"/><rect x="4" y="48" width="56" height="10" rx="10" fill="#4AA2E0"/><circle cx="46" cy="18" r="6" fill="#FFE27A"/>${[36,46].map(y=>`<path d="M10 ${y} q5 -3 10 0 t10 0 t10 0 t10 0" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".8"/>`).join('')}`);
o64('island','島',()=>`<ellipse cx="32" cy="46" rx="28" ry="10" fill="#7ECCF2"/><ellipse cx="32" cy="42" rx="18" ry="6" fill="#F6E2B0"/>${palm9(30,42,.32,1)}`);
o64('volcano','火山',()=>sh64(32,28)+volcanoHill(32,58,58,44,.4,{}));
o64('lava','岩漿',()=>{const g=uid('lv');return `<defs>${lg(g,[[0,'#FFE27A'],[.5,'#FF9A4A'],[1,'#E0502E']])}</defs><rect x="6" y="14" width="52" height="40" rx="12" fill="#5A4A5A"/><path d="M10 30 Q20 22 30 30 T50 28 Q56 30 56 40 Q46 48 32 46 Q16 48 10 40Z" fill="url(#${g})"/><circle cx="24" cy="34" r="2" fill="#FFF6C8"/><circle cx="40" cy="36" r="1.6" fill="#FFF6C8"/>`});
o64('rock','石頭',()=>sh64(32,24)+`<path d="M10 56 Q6 40 18 32 Q26 22 40 26 Q56 30 56 46 Q56 58 40 58 H18Z" fill="#9A92A8"/><path d="M18 36 Q24 30 32 30" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".4" stroke-linecap="round"/><path d="M34 40 L40 46 M26 48 L30 44" stroke="#7A7288" stroke-width="1.4"/>`);
o64('onsen','溫泉',()=>`<ellipse cx="32" cy="46" rx="26" ry="11" fill="#A8A0B0"/><ellipse cx="32" cy="45" rx="21" ry="8" fill="#8AD8E4"/>${[20,32,44].map((x,k)=>`<path d="M${x} 34 Q${x-5} 26 ${x} 20 Q${x+5} 14 ${x} 6" stroke="#B8C8D8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}`);
o64('waterfall','瀑布',()=>`<rect x="4" y="6" width="56" height="52" rx="10" fill="#9A92A8"/><rect x="22" y="6" width="20" height="40" fill="#7ECCF2"/><path d="M26 10 V40 M32 8 V42 M38 10 V40" stroke="#FFFFFF" stroke-width="1.6" opacity=".7"/><ellipse cx="32" cy="48" rx="20" ry="8" fill="#5AB4EC"/><circle cx="22" cy="46" r="3" fill="#FFFFFF" opacity=".8"/><circle cx="42" cy="46" r="3" fill="#FFFFFF" opacity=".8"/>`);
o64('drop','小水滴',()=>`<g transform="translate(0 -2) scale(.64)">${dropAN('happy')}</g>`);
o64('snow','雪花',()=>`<g transform="translate(32 32)">${[0,60,120].map(a=>`<path d="M0 -24 V24 M-6 -18 L0 -12 L6 -18 M-6 18 L0 12 L6 18" stroke="#8ACBF0" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#FFFFFF" stroke="#8ACBF0" stroke-width="2"/></g>`);
o64('cloud','雲',()=>T(34,44,.4,`<path d="M-60 0 Q-62 -22 -38 -24 Q-30 -46 -6 -40 Q8 -58 30 -42 Q56 -46 56 -22 Q76 -18 70 0Z" fill="#FFFFFF" stroke="#C8DCF0" stroke-width="3"/>`));
o64('rain','下雨',()=>T(34,34,.4,`<path d="M-60 0 Q-62 -22 -38 -24 Q-30 -46 -6 -40 Q8 -58 30 -42 Q56 -46 56 -22 Q76 -18 70 0Z" fill="#C8D4E8"/>`)+[[20,44],[32,50],[44,44],[26,56],[40,58]].map(([x,y])=>`<path d="M${x} ${y-5} Q${x+3} ${y} ${x} ${y+2} Q${x-3} ${y} ${x} ${y-5}Z" fill="#5AB4EC"/>`).join(''));
const sun64=(glass)=>`<g transform="translate(32 32)">${Array.from({length:10},(_,k)=>`<path d="M0 -22 V-27" stroke="#FFCB4D" stroke-width="3.4" stroke-linecap="round" transform="rotate(${k*36})"/>`).join('')}<circle r="17" fill="#FFE27A"/><circle cx="-5" cy="-6" r="5" fill="#FFFFFF" opacity=".5"/>${glass?`<rect x="-14" y="-6" width="11" height="8" rx="3" fill="#3A3150"/><rect x="3" y="-6" width="11" height="8" rx="3" fill="#3A3150"/><path d="M-3 -3 H3" stroke="#3A3150" stroke-width="2"/><path d="M-6 8 Q0 12 6 8" stroke="#E0962A" stroke-width="2" fill="none" stroke-linecap="round"/>`:`<circle cx="-6" cy="-2" r="2" fill="#E0962A"/><circle cx="6" cy="-2" r="2" fill="#E0962A"/><path d="M-6 6 Q0 10 6 6" stroke="#E0962A" stroke-width="2" fill="none" stroke-linecap="round"/>`}</g>`;
o64('sun','太陽',()=>sun64(false));o64('sunno','太陽很亮（不要直接看）',()=>sun64(true));
o64('moon','月亮',()=>`<path d="M40 8 A24 24 0 1 0 56 46 A19 19 0 1 1 40 8Z" fill="#FFE27A"/><circle cx="30" cy="38" r="2" fill="#E0B040"/><path d="M26 45 Q30 48 34 45" stroke="#E0B040" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
o64('star','星星',()=>`<path d="${star5(32,33,26)}" fill="#FFE27A" stroke="#F2B23A" stroke-width="2" stroke-linejoin="round"/><path d="${star5(32,33,12)}" fill="#FFF6C8"/>`);
o64('trail','步道指標',()=>sh64(32,16)+`<rect x="29" y="14" width="6" height="46" rx="2" fill="#9A6A42"/><path d="M12 14 H44 L52 21 L44 28 H12Z" fill="#C8925A"/><path d="M52 32 H20 L12 39 L20 46 H52Z" fill="#B07A48"/><path d="M18 21 H40 M24 39 H46" stroke="#F2D8A8" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 3"/>`);
o64('jacket','外套',()=>`${sh64()}<path d="M22 10 H42 L56 18 L54 44 H48 V58 H16 V44 H10 L8 18Z" fill="#7EBCEE"/><path d="M32 12 V58" stroke="#5A9ADC" stroke-width="2"/><path d="M22 10 Q32 18 42 10" stroke="#FFFFFF" stroke-width="3" fill="none"/><path d="M12 28 H20 M44 28 H52" stroke="#5A9ADC" stroke-width="1.6"/>`);
o64('hat','遮陽帽',()=>`${sh64()}<ellipse cx="32" cy="42" rx="28" ry="9" fill="#F2D278"/><path d="M16 42 Q16 18 32 18 Q48 18 48 42Z" fill="#FFE29A"/><path d="M16 36 Q32 42 48 36 V40 Q32 46 16 40Z" fill="#FF8AB8"/><path d="M22 28 Q24 22 30 21" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/>`);
o64('bottle','水壺',()=>`${sh64(32,14)}<rect x="24" y="6" width="16" height="8" rx="3" fill="#4FC4AE"/><path d="M20 16 Q20 12 26 12 H38 Q44 12 44 16 V54 Q44 60 38 60 H26 Q20 60 20 54Z" fill="#7EC6F0"/><rect x="20" y="30" width="24" height="12" fill="#FFFFFF" opacity=".55"/><path d="M24 18 V52" stroke="#FFFFFF" stroke-width="2.4" opacity=".5" stroke-linecap="round"/><path d="M28 36 q4 -3 8 0" stroke="#5AB4EC" stroke-width="2" fill="none"/>`);
o64('car','車子',()=>`${sh64(32,26)}<path d="M6 46 V36 Q6 32 10 31 L18 30 L24 20 Q26 18 29 18 H40 Q43 18 45 21 L50 30 L56 31 Q60 32 60 36 V46Z" fill="#FF9A80"/><path d="M26 21 H34 V30 H20Z M37 21 H41 Q43 21 44 23 L47 30 H37Z" fill="#BFE6FA"/>${[18,48].map(x=>`<circle cx="${x}" cy="47" r="7" fill="#4A3E66"/><circle cx="${x}" cy="47" r="3" fill="#E8ECF8"/>`).join('')}`);
o64('shade','樹蔭',()=>`<ellipse cx="32" cy="54" rx="26" ry="6" fill="#5A9A5A" opacity=".35"/><rect x="29" y="30" width="6" height="24" rx="2" fill="#9A6A42"/><circle cx="32" cy="22" r="18" fill="#6CC46A"/><circle cx="24" cy="16" r="5" fill="#9ADC7A"/>`);
// --- 四個地方（小風景卡） ---
const card64=(bg,inner)=>{const g=uid('cd');return `<defs><clipPath id="${g}"><rect x="3" y="5" width="58" height="54" rx="10"/></clipPath></defs><g clip-path="url(#${g})">${bg}${inner}</g><rect x="3" y="5" width="58" height="54" rx="10" fill="none" stroke="#FFFFFF" stroke-width="2"/>`};
o64('desert','沙漠',()=>card64(R(0,0,64,64,'#FFE6B0')+`<circle cx="48" cy="16" r="7" fill="#FFCB4D"/><path d="M0 40 Q16 30 32 38 Q48 30 64 36 V64 H0Z" fill="#F2C86A"/><path d="M0 50 Q20 42 40 50 Q52 44 64 48 V64 H0Z" fill="#E0A848"/>`,cactus9(18,52,.4)));
o64('grass','草原',()=>card64(R(0,0,64,64,'#CFEAFA')+`<path d="M0 36 Q32 30 64 36 V64 H0Z" fill="#B8D878"/><path d="M0 48 Q30 42 64 48 V64 H0Z" fill="#9EC860"/>`,`<g transform="translate(44 40)"><rect x="-1.4" y="-16" width="2.8" height="16" fill="#9A6A42"/><path d="M-12 -16 Q0 -24 12 -16 Q0 -12 -12 -16Z" fill="#6AAE4A"/></g>`+[[10,52],[24,56],[52,56]].map(([x,y])=>`<path d="M${x} ${y} l-2 -6 M${x} ${y} l0 -7 M${x} ${y} l2 -6" stroke="#6AAE4A" stroke-width="1.4"/>`).join('')));
o64('rainforest','雨林',()=>card64(R(0,0,64,64,'#5CAE6A')+[[8,10,14],[30,6,16],[54,12,14],[16,30,12],[46,32,13]].map(([x,y,r],k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${['#3E9A48','#4AA85A','#2E8A48'][k%3]}"/>`).join('')+`<path d="M0 50 Q32 44 64 50 V64 H0Z" fill="#2E7A40"/>`,[[14,16],[34,22],[50,14]].map(([x,y])=>`<path d="M${x} ${y} v4" stroke="#BFE6FA" stroke-width="1.4" stroke-linecap="round"/>`).join('')+`<path d="M44 20 Q46 36 40 50" stroke="#2E6A3A" stroke-width="2" fill="none"/>`));
o64('icefield','冰原',()=>card64(R(0,0,64,64,'#DCEEFC')+`<path d="M0 38 Q32 32 64 38 V64 H0Z" fill="#FFFFFF"/><path d="M0 50 Q32 46 64 52 V64 H0Z" fill="#E4F2FC"/>`,iceberg9(44,40,.4)+[[10,12],[24,8],[52,10],[36,18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#FFFFFF"/>`).join('')));
// --- 動物、植物（能借就借） ---
function camel64(){const g=uid('c6');return `${sh64(32,24)}<defs>${rg(g,[[0,'#FFE8C4'],[.6,'#E8C08A'],[1,'#C8955A']],.4,.3,.8)}</defs><g transform="translate(-2 -4) scale(.68)">${camelAN('happy').replace(/<ellipse cx="50" cy="96"[^>]*\/>/,'')}</g>`}
o64('camel','駱駝',()=>camel64());
o64('cactus','仙人掌',()=>cactus9(32,58,.72,'#5CB85A',true));
o64('fennec','沙漠小狐狸',()=>`${sh64(32,18)}<path d="M14 10 L22 32 L30 26Z M50 10 L42 32 L34 26Z" fill="#F2C88A"/><path d="M17 14 L23 28 L27 25Z M47 14 L41 28 L37 25Z" fill="#FFC8C0"/><path d="M42 50 Q58 48 56 36" stroke="#F2C88A" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="56" cy="35" r="3" fill="#FFF4E2"/><path d="M22 58 Q20 44 32 42 Q44 44 42 58Z" fill="#F2C88A"/><ellipse cx="32" cy="34" rx="13" ry="11" fill="#F6D29A"/><ellipse cx="32" cy="40" rx="7" ry="5" fill="#FFF4E2"/>${eyes2(27,37,32,2.2,2.6)}<ellipse cx="32" cy="37.6" rx="2" ry="1.4" fill="#3A2A30"/>${cheek(23,38,2.4)}${cheek(41,38,2.4)}`);
o64('lizard','蜥蜴',()=>`${sh64(32,24)}<path d="M8 40 Q20 28 36 34 Q48 38 56 30 Q60 28 60 32 Q52 44 36 44 Q20 46 8 40Z" fill="#8CC85A"/><path d="M18 42 L14 50 M28 44 L30 52 M40 42 L44 50 M48 38 L54 44" stroke="#6AA84A" stroke-width="3" stroke-linecap="round"/><circle cx="54" cy="31" r="2" fill="#2A1E36"/><circle cx="54.6" cy="30.4" r=".7" fill="#FFFFFF"/>${[20,28,36].map(x=>`<circle cx="${x}" cy="36" r="1.6" fill="#FFE27A"/>`).join('')}`);
o64('zebra','斑馬',()=>borrowAN('zebra')||`${sh64(32,20)}<path d="M18 58 V42 M28 58 V44 M38 58 V44 M46 58 V42" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/><path d="M18 58 V42 M28 58 V44 M38 58 V44 M46 58 V42" stroke="#3A3150" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 3"/><ellipse cx="32" cy="40" rx="20" ry="10" fill="#FFFFFF"/>${[20,26,32,38,44].map(x=>`<path d="M${x} 31 Q${x+2} 40 ${x} 49" stroke="#3A3150" stroke-width="2.4" fill="none"/>`).join('')}<path d="M44 36 Q50 22 54 14 Q60 14 60 20 Q56 30 50 40Z" fill="#FFFFFF"/><path d="M47 30 L53 32 M49 24 L56 26" stroke="#3A3150" stroke-width="2"/><path d="M52 12 Q46 16 46 24" stroke="#3A3150" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="56" cy="17" r="1.6" fill="#2A1E36"/><ellipse cx="59" cy="22" rx="2.6" ry="2" fill="#5A5070"/>`);
o64('lion','獅子',()=>borrowIA('🦁')||`<circle cx="32" cy="32" r="24" fill="#E0962A"/><circle cx="32" cy="34" r="16" fill="#FFCB4D"/>${eyes2(26,38,31,2.2,2.6)}<ellipse cx="32" cy="38" rx="3" ry="2" fill="#7A4E2E"/>`);
o64('giraffe','長頸鹿',()=>borrowIA('🦒')||`<rect x="26" y="20" width="10" height="38" fill="#FFCB4D"/><ellipse cx="34" cy="16" rx="10" ry="7" fill="#FFCB4D"/>`);
o64('elephant','大象',()=>borrowIA('🐘')||`<ellipse cx="32" cy="38" rx="20" ry="16" fill="#A8B0C8"/>`);
o64('penguin','企鵝',()=>borrowIA('🐧')||`<ellipse cx="32" cy="36" rx="16" ry="22" fill="#3A3E5A"/><ellipse cx="32" cy="40" rx="11" ry="16" fill="#FFFFFF"/>`);
o64('monkey','猴子',()=>borrowIA('🐒')||borrowAN('monkey')||`<circle cx="32" cy="32" r="18" fill="#A8744E"/><ellipse cx="32" cy="36" rx="11" ry="9" fill="#F6D8B8"/>`);
o64('frog','樹蛙',()=>borrowIA('🐸')||`<ellipse cx="32" cy="38" rx="18" ry="14" fill="#6CC46A"/>`);
o64('sloth','樹懶',()=>borrowAN('sloth',2)||`<circle cx="32" cy="32" r="18" fill="#B89A7A"/>`);
o64('polarbear','北極熊',()=>borrowAN('polarbear',2)||`<circle cx="32" cy="34" r="20" fill="#FFFFFF" stroke="#C8DCF0" stroke-width="2"/>`);
o64('seal','海豹',()=>borrowAN('seal',2)||`<ellipse cx="32" cy="40" rx="22" ry="14" fill="#C8D4E8"/>`);
o64('toucan','大嘴鳥',()=>`${sh64(30,14)}<path d="M26 58 V48 M34 58 V48" stroke="#FF9A4A" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="30" cy="38" rx="12" ry="15" fill="#2E2A40"/><ellipse cx="30" cy="30" rx="8" ry="7" fill="#FFFFFF"/><path d="M34 22 Q52 18 60 28 Q56 34 36 32Z" fill="#FF9A4A"/><path d="M36 22 Q50 20 58 26" stroke="#FFE27A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 28 Q60 30 56 32" fill="#F25A3A"/><circle cx="30" cy="26" r="4" fill="#7ED8EC"/><circle cx="30" cy="26" r="2" fill="#2A1E36"/><circle cx="30.8" cy="25.2" r=".7" fill="#FFFFFF"/>`);
o64('fox','北極狐',()=>`${sh64(32,18)}<path d="M16 12 L22 30 L30 26Z M48 12 L42 30 L34 26Z" fill="#FFFFFF" stroke="#C8DCF0" stroke-width="1.4"/><path d="M42 52 Q60 50 56 36" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M22 58 Q20 44 32 42 Q44 44 42 58Z" fill="#FFFFFF" stroke="#C8DCF0" stroke-width="1.4"/><ellipse cx="32" cy="34" rx="13" ry="11" fill="#FFFFFF" stroke="#C8DCF0" stroke-width="1.4"/>${eyes2(27,37,32,2.2,2.6)}<ellipse cx="32" cy="38" rx="2" ry="1.4" fill="#3A2A30"/>${cheek(23,38,2.4)}${cheek(41,38,2.4)}`);
// --- 溫度計（只看紅線高低，沒有數字） ---
S51.thermo=(t=.5)=>{t=Math.max(0,Math.min(1,t));const top=12,bot=44,y=bot-(bot-top)*t;const col=t<.35?'#5AB4EC':t<.65?'#FFB84A':'#F0604A';
 return `${sh64(32,12)}<rect x="24" y="4" width="16" height="46" rx="8" fill="#FFFFFF" stroke="#C8D0E4" stroke-width="2"/><rect x="29" y="${n(y)}" width="6" height="${n(bot-y+6)}" fill="#F0604A"/><circle cx="32" cy="52" r="9" fill="#F0604A"/><circle cx="29.4" cy="49.6" r="2.6" fill="#FFFFFF" opacity=".6"/>${[14,22,30,38].map(yy=>`<path d="M40 ${yy} H44" stroke="#C8D0E4" stroke-width="1.6"/>`).join('')}<path d="M27 8 V40" stroke="#FFFFFF" stroke-width="1.6" opacity=".8"/>`+(t>.7?`<g transform="translate(51 14)"><circle r="5" fill="#FFCB4D"/>${[0,60,120,180,240,300].map(a=>`<path d="M0 -7 V-9" stroke="#FFCB4D" stroke-width="1.6" transform="rotate(${a})"/>`).join('')}</g>`:t<.3?`<g transform="translate(51 14)">${[0,60,120].map(a=>`<path d="M0 -6 V6" stroke="#8ACBF0" stroke-width="1.8" transform="rotate(${a})"/>`).join('')}</g>`:'')};
[1,2,3,4,5].forEach(k=>o64('thermo'+k,['很冷','冷','不冷不熱','熱','很熱'][k-1]+'的溫度計',()=>S51.thermo((k-1)/4*.9+.05)));
// --- 四季的樹 ---
S51.tree4=k=>{const s=bigTree9(50,92,.5,k,{fall:k==='autumn'});return s};
['spring','summer','autumn','winter'].forEach((k,i)=>o64('tree_'+k,['春天','夏天','秋天','冬天'][i]+'的樹',()=>`<g transform="translate(0 0) scale(.64)">${bigTree9(50,92,.52,k,{fall:false})}</g>`));
// --- 早上、中午、下午、晚上（小窗戶看出去的天空） ---
const win64=(sky,inner)=>{const g=uid('w6');return `<defs>${lg(g,sky)}<clipPath id="${g}c"><rect x="8" y="8" width="48" height="44" rx="6"/></clipPath></defs><rect x="5" y="5" width="54" height="50" rx="8" fill="#E8B884"/><g clip-path="url(#${g}c)"><rect x="8" y="8" width="48" height="44" fill="url(#${g})"/>${inner}<path d="M8 44 Q32 38 56 44 V52 H8Z" fill="#8ED07A"/></g><path d="M32 8 V52 M8 30 H56" stroke="#E8B884" stroke-width="3"/><rect x="3" y="54" width="58" height="5" rx="2.5" fill="#C8925A"/>`};
o64('morning','早上',()=>win64([[0,'#9ED2F6'],[1,'#FFE2C0']],`<circle cx="18" cy="40" r="7" fill="#FFD27A"/>`));
o64('noon','中午',()=>win64([[0,'#5CB8F0'],[1,'#BFE6FA']],`<circle cx="32" cy="16" r="8" fill="#FFE27A"/>`));
o64('afternoon','下午',()=>win64([[0,'#7EC6F0'],[1,'#FFF2C8']],`<circle cx="46" cy="26" r="7" fill="#FFCB4D"/>`));
o64('evening','晚上',()=>win64([[0,'#2A2A6E'],[1,'#5A5AA8']],`<path d="M44 12 A8 8 0 1 0 50 24 A6 6 0 1 1 44 12Z" fill="#FFE27A"/><circle cx="16" cy="16" r="1.2" fill="#FFFFFF"/><circle cx="24" cy="24" r="1" fill="#FFFFFF"/>`));
// --- 月份卡（80×100 完整 svg；數字由題型自己寫，這裡不畫字） ---
S51.monthCard=(m,o={})=>{const se=SEAS_OF(m);const c=S51.SEASON_C[se];const g=uid('mc');const bg=o.season?mixc(c,'#FFFFFF',.72):'#FFFFFF';
 return `<svg viewBox="0 0 80 100" ${o.a||''} aria-hidden="true"><defs>${lg(g,[[0,bg],[1,mixc(bg,'#E8E2F4',.4)]])}</defs><rect x="3" y="5" width="74" height="92" rx="10" fill="#000" opacity=".1"/><rect x="2" y="2" width="74" height="92" rx="10" fill="url(#${g})"/>
  <path d="M2 12 Q2 2 12 2 H66 Q76 2 76 12 V30 H2Z" fill="${c}"/><circle cx="20" cy="4" r="3" fill="#8A8EA8"/><circle cx="58" cy="4" r="3" fill="#8A8EA8"/>${MONTH_IC[m](39,17,1.05)}<rect x="10" y="40" width="58" height="46" rx="8" fill="#FFFFFF" opacity=".7"/></svg>`};
// --- A9 題庫用到的：😳 不好意思、🎡 摩天輪；T9 用到的：四季籃子 ---
o64('blush','不好意思的臉',()=>`<circle cx="32" cy="32" r="26" fill="#FFE4D4"/><circle cx="32" cy="32" r="26" fill="none" stroke="#F6C8B0" stroke-width="2"/>${eyes2(23,41,29,3.4,4)}<ellipse cx="18" cy="40" rx="6" ry="4" fill="#FF8FA8" opacity=".75"/><ellipse cx="46" cy="40" rx="6" ry="4" fill="#FF8FA8" opacity=".75"/><ellipse cx="32" cy="45" rx="3.4" ry="2.6" fill="#C8586A"/><path d="M14 18 Q18 12 24 12" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>`);
o64('ferris','摩天輪',()=>`${sh64(32,20)}<path d="M32 30 L18 60 M32 30 L46 60" stroke="#9AA4C8" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="30" r="22" fill="none" stroke="#B8A4F4" stroke-width="3"/>${Array.from({length:8},(_,k)=>{const a=k*45*D2R,x=32+22*Math.cos(a),y=30+22*Math.sin(a);return `<path d="M32 30 L${n(x)} ${n(y)}" stroke="#D8CCFA" stroke-width="1.4"/><rect x="${n(x-4)}" y="${n(y-2)}" width="8" height="7" rx="2" fill="${['#FF9AC8','#FFE27A','#7EC6F0','#86D88E'][k%4]}"/>`}).join('')}<circle cx="32" cy="30" r="4" fill="#FFCB4D"/>`);
const basket64=(k)=>{const c=S51.SEASON_C[k];return `${sh64(32,22)}<path d="M18 30 Q18 10 32 10 Q46 10 46 30" stroke="#C8925A" stroke-width="3.4" fill="none"/><path d="M8 30 H56 L50 56 Q49 59 46 59 H18 Q15 59 14 56Z" fill="#E8B070"/>${[14,22,30,38,46].map(x=>`<path d="M${x} 32 L${x+2} 58" stroke="#C8925A" stroke-width="1.2"/>`).join('')}<path d="M10 40 H54 M12 49 H52" stroke="#F6D0A0" stroke-width="1.6"/><rect x="6" y="27" width="52" height="6" rx="3" fill="${c}"/><g transform="translate(32 44)">${MONTH_IC[{spring:3,summer:7,autumn:10,winter:1}[k]](0,0,1.1)}</g>`};
['spring','summer','autumn','winter'].forEach((k,i)=>o64('basket_'+k,['春天','夏天','秋天','冬天'][i]+'的籃子',()=>basket64(k)));
// --- 動物的備用圖（遊戲裡借不到現成的圖時用；畫風同一套：頭大身體小、黑點眼加白亮點、粉紅腮紅） ---
const face64=(x,y,k=1,c='#2A1E36')=>eyes2(x-7*k,x+7*k,y,2.2*k,2.6*k,c)+cheek(x-11*k,y+5*k,2.6*k)+cheek(x+11*k,y+5*k,2.6*k);
const FB={
 lion:()=>`${sh64(32,20)}<circle cx="32" cy="30" r="24" fill="#E8962A"/>${Array.from({length:12},(_,k)=>{const a=k*30*D2R;return `<circle cx="${n(32+22*Math.cos(a))}" cy="${n(30+22*Math.sin(a))}" r="6" fill="#D8822A"/>`}).join('')}<circle cx="32" cy="32" r="16" fill="#FFCB4D"/><circle cx="20" cy="18" r="4" fill="#FFCB4D"/><circle cx="44" cy="18" r="4" fill="#FFCB4D"/>${face64(32,30,.9)}<ellipse cx="32" cy="37" rx="5" ry="3.6" fill="#FFF0C8"/><path d="M30 35.4 H34 L32 37.6Z" fill="#7A4E2E"/><path d="M29 39.4 Q32 41.6 35 39.4" stroke="#7A4E2E" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
 giraffe:()=>`${sh64(32,14)}<path d="M26 60 V40 M38 60 V40" stroke="#F2B840" stroke-width="5" stroke-linecap="round"/><ellipse cx="32" cy="42" rx="12" ry="8" fill="#FFCB4D"/><path d="M28 40 Q26 22 30 12 H38 Q40 24 38 40Z" fill="#FFCB4D"/>${[[30,30],[35,22],[33,36],[29,18]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.4" ry="2" fill="#E8962A"/>`).join('')}<ellipse cx="34" cy="12" rx="10" ry="8" fill="#FFCB4D"/><ellipse cx="38" cy="15" rx="6" ry="4.4" fill="#FFE8B0"/><path d="M29 5 V1 M35 5 V1" stroke="#C8822A" stroke-width="2" stroke-linecap="round"/><circle cx="29" cy="1" r="1.6" fill="#A8743E"/><circle cx="35" cy="1" r="1.6" fill="#A8743E"/><circle cx="31" cy="10" r="1.6" fill="#2A1E36"/><circle cx="31.6" cy="9.4" r=".6" fill="#FFF"/><ellipse cx="26" cy="13" rx="2" ry="1.3" fill="#FF9FB0" opacity=".6"/>`,
 elephant:()=>`${sh64(32,22)}<ellipse cx="14" cy="28" rx="11" ry="13" fill="#B8C0D8"/><ellipse cx="50" cy="28" rx="11" ry="13" fill="#B8C0D8"/><ellipse cx="14" cy="28" rx="7" ry="9" fill="#FFC8D4"/><ellipse cx="50" cy="28" rx="7" ry="9" fill="#FFC8D4"/><circle cx="32" cy="30" r="18" fill="#C8D0E4"/><path d="M28 36 Q26 50 32 56 Q36 58 38 54 Q34 50 36 38Z" fill="#C8D0E4"/>${face64(32,26,.9)}<path d="M24 18 Q28 14 34 14" stroke="#FFF" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`,
 penguin:()=>`${sh64(32,14)}<ellipse cx="32" cy="36" rx="16" ry="21" fill="#3A3E5A"/><ellipse cx="32" cy="40" rx="11" ry="15" fill="#FFFFFF"/><ellipse cx="32" cy="24" rx="12" ry="9" fill="#FFFFFF"/><path d="M16 34 Q10 44 14 48 Q18 44 18 38Z M48 34 Q54 44 50 48 Q46 44 46 38Z" fill="#3A3E5A"/>${face64(32,22,.8)}<path d="M29 27 L32 31 L35 27Z" fill="#FFB84A"/><path d="M25 57 h5 M34 57 h5" stroke="#FFB84A" stroke-width="3" stroke-linecap="round"/>`,
 monkey:()=>`${sh64(32,18)}<circle cx="13" cy="28" r="7" fill="#A8744E"/><circle cx="51" cy="28" r="7" fill="#A8744E"/><circle cx="13" cy="28" r="4" fill="#F6D8B8"/><circle cx="51" cy="28" r="4" fill="#F6D8B8"/><circle cx="32" cy="30" r="19" fill="#A8744E"/><path d="M20 32 Q20 20 28 22 Q32 18 36 22 Q44 20 44 32 Q44 44 32 44 Q20 44 20 32Z" fill="#F6D8B8"/>${face64(32,29,.85)}<ellipse cx="30.4" cy="35" rx=".9" ry=".7" fill="#7A4E2E"/><ellipse cx="33.6" cy="35" rx=".9" ry=".7" fill="#7A4E2E"/><path d="M28.6 38 Q32 41 35.4 38" stroke="#7A4E2E" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M32 11 Q30 6 34 6" stroke="#A8744E" stroke-width="2" fill="none" stroke-linecap="round"/>`,
 frog:()=>`${sh64(32,22)}<ellipse cx="32" cy="42" rx="22" ry="15" fill="#6CC46A"/><ellipse cx="32" cy="46" rx="14" ry="9" fill="#D8F4B8"/><circle cx="21" cy="26" r="8" fill="#6CC46A"/><circle cx="43" cy="26" r="8" fill="#6CC46A"/><circle cx="21" cy="26" r="5" fill="#FFFFFF"/><circle cx="43" cy="26" r="5" fill="#FFFFFF"/><circle cx="21.6" cy="26.6" r="2.8" fill="#2A1E36"/><circle cx="43.6" cy="26.6" r="2.8" fill="#2A1E36"/><circle cx="22.4" cy="25.6" r="1" fill="#FFF"/><circle cx="44.4" cy="25.6" r="1" fill="#FFF"/><path d="M24 40 Q32 46 40 40" stroke="#2E7A3A" stroke-width="1.8" fill="none" stroke-linecap="round"/>${cheek(17,38,3)}${cheek(47,38,3)}<path d="M12 56 q-4 2 -6 0 M52 56 q4 2 6 0" stroke="#4A9A4A" stroke-width="3" stroke-linecap="round" fill="none"/>`,
 sloth:()=>`${sh64(32,18)}<path d="M4 10 H60" stroke="#8A5A36" stroke-width="5" stroke-linecap="round"/><path d="M18 12 Q14 26 18 36 M46 12 Q50 26 46 36" stroke="#B89A7A" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="42" rx="16" ry="14" fill="#B89A7A"/><circle cx="32" cy="30" r="13" fill="#C8AC8C"/><ellipse cx="32" cy="31" rx="10" ry="8" fill="#F2E2C8"/><ellipse cx="27" cy="30" rx="3.6" ry="2.6" fill="#7A5A3E" transform="rotate(-15 27 30)"/><ellipse cx="37" cy="30" rx="3.6" ry="2.6" fill="#7A5A3E" transform="rotate(15 37 30)"/><circle cx="27" cy="30" r="1.4" fill="#1E1E2E"/><circle cx="37" cy="30" r="1.4" fill="#1E1E2E"/><ellipse cx="32" cy="33.4" rx="1.6" ry="1.1" fill="#5A3A2A"/><path d="M29.6 36 Q32 38 34.4 36" stroke="#5A3A2A" stroke-width="1.1" fill="none" stroke-linecap="round"/>${cheek(24,35,2.2)}${cheek(40,35,2.2)}`,
 polarbear:()=>`${sh64(32,20)}<circle cx="18" cy="18" r="6" fill="#F4F8FC"/><circle cx="46" cy="18" r="6" fill="#F4F8FC"/><circle cx="18" cy="18" r="3" fill="#D8E4F0"/><circle cx="46" cy="18" r="3" fill="#D8E4F0"/><ellipse cx="32" cy="48" rx="18" ry="12" fill="#F4F8FC" stroke="#D8E4F0" stroke-width="1.4"/><circle cx="32" cy="30" r="17" fill="#FFFFFF" stroke="#D8E4F0" stroke-width="1.4"/><ellipse cx="32" cy="36" rx="7" ry="5" fill="#F0F4FA"/>${face64(32,28,.8)}<ellipse cx="32" cy="34" rx="2.6" ry="1.8" fill="#2A1E36"/><path d="M29.6 37.6 Q32 39.6 34.4 37.6" stroke="#2A1E36" stroke-width="1.1" fill="none" stroke-linecap="round"/>`,
 seal:()=>`${sh64(32,24)}<path d="M8 46 Q8 30 26 28 Q40 22 46 34 Q52 46 58 48 Q60 54 52 54 H14 Q8 54 8 46Z" fill="#C8D4E8"/><path d="M50 50 L60 44 L60 56Z" fill="#AEBCD6"/><ellipse cx="30" cy="48" rx="12" ry="4" fill="#E4ECF8"/><circle cx="20" cy="36" r="2.4" fill="#2A1E36"/><circle cx="30" cy="34" r="2.4" fill="#2A1E36"/><circle cx="20.8" cy="35.2" r=".8" fill="#FFF"/><circle cx="30.8" cy="33.2" r=".8" fill="#FFF"/><ellipse cx="24" cy="40" rx="2" ry="1.4" fill="#5A5070"/>${cheek(15,41,2.4)}${cheek(34,39,2.4)}<path d="M18 44 L28 50" stroke="#AEBCD6" stroke-width="4" stroke-linecap="round"/>`};
['lion','giraffe','elephant','penguin','monkey','frog','sloth','polarbear','seal'].forEach(k=>{const d=Object.getOwnPropertyDescriptor(OBJ51,k);const nm=ON[k];
 const em={lion:'🦁',giraffe:'🦒',elephant:'🐘',penguin:'🐧',monkey:'🐒',frog:'🐸'}[k];const an={sloth:'sloth',polarbear:'polarbear',seal:'seal',monkey:'monkey'}[k];
 o64(k,nm,()=>(em&&borrowIA(em))||(an&&borrowAN(an,2))||FB[k]())});
S51.ANIMAL_FB=FB;
/* ===================== 51 地球是圓的（熱氣球在高空；秋天清晨出發） ===================== */
function sky(W,H,v='main'){const {P,s}=sc(W,H);const g=uid('sk');
 if(v==='out')return skyOut(W,H,s,P,g);
 if(v==='earth'||v==='night')return skyEarth(W,H,s,P,g,v);
 let d=skyBG(W,H,g,v==='rise'?'day':'dawn');
 // 上面淡淡的幾顆晨星（左上角；題目卡那一塊保持乾淨）
 if(v!=='rise')d+=stars9(W*.28,H,511,10,H*.22,.55);
 // 太陽在右上（小小的，柔和的光）
 d+=`<g${A('rd4tw',0,6)}><circle cx="${n(W*(P?.84:.88))}" cy="${n(H*(P?.2:.16))}" r="${n(46*s)}" fill="#FFF2C8" opacity=".45"/></g><circle cx="${n(W*(P?.84:.88))}" cy="${n(H*(P?.2:.16))}" r="${n(22*s)}" fill="#FFE8A0"/><circle cx="${n(W*(P?.84:.88)-6*s)}" cy="${n(H*(P?.2:.16)-6*s)}" r="${n(7*s)}" fill="#FFFFFF" opacity=".6"/>`;
 if(v==='rise'){// 穿過雲層往上飛：下面很遠很小的田、上面一層一層的雲
  const gy=H*(P?.86:.84);d+=`<defs>${lg(g+'f',[[0,'#CFE8C0'],[1,'#A8D49A']])}</defs>`+R(-400,gy,W+800,H-gy+10,`url(#${g}f)`);
  const r=rng(513);for(let k=0;k<30;k++){const x=-400+r()*(W+800),y=gy+r()*(H-gy),w=(30+r()*60)*s;d+=R(x,y,w,w*.3,['#E8D48A','#BFE0A0','#F2C88A','#9ED08A'][k%4],2*s,' opacity=".8"')}
  d+=cloudSea(W,H,gy-4*s,s*.8,'#FFFFFF','#E8EEF8',514);
  [[.1,.5,1.2],[.92,.44,1],[.3,.72,1.4],[.72,.68,1.2],[-.05,.3,.8],[1.05,.3,.9]].forEach(([x,y,k],i)=>d+=`<g${A('rd4dr',i*.9,9)}>${puff(W*x,H*y,s*k,'#FFFFFF','#DCE6F6',.95)}</g>`);
  d+=T(W*(P?.12:.1),H*(P?.2:.18),s*.2,S51.balloonIn({noHero:1,noPet:1,cols:['#FFD27A','#FFB870','#FF9AC8','#FFB870','#FFD27A']}))+T(W*(P?.82:.78),H*(P?.3:.26),s*.14,S51.balloonIn({noHero:1,noPet:1,cols:['#9ED8F6','#B8A4F4','#86D88E','#B8A4F4','#9ED8F6']}));
  d+=birds9(W*(P?.12:.2),H*.36,s);return d}
 // 主場景：雲上面，下面是彎彎的地球（藍色的海、綠色黃色的陸地、白白的雲絲）
 const ey=H*(P?.6:.56);d+=earthCurve(W,H,ey,s,{seed:51});
 d+=`<g${A('rd4dr',0,14)}>`+[[.1,ey+60*s,1],[.5,ey+110*s,1.3],[.86,ey+50*s,.9],[.3,ey+170*s,1.1],[.72,ey+150*s,1]].map(([x,y,k])=>`<ellipse cx="${n(W*x)}" cy="${n(y)}" rx="${n(90*k*s)}" ry="${n(7*s)}" fill="#FFFFFF" opacity=".7"/><ellipse cx="${n(W*x+40*s)}" cy="${n(y+10*s)}" rx="${n(60*k*s)}" ry="${n(5*s)}" fill="#FFFFFF" opacity=".5"/>`).join('')+'</g>';
 d+=cloudSea(W,H,H*(P?.93:.92),s*.7,'#FFFFFF','#E4EAF8',515);
 [[-.04,.62,.9],[1.04,.66,1],[.16,.86,.7],[.9,.84,.6]].forEach(([x,y,k],i)=>d+=`<g${A('rd4dr',i*1.2,10)}>${puff(W*x,H*y,s*k,'#FFFFFF','#E2E8F6',.95)}</g>`);
 // 遠遠的另外兩顆小熱氣球
 d+=T(W*(P?.1:.14),H*(P?.34:.3),s*.22,S51.balloonIn({noHero:1,noPet:1,cols:['#FFD27A','#FFB870','#FF9AC8','#FFB870','#FFD27A']}))+T(W*(P?.8:.7),H*(P?.5:.44),s*.15,S51.balloonIn({noHero:1,noPet:1,cols:['#9ED8F6','#B8A4F4','#86D88E','#B8A4F4','#9ED8F6']}));
 return d}
// 開場：秋天清晨的草地，熱氣球準備起飛（嘀嘀送來發光的地球儀）
function skyOut(W,H,s,P,g){let d=skyBG(W,H,g,'dawn');const gy=H*(P?.7:.66);
 d+=`<circle cx="${n(W*.86)}" cy="${n(gy-10*s)}" r="${n(60*s)}" fill="#FFE6B0" opacity=".6"/><circle cx="${n(W*.86)}" cy="${n(gy-10*s)}" r="${n(28*s)}" fill="#FFD890"/>`;
 // 遠山
 d+=`<path d="M-400 ${n(gy)} Q${n(W*.1)} ${n(gy-80*s)} ${n(W*.34)} ${n(gy-40*s)} Q${n(W*.56)} ${n(gy-96*s)} ${n(W*.8)} ${n(gy-46*s)} Q${n(W)} ${n(gy-70*s)} ${n(W+400)} ${n(gy-30*s)} V${n(gy)}Z" fill="#C8B8E8" opacity=".7"/>`;
 d+=`<path d="M-400 ${n(gy)} Q${n(W*.2)} ${n(gy-46*s)} ${n(W*.5)} ${n(gy-20*s)} Q${n(W*.8)} ${n(gy-50*s)} ${n(W+400)} ${n(gy-14*s)} V${n(gy)}Z" fill="#E8C8A8" opacity=".85"/>`;
 // 草地（秋天：黃綠）
 d+=`<defs>${lg(g+'g',[[0,'#C8DC8A'],[1,'#9EC46A']])}</defs>`+R(-400,gy,W+800,H-gy+10,`url(#${g}g)`);
 d+=`<path d="M-400 ${n(gy+40*s)} Q${n(W*.4)} ${n(gy+20*s)} ${n(W+400)} ${n(gy+50*s)}" stroke="#E0EAA8" stroke-width="${n(10*s)}" fill="none" opacity=".5"/>`;
 // 秋天的樹（橘、紅、黃）
 const tr=P?[[.06,.72,.55,'autumn'],[.9,.7,.5,'autumn']]:[[.03,.68,.7,'autumn'],[.14,.7,.5,'summer'],[.95,.69,.66,'autumn']];
 tr.forEach(([x,y,k,se])=>d+=bigTree9(W*x,H*y,s*k,se,{fall:false}));
 // 起飛的地方：木頭小平台、繩子綁著的大熱氣球（在左邊）
 const bx=W*(P?.32:.3),by=gy+(P?60:40)*s,bk=s*(P?1.25:1.35);
 d+=shd(bx,by+4*s,70*s,8*s,.16)+R(bx-80*s,by-4*s,160*s,10*s,'#C8925A',4*s)+R(bx-80*s,by-4*s,160*s,3*s,'#E8B884',2*s);
 d+=`<path d="M${n(bx-50*s)} ${n(by-4*s)} L${n(bx-70*s)} ${n(by+16*s)} M${n(bx+50*s)} ${n(by-4*s)} L${n(bx+70*s)} ${n(by+16*s)}" stroke="#B88A5A" stroke-width="${n(2*s)}"/>`;
 d+=T(bx-80*bk,by-216*bk,bk,S51.balloonIn({noHero:1,noPet:1,still:1}));
 // 籃子旁邊放著發光地球儀的小木箱
 d+=T(bx+(P?70:90)*s,by-6*s,s*(P?.7:.8),`${shd(0,4,30,4,.14)}<rect x="-26" y="-30" width="52" height="30" rx="4" fill="#E8B884"/><rect x="-26" y="-30" width="52" height="7" rx="3" fill="#C8925A"/><path d="M-26 -16 H26" stroke="#C8925A" stroke-width="2"/>`+`<g transform="translate(-24 -78) scale(.24)">${S51.globeIn({stand:1,lon:121})}</g>`);
 d+=flowers(-400,W+400,gy+(P?150:110)*s,s,517);
 return d}
// 從很高的地方看地球：一半亮一半暗（太陽在遠遠的右邊）；night：地球另一邊是晚上
function skyEarth(W,H,s,P,g,v){let d=skyBG(W,H,g,'space')+stars9(W,H,518,60,H,.85);
 const gx=W*(P?.46:.44),gy=H*(P?.52:.56),gr=(P?120:170)*s;
 if(v==='earth'){d+=`<g${A('rd4tw',0,5)}><circle cx="${n(W*(P?.88:.92))}" cy="${n(H*(P?.18:.3))}" r="${n(60*s)}" fill="#FFF2B0" opacity=".3"/></g><circle cx="${n(W*(P?.88:.92))}" cy="${n(H*(P?.18:.3))}" r="${n(30*s)}" fill="#FFE27A"/><circle cx="${n(W*(P?.88:.92)-9*s)}" cy="${n(H*(P?.18:.3)-9*s)}" r="${n(9*s)}" fill="#FFFFFF" opacity=".5"/>`;
  // 太陽的光（淡淡的線，照到地球亮的那一面）
  d+=[-1,0,1].map(k=>`<path d="M${n(W*(P?.82:.86))} ${n(H*(P?.2:.32)+k*24*s)} L${n(gx+gr*.9)} ${n(gy+k*50*s)}" stroke="#FFF6C8" stroke-width="${n(3*s)}" stroke-dasharray="${n(8*s)} ${n(10*s)}" opacity=".45" stroke-linecap="round"/>`).join('');
  d+=T(gx-gr,gy-gr,gr/100,S51.globeIn({lon:110,lat:12,night:1,sun:180,r:100,tw:true,pin:1}))}
 else{d+=`<g transform="translate(${n(W*(P?.82:.86))} ${n(H*(P?.16:.2))})"><circle r="${n(26*s)}" fill="#FFF6C8"/><circle cx="${n(10*s)}" cy="${n(-8*s)}" r="${n(22*s)}" fill="#3A3E8A"/></g>`;
  // 地球的晚上這一邊：彎彎的地平線、亮著燈的小房子、睡覺的小朋友窗戶
  const ey=H*(P?.66:.64);const Rr=(W+800)*1.1;d+=`<defs>${lg(g+'n',[[0,'#3A4A9A'],[1,'#22306A']])}</defs><circle cx="${n(W/2)}" cy="${n(ey+Rr)}" r="${n(Rr)}" fill="url(#${g}n)"/>`;
  d+=`<path d="M-400 ${n(ey+30*s)} Q${n(W/2)} ${n(ey-12*s)} ${n(W+400)} ${n(ey+30*s)}" stroke="#8A9AE8" stroke-width="${n(4*s)}" fill="none" opacity=".35"/>`;
  const r=rng(519);for(let k=0;k<(P?6:10);k++){const x=W*(.04+k/(P?6:10)*.92),y=ey+(40+r()*60)*s,c=['#FFB8D4','#B8A4F4','#9ED8F6','#FFD27A'][k%4];
   d+=T(x,y,s*(.8+r()*.3),`${shd(0,2,20,3,.2)}<path d="M-16 0 V-22 L0 -36 L16 -22 V0Z" fill="${c}" opacity=".9"/><path d="M-19 -20 L0 -38 L19 -20" stroke="${mixc(c,'#000000',.25)}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-8" y="-18" width="10" height="9" rx="2" fill="${k%3?'#FFE8A0':'#5A5AA8'}"/>${k%3?'':`<path d="M-6 -12 q2 -2 4 0" stroke="#FFE8A0" stroke-width="1" fill="none"/>`}`)}
  d+=`<g${A('rd4tw',1,3)}><path d="M${n(W*.2)} ${n(ey-30*s)} h${n(6*s)} l${n(-6*s)} ${n(6*s)} h${n(6*s)}" stroke="#C8C0FF" stroke-width="${n(2*s)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}
 return d}
/* ===================== 52 七大洲五大洋（熱氣球上看攤開的世界大地圖；沒有字） ===================== */
function mapScene(W,H,v='main'){const {P,s}=sc(W,H);const g=uid('mp');
 if(v==='out')return mapOut(W,H,s,P,g);
 let d=skyBG(W,H,g,v==='pole'?'winter':'day');
 if(v==='main'){// 地圖鋪在下面（像從天上往下看），四周有白白的雲邊；上面留給題目卡
  const mw=P?W*.96:Math.min(W*.92,H*1.55),mh=mw/2,mx=W/2-mw/2,my=P?H*.46:H*.36;
  d+=puff(W*.12,H*.16,s*.6,'#FFFFFF','#E2E8F6',.9)+puff(W*.9,H*.12,s*.5,'#FFFFFF','#E2E8F6',.85);
  d+=`<rect x="${n(mx-6*s)}" y="${n(my+4*s)}" width="${n(mw+12*s)}" height="${n(mh+8*s)}" rx="${n(16*s)}" fill="#2A4A8A" opacity=".18"/>`;
  d+=`<g transform="translate(${n(mx)} ${n(my)})">${S51.worldMap(mw,mh,{})}</g>`;
  d+=`<rect x="${n(mx)}" y="${n(my)}" width="${n(mw)}" height="${n(mh)}" rx="${n(10*s)}" fill="none" stroke="#FFFFFF" stroke-width="${n(5*s)}" opacity=".85"/>`;
  [[-.02,my+mh*.2,.8],[1.02,my+mh*.4,.9],[.08,my+mh*1.02,.7],[.94,my+mh*1.04,.8]].forEach(([x,y,k],i)=>d+=`<g${A('rd4dr',i,10)}>${puff(W*x,y,s*k,'#FFFFFF','#E2E8F6',.95)}</g>`);
  return d}
 if(v==='sea'){// 最大的太平洋（中間一大片藍）、左邊亞洲的海岸和台灣島、右邊美洲
  const hy=H*(P?.3:.34);d+=puff(W*.2,H*.12,s*.5,'#FFFFFF','#E2E8F6',.9);
  d+=`<defs>${lg(g+'s',[[0,'#7ECCF2'],[1,'#2E7CC8']])}</defs>`+R(-400,hy,W+800,H-hy+10,`url(#${g}s)`)+waves9(W,hy+30*s,s,'#FFFFFF',.5,521)+waves9(W,hy+160*s,s*1.3,'#FFFFFF',.4,522);
  d+=`<path d="M-400 ${n(hy)} H${n(W*.12)} Q${n(W*.08)} ${n(hy+80*s)} ${n(W*.04)} ${n(hy+160*s)} Q${n(-20*s)} ${n(H*.8)} -400 ${n(H)}Z" fill="#FFB870"/><path d="M-400 ${n(hy)} H${n(W*.1)} Q${n(W*.06)} ${n(hy+80*s)} ${n(W*.02)} ${n(hy+160*s)}" stroke="#FFFFFF" stroke-width="${n(4*s)}" fill="none" opacity=".5"/>`;
  // 台灣（島的形狀，放大）
  const tx=W*(P?.24:.2),ty=hy+(P?170:150)*s;const tw=ringPath(RINGS9.tw[0],p=>[tx+(p[0]-TWC[0])*26*s,ty+(p[1]-TWC[1])*26*s]);
  d+=`<ellipse cx="${n(tx)}" cy="${n(ty+4*s)}" rx="${n(36*s)}" ry="${n(54*s)}" fill="#BFF0FF" opacity=".5"/><path d="${tw}" fill="#3E9A48" transform="translate(${n(2*s)} ${n(3*s)})"/><path d="${tw}" fill="#6CC46A"/>`+homePin(tx+4*s,ty-50*s,s*1.3);
  d+=`<path d="M${W+400} ${n(hy)} H${n(W*.9)} Q${n(W*.95)} ${n(hy+90*s)} ${n(W*.98)} ${n(hy+180*s)} Q${n(W*1.02)} ${n(H*.8)} ${W+400} ${n(H)}Z" fill="#86D88E"/>`;
  // 鯨魚、小船
  d+=T(W*.56,hy+(P?260:220)*s,s*1.7,`<path d="M-30 0 Q-30 -20 0 -20 Q26 -20 30 -4 L44 -14 L42 2 L44 14 L30 6 Q20 14 0 14 Q-30 14 -30 0Z" fill="#5A7AC8"/><path d="M-26 4 Q0 14 24 6" fill="#BFD8F4"/><circle cx="-16" cy="-6" r="2.2" fill="#1E2A4A"/><circle cx="-15.4" cy="-6.6" r=".8" fill="#FFFFFF"/><g${A('rd4bob',0,2.4)}><path d="M-6 -22 Q-10 -36 -16 -38 M-6 -22 Q-4 -38 2 -40 M-6 -22 Q-8 -34 -6 -42" stroke="#BFEFFF" stroke-width="3" fill="none" stroke-linecap="round"/></g>`);
  return d}
 if(v==='asia'){// 亞洲很大很大：地圖放大到亞洲，亞洲發亮
  const mw=(P?3.4:2.3)*W,mh=mw/2,mx=W*(P?.5:.5)-mw*.74,my=H*(P?.56:.52)-mh*.25;
  d+=`<g transform="translate(${n(mx)} ${n(my)})">${S51.worldMap(mw,mh,{glow:'asia',dim:['europe','africa','oceania']})}</g>`;
  d+=puff(W*.08,H*.14,s*.5,'#FFFFFF','#E2E8F6',.9)+puff(W*.94,H*.2,s*.5,'#FFFFFF','#E2E8F6',.9);
  return d}
 // pole：南極洲白白的冰、企鵝、冰山
 const hy=H*(P?.44:.42);d+=stars9(W,H,523,6,H*.2,.5);
 d+=`<defs>${lg(g+'s',[[0,'#7EB8E8'],[1,'#4A8AC8']])}</defs>`+R(-400,hy,W+800,H-hy+10,`url(#${g}s)`);
 d+=iceberg9(W*.16,hy+12*s,s*1.6)+iceberg9(W*.86,hy+8*s,s*1.2);
 d+=`<path d="M-400 ${n(hy+90*s)} Q${n(W*.3)} ${n(hy+50*s)} ${n(W*.6)} ${n(hy+80*s)} Q${n(W*.85)} ${n(hy+60*s)} ${n(W+400)} ${n(hy+80*s)} V${n(H+10)} H-400Z" fill="#FFFFFF"/><path d="M-400 ${n(hy+140*s)} Q${n(W*.5)} ${n(hy+110*s)} ${n(W+400)} ${n(hy+150*s)} V${n(H+10)} H-400Z" fill="#E4F2FC"/>`;
 const r=rng(524);for(let k=0;k<(P?3:5);k++){const x=W*(.1+k*(P?.3:.2)),y=hy+(130+r()*60)*s;d+=T(x,y,s*(1.6+r()*.4),`${shd(0,2,12,2.4,.18)}<ellipse cx="0" cy="-16" rx="10" ry="15" fill="#3A3E5A"/><ellipse cx="0" cy="-13" rx="7" ry="11" fill="#FFFFFF"/><circle cx="-3" cy="-24" r="1.4" fill="#1E1E2E"/><circle cx="3" cy="-24" r="1.4" fill="#1E1E2E"/><path d="M-2 -21 L0 -18 L2 -21Z" fill="#FFB84A"/><path d="M-5 0 h4 M1 0 h4" stroke="#FFB84A" stroke-width="2.4" stroke-linecap="round"/>`)}
 return d}
// 開場：嘀嘀把發光的地球儀「攤開」變成地圖（左邊地球儀、右邊地圖，中間一道星光）
function mapOut(W,H,s,P,g){let d=skyBG(W,H,g,'dawn')+stars9(W,H,525,10,H*.2,.5);const gy=H*(P?.72:.7);
 d+=cloudSea(W,H,gy,s,'#FFFFFF','#E4EAF8',526);
 const gx=W*(P?.3:.26),gyy=H*(P?.36:.4),gr=(P?90:110)*s;d+=T(gx-gr,gyy-gr,gr/100,S51.globeIn({lon:121,r:100,pin:1}));
 const mw=P?W*.84:340*s,mh=mw/2,mx=W*(P?.08:.52),my=H*(P?.54:.3);
 d+=`<g transform="translate(${n(mx)} ${n(my)}) rotate(-4)"><rect x="${n(-4*s)}" y="${n(6*s)}" width="${n(mw+8*s)}" height="${n(mh)}" rx="${n(8*s)}" fill="#2A4A8A" opacity=".15"/>${S51.worldMap(mw,mh,{})}<rect width="${n(mw)}" height="${n(mh)}" rx="${n(8*s)}" fill="none" stroke="#FFFFFF" stroke-width="${n(4*s)}"/></g>`;
 d+=`<path d="M${n(gx+gr)} ${n(gyy)} Q${n((gx+mx)/2+gr/2)} ${n(gyy-80*s)} ${n(mx+10*s)} ${n(my+10*s)}" stroke="#FFF2A8" stroke-width="${n(5*s)}" fill="none" stroke-dasharray="${n(2*s)} ${n(12*s)}" stroke-linecap="round" opacity=".9"/>`;
 d+=[[.5,.2],[.62,.14],[.44,.3]].map(([x,y],i)=>`<g${A('rd4tw',i*.5,2.4)}><path d="${spark(W*x,H*y,8*s)}" fill="#FFF6C8"/></g>`).join('');
 return d}
/* ===================== 53 高山、河流和湖泊（雪山、山谷、小溪合成大河、大湖、流進大海） ===================== */
// 一條彎彎的河（從 (x0,y0) 流到 (x1,y1)，寬度從 w0 變 w1）
function riverP(pts,w0,w1,c='#5AB4EC',hi=true){const L=[],Rr=[];for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[Math.min(i+1,pts.length-1)],o=pts[Math.max(i-1,0)];const dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1;const w=(w0+(w1-w0)*i/(pts.length-1))/2;L.push([p[0]-dy/l*w,p[1]+dx/l*w]);Rr.push([p[0]+dy/l*w,p[1]-dx/l*w])}
 let d=`<path d="${ringPath(L.concat(Rr.reverse()))}" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
 if(hi)d+=`<path d="M${pts.map(p=>n(p[0])+' '+n(p[1])).join(' L')}" stroke="#FFFFFF" stroke-width="${n(Math.max(1.4,w1*.08))}" fill="none" opacity=".45" stroke-dasharray="${n(w1*.5)} ${n(w1*.7)}" stroke-linecap="round"/>`;return d}
const curve=(x0,y0,x1,y1,amp,cnt=10,ph=0)=>Array.from({length:cnt+1},(_,i)=>{const t=i/cnt;return [x0+(x1-x0)*t+Math.sin(t*Math.PI*2+ph)*amp*(1-t*.3),y0+(y1-y0)*t]});
function river(W,H,v='main'){const {P,s}=sc(W,H);const g=uid('rv');
 if(v==='out')return riverOut(W,H,s,P,g);
 let d=skyBG(W,H,g,v==='peak'?'pale':'day');
 if(v==='peak'){// 山頂的雪、雪慢慢化成小水滴流下來
  d+=puff(W*.86,H*.18,s*.5,'#FFFFFF','#E2E8F6',.9);
  d+=mountain9(-W*.1,H*1.02,W*(P?1.2:1.2),H*(P?.82:.86),'#A8B4D0','#7A8AB0',true,531);
  d+=mountain9(W*(P?.5:.62),H*1.02,W*.7,H*.5,'#9AC0A8','#6A9A80',false,532);
  d+=riverP(curve(W*(P?.46:.5),H*(P?.42:.4),W*(P?.6:.66),H*1.02,16*s,12,1),5*s,26*s,'#7ECCF2');
  d+=[[.44,.36],[.5,.5],[.56,.66]].map(([x,y],i)=>`<g${A('rd4bob',i*.4,2.4)}><path d="M${n(W*x)} ${n(H*y-8*s)} Q${n(W*x+5*s)} ${n(H*y)} ${n(W*x)} ${n(H*y+4*s)} Q${n(W*x-5*s)} ${n(H*y)} ${n(W*x)} ${n(H*y-8*s)}Z" fill="#9EE0FA"/></g>`).join('');
  d+=pine9(W*.12,H*.92,s*1.4,'#4A9A6A',true)+pine9(W*.22,H*.96,s*1.1,'#3E8A5E',true)+pine9(W*.84,H*.94,s*1.3);
  return d}
 if(v==='stream'){// 好幾條小溪合在一起變成大河
  d+=mountain9(-W*.2,H*.6,W*.7,H*.34,'#9ACB8A','#6A9A6A',true,533)+mountain9(W*.5,H*.6,W*.8,H*.4,'#A8B4D0','#7A8AB0',true,534);
  d+=`<defs>${lg(g+'g',[[0,'#A8DC88'],[1,'#7CC060']])}</defs>`+R(-400,H*.56,W+800,H*.46,`url(#${g}g)`);
  d+=riverP(curve(W*.08,H*.56,W*.44,H*.78,14*s,8,0),6*s,18*s)+riverP(curve(W*.5,H*.54,W*.48,H*.78,10*s,8,2),6*s,18*s)+riverP(curve(W*.9,H*.56,W*.54,H*.8,14*s,8,1),6*s,18*s);
  d+=riverP([[W*.5,H*.78],[W*.5,H*.86],[W*.46,H*.94],[W*.5,H*1.04]],40*s,70*s);
  d+=[[.2,.7],[.76,.72],[.32,.9],[.7,.92]].map(([x,y],i)=>`<ellipse cx="${n(W*x)}" cy="${n(H*y)}" rx="${n(12*s)}" ry="${n(8*s)}" fill="${['#B8B0C0','#9A92A8'][i%2]}"/>`).join('')+bush(W*.12,H*.98,s,'#6AB858',1)+bush(W*.9,H*.98,s,'#6AB858',1);
  return d}
 if(v==='lake'){// 大湖：四周有山和樹，湖上有小船和天鵝
  d+=mountain9(-W*.1,H*.56,W*.6,H*.3,'#A8B4D0','#7A8AB0',true,535)+mountain9(W*.42,H*.56,W*.72,H*.36,'#9ACB8A','#6A9A6A',false,536);
  d+=`<defs>${lg(g+'g',[[0,'#A8DC88'],[1,'#7CC060']])}${lg(g+'l',[[0,'#8AD4F6'],[1,'#4A9AE0']])}</defs>`+R(-400,H*.54,W+800,H*.48,`url(#${g}g)`);
  d+=`<ellipse cx="${n(W*.5)}" cy="${n(H*(P?.74:.72))}" rx="${n(W*(P?.7:.46))}" ry="${n(H*(P?.13:.15))}" fill="url(#${g}l)"/><ellipse cx="${n(W*.42)}" cy="${n(H*.66)}" rx="${n(W*.2)}" ry="${n(6*s)}" fill="#FFFFFF" opacity=".3"/>`;
  d+=riverP(curve(W*.2,H*.54,W*.3,H*.64,8*s,6,0),8*s,16*s);
  d+=T(W*.58,H*.72,s,`<path d="M-20 0 Q0 10 20 0 L16 -4 H-16Z" fill="#E8B884"/><path d="M0 -4 V-26 L12 -8Z" fill="#FFFFFF"/>`)+T(W*.36,H*.76,s,`<ellipse cx="0" cy="0" rx="10" ry="5" fill="#FFFFFF"/><path d="M6 -2 Q10 -14 4 -16 Q0 -16 2 -12" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M2 -14 L-2 -13" stroke="#FFB84A" stroke-width="2" stroke-linecap="round"/>`);
  [.04,.12,.88,.96].forEach((x,i)=>d+=pine9(W*x,H*(.88+i%2*.04),s*1.2));
  return d}
 if(v==='sea'){// 大河流進大海（河口、沙灘）
  d+=mountain9(-W*.2,H*.5,W*.6,H*.26,'#9ACB8A','#6A9A6A',false,537);
  d+=`<defs>${lg(g+'g',[[0,'#A8DC88'],[1,'#7CC060']])}${lg(g+'s',[[0,'#6EC4F2'],[1,'#3A92D8']])}</defs>`+R(-400,H*.48,W+800,H*.54,`url(#${g}g)`);
  d+=`<path d="M${n(W*.46)} ${n(H*1.02)} Q${n(W*.6)} ${n(H*.62)} ${n(W+400)} ${n(H*.5)} V${n(H+10)}Z" fill="url(#${g}s)"/><path d="M${n(W*.44)} ${n(H*1.02)} Q${n(W*.58)} ${n(H*.64)} ${n(W+400)} ${n(H*.52)}" stroke="#F6E2B0" stroke-width="${n(18*s)}" fill="none"/>`;
  d+=riverP(Array.from({length:12},(_,i)=>[W*.0+(W*.74)*i/11,H*.5+(H*.3)*i/11+Math.sin(i/1.6)*14*s]),14*s,70*s);
  d+=waves9(W,H*.62,s,'#FFFFFF',.5,538).replace(/M(-?[\d.]+) /g,(m,x)=>m)+T(W*.82,H*.7,s,`<path d="M-22 0 Q0 10 22 0 L18 -4 H-18Z" fill="#FF9A80"/><path d="M0 -4 V-30 L14 -8Z" fill="#FFFFFF"/>`);
  d+=`<circle cx="${n(W*.9)}" cy="${n(H*.16)}" r="${n(20*s)}" fill="#FFE27A"/>`+puff(W*.4,H*.14,s*.5,'#FFFFFF','#E2E8F6',.9);
  return d}
 // 主場景：遠方的雪山（台灣最高的山那樣尖尖的），山谷裡小溪變大河、流進大湖
 d+=puff(W*.08,H*.12,s*.5,'#FFFFFF','#E2E8F6',.9)+puff(W*.9,H*.1,s*.45,'#FFFFFF','#E2E8F6',.85);
 d+=mountain9(W*(P?-.3:-.06),H*.6,W*(P?.9:.46),H*(P?.32:.4),'#A8B4D0','#7A8AB0',true,539)+mountain9(W*(P?.3:.36),H*.6,W*(P?.9:.5),H*(P?.4:.48),'#9AA8C8','#6A7AA0',true,540)+mountain9(W*(P?.6:.7),H*.6,W*(P?.8:.46),H*(P?.26:.34),'#A8B4D0','#7A8AB0',true,541);
 d+=`<defs>${lg(g+'g',[[0,'#B8E098'],[1,'#86C866']])}${lg(g+'l',[[0,'#8AD4F6'],[1,'#4A9AE0']])}</defs><path d="M-400 ${n(H*.6)} Q${n(W*.3)} ${n(H*.54)} ${n(W*.6)} ${n(H*.6)} Q${n(W*.86)} ${n(H*.56)} ${n(W+400)} ${n(H*.6)} V${n(H+10)} H-400Z" fill="url(#${g}g)"/>`;
 d+=riverP(curve(W*(P?.5:.6),H*.6,W*(P?.34:.3),H*.84,24*s,10,.6),8*s,40*s);
 d+=`<ellipse cx="${n(W*(P?.3:.24))}" cy="${n(H*.9)}" rx="${n(W*(P?.36:.22))}" ry="${n(H*.07)}" fill="url(#${g}l)"/><ellipse cx="${n(W*(P?.24:.2))}" cy="${n(H*.88)}" rx="${n(W*.08)}" ry="${n(3*s)}" fill="#FFFFFF" opacity=".4"/>`;
 [[.05,.7],[.12,.66],[.9,.68],[.96,.72],[.76,.64]].forEach(([x,y],i)=>d+=pine9(W*x,H*y,s*(1+i%2*.2)));
 d+=bush(W*.62,H*.96,s,'#6AB858',1);
 return d}
// 開場：登山步道入口（木頭指標、步道、扶手；沒有字）
function riverOut(W,H,s,P,g){let d=skyBG(W,H,g,'day');d+=puff(W*.8,H*.14,s*.5,'#FFFFFF','#E2E8F6',.9);
 d+=mountain9(W*(P?-.2:.2),H*.62,W*(P?1.2:.7),H*.46,'#9AA8C8','#6A7AA0',true,542);
 d+=`<defs>${lg(g+'g',[[0,'#A8DC88'],[1,'#7CC060']])}</defs>`+R(-400,H*.6,W+800,H*.42,`url(#${g}g)`);
 // 步道（石階）往山裡去
 d+=`<path d="M${n(W*.4)} ${n(H*1.02)} Q${n(W*.46)} ${n(H*.8)} ${n(W*.52)} ${n(H*.62)} L${n(W*.56)} ${n(H*.62)} Q${n(W*.56)} ${n(H*.8)} ${n(W*.62)} ${n(H*1.02)}Z" fill="#E8D4B0"/>`;
 for(let k=0;k<8;k++){const t=k/8,y=H*(.64+t*.38),x0=W*(.52-t*.12),x1=W*(.56+t*.06);d+=`<path d="M${n(x0)} ${n(y)} H${n(x1)}" stroke="#C8A878" stroke-width="${n((1+t*2)*s)}"/>`}
 // 木頭指標（箭頭、小山、小人圖）
 d+=T(W*(P?.22:.32),H*.86,s*1.3,`${shd(0,2,14,3,.16)}<rect x="-3" y="-60" width="6" height="60" rx="2" fill="#9A6A42"/><path d="M-26 -58 H16 L26 -50 L16 -42 H-26Z" fill="#C8925A"/><path d="M-16 -46 L-10 -54 L-4 -46Z" fill="#FFFFFF"/><path d="M2 -50 H14" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/><path d="M26 -36 H-14 L-24 -28 L-14 -20 H26Z" fill="#B07A48"/><circle cx="6" cy="-31" r="2.4" fill="#FFFFFF"/><path d="M6 -29 V-24 M3 -27 H9 M6 -24 L4 -21 M6 -24 L8 -21" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>`);
 // 木頭扶手
 d+=`<path d="M${n(W*.64)} ${n(H*.98)} Q${n(W*.6)} ${n(H*.8)} ${n(W*.58)} ${n(H*.66)}" stroke="#9A6A42" stroke-width="${n(4*s)}" fill="none"/>`+[.96,.86,.76,.68].map((t,i)=>`<path d="M${n(W*(.64-i*.02))} ${n(H*t)} v${n(-16*s)}" stroke="#9A6A42" stroke-width="${n(4*s)}"/>`).join('');
 [[.06,.8],[.14,.76],[.86,.78],[.94,.82],[.74,.7]].forEach(([x,y],i)=>d+=pine9(W*x,H*y,s*(1.1+i%2*.2)));
 d+=flowers(-400,W+400,H*.96,s,543);return d}
/* ===================== 54 沙漠、草原、雨林和冰原（四個不一樣的地方） ===================== */
// 一個地方的風景（x0～x1 之間；k＝desert／grass／rain／ice）
function zone9(k,x0,x1,W,H,s,P,o={}){const g=uid('zn');const w=x1-x0,cx=(x0+x1)/2;let d='';const gy=o.gy||H*(P?.62:.6);const bx0=o.full?-400:x0,bx1=o.full?W+400:x1,bw=bx1-bx0;
 if(k==='desert'){d+=`<defs>${lg(g+'k',[[0,'#8ED0F4'],[1,'#FFE8B8']])}${lg(g+'d',[[0,'#F6D07A'],[1,'#E0A848']])}</defs>`+R(bx0,0,bw,H,`url(#${g}k)`);
  if(!o.noSun)d+=`<g${A('rd4tw',0,4)}><circle cx="${n(x0+w*.8)}" cy="${n(H*.16)}" r="${n(40*s)}" fill="#FFF2B0" opacity=".5"/></g><circle cx="${n(x0+w*.8)}" cy="${n(H*.16)}" r="${n(24*s)}" fill="#FFD84A"/>`;
  d+=`<path d="M${n(bx0)} ${n(gy)} Q${n(x0+w*.3)} ${n(gy-50*s)} ${n(x0+w*.6)} ${n(gy-10*s)} Q${n(x0+w*.8)} ${n(gy-36*s)} ${n(bx1)} ${n(gy-6*s)} V${n(H+10)} H${n(bx0)}Z" fill="#F2C86A"/>`;
  d+=`<path d="M${n(bx0)} ${n(gy+40*s)} Q${n(x0+w*.4)} ${n(gy+10*s)} ${n(bx1)} ${n(gy+50*s)} V${n(H+10)} H${n(bx0)}Z" fill="url(#${g}d)"/>`;
  d+=`<path d="M${n(x0+w*.1)} ${n(gy+70*s)} Q${n(x0+w*.3)} ${n(gy+60*s)} ${n(x0+w*.5)} ${n(gy+72*s)}" stroke="#FFF2C8" stroke-width="${n(2*s)}" fill="none" opacity=".6"/>`;
  d+=cactus9(x0+w*.18,gy+60*s,s*1.1)+cactus9(x0+w*.86,gy+40*s,s*.8,'#6CC46A',false);
  // 遠遠的綠洲（小水池＋棕櫚）
  d+=`<ellipse cx="${n(x0+w*.6)}" cy="${n(gy-4*s)}" rx="${n(26*s)}" ry="${n(5*s)}" fill="#7ECCF2"/>`+palm9(x0+w*.66,gy-4*s,s*.4,1);
  if(o.camel!==false)d+=T(x0+w*.5,gy+120*s,s*.7,`${shd(0,2,26,3,.16)}<path d="M-26 -16 Q-28 -30 -16 -30 Q-14 -44 -6 -44 Q2 -44 2 -32 Q6 -30 10 -32 Q12 -44 18 -44 Q26 -44 24 -30 Q32 -26 30 -14 Q26 -6 2 -6 Q-24 -6 -26 -16Z" fill="#E8C08A"/><path d="M-20 -8 V0 M-10 -8 V0 M14 -8 V0 M22 -8 V0" stroke="#C8955A" stroke-width="4" stroke-linecap="round"/><path d="M26 -22 Q34 -30 32 -42 L40 -44 Q42 -30 32 -16Z" fill="#E8C08A"/><ellipse cx="38" cy="-46" rx="7" ry="5" fill="#E8C08A"/><circle cx="40" cy="-47" r="1.2" fill="#3A2A30"/>`)}
 if(k==='grass'){d+=`<defs>${lg(g+'k',[[0,'#8ED4F6'],[1,'#E2F6FF']])}${lg(g+'d',[[0,'#C8E07A'],[1,'#9EC85A']])}</defs>`+R(bx0,0,bw,H,`url(#${g}k)`);
  d+=puff(x0+w*.3,H*.16,s*.4,'#FFFFFF','#E2E8F6',.9);
  d+=`<path d="M${n(bx0)} ${n(gy)} Q${n(x0+w*.5)} ${n(gy-20*s)} ${n(bx1)} ${n(gy)} V${n(H+10)} H${n(bx0)}Z" fill="url(#${g}d)"/>`;
  // 金合歡樹（平平的樹冠）
  const at=(x,y,k2)=>T(x,y,s*k2,`${shd(0,2,36,4,.14)}<path d="M-3 0 L-2 -40 Q-14 -50 -24 -54 M-2 -40 Q8 -52 18 -56 M-2 -30 L3 -30 L4 0Z" stroke="#8A5A36" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-50 -56 Q-40 -74 0 -72 Q40 -74 50 -56 Q30 -50 0 -52 Q-30 -50 -50 -56Z" fill="#6AAE4A"/><path d="M-36 -64 Q-10 -72 14 -68" stroke="#9ADC7A" stroke-width="3" fill="none" stroke-linecap="round"/>`);
  d+=at(x0+w*.7,gy+10*s,1.1)+at(x0+w*.16,gy-4*s,.6);
  const r=rng(544);for(let i=0;i<14;i++){const x=x0+r()*w,y=gy+20*s+r()*(H-gy-30*s);d+=`<path d="M${n(x)} ${n(y)} l${n(-3*s)} ${n(-10*s)} M${n(x)} ${n(y)} l0 ${n(-12*s)} M${n(x)} ${n(y)} l${n(3*s)} ${n(-10*s)}" stroke="#7AAE4A" stroke-width="${n(1.6*s)}"/>`}
  // 小水塘（動物跟著水和草搬家）
  d+=`<ellipse cx="${n(x0+w*.36)}" cy="${n(gy+90*s)}" rx="${n(40*s)}" ry="${n(9*s)}" fill="#7ECCF2"/><ellipse cx="${n(x0+w*.32)}" cy="${n(gy+88*s)}" rx="${n(14*s)}" ry="${n(2.4*s)}" fill="#FFFFFF" opacity=".5"/>`}
 if(k==='rain'){d+=`<defs>${lg(g+'k',[[0,'#7AB89A'],[1,'#B8E0C8']])}</defs>`+R(bx0,0,bw,H,`url(#${g}k)`);
  const r=rng(545);for(let i=0;i<(o.full?20:12);i++){const x=bx0+r()*bw,y=r()*H*.5;d+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n((30+r()*40)*s)}" fill="${['#3E9A48','#4AA85A','#2E8A48','#5CB85A'][i%4]}"/>`}
  for(let i=0;i<4;i++){const x=x0+w*(.1+i*.27);d+=`<path d="M${n(x)} ${n(H+10)} V${n(H*.2)}" stroke="#7A5A3A" stroke-width="${n(12*s)}"/><path d="M${n(x)} ${n(H*.4)} Q${n(x+20*s)} ${n(H*.55)} ${n(x+6*s)} ${n(H*.7)}" stroke="#4A8A3A" stroke-width="${n(3*s)}" fill="none"/>`}
  d+=`<path d="M${n(bx0)} ${n(gy+20*s)} Q${n(x0+w*.5)} ${n(gy)} ${n(bx1)} ${n(gy+20*s)} V${n(H+10)} H${n(bx0)}Z" fill="#3E8A48"/>`;
  for(let i=0;i<6;i++){const x=x0+w*(.08+i*.17),y=gy+(40+(i%2)*30)*s;d+=`<path d="M${n(x)} ${n(y)} Q${n(x-24*s)} ${n(y-20*s)} ${n(x-30*s)} ${n(y-6*s)} M${n(x)} ${n(y)} Q${n(x+24*s)} ${n(y-24*s)} ${n(x+32*s)} ${n(y-8*s)} M${n(x)} ${n(y)} Q${n(x)} ${n(y-30*s)} ${n(x+4*s)} ${n(y-36*s)}" stroke="#5CB85A" stroke-width="${n(7*s)}" fill="none" stroke-linecap="round"/>`}
  // 雨（天天下雨）
  d+=`<g${A('rd4dr',0,3)}>`+Array.from({length:22},(_,i)=>{const rr=rng(546+i);const x=x0+rr()*w,y=rr()*H*.8;return `<path d="M${n(x)} ${n(y)} l${n(-2*s)} ${n(8*s)}" stroke="#D8F0FF" stroke-width="${n(1.6*s)}" stroke-linecap="round" opacity=".8"/>`}).join('')+'</g>';
  d+=T(x0+w*.62,H*.36,s,`<circle r="7" fill="#FF8A4A"/><path d="M4 -2 Q16 -6 20 2 Q12 4 4 2Z" fill="#FFCB4D"/><circle cx="-2" cy="-2" r="1.6" fill="#2A1E36"/>`)}
 if(k==='ice'){d+=`<defs>${lg(g+'k',[[0,'#A8C8EC'],[1,'#EAF4FC']])}</defs>`+R(bx0,0,bw,H,`url(#${g}k)`);
  // 極光（淡淡的）
  d+=`<path d="M${n(bx0)} ${n(H*.18)} Q${n(x0+w*.3)} ${n(H*.08)} ${n(x0+w*.6)} ${n(H*.2)} T${n(bx1)} ${n(H*.14)}" stroke="#A8F0D0" stroke-width="${n(14*s)}" fill="none" opacity=".35" stroke-linecap="round"/>`;
  d+=iceberg9(x0+w*.3,gy,s*1.4)+iceberg9(x0+w*.8,gy+6*s,s);
  d+=`<path d="M${n(bx0)} ${n(gy)} Q${n(x0+w*.5)} ${n(gy-12*s)} ${n(bx1)} ${n(gy)} V${n(H+10)} H${n(bx0)}Z" fill="#FFFFFF"/><path d="M${n(bx0)} ${n(gy+60*s)} Q${n(x0+w*.5)} ${n(gy+40*s)} ${n(bx1)} ${n(gy+70*s)} V${n(H+10)} H${n(bx0)}Z" fill="#E4F2FC"/>`;
  d+=`<ellipse cx="${n(x0+w*.64)}" cy="${n(gy+100*s)}" rx="${n(40*s)}" ry="${n(8*s)}" fill="#8ACBF0"/>`;
  d+=`<g${A('rd4dr',0,6)}>`+Array.from({length:16},(_,i)=>{const rr=rng(547+i);return `<circle cx="${n(x0+rr()*w)}" cy="${n(rr()*H*.9)}" r="${n((1.4+rr()*2)*s)}" fill="#FFFFFF"/>`}).join('')+'</g>'}
 return d}
function biome(W,H,v='main'){const {P,s}=sc(W,H);const g=uid('bm');
 if(['desert','grass','rain','ice'].includes(v))return zone9(v,0,W,W,H,s*(P?1.2:1.4),P,{full:1,gy:H*(P?.6:.58)});
 if(v==='out'){// 熱氣球從高空看到四種顏色的大地（沙漠黃、草原綠、雨林深綠、冰原白）
  let d=skyBG(W,H,g,'day');const gy=H*(P?.52:.5);const cols=['#F2C86A','#B8D878','#3E9A48','#FFFFFF'];
  const xs=[-400,W*.25,W*.5,W*.75,W+400];for(let i=0;i<4;i++)d+=`<path d="M${n(xs[i])} ${n(gy+(i%2)*6*s)} L${n(xs[i+1])} ${n(gy+((i+1)%2)*6*s)} V${n(H+10)} H${n(xs[i])}Z" fill="${cols[i]}"/>`;
  d+=`<path d="M-400 ${n(gy)} H${n(W+400)}" stroke="#FFFFFF" stroke-width="${n(3*s)}" opacity=".5"/>`;
  [[.1,0],[.38,1],[.62,2],[.88,3]].forEach(([x,k])=>{const y=gy+(P?120:90)*s;if(k===0)d+=cactus9(W*x,y,s*.6);if(k===1)d+=bush(W*x,y,s*.6,'#7AAE4A');if(k===2)d+=gtree(W*x,y,s*.5,1);if(k===3)d+=iceberg9(W*x,y,s*.6)});
  d+=[0,1,2].map(i=>puff(W*(.2+i*.3),gy+(30+i*40)*s,s*.4,'#FFFFFF','#E2E8F6',.7)).join('');
  return d}
 // 主場景：四個地方排在一起（左到右：沙漠、草原、雨林、冰原）；直放時排成兩排兩列
 let d='';
 if(!P){const xs=[-400,W*.25,W*.5,W*.75,W+400];['desert','grass','rain','ice'].forEach((k,i)=>{d+=`<g clip-path="url(#${g}c${i})"><defs><clipPath id="${g}c${i}"><rect x="${n(xs[i])}" y="0" width="${n(xs[i+1]-xs[i])}" height="${H}"/></clipPath></defs>${zone9(k,xs[i],xs[i+1],W,H,s,P,{noSun:k==='desert'&&false,camel:false})}</g>`});
  d+=[1,2,3].map(i=>`<path d="M${n(W*i/4)} 0 V${H}" stroke="#FFFFFF" stroke-width="${n(5*s)}" opacity=".85"/>`).join('')}
 else{const cells=[['desert',-400,W/2,0,H/2],['grass',W/2,W+400,0,H/2],['rain',-400,W/2,H/2,H],['ice',W/2,W+400,H/2,H]];
  cells.forEach(([k,x0,x1,y0,y1],i)=>{d+=`<defs><clipPath id="${g}c${i}"><rect x="${n(x0)}" y="${n(y0)}" width="${n(x1-x0)}" height="${n(y1-y0)}"/></clipPath></defs><g clip-path="url(#${g}c${i})"><g transform="translate(0 ${n(y0)})">${zone9(k,x0,x1,W,H/2,s*.7,false,{gy:H/2*.56,camel:false})}</g></g>`});
  d+=`<path d="M${n(W/2)} 0 V${H} M-400 ${n(H/2)} H${W+400}" stroke="#FFFFFF" stroke-width="${n(5*s)}" opacity=".85"/>`}
 return d}
/* ===================== 55 火山和四季（火山島：溫和的火山、冒熱氣的溫泉、一棵會變四季的大樹；季完結） =====================
 * 火山只畫遠遠的、山頂一點點橘光和白白的煙；溫泉旁邊放「大人先試」的小木牌（畫手的圖，沒有字） */
const SEASONSKY={spring:'day',summer:'day',autumn:'dusk',winter:'winter'};
function volcanoHill(x,y,w,h,s,o={}){const g=uid('vh');let d=`<defs>${lg(g,[[0,'#B89A88'],[.5,'#9A7A6E'],[1,'#7A6A70']])}${rg(g+'l',[[0,'#FFE27A'],[.5,'#FF9A4A'],[1,'#FF7A4A',0]],.5,.5,.5)}</defs>`;
 d+=`<path d="M${n(x-w/2)} ${n(y)} Q${n(x-w*.2)} ${n(y-h*.55)} ${n(x-w*.1)} ${n(y-h)} H${n(x+w*.1)} Q${n(x+w*.2)} ${n(y-h*.55)} ${n(x+w/2)} ${n(y)}Z" fill="url(#${g})"/>`;
 d+=`<path d="M${n(x+w*.1)} ${n(y-h)} Q${n(x+w*.2)} ${n(y-h*.55)} ${n(x+w/2)} ${n(y)} H${n(x+w*.2)} Q${n(x+w*.14)} ${n(y-h*.5)} ${n(x+w*.1)} ${n(y-h)}Z" fill="#5A4A5A" opacity=".2"/>`;
 // 山腳的綠
 d+=`<path d="M${n(x-w/2)} ${n(y)} Q${n(x-w*.34)} ${n(y-h*.28)} ${n(x-w*.18)} ${n(y-h*.36)} Q${n(x-w*.1)} ${n(y-h*.2)} ${n(x)} ${n(y-h*.3)} Q${n(x+w*.12)} ${n(y-h*.18)} ${n(x+w*.22)} ${n(y-h*.34)} Q${n(x+w*.36)} ${n(y-h*.26)} ${n(x+w/2)} ${n(y)}Z" fill="${o.foot||'#7CC060'}"/>`;
 if(o.snow)d+=`<path d="M${n(x-w*.13)} ${n(y-h*.86)} Q${n(x-w*.1)} ${n(y-h)} ${n(x)} ${n(y-h)} Q${n(x+w*.1)} ${n(y-h)} ${n(x+w*.13)} ${n(y-h*.86)} Q${n(x+w*.06)} ${n(y-h*.8)} ${n(x)} ${n(y-h*.88)} Q${n(x-w*.06)} ${n(y-h*.8)} ${n(x-w*.13)} ${n(y-h*.86)}Z" fill="#FFFFFF"/>`;
 // 山頂一點點橘光（岩漿在很深的地底下）、白白的煙
 d+=`<ellipse cx="${n(x)}" cy="${n(y-h)}" rx="${n(w*.1)}" ry="${n(4*s)}" fill="#FF8A4A"/><g${A('rd4tw',0,3)}><ellipse cx="${n(x)}" cy="${n(y-h)}" rx="${n(w*.16)}" ry="${n(12*s)}" fill="url(#${g}l)" opacity=".6"/></g>`;
 d+=`<g${A('rd4dr',0,8)}>${[[0,-14,12],[10,-30,14],[-4,-48,16],[12,-66,13]].map(([dx,dy,r])=>`<circle cx="${n(x+dx*s)}" cy="${n(y-h+dy*s)}" r="${n(r*s)}" fill="#FFFFFF" opacity=".7"/>`).join('')}</g>`;
 return d}
function onsenPool(x,y,w,s,o={}){const g=uid('os');let d=`<defs>${rg(g,[[0,'#C8F2F4'],[.6,'#8AD8E4'],[1,'#5ABCD0']],.45,.4,.6)}</defs>`;
 // 石頭圍起來的溫泉池
 d+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w/2+10*s)}" ry="${n(w*.2+8*s)}" fill="#A8A0B0"/>`;
 const r=rng(551);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;d+=`<ellipse cx="${n(x+Math.cos(a)*(w/2+6*s))}" cy="${n(y+Math.sin(a)*(w*.2+5*s))}" rx="${n((10+r()*5)*s)}" ry="${n((7+r()*3)*s)}" fill="${['#B8B0C0','#9A92A8','#C8C0CE'][k%3]}"/>`}
 d+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w/2)}" ry="${n(w*.2)}" fill="url(#${g})"/><path d="M${n(x-w*.3)} ${n(y-w*.06)} Q${n(x-w*.1)} ${n(y-w*.12)} ${n(x+w*.1)} ${n(y-w*.08)}" stroke="#FFFFFF" stroke-width="${n(2.4*s)}" fill="none" opacity=".6" stroke-linecap="round"/>`;
 d+=steam9(x-w*.2,y-w*.12,s,0)+steam9(x+w*.15,y-w*.14,s*1.1,1)+(o.big?steam9(x,y-w*.2,s*1.3,2):'');
 // 「大人先試」小木牌：大手放進水裡、小手在旁邊等（沒有字）
 if(o.sign!==false)d+=T(x+w/2+14*s,y-4*s,s,`${shd(0,2,10,2,.14)}<rect x="-2" y="-34" width="4" height="34" fill="#9A6A42"/><rect x="-20" y="-58" width="40" height="28" rx="4" fill="#F2D2A0"/><rect x="-20" y="-58" width="40" height="5" rx="2.5" fill="#FFFFFF" opacity=".4"/>
  <path d="M-14 -38 Q-4 -42 6 -38" stroke="#7ED8EC" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-8 -54 V-42 M-5 -55 V-42 M-2 -54 V-42 M1 -52 V-43" stroke="#E8B48A" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="-48" r="3.6" fill="#FFD8C0"/><path d="M8 -44 Q12 -40 16 -44" stroke="#FFB8C8" stroke-width="1.2" fill="none"/>`);
 return d}
function volcano(W,H,v='main'){const {P,s}=sc(W,H);const g=uid('vc');
 const se=['spring','summer','autumn','winter'].includes(v)?v:'autumn';
 if(v==='out')return volcanoOut(W,H,s,P,g);
 if(v==='onsen')return volcanoOnsen(W,H,s,P,g);
 let d=skyBG(W,H,g,v==='main'?'day':SEASONSKY[se]);
 if(se==='winter'&&v!=='main')d+=Array.from({length:30},(_,i)=>{const r=rng(560+i);return `<g${A('rd4dr',r()*4,6+r()*3)}><circle cx="${n(-400+r()*(W+800))}" cy="${n(r()*H*.8)}" r="${n((1.6+r()*2)*s)}" fill="#FFFFFF" opacity=".9"/></g>`}).join('');
 d+=sunP(W*(P?.86:.9),H*(P?.12:.14),s*(se==='winter'?.7:1));
 d+=puff(W*.08,H*.16,s*.5,'#FFFFFF','#E2E8F6',.85)+puff(W*.6,H*.1,s*.4,'#FFFFFF','#E2E8F6',.7);
 // 海
 const hy=H*(P?.5:.48);d+=`<defs>${lg(g+'s',[[0,'#7ECCF2'],[1,'#4AA8E0']])}</defs>`+R(-400,hy,W+800,H-hy,`url(#${g}s)`)+waves9(W,hy+10*s,s,'#FFFFFF',.45,552);
 // 火山（左後方）
 d+=volcanoHill(W*(P?.26:.22),hy+30*s,(P?260:380)*s,(P?170:200)*s,s,{snow:se==='winter',foot:se==='autumn'?'#C8B060':se==='winter'?'#C8D4DA':'#7CC060'});
 // 島的地面
 const gy=H*(P?.66:.64);const gc={spring:['#A8DC80','#86C462'],summer:['#7CCC60','#5CAE4C'],autumn:['#D8C470','#B8A050'],winter:['#E8F0F6','#C8D8E6']}[se];
 d+=`<defs>${lg(g+'g',[[0,gc[0]],[1,gc[1]]])}</defs><path d="M-400 ${n(gy+20*s)} Q${n(W*.3)} ${n(gy-26*s)} ${n(W*.62)} ${n(gy-10*s)} Q${n(W*.9)} ${n(gy-30*s)} ${n(W+400)} ${n(gy)} V${n(H+10)} H-400Z" fill="url(#${g}g)"/>`;
 d+=`<path d="M-400 ${n(gy+20*s)} Q${n(W*.3)} ${n(gy-26*s)} ${n(W*.62)} ${n(gy-10*s)} Q${n(W*.9)} ${n(gy-30*s)} ${n(W+400)} ${n(gy)}" stroke="#FFFFFF" stroke-width="${n(4*s)}" fill="none" opacity=".35"/>`;
 // 溫泉（左下）
 if(v==='main'||se==='winter')d+=onsenPool(W*(P?.22:.15),H*(P?.82:.84),(P?120:150)*s,s,{big:se==='winter'});
 // 大樹（右邊；主角站在樹下）
 const tx=W*(P?.7:.76),ty=H*(P?.8:.86),tk=s*(P?1.35:1.6);
 d+=bigTree9(tx,ty,tk,se);
 if(se==='spring')d+=flowers(-400,W+400,H*(P?.9:.92),s,553);
 if(se==='autumn'&&v!=='main')d+=Array.from({length:12},(_,i)=>{const r=rng(570+i);return `<path d="${leafP(W*(.1+r()*.9),H*(.75+r()*.22),5*s,r()*180)}" fill="${['#F25A3A','#FFA84A','#FFD27A'][i%3]}" opacity=".9"/>`}).join('');
 if(se==='summer'&&v!=='main')d+=palm9(W*(P?.06:.04),H*(P?.72:.7),s*(P?.8:1),1);
 return d}
function volcanoOut(W,H,s,P,g){let d=skyBG(W,H,g,'dawn');d+=sunP(W*.12,H*.2,s);
 const hy=H*(P?.56:.52);d+=`<defs>${lg(g+'s',[[0,'#8AD2F4'],[1,'#3A92D8']])}</defs>`+R(-400,hy,W+800,H-hy+10,`url(#${g}s)`)+waves9(W,hy+20*s,s,'#FFFFFF',.5,554)+waves9(W,hy+110*s,s*1.4,'#FFFFFF',.4,555);
 // 遠遠的火山島
 const ix=W*(P?.6:.66);d+=`<ellipse cx="${n(ix)}" cy="${n(hy+6*s)}" rx="${n((P?170:240)*s)}" ry="${n(14*s)}" fill="#F6E2B0"/>`+volcanoHill(ix-30*s,hy+4*s,(P?240:320)*s,(P?150:170)*s,s);
 d+=bigTree9(ix+(P?90:130)*s,hy+2*s,s*.45,'autumn',{fall:false})+palm9(ix-(P?120:170)*s,hy+4*s,s*.5,-1);
 d+=puff(W*.84,H*.16,s*.5,'#FFFFFF','#E8EEF8',.9)+puff(W*.4,H*.08,s*.4,'#FFFFFF','#E8EEF8',.8);
 d+=birds9(W*.3,H*.3,s);return d}
function volcanoOnsen(W,H,s,P,g){let d=skyBG(W,H,g,'pale');const gy=H*(P?.56:.5);
 d+=volcanoHill(W*.8,gy+20*s,(P?220:300)*s,(P?120:150)*s,s);
 d+=`<defs>${lg(g+'g',[[0,'#A8D080'],[1,'#86B866']])}</defs>`+R(-400,gy,W+800,H-gy+10,`url(#${g}g)`);
 d+=`<path d="M-400 ${n(gy)} Q${n(W/2)} ${n(gy-20*s)} ${n(W+400)} ${n(gy)}" fill="#A8D080"/>`;
 d+=onsenPool(W*(P?.42:.4),H*(P?.76:.74),(P?250:380)*s,s*(P?1.2:1.5),{big:1});
 d+=bigTree9(W*(P?.12:.08),H*(P?.66:.62),s*.8,'autumn',{fall:false});
 // 木頭小水桶、毛巾
 d+=T(W*(P?.8:.84),H*(P?.88:.86),s*1.2,`${shd(0,2,18,3,.14)}<path d="M-14 0 L-12 -22 H12 L14 0Z" fill="#E8B884"/><path d="M-13 -8 H13 M-12.4 -16 H12.4" stroke="#9A6A42" stroke-width="2"/><path d="M-12 -22 Q0 -36 12 -22" stroke="#9A6A42" stroke-width="2" fill="none"/><rect x="18" y="-12" width="22" height="12" rx="3" fill="#FFB8D4"/><path d="M20 -8 H38" stroke="#FFFFFF" stroke-width="1.6"/>`);
 return d}
// 季完結：火山島大樹下，四季的葉子一起飄、地球儀和熱氣球、彩旗、大家慶祝
function finale9(W,H){const {P,s}=sc(W,H);const g=uid('fn');let d=skyBG(W,H,g,'dusk')+stars9(W,H,580,14,H*.25,.6);
 const hy=H*(P?.5:.5);d+=`<defs>${lg(g+'s',[[0,'#9AC8F0'],[1,'#5A9ADC']])}</defs>`+R(-400,hy,W+800,H-hy,`url(#${g}s)`)+waves9(W,hy+10*s,s,'#FFFFFF',.4,581);
 d+=volcanoHill(W*(P?.2:.16),hy+30*s,(P?220:320)*s,(P?140:170)*s,s);
 const gy=H*(P?.66:.64);d+=`<defs>${lg(g+'g',[[0,'#B8DC88'],[1,'#8EC46A']])}</defs><path d="M-400 ${n(gy+20*s)} Q${n(W*.4)} ${n(gy-30*s)} ${n(W+400)} ${n(gy+10*s)} V${n(H+10)} H-400Z" fill="url(#${g}g)"/>`;
 d+=bunting(-400,W+400,H*(P?.06:.08),40*s,s,['#FF9AC8','#FFE27A','#7EC6F0','#86D88E','#B8A4F4','#FFB870']);
 // 中間的大樹（一半秋、一半春：四季都在）
 const tx=W*(P?.5:.5),ty=gy+30*s,tk=s*(P?1.2:1.35);d+=bigTree9(tx,ty,tk,'autumn',{fall:false});
 d+=Array.from({length:18},(_,i)=>{const r=rng(590+i);const c=['#FFB8D4','#7CCC60','#FFA84A','#FFFFFF'][i%4];return `<g${A('rd4dr',r()*5,6+r()*4)}>${i%4===3?`<circle cx="${n(W*r())}" cy="${n(H*(.2+r()*.5))}" r="${n(2.6*s)}" fill="#FFFFFF"/>`:`<path d="${leafP(W*r(),H*(.2+r()*.5),5*s,r()*180)}" fill="${c}"/>`}</g>`}).join('');
 // 熱氣球（左上）、發光地球儀（右下）
 d+=T(W*(P?.62:.78),H*(P?.1:.1),s*(P?.55:.6),S51.balloonIn({noHero:1,noPet:1}));
 d+=T((P?W*.66:Math.min(W*.92,W-100)),gy+(P?60:10)*s,s*(P?.42:.5),S51.globeIn({stand:1,lon:121,pin:1}));
 d+=flowers(-400,W+400,H*(P?.92:.94),s,591);
 return d}
/* ===================== 1. 新朋友（100×100 全身；腳 y≈94、影子 y=96；表情 e＝happy 開心／talk 說話） ===================== */
const mouthE=(e,x,y,w=3.4)=>e==='talk'?`<path d="M${n(x-w)} ${n(y-.4)} Q${n(x)} ${n(y+w*1.9)} ${n(x+w)} ${n(y-.4)} Q${n(x)} ${n(y+.8)} ${n(x-w)} ${n(y-.4)}Z" fill="#6A2A3A"/><ellipse cx="${n(x)}" cy="${n(y+w*.95)}" rx="${n(w*.5)}" ry="${n(w*.3)}" fill="#FF8FA0"/>`:openSmile(x,y,w,w*.8);
// --- 機器人嘀嘀（didi51）：第 26 章那一隻（奶茶杯圓筒身體、星星天線、兩個圓燈眼睛、肚子三顆燈、三顆小輪子、兩隻圓手），畫法照主程式的 robot()；
//     這一季兩隻手捧著發光的地球儀（o.globe＝false 就是原本舉手的樣子） ---
function didiAN(e='happy',o={}){const g=uid('dd');const hold=o.globe!==false;
 let s=`<defs>${lg(g+'b',[[0,'#F4FAFF'],[1,'#BFD8EE']],1,0)}${lg(g+'c',[[0,'#9FD0F4'],[1,'#6FA8E8']])}${rg(g+'e',[[0,'#FFFFFF'],[.35,'#BFF4FF'],[1,'#3FB8E0']],.4,.35,.7)}</defs>${shd(50,96,24,3.2,.13,'#000000')}`;
 s+=`<line x1="50" y1="14" x2="50" y2="5" stroke="#8FA8CC" stroke-width="2.4"/><g${A('rd4tw',0,2.4)}><path d="${star5(50,5,5.5)}" fill="#FFD24D" stroke="#F0A93A" stroke-width="1"/></g>`;
 s+=`<path d="M24 26 Q24 16 34 15 H66 Q76 16 76 26 L71 80 Q70 86 63 86 H37 Q30 86 29 80Z" fill="url(#${g}b)" stroke="#9FB8D8" stroke-width="2"/>`;
 s+=`<path d="M24 26 Q24 16 34 15 H66 Q76 16 76 26 Q50 32 24 26Z" fill="url(#${g}c)"/><path d="M30 30 Q29 56 33 78" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
 s+=`<g class="blink" style="transform-origin:50px 42px"><circle cx="39" cy="42" r="8.5" fill="#5A6E9A"/><circle cx="61" cy="42" r="8.5" fill="#5A6E9A"/><circle cx="39" cy="42" r="6.5" fill="url(#${g}e)"/><circle cx="61" cy="42" r="6.5" fill="url(#${g}e)"/><circle cx="37" cy="40" r="2" fill="#fff"/><circle cx="59" cy="40" r="2" fill="#fff"/></g>`;
 s+=cheek(31,52,3.4,'#FF9FB0',.6)+cheek(69,52,3.4,'#FF9FB0',.6)+(e==='talk'?mouthE('talk',50,53,4):smile(50,53,4.5,3.2,'#5A2A3A',1.8));
 s+=`<rect x="36" y="62" width="28" height="11" rx="5.5" fill="#E8F2FC" stroke="#9FB8D8" stroke-width="1.4"/><circle cx="43" cy="67.5" r="2.8" fill="#FF6F6F"/><circle cx="50" cy="67.5" r="2.8" fill="#FFD24D"/><circle cx="57" cy="67.5" r="2.8" fill="#7FD08A"/>`;
 if(hold){// 兩隻手往前捧著地球儀（地球儀在肚子前面，蓋住一點點燈）
  s+=`<path d="M25 52 Q16 60 24 70" stroke="#9FB8D8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M75 52 Q84 60 76 70" stroke="#9FB8D8" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  s+=`<g transform="translate(34 56) scale(.16)">${S51.globeIn({lon:121,r:96,glowRing:true})}</g>`;
  s+=`<circle cx="26" cy="71" r="5.5" fill="#F4FAFF" stroke="#9FB8D8" stroke-width="1.6"/><circle cx="74" cy="71" r="5.5" fill="#F4FAFF" stroke="#9FB8D8" stroke-width="1.6"/>`}
 else s+=`<path d="M24 52 Q16 54 15 62" stroke="#9FB8D8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="14" cy="64" r="5.5" fill="#F4FAFF" stroke="#9FB8D8" stroke-width="1.6"/><path d="M76 52 Q84 48 86 40" stroke="#9FB8D8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="87" cy="38" r="5.5" fill="#F4FAFF" stroke="#9FB8D8" stroke-width="1.6"/>`;
 s+=`<rect x="34" y="85" width="32" height="5" rx="2.5" fill="#8FA8CC"/>`+[[36,92],[64,92],[50,93]].map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${k===2?'#6A7EAA':'#5A6E9A'}"/><circle cx="${x}" cy="${y}" r="1.6" fill="#C9D6EA"/>`).join('');
 return s}
// --- 小水滴「滴滴」（drop53）：水藍色水滴形、大眼睛、小手小腳、頭頂一點白亮光 ---
function dropAN(e='happy'){const g=uid('dp');
 let s=`<defs>${rg(g,[[0,'#E8FBFF'],[.45,'#9EE0FA'],[1,'#4AA8E8']],.4,.4,.7)}</defs>${shd(50,96,18,3)}`;
 s+=`<path d="M44 82 Q42 90 40 92 M56 82 Q58 90 60 92" stroke="#5AB4EC" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="38.6" cy="93.4" rx="5" ry="2.6" fill="#4AA8E8"/><ellipse cx="61.4" cy="93.4" rx="5" ry="2.6" fill="#4AA8E8"/>`;
 s+=`<path d="M50 8 Q46 24 34 40 Q24 54 26 66 Q28 86 50 86 Q72 86 74 66 Q76 54 66 40 Q54 24 50 8Z" fill="url(#${g})"/>`;
 s+=`<path d="M44 22 Q36 36 32 46" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="31" cy="54" r="2.4" fill="#FFFFFF" opacity=".8"/>`;
 // 手
 s+=`<path d="M27 64 Q18 62 15 54" stroke="#5AB4EC" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="14.6" cy="52.6" r="3.6" fill="#7ECCF2"/><path d="M73 64 Q82 66 85 72" stroke="#5AB4EC" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="85.6" cy="73.6" r="3.6" fill="#7ECCF2"/>`;
 s+=eyes2(42,58,58,4.2,5,'#1E3A5A')+cheek(35,68,3.6,'#FF9FB8',.6)+cheek(65,68,3.6,'#FF9FB8',.6)+mouthE(e,50,68,3.4);
 s+=`<g${A('rd4tw',0,2.6)}><path d="${spark(70,24,4)}" fill="#FFFFFF"/></g>`;
 return s}
// --- 大樹爺爺（tree55）：樹幹上有慈祥的臉、白白的眉毛和鬍子（像青苔），根是腳、兩根樹枝是手；四季會變（spring／summer／autumn／winter） ---
function treeAN(e='happy',k='autumn'){const g=uid('tg');const [c1,c2,c3,acc]=SEAS9[k]||SEAS9.autumn;
 let s=`<defs>${rg(g,[[0,c3],[.55,c1],[1,c2]],.38,.3,.75)}${lg(g+'t',[[0,'#C08A5A'],[1,'#8A5A36']],1,0)}</defs>${shd(50,96,28,3.4)}`;
 // 根（腳）
 s+=`<path d="M30 94 Q34 86 38 84 M70 94 Q66 86 62 84" stroke="#8A5A36" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="29" cy="93.6" rx="7" ry="2.8" fill="#7A4E2E"/><ellipse cx="71" cy="93.6" rx="7" ry="2.8" fill="#7A4E2E"/>`;
 // 樹幹（身體）
 s+=`<path d="M34 90 Q36 70 37 52 H63 Q64 70 66 90 Q50 95 34 90Z" fill="url(#${g}t)"/><path d="M40 86 Q40 70 41 56" stroke="#D8A878" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/><path d="M58 88 Q58 76 60 66" stroke="#7A4E2E" stroke-width="1.4" fill="none" opacity=".6"/>`;
 // 樹枝手
 s+=`<path d="M38 64 Q28 62 22 54 M26 58 Q20 58 17 62" stroke="#8A5A36" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M62 64 Q72 60 78 50 M74 56 Q80 56 83 52" stroke="#8A5A36" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;
 if(k!=='winter')s+=`<ellipse cx="20" cy="52" rx="5" ry="4" fill="${c1}"/><ellipse cx="80" cy="48" rx="5" ry="4" fill="${c1}"/>`;
 else s+=`<ellipse cx="21" cy="53" rx="4" ry="1.8" fill="#FFFFFF"/><ellipse cx="79" cy="49" rx="4" ry="1.8" fill="#FFFFFF"/>`;
 // 樹冠
 if(k==='winter'){s+=`<path d="M44 52 Q40 36 28 28 M42 40 Q44 28 38 16 M56 52 Q60 36 72 28 M58 40 Q56 26 62 14 M50 52 V12" stroke="#9A6A42" stroke-width="4.6" fill="none" stroke-linecap="round"/>`;
  s+=[[28,27],[38,15],[72,27],[62,13],[50,11]].map(([x,y])=>`<ellipse cx="${x}" cy="${y-1}" rx="6" ry="2.6" fill="#FFFFFF"/>`).join('');
  s+=`<ellipse cx="50" cy="52.6" rx="13" ry="2.6" fill="#FFFFFF"/>`+[[14,40],[86,34],[30,6],[72,4],[90,70],[10,74]].map(([x,y],i)=>`<g${A('rd4tw',i*.4,2.6)}><circle cx="${x}" cy="${y}" r="1.8" fill="#FFFFFF" stroke="#C8DCF0" stroke-width=".6"/></g>`).join('')}
 else{s+=`<path d="M18 40 Q12 22 28 16 Q34 2 50 4 Q66 2 72 16 Q88 22 82 40 Q84 54 66 54 Q58 58 50 54 Q42 58 34 54 Q16 54 18 40Z" fill="url(#${g})"/>`;
  s+=[[30,18,4],[56,10,5],[74,30,3.6],[24,38,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c3}" opacity=".8"/>`).join('');
  if(k==='spring')s+=[[28,30],[44,14],[62,22],[74,40],[38,44],[56,40],[22,44]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(t=>`<ellipse cx="0" cy="-2" rx="1.6" ry="2.4" fill="${acc}" transform="rotate(${t})"/>`).join('')}<circle r="1.1" fill="#FFF2A0"/></g>`).join('');
  if(k==='summer')s+=[[30,30],[60,20],[70,42],[42,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#FF8A6A"/><circle cx="${x-1}" cy="${y-1}" r="1" fill="#FFFFFF" opacity=".7"/>`).join('')+`<path d="M60 18 q3 -4 6 -2" stroke="#5A3A2A" stroke-width="1" fill="none"/>`;
  if(k==='autumn')s+=[[28,26,30],[46,12,-20],[66,24,60],[72,42,10],[34,44,-40],[56,42,80]].map(([x,y,r],i)=>`<path d="${leafP(x,y,3.6,r)}" fill="${i%2?acc:'#FFD27A'}"/>`).join('')+`<g${A('rd4dr',0,5)}><path d="${leafP(86,66,3.6,40)}" fill="${acc}"/></g>`}
 // 臉（在樹幹上）：白色長眉毛、白鬍子、和藹的眼睛
 s+=`<path d="M39 61 Q43 57 47 60 M53 60 Q57 57 61 61" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 s+=`<path d="M40.6 66 Q43.4 63 46.2 66 M53.8 66 Q56.6 63 59.4 66" stroke="#2A1E36" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 if(e==='talk')s+=`<ellipse cx="50" cy="73" rx="3" ry="2.6" fill="#5A2A2A"/>`;
 s+=`<path d="M41 72 Q44 76 50 74.6 Q56 76 59 72 Q60 82 50 86 Q40 82 41 72Z" fill="#F4F8F0"/><path d="M46 78 Q50 81 54 78" stroke="#D8E0D0" stroke-width="1" fill="none"/>`;
 if(e!=='talk')s+=`<path d="M46 73.4 Q50 76 54 73.4" stroke="#7A4E3A" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
 s+=`<ellipse cx="50" cy="70" rx="2.6" ry="2" fill="#B07A50"/>`+cheek(38.4,70,3,'#FF9FB0',.55)+cheek(61.6,70,3,'#FF9FB0',.55);
 return s}
// --- 駱駝爺爺（camel54）：沙漠的嚮導。雙峰駱駝、白白的長眉毛和鬍子、藍綠色頭巾（金色小星星）、圓眼鏡、脖子掛一顆駝鈴和小水壺 ---
const CML={c:'#E8C08A',c2:'#C8955A',l:'#F6DCB0',belly:'#FFF0D8',hair:'#B87A48'};
function camelAN(e='happy'){const g=uid('cm');
 let s=`<defs>${rg(g+'b',[[0,'#FFE8C4'],[.6,CML.c],[1,CML.c2]],.4,.3,.8)}${rg(g+'h',[[0,'#FFF2D8'],[.6,CML.l],[1,CML.c]],.4,.3,.8)}</defs>${shd(50,96,34,3.4)}`;
 // 後面的兩隻腳（暗）、尾巴
 s+=`<path d="M22 58 Q14 62 15 72" stroke="${CML.c2}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M13.6 71 Q15 76 17 72Z" fill="${CML.hair}"/>`;
 s+=`<path d="M30 66 V90 M62 66 V90" stroke="${mixc(CML.c2,'#000000',.08)}" stroke-width="6.4" stroke-linecap="round"/>`;
 // 身體、兩個駝峰
 s+=`<path d="M18 62 Q16 48 30 46 Q30 30 39 30 Q46 30 47 44 Q50 46 54 44 Q55 30 62 30 Q71 30 70 46 Q80 48 78 62 Q76 74 48 74 Q20 74 18 62Z" fill="url(#${g}b)"/>`;
 s+=`<path d="M33 36 Q36 31 41 32 M57 36 Q60 31 65 32" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/>`;
 // 背上的小毯子（花紋）
 s+=`<path d="M44 48 Q50 52 56 48 L58 62 Q50 66 42 62Z" fill="#4FC4AE"/><path d="M43 58 Q50 62 57 58" stroke="#FFCB4D" stroke-width="1.6" fill="none"/><path d="${star5(50,54,2.4)}" fill="#FFCB4D"/>`;
 // 前面兩隻腳（有膝蓋）
 s+=`<path d="M36 70 V91 M56 70 V91" stroke="${CML.c}" stroke-width="7" stroke-linecap="round"/><ellipse cx="36" cy="81" rx="4.2" ry="3" fill="${CML.c2}" opacity=".6"/><ellipse cx="56" cy="81" rx="4.2" ry="3" fill="${CML.c2}" opacity=".6"/>`;
 s+=[30,36,56,62].map(x=>`<ellipse cx="${x}" cy="93" rx="5.4" ry="2.6" fill="#B07A48"/>`).join('');
 // 脖子
 s+=`<path d="M70 52 Q76 44 74 30 L84 28 Q88 46 78 60Z" fill="url(#${g}h)"/><path d="M76 34 Q78 44 74 52" stroke="${CML.hair}" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>`;
 // 駝鈴、小水壺
 s+=`<path d="M72 48 Q78 54 84 46" stroke="#E86A5A" stroke-width="1.6" fill="none"/><path d="M76 51 Q76 47 78.6 47 Q81 47 81 51 L82 54 H75Z" fill="#FFCB4D"/><circle cx="78.6" cy="55" r="1.2" fill="#E0A030"/>`;
 s+=`<path d="M66 50 L60 62" stroke="#9A6A42" stroke-width="1.4"/><ellipse cx="59" cy="66" rx="4.4" ry="5.4" fill="#7EC6F0"/><rect x="57.4" y="59" width="3.2" height="3" rx="1" fill="#C8925A"/><ellipse cx="57.6" cy="64" rx="1.2" ry="2" fill="#FFFFFF" opacity=".6"/>`;
 // 頭（朝向我們）
 s+=`<ellipse cx="72" cy="15" rx="4" ry="3" fill="${CML.c2}" transform="rotate(-30 72 15)"/><ellipse cx="90" cy="15" rx="4" ry="3" fill="${CML.c2}" transform="rotate(30 90 15)"/>`;
 s+=`<path d="M70 22 Q70 8 81 8 Q92 8 92 22 Q93 30 90 36 Q86 42 81 42 Q76 42 72 36 Q69 30 70 22Z" fill="url(#${g}h)"/>`;
 s+=`<ellipse cx="81" cy="35" rx="8" ry="6.4" fill="#FFF0D8"/><ellipse cx="78" cy="33" rx="1.2" ry=".8" fill="#8A5A36"/><ellipse cx="84" cy="33" rx="1.2" ry=".8" fill="#8A5A36"/>`;
 // 頭巾
 s+=`<path d="M69 16 Q70 4 81 4 Q92 4 93 16 Q81 12 69 16Z" fill="#4FC4AE"/><path d="M69 16 Q81 11 93 16 L93 18.6 Q81 14 69 18.6Z" fill="#2E9A88"/><path d="${star5(81,8.6,2.4)}" fill="#FFCB4D"/><path d="M92 16 Q98 22 96 30 L93 27 Q94 21 90 18Z" fill="#4FC4AE"/>`;
 // 白眉毛、眼睛、圓眼鏡、白鬍子
 s+=`<path d="M73 18.6 Q76 16.4 79 18.4 M83 18.4 Q86 16.4 89 18.6" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 s+=eyes2(76.4,85.6,23.4,2,2.4,'#2A1E36')+`<circle cx="76.4" cy="23.4" r="4" fill="none" stroke="#C8962A" stroke-width="1.1"/><circle cx="85.6" cy="23.4" r="4" fill="none" stroke="#C8962A" stroke-width="1.1"/><path d="M80.4 23 H81.6" stroke="#C8962A" stroke-width="1.1"/>`;
 s+=(e==='talk'?mouthE('talk',81,38,2.6):`<path d="M77.4 38.4 Q81 41 84.6 38.4" stroke="#7A4E3A" stroke-width="1.3" fill="none" stroke-linecap="round"/>`);
 s+=`<path d="M76 41 Q78 47 81 48 Q84 47 86 41 Q81 44 76 41Z" fill="#FFFFFF"/>`+cheek(72.4,30,2.4,'#FF9FB0',.55)+cheek(89.6,30,2.4,'#FF9FB0',.55);
 return s}
const mkCH=(f,nm)=>({f,name:nm,svg:(a='',e)=>`<svg viewBox="0 0 100 100" ${a} aria-hidden="true" overflow="visible">${f(e)}</svg>`});
G.CH51={didi51:mkCH(e=>didiAN(e),'嘀嘀'),drop53:mkCH(e=>dropAN(e),'滴滴'),camel54:mkCH(e=>camelAN(e),'駱駝爺爺'),
 tree55:{name:'大樹爺爺',f:(e,k)=>treeAN(e,k||'autumn'),svg:(a='',e,k)=>`<svg viewBox="0 0 100 100" ${a} aria-hidden="true" overflow="visible">${treeAN(e,k||'autumn')}</svg>`}};
['spring','summer','autumn','winter'].forEach(k=>{G.CH51['tree55'+k]=mkCH(e=>treeAN(e,k),'大樹爺爺')});
G.CH51.didi51plain=mkCH(e=>didiAN(e,{globe:false}),'嘀嘀');
G.CH51_NAME={didi51:'嘀嘀',drop53:'滴滴',tree55:'大樹爺爺',camel54:'駱駝爺爺',tree55spring:'大樹爺爺',tree55summer:'大樹爺爺',tree55autumn:'大樹爺爺',tree55winter:'大樹爺爺',didi51plain:'嘀嘀'};

/* ===================== 2. 寵物小駱駝（照 PET46 的成長、配件錨點做法） ===================== */
const HK51=[1.24,1.1,1],FS51=[.68,.84,1],PIV51=[80,64];
const P19M={
 tuft:`<path d="M86 24.5 Q81 15 86.5 10.5 Q92.5 7.5 93.5 13 Q94 17 89.6 16.6 Q87.4 16 88.6 13.8" stroke="#7A3A1E" stroke-width="2.3" fill="none" stroke-linecap="round" opacity=".85"/><path d="M83 24 Q81.5 19 84 15.5" stroke="#7A3A1E" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>`,
 clip:`<path d="${star5(78,21,5.2)}" fill="#FFD84A" stroke="#FFFFFF" stroke-width="1.3" stroke-linejoin="round"/><circle cx="78" cy="21" r="1.4" fill="#FF8FB8"/>`,
 bib:`<path d="M62.5 59.5 Q73 66 83.5 59.5 Q85 71.5 73 77 Q61 71.5 62.5 59.5Z" fill="#FFFFFF" stroke="#F4AECB" stroke-width="1.4" stroke-linejoin="round"/><path d="M65.5 62.6 Q73 67.6 80.5 62.6" stroke="#FF9FC4" stroke-width="1.5" fill="none" stroke-dasharray="2.2 2.2" stroke-linecap="round"/><path d="${heartP(73,70.5,3.4)}" fill="#FF8FB8"/>`,
 medal:`<path d="M65 59 L71 70 L75 70 L81 59" stroke="#5C7CE8" stroke-width="3.2" fill="none" stroke-linejoin="round"/><path d="M68 59 L72.4 67 M78 59 L73.6 67" stroke="#FF8FB8" stroke-width="1.3" fill="none"/><circle cx="73" cy="73" r="6.2" fill="#F2B23A" stroke="#FFF2B8" stroke-width="1.4"/><path d="${star5(73,73,4)}" fill="#FFF6C8"/>`};
const ANC51={h:[82,20],n:[78,64],s:.9};
function anchorAt(st){const hk=HK51[st]||1;const [px,py]=PIV51;return {h:[+(px+(ANC51.h[0]-px)*hk).toFixed(1),+(py+(ANC51.h[1]-py)*hk).toFixed(1)],n:ANC51.n.slice(),s:+(ANC51.s*hk).toFixed(3)}}
const atHead=(st,inner)=>{const a=anchorAt(st);return `<g transform="translate(${a.h[0]} ${a.h[1]}) scale(${a.s}) translate(-85 -24)">${inner}</g>`};
const atNeck=(st,inner)=>{const a=anchorAt(st);return `<g transform="translate(${a.n[0]} ${a.n[1]}) scale(${ANC51.s}) translate(-73 -63)">${inner}</g>`};
// 小駱駝（120×120，viewBox 0 -6 120 120；跪坐著、頭轉過來看我們；奶茶色、兩個小駝峰、長睫毛大眼睛、頭頂一撮捲毛、脖子綁薄荷綠小領巾＋金色駝鈴；駱駝爺爺的小孫子；原創造型）
const CM9={c:'#EFCB98',c2:'#D2A068',cD:'#B88450',l:'#FBE4C0',belly:'#FFF4E2',hair:'#C08048',sc:'#4FC4AE',scD:'#2E9A88'};
function cmDefs(g){return `<defs>${rg(g+'h',[[0,'#FFF4DC'],[.6,CM9.l],[1,CM9.c]],.42,.32,.8)}${rg(g+'b',[[0,'#FFF0D2'],[.55,CM9.c],[1,CM9.c2]],.36,.26,.85)}</defs>`}
// 頭（絕對座標，頭中心約 80,40；脖子 80,64）
function cmHead(g,e='normal'){let s='';
 // 耳朵
 const P9N=window.P9&&P9.ON();if(P9N)s+=`<g class="cmeL">${P9.cmEar()}</g><g class="cmeR"><g transform="translate(160 0) scale(-1 1)">${P9.cmEar()}</g></g>`;else s+=`<ellipse cx="63" cy="26" rx="6" ry="4" fill="${CM9.c2}" transform="rotate(-30 63 26)"/><ellipse cx="63.4" cy="26" rx="3.4" ry="2" fill="#F6B8A8" transform="rotate(-30 63.4 26)"/>`;
 if(!P9N)s+=`<ellipse cx="97" cy="26" rx="6" ry="4" fill="${CM9.c2}" transform="rotate(30 97 26)"/><ellipse cx="96.6" cy="26" rx="3.4" ry="2" fill="#F6B8A8" transform="rotate(30 96.6 26)"/>`;
 // 臉
 s+=`<path d="M64 36 Q63 18 80 17 Q97 18 96 36 Q98 48 94 56 Q88 64 80 64 Q72 64 66 56 Q62 48 64 36Z" fill="url(#${g}h)"/>`;
 if(P9N)s+=P9.cmHead();else s+=`<ellipse cx="80" cy="53" rx="12.4" ry="9.6" fill="${CM9.belly}"/><path d="M70 20 Q76 17 84 18" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>`;
 // 頭頂一撮捲毛
 if(P9N)s+=P9.cmHair();else s+=`<path d="M72 20 Q70 12 76 11 Q78 6 83 8 Q89 6 89 12 Q93 14 90 19 Q80 15 72 20Z" fill="${CM9.hair}"/><path d="M77 13 Q80 10 84 12" stroke="#E0A870" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 // 眼睛（長睫毛）
 if(e==='happy'||e==='eat')s+=`<path d="M68.6 37 Q72.6 32.4 76.6 37 M83.4 37 Q87.4 32.4 91.4 37" stroke="#2A1A1A" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 else if(e==='sleep')s+=`<path d="M68.6 36 Q72.6 40 76.6 36 M83.4 36 Q87.4 40 91.4 36" stroke="#2A1A1A" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 else s+=P9N?P9.eyes([[72.4,36.8,e==='wow'?5.1:4.7,e==='wow'?6.1:5.7],[87.6,36.8,e==='wow'?5.1:4.7,e==='wow'?6.1:5.7]],null,80,36.8)+P9.cmLash():eyes2(72.6,87.4,36.6,e==='wow'?4.6:4.1,e==='wow'?5.4:4.9,'#2A1612')+`<path d="M67.6 33 L66 31 M68.6 31.6 L67.6 29.4 M92.4 33 L94 31 M91.4 31.6 L92.4 29.4" stroke="#2A1612" stroke-width="1.2" stroke-linecap="round"/>`;
 // 鼻孔、嘴巴、腮紅
 s+=`<ellipse cx="76" cy="50" rx="1.6" ry="1" fill="#A87048"/><ellipse cx="84" cy="50" rx="1.6" ry="1" fill="#A87048"/>`;
 if(e==='happy'||e==='play'||e==='talk')s+=`<path d="M74.4 55 Q80 ${e==='talk'?64:62} 85.6 55Z" fill="#6A2A3A"/><path d="M77 58.4 Q80 ${e==='talk'?62:60.6} 83 58.4" stroke="#FF8FA0" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 else if(e==='wow')s+=`<ellipse cx="80" cy="57" rx="2.4" ry="2.8" fill="#6A2A3A"/>`;
 else if(e==='eat')s+=`<path d="M75 56 Q77.4 58.6 80 56 Q82.6 58.6 85 56" stroke="#5A3420" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 else s+=`<path d="M80 53 V55.4 M75.6 55.4 Q77.8 58 80 55.4 Q82.2 58 84.4 55.4" stroke="#5A3420" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
 s+=P9N?P9.bl(66.6,47.6,5,3.3)+P9.bl(93.4,47.6,5,3.3):cheek(66.4,47,3.6,'#FF9FB8',.55)+cheek(93.6,47,3.6,'#FF9FB8',.55);
 if(e==='sleep')s+=`<g class="rd4tw" style="animation-duration:2.4s"><path d="M100 14 h6 l-6 6 h6 M108 4 h4 l-4 4 h4" stroke="#9A8AE0" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
 return s}
// 跪坐的小駱駝（st 階段、e 表情、o.extra 疊在最上面、o.marks 畫成長記號、o.noscarf 不戴領巾）
function cmSit(st=2,e='normal',o={}){const g=uid('cm9');const hk=HK51[st]||1;const [px,py]=PIV51;
 let s=cmDefs(g)+shd(58,110,44,4.6,.16);
 // 尾巴（輕輕搖）
 s+=`<g class="rd4sw" style="animation-duration:2s;transform-origin:18px 84px"><path d="M18 84 Q8 86 8 96" stroke="${CM9.c2}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M5.6 94 Q8 102 10.6 95Z" fill="${CM9.hair}"/></g>`;
 // 身體＋兩個小駝峰
 s+=`<path d="M14 98 Q10 80 26 74 Q28 58 38 58 Q46 58 48 70 Q52 72 56 70 Q58 58 66 58 Q76 58 78 72 Q92 76 94 92 Q96 108 74 108 H30 Q14 108 14 98Z" fill="url(#${g}b)"/>`;
 const P9N=window.P9&&P9.ON();if(P9N)s+=P9.cmBody();else s+=`<path d="M32 62 Q36 58 42 60 M60 62 Q64 58 70 60" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>`;
 // 摺起來的腳（前面看得到兩隻膝蓋和小蹄）
 s+=`<ellipse cx="34" cy="106" rx="12" ry="5.6" fill="${CM9.c}"/><ellipse cx="60" cy="107" rx="12" ry="5.4" fill="${CM9.c}"/>${[[26,108],[52,109]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4.2" ry="2.6" fill="${CM9.cD}"/>`).join('')}<ellipse cx="32" cy="103.4" rx="4" ry="1.6" fill="#FFFFFF" opacity=".35"/>`;
 s+=`<path d="M22 96 Q50 102 82 96" stroke="${CM9.c2}" stroke-width="1.6" fill="none" opacity=".45"/>`+(P9N?P9.cmLegs():'');
 // 脖子
 s+=`<path d="M70 92 Q72 76 72 60 L88 60 Q90 78 88 96Z" fill="url(#${g}b)"/><path d="M75 64 Q74 78 73 88" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".4" stroke-linecap="round"/>`;
 // 領巾＋駝鈴
 if(P9N)s+=P9.cmNeck();
 if(!o.noscarf)s+=P9N?`<g class="cmsc">${P9.cmScarf()}</g>`:`<path d="M70 66 Q80 72 90 66 L90 71 Q80 78 70 71Z" fill="${CM9.sc}"/><path d="M71 68.6 Q80 74 89 68.6" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="2 2" fill="none" opacity=".8"/><path d="M77 74 Q77 70 80 70 Q83 70 83 74 L84 78 H76Z" fill="${C9.gold}"/><circle cx="80" cy="79" r="1.4" fill="${C9.goldD}"/><path d="M78 72 Q79 71 80 71.4" stroke="#FFFFFF" stroke-width="1" fill="none" opacity=".7"/>`;
 if(o.marks&&st===0)s+=atNeck(0,P19M.bib);
 if(o.marks&&st===2)s+=atNeck(2,P19M.medal);
 s+=`<g class="pbhead cm9head" transform="translate(${px} ${py}) scale(${hk}) translate(${-px} ${-py})">${cmHead(g,e)}</g>`;
 if(o.marks&&st===0)s+=atHead(0,P19M.tuft.replace(/#7A3A1E/g,'#C08048'));
 if(o.marks&&st===1)s+=atHead(1,P19M.clip);
 if(o.extra)s+=o.extra;
 return s}
// 趴著睡覺（頭靠在身體旁邊）
function cmCurl(){const g=uid('cmc');let s=cmDefs(g)+shd(60,110,46,4.6,.16);
 s+=`<path d="M14 100 Q12 84 28 80 Q30 66 40 66 Q48 66 50 76 Q54 78 58 76 Q60 66 68 66 Q78 66 80 80 Q94 84 94 98 Q94 108 74 108 H30 Q14 108 14 100Z" fill="url(#${g}b)"/>`;
 s+=`<ellipse cx="40" cy="106" rx="12" ry="5" fill="${CM9.c}"/><ellipse cx="64" cy="107" rx="12" ry="5" fill="${CM9.c}"/>`;
 s+=`<path d="M8 98 Q4 104 10 104" stroke="${CM9.c2}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 s+=`<g transform="translate(18 46) scale(.78)">${cmHead(g,'sleep')}</g>`;
 return s}
const PSVG51=(c,a='',vb='0 -6 120 120')=>`<svg viewBox="${vb}" ${a} aria-hidden="true" data-pk="camel9">${c}</svg>`;
function cmPose(act,a=''){
 if(act==='sleep')return PSVG51(cmCurl(),a);
 if(act==='eat')return PSVG51(cmSit(2,'eat',{extra:`<g transform="translate(96 100)"><ellipse cx="0" cy="4" rx="16" ry="5" fill="#C8CCD8"/><path d="M-14 0 Q0 10 14 0 L12 -4 H-12Z" fill="#7EC6F0"/>${[-8,-2,4,9].map((x,k)=>`<path d="M${x} -4 Q${x+2} -12 ${x+(k%2?5:-1)} -16" stroke="#7CC060" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('')}</g>`}),a);
 if(act==='play')return PSVG51(cmSit(2,'happy',{extra:`<g transform="translate(30 60)"><circle r="9" fill="${C9.coral}"/><path d="M-9 0 Q0 5 9 0 M0 -9 Q-5 0 0 9" stroke="#FFFFFF" stroke-width="2" fill="none"/><circle cx="-3" cy="-4" r="2.4" fill="#FFFFFF" opacity=".6"/></g><g class="rd4tw"><path d="${spark(18,44,4)}" fill="#FFE27A"/></g>`}),a);
 if(act==='bath')return PSVG51(cmSit(2,'happy',{noscarf:1,extra:[[66,20,7],[80,12,9],[96,18,7],[104,34,5],[40,60,6],[56,54,5],[24,76,5],[106,60,6]].map(([x,y,r],k)=>`<g class="rd4bob" style="animation-delay:${k*.3}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#E8F8FF" opacity=".85" stroke="#9AD8F2" stroke-width="1"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.3}" fill="#FFFFFF"/></g>`).join('')}),a);
 if(act==='brush')return PSVG51(cmSit(2,'happy',{extra:`<g class="rd4tw" style="animation-duration:1.6s">${[[56,30,6],[106,40,5],[100,80,6],[30,56,4],[80,6,5]].map(([x,y,r])=>`<path d="${spark(x,y,r)}" fill="#FFF2A8"/>`).join('')}</g>`}),a);
 return PSVG51(cmSit(2,'happy',{}),a)}
// 遊戲用：永遠畫「長大」的樣子、不畫成長記號；寶寶／小時候由 pet19 處理（頭在 .pbhead 裡）
function camel9(a=''){return PSVG51(cmSit(2,'normal',{}),a)}
function cmPreview(st,a=''){const f=FS51[st]||1;const vb=[0,-6,120,120];const w=vb[2]/f,h=vb[3]/f,x=vb[0]+vb[2]/2-w/2,y=vb[1]+vb[3]-h;
 return PSVG51(cmSit(st,'normal',{marks:1}),a,[x,y,w,h].map(v=>+v.toFixed(2)).join(' '))}
// 朋友版（100×100 全身）：站著、四隻腳
function cmStand(e='happy'){const g=uid('cms');let s=cmDefs(g)+shd(50,96,30,3.4);
 s+=`<path d="M20 60 Q12 62 13 72" stroke="${CM9.c2}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M11 70 Q13 76 15 71Z" fill="${CM9.hair}"/>`;
 s+=`<path d="M28 68 V90 M58 68 V90" stroke="${CM9.c2}" stroke-width="5.6" stroke-linecap="round"/>`;
 s+=`<path d="M18 64 Q16 52 28 50 Q29 40 36 40 Q42 40 43 50 Q46 51 49 50 Q50 40 56 40 Q63 40 64 50 Q74 52 72 64 Q70 74 46 74 Q20 74 18 64Z" fill="url(#${g}b)"/>`;
 s+=`<path d="M34 70 V91 M52 70 V91" stroke="${CM9.c}" stroke-width="6.2" stroke-linecap="round"/>`+[28,34,52,58].map(x=>`<ellipse cx="${x}" cy="93" rx="4.6" ry="2.4" fill="${CM9.cD}"/>`).join('');
 s+=`<path d="M62 58 Q66 50 66 42 L76 42 Q78 54 72 64Z" fill="url(#${g}b)"/>`;
 s+=`<path d="M63 54 Q70 58 76 54 L76 57 Q70 62 63 57Z" fill="${CM9.sc}"/><circle cx="70" cy="61" r="2" fill="${C9.gold}"/>`;
 s+=`<g transform="translate(70 30) scale(.6) translate(-80 -44)">${cmHead(g,e==='talk'?'talk':e)}</g>`;
 return s}
G.CAMEL9STAND=(e)=>cmStand(e);
G.PET51={camel9,anchor:ANC51,anchorAt,p19:{hd:'pb',pv:PIV51.slice()},preview:cmPreview,pose:cmPose,STAGE_HK:HK51,STAGE_FS:FS51};
G.PET51_NAME={camel9:'小駱駝'};
G.CAMEL9=(e='normal',a='')=>`<svg viewBox="0 0 100 100" ${a} aria-hidden="true"><g transform="translate(-2 2) scale(.85)">${e==='sleep'?cmCurl():cmSit(2,e==='talk'?'talk':e,{})}</g></svg>`;
/* ===================== 3. 衣服、頭飾（公主、王子都合身；接法照 S46：DRESS／PAT／JK／BOOT、BOY／BJ／BS、wrapPrincess／wrapBoy） =====================
 * explorer9 探險家衣服（公主）／b_explorer9（王子，也登記 explorer9）：卡其色短袖、橄欖綠背心（兩個口袋）、斜背帶掛一支金色小望遠鏡、咖啡色短靴
 * coat9 防寒大外套（公主：粉紫色／王子：天空藍）：蓬蓬的一格一格羽絨、白色毛毛領子和下襬、大扣子、毛毛雪靴
 * 頭飾 explorerhat9 探險家帽子（卡其色圓帽＋寬帽沿＋綠色帽帶＋金色小指南針別針）、earmuff9 毛毛耳罩 */
const mirror9=s=>`<g transform="translate(120 0) scale(-1 1)">${s}</g>`;
const longSleeve9=(col,edge,cuff,hi,puff)=>{const sl=d=>`<path d="${d}" stroke="${edge}" stroke-width="${puff?11:9.6}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="${puff?9.6:8.2}" fill="none" stroke-linecap="round"/>`;
 let o=sl('M41 85 Q34.4 99 37 107.4')+sl('M79 85 Q85.8 99 84 107.4');
 if(puff)o+=`<path d="M34.6 93 Q38 94 41.4 92.6 M33.8 99.6 Q37.4 100.6 41 99.4 M85.4 93 Q82 94 78.6 92.6 M86.2 99.6 Q82.6 100.6 79 99.4" stroke="${edge}" stroke-width="1.1" fill="none" opacity=".8"/>`;
 o+=`<path d="M37.4 90.4 Q34.6 98 35.6 104 M82.6 90.4 Q85.6 98 84.8 104" stroke="${hi||'#FFFFFF'}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".7"/>`;
 o+=`<path d="M31.6 101.6 Q37 99.6 42.4 101.6 L42 105.6 Q37 104 32 105.6Z M78.6 101.6 Q84 99.6 89.4 101.6 L89 105.6 Q84 104 79 105.6Z" fill="${cuff}"/>`;
 return o};
const shortSleeve9=(col,edge)=>`<path d="M44 80 Q36 84 35 92 L41 94 Q42 88 46 85Z M76 80 Q84 84 85 92 L79 94 Q78 88 74 85Z" fill="${col}" stroke="${edge}" stroke-width=".7"/>`;
// 小望遠鏡（金色，兩節；x,y 中心、rot 角度、s 大小）
const scope9=(x,y,rot,s=1)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s})"><rect x="-9" y="-2.6" width="9" height="5.2" rx="1.6" fill="#E0A030"/><rect x="-1" y="-3.4" width="10" height="6.8" rx="1.8" fill="#F2BE48"/><rect x="8" y="-4" width="2.6" height="8" rx="1" fill="#B87A28"/><rect x="-10.4" y="-2" width="2" height="4" rx=".8" fill="#B87A28"/><path d="M0 -2.2 H7" stroke="#FFF2B8" stroke-width="1.2" stroke-linecap="round" opacity=".8"/><ellipse cx="10.4" cy="0" rx=".9" ry="3" fill="#BFE6FA"/></g>`;
// 白色毛毛（一串小圓）
const fluff9=(pts,r=2.6,c='#FFFFFF')=>pts.map(([x,y],k)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r*(k%2?.86:1))}" fill="${c}"/>`).join('');
const fluffLine=(x1,y1,x2,y2,cnt,r,bow=0)=>{const p=[];for(let i=0;i<=cnt;i++){const t=i/cnt;p.push([x1+(x2-x1)*t,y1+(y2-y1)*t+bow*4*t*(1-t)])}return fluff9(p,r)};
S51.DRESS={
 explorer9:{shape:'short',c:'#D8B878',l:'#F4E0B0',dk:'#B89458',pat:'s51exp',pc:'#7A9A5A',idol:{s51:'exp',sl:'#E8CC90',se:'#B89458',sh:'#9A6A42'}},
 coat9:{shape:'short',c:'#F2A8CC',l:'#FFD8EA',dk:'#D27EA8',pat:'s51coat',pc:'#FFFFFF',idol:{s51:'coat',sl:'#F2A8CC',se:'#D27EA8',sh:'#FFFFFF',she:'#F2A8CC'}}};
S51.DRESS_NAME={explorer9:'探險家衣服',coat9:'防寒大外套'};
S51.HEAD={explorerhat9:{c:'#D8B878',name:'探險家帽子'},earmuff9:{c:'#FF9AC8',name:'毛毛耳罩'}};
S51.PAT={
 s51exp:(x,y,c,i)=>{if(i!==0)return '';let o='';[[38,116],[56,126],[76,114],[46,130],[68,132],[84,126]].forEach(([xx,yy],k)=>{o+=k%2?`<path d="${leafP(xx,yy,2.6,30+k*40)}" fill="#7A9A5A" opacity=".8"/>`:`<path d="${star5(xx,yy,2)}" fill="#FFFFFF" opacity=".8"/>`});
  return o+`<path d="M30 134 Q60 143 90 134" stroke="#7A9A5A" stroke-width="2.4" fill="none"/>`},
 s51coat:(x,y,c,i)=>{if(i!==0)return '';if(window.W5&&W5.on())return W5.coatSk('#F2A8CC');return `<path d="M33 114 Q60 121 87 114 M31 124 Q60 132 89 124" stroke="#D27EA8" stroke-width="1.4" fill="none"/>`+fluffLine(30,134,90,134,14,3,4)}};
S51.JK={
 exp:(g,D,J)=>{let o=shortSleeve9(J.sl,J.se);
  // 橄欖綠背心（開襟）、兩個口袋
  o+=`<path d="M46.4 78 L52.6 76.6 Q54 90 53.4 104 H44.4 Q43 90 46.4 78Z M73.6 78 L67.4 76.6 Q66 90 66.6 104 H75.6 Q77 90 73.6 78Z" fill="#7A9A5A"/>`;
  o+=`<rect x="45.6" y="92" width="6.4" height="5.4" rx="1.2" fill="#6A8A4A"/><rect x="68" y="92" width="6.4" height="5.4" rx="1.2" fill="#6A8A4A"/><path d="M45.6 93.4 H52 M68 93.4 H74.4" stroke="#8AAA6A" stroke-width="1"/><circle cx="48.8" cy="93.8" r=".8" fill="#E0A030"/><circle cx="71.2" cy="93.8" r=".8" fill="#E0A030"/>`;
  // 斜背帶＋望遠鏡
  o+=`<path d="M51 77 L69 99" stroke="#9A6A42" stroke-width="2.2" stroke-linecap="round"/>`+scope9(66,100,-20,.9);
  return o},
 coat:(g,D,J)=>{if(window.W5&&W5.on())return W5.coatG(g,D,J);let o=longSleeve9(J.sl,J.se,'#FFFFFF','#FFFFFF',true);
  o+=`<path d="M45 78 Q60 82 75 78 Q78 90 76 104 H44 Q42 90 45 78Z" fill="${J.sl}"/><path d="M44.6 86 Q60 89 75.4 86 M44.2 95 Q60 98 75.8 95" stroke="${J.se}" stroke-width="1.2" fill="none"/>`;
  o+=`<path d="M60 80 V104" stroke="${J.se}" stroke-width="1.2"/>`+[86,93,100].map(y=>`<circle cx="62.6" cy="${y}" r="1.5" fill="#FFFFFF"/>`).join('');
  o+=`<path d="M48 80 Q50 84 47 87" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".7" stroke-linecap="round"/>`;
  o+=fluffLine(46,77.4,74,77.4,8,2.8,3);
  return o}};
S51.BOOT={
 exp:J=>{const fy=166;return [52,66].map(x=>`<path d="M${x-4.6} ${fy-12} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z" fill="${J.sh}"/><path d="M${x-5.4} ${fy+1.6} H${x+9.6}" stroke="#6A4A2A" stroke-width="1.6"/><path d="M${x-2} ${fy-10} l4 2 M${x-2} ${fy-6.6} l4 2 M${x+2} ${fy-10} l-4 2 M${x+2} ${fy-6.6} l-4 2" stroke="#F2D8A8" stroke-width=".9"/>`).join('')},
 coat:J=>{if(window.W5&&W5.on())return W5.bootG();const fy=166;return [52,66].map(x=>`<path d="M${x-5} ${fy-14} H${x+5} V${fy-3} H${x+7} Q${x+9.8} ${fy-3} ${x+9.8} ${fy+.6} Q${x+9.8} ${fy+3.2} ${x+7} ${fy+3.2} H${x-5} Q${x-6} ${fy+3.2} ${x-5.8} ${fy}Z" fill="#B8A4F4"/><path d="M${x-5.8} ${fy+1.6} H${x+9.8}" stroke="#9480DC" stroke-width="1.6"/>`+fluffLine(x-5,fy-14,x+5,fy-14,4,2.4)).join('')}};
S51.BOY={
 b_explorer9:{n:'探險家衣服',k:'jacket',c:'#E8CC90',l:'#F6E2B8',p:'#B89458',s:'#9A6A42',s51:{t:'exp'},chapter:52},
 b_coat9:{n:'防寒大外套',k:'jacket',c:'#7EBCEE',l:'#C8E4FA',p:'#5A6A9A',s:'#FFFFFF',s51:{t:'coat'},chapter:54}};
S51.BOY.explorer9=Object.assign({},S51.BOY.b_explorer9);S51.BOY.coat9=Object.assign({},S51.BOY.b_coat9);
S51.BJ={
 exp:(g,F,J)=>`<path d="M42.6 77 L52 75.6 Q53.6 96 52.6 118 H40.4 Q39 96 42.6 77Z M77.4 77 L68 75.6 Q66.4 96 67.4 118 H79.6 Q81 96 77.4 77Z" fill="#7A9A5A"/>`
  +`<rect x="42.4" y="96" width="8" height="7" rx="1.4" fill="#6A8A4A"/><rect x="69.6" y="96" width="8" height="7" rx="1.4" fill="#6A8A4A"/><path d="M42.4 97.8 H50.4 M69.6 97.8 H77.6" stroke="#8AAA6A" stroke-width="1"/><circle cx="46.4" cy="98.4" r="1" fill="#E0A030"/><circle cx="73.6" cy="98.4" r="1" fill="#E0A030"/>`
  +`<path d="M49 76 L72 110" stroke="#9A6A42" stroke-width="2.6" stroke-linecap="round"/>`+scope9(70,111,-24,1.05),
 coat:(g,F,J)=>window.W5&&W5.on()?W5.coatB(g,F):`<path d="M41 77 Q60 82 79 77 Q83 96 81 118 H39 Q37 96 41 77Z" fill="#7EBCEE"/><path d="M40.4 88 Q60 92 79.6 88 M40 99 Q60 103 80 99 M40 110 Q60 114 80 110" stroke="#5A9ADC" stroke-width="1.3" fill="none"/>`
  +`<path d="M60 80 V118" stroke="#5A9ADC" stroke-width="1.3"/>`+[88,98,108].map(y=>`<circle cx="63" cy="${y}" r="1.8" fill="#FFFFFF"/>`).join('')+fluffLine(43,76.4,77,76.4,9,3.2,3.4)+`<path d="M45 82 Q47 88 44 92" stroke="#FFFFFF" stroke-width="1.8" fill="none" opacity=".6" stroke-linecap="round"/>`};
S51.BS={
 exp:J=>'',
 coat:J=>window.W5&&W5.on()?W5.slB('',{c:'#7EBCEE'})+W5.cuffB():`<path d="M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z" fill="#FFFFFF"/>`+fluffLine(30.6,111,39.4,111,3,1.8)+fluffLine(80.6,111,89.4,111,3,1.8)};
// 頭飾（公主 120×172 座標；王子往下 3）
S51.HAT={
 explorer:(c='#D8B878',dy=0)=>{const g=uid('eh');const dk=mixc(c,'#000000',.2);return `<g class="s51hat" transform="translate(0 ${dy})"><defs>${rg(g,[[0,mixc(c,'#FFFFFF',.4)],[.6,c],[1,dk]],.35,.25,.9)}</defs>
  <path d="M16 28 Q60 40 104 28 Q106 33 98 35.6 Q60 44 22 35.6 Q14 33 16 28Z" fill="${dk}"/><path d="M18 27 Q60 38 102 27 Q100 31 94 32.6 Q60 40 26 32.6 Q20 31 18 27Z" fill="${c}"/>
  <path d="M32 29 Q30 4 60 2 Q90 4 88 29 Q60 34 32 29Z" fill="url(#${g})"/>
  <path d="M32.6 22 Q60 28 87.4 22 L88 28.6 Q60 34 32 28.6Z" fill="#7A9A5A"/>
  <g transform="translate(78 25.6)"><circle r="4.4" fill="#F2BE48"/><circle r="3" fill="#FFF6D8"/><path d="M0 -2.4 L1 0 L0 2.4 L-1 0Z" fill="#F0604A"/></g>
  <path d="M40 18 Q42 8 52 5" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".5" stroke-linecap="round"/><path d="M60 3 Q61 14 60 22" stroke="${dk}" stroke-width="1.2" fill="none" opacity=".5"/></g>`},
 earmuff:(c='#FF9AC8',dy=0)=>{const g=uid('em');return `<g class="s51hat" transform="translate(0 ${dy})"><defs>${rg(g,[[0,'#FFFFFF'],[.5,mixc(c,'#FFFFFF',.3)],[1,c]],.4,.35,.7)}</defs>
  <path d="M27 46 Q24 6 60 4 Q96 6 93 46" stroke="${mixc(c,'#000000',.15)}" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M27 46 Q24 6 60 4 Q96 6 93 46" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${[[25,48],[95,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10.4" fill="url(#${g})"/>`+fluff9([[x-8,y-6],[x-9,y+1],[x-6,y+7],[x+1,y+9.6],[x+7,y+6],[x+9,y-1],[x+7,y-7],[x,y-10]],2.4)).join('')}
  <circle cx="22" cy="45" r="2.4" fill="#FFFFFF" opacity=".7"/><path d="${heartP(95,48,3)}" fill="#FF6F91" opacity=".8"/></g>`}};
const insTop9=(s,add)=>{let i=s.lastIndexOf('</g>');const secs=s.match(/data-rs="([a-z]+)"/g);if(secs&&secs[secs.length-1]==='data-rs="head"')i=s.lastIndexOf('</g>',i-1);return i>0?s.slice(0,i)+add+s.slice(i):s};
const HEADS51=['explorerhat9','earmuff9'];
const hatOf9=(id,dy)=>id==='explorerhat9'?S51.HAT.explorer(S51.HEAD.explorerhat9.c,dy):S51.HAT.earmuff(dy?'#7EBCEE':S51.HEAD.earmuff9.c,dy);
S51.wrapPrincess=fn=>function(look,a,vb){if(!look||!HEADS51.includes(look.head))return fn.apply(this,arguments);
 let s=fn.apply(this,arguments);return insTop9(s,hatOf9(look.head,0))};
S51.wrapBoy=fn=>function(look,a,vb){if(!look||!HEADS51.includes(look.head))return fn.apply(this,arguments);
 let s=fn.apply(this,arguments);return insTop9(s,hatOf9(look.head,3))};
S51.ICON={get explorerhat9(){return `<svg viewBox="12 -4 96 50" aria-hidden="true">${S51.HAT.explorer()}</svg>`},get earmuff9(){return `<svg viewBox="10 -2 100 64" aria-hidden="true">${S51.HAT.earmuff()}</svg>`}};
/* ===================== 4. 房間佈置（100×100 完整 <svg>）：會轉的發光地球儀、月曆 =====================
 * 地球儀：木頭底座、金色弧架、地球表面一直慢慢轉（s51spin：只移動地圖那一條，球本身不動）；點了轉快一圈、亮一下（hook 裡的 rmEnhance）
 * 月曆：上面一排季節小圖（掛在牆上、一頁一個月）、下面格子、今天用愛心圈起來；沒有字 */
// 地球表面是一條「攤開的世界地圖」，在圓形裡左右移動，看起來像在轉
const spinMap=(g,cx,cy,r,dur=24)=>{const w=r*4,h=r*2;const m=S51.worldMap(w,h,{bg:false,pin:false}),m2=S51.worldMap(w,h,{bg:false,pin:false});
 return `<g clip-path="url(#${g}c)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g}o)"/><g class="s51spin" style="animation-duration:${dur}s"><g transform="translate(${n(cx-r)} ${n(cy-r)})">${m}<g transform="translate(${n(w)} 0)">${m2}</g></g></g>
 <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g}sh)"/></g>`};
const globeRoomIn=()=>{const g=uid('rg');const cx=50,cy=42,r=26;
 return `<defs>${rg(g+'o',[[0,'#A8E2FF'],[.6,'#5CB8F0'],[1,'#2E7CC8']],.36,.3,.8)}${rg(g+'sh',[[0,'#FFFFFF',.35],[.5,'#FFFFFF',0],[.85,'#1E3A7A',.18],[1,'#1E3A7A',.35]],.32,.28,.75)}${rg(g+'gl',[[.55,'#CFF4FF',0],[.78,'#CFF4FF',.55],[1,'#CFF4FF',0]],.5,.5,.5)}<clipPath id="${g}c"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs>
 ${shd(50,94,26,3.4,.18)}<g class="s51glow"><circle cx="${cx}" cy="${cy}" r="${r*1.5}" fill="url(#${g}gl)"/></g>
 <path d="M30 94 Q30 84 50 82 Q70 84 70 94Z" fill="#B07A48"/><path d="M34 90 Q50 85 66 90" stroke="#D8A878" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="46" y="70" width="8" height="14" rx="3" fill="#9A6A42"/>
 <path d="M${cx+r*.5} ${cy+r*.98} A${r+6} ${r+6} 0 1 0 ${cx-r*.98} ${cy-r*.5}" stroke="#E8B040" stroke-width="3.4" fill="none" stroke-linecap="round" transform="rotate(-20 ${cx} ${cy})"/>
 ${spinMap(g,cx,cy,r)}
 <path d="M${cx-r*.6} ${cy-r*.42} Q${cx-r*.46} ${cy-r*.72} ${cx-r*.16} ${cy-r*.82}" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>
 <circle cx="${cx}" cy="${cy-r-5}" r="2.6" fill="#F2BE48"/><circle cx="${cx}" cy="${cy+r+5}" r="2.6" fill="#F2BE48"/>
 <g class="rd4tw" style="animation-duration:2.6s"><path d="${spark(80,18,4)}" fill="#FFF2A8"/><path d="${spark(18,58,3)}" fill="#FFF6C8"/></g>`};
// 月曆（季節小圖照現在的月份；m 沒給就用今天）
const MONTH_IC=[null,
 (x,y,s)=>T(x,y,s,`<circle r="7" fill="#FFFFFF"/><circle cx="-2.4" cy="-1" r="1" fill="#3A3150"/><circle cx="2.4" cy="-1" r="1" fill="#3A3150"/><path d="M-7 -6 L0 -12 L7 -6Z" fill="#F25A6A"/><circle cy="-12" r="1.6" fill="#FFFFFF"/>`), // 1 雪人
 (x,y,s)=>T(x,y,s,`<path d="M-8 4 H8 L7 -6 H-7Z" fill="#F25A6A"/><path d="M-7 -6 Q0 -12 7 -6" stroke="#FFCB4D" stroke-width="2" fill="none"/><circle cy="-1" r="2" fill="#FFCB4D"/>`), // 2 紅燈籠
 (x,y,s)=>T(x,y,s,`${[0,72,144,216,288].map(t=>`<ellipse cx="0" cy="-3.6" rx="2.6" ry="4" fill="#FFB8D4" transform="rotate(${t})"/>`).join('')}<circle r="2" fill="#FFE27A"/>`), // 3 花
 (x,y,s)=>T(x,y,s,`<path d="M-7 2 Q-7 -6 0 -7 Q7 -6 7 2Z" fill="#7EC6F0"/><path d="M0 2 V8 Q0 10 -2 9" stroke="#9A6A42" stroke-width="1.4" fill="none"/>${[[-3,4],[2,6],[5,3]].map(([a,b])=>`<path d="M${a} ${b} v2" stroke="#7EC6F0" stroke-width="1.2"/>`).join('')}`), // 4 雨傘
 (x,y,s)=>T(x,y,s,`<path d="M0 8 V-2" stroke="#5CB85A" stroke-width="1.6"/><path d="M0 -2 Q-6 -2 -6 -8 Q-3 -6 0 -10 Q3 -6 6 -8 Q6 -2 0 -2Z" fill="#FF8AB8"/><path d="M0 4 Q-5 2 -6 -1" stroke="#5CB85A" stroke-width="1.4" fill="none"/>`), // 5 康乃馨
 (x,y,s)=>T(x,y,s,`<path d="M-8 4 Q0 -2 8 4 L4 6 H-4Z" fill="#FFB870"/><path d="M-2 2 L0 -8 L6 0" stroke="#9A6A42" stroke-width="1.2" fill="#FFFFFF"/>`), // 6 龍舟小船
 (x,y,s)=>T(x,y,s,`<circle r="6" fill="#FFE27A"/>${Array.from({length:8},(_,k)=>`<path d="M0 -8 V-10" stroke="#FFCB4D" stroke-width="1.6" stroke-linecap="round" transform="rotate(${k*45})"/>`).join('')}`), // 7 太陽
 (x,y,s)=>T(x,y,s,`<path d="M-7 -4 Q0 -10 7 -4 Q8 4 0 7 Q-8 4 -7 -4Z" fill="#5CB85A"/><path d="M-6 -2 Q0 4 6 -2" stroke="#FFFFFF" stroke-width="1.4" fill="none"/><path d="M-6 2 Q0 8 6 2" stroke="#F25A6A" stroke-width="1" fill="none" opacity=".5"/>`), // 8 西瓜
 (x,y,s)=>T(x,y,s,`<path d="M-6 6 Q-8 -2 0 -7 Q8 -2 6 6Z" fill="#FFCB4D"/><path d="M0 -7 Q2 -10 4 -9" stroke="#9A6A42" stroke-width="1.4" fill="none"/><path d="M-3 0 h6" stroke="#E0A030" stroke-width="1"/>`), // 9 柚子
 (x,y,s)=>T(x,y,s,`<path d="${leafP(0,0,7,-40)}" fill="#FFA84A"/><path d="M-5 4 L5 -4" stroke="#E8742E" stroke-width="1"/>`), // 10 葉子
 (x,y,s)=>T(x,y,s,`<path d="${leafP(-2,0,6,30)}" fill="#F25A3A"/><path d="${leafP(3,2,5,-60)}" fill="#FFD27A"/>`), // 11 落葉
 (x,y,s)=>T(x,y,s,`<path d="M0 -9 L6 2 H-6Z M0 -4 L8 7 H-8Z" fill="#4A9A6A"/><rect x="-1.4" y="7" width="2.8" height="3" fill="#9A6A42"/><path d="${star5(0,-10,2.4)}" fill="#FFE27A"/>`)]; // 12 小樹＋星星
S51.MONTH_IC=MONTH_IC;
const SEAS_OF=m=>m>=3&&m<=5?'spring':m>=6&&m<=8?'summer':m>=9&&m<=11?'autumn':'winter';
S51.seasonOf=SEAS_OF;
const calIn=(m)=>{if(!m){try{m=new Date().getMonth()+1}catch(e){m=11}}const g=uid('cl');const se=SEAS_OF(m);const top={spring:'#FFB8D4',summer:'#7EC6F0',autumn:'#FFA84A',winter:'#A8C8EC'}[se];
 let d=`<defs>${lg(g,[[0,'#FFFFFF'],[1,'#F4F0FA']])}</defs><rect x="14" y="12" width="74" height="84" rx="5" fill="#000" opacity=".12"/><rect x="12" y="9" width="74" height="84" rx="5" fill="url(#${g})"/>`;
 d+=`<path d="M12 14 Q12 9 17 9 H81 Q86 9 86 14 V34 H12Z" fill="${top}"/><circle cx="30" cy="9" r="3.4" fill="#8A8EA8"/><circle cx="68" cy="9" r="3.4" fill="#8A8EA8"/><rect x="28.6" y="3" width="2.8" height="8" rx="1.4" fill="#5A5C74"/><rect x="66.6" y="3" width="2.8" height="8" rx="1.4" fill="#5A5C74"/>`;
 d+=MONTH_IC[m](49,22,1.25);
 // 格子（7×5，用小圓點代替數字）；今天的那一格用愛心圈起來
 const today=(()=>{try{return new Date().getDate()}catch(e){return 12}})();const row=Math.min(4,Math.floor((today-1)/7)),col=(today-1)%7;
 for(let r=0;r<5;r++)for(let c=0;c<7;c++){const x=18+c*9.6,y=41+r*10.2;d+=`<rect x="${n(x)}" y="${n(y)}" width="8" height="8" rx="1.6" fill="${c===0||c===6?'#FFE6EE':'#EEF2FA'}"/><circle cx="${n(x+4)}" cy="${n(y+4)}" r="1.1" fill="${c===0||c===6?'#F28AA8':'#9AA4C8'}"/>`}
 d+=`<path d="${heartP(22+col*9.6,45+row*10.2,5.4)}" fill="none" stroke="#FF6F91" stroke-width="1.8"/>`;
 d+=`<path d="M16 38 H82" stroke="#E0DAF0" stroke-width="1"/><path d="M78 90 L86 82 V88 Q86 93 81 93Z" fill="#E8E2F4"/>`;
 return d};
S51.ROOM={get globe9(){return `<svg viewBox="0 0 100 100" aria-hidden="true">${globeRoomIn()}</svg>`},get cal9(){return `<svg viewBox="0 0 100 100" aria-hidden="true">${calIn()}</svg>`}};
S51.ROOM_NAME={globe9:'會發光的地球儀',cal9:'月曆'};
// 位置（800×400）：月曆＝H5 畫框下面的牆（292–345 × 132–198）；地球儀＝床頭櫃上、檯燈左邊的空位（照 qa/v24/s9art 的房間截圖量）
S51.ROOMPOS={cal9:[294,136,50],globe9:[250,222,46]};
S51.roomPlace=(id,x,y,w)=>{try{if(x==null){const sp=G.__H23&&typeof G.__H23.spot==='function'?G.__H23.spot(id):null;if(sp&&sp.w){x=sp.x;y=sp.y;w=Math.min(sp.w,sp.h||sp.w)}}}catch(e){}
 if(x==null){const p=S51.ROOMPOS[id]||[0,0,50];x=p[0];y=p[1];w=p[2]}
 const inner=id==='globe9'?globeRoomIn():id==='cal9'?calIn():'';return inner?`<svg class="s51rm" data-id="${id}" x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 100 100" overflow="visible">${inner}</svg>`:''};
S51.roomThumb=id=>{const s=S51.ROOM[id];return s?s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '):''};
S51.calSVG=(m,a='')=>`<svg viewBox="0 0 100 100" ${a} aria-hidden="true">${calIn(m)}</svg>`;
/* ===================== 5. 地球探險家徽章、小徽章（圖鑑一排）、章節圓章、大地圖第十一段圖示、獎狀 ===================== */
// 五章的小圖示（-10～10 座標）：地球（一半亮一半暗）、攤開的地圖、雪山和河流、仙人掌和太陽、火山和大樹
S51.BADGE_IC=[
 `<circle r="9" fill="#5AB4EC"/><path d="M-6 -5 Q-2 -8 2 -5 Q4 -2 1 0 Q-3 1 -5 -1Z M2 3 Q5 1 7 3 Q6 7 3 7Z M-7 3 Q-4 4 -4 7 Q-7 6 -7 3Z" fill="#86D88E"/><path d="M0 -9 A9 9 0 0 1 0 9 A4 9 0 0 0 0 -9Z" fill="#1E2460" opacity=".5"/><path d="${star5(5,-4,1.6)}" fill="#FFF3B0"/><path d="M-6 -6 Q-4 -8 -1 -8.6" stroke="#FFFFFF" stroke-width="1.2" fill="none" opacity=".6" stroke-linecap="round"/>`,
 `<path d="M-10 -6 L-4 -8 L3 -6 L10 -8 V6 L3 8 L-4 6 L-10 8Z" fill="#BFE6FA"/><path d="M-4 -8 V6 M3 -6 V8" stroke="#8AC4E8" stroke-width=".9"/><path d="M-8 -3 Q-6 -5 -5 -2 Q-6 1 -8 0Z M0 -4 Q2 -5 3 -2 L1 1Z M5 -1 Q8 -2 8 2 Q6 4 5 2Z" fill="#86D88E"/><path d="M6 -6 Q3.6 -9 3.6 -10.4 A2.4 2.4 0 0 1 8.4 -10.4 Q8.4 -9 6 -6Z" fill="#FF6F91"/>`,
 `<path d="M-10 6 L-3 -7 L1 -1 L4 -5 L10 6Z" fill="#8A9AB8"/><path d="M-5.6 -2.4 L-3 -7 L-0.6 -2.6 L-2 -3.4 L-3 -2 L-4 -3.4Z" fill="#FFFFFF"/><path d="M-2 6 Q0 2 3 4 Q6 6 8 9 L4 9 Q2 7 -2 9Z" fill="#5AB4EC"/>`,
 `<circle cx="5" cy="-5" r="4" fill="#FFCB4D"/><path d="M-10 8 Q0 2 10 8Z" fill="#F2C86A"/><path d="M-3 7 V-5 Q-3 -8 0 -8 Q3 -8 3 -5 V7Z M-3 0 H-6 Q-7.6 0 -7.6 -2 V-4.6 M3 -1 H6 Q7.6 -1 7.6 -3 V-5.6" fill="#5CB85A" stroke="#5CB85A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
 `<path d="M-10 8 L-4 -4 H0 L4 8Z" fill="#B89A88"/><ellipse cx="-2" cy="-4" rx="2.4" ry="1" fill="#FF8A4A"/><circle cx="-1" cy="-8" r="2" fill="#FFFFFF" opacity=".8"/><circle cx="1" cy="-11" r="1.4" fill="#FFFFFF" opacity=".7"/><rect x="5.4" y="1" width="2" height="7" fill="#9A6A42"/><circle cx="6.4" cy="-1" r="4.6" fill="#FFA84A"/><circle cx="5" cy="-2.6" r="1.4" fill="#FFD27A"/>`];
S51.BADGE=(a='')=>{const g='b51'+Math.random().toString(36).slice(2,7);
 const ring=S51.BADGE_IC.map((s,k)=>{const t=-Math.PI/2+k*2*Math.PI/5,x=100+Math.cos(t)*60,y=98+Math.sin(t)*60;return `<g transform="translate(${n(x)} ${n(y)})"><circle r="15" fill="#FFFFFF" stroke="#3A8AD0" stroke-width="2"/><g transform="scale(1.05)">${s}</g></g>`}).join('');
 return `<svg ${a} viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${g}" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#F4FBFF"/><stop offset="1" stop-color="#C8E6F6"/></radialGradient></defs>
  <path d="M70 152 L56 196 L76 186 L86 200 L96 158Z" fill="#4FC4AE"/><path d="M130 152 L144 196 L124 186 L114 200 L104 158Z" fill="#F2C86A"/>
  <circle cx="100" cy="98" r="84" fill="#FFD24D" stroke="#C8962A" stroke-width="4"/><circle cx="100" cy="98" r="76" fill="url(#${g})"/>
  <g transform="translate(74 72) scale(.26)">${S51.globeIn({lon:121,lat:16,r:100,glowRing:false,pin:1})}</g>
  <path d="${star5(124,76,9)}" fill="#FFCB4D" stroke="#E0962A" stroke-width="1"/><path d="${star5(124,76,4)}" fill="#FFF6C8"/>${ring}</svg>`};
S51.MINI_C=['#DDF0FC','#E2F4FA','#E6ECF6','#FFF2D8','#FFE8DC'];
S51.MINI=(k,a='')=>{const c=S51.MINI_C[k]||'#EEF2FA';return `<svg ${a} viewBox="0 0 100 100" aria-hidden="true"><path d="M34 76 L26 98 L38 92 L44 100 L50 80Z" fill="#4FC4AE"/><path d="M66 76 L74 98 L62 92 L56 100 L50 80Z" fill="#F2C86A"/>
  <circle cx="50" cy="46" r="40" fill="#FFD24D" stroke="#C8962A" stroke-width="3"/><circle cx="50" cy="46" r="34" fill="${c}" stroke="#FFF6D0" stroke-width="2.4"/><g transform="translate(50 46) scale(2.6)">${S51.BADGE_IC[k]||''}</g></svg>`};
// 章節圓章（64×64；大地圖第十一段、章節選單用；不用 emoji）
const SEALC9=[['#8EC8F2','#3A8AD0'],['#7ED8D0','#2EA898'],['#A8B8E0','#6A7EB8'],['#FFD27A','#E0A030'],['#FFA88A','#E0604A']];
S51.CHIC={};[51,52,53,54,55].forEach((c,k)=>{const [a,b]=SEALC9[k];S51.CHIC[c]=`<circle cx="32" cy="33" r="29" fill="${b}"/><circle cx="32" cy="31" r="29" fill="#FFD24D"/><circle cx="32" cy="31" r="25" fill="${a}"/><circle cx="32" cy="31" r="21" fill="#FFFFFF" opacity=".92"/><g transform="translate(32 31) scale(1.75)">${S51.BADGE_IC[k]}</g><path d="M14 20 Q18 12 26 9" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>`});
// 大地圖第十一段「星光地球探險」：小熱氣球飛過地球
Object.defineProperty(S51,'ARCIC',{enumerable:true,configurable:true,get(){return `<g transform="translate(6 18) scale(.26)">${S51.globeIn({lon:121,lat:16,r:100,glowRing:false})}</g><g transform="translate(30 0) scale(.2)">${S51.balloonIn({noHero:1,noPet:1,still:1})}</g><path d="${star5(12,12,4)}" fill="#FFE27A"/>`}});
// 獎狀「星光地球探險家獎狀」（文字由 A9 的 __s9data.FIN／S9FIN 提供；沒有時用這裡的暫定文字）
S51.FIN0={cert_title:'星光地球探險家',cert_to:'最棒的地球探險家',cert_sign:'機器人嘀嘀　和地球上的朋友們',cert_body:['你坐著星光熱氣球，','完成了第九季','「星光地球探險」五章，','<br>','知道地球是圓的、會自己轉，','<br>','認識七大洲、五大洋，','<br>','跟著小水滴從高山流到大海，','<br>','把動物送回沙漠、草原、雨林和冰原，','<br>','還看大樹走過春夏秋冬，','<br>','是最棒的星光地球探險家！']};
const fin9=()=>{try{const D=G.__s9data;if(D&&D.FIN&&D.FIN.cert_title)return D.FIN;if(D&&D.S9FIN&&D.S9FIN.cert_title)return D.S9FIN}catch(e){}try{if(G.S9FIN&&G.S9FIN.cert_title)return G.S9FIN}catch(e){}const v=EV('typeof S9FIN!=="undefined"?S9FIN:null');return v&&v.cert_title?v:S51.FIN0};
S51.certHTML=(o)=>{const F=fin9();const nm=(o.name||'').trim();const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const body=Array.isArray(F.cert_body)?F.cert_body:[String(F.cert_body||'')];
 return `<div class="card certcard cert3 cert9" role="dialog" aria-label="${esc(F.cert_title)}獎狀"><div class="certin"><div class="certrib">獎　狀</div>
  <div class="certtt">${esc(F.cert_title)}</div><div class="certto">頒給：<b>${nm?esc(nm):esc(F.cert_to||'')}</b></div>
  <div class="certbody">${body.map(s=>s==='<br>'?'<br>':`<span>${esc(s)}</span>`).join('')}</div>
  <div class="certart"><span>${o.hero||''}</span><span class="c3badge">${S51.BADGE()}</span><span class="u">${o.pet||''}</span></div>
  <div class="certfoot"><div><div class="certsig">${esc(F.cert_sign||'')}</div><div class="certdt">${o.date||''}</div></div><span class="c3mini">${G.CH51.didi51.svg('',  'happy')}</span></div></div>
  <button class="btn" id="certok">好棒！</button></div>`};
S51.CERT_CSS=`.cert9 .certin{background:linear-gradient(180deg,#F4FBFF,#E2F2FA)}.cert9 .certrib{background:linear-gradient(90deg,#3A8AD0,#4FC4AE,#F2C86A)}.cert9 .certtt{color:#2E6AA8;text-shadow:0 2px 0 #DCEEF8}.cert9 .c3badge svg{height:100%;width:auto}`;
/* ===================== 7. 遊樂園禮物（第 51～55 章第 3、6、9 關）：塗色本 5 張、房間玩具 2 樣、手作小工坊 cr_leaf 的圖 =====================
 * 圖都在這裡（S51.G22ART／G22SIL／PICS／RTOY／CR_LEAF）；接進遊戲的部分在檔案最後面那一段（__ev 外殼，所有 mod 跑完才做） */
const sheet9=(u,mini)=>`<defs>${lg(u+'p',[[0,'#FFFFFF'],[1,'#F3ECFF']])}${lg(u+'k',[[0,'#9FD8FF'],[1,'#4A9AE0']],1,0)}<clipPath id="${u}c"><rect x="12" y="11" width="36" height="42" rx="3"/></clipPath></defs>${sh64(33,24)}
 <g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="49" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)">${mini}</g>
  <rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9" transform="rotate(4 30 8)"/><path d="M13 13 Q12 30 14 52" stroke="#fff" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/></g>
 <g transform="rotate(38 50 46)"><rect x="44" y="30" width="9" height="26" rx="3" fill="url(#${u}k)"/><path d="M44 56 H53 L48.5 63Z" fill="#CFEAFF"/><path d="M47 60 L48.5 63 L50 60Z" fill="#3A8AD0"/><rect x="44" y="35" width="9" height="3" fill="#fff" opacity=".6"/></g>
 <g class="g22fx"><path d="${spark(55,10,3.6)}" fill="#FFE27A"/><path d="${spark(7,40,2.4)}" fill="#FFF3C4"/></g>`;
const mini9=(svgInner,vb)=>`<rect x="10" y="10" width="40" height="46" fill="#E4F4FF"/><svg x="11" y="12" width="38" height="42" viewBox="${vb}">${svgInner}</svg>`;
// 熱氣球小夜燈（房間玩具格；100×120）、小指南針（100×80）
const lampIn=(u,on=1)=>`<defs>${rg(u+'g',[[0,'#FFF6C8',.9],[1,'#FFF6C8',0]])}${lg(u+'b',[[0,'#D2B4FF'],[1,'#9A6CF0']])}</defs>
 ${on?`<circle class="s51lglow" cx="50" cy="46" r="46" fill="url(#${u}g)"/>`:''}<ellipse cx="50" cy="116" rx="30" ry="3.4" fill="#3A2A5A" opacity=".18"/>
 <path d="M30 116 Q30 104 50 104 Q70 104 70 116Z" fill="url(#${u}b)"/><rect x="48" y="84" width="4" height="22" fill="#C8B0E8"/>
 <g class="s51lbob"><g transform="translate(20 2) scale(.375)">${envelope(u,['#FFC8E0','#D8C8FF','#FFF0A0','#C8E8FF','#C8F0C8'])}<path d="M62 125 L58 165 M98 125 L102 165" stroke="#B88A5A" stroke-width="2.4"/><path d="M54 165 H106 L102 196 Q101 200 96 200 H64 Q59 200 58 196Z" fill="#E8B070"/><path d="${star5(80,182,6)}" fill="#FFE27A"/></g></g>
 <g class="g22fx">${[[14,20],[86,24],[80,70]].map(([x,y],k)=>`<g class="rd4tw" style="animation-delay:${k*.6}s"><path d="${spark(x,y,3.4)}" fill="#FFF2A8"/></g>`).join('')}</g>`;
const compassIn=(u)=>`<defs>${rg(u+'f',[[0,'#FFFFFF'],[1,'#E8EEF8']])}${lg(u+'r',[[0,'#F2C860'],[1,'#C8902A']])}</defs><ellipse cx="50" cy="76" rx="34" ry="3.4" fill="#3A2A5A" opacity=".18"/>
 <ellipse cx="50" cy="66" rx="34" ry="10" fill="#B07A28"/><ellipse cx="50" cy="60" rx="34" ry="14" fill="url(#${u}r)"/><ellipse cx="50" cy="58" rx="28" ry="10.6" fill="url(#${u}f)"/>
 ${[0,90,180,270].map(a=>{const t=a*D2R;return `<circle cx="${n(50+Math.sin(t)*24)}" cy="${n(58-Math.cos(t)*9)}" r="1.6" fill="${a===0?'#F0604A':'#9AA4C8'}"/>`}).join('')}
 <g class="s51needle" style="transform-origin:50px 58px"><path d="M50 49 L54 58 H46Z" fill="#F0604A"/><path d="M50 67 L54 58 H46Z" fill="#8A9AB8"/></g><circle cx="50" cy="58" r="2.2" fill="#E8B040"/>
 <path d="M28 54 Q34 49 42 48" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round"/><circle cx="50" cy="44" r="4" fill="none" stroke="#E8B040" stroke-width="2.4"/>`;
S51.RTOY={rm_balloonlamp:()=>`<svg viewBox="0 0 100 120" class="s51toy s51lamp" aria-hidden="true">${lampIn(uid('lp'))}</svg>`,rm_compass:()=>`<svg viewBox="0 0 100 80" class="s51toy s51cmp" aria-hidden="true">${compassIn(uid('cp'))}</svg>`};
// --- 手作小工坊：四季樹葉拼貼（cr_leaf）：A9 在 m8tc 已經把作品 leaf9（樹葉形狀的紙、葉脈、小繩圈、葉柄，掛在牆上）接進 m9zj 的作品表；
//     這裡畫同一片樹葉的禮物圖（紙上貼了四季的小葉子：春天粉紅花瓣、夏天綠葉、秋天橘紅葉、冬天小雪花）；也給一個可以加的零件 S51.CR_LEAF.parts.leaves ---
const LEAFPIECE='M100 16 Q150 40 162 92 Q170 140 128 168 Q110 180 100 192 Q90 180 72 168 Q30 140 38 92 Q50 40 100 16Z';
const leaves4=u=>[[76,66,'#FFB8D4',-30],[126,68,'#6CC46A',30],[128,132,'#F2703A',150],[72,130,null,0]].map(([x,y,c,r],k)=>c?`<path d="${leafP(x,y,22,r)}" fill="${c}" stroke="${mixc(c,'#000000',.15)}" stroke-width="1.4"/><path d="M${n(x-15*Math.cos(r*D2R))} ${n(y-15*Math.sin(r*D2R))} L${n(x+15*Math.cos(r*D2R))} ${n(y+15*Math.sin(r*D2R))}" stroke="#FFFFFF" stroke-width="2.4" opacity=".7"/>`:`<g transform="translate(${x} ${y}) scale(1.6)">${[0,60,120].map(a=>`<path d="M0 -12 V12 M-3.4 -8 L0 -4.6 L3.4 -8 M-3.4 8 L0 4.6 L3.4 8" stroke="#7EC0EC" stroke-width="2.8" fill="none" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#FFFFFF" stroke="#7EC0EC" stroke-width="1.4"/></g>`).join('');
S51.CR_LEAF={n:'四季樹葉拼貼',gift:'cr_leaf',piece:LEAFPIECE,parts:{leaves:{at:[100,96],z:'front',box:[56,46,90,100],d:leaves4}}};
const leafGift=u=>{const pp=u+'pp';return `${sh64(32,16)}<g transform="translate(4.6 1.4) scale(.28)"><defs>${lg(pp,[[0,'#FFE88A'],[1,'#FFC24A']])}</defs>
 <path d="M92 22 Q88 2 100 2 Q112 2 108 22" stroke="#FF8FB8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M100 178 Q98 190 104 198" stroke="#A8743A" stroke-width="7" fill="none" stroke-linecap="round"/>
 <path d="${LEAFPIECE}" fill="url(#${pp})"/><g stroke="#E8A030" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"><path d="M100 30 V186"/><path d="M100 70 L70 52 M100 70 L130 52 M100 108 L62 88 M100 108 L138 88 M100 146 L70 130 M100 146 L130 130"/></g>
 ${leaves4(u)}<path d="M70 40 Q56 60 52 84" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/></g>`};
// --- G22.ART（64×64；每次讀都是新的字串） ---
const ART9={
 col_balloon:u=>sheet9(u,mini9(`<rect width="160" height="220" fill="#E4F4FF"/>`+S51.balloonIn({noHero:1,noPet:1,still:1}),'0 0 160 220')),
 col_globe:u=>sheet9(u,mini9(S51.globeIn({stand:1,lon:121,glowRing:false}),'0 0 200 200')),
 col_mountain:u=>sheet9(u,`<rect x="10" y="10" width="40" height="46" fill="#E4F4FF"/><rect x="10" y="40" width="40" height="16" fill="#BDEB9A"/>`+mountain9(10,42,26,24,'#9AA8C8','#6A7AA0',true,5)+mountain9(26,42,24,18,'#8ACB7A','#5A9A5A',false,6)+`<path d="M28 42 Q24 48 30 52 Q36 56 50 54 V57 H30 Q20 52 26 42Z" fill="#5AB4EC"/>`),
 col_camel:u=>sheet9(u,`<rect x="10" y="10" width="40" height="46" fill="#FFF2D8"/><circle cx="42" cy="17" r="4" fill="#FFCB4D"/><path d="M10 46 Q30 40 50 46 V56 H10Z" fill="#F2C86A"/><g transform="translate(9 14) scale(.38)">${camelAN('happy').replace(/<ellipse cx="50" cy="96"[^>]*\/>/,'')}</g>`),
 col_volcano:u=>sheet9(u,`<rect x="10" y="10" width="40" height="46" fill="#E4F4FF"/><rect x="10" y="42" width="40" height="14" fill="#7ECCF2"/>`+volcanoHill(26,46,30,24,.22,{})+`<rect x="38" y="36" width="2" height="8" fill="#9A6A42"/><circle cx="39" cy="34" r="5" fill="#FFA84A"/>`),
 rm_balloonlamp:u=>`${sh64(32,16)}<g transform="translate(7 1) scale(.5)">${lampIn(u)}</g><g class="g22fx"><path d="${spark(54,12,3.4)}" fill="#FFE27A"/></g>`,
 rm_compass:u=>`<g transform="translate(-1 0) scale(.66)">${compassIn(u)}</g><g class="g22fx"><path d="${spark(52,12,3.4)}" fill="#FFE27A"/><path d="${spark(10,20,2.4)}" fill="#FFF3B0"/></g>`,
 cr_leaf:u=>leafGift(u)+`<g class="g22fx"><path d="${spark(54,8,3.2)}" fill="#FFE27A"/><circle cx="9" cy="14" r="2" fill="#FFB3D1"/></g>`};
const artOf9=id=>`<svg viewBox="0 0 64 64" aria-hidden="true">${ART9[id](uid(id.slice(0,3)))}</svg>`;
function stripFx9(s){let i,guard=0;while((i=s.indexOf('<g class="g22fx">'))>=0&&guard++<20){let d=0,j=-1;const re=/<g[\s>]|<\/g>/g;re.lastIndex=i;let m;while((m=re.exec(s))){if(m[0]==='</g>'){d--;if(d===0){j=m.index+4;break}}else d++}if(j<0){s=s.slice(0,i);break}s=s.slice(0,i)+s.slice(j)}return s}
const silOf9=(id,c='#8C7CE6')=>{let s=artOf9(id);s=s.replace(/<ellipse cx="[\d.]+" cy="60\.5"[^>]*\/>/g,'').replace(/<circle class="s51lglow"[^>]*\/>/g,'');s=stripFx9(s);
 return s.replace(/<defs>[\s\S]*?<\/defs>/g,'').replace(/clip-path="[^"]*"/g,'').replace(/(fill|stroke)="(?!none)[^"]*"/g,(m,a)=>a+'="'+c+'"').replace(/ (?:fill-|stroke-)?opacity="[^"]*"/g,'')};
S51.G22ART={};S51.G22SIL={};Object.keys(ART9).forEach(id=>{S51.G22ART[id]=()=>artOf9(id);S51.G22SIL[id]=()=>silOf9(id)});
// --- 塗色本 5 張（200×200；r＝可以塗的區塊，後面的蓋在前面；deco43＝畫在線上面、不能塗） ---
{const INK='#3A2A5C';const dl=(d,w=2.5)=>`<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 const dot=(x,y,r=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;const hi=(x,y,r=1.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>`;const C=(t,a)=>[t,a];
 // 熱氣球：天空、兩朵雲、太陽、球的五片（中間一片有星星）、裙邊、籃子、遠山、草地、小鳥
 const gore=(a,b)=>{const ys=[];for(let y=18;y<=128;y+=10)ys.push(y);ys.push(128);const hw=y=>{const t=(y-18)/110;return Math.sin(Math.min(1,t*1.15)*Math.PI*.92)*58+ (t>.85?(t-.85)*-60:0)};
  const L=ys.map(y=>[100+a*hw(y),y]),Rr=ys.slice().reverse().map(y=>[100+b*hw(y),y]);return 'd="'+ringPath(L.concat(Rr))+'"'};
 const GS=[-1,-.62,-.2,.2,.62,1];
 const BALLOON={n:'熱氣球',g22:'col_balloon',cat47:'adv',lv47:2,lw43:5,r:[
  C('rect','x="0" y="0" width="200" height="200"'),C('path','d="M0 176 Q50 160 100 172 Q150 160 200 172 V200 H0Z"'),C('path','d="M0 182 Q40 168 80 178 L60 200 H0Z"'),
  C('circle','cx="176" cy="26" r="14"'),C('path','d="M10 60 Q10 48 22 50 Q28 40 40 46 Q52 46 50 58 Q52 66 42 66 H18 Q8 66 10 60Z"'),C('path','d="M150 98 Q150 88 160 90 Q166 82 176 86 Q188 86 186 96 Q188 104 178 104 H158 Q148 104 150 98Z"'),
  ...GS.slice(0,5).map((a,k)=>C('path',gore(a,GS[k+1]))),
  C('path','d="M76 128 Q100 136 124 128 L122 138 Q100 144 78 138Z"'),
  C('path','d="M80 160 H120 L116 190 Q115 194 110 194 H90 Q85 194 84 190Z"'),C('rect','x="76" y="156" width="48" height="8" rx="4"'),
  C('path',`d="${star5(100,74,13)}"`)],
  deco43:dl('M80 138 L82 156 M90 140 L92 156 M110 140 L108 156 M120 138 L118 156',2)+dl('M86 170 H114 M87 180 H113',1.6)+dl('M96 164 V192 M104 164 V192',1.4)+dl('M40 112 q4 -4 8 0 q4 -4 8 0 M60 124 q3 -3 6 0 q3 -3 6 0',2)+dl('M170 12 L168 6 M186 16 L190 10 M190 30 H196',2)+dl('M60 44 Q66 36 76 32',2.4)};
 // 地球：大大的地球（陸地兩三塊）、地球儀架子、星星、月亮
 const GLOBE={n:'地球',g22:'col_globe',cat47:'nature',lv47:2,lw43:5,r:[
  C('rect','x="0" y="0" width="200" height="200"'),C('circle','cx="100" cy="88" r="64"'),
  C('path','d="M60 52 Q76 40 96 46 Q106 56 98 70 Q86 74 82 86 Q72 92 62 84 Q52 70 60 52Z"'),C('path','d="M112 40 Q132 40 146 58 Q152 72 142 78 Q128 74 120 64 Q108 56 112 40Z"'),
  C('path','d="M108 96 Q124 92 136 104 Q140 122 126 132 Q112 130 108 116 Q102 104 108 96Z"'),C('path','d="M60 108 Q72 106 76 116 Q74 128 64 128 Q54 120 60 108Z"'),
  C('path','d="M148 152 A66 66 0 0 1 34 70 L40 72 A60 60 0 0 0 144 146Z"'),C('rect','x="94" y="152" width="12" height="20" rx="3"'),C('path','d="M60 192 Q60 172 100 170 Q140 172 140 192Z"'),
  C('path',`d="${star5(30,30,10)}"`),C('path',`d="${star5(172,40,8)}"`),C('path','d="M176 132 A16 16 0 1 0 186 160 A12 12 0 1 1 176 132Z"')],
  deco43:dl('M60 60 Q66 54 74 52',2.4)+dl('M44 88 H156 M52 62 Q100 74 148 62 M52 114 Q100 102 148 114',1.4)+`<path d="M100 24 Q70 88 100 152 Q130 88 100 24Z" fill="none" stroke="${INK}" stroke-width="1.4"/>`+dot(100,24,3)+dot(100,152,3)+dl('M120 112 L122 108',2)};
 // 高山和河流：兩座山（雪頂）、雲、太陽、河從山上流下來進湖、樹、小船
 const MOUNTAIN={n:'高山和河流',g22:'col_mountain',cat47:'nature',lv47:2,lw43:5,r:[
  C('rect','x="0" y="0" width="200" height="200"'),C('rect','x="0" y="118" width="200" height="82"'),C('circle','cx="174" cy="30" r="14"'),
  C('path','d="M10 46 Q10 36 20 38 Q26 30 36 34 Q46 34 44 44 Q46 50 38 50 H18 Q8 50 10 46Z"'),
  C('path','d="M0 124 L56 40 L120 124Z"'),C('path','d="M40 64 L56 40 L72 64 Q64 60 56 66 Q48 60 40 64Z"'),
  C('path','d="M80 124 L136 56 L200 124Z"'),C('path','d="M122 74 L136 56 L150 74 Q143 70 136 76 Q129 70 122 74Z"'),
  C('path','d="M62 70 Q70 92 64 108 Q58 124 80 138 Q100 150 110 160 L126 160 Q104 140 86 130 Q70 120 76 106 Q82 90 70 68Z"'),
  C('ellipse','cx="132" cy="170" rx="56" ry="18"'),C('path','d="M118 166 Q132 174 146 166 L142 162 H122Z"'),C('path','d="M132 162 V146 L142 160Z"'),
  C('path','d="M20 150 L32 122 L44 150Z"'),C('rect','x="30" y="150" width="4" height="10"'),C('path','d="M170 132 L180 112 L190 132Z"'),C('rect','x="178" y="132" width="4" height="8"')],
  deco43:dl('M70 90 Q72 98 68 104 M96 140 Q102 146 108 152',1.6)+dl('M110 172 q5 -3 10 0 M146 176 q5 -3 10 0',1.6)+dl('M168 16 L166 10 M182 18 L186 12 M188 32 H194',2)+dl('M52 80 L60 94 M140 84 L148 96',1.4)};
 // 沙漠駱駝：駱駝爺爺（頭巾）、仙人掌、太陽、沙丘、綠洲小水池、金字塔不畫（避免跟舊題重複）
 const CAMEL={n:'沙漠駱駝',g22:'col_camel',cat47:'animal',lv47:2,lw43:5,r:[
  C('rect','x="0" y="0" width="200" height="200"'),C('circle','cx="34" cy="34" r="18"'),C('path','d="M0 150 Q50 130 100 146 Q150 128 200 144 V200 H0Z"'),C('path','d="M0 176 Q60 160 120 176 Q160 166 200 174 V200 H0Z"'),
  C('rect','x="56" y="140" width="10" height="36" rx="4"'),C('rect','x="72" y="142" width="10" height="36" rx="4"'),C('rect','x="114" y="142" width="10" height="36" rx="4"'),C('rect','x="130" y="140" width="10" height="36" rx="4"'),
  C('path','d="M48 132 Q44 108 66 104 Q66 76 84 76 Q98 76 98 98 Q104 102 110 98 Q110 76 124 76 Q142 76 140 104 Q158 108 154 132 Q150 152 100 152 Q52 152 48 132Z"'),
  C('path','d="M150 116 Q164 104 160 76 L176 72 Q184 104 164 130Z"'),C('path','d="M158 60 Q158 42 172 42 Q186 42 186 60 Q188 76 172 82 Q156 76 158 60Z"'),
  C('path','d="M156 52 Q158 36 172 36 Q186 36 188 52 Q172 46 156 52Z"'),C('path','d="M90 112 Q100 120 110 112 L114 134 Q100 140 86 134Z"'),
  C('path','d="M20 170 V128 Q20 120 28 120 Q36 120 36 128 V170Z"'),C('path','d="M20 146 H12 Q8 146 8 140 V132 Q8 128 12 128 Q16 128 16 132 V138 H20Z"'),C('ellipse','cx="176" cy="178" rx="18" ry="5"')],
  deco43:dot(166,60,2.6)+hi(167,59)+dot(178,60,2.6)+hi(179,59)+dl('M168 72 Q172 75 176 72',2)+`<path d="${star5(172,44,4)}" fill="${INK}"/>`+dl('M24 132 V160 M32 134 V156',1.4)+dl('M100 120 V132',1.6)+dl('M30 18 L28 10 M46 20 L50 14 M52 34 H58',2)};
 // 火山：火山、山頂冒煙、岩漿、海、島、大樹、溫泉（冒熱氣）
 const VOLCANO={n:'火山',g22:'col_volcano',cat47:'nature',lv47:2,lw43:5,r:[
  C('rect','x="0" y="0" width="200" height="200"'),C('rect','x="0" y="120" width="200" height="80"'),C('path','d="M0 150 Q100 132 200 150 V200 H0Z"'),
  C('path','d="M10 140 L64 52 H92 L146 140Z"'),C('path','d="M64 52 Q78 44 92 52 L86 60 Q78 56 70 60Z"'),C('path','d="M70 60 Q78 70 74 84 Q82 76 86 60Z"'),
  C('circle','cx="78" cy="34" r="10"'),C('circle','cx="92" cy="22" r="8"'),C('circle','cx="84" cy="10" r="6"'),
  C('rect','x="160" y="120" width="10" height="44"'),C('circle','cx="165" cy="106" r="24"'),C('circle','cx="146" cy="118" r="12"'),C('circle','cx="184" cy="118" r="12"'),
  C('ellipse','cx="58" cy="174" rx="34" ry="12"'),C('ellipse','cx="58" cy="172" rx="24" ry="7"'),C('circle','cx="174" cy="30" r="12"')],
  deco43:dl('M46 158 Q42 150 46 144 M58 156 Q54 148 58 140 M70 158 Q66 150 70 144',2)+dl('M110 130 q5 -3 10 0 M20 132 q5 -3 10 0',1.6)+dl('M150 100 Q156 94 162 96',2)+dl('M60 110 L68 122 M100 116 L110 126',1.4)+dl('M168 18 L166 12 M182 22 L186 18',2)};
 S51.PICS=[BALLOON,GLOBE,MOUNTAIN,CAMEL,VOLCANO]}

/* ===================== 6. 接進遊戲（A9 的 m8tc 在設好 DRESS／BFIT 之後呼叫 S51.hook()，跟 m8sc 呼叫 S46.hook() 一樣） ===================== */
S51.CSS=`.s51spin{animation:s51spin linear infinite;animation-duration:24s}@keyframes s51spin{from{transform:translateX(0)}to{transform:translateX(-104px)}}
.s51glow{animation:s51glow 3.2s ease-in-out infinite}@keyframes s51glow{0%,100%{opacity:.55}50%{opacity:1}}
.s51rm[data-id="globe9"]{cursor:pointer}.s51fast .s51spin{animation-duration:1.6s!important;animation-iteration-count:1!important}.s51fast .s51glow{animation:s51glow .5s 3}
@media (prefers-reduced-motion:reduce){.s51spin,.s51glow{animation:none!important}}body.lite .s51spin,body.lite .s51glow{animation:none!important}`;
S51.css=function(){try{if(document.getElementById('s51css'))return;const st=document.createElement('style');st.id='s51css';st.textContent=S51.CSS;document.head.appendChild(st)}catch(e){}};
try{S51.css()}catch(e){}
G.install51=function(force){try{if(!S51.LIVE&&!force)return;const IA=EV('ICONART');if(!IA)return;
 const put=(k,f)=>{try{Object.defineProperty(IA,k,{configurable:true,enumerable:true,get(){return `<svg viewBox="0 0 64 64" aria-hidden="true">${f()}</svg>`},set(v){}})}catch(e){}};
 Object.keys(OBJ51).forEach(k=>put('i:s51'+k,()=>OBJ51[k]));
 Object.keys(S51.CHIC).forEach(c=>put('i:s51c'+c,()=>S51.CHIC[c]));
 put('i:s51arc',()=>S51.ARCIC);put('i:balloon9',()=>OBJ51.balloon);put('i:s51balloon9',()=>OBJ51.balloon)}catch(e){console.log('install51',e)}};
S51.hook=function(force){if(!S51.LIVE&&!force)return false;if(G.__s51hooked)return true;const E=G.__ev;if(typeof E!=='function')return false;G.__s51hooked=1;
 try{const DR=E('DRESS'),BF=E('BFIT');Object.keys(S51.DRESS).forEach(k=>{DR[k]=Object.assign({},S51.DRESS[k])});Object.keys(S51.BOY).forEach(k=>{BF[k]=Object.assign({},S51.BOY[k])})}catch(e){console.log('s51 reg',e)}
 try{const IDOL=E('IDOL');
  G.__s51w={patt:_p=>function(t,x,y,col,i){if(typeof t==='string'&&S51.PAT[t])return S51.PAT[t](x,y,col,i);return _p.apply(this,arguments)}};
  E('patt=window.__s51w.patt(patt)');
  const _jk=IDOL.jacket;IDOL.jacket=function(g,D){const J=D&&D.idol;if(J&&J.s51&&S51.JK[J.s51])return S51.JK[J.s51](g,D,J);return _jk.apply(this,arguments)};
  const _jd=IDOL.jacketDefs;IDOL.jacketDefs=function(g,D){if(D&&D.idol&&D.idol.s51)return '';return _jd.apply(this,arguments)};
  const _bt=IDOL.boots;IDOL.boots=function(D,look){const J=D&&D.idol;if(J&&J.s51){if((look&&look.shoe)||!S51.BOOT[J.s51])return '';return S51.BOOT[J.s51](J)}return _bt.apply(this,arguments)};
  const _bj=IDOL.boyJacket;IDOL.boyJacket=function(g,F){const J=F&&F.s51;return _bj.apply(this,arguments)+(J&&S51.BJ[J.t]?S51.BJ[J.t](g,F,J):'')};
  const _bs=IDOL.boySleeve;IDOL.boySleeve=function(F){const J=F&&F.s51;return (J&&S51.BS[J.t]?S51.BS[J.t](J):'')+_bs.apply(this,arguments)};
  E('princess=window.S51.wrapPrincess(princess);boySVG=window.S51.wrapBoy(boySVG)');
  if(G.RIG&&G.RIG.girl){G.RIG.girl=S51.wrapPrincess(G.RIG.girl);if(G.RIG.boy)G.RIG.boy=S51.wrapBoy(G.RIG.boy)}}catch(e){console.log('s51 hook',e)}
 try{const ACC=E('ACCANCH');if(ACC&&!ACC.camel9)ACC.camel9=Object.assign({},G.PET51.anchor)}catch(e){}
 try{const st=document.createElement('style');st.textContent=S51.CERT_CSS;document.head.appendChild(st)}catch(e){}
 try{S51.css()}catch(e){}
 try{G.install51(true)}catch(e){}
 try{S51.roomHook()}catch(e){console.log('s51 room',e)}
 setTimeout(()=>{try{G.install51(true)}catch(e){console.log('s51 late',e)}},0);
 return true};
S51.BG=()=>G.BG51;
// 房間：地球儀點了會轉快一圈、亮一下
S51.roomHook=function(){if(S51.__rmh)return;const E=G.__ev;if(typeof E!=='function')return;S51.__rmh=1;
 G.__s51rm=function(){try{const sc=document.querySelector('.rscene2');if(!sc)return;sc.querySelectorAll('.s51rm[data-id="globe9"]').forEach(el=>{if(el.dataset.s51)return;el.dataset.s51='1';el.style.pointerEvents='auto';
   const spin=ev=>{try{ev.stopPropagation();ev.preventDefault()}catch(_){}el.classList.remove('s51fast');void el.getBoundingClientRect();el.classList.add('s51fast');try{E('sfx("ding22")')}catch(_){}setTimeout(()=>el.classList.remove('s51fast'),1700)};
   el.addEventListener('click',spin);
   // 12/1：房間的檯燈點擊區（.rmhit）蓋在地球儀上面，點地球儀會變成點檯燈；在地球儀上面另放一顆透明按鈕（比檯燈點擊區高一層）
   const put=(n)=>{try{const R=sc.getBoundingClientRect(),r=el.getBoundingClientRect();if(!R.width||!r.width){if(n<6)requestAnimationFrame(()=>put(n+1));return}
    let b=sc.querySelector('.s51rmhit[data-id="globe9"]');if(!b){b=document.createElement('button');b.className='s51rmhit';b.dataset.id='globe9';b.setAttribute('aria-label','地球儀');b.addEventListener('click',spin);sc.appendChild(b)}
    const pad=Math.max(0,(44-r.width)/2);
    b.style.cssText=`position:absolute;z-index:3;background:transparent;border:0;padding:0;margin:0;cursor:pointer;border-radius:50%;left:${((r.left-R.left-pad)/R.width*100).toFixed(2)}%;top:${((r.top-R.top-pad)/R.height*100).toFixed(2)}%;width:${((r.width+pad*2)/R.width*100).toFixed(2)}%;height:${((r.height+pad*2)/R.height*100).toFixed(2)}%`}catch(e){console.log('s51 globehit',e)}};put(0)})}catch(e){console.log('s51 globe',e)}};
 try{E('(function(){const _re=rmEnhance;rmEnhance=function(){const r=_re.apply(this,arguments);try{window.__s51rm()}catch(e){}return r}})()')}catch(e){console.log('s51 rmEnhance',e)}};
// 題目選項的小圖：第九季題庫裡的 emoji 換成這一季畫的物件（只改傳進來的那一份）
S51.QI={'🌍':'earth','🌏':'earth','🌎':'earth','🗺️':'map','🧭':'compass','🔭':'telescope','🎈':'balloon','⛰️':'mountain','⛰':'mountain','🏔️':'snowpeak','🌋':'volcano','🏝️':'island',
 '🏜️':'desert','🐪':'camel','🐫':'camel','🌵':'cactus','🦓':'zebra','🐻‍❄️':'polarbear','🦭':'seal','🦥':'sloth','🦊':'fox','🦎':'lizard','🌡️':'thermo3','♨️':'onsen','🏞️':'lake','🌊':'sea',
 '💧':'drop','❄️':'snow','🧊':'icefield','🌧️':'rain','☀️':'sun','🌙':'moon','⭐':'star','🧥':'jacket','👒':'hat','😳':'blush','🎡':'ferris','🌳':'shade','🚗':'car','🚙':'car','🪨':'rock'};
S51.quizIcons=function(Q){if(!S51.LIVE||G.S9ART===false||!Array.isArray(Q))return Q;
 const fix=o=>{if(Array.isArray(o)&&S51.QI[o[0]]&&OBJ51[S51.QI[o[0]]]!==undefined)o[0]='i:s51'+S51.QI[o[0]]};
 Q.forEach(q=>{try{fix(q[2]);(q[3]||[]).forEach(fix)}catch(e){}});return Q};
/* ===================== 登記 ===================== */
G.BG51={};
if(typeof sky==='function')Object.assign(G.BG51,{sky51:(W,H)=>sky(W,H,'main'),sky51out:(W,H)=>sky(W,H,'out'),sky51rise:(W,H)=>sky(W,H,'rise'),sky51earth:(W,H)=>sky(W,H,'earth'),sky51night:(W,H)=>sky(W,H,'night')});
if(typeof mapScene==='function')Object.assign(G.BG51,{map52:(W,H)=>mapScene(W,H,'main'),map52out:(W,H)=>mapScene(W,H,'out'),map52sea:(W,H)=>mapScene(W,H,'sea'),map52asia:(W,H)=>mapScene(W,H,'asia'),map52pole:(W,H)=>mapScene(W,H,'pole')});
if(typeof river==='function')Object.assign(G.BG51,{river53:(W,H)=>river(W,H,'main'),river53out:(W,H)=>river(W,H,'out'),river53peak:(W,H)=>river(W,H,'peak'),river53stream:(W,H)=>river(W,H,'stream'),river53lake:(W,H)=>river(W,H,'lake'),river53sea:(W,H)=>river(W,H,'sea')});
if(typeof biome==='function')Object.assign(G.BG51,{biome54:(W,H)=>biome(W,H,'main'),biome54out:(W,H)=>biome(W,H,'out'),desert54:(W,H)=>biome(W,H,'desert'),grass54:(W,H)=>biome(W,H,'grass'),rain54:(W,H)=>biome(W,H,'rain'),ice54:(W,H)=>biome(W,H,'ice')});
if(typeof volcano==='function')Object.assign(G.BG51,{volcano55:(W,H)=>volcano(W,H,'main'),volcano55out:(W,H)=>volcano(W,H,'out'),volcano55onsen:(W,H)=>volcano(W,H,'onsen'),
 volcano55spring:(W,H)=>volcano(W,H,'spring'),volcano55summer:(W,H)=>volcano(W,H,'summer'),volcano55autumn:(W,H)=>volcano(W,H,'autumn'),volcano55winter:(W,H)=>volcano(W,H,'winter'),
 volcano55tree:(W,H,k)=>volcano(W,H,['spring','summer','autumn','winter'].includes(k)?k:'autumn'),fin55:(W,H)=>finale9(W,H)});
G.BG51_CH={51:'sky51',52:'map52',53:'river53',54:'biome54',55:'volcano55'};
G.BG51_OPEN={51:'sky51out',52:'map52out',53:'river53out',54:'biome54out',55:'volcano55out'};
G.BG51_STORY={51:['sky51rise','sky51earth','sky51night'],52:['map52sea','map52asia','map52pole'],53:['river53peak','river53stream','river53lake','river53sea'],54:['desert54','grass54','rain54','ice54'],55:['volcano55onsen','volcano55spring','volcano55summer','volcano55autumn','volcano55winter']};
G.BG51_FIN='fin55';
})(typeof window!=='undefined'?window:globalThis);

/* ===================== 8. 遊樂園禮物接進遊戲（主程式裡面才拿得到 PICS、ROOMITEMS…；G22 比這個檔晚載入，所以全部 mod 跑完才做） =====================
 * 塗色本：5 張插在 col_bike 後面（編號固定，塗過的顏色才對得上；沒拿到的由 patches/95 藏起來）；剛拿到的在列表上標「新」
 * 房間玩具格：rm_balloonlamp 熱氣球小夜燈（點了亮一下、上下飄）、rm_compass 小指南針（點了指針轉一圈指回北邊）；拿到才出現在「佈置房間」
 * G22.ART／G22.SIL：col_*、rm_*、cr_leaf；沒有台詞（ART9 沒有台詞前綴），只有音效和動畫 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const S51=window.S51;if(!S51||typeof SCREENS==='undefined')return;
const has=id=>{try{return !!(window.G22&&G22.has(id))}catch(e){return false}};
const isFresh=id=>{try{return !!G22.st().fresh[id]}catch(e){return false}};
const seen=id=>{try{const g=G22.st();if(g.fresh&&g.fresh[id]){delete g.fresh[id];save2()}}catch(e){}};
const calm=()=>{try{return !!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite}catch(e){return false}};
const COLS=['col_balloon','col_globe','col_mountain','col_camel','col_volcano'];
const TOYS=[['toy','rm_balloonlamp','熱氣球小夜燈'],['toy','rm_compass','小指南針']];
try{const st=document.createElement('style');st.textContent=`.s51toy .s51lbob{animation:s51lbob 3.6s ease-in-out infinite}@keyframes s51lbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
 .s51toy .s51lglow{animation:s51lglow 3.2s ease-in-out infinite}@keyframes s51lglow{0%,100%{opacity:.55}50%{opacity:.9}}
 .s51tap .s51lglow{animation:s51lglow .4s ease-in-out 4}.s51tap .s51lbob{animation:s51lbob .8s ease-in-out 2}
 .s51tap .s51needle{animation:s51ndl 1.4s cubic-bezier(.3,.7,.4,1)}@keyframes s51ndl{0%{transform:rotate(0)}70%{transform:rotate(400deg)}85%{transform:rotate(350deg)}100%{transform:rotate(360deg)}}
 @media (prefers-reduced-motion:reduce){.s51toy *{animation:none!important}}body.lite .s51toy *{animation:none!important}`;document.head.appendChild(st)}catch(e){}
function setup(){
 // 1. G22.ART／SIL
 try{if(window.G22&&G22.ART&&G22.SIL)Object.keys(S51.G22ART).forEach(id=>{
  if(!Object.getOwnPropertyDescriptor(G22.ART,id))Object.defineProperty(G22.ART,id,{enumerable:true,configurable:true,get:()=>S51.G22ART[id]()});
  if(!Object.getOwnPropertyDescriptor(G22.SIL,id))Object.defineProperty(G22.SIL,id,{enumerable:true,configurable:true,get:()=>S51.G22SIL[id]()})})}catch(e){console.log('s51 g22art',e)}
 // 2. 塗色本：插在 col_bike 後面（沒有 col_bike 就接在最後）
 try{if(typeof PICS!=='undefined'){const add=S51.PICS.filter(P=>!PICS.some(x=>x.g22===P.g22));if(add.length){const k=PICS.findIndex(x=>x.g22==='col_bike');if(k>=0)PICS.splice(k+1,0,...add);else PICS.push(...add)}}}catch(e){console.log('s51 pics',e)}
 try{const _cs=SCREENS.coloring;SCREENS.coloring=function(){const fr=COLS.filter(k=>has(k)&&isFresh(k));const r=_cs.apply(this,arguments);
   try{fr.forEach(k=>{const i=PICS.findIndex(x=>x.g22===k);const b=document.querySelector(`.ccard[data-i="${i}"]`);if(b){b.classList.add('g22newc');try{b.scrollIntoView({block:'nearest'})}catch(_){}}});if(fr.length)setTimeout(()=>{if(S.screen==='coloring')fr.forEach(seen)},1800)}catch(e){console.log('s51 coloring',e)}return r}}catch(e){console.log('s51 colwrap',e)}
 // 3. 房間玩具格
 function rmSync(){try{if(!S.roomOwned||typeof ROOMITEMS==='undefined')return;let got=[];TOYS.forEach(([s,v,nm])=>{if(!has(v)||!ROOMITEMS[s])return;
   if(!ROOMITEMS[s].some(x=>x[0]===v))ROOMITEMS[s].push([v,nm,999]);const k=s+':'+v;if(!S.roomOwned.includes(k)){S.roomOwned.push(k);got.push(nm)}});
  if(got.length){try{const K=RNK();V2[K]=(V2[K]||[]).concat(got)}catch(e){}save2();saveP()}}catch(e){console.log('s51 rmSync',e)}}
 rmSync();
 const mine=v=>!!(v&&S51.RTOY[v]);
 try{const _c=castle;castle=function(a){try{if(arguments.length===1&&a===''){const ty=S.room&&S.room.toy;if(mine(ty))return S51.RTOY[ty]()}}catch(e){}return _c.apply(this,arguments)}}catch(e){console.log('s51 castle',e)}
 try{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{const ty=roomGet('toy');if(R&&mine(ty)&&!/s51toy/.test(R.toy||''))R.toy=S51.RTOY[ty]()}catch(e){}return R}}catch(e){console.log('s51 roomSVG',e)}
 try{const _rm=SCREENS.room;SCREENS.room=function(){rmSync();const r=_rm.apply(this,arguments);try{const fr=TOYS.map(x=>x[1]).filter(isFresh);if(fr.length)setTimeout(()=>{if(S.screen==='room')fr.forEach(seen)},1800)}catch(e){}return r}}catch(e){}
 const room51=()=>{const sc=document.querySelector('.rscene2');if(!sc||sc.dataset.s51t)return;sc.dataset.s51t='1';const toy=sc.querySelector('.rtoy');if(!toy)return;
  const ty=(()=>{try{return roomGet('toy')}catch(e){return ''}})();if(!mine(ty))return;toy.classList.toggle('g22tall',ty==='rm_balloonlamp');
  const busy=()=>{try{return Date.now()<RM.busy}catch(e){return false}},lock=ms=>{try{RM.busy=Date.now()+ms}catch(e){}};
  const fx=()=>{lock(1800);toy.classList.remove('s51tap');void toy.offsetWidth;toy.classList.add('s51tap');setTimeout(()=>toy.classList.remove('s51tap'),calm()?400:1800);
   try{if(ty==='rm_balloonlamp'){sfx('hint')}else{tone(660,0,.08,'triangle',.05);tone(880,.12,.08,'triangle',.05);tone(990,1.2,.12,'triangle',.05)}}catch(e){}};
  if(toy.onclick){const o=toy.onclick;toy.onclick=function(e){try{if(RM.gemAt==='toy')return o.call(toy,e)}catch(_){}if(busy())return;fx()}}else toy.addEventListener('click',()=>{if(!busy())fx()})};
 try{const _re=rmEnhance;rmEnhance=function(){const r=_re.apply(this,arguments);try{room51()}catch(e){console.log('s51 room',e)}return r}}catch(e){console.log('s51 rmEnhance',e)}
 window.__s51g22={pics:COLS.map(k=>PICS.findIndex(x=>x.g22===k)),toys:TOYS.map(x=>x[1])}}
setTimeout(()=>{try{setup()}catch(e){console.log('s51 setup',e)}},0);
}catch(e){console.log('m8tb_s9art g22',e)}}).toString()+')()')})();
