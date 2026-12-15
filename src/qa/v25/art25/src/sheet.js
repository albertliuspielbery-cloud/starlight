// 樣張總表：node qa/v25/art25/src/sheet.js [輸出檔名]（不開瀏覽器，用 rsvg-convert）—— 2026-12-03 星光工作室 Starlight Studio
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const W={};const src=fs.readFileSync(path.join(__dirname,'art25.js'),'utf8');new Function('window',src)(W);
const A=W.G25ART,T=W.G25TUB;
const inl=(s,x,y,w,h)=>{const m=s.trim().match(/^<svg\b([^>]*)>([\s\S]*)<\/svg>$/);const vb=(m[1].match(/viewBox="([^"]+)"/)[1]).split(/\s+/).map(Number);
 const k=Math.min(w/vb[2],h/vb[3]),ox=x+(w-vb[2]*k)/2-vb[0]*k,oy=y+(h-vb[3]*k)/2-vb[1]*k;return `<g transform="translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${k.toFixed(4)})">${m[2]}</g>`};
// 浴缸一角（跟 m9zr 一樣大：小鴨 s=1 寬約 64）
const duck=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-24 4 Q-26 -6 -16 -6 Q-6 -2 4 -4 Q2 -16 10 -22 Q22 -28 28 -16 Q32 -6 24 0 Q30 4 28 12 Q22 22 0 22 Q-20 22 -24 4Z" fill="#FFD84A"/><path d="M26 -14 Q38 -14 38 -9 Q34 -5 26 -7Z" fill="#FF9A3C"/><circle cx="18" cy="-15" r="2.6" fill="#3A2A5C"/></g>`;
const tub=()=>`<svg viewBox="0 0 260 150"><rect x="0" y="0" width="260" height="150" rx="14" fill="#EAF6FF"/><rect x="10" y="70" width="240" height="70" rx="10" fill="#9FD8FF"/>${duck(48,74)}${T.bt25_dino(128,72,1)}${T.bt25_boat(206,72,1)}<path d="M6 96 H254 Q250 142 220 146 H40 Q10 142 6 96Z" fill="#FFFFFF"/><rect x="2" y="90" width="256" height="10" rx="5" fill="#FFFFFF"/><path d="M12 96 H248" stroke="#E6F2FF" stroke-width="2"/></svg>`;
const doorDemo=()=>{const b=A.door25_back(),f=A.door25_front();const bun=`<g transform="translate(26 30) scale(.36)"><ellipse cx="36" cy="26" rx="10" ry="23" fill="#F6F2FF"/><ellipse cx="64" cy="26" rx="10" ry="23" fill="#F6F2FF"/><ellipse cx="36" cy="28" rx="4.5" ry="15" fill="#FFC9DE"/><ellipse cx="64" cy="28" rx="4.5" ry="15" fill="#FFC9DE"/><circle cx="50" cy="64" r="30" fill="#F6F2FF"/><ellipse cx="40" cy="60" rx="4" ry="5" fill="#3A2A5C"/><ellipse cx="60" cy="60" rx="4" ry="5" fill="#3A2A5C"/><ellipse cx="32" cy="70" rx="5" ry="3.2" fill="#FF8FAB" opacity=".55"/><ellipse cx="68" cy="70" rx="5" ry="3.2" fill="#FF8FAB" opacity=".55"/><path d="M46 71 Q50 75 54 71" fill="none" stroke="#3A2A5C" stroke-width="2" stroke-linecap="round"/></g>`;
 return `<svg viewBox="0 0 60 80">${inl(b,0,0,60,80)}${bun}${inl(f,0,0,60,80)}</svg>`};
