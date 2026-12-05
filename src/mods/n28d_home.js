/* n28d_home.js —— 2.8 首頁優化和美化（HOME28）2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
 * 1. 首頁天空照手機時間自動換：白天（6～16 點）藍天、太陽光芒、彩虹、白雲、陽光裡閃的星光；黃昏（16～18 點）橘粉天空、夕陽、第一顆星；
 *    晚上（其他時間）保留原本星空，再加幾顆會閃的十字星光。待在首頁時每分鐘檢查一次，時段到了就換。
 * 2. 城堡跟著時段換顏色（白天綠草地＋雲朵托著城堡、黃昏紫色山丘），主角和寵物腳下有地面影子，不浮空。
 * 3. 版面：繼續冒險最明顯、下面三顆按鈕同大小同款、手機直放標題不壓到主角、手機橫放標題不碰寶石袋；白天字底加深色底，對比夠。
 * 不改 base；畫法接 RD41.homeSky（只在 mode==='title' 時換）和 SCREENS.title。測試可設 window.__H28H=小時。
 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const H28=window.H28={};
let U=0;const uid=p=>'h28'+p+(++U)+'_'+Math.floor(Math.random()*1e4);
const f=n=>Math.round(n*10)/10;
const rng=s=>{let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280}};
const isLite=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const hour=()=>{const h=window.__H28H;return (typeof h==='number'&&h>=0&&h<24)?h:new Date().getHours()};
// 2.9：家長說首頁還是晚上版就好（白天不習慣），固定晚上；測試仍可用 window.__H28H 看白天黃昏。
H28.phase=()=>{const h=window.__H28H;if(typeof h!=='number')return 'night';return h>=6&&h<16?'day':h>=16&&h<18?'dusk':'night'};
const stops=st=>st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('');
const lgU=(id,st,y1,y2)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(y1)}" x2="0" y2="${f(y2)}">${stops(st)}</linearGradient>`;
const lg=(id,st,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`;
const rg=(id,st)=>`<radialGradient id="${id}">${stops(st)}</radialGradient>`;
const glow=(id,c,a)=>rg(id,[[0,c,a],[.45,c,a*.4],[1,c,0]]);
// 四角星光（陽光閃光）
const spark=(cx,cy,r,k=.18)=>`M${f(cx)} ${f(cy-r)}Q${f(cx+r*k)} ${f(cy-r*k)} ${f(cx+r)} ${f(cy)}Q${f(cx+r*k)} ${f(cy+r*k)} ${f(cx)} ${f(cy+r)}Q${f(cx-r*k)} ${f(cy+r*k)} ${f(cx-r)} ${f(cy)}Q${f(cx-r*k)} ${f(cy-r*k)} ${f(cx)} ${f(cy-r)}Z`;
const star5=(cx,cy,R,k=.48)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+f(cx+r*Math.cos(a))+' '+f(cy+r*Math.sin(a))}return d+'Z'};
let LITE=false;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
// 一顆小星星沿著路徑滑過去、拖一條亮尾巴；每 dur 秒一次（只在一般模式，SMIL 動畫）
const comet=(g,path,col,dur,begin)=>{if(LITE||RM())return '';const t=.26;
 return `<g opacity="0"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;${t-.04};${t};1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/><animateMotion path="${path}" rotate="auto" keyPoints="0;1;1" keyTimes="0;${t};1" calcMode="linear" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`
 +`<path d="M-96 0Q-44 -4.6 0 -3.6V3.6Q-44 4.6 -96 0Z" fill="url(#${g}ct)"/><circle r="15" fill="url(#${g}gl)"/><path d="${spark(0,0,10.5)}" fill="${col}"/><circle r="2.4" fill="#FFFFFF"/></g>`};
const cometDef=(g,col)=>`<linearGradient id="${g}ct" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}" stop-opacity=".9"/></linearGradient>`;
const an=(c,d,dur)=>LITE?'':` class="${c}" style="animation-delay:-${f(d)}s${dur?`;animation-duration:${f(dur)}s`:''}"`;
// 閃光：中間亮點＋十字光＋小光暈；cls 控制一閃一閃
const glint=(g,x,y,r,col,d,dur)=>`<g${LITE?'':` class="h28tw" style="transform-origin:${f(x)}px ${f(y)}px;animation-delay:-${f(d)}s;animation-duration:${f(dur)}s"`}><circle cx="${f(x)}" cy="${f(y)}" r="${f(r*2.2)}" fill="url(#${g}gl)"/><path d="${spark(x,y,r)}" fill="${col}"/><path d="${spark(x,y,r*.5,.3)}" fill="#FFFFFF" transform="rotate(45 ${f(x)} ${f(y)})" opacity=".7"/></g>`;
// 白雲（圓鼓鼓的一朵）：w 寬；上亮下淡
const cloud=(g,x,y,w,top='#FFFFFF',bot='#DCEBFB',op=1,gid)=>{const s=w/100;
 return `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" opacity="${op}"><path d="M-50 10Q-56 -6 -38 -10Q-36 -28 -16 -26Q-8 -44 12 -38Q28 -46 34 -26Q52 -26 52 -8Q60 4 48 12Q40 18 -40 18Q-52 18 -50 10Z" fill="url(#${gid})"/><path d="M-30 -14Q-26 -24 -14 -22M2 -34Q14 -40 24 -30" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`};
// 遠山
const hill=(W,H,y,amp,fill,seed)=>{const rr=rng(seed);let p=`M-20 ${f(H)}L-20 ${f(y)}`;const n=6;for(let i=0;i<=n;i++){const x=-20+(W+40)*i/n,yy=y-amp*(.4+rr()*.6);p+=`Q${f(x-(W+40)/n/2)} ${f(yy-amp*.5)} ${f(x)} ${f(yy)}`}return `<path d="${p}L${f(W+20)} ${f(H)}Z" fill="${fill}"/>`};

/* ---------- 白天 ---------- */
function daySky(W,H){const g=uid('d'),r=rng(23),s=Math.min(W,H),land=W>H*1.1;
 const sx=land?W*.40:W*.86,sy=land?H*.15:H*.15,sr=Math.max(24,Math.min(46,s*.058));
 let d=lgU(g+'s',[[0,'#3E9BEA'],[.38,'#7CC4F6'],[.72,'#BFE6FF'],[.9,'#E6F6FF'],[1,'#FFF3DC']],0,H)
  +glow(g+'sg','#FFF7C8',.95)+glow(g+'sg2','#FFFFFF',.55)+rg(g+'sd',[[0,'#FFFDF0'],[.55,'#FFF0A0'],[1,'#FFD24D']])
  +lg(g+'ry',[[0,'#FFFFFF',.55],[1,'#FFFFFF',0]],1,0)+lg(g+'bm',[[0,'#FFFDE8',.34],[1,'#FFFDE8',0]],0,1)
  +glow(g+'gl','#FFFFFF',.75)+glow(g+'gg','#FFE9A0',.6)+glow(g+'hz','#FFFFFF',.55)
  +lg(g+'c',[[0,'#FFFFFF'],[.7,'#F4FAFF'],[1,'#D6E8FA']])
  +cometDef(g,'#FFF6C0')+lgU(g+'h1',[[0,'#A6DDB8'],[1,'#86C9A2']],H*.84,H)+lgU(g+'h2',[[0,'#86D08A'],[1,'#5FB277']],H*.9,H);
 let o=`<rect width="${W}" height="${H}" fill="url(#${g}s)"/>`;
 o+=`<ellipse cx="${f(W*.5)}" cy="${f(H*1.02)}" rx="${f(W*.9)}" ry="${f(H*.35)}" fill="url(#${g}hz)"/>`;
 // 彩虹（在城堡後面）
 const rx=land?W*.25:W*.5,rcy=land?H*.78:H*.56,rr0=land?Math.min(W*.4,H*.54):Math.min(W*.62,H*.36),bw=Math.max(6,rr0*.045);
 const RB=['#FF8FA8','#FFB877','#FFE587','#9EE6A8','#8CCBFF','#B9A2F5'];
 d+=`<linearGradient id="${g}rbf" gradientUnits="userSpaceOnUse" x1="0" y1="${f(rcy-rr0)}" x2="0" y2="${f(rcy)}"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${g}rbm" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect x="0" y="0" width="${W}" height="${H}" fill="url(#${g}rbf)"/></mask>`;
 o+=`<g mask="url(#${g}rbm)" opacity=".62">`+RB.map((c,i)=>{const R=rr0-i*bw;return `<path d="M${f(rx-R)} ${f(rcy)}A${f(R)} ${f(R)} 0 0 1 ${f(rx+R)} ${f(rcy)}" stroke="${c}" stroke-width="${f(bw+.6)}" fill="none"/>`}).join('')
  +`<path d="M${f(rx-rr0-bw*.4)} ${f(rcy)}A${f(rr0+bw*.4)} ${f(rr0+bw*.4)} 0 0 1 ${f(rx+rr0+bw*.4)} ${f(rcy)}" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".7"/></g>`;
 const rR=rr0-2.5*bw,rbPath=`M${f(rx-rR)} ${f(rcy-rR*.12)}A${f(rR)} ${f(rR)} 0 0 1 ${f(rx+rR)} ${f(rcy-rR*.12)}`;
 o+=comet(g,`M${f(rx-rR*.995)} ${f(rcy-rR*.1)}A${f(rR)} ${f(rR)} 0 0 1 ${f(rx+rR*.995)} ${f(rcy-rR*.1)}`,'#FFFBE0',10,2);
 // 陽光光束（從太陽斜斜往下）
 o+=`<g opacity=".9">`;for(let i=0;i<5;i++){const a=(land?60:105)+i*(land?14:12),L=Math.max(W,H)*1.1,w=8+i%2*10;const ca=Math.cos(a*Math.PI/180),sa=Math.sin(a*Math.PI/180),nx=-sa,ny=ca;
  o+=`<path d="M${f(sx+nx*3)} ${f(sy+ny*3)}L${f(sx+ca*L+nx*w*6)} ${f(sy+sa*L+ny*w*6)}L${f(sx+ca*L-nx*w*6)} ${f(sy+sa*L-ny*w*6)}L${f(sx-nx*3)} ${f(sy-ny*3)}Z" fill="url(#${g}bm)" opacity="${f(.5+.1*(i%3))}"/>`}o+=`</g>`;
 // 光束裡的小星塵：沿著光束慢慢飄下來（減少動態／流暢模式時停在原地當小亮點）
 {let kf='';const nd=LITE?5:14;for(let i=0;i<nd;i++){const a=((land?60:105)+r()*(land?56:48))*Math.PI/180,d0=sr*(2+r()*5),L=60+r()*90,x=sx+Math.cos(a)*d0,y=sy+Math.sin(a)*d0,dx=Math.cos(a)*L+(r()-.5)*20,dy=Math.sin(a)*L,k=g+'f'+i,du=6+r()*5;
  kf+=`@keyframes ${k}{0%{transform:translate(0,0);opacity:0}18%{opacity:1}80%{opacity:.85}100%{transform:translate(${f(dx)}px,${f(dy)}px);opacity:0}}`;
  const rs=1.6+r()*2.6;o+=`<g${LITE?'':` class="h28fall" style="animation:${k} ${f(du)}s linear -${f(r()*du)}s infinite"`}><circle cx="${f(x)}" cy="${f(y)}" r="${f(rs*2.2)}" fill="url(#${g}gl)" opacity=".8"/><path d="${spark(x,y,rs)}" fill="${i%3?'#FFFFFF':'#FFF2B0'}"/></g>`}
  if(kf)d+=`<style>${kf}</style>`}
 // 太陽：大光暈、慢慢轉的光芒、圓圓的太陽
 o+=`<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr*5.2)}" fill="url(#${g}sg)"/>`;
 let rays='';for(let i=0;i<12;i++){const L=sr*(i%2?1.9:2.5),w=sr*(i%2?.16:.22);rays+=`<path d="M${f(sx-w)} ${f(sy-sr*1.15)}L${f(sx)} ${f(sy-L)}L${f(sx+w)} ${f(sy-sr*1.15)}Z" fill="#FFF4B8" opacity=".85" transform="rotate(${i*30} ${f(sx)} ${f(sy)})"/>`}
 o+=`<g${LITE?'':` class="h28spin" style="transform-origin:${f(sx)}px ${f(sy)}px"`}>${rays}</g>`;
 o+=`<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr*1.5)}" fill="url(#${g}sg2)"/><circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr)}" fill="url(#${g}sd)"/><path d="M${f(sx-sr*.55)} ${f(sy-sr*.25)}Q${f(sx-sr*.45)} ${f(sy-sr*.6)} ${f(sx-sr*.1)} ${f(sy-sr*.68)}" stroke="#FFFFFF" stroke-width="${f(sr*.14)}" fill="none" stroke-linecap="round" opacity=".85"/>`;
 // 白雲
 const CL=land?[[.08,.30,.13],[.66,.13,.15],[.88,.36,.12],[.27,.075,.09],[.97,.13,.07]]:[[.14,.24,.30],[.72,.32,.24],[.52,.115,.16],[.97,.2,.12]];
 CL.forEach(([x,y,w],i)=>{o+=`<g${an('h28dr',i*9,40+i*8)}>${cloud(g,W*x,H*y,W*w*(land?1:1.1),0,0,1,g+'c')}</g>`});
 // 陽光裡閃的星光：太陽附近、光束上、整片天空，大大小小一閃一閃
 const n=Math.round((LITE?.5:1)*Math.min(34,10+W*H/30000));
 for(let i=0;i<n;i++){let x,y;const k=r();
  if(k<.45){const a=r()*Math.PI*2,dd=sr*(1.6+r()*4.5);x=sx+Math.cos(a)*dd;y=sy+Math.sin(a)*dd*.8}else{x=r()*W;y=r()*H*.72}
  const rs=2.5+r()*r()*9;o+=glint(g,x,y,rs,r()<.3?'#FFF2B0':'#FFFFFF',r()*5,2.6+r()*2.8)}
 // 小小金色五角星（星光城堡的星光）
 for(let i=0;i<(LITE?3:7);i++){const x=r()*W,y=H*(.12+r()*.5);const dl=r()*6,du=3.4+r()*2;o+=`<g${LITE?'':` class="h28tw" style="transform-origin:${f(x)}px ${f(y)}px;animation-delay:-${f(dl)}s;animation-duration:${f(du)}s"`}><circle cx="${f(x)}" cy="${f(y)}" r="9" fill="url(#${g}gg)"/><path d="${star5(x,y,3.6+r()*2.4)}" fill="#FFE27A"/></g>`}
 // 光點（柔柔的小圓光）
 for(let i=0;i<(LITE?5:12);i++){const a=(land?70:110)+r()*40,dd=sr*(3+r()*10);const x=sx+Math.cos(a*Math.PI/180)*dd,y=sy+Math.sin(a*Math.PI/180)*dd;o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(3+r()*7)}" fill="${['#FFFFFF','#FFF2B0','#FFD6E8','#D6F0FF'][i%4]}" opacity="${f(.22+r()*.25)}"/>`}
 // 遠山（兩層）：淡綠、草綠，上面有小花和小房子
 o+=hill(W,H,H*.93,H*.045,`url(#${g}h1)`,3);
 for(let i=0;i<4;i++){const x=W*(.1+r()*.8),y=H*(.905+r()*.02),z=Math.max(7,s*.016);o+=`<g transform="translate(${f(x)} ${f(y)})"><rect x="${f(-z*.6)}" y="${f(-z*.9)}" width="${f(z*1.2)}" height="${f(z)}" rx="${f(z*.15)}" fill="#FFF6EC"/><path d="M${f(-z*.8)} ${f(-z*.85)}L0 ${f(-z*1.6)}L${f(z*.8)} ${f(-z*.85)}Z" fill="${['#FF9AB8','#FFB877','#9EC8FF'][i%3]}"/><rect x="${f(-z*.15)}" y="${f(-z*.45)}" width="${f(z*.3)}" height="${f(z*.45)}" rx="1" fill="#C99A6A"/></g>`}
 o+=hill(W,H,H*.975,H*.035,`url(#${g}h2)`,9);
 for(let i=0;i<(LITE?10:24);i++){const x=r()*W,y=H*(.955+r()*.04);o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.6+r()*1.6)}" fill="${['#FFFFFF','#FFE27A','#FFB3D6'][i%3]}" opacity=".9"/>`}
 return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" preserveAspectRatio="xMidYMax slice" class="h28sky h28day"><defs>${d}</defs>${o}</svg>`}

