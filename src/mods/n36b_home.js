/* ================= 3.4 首頁新背景（n36b_home.js，B34）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 首頁背景整張重畫：天空、銀河、月亮（白天是金色大星星、早上是晨星、黃昏大星星下山）、雲、三層山丘、城堡、小路、小房子、花草，一張靜態圖；會動的只有幾個小東西（閃星、流星、螢火蟲、旗子、兩朵雲）。
 * 時段看 TOD36.phase()，一個時段一張：早上（粉紅的光從左邊來、城堡腳下有薄霧、窗戶亮三扇）、白天、黃昏（橘色的光從右邊來、長長的雲、窗戶一扇一扇亮起來）、晚上。四張都是深色、都看得到星星。
 * 家長選「固定白天／固定晚上」也照著走。測試：window.__TOD36='dawn'／'day'／'dusk'／'night'。白天和晚上 12/29 家長看過定案，改早上、黃昏時不能動到（qa/v34/b34/t/hm_same.js 逐字比對）。
 * 位置都從畫面上真正的主角、寵物、標題、按鈕量出來，所以每一種大小都對得到；位置沒變就不重畫。
 * 配合 patches/9zzzf_b34.py：首頁的舊天空、舊城堡不再先畫一次。畫不出來會自動退回舊首頁（window.__hm36old=1）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
/* ================= 1. 畫圖的小零件 ================= */
const n=v=>{const x=Math.round(v*10)/10;return Object.is(x,-0)?'0':String(x)};
const rng=sd=>{let x=sd*7919+13;return()=>{x=(x*16807)%2147483647;return x/2147483647}};
const op=o=>o==null||o>=1?'':` opacity="${Math.round(o*1000)/1000}"`;
let UN=0;
function Ink(){const u='h36'+(++UN).toString(36)+'_',D=[],K={};
 const add=(k,f)=>{if(!K[k]){K[k]=u+Object.keys(K).length;D.push(f(K[k]))}return `url(#${K[k]})`};
 const st=a=>a.map(q=>`<stop offset="${q[0]}" stop-color="${q[1]}"${q[2]!=null?` stop-opacity="${Math.round(q[2]*1000)/1000}"`:''}/>`).join('');
 const lin=(t,x1,y1,x2,y2,a,us)=>add(t+[x1,y1,x2,y2].map(n)+JSON.stringify(a),i=>`<linearGradient id="${i}"${us?' gradientUnits="userSpaceOnUse"':''} x1="${us?n(x1):x1}" y1="${us?n(y1):y1}" x2="${us?n(x2):x2}" y2="${us?n(y2):y2}">${st(a)}</linearGradient>`);
 return {W:(c,a=.6)=>add('w'+c+a,i=>`<radialGradient id="${i}">${st([[0,c,a],[.35,c,a*.55],[.7,c,a*.14],[1,c,0]])}</radialGradient>`),   // 光暈
  S:(c,a=.6)=>add('s'+c+a,i=>`<radialGradient id="${i}">${st([[0,c,a],[.5,c,a*.72],[.8,c,a*.24],[1,c,0]])}</radialGradient>`),   // 影子
  R:(a,b,cx=.36,cy=.28,r=.85)=>add('r'+a+b+cx+cy+r,i=>`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}">${st([[0,a],[1,b]])}</radialGradient>`),   // 圓圓的立體
  V:(...a)=>lin('v',0,0,0,1,a),H:(...a)=>lin('h',0,0,1,0,a),
  Y:(y1,y2,...a)=>lin('y',0,y1,0,y2,a,1),X:(x1,x2,...a)=>lin('x',x1,0,x2,0,a,1),XY:(x1,y1,x2,y2,...a)=>lin('q',x1,y1,x2,y2,a,1),
  RU:(x,y,r,...a)=>add('u'+n(x)+n(y)+n(r)+JSON.stringify(a),i=>`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${n(x)}" cy="${n(y)}" r="${n(r)}">${st(a)}</radialGradient>`),
  def:()=>`<defs>${D.join('')}</defs>`}}
