/* ---- c_land：各國有名的地方（120×100 小風景卡，沒有字、沒有真實標誌） ---- */
const LAND_NAME={tw:'高高的大樓',vn:'下龍灣',th:'大皇宮',in:'泰姬瑪哈陵',jp:'富士山',gb:'大鐘塔',de:'山上的白色城堡',es:'有很多尖塔的大教堂',fr:'鐵塔',it:'斜斜的塔',
 ca:'大瀑布',mx:'古老的石頭神廟',br:'大雨林和大河',us:'大峽谷',ke:'動物大搬家的大草原',ma:'大沙漠',eg:'大河',au:'像白色貝殼的歌劇院',nz:'綿羊很多的大草原',au_reef:'大片珊瑚礁'};
let RAWL=0;
const card=(s1,s2,inner,o={})=>{if(RAWL)return inner;const g=uid('ld');return `<defs>${lg(g+'s',[[0,s1],[1,s2]])}<clipPath id="${g}c"><rect x="4" y="4" width="112" height="92" rx="14"/></clipPath></defs>`+
 E(60,97,44,2.6,'#3A2A5A',' opacity=".12"')+`<g clip-path="url(#${g}c)"><rect x="4" y="4" width="112" height="92" fill="url(#${g}s)"/>${o.sun?C(o.sun[0],o.sun[1],9,'#FFE8A0')+C(o.sun[0],o.sun[1],14,'#FFF2C8',' opacity=".5"'):''}${o.clouds===0?'':cloud(30,24,.16,'#FFFFFF',.85)+cloud(94,18,.12,'#FFFFFF',.7)}${inner}</g>`+
 `<rect x="4.6" y="4.6" width="110.8" height="90.8" rx="13.6" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.2"/>`};
