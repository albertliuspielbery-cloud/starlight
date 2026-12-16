/* ---- f_hero2：藝術節衣服——小指揮家禮服 cond31／b_cond31（附指揮棒）、舞衣 dance31／b_dance31。公主王子同一套顏色和花樣 ---- */
const CD={c:'#4A4AA8',l:'#7878D8',dk:'#33337E',sh:'#3A3460',gd:'#FFCB4D',rd:'#E84A6A',wt:'#FFFFFF'};
const DN={pk:'#FF9AC8',pl:'#FFE2F0',li:'#B8A4F4',ld:'#9A84E4',wt:'#FFFFFF',gd:'#FFD24D'};
const baton=(hx,hy,tx,ty)=>SL(`M${hx} ${hy} L${tx} ${ty}`,'#A89878',2.8)+SL(`M${hx} ${hy} L${tx} ${ty}`,'#FFFDF2',1.6)+SL(`M${hx} ${hy} L${n(hx+(tx-hx)*.22)} ${n(hy+(ty-hy)*.22)}`,'#C8925A',3.2)+C(tx,ty,1.1,'#FFF2A8');
const noteS=(x,y,c)=>SL(`M${x} ${y} v-6 l4 -1.4 v5`,c,1.1)+C(x-1,y,1.4,c)+C(x+3,y-1.4,1.4,c);
const bowTie=(x,y,k=1)=>P(`M${x} ${y} L${x-5*k} ${y-3*k} Q${x-6*k} ${y} ${x-5*k} ${y+3*k}Z M${x} ${y} L${x+5*k} ${y-3*k} Q${x+6*k} ${y} ${x+5*k} ${y+3*k}Z`,CD.rd)+C(x,y,1.5*k,'#FF7A90');
Object.assign(S61DRESS,{
 cond31:{shape:'short',c:CD.c,l:CD.l,dk:CD.dk,pat:'s61cond',pc:CD.gd,idol:{s51:'cond31',sl:CD.c,se:CD.dk,sh:CD.sh}},
 dance31:{shape:'tutu',c:DN.pk,l:DN.pl,pat:'s61dance',pc:DN.wt,idol:{s51:'dance31',sl:DN.pk,se:DN.li,sh:DN.pk}}});
Object.assign(S61BOY,{
 b_cond31:{n:'小指揮家禮服',k:'jacket',c:CD.c,l:CD.l,p:'#36366A',s:CD.sh,s51:{t:'cond31'},chapter:61},
 b_dance31:{n:'舞衣',k:'jacket',c:'#FFFFFF',l:'#FFFFFF',p:'#EDE6FF',s:DN.pk,s51:{t:'dance31'},chapter:63}});
S61BOY.cond31=Object.assign({},S61BOY.b_cond31);S61BOY.dance31=Object.assign({},S61BOY.b_dance31);
Object.assign(S61X.DRESS_NAME,{cond31:'小指揮家禮服',b_cond31:'小指揮家禮服',dance31:'舞衣',b_dance31:'舞衣'});
Object.assign(S61PAT,{
 s61cond:(x,y,c,i)=>{if(i!==0)return '';return SL('M30.6 131 Q60 139.6 89.4 131',CD.gd,2.2)+[[38,122],[52,128],[68,127],[82,121]].map(([a,b],k)=>k%2?noteS(a,b,CD.gd):P(star5(a,b,2.4),CD.gd)).join('')},
 s61dance:(x,y,c,i)=>{if(i!==0)return '';return [[36,118],[48,126],[60,120],[72,127],[84,118],[42,132],[78,133]].map(([a,b],k)=>P(star5(a,b,k%2?1.8:2.4),k%3?DN.wt:DN.gd)).join('')+SL('M30 126 Q60 134 90 126',DN.li,1.4,' opacity=".7"')}});
