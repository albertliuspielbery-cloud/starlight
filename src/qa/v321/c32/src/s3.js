/* ===== 第 47 章 派出所 ===== */
const SUM=['#3E9050','#5FB46A','#FFB84A'];
const BADGE=(x,y,k)=>at(x,y,k,P('M0 -14L12 -10V1Q12 10 0 15Q-12 10 -12 1V-10Z','#5A86D8')+P('M0 -10L8.4 -7V1Q8.4 7 0 11Q-8.4 7 -8.4 1V-7Z','#8EB0EE')+P(starD(0,0,6),'#FFD95A'));
D.police47out={t:'out',light:[.1,.12,'tl'],v:{s:1.14,g:1.3,b:1.2},ex:()=>({
 S:ridge(286,70,50,'#B4CCE8',{soft:1,a:.75})+city(298,120,471,'#B4C2E6',{a:.6})+cloud(420,64,.75)+cloud(700,90,.7),
 E:birds(330,40,1.1)+hotair(706,150,.7,'#FF8A8A','#FFE08A')+garl(168,130,384,130,9,'star',RB,22)+garl(384,130,600,130,9,'star',RB,22)+bed(470,300,.9,90)+bed(560,300,.9,70)+pst(334,250,32,'shield','#7EC6F0',0,{pin:0})+pst(434,250,32,'heart','#FF9AB8',0,{pin:0}),
 K:kid(352,305,60,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})+kid(452,306,82,'puppy',{cl:'#5A86D8',adult:1,pants:'#3E5A9A',pose:'wave'})+kid(496,306,58,'chick',{pose:'hold',item:HO.bag('#FFB36A'),cl:'#FFCB4D',happy:1})+kid(700,304,60,'mouse',{pose:'hold',item:HO.clip(),cl:'#8ED27A'})+kid(740,305,80,'lamb',{pose:'hold',item:HO.book('#7EC6F0'),cl:'#B8A4F4',adult:1})+kid(90,304,60,'cat',{cl:'#FF8A80',pose:'wave'}),
 F:bushF(24,406,1)+bushF(776,406,1.05)+leafy(SUM)})};
D.police47desk={t:'in',light:[.84,.24,'tr'],v:{s:1.14,g:1.3,b:1.2},win:[.74,.93,.12,.39],ex:()=>({
 B:dots(46,196,'star',['#FFE08A','#B8D4FA','#FFC8D8','#C8ECC8'],{a:.75,sx:52,sy:36,r:2.8}),
 G:tiles(264,Object.assign({seed:472},FTL)),
 R:[[{b:[-400,246,1200,344]},'before',kid(396,284,116,'puppy',{pose:'hold',item:HO.clip(),cl:'#5A86D8',adult:1,happy:1})+kid(560,284,112,'bear',{pose:'hold',item:HO.book('#7EC6F0'),cl:'#5A86D8',adult:1})],
  [{b:[-400,246,1200,344]},'after',[30,140,250,360,470,580,690,800].map((x,i)=>at(x,330,1,R(-46,-66,92,58,'#A8BEF0',9,OP(.55))+(i%2?P(starD(0,-37,11),'#FFE08A',OP(.95)):P(heartD(0,-38,8),'#FFC8D8',OP(.95))))).join('')]],
 E:garl(310,48,556,48,12,'badge',RB,22)+pst(344,112,48,'shield','#7EC6F0')+pst(412,112,48,'heart','#FF9AB8')+pst(480,112,48,'house','#FFCB4D')+clock(534,110,17,'#8ED27A')+shelf(440,184,120,['books','trophy','plant','hat'],'#8AA4E0'),
 K:kid(60,386,66,'bunny',{cl:'#FF9AB8',pose:'wave'})+kid(108,390,86,'lamb',{pose:'hold',item:HO.gift(),cl:'#B8A4F4',adult:1})+kid(616,386,64,'chick',{cl:'#FFCB4D',pose:'back'})})};
