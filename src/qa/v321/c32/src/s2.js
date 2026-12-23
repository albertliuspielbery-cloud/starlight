/* ===== 第 44 章 動物園 ===== */
const AUT=['#F0903A','#FFAE5A','#8ED27A'],STN={p:.5,a:.5,w:78,cols:['#FFDCC0','#F8E8B8','#E4ECD0','#F4D8D0','#E8E0F0'],line:'#FFFFFF',la:.7};
const SIGNB=(x,y,k,art,fc)=>at(x,y,k,SH(16)+R(-12,-30,3.4,30,'#A8744A',1)+R(8.6,-30,3.4,30,'#A8744A',1))+pst(x,y-40*k,52*k,art,fc,0,{pin:0});
const SCULP=[k=>C(0,-9,9,'#FF8A8A')+R(-8,-32,16,16,'#7EC6F0',2)+P('M-10 -32L0 -52L10 -32Z','#FFD95A')+C(0,-57,5,'#8ED27A')+HI(-3,-12,2,2,.6),k=>L('M-14 0Q-16 -34 0 -38Q16 -34 14 0','#B8A4F4',7)+C(0,-16,8,'#FFB36A')+C(-14,-30,4,'#FF9AB8')+HI(-2,-19,2,2,.6)];
D.zoo44gate={t:'out',light:[.1,.1,'tl'],v:{s:1.12,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(236,60,44,'#B4CCE8',{soft:1,a:.75})+city(232,44,441,'#B4C2E2',{a:.55})+cloud(40,50,.7),
 gy:264,G:tiles(264,Object.assign({seed:441},STN)),
 E:garl(206,116,466,116,15,'paw',['#FF9A6A','#FFCB4D','#7EC6F0','#FF9AB8','#8ED27A'],26,1.1)+hotair(560,96,.8,'#FF8A8A','#FFE08A')+birds(556,24,1)+bed(186,280,.9,64)+bed(488,280,.9,64)+garl(26,206,134,206,6,'leaf',RB,18,.8)+SIGNB(560,300,.95,'leaf','#FFB36A')+lib('c32icecart',664,320,1.5)+lib('planter',604,312,1.1),
 K:kid(352,318,64,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})+ball(480,290,.8)+kid(474,320,62,'puppy',{cl:'#7EC6F0',pose:'wave'})+kid(516,326,86,'bear',{pose:'hold',item:HO.map(),cl:'#8ED27A',adult:1})+kid(706,336,60,'chick',{pose:'hold',item:HO.bino(),cl:'#FF8A80',happy:1})+kid(150,322,84,'cat',{pose:'hold',item:HO.icec(),cl:'#B8A4F4',adult:1})+kid(112,326,58,'mouse',{cl:'#FFCB4D'})+kid(748,340,84,'lamb',{pose:'hold',item:HO.sketch(),cl:'#8ED2C8',adult:1}),
 F:bushF(24,404,1)+bushF(776,404,1.05)+leafy(AUT)})};
D.zoo44ele={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(214,64,45,'#B4CCE8',{soft:1,a:.75})+cloud(640,70,.8),
 E:birds(330,60,1.1)+birds(560,110,.9)+lib('haystack',620,284,1.3)+at(566,304,.9,SH(17)+C(0,-16,16,'#FF8A8A')+P('M0 -32A16 16 0 0 1 16 -16H0Z','#FFD95A')+P('M0 0A16 16 0 0 1 -16 -16H0Z','#7EC6F0')+HI(-5,-24,4,2.4,.6))+lib('cairn',700,280,1.4)+grass(262,306,24,443,{no:[[110,650,230,312]]})+grass(338,398,60,444,{fl:.3})+bed(300,344,.8,90)+bed(470,344,.8,90)+SIGNB(690,372,1.15,'heart','#8ED27A'),
 K:kid(600,376,66,'bunny',{cl:'#FF9AB8',pose:'wave',look:-.8})+kid(352,372,58,'puppy',{cl:'#FFCB4D',pose:'back'})+kid(480,374,58,'chick',{cl:'#7EC6F0',pose:'back'})+kid(644,380,88,'bear',{pose:'hold',item:HO.bino(),cl:'#8ED2C8',adult:1,look:-.7})+kid(140,378,64,'cat',{pose:'hold',item:HO.icec(),cl:'#B8A4F4',look:.8,happy:1}),
 F:bushF(22,406,.95)+bushF(778,406,1.05)+leafy(AUT)})};
