/* ================= 3.3 小小廚師新點心「愛心餅乾」（n34c4_cookie.js，畫面 cookie34，C33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 第十三季商店的點心（3 顆大寶石，ck33_cookie）。換到以後在小小廚師的「做什麼」選「愛心餅乾」，按「開始做！」就到這個畫面。
 * 玩法：大人把烤好的餅乾端來 → 點盤子，餅乾滑下來 → 手指擠果醬（跟著手指畫出來；按著不放果醬會變大坨）→ 水果自由擺（拖、點都可以，擺好還能再移）→ 糖珠罐搖一搖灑下來
 *   → 送給朋友吃：咬三口，然後一個好笑的反應（飄起來、果醬鬍子、跳舞、打嗝出愛心、眼睛亮晶晶、舔盤子、滾一圈，同一局不重複）。不用刀、不用火。
 * 兩種做法：看點菜卡（三位朋友；簡單＝一種果醬塗滿＋一種水果；中等＝點點或邊邊一圈＋兩種水果＋糖珠；困難＝兩種果醬、卡片會翻過去要記住、或看規律接著放）／自己設計（隨便做，做完送朋友，收進收藏櫃）。
 * 驚喜（兩種輪流）：一片餅乾會笑（擠果醬會癢、朋友捨不得吃，放進餅乾罐）、餅乾下面躲著一片小小餅乾（給寵物吃）。沒有輸、不倒數；放錯彈回去，第二次錯對的會發亮。
 * 存檔 V2.ck34={n 做過幾局, sp 上次的驚喜}；寶石用小小廚師同一個 chef5Day（每天第一次 3 顆、之後 1 顆）。台詞 lines/CK33_cookie.tsv，沒錄音前只出字幕。
 * 廚房背景是 n34c_scene13.js 的 kitchen34（C34KIT.kitchen），兩個檔要一起放。原始碼 qa/v33/c33/src/ck*.js（python3 build33.py 組成），不要直接改這個檔。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.chef5!=='function')return;
const CK={"CK33_card":"愛心餅乾！",
"CK33_pick":"要看點菜卡做，還是自己設計？",
"CK33_m1":"看點菜卡",
"CK33_m2":"自己設計",
"CK33_bake":"餅乾請大人烤好、水果請大人切好，我們來裝飾！",
"CK33_slide":"點一下烤盤，餅乾就滑下來囉！",
"CK33_hi":"我想吃跟卡片一樣的餅乾！",
"CK33_flip":"看清楚了嗎？卡片要翻過去囉！忘記了，點一下就能偷看。",
"CK33_jam":"先選一種果醬！",
"CK33_full":"用手指擠果醬，把餅乾塗滿！",
"CK33_dots":"點一下，擠一球果醬，照卡片的數量擠！",
"CK33_ring":"沿著邊邊，擠一圈果醬！",
"CK33_jams":"再換另一種果醬，看看卡片！",
"CK33_flat":"果醬流得平平的，好漂亮！",
"CK33_top":"照卡片的數量放水果，喜歡放哪裡都可以！",
"CK33_seq":"看看規律，接下來要放什麼？",
"CK33_pearl":"拿起糖珠罐，搖一搖灑下來！",
"CK33_enough":"剛剛好，這種不用再放了！",
"CK33_w_jam":"看看卡片，是哪一種果醬？",
"CK33_w_fr":"看看卡片，要放哪一種？",
"CK33_w_seq":"從頭看一次，下一個是誰？",
"CK33_w_pearl":"看看卡片，是哪一罐糖珠？",
"CK33_f_jam":"選喜歡的果醬，用手指畫畫看！",
"CK33_f_top":"放上喜歡的水果！",
"CK33_f_pearl":"灑一點糖珠，亮晶晶！",
"CK33_ok":"好了",
"CK33_go":"送給朋友吃",
"CK33_give":"做好了！把餅乾送給朋友吃吧！",
"CK33_smile":"咦？這片餅乾在對你笑！",
"CK33_tickle":"嘻嘻，好癢喔！",
"CK33_keep":"它在對我笑，我捨不得吃！請它住在餅乾罐裡。",
"CK33_mini":"哇！下面還躲著一片小小餅乾！",
"CK33_minip":"小小餅乾，送給寵物吃！",
"CK33_r_float":"太好吃了，我飄起來了！",
"CK33_r_beard":"哈哈，我長出果醬鬍子了！",
"CK33_r_dance":"好好吃，好想跳舞！",
"CK33_r_hic":"嗝！我打了一個嗝，跑出一顆愛心！",
"CK33_r_star":"好吃到眼睛亮晶晶！",
"CK33_r_lick":"盤子空空的，一片都不剩！",
"CK33_r_roll":"好吃得想滾一圈！",
"CK33_e_all":"三位朋友都吃到愛心餅乾了！",
"CK33_e_free":"你設計的餅乾好特別！",
"CK33_again":"再做一次",
"CK33_i_straw":"草莓",
"CK33_i_berry":"藍莓",
"CK33_i_banana":"香蕉",
"CK33_i_kiwi":"奇異果",
"CK33_i_orange":"橘子",
"CK33_i_marsh":"棉花糖",
"CK33_n_smile":"笑笑餅乾",
"CK33_n_heart":"愛心餅乾",
"CK33_n_mine":"我設計的餅乾"};
const n=v=>{const x=Math.round(v*10)/10;return Object.is(x,-0)?'0':String(x)},WH='#FFFFFF',OP=a=>` opacity="${a}"`;
const E=(x,y,rx,ry,f,ex='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${ex}/>`,C=(x,y,r,f,ex='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${ex}/>`,R=(x,y,w,h,f,rx=0,ex='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx?` rx="${n(rx)}"`:''} fill="${f}"${ex}/>`,P=(d,f,ex='')=>`<path d="${d}" fill="${f}"${ex}/>`,LN=(d,c,w,ex='')=>`<path d="${d}" stroke="${c}" stroke-width="${n(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"${ex}/>`,T=(x,y,k,s,r)=>`<g transform="translate(${n(x)} ${n(y)})${r?` rotate(${n(r)})`:''}${k!==1?` scale(${(+k).toFixed(3)})`:''}">${s}</g>`;
const mix=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),q=p(a),w=p(b);return '#'+q.map((v,i)=>Math.round(v+(w[i]-v)*t).toString(16).padStart(2,'0')).join('')},lt=(c,t=.35)=>mix(c,'#FFFFFF',t),dk=(c,t=.18)=>mix(c,'#5A2A3A',t);
const heartD=(x,y,r)=>`M${n(x)} ${n(y+r)}C${n(x-r*1.6)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.35)}C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.6)} ${n(y-r*.1)} ${n(x)} ${n(y+r)}Z`,starD=(x,y,r,q=.5)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,z=i%2?r*q:r;d+=(i?'L':'M')+n(x+z*Math.cos(a))+' '+n(y+z*Math.sin(a))}return d+'Z'};
let UID=0;const uid=()=>'k34'+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const svg=(vb,s,a='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="100%" height="100%" aria-hidden="true"${a}>${s}</svg>`;
/* ---------- 1. 餅乾（中心 0,0；大約 208×176） ---------- */
const HRT='M0 88C-38 64 -104 26 -104 -28C-104 -64 -80 -86 -52 -86C-28 -86 -9 -73 0 -56C9 -73 28 -86 52 -86C80 -86 104 -64 104 -28C104 26 38 64 0 88Z';   // 餅乾外形
const HIN='M0 73C-34 52 -89 18 -89 -27C-89 -56 -70 -73 -49 -73C-27 -73 -9 -60 0 -40C9 -60 27 -73 49 -73C70 -73 89 -56 89 -27C89 18 34 52 0 73Z';          // 可以擠果醬的地方
const HMID='M0 56C-26 40 -72 10 -72 -26C-72 -46 -60 -58 -46 -58C-26 -58 -10 -44 0 -22C10 -44 26 -58 46 -58C60 -58 72 -46 72 -26C72 10 26 40 0 56Z';           // 邊邊那一圈的中線
const PH=typeof Path2D==='function'?{o:new Path2D(HRT),i:new Path2D(HIN)}:null,CX2=document.createElement('canvas').getContext('2d');
const inO=(x,y)=>!!PH&&CX2.isPointInPath(PH.o,x,y),inI=(x,y)=>!!PH&&CX2.isPointInPath(PH.i,x,y);
const cookA=()=>{const u=uid();return `<defs><radialGradient id="${u}" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#FFE3AC"/><stop offset=".6" stop-color="#F3C481"/><stop offset="1" stop-color="#E0A25A"/></radialGradient></defs>`+P(HRT,'#B9773A',' transform="translate(0 9)"')+P(HRT,'#D99B55',' transform="translate(0 4)"')+P(HRT,`url(#${u})`)+`<path d="${HRT}" fill="none" stroke="#CF8E48" stroke-width="5" opacity=".55"/>`+`<path d="${HIN}" fill="#FBD79C" opacity=".75"/><path d="${HIN}" fill="none" stroke="#DDA25E" stroke-width="2.4" stroke-dasharray="3 7" stroke-linecap="round"/>`+[[-58,-30],[-30,-50],[28,-46],[60,-34],[-40,2],[36,8],[-8,36],[0,-8],[62,-6],[-66,-6]].map(([x,y],i)=>E(x,y,2.6+i%3*.6,1.9,'#D99C58',OP(.6))).join('')+LN('M-84 -40Q-80 -66 -56 -74','#FFF4D8',6,OP(.8))+C(-86,-24,3,'#FFF4D8',OP(.8))};
/* ---------- 2. 果醬 ---------- */
const JAM={straw:['#F2506F','草莓'],blue:['#7C78E4','藍莓'],orange:['#FF9B3D','橘子'],milk:['#FFF9EC','牛奶']},JK=Object.keys(JAM);
const jd=c=>c==='milk'?'#D8BE92':dk(JAM[c][0],.26),jh=c=>c==='milk'?'#FFFFFF':lt(JAM[c][0],.5);
const JW=27;   // 果醬寬度
const sp=pts=>{if(!pts.length)return '';if(pts.length<3)return `M${n(pts[0][0])} ${n(pts[0][1])}L${n(pts[pts.length-1][0]+.1)} ${n(pts[pts.length-1][1])}`;let d=`M${n(pts[0][0])} ${n(pts[0][1])}`;for(let i=1;i<pts.length-1;i++){const [x,y]=pts[i],[a,b]=pts[i+1];d+=`Q${n(x)} ${n(y)} ${n((x+a)/2)} ${n((y+b)/2)}`}const l=pts[pts.length-1];return d+`L${n(l[0])} ${n(l[1])}`};
// 一段果醬：三層（深色邊、本色、亮光）。同一種顏色接在一起，邊邊會自己融合
const jLay=(run)=>{const c=run[0].c;let a='',b='',h='';run.forEach(q=>{if(q.k==='f'){a+=P(HIN,jd(c));b+=P(HIN,JAM[c][0],' transform="translate(0 -2.4) scale(.985)"');h+=LN('M-70 -32Q-68 -56 -46 -60',jh(c),8,OP(.75))+LN('M20 -50Q34 -62 52 -58',jh(c),6,OP(.6))+E(-72,-14,3.6,4.6,jh(c),OP(.7))+LN('M-40 22Q-20 38 0 50',jh(c),4,OP(.35))}
  else if(q.k==='d'){a+=E(q.x,q.y+2.6,q.r+2.2,q.r+1.6,jd(c));b+=C(q.x,q.y,q.r,JAM[c][0]);h+=E(q.x-q.r*.34,q.y-q.r*.4,q.r*.3,q.r*.18,jh(c),OP(.9)+` transform="rotate(-30 ${n(q.x-q.r*.34)} ${n(q.y-q.r*.4)})"`)}
  else{const d=sp(q.p);a+=LN(d,jd(c),JW+4.6,' transform="translate(0 2.4)"');b+=LN(d,JAM[c][0],JW);h+=LN(d,jh(c),4.4,OP(.62)+' transform="translate(-4 -6)"')}});return `<g>${a}</g><g>${b}</g><g>${h}</g>`};
const runs=J=>{const o=[];J.forEach(q=>{const l=o[o.length-1];if(l&&l[0].c===q.c)l.push(q);else o.push([q])});return o};
const jamA=J=>{if(!J.length)return '';const u=uid();return `<clipPath id="${u}"><path d="${HIN}"/></clipPath><g clip-path="url(#${u})">${runs(J).map(jLay).join('')}</g>`};
/* ---------- 3. 水果（半徑大約 21）和糖珠 ---------- */
const rad=(u,a,b)=>`<defs><radialGradient id="${u}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>`;
const FR={
 straw:()=>{const u=uid();return rad(u,'#FF8A92','#E63D58')+P('M-17 -9Q-20 -15 -9 -17H9Q20 -15 17 -9Q15 9 0 21Q-15 9 -17 -9Z',`url(#${u})`)+[[-8,-6],[0,-9],[8,-6],[-5,2],[5,2],[0,10],[-11,-12],[11,-12]].map(([x,y])=>E(x,y,1.3,2,'#FFE7A6')).join('')+P('M0 -15Q-6 -25 -15 -20Q-14 -13 -7 -14Q-3 -9 0 -13Q3 -9 7 -14Q14 -13 15 -20Q6 -25 0 -15Z','#63BF6E')+LN('M0 -17Q1 -23 4 -25','#4EA45A',2.4)+E(-10,-4,2.4,5,WH,OP(.5))},
 berry:()=>{const u=uid();return rad(u,'#8FA2F2','#4650B8')+C(0,0,17,`url(#${u})`)+P(starD(1,-3,7.6,.5),'#363E98')+C(1,-3,2.6,'#5A66C8')+E(-7,-8,3.6,2.4,WH,OP(.65)+' transform="rotate(-30 -7 -8)"')},
 banana:()=>C(0,1.4,20,'#E9B93E')+C(0,0,20,'#FFE27C')+C(0,0,15.6,'#FFF4C8')+[0,120,240].map(a=>{const q=(a-90)*Math.PI/180;return E(Math.cos(q)*5,Math.sin(q)*5,1.5,2.4,'#B08A3E',` transform="rotate(${a} ${n(Math.cos(q)*5)} ${n(Math.sin(q)*5)})"`)+LN(`M${n(Math.cos(q)*9)} ${n(Math.sin(q)*9)}L${n(Math.cos(q)*13)} ${n(Math.sin(q)*13)}`,'#F4DC94',1.6)}).join('')+E(-9,-11,4,2.2,WH,OP(.75)+' transform="rotate(-36 -9 -11)"'),
 kiwi:()=>{const u=uid();return rad(u,'#B4E05C','#77B836')+C(0,1.4,20,'#8A6A3C')+C(0,0,19.4,'#A8854E')+C(0,0,17.4,`url(#${u})`)+[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return LN(`M${n(Math.cos(a)*7)} ${n(Math.sin(a)*7)}L${n(Math.cos(a)*15)} ${n(Math.sin(a)*15)}`,'#D2F08A',1,OP(.8))+E(Math.cos(a+.26)*9.4,Math.sin(a+.26)*9.4,1.2,1.9,'#3A4A22',` transform="rotate(${n((a+.26)*57.3+90)} ${n(Math.cos(a+.26)*9.4)} ${n(Math.sin(a+.26)*9.4)})"`)}).join('')+E(0,0,5.6,4.8,'#F4FAD6')+E(-8,-11,4,2,WH,OP(.55)+' transform="rotate(-34 -8 -11)"')},
 orange:()=>C(0,1.4,20,'#E88424')+C(0,0,20,'#FFA23E')+C(0,0,17,'#FFF1D2')+[...Array(8)].map((_,i)=>{const a=i*45*Math.PI/180,b=a+.32,c=a-.32;return P(`M${n(Math.cos(a)*3)} ${n(Math.sin(a)*3)}L${n(Math.cos(c)*13.6)} ${n(Math.sin(c)*13.6)}Q${n(Math.cos(a)*17)} ${n(Math.sin(a)*17)} ${n(Math.cos(b)*13.6)} ${n(Math.sin(b)*13.6)}Z`,i%2?'#FFB65C':'#FFAC48')}).join('')+E(-9,-11,4,2.2,WH,OP(.6)+' transform="rotate(-36 -9 -11)"'),
 marsh:()=>P('M0 20C-9 14 -24 5 -24 -7C-24 -16 -18 -20 -12 -20C-6 -20 -2 -17 0 -12C2 -17 6 -20 12 -20C18 -20 24 -16 24 -7C24 5 9 14 0 20Z','#E89AB6',' transform="translate(0 2.6)" stroke="#E89AB6" stroke-width="2"')+P('M0 20C-9 14 -24 5 -24 -7C-24 -16 -18 -20 -12 -20C-6 -20 -2 -17 0 -12C2 -17 6 -20 12 -20C18 -20 24 -16 24 -7C24 5 9 14 0 20Z','#FFE4EE')+E(-12,-12,5,3,WH,OP(.95)+' transform="rotate(-30 -12 -12)"')+E(9,3,3,2,WH,OP(.6))};
