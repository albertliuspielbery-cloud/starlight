/* ================= 3.2 第十二季「身體小博士」場景升級（n32e5_scene12.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 用 A31 的升級工具 n31d3_scene.js（SCN31），這個檔只寫設定，不改 n31d3；做法和 3.1 B31 的 n31d4_scene11.js 一樣（從它複製、換成第十二季的設定）：
 *   遠景空氣感、窗光／太陽的柔光、光束、物體亮暗面和接地陰影、地面質感、每章主題的生活小東西（66 感覺、67 運動、68 吃飯、69 牙齒、70 睡覺）、前景框景（只放在左右上角和左下角，不擋題目、按鈕、主角）。
 * 層的位置：ART32 的 BG66[k] 畫好以後呼叫 window.__b32scan(k, 字串)，這裡數最上層元素，找出地面、遠山、第一個角色、站在地上的大道具，寫進 IDX[k]；
 *   第一個角色前面放 <g/><!--scn31-->：所有霧、柔光、光束、生活小東西都在角色後面（scorder 規則）；角色和角色後面畫的東西原樣接在升級好的背景後面（框景前面）。
 * lite（流暢模式／減少動態）：工具本身不加花紋、遮罩、光束；這裡的小東西只放一半、框景只放上角。SCN31.on=false 整個關掉。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const SCN=window.SCN31;if(!SCN||!SCN.CFG){console.log('n32e5: 沒有 SCN31');return}
const n1=v=>Math.round(v*10)/10;
const LITE=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
window.__b32up=()=>SCN.on!==false&&!LITE();
/* ---------- 1. 數最上層元素，找出各層 ---------- */
const IDX={};
function top(str){const re=/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;let m,dep=0,i=-1,cur=null;const L=[];
 while((m=re.exec(str))){if(m[1]){dep--;if(dep===0&&cur){cur.e=re.lastIndex;L.push(cur);cur=null}continue}
  if(dep===0){i++;cur={i,tag:m[2],a:m[3],s:m.index}}
  if(m[4]){if(dep===0&&cur){cur.e=re.lastIndex;L.push(cur);cur=null}}else dep++}
 return L}