const C=(x,y,r,f,e='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}"${e}/>`;
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r?` rx="${n(r)}"`:''} fill="${f}"${e}/>`;
const P=(d,f,e='')=>d?`<path d="${d}" fill="${f}"${e}/>`:'';
const L=(d,c,w,o=1,e='')=>d?`<path d="${d}" stroke="${c}" stroke-width="${n(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"${op(o)}${e}/>`:'';
const G=(x,y,s,b,e='')=>`<g transform="translate(${n(x)} ${n(y)}) scale(${(+s).toFixed(3)})"${e}>${b}</g>`;
// 一個圓、一個橢圓寫成路徑（很多個同色的合成一條，圖形數才不會太多）
const cD=(x,y,r)=>`M${n(x-r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2*r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2*r)} 0`;
const eD=(x,y,a,b)=>`M${n(x-a)} ${n(y)}a${n(a)} ${n(b)} 0 1 0 ${n(2*a)} 0a${n(a)} ${n(b)} 0 1 0 ${n(-2*a)} 0`;
const spD=(x,y,r,k=.14)=>`M${n(x)} ${n(y-r)}Q${n(x+r*k)} ${n(y-r*k)} ${n(x+r)} ${n(y)}Q${n(x+r*k)} ${n(y+r*k)} ${n(x)} ${n(y+r)}Q${n(x-r*k)} ${n(y+r*k)} ${n(x-r)} ${n(y)}Q${n(x-r*k)} ${n(y-r*k)} ${n(x)} ${n(y-r)}Z`;
const s5=(x,y,r,k=.5,ry=1,a0=0)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+a0+i*Math.PI/5,q=i%2?r*k:r;d+=(i?'L':'M')+n(x+q*Math.cos(a))+' '+n(y+q*Math.sin(a)*ry)}return d+'Z'};
// 圓角星星：每個角都收圓
const s5r=(x,y,r,k=.54,a0=0,c=.24)=>{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+a0+i*Math.PI/5,q=i%2?r*k:r;p.push([x+q*Math.cos(a),y+q*Math.sin(a)])}let d='';p.forEach((v,i)=>{const a=p[(i+9)%10],b=p[(i+1)%10],t=i%2?.12:c;const s=[v[0]+(a[0]-v[0])*t,v[1]+(a[1]-v[1])*t],e=[v[0]+(b[0]-v[0])*t,v[1]+(b[1]-v[1])*t];d+=(i?'L':'M')+n(s[0])+' '+n(s[1])+'Q'+n(v[0])+' '+n(v[1])+' '+n(e[0])+' '+n(e[1])});return d+'Z'};
// 經過每一點的平滑曲線
const smo=(p,k=6,cut=0)=>{let d=cut?'':`M${n(p[0][0])} ${n(p[0][1])}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${n(b[0]+(c[0]-a[0])/k)} ${n(b[1]+(c[1]-a[1])/k)} ${n(c[0]-(e[0]-b[0])/k)} ${n(c[1]-(e[1]-b[1])/k)} ${n(c[0])} ${n(c[1])}`}return d};
const yAt=(p,x)=>{for(let i=0;i<p.length-1;i++)if(x<=p[i+1][0]||i===p.length-2){const a=p[i],b=p[i+1],t=Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0]))),s=t*t*(3-2*t);return a[1]+(b[1]-a[1])*s}return p[0][1]};
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const p=hx(a),q=hx(b);return '#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('').toUpperCase()};

/* ================= 2. 四個時段的顏色 ================= */
const pk=ph=>(n,d,m,k)=>ph==='night'?n:ph==='day'?d:ph==='dawn'?m:k;   // 依序：晚上、白天、早上、黃昏
const PAL={
night:{sky:[[0,'#0A0F36'],[.5,'#1F1F66'],[.85,'#3A3088'],[1,'#54408F']],hz:['#C49BFF',.5],far:[['#4C3F99','#40358A'],['#3B3183','#342B79']],farRim:'#9D92EA',
 mid:['#3C368C','#2A2A6C'],hillC:['#44429E','#28296E'],hillH:['#313684','#1F2464'],slope:[['#2A3078','#1A1F56'],['#222866','#151A4A'],['#1B2056','#0F133C']],rim:'#8F86E2',front:['#171B4E','#0B0D32'],
 grass:['#5358B8','#40479E','#323A84'],leaf:['#3A5E8E','#223A6C'],leafHi:'#8CB4E6',pine:['#355A8C','#1E3364'],
 path:['#E8C48E','#B79BC4','#7C6CC0','#5548A4','#463C92'],pathP:['#E8C48E','#A48CC0','#5B4FA8','#493F9A','#40378C'],pathE:'#A79BEC',stone:['#8E82D8','#5B4FAE'],
 clR:'#9C97E6',cl:['#8F8ADA','#4B459C','#3A3488'],flw:['#E59AD0','#F2D48E','#A9B8FF','#D9CCFF','#F4A9B8'],flwC:'#FFF0B8',hero:['#CFC4FF',.42],sh:'#0B0830',shA:.55},
day:{sky:[[0,'#0A1C5A'],[.5,'#143F8C'],[.85,'#2A6CB8'],[1,'#6FB2DC']],hz:['#D6F2FF',.5],far:[['#4E90C8','#4487BF'],['#3573AE','#2E6AA4']],farRim:'#CBE9FF',
 mid:['#2F73A8','#1F598E'],hillC:['#3F8FB5','#245F8E'],hillH:['#2D759F','#174C79'],slope:[['#1F5D8E','#154674'],['#194F80','#103A66'],['#154473','#0C2F56']],rim:'#A6DDF0',front:['#113C68','#0A2747'],
 grass:['#5FB0C4','#3F8FB0','#2C7499'],leaf:['#3A9C98','#1D6A80'],leafHi:'#A4EBD2',pine:['#2F8E92','#1A5F7C'],
 path:['#F4E2B8','#D3CFBE','#7FA6C1','#437CA8','#316893'],pathP:['#F4E2B8','#BFC8C6','#467EA6','#2F6891','#2A608A'],pathE:'#D3ECF6',stone:['#B9D7E6','#6FA2C2'],
 clR:'#FFF6DE',cl:['#FFFFFF','#BBD9F2','#7FB4E2'],flw:['#FF9CC4','#FFD968','#FFFFFF','#C9B4FF','#FFB38A'],flwC:'#FFE9A0',hero:['#E6F6FF',.4],sh:'#0A2448',shA:.5},
dawn:{sky:[[0,'#141650'],[.5,'#35337A'],[.85,'#7C578C'],[1,'#D8939A']],hz:['#FF9FA6',.74],far:[['#B07A9C','#D08E9C'],['#8A6294','#A06C94']],farRim:'#FFD0BC',
 mid:['#80608E','#543E74'],hillC:['#8A6492','#523E74'],hillH:['#6E5084','#422F60'],slope:[['#543C68','#392857'],['#47335E','#2D2049'],['#392A52','#20173A']],rim:'#FFBEC0',front:['#33264F','#1A122F'],
 grass:['#A27EAE','#785C94','#584476'],leaf:['#6A6C9A','#40386C'],leafHi:'#FFCBCE',pine:['#606498','#383668'],
 path:['#FFDCC4','#DEB2B4','#A2829E','#75608E','#604E80'],pathP:['#FFDCC4','#BE94AA','#725C88','#5E4C7C','#50406E'],pathE:'#F0C0C8',stone:['#C8A6C0','#86709E'],
 clR:'#FFC6BE',cl:['#E29AB4','#8E78B8','#625498'],flw:['#FFA6C2','#FFD8A0','#FFF2EE','#D6BEF6','#FFB8A2'],flwC:'#FFF0C8',hero:['#FFE0DC',.36],sh:'#160F36',shA:.5},
dusk:{sky:[[0,'#220C38'],[.5,'#551C54'],[.85,'#A04258'],[1,'#DC7844']],hz:['#FFB066',.6],far:[['#9A4458','#AE5A56'],['#763252','#824058']],farRim:'#FFB882',
 mid:['#6C2E52','#481C44'],hillC:['#783656','#481E46'],hillH:['#58264C','#36143A'],slope:[['#461E44','#301134'],['#3A163A','#260D2C'],['#301030','#1C0822']],rim:'#F5A27A',front:['#2A0F2E','#170720'],
 grass:['#A0587C','#7C406A','#582A54'],leaf:['#6A4672','#38204C'],leafHi:'#FFB690',pine:['#5C3E6C','#301E48'],
 path:['#FFDA9C','#E0A28E','#A4607C','#763E68','#62325A'],pathP:['#FFDA9C','#C28286','#7A4268','#62325A','#542A50'],pathE:'#F0AE94',stone:['#C68A96','#865070'],
 clR:'#FFB070',cl:['#A44C78','#7C3266','#8E3C60'],flw:['#FF9AA2','#FFD57A','#FFF0DE','#E0B2F2','#FFA66C'],flwC:'#FFF0B0',hero:['#FFDCC8',.34],sh:'#190520',shA:.55}};
const CAS={
night:{tw:['#9088DA','#6A60B4','#3B3380'],wl:['#756BC2','#4A4194'],hl:['#7D73CA','#4E4599'],co:['#9A92E2','#544A9E'],rf:['#BE78B2','#8E4A8C','#52265F'],rfL:'#5E2C6C',rim:'#C9D6FF',rfR:'#F3BFE4',go:'#D9A654',goD:'#A87838',br:'#2A2262',win:['#FFF6CE','#FFC062'],fr:'#352B74',door:['#FFF3C2','#FFD07A','#E89A4A'],ban:'#8C3C7C',stair:['#8278C8','#5C52A4'],ivy:'#3C6A92',ivyH:'#7FB0D8'},
day:{tw:['#B4ACF0','#8E86D8','#5C53AE'],wl:['#A098E4','#7068BE'],hl:['#A79FEA','#766DC4'],co:['#C9C2F8','#7E75CA'],rf:['#F092BC','#D9689E','#943C74'],rfL:'#A8487E',rim:'#FFE9B0',rfR:'#FFDCC0',go:'#E8BC62',goD:'#B4843E',br:'#463C94',win:['#3E66A8','#22407C'],fr:'#4C4298',door:['#E9BE7E','#C98E50','#9A6236'],ban:'#C9558E',stair:['#B4ADE8','#8279C8'],ivy:'#2F8C88',ivyH:'#93E0C6'},
dawn:{tw:['#B496CC','#765EA4','#42336E'],wl:['#8C74B4','#544284'],hl:['#927ABA','#58468A'],co:['#C6A8D4','#665498'],rf:['#E494AC','#A45684','#5E2E5E'],rfL:'#6A3664',rim:'#FFC9B0',rfR:'#FFD4C6',go:'#DDAA74',goD:'#A67850',br:'#322866',win:['#FFF4D0','#FFC670'],wu:['#544A8C','#2C265A'],gl:'#F0BCC8',fr:'#3A2F6E',door:['#D8A078','#A67048','#744634'],ban:'#A04C80',stair:['#9886C4','#6254A0'],ivy:'#486A8C',ivyH:'#D0C0DC'},
dusk:{tw:['#D88C94','#824896','#452254'],wl:['#94548E','#582E6C'],hl:['#9C5C94','#5E3272'],co:['#DC9CA2','#6C3C7C'],rf:['#F6947E','#C24E78','#6A1E46'],rfL:'#7C2650',rim:'#FF9E68',rfR:'#FFC692',go:'#E8AC5C',goD:'#A8683A',br:'#36184A',win:['#FFF4CC','#FFC062'],wu:['#6A345E','#381A44'],gl:'#FF9E68',fr:'#46204E',door:['#FFF3C2','#FFD07A','#E89A4A'],ban:'#A8305E',stair:['#A8688E','#6A3A70'],ivy:'#5A4470',ivyH:'#E8A492'}};

/* ================= 3. 城堡（640×440 的座標；大小、位置跟原本一樣） ================= */
// 早上光從左邊來（跟白天、晚上一樣），黃昏光從右邊來：亮邊、塔的亮面都換到右邊。still：不動的時候（流暢模式、減少動態）黃昏的窗戶直接亮著
function castle(I,ph,lite,still){const c=CAS[ph],N=ph==='night',DU=ph==='dusk',O=N||DU,T4=pk(ph),sd=DU?-1:1;let o='',glow='';const r=rng(5),wins=[],H3=(a,m)=>DU?I.H([0,a[2]],[1-m,a[1]],[1,a[0]]):I.H([0,a[0]],[m,a[1]],[1,a[2]]);
 const on=x=>N||(ph==='dawn'&&(x===150||x===200))||(DU&&!!still);   // 早上只有左邊三扇有人起床了
 const brick=(x,y,w,h,k,no)=>{let d='';for(let i=0;i<k;i++){const bx=x+3+r()*(w-14),by=y+4+Math.floor(r()*(h-8)/7)*7;if(no&&bx>no[0]-9&&bx<no[2]&&by>no[1]&&by<no[3])continue;d+=`M${n(bx)} ${n(by)}h${n(5+r()*5)}`}return L(d,c.br,1.6,T4(.34,.22,.3,.34))};
 const edge=d=>L(d,c.rim,2,T4(.75,.9,.85,.95));
 const win=(x,y,w,h)=>{const d=`M${n(x-w/2)} ${n(y+h)}V${n(y+w/2)}A${n(w/2)} ${n(w/2)} 0 0 1 ${n(x+w/2)} ${n(y+w/2)}V${n(y+h)}Z`,q=on(x),g=q?c.win:c.wu||c.win;
  if(q)glow+=E(x,y+h*.55,w*2.1,h*1.7,I.W('#FFD486',T4(.62,0,.6,.62)));else if(DU)wins.push([x,y,w,h]);
  return P(d,I.V([0,g[0]],[1,g[1]]),` stroke="${c.fr}" stroke-width="2"`)+L(`M${n(x)} ${n(y+1)}V${n(y+h-1)}`,q?'#C98A3C':c.fr,1.1,.75)+(q?'':P(`M${n(x-w*.34*sd)} ${n(y+h*.7)}V${n(y+w*.5)}L${n(x-w*.06*sd)} ${n(y+w*.24)}V${n(y+h*.42)}Z`,c.gl||'#BFE2FF',op(.62)))+R(x-w/2-2,y+h,w+4,2.6,c.co[0],1.2)};
 const tower=(x,b,w,h,cp,wins,rb=b)=>{const l=x-w/2,T=b-h,rw=w/2+9,ty=T-cp;let t='';
  t+=R(l,T,w,h,H3(c.tw,.3))+brick(l,T+12,w,h-14,Math.round(h/9))+edge(`M${n(DU?l+w-1.1:l+1.1)} ${n(T+9)}V${n(rb)}`);
  // 塔頂的一圈小石頭
  let k='';const m=Math.round(w/8);for(let i=0;i<m;i++)k+=`M${n(l-1+(w+2)*(i+.5)/m-1.8)} ${n(T+4)}h3.6v5h-3.6Z`;t+=P(k,c.tw[2],op(.75))+R(l-4,T-4,w+8,9.6,DU?I.H([0,c.co[1]],[1,c.co[0]]):I.H([0,c.co[0]],[1,c.co[1]]),2.6);
  // 尖尖的屋頂：受光的那一邊亮
  const dR=`M${n(x-rw)} ${n(T-2)}Q${n(x-rw*.52)} ${n(T-cp*.36)} ${n(x)} ${n(ty)}Q${n(x+rw*.52)} ${n(T-cp*.36)} ${n(x+rw)} ${n(T-2)}Q${n(x)} ${n(T+5)} ${n(x-rw)} ${n(T-2)}Z`;t+=P(dR,H3(c.rf,.42));
  let q='';[.16,.33,.5,.67].forEach(v=>{const yy=T-cp*v,hw=rw*(1-v)*(.93-.3*Math.sin(v*Math.PI));q+=`M${n(x-hw)} ${n(yy)}Q${n(x)} ${n(yy+4.4*(1-v))} ${n(x+hw)} ${n(yy)}`});t+=L(q,c.rfL,1.5,.55);
  t+=L(DU?`M${n(x+rw-2.6)} ${n(T-3)}Q${n(x+rw*.5)} ${n(T-cp*.37)} ${n(x+.8)} ${n(ty+3)}`:`M${n(x-rw+2.6)} ${n(T-3)}Q${n(x-rw*.5)} ${n(T-cp*.37)} ${n(x-.8)} ${n(ty+3)}`,c.rfR,2.4,T4(.62,.85,.8,.9));
  t+=L(`M${n(x-rw)} ${n(T-2)}Q${n(x)} ${n(T+5)} ${n(x+rw)} ${n(T-2)}`,c.go,2.4)+L(`M${n(x)} ${n(ty)}V${n(ty-17)}`,c.go,1.7)+C(x,ty,2.8,c.go);
  wins.forEach(v=>t+=win(x,T+v,Math.min(12.5,w*.3),16));return t};
 // 牆頭一格一格的（被塔和主殿擋住的不畫）
 const mer=(q,y,st,h)=>{let d='',e='';q.forEach(([x0,k])=>{for(let i=0;i<k;i++){const x=x0+i*st;d+=`M${n(x)} ${n(y+1)}v${n(-h+1)}q0 -1.4 1.4 -1.4h${n(st*.6-2.8)}q1.4 0 1.4 1.4v${n(h-1)}Z`;e+=`M${n(DU?x+st*.6-.9:x+.9)} ${n(y-1)}v${n(-h+2.6)}`}});return P(d,I.Y(y-h,y,[0,c.co[0]],[1,c.wl[0]]))+edge(e)};
 o+=tower(118,346,36,118,62,[24],254)+tower(522,346,36,118,62,[24]);
 // 城牆
 o+=mer([[140,3],[226,1],[400,1],[468,3]],254,14,12)+R(118,252,404,98,I.Y(252,350,[0,c.wl[0]],[1,c.wl[1]]))+brick(124,258,54,84,11)+brick(224,258,22,84,4)+brick(394,258,22,84,4)+brick(464,258,54,84,11)+edge((DU?'M520.8 254V348':'M119.2 254V348')+'M119 253.400H176M224 253.400H244M396 253.400H416M464 253.400H521');
 [150,490].forEach(x=>{o+=win(x,286,12,18)});
 o+=tower(200,336,48,176,88,[24,72])+tower(440,336,48,176,88,[24,72]);
 // 主塔、主殿
 o+=tower(320,206,62,98,112,[26],186);
 o+=mer([[247,10]],198,15,11)+R(244,196,152,146,I.Y(196,342,[0,c.hl[0]],[1,c.hl[1]]))+brick(248,204,146,130,30,[282,212,358,342])+edge((DU?'M394.800 198V338':'M245.200 198V338')+'M245 197.400H396');
 // 圓窗
 const rq=N||(DU&&!!still);if(rq)glow+=C(320,232,34,I.W('#FFD486',.6));else if(DU)wins.push([320,232,0,0]);o+=C(320,232,16.4,c.go)+C(320,232,13.4,rq?I.R('#FFF6CE','#FFBE60'):I.R(T4('','#5C86C4','#8878B6','#A05C78'),T4('','#24427E','#3C3274','#4C2250')));{let d='';for(let i=0;i<4;i++){const a=i*Math.PI/4;d+=`M${n(320+13*Math.cos(a))} ${n(232+13*Math.sin(a))}L${n(320-13*Math.cos(a))} ${n(232-13*Math.sin(a))}`}o+=L(d,c.goD,1.3,.8)+C(320,232,3.4,c.go)}
 // 布條
 [266,374].forEach(x=>{o+=P(`M${x-9.5} 214H${x+9.5}V253L${x} 245L${x-9.5} 253Z`,I.H([0,mix(c.ban,'#FFFFFF',.2)],[1,c.ban]))+L(`M${x-11} 214H${x+11}`,c.go,2.8)+P(s5(x,229,5),'#FFE7A3',T4(op(.85),'',op(.88),op(.9)))});
 // 大門：晚上、黃昏門開著，裡面的光照出來；早上、白天是木門
 o+=P('M286 342V298A34 34 0 0 1 354 298V342Z',c.co[1])+L('M288.500 342V298A31.500 31.500 0 0 1 351.500 298V342',c.co[0],3.4);
 o+=P('M294 342V298A26 26 0 0 1 346 298V342Z',O?I.RU(320,322,44,[0,'#FFFBE4'],[.45,c.door[1]],[1,c.door[2]]):I.V([0,c.door[0]],[.6,c.door[1]],[1,c.door[2]]),` stroke="${c.go}" stroke-width="3"`);
 o+=O?P('M294 342V298A26 26 0 0 1 300 281.400L306 290V342ZM346 342V298A26 26 0 0 0 340 281.400L334 290V342Z','#A8683A',op(.8))+L('M306 290V342M334 290V342','#7E4A2A',1.3,.7):L('M320 273V342M307 276V342M333 276V342',c.goD,1.4,.6)+C(315,314,2,'#FFE9A8')+C(325,314,2,'#FFE9A8');
 o+=P(s5r(320,262,8),'#FFE7A3',T4('',op(.95),op(.92),''));
 // 門邊兩盞小燈
 [279,361].forEach(x=>{if(O)glow+=C(x,300,20,I.W('#FFDB94',.8));o+=R(x-1.3,292,2.6,6,c.goD)+P(`M${x-4} 298H${x+4}L${x+3} 307H${x-3}Z`,T4('#FFF0B8','#E4EEFA','#FFE6D2','#FFF0B8'),` stroke="${c.goD}" stroke-width="1.2"`)});
 // 牆腳一排大石頭
 {let a='',b='';for(let x=120;x<520;x+=14){if(x>262&&x<366)continue;const h=r()<.5?5.500:7.500;(r()<.5?a+=`M${n(x)} 349v${-h}q0 -2.400 2.400 -2.400h7.600q2.400 0 2.400 2.400v${h}Z`:b+=`M${n(x)} 349v${-h}q0 -2.400 2.400 -2.400h7.600q2.400 0 2.400 2.400v${h}Z`)}o+=P(a,c.co[1],op(.8))+P(b,c.wl[1],op(.9))}
 // 牆角爬上去的玫瑰：下面寬、上面窄
 {let a='',b='',f='';[[128,348,16,62],[178,348,12,44],[256,342,12,50],[384,342,12,44],[462,348,12,46],[512,348,16,66]].forEach(q=>{const m=lite?10:20;for(let i=0;i<m;i++){const t=Math.pow(r(),1.400),x=q[0]+(r()-.5)*2*q[2]*(1-t*.75),y=q[1]-t*q[3],z=4.600-t*1.500;a+=cD(x,y,z);if(i%2)b+=cD(x-z*.3,y-z*.35,z*.42);if(i%4===1)f+=cD(x+1,y,1.700)}});o+=P(a,c.ivy)+P(b,c.ivyH,op(T4(.42,.55,.4,.5)))+P(f,T4('#E59AD0','#FF9CC4','#F6A6C0','#FF9E96'))}
 // 台階
 o+=P('M286 340H354L360 347H280Z',c.stair[0])+P('M280 347H360L366 355H274Z',c.stair[1])+L('M286 340.600H354M280 347.600H360',c.co[0],1.2,.7);
 return {back:o,glow,wins,poles:[[118,346-118-62-17,2],[522,346-118-62-17,2],[200,336-176-88-17,1],[440,336-176-88-17,1],[320,206-98-112-17,1]]}}

/* ================= 4. 整張場景 =================
 * scene(o) 其他畫面也能用（第 75 章合照、新玩家選主角）：o.W o.H 大小、o.ph 時段、o.lite、o.art 城堡和站的地方、o.pr 主角、o.zones 不能放東西的地方
 *  o.nomush 不畫蘑菇；o.bake 旗子、雲、閃星都直接畫進圖裡（只要一張不會動的圖時用）；o.live 只有首頁用：黃昏的窗戶另外放，一扇一扇亮（沒有設就直接亮著）
 *  o.at={s,cx,base,fy,u} 直接指定城堡的大小、左右、腳下、站的地方；o.way 小路、o.sun 月亮和星星、o.cl 雲、o.feet 腳下的影子（新玩家的兩個畫面用） */
// 從畫面上的 .art 算出城堡的位置（大小跟原本一樣；直放的時候往左一點，大門和小路才不會被主角擋住），地平線、站的地方也從這裡來
function geo(o){if(o.at){const {s,cx,base,fy,u}=o.at;return {s,cx,by:base+94*s,land:o.W>o.H,u,X:v=>cx+(v-320)*s,Y:v=>base+(v-346)*s,fy,hz:base}}
 const {W,H,art:a}=o,land=W>H,bw=a[2],bh=a[3]*.88,s=a[2]/Math.max(1,a[3])<1.15?Math.max(bw/640,bh/440):Math.min(bw/640,bh/440),cx=a[0]+a[2]/2-(land?a[2]*.05:W*(W>600?.045:.08)),by=a[1]+a[3]*1.02;
 return {s,cx,by,land,u:s*1.25,X:v=>cx+(v-320)*s,Y:v=>by-(440-v)*s,fy:a[1]+a[3],hz:by-(440-346)*s}}

// 黃昏一扇一扇亮起來的窗戶（跟城堡上的窗戶同一個位置、同一個樣子，外面加一圈光）
function litWin(q,g){const [x,y,w,h]=q,c=CAS.dusk,I=Ink(),rd=!w,cx=x,cy=rd?y:y+h*.55,rx=rd?34:w*2.1,ry=rd?34:h*1.700;let d;
 if(rd){d='';for(let i=0;i<4;i++){const a=i*Math.PI/4;d+=`M${n(x+13*Math.cos(a))} ${n(y+13*Math.sin(a))}L${n(x-13*Math.cos(a))} ${n(y-13*Math.sin(a))}`}d=C(x,y,13.4,I.R('#FFF6CE','#FFBE60'))+L(d,c.goD,1.3,.8)+C(x,y,3.4,c.go)}
 else d=P(`M${n(x-w/2)} ${n(y+h)}V${n(y+w/2)}A${n(w/2)} ${n(w/2)} 0 0 1 ${n(x+w/2)} ${n(y+w/2)}V${n(y+h)}Z`,I.V([0,c.win[0]],[1,c.win[1]]),` stroke="${c.fr}" stroke-width="2"`)+L(`M${n(x)} ${n(y+1)}V${n(y+h-1)}`,'#C98A3C',1.1,.75);
 d+=E(cx,cy,rx,ry,I.W('#FFD486',.62));return {x:g.X(cx-rx),y:g.Y(cy-ry),w:2*rx*g.s,h:2*ry*g.s,k:x+y*.35,svg:`<svg viewBox="${n(cx-rx)} ${n(cy-ry)} ${n(2*rx)} ${n(2*ry)}">${I.def()}${d}</svg>`}}

function scene(o){const {W,H,ph,lite}=o,N=ph==='night',DY=ph==='day',MO=ph==='dawn',DU=ph==='dusk',O=N||DU,T4=pk(ph),still=lite||!o.live,p=PAL[ph],I=Ink(),g=geo(o),{s,cx,X,Y,fy,hz,u,land}=g;let b='';const live={tw:[],fly:[],flag:[],cloud:[],shoot:null,mote:[],glow:null,wins:[]};
 const pr=o.pr||(o.at?[-9999,0,1,1]:[cx-60*u,o.art[1],200*u,o.art[3]]),pcx=pr[0]+pr[2]/2,Z=(o.zones||[]).map(q=>[q[0]-10*u,q[1]-8*u,q[0]+q[2]+10*u,q[1]+q[3]+8*u]);
 const inZ=(x,y,m=0)=>Z.some(q=>x>q[0]-m&&x<q[2]+m&&y>q[1]-m&&y<q[3]+m);
 // 城堡的輪廓（星星不要貼在城堡上）
 const TW=[[118,36,118,346,62],[522,36,118,346,62],[200,48,176,336,88],[440,48,176,336,88],[320,62,98,206,112]].map(q=>[X(q[0]-q[1]/2-12),Y(q[3]-q[2]-q[4]-24),X(q[0]+q[1]/2+12),Y(350)]).concat([[X(116),Y(240),X(524),Y(350)],[X(240),Y(184),X(400),Y(350)]]);
 const inC=(x,y)=>TW.some(q=>x>q[0]&&x<q[2]&&y>q[1]&&y<q[3]);
 const inP=(x,y)=>x>pr[0]+pr[2]*.1&&x<pr[0]+pr[2]*.96&&y>pr[1]-4*u&&y<pr[1]+pr[3];
 const CL=land?(H<500?[[.075,.52,.15,.85,0],[.475,.24,.12,.9,1],[.945,.66,.11,.8,2]]:[[.062,.475,.145,.85,0],[.635,.215,.165,.92,1],[.957,.75,.105,.8,2],[.42,.13,.085,.6,2]]):[[.86,.47,.33,.9,0],[.1,.64,.25,.8,1],[.56,.15,.17,.55,2]];
 // 早上雲少一點、低一點；黃昏是一條一條長長的雲（[左右, 上下, 寬, 濃淡, 樣子]）
 if(MO)CL.splice(0,9,...(land?(H<500?[[.475,.22,.1,.85,2],[.945,.6,.1,.75,0]]:[[.45,.155,.1,.8,2],[.655,.175,.13,.88,1],[.955,.66,.12,.8,0]]):[[.86,.4,.29,.86,1],[.6,.14,.16,.6,2]]));
 if(DU)CL.splice(0,9,...(land?(H<500?[[.1,.42,.24,.95,0],[.47,.2,.24,.95,1],[.95,.64,.2,.9,2]]:[[.1,.235,.3,.95,0],[.665,.185,.31,.95,1],[.04,.53,.2,.9,2],[.965,.57,.2,.9,0]]):[[.1,.33,.5,.95,0],[.9,.3,.46,.95,1],[.93,.53,.36,.92,2]]));
 if(o.cl)CL.splice(0,9,...o.cl.map(q=>DU?[q[0],q[1],q[2]*1.700,1,q[4]]:q));
 const inL=(x,y)=>DU?CL.some(q=>Math.abs(x-q[0]*W)<q[2]*W*.53&&Math.abs(y+q[2]*W*.02-q[1]*hz)<q[2]*W*.115):CL.some(q=>Math.abs(x-q[0]*W)<q[2]*W*.56&&y>q[1]*hz-q[2]*W*.42&&y<q[1]*hz+q[2]*W*.12);
 /* ---- 天空 ---- */
 b+=R(0,0,W,H,I.Y(0,hz,...(!land&&(MO||DU)?p.sky.map((q,i)=>[[0,.36,.7,.96][i],q[1]]):p.sky)));
 // 月亮／金色大星星的位置：左上，城堡的上面，不碰到塔尖、按鈕、寶石袋
 const sk=.75+Math.min(W,H)/820*.35,low=land&&H<500;let mr=land?Math.max(23,Math.min(50,H*.058)):Math.max(24,Math.min(50,W*.076)),mx=low?(o.pz?o.pz[0]+o.pz[2]:W*.16)+mr*1.850:land?Math.max(mr*2.2,X(268)):Math.max(mr*1.75,W*.15),my=low?mr*1.750:land?Math.max(mr*1.5,H*.14):Math.max(o.top||0,H*.045)+mr*1.62;
 if(o.sun&&!DU)[mx,my,mr]=o.sun;
 if(MO&&!land&&!o.at)CL[0][1]=Math.max(CL[0][1],((o.top||0)+8*u+CL[0][2]*W*.41)/hz);
 if(!land&&!MO&&!DU&&!o.at)CL[1][1]=Math.max(CL[1][1],(my+mr*1.500+CL[1][2]*W*.42)/hz);
 // 遠山的高低（黃昏的大星星要剛好半顆躲在山後面，所以先算）
 const F1=land?[[-.03,46],[.05,96],[.115,62],[.19,104],[.28,60],[.36,82],[.46,52],[.555,102],[.63,70],[.715,132],[.79,84],[.865,118],[.93,86],[1.03,128]]:[[-.05,84],[.07,132],[.2,82],[.33,108],[.5,70],[.66,112],[.8,84],[.93,140],[1.06,90]];if(DU&&!land)F1.splice(6,3,[.8,70],[.93,98],[1.06,84]);
 if(DU){mr=(low?42:land?34:36)*u;const f=(land?[.952,.487,.5,.46]:[.94,.955,.9]).find(q=>{const x=q*W,y=hz-yAt(F1,q)*u;return !Z.some(z=>x+mr*1.150>z[0]+8*u&&x-mr*1.150<z[2]-8*u&&y+mr>z[1]&&y-mr*1.500<z[3])&&!(x>pr[0]+pr[2]*.1&&x<pr[0]+pr[2]*.93)})||(land?.952:.94);mx=f*W;my=hz+14*u-yAt(F1,f)*u-mr*(low?.3:.1);if(o.at&&(o.nosun||mx+mr>X(100)&&mx-mr<X(540)))my=-9999}
 /* ---- 銀河（晚上）、光束（白天） ---- */
 const bA=[-.04*W,hz*(land?.68:.74)],bB=[1.04*W,hz*(land?-.02:.02)],bl=Math.hypot(bB[0]-bA[0],bB[1]-bA[1]),ba=Math.atan2(bB[1]-bA[1],bB[0]-bA[0]),bw=(land?hz*.135:hz*.15);
 const onB=(t,d)=>[bA[0]+(bB[0]-bA[0])*t-Math.sin(ba)*d,bA[1]+(bB[1]-bA[1])*t+Math.cos(ba)*d];
 if(MO||DU){const lx=(MO?.02:.98)*W;b+=R(0,0,W,hz+60*u,MO?I.X(0,W,[.42,'#231E5C',0],[1,'#231E5C',land?.42:.2]):I.X(0,W,[0,'#2C0C40',.46],[.5,'#2C0C40',0]))+E(lx,hz+12*u,W*(land?.66:1.050),hz*(MO?land?.56:.72:land?.42:.46),I.W(p.hz[0],p.hz[1]))+E(lx,hz+12*u,W*(land?.4:.7),hz*(MO?.4:.25),I.W(MO?'#FFDCC4':'#FFD690',MO?.78:.66));
  // 早上：太陽還沒出來，光從左邊山後面一道一道透上來
  if(MO){const y0=hz+26*u,Lm=land?W*.5:hz*1.020;let q='';[[-80,6,.8],[-62,6.500,1],[-44,6.500,1],[-27,5.500,.8]].forEach(v=>{const A0=v[0]*Math.PI/180;[1,.76,.52,.28].forEach(z=>{const h=v[1]*z*Math.PI/180;q+=`<path d="M${n(lx)} ${n(y0)}L${n(lx+Lm*Math.cos(A0-h))} ${n(y0+Lm*Math.sin(A0-h))}L${n(lx+Lm*Math.cos(A0+h))} ${n(y0+Lm*Math.sin(A0+h))}Z"${op(v[2])}/>`})});b+=`<g fill="${I.RU(lx,y0,Lm,[0,'#FFDCC8',.13],[.4,'#FFD0C4',.075],[1,'#FFD0C4',0])}">${q}</g>`}}
 else b+=E(X(320),hz+6*u,W*(land?.62:.95),hz*.44,I.W(p.hz[0],p.hz[1]));
 if(N){const r=rng(8);let m='';
  [[.02,0,.17,1.250,'#7E8CFF',.2],[.14,.1,.16,1.150,'#A48CFF',.24],[.27,-.12,.16,1.200,'#7FA6FF',.2],[.39,.06,.15,1.050,'#C08CFF',.24],[.5,-.06,.16,1.250,'#8F9BFF',.26],[.62,.1,.15,1.100,'#C693F2',.26],[.73,-.08,.16,1.250,'#86A2FF',.24],[.85,.08,.16,1.200,'#B58CFF',.26],[.97,-.04,.17,1.250,'#8CA0FF',.22]].forEach(q=>{const c=onB(q[0],q[1]*bw);m+=E(c[0],c[1],bl*q[2],bw*q[3],I.W(q[4],q[5]),` transform="rotate(${n(ba*180/Math.PI)} ${n(c[0])} ${n(c[1])})"`)});
  // 中間亮亮的一條、暗暗的星塵
  [[.2,-.05,.2,.34,'#D9D6FF',.2],[.44,.02,.2,.36,'#E6D4FF',.24],[.68,-.02,.2,.36,'#DCE2FF',.24],[.9,.02,.16,.34,'#E9D8FF',.2]].forEach(q=>{const c=onB(q[0],q[1]*bw);m+=E(c[0],c[1],bl*q[2],bw*q[3],I.W(q[4],q[5]),` transform="rotate(${n(ba*180/Math.PI-2)} ${n(c[0])} ${n(c[1])})"`)});
  [[.3,.2,.1,.2],[.55,.24,.12,.2],[.79,.18,.1,.18]].forEach(q=>{const c=onB(q[0],q[1]*bw);m+=E(c[0],c[1],bl*q[2],bw*q[3],I.S('#17154E',.34),` transform="rotate(${n(ba*180/Math.PI+3)} ${n(c[0])} ${n(c[1])})"`)});b+=m}
 /* ---- 星星：大多聚在銀河上，字、按鈕、主角、城堡、月亮的地方不放 ---- */
 {const r=rng(T4(21,23,27,29)),A={},cs=['#FFFFFF','#FFF1C4','#CFDCFF'],N0=Math.round(W*H/5200*T4(.56,.3,.34,.34)*(lite?.7:1));let k=0,t=0;const mz=mr*T4(1.900,2.300,1.700,2);
  while(k<N0&&t++<N0*14){let x,y;if(N&&r()<.7){const q=onB(r(),(r()+r()+r()-1.5)*bw*1.250);x=q[0];y=q[1]}else{x=r()*W;y=Math.pow(r(),MO||DU?1.450:1.300)*hz*(MO||DU?.8:.9)}
   if(x<2||x>W-2||y<2||y>hz-24*u||inZ(x,y)||inC(x,y)||inP(x,y)||inL(x,y)||Math.hypot(x-mx,y-my)<mz)continue;const q=r(),sz=(q<.62?.55+q*.5:q<.92?1+r()*.5:1.600+r()*.5)*sk,key=cs[k%3]+(q<.62?.55:q<.92?.8:1);A[key]=(A[key]||'')+cD(x,y,sz);k++}
  for(const q in A)b+=P(A[q],q.slice(0,7),op(+q.slice(7)*T4(1,.8,.95,.95)));
  if(N&&!lite){let d='';for(let i=0,k=0;i<400&&k<54;i++){const q=onB(r(),(r()+r()+r()+r()-2)*bw*.75),x=q[0],y=q[1];if(x<2||x>W-2||y<2||y>hz-24*u||inZ(x,y)||inC(x,y)||inP(x,y)||inL(x,y)||Math.hypot(x-mx,y-my)<mz)continue;d+=cD(x,y,.42*sk);k++}b+=P(d,'#E4E2FF',op(.42))}
  // 大一點的星星：有光暈的四角星，幾顆會閃（會閃的另外放，這裡不畫）
  const BG=N?[[.08,-.9],[.2,.75],[.33,-1.1],[.46,1.1],[.58,-.85],[.7,.95],[.82,-1],[.93,.8],[.13,1.900],[.52,2],[.88,2],[.3,2.300],[.64,-1.700],[.97,2.700]]:DY?[[.36,-.6],[.62,-.9],[.84,.4],[.95,-1],[.74,1.400],[.93,2]]:MO?(land?[[.045,.33],[.32,.11],[.385,.36],[.548,.45],[.82,.1],[.955,.32],[.56,.1]]:[[.44,.1],[.32,.33],[.93,.2],[.06,.45]]):(land?[[.05,.09],[.215,.1],[.33,.27],[.42,.13],[.548,.3],[.86,.1],[.955,.29],[.02,.36]]:[[.13,.17],[.33,.18],[.5,.05],[.93,.18],[.06,.44],[.3,.42]]);let i=0;
  for(const q of BG){const c=MO||DU?[q[0]*W,q[1]*hz]:onB(q[0],q[1]*bw),x=c[0],y=c[1],z=(i%3===0?7.500:i%3===1?5.500:4.400)*sk;i++;if(x<8||x>W-8||y<8||y>hz-40*u||inZ(x,y,z)||inC(x,y)||inP(x,y)||inL(x,y)||Math.hypot(x-mx,y-my)<mz*1.200)continue;live.tw.push([x,y,z,i])}}
 /* ---- 月亮／金色大星星／晨星／下山的大星星 ---- */
 if(N)b+=C(mx,my,mr*5.200,I.W('#C9D4FF',.36))+C(mx,my,mr*2.300,I.W('#FFF2C4',.6))+C(mx,my,mr,'#6A6CBC',op(.38))+`<g transform="translate(${n(mx)} ${n(my)}) rotate(-24) scale(${n(mr)})">`+P('M.61 -.792A1 1 0 1 0 .61 .792A.8 .8 0 0 1 .61 -.792Z',I.V([0,'#FFFDEB'],[.55,'#FFE79E'],[1,'#FFC95E']))+`<circle cx="-.66" cy="-.12" r=".13" fill="#EDB850" opacity=".5"/><circle cx="-.4" cy=".5" r=".1" fill="#EDB850" opacity=".45"/><circle cx="-.42" cy="-.56" r=".075" fill="#EDB850" opacity=".4"/><path d="M-.86 -.2Q-.8 -.56 -.5 -.76" stroke="#FFFFFF" stroke-width=".07" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
 else if(MO){const S=mr*.98,ray=(l,w)=>`M${n(mx)} ${n(my-l)}Q${n(mx+w)} ${n(my)} ${n(mx)} ${n(my+l)}Q${n(mx-w)} ${n(my)} ${n(mx)} ${n(my-l)}ZM${n(mx-l*.86)} ${n(my)}Q${n(mx)} ${n(my-w)} ${n(mx+l*.86)} ${n(my)}Q${n(mx)} ${n(my+w)} ${n(mx-l*.86)} ${n(my)}Z`;
  b+=C(mx,my,mr*5.400,I.W('#FFD0CC',.36))+C(mx,my,mr*2.300,I.W('#FFEFE4',.66))+P(ray(S*1.620,S*.1),'#FFF4EC',op(.75))+P(spD(mx,my,S,.09),I.RU(mx,my,S,[0,'#FFFFFF'],[.4,'#FFFBF6'],[1,'#FFE0CC']))+C(mx,my,S*.62,I.W('#FFFFFF',.95))+[[1.180,-.7,.21],[-1.060,.78,.17],[.95,.9,.13]].map(q=>P(spD(mx+q[0]*S,my+q[1]*S,S*q[2],.12),'#FFFFFF',op(.9))).join('')}
 else if(DU){const S=mr;b+=C(mx,my,S*6,I.W('#FFA04E',.5))+C(mx,my,S*2.700,I.W('#FFE08E',.75))+P(s5r(mx,my,S*1.090,.57,.12,.28),'#F08A2E',op(.6))+P(s5r(mx,my,S,.57,.12,.28),I.XY(mx+S*.3,my-S,mx-S*.3,my+S*.7,[0,'#FFF2B0'],[.5,'#FFD25A'],[1,'#FF9A38']))+P(s5r(mx,my,S*.6,.6,.12,.28),I.W('#FFFBE8',.95))}
 else{const a0=Math.atan2(hz-my,X(300)-mx)*180/Math.PI,Lm=Math.hypot(W,hz)*.78;let q='';
  [[-37,11,.75],[-14,11,1],[9,12,1],[33,11,.85],[-60,9,.45]].forEach(v=>{const A0=(a0+v[0]*(land?1:.8))*Math.PI/180;[1,.84,.68,.52,.36,.2].forEach(z=>{const h=v[1]*z*Math.PI/180;q+=`<path d="M${n(mx)} ${n(my)}L${n(mx+Lm*Math.cos(A0-h))} ${n(my+Lm*Math.sin(A0-h))}L${n(mx+Lm*Math.cos(A0+h))} ${n(my+Lm*Math.sin(A0+h))}Z"${op(v[2])}/>`})});
  b+=`<g fill="${I.RU(mx,my,Lm,[0,'#FFE9A8',.085],[.3,'#FFE6A6',.06],[.7,'#FFF0C8',.028],[1,'#FFF4D8',0])}">${q}</g>`+C(mx,my,mr*6,I.W('#FFE08C',.5))+C(mx,my,mr*2.700,I.W('#FFF3C0',.75));
  const S=mr*1.420;b+=P(s5r(mx,my,S*1.08,.56,-.1),'#F0A92E',op(.55))+P(s5r(mx,my,S,.56,-.1),I.XY(mx-S*.5,my-S*.8,mx+S*.5,my+S*.8,[0,'#FFF3B4'],[.5,'#FFD95C'],[1,'#FFB636']))+P(s5r(mx-S*.03,my-S*.04,S*.6,.58,-.1),I.W('#FFFFFF',.95))+`<path d="M${n(mx-S*.47)} ${n(my-S*.2)}Q${n(mx-S*.2)} ${n(my-S*.26)} ${n(mx-S*.12)} ${n(my-S*.56)}" stroke="#FFFFFF" stroke-width="${n(S*.075)}" fill="none" stroke-linecap="round" opacity=".85"/>`}
 /* ---- 雲：上面受光亮亮的，下面慢慢淡掉 ---- */
 const cloud=(I,x,y,w,a=1,k=0)=>{const SH=[[[-.36,-.02,.13],[-.2,-.13,.17],[.02,-.2,.21],[.22,-.11,.16],[.38,-.01,.12],[.08,-.02,.2],[-.12,.0,.17]],[[-.38,-.01,.11],[-.24,-.1,.14],[-.05,-.15,.16],[.12,-.21,.18],[.29,-.1,.15],[.41,0,.1],[.05,0,.18],[-.15,.02,.14]],[[-.33,0,.12],[-.15,-.12,.18],[.08,-.09,.15],[.25,-.04,.13],[.38,.01,.09],[0,.02,.16]]][k%3];
  const dn=(dx,dy,z=1)=>SH.map(q=>cD(x+q[0]*w+dx,y+q[1]*w+dy,q[2]*w*z)).join('')+`M${n(x-.4*w+dx)} ${n(y+.02*w+dy)}V${n(y+.14*w+dy)}H${n(x+.41*w+dx)}V${n(y+.02*w+dy)}L${n(x+.2*w+dx)} ${n(y-.1*w+dy)}H${n(x-.2*w+dx)}Z`,t=y-.42*w,m=y+.13*w;
  let o2=P(dn(0,0),I.Y(t,m,[0,p.clR,N?.9:1],[.42,p.clR,N?.7:.96],[.7,p.cl[0],N?.4:.7],[.95,p.cl[0],0]))+P(MO?dn(w*.015,w*.026,.966):dn(w*.012,w*.03,.965),I.Y(t,m,[0,p.cl[1],.98],[.5,mix(p.cl[1],p.cl[2],.5),N?.84:.86],[.74,p.cl[2],N?.5:.5],[.97,p.cl[2],0]));
  SH.slice(0,4).forEach(q=>{o2+=C(x+(q[0]-q[2]*.22)*w,y+(q[1]-q[2]*.24)*w,q[2]*w*.74,I.W(T4('#A9A6F0','#FFFFFF','#FFB4CC'),T4(.3,.62,.34)))});return `<g${op(a)}>${o2}</g>`};
 // 黃昏的長雲：中間鼓鼓的、兩邊拉得長長細細的，雲底被夕陽照成橘色
 const lens=(x,y,w,t,h)=>`M${n(x-w/2)} ${n(y)}C${n(x-w*.24)} ${n(y+h)} ${n(x+w*.24)} ${n(y+h)} ${n(x+w/2)} ${n(y)}C${n(x+w*.24)} ${n(y-t)} ${n(x-w*.24)} ${n(y-t)} ${n(x-w/2)} ${n(y)}Z`;
 const lcloud=(I,x,y,w,a=1,k=0)=>{const B=[[[-.262,-.006,.022],[-.215,-.022,.034],[-.15,-.04,.046],[-.068,-.056,.057],[.024,-.06,.06],[.108,-.044,.05],[.178,-.026,.039],[.236,-.01,.026]],[[-.3,-.004,.018],[-.258,-.018,.03],[-.196,-.034,.042],[-.118,-.046,.05],[-.042,-.038,.045],[.024,-.022,.034],[.082,-.02,.032],[.14,-.03,.039],[.204,-.022,.034],[.256,-.007,.022]],[[-.222,-.006,.022],[-.17,-.024,.036],[-.098,-.042,.048],[-.012,-.05,.054],[.07,-.036,.045],[.138,-.02,.034],[.194,-.006,.022]]][k%3],S2=[[[.19,.05,.5,.011],[-.27,.042,.36,.009]],[[-.18,.047,.5,.011],[.27,.04,.32,.009]],[[.13,.047,.5,.011]]][k%3],
  d=sag=>lens(x,y,w,w*.052,w*sag)+B.map(q=>cD(x+q[0]*w,y+Math.min(q[1],.006-q[2])*w,q[2]*w)).join(''),big=B.slice().sort((m,q)=>q[2]-m[2]).slice(0,4);
  return `<g${op(a)}>`+E(x+.04*w,y+.045*w,w*.5,w*.095,I.W('#FF9A56',.3))+P(d(.036),I.Y(y-.02*w,y+.028*w,[0,'#E27A5C'],[1,'#FFC480']))+P(d(.012),I.Y(y-.12*w,y+.012*w,[0,p.cl[0],1],[.5,p.cl[1],1],[.8,p.cl[2],.96],[1,'#C05C5C',.5]))+big.map(q=>C(x+(q[0]+q[2]*.3)*w,y+(q[1]+q[2]*.1)*w,q[2]*.92*w,I.W('#FF9C84',.36))).join('')+S2.map(q=>P(lens(x+q[0]*w,y+q[1]*w,q[2]*w,q[3]*w,q[3]*w),I.X(x+(q[0]-q[2]/2)*w,x+(q[0]+q[2]/2)*w,[0,'#F08C60',0],[.35,'#F59A66',.85],[.7,'#FFB878',.9],[1,'#FFC284',0]))).join('')+'</g>'};
 if(DU)CL.forEach(q=>{const x=q[0]*W,y=q[1]*hz,w=q[2]*W;const hit=TW.some(v=>x+w*.54+22>v[0]&&x-w*.54-16<v[2]&&y+w*.1>v[1]&&y-w*.18<v[3]);if(!hit&&live.cloud.length<2&&!lite&&!o.bake)live.cloud.push([x,y,w,lcloud,q[3],q[4],[w*1.120,w*.36,.56]]);else b+=lcloud(I,x,y,w,q[3],q[4])});
 else CL.forEach((q,i)=>{const x=q[0]*W,y=q[1]*hz,w=q[2]*W;const hit=TW.some(v=>x+w*.56+22>v[0]&&x-w*.56-16<v[2]&&y+w*.14>v[1]&&y-w*.42<v[3]);if(!hit&&live.cloud.length<2&&!lite&&!o.bake)live.cloud.push([x,y,w,cloud,q[3],q[4]]);else b+=cloud(I,x,y,w,q[3],q[4])});
 // 黃昏：一小群鳥排成人字形飛回家
 if(DU){const z=Math.max(.75,u),V=[[0,0,1],[-19,-10,.86],[-19,11,.86],[-37,-19,.74],[-38,21,.74]],q=(land?[[.18,.39],[.21,.36],[.16,.44],[.5,.5],[.485,.56]]:[[.2,.46],[.17,.5],[.26,.4],[.93,.66]]).map(v=>[v[0]*W,v[1]*hz]).find(v=>[[4,0],[-46,-24],[-46,26],[10,-10]].every(k=>{const a=v[0]+k[0]*z,c=v[1]+k[1]*z;return a>6&&a<W-6&&!inZ(a,c)&&!inP(a,c)&&!inC(a,c)&&!inL(a,c)&&Math.hypot(a-mx,c-my)>mr*1.500}));
  if(q)b+=L(V.map(v=>{const k=v[2]*z*.92,a=q[0]+v[0]*z,c=q[1]+v[1]*z;return `M${n(a-8*k)} ${n(c-4.500*k)}Q${n(a-4*k)} ${n(c-6*k)} ${n(a)} ${n(c)}Q${n(a+4*k)} ${n(c-6*k)} ${n(a+8.500*k)} ${n(c-4*k)}`}).join(''),'#FFB99A',2.100*z,.85)}
 if(DY||MO){const z=Math.max(.75,u),q=(MO?(land?[[.1,.52],[.085,.56],[.49,.4],[.5,.5]]:[[.9,.62],[.92,.68],[.12,.5],[.3,.2]]):land?[[.485,.36],[.44,.42],[.5,.55]]:[[.86,.235],[.88,.62],[.9,.74],[.3,.2],[.12,.5]]).map(v=>[v[0]*W,v[1]*hz]).find(v=>[[0,0],[-26,14],[24,18],[-24,-8],[24,-8]].every(k=>{const a=v[0]+k[0]*z,c=v[1]+k[1]*z;return !inZ(a,c)&&!inP(a,c)&&!inC(a,c)&&!inL(a,c)&&Math.hypot(a-mx,c-my)>mr*1.700}));
  if(q)b+=L([[0,0,1],[-17,9,.74],[13,13,.66]].map(v=>{const k=v[2]*z,a=q[0]+v[0]*z,c=q[1]+v[1]*z;return `M${n(a-9*k)} ${n(c-3.500*k)}Q${n(a-5*k)} ${n(c-6*k)} ${n(a)} ${n(c)}Q${n(a+4.500*k)} ${n(c-6.500*k)} ${n(a+9.500*k)} ${n(c-4.500*k)}`}).join(''),DY?'#F4FAFF':'#FFEAE4',1.900*z,.92)}
 /* ---- 遠山 ---- */
 const ridge=(q,f,k=7)=>{const a=q.map(v=>[v[0]*W,hz+14*u-v[1]*u]);return `${smo(a,k)}V${n(hz+60*u)}H${n(a[0][0])}Z`};
 const F2=land?[[-.03,44],[.075,40],[.15,64],[.25,34],[.36,54],[.47,30],[.57,58],[.66,38],[.76,74],[.85,46],[.94,78],[1.03,52]]:[[-.05,46],[.12,76],[.27,40],[.45,56],[.63,38],[.82,80],[.95,54],[1.06,70]];
 const d1=ridge(F1),d2=ridge(F2),m1=hz+14*u-Math.max(...F1.map(v=>v[1]))*u;
 b+=P(d1,I.Y(m1,hz+14*u,[0,p.far[0][0]],[1,p.far[0][1]]))+P(d1,I.Y(m1,m1+66*u,[0,p.farRim,T4(.62,.85,.6,.62)],[.5,p.farRim,T4(.2,.32,.2,.22)],[1,p.farRim,0]))+(DY||N?E(W*.5,hz-14*u,W*.8,44*u,I.W(p.hz[0],N?.3:.42)):P(d1,MO?I.X(0,W,[0,'#FFCDB8',.6],[.6,'#FFCDB8',0]):I.X(0,W,[.4,'#FF9C5C',0],[1,'#FFA868',.62]))+E(W*(MO?.2:.8),hz-14*u,W*.85,46*u,I.W(p.hz[0],.5)));
 b+=P(d2,I.Y(hz-66*u,hz+14*u,[0,p.far[1][0]],[1,p.far[1][1]]))+P(d2,I.Y(hz-66*u,hz-26*u,[0,p.farRim,T4(.3,.42,.34,.36)],[1,p.farRim,0]))+(MO?P(d2,I.X(0,W,[0,'#F6B4AC',.42],[.55,'#F6B4AC',0]))+E(W*.3,hz-6*u,W*.62,17*u,I.S('#FFE2DC',.5))+E(W*.84,hz-10*u,W*.36,13*u,I.S('#F2CBD4',.36)):DU?P(d2,I.X(0,W,[.45,'#F08250',0],[1,'#F08250',.46])):'');
 /* ---- 小零件：樹、松樹、小房子（黃昏的光從右邊來，影子在左邊） ---- */
 const sd1=DU?-1:1,FX=d=>DU?`<g transform="scale(-1 1)">${d}</g>`:d;
 const trk=T4('#2A2358','#4A5C86','#4A3C68','#3A1A38'),tree=(x,y,k,sd=0)=>{const c=p.leaf;return G(x,y,k,E(5*sd1,0,17,3.4,I.S(p.sh,.5))+P('M-3 1Q-1.800 -14 -2.800 -24H2.800Q1.800 -14 3 1Z',trk)+P(cD(-9,-25,10.500)+cD(9,-24,10.500)+cD(0,-35,13)+cD(-1,-24,11),I.Y(-48,-13,[0,c[0]],[1,c[1]]))+FX(P(cD(-11,-29,5)+cD(-4,-40,6.500)+cD(6,-29,4),p.leafHi,op(T4(.26,.34,.32,.42))))+(sd%2?P(cD(-6,-24,1.700)+cD(5,-34,1.700)+cD(10,-24,1.700)+cD(-3,-36,1.700),T4('#FFD9A0','#FFB0CC','#FFC4CC','#FFC078')):''))};
 const pine=(x,y,k)=>G(x,y,k,E(4*sd1,0,13,3,I.S(p.sh,.5))+R(-2,-8,4,9,trk)+P('M0 -50Q8 -36 13 -28Q9 -27 7 -28Q12 -19 16 -15Q12 -14 9 -15Q14 -8 18 -5Q0 1 -18 -5Q-14 -8 -9 -15Q-12 -14 -16 -15Q-12 -19 -7 -28Q-9 -27 -13 -28Q-8 -36 0 -50Z',I.Y(-50,0,[0,p.pine[0]],[1,p.pine[1]]))+FX(L('M-1.500 -46Q-8 -35 -11.500 -29.500M-7 -27Q-11 -20 -14 -16.500M-9 -14Q-13 -8.500 -16 -6',p.leafHi,1.800,T4(.5,.6,.6,.75))));
 const HP=T4([['#6E66B4','#4A4190','#8C4478','#5C2C62'],['#5F6CB4','#3E4690','#4B4FA0','#2E3278'],['#7C66AC','#533F8A','#A05468','#6A3458']],[['#F4F0FF','#C6CCEC','#E8769C','#B4507E'],['#EAF6FF','#BAD6EE','#5C9EE0','#3A74BC'],['#FFF3E0','#DCCFC4','#F0A060','#C8743C']],
  [['#C2AAD6','#7C68A8','#CC7E9C','#824470'],['#B0A6DA','#6C64A8','#8C7EC6','#54488E'],['#D8B4C4','#8E78A8','#DC9484','#985868']],[['#C67E8C','#6A3A66','#E87A6A','#8A2C50'],['#B87A92','#603A6C','#A8648E','#54326E'],['#D6967E','#764060','#F09A5C','#9C4440']]);
 const house=(x,y,k,t=0,fl=0)=>{const c=HP[t%3],q=O||(MO&&fl);let h=E(7*sd1,1,29,4.200,I.S(p.sh,.55));if(q)h+=E(0,-10,40,30,I.W('#FFD07A',T4(.42,0,.36,.42)))+E(0,5,27,5.500,I.W('#FFDD9A',T4(.75,0,.5,.7)));
  h+=R(8,-51,6.500,14,mix(c[1],p.sh,.25),1)+R(6.600,-53,9.300,3.400,c[1],1.300);
  h+=P('M-20 0V-25Q-20 -27 -18 -27H18Q20 -27 20 -25V0Z',DU?I.H([0,c[1]],[1,c[0]]):I.H([0,c[0]],[1,c[1]]))+P('M-26 -23.500Q-19 -36 -13.500 -44.500Q-12.500 -46 -10.500 -46H10.500Q12.500 -46 13.500 -44.500Q19 -36 26 -23.500Q0 -28 -26 -23.500Z',DU?I.H([0,c[3]],[1,c[2]]):I.H([0,c[2]],[1,c[3]]))+L('M-20.500 -31.500Q0 -35 20.500 -31.500M-16.500 -38.500Q0 -41.500 16.500 -38.500',c[3],1.300,.6)+FX(L('M-24.500 -24.500Q-18 -36 -12.500 -44.300',T4('#D5C9FF','#FFE9C0','#FFD8CA','#FFC48A'),1.500,T4(.7,.85,.85,.9)));
  h+=P('M-5.500 0V-11Q-5.500 -16.500 0 -16.500Q5.500 -16.500 5.500 -11V0Z',q?'#FFC66C':T4('','#8A6A5A','#7C5C74',''))+(q?'':C(3.200,-6,.9,'#FFE9A8'));
  [-12.500,12.500].forEach(z=>{h+=P(`M${z-4.400} -9V-15.500Q${z-4.400} -20 ${z} -20Q${z+4.400} -20 ${z+4.400} -15.500V-9Z`,q?'#FFE49A':T4('','#5C86BC','#665C98',''),` stroke="${T4(c[1],'#FFFFFF','#F0DCE4',c[1])}" stroke-width="1.300"`)+L(`M${z} -19.500V-9.500M${z-4} -14H${z+4}`,q?'#C88A48':T4('','#FFFFFF','#F0DCE4',''),.9,.85)});
  h+=P(cD(-15,-7.500,1.800)+cD(-12,-7.300,1.800)+cD(10,-7.500,1.800)+cD(13,-7.300,1.800),p.flw[0])+P(cD(-10,-7.500,1.600)+cD(15.500,-7.500,1.600),p.flw[1]);
  if(fl&&!DY)h+=L('M11 -56Q8 -61 12 -65Q16 -70 12 -75',T4('#B9B2F0','','#FFE6E0','#F6BEA8'),2.600,T4(.3,0,.5,.4));return G(x,y,k,h)};
 const bush=(x,y,k,sd=0)=>{const r=rng(sd+40),c=p.leaf;let f='';for(let i=0;i<7;i++){const q=[[-14,-8,10],[-3,-15,13],[11,-10,11]][i%3],a=(i*2.400)+r(),d=q[2]*(.25+r()*.45);f+=cD(q[0]+Math.cos(a)*d,Math.min(-3,q[1]+Math.sin(a)*d*.85),1.900)}return G(x,y,k,E(4*sd1,0,29,4.200,I.S(p.sh,.6))+P(cD(-15,-8,10.500)+cD(-3,-15,13)+cD(12,-10,11.500)+'M-26 -2Q-26 1.500 -20 1.500H19Q24 1.500 24 -2Q25 -9 17 -12H-18Q-27 -9 -26 -2Z',I.Y(-28,2,[0,c[0]],[1,c[1]]))+P(cD(-17,-12,4.800)+cD(-6,-20,6)+cD(8,-15,4.500),p.leafHi,op(T4(.24,.32,.28,.34)))+P(f,p.flw[sd%5]))};
 /* ---- 中間的山丘：遠遠的小村子 ---- */
 const M1=(land?[[-.03,18],[.05,24],[.12,10],[.3,4],[.5,2],[.6,8],[.7,20],[.8,32],[.9,46],[.97,48],[1.03,40]]:[[-.05,26],[.06,30],[.18,16],[.4,6],[.6,6],[.8,14],[.94,32],[1.05,26]]).map(q=>[q[0]*W,hz+8*u-q[1]*u]);
 const top=(q,f,rm,ro=.55,w=1.8)=>P(`${smo(q)}V${n(H+4)}H${n(q[0][0])}Z`,f)+(rm?[3.500,8,13,18.500,25].map((k,i)=>{const z=q.map(v=>[v[0],v[1]+k*u]).reverse();return P(`${smo(q)}L${n(z[0][0])} ${n(z[0][1])}${smo(z,6,1)}Z`,rm,op(ro*[.085,.08,.07,.06,.045][i]))}).join('')+L(smo(q),rm,w*.7*u,ro*.5):'');
 b+=top(M1,I.Y(hz-44*u,hz+70*u,[0,p.mid[0]],[1,p.mid[1]]),p.rim,T4(.5,.7,.62,.7))+(MO?E(W*.36,hz+16*u,W*.6,13*u,I.S('#FFE4DE',.4))+E(W*.86,hz-14*u,W*.3,11*u,I.S('#FFE0DC',.34)):'');
 {const h=(fx,k,t,f)=>{const x=fx*W;b+=house(x,yAt(M1,x)+3*u,k*u,t,f)},t=(fx,k,q)=>{const x=fx*W;b+=(q?pine:tree)(x,yAt(M1,x)+3*u,k*u,Math.round(fx*50))};
  if(land){t(.008,.86,1);t(.034,.72);t(.058,.6,1);t(.905,.62,1);h(.928,.66,1,1);t(.952,.5);h(.975,.8,0,1);t(.997,.84,1);t(.54,.6,1);t(.558,.46);t(.885,.5)}
  else{const wd=W>600;if(wd){t(.01,.9,1);h(.055,.78,0,1);t(.095,.62);h(.135,.66,1);t(.17,.6,1);t(.2,.5);t(.8,.5,1);t(.825,.62);h(.868,.7,2,1);t(.905,.66,1);h(.945,.84,1);t(.985,.92,1)}
   else if(X(96)<60){t(.845,.4,1);h(.885,.58,0,1);t(.922,.44);h(.96,.68,1,1);t(1.012,.66,1)}else{t(-.01,.8,1);h(.05,.66,0,1);t(.105,.6,1);t(.15,.5);t(.85,.5);t(.895,.62,1);h(.95,.68,1,1);t(1.01,.8,1)}}}
 /* ---- 城堡站的山丘 ---- */
 const HC=[[-30,Y(398)],[Math.min(X(-40),-10),Y(390)],[X(40),Y(362)],[X(118),Y(347)],[X(210),Y(342)],[X(320),Y(341)],[X(430),Y(342)],[X(522),Y(347)],[X(600),Y(361)],[X(690),Y(384)]].filter((q,i,a)=>!i||q[0]>a[i-1][0]+4);if(X(690)<W+20)HC.push([X(690)+(W+30-X(690))*.5,Y(398)],[W+30,Y(394)]);
 b+=E(X(320),Y(226),330*s,240*s,I.W(T4('#9C86F0','#E4F6FF','#FFC4BC','#FF9C70'),T4(.42,.5,.3,.34)));
 b+=top(HC,I.Y(Y(341),fy,[0,p.hillC[0]],[1,p.hillC[1]]),p.rim,T4(.7,.85,.75,.85),2);
 const ca=castle(I,ph,lite,still),nar=!land&&X(96)<60;
 b+=G(X(320),Y(0),s,`<g transform="translate(-320 0)">`+E(DU?306:334,350,232,13,I.S(p.sh,.6))+(nar?'':tree(82,356,1.250,1)+pine(104,354,1.050)+pine(560,356,1.300)+tree(586,362,1.150,1))+ca.back+ca.glow+(O?E(320,350,96,20,I.W('#FFD98C',N?.85:.78))+E(187,349,64,9,I.W('#FFD98C',N?.42:.34))+E(453,349,64,9,I.W('#FFD98C',N?.42:.34)):MO?E(172,349,58,8,I.W('#FFD98C',.34)):'')+bush(146,358,.94,1)+bush(238,356,.74,2)+bush(402,356,.74,3)+bush(494,358,.96,4)+'</g>');
 // 早上的薄霧：貼在城堡腳下，兩條會慢慢飄（另外放）
 const mist=(I,x,y,w,a=1)=>`<g${op(a)}>`+E(x,y,w*.5,w*.042,I.S('#FFE4E0',.62))+E(x-w*.17,y-w*.014,w*.27,w*.03,I.S('#FFF4F0',.5))+E(x+w*.2,y+w*.008,w*.25,w*.026,I.S('#FFF0EE',.44))+'</g>';
 if(MO){b+=E(X(320),Y(352),320*s,24*s,I.S('#F8CDD0',.46))+mist(I,X(330),Y(356),560*s,.62);const ms=[[X(150),Y(347),430*s,.95],[X(520),Y(360),440*s,.85]];if(lite||o.bake)ms.forEach(q=>{b+=mist(I,...q)});else ms.forEach(q=>live.cloud.push([q[0],q[1],q[2],mist,q[3],0,[q[2]*1.040,q[2]*.12,.5]]))}
 /* ---- 主角站的山丘、前面一層一層的坡 ---- */
 const c0=hz+(fy-hz)*.46,HH=(land?[[-.03,8],[.1,-4],[.26,3],[.42,-5],[.56,2],[.7,-6],[.86,3],[1.03,-8]]:[[-.05,2],[.14,-7],[.36,3],[.6,-4],[.84,4],[1.05,-7]]).map(q=>[q[0]*W,c0+q[1]*u]);
 b+=top(HH,I.Y(c0-6*u,fy+(H-fy)*(land?.7:.3),[0,p.hillH[0]],[1,p.hillH[1]]),p.rim,T4(.55,.7,.6,.7),2);
 const SL=land?[[.44,[[-.03,.1],[.16,-.05],[.38,.06],[.6,-.03],[.82,.05],[1.03,-.12]]]]:[[.1,[[-.05,-.03],[.25,.015],[.55,.03],[.85,-.01],[1.05,-.045]]],[.4,[[-.05,.04],[.22,.0],[.5,-.02],[.78,.02],[1.05,-.03]]],[.7,[[-.05,-.03],[.3,.02],[.62,-.01],[1.05,.03]]]];
 const SY=SL.map(v=>v[1].map(q=>[q[0]*W,fy+(H-fy)*(v[0]+q[1])]));
 SY.forEach((q,i)=>{const y0=Math.min(...q.map(v=>v[1])),y1=i<SY.length-1?Math.max(...SY[i+1].map(v=>v[1])):H;b+=top(q,I.Y(y0,y1,[0,p.slope[i][0]],[1,p.slope[i][1]]),p.rim,T4(.34,.42,.34,.38)-i*.06,2)});
 if(land&&!N&&o.go)b+=E(o.go[0]+o.go[2]/2,o.go[1]-62*u,o.go[2]*.72,96*u,I.S(T4('','#0B2466','#251E5E','#320E42'),T4(0,.34,.42,.5)));
 // 月光（白天是陽光，早上、黃昏是粉紅、橘色的光）灑在坡上，一塊一塊淡淡的亮
 (land?[[.2,.5,.17,24],[.66,.24,.2,26],[.9,.62,.13,20],[.44,.86,.16,18]]:[[.8,.455,.24,22],[.3,.62,.3,34],[.8,.8,.26,30]]).forEach(q=>{b+=E(q[0]*W,fy+(H-fy)*q[1],q[2]*W,q[3]*u,I.W(T4('#8FA0FF','#B8F2EC','#FFB8B4','#FF9660'),T4(.2,.22,.16,.17)))});
 // 主角後面淡淡的光，主角才會最亮
 b+=E(pcx,pr[1]+pr[3]*.5,pr[2]*.86,pr[3]*.62,I.W(p.hero[0],p.hero[1]));
 ca.wins.forEach(q=>live.wins.push(litWin(q,g)));
 o.G={g,Z,inZ,I,p,X,Y,hz,fy,u,N,HH,SY,pr,pcx,live,bush,tree,pine,house,cloud};
 b+=ground(o);
 ca.poles.forEach(q=>live.flag.push([X(q[0]),Y(q[1]),s,q[2]]));
 // 只要一張不會動的圖：旗子、閃星、螢火蟲直接畫進去
 if(o.bake){live.flag.forEach(q=>{const c=FLC[ph][q[3]-1];b+=G(q[0]+.5*q[2],q[1],q[2]*.9,P('M0 1Q5 -.6 10 1.600T19.600 5.400Q14 6.400 10 9T0 12.400Z',I.H([0,c[0]],[1,c[1]])))});live.tw.forEach((q,i)=>{b+=C(q[0],q[1],q[2]*1.700,I.W(i%2?'#FFEFB8':'#DCE6FF',.6))+P(spD(q[0],q[1],q[2]),'#FFFFFF',op(i%3?.95:.7))});if(O)live.fly.forEach(q=>{b+=C(q[0],q[1],6*u,I.W(DU?'#FFDC82':'#F0FF96',.7))+C(q[0],q[1],1.500*u,'#FDFFE0')})}
 const sv=`<svg class="hm36bg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">`;
 live.I=I;return {svg:sv+I.def()+b+'</svg>',live,W,H,ph,g,mx,my,mr}}