const FK=Object.keys(FR);
const PRL={pink:['#FF8FB8'],sky:['#6EB8F6'],gold:['#FFCF45'],mix:['#FF8FB8','#6EB8F6','#FFCF45','#8ED27A','#B8A4F4','#FFFFFF']},PK=Object.keys(PRL);
const pea=(x,y,c)=>C(x,y+1.1,4.5,dk(c,.22),OP(.7))+C(x,y,4.3,c)+C(x-1.3,y-1.4,1.3,WH,OP(.9));
/* ---------- 4. 整片餅乾（點菜卡、收藏、吃的時候都用這一張） ---------- */
const faceC=m=>{const e=m==='tickle'?LN('M-29 -14l10 5l-10 5M29 -14l-10 5l10 5','#6A3A2A',4.4):m==='zz'?LN('M-30 -10q6 6 12 0M18 -10q6 6 12 0','#6A3A2A',4.4):`<g class="ckbl">${E(-24,-10,5.6,6.8,'#5A2E22')+E(24,-10,5.6,6.8,'#5A2E22')+C(-26,-13,2.2,WH)+C(22,-13,2.2,WH)}</g>`;return e+(m==='tickle'?P('M-13 6Q0 30 13 6Q0 11 -13 6Z','#A83A4A')+E(0,17,5,3.4,'#FF9CAA'):LN('M-11 6Q0 18 11 6','#6A3A2A',4.4))+E(-42,4,8,5,'#FF8296',OP(.62))+E(42,4,8,5,'#FF8296',OP(.62))};
const cookie=(d,o)=>{o=o||{};return cookA()+jamA(d.jam||[])+(d.face?faceC(d.face===1?'':d.face):'')+(d.pearl||[]).map(q=>pea(q[0],q[1],q[2])).join('')+(d.top||[]).map(q=>T(q.x,q.y,q.s||1,FR[q.k](),q.r||0)).join('')};
const cookSVG=(d,a)=>svg('-114 -98 228 206',cookie(d),a);
const jar34=()=>P('M-44 -56Q-52 -46 -52 -30V30Q-52 46 -36 46H36Q52 46 52 30V-30Q52 -46 44 -56Z','#DDF1FC',OP(.85))+E(0,38,38,6,'#B8DCF0',OP(.6))+R(-46,-70,92,16,'#FF9AB8',7)+R(-46,-70,92,6,'#FFC2D4',3)+LN('M-42 -36V20',WH,6,OP(.8));
const bott=(c,k)=>{const [a]=JAM[c];const u=uid();return `<defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c==='milk'?'#FFFFFF':lt(a,.25)}"/><stop offset="1" stop-color="${c==='milk'?'#F0E2C8':a}"/></linearGradient></defs>`+P('M-5 -30L0 -46L5 -30Z',c==='milk'?'#8EC8F4':dk(a,.1))+R(-12,-33,24,9,c==='milk'?'#6EB2EC':dk(a,.2),3)+P('M-17 -24H17Q23 -20 23 -10V28Q23 36 15 36H-15Q-23 36 -23 28V-10Q-23 -20 -17 -24Z',`url(#${u})`)+R(-16,-8,32,30,'#FFFDF4',7)+(k==='blk'?'':T(0,7,.56,c==='milk'?P('M-12 -16H12L16 -4V18H-16V-4Z','#FFFFFF')+R(-16,0,32,10,'#8EC8F4')+P('M-12 -16H12L16 -4H-16Z','#CFE6FA'):FR[c==='blue'?'berry':c]()))+LN('M-18 -12V20',WH,4,OP(.6))};
const pbot=c=>{const L=PRL[c];return P('M-16 -30Q0 -42 16 -30L18 -20H-18Z','#C8D2E6')+[-8,0,8].map(x=>C(x,-28,1.8,'#7A88A8')).join('')+R(-19,-22,38,7,'#A8B6D2',3)+R(-19,-16,38,52,'#F4FAFF',9)+[...Array(26)].map((_,i)=>pea(-12+(i%5)*6+(Math.floor(i/5)%2)*2.4,30-Math.floor(i/5)*7.4,L[i%L.length])).join('')+LN('M-14 -8V26',WH,4,OP(.75))};
/* ---------- 5. 朋友的臉（畫在 __MK31 的頭上，跟著頭一起動；眼睛 (44,36)(56,36)、嘴巴 (50,44)） ---------- */
const FUR={bunny:'#FFFFFF',bear:'#C89468',cat:'#FFC078',chick:'#FFE27A',puppy:'#F2DCC0',piglet:'#FFC8D4',mouse:'#D2CEE2',lamb:'#FFF6E6'};
const ey=(x,y,r=2.7)=>E(x,y,r,r*1.18,'#2A1E36')+C(x+.8,y-1.1,r*.38,WH);
const cheekP=(k,q)=>[-1,1].map(s=>C(50+s*13,44.4,8.4*q,FUR[k]||'#FFFFFF')+E(50+s*14,44,3.6*q,2.4*q,'#FF9DB4',OP(.75))+E(50+s*11,40,2*q,1.2*q,WH,OP(.7))).join('');
const bigMouth=(h=6)=>E(50,45.6,5.2,h,'#8A2E44')+E(50,45.6+h*.45,3.4,h*.42,'#FF8FA2');
const FACE={
 look:()=>ey(45,37)+ey(57,37),wow:()=>C(44,35,4.4,WH)+C(56,35,4.4,WH)+C(44.4,35.4,3,'#2A1E36')+C(56.4,35.4,3,'#2A1E36')+C(45.4,34,1.1,WH)+C(57.4,34,1.1,WH)+E(50,46,2.6,3,'#8A2E44'),
 open:()=>LN('M41 35q3 -3.4 6 0M53 35q3 -3.4 6 0','#2A1E36',1.7)+bigMouth(6.4),
 chew:(k)=>cheekP(k,1)+LN('M41 36q3 -3 6 0M53 36q3 -3 6 0','#2A1E36',1.7)+LN('M47.4 45q1.3 1.6 2.6 0q1.3 1.6 2.6 0','#6A3A3A',1.4),
 yum:(k,c)=>LN('M41 36q3 -3.4 6 0M53 36q3 -3.4 6 0','#2A1E36',1.7)+bigMouth(4)+C(43.6,47,1.5,c)+C(57,46,1.2,c),
 puff:(k)=>cheekP(k,1.28)+C(44,34.6,3.2,'#2A1E36')+C(56,34.6,3.2,'#2A1E36')+C(45,33.4,1.2,WH)+C(57,33.4,1.2,WH)+E(50,45.4,1.8,1.4,'#8A2E44'),
 beard:(k,c)=>LN('M40.6 33q3.4 -2.6 6.6 0M52.8 33q3.4 -2.6 6.6 0','#2A1E36',1.4)+ey(44,37)+ey(56,37)+P('M50 42Q44 38.6 38.6 42.6Q34.6 45.6 31.6 42.4Q32.6 50 40 49.4Q46.6 49 50 45Q53.4 49 60 49.4Q67.4 50 68.4 42.4Q65.4 45.6 61.4 42.6Q56 38.6 50 42Z',c)+LN('M37 45Q42 43.4 46 44.4',lt(c,.55),1.2,OP(.9)),
 hic:()=>ey(44,35.4,3)+ey(56,35.4,3)+E(50,45.6,2.4,2.8,'#8A2E44'),
 star:()=>[44,56].map(x=>P(starD(x,36,6,.5),'#FFC933')+P(starD(x,36,3,.5),'#FFF6CC')).join('')+bigMouth(4.6),
 heart:()=>[44,56].map(x=>P(heartD(x,36,3.9),'#FF5F88')+E(x-1.6,34.6,.9,.6,WH)).join('')+bigMouth(4),
 lick:()=>LN('M41 35q3 -3.4 6 0M53 35q3 -3.4 6 0','#2A1E36',1.7),
 dizzy:()=>[44,56].map(x=>LN(`M${x} 36q1.4 -1.4 2 .4q.2 2.6 -2.4 2.4q-3 -.4 -2.4 -3.4q1 -3 4.4 -2`,'#2A1E36',1.1)).join('')+LN('M46 46q2 -2.4 4 0t4 0','#6A3A3A',1.4)};
