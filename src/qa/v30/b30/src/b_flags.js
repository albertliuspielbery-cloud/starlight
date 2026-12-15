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
