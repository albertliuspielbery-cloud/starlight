/* ---- g_piece32：身體拼圖零件（給 A32 的 body32；名字照 dev/a32.txt）。五官和滑水道分開，滑水道一律 st_ 開頭。
 *   face（300×300，遊戲裡小朋友的圓臉＋頭髮＋脖子、肩膀、衣服；還沒放五官的位置是淡淡的虛線影子；五官位置照 A32 n32a2 的 FSL：眉毛 22/23/56/15、眼睛 20/38/60/17、鼻子 36/55/28/15、嘴巴 30/70/40/15、耳朵 1/40 和 83/40 16×24，單位％）
 *   eyes ears nose mouth brows（100×40）、ear_l ear_r（30×50）、joint_sticker（60×60，喀啦先生關節貼紙）、st_mouth st_eso st_stom st_small st_large（64×64，滑水道五站，顏色同 slide68）。 ---- */
// 五官的形狀（100×40、30×50 自己的座標）；放到臉上時照 A32 格子的大小（meet）換算，跟影子完全同一個位置
const FQ32={brows:[66,69,168,45,100,40],eyes:[60,114,180,51,100,40],nose:[108,165,84,45,100,40],mouth:[90,210,120,45,100,40],ear_l:[3,120,48,72,30,50],ear_r:[249,120,48,72,30,50]};
const fput=(k,c)=>{const [x,y,w,h,vw,vh]=FQ32[k],q=Math.min(w/vw,h/vh);return `<g transform="translate(${n(x+(w-vw*q)/2)} ${n(y+(h-vh*q)/2)}) scale(${q.toFixed(4)})">${c}</g>`};
const FSK='#FFE0CF',FHC='#8A5A3A';   // 臉邊緣、耳朵同一個膚色（接起來沒有縫）；頭髮
const FP32={
 eyes:()=>[20,80].map(x=>E(x,20,14.6,18.4,'#FFFFFF')+eye(x,20.6,11.6,15.4,'#4A2E26')+E(x,28.4,6.6,4.6,'#9A6248',' opacity=".75"')).join(''),
 brows:()=>SL('M8 33 Q17 25 28 30','#9A6A48',4.6)+SL('M72 30 Q83 25 92 33','#9A6A48',4.6),
 nose:()=>E(50,18,8.6,6.4,'#F4AE98')+hi(47,15.6,2.6,1.6,.7),
 mouth:()=>P('M27 6 Q50 13 73 6 Q70 32 50 32 Q30 32 27 6Z','#C2486E')+P('M31.4 8.2 Q50 14 68.6 8.2 L67.4 13 Q50 18 32.6 13Z','#FFFFFF')+E(50,27,11,4.6,'#FF9AAE'),
 // 耳朵：圓圓的，靠臉那一邊慢慢變透明，跟臉同色，疊上去看不到邊
 ear:(r,fade)=>{const g=uid('er');return `<g transform="${r?'translate(30 0) scale(-1 1)':''}">`+(fade?`<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="30" y2="0">${stops([[0,FSK,1],[.78,FSK,1],[.96,FSK,0],[1,FSK,0]])}</linearGradient></defs>`+P('M30 9 Q24 6 17 7 Q3 10 3.4 25 Q4 41 17 43.6 Q24 44.6 30 41Z',`url(#${g})`):E(16,25,12.6,18.4,FSK))+E(13.6,25,6.4,10.4,'#FFB9A6',' opacity=".75"')+hi(9,16,1.8,3.4,.55,18)+'</g>'}};
// 還沒放五官時的淡淡虛線影子
const GSH=' fill="#FFFFFF" fill-opacity=".42" stroke="#E0A890" stroke-width="W" stroke-dasharray="D" stroke-linecap="round" stroke-linejoin="round"';
const gsh=(w,a)=>GSH.replace('"W"',`"${w}"`).replace('"D"',`"${a}"`);
const FG32={
 eyes:()=>[20,80].map(x=>`<ellipse cx="${x}" cy="20" rx="13.6" ry="17.4"${gsh(1.8,'3.4 4')}/>`).join(''),
 brows:()=>[['M8 33 Q17 25 28 30'],['M72 30 Q83 25 92 33']].map(([d])=>`<path d="${d}" fill="none" stroke="#E0A890" stroke-width="2.2" stroke-dasharray="3 4.4" stroke-linecap="round"/>`).join(''),
 nose:()=>`<ellipse cx="50" cy="18" rx="7.8" ry="5.6"${gsh(1.8,'2.8 3.6')}/>`,
 mouth:()=>`<path d="M27.6 6.6 Q50 13.4 72.4 6.6 Q69.4 31.4 50 31.4 Q30.6 31.4 27.6 6.6Z"${gsh(1.9,'3.4 4')}/>`,
 ear_l:()=>`<path d="M27 10 Q22 7 17 7 Q4 10 4.4 25 Q5 41 17 43 Q22 44 27 40"${gsh(1.6,'3 3.6')}/>`,ear_r:()=>`<g transform="translate(30 0) scale(-1 1)">${FG32.ear_l()}</g>`};
