/* ===== 第 17～28 章闖關主場景 ===== */
D.traffic17={main:1,ex:()=>({   // 交通小城市：導護老師帶過馬路，大家在人行道等（馬路、斑馬線空著）
 R:[[{f:'t\\d+mt\\)'},'before',city(150,60,171,'#B8CCEA',{a:.6,wc:'#FFF6D8'})]],
 E:tree(148,262,.62,'g')+tree(716,262,.62,'p')+bed(52,352,.8,64)+bed(752,346,.8,64)+plantB(300,398,.6,'#FFB36A'),
 K:kid(66,266,48,'bear',{cl:'#8ED27A',pose:'sit',happy:1})+hold(100,262,44,'mouse','book',{cl:'#FF9AB8'},'#FFD95A')+hold(166,386,78,'lamb','paddle',{cl:'#FFB03A',adult:1,pants:'#5A6AA0',headX:HT.cap('#FFB03A')},'#4FBE7A')+kid(206,390,56,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})+hold(242,392,56,'chick','bag',{cl:'#7EC6F0'},'#FF9AB8')+hold(560,388,76,'puppy','bag',{cl:'#B8A4F4',adult:1,look:-.7},'#8ED27A')+kid(602,392,56,'mouse',{cl:'#FFCB4D',happy:1,look:-.7,pose:'wave'})}),
 port:()=>({K:hold(110,374,66,'lamb','paddle',{cl:'#FFB03A',adult:1,pants:'#5A6AA0',headX:HT.cap('#FFB03A')},'#4FBE7A')+kid(210,378,48,'bunny',{cl:'#FF9AB8',pose:'wave',happy:1})})};
D.farm={main:1,dz:1,ex:()=>({   // 開心農場：拔蘿蔔、撿雞蛋、擠牛奶、澆水
 R:[[{f:'bfm\\d+h1\\)'},'before',ridge(240,56,181,'#9AD0A8',{soft:1,a:.6})+trow(232,182,.34,'gdgy',{a:.8,st:96})]],
 E:hen(372,344,.9)+hen(396,360,.85,'#F6D8A8')+hen(338,374,.8,'#FFE8C0')+[[352,362],[366,372],[384,376]].map(([a,b])=>C(X(a),Y(b),1.5*U,'#FFE08A')).join('')+grass(320,394,LT?6:20,183,{fl:.5,no:[[60,270,340,400],[330,470,300,400]]}),
 K:hold(120,362,56,'bunny','carrot',{cl:'#FF9AB8',headX:HT.straw()})+hold(178,366,54,'mouse','basket',{cl:'#8ED27A'},['#FF9A4A','#FF9A4A','#8ED27A'])+hold(312,352,78,'bear','eggs',{cl:'#7EC6F0',adult:1,look:.7,headX:HT.straw()})+hold(498,358,56,'puppy','milk',{cl:'#FFCB4D'})+hold(540,396,56,'cat','wcan',{cl:'#B8A4F4',look:.7})+hold(462,346,54,'chick','broom',{cl:'#FF8A80'})}),
 port:()=>({E:hen(300,372,.8)+hen(330,384,.75,'#F6D8A8'),K:hold(262,364,68,'bear','eggs',{cl:'#7EC6F0',adult:1,look:.7,headX:HT.straw()})+hold(360,366,50,'bunny','carrot',{cl:'#FF9AB8'})})};