D.police47road={t:'out',light:[.88,.12,'tr'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({gy:240,
 S:ridge(224,70,51,'#B4CCE8',{soft:1,a:.75})+cloud(330,70,.8)+cloud(620,40,.7),
 G:tiles(240,Object.assign({seed:473},STN,{w:60})),
 E:birds(440,40,1.1)+hotair(330,60,.7,'#B8A4F4','#FFE08A')+garl(0,112,196,112,12,'bulb',RB,22)+garl(196,112,476,112,14,'bulb',RB,22)+garl(476,112,652,112,12,'bulb',RB,22)+garl(652,112,820,112,12,'bulb',RB,22)+lib('planter',210,286,1.15)+lib('planter',470,286,1.15)+lib('cafe',598,300,1.2)+lampP(436,300,1.15,'#7A8AB8')+lampP(180,304,1.1,'#7A8AB8',{f:1})+lib('c32icecart',740,300,1.35),
 K:kid(352,304,60,'bunny',{pose:'hold',item:HO.bag('#FFB36A'),cl:'#FF9AB8',happy:1})+kid(484,306,62,'puppy',{pose:'hold',item:HO.clip(),cl:'#8ED27A'})+kid(524,308,84,'cat',{pose:'hold',item:HO.book('#7EC6F0'),cl:'#7EC6F0',adult:1})+kid(690,314,60,'mouse',{cl:'#FFCB4D',pose:'wave'})+kid(110,314,84,'bear',{cl:'#8ED2C8',adult:1})+kid(74,316,58,'chick',{pose:'hold',item:HO.gift(),cl:'#FF8A80'}),
 F:leafy(SUM)})};
D.police47door={t:'in',light:[.56,.24,'tl'],v:{s:1.14,g:1.28,b:1.2},win:[.5,.67,.16,.41],ex:()=>({
 B:dots(0,220,'heart',['#FFD0B8','#FFE0A8','#C8E4F8','#FFC8D8'],{a:.8,sx:54,sy:38,r:2.8})+wains(224,288,'#FFCFA8',{dots:RB}),
 G:tiles(288,{p:.45,a:.5,w:74,seed:474,cols:['#FFDCC0','#FFEAB8','#DCE8FA','#F8D4DC','#D8F0DC'],line:'#FFFFFF',la:.75}),
 E:pst(326,102,46,'house','#7EC6F0')+pst(600,96,48,'rain','#FF9AB8')+pst(662,96,48,'flo','#8ED27A')+shelf(626,172,120,['globe','books','trophy','cup'],'#D8985A')+clock(332,176,17,'#B8A4F4')+pend(456,36,'#FFB36A',.9)+rug(430,356,120,20,'rain'),
 K:kid(596,348,88,'lamb',{pose:'hold',item:HO.book('#7EC6F0'),cl:'#7EC6F0',adult:1,look:-.8})+kid(642,352,60,'cat',{pose:'hold',item:HO.gift(),cl:'#FFCB4D',look:-.8}),
 F:''})};
/* ===== 第 48 章 游泳池 ===== */
const caus=(y0,y1,seed,m)=>{const r=rng(seed);let d='';for(let i=0;i<(m||40);i++){const x=-60+r()*920,y=y0+(y1-y0)*Math.pow(r(),.8),w=(9+r()*16);d+=`M${n(X(x))} ${n(Y(y))}q${n(w*.25*U)} ${n(-4*U)} ${n(w*.5*U)} 0q${n(w*.25*U)} ${n(4*U)} ${n(w*.5*U)} 0`}return L(d,WH,1.7*U,OP(.6))};
const ringF=(x,y,k,c='#FF8A8A',c2='#FFFFFF')=>at(x,y,k,E(0,2,19,7.4,'#2A6AA0',OP(.16))+`<ellipse cx="0" cy="0" rx="14" ry="5.4" fill="none" stroke="${c}" stroke-width="7"/>`+`<ellipse cx="0" cy="0" rx="14" ry="5.4" fill="none" stroke="${c2}" stroke-width="7" stroke-dasharray="7 8.6"/>`+L('M-14 -4Q-8 -8 0 -8',WH,1.6,OP(.8)));
const duckF=(x,y,k)=>at(x,y,k*1.6,E(0,-.6,9,2.6,WH,OP(.5))+ITEM.duck());
const PT={p:.55,a:.6,w:62,cols:['#FFDCC8','#CDEBFA','#FFF0C0','#D8F2E0'],line:'#FFFFFF',la:.9};
const guard=(x,y,k)=>at(x,y,k,SH(20,3)+L('M-15 0L-10 -52M15 0L10 -52M-13 -18H13M-12 -34H12','#FFFFFF',3.4)+R(-15,-56,30,6,'#FF8A7A',2)+R(-15,-78,4,24,'#FF8A7A',1.6)+R(11,-78,4,24,'#FF8A7A',1.6)+P('M-26 -88Q0 -112 26 -88Z','#FFD95A')+P('M-9 -88Q0 -112 9 -88Z',WH)+L('M0 -88V-56','#E0E6F0',2)+C(0,-22,7,'none',' stroke="#FF8A8A" stroke-width="4"')+C(0,-22,7,'none',' stroke="#FFFFFF" stroke-width="4" stroke-dasharray="5.4 5.6"'));
D.pool48out={t:'out',light:[.1,.12,'tl'],v:{s:1.14,g:1.3,b:1.2},ex:()=>({
 S:ridge(286,70,52,'#B4D4EC',{soft:1,a:.75})+city(292,90,481,'#B4CCE8',{a:.55})+cloud(300,60,.75)+cloud(700,120,.65),
 G:tiles(296,Object.assign({seed:481},PT)),
 E:birds(240,50,1.1)+hotair(650,120,.7,'#FF9AB8','#FFE08A')+garl(136,146,306,146,10,'fish',RB,24)+garl(430,146,600,146,10,'fish',RB,24)+bed(190,304,.95,110)+bed(520,304,.95,80)+lib('surf',632,300,1.2)+plantB(300,312,.85,'#FFB36A')+plantB(436,312,.85,'#FF9AB8')+ringF(700,368,1.4,'#FFCB4D'),
 K:kid(352,330,62,'bunny',{cl:'#7EC6F0',pose:'wave',happy:1})+kid(474,336,62,'chick',{pose:'hold',item:HO.ball(),cl:'#FF8A80',happy:1})+kid(518,340,86,'bear',{pose:'hold',item:HO.bucket('#FFD95A'),cl:'#8ED2C8',adult:1})+kid(120,342,62,'puppy',{cl:'#FFCB4D',pose:'wave'})+kid(76,346,84,'cat',{pose:'hold',item:HO.bottle(),cl:'#B8A4F4',adult:1}),
 F:bushF(24,406,1)+bushF(776,406,1.05)+leafy(SUM)})};
D.pool48warm={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.28,b:1.18},pack:1,ex:()=>({
 S:ridge(146,60,53,'#B4D4EC',{soft:1,a:.75})+cloud(560,44,.7),
 R:[[{b:[-400,336,1200,410]},'after',tiles(303,Object.assign({seed:482},PT))],[{b:[-400,253,1200,303]},'after',caus(258,300,482,40)],[{b:[-400,200,1200,336]},'after',dots(170,250,'dot',['#FFE0C0','#CDEBFA','#D8F2E0'],{a:.8,sx:46,sy:26,r:4})]],
 E:birds(330,30,1)+garl(-10,58,130,58,12,'ring',RB,22)+garl(204,58,470,58,16,'ring',RB,22)+garl(470,58,810,58,16,'ring',RB,22)+guard(330,250,.95)+ringF(560,280,1.1,'#FF8A8A')+duckF(250,284,1)+plantB(600,246,.75,'#FFB36A')+plantB(420,246,.75,'#7EC6F0')+lib('c32bucket',632,346,1.1),
 K:kid(352,352,64,'bunny',{cl:'#FF9AB8',pose:'stretch',happy:1})+kid(478,354,64,'puppy',{cl:'#FFCB4D',pose:'stretch',happy:1})+kid(546,356,88,'bear',{cl:'#FF8A6A',adult:1,pants:'#5A86C8',pose:'stretch'})+kid(650,362,62,'chick',{cl:'#7EC6F0',pose:'stretch'})+kid(230,358,62,'mouse',{cl:'#8ED27A',pose:'stretch'})+kid(480,238,54,'cat',{pose:'hold',item:HO.bucket('#FF9AB8'),cl:'#B8A4F4',happy:1}),
 F:leafy(SUM)})};
