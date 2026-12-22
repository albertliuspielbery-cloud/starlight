/* ---- a4_props：照 3.1 B31 的 e_props.js 原樣複製（場景、角色共用小幫手；class 沿用 a31x，CSS 由 n31e 提供） ---- */
/* ---- e_props：第十一季場景用的小物件（學校、教室、操場、禮堂、書桌） ---- */
// 小朋友（動物）全身：圓潤小身體＋書包＋黃色通學帽（場景路人用；很小、左右走、會眨眼）
const kid=(x,y,s,kind,c,o={})=>critter(x,y,s,kind,c,Object.assign({bag:'#FF8FB8',hat:'#FFD84A'},o));
// 麻雀（跳跳）
const sparrow=(x,y,s,dl=0)=>`<g class="rd4bob" style="animation-duration:${(2.4+dl%1.4).toFixed(1)}s;animation-delay:-${dl}s">${T(x,y,s,shd(0,0,6,1.2)+SL('M-1 -1 v-3 M2 -1 v-3','#C8884A',1)+E(0,-7,6,4.4,'#B8865A')+E(1,-6,3.6,2.6,'#F4E4CC')+C(5,-10,3.4,'#9A6A42')+C(6.2,-10.6,.8,'#2A1E36')+P('M8.4 -10 l3 .8 l-3 .8z','#5A4A3A')+P('M-6 -8 l-5 -2 l2 4z','#8A5E3A')+E(-1,-8,3.4,2,'#8A5E3A',' transform="rotate(-20 -1 -8)"'))}</g>`;
// 飄落的葉子
const leaves=(x,y,s,k,seed,cols=['#8ED27A','#FFCB4D','#6CC46A'])=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const lx=x+(r()-.5)*120*s,ly=y+r()*40*s;
 d+=`<g class="a31xleaf" style="animation-delay:-${(r()*9).toFixed(1)}s;animation-duration:${(8+r()*5).toFixed(1)}s">${E(lx,ly,4*s,2*s,cols[i%cols.length],` transform="rotate(${Math.round(r()*180)} ${n(lx)} ${n(ly)})"`)}</g>`}return d};
// 大樹（圓圓的樹冠，部分會輕晃）
const bigTree=(x,y,s,c='#5DB866',o={})=>{let d=shd(0,2,54,6)+P('M-9 0 Q-6 -40 -12 -64 M9 0 Q6 -40 12 -64','none',' stroke="#9A6A42" stroke-width="7" stroke-linecap="round"')+R(-9,-60,18,60,'#A8744A',6)+SL('M-3 -10 V-50','#C8925A',2,' opacity=".6"');
 d+=`<g class="rd4sw" style="animation-duration:7s">`+C(-40,-80,32,dk(c,.12))+C(36,-82,34,dk(c,.1))+C(0,-104,42,c)+C(-26,-118,28,lt(c,.08))+C(28,-120,26,lt(c,.12))+C(0,-70,30,c)+hi(-14,-128,12,5,.35,-20)+
  [[-30,-96],[20,-110],[36,-86],[-8,-84],[-40,-70]].map(([a,b],i)=>C(a,b,3.4,i%2?'#FFFFFF':'#FFB8CC',' opacity=".75"')).join('')+(o.nest?E(30,-96,9,4,'#9A6A42')+C(26,-100,3.4,'#8ECAF0')+C(33,-101,3.4,'#8ECAF0'):'')+'</g>';
 return T(x,y,s,d)};
// 長椅
const bench=(x,y,s,c='#C8925A')=>T(x,y,s,shd(0,2,32,3)+R(-30,-22,60,5,c,2)+R(-30,-14,60,5,dk(c,.08),2)+R(-28,-30,56,5,lt(c,.1),2)+R(-26,-12,4,12,'#7A6A8A',1)+R(22,-12,4,12,'#7A6A8A',1)+hi(-20,-29,8,1,.4));
// 國旗旗桿（臺灣國旗：紅底、藍色左上角、白色太陽 12 道光芒）
const flagTW=(w)=>{const h=w*2/3;let d=R(0,0,w,h,'#E8303A')+R(0,0,w/2,h/2,'#1E3A9A');const cx=w/4,cy=h/4,r1=h*.15,r2=h*.2;
 for(let i=0;i<12;i++){const a=i*30*D2R,b=(i*30+15)*D2R,c2=(i*30-15)*D2R;d+=P(`M${n(cx+r2*1.5*Math.cos(a))} ${n(cy+r2*1.5*Math.sin(a))} L${n(cx+r1*Math.cos(b))} ${n(cy+r1*Math.sin(b))} L${n(cx+r1*Math.cos(c2))} ${n(cy+r1*Math.sin(c2))}Z`,'#FFFFFF')}
 return d+C(cx,cy,r1*.95,'#1E3A9A')+C(cx,cy,r1*.8,'#FFFFFF')};
