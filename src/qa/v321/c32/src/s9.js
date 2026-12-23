/* ===== 第 29～40 章闖關主場景（第 38 章在 s4） ===== */
D.digsite={main:1,ex:()=>({   // 地底挖化石：量土、刷化石、挖土（戴安全帽）
 B:foss(330,236,.8,'bone')+foss(560,250,.7,'foot')+foss(470,214,.8,'shell')+foss(196,226,.7,'shell'),
 E:at(566,392,1,SH(15,2.6)+R(-16,-14,32,14,'#C8905A',2)+R(-13,-11,26,8,'#A87444',1.4)+`<g transform="translate(0 -14) scale(.8)">${P('M-14 0Q-10 -8 0 -8Q10 -8 14 0Z','#F6ECD8')}</g>`),
 K:hold(300,360,58,'bunny','brushS',{cl:'#FF9AB8',look:.6,headX:HT.hard()})+hold(346,366,56,'mouse','mag',{cl:'#8ED27A',look:-.6,headX:HT.hard('#FF9A5A')})+hold(448,352,78,'bear','ruler',{cl:'#7EC6F0',adult:1,headX:HT.hard()})+hold(512,362,56,'puppy','shovel',{cl:'#FFCB4D',look:-.7,headX:HT.hard('#7EC6F0')})+hold(604,362,56,'chick','clip',{cl:'#B8A4F4',look:-.7,headX:HT.hard()})}),
 port:()=>({K:hold(170,358,50,'bunny','brushS',{cl:'#FF9AB8',look:.6,headX:HT.hard()})+hold(300,354,66,'bear','ruler',{cl:'#7EC6F0',adult:1,look:-.6,headX:HT.hard()})})};
D.polar30={main:1,ex:()=>({   // 冰雪極地：冰上釣魚、滑雪橇、丟雪球、數企鵝（離海邊遠遠的）
 R:[[{f:'sea\\)'},'before',ridge(224,40,301,'#C8E0F4',{soft:1,a:.85})]],
 E:pileS(562,372,.9)+[[180,340],[300,330],[440,350],[520,330],[640,366]].map(([x,y])=>P(starD(X(x),Y(y),3.4*U,.3),WH,OP(.95))).join(''),
 K:hold(206,356,56,'chick','bino',{cl:'#8ED27A',look:-.8,headX:HT.beanie('#FFCB4D')})+hold(356,384,78,'bear','rod',{cl:'#7EC6F0',adult:1,look:.6,headX:HT.beanie('#FF8A8A')+scarf('#FF8A8A')})+kid(318,388,52,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1,look:.8,headX:scarf('#FFD95A')})+kid(482,364,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,arms:'wave',headX:HT.beanie('#5AB4A0')})+hold(536,374,56,'mouse','snow',{cl:'#B8A4F4',look:.6,headX:scarf('#7ED0A0')})}),
 port:()=>({K:hold(150,362,64,'bear','bino',{cl:'#7EC6F0',adult:1,headX:HT.beanie('#FF8A8A')+scarf('#FF8A8A')})+hold(300,368,48,'mouse','snow',{cl:'#B8A4F4',headX:scarf('#7ED0A0')})})};
D.home31={main:1,ex:()=>({   // 我的存錢小豬：存硬幣、數錢、記帳
 B:dots(8,226,'star',['#FFD8A8','#FFC8D0','#FFE8A0','#D4E4F8'],{a:.8,sx:56,sy:38,r:2.8}),
 E:pst(470,150,44,'house','#8ED2C8',0,{pin:0})+pst(530,160,36,'star','#FFB36A',0,{pin:0})+[[404,364],[414,368],[396,370],[424,364]].map(([a,b])=>at(a,b,1,E(0,0,5,2.6,'#E8A82E')+E(0,-1,5,2.6,'#FFD95A'))).join('')+at(560,364,1,SH(9,2)+T(0,0,1.5,ITEM.jar())),
 K:hold(338,372,58,'bunny','coin',{cl:'#FF9AB8',look:.7})+kid(446,374,52,'puppy',{cl:'#7EC6F0',pose:'sit',happy:1,look:-.7,arms:'clap'})+kid(412,290,54,'cat',{cl:'#8ED27A',pose:'sit',happy:1})+hold(610,356,78,'bear','pig',{cl:'#FFB36A',adult:1,look:-.7})+hold(530,378,56,'mouse','clip',{cl:'#B8A4F4',look:-.6})}),
 port:()=>({B:dots(8,240,'star',['#FFD8A8','#FFC8D0','#FFE8A0','#D4E4F8'],{a:.8,sx:56,sy:38,r:2.8}),K:hold(190,366,50,'bunny','coin',{cl:'#FF9AB8',look:.7})+hold(330,360,48,'mouse','pig',{cl:'#B8A4F4',look:-.6})})};