Object.assign(S61JK,{
 // 公主指揮家：短燕尾外套（後面兩片燕尾從裙子兩邊垂下來）、白襯衫、紅領結、金釦子；右手拿指揮棒（在手的下面一層，手會握住）
 cond31:(g,D,J)=>{let o=P('M44 100 Q40 116 44 132 L49 128 Q47 114 48 102Z M76 100 Q80 116 76 132 L71 128 Q73 114 72 102Z',CD.dk);
  o+=P('M47 76.6 Q36 77 31.6 88 L39 94 Q41 88 46.6 85Z M73 76.6 Q84 77 88.4 88 L81 94 Q79 88 73.4 85Z',CD.c)+SL('M32 88.6 L39 93.6 M88 88.6 L81 93.6',CD.gd,1.8);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',CD.c)+P('M53 77.6 L60 96 L67 77.6 Q60 80 53 77.6Z',CD.wt)+P('M52 77.4 L58 95 L51 92 L46.4 80Z M68 77.4 L62 95 L69 92 L73.6 80Z',CD.l);
  o+=bowTie(60,80.6,.9)+[86,91,96].map(y=>C(56.6,y,1.1,CD.gd)+C(63.4,y,1.1,CD.gd)).join('')+SL('M44.2 103.4 H75.8',CD.gd,1.4)+P(star5(70,86,2.2),CD.gd)+SL('M47.6 84 Q46.6 90 47.6 96','#FFFFFF',1.2,' opacity=".35"');
  return o+baton(84,112,101,92)},
 // 公主舞衣：粉紅舞衣上身、紫色緞帶斜過、星星亮片、肩上一朵小花
 dance31:(g,D,J)=>{let o=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',DN.pk)+P('M44.6 78 Q60 82 75.4 78 L75 82 Q60 86 45 82Z',DN.pl,' opacity=".8"');
  o+=P('M45 98 L74 80 L76 85 L47 103Z',DN.li)+[[52,88],[66,94],[58,100],[70,86]].map(([a,b],k)=>P(star5(a,b,k%2?1.4:2),k%2?DN.wt:DN.gd)).join('')+SL('M44.2 103.4 H75.8',DN.li,1.6);
  return o+[0,72,144,216,288].map(a=>C(74+3*Math.cos(a*D2R),79+3*Math.sin(a*D2R),2.2,'#FFFFFF')).join('')+C(74,79,1.6,DN.gd)}});
Object.assign(S61BOOT,{
 cond31:J=>{const fy=166;return [52,66].map(x=>R(x-4.2,fy-12,8.4,8,'#FFFFFF',2)+P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,CD.sh)+R(x-2,fy-5,5,2.4,CD.gd,1)+hi(x+3,fy-2,2.4,.8,.5)).join('')},
 dance31:J=>{const fy=166;return [52,66].map(x=>SL(`M${x-4} ${fy-4} L${x+3} ${fy-12} M${x+3} ${fy-4} L${x-4} ${fy-12}`,DN.li,1.2)+P(`M${x-5} ${fy-4.4} Q${x+2} ${fy-6} ${x+8.6} ${fy-2} Q${x+10} ${fy+2.6} ${x+5} ${fy+3.2} H${x-4.6} Q${x-6} ${fy+1} ${x-5} ${fy-4.4}Z`,DN.pk)+C(x+1,fy-4.6,1.6,DN.li)).join('')}});
Object.assign(S61BJ,{
 cond31:(g,F,J)=>P('M43 112 Q39 126 41 140 L47 136 Q45 124 47 114Z M77 112 Q81 126 79 140 L73 136 Q75 124 73 114Z',CD.dk)+P('M52 76.6 L60 102 L68 76.6 Q60 80 52 76.6Z',CD.wt)+P('M51 76.4 L58.6 100 L49 96 L43.6 80Z M69 76.4 L61.4 100 L71 96 L76.4 80Z',CD.l)+
  bowTie(60,80.6,1.05)+[88,95,102,109].map(y=>C(56,y,1.3,CD.gd)+C(64,y,1.3,CD.gd)).join('')+P(star5(71,88,2.6),CD.gd)+SL('M39.4 120 Q60 125 80.6 120',CD.gd,1.6)+SL('M46 84 Q44.6 92 45.6 100','#FFFFFF',1.4,' opacity=".3"')+baton(85,118,103,96),
 dance31:(g,F,J)=>P('M42.6 77 L52 75.6 Q53.6 96 52.6 118 H40.4 Q39 96 42.6 77Z M77.4 77 L68 75.6 Q66.4 96 67.4 118 H79.6 Q81 96 77.4 77Z',DN.pk)+P('M44 112 L76 82 L78.6 87 L47 116Z',DN.li)+
  [[46,90],[74,100],[48,106],[73,112]].map(([a,b],k)=>P(star5(a,b,k%2?1.6:2.2),k%2?DN.wt:DN.gd)).join('')+P('M54 77 Q60 82 66 77 L64 84 Q60 86 56 84Z','#FFE8F4')+[0,72,144,216,288].map(a=>C(73+3*Math.cos(a*D2R),80+3*Math.sin(a*D2R),2.2,'#FFFFFF')).join('')+C(73,80,1.6,DN.gd)+
  SL('M39.4 120 Q60 125 80.6 120',DN.li,1.8)});
Object.assign(S61BS,{
 cond31:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',CD.wt)+SL('M31 110.4 Q35 108.6 39.4 110.4 M81 110.4 Q85 108.6 89.4 110.4',CD.gd,1),
 dance31:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',DN.pk)});