/* ---------- 黃昏 ---------- */
function duskSky(W,H){const g=uid('k'),r=rng(41),s=Math.min(W,H),land=W>H*1.1;
 const sx=land?W*.76:W*.74,sy=land?H*.90:H*.905,sr=Math.max(34,Math.min(70,s*.09));
 let d=lgU(g+'s',[[0,'#2C2C78'],[.3,'#5A42A0'],[.55,'#B566A8'],[.74,'#F28C9A'],[.88,'#FFB27E'],[1,'#FFD49A']],0,H)
  +glow(g+'sg','#FFC27A',.9)+glow(g+'sg2','#FFE6A0',.8)+rg(g+'sd',[[0,'#FFF4C8'],[.6,'#FFC870'],[1,'#FF9A5A']])
  +glow(g+'gl','#FFFFFF',.8)+glow(g+'fs','#FFF6D0',.9)+glow(g+'hz','#FFD0A0',.6)
  +lg(g+'c',[[0,'#B98AD0'],[.55,'#F2A2C0'],[1,'#FFC8A0']])
  +cometDef(g,'#FFE0B8')+lgU(g+'h1',[[0,'#8C5AA6'],[1,'#6E4592']],H*.84,H)+lgU(g+'h2',[[0,'#5E3A86'],[1,'#47296C']],H*.9,H);
 let o=`<rect width="${W}" height="${H}" fill="url(#${g}s)"/>`;
 o+=`<ellipse cx="${f(sx)}" cy="${f(H)}" rx="${f(W*.9)}" ry="${f(H*.3)}" fill="url(#${g}hz)"/>`;
 // 淡淡的星星（上面才有）
 for(let i=0;i<(LITE?10:24);i++){const x=r()*W,y=r()*H*.32;o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.8+r()*1.2)}" fill="#FFF6E0" opacity="${f(.25+r()*.4)}"${an('h28tw2',r()*6,3+r()*3)}/>`}
 // 夕陽
 o+=`<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr*4.4)}" fill="url(#${g}sg)"/><circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr*1.5)}" fill="url(#${g}sg2)"/><circle cx="${f(sx)}" cy="${f(sy)}" r="${f(sr)}" fill="url(#${g}sd)"/>`;
 // 粉橘色的雲（下緣被夕陽照亮）
 const CL=land?[[.12,.28,.15],[.55,.2,.18],[.88,.46,.12],[.33,.5,.1]]:[[.18,.3,.3],[.74,.4,.26],[.4,.12,.2]];
 CL.forEach(([x,y,w],i)=>{o+=`<g${an('h28dr',i*9,44+i*8)}>${cloud(g,W*x,H*y,W*w,0,0,.92,g+'c')}</g>`});
 // 第一顆星：大大的、會閃
 const fx=land?W*.86:W*.80,fy=land?H*.17:H*.13,fr=Math.max(9,s*.022);
 o+=`<circle cx="${f(fx)}" cy="${f(fy)}" r="${f(fr*4)}" fill="url(#${g}fs)" opacity=".7"/>`+glint(g,fx,fy,fr*1.6,'#FFF8DC',0,3.2);
 // 零星的暖色閃光
 for(let i=0;i<(LITE?4:10);i++){const x=r()*W,y=H*(.15+r()*.5);o+=glint(g,x,y,2+r()*4,'#FFE8C8',r()*5,3+r()*3)}
 o+=comet(g,`M${f(W*.06)} ${f(H*.34)}Q${f(W*.5)} ${f(H*.02)} ${f(W*.94)} ${f(H*.3)}`,'#FFF0D8',10,3);
 // 山丘＋點燈的小屋
 o+=hill(W,H,H*.93,H*.045,`url(#${g}h1)`,3);
 for(let i=0;i<5;i++){const x=W*(.08+r()*.84),y=H*(.9+r()*.03);o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(s*.02)}" fill="url(#${g}fs)"/><rect x="${f(x-2)}" y="${f(y-2)}" width="4" height="4" rx="1" fill="#FFE29A"/>`}
 o+=hill(W,H,H*.975,H*.035,`url(#${g}h2)`,9);
 return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" preserveAspectRatio="xMidYMax slice" class="h28sky h28dusk"><defs>${d}</defs>${o}</svg>`}

/* ---------- 晚上：原本的星空再加會閃的十字星光、淡淡的星河 ---------- */
function nightExtra(W,H){const g=uid('n'),r=rng(57),land=W>H*1.1;
 let d=glow(g+'gl','#FFFFFF',.8)+glow(g+'mw','#C8B8FF',.16)+cometDef(g,'#DCE6FF');
 let o=`<ellipse cx="${f(W*.55)}" cy="${f(H*.3)}" rx="${f(Math.max(W,H)*.55)}" ry="${f(H*.09)}" fill="url(#${g}mw)" transform="rotate(${land?-14:-28} ${f(W*.55)} ${f(H*.3)})"/>`;
 for(let i=0;i<(LITE?8:22);i++){const x=r()*W,y=r()*H*.72;o+=glint(g,x,y,3+r()*r()*8,i%4?'#FFFFFF':'#FFF2B0',r()*6,2.8+r()*3)}
 o+=comet(g,`M${f(W*.08)} ${f(H*.3)}Q${f(W*.5)} ${f(H*.02)} ${f(W*.92)} ${f(H*.26)}`,'#FFFFFF',11,3);
 return `<defs>${d}</defs><g class="h28night">${o}</g>`}
const moveMoon=(sv,W,H)=>{if(!(W>H*1.1))return sv;   // 橫放：月亮往右移，不壓到左上的「家長專區」
 return sv.replace(/(<circle[^>]*fill="url\(#r41hs\d+mg\)"\/><g mask="url\(#r41hs\d+mk\)">[\s\S]*?<\/g>)/,`<g transform="translate(${f(Math.min(170,W*.14))} ${H<520?8:14})">$1</g>`)};

/* ---------- 接到 RD41.homeSky（只換首頁的） ---------- */
function hookSky(){const R=window.RD41;if(!R||!R.homeSky||R.homeSky.__h28)return;const _hs=R.homeSky;
 R.homeSky=function(W,H,mode){if(mode!=='title')return _hs.apply(this,arguments);
  const ph=H28.phase();LITE=isLite();
  try{if(ph==='night'){const sv=String(_hs.apply(this,arguments));const m=sv.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);return moveMoon(sv,m?+m[1]:W,m?+m[2]:H).replace(/<\/svg>\s*$/,nightExtra(m?+m[1]:W,m?+m[2]:H)+'</svg>')}
   let h=H;const sk=document.getElementById('sky');const sh=sk&&sk.getBoundingClientRect().height;if(sh>H)h=Math.round(sh);
   return ph==='day'?daySky(W,h):duskSky(W,h)}catch(e){console.log('h28sky',e);return _hs.apply(this,arguments)}finally{LITE=false}};
 R.homeSky.__h28=1}