D.stationery32={main:1,ex:()=>({   // 小小文具店：試筆、挑本子、量長度、店員結帳
 R:[[{b:[575,242,753,308]},'before',kid(648,268,92,'cat',{cl:'#8ED2C8',adult:1,happy:1,headX:HT.cap('#5AB4A0')})]],
 E:SG(mob([[250,30,'plane','#FF9AB8',1.1],[300,16,'mark','#FFD95A'],[400,28,'plane','#7EC6F0',1.1],[455,14,'mark','#8ED27A'],[540,26,'plane','#FFB36A',1.1]]),'')+rug(388,368,140,24,'star','#FFD8E4'),
 K:hold(216,356,58,'puppy','pen',{cl:'#FFCB4D',look:-.7},'#FF8A8A')+hold(322,364,58,'bunny','note',{cl:'#FF9AB8'},'#B8E4FF')+hold(370,358,78,'bear','bag',{cl:'#7EC6F0',adult:1,look:-.5},'#FFB36A')+hold(454,366,56,'mouse','ruler',{cl:'#B8A4F4',look:.5})+hold(540,362,56,'chick','note',{cl:'#8ED27A',look:.8},'#FFE08A')}),
 port:()=>({E:rug(210,366,64,17,'star','#FFD8E4'),K:hold(130,362,50,'bunny','note',{cl:'#FF9AB8'},'#B8E4FF')+hold(280,362,50,'puppy','pen',{cl:'#FFCB4D',look:-.7},'#FF8A8A')})};
D.kitchen33={main:1,ex:()=>({   // 廚房小幫手：洗菜、端菜、擺碗筷（爐子前面只有大人）
 G:tiles(296,{p:.42,a:.42,w:66,seed:33,cols:['#FFE0C0','#D4EEFA','#FFF0C0','#D8F2DC'],line:'#FFFFFF',la:.75}),
 E:SG(garl(250,8,572,8,10,['veg','spoon'],['#FF8A6A','#8EB8E8','#8ED27A','#FFB36A'],27),''),
 K:kid(155,290,54,'mouse',{cl:'#8ED27A',happy:1,look:-.6,headX:HT.chef()})+hold(500,340,82,'bear','plate',{cl:'#FFFFFF',adult:1,pants:'#7A8AB8',look:-.6,headX:HT.chef()})+hold(290,364,58,'bunny','tray',{cl:'#FF9AB8',look:-.7,headX:HT.chef()})+hold(394,368,56,'puppy','basket',{cl:'#FFCB4D',look:-.6},['#FF8A6A','#8ED27A','#FFB36A'])+hold(448,376,56,'chick','dough',{cl:'#7EC6F0'})+hold(570,366,56,'cat','carrot',{cl:'#B8A4F4',look:-.6})}),
 port:()=>({G:tiles(300,{p:.42,a:.42,w:66,seed:33,cols:['#FFE0C0','#D4EEFA','#FFF0C0','#D8F2DC'],line:'#FFFFFF',la:.75}),K:hold(330,356,50,'bunny','tray',{cl:'#FF9AB8',look:-.7,headX:HT.chef()})})};
D.party34={main:1,ex:()=>({   // 好朋友的生日會：送禮物、拍手唱歌、端果汁
 E:SG(mob([[250,34,'candy','#FF9AB8',1.1],[306,20,'candy','#7EC6F0',1.1],[470,20,'candy','#FFB36A',1.1],[540,36,'candy','#8ED27A',1.1]]),'')+[[220,372],[300,384],[420,378],[520,386],[480,360],[600,370],[360,390],[560,356]].map(([a,b],i)=>at(a,b,1,i%2?C(0,0,2.4,RB[i%6]):`<path d="M-4 0Q-2 -4 0 0T4 0" fill="none" stroke="${RB[i%6]}" stroke-width="1.8" stroke-linecap="round"/>`)).join(''),
 K:hold(476,358,58,'bunny','gift',{cl:'#FF9AB8',look:-.7,headX:HT.party('#7EC6F0')},'#FFD95A')+kid(522,366,56,'puppy',{cl:'#8ED27A',pose:'clap',happy:1,look:-.7,headX:HT.party('#FF9AB8')})+hold(604,354,78,'bear','tray',{cl:'#B8A4F4',adult:1,look:-.6,headX:HT.party('#FFB36A')})+kid(254,386,54,'chick',{cl:'#7EC6F0',pose:'play',prop:'maracas',happy:1,headX:HT.party('#8ED27A')})+kid(366,388,54,'mouse',{cl:'#FFCB4D',pose:'stretch',happy:1,headX:HT.party('#FF8A8A')})}),
 port:()=>({K:kid(250,372,48,'chick',{cl:'#7EC6F0',pose:'play',prop:'maracas',happy:1,headX:HT.party('#8ED27A')})+hold(350,366,48,'bunny','gift',{cl:'#FF9AB8',look:-.7,headX:HT.party('#7EC6F0')},'#FFD95A')})};
