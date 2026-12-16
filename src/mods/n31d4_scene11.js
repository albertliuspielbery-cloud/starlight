/* ================= 3.1 第十一季「星光藝術節」場景升級（n31d4_scene11.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 用 A31 的升級工具 n31d3_scene.js（SCN31），這個檔只寫設定，不改 n31d3。標準照 market56／river53 樣張：
 *   遠景（戶外：淡淡的山脊＋空氣感；室內：窗外遠遠的山和房子，畫在 B31 的 windowV 裡）、窗光／太陽的柔光、光束、物體亮暗面和接地陰影、地面質感、
 *   每章跟藝術節主題有關的生活小東西（61 音樂、62 節奏、63 畫畫、64 戲劇、65 藝術節大舞台）、前景框景（只放在左右上角和左下角，不擋題目、按鈕、主角）。
 * 層的位置：B31 的 BG61[k] 畫好以後呼叫 window.__b31scan(k, 字串)，這裡數最上層元素，找出地面、遠山、第一個角色、站在地上的大道具，
 *   寫進 IDX[k]；SCN31.CFG[k] 的層號都是 getter，讀的是剛剛那一張（直放、寬螢幕、題目畫面大小不同，層號也跟著對）。找不到的層就不加。
 * lite（流暢模式／減少動態）：工具本身不加花紋、遮罩、光束；這裡的小東西只放一半、框景只放上角，窗外遠景不畫。SCN31.on=false 整個關掉（比對升級前後用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const SCN=window.SCN31;if(!SCN||!SCN.CFG){console.log('n31d4: 沒有 SCN31');return}
const n1=v=>Math.round(v*10)/10;
const LITE=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
window.__b31up=()=>SCN.on!==false&&!LITE();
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
window.__b31scan=function(k,str,W,H){if(SCN.on===false||!SCN.CFG[k])return;try{const L=top(str);const o={kb:[]};const CUT=SCN.CUT||'<!--scn31-->';
 const isG=e=>{if(e.tag==='rect'){const x=num(e.a,'x'),y=num(e.a,'y'),h=num(e.a,'height');return x<=-300&&y>=H*.26&&y+h>=H-2}
  if(e.tag==='path'){const m=e.a.match(/\sd="M-400 [^"]*V(-?[\d.]+) H-400Z"/);return !!m&&+m[1]>=H-1}return false};
 const isKid=e=>{const t=str.slice(e.s,e.e);return t.indexOf('class="blink"')>=0||t.indexOf('a31xhd')>=0};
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
 let stg=false;try{stg=S.screen==='stage'||!!(SCN.lastStage&&SCN.lastStage[0]===W&&SCN.lastStage[1]===H)}catch(e){}o.stage=stg;
 IDX[k]=o;const pre=stg?'<!--b31stage-->':'';
 return fk<0?(pre?pre+str:undefined):pre+str.slice(0,L[fk].s)+'<g/>'+CUT+str.slice(L[fk].s)}catch(e){console.log('b31scan',k,e)}};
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
/* ---------- 3. 每章的生活小東西（腳底在 0,0） ---------- */
const O={
 // 61 音樂：打開的小提琴盒、一疊樂譜、掛著音符吊飾的小背包和水壺
 violinCase:()=>SH(26)+P('M-26 -2 Q-30 -10 -22 -14 L18 -18 Q30 -18 28 -8 Q26 0 14 0 L-20 2Z','#3E5A9A')+P('M-22 -4 Q-25 -9 -19 -11 L16 -14 Q24 -14 23 -8 Q22 -3 13 -3 L-17 -1Z','#C8384A')+
  P('M-14 -7 Q-14 -11 -9 -11 Q-6 -11 -4 -9 Q-1 -12 3 -11 Q7 -10 6 -7 Q7 -4 3 -3 Q-1 -2 -4 -5 Q-6 -3 -9 -3 Q-14 -3 -14 -7Z','#C8783A')+SL('M5 -8 L20 -10','#5A3A2A',1.4)+HI(-10,-9,2.4,.8),
 sheets:()=>SH(20,3)+[[-14,-1,-6,'#F4F0E4'],[-12,-3,4,'#FFFFFF'],[-10,-5,-2,'#FFFDF6']].map(([x,y,a,c])=>`<g transform="rotate(${a} ${x+12} ${y})">${R(x,y-4,24,7,c,1)+[1,2.6,4.2].map(dy=>SL(`M${x+2} ${y-4+dy} h20`,'#B8B0D0',.4)).join('')+C(x+8,y-1,1,'#5A4A7A')+C(x+14,y-2.4,1,'#5A4A7A')}</g>`).join(''),
 bagBottle:()=>SH(22)+P('M-20 0 L-22 -22 Q-22 -26 -18 -26 L-2 -26 Q2 -26 2 -22 L0 0Z','#FF9AB8')+SL('M-16 -26 Q-10 -36 -4 -26','#E8789A',2)+R(-17,-18,14,9,'#FFB8CC',3)+
  SL('M-10 -15 v-6 l4 -1 v5','#FFFFFF',1.4)+C(-11,-15,1.5,'#FFFFFF')+R(6,-24,9,24,'#7EC6F0',3)+R(7,-28,7,5,'#5AA0D8',2)+HI(8.6,-18,1,4),
 maracasPair:()=>SH(20,3)+`<g transform="rotate(-24 -6 -4)">${E(-6,-14,6,7.4,'#FF8A80')+R(-7.2,-8,2.4,12,'#C8925A',1)+SL('M-11 -17 q5 -3 10 0','#FFFFFF',1.2,' opacity=".7"')}</g>`+`<g transform="rotate(26 8 -4)">${E(8,-14,6,7.4,'#FFCB4D')+R(6.8,-8,2.4,12,'#C8925A',1)+C(6,-16,1.4,'#FF8A80')+C(10,-12,1.4,'#7EC6F0')}</g>`,
 // 62 節奏：節奏卡（點點＝拍子）、木箱鼓和毛巾、休息區的水壺
 rhythmCards:()=>SH(24,3)+[[-22,-6,'#FFE08A'],[-6,-8,'#B8E4FF'],[10,-6,'#FFC8D8']].map(([x,y,c],i)=>`<g transform="rotate(${[-8,3,10][i]} ${x+7} ${y})">${R(x,y-7,14,10,c,2)+[[3,'#5A4A7A',1.6],[7,'#5A4A7A',1.6],[11,i===1?'#FFFFFF':'#5A4A7A',1.6]].map(([dx,cc,r])=>C(x+dx,y-2,r,cc,cc==='#FFFFFF'?' stroke="#5A4A7A" stroke-width=".7"':'')).join('')}</g>`).join(''),
 cajon:()=>SH(18)+R(-14,-30,28,30,'#D8A060',2)+R(-14,-30,28,4,'#E8BC80',2)+C(0,-12,5,'#7A4A22')+R(-12,-30,4,30,'#C8904E',1,' opacity=".6"')+P('M-16 -30 Q-6 -34 6 -30 L8 -16 Q2 -14 -4 -18 Q-10 -14 -16 -17Z','#8ED2C8')+SL('M-13 -28 L-12 -18','#FFFFFF',.8,' opacity=".6"'),
 metroStool:()=>SH(16,3)+R(-12,-16,24,5,'#C8925A',2)+R(-10,-11,3,11,'#A87444')+R(7,-11,3,11,'#A87444')+P('M-6 -16 L-3 -32 H3 L6 -16Z','#8A5A3A')+R(-4,-26,8,8,'#F2E2C8',1)+SL('M0 -18 L4 -31','#FFCB4D',1.4)+C(4,-31,1.4,'#FF8A80'),
 bottles:()=>SH(20,3)+[[-14,'#FF8A80'],[-3,'#8ED27A'],[8,'#FFCB4D']].map(([x,c])=>R(x,-20,9,20,c,3)+R(x+1.5,-24,6,5,'#FFFFFF',2)+HI(x+2.6,-13,1,4)).join(''),
 // 63 畫畫：顏料罐（滴下來的顏料）、筆筒、靠在牆邊的畫布、粉筆盒
 paintCans:()=>SH(24)+[[-16,'#FF6A5A'],[-2,'#5AB4F0'],[12,'#FFCB4D']].map(([x,c],i)=>R(x-6,-14+i%2*2,12,14-i%2*2,'#E4E8F0',2)+E(x,-14+i%2*2,6,2,c)+P(`M${x-3} ${-13+i%2*2} q-1 5 0 7 q1 -2 1 -7z`,c)+HI(x-3,-8,1,3)).join('')+SL('M-20 -18 L10 -24','#C8925A',2)+R(8,-26,5,4,'#5A4A7A',1,' transform="rotate(-12 10 -24)"'),
 brushJar:()=>SH(12,2.6)+R(-7,-14,14,14,'#B8E4F0',3)+R(-7,-14,14,3,'#FFFFFF',1.5,' opacity=".6"')+[[-4,-30,'#FF6A5A',-10],[0,-32,'#8ED27A',2],[4,-29,'#B8A4F4',12]].map(([x,y,c,a])=>`<g transform="rotate(${a} ${x} -12)">${R(x-1,y,2,20,'#C8925A',1)+E(x,y,1.8,3.4,c)}</g>`).join(''),
 canvases:()=>SH(26)+[[-24,'#FFF6E8','#FFB8A0',-6],[-8,'#FFFFFF','#9FD8F0',-3]].map(([x,c,c2,a])=>`<g transform="rotate(${a} ${x+14} 0)">${R(x,-34,28,34,'#C8925A',2)+R(x+2,-32,24,30,c,1)+P(`M${x+2} ${-10} Q${x+12} ${-22} ${x+26} ${-14} V-2 H${x+2}Z`,c2)+C(x+19,-24,3,'#FFCB4D')}</g>`).join('')+R(14,-14,14,14,'#E8C090',2)+R(16,-12,10,10,'#FF9AB8',1),
 palette:()=>SH(16,3)+R(-12,-14,24,4,'#C8925A',2)+R(-10,-10,3,10,'#A87444')+R(7,-10,3,10,'#A87444')+P('M-16 -16 Q-16 -26 -2 -26 Q14 -26 14 -19 Q14 -15 8 -16 Q4 -16 5 -13 Q5 -10 -4 -10 Q-16 -10 -16 -16Z','#F2D8B0')+[[-10,-20,'#FF6A5A'],[-4,-23,'#FFCB4D'],[3,-23,'#5AB4F0'],[8,-20,'#8ED27A']].map(([x,y,c])=>C(x,y,2.2,c)).join('')+SL('M-2 -14 L14 -34','#C8925A',1.6)+E(14,-35,1.6,3,'#B8A4F4'),
 chalkBox:()=>SH(18,3)+R(-16,-8,22,8,'#5AB4F0',2)+[[-14,'#FFFFFF'],[-10,'#FF9AB8'],[-6,'#FFE08A'],[-2,'#8ED27A']].map(([x,c])=>R(x,-12,3,6,c,1)).join('')+R(8,-16,12,16,'#C8D2E2',3)+SL('M9 -16 Q14 -24 19 -16','#A8B4C8',1.4)+E(14,-15,5,1.6,'#7EC6F0'),
 // 64 戲劇：打開的道具箱（皇冠、羽毛）、架上的兩個笑臉面具、劇本和手電筒
 propTrunk:()=>SH(26)+R(-22,-20,44,20,'#B8743E',3)+R(-22,-20,44,5,'#D8945A',2)+R(-3,-14,6,6,'#FFCB4D',1)+P('M-22 -20 L-26 -40 L22 -40 L22 -20Z','#9A5A2E',' opacity=".9"')+
  P('M-12 -22 L-10 -30 L-6 -25 L-2 -32 L2 -25 L6 -30 L8 -22Z','#FFCB4D')+SL('M10 -22 Q16 -34 22 -30','#FF9AB8',3)+SL('M12 -24 Q18 -32 22 -28','#FFC8D8',1.4),
 masks:()=>SH(16,3)+SL('M0 0 V-38 M-10 -36 H10','#8A5A2E',2)+[[-8,'#FFE08A'],[8,'#B8E4FF']].map(([x,c],i)=>`<g transform="translate(${x} -30)">${P('M-7 -6 Q0 -9 7 -6 Q8 4 0 8 Q-8 4 -7 -6Z',c)+C(-3,-1,1.2,'#3A2A5A')+C(3,-1,1.2,'#3A2A5A')+SL('M-3 3 Q0 5.6 3 3','#3A2A5A',1)}</g>`).join(''),
 script:()=>SH(20,3)+R(-18,-5,20,5,'#FFFFFF',1)+R(-16,-8,20,4,'#FFF6E0',1)+SL('M-14 -6.4 h14','#C8B8D8',.5)+R(6,-6,14,6,'#5A5478',3)+E(20,-3,2,3.4,'#FFF29A')+P('M22 -3 L34 -8 V2Z','#FFF6C8',' opacity=".45"'),
 spotlight:()=>SH(14,3)+SL('M0 0 L-8 0 M0 0 L8 0 M0 0 V-22 M0 -12 L-8 0 M0 -12 L8 0','#5A5478',1.6)+`<g transform="rotate(-28 0 -26)">${R(-7,-32,14,12,'#3E3A58',3)+E(7,-26,2.4,6,'#FFF29A')}</g>`+P('M6 -30 L30 -44 L34 -26 Z','#FFF6C8',' opacity=".35"'),
 // 65 藝術節：花桶、綁在木樁上的氣球、彩帶籃、小旗子
 flowerBucket:()=>SH(16)+P('M-10 -18 L10 -18 L8 0 L-8 0Z','#7EC6F0')+R(-11,-20,22,4,'#9FD8F4',2)+[[-6,-30,'#FF8FB8'],[0,-34,'#FFCB4D'],[6,-30,'#FF6A5A'],[-2,-26,'#FFFFFF'],[4,-25,'#B8A4F4']].map(([x,y,c])=>SL(`M${x*.5} -18 L${x} ${y}`,'#5FB86A',1.2)+C(x,y,3.6,c)+C(x,y,1.2,'#FFE08A')).join(''),
 balloons:()=>SH(8,2.4)+R(-1.5,-16,3,16,'#C8925A',1)+[[-8,-44,'#FF8A80'],[4,-48,'#FFCB4D'],[10,-38,'#7EC6F0']].map(([x,y,c])=>SL(`M0 -16 Q${x*.4} ${(y-16)/2} ${x} ${y+6}`,'#FFFFFF',.6)+E(x,y,6,7.4,c)+E(x-2,y-3,1.6,2.4,'#FFFFFF',' opacity=".55"')).join(''),
 ribbonBasket:()=>SH(18)+P('M-16 -14 H16 L12 0 H-12Z','#D8A868')+SL('M-14 -8 H14','#A87444',1)+[[-8,'#FF9AB8'],[0,'#7EC6F0'],[8,'#FFCB4D']].map(([x,c])=>C(x,-16,4,c)+SL(`M${x+3} -15 Q${x+8} -6 ${x+4} 4`,c,1.6)).join(''),
 flags:()=>SH(14,2.6)+SL('M-8 0 V-30 M8 0 V-26','#C8925A',1.6)+P('M-8 -30 L6 -26 L-8 -21Z','#FF8A80')+P('M8 -26 L20 -22 L8 -18Z','#8ED27A')+C(-8,-30,1.4,'#FFCB4D')+C(8,-26,1.4,'#FFCB4D')};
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
const drape=(W,H,T,side,c1,c2,tie,hf=.5)=>{const x0=side<0?-T(10):W+T(10),d=side<0?1:-1,X=v=>n1(x0+d*v);const w=W*.2+T(14),h=H*hf;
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
const corner=(k,W,H,T,item,kk,out)=>{for(const fx of [.17,.21,.25,.29,.33,.13]){const x=fx*W,y=H+T(2);if(hitKid(k,[x-T(out?40:30),y-T(70),x+T(30),y]))continue;
  return (out?bushC(x-T(26),y+T(4),T):E(x,y-T(2),T(46),T(7),'#2A1A4A',' opacity=".2"'))+G(x+(out?T(12):0),y,kk*T(1),O[item]())}
 return ''};
const pennants=(W,H,T,cs)=>{const x1=W*.32;let s=SL(`M${n1(W*.02)} ${n1(T(6))} Q${n1(W*.16)} ${n1(T(52))} ${n1(x1)} ${n1(T(16))}`,'#C8925A',T(1.8));
 for(let i=0;i<8;i++){const t=(i+.5)/8,x=W*.02+(x1-W*.02)*t,y=(1-t)*(1-t)*T(6)+2*t*(1-t)*T(52)+t*t*T(16);s+=P(`M${n1(x-T(7))} ${n1(y)} L${n1(x+T(7))} ${n1(y)} L${n1(x)} ${n1(y+T(16))}Z`,cs[i%cs.length])}
 [[W*.17,T(70),'#FF8A80'],[W*.2,T(60),'#FFCB4D'],[W*.185,T(84),'#B8A4F4']].forEach(([x,y,c])=>{s+=SL(`M${n1(x)} ${n1(y+T(12))} q${T(4)} ${T(18)} ${T(-3)} ${T(34)}`,'#FFFFFF',T(1))+E(x,y,T(11),T(14),c)+E(x-T(3.6),y-T(5),T(2.6),T(4),'#FFFFFF',' opacity=".55"')});
 return s+leafy(W,H,T,1,'#4FA858','#FF9A4A','#8ED27A')};
const CH={   // d：場景裡的生活小東西；dr：室內布幕顏色（布、皺褶、綁帶）；cn／ck：左下角那一個和大小
 61:{d:['violinCase','sheets','maracasPair'],dr:['#F2A24A','#C8762A','#FFE08A'],cn:'bagBottle',ck:1.4},
 62:{d:['rhythmCards','bottles','metroStool'],dr:['#5AB4C8','#3A8AA0','#FFCB4D'],cn:'cajon',ck:2},
 63:{d:['palette','brushJar','canvases'],dr:['#8ED27A','#5FA858','#FF9AB8'],cn:'paintCans',ck:2.2},
 64:{d:['masks','script','spotlight'],dr:['#C8384A','#8A1A2E','#FFCB4D'],cn:'propTrunk',ck:1.6},
 65:{d:['balloons','ribbonBasket','flags'],dr:['#FF9AB8','#E8789A','#FFE08A'],cn:'flowerBucket',ck:2.4}};
/* ---------- 5. 每張的設定（橫放的位置＝畫面比例；直放另外一組，沒有就不放；碰到角色會自己往旁邊挪，挪不開就不放） ----------
 t：room 室內、out 戶外；L：光（fx,fy,from）；fy／pfy：地板線（直放）；beams：光束強度；floor：wood 木地板（有透視）、sand 沙地、grass 草地 */
const SC={
 class61:{ch:61,t:'room',fy:.6,pfy:.52,L:{fx:.14,fy:.28,from:'tl'},beams:.2,floor:'wood',pos:[[.68,.97],[.2,.74],[.95,.74]],ppos:[[.5,.97]]},
 music61:{ch:61,t:'room',fy:.58,pfy:.48,L:{fx:.86,fy:.3,from:'tr'},beams:.2,floor:'wood',pos:[[.56,.76],[.42,.66],[.4,.98]],ppos:[[.3,.6]]},
 bands61:{ch:61,t:'room',fy:.5,pfy:.42,L:{fx:.1,fy:.25,from:'tl'},beams:.2,floor:'wood',pos:[[.34,.6],[.66,.58],[.95,.6]]},
 concert61:{ch:61,t:'room',fy:.52,pfy:.46,L:{fx:.5,fy:0,from:'tr'},floor:'wood',nospot:1,pos:[[.06,.62],[.94,.62]]},
 rehearsal62:{ch:62,t:'room',fy:.5,pfy:.44,L:{fx:.86,fy:.2,from:'tr'},beams:.24,floor:'wood',pos:[[.38,.68],[.95,.7],[.6,.6]],ppos:[[.82,.6]]},
 stomp62:{ch:62,t:'out',L:{fx:.86,fy:.1,from:'tr'},beams:.2,floor:'sand',hy:.5,far:{seed:62},pos:[[.3,.64],[.96,.66],[.18,.62]]},
 rest62:{ch:62,t:'room',fy:.54,pfy:.46,L:{fx:.9,fy:.3,from:'tr'},beams:.24,floor:'wood',pos:[[.3,.66],[.6,.64],[.82,.68]],ppos:[[.2,.62]]},
 garden63:{ch:63,t:'out',L:{fx:.1,fy:.1,from:'tl'},beams:.2,floor:'grass',hy:.5,far:{seed:63},pos:[[.58,.66],[.42,.6],[.9,.6]]},
 studio63:{ch:63,t:'room',fy:.54,pfy:.46,L:{fx:.12,fy:.1,from:'tl'},beams:.24,floor:'wood',pos:[[.5,.66],[.84,.68],[.66,.62]],ppos:[[.75,.62]]},
 chalk63:{ch:63,t:'out',L:{fx:.12,fy:.1,from:'tl'},beams:.2,floor:'sand',hy:.46,far:{seed:64},pos:[[.34,.6],[.06,.66],[.24,.58]],dmap:['chalkBox','brushJar','paintCans']},
 theater64:{ch:64,t:'room',fy:.56,pfy:.46,L:{fx:.36,fy:.05,from:'tr'},beams:.22,floor:null,nospot:1,pos:[[.85,.72],[.96,.62],[.7,.68]]},
 backstage64:{ch:64,t:'room',fy:.58,pfy:.5,L:{fx:.14,fy:.1,from:'tl'},beams:.24,floor:'wood',pos:[[.16,.7],[.62,.64],[.44,.66]]},
 seats64:{ch:64,t:'room',fy:.36,pfy:.34,L:{fx:.5,fy:.05,from:'tr'},glowR:160,floor:null,nospot:1,pos:[],noCorner:1},
 warmup65:{ch:65,t:'out',L:{fx:.9,fy:.12,from:'tr'},beams:.2,floor:'grass',hy:.48,far:{seed:65},pos:[[.2,.6],[.08,.6],[.36,.58],[.62,.58]]},
 stage65:{ch:65,t:'out',L:{fx:.9,fy:.12,from:'tr'},beams:.16,floor:'grass',hy:.56,far:{seed:66},pos:[[.06,.66],[.2,.62],[.8,.64]]},
 bow65:{ch:65,t:'out',L:{fx:.9,fy:.12,from:'tr'},beams:.16,floor:'grass',hy:.7,far:{seed:67},pos:[[.07,.84],[.2,.8],[.96,.62]]}};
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
  L.push({at:x.kids,before:true,f:({W,H,s,lite})=>{const P0=H>W?(o.ppos||[]):o.pos;let g='';P0.forEach(([fx,fy],i)=>{if(lite&&i)return;const it=items[i%items.length];const sc=s*(H>W?.9:1)*(.9+fy*.4);
   const xx=placeAt(k,fx*W,fy*H,56*sc,44*sc,W);if(xx==null)return;g+=G(xx,fy*H,sc,O[it]())});return g}});return L}});
 // 框景：室內用這一章的布幕，戶外用樹枝（第 65 章彩旗和氣球）；左下角放這一章的東西（戶外加一叢花），碰到角色就不放
 C.frame=[a=>{const {W,H,T,lite}=a;const c=CH[o.ch];let g='';const stg=!!I(k).stage,QB=150;
  if(o.t==='room')g=drape(W,H,T,-1,...c.dr,stg?.4:.5)+drape(W,H,T,1,...c.dr,stg?.4:.5);else if(o.ch===65)g=pennants(W,H,T,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4']);else g=leafy(W,H,T,-1,'#3E9050','#2E7A42','#FFB84A')+leafy(W,H,T,1,'#357F46','#FF9A4A','#2A7040');
  if(stg&&g)g=`<g transform="translate(0 ${QB})">${g}</g>`;   // 闖關畫面：上面的框景整個往下移到題目列下面（像從題目列後面垂下來）
  if(!lite&&!o.noCorner)g+=corner(k,W,H,T,c.cn,c.ck,o.t==='out');return g}];return C}
Object.keys(SC).forEach(k=>{SCN.CFG[k]=cfg(k,SC[k])});
window.__b31scn={IDX,SC,O};
// BG61 在 n31e_art（排在後面）：等它載入再包；n31d3 自己也會在 setTimeout 再 install 一次
setTimeout(()=>{try{SCN.install()}catch(e){console.log('n31d4 install',e)}},0);
}catch(e){console.log('n31d4',e);window.__b31scnErr=String(e&&e.stack||e)}}).toString()+')()')})();