D.festival19={main:1,ex:()=>({   // 節日和家人：端菜、包水餃、提燈籠，全家圍一桌
 B:dots(24,228,'heart',['#FFC0A8','#FFD890','#FFB8B8'],{a:.6,sx:58,sy:40,r:2.6}),
 G:rug(396,352,190,36,'star','#FFC48A'),
 E:pst(496,196,40,'fish','#FFB03A',0,{pin:0})+pst(212,196,36,'heart','#FF7A6A',0,{pin:0})+at(140,394,.9,SH(14,2.6)+P('M-13 -18H13Q15 0 9 0H-9Q-15 0 -13 -18Z','#FF6A5A')+R(-15,-21,30,5,'#FFD95A',2)+C(0,-9,5,'#FFD95A')+C(-7,-24,5,'#FFA03A')+C(2,-26,5.4,'#FFB04A')+C(9,-23,4.6,'#FFA03A')),
 K:hold(180,334,76,'bear','plate',{cl:'#FF8A7A',adult:1,look:.7})+kid(232,374,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,look:.8,arms:'clap'})+hold(533,322,74,'lamb','dough',{cl:'#FFB36A',adult:1,look:-.7})+kid(520,374,50,'cat',{cl:'#8ED27A',pose:'sit',happy:1,look:-.8})+hold(330,392,54,'bunny','rlant',{cl:'#FF9AB8'})+hold(452,392,54,'chick','rlant',{cl:'#7EC6F0'})}),
 port:()=>({K:hold(150,352,50,'bunny','rlant',{cl:'#FF9AB8'})+hold(330,346,66,'bear','plate',{cl:'#FF8A7A',adult:1,look:-.7})})};
D.sports={main:1,dz:1,ex:()=>({   // 星光運動會：接力、彩帶操、裁判、領獎
 S:cloud(330,110,.7),
 E:[[40,266,.8],[64,270,.7],[742,266,.8]].map(([x,y,k])=>bed(x,y,k,50)).join('')+lib('c32water',210,300,.7),
 K:hold(330,344,58,'bunny','batons',{cl:'#FF9AB8',look:.7,headX:HT.band('#FF6A6A')})+kid(388,352,58,'puppy',{cl:'#7EC6F0',pose:'stretch',happy:1,look:-.7,headX:HT.band('#5A9AE8')})+hold(142,342,78,'bear','whist',{cl:'#FFFFFF',adult:1,pants:'#5A6AA0',look:.8,headX:HT.cap('#FF8A6A')})+kid(448,340,56,'mouse',{cl:'#B8A4F4',pose:'play',prop:'ribbon',happy:1})+kid(500,354,56,'cat',{cl:'#8ED27A',pose:'play',prop:'ribbon',happy:1})+(A.stage?'':hold(667,352,50,'chick','trophy',{cl:'#FFCB4D'}))+kid(200,376,54,'lamb',{cl:'#FF8A80',pose:'clap',happy:1})}),
 port:()=>({K:hold(244,360,68,'bear','whist',{cl:'#FFFFFF',adult:1,pants:'#5A6AA0',look:.8,headX:HT.cap('#FF8A6A')})+hold(312,368,52,'bunny','batons',{cl:'#FF9AB8',look:.7,headX:HT.band('#FF6A6A')})+kid(362,362,50,'puppy',{cl:'#7EC6F0',pose:'stretch',happy:1,headX:HT.band('#5A9AE8')})})};
D.market={main:1,ex:()=>({   // 星光小超市：排隊結帳、推購物車、挑冰品
 B:dots(66,140,'dot',['#FFD8A8','#FFC8C8','#C8E8D8'],{a:.7,sx:44,sy:26,r:2.6}),
 R:[[{b:[288,248,576,312]},'before',kid(440,262,92,'cat',{cl:'#FF8A6A',adult:1,happy:1,headX:HT.cap('#FF8A6A')})]],
 G:tiles(296,{p:.42,a:.4,w:66,seed:21,cols:['#FFE0C0','#FFF0C0','#D4EEFA','#FFD8DC','#D8F2DC'],line:'#FFFFFF',la:.7})+rug(400,366,150,22,'star','#BFE6FA'),
 E:[[300,350],[352,352],[404,354],[456,356]].map(([x,y])=>at(x,y+18,.8,E(-5,0,4,2,'#7EC6F0',OP(.7))+E(5,0,4,2,'#7EC6F0',OP(.7)))).join(''),
 K:hold(314,354,78,'bear','basket',{cl:'#7EC6F0',adult:1,look:.7})+hold(356,362,56,'bunny','bag',{cl:'#FF9AB8',look:.7},'#8ED27A')+hold(402,364,56,'puppy','milk',{cl:'#FFCB4D',look:.7})+kid(236,374,58,'mouse',{cl:'#8ED27A',pose:'push',happy:1,look:-.8})+hold(556,354,56,'chick','icec',{cl:'#B8A4F4',look:.7})+hold(604,350,76,'lamb','clip',{cl:'#FF9AB8',adult:1,look:-.6})}),
 port:()=>({G:tiles(296,{p:.42,a:.4,w:66,seed:21,cols:['#FFE0C0','#FFF0C0','#D4EEFA','#FFD8DC','#D8F2DC'],line:'#FFFFFF',la:.7})})};