const CLS={bunny:'#FF9AB8',bear:'#7EC6F0',cat:'#8ED27A',chick:'#B8A4F4',puppy:'#7E9CF0',piglet:'#FFB36A',mouse:'#FFCB4D',lamb:'#FF9A8A'};
const friend=(k,f,o)=>{o=o||{};try{return __MK31(k,Object.assign({cl:CLS[k],pose:o.pose||'stand',noEyes:1,headX:(FACE[f]||FACE.look)(k,o.c||'#F2506F')},o.item?{pose:'hold',item:o.item}:{}))}catch(e){return ''}};
// 端餅乾來的大人：廚師帽、圍裙、隔熱手套、烤盤
const trayA=m=>E(0,6,34,5,'#3A2414',OP(.14))+R(-34,-2,68,8,'#A8B4CC',4)+R(-34,-4,68,5,'#D6DEEC',2.6)+[...Array(3)].map((_,i)=>i<m?T(-20+i*20,-9,.105,P(HRT,'#B9773A',' transform="translate(0 9)"')+P(HRT,'#F3C481')+P(HIN,'#FFDFA6')):'').join('')+R(-40,-3,9,5,'#8E9BB6',2.4)+R(31,-3,9,5,'#8E9BB6',2.4)+LN('M-14 -20q-2 -4 0 -7M0 -21q-2 -4 0 -7M14 -20q-2 -4 0 -7',WH,1.6,OP(.85));
const adultA=m=>{try{return __MK31('lamb',{adult:1,cl:'#8ED2C8',pose:'hold',item:trayA(m),headX:P('M37 24Q30 20 33 13Q37 7 43 10Q46 3 53 5Q60 4 62 11Q70 11 68 19Q67 23 63 24Z',WH)+R(37,20,26,7,'#F2EEF8',2.4)+LN('M44 18v-4M50 18v-6M56 18v-4','#E0DAEC',1.3)})}catch(e){return ''}};
/* ---------- 6. 小工具 ---------- */
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}},snd=k=>{try{sfx(k)}catch(e){}},tn=(f,d=.08,v=.05,t='sine',at=0)=>{try{tone(f,at,d,t,v)}catch(e){}};
const rr=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b},ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),cla=(v,a,b)=>Math.max(a,Math.min(b,v));
const rec=t=>{try{if(!(S.vo&&VO.idx))return false;t=String(t||'').trim();if(!t)return false;if(voHas('z|'+t)||voHas('z|'+voCk(t)))return true;const s=voSents(t);return s.length>0&&s.every(x=>voResolve(x).every(g=>typeof g==='string'))}catch(e){return false}};
const sayL=a=>{try{hush()}catch(e){}try{const b=(Array.isArray(a)?a:[a]).filter(t=>t&&rec(t));if(!b.length)return Promise.resolve();const o=[];b.forEach((t,i)=>{if(i)o.push({pause:260});o.push(t)});return Promise.resolve(say(o)).catch(()=>{})}catch(e){return Promise.resolve()}};
const TX=k=>CK['CK33_'+k]||'';
const B=()=>window.BIG31,ID='ck33_cookie',own=()=>{try{return !!(B()&&B().has(ID))}catch(e){return false}},openS=()=>{try{return own()||!!(window.SHOP13&&SHOP13.open&&SHOP13.open(ID))}catch(e){return false}};
try{window.SHOP13OK=window.SHOP13OK||{};window.SHOP13OK[ID]=()=>true}catch(e){}
const st34=()=>{const v=V2.ck34;return v&&typeof v==='object'?v:(V2.ck34={n:0})},sv2=()=>{try{save2()}catch(e){}};
const uq=s=>{const m=[...new Set([...String(s).matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]))];let o=String(s);m.forEach(i=>{const k=uid();o=o.split('id="'+i+'"').join('id="'+k+'"').split('#'+i+')').join('#'+k+')')});return o};
const keep=(id,name,s)=>{try{return window.KEEP29?KEEP29.add('recipe',id,{name,svg:uq(s)}):''}catch(e){return ''}};
/* ---------- 7. 點菜卡 ---------- */
const SPOT={1:[[0,-6]],2:[[-42,-30],[42,-30]],3:[[-46,-34],[46,-34],[0,24]],4:[[-50,-38],[50,-38],[0,-10],[0,42]],5:[[-56,-36],[56,-36],[0,-18],[-30,18],[30,18]],6:[[-60,-38],[60,-38],[0,-22],[-37,4],[37,4],[0,44]]};
let MID=null;const mid=()=>{if(MID)return MID;MID=[];try{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',HMID);const l=p.getTotalLength();for(let i=0;i<=44;i++){const q=p.getPointAtLength(l*i/44);MID.push([q.x,q.y])}}catch(e){MID=[[0,56],[-72,-26],[0,-22],[72,-26],[0,56]]}return MID};
let GP=null;const gp=()=>{if(GP)return GP;GP=[];for(let y=-72;y<=72;y+=11)for(let x=-88;x<=88;x+=11)if(inI(x,y))GP.push([x,y]);return GP};
// u：這一局用過的（{j:果醬,f:水果,p:糖珠} 每種用過幾次）；沒用過的先挑，三張卡才不會一樣
const fresh=(L,h)=>shuf(L).sort((a,b)=>(h[a]||0)-(h[b]||0));
function order(diff,i,u){u=u||{};['j','f','p'].forEach(k=>{u[k]=u[k]||{}});const J=fresh(JK,u.j),F=fresh(FK,u.f),pc=fresh(PK,u.p)[0];const st=[];let flip=false;
 const jt=(c,m)=>shuf([c,...shuf(JK.filter(x=>x!==c)).slice(0,m-1)]),ft=(a,m)=>shuf([...a,...shuf(FK.filter(x=>!a.includes(x))).slice(0,m-a.length)]);
 if(diff==='easy'){st.push({t:'jam',c:J[0],p:'full',tool:jt(J[0],2)});st.push({t:'top',its:[[F[0],ri(2,3)]],tool:ft([F[0]],3)})}
 else if(diff==='mid'){const p=i===0?'dots':i===1?'ring':rr(['dots','ring','full']);st.push({t:'jam',c:J[0],p,n:p==='dots'?ri(3,5):0,tool:jt(J[0],4)});st.push({t:'top',its:[[F[0],ri(2,3)],[F[1],ri(1,2)]],tool:ft(F.slice(0,2),6)});if(i)st.push({t:'pearl',c:pc,tool:shuf(PK)})}
 else if(i===1){st.push({t:'jam',c:J[0],p:'ring',tool:jt(J[0],4)});const pt=rr([[0,1],[0,0,1],[0,1,1],[0,1,2]]),seq=[...Array(6)].map((_,q)=>F[pt[q%pt.length]]);st.push({t:'seq',seq,tool:ft([...new Set(seq)],6)});st.push({t:'pearl',c:pc,tool:shuf(PK)})}
 else{flip=true;st.push({t:'jam',c:J[0],p:'full',tool:jt(J[0],4)});const two=i?'ring':'dots';st.push({t:'jam',c:J[1],p:two,n:two==='dots'?ri(3,4):0,tool:jt(J[1],4)});st.push({t:'top',its:i?[[F[0],ri(2,3)],[F[1],ri(1,2)],[F[2],1]]:[[F[0],ri(2,3)],[F[1],ri(2,3)]],tool:ft(F.slice(0,i?3:2),6)});if(i)st.push({t:'pearl',c:pc,tool:shuf(PK)})}
 const ad=(h,k)=>{h[k]=(h[k]||0)+1};st.forEach(q=>{if(q.t==='jam')ad(u.j,q.c);else if(q.t==='pearl')ad(u.p,q.c);else if(q.t==='seq')[...new Set(q.seq)].forEach(k=>ad(u.f,k));else q.its.forEach(([k])=>ad(u.f,k))});return {steps:st,flip}}
// 點菜卡上的餅乾
function goal(o){const d={jam:[],top:[],pearl:[]};o.steps.forEach(s=>{if(s.t==='jam'){if(s.p==='full')d.jam.push({k:'f',c:s.c});else if(s.p==='dots')SPOT[s.n].forEach(([x,y])=>d.jam.push({k:'d',c:s.c,x,y,r:20}));else d.jam.push({k:'s',c:s.c,p:mid()})}
  else if(s.t==='top'||s.t==='seq'){const L=s.t==='seq'?s.seq.slice(0,4):s.its.flatMap(([k,m])=>Array(m).fill(k)),N=s.t==='seq'?6:L.length;L.forEach((k,i)=>d.top.push({k,x:SPOT[N][i][0],y:SPOT[N][i][1]}))}
  else for(let i=0;i<20;i++){const a=i*2.4,r=12+i*3;const x=Math.cos(a)*r*1.1,y=-6+Math.sin(a)*r*.8;if(inI(x,y))d.pearl.push([x,y,PRL[s.c][i%PRL[s.c].length]])}});return d}
const OKI='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#4CC07A"/><path d="M5.4 10.4l3.2 3.2l6-7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICO={jam:c=>svg('-25 -47 50 85',bott(c)),fr:k=>svg('-26 -28 52 56',FR[k]()),pearl:c=>svg('-25 -42 50 82',pbot(c)),full:c=>svg('-114 -98 228 206',P(HRT,'#F3C481')+jamA([{k:'f',c}])),dots:c=>svg('-24 -24 48 48',jLay([{k:'d',c,x:0,y:0,r:17}])),ring:c=>svg('-114 -98 228 206',P(HRT,'#F3C481')+jamA([{k:'s',c,p:mid()}]))};
/* ---------- 8. 畫面 ---------- */
let TK=0,G=null;const PALS=['bunny','bear','cat','chick','puppy','piglet','mouse','lamb'],REA=['float','beard','dance','hic','star','lick','roll'];
SCREENS.cookie34=function(o){o=o||{};if(!own()&&!o.test){setTimeout(()=>{try{go('chef5')}catch(e){}},0);return}
 const my=++TK,live=()=>my===TK&&S.screen==='cookie34',calm=RM(),diff=['easy','mid','hard'].includes(o.diff)?o.diff:'mid';
 screen.innerHTML=`<div class="ck34${calm?' k_calm':''}"><div class="phead"><button class="btn2 small p88back" id="ckback" type="button">回廚房</button><h2 class="gtitle">愛心餅乾</h2><span class="phsp"></span></div>
 <div class="ckst" id="ckst"><div class="ckbg"></div><div class="ckfr" id="ckfr"><div class="ckfi"></div></div><div class="cktb"></div><svg class="ckmn" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g class="ckpl"></g><g class="ckck"><g class="ckw"></g></g></svg><div class="ckcd" id="ckcd" hidden></div><div class="cktl" id="cktl" hidden></div><div class="ckfx"></div><button type="button" class="ckgo" id="ckgo" hidden></button><div class="cktip" id="cktip" hidden><span></span><button type="button" class="speak" aria-label="再聽一次">${ICON.speaker('#2A2266')}</button></div><div class="ckhd" hidden>${typeof CHAND!=='undefined'?CHAND:''}</div></div></div>`;
 const $q=(s,r)=>(r||screen).querySelector(s);const root=$q('.ck34'),st=$q('.ckst'),fr=$q('.ckfr'),fi=$q('.ckfi'),mn=$q('.ckmn'),pl=$q('.ckpl'),ck=$q('.ckck'),cw=$q('.ckw'),cd=$q('.ckcd'),tl=$q('.cktl'),fxE=$q('.ckfx'),goB=$q('.ckgo'),tip=$q('.cktip'),hand=$q('.ckhd');
 const leave=()=>{TK++;try{hush()}catch(e){}if(G&&G.my===my)G=null;go('chef5')};$q('#ckback').onclick=()=>{snd('pop');leave()};
 const g=G={my,diff,free:false,n:0,total:3,ph:'pick',fr:shuf(PALS),re:shuf(REA),made:[],touch:Date.now(),d:null};
 {const s=st34();g.sur=s.sp==='smile'?'mini':'smile';g.surAt=ri(0,2)}
 const later=(f,ms)=>setTimeout(()=>{if(live())f()},calm?Math.min(ms,Math.max(260,ms*.6)):ms);
 const tell=(k,pre)=>{const t=TX(k);if(!t)return Promise.resolve();g.tip=[...(pre||[]),t];$q('span',tip).textContent=ht(t);tip.hidden=false;tip.classList.remove('k_in');void tip.offsetWidth;tip.classList.add('k_in');return sayL(g.tip)};
 $q('.speak',tip).onclick=e=>{e.stopPropagation();snd('pop');g.touch=Date.now();sayL(g.tip||[])};
 /* ----- 版面 ----- */
 const z={};
 function fit(){const w=Math.max(280,st.clientWidth),h=Math.max(220,st.clientHeight),port=h>w*1.02,sh=!port&&h<430;Object.assign(z,{w,h,port,sh});
  if(port){const wide=w>640;z.ty=cla(h*.29,150,wide?340:236);z.th=cla(h*.245,150,wide?290:212);z.fh=Math.min(z.ty*1.02,w*.5);z.fx=w*(wide?.24:.235);z.fy=z.ty+z.fh*.17;const a=z.ty+(wide?70:52),b=h-z.th-8;z.s=Math.min(w*.95/304,(b-a)/266);z.cx=w/2;z.cy=(a+b)/2+4*z.s;z.tb=[10,h-z.th,w-20,z.th-10];z.cb=[w*.45,wide?16:10,w*.55-12,z.ty-(wide?30:20)];z.tp=[w/2,z.ty+6]}
  else{const pw=cla(w*.27,190,340);z.pw=pw;z.ty=h*(sh?.43:.5);z.fh=h*(sh?.56:.55);z.fx=Math.max(z.fh*.42,w*(sh?.13:.125));z.fy=z.ty+z.fh*.2;const aw=w-pw-z.fx*(sh?.9:.7);z.s=Math.min(aw*.86/304,sh?(h-z.ty*.72)/260:(h-z.ty-2)/256);z.cx=z.fx*(sh?1:.8)+aw*.5+(sh?6:10);z.cy=h-134*z.s-(sh?2:8);z.cb=[w-pw-10,sh?6:12,pw,z.ty-(sh?10:22)];z.tb=[w-pw-10,z.ty+(sh?2:8),pw,h-z.ty-(sh?8:20)];z.tp=[z.fx+z.fh*.34,sh?8:16]}
  root.classList.toggle('k_port',port);root.classList.toggle('k_sh',sh)}
 const box=(e,[x,y,w,h])=>{e.style.left=n(x)+'px';e.style.top=n(y)+'px';e.style.width=n(w)+'px';e.style.height=n(h)+'px'};
 function lay(){fit();const {w,h}=z,k=window.C34KIT;const kv=(part)=>{try{return k&&k.kitchen?svg(`0 0 ${n(w)} ${n(h)}`,k.kitchen(w,h,{ty:z.ty/h,part,lite:calm,mat:[z.cx,z.cy+4*z.s,318*z.s,270*z.s]})):''}catch(e){return ''}};
  $q('.ckbg').innerHTML=kv('wall');$q('.cktb').innerHTML=kv('table')||svg(`0 0 ${n(w)} ${n(h)}`,R(0,z.ty,w,h,'#F2C388'));mn.setAttribute('viewBox',`0 0 ${n(w)} ${n(h)}`);
  pl.setAttribute('transform',`translate(${n(z.cx)} ${n(z.cy)}) scale(${z.s.toFixed(3)})`);if(!g.fly)ckAt(z.cx,z.cy,z.s,0);
  box(fr,[z.fx-z.fh/2,z.fy-z.fh*.94,z.fh,z.fh]);box(cd,z.cb);box(tl,z.tb);root.style.setProperty('--u',n(z.s*100)+'px');
  if(z.port){tip.style.left='50%';tip.style.top=n(z.tp[1])+'px';tip.style.transform='translateX(-50%)';tip.style.maxWidth=n(w-16)+'px'}else{tip.style.left=n(z.tp[0])+'px';tip.style.top=n(z.tp[1])+'px';tip.style.transform='none';tip.style.maxWidth=n(w-z.pw-z.tp[0]-26)+'px'}
  const gw=z.port?Math.min(300,w*.72):z.pw*.94;goB.style.width=n(gw)+'px';goB.style.left=n((z.port?w/2:w-10-z.pw/2)-gw/2)+'px';goB.style.top=n(z.tb[1]+z.tb[3]/2-(z.port?40:z.sh?36:60))+'px';if(g.d&&cd.innerHTML&&g.ph!=='give'&&g.ph!=='end')card()}
 const ckAt=(x,y,s,r)=>{z.k=[x,y,s,r||0];ck.setAttribute('transform',`translate(${n(x)} ${n(y)})${r?` rotate(${n(r)})`:''} scale(${s.toFixed(3)})`)};
 pl.innerHTML=E(0,14,152,122,'#6A3A1A',OP(.2))+E(0,4,150,120,'#8FC4E4')+E(0,0,150,120,'#CFEBFA')+[...Array(28)].map((_,i)=>{const a=i/28*Math.PI*2;return C(Math.cos(a)*139,Math.sin(a)*110,5,i%2?'#FF9AB8':'#FFFFFF')}).join('')+E(0,2,126,98,'#B4DAEE')+E(0,0,126,98,'#FBFEFF')+E(-60,-62,30,9,WH,OP(.9)+' transform="rotate(-24 -60 -62)"')+'<g class="ckdr"></g><g class="ckmi"></g>';
 // 主要的動畫：一個東西從這裡飛到那裡
 const fly=(to,ms,arc,done,spin)=>{const [x0,y0,s0,r0]=z.k,[x1,y1,s1,r1]=to,t0=performance.now();g.fly=1;const f=()=>{if(!live())return;const t=calm?1:Math.min(1,(performance.now()-t0)/ms),e=t*t*(3-2*t);ckAt(x0+(x1-x0)*e,y0+(y1-y0)*e-Math.sin(e*Math.PI)*arc,s0+(s1-s0)*e,r0+(r1-r0)*e+(spin||0)*e);if(t<1)requestAnimationFrame(f);else{g.fly=0;ckAt(x1,y1,s1,r1);done&&done()}};f()};
 const fx=(cls,html,x,y,sz,ms,css)=>{if(fxE.childElementCount>90)return null;const d=document.createElement('i');d.className='ckf '+cls;d.style.cssText=`left:${n(x-sz/2)}px;top:${n(y-sz/2)}px;width:${n(sz)}px;height:${n(sz)}px;${css||''}`;d.innerHTML=html;fxE.appendChild(d);setTimeout(()=>d.remove(),ms);return d};
 const spark=(x,y,m=8,sz=20)=>{if(calm)return;for(let i=0;i<m;i++){const a=i/m*Math.PI*2+Math.random()*.5,d=50+Math.random()*50;fx('k_sk',svg('-14 -14 28 28',`<path d="${starD(0,0,11)}" fill="${['#FFD24F','#FF9CC0','#8ED2F4','#FFFFFF'][i%4]}" stroke="${['#FFD24F','#FF9CC0','#8ED2F4','#FFFFFF'][i%4]}" stroke-width="3" stroke-linejoin="round"/>`),x,y,sz,760,`--x:${n(Math.cos(a)*d)}px;--y:${n(Math.sin(a)*d*.8)}px`)}};
 const crumbs=(x,y,m=7)=>{if(calm)return;for(let i=0;i<m;i++)fx('k_cb',svg('-6 -6 12 12',R(-4,-3.4,8,6.8,i%2?'#E0A25A':'#F6CE8C',2.4)),x+(Math.random()-.5)*20,y,9+Math.random()*7,720,`--x:${n((Math.random()-.5)*110)}px;--y:${n(30+Math.random()*50)}px`)};
 const cls=(e,c,ms)=>{if(calm)return;e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c);if(ms)setTimeout(()=>e.classList.remove(c),ms)};
 const setF=(f,o2)=>{fi.innerHTML=friend(g.who,f,o2);g.face=f};
 const jc=()=>{const q=[...g.d.jam].reverse().find(x=>x.c!=='milk');return q?JAM[q.c][0]:g.d.jam.length?'#FFF3DC':'#D9964E'};
 /* ----- 畫餅乾 ----- */
 const NS='http://www.w3.org/2000/svg';let L3=null,jG=null;
 function draw(){const d=g.d;const u=uid();cw.innerHTML=cookA()+`<clipPath id="${u}"><path d="${HIN}"/></clipPath><g class="ckgd"></g><g clip-path="url(#${u})"><g class="ckj"></g></g><g class="ckfc"></g><g class="ckp"></g><g class="ckt2"></g>`;jG=$q('.ckj',cw);jam();$q('.ckfc',cw).innerHTML=d.face?faceC(d.face===1?'':d.face):'';$q('.ckp',cw).innerHTML=d.pearl.map(q=>pea(q[0],q[1],q[2])).join('');tops();guide()}
 function jam(){jG.innerHTML=runs(g.d.jam).map(r=>`<g data-c="${r[0].c}">${jLay(r)}</g>`).join('');const l=jG.lastElementChild;L3=l?{c:l.dataset.c,g:[...l.children]}:null}
 function tops(){$q('.ckt2',cw).innerHTML=g.d.top.map((q,i)=>`<g data-i="${i}"${q.nw?' class="ckpp"':''}><g transform="translate(${n(q.x)} ${n(q.y)})"><g class="ckfs">${E(1,14,18,8,'#5A2A1A',OP(.22))}<g transform="rotate(${n(q.r||0)})">${FR[q.k]()}</g></g></g></g>`).join('');g.d.top.forEach(q=>{q.nw=0})}
 function guide(){const e=$q('.ckgd',cw);if(!e)return;const s=g.step;let h='';const D=' fill="none" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round"',D2=' fill="none" stroke="#C0793A" stroke-width="2.4" stroke-dasharray="10 9" stroke-linecap="round" opacity=".7"';if(s&&!g.free&&s.t==='jam'){if(s.p==='full')h=`<path d="${HIN}" fill="${JAM[s.c][0]}" opacity=".16"/><path d="${HIN}"${D}/><path d="${HIN}"${D2}/>`;else if(s.p==='ring')h=`<path d="${HMID}"${D}/><path d="${HMID}"${D2}/>`;else h=SPOT[s.n].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="21"${D}/><circle cx="${x}" cy="${y}" r="21"${D2}/>`).join('')}e.innerHTML='';const f=$q('.ckgt',cw);if(f)f.remove();
  if(s&&!g.free&&s.t==='top'&&g.diff==='easy')h=SPOT[s.its[0][1]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="22"${D}/><circle cx="${x}" cy="${y}" r="22"${D2}/>`).join('');
  if(h){const q=document.createElementNS(NS,'g');q.setAttribute('class','ckgt');q.innerHTML=h;cw.insertBefore(q,$q('.ckfc',cw))}}
 /* ----- 點菜卡 ----- */
 function card(){if(g.free||!g.o){cd.hidden=true;return}const o2=g.o;cd.hidden=false;const [,,w,h]=z.cb,wd=w>h*1.25,m=wd?Math.min((h-22)*1.1,w*.46):Math.min(w-30,h*.6),nst=o2.steps.length;cd.classList.toggle('k_wd',wd);cd.style.setProperty('--c',n(wd?cla(Math.min((h-20)/(nst*1.25),(w*.5)/(o2.steps.some(s=>s.t==='seq')?5.6:4.2)),17,40):cla(Math.min(h*.36/(nst>2&&!z.port?nst*1.15:2.3),w*.12),17,40))+'px');
  const chip=(s,i)=>{const dn=i<g.si,on=i===g.si;let q='';if(s.t==='jam')q=`<span class="k_a">${ICO.jam(s.c)}</span><span class="k_b">${ICO[s.p](s.c)}</span>${s.p==='dots'?`<b>×${s.n}</b>`:''}`;else if(s.t==='top')q=s.its.map(([k,m2])=>`<span class="k_b">${ICO.fr(k)}</span><b>×${m2}</b>`).join('');else if(s.t==='seq')q=s.seq.map((k,j)=>`<span class="k_c${on&&j===g.put.length?' k_nx':''}">${j<4||dn||(on&&j<g.put.length)?ICO.fr(k):'<b>?</b>'}</span>`).join('');else q=`<span class="k_a">${ICO.pearl(s.c)}</span>`;return `<p class="${dn?'k_dn':on?'k_on':''} t${s.t}">${q}${dn?`<i>${OKI}</i>`:''}</p>`};
  const back=g.cover&&!g.peek;cd.classList.toggle('k_back',!!back);cd.innerHTML=back?`<div class="ckbk">${svg('-60 -50 120 100',P(heartD(0,4,34),'#FF9AB8')+P(heartD(0,3,26),'#FFC2D4')+LN('M-15 4Q0 -11 15 4Q0 19 -15 4Z','#7A3A6A',4)+C(0,4,5,'#7A3A6A'))}</div>`:`<div class="ckpc" style="width:${n(m)}px;height:${n(m*.9)}px">${cookSVG(goal(o2))}</div><div class="ckch">${o2.steps.map(chip).join('')}</div>`}
 cd.onclick=()=>{g.touch=Date.now();if(!g.cover||g.peek||!['work','ready'].includes(g.ph))return;snd('pop');g.peek=1;card();later(()=>{g.peek=0;if(g.cover&&g.o)card()},3200)};
 /* ----- 工具 ----- */
 function tools(){const s=g.step;if(!s||g.ph!=='work'){tl.hidden=true;return}tl.hidden=false;const L=s.tool,m=L.length,two=m<=(z.port?3:2);tl.className=`cktl k${m}${g.free?' k_free':''}`;const ic=k=>s.t==='jam'?ICO.jam(k):s.t==='pearl'?ICO.pearl(k):ICO.fr(k);
  const col=z.port?(m>4?3:m===4?4:m):(z.sh?(m>4?3:m===3?3:2):2);tl.innerHTML=`<div class="ckgr" style="grid-template-columns:repeat(${col},minmax(0,1fr));grid-template-rows:repeat(${Math.ceil(m/col)},minmax(0,1fr))">${L.map(k=>`<button type="button" class="ckt${g.sel===k&&s.t!=='top'&&s.t!=='seq'?' k_sel':''}" data-k="${k}" aria-label="${s.t==='jam'?JAM[k][1]+'果醬':s.t==='pearl'?'糖珠':TX('i_'+k)}"><span>${ic(k)}</span></button>`).join('')}</div>${g.free?`<div class="ckrw">${s.t==='jam'?`<button type="button" class="ckwp" aria-label="重新擠">${svg('0 0 48 48','<path d="M10 26a14 14 0 1 0 5 -11" stroke="#8A4A7A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8 8l6 9l10 -3" stroke="#8A4A7A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')}</button>`:''}<button type="button" class="ckok btn">${TX('ok')}</button></div>`:''}`;
  const ok=$q('.ckok',tl);if(ok)ok.onclick=()=>{if(g.ph!=='work'||g.lock)return;g.lock=1;setTimeout(()=>{g.lock=0},420);snd('pop');next()};const wp=$q('.ckwp',tl);if(wp)wp.onclick=()=>{snd('whoosh');g.d.jam=[];g.dn=null;jam();pl.querySelector('.ckdr').innerHTML='';g.touch=Date.now()}}
 const tb=k=>tl.querySelector(`.ckt[data-k="${k}"]`);
 const wrong=(k,right,ln)=>{g.miss=(g.miss||0)+1;snd('hint');const b=tb(k);if(b)cls(b,'k_no',500);if(g.miss>=2){const w=tb(right);if(w)w.classList.add('k_gl')}tell(ln)};
 /* ----- 一步一步 ----- */
 function pick(){g.ph='pick';const d=document.createElement('div');d.className='ckpk';const s1={jam:[{k:'f',c:'straw'}],top:[{k:'marsh',x:-46,y:-32},{k:'berry',x:46,y:-32},{k:'banana',x:0,y:26}],pearl:[]},s2={jam:[{k:'s',c:'blue',p:[[-70,-20],[-30,-50],[-6,-6],[30,-52],[70,-20]]},{k:'s',c:'orange',p:[[-40,24],[0,52],[40,24]]}],top:[{k:'straw',x:0,y:18}],pearl:[[-50,-40,'#FFCF45'],[52,-44,'#6EB8F6'],[-30,6,'#8ED27A'],[34,2,'#FF8FB8'],[-60,-10,'#FFFFFF'],[62,-14,'#FFCF45']]};
  d.innerHTML=`<b>${ht(TX('pick'))}</b><div><button type="button" data-m="0"><span class="k_crd">${cookSVG(s1)}<i>${ICO.fr('marsh')}${ICO.fr('berry')}${ICO.fr('banana')}</i></span><em>${TX('m1')}</em></button><button type="button" data-m="1"><span>${cookSVG(s2)}</span><em>${TX('m2')}</em></button></div>`;let pg=null;const M3=window.MENU34,SK=window.MSKIN34;if(M3&&SK&&M3.SCN.bg_kit&&!window.__e34old){root.appendChild(d);try{pg=menu34(d,s1,s2)}catch(e){console.log('ck34 menu',e)}}if(!pg)st.appendChild(d);sayL([TX('pick')]);g.tip=[TX('pick')];
  d.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(g.ph!=='pick')return;g.ph='go';snd('pop');g.free=b.dataset.m==='1';if(g.free){g.total=1;g.surAt=-1}d.classList.add('k_out');setTimeout(()=>{d.remove();if(pg)setTimeout(()=>{try{pg.lay.remove()}catch(e){}root.classList.remove('m34hid','m34rt')},pg&&!calm?90:30)},calm?0:pg?40:260);start(true)})}
 // 選單：跟「小小廚師」同一套（MSKIN34.page：整個廚房、場景卡片、主角和等著吃的朋友）；按新的卡片就是按原本那一顆
 function menu34(d,s1,s2){const M3=window.MENU34,SK=window.MSKIN34,K3=M3.K,b=d.querySelectorAll('button');const nest=(x,y,w,h,v,t)=>`<g transform="${t||''}">${String(v).replace(/^<svg /,`<svg x="${x}" y="${y}" width="${w}" height="${h}" `)}</g>`;
  // 廚房的檯面：後面是磁磚牆、窗戶、架子；看點菜卡＝粉紅桌巾，自己設計＝黃色桌巾
  const sc=(c,q)=>(W,H)=>{const {R:r3,G:G3,E:e3,T:t3,L:l3,P:p3,OP:o3,rng,flw,lt:l4}=K3,wide=W>H*1.25,u=Math.min(W/300,H/(wide?180:260)),y0=H*(wide?.6:.62);let o=r3(0,0,W,H,G3(c[0],c[1]));for(let y=0,j=0;y<y0;y+=22*u,j++)for(let x=-(j%2)*17*u;x<W;x+=34*u)o+=r3(x,y,32*u,20*u,'#FFFFFF',3*u,o3(.36));
   const wx=W*(q?.2:.8);o+=t3(wx,38*u,u,r3(-31,-28,62,56,'#FFFFFF',6)+r3(-26,-23,52,46,G3('#8FD3F6','#E2F6FF'),3)+p3('M-26 23V13Q-8 2 8 11T26 9V23Z','#9AD684')+r3(-1.5,-23,3,46,'#FFFFFF')+p3('M-32 -29H32V-15Q21 -6 10.600 -15Q0 -6 -10.600 -15Q-21 -6 -32 -15Z',c[2]));
   const sx=W*(q?.66:.3),sy=52*u;o+=r3(sx-58*u,sy,116*u,5*u,'#D8A468',2.500*u)+[-42,-16,12,40].map((x,i)=>i===2?t3(sx+x*u,sy,u,p3('M-9 0V-13H9V0Z','#FFFFFF')+C(-3,-16,4,'#FF8FB8')+C(4,-17,4,'#FFD24D')+C(0,-21,4,'#B8A4F4')):t3(sx+x*u,sy,u,r3(-9,-20,18,20,G3(['#FFC2D4','#FFE79A','','#BFE6FF'][i],['#FF8FB0','#F6B93A','','#6EB8F6'][i]),4)+r3(-10,-24,20,6,'#FFFFFF',2.500)+r3(-6,-13,12,7,'#FFFFFF',2,o3(.85)))).join('');
   o+=r3(0,y0,W,H-y0,G3(l4(c[2],.55),l4(c[2],.12)))+r3(0,y0,W,4*u,'#FFFFFF',0,o3(.7));for(let x=0,i=0;x<W;x+=15*u,i++)if(i%2)o+=r3(x,y0+4*u,15*u,H-y0,'#FFFFFF',0,o3(.2));return o};
  M3.SCN.ck_card=sc(['#FFF1DC','#FFD9C2','#FF9AB8'],0);M3.SCN.ck_free=sc(['#EAF6FF','#CFE8FB','#FFD063'],1);
  const plate=(x,y,k)=>E(x,y+4*k,64*k,17*k,'#5A3A4A',OP(.16))+E(x,y,62*k,17*k,'#FFFFFF')+E(x,y-1.500*k,61*k,15.500*k,'#F4F7FD')+E(x,y-1.500*k,46*k,10.500*k,'#DDEAF8');
  // 左邊那張：盤子上的餅乾＋夾起來的點菜卡（上面有同一片餅乾和要放的三樣）
  const A0=`<svg viewBox="0 0 300 200" aria-hidden="true">${plate(98,150,1.12)}${nest(26,30,146,132,cookSVG(s1),'rotate(-4 98 96)')}<g transform="rotate(5 232 92)">${R(180,20,104,146,'#5A3A4A',12,OP(.14)+' transform="translate(2 5)"')}${R(180,20,104,146,'#FFFDF6',12)}<rect x="185" y="25" width="94" height="136" rx="9" fill="none" stroke="#FFB4CC" stroke-width="2.6" stroke-dasharray="7 5"/>${nest(192,32,80,72,cookSVG(s1))}${nest(188,116,30,30,ICO.fr('marsh'))}${nest(217,116,30,30,ICO.fr('berry'))}${nest(246,116,30,30,ICO.fr('banana'))}${R(214,8,36,20,'#FF8FB0',6)}${R(220,12,24,5,'#FFC6D8',2.5)}</g></svg>`;
  // 右邊那張：一片畫得滿滿的餅乾、兩瓶果醬、旁邊散著水果和糖珠
  const A1=`<svg viewBox="0 0 300 200" aria-hidden="true">${nest(198,34,56,92,ICO.jam('straw'),'rotate(9 226 80)')}${nest(238,52,54,88,ICO.jam('blue'),'rotate(16 265 96)')}${plate(118,152,1.16)}${nest(40,26,158,142,cookSVG(s2),'rotate(4 118 96)')}${nest(208,130,36,36,ICO.fr('straw'))}${nest(246,142,34,34,ICO.fr('kiwi'))}${nest(6,142,34,34,ICO.fr('orange'))}${[[30,184,'#FF8FB8'],[200,178,'#6EB8F6'],[214,186,'#FFCF45'],[48,190,'#8ED27A'],[288,180,'#B8A4F4']].map(q=>`<g transform="translate(${q[0]} ${q[1]}) scale(1.3)">${pea(0,0,q[2])}</g>`).join('')}</svg>`;
  const pg=SK.page({id:'cookie34',src:()=>d,bg:'bg_kit',life:false,tap1:1,cols:{pt:1,ls:2,low:2},tip:()=>TX('pick'),items:()=>[{el:b[0],k:'0',name:TX('m1'),scn:'ck_card',friend:A0,cls:'ckp34',ax:.5,c1:'#FF9AC0',c2:'#E8648E'},{el:b[1],k:'1',name:TX('m2'),scn:'ck_free',friend:A1,cls:'ckp34',ax:.5,c1:'#F6B955',c2:'#DB9030'}]});
  if(!pg)return null;const p=pg.lay.querySelector('.m34kp');if(p)p.innerHTML=friend(g.fr[0]||'bear','look',{pose:'wave'})||p.innerHTML;return pg}
 function start(first){g.ph='tray';g.rk='';g.d={jam:[],top:[],pearl:[],face:0};g.cover=0;g.peek=0;g.step=null;g.si=-1;g.o=null;g.put=[];g.sm=!g.free&&g.n===g.surAt?g.sur:'';card();tl.hidden=true;goB.hidden=true;if(z.port){fit();fr.classList.remove('k_mv');box(fr,[z.fx-z.fh/2,z.fy-z.fh*.94,z.fh,z.fh])}pl.querySelector('.ckdr').innerHTML='';pl.querySelector('.ckmi').innerHTML='';ck.style.display='none';g.who='';
  fr.className='ckfr k_ad'+(calm?'':' k_in');fi.innerHTML=adultA(3);fi.className='ckfi';tell(first?'bake':'slide',first?[]:[]);if(first)later(()=>{if(g.ph==='tray')tell('slide')},4200);later(()=>{if(g.ph==='tray')show('tray')},first?1600:900);g.touch=Date.now()}
 function slide(){if(g.ph!=='tray')return;g.ph='slide';hide();snd('whoosh');cls(fi,'k_tilt',900);const q=z.fh;ck.style.display='';draw();ckAt(z.fx+q*.02,z.fy-q*.94+q*.52,z.s*.3,-14);later(()=>{fi.innerHTML=adultA(2)},120);fly([z.cx,z.cy,z.s,0],820,z.port?26:60,()=>{snd('pop');tn(150,.12,.09,'triangle');cls(cw,'k_land',620);crumbs(z.cx,z.cy+60*z.s,8);
   if(g.sm==='smile')later(()=>{g.d.face=1;$q('.ckfc',cw).innerHTML=faceC('');cls(cw,'k_wig',900);snd('ding22');spark(z.cx,z.cy,10);tell('smile');later(guest,2300)},500);else later(guest,650)},340)}
 function guest(){fr.classList.add('k_out');later(()=>{g.who=g.fr[g.n%g.fr.length];fr.className='ckfr'+(calm?'':' k_in');setF('look',{pose:'wave'});cls(fi,'k_hop',700);g.ph='work';g.si=-1;if(g.free){g.o=null;g.fs=[{t:'jam',tool:JK},{t:'top',tool:FK},{t:'pearl',tool:PK}];tell('f_jam');next(true)}else{g.o=order(g.diff,g.n,g.used||(g.used={}));
    if(g.o.flip){g.si=0;g.step=null;card();tell('hi',[]);g.ph='look';later(()=>{tell('flip')},2200);later(()=>{g.cover=1;snd('whoosh');g.ph='work';g.si=-1;next()},5600)}else{tell('hi');next(false,1500)}}},calm?60:360)}
 const LN2=s=>s.t==='jam'?({full:'full',dots:'dots',ring:'ring'})[s.p]:s.t==='top'?'top':s.t==='seq'?'seq':'pearl';
 function next(first,wait){g.si++;g.put=[];g.miss=0;g.sel=null;const S0=g.free?g.fs:g.o.steps;g.step=S0[g.si]||null;g.dn=null;g.touch=Date.now();if(!g.step)return ready();g.cov=new Uint8Array(g.step.t==='jam'&&g.step.p==='ring'?mid().length:gp().length);g.jam0=g.d.jam.length;
  if(g.free){if(!first)tell(['f_jam','f_top','f_pearl'][g.si])}else{const k=g.step.t==='jam'&&g.si&&g.o.steps[g.si-1].t==='jam'?'jams':LN2(g.step);const f=()=>{if(g.ph==='work'&&g.step)tell(k,k==='jams'?[]:[])};wait?later(f,wait):f()}
  if(g.free&&(g.step.t==='jam'||g.step.t==='pearl'))g.sel=g.step.t==='jam'?'straw':'mix';guide();card();tools();if(g.who)setF('look')}
 function doneStep(ms){g.ph='wait';g.dn=null;snd('ding22');spark(z.cx,z.cy-20*z.s,9);if(g.who){setF('wow');cls(fi,'k_hop',700)}card();later(()=>{g.ph='work';next()},ms||900)}
 function ready(){g.ph='ready';g.step=null;guide();card();tl.hidden=true;goB.hidden=false;goB.innerHTML=`<span>${cookSVG(g.d)}</span><b>${TX('go')}</b>`;setF('wow',{pose:'clap'});cls(cw,'k_wig',900);tell('give')}
 /* ----- 手指 ----- */
 const loc=e=>{const r=z.R||(z.R=st.getBoundingClientRect());return [(e.clientX-r.left)*(z.w/r.width),(e.clientY-r.top)*(z.h/r.height)]},cl2=(x,y)=>[(x-z.cx)/z.s,(y-z.cy)/z.s];
 const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
 function lineOn(q){const c=q.c;if(!L3||L3.c!==c){const w=mk('g',{'data-c':c});const gs=[mk('g',{}),mk('g',{}),mk('g',{})];gs.forEach(x=>w.appendChild(x));jG.appendChild(w);L3={c,g:gs}}
  if(q.k==='d'){q.el=[mk('ellipse',{fill:jd(c)}),mk('circle',{fill:JAM[c][0]}),mk('ellipse',{fill:jh(c),opacity:.9})]}else q.el=[mk('path',{fill:'none',stroke:jd(c),'stroke-width':JW+4.6,'stroke-linecap':'round','stroke-linejoin':'round',transform:'translate(0 2.4)'}),mk('path',{fill:'none',stroke:JAM[c][0],'stroke-width':JW,'stroke-linecap':'round','stroke-linejoin':'round'}),mk('path',{fill:'none',stroke:jh(c),'stroke-width':4.4,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.62,transform:'translate(-4 -6)'})];
  q.el.forEach((e,i)=>L3.g[i].appendChild(e));upd(q)}
 function upd(q){if(!q.el)return;if(q.k==='d'){const [a,b,h]=q.el;a.setAttribute('cx',n(q.x));a.setAttribute('cy',n(q.y+2.6));a.setAttribute('rx',n(q.r+2.2));a.setAttribute('ry',n(q.r+1.6));b.setAttribute('cx',n(q.x));b.setAttribute('cy',n(q.y));b.setAttribute('r',n(q.r));h.setAttribute('cx',n(q.x-q.r*.34));h.setAttribute('cy',n(q.y-q.r*.4));h.setAttribute('rx',n(q.r*.3));h.setAttribute('ry',n(q.r*.18))}else{const d=sp(q.p);q.el.forEach(e=>e.setAttribute('d',d))}}
 const offL=q=>{if(q.el){q.el.forEach(e=>e.remove());q.el=null}};
 function cover(x,y,r){const s=g.step;if(!s||s.t!=='jam')return;const L=s.p==='ring'?mid():gp(),r2=r*r;for(let i=0;i<L.length;i++)if(!g.cov[i]){const a=L[i][0]-x,b=L[i][1]-y;if(a*a+b*b<r2)g.cov[i]=1}}
 const pct=()=>{let s=0;for(let i=0;i<g.cov.length;i++)s+=g.cov[i];return s/g.cov.length};
 function drip(x,y){const d=pl.querySelector('.ckdr');if(d.childElementCount>13)return;const a=x/126,b=y/98;if(a*a+b*b>1.02)return;const e=mk('g',{});e.innerHTML=E(x,y+1.4,8.6,6,jd(g.sel))+E(x,y,8,5.4,JAM[g.sel][0])+E(x-2.4,y-1.8,2,1.1,jh(g.sel));d.appendChild(e)}
 function bottle(k,x,y,p){let b=g.bt;if(!b){b=g.bt=document.createElement('div');b.className='ckbt';fxE.appendChild(b)}if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=`<span>${p?ICO.pearl(k):ICO.jam(k)}</span>`}const h=cla(z.s*92,64,150);b.style.width=n(h*.62)+'px';b.style.height=n(h)+'px';b.style.transform=`translate(${n(x-h*.31)}px,${n(p?y-h*1.12:y-h*1.02)}px)`}
 const bOff=()=>{if(g.bt){g.bt.remove();g.bt=null}};
 function tickle(){if(g.d.face&&!g.tk){g.tk=1;$q('.ckfc',cw).innerHTML=faceC('tickle');cls(cw,'k_wig',1300);[700,880,760,980].forEach((f,i)=>tn(f,.09,.05,'triangle',i*.1));tell('tickle');later(()=>{if(g.d&&g.d.face)$q('.ckfc',cw).innerHTML=faceC('')},1500)}}
 function sprinkle(x,y){if(!g.dn||g.d.pearl.length>=96)return;const c=PRL[g.sel],m=2;for(let i=0;i<m;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*24,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.8,co=rr(c);if(inI(px,py)){if(g.d.pearl.some(q=>Math.hypot(q[0]-px,q[1]-py)<6.4))continue;const q=[Math.round(px*10)/10,Math.round(py*10)/10,co];g.d.pearl.push(q);g.pn=(g.pn||0)+1;const e=mk('g',{class:'ckpd'});e.innerHTML=pea(...q);$q('.ckp',cw).appendChild(e);if(g.pn%3===0)tn(1100+Math.random()*900,.05,.025,'sine')}else if(!calm&&Math.random()<.5)fx('k_cb',svg('-6 -6 12 12',C(0,0,4.6,co)),z.cx+px*z.s,z.cy+py*z.s,10,720,`--x:${n((Math.random()-.5)*60)}px;--y:${n(20+Math.random()*30)}px`)}}
 const ghost=(k,x,y)=>{const h=54*z.s;const d=document.createElement('div');d.className='ckdg';d.style.cssText=`width:${n(h)}px;height:${n(h)}px`;d.innerHTML=ICO.fr(k);d.mv=(a,b)=>{d.x=a;d.y=b;d.style.transform=`translate(${n(a-h/2)}px,${n(b-h/2)}px)`};d.mv(x,y);fxE.appendChild(d);return d};
 const need=()=>{const s=g.step;if(g.free)return null;if(s.t==='seq')return s.seq[g.put.length];const c={};g.put.forEach(k=>c[k]=(c[k]||0)+1);const r=s.its.find(([k,m])=>(c[k]||0)<m);return r?r[0]:null};
 const can=k=>{const s=g.step;if(g.free)return g.d.top.length<16?1:0;if(s.t==='seq')return s.seq[g.put.length]===k?1:0;const i=s.its.find(q=>q[0]===k);if(!i)return 0;return g.put.filter(x=>x===k).length<i[1]?1:2};
 const spot=()=>{const L=SPOT[g.free?6:g.step.t==='seq'?6:cla(g.step.its.reduce((a,q)=>a+q[1],0),1,6)];return L.find(([x,y])=>!g.d.top.some(q=>Math.hypot(q.x-x,q.y-y)<26))||[ri(-50,50),ri(-46,20)]};
 function putF(k,x,y){let a=0;while(g.d.top.some(q=>Math.hypot(q.x-x,q.y-y)<16)&&a++<8){const nx=x+(Math.random()-.5)*34,ny=y+(Math.random()-.5)*34;if(inI(nx,ny)){x=nx;y=ny}}g.d.top.push({k,x,y,r:ri(-16,16),nw:1});g.put.push(k);tops();snd('pop');tn(320+g.put.length*60,.1,.06,'triangle');if(g.free){g.touch=Date.now();return}
  const c=g.step.t==='seq'?0:g.put.filter(q=>q===k).length;if(c)sayL([String(c)]);g.miss=0;tl.querySelectorAll('.k_gl').forEach(b=>b.classList.remove('k_gl'));if(!need())doneStep(1000);else card()}
 st.addEventListener('pointerdown',e=>{if(!live()||g.dn)return;z.R=null;g.touch=Date.now();hide();const b=e.target.closest&&e.target.closest('button'),t=b&&b.classList.contains('ckt')?b:null;if(b&&!t)return;if(e.target.closest&&e.target.closest('.ckcd,.overlay,.ckpk'))return;
  if(g.ph==='tray'){e.preventDefault();slide();return}const [X,Y]=loc(e),[x,y]=cl2(X,Y);
  if(g.ph==='ready'){if(inO(x/1.1,y/1.1)){e.preventDefault();cap(e);g.dn={id:e.pointerId,t:'give',X,Y,mv:0}}return}
  if(g.ph!=='work'||!g.step)return;const s=g.step;e.preventDefault();
  if(t){const k=t.dataset.k;if(s.t==='jam'||s.t==='pearl'){if(!g.free&&k!==s.c){wrong(k,s.c,s.t==='jam'?'w_jam':'w_pearl');return}g.sel=k;g.miss=0;snd('pop');tl.querySelectorAll('.ckt').forEach(q=>{q.classList.toggle('k_sel',q===t);q.classList.remove('k_gl')});cap(e);g.dn={id:e.pointerId,t:'carry',X,Y,mv:0};return}
   const c=can(k);if(c!==1){if(c===2){snd('hint');cls(t,'k_no',500);tell('enough')}else if(!g.free)wrong(k,need(),s.t==='seq'?'w_seq':'w_fr');return}cap(e);const d=ghost(k,X,Y);g.dn={id:e.pointerId,t:'new',k,X,Y,mv:0,el:d};return}
  if(s.t==='jam'||s.t==='pearl'){if(!g.sel){if(Math.hypot(x/110,y/96)<1.2){snd('hint');const w=!g.free&&tb(s.c);if(w)w.classList.add('k_gl');tell(s.t==='jam'?'jam':'pearl')}return}cap(e);begin(e.pointerId,X,Y,x,y);return}
  let bi=-1,bd=27;g.d.top.forEach((q,i)=>{const d=Math.hypot(q.x-x,q.y-y);if(d<bd){bd=d;bi=i}});if(bi>=0){cap(e);const q=g.d.top[bi];g.d.top.splice(bi,1);tops();g.dn={id:e.pointerId,t:'move',q,k:q.k,X,Y,mv:0,el:ghost(q.k,X,Y)};snd('pop')}},{passive:false});
 const cap=e=>{try{st.setPointerCapture(e.pointerId)}catch(_){}};
 function begin(id,X,Y,x,y){const s=g.step;if(s.t==='pearl'){g.dn={id,t:'pearl',X,Y,x,y,mv:0,tm:0};bottle(g.sel,X,Y,1);g.bt.classList.add('k_shk');sprinkle(x,y);return}const q={k:'d',c:g.sel,x,y,r:12};g.dn={id,t:'jam',X,Y,x,y,mv:0,q,t0:performance.now(),sq:0};bottle(g.sel,X,Y);g.bt.classList.add('k_sqz');lineOn(q);cover(x,y,16);if(!inO(x,y))drip(x,y);tickle();grow()}
 function grow(){const d=g.dn;if(!d||d.t!=='jam'&&d.t!=='pearl'||!live())return;const t=performance.now();if(d.t==='pearl'){if(t-d.tm>60){d.tm=t;sprinkle(d.x,d.y)}}else if(d.q.k==='d'){d.q.r=Math.min(24,12+(t-d.t0)*.018);upd(d.q);if(t-d.sq>150&&d.q.r<24){d.sq=t;tn(190+d.q.r*8,.1,.035)}}requestAnimationFrame(grow)}
 st.addEventListener('pointermove',e=>{const d=g.dn;if(!d||e.pointerId!==d.id||!live())return;const [X,Y]=loc(e),[x,y]=cl2(X,Y);d.mv=Math.max(d.mv,Math.hypot(X-d.X,Y-d.Y));g.touch=Date.now();
  if(d.t==='carry'){if(d.mv>12&&inO(x/1.06,y/1.06)){g.dn=null;begin(e.pointerId,X,Y,x,y);requestAnimationFrame(grow)}else if(d.mv>12)bottle(g.sel,X,Y,g.step.t==='pearl');return}
  if(d.t==='new'||d.t==='move'){d.el.mv(X,Y);return}if(d.t==='give'){if(d.mv>8)ckAt(z.cx+X-d.X,z.cy+Y-d.Y,z.s,0);return}
  if(d.t==='pearl'){d.x=x;d.y=y;bottle(g.sel,X,Y,1);return}
  bottle(g.sel,X,Y);let q=d.q;if(q.k==='d'){if(Math.hypot(x-q.x,y-q.y)<8)return;const x0=q.x,y0=q.y;offL(q);d.q=q={k:'s',c:q.c,p:[[x0,y0]]};lineOn(q);d.st=(d.st||0)+1}
  const l=q.p[q.p.length-1],ds=Math.hypot(x-l[0],y-l[1]);if(ds<4.5)return;const m=Math.ceil(ds/9);for(let i=1;i<=m;i++)cover(l[0]+(x-l[0])*i/m,l[1]+(y-l[1])*i/m,17);q.p.push([Math.round(x*10)/10,Math.round(y*10)/10]);upd(q);const t=performance.now();if(t-d.sq>110){d.sq=t;tn(200+Math.random()*50+(g.cov?pct()*160:0),.09,.035);if(!inO(x,y))drip(x,y)}
  if(q.p.length>46){g.d.jam.push(q);d.q={k:'s',c:q.c,p:[q.p[q.p.length-1].slice()]};lineOn(d.q)}
  if(!g.free&&(g.step.p==='full'&&pct()>.68||g.step.p==='ring'&&pct()>.86))jamDone()},{passive:true});
 function endJam(){const d=g.dn;if(d&&d.q){const q=d.q;if(q.k==='s'&&q.p.length<2){q.p.push([q.p[0][0]+.2,q.p[0][1]])}g.d.jam.push(q)}g.dn=null;bOff()}
 function jamDone(){const s=g.step;endJam();if(s.p==='full'){const c=s.c;g.d.jam=g.d.jam.slice(0,g.jam0).concat([{k:'f',c}]);jam();const l=jG.lastElementChild;if(l&&!calm)l.classList.add('ckfl');cls(cw,'k_wig',800);tell('flat');doneStep(1700)}else doneStep(1100)}
 function up(e){const d=g.dn;if(!d||e.pointerId!==d.id)return;g.touch=Date.now();if(d.t==='carry'){g.dn=null;bOff();if(d.mv<14&&g.step&&g.step.t==='pearl'&&g.ph==='work'){g.dn=d;for(let i=0;i<5;i++)sprinkle(ri(-54,54),ri(-46,26));g.dn=null;chkP()}return}
  if(d.t==='jam'){const q=d.q;endJam();if(!g.free&&g.step&&g.step.p==='dots'&&g.ph==='work'){const bx=q.k==='d'?[q.x,q.y]:q.p[Math.floor(q.p.length/2)];const p=g.put;if(inI(bx[0],bx[1])&&!p.some(a=>Math.hypot(a[0]-bx[0],a[1]-bx[1])<20)){p.push(bx);sayL([String(p.length)]);snd('pop');if(p.length>=g.step.n)doneStep(1000)}}return}
  if(d.t==='pearl'){g.dn=null;bOff();chkP();return}
  if(d.t==='give'){g.dn=null;const [X,Y]=z.k;const nf=Math.hypot(X-z.fx,Y-(z.fy-z.fh*.4))<z.fh*.62||d.mv<10||(z.port?Y<z.cy-70:X<z.cx-90||Y<z.cy-80);if(nf)give();else fly([z.cx,z.cy,z.s,0],260,0);return}
  g.dn=null;const [x,y]=cl2(d.el.x,d.el.y);
  if(d.t==='move'){d.el.remove();const ok=inO(x,y);if(!ok&&g.free){const i=g.put.indexOf(d.k);if(i>=0)g.put.splice(i,1);snd('whoosh');return}if(ok){d.q.x=x;d.q.y=y}d.q.nw=1;g.d.top.push(d.q);tops();snd('pop');return}
  if(inO(x,y)&&d.mv>14){d.el.remove();putF(d.k,x,y);return}
  if(d.mv<=14){const [a,b]=spot();const [x0,y0]=[d.el.x,d.el.y],t0=performance.now(),X1=z.cx+a*z.s,Y1=z.cy+b*z.s,w=g.step;g.fl=(g.fl||0)+1;if(g.fl>1){g.fl--;d.el.remove();return}const f=()=>{if(!live()){d.el.remove();return}const t=calm?1:Math.min(1,(performance.now()-t0)/300);d.el.mv(x0+(X1-x0)*t,y0+(Y1-y0)*t-Math.sin(t*3.14)*60);if(t<1)requestAnimationFrame(f);else{g.fl--;d.el.remove();if(g.step===w&&g.ph==='work'&&can(d.k)===1)putF(d.k,a,b)}};f();return}
  d.el.classList.add('k_back');const b=tb(d.k);if(b){const r=b.getBoundingClientRect(),q=st.getBoundingClientRect();d.el.mv(r.left-q.left+r.width/2,r.top-q.top+r.height/2)}setTimeout(()=>d.el.remove(),calm?0:260)}
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 function chkP(){if(!g.free&&g.step&&g.step.t==='pearl'&&g.ph==='work'&&(g.pn||0)>=16){g.pn=0;doneStep(1000)}}
 goB.onclick=()=>{if(g.ph!=='ready')return;snd('pop');give()};
 /* ----- 送給朋友 ----- */
 const mouth=()=>[z.fx,z.fy-z.fh*.94+z.fh*.5];
 // 念這句，念完才往下（最少 min、最多 max 毫秒；沒開聲音或沒錄音時等 min）
 const wt=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,Math.max(260,ms*.6)):ms)),sayW=(k,min,max)=>Promise.all([Promise.race([tell(k),new Promise(r=>setTimeout(r,max))]),wt(min)]);const then=(q,f)=>q.then(()=>{if(live())f()});
 // 時間表（到下一盤）：平常約 5.5～7 秒；笑笑餅乾、小小餅乾的回合，那句話和吃餅乾同時進行，朋友的反應只演動作不另外說話，最長 8 秒
 function give(){if(g.ph!=='ready')return;g.ph='give';g.tg=performance.now();goB.hidden=true;hide();tip.hidden=true;cd.hidden=true;if(z.port){z.fh*=1.32;z.fx=z.w*.5;fr.classList.add('k_mv');box(fr,[z.fx-z.fh/2,z.fy-z.fh*.94,z.fh,z.fh])}g.made.push(JSON.parse(JSON.stringify(g.d,(k,v)=>k==='el'?undefined:v)));const isM=g.sm==='mini'&&!g.mini;if(isM){pl.querySelector('.ckmi').innerHTML=`<g class="ckmh"><g transform="translate(0 6) scale(.34)">${cookA()+faceC('')}</g></g>`}
  const [mx,my]=mouth();setF('open',{pose:'hold'});const k=z.fh*.4/208;g.quiet=null;
  if(g.sm==='smile'){fly([mx,my+z.fh*.2,k*1.25,0],600,40,()=>{setF('heart',{pose:'hold'});spark(mx,my,10);g.quiet=sayW('keep',3600,6500);later(()=>toJar(()=>{g.d=Object.assign({},g.d,{face:0});draw();ckAt(z.cx,z.cy,z.s*.6,0);ck.style.display='';setF('open',{pose:'hold'});fly([mx,my+z.fh*.1,k,0],460,40,()=>bites(k))}),470)});return}
  if(isM){g.mini=1;g.quiet=mini()}
  fly([mx,my+z.fh*.1,k,0],600,40,()=>bites(k))}
 function toJar(done){const s=cla(z.fh*.42,70,190),x=z.port?z.w*.84:z.sh?z.cx+150*z.s+s*.55:z.fx+z.fh*.62,y=z.sh?z.ty+s*.12:z.ty-s*.42;const j=document.createElement('div');j.className='ckjr'+(calm?'':' k_in');j.style.cssText=`left:${n(x-s/2)}px;top:${n(y-s/2)}px;width:${n(s)}px;height:${n(s)}px`;j.innerHTML=svg('-60 -76 120 128',jar34());st.insertBefore(j,mn);snd('pop');later(()=>fly([x,y+s*.14,s*.62/208,360],560,60,()=>{ck.style.display='none';j.innerHTML=svg('-60 -76 120 128',jar34()+T(0,2,.4,cookie(g.d))+LN('M-42 -36V20',WH,6,OP(.7)));cls(j,'k_wig',900);snd('ding22');g.jar=1;keep('ck34_smile',TX('n_smile'),cookSVG(g.d));later(done,320);later(()=>{j.classList.add('k_out');setTimeout(()=>j.remove(),400)},4300)}),280)}
 // 咬三口：餅乾上緣一口一口不見
 function bites(k){const id=uid();const B0=[[-46,-70,46],[44,-66,50],[0,-12,86]];const bump=(x,y,r)=>[0,1,2,3,4].map(i=>{const a=.35+i*.6;return C(x+Math.cos(a)*r,y+Math.sin(a)*r,r*.32,'#000')}).join('')+C(x,y,r,'#000');let i=0;const m=mk('mask',{id,maskUnits:'userSpaceOnUse',x:-130,y:-120,width:260,height:240});m.innerHTML=R(-130,-120,260,240,'#fff')+'<g></g>';ck.insertBefore(m,cw);cw.setAttribute('mask',`url(#${id})`);const [mx,my]=mouth();
  const step=()=>{if(i>=3){ck.style.display='none';cw.removeAttribute('mask');m.remove();setF('chew');cls(fi,'k_mnc',900);later(react,600);return}m.lastElementChild.innerHTML+=bump(...B0[i]);i++;tn(170,.06,.09,'square');tn(120,.07,.07,'triangle',.05);crumbs(mx,my+z.fh*.06,6);setF(i%2?'chew':'open',{pose:'hold'});cls(fi,'k_bit',260);later(step,360)};later(step,200)}
 function react(){const k=g.re[g.n%g.re.length],[mx,my]=mouth(),c=jc();g.rk=k;const done=g.quiet?Promise.all([g.quiet,wt(calm?1500:2600)]):sayW('r_'+k,calm?1500:2600,5000);snd('gem');const end=()=>then(done,after);
  if(k==='float'){setF('puff',{pose:'up'});cls(fi,'k_flt',2600);for(let i=0;i<5;i++)later(()=>fx('k_up',svg('-14 -14 28 28',P(heartD(0,0,11),['#FF8FB8','#FFD24F','#8ED2F4'][i%3])),mx+(i-2)*z.fh*.17,my,z.fh*.13,1700),i*260)}
  else if(k==='beard'){setF('beard',{c});cls(fi,'k_nod',2500)}
  else if(k==='dance'){setF('yum',{c,pose:'wave'});cls(fi,'k_dnc',2600);for(let i=0;i<6;i++)later(()=>{tn([523,659,784,659,784,1047][i],.16,.06,'triangle');fx('k_up',svg('-14 -16 28 32',C(-4,9,5,['#FF8FB8','#62B0F2','#FFC23A'][i%3])+LN('M.6 9V-11L10 -7',['#FF8FB8','#62B0F2','#FFC23A'][i%3],2.8)),mx+(i%2?1:-1)*z.fh*(.3+Math.random()*.1),my,z.fh*.14,1500)},i*340)}
  else if(k==='hic'){[0,1,2].forEach(i=>later(()=>{setF('hic');cls(fi,'k_hic',420);tn(420,.05,.08,'sine');tn(760,.09,.08,'sine',.05);fx('k_up',svg('-16 -16 32 32',C(0,0,14,'#FFE0EC',OP(.7))+P(heartD(0,0,8),'#FF6F98')+E(-5,-6,3,2,WH,OP(.9))),mx+z.fh*.1,my-z.fh*.02,z.fh*(.15+i*.05),1700)},i*820))}
  else if(k==='star'){setF('star',{pose:'clap'});cls(fi,'k_shk',2400);[0,700,1400].forEach(t=>later(()=>spark(mx,my-z.fh*.1,10,z.fh*.11),t))}
  else if(k==='lick'){setF('lick',{pose:'hold'});const s=z.fh*.52,p=fx('k_lk',svg('-60 -60 120 120',C(0,2,54,'#8FC4E4')+C(0,0,54,'#CFEBFA')+C(0,0,44,'#FBFEFF')+E(-16,20,13,6,jc(),OP(.5))+E(-10,-46,12,7,'#8A2E44')+`<g class="k_tg">${P('M-20 -48H0V-20Q0 -7 -10 -7Q-20 -7 -20 -20Z','#FF8FA2')+LN('M-10 -44V-20','#E8708A',2.4)}</g>`),mx+z.fh*.043,my+z.fh*.15,s,calm?1700:2500);for(let i=0;i<4;i++)later(()=>tn(500+i*40,.1,.04,'sine'),i*520);later(()=>{if(p)spark(mx,my+z.fh*.1,8,z.fh*.1)},2200)}
  else{setF('yum',{c,pose:'up'});cls(fi,'k_rol',2500);later(()=>setF('dizzy'),calm?700:2000)}
  end()}
 function after(){if(g.ph!=='give')return;g.ph='bye';(g.tms=g.tms||[]).push([g.sm||'-',g.rk,Math.round(performance.now()-g.tg)]);const sh=g.sm==='mini';g.quiet=null;g.n++;g.sm='';later(()=>{if(g.n>=g.total)return finish();fr.classList.add('k_out');later(()=>start(false),calm?80:sh?150:260)},sh?20:100)}
 // 躲在下面的小小餅乾：餅乾一拿起來就看到，朋友在吃的時候寵物也跑來吃
 function mini(){const kind=(()=>{try{const k=S.look.pet;if(k&&petSVG(k,''))return k}catch(e){}return 'unicorn'})();const mi=pl.querySelector('.ckmi');snd('ding22');if(!calm)later(()=>mi.classList.add('k_hp'),420);later(()=>spark(z.cx,z.cy,9),420);
  const s1=sayW('mini',2300,4700);return new Promise(res=>{then(s1,()=>{const s=cla(z.s*118,84,210),x=z.cx+(z.port?z.w*.3:104*z.s),y=z.cy+(z.port?10:0);const p=document.createElement('div');p.className='ckpt'+(calm?'':' k_in');p.style.cssText=`left:${n(x-s/2)}px;top:${n(y-s*.5)}px;width:${n(s)}px;height:${n(s)}px`;try{p.innerHTML=petSVG(kind,'')}catch(e){}st.insertBefore(p,fxE);const s2=sayW('minip',2500,3300);const e=document.createElement('div');e.className='ckmf';e.style.cssText=`position:absolute;left:0;top:0;width:${n(z.s*88)}px;height:${n(z.s*76)}px;pointer-events:none;z-index:5`;
   later(()=>{const a=[z.cx,z.cy+6*z.s],b=[x-s*.12,y+s*.02],w=z.s*88,h=z.s*76;e.innerHTML=svg('-130 -112 260 224',cookA()+faceC(''));st.insertBefore(e,fxE);mi.innerHTML='';mi.classList.remove('k_hp');const t0=performance.now(),D=calm?1:520;const f=()=>{if(!live()){e.remove();return}const t=Math.min(1,(performance.now()-t0)/D),q=1-t*.5;e.style.transform=`translate(${n(a[0]+(b[0]-a[0])*t-w/2)}px,${n(a[1]+(b[1]-a[1])*t-Math.sin(t*3.14)*80*z.s-h/2)}px) scale(${n(q)}) rotate(${n(t*200)}deg)`;if(t<1)return requestAnimationFrame(f);e.remove();tn(170,.06,.09,'square');crumbs(x,y,7);cls(p,'k_hop',700);snd('gem');for(let i=0;i<4;i++)later(()=>fx('k_up',svg('-14 -14 28 28',P(heartD(0,0,11),'#FF8FB8')),x+(i-1.5)*s*.2,y-s*.3,s*.18,1600),i*160)};f()},600);
   then(s2,()=>{p.classList.add('k_out');setTimeout(()=>p.remove(),400);res()})})})}
 function finish(){g.ph='end';tip.hidden=true;cd.hidden=true;let m=0;try{m=window.__P5.gems('chef5Day')}catch(e){}{const s=st34();s.n=(s.n|0)+1;if(!g.free)s.sp=g.sur;sv2()}try{if(!calm)confetti()}catch(e){}
  const best=g.made[g.made.length-1];if(best){const k=Object.assign({},best,{face:0});let s=cookSVG(k);if(s.length>38000)s=cookSVG(Object.assign({},k,{pearl:k.pearl.slice(0,40),jam:k.jam.slice(0,60)}));keep(g.free?'ck34_mine':'ck34_heart',TX(g.free?'n_mine':'n_heart'),s)}
  const ov=overlay(root,`<div class="card ckend"><h2>${ht(TX(g.free?'e_free':'e_all'))}</h2><div class="ckrow n${g.made.length}">${g.made.map((d,i)=>`<figure><span>${cookSVG(d)}</span><u>${friend(g.fr[i%g.fr.length],'yum',{pose:'wave',c:'#FF8FA2'})}</u></figure>`).join('')}</div>${m?`<p class="ckgm">${(()=>{try{return gem('#7FD8FF')}catch(e){return ''}})()}<b>×${m}</b></p>`:''}<div class="row"><button class="btn" id="ckag" type="button">${TX('again')}</button><button class="btn2" id="ckbk" type="button">回廚房</button></div></div>`);
  sayL([TX(g.free?'e_free':'e_all')]);let u=0;$q('#ckag',ov).onclick=()=>{if(u)return;u=1;snd('pop');SCREENS.cookie34({diff,test:o.test})};$q('#ckbk',ov).onclick=()=>{if(u)return;u=1;snd('pop');leave()}}
 /* ----- 沒動作的時候示範 ----- */
 function show(k){if(!live())return;let a,b;const w=cla(z.s*46,40,72);if(k==='tray'){a=b=[z.fx+z.fh*.02,z.fy-z.fh*.38]}else if(k==='jam'||k==='pearl'){if(!g.sel){const t=tb(g.step.c);if(!t)return;t.classList.add('k_gl');const r=t.getBoundingClientRect(),q=st.getBoundingClientRect();a=[r.left-q.left+r.width/2,r.top-q.top+r.height/2];b=[z.cx,z.cy]}else{a=[z.cx-60*z.s,z.cy-30*z.s];b=[z.cx+60*z.s,z.cy-10*z.s]}}
  else if(k==='top'||k==='seq'){const t=tb(need()||g.step.tool[0]);if(!t)return;if(!g.free)t.classList.add('k_gl');const r=t.getBoundingClientRect(),q=st.getBoundingClientRect(),p=spot();a=[r.left-q.left+r.width/2,r.top-q.top+r.height/2];b=[z.cx+p[0]*z.s,z.cy+p[1]*z.s]}else{a=[z.cx,z.cy];b=mouth()}
  hand.hidden=false;hand.style.cssText=`width:${n(w)}px;height:${n(w)}px;--ax:${n(a[0]-w*.3)}px;--ay:${n(a[1]-w*.1)}px;--bx:${n(b[0]-w*.3)}px;--by:${n(b[1]-w*.1)}px`;hand.className='ckhd'+(a===b?' k_tp':'')}
 function hide(){hand.hidden=true}
 const iv=setInterval(()=>{if(!live()){clearInterval(iv);clean();return}if(document.hidden||g.dn)return;const i=Date.now()-g.touch;if(i<8000)return;g.touch=Date.now();if(g.ph==='tray'){show('tray');tell('slide')}else if(g.ph==='work'&&g.step){show(g.step.t);if(!g.free)tell(LN2(g.step))}else if(g.ph==='ready'){show('give');tell('give')}},1000);
 // 切到背景、轉方向：正在擠的先收好，不會卡住
 const off=()=>{if(!live()){clean();return}const d=g.dn;if(d){if(d.t==='jam')endJam();else if(d.t==='move'){d.el.remove();g.d.top.push(d.q);tops()}else if(d.t==='new')d.el.remove();else if(d.t==='give')ckAt(z.cx,z.cy,z.s,0);g.dn=null;bOff()}g.touch=Date.now()};
 let rz=0;const rs=()=>{if(!live()){clean();return}clearTimeout(rz);rz=setTimeout(()=>{if(!live())return;const w=st.clientWidth,h=st.clientHeight;if(Math.abs(w-z.w)<2&&Math.abs(h-z.h)<2)return;off();z.R=null;lay();tools()},120)};
 const clean=()=>{removeEventListener('resize',rs);removeEventListener('blur',off);removeEventListener('pagehide',off);document.removeEventListener('visibilitychange',off)};
 addEventListener('resize',rs);addEventListener('blur',off);addEventListener('pagehide',off);document.addEventListener('visibilitychange',off);
 lay();ck.style.display='none';g.api={lay,z,slide,give,next,state:()=>({ph:g.ph,n:g.n,free:g.free,step:g.step&&{t:g.step.t,p:g.step.p,c:g.step.c,n:g.step.n,need:g.step.t==='top'||g.step.t==='seq'?need():null},sm:g.sm,rk:g.rk,d:g.d&&{jam:g.d.jam.length,top:g.d.top.length,pearl:g.d.pearl.length},sel:g.sel,made:g.made.length,who:g.who}),g};
 pick()};
