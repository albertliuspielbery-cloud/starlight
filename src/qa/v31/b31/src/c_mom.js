/* ---- c_mom：第 33 章故事小段的媽媽（大人比例、低馬尾、圍裙，圓潤全身，100×100；比主角高約 1.3 倍由故事畫面決定）、
        第 44 章保育員阿森的帽子（W29 的帽子太小、耳朵從帽沿兩邊冒出來 → 換成大一點的圓邊探險帽，帽沿蓋住耳朵）—— 2026-12-15 星光工作室 Starlight Studio ---- */
const MOMC={skin:['#FFEDE2','#FFE4D4','#F2C4AE'],hair:['#9A6A4A','#6E4A34'],top:['#FFF1B8','#FFDE84'],skirt:['#FFB0C6','#EE85A6'],apron:'#F6FFF9',shoe:'#E46E8E'};
function momArm(x1,y1,x2,y2,x3,y3,sk){const d=x3==null?`M${x1} ${y1} L${x2} ${y2}`:`M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}`;const hx=x3==null?x2:x3,hy=x3==null?y2:y3;
 return SL(d,MOMC.skin[2],5.6)+SL(d,MOMC.skin[1],4.4)+C(hx,hy,3.1,MOMC.skin[1])+C(hx-.8,hy-.9,1,'#FFFFFF',' opacity=".6"')}
function momBody(pose='stand'){const u=uid('mom');const sk=`${u}s`,hr=`${u}h`,tp=`${u}t`,sr=`${u}k`;
 let d=`<defs>${rg(sk,[[0,MOMC.skin[0]],[.7,MOMC.skin[1]],[1,MOMC.skin[2]]],.42,.38,.7)}${lg(hr,[[0,MOMC.hair[0]],[1,MOMC.hair[1]]])}${lg(tp,[[0,MOMC.top[0]],[1,MOMC.top[1]]])}${lg(sr,[[0,MOMC.skirt[0]],[1,MOMC.skirt[1]]])}</defs>`;
 d+=shd(50,96,18,2.8);
 // 低馬尾（在頭和身體後面，垂到右肩後）
 d+=P('M57 24 Q69 28 68 42 Q67 51 60 54 Q64 44 61 36 Q59 30 55 28Z',`url(#${hr})`)+SL('M62 32 Q65 40 63 48','#B88A66',1.2,' opacity=".6"');
 // 腿、鞋
 d+=R(44.2,78,4.8,14,MOMC.skin[1],2.4)+R(51,78,4.8,14,MOMC.skin[1],2.4)+E(46,93.2,5.6,3.2,MOMC.shoe)+E(54.6,93.2,5.6,3.2,MOMC.shoe)+E(44.6,92.2,2,1,'#FFFFFF',' opacity=".55"')+E(53.2,92.2,2,1,'#FFFFFF',' opacity=".55"');
 // 長裙
 d+=P('M38.6 50 Q34.4 66 30.6 82 Q50 88.6 69.4 82 Q65.6 66 61.4 50Z',`url(#${sr})`)+SL('M36.6 64 Q35 72 34 79','#FFFFFF',1.6,' opacity=".35"')+SL('M31.4 81.4 Q50 87 68.6 81.4','#D86A90',1.4,' opacity=".6"');
 // 上衣
 d+=P('M40.4 31.4 Q50 28.6 59.6 31.4 Q63.4 33.6 63 41 L62 52 H38 L37 41 Q36.6 33.6 40.4 31.4Z',`url(#${tp})`);
 // 圍裙（胸前＋下襬、肩帶、腰帶、口袋愛心）
 d+=R(43.6,35,12.8,15,MOMC.apron,4)+P('M39.6 51 H60.4 Q61.6 64 63 76 Q50 80 37 76 Q38.4 64 39.6 51Z',MOMC.apron)+SL('M44.6 35.4 L41.6 31.6 M55.4 35.4 L58.4 31.6','#BFE8D0',1.8)+
  R(37.8,49.4,24.4,3.6,'#8ED2AE',1.8)+R(45.6,59,8.8,7.6,'#E2F6EA',2.4)+P('M50 64.6 Q47.4 62.6 47.6 61 Q48 59.6 50 60.8 Q52 59.6 52.4 61 Q52.6 62.6 50 64.6Z','#FF8FB0')+hi(41.6,58,1.4,6,.5)+SL('M37.4 75.4 Q50 79 62.6 75.4','#BFE8D0',1.4);
 // 泡泡袖
 d+=C(38.8,35,5.2,`url(#${tp})`)+C(61.2,35,5.2,`url(#${tp})`)+hi(37.6,33.2,1.8,1.1,.7)+hi(60,33.2,1.8,1.1,.7);
 // 手（動作）
 let item='';
 if(pose==='wave')d+=momArm(37,38,34.6,56)+momArm(63,37,71,32,72.6,22.6);
 else if(pose==='talk')d+=momArm(37,38,34.6,56)+momArm(63,37,70,44,70.6,36);
 else if(pose==='hold'){d+=momArm(37.4,38,39,52,45.4,55.4)+momArm(62.6,38,61,52,54.6,55.4);item=E(50,56.6,9.6,2.6,'#FFFFFF')+P('M40.4 56.4 Q41.6 64.6 50 65 Q58.4 64.6 59.6 56.4Z','#FFB0C6')+E(50,56.6,8.4,1.9,'#FFE6A8')+hi(44,59,1.6,1,.7)}
 else d+=momArm(37,38,34.4,56)+momArm(63,38,65.6,56);
 d+=item;
 // 脖子、頭
 d+=R(47.4,27,5.2,6,MOMC.skin[2],2.4)+C(37.6,20.4,2.6,MOMC.skin[1])+C(62.4,20.4,2.6,MOMC.skin[1])+C(50,19,12.6,`url(#${sk})`);
 // 頭髮（旁分瀏海＋頭頂），髮圈
 d+=P('M37.2 21 Q35.6 6.4 50 5.8 Q64.4 6.4 62.8 21 Q61.4 13.6 55 12.4 Q50.4 16.4 41 17.4 Q38.6 18.4 37.2 21Z',`url(#${hr})`)+SL('M43 9.4 Q48 7.6 53.6 8.4','#C8987A',1.6,' opacity=".7"')+
  C(59.6,27.2,2.4,'#FF8FB0')+C(59,26.6,.8,'#FFFFFF',' opacity=".7"');
 // 臉
 d+=(pose==='happy'?SL('M43.4 20.6 Q45.4 18.6 47.4 20.6 M52.6 20.6 Q54.6 18.6 56.6 20.6','#3A2A4A',1.3):eye(45.4,20.4,1.75,2.1)+eye(54.6,20.4,1.75,2.1))+
  SL('M43 16 Q45.2 15.2 47.2 15.8 M52.8 15.8 Q54.8 15.2 57 16','#B08060',.8)+
  E(42.4,24,2.4,1.5,'#FF9AB0',' opacity=".55"')+E(57.6,24,2.4,1.5,'#FF9AB0',' opacity=".55"')+
  (pose==='talk'?P('M47.6 25 Q50 28.6 52.4 25 Q50 25.8 47.6 25Z','#C85A74'):SL('M47.4 25 Q50 27.4 52.6 25','#C85A74',1.1))+SL('M41.4 12.4 Q44 9.8 47.6 9.4','#FFFFFF',1.4,' opacity=".35"');
 return d}
