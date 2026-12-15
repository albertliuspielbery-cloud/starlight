/* ---- e_friends：五位筆友（圓潤全身，不是 fullBody；部位分開會動） ---- */
const FR_NAME={elephant56:'小象嘟嘟',owl57:'鐘塔貓頭鷹咕咕',beaver58:'河狸木木',meerkat59:'狐獴望望',platypus60:'鴨嘴獸扁扁',kiwi30:'奇異鳥奇奇',gull30:'海鷗姊姊',bunny30:'小兔妮妮',granny30:'兔奶奶'};
// 手的位置：[左手, 右手]；肩膀 [38,60] [62,60]
const HANDS={stand:[[33,77],[67,77]],talk:[[33,77],[70,68]],happy:[[29,70],[71,70]],wave:[[33,77],[77,42]],namaste:[[48,63],[52,63]]};
const arm=(sx,sy,hx,hy,c,c2,w=7.6,cls='',org='')=>{const g=uid('am');const inner=`<defs>${lg(g,[[0,c],[1,c2]])}</defs>`+SL(`M${n(sx)} ${n(sy)} Q${n((sx+hx)/2+(hx>50?3:-3))} ${n((sy+hy)/2+2)} ${n(hx)} ${n(hy)}`,`url(#${g})`,w)+C(hx,hy,w*.62,c)+hi(hx-1.2,hy-1.4,1.4,1,.45);
 return cls?`<g class="${cls}" style="transform-box:fill-box;transform-origin:${org}">${inner}</g>`:inner};
const arms=(pose,c,c2,o={})=>{const [L,Rr]=HANDS[pose]||HANDS.stand;const sl=o.sl||[38,60],sr=o.sr||[62,60];
 if(pose==='namaste')return arm(sl[0],sl[1],47.4,64,c,c2,o.w)+arm(sr[0],sr[1],52.6,64,c,c2,o.w)+P('M46 66 Q47 56 50 54 Q53 56 54 66 Q50 68 46 66Z',c)+SL('M50 55 V66',c2,.8,' opacity=".6"')+hi(48,58,1,3,.45);
 return arm(sl[0],sl[1],L[0],L[1],c,c2,o.w)+(pose==='wave'?arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w,'a30xarm a30xwv','0% 100%')+`<g opacity=".75">${SL(`M${Rr[0]+6} ${Rr[1]-7} q4 5 2 11 M${Rr[0]+10} ${Rr[1]-10} q5 7 2 15`,'#FFC24D',1.6)}</g>`:arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w))};