D.market35={main:1,ex:()=>({   // 週末小市集：逛攤位、買杯子、提燈籠
 G:tiles(262,{p:.36,a:.26,w:64,seed:35,cols:['#C8B4F8','#FFC8E4','#B8D4FF','#FFE0B8'],line:'#E4D8FF',la:.35}),
 E:lib('c32flies',190,330,.8),
 K:hold(296,334,58,'bunny','cup',{cl:'#FF9AB8',look:-.6},'#FFD95A')+hold(342,336,80,'bear','bag',{cl:'#7E9AE0',adult:1,look:-.6},'#FF9AB8')+hold(440,360,58,'puppy','icec',{cl:'#FFCB4D'})+hold(518,336,80,'lamb','basket',{cl:'#8ED2C8',adult:1,look:.6})+hold(562,340,58,'mouse','gift',{cl:'#B8A4F4',look:.7},'#8ED2F4')+hold(180,350,58,'chick','rlant',{cl:'#FF8A80'})+kid(640,318,54,'cat',{cl:'#FFB36A',pose:'wave',happy:1,look:.7})}),
 port:()=>({K:hold(160,346,50,'bunny','cup',{cl:'#FF9AB8'},'#FFD95A')+hold(300,350,66,'bear','bag',{cl:'#7E9AE0',adult:1,look:-.6},'#FF9AB8')})};
D.rainforest36={main:1,ex:()=>({   // 熱帶雨林：看鸚鵡、記錄植物、找小動物
 R:[[{f:'rf\\w*gr\\)'},'before',[[120,.7],[300,.6],[420,.75],[600,.62],[690,.8]].map(([x,k])=>at(x,316,k,[-62,-34,0,34,62].map((a,i)=>E(0,-26,8,28,i%2?'#4E9A52':'#62B45E',` transform="rotate(${a} 0 0)"`)).join('')+flw(0,-12,6,'#FF9AB8'))).join('')]],
 E:parrot(166,206,1,'#FF7A6A')+parrot(664,214,1,'#5AB8E8',1)+parrot(640,220,.8,'#FFB03A',1)+vine(236,60,558,60,26,36,{f:['#FFB36A','#FF9AB8','#FFFFFF']})+bfly(420,300,1,'#7EC6F0','#C8E8FF'),
 K:hold(222,372,56,'mouse','map',{cl:'#FFCB4D',headX:HT.safari('#F0C890')})+hold(310,358,80,'bear','bino',{cl:'#8ED2C8',adult:1,look:-.7,headX:HT.safari()})+hold(356,364,58,'bunny','mag',{cl:'#FF9AB8',look:.7,headX:HT.safari('#F0C890')})+hold(500,362,58,'puppy','sketch',{cl:'#B8A4F4',look:.6,headX:HT.safari()})+hold(546,374,56,'chick','cam',{cl:'#FF8A80',look:.8})}),
 port:()=>({E:parrot(210,262,.7,'#FF7A6A'),K:hold(160,364,64,'bear','bino',{cl:'#8ED2C8',adult:1,look:.6,headX:HT.safari()})+hold(310,368,50,'bunny','mag',{cl:'#FF9AB8',look:-.7,headX:HT.safari('#F0C890')})})};