const flagpole=(x,y,s)=>T(x,y,s,shd(0,2,14,2.4)+R(-10,-6,20,6,'#C8C0D8',2)+R(-2,-150,4,146,'#E4E0EC',2)+C(0,-152,4,'#FFCB4D')+`<g class="a31xfl" style="animation-duration:2.8s">${T(2,-146,1,flagTW(42))}</g>`);
// 學校大樓（奶油色牆、磚紅色走廊、一排排窗戶、中間鐘塔；沒有校名、校徽、文字）
const school=(x,y,s,o={})=>{const fl=o.fl||3,w=o.w||340,fh=44,h=fl*fh+16;let d=shd(0,3,w/2+14,6);
 d+=R(-w/2,-h,w,h,'#FFF2DE',3)+R(-w/2,-h,w,5,'#F6DCC0',2);
 for(let f=0;f<fl;f++){const fy=-h+14+f*fh;
  for(let wx=-w/2+10;wx<w/2-30;wx+=33){if(Math.abs(wx+12)<30&&f===fl-1)continue;d+=R(wx,fy+4,24,24,'#BFE6FA',3)+R(wx+2,fy+6,7,20,'#FFFFFF',1.6,' opacity=".5"')+R(wx,fy+16,24,2,'#FFFFFF',0,' opacity=".6"');
   if((wx*7+f*13)%5===0)d+=P(`M${wx+2} ${fy+6} Q${wx+8} ${fy+16} ${wx+4} ${fy+26} H${wx+2}Z`,'#FFB8CC',' opacity=".8"');
   if((wx*3+f*11)%7===0)d+=C(wx+18,fy+24,3,'#6CC46A')+R(wx+15,fy+25,6,3,'#E8896A',1)}
  d+=R(-w/2,fy+fh-10,w,5,'#E8896A',1)+R(-w/2,fy+fh-5,w,3,'#F2A88A',0)}
 for(let px=-w/2+4;px<w/2;px+=66)d+=R(px,-h+8,4,h-8,'#F6DCC0',1);
 d+=P(`M${-w/2-12} ${-h+2} L${-w/2+14} ${-h-20} H${w/2-14} L${w/2+12} ${-h+2}Z`,'#E07A5A')+R(-w/2-12,-h,w+24,5,'#C8604A',2)+hi(-w/4,-h-12,w/6,2,.35);
 // 入口（中間一樓，玻璃門）
 d+=R(-30,-40,60,40,'#E8896A',4)+R(-24,-34,48,34,'#CDEBFA',3)+SL('M0 -34 V0','#FFFFFF',1.6)+R(-34,-46,68,8,'#C8604A',3);
 // 鐘塔（時間 7:50 左右，早上）
 const tw=-h-62;d+=R(-28,tw,56,64,'#FFE8CC',3)+R(-28,tw,56,5,'#F6DCC0',2)+P(`M-36 ${tw} L0 ${tw-34} L36 ${tw}Z`,'#E07A5A')+C(0,tw+28,17,'#FFFFFF')+C(0,tw+28,17,'none',' stroke="#E8896A" stroke-width="2.6"')+
  [0,90,180,270].map(a=>C(13*Math.cos(a*D2R),tw+28+13*Math.sin(a*D2R),1.4,'#C8A8D8')).join('')+SL(`M0 ${tw+28} L-2 ${tw+17} M0 ${tw+28} L9 ${tw+31}`,'#5A4A6A',2.2)+C(0,tw+28,2,'#5A4A6A')+
  P(`M-6 ${tw-34} h12 v-4 h-12z`,'#FFCB4D')+T(0,tw-44,1,`<g class="rd4sw">${C(0,0,6,'#FFCB4D')+P('M-6 0 Q0 9 6 0Z','#F2B020')+hi(-2,-2,1.6,1,.6)}</g>`);
 return T(x,y,s,d)};
// 簡單的遠景樹（一排圓圓的）
const treeRow=(W,y,s,seed,c='#7CC872')=>{const r=rng(seed);let d='';for(let x=-380;x<W+380;x+=46*s+r()*30*s){const k=(.8+r()*.5)*s;d+=T(x,y,k,R(-3,-14,6,14,'#A8744A',2)+C(0,-26,18,r()<.5?c:dk(c,.08))+C(-10,-20,11,lt(c,.08))+hi(-6,-34,5,2,.3))}return d};
// 溜滑梯（平台＋屋頂＋梯子＋滑道）
const slide=(x,y,s)=>T(x,y,s,shd(10,2,80,6)+R(-40,-86,6,86,'#7EC6F0',2)+R(-2,-86,6,86,'#7EC6F0',2)+[0,1,2,3,4,5].map(i=>R(-38,-14-i*13,36,4,'#FFCB4D',2)).join('')+
 R(-44,-92,52,8,'#FF8A80',3)+P('M-48 -92 L-18 -122 L12 -92Z','#B8A4F4')+P('M-18 -122 L-6 -110 L-30 -110Z','#D0C2FA')+R(-46,-94,56,3,'#FFFFFF',1,' opacity=".4"')+
 P('M8 -90 Q30 -88 52 -40 Q62 -16 86 -10 L88 0 Q56 2 44 -30 Q30 -70 8 -78Z','#FFB84A')+P('M10 -86 Q30 -84 48 -42 Q58 -20 84 -12','none',' stroke="#FFE08A" stroke-width="3" stroke-linecap="round"')+R(80,-10,10,10,'#E89A3A',2));
// 盪鞦韆（架子＋兩個鞦韆，一個有小朋友在盪）
const swingSet=(x,y,s,kc='#F4E0C8')=>{const sw=(cx,who,dl)=>`<g class="a31xhang" style="transform-box:view-box;transform-origin:${cx}px -96px;animation-duration:2.6s;animation-delay:-${dl}s">${SL(`M${cx-10} -96 V-30 M${cx+10} -96 V-30`,'#B8AEDC',1.6)+R(cx-13,-32,26,5,'#FF8A80',2)+(who?T(cx,-30,1.6,E(0,-6,6,6,kc)+C(-4,-17,2.6,kc)+C(4,-17,2.6,kc)+C(0,-14,7,kc)+C(-2.4,-14.4,.9,'#2A1E36')+C(2.4,-14.4,.9,'#2A1E36')+cheek(-4,-12,1.2,.7)+cheek(4,-12,1.2,.7)+P('M-7 -19 Q0 -25 7 -19Z','#FFD84A')+SL('M-3 0 l-3 5 M3 0 l3 5',kc,2.4)):'')}</g>`;
 return T(x,y,s,shd(0,2,60,4)+SL('M-54 0 L-44 -98 L-34 0 M34 0 L44 -98 L54 0','#7A8AD8',4)+R(-46,-100,92,6,'#7A8AD8',3)+sw(-18,true,0)+sw(18,false,1.3))};