D.lab={main:1,ex:()=>({   // 科學實驗室：戴護目鏡做實驗、放大鏡觀察、記錄
 G:tiles(296,{p:.4,a:.42,w:66,seed:22,cols:['#D4EEFA','#E4DAFA','#FFF0C0','#D8F2DC'],line:'#FFFFFF',la:.75}),
 E:SG(mob([[232,40,'atom','#FF9AB8',1.2],[534,58,'atom','#7EC6F0',1.1]]),'')+at(236,384,1,SH(20,3)+R(-20,-15,40,15,'#8ED2C8',3)+R(-17,-12,34,9,'#D8F6F0',2)+T(-8,-14,.8,ITEM.jar())+T(8,-14,.8,ITEM.cube())),
 K:hold(326,360,58,'bunny','flask',{cl:'#FF9AB8',look:.6,headX:HT.gogg()},'#FF9AB8')+hold(372,364,58,'puppy','flask',{cl:'#FFCB4D',look:-.6,headX:HT.gogg()},'#7EC6F0')+hold(470,356,80,'lamb','clip',{cl:'#FFFFFF',adult:1,pants:'#7A8AB8',look:-.7,headX:HT.gogg()})+hold(520,362,58,'chick','mag',{cl:'#8ED27A',look:.7})+hold(214,358,56,'mouse','sketch',{cl:'#B8A4F4',look:-.8})}),
 port:()=>({G:tiles(296,{p:.4,a:.42,w:66,seed:22,cols:['#D4EEFA','#E4DAFA','#FFF0C0','#D8F2DC'],line:'#FFFFFF',la:.75}),K:hold(140,362,50,'bunny','flask',{cl:'#FF9AB8',headX:HT.gogg()},'#FF9AB8')+hold(270,360,68,'lamb','clip',{cl:'#FFFFFF',adult:1,pants:'#7A8AB8',look:-.7,headX:HT.gogg()})})};
D.garden={main:1,ex:()=>({   // 植物小花園：種花、澆水、量高度、觀察昆蟲
 R:[[{f:'gdh1\\)'},'before',ridge(178,58,231,'#B8D8F0',{soft:1,a:.8})]],
 E:beeS(470,300,.8)+beeS(210,250,.7)+bfly(546,264,1)+bfly(320,280,.9,'#FFB36A','#FFE0A8')+bed(200,394,.8,60)+bed(530,396,.8,70)+vine(96,232,300,232,10,23,{f:['#FF9AB8','#FFFFFF','#FFD95A']}),
 K:hold(150,362,78,'bear','shovel',{cl:'#7EC6F0',adult:1,look:.6,headX:HT.straw()})+hold(318,354,58,'bunny','wcan',{cl:'#FF9AB8',look:-.8})+hold(362,362,56,'puppy','plant',{cl:'#FFCB4D'})+hold(492,362,56,'mouse','mag',{cl:'#B8A4F4',look:.7})+hold(618,348,56,'chick','ruler',{cl:'#FF8A80',look:.7})+hold(656,350,74,'lamb','sketch',{cl:'#8ED27A',adult:1,look:-.6})}),
 port:()=>({E:beeS(300,300,.7),K:hold(130,336,48,'bunny','plant',{cl:'#FF9AB8'})+hold(290,352,64,'bear','shovel',{cl:'#7EC6F0',adult:1,look:-.6,headX:HT.straw()})})};