D.meadow37={main:1,ex:()=>({   // 昆蟲小世界：捕蟲網、放大鏡看瓢蟲、畫蝴蝶
 R:[[{f:'md\\w*h1\\)'},'before',ridge(200,60,371,'#B8D8F4',{soft:1,a:.8})],[{f:'md\\w*gr\\)'},'before',trow(246,372,.36,'gdgpg',{a:.9,st:92})]],
 E:beeS(560,262,.9)+beeS(500,250,.7)+dfly(330,262,1)+dfly(196,250,.8,'#FF9AB8')+bfly(390,250,1.1,'#FFB36A','#FFE0A8'),
 K:hold(248,350,58,'puppy','mag',{cl:'#FFCB4D',look:.7,headX:HT.straw()})+hold(340,354,58,'bunny','net',{cl:'#FF9AB8',headX:HT.straw()})+hold(430,350,80,'bear','clip',{cl:'#7EC6F0',adult:1,look:.6,headX:HT.safari()})+hold(480,360,56,'chick','sketch',{cl:'#8ED27A',look:.7})+hold(572,350,58,'mouse','net',{cl:'#B8A4F4',look:-.6})}),
 port:()=>({E:beeS(330,300,.8)+dfly(180,300,.8),K:hold(140,356,50,'bunny','net',{cl:'#FF9AB8',headX:HT.straw()})+hold(310,356,50,'puppy','mag',{cl:'#FFCB4D',look:-.6})})};
D.safety39={main:1,ex:()=>({   // 颱風和地震：躲到桌子下面、整理防災包、檢查手電筒
 G:tiles(280,{p:.42,a:.4,w:66,seed:39,cols:['#D4E4FA','#FFE8C8','#D8F0DC','#E4DAFA'],line:'#FFFFFF',la:.6}),
 E:SG(mob([[430,24,'umb','#7EC6F0',1.1],[620,20,'cloud','#FFFFFF',1.1],[668,34,'umb','#FFB36A',1.1],[716,18,'cloud','#D8ECFA',1.1]]),''),
 K:kid(368,308,48,'mouse',{cl:'#8ED27A',pose:'sit',look:.7})+kid(432,308,48,'bunny',{cl:'#FF9AB8',pose:'sit',look:-.7})+hold(262,352,80,'bear','clip',{cl:'#7EC6F0',adult:1,look:.7})+hold(508,352,58,'puppy','torch',{cl:'#FFCB4D',look:.4})+hold(566,366,56,'chick','bottle',{cl:'#B8A4F4',look:.7})+hold(610,350,78,'lamb','bag',{cl:'#FF8A7A',adult:1,look:-.6},'#FF8A6A')}),
 port:()=>({G:tiles(288,{p:.42,a:.4,w:66,seed:39,cols:['#D4E4FA','#FFE8C8','#D8F0DC','#E4DAFA'],line:'#FFFFFF',la:.6}),K:kid(214,352,40,'bunny',{cl:'#FF9AB8',pose:'sit',look:.6})+kid(318,352,40,'mouse',{cl:'#8ED27A',pose:'sit',look:-.6})+hold(110,374,62,'bear','clip',{cl:'#7EC6F0',adult:1,look:.7})})};
const IST=()=>{try{return /^story/.test(S.screen)}catch(e){return false}};
D.camp40={main:1,ex:()=>({   // 森林露營大會：彈吉他、唱歌、喝熱可可、看星星（離營火遠遠的，旁邊有大人）
 R:[[{f:'cp\\w*gr\\)'},'before',ridge(262,46,401,'#7AAE8E',{soft:1,a:.7})]],
 E:(IST()?'':lib('c32stump',560,372,1))+constel(470,70,1,[[-30,8],[-12,-8],[8,2],[26,-12]],'#FFF6C8')+bed(660,392,.8,60),
 K:kid(278,342,54,'bunny',{cl:'#FF9AB8',pose:'sit',happy:1,look:.8,arms:'clap'})+hold(230,372,56,'mouse','cup',{cl:'#8ED27A',look:.7},'#FFB36A')+(IST()?   // 故事頁的營火在右邊：大家都在左邊，離火遠遠的
  kid(352,346,80,'bear',{cl:'#7E9AE0',adult:1,pose:'play',prop:'guitar',happy:1})+kid(470,374,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,look:-.8,arms:'wave'}):
  kid(516,352,80,'bear',{cl:'#7E9AE0',adult:1,pose:'play',prop:'guitar',happy:1})+kid(562,364,50,'puppy',{cl:'#FFCB4D',pose:'sit',happy:1,look:-.8,arms:'wave'})+hold(610,356,56,'chick','torch',{cl:'#FF8A80',look:.6}))}),
 port:()=>({K:hold(110,366,48,'mouse','cup',{cl:'#8ED27A',look:.7},'#FFB36A')+kid(236,376,64,'bear',{cl:'#7E9AE0',adult:1,pose:'play',prop:'guitar',happy:1})})};
