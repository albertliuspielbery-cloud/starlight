/* ---- c_chars32：第十二季角色（圓潤全身，100×100，腳底 y≈94、影子 y≈96）
 *   sheep_nurse 綿羊護理師咩咩阿姨（大人比例：頭小、身體長，比小朋友高；淺粉色護理師衣服和小帽子，不畫紅十字；愛心名牌、筆記、印章）
 *   kala 喀啦先生（淺木頭色關節小人偶，圓圓胖胖；關節是圓球；不是骷髏、身上不畫骨頭）
 *   elephant66 小象鼻鼻（花圈）、giraffe67 小長頸鹿高高（運動頭帶）、hippo68 小河馬咕嚕（粉紫色、餐巾、湯匙）、beaver69 小河狸牙牙（大門牙、扁尾巴、牙刷）
 * 會動的部位：頭 .a31xhd、揮手 .a31xwv、眨眼 .blink、尾巴 .a31xtl、印章 .a32xstp、象鼻 .a32xlf ---- */
const FRS32_NAME={sheep_nurse:'綿羊護理師咩咩阿姨',kala:'喀啦先生',elephant66:'小象鼻鼻',giraffe67:'小長頸鹿高高',hippo68:'小河馬咕嚕',beaver69:'小河狸牙牙'};
// 身體小博士筆記（青綠色封面、星星圓章）、印章（木頭把手、粉紅印面）
const noteBook32=(x,y,rot=0,k=1)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${k})">${R(-10,-12,20,24,'#3E9A8A',2.6)+R(-9,-13,19,24,'#5CC4B0',2.4)+R(-9,-13,3.4,24,'#48AE9C',1.4)+C(1.4,-3,5.4,'#FFFFFF',' opacity=".9"')+P(star5(1.4,-3,3.4),'#FFCB4D')+R(-4,5,11,2,'#FFFFFF',1,' opacity=".85"')+R(-3,8.4,9,1.6,'#FFFFFF',.8,' opacity=".6"')+hi(-4,-9,3,1,.5)}</g>`;
const stamp32=(x,y,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${C(0,-9,3.6,'#C8925A')+hi(-1.2,-10.4,1.2,.8,.5)+R(-1.6,-7,3.2,5,'#B07E4A',1)+R(-5.4,-2.6,10.8,4.4,'#FF8FB0',1.6)+R(-5,1.4,10,1.6,'#E86A90',.8)}</g>`;
const heartP32=(x,y,r)=>`M${n(x)} ${n(y+r*.9)} C${n(x-r*1.5)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.45)} C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.5)} ${n(y-r*.1)} ${n(x)} ${n(y+r*.9)}Z`;
const NU={wool:['#FFFDFB','#E2D8EC'],face:['#FFEDE2','#F2CDBE'],dress:['#FFE0EC','#F8BCD2'],dk:'#E896B4',shoe:'#E07FA2',hand:'#F8E4DA'};
const nurseArm=(x1,y1,x2,y2,x3,y3)=>{const d=x3==null?`M${x1} ${y1} L${x2} ${y2}`:`M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}`;const hx=x3==null?x2:x3,hy=x3==null?y2:y3;
 return SL(d,'#DCD2E6',6)+SL(d,'#FBF8FC',4.8)+C(hx,hy,3.2,NU.hand)+C(hx-.8,hy-.9,1,'#FFFFFF',' opacity=".6"')};
const FRS32={
 sheep_nurse:(pose='stand')=>{const u=uid('nu');let d=`<defs>${rg(u+'f',[[0,NU.face[0]],[1,NU.face[1]]],.42,.36,.72)}${lg(u+'d',[[0,NU.dress[0]],[1,NU.dress[1]]])}${rg(u+'w',[[0,NU.wool[0]],[1,NU.wool[1]]],.4,.3,.8)}</defs>`;
  d+=shd(50,96,18,2.8);
  // 腿（白襪）、粉紅鞋
  d+=R(44.2,77,4.8,15,'#FFFFFF',2.4)+R(51,77,4.8,15,'#FFFFFF',2.4)+SL('M44.6 84 h4 M51.4 84 h4','#F0E8F2',1)+E(46,93.2,5.6,3.2,NU.shoe)+E(54.6,93.2,5.6,3.2,NU.shoe)+E(44.6,92.2,2,1,'#FFFFFF',' opacity=".55"')+E(53.2,92.2,2,1,'#FFFFFF',' opacity=".55"');
  // 護理師洋裝（淺粉、白領子、白釦子、口袋插一支筆、下襬一圈白邊）
  d+=P('M38.6 49 Q34.6 66 31.4 81 Q50 87.6 68.6 81 Q65.4 66 61.4 49Z',`url(#${u}d)`)+SL('M31.8 80.6 Q50 86.6 68.2 80.6','#FFFFFF',2.4)+SL('M36.4 62 Q35 70 34 77','#FFFFFF',1.4,' opacity=".4"');
  d+=P('M40.4 31.4 Q50 28.6 59.6 31.4 Q63.4 33.6 63 41 L62 51 H38 L37 41 Q36.6 33.6 40.4 31.4Z',`url(#${u}d)`)+R(37.6,48.4,24.8,3.4,'#F2A6C2',1.6);
  d+=P('M44 30.4 Q50 33.4 56 30.4 L57.4 33.6 Q53 37 50 35.6 Q47 37 42.6 33.6Z','#FFFFFF')+[39,44,57].map(y=>C(50,y,1.1,'#FFFFFF')).join('');
  d+=R(53.6,56,8.6,7.4,'#FFF0F6',2.2)+R(55.2,51.6,1.6,7,'#7EC6F0',.8)+R(57.6,52.4,1.6,6,'#FFCB4D',.8);
  // 愛心名牌（左胸）
  d+=P(heartP32(44,40,3.4),'#FFFFFF')+P(heartP32(44,40,2.4),'#FF8FB0')+R(41.6,44.4,4.8,1.2,'#FFFFFF',.6);
  // 泡泡袖＋羊毛袖口
  d+=C(38.8,35,5.2,`url(#${u}d)`)+C(61.2,35,5.2,`url(#${u}d)`)+hi(37.6,33.2,1.8,1.1,.7)+hi(60,33.2,1.8,1.1,.7);
  // 手（動作）：左手抱筆記，右手拿印章／揮手
  let pr='';
  if(pose==='wave')d+=nurseArm(37,38,36,52,42,56)+noteBook32(42,58,-12)+`<g class="a31xwv" style="transform-box:view-box;transform-origin:63px 37px">${nurseArm(63,37,71,32,72.6,22.6)}</g>`+`<g opacity=".75">${SL('M77 20 q4 5 2 11 M81 17 q5 7 2 15','#FFC24D',1.6)}</g>`;
  else if(pose==='stamp')d+=noteBook32(50,62,0,1.15)+nurseArm(37,38,38,52,44,60)+`<g class="a32xstp" style="transform-origin:62px 40px">${nurseArm(63,37,64,48,57,54)+stamp32(57,56,0)}</g>`;
  else if(pose==='talk')d+=nurseArm(37,38,36,52,42,56)+noteBook32(42,58,-12)+nurseArm(63,37,70,44,70.6,36)+stamp32(70.6,38,8);
  else d+=nurseArm(37,38,36,52,42,56)+noteBook32(42,58,-12)+nurseArm(63,37,65,48,64.6,57)+stamp32(64.6,60,4);
  d+=pr;
  // 頭：脖子、羊臉（橢圓）、垂下來的羊耳朵、頭頂和兩側捲捲的白羊毛、淺粉小帽子（帽子上是小愛心，不是紅十字）
  d+=R(47.4,27,5.2,6,NU.face[1],2.4);
  d+=E(36.4,22.6,6,2.8,NU.face[1],' transform="rotate(24 36.4 22.6)"')+E(36.8,22.8,3.8,1.4,'#FFC8D6',' transform="rotate(24 36.8 22.8)"')+E(63.6,22.6,6,2.8,NU.face[1],' transform="rotate(-24 63.6 22.6)"')+E(63.2,22.8,3.8,1.4,'#FFC8D6',' transform="rotate(-24 63.2 22.8)"');
  d+=E(50,20.6,11,12,`url(#${u}f)`);
  const woolPts=[[40,11,5],[45,7.6,5.4],[50,6.6,5.6],[55,7.6,5.4],[60,11,5],[38.4,16,4.2],[61.6,16,4.2],[44,12,4.4],[50,11.4,4.6],[56,12,4.4]];
  d+=woolPts.map(([x,y,r])=>C(x,y,r,`url(#${u}w)`)).join('')+woolPts.slice(0,7).map(([x,y,r])=>SL(`M${n(x-r*.4)} ${n(y+r*.1)} q${n(r*.4)} ${n(-r*.55)} ${n(r*.7)} 0`,'#D8CCE4',.8,' opacity=".8"')).join('')+[[43,8,1.6],[49,7,1.8],[56,8.6,1.6]].map(([x,y,r])=>hi(x,y,r,r*.6,.8)).join('');
  d+=`<g transform="rotate(-8 50 4)">${P('M41.6 6 Q50 -1.4 58.4 6 L57.4 8.6 Q50 6 42.6 8.6Z','#FFD2E2')+P('M42.6 8.6 Q50 6 57.4 8.6 L57 10 Q50 7.8 43 10Z','#F2A6C2')+P(heartP32(50,3.6,1.8),'#FF7FA6')+hi(45.4,4.4,2,.8,.6)}</g>`;
  // 臉（長睫毛、溫柔的笑）
  const eyesN=pose==='happy'?SL('M43.6 21 Q45.6 19 47.6 21 M52.4 21 Q54.4 19 56.4 21','#3A2A4A',1.3):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(45.6,21,1.75,2.1)+eye(54.4,21,1.75,2.1)}</g>`;
  d+=eyesN+SL('M43.4 19.2 l-1.2 -1 M56.6 19.2 l1.2 -1','#3A2A4A',.8)+E(42.6,24.8,2.3,1.4,'#FF9AB0',' opacity=".55"')+E(57.4,24.8,2.3,1.4,'#FF9AB0',' opacity=".55"');
  d+=E(50,25.4,1.5,1,'#E88AA4')+(pose==='talk'?P('M47.8 27 Q50 30.2 52.2 27 Q50 27.8 47.8 27Z','#C85A74'):SL('M47.6 27.2 Q50 29.4 52.4 27.2','#C85A74',1.1));
  return d},
 kala:(pose='stand')=>{const u=uid('ka');const W1='#F7DDB4',W2='#E8BE86',W3='#D2A068';
  let d=`<defs>${lg(u+'l',[[0,W1],[1,W2]],1,0)}${rg(u+'b',[[0,'#FCE8C8'],[.6,W1],[1,W2]],.4,.32,.8)}${rg(u+'j',[[0,'#FFF0D8'],[.7,'#F0CC96'],[1,W3]],.38,.32,.75)}</defs>`;
  const seg=(a,b,w=6.6)=>SL(`M${n(a[0])} ${n(a[1])} L${n(b[0])} ${n(b[1])}`,W3,w+1)+SL(`M${n(a[0])} ${n(a[1])} L${n(b[0])} ${n(b[1])}`,`url(#${u}l)`,w)+SL(`M${n(a[0]+(b[1]-a[1])*.08)} ${n(a[1]-(b[0]-a[0])*.08)} L${n(b[0]+(b[1]-a[1])*.08)} ${n(b[1]-(b[0]-a[0])*.08)}`,'#FFFFFF',1.2,' opacity=".35"');
  const jt=(p,r=3.9)=>C(p[0],p[1],r,`url(#${u}j)`)+hi(p[0]-r*.3,p[1]-r*.35,r*.36,r*.24,.6);
  const hand=p=>C(p[0],p[1],3.9,`url(#${u}b)`)+hi(p[0]-1.2,p[1]-1.3,1.3,.9,.55);
  const foot=(x,y,side)=>E(x,y,5.8,3.1,W2)+E(x-side*.4,y-.8,4.4,2,W1)+hi(x-1.6,y-1.4,1.6,.6,.5);
  const bend=pose==='bend',sit=pose==='sit';const dy=bend?6:0;
  let s=d+shd(50,96,20,3.2);
  // 腳（站：直直的；彎膝蓋：膝蓋往外彎、身體低一點；坐：坐在小凳子上）
  let LH=[44.4,70+dy],RH=[55.6,70+dy],LK=bend?[36.4,82]:[43.6,81.6],RK=bend?[63.6,82]:[56.4,81.6],LF=[42.2,92.4],RF=[57.8,92.4];
  if(sit){LH=[44.4,72];RH=[55.6,72];LK=[38,76];RK=[62,76];LF=[37,92];RF=[63,92];s+=R(32,72,36,6,'#B8D8F0',3)+R(35,78,4,14,'#9AC0E0',1.6)+R(61,78,4,14,'#9AC0E0',1.6)}
  s+=seg(LH,LK)+seg(LK,[LF[0],LF[1]-3])+seg(RH,RK)+seg(RK,[RF[0],RF[1]-3])+foot(LF[0],LF[1],-1)+foot(RF[0],RF[1],1)+jt(LK,3.8)+jt(RK,3.8);
  // 身體（圓圓胖胖的蛋形）、腰的圓球、屁股
  const T0=dy;s+=E(50,67+T0,10.6,5.6,`url(#${u}b)`)+jt(LH,3.7)+jt(RH,3.7)+jt([50,62.6+T0],4.2);
  s+=P(`M50 ${33.6+T0} Q67 ${34+T0} 66.4 ${48+T0} Q65.6 ${61.4+T0} 50 ${61.8+T0} Q34.4 ${61.4+T0} 33.6 ${48+T0} Q33 ${34+T0} 50 ${33.6+T0}Z`,`url(#${u}b)`);
  s+=SL(`M41 ${40+T0} Q38.6 ${48+T0} 41 ${56+T0} M58 ${38+T0} Q61.4 ${45+T0} 59.6 ${52+T0} M46 ${44+T0} q2 4 0 8`,W3,.9,' opacity=".35"')+hi(42,40+T0,4,7,.35,-12);
  // 手（站：放下；揮手；開心：張開；彎手肘：手肘彎起來，像在秀力氣）
  const LS=[35.4,39.6+T0],RS=[64.6,39.6+T0];let LE,LW,RE,RW,wv=false;
  if(bend){LE=[25.4,47+T0];LW=[27.6,34+T0];RE=[74.6,47+T0];RW=[72.4,34+T0]}
  else if(pose==='wave'){LE=[30.6,51];LW=[30.4,62.6];RE=[73,33];RW=[77.6,21.6];wv=true}
  else if(pose==='happy'){LE=[27.6,47];LW=[21,38];RE=[72.4,47];RW=[79,38]}
  else if(pose==='card'){LE=[30.6,51];LW=[30.4,62.6];RE=[72,47];RW=[76,38]}
  else if(sit){LE=[33,50];LW=[38,60];RE=[67,50];RW=[62,60]}
  else{LE=[31,51.4];LW=[30.6,63];RE=[69,51.4];RW=[69.4,63]}
  s+=seg(LS,LE)+seg(LE,LW)+jt(LE,3.6)+hand(LW);
  const R1=seg(RS,RE)+seg(RE,RW)+jt(RE,3.6)+hand(RW);
  s+=wv?`<g class="a31xwv" style="transform-box:view-box;transform-origin:${RS[0]}px ${RS[1]}px">${R1}</g><g opacity=".75">${SL('M82 18 q4 5 2 11 M86 15 q5 7 2 15','#FFC24D',1.6)}</g>`:R1;
  s+=jt(LS,4.3)+jt(RS,4.3);
  if(pose==='card')s+=`<g transform="translate(80 26) rotate(12)">${R(-12,-6,24,12,'#FFFFFF',6)+R(-12,-6,24,12,'none',6,' stroke="#E8DCC8" stroke-width="1.2"')+C(-12,-4,3.6,'#FFFFFF')+C(-12,4,3.6,'#FFFFFF')+C(12,-4,3.6,'#FFFFFF')+C(12,4,3.6,'#FFFFFF')+hi(-4,-3,5,1.2,.5)}</g>`;
  if(bend)s+=`<g opacity=".7">${SL('M19 42 q-3 3 -1 7 M81 42 q3 3 1 7 M30 84 q-3 3 -1 6 M70 84 q3 3 1 6','#C8925A',1.2)}</g>`;
  // 脖子、頭（圓圓的木頭球，有眼睛、笑臉、腮紅）
  let h=jt([50,32.2+T0],3.4)+C(50,18.6+T0,12.6,`url(#${u}b)`)+hi(44,11+T0,4.6,2.2,.5,-20)+SL(`M58 ${10+T0} q3 4 2 9`,W3,.8,' opacity=".3"');
  h+=pose==='happy'?happyEyes(45,55,19+T0,2.4):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(45,19+T0,2.1,2.5)+eye(55,19+T0,2.1,2.5)}</g>`;
  h+=cheek(41,23.6+T0,2.6,.6)+cheek(59,23.6+T0,2.6,.6)+(pose==='talk'||bend?openM(50,25+T0,2.6,2.2):smile(50,25+T0,2.8,2,'#8A4A3A',1.3));
  return s+headG(h)},
 elephant66:(pose='stand')=>{const c='#BFCBEA',c2='#94A2D0',pk='#FFC8D8';let s=shd(50,96,22,3.4);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M64 80 q7 2 8 8','#A8B4DC',2)+P('M70 86 q4 0 3 5 q-3 -1 -4 -4z',c2)}</g>`;
  s+=R(39,80,10,12,c,4.4)+R(51,80,10,12,c,4.4)+E(44,92.6,5.6,2.6,'#E8ECF8')+E(56,92.6,5.6,2.6,'#E8ECF8')+SL('M41 92.4 v-1.4 M44 93 v-1.4 M47 92.4 v-1.4 M53 92.4 v-1.4 M56 93 v-1.4 M59 92.4 v-1.4','#FFFFFF',1);
  s+=body(c,c2,'#DDE4F6');
  const fl=(x,y,cc)=>[0,72,144,216,288].map(a=>C(x+2.4*Math.cos(a*D2R),y+2.4*Math.sin(a*D2R),1.8,cc)).join('')+C(x,y,1.2,'#FFE08A');
  if(pose==='wave')s+=arm(38,60,33,77,c,c2,7.4)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.4)}</g>`;
  else if(pose==='happy')s+=arms('happy',c,c2,{w:7.4});
  else s+=arms('stand',c,c2,{w:7.4})+SL('M67 77 Q70 70 68 64','#6CB86A',1.2)+fl(68,63,'#FF9AB8');
  // 頭：大耳朵、長長的鼻子（彎起來）、頭上的小花圈
  let h=P('M36 30 Q18 20 15 34 Q14 48 30 46 Q36 42 37 38Z',c)+P('M34 32 Q21 25 19 35 Q19 44 30 43Z',pk)+P('M64 30 Q82 20 85 34 Q86 48 70 46 Q64 42 63 38Z',c)+P('M66 32 Q79 25 81 35 Q81 44 70 43Z',pk);
  h+=headBall(50,36,17.4,c,c2)+hi(43,27,4.6,2,.45,-20);
  const trunk=pose==='happy'?'M50 44 Q50 54 56 58 Q62 60 64 54':pose==='stand'?'M50 44 Q50 56 58 60 Q64 62 66 57':'M50 44 Q49 56 46 62 Q44 66 40 64';
  h+=`<g class="a32xlf" style="transform-box:view-box;transform-origin:50px 46px;animation-duration:4.4s">${SL(trunk,c2,7.4)+SL(trunk,c,6)+SL('M48 50 h4 M48 54 h4',c2,.8,' opacity=".6"')}</g>`;
  h+=pose==='happy'?happyEyes(42.4,57.6,35,2.7):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.4,35,2.6,3.2)}${eye(57.4,35,2.6,3.2)}</g>`;
  h+=cheek(37,41,2.8,.6)+cheek(63,41,2.8,.6)+smile(44.6,45.4,1.6,1.2,'#5A4A6A',1)+smile(55.4,45.4,1.6,1.2,'#5A4A6A',1);
  h+=SL('M35 26 Q50 14 65 26','#7CC46A',2.4)+[[36,25,'#FF9AB8'],[42,20.6,'#FFFFFF'],[50,18.8,'#FFCB4D'],[58,20.6,'#B8A4F4'],[64,25,'#FF9AB8']].map(([x,y,cc])=>fl(x,y,cc)).join('')+[[39,22.6],[46,19.4],[54,19.4],[61,22.6]].map(([x,y])=>E(x,y,2,1,'#6CB86A')).join('');
  return s+headG(h)},
 giraffe67:(pose='stand')=>{const c='#FFD670',c2='#E8B040',sp='#E89A4A';let s=shd(50,96,20,3.2);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M64 80 q7 3 8 9','#E8B040',2)+P('M70 87 q4 1 3 6 q-4 -1 -5 -4z','#B87A3A')}</g>`;
  s+=R(40,79,8.6,13,c,4)+R(51.4,79,8.6,13,c,4)+E(44.3,92.6,5,2.6,'#9A6A42')+E(55.7,92.6,5,2.6,'#9A6A42');
  s+=body(c,c2,'#FFF2C8')+[[38,70,3],[62,68,2.6],[40,80,2.2],[60,80,2.4]].map(([x,y,r])=>E(x,y,r,r*.8,sp,' opacity=".85"')).join('');
  // 運動頭帶的顏色也做成手腕的護腕
  if(pose==='wave')s+=arm(38,60,33,77,c,c2,7)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7)+R(72,45,8,3.4,'#5AB4F0',1.6,' transform="rotate(-50 76 46.7)"')}</g>`;
  else if(pose==='happy')s+=arms('happy',c,c2,{w:7});
  else s+=arms('stand',c,c2,{w:7})+R(63,71,8,3.4,'#5AB4F0',1.6,' transform="rotate(20 67 72.7)"');
  // 長脖子（同一個顏色接到頭）、頭、小角、運動頭帶
  let h=P('M44 62 Q43 46 45.4 34 H54.6 Q57 46 56 62Z',c)+[[48,44,2],[52.6,51,2.2],[47.6,56,1.6]].map(([x,y,r])=>E(x,y,r,r*.8,sp,' opacity=".85"')).join('')+SL('M55.4 36 Q57 48 56 60','#E8B040',1.6,' opacity=".6"');
  h+=SL('M43 18 V9 M57 18 V9','#C8904A',2.4)+C(43,8.4,2.4,'#9A6A42')+C(57,8.4,2.4,'#9A6A42');
  h+=E(35,22,5,2.4,c,' transform="rotate(-24 35 22)"')+E(65,22,5,2.4,c,' transform="rotate(24 65 22)"')+E(35.4,22,3,1.2,'#FFC8D4',' transform="rotate(-24 35.4 22)"')+E(64.6,22,3,1.2,'#FFC8D4',' transform="rotate(24 64.6 22)"');
  h+=headBall(50,25,13.4,c,c2)+E(50,31.4,9,6.4,'#FFE8A8')+E(47.4,31,1,.8,'#9A6A42')+E(52.6,31,1,.8,'#9A6A42')+E(56,19,2.4,1.8,sp,' opacity=".8"')+hi(44,17.4,3.6,1.6,.45,-20);
  h+=R(36.8,14,26.4,5,'#5AB4F0',2.4)+R(36.8,15.6,26.4,1.4,'#FFFFFF',.6,' opacity=".9"')+P(star5(44,16.4,1.8),'#FFE08A');
  h+=pose==='happy'?happyEyes(44.4,55.6,24.4,2.4):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44.4,24.4,2.2,2.7)}${eye(55.6,24.4,2.2,2.7)}</g>`;
  h+=cheek(40,28.6,2.2,.6)+cheek(60,28.6,2.2,.6)+(pose==='happy'||pose==='wave'?openM(50,34.6,2.2,1.8):smile(50,34.6,2.4,1.6,'#8A4A3A',1.2));
  return s+headG(h)},
 hippo68:(pose='stand')=>{const c='#E2BCEA',c2='#C49AD2',pk='#FFC8DC';let s=shd(50,96,24,3.4);
  s+=R(38.6,80,10.4,12,c,4.6)+R(51,80,10.4,12,c,4.6)+E(43.8,92.6,5.8,2.6,c2)+E(56.2,92.6,5.8,2.6,c2)+SL('M41 92.6 v-1.2 M43.8 93 v-1.2 M46.6 92.6 v-1.2 M53.4 92.6 v-1.2 M56.2 93 v-1.2 M59 92.6 v-1.2','#F4E4F8',1);
  s+=body(c,c2,'#F6E2F8',{d:'M34 58 Q25 72 31 85 Q50 94 69 85 Q75 72 66 58 Q50 51 34 58Z',bw:12,bh:12.6});
  // 小餐巾（白底、粉紅格子邊）
  s+=P('M38 57 Q50 62 62 57 L58 70 Q50 74 42 70Z','#FFFFFF')+SL('M38.4 57.6 Q50 62.6 61.6 57.6','#FF9AB8',1.6)+SL('M42.4 69.6 Q50 73.4 57.6 69.6','#FF9AB8',1.2,' stroke-dasharray="2 2"')+C(50,59.4,1.4,'#FF9AB8');
  const spoon=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})">${R(-1,-14,2,12,'#C8CCDC',1)+E(0,-16.6,3,4,'#DDE0EA')+hi(-1,-17.6,1,1.6,.7)}</g>`;
  if(pose==='wave')s+=arm(38,60,33,77,c,c2,7.8)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.8)}</g>`;
  else if(pose==='happy')s+=arms('happy',c,c2,{w:7.8})+spoon(71,70,-20);
  else s+=arm(38,60,33,77,c,c2,7.8)+spoon(67.6,76,8)+arm(62,60,67,77,c,c2,7.8);
  // 頭：圓滾滾、大大的嘴巴鼻子、小耳朵
  let h=C(37,23,4.4,c2)+C(37,23,2.4,pk)+C(63,23,4.4,c2)+C(63,23,2.4,pk);
  h+=headBall(50,35,17,c,c2)+E(50,44.4,14.6,10,'#EED4F4')+E(44.6,40.6,1.8,1.4,'#A880B8')+E(55.4,40.6,1.8,1.4,'#A880B8')+hi(42,24.4,5,2,.45,-20);
  h+=pose==='happy'?happyEyes(42.6,57.4,30.4,2.6):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.6,30.4,2.5,3)}${eye(57.4,30.4,2.5,3)}</g>`;
  h+=cheek(35,39,3,.6)+cheek(65,39,3,.6)+(pose==='happy'||pose==='talk'?openM(50,47.4,3.4,2.4):smile(50,47.4,4,2,'#8A4A6A',1.3));
  return s+headG(h)},
 beaver69:(pose='stand')=>{const c='#C8945E',c2='#A06E40',fc='#F6E0C4';let s=shd(50,96,22,3.4);
  // 扁扁的尾巴（深一點、格紋）
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 20%">${P('M60 82 Q74 76 82 84 Q84 92 74 94 Q64 94 60 88Z','#8A5E3A')+SL('M66 82 L72 93 M72 80 L78 92 M64 87 L80 86','#6E4A2E',.8,' opacity=".6"')+hi(72,82,4,1.2,.3,10)}</g>`;
  s+=R(39,80,9.4,12,c,4.4)+R(51.6,80,9.4,12,c,4.4)+E(43.7,92.6,5.6,2.6,'#8A5E3A')+E(56.3,92.6,5.6,2.6,'#8A5E3A');
  s+=body(c,c2,fc);
  const brush=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})">${R(-1.6,-6,3.2,20,'#5CC4B0',1.6)+R(-2.4,-14,4.8,8,'#FFFFFF',1.4)+SL('M-2 -12 h4 M-2 -9.6 h4','#D8EEF8',.8)+hi(-.8,0,.6,4,.5)}</g>`;
  if(pose==='wave')s+=arm(38,60,33,77,c,c2,7.4)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.4)+brush(77,40,20)}</g>`;
  else if(pose==='happy')s+=arms('happy',c,c2,{w:7.4})+brush(72,64,30);
  else s+=arms('stand',c,c2,{w:7.4})+brush(68,72,14);
  // 頭：小圓耳朵、淺色臉、兩顆大門牙
  let h=C(36,24,4.4,c2)+C(36,24,2.4,'#E8B890')+C(64,24,4.4,c2)+C(64,24,2.4,'#E8B890');
  h+=headBall(50,36,17,c,c2)+E(50,43,11.4,8.6,fc)+hi(43,26,4.6,2,.4,-20)+E(50,40,3,2.2,'#6A3A2A')+hi(49.2,39.2,1,.6,.6);
  h+=R(46.6,45.2,3.2,5.4,'#FFFFFF',1)+R(50.2,45.2,3.2,5.4,'#FFFFFF',1)+SL('M50 45.6 V50.4','#E8E0EA',.6)+SL('M45.6 45 Q50 46.6 54.4 45','#8A4A3A',1.1);
  h+=pose==='happy'?happyEyes(42.6,57.4,33,2.6):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.6,33,2.5,3)}${eye(57.4,33,2.5,3)}</g>`;
  h+=cheek(36.6,40,2.8,.6)+cheek(63.4,40,2.8,.6)+SL('M40 43 l-6 -1 M40 45 l-6 1 M60 43 l6 -1 M60 45 l6 1','#8A5E3A',.6,' opacity=".6"');
  return s+headG(h)}
};
