/* ---- c_friends：第十一季五位角色（圓潤全身，不是 fullBody；部位分開會動）。100×100，腳底 y≈94、影子 y≈96 ---- */
const FR_NAME={owl_teacher:'貓頭鷹老師博博',alpaca61:'小羊駝姊姊蹦蹦',raccoon62:'小浣熊收收',zebra63:'小斑馬條條',fox64:'小狐狸毛毛'};
// 學校版（第 91～100 章用；3.1 不列出）：alpaca61_school 小黃旗書包、raccoon62_school 筆盒、zebra63_school 沙包、fox64_school 廚師帽口罩
const FR_ALIAS={owl65:'owl_teacher',bobo:'owl_teacher',owl61:'owl_teacher',deer61:'alpaca61',redpanda64:'fox64'};
const POSES=['stand','wave','happy','talk'];
// 小書（老師抱的；封面一顆星）
const bookS=(x,y,rot=0,c='#7EC6F0')=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${R(-11,-8,22,16,dk(c,.18),2.6)+R(-10,-9,21,15.4,c,2.4)+R(8.6,-8,2.6,14,'#FFFFFF',.8)+R(-10,-9,3,15.4,dk(c,.1),1.4)+P(star5(1.6,-1.6,4),'#FFE08A')+hi(-4,-6,3,1,.5)}</g>`;
// 空白圖卡（phonics 用；A31 可以在上面再疊字或圖）
const cardS=(x,y)=>`<g transform="translate(${n(x)} ${n(y)})">${R(-12,-15,24,30,'#E8DCC8',3.4)+R(-11,-16,22,30,'#FFFFFF',3)+R(-8,-12,16,14,'#EAF6FF',2)+P(star5(0,-5,4.4),'#FFD24D')+R(-7,6,14,2.4,'#D8D0E8',1.2)+R(-5,10,10,2,'#E8E0F2',1)}</g>`;
// 鉛筆盒（收收抱的）
const pcase=(x,y,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${R(-6,-13,3,9,'#FFCB4D',1)+P('M-6 -13 L-4.5 -17 L-3 -13Z','#F2D8B0')+R(-1,-15,3,10,'#FF8FB8',1)+P('M-1 -15 L.5 -19 L2 -15Z','#F2D8B0')+R(4,-12,3,8,'#8ED27A',1)+P('M4 -12 L5.5 -15.6 L7 -12Z','#F2D8B0')+
 R(-13,-6,26,12,'#7EC6F0',4)+R(-13,-6,26,4,'#A8DCF8',3)+SL('M-11 -2 H11','#5AAEE0',1)+C(9,-2,1.4,'#FFE08A')+P(star5(-6,2,2.4),'#FFFFFF')+hi(-8,-4,3,1,.5)}</g>`;