// 跳格子（粉筆畫的格子：單格雙格，格子裡是小圓點，不寫字）
const hopGrid=(x,y,s,c='#FFFFFF')=>{const cell=(cx,cy)=>R(cx-11,cy-8,22,16,'none',1,` stroke="${c}" stroke-width="1.8" opacity=".9"`);let d='';
 const L=[[0,0],[0,-16],[-11,-32],[11,-32],[0,-48],[-11,-64],[11,-64],[0,-80]];L.forEach(([a,b],i)=>{d+=cell(a,b);d+=Array.from({length:Math.min(i+1,5)},(_,k)=>C(a-6+k*3,b,1,c,' opacity=".9"')).join('')});
 d+=P('M0 -96 Q-12 -96 -11 -88 H11 Q12 -96 0 -96Z','none',` stroke="${c}" stroke-width="1.8" opacity=".9"`)+P(star5(18,-4,4),'#FFCB4D',' opacity=".8"')+C(-20,-30,4,'none',' stroke="#FF9AB8" stroke-width="1.6"');
 return T(x,y,s,`<g transform="skewX(-14) scale(1 .62)">${d}</g>`+beanbag(16,-46,20))};
// 飲水機（不鏽鋼，水龍頭；旁邊小水滴）
const fountain=(x,y,s)=>T(x,y,s,shd(0,1,14,2)+R(-12,-34,24,34,'#D8DEEA',3)+R(-12,-34,24,6,'#EEF2F8',2)+R(-8,-26,16,10,'#BFC8D8',2)+R(-2,-40,4,7,'#A8B4C8',1)+`<g class="rd4tw">${P('M4 -38 q2 3 0 5 q-2 -2 0 -5z','#7EC6F0')}</g>`+hi(-8,-30,2,6,.4));
// 黑板（綠色，上面是粉筆畫：太陽、花、星星、ㄅ形狀的小圖，不寫字）
const chalkboard=(x,y,s,w=180,h=96)=>T(x,y,s,R(-w/2-6,-h-6,w+12,h+12,'#C8925A',4)+R(-w/2,-h,w,h,'#3E7A5E',2)+R(-w/2,-h,w,h*.3,'#4A8A6A',2,' opacity=".5"')+
 C(-w/2+28,-h+26,12,'none',' stroke="#FFF2A8" stroke-width="2"')+[0,45,90,135,180,225,270,315].map(a=>SL(`M${n(-w/2+28+16*Math.cos(a*D2R))} ${n(-h+26+16*Math.sin(a*D2R))} l${n(5*Math.cos(a*D2R))} ${n(5*Math.sin(a*D2R))}`,'#FFF2A8',1.6)).join('')+
 [[0,-h+40],[26,-h+52],[-22,-h+60]].map(([a,b],i)=>P(star5(a,b,6),['#FFFFFF','#FFB8CC','#B8E4FF'][i],' opacity=".85"')).join('')+
 SL(`M${w/2-50} ${-28} q6 -14 12 0 q6 -14 12 0 q6 -14 12 0`,'#FFFFFF',1.8,' opacity=".8"')+C(w/2-24,-h+30,9,'none',' stroke="#FFB8CC" stroke-width="1.8"')+SL(`M${w/2-24} ${-h+39} V${-h+60} M${w/2-30} ${-h+48} q6 4 12 0`,'#8ED27A',1.6)+
 R(-w/2-6,-4,w+12,7,'#B07A4A',2)+R(-w/2+20,-6,10,3,'#FFFFFF',1)+R(-w/2+36,-6,8,3,'#FFB8CC',1)+R(w/2-40,-7,14,4,'#E8D8C8',1));
// 課表（圖示，不是字）：5 天 × 4 節
const ICO=[(x,y)=>R(x-5,y-4,10,8,'#7EC6F0',1.4)+SL(`M${x} ${y-4} V${y+4}`,'#FFFFFF',1),            // 書
 (x,y)=>SL(`M${x-2} ${y+3} V${y-5} L${x+4} ${y-6} V${y+2}`,'#B48CF0',1.6)+C(x-3,y+3,2.2,'#B48CF0')+C(x+3,y+2,2.2,'#B48CF0'), // 音樂
 (x,y)=>C(x,y,4.6,'#FF8A80')+SL(`M${x-4.6} ${y} Q${x} ${y+3} ${x+4.6} ${y}`,'#FFFFFF',1),                                     // 球
 (x,y)=>SL(`M${x-4} ${y+4} L${x+3} ${y-3}`,'#C8925A',2)+C(x+4,y-4,2.4,'#FF9AB8'),                                              // 畫筆
 (x,y)=>C(x,y+1,4,'#FF6A5A')+SL(`M${x} ${y-3} q1 -2 3 -3`,'#5DAA5A',1.2),                                                    // 蘋果（午餐）
 (x,y)=>P(star5(x,y,4.6),'#FFCB4D')];                                                                                          // 星星
const timetable=(x,y,s,seed=62)=>{const r=rng(seed);let d=R(-44,-38,88,76,'#FFFFFF',4)+R(-44,-38,88,12,'#FFD8E4',4)+R(-44,-30,88,4,'#FFD8E4');
 ['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4'].forEach((c,i)=>d+=C(-32+i*16,-32,3.4,c));
 for(let rr=0;rr<4;rr++)for(let cc=0;cc<5;cc++){const cx=-32+cc*16,cy=-16+rr*14;d+=R(cx-7,cy-6,14,12,rr%2?'#F6F2FC':'#FFFFFF',1.6);d+=ICO[Math.floor(r()*ICO.length)](cx,cy)}
 return T(x,y,s,shd(0,40,40,2,.1)+d+C(0,-42,2.6,'#FF8A80')+hi(-36,-34,8,1.4,.4))};
