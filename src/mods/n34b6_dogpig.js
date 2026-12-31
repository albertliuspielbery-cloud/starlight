/* ================= 3.3 小狗、小豬統一長相（n34b6_dogpig.js，B33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼 qa/v33/b33/src6/dogpig.js，用 qa/v33/b33/tools/asm6.py 組成，不要直接改。
 * 圖鑑、闖關、小客人、明信片、故事、書、答案卡、對話、小遊戲、英文單字卡、牙醫裡的小狗、小豬都換成圖鑑那一隻（顏色、耳朵、頭身比例）。寵物（柴犬、柯基、小狗、小豬…）不動。
 * 有工作的保留衣服：消防員小狗、警察小狗、公車司機小豬、麵包師傅小豬、店長小豬、消防隊的斑斑。window.__dp33off=1（載入前）看原本的樣子。不改玩法、台詞、存檔。 */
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

/* ---- 1. 一隻小狗、一隻小豬：長相照圖鑑（ART33.kid 的 puppy／piglet：顏色、垂耳／尖耳、頭身比例），每個姿勢都用這一張 ----
 * 拼法跟 n25h 的圓潤全身一樣（腳 M41 84、手 M35 60、頭 g.g25head），轉盤遊戲（n33a2）拆關節還拆得動。class 有 nk33＝脖子已經接好，n33d2 不會再補一次。
 * o：{pose, fit 衣服, rig 給拆關節用（手放在身體旁邊）, hands [[左],[右]], coat/vest/apron/shawl/bag/cane/glasses/cheek/band/scarf/cap/prop/front/outfit（舊的畫法會給的）} */