// 沙包（條條拿的：兩色布拼起來、十字縫線）
const beanbag=(x,y,rot=0,c1='#FF8FB8',c2='#FFCB4D')=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${P('M-6 -5 Q0 -7 6 -5 Q7 0 6 5 Q0 7 -6 5 Q-7 0 -6 -5Z',c1)+P('M0 -6.4 Q6 -5.6 6 -5 Q7 0 6 5 Q3 6.2 0 6.4Z',c2)+SL('M0 -5 V5 M-5 0 H5','#FFFFFF',.8,' stroke-dasharray="1.4 1.2" opacity=".85"')+hi(-3,-3,1.6,.9,.5)}</g>`;
// 路隊小黃旗（掛在脖子上）
const flagNeck=(x,y)=>SL(`M${n(x-8)} ${n(y-8)} Q${n(x-4)} ${n(y)} ${n(x)} ${n(y+2)} Q${n(x+4)} ${n(y)} ${n(x+8)} ${n(y-8)}`,'#5AAEE0',1.2)+
 `<g class="a31xfl" style="animation-duration:2.6s">${SL(`M${n(x)} ${n(y+1)} V${n(y+12)}`,'#B8885A',1.2)+P(`M${n(x+.6)} ${n(y+2)} L${n(x+11)} ${n(y+5.4)} L${n(x+.6)} ${n(y+9)}Z`,'#FFD84A')+P(star5(x+4.4,y+5.4,1.8),'#FFFFFF')}</g>`;
const FR={
 // 貓頭鷹老師博博：灰棕色圓胖、小領結、抱一本書，眼睛圓圓溫柔（沒有眼鏡）
 owl_teacher:(pose='stand')=>{const c='#A3958A',c2='#7A6C62',fd='#F2E8DA';let s=shd(50,96,23,3.4);
  s+=E(41,93,6,2.8,'#F2B24A')+E(59,93,6,2.8,'#F2B24A')+SL('M37 93.6 l-1.6 1.8 M41 94.4 v1.8 M45 93.6 l1.6 1.8 M55 93.6 l-1.6 1.8 M59 94.4 v1.8 M63 93.6 l1.6 1.8','#E0962E',1.3);
  s+=body(c,c2,'#EDE2D2',{d:'M33 54 Q25 72 31 86 Q50 97 69 86 Q75 72 67 54 Q50 47 33 54Z',bw:13.5,bh:14.5});
  for(let i=0;i<3;i++)for(let j=0;j<3-(i%2);j++)s+=SL(`M${43+j*7+(i%2)*3.5-3} ${68+i*5} q3 3 6 0`,'#CBB9A4',1.1);
  // 小領結
  s+=P('M50 56 L42 52 Q40 56 42 60Z','#E85A7A')+P('M50 56 L58 52 Q60 56 58 60Z','#E85A7A')+C(50,56,2.4,'#FF8AA4')+hi(43.6,54.4,1.4,.8,.5);
  const wingD=(side,k)=>{const sx=side<0?33:67;
   if(k==='hold')return P(`M${sx} 57 Q${sx+side*9} 66 ${sx-side*4} 78 Q${50-side*1} 78 ${50+side*3} 74 Q${sx-side*8} 70 ${sx-side*2} 60Z`,c2);
   if(k==='up')return P(`M${sx} 60 Q${sx+14} 46 ${sx+10} 33 Q${sx+4} 44 ${sx-4} 62Z`,c2);
   if(k==='out')return P(`M${sx} 57 Q${sx+side*14} 62 ${sx+side*12} 74 Q${sx+side*4} 72 ${sx-side*2} 64Z`,c2);
   return P(`M${sx} 56 Q${sx+side*10} 66 ${sx+side*4} 80 Q${sx-side*2} 74 ${sx-side*3} 62Z`,c2)};
  const fe=(side)=>SL(`M${side<0?36:64} 64 q${side*3} 4 ${side*2} 8 M${side<0?37:63} 69 q${side*3} 3 ${side*1.4} 7`,'#8E8076',1,' opacity=".6"');
  if(pose==='wave'){s+=bookS(38,74,-12)+wingD(-1,'hold')+fe(-1)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${wingD(1,'up')}</g>`+`<g opacity=".75">${SL('M82 38 q4 5 2 11 M86 35 q5 7 2 15','#FFC24D',1.6)}</g>`}
  else if(pose==='happy'){s+=bookS(36,78,-24)+wingD(-1,'hold')+wingD(1,'out')+fe(-1)+fe(1)}
  else if(pose==='card'){s+=wingD(-1,'norm')+fe(-1)+cardS(78,46)+P('M67 58 Q76 56 78 52 Q80 58 72 64Z',c2)}
  else if(pose==='conduct'){s+=bookS(36,80,-30,'#B8A4F4')+wingD(-1,'out')+fe(-1)+`<g class="a31xcond" style="transform-box:view-box;transform-origin:66px 60px">${wingD(1,'up')+SL('M78 36 L94 18','#FFFFFF',1.8)+SL('M78 36 L81.6 32','#C8925A',3)+C(94.4,17.6,1,'#FFE08A')}</g>`+`<g class="a31xst">${P('M88 44 v-7 l5 -1.6 v6','none',' stroke="#B8A4F4" stroke-width="1.4"')+C(87,44,1.6,'#B8A4F4')+C(92,42.4,1.6,'#B8A4F4')}</g>`}
  else{s+=bookS(50,73,0)+wingD(-1,'hold')+wingD(1,'hold')+fe(-1)+fe(1)}
  let h=E(33,20,6,3,c2,' transform="rotate(-35 33 20)"')+E(67,20,6,3,c2,' transform="rotate(35 67 20)"')+E(33.6,19.6,3.4,1.4,'#C8BAAE',' transform="rotate(-35 33.6 19.6)"')+E(66.4,19.6,3.4,1.4,'#C8BAAE',' transform="rotate(35 66.4 19.6)"');
  h+=headBall(50,35,21,c,c2)+P('M32 36 Q32 22 50 24 Q68 22 68 36 Q67 48 50 50 Q33 48 32 36Z',fd)+P('M50 24 Q47 30 50 34 Q53 30 50 24Z',c,' opacity=".55"')+hi(40,20,6,2.4,.4,-15);
  h+=SL('M47 15 Q50 11 53 15','#8E8076',1.4)+SL('M50 14 V10','#8E8076',1.4);
  h+=pose==='happy'?happyEyes(42,58,35,3.2,'#3A2A2A'):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42,35,3.6,4.2,'#3A2A2A')}${eye(58,35,3.6,4.2,'#3A2A2A')}</g>`;
  h+=SL('M37.6 29.6 Q42 27.4 46 29.4 M54 29.4 Q58 27.4 62.4 29.6','#B8A898',1.2,' opacity=".8"');
  h+=cheek(37,42,3.2,.6)+cheek(63,42,3.2,.6);
  h+=pose==='talk'||pose==='card'||pose==='conduct'?P('M46.6 41 L50 48 L53.4 41Z','#FFA03A')+E(50,44,1.4,1.4,'#B8502E'):P('M46.6 41 Q50 47 53.4 41Z','#FFA03A')+hi(48.6,42,1,.6,.6);
  return s+headG(h)},
 // 小羊駝姊姊蹦蹦：奶油色捲捲毛、長脖子、二年級學姊，背小書包，脖子掛路隊的小黃旗
 alpaca61_school:(pose='stand')=>{const c='#FFE8CC',c2='#DDBA8E',fc='#F4DCBE';let s=shd(50,96,20,3.2);
  s+=R(32,56,36,26,'#FF8FB8',10)+R(34,56,32,7,'#FFB4CC',6)+hi(36,60,3,1.6,.4);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 50%">${C(68,80,3.6,c)+C(70,77,2.6,c)}</g>`;
  s+=R(39.5,80,8,12,c2,4)+R(52.5,80,8,12,c2,4)+E(43.4,92.4,5,2.6,'#8A6A5A')+E(56.6,92.4,5,2.6,'#8A6A5A')+hi(41.6,91.6,1.6,.7,.35)+hi(54.8,91.6,1.6,.7,.35);
  s+=body(c,c2,'',{d:'M37 60 Q29 73 34 85 Q50 92 66 85 Q71 73 63 60 Q50 55 37 60Z'});
  // 捲捲毛（身體邊緣一圈小圓）
  s+=[[35,64],[32,71],[33,78],[37,84],[65,64],[68,71],[67,78],[63,84],[44,60],[56,60]].map(([x,y],i)=>C(x,y,3.4,i%2?c:'#FFF8EC')).join('')+[[44,70],[52,74],[47,80],[56,68]].map(([x,y])=>SL(`M${x-2} ${y} q2 -2.4 4 0`,c2,1,' opacity=".7"')).join('');
  s+=SL('M38.6 61 Q40 68 38 77 M61.4 61 Q60 68 62 77','#E2607A',2.6);
  s+=arms(pose==='talk'?'talk':pose,c,c2,{w:7,sl:[39,62],sr:[61,62]});
  // 長脖子（毛茸茸）＋路隊小黃旗
  let h=R(43.4,30,13.2,30,`url(#${(()=>{const g=uid('nk');s+=`<defs>${lg(g,[[0,c],[1,c2]],1,0)}</defs>`;return g})()})`,6.6)+[34,40,46,52].map((y,i)=>C(i%2?44:56,y,2.4,'#FFF8EC')).join('');
  h+=flagNeck(50,52);
  // 頭：香蕉形長耳朵、頭頂一撮捲毛
  h+=E(37,12,3.6,8,c2,' transform="rotate(-16 37 12)"')+E(37.4,12.6,1.8,5.4,'#FFC8D4',' transform="rotate(-16 37.4 12.6)"')+E(63,12,3.6,8,c2,' transform="rotate(16 63 12)"')+E(62.6,12.6,1.8,5.4,'#FFC8D4',' transform="rotate(16 62.6 12.6)"');
  h+=headBall(50,26,15.6,c,c2)+E(50,32.6,9.6,6.6,fc)+hi(43,18,4.4,2,.5,-20);
  h+=[[40,14],[45,11],[50,10],[55,11],[60,14],[43,16.6],[50,15],[57,16.6]].map(([x,y],i)=>C(x,y,3.4,i%2?'#FFF8EC':c)).join('');
  h+=pose==='happy'?happyEyes(44,56,25,2.5):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,25,2.6,3.2)}${eye(56,25,2.6,3.2)}</g>`;
  h+=SL('M40.6 22 l-2 -1.4 M41.4 21 l-1 -2 M59.4 22 l2 -1.4 M58.6 21 l1 -2','#3A2A36',1);
  h+=cheek(40,30,2.6,.6)+cheek(60,30,2.6,.6)+P('M48 30.6 Q50 29.6 52 30.6 Q51 32.4 50 32.4 Q49 32.4 48 30.6Z','#8A5A4A')+SL('M50 32.4 V33.6','#8A5A4A',.9);
  h+=pose==='talk'?openM(50,35,2.4,2.4):pose==='happy'||pose==='wave'?openM(50,34.8,2.2,2):SL('M47.6 34.4 Q48.8 35.8 50 34.4 Q51.2 35.8 52.4 34.4','#8A5A4A',1.1);
  h+=P('M57 11 l3 -2 l1.4 3.4z','#FF8FB8')+C(58.6,11.4,1.2,'#FFE08A');
  return s+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%">${h}</g>`},
 // 小浣熊收收：黑眼罩花紋、抱著筆盒、很愛整齊
 raccoon62_school:(pose='stand')=>{const c='#A4A8B6',c2='#7C8092',mk='#5A5468';let s=shd(50,96,23,3.4);
  let tl=P('M60 84 Q78 86 84 74 Q88 64 82 58 Q76 60 76 68 Q74 78 60 80Z',c);[[83,62],[81,69],[77,76]].forEach(([a,b],i)=>tl+=E(a,b,4.6,2.2,mk,` transform="rotate(${30+i*22} ${a} ${b})"`));
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 90%">${tl+P('M82 58 Q85 57 86 60 Q84 59 82 58Z','#EEF0F4')}</g>`;
  s+=R(38,79,10,13,c2,4.6)+R(52,79,10,13,c2,4.6)+E(43,92.6,6,3,mk)+E(57,92.6,6,3,mk)+hi(41,91.6,2,.8,.3)+hi(55,91.6,2,.8,.3);
  s+=body(c,c2,'#EEF0F4');
  if(pose==='wave')s+=arm(38,60,34,76,c,c2,7.2)+pcase(33,82,-16)+C(34,77,4.4,c2);
  const hA=(a,b)=>C(a,b,4.4,c2);
  if(pose==='stand'||pose==='talk'||pose==='happy'){s+=pcase(50,72,0)+arm(38,60,40,71,c,c2,7.2)+arm(62,60,60,71,c,c2,7.2)+hA(40,72)+hA(60,72)}
    else if(pose==='wave'){s+=`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.2)}</g>`}
  let h=C(33,21,6,c)+C(33,21,3.4,mk)+C(67,21,6,c)+C(67,21,3.4,mk)+C(32,19.6,1.4,'#FFFFFF',' opacity=".5"');
  h+=headBall(50,36,19,c,c2)+hi(42,24,5,2.4,.45,-20);
  h+=P('M33 36 Q34 28 42 29 Q47 30 50 34 Q53 30 58 29 Q66 28 67 36 Q66 42 58 41 Q53 40 50 38 Q47 40 42 41 Q34 42 33 36Z',mk);
  h+=E(41,27.4,4.6,1.8,'#EEF0F4',' transform="rotate(-8 41 27.4)"')+E(59,27.4,4.6,1.8,'#EEF0F4',' transform="rotate(8 59 27.4)"');
  h+=E(50,46,8.6,6.4,'#EEF0F4')+P('M50 30 Q48 34 50 38 Q52 34 50 30Z','#EEF0F4',' opacity=".7"');
  h+=pose==='happy'?happyEyes(42.4,57.6,35,2.8,'#FFFFFF'):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.4,35,2.8,3.3,'#1E1826')}${eye(57.6,35,2.8,3.3,'#1E1826')}</g>`;
  h+=cheek(37,44,2.8,.6)+cheek(63,44,2.8,.6)+E(50,42.6,2.8,2,'#3A3040')+hi(49.2,42,1,.5,.6);
  h+=pose==='talk'?openM(50,47.6,2.6,2.6):pose==='happy'||pose==='wave'?openM(50,47.4,2.4,2.2):smile(50,47.6,2.6,2,'#3A3040');
  return s+headG(h)},
 // 小斑馬條條：短鬃毛翹翹的，手上拿一個小沙包
 zebra63_school:(pose='stand')=>{const c='#FFFFFF',c2='#DCD8E4',st='#4A4050';let s=shd(50,96,20,3.2);const cb=uid('zb'),ch=uid('zh');
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M64 80 q8 3 9 10','#FFFFFF',2.2)+P('M71 88 q4 1 3 6 q-4 -1 -5 -4z',st)}</g>`;
  const leg=(x)=>R(x,79,9,13,c,4.2)+SL(`M${x+1} 83 h7 M${x+1} 87 h7`,st,1.6)+E(x+4.5,92.6,5,2.6,st);
  s+=leg(39)+leg(52.5);
  const bd='M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z';
  s+=`<defs><clipPath id="${cb}"><path d="${bd}"/></clipPath></defs>`+body(c,c2,'',{d:bd});
  s+=`<g clip-path="url(#${cb})">${[0,1,2,3].map(i=>SL(`M${28+i*0} ${60+i*7} Q38 ${62+i*7} 42 ${58+i*7}`,st,2.4)+SL(`M72 ${60+i*7} Q62 ${62+i*7} 58 ${58+i*7}`,st,2.4)).join('')}</g>`+E(50,74,9,10,'#F6F4FA');
  const bagHand=(x,y,r)=>beanbag(x,y,r);
  if(pose==='stand'||pose==='talk'){s+=arms('stand',c,c2,{w:7.4})+bagHand(68,77,-12)}
  else if(pose==='wave'){s+=arms('wave',c,c2,{w:7.4})+bagHand(33,79,10)}
  else{s+=arms('happy',c,c2,{w:7.4})+`<g class="rd4bob">${bagHand(72,58,18)}</g>`}
  s+=SL('M36.6 76 h4 M59.4 76 h4','#4A4050',1.4,' opacity=".5"');
  let h=P('M32 28 L28 12 Q34 14 40 22Z',c)+P('M33 25 L30.6 15 Q34 17 37.6 22Z','#FFC8D4')+P('M68 28 L72 12 Q66 14 60 22Z',c)+P('M67 25 L69.4 15 Q66 17 62.4 22Z','#FFC8D4')+P('M28 12 l3 1.6 l-1.6 2.6z M72 12 l-3 1.6 l1.6 2.6z',st);
  // 鬃毛（翹翹的，深淺相間）
  const mane=[[42,18,-18],[46,15.4,-8],[50,14.6,0],[54,15.4,8],[58,18,18]].map(([x,y,r],i)=>`<path d="M${x-3} ${y+4} Q${x-1} ${y-6} ${x+2} ${y-7} Q${x+1} ${y-2} ${x+3} ${y+4}Z" fill="${i%2?st:'#6A6070'}" transform="rotate(${r} ${x} ${y})"/>`).join('');
  h+=`<g class="a31xtk" style="transform-box:fill-box;transform-origin:50% 100%">${mane}</g>`;
  h+=`<defs><clipPath id="${ch}"><circle cx="50" cy="36" r="17.4"/></clipPath></defs>`+headBall(50,36,17.6,c,c2);
  h+=`<g clip-path="url(#${ch})">${SL('M38 22 Q44 26 46 22 M54 22 Q56 26 62 22 M34 28 Q40 30 42 27 M58 27 Q60 30 66 28 M33 36 Q36 36 37 33 M63 33 Q64 36 67 36',st,1.8)}</g>`;
  h+=hi(43,27,4.6,2,.4,-20)+E(50,45.4,10.4,7.4,'#C8C0D0')+E(50,43.4,8,3.4,'#D8D2DE',' opacity=".7"')+E(46.4,46.6,1.3,1,'#6A6070')+E(53.6,46.6,1.3,1,'#6A6070');
  h+=pose==='happy'?happyEyes(42.6,57.4,35,2.7):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.6,35,2.6,3.2)}${eye(57.4,35,2.6,3.2)}</g>`;
  h+=cheek(37.6,40.4,2.6,.6)+cheek(62.4,40.4,2.6,.6);
  h+=pose==='talk'?openM(50,50,2.6,2.4):pose==='happy'||pose==='wave'?openM(50,49.8,2.4,2):smile(50,50,2.6,1.8,'#5A4A5A');
  return s+headG(h)},
 // 小狐狸毛毛：橘色小狐狸、白肚子，戴白色廚師小帽、口罩掛在下巴，蓬蓬大尾巴
 fox64_school:(pose='stand')=>{const c='#F49A50',c2='#D8722E',wt='#FFF8F0',sk='#6A4A3A';let s=shd(50,96,24,3.4);
  let tl=P('M60 84 Q78 92 88 78 Q96 64 88 52 Q82 46 76 52 Q82 60 79 70 Q74 80 60 79Z',c)+P('M84 50 Q90 50 92 58 Q88 56 84 58 Q80 54 84 50Z',wt)+P('M76 52 Q82 47 88 52 Q90 56 92 58 Q86 54 80 57Z',wt)+SL('M80 62 Q84 70 78 78','#FFB878',1.6,' opacity=".7"')+hi(82,64,1.6,4,.3);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 90%">${tl}</g>`;
  s+=R(38,79,10,13,sk,4.6)+R(52,79,10,13,sk,4.6)+E(43,92.6,6,3,'#4A3028')+E(57,92.6,6,3,'#4A3028')+hi(41,91.6,2,.8,.3)+hi(55,91.6,2,.8,.3);
  s+=body(c,c2,wt,{bw:10,bh:11});
  // 小圍裙（白色，抬餐小幫手）
  s+=P('M42 64 H58 Q60 76 56 84 H44 Q40 76 42 64Z','#FFFFFF',' opacity=".95"')+SL('M42 64 Q50 60 58 64','#E8E0EA',1)+R(46,72,8,5,'#F2EEF6',1.6)+SL('M38 60 L42 64 M62 60 L58 64','#FFFFFF',1.2);
  s+=arms(pose==='talk'?'talk':pose,c,c2,{w:7});
  if(pose!=='wave')s+=C(HANDS[pose==='talk'?'talk':pose][0][0],HANDS[pose==='talk'?'talk':pose][0][1],3.4,sk)+C(HANDS[pose==='talk'?'talk':pose][1][0],HANDS[pose==='talk'?'talk':pose][1][1],3.4,sk);
  let h=P('M31 32 L28 10 L44 22Z',c)+P('M32.6 28 L31 14 L41 22Z',wt)+P('M28 10 L31.6 13 L29.4 16Z',sk)+P('M69 32 L72 10 L56 22Z',c)+P('M67.4 28 L69 14 L59 22Z',wt)+P('M72 10 L68.4 13 L70.6 16Z',sk);
  h+=headBall(50,37,19,c,c2)+P('M31 40 Q36 50 46 50 Q48 49 50 46 Q52 49 54 50 Q64 50 69 40 Q66 54 54 56 Q50 56.4 46 56 Q34 54 31 40Z',wt)+hi(42,26,5,2.4,.45,-20);
  h+=pose==='happy'?happyEyes(42,58,37,2.8):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42,37,2.8,3.3)}${eye(58,37,2.8,3.3)}</g>`;
  h+=cheek(36.6,44.6,2.6,.55)+cheek(63.4,44.6,2.6,.55)+E(50,45.4,2.8,2,'#3A2A2A')+hi(49.2,44.8,1,.5,.6);
  h+=pose==='talk'?openM(50,49.4,2.4,2.4):pose==='happy'||pose==='wave'?openM(50,49.2,2.2,2):smile(50,49.4,2.4,1.8,'#5A2A2A');
  // 口罩掛在下巴（白色、有摺線、耳朵的繩子）
  h+=SL('M40.6 53.6 Q34 46 33.6 36 M59.4 53.6 Q66 46 66.4 36','#E4E8F0',.9);
  h+=P('M40.6 52 Q50 54 59.4 52 L58.6 58.4 Q50 60.6 41.4 58.4Z','#FFFFFF')+SL('M41.4 54.4 Q50 56.4 58.6 54.4 M41.6 56.6 Q50 58.6 58.4 56.6','#DCE4F0',.8);
  // 白色廚師小帽
  const gh=uid('ch');h+=`<defs>${lg(gh,[[0,'#FFFFFF'],[1,'#E8E6F2']])}</defs>`+C(42,15,6.4,`url(#${gh})`)+C(50,12,7.4,`url(#${gh})`)+C(58,15,6.4,`url(#${gh})`)+R(40,16,20,7.6,'#FFFFFF',2)+SL('M40 21.4 H60','#E8E6F2',1.2)+hi(46,10,2.4,1.2,.7);
  return s+headG(h)}
};