D.zoo44gir={t:'out',light:[.1,.1,'tl'],v:{s:1.12,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(214,64,46,'#B4CCE8',{soft:1,a:.75})+cloud(480,66,.75),
 E:birds(330,46,1.1)+birds(120,100,.9)+lib('haystack',590,300,1.1)+lib('cairn',60,290,1.4)+lib('mound',700,300,1.1)+grass(262,306,26,445,{no:[[130,590,230,312]]})+grass(338,398,60,446,{fl:.3})+bed(300,344,.8,90)+bed(470,344,.8,90)+SIGNB(690,372,1.15,'tree','#FFB36A'),
 K:kid(352,372,58,'mouse',{cl:'#FF9AB8',pose:'back'})+kid(478,374,60,'bunny',{cl:'#7EC6F0',pose:'wave'})+kid(604,376,64,'piglet',{pose:'hold',item:HO.bino(),cl:'#8ED27A',happy:1,look:-.8})+kid(648,380,88,'cat',{pose:'hold',item:HO.icec(),cl:'#B8A4F4',adult:1,look:-.6})+kid(130,378,64,'puppy',{pose:'hold',item:HO.sketch(),cl:'#FFCB4D',look:.8}),
 F:bushF(22,406,.95)+bushF(778,406,1.05)+leafy(AUT)})};
D.zoo44info={t:'out',light:[.9,.1,'tr'],v:{s:1.12,g:1.28,b:1.22},pack:1,ex:()=>({
 S:ridge(236,60,47,'#B4CCE8',{soft:1,a:.75})+city(232,44,447,'#B4C2E2',{a:.55})+cloud(60,40,.7),
 gy:248,G:tiles(248,Object.assign({seed:447},STN)),
 E:garl(118,152,366,152,6,'paw',['#FF9A6A','#FFCB4D','#7EC6F0','#FF9AB8'],24,.9)+hotair(480,70,.75,'#8ED2C8','#FFE8A8')+birds(530,40,1)+pst(160,250,30,'star','#FFCB4D',0,{pin:0})+pst(240,250,30,'heart','#FF9AB8',0,{pin:0})+pst(320,250,30,'leaf','#8ED27A',0,{pin:0})+bed(640,266,1,130)+lib('c32bench',500,300,1.2)+lib('planter',428,296,1.1)+lampP(770,300,1.1,'#7A8AB8',{f:1}),
 K:kid(352,320,62,'chick',{cl:'#FF8A80',pose:'wave'})+kid(474,326,64,'bunny',{pose:'hold',item:HO.cam(),cl:'#7EC6F0',happy:1})+kid(610,320,62,'puppy',{cl:'#FFCB4D',pose:'back'})+kid(654,324,86,'bear',{cl:'#8ED2C8',adult:1,pose:'wave'})+kid(64,330,84,'lamb',{pose:'hold',item:HO.map(),cl:'#B8A4F4',adult:1})+kid(104,334,58,'mouse',{pose:'hold',item:HO.bino(),cl:'#FF9AB8',happy:1}),
 F:bushF(24,404,1)+bushF(776,404,1.05)+leafy(AUT)})};