// 書包（打開的，裡面有書）
const schoolBag=(x,y,s,c='#FF8FB8',open=true)=>T(x,y,s,shd(0,1,22,3)+(open?R(-12,-42,6,20,'#7EC6F0',1)+R(-4,-46,6,24,'#FFCB4D',1)+R(4,-40,6,18,'#8ED27A',1):'')+R(-20,-30,40,30,c,7)+P('M-20 -24 Q0 -40 20 -24 V-16 H-20Z',dk(c,.12))+R(-6,-14,12,8,lt(c,.3),2)+C(0,-10,1.6,'#FFE08A')+
 SL('M-14 -30 Q-18 -44 -6 -44 M14 -30 Q18 -44 6 -44','#E2607A',2.4)+hi(-14,-24,3,2,.4)+R(-17,-6,10,5,'#FFFFFF',1.4)+P(star5(-12,-3.6,1.6),'#FFCB4D'));
// 名字貼紙（一張貼紙：皇冠、星星小牌子，不寫字）
const stickerSheet=(x,y,s,rot=-8)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-18,-13,36,26,'#FFFFFF',2)+R(-18,-13,36,26,'none',2,' stroke="#E8E0F2" stroke-width="1"')+[[-9,-5],[9,-5],[-9,6],[9,6]].map(([a,b],i)=>R(a-7,b-4,14,8,['#FFE08A','#FFD8E4','#D8ECFF','#E0F4D8'][i],3)+P(star5(a-3.6,b,2),'#FF9AB8')+R(a-.4,b-1,5,2,'#C8B8E0',1)).join('')}</g>`);
// 鬧鐘
const alarm=(x,y,s,c='#FF8A80')=>T(x,y,s,shd(0,1,12,2)+C(-7,-24,4,dk(c,.1))+C(7,-24,4,dk(c,.1))+C(0,-14,12,c)+C(0,-14,9,'#FFFFFF')+SL('M0 -14 L0 -21 M0 -14 L5 -12','#5A4A6A',1.6)+R(-9,-3,4,4,'#B8AEDC',1)+R(5,-3,4,4,'#B8AEDC',1)+hi(-5,-20,2,1,.6));
// 檯燈（暖光）
const lamp=(x,y,s)=>T(x,y,s,`<g class="rd4tw" style="animation-duration:5s">${P('M-6 -62 L-46 8 H40 Z','#FFF2B8',' opacity=".35"')}</g>`+shd(0,1,16,2.4)+R(-14,-5,28,5,'#B8A4F4',2)+SL('M0 -5 L-8 -40 L2 -62','#9A88E0',3.4)+P('M-14 -70 Q2 -84 16 -66 L8 -58 Q0 -66 -8 -60Z','#B8A4F4')+E(2,-61,6,2.4,'#FFF6C8'));
// 小盆栽
const plantPot=(x,y,s,c='#E8896A')=>T(x,y,s,shd(0,0,10,1.6)+P('M-8 0 Q-10 -8 -9 -12 H9 Q10 -8 8 0Z',c)+R(-10,-14,20,4,dk(c,.1),2)+`<g class="rd4sw">${E(-4,-22,4,9,'#4FBF5A',' transform="rotate(-20 -4 -22)"')+E(4,-24,4,10,'#3EA650',' transform="rotate(18 4 -24)"')+E(0,-28,3.4,8,'#62CE5E')}</g>`);
// 金魚缸
const fishBowl=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+C(0,-16,16,'#DFF4FF',' opacity=".9"')+P('M-15 -12 Q0 -6 15 -12 Q14 0 0 1 Q-14 0 -15 -12Z','#9AD8F6',' opacity=".8"')+R(-10,-32,20,4,'#C8E8F8',2)+
 `<g class="a31xswim" style="animation-duration:5s">${E(-2,-12,4.4,3,'#FF9A4A')+P('M2 -12 l4 -3 v6z','#FF9A4A')+C(-4,-13,.8,'#2A1E36')}</g>`+`<g class="rd4up" style="animation-duration:4s">${C(4,-18,1.2,'#FFFFFF')}</g>`+hi(-8,-24,3,5,.55,-20));
// 睡覺的小貓（尾巴會搖、身體輕輕起伏）
const sleepCat=(x,y,s,c='#F4C890')=>T(x,y,s,E(0,2,30,6,'#B8A4F4')+E(0,0,28,5,'#D8CCFA')+`<g class="a31xtl" style="transform-box:fill-box;transform-origin:100% 50%">${SL('M-14 -4 Q-30 -6 -26 -16',c,4)}</g>`+
 `<g class="rd4bob" style="animation-duration:3.6s">${E(0,-8,16,9,c)+C(12,-12,8,c)+P('M7 -18 L9 -24 L13 -19Z M14 -19 L18 -24 L19 -17Z',c)+SL('M9 -12 q1.6 1.4 3.2 0 M14 -12 q1.6 1.4 3.2 0','#5A3A3A',1)+cheek(10,-9,1.4,.6)+cheek(17,-9,1.4,.6)+SL('M-6 -14 q3 -2 6 0 M-2 -6 q3 -2 6 0','#E8A860',1.4,' opacity=".6"')}</g>`+
 `<g class="a31xst" style="animation-duration:3.6s">${SL('M24 -24 h4 l-4 5 h4','#8A7AD8',1.2)}</g>`);
// 窗戶（白天或晚上）
const windowV=(x,y,s,night,w=120,h=100)=>{const g=uid('wn');let d=`<defs>${lg(g,night?[[0,'#4A5ABE'],[1,'#8A86DE']]:[[0,'#9ED8F8'],[1,'#E0F4FF']])}</defs>`+R(-w/2-6,-h-6,w+12,h+12,'#FFFFFF',4)+R(-w/2,-h,w,h,`url(#${g})`,2);
 if(night){d+=P(`M${w/4} ${-h*.72} a12 12 0 1 0 8 18 a9 9 0 1 1 -8 -18z`,'#FFF2B8')+[[-.3,-.8],[-.1,-.55],[.1,-.85],[-.38,-.4],[.36,-.3]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.7}s">${P(star5(a*w,b*h,2.6+i%2),'#FFFFFF')}</g>`).join('')+
  E(0,-8,w/2,12,'#5A7AC8',' opacity=".6"')+[[-.3,-.24],[.15,-.18],[.32,-.36]].map(([a,b],i)=>`<g class="rd4fl" style="animation-delay:-${i*2}s">${C(a*w,b*h,1.8,'#FFF29A')+C(a*w,b*h,4,'#FFF29A',' opacity=".3"')}</g>`).join('')}
 else d+=C(w*.28,-h*.72,10,'#FFF2B8')+`<g class="rd4dr" style="animation-duration:30s">${cloud(-w*.18,-h*.6,.32)}</g>`+
  // 場景升級（n31d4 開著、不是 lite）：窗外遠遠的山和房子（越遠越淡）
  ((()=>{try{return typeof G.__b31up==='function'&&G.__b31up()}catch(e){return false}})()?P(`M${-w/2} ${-h*.3} Q${-w*.3} ${-h*.5} ${-w*.08} ${-h*.36} Q${w*.12} ${-h*.56} ${w*.32} ${-h*.38} L${w/2} ${-h*.42} V0 H${-w/2}Z`,'#C4D4EE',' opacity=".7"')+
   [[-.46,.22,.16],[-.28,.3,.12],[-.14,.18,.14],[.04,.26,.12],[.2,.2,.16],[.36,.3,.12]].map(([a,b,c])=>R(a*w,-h*b,c*w,h*b,'#D4DEF0',1,' opacity=".85"')+R(a*w+c*w*.25,-h*b+h*.05,c*w*.2,h*.04,'#FFFFFF',.5,' opacity=".7"')).join(''):'')+C(-w*.3,-12,22,'#8ED27A')+C(-w*.1,-6,18,'#7CC46A')+C(w*.3,-8,20,'#8ED27A');
 d+=SL(`M0 ${-h} V0 M${-w/2} ${-h/2} H${w/2}`,'#FFFFFF',4);
 return T(x,y,s,d)};