/* ================= 5. 地上的東西：小路、花草、星星燈、影子 ================= */
const samp=(p,m=8)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;for(let j=0;j<m;j++){const t=j/m,t2=t*t,t3=t2*t,h1=2*t3-3*t2+1,h2=-2*t3+3*t2,h3=t3-2*t2+t,h4=t3-t2;o.push([0,1].map(k=>h1*b[k]+h2*c[k]+h3*(c[k]-a[k])/2+h4*(e[k]-b[k])/2))}}o.push(p[p.length-1]);return o};
const inPoly=(q,x,y)=>{let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
function ground(o){const {g,inZ,I,p,X,Y,hz,fy,u,N,pr,pcx,live,bush}=o.G,{W,H,lite,ph}=o,DY=ph==='day',MO=ph==='dawn',DU=ph==='dusk',O=N||DU,T4=pk(ph),sd1=DU?-1:1,land=g.land,wd=W>600;let b='';const r=rng(31),D=H-fy;
 const kY=y=>y<=fy?.42+.58*Math.max(0,(y-hz)/(fy-hz)):Math.min(1.700,1+(y-fy)/(230*u));
 /* ---- 小路：從城門口一直彎到最前面，中間不斷 ---- */
 let A,B;const FI=!!o.at;
 if(o.way){A=o.way.map(q=>[q[0]-q[2]/2,q[1]]);B=o.way.map(q=>[q[0]+q[2]/2,q[1]])}
 else if(land){const m=(Y(372)+fy)/2;A=[[X(302),Y(353)],[X(298),Y(370)],[X(291),m],[X(292),fy],[X(326),fy+.25*D],[X(452),fy+.55*D],[W*.6,fy+.87*D],[W*.78,H+24]];B=[[X(338),Y(353)],[X(343),Y(370)],[X(354),m],[X(384),fy],[X(446),fy+.15*D],[X(600),fy+.3*D],[W*.72,fy+.5*D],[W*1.040,fy+.7*D]]}
 else{const c=[[X(320)/W,Y(353),34*g.s/u],[(X(320)-8*u)/W,Y(372),46*g.s/u],[(X(320)/W+.33)/2-.005,(Y(372)+fy)/2,56],[.33,fy+.03*D,76],[wd?.17:.13,fy+.125*D,82],[wd?.095:.05,fy+.25*D,80],[wd?.12:.085,fy+.38*D,86],[.22,fy+.5*D,102],[.42,fy+.63*D,122],[.55,fy+.82*D,140],[.5,H+20,170]];A=c.map(q=>[q[0]*W-q[2]*u/2,q[1]]);B=c.map(q=>[q[0]*W+q[2]*u/2,q[1]])}
 const sa=samp(A),sb=samp(B),poly=sa.concat(sb.slice().reverse()),onW=(x,y)=>inPoly(poly,x,y);
 const dW=smo(A)+`L${n(B[B.length-1][0])} ${n(B[B.length-1][1])}`+smo(B.slice().reverse(),6,1)+'Z',yp=Y(353),tf=(fy-yp)/(H-yp),pc=land||FI?p.path:p.pathP;
 // 靠近城門亮，越前面越暗（直放的時候字在小路旁邊，前面要安靜）
 b+=L(dW,p.sh,7*u,.24)+P(dW,I.Y(yp,H,...(land||FI?[[0,pc[0]],[.16,pc[1]],[.42,pc[2]],[.75,pc[3]],[1,pc[4]]]:[[0,pc[0]],[tf*.52,pc[1]],[tf*.94,pc[2]],[tf*1.160,pc[3]],[Math.min(.9,tf*3),pc[4]]])))+(O?P(dW,I.RU(X(320),yp,(fy-yp)*(land?1.250:1.020),[0,'#FFE3A2',N?.95:.85],[.4,'#FFD894',N?.45:.36],[1,'#FFD894',0])):P(dW,I.RU(X(320),yp,(fy-yp)*(land?1.500:1.020),[0,DY?'#FFF6DC':'#FFEDE2',DY?.6:.42],[1,DY?'#FFF6DC':'#FFEDE2',0])))+L(smo(A),p.pathE,2.200*u,T4(.36,.45,.38,.4))+L(smo(B),p.pathE,2.200*u,T4(.36,.45,.38,.4));
 // 一顆一顆的踏腳石，上面有星星
 {let a='',c='',d='',e='';const mid=sa.map((q,i)=>[(q[0]+sb[Math.min(i,sb.length-1)][0])/2,(q[1]+sb[Math.min(i,sb.length-1)][1])/2]);let acc=0,z=0;for(let i=1;i<mid.length;i++){acc+=Math.hypot(mid[i][0]-mid[i-1][0],mid[i][1]-mid[i-1][1]);const [x,y]=mid[i],k=kY(y)*u;if(acc>33*k&&y>Y(362)&&y<H){acc=0;z++;const q=(12.500+2*(z%2))*k,ox=(z%2?1:-1)*6*k;if(inZ(x+ox,y,q*.5-(FI?14*u:0)))continue;a+=eD(x+ox,y+q*.17,q,q*.56);c+=eD(x+ox,y,q,q*.54);e+=`M${n(x+ox-q*.72)} ${n(y-q*.22)}Q${n(x+ox-q*.3)} ${n(y-q*.52)} ${n(x+ox+q*.3)} ${n(y-q*.46)}`;d+=s5(x+ox,y+q*.01,q*.56,.5,.6,(z%3-1)*.12)}}
  b+=P(a,p.stone[1],op(N?.75:.7))+P(c,p.stone[0],op(T4(.62,.7,.62,.62)))+L(e,'#FFFFFF',1.300*u,T4(.3,.55,.4,.36))+P(d,T4('#FFE6A0','#FFF3C4','#FFEFC8','#FFE4A0'),op(N?.92:.95))}
 // 路邊的小石頭
 {let a='',c='',h='';[sa,sb].forEach((q,z)=>{let acc=0;for(let i=1;i<q.length;i++){acc+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);const x=q[i][0],y=q[i][1],k=kY(y)*u;if(acc>12.500*k&&y>Y(362)&&y<H+4){acc=0;if(inZ(x,y,-5*u))continue;const w=(4.400+r()*2.600)*k,e=(z?1:-1)*2.400*k;if(r()<.5)a+=eD(x+e,y,w,w*.62);else c+=eD(x+e,y,w,w*.62);h+=`M${n(x+e-w*.5)} ${n(y-w*.3)}q${n(w*.4)} ${n(-w*.2)} ${n(w*.8)} 0`}}});const v=land?1:.8;b+=P(a,p.stone[0],op(v))+P(c,p.stone[1],op(v))+L(h,'#FFFFFF',1.200*u,T4(.26,.45,.32,.3))}
 /* ---- 主角腳下：燈光照到的地方、影子 ---- */
 if(FI)(o.feet||[]).forEach(q=>{b+=E(q[0],q[1],q[2]*1.900,q[2]*.42,I.W(T4('#C9C4FF','#D8F4FF','#FFD6D0','#FFC08A'),T4(.42,.42,.4,.42)))+E(q[0]+q[2]*T4(.08,.08,.14,-.14),q[1],q[2]*1.120,q[2]*.17,I.S(p.sh,.82))+E(q[0],q[1],q[2]*.72,q[2]*.1,I.S(p.sh,.7))});
 else b+=E(land?X(372):W*.46,fy-(land?2:12)*u,land?W*.27:W*.52,(land?34:22)*u,I.W(T4('#FFE0A2','#FFF6D8','#FFDCCC','#FFC68A'),T4(.42,.34,.3,.42)));
 if(!FI)b+=E(pcx+pr[2]*T4(.05,.05,.09,-.09),fy-5*u,pr[2]*T4(.42,.42,.46,.46),9.500*u,I.S(p.sh,T4(.72,.6,.66,.7)));
 /* ---- 兩邊的框站在哪裡（草和花不要跟它疊在一起） ---- */
 const yb=(o.go?o.go[1]:fy+.51*D)+16*u,lim=Math.max(fy+20*u,...(o.zones||[]).filter(q=>q[0]+q[2]>W*.72&&q[1]+q[3]<yb-10*u).map(q=>q[1]+q[3]+5*u));
 const FR=FI?[[-14*u,W*(land?.12:.15),H+4,Math.min(D*.9,(land?66:72)*u),1],[W*(land?.88:.85),W+14*u,H+4,Math.min(D*.9,(land?70:72)*u),-1]]:land?[[-16*u,W*.155,H+4,Math.min(D*.6,86*u),1],[W*.86,W+16*u,H+4,Math.min(D*.64,94*u),-1]]:wd?[[-14*u,W*.17,H+4,130*u,1],[W*.8,W+14*u,H+4,130*u,-1]]:[[W*.74,W+14*u,yb,Math.max(18*u,Math.min(62*u,(yb-lim)*.86)),-1],[-14*u,W*.1,H+4,40*u,1],[W*.9,W+14*u,H+4,40*u,-1]];
 const gl=o.go?o.go[0]:W*.58,gr=o.go?o.go[0]+o.go[2]:W*.9,LP=FI?o.lp||[]:land?[[Math.min(gl-14*u,(pr[0]+pr[2]+gl)/2+6*u),fy+4*u,1,-1],[Math.max(16*u,W*.022),fy+28*u,1.150,1],[gr+(W-gr)*.46,fy+.36*D,1.150,-1]]:[[W*(wd?.045:.035),fy+.07*D,wd?1.250:.85,1],[W*(wd?.9:.95),fy+(wd?.36:.31)*D,wd?1.500:1.050,-1]].filter((q,i)=>!i||![[-18,-47],[-28,-40],[-8,-40],[0,-20],[0,-4]].some(v=>inZ(q[0]+v[0]*q[2]*u,q[1]+v[1]*q[2]*u,-4*u))),BU=FI?[]:land?[[W*.985,fy+.2*D,1.100*u,1]]:[[W*(wd?.93:.975),fy+.13*D,(wd?1.400:1)*u,1],[W*(wd?.82:.88),fy+.155*D,(wd?1:.66)*u,3]].filter(q=>!inZ(q[0]-14*q[2],q[1]-12*q[2],-6*u));
 const MU=o.nomush||FI?[]:land?(H<500?[]:[[W*.352,fy+.78*D,1.250,1]]):wd?[[W*.31,fy+.905*D,1.450,1],[W*.8,fy+.7*D,1.150,-1]]:[];
 const CP=land||FI?[]:wd?[[W*.885,fy+.53*D,1.500,2],[W*.055,fy+.6*D,1.300,1]]:[];
 const inF=(x,y)=>FR.some(q=>x>q[0]-8*u&&x<q[1]+8*u&&y>q[2]-q[3]&&y<q[2])||CP.some(q=>Math.abs(x-q[0])<44*q[2]*u&&y>q[1]-70*q[2]*u&&y<q[1]+22*u)||LP.some(q=>Math.abs(x-q[0]-q[3]*11*u)<32*q[2]*u&&y>q[1]-74*q[2]*u&&y<q[1]+16*u)||BU.some(q=>Math.abs(x-q[0])<38*q[2]&&y>q[1]-34*q[2]&&y<q[1]+20*u)||MU.some(q=>Math.abs(x-q[0])<44*q[2]*u&&y>q[1]-34*q[2]*u&&y<q[1]+16*u);
 const feet=(x,y)=>FI?(o.feet||[]).some(q=>Math.abs(x-q[0])<q[2]*1.500&&y>q[1]-24*u&&y<q[1]+26*u):x>o.art[0]&&x<pr[0]+pr[2]&&y>fy-20*u&&y<fy+23*u;
 /* ---- 草：一叢一叢圓圓尖尖的葉子，同色的合成一條 ---- */
 {const T=['','',''],m=Math.round(Math.min(lite?40:84,W*(H-hz)/(land?4600:3600)/(u*u)));let k=0,t=0;while(k<m&&t++<m*9){const x=r()*W,y=hz+22*u+Math.pow(r(),.9)*(H-hz-22*u);if(inZ(x,y,land?0:9*u)||onW(x,y)||onW(x-7*u,y)||onW(x+7*u,y)||inF(x,y)||feet(x,y))continue;if(x>X(112)&&x<X(528)&&y<Y(358))continue;const s=kY(y)*u*(.75+r()*.4),q=y<fy?0:r()<.5?1:2,f=r()<.5?1:-1,a=v=>n(x+v*s*f),h=v=>n(y-v*s);
   T[q]+=`M${a(-3.200)} ${h(0)}Q${a(-4.500)} ${h(5)} ${a(-8)} ${h(8)}Q${a(-2.600)} ${h(6)} ${a(-.6)} ${h(0)}ZM${a(-1.700)} ${h(0)}Q${a(-1.200)} ${h(8)} ${a(.6)} ${h(13)}Q${a(3)} ${h(7)} ${a(1.900)} ${h(0)}ZM${a(.6)} ${h(0)}Q${a(3)} ${h(6)} ${a(8.500)} ${h(9.500)}Q${a(6)} ${h(4)} ${a(3.600)} ${h(0)}Z`;k++}
  b+=P(T[0],p.grass[0],op(.62))+P(T[1],p.grass[1],op(.7))+P(T[2],p.grass[2],op(.85))}
 /* ---- 花：一小群一小群 ---- */
 const FL=p.flw.map(()=>''),K={st:'',lf:'',ce:''};const flower=(x,y,k,c,t)=>{const h=(9+r()*5)*k,hx0=x+(r()-.5)*4*k,hy=y-h;K.st+=`M${n(x)} ${n(y)}Q${n(x+1.500*k)} ${n(y-h*.5)} ${n(hx0)} ${n(hy)}`;K.lf+=`M${n(x)} ${n(y-h*.2)}q${n(4.600*k)} ${n(-5*k)} ${n(6*k)} ${n(-1.500*k)}q${n(-2.500*k)} ${n(2.600*k)} ${n(-6*k)} ${n(1.500*k)}Z`;const q=(t?3.700:3.300)*k;if(t)FL[c]+=s5r(hx0,hy,q*1.750,.56,(r()-.5)*.5);else for(let i=0;i<5;i++){const a=i*1.2566+.3;FL[c]+=cD(hx0+Math.cos(a)*q*.8,hy+Math.sin(a)*q*.8,q*.62)}K.ce+=cD(hx0,hy,q*(t?.5:.46))};
 {const m=Math.round(Math.min(lite?8:W<600||H<500?13:22,W*(H-hz)/(land?17000:15000)/(u*u)));let k=0,t=0;const got=[];while(k<m&&t++<m*16){const x=r()*W,y=hz+30*u+Math.pow(r(),.85)*(H-hz-44*u);if(inZ(x,y,land?14*u:24*u)||onW(x,y)||onW(x-14*u,y)||onW(x+14*u,y)||inF(x,y)||feet(x,y)||(x>X(108)&&x<X(532)&&y<Y(368))||got.some(q=>Math.hypot(q[0]-x,(q[1]-y)*1.500)<58*u*kY(y)))continue;got.push([x,y]);const c=Math.floor(r()*p.flw.length),z=kY(y)*u,l=2+Math.floor(r()*3),ty=r()<.4?1:0;for(let i=0;i<l;i++){const fx=x+(i-(l-1)/2)*11.500*z+(r()-.5)*4*z,f2=y+(r()-.5)*9*z;if(!onW(fx,f2)&&!onW(fx-5*z,f2-13*z)&&!onW(fx+5*z,f2-13*z)&&!inZ(fx,f2-10*z,9*u)&&!inZ(fx,f2,4*u)&&!inF(fx,f2)&&!inF(fx,f2-12*z))flower(fx,f2,z*(.9+r()*.25),i===1?(c+2)%p.flw.length:c,ty)}k++}}
 /* ---- 星星燈：彎彎的柱子掛一顆會亮的星星 ---- */
 const lamp=(x,y,k,d)=>{let s=E(DU?-8:d*6,1,22,4,I.S(p.sh,.55));if(MO||DU)s+=E(d*17,1,62,13,I.W('#FFD694',MO?.26:.62))+C(d*18,-47,46,I.W('#FFD694',MO?.3:.56))+C(d*18,-47,19,I.W('#FFF3C4',MO?.6:.9));if(N)s+=E(d*17,1,62,13,I.W('#FFDD98',.7))+C(d*18,-47,46,I.W('#FFDD98',.6))+C(d*18,-47,19,I.W('#FFF3C4',.9));
  s+=L(`M0 0V-52Q0 -68 ${d*10} -68Q${d*18} -68 ${d*18} -60`,T4('#5A4FA8','#3C5E96','#5A4C8E','#5C2C5C'),3.400)+L(DU?'M1 -4V-52':'M-1 -4V-52',T4('#A79BEC','#A9D2F0','#F0BCC4','#FFA67C'),1.100,.7)+E(0,0,7,2.600,T4('#4A4092','#345488','#4A3E7A','#4A2050'))+L(`M${d*18} -61V-56`,N?'#D9A654':'#C99A3E',1.600)+P(s5r(d*18,-46,11.500,.56),O?I.R('#FFFDEB','#FFD468'):I.V([0,DY?'#FFF2BC':'#FFF6DA'],[1,DY?'#F6BE4A':'#F8C67C']),` stroke="${O?'#FFF3C4':DY?'#D89A32':'#EDB682'}" stroke-width="1"`)+C(d*18-3,-50,1.900,'#FFFFFF');return G(x,y,k*u,s)};
 /* ---- 前面兩邊的框：寬寬的葉子和會發光的星星花 ---- */
 const leafD=(x,yb,h,le,w)=>`M${n(x-w*.3)} ${n(yb)}C${n(x-w*1.100+le*.12)} ${n(yb-h*.36)} ${n(x-w*.72+le*.68)} ${n(yb-h*.76)} ${n(x+le-w*.2)} ${n(yb-h*.95)}Q${n(x+le)} ${n(yb-h*1.030)} ${n(x+le+w*.2)} ${n(yb-h*.93)}C${n(x+w*.78+le*.7)} ${n(yb-h*.7)} ${n(x+w*1.100+le*.18)} ${n(yb-h*.32)} ${n(x+w*.3)} ${n(yb)}Z`;
 const clump=(x,y,k,sd=0)=>{const rr=rng(sd+90),m=9,S=['',''];let V='',s=E(x+5*k*u,y,30*k*u,5*k*u,I.S(p.sh,.6));const hd=[];for(let i=0;i<m;i++){const t=(i+.5)/m-.5,z=i%2,h=(z?34:50)*k*u*(1-Math.abs(t)*.7)*(.9+rr()*.2),le=t*62*k*u,w=11*k*u,bx=x+t*17*k*u;S[z]+=leafD(bx,y+Math.abs(t)*-3*u,h,le,w);V+=`M${n(bx)} ${n(y-h*.14)}Q${n(bx+le*.3)} ${n(y-h*.55)} ${n(bx+le*.88)} ${n(y-h*.86)}`;if(i%2===0&&i<8)hd.push([bx+le*1.080,y-h*(1.100+rr()*.16),bx])}
  hd.forEach((q,i)=>{const z=(7.600+rr()*2.400)*u*Math.min(1.200,k),co=p.flw[(i*2+sd)%p.flw.length];s+=L(`M${n(q[2])} ${n(y)}Q${n(q[2]+(q[0]-q[2])*.2)} ${n((y+q[1])/2)} ${n(q[0])} ${n(q[1])}`,p.leaf[0],2*u)+(O?C(q[0],q[1],z*2.800,I.W(co,N?.45:.34)):'')+P(s5r(q[0],q[1],z,.58,(rr()-.5)*.6,.3),I.V([0,mix(co,'#FFFFFF',.5)],[1,co]))+C(q[0],q[1],z*.27,p.flwC)});
  return s+P(S[0],I.Y(y-52*k*u,y,[0,p.leaf[0]],[1,mix(p.leaf[1],p.front[0],.3)]))+P(S[1],I.Y(y-36*k*u,y,[0,mix(p.leaf[0],p.leaf[1],.6)],[1,p.front[0]]))+L(V,p.leafHi,1*u,T4(.26,.34,.3,.34))};
 const frame=(x0,x1,yb,h,dir)=>{const m=Math.max(5,Math.round((x1-x0)/(9*u))),S=['',''],V=['',''],hd=[];for(let z=0;z<2;z++)for(let i=0;i<m;i++){const t=(i+.5+(z?.35:0)+(r()-.5)*.5)/m,x=x0+(x1-x0)*t,e=dir<0?1-t:t,hh=h*(z?.62:1)*(1-e*.72)*(.78+r()*.34),le=(dir<0?-1:1)*(.12+r()*.34)*hh*(r()<.24?-.7:1),w=(6.200+r()*3.200)*u*Math.min(1,.55+hh/(80*u));S[z]+=leafD(x,yb,hh,le,w);V[z]+=`M${n(x)} ${n(yb-hh*.12)}Q${n(x+le*.3)} ${n(yb-hh*.55)} ${n(x+le*.9)} ${n(yb-hh*.88)}`;if(!z&&i%2===0&&hh>26*u){const a=x+le*.7+(r()-.5)*8*u,c=yb-hh*(.86+r()*.26);if(!hd.some(v=>Math.hypot(v[0]-a,v[1]-c)<22*u)&&!inZ(a,c,2*u))hd.push([a,c,x])}}
  const c=p.leaf;let s=P(S[0],I.Y(yb-h,yb,[0,c[0]],[.75,mix(c[1],p.front[0],.35)],[1,p.front[0]]))+L(V[0],p.leafHi,1.100*u,T4(.28,.36,.32,.36));
  let t='';hd.forEach((q,i)=>{const z=(8+r()*3)*u,co=p.flw[(i*2+(dir<0?1:0))%p.flw.length];s+=L(`M${n(q[2])} ${n(yb)}Q${n(q[2]+(q[0]-q[2])*.2)} ${n((yb+q[1])/2)} ${n(q[0])} ${n(q[1])}`,c[0],2.200*u);t+=(O?C(q[0],q[1],z*3,I.W(co,N?.5:.36)):'')+P(s5r(q[0],q[1],z,.58,(r()-.5)*.6,.3),I.V([0,mix(co,'#FFFFFF',.5)],[1,co]))+C(q[0],q[1],z*.27,p.flwC)});
  return s+P(S[1],I.Y(yb-h*.62,yb,[0,mix(c[0],c[1],.7)],[1,p.front[1]]))+L(V[1],p.leafHi,1*u,T4(.2,.28,.22,.24))+t};
 // 最下面暗一點，眼睛會先看主角和按鈕
 b+=R(0,fy,W,D+2,I.Y(fy,H,[0,p.sh,0],[1,p.sh,T4(.4,.28,.34,.36)]));
 b+=L(K.st,p.grass[1],1.500*u)+P(K.lf,p.grass[1])+FL.map((d,i)=>P(d,p.flw[i],DY?'':op(.92))).join('')+P(K.ce,p.flwC);
 BU.forEach(q=>{b+=bush(...q)});LP.forEach(q=>{b+=lamp(...q)});
 const mush=(x,y,k,d=1)=>{const c=T4(['#C98AD6','#6E4694','#E9D8FF'],['#FF9DB4','#D2577E','#FFF4E2'],['#F09CB8','#A05688','#FFF0EA'],['#F48A6C','#983250','#FFE6C8']),one=(a,h,z,l)=>G(a,h,z,P('M-3.600 0Q-2.600 -7 -3 -11H3Q2.600 -7 3.600 0Q0 1.800 -3.600 0Z',I.H([0,T4('#CFC4F6','#FFF6E4','#F6E0E6','#A8686E')],[1,T4('#7E72BE','#D9C6B0','#A890BC','#FFE0BC')]))+P('M-12.500 -10Q-12 -23.500 0 -23.500Q12 -23.500 12.500 -10Q0 -6.800 -12.500 -10Z',I.R(c[0],c[1],DU?.66:.34,.2,.9))+P(eD(-5,-16.500,2.500,2)+eD(3.600,-18.800,2.200,1.700)+eD(7,-12.800,1.900,1.500)+eD(-.6,-11.600,1.600,1.200),c[2],op(.92))+L(DU?'M9.500 -14.500Q8 -20 3 -21.500':'M-9.500 -14.500Q-8 -20 -3 -21.500','#FFFFFF',1.300,T4(.45,.7,.6,.6)));
  return E(x+3*k*u*sd1,y+.5*u,25*k*u,4*k*u,I.S(p.sh,.6))+(N?E(x,y-13*k*u,36*k*u,26*k*u,I.W('#E3A6F0',.3)):'')+one(x-11*d*k*u,y-1.500*k*u,k*u*.72)+one(x+4*d*k*u,y,k*u*1.050)+one(x+19*d*k*u,y+.8*k*u,k*u*.56)};
 // 早上草上的露珠：一點一點亮亮的
 if(MO){const r2=rng(53);let d='',e='';for(let i=0,k=0;i<160&&k<(lite?5:land?14:W>600?12:6);i++){const x=r2()*W,y=fy+14*u+r2()*(D-26*u);if(inZ(x,y,land?18*u:34*u)||onW(x,y)||inF(x,y))continue;const z=kY(y)*u;k%3?e+=cD(x,y,1.200*z):d+=spD(x,y,(3.200+r2()*1.500)*z,.16);k++}b+=P(d,'#FFFFFF',op(.8))+P(e,'#FFE9E4',op(.75))}
 MU.forEach(q=>{b+=mush(...q)});CP.forEach(q=>{b+=clump(...q)});FR.forEach(q=>{b+=frame(...q)});
 // 螢火蟲（會動，另外放）；早上、白天是光裡的小亮點
 {let k=0,t=0;const rr=rng(77);while(k<6&&t++<90){const x=(.04+rr()*.92)*W,y=O?hz+10*u+rr()*(H-hz-30*u):DY?hz*(.35+rr()*.6):hz*.72+rr()*(hz*.28+(H-hz)*.4);if(inZ(x,y,14*u)||(x>pr[0]&&x<pr[0]+pr[2]&&y<fy))continue;live.fly.push([x,y,k]);k++}}
 return b}