window.__CK34={cookie,cookSVG,FR,JAM,faceC,order,goal,friend,adultA,state:()=>G&&G.api&&G.api.state(),api:()=>G&&G.api,REA};
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{cookie34:'games'});X.gemDay=Object.assign(X.gemDay||{},{cookie34:'chef5Day'})}catch(e){}
/* ---------- 9. 小小廚師的選單：加一顆「愛心餅乾」（照第十二季的點心：上架才出現、還沒換到寫大寶石顆數，點了走 BIG31.buy） ---------- */
function hook(){const modes=document.getElementById('ch5modes'),root=document.querySelector('#screen .ch5');if(!modes||!root||modes.querySelector('.c34c'))return;try{window.SHOP13&&SHOP13.sync&&SHOP13.sync()}catch(e){}if(!openS())return;let mine=false;
 const art=()=>{try{const s=window.ART33&&ART33.item&&ART33.item('cook33_cookie');if(s&&s.length>40)return s}catch(e){}return cookSVG({jam:[{k:'f',c:'straw'}],top:[{k:'straw',x:0,y:-10}],pearl:[]})};
 const mark=()=>{if(mine)modes.querySelectorAll('.ch5opt').forEach(b=>b.classList.toggle('sel',b.classList.contains('c34c')))};
 const put=()=>{modes.querySelectorAll('.c34c').forEach(b=>b.remove());const ow=own();modes.classList.add('c34has');modes.insertAdjacentHTML('beforeend',`<button class="ch5opt c34c${ow?'':' c31lock'}" data-v="cookie34"><span class="ch5oi">${art()}</span><b>${TX('card').replace(/！$/,'')}</b>${ow?'':(()=>{try{return `<span class="c31big"><i>${B().art()}</i>×3</span>`}catch(e){return ''}})()}</button>`);
  modes.querySelector('.c34c').onclick=e=>{e.stopPropagation();snd('pop');if(!own()){try{hush()}catch(_){}if(!(B()&&B().SHOP&&B().SHOP[ID]))return;B().buy(ID,{onDone:()=>{if(S.screen!=='chef5'||!modes.isConnected)return;put();if(own()){mine=true;mark()}}});return}mine=true;V2.chef34last=1;['chef31last','chef26last'].forEach(k=>{try{delete V2[k]}catch(_){}});sv2();mark();sayL([TX('card')])}};put();
 modes.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.ch5opt');if(b&&!b.classList.contains('c34c')){mine=false;const m=modes.querySelector('.c34c');if(m)m.classList.remove('sel');if(V2.chef34last){delete V2.chef34last;sv2()}}},true);
 document.querySelectorAll('#ch5diffs .ch5opt').forEach(b=>b.addEventListener('click',()=>{setTimeout(mark,0);setTimeout(mark,40)}));
 if(V2.chef34last&&own()){mine=true;setTimeout(mark,0);setTimeout(mark,60)}
 let u=0;const goC=e=>{const b=e.target.closest&&e.target.closest('#ch5go');if(!b||!mine||S.screen!=='chef5'||!root.isConnected)return;e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();if(u)return;u=1;V2.chef34last=1;sv2();snd('pop');try{hush()}catch(_){}const d=document.querySelector('#ch5diffs .ch5opt.sel');go('cookie34',{diff:(d&&d.dataset.v)||'mid'})};window.addEventListener('click',goC,true);const iv=setInterval(()=>{if(!root.isConnected){clearInterval(iv);window.removeEventListener('click',goC,true)}},1000)}