D.pool48shallow={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.28,b:1.18},pack:1,ex:()=>({
 S:ridge(146,60,54,'#B4D4EC',{soft:1,a:.75})+cloud(330,56,.7),
 R:[[{b:[-400,209,1200,410]},'after',caus(216,398,483,70)],[{b:[-400,167,1200,200]},'after',dots(170,200,'dot',['#FFD0B0','#CDEBFA','#D8F2E0'],{a:.8,sx:40,sy:18,r:3.4})]],
 E:birds(500,30,1)+garl(-10,54,210,54,14,['drop','fish'],RB,22)+garl(210,54,470,54,16,['drop','fish'],RB,22)+garl(470,54,810,54,16,['drop','fish'],RB,22)+guard(660,204,.92)+ringF(452,262,1.25,'#FFCB4D')+ringF(214,250,1.1,'#7EC6F0','#FFFFFF')+duckF(384,292,1.15)+duckF(620,336,1.3)+at(496,370,1.1,E(0,3,18,5,'#2A6AA0',OP(.14))+C(0,-10,14,WH)+P('M0 -24A14 14 0 0 1 12 -17L0 -10Z','#FF8A8A')+P('M14 -10A14 14 0 0 1 8 1L0 -10Z','#FFD95A')+P('M-14 -10A14 14 0 0 1 -9 -20.6L0 -10Z','#7EC6F0')+P('M-8 1A14 14 0 0 1 -14 -9L0 -10Z','#8ED27A')+HI(-4,-18,3,1.6,.7))+plantB(330,196,.62,'#FFB36A')+plantB(590,196,.62,'#7EC6F0')+tiles(352,Object.assign({seed:485},PT,{base:'#F8EAD8',w:84}))+R(-W,Y(346),W*3,8*U,WH)+R(-W,Y(346)+8*U,W*3,2*U,'#C8D8E8',0,OP(.7)),
 K:kid(400,195,50,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1})+kid(446,195,50,'puppy',{cl:'#FFCB4D',pose:'sit',arms:'wave'})+kid(494,194,68,'bear',{pose:'hold',item:HO.icec(),cl:'#FF8A6A',adult:1,pants:'#5A86C8'})+kid(206,194,52,'chick',{pose:'hold',item:HO.bucket('#FF9AB8'),cl:'#8ED27A'})+kid(236,194,68,'cat',{pose:'hold',item:HO.ball(),cl:'#B8A4F4',adult:1}),
 F:leafy(SUM)})};