const ground=(y,c1,c2)=>{if(RAWL)return '';const g=uid('gd');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs><path d="M0 ${y} Q30 ${y-4} 60 ${y} T120 ${y} V100 H0Z" fill="url(#${g})"/>`};
const palm=(x,y,s,c='#4CAF5A')=>T(x,y,s,`<path d="M0 0 Q2 -14 -1 -28" stroke="#A8743E" stroke-width="2.6" fill="none" stroke-linecap="round"/>`+[-150,-110,-70,-30,10].map(a=>`<path d="M-1 -28 q${n(10*Math.cos(a*D2R))} ${n(10*Math.sin(a*D2R)-3)} ${n(16*Math.cos(a*D2R))} ${n(16*Math.sin(a*D2R)+4)}" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join(''));
const tree=(x,y,s,c='#5DBB63')=>T(x,y,s,R(-1.5,-8,3,9,'#A8743E',1)+C(0,-12,7,c)+C(-4,-9,5,dk(c,.12))+hi(-2,-15,2.4,1.6,.4));
const sheep=(x,y,s)=>T(x,y,s,E(0,0,7,5,'#FFFFFF')+C(-4,-3,3.4,'#FFFFFF')+C(3,-3.4,3.4,'#FFFFFF')+E(7,-1,2.6,2.2,'#5A4A5E')+R(-4,3,1.6,4,'#5A4A5E',.8)+R(3,3,1.6,4,'#5A4A5E',.8));
const LAND={
 tw:()=>card('#9ED8F6','#E4F4FF',ground(86,'#8ED27A','#6CB860')+tree(18,88,1.1)+tree(102,88,1.2)+(()=>{let s='';const x=60;
   for(let i=0;i<8;i++){const y=78-i*7.4;s+=P(`M${x-11+i*.3} ${y} L${x-13+i*.3} ${y-7} H${x+13-i*.3} L${x+11-i*.3} ${y}Z`,i%2?'#7FC8C0':'#6AB8B4')+R(x-12+i*.3,y-7.6,24-i*.6,1.4,'#BFEDE6')}
   s+=R(x-8,18,16,4,'#6AB8B4',1.6)+R(x-5,10,10,8,'#7FC8C0',1.6)+R(x-1,0,2,11,'#BFEDE6',1)+R(x-14,78,28,10,'#8ACDC6',2)+hi(x-6,50,1.6,22,.35);return s})(),{sun:[96,26]}),
 vn:()=>card('#BFE6F6','#EAF6FA',(()=>{let s=P('M0 70 H120 V100 H0Z','#5BC0C8')+SL('M6 80 q8 -3 16 0 M40 88 q8 -3 16 0 M80 78 q8 -3 16 0','#BFF0F0',1.6);
   [[22,72,14,34,'#7FB08A'],[44,72,10,24,'#9CC4A0'],[64,72,16,40,'#6EA67C'],[92,72,12,30,'#86B892'],[106,72,8,18,'#A6CCA8']].forEach(([x,y,w,h,c])=>s+=P(`M${x-w} ${y} Q${x-w*1.1} ${y-h*.6} ${x-w*.4} ${y-h} Q${x+w*.3} ${y-h*1.05} ${x+w*.8} ${y-h*.5} Q${x+w*1.1} ${y-h*.2} ${x+w} ${y}Z`,c)+P(`M${x-w*.4} ${y-h} Q${x-w*.2} ${y-h*.4} ${x-w*.5} ${y}`,'none',` stroke="${lt(c,.3)}" stroke-width="2" opacity=".6"`)+E(x,y+1,w*1.1,1.6,'#4AA8B0',' opacity=".6"'));
   s+=T(56,84,1,P('M-12 0 H12 L8 5 H-8Z','#B5651D')+P('M-2 0 V-16 L-12 -2Z','#E8543E')+P('M0 0 V-14 L9 -2Z','#F08A4B')+P('M2 -15 l4 -2 l-4 -2z','#FFCB4D'));return s})()),
 th:()=>card('#A8DCF8','#E8F6FF',ground(84,'#9CD88A','#7CC070')+(()=>{let s='';const roof=(x,y,w,h,c)=>P(`M${x-w} ${y} Q${x-w*.4} ${y-h*.4} ${x} ${y-h} Q${x+w*.4} ${y-h*.4} ${x+w} ${y}Z`,c)+P(`M${x-w-3} ${y+1} l5 -4 M${x+w+3} ${y+1} l-5 -4`,'none',` stroke="${c}" stroke-width="2" stroke-linecap="round"`);
   s+=R(26,62,68,22,'#FFF4DE',2)+[34,46,58,70,82].map(x=>R(x,66,4,18,'#E8C27A',1)).join('')+roof(60,62,40,16,'#E8543E')+roof(60,52,30,14,'#2E7BC4')+roof(60,42,20,12,'#E8543E');
   s+=P('M56 30 L60 4 L64 30Z','#FFCB4D')+C(60,30,5,'#FFCB4D')+hi(58.6,18,1,7,.5)+P('M22 84 L28 50 L34 84Z','#FFCB4D')+P('M86 84 L92 50 L98 84Z','#FFCB4D')+C(28,70,4,'#F2B840')+C(92,70,4,'#F2B840');return s})(),{sun:[100,22]}),
 in:()=>card('#BFE4FA','#FFF0E4',(()=>{let s=R(0,76,120,30,'#A8D890')+R(52,76,16,24,'#7EC8EC')+hi(58,86,2,8,.5);const x=60;
   s+=R(32,52,56,24,'#FAF6F0',2)+P(`M${x-8} 76 V62 Q${x} 54 ${x+8} 62 V76Z`,'#E4DCEA')+P(`M${x-16} 52 Q${x-18} 30 ${x} 22 Q${x+18} 30 ${x+16} 52Z`,'#FFFFFF')+P(`M${x-1} 22 Q${x} 14 ${x+1} 22Z`,'#E8C27A')+R(x-.8,10,1.6,8,'#E8C27A');
   s+=C(40,48,5,'#FFFFFF')+C(80,48,5,'#FFFFFF')+[20,100].map(xx=>R(xx-2.4,36,4.8,40,'#FFFFFF',1.6)+C(xx,35,3.4,'#FFFFFF')).join('')+[28,92].map(xx=>R(xx-2,46,4,30,'#F4F0F6',1.4)+C(xx,45,2.8,'#F4F0F6')).join('');
   s+=hi(x-8,34,3,8,.6)+tree(10,82,.9,'#5DAA5A')+tree(112,82,.9,'#5DAA5A');return s})(),{sun:[100,20]}),
 jp:()=>card('#A8D8F8','#E8F4FF',(()=>{let s=P('M0 82 L46 30 Q60 22 74 30 L120 82Z','#7A9ED8')+P('M46 30 Q60 22 74 30 L84 40 Q76 44 70 38 Q64 46 58 40 Q50 46 40 38Z','#FFFFFF')+hi(54,32,8,2,.6);
   s+=ground(82,'#9CD88A','#7CC070');[14,30,92,106].forEach((x,i)=>s+=T(x,86,1,C(0,-8,7,'#FFB8D0')+C(-4,-5,4,'#FFC8DA')+R(-1,-4,2,6,'#A8743E')));return s})()),
 gb:()=>card('#B8DCF4','#EAF4FC',(()=>{let s=ground(88,'#9CD88A','#7CC070');const x=60;
   s+=R(x-11,34,22,56,'#E0B870',1)+[42,52,62,72,80].map(y=>R(x-11,y,22,1.4,'#C89A50')).join('')+R(x-13,26,26,10,'#E8C27A',1.6)+C(x,31,7.6,'#FFFDF4')+C(x,31,7.6,'none',' stroke="#C89A50" stroke-width="1.2"')+SL(`M${x} 31 V26.6 M${x} 31 L${x+3.6} 32`,'#3A3150',1.2)+P(`M${x-13} 26 L${x} 6 L${x+13} 26Z`,'#5E7AA8')+R(x-.6,0,1.2,7,'#E8C27A');
   s+=R(8,60,30,30,'#E8C890',1)+R(82,60,30,30,'#E8C890',1)+[12,20,28,86,94,102].map(xx=>R(xx,66,4,8,'#A8C4E8',1)).join('')+P('M8 60 L23 52 L38 60Z','#B07A4A')+P('M82 60 L97 52 L112 60Z','#B07A4A')+hi(x-6,56,1.4,18,.35);return s})()),
 de:()=>card('#A8D8F6','#E6F4FF',(()=>{let s=P('M0 100 L0 70 Q30 52 60 58 Q90 50 120 68 L120 100Z','#7CC070')+P('M0 100 L0 84 Q40 74 120 86 V100Z','#5DAA5A')+P('M0 60 Q20 40 40 56 L0 70Z','#8AB8D8',' opacity=".6"');
   const t=(x,y,w,h)=>R(x-w/2,y,w,h,'#FFFFFF',1)+P(`M${x-w/2-1} ${y} L${x} ${y-h*.6} L${x+w/2+1} ${y}Z`,'#4A6EB8');
   s+=R(40,36,40,24,'#FFFFFF',1)+t(38,30,10,30)+t(82,26,10,34)+t(60,22,12,16)+t(50,34,7,10)+t(72,32,7,12)+[46,54,66,74].map(xx=>R(xx,44,3,6,'#8AB8E0',1)).join('')+P('M54 60 V52 Q60 47 66 52 V60Z','#C89A6A')+tree(20,74,.9,'#4E9A50')+tree(104,72,1,'#4E9A50');return s})()),
 es:()=>card('#A8DCF8','#FFF2E4',(()=>{let s=ground(88,'#E8D4A0','#D8BC80');const sp=(x,y,w,h,c)=>R(x-w/2,y-h,w,h,c,w/2)+P(`M${x-w/2} ${y-h+w/2} L${x} ${y-h-w*1.6} L${x+w/2} ${y-h+w/2}Z`,c)+C(x,y-h-w*1.6,1.4,'#FFCB4D')+[.3,.5,.7].map(k=>R(x-w*.3,y-h*k,w*.6,1.2,dk(c,.12))).join('');
   s+=R(26,60,68,28,'#E8C890',2)+sp(36,62,8,30,'#E0B878')+sp(48,62,9,42,'#D8B070')+sp(60,62,10,50,'#E0B878')+sp(72,62,9,42,'#D8B070')+sp(84,62,8,30,'#E0B878');
   s+=P('M52 88 V72 Q60 64 68 72 V88Z','#B8885A')+C(60,70,3,'#8ED8F0')+tree(12,90,.9)+tree(108,90,.9);return s})(),{sun:[104,20]}),
 fr:()=>card('#AEDCF8','#EAF6FF',ground(88,'#9CD88A','#7CC070')+(()=>{const x=60;let s=P(`M${x-26} 90 Q${x-14} 62 ${x-6} 40 L${x-3} 8 H${x+3} L${x+6} 40 Q${x+14} 62 ${x+26} 90 H${x+16} Q${x} 70 ${x-16} 90Z`,'#B88A5A')+P(`M${x-16} 90 Q${x} 72 ${x+16} 90`,'none',' stroke="#9A6E44" stroke-width="1.5"');
   s+=R(x-14,62,28,3,'#9A6E44',1)+R(x-8,38,16,2.6,'#9A6E44',1)+R(x-.8,0,1.6,9,'#9A6E44');
   for(let i=0;i<6;i++)s+=SL(`M${x-20+i*2.4} ${88-i*8} L${x+20-i*2.4} ${80-i*8}`,'#D4A878',.8,' opacity=".6"');s+=tree(18,90,1.2)+tree(102,90,1.2);return s})(),{sun:[100,22]}),
 it:()=>card('#A8DCF8','#EAF6FF',ground(88,'#9CD88A','#7CC070')+(()=>{let s='';const tower=Array.from({length:6},(_,i)=>{const y=84-i*11;return R(-10,y-11,20,11,i%2?'#FFFDF6':'#F4EEE0',1)+[-7,-2.4,2.4,7].map(xx=>R(xx-1,y-9,2,6,'#E0D4BC',1)).join('')+R(-11,y-12,22,1.6,'#E8E0CC')}).join('')+R(-7,8,14,9,'#FFFDF6',2)+hi(-5,40,1.6,26,.4);
   s+=`<g transform="rotate(5 60 88)">${T(60,0,1,tower)}</g>`+R(14,72,24,16,'#F4EEE0',2)+P('M14 72 Q26 64 38 72Z','#E0D4BC')+tree(98,90,1.2)+tree(110,90,.9);return s})(),{sun:[100,20]}),
 ca:()=>card('#A8D8F6','#E8F4FF',(()=>{let s=P('M0 40 H120 V54 H0Z','#5DAA5A')+P('M8 54 H112 Q100 60 96 100 H24 Q20 60 8 54Z','#7FCBF0');
   for(let i=0;i<9;i++){const x=14+i*11.5;s+=SL(`M${x} 54 Q${x+1} 72 ${x+3} 92`,'#FFFFFF',3.2,' opacity=".75"')}
   s+=E(60,92,56,10,'#FFFFFF',' opacity=".85"')+C(28,88,8,'#FFFFFF',' opacity=".9"')+C(90,88,9,'#FFFFFF',' opacity=".9"')+`<path d="M20 70 A44 44 0 0 1 100 70" stroke="#FF8A8A" stroke-width="2" fill="none" opacity=".45"/><path d="M23 70 A41 41 0 0 1 97 70" stroke="#FFD27A" stroke-width="2" fill="none" opacity=".45"/><path d="M26 70 A38 38 0 0 1 94 70" stroke="#8ED8A0" stroke-width="2" fill="none" opacity=".45"/>`;
   s+=tree(10,42,.9,'#C8502E')+tree(110,42,.9,'#E07A3A')+tree(22,42,.7,'#E8A040');return s})()),
 mx:()=>card('#A8DCF8','#FFF0DC',ground(86,'#B8D88A','#98C070')+(()=>{let s='';for(let i=0;i<5;i++){const w=46-i*8,y=86-i*10;s+=R(60-w,y-10,w*2,10,i%2?'#D8C4A0':'#CDB892',1.4)+R(60-w,y-10,w*2,1.6,'#E8D8B8')}
   s+=R(54,26,12,14,'#C8B08A',1)+P('M52 26 H68 L64 20 H56Z','#B89E76')+P('M56 86 L58 36 H62 L64 86Z','#E8D8B8',' opacity=".8"')+palm(12,88,1)+palm(110,88,.9)+T(100,86,1,R(-2,-14,4,14,'#5DAA5A',2)+R(-7,-10,4,7,'#5DAA5A',2)+R(3,-12,4,7,'#5DAA5A',2));return s})(),{sun:[102,20]}),
 br:()=>card('#A8DCF8','#E4F6EC',(()=>{let s='';const r=rng(58);for(let i=0;i<16;i++){const x=r()*124-2,y=40+r()*30;s+=C(x,y,9+r()*6,['#3E9A4A','#4EAA56','#2E8A40','#5DBB63'][i%4])}
   s+=P('M-4 100 Q30 76 50 80 Q80 84 124 66 V76 Q84 94 54 92 Q30 90 -4 104Z','#7CC6E8')+SL('M10 94 Q40 82 60 86','#BFEAF8',1.4)+P('M0 100 V86 Q20 82 30 92 Q40 100 0 100Z','#2E8A40');
   for(let i=0;i<10;i++){const x=r()*124-2,y=74+r()*20;if(Math.abs(y-(88-x*.16))<8)continue;s+=C(x,y,6+r()*4,['#3E9A4A','#4EAA56'][i%2])}
   s+=T(92,30,1,P('M-6 0 q6 -4 12 0','none',' stroke="#E8543E" stroke-width="2"'))+C(84,52,2.6,'#FFCB4D')+C(30,48,2.4,'#FF7AA8');return s})(),{clouds:1}),
 us:()=>card('#A8D8F6','#FFE8D4',(()=>{let s='';[[54,'#E8946A'],[62,'#D87A52'],[70,'#E8A27A'],[78,'#C8653E'],[86,'#D88A5E']].forEach(([y,c],i)=>s+=P(`M0 ${y} L14 ${y-6} L26 ${y-2} L34 ${y-10} L44 ${y-8} L50 ${y+2} L70 ${y+2} L76 ${y-8} L88 ${y-10} L96 ${y-2} L108 ${y-6} L120 ${y} V100 H0Z`,c));
   s+=P('M46 100 Q54 80 60 78 Q66 80 74 100Z','#B8553A')+P('M54 100 Q58 88 60 86 Q62 88 66 100Z','#6EC0E0');return s})(),{sun:[100,20]}),
 ke:()=>card('#A8D8F6','#FFF0C8',(()=>{let s=P('M0 62 Q60 54 120 60 V100 H0Z','#E8D07A')+P('M0 78 Q60 70 120 80 V100 H0Z','#D8BC5E');
   s+=T(88,62,1,R(-1.6,-20,3.2,20,'#8A5E3A',1)+E(0,-22,22,5,'#6AA84E')+E(-6,-25,12,3.4,'#7CBC5A'))+P('M0 62 Q30 40 50 58Z','#C8B8D8',' opacity=".6"');
   for(let i=0;i<9;i++){const x=6+i*12,y=74+(i%2)*3;s+=T(x,y,.8,E(0,0,6,3.6,'#5A4A52')+E(6,-3,2.8,2.4,'#5A4A52')+R(-4,2,1.4,5,'#5A4A52')+R(3,2,1.4,5,'#5A4A52')+P('M5 -5 l-2 -3 M8 -5 l2 -3','none',' stroke="#5A4A52" stroke-width="1"'))}
   s+=T(26,94,1,E(0,0,6,4,'#E8A040')+E(6,-6,2.6,3.6,'#E8A040'));return s})(),{sun:[100,22]}),
 ma:()=>card('#A8D8F6','#FFE8C8',(()=>{let s=P('M0 70 Q30 54 60 66 Q90 52 120 64 V100 H0Z','#F2C27A')+P('M0 86 Q40 70 80 82 Q100 76 120 84 V100 H0Z','#E8A85E')+P('M60 66 Q74 70 90 60','none',' stroke="#FFDCA0" stroke-width="1.6"');
   s+=T(40,72,.9,E(0,0,8,4.6,'#C88A4E')+E(-3,-4,3,3,'#C88A4E')+E(3,-4,3,3,'#C88A4E')+P('M7 -2 Q12 -10 14 -10','none',' stroke="#C88A4E" stroke-width="3" stroke-linecap="round"')+R(-6,3,1.6,7,'#B87A3E')+R(4,3,1.6,7,'#B87A3E'))+palm(100,74,.9)+palm(108,76,.7);return s})(),{sun:[96,22]}),
 eg:()=>card('#A8DCF8','#FFEEDC',(()=>{let s=P('M0 60 H120 V100 H0Z','#F2D08A')+P('M0 74 Q40 68 60 72 Q80 76 120 70 V86 Q80 92 60 88 Q40 84 0 90Z','#5CB8E0')+SL('M14 82 q8 -2 16 0 M70 80 q8 -2 16 0','#BFEAF8',1.4);
   s+=palm(14,72,.9)+palm(28,70,.7)+palm(98,70,.9)+palm(110,72,.7)+T(58,80,1,P('M-9 0 H9 L6 4 H-6Z','#B5651D')+P('M0 0 V-18 Q8 -8 10 -2Z','#FFFFFF')+SL('M0 0 V-19','#8A5E3A',1));return s})(),{sun:[100,20]}),
 au:()=>card('#9ED8F8','#E4F6FF',(()=>{let s=P('M0 76 H120 V100 H0Z','#5CB8E0')+SL('M10 90 q8 -3 16 0 M70 92 q8 -3 16 0','#BFEAF8',1.4)+R(14,70,92,8,'#F2E8D8',1.6);
   const sh=(x,w,h,c)=>P(`M${x} 70 Q${x+w*.15} ${70-h} ${x+w} ${70-h*.9} Q${x+w*.7} ${70-h*.4} ${x+w*.9} 70Z`,c);
   s+=sh(22,22,30,'#FFFFFF')+sh(36,24,38,'#F8F8FC')+sh(52,26,44,'#FFFFFF')+sh(70,22,32,'#F2F4FA')+sh(84,16,22,'#FFFFFF');
   s+=[[30,60],[46,52],[64,46],[80,56]].map(([x,y])=>SL(`M${x} 70 Q${x+2} ${y+6} ${x+6} ${y}`,'#DCE2EE',1)).join('');return s})(),{sun:[100,20]}),
 au_reef:()=>card('#7FD0EC','#2E8AC0',(()=>{let s='';const r=rng(61);
   [[16,90,'#FF8A9A'],[36,94,'#FFB870'],[58,92,'#C89AF0'],[80,94,'#FF7AA8'],[100,90,'#FFCB4D']].forEach(([x,y,c])=>{for(let k=0;k<5;k++)s+=SL(`M${x} ${y} q${n((k-2)*4)} -8 ${n((k-2)*6)} -${n(14+r()*8)}`,c,3.6)});
   s+=E(60,98,64,8,'#E8D8A8');[[30,40,'#FFB84A'],[70,30,'#5AC8F0'],[90,54,'#FF7A6A']].forEach(([x,y,c],i)=>s+=T(x,y,1,E(0,0,7,4.4,c)+P('M6 0 l6 -4 v8z',c)+C(-3,-1,1.2,'#2A1E36')+R(-1,-4,1.6,8,'#FFFFFF',.8,' opacity=".7"')));
   for(let i=0;i<6;i++)s+=C(20+i*16,20+(i%3)*8,1.6,'#FFFFFF',' opacity=".5"');return s})(),{clouds:0}),
 nz:()=>card('#A8DCF8','#EAF6FF',(()=>{let s=P('M0 56 Q24 40 50 50 Q70 36 96 46 Q110 42 120 48 V100 H0Z','#8AC4E0',' opacity=".5"')+P('M0 66 Q30 50 64 62 Q94 52 120 60 V100 H0Z','#8ED27A')+P('M0 80 Q40 70 80 78 Q100 74 120 78 V100 H0Z','#6CB860');
   [[24,72],[40,76],[58,70],[76,78],[94,72],[30,88],[66,90],[100,88]].forEach(([x,y],i)=>s+=sheep(x,y,.9));return s})(),{sun:[100,20]})
};

const landRaw=(k,x,y,s)=>{RAWL=1;let r='';try{r=LAND[k]()}finally{RAWL=0}return T(x-60*s,y-88*s,s,r)};