const items=[
 ['rm25_rainbow','第5章 彩虹窗邊吊飾',()=>A.rm25_rainbow()],
 ['rm25_cloudlamp','第7章 雲朵小夜燈',()=>A.rm25_cloudlamp()],
 ['rm25_tools','第11章 小小工具架',()=>A.rm25_tools()],
 ['rm25_taiwan','第12章 台灣島掛畫',()=>A.rm25_taiwan()],
 ['rm25_suitcase','第13章 旅行小皮箱',()=>A.rm25_suitcase()],
 ['rm25_moodpot','第14章 心情小花盆',()=>A.rm25_moodpot()],
 ['rm25_starmobile','第15章 星星吊飾',()=>A.rm25_starmobile()],
 ['rm25_pool48','第48章大獎 泳池小鴨水晶球',()=>A.rm25_pool48()],
 ['bt25_dino','第16章 恐龍噴水玩具',()=>A.bt25_dino()],
 ['bt25_boat','第17章 小船玩具',()=>A.bt25_boat()],
 ['tub','浴缸裡（左邊是原本的小鴨）',tub,2],
 ['pc25_box','明信片盒（還沒有）',()=>A.pc25_box(0,0)],
 ['pc25_box','明信片盒（有明信片）',()=>A.pc25_box(0,3)],
 ['door25','門框＋客人探頭',doorDemo],
 ['ans_panda','答案卡 熊貓',()=>A.ans_panda()],
];
const CW=200,IMG=150,COLS=8,PAD=20,LH=34;
const cells=[];let c=0,r=0;items.forEach(it=>{const span=it[3]||1;if(c+span>COLS){c=0;r++}cells.push({it,c,r,span});c+=span});const ROWS=r+1;
const blockH=ROWS*(IMG+LH+16)+20;
function block(y0,bg,tc,title){let s=`<rect x="0" y="${y0}" width="${COLS*CW+PAD*2}" height="${blockH+40}" fill="${bg}"/><text x="${PAD}" y="${y0+30}" font-size="20" fill="${tc}" font-family="Noto Sans CJK TC" font-weight="bold">${title}</text>`;
 cells.forEach(({it,c,r,span})=>{const x=PAD+c*CW,y=y0+44+r*(IMG+LH+16);const w=CW*span-10;
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${IMG+LH}" rx="14" fill="${tc==='#fff'?'#ffffff10':'#ffffff'}" opacity="${tc==='#fff'?1:.75}"/>`;
  s+=inl(it[2](),x+8,y+6,w-16,IMG-8);
  s+=`<text x="${x+w/2}" y="${y+IMG+22}" font-size="15" text-anchor="middle" fill="${tc}" font-family="Noto Sans CJK TC">${it[1]}</text>`});return s}
// 小尺寸（房間裡實際大小 48px）放在房間粉紅牆上
const small=y0=>{let s=`<rect x="0" y="${y0}" width="${COLS*CW+PAD*2}" height="120" fill="#FBD9E4"/><rect x="0" y="${y0+84}" width="${COLS*CW+PAD*2}" height="36" fill="#E2B07E"/><text x="${PAD}" y="${y0+26}" font-size="18" fill="#7A4A6A" font-family="Noto Sans CJK TC" font-weight="bold">房間裡的實際大小（約 48px，放在粉紅牆和木架上）</text>`;
 ['rm25_rainbow','rm25_cloudlamp','rm25_tools','rm25_taiwan','rm25_suitcase','rm25_moodpot','rm25_starmobile','rm25_pool48','bt25_dino','bt25_boat','pc25_box'].forEach((id,i)=>{s+=inl(id==='pc25_box'?A.pc25_box(0,2):A[id](),PAD+380+i*100,y0+38,48,48)});return s};
const Wd=COLS*CW+PAD*2;const H0=60;
let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${Wd}" height="${H0+2*(blockH+40)+120}" viewBox="0 0 ${Wd} ${H0+2*(blockH+40)+120}"><rect width="100%" height="100%" fill="#fff"/>
<text x="${PAD}" y="38" font-size="24" font-family="Noto Sans CJK TC" font-weight="bold" fill="#3A2A5C">星光小冒險 2.5 禮物美術樣張（ART25）　2026-12-03　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）</text>`;
svg+=block(H0,'#FFF6FB','#3A2A5C','淺色背景');svg+=block(H0+blockH+40,'#2B2152','#fff','深色背景');svg+=small(H0+2*(blockH+40));svg+='</svg>';
const out=process.argv[2]||path.join(__dirname,'..','sheet_art25.png');
fs.writeFileSync(out.replace(/\.png$/,'.svg'),svg);
execFileSync('rsvg-convert',['-o',out,out.replace(/\.png$/,'.svg')]);console.log('ok',out);