const curtains=(x,y,s,w,h,c='#FFB8CC')=>T(x,y,s,`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:6s">${P(`M${-w/2-14} ${-h-10} Q${-w/2+16} ${-h/2} ${-w/2-4} 0 H${-w/2-22} V${-h-10}Z`,c)+SL(`M${-w/2-16} ${-h} V-6`,lt(c,.3),1.4,' opacity=".6"')}</g>`+
 `<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:6.6s">${P(`M${w/2+14} ${-h-10} Q${w/2-16} ${-h/2} ${w/2+4} 0 H${w/2+22} V${-h-10}Z`,c)}</g>`+R(-w/2-26,-h-14,w+52,6,'#C8925A',3));
// 氣球（一串，會上下飄）
const balloons=(x,y,s,cols,dl=0)=>`<g class="rd4bob" style="animation-duration:4.6s;animation-delay:-${dl}s">${T(x,y,s,cols.map((c,i)=>{const bx=(i-(cols.length-1)/2)*14,by=-60-(i%2)*14;return SL(`M0 0 Q${bx*.4} ${by/2} ${bx} ${by+12}`,'#C8C0D8',.9)+E(bx,by,9,11,c)+P(`M${bx-2} ${by+11} h4 l-2 3z`,dk(c,.1))+hi(bx-3,by-4,2.4,3.4,.55,-20)}).join(''))}</g>`;
// 彩色紙花（往下飄）
const confetti=(W,H,s,k,seed)=>{const r=rng(seed);let d='';const cs=['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'];for(let i=0;i<k;i++){const x=-200+r()*(W+400),y=r()*H*.5;
 d+=`<g class="a31xconf" style="animation-delay:-${(r()*8).toFixed(1)}s;animation-duration:${(7+r()*5).toFixed(1)}s">${i%3?R(x,y,5*s,3*s,cs[i%6],1,` transform="rotate(${Math.round(r()*90)} ${n(x)} ${n(y)})"`):C(x,y,2.4*s,cs[i%6])}</g>`}return d};
// 掛布條（沒有字：星星、愛心、大星星）
const banner=(x,y,s,w=300)=>T(x,y,s,SL(`M${-w/2-20} -10 Q0 6 ${w/2+20} -10`,'#C8B8E0',1.6)+P(`M${-w/2} -8 Q0 6 ${w/2} -8 L${w/2-8} 30 Q0 44 ${-w/2+8} 30Z`,'#FFF6E0')+P(`M${-w/2} -8 Q0 6 ${w/2} -8 L${w/2-2} 4 Q0 18 ${-w/2+2} 4Z`,'#FF9AB8')+
 P(star5(0,18,13),'#FFCB4D')+P(star5(0,18,6),'#FFFFFF',' opacity=".7"')+[-1,1].map(k=>[60,110].map((dx,i)=>i?P(star5(k*dx,20,6),'#7EC6F0'):P(heartP(k*dx,18,6),'#FF8A80')).join('')).join('')+
 P(`M${-w/2+8} 30 l-6 14 l12 -6z M${w/2-8} 30 l6 14 l-12 -6z`,'#FF9AB8'));