const DPC={dog:{c:'#F2DCC0',c2:'#D8B890',cl:'#7EC6F0',er:'#B8885A',ns:'#5A3A3A'},pig:{c:'#FFC8D4',c2:'#EFA2B6',cl:'#FF9AB8',ns:'#C86A84'}};
const HP={stand:[[33,76.6],[67,76.6]],down:[[33,76.6],[67,76.6]],wave:[[33,76.6],[76.4,44]],up:[[20,40],[80,40]],hold:[[43,68],[57,68]],point:[[33,76.6],[82,53]],side:[[33,76.6],[72,70]],hug:[[57,64],[43,62]],hip:[[31,70],[69,70]],mic:[[33,76.6],[56.4,48]],clap:[[47,66],[53,66]],push:[[40,72],[60,72]],stop:[[33,76.6],[74,50]],sad:[[46,75],[54,75]]};
const BDP='M37 53 Q40 45 50 45 Q60 45 63 53 Q71 58 70.6 71 Q70.4 88.4 50 88.8 Q29.6 88.4 29.4 71 Q29 58 37 53Z';
const starB=(x,y,r,c='#FFD24D')=>P(star5(x,y,r),c);
// 衣服：身體上的（bd）、袖子顏色（sl）、褲子和鞋子（pt、sh）、帽子（ht，畫在頭那一組，頭頂 y≈20）
const FIT={
 plain:(D,u)=>({bd:P('M22 66.6 H38.4 V40 H43.8 V62.6 Q50 68.4 56.2 62.6 V40 H61.6 V66.6 H78 V96 H22Z',`url(#${u}c)`)+SL('M43.8 62.6 Q50 68.4 56.2 62.6',lt(D.cl,.45),1.6)+hi(34.6,73,1.8,6,.3)+hi(40.2,55,1,4,.35)}),
 fire:(D,u)=>({sl:'#FFC34D',pt:'#F29A2E',sh:'#5A4A6A',bd:`<defs>${lg(u+'f',[[0,'#FFCB5C'],[1,'#F29A2E']])}</defs>`+P('M22 40 H78 V96 H22Z',`url(#${u}f)`)+SL('M42 53.6 L50 61 L58 53.6','#E08A20',2)+SL('M28 70 H72 M28 78.4 H72','#EEF2FA',3.2,' opacity=".96"')+SL('M50 61 V88','#E08A20',1.2)+[66,74.2,83].map(y=>C(52.6,y,1.1,'#C9781A')).join(''),
  ht:`<defs>${lg(u+'r',[[0,'#FF7A7A'],[1,'#E04848']])}</defs>`+P('M31.6 27.6 Q31.6 12.4 50 11.6 Q68.4 12.4 68.4 27.6 Q73.4 28.4 75 31 Q62 33.6 50 31.8 Q38 33.6 25 31 Q26.6 28.4 31.6 27.6Z',`url(#${u}r)`)+SL('M50 12 V26','#FF9A9A',2.6)+P('M45 17.6 h10 v7.6 q-5 2.6 -10 0Z','#FFD24D')+starB(50,21.4,2.8,'#FFF3B0')+SL('M36 19 Q38.6 15 43.4 13.8','#fff',1.6,' opacity=".7"')}),
 fire46:(D,u)=>{const f=FIT.fire(D,u);return Object.assign(f,{sl:'#E8B84A',pt:'#5A5C74',bd:f.bd.replace('#FFCB5C','#F0C65E').replace(/#F29A2E/,'#D9A236')})},
 police:(D,u)=>({sl:'#9EC0F2',pt:'#3E62B0',sh:'#2E3E7A',bd:P('M22 40 H78 V96 H22Z','#9EC0F2')+`<defs>${lg(u+'p',[[0,'#4E74C4'],[1,'#34549C']])}</defs>`+P('M22 40 H41 L50 64 L59 40 H78 V96 H22Z',`url(#${u}p)`)+P('M44.6 52.4 L50 57.6 L55.4 52.4 L53.6 50 H46.4Z','#FFFFFF',' opacity=".9"')+SL('M28 73 H72','#E4F06A',2.8)+starB(59.4,65.4,3)+SL('M50 64 V88','#2E4A8C',1.1)+[69,78.6,84].map(y=>C(52.4,y,1,'#FFD24D')).join(''),
  ht:`<defs>${lg(u+'q',[[0,'#5A80D0'],[1,'#34549C']])}</defs>`+P('M31 24.4 Q28.6 13 50 12.4 Q71.4 13 69 24.4Z',`url(#${u}q)`)+R(32,22.4,36,4.6,'#26407C',2)+P('M36.4 26.6 Q50 32.6 63.6 26.6 Q59 30.4 50 30.8 Q41 30.4 36.4 26.6Z','#1E3264')+C(50,18.2,3.2,'#FFD24D')+starB(50,18.2,2,'#FFF3B0')+SL('M36.6 18.4 Q39 15.4 44 14.8','#fff',1.5,' opacity=".5"')}),
 bus:(D,u)=>({sl:'#BFE0FF',pt:'#4A5A9A',sh:'#4A4E7A',bd:P('M22 40 H78 V96 H22Z','#DDF0FF')+`<defs>${lg(u+'v',[[0,'#5A74C4'],[1,'#3E54A0']])}</defs>`+P('M22 40 H41.4 L50 72 L58.6 40 H78 V96 H22Z',`url(#${u}v)`)+P('M44.6 55.6 L50 58.6 L44.6 61.6Z M55.4 55.6 L50 58.6 L55.4 61.6Z','#FF7A9A')+C(50,58.6,1.5,'#FF5F86')+[74,81.6].map(y=>C(53,y,1.15,'#FFD24D')).join(''),
  ht:`<defs>${lg(u+'k',[[0,'#5A74C4'],[1,'#3E54A0']])}</defs>`+P('M32.4 24.6 Q31.6 13 50 12.4 Q68.4 13 67.6 24.6Z',`url(#${u}k)`)+R(31.6,22.2,36.8,4.6,'#2E3E7A',2)+P('M36 26.6 Q50 32.4 64 26.6 Q59 30.2 50 30.6 Q41 30.2 36 26.6Z','#26346A')+R(45.4,15.6,9.2,5.2,'#FFD24D',1.8)+SL('M47.6 18.2 h4.8','#FFF3B0',1.2)+SL('M36.6 18.6 Q39 15.4 44 14.6','#fff',1.5,' opacity=".55"')}),
 baker:(D,u)=>({sl:'#FFFFFF',sh:'#8A5A3A',bd:P('M22 40 H78 V96 H22Z','#FFF6EE')+P('M36 66 H64 L66 96 H34Z','#FF9AB8')+SL('M36.6 66.4 H63.4','#FFD2DE',2)+SL('M30 72 H36 M64 72 H70','#FF9AB8',2)+P('M44 74 h12 v5 q0 3.6 -6 3.6 q-6 0 -6 -3.6Z','#FFC4D4')+SL('M43 53 Q50 58.4 57 53','#E8DCD0',1.4),
  ht:P('M36 26 Q27.6 23.4 30.2 15.6 Q33.4 9 40.2 12 Q44 4.6 51.4 6.6 Q57.8 4.6 61 11.6 Q69 10.4 70 18 Q70.2 24 64 26Z','#FFFFFF')+SL('M42 20 V14 M50 20 V11.4 M58 20 V14','#E4E0EE',1.3)+R(35.6,21.4,28.8,6.6,'#F6F2FA',2.4)+SL('M36.6 27 H63.4','#DCD4E8',1)}),
 shop:(D,u)=>({sl:'#FFFFFF',sh:'#8A5A3A',bd:P('M22 40 H78 V96 H22Z','#FFF8EC')+SL('M41.4 50 L42.6 62 M58.6 50 L57.4 62','#3FA56C',3.4)+P('M39 60.6 H61 L63 66.6 Q68 67.4 72 70 V96 H28 V70 Q32 67.4 37 66.6Z','#4DBB7C')+SL('M39.4 61.6 H60.6','#A8E6C0',1.6)+P('M42.6 73 h14.8 v6 q0 4.4 -7.4 4.4 q-7.4 0 -7.4 -4.4Z','#7FD6A2')+starB(50,77.4,2.8)}),
};
const FCAT={fire:'dog',police:'dog',bus:'pig',baker:'pig',shop:'pig'};
function DP(k,o={}){if(window.CAST5&&CAST5.wired&&!o.old)try{const q=Object.assign({},o,{fit:o.fit||(o.D?'fire46':'plain')});if(o.outfit||o.sleeve)q.outfit='';if(!CAST5.HP[q.pose])q.pose='stand';if(['mic','side','stop','point'].includes(q.pose)&&!q.hands)q.hands=HP[q.pose].map((h,i)=>i?h:[28.4,75.6]);if(o.prop)q.grip={hold:3,side:2,wave:2,push:3}[q.pose]||0;return CAST5.bodyFit(o.D?'firedog46':k,q.pose,q)}catch(e){console.log('dp c5',k,e)}const D=o.D||DPC[k]||DPC.dog,dog=k!=='pig',u=uid('dp'),pose=HP[o.pose]?o.pose:'stand',{c,c2}=D;const F=(FIT[o.fit]||FIT.plain)(D,u);
 const sl=o.coat||o.sleeve||F.sl||c,pt=F.pt||c2,sh=F.sh||dk(c2,.12);
 let s=`<defs><radialGradient id="${u}g" gradientUnits="userSpaceOnUse" cx="44" cy="26" r="64">${stops([[0,lt(c,.34)],[.34,c],[1,c2]])}</radialGradient>${lg(u+'c',[[0,lt(D.cl,.12)],[1,dk(D.cl,.16)]])}<clipPath id="${u}b"><path d="${BDP}"/></clipPath></defs><ellipse cx="50" cy="95.4" rx="21" ry="3" fill="#3A2A5A" opacity=".16"/>`;
 if(o.bag)s+=R(26,52,48,32,o.bag,9)+R(28,54,10,20,'#fff',4,' opacity=".25"');
 s+=dog?`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 100%">${SL('M64 82 Q75 78 73 67',D.tl||c,4.2)}</g>`:SL('M67 81 q7.4 -1.6 5.6 -7 q-3.6 -2.6 -4.4 1.6',c2,2.3);
 // 腳
 s+=`<path d="M41 84 V90" transform="translate(3 0)" stroke="${pt}" stroke-width="8.2" stroke-linecap="round"/><path d="M59 84 V90" transform="translate(-3 0)" stroke="${pt}" stroke-width="8.2" stroke-linecap="round"/><ellipse cx="43.4" cy="92.2" rx="6" ry="3.1" fill="${sh}"/><ellipse cx="56.6" cy="92.2" rx="6" ry="3.1" fill="${sh}"/>`+hi(41.4,91.2,1.9,.8,.35)+hi(54.6,91.2,1.9,.8,.35);
 if(o.rig){const i=s.indexOf('<path d="M41 84 V90"');s=s.slice(0,i)+`<path d="M41 84 V90" stroke="${pt}" stroke-width="8.2" stroke-linecap="round"/><path d="M59 84 V90" stroke="${pt}" stroke-width="8.2" stroke-linecap="round"/><ellipse cx="40" cy="91.6" rx="7" ry="3.8" fill="${sh}"/><ellipse cx="60" cy="91.6" rx="7" ry="3.8" fill="${sh}"/>`+hi(37.8,90.4,2.2,1,.4)+hi(57.8,90.4,2.2,1,.4)}
 const W=7,arm1=(i,h)=>{const x0=i?65:35,[x,y]=h;return `<path d="M${x0} 60 L${n(x)} ${n(y)}" stroke="${sl}" stroke-width="${W}" stroke-linecap="round"/><circle cx="${n(x)}" cy="${n(y)}" r="4.1" fill="${c}"/><circle cx="${n(x-1.2)}" cy="${n(y-1.3)}" r="1.1" fill="#fff" opacity=".6"/>`};
 const arm2=(i,h)=>{const x0=i?65:35,[x,y]=h,mx=(x0+x)/2+(i?2.4:-2.4),my=(60+y)/2+1.4;return `<path d="M${x0} 60 Q${n(mx)} ${n(my)} ${n(x)} ${n(y)}" stroke="${sl===c?`url(#${u}g)`:sl}" stroke-width="${W}" stroke-linecap="round" fill="none"/><circle cx="${n(x)}" cy="${n(y)}" r="4.1" fill="${c}"/><circle cx="${n(x-1.2)}" cy="${n(y-1.3)}" r="1.1" fill="#fff" opacity=".6"/>`};
 if(o.rig)s+=arm1(0,[28.4,75.6])+arm1(1,[71.6,75.6]);
 s+=P(BDP,`url(#${u}g)`)+(window.A5&&A5.on()&&!RIG?`<path d="M61 52C68 58 71 68 69 80L62 90H78V50Z" clip-path="url(#${u}b)" fill="${dk(c2,.3)}" opacity=".16"/>`:'')+(D.sp?D.sp(1):'')+`<g clip-path="url(#${u}b)">${F.bd}${o.coat?P('M22 40 H78 V96 H22Z',o.coat)+SL('M50 54 V88',o.trim||'#9FC8F0',1.4)+(/FFD24D/i.test(o.trim||'')?SL('M28 72 H72 M29 80 H71',o.trim,3):'')+SL('M41 53 L50 62 L59 53',o.trim||'#9FC8F0',1.6):''}${o.vest?P('M22 40 H40 L42 60 V96 H22Z M78 40 H60 L58 60 V96 H78Z M40 74 H60 V96 H40Z',o.vest)+SL('M28 72 H72 M29 80 H71','#F4F8FF',2.6,' opacity=".95"'):''}${o.apron?P('M40 58 H60 L63 90 H37Z',o.apron)+SL('M40 58 Q50 54 60 58','#fff',1.4)+SL('M44 69 H56','#fff',1.2,' opacity=".7"'):''}</g>`;
 if(o.shawl)s+=P('M34 54 Q50 72 66 54 Q64 64 50 69 Q36 64 34 54Z',o.shawl)+C(50,66,2,'#FFE27A');
 if(o.bag)s+=SL('M38 54 Q36 66 37 76 M62 54 Q64 66 63 76',o.bag,3);
 if(o.outfit)s+=o.outfit;
 const H=o.hands||HP[pose];
 if(!o.rig){if(pose==='wave')s+=arm2(0,H[0])+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm2(1,H[1])}</g>`+(o.nomo?'':`<g opacity=".75">${SL('M82.4 37 q4 5 2 11 M86.4 34 q5 7 2 15','#FFC24D',1.6)}</g>`);else s+=arm2(0,H[0])+arm2(1,H[1])}
 if(o.item)s+=o.item;if(o.prop){s+=o.prop;if(pose!=='wave')s+=H.map(([x,y])=>C(x,y,3.7,c)+hi(x-1.1,y-1.2,1,.8,.6)).join('')}if(o.front)s+=o.front;
 if(o.cane)s+=SL(`M${H[1][0]} ${H[1][1]} V93 M${H[1][0]} ${H[1][1]} q0 -5 -4.5 -5`,'#8A5A3A',2.4);
 // 頭（跟圖鑑一樣：半徑 16，中心 50,36）
 const y=36;let h='';const A9=window.A5&&A5.on()&&!RIG&&!o.old?A5:null;
 // 新畫風的頭（跟寵物小狗、小豬同一張臉）：帽子、圍巾、眼鏡照舊的位置放大一點點
 if(A9){const I=A9.Z.mk(),q=.64,hd=A9.HEAD[dog?'dog':'pig'](I,o.closed?'closed':o.happy?'happy':(pose==='wave'||pose==='up'||pose==='clap')&&!o.calm?'open':'');
  h=`<g transform="translate(${n(50-50*q)} ${n(34.4-40*q)}) scale(${q})">${hd}</g>`+(F.ht?`<g transform="translate(50 ${dog?30.2:31.4}) scale(1.12) translate(-50 -33.6)">${F.ht}</g>`:'');
  const hx=(o.glasses?`<g fill="none" stroke="#5A4A7A" stroke-width="2.6"><circle cx="38.8" cy="56" r="8.4"/><circle cx="61.2" cy="56" r="8.4"/><path d="M47.2 56 H52.8"/></g>`:'')+(o.cheek?E(71,67,11,9,'#FF8FA3',' opacity=".75"'):'')+(o.band?SL('M20 58 Q50 88 80 58','#FFFFFF',7,' opacity=".95"'):'');
  if(hx)h+=`<g transform="translate(20.2 3.4) scale(.596)">${hx}</g>`;
  if(o.scarf)h+=P('M37.6 50.4 Q50 57.6 62.4 50.4 L62.4 54.8 Q50 62 37.6 54.8Z',o.scarf)+P('M56 55.4 l3.4 11 l-5.4 1Z',o.scarf);
  if(o.cap||o.hat)h+=`<g transform="translate(50 20) scale(.94) translate(-50 -19)">${o.cap||''}${o.hat||''}</g>`;
  return s+`<g class="g25head nk33" style="transform-box:view-box;transform-origin:50px 52px">${I.def()}${h}</g>`}
 if(!dog)h+=P(`M36 ${y-9} L37 ${y-19} L45 ${y-13}Z M64 ${y-9} L63 ${y-19} L55 ${y-13}Z`,c2,` stroke="${c2}" stroke-width=".7" stroke-linejoin="round"`);
 h+=C(50,y,16,`url(#${u}g)`)+(D.sp?D.sp(0):'')+hi(44,y-9,4.4,2,.45,-20);
 if(F.ht&&dog)h+=F.ht;
 if(dog)h+=E(34,y-2,5,9,D.er,' transform="rotate(18 34 36)"')+E(66,y-2,5,9,D.er,' transform="rotate(-18 66 36)"')+E(50,y+6,7,5,lt(c,.4));
 h+=o.closed?SL(`M41.4 ${y} q2.6 2.2 5.2 0 M53.4 ${y} q2.6 2.2 5.2 0`,'#3A2A4A',1.5):o.happy?happyEyes(44,56,y,2.6):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,y,2.4,2.9)}${eye(56,y,2.4,2.9)}</g>`;
 h+=cheek(39.6,y+5,2.4,.6)+cheek(60.4,y+5,2.4,.6)+(dog?E(50,y+4,1.8,1.3,D.ns):E(50,y+5,4.4,3,c2)+C(48.6,y+5,.9,D.ns)+C(51.4,y+5,.9,D.ns));
 h+=(pose==='wave'||pose==='up'||pose==='clap')&&!o.calm?openM(50,y+8.2,2,1.7):smile(50,y+8.2,2,1.4,'#5A3A3A',1.1);
 if(F.ht&&!dog)h+=F.ht;
 // 舊畫法加在頭上的東西（座標是大頭的 100×100）：換到現在的頭
 const hx=(o.glasses?`<g fill="none" stroke="#5A4A7A" stroke-width="2.6"><circle cx="38.8" cy="56" r="8.4"/><circle cx="61.2" cy="56" r="8.4"/><path d="M47.2 56 H52.8"/></g>`:'')+(o.cheek?E(71,67,11,9,'#FF8FA3',' opacity=".75"'):'')+(o.band?SL('M20 58 Q50 88 80 58','#FFFFFF',7,' opacity=".95"'):'');
 if(hx)h+=`<g transform="translate(23.3 6.1) scale(.534)">${hx}</g>`;
 if(o.scarf)h+=P('M37.6 50.4 Q50 57.6 62.4 50.4 L62.4 54.8 Q50 62 37.6 54.8Z',o.scarf)+P('M56 55.4 l3.4 11 l-5.4 1Z',o.scarf);
 if(o.cap)h+=`<g transform="translate(50 22) scale(.86) translate(-50 -19)">${o.cap}</g>`;
 if(o.hat)h+=`<g transform="translate(50 22) scale(.86) translate(-50 -19)">${o.hat}</g>`;
 return s+`<g class="g25head nk33" style="transform-box:view-box;transform-origin:50px 52px">${h}</g>`}
const DPV=(k,o,ex)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="g25body g25${k} dp33"${ex||''}>${DP(k,o)}</svg>`;
const TWO={dog:1,pig:1};
/* ---- 2. 有名字、有工作的小狗小豬：衣服留著（只在牠自己的關卡和故事） ---- */
const LVF={dog:{'11-1':'fire','17-2':'police','17-8':'fire','25-2':'fire'},pig:{'11-2':'baker','17-1':'bus','21-1':'shop'}};
const CHF={dog:{11:'fire',17:'police',25:'fire'},pig:{11:'baker',17:'bus',21:'shop'}},STF={dog:{17:'police',25:'fire'},pig:{17:'bus',21:'shop'}};
const scr33=()=>{try{return String(S.screen||'')}catch(e){return ''}};
let STC=-1;   // 正在看哪一章的故事（從故事屋打開的時候 S.ch 不一定是那一章）
try{const _s=SCREENS.story19;if(typeof _s==='function')SCREENS.story19=function(a){STC=a&&a.c!=null?+a.c:(+S.ch||0);return _s.apply(this,arguments)}}catch(e){}
function fitNow(k){try{const sc=scr33();if(S.pmode&&sc!=='story19')return '';const ch=(+S.ch||0)+1;if(sc==='stage')return (LVF[k]||{})[ch+'-'+((+S.level||0)+1)]||'';
 if(sc==='story'||sc==='story19')return (STF[k]||{})[sc==='story19'&&STC>=0?STC+1:ch]||'';
 if(/^(chend|rest|theater93|finale)$/.test(sc))return (CHF[k]||{})[ch]||''}catch(e){}return ''}
// 小客人（第 11 章消防員小狗、第 17 章公車司機小豬）
const GFIT={dog:'fire',pig:'bus'};const HOME=/^(visit25|home29|living31|study31|room|pm32visit|bath24|pcbox25|title|album|play34)/;
/* ---- 3. 接到每一個拿圖的地方 ---- */
let RIG=0;try{const N=window.NECK33;if(N&&typeof N.raw==='function'){const _r=N.raw;N.raw=function(fn){RIG++;try{return _r.call(N,fn)}finally{RIG--}}}}catch(e){}
const G=window;
if(!G.__dp33off){
 {const B=G.G25BODY;if(B)Object.keys(TWO).forEach(k=>{if(typeof B[k]!=='function')return;const f=function(p){const sc=scr33();return DPV(k,{pose:p==='wave'?'wave':'stand',fit:sc==='stage'?fitNow(k):GFIT[k]})};f.__dp33=1;B[k]=f})}
 {const _r=G.roundBody;if(typeof _r==='function'){const f=function(k,pose,o){if(TWO[k])return DPV(k,Object.assign({},o&&o.item?{item:`<g transform="translate(50 70)">${o.item}</g>`}:{},{pose:pose||'stand',fit:RIG?'':fitNow(k),rig:!!RIG}));return _r.apply(this,arguments)};Object.keys(_r).forEach(p=>{try{f[p]=_r[p]}catch(e){}});f.__dp33=1;G.roundBody=f}}
 {const _f=G.ROUND26;if(typeof _f==='function'){const f=function(k,pose,o){if(TWO[k])return DPV(k,Object.assign({},o||{},{pose:pose||'down',fit:fitNow(k)}),' overflow="visible"');return _f.apply(this,arguments)};Object.keys(_f).forEach(p=>{try{f[p]=_f[p]}catch(e){}});G.ROUND26=f}}
 {const _f=G.ST26CRIT;if(typeof _f==='function')G.ST26CRIT=function(k,x,fy,s,o){if(!TWO[k]||G.__st26off)return _f.apply(this,arguments);o=o||{};const fl=o.flip?-1:1,sc=s*1.1,q=Object.assign({},o,{pose:o.pose||'down'});delete q.item;const it=o.item||'';
  return `<g transform="translate(${n(x)} ${n(fy)}) scale(${Math.round(sc*fl*100)/100} ${Math.round(sc*100)/100})"><svg x="-110" y="-207" width="220" height="220" viewBox="0 0 100 100" overflow="visible">${DP(k,q)}</svg>${it}</g>`}}
 {const _f=G.ST26FB;if(typeof _f==='function')G.ST26FB=function(k,o,cx,fy,h){if(!TWO[k]||G.__st26off)return _f.apply(this,arguments);const p=o&&o.pose==='up'?'up':o&&o.pose==='wave'?'wave':'down';return `<svg x="${n(cx-h*.5)}" y="${n(fy-h*.96)}" width="${n(h)}" height="${n(h)}" viewBox="0 0 100 100" overflow="visible">${DP(k,{pose:p})}</svg>`}}
 // 舊的「頭變全身」（量身高的積木題也用）：站直的那張剛好填滿 14～96.4，跟積木一樣高
 {const _f=G.fullBody;if(typeof _f==='function'){const f=function(k,o){if(!TWO[k])return _f.apply(this,arguments);if(typeof o==='string')o={pose:o};o=o||{};const tall=o.pose==='down'&&o.prop==='';const q={pose:o.pose||'wave',prop:o.prop,front:o.front,outfit:o.outfit,sleeve:o.sleeve,hat:o.hat,fit:fitNow(k)};
   const b=DP(k,q);return `<svg viewBox="0 0 100 100" class="fb1221 dp33" aria-hidden="true" overflow="visible">${tall?`<g transform="translate(50 96.4) scale(${k==='dog'?1.092:1.05}) translate(-50 -95.4)">${b}</g>`:b}</svg>`};G.fullBody=f;try{fullBody=f}catch(e){}}}
 // 第 16～21 章故事裡的公車司機小豬、警察小狗、店長小豬
 try{const H=G.CH1221,Q=G.PR1221;if(H&&Q){const W=b=>`<svg viewBox="0 0 100 100" class="fb1221 dp33" aria-hidden="true" overflow="visible">${b}</svg>`,wr=(k,f)=>{const _f=H[k];if(typeof _f!=='function')return;H[k]=function(){try{return W(f())}catch(e){return _f.apply(this,arguments)}}};
  wr('pig',()=>DP('pig',{pose:'hold',fit:'bus',prop:Q.wheel(50,73)}));wr('dog',()=>DP('dog',{pose:'stop',fit:'police',front:Q.whistle(44,66)+Q.baton(30,79,-24)}));wr('pig21',()=>DP('pig',{pose:'wave',fit:'shop'}))}}catch(e){console.log('dp33 ch1221',e)}
 // 明信片（第 11、17 章）：最後畫的那一組就是小客人
 try{const PC=G.G25PC||{},cf=PC.__cfg||{};[[11,'dog'],[17,'pig']].forEach(([ch,k])=>{const c=cf[ch],_f=PC[ch];if(!c||c.who!==k||typeof _f!=='function')return;PC[ch]=function(){const s=_f.apply(this,arguments);try{const re=new RegExp('<g transform="translate\\('+c.gx+'(?:\\.0+)? '+c.gy+'(?:\\.0+)?\\) scale\\(','g');let i=-1,q;while((q=re.exec(s)))i=q.index;if(i<0)return s;const j=s.indexOf('>',i)+1,r2=/<g\b[^>]*?(\/?)>|<\/g>/g;r2.lastIndex=i;let d=0,m,e=-1;while((m=r2.exec(s))){if(m[0]==='</g>'){if(--d===0){e=m.index;break}}else if(!m[1])d++}if(e<0)return s;return s.slice(0,j)+DP(k,{pose:'wave',fit:GFIT[k]})+s.slice(e)}catch(x){return s}}})}catch(e){console.log('dp33 pc',e)}
 /* ---- 4. 答案卡圖示：坐著的那一套，臉、耳朵、顏色跟圖鑑一樣 ---- */
 try{const D=DPC.dog,Q=DPC.pig;const gr=(id,c,c2)=>`<radialGradient id="${id}" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="${lt(c,.34)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
  const face=(x,y,dog,k=1)=>`<ellipse cx="${n(x-5.4*k)}" cy="${n(y-1)}" rx="${2.1*k}" ry="${2.6*k}" fill="#3A2A5C"/><circle cx="${n(x-4.7*k)}" cy="${n(y-2)}" r="${.85*k}" fill="#fff"/><ellipse cx="${n(x+5.4*k)}" cy="${n(y-1)}" rx="${2.1*k}" ry="${2.6*k}" fill="#3A2A5C"/><circle cx="${n(x+6.1*k)}" cy="${n(y-2)}" r="${.85*k}" fill="#fff"/><ellipse cx="${n(x-9.2*k)}" cy="${n(y+3.8)}" rx="${2.3*k}" ry="${1.5*k}" fill="#FF8FAB" opacity=".55"/><ellipse cx="${n(x+9.2*k)}" cy="${n(y+3.8)}" rx="${2.3*k}" ry="${1.5*k}" fill="#FF8FAB" opacity=".55"/>`;
  const sit=(id,c,c2,foot)=>`<ellipse cx="32" cy="59" rx="17" ry="2.6" fill="#3A2A5A" opacity=".14"/>`,bdy=(id,c,c2,foot)=>`<ellipse cx="32" cy="45" rx="15.6" ry="12.4" fill="url(#${id})"/><ellipse cx="32" cy="47" rx="9" ry="8" fill="${lt(c,.55)}"/><ellipse cx="18.6" cy="45" rx="3.6" ry="5" fill="url(#${id})"/><ellipse cx="45.4" cy="45" rx="3.6" ry="5" fill="url(#${id})"/><ellipse cx="24.6" cy="56.4" rx="5.4" ry="3.4" fill="${foot}"/><ellipse cx="39.4" cy="56.4" rx="5.4" ry="3.4" fill="${foot}"/>`;
  const dogI=IA(sit()+`<path d="M46.4 47 Q54 44 52.6 37.6" stroke="${D.c2}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`+bdy('b_dp33d',D.c,D.c2,dk(D.c2,.12))+`<circle cx="32" cy="25" r="13.8" fill="url(#b_dp33d)"/><ellipse cx="18.8" cy="25" rx="4.4" ry="8" fill="${D.er}" transform="rotate(18 18.8 25)"/><ellipse cx="45.2" cy="25" rx="4.4" ry="8" fill="${D.er}" transform="rotate(-18 45.2 25)"/><ellipse cx="32" cy="30.4" rx="6.2" ry="4.4" fill="${lt(D.c,.4)}"/>`+face(32,25,1)+`<ellipse cx="32" cy="28.6" rx="1.8" ry="1.3" fill="${D.ns}"/><path d="M30 32.2 Q32 33.8 34 32.2" stroke="${D.ns}" stroke-width="1.1" fill="none" stroke-linecap="round"/><ellipse cx="26.6" cy="16.6" rx="4" ry="2" transform="rotate(-24 26.6 16.6)" fill="#fff" opacity=".5"/>`,gr('b_dp33d',D.c,D.c2));
  const pigI=IA(sit()+`<path d="M46.6 49 q6.6 -1.4 5 -6.4 q-3.4 -2.2 -4 1.6" stroke="${Q.c2}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`+bdy('b_dp33p',Q.c,Q.c2,dk(Q.c2,.12))+`<path d="M20.4 17.4 L21 8.6 L28.4 13.4Z M43.6 17.4 L43 8.6 L35.6 13.4Z" fill="${Q.c2}" stroke="${Q.c2}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="32" cy="25" r="13.8" fill="url(#b_dp33p)"/>`+face(32,25,0)+`<ellipse cx="32" cy="29.6" rx="4" ry="2.7" fill="${Q.c2}"/><circle cx="30.7" cy="29.6" r=".85" fill="${Q.ns}"/><circle cx="33.3" cy="29.6" r=".85" fill="${Q.ns}"/><path d="M30 34 Q32 35.4 34 34" stroke="#8A4A5A" stroke-width="1.1" fill="none" stroke-linecap="round"/><ellipse cx="26.6" cy="16.6" rx="4" ry="2" transform="rotate(-24 26.6 16.6)" fill="#fff" opacity=".5"/>`,gr('b_dp33p',Q.c,Q.c2));
  // 走路的小狗（側面）
  const dogW=IA(`<ellipse cx="32" cy="58.6" rx="21" ry="2.4" fill="#3A2A5A" opacity=".14"/><path d="M51 36 Q59 34 58 25" stroke="${D.c2}" stroke-width="4" fill="none" stroke-linecap="round"/>${[[28,D.c2],[44,D.c2]].map(([x,q])=>`<path d="M${x} 42 V55" stroke="${q}" stroke-width="5.4" stroke-linecap="round"/>`).join('')}<path d="M20 33 Q22 27.6 34 28.4 Q50 27.6 53.6 35 Q55 45.6 44 46.6 Q32 48.4 23 45.4 Q18.4 41 20 33Z" fill="url(#b_dp33w)"/><ellipse cx="36" cy="44" rx="12" ry="3" fill="${lt(D.c,.5)}"/>${[23.4,48.6].map(x=>`<path d="M${x} 42 V55" stroke="${D.c}" stroke-width="5.4" stroke-linecap="round"/><ellipse cx="${x-.6}" cy="56.4" rx="3.7" ry="2.1" fill="${dk(D.c2,.12)}"/>`).join('')}<circle cx="19.6" cy="24" r="12.6" fill="url(#b_dp33w)"/><ellipse cx="30.4" cy="25" rx="4.2" ry="8" fill="${D.er}" transform="rotate(-14 30.4 25)"/><ellipse cx="9.6" cy="22.4" rx="3" ry="6.6" fill="${D.er}" transform="rotate(16 9.6 22.4)"/><ellipse cx="16.8" cy="29" rx="5.8" ry="4.2" fill="${lt(D.c,.4)}"/><ellipse cx="14.2" cy="22.8" rx="2" ry="2.5" fill="#3A2A5C"/><circle cx="14.8" cy="21.8" r=".8" fill="#fff"/><ellipse cx="22.4" cy="22.8" rx="2" ry="2.5" fill="#3A2A5C"/><circle cx="23" cy="21.8" r=".8" fill="#fff"/><ellipse cx="16.4" cy="27" rx="1.9" ry="1.4" fill="${D.ns}"/><path d="M14.6 30.4 Q16.6 32 18.6 30.4" stroke="${D.ns}" stroke-width="1.1" fill="none" stroke-linecap="round"/><ellipse cx="25.6" cy="28.4" rx="2.1" ry="1.3" fill="#FF8FAB" opacity=".55"/><ellipse cx="16" cy="15.8" rx="3.6" ry="1.8" transform="rotate(-22 16 15.8)" fill="#fff" opacity=".5"/>`,gr('b_dp33w',D.c,D.c2));
  const set=(e,v)=>{[e,e+'\uFE0F'].forEach(x=>{if(x===e||ICONART[x])ICONART[x]=v})};set('🐶',dogI);set('🐕',dogW);set('🐷',pigI);set('🐖',pigI)}catch(e){console.log('dp33 icon',e)}
 /* ---- 5. 英文單字卡、牙醫、第 46 章的斑斑 ---- */
 const innr=s=>String(s||'').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
 try{const A=G.ART32;if(A&&A.card){const _c=A.card;A.card=function(w){if(String(w||'').toLowerCase()==='dog'){const s=_c.apply(this,arguments);if(!s)return s;const bg=(/<(?:rect|circle)[^>]*>/.exec(innr(s))||[''])[0];return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="a32xcard" aria-hidden="true">${bg}<g transform="translate(5 3) scale(.9)">${DP('dog',{pose:'wave',nomo:1})}</g></svg>`}return _c.apply(this,arguments)}}
  if(A&&A.dental){const _d=A.dental;A.dental=function(a){const s=_d.apply(this,arguments);return a==='dog'&&typeof s==='string'?s.split('#C89A6A').join(DPC.dog.er):s}}
  const B=G.ART31;if(B&&B.card){const _c=B.card;B.card=function(w){const s=_c.apply(this,arguments);return String(w||'').toLowerCase()==='pig'&&s?s.replace(/^([\s\S]*?<svg[^>]*>)[\s\S]*(<\/svg>\s*)$/,(m,a,z)=>a+((/<(?:rect|circle)[^>]*>/.exec(innr(s))||[''])[0])+`<g transform="translate(5 3) scale(.9)">${DP('pig',{pose:'wave',nomo:1})}</g>`+z):s}}}catch(e){console.log('dp33 card',e)}
 // 斑斑：一樣的臉和身體比例，白底咖啡色斑點、消防衣和頭盔照舊
 const SPT={c:'#FFFFFF',c2:'#DCD4E6',cl:'#E8B84A',er:'#A8744E',ns:'#3A2A30',sp:b=>b?'':E(43.4,35,5.6,6,'#A8744E',' opacity=".9"')+C(60.4,28,2.2,'#A8744E',' opacity=".8"')+C(63,43.4,1.6,'#A8744E',' opacity=".75"')+C(38.4,46.4,1.4,'#A8744E',' opacity=".7"')};
 const spot=(e)=>DP('dog',{D:SPT,fit:'fire46',pose:e==='talk'?'side':'wave',prop:e==='talk'?`<g transform="translate(72 70)">${R(-4,-7,8,12,'#E8504A',3)+R(-2.6,-4,5.2,4,'#FFFFFF',1)}</g>`:''});
 try{const C46=G.CH46&&G.CH46.firedog46;if(C46){const f0=C46.f;C46.f=function(e){try{return spot(e)}catch(x){return f0.apply(this,arguments)}};if(typeof C46.svg==='function')C46.svg=function(a,e){return `<svg viewBox="0 0 100 100" ${a||''} aria-hidden="true">${spot(e)}</svg>`}}
  const d=Object.getOwnPropertyDescriptor(AN,'firedog46');if(!d||d.configurable!==false)Object.defineProperty(AN,'firedog46',{configurable:true,enumerable:true,get(){return spot('happy')},set(){}});
  const B=G.G25BODY;if(B&&B.firedog46)B.firedog46=p=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="g25body g25firedog46 dp33">${DP('dog',{D:SPT,fit:'fire46',pose:p==='wave'?'wave':'stand'})}</svg>`}catch(e){console.log('dp33 spot',e)}
}
G.DOGPIG33={svg:(k,o)=>DPV(k,o||{}),in:DP,fits:Object.keys(FIT),fitNow};

}catch(e){console.log("n34b6",e);window.__n34b6err=String(e&&e.stack||e)}}).toString()+')()')})();