const num=(a,k)=>{const m=a.match(new RegExp('\\s'+k+'="(-?[\\d.]+)"'));return m?+m[1]:NaN};
// 圖層（之後工具能直接吃切好的圖層時，只要改這一段：把「數出來的層號」換成「圖層名字」，下面的設定都用名字 sky／far／gnd／kids／objs，不用動）
//   sky  天空最後一個元素（戶外）          far  地面前一個（遠景空氣感蓋到這裡為止）     gnd  地面那一塊
//   kids 第一個角色（有會眨的眼睛 class="blink"）；所有霧、柔光、光束、生活小東西都放在它前面＝所有角色後面
//   objs 站在地上的大道具（有接地陰影；白紙、畫布、白板、樂譜這類偏白的不算，不加明暗）     kb  每個角色大概的範圍（小東西、框景避開角色用）
const isLight=c=>{const m=/^#([0-9A-F]{2})([0-9A-F]{2})([0-9A-F]{2})$/i.exec(c);return !!m&&[1,2,3].every(i=>parseInt(m[i],16)>=0xE6)};
// 大場景變快（n31d3 的 <!--scn31--> 記號）：第一個角色前面放一個空的 <g/>＋記號；角色和角色後面畫的東西不解析、不量，原樣接在升級好的背景後面（框景前面）。
//   所以 kids＝那個空的 <g/>（背景最後一個元素），光束、近景明暗、生活小東西都插在它前面＝所有角色後面。SCN31.on=false 時工具會把記號拿掉。
window.__b32scan=function(k,str,W,H,nk){if(SCN.on===false||!SCN.CFG[k]||!SC32[k])return;try{const L=top(str);const o={kb:[]};const CUT=SCN.CUT||'<!--scn31-->';
 const isG=e=>{if(e.tag==='rect'){const x=num(e.a,'x'),y=num(e.a,'y'),h=num(e.a,'height');return x<=-300&&y>=H*.26&&y+h>=H-2}
  if(e.tag==='path'){const m=e.a.match(/\sd="M-400 [^"]*V(-?[\d.]+) H-400Z"/);return !!m&&+m[1]>=H-1}return false};
 const isKid=e=>{const t=str.slice(e.s,e.e);return t.indexOf('class="blink"')>=0||t.indexOf('a31xhd')>=0||t.indexOf('b32k0')>=0};
 let fk=-1;L.forEach(e=>{if(!isKid(e))return;if(fk<0)fk=e.i;const t=str.slice(e.s,Math.min(e.e,e.s+400));const m=t.match(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\)(?: scale\(([\d.]+)\))?/);
  if(m){const x=+m[1],y=+m[2],sc=m[3]?+m[3]:1;o.kb.push([x+12*sc,y+8*sc,x+88*sc,y+98*sc])}});
 const BGL=fk<0?L:L.slice(0,fk);o.n=fk<0?L.length:fk+1;
 const g=BGL.find(e=>e.i>0&&isG(e));if(g)o.gnd=g.i;
 const hill=BGL.find(e=>e.tag==='path'&&/\sd="M-400 /.test(e.a)&&(!g||e.i<g.i));if(hill){o.sky=hill.i-1;o.farA=g?g.i-1:hill.i}
 if(fk>=0)o.kids=fk;
 // 打光遮罩只用在不會動的東西：有 class（動畫、角色）的不算；白紙、畫布、白板、螢幕、樂譜（大塊淺色長方形）也不算
 if(g&&fk>=0){const ob=BGL.filter(e=>{if(!(e.i>g.i&&e.tag==='g'&&/transform="translate\(/.test(e.a)&&e.e-e.s>900))return false;const t=str.slice(e.s,e.e);
   if(t.indexOf('class=')>=0)return false;
   if(!/fill="#3A2A5A" opacity="0?\.1[4-8]"/.test(t))return false;const fs=t.match(/fill="#[0-9A-Fa-f]{6}"/g)||[];const lt=fs.filter(f=>isLight(f.slice(6,13))).length;if(lt/Math.max(1,fs.length)>=.22)return false;
   const big=(t.match(/<rect[^>]*>/g)||[]).some(x=>{const f=x.match(/fill="(#[0-9A-Fa-f]{6})"/);return !!f&&isLight(f[1])&&num(x,'width')>=24&&num(x,'height')>=14});return !big});
  o.objs=ob.sort((a,b)=>(b.e-b.s)-(a.e-a.s)).slice(0,5).map(e=>e.i).sort((a,b)=>a-b)}
 // 闖關畫面（.rd40sbg，大小＝SCN31.lastStage）：框景要避開上面的題目列和幫手頭像（約 150px）。加一個註解讓快取分開。
 let stg=false;try{stg=S.screen==='stage'||!!(SCN.lastStage&&SCN.lastStage[0]===W&&SCN.lastStage[1]===H)}catch(e){}o.stage=stg;o.nk=!!nk;   // nk：故事用，不放小朋友；左下角前景也不放（主角站在那裡）
 IDX[k]=o;const pre=stg?'<!--b32stage-->':'';
 return fk<0?(pre?pre+str:undefined):pre+str.slice(0,L[fk].s)+'<g/>'+CUT+str.slice(L[fk].s)}catch(e){console.log('b32scan',k,e)}};
// 這一塊（x0,y0,x1,y1）有沒有碰到角色
const hitKid=(k,b)=>(IDX[k]&&IDX[k].kb||[]).some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);
/* ---------- 2. 小幫手 ---------- */
const E=(x,y,rx,ry,f,ex='')=>`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${f}"${ex}/>`;
const C=(x,y,r,f,ex='')=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${f}"${ex}/>`;
const R=(x,y,w,h,f,rx=0,ex='')=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}"${rx?` rx="${n1(rx)}"`:''} fill="${f}"${ex}/>`;
const P=(d,f,ex='')=>`<path d="${d}" fill="${f}"${ex}/>`;
const SL=(d,c,w,ex='')=>`<path d="${d}" stroke="${c}" stroke-width="${n1(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"${ex}/>`;
const G=(x,y,k,inner)=>`<g transform="translate(${n1(x)} ${n1(y)}) scale(${n1(k*100)/100})">${inner}</g>`;   // 小東西都畫在 (0,0)＝腳底中間、約 40 單位高
const SH=(rx,ry=3.6)=>E(0,1,rx,ry,'#2A1A4A',' opacity=".18"');
const HI=(x,y,rx,ry)=>E(x,y,rx,ry,'#FFFFFF',' opacity=".5"');
const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+n1(x+q*Math.cos(a))+' '+n1(y+q*Math.sin(a))}return d+'Z'};
/* ---------- 3. 每章的生活小東西（腳底在 0,0，約 40 單位高）：66 感覺、67 運動、68 吃飯、69 牙齒、70 睡覺 ---------- */
// 籃子（近看要看得出是籃子：跟木地板分得開的顏色、深色的邊、編織紋）；東西先畫、籃子後畫
const BK=(c,e)=>P('M-19 -13 H19 Q18 -5 15 0 Q0 2 -15 0 Q-18 -5 -19 -13Z',c)+SL('M-18 -8 Q0 -6 18 -8 M-16.6 -4 Q0 -2 16.6 -4',e,.9)+[-10,-3.4,3.4,10].map(a=>SL(`M${a} -12 L${n1(a*.84)} 0`,'#FFFFFF',.9,' opacity=".5"')).join('')+R(-21,-15.6,42,4.6,e,2.3)+R(-19.6,-15,39.2,1.5,'#FFFFFF',.8,' opacity=".45"');
const O={
 senseBox:()=>SH(18)+R(-16,-24,32,24,'#FFB8CC',4)+R(-16,-24,32,6,'#FF9AB8',3)+C(0,-12,6,'#7A4A6A')+P('M-6 -12 Q-2 -6 0 -12 Q2 -6 6 -12 Q6 -18 0 -18 Q-6 -18 -6 -12Z','#C8A8E8')+P(star(10,-19,2.4),'#FFFFFF'),
 smellVase:()=>SH(12,3)+P('M-7 0 Q-10 -10 -5 -16 H5 Q10 -10 7 0Z','#BFE6FA')+[[-5,-30,'#FF8FB8'],[1,-34,'#FFCB4D'],[6,-28,'#FFFFFF']].map(([x,y,c])=>SL(`M${x*.4} -16 L${x} ${y}`,'#5FB86A',1.2)+C(x,y,4,c)+C(x,y,1.4,'#FFE08A')).join('')+HI(-4,-8,1,3),
 tambBell:()=>SH(18,3)+E(-6,-6,11,5,'#FFE8C8')+E(-6,-6,11,5,'none',' stroke="#E8A860" stroke-width="2.4"')+[0,1,2,3].map(i=>C(-6+10*Math.cos(i*1.6),-6+4*Math.sin(i*1.6),1.6,'#FFCB4D')).join('')+P('M10 0 Q9 -8 14 -10 Q19 -8 18 0Z','#FFD24D')+C(14,1,1.4,'#E89A2A'),
 fruitBasket:()=>SH(22)+[[-10,'#FFA040'],[0,'#FFA040'],[10,'#FFCB4D'],[-5,'#FF8A80'],[5,'#FFA040']].map(([x,c],i)=>C(x,-17-(i>2?6:0),5,c)+HI(x-1.6,-19-(i>2?6:0),1.4,.9)).join('')+BK('#8EC8F4','#4E8ED0'),
 bottleTowel:()=>SH(20,3)+R(-16,-8,22,8,'#FFB8CC',3)+R(-16,-4,22,2,'#FFFFFF',1)+R(8,-24,9,24,'#7EC6F0',3)+R(9,-28,7,5,'#5AA0D8',2)+HI(10,-18,1,4),
 jumpRope:()=>SH(18,3)+E(0,-3,14,5,'none',' stroke="#FF8FB8" stroke-width="2.4"')+E(0,-3,9,3,'none',' stroke="#FF8FB8" stroke-width="2.4"')+R(-20,-8,4,10,'#FFCB4D',2)+R(16,-6,4,10,'#FFCB4D',2),
 ballSmall:()=>SH(11,2.6)+C(0,-10,10,'#FF8A80')+P('M-10 -10 Q0 -4 10 -10 Q0 -16 -10 -10Z','#FFFFFF')+HI(-4,-15,3,1.6),
 ballBasket:()=>SH(22)+P('M-20 -16 H20 L16 0 H-16Z','#C8B8E8')+SL('M-18 -8 H18','#A898D8',1.6)+C(-9,-20,8,'#FF8A80')+C(6,-22,9,'#FFCB4D')+C(-1,-28,7,'#8ED27A')+C(14,-17,6,'#7EC6F0'),
 lunchBox:()=>SH(18,3)+R(-16,-12,32,12,'#8ED2C8',3)+R(-16,-14,32,5,'#6CBEB2',2)+SL('M-4 -16 Q0 -20 4 -16','#5AA89A',1.6)+P(star(0,-6,3),'#FFFFFF'),
 cupNapkin:()=>SH(16,3)+P('M-16 0 L-12 -6 H4 L8 0Z','#FFC8D4')+P('M2 0 L1 -14 H11 L10 0Z','#FFFFFF')+R(1.4,-11,9,5,'#9AD8F6',1)+E(-6,-4,4,1.4,'#FFFFFF',' opacity=".7"'),
 fruitBowl:()=>SH(16,3)+P('M-14 -6 Q0 6 14 -6Z','#FFE0A8')+C(-6,-9,4,'#FF6A5A')+C(1,-11,4,'#8ED27A')+C(7,-9,4,'#FFCB4D')+P('M-1 -15 q2 -3 4 -2','none',' stroke="#5FB86A" stroke-width="1.2"'),
 vegBasket:()=>SH(22)+C(-10,-18,5,'#6CC46A')+C(-4,-20,5,'#5DAA5A')+P('M4 -12 L12 -28 L14 -12Z','#FF9A4A')+SL('M12 -28 l-2 -5 M12 -28 l3 -4','#5FB86A',1.4)+C(-14,-16,4,'#FF6A5A')+BK('#FF9EB8','#E0708E'),
 toothCup:()=>SH(10,2.6)+R(-6,-12,12,12,'#B8A4F4',3)+R(-4,-26,2.6,16,'#FF9AB8',1.2)+R(-4.6,-30,3.8,5,'#FFFFFF',1)+R(1.4,-24,2.6,14,'#7EC6F0',1.2)+R(.8,-28,3.8,5,'#FFFFFF',1),
 duckToy:()=>SH(12,2.6)+E(0,-6,9,6,'#FFD84A')+C(6,-13,5,'#FFD84A')+P('M10 -13 l5 1 l-5 2z','#FF9A4A')+C(7,-14.4,.9,'#2A1E36')+E(-3,-6,4,2.4,'#FFE88A'),
 slippers:()=>SH(18,3)+E(-8,-3,9,4,'#FFC8DA')+E(10,-1,9,4,'#FFC8DA')+P('M-15 -4 Q-8 -11 -1 -4Z','#FFFFFF')+P('M3 -2 Q10 -9 17 -2Z','#FFFFFF'),
 towelBasket:()=>SH(22)+P('M-20 -20 L-24 0 H24 L20 -20Z','#E8C890')+R(-16,-28,14,10,'#FFB8CC',3)+R(0,-30,14,12,'#BFE6FA',3)+R(-6,-36,14,9,'#FFE08A',3),
 plushBunny:()=>SH(14,3)+E(0,-8,9,8,'#FFFFFF')+E(-7,-2.4,5.4,3.4,'#FFF2F6')+E(7,-2.4,5.4,3.4,'#FFF2F6')+E(-9,-10,3,5.4,'#FFF2F6',' transform="rotate(28 -9 -10)"')+E(9,-10,3,5.4,'#FFF2F6',' transform="rotate(-28 9 -10)"')+E(-4,-28,2.6,8,'#FFFFFF')+E(4,-28,2.6,8,'#FFFFFF')+E(-4,-28,1.2,5,'#FFC8D4')+E(4,-28,1.2,5,'#FFC8D4')+C(0,-18,7,'#FFFFFF')+C(-2.4,-19,.9,'#2A1E36')+C(2.4,-19,.9,'#2A1E36')+E(0,-16,1.6,1,'#FF9AB0'),
 bookStack:()=>SH(16,3)+R(-14,-6,28,6,'#7EC6F0',1.5)+R(-12,-12,26,6,'#FF9AB8',1.5)+R(-13,-18,24,6,'#FFCB4D',1.5)+P(star(0,-15,2),'#FFFFFF'),
 moonPillow:()=>SH(16,3)+P('M-12 -24 a14 14 0 1 0 14 22 a12 12 0 1 1 -14 -22z','#FFE6A0')+C(-2,-10,1.4,'#F2C860')+C(4,-16,1,'#F2C860'),
 pillowStack:()=>SH(22)+R(-20,-10,40,10,'#B8A4F4',5)+R(-18,-20,36,10,'#FFC8DA',5)+R(-16,-30,32,10,'#BFE6FA',5)+P(star(0,-25,3),'#FFFFFF')};
// 戶外：遠遠的小鎮（低低的公寓、水塔、小廟的屋頂），放在天空後面、山的前面，從小山上面露出來，再被空氣感蓋淡
const town=({W,H,T,horizon,lite},seed)=>{let x=-W*.3,g='',w2='';let q=seed>>>0||1;const r=()=>{q^=q<<13;q>>>=0;q^=q>>17;q^=q<<5;q>>>=0;return (q%1000)/1000};const base=horizon-T(48);
 while(x<W*1.3){const w=T(20+r()*28),h=T(14+r()*34),k=r();
  if(k<.12)g+=`<path d="M${n1(x)} ${n1(base+T(20))} V${n1(base-h*.6)} H${n1(x+w)} V${n1(base+T(20))}Z M${n1(x-T(4))} ${n1(base-h*.6)} Q${n1(x+w/2)} ${n1(base-h*.6-T(10))} ${n1(x+w+T(4))} ${n1(base-h*.6)}Z"/>`;
  else{g+=`<rect x="${n1(x)}" y="${n1(base-h)}" width="${n1(w)}" height="${n1(h+T(22))}"/>`;if(k>.7)g+=`<rect x="${n1(x+w*.6)}" y="${n1(base-h-T(7))}" width="${T(6)}" height="${T(7)}"/>`;
   if(!lite)for(let j=0;j<2;j++)w2+=`<rect x="${n1(x+w*(.2+j*.4))}" y="${n1(base-h+T(4))}" width="${T(3)}" height="${T(3)}"/>`}
  x+=w+T(3+r()*12)}
 return `<g fill="#A6B4DA" opacity=".72">${g}</g>`+(w2?`<g fill="#FFFFFF" opacity=".45">${w2}</g>`:'')};
// 沙地院子：小石子、腳印般的小點（近的大、清楚，遠的小、淡）
const pebbles=({W,H,T,horizon,lite},seed)=>{let q=seed>>>0||1;const r=()=>{q^=q<<13;q>>>=0;q^=q>>17;q^=q<<5;q>>>=0;return (q%1000)/1000};let d1='',d2='';const n=lite?60:140;
 for(let i=0;i<n;i++){const t=Math.pow(r(),.8),y=horizon+T(6)+t*(H-horizon),x=(-.2+r()*1.4)*W,rx=T(1+t*3.4),ry=rx*.55;const e=`M${n1(x-rx)} ${n1(y)}a${n1(rx)} ${n1(ry)} 0 1 0 ${n1(rx*2)} 0a${n1(rx)} ${n1(ry)} 0 1 0 ${n1(-rx*2)} 0Z`;if(r()<.6)d1+=e;else d2+=e}
 return `<path d="${d1}" fill="#B89A70" opacity=".4"/><path d="${d2}" fill="#FFFFFF" opacity=".5"/>`};
// 草地最前面：大一點的草叢（近的大），放在角色後面
const nearGrass=({W,H,T,lite},seed)=>{let q=seed>>>0||1;const r=()=>{q^=q<<13;q>>>=0;q^=q>>17;q^=q<<5;q>>>=0;return (q%1000)/1000};let d1='',d2='';const n=lite?10:24;
 for(let i=0;i<n;i++){const x=(-.1+r()*1.2)*W,y=H*(.86+r()*.14),h=T(14+r()*14),w=T(4);const p=`M${n1(x-w)} ${n1(y)}q${n1(-w*.3)} ${n1(-h*.5)} ${n1(-w*1.2)} ${n1(-h*.85)}M${n1(x)} ${n1(y)}q${n1(w*.2)} ${n1(-h*.6)} ${n1(-w*.2)} ${n1(-h)}M${n1(x+w)} ${n1(y)}q${n1(w*.4)} ${n1(-h*.45)} ${n1(w*1.4)} ${n1(-h*.75)}`;if(r()<.6)d1+=p;else d2+=p}
 return `<path d="${d1}" stroke="#2E8A3E" stroke-width="${T(2)}" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d2}" stroke="#A8E890" stroke-width="${T(1.8)}" fill="none" stroke-linecap="round" opacity=".7"/>`};
// 室內：窗光照在地上的光斑（窗格的形狀，往遠離窗戶那邊斜）
const spots=({W,H,T,lite},L,fy)=>{const dir=L.from==='tl'?1:-1,x0=L.fx*W+dir*T(40),y0=fy*H+T(18);let g='';
 g+=`<path d="M${n1(x0-dir*T(10))} ${n1(y0-T(8))} l${n1(dir*T(120))} 0 l${n1(dir*T(110))} ${T(96)} l${n1(-dir*T(120))} 0Z" fill="#FFF4C8" opacity="${lite?.16:.24}"/>`;
 [[0,0],[1,0],[0,1],[1,1]].forEach(([a,b])=>{const x=x0+dir*(a*T(54)+b*T(46)),y=y0+b*T(42);g+=`<path d="M${n1(x)} ${n1(y)} l${n1(dir*T(48))} 0 l${n1(dir*T(40))} ${T(36)} l${n1(-dir*T(48))} 0Z" fill="#FFFBE6" opacity="${lite?.34:.55}"/>`});
 return `<g>${g}</g>`};
/* ---------- 4. 前景框景（左右上角、左下角）：要在 iPad 整張畫面（只看得到中間 72%）也看得出來，大小照 river53 的樹枝、蘆葦 ---------- */
const drape=(W,H,T,side,c1,c2,tie,hf=.5,wf=.2)=>{const x0=side<0?-T(10):W+T(10),d=side<0?1:-1,X=v=>n1(x0+d*v);const w=W*wf+T(14),h=H*hf;
 let s=P(`M${X(0)} ${n1(-T(4))} H${X(w)} Q${X(w*.78)} ${n1(h*.36)} ${X(w*.58)} ${n1(h*.62)} Q${X(w*.68)} ${n1(h*.8)} ${X(w*.34)} ${n1(h)} L${X(0)} ${n1(h)}Z`,c1);
 [.2,.38,.56,.74].forEach(f=>{s+=SL(`M${X(w*f)} 0 Q${X(w*f-T(6))} ${n1(h*.34)} ${X(w*(f*.5+.3))} ${n1(h*.6)}`,c2,T(3),' opacity=".5"')+SL(`M${X(w*f+T(6))} 0 Q${X(w*f)} ${n1(h*.3)} ${X(w*(f*.5+.34))} ${n1(h*.55)}`,'#FFFFFF',T(1.6),' opacity=".28"')});
 s+=P(`M${X(-T(4))} ${n1(-T(4))} H${X(w+T(6))} V${n1(T(16))} Q${X(w*.5)} ${n1(T(26))} ${X(-T(4))} ${n1(T(16))}Z`,c2,' opacity=".9"');   // 上面的布幔邊
 s+=R(Math.min(+X(w*.44),+X(w*.72)),h*.6-T(4),w*.28,T(8),tie,T(4))+C(+X(w*.58),h*.62+T(10),T(4.4),tie)+SL(`M${X(w*.58)} ${n1(h*.62+T(13))} v${T(10)}`,tie,T(2));return s};
const leafy=(W,H,T,side,c1,c2,c3)=>{const x0=side<0?W*.06:W*.94,d=side<0?1:-1;let s=SL(`M${n1(x0-d*T(40))} ${n1(-T(10))} q${n1(d*T(70))} ${T(34)} ${n1(d*T(170))} ${T(52)}`,'#7A5236',T(7));
 [[14,8,-30],[40,18,-10],[66,28,8],[92,36,22],[118,44,34],[140,50,46],[28,24,40],[78,40,56],[110,52,64]].forEach(([u,v,a],i)=>{const cx=x0+d*T(u-20),cy=T(v+10);
  s+=E(cx,cy,T(10),T(19),[c1,c2,c3][i%3],` transform="rotate(${d*a} ${n1(cx)} ${n1(cy)})"`)+SL(`M${n1(cx)} ${n1(cy-T(12))} V${n1(cy+T(12))}`,'#FFFFFF',T(1),` opacity=".3" transform="rotate(${d*a} ${n1(cx)} ${n1(cy)})"`)});return s};
const bushC=(x,y,T)=>E(x,y-T(4),T(44),T(16),'#2E6E3A')+E(x-T(24),y-T(16),T(22),T(18),'#3A8A4A')+E(x+T(18),y-T(20),T(24),T(20),'#357F46')+E(x-T(2),y-T(28),T(18),T(14),'#4A9A58')+
 [[-30,-22,'#FFD24D'],[20,-30,'#FF8FB8'],[-8,-36,'#FFFFFF'],[34,-14,'#B8A4F4']].map(([dx,dy,c])=>C(x+T(dx),y+T(dy),T(4.6),c)+C(x+T(dx),y+T(dy),T(1.8),'#FFB830')).join('');
// 左下角：照章的主題，放在畫面寬 12%～26% 裡沒有角色的地方（都有角色就不放）
const corner=(k,W,H,T,item,kk,out,fxs)=>{for(const fx of fxs||[.17,.21,.25,.29,.33,.13]){const x=fx*W,y=out?H+T(2):H-T(6),hw=T(Math.max(30,22*kk+2));if(hitKid(k,[x-(out?T(60):hw),y-T(70),x+(out?T(34+22*kk):hw),y]))continue;
  return (out?bushC(x-T(26),y+T(4),T):E(x,y-T(2),T(46),T(7),'#2A1A4A',' opacity=".2"'))+G(x+(out?T(12):0),y,kk*T(1),O[item]())}
 return ''};
const pennants=(W,H,T,cs)=>{const x1=W*.32;let s=SL(`M${n1(W*.02)} ${n1(T(6))} Q${n1(W*.16)} ${n1(T(52))} ${n1(x1)} ${n1(T(16))}`,'#C8925A',T(1.8));
 for(let i=0;i<8;i++){const t=(i+.5)/8,x=W*.02+(x1-W*.02)*t,y=(1-t)*(1-t)*T(6)+2*t*(1-t)*T(52)+t*t*T(16);s+=P(`M${n1(x-T(7))} ${n1(y)} L${n1(x+T(7))} ${n1(y)} L${n1(x)} ${n1(y+T(16))}Z`,cs[i%cs.length])}
 [[W*.17,T(70),'#FF8A80'],[W*.2,T(60),'#FFCB4D'],[W*.185,T(84),'#B8A4F4']].forEach(([x,y,c])=>{s+=SL(`M${n1(x)} ${n1(y+T(12))} q${T(4)} ${T(18)} ${T(-3)} ${T(34)}`,'#FFFFFF',T(1))+E(x,y,T(11),T(14),c)+E(x-T(3.6),y-T(5),T(2.6),T(4),'#FFFFFF',' opacity=".55"')});
 return s+leafy(W,H,T,1,'#4FA858','#FF9A4A','#8ED27A')};
const CH={   // d：場景裡的生活小東西；dr：室內布幕顏色（布、皺褶、綁帶）；cn／ck：左下角那一個和大小
 66:{d:['senseBox','smellVase','tambBell'],dr:['#8ED2B8','#5FB096','#FFE08A'],cn:'fruitBasket',ck:1.6},
 67:{d:['bottleTowel','jumpRope','ballSmall'],dr:['#FFB078','#E8884A','#FFFFFF'],cn:'ballBasket',ck:1.8},
 68:{d:['cupNapkin','fruitBowl','lunchBox'],dr:['#FFCB6A','#E8A83A','#FF8A80'],cn:'vegBasket',ck:1.8},
 69:{d:['toothCup','duckToy','slippers'],dr:['#7EC6F0','#4E9ED0','#FFFFFF'],cn:'towelBasket',ck:1.6},
 70:{d:['plushBunny','bookStack','moonPillow'],dr:['#B8A4F4','#8E78D8','#FFE08A'],cn:'pillowStack',ck:1.6}};
/* ---------- 5. 每張的設定（橫放的位置＝畫面比例；直放另外一組，沒有就不放；碰到角色會自己往旁邊挪，挪不開就不放） ----------
 t：room 室內、out 戶外；L：光（fx,fy,from）；fy／pfy：地板線（直放）；beams：光束強度；floor：wood 木地板（有透視）、sand 沙地、grass 草地、tile 磁磚（不加木紋）
 食物滑水道 slide68 是繪本裡的想像畫面，不升級（自己已經有泡泡和亮晶晶）。 */
const SC={
 check66:{ch:66,dl:0,t:'room',fy:.6,pfy:.5,L:{fx:.84,fy:.3,from:'tr'},beams:.08,floor:'wood',pos:[[.6,.72],[.86,.7],[.48,.98]],ppos:[[.36,.62]]},
 sense66:{ch:66,cn:'smellVase',ck:1.7,t:'room',fy:.6,pfy:.5,L:{fx:.14,fy:.3,from:'tl'},beams:.08,floor:'wood',pos:[[.26,.7],[.9,.72],[.52,.98]],ppos:[[.7,.62]]},
 gate66:{ch:66,t:'out',L:{fx:.86,fy:.1,from:'tr'},beams:.08,floor:'sand',hy:.6,far:{seed:661},pos:[[.36,.7],[.62,.72],[.88,.68]]},
 gym67:{ch:67,t:'room',fy:.6,pfy:.5,L:{fx:.86,fy:.3,from:'tr'},beams:.08,floor:'wood',pos:[[.58,.68],[.9,.74],[.46,.98]],ppos:[[.7,.6]]},
 field67:{ch:67,t:'out',L:{fx:.12,fy:.1,from:'tl'},beams:.08,floor:null,hy:.54,far:{seed:671},pos:[[.3,.66],[.54,.64],[.9,.66]]},
 sunny67:{ch:67,t:'out',L:{fx:.84,fy:.12,from:'tr'},beams:.08,floor:'sand',hy:.56,far:{seed:672},pos:[[.42,.7],[.76,.72],[.06,.74]]},
 snack68:{ch:68,t:'room',fy:.6,pfy:.5,L:{fx:.13,fy:.3,from:'tl'},beams:.08,floor:'wood',pos:[[.7,.72],[.84,.98],[.06,.7]],ppos:[[.6,.62]]},
 wash68:{ch:68,t:'room',fy:.58,pfy:.5,L:{fx:.86,fy:.2,from:'tr'},beams:.08,floor:null,pos:[[.24,.7],[.76,.7]],ppos:[[.2,.6]]},
 gate68:{ch:68,t:'out',L:{fx:.82,fy:.14,from:'tr'},beams:.08,floor:'sand',hy:.6,far:{seed:681},pos:[[.5,.72],[.86,.7],[.12,.7]]},
 bath69:{ch:69,t:'room',fy:.62,pfy:.52,L:{fx:.44,fy:.1,from:'tr'},beams:.08,floor:null,nospot:1,pos:[[.4,.72],[.6,.98]],ppos:[[.3,.6]]},
 class69:{ch:69,t:'room',fy:.6,pfy:.5,L:{fx:.86,fy:.3,from:'tr'},beams:.08,floor:'wood',pos:[[.3,.7],[.56,.98],[.06,.72]],ppos:[[.5,.62]]},
 bathN69:{ch:69,t:'room',fy:.62,pfy:.52,L:{fx:.68,fy:.2,from:'tr'},floor:null,nospot:1,pos:[[.4,.72]],ppos:[]},
 night70:{ch:70,pr:0,cfx:[.26,.3],t:'room',fy:.62,pfy:.52,L:{fx:.37,fy:.5,from:'tl'},floor:'wood',nospot:1,glowR:180,pos:[[.6,.74],[.86,.98]],ppos:[[.6,.62]]},
 morning70:{ch:70,pr:0,cfx:[.26,.3],t:'room',fy:.62,pfy:.52,L:{fx:.42,fy:.3,from:'tl'},beams:.08,floor:'wood',pos:[[.6,.74],[.86,.98],[.5,.68]],ppos:[[.6,.62]]},
 cert70:{ch:70,t:'room',fy:.6,pfy:.5,L:{fx:.86,fy:.3,from:'tr'},beams:.08,floor:'wood',pos:[[.3,.7],[.06,.72]],ppos:[[.5,.62]]}};
const SC32=SC;
const I=k=>IDX[k]||{};
const has=v=>v!=null&&v>=0;
// 小東西放的位置：碰到角色就往左右挪一點，挪不開就不放
const placeAt=(k,x,y,w,h,W)=>{for(const dx of [0,.06,-.06,.12,-.12]){const xx=x+dx*W;if(!hitKid(k,[xx-w/2,y-h,xx+w/2,y]))return xx}return null};
function cfg(k,o){const C={light:o.L,glowR:o.glowR||220,hy:o.hy||o.fy||.6,shadowDy:0};
 Object.defineProperty(C,'sky',{enumerable:true,get(){const x=I(k);return o.t==='out'?(has(x.sky)?x.sky:1):(has(x.gnd)?x.gnd:1)}});
 if(o.far)Object.defineProperty(C,'far',{enumerable:true,get(){const x=I(k);if(!has(x.sky)||!has(x.farA))return undefined;
  return {after:x.farA,silAfter:x.sky,sil:'ridge',silC:'#A4B8DE',silA:.85,color:'#E4EEFF',a0:.34,a1:.03,top:0,seed:o.far.seed}}});
 Object.defineProperty(C,'ground',{enumerable:true,get(){const x=I(k);if(!has(x.gnd)||!o.floor)return undefined;
  if(o.floor==='grass')return {idx:x.gnd,tex:null,tufts:{n:240,seed:k.length*7+1,c:['#3A9446','#B4ECA0']}};
  if(o.floor==='sand')return {idx:x.gnd,tex:null,tufts:{n:40,seed:k.length*7+1,c:['#6AAA5A','#C4EEA8']}};
  return {idx:x.gnd,tex:null,persp:{tw:64,a:.2,dJ:3.4,dMax:6,tint:.1,c:'#7A4A22',seed:k.length*5+3}}}});
 Object.defineProperty(C,'objs',{enumerable:true,get(){return I(k).objs||[]}});
 // 光束、近景明暗都在第一個角色前面（＝所有角色後面）
 if(o.beams)Object.defineProperty(C,'beams',{enumerable:true,get(){const x=I(k);return has(x.kids)&&x.kids>0?{after:x.kids-1,n:4,a:o.beams,spread:8}:undefined}});
 Object.defineProperty(C,'near',{enumerable:true,get(){const x=I(k);return has(x.kids)?{before:x.kids,fy:.84,a:.08}:undefined}});
 const items=o.dmap||CH[o.ch].d;
 Object.defineProperty(C,'details',{enumerable:true,get(){const x=I(k);if(!has(x.kids))return [];const L=[];
  if(o.far&&has(x.sky))L.push({at:x.sky,f:a=>a.lite?'':town(a,o.far.seed*31)});
  if(o.floor==='sand'&&has(x.gnd))L.push({at:x.gnd,f:a=>pebbles(a,o.far.seed*17)});
  if(o.floor==='grass')L.push({at:x.kids,before:true,f:a=>nearGrass(a,o.far.seed*13)});
  if(o.t==='room'&&!o.nospot&&has(x.gnd))L.push({at:x.gnd,f:a=>spots(a,o.L,a.H>a.W?(o.pfy||o.fy):o.fy)});
  L.push({at:x.kids,before:true,f:({W,H,s,lite})=>{const P0=H>W?(o.ppos||[]):o.pos;let g='';P0.forEach(([fx,fy],i)=>{if(lite&&i)return;const it=items[i%items.length];if(x.nk&&it==='plushBunny')return;const sc=s*(H>W?.9:1)*(.9+fy*.4);
   const xx=placeAt(k,fx*W,fy*H,56*sc,44*sc,W);if(xx==null)return;g+=G(xx,fy*H,sc,O[it]())});return g}});return L}});
 // 框景：室內用這一章的布幕，戶外用樹枝（第 65 章彩旗和氣球）；左下角放這一章的東西（戶外加一叢花），碰到角色就不放
 C.frame=[a=>{const {W,H,T,lite,band=0}=a;const c=CH[o.ch];let g='';const dy=band>0?band+T(3):I(k).stage?150:0;   // 闖關畫面：band＝題目列的下緣，布幕整組（連上面的布幔邊）掛在題目列下面，窄一點、短一點
  const DA=dy?[.27,.13]:[.5,.2];if(o.t==='room')g=(o.dl===0?'':drape(W,H,T,-1,...c.dr,...DA))+(o.pr===0&&H>W?'':drape(W,H,T,1,...c.dr,...DA));else g=leafy(W,H,T,-1,'#3E9050','#2E7A42','#FFB84A')+leafy(W,H,T,1,'#357F46','#FF9A4A','#2A7040');
  if(dy&&g)g=`<g transform="translate(0 ${n1(dy)})">${g}</g>`;   // 闖關畫面：上面的框景整個往下移到題目列下面（像從題目列後面垂下來）
  if(!lite&&!o.noCorner&&!I(k).nk)g+=corner(k,W,H,T,o.cn||c.cn,o.ck||c.ck,o.t==='out',H>W&&o.t==='room'?[.31,.28]:o.cfx);return g}];return C}
Object.keys(SC).forEach(k=>{SCN.CFG[k]=cfg(k,SC[k])});
window.__b32scn={IDX,SC,O};
// BG66 在 n32e_art（排在前面）、A32 的 CHBG 登記在 n32a（更前面）：載入完就包 BG66 和 CHBG（SCN31.install 只包 BG51／BG56／BG61／CHBG）
const inst32=()=>{let c=0;try{c+=SCN.install()||0}catch(e){console.log('n32e5 install',e)}try{Object.keys(SC).forEach(k=>{if(window.BG66&&SCN.wrap(window.BG66,k))c++})}catch(e){console.log('n32e5 wrap',e)}return c};
inst32();setTimeout(inst32,0);setTimeout(inst32,600);
}catch(e){console.log('n32e5',e);window.__b32scnErr=String(e&&e.stack||e)}}).toString()+')()')})();