hookSky();

/* ---------- 城堡換時段顏色＋雲 ---------- */
const setStops=(el,list)=>{if(!el)return;el.innerHTML=stops(list)};
function castleTint(ph){const c=document.querySelector('.title .art svg.castleback.rd41c');if(!c||c.dataset.h28===ph)return;
 if(c.dataset.h28)return;   // 每次首頁都會重畫城堡，這裡只處理新的一座
 c.dataset.h28=ph;c.style.overflow='visible';
 {const NS0='http://www.w3.org/2000/svg',sc=ph==='day'?'#FFE27A':ph==='dusk'?'#FFD8A8':'#FFF2B0',gg=uid('sp');
  const tips=[[118,160],[522,160],[200,64],[440,64],[320,-12]];
  const sp=document.createElementNS(NS0,'g');sp.setAttribute('class','h28spire');
  sp.innerHTML=`<defs><radialGradient id="${gg}"><stop offset="0" stop-color="${sc}" stop-opacity=".9"/><stop offset="1" stop-color="${sc}" stop-opacity="0"/></radialGradient></defs>`+tips.map(([x,y],i)=>`<g class="h28sp" style="animation-delay:${f(i*1.4)}s"><circle cx="${x}" cy="${y}" r="13" fill="url(#${gg})"/><path d="${star5(x,y,6.4)}" fill="${sc}"/><circle cx="${x-1.6}" cy="${y-1.8}" r="1.3" fill="#FFFFFF"/></g>`).join('');
  c.appendChild(sp)}
 if(ph==='night')return;
 const q=s=>[...c.querySelectorAll('[id]')].find(e=>e.id.endsWith(s)&&/^r41hc\d+/.test(e.id));
 const day=ph==='day';
 setStops(q('h1'),day?[[0,'#A8E29A'],[.5,'#7CCB86'],[1,'#5AAE76']]:[[0,'#9A64B0'],[.5,'#74469A'],[1,'#4E2E74']]);
 setStops(q('halo'),day?[[0,'#FFFFFF',.7],[.4,'#FFFFFF',.28],[1,'#FFFFFF',0]]:[[0,'#FFD0B0',.55],[.4,'#FFC0A0',.22],[1,'#FFC0A0',0]]);
 setStops(q('pt'),day?[[0,'#FFF4DC',.9],[1,'#F2DDB0',.2]]:[[0,'#FFE0C8',.6],[1,'#E8B8C8',.08]]);
 if(day)setStops(q('wg'),[[0,'#FFE9A0',.22],[.4,'#FFE9A0',.08],[1,'#FFE9A0',0]]);
 c.querySelectorAll('path[stroke="#7E6CD0"]').forEach(p=>p.setAttribute('stroke',day?'#D4F5B8':'#C890C8'));
 // 雲朵托著城堡：城堡後面一圈、兩側前面幾朵
 const g=uid('cc'),top=day?'#FFFFFF':'#F8C8D8',bot=day?'#D8E8FA':'#C898C8';
 const NS='http://www.w3.org/2000/svg';const defs=c.querySelector('defs');
 if(defs)defs.insertAdjacentHTML('beforeend',`<linearGradient id="${g}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".7" stop-color="${top}" stop-opacity=".96"/><stop offset="1" stop-color="${bot}"/></linearGradient><linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".55" stop-color="${top}" stop-opacity=".95"/><stop offset="1" stop-color="${bot}" stop-opacity="0"/></linearGradient>`);
 const back=[[70,322,150],[190,316,130],[450,316,130],[570,322,150],[320,326,120]].map(([x,y,w])=>cloud(g,x,y,w,0,0,day?.95:.8,g+'c')).join('');
 const front=[[66,372,110],[574,372,110],[52,350,80],[588,350,80]].map(([x,y,w])=>cloud(g,x,y,w,0,0,day?.97:.85,g+'c')).join('')
  +(day?[[90,410,130],[200,418,150],[440,418,150],[550,410,130],[320,424,160]].map(([x,y,w])=>cloud(g,x,y,w,0,0,.97,g+'f')).join(''):'');
 const halo=c.querySelector('ellipse');
 const gb=document.createElementNS(NS,'g');gb.setAttribute('class','h28cb');gb.innerHTML=back;if(halo)halo.after(gb);
 const gf=document.createElementNS(NS,'g');gf.setAttribute('class','h28cf');gf.innerHTML=front;const spg=c.querySelector('.h28spire');if(spg)c.insertBefore(gf,spg);else c.appendChild(gf)}