const face=(pose,x1,x2,y,r,my,o={})=>{let s='';
 if(pose==='happy')s+=happyEyes(x1,x2,y,r*1.05,o.ec||'#2A1E36');else s+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(x1,y,r,r*1.2,o.ec)}${eye(x2,y,r,r*1.2,o.ec)}</g>`;
 s+=cheek(x1-r*1.2,y+r*2.1,r*.95)+cheek(x2+r*1.2,y+r*2.1,r*.95);
 if(o.noMouth)return s;
 s+=pose==='talk'?openM((x1+x2)/2,my,3.2,3.4):(pose==='happy'||pose==='wave'?openM((x1+x2)/2,my,3,2.6):smile((x1+x2)/2,my,3.4,2.6));return s};
const body=(c,c2,belly,o={})=>{const g=uid('bd');const bx=o.bx||0;return `<defs>${rg(g,[[0,lt(c,.3)],[.55,c],[1,c2]],.38,.3,.8)}</defs>`+
 P(o.d||'M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z',`url(#${g})`)+(belly?E(50+bx,73,o.bw||10.5,o.bh||11.5,belly)+hi(47+bx,68,3.6,4.4,.3):'')};
const feet=(c,o={})=>{const y=o.y||92;return E(42,y,o.rx||6.6,o.ry||3.4,c)+E(58,y,o.rx||6.6,o.ry||3.4,c)+hi(40,y-1,2.2,.9,.35)+hi(56,y-1,2.2,.9,.35)};
const headG=(inner,o={})=>`<g class="a30xhd" style="transform-box:fill-box;transform-origin:50% 92%">${inner}</g>`;
const headBall=(cx,cy,r,c,c2)=>{const g=uid('hd');return `<defs>${rg(g,[[0,lt(c,.35)],[.6,c],[1,c2]],.38,.32,.78)}</defs>`+C(cx,cy,r,`url(#${g})`)};
const FR={
 // 小象嘟嘟：亞洲象寶寶，小耳朵，揹小背包，鼻子會捲
 elephant56:(pose='stand')=>{const c='#B9C0DA',c2='#8E96BC';let s=shd(50,96,22,3.4);
  s+=R(31,50,38,30,'#FF9A6A',12)+R(33,50,34,9,'#FFB88A',7)+hi(35,54,3,1.6,.4);  // 背包（在背後，兩邊露出來）
  s+=`<g class="a30xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M66 80 q8 2 9 8','#8E96BC',2.4)+C(75,89,1.8,'#7A82A8')}</g>`;
  s+=feet('#A8B0CE',{rx:7.4,ry:4})+R(36,80,11,12,'#A8B0CE',5)+R(53,80,11,12,'#A8B0CE',5)+[38.6,41.6,44.6,55.6,58.6,61.6].map(x=>C(x,91.6,1,'#EEF0F8')).join('');
  s+=body(c,c2,'#D8DCEE')+SL('M39 58 Q41 72 39 84 M61 58 Q59 72 61 84','#FF8A5A',3.4)+C(39.6,66,1.6,'#FFD27A')+C(60.4,66,1.6,'#FFD27A');
  s+=arms(pose,'#B0B8D4','#98A0C4',{w:8.4});
  let h=E(29.5,38,8.4,10.6,c2)+E(30.5,38.5,5.6,7.6,'#F4C4D4')+E(70.5,38,8.4,10.6,c2)+E(69.5,38.5,5.6,7.6,'#F4C4D4')+headBall(50,36,20,c,c2)+hi(42,24,6,3.4,.45,-20);
  h+=face(pose,43,57,34,2.6,0,{noMouth:1});
  const tk=pose==='namaste'?'M50 41 Q49 49 50 53':'M50 41 Q50.6 50 47 54 Q43.6 57 41.6 54.4';
  h+=`<g class="a30xtk" style="transform-box:fill-box;transform-origin:50% 0%">${SL(tk,c,6.6)+SL(tk,lt(c,.3),1.8,' opacity=".45"')+C(pose==='namaste'?50:41.6,pose==='namaste'?53.4:54.4,2.6,c2)+SL('M47.6 44 h4.8 M47.4 47.4 h4.4','#9AA2C4',.8,' opacity=".6"')}</g>`;
  h+=(pose==='talk'?E(55.4,46,2,2.2,'#7A3A4A'):pose==='happy'||pose==='wave'?SL('M53.4 45 q1.6 2.4 3.4 .6','#7A3A4A',1.4):SL('M53.8 45.4 q1.4 1.4 2.8 .2','#7A3A4A',1.2));
  h+=P('M41 17 Q50 10 59 17 Q55 15 50 15.6 Q45 15 41 17Z',c2,' opacity=".5"');
  return s+headG(h)},
 // 鐘塔貓頭鷹咕咕：小圓眼鏡、脖子掛一把齒輪鑰匙
 owl57:(pose='stand')=>{const c='#B8865A',c2='#8E6038';let s=shd(50,96,22,3.4);
  s+=feet('#FFB04A',{rx:6,ry:3})+SL('M38 93 l-2 2 M42 94 v2 M46 93 l2 2 M54 93 l-2 2 M58 94 v2 M62 93 l2 2','#E8902A',1.4);
  s+=body(c,c2,'#F6E2C2',{d:'M34 54 Q26 72 32 86 Q50 96 68 86 Q74 72 66 54 Q50 48 34 54Z',bw:13,bh:14,bx:0});
  for(let i=0;i<3;i++)for(let j=0;j<3-(i%2);j++)s+=SL(`M${43+j*7+(i%2)*3.5-3} ${66+i*5} q3 3 6 0`,'#D8B48A',1.2);
  // 齒輪鑰匙
  let gear='';for(let i=0;i<8;i++){const a=i*45*D2R;gear+=R(-1.6,-7.2,3.2,3.4,'#F2B840',.8,` transform="rotate(${i*45})"`)}
  s+=SL('M40 56 Q50 66 60 56','#C8502E',1.2)+T(50,68,1,gear+C(0,0,5.6,'#FFCB4D')+C(0,0,2,'#C8902A')+R(-1.2,5,2.4,9,'#F2B840',1)+R(1,10,3,1.8,'#F2B840',.6)+R(1,12.6,2.4,1.6,'#F2B840',.6)+hi(-2,-2,1.6,1,.6));
  const wing=(side)=>{const sx=side<0?34:66;const up=pose==='wave'&&side>0;const nm=pose==='namaste';
    const d=up?`M${sx} 58 Q${sx+14} 46 ${sx+10} 34 Q${sx+4} 44 ${sx-4} 60Z`:nm?`M${sx} 56 Q${sx-side*10} 64 ${50+side*2} 66 Q${sx-side*4} 70 ${sx+side*2} 66Z`:`M${sx} 56 Q${sx+side*10} 66 ${sx+side*4} 80 Q${sx-side*2} 74 ${sx-side*3} 62Z`;
    const w=P(d,c2)+P(d,'#FFFFFF',' opacity=".08"');return up?`<g class="a30xarm a30xwv" style="transform-box:fill-box;transform-origin:0% 100%">${w}</g>`:w};
  s+=wing(-1)+wing(1);if(pose==='namaste')s+=P('M47 67 Q48 58 50 56 Q52 58 53 67Z',c2);
  let h=P('M30 22 L28 8 L40 16Z',c2)+P('M70 22 L72 8 L60 16Z',c2)+headBall(50,34,21,c,c2)+P('M33 34 Q34 22 50 22 Q66 22 67 34 Q66 46 50 48 Q34 46 33 34Z','#F2D8B0')+hi(40,20,6,2.6,.4,-15);
  h+=face(pose,42,58,33,3,0,{noMouth:1,ec:'#3A2A2A'});
  h+=C(42,33,6.4,'none',' stroke="#F2B840" stroke-width="1.6"')+C(58,33,6.4,'none',' stroke="#F2B840" stroke-width="1.6"')+SL('M48.4 32 Q50 31 51.6 32','#F2B840',1.4)+hi(39,30,1.4,.8,.5);
  h+=P(pose==='talk'?'M47 40 L50 47 L53 40Z':'M47 40 Q50 46 53 40Z','#FFA03A')+(pose==='talk'?E(50,43,1.4,1.4,'#B8502E'):'');
  return s+headG(h)},
 // 河狸木木：扁尾巴，抱一根小樹枝
 beaver58:(pose='stand')=>{const c='#B57A48',c2='#8A5430';let s=shd(50,96,24,3.4);
  s+=`<g class="a30xtl" style="transform-box:fill-box;transform-origin:10% 20%">${P('M60 80 Q74 70 84 76 Q90 84 82 90 Q72 94 62 88Z','#6A4A3A')+SL('M66 80 l14 8 M70 77 l12 6 M64 85 l14 -6 M70 89 l10 -10','#5A3A2E',1,' opacity=".7"')+hi(74,77,4,1.4,.25)}</g>`;
  s+=feet('#7A5038',{rx:7,ry:3.4})+R(37,80,11,12,c2,5)+R(52,80,11,12,c2,5);
  s+=body(c,c2,'#E8C8A0');
  const twig=T(pose==='wave'||pose==='talk'?34:34,70,1,`<g transform="rotate(-38)">${SL('M-4 14 L4 -18','#9A6A3A',2.6)+SL('M1 -6 l6 -4','#9A6A3A',1.6)+E(9,-12,4,2.2,'#6CC46A',' transform="rotate(-30 9 -12)"')+E(5,-20,3.4,2,'#86D27A',' transform="rotate(-60 5 -20)"')+E(-2,-2,3,1.8,'#6CC46A',' transform="rotate(30 -2 -2)"')}</g>`);
  s+=pose==='namaste'?arms(pose,'#A86E40','#8A5430'):arms(pose==='stand'?'stand':pose,'#A86E40','#8A5430');
  if(pose!=='namaste')s+=twig;
  let h=C(33,22,5.4,c2)+C(33,22,3,'#E8B898')+C(67,22,5.4,c2)+C(67,22,3,'#E8B898')+headBall(50,35,20,c,c2)+E(50,43,10,7.4,'#F2D4B0')+hi(42,23,6,3,.4,-20);
  h+=face(pose,42.6,57.4,33,2.6,0,{noMouth:1});
  h+=E(50,39.4,3,2.2,'#6A3A2E')+hi(49,38.6,1,.6,.6)+SL('M46 43 Q50 46 54 43','#6A3A2E',1.3)+R(47.4,43.4,2.4,4,'#FFFFFF',.8)+R(50.2,43.4,2.4,4,'#FFFFFF',.8)+(pose==='talk'?E(50,48.6,2.4,1.4,'#B8504A'):'');
  h+=SL('M40 40 l-6 -1 M40 42 l-6 1 M60 40 l6 -1 M60 42 l6 1','#8A5430',.8,' opacity=".6"');
  return s+headG(h)},
 // 狐獴望望：站得直直的，眼睛黑眼圈
 meerkat59:(pose='stand')=>{const c='#DDBB88',c2='#B8945E';let s=shd(50,96,18,3.2);
  s+=`<g class="a30xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M60 86 Q74 88 76 78 Q78 70 74 64','#C8A470',4.4)+SL('M75.6 70 Q77 66 74 63','#6A4A3A',4.4)}</g>`;
  s+=feet('#B8945E',{rx:6,ry:3})+R(39,78,9,14,c2,4.4)+R(52,78,9,14,c2,4.4);
  s+=body(c,c2,'#F4E0BC',{d:'M39 50 Q32 66 36 84 Q50 92 64 84 Q68 66 61 50 Q50 46 39 50Z',bw:8.4,bh:14,bx:0});
  s+=SL('M44 56 h3 M53 56 h3 M45 62 h2 M54 62 h2','#C8A470',1,' opacity=".6"');
  const mh=pose==='stand'?{stand:[[45,62],[55,62]]}:null;
  if(pose==='stand'){s+=arm(40,54,46,62,'#D0AC78','#B8945E',6.4)+arm(60,54,54,62,'#D0AC78','#B8945E',6.4)+E(46,64,2.6,1.8,'#B8945E')+E(54,64,2.6,1.8,'#B8945E')}
  else s+=arms(pose,'#D0AC78','#B8945E',{w:6.6,sl:[40,54],sr:[60,54]});
  let h=E(33,32,4,4.4,c2)+E(33,32,2,2.4,'#6A4A3A')+E(67,32,4,4.4,c2)+E(67,32,2,2.4,'#6A4A3A')+headBall(50,30,17,c,c2)+P('M38 38 Q42 52 50 54 Q58 52 62 38Z',c)+E(50,46,6,4,'#F4E0BC')+hi(42,20,5,2.4,.45,-20);
  h+=E(43,31,5,5.6,'#6A4A3A',' transform="rotate(-12 43 31)"')+E(57,31,5,5.6,'#6A4A3A',' transform="rotate(12 57 31)"');
  h+=face(pose,43,57,31,2.5,0,{noMouth:1,ec:'#1E1420'}).replace(/#2A1E36/g,'#FFF4E0');
  h+=E(50,50.6,2.6,1.8,'#4A3030')+hi(49.2,50,.9,.5,.6)+(pose==='talk'?E(50,54.4,1.8,1.4,'#B8504A'):SL('M47.6 53.4 Q50 55.4 52.4 53.4','#4A3030',1.1));
  return s+headG(h)},
 // 鴨嘴獸扁扁：深棕色圓身體、寬寬扁扁的淡灰藍鴨嘴（臉朝右邊一點，一眼看出是鴨嘴）、海狸那種扁尾巴、有蹼的腳，戴遮陽帽
 platypus60:(pose='stand')=>{const c='#7A5236',c2='#5A3A26',bill='#A9BAD6',billD='#8798B8';let s=shd(48,96,26,3.4);
  s+=`<g class="a30xtl" style="transform-box:fill-box;transform-origin:95% 30%">${P('M34 80 Q18 74 8 80 Q2 88 8 94 Q20 98 36 90Z','#6A4A32')+SL('M12 82 L30 92 M10 88 L28 86 M16 78 L22 95 M24 78 L28 94','#4E3424',1,' opacity=".55"')+hi(16,82,5,1.4,.25)}</g>`;
  const foot=(x)=>P(`M${x-7} 94 Q${x-8} 88 ${x} 87 Q${x+8} 88 ${x+7} 94 Q${x+3.5} 92 ${x} 94 Q${x-3.5} 92 ${x-7} 94Z`,billD)+SL(`M${x-4} 92 L${x-2} 88 M${x} 93 V88 M${x+4} 92 L${x+2} 88`,'#6E7FA0',.8,' opacity=".7"');
  s+=R(37,80,10,10,c2,5)+R(53,80,10,10,c2,5)+foot(42)+foot(58);
  s+=body(c,c2,'#C8A27E',{bw:11,bh:12});
  const web=(x,y)=>P(`M${x-4} ${y+1} Q${x} ${y+6} ${x+4} ${y+1} Q${x} ${y-3} ${x-4} ${y+1}Z`,bill);
  const [L,Rr]=HANDS[pose]||HANDS.stand;
  if(pose==='namaste')s+=arms(pose,'#6E4A30',c2,{w:7.4});
  else{s+=arm(38,60,L[0],L[1],'#6E4A30',c2,7.4)+web(L[0],L[1]+2);
   s+=pose==='wave'?`<g class="a30xarm a30xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,Rr[0],Rr[1],'#6E4A30',c2,7.4)+web(Rr[0],Rr[1]-3)}</g><g opacity=".75">${SL(`M${Rr[0]+6} ${Rr[1]-7} q4 5 2 11 M${Rr[0]+10} ${Rr[1]-10} q5 7 2 15`,'#FFC24D',1.6)}</g>`:arm(62,60,Rr[0],Rr[1],'#6E4A30',c2,7.4)+web(Rr[0],Rr[1]+2)}
  let h=headBall(46,36,17,c,c2)+hi(39,27,5,2.6,.35,-20);
  // 眼睛在鴨嘴上面、偏左；鴨嘴往右邊伸出去，寬寬扁扁
  h+=pose==='happy'?happyEyes(39,50,32,2.4,'#2A1E36'):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(39,32,2.4,2.8)}${eye(50,31.4,2.3,2.7)}</g>`;
  h+=cheek(35,39,2.4,.55);
  h+=P('M48 38 Q50 32.6 60 32.8 H76 Q84 33 84 39.6 Q84 46 76 46.4 H60 Q50 46 48 42Z',bill)+P('M50 39.6 Q60 40.4 84 39.6','none',` stroke="${billD}" stroke-width="1.2"`)+E(70,35.6,8,1.6,'#FFFFFF',' opacity=".45"')+C(76,36.6,.9,'#6E7FA0')+C(79,36.6,.9,'#6E7FA0');
  if(pose==='talk')h+=P('M52 41 Q66 48 82 41 Q66 44 52 41Z','#C8606A');
  else if(pose==='happy'||pose==='wave')h+=SL('M54 42.4 Q66 45 80 42.4','#6E7FA0',1);
  const g=uid('ht');h+=`<defs>${lg(g,[[0,'#FFE8A0'],[1,'#F2C860']])}</defs>`+E(46,21,25,5.6,`url(#${g})`)+P('M33 21 Q33 6 46 6 Q59 6 59 21Z',`url(#${g})`)+R(33,15,26,4.4,'#4FC4AE',1.6)+P('M55 15 l6 -2 l-1 5z','#4FC4AE')+hi(40,10,4,1.6,.5)+SL('M23 23 q23 4 46 0','#E8B850',.8,' opacity=".6"');
  return s+headG(h)}
};

// 奇異鳥奇奇（不會飛、圓滾滾；長長的嘴）
FR.kiwi30=(pose='stand')=>{const c='#A8805A',c2='#7E5A3A';let s=shd(50,96,24,3.4);
 s+=SL('M42 82 L40 92 M40 92 l-5 2 M40 92 l4 3 M58 82 L60 92 M60 92 l5 2 M60 92 l-4 3','#F2B066',2.8);
 const g=uid('kw');s+=`<defs>${rg(g,[[0,lt(c,.3)],[.6,c],[1,c2]],.38,.3,.8)}</defs>`+fluff(50,62,28,25,'#93704E',26,0,360)+E(50,62,28,25,`url(#${g})`);
 for(let i=0;i<9;i++)s+=SL(`M${34+(i%3)*12+(i>5?4:0)} ${50+Math.floor(i/3)*10} q3 3 6 0`,dk(c,.12),1.2,' opacity=".6"');
 const wing=pose==='wave'?`<g class="a30xarm a30xwv" style="transform-box:fill-box;transform-origin:0% 100%">${E(76,52,4.6,8,c2,' transform="rotate(30 76 52)"')}</g>`:E(76,64,4,7,c2,' transform="rotate(-20 76 64)"');
 s+=E(24,64,4,7,c2,' transform="rotate(20 24 64)"')+wing+E(50,70,14,11,lt(c,.25),' opacity=".7"');
 let h=fluff(50,36,14,14,c,14,150,390)+headBall(50,36,15,c,c2)+hi(44,28,4,2,.4,-20)+face(pose,44.6,55.4,35,2.6,0,{noMouth:1});
 h+=P(pose==='namaste'?'M48 41 Q50 40 52 41 L51 60 Q50 61 49 60Z':'M49 40 Q53 38.6 55 40.6 L68 48.6 L66.4 50.6Z','#F2C890')+(pose==='namaste'?C(50,60.4,1.8,'#F2C890'):C(67.6,50,2.2,'#F2C890'))+(pose==='talk'?E(52,44,1.6,1.4,'#B8504A'):'');
 if(pose==='namaste')s+=P('M46 64 Q47 56 50 54 Q53 56 54 64Z',c2);
 return s+headG(h)};
// 海鷗姊姊（白色圓圓的鳥，灰翅膀，黃嘴，戴小領巾）
FR.gull30=(pose='stand')=>{const c='#FFFFFF',c2='#D8E0EE';let s=shd(50,96,20,3.2);
 s+=SL('M44 84 V92 M56 84 V92','#FFB84A',2.6)+E(43,93,4,1.6,'#FFB84A')+E(57,93,4,1.6,'#FFB84A');
 s+=body(c,c2,'',{d:'M36 56 Q28 72 34 86 Q50 92 66 86 Q72 72 64 56 Q50 50 36 56Z'});
 const wg=(side,up)=>{const x=side<0?36:64;const d=up?`M${x} 60 Q${x+16} 50 ${x+14} 36 Q${x+6} 46 ${x-2} 62Z`:`M${x} 58 Q${x+side*12} 66 ${x+side*6} 82 Q${x} 76 ${x-side*2} 64Z`;const w=P(d,'#A8B4C8');return up?`<g class="a30xarm a30xwv" style="transform-box:fill-box;transform-origin:0% 100%">${w}</g>`:w};
 s+=wg(-1,0)+wg(1,pose==='wave')+P('M40 56 Q50 64 60 56 L56 64 Q50 66 44 64Z','#7EC6F0')+P('M50 64 l-4 8 h8z','#7EC6F0');
 let h=headBall(50,38,16,c,c2)+hi(43,30,4,2,.5,-20)+face(pose,44,56,36,2.3,0,{noMouth:1})+P(pose==='talk'?'M47 42 L58 44 L47 47Z':'M47 42 Q56 42 58 44 Q56 46 47 46Z','#FFC24A')+(pose==='talk'?P('M48 44.6 L56 44.6 L48 46Z','#E8803A'):'');
 return s+headG(h)};
// 小兔妮妮（奶茶色小兔，揹著小草帽；手上有小行李箱）和兔奶奶（白色，戴眼鏡、披肩）
const bunnyF=(o)=>(pose='stand')=>{const c=o.c,c2=o.c2;let s=shd(50,96,20,3.2);
 s+=feet(dk(c,.08))+R(39,80,9,12,c2,4.4)+R(52,80,9,12,c2,4.4);
 s+=body(o.coat||c,o.coat2||c2,o.belly||'');if(o.shawl)s+=P('M34 60 Q50 74 66 60 L64 68 Q50 80 36 68Z',o.shawl)+C(50,72,2.4,'#FFCB4D');
 s+=arms(pose,c,c2,{w:7});
 if(o.case&&pose!=='wave'&&pose!=='namaste')s+=T(67,78,1,R(-6,-2,12,13,'#FF8A80',3)+R(-3,-5,6,4,'none',1.6,' stroke="#C8604A" stroke-width="1.4"')+R(-6,3,12,2,'#E2635C'));
 let h=E(42,16,5,14,c,' transform="rotate(-8 42 16)"')+E(42,16,2.6,10,'#FFC8D4',' transform="rotate(-8 42 16)"')+E(58,16,5,14,c,' transform="rotate(8 58 16)"')+E(58,16,2.6,10,'#FFC8D4',' transform="rotate(8 58 16)"');
 h+=headBall(50,38,17,c,c2)+hi(43,29,4.4,2.2,.45,-20)+face(pose,43.6,56.4,37,2.4,46);
 h+=E(50,42,2,1.4,'#E87A9A');
 if(o.glasses)h+=C(43.6,37,5,'none',' stroke="#B8885A" stroke-width="1.3"')+C(56.4,37,5,'none',' stroke="#B8885A" stroke-width="1.3"')+SL('M48.6 36.6 h2.8','#B8885A',1.2);
 if(o.bow)h+=P('M54 24 q6 -6 10 -1 q-4 4 -10 1z M54 24 q6 6 10 1 q-4 -4 -10 -1z','#FF8FB8')+C(55,24,1.8,'#FF6FA0');
 return s+headG(h)};
FR.bunny30=bunnyF({c:'#F2DCC0',c2:'#D8B890',belly:'#FFF6EA',coat:'#7EC6F0',coat2:'#5AAEE0',bow:1,case:1});
FR.granny30=bunnyF({c:'#FFFFFF',c2:'#DCD8EA',belly:'#FFF6FA',coat:'#C8A8E8',coat2:'#A888D8',shawl:'#FFB8D0',glasses:1});

const CSS30=`.a30xhd{animation:a30xHd 4.8s ease-in-out infinite}
@keyframes a30xHd{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}
.a30xwv{animation:a30xWv 1.5s ease-in-out infinite}
@keyframes a30xWv{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(14deg)}}
.a30xtl{animation:a30xTl 2.8s ease-in-out infinite}
@keyframes a30xTl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.a30xtk{animation:a30xTk 3.6s ease-in-out infinite}
@keyframes a30xTk{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(7deg)}}
.a30xst{animation:a30xSt 3s ease-in-out infinite}
@keyframes a30xSt{0%,100%{opacity:.15;transform:translateY(2px)}50%{opacity:.6;transform:translateY(-3px)}}
.a30xfl{animation:a30xFl 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 50%}
@keyframes a30xFl{0%,100%{transform:skewY(0deg)}50%{transform:skewY(3deg)}}
.a30xbf{animation:a30xBf 7s ease-in-out infinite alternate}
@keyframes a30xBf{0%{transform:translate(0,0)}50%{transform:translate(22px,-10px)}100%{transform:translate(44px,2px)}}
.a30xwk{animation:a30xWk 16s linear infinite alternate}
@keyframes a30xWk{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
.a30xoar{animation:a30xOar 1.6s ease-in-out infinite}
@keyframes a30xOar{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(18deg)}}
.a30xhang{animation:a30xHang 3.4s ease-in-out infinite}
@keyframes a30xHang{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.a30xflap{animation:a30xFlap .9s ease-in-out infinite}
@keyframes a30xFlap{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(16deg)}}
.a30xswim{animation:a30xSwim 8s ease-in-out infinite alternate}
@keyframes a30xSwim{from{transform:translateX(-12px)}to{transform:translateX(12px)}}
.a30xspin{animation:a30xSpin 40s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes a30xSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.a30xoar,.a30xhang,.a30xflap,.a30xswim,.a30xspin,.a30xhd,.a30xwv,.a30xtl,.a30xtk,.a30xst,.a30xfl,.a30xbf,.a30xwk{animation:none!important}}
body.lite .a30xoar,body.lite .a30xhang,body.lite .a30xflap,body.lite .a30xswim,body.lite .a30xspin,body.lite .a30xhd,body.lite .a30xwv,body.lite .a30xtl,body.lite .a30xtk,body.lite .a30xst,body.lite .a30xfl,body.lite .a30xbf,body.lite .a30xwk{animation:none!important}`;