const PSV=(vb,c,k='')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="a32xpiece${k}" aria-hidden="true">${c}</svg>`;
const PC32={
 // 遊戲裡小朋友的臉（圓臉、粉紅腮紅），下面帶到脖子、肩膀和衣服；每個五官的位置有淡淡的虛線影子。
 // 這一題沒有要放的五官（簡單級的耳朵、眉毛）直接畫好（.a32xrl，CSS 看 A32 有沒有那一格；放好了影子就收起來）
 face:()=>{const f=uid('pf'),h=uid('ph'),c=uid('pc'),bg=uid('pb'),cp=uid('pk');
  const gh=(p,ks)=>`<g class="a32xgh a32xgh-${p}">${ks.map(k=>fput(k,FG32[k]())).join('')}</g>`;
  const rl=(p,s)=>`<g class="a32xrl a32xrl-${p}" display="none">${s}</g>`;
  return PSV('0 0 300 300',`<defs>${rg(f,[[0,'#FFF3EA'],[.62,'#FFE8DA'],[1,FSK]],.44,.4,.62)}${lg(h,[[0,'#A8714A'],[1,FHC]])}${lg(c,[[0,'#8ED4F8'],[1,'#5EB4EC']])}${lg(bg,[[0,'#DDF1FF'],[1,'#EFE6FF']])}<clipPath id="${cp}"><rect x="8" y="8" width="284" height="284" rx="38"/></clipPath></defs>`+
   // 圓角的小鏡子（照鏡子看自己的臉），身體到鏡子邊邊就收住，不會像半個人浮在半空
   R(1,1,298,298,'#FFFFFF',44)+R(1,1,298,298,'none',44,' stroke="#C9B6F2" stroke-width="2"')+R(8,8,284,284,`url(#${bg})`,38)+P('M30 96 L96 24 H128 L30 132Z','#FFFFFF',' opacity=".45"')+`<g clip-path="url(#${cp})">`+
   // 身體：肩膀、衣服、領子（畫在頭後面，跟頭連在一起）
   P('M34 300 Q38 262 92 250 Q120 244 150 244 Q180 244 208 250 Q262 262 266 300Z',`url(#${c})`)+R(124,236,52,34,'#FBD3BF',18)+P('M96 251 Q122 246 126 252 Q136 276 150 280 Q164 276 174 252 Q178 246 204 251 Q196 284 150 292 Q104 284 96 251Z','#FFFFFF')+P('M126 254 Q136 274 150 277 Q164 274 174 254 Q164 268 150 268 Q136 268 126 254Z','#FBD3BF')+P(star5(150,288,9),'#FFCB4D')+hi(66,274,10,5,.35,-24)+'</g>'+
   // 頭（圓圓的）
   E(150,152,112,104,`url(#${f})`)+
   // 耳朵沒有要放的時候直接畫好
   rl('ears',fput('ear_l',FP32.ear(0,1))+fput('ear_r',FP32.ear(1,1)))+
   // 腮紅、額頭亮亮
   E(86,196,18,11,'#FF9FB0',' opacity=".55"')+E(214,196,18,11,'#FF9FB0',' opacity=".55"')+
   // 頭髮：瀏海圓圓的，貼著頭；上面一撮翹翹的、一個小星星髮夾
   P('M37 140 Q24 20 150 22 Q276 20 263 140 Q250 88 206 76 Q176 100 128 74 Q70 78 37 140Z',`url(#${h})`)+P('M136 27 Q140 9 162 13 Q149 16 151 29Z',FHC)+hi(100,46,30,8,.32,-16)+
   T(214,60,1,P(star5(0,0,15),'#FFD25A')+P(star5(0,0,8),'#FFEFA8'))+
   gh('brows',['brows'])+gh('eyes',['eyes'])+gh('nose',['nose'])+gh('mouth',['mouth'])+gh('ears',['ear_l','ear_r'])+rl('brows',fput('brows',FP32.brows())),' a32xpiece-face')},
 eyes:()=>PSV('0 0 100 40',FP32.eyes()),brows:()=>PSV('0 0 100 40',FP32.brows()),nose:()=>PSV('0 0 100 40',FP32.nose()),mouth:()=>PSV('0 0 100 40',FP32.mouth()),
 ears:()=>PSV('0 0 100 40',`<svg x="10" y="0" width="24" height="40" viewBox="0 0 30 50">${FP32.ear(0)}</svg><svg x="66" y="0" width="24" height="40" viewBox="0 0 30 50">${FP32.ear(1)}</svg>`),
 ear_l:()=>PSV('0 0 30 50',FP32.ear(0,1)),ear_r:()=>PSV('0 0 30 50',FP32.ear(1,1)),
 joint_sticker:()=>{const g=uid('js');return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" class="a32xpiece" aria-hidden="true"><defs>${rg(g,[[0,'#FFF2A8'],[1,'#FFC93C']],.4,.35,.7)}</defs>${C(30,31,26,'#000000',' opacity=".08"')}${['#FF7E7E','#FFA552','#7ED67A','#5EC2F2','#A98CF2'].map((c,i)=>P(`M30 30 L${n(30+28*Math.cos((i*72-90)*D2R))} ${n(30+28*Math.sin((i*72-90)*D2R))} A28 28 0 0 1 ${n(30+28*Math.cos((i*72-18)*D2R))} ${n(30+28*Math.sin((i*72-18)*D2R))}Z`,c)).join('')}${C(30,30,21,`url(#${g})`)}${P(star5(30,31,13),'#FFFFFF')}${C(30,31,3,'#FFCB4D')}${hi(22,20,5,2.4,.7,-30)}</svg>`},
 st:(k)=>{const W=s=>`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" class="a32xpiece a32xst-${k}" aria-hidden="true">${C(32,32,30,'#FFFFFF')}${s}</svg>`;
  if(k==='mouth')return W(C(32,32,30,'#FFE0EA')+P('M8 46 Q8 12 32 12 Q56 12 56 46Z','#FF7FA0')+P('M14 46 Q14 20 32 20 Q50 20 50 46Z','#C2486E')+[18,25,32,39,46].map(x=>R(x-3,20+Math.abs(x-32)*.18,6,6,'#FFFFFF',2)).join('')+P('M20 46 Q32 32 44 46Z','#FF9AB0')+hi(20,16,5,2,.5));
  if(k==='eso')return W(C(32,32,30,'#FFF0DC')+SL('M14 14 Q20 34 50 50','#FF9A3C',15)+SL('M14 14 Q20 34 50 50','#FFC27A',10)+SL('M14 14 Q20 34 50 50','#FFFFFF',2,' stroke-dasharray="2 7" opacity=".8"'));
  if(k==='stom')return W(C(32,32,30,'#FFF8D8')+E(32,38,24,15,'#FFC93C')+E(32,36,20,11,'#FFE680')+E(32,35,16,8,'#7ED6F0')+SL('M22 35 Q28 29 36 31 Q42 33 40 37','#FFFFFF',2,' opacity=".85"')+C(20,22,3,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"')+C(44,20,2.4,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"'));
  if(k==='small')return W(C(32,32,30,'#E6F8E8')+SL('M12 16 Q32 8 46 16 Q52 24 32 26 Q14 28 16 36 Q20 44 46 42 Q54 48 34 54','#5CC57A',10)+SL('M12 16 Q32 8 46 16 Q52 24 32 26 Q14 28 16 36 Q20 44 46 42 Q54 48 34 54','#A6EBAF',6)+[[30,12],[22,30],[40,44]].map(([x,y],i)=>C(x,y,2.2,['#FFCB4D','#FF8A80','#FFFFFF'][i])).join(''));
  if(k==='large')return W(C(32,32,30,'#EEE8FF')+SL('M14 52 V22 Q14 12 24 12 H40 Q50 12 50 22 V52','#9A7CF0',13)+SL('M14 52 V22 Q14 12 24 12 H40 Q50 12 50 22 V52','#C8B4FF',8)+P(star5(32,40,6),'#FFD84D')+hi(18,20,2,5,.5));
  return ''}};
const PIECE32={face:PC32.face,eyes:PC32.eyes,brows:PC32.brows,nose:PC32.nose,mouth:PC32.mouth,ears:PC32.ears,ear_l:PC32.ear_l,ear_r:PC32.ear_r,joint_sticker:PC32.joint_sticker,
 st_mouth:()=>PC32.st('mouth'),st_eso:()=>PC32.st('eso'),st_stom:()=>PC32.st('stom'),st_small:()=>PC32.st('small'),st_large:()=>PC32.st('large')};
// 喀啦先生（ART32.friend('kala',pose)，100×100）手肘、膝蓋圓球的真正位置（％）：A32 的 JP 寫的是 A32 自己畫的人偶，請照這個表放貼紙格子
const KALAPOS32={stand:{elbow:[[31,51.4],[69,51.4]],knee:[[43.6,81.6],[56.4,81.6]]},bend:{elbow:[[25.4,53],[74.6,53]],knee:[[36.4,82],[63.6,82]]}};