/* ---------- 套用時段 ---------- */
H28.apply=function(force){try{const ph=H28.phase();const T=document.querySelector('.title');
 if(T){T.classList.add('h28');T.dataset.ph=ph}
 const L=document.getElementById('rd41sky'),el=L&&L.querySelector('.t');
 if(el&&(el.dataset.h28!==ph||force)){el.dataset.h28=ph;const W=Math.max(320,innerWidth),H=Math.max(320,innerHeight);el.innerHTML=window.RD41.homeSky(W,H,'title');el.dataset.k=W+'x'+H+(isLite()?'L':'')}
 castleTint(ph)}catch(e){console.log('n28d_home',e)}};
{const _t=SCREENS.title;SCREENS.title=function(){
 try{const L=document.getElementById('rd41sky'),el=L&&L.querySelector('.t');if(el&&el.dataset.h28!==H28.phase())el.dataset.k=''}catch(e){}
 const r=_t.apply(this,arguments);H28.apply();return r}}
// 待在首頁時每分鐘看一次時段
/* ---------- 點天空冒出小星星；連點 5 顆排成愛心再散開（不給寶石、不念話） ---------- */
{let n=0,last=0,layer=null;
 const col=()=>{const p=H28.phase();return p==='day'?['#FFE27A','#FFFFFF','#FFB3D6']:p==='dusk'?['#FFD8A8','#FFE9C8','#FFB3C8']:['#FFF2B0','#DCE6FF','#FFFFFF']};
 const starEl=(x,y,c,sz)=>{if(!layer||!layer.isConnected){layer=document.createElement('div');layer.id='h28tap';document.body.appendChild(layer)}
  const e=document.createElement('div');e.className='h28ts';e.style.cssText=`left:${f(x-sz/2)}px;top:${f(y-sz/2)}px;width:${sz}px;height:${sz}px`;
  e.innerHTML=`<svg viewBox="-12 -12 24 24" width="${sz}" height="${sz}"><circle r="11" fill="${c}" opacity=".25"/><path d="${star5(0,0,8.6)}" fill="${c}"/><circle cx="-2.4" cy="-2.6" r="1.6" fill="#fff"/></svg>`;layer.appendChild(e);return e};
 const fly=(x,y)=>{const C=col(),e=starEl(x,y,C[Math.floor(Math.random()*C.length)],30);
  const a=RM()||isLite()?e.animate([{opacity:0},{opacity:1,offset:.2},{opacity:0}],{duration:900}):e.animate([{transform:'translate(0,0) rotate(0deg)',opacity:0},{opacity:1,offset:.12},{transform:`translate(${f((Math.random()-.5)*120)}px,${f(-150-Math.random()*90)}px) rotate(${Math.random()<.5?-160:160}deg)`,opacity:0}],{duration:1400,easing:'cubic-bezier(.2,.7,.3,1)'});
  a.onfinish=()=>e.remove()};
 const heart=(x,y)=>{const C=col(),N=18,cx=Math.min(Math.max(x,110),innerWidth-110),cy=Math.min(Math.max(y,150),innerHeight-120),k=Math.min(6,innerWidth/70);
  for(let i=0;i<N;i++){const t=i/N*Math.PI*2,hx=16*Math.pow(Math.sin(t),3)*k,hy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*k;
   const e=starEl(cx,cy,C[i%C.length],32);let a;
   if(RM()||isLite())a=e.animate([{transform:`translate(${f(hx)}px,${f(hy)}px)`,opacity:0},{transform:`translate(${f(hx)}px,${f(hy)}px)`,opacity:1,offset:.2},{transform:`translate(${f(hx)}px,${f(hy)}px)`,opacity:1,offset:.7},{transform:`translate(${f(hx)}px,${f(hy)}px)`,opacity:0}],{duration:1800});
   else a=e.animate([{transform:'translate(0,0)',opacity:0},{transform:`translate(${f(hx)}px,${f(hy)}px)`,opacity:1,offset:.25},{transform:`translate(${f(hx)}px,${f(hy)}px)`,opacity:1,offset:.62},{transform:`translate(${f(hx*2.8)}px,${f(hy*2.8-60)}px) rotate(200deg)`,opacity:0}],{duration:2300,easing:'ease-out',delay:i*25});
   a.onfinish=()=>e.remove()}};
 document.addEventListener('pointerdown',e=>{try{if(S.screen!=='title')return;const t=e.target;if(!t||!t.closest||!t.closest('.title'))return;
  if(t.closest('button,a,input,select,label,[role=button],.tile,.gembag,.pr,.petw,.spk,.namechip,.sub,.logo')||document.querySelector('.overlay'))return;
  const now=Date.now();n=now-last<2500?n+1:1;last=now;
  if(n>=5){n=0;heart(e.clientX,e.clientY)}else fly(e.clientX,e.clientY)}catch(x){}},{passive:true});
 H28.tap=(x,y)=>{const ev=new PointerEvent('pointerdown',{clientX:x,clientY:y,bubbles:true});(document.elementFromPoint(x,y)||document.body).dispatchEvent(ev)}}