const momSVG31=(pose)=>svgW('0 0 100 100',momBody(pose),'b31mom');
const momHead31=()=>svgW('35 4 30 30',momBody('stand'),'b31mom');
// 保育員的帽子：大一點的卡其色圓邊探險帽（帽頂、深色帽帶、綠葉徽章、白色亮面），帽沿蓋住耳朵
const KHAT31=()=>{const u=uid('kh');return `<defs>${lg(u,[[0,'#E8D29C'],[1,'#C8A868']])}</defs>`+
 P('M22.6 18.4 Q50 9.6 77.4 18.4 Q80 24.4 50 24.2 Q20 24.4 22.6 18.4Z','#B89A5E')+P('M25 18.6 Q50 11.6 75 18.6','none',' stroke="#D8BE84" stroke-width="1.4" opacity=".8"')+
 P('M34.4 18.6 Q33.6 2.6 50 1.8 Q66.4 2.6 65.6 18.6 Q50 15.8 34.4 18.6Z',`url(#${u})`)+P('M34.6 13.8 Q50 11 65.4 13.8 L65.6 18.4 Q50 15.6 34.4 18.4Z','#8A6A3A')+
 hi(43,6.4,4.4,1.8,.55,-12)+P('M58.8 11.6 Q62.4 7.4 66 10 Q64 13.6 58.8 11.6Z','#5AB86A')+SL('M59.6 11.4 L64.4 9.8','#3E9A50',.7)+E(50,23,20,1.2,'#3A2A4A',' opacity=".12"')};
const KHATRE=/<path d="M36\.6 15\.4 Q37 4\.6 50 4[\s\S]*?<path d="M59 10\.4 Q62 7 64\.6 9\.4 Q63 12 59 10\.4Z" fill="#5AB86A"\/>/;
const kfix31=s=>{s=String(s||'');return KHATRE.test(s)?s.replace(KHATRE,KHAT31()):s};
G.B31MK={mom:momSVG31,momHead:momHead31,kfix:kfix31,hat:KHAT31,
 keeper:p=>{try{const W=G.W29ART;return kfix31((W.keeperSVG0||W.keeperSVG)(p||'stand'))}catch(e){return ''}},
 keeperHead:()=>{try{const s=G.B31MK.keeper('stand');return s.replace(/viewBox="[^"]*"/,'viewBox="22 0 56 56"')}catch(e){return ''}}};