D.recycle={main:1,ex:()=>({   // 環保小尖兵：瓶子、紙張分類，撿垃圾、掃地
 R:[[{f:'rch1\\)'},'before',ridge(176,64,241,'#B8A8E4',{soft:1,a:.6})]],
 E:hedge(258,242,.5,'#7FCB72',{f:LT?0:18})+[[540,276,1],[572,268,.8]].map(([x,y,k],i)=>at(x,y,k,L('M0 0V-26','#C8D0E4',2)+[0,90,180,270].map(a=>`<path d="M0 -26Q8 -30 4 -40Q-3 -36 0 -26Z" fill="${RB[(a/90+i)%6]}" transform="rotate(${a} 0 -26)"/>`).join('')+C(0,-26,2,WH))).join('')+grass(262,396,LT?8:24,243,{fl:.35,no:[[300,510,250,400],[60,290,250,370]]}),
 K:hold(188,392,56,'bunny','bottle',{cl:'#FF9AB8',look:-.6})+hold(286,366,56,'puppy','note',{cl:'#FFCB4D',look:-.8},'#E8D8B8')+hold(116,392,56,'mouse','bucket',{cl:'#B8A4F4',look:.6},'#8ED27A')+hold(540,364,78,'bear','broom',{cl:'#7EC6F0',adult:1,headX:HT.cap('#4FA878')})+hold(584,376,56,'chick','bag',{cl:'#8ED27A',look:-.7},'#8ED2C8')}),
 port:()=>({K:hold(120,366,50,'bunny','bottle',{cl:'#FF9AB8',look:-.6})+hold(290,358,66,'bear','broom',{cl:'#7EC6F0',adult:1,headX:HT.cap('#4FA878')})})};
D.d27_25={main:1,ex:()=>({   // 社區小幫手：郵差送信、消防員打招呼、等公車（都在人行道）
 R:[[{f:'tnh\\d*\\)'},'before',ridge(150,60,251,'#B8E0F4',{soft:1,a:.8})]],
 E:bed(590,300,.6,50)+bird2(250,394,.6,'#FFB36A')+bird2(270,396,.55,'#7EC6F0',1),
 K:hold(56,300,58,'bear','torch',{cl:'#FF8A5A',adult:1,pants:'#5A6AA0',look:.6,headX:HT.hard('#FF6A5A')})+kid(132,301,42,'chick',{cl:'#FFCB4D',pose:'wave',happy:1,look:-.6})+hold(208,300,58,'puppy','letter',{cl:'#6ABF8A',adult:1,pants:'#4A6A8A',look:.6,headX:HT.cap('#4FA878')})+kid(304,301,42,'bunny',{cl:'#FF9AB8',happy:1,pose:'clap',look:-.8})+hold(476,300,58,'lamb','bag',{cl:'#B8A4F4',adult:1,look:.6},'#8ED2C8')+kid(636,288,38,'mouse',{cl:'#8ED27A',pose:'sit',happy:1})+hold(716,300,42,'cat','book',{cl:'#FFB36A'})})};
