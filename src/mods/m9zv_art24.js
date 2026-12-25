/* ================= 2.4 舊畫面補畫（m9zv_art24.js）—— 2026-11-28 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；美術由 Claude 繪製） =================
 * 由 qa/v24/art24/src/assemble.py 組出來（來源 src/scene24.js、book24.js），不要直接改這個檔。
 * 1. 第 1～11 章場景（早期的夜晚剪影風）補細節：原圖照畫，加遠景、星星、小動物、植物、燈光兩層；構圖不動、題目卡區不放東西、
 *    動畫只用亮暗／上下／左右（流暢模式、減少動態會停）。window.__art24.scene.off=true 可以關掉（對照用）。
 * 2. 故事屋繪本內頁：照 v4.7 ART99.books 的結構，給還沒有插畫的書每一頁畫一張有場景的圖（第一本《圖書館的小聲音》）。書的文字、順序、小問題、錄音不動。
 * 沒有新台詞。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
/* ---------- 第 1～11 章場景補細節（scene24.js） ----------
 * 原本的圖照畫（v4.0 RD40BG／v4.1 RD41BG_A），再插兩層：back＝插在原圖內容的最後面（遠景、星星、光）、front＝原圖內容最上面（小動物、植物、燈光）。
 * 座標用原圖的設計座標 800×400（等比縮放、靠下對齊；上面自動延伸天空），所以跟原圖對得剛好，構圖不動。
 * 中間題目卡區（x 230～570、y -60～300）不放東西；右下公主、獨角獸（x 600～800、y 260～400）和左下進度點也避開。
 * 動畫只用原圖的 rd4tw（亮暗）、rd4bob（上下）、rd4dr（左右）；系統減少動態、流暢模式會停（原圖的 CSS 已處理），流暢模式時細節也減半。 */