D.pool48rest={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.28,b:1.18},pack:1,ex:()=>({
 S:ridge(146,60,55,'#B4D4EC',{soft:1,a:.75})+cloud(420,48,.7),
 R:[[{b:[-400,200,1200,336]},'after',caus(206,250,484,36)],[{b:[-400,254,1200,260]},'before',tiles(258,Object.assign({seed:484},PT))]],
 E:ringF(300,226,1,'#FF8A8A')+ringF(660,232,1,'#FFCB4D')+duckF(540,240,.9)+lib('melon',300,300,1.3)+lib('c32icecart',620,330,1.6)+plantB(246,290,.95,'#FF9AB8')+plantB(546,300,.9,'#FFB36A')+lib('c32basket',500,384,1.2),
 K:kid(352,346,62,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1})+kid(486,346,62,'bunny',{cl:'#FF9AB8',pose:'hold',item:R(-5,-9,10,13,'#FFB36A',2)+L('M1 -9L4 -15','#FF8A8A',1.8)})+kid(582,350,88,'bear',{pose:'hold',item:HO.ball(),cl:'#8ED2C8',adult:1})+kid(664,350,62,'mouse',{cl:'#8ED27A',pose:'wave'})+kid(740,350,64,'cat',{pose:'hold',item:HO.bucket('#FFD95A'),cl:'#B8A4F4',happy:1}),
 F:bushF(776,406,1)+leafy(SUM)})};