const heartP=(x,y,r)=>`M${n(x)} ${n(y+r*.9)} C${n(x-r*1.4)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.45)} C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.4)} ${n(y-r*.1)} ${n(x)} ${n(y+r*.9)}Z`;
// 椅子（禮堂、教室；背面）
const chairB=(x,y,s,c='#B8A4F4')=>T(x,y,s,shd(0,1,12,2)+R(-10,-34,20,18,c,4)+R(-10,-34,20,5,lt(c,.25),3)+R(-11,-18,22,5,dk(c,.12),2)+R(-9,-14,3,14,'#9A88C8',1)+R(6,-14,3,14,'#9A88C8',1));
// 課桌（側面看，桌上有餐盤）
const desk=(x,y,s,o={})=>T(x,y,s,shd(0,1,34,3)+R(-32,-38,64,7,'#E8C090',2)+R(-32,-31,64,4,'#C8985A',1)+R(-28,-27,4,27,'#A8B4C8',1)+R(24,-27,4,27,'#A8B4C8',1)+R(-22,-27,44,10,'#F2D8B0',1)+
 (o.tray?R(-18,-44,26,6,'#E4E8F0',2)+C(-12,-46,4,'#FFFFFF')+C(-12,-47,3,'#FFF2C8')+C(-2,-46,3.4,'#8ED27A')+C(4,-46,3,'#FF9A6A')+R(12,-50,7,12,'#7EC6F0',2):'')+(o.cup?R(14,-48,6,10,'#FF9AB8',2):''));
// 打菜的小幫手（全身：白帽、口罩、圍裙，拿湯勺）
const helperKid=(x,y,s,c,kind='bear',ladle=true)=>{const ear=kind==='bunny'?E(-4,-31,2.4,6,c)+E(4,-31,2.4,6,c):C(-7,-27,3.4,c)+C(7,-27,3.4,c);
 return T(x,y,s*1.9,shd(0,0,8,1.6)+E(-3,-1,3,1.6,dk(c,.15))+E(3,-1,3,1.6,dk(c,.15))+E(0,-8,8,8,c)+P('M-6 -13 H6 Q7 -6 5 0 H-5 Q-7 -6 -6 -13Z','#FFFFFF')+ear+C(0,-20,9,c)+
  `<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3.2,-21,1.3,'#2A1E36')+C(3.2,-21,1.3,'#2A1E36')}</g>`+cheek(-6,-18,1.4,.6)+cheek(6,-18,1.4,.6)+R(-5,-19,10,5,'#FFFFFF',2)+SL('M-5 -18 l-3 -2 M5 -18 l3 -2','#E4E8F0',.6)+
  C(-4,-29,3.6,'#FFFFFF')+C(0,-31,4.2,'#FFFFFF')+C(4,-29,3.6,'#FFFFFF')+R(-6,-29,12,4,'#FFFFFF',1)+
  (ladle?`<g class="rd4sw" style="animation-duration:2.4s">${SL('M7 -10 L12 -22','#A8B4C8',1.4)+E(12.6,-23,3,1.8,'#C8D0DC')}</g>`:''))};