const A24=window.__art24=window.__art24||{};A24.scene={off:false,keys:[]};
const fz=n=>Math.round(n*10)/10;
let ZU=0;const zid=p=>'a24'+p+(++ZU).toString(36);
const zrng=s=>{let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280}};
const zstp=st=>st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('');
const zlg=(i,st,x2=0,y2=1)=>`<linearGradient id="${i}" x1="0" y1="0" x2="${x2}" y2="${y2}">${zstp(st)}</linearGradient>`;
const zrg=(i,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}">${zstp(st)}</radialGradient>`;
const zglow=(i,c,a=.7)=>zrg(i,[[0,c,a],[.4,c,a*.35],[1,c,0]]);
const zspark=(cx,cy,r)=>`M${fz(cx)} ${fz(cy-r)}Q${fz(cx+r*.16)} ${fz(cy-r*.16)} ${fz(cx+r)} ${fz(cy)}Q${fz(cx+r*.16)} ${fz(cy+r*.16)} ${fz(cx)} ${fz(cy+r)}Q${fz(cx-r*.16)} ${fz(cy+r*.16)} ${fz(cx-r)} ${fz(cy)}Q${fz(cx-r*.16)} ${fz(cy-r*.16)} ${fz(cx)} ${fz(cy-r)}Z`;
const zstar=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+fz(cx+r*Math.cos(a))+' '+fz(cy+r*Math.sin(a))}return d+'Z'};
const zlite=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const zA=(L,c,d,dur)=>L?'':` class="${c}" style="animation-delay:-${fz(d)}s${dur?`;animation-duration:${fz(dur)}s`:''}"`;
// 一張 64×64 的遊戲圖示（ICONART）放進場景：中心 (x,y)、寬 w
const zuq=s=>{try{if(window.__v22vis&&typeof __v22vis.uniq==='function')return __v22vis.uniq(s)}catch(e){}return s};
const zicon=(k,x,y,w,flip)=>{let s='';try{s=zuq(String(ICONART[k]||''))}catch(e){}const m=s.match(/^<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/);if(!m)return '';
 const vb=((m[1].match(/viewBox="([^"]+)"/)||[])[1]||'0 0 64 64').split(/[\s,]+/).map(Number);const kk=w/vb[2];
 return `<g transform="translate(${fz(x-w/2)} ${fz(y-w/2)})${flip?` translate(${fz(w)} 0) scale(-1 1)`:''} scale(${(kk).toFixed(4)}) translate(${-vb[0]} ${-vb[1]})">${m[2]}</g>`};
// 天空的小星星（避開中間）：r=亂數、n=數量、y0～y1
const zstars=(r,n,y0,y1,c,L,avoid=true)=>{let o='';n=L?Math.ceil(n/2):n;for(let i=0;i<n;i++){let x=-160+r()*1120;const y=y0+r()*(y1-y0);if(avoid&&x>250&&x<550&&y>-60)x+=x<400?-260:260;const s=r();
 const e=s<.6?`<circle cx="${fz(x)}" cy="${fz(y)}" r="${fz(.8+s*1.6)}" fill="${c}"/>`:`<path d="${zspark(x,y,2.6+s*3)}" fill="${c}"/>`;o+=i%4===0?`<g${zA(L,'rd4tw',r()*4,3+r()*3)}>${e}</g>`:e}return o};
// 流星
const zshoot=(x,y,len,ang,L,d)=>{const g=zid('sh');const dx=Math.cos(ang)*len,dy=Math.sin(ang)*len;return `<defs>${zlg(g,[[0,'#FFFFFF',0],[1,'#FFFFFF',.9]],1,0)}</defs><g${zA(L,'rd4tw',d||0,5)}><path d="M${fz(x)} ${fz(y)}L${fz(x+dx)} ${fz(y+dy)}" stroke="url(#${g})" stroke-width="2.2" stroke-linecap="round"/><circle cx="${fz(x+dx)}" cy="${fz(y+dy)}" r="2.4" fill="#fff"/></g>`};
const SC={};// key → (W,H,L)=>{back,front}

/* ===== 8 冰雪城堡 ice ===== */
SC.ice=(W,H,L)=>{const g=zid('ic'),r=zrng(808);
 const defs=`<defs>${zglow(g+'w','#FFD98A',.85)}${zglow(g+'m','#E8F4FF',.55)}${zlg(g+'h',[[0,'#EAF4FF'],[1,'#A8C2EE']])}${zlg(g+'i',[[0,'#F4FAFF'],[1,'#BFD6F6']])}${zrg(g+'f',[[0,'#E8FBFF'],[.6,'#9FDCF8'],[1,'#5AA8E0']],.4,.3,.8)}${zlg(g+'a',[[0,'#FFB3E6',0],[.5,'#FFB3E6',.22],[1,'#9FE8FF',0]])}</defs>`;
 let b=defs;
 // 更多星星、第二條淡粉極光、月亮
 b+=zstars(r,46,-360,150,'#F4F8FF',L);
 b+=`<g${zA(L,'rd4tw',3,14)}><path d="M-200 20Q60 -50 260 10Q420 60 560 -20Q760 -90 1000 -30V20Q760 -40 560 30Q420 100 260 60Q60 10 -200 80Z" fill="url(#${g}a)"/></g>`;
 b+=`<circle cx="712" cy="-6" r="70" fill="url(#${g}m)"/><path d="M724 -30A26 26 0 1 0 724 18A20 20 0 1 1 724 -30Z" fill="#F4FAFF"/><circle cx="702" cy="-4" r="3" fill="#D8E6FA"/><circle cx="708" cy="8" r="2" fill="#D8E6FA"/>`;
 b+=zshoot(80,-120,70,.35,L,2)+zshoot(560,-160,60,.4,L,6);
 // 遠方雪屋小村（亮著燈）——左邊山腳
 const igloo=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0A22 20 0 0 1 22 0Z" fill="url(#${g}h)"/><path d="M-16 -9H16M-21 -2H21M-8 -18 V-9M6 -17V-9M-12 -9V-2M2 -9V-2M14 -9V-2" stroke="#B8CCEE" stroke-width="1.2" opacity=".7"/><path d="M-7 0V-6A7 7 0 0 1 7 -6V0Z" fill="#5A4A6A"/><path d="M-5 0V-5.4A5 5 0 0 1 5 -5.4V0Z" fill="#FFD98A"/><circle cx="0" cy="-3" r="14" fill="url(#${g}w)"/></g>`;
 // 遠方小冰屋（右邊城堡旁）
 b+=`<g opacity=".9"><rect x="536" y="262" width="26" height="14" fill="url(#${g}i)"/><path d="M532 263L549 250L566 263Z" fill="#D8E8FF"/><rect x="545" y="267" width="7" height="9" fill="#FFD98A"/><circle cx="548.5" cy="271" r="12" fill="url(#${g}w)"/></g>`;
 // 前景：冰晶小花（左右兩邊）
 const iflower=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-12" stroke="#9FC8EE" stroke-width="1.6"/>${[0,60,120,180,240,300].map(a=>`<path d="M0 -18L2.6 -13.4L0 -11L-2.6 -13.4Z" fill="url(#${g}f)" transform="rotate(${a} 0 -14)"/>`).join('')}<circle cy="-14" r="2" fill="#fff"/></g>`;
 let fr=igloo(250,304,1.15)+igloo(206,306,.8)+igloo(552,304,.75);
 [[150,376,2],[182,390,1.5],[124,394,1.3],[290,396,1.5],[560,394,1.4],[596,386,1.7]].forEach(([x,y,s])=>{fr+=iflower(x,y,s)});
 // 前景：兩隻小企鵝（遊戲自己的企鵝圖示）、小雪人
 fr+=`<g${zA(L,'rd4bob',1,5.5)}>${zicon('🐧',360,336,58)}</g><g${zA(L,'rd4bob',3,6.5)}>${zicon('🐧',432,344,46,1)}</g>`;
 fr+=`<path d="M352 366 Q400 356 452 368" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`;
 fr+=zicon('⛄',120,352,70)+`<path d="M190 392 Q210 370 236 382 Q250 372 262 392Z" fill="#F4FAFF"/>`+zicon('🐰',218,376,34);
 // 冰燈（沿著雪地小路）
 const lamp=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-30" r="30" fill="url(#${g}w)"/><rect x="-2" y="-24" width="4" height="24" rx="2" fill="#B8CCEE"/><path d="M-7 -30Q-7 -40 0 -42Q7 -40 7 -30Q7 -24 0 -23Q-7 -24 -7 -30Z" fill="#FFF4D0"/><path d="M-3.4 -36Q-1 -39 1.6 -39" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`;
 fr+=lamp(296,372,1.5)+lamp(520,376,1.4);
 // 雪地上亮晶晶
 for(let i=0;i<(L?5:10);i++){let x=40+r()*720;if(x>280&&x<520)x+=x<400?-200:200;const y=330+r()*60;fr+=`<g${zA(L,'rd4tw',r()*3,2.6)}><path d="${zspark(x,y,2+r()*2)}" fill="#fff"/></g>`}
 return {back:b,front:fr}};

/* ===== 10 星空神殿 space ===== */
SC.space=(W,H,L)=>{const g=zid('sp'),r=zrng(1010);
 const defs=`<defs>${zglow(g+'n',['#B07AE8'][0],.35)}${zglow(g+'p','#FF9FD8',.3)}${zglow(g+'y','#FFE9A8',.8)}${zglow(g+'c','#9FE8FF',.75)}${zrg(g+'pl',[[0,'#D8FFE8'],[.55,'#7FD8B0'],[1,'#3A9A8A']],.35,.3,.8)}${zrg(g+'pp',[[0,'#FFE0F4'],[.55,'#FF9FD0'],[1,'#C85A9A']],.35,.3,.8)}${zlg(g+'cr',[[0,'#F4F0FF'],[.5,'#C8B8FF'],[1,'#8A6AE0']],1,1)}${zlg(g+'cb',[[0,'#E8FBFF'],[.5,'#8FE0FF'],[1,'#4A9AE0']],1,1)}</defs>`;
 let b=defs;
 // 星雲、更多星星、星座連線
 b+=`<ellipse cx="120" cy="40" rx="190" ry="90" fill="url(#${g}n)"/><ellipse cx="690" cy="170" rx="160" ry="80" fill="url(#${g}p)"/>`;
 b+=zstars(r,60,-360,230,'#FFF6D8',L);
 const cons=(pts,c)=>`<path d="M${pts.map(p=>p.join(' ')).join('L')}" stroke="${c}" stroke-width="1.2" fill="none" opacity=".45" stroke-dasharray="3 4"/>`+pts.map(([x,y],i)=>`<path d="${zstar(x,y,i%2?3.4:4.6)}" fill="#FFF3B0"/>`).join('');
 b+=cons([[40,150],[82,118],[124,134],[150,96],[196,108]],'#CFC2FF')+cons([[610,-30],[650,-56],[700,-40],[724,-80]],'#CFC2FF');
 // 遠方小星球（有一隻小兔子坐在上面看星星）、小火箭飛過
 b+=`<g${zA(L,'rd4dr',4,30)}>${zicon('🚀',620,-74,56)}</g>`;
 b+=`<g transform="translate(196 176)"><circle r="15" fill="url(#${g}pp)"/><ellipse rx="25" ry="5.4" fill="none" stroke="#FFE0F4" stroke-width="2.4" opacity=".8" transform="rotate(-16)"/></g>`;
 b+=zshoot(300,-140,80,.4,L,1)+zshoot(760,-10,60,.5,L,4);
 // 前景：發光的水晶小花、星星燈籠
 let fr=`<g transform="translate(606 222)"><circle r="28" fill="url(#${g}pl)"/><path d="M-20 -10Q0 -3 22 -12" stroke="#fff" stroke-width="2" fill="none" opacity=".45"/><circle cx="-8" cy="8" r="4.4" fill="#3A9A8A" opacity=".45"/><circle cx="10" cy="12" r="2.6" fill="#3A9A8A" opacity=".45"/></g>`+zicon('🐰',606,180,40)+`<path d="${zstar(640,170,5)}" fill="#FFE9A8"/>`;
 const cflower=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-20" r="16" fill="url(#${g}${c==='cb'?'c':'y'})" opacity=".8"/><path d="M0 0Q-2 -8 0 -14" stroke="#7A6CB8" stroke-width="2" fill="none"/><path d="M0 -6Q-8 -8 -10 -14Q-3 -13 0 -8Z" fill="#8A7CC8"/><path d="M0 -26L5 -18L0 -12L-5 -18Z" fill="url(#${g}${c})"/><path d="M0 -26L-5 -18L1 -18Z" fill="#fff" opacity=".45"/></g>`;
 [[176,388,1.9,'cr'],[214,396,1.4,'cb'],[146,398,1.3,'cb'],[262,396,1.6,'cr'],[340,398,1.2,'cb'],[466,398,1.3,'cr'],[548,396,1.6,'cb'],[586,392,1.9,'cr']].forEach(([x,y,s,c])=>{fr+=cflower(x,y,s,c)});
 const lantern=(x,y,s,d)=>`<g${zA(L,'rd4bob',d,7)}><g transform="translate(${x} ${y}) scale(${s})"><circle r="26" fill="url(#${g}y)"/><path d="M0 -14V-8" stroke="#E8C873" stroke-width="1.4"/><path d="${zstar(0,0,9)}" fill="#FFE9A8"/><path d="${zstar(0,0,4)}" fill="#fff" opacity=".8"/></g></g>`;
 fr+=lantern(252,222,1.5,0)+lantern(560,170,1.3,3)+lantern(170,110,1.2,5)+lantern(640,280,1.1,2);
 for(let i=0;i<(L?8:20);i++){const x=140+r()*520;const y=346+r()*48;fr+=`<g${zA(L,'rd4tw',r()*3,3)}><path d="${zspark(x,y,2.4+r()*2.6)}" fill="${i%3?'#E8DCFF':'#FFE9A8'}"/></g>`}
 return {back:b,front:fr}};


/* ===== 共用小東西 ===== */
const zballoon=(x,y,s,c1,c2,id)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -6Q-16 -30 0 -32Q16 -30 14 -6Q10 6 0 10Q-10 6 -14 -6Z" fill="url(#${id})"/><path d="M-6 -30Q-10 -10 -4 9M6 -30Q10 -10 4 9" stroke="${c2}" stroke-width="1.6" fill="none" opacity=".6"/><path d="M-8 -24Q-6 -28 -2 -29" stroke="#fff" stroke-width="2.2" fill="none" opacity=".7" stroke-linecap="round"/><path d="M-4 10L-5 17M4 10L5 17" stroke="#8A6A4A" stroke-width="1"/><rect x="-6" y="17" width="12" height="8" rx="2" fill="#C8844E"/></g>`;
const zbloon=(x,y,s,c,d,L)=>`<g${zA(L,'rd4bob',d,6)}><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 14Q-3 22 0 30" stroke="#E8E0FF" stroke-width="1.2" fill="none"/><ellipse rx="10" ry="12.6" fill="${c}"/><path d="M-1.6 12.4L1.6 12.4L0 15Z" fill="${c}"/><ellipse cx="-4" cy="-5" rx="2.6" ry="4" fill="#fff" opacity=".55" transform="rotate(20 -4 -5)"/></g></g>`;
const zvase=(x,y,s,id)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0Q-14 -12 -8 -20H8Q14 -12 10 0Z" fill="url(#${id})"/><path d="M-8 -20Q-6 -26 0 -26Q6 -26 8 -20" fill="#C8B8F0"/>${[[-10,-38,'#FF8FB8'],[0,-44,'#FFD24D'],[10,-38,'#FF8FB8'],[-5,-32,'#FFFFFF'],[6,-31,'#B99CFF']].map(([a,b,c])=>`<path d="M0 -24Q${a*.5} ${b*.6} ${a} ${b+6}" stroke="#4FA86A" stroke-width="1.4" fill="none"/><circle cx="${a}" cy="${b}" r="5.4" fill="${c}"/><circle cx="${a}" cy="${b}" r="1.8" fill="#FFF3B0"/>`).join('')}<path d="M-6 -16Q-8 -8 -6 -3" stroke="#fff" stroke-width="1.6" opacity=".55" fill="none" stroke-linecap="round"/></g>`;
const zplant=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0L-14 -16H14L12 0Z" fill="#E8906A"/><rect x="-16" y="-20" width="32" height="6" rx="3" fill="#F2A880"/><path d="M0 -20Q-20 -34 -22 -52Q-6 -44 0 -22Z M0 -20Q20 -36 18 -56Q4 -44 0 -22Z M0 -20Q-4 -46 4 -64Q10 -44 0 -20Z" fill="#5FC07A"/><path d="M0 -22Q2 -44 4 -60" stroke="#3E9A5A" stroke-width="1.2" fill="none"/></g>`;
const znote=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="9" rx="4.4" ry="3.3" transform="rotate(-20 0 9)"/><rect x="3" y="-6" width="2" height="15"/><path d="M5 -6q6 2 6 7q-2 -3 -6 -3z"/></g>`;
const zlily=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="18" ry="5.4" fill="#2E7A6A"/><path d="M0 0L14 -3L12 3Z" fill="#1E5A4E"/><path d="M-6 -2Q-8 -10 0 -12Q8 -10 6 -2Z" fill="${c}"/><path d="M-3 -3Q0 -14 3 -3Z" fill="#fff" opacity=".7"/></g>`;

/* ===== 1 星光森林 forest：小動物、發光小花、流星 ===== */
SC.forest=(W,H,L)=>{const g=zid('fo'),r=zrng(101);let b=`<defs>${zglow(g+'y','#FFE27A',.7)}${zglow(g+'p','#FFB3E6',.6)}</defs>`;
 b+=zstars(r,26,-360,120,'#FFF6D8',L)+zshoot(560,-150,70,.4,L,3);
 let fr='';
 fr+=`<g${zA(L,'rd4bob',2,7)}>${zicon('🐿️',716,246,58,1)}</g>`;
 fr+=zicon('🐰',236,350,60)+zicon('🦔',560,382,54,1);
 const gfl=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-12" r="12" fill="url(#${g}${c})"/><path d="M0 0V-10" stroke="#3A8A7A" stroke-width="1.4"/><circle cy="-12" r="3.4" fill="${c==='y'?'#FFE27A':'#FFB3E6'}"/><circle cy="-12" r="1.4" fill="#fff"/></g>`;
 [[200,380,1.4,'y'],[270,392,1.2,'p'],[520,394,1.3,'y'],[600,376,1.1,'p'],[330,396,1,'p'],[470,398,1,'y']].forEach(([x,y,s,c])=>{fr+=gfl(x,y,s,c)});
 return {back:b,front:fr}};

/* ===== 2 月亮湖小鎮 lake：湖上的小鴨、小船燈、荷葉上的青蛙 ===== */
SC.lake=(W,H,L)=>{const g=zid('lk'),r=zrng(202);let b=`<defs>${zglow(g+'w','#FFD98A',.85)}${zlg(g+'bt',[[0,'#F2C08A'],[1,'#C8844E']])}</defs>`;
 b+=zstars(r,30,-360,110,'#FFF6D8',L)+zshoot(120,-130,60,.35,L,2);
 let fr='';
 fr+=`<g${zA(L,'rd4bob',0,6)}>${zicon('🦆',372,298,50)}<path d="M352 318Q372 314 392 318" stroke="#BFD8FF" stroke-width="1.6" fill="none" opacity=".6"/></g><g${zA(L,'rd4bob',2,6.5)}>${zicon('🦆',430,306,38)}</g>`;
 fr+=`<g${zA(L,'rd4bob',1,7)}><g transform="translate(520 300)"><path d="M-26 0H26L18 10H-18Z" fill="url(#${g}bt)"/><path d="M-20 2H20" stroke="#fff" stroke-width="1.4" opacity=".5"/><rect x="-1" y="-22" width="2" height="22" fill="#8A6A4A"/><circle cy="-24" r="16" fill="url(#${g}w)"/><rect x="-4" y="-28" width="8" height="9" rx="2" fill="#FFE9A8"/></g></g>`;
 fr+=zlily(150,380,1.4,'#FFB3D9')+zicon('🐸',150,358,54)+zlily(610,388,1.1,'#FFFFFF')+zlily(300,392,.9,'#FFB3D9');
 return {back:b,front:fr}};

/* ===== 3 城堡舞會 hall：花瓶、飄起來的音符、花瓣 ===== */
SC.hall=(W,H,L)=>{const g=zid('ha'),r=zrng(303);let b=`<defs>${zlg(g+'v',[[0,'#F4F0FF'],[1,'#B8A8E8']])}${zglow(g+'g','#FFE9A8',.6)}</defs>`;
 let fr='';
 [[150,140,1.3,'#FFD24D',0],[196,70,1,'#FFB3D9',2],[620,120,1.2,'#FFD24D',1],[660,40,1,'#9FE8FF',3],[110,220,.9,'#9FE8FF',4]].forEach(([x,y,s,c,d])=>{fr+=`<g${zA(L,'rd4bob',d,6)}>${znote(x,y,s,c)}</g>`});
 fr+=`<circle cx="160" cy="330" r="40" fill="url(#${g}g)"/>`+zvase(160,372,1.6,g+'v')+zvase(586,378,1.2,g+'v');
 fr+=zicon('🐱',250,376,54);
 for(let i=0;i<(L?6:14);i++){let x=40+r()*720;if(x>230&&x<570)x+=x<400?-180:180;const y=-60+r()*300;fr+=`<ellipse cx="${fz(x)}" cy="${fz(y)}" rx="3.4" ry="2" fill="${i%2?'#FFB3D9':'#FFE0EE'}" transform="rotate(${fz(r()*180)} ${fz(x)} ${fz(y)})" opacity=".85"/>`}
 return {back:'',front:fr}};

/* ===== 4 魔法博物館 museum：盆栽、牆上的小畫、展示台 ===== */
SC.museum=(W,H,L)=>{const g=zid('mu');let fr='';
 const mini=(x,y,c,inner)=>`<g transform="translate(${x} ${y})"><rect x="-22" y="-17" width="44" height="34" rx="3" fill="#E8C873"/><rect x="-18" y="-13" width="36" height="26" fill="${c}"/>${inner}</g>`;
 let b=mini(40,190,'#FFE6F1',`<circle cx="-6" cy="2" r="6" fill="#FF8FB8"/><circle cx="6" cy="-2" r="5" fill="#FFD24D"/><path d="M-14 10H14" stroke="#6FD39A" stroke-width="3"/>`)+mini(760,186,'#E4F1FF',`<path d="M-14 10L-4 -4L4 4L10 -2L16 10Z" fill="#8FD08A"/><circle cx="8" cy="-6" r="3.4" fill="#FFD24D"/>`);
 fr+=zplant(214,380,1.6)+zplant(590,384,1.3);
 fr+=`<g transform="translate(300 392)"><rect x="-26" y="-6" width="52" height="8" rx="3" fill="#C8A0D8"/><rect x="-20" y="2" width="4" height="8" fill="#8A6AA8"/><rect x="16" y="2" width="4" height="8" fill="#8A6AA8"/></g>`+zicon('🐱',300,368,46);
 return {back:b,front:fr}};

/* ===== 5 彩虹 rainbow：蝴蝶、氣球、小花 ===== */
SC.rainbow=(W,H,L)=>{const g=zid('rb'),r=zrng(505);let b=zstars(r,20,-360,80,'#FFF6D8',L);
 b+=zbloon(150,40,1.4,'#FF8FB8',1,L)+zbloon(186,70,1.1,'#FFD24D',3,L)+zbloon(640,30,1.3,'#9FE8FF',2,L)+zbloon(676,64,1,'#B99CFF',4,L);
 let fr='';
 fr+=`<g${zA(L,'rd4bob',0,5)}>${zicon('🦋',170,210,54)}</g><g${zA(L,'rd4bob',2,6)}>${zicon('🦋',640,200,48,1)}</g>`;
 fr+=zicon('🌷',230,378,52)+zicon('🌸',186,390,44)+zicon('🌻',560,370,58)+zicon('🐰',286,380,50);
 return {back:b,front:fr}};

/* ===== 6 海底 sea：海豚、海龜、小螃蟹、熱帶魚、泡泡 ===== */
SC.sea=(W,H,L)=>{const g=zid('se'),r=zrng(606);let b='';
 b+=`<g${zA(L,'rd4dr',2,40)}>${zicon('🐬',140,100,70)}</g>`+`<g${zA(L,'rd4dr',8,46)}>${zicon('🐢',660,200,56,1)}</g>`;
 let fr=`<g${zA(L,'rd4bob',1,5)}>${zicon('🐠',580,256,42,1)}</g><g${zA(L,'rd4bob',3,6)}>${zicon('🐟',214,236,36)}</g>`+zicon('🦀',212,384,56)+zicon('🐙',596,382,52);
 for(let i=0;i<(L?6:14);i++){let x=60+r()*680;if(x>230&&x<570)x+=x<400?-190:190;const y=-80+r()*360;fr+=`<g${i%3===0?zA(L,'rd4up',r()*9,10):''}><circle cx="${fz(x)}" cy="${fz(y)}" r="${fz(2+r()*4)}" fill="none" stroke="#BFEFFF" stroke-width="1.4" opacity=".7"/><circle cx="${fz(x-1)}" cy="${fz(y-1)}" r="1" fill="#fff" opacity=".8"/></g>`}
 return {back:b,front:fr}};

/* ===== 7 雲朵天空城 cloud：熱氣球、小鳥、彩虹、星星 ===== */
SC.cloud=(W,H,L)=>{const g=zid('cl'),r=zrng(707);
 let b=`<defs>${zlg(g+'a',[[0,'#FFB3D3'],[1,'#FF7FA8']],1,0)}${zlg(g+'b',[[0,'#BFE8FF'],[1,'#7FB8FF']],1,0)}${zlg(g+'c',[[0,'#FFF0A0'],[1,'#FFC94D']],1,0)}</defs>`;
 b+=zstars(r,34,-360,140,'#FFF6D8',L);
 b+=`<g opacity=".5">${['#FF8FB8','#FFD24D','#8FE0A8','#8FC8FF','#B99CFF'].map((c,i)=>`<path d="M${-10+i*6} 210A${120-i*6} ${120-i*6} 0 0 1 ${230-i*6} 210" stroke="${c}" stroke-width="5" fill="none"/>`).join('')}</g>`;
 let fr=`<g${zA(L,'rd4bob',0,7)}>${zballoon(130,120,1.6,'',`#E9649F`,g+'a')}</g><g${zA(L,'rd4bob',3,8)}>${zballoon(676,150,1.4,'','#5A8CE0',g+'b')}</g><g${zA(L,'rd4bob',5,6)}>${zballoon(200,40,1,'','#E8A93A',g+'c')}</g>`;
 fr+=`<g${zA(L,'rd4dr',1,30)}>${zicon('🐦',590,40,34,1)}</g>${zicon('🐦',626,64,26,1)}`;
 for(let i=0;i<(L?5:10);i++){let x=40+r()*720;if(x>230&&x<570)x+=x<400?-200:200;const y=240+r()*140;fr+=`<g${zA(L,'rd4tw',r()*3,3)}><path d="${zspark(x,y,3+r()*3)}" fill="#FFF6D8"/></g>`}
 return {back:b,front:fr}};

/* ===== 9 糖果王國 candy：氣球、甜甜圈、棒棒糖小花 ===== */
SC.candy=(W,H,L)=>{const g=zid('ca'),r=zrng(909);let b=`<defs>${zglow(g+'w','#FFE9A8',.8)}</defs>`;
 b+=zbloon(170,60,1.3,'#FF8FB8',0,L)+zbloon(640,80,1.2,'#9FE8FF',2,L)+zbloon(606,40,1,'#FFD24D',4,L);
 let fr=`<circle cx="136" cy="250" r="26" fill="url(#${g}w)"/><circle cx="668" cy="246" r="24" fill="url(#${g}w)"/>`;
 fr+=zicon('🍭',230,366,56)+zicon('🍩',300,386,46)+zicon('🍭',580,372,52)+zicon('🐰',186,384,52);
 return {back:b,front:fr}};

/* ===== 11 小小職人街 street：長椅上的小貓、燈上的小鳥、星星 ===== */
SC.street=(W,H,L)=>{const g=zid('st'),r=zrng(1111);let b=zstars(r,30,-360,120,'#FFF6D8',L)+zshoot(640,-140,60,.4,L,2);
 b+=`<path d="M712 -30A20 20 0 1 0 712 10A15 15 0 1 1 712 -30Z" fill="#FFF4C8"/>`;
 let fr=zicon('🐱',86,346,46)+zicon('🐦',226,248,32)+zicon('🐦',548,250,30,1)+zicon('🌷',300,392,30)+zicon('🌷',500,394,28);
 return {back:b,front:fr}};

/* ---------- 接進遊戲：包 RD40BG／CHBG ---------- */
const zgeo=(W,H)=>{const s=Math.max(W/800,H/800);return {s,tx:fz((W-800*s)/2),ty:fz(H-400*s)}};
const SKYRE=/<rect x="-1200" y="-1600" width="3200" height="2400" fill="url\(#[^)]+\)"\/>/;
function addLayers(o,key,W,H){if(A24.scene.off||!SC[key])return o;let E;try{E=SC[key](W,H,zlite())}catch(e){console.log('scene24',key,e);return o}
 o=String(o);const m=o.match(SKYRE);
 if(m){const i=o.indexOf(m[0])+m[0].length;o=o.slice(0,i)+`<g class="a24b">${E.back}</g>`+o.slice(i)}
 const vg=`<rect x="0" y="0" width="${W}" height="${H}" fill="url(#`;const j=o.lastIndexOf(vg);
 if(m&&j>0){const k=o.lastIndexOf('</g>',j);if(k>0)return o.slice(0,k)+`<g class="a24f">${E.front}</g>`+o.slice(k)}
 // 找不到原圖的結構：自己算位置疊在最上面
 const G=zgeo(W,H);const lay=`<g class="a24f" transform="translate(${G.tx} ${G.ty}) scale(${G.s.toFixed(4)})">${m?'':E.back}${E.front}</g>`;
 return j>0?o.slice(0,j)+lay+o.slice(j):o+lay}
const wrapped=new Map();
const wrapFn=(fn,key)=>{if(typeof fn!=='function'||fn.__a24)return fn;if(wrapped.has(fn))return wrapped.get(fn);const w=function(W,H){return addLayers(fn.apply(this,arguments),key,W,H)};w.__a24=1;wrapped.set(fn,w);return w};
function installScenes(){Object.keys(SC).forEach(k=>{try{
 if(typeof RD40BG!=='undefined'&&RD40BG[k])RD40BG[k]=wrapFn(RD40BG[k],k);
 if(typeof CHBG!=='undefined'&&CHBG[k])CHBG[k]=wrapFn(CHBG[k],k);
 if(!A24.scene.keys.includes(k))A24.scene.keys.push(k)}catch(e){console.log('scene24 install',k,e)}})}
installScenes();A24.scene.install=installScenes;A24.scene.SC=SC;

/* ---------- 故事屋繪本內頁（book24.js） ----------
 * 照 v4.7 的結構：ART99.books[書id]=[每一頁一個函式 → 800×400 的 SVG 內容]；ART99.has(id,頁) 有圖，閱讀頁就整頁畫這張，不再用「背景＋角色排一排」。
 * 書的順序、文字、小問題、錄音都不動。重要的東西放在 x 110～690（手機直拿 3:2 也看得到）。不用濾鏡、不用 emoji。
 * 第一本：《圖書館的小聲音》libvoice（9 頁）。背景用第七季同一套（CHBG.library42…／home41），角色用遊戲自己的公主、寵物、館員書書（owl42）、小書蟲翻翻（bookworm42）。 */
const B24={};A24.book={books:B24,off:false};
const bsvgOf=s=>{const m=String(s||'').match(/<svg[\s\S]*<\/svg>/);return m?m[0]:''};
const bun=s=>{try{if(window.__v22vis&&typeof __v22vis.uniq==='function')return __v22vis.uniq(s)}catch(e){}return s};
const bplace=(svg,x,y,w,h,vb,extra)=>{let s=bsvgOf(svg);if(!s)return '';s=s.replace(/^<svg /,`<svg x="${fz(x)}" y="${fz(y)}" width="${fz(w)}" height="${fz(h)}" preserveAspectRatio="xMidYMax meet" `);if(vb)s=s.replace(/viewBox="[^"]*"/,`viewBox="${vb}"`);if(extra)s=s.replace(/<\/svg>$/,extra+'</svg>');return bun(s)};
const bBoy=()=>window.HERO==='prince';
const blook=o=>Object.assign({},S.look,o||{});
const bplain=()=>blook({prop:'',back:''});
const bpj=()=>blook({dress:bBoy()?'b_pajama':'pajama',head:'',prop:'',back:'',wrist:''});
const bskin=()=>{try{return (typeof SKT!=='undefined'&&SKT[S.look.skin])||SKIN}catch(e){return '#FFE4D4'}};
// 主角（cx 中心、fy 腳、h 高）；o.eyes='closed'|'wink'、o.mouth='open'|'o'
function bhero(cx,fy,h,lk,o={}){const w=h*120/172;let ex='';const by=bBoy()?51:53;
 const shut=x=>`<ellipse cx="${x}" cy="${by}" rx="6.4" ry="6.2" fill="${bskin()}"/><path d="M${x-4.5} ${by+.5}Q${x} ${by+4} ${x+4.5} ${by+.5}" fill="none" stroke="#3A2A5C" stroke-width="1.5" stroke-linecap="round"/>`;
 if(o.eyes==='closed')ex+=shut(51)+shut(69);
 if(o.mouth==='open')ex+=`<ellipse cx="60" cy="${bBoy()?61:63}" rx="4.2" ry="5" fill="#B3364F"/><ellipse cx="60" cy="${bBoy()?63:65}" rx="2.6" ry="1.8" fill="#FF8FA3"/>`;
 if(o.mouth==='o')ex+=`<ellipse cx="60" cy="${bBoy()?61:63}" rx="2.6" ry="3.2" fill="#B3364F"/>`;
 let s='';try{s=princess(lk||bplain())}catch(e){}
 return bplace(s,cx-w/2,fy-h,w,h,null,ex)}
// 主角身上某一點（120×172 座標）換成場景座標
const bpt=(cx,fy,h,ux,uy)=>{const k=h/172;return [fz(cx-60*k+ux*k),fz(fy-h+uy*k)]};
const bpet=(cx,fy,w,flip)=>{let s='';try{s=myPet()}catch(e){}const p=bplace(s,cx-w/2,fy-w*110/120,w,w*110/120);return flip?`<g transform="translate(${fz(cx*2)} 0) scale(-1 1)">${p}</g>`:p};
// 寵物戴帽子：用遊戲自己的寵物配件 phat（每一種寵物都有對好頭的位置），拿不到就照常畫寵物
const bpetHat=(cx,fy,w,flip)=>{let s='';try{s=petSVG(S.look.pet,'phat')}catch(e){}if(!s)try{s=myPet()}catch(e){}const p=bplace(s,cx-w/2,fy-w*110/120,w,w*110/120);return flip?`<g transform="translate(${fz(cx*2)} 0) scale(-1 1)">${p}</g>`:p};
const bani=(k,cx,fy,w,flip)=>{let s='';try{s=animal(k)}catch(e){}const p=bplace(s,cx-w/2,fy-w,w,w);return flip?`<g transform="translate(${fz(cx*2)} 0) scale(-1 1)">${p}</g>`:p};
const bicon=(k,cx,cy,w,rot)=>{let s='';try{s=ICONART[k]}catch(e){}const p=bplace(s,cx-w/2,cy-w/2,w,w);return rot?`<g transform="rotate(${rot} ${fz(cx)} ${fz(cy)})">${p}</g>`:p};
const bbg=(k,o={})=>{let s='';try{s=CHBG[k]?CHBG[k](800,400):''}catch(e){console.log('book24 bg',k,e)}if(!s)try{s=CHBG.hall?CHBG.hall(800,400):''}catch(e){}return s};
const bsparks=(pts,c='#FFE27A')=>pts.map(([x,y,r])=>`<path d="${zspark(x,y,r||7)}" fill="${c}"/>`).join('');
const bhearts=pts=>pts.map(([x,y,s])=>{s=s||9;return `<path d="M${fz(x)} ${fz(y+s*.9)}C${fz(x-s*1.5)} ${fz(y-s*.1)} ${fz(x-s*.9)} ${fz(y-s*1.2)} ${fz(x)} ${fz(y-s*.45)}C${fz(x+s*.9)} ${fz(y-s*1.2)} ${fz(x+s*1.5)} ${fz(y-s*.1)} ${fz(x)} ${fz(y+s*.9)}Z" fill="#FF8FB8"/>`}).join('');
// 說話泡泡（白底圓角＋小尾巴）；tail 'l'／'r'／'b'
const bbubble=(x,y,w,h,inner,tail='l')=>{const t=tail==='l'?`M${x+22} ${y+h-2}L${x+8} ${y+h+18}L${x+40} ${y+h-2}Z`:tail==='r'?`M${x+w-22} ${y+h-2}L${x+w-8} ${y+h+18}L${x+w-40} ${y+h-2}Z`:`M${x+w/2-12} ${y+h-2}L${x+w/2} ${y+h+16}L${x+w/2+12} ${y+h-2}Z`;
 return `<g><rect x="${x+3}" y="${y+5}" width="${w}" height="${h}" rx="${Math.min(22,h/2)}" fill="#3A2A7A" opacity=".12"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(22,h/2)}" fill="#FFFFFF"/><path d="${t}" fill="#FFFFFF"/>${inner}</g>`};
// ---- 小鯨魚繪本（藍色封面＋小鯨魚）：中心 (x,y)、寬 w、rot 角度、open 打開 ----
function whaleBook(x,y,w,rot=0,o={}){const g=zid('wb');const k=w/100;const h=76;
 const whale=`<g transform="translate(50 40)"><path d="M-26 4Q-26 -16 -4 -18Q20 -18 24 -2Q26 8 16 14Q0 20 -14 16Q-26 12 -26 4Z" fill="#5AB0F0"/><path d="M-22 8Q-6 16 14 10Q6 18 -8 17Q-18 15 -22 8Z" fill="#DDF2FF"/><path d="M22 -4Q32 -14 36 -6Q32 -2 34 6Q28 2 22 4Z" fill="#5AB0F0"/>`
  +(o.wink?`<path d="M-15 -4Q-12 -7 -9 -4" stroke="#2A3A6A" stroke-width="2" fill="none" stroke-linecap="round"/>`:`<circle cx="-12" cy="-4" r="2.6" fill="#2A3A6A"/><circle cx="-11.2" cy="-5" r=".9" fill="#fff"/>`)
  +`<ellipse cx="-18" cy="3" rx="3" ry="1.8" fill="#FF8FB8" opacity=".6"/><path d="M-4 -18Q-6 -28 -10 -30M-4 -18Q-2 -28 2 -30" stroke="#9FE0FF" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-14" cy="-12" rx="4" ry="2" fill="#fff" opacity=".45" transform="rotate(-20 -14 -12)"/></g>`;
 const cover=`<defs>${zlg(g+'c',[[0,'#7FC4FF'],[1,'#3E86D8']])}</defs><rect x="0" y="0" width="100" height="${h}" rx="7" fill="#2E6CC0"/><rect x="5" y="0" width="95" height="${h}" rx="7" fill="url(#${g}c)"/><rect x="5" y="0" width="7" height="${h}" fill="#2E6CC0" opacity=".35"/>
  ${[[22,12],[80,14],[86,58],[20,60]].map(([a,b])=>`<path d="${zstar(a,b,3)}" fill="#FFE27A"/>`).join('')}<path d="M14 66 Q50 58 92 66" stroke="#BFE4FF" stroke-width="2" fill="none" opacity=".7"/>${whale}`;
 return `<g transform="translate(${fz(x-50*k)} ${fz(y-h/2*k)}) rotate(${rot} ${fz(50*k)} ${fz(h/2*k)}) scale(${k.toFixed(3)})">${cover}</g>`}
// 普通的書（書脊在左）
const plainBook=(x,y,w,c1,c2,rot=0)=>{const k=w/60;return `<g transform="translate(${fz(x-30*k)} ${fz(y-22*k)}) rotate(${rot} ${fz(30*k)} ${fz(22*k)}) scale(${k.toFixed(3)})"><rect width="60" height="44" rx="5" fill="${c2}"/><rect x="4" width="56" height="44" rx="5" fill="${c1}"/><rect x="4" width="5" height="44" fill="${c2}" opacity=".5"/><path d="${zstar(34,22,8)}" fill="#FFF3B0"/></g>`};
// 小書架（家裡）
function shelf(x,fy,w,whale){const h=w*.9,g=zid('sf');let o=`<defs>${zlg(g+'w',[[0,'#E6B47E'],[1,'#B87E48']])}</defs><g transform="translate(${fz(x-w/2)} ${fz(fy-h)})"><rect width="${fz(w)}" height="${fz(h)}" rx="6" fill="url(#${g}w)"/><rect x="6" y="6" width="${fz(w-12)}" height="${fz(h*.42)}" rx="3" fill="#8A5A34" opacity=".45"/><rect x="6" y="${fz(h*.52)}" width="${fz(w-12)}" height="${fz(h*.42)}" rx="3" fill="#8A5A34" opacity=".45"/>`;
 const C=[['#FF8FB1','#E8688E'],['#FFD24D','#E8A93A'],['#8FD8A8','#4FB078'],['#B99CFF','#8C6BDA'],['#7FC4FF','#3E86D8']];
 const row=(y0,hh,skip)=>{let xx=10,i=0,r='';while(xx<w-18){const bw=9+((i*7)%6),bh=hh*(.72+((i*13)%5)*.06);const c=C[(i+skip)%5];r+=`<rect x="${fz(xx)}" y="${fz(y0+hh-bh)}" width="${bw}" height="${fz(bh)}" rx="2" fill="${c[0]}"/><rect x="${fz(xx)}" y="${fz(y0+hh-bh+4)}" width="${bw}" height="3" fill="${c[1]}"/>`;xx+=bw+2;i++}return r};
 o+=row(6,h*.42,0)+(whale?'':row(h*.52,h*.42,2));
 if(whale)o+=row(h*.52,h*.42,2).split('<rect').slice(0,7).join('<rect')+`</g>`+whaleBook(x+w*.22,fy-h*.27,w*.42,0,whale==='wink'?{wink:1}:{})+`<g>`;
 return o+`</g>`}
// 布袋（購物袋）
const tote=(x,fy,w,inner)=>{const g=zid('tb');const k=w/60;return `<g transform="translate(${fz(x-30*k)} ${fz(fy-62*k)}) scale(${k.toFixed(3)})"><defs>${zlg(g,[[0,'#C9F0E0'],[1,'#7FCFB4']])}</defs><path d="M16 18 Q16 2 30 2 Q44 2 44 18" stroke="#4FA88A" stroke-width="4" fill="none" stroke-linecap="round"/>${inner||''}<path d="M6 18 H54 L50 58 Q49.6 62 45 62 H15 Q10.4 62 10 58Z" fill="url(#${g})"/>${'<path d="M30 30 C26 26 20 30 24 36 L30 42 L36 36 C40 30 34 26 30 30Z" fill="#FF8FB8"/>'}<path d="M10 22 Q12 40 14 56" stroke="#fff" stroke-width="2.4" opacity=".5" fill="none" stroke-linecap="round"/></g>`};
// 夜晚：整張蓋一層深藍＋窗外月亮（在家裡的頁）
const bnight=()=>{const g=zid('nt');return `<defs>${zglow(g,'#FFE9A8',.7)}</defs><rect x="-10" y="-10" width="820" height="420" fill="#1A1A5A" opacity=".42"/><circle cx="640" cy="70" r="70" fill="url(#${g})"/><path d="M652 42A30 30 0 1 0 652 98A23 23 0 1 1 652 42Z" fill="#FFF4C8"/>${[[560,40],[720,120],[600,130],[700,30]].map(([x,y])=>`<path d="${zspark(x,y,5)}" fill="#FFF6D8"/>`).join('')}`};
const blamp=(x,fy)=>{const g=zid('lp');return `<defs>${zglow(g,'#FFE9A8',.8)}</defs><circle cx="${x}" cy="${fy-96}" r="70" fill="url(#${g})"/><rect x="${x-3}" y="${fy-90}" width="6" height="90" rx="3" fill="#C8A0D8"/><ellipse cx="${x}" cy="${fy}" rx="20" ry="5" fill="#B88AC8"/><path d="M${x-26} ${fy-86} L${x-16} ${fy-118} H${x+16} L${x+26} ${fy-86}Z" fill="#FFD0E4"/><path d="M${x-12} ${fy-112} H${x+4}" stroke="#fff" stroke-width="2" opacity=".6"/>`};
// 「小小聲」的聲音線、音符
const bwhisper=(x,y,c='#9A8AD8')=>`<g fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" opacity=".8"><path d="M${x} ${y-6}q5 6 0 12"/><path d="M${x+7} ${y-11}q8 11 0 22"/></g>`;
const bnote=(x,y,c)=>`<g fill="${c}"><ellipse cx="${x}" cy="${y+9}" rx="4" ry="3"/><rect x="${x+3}" y="${y-3}" width="1.8" height="12"/><path d="M${x+4.8} ${y-3}q5 2 5 6q-2 -3 -5 -3z"/></g>`;
// 月曆（星期六圈起來）
const bcal=(x,y,w)=>{const k=w/80;return `<g transform="translate(${fz(x)} ${fz(y)}) scale(${k.toFixed(3)})"><rect width="80" height="70" rx="8" fill="#FFFFFF"/><rect width="80" height="18" rx="8" fill="#FF8FB1"/><rect y="10" width="80" height="8" fill="#FF8FB1"/><circle cx="20" cy="4" r="3" fill="#fff"/><circle cx="60" cy="4" r="3" fill="#fff"/>${Array.from({length:14},(_,i)=>`<rect x="${6+(i%7)*10}" y="${26+Math.floor(i/7)*18}" width="7" height="7" rx="2" fill="${i===13?'#FFD24D':'#E6DCFF'}"/>`).join('')}<circle cx="69.5" cy="47.5" r="8" fill="none" stroke="#FF6F91" stroke-width="2.4"/></g>`};

B24.libvoice=[
 // 1 公主在圖書館，借了一本好好看的繪本，封面上有一隻藍色的小鯨魚。
 ()=>bbg('library42')+bhero(320,398,262)+(()=>{const [hx,hy]=bpt(320,398,262,84,104);return whaleBook(hx+22,hy-2,118,-8)})()+bpet(500,398,128)+bsparks([[432,110,9],[396,76,6],[472,88,7]],'#FFE27A')+bhearts([[560,200,10]]),
 // 2 館員書書小小聲地說：「這本書下個星期六要回到圖書館喔。」
 ()=>bbg('library42desk')+bani('owl42',500,352,210)+whaleBook(446,300,92,6)+bhero(270,398,258)+bbubble(556,40,150,104,bcal(588,52,86),'l')+bwhisper(594,196)+bpet(150,398,104),
 // 3 回到家，公主每天晚上都看一遍，看完就把書放回小書架。
 ()=>bbg('home41')+shelf(540,390,190,'on')+bhero(340,398,258)+bpet(200,398,108)+`<path d="M420 210 Q470 170 500 200" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-dasharray="6 6" opacity=".8"/><path d="M496 192 l8 10 l-12 2" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>`+bsparks([[600,170,7],[450,140,5]]),
 // 4 星期五晚上，書裡傳來一個小小的聲音：「我想回家了……」
 ()=>bbg('home41')+bnight()+blamp(130,392)+shelf(540,390,190,'on')+(()=>{const g=zid('gl');return `<defs>${zglow(g,'#BFE8FF',.85)}</defs><circle cx="582" cy="318" r="76" fill="url(#${g})"/>`})()+bwhisper(632,296,'#BFE8FF')+bnote(650,250,'#BFE8FF')+bnote(682,268,'#FFF3B0')+bhero(340,398,256,bpj(),{mouth:'o'})+bpet(220,398,104),
 // 5 原來是小鯨魚在說話：「明天是我回家的日子，還有別的小朋友在等我。」
 ()=>{const g=zid('ob');return bbg('home41')+bnight()+`<defs>${zglow(g,'#BFE8FF',.75)}${zlg(g+'p',[[0,'#FFFDF5'],[1,'#F2E6CC']])}</defs><circle cx="400" cy="240" r="190" fill="url(#${g})"/>
  <path d="M240 330 Q320 300 400 322 Q480 300 560 330 L560 356 Q480 328 400 350 Q320 328 240 356Z" fill="#3E86D8"/><path d="M248 322 Q322 296 400 318 V346 Q322 322 248 348Z" fill="url(#${g}p)"/><path d="M552 322 Q478 296 400 318 V346 Q478 322 552 348Z" fill="url(#${g}p)"/>`
  +`<g transform="translate(400 232) scale(2.4)"><path d="M-26 4Q-26 -16 -4 -18Q20 -18 24 -2Q26 8 16 14Q0 20 -14 16Q-26 12 -26 4Z" fill="#5AB0F0"/><path d="M-22 8Q-6 16 14 10Q6 18 -8 17Q-18 15 -22 8Z" fill="#DDF2FF"/><path d="M22 -4Q32 -14 36 -6Q32 -2 34 6Q28 2 22 4Z" fill="#5AB0F0"/><circle cx="-12" cy="-4" r="2.8" fill="#2A3A6A"/><circle cx="-11" cy="-5.2" r="1" fill="#fff"/><ellipse cx="-18" cy="3" rx="3" ry="1.8" fill="#FF8FB8" opacity=".6"/><path d="M-6 6 Q-3 9 0 6" stroke="#2A3A6A" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M-4 -18Q-6 -28 -10 -30M-4 -18Q-2 -28 2 -30" stroke="#9FE0FF" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-14" cy="-12" rx="4" ry="2" fill="#fff" opacity=".45" transform="rotate(-20 -14 -12)"/></g>`
  +bbubble(470,56,220,120,`<g transform="translate(484 66) scale(.95)"><path d="M10 70 V30 L45 8 L80 30 V70Z" fill="#E6DCFF"/><path d="M4 32 L45 4 L86 32" stroke="#8C6BDA" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${[22,40,58].map(x=>`<rect x="${x}" y="36" width="10" height="34" rx="3" fill="#B99CFF"/>`).join('')}<rect x="38" y="46" width="14" height="24" rx="6" fill="#FFD24D"/></g>`+bani('bookworm42',614,166,64)+bani('bunny',662,160,50)+bhearts([[640,80,7]]),'l')
  +bsparks([[250,190,7],[560,200,6],[300,120,5]],'#BFE8FF')},
 // 6 公主說：「謝謝你提醒我！」寵物幫忙打開袋子，把書放進去收好。
 ()=>bbg('home41')+bhero(290,398,256)+(()=>{const [hx,hy]=bpt(290,398,256,96,110);return whaleBook(hx+44,hy+26,92,-30)})()+tote(478,398,124)+bpet(590,398,116,1)+bhearts([[400,120,11],[600,240,9]])+bsparks([[470,190,7]]),
 // 7 星期六早上，公主牽著大人的手，走路去圖書館還書。（大人畫到肩膀以下：外套、褲子、鞋子，手往下牽著公主）
 ()=>{const H=256,X=340;const [hx,hy]=bpt(X,398,H,14,106);const g=zid('ad');const X2=362,h2=bpt(X2,398,H,bBoy()?35:37.200,bBoy()?119:113),mm=window.BP34&&BP34.walk&&BP34.walk(+h2[0],+h2[1],398,3.400);if(mm)return bbg('library42out')+mm.back+bhero(X2,398,H)+mm.hold+tote(470,390,74)+bpet(570,398,112)+bsparks([[630,80,11],[670,120,7]],'#FFF3B0');   // 3.3：大人換成看得到臉的媽媽（以前只畫到肩膀）
  return bbg('library42out')+`<defs>${zlg(g+'c',[[0,'#D2C2FF'],[1,'#A78AF0']],1,0)}${zlg(g+'p',[[0,'#6A7AC0'],[1,'#44528E']],1,0)}</defs>
  <rect x="${hx-108}" y="186" width="30" height="196" rx="12" fill="url(#${g}p)"/><rect x="${hx-72}" y="186" width="30" height="196" rx="12" fill="url(#${g}p)"/>
  <ellipse cx="${hx-96}" cy="388" rx="22" ry="9" fill="#8A5A44"/><ellipse cx="${hx-54}" cy="390" rx="22" ry="9" fill="#8A5A44"/>
  <path d="M${hx-138} -10 H${hx-14} L${hx-6} 214 Q${hx-74} 228 ${hx-146} 214Z" fill="url(#${g}c)"/><path d="M${hx-74} -10 V218" stroke="#8C6BDA" stroke-width="2" opacity=".5"/>
  ${[40,90,140].map(y=>`<circle cx="${hx-66}" cy="${y}" r="4" fill="#FFE27A"/>`).join('')}<path d="M${hx-132} 20 Q${hx-128} 110 ${hx-136} 200" stroke="#fff" stroke-width="4" opacity=".35" fill="none" stroke-linecap="round"/>
  <path d="M${hx-20} 30 Q${hx-6} 160 ${hx-4} ${hy-26}" stroke="url(#${g}c)" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="${hx-2}" cy="${hy-6}" r="13" fill="#FFE4D4"/>`
  +bhero(X,398,H)+tote(460,390,74)+bpet(570,398,112)+bsparks([[630,80,11],[670,120,7]],'#FFF3B0')},
 // 8 書書說：「你準時讓書回家了！下一個小朋友，就可以借到它囉。」
 ()=>bbg('library42desk')+bani('owl42',430,352,210)+whaleBook(452,268,90,-6)+bhero(230,398,256)+bani('bookworm42',608,398,140)+bsparks([[520,120,9],[560,80,6],[360,110,7]])+bhearts([[610,236,10]]),
 // 9 書架上，小鯨魚好像在眨眼睛。公主又借了一本新的書，開開心心地回家了。
 ()=>bbg('library42aisle')+shelf(560,350,200,'wink')+bsparks([[610,120,8],[650,150,6]],'#BFE8FF')+bhero(330,398,258)+(()=>{const [hx,hy]=bpt(330,398,258,84,104);return plainBook(hx+20,hy,84,'#FFC94D','#E89E22',-8)})()+bpet(190,398,108)+bhearts([[440,110,10],[470,140,7]])
];

// ---- 《我的畫掛在牆上》mypainting ----
// 公主畫的畫：秋天的公園（橘黃色的樹、落葉、寵物在跳）
function autumnArt(x,y,w,h,o={}){const g=zid('au');const k=w/120;const ph=h/k;
 let d=`<defs>${zlg(g+'s',[[0,'#CFEAFF'],[1,'#FFF4DC']])}${zlg(g+'f',[[0,'#F2C060'],[1,'#E8A23A']])}<clipPath id="${g}c"><rect x="0" y="0" width="120" height="${fz(ph)}"/></clipPath></defs>`;
 d+=`<g clip-path="url(#${g}c)"><rect width="120" height="${fz(ph)}" fill="url(#${g}s)"/><path d="M0 ${fz(ph*.7)} Q60 ${fz(ph*.6)} 120 ${fz(ph*.7)} V${fz(ph)} H0Z" fill="#B8D88A"/>`;
 [[22,ph*.66,16,'#FF9A4A'],[96,ph*.64,18,'#FFC94D'],[60,ph*.58,12,'#FF7A5A']].forEach(([tx,ty,r,c])=>{d+=`<rect x="${tx-2}" y="${fz(ty-4)}" width="4" height="${fz(r)}" fill="#A0603A"/><circle cx="${tx}" cy="${fz(ty-r*.7)}" r="${r}" fill="${c}"/><circle cx="${tx-r*.35}" cy="${fz(ty-r*1.05)}" r="${r*.35}" fill="#fff" opacity=".35"/>`});
 for(let i=0;i<14;i++){const lx=8+((i*37)%104),ly=ph*.62+((i*23)%Math.round(ph*.34));d+=`<ellipse cx="${lx}" cy="${fz(ly)}" rx="3.2" ry="1.8" fill="${['#FF9A4A','#FFC94D','#E8705A'][i%3]}" transform="rotate(${(i*47)%180} ${lx} ${fz(ly)})"/>`}
 if(!o.nopet)d+=bpet(60,ph*.9,40);
 d+=`</g>`;
 return `<g transform="translate(${fz(x)} ${fz(y)}) scale(${k.toFixed(3)})">${d}</g>`}
const frameAround=(x,y,w,h,c='#E8C873')=>`<rect x="${fz(x-8)}" y="${fz(y-8)}" width="${fz(w+16)}" height="${fz(h+16)}" rx="4" fill="${c}"/><rect x="${fz(x-4)}" y="${fz(y-4)}" width="${fz(w+8)}" height="${fz(h+8)}" fill="#C89A3A" opacity=".5"/>`;
const easel=(x,fy,w,h)=>`<path d="M${x-w*.4} ${fy} L${x-w*.12} ${fy-h-30} M${x+w*.4} ${fy} L${x+w*.12} ${fy-h-30} M${x} ${fy-10} L${x} ${fy-h-36}" stroke="#C8844E" stroke-width="7" stroke-linecap="round"/><rect x="${x-w/2-6}" y="${fy-h*.42}" width="${w+12}" height="8" rx="3" fill="#B87440"/>`;
function brushIn(x,y,rot=0){return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-2.4" y="-30" width="4.8" height="26" rx="2.4" fill="#B99CFF"/><rect x="-2.8" y="-6" width="5.6" height="6" fill="#C8CCE0"/><path d="M-2.6 0 Q0 10 2.6 0Z" fill="#FF8A5A"/></g>`}
function letterCard(x,y,w,rot=0){const k=w/100;return `<g transform="translate(${fz(x)} ${fz(y)}) rotate(${rot}) scale(${k.toFixed(3)})"><rect x="-50" y="-20" width="100" height="64" rx="6" fill="#FFE6F1"/><path d="M-50 -18 L0 16 L50 -18" fill="#FFD0E4"/><rect x="-38" y="-56" width="76" height="66" rx="4" fill="#FFFFFF"/>
 <rect x="-28" y="-46" width="30" height="22" rx="2" fill="#E8C873"/><rect x="-25" y="-43" width="24" height="16" fill="#FFC94D"/><circle cx="-18" cy="-36" r="3" fill="#FF7A5A"/><path d="M8 -42 H28 M8 -34 H24 M-28 -16 H28 M-28 -8 H20" stroke="#D8CCF2" stroke-width="3" stroke-linecap="round"/>
 <path d="M-50 44 L0 12 L50 44Z" fill="#FFC0DA"/><circle cx="0" cy="16" r="9" fill="#FF6F91"/><path d="${zstar(0,16,5)}" fill="#FFF3B0"/></g>`}
const nameplate=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-34" y="-12" width="68" height="24" rx="5" fill="#FFFFFF"/><rect x="-34" y="-12" width="68" height="24" rx="5" fill="none" stroke="#E8C873" stroke-width="2.4"/><text x="0" y="6" text-anchor="middle" font-size="15" font-weight="700" fill="#7A5AC0">小畫家</text></g>`;
function fishArt(x,y,w,h){const g=zid('fa');const k=w/120,ph=h/k;let d=`<defs>${zlg(g,[[0,'#DDF4FF'],[1,'#9FD8F8']])}${zlg(g+'r',[[0,'#FF8FB8'],[.25,'#FFC94D'],[.5,'#8FE0A8'],[.75,'#7FB8FF'],[1,'#B99CFF']],1,0)}</defs><rect width="120" height="${fz(ph)}" fill="url(#${g})"/>`;
 d+=`<path d="M24 ${fz(ph/2)} Q50 ${fz(ph/2-30)} 84 ${fz(ph/2)} Q50 ${fz(ph/2+30)} 24 ${fz(ph/2)}Z" fill="url(#${g}r)"/><path d="M84 ${fz(ph/2)} L104 ${fz(ph/2-16)} L102 ${fz(ph/2+16)}Z" fill="#B99CFF"/><circle cx="38" cy="${fz(ph/2-4)}" r="3.4" fill="#3A2A5C"/><circle cx="39" cy="${fz(ph/2-5)}" r="1.2" fill="#fff"/>`;
 [[14,20,4],[102,18,3],[96,ph-16,5],[20,ph-14,3]].forEach(([a,b2,r])=>{d+=`<circle cx="${a}" cy="${fz(b2)}" r="${r}" fill="none" stroke="#fff" stroke-width="1.6"/>`});
 return `<g transform="translate(${fz(x)} ${fz(y)}) scale(${k.toFixed(3)})">${d}</g>`}
const crayons=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${['#FF6F91','#FFC94D','#6FD39A','#7FB8FF','#B99CFF'].map((c,i)=>`<g transform="translate(${i*10-20} 0) rotate(${(i-2)*8})"><rect x="-3.4" y="-30" width="6.8" height="30" rx="2" fill="${c}"/><path d="M-3.4 -30 L0 -38 L3.4 -30Z" fill="${c}"/><rect x="-3.4" y="-20" width="6.8" height="8" fill="#fff" opacity=".6"/></g>`).join('')}</g>`;
const heartbeat=(x,y)=>`<g><path d="M${x} ${y+14}C${x-20} ${y+2} ${x-14} ${y-14} ${x} ${y-6}C${x+14} ${y-14} ${x+20} ${y+2} ${x} ${y+14}Z" fill="#FF6F91"/><path d="M${x-30} ${y} H${x-24} L${x-20} ${y-8} L${x-16} ${y+8} L${x-12} ${y}" stroke="#FF8FB8" stroke-width="2.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M${x+12} ${y} L${x+16} ${y-8} L${x+20} ${y+8} L${x+24} ${y} H${x+30}" stroke="#FF8FB8" stroke-width="2.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>`;
const breath=(x,y)=>`<g fill="none" stroke="#6FA8F0" stroke-width="3.4" stroke-linecap="round" opacity=".9"><path d="M${x} ${y} q20 -14 40 0 t40 0"/><path d="M${x+10} ${y+16} q16 -10 32 0 t32 0" opacity=".7"/></g>`;
B24.mypainting=[
 // 1 公主畫了一張畫：秋天的公園裡，寵物在落葉上跳來跳去。
 ()=>bbg('home41')+easel(520,396,170,120)+frameAround(436,150,170,120,'#FFF4E0')+autumnArt(436,150,170,120)+bhero(320,398,256)+(()=>{const [hx,hy]=bpt(320,398,256,98,104);return brushIn(hx+6,hy+4,30)})()+bpet(190,398,104)+[[620,240],[640,290],[600,320],[170,250]].map(([a,b],i)=>`<ellipse cx="${a}" cy="${b}" rx="7" ry="4" fill="${['#FF9A4A','#FFC94D','#E8705A','#FFC94D'][i]}" transform="rotate(${i*40} ${a} ${b})"/>`).join('')+crayons(640,396,1.3),
 // 2 美術館寄來一封信
 ()=>bbg('home41')+bhero(330,398,256,null,{mouth:'open'})+(()=>{const [hx,hy]=bpt(330,398,256,90,104);return letterCard(hx+40,hy-36,128,-6)})()+bpet(520,398,112,1)+bsparks([[430,80,10],[470,120,7],[540,90,8]])+bhearts([[560,200,10],[590,170,7]]),
 // 3 展覽那一天，公主的心撲通撲通跳
 ()=>bbg('museum45out')+bhero(360,398,256)+heartbeat(470,170)+bpet(240,398,104)+bsparks([[520,90,7]],'#FFF3B0'),
 // 4 寵物說：「緊張沒關係，我們先慢慢吸氣，再慢慢吐氣。」
 ()=>bbg('museum45lobby')+bhero(300,398,256,null,{eyes:'closed'})+breath(380,150)+bpet(470,398,120,1)+bbubble(470,60,150,80,`${breath(492,104)}`,'b')+bhearts([[560,190,8]]),
 // 5 孔雀館長羽羽帶公主走進展覽廳
 ()=>bbg('museum45')+bani('peacock45',480,396,220,1)+bhero(290,398,250)+`<path d="M380 120 q30 -10 60 0" stroke="#FFF3B0" stroke-width="3" fill="none" stroke-dasharray="4 6"/>`+bsparks([[600,100,8],[200,100,7]],'#FFF3B0'),
 // 6 找到了！公主的畫掛在牆上，旁邊的小牌子寫著小畫家的名字
 ()=>bbg('museum45kids')+frameAround(400,70,180,126)+autumnArt(400,70,180,126)+nameplate(632,180)+bhero(280,398,256,null,{mouth:'open'})+bpet(170,398,100)+bsparks([[410,56,10],[600,60,8],[490,214,7]])+bhearts([[640,120,9]]),
 // 7 變變走過來說：「你畫的落葉，顏色好溫暖，我好喜歡！」
 ()=>bbg('museum45kids')+frameAround(330,60,170,118)+autumnArt(330,60,170,118)+bhero(220,398,250)+bani('chameleon45',520,398,180,1)+bbubble(560,40,120,76,bhearts([[600,74,10],[640,80,8]]),'l')+bhearts([[400,210,8]]),
 // 8 公主也說：「你的彩虹魚好漂亮！」兩個小畫家一起笑了。
 ()=>bbg('museum45kids')+frameAround(340,60,170,118)+fishArt(340,60,170,118)+bhero(240,398,252,null,{mouth:'open'})+bani('chameleon45',560,398,180,1)+bsparks([[330,50,8],[520,56,8],[430,214,6]])+bhearts([[400,240,9],[470,250,7]]),
 // 9 原來，把自己的畫給大家看，一點都不可怕。公主還想再畫好多好多張！
 ()=>bbg('home41')+[[120,110,-10,'a'],[560,90,8,'f'],[640,170,-6,'a']].map(([x,y,r,t])=>`<g transform="rotate(${r} ${x+50} ${y+36})"><rect x="${x-4}" y="${y-4}" width="108" height="80" rx="3" fill="#FFFFFF"/>${t==='a'?autumnArt(x,y,100,72,{nopet:1}):fishArt(x,y,100,72)}</g>`).join('')+bhero(340,398,256,null,{mouth:'open'})+crayons(460,396,1.5)+bpet(220,398,104)+bsparks([[420,80,9],[300,70,6]])
];

// ---- 《小橘的安全帽》orangehelmet（第八季的小橘 cat49、小橘騎車 cat49bike、OBJ46 的腳踏車零件圖） ----
const chk=(x,y,w)=>bicon('✅',x,y,w);
const bikeG=(x,y,w)=>bicon('i:s46'+'bike',x,y,w).replace(/#FF8A80/g,'#4FC4AE')+`<circle cx="${fz(x-w*.05)}" cy="${fz(y-w*.36)}" r="${fz(w*.045)}" fill="#FFD24D"/>`;
const bmedal=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 -30 L-4 -6 L4 -6 L-4 -30Z" fill="#7FB8FF"/><path d="M12 -30 L4 -6 L-4 -6 L4 -30Z" fill="#FF8FB8"/><circle cy="8" r="17" fill="#F2B23A"/><circle cy="8" r="13" fill="#FFD84A"/><path d="${zstar(0,8,8)}" fill="#FFF3B0"/><ellipse cx="-6" cy="1" rx="3.4" ry="2" fill="#fff" opacity=".6" transform="rotate(-30 -6 1)"/></g>`;
const btxt=(x,y,t,sz=22,c='#7A5AC0')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="700" fill="${c}">${t}</text>`;
const wind=(x,y,c='#FFFFFF')=>`<g fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M${x} ${y} q-24 -6 -50 0"/><path d="M${x+10} ${y+18} q-30 -6 -64 0"/><path d="M${x-6} ${y+36} q-20 -4 -40 0"/></g>`;
B24.orangehelmet=[
 ()=>bbg('park49out')+bikeG(486,310,220)+bani('cat49',290,398,220)+bnote(560,170,'#FFC94D')+bnote(590,140,'#FF8FB8')+bsparks([[420,120,9],[640,200,7]]),
 ()=>bbg('park49out')+bikeG(540,320,190)+bani('cat49',320,398,220)+bbubble(380,50,160,92,bicon('i:s46buckle',430,96,56)+btxt(500,110,'？',40,'#FF6F91'),'l')+wind(260,190,'#FFFFFF'),
 ()=>bbg('park49check')+bhero(270,398,256)+bani('cat49',480,398,210,1)+bbubble(300,40,180,96,bicon('i:s46helmet',360,88,64,24)+btxt(440,104,'！',44,'#FF6F91'),'l'),
 ()=>bbg('park49check')+bhero(270,398,256)+bani('cat49',470,398,214,1)+bbubble(540,50,130,84,bicon('i:s46buckle',576,92,48)+btxt(632,104,'喀',30,'#FF6F91'),'l')+bsparks([[500,120,9],[440,150,6]]),
 ()=>bbg('park49check')+bikeG(420,300,200)+[[520,96,'i:s46brake'],[630,150,'i:s46bell'],[620,262,'i:s46tire']].map(([x,y,k])=>`<circle cx="${x}" cy="${y}" r="44" fill="#FFFFFF"/>`+bicon(k,x,y,62)+chk(x+34,y-30,32)).join('')+bhero(210,398,250)+bani('cat49',320,398,170),
 ()=>bbg('park49path')+bani('cat49bike',440,398,250)+wind(300,220)+bpet(220,398,104)+[[600,150],[640,210],[160,170]].map(([a,b],i)=>`<ellipse cx="${a}" cy="${b}" rx="7" ry="4" fill="${['#8FD08A','#FFC94D','#6FD39A'][i]}" transform="rotate(${i*50} ${a} ${b})"/>`).join(''),
 ()=>bbg('park49path')+bani('turtle',250,396,150)+`<path d="M300 300 L310 396" stroke="#C8844E" stroke-width="6" stroke-linecap="round"/><path d="M296 302 q6 -12 16 -4" stroke="#C8844E" stroke-width="6" fill="none" stroke-linecap="round"/>`+bani('cat49bike',520,398,240,1)+bbubble(420,40,150,80,btxt(495,92,'借過！',30),'r')+bnote(470,170,'#FFC94D')+bhearts([[220,220,9]]),
 ()=>bbg('park49cross')+bhero(230,398,250)+bani('cat49',400,398,210)+bikeG(530,320,170)+bsparks([[600,100,8]],'#FFF3B0'),
 ()=>bbg('park49')+bhero(250,398,256,null,{mouth:'open'})+bani('cat49',430,398,220)+bpet(580,398,112,1)+bhearts([[330,110,10],[520,90,9],[560,130,6]])+bsparks([[430,80,8]])
];
// ---- 《家裡的小偵探》homedetective（第八季的家 home50*、黑熊警察 bearcop47、OBJ46 的居家安全圖） ----
const dhat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="22" ry="5" fill="#A0703A"/><path d="M-14 6 Q-14 -14 0 -14 Q14 -14 14 6Z" fill="#C8904A"/><rect x="-14" y="-2" width="28" height="5" fill="#7A4A2A"/></g>`;
const arrowTo=(x1,y1,x2,y2,c='#FF8FB8')=>`<path d="M${x1} ${y1} Q${(x1+x2)/2} ${Math.min(y1,y2)-40} ${x2} ${y2}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="8 7"/><circle cx="${x2}" cy="${y2}" r="6" fill="${c}"/>`;
const steam=(x,y)=>`<g fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M${x} ${y} q-8 -10 0 -20 q8 -10 0 -20"/><path d="M${x+16} ${y+4} q-8 -10 0 -20 q8 -10 0 -20"/></g>`;
B24.homedetective=[
 ()=>bbg('home50')+bhero(320,398,256,null,{mouth:'open'})+(()=>{const [hx,hy]=bpt(320,398,256,96,100);return bicon('i:s46magnifier',hx+24,hy-20,84,-20)})()+bpetHat(500,398,116,1)+bsparks([[430,90,9],[600,140,7]]),
 ()=>bbg('home50a')+bicon('i:s46chair',560,330,110)+arrowTo(560,270,660,320)+bhero(330,398,256)+bpet(200,398,100)+bbubble(380,40,140,80,bicon('i:s46window',420,80,52)+`<path d="M466 72 L494 100 M494 72 L466 100" stroke="#FF6F91" stroke-width="7" stroke-linecap="round"/>`,'r'),
 ()=>bbg('home50a')+bicon('i:s46sticker',600,110,64)+bhero(330,398,256)+bpet(200,398,100)+arrowTo(410,180,570,120,'#FFC94D')+bsparks([[640,80,8]]),
 ()=>bbg('home50b')+bicon('i:s46hotpot',560,250,110)+steam(548,190)+bhero(300,398,256)+bpet(180,398,100)+bbubble(380,40,160,80,btxt(460,94,'熱的不碰',26,'#FF6F91'),'r'),
 ()=>bbg('home50b')+`<rect x="500" y="96" width="160" height="12" rx="5" fill="#C8A0D8"/>`+bicon('i:s46detergent',580,64,70)+arrowTo(560,240,580,120,'#7FB8FF')+bhero(330,398,256)+bpet(200,398,100)+bbubble(380,170,150,70,btxt(455,214,'收高高',26,'#7A5AC0'),'l'),
 ()=>bbg('home50c')+bicon('i:s46wetfloor',580,330,100)+bhero(330,398,256)+bpet(470,398,96,1)+[[260,392],[420,396],[520,390]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="5" fill="#9FDCFF" opacity=".75"/>`).join(''),
 ()=>bbg('home50d')+bhero(320,398,256,null,{mouth:'open'})+bpet(470,398,108,1)+bbubble(470,50,120,90,chk(530,96,62),'l')+bsparks([[420,100,8]]),
 ()=>bbg('home50')+bani('bearcop47',480,398,240,1)+bhero(270,398,256,null,{mouth:'open'})+bbubble(520,40,120,90,bmedal(580,84,1.5),'l')+bsparks([[380,80,9],[440,120,6]]),
 ()=>bbg('home50')+[[160,110,-10],[260,70,8],[560,80,-6],[650,140,10],[600,220,-4]].map(([x,y,r])=>bicon('i:s46sticker',x,y,56,r)).join('')+bhero(330,398,256,null,{mouth:'open'})+bpet(480,398,112,1)+bhearts([[420,130,10],[460,160,7]])
];
// 接進 ART99：已經有插畫的書不動；只補還沒有的
function installBooks(){try{if(!window.ART99||!ART99.books)return;Object.keys(B24).forEach(id=>{if(ART99.books[id]&&ART99.books[id].length&&!ART99.books[id].__a24)return;
 const fns=B24[id].map((fn,i)=>function(){if(A24.book.off)return '';ZU=0;return fn()});fns.__a24=1;ART99.books[id]=fns})}catch(e){console.log('book24',e)}}
installBooks();A24.book.install=installBooks;

}catch(e){console.log('m9zv_art24',e)}}).toString()+')()')})();