/* ===== 第 49 章 公園 ===== */
const HEL=(c='#FF8A8A')=>P('M34.6 31Q33 14 50 14Q67 14 65.4 31Q50 25 34.6 31Z',c)+L('M43 26Q42 19 44 16M50 25V15M57 26Q58 19 56 16',WH,1.6,OP(.7))+L('M36 31Q37 46 48 51M64 31Q63 46 52 51','#5A6A8A',1.1,OP(.7));   // 安全帽（戴在頭上）
D.park49out={t:'out',light:[.1,.12,'tl'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({gy:264,
 S:ridge(252,70,56,'#B4D0E8',{soft:1,a:.75})+city(262,80,491,'#B4C6E6',{a:.5})+cloud(60,130,.6)+cloud(330,60,.7),
 G:tiles(264,Object.assign({seed:491},STN)),
 E:birds(400,60,1.1)+hotair(460,110,.7,'#FF8A8A','#FFE08A')+garl(196,196,378,196,10,'kite',RB,20)+bed(150,282,.95,70)+bed(430,282,.95,64)+lampP(462,300,1.1,'#5AA87A',{f:1})+lib('c32bench',100,312,1.2)+bfly(330,150,1)+bfly(560,200,.9,'#FFCB4D','#FFE8A0'),
 K:kid(352,326,64,'bunny',{cl:'#FF9AB8',pose:'wave',headX:HEL('#7EC6F0')})+kid(478,330,62,'cat',{cl:'#8ED27A',headX:HEL('#FF8A8A'),happy:1})+kid(520,336,86,'bear',{pose:'hold',item:HO.bottle(),cl:'#7EC6F0',adult:1})+kid(690,344,62,'puppy',{cl:'#FFCB4D',headX:HEL('#B8A4F4')})+kid(200,334,84,'lamb',{pose:'hold',item:HO.bag('#8ED27A'),cl:'#B8A4F4',adult:1}),
 F:bushF(24,400,1)+bushF(776,400,1.05)+leafy(SUM)})};
D.park49check={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.26,b:1.2},water:1,o:{shimmer:false},pack:1,ex:()=>({
 S:ridge(130,60,57,'#B4CCE8',{soft:1,a:.8})+city(140,70,492,'#B4C6E8',{a:.7}),
 G:grass(180,398,110,492,{fl:.16}),
 E:cloud(500,60,.75)+birds(330,56,1.1)+hotair(560,84,.62,'#FF9AB8','#FFE08A')+lib('sail',520,162,.7)+tree(110,206,1.05,'g')+tree(40,226,1.3,'d')+tree(560,204,1,'g')+tree(690,232,1.4,'d')+bed(140,300,.95,70)+bed(560,300,.95,80)+lib('c32bench',628,266,1.1)+bfly(300,150,1)+bfly(500,230,1,'#FFCB4D','#FFE8A0')+lib('c32kit',478,346,1.1),
 K:kid(548,352,66,'bunny',{cl:'#FF9AB8',pose:'wave',headX:HEL('#7EC6F0')})+kid(596,358,88,'bear',{pose:'hold',item:HO.flagS('#FF9AB8'),cl:'#8ED2C8',adult:1})+kid(720,350,62,'chick',{cl:'#FF8A80',headX:HEL('#FFCB4D')})+kid(156,374,62,'puppy',{pose:'hold',item:HO.ball(),cl:'#FFCB4D',happy:1}),
 F:leafy(SUM)})};
D.park49path={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.26,b:1.2},water:1,o:{shimmer:false},ex:()=>({
 S:ridge(130,60,58,'#B4CCE8',{soft:1,a:.8})+city(140,70,493,'#B4C6E8',{a:.7}),G:grass(180,398,120,493,{fl:.18}),
 E:cloud(330,66,.7)+birds(420,50,1.1)+hotair(540,80,.62,'#B8A4F4','#FFE08A')+lib('sail',470,162,.7)+tree(150,212,1.15,'d')+tree(700,206,1.1,'g')+tree(770,240,1.4,'d')+tree(560,186,.62,'g',{a:.95})+bed(130,300,1,90)+bed(720,340,1,90)+bfly(300,150,1)+bfly(600,150,.9,'#FFCB4D','#FFE8A0'),
 K:kid(640,300,80,'lamb',{pose:'hold',item:HO.bag('#8ED27A'),cl:'#B8A4F4',adult:1})+kid(608,302,56,'mouse',{cl:'#8ED27A',pose:'wave'})+kid(80,350,64,'chick',{pose:'hold',item:HO.icec(),cl:'#FF8A80',happy:1})+kid(120,356,84,'bear',{pose:'hold',item:HO.cam(),cl:'#7EC6F0',adult:1}),
 F:leafy(SUM)})};