// 湯桶、飯桶（不鏽鋼，熱氣往上飄）
const steam=(x,y,s,k=3)=>Array.from({length:k},(_,i)=>`<g class="rd4up" style="animation-duration:${(3.6+i*.6).toFixed(1)}s;animation-delay:-${(i*1.2).toFixed(1)}s">${SL(`M${n(x+(i-1)*8*s)} ${n(y)} q${n(-4*s)} ${n(-6*s)} 0 ${n(-12*s)} q${n(4*s)} ${n(-6*s)} 0 ${n(-12*s)}`,'#FFFFFF',2.4*s,' opacity=".75"')}</g>`).join('');
const souppot=(x,y,s,fill='#FFD27A')=>T(x,y,s,shd(0,1,22,3)+R(-20,-30,40,30,'#C8D0DC',5)+R(-20,-30,40,7,'#E4E8F0',3)+E(0,-30,19,4,fill)+R(-26,-24,6,4,'#A8B4C8',2)+R(20,-24,6,4,'#A8B4C8',2)+hi(-12,-20,3,6,.4))+steam(x,y-36*s,s);
const tray=(x,y,s,items)=>T(x,y,s,R(-24,-8,48,8,'#D8DEEA',2)+R(-22,-12,44,6,'#EEF2F8',2)+items);
// 倉鼠籠（教室角落的豆豆；滾輪會轉）
const hamCage=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-8,68,8,'#7EC6F0',3)+R(-34,-56,68,48,'#FFFFFF',4,' opacity=".25"')+Array.from({length:9},(_,i)=>SL(`M${-30+i*7.5} -56 V-8`,'#C8D0DC',1)).join('')+P('M-34 -56 Q0 -76 34 -56Z','none',' stroke="#C8D0DC" stroke-width="1.6"')+
 E(0,-10,30,3,'#FFE8B0')+`<g class="a31xspin" style="animation-duration:5s">${C(-16,-30,14,'none',' stroke="#FFB84A" stroke-width="2.4"')+SL('M-30 -30 H-2 M-16 -44 V-16','#FFB84A',1.2)}</g>`+
 T(14,-12,.28,`<g>${E(50,72,28,22,'#F2B872')+E(50,77,18,15,'#FFF4E2')+C(31,27,7.4,'#D8965A')+C(69,27,7.4,'#D8965A')+E(50,44,23,19.6,'#F2B872')+E(30.6,52,9.4,8.6,'#FFD9A8')+E(69.4,52,9.4,8.6,'#FFD9A8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(41.4,43,3.6,'#2A1E36')+C(58.6,43,3.6,'#2A1E36')}</g>`+E(50,49,2.4,1.6,'#FF8FA8')}</g>`)+R(-6,-18,10,6,'#8ECAF0',2));
// 布告欄（小朋友的畫）
const board=(x,y,s,w=110,h=64)=>T(x,y,s,R(-w/2-4,-h-4,w+8,h+8,'#C8925A',3)+R(-w/2,-h,w,h,'#F2D8B0',2)+[[-36,-40,'#FFE8F0'],[-6,-44,'#E8F4FF'],[26,-38,'#F0FFE8'],[-24,-14,'#FFF6D8'],[12,-16,'#F4ECFF']].map(([a,b,c],i)=>`<g transform="rotate(${(i%2?4:-5)} ${a} ${b})">${R(a-13,b-11,26,22,c,1.4)+C(a,b-12,1.8,'#FF8A80')+
 [()=>C(a,b,5,'#FFCB4D'),()=>P(heartP(a,b,5),'#FF8FB8'),()=>P('M'+(a-8)+' '+(b+6)+' L'+a+' '+(b-6)+' L'+(a+8)+' '+(b+6)+'Z','#8ED27A'),()=>P(star5(a,b,6),'#7EC6F0'),()=>E(a,b,7,4,'#B8A4F4')][i]()}</g>`).join(''));
// 櫃子（後面放書包的小格子）
const cubbies=(x,y,s,cols=5,seed=4)=>{const r=rng(seed);const bc=['#FF8FB8','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9A6A'];let d=R(-cols*14-4,-62,cols*28+8,62,'#E8C090',3);
 for(let rr=0;rr<2;rr++)for(let c=0;c<cols;c++){const cx=-cols*14+c*28+14,cy=-44+rr*28;d+=R(cx-12,cy-14,24,24,'#FFF2DE',2);if(r()<.8)d+=R(cx-8,cy-8,16,16,bc[(c+rr*2)%6],4)+R(cx-4,cy-2,8,4,'#FFFFFF',1,' opacity=".5"')}return T(x,y,s,shd(0,1,cols*14+6,3)+d)};
// 牆上的時鐘
const wallClock=(x,y,s,hh=12,mm=0)=>{const a1=(hh%12+mm/60)*30*D2R,a2=mm*6*D2R;return T(x,y,s,C(0,0,16,'#FFFFFF')+C(0,0,16,'none',' stroke="#B8A4F4" stroke-width="3"')+[0,90,180,270].map(a=>C(12*Math.cos(a*D2R),12*Math.sin(a*D2R),1.3,'#C8B8E0')).join('')+SL(`M0 0 L${n(7*Math.sin(a1))} ${n(-7*Math.cos(a1))} M0 0 L${n(11*Math.sin(a2))} ${n(-11*Math.cos(a2))}`,'#5A4A6A',2)+C(0,0,1.8,'#5A4A6A'))};
// 舞台布幕
const stageCurtain=(W,H,s,y0,h,c='#B86AD8')=>{const g=uid('cu');let d=`<defs>${lg(g,[[0,lt(c,.2)],[.5,c],[1,dk(c,.12)]],1,0)}</defs>`;
 const side=(x0,dir)=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8s">${P(`M${n(x0)} ${n(y0)} H${n(x0+dir*110*s)} Q${n(x0+dir*70*s)} ${n(y0+h*.5)} ${n(x0+dir*96*s)} ${n(y0+h)} H${n(x0)}Z`,`url(#${g})`)+[30,60,86].map(k=>SL(`M${n(x0+dir*k*s)} ${n(y0+8*s)} Q${n(x0+dir*(k-14)*s)} ${n(y0+h*.5)} ${n(x0+dir*(k-4)*s)} ${n(y0+h)}`,dk(c,.2),2*s,' opacity=".5"')).join('')+C(x0+dir*92*s,y0+h*.56,6*s,'#FFCB4D')}</g>`;
 d+=side(W*.08-30*s,1)+side(W*.92+30*s,-1);
 let v=`M${W*.02} ${y0}`;for(let x=W*.02;x<W*.98;x+=40*s)v+=` q${n(20*s)} ${n(22*s)} ${n(40*s)} 0`;d+=R(W*.02,y0-30*s,W*.96,30*s,dk(c,.08))+P(v+` V${n(y0-30*s)} H${W*.02}Z`,c)+R(W*.02,y0-32*s,W*.96,5*s,'#FFCB4D');
 return d};
const spotlight=(x,y,s,c='#FFF6C8',rot=0)=>`<g class="rd4tw" style="animation-duration:4s">${T(x,y,s,`<g transform="rotate(${rot})">${P('M-8 0 L-70 260 H70 L8 0Z',c,' opacity=".28"')}</g>`)}</g>`;
const podium=(x,y,s)=>T(x,y,s,shd(0,1,26,3)+P('M-20 0 L-16 -40 H16 L20 0Z','#C8925A')+R(-24,-48,48,9,'#E8C090',3)+P(star5(0,-22,7),'#FFCB4D')+hi(-12,-30,2,8,.3)+
 `<g class="rd4sw">${[-12,-4,6,14].map((a,i)=>SL(`M${a*.4} -48 Q${a*.7} -58 ${a} -64`,'#5DAA5A',1.2)+C(a,-66,4,['#FF8FB8','#FFCB4D','#FF8A80','#B8A4F4'][i])).join('')}</g>`);