if(!SCREENS.chef5.__c34){const _c=SCREENS.chef5;SCREENS.chef5=function(){const r=_c.apply(this,arguments);try{hook()}catch(e){console.log('c34 chef hook',e)}return r};SCREENS.chef5.__c34=1}
{const s=document.createElement('style');s.id='n34c4css';s.textContent=`
.ck34{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;width:100%;box-sizing:border-box;overflow:hidden}
.ck34 .phead{flex:none;position:relative;z-index:3;min-height:54px}
.ckst{isolation:isolate;position:relative;flex:1 1 0;min-height:0;overflow:hidden;border-radius:26px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;background:#FFEBD2;box-shadow:0 0 0 4px rgba(255,255,255,.75)}
.ckbg,.cktb,.ckmn,.ckfx{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}.ckbg{z-index:0}.cktb{z-index:2}.ckmn{z-index:4;overflow:visible}.ckfx{z-index:8}.ckbg svg,.cktb svg{display:block}
.ckfr{position:absolute;z-index:1;pointer-events:none}.ckfi,.ckfi svg{width:100%;height:100%;display:block;overflow:visible}.ckfi{transform-origin:50% 92%}
.ckfr.k_in{animation:ckin .5s cubic-bezier(.3,1.3,.5,1) both}@keyframes ckin{0%{transform:translateX(-130%)}100%{transform:none}}.ckfr.k_out{transition:transform .34s ease-in;transform:translateX(-150%)}.k_calm .ckfr.k_out{transition:none}
.ckfr.k_mv{transition:left .4s ease-out,top .4s ease-out,width .4s ease-out,height .4s ease-out}.k_port .ckfi.k_flt{animation-name:ckfl2}@keyframes ckfl2{0%{transform:none}12%{transform:scale(1.08,.9)}38%{transform:translateY(-7%) rotate(-7deg)}55%{transform:translateY(-9%) rotate(7deg)}72%{transform:translateY(-7%) rotate(-5deg)}92%{transform:translateY(0) scale(1.06,.92)}100%{transform:none}}.ckfr.k_ad{transform-origin:50% 100%}.ckfr.k_ad .ckfi svg{transform:scale(1.12);transform-origin:50% 92%}
.ckfi.k_tilt{animation:cktl .9s ease-in-out}@keyframes cktl{0%,100%{transform:none}35%{transform:rotate(9deg) translateX(3%)}60%{transform:rotate(9deg) translateX(3%)}}
.k_hop{animation:ckhp .7s ease-out}@keyframes ckhp{0%,100%{transform:translateY(0)}30%{transform:translateY(-9%)}60%{transform:translateY(0)}78%{transform:translateY(-4%)}}
.ckfi.k_bit{animation:ckbt .26s}@keyframes ckbt{0%,100%{transform:none}50%{transform:translateY(2%) scale(1.02,.97)}}
.ckfi.k_mnc{animation:ckmn .3s 3}@keyframes ckmn{0%,100%{transform:none}50%{transform:scale(1.02,.98)}}
.ckfi.k_flt{animation:ckfl 2.6s ease-in-out}@keyframes ckfl{0%{transform:none}12%{transform:scale(1.08,.9)}38%{transform:translateY(-26%) rotate(-6deg)}55%{transform:translateY(-31%) rotate(6deg)}72%{transform:translateY(-26%) rotate(-4deg)}92%{transform:translateY(0) scale(1.06,.92)}100%{transform:none}}
.ckfi.k_nod{animation:cknd .62s ease-in-out 4}@keyframes cknd{0%,100%{transform:rotate(0)}25%{transform:rotate(-5deg)}75%{transform:rotate(5deg)}}
.ckfi.k_dnc{animation:ckdn .65s ease-in-out 4}@keyframes ckdn{0%,100%{transform:translate(-5%,0) rotate(-9deg)}25%{transform:translate(0,-8%) rotate(0)}50%{transform:translate(5%,0) rotate(9deg)}75%{transform:translate(0,-8%) rotate(0)}}
.ckfi.k_hic{animation:ckhc .42s ease-out}@keyframes ckhc{0%{transform:scale(1.05,.92)}40%{transform:translateY(-12%) scale(.96,1.06)}100%{transform:none}}
.ckfi.k_shk{animation:cksh .16s linear 15}@keyframes cksh{0%,100%{transform:translateX(-1.4%)}50%{transform:translateX(1.4%)}}
.ckfi.k_rol{animation:ckro 2.5s ease-in-out;transform-origin:50% 56%}@keyframes ckro{0%{transform:none}10%{transform:translateY(-12%)}70%{transform:translateY(-12%) rotate(720deg)}84%{transform:translateY(0) rotate(720deg)}92%{transform:translateY(0) rotate(708deg)}100%{transform:rotate(720deg)}}
.ckw{transform-box:view-box}.ckw.k_land{animation:ckld .62s ease-out}@keyframes ckld{0%{transform:scale(1.1,.84)}30%{transform:translateY(-16px) scale(.96,1.04) rotate(3deg)}62%{transform:scale(1.04,.95) rotate(-2deg)}100%{transform:none}}
.ckw.k_land,.ckw.k_wig{transform-origin:0 0}.ckw.k_wig{animation:ckwg .45s ease-in-out 2}@keyframes ckwg{0%,100%{transform:rotate(0)}25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
.ckgt{animation:ckgt 1.5s ease-in-out infinite}@keyframes ckgt{0%,100%{opacity:.95}50%{opacity:.45}}
.ckfl{animation:ckff .5s ease-out}@keyframes ckff{0%{opacity:.1}100%{opacity:1}}
.ckpp .ckfs{animation:ckpp .36s ease-out}@keyframes ckpp{0%{transform:translateY(-16px)}45%{transform:scale(1.18,.8)}75%{transform:scale(.94,1.08)}100%{transform:none}}
.ckpd{animation:ckpd .26s ease-in}@keyframes ckpd{0%{transform:translateY(-46px);opacity:.5}100%{transform:none;opacity:1}}
.ckbl{transform-box:fill-box;transform-origin:50% 50%;animation:ckbl 3.4s infinite}@keyframes ckbl{0%,92%,100%{transform:none}96%{transform:scaleY(.1)}}
.ckmi.k_hp .ckmh{animation:ckmh .5s ease-in-out infinite}@keyframes ckmh{0%,100%{transform:translateY(0)}50%{transform:translateY(-26px) rotate(6deg)}}
.ckcd{position:absolute;z-index:5;box-sizing:border-box;background:#FFFDF6;border-radius:20px;box-shadow:0 5px 0 #F0C8A0,0 8px 18px rgba(120,60,20,.22);padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;animation:mzfi34 .3s}
.ckcd::before{content:'';position:absolute;top:-7px;left:50%;width:54px;height:14px;margin-left:-27px;border-radius:7px;background:#FF9AB8;box-shadow:inset 0 4px 0 #FFC2D4}.ckcd[hidden],.cktl[hidden],.ckgo[hidden],.cktip[hidden],.ckhd[hidden]{display:none!important}@keyframes mzfi34{0%{opacity:0}100%{opacity:1}}
.ckcd.k_wd{flex-direction:row;gap:8px}.ckpc{flex:none}.ckpc svg,.ckch svg,.ckbk svg{display:block;width:100%;height:100%}.ckch{display:flex;flex-direction:column;gap:3px;min-width:0;justify-content:center}.k_port .ckcd:not(.k_wd) .ckch{flex-direction:row;flex-wrap:wrap}
.ckch p{position:relative;margin:0;display:flex;align-items:center;justify-content:center;gap:2px;padding:2px 6px;border-radius:12px;background:#FFF2DE}.k_port .ckch p.tseq{order:3;flex-basis:100%;justify-content:center}.ckch p.k_on{background:#FFE3EC;box-shadow:0 0 0 2.5px #FF8FB0}.ckch p.k_dn{opacity:.62}
.ckch span{display:block;width:var(--c);height:var(--c);flex:none}.ckch span.k_a{width:calc(var(--c)*.7)}.ckch span.k_c{width:calc(var(--c)*.86);height:calc(var(--c)*.86);border-radius:8px;text-align:center}.ckch span.k_c.k_nx{box-shadow:0 0 0 2.5px #FF8FB0;background:#fff}.ckch b{font:700 calc(var(--c)*.66)/1 var(--latin);color:#7A3A5A;margin-right:3px}.ckch span.k_c b{line-height:calc(var(--c)*.86);margin:0}
.ckch i{position:absolute;right:-5px;top:-5px;width:18px;height:18px}.ckcd.k_back{background:linear-gradient(#FFE1EA,#FFC9D9)}.ckbk{width:70%;height:80%;animation:ckhp 1.8s ease-in-out infinite}
.cktl{position:absolute;z-index:6;display:flex;gap:10px;animation:mzfi34 .3s}.ckgr{flex:1;display:grid;gap:10px;min-width:0;min-height:0}
.ckgr .ckt:last-child:nth-child(3){grid-column:auto/-1}.k_port .ckgr .ckt:last-child:nth-child(3),.k_sh .ckgr .ckt:last-child:nth-child(3){grid-column:auto}.ckt{position:relative;border:0;border-radius:22px;background:linear-gradient(#FFFFFF,#FFF3E2);box-shadow:0 4px 0 #E8BE8E,0 6px 12px rgba(120,60,20,.18);padding:6px;cursor:pointer;min-width:44px;min-height:44px;overflow:visible;touch-action:none}.ckt span{position:absolute;inset:9%;pointer-events:none}.ckt svg{display:block;width:100%;height:100%}
.ckt.k_sel{box-shadow:0 0 0 4px #FF8FB0,0 4px 0 4px #E86A92}.ckt.k_no{animation:ckno .45s}@keyframes ckno{0%,100%{transform:none}20%{transform:translateX(-7%) rotate(-5deg)}50%{transform:translateX(7%) rotate(5deg)}80%{transform:translateX(-4%)}}.ckt.k_gl{animation:ckgl 1s ease-in-out infinite}@keyframes ckgl{0%,100%{box-shadow:0 0 0 3px #FFD24F,0 4px 0 #E8BE8E}50%{box-shadow:0 0 0 7px #FFD24F,0 0 22px #FFD24F}}.k_calm .ckt.k_gl{box-shadow:0 0 0 6px #FFD24F}
.cktl.k_free{flex-direction:column}.k_port .cktl.k_free{flex-direction:row}.ckrw{display:flex;gap:8px;flex:none;justify-content:center;align-items:stretch}.k_port .ckrw{flex-direction:column;width:25%}.ckrw .btn{margin:0;flex:1;min-width:0;padding:8px 6px;white-space:nowrap}.ckwp{width:54px;min-height:44px;border:0;border-radius:18px;background:#FFE9F2;box-shadow:0 4px 0 #E8B4CC;padding:9px;cursor:pointer}.k_port .ckwp{width:100%;height:52px}.ckwp svg{display:block;width:100%;height:100%}
.ckgo{position:absolute;z-index:7;border:0;border-radius:30px;background:linear-gradient(#FFB0C8,#FF7EA4);box-shadow:0 6px 0 #D9567E,0 10px 20px rgba(160,40,80,.3);color:#fff;font:inherit;padding:10px 14px;display:flex;align-items:center;justify-content:center;gap:10px;cursor:pointer;animation:ckhp 1.5s ease-in-out infinite;touch-action:manipulation}.ckgo span{width:64px;height:58px;flex:none}.ckgo svg{width:100%;height:100%;display:block}.ckgo b{font-size:clamp(20px,2.4vw,28px);line-height:1.2;text-shadow:0 2px 0 rgba(150,30,70,.4)}
.cktip span{text-wrap:balance}.cktip{position:absolute;z-index:9;display:flex;align-items:center;gap:8px;width:max-content;box-sizing:border-box;background:rgba(255,255,255,.96);color:#5A2A4A;font-size:23px;font-weight:800;line-height:1.35;border-radius:22px;padding:8px 10px 8px 18px;box-shadow:0 4px 14px rgba(100,50,20,.22)}.cktip.k_in{animation:mzfi34 .25s}.cktip .speak{flex:none;width:44px;height:44px;min-width:44px;margin:0}
.ckf{position:absolute;pointer-events:none;display:block}.ckf svg{display:block;width:100%;height:100%;overflow:visible}.ckf.k_sk{animation:cksk .74s ease-out forwards}@keyframes cksk{0%{transform:scale(.4)}100%{transform:translate(var(--x),var(--y)) rotate(120deg);opacity:0}}.ckf.k_cb{animation:ckcb .7s cubic-bezier(.3,0,.8,1) forwards}@keyframes ckcb{0%{transform:none}30%{transform:translate(calc(var(--x)*.5),-22px) rotate(90deg)}100%{transform:translate(var(--x),var(--y)) rotate(240deg);opacity:0}}
.ckf.k_up{animation:ckup 1.6s ease-out forwards}@keyframes ckup{0%{transform:translateY(0) scale(.5);opacity:0}15%{opacity:1}100%{transform:translateY(-260%) scale(1.1);opacity:0}}.k_calm .ckf.k_up{opacity:1}
.ckf.k_lk{animation:cklk 2.4s ease-in-out}@keyframes cklk{0%{transform:translateY(60%);opacity:0}14%,86%{transform:none;opacity:1}100%{transform:translateY(60%);opacity:0}}.ckf.k_lk .k_tg{transform-origin:-10px -48px;animation:cktg .5s ease-in-out infinite}@keyframes cktg{0%,100%{transform:rotate(9deg) scaleY(1)}50%{transform:rotate(-9deg) scaleY(1.45)}}
.ckbt,.ckdg{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}.ckbt span,.ckbt svg,.ckdg svg{display:block;width:100%;height:100%;overflow:visible}.ckbt span{filter:drop-shadow(0 6px 5px rgba(90,40,20,.25))}.ckbt svg{transform:rotate(180deg)}.ckbt.k_sqz span{animation:cksq .3s ease-in-out infinite}@keyframes cksq{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.86)}}.ckbt.k_shk span{animation:cksk2 .16s linear infinite}@keyframes cksk2{0%,100%{transform:translateY(-6%)}50%{transform:translateY(6%)}}
.ckdg{filter:drop-shadow(0 7px 5px rgba(90,40,20,.28));z-index:3}.ckdg.k_back{transition:transform .24s ease-out,opacity .24s;opacity:.2}
.ckhd{position:absolute;left:0;top:0;z-index:10;pointer-events:none;animation:ckhd 1.7s ease-in-out infinite}.ckhd svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}@keyframes ckhd{0%{transform:translate(var(--ax),var(--ay));opacity:0}16%{opacity:1}80%{transform:translate(var(--bx),var(--by));opacity:1}100%{transform:translate(var(--bx),var(--by));opacity:0}}.ckhd.k_tp{animation:cktp 1s ease-in-out infinite}@keyframes cktp{0%,100%{transform:translate(var(--ax),var(--ay))}50%{transform:translate(var(--ax),calc(var(--ay) + 12px)) scale(.9)}}.k_calm .ckhd{transform:translate(var(--ax),var(--ay))}
.ckjr,.ckpt{position:absolute;z-index:3;pointer-events:none}.ckpt{z-index:7}.ckjr svg,.ckpt svg{width:100%;height:100%;display:block;overflow:visible}.ckjr.k_in,.ckpt.k_in{animation:mzfi34 .3s}.ckjr.k_wig{animation:ckwg .45s 2;transform-origin:50% 90%}.ckjr.k_out,.ckpt.k_out{opacity:0;transition:opacity .35s}.ckpt.k_hop{animation:ckhp .7s ease-out}
.ckpk{position:absolute;inset:0;z-index:12;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:rgba(255,240,222,.45);padding:12px;box-sizing:border-box}.ckpk.k_out{opacity:0;transition:opacity .25s;pointer-events:none}.ckpk>b{font-size:28px;line-height:1.3;color:#6A2E4A;background:rgba(255,255,255,.95);border-radius:24px;padding:8px 24px;text-align:center;box-shadow:0 4px 14px rgba(100,50,20,.18)}.ckpk>div{display:flex;gap:26px;justify-content:center;width:100%}
.ckpk button{width:min(38%,340px);border:0;border-radius:34px;background:linear-gradient(#FFFFFF,#FFEFE0);box-shadow:0 8px 0 #F0BE92,0 14px 26px rgba(120,60,20,.24);padding:18px 14px 16px;font:inherit;color:#6A2E4A;cursor:pointer;touch-action:manipulation}.ckpk button:active{transform:translateY(4px)}.ckpk button span{position:relative;display:block;width:100%;height:min(34vh,250px)}.ckpk button span>svg{width:100%;height:100%;display:block}.ckpk em{display:block;font-style:normal;font-size:26px;font-weight:800;margin-top:8px}
.cktip span{word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
.m34k .ckp34 .m34fr{left:0;right:0;width:auto;height:94%;bottom:3%;aspect-ratio:auto;transform:none;filter:drop-shadow(0 4px 3px rgba(90,50,40,.18))}.m34k.one .ckp34 .m34fr{height:96%}.m34k_cookie34.pt .m34kf{height:23%}
.ckpk .k_crd{background:#FFF8EA;border-radius:20px;box-shadow:inset 0 0 0 4px #FFC2D4}.ckpk .k_crd>svg{height:72%!important;padding-top:3%;box-sizing:border-box}.ckpk .k_crd i{display:flex;justify-content:center;gap:8px;height:22%}.ckpk .k_crd i svg{height:100%;width:auto}
.ck34 .overlay{border-radius:26px;z-index:20}.ckend{text-align:center;max-width:760px!important;width:100%!important;box-sizing:border-box}.ckend h2{margin:0 0 6px}.ckrow{display:flex;justify-content:center;gap:14px;margin:4px 0}.ckrow figure{margin:0;position:relative;flex:0 1 200px;min-width:0}.ckrow.n1 figure{flex-basis:min(290px,30vh)}.ckrow span{display:block;width:100%;aspect-ratio:228/206}.ckrow u{display:block;width:78%;aspect-ratio:1;margin:-9% auto 0}.ckrow svg{display:block;width:100%;height:100%}.ckgm{display:flex;align-items:center;justify-content:center;gap:6px;margin:4px 0 8px;font:700 26px var(--latin);color:#FFE07A}.ckgm svg{width:32px;height:32px}
@media (max-width:700px) and (orientation:portrait){.ck34 .phead{min-height:0}.ck34 .gtitle{font-size:22px}.ckst{border-radius:22px}.cktip{font-size:18px;padding:5px 6px 5px 14px;border-radius:19px}.ckpk>b{font-size:21px;padding:7px 16px}.ckpk>div{gap:12px}.ckpk button{width:47%;padding:12px 8px;border-radius:26px}.ckpk button span{height:min(27vh,220px)}.ckpk em{font-size:20px}.ckch p{padding:1px 5px}.ckcd{padding:9px 6px 6px;border-radius:17px}.cktl{gap:8px}.ckgr{gap:9px}.ckt{border-radius:19px}.ckrow{gap:6px}.ckend h2{font-size:22px}.ckrw .btn{font-size:19px}}
@media (max-width:380px) and (orientation:portrait){.cktip{font-size:17px}}
@media (max-height:500px){.ck34{padding-left:calc(66px + env(safe-area-inset-left))}.ck34 .phead{position:absolute;left:0;top:0;width:64px;height:0;min-height:0;padding:0;margin:0}.ck34 .gtitle,.ck34 .phsp{display:none}.ckst{border-radius:20px 0 0 20px}.cktip{font-size:17px;padding:4px 5px 4px 12px;border-radius:18px}.ckpk{gap:9px}.ckpk>b{font-size:20px;padding:4px 18px}.ckpk button{padding:8px 10px;border-radius:24px}.ckpk button span{height:36vh}.ckpk em{font-size:19px;margin-top:3px}.ckch p{padding:1px 5px;gap:1px}.ckcd{padding:6px;border-radius:15px;box-shadow:0 3px 0 #F0C8A0}.cktl,.ckgr{gap:7px}.ckt{border-radius:16px}.ckgo{padding:6px 10px;border-radius:24px}.ckgo span{width:44px;height:40px}.ckgo b{font-size:19px}.ckrw .btn{font-size:18px;min-height:44px;padding:4px}
 .ck34 .overlay{padding:6px 8px;border-radius:20px 0 0 20px}.ckend{padding:8px 14px 10px!important}.ckend h2{font-size:19px}.ckrow{margin:0}.ckrow figure{flex-basis:104px}.ckrow.n1 figure{display:flex;flex:none;align-items:flex-end;gap:10px}.ckrow.n1 span{width:142px}.ckrow.n1 u{width:104px;margin:0}.ckrow u{width:50%;margin-top:-18%}.ckgm{margin:0 0 3px;font-size:20px}.ckgm svg{width:24px;height:24px}.ckend .btn,.ckend .btn2{min-height:44px;margin:0}}
.ck34.k_calm *{animation:none!important}@media (prefers-reduced-motion:reduce){.ck34 *{animation:none!important;transition:none!important}}
.ch5opt.c34c{position:relative}
@media (min-width:700px) and (min-height:501px){#ch5modes.c31has.c34has{grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:9px!important}.ch5 #ch5modes.c31has.c34has .ch5opt b{font-size:20px!important;word-break:keep-all;overflow-wrap:anywhere}}
@media (orientation:landscape) and (max-height:500px){.ch5 #ch5modes.c31has.c34has{grid-template-columns:repeat(11,minmax(0,1fr))!important;gap:3px!important}.ch5 #ch5modes.c31has.c34has .ch5opt b{font-size:13px!important}}
`;document.head.appendChild(s)}
}catch(e){console.log('n34c4',e);window.__c344err=String(e&&e.stack||e)}}).toString()+')()')})();