/* ================= 6. 會動的小東西（只動位置和透明度，不會一直重畫整張圖） ================= */
const uri=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const FLC={night:[['#FFE28C','#D9A03C'],['#8FD8F4','#4C96CC']],day:[['#FFEB94','#F0B23A'],['#A6E8FF','#4FB0E6']],dawn:[['#FFE6B4','#E0A070'],['#BCD6F4','#7E92CC']],dusk:[['#FFE08A','#F0923E'],['#A6CCF0','#7C78C0']]};
const FLAG=(k,ph)=>{const c=FLC[ph][k-1];return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 14"><defs><linearGradient id="f"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><path d="M0 1Q5 -.6 10 1.600T19.600 5.400Q14 6.400 10 9T0 12.400Z" fill="url(#f)"/><path d="M0 2.400Q5 .8 10 3" stroke="#FFFFFF" stroke-width="1" fill="none" opacity=".55"/></svg>`};
const TWK=c=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 40 40"><defs><radialGradient id="g"><stop offset="0" stop-color="${c}" stop-opacity=".62"/><stop offset=".4" stop-color="${c}" stop-opacity=".2"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle r="19" fill="url(#g)"/><path d="${spD(0,0,11)}" fill="#FFFFFF"/><circle r="2.300" fill="#FFFFFF"/></svg>`;
const px=v=>n(v)+'px';
function liveHTML(r,lite){const v=r.live,N=r.ph==='night',O=N||r.ph==='dusk',u=r.g.u;let h='';
 // 慢慢飄的雲
 v.cloud.forEach((q,i)=>{const [x,y,w,f,a,k,B]=q,I=Ink(),bw=B?B[0]:w*1.200,bh=B?B[1]:w*.72,by=bh*(B?B[2]:.66),b=f(I,bw/2,by,w,a,k);h+=`<i class="c" style="left:${px(x-bw/2)};top:${px(y-by)};width:${px(bw)};height:${px(bh)};animation-duration:${i?70:56}s;animation-delay:-${i?20:8}s"><svg viewBox="0 0 ${n(bw)} ${n(bh)}">${I.def()}${b}</svg></i>`});
 v.tw.forEach((q,i)=>{const z=q[2]*3.640;h+=`<i class="t t${i%2}" style="left:${px(q[0]-z/2)};top:${px(q[1]-z/2)};width:${px(z)};height:${px(z)};animation-delay:-${n(i*1.700)}s;animation-duration:${n(3.800+(i%4)*.9)}s"></i>`});
 v.flag.forEach((q,i)=>{const z=q[2];h+=`<i class="f f${q[3]}" style="left:${px(q[0]+.5*z)};top:${px(q[1])};width:${px(18*z)};height:${px(12.600*z)};animation-delay:-${n(i*.7)}s"></i>`});
 v.fly.forEach((q,i)=>{const z=(O?17:13)*Math.max(.7,u);h+=`<i class="y" style="left:${px(q[0]-z/2)};top:${px(q[1]-z/2)};width:${px(z)};height:${px(z)};animation-delay:-${n(i*1.900)}s;animation-duration:${n(7+i%3*1.500)}s"></i>`});
 if(N&&!lite){const w=Math.max(70,r.W*(r.g.land?.1:.24));h+=`<u style="left:${px(r.W*(r.g.land?.4:.5))};top:${px(r.g.hz*.1)};width:${px(w)}"></u>`}
 return h}

// 黃昏的窗戶：從左下到右上，一扇一扇亮起來，亮完就不再動（首頁出來以後才放，不拖慢開機）
const winHTML=r=>r.live.wins.sort((a,b)=>a.k-b.k).map((q,i)=>`<i class="w" style="left:${px(q.x)};top:${px(q.y)};width:${px(q.w)};height:${px(q.h)};animation-delay:${n(.3+i*.55)}s">${q.svg}</i>`).join('');

/* ================= 7. 放進首頁：量位置 → 畫一次；位置、時段沒變就不重畫 ================= */
const isLite=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const RM=()=>{try{return !!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const phase=()=>{try{const h=TOD36.phase();return PAL[h]?h:'night'}catch(e){return 'night'}};
const M={key:'',ph:'',off:0};
const box=()=>{let d=document.getElementById('hm36');if(!d){const s=document.getElementById('sky');if(!s)return null;d=document.createElement('div');d.id='hm36';d.setAttribute('aria-hidden','true');s.appendChild(d)}return d};
function measure(){const T=document.querySelector('#screen .title.home2')||document.querySelector('#screen .title');if(!T)return null;const sk=document.getElementById('sky').getBoundingClientRect();
 const q=s=>{const e=T.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return b.width>3&&b.height>3?[b.left-sk.left,b.top-sk.top,b.width,b.height].map(Math.round):null};
 const art=q('.art');if(!art)return null;const m={W:Math.round(Math.max(320,sk.width||innerWidth)),H:Math.round(Math.max(320,sk.height||innerHeight)),art,pr:q('.art .pr'),name:q('.namechip'),go:q('#go')};
 m.zones=['.logo','.sub','.namechip','#go','.tiles','#pzone','.gembag'].map(q).filter(Boolean);const t=q('#pzone');m.pz=t;m.top=t?t[1]+t[3]:0;return m}
const kOf=m=>JSON.stringify([m.W,m.H,m.art,m.pr&&[m.pr[0],m.pr[2]],m.zones].flat(3).map(v=>v==null?0:Math.round(v/6)));
function back(e){console.log('n36b_home',e);M.off=1;window.__hm36old=1;try{document.body.classList.remove('hm36on');delete document.documentElement.dataset.hm36;const d=document.getElementById('hm36');if(d)d.remove();const c=document.querySelector('.title .art svg.castleback.hm36c');if(c)c.outerHTML=RD41.homeCastle();dispatchEvent(new Event('resize'));if(window.H28)H28.apply(true)}catch(x){}}
function paint(force,enter){if(M.off||window.__hm36old||S.screen!=='title')return;try{const m=measure(),d=box();if(!m||!d)return;const ph=phase(),lite=isLite(),k=ph+(lite?'L':'')+kOf(m);
 document.body.classList.add('hm36on');if(k===M.key&&!force)return;const swap=!enter&&M.key&&M.ph!==ph&&d.firstChild&&!RM()&&!lite;m.ph=ph;m.lite=lite;m.live=!RM();if(window.__hm36boom)throw new Error('測試退回舊首頁');const r=scene(m);
 const e=document.createElement('div');e.className='s '+ph+(lite?' lt':'');e.innerHTML=r.svg+liveHTML(r,lite);if(r.live.wins.length)setTimeout(()=>{if(e.isConnected)e.insertAdjacentHTML('beforeend',winHTML(r))},700);
 const old=[...d.children];if(swap&&e.animate){d.appendChild(e);e.animate([{opacity:0},{opacity:1}],{duration:1400,easing:'ease-in-out'}).onfinish=()=>old.forEach(x=>x.remove())}else{d.appendChild(e);old.forEach(x=>x.remove())}
 M.key=k;M.ph=ph;d.dataset.ph=ph;net()}catch(e){back(e)}}
const net=()=>{try{const r=document.documentElement;if(S.screen==='title'&&!M.off)r.dataset.hm36=M.ph;else delete r.dataset.hm36}catch(e){}};try{const _w=show;show=function(){const r=_w.apply(this,arguments);net();return r}}catch(e){}
let qd=0;const soon=()=>{if(qd)return;qd=1;Promise.resolve().then(()=>{qd=0;try{if(S.screen==='title'&&typeof fitNow==='function')fitNow()}catch(e){}paint(0,1)})};   // 剛進首頁：直接是現在的時段，不用淡入
{const _t=SCREENS.title;SCREENS.title=function(){const r=_t.apply(this,arguments);soon();return r}}
let rz=0;const later=ms=>{clearTimeout(rz);rz=setTimeout(()=>paint(),ms)};
addEventListener('resize',()=>later(280));addEventListener('orientationchange',()=>later(700));addEventListener('tod36',()=>paint());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)later(350)});setInterval(()=>{if(!document.hidden&&S.screen==='title'&&phase()!==M.ph)paint()},30000);
try{document.fonts&&document.fonts.ready.then(()=>later(60))}catch(e){}
/* ================= 8. 新玩家的「選主角」「取名字」：背景換成同一座城堡（人物、牌子、卡片都是 n34a8 的，沒有動） =================
 * 位置照畫面上真正的人物、卡片量：選主角＝城堡在兩個人中間；取名字＝直放在主角旁邊、小寵物後面，橫放在主角和卡片中間（矮的手機在主角左邊）。畫不出來就用原本的背景。 */
const PDN=28;   // 取名字橫放：小寵物往下移這麼多（角、耳朵才不會被卡片下緣壓住），城堡不跟著動
function firstO(q){const {W,H}=q,land=W>H,low=land&&H<470,u=land?H/683:Math.min(W/430,1.120),o={W,H,ph:q.ph,lite:q.lite,bake:1,nomush:1,art:[0,0,W,H],feet:[],lp:[],zones:[]};let at,way;
 const bot=r=>r[1]+r[3],grow=(r,x,y0,y1)=>[r[0]-x,r[1]-y0,r[2]+2*x,r[3]+y0+y1];if(q.h2)o.zones.push(q.h2);if(q.small)o.zones.push(q.small);(q.lab||[]).forEach(r=>o.zones.push(grow(r,16*u,6*u,10*u)));
 if(q.pick){const L=q.hero[0],R=q.hero[1],top=(q.h2?bot(q.h2):0)+12*u,hl=L[0]+L[2]*.75,hr=R[0]+R[2]*.25,base=land?H*.6:L[1]+L[3]*.08,sc=Math.min((base-top)/367,land?(hr-hl)*.97/404:W*.98/464),cx=(L[0]+L[2]+R[0])/2,fy=L[1]+L[3]*.968,wF=land?Math.max(58*u,(R[0]-L[0]-L[2])*.88):72*u,wB=land?wF*1.650:140*u;
  at={s:sc,cx,base,fy,u};way=[[cx,base+7*sc,34*sc],[cx-3*u,base+24*sc,44*sc],[cx+6*u,base+(fy-base)*.46,wF*.6+16*sc],[cx-5*u,fy,wF],[cx+7*u,(fy+H)/2,wF*1.300],[cx,H+20,wB]];
  [L,R].forEach(r=>{o.feet.push([r[0]+r[2]/2,fy,r[2]*.4]);o.zones.push([r[0]+r[2]*.03,r[1]+r[3]*.3,r[2]*.94,r[3]*.74])});
  o.sun=land?[W*.11,H*(low?.2:.16),Math.max(19,H*.054)]:[Math.max(W*.13,30),(q.h2?bot(q.h2):0)+Math.max(22,W*.062)*1.750,Math.max(20,Math.min(42,W*.066))];
  o.cl=land?[[.885,.25,.15,.9,1],[.045,.6,.13,.8,0],[.735,.11,.085,.6,2]]:[[.88,.3,.27,.88,1],[.06,.62,.24,.8,0]];
  if(land)o.lp=[[W*(low?.1:.05),fy-8*u,1.050,1],[W*(low?.9:.95),fy-8*u,1.050,-1]];else o.lp=[[cx-34*u-30*sc,base+34*sc+8*u,.6,1],[cx+34*u+30*sc,base+34*sc+8*u,.6,-1]]}
 else{const c=q.card,h=q.hero[0],t=q.pet,fy=h[1]+h[3]*.968;let base,sc,cx;o.zones.push(grow(c,2,2,8));
  if(!land){const x0=h[0]+h[2]*.8;base=t?t[1]+t[3]*.1:h[1]+h[3]*.5;sc=Math.min((base-bot(c)-5*u)/367,(W-x0-8)/440,1.020);cx=Math.min(x0+(W-x0-8)/2,W-8-232*sc)}
  else if(t){base=t[1]+t[3]-PDN-(q.pet0||t[3])*.96;sc=Math.min((base-14)/367,(c[0]-h[0]-h[2]*.62)*1.330/404);cx=(h[0]+h[2]+c[0])/2}
  else{const x1=h[0]+h[2]*.2;sc=Math.max(.22,(x1-7)/404);cx=x1/2+1;base=H*.62}
  at={s:sc,cx,base,fy,u};const xm=t?(h[0]+h[2]*.92+t[0]+t[2]*.12)/2:cx+(h[0]+h[2]*.2-cx)*.8;
  way=!land?[[cx,base+7*sc,34*sc],[cx-7*u,base+26*sc,46*sc],[(cx+xm)/2-4*u,base+(fy-base)*.52,44*u],[xm,fy,70*u],[xm+12*u,(fy+H)/2+4*u,98*u],[W*.54,H+20,128*u]]:t?[[cx,base+7*sc,34*sc],[cx-4*u,base+26*sc,46*sc],[cx-16*u,base+(fy-base)*.5,70*u],[cx-6*u,fy,112*u],[cx+34*u,H+20,176*u]]:[[cx,base+7*sc,34*sc],[cx-7*u,base+(fy-base)*.3,22*u],[cx+10*u,base+(fy-base)*.68,40*u],[xm,fy+14*u,64*u],[xm+64*u,H+20,104*u]];
  o.feet.push([h[0]+h[2]/2,fy,h[2]*.4]);o.zones.push([h[0]+h[2]*.06,h[1]+h[3]*.3,h[2]*.88,h[3]*.7]);if(t){o.feet.push([t[0]+t[2]*.5,t[1]+t[3]*.95,t[2]*.3]);o.zones.push(grow(t,2,0,2))}
  if(!land){o.nosun=1;o.sun=c[0]>86?[c[0]/2,Math.max(70,c[0]*.62),Math.min(34,c[0]*.24)]:h[1]-bot(c)>88*u?[Math.max(30,W*.11),bot(c)+(h[1]-bot(c))*.36,Math.min(21,W*.055)]:[-999,-999,20];const y1=(bot(c)+Math.min(h[1],Y0(at)))/2/base;o.cl=c[0]>86?[[.93,.12,.19,.85,1],[.08,.56,.24,.8,0]]:[[.52,y1,.17,.75,2]]}
  else{o.sun=[W*(low?.075:.13),H*(low?.17:.145),Math.max(18,H*.052)];o.cl=[[low?.25:.335,low?.17:.15,.12,.85,1],[.95,.16,.11,.8,0]]}
  if(land&&!low)o.lp=[[W*.955,fy-6*u,1.050,-1]]}
 o.at=at;o.way=way;return o}
const Y0=at=>at.base-346*at.s;
// 橫放：小寵物的角、耳朵離卡片下緣大約 12px。放不下的（長得高的寵物）才縮小一點，腳的位置不變
function petFit(ov,off){const i=ov.querySelector('.f34h i'),s=i&&i.querySelector('svg'),c=ov.querySelector(':scope>.card');if(!s||!c)return;i.style.transform='';const b=s.getBoundingClientRect(),d=c.getBoundingClientRect(),v=s.viewBox.baseVal;i.__h0=b.height;if(off||b.height<3||innerWidth<=innerHeight)return;
 let up=0;try{const g=s.getBBox();up=(g.y-v.y)/v.height;if(!(up>-.1&&up<.7))up=0}catch(e){up=0}const k=(b.bottom-d.bottom-12)/(b.height*(1-up));if(k<.995){i.style.transformOrigin='50% 100%';i.style.transform=`scale(${Math.max(.6,k).toFixed(3)})`}}
function firstQ(el){const B=el.getBoundingClientRect(),ov=el.parentElement,W=Math.round(el.clientWidth||B.width),H=Math.round(el.clientHeight||B.height);if(!ov||W<60||H<60)return null;const k=W/(B.width||W),r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return b.width>2&&b.height>2?[(b.left-B.left)*k,(b.top-B.top)*k,b.width*k,b.height*k]:null},$=(x)=>r(ov.querySelector(x)),A=x=>[...ov.querySelectorAll(x)].map(r).filter(Boolean),pick=ov.classList.contains('pick');
 const q={W,H,pick,h2:$('.card h2'),small:pick?$('.card p.small'):null,lab:A('.herocard b'),hero:pick?A('.herocard>svg'):A('.f34h span svg'),card:$(':scope>.card'),pet:pick?null:$('.f34h i svg'),pet0:pick?0:((ov.querySelector('.f34h i')||{}).__h0||0)*k,ph:phase(),lite:isLite()};return q.hero.length>=(pick?2:1)&&(pick||q.card)?q:null}
// 一張大圖分成好幾條，一個畫面畫一條（一次畫完會讓卡片淡入頓一下）；畫好才放上去
const nextF=()=>new Promise(r=>{let d=0;const f=()=>{if(!d){d=1;r()}};requestAnimationFrame(f);setTimeout(f,90)});
async function drawF(el,s,W,H,ok){const D=MENU34.DPR(),w=Math.round(W*D),h=Math.round(H*D),im=new Image();s=s.replace(/^<svg [^>]*>/,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${h}">`);
 if(!await new Promise(r=>{im.onload=()=>r(1);im.onerror=()=>r(0);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)}))return 0;await nextF();if(!ok())return 1;
 const c=document.createElement('canvas');c.width=w;c.height=h;c.className='m34cv';const x=c.getContext('2d'),k=Math.max(1,Math.min(16,Math.ceil(w*h/260000)));for(let i=0;i<k;i++){const y0=Math.round(h*i/k),y1=Math.round(h*(i+1)/k);x.save();x.beginPath();x.rect(0,y0,w,y1-y0);x.clip();x.drawImage(im,0,0,w,h);x.restore();if(i<k-1)await nextF();if(!ok())return 1}
 const old=[...el.querySelectorAll('.m34cv')];el.insertBefore(c,old.length?old[old.length-1].nextSibling:el.firstChild);const z=()=>old.forEach(v=>v.remove()),turn=old.length&&(old[0].width!==w||old[0].height!==h);if(c.animate&&!RM()&&!turn)c.animate([{opacity:0},{opacity:1}],{duration:old.length?1200:260,easing:'ease-out'}).onfinish=z;else z();return 1}
function firstPaint(el,old){const ov=el.parentElement;const no=e=>{if(e)console.log('n36b_home first',e);if(ov){ov.classList.remove('h36f');petFit(ov,1)}el.__h36=0;el.querySelectorAll('.m34cv').forEach(x=>x.remove());el.__m34k='';return old()};
 try{if(M.off||window.__hm36old||!window.MENU34)return old();ov.classList.add('h36f');petFit(ov);const q=firstQ(el);if(!q)return no();if(window.__hm36boom)throw new Error('測試退回舊背景');ov.dataset.h36=q.ph;const o=firstO(q),key='h36f|'+q.ph+(q.lite?'L':'')+'|'+[q.h2,q.card,q.pet,...q.hero,...q.lab].flat().map(v=>Math.round((v||0)/5)).join();if(el.__h36&&el.__h36.k===key&&!el.__h36.bad)return el.__h36.p;const tk=el.__h36={k:key};
  return tk.p=drawF(el,scene(o).svg,q.W,q.H,()=>el.isConnected&&el.__h36===tk).then(v=>v||el.__h36!==tk?v:no('沒有畫出來')).catch(e=>el.__h36===tk?no(e):0)}catch(e){return no(e)}}
function hookFirst(k){const N=window.MENU34;if(!N||!N.paint){if(k<60)setTimeout(()=>hookFirst(k+1),100);return}if(N.paint.__h36p)return;const _p=N.paint,f=function(el,name,o){if(el&&el.classList&&el.classList.contains('f34bg')&&o&&o.key==='n34cas'){const a=arguments;return firstPaint(el,()=>_p.apply(N,a))}return _p.apply(this,arguments)};f.__t36=_p.__t36;f.__h36p=1;N.paint=f}
hookFirst(0);
// 開著的時候時段變了也跟著換
const firstTick=()=>{try{document.querySelectorAll('.f34bg').forEach(el=>{if(el.isConnected&&el.__h36&&el.parentElement.dataset.h36!==phase())firstPaint(el,()=>0)})}catch(e){}};addEventListener('tod36',firstTick);setInterval(()=>{if(!document.hidden)firstTick()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(firstTick,400)});
/* ---------- 樣式 ---------- */
{const st=document.createElement('style');st.id='hm36css';st.textContent=`
#hm36{position:absolute;inset:0;display:none;overflow:hidden;contain:strict}
body[data-scr="title"].hm36on #hm36{display:block}
body[data-scr="title"].hm36on #sky>:not(#hm36){display:none!important}
#sky #hm36>.s{position:absolute;inset:0}#sky #hm36 svg{position:static;display:block;inset:auto}#sky #hm36 .hm36bg{width:auto;height:auto}
#hm36 i,#hm36 u{position:absolute;display:block;pointer-events:none;will-change:transform,opacity}
#hm36 i svg{width:100%;height:100%}
#hm36 .t{background:${uri(TWK('#DCE6FF'))} center/100% 100% no-repeat;animation:hm36t 4s ease-in-out infinite}#hm36 .t1{background-image:${uri(TWK('#FFEFB8'))}}
#hm36 .f{transform-origin:0 50%;animation:hm36f 2.800s ease-in-out infinite;background:center/100% 100% no-repeat}
#hm36 .night .f1{background-image:${uri(FLAG(1,'night'))}}#hm36 .night .f2{background-image:${uri(FLAG(2,'night'))}}#hm36 .day .f1{background-image:${uri(FLAG(1,'day'))}}#hm36 .day .f2{background-image:${uri(FLAG(2,'day'))}}
#hm36 .dawn .f1{background-image:${uri(FLAG(1,'dawn'))}}#hm36 .dawn .f2{background-image:${uri(FLAG(2,'dawn'))}}#hm36 .dusk .f1{background-image:${uri(FLAG(1,'dusk'))}}#hm36 .dusk .f2{background-image:${uri(FLAG(2,'dusk'))}}
#hm36 .y{border-radius:50%;background:radial-gradient(circle,#FDFFE0 0 10%,rgba(240,255,150,.6) 20%,rgba(240,255,150,.16) 46%,rgba(240,255,150,0) 68%);animation:hm36y 8s ease-in-out infinite}
#hm36 .day .y{background:radial-gradient(circle,#FFFFFF 0 9%,rgba(255,240,180,.62) 20%,rgba(255,236,170,.16) 46%,rgba(255,236,170,0) 68%)}
#hm36 .dawn .y{background:radial-gradient(circle,#FFFFFF 0 9%,rgba(255,226,214,.62) 20%,rgba(255,214,204,.16) 46%,rgba(255,214,204,0) 68%)}
#hm36 .dusk .y{background:radial-gradient(circle,#FFFBE0 0 10%,rgba(255,226,130,.62) 20%,rgba(255,206,110,.17) 46%,rgba(255,206,110,0) 68%)}
#hm36 .w{will-change:auto;animation:hm36w .9s ease-out both}
#hm36 .c{animation:hm36c 60s ease-in-out infinite alternate}
#hm36 u{height:2.500px;border-radius:2px;background:linear-gradient(270deg,rgba(255,255,255,0),#FFFFFF);opacity:0;animation:hm36s 13s linear 3s infinite}
@keyframes hm36t{0%,100%{opacity:.35;transform:scale(.72)}50%{opacity:1;transform:scale(1)}}
@keyframes hm36f{0%,100%{transform:skewY(-5deg)}50%{transform:skewY(8deg) scaleX(.86)}}
@keyframes hm36y{0%,100%{transform:translate(0,0);opacity:.9}28%{transform:translate(9px,-14px);opacity:.35}55%{transform:translate(-7px,-24px);opacity:1}80%{transform:translate(-13px,-8px);opacity:.45}}
@keyframes hm36c{from{transform:translateX(-14px)}to{transform:translateX(20px)}}
@keyframes hm36s{0%{opacity:0;transform:rotate(158deg) translateX(0)}1%{opacity:1}6.500%{opacity:.9}9%,100%{opacity:0;transform:rotate(158deg) translateX(210px)}}
@keyframes hm36w{0%{opacity:0}30%{opacity:.85}45%{opacity:.5}100%{opacity:1}}
#hm36 .lt i,#hm36 .lt u,body.lite #hm36 i,body.lite #hm36 u{animation:none!important}
@media (prefers-reduced-motion:reduce){#hm36 i,#hm36 u{animation:none!important}}
${Object.keys(PAL).map(k=>`html[data-hm36=${k}]{background:${PAL[k].front[1]}!important}`).join('')}
/* 新玩家的兩個畫面：還沒畫好前先是夜空的顏色；影子畫在背景裡；手機直放的主角和小寵物縮到兩個都放得下 */
${Object.keys(PAL).map(k=>`.f34.h36f[data-h36=${k}] .f34bg{background:linear-gradient(180deg,${PAL[k].sky[0][1]},${PAL[k].sky[2][1]} 58%,${PAL[k].hillH[0]} 62%,${PAL[k].slope[2][1]})}`).join('')}
.f34.h36f .f34bg{position:fixed!important;inset:0 0 calc(-1*var(--sbleed,0px))!important;border-radius:0;overflow:hidden;box-shadow:none}.f34.h36f .f34bg::after{display:none}.f34.h36f .herocard::before{display:none}
@media (orientation:landscape) and (min-height:521px){.f34.h36f .f34h i{position:relative;top:${PDN}px}}
@media (orientation:portrait) and (max-width:600px){.f34.h36f .f34h span{height:min(100%,44vh,68vw)}.f34.h36f .f34h i{height:min(56%,24vh,34vw)}}
/* 城堡已經畫在背景裡；腳下的光和影子也是 */
.title .art svg.castleback.hm36c,body.hm36on .title .art .glowstage,body.hm36on .title .art::after{display:none!important}
/* 三顆按鈕：底不透明，字跟其他的字同一套 */
.title.h28 .tiles>.tile.tile{background:linear-gradient(180deg,#664DC4,#45309D)!important;font-family:var(--cjk)!important;font-weight:400!important}
.title.h28 .tiles>#quest.tile.qdone{background:linear-gradient(180deg,#42917A,#2A6D5B)!important}
.title.h28 .tiles>.tile.tile .tlab{font-family:var(--cjk)!important;font-weight:400!important;letter-spacing:.04em}
`;document.head.appendChild(st)}
window.HOME36={v:2,paint,scene,measure,phase,state:M,PAL,liveHTML,winHTML,firstO,firstQ};
soon();
}catch(e){console.log('n36b_home',e);window.__hm36err=String(e&&e.stack||e)}}).toString()+')()')})();