// 吊扇（教室天花板，會轉）
const ceilingFan=(x,y,s)=>T(x,y,s,R(-1.6,0,3.2,16,'#C8C0D8')+`<g class="a31xspin" style="animation-duration:2.2s">${[0,120,240].map(a=>`<g transform="rotate(${a})">${E(22,0,22,4.4,'#E4E0EC')+E(22,-1,18,2,'#FFFFFF',' opacity=".5"')}</g>`).join('')}</g>`.replace('<g class="a31xspin"','<g transform="translate(0 18)"><g class="a31xspin"')+'</g>'+C(0,18,6,'#B8B0CC')+C(0,18,2.4,'#E8E4F0'));
// 日光燈
const tubeLight=(x,y,s,w=90)=>T(x,y,s,R(-w/2,0,w,7,'#E8E4F0',3)+R(-w/2+4,6,w-8,4,'#FFFDF0',2)+`<g class="rd4tw" style="animation-duration:6s">${R(-w/2,9,w,3,'#FFF8D0',1.5,' opacity=".6"')}</g>`);
// 高書櫃（書、玩偶兔子全身坐著、小球）
const bookcase=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-150,68,150,'#C8925A',4)+R(-30,-146,60,142,'#F2D8B0',2)+[-102,-56].map(y=>R(-30,y,60,5,'#C8925A')).join('')+
 [0,1,2,3,4,5].map(i=>R(-28+i*8,-144+(i%3)*4,7,40-(i%3)*4,['#FF8A80','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9AB8'][i],1.4)).join('')+
 T(-10,-60,1,E(0,-8,8,8,'#FFFFFF')+E(-4,-24,2.4,7,'#FFFFFF')+E(4,-24,2.4,7,'#FFFFFF')+C(0,-16,7,'#FFFFFF')+C(-2.4,-16,1,'#2A1E36')+C(2.4,-16,1,'#2A1E36')+cheek(-4,-13,1.4,.7)+cheek(4,-13,1.4,.7)+E(-4,0,3,2,'#F4E8F4')+E(4,0,3,2,'#F4E8F4'))+
 C(16,-66,8,'#FF8FB8')+SL('M8 -66 Q16 -62 24 -66','#FFFFFF',1.4)+R(-26,-38,24,32,'#B8E4FF',2)+R(2,-30,24,24,'#FFE08A',3)+P(star5(14,-18,5),'#FFFFFF'));
// 書桌椅（背面）
const deskChair=(x,y,s,c='#7EC6F0')=>T(x,y,s,shd(0,1,26,3)+R(-22,-60,44,30,c,8)+R(-18,-56,36,6,lt(c,.3),3)+R(-24,-30,48,8,dk(c,.12),3)+R(-20,-22,4,22,'#9AA4C0',2)+R(16,-22,4,22,'#9AA4C0',2));
// 相框（小朋友畫的家）
const frameArt=(x,y,s,rot=0)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-20,-16,40,32,'#E8B87A',3)+R(-16,-12,32,24,'#FFFFFF',1)+P('M-8 6 V-2 L0 -8 L8 -2 V6Z','#FF9AB8')+R(-2,0,4,6,'#B8A4F4')+C(9,-7,3,'#FFCB4D')+SL('M-14 8 H14','#8ED27A',2)}</g>`);
// 小水壺（貼著名字貼紙）
const bottle=(x,y,s,c='#8ED27A')=>T(x,y,s,R(-5,-24,10,24,c,4)+R(-4,-28,8,5,dk(c,.15),2)+R(-4,-14,8,5,'#FFFFFF',1.4)+P(star5(-1.6,-11.6,1.4),'#FF9AB8')+hi(-2.4,-20,1,4,.5));
// 舞台背板（彩虹拱門、星星）
const stageBack=(x,y,s)=>T(x,y,s,[['#FF9AB8',120],['#FFCB4D',108],['#8ED27A',96],['#7EC6F0',84],['#B8A4F4',72]].map(([c,r])=>P(`M${-r} 0 A${r} ${r*.78} 0 0 1 ${r} 0 H${r-12} A${r-12} ${(r-12)*.78} 0 0 0 ${-r+12} 0Z`,c,' opacity=".9"')).join('')+
 cloud(-104,4,.5)+cloud(104,4,.5)+[[-60,-70],[0,-90],[60,-70],[-30,-40],[30,-40]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.6}s">${P(star5(a,b,7),'#FFFFFF')}</g>`).join(''));
// 鋼琴（小小的直立琴）
const pianoS=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+R(-28,-46,56,46,'#8A6AD8',4)+R(-28,-46,56,8,'#A88AE8',3)+R(-24,-24,48,8,'#FFFFFF',1)+[0,1,2,3,4,5,6].map(i=>i%3!==2?R(-20+i*6.6,-24,3.4,5,'#3A2A5A',.6):'').join('')+R(-26,-16,4,16,'#6A4AB8')+R(22,-16,4,16,'#6A4AB8')+
 `<g class="a31xst">${SL('M14 -60 v-10 l6 -2 v9','#FF9AB8',1.6)+C(13,-60,2,'#FF9AB8')}</g>`+P('M-16 -46 L-6 -58 L-2 -46Z','#FFFFFF',' opacity=".9"'));
// 舞台前一排盆花
const flowerRowS=(x1,x2,y,s)=>{let d='';const k=Math.max(3,Math.round((x2-x1)/(34*s)));for(let i=0;i<=k;i++){const x=x1+(x2-x1)*i/k;d+=T(x,y,s,P('M-9 0 Q-10 -9 -8 -12 H8 Q10 -9 9 0Z','#E8896A')+R(-10,-14,20,4,'#C8604A',2)+C(-5,-18,5,['#FF9AB8','#FFCB4D','#FF8A80','#B8A4F4'][i%4])+C(4,-19,5,['#FFCB4D','#FF8A80','#B8A4F4','#FF9AB8'][i%4])+C(0,-24,5,'#FFFFFF')+C(0,-20,2,'#FFE08A'))}return d};
// 沙坑（小水桶、鏟子）
const sandbox=(x,y,s)=>T(x,y,s,E(0,0,50,12,'#C8925A')+E(0,-2,45,10,'#F6DC9A')+[[-20,-4],[12,-1],[26,-5]].map(([a,b])=>E(a,b,8,2.4,'#E8C878')).join('')+R(-6,-16,12,12,'#FF8A80',2)+R(-8,-18,16,3,'#E8604E',1)+SL('M14 -14 L22 -4','#7EC6F0',2)+E(23,-3,3,2,'#7EC6F0'));