D.park49cross={t:'out',light:[.1,.1,'tl'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({gy:296,
 S:ridge(160,60,59,'#B4CCE8',{soft:1,a:.8})+cloud(330,60,.8)+cloud(560,84,.6),
 G:tiles(303,Object.assign({seed:494},STN)),
 E:birds(440,40,1.1)+hotair(560,60,.7,'#FF8A8A','#FFE08A')+bed(560,320,1,110)+bed(700,320,1,90)+lampP(640,340,1.25,'#7A8AB8',{f:1}),
 K:kid(352,344,62,'bunny',{pose:'hold',item:HO.bottle(),cl:'#FF9AB8',happy:1})+kid(478,348,62,'puppy',{cl:'#FFCB4D',headX:HEL('#7EC6F0')})+kid(520,352,86,'bear',{pose:'hold',item:HO.bag('#8ED27A'),cl:'#8ED2C8',adult:1})+kid(700,352,84,'cat',{pose:'hold',item:HO.icec(),cl:'#B8A4F4',adult:1})+kid(740,356,60,'chick',{cl:'#FF8A80'}),
 F:bushF(776,406,.9)+leafy(SUM)})};
/* ===== 第 50 章 家裡（小偵探）：只加牆面、燈、海報、地板花樣；不加爬得到的、會絆倒的、燙的、尖的、繩子 ===== */
D.home50out={t:'out',light:[.88,.1,'tr'],v:{s:1.12,g:1.26,b:1.2},pack:1,ex:()=>({
 S:ridge(290,80,60,'#B4CCE8',{soft:1,a:.8})+city(296,80,501,'#B4C6E8',{a:.5})+cloud(400,40,.7),
 R:[[{b:[120,289,600,303]},'before',trow(294,501,.8,'gdggyg',{a:.75})+hedge(300,502,1.2,'#7FCB72',{f:26})]],
 G:grass(302,398,90,503,{fl:.12,no:[[210,350,290,400]]}),
 E:birds(560,60,1.1)+hotair(690,130,.7,'#B8A4F4','#FFE08A')+garl(166,132,356,132,8,'heart',RB,20)+bed(200,304,.95,84)+lib('kite',90,110,1.2)+bfly(350,330,.9)+bfly(500,300,1,'#FFCB4D','#FFE8A0'),
 K:kid(474,352,60,'bunny',{cl:'#FF9AB8',pose:'wave'})+kid(520,356,84,'lamb',{pose:'hold',item:HO.basket(),cl:'#7EC6F0',adult:1})+kid(110,356,62,'puppy',{pose:'hold',item:HO.gift(),cl:'#FFCB4D',happy:1}),
 F:leafy(SUM)})};
D.home50a={t:'in',light:[.16,.25,'tl'],v:{s:1.12,g:1.28,b:1.2},tex:'wood',win:[.08,.25,.14,.47],ex:()=>({
 B:dots(0,204,'star',['#FFD0A8','#FFC8D8','#C8E0F8','#FFE8A8'],{a:.85,sx:54,sy:38,r:2.8})+wains(208,272,'#FFCFB4',{dots:RB}),
 R:[[{b:[224,307,576,353]},'after',rug(400,330,176,30,'rain')]],
 E:garl(226,8,480,8,13,'house',RB,23)+garl(480,8,810,8,13,'house',RB,23)+pst(296,120,50,'rain','#7EC6F0')+pst(486,120,50,'heart','#FF9AB8')+clock(536,90,17,'#8ED27A')+pend(330,34,'#FFB36A',.9)+shelf(640,96,120,['globe','duck','trophy','plant'],'#D8985A')+pst(746,110,46,'flo','#FFCB4D')})};
D.home50b={t:'in',light:[.6,.06,'tl'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({
 B:dots(0,118,'heart',['#FFC8C0','#FFE0A0','#C0E4F4'],{a:.8,sx:54,sy:34,r:2.8}),
 G:tiles(280,{p:.5,a:.5,w:72,seed:502,cols:['#FFD8C0','#FFECB8','#D0E8FA','#D4F0DC','#F8D4E0'],line:'#FFFFFF',la:.85}),
 E:[['#FFD8DC',38],['#D4EEFA',150],['#FFF0C4',262],['#D8F2DC',374]].map(([c,x])=>R(X(x),Y(54),100*U,44*U,c,6*U,OP(.85))+C(X(x+(x===38||x===262?90:10)),Y(76),2.6*U,'#FFB36A')).join('')+garl(490,10,810,10,13,'veg',RB,23)+pst(560,78,48,'apple','#FF9A8A')+clock(560,142,17,'#8ED2C8')+pst(664,204,28,'sun','#FFCB4D',-6,{pin:0})+pst(702,150,26,'fish','#FF9AB8',7,{pin:0})+pst(772,120,48,'cup','#7EC6F0')+pst(772,176,44,'leaf','#8ED27A')})};
D.home50c={t:'in',light:[.5,.06,'tl'],v:{s:1.12,g:1.28,b:1.2},pack:1,ex:()=>({
 B:dots(0,140,'drop',['#A8DCF8','#FFC8D8','#FFE8A8','#B8E8D8'],{a:.8,sx:52,sy:36,r:3}),
 G:tiles(280,{p:.5,a:.55,w:66,seed:503,cols:['#FFD8E0','#FFF0C0','#D4F0E4','#E0DAFA','#C8EAFA'],line:'#FFFFFF',la:.9}),
 E:mob([[150,30,'fish','#FF9A6A',1.1],[214,46,'drop','#7EC6F0',1.1],[278,30,'fish','#FFCB4D',1.1],[342,46,'drop','#8ED2C8',1.1],[520,34,'fish','#FF9AB8',1.1],[764,40,'drop','#7EC6F0',1.1]])+pst(340,104,50,'fish','#FFCB4D')+pst(510,104,46,'tooth','#FF9AB8')+pst(210,130,46,'boat','#7EC6F0')+pst(90,130,46,'drop','#8ED27A')+[[92,196,9],[118,186,6],[150,198,8],[196,190,10],[226,200,6],[70,204,5]].map(([x,y,r])=>C(X(x),Y(y),r*U,WH,OP(.75))+C(X(x)-r*.3*U,Y(y)-r*.3*U,r*.25*U,WH)).join('')+shelf(742,150,70,['duck','cup'],'#8ED2C8')})};
D.home50d={t:'out',light:[.88,.12,'tr'],v:{s:1.12,g:1.26,b:1.2},pack:1,ex:()=>({
 S:ridge(140,60,61,'#B4CCE8',{soft:1,a:.8})+city(170,90,504,'#B4C6E8',{a:.5})+cloud(520,64,.75)+cloud(90,90,.6),
 G:tiles(288,{p:.5,a:.55,w:70,seed:504,cols:['#FFDCC0','#FFEAB8','#DCE8FA','#F8D4DC','#D8F0DC'],line:'#FFFFFF',la:.8}),
 E:birds(330,76,1.1)+hotair(560,76,.62,'#FF8A8A','#FFE08A')+garl(300,30,560,30,12,'bulb',RB,24)+garl(560,30,810,30,12,'bulb',RB,24)+bfly(420,120,1)})};
D.fin50={t:'out',light:[.5,.1,'tl'],v:{s:1.14,g:1.3,b:1.2},objs:['BG46'],ex:()=>({gy:248,
 S:ridge(200,80,62,'#B4CCE8',{soft:1,a:.8})+city(236,110,505,'#B4C6E8',{a:.6})+cloud(210,70,.8)+cloud(600,84,.75),
 G:tiles(248,Object.assign({seed:505},STN)),
 E:hotair(60,120,.75,'#FF8A8A','#FFE08A')+hotair(740,110,.7,'#7EC6F0','#FFFFFF')+birds(200,60,1.1)+bed(210,256,.9,80)+bed(590,256,.9,80),
 K:[[46,330,'bunny','#FF9AB8'],[96,338,'puppy','#7EC6F0'],[146,326,'chick','#8ED27A'],[196,336,'mouse','#FFCB4D'],[604,336,'cat','#8ED2C8'],[654,326,'bear','#FFB078'],[704,338,'piglet','#7EC6F0'],[754,330,'lamb','#B8A4F4']].map(([x,y,a,c],i)=>kid(x,y,62,a,{cl:c,pose:i%3===1?'wave':'clap',happy:1})).join(''),
 F:leafy(SUM)})};
