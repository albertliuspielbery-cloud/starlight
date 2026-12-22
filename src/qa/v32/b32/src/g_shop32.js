/* ---- g_shop32：第十二季商店的圖（content32 第六節）。id 先用 B32 建議的名字（A32 的 a32.txt 定了以後對齊，ART32.ALIAS 可以加對照）
 *   衣服：dcoat32／b_dcoat32 小牙醫外套（薄荷綠）、run32／b_run32 晨跑運動服；頭飾：clip32 牙刷髮夾（王子是牙刷徽章）、mask32 星星眼罩
 *   房間：pillow32 小綿羊抱枕、guess32 五感猜猜箱（玩具）；農場：carrot32 紅蘿蔔種子（4 個長大階段 ART32.farm）；寵物小屋：euca32 尤加利攀爬架
 *   浴室：brushrack32 牙刷架、sand32 刷牙小沙漏、bath32_tub 泡泡大浴缸（浴室升級）、bath32_duck 小鴨架
 *   大寶石：alb32_body 塗色圖集「身體小博士」（6 張線稿 ALB32）、mk32_teeth 紙盤笑笑牙齒、mk32_scope 紙捲小望遠鏡（手作 CR32）、ck32_roll 彩虹蔬菜捲、dent32_sea 海底牙醫站 ---- */
// 衣服畫法（S51 表）：小牙醫外套＝白袍同一個樣子換成薄荷綠＋牙齒徽章；晨跑運動服＝運動上衣＋條紋、短褲（公主是運動短裙）
const DC={w:'#A8E8D4',w2:'#C8F2E6',e:'#7CCDB4',bl:'#FFFFFF',pk:'#FFE6EE'};
const toothBadge=(x,y,k=1)=>T(x,y,k,C(0,0,4.4,'#FFFFFF')+P('M-2.4 -2.4 Q0 -3.6 2.4 -2.4 Q3 1 1.4 3 L.6 1.2 L-.6 1.2 L-1.4 3 Q-3 1 -2.4 -2.4Z','#5CC4B0'));
const RN={c:'#FF9A8A',l:'#FFC8BC',dk:'#E8786A',st:'#FFFFFF',sh:'#7EC6F0'};
Object.assign(S66DRESS,{
 dcoat32:{shape:'short',c:DC.w,l:DC.w2,dk:DC.e,pat:'s66dent',pc:DC.bl,idol:{s51:'dcoat32',sl:DC.w,se:DC.e,sh:'#5CC4B0'}},
 run32:{shape:'short',c:RN.c,l:RN.l,dk:RN.dk,pat:'s66run',pc:RN.st,idol:{s51:'run32',sl:RN.c,se:RN.dk,sh:RN.sh}}});
Object.assign(S66BOY,{
 b_dcoat32:{n:'小牙醫外套',k:'jacket',c:DC.w,l:DC.w2,p:'#7E8AD0',s:'#5CC4B0',s51:{t:'dcoat32'}},
 b_run32:{n:'晨跑運動服',k:'tee',shorts:1,c:RN.c,l:RN.l,p:'#5A72D0',s:RN.sh,s51:{t:'run32'}}});
S66BOY.dcoat32=Object.assign({},S66BOY.b_dcoat32);S66BOY.run32=Object.assign({},S66BOY.b_run32);
Object.assign(S66X.DRESS_NAME,{dcoat32:'小牙醫外套',b_dcoat32:'小牙醫外套',run32:'晨跑運動服',b_run32:'晨跑運動服'});
Object.assign(S66PAT,{
 s66dent:(x,y,c,i)=>{if(i!==0)return '';return SL('M60 106 V138',DC.e,1.4)+R(39,118,10,8,DC.w2,1.6)+R(71,118,10,8,DC.w2,1.6)+SL('M31.4 131 Q60 139.6 88.6 131','#FFFFFF',1.8)},
 s66run:(x,y,c,i)=>{if(i!==0)return '';return SL('M33 120 L38 136 M87 120 L82 136','#FFFFFF',2.4)+SL('M31 131 Q60 139 89 131','#FFFFFF',2)}});
