/* ================= 3.0 第十季美術 ART30（n30e_art.js）—— 2026-12-08 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始碼 qa/v30/b30/src/*.js，用 qa/v30/b30/tools/asm.py 組成，不要直接改。介面說明 dev/art30_api.txt。
 * 純美術：載入時只把 ART30、S56、BG56、CH56 掛在 window，不改遊戲、不呼叫別人。 */
(function(G){try{
/* ---- a_lib：共用小工具 ---- */
const n=v=>{const x=Math.round(+v*10)/10;return Object.is(x,-0)?'0':String(x)};
let U=0;const uid=p=>'a30'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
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

/* ---- b_flags：19 面國旗（照正確顏色和長寬比的簡化圖；不改圖案） ---- */
const CODES=['tw','vn','th','in','jp','gb','de','es','fr','it','ca','mx','br','us','ke','ma','eg','au','nz'];
const NAME={tw:'台灣',vn:'越南',th:'泰國',in:'印度',jp:'日本',gb:'英國',de:'德國',es:'西班牙',fr:'法國',it:'義大利',ca:'加拿大',mx:'墨西哥',br:'巴西',us:'美國',ke:'肯亞',ma:'摩洛哥',eg:'埃及',au:'澳洲',nz:'紐西蘭'};
// 英國米字旗（60×30 設計座標；clip 用唯一 id）
const ujack=()=>{const a=uid('uj'),b=uid('uk');return `<defs><clipPath id="${a}"><path d="M0 0v30h60V0z"/></clipPath><clipPath id="${b}"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath></defs><g clip-path="url(#${a})"><path d="M0 0v30h60V0z" fill="#012169"/><path d="M0 0L60 30M60 0L0 30" stroke="#FFFFFF" stroke-width="6"/><path d="M0 0L60 30M60 0L0 30" clip-path="url(#${b})" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#FFFFFF" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g>`};
const hstripes=(w,hs,cs)=>{let y=0,s='';hs.forEach((h,i)=>{s+=R(0,y,w,h+.4,cs[i]);y+=h});return s};
const vstripes=(h,ws,cs)=>{let x=0,s='';ws.forEach((w,i)=>{s+=R(x,0,w+.4,h,cs[i]);x+=w});return s};
const MAPLE='m4890 4430-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z';
// 每面旗：[設計寬, 設計高, 畫法]
const FL={
 tw:[240,160,()=>{let s=R(0,0,240,160,'#FE0000')+R(0,0,120,80,'#000095');let d='';for(let i=0;i<12;i++){const a=(i*30-90)*D2R,a1=a-15*D2R,a2=a+15*D2R;d+=`M${n(60+30*Math.cos(a))} ${n(40+30*Math.sin(a))}L${n(60+15.6*Math.cos(a1))} ${n(40+15.6*Math.sin(a1))}L${n(60+15.6*Math.cos(a2))} ${n(40+15.6*Math.sin(a2))}Z`}
   return s+P(d,'#FFFFFF')+C(60,40,17,'#000095')+C(60,40,15,'#FFFFFF')}],
 vn:[240,160,()=>R(0,0,240,160,'#DA251D')+P(star5(120,82,48),'#FFFF00')],
 th:[240,160,()=>hstripes(240,[26.67,26.67,53.33,26.67,26.67],['#A51931','#F4F5F8','#2D2A4A','#F4F5F8','#A51931'])],
 in:[240,160,()=>{let s=hstripes(240,[53.33,53.33,53.34],['#FF9933','#FFFFFF','#138808'])+C(120,80,20,'none',' stroke="#000080" stroke-width="3"')+C(120,80,3.4,'#000080');let d='';for(let i=0;i<24;i++){const a=i*15*D2R;d+=`M${n(120+3*Math.cos(a))} ${n(80+3*Math.sin(a))}L${n(120+18.5*Math.cos(a))} ${n(80+18.5*Math.sin(a))}`}return s+SL(d,'#000080',1.1)}],
 jp:[240,160,()=>R(0,0,240,160,'#FFFFFF')+C(120,80,48,'#BC002D')],
 gb:[60,30,()=>ujack()],
 de:[250,150,()=>hstripes(250,[50,50,50],['#1C1C1C','#DD0000','#FFCE00'])],
 es:[240,160,()=>hstripes(240,[40,80,40],['#AA151B','#F1BF00','#AA151B'])],
 fr:[240,160,()=>vstripes(160,[80,80,80],['#002395','#FFFFFF','#ED2939'])],
 it:[240,160,()=>vstripes(160,[80,80,80],['#009246','#FFFFFF','#CE2B37'])],
 ca:[9600,4800,()=>R(0,0,9600,4800,'#D52B1E')+R(2400,0,4800,4800,'#FFFFFF')+P(MAPLE,'#D52B1E')],
 mx:[280,160,()=>{const st=vstripes(160,[93.33,93.34,93.33],['#006847','#FFFFFF','#CE1126']);let s='';
   // 國徽（簡化）：橄欖枝和橡樹枝圍成半圈、仙人掌上站著一隻老鷹、嘴裡叼著蛇
   const cx=140,cy=80;let w='';for(let i=0;i<7;i++){const a=(200+i*20)*D2R,a2=(340-i*20)*D2R;w+=E(cx+30*Math.cos(a),cy+4+30*Math.sin(a)*-.9,4.4,2.2,'#2E8B3A',` transform="rotate(${n(i*20+110)} ${n(cx+30*Math.cos(a))} ${n(cy+4+30*Math.sin(a)*-.9)})"`)}
   s+=w.replace(/#2E8B3A/g,'#3E9B4A');
   s+=`<path d="M${cx-30} ${cy+18} Q${cx} ${cy+38} ${cx+30} ${cy+18}" stroke="#4E9A3E" stroke-width="4.5" fill="none" stroke-linecap="round"/>`+E(cx,cy+30,7,2.6,'#CE1126')+E(cx-6,cy+30,3,2,'#006847')+E(cx+6,cy+30,3,2,'#FFFFFF',' opacity=".9"');
   s+=E(cx,cy+24,15,3.4,'#5DA9D8')+E(cx,cy+21,10,3,'#A8865E');
   s+=E(cx-6,cy+12,4.6,7,'#4E9A3E')+E(cx+5,cy+10,4,6.4,'#4E9A3E')+E(cx,cy+16,5,6,'#5AAA48')+C(cx-7,cy+8,1.6,'#CE1126')+C(cx+6,cy+6,1.4,'#CE1126');
   s+=P(`M${cx-4} ${cy+6} Q${cx-16} ${cy-2} ${cx-20} ${cy-16} Q${cx-10} ${cy-12} ${cx-6} ${cy-6} Q${cx-10} ${cy-20} ${cx-4} ${cy-26} Q${cx} ${cy-16} ${cx+2} ${cy-6} Q${cx+8} ${cy-16} ${cx+18} ${cy-20} Q${cx+14} ${cy-6} ${cx+6} ${cy} Q${cx+8} ${cy+6} ${cx+2} ${cy+8}Z`,'#8B5A2B');
   s+=E(cx+5,cy-14,4.2,4.4,'#9A6A38')+P(`M${cx+8} ${cy-14} l5 2 l-5 1.6z`,'#E0A030')+SL(`M${cx+12} ${cy-11} q4 4 0 7 q-4 3 1 6`,'#3E8A3A',1.6);
   return st+`<g transform="translate(140 78) scale(1.3) translate(-140 -80)">${s}</g>`}],
 br:[200,140,()=>{const g=uid('bb');let s=R(0,0,200,140,'#009C3B')+P('M17 70L100 17L183 70L100 123Z','#FFDF00')+C(100,70,35,'#002776');
   s+=`<defs><clipPath id="${g}"><circle cx="100" cy="70" r="35"/></clipPath></defs><g clip-path="url(#${g})"><path d="M60 66 Q100 50 140 78" stroke="#FFFFFF" stroke-width="7" fill="none"/></g>`;
   [[86,84,1.6],[95,90,1.4],[104,86,1.6],[112,94,1.2],[92,98,1.3],[100,102,1.6],[120,84,1.2],[80,76,1.2],[110,78,1.2],[100,60,1.3]].forEach(([x,y,r])=>s+=P(star5(x,y,r*1.4),'#FFFFFF'));return s}],
 us:[190,100,()=>{let s='';for(let i=0;i<13;i++)s+=R(0,i*100/13,190,100/13+.3,i%2?'#FFFFFF':'#B22234');s+=R(0,0,76,700/13,'#3C3B6E');let d='';
   for(let r=0;r<9;r++){const k=r%2?5:6;for(let j=0;j<k;j++){const x=(r%2?6.3*(2*j+2):6.3*(2*j+1)),y=5.4*(r+1);d+=star5(x,y,3.08)}}return s+P(d,'#FFFFFF')}],
 ke:[240,160,()=>{let s=hstripes(240,[48,8,48,8,48],['#1C1C1C','#FFFFFF','#BB0000','#FFFFFF','#006600']);
   s+=SL('M96 34 L144 126 M144 34 L96 126','#FFFFFF',3)+P('M92 30 l6 -2 l2 6z M148 30 l-6 -2 l-2 6z','#FFFFFF');
   s+=P('M120 34 Q146 58 146 80 Q146 102 120 126 Q94 102 94 80 Q94 58 120 34Z','#BB0000');
   s+=P('M120 34 Q100 58 100 80 Q100 102 120 126 Q94 102 94 80 Q94 58 120 34Z','#1C1C1C')+P('M120 34 Q140 58 140 80 Q140 102 120 126 Q146 102 146 80 Q146 58 120 34Z','#1C1C1C');
   s+=E(120,80,4,12,'#FFFFFF')+E(120,58,2.6,5,'#FFFFFF')+E(120,102,2.6,5,'#FFFFFF');return s}],
 ma:[240,160,()=>{let s=R(0,0,240,160,'#C1272D');const R0=38;let pts=[];for(let i=0;i<5;i++){const a=(-90+i*144)*D2R;pts.push([120+R0*Math.cos(a),82+R0*Math.sin(a)])}
   return s+`<path d="M${pts.map(p=>n(p[0])+' '+n(p[1])).join('L')}Z" stroke="#006233" stroke-width="6.5" fill="none" stroke-linejoin="miter"/>`}],
 eg:[240,160,()=>{let s=hstripes(240,[53.33,53.33,53.34],['#CE1126','#FFFFFF','#1C1C1C']);const cx=120,cy=80;
   s+=P(`M${cx} ${cy-20} Q${cx-6} ${cy-18} ${cx-6} ${cy-12} Q${cx-26} ${cy-16} ${cx-30} ${cy-4} Q${cx-18} ${cy-6} ${cx-10} ${cy+2} L${cx-12} ${cy+18} L${cx} ${cy+22} L${cx+12} ${cy+18} L${cx+10} ${cy+2} Q${cx+18} ${cy-6} ${cx+30} ${cy-4} Q${cx+26} ${cy-16} ${cx+6} ${cy-12} Q${cx+6} ${cy-18} ${cx} ${cy-20}Z`,'#C09300');
   s+=P(`M${cx-7} ${cy-4} H${cx+7} V${cy+8} Q${cx} ${cy+15} ${cx-7} ${cy+8}Z`,'#FFFFFF',' opacity=".9"')+R(cx-7,cy-4,14,3,'#CE1126')+P(`M${cx-7} ${cy+4} H${cx+7} V${cy+8} Q${cx} ${cy+15} ${cx-7} ${cy+8}Z`,'#1C1C1C',' opacity=".85"');
   s+=C(cx+1,cy-17,1,'#1C1C1C')+R(cx-14,cy+20,28,4,'#C09300',2);return s}],
 au:[200,100,()=>{let s=R(0,0,200,100,'#012169')+T(0,0,100/60,ujack());const w7=(x,y,r)=>P(starP(x,y,r,r*.45,7),'#FFFFFF');
   s+=w7(50,75,15)+w7(150,83.3,7.1)+w7(150,16.7,7.1)+w7(133.3,52.1,7.1)+w7(166.7,45.8,7.1)+P(starP(162.5,59.2,4.2,1.8,5),'#FFFFFF');return s}],
 nz:[200,100,()=>{let s=R(0,0,200,100,'#012169')+T(0,0,100/60,ujack());const rs=(x,y,r)=>P(star5(x,y,r*1.25),'#FFFFFF')+P(star5(x,y,r),'#C8102E');
   s+=rs(150,20,6.2)+rs(168,44,5.4)+rs(132,49,6)+rs(150,83,7);return s}]
};
const FLAG_RATIO={};CODES.forEach(c=>FLAG_RATIO[c]=FL[c][1]/FL[c][0]);
function flagIn(code){const f=FL[code];if(!f)return '';const [w,h,fn]=f;const r=h/w;let fw,fh;if(r>=72/112){fh=72;fw=72/r}else{fw=112;fh=112*r}
 const x=60-fw/2,y=40-fh/2,k=fw/w,g=uid('fl');
 const body=T(x,y,k,fn());
 return `<defs><clipPath id="${g}c"><rect x="${n(x)}" y="${n(y)}" width="${n(fw)}" height="${n(fh)}" rx="4"/></clipPath>${lg(g+'s',[[0,'#FFFFFF',.38],[.45,'#FFFFFF',0],[1,'#3A2A5A',.12]],1,1)}${lg(g+'w',[[0,'#FFFFFF',0],[.22,'#FFFFFF',.16],[.4,'#FFFFFF',0],[.62,'#3A2A5A',.07],[.8,'#FFFFFF',.1],[1,'#FFFFFF',0]],1,0)}</defs>`+
  E(60,y+fh+4.5,fw*.44,2.6,'#3A2A5A',' opacity=".14"')+`<g clip-path="url(#${g}c)">${body}<rect x="${n(x)}" y="${n(y)}" width="${n(fw)}" height="${n(fh)}" fill="url(#${g}w)"/><rect x="${n(x)}" y="${n(y)}" width="${n(fw)}" height="${n(fh)}" fill="url(#${g}s)"/></g>`+
  `<rect x="${n(x+.6)}" y="${n(y+.6)}" width="${n(fw-1.2)}" height="${n(fh-1.2)}" rx="3.6" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1.2"/>`}
const flag=code=>FL[code]?svgW('0 0 120 80',flagIn(code),'a30xflag'):'';

/* ---- c_land：各國有名的地方（120×100 小風景卡，沒有字、沒有真實標誌） ---- */
const LAND_NAME={tw:'高高的大樓',vn:'下龍灣',th:'大皇宮',in:'泰姬瑪哈陵',jp:'富士山',gb:'大鐘塔',de:'山上的白色城堡',es:'有很多尖塔的大教堂',fr:'鐵塔',it:'斜斜的塔',
 ca:'大瀑布',mx:'古老的石頭神廟',br:'大雨林和大河',us:'大峽谷',ke:'動物大搬家的大草原',ma:'大沙漠',eg:'大河',au:'像白色貝殼的歌劇院',nz:'綿羊很多的大草原',au_reef:'大片珊瑚礁'};
let RAWL=0;
const card=(s1,s2,inner,o={})=>{if(RAWL)return inner;const g=uid('ld');return `<defs>${lg(g+'s',[[0,s1],[1,s2]])}<clipPath id="${g}c"><rect x="4" y="4" width="112" height="92" rx="14"/></clipPath></defs>`+
 E(60,97,44,2.6,'#3A2A5A',' opacity=".12"')+`<g clip-path="url(#${g}c)"><rect x="4" y="4" width="112" height="92" fill="url(#${g}s)"/>${o.sun?C(o.sun[0],o.sun[1],9,'#FFE8A0')+C(o.sun[0],o.sun[1],14,'#FFF2C8',' opacity=".5"'):''}${o.clouds===0?'':cloud(30,24,.16,'#FFFFFF',.85)+cloud(94,18,.12,'#FFFFFF',.7)}${inner}</g>`+
 `<rect x="4.6" y="4.6" width="110.8" height="90.8" rx="13.6" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.2"/>`};
const ground=(y,c1,c2)=>{if(RAWL)return '';const g=uid('gd');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs><path d="M0 ${y} Q30 ${y-4} 60 ${y} T120 ${y} V100 H0Z" fill="url(#${g})"/>`};
const palm=(x,y,s,c='#4CAF5A')=>T(x,y,s,`<path d="M0 0 Q2 -14 -1 -28" stroke="#A8743E" stroke-width="2.6" fill="none" stroke-linecap="round"/>`+[-150,-110,-70,-30,10].map(a=>`<path d="M-1 -28 q${n(10*Math.cos(a*D2R))} ${n(10*Math.sin(a*D2R)-3)} ${n(16*Math.cos(a*D2R))} ${n(16*Math.sin(a*D2R)+4)}" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join(''));
const tree=(x,y,s,c='#5DBB63')=>T(x,y,s,R(-1.5,-8,3,9,'#A8743E',1)+C(0,-12,7,c)+C(-4,-9,5,dk(c,.12))+hi(-2,-15,2.4,1.6,.4));
const sheep=(x,y,s)=>T(x,y,s,E(0,0,7,5,'#FFFFFF')+C(-4,-3,3.4,'#FFFFFF')+C(3,-3.4,3.4,'#FFFFFF')+E(7,-1,2.6,2.2,'#5A4A5E')+R(-4,3,1.6,4,'#5A4A5E',.8)+R(3,3,1.6,4,'#5A4A5E',.8));
const LAND={
 tw:()=>card('#9ED8F6','#E4F4FF',ground(86,'#8ED27A','#6CB860')+tree(18,88,1.1)+tree(102,88,1.2)+(()=>{let s='';const x=60;
   for(let i=0;i<8;i++){const y=78-i*7.4;s+=P(`M${x-11+i*.3} ${y} L${x-13+i*.3} ${y-7} H${x+13-i*.3} L${x+11-i*.3} ${y}Z`,i%2?'#7FC8C0':'#6AB8B4')+R(x-12+i*.3,y-7.6,24-i*.6,1.4,'#BFEDE6')}
   s+=R(x-8,18,16,4,'#6AB8B4',1.6)+R(x-5,10,10,8,'#7FC8C0',1.6)+R(x-1,0,2,11,'#BFEDE6',1)+R(x-14,78,28,10,'#8ACDC6',2)+hi(x-6,50,1.6,22,.35);return s})(),{sun:[96,26]}),
 vn:()=>card('#BFE6F6','#EAF6FA',(()=>{let s=P('M0 70 H120 V100 H0Z','#5BC0C8')+SL('M6 80 q8 -3 16 0 M40 88 q8 -3 16 0 M80 78 q8 -3 16 0','#BFF0F0',1.6);
   [[22,72,14,34,'#7FB08A'],[44,72,10,24,'#9CC4A0'],[64,72,16,40,'#6EA67C'],[92,72,12,30,'#86B892'],[106,72,8,18,'#A6CCA8']].forEach(([x,y,w,h,c])=>s+=P(`M${x-w} ${y} Q${x-w*1.1} ${y-h*.6} ${x-w*.4} ${y-h} Q${x+w*.3} ${y-h*1.05} ${x+w*.8} ${y-h*.5} Q${x+w*1.1} ${y-h*.2} ${x+w} ${y}Z`,c)+P(`M${x-w*.4} ${y-h} Q${x-w*.2} ${y-h*.4} ${x-w*.5} ${y}`,'none',` stroke="${lt(c,.3)}" stroke-width="2" opacity=".6"`)+E(x,y+1,w*1.1,1.6,'#4AA8B0',' opacity=".6"'));
   s+=T(56,84,1,P('M-12 0 H12 L8 5 H-8Z','#B5651D')+P('M-2 0 V-16 L-12 -2Z','#E8543E')+P('M0 0 V-14 L9 -2Z','#F08A4B')+P('M2 -15 l4 -2 l-4 -2z','#FFCB4D'));return s})()),
 th:()=>card('#A8DCF8','#E8F6FF',ground(84,'#9CD88A','#7CC070')+(()=>{let s='';const roof=(x,y,w,h,c)=>P(`M${x-w} ${y} Q${x-w*.4} ${y-h*.4} ${x} ${y-h} Q${x+w*.4} ${y-h*.4} ${x+w} ${y}Z`,c)+P(`M${x-w-3} ${y+1} l5 -4 M${x+w+3} ${y+1} l-5 -4`,'none',` stroke="${c}" stroke-width="2" stroke-linecap="round"`);
   s+=R(26,62,68,22,'#FFF4DE',2)+[34,46,58,70,82].map(x=>R(x,66,4,18,'#E8C27A',1)).join('')+roof(60,62,40,16,'#E8543E')+roof(60,52,30,14,'#2E7BC4')+roof(60,42,20,12,'#E8543E');
   s+=P('M56 30 L60 4 L64 30Z','#FFCB4D')+C(60,30,5,'#FFCB4D')+hi(58.6,18,1,7,.5)+P('M22 84 L28 50 L34 84Z','#FFCB4D')+P('M86 84 L92 50 L98 84Z','#FFCB4D')+C(28,70,4,'#F2B840')+C(92,70,4,'#F2B840');return s})(),{sun:[100,22]}),
 in:()=>card('#BFE4FA','#FFF0E4',(()=>{let s=R(0,76,120,30,'#A8D890')+R(52,76,16,24,'#7EC8EC')+hi(58,86,2,8,.5);const x=60;
   s+=R(32,52,56,24,'#FAF6F0',2)+P(`M${x-8} 76 V62 Q${x} 54 ${x+8} 62 V76Z`,'#E4DCEA')+P(`M${x-16} 52 Q${x-18} 30 ${x} 22 Q${x+18} 30 ${x+16} 52Z`,'#FFFFFF')+P(`M${x-1} 22 Q${x} 14 ${x+1} 22Z`,'#E8C27A')+R(x-.8,10,1.6,8,'#E8C27A');
   s+=C(40,48,5,'#FFFFFF')+C(80,48,5,'#FFFFFF')+[20,100].map(xx=>R(xx-2.4,36,4.8,40,'#FFFFFF',1.6)+C(xx,35,3.4,'#FFFFFF')).join('')+[28,92].map(xx=>R(xx-2,46,4,30,'#F4F0F6',1.4)+C(xx,45,2.8,'#F4F0F6')).join('');
   s+=hi(x-8,34,3,8,.6)+tree(10,82,.9,'#5DAA5A')+tree(112,82,.9,'#5DAA5A');return s})(),{sun:[100,20]}),
 jp:()=>card('#A8D8F8','#E8F4FF',(()=>{let s=P('M0 82 L46 30 Q60 22 74 30 L120 82Z','#7A9ED8')+P('M46 30 Q60 22 74 30 L84 40 Q76 44 70 38 Q64 46 58 40 Q50 46 40 38Z','#FFFFFF')+hi(54,32,8,2,.6);
   s+=ground(82,'#9CD88A','#7CC070');[14,30,92,106].forEach((x,i)=>s+=T(x,86,1,C(0,-8,7,'#FFB8D0')+C(-4,-5,4,'#FFC8DA')+R(-1,-4,2,6,'#A8743E')));return s})()),
 gb:()=>card('#B8DCF4','#EAF4FC',(()=>{let s=ground(88,'#9CD88A','#7CC070');const x=60;
   s+=R(x-11,34,22,56,'#E0B870',1)+[42,52,62,72,80].map(y=>R(x-11,y,22,1.4,'#C89A50')).join('')+R(x-13,26,26,10,'#E8C27A',1.6)+C(x,31,7.6,'#FFFDF4')+C(x,31,7.6,'none',' stroke="#C89A50" stroke-width="1.2"')+SL(`M${x} 31 V26.6 M${x} 31 L${x+3.6} 32`,'#3A3150',1.2)+P(`M${x-13} 26 L${x} 6 L${x+13} 26Z`,'#5E7AA8')+R(x-.6,0,1.2,7,'#E8C27A');
   s+=R(8,60,30,30,'#E8C890',1)+R(82,60,30,30,'#E8C890',1)+[12,20,28,86,94,102].map(xx=>R(xx,66,4,8,'#A8C4E8',1)).join('')+P('M8 60 L23 52 L38 60Z','#B07A4A')+P('M82 60 L97 52 L112 60Z','#B07A4A')+hi(x-6,56,1.4,18,.35);return s})()),
 de:()=>card('#A8D8F6','#E6F4FF',(()=>{let s=P('M0 100 L0 70 Q30 52 60 58 Q90 50 120 68 L120 100Z','#7CC070')+P('M0 100 L0 84 Q40 74 120 86 V100Z','#5DAA5A')+P('M0 60 Q20 40 40 56 L0 70Z','#8AB8D8',' opacity=".6"');
   const t=(x,y,w,h)=>R(x-w/2,y,w,h,'#FFFFFF',1)+P(`M${x-w/2-1} ${y} L${x} ${y-h*.6} L${x+w/2+1} ${y}Z`,'#4A6EB8');
   s+=R(40,36,40,24,'#FFFFFF',1)+t(38,30,10,30)+t(82,26,10,34)+t(60,22,12,16)+t(50,34,7,10)+t(72,32,7,12)+[46,54,66,74].map(xx=>R(xx,44,3,6,'#8AB8E0',1)).join('')+P('M54 60 V52 Q60 47 66 52 V60Z','#C89A6A')+tree(20,74,.9,'#4E9A50')+tree(104,72,1,'#4E9A50');return s})()),
 es:()=>card('#A8DCF8','#FFF2E4',(()=>{let s=ground(88,'#E8D4A0','#D8BC80');const sp=(x,y,w,h,c)=>R(x-w/2,y-h,w,h,c,w/2)+P(`M${x-w/2} ${y-h+w/2} L${x} ${y-h-w*1.6} L${x+w/2} ${y-h+w/2}Z`,c)+C(x,y-h-w*1.6,1.4,'#FFCB4D')+[.3,.5,.7].map(k=>R(x-w*.3,y-h*k,w*.6,1.2,dk(c,.12))).join('');
   s+=R(26,60,68,28,'#E8C890',2)+sp(36,62,8,30,'#E0B878')+sp(48,62,9,42,'#D8B070')+sp(60,62,10,50,'#E0B878')+sp(72,62,9,42,'#D8B070')+sp(84,62,8,30,'#E0B878');
   s+=P('M52 88 V72 Q60 64 68 72 V88Z','#B8885A')+C(60,70,3,'#8ED8F0')+tree(12,90,.9)+tree(108,90,.9);return s})(),{sun:[104,20]}),
 fr:()=>card('#AEDCF8','#EAF6FF',ground(88,'#9CD88A','#7CC070')+(()=>{const x=60;let s=P(`M${x-26} 90 Q${x-14} 62 ${x-6} 40 L${x-3} 8 H${x+3} L${x+6} 40 Q${x+14} 62 ${x+26} 90 H${x+16} Q${x} 70 ${x-16} 90Z`,'#B88A5A')+P(`M${x-16} 90 Q${x} 72 ${x+16} 90`,'none',' stroke="#9A6E44" stroke-width="1.5"');
   s+=R(x-14,62,28,3,'#9A6E44',1)+R(x-8,38,16,2.6,'#9A6E44',1)+R(x-.8,0,1.6,9,'#9A6E44');
   for(let i=0;i<6;i++)s+=SL(`M${x-20+i*2.4} ${88-i*8} L${x+20-i*2.4} ${80-i*8}`,'#D4A878',.8,' opacity=".6"');s+=tree(18,90,1.2)+tree(102,90,1.2);return s})(),{sun:[100,22]}),
 it:()=>card('#A8DCF8','#EAF6FF',ground(88,'#9CD88A','#7CC070')+(()=>{let s='';const tower=Array.from({length:6},(_,i)=>{const y=84-i*11;return R(-10,y-11,20,11,i%2?'#FFFDF6':'#F4EEE0',1)+[-7,-2.4,2.4,7].map(xx=>R(xx-1,y-9,2,6,'#E0D4BC',1)).join('')+R(-11,y-12,22,1.6,'#E8E0CC')}).join('')+R(-7,8,14,9,'#FFFDF6',2)+hi(-5,40,1.6,26,.4);
   s+=`<g transform="rotate(5 60 88)">${T(60,0,1,tower)}</g>`+R(14,72,24,16,'#F4EEE0',2)+P('M14 72 Q26 64 38 72Z','#E0D4BC')+tree(98,90,1.2)+tree(110,90,.9);return s})(),{sun:[100,20]}),
 ca:()=>card('#A8D8F6','#E8F4FF',(()=>{let s=P('M0 40 H120 V54 H0Z','#5DAA5A')+P('M8 54 H112 Q100 60 96 100 H24 Q20 60 8 54Z','#7FCBF0');
   for(let i=0;i<9;i++){const x=14+i*11.5;s+=SL(`M${x} 54 Q${x+1} 72 ${x+3} 92`,'#FFFFFF',3.2,' opacity=".75"')}
   s+=E(60,92,56,10,'#FFFFFF',' opacity=".85"')+C(28,88,8,'#FFFFFF',' opacity=".9"')+C(90,88,9,'#FFFFFF',' opacity=".9"')+`<path d="M20 70 A44 44 0 0 1 100 70" stroke="#FF8A8A" stroke-width="2" fill="none" opacity=".45"/><path d="M23 70 A41 41 0 0 1 97 70" stroke="#FFD27A" stroke-width="2" fill="none" opacity=".45"/><path d="M26 70 A38 38 0 0 1 94 70" stroke="#8ED8A0" stroke-width="2" fill="none" opacity=".45"/>`;
   s+=tree(10,42,.9,'#C8502E')+tree(110,42,.9,'#E07A3A')+tree(22,42,.7,'#E8A040');return s})()),
 mx:()=>card('#A8DCF8','#FFF0DC',ground(86,'#B8D88A','#98C070')+(()=>{let s='';for(let i=0;i<5;i++){const w=46-i*8,y=86-i*10;s+=R(60-w,y-10,w*2,10,i%2?'#D8C4A0':'#CDB892',1.4)+R(60-w,y-10,w*2,1.6,'#E8D8B8')}
   s+=R(54,26,12,14,'#C8B08A',1)+P('M52 26 H68 L64 20 H56Z','#B89E76')+P('M56 86 L58 36 H62 L64 86Z','#E8D8B8',' opacity=".8"')+palm(12,88,1)+palm(110,88,.9)+T(100,86,1,R(-2,-14,4,14,'#5DAA5A',2)+R(-7,-10,4,7,'#5DAA5A',2)+R(3,-12,4,7,'#5DAA5A',2));return s})(),{sun:[102,20]}),
 br:()=>card('#A8DCF8','#E4F6EC',(()=>{let s='';const r=rng(58);for(let i=0;i<16;i++){const x=r()*124-2,y=40+r()*30;s+=C(x,y,9+r()*6,['#3E9A4A','#4EAA56','#2E8A40','#5DBB63'][i%4])}
   s+=P('M-4 100 Q30 76 50 80 Q80 84 124 66 V76 Q84 94 54 92 Q30 90 -4 104Z','#7CC6E8')+SL('M10 94 Q40 82 60 86','#BFEAF8',1.4)+P('M0 100 V86 Q20 82 30 92 Q40 100 0 100Z','#2E8A40');
   for(let i=0;i<10;i++){const x=r()*124-2,y=74+r()*20;if(Math.abs(y-(88-x*.16))<8)continue;s+=C(x,y,6+r()*4,['#3E9A4A','#4EAA56'][i%2])}
   s+=T(92,30,1,P('M-6 0 q6 -4 12 0','none',' stroke="#E8543E" stroke-width="2"'))+C(84,52,2.6,'#FFCB4D')+C(30,48,2.4,'#FF7AA8');return s})(),{clouds:1}),
 us:()=>card('#A8D8F6','#FFE8D4',(()=>{let s='';[[54,'#E8946A'],[62,'#D87A52'],[70,'#E8A27A'],[78,'#C8653E'],[86,'#D88A5E']].forEach(([y,c],i)=>s+=P(`M0 ${y} L14 ${y-6} L26 ${y-2} L34 ${y-10} L44 ${y-8} L50 ${y+2} L70 ${y+2} L76 ${y-8} L88 ${y-10} L96 ${y-2} L108 ${y-6} L120 ${y} V100 H0Z`,c));
   s+=P('M46 100 Q54 80 60 78 Q66 80 74 100Z','#B8553A')+P('M54 100 Q58 88 60 86 Q62 88 66 100Z','#6EC0E0');return s})(),{sun:[100,20]}),
 ke:()=>card('#A8D8F6','#FFF0C8',(()=>{let s=P('M0 62 Q60 54 120 60 V100 H0Z','#E8D07A')+P('M0 78 Q60 70 120 80 V100 H0Z','#D8BC5E');
   s+=T(88,62,1,R(-1.6,-20,3.2,20,'#8A5E3A',1)+E(0,-22,22,5,'#6AA84E')+E(-6,-25,12,3.4,'#7CBC5A'))+P('M0 62 Q30 40 50 58Z','#C8B8D8',' opacity=".6"');
   for(let i=0;i<9;i++){const x=6+i*12,y=74+(i%2)*3;s+=T(x,y,.8,E(0,0,6,3.6,'#5A4A52')+E(6,-3,2.8,2.4,'#5A4A52')+R(-4,2,1.4,5,'#5A4A52')+R(3,2,1.4,5,'#5A4A52')+P('M5 -5 l-2 -3 M8 -5 l2 -3','none',' stroke="#5A4A52" stroke-width="1"'))}
   s+=T(26,94,1,E(0,0,6,4,'#E8A040')+E(6,-6,2.6,3.6,'#E8A040'));return s})(),{sun:[100,22]}),
 ma:()=>card('#A8D8F6','#FFE8C8',(()=>{let s=P('M0 70 Q30 54 60 66 Q90 52 120 64 V100 H0Z','#F2C27A')+P('M0 86 Q40 70 80 82 Q100 76 120 84 V100 H0Z','#E8A85E')+P('M60 66 Q74 70 90 60','none',' stroke="#FFDCA0" stroke-width="1.6"');
   s+=T(40,72,.9,E(0,0,8,4.6,'#C88A4E')+E(-3,-4,3,3,'#C88A4E')+E(3,-4,3,3,'#C88A4E')+P('M7 -2 Q12 -10 14 -10','none',' stroke="#C88A4E" stroke-width="3" stroke-linecap="round"')+R(-6,3,1.6,7,'#B87A3E')+R(4,3,1.6,7,'#B87A3E'))+palm(100,74,.9)+palm(108,76,.7);return s})(),{sun:[96,22]}),
 eg:()=>card('#A8DCF8','#FFEEDC',(()=>{let s=P('M0 60 H120 V100 H0Z','#F2D08A')+P('M0 74 Q40 68 60 72 Q80 76 120 70 V86 Q80 92 60 88 Q40 84 0 90Z','#5CB8E0')+SL('M14 82 q8 -2 16 0 M70 80 q8 -2 16 0','#BFEAF8',1.4);
   s+=palm(14,72,.9)+palm(28,70,.7)+palm(98,70,.9)+palm(110,72,.7)+T(58,80,1,P('M-9 0 H9 L6 4 H-6Z','#B5651D')+P('M0 0 V-18 Q8 -8 10 -2Z','#FFFFFF')+SL('M0 0 V-19','#8A5E3A',1));return s})(),{sun:[100,20]}),
 au:()=>card('#9ED8F8','#E4F6FF',(()=>{let s=P('M0 76 H120 V100 H0Z','#5CB8E0')+SL('M10 90 q8 -3 16 0 M70 92 q8 -3 16 0','#BFEAF8',1.4)+R(14,70,92,8,'#F2E8D8',1.6);
   const sh=(x,w,h,c)=>P(`M${x} 70 Q${x+w*.15} ${70-h} ${x+w} ${70-h*.9} Q${x+w*.7} ${70-h*.4} ${x+w*.9} 70Z`,c);
   s+=sh(22,22,30,'#FFFFFF')+sh(36,24,38,'#F8F8FC')+sh(52,26,44,'#FFFFFF')+sh(70,22,32,'#F2F4FA')+sh(84,16,22,'#FFFFFF');
   s+=[[30,60],[46,52],[64,46],[80,56]].map(([x,y])=>SL(`M${x} 70 Q${x+2} ${y+6} ${x+6} ${y}`,'#DCE2EE',1)).join('');return s})(),{sun:[100,20]}),
 au_reef:()=>card('#7FD0EC','#2E8AC0',(()=>{let s='';const r=rng(61);
   [[16,90,'#FF8A9A'],[36,94,'#FFB870'],[58,92,'#C89AF0'],[80,94,'#FF7AA8'],[100,90,'#FFCB4D']].forEach(([x,y,c])=>{for(let k=0;k<5;k++)s+=SL(`M${x} ${y} q${n((k-2)*4)} -8 ${n((k-2)*6)} -${n(14+r()*8)}`,c,3.6)});
   s+=E(60,98,64,8,'#E8D8A8');[[30,40,'#FFB84A'],[70,30,'#5AC8F0'],[90,54,'#FF7A6A']].forEach(([x,y,c],i)=>s+=T(x,y,1,E(0,0,7,4.4,c)+P('M6 0 l6 -4 v8z',c)+C(-3,-1,1.2,'#2A1E36')+R(-1,-4,1.6,8,'#FFFFFF',.8,' opacity=".7"')));
   for(let i=0;i<6;i++)s+=C(20+i*16,20+(i%3)*8,1.6,'#FFFFFF',' opacity=".5"');return s})(),{clouds:0}),
 nz:()=>card('#A8DCF8','#EAF6FF',(()=>{let s=P('M0 56 Q24 40 50 50 Q70 36 96 46 Q110 42 120 48 V100 H0Z','#8AC4E0',' opacity=".5"')+P('M0 66 Q30 50 64 62 Q94 52 120 60 V100 H0Z','#8ED27A')+P('M0 80 Q40 70 80 78 Q100 74 120 78 V100 H0Z','#6CB860');
   [[24,72],[40,76],[58,70],[76,78],[94,72],[30,88],[66,90],[100,88]].forEach(([x,y],i)=>s+=sheep(x,y,.9));return s})(),{sun:[100,20]})
};

const landRaw=(k,x,y,s)=>{RAWL=1;let r='';try{r=LAND[k]()}finally{RAWL=0}return T(x-60*s,y-88*s,s,r)};

/* ---- d_food：各國食物（100×100，盤子／碗＋柔和漸層＋白色亮點） ---- */
const FOOD_NAME={tw:'珍珠奶茶',vn:'河粉',th:'芒果糯米飯',in:'咖哩配烤餅',jp:'飯糰',gb:'炸魚薯條',de:'香腸和扭結麵包',es:'海鮮燉飯',fr:'可頌',it:'義大利麵',
 ca:'楓糖漿鬆餅',mx:'玉米餅',br:'起司麵包球',us:'漢堡',ke:'玉米糕',ma:'尖帽子鍋',eg:'口袋餅',au:'肉派',nz:'奇異果'};
const plate=(c='#FFFFFF',c2='#E4E0F0',y=74,rx=40)=>{const g=uid('pl');return `<defs>${rg(g,[[0,c],[.75,c],[1,c2]],.5,.4,.6)}</defs>`+shd(50,y+8,rx*.95,5,.14)+E(50,y,rx,rx*.3,`url(#${g})`)+E(50,y-1,rx*.72,rx*.2,'none',` stroke="${c2}" stroke-width="1.2" opacity=".7"`)};
const bowl=(c1,c2,y=60)=>{const g=uid('bw');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+shd(50,90,30,4,.14)+P(`M14 ${y} Q16 88 50 88 Q84 88 86 ${y}Z`,`url(#${g})`)+E(50,88,14,3,dk(c2,.1))+hi(26,y+10,3,8,.45,-20)};
const steam=(x,y)=>`<g class="a30xst" opacity=".55">${SL(`M${x} ${y} q-4 -6 0 -12 q4 -6 0 -12 M${x+10} ${y+2} q-4 -6 0 -12 q4 -6 0 -12`,'#FFFFFF',2.4)}</g>`;
const FOOD={
 tw:()=>{const g=uid('bt');return `<defs>${lg(g,[[0,'#F2D2A8'],[1,'#D8A878']])}</defs>`+shd(50,92,22,3.4)+P('M30 30 L36 90 H64 L70 30Z',`url(#${g})`)+P('M29 24 H71 L70 32 H30Z','#FFFFFF',' opacity=".85"')+E(50,24,21,4,'#F4F0F8')+R(55,4,4.4,30,'#FF8AA8',2,' transform="rotate(10 57 20)"')+
   [[40,84],[48,86],[56,84],[44,78],[52,79],[60,79],[38,72],[62,73],[48,72]].map(([x,y])=>C(x,y,3.4,'#4A3030')+C(x-1,y-1,1,'#FFFFFF',' opacity=".5"')).join('')+hi(36,50,2.4,14,.45)+C(50,52,6,'#FFFFFF',' opacity=".25"')},
 vn:()=>bowl('#F4F8FF','#C8D8EE')+E(50,60,36,9,'#F2D49A')+[0,1,2,3,4].map(i=>SL(`M${24+i*10} 58 q4 4 8 0 q4 -4 8 0`,'#FFF6DE',2)).join('')+E(36,57,6,3,'#C8785A')+E(62,58,7,3,'#C8785A')+[[46,54],[54,56],[70,56],[30,60]].map(([x,y],i)=>E(x,y,4,1.8,i%2?'#5DBB63':'#7CCB6A',` transform="rotate(${i*40} ${x} ${y})"`)).join('')+E(50,60,4,2.4,'#7CCB6A')+R(66,22,3,40,'#C89A6A',1.4,' transform="rotate(20 67 40)"')+R(72,22,3,40,'#B88A5A',1.4,' transform="rotate(24 73 40)"')+steam(40,46),
 th:()=>plate()+P('M18 70 Q20 54 34 52 Q48 54 50 70Z','#FFFFFF')+E(34,60,10,6,'#FFFFFF')+[[28,58],[36,56],[40,62],[30,64]].map(([x,y])=>E(x,y,1.6,1,'#EDE8F0')).join('')+E(34,54,9,2.6,'#F4E8C8',' opacity=".8"')+
   [0,1,2,3].map(i=>T(56+i*7,66-i*2,1,P('M-6 4 Q-6 -8 2 -8 Q8 -6 6 4Z','#FFC23E')+P('M-3 2 Q-3 -5 2 -5','none',' stroke="#FFE08A" stroke-width="1.6"'))).join('')+E(66,55,4,2,'#5DBB63',' transform="rotate(-30 66 55)"'),
 in:()=>plate()+P('M54 74 Q50 52 68 50 Q86 52 84 70 Q76 78 54 74Z','#F4D8A0')+[[62,60],[72,58],[76,66],[66,68]].map(([x,y])=>E(x,y,3,2,'#D8A858')).join('')+hi(64,56,6,2,.4)+
   bowl('#F8F4FF','#D8D0EC',52).replace(/M14 52 Q16 88 50 88 Q84 88 86 52Z/,'M14 52 Q16 80 40 80 Q60 80 62 52Z').replace(/<ellipse cx="50" cy="88"[^>]*\/>/,'')+E(38,52,24,6,'#E88A2A')+E(30,52,4,2,'#FFFFFF')+E(42,51,3,2,'#5DBB63')+E(36,53,2.4,1.4,'#C8502E'),
 jp:()=>plate()+P('M30 70 Q30 46 50 32 Q70 46 70 70 Q50 76 30 70Z','#FFFFFF')+P('M38 72 V56 H62 V72 Q50 75 38 72Z','#2E4A3E')+hi(46,44,5,3,.6)+E(50,58,2,1,'#3E6A50')+C(42,46,1,'#E8E0EA')+C(56,50,1,'#E8E0EA'),
 gb:()=>{const g=uid('fi');return plate('#FFFFFF','#D8D4EA')+`<defs>${lg(g,[[0,'#FFD27A'],[1,'#E8A040']])}</defs>`+P('M14 66 Q16 50 40 48 Q58 48 62 58 L70 52 L70 70 L62 64 Q56 74 36 74 Q16 74 14 66Z',`url(#${g})`)+[[24,58],[34,56],[44,60],[30,66],[48,66]].map(([x,y])=>E(x,y,2.4,1.4,'#F8D890',' opacity=".8"')).join('')+
   [[66,40,-10],[72,42,6],[78,40,18],[84,46,28],[60,46,-20]].map(([x,y,a])=>R(x-2.6,y,5.2,28,'#FFD86A',1.6,` transform="rotate(${a} ${x} ${y+14})"`)).join('')+E(20,74,6,3,'#FFF6A0')+hi(30,52,8,2,.5)},
 de:()=>plate()+T(34,58,1,P('M-18 8 Q-26 -10 -8 -14 Q8 -18 6 -4 Q2 -14 -8 -8 Q-16 -2 -10 6 Q-4 10 4 4 Q10 -2 12 6 Q18 -10 4 -16 Q24 -14 18 6 Q12 18 -18 8Z','#C8783A')+[[-10,-10],[8,-10],[0,6],[-14,2]].map(([x,y])=>C(x,y,1.2,'#FFFFFF')).join(''))+
   T(66,64,1,P('M-18 -4 Q-20 -10 -12 -10 H14 Q22 -10 20 -2 Q18 6 10 6 H-12 Q-20 4 -18 -4Z','#C8503A')+hi(-4,-7,8,1.6,.45)+SL('M-10 -2 h3 M0 -2 h3 M10 -2 h3','#A8402E',1.2)),
 es:()=>{const g=uid('pa');return `<defs>${rg(g,[[0,'#FFD24A'],[1,'#F2A830']],.5,.45,.6)}</defs>`+shd(50,84,40,5)+E(50,70,42,16,'#3A3A4A')+E(50,66,38,13,`url(#${g})`)+R(4,64,10,4,'#3A3A4A',2)+R(86,64,10,4,'#3A3A4A',2)+
   [[34,62],[60,60],[48,70],[70,68]].map(([x,y])=>T(x,y,1,P('M-5 2 Q-6 -5 0 -5 Q6 -5 5 2Z','#FF8A5A')+SL('M-3 0 q3 -2 6 0','#FFC8A0',1))).join('')+[[24,66],[42,58],[56,72],[76,62]].map(([x,y])=>E(x,y,4,2.4,'#3A4A6A')+E(x,y-.6,2.6,1.2,'#F8E8C8')).join('')+[[30,70],[64,64],[50,62]].map(([x,y])=>C(x,y,1.6,'#6CC46A')).join('')+E(80,70,5,2.6,'#FFF08A')},
 fr:()=>{const g=uid('cr');return plate()+`<defs>${lg(g,[[0,'#F8C870'],[1,'#D8903A']])}</defs>`+P('M16 64 Q20 46 34 44 Q42 34 50 34 Q58 34 66 44 Q80 46 84 64 Q76 70 70 66 Q60 72 50 70 Q40 72 30 66 Q24 70 16 64Z',`url(#${g})`)+SL('M34 46 Q38 60 32 66 M50 36 Q52 54 50 70 M66 46 Q62 60 68 66','#C8803A',1.6)+hi(44,42,6,2,.5)},
 it:()=>plate()+[0,1,2,3,4,5].map(i=>SL(`M${28+i*3} ${66-i} q10 -12 22 -2 q10 8 20 -4`,'#F8DC90',2.6)).join('')+E(50,58,20,8,'#F8DC90',' opacity=".6"')+E(50,56,14,6,'#E8503A')+[[44,54],[54,55],[50,58]].map(([x,y])=>C(x,y,2.6,'#C8402E')).join('')+E(58,50,4,2,'#5DBB63',' transform="rotate(-30 58 50)"')+E(62,52,3.4,1.8,'#6CC46A',' transform="rotate(20 62 52)"'),
 ca:()=>plate()+[0,1,2].map(i=>E(50,66-i*8,28,7,'#F2C27A')+E(50,64-i*8,28,6,'#E8A850')).join('')+E(50,48,26,6,'#F8D08A')+P('M30 48 Q36 58 34 66 Q40 56 50 54 Q60 58 64 66 Q64 56 70 48Z','#C8702A',' opacity=".8"')+R(44,40,12,7,'#FFF4C8',2)+hi(40,46,6,1.6,.6),
 mx:()=>plate()+T(50,62,1,P('M-30 6 Q-30 -22 0 -22 Q30 -22 30 6Z','#F2D088')+P('M-24 2 Q-24 -12 0 -14 Q24 -12 24 2Z','#6CC46A')+[[-14,-6,'#E8503A'],[-4,-8,'#FFCB4D'],[8,-6,'#E8503A'],[16,-4,'#FFF6E0'],[0,-2,'#C8783A'],[-10,0,'#C8783A']].map(([x,y,c])=>C(x,y,3.2,c)).join('')+P('M-30 6 Q-30 -22 0 -22 Q30 -22 30 6 Q20 0 0 0 Q-20 0 -30 6Z','#F8DC98',' opacity=".55"')+[[-20,-10],[14,-16],[22,-2]].map(([x,y])=>C(x,y,1,'#D8B060')).join('')),
 br:()=>{let s=bowl('#FFFFFF','#E0DCF0',62).replace(/M14 62 Q16 88 50 88 Q84 88 86 62Z/,'M10 62 Q14 82 50 82 Q86 82 90 62Z');[[34,58],[50,54],[66,58],[42,48],[58,46],[50,40]].forEach(([x,y])=>{const g=uid('pq');s+=`<defs>${rg(g,[[0,'#FFE8A8'],[.7,'#F2C46A'],[1,'#D89A40']],.4,.35,.65)}</defs>`+C(x,y,9,`url(#${g})`)+hi(x-3,y-4,2.6,1.6,.55)});return s},
 us:()=>{const g=uid('bn');return shd(50,90,30,4)+`<defs>${lg(g,[[0,'#F8C870'],[1,'#E09A40']])}</defs>`+P('M18 76 Q18 86 50 86 Q82 86 82 76Z','#E8A850')+R(16,66,68,8,'#7A4A2E',4)+P('M14 64 L22 60 L30 64 L38 60 L46 64 L54 60 L62 64 L70 60 L78 64 L86 62 V66 H14Z','#6CC46A')+R(18,58,64,6,'#FFCB4D',3)+R(18,62,64,3,'#E8503A',1.5)+P('M16 58 Q16 26 50 26 Q84 26 84 58Z',`url(#${g})`)+[[36,38],[46,34],[58,36],[66,42],[42,46],[54,44]].map(([x,y])=>E(x,y,1.6,1,'#FFF6E0')).join('')+hi(34,36,6,3,.45,-20)},
 ke:()=>plate()+P('M26 66 Q24 40 50 38 Q76 40 74 66Z','#FFFDF4')+hi(42,46,6,4,.6)+E(50,66,24,3,'#F0EAD8')+[[70,68],[78,66],[74,62],[82,70]].map(([x,y],i)=>E(x,y,6,3,i%2?'#4E9A50':'#5DAA5A',` transform="rotate(${i*30} ${x} ${y})"`)).join(''),
 ma:()=>{const g=uid('tg');return shd(50,88,36,4)+E(50,78,40,9,'#C8602E')+E(50,76,36,7,'#E07A3E')+`<defs>${lg(g,[[0,'#F08A4E'],[1,'#C8582A']],1,0)}</defs>`+P('M18 74 Q30 70 42 34 Q50 18 58 34 Q70 70 82 74Z',`url(#${g})`)+C(50,24,4.4,'#FFCB4D')+[30,44,56,70].map(x=>SL(`M${x} ${x<50?60:60} q4 -3 8 0`,'#FFE0A0',1.4)).join('')+SL('M24 70 H76','#FFE0A0',1.6)+hi(40,48,2.6,10,.4,20)},
 eg:()=>plate()+T(50,60,1,P('M-28 6 Q-30 -20 0 -22 Q30 -20 28 6Z','#F2D49A')+P('M-24 2 Q-24 -10 0 -12 Q24 -10 24 2Z','#FFFFFF',' opacity=".25"')+P('M-20 -2 Q-18 -16 0 -16 Q18 -16 20 -2Z','#E8C27A')+[[-10,-8,'#6CC46A'],[0,-10,'#E8503A'],[10,-8,'#6CC46A'],[-4,-4,'#FFF6E0'],[6,-3,'#C8783A']].map(([x,y,c])=>C(x,y,3.4,c)).join('')+P('M-28 6 Q0 -6 28 6 Q24 14 0 14 Q-24 14 -28 6Z','#F8DCA8')+hi(-14,6,6,1.6,.5)),
 au:()=>{const g=uid('pi');return plate()+`<defs>${lg(g,[[0,'#F8C870'],[1,'#D8903A']])}</defs>`+P('M22 64 L28 46 H72 L78 64 Q50 72 22 64Z','#D8903A')+E(50,46,24,7,`url(#${g})`)+[0,1,2,3,4,5,6,7].map(i=>{const a=i*45*D2R;return C(50+24*Math.cos(a),46+7*Math.sin(a),2.6,'#E8A850')}).join('')+P('M44 44 l4 -3 l4 3','none',' stroke="#C8783A" stroke-width="1.4"')+E(64,58,6,3,'#E8503A')+hi(40,44,6,1.6,.55)+steam(44,36)},
 nz:()=>{const half=(x,y,r)=>C(x,y,r,'#8A6A3A')+C(x,y,r-1.8,'#9ACB4A')+C(x,y,r-5,'#C8E87A')+C(x,y,3,'#FFF8D8')+Array.from({length:10},(_,i)=>{const a=i*36*D2R;return E(x+(r-6.5)*Math.cos(a),y+(r-6.5)*Math.sin(a),1,1.8,'#2A2A1E',` transform="rotate(${i*36+90} ${n(x+(r-6.5)*Math.cos(a))} ${n(y+(r-6.5)*Math.sin(a))})"`)}).join('')+hi(x-r*.4,y-r*.45,r*.3,r*.16,.5,-30);
   return plate()+E(30,58,16,13,'#8A6A3A')+hi(24,52,4,2,.35)+half(56,56,16)+half(74,64,12)}
};

/* ---- e_friends：五位筆友（圓潤全身，不是 fullBody；部位分開會動） ---- */
const FR_NAME={elephant56:'小象嘟嘟',owl57:'鐘塔貓頭鷹咕咕',beaver58:'河狸木木',meerkat59:'狐獴望望',platypus60:'鴨嘴獸扁扁',kiwi30:'奇異鳥奇奇',gull30:'海鷗姊姊',bunny30:'小兔妮妮',granny30:'兔奶奶'};
// 手的位置：[左手, 右手]；肩膀 [38,60] [62,60]
const HANDS={stand:[[33,77],[67,77]],talk:[[33,77],[70,68]],happy:[[29,70],[71,70]],wave:[[33,77],[77,42]],namaste:[[48,63],[52,63]]};
const arm=(sx,sy,hx,hy,c,c2,w=7.6,cls='',org='')=>{const g=uid('am');const inner=window.A5&&A5.on()?A5.k.arm(sx,sy,hx,hy,c,c2,w):`<defs>${lg(g,[[0,c],[1,c2]])}</defs>`+SL(`M${n(sx)} ${n(sy)} Q${n((sx+hx)/2+(hx>50?3:-3))} ${n((sy+hy)/2+2)} ${n(hx)} ${n(hy)}`,`url(#${g})`,w)+C(hx,hy,w*.62,c)+hi(hx-1.2,hy-1.4,1.4,1,.45);
 return cls?`<g class="${cls}" style="transform-box:fill-box;transform-origin:${org}">${inner}</g>`:inner};
const arms=(pose,c,c2,o={})=>{const [L,Rr]=HANDS[pose]||HANDS.stand;const sl=o.sl||[38,60],sr=o.sr||[62,60];
 if(pose==='namaste')return arm(sl[0],sl[1],47.4,64,c,c2,o.w)+arm(sr[0],sr[1],52.6,64,c,c2,o.w)+P('M46 66 Q47 56 50 54 Q53 56 54 66 Q50 68 46 66Z',c)+SL('M50 55 V66',c2,.8,' opacity=".6"')+hi(48,58,1,3,.45);
 return arm(sl[0],sl[1],L[0],L[1],c,c2,o.w)+(pose==='wave'?arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w,'a30xarm a30xwv','0% 100%')+`<g opacity=".75">${SL(`M${Rr[0]+6} ${Rr[1]-7} q4 5 2 11 M${Rr[0]+10} ${Rr[1]-10} q5 7 2 15`,'#FFC24D',1.6)}</g>`:arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w))};
const face=(pose,x1,x2,y,r,my,o={})=>{let s='';
 if(pose==='happy')s+=happyEyes(x1,x2,y,r*1.05,o.ec||'#2A1E36');else s+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(x1,y,r,r*1.2,o.ec)}${eye(x2,y,r,r*1.2,o.ec)}</g>`;
 s+=cheek(x1-r*1.2,y+r*2.1,r*.95)+cheek(x2+r*1.2,y+r*2.1,r*.95);
 if(o.noMouth)return s;
 s+=pose==='talk'?openM((x1+x2)/2,my,3.2,3.4):(pose==='happy'||pose==='wave'?openM((x1+x2)/2,my,3,2.6):smile((x1+x2)/2,my,3.4,2.6));return s};
const body=(c,c2,belly,o={})=>{if(window.A5&&A5.on())return A5.k.body(c,c2,belly,o,'M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z');const g=uid('bd');const bx=o.bx||0;return `<defs>${rg(g,[[0,lt(c,.3)],[.55,c],[1,c2]],.38,.3,.8)}</defs>`+
 P(o.d||'M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z',`url(#${g})`)+(belly?E(50+bx,73,o.bw||10.5,o.bh||11.5,belly)+hi(47+bx,68,3.6,4.4,.3):'')};
const feet=(c,o={})=>{const y=o.y||92;if(window.A5&&A5.on())return A5.k.foot(42,y,o.rx||6.6,o.ry||3.4,c)+A5.k.foot(58,y,o.rx||6.6,o.ry||3.4,c);return E(42,y,o.rx||6.6,o.ry||3.4,c)+E(58,y,o.rx||6.6,o.ry||3.4,c)+hi(40,y-1,2.2,.9,.35)+hi(56,y-1,2.2,.9,.35)};
const headG=(inner,o={})=>`<g class="a30xhd" style="transform-box:fill-box;transform-origin:50% 92%">${inner}</g>`;
const headBall=(cx,cy,r,c,c2,o5)=>{if(window.A5&&A5.on())return A5.k.ball(cx,cy,r,c,c2,o5);const g=uid('hd');return `<defs>${rg(g,[[0,lt(c,.35)],[.6,c],[1,c2]],.38,.32,.78)}</defs>`+C(cx,cy,r,`url(#${g})`)};
const FR={
 // 小象嘟嘟：亞洲象寶寶，小耳朵，揹小背包，鼻子會捲
 elephant56:(pose='stand')=>{const c='#B9C0DA',c2='#8E96BC';let s=shd(50,96,22,3.4);
  s+=R(31,50,38,30,'#FF9A6A',12)+R(33,50,34,9,'#FFB88A',7)+hi(35,54,3,1.6,.4);  // 背包（在背後，兩邊露出來）
  s+=`<g class="a30xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M66 80 q8 2 9 8','#8E96BC',2.4)+C(75,89,1.8,'#7A82A8')}</g>`;
  s+=feet('#A8B0CE',{rx:7.4,ry:4})+R(36,80,11,12,'#A8B0CE',5)+R(53,80,11,12,'#A8B0CE',5)+[38.6,41.6,44.6,55.6,58.6,61.6].map(x=>C(x,91.6,1,'#EEF0F8')).join('');
  s+=body(c,c2,'#D8DCEE')+SL('M39 58 Q41 72 39 84 M61 58 Q59 72 61 84','#FF8A5A',3.4)+C(39.6,66,1.6,'#FFD27A')+C(60.4,66,1.6,'#FFD27A');
  s+=arms(pose,'#B0B8D4','#98A0C4',{w:8.4});
  let h=E(29.5,38,8.4,10.6,c2)+E(30.5,38.5,5.6,7.6,'#F4C4D4')+E(70.5,38,8.4,10.6,c2)+E(69.5,38.5,5.6,7.6,'#F4C4D4')+headBall(50,36,20,c,c2,{fur:0})+hi(42,24,6,3.4,.45,-20);
  h+=face(pose,43,57,34,2.6,0,{noMouth:1});
  const tk=pose==='namaste'?'M50 41 Q49 49 50 53':'M50 41 Q50.6 50 47 54 Q43.6 57 41.6 54.4';
  h+=`<g class="a30xtk" style="transform-box:fill-box;transform-origin:50% 0%">${SL(tk,c,6.6)+SL(tk,lt(c,.3),1.8,' opacity=".45"')+C(pose==='namaste'?50:41.6,pose==='namaste'?53.4:54.4,2.6,c2)+SL('M47.6 44 h4.8 M47.4 47.4 h4.4','#9AA2C4',.8,' opacity=".6"')}</g>`;
  h+=(pose==='talk'?E(55.4,46,2,2.2,'#7A3A4A'):pose==='happy'||pose==='wave'?SL('M53.4 45 q1.6 2.4 3.4 .6','#7A3A4A',1.4):SL('M53.8 45.4 q1.4 1.4 2.8 .2','#7A3A4A',1.2));
  h+=P('M41 17 Q50 10 59 17 Q55 15 50 15.6 Q45 15 41 17Z',c2,' opacity=".5"');
  return s+headG(h)},
 // 鐘塔貓頭鷹咕咕：小圓眼鏡、脖子掛一把齒輪鑰匙
 owl57:(pose='stand')=>{const c='#B8865A',c2='#8E6038';let s=shd(50,96,22,3.4);
  s+=feet('#FFB04A',{rx:6,ry:3})+SL('M38 93 l-2 2 M42 94 v2 M46 93 l2 2 M54 93 l-2 2 M58 94 v2 M62 93 l2 2','#E8902A',1.4);
  s+=body(c,c2,'#F6E2C2',{d:'M34 54 Q26 72 32 86 Q50 96 68 86 Q74 72 66 54 Q50 48 34 54Z',bw:13,bh:14,bx:0});
  for(let i=0;i<3;i++)for(let j=0;j<3-(i%2);j++)s+=SL(`M${43+j*7+(i%2)*3.5-3} ${66+i*5} q3 3 6 0`,'#D8B48A',1.2);
  // 齒輪鑰匙
  let gear='';for(let i=0;i<8;i++){const a=i*45*D2R;gear+=R(-1.6,-7.2,3.2,3.4,'#F2B840',.8,` transform="rotate(${i*45})"`)}
  s+=SL('M40 56 Q50 66 60 56','#C8502E',1.2)+T(50,68,1,gear+C(0,0,5.6,'#FFCB4D')+C(0,0,2,'#C8902A')+R(-1.2,5,2.4,9,'#F2B840',1)+R(1,10,3,1.8,'#F2B840',.6)+R(1,12.6,2.4,1.6,'#F2B840',.6)+hi(-2,-2,1.6,1,.6));
  const wing=(side)=>{const sx=side<0?34:66;const up=pose==='wave'&&side>0;const nm=pose==='namaste';
    const d=up?`M${sx} 58 Q${sx+14} 46 ${sx+10} 34 Q${sx+4} 44 ${sx-4} 60Z`:nm?`M${sx} 56 Q${sx-side*10} 64 ${50+side*2} 66 Q${sx-side*4} 70 ${sx+side*2} 66Z`:`M${sx} 56 Q${sx+side*10} 66 ${sx+side*4} 80 Q${sx-side*2} 74 ${sx-side*3} 62Z`;
    const w=P(d,c2)+P(d,'#FFFFFF',' opacity=".08"');return up?`<g class="a30xarm a30xwv" style="transform-box:fill-box;transform-origin:0% 100%">${w}</g>`:w};
  s+=wing(-1)+wing(1);if(pose==='namaste')s+=P('M47 67 Q48 58 50 56 Q52 58 53 67Z',c2);
  let h=P('M30 22 L28 8 L40 16Z',c2)+P('M70 22 L72 8 L60 16Z',c2)+headBall(50,34,21,c,c2)+P('M33 34 Q34 22 50 22 Q66 22 67 34 Q66 46 50 48 Q34 46 33 34Z','#F2D8B0')+hi(40,20,6,2.6,.4,-15);
  h+=face(pose,42,58,33,3,0,{noMouth:1,ec:'#3A2A2A'});
  h+=C(42,33,6.4,'none',' stroke="#F2B840" stroke-width="1.6"')+C(58,33,6.4,'none',' stroke="#F2B840" stroke-width="1.6"')+SL('M48.4 32 Q50 31 51.6 32','#F2B840',1.4)+hi(39,30,1.4,.8,.5);
  h+=P(pose==='talk'?'M47 40 L50 47 L53 40Z':'M47 40 Q50 46 53 40Z','#FFA03A')+(pose==='talk'?E(50,43,1.4,1.4,'#B8502E'):'');
  return s+headG(h)},
 // 河狸木木：扁尾巴，抱一根小樹枝
 beaver58:(pose='stand')=>{const c='#B57A48',c2='#8A5430';let s=shd(50,96,24,3.4);
  s+=`<g class="a30xtl" style="transform-box:fill-box;transform-origin:10% 20%">${P('M60 80 Q74 70 84 76 Q90 84 82 90 Q72 94 62 88Z','#6A4A3A')+SL('M66 80 l14 8 M70 77 l12 6 M64 85 l14 -6 M70 89 l10 -10','#5A3A2E',1,' opacity=".7"')+hi(74,77,4,1.4,.25)}</g>`;
  s+=feet('#7A5038',{rx:7,ry:3.4})+R(37,80,11,12,c2,5)+R(52,80,11,12,c2,5);
  s+=body(c,c2,'#E8C8A0');
  const twig=T(pose==='wave'||pose==='talk'?34:34,70,1,`<g transform="rotate(-38)">${SL('M-4 14 L4 -18','#9A6A3A',2.6)+SL('M1 -6 l6 -4','#9A6A3A',1.6)+E(9,-12,4,2.2,'#6CC46A',' transform="rotate(-30 9 -12)"')+E(5,-20,3.4,2,'#86D27A',' transform="rotate(-60 5 -20)"')+E(-2,-2,3,1.8,'#6CC46A',' transform="rotate(30 -2 -2)"')}</g>`);
  s+=pose==='namaste'?arms(pose,'#A86E40','#8A5430'):arms(pose==='stand'?'stand':pose,'#A86E40','#8A5430');
  if(pose!=='namaste')s+=twig;
  let h=C(33,22,5.4,c2)+C(33,22,3,'#E8B898')+C(67,22,5.4,c2)+C(67,22,3,'#E8B898')+headBall(50,35,20,c,c2)+E(50,43,10,7.4,'#F2D4B0')+hi(42,23,6,3,.4,-20);
  h+=face(pose,42.6,57.4,33,2.6,0,{noMouth:1});
  h+=E(50,39.4,3,2.2,'#6A3A2E')+hi(49,38.6,1,.6,.6)+SL('M46 43 Q50 46 54 43','#6A3A2E',1.3)+R(47.4,43.4,2.4,4,'#FFFFFF',.8)+R(50.2,43.4,2.4,4,'#FFFFFF',.8)+(pose==='talk'?E(50,48.6,2.4,1.4,'#B8504A'):'');
  h+=SL('M40 40 l-6 -1 M40 42 l-6 1 M60 40 l6 -1 M60 42 l6 1','#8A5430',.8,' opacity=".6"');
  return s+headG(h)},
 // 狐獴望望：站得直直的，眼睛黑眼圈
 meerkat59:(pose='stand')=>{const c='#DDBB88',c2='#B8945E';let s=shd(50,96,18,3.2);
  s+=`<g class="a30xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M60 86 Q74 88 76 78 Q78 70 74 64','#C8A470',4.4)+SL('M75.6 70 Q77 66 74 63','#6A4A3A',4.4)}</g>`;
  s+=feet('#B8945E',{rx:6,ry:3})+R(39,78,9,14,c2,4.4)+R(52,78,9,14,c2,4.4);
  s+=body(c,c2,'#F4E0BC',{d:'M39 50 Q32 66 36 84 Q50 92 64 84 Q68 66 61 50 Q50 46 39 50Z',bw:8.4,bh:14,bx:0});
  s+=SL('M44 56 h3 M53 56 h3 M45 62 h2 M54 62 h2','#C8A470',1,' opacity=".6"');
  const mh=pose==='stand'?{stand:[[45,62],[55,62]]}:null;
  if(pose==='stand'){s+=arm(40,54,46,62,'#D0AC78','#B8945E',6.4)+arm(60,54,54,62,'#D0AC78','#B8945E',6.4)+E(46,64,2.6,1.8,'#B8945E')+E(54,64,2.6,1.8,'#B8945E')}
  else s+=arms(pose,'#D0AC78','#B8945E',{w:6.6,sl:[40,54],sr:[60,54]});
  let h=E(33,32,4,4.4,c2)+E(33,32,2,2.4,'#6A4A3A')+E(67,32,4,4.4,c2)+E(67,32,2,2.4,'#6A4A3A')+headBall(50,30,17,c,c2)+P('M38 38 Q42 52 50 54 Q58 52 62 38Z',c)+E(50,46,6,4,'#F4E0BC')+hi(42,20,5,2.4,.45,-20);
  h+=E(43,31,5,5.6,'#6A4A3A',' transform="rotate(-12 43 31)"')+E(57,31,5,5.6,'#6A4A3A',' transform="rotate(12 57 31)"');
  h+=face(pose,43,57,31,2.5,0,{noMouth:1,ec:'#1E1420'}).replace(/#2A1E36/g,'#FFF4E0');
  h+=E(50,50.6,2.6,1.8,'#4A3030')+hi(49.2,50,.9,.5,.6)+(pose==='talk'?E(50,54.4,1.8,1.4,'#B8504A'):SL('M47.6 53.4 Q50 55.4 52.4 53.4','#4A3030',1.1));
  return s+headG(h)},
 // 鴨嘴獸扁扁：深棕色圓身體、寬寬扁扁的淡灰藍鴨嘴（臉朝右邊一點，一眼看出是鴨嘴）、海狸那種扁尾巴、有蹼的腳，戴遮陽帽
 platypus60:(pose='stand')=>{const c='#7A5236',c2='#5A3A26',bill='#A9BAD6',billD='#8798B8';let s=shd(48,96,26,3.4);
  s+=`<g class="a30xtl" style="transform-box:fill-box;transform-origin:95% 30%">${P('M34 80 Q18 74 8 80 Q2 88 8 94 Q20 98 36 90Z','#6A4A32')+SL('M12 82 L30 92 M10 88 L28 86 M16 78 L22 95 M24 78 L28 94','#4E3424',1,' opacity=".55"')+hi(16,82,5,1.4,.25)}</g>`;
  const foot=(x)=>P(`M${x-7} 94 Q${x-8} 88 ${x} 87 Q${x+8} 88 ${x+7} 94 Q${x+3.5} 92 ${x} 94 Q${x-3.5} 92 ${x-7} 94Z`,billD)+SL(`M${x-4} 92 L${x-2} 88 M${x} 93 V88 M${x+4} 92 L${x+2} 88`,'#6E7FA0',.8,' opacity=".7"');
  s+=R(37,80,10,10,c2,5)+R(53,80,10,10,c2,5)+foot(42)+foot(58);
  s+=body(c,c2,'#C8A27E',{bw:11,bh:12});
  const web=(x,y)=>P(`M${x-4} ${y+1} Q${x} ${y+6} ${x+4} ${y+1} Q${x} ${y-3} ${x-4} ${y+1}Z`,bill);
  const [L,Rr]=HANDS[pose]||HANDS.stand;
  if(pose==='namaste')s+=arms(pose,'#6E4A30',c2,{w:7.4});
  else{s+=arm(38,60,L[0],L[1],'#6E4A30',c2,7.4)+web(L[0],L[1]+2);
   s+=pose==='wave'?`<g class="a30xarm a30xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,Rr[0],Rr[1],'#6E4A30',c2,7.4)+web(Rr[0],Rr[1]-3)}</g><g opacity=".75">${SL(`M${Rr[0]+6} ${Rr[1]-7} q4 5 2 11 M${Rr[0]+10} ${Rr[1]-10} q5 7 2 15`,'#FFC24D',1.6)}</g>`:arm(62,60,Rr[0],Rr[1],'#6E4A30',c2,7.4)+web(Rr[0],Rr[1]+2)}
  let h=headBall(46,36,17,c,c2)+hi(39,27,5,2.6,.35,-20);
  // 眼睛在鴨嘴上面、偏左；鴨嘴往右邊伸出去，寬寬扁扁
  h+=pose==='happy'?happyEyes(39,50,32,2.4,'#2A1E36'):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(39,32,2.4,2.8)}${eye(50,31.4,2.3,2.7)}</g>`;
  h+=cheek(35,39,2.4,.55);
  h+=P('M48 38 Q50 32.6 60 32.8 H76 Q84 33 84 39.6 Q84 46 76 46.4 H60 Q50 46 48 42Z',bill)+P('M50 39.6 Q60 40.4 84 39.6','none',` stroke="${billD}" stroke-width="1.2"`)+E(70,35.6,8,1.6,'#FFFFFF',' opacity=".45"')+C(76,36.6,.9,'#6E7FA0')+C(79,36.6,.9,'#6E7FA0');
  if(pose==='talk')h+=P('M52 41 Q66 48 82 41 Q66 44 52 41Z','#C8606A');
  else if(pose==='happy'||pose==='wave')h+=SL('M54 42.4 Q66 45 80 42.4','#6E7FA0',1);
  const g=uid('ht');h+=`<defs>${lg(g,[[0,'#FFE8A0'],[1,'#F2C860']])}</defs>`+E(46,21,25,5.6,`url(#${g})`)+P('M33 21 Q33 6 46 6 Q59 6 59 21Z',`url(#${g})`)+R(33,15,26,4.4,'#4FC4AE',1.6)+P('M55 15 l6 -2 l-1 5z','#4FC4AE')+hi(40,10,4,1.6,.5)+SL('M23 23 q23 4 46 0','#E8B850',.8,' opacity=".6"');
  return s+headG(h)}
};

// 奇異鳥奇奇（不會飛、圓滾滾；長長的嘴）
FR.kiwi30=(pose='stand')=>{const c='#A8805A',c2='#7E5A3A';let s=shd(50,96,24,3.4);
 s+=SL('M42 82 L40 92 M40 92 l-5 2 M40 92 l4 3 M58 82 L60 92 M60 92 l5 2 M60 92 l-4 3','#F2B066',2.8);
 const g=uid('kw');s+=`<defs>${rg(g,[[0,lt(c,.3)],[.6,c],[1,c2]],.38,.3,.8)}</defs>`+fluff(50,62,28,25,'#93704E',26,0,360)+E(50,62,28,25,`url(#${g})`);
 for(let i=0;i<9;i++)s+=SL(`M${34+(i%3)*12+(i>5?4:0)} ${50+Math.floor(i/3)*10} q3 3 6 0`,dk(c,.12),1.2,' opacity=".6"');
 const wing=pose==='wave'?`<g class="a30xarm a30xwv" style="transform-box:fill-box;transform-origin:0% 100%">${E(76,52,4.6,8,c2,' transform="rotate(30 76 52)"')}</g>`:E(76,64,4,7,c2,' transform="rotate(-20 76 64)"');
 s+=E(24,64,4,7,c2,' transform="rotate(20 24 64)"')+wing+E(50,70,14,11,lt(c,.25),' opacity=".7"');
 let h=fluff(50,36,14,14,c,14,150,390)+headBall(50,36,15,c,c2)+hi(44,28,4,2,.4,-20)+face(pose,44.6,55.4,35,2.6,0,{noMouth:1});
 h+=P(pose==='namaste'?'M48 41 Q50 40 52 41 L51 60 Q50 61 49 60Z':'M49 40 Q53 38.6 55 40.6 L68 48.6 L66.4 50.6Z','#F2C890')+(pose==='namaste'?C(50,60.4,1.8,'#F2C890'):C(67.6,50,2.2,'#F2C890'))+(pose==='talk'?E(52,44,1.6,1.4,'#B8504A'):'');
 if(pose==='namaste')s+=P('M46 64 Q47 56 50 54 Q53 56 54 64Z',c2);
 return s+headG(h)};
// 海鷗姊姊（白色圓圓的鳥，灰翅膀，黃嘴，戴小領巾）
FR.gull30=(pose='stand')=>{const c='#FFFFFF',c2='#D8E0EE';let s=shd(50,96,20,3.2);
 s+=SL('M44 84 V92 M56 84 V92','#FFB84A',2.6)+E(43,93,4,1.6,'#FFB84A')+E(57,93,4,1.6,'#FFB84A');
 s+=body(c,c2,'',{d:'M36 56 Q28 72 34 86 Q50 92 66 86 Q72 72 64 56 Q50 50 36 56Z'});
 const wg=(side,up)=>{const x=side<0?36:64;const d=up?`M${x} 60 Q${x+16} 50 ${x+14} 36 Q${x+6} 46 ${x-2} 62Z`:`M${x} 58 Q${x+side*12} 66 ${x+side*6} 82 Q${x} 76 ${x-side*2} 64Z`;const w=P(d,'#A8B4C8');return up?`<g class="a30xarm a30xwv" style="transform-box:fill-box;transform-origin:0% 100%">${w}</g>`:w};
 s+=wg(-1,0)+wg(1,pose==='wave')+P('M40 56 Q50 64 60 56 L56 64 Q50 66 44 64Z','#7EC6F0')+P('M50 64 l-4 8 h8z','#7EC6F0');
 let h=headBall(50,38,16,c,c2)+hi(43,30,4,2,.5,-20)+face(pose,44,56,36,2.3,0,{noMouth:1})+P(pose==='talk'?'M47 42 L58 44 L47 47Z':'M47 42 Q56 42 58 44 Q56 46 47 46Z','#FFC24A')+(pose==='talk'?P('M48 44.6 L56 44.6 L48 46Z','#E8803A'):'');
 return s+headG(h)};
// 小兔妮妮（奶茶色小兔，揹著小草帽；手上有小行李箱）和兔奶奶（白色，戴眼鏡、披肩）
const bunnyF=(o)=>(pose='stand')=>{const c=o.c,c2=o.c2;let s=shd(50,96,20,3.2);
 s+=feet(dk(c,.08))+R(39,80,9,12,c2,4.4)+R(52,80,9,12,c2,4.4);
 s+=body(o.coat||c,o.coat2||c2,o.belly||'');if(o.shawl)s+=P('M34 60 Q50 74 66 60 L64 68 Q50 80 36 68Z',o.shawl)+C(50,72,2.4,'#FFCB4D');
 s+=arms(pose,c,c2,{w:7});
 if(o.case&&pose!=='wave'&&pose!=='namaste')s+=T(67,78,1,R(-6,-2,12,13,'#FF8A80',3)+R(-3,-5,6,4,'none',1.6,' stroke="#C8604A" stroke-width="1.4"')+R(-6,3,12,2,'#E2635C'));
 let h=E(42,16,5,14,c,' transform="rotate(-8 42 16)"')+E(42,16,2.6,10,'#FFC8D4',' transform="rotate(-8 42 16)"')+E(58,16,5,14,c,' transform="rotate(8 58 16)"')+E(58,16,2.6,10,'#FFC8D4',' transform="rotate(8 58 16)"');
 h+=headBall(50,38,17,c,c2)+hi(43,29,4.4,2.2,.45,-20)+face(pose,43.6,56.4,37,2.4,46);
 h+=E(50,42,2,1.4,'#E87A9A');
 if(o.glasses)h+=C(43.6,37,5,'none',' stroke="#B8885A" stroke-width="1.3"')+C(56.4,37,5,'none',' stroke="#B8885A" stroke-width="1.3"')+SL('M48.6 36.6 h2.8','#B8885A',1.2);
 if(o.bow)h+=P('M54 24 q6 -6 10 -1 q-4 4 -10 1z M54 24 q6 6 10 1 q-4 -4 -10 -1z','#FF8FB8')+C(55,24,1.8,'#FF6FA0');
 return s+headG(h)};
FR.bunny30=bunnyF({c:'#F2DCC0',c2:'#D8B890',belly:'#FFF6EA',coat:'#7EC6F0',coat2:'#5AAEE0',bow:1,case:1});
FR.granny30=bunnyF({c:'#FFFFFF',c2:'#DCD8EA',belly:'#FFF6FA',coat:'#C8A8E8',coat2:'#A888D8',shawl:'#FFB8D0',glasses:1});

const CSS30=`.a30xhd{animation:a30xHd 4.8s ease-in-out infinite}
@keyframes a30xHd{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}
.a30xwv{animation:a30xWv 1.5s ease-in-out infinite}
@keyframes a30xWv{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(14deg)}}
.a30xtl{animation:a30xTl 2.8s ease-in-out infinite}
@keyframes a30xTl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.a30xtk{animation:a30xTk 3.6s ease-in-out infinite}
@keyframes a30xTk{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(7deg)}}
.a30xst{animation:a30xSt 3s ease-in-out infinite}
@keyframes a30xSt{0%,100%{opacity:.15;transform:translateY(2px)}50%{opacity:.6;transform:translateY(-3px)}}
.a30xfl{animation:a30xFl 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 50%}
@keyframes a30xFl{0%,100%{transform:skewY(0deg)}50%{transform:skewY(3deg)}}
.a30xbf{animation:a30xBf 7s ease-in-out infinite alternate}
@keyframes a30xBf{0%{transform:translate(0,0)}50%{transform:translate(22px,-10px)}100%{transform:translate(44px,2px)}}
.a30xwk{animation:a30xWk 16s linear infinite alternate}
@keyframes a30xWk{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
.a30xoar{animation:a30xOar 1.6s ease-in-out infinite}
@keyframes a30xOar{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(18deg)}}
.a30xhang{animation:a30xHang 3.4s ease-in-out infinite}
@keyframes a30xHang{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.a30xflap{animation:a30xFlap .9s ease-in-out infinite}
@keyframes a30xFlap{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(16deg)}}
.a30xswim{animation:a30xSwim 8s ease-in-out infinite alternate}
@keyframes a30xSwim{from{transform:translateX(-12px)}to{transform:translateX(12px)}}
.a30xspin{animation:a30xSpin 40s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes a30xSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.a30xoar,.a30xhang,.a30xflap,.a30xswim,.a30xspin,.a30xhd,.a30xwv,.a30xtl,.a30xtk,.a30xst,.a30xfl,.a30xbf,.a30xwk{animation:none!important}}
body.lite .a30xoar,body.lite .a30xhang,body.lite .a30xflap,body.lite .a30xswim,body.lite .a30xspin,body.lite .a30xhd,body.lite .a30xwv,body.lite .a30xtl,body.lite .a30xtk,body.lite .a30xst,body.lite .a30xfl,body.lite .a30xbf,body.lite .a30xwk{animation:none!important}`;

/* ---- f_scenes：第 56～60 章場景（BG56[key](W,H) → SVG 內容；左右各多畫 400；H>W 直放重排；上中留題目卡、中間答案卡、右下主角） ---- */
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
const butterfly=(x,y,s,c,dl=0)=>(s*=1.6,0)||`<g${A('a30xbf',dl,7+dl)}>${T(x,y,s,E(-4,-2,4.4,3.4,c,' transform="rotate(-25 -4 -2)"')+E(4,-2,4.4,3.4,c,' transform="rotate(25 4 -2)"')+E(-3,3,3,2.2,lt(c,.3))+E(3,3,3,2.2,lt(c,.3))+R(-.7,-4,1.4,8,'#5A4A6A',.7))}</g>`;
// 小動物路人（圓潤全身，很小，左右慢慢走、會眨眼）
const critter=(x,y,s,kind,c,o={})=>{if(window.MK5&&!window.C5off&&typeof window.__MK31==='function')try{const cs=['#7EC6F0','#FF9AB8','#FFD95A','#8AD6AC','#B8A4F4'],m=window.__MK31(kind==='bunny'||kind==='cat'?kind:'bear',{c,cl:o.bag||cs[Math.abs(Math.round(x*7+y))%5],headX:o.hat?`<path d="M36.6 27.4C38 18.6 43.4 14.6 50 14.6C56.6 14.6 62 18.6 63.4 27.4C56 24.4 44 24.4 36.6 27.4Z" fill="${o.hat}"/>`:''}),i=m.indexOf('>')+1,j=m.lastIndexOf('</svg>'),q=s*.8;const g=`<g transform="translate(${n(x)} ${n(y)}) scale(${q.toFixed(3)}) translate(-50 -95)">${m.slice(i,j)}</g>`;return o.walk===false?g:`<g${A('a30xwk',-(o.dl||0),o.du||18)}>${g}</g>`}catch(e){console.log('critter5',e)}s*=1.9;const ear=kind==='bunny'?E(-4,-30,2.6,7,c)+E(4,-30,2.6,7,c)+E(-4,-30,1.2,4.6,'#FFC8D4')+E(4,-30,1.2,4.6,'#FFC8D4'):kind==='cat'?P('M-9 -24 L-7 -32 L-2 -27Z M9 -24 L7 -32 L2 -27Z',c):C(-7,-26,3.4,c)+C(7,-26,3.4,c);
 const body=E(-3,-1,3,1.6,dk(c,.15))+E(3,-1,3,1.6,dk(c,.15))+E(0,-8,8,8,c)+E(0,-6,4.6,4.4,'#FFF6EA',' opacity=".8"')+(o.bag?R(5,-12,6,7,o.bag,2):'')+ear+C(0,-20,9,c)+hi(-3,-25,3,1.6,.4)+
  `<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3.2,-20,1.3,'#2A1E36')+C(3.2,-20,1.3,'#2A1E36')}</g>`+cheek(-5.6,-17,1.6,.6)+cheek(5.6,-17,1.6,.6)+smile(0,-17,1.6,1.2,'#5A2A3A',.8)+(o.hat?P('M-8 -27 Q0 -34 8 -27Z',o.hat):'');
 const inner=T(x,y,s,shd(0,0,8,1.6)+body);return o.walk===false?inner:`<g${A('a30xwk',-(o.dl||0),o.du||18)}>${inner}</g>`};
const lantern=(x,y,s,c)=>(s*=1.5,0)||`<g${A('rd4sw',-(x%5),5)}>${T(x,y,s,SL('M0 -12 V0','#8A6A4A',1.2)+E(0,8,8,9,c)+E(0,8,8,9,'#FFFFFF',' opacity=".12"')+R(-4,-1,8,2.4,'#FFCB4D',1)+R(-4,15,8,2.4,'#FFCB4D',1)+SL('M0 17 V22','#FFCB4D',1.2)+hi(-3,5,2,3.4,.5))}</g>`;
const bunting=(x1,y1,x2,y2,sag,s,cols,flags)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#B8A8D8',1.4*s);const k=Math.max(3,Math.round(Math.abs(x2-x1)/(26*s)));
 for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2;
  if(flags){const c=flags[i%flags.length];d+=`<g${A('a30xfl',-(i%4),3.4)}>${T(x-9*s,y,s*.15,flagIn(c))}</g>`}else d+=`<g${A('a30xfl',-(i%4),3.4)}>${P(`M${n(x-7*s)} ${n(y)} L${n(x+7*s)} ${n(y)} L${n(x)} ${n(y+14*s)}Z`,cols[i%cols.length])}</g>`}return d};
const stall=(x,y,s,c1,c2,goods)=>{s*=1.4;let d=R(-34,-48,4,48,'#A8743E')+R(30,-48,4,48,'#A8743E')+R(-38,-22,76,22,'#C8925A',3)+R(-38,-22,76,4,'#E0B07A',2);
 for(let i=0;i<6;i++)d+=P(`M${-40+i*13.4} -62 h13.4 v14 q-6.7 6 -13.4 0z`,i%2?c1:c2);d+=R(-40,-66,80,6,c1,3)+hi(-30,-62,6,1.4,.4);
 const gc=goods||['#FFB84A','#FF7A6A','#8ED27A'];for(let i=0;i<9;i++)d+=C(-28+(i%5)*13+(i>4?6:0),-26-(i>4?7:0),5.2,gc[i%gc.length])+hi(-30+(i%5)*13+(i>4?6:0),-28-(i>4?7:0),1.6,1,.5);
 return T(x,y,s,shd(0,2,42,4)+d)};
const house=(x,y,s,w,h,c,roof,win='#BFE6FA')=>{s*=1.3;let d=R(-w/2,-h,w,h,c,2)+P(`M${-w/2-4} ${-h} L0 ${-h-w*.42} L${w/2+4} ${-h}Z`,roof)+R(-6,-16,12,16,dk(c,.25),6);
 for(let r=0;r<Math.floor((h-20)/18);r++)for(let k=0;k<2;k++)d+=R(-w/2+6+k*(w-22),-h+8+r*18,10,11,win,2)+R(-w/2+5+k*(w-22),-h+18+r*18,12,2,'#FFFFFF',1);return T(x,y,s,d+hi(-w/2+5,-h+6,2,h*.3,.25))};
const railing=(W,y,s,c='#C8925A')=>{let d=R(-400,y,W+800,5*s,c,2*s)+R(-400,y+18*s,W+800,4*s,c,2*s);for(let x=-400;x<W+400;x+=34*s)d+=R(x,y,4*s,34*s,dk(c,.1),2*s);return d+R(-400,y,W+800,1.6*s,'#FFFFFF',0,' opacity=".35"')};
const water=(W,y0,y1,c1,c2,s,seed)=>{const g=uid('wa');const r=rng(seed);let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,y0,W+800,y1-y0,`url(#${g})`);
 for(let i=0;i<14;i++){const x=-300+r()*(W+600),y=y0+10*s+r()*(y1-y0-14*s);d+=`<g${A('rd4tw',-r()*3,3+r()*2)}>${SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-4*s)} ${n(16*s)} 0`,'#FFFFFF',1.8*s,' opacity=".6"')}</g>`}return d};
const fish=(x,y,s,c)=>`<g${A('a30xwk',-x%7,12)}>${T(x,y,s,E(0,0,7,4.4,c)+P('M6 0 l6 -4 v8z',c)+C(-3,-1,1.2,'#2A1E36'))}</g>`;
const ship=(x,y,s,o={})=>`<g${A('rd4bob',0,5)}>${T(x,y,s,(o.beam?P('M14 44 L-10 120 H74 L50 44Z','#FFF6C8',' opacity=".35"'):'')+shipIn())}</g>`;
const gearSh=(x,y,r,c,teeth,spin)=>{let t='';for(let i=0;i<teeth;i++)t+=R(-r*.14,-r-r*.18,r*.28,r*.36,c,r*.05,` transform="rotate(${n(i*360/teeth)})"`);
 const inner=t+C(0,0,r,c)+C(0,0,r*.7,dk(c,.08))+C(0,0,r*.22,lt(c,.4))+[0,60,120,180,240,300].map(a=>C(r*.45*Math.cos(a*D2R),r*.45*Math.sin(a*D2R),r*.1,lt(c,.25))).join('')+hi(-r*.4,-r*.45,r*.3,r*.12,.4,-30);
 return T(x,y,1,spin?`<g class="a30xspin" style="animation-duration:${Math.abs(spin)}s${spin<0?';animation-direction:reverse':''}">${inner}</g>`:inner)};
const acacia=(x,y,s)=>T(x,y,s,P('M-2 0 Q-2 -24 -10 -40 M2 0 Q2 -24 10 -40','none',' stroke="#8A5E3A" stroke-width="4" stroke-linecap="round"')+E(0,-44,40,8,'#6AA84E')+E(-12,-48,22,6,'#7CBC5A')+E(14,-47,18,5,'#7CBC5A')+hi(-14,-49,8,1.4,.3));
const dune=(W,gy,s,c,amp,seed)=>hills(W,gy,s,c,amp,seed);
const jeep=(x,y,s)=>T(x,y,s,shd(0,2,46,4)+R(-42,-30,84,24,'#E8B84A',8)+P('M-26 -30 L-18 -52 H22 L30 -30Z','#D8A83A')+R(-16,-48,15,15,'#E4F8FF',2)+R(2,-48,15,15,'#E4F8FF',2)+R(-44,-16,88,5,'#C8963A',2)+C(-24,-6,11,'#5A4A6A')+C(24,-6,11,'#5A4A6A')+C(-24,-6,4.4,'#C8C0D8')+C(24,-6,4.4,'#C8C0D8')+R(42,-28,8,12,'#5A4A6A',3)+hi(-32,-25,8,2,.5));
const zebra=(x,y,s)=>T(x,y,s,E(0,-14,12,8,'#FFFFFF')+SL('M-6 -21 v13 M-1 -22 v14 M4 -21 v13','#4A4050',2)+E(12,-22,4,6,'#FFFFFF',' transform="rotate(30 12 -22)"')+C(15,-27,4,'#FFFFFF')+C(16.4,-28,.9,'#2A1E36')+R(-9,-8,2.6,10,'#FFFFFF',1)+R(6,-8,2.6,10,'#FFFFFF',1)+R(-9,0,2.6,2,'#4A4050',1)+R(6,0,2.6,2,'#4A4050',1));
const giraffe=(x,y,s)=>T(x,y,s,E(0,-22,12,7,'#FFCB4D')+P('M6 -26 L12 -54 L17 -53 L12 -24Z','#FFCB4D')+E(16,-56,6,4,'#FFCB4D')+SL('M14 -60 v-4 M18 -60 v-4','#C8822A',1.4)+C(17,-56,.9,'#2A1E36')+[[-4,-22],[4,-24],[10,-40],[-8,-20],[13,-48]].map(([a,b])=>E(a,b,2.4,1.8,'#E8962A')).join('')+R(-9,-17,2.6,17,'#F2B840',1)+R(7,-17,2.6,17,'#F2B840',1));
const wildebeest=(x,y,s)=>T(x,y,s,E(0,-10,9,5.4,'#6A5A62')+E(9,-12,3.4,4,'#6A5A62')+R(-6,-6,1.8,7,'#6A5A62')+R(4,-6,1.8,7,'#6A5A62')+SL('M8 -16 l-2 -3 M11 -16 l2 -3','#6A5A62',1));
const umbrella=(x,y,s,c1,c2)=>T(x,y,s,R(-1.6,-60,3.2,60,'#E8E0EA')+P('M-36 -56 Q0 -84 36 -56Z',c1)+P('M-12 -56 Q-6 -78 0 -78 Q6 -78 12 -56Z',c2)+P('M-36 -56 Q-24 -62 -12 -56 Q0 -62 12 -56 Q24 -62 36 -56','none',` stroke="${dk(c1,.1)}" stroke-width="1"`));
const sandcastle=(x,y,s)=>T(x,y,s,R(-20,-18,40,18,'#F2D08A',2)+R(-24,-30,12,30,'#F2D08A',2)+R(12,-30,12,30,'#F2D08A',2)+R(-6,-36,12,18,'#F8DC9A',2)+SL('M0 -36 V-46','#C89A6A',1.2)+P('M0 -46 L8 -43 L0 -40Z','#FF8A9A')+R(-4,-10,8,10,'#D8B070',4));
const crab=(x,y,s)=>`<g${A('a30xwk',-2,9)}>${T(x,y,s,E(0,-5,8,5.4,'#FF7A6A')+C(-9,-9,3,'#FF7A6A')+C(9,-9,3,'#FF7A6A')+SL('M-5 -1 l-4 3 M5 -1 l4 3','#E8604E',1.4)+C(-3,-11,1.8,'#FFFFFF')+C(3,-11,1.8,'#FFFFFF')+C(-3,-11,.9,'#2A1E36')+C(3,-11,.9,'#2A1E36')+cheek(-5,-5,1.4,.7)+cheek(5,-5,1.4,.7))}</g>`;
const kiwiBird=(x,y,s)=>T(x,y,s,E(0,-10,10,9,'#A8865E')+SL('M8 -14 Q16 -10 20 -6','#E8C89A',1.6)+C(5,-14,1.2,'#2A1E36')+SL('M-3 -1 v4 M3 -1 v4','#E8A860',1.4));
const bush=(x,y,s,c)=>T(x,y,s,C(-14,-8,14,dk(c,.08))+C(10,-10,16,c)+C(-2,-18,14,lt(c,.12))+C(22,-4,10,dk(c,.12))+hi(-4,-24,5,2.4,.35)+[[-8,-14],[12,-18],[4,-6]].map(([a,b])=>C(a,b,2.2,'#FFFFFF',' opacity=".55"')).join(''));
const fgC=(W,H,s,c='#5DAA5A',fc=['#FF9AB8','#FFCB4D','#FFFFFF'])=>{let d='';const y=H+6*s;
 d+=bush(-40*s,y,s*2.6,c)+bush(W*.03,y+10*s,s*2,dk(c,.06))+bush(W+40*s,y,s*2.6,c)+bush(W*.97,y+12*s,s*2,dk(c,.06));
 [[.01,-50],[.07,-30],[.95,-48],[.9,-26]].forEach(([x,dy],i)=>d+=flower(W*x,y+dy*s,s*1.8,fc[i%fc.length]));return d};
// 大地圖般的格子路面
const cobble=(W,H,gy,s,c1,c2)=>{let d=groundB(W,H,gy,c1,c2);const r=rng(57);for(let i=0;i<60;i++){const x=-300+r()*(W+600),y=gy+8*s+r()*(H-gy);d+=E(x,y,7*s,3*s,'#FFFFFF',' opacity=".14"')}return d};
const starsTw=(W,H,s,seed,k,y1)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-200+r()*(W+400),y=r()*H*y1;d+=`<g${A('rd4tw',-r()*3,2.6+r()*2)}>${P(star5(x,y,(3+r()*4)*s),['#FFE08A','#FFFFFF','#FFB8D8','#B8E4FF'][i%4])}</g>`}return d};
// 五位筆友站成一排（場景用；部位會動）
const friendsRow=(xs,y,s,ids,pose='wave')=>ids.map((k,i)=>T(xs[i]-50*s,y-94*s,s,FR[k](i%2?'happy':pose))).join('');
const frAt=(id,pose,x,y,k)=>G.__a30noFr?'':T(x-50*k,y-94*k,k,FR[id](pose));
const CHEER=['elephant56','owl57','beaver58','meerkat59','platypus60'];

const BGS={
 /* ---------- 56 亞洲 ---------- */
 airport56:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.74:.7);let d=skyBG(W,H,'#8ED0F4','#DDF2FF');
  d+=sunAt(W*.86,H*.16,s)+clouds(W,H,s,561,5,.05,.32)+hills(W,gy-40*s,s,'#B8D8F0',30,562,.8);
  d+=R(-400,gy-46*s,W+800,46*s,'#C8CCD8')+SL(`M-400 ${n(gy-24*s)} H${n(W+400)}`,'#FFFFFF',3*s,` stroke-dasharray="${n(26*s)} ${n(20*s)}"`);
  d+=`<g${A('rd4dr',-8,40)}>${T(W*.2,H*.24,s*1.2,OBJ.plane())}</g>`+ship(W*(Pp?.62:.7),gy-120*s,s*1.6);
  // 大窗戶框（室內）
  d+=R(-400,gy,W+800,H-gy+10,'#E8E2F4')+R(-400,gy,W+800,10*s,'#C8BEE0');for(let x=-400;x<W+400;x+=W*(Pp?.34:.2))d+=R(x,0,12*s,gy+4,'#B8AEDC')+R(x+2*s,0,3*s,gy,'#FFFFFF',0,' opacity=".4"');
  d+=R(-400,0,W+800,14*s,'#B8AEDC');
  // 地板、椅子、行李
  for(let i=0;i<6;i++){const x=W*(Pp?-.1:.02)+i*70*s;if(x>W*.3)break;d+=T(x,gy+60*s,s*1.5,R(-20,-22,40,22,'#7EC6F0',8)+R(-22,-6,44,8,'#5AAEE0',4)+R(-2,2,4,10,'#9A90B8'))}
  d+=T(W*(Pp?.18:.34),H*(Pp?.9:.92),s*1.3,OBJ.suitcase())+T(W*(Pp?.02:.08),H*(Pp?.88:.9),s,OBJ.suitcase().replace(/#FF8A80/g,'#A99BE8').replace(/#E2635C/g,'#8A7AD0'));
  const pot=(x,y,k)=>T(x,y,k,R(-12,-18,24,18,'#E8A27A',4)+R(-14,-20,28,5,'#F2B890',2)+C(-6,-28,9,'#5DAA5A')+C(6,-30,10,'#6CBC62')+C(0,-38,9,'#4E9A50')+hi(-2,-40,3,1.6,.4));
  d+=pot(W*.02,H*.99,s*2.2)+pot(W*.98,H*.99,s*2.2)+T(W*(Pp?.2:.12),H*.08,s*1.4,R(-50,-6,100,40,'#5A4A8A',6)+[0,1,2].map(r=>[0,1,2,3,4,5].map(c=>C(-38+c*15,6+r*10,3,['#FFCB4D','#7EC6F0','#8ED27A','#FF9AB8'][(r+c)%4])).join('')).join('')+SL('M-30 -6 V-20 M30 -6 V-20','#B8AEDC',2));
  d+=critter(W*.48,gy+70*s,s*1.1,'bunny','#FFFFFF',{bag:'#FFCB4D',du:22})+critter(W*.62,gy+86*s,s,'bear','#D8A878',{bag:'#7EC6F0',dl:6,du:26});
  return d+birds(W*.4,H*.14,s,'#7A8AB8')},
 market56:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.66:.62);let d=skyBG(W,H,'#9ED8F6','#FFF0DC');
  d+=sunAt(W*.84,H*.12,s)+clouds(W,H,s,563,4,.04,.22);
  d+=hills(W,gy-30*s,s,'#C8E0C0',40,564,.9)+landRaw('th',W*(Pp?.16:.1),gy-6*s,s*1.6)+landRaw('in',W*(Pp?.86:.92),gy-4*s,s*1.3);
  d+=cobble(W,H,gy,s,'#F4DCB8','#E8C896');
  // 燈籠串（只在兩側上方）
  d+=SL(`M-400 ${n(H*.06)} Q${n(W*.14)} ${n(H*.18)} ${n(W*.3)} ${n(H*.04)}`,'#B8885A',1.6*s)+SL(`M${n(W*.7)} ${n(H*.04)} Q${n(W*.86)} ${n(H*.18)} ${n(W+400)} ${n(H*.06)}`,'#B8885A',1.6*s);
  [[-.06,.1,'#FF6A5A'],[.06,.14,'#FFB84A'],[.18,.12,'#FF6A5A'],[.76,.11,'#FFB84A'],[.88,.14,'#FF6A5A'],[1.0,.1,'#FFB84A']].forEach(([x,y,c])=>d+=lantern(W*x,H*y,s,c));
  d+=stall(W*(Pp?.12:.1),gy+40*s,s*1.1,'#FF8A80','#FFFFFF',['#FFC23E','#FF9A4A','#8ED27A'])+stall(W*(Pp?.86:.88),gy+36*s,s*1.05,'#4FC4AE','#FFFFFF',['#F2D49A','#E8A850','#FFF6E0']);
  d+=stall(W*(Pp?.5:.32),gy+6*s,s*.8,'#A99BE8','#FFFFFF',['#FFB8D0','#FFE08A','#B8E4FF'])+stall(W*(Pp?.7:.68),gy+4*s,s*.8,'#FFCB4D','#FFFFFF',['#E8503A','#6CC46A','#FFB84A']);
  for(let i=0;i<9;i++)d+=SL(`M${n(-300+i*(W+600)/8)} ${n(gy+4*s)} L${n(-500+i*(W+1000)/8)} ${n(H+10)}`,'#FFFFFF',1.4*s,' opacity=".25"');
  d+=stall(W*(Pp?-.06:-.02),H*.99,s*1.1,'#FFB84A','#FFFFFF',['#FF7A6A','#FFE08A','#8ED27A'])+stall(W*(Pp?1.06:1.02),H*.99,s*1.1,'#FF8A80','#FFF6E0',['#F2D49A','#FFB8D0','#B8E4FF'])+fgC(W,H,s);
  d+=critter(W*.36,gy+64*s,s,'cat','#F2C890',{bag:'#FF8A80',du:20})+critter(W*.58,gy+78*s,s*1.05,'bunny','#FFFFFF',{hat:'#FFCB4D',dl:5})+critter(W*.18,gy+92*s,s*.95,'bear','#C8A078',{dl:9,du:24});
  d+=flowersRow(W,H,H*.9,s,565,8);return d+butterfly(W*.26,gy-20*s,s,'#FF9AB8')+birds(W*.22,H*.24,s,'#8A7AA8')},
 bay56:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.52:.5);let d=skyBG(W,H,'#A8DCF4','#EAF6FA');
  d+=sunAt(W*.82,H*.14,s)+clouds(W,H,s,566,5,.04,.26)+water(W,wy,H+10,'#6CC8D0','#3AA8B8',s,567);
  const r=rng(568);[[.02,.9,1.3],[.14,.6,1],[.3,.4,.7],[.66,.45,.8],[.82,.7,1.1],[.96,.95,1.4],[-.1,.5,.9],[1.08,.6,.9]].forEach(([x,k,h],i)=>{const cx=W*x,w=70*s*k,hh=170*s*h*(Pp?.8:1);const c=['#7FB08A','#6EA67C','#86B892','#9CC4A0'][i%4];
   d+=P(`M${n(cx-w)} ${n(wy+6*s)} Q${n(cx-w*1.1)} ${n(wy-hh*.6)} ${n(cx-w*.4)} ${n(wy-hh)} Q${n(cx+w*.3)} ${n(wy-hh*1.05)} ${n(cx+w*.8)} ${n(wy-hh*.5)} Q${n(cx+w*1.1)} ${n(wy-hh*.2)} ${n(cx+w)} ${n(wy+6*s)}Z`,c)+P(`M${n(cx-w*.4)} ${n(wy-hh)} Q${n(cx-w*.2)} ${n(wy-hh*.4)} ${n(cx-w*.5)} ${n(wy)}`,'none',` stroke="${lt(c,.3)}" stroke-width="${n(4*s)}" opacity=".6"`)+E(cx,wy+8*s,w*1.1,5*s,'#4AA8B0',' opacity=".5"')+tree(cx-w*.3,wy-hh*.9,s*1.2,'#5DAA5A')});
  d+=`<g${A('rd4bob',0,6)}>${T(W*(Pp?.3:.24),wy+70*s,s*2.2,P('M-12 0 H12 L8 5 H-8Z','#B5651D')+P('M-2 0 V-16 L-12 -2Z','#E8543E')+P('M0 0 V-14 L9 -2Z','#F08A4B'))}</g>`+`<g${A('rd4bob',-2,7)}>${T(W*(Pp?.8:.76),wy+40*s,s*1.4,P('M-12 0 H12 L8 5 H-8Z','#B5651D')+P('M-2 0 V-16 L-12 -2Z','#FFCB4D')+P('M0 0 V-14 L9 -2Z','#FF9AB8'))}</g>`;
  d+=groundB(W,H,H*.86,'#F8E4B0','#EED08A',-16*s)+SL(`M-400 ${n(H*.86)} Q${n(W/2)} ${n(H*.86+16*s)} ${n(W+400)} ${n(H*.86)}`,'#FFFFFF',4*s,' opacity=".7"')+critter(W*(Pp?.12:.06),H*.94,s,'bear','#B9C0DA',{walk:false})+fgC(W,H,s,'#4E9A50');
  d+=fish(W*.5,H*.86,s*1.2,'#FFB84A')+fish(W*.16,H*.94,s,'#FF8A9A');return d+birds(W*.3,H*.2,s,'#6A7A98')+birds(W*.7,H*.28,s*.8,'#6A7A98')},
 taj56:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.62:.6);let d=skyBG(W,H,'#9ED8F8','#FFE8D8');
  d+=sunAt(W*.88,H*.14,s)+clouds(W,H,s,569,4,.04,.24)+hills(W,gy,s,'#C8E0B0',20,570,.8);
  d+=landRaw('in',W*(Pp?.5:.24),gy+10*s,s*(Pp?2:2.6))+groundB(W,H,gy+8*s,'#A8D890','#86C474');
  {const cx=W*(Pp?.5:.24);d+=P(`M${n(cx-10*s)} ${n(gy+10*s)} H${n(cx+10*s)} L${n(cx+70*s)} ${n(H+10)} H${n(cx-70*s)}Z`,'#86CCEC')+P(`M${n(cx-16*s)} ${n(gy+10*s)} H${n(cx-10*s)} L${n(cx-70*s)} ${n(H+10)} H${n(cx-84*s)}Z M${n(cx+10*s)} ${n(gy+10*s)} H${n(cx+16*s)} L${n(cx+84*s)} ${n(H+10)} H${n(cx+70*s)}Z`,'#F4EEE4')+hi(cx,gy+90*s,5*s,40*s,.35)}
  d+=fgC(W,H,s,'#5DAA5A',['#FF9A4A','#FFCB4D','#FFFFFF']);
  for(let i=0;i<5;i++){d+=tree(W*(Pp?.04:.06)+i*30*s,gy+16*s,s*1.8,'#4E9A50')}d+=palm(W*.94,gy+40*s,s*2)+palm(W*.82,gy+30*s,s*1.6);
  d+=flowersRow(W,H,H*.88,s,571,10,['#FF9A4A','#FFCB4D','#FFFFFF','#FF9AB8'])+critter(W*.62,gy+70*s,s,'bear','#B9C0DA',{hat:'#FF9A6A',du:24})+butterfly(W*.7,gy,s,'#FFCB4D',1)+butterfly(W*.4,gy+30*s,s,'#B8A4F4',3);
  return d+birds(W*.5,H*.18,s,'#8A7AA8')},
 /* ---------- 57 歐洲 ---------- */
 train57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.66:.62);let d=skyBG(W,H,'#A8D8F6','#E8F4FF');
  d+=sunAt(W*.12,H*.14,s)+clouds(W,H,s,571,5,.04,.26)+hills(W,gy-50*s,s,'#B8D4E8',40,572,.8)+hills(W,gy-14*s,s,'#A8D890',30,573);
  [[.78,60,'#FFE4C8','#E8846A'],[.86,74,'#FFF4DE','#5E7AA8'],[.94,56,'#FFD8E0','#C8604A'],[1.02,66,'#E4F0FF','#7A6AB8']].forEach(([x,h,c,r])=>d+=house(W*x,gy-6*s,s*.8,36,h,c,r));
  d+=landRaw('gb',W*.88,gy-10*s,s*.9)+groundB(W,H,gy,'#9CD88A','#78BC66');
  const ty=gy+60*s;d+=R(-400,ty+14*s,W+800,6*s,'#A8885E')+(()=>{let t='';for(let x=-400;x<W+400;x+=18*s)t+=R(x,ty+12*s,6*s,12*s,'#8A6A4A',1);return t})()+R(-400,ty+10*s,W+800,3*s,'#B8B8C8');
  const car=(x,c,eng)=>T(x,ty+10*s,s,R(-46,-44,92,40,c,10)+R(-46,-12,92,6,dk(c,.15))+[-30,-6,18].map(xx=>R(xx,-36,18,16,'#E4F8FF',3)).join('')+C(-28,0,8,'#5A4A6A')+C(28,0,8,'#5A4A6A')+C(-28,0,3,'#C8C0D8')+C(28,0,3,'#C8C0D8')+(eng?P('M46 -44 Q64 -40 64 -8 H46Z',c)+C(58,-24,4,'#FFE08A')+R(-30,-58,12,14,dk(c,.2),3):'')+hi(-36,-40,10,2,.4));
  d+=`<g${A('a30xwk',0,30)}>${car(W*(Pp?.1:.22),'#4FC4AE',1)+car(W*(Pp?.1:.22)-100*s,'#FF8A80')+car(W*(Pp?.1:.22)-200*s,'#A99BE8')}</g>`;
  d+=`<g${A('rd4up',-2,9)}>${C(W*(Pp?.1:.22)-26*s,ty-60*s,8*s,'#FFFFFF',' opacity=".8"')}</g>`;
  for(let x=-400;x<W+400;x+=30*s)d+=R(x,ty+26*s,4*s,22*s,'#F4E8D8',1.6*s);d+=R(-400,ty+30*s,W+800,4*s,'#F4E8D8')+R(-400,ty+40*s,W+800,4*s,'#F4E8D8');
  d+=flowersRow(W,H,H*.92,s,574,10)+fgC(W,H,s)+butterfly(W*.6,gy+10*s,s,'#FFCB4D');return d+birds(W*.5,H*.2,s,'#7A8AB8')},
 square57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.64:.62);let d=skyBG(W,H,'#A8D8F6','#EEF6FF');
  d+=clouds(W,H,s,575,5,.03,.22);
  const hs=[['#FFE4C8','#E8846A',70],['#FFF4DE','#5E7AA8',90],['#FFD8E0','#C8604A',76],['#E4F0FF','#7A6AB8',96],['#E8F8E0','#4FA87A',80],['#FFF0C8','#E8A04A',88]];
  for(let i=0;i<12;i++){const x=-300+i*(W+600)/11;if(x>W*.28&&x<W*.6)continue;const [c,r,h]=hs[i%6];d+=house(x,gy+6*s,s*1.1,48,h,c,r)}
  // 大鐘塔（右邊；鐘面是真的時間樣子：指針十點十分）
  const tx=W*(Pp?.84:.74);d+=T(tx,gy+6*s,s*1.4,R(-20,-150,40,150,'#E8C890',2)+[40,70,100].map(y=>R(-20,-y,40,3,'#D4AE74')).join('')+R(-24,-170,48,24,'#F2D4A0',3)+C(0,-158,16,'#FFFDF4')+C(0,-158,16,'none',' stroke="#C89A50" stroke-width="2"')+SL('M0 -158 L-7 -163 M0 -158 L9 -165','#5A4A6A',2.2)+C(0,-158,2,'#5A4A6A')+P('M-26 -170 L0 -214 L26 -170Z','#5E7AA8')+C(0,-216,3,'#FFCB4D')+R(-8,-30,16,30,'#B8885A',8)+hi(-14,-120,2,40,.3));
  d+=cobble(W,H,gy+6*s,s,'#E8DCCB','#D8C8B0');
  // 噴水池
  const fx=W*(Pp?.24:.2);d+=T(fx,gy+60*s,s*1.2,E(0,0,46,12,'#B8C8D8')+E(0,-3,40,9,'#7EC6F0')+R(-5,-40,10,38,'#D8E0EA',3)+E(0,-40,16,5,'#B8C8D8')+`<g${A('rd4tw',0,2)}>${SL('M0 -44 Q-12 -60 -22 -40 M0 -44 Q12 -60 22 -40 M0 -44 V-62','#BFEAF8',3)}</g>`);
  d+=bunting(-400,H*.1,W*.3,H*.06,40*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'])+bunting(W*.66,H*.06,W+400,H*.1,40*s,s,['#A99BE8','#FFCB4D','#FF8A80','#7EC6F0']);
  const cafe=(x,y,k,c)=>T(x,y,k,umbrella(0,0,1,c,'#FFFFFF')+E(0,-20,20,4,'#FFFFFF')+R(-2,-20,4,20,'#B8AEDC')+R(-26,-16,8,16,'#C8925A',2)+R(18,-16,8,16,'#C8925A',2));
  d+=cafe(W*(Pp?.04:.04),H*.94,s*1.4,'#FF8A80')+cafe(W*(Pp?.96:.96),H*.96,s*1.4,'#7EC6F0')+fgC(W,H,s,'#5DAA5A',['#FF6A5A','#FFCB4D','#FF9AB8']);
  d+=critter(W*.4,gy+80*s,s,'cat','#C8C0D8',{du:22})+critter(W*.56,gy+96*s,s,'bunny','#F4E0C8',{bag:'#A99BE8',dl:7})+[[.3,.9],[.36,.94],[.62,.88]].map(([x,y])=>T(W*x,H*y,s*.9,E(0,-5,6,4.4,'#B8B8C8')+C(5,-9,3.4,'#C8C8D8')+P('M8 -9 l3 1 l-3 1z','#FFB84A')+C(6,-10,.8,'#2A1E36'))).join('');
  return d+birds(W*.4,H*.16,s,'#7A8AB8')},
 gears57:(W,H)=>{const {Pp,s}=sc(W,H);let d=skyBG(W,H,'#F4E4CC','#E8CCA4');
  // 木頭牆和橫樑
  for(let x=-400;x<W+400;x+=60*s)d+=R(x,0,58*s,H,(x/60|0)%2?'#EAD4B0':'#E4CCA4');d+=R(-400,H*.18,W+800,14*s,'#C8925A')+R(-400,H*.78,W+800,14*s,'#C8925A');
  // 背面的大鐘（從裡面看，是透光的圓窗）
  const cx=W*.5,cy=H*(Pp?.24:.3),cr=Math.min(W,H)*(Pp?.22:.2);d+=C(cx,cy,cr+10*s,'#C8925A')+C(cx,cy,cr,'#FFF6E0',' opacity=".95"')+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*30*D2R;return C(cx+cr*.84*Math.cos(a),cy+cr*.84*Math.sin(a),(i%3?3:5)*s,'#E8C27A')}).join('')+C(cx,cy,cr*.5,'#FFE8A0',' opacity=".4"');
  d+=gearSh(W*(Pp?.12:.14),H*(Pp?.6:.56),90*s,'#F2B840',14,40)+gearSh(W*(Pp?.4:.32),H*(Pp?.8:.86),56*s,'#E8A848',10,-26)+gearSh(W*(Pp?.86:.86),H*(Pp?.62:.58),80*s,'#D8B060',12,-36)+gearSh(W*(Pp?.66:.7),H*(Pp?.88:.92),48*s,'#F2C46A',9,22);
  d+=R(W*.5-3*s,0,6*s,H*.12,'#A8743E')+`<g${A('rd4sw',0,4)}>${T(W*(Pp?.9:.96),H*.2,s,R(-1,0,2,80,'#A8743E')+C(0,86,12,'#F2B840')+hi(-4,82,3,2,.5))}</g>`;
  d+=`<g${A('rd4tw',0,4)}>${[[.3,.2],[.7,.16],[.56,.5],[.2,.36]].map(([x,y])=>C(W*x,H*y,3*s,'#FFFFFF',' opacity=".7"')).join('')}</g>`;
  return d+frAt('owl57','wave',W*(Pp?.2:.12),H*(Pp?.96:.96),s*1.5)},
 castle57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.7:.68);let d=skyBG(W,H,'#9ED4F6','#E8F4FF');
  d+=sunAt(W*.14,H*.14,s)+clouds(W,H,s,577,5,.04,.3)+hills(W,gy-60*s,s,'#B8C8E8',70,578,.7);
  d+=P(`M${n(W*.5)} ${n(gy)} Q${n(W*.74)} ${n(gy-170*s)} ${n(W+400)} ${n(gy-120*s)} V${n(gy)}Z`,'#7CC070')+landRaw('de',W*(Pp?.8:.82),gy-104*s,s*2.6);
  d+=groundB(W,H,gy,'#9CD88A','#78BC66',20*s);d+=SL(`M${n(W*.62)} ${n(H+10)} Q${n(W*.6)} ${n(gy+20*s)} ${n(W*.8)} ${n(gy-60*s)}`,'#F2E2C0',14*s);
  for(let i=0;i<7;i++)d+=tree(W*(Pp?-.04:0)+i*34*s,gy+6*s+(i%2)*8*s,s*2.2,i%2?'#4E9A50':'#5DAA5A');
  d+=flowersRow(W,H,H*.9,s,579,12)+fgC(W,H,s)+critter(W*.42,gy+56*s,s,'bunny','#FFFFFF',{du:20})+butterfly(W*.5,gy-10*s,s,'#FF9AB8',2)+butterfly(W*.3,gy+40*s,s,'#7EC6F0',4);return d+birds(W*.4,H*.18,s,'#7A8AB8')},
 /* ---------- 58 美洲 ---------- */
 maple58:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.66:.64);let d=skyBG(W,H,'#A8D8F6','#FFF0E0');
  d+=sunAt(W*.86,H*.14,s)+clouds(W,H,s,581,4,.04,.24)+P(`M-400 ${n(gy-40*s)} L${n(W*.1)} ${n(gy-160*s)} L${n(W*.26)} ${n(gy-60*s)} L${n(W*.4)} ${n(gy-140*s)} L${n(W*.6)} ${n(gy-40*s)} L${n(W*.8)} ${n(gy-150*s)} L${n(W+400)} ${n(gy-40*s)} V${n(gy)} H-400Z`,'#A8B8D8',' opacity=".8"');
  d+=water(W,gy-24*s,gy+10*s,'#8ED0F0','#6CB8E0',s,582)+groundB(W,H,gy+6*s,'#9CC870','#7AB058');
  const r=rng(583);for(let i=0;i<26;i++){const x=-300+r()*(W+600);if(x>W*.28&&x<W*.72&&i%3)continue;d+=tree(x,gy+10*s+r()*24*s,s*(3.4+r()*1.4),['#E8503A','#F08A3A','#FFB84A','#D8402E'][i%4])}for(let i=0;i<8;i++){const x=-300+r()*(W+600);if(x>W*.26&&x<W*.74)continue;d+=tree(x,gy+80*s+r()*60*s,s*(4.4+r()),['#E8503A','#F08A3A','#FFB84A'][i%3])}
  d+=ship(W*(Pp?.5:.56),H*(Pp?.3:.22),s*1.6,{beam:1});
  for(let i=0;i<6;i++)d+=`<g${A('rd4fall',-i*2,10+i)}>${T(W*(.1+i*.16),H*.2,s*.0035,P(MAPLE,['#E8503A','#F08A3A','#FFB84A'][i%3]))}</g>`;
  d+=fgC(W,H,s,'#C8602E',['#FFCB4D','#FFFFFF','#FF9A4A']);
  return d+critter(W*.38,gy+70*s,s,'bear','#B57A48',{du:24})+birds(W*.3,H*.16,s,'#7A8AB8')},
 falls58:(W,H)=>{const {Pp,s}=sc(W,H);const ty=H*(Pp?.3:.3),by=H*(Pp?.66:.66);let d=skyBG(W,H,'#9ED4F6','#E8F6FF');
  d+=clouds(W,H,s,584,5,.02,.18)+R(-400,ty-30*s,W+800,30*s,'#5DAA5A')+P(`M-400 ${n(ty-30*s)} Q${n(W*.5)} ${n(ty-50*s)} ${n(W+400)} ${n(ty-30*s)} V${n(ty-20*s)} H-400Z`,'#4E9A50');
  for(let i=0;i<10;i++)d+=tree(-300+i*(W+600)/9,ty-26*s,s*1.8,['#E8503A','#5DAA5A','#F08A3A','#4E9A50'][i%4]);
  const g=uid('fa');d+=`<defs>${lg(g,[[0,'#BFEAFA'],[1,'#7FCBF0']])}</defs>`+P(`M-400 ${n(ty)} H${n(W+400)} V${n(by)} H-400Z`,`url(#${g})`);
  const r=rng(585);for(let i=0;i<30;i++){const x=-380+i*(W+760)/29;d+=`<g${A('rd4tw',-r()*3,2+r()*2)}>${SL(`M${n(x)} ${n(ty+4*s)} Q${n(x+4*s)} ${n((ty+by)/2)} ${n(x+8*s)} ${n(by-6*s)}`,'#FFFFFF',(3+r()*3)*s,' opacity=".7"')}</g>`}
  d+=water(W,by-10*s,H+10,'#7FCBF0','#5AB0E0',s,586);for(let i=0;i<16;i++){const x=-340+i*(W+680)/15;d+=`<g${A('rd4dr',-i*3,16)}>${E(x,by-4*s,(60+r()*30)*s,(26+r()*12)*s,'#FFFFFF',' opacity=".55"')+E(x+30*s,by+8*s,(40+r()*20)*s,(18+r()*8)*s,'#FFFFFF',' opacity=".5"')}</g>`}
  d+=`<g opacity=".5">${['#FF8A8A','#FFD27A','#8ED8A0','#8EC8F8','#B8A4F4'].map((c,i)=>`<path d="M${n(W*.1)} ${n(by)} A${n(W*.4-i*6*s)} ${n(H*.38-i*6*s)} 0 0 1 ${n(W*.9)} ${n(by)}" stroke="${c}" stroke-width="${n(6*s)}" fill="none" transform="translate(${n(0)} ${n(i*0)})"/>`).join('')}</g>`;
  // 觀景台和欄杆（站在欄杆裡面）
  d+=R(-400,H*.84,W+800,H*.2,'#D8C8B0')+railing(W,H*(Pp?.8:.78),s*1.1);
  d+=frAt('beaver58','wave',W*(Pp?.2:.12),H*.97,s*1.3);return d+birds(W*.6,H*.12,s,'#7A8AB8')},
 market58:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.64:.62);let d=skyBG(W,H,'#9ED8F8','#FFEED8');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,587,4,.04,.22)+hills(W,gy-20*s,s,'#C8E0A8',30,588)+landRaw('mx',W*(Pp?.2:.14),gy,s*1.8);
  d+=cobble(W,H,gy,s,'#F8E0B8','#EECB98')+bunting(-400,H*.08,W*.32,H*.05,36*s,s,['#FF6A8A','#FFCB4D','#4FC4AE','#A99BE8','#FF9A4A'])+bunting(W*.68,H*.05,W+400,H*.08,36*s,s,['#4FC4AE','#FF6A8A','#FFCB4D','#FF9A4A','#A99BE8']);
  d+=stall(W*(Pp?.12:.1),gy+50*s,s*1.1,'#FF6A8A','#FFE08A',['#FFE08A','#6CC46A','#FF9A4A'])+stall(W*(Pp?.88:.86),gy+44*s,s*1.05,'#4FC4AE','#FFF6E0',['#6CC46A','#3E8A3A','#FFCB4D']);
  d+=T(W*.94,gy+4*s,s*1.4,R(-3,-30,6,30,'#5DAA5A',3)+R(-12,-22,6,14,'#5DAA5A',3)+R(6,-26,6,14,'#5DAA5A',3)+C(0,-31,3,'#FF8AA8'))+palm(W*.72,gy+6*s,s*2.2)+palm(W*.3,gy+4*s,s*1.8);
  d+=critter(W*.4,gy+80*s,s,'cat','#F2B870',{hat:'#FF6A8A',du:20})+critter(W*.6,gy+60*s,s*.9,'bear','#A8744E',{bag:'#4FC4AE',dl:8});
  return d+flowersRow(W,H,H*.92,s,589,8,['#FF6A8A','#FFCB4D','#FF9A4A'])+fgC(W,H,s,'#5DAA5A',['#FF6A8A','#FFCB4D','#FF9A4A'])+butterfly(W*.5,gy-30*s,s,'#FF9A4A')+birds(W*.5,H*.2,s,'#7A8AB8')},
 rain58:(W,H)=>{const {Pp,s}=sc(W,H);let d=skyBG(W,H,'#B8E4F4','#E4F6EA');const r=rng(590);
  d+=clouds(W,H,s,591,4,.02,.16,.8);for(let i=0;i<22;i++){const x=-400+r()*(W+800),y=H*(.3+r()*.25);d+=C(x,y,(30+r()*30)*s,['#5DAA5A','#4E9A50','#6CBC62','#3E8A44'][i%4])}
  d+=P(`M-400 ${n(H*.62)} Q${n(W*.3)} ${n(H*.5)} ${n(W*.5)} ${n(H*.56)} Q${n(W*.8)} ${n(H*.64)} ${n(W+400)} ${n(H*.52)} V${n(H+10)} H-400Z`,'#5DAA5A');
  d+=P(`M-400 ${n(H*.8)} Q${n(W*.2)} ${n(H*.64)} ${n(W*.5)} ${n(H*.66)} Q${n(W*.8)} ${n(H*.7)} ${n(W+400)} ${n(H*.6)} V${n(H*.7)} Q${n(W*.8)} ${n(H*.84)} ${n(W*.5)} ${n(H*.82)} Q${n(W*.2)} ${n(H*.82)} -400 ${n(H*.98)}Z`,'#7CC6E8')+SL(`M${n(W*.1)} ${n(H*.76)} Q${n(W*.4)} ${n(H*.7)} ${n(W*.6)} ${n(H*.74)}`,'#BFEAF8',2*s);
  for(let i=0;i<10;i++){const x=-300+r()*(W+600);if(x>W*.3&&x<W*.7)continue;d+=T(x,H*.98,s*1.6,R(-2,-40,4,40,'#8A5E3A',2)+C(0,-46,14,'#3E9A4A')+C(-10,-38,10,'#4EAA56')+C(10,-38,10,'#2E8A40'))}
  for(let i=0;i<5;i++)d+=SL(`M${n(W*(.05+i*.22))} 0 Q${n(W*(.07+i*.22))} ${n(H*.2)} ${n(W*(.04+i*.22))} ${n(H*.34)}`,'#4E9A50',3*s);
  d+=`<g${A('rd4bob',0,7)}>${T(W*.68,H*.74,s*1.6,P('M-14 0 H14 L10 5 H-10Z','#B5651D')+SL('M0 0 V-14','#8A5E3A',1.4)+P('M1 -13 Q10 -7 12 -2 H1Z','#FFE08A'))}</g>`;
  for(let i=0;i<8;i++){const x=-300+i*(W+600)/7;if(x>W*.3&&x<W*.7)continue;d+=T(x,H+4*s,s*2.4,P('M0 0 Q-30 -20 -22 -50 Q-4 -30 0 0Z','#2E8A40')+P('M0 0 Q30 -24 26 -54 Q6 -30 0 0Z','#3E9A4A')+P('M0 0 Q-6 -40 6 -62 Q10 -30 0 0Z','#4EAA56'))}
  d+=fgC(W,H,s,'#3E9A4A',['#FF6A8A','#FFCB4D','#FF9A4A']);
  return d+butterfly(W*.3,H*.5,s*1.4,'#5AB4F0')+butterfly(W*.74,H*.4,s*1.2,'#FFCB4D',3)+birds(W*.4,H*.14,s,'#E8543E')},
 /* ---------- 59 非洲 ---------- */
 boat59:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.58:.56);let d=skyBG(W,H,'#A8DCF8','#FFEAD0');
  d+=sunAt(W*.84,H*.14,s)+clouds(W,H,s,592,3,.04,.2)+dune(W,wy-10*s,s,'#F2D08A',40,593)+landRaw('eg',W*(Pp?.86:.9),wy,s*1.2).replace(/#F2D08A/g,'#F2D08A');
  d+=water(W,wy-6*s,H+10,'#6CC4E8','#3AA4D8',s,594);
  for(let i=0;i<5;i++)d+=palm(W*(Pp?-.04:0)+i*30*s,wy+(i%2)*6*s,s*(2+i%2*.4))+palm(W*.98-i*26*s,wy,s*1.8);
  d+=`<g${A('rd4bob',0,6)}>${T(W*(Pp?.3:.26),wy+90*s,s*3,P('M-14 0 H14 L10 6 H-10Z','#E8834A')+R(-1,-22,2,22,'#A8743E')+P('M1 -21 L14 -2 H1Z','#FFFFFF')+P('M-1 -18 L-12 -2 H-1Z','#FFE4A0'))}</g>`;
  d+=groundB(W,H,H*.86,'#E8D49A','#D4BC78',-16*s)+[.2,.4,.6,.8].map(x=>tuft(W*x,H*.92,s*1.6,'#8AB850')).join('');
  d+=fgC(W,H,s,'#6AA84E',['#FFCB4D','#FFFFFF','#FF9AB8']);
  d+=fish(W*.55,H*.8,s*1.2,'#FFB84A')+T(W*.6,wy+20*s,s*1.4,E(0,0,14,4,'#6A8A7A')+C(-10,-2,3,'#6A8A7A')+C(-11,-3,.8,'#FFFFFF'));return d+birds(W*.4,H*.16,s,'#7A8AB8')+birds(W*.6,H*.26,s*.8,'#7A8AB8')},
 savanna59:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.62:.58);let d=skyBG(W,H,'#9ED4F6','#FFEBC0');
  d+=sunAt(W*.86,H*.14,s)+clouds(W,H,s,595,4,.04,.22)+P(`M${n(W*.02)} ${n(gy)} L${n(W*.2)} ${n(gy-120*s)} Q${n(W*.24)} ${n(gy-128*s)} ${n(W*.28)} ${n(gy-118*s)} L${n(W*.46)} ${n(gy)}Z`,'#B8C0E0',' opacity=".8"')+P(`M${n(W*.18)} ${n(gy-104*s)} L${n(W*.2)} ${n(gy-120*s)} Q${n(W*.24)} ${n(gy-128*s)} ${n(W*.28)} ${n(gy-118*s)} L${n(W*.3)} ${n(gy-104*s)} Q${n(W*.24)} ${n(gy-96*s)} ${n(W*.18)} ${n(gy-104*s)}Z`,'#FFFFFF');
  d+=groundB(W,H,gy,'#E8D07A','#D4B85A');for(let i=0;i<14;i++)d+=`<g${A('a30xwk',-i*.6,30)}>${wildebeest(W*(.3+i*.05),gy+8*s+(i%2)*4*s,s*1.1)}</g>`;
  d+=acacia(W*(Pp?.86:.78),gy+20*s,s*2)+acacia(W*.06,gy+10*s,s*1.4)+giraffe(W*.6,gy+30*s,s*1.4)+zebra(W*.5,gy+40*s,s*1.4)+zebra(W*.54,gy+44*s,s*1.2);
  for(let i=0;i<16;i++)d+=tuft(-300+i*(W+600)/15,H*(.86+(i%3)*.04),s*1.6,'#C8A84A');
  d+=fgC(W,H,s,'#A8A84A',['#FFCB4D','#FFFFFF','#FF9A4A']);
  d+=jeep(W*(Pp?.24:.16),H*(Pp?.86:.84),s*1.3)+frAt('meerkat59','stand',W*(Pp?.4:.34),H*(Pp?.8:.8),s*1.1);return d+birds(W*.5,H*.2,s,'#8A6A5A')},
 desert59:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.62:.6);let d=skyBG(W,H,'#A8D8F4','#FFE4C0');
  d+=sunAt(W*.84,H*.12,s)+clouds(W,H,s,596,3,.04,.18)+dune(W,gy-40*s,s,'#F4C88A',60,597)+dune(W,gy,s,'#F2B878',40,598);
  d+=groundB(W,H,gy+10*s,'#F2C27A','#E8A85E');
  const tent=(x,y,sc2,c1,c2)=>T(x,y,sc2,R(-36,-50,4,50,'#A8743E')+R(32,-50,4,50,'#A8743E')+P('M-44 -50 Q0 -74 44 -50 L36 -40 Q0 -58 -36 -40Z',c1)+[0,1,2,3].map(i=>P(`M${-36+i*18} -40 l9 8 l9 -8z`,c2)).join('')+R(-38,-20,76,20,'#C8925A',3)+[-24,-4,16].map(x2=>T(x2,-22,.5,FOOD.ma().replace(/<ellipse cx="50" cy="88"[^>]*\/>/,''))).join(''));
  d+=tent(W*(Pp?.14:.12),gy+60*s,s*1.2,'#4FC4AE','#FFCB4D')+tent(W*(Pp?.86:.88),gy+56*s,s*1.1,'#FF8A80','#FFFFFF');
  d+=palm(W*.3,gy+14*s,s*2)+palm(W*.36,gy+20*s,s*1.6)+E(W*.33,gy+26*s,40*s,8*s,'#7EC6F0');
  d+=`<g${A('a30xwk',0,34)}>${T(W*.62,gy+40*s,s*1.6,E(0,0,8,4.6,'#C88A4E')+E(-3,-4,3,3,'#C88A4E')+E(3,-4,3,3,'#C88A4E')+SL('M7 -2 Q12 -10 14 -10','#C88A4E',3)+R(-6,3,1.6,7,'#B87A3E')+R(4,3,1.6,7,'#B87A3E'))}</g>`;
  d+=T(W*.02,H*.99,s*2.2,R(-14,-24,28,24,'#E07A3E',10)+R(-10,-28,20,6,'#C8602E',3)+SL('M-8 -12 h16','#FFE0A0',1.6))+T(W*.98,H*.99,s*2,R(-14,-24,28,24,'#4FC4AE',10)+R(-10,-28,20,6,'#3AA894',3)+SL('M-8 -12 h16','#FFFFFF',1.6));
  d+=`<g${A('a30xwk',-6,40)}>${[0,1,2].map(i=>T(W*(.66+i*.07),gy-30*s,s*1.1,E(0,0,8,4.6,'#C88A4E')+E(-3,-4,3,3,'#C88A4E')+E(3,-4,3,3,'#C88A4E')+SL('M7 -2 Q12 -10 14 -10','#C88A4E',3)+R(-6,3,1.6,7,'#B87A3E')+R(4,3,1.6,7,'#B87A3E'))).join('')}</g>`;
  return d+critter(W*.5,gy+90*s,s,'cat','#F2E0C0',{hat:'#4FC4AE',du:22})+birds(W*.5,H*.18,s,'#8A6A5A')},
 /* ---------- 60 大洋洲 ---------- */
 ship60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.56:.54);let d=skyBG(W,H,'#7FCCF4','#E8F8FF');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,601,4,.03,.22)+water(W,wy,H*.74,'#4EC0E8','#2EA0D8',s,602);
  d+=groundB(W,H,H*.72,'#FFE8B0','#F8D894',10*s)+ship(W*(Pp?.5:.56),H*(Pp?.34:.24),s*2.4,{beam:1});
  d+=palm(W*.08,H*.8,s*2.4)+palm(W*.16,H*.78,s*2)+palm(W*.94,H*.8,s*2.2)+crab(W*.3,H*.92,s*1.2)+umbrella(W*.8,H*.9,s*1.2,'#FF8A80','#FFFFFF');
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF']);
  return d+birds(W*.3,H*.14,s,'#7A8AB8')},
 beach60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.5:.48);let d=skyBG(W,H,'#7FCCF4','#E8F8FF');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,603,4,.03,.22);
  d+=P(`M${n(W*.66)} ${n(wy)} Q${n(W*.8)} ${n(wy-50*s)} ${n(W+400)} ${n(wy-30*s)} V${n(wy)}Z`,'#8ED27A')+[.74,.82,.9,.98].map((x,i)=>sheep(W*x,wy-14*s-(i%2)*8*s,s*1.4)).join('');
  d+=water(W,wy,H*.7,'#4EC0E8','#2EA0D8',s,604)+landRaw('au',W*(Pp?.18:.14),wy+12*s,s*2);
  d+=groundB(W,H,H*.68,'#FFE8B0','#F8D894',10*s)+SL(`M-400 ${n(H*.68)} Q${n(W/2)} ${n(H*.68-14*s)} ${n(W+400)} ${n(H*.68)}`,'#FFFFFF',4*s,' opacity=".7"');
  d+=palm(W*.04,H*.8,s*2.4)+umbrella(W*(Pp?.2:.24),H*.86,s*1.4,'#4FC4AE','#FFFFFF')+sandcastle(W*(Pp?.4:.4),H*.92,s*1.2)+crab(W*.58,H*.94,s*1.2)+kiwiBird(W*(Pp?.66:.64),H*.84,s*1.4);
  d+=T(W*(Pp?.12:.3),H*.97,s*1.6,P('M-30 0 L-22 -18 H30 L22 0Z','#FF9AB8')+SL('M-26 -6 H26 M-24 -12 H28','#FFFFFF',2.4))+T(W*(Pp?.86:.52),H*.84,s*1.6,C(0,-9,9,'#FFFFFF')+P('M0 -18 A9 9 0 0 1 9 -9 H0Z','#FF6A5A')+P('M0 0 A9 9 0 0 1 -9 -9 H0Z','#4FC4AE')+hi(-3,-13,2.4,1.4,.6))+[[.36,.88,'#FFB8A0'],[.62,.96,'#FFE0C8'],[.46,.98,'#FFCB4D']].map(([x,y,c])=>T(W*x,H*y,s*1.4,P(star5(0,-6,7),c))).join('');
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF']);
  d+=`<g${A('rd4tw',0,3)}>${[[.3,.78],[.5,.8],[.7,.76]].map(([x,y])=>P(star5(W*x,H*y,4*s),'#FFFFFF')).join('')}</g>`;return d+birds(W*.4,H*.16,s,'#7A8AB8')},
 party60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.46:.44);let d=skyBG(W,H,'#8ED4F6','#FFF0E0');
  d+=sunAt(W*.88,H*.1,s)+water(W,wy,H*.62,'#5EC8EC','#3AA8DA',s,605)+groundB(W,H,H*.6,'#FFE8B0','#F8D894',8*s);
  d+=bunting(-400,H*.04,W*.5,H*.12,50*s,s*2.2,null,['tw','vn','th','in','jp','gb','de','es','fr','it'])+bunting(W*.5,H*.12,W+400,H*.04,50*s,s*2.2,null,['ca','mx','br','us','ke','ma','eg','au','nz','tw']);
  {const ax=W*(Pp?.5:.74),ay=H*.62,aw=110*s;d+=T(ax,ay,1,P(`M${n(-aw)} 0 V${n(-aw*.9)} Q0 ${n(-aw*1.7)} ${n(aw)} ${n(-aw*.9)} V0 H${n(aw-16*s)} V${n(-aw*.86)} Q0 ${n(-aw*1.5)} ${n(-aw+16*s)} ${n(-aw*.86)} V0Z`,'#A99BE8')+[0,1,2,3,4,5,6,7,8].map(i=>{const t=i/8,a=Math.PI*(1-t);return C(Math.cos(a)*aw*.92,-aw*.88-Math.sin(a)*aw*.5,7*s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'][i%4])}).join(''))}
  const bal=(x,y,c,dl)=>`<g${A('rd4bob',dl,5)}>${T(x,y,s,SL('M0 14 Q-3 30 2 44','#B8A8D8',1.2)+E(0,0,11,14,c)+hi(-4,-5,3,4.4,.5)+P('M-2 14 h4 l-2 3z',c))}</g>`;
  d+=bal(W*.06,H*.4,'#FF8A80',0)+bal(W*.12,H*.34,'#FFCB4D',-1)+bal(W*.9,H*.38,'#7EC6F0',-2)+bal(W*.96,H*.32,'#A99BE8',-3);
  d+=T(W*(Pp?.14:.12),H*.9,s*2,R(-40,-28,80,8,'#FFFFFF',3)+R(-36,-20,4,20,'#C8B8E0')+R(32,-20,4,20,'#C8B8E0')+T(-18,-50,.36,FOOD.au())+T(14,-50,.36,FOOD.nz()));
  d+=palm(W*.98,H*.74,s*2.2)+umbrella(W*.82,H*.88,s*1.2,'#FFCB4D','#FF8A80')+crab(W*.5,H*.95,s);
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF'])+bal(W*.28,H*.52,'#FF9AB8',-1.5)+bal(W*.72,H*.5,'#8ED27A',-2.5);
  return d+starsTw(W,H,s,606,8,.3)},
 fin60:(W,H)=>{const {Pp,s}=sc(W,H);let d=BGS.party60(W,H);const y=H*(Pp?.8:.86),k=s*(Pp?.9:1.1);const xs=Pp?[.14,.32,.5,.68,.86].map(x=>W*x):[.1,.24,.38,.52,.66].map(x=>W*x);
  d+=starsTw(W,H,s,607,16,.5)+friendsRow(xs,y,k*1.1,CHEER,'wave');return d}
};

/* ---- f_scenes2：第二輪加料（家長要求豐富度）：10 張場景重畫，前中後景、會動的小生命、地面紋理、陰影、多一層遠景 ---- */
// ---- 小幫手 ----
const seaTex=(W,y0,y1,s,seed)=>{const r=rng(seed);let d='';for(let i=0;i<22;i++){const x=-380+r()*(W+760),y=y0+8*s+r()*(y1-y0-10*s),w=(10+r()*26)*s;d+=SL(`M${n(x)} ${n(y)} h${n(w)}`,'#FFFFFF',1.4*s,` opacity="${(.25+r()*.3).toFixed(2)}"`)}
 for(let i=0;i<8;i++){const x=-300+r()*(W+600),y=y0+r()*(y1-y0);d+=`<g${A('rd4tw',-r()*3,2+r()*2)}>${P(star5(x,y,2.6*s),'#FFFFFF',' opacity=".8"')}</g>`}return d};
const foam=(W,y,s,dl=0)=>{let p=`M-400 ${n(y)}`;for(let x=-400;x<W+400;x+=30*s)p+=` q${n(7.5*s)} ${n(-5*s)} ${n(15*s)} 0 q${n(7.5*s)} ${n(5*s)} ${n(15*s)} 0`;return `<g${A('a30xswim',dl,7)}>${SL(p,'#FFFFFF',3*s,' opacity=".85"')}</g>`};
const sandTex=(W,H,y0,s,seed)=>{const r=rng(seed);let d='';for(let i=0;i<40;i++){const x=-380+r()*(W+760),y=y0+6*s+r()*(H-y0);d+=C(x,y,(.8+r()*1.4)*s,i%3?'#D8B070':'#FFFFFF',' opacity=".45"')}
 for(let i=0;i<8;i++){const x=-300+r()*(W+600),y=y0+14*s+r()*(H-y0-20*s);d+=SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-3*s)} ${n(16*s)} 0`,'#D8B070',1.2*s,' opacity=".5"')}return d};
const grassTex=(W,H,y0,s,seed,c='#5DA855')=>{const r=rng(seed);let d='';for(let i=0;i<46;i++){const x=-380+r()*(W+760),y=y0+8*s+r()*(H-y0);d+=SL(`M${n(x)} ${n(y)} l${n(-2*s)} ${n(-5*s)} M${n(x)} ${n(y)} l${n(2*s)} ${n(-6*s)}`,c,1.2*s,' opacity=".45"')}return d};
const rowBoat=(x,y,s,o={})=>`<g${A('a30xswim',o.dl||0,o.du||9)}>${T(x,y,s,shd(0,6,26,3,.18)+P('M-24 0 H24 Q20 9 0 10 Q-20 9 -24 0Z',o.bc||'#C8834A')+R(-24,-2,48,3,lt(o.bc||'#C8834A',.2),1.4)+
 E(0,-8,7,7,o.c||'#C8A07A')+C(0,-17,6.4,o.c||'#C8A07A')+C(-4,-22,2.4,o.c||'#C8A07A')+C(4,-22,2.4,o.c||'#C8A07A')+C(-2,-17.6,.9,'#2A1E36')+C(2,-17.6,.9,'#2A1E36')+cheek(-3.6,-15,1.3,.6)+cheek(3.6,-15,1.3,.6)+(o.hat?P('M-7 -21 Q0 -28 7 -21Z',o.hat):'')+
 `<g class="a30xoar" style="transform-box:fill-box;transform-origin:50% 10%">${SL('M4 -10 L16 8','#9A6A3A',1.8)+E(17,9,2.4,4,'#9A6A3A',' transform="rotate(-30 17 9)"')}</g>`)}</g>`;
const gullFly=(x,y,s,dl=0)=>`<g${A('rd4dr',-dl,30+dl*2)}>${T(x,y,s,`<g class="a30xflap" style="transform-box:fill-box;transform-origin:100% 100%">${P('M0 0 Q-8 -8 -16 -4 Q-8 -3 0 2Z','#FFFFFF')}</g><g class="a30xflap" style="transform-box:fill-box;transform-origin:0% 100%;animation-direction:reverse">${P('M0 0 Q8 -8 16 -4 Q8 -3 0 2Z','#FFFFFF')}</g>`+E(0,1,4,2.4,'#FFFFFF')+P('M3 0 l3 .6 l-3 .8z','#FFB84A')+P('M-16 -4 l3 1 M16 -4 l-3 1','none',' stroke="#A8B4C8" stroke-width="1.4"'))}</g>`;
const gullStand=(x,y,s)=>T(x,y,s,shd(0,0,7,1.4)+SL('M-2 0 V-5 M2 0 V-5','#FFB84A',1.2)+E(0,-9,6,5,'#FFFFFF')+P('M-6 -10 Q-2 -6 4 -8 L2 -12Z','#A8B4C8')+C(4,-15,3.6,'#FFFFFF')+C(5,-15.6,.8,'#2A1E36')+P('M7 -15 l4 .8 l-4 .8z','#FFB84A'));
const monkeyHang=(x,y,s,c='#A8744E',dl=0)=>`<g class="a30xhang" style="transform-box:fill-box;transform-origin:50% 0%;animation-delay:-${dl}s">${T(x,y,s,SL('M0 -40 V-16','#4E9A50',2.4)+SL('M0 -16 L-2 -6',c,3)+C(-2,-5,2.4,c)+E(0,6,8,9,c)+E(0,8,4.6,5,'#F6D8B8')+SL('M6 10 Q16 14 12 22 Q8 26 12 28',c,2.2)+SL('M-5 12 l-4 6 M5 13 l3 6',c,3)+
 C(-8,-2,3,c)+C(8,-2,3,c)+C(-8,-2,1.6,'#F6D8B8')+C(8,-2,1.6,'#F6D8B8')+C(0,-3,7.6,c)+E(0,-2,5.4,4.6,'#F6D8B8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-2.4,-4,1.1,'#2A1E36')+C(2.4,-4,1.1,'#2A1E36')}</g>`+SL('M-1.6 0 Q0 1.4 1.6 0','#7A4E2E',.8))}</g>`;
const P5S=()=>window.PEN5&&!window.P5Goff?window.PEN5:null;
const parrot=(x,y,s,c1='#E8503A',c2='#FFCB4D',c3='#4FA8E8')=>P5S()?T(x,y,s,P5S().perch(P5S().parrot(/^#4/.test(c1)?'b':'r'),.34)):T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+P('M-2 -2 Q-6 10 -4 18 L0 10 L4 18 Q6 10 2 -2Z',c3)+E(0,-8,6,8,c1)+E(-2,-6,3,5,c2,' opacity=".9"')+C(1,-16,5,c1)+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(2.6,-17,1.4,'#FFFFFF')+C(2.8,-17,.8,'#2A1E36')}</g>`+P('M5 -16 Q10 -15 8 -11 Q6 -13 4 -13Z','#F2E2C8')+SL('M-2 2 v3 M2 2 v3','#5A4A4A',1));
const toucan=(x,y,s)=>P5S()?T(x,y,s,P5S().perch(P5S().toucan(),.34)):T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+E(0,-6,6,9,'#2E2E3E')+E(1,-10,4,4,'#FFF6D8')+C(1,-15,5,'#2E2E3E')+C(2.6,-16,1.2,'#FFFFFF')+P('M5 -17 Q18 -17 18 -12 Q14 -10 5 -12Z','#FFA03A')+P('M5 -14 Q14 -12 18 -12 Q12 -10 5 -12Z','#FFD24A')+P('M-3 2 L-1 10 L1 2Z','#2E2E3E'));
const sheepG=(x,y,s,dl=0)=>`<g${A('a30xwk',-dl,26)}>${T(x,y,s,shd(0,4,10,2)+R(-6,0,2,5,'#5A4A5E',1)+R(4,0,2,5,'#5A4A5E',1)+E(0,-4,9,6.4,'#FFFFFF')+C(-5,-8,4,'#FFFFFF')+C(2,-9,4.4,'#FFFFFF')+C(6,-6,3.6,'#FFFFFF')+E(10,-2,3.4,2.8,'#5A4A5E')+C(11,-2.6,.6,'#FFFFFF'))}</g>`;
const cow=(x,y,s,dl=0)=>`<g${A('a30xwk',-dl,34)}>${T(x,y,s,shd(0,4,13,2)+[-8,-3,4,9].map(a=>R(a-1,-1,2.4,6,'#E8E0E8',1)).join('')+E(0,-6,13,7,'#FFFFFF')+E(-4,-8,4,3,'#5A4A5E')+E(5,-5,3,2.4,'#5A4A5E')+E(14,-9,5,4.4,'#FFFFFF')+E(17,-7,3,2.2,'#FFC8D4')+C(13,-11,.8,'#2A1E36')+P('M11 -13 l-2 -3 M15 -13 l1 -3','none',' stroke="#C8B8A8" stroke-width="1.2"'))}</g>`;
const swan=(x,y,s,dl=0)=>`<g${A('a30xswim',dl,10)}>${T(x,y,s,E(0,2,14,2,'#FFFFFF',' opacity=".4"')+P('M-12 0 Q-12 -8 0 -6 Q8 -6 10 -2 Q10 2 0 2 Q-10 2 -12 0Z','#FFFFFF')+SL('M6 -4 Q8 -14 4 -18','#FFFFFF',3)+C(4,-18,3,'#FFFFFF')+P('M6 -19 l4 1 l-4 1.4z','#FFA03A')+C(4.6,-19,.6,'#2A1E36'))}</g>`;
const smoke=(x,y,s)=>[0,1,2].map(i=>`<g${A('rd4up',-i*3,9)}>${C(x+i*3*s,y,(5+i*2)*s,'#FFFFFF',' opacity=".75"')}</g>`).join('');
const cabin=(x,y,s,c='#B57A48')=>T(x,y,s,shd(0,2,34,4)+R(-28,-30,56,30,c,2)+[0,1,2,3].map(i=>R(-28,-26+i*7,56,1.4,dk(c,.15))).join('')+P('M-34 -30 L0 -50 L34 -30Z','#C8504A')+R(14,-52,7,14,'#8A6A5A')+R(-20,-24,12,10,'#FFE8A0',1.6)+R(8,-24,12,10,'#FFE8A0',1.6)+R(-5,-16,10,16,dk(c,.25),3))+smoke(x+17*s,y-58*s,s);
const lily=(x,y,s,frog)=>T(x,y,s,E(0,0,10,3.4,'#5DAA5A')+P('M0 0 L10 -1 L9 2Z','#7FC8E8')+(frog?E(0,-3,4.4,3,'#7CCB6A')+C(-2,-6,1.8,'#7CCB6A')+C(2,-6,1.8,'#7CCB6A')+C(-2,-6,.8,'#2A1E36')+C(2,-6,.8,'#2A1E36')+cheek(-3,-3,1,.6)+cheek(3,-3,1,.6):C(3,-2,2.2,'#FF9AB8')));
const hippoHead=(x,y,s,dl=0)=>`<g${A('a30xswim',dl,12)}>${T(x,y,s,E(0,2,16,2.4,'#FFFFFF',' opacity=".35"')+E(0,0,12,5,'#9A8AA8')+C(-6,-4,2.6,'#9A8AA8')+C(6,-4,2.6,'#9A8AA8')+C(-6,-4,1.2,'#FFC8D4')+C(6,-4,1.2,'#FFC8D4')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3,-2,1.1,'#2A1E36')+C(3,-2,1.1,'#2A1E36')}</g>`+E(0,2,6,2,'#B8A8C8'))}</g>`;
const egret=(x,y,s)=>T(x,y,s,SL('M-1 0 V-9 M2 0 V-9','#E8B04A',1.2)+E(0,-13,5,4,'#FFFFFF')+SL('M3 -15 Q6 -22 3 -26','#FFFFFF',2)+C(3,-26,2.2,'#FFFFFF')+P('M5 -26 l5 1 l-5 1z','#FFB84A'));
const reeds=(x,y,s,c='#7CA84A')=>T(x,y,s,[[-6,-30],[-2,-38],[3,-34],[7,-26],[0,-24]].map(([a,b],i)=>SL(`M${a*.4} 0 Q${a} ${b/2} ${a*1.2} ${b}`,i%2?dk(c,.1):c,2)+E(a*1.2,b,2,4,'#C8A05A')).join(''));
const camelR=(x,y,s,o={})=>T(x,y,s,shd(0,2,12,2)+[-6,-2,4,8].map(a=>R(a-1,-6,2,8,'#B87A3E',1)).join('')+E(0,-9,10,5.4,'#D89A5A')+E(-3,-13,3.4,3,'#D89A5A')+E(3,-13,3.4,3,'#D89A5A')+SL('M9 -10 Q14 -18 16 -18','#D89A5A',3.4)+C(16,-18,2.4,'#D89A5A')+(o.rider?C(0,-20,4,o.rider)+P('M-4 -21 Q0 -28 4 -21Z',o.hat||'#4FC4AE')+R(-5,-17,10,4,o.cloth||'#FF8A80',2):'')+(o.bag?R(-8,-12,6,5,o.bag,1.4):''));
const mudHouse=(x,y,s,c='#E8C08A')=>T(x,y,s,shd(0,2,22,3)+R(-18,-22,36,22,c,2)+R(-18,-24,36,3,lt(c,.2),1)+R(-6,-14,8,14,dk(c,.3),4)+R(6,-18,6,6,dk(c,.25),1)+R(-14,-18,5,5,dk(c,.25),1));
const pine=(x,y,s,c='#3E8A6A')=>T(x,y,s,R(-1.4,-6,2.8,6,'#7A5A3A')+P('M0 -34 L10 -16 H5 L12 -6 H-12 L-5 -16 H-10Z',c)+P('M0 -34 L-10 -16 H-5 L-12 -6 H-4Z',dk(c,.08),' opacity=".6"'));
const sailFar=(x,y,s,c='#FFFFFF')=>`<g${A('a30xswim',-x%5,14)}>${T(x,y,s,P('M-8 0 H8 L6 3 H-6Z','#C8834A')+P('M0 0 V-12 L7 -1Z',c)+P('M-1 -10 L-6 -1 H-1Z',lt(c,.1)))}</g>`;
const islandFar=(x,y,s,lh)=>T(x,y,s,E(0,0,40,6,'#8ED27A',' opacity=".85"')+C(-10,-3,8,'#6CB860')+C(6,-4,10,'#5DAA5A')+(lh?R(22,-26,6,22,'#FFFFFF',1)+R(22,-20,6,4,'#E8503A')+R(22,-12,6,4,'#E8503A')+P('M21 -26 H29 L25 -31Z','#E8503A')+`<g${A('rd4tw',0,2)}>${C(25,-28,4,'#FFE08A',' opacity=".6"')}</g>`:''));
const dolphin=(x,y,s)=>`<g${A('rd4bob',-1,4)}>${T(x,y,s,P('M-14 4 Q-10 -12 6 -12 Q14 -12 16 -6 Q10 -8 6 -6 Q0 -2 -4 6Z','#7EA8D8')+P('M-2 -11 L2 -18 L5 -11Z','#6A98C8')+P('M-14 4 L-20 2 L-18 8Z','#6A98C8')+C(10,-9,.9,'#2A1E36')+P('M-6 -4 Q2 -6 8 -6 Q4 -2 -4 0Z','#E8F2FF',' opacity=".7"'))+[[-16,10],[-10,12],[-20,12]].map(([a,b])=>C(x+a*s,y+b*s,2*s,'#FFFFFF',' opacity=".8"')).join('')}</g>`;
const starfish=(x,y,s,c='#FF9A6A')=>T(x,y,s,P(starP(0,0,6,2.6,5),c)+C(0,0,1.2,'#FFFFFF',' opacity=".6"'));
const shell=(x,y,s,c='#FFD8C8')=>T(x,y,s,P('M-5 0 Q-6 -6 0 -7 Q6 -6 5 0Z',c)+SL('M0 -6 V0 M-3 -5 L-2 0 M3 -5 L2 0',dk(c,.15),.8));
const hedge=(x,y,s,c='#4E9A50')=>T(x,y,s,shd(0,1,9,1.6)+E(0,-6,8,7,c)+hi(-3,-9,2.4,1.4,.3));
const cypress=(x,y,s)=>T(x,y,s,shd(0,1,6,1.4)+P('M0 -36 Q8 -20 6 -4 Q0 0 -6 -4 Q-8 -20 0 -36Z','#3E8A50')+P('M0 -36 Q-4 -20 -2 -4 Q-6 -2 -6 -4 Q-8 -20 0 -36Z','#2E7A44',' opacity=".6"'));
const jet=(x,y,s)=>`<g${A('rd4tw',-x%3,1.6)}>${SL(`M${n(x)} ${n(y)} Q${n(x-4*s)} ${n(y-16*s)} ${n(x-8*s)} ${n(y-4*s)} M${n(x)} ${n(y)} Q${n(x+4*s)} ${n(y-16*s)} ${n(x+8*s)} ${n(y-4*s)}`,'#DFF6FF',2*s)}</g>`;
const peacockS=(x,y,s)=>T(x,y,s,P('M0 -6 Q-16 -26 -2 -30 Q0 -20 0 -6Z M0 -6 Q16 -26 2 -30 Q0 -20 0 -6Z','#4FC4AE',' opacity=".85"')+[[-8,-22],[0,-27],[8,-22],[-11,-14],[11,-14]].map(([a,b])=>C(a,b,1.8,'#2E6AB8')).join('')+E(0,-4,4,6,'#2E6AB8')+C(1,-11,2.6,'#2E6AB8')+SL('M-1 0 v3 M1 0 v3','#C8A060',1));
const smallEle=(x,y,s,dl=0)=>`<g${A('a30xwk',-dl,30)}>${T(x,y,s,shd(0,2,14,2)+[-8,-3,4,8].map(a=>R(a-1.6,-5,3.2,7,'#A8B0CE',1.4)).join('')+E(0,-9,12,8,'#B9C0DA')+C(12,-11,6,'#B9C0DA')+E(9,-12,3,4,'#F4C4D4')+SL('M17 -10 Q20 -4 18 0','#B9C0DA',2.6)+C(14,-12,.8,'#2A1E36')+R(-6,-17,12,4,'#FF9A6A',2))}</g>`;
const tentShadow=(x,y,s)=>E(x,y,46*s,6*s,'#7A5A3A',' opacity=".14"');
const rug=(x,y,s,c1,c2)=>`<g${A('a30xfl',-x%3,4)}>${T(x,y,s,R(-10,0,20,26,c1,1)+R(-8,3,16,20,'none',0,` stroke="${c2}" stroke-width="1.4"`)+P('M0 6 L5 13 L0 20 L-5 13Z',c2)+SL('M-9 26 v3 M-5 26 v3 M-1 26 v3 M3 26 v3 M7 26 v3',c2,1))}</g>`;
const pot=(x,y,s,c)=>T(x,y,s,shd(0,0,7,1.4)+P('M-6 0 Q-9 -6 -5 -11 H5 Q9 -6 6 0Z',c)+R(-4,-13,8,3,dk(c,.15),1)+SL('M-5 -6 H5','#FFFFFF',1,' opacity=".5"'));
const cloudsNear=(x,y,s)=>[[-60,10,.5],[50,16,.45],[-20,26,.6],[30,0,.35]].map(([a,b,k],i)=>`<g${A('rd4dr',-i*2,18)}>${cloud(x+a*s,y+b*s,s*k,'#FFFFFF',.92)}</g>`).join('');
const sparks=(x,y,s,k=6)=>`<g${A('rd4tw',0,2.4)}>${Array.from({length:k},(_,i)=>P(star5(x+Math.cos(i*1.3)*40*s,y+Math.sin(i*1.7)*26*s,(2+i%3)*s),'#FFF2A8')).join('')}</g>`;
const footprints=(x,y,s)=>T(x,y,s,[0,1,2,3,4].map(i=>E(i*14,(i%2)*6,3,2,'#D8B070',' opacity=".45"')).join(''));

// ---- 10 張場景重畫 ----
Object.assign(BGS,{
 bay56:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.5:.48);let d=skyBG(W,H,'#9ED8F4','#EAF6FA');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,566,5,.03,.22);
  // 遠景：霧霧的一排石頭小山
  const r0=rng(5601);for(let i=0;i<14;i++){const cx=-360+i*(W+720)/13,w=(26+r0()*20)*s,h=(50+r0()*50)*s;d+=P(`M${n(cx-w)} ${n(wy+2*s)} Q${n(cx-w)} ${n(wy-h*.7)} ${n(cx)} ${n(wy-h)} Q${n(cx+w)} ${n(wy-h*.7)} ${n(cx+w)} ${n(wy+2*s)}Z`,'#C4DCD8',' opacity=".75"')}
  d+=water(W,wy,H*.86,'#6CC8D0','#3AA8B8',s,567)+seaTex(W,wy,H*.86,s,5602);
  const r=rng(568);[[.0,.9,1.3],[.13,.6,1],[.86,.7,1.1],[.99,.95,1.4],[-.12,.5,.9],[1.1,.6,.9],[.3,.32,.5],[.7,.3,.55]].forEach(([x,k,h],i)=>{const cx=W*x,w=70*s*k,hh=170*s*h*(Pp?.8:1);const c=['#7FB08A','#6EA67C','#86B892','#9CC4A0'][i%4];
   d+=E(cx,wy+16*s,w*1.1,12*s,'#2E8A98',' opacity=".25"')+P(`M${n(cx-w)} ${n(wy+6*s)} Q${n(cx-w*1.1)} ${n(wy-hh*.6)} ${n(cx-w*.4)} ${n(wy-hh)} Q${n(cx+w*.3)} ${n(wy-hh*1.05)} ${n(cx+w*.8)} ${n(wy-hh*.5)} Q${n(cx+w*1.1)} ${n(wy-hh*.2)} ${n(cx+w)} ${n(wy+6*s)}Z`,c)+P(`M${n(cx-w*.4)} ${n(wy-hh)} Q${n(cx-w*.2)} ${n(wy-hh*.4)} ${n(cx-w*.5)} ${n(wy)}`,'none',` stroke="${lt(c,.3)}" stroke-width="${n(4*s)}" opacity=".6"`)+P(`M${n(cx+w*.2)} ${n(wy-hh*.8)} Q${n(cx+w*.5)} ${n(wy-hh*.4)} ${n(cx+w*.4)} ${n(wy)}`,'none',` stroke="${dk(c,.15)}" stroke-width="${n(3*s)}" opacity=".4"`)+E(cx,wy+8*s,w*1.1,5*s,'#4AA8B0',' opacity=".5"')+(h>.6?tree(cx-w*.3,wy-hh*.9,s*1.4,'#5DAA5A')+tree(cx+w*.2,wy-hh*.6,s*1.1,'#4E9A50'):'')});
  // 小船：紅帆木船、划槳的小水獺、水上市場的水果船
  d+=`<g${A('rd4bob',0,6)}>${T(W*(Pp?.26:.2),wy+60*s,s*2.4,P('M-14 0 H14 L10 5 H-10Z','#B5651D')+P('M-2 0 V-18 L-13 -2Z','#E8543E')+P('M0 0 V-16 L10 -2Z','#F08A4B')+SL('M-11 -6 H-3 M-10 -11 H-2','#C8402E',.8)+P('M2 -17 l5 -2 l-5 -2z','#FFCB4D'))}</g>`;
  d+=rowBoat(W*(Pp?.78:.8),wy+(Pp?110:90)*s,s*1.6,{c:'#B88A5A',hat:'#FFCB4D',dl:-2});
  d+=`<g${A('a30xswim',-4,11)}>${T(W*(Pp?.6:.66),wy+40*s,s*1.4,P('M-26 0 H26 Q22 8 0 9 Q-22 8 -26 0Z','#9A6A3A')+[-16,-6,4,14].map((a,i)=>C(a,-4,4.4,['#FFC23E','#FF7A6A','#8ED27A','#FFB84A'][i])).join('')+umbrella(0,0,.35,'#FF8A80','#FFFFFF'))}</g>`;
  d+=gullFly(W*.22,H*.2,s*1.3,0)+gullFly(W*.74,H*.26,s*1.1,3)+gullFly(W*.9,H*.16,s,5);
  d+=`<g${A('rd4bob',-1,3)}>${T(W*.56,wy+70*s,s*1.4,P('M-6 0 Q0 -10 6 0','none',' stroke="#FFB84A" stroke-width="3"')+C(-4,4,1.6,'#9FDBFF')+C(4,4,1.6,'#9FDBFF'))}</g>`+fish(W*.4,H*.8,s*1.2,'#FF8A9A');
  // 沙灘、浪花、貝殼、螃蟹、木棧道
  d+=groundB(W,H,H*.86,'#F8E4B0','#EED08A',-16*s)+foam(W,H*.86,s,0)+sandTex(W,H,H*.87,s,5603)+shell(W*.36,H*.95,s*1.4)+starfish(W*.62,H*.97,s*1.3)+crab(W*.5,H*.93,s*1.2);
  d+=R(-400,H*.8,W*(Pp?.24:.16)+400,9*s,'#C8925A',2*s)+(()=>{let t='';for(let x=-380;x<W*(Pp?.24:.16);x+=34*s)t+=R(x,H*.8,5*s,H*.22,'#A8743E',2*s);return t})()+lantern(W*(Pp?.18:.12),H*.72,s,'#FF6A5A');
  d+=critter(W*(Pp?.1:.05),H*.8,s,'bear','#B9C0DA',{walk:false})+palm(W*.96,H*.9,s*2.6)+fgC(W,H,s,'#4E9A50');return d},
 taj56:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.6:.58);let d=skyBG(W,H,'#9ED8F8','#FFE8D8');
  d+=sunAt(W*.88,H*.13,s)+clouds(W,H,s,569,4,.03,.22);
  // 遠景：淡淡的城市圓頂和尖塔
  const rr=rng(5611);for(let i=0;i<12;i++){const x=-340+i*(W+680)/11,h=(20+rr()*30)*s;d+=R(x-12*s,gy-h,24*s,h,'#E4D4E8',2*s,' opacity=".7"')+C(x,gy-h,9*s,'#E4D4E8',' opacity=".7"')+(i%3?'':R(x+16*s,gy-h-24*s,4*s,h+24*s,'#E4D4E8',1,' opacity=".7"'))}
  d+=hills(W,gy,s,'#C8E0B0',16,570,.85);
  d+=landRaw('in',W*(Pp?.5:.24),gy+10*s,s*(Pp?2:2.6))+groundB(W,H,gy+8*s,'#A8D890','#86C474');
  for(let i=0;i<7;i++)d+=R(-400,gy+14*s+i*22*s,W+800,10*s,'#B4E09C',0,' opacity=".35"');
  {const cx=W*(Pp?.5:.24);d+=P(`M${n(cx-16*s)} ${n(gy+10*s)} H${n(cx+16*s)} L${n(cx+84*s)} ${n(H+10)} H${n(cx-84*s)}Z`,'#F4EEE4')+P(`M${n(cx-10*s)} ${n(gy+10*s)} H${n(cx+10*s)} L${n(cx+70*s)} ${n(H+10)} H${n(cx-70*s)}Z`,'#86CCEC')+hi(cx,gy+90*s,5*s,40*s,.35);
   [.25,.45,.7].forEach(t=>d+=jet(cx,gy+10*s+(H-gy)*t,s*(1+t)));
   for(let i=0;i<6;i++){const t=i/5,y=gy+20*s+(H-gy-30*s)*t,off=(22+60*t)*s;d+=cypress(cx-off-8*s,y,s*(.8+t*.9))+cypress(cx+off+8*s,y,s*(.8+t*.9))}}
  d+=palm(W*.94,gy+40*s,s*2)+palm(W*.84,gy+30*s,s*1.6)+T(W*(Pp?.86:.7),gy+30*s,s*1.4,R(-16,-34,32,34,'#D8805A',2)+P('M-10 0 V-20 Q0 -30 10 -20 V0Z','#F4C8A8')+R(-18,-38,36,5,'#C8704A',2));
  d+=peacockS(W*(Pp?.7:.62),gy+60*s,s*1.6)+smallEle(W*(Pp?.82:.88),gy+44*s,s*1.4,4);
  d+=[[.6,.08],[.64,.1],[.68,.07]].map(([x,y],i)=>`<g${A('rd4dr',-i,16)}>${bird(W*x,H*y+gy*.3,s*1.2,'#8A7AA8')}</g>`).join('');
  d+=flowersRow(W,H,H*.88,s,571,10,['#FF9A4A','#FFCB4D','#FFFFFF','#FF9AB8'])+fgC(W,H,s,'#5DAA5A',['#FF9A4A','#FFCB4D','#FFFFFF'])+critter(W*.62,H*.9,s,'bear','#B9C0DA',{hat:'#FF9A6A',du:24})+butterfly(W*.72,gy,s,'#FFCB4D',1)+butterfly(W*.4,gy+30*s,s,'#B8A4F4',3);
  return d},
 train57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.64:.6);let d=skyBG(W,H,'#A8D8F6','#E8F4FF');
  d+=sunAt(W*.12,H*.13,s)+clouds(W,H,s,571,5,.03,.24);
  // 遠景：有雪的高山
  const r=rng(5711);let mt=`M-400 ${n(gy-30*s)}`;for(let i=0;i<10;i++){const x=-400+(i+.5)*(W+800)/10,h=(90+r()*70)*s;mt+=` L${n(x)} ${n(gy-h)} L${n(x+(W+800)/20)} ${n(gy-30*s)}`;d+=P(`M${n(x-18*s)} ${n(gy-h+26*s)} L${n(x)} ${n(gy-h)} L${n(x+18*s)} ${n(gy-h+26*s)} Q${n(x)} ${n(gy-h+20*s)} ${n(x-18*s)} ${n(gy-h+26*s)}Z`,'#FFFFFF')}
  d=d.replace(/(<\/defs><rect[^>]*\/>)/,'$1'+P(mt+` V${n(gy)} H-400Z`,'#B8C8E8',' opacity=".85"'));
  d+=hills(W,gy-44*s,s,'#A8D4A0',36,572)+hills(W,gy-10*s,s,'#98CC88',28,573);
  // 田（一條條）、農舍、牛羊
  for(let i=0;i<5;i++)d+=SL(`M${n(-300+i*60*s)} ${n(gy-40*s+i*6*s)} q${n(80*s)} ${n(-6*s)} ${n(160*s)} 0`,'#C8E09A',4*s,' opacity=".7"');
  d+=cabin(W*(Pp?.12:.08),gy-18*s,s*1.1,'#E8C090')+cow(W*.3,gy-8*s,s*1.2,0)+sheepG(W*.42,gy-12*s,s*1.1,3)+sheepG(W*.48,gy-6*s,s,8);
  [[.74,60,'#FFE4C8','#E8846A'],[.82,74,'#FFF4DE','#5E7AA8'],[.9,56,'#FFD8E0','#C8604A'],[.98,66,'#E4F0FF','#7A6AB8']].forEach(([x,h,c,rf])=>d+=house(W*x,gy-12*s,s*.75,36,h,c,rf));
  d+=landRaw('gb',W*.86,gy-16*s,s*.9)+groundB(W,H,gy,'#9CD88A','#78BC66')+grassTex(W,H,gy,s,5712);
  const ty=gy+56*s;d+=R(-400,ty+14*s,W+800,6*s,'#A8885E')+(()=>{let t='';for(let x=-400;x<W+400;x+=18*s)t+=R(x,ty+12*s,6*s,12*s,'#8A6A4A',1);return t})()+R(-400,ty+10*s,W+800,3*s,'#B8B8C8')+E(W/2,ty+26*s,W*.9,5*s,'#3A5A3A',' opacity=".08"');
  const car=(x,c,eng)=>T(x,ty+10*s,s,R(-46,-44,92,40,c,10)+R(-46,-12,92,6,dk(c,.15))+[-30,-6,18].map(xx=>R(xx,-36,18,16,'#E4F8FF',3)).join('')+C(-28,0,8,'#5A4A6A')+C(28,0,8,'#5A4A6A')+C(-28,0,3,'#C8C0D8')+C(28,0,3,'#C8C0D8')+(eng?P('M46 -44 Q64 -40 64 -8 H46Z',c)+C(58,-24,4,'#FFE08A')+R(-30,-58,12,14,dk(c,.2),3):'')+hi(-36,-40,10,2,.4));
  const tx=W*(Pp?.12:.24);d+=`<g${A('a30xwk',0,30)}>${car(tx,'#4FC4AE',1)+car(tx-100*s,'#FF8A80')+car(tx-200*s,'#A99BE8')+smoke(tx-24*s,ty-64*s,s*1.4)}</g>`;
  for(let x=-400;x<W+400;x+=30*s)d+=R(x,ty+26*s,4*s,22*s,'#F4E8D8',1.6*s);d+=R(-400,ty+30*s,W+800,4*s,'#F4E8D8')+R(-400,ty+40*s,W+800,4*s,'#F4E8D8');
  d+=flowersRow(W,H,H*.92,s,574,10)+fgC(W,H,s)+butterfly(W*.62,gy+10*s,s,'#FFCB4D')+butterfly(W*.8,H*.86,s,'#FF9AB8',2);return d+birds(W*.5,H*.17,s,'#7A8AB8')},
 castle57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.7:.68);let d=skyBG(W,H,'#9ED4F6','#E8F4FF');
  d+=sunAt(W*.12,H*.13,s)+clouds(W,H,s,577,5,.03,.26);
  const r=rng(5721);for(let i=0;i<8;i++){const x=-360+i*(W+720)/7,h=(100+r()*60)*s;d+=P(`M${n(x-90*s)} ${n(gy-40*s)} L${n(x)} ${n(gy-h)} L${n(x+90*s)} ${n(gy-40*s)}Z`,'#B8C4E4',' opacity=".8"')+P(`M${n(x-22*s)} ${n(gy-h+30*s)} L${n(x)} ${n(gy-h)} L${n(x+22*s)} ${n(gy-h+30*s)} Q${n(x)} ${n(gy-h+24*s)} ${n(x-22*s)} ${n(gy-h+30*s)}Z`,'#FFFFFF')}
  d+=hills(W,gy-50*s,s,'#A8CCA0',40,578,.9);
  for(let i=0;i<16;i++)d+=pine(-300+i*(W+600)/15,gy-38*s+(i%3)*4*s,s*(1.1+(i%2)*.3),i%2?'#3E8A6A':'#4E9A70');
  d+=P(`M${n(W*.5)} ${n(gy)} Q${n(W*.74)} ${n(gy-170*s)} ${n(W+400)} ${n(gy-120*s)} V${n(gy)}Z`,'#7CC070')+landRaw('de',W*(Pp?.8:.82),gy-104*s,s*2.6);
  d+=groundB(W,H,gy,'#9CD88A','#78BC66',20*s)+grassTex(W,H,gy,s,5722);
  // 湖和天鵝
  d+=E(W*(Pp?.24:.2),gy+30*s,110*s,20*s,'#8ED0F0')+E(W*(Pp?.24:.2),gy+26*s,90*s,10*s,'#BFEAFA',' opacity=".6"')+swan(W*(Pp?.18:.14),gy+34*s,s*1.2,0)+swan(W*(Pp?.3:.26),gy+30*s,s,3);
  d+=SL(`M${n(W*.62)} ${n(H+10)} Q${n(W*.6)} ${n(gy+20*s)} ${n(W*.8)} ${n(gy-60*s)}`,'#F2E2C0',14*s)+[0,1,2].map(i=>T(W*(.63+i*.05),H*(.96-i*.08),s*(1.3-i*.2),R(-1.2,-26,2.4,26,'#5A5A7A')+C(0,-28,4,'#FFE8A0')+C(0,-28,7,'#FFF4C8',' opacity=".4"'))).join('');
  d+=sheepG(W*.4,gy+40*s,s*1.2,0)+sheepG(W*.48,gy+56*s,s*1.1,5)+sheepG(W*.9,gy+30*s,s,9);
  d+=flowersRow(W,H,H*.9,s,579,12)+fgC(W,H,s)+critter(W*.42,H*.92,s,'bunny','#FFFFFF',{du:20})+butterfly(W*.5,gy-10*s,s,'#FF9AB8',2)+butterfly(W*.3,gy+40*s,s,'#7EC6F0',4);return d+birds(W*.4,H*.18,s,'#7A8AB8')},
 maple58:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.66:.64);let d=skyBG(W,H,'#A8D8F6','#FFF0E0');
  d+=sunAt(W*.86,H*.13,s)+clouds(W,H,s,581,4,.03,.22);
  d+=P(`M-400 ${n(gy-40*s)} L${n(W*.1)} ${n(gy-160*s)} L${n(W*.26)} ${n(gy-60*s)} L${n(W*.4)} ${n(gy-140*s)} L${n(W*.6)} ${n(gy-40*s)} L${n(W*.8)} ${n(gy-150*s)} L${n(W+400)} ${n(gy-40*s)} V${n(gy)} H-400Z`,'#A8B8D8',' opacity=".8"');
  [[.1,160],[.4,140],[.8,150]].forEach(([x,h])=>d+=P(`M${n(W*x-24*s)} ${n(gy-h*s+36*s)} L${n(W*x)} ${n(gy-h*s)} L${n(W*x+24*s)} ${n(gy-h*s+36*s)} Q${n(W*x)} ${n(gy-h*s+28*s)} ${n(W*x-24*s)} ${n(gy-h*s+36*s)}Z`,'#FFFFFF'));
  for(let i=0;i<24;i++)d+=pine(-380+i*(W+760)/23,gy-22*s+(i%2)*3*s,s*(1+(i%3)*.2),'#3E7A6A');
  d+=water(W,gy-24*s,gy+16*s,'#8ED0F0','#6CB8E0',s,582)+seaTex(W,gy-24*s,gy+16*s,s,5811);
  d+=rowBoat(W*(Pp?.7:.6),gy-2*s,s*1.4,{c:'#B57A48',bc:'#E8603A',dl:-3})+swan(W*.3,gy-6*s,s*.9,2).replace(/#FFFFFF/g,'#8A6A4A');
  d+=groundB(W,H,gy+12*s,'#9CC870','#7AB058')+grassTex(W,H,gy+12*s,s,5812,'#6A9A48');
  d+=cabin(W*(Pp?.86:.9),gy+40*s,s*1.4);
  const r=rng(583);for(let i=0;i<26;i++){const x=-300+r()*(W+600);if(x>W*.28&&x<W*.72&&i%3)continue;d+=tree(x,gy+22*s+r()*20*s,s*(3.4+r()*1.4),['#E8503A','#F08A3A','#FFB84A','#D8402E'][i%4])}
  for(let i=0;i<8;i++){const x=-300+r()*(W+600);if(x>W*.26&&x<W*.74)continue;const y=gy+80*s+r()*60*s;d+=shd(x,y,30*s,4*s)+tree(x,y,s*(4.4+r()),['#E8503A','#F08A3A','#FFB84A'][i%3])}
    d+=ship(W*(Pp?.5:.56),H*(Pp?.28:.2),s*1.6,{beam:1})+cloudsNear(W*(Pp?.5:.56)+50*s,H*(Pp?.32:.24),s);
  for(let i=0;i<8;i++)d+=`<g${A('rd4fall',-i*1.6,10+i)}>${T(W*(.06+i*.12),H*.2,s*.0035,P(MAPLE,['#E8503A','#F08A3A','#FFB84A'][i%3]))}</g>`;
  d+=fgC(W,H,s,'#C8602E',['#FFCB4D','#FFFFFF','#FF9A4A']);
  return d+critter(W*.38,H*.9,s,'bear','#B57A48',{du:24})+birds(W*.3,H*.15,s,'#7A8AB8')},
 rain58:(W,H)=>{const {Pp,s}=sc(W,H);let d=skyBG(W,H,'#B8E4F4','#E4F6EA');const r=rng(590);
  d+=clouds(W,H,s,591,4,.02,.14,.8);
  for(let i=0;i<18;i++){const x=-400+r()*(W+800),y=H*(.24+r()*.12);d+=C(x,y,(26+r()*24)*s,['#9ED8A0','#8ECC94','#A8DCA8'][i%3],' opacity=".85"')}
  d+=T(W*(Pp?.86:.8),H*.34,s*1.4,R(-10,-30,20,60,'#BFEAFA',8)+SL('M-4 -28 V28 M4 -28 V28','#FFFFFF',2,' opacity=".7"')+E(0,30,22,6,'#FFFFFF',' opacity=".8"'));
  for(let i=0;i<22;i++){const x=-400+r()*(W+800),y=H*(.3+r()*.25);if(x>W*.32&&x<W*.68&&y<H*.4)continue;d+=C(x,y,(30+r()*30)*s,['#5DAA5A','#4E9A50','#6CBC62','#3E8A44'][i%4])}
  d+=`<g${A('rd4dr',0,30)}>${R(-400,H*.46,W+800,18*s,'#FFFFFF',9*s,' opacity=".35"')}</g>`;
  d+=P(`M-400 ${n(H*.62)} Q${n(W*.3)} ${n(H*.5)} ${n(W*.5)} ${n(H*.56)} Q${n(W*.8)} ${n(H*.64)} ${n(W+400)} ${n(H*.52)} V${n(H+10)} H-400Z`,'#5DAA5A')+grassTex(W,H,H*.6,s,5821,'#3E8A44');
  d+=P(`M-400 ${n(H*.8)} Q${n(W*.2)} ${n(H*.64)} ${n(W*.5)} ${n(H*.66)} Q${n(W*.8)} ${n(H*.7)} ${n(W+400)} ${n(H*.6)} V${n(H*.7)} Q${n(W*.8)} ${n(H*.84)} ${n(W*.5)} ${n(H*.82)} Q${n(W*.2)} ${n(H*.82)} -400 ${n(H*.98)}Z`,'#7CC6E8')+SL(`M${n(W*.1)} ${n(H*.76)} Q${n(W*.4)} ${n(H*.7)} ${n(W*.6)} ${n(H*.74)}`,'#BFEAF8',2*s)+SL(`M${n(W*.5)} ${n(H*.78)} Q${n(W*.7)} ${n(H*.74)} ${n(W*.9)} ${n(H*.7)}`,'#BFEAF8',1.6*s);
  d+=lily(W*.3,H*.8,s*1.4,1)+lily(W*.4,H*.77,s*1.1,0)+lily(W*.84,H*.71,s*1.2,0)+rowBoat(W*(Pp?.62:.66),H*.76,s*1.5,{c:'#C89A6A',bc:'#B5651D',dl:-1});
  for(let i=0;i<10;i++){const x=-300+r()*(W+600);if(x>W*.3&&x<W*.7)continue;d+=T(x,H*.98,s*1.6,R(-2,-40,4,40,'#8A5E3A',2)+C(0,-46,14,'#3E9A4A')+C(-10,-38,10,'#4EAA56')+C(10,-38,10,'#2E8A40'))}
  // 藤蔓和猴子、鸚鵡、大嘴鳥
  [.04,.14,.86,.96].forEach(x=>d+=SL(`M${n(W*x)} 0 Q${n(W*x+10*s)} ${n(H*.2)} ${n(W*x-4*s)} ${n(H*.36)}`,'#4E9A50',3*s)+[.1,.2,.3].map(t=>E(W*x+(t*10-2)*s,H*t,5*s,3*s,'#5DBB63',` transform="rotate(30 ${n(W*x)} ${n(H*t)})"`)).join(''));
  d+=monkeyHang(W*(Pp?.12:.14),H*.36,s*1.6,'#A8744E',0)+monkeyHang(W*(Pp?.88:.86),H*.32,s*1.4,'#8A5E3A',1.3);
  d+=parrot(W*(Pp?.06:.04),H*.5,s*1.6)+toucan(W*(Pp?.94:.96),H*.48,s*1.6)+parrot(W*.24,H*.42,s*1.1,'#4FA8E8','#FFE08A','#6CC46A');
  for(let i=0;i<8;i++){const x=-300+i*(W+600)/7;if(x>W*.3&&x<W*.7)continue;d+=T(x,H+4*s,s*2.4,P('M0 0 Q-30 -20 -22 -50 Q-4 -30 0 0Z','#2E8A40')+P('M0 0 Q30 -24 26 -54 Q6 -30 0 0Z','#3E9A4A')+P('M0 0 Q-6 -40 6 -62 Q10 -30 0 0Z','#4EAA56'))}
  d+=fgC(W,H,s,'#3E9A4A',['#FF6A8A','#FFCB4D','#FF9A4A']);
  return d+butterfly(W*.3,H*.5,s*1.4,'#5AB4F0')+butterfly(W*.74,H*.4,s*1.2,'#FFCB4D',3)+birds(W*.4,H*.12,s,'#E8543E')},
 boat59:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.56:.54);let d=skyBG(W,H,'#A8DCF8','#FFEAD0');
  d+=sunAt(W*.84,H*.13,s)+clouds(W,H,s,592,3,.03,.18)+dune(W,wy-30*s,s,'#F8DCA8',40,5911)+dune(W,wy-10*s,s,'#F2D08A',36,593);
  for(let i=0;i<10;i++)d+=palm(-340+i*(W+680)/9,wy-4*s,s*(1.1+(i%2)*.3),'#6AA84E');
  d+=mudHouse(W*(Pp?.82:.86),wy-2*s,s*1.2)+mudHouse(W*(Pp?.94:.95),wy,s*1.1,'#F2D0A0')+camelR(W*(Pp?.72:.76),wy-2*s,s*1.4,{});
  d+=water(W,wy-6*s,H*.86,'#6CC4E8','#3AA4D8',s,594)+seaTex(W,wy-6*s,H*.86,s,5912);
  for(let i=0;i<5;i++)d+=palm(W*(Pp?-.04:0)+i*30*s,wy+(i%2)*6*s,s*(2+i%2*.4));
  d+=`<g${A('rd4bob',0,6)}>${T(W*(Pp?.3:.26),wy+90*s,s*3,P('M-14 0 H14 L10 6 H-10Z','#E8834A')+R(-1,-22,2,22,'#A8743E')+P('M1 -21 L14 -2 H1Z','#FFFFFF')+P('M-1 -18 L-12 -2 H-1Z','#FFE4A0'))}</g>`+sailFar(W*.52,wy+12*s,s*1.6,'#FFFFFF')+sailFar(W*.64,wy+6*s,s*1.2,'#FFE4A0');
  d+=rowBoat(W*(Pp?.7:.72),wy+70*s,s*1.4,{c:'#E8C08A',hat:'#4FC4AE',bc:'#9A6A3A',dl:-2})+hippoHead(W*.46,wy+56*s,s*1.6,0)+hippoHead(W*.56,wy+70*s,s*1.2,3);
  d+=reeds(W*.08,wy+10*s,s*1.6)+reeds(W*.9,wy+8*s,s*1.4)+egret(W*(Pp?.86:.92),wy+4*s,s*1.4)+gullFly(W*.3,H*.2,s,1);
  d+=groundB(W,H,H*.86,'#E8D49A','#D4BC78',-16*s)+foam(W,H*.86,s,-2)+sandTex(W,H,H*.87,s,5913)+reeds(W*.2,H*.92,s*1.8)+reeds(W*.8,H*.92,s*1.6)+egret(W*.66,H*.92,s*1.6);
  d+=fgC(W,H,s,'#6AA84E',['#FFCB4D','#FFFFFF','#FF9AB8']);
  d+=fish(W*.55,H*.8,s*1.2,'#FFB84A');return d+birds(W*.4,H*.16,s,'#7A8AB8')},
 desert59:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.62:.6);let d=skyBG(W,H,'#A8D8F4','#FFE4C0');
  d+=sunAt(W*.84,H*.12,s)+clouds(W,H,s,596,3,.03,.16);
  d+=hills(W,gy-70*s,s,'#E8C8B0',50,5921,.7)+dune(W,gy-40*s,s,'#F4C88A',60,597);
  d+=`<g${A('a30xwk',-8,50)}>${[0,1,2,3].map(i=>camelR(W*(.08+i*.09),gy-34*s-(i%2)*3*s,s*1.7,{rider:i%2?'#F2D8B8':'#E8C0A0',hat:['#4FC4AE','#FF8A80','#A99BE8','#FFCB4D'][i],bag:i%2?'#FF8A80':''})).join('')}</g>`;
  d+=dune(W,gy,s,'#F2B878',40,598)+groundB(W,H,gy+10*s,'#F2C27A','#E8A85E');
  for(let i=0;i<9;i++)d+=SL(`M${n(-300+i*(W+600)/8)} ${n(gy+40*s+(i%3)*30*s)} q${n(30*s)} ${n(-6*s)} ${n(60*s)} 0 q${n(30*s)} ${n(6*s)} ${n(60*s)} 0`,'#D8945A',1.4*s,' opacity=".45"');
  const tent=(x,y,sc2,c1,c2)=>tentShadow(x,y+2*s,sc2)+T(x,y,sc2,R(-36,-50,4,50,'#A8743E')+R(32,-50,4,50,'#A8743E')+P('M-44 -50 Q0 -74 44 -50 L36 -40 Q0 -58 -36 -40Z',c1)+[0,1,2,3].map(i=>P(`M${-36+i*18} -40 l9 8 l9 -8z`,c2)).join('')+R(-38,-20,76,20,'#C8925A',3)+[-24,-4,16].map(x2=>T(x2,-22,.5,FOOD.ma().replace(/<ellipse cx="50" cy="88"[^>]*\/>/,''))).join(''));
  d+=tent(W*(Pp?.14:.12),gy+60*s,s*1.2,'#4FC4AE','#FFCB4D')+tent(W*(Pp?.86:.88),gy+56*s,s*1.1,'#FF8A80','#FFFFFF')+rug(W*(Pp?.24:.22),gy+6*s,s*2,'#E8603A','#FFCB4D')+rug(W*(Pp?.76:.78),gy+4*s,s*2,'#4F8AE8','#FFFFFF');
  d+=palm(W*.3,gy+14*s,s*2)+palm(W*.36,gy+20*s,s*1.6)+E(W*.33,gy+26*s,40*s,8*s,'#7EC6F0')+E(W*.33,gy+24*s,28*s,3*s,'#BFEAFA',' opacity=".7"');
  d+=pot(W*.18,H*.93,s*2.4,'#E07A3E')+pot(W*.24,H*.95,s*1.9,'#4FC4AE')+pot(W*.8,H*.94,s*2.2,'#C8602E')+lantern(W*(Pp?.06:.04),H*.3,s,'#FFB84A')+lantern(W*(Pp?.94:.96),H*.3,s,'#FF6A5A');
  d+=T(W*.02,H*.99,s*2.2,R(-14,-24,28,24,'#E07A3E',10)+R(-10,-28,20,6,'#C8602E',3)+SL('M-8 -12 h16','#FFE0A0',1.6))+T(W*.98,H*.99,s*2,R(-14,-24,28,24,'#4FC4AE',10)+R(-10,-28,20,6,'#3AA894',3)+SL('M-8 -12 h16','#FFFFFF',1.6));
  return d+critter(W*.5,gy+90*s,s,'cat','#F2E0C0',{hat:'#4FC4AE',du:22})+critter(W*.64,gy+70*s,s*.9,'bear','#C8A078',{bag:'#FF8A80',dl:6,du:28})+birds(W*.5,H*.16,s,'#8A6A5A')},
 ship60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.56:.54);let d=skyBG(W,H,'#7FCCF4','#E8F8FF');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,601,4,.03,.2);
  d+=water(W,wy,H*.74,'#4EC0E8','#2EA0D8',s,602)+seaTex(W,wy,H*.72,s,6011)+islandFar(W*(Pp?.18:.12),wy+2*s,s*1.2,1)+sailFar(W*.3,wy+14*s,s*1.4)+sailFar(W*.8,wy+10*s,s*1.2,'#FFE4A0');
  d+=groundB(W,H,H*.72,'#FFE8B0','#F8D894',10*s)+foam(W,H*.72,s,0)+sandTex(W,H,H*.73,s,6012);
  d+=shd(W*(Pp?.5:.56)+32*s*2.4,H*.86,60*s,7*s,.12)+cloudsNear(W*(Pp?.5:.56)+40*s,H*(Pp?.4:.32),s*1.2)+ship(W*(Pp?.5:.56),H*(Pp?.34:.24),s*2.4,{beam:1})+sparks(W*(Pp?.5:.56)+77*s,H*.74,s);
  d+=palm(W*.08,H*.8,s*2.4)+palm(W*.16,H*.78,s*2)+palm(W*.94,H*.8,s*2.2)+crab(W*.3,H*.92,s*1.8)+crab(W*.42,H*.97,s*1.5)+shd(W*.8,H*.9,36*s,5*s,.12)+umbrella(W*.8,H*.9,s*1.6,'#FF8A80','#FFFFFF')+sandcastle(W*.88,H*.97,s*1.3);
  d+=gullFly(W*.3,H*.16,s*1.2,0)+gullFly(W*.7,H*.22,s,4)+gullStand(W*.66,H*.9,s*2.4)+gullStand(W*.22,H*.87,s*2)+starfish(W*.5,H*.94,s*2.2)+shell(W*.6,H*.97,s*2.2,'#FFE0E8')+kiwiBird(W*.72,H*.95,s*2);
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF']);return d},
 beach60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.5:.48);let d=skyBG(W,H,'#7FCCF4','#E8F8FF');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,603,4,.03,.2);
  d+=P(`M${n(W*.62)} ${n(wy)} Q${n(W*.78)} ${n(wy-56*s)} ${n(W+400)} ${n(wy-36*s)} V${n(wy)}Z`,'#8ED27A')+P(`M${n(W*.74)} ${n(wy)} Q${n(W*.9)} ${n(wy-30*s)} ${n(W+400)} ${n(wy-20*s)} V${n(wy)}Z`,'#7CC66A')+[.7,.76,.82,.88,.94,1].map((x,i)=>sheepG(W*x,wy-16*s-(i%2)*10*s,s*1.2,i*2)).join('');
  d+=water(W,wy,H*.7,'#4EC0E8','#2EA0D8',s,604)+seaTex(W,wy,H*.68,s,6021)+islandFar(W*.46,wy+4*s,s*.8,0)+sailFar(W*.36,wy+10*s,s*1.2)+dolphin(W*(Pp?.7:.6),wy+44*s,s*2);
  d+=E(W*.5,H*.67,W*.7,10*s,'#7FE0D8',' opacity=".5"')+landRaw('au',W*(Pp?.18:.14),wy+12*s,s*2);
  d+=groundB(W,H,H*.68,'#FFE8B0','#F8D894',10*s)+foam(W,H*.68,s,-3)+sandTex(W,H,H*.69,s,6022)+footprints(W*.46,H*.8,s*1.2);
  d+=palm(W*.04,H*.8,s*2.4)+umbrella(W*(Pp?.2:.24),H*.86,s*1.4,'#4FC4AE','#FFFFFF')+shd(W*(Pp?.2:.24),H*.86,34*s,5*s,.12)+sandcastle(W*(Pp?.4:.4),H*.93,s*1.7)+crab(W*.58,H*.95,s*1.8)+crab(W*.7,H*.9,s*1.4)+kiwiBird(W*(Pp?.66:.64),H*.86,s*2);
  d+=T(W*(Pp?.12:.3),H*.98,s*2.2,P('M-30 0 L-22 -18 H30 L22 0Z','#FF9AB8')+SL('M-26 -6 H26 M-24 -12 H28','#FFFFFF',2.4))+T(W*(Pp?.86:.52),H*.86,s*2.2,C(0,-9,9,'#FFFFFF')+P('M0 -18 A9 9 0 0 1 9 -9 H0Z','#FF6A5A')+P('M0 0 A9 9 0 0 1 -9 -9 H0Z','#4FC4AE')+hi(-3,-13,2.4,1.4,.6))+[[.36,.88,'#FFB8A0'],[.62,.96,'#FFE0C8'],[.46,.98,'#FFCB4D']].map(([x,y,c])=>starfish(W*x,H*y,s*2,c)).join('')+shell(W*.54,H*.9,s*2);
  d+=gullFly(W*.28,H*.18,s*1.2,1)+gullFly(W*.62,H*.24,s,3)+gullStand(W*.76,H*.97,s*2.4);
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF']);
  d+=`<g${A('rd4tw',0,3)}>${[[.3,.78],[.5,.8],[.7,.76]].map(([x,y])=>P(star5(W*x,H*y,4*s),'#FFFFFF')).join('')}</g>`;return d}
});

/* ---- g_misc：護照章、小物件 ---- */
// 每國章的主色（取國旗顏色）
const STC={tw:'#E8403A',vn:'#DA251D',th:'#3A4A8A',in:'#F08A2A',jp:'#BC002D',gb:'#2A4A9A',de:'#D8A400',es:'#C8302A',fr:'#2A4AAA',it:'#1E9A50',ca:'#D52B1E',mx:'#1E7A50',br:'#1E9A4A',us:'#3C3B9E',ke:'#1E7A3A',ma:'#C1272D',eg:'#B8902A',au:'#2A50A8',nz:'#1E3A8A',done:'#E8A020'};
function STAMP(k){const c=STC[k];if(!c)return '';const g=uid('st');const r=rng(k.charCodeAt(0)*31+(k.charCodeAt(1)||7));let s=`<defs><clipPath id="${g}c"><circle cx="50" cy="50" r="30"/></clipPath><mask id="${g}m"><rect width="100" height="100" fill="#FFFFFF"/>`;
 for(let i=0;i<26;i++)s+=C(8+r()*84,8+r()*84,.6+r()*1.6,'#000000');s+='</mask></defs>';
 let b=C(50,50,44,c)+C(50,50,39,'#FFFFFF',' opacity=".96"')+C(50,50,36.4,'none',` stroke="${c}" stroke-width="1.6" stroke-dasharray="2 2.4"`);
 for(let i=0;i<12;i++){const a=i*30*D2R;b+=P(star5(50+41.6*Math.cos(a),50+41.6*Math.sin(a),1.8),'#FFFFFF')}
 if(k==='done'){b+=P(star5(50,52,26),'#FFCB4D')+P(star5(50,52,16),'#FFE08A')+hi(42,40,5,2.4,.6,-30)}
 else{const L=LAND[k]?LAND[k]():'';b+=`<g clip-path="url(#${g}c)">${T(50-36,50-30,.6,L.replace(/<rect x="4\.6"[^>]*\/>/,''))}</g>`+C(50,50,30,'none',` stroke="${c}" stroke-width="2.4"`)+T(70,74,.18,flagIn(k))}
 return svgW('0 0 100 100',`<g transform="rotate(${n((r()-.5)*14)} 50 50)" mask="url(#${g}m)">${b}</g>`,'a30xstamp')}
const OBJ_NAME={passport:'星光護照',letter:'信封',postcard:'明信片',ship:'星光飛船',plane:'飛機',train:'火車',boat:'小船',jeep:'吉普車',suitcase:'行李箱',ticket:'車票',coin1:'1 元',coin5:'5 元',coin10:'10 元',coin50:'50 元',maple:'楓葉',gear:'齒輪',hello:'對話泡泡'};
const coin=(r,c1,c2)=>()=>{const g=uid('cn');return `<defs>${rg(g,[[0,lt(c1,.4)],[.7,c1],[1,c2]],.4,.35,.7)}</defs>`+shd(32,58,r*.8,2.4)+C(32,32,r,c2)+C(32,30.6,r,`url(#${g})`)+C(32,30.6,r*.74,'none',` stroke="${lt(c1,.45)}" stroke-width="1.6"`)+hi(32-r*.35,30.6-r*.4,r*.28,r*.14,.6,-30)};
const shipIn=()=>{const g=uid('sp');return `<defs>${lg(g,[[0,'#FFFFFF'],[1,'#D8D0F4']])}</defs>`+P('M8 40 Q14 22 32 18 Q50 22 56 40 Q32 48 8 40Z',`url(#${g})`)+E(32,24,9,7,'#9ED8F6')+hi(29,21,3,1.6,.7)+P('M8 40 Q32 48 56 40 L52 46 Q32 52 12 46Z','#A99BE8')+[16,26,38,48].map(x=>C(x,44,1.8,'#FFCB4D')).join('')+P(star5(32,36,4),'#FFCB4D')+P('M14 36 L4 42 L12 42Z M50 36 L60 42 L52 42Z','#FF9AB8')};
const OBJ={
 passport:()=>{const g=uid('pp');return shd(32,58,18,2.4)+`<defs>${lg(g,[[0,'#7A6AD8'],[1,'#5A4AB8']])}</defs>`+R(14,8,36,48,`url(#${g})`,5)+R(14,8,5,48,'#4A3A9A',2)+P(star5(34,28,9),'#FFCB4D')+C(34,28,13,'none',' stroke="#FFCB4D" stroke-width="1.4"')+R(24,44,20,3,'#FFCB4D',1.5)+hi(22,14,3,1.4,.4)},
 letter:()=>shd(32,54,22,2.4)+R(8,16,48,34,'#FFFFFF',4)+P('M8 20 L32 36 L56 20','none',' stroke="#D8D0EC" stroke-width="2"')+P('M8 18 Q8 16 12 16 H52 Q56 16 56 18 L32 34Z','#F4F0FA')+R(42,22,10,12,'#FF9AB8',1.6)+P(star5(47,28,3.4),'#FFFFFF'),
 postcard:()=>shd(32,54,24,2.4)+R(6,14,52,36,'#FFFDF4',4)+R(10,18,22,28,'#9ED8F6',3)+P('M10 46 L18 32 L24 40 L28 34 L32 46Z','#6CC46A')+C(26,24,3,'#FFE08A')+SL('M38 26 h14 M38 32 h14 M38 38 h10','#D8D0EC',1.6)+R(46,18,8,9,'#FF9AB8',1.4),
 ship:()=>shd(32,58,22,2.4)+shipIn(),
 plane:()=>shd(32,56,22,2.4)+P('M6 34 Q8 28 16 28 H50 Q58 28 58 32 Q58 36 50 36 H16 Q8 38 6 34Z','#FFFFFF')+P('M28 28 L40 12 H44 L38 28Z M28 36 L40 50 H44 L38 36Z','#9EC0F2')+P('M10 28 L8 18 H12 L18 28Z','#FF8A9A')+[22,28,34,40].map(x=>C(x,32,1.6,'#7EC6F0')).join('')+hi(30,29.6,10,1,.6),
 train:()=>shd(32,58,24,2.4)+R(8,16,48,34,'#4FC4AE',8)+R(8,16,48,8,'#3AA894',6)+[12,26,40].map(x=>R(x,26,12,10,'#E4F8FF',2)).join('')+R(8,40,48,4,'#FFCB4D')+C(18,52,5,'#5A4A6A')+C(46,52,5,'#5A4A6A')+C(18,52,2,'#C8C0D8')+C(46,52,2,'#C8C0D8')+hi(14,19,5,1.4,.5),
 boat:()=>shd(32,58,24,2.4)+P('M6 40 H58 L50 52 H14Z','#E8834A')+R(30,10,2.4,30,'#A8743E')+P('M33 12 L52 36 H33Z','#FFFFFF')+P('M29 16 L14 36 H29Z','#FFE4A0')+SL('M4 56 q6 -3 12 0 q6 3 12 0 q6 -3 12 0 q6 3 12 0','#7EC6F0',2),
 jeep:()=>shd(32,58,26,2.4)+R(6,30,52,16,'#E8B84A',5)+P('M14 30 L20 18 H44 L48 30Z','#D8A83A')+R(22,21,10,8,'#E4F8FF',1.6)+R(34,21,10,8,'#E4F8FF',1.6)+C(18,48,7,'#5A4A6A')+C(46,48,7,'#5A4A6A')+C(18,48,3,'#C8C0D8')+C(46,48,3,'#C8C0D8')+R(54,32,6,8,'#5A4A6A',2)+hi(14,33,6,1.4,.5),
 suitcase:()=>shd(32,60,20,2.4)+R(24,8,16,8,'none',4,' stroke="#8A5A3A" stroke-width="3"')+R(12,14,40,40,'#FF8A80',6)+R(12,14,40,40,'#FFFFFF',6,' opacity=".1"')+R(20,14,4,40,'#E2635C')+R(40,14,4,40,'#E2635C')+C(32,30,6,'#FFCB4D')+P(star5(32,30,4),'#FFFFFF')+C(18,56,2.6,'#5A4A6A')+C(46,56,2.6,'#5A4A6A')+hi(16,20,2.4,5,.4),
 ticket:()=>shd(32,52,22,2.4)+P('M8 18 H56 V28 Q52 32 56 36 V46 H8 V36 Q12 32 8 28Z','#FFE08A')+SL('M42 20 V44','#E8B84A',1.4,' stroke-dasharray="2 2"')+P(star5(50,32,4),'#FF9AB8')+SL('M14 26 h20 M14 32 h16 M14 38 h20','#E8B84A',1.8),
 coin1:coin(11,'#E8B878','#B07E3A'),coin5:coin(13.6,'#E4E4EE','#A8A8C0'),coin10:coin(15.6,'#DCDCE8','#9A9AB4'),coin50:coin(18,'#FFD86A','#D8A830'),
 maple:()=>shd(32,58,16,2.2)+T(32-4800*.0118,6-400*.0118,.0118,P(MAPLE,'#E8503A'))+hi(26,20,3,1.6,.4,-30),
 gear:()=>{let s=shd(32,58,18,2.4);let t='';for(let i=0;i<10;i++)t+=R(-4,-24,8,8,'#F2B840',2,` transform="rotate(${i*36})"`);return s+T(32,32,1,t+C(0,0,19,'#FFCB4D')+C(0,0,7,'#C8902A')+C(0,0,4,'#FFE8A0')+hi(-7,-8,5,2.6,.5,-30))},
 hello:()=>shd(32,58,20,2.4)+P('M10 14 H54 Q58 14 58 18 V40 Q58 44 54 44 H26 L16 54 L18 44 H10 Q6 44 6 40 V18 Q6 14 10 14Z','#FFFFFF')+C(22,29,3,'#FF9AB8')+C(32,29,3,'#FFCB4D')+C(42,29,3,'#7EC6F0')
};

/* ---- h_p2：寵物奇異鳥、衣服 2 套、房間佈置 2 樣、章節圓章（介面照第九季 S51／PET51） ---- */
const S56X={};
/* 1. 寵物 PET56.kiwi30（120×120，viewBox 0 -6 120 120；坐著、頭在 .pbhead；部位 class 給 2.8 走路系統用） */
const KW={c:'#A8805A',c2:'#7E5A3A',bk:'#F2C890',ft:'#F2B066'};
const fluff=(cx,cy,rx,ry,c,k=22,a0=200,a1=520)=>{let d='';for(let i=0;i<=k;i++){const a=(a0+(a1-a0)*i/k)*D2R;d+=C(cx+rx*Math.cos(a),cy+ry*Math.sin(a),(i%2?3:3.8),c)}return d};
const kwHead=(g,mood)=>{let h=`<g class="pbhead k30hd" style="transform-box:fill-box;transform-origin:30% 80%">`+fluff(86,44,15,15,KW.c,16,150,390)+C(86,44,16,`url(#${g}h)`)+hi(80,36,5,2.6,.45,-20)+(window.P9&&P9.ON()?P9.kwHeadIn():SL('M78 30 l-2 -4 M84 28 l0 -4 M90 29 l2 -4','#8E6A46',1.2,' opacity=".7"'));
 if(mood==='sleep')h+=SL('M79 45 q3.4 2.6 6.8 0 M90 44 q3.4 2.6 6.8 0','#3A2A2A',1.6);
 else if(mood==='happy')h+=happyEyes(82,93,44,2.8,'#2A1E36');
 else h+=window.P9&&P9.ON()?P9.eyes([[81.8,44.2,4,4.7],[93,43.6,3.6,4.4]]):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(81.6,44,3,3.4)}${eye(92.6,43.6,2.8,3.2)}</g>`;
 if(window.P9&&P9.ON())h+=P9.bl(76.8,51.6,4.4,2.9)+P9.bl(98,50.8,3.6,2.5)+P9.kwBeak();else h+=cheek(77,51,3.2,.7)+cheek(97.6,50,2.8,.7)+P('M95 48 Q99 46 101.4 49 L114.6 64.6 Q115.4 66.6 113.6 66.4 L111.6 65.8 L98 52Z',KW.bk)+C(114,66,2.6,KW.bk)+C(113.4,65.2,.9,'#FFFFFF',' opacity=".6"')+SL('M97.6 50.4 L112 64.4','#E8B070',.9);
 return h+'</g>'};
const kwDefs=g=>`<defs>${rg(g+'b',[[0,lt(KW.c,.3)],[.6,KW.c],[1,KW.c2]],.38,.3,.8)}${rg(g+'h',[[0,lt(KW.c,.35)],[.6,KW.c],[1,KW.c2]],.38,.3,.8)}</defs>`;
const kwFoot=(x,dir)=>window.P9&&P9.ON()?P9.kwFoot(x,dir):SL(`M${x} 88 L${x+dir} 104 M${x+dir} 104 l-6 2.4 M${x+dir} 104 l5.6 2 M${x+dir} 104 l0 4`,'#F2B066',3.4);
function kwSit(mood,o={}){const g=uid('kw');let s=kwDefs(g)+shd(58,110,38,4.6,.16);
 s+=`<g class="k30legA" style="transform-box:fill-box;transform-origin:50% 0%">${kwFoot(46,-2)}</g><g class="k30legB" style="transform-box:fill-box;transform-origin:50% 0%">${kwFoot(66,2)}</g>`;
 s+=`<g class="pbbody">`+fluff(56,70,34,25,'#93704E',30,0,360)+E(56,70,34,25,`url(#${g}b)`)+(window.P9&&P9.ON()?P9.kwFeather():'');if(!(window.P9&&P9.ON()))for(let i=0;i<12;i++)s+=SL(`M${28+(i%4)*14} ${56+Math.floor(i/4)*11} l2.6 4 M${31+(i%4)*14} ${56+Math.floor(i/4)*11} l2.4 4.6`,dk(KW.c,.14),1.1,' opacity=".55"');
 s+=E(58,80,18,9,lt(KW.c,.28),' opacity=".6"')+`<g class="k30wg" style="transform-box:fill-box;transform-origin:20% 20%">${E(70,66,6,10,KW.c2,' transform="rotate(-25 70 66)"')}</g>`+hi(40,54,8,3,.3,-20)+'</g>';
 s+=kwHead(g,mood);if(o.extra)s+=o.extra;return s}
function kwCurl(){const g=uid('kwc');return kwDefs(g)+shd(60,110,40,4.6,.16)+fluff(56,90,38,20,'#93704E',30,180,360)+E(56,90,38,20,`url(#${g}b)`)+(window.P9&&P9.ON()?P9.kwNap():'')+`<g transform="translate(-10 42)">${kwHead(g,'sleep')}</g>`+`<g class="rd4tw">${P(star5(92,58,4),'#FFF2A8')}</g>`}
const PSVG56=(c,a='',vb='0 -6 120 120')=>`<svg viewBox="${vb}" ${a||''} aria-hidden="true" data-pk="kiwi30">${c}</svg>`;
const SPK=(x,y,r)=>P(star5(x,y,r),'#FFF2A8');
function kwPose(act,a=''){
 if(act==='sleep')return PSVG56(kwCurl(),a);
 if(act==='eat')return PSVG56(kwSit('happy',{extra:`<g transform="translate(100 100)"><ellipse cx="0" cy="4" rx="14" ry="5" fill="#C8CCD8"/><path d="M-12 0 Q0 9 12 0 L10 -4 H-10Z" fill="#7EC6F0"/>${[-6,0,6].map(x=>C(x,-5,3,'#9ACB4A')).join('')}</g>`}),a);
 if(act==='play')return PSVG56(kwSit('happy',{extra:`<g transform="translate(22 70)">${C(0,0,9,'#FF8A80')}${SL('M-9 0 Q0 5 9 0','#FFFFFF',2)}</g><g class="rd4tw">${SPK(18,46,4)}</g>`}),a);
 if(act==='bath')return PSVG56(kwSit('happy',{extra:[[66,22,7],[86,16,8],[104,30,6],[30,50,6],[20,72,5]].map(([x,y,r],k)=>`<g class="rd4bob" style="animation-delay:${k*.3}s">${C(x,y,r,'#E8F8FF',' opacity=".85" stroke="#9AD8F2" stroke-width="1"')}${C(x-r*.35,y-r*.35,r*.3,'#FFFFFF')}</g>`).join('')}),a);
 if(act==='brush')return PSVG56(kwSit('happy',{extra:`<g class="rd4tw">${[[60,22,5],[108,30,4],[24,56,4]].map(([x,y,r])=>SPK(x,y,r)).join('')}</g>`}),a);
 return PSVG56(kwSit('normal'),a)}
const PET56={kiwi30:(a='')=>PSVG56(kwSit('normal'),a),anchor:{h:[86,26],n:[82,60],s:.8},anchorAt:()=>({h:[86,26],n:[82,60],s:.8}),p19:{hd:'pb',pv:[84,56]},
 preview:(st,a='')=>PSVG56(kwSit('normal'),a),pose:kwPose,
 rig:{view:'side',face:'R',gait:'walk2',cx:58,ground:108,wrap:[['legA','.k30legA'],['legB','.k30legB'],['head','.k30hd'],['wingR','.k30wg']]}};
G.PET56=PET56;G.PET56_NAME={kiwi30:'奇異鳥'};

/* 2. 衣服（公主 120×172；王子 jacket；照 S51 的 JK／PAT／BOOT／BJ／BS 掛法） */
const sleeveL=(col,edge,cuff)=>{const sl=d=>SL(d,edge,9.6)+SL(d,col,8.2);return sl('M41 85 Q34.4 99 37 107.4')+sl('M79 85 Q85.8 99 84 107.4')+SL('M37.4 90.4 Q34.6 98 35.6 104 M82.6 90.4 Q85.6 98 84.8 104','#FFFFFF',1.4,' opacity=".6"')+P('M31.6 101.6 Q37 99.6 42.4 101.6 L42 105.6 Q37 104 32 105.6Z M78.6 101.6 Q84 99.6 89.4 101.6 L89 105.6 Q84 104 79 105.6Z',cuff)};
const suitcaseS=(x,y)=>T(x,y,1,R(-8,-18,16,18,'#FF8A80',4)+R(-4,-22,8,5,'none',2,' stroke="#C8604A" stroke-width="1.6"')+R(-8,-11,16,2.4,'#E2635C')+P(star5(0,-14,3),'#FFE08A')+C(-5,1,1.6,'#5A4A6A')+C(5,1,1.6,'#5A4A6A')+hi(-5,-15,1.4,3,.45));
const RIB=['#FF7A8A','#FFCB4D','#6CC46A','#5AB4F0','#B48CF0'];
const S56DRESS={traveler30:{shape:'short',c:'#E8C896',l:'#F6E2BC',dk:'#C8A070',pat:'s56trav',pc:'#B8885A',idol:{s51:'trav30',sl:'#E8C896',se:'#C8A070',sh:'#9A6A42'}},
 fest30:{shape:'short',c:'#B8A4F4',l:'#E2D8FF',dk:'#9480DC',pat:'s56fest',pc:'#FFCB4D',idol:{s51:'fest30',sl:'#FFE08A',se:'#E8B840',sh:'#F2B840'}}};
const S56BOY={b_traveler30:{n:'小旅行家風衣',k:'jacket',c:'#E8C896',l:'#F6E2BC',p:'#7A6A9A',s:'#9A6A42',s51:{t:'trav30'},chapter:56},
 b_fest30:{n:'世界朋友慶典服',k:'jacket',c:'#8A7AE8',l:'#C8BCFA',p:'#5A4AA8',s:'#F2B840',s51:{t:'fest30'},chapter:60}};
S56BOY.traveler30=Object.assign({},S56BOY.b_traveler30);S56BOY.fest30=Object.assign({},S56BOY.b_fest30);
const S56PAT={
 s56trav:(x,y,c,i)=>{if(i!==0)return '';return SL('M31 112 Q60 118 89 112','#B8885A',3)+[[52,120],[52,130],[68,120],[68,130]].map(([a,b])=>C(a,b,1.8,'#9A6A42')).join('')+SL('M30 136 Q60 144 90 136','#C8A070',1.6)},
 s56fest:(x,y,c,i)=>{if(i!==0)return '';let o='';RIB.forEach((cc,k)=>{o+=SL(`M${30+k*13} ${112} Q${34+k*13} ${126} ${28+k*14} ${140}`,cc,3.4,' opacity=".85"')});
  return o+[[40,124],[60,132],[80,122],[50,138],[72,140]].map(([a,b])=>P(star5(a,b,2.6),'#FFFFFF')).join('')}};
const S56JK={
 trav30:(g,D,J)=>{let o=sleeveL(J.sl,J.se,'#C8A070');
  o+=P('M45 78 Q60 82 75 78 Q78 90 76 104 H44 Q42 90 45 78Z',J.sl)+P('M52 77 L60 90 L68 77 L64 76 L60 84 L56 76Z','#FFFFFF')+P('M47 79 L52 77 L58 92 L50 90Z M73 79 L68 77 L62 92 L70 90Z',J.se);
  o+=R(44,97,32,4,'#9A6A42',2)+R(58,96.4,5,5.2,'#FFE08A',1.4)+[[54,86],[54,92],[66,86],[66,92]].map(([a,b])=>C(a,b,1.3,'#9A6A42')).join('')+P('M56 78 Q60 82 64 78 L66 82 Q60 86 54 82Z','#FF7A8A');
  return o},
 fest30:(g,D,J)=>{let o=sleeveL('#B8A4F4','#9480DC',J.sl);
  o+=P('M45 78 Q60 82 75 78 Q78 90 76 104 H44 Q42 90 45 78Z','#B8A4F4');RIB.forEach((cc,k)=>o+=SL(`M${47+k*2.6} ${78+k*.4} L${70+k*1.2} ${101}`,cc,2));
  return o+P(star5(52,88,4.4),'#FFE08A')+C(52,88,1.4,'#FFFFFF')+P(star5(70,82,2.4),'#FFFFFF')}};
const S56BOOT={
 trav30:J=>{const fy=166;return [52,66].map(x=>P(`M${x-4.6} ${fy-10} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,J.sh)).join('')+suitcaseS(88,fy+3)},
 fest30:J=>{const fy=166;return [52,66].map(x=>P(`M${x-4.6} ${fy-6} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,'#F2B840')+P(star5(x+2,fy-2,2),'#FFFFFF')).join('')}};
const S56BJ={
 trav30:(g,F,J)=>P('M52 76 L60 92 L68 76 L64 75 L60 86 L56 75Z','#FFFFFF')+P('M44 78 L52 76 L58 96 L46 92Z M76 78 L68 76 L62 96 L74 92Z','#C8A070')+R(40,100,40,5,'#9A6A42',2.4)+R(57,99.4,6,6.2,'#FFE08A',1.6)
  +[[53,88],[53,96],[53,110],[67,88],[67,96],[67,110]].map(([a,b])=>C(a,b,1.6,'#9A6A42')).join('')+P('M55 76 Q60 80 65 76 L67 81 Q60 86 53 81Z','#FF7A8A')+suitcaseS(96,160),
 fest30:(g,F,J)=>RIB.map((cc,k)=>SL(`M${44+k*2.8} ${77+k*.4} L${72+k*1.4} ${112}`,cc,2.4)).join('')+P(star5(52,92,5),'#FFE08A')+C(52,92,1.6,'#FFFFFF')+P(star5(70,84,2.6),'#FFFFFF')+P(star5(66,106,2.4),'#FFFFFF')};
const S56BS={trav30:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z','#C8A070'),
 fest30:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z','#FFCB4D')};
try{const S51=G.S51;if(S51){['PAT','JK','BOOT','BJ','BS'].forEach(k=>{if(!S51[k])S51[k]={}});Object.assign(S51.PAT,S56PAT);Object.assign(S51.JK,S56JK);Object.assign(S51.BOOT,S56BOOT);Object.assign(S51.BJ,S56BJ);Object.assign(S51.BS,S56BS)}}catch(e){console.log('s56 dress',e)}

/* 3. 房間佈置：世界地圖牆（蓋過章的國家會亮）、紀念品架（各章小客人送的東西） */
const stamped=()=>{try{return G.PASS30?G.PASS30.list():[]}catch(e){return []}};
const MAPPT={tw:[78,40],vn:[73,42],th:[70,43],in:[63,40],jp:[83,34],gb:[46,22],de:[50,23],es:[45,30],fr:[47,26],it:[51,28],ca:[18,20],mx:[16,38],br:[30,56],us:[20,30],ke:[56,50],ma:[44,34],eg:[54,36],au:[82,62],nz:[92,70]};
const ROOMART={
 worldmap30:()=>{const g=uid('wm');const on=new Set(stamped());let s=`<defs>${lg(g,[[0,'#D6EEFF'],[1,'#A8D8F6']])}</defs>`+R(2,2,96,76,'#E8C898',6)+R(6,6,88,68,`url(#${g})`,4);
  s+=P('M10 18 Q20 10 30 14 Q32 26 22 34 Q16 40 20 46 Q12 44 10 34Z M26 48 Q34 50 34 60 Q30 70 26 72 Q22 62 24 54Z M42 18 Q52 14 56 20 Q52 26 46 26Z M44 30 Q56 28 60 38 Q60 52 52 58 Q46 50 44 40Z M58 18 Q76 14 88 22 Q86 34 74 40 Q66 44 60 34Z M76 58 Q86 54 88 62 Q84 68 76 66Z M90 66 L94 72 L90 74Z','#9ED27A');
  Object.entries(MAPPT).forEach(([k,[x,y]])=>{const lit=on.has(k);s+=lit?`<g class="rd4tw" style="animation-duration:2.4s">${C(x,y,5.4,'#FFE27A',' opacity=".45"')}</g>`+P(star5(x,y,3.6),'#FFC94A'):C(x,y,1.8,'#FFFFFF',' opacity=".8"')});
  return s+hi(16,10,8,1.6,.5)},
 shelf30:()=>{const g=uid('sf');let s=`<defs>${lg(g,[[0,'#E8C090'],[1,'#C89868']])}</defs>`+R(6,6,88,90,`url(#${g})`,6)+R(10,10,80,82,'#FFF4E0',4)+R(10,48,80,5,'#C89868')+R(10,86,80,5,'#C89868');
  const it=[['bt30_elephant',14,16],['clk30_cuckoo',40,14],['rm30_friends',64,16],['cr30_passport',16,56],['col30_59',42,56]];
  const has=id=>{try{return !!(G.G25&&G.G25.has(id))}catch(e){return false}};
  it.forEach(([id,x,y])=>{if(!has(id))return;let a='';try{a=G.G25ART[id](64)}catch(e){}if(a)s+=a.replace(/^<svg[^>]*viewBox="([^"]+)"[^>]*>/,`<svg x="${x}" y="${y}" width="24" height="30" viewBox="$1" preserveAspectRatio="xMidYMax meet">`)});
  stamped().slice(0,3).forEach((c,i)=>{const st=STAMP(c);s+=st.replace(/^<svg[^>]*>/,`<svg x="${66+i*7}" y="${58+(i%2)*4}" width="18" height="18" viewBox="0 0 100 100">`)});
  return s+P(star5(84,30,3),'#FFE08A')+hi(16,20,2,18,.3)}};
const ROOM_NAME={worldmap30:'世界地圖牆',shelf30:'紀念品架'};
const ROOMVB={worldmap30:'0 0 100 80',shelf30:'0 0 100 100'};
const ROOMPOS={worldmap30:[108,28,72],shelf30:[748,128,48]};   // 地圖牆：書架上面的空牆（不蓋城堡畫、窗戶、時鐘）；紀念品架：窗簾右邊的空牆
S56X.ROOM={worldmap30:()=>svgW(ROOMVB.worldmap30,ROOMART.worldmap30()),shelf30:()=>svgW(ROOMVB.shelf30,ROOMART.shelf30())};
S56X.ROOM_NAME=ROOM_NAME;S56X.ROOMPOS=ROOMPOS;
S56X.roomPlace=(id,x,y,w)=>{if(!ROOMART[id])return '';const p=(x==null)?ROOMPOS[id]:[x,y,w||ROOMPOS[id][2]];const vb=ROOMVB[id].split(' ').map(Number);const h=Math.round(p[2]*vb[3]/vb[2]);
 return `<svg class="s10rm s56rm s10rm-${id}" data-id="${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${h}" viewBox="${ROOMVB[id]}">${ROOMART[id]()}</svg>`};
S56X.roomThumb=id=>ROOMART[id]?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ROOMVB[id]}">${ROOMART[id]()}</svg>`:'';
S56X.DRESS=S56DRESS;S56X.BOY=S56BOY;S56X.DRESS_NAME={traveler30:'小旅行家風衣',fest30:'世界朋友慶典服'};
// S56.hook()：確定第九季的衣服掛勾已經掛上（JK／PAT／BOOT／BJ／BS 是動態查表，n30e 已經加進去）
const HOOK56=()=>{try{if(G.S51&&typeof G.S51.hook==='function')G.S51.hook()}catch(e){}};

/* 4. 章節圓章（大地圖、章節卡）：ART30.chic(ch) → 64×64 */
const CHIC={56:'vn',57:'gb',58:'ca',59:'ke',60:'au'};
const CHICC={56:'#FF9A6A',57:'#7A8AE8',58:'#E8604A',59:'#E8B84A',60:'#4EC0E8'};
const chic=ch=>{const k=CHIC[ch];if(!k)return '';const g=uid('cc');const L=(()=>{RAWL=0;return LAND[k]?LAND[k]():''})();
 return svgW('0 0 64 64',`<defs><clipPath id="${g}"><circle cx="32" cy="32" r="25"/></clipPath></defs>`+C(32,32,30,CHICC[ch])+C(32,32,26.4,'#FFFFFF')+`<g clip-path="url(#${g})">${T(32-36,32-30,.6,L.replace(/<rect x="4\.6"[^>]*\/>/,''))}</g>`+C(32,32,25,'none',` stroke="${CHICC[ch]}" stroke-width="1.6"`)+[0,1,2,3,4,5].map(i=>{const a=(i*60-90)*D2R;return P(star5(32+28.2*Math.cos(a),32+28.2*Math.sin(a),2),'#FFFFFF')}).join(''),'a30xchic')};

/* ---- y_export：掛到 window ---- */
const _has=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const ART30={
 CODES:CODES.slice(),NAME,FLAG_RATIO,
 flag,flagIn,
 land:k=>(typeof LAND!=='undefined'&&_has(LAND,k))?svgW('0 0 120 100',LAND[k](),'a30xland'):'',
 food:k=>(typeof FOOD!=='undefined'&&_has(FOOD,k))?svgW('0 0 100 100',FOOD[k](),'a30xfood'):'',
 friend:(id,pose)=>(typeof FR!=='undefined'&&_has(FR,id))?svgW('0 0 100 100',FR[id](pose||'stand'),'a30xfr a30x-'+id):'',
 friendIn:(id,pose)=>(typeof FR!=='undefined'&&_has(FR,id))?FR[id](pose||'stand'):'',
 scene:(k,W,H)=>{W=W||800;H=H||450;return (typeof BGS!=='undefined'&&_has(BGS,k))?`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="a30xscene" aria-hidden="true">${BGS[k](W,H)}</svg>`:''},
 stamp:k=>(typeof STAMP!=='undefined')?STAMP(k):'',
 obj:k=>(typeof OBJ!=='undefined'&&_has(OBJ,k))?svgW('0 0 64 64',OBJ[k](),'a30xobj'):'',
 chic:ch=>(typeof chic!=='undefined')?chic(ch):'',
 list:()=>({codes:CODES.slice(),flags:CODES.filter(c=>FL[c]),land:typeof LAND!=='undefined'?Object.keys(LAND):[],food:typeof FOOD!=='undefined'?Object.keys(FOOD):[],
   friends:typeof FR!=='undefined'?Object.keys(FR):[],scenes:typeof BGS!=='undefined'?Object.keys(BGS):[],stamps:typeof STAMP!=='undefined'?CODES.concat(['done']):[],obj:typeof OBJ!=='undefined'?Object.keys(OBJ):[]}),
 LAND_NAME:typeof LAND_NAME!=='undefined'?LAND_NAME:{},FOOD_NAME:typeof FOOD_NAME!=='undefined'?FOOD_NAME:{},FRIEND_NAME:typeof FR_NAME!=='undefined'?FR_NAME:{},OBJ_NAME:typeof OBJ_NAME!=='undefined'?OBJ_NAME:{}
};
G.ART30=ART30;
const S56=G.S56||{};S56.LIVE=true;if(typeof S56X!=='undefined')Object.assign(S56,S56X);if(typeof S56.hook!=='function')S56.hook=function(){try{if(typeof HOOK56==='function')HOOK56()}catch(e){console.log('S56.hook',e)}};
G.S56=S56;
if(typeof BGS!=='undefined'){G.BG56=Object.assign(G.BG56||{},BGS);
 G.BG56_CH={56:'market56',57:'square57',58:'falls58',59:'savanna59',60:'beach60'};
 G.BG56_OPEN={56:'airport56',57:'train57',58:'maple58',59:'boat59',60:'ship60'};
 G.BG56_STORY={56:['bay56','market56','taj56'],57:['square57','gears57','castle57'],58:['falls58','market58','rain58'],59:['boat59','savanna59','desert59'],60:['beach60','party60','ship60']};
 G.BG56_FIN='fin60'}
if(typeof FR!=='undefined'){const CH=G.CH56||{};Object.keys(FR).forEach(k=>{CH[k]={f:(e)=>FR[k](e==='talk'?'talk':'happy'),svg:(a,e)=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" ${a||''} aria-hidden="true">${FR[k](e==='talk'?'talk':'happy')}</svg>`}});G.CH56=CH;
 G.CH56_NAME={elephant56:'嘟嘟',owl57:'咕咕',beaver58:'木木',meerkat59:'望望',platypus60:'扁扁',kiwi30:'奇奇'}}
if(typeof CSS30!=='undefined'&&typeof document!=='undefined'){try{if(!document.getElementById('a30xcss')){const st=document.createElement('style');st.id='a30xcss';st.textContent=CSS30;(document.head||document.documentElement).appendChild(st)}}catch(e){}}

}catch(e){try{console.log("n30e_art",e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);
