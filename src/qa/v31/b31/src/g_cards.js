/* ---- g_cards：phonics 圖卡 ART31.card(word)（17 個字；100×100；沒有字） ---- */
const hair=(c='#6A4A3A',hy=36,o={})=>P(`M34 ${hy-2} Q33 ${hy-20} 50 ${hy-19} Q67 ${hy-20} 66 ${hy-2} Q62 ${hy-12} 54 ${hy-12} Q50 ${hy-8} 44 ${hy-13} Q38 ${hy-10} 34 ${hy-2}Z`,c)+(o.pony?C(67,hy-10,5,c):'')+hi(42,hy-16,5,1.6,.35,-10);
const human=(k,o={})=>MK('human',Object.assign({cl:'#7EC6F0',hairS:o.pony?'pony':'boy'},o));
const CARDBG=c=>C(50,50,48,c,' opacity=".55"');
const CARD31={
 sat:()=>CARDBG('#FFF0D8')+T(50,0,1,R(-24,40,48,8,'#C8925A',3)+R(-20,24,40,18,'#E8B87A',4)+R(-22,48,5,40,'#A87444')+R(17,48,5,40,'#A87444')).replace(/translate\(50 0\)/,'translate(50 4)')+T(14,6,.72,MK('bunny',{pose:'sit',cl:'#FF9AB8',happy:1})),
 pat:()=>CARDBG('#E8F4FF')+T(-6,4,.8,human('pat',{pose:'pat',cl:'#FF9AB8',hairS:'twin',happy:1,patTo:[84,70]}))+T(36,45.4,.56,MK('puppy',{pose:'sit',cl:'#FFCB4D',happy:1}))+`<g class="a31xst">${P(heartP(70,40,4),'#FF8FB8')}</g>`+SL('M80 50 q3 -3 6 -1 M82 56 q4 -1 6 1','#FFCB4D',1.4),
 tap:()=>CARDBG('#E4F6FF')+R(14,26,22,14,'#B8C4D8',4)+R(30,30,40,10,'#C8D2E2',5)+R(60,30,10,26,'#C8D2E2',4)+R(54,52,22,6,'#A8B4C8',3)+R(36,16,10,14,'#A8B4C8',3)+R(28,12,26,6,'#FF8A80',3)+hi(40,32,14,2,.6)+
  `<g class="rd4up" style="animation-duration:2.4s">${P('M65 62 q5 9 0 14 q-5 -5 0 -14z','#7EC6F0')}</g>`+E(65,90,16,4,'#BFE6FA'),
 nap:()=>CARDBG('#E8E4FF')+R(10,70,80,10,'#B8A4F4',4)+R(10,66,24,8,'#FFFFFF',4)+T(54,76,1,`<g transform="rotate(-90)">${T(-50*.6,-94*.6,.6,MK('cat',{pose:'stand',cl:'#FF9AB8',happy:1}))}</g>`)+`<g class="a31xst">${SL('M70 28 h7 l-7 8 h7 M82 16 h5 l-5 6 h5','#8A7AD8',1.8)}</g>`+P('M14 30 a10 10 0 1 0 8 14 a8 8 0 1 1 -8 -14z','#FFE08A'),
 pan:()=>CARDBG('#FFF2E0')+SL('M66 54 L94 40','#8A5A3A',7)+E(42,58,30,14,'#5A5A6A')+E(42,55,26,11,'#7A7A8A')+E(40,55,14,8,'#FFFFFF')+C(42,54,5,'#FFCB4D')+hi(36,52,2,1.2,.7)+`<g class="rd4up" style="animation-duration:3s">${SL('M30 38 q-4 -6 0 -12 M50 36 q4 -6 0 -12','#FFFFFF',2,' opacity=".9"')}</g>`,
 man:()=>CARDBG('#E4F4E8')+T(3,0,.94,human('man',{pose:'wave',cl:'#7EC6F0',hc:'#5A3A2A',adult:1,hairS:'boy'})),
 mat:()=>CARDBG('#FFEFF4')+P('M14 72 L30 40 H86 L76 72Z','#FF9AB8')+[0,1,2,3].map(i=>P(`M${n(20+i*15)} 72 L${n(34+i*13)} 40 H${n(40+i*13)} L${n(27+i*15)} 72Z`,'#FFFFFF',' opacity=".55"')).join('')+SL('M14 74 L76 74','#E8789A',3)+[18,26,34,42,50,58,66,74].map(x=>SL(`M${x} 74 v6`,'#E8789A',1.6)).join(''),
 map:()=>CARDBG('#FFF6E0')+P('M14 26 L36 18 L62 26 L86 18 V74 L62 82 L36 74 L14 82Z','#FFF2C8')+P('M36 18 L36 74 L14 82 L14 26Z','#F2E0A8')+P('M62 26 L86 18 V74 L62 82Z','#F2E0A8')+P('M20 40 Q30 30 44 40 Q54 50 60 40 Q70 30 78 44 L80 60 Q66 62 60 56 Q48 66 36 60 Q26 66 20 60Z','#B8E090',' opacity=".8"')+
  SL('M24 66 Q40 50 54 58 T76 34','#FF6A5A',1.8,' stroke-dasharray="3 3"')+P(star5(76,32,6),'#FF6A5A')+C(24,66,3,'#7EC6F0'),
 dad:()=>CARDBG('#E8F4FF')+T(-6,-2,1,human('dad',{pose:'stand',cl:'#5AB4F0',hc:'#5A3A2A',adult:1,hairS:'boy2'}))+T(44,36,.62,human('kid',{pose:'wave',cl:'#FF9AB8',hc:'#7A5A3A',hairS:'twin',happy:1}))+P(heartP(76,20,6),'#FF8FB8'),
 sad:()=>CARDBG('#E4ECFA')+T(3,0,.94,human('sad',{pose:'stand',cl:'#B8A4F4',hc:'#7A5A3A',mouth:'sad',tear:1,pony:1}))+cloud(76,24,.22,'#C8D4EA'),
 pin:()=>CARDBG('#FFF0F0')+R(18,60,64,26,'#C8925A',3)+R(22,64,56,18,'#E8C090',2)+SL('M50 44 L50 70','#B8C0D0',3)+C(50,34,14,'#FF6A5A')+E(50,46,10,4,'#E8504A')+hi(45,29,4,2.4,.6,-20),
 pig:()=>CARDBG('#FFF0F4')+T(2,2,.96,MK('piglet',{pose:'wave',cl:'#7EC6F0',happy:1})),
 dig:()=>CARDBG('#FFF4E4')+E(70,86,26,10,'#C8985A')+E(70,82,20,7,'#D8A868')+[[62,80],[74,78],[80,84]].map(([x,y])=>C(x,y,2,'#A87444')).join('')+T(-8,0,.9,MK('bear',{pose:'hold',cl:'#8ED27A',happy:1,item:SL('M2 -2 L22 22','#9A6A42',2.6)+P('M18 18 L30 24 L24 32 L16 26Z','#A8B4C8')})),
 sit:()=>CARDBG('#E4F6EC')+T(4,4,.92,MK('puppy',{pose:'sit',cl:'#FF8A80'}))+E(50,95,30,3,'#8ED27A',' opacity=".5"'),
 tin:()=>CARDBG('#F2F2FA')+R(28,26,44,58,'#C8D0DC',6)+E(50,26,22,6,'#E4E8F0')+E(50,26,17,4,'#C8D0DC')+R(28,40,44,30,'#FF8A80')+P(star5(50,55,8),'#FFFFFF')+E(50,84,22,6,'#A8B4C8')+hi(34,46,3,16,.45),
 sip:()=>CARDBG('#FFF2F8')+T(-2,2,.96,human('sip',{pose:'hold',cl:'#FFCB4D',hc:'#6A4A3A',pony:1,mouth:'o',item:P('M-7 -14 H7 L5 6 H-5Z','#FF9AB8')+R(-6,-10,12,5,'#FFFFFF',1,' opacity=".6"')+SL('M2 -14 L4 -30','#7EC6F0',2)})),
 tag:()=>CARDBG('#E8F8F0')+SL('M28 24 Q20 14 30 10','#C8925A',2)+P('M30 30 L44 18 H84 V58 H44Z','#FFE08A')+C(40,30,4,'#FFFFFF')+P(star5(64,38,9),'#FF9AB8')+R(52,50,26,3,'#E8C060',1.4)};
const card31=w=>{w=String(w||'').toLowerCase();const f=CARD31[w];return f?svgW('0 0 100 100',f(),'a31xcard a31xcard-'+w):''};