H28.check=()=>{try{if(S.screen==='title'){const T=document.querySelector('.title');const ph=H28.phase();if(T&&T.dataset.ph!==ph){const c=document.querySelector('.title .art svg.castleback.rd41c');
  if(c&&c.dataset.h28&&c.dataset.h28!==ph){try{const par=c.getAttribute('preserveAspectRatio');c.outerHTML=window.RD41.homeCastle();const n=document.querySelector('.title .art svg.castleback.rd41c');if(n&&par)n.setAttribute('preserveAspectRatio',par)}catch(e){}}H28.apply(true)}}}catch(e){}};
setInterval(H28.check,60000);
// App 從背景回來（可能隔了好幾個小時）馬上換
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(H28.check,300)});
/* ---------- 樣式 ---------- */
{const st=document.createElement('style');st.id='h28css';st.textContent=`
@keyframes h28tw{0%,100%{opacity:.25;transform:scale(.55)}45%{opacity:1;transform:scale(1)}60%{opacity:.9;transform:scale(.9) rotate(8deg)}}
@keyframes h28tw2{0%,100%{opacity:.25}50%{opacity:.85}}
@keyframes h28spin{to{transform:rotate(360deg)}}
@keyframes h28dr{0%,100%{transform:translateX(0)}50%{transform:translateX(18px)}}
.h28sky .h28tw,.h28night .h28tw{animation:h28tw 4s ease-in-out infinite;transform-box:view-box}
.h28sky .h28tw2{animation:h28tw2 4s ease-in-out infinite}
.h28sky .h28spin{animation:h28spin 90s linear infinite;transform-box:view-box}
.h28sky .h28dr{animation:h28dr 40s ease-in-out infinite}
@keyframes h28sp{0%,62%,100%{opacity:.45;transform:scale(.8)}74%{opacity:1;transform:scale(1.3)}86%{opacity:.8;transform:scale(1)}}
.title .h28spire .h28sp{animation:h28sp 7s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
#h28tap{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}
#h28tap .h28ts{position:absolute;pointer-events:none;will-change:transform,opacity}
#h28tap .h28ts svg{display:block}
body.lite .h28sky *,body.lite .h28night *,body.lite .h28spire *{animation:none!important}
@media (prefers-reduced-motion:reduce){.h28sky *,.h28night *,.h28spire *{animation:none!important}}
/* 右邊整欄置中（標題、那句話、按鈕對齊） */
.title.h28 .panel{align-items:center}
.title.h28 .sub{align-self:center}
/* 主角和寵物腳下的地面 */
.title.h28 .art .glowstage{bottom:-2%;height:13%;left:4%;right:4%}
.title.h28[data-ph=day] .art .glowstage{background:radial-gradient(closest-side,rgba(52,120,70,.38),rgba(80,150,90,.18) 60%,rgba(80,150,90,0))}
.title.h28[data-ph=dusk] .art .glowstage{background:radial-gradient(closest-side,rgba(60,24,80,.42),rgba(255,190,150,.22) 62%,rgba(255,190,150,0))}
.title.h28[data-ph=night] .art .glowstage{background:radial-gradient(closest-side,rgba(20,12,60,.4),rgba(255,222,150,.3) 58%,rgba(255,222,150,0))}
/* 白天：字和按鈕的對比 */
.title.h28[data-ph=day] .logo h1{filter:drop-shadow(0 2px 0 #7A5AC8) drop-shadow(0 3px 10px rgba(60,40,150,.45))}
.title.h28[data-ph=dusk] .logo h1{filter:drop-shadow(0 2px 0 #6A3A9A) drop-shadow(0 3px 10px rgba(60,20,90,.4))}
.title.h28[data-ph=day] .sub,.title.h28[data-ph=dusk] .sub{display:flex;width:max-content;max-width:100%;box-sizing:border-box;flex-wrap:nowrap;align-self:center;background:rgba(52,36,130,.62);padding:4px 5px 4px 16px;border-radius:999px;box-shadow:0 2px 10px rgba(40,30,110,.18)}
.title.h28[data-ph=day] .sub>span,.title.h28[data-ph=dusk] .sub>span{min-width:0}
@media (max-width:420px){.title.h28[data-ph=day] .sub,.title.h28[data-ph=dusk] .sub{font-size:16px;padding-left:12px}}
.title.h28[data-ph=day] .namechip,.title.h28[data-ph=dusk] .namechip{background:rgba(52,36,130,.55)}
.title.h28[data-ph=day] .pzone,.title.h28[data-ph=dusk] .pzone{background:rgba(52,36,130,.55);color:#fff;border-color:rgba(255,255,255,.55)}
.title.h28[data-ph=day] .gembag,.title.h28[data-ph=dusk] .gembag{background:rgba(52,36,130,.62)}
/* 下面一排：同大小、同款，小客人留紅點 */
.title.h28 .tiles{gap:12px}
.title.h28 .tiles>.tile{height:96px!important;box-sizing:border-box;border:2px solid rgba(255,255,255,.72)!important;border-radius:22px;background:linear-gradient(180deg,rgba(104,78,200,.92),rgba(70,48,160,.92))!important;color:#fff!important;box-shadow:0 5px 0 rgba(30,18,80,.45),0 8px 18px rgba(20,10,60,.25)!important;transform:none}
.title.h28 .tiles>.tile:active{transform:translateY(3px);box-shadow:0 2px 0 rgba(30,18,80,.45)!important}
.title.h28 .tiles>.tile .tlab{font-size:18px;line-height:1.2;color:#fff}
.title.h28 .tiles>.tile .tic{width:44px!important;height:44px!important}
.title.h28 .tiles>.tile .tic svg{width:44px!important;height:44px!important}
.title.h28 .tiles>#quest.tile:not(.qdone){border-color:#FFD98A!important}
.title.h28 .tiles>#quest.tile.qdone{background:linear-gradient(180deg,rgba(64,150,120,.95),rgba(40,112,90,.95))!important}
@media (min-width:900px) and (min-height:700px){.title.h28 .tiles>.tile{height:130px!important;border-radius:28px}.title.h28 .tiles>.tile .tlab{font-size:22px}.title.h28 .tiles>.tile .tic,.title.h28 .tiles>.tile .tic svg{width:58px!important;height:58px!important}}
/* 橫放（iPad、電腦）：城堡往左、主角往右一點，兩個都看得到 */
@media (orientation:landscape) and (min-width:721px){
 .title.h28 .art svg.castleback{transform:translateX(-5%)}
 .title.h28 .art .pr{left:7%;height:94%}
}
/* 手機直放：標題不壓主角 */
@media (orientation:portrait),(max-width:720px){
 .title.h28.home2 .art{height:min(42vh,92vw,420px)!important}
 .title.h28.home2 .logo{margin-top:6px}
 .title.h28.home2 .logo h1{font-size:clamp(54px,15.5vw,74px)}
 .title.h28.home2 .logo .rib{font-size:clamp(20px,5.6vw,28px)}
 .title.h28.home2 .art .petw{height:50%;margin-right:-6%}
}
/* 手機橫放：標題不碰寶石袋 */
@media (max-height:500px) and (orientation:landscape){
 .title.h28.home2 .panel{padding-top:50px;gap:8px}
 .title.h28.home2 .logo h1{font-size:44px}
 .title.h28.home2 .logo .rib{font-size:18px}
 .title.h28.home2 .sub{font-size:15px!important}
 .title.h28.home2 .sub b{font-size:16px}
 .title.h28 .tiles>.tile{height:84px!important}
 .title.h28 .tiles>.tile .tic,.title.h28 .tiles>.tile .tic svg{width:36px!important;height:36px!important}
}
`;document.head.appendChild(st)}
}catch(e){console.log('n28d_home',e)}}).toString()+')()')})();