D.spacebase={main:1,ex:()=>({   // 火箭出發：在安全線後面看火箭
 R:[[{f:'hill1\\)'},'before',ridge(226,40,261,'#B8CCEC',{soft:1,a:.7})]],
 G:tiles(264,{p:.3,a:.34,w:64,seed:26,cols:['#D4E4FA','#FFF0C8','#E4DAFA','#FFD8D0'],line:'#FFFFFF',la:.6}),
 E:ropeB([452,500,548,596,644],332,.9,'#FFB36A')+at(420,268,.8,HANG.plane('#FFFFFF'))+birds(330,120,.9,'#8A9AC8'),
 K:hold(470,360,58,'puppy','cam',{cl:'#FFCB4D',look:-.9})+hold(516,358,78,'bear','clip',{cl:'#5A9AE0',adult:1,look:-.8,headX:HT.hard()})+hold(560,362,58,'bunny','bino',{cl:'#FF9AB8',look:-.9})+hold(606,362,56,'mouse','flagS',{cl:'#8ED27A',look:-.7},'#FF9AB8')+hold(646,340,56,'chick','sketch',{cl:'#B8A4F4',look:-.8})}),
 port:()=>({E:ropeB([70,170,270,370],350,.8,'#FFB36A'),K:hold(150,384,62,'bear','clip',{cl:'#5A9AE0',adult:1,look:.6,headX:HT.hard()})+hold(260,384,48,'bunny','bino',{cl:'#FF9AB8',look:-.6})})};
D.moon={main:1,ex:()=>({   // 月亮探險：挖土、撿石頭、插旗子、拍地球
 R:[[{f:'g1\\)'},'before',ridge(248,34,271,'#5A5AA8',{soft:1,a:.7})]],
 E:constel(330,96,1.1,[[-34,8],[-14,-10],[6,2],[26,-14]],'#FFF6C8')+at(268,372,1,SH(16,2.6)+P('M-18 0Q-14 -12 0 -12Q14 -12 18 0Z','#B8B0E0')+C(-6,-6,2.4,'#D8D4F4')+C(5,-4,1.8,'#D8D4F4'))+lib('c32crystal',480,338,.55),
 K:hold(304,360,58,'bunny','shovel',{cl:'#FFFFFF',look:-.8,headX:bub})+hold(348,352,78,'bear','rockm',{cl:'#FFFFFF',pants:'#D8E0F4',adult:1,headX:bub})+hold(424,354,58,'mouse','flagS',{cl:'#8ED2F4',headX:bub},'#FFB8D8')+hold(516,352,58,'chick','cam',{cl:'#FFCB4D',look:.9,headX:bub})+hold(576,366,58,'puppy','mag',{cl:'#FFFFFF',look:-.8,headX:bub})}),
 port:()=>({K:hold(130,348,50,'bunny','shovel',{cl:'#FFFFFF',look:-.6,headX:bub})+hold(270,350,66,'bear','rockm',{cl:'#FFFFFF',pants:'#D8E0F4',adult:1,headX:bub})})};
D.observatory={main:1,ex:()=>({   // 星星和星座：看望遠鏡、對星圖、裹著毯子喝熱可可
 R:[[{f:'hill2\\)'},'before',ridge(252,60,281,'#3E3A86',{soft:1,a:.8})+trow(254,282,.34,'n',{a:.9,st:84})]],
 E:constel(330,120,1.1,[[-30,-14],[-10,-24],[10,-16],[26,4],[8,16],[-12,8]],'#FFF2B8')+constel(690,190,.9,[[-24,10],[-6,-10],[12,4],[28,-14]],'#FFF2B8')+lib('c32clamp',508,366,.9)+grass(300,396,LT?6:22,283,{c:'#4A5A9A',c2:'#8E9AE0',fl:.25}),
 K:hold(328,344,56,'bunny','cup',{cl:'#FF9AB8',headX:scarf('#FFD95A')})+hold(368,348,56,'mouse','cup',{cl:'#8ED27A',look:-.6,headX:scarf('#FF9AB8')},'#7EC6F0')+hold(470,352,78,'bear','map',{cl:'#7E9AE0',adult:1})+kid(570,346,58,'puppy',{cl:'#FFCB4D',happy:1,look:.9,pose:'pat',patTo:[74,56]})+hold(540,368,56,'chick','sketch',{cl:'#B8A4F4',look:.8})}),
 port:()=>({K:hold(110,352,50,'bunny','cup',{cl:'#FF9AB8',headX:scarf('#FFD95A')})+hold(260,356,66,'bear','map',{cl:'#7E9AE0',adult:1})})};