/* ===== 第 45 章 美術館 ===== */
const MUR=(L0)=>L0.map(([x,y,r,c,k])=>k==='arc'?`<path d="M${n(X(x)-r*U)} ${n(Y(y))}A${n(r*U)} ${n(r*U)} 0 0 1 ${n(X(x)+r*U)} ${n(Y(y))}" stroke="${c}" stroke-width="${n(r*.34*U)}" fill="none" opacity=".5"/>`:k==='half'?P(`M${n(X(x)-r*U)} ${n(Y(y))}A${n(r*U)} ${n(r*U)} 0 0 1 ${n(X(x)+r*U)} ${n(Y(y))}Z`,c,OP(.5)):C(X(x),Y(y),r*U,c,OP(.45))).join('');
const BLOCK=(x,y,k,j)=>at(x,y,k,SH(18)+R(-15,-16,30,16,'#F4F0FA',2)+R(-15,-16,30,4,WH,1.4)+T(0,-16,.8,SCULP[j%2]()));
D.museum45lobby={t:'in',light:[.16,.24,'tl'],v:{s:1.14,g:1.28,b:1.2},tex:'wood',win:[.04,.26,.1,.62],ex:()=>({
 B:MUR([[300,250,70,'#FFD8C0','half'],[600,120,56,'#D8CCFA'],[700,250,80,'#BFE6FA','arc'],[430,60,34,'#FFE9A8'],[520,256,60,'#C8ECC8','half'],[760,70,40,'#FFC8DC']]),
 R:[[{b:[250,228,392,276]},'before',kid(330,268,86,'lamb',{pose:'hold',item:HO.mag(),cl:'#B8A4F4',adult:1,happy:1})]],
 E:garl(284,6,456,6,9,'frame',RB,22)+garl(506,6,800,6,12,'frame',RB,24)+pst(420,190,46,'pal','#FF9AB8')+pst(738,170,46,'flo','#7EC6F0')+BLOCK(462,302,1.15,0)+plantB(520,298,.95,'#FFB36A')+BLOCK(744,310,1.2,1),
 K:kid(352,328,60,'chick',{pose:'hold',item:HO.map(),cl:'#FF8A80',happy:1})+kid(500,332,62,'bunny',{cl:'#8ED27A',pose:'hold',item:R(-9,-7,18,14,'#FFD95A',1.6)+R(-7,-5,14,10,WH,1)+P(heartD(0,0,3),'#FF8AA0')})+kid(590,334,84,'bear',{pose:'hold',item:HO.cam(),cl:'#7EC6F0',adult:1})+kid(632,340,60,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(110,344,64,'cat',{cl:'#8ED2C8'})})};
D.museum45kids={t:'in',light:[.5,.06,'tl'],v:{s:1.14,g:1.28,b:1.2},tex:'wood',ex:()=>({
 B:MUR([[66,206,64,'#FFD8DC','half'],[178,60,40,'#D8F0E0'],[600,60,40,'#D4EAFA'],[716,206,64,'#E4DAFA','half'],[290,60,24,'#FFE9A8'],[520,60,24,'#FFE0C8']])+wains(212,256,'#F6D8E4',{dots:['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4']}),
 E:garl(170,38,330,38,9,'star',RB,22)+garl(476,38,640,38,9,'star',RB,22)+lib('c32bench',612,326,1.15)+at(716,330,1.25,SH(16)+L('M-10 0L-2 -46M10 0L2 -46M6 -14L9 0','#B8864A',2.4))+pst(716,284,50,'house','#FFD27A',0,{pin:0})+plantB(262,282,.75,'#7EC6F0')+plantB(538,282,.75,'#FFB36A'),
 K:kid(352,330,62,'bunny',{cl:'#FF9AB8',pose:'back'})+kid(474,332,62,'puppy',{pose:'hold',item:HO.sketch(),cl:'#8ED27A',happy:1,look:-.6})+kid(566,336,86,'bear',{pose:'hold',item:HO.mag(),cl:'#7EC6F0',adult:1,look:-.7})+kid(680,342,64,'cat',{cl:'#FFCB4D',pose:'paint',prop:'brush',look:.6})+kid(110,338,64,'mouse',{cl:'#B8A4F4',pose:'clap'})+kid(156,342,84,'lamb',{pose:'hold',item:HO.map(),cl:'#8ED2C8',adult:1}),
 F:drape('#F2A0B8','#D8708E','#FFE08A',.1,.62)})};
D.museum45sculpt={t:'in',light:[.5,.06,'tl'],v:{s:1.14,g:1.28,b:1.2},tex:'wood',ex:()=>({
 B:MUR([[128,206,74,'#BFE6FA','half'],[400,206,86,'#FFD8C0','half'],[672,206,74,'#D8CCFA','half'],[264,96,30,'#FFE9A8'],[540,96,30,'#C8ECC8'],[40,70,34,'#FFC8DC'],[764,80,36,'#FFE0C0']])+wains(212,256,'#D8E4FA',{dots:['#7EC6F0','#FFCB4D','#FF9AB8','#8ED27A','#B8A4F4']}),
 E:garl(176,38,346,38,9,'gem',RB,22)+garl(456,38,626,38,9,'gem',RB,22)+pst(262,174,46,'pal','#FF9AB8')+pst(536,174,46,'rain','#7EC6F0')+plantB(214,284,.8,'#FFB36A')+plantB(590,284,.8,'#8ED2C8'),
 K:kid(352,342,62,'piglet',{cl:'#8ED27A',pose:'back'})+kid(480,344,62,'chick',{pose:'hold',item:HO.sketch(),cl:'#FF8A80',happy:1})+kid(604,346,86,'cat',{pose:'hold',item:HO.mag(),cl:'#7EC6F0',adult:1})+kid(646,350,60,'bunny',{cl:'#FFCB4D',pose:'clap'})+kid(110,350,64,'bear',{pose:'hold',item:HO.map(),cl:'#B8A4F4',look:.7}),
 F:drape('#9CC8F2','#5E98D8','#FFE08A',.1,.62)})};
D.museum45out={t:'out',light:[.9,.1,'tr'],v:{s:1.14,g:1.28,b:1.22},ex:()=>({
 S:ridge(284,70,48,'#B4CCE8',{soft:1,a:.75})+city(290,120,452,'#B4C2E6',{a:.6})+cloud(30,120,.7),
 G:tiles(288,Object.assign({seed:452},STN)),
 E:birds(560,40,1.1)+hotair(650,120,.75,'#B8A4F4','#FFE08A')+garl(84,112,236,100,8,'frame',RB,22)+garl(504,100,604,116,6,'frame',RB,22)+garl(262,84,478,84,14,'star',['#FFE08A','#FFB8D0','#BFE6FA','#FFFFFF'],24)+bed(160,300,1,110)+bed(556,300,1,96)+lampP(228,314,1.05,'#7A8AB8')+BLOCK(530,336,1.5,0)+lib('c32bench',640,340,1.15),
 K:kid(352,328,62,'bunny',{cl:'#FF9AB8',pose:'hold',item:R(-9,-7,18,14,'#FFD95A',1.6)+R(-7,-5,14,10,WH,1)+C(0,0,3.4,'#FFB84A')})+kid(474,334,62,'mouse',{pose:'hold',item:HO.mag(),cl:'#8ED27A',happy:1})+kid(600,344,86,'bear',{cl:'#7EC6F0',adult:1,pose:'wave'})+kid(120,340,64,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(74,344,84,'lamb',{pose:'hold',item:HO.map(),cl:'#B8A4F4',adult:1}),
 F:bushF(24,404,1)+bushF(776,404,1.05)+leafy(AUT)})};
D.fin45={t:'in',light:[.5,.06,'tl'],v:{s:1.14,g:1.28,b:1.2},tex:'wood',objs:['BG41'],ex:()=>({
 B:MUR([[60,206,60,'#D8F0E0','half'],[740,206,60,'#E4DAFA','half'],[250,206,54,'#FFE0C0','half'],[560,206,54,'#D4EAFA','half']])+wains(214,264,'#F8D4E0',{dots:RB}),
 K:[[60,322,'bunny','#FF9AB8'],[112,330,'puppy','#7EC6F0'],[166,322,'chick','#8ED27A'],[218,332,'mouse','#FFCB4D'],[582,332,'cat','#8ED2C8'],[636,322,'bear','#FFB078'],[690,331,'piglet','#7EC6F0'],[744,322,'lamb','#B8A4F4']].map(([x,y,a,c],i)=>kid(x,y,62,a,{cl:c,pose:i%3===1?'wave':'clap',happy:1})).join(''),
 F:drape('#E8607E','#B83A5C','#FFE08A',.1,.6)})};
/* ===== 第 46 章 消防局 ===== */
D.fire46out={t:'out',light:[.9,.12,'tr'],v:{s:1.14,g:1.3,b:1.22},pack:1,ex:()=>({
 S:ridge(280,70,49,'#B4CCE8',{soft:1,a:.75})+city(290,120,461,'#B4C2E6',{a:.6})+cloud(300,96,.6)+cloud(620,60,.8),
 E:birds(330,40,1.1)+hotair(250,60,.6,'#FFD95A','#FF8A8A')+garl(100,130,366,130,9,'bell',RB,22)+garl(390,130,654,130,9,'bell',RB,22)+pst(289,232,30,'hyd','#FFE08A',0,{pin:0})+pst(462,232,30,'shield','#FFE08A',0,{pin:0})+bed(116,298,.7,34)+bed(640,298,.7,34),
 K:kid(60,298,60,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(710,298,60,'bunny',{cl:'#FF9AB8',pose:'wave'})+kid(746,298,78,'bear',{pose:'hold',item:HO.sketch(),cl:'#8ED2C8',adult:1}),
 F:bushF(24,406,1)+bushF(776,406,1.05)+leafy(['#3E9050','#5FB46A','#FFB84A'])})};
const FTL={p:.34,a:.42,w:74,cols:['#FFD0C4','#CFE6FA','#FFEAB8','#D8E0F8','#D4F0DC'],line:'#FFFFFF',la:.7};
D.fire46truck={t:'in',light:[.16,.24,'tl'],v:{s:1.14,g:1.3,b:1.22},pack:1,win:[.06,.23,.12,.37],ex:()=>({
 B:'',G:tiles(264,Object.assign({seed:462},FTL)),
 R:[[{b:[-400,80,1200,200]},'after',dots(0,198,'star',['#FFC8B0','#FFE0A0','#C8E0F8'],{a:.8,sx:52,sy:36,r:2.8})]],
 E:garl(190,10,400,10,13,'helmet',RB,23)+garl(400,10,610,10,13,'helmet',RB,23)+garl(-10,10,190,10,13,'helmet',RB,23)+garl(610,10,810,10,13,'helmet',RB,23)+pst(330,78,52,'hyd','#FF8A7A')+pst(398,78,52,'shield','#7EC6F0')+clock(456,74,17,'#FFCB4D')+shelf(538,120,96,['hat','hat','hat'],'#E0A870')+pst(538,162,38,'belt','#8ED27A')+lib('c32bucket',640,316,1.1),
 K:kid(530,330,84,'puppy',{cl:'#FFCB4D',adult:1,pants:'#5A6AA0',pose:'wave'})+kid(574,336,60,'bunny',{cl:'#FF9AB8',pose:'clap'})+kid(616,340,60,'chick',{pose:'hold',item:HO.clip(),cl:'#8ED27A',happy:1})+kid(80,356,62,'mouse',{pose:'hold',item:HO.sketch(),cl:'#7EC6F0',happy:1,look:.8})+kid(748,350,64,'cat',{pose:'hold',item:HO.torch(),cl:'#B8A4F4'})})};
D.fire46gear={t:'in',light:[.5,.2,'tl'],v:{s:1.14,g:1.3,b:1.22},pack:1,win:[.38,.62,.15,.46],ex:()=>({
 B:'',G:tiles(264,Object.assign({seed:463},FTL)),
 R:[[{b:[-400,0,1200,264]},'after',dots(0,198,'star',['#FFC8B0','#FFE0A0','#C8E0F8'],{a:.8,sx:52,sy:36,r:2.8})]],
 E:pst(362,228,40,'hyd','#FFE08A')+pst(412,228,40,'heart','#FFFFFF')+pst(462,228,40,'shield','#FFE08A')+lib('c32kit',300,300,1.3)+lib('c32bucket',512,302,1.2),
 K:kid(348,334,58,'chick',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(474,334,60,'bunny',{cl:'#FF9AB8',pose:'sit',arms:'wave'})+kid(568,322,86,'puppy',{pose:'hold',item:HO.clip(),cl:'#FFCB4D',adult:1,pants:'#5A6AA0'})+kid(616,330,60,'mouse',{cl:'#8ED27A',pose:'clap'})+kid(228,326,64,'bear',{pose:'hold',item:HO.sketch(),cl:'#7EC6F0',look:.8,happy:1})})};
D.fire46drill={t:'in',light:[.5,.08,'tl'],v:{s:1.14,g:1.3,b:1.22},ex:()=>({
 B:dots(28,196,'dot',['#FFD8B0','#BFE0F4','#C8E8C8','#F8CCD8'],{a:.65,sx:48,sy:34})+wains(214,280,'#B4E0C8',{dots:['#FFCB4D','#FF9AB8','#7EC6F0','#FFFFFF']}),
 G:tiles(280,Object.assign({seed:464},FTL)),
 E:pst(326,126,52,'hyd','#FF8A7A')+pst(396,126,52,'heart','#FFCB4D')+pst(466,126,52,'shield','#7EC6F0'),
 K:kid(270,312,60,'mouse',{cl:'#FFCB4D',look:.9})+kid(338,312,58,'bunny',{cl:'#FF9AB8',look:.9})+kid(470,312,60,'chick',{cl:'#7EC6F0',look:.9})+kid(526,312,84,'puppy',{cl:'#FF8A6A',adult:1,pants:'#5A6AA0',pose:'wave'})})};