Object.assign(S66JK,{
 dcoat32:(g,D,J)=>{let o=sleeve66(DC.w,DC.e,'#FFFFFF');o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',DC.w)+P('M54 78.6 L60 88 L66 78.6 Q60 81 54 78.6Z',DC.pk)+
  P('M53 77.6 L60 90 L50.6 86 L46.4 80Z M67 77.6 L60 90 L69.4 86 L73.6 80Z',DC.w2)+SL('M60 90 V104',DC.e,1.2)+[94,99].map(y=>C(62.4,y,1.2,'#FFFFFF')).join('')+toothBadge(69,92,1)+SL('M44.2 103.4 H75.8',DC.e,1.2);return o},
 run32:(g,D,J)=>{let o=P('M44 80 Q36 84 35 92 L41 94 Q42 88 46 85Z M76 80 Q84 84 85 92 L79 94 Q78 88 74 85Z',RN.c)+SL('M36 90 L41 92 M84 90 L79 92','#FFFFFF',1.6);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',RN.c)+SL('M53 77.6 Q60 83.4 67 77.6','#FFFFFF',2.2)+SL('M46 84 L46 103 M74 84 L74 103','#FFFFFF',2)+P(star5(60,92,4),'#FFFFFF');return o}});
Object.assign(S66BOOT,{
 dcoat32:S66BOOT.coat32,
 run32:J=>{const fy=166;return [52,66].map(x=>R(x-4.4,fy-10,8.8,6,'#FFFFFF',2)+P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,RN.sh)+SL(`M${x-5.4} ${fy+1.8} H${x+9.6}`,'#FFFFFF',1.4)).join('')}});
Object.assign(S66BJ,{
 dcoat32:(g,F,J)=>P('M39 112 Q37 124 38 132 L47 131 Q45 122 46 114Z M81 112 Q83 124 82 132 L73 131 Q75 122 74 114Z',DC.w)+P('M52 76.6 L60 92 L68 76.6 Q60 80 52 76.6Z',DC.pk)+P('M51 76.4 L60 92 L48.6 88 L43.6 80Z M69 76.4 L60 92 L71.4 88 L76.4 80Z',DC.w2)+
  SL('M60 92 V118',DC.e,1.3)+[98,105,112].map(y=>C(63,y,1.4,'#FFFFFF')).join('')+toothBadge(70,96,1.2),
 run32:(g,F,J)=>SL('M52 76.6 Q60 83 68 76.6','#FFFFFF',2.6)+SL('M43 81 L41.6 112 M77 81 L78.4 112','#FFFFFF',2.2)+P(star5(60,94,5),'#FFFFFF')+R(45.4,155,13.2,3,'#FFFFFF',1.4)+R(61.4,155,13.2,3,'#FFFFFF',1.4)});
Object.assign(S66BS,{dcoat32:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z','#FFFFFF'),run32:J=>''});
// 頭飾（公主 120×172；王子往下 3）：星星眼罩推在額頭上、牙刷髮夾（王子：胸前牙刷徽章）
const HAT66={
 mask32:(dy,boy)=>`<g class="s66hat" transform="translate(0 ${dy})">${SL('M30 30 Q60 22 90 30','#B8A4F4',3)+P('M44 22 Q52 16 60 22 Q68 16 76 22 Q78 32 68 34 Q60 30 52 34 Q42 32 44 22Z','#8E7CE0')+P(star5(52,26,3.4),'#FFE07A')+P(star5(68,26,3.4),'#FFE07A')+hi(48,22,3,1,.5)}</g>`,
 clip32:(dy,boy)=>boy?`<g class="s66hat" transform="translate(0 ${dy})">${C(70,92,6,'#FFFFFF')+C(70,92,6,'none',' stroke="#5CC4B0" stroke-width="1.4"')+`<g transform="rotate(-35 70 92)">${R(68.8,86,2.4,11,'#5CC4B0',1.2)+R(68,83,4,5,'#FFFFFF',1)+SL('M68.4 84.4 h3.2','#BFE6FA',.6)}</g>`}</g>`:
  `<g class="s66hat" transform="translate(0 ${dy})"><g transform="rotate(-28 84 24)">${R(76,22,18,4.4,'#5CC4B0',2.2)+R(90,19.6,7,9,'#FFFFFF',2)+SL('M91 21 v6 M93.4 21 v6 M95.6 21 v6','#BFE6FA',.8)+hi(79,23,3,.8,.6)}</g></g>`};
const HEAD66={mask32:{c:'#8E7CE0',name:'星星眼罩'},clip32:{c:'#5CC4B0',name:'牙刷髮夾'},b_badge32:{c:'#5CC4B0',name:'牙刷徽章'}};
const insTop66=(s,add)=>{let i=s.lastIndexOf('</g>');const secs=s.match(/data-rs="([a-z]+)"/g);if(secs&&secs[secs.length-1]==='data-rs="head"')i=s.lastIndexOf('</g>',i-1);return i>0?s.slice(0,i)+add+s.slice(i):s};
S66X.HAT=HAT66;S66X.HEAD=HEAD66;
// 頭上（look.head＝mask32）、髮夾（look.clip＝clip32）；王子的牙刷徽章 b_badge32（look.clip 或 look.neck）
const HSEL66=(look,boy)=>{if(!look)return [];const o=[];if(look.head==='mask32')o.push('mask32');if(!boy&&look.clip==='clip32')o.push('clip32');if(boy&&(look.clip==='b_badge32'||look.neck==='b_badge32'||look.clip==='clip32'))o.push('clip32');return o};
S66X.wrapPrincess=fn=>function(look){const s=fn.apply(this,arguments);const k=HSEL66(look,false);if(!k.length)return s;return insTop66(s,k.map(x=>HAT66[x](0,false)).join(''))};
// 王子的衣服：原本的漸層最下面混了深藍色，珊瑚、薄荷綠、淡藍會變得灰灰髒髒 → 換成同色系的乾淨陰影（跟公主那套一樣亮）
const CLEAN66={b_run32:RN.dk,run32:RN.dk,b_dcoat32:'#74CDB4',dcoat32:'#74CDB4',b_pj32:'#94A6F2',pj32:'#94A6F2'};
const clean66=(s,look)=>{const c=look&&CLEAN66[look.dress];if(!c)return s;const m=String(s).match(/<linearGradient id="[^"]*t"[^>]*>\s*<stop offset="0" stop-color="[^"]*"\/>\s*<stop offset="1" stop-color="(#[0-9a-fA-F]{6})"/);return m?s.split(m[1]).join(c):s};
S66X.wrapBoy=fn=>function(look){const s=clean66(fn.apply(this,arguments),look);const k=HSEL66(look,true);if(!k.length)return s;return insTop66(s,k.map(x=>HAT66[x](3,true)).join(''))};
// 房間玩具、家具（100×100；ROOM32 也登記，房間裡用 roomPlace）
// 小綿羊抱枕：圓圓的小綿羊趴著睡覺（捲捲白毛、閉眼睛、粉紅腮紅，跟咩咩阿姨同一家），影子貼著底
const cloudPillow=()=>{const g=uid('lb'),f=uid('lf');const wool=[[34,40,12],[48,33,13],[63,34,13],[76,42,12],[84,54,11],[80,66,10],[66,68,11],[50,68,11],[37,66,10]];
 return `<defs>${rg(g,[[0,'#FFFFFF'],[.65,'#FCFAFF'],[1,'#E6DEF2']],.42,.3,.75)}${rg(f,[[0,'#FFF3EA'],[1,'#FBDCCD']],.42,.36,.75)}</defs>`+E(53,76.4,39,4.6,'#4A3A7A',' opacity=".2"')+E(53,76,31,3,'#4A3A7A',' opacity=".16"')+
  C(91,57,5.4,'#FFFFFF')+C(91,57,5.4,'none',' stroke="#E6DEF2" stroke-width=".8"')+E(70,75,7,3.6,'#F3CDBB')+wool.map(([x,y,r])=>C(x,y,r,`url(#${g})`)).join('')+E(58,53,26,19,'#FDFBFF')+
  [[52,44],[66,46],[76,56],[62,59]].map(([x,y])=>SL(`M${x-4.6} ${y} a4.6 4.6 0 1 1 6 4.2`,'#E2D8EE',1.5)).join('')+
  E(18.6,55,7.6,4.2,'#FBDCCD',' transform="rotate(24 18.6 55)"')+E(18.8,55.3,4.8,2.3,'#FFB9C4',' transform="rotate(24 18.8 55.3)"')+E(49.6,54,7.6,4.2,'#FBDCCD',' transform="rotate(-24 49.6 54)"')+E(49.4,54.3,4.8,2.3,'#FFB9C4',' transform="rotate(-24 49.4 54.3)"')+
  E(26,74.4,6.4,3.6,'#F3CDBB')+E(42,74.8,6.4,3.6,'#F3CDBB')+E(34,60,15.4,13.6,`url(#${f})`)+[[25,49,6],[33.6,46,7],[42.4,49,6]].map(([x,y,r])=>C(x,y,r,'#FFFFFF')).join('')+SL('M31 46.4 a3.4 3.4 0 1 1 4.6 3','#E2D8EE',1.3)+
  SL('M24.6 60 q3 2.9 6 0 M37.4 60 q3 2.9 6 0','#5A4258',1.7)+cheek(24.4,65,3.2,.75)+cheek(43.6,65,3.2,.75)+E(34,64.2,1.9,1.4,'#F2919F')+SL('M31.4 67 q2.6 2.2 5.2 0','#B8607A',1.2)+hi(62,38,8,3,.7,-8)+hi(40,38,3,1.4,.6,-20)};
const senseToy=()=>T(50,92,1.3,mysteryBox(0,0,1).replace(/^<g transform="translate\(0 0\)">/,''));
Object.assign(ROOM32,{pillow32:()=>cloudPillow(),guess32:()=>`<g class="h32guess">${T(50,90,1.25,shd(0,2,30,4)+R(-28,-44,56,44,'#FFB8CC',6)+R(-28,-44,56,10,'#FF9AB8',5)+C(0,-22,11,'#7A4A6A')+P('M-11 -22 Q-4 -10 0 -22 Q4 -10 11 -22 Q11 -34 0 -33 Q-11 -34 -11 -22Z','#C8A8E8',' opacity=".9"')+P(star5(-18,-34,3),'#FFFFFF')+P(star5(18,-34,3),'#FFFFFF')+P('M-8 -50 Q0 -60 8 -50','none',' stroke="#FFE08A" stroke-width="3"'))}</g>`});
Object.assign(ROOM32_NAME,{pillow32:'小綿羊抱枕',guess32:'五感猜猜箱'});
// 猜猜箱打開時跑出來的東西（點一下隨機一樣）
const GUESS32=[['orange','橘子',()=>orangeF(0,0,1)],['bell','小鈴鐺',()=>bellS(0,0,1)],['flower','香香的花',()=>bouquet(0,0,1)],['duck','小鴨子',()=>duckT(0,0,.8,0)],['ball','軟軟的球',()=>ballS(0,0,.7,'#FF8A80','#FFFFFF')]];
// 寵物小屋玩具：尤加利攀爬架（呼呼最喜歡）
const eucaFrame=()=>shd(50,92,34,3)+R(28,20,6,72,'#C8925A',3)+R(66,20,6,72,'#C8925A',3)+[34,52,70].map(y=>R(28,y,44,5,'#E8B878',2.4)).join('')+R(22,86,56,6,'#A87444',3)+
 [[30,18],[70,16],[50,30],[36,48],[64,62],[44,74]].map(([x,y],i)=>E(x,y,5,3.2,i%2?'#6CB596':'#8FCDB2',` transform="rotate(${i*40} ${x} ${y})"`)).join('')+SL('M30 18 Q50 6 70 16','#8A6A4A',1.6);
// 浴室：牙刷架、刷牙小沙漏、小鴨架、泡泡大浴缸（圖示）
const brushRack=()=>shd(50,88,26,3)+R(24,30,52,10,'#FFFFFF',5)+R(26,40,48,4,'#E0E8F4',2)+[34,46,58,70].map((x,i)=>R(x-1.6,14,3.2,26,['#FF9AB8','#7EC6F0','#8ED27A','#FFCB4D'][i],1.4)+R(x-2.4,8,4.8,8,'#FFFFFF',1.4)+SL(`M${x-2} 10 h4 M${x-2} 13 h4`,'#D8EEF8',.6)).join('')+R(30,44,40,40,'#BFE6FA',8)+P(heartP(50,62,8),'#FFFFFF')+hi(36,52,2,8,.5);
const sandGlass=(t=0)=>shd(50,90,20,3)+R(32,14,36,6,'#C8925A',3)+R(32,82,36,6,'#C8925A',3)+R(34,20,3,62,'#E8B878',1.4)+R(63,20,3,62,'#E8B878',1.4)+P('M38 20 H62 Q62 40 50 51 Q38 40 38 20Z','#E4F6FF',' opacity=".9"')+P('M38 82 H62 Q62 62 50 51 Q38 62 38 82Z','#E4F6FF',' opacity=".9"')+
 P('M42 26 H58 Q57 38 50 46 Q43 38 42 26Z','#FF9AB8')+P('M41 82 H59 Q56 72 50 70 Q44 72 41 82Z','#FF9AB8')+`<g class="rd4tw">${R(49,50,2,20,'#FF9AB8',1)}</g>`+hi(40,30,1.2,6,.6);
const duckRack=()=>shd(50,90,36,3)+R(12,56,76,7,'#DCCBF8',3.5)+R(16,63,6,8,'#C6B4EA',1)+R(78,63,6,8,'#C6B4EA',1)+R(12,30,76,6,'#DCCBF8',3)+R(16,36,6,8,'#C6B4EA',1)+R(78,36,6,8,'#C6B4EA',1)+
 [[24,56,1],[44,56,.8],[64,56,1],[34,30,.8],[58,30,.9]].map(([x,y,k],i)=>T(x,y,k*1.2,E(0,-6,9,6,['#FFD84A','#FF9AB8','#7EC6F0','#8ED27A','#FFD84A'][i])+C(6,-13,5,['#FFD84A','#FF9AB8','#7EC6F0','#8ED27A','#FFD84A'][i])+P('M10 -13 l5 1 l-5 2z','#FF9A4A')+C(7,-14.4,.9,'#2A1E36'))).join('');
const bubbleTubIcon=()=>shd(50,90,40,3)+P('M12 52 H88 Q86 84 60 86 H40 Q14 84 12 52Z','#FFC8DA')+R(8,48,84,8,'#FFFFFF',4)+[[20,44,8],[32,36,10],[46,32,11],[60,36,10],[74,42,9],[84,48,6],[40,44,7],[56,44,7]].map(([x,y,r],i)=>C(x,y,r,['#FFFFFF','#E8F6FF','#FFF0F6','#F2ECFF'][i%4],' stroke="#B8E0F2" stroke-width=".8"')).join('')+
 [[26,22,4],[70,18,5],[50,12,3]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' opacity=".8" stroke="#9AD8F2" stroke-width=".8"')).join('')+P(star5(30,68,4),'#FFFFFF')+P(heartP(64,68,4),'#FFFFFF')+R(26,86,8,6,'#FFCB4D',2)+R(66,86,8,6,'#FFCB4D',2);
// 農場：紅蘿蔔 4 個階段（0 種子、1 發芽、2 葉子長大、3 拔起來的大紅蘿蔔）
const carrotStage=k=>{let d=shd(50,90,26,3)+E(50,84,26,7,'#B8865A');
 if(k===0)return d+E(50,82,10,4,'#8A5E3A')+[[44,80],[50,79],[56,81]].map(([x,y])=>E(x,y,1.6,1,'#F2D8B0')).join('');
 if(k===1)return d+SL('M50 82 V70','#5DAA5A',2)+E(45,68,5,3,'#7CC46A',' transform="rotate(-30 45 68)"')+E(55,66,5,3,'#6CB85A',' transform="rotate(30 55 66)"');
 if(k===2)return d+P('M44 82 Q50 90 56 82Z','#FF9A4A')+[[-24,-30],[-8,-38],[8,-38],[24,-30]].map(([a,b],i)=>SL(`M50 82 Q${50+a*.4} ${82+b*.6} ${50+a} ${82+b}`,'#5DAA5A',2)+E(50+a,82+b,5,8,i%2?'#6CB85A':'#7CC46A',` transform="rotate(${a} ${50+a} ${82+b})"`)).join('');
 return shd(50,92,22,3)+P('M38 42 Q50 36 62 42 Q60 70 50 92 Q40 70 38 42Z','#FF9A4A')+SL('M42 52 h6 M54 60 h5 M44 68 h5','#E8783A',1.4)+[[-14,-14],[-4,-22],[6,-22],[16,-14]].map(([a,b],i)=>SL(`M50 40 Q${50+a*.4} ${40+b*.6} ${50+a} ${40+b}`,'#5DAA5A',2)+E(50+a,40+b,4,7,i%2?'#6CB85A':'#7CC46A',` transform="rotate(${a*2} ${50+a} ${40+b})"`)).join('')+hi(44,50,2,8,.4)+eye(46,56,1.6,2)+eye(54,56,1.6,2)+smile(50,62,2.4,1.6,'#8A3A2A',1)};
const seedPack=()=>shd(50,90,26,3)+R(26,16,48,70,'#FFF2D8',4)+R(26,16,48,14,'#8ED27A',4)+T(50,82,.62,carrotStage(3).replace(/<ellipse cx="50" cy="92"[^>]*\/>/,'').replace(/^/,'<g transform="translate(-50 -92)">')+'</g>')+[[34,24],[50,22],[66,24]].map(([x,y])=>E(x,y,2,1.2,'#FFFFFF')).join('');
// 小小廚師：彩虹蔬菜捲（餅皮捲已經切好的蔬菜，不用刀火）
const vegRoll=()=>shd(50,88,34,3)+E(50,80,36,8,'#FFFFFF')+E(50,79,32,6,'#F2EEF8')+[[30,'#FF6A5A'],[44,'#FFCB4D'],[58,'#8ED27A'],[72,'#B88AE8']].map(([x,c])=>`<g transform="rotate(-10 ${x} 62)">${E(x,62,9,14,'#F6E2B8')+E(x,52,7,4,c)+E(x,52,4,2.4,'#FFFFFF',' opacity=".5"')}</g>`).join('');
// 手作：紙盤笑笑牙齒、紙捲小望遠鏡（m9zj 手作格式）
const PLATE='M30 100 A70 70 0 1 0 170 100 A70 70 0 1 0 30 100Z';const ROLL='M76 30 H124 V176 H76Z';
Object.assign(NEWCR32,{
 teeth32:{n:'紙盤笑笑牙齒',gift:'mk32_teeth',piece:PLATE,cut:[PLATE.replace(/Z$/,'')],anim:'bob',org:[100,100],vb:[20,20,160,160],hang:0,
  over:(u,c)=>`<path d="M50 100 Q100 160 150 100 Q100 132 50 100Z" fill="#E8607A"/>`,
  parts:{teeth:{at:[100,110],z:'front',box:[56,98,88,22],d:u=>[64,80,96,112,128].map(x=>`<rect x="${x}" y="100" width="14" height="14" rx="4" fill="#FFFFFF"/>`).join('')},
   tongue:{at:[100,128],z:'front',box:[84,118,32,20],d:u=>`<ellipse cx="100" cy="128" rx="14" ry="8" fill="#FF9AB0"/>`},
   eyes:{at:[100,66],z:'front',box:[66,54,68,26],d:u=>`<circle cx="78" cy="66" r="9" fill="#3A2A4A"/><circle cx="122" cy="66" r="9" fill="#3A2A4A"/><circle cx="81" cy="62" r="3" fill="#FFFFFF"/><circle cx="125" cy="62" r="3" fill="#FFFFFF"/>`}}},
 scope32:{n:'紙捲小望遠鏡',gift:'mk32_scope',piece:ROLL,cut:[ROLL.replace(/Z$/,'')],anim:'sway',org:[100,30],vb:[50,10,100,180],hang:0,
  over:(u,c)=>`<path d="M84 34 V172" stroke="#FFFFFF" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
  parts:{lens:{at:[100,30],z:'front',box:[70,18,60,24],d:u=>`<ellipse cx="100" cy="30" rx="26" ry="8" fill="#BFE6FA"/><ellipse cx="94" cy="28" rx="8" ry="2.4" fill="#FFFFFF"/>`},
   band:{at:[100,100],z:'front',box:[72,90,56,20],d:u=>`<rect x="74" y="92" width="52" height="16" rx="4" fill="#FF9AB8"/>`},
   star:{at:[100,146],z:'front',box:[82,128,36,36],d:u=>`<path d="${star5(100,146,14)}" fill="#FFD86A"/>`}}}});
Object.assign(NEWSAMPLE32,{teeth32:{k:'teeth32',c:2,s:[],t:[]},scope32:{k:'scope32',c:4,s:[],t:[]}});
// 塗色圖集「身體小博士」6 張（200×200；格式同 ALB31）
const cr32=(t,a)=>[t,a];
const kid32=(x,y,k=1)=>[cr32('circle',`cx="${x}" cy="${y}" r="${18*k}"`),cr32('path',`d="M${x-16*k} ${y+50*k} Q${x-18*k} ${y+22*k} ${x} ${y+18*k} Q${x+18*k} ${y+22*k} ${x+16*k} ${y+50*k}Z"`)];
const kidD32=(x,y,k=1)=>ceye32(x-6*k,y-2*k,2*k)+ceye32(x+6*k,y-2*k,2*k)+cdl32(`M${x-5*k} ${y+7*k} Q${x} ${y+11*k} ${x+5*k} ${y+7*k}`,1.6);
const ALB32={body:[
 {id:'ab32_sense',n:'五種感覺',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M0 160 H200 V200 H0Z"'),...kid32(100,70),cr32('circle','cx="34" cy="40" r="16"'),cr32('circle','cx="166" cy="40" r="16"'),cr32('circle','cx="34" cy="120" r="16"'),cr32('circle','cx="166" cy="120" r="16"'),cr32('circle','cx="100" cy="166" r="16"')],
  deco43:kidD32(100,70)+cdl32('M26 40 Q34 32 42 40 Q34 48 26 40Z',1.6)+cdl32('M160 36 Q170 30 172 40 Q170 48 162 46',1.6)+cdl32('M30 118 Q34 110 38 118 Q34 128 30 118Z',1.6)+cdl32('M158 120 Q166 128 174 120',1.6)+cdl32('M94 160 v-6 M100 158 v-8 M106 160 v-6 M92 166 H108',1.6)},
 {id:'ab32_kala',n:'喀啦先生',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M0 170 H200 V200 H0Z"'),cr32('circle','cx="100" cy="42" r="22"'),cr32('path','d="M74 72 Q100 64 126 72 Q132 100 126 124 Q100 132 74 124 Q68 100 74 72Z"'),
  cr32('circle','cx="66" cy="80" r="8"'),cr32('circle','cx="134" cy="80" r="8"'),cr32('circle','cx="52" cy="110" r="7"'),cr32('circle','cx="148" cy="110" r="7"'),cr32('circle','cx="84" cy="140" r="8"'),cr32('circle','cx="116" cy="140" r="8"'),cr32('circle','cx="80" cy="162" r="7"'),cr32('circle','cx="120" cy="162" r="7"')],
  deco43:ceye32(92,40,2.4)+ceye32(108,40,2.4)+cdl32('M93 50 Q100 55 107 50',1.8)+cdl32('M66 80 L52 110 L58 128 M134 80 L148 110 L142 128 M84 140 L80 162 M116 140 L120 162',3)+cdl32('M30 40 q6 -6 12 0 M158 40 q6 -6 12 0',1.6)},
 {id:'ab32_tall',n:'量身高',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M0 170 H200 V200 H0Z"'),cr32('path','d="M30 20 H58 V170 H30Z"'),...kid32(120,64),cr32('path','d="M30 54 H100"')],
  deco43:kidD32(120,64)+[40,60,80,100,120,140,160].map(y=>cdl32(`M30 ${y} H${y%40?40:46}`,1.6)).join('')+cdl32('M150 30 l4 9 10 2 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -2Z',1.6)},
 {id:'ab32_brush',n:'刷刷牙',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M0 160 H200 V200 H0Z"'),...kid32(90,66),cr32('path','d="M120 80 L160 40 L166 46 L126 86Z"'),cr32('path','d="M156 34 L170 20 L180 30 L166 44Z"'),cr32('circle','cx="40" cy="40" r="12"'),cr32('circle','cx="160" cy="120" r="10"')],
  deco43:kidD32(90,66)+cdl32('M84 76 h12',2)+cdl32('M162 24 l10 10 M166 22 l10 10',1.4)+cdl32('M150 112 a10 10 0 0 0 20 0',1.4)},
 {id:'ab32_slide',n:'食物滑水道',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M20 30 Q40 10 60 30 Q50 40 40 40 Q30 40 20 30Z"'),cr32('path','d="M40 40 Q50 90 100 90 Q120 90 120 110 Q120 130 150 130 Q180 130 180 160 V180 H160 V160 Q160 150 150 150 Q100 150 100 110 Q80 110 70 100 Q20 90 30 40Z"'),cr32('circle','cx="100" cy="100" r="14"'),cr32('ellipse','cx="150" cy="140" rx="10" ry="8"')],
  deco43:ceye32(96,98,2)+ceye32(104,98,2)+cdl32('M96 106 Q100 109 104 106',1.4)+cdl32('M24 30 h32',1.4)+[[60,60],[130,170],[170,110]].map(([x,y])=>cdl32(`M${x} ${y} l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1Z`,1.4)).join('')},
 {id:'ab32_sleep',n:'晚安睡覺',r:[cr32('rect','x="0" y="0" width="200" height="200"'),cr32('path','d="M20 120 H180 V170 H20Z"'),cr32('path','d="M20 90 H40 V170 H20Z"'),cr32('ellipse','cx="64" cy="112" rx="24" ry="12"'),cr32('path','d="M70 120 Q120 100 180 118 V150 Q120 140 70 150Z"'),cr32('circle','cx="64" cy="98" r="16"'),cr32('path','d="M150 20 a24 24 0 1 0 20 38 a18 18 0 1 1 -20 -38Z"')],
  deco43:cdl32('M56 98 q4 3 8 0 M66 98 q4 3 8 0',1.6)+cdl32('M110 60 h10 l-10 10 h10 M130 40 h8 l-8 8 h8',1.8)+cdl32('M30 30 l3 7 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1Z',1.4)}]};
const ALBDEMO32=['#E8F6FF','#FFE6EE','#FFD8C8','#FFB8CC','#FFE08A','#8ED27A','#B8A4F4','#7EC6F0','#FFCB4D','#FF9AB8','#FFFFFF','#FFFFFF','#FFFFFF','#FFFFFF'];
const albThumb32=P=>svgW('0 0 200 200',P.r.map(([t,a],k)=>`<${t} ${a} fill="${ALBDEMO32[k%ALBDEMO32.length]}" stroke="${CINK32}" stroke-width="4" stroke-linejoin="round"/>`).join('')+P.deco43);
const albCover=()=>shd(50,90,30,3)+R(24,14,52,72,'#5CC4B0',4)+R(28,18,44,64,'#FFFFFF',3)+`<svg x="30" y="22" width="40" height="40" viewBox="0 0 200 200">${albThumb32(ALB32.body[0]).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`+R(30,66,40,5,'#BFF0D8',2)+R(34,74,32,4,'#FFE08A',2)+R(20,14,8,72,'#48AE9C',3);
// 海底牙醫站（大寶石場地）圖示
const seaDentIcon=()=>{const g=uid('sd');return `<defs>${lg(g,[[0,'#9EDCF8'],[1,'#4A9AD8']])}</defs>`+R(10,10,80,80,`url(#${g})`,14)+[[24,70,'#FF9AB8'],[72,74,'#FFCB4D']].map(([x,y,c])=>SL(`M${x} 90 Q${x-6} ${y} ${x} ${y-14} Q${x+6} ${y-24} ${x} ${y-30}`,c,4)).join('')+T(50,60,1,R(-16,-12,32,22,'#FFFFFF',8)+R(-12,-30,4,20,'#C8CCDC',2)+C(-10,-30,5,'#FFE08A'))+[[30,30,4],[64,24,3],[44,20,2.6]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' opacity=".7"')).join('')};
Object.assign(ITEMS32,{
 dcoat32:()=>I100(shd(50,90,30,3)+P('M28 30 L40 22 Q50 28 60 22 L72 30 L80 50 L70 54 V86 H30 V54 L20 50Z',DC.w)+P('M44 23 L50 40 L56 23','none',` stroke="${DC.e}" stroke-width="2"`)+toothBadge(62,46,1.8)+[52,62,72].map(y=>C(50,y,1.8,'#FFFFFF')).join('')),
 run32:()=>I100(shd(50,90,30,3)+P('M30 28 L40 22 Q50 28 60 22 L70 28 L78 40 L70 44 V66 H30 V44 L22 40Z',RN.c)+SL('M40 22 Q50 30 60 22','#FFFFFF',2.4)+SL('M34 40 V64 M66 40 V64','#FFFFFF',2.4)+P(star5(50,46,5),'#FFFFFF')+R(32,68,16,16,'#5A72D0',3)+R(52,68,16,16,'#5A72D0',3)+SL('M34 70 V84 M66 70 V84','#FFFFFF',1.6)),
 clip32:()=>I100(shd(50,86,24,3)+`<g transform="rotate(-28 50 50)">${R(22,44,46,12,'#5CC4B0',6)+R(64,38,18,24,'#FFFFFF',5)+SL('M67 42 v16 M72 42 v16 M77 42 v16','#BFE6FA',1.6)+hi(30,47,8,2,.6)}</g>`),
 mask32:()=>I100(shd(50,82,30,3)+SL('M12 46 Q50 34 88 46','#B8A4F4',4)+P('M22 40 Q36 28 50 40 Q64 28 78 40 Q82 60 64 62 Q50 56 36 62 Q18 60 22 40Z','#8E7CE0')+P(star5(36,46,7),'#FFE07A')+P(star5(64,46,7),'#FFE07A')+hi(30,38,6,2,.5)),
 pillow32:()=>I100(cloudPillow()),guess32:()=>I100(ROOM32.guess32()),
 carrot32:()=>I100(seedPack()),euca32:()=>I100(eucaFrame()),brushrack32:()=>I100(brushRack()),sand32:()=>I100(sandGlass()),bath32_duck:()=>I100(duckRack()),bath32_tub:()=>I100(bubbleTubIcon()),
 alb32_body:()=>I100(albCover()),mk32_teeth:()=>I100(shd(50,90,34,3)+C(50,50,36,'#FFF6E8')+C(50,50,36,'none',' stroke="#F2D8B0" stroke-width="3"')+P('M24 52 Q50 84 76 52 Q50 66 24 52Z','#E8607A')+[30,38,46,54,62].map(x=>R(x,52,7,8,'#FFFFFF',2)).join('')+C(38,36,5,'#3A2A4A')+C(62,36,5,'#3A2A4A')+C(40,34,1.6,'#FFFFFF')+C(64,34,1.6,'#FFFFFF')),
 mk32_scope:()=>I100(shd(50,90,26,3)+`<g transform="rotate(-30 50 50)">${R(38,14,24,72,'#F2D8B0',4)+R(38,40,24,10,'#FF9AB8',2)+E(50,14,12,4,'#BFE6FA')+P(star5(50,66,6),'#FFD86A')}</g>`),
 ck32_roll:()=>I100(vegRoll()),dent32_sea:()=>I100(seaDentIcon())});
ITEMS32.b_dcoat32=ITEMS32.dcoat32;ITEMS32.b_run32=ITEMS32.run32;
// 王子的牙刷徽章、小牙醫遊樂園卡片圖示
ITEMS32.b_badge32=()=>I100(shd(50,88,26,3)+C(50,50,30,'#FFFFFF')+C(50,50,30,'none',' stroke="#5CC4B0" stroke-width="5"')+C(50,50,24,'#E8FAF4')+`<g transform="rotate(-35 50 50)">${R(46,26,8,40,'#5CC4B0',4)+R(44,16,12,16,'#FFFFFF',4)+R(44,16,12,16,'none',4,' stroke="#BFE6FA" stroke-width="1.6"')+SL('M47 19 v10 M50 19 v10 M53 19 v10','#7EC6F0',1.4)}</g>`+hi(38,36,6,3,.6,-30));
ITEMS32.dent32=()=>I100(shd(50,90,32,3)+R(14,14,72,72,'#BFEFE4',18)+P('M30 40 Q30 28 39 28 Q45 29 50 31 Q55 29 61 28 Q70 28 70 40 Q70 54 64 68 Q62 76 58 72 Q55 64 54 60 Q50 58 46 60 Q45 64 42 72 Q38 76 36 68 Q30 54 30 40Z','#FFFFFF')+eye(43,44,2.4,2.8)+eye(57,44,2.4,2.8)+smile(50,52,4,3,'#5A6A8A',1.6)+cheek(38,50,2.6,.6)+cheek(62,50,2.6,.6)+`<g transform="rotate(30 74 30)">${R(70,10,8,30,'#FF9AB8',4)+R(68,6,12,10,'#FFFFFF',3)}</g>`+[[22,24,3],[80,62,2.4]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' opacity=".8"')).join(''));
const FARM32={carrot32:carrotStage};
// 掛進遊戲（S66.hook 會一起做）：頭飾畫在公主／王子頭上；小放大鏡加進道具表 IDOL.PR（王子沒有自己的會用公主那張）
const _hk66=S66X.hook;S66X.hook=function(){const r=_hk66.apply(this,arguments);const E=G.__ev;if(typeof E!=='function')return r;
 if(!G.__s66wrap){G.__s66wrap=1;
  try{E('princess=window.S66.wrapPrincess(princess);boySVG=window.S66.wrapBoy(boySVG)');if(G.RIG&&G.RIG.girl){G.RIG.girl=S66X.wrapPrincess(G.RIG.girl);if(G.RIG.boy)G.RIG.boy=S66X.wrapBoy(G.RIG.boy)}}catch(e){console.log('s66 hat',e)}
  try{E('(()=>{const _p=IDOL.PR;IDOL.PR=g=>{const o=_p(g);try{o.mag32=window.S66.PROP.mag32}catch(e){}return o}})()')}catch(e){console.log('s66 prop',e)}}
 return r};
