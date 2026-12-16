/* ---- c2_fest：藝術節版的四位（換道具；學校版留在 *_school） ---- */
// 小鼓（側掛）、鼓棒
const drumSide=(x,y,s=1,c='#E8504A')=>T(x,y,s,R(-9,-1,18,12,c,1.6)+R(-9,-1,18,3,lt(c,.25),1)+E(0,11,9,2.6,dk(c,.15))+E(0,-1,9,3,'#FFF8EC')+E(0,-1,7,2,'#F2E6D2')+
 [-6,-2,2,6].map((a,i)=>SL(`M${a} 1 L${a+2} 9`,'#FFE08A',1)).join('')+C(-7,5,.9,'#FFE08A')+C(7,5,.9,'#FFE08A')+hi(-6,3,1.2,3,.4));
const stick=(x1,y1,x2,y2)=>SL(`M${x1} ${y1} L${x2} ${y2}`,'#E8C090',1.6)+C(x2,y2,1.6,'#FFF2DE');
// 沙鈴（手柄＋圓球，球上有鋸齒花紋）
const maraca=(hx,hy,bx,by,c)=>SL(`M${hx} ${hy} L${bx} ${by}`,'#C8925A',2.2)+C(bx,by,5.4,c)+SL(`M${bx-5} ${by} l2 -2 l2 2 l2 -2 l2 2 l2 -2`,'#FFFFFF',1)+hi(bx-2,by-2.4,1.6,1,.6)+C(bx,by+5.6,1.4,dk(c,.2));
// 調色盤、畫筆
const palette=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M-11 -2 Q-12 -9 -3 -10 Q8 -11 11 -4 Q13 3 6 6 Q2 7 2 3 Q1 0 -3 2 Q-11 6 -11 -2Z','#E8C090')+C(-1,2.4,1.8,'#C8985A')+
 [[-7,-4,'#FF6A5A'],[-2,-7,'#FFCB4D'],[4,-7,'#5AB4F0'],[8,-2,'#6CC46A'],[-7,1,'#FFFFFF']].map(([a,b,c])=>C(a,b,2,c)).join('')+hi(-6,-7,2,.8,.4)}</g>`;
const brushB=(x1,y1,x2,y2,c='#5AB4F0')=>SL(`M${x1} ${y1} L${x2} ${y2}`,'#E85A7A',2)+SL(`M${x2} ${y2} l${(x2-x1)*.12} ${(y2-y1)*.12}`,'#D8D0E0',2.2)+C(x2+(x2-x1)*.2,y2+(y2-y1)*.2,1.8,c);
Object.assign(FR,{
 // 小羊駝姊姊蹦蹦（藝術節）：顏色深一點、側揹小鼓（鼓帶斜過胸前），手上拿鼓棒
 alpaca61:(pose='stand')=>{const c='#F2D0A4',c2='#C89A64',fc='#EBC89C';let s=shd(50,96,21,3.2);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 50%">${C(68,80,3.6,c)+C(70,77,2.6,c)}</g>`;
  s+=R(39.5,80,8,12,c2,4)+R(52.5,80,8,12,c2,4)+E(43.4,92.4,5,2.6,'#7A5A4A')+E(56.6,92.4,5,2.6,'#7A5A4A')+hi(41.6,91.6,1.6,.7,.35)+hi(54.8,91.6,1.6,.7,.35);
  s+=body(c,c2,'',{d:'M37 60 Q29 73 34 85 Q50 92 66 85 Q71 73 63 60 Q50 55 37 60Z'});
  s+=[[35,64],[32,71],[33,78],[37,84],[65,64],[68,71],[67,78],[63,84],[44,60],[56,60]].map(([x,y],i)=>C(x,y,3.4,i%2?c:lt(c,.35))).join('')+[[44,70],[52,74],[47,80],[56,68]].map(([x,y])=>SL(`M${x-2} ${y} q2 -2.4 4 0`,c2,1.1,' opacity=".8"')).join('');
  s+=SL('M62 61 Q52 70 34 80','#5AAEE0',2.6)+drumSide(30,80,1.15);
  const [L,Rr]=HANDS[pose==='talk'?'talk':pose]||HANDS.stand;
  s+=arms(pose==='talk'?'talk':pose,c,c2,{w:7,sl:[39,62],sr:[61,62]});
  if(pose==='wave')s+=stick(L[0],L[1],L[0]+8,L[1]-10);
  else if(pose==='happy')s+=`<g class="a31xwv" style="transform-box:view-box;transform-origin:${Rr[0]}px ${Rr[1]}px;animation-duration:.7s">${stick(Rr[0],Rr[1],Rr[0]-4,Rr[1]-14)}</g>`+stick(L[0],L[1],L[0]+4,L[1]-14);
  else s+=stick(Rr[0],Rr[1],Rr[0]+6,Rr[1]-12);
  let h=R(43.4,30,13.2,30,`url(#${(()=>{const g=uid('nk');s+=`<defs>${lg(g,[[0,c],[1,c2]],1,0)}</defs>`;return g})()})`,6.6)+[34,40,46,52].map((y,i)=>C(i%2?44:56,y,2.4,lt(c,.35))).join('');
  h+=E(37,12,3.6,8,c2,' transform="rotate(-16 37 12)"')+E(37.4,12.6,1.8,5.4,'#FFC0CC',' transform="rotate(-16 37.4 12.6)"')+E(63,12,3.6,8,c2,' transform="rotate(16 63 12)"')+E(62.6,12.6,1.8,5.4,'#FFC0CC',' transform="rotate(16 62.6 12.6)"');
  h+=headBall(50,26,15.6,c,c2)+E(50,32.6,9.6,6.6,fc)+hi(43,18,4.4,2,.5,-20);
  h+=[[40,14],[45,11],[50,10],[55,11],[60,14],[43,16.6],[50,15],[57,16.6]].map(([x,y],i)=>C(x,y,3.4,i%2?lt(c,.35):c)).join('');
  h+=pose==='happy'?happyEyes(44,56,25,2.5):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,25,2.6,3.2)}${eye(56,25,2.6,3.2)}</g>`;
  h+=SL('M40.6 22 l-2 -1.4 M41.4 21 l-1 -2 M59.4 22 l2 -1.4 M58.6 21 l1 -2','#3A2A36',1);
  h+=cheek(40,30,2.6,.65)+cheek(60,30,2.6,.65)+P('M48 30.6 Q50 29.6 52 30.6 Q51 32.4 50 32.4 Q49 32.4 48 30.6Z','#7A4A3A')+SL('M50 32.4 V33.6','#7A4A3A',.9);
  h+=pose==='talk'?openM(50,35,2.4,2.4):pose==='happy'||pose==='wave'?openM(50,34.8,2.2,2):SL('M47.6 34.4 Q48.8 35.8 50 34.4 Q51.2 35.8 52.4 34.4','#7A4A3A',1.1);
  h+=P('M57 11 l3 -2 l1.4 3.4z','#FF8FB8')+C(58.6,11.4,1.2,'#FFE08A');
  return s+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%">${h}</g>`},
 // 小浣熊收收（藝術節）：兩手各拿一個沙鈴（會搖）
 raccoon62:(pose='stand')=>{const c='#A4A8B6',c2='#7C8092',mk='#5A5468';let s=shd(50,96,23,3.4);
  let tl=P('M60 84 Q78 86 84 74 Q88 64 82 58 Q76 60 76 68 Q74 78 60 80Z',c);[[83,62],[81,69],[77,76]].forEach(([a,b],i)=>tl+=E(a,b,4.6,2.2,mk,` transform="rotate(${30+i*22} ${a} ${b})"`));
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 90%">${tl+P('M82 58 Q85 57 86 60 Q84 59 82 58Z','#EEF0F4')}</g>`;
  s+=R(38,79,10,13,c2,4.6)+R(52,79,10,13,c2,4.6)+E(43,92.6,6,3,mk)+E(57,92.6,6,3,mk)+hi(41,91.6,2,.8,.3)+hi(55,91.6,2,.8,.3);
  s+=body(c,c2,'#EEF0F4');
  const mc=['#FF8A80','#FFCB4D'];const sh=(x,y,inner)=>`<g class="a31xmar" style="transform-box:view-box;transform-origin:${x}px ${y}px">${inner}</g>`;
  if(pose==='happy'){s+=arm(38,60,30,68,c,c2,7.2)+arm(62,60,70,68,c,c2,7.2)+sh(30,68,maraca(30,68,25,56,mc[0]))+sh(70,68,maraca(70,68,75,56,mc[1]))+C(30,68,4.4,c2)+C(70,68,4.4,c2)+`<g class="a31xst">${SL('M18 52 q-3 3 0 6 M82 52 q3 3 0 6','#FFCB4D',1.4)}</g>`}
  else if(pose==='wave'){s+=arm(38,60,33,77,c,c2,7.2)+sh(33,77,maraca(33,77,28,66,mc[0]))+C(33,77,4.4,c2)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.2)+maraca(77,42,82,31,mc[1])+C(77,42,4.4,c2)}</g>`}
  else{s+=arm(38,60,34,74,c,c2,7.2)+arm(62,60,66,74,c,c2,7.2)+sh(34,74,maraca(34,74,29,62,mc[0]))+sh(66,74,maraca(66,74,71,62,mc[1]))+C(34,74,4.4,c2)+C(66,74,4.4,c2)}
  let h=C(33,21,6,c)+C(33,21,3.4,mk)+C(67,21,6,c)+C(67,21,3.4,mk)+C(32,19.6,1.4,'#FFFFFF',' opacity=".5"');
  h+=headBall(50,36,19,c,c2)+hi(42,24,5,2.4,.45,-20);
  h+=P('M33 36 Q34 28 42 29 Q47 30 50 34 Q53 30 58 29 Q66 28 67 36 Q66 42 58 41 Q53 40 50 38 Q47 40 42 41 Q34 42 33 36Z',mk);
  h+=E(41,27.4,4.6,1.8,'#EEF0F4',' transform="rotate(-8 41 27.4)"')+E(59,27.4,4.6,1.8,'#EEF0F4',' transform="rotate(8 59 27.4)"');
  h+=E(50,46,8.6,6.4,'#EEF0F4')+P('M50 30 Q48 34 50 38 Q52 34 50 30Z','#EEF0F4',' opacity=".7"');
  h+=pose==='happy'?happyEyes(42.4,57.6,35,2.8,'#FFFFFF'):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.4,35,2.8,3.3,'#1E1826')}${eye(57.6,35,2.8,3.3,'#1E1826')}</g>`;
  h+=cheek(37,44,2.8,.6)+cheek(63,44,2.8,.6)+E(50,42.6,2.8,2,'#3A3040')+hi(49.2,42,1,.5,.6);
  h+=pose==='talk'?openM(50,47.6,2.6,2.6):pose==='happy'||pose==='wave'?openM(50,47.4,2.4,2.2):smile(50,47.6,2.6,2,'#3A3040');
  return s+headG(h)},
 // 小斑馬條條（藝術節）：拿畫筆和調色盤
 zebra63:(pose='stand')=>{const c='#FFFFFF',c2='#DCD8E4',st='#4A4050';let s=shd(50,96,20,3.2);const cb=uid('zb'),ch=uid('zh');
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M64 80 q8 3 9 10','#FFFFFF',2.2)+P('M71 88 q4 1 3 6 q-4 -1 -5 -4z',st)}</g>`;
  const leg=(x)=>R(x,79,9,13,c,4.2)+SL(`M${x+1} 83 h7 M${x+1} 87 h7`,st,1.6)+E(x+4.5,92.6,5,2.6,st);
  s+=leg(39)+leg(52.5);
  const bd='M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z';
  s+=`<defs><clipPath id="${cb}"><path d="${bd}"/></clipPath></defs>`+body(c,c2,'',{d:bd});
  s+=`<g clip-path="url(#${cb})">${[0,1,2,3].map(i=>SL(`M${28+i*0} ${60+i*7} Q38 ${62+i*7} 42 ${58+i*7}`,st,2.4)+SL(`M72 ${60+i*7} Q62 ${62+i*7} 58 ${58+i*7}`,st,2.4)).join('')}</g>`+E(50,74,9,10,'#F6F4FA');
  if(pose==='stand'||pose==='talk'){s+=arms('stand',c,c2,{w:7.4})+palette(30,79,-10)+brushB(67,79,74,62)}
  else if(pose==='wave'){s+=arms('stand',c,c2,{w:7.4}).slice(0,0)+arm(38,60,33,77,c,c2,7.4)+C(33,77,4.6,c)+palette(30,79,-10)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.4)+C(77,42,4.6,c)+brushB(77,44,84,28,'#FF6A5A')}</g>`}
  else{s+=arms('happy',c,c2,{w:7.4})+palette(27,70,-24)+`<g class="a31xwv" style="transform-box:view-box;transform-origin:71px 70px;animation-duration:1.8s">${brushB(71,72,80,56,'#FFCB4D')}</g>`}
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
 // 小狐狸毛毛（藝術節）：戴小獅子鬃毛頭套演戲
 fox64:(pose='stand')=>{const c='#F49A50',c2='#D8722E',wt='#FFF8F0',sk='#6A4A3A';let s=shd(50,96,24,3.4);
  let tl=P('M60 84 Q78 92 88 78 Q96 64 88 52 Q82 46 76 52 Q82 60 79 70 Q74 80 60 79Z',c)+P('M84 50 Q90 50 92 58 Q88 56 84 58 Q80 54 84 50Z',wt)+P('M76 52 Q82 47 88 52 Q90 56 92 58 Q86 54 80 57Z',wt)+SL('M80 62 Q84 70 78 78','#FFB878',1.6,' opacity=".7"')+hi(82,64,1.6,4,.3);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 90%">${tl}</g>`;
  s+=R(38,79,10,13,sk,4.6)+R(52,79,10,13,sk,4.6)+E(43,92.6,6,3,'#4A3028')+E(57,92.6,6,3,'#4A3028')+hi(41,91.6,2,.8,.3)+hi(55,91.6,2,.8,.3);
  s+=body(c,c2,wt,{bw:10,bh:11});
  s+=arms(pose==='talk'?'talk':pose,c,c2,{w:7});
  if(pose!=='wave')s+=C(HANDS[pose==='talk'?'talk':pose][0][0],HANDS[pose==='talk'?'talk':pose][0][1],3.4,sk)+C(HANDS[pose==='talk'?'talk':pose][1][0],HANDS[pose==='talk'?'talk':pose][1][1],3.4,sk);
  let h='';{let mn='';for(let i=0;i<18;i++){const ang=i*20*D2R,r=i%2?23:24.6;mn+=C(50+r*Math.cos(ang),38+r*.92*Math.sin(ang),i%2?6.4:7.2,i%2?'#E8902A':'#F2B23A')}h+=`<g class="a31xtk" style="transform-box:fill-box;transform-origin:50% 50%;animation-duration:4.6s">${mn}</g>`}
  h+=headBall(50,37,19,c,c2)+P('M31 40 Q36 50 46 50 Q48 49 50 46 Q52 49 54 50 Q64 50 69 40 Q66 54 54 56 Q50 56.4 46 56 Q34 54 31 40Z',wt)+hi(42,26,5,2.4,.45,-20);
  h+=pose==='happy'?happyEyes(42,58,37,2.8):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42,37,2.8,3.3)}${eye(58,37,2.8,3.3)}</g>`;
  h+=cheek(36.6,44.6,2.6,.55)+cheek(63.4,44.6,2.6,.55)+E(50,45.4,2.8,2,'#3A2A2A')+hi(49.2,44.8,1,.5,.6);
  h+=pose==='talk'?openM(50,49.4,2.4,2.4):pose==='happy'||pose==='wave'?openM(50,49.2,2.2,2):smile(50,49.4,2.4,1.8,'#5A2A2A');
  // 小獅子頭套（金黃色的帽子邊、圓耳朵）
  h+=C(35,19,6,'#F2B23A')+C(35,19,3.2,'#FFD8A0')+C(65,19,6,'#F2B23A')+C(65,19,3.2,'#FFD8A0');
  h+=P('M31 34 Q31 16 50 16 Q69 16 69 34 Q60 27 50 27 Q40 27 31 34Z','#F2B23A')+[[33,31],[38,28],[44,26.6],[50,26.2],[56,26.6],[62,28],[67,31]].map(([x,y],i)=>C(x,y,3.2,i%2?'#E8902A':'#F2B23A')).join('')+hi(42,20,5,1.8,.45,-10);
  return s+headG(h)}
});
