/* ---- e_scenes32c：第 66～70 章其他場景（每章 3～4 張；直放另外構圖）
 *   sense66 感覺探索角、gate66／gate68 幼兒園門口（早上／放學）、field67 操場、sunny67 曬太陽喝牛奶的小陽台、slide68 食物滑水道（身體裡的繪本樂園：嘴巴→食道→胃→小腸→大腸，沒有真實器官）、
 *   wash68 洗手台、class69 星星班教室、cert70 季完結頒獎（教室佈置）、bathN69 晚上的浴室、morning70 早晨的房間（身高尺）。 ---- */
Object.assign(SCN32_NAME,{sense66:'感覺探索角',gate66:'幼兒園門口（早上）',field67:'操場',sunny67:'小陽台喝牛奶',slide68:'食物滑水道',wash68:'洗手台',gate68:'幼兒園門口（放學）',class69:'星星班教室',bathN69:'晚上的浴室',morning70:'早晨的房間（身高尺）',cert70:'頒獎狀（星星班）'});
// ---- 小東西 ----
const mysteryBox=(x,y,s)=>T(x,y,s,shd(0,2,30,4)+R(-28,-44,56,44,'#FFB8CC',6)+R(-28,-44,56,10,'#FF9AB8',5)+C(0,-22,11,'#7A4A6A')+P('M-11 -22 Q-4 -10 0 -22 Q4 -10 11 -22 Q11 -34 0 -33 Q-11 -34 -11 -22Z','#C8A8E8',' opacity=".9"')+
 [[-20,-36],[20,-36],[-20,-8],[20,-8]].map(([a,b])=>P(star5(a,b,3),'#FFFFFF',' opacity=".85"')).join('')+P('M-8 -50 Q0 -60 8 -50','none',' stroke="#FFE08A" stroke-width="3"')+P('M0 -46 L-10 -54 L-10 -42Z M0 -46 L10 -54 L10 -42Z','#FFE08A'));
const blindfold=(x,y,s)=>T(x,y,s,R(-16,-5,32,9,'#B8A4F4',4.5)+SL('M-16 0 Q-24 4 -26 12 M16 0 Q24 4 26 12','#B8A4F4',2.4)+P(star5(-7,-1,2.4),'#FFFFFF')+P(star5(7,-1,2.4),'#FFFFFF'));
const orangeF=(x,y,s)=>T(x,y,s,C(0,-7,7,'#FFA040')+C(0,-7,7,'none',' stroke="#F28A2A" stroke-width=".8" opacity=".5"')+E(1,-14,2.6,1.4,'#6CC46A')+hi(-2.6,-9.6,2,1.2,.6));
const bellS=(x,y,s)=>T(x,y,s,P('M-6 0 Q-7 -10 0 -12 Q7 -10 6 0Z','#FFD24D')+R(-7,-1,14,3,'#F2B42A',1.4)+C(0,3,1.8,'#E89A2A')+C(0,-13,1.6,'#F2B42A')+hi(-3,-7,1,2.4,.6));
const fabrics=(x,y,s)=>T(x,y,s,[['#FFC8DA',-14],['#BFE6FA',0],['#E6F8D8',14]].map(([c,a],i)=>R(a-6,-10-i*2,12,10,c,3)+SL(`M${a-4} ${-6-i*2} q2 -2 4 0 q2 2 4 0`,dk(c,.12),.8)).join(''));
const textureBoard=(x,y,s)=>T(x,y,s,R(-54,-40,108,60,'#C8925A',5)+R(-50,-36,100,52,'#FFF6E6',3)+
 C(-30,-12,12,'#FFE0EC')+[0,1,2,3,4,5,6,7].map(i=>C(-30+9*Math.cos(i*.8),-12+9*Math.sin(i*.8),2.4,'#FFB8D0')).join('')+
 R(-12,-24,24,24,'#E0F2FF',4)+[0,1,2].map(i=>[0,1,2].map(j=>C(-6+i*6,-18+j*6,1.8,'#9AD0F0')).join('')).join('')+
 C(30,-12,12,'#F2FBE8')+SL('M20 -14 q5 -6 10 0 q5 6 10 0 M20 -8 q5 -6 10 0 q5 6 10 0','#9AD888',1.6));
const kgBuilding=(x,y,s,eve)=>{const wc=eve?'#FFE4D0':'#FFF4E4',rc=eve?'#F08A6A':'#FF9A7A';return T(x,y,s,shd(0,3,190,8)+R(-180,-140,360,140,wc,6)+P('M-196 -138 Q0 -200 196 -138 L184 -126 Q0 -184 -184 -126Z',rc)+
 [-130,-70,70,130].map(a=>R(a-22,-108,44,40,eve?'#FFE89A':'#BFE6FA',8)+SL(`M${a} -108 V-68 M${a-22} -88 H${a+22}`,'#FFFFFF',2.4)+R(a-26,-66,52,6,'#FFFFFF',3)+(eve?'':hi(a-12,-98,5,8,.45,20))).join('')+
 R(-36,-90,72,90,'#FFCB4D',10)+R(-30,-84,60,84,'#FFE08A',8)+SL('M0 -84 V0','#F2B42A',2)+C(-8,-40,2.4,'#C8925A')+C(8,-40,2.4,'#C8925A')+
 C(0,-160,22,'#FFFFFF')+P(star5(0,-160,15),'#FFCB4D')+[[-150,-24,'#FF9AB8'],[-120,-20,'#FFE08A'],[120,-22,'#B8A4F4'],[150,-20,'#8ED27A']].map(([a,b,c])=>C(a,b,10,c)+C(a,b,4,'#FFFFFF',' opacity=".6"')).join('')+
 [[-176,-150],[176,-150]].map(([a,b])=>P(heartP(a,b,8),'#FF8FB0')).join(''))};
const gateArch=(x,y,s)=>T(x,y,s,R(-110,-110,16,110,'#8ED2C8',4)+R(94,-110,16,110,'#8ED2C8',4)+P('M-110 -104 Q0 -170 110 -104 L110 -90 Q0 -150 -110 -90Z','#FFB8CC')+
 [-70,-35,0,35,70].map((a,i)=>C(a,-128+Math.abs(a)*.28,8,['#FFCB4D','#7EC6F0','#FF8A80','#8ED27A','#B8A4F4'][i])+P(star5(a,-128+Math.abs(a)*.28,4),'#FFFFFF')).join('')+
 [-170,-150,-130,130,150,170].map(a=>R(a-3,-60,6,60,'#FFFFFF',2)+P(`M${a-3} -60 L${a} -66 L${a+3} -60Z`,'#FFFFFF')).join('')+R(-176,-44,72,5,'#FFFFFF',2)+R(104,-44,72,5,'#FFFFFF',2)+R(-176,-24,72,5,'#FFFFFF',2)+R(104,-24,72,5,'#FFFFFF',2));
const cone=(x,y,s,c='#FF9A6A')=>T(x,y,s,shd(0,1,9,2)+R(-9,-3,18,3,dk(c,.1),1)+P('M-6 -3 L0 -22 L6 -3Z',c)+R(-4.4,-12,8.8,3,'#FFFFFF',1));
const trackLines=(W,y,s)=>{let d='';for(let i=0;i<3;i++)d+=SL(`M-400 ${n(y+i*26*s)} Q${n(W/2)} ${n(y+i*26*s-30*s)} ${n(W+400)} ${n(y+i*26*s)}`,'#FFFFFF',3*s,' opacity=".85"');return d};
const milkCup=(x,y,s)=>T(x,y,s,P('M-5 0 L-6 -13 H6 L5 0Z','#FFFFFF')+R(-6.2,-13,12.4,3,'#BFE6FA',1)+hi(-3,-9,1,3,.6));
const milkJug=(x,y,s)=>T(x,y,s,P('M-10 0 Q-12 -20 -8 -28 L-6 -34 H6 L8 -28 Q12 -20 10 0Z','#FFFFFF')+SL('M10 -24 Q18 -20 10 -10','#E8ECF4',3)+R(-7,-36,14,4,'#7EC6F0',2)+P('M-8 -18 Q0 -22 8 -18 V-8 Q0 -4 -8 -8Z','#BFE6FA')+P(heartP(0,-14,3),'#FFFFFF')+hi(-6,-24,1.4,6,.5));
const sunbed=(x,y,s,c)=>T(x,y,s,shd(0,2,36,4)+R(-34,-18,68,8,c,4)+R(-30,-10,4,10,dk(c,.2),1)+R(26,-10,4,10,dk(c,.2),1)+R(-34,-34,12,18,lt(c,.2),4));
const towelHooks=(x,y,s,k=5)=>T(x,y,s,R(-k*16,-2,k*32,6,'#C8925A',3)+Array.from({length:k},(_,i)=>{const a=-k*16+16+i*32,c=['#FF9AB8','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4'][i%5];return SL(`M${a} 2 v6`,'#A87444',1.6)+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:${(4+i*.6).toFixed(1)}s">${R(a-10,8,20,26,c,3)+R(a-10,26,20,3,'#FFFFFF',1)+P(star5(a,16,3),'#FFFFFF',' opacity=".8"')}</g>`}).join(''));
const washSteps=(x,y,s)=>T(x,y,s,R(-62,-30,124,52,'#FFFFFF',6)+R(-62,-30,124,8,'#BFE6FA',6)+[0,1,2,3].map(i=>{const a=-44+i*29;return C(a,-2,11,['#E0F2FF','#FFE6EE','#FFF2D0','#E6F8E0'][i])+
 [()=>E(a-3,0,4,5,'#FFD8C4')+E(a+3,0,4,5,'#FFD8C4')+SL(`M${a} -10 v4`,'#7EC6F0',1.6),()=>C(a-4,-4,3,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"')+C(a+3,0,4,'#FFFFFF',' stroke="#9AD8F2" stroke-width=".8"')+E(a,4,6,3,'#FFD8C4'),
  ()=>E(a-2,0,5,6,'#FFD8C4')+[0,1,2].map(k=>SL(`M${a-6+k*3} ${-8+k} l2 3`,'#7EC6F0',1.2)).join(''),()=>R(a-6,-6,12,10,'#FFB8CC',2)+E(a,4,5,3,'#FFD8C4')][i]()}).join('')+[-29.5,-.5,28.5].map(a=>P(`M${a-2} -3 l4 3 l-4 3z`,'#C8B8E0')).join(''));
const troughSink=(x,y,s)=>T(x,y,s,shd(0,4,150,7)+R(-146,-34,292,34,'#DDF2FA',8)+R(-150,-40,300,10,'#FFFFFF',5)+R(-140,-30,280,8,'#BFE6FA',4,' opacity=".9"')+
 [-100,-34,34,100].map((a,i)=>R(a-3,-66,6,26,'#C8CCDC',2)+R(a-3,-66,16,5,'#C8CCDC',2)+`<g class="a32xdrip" style="animation-delay:-${i*.7}s">${E(a+11,-56,1.2,1.8,'#9AD8F6')}</g>`+R(a-26,-54,8,14,['#FF9AB8','#7EC6F0','#8ED27A','#FFCB4D'][i],3)+R(a-25,-58,6,4,'#FFFFFF',1)).join('')+
 [-120,-60,0,60,120].map((a,i)=>`<g class="a32xbub" style="animation-delay:-${i*1.1}s">${C(a,-44,3+i%3,'#FFFFFF',' opacity=".85" stroke="#B8E0F2" stroke-width=".8"')}</g>`).join(''));
const toothChart=(x,y,s,gaps=[2,6])=>T(x,y,s,R(-70,-46,140,74,'#FFFFFF',8)+R(-70,-46,140,12,'#FFD2E2',8)+P('M-56 -18 Q0 -34 56 -18 Q56 -4 0 -8 Q-56 -4 -56 -18Z','#FFB8C8')+
 Array.from({length:8},(_,i)=>{const a=-49+i*14,b=-20-Math.sin(i/7*Math.PI)*6;return gaps.includes(i)?C(a,b+3,2.6,'#FFFFFF',' opacity=".5" stroke="#FFC8D4" stroke-dasharray="1.6 1.4"'):R(a-5.6,b-2,11.2,12,'#FFFFFF',4)+hi(a-2,b+2,1.2,2.6,.7)}).join('')+
 [0,1,2,3,4].map(i=>P(star5(-40+i*20,14,5),i<3?'#FFCB4D':'#EDE6F4')).join(''));
const tableRound=(x,y,s,c='#FFE0A8')=>T(x,y,s,shd(0,2,44,6)+R(-3,-26,6,26,'#C8925A')+E(0,-28,44,10,dk(c,.1))+E(0,-31,44,10,c));
const certTable=(x,y,s)=>T(x,y,s,shd(0,2,60,6)+R(-56,-40,112,8,'#FFFFFF',3)+P('M-56 -32 H56 V-6 Q0 6 -56 -6Z','#FFD2E2')+SL('M-56 -20 Q0 -6 56 -20','#FFFFFF',1.4,' stroke-dasharray="3 3"')+
 [-30,0,30].map((a,i)=>`<g transform="rotate(${(i-1)*6} ${a} -46)">${R(a-12,-56,24,16,'#FFF6E0',2)+R(a-10,-54,20,12,'none',1.4,' stroke="#F2C860" stroke-width="1"')+C(a+7,-44,3.4,'#FF8FB0')+P(`M${a+5} -42 l-2 6 l2 -1.4 l2 1.4z`,'#FF8FB0')}</g>`).join('')+P(star5(44,-48,7),'#FFCB4D'));
const bigBanner=(x,y,s)=>T(x,y,s,SL('M-150 -6 Q0 16 150 -6','#C8B8E0',1.6)+P('M-140 -4 Q0 16 140 -4 L130 26 Q0 42 -130 26Z','#FFF6E0')+[-100,-60,-20,20,60,100].map((a,i)=>P(star5(a,14+(a*a)/10000*-6,7),['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'][i])).join(''));
// 食物滑水道：嘴巴大門（笑臉拱門）→ 長長的滑水道（食道）→ 圓圓的泡泡池（胃，會攪一攪）→ 彎彎曲曲的河道（小腸，亮晶晶的營養球）→ 粗粗的隧道（大腸）→ 星星出口門
const riceRider=(x,y,s,dl=0)=>`<g class="rd4bob" style="animation-duration:2.4s;animation-delay:-${dl}s">${T(x,y,s,E(0,2,14,5,'#FF9AB8')+E(0,1,10,3,'#FFC8DA')+E(0,-8,8,9,'#FFFFFF')+E(0,-8,8,9,'none',' stroke="#EDE6F4" stroke-width="1"')+C(-3,-10,1.2,'#3A2A4A')+C(3,-10,1.2,'#3A2A4A')+cheek(-5,-7,1.6,.6)+cheek(5,-7,1.6,.6)+smile(0,-6,1.8,1.2,'#8A4A5A',.9)+SL('M-8 -6 l-5 -4 M8 -6 l5 -4','#FFFFFF',2))}</g>`;
const stationNo=(x,y,s,k,c)=>T(x,y,s,C(0,0,13,'#FFFFFF')+C(0,0,10.6,c)+`<text x="0" y="5" text-anchor="middle" font-size="15" font-weight="bold" fill="#FFFFFF" font-family="sans-serif">${k}</text>`);
Object.assign(SCN32x,{
 /* 66 感覺探索角：猜猜箱、眼罩、橘子和小鈴鐺、軟軟的布、摸一摸板、香香的花；小朋友圍著桌子 */
 sense66:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#FFF0A0',b:'#FFDE78',pat:'flower',w1:'#FF9E8A',rail:'#FFFFFF',wd:1})+planks(W,H,fy,s,'#F4C584','#DEA462',6612);
  const wx=X(.14,.2),wy=fy-64*s,ww=Pp?100:126,wh=Pp?118:110;
  d+=winView32(wx,wy,s,ww,wh,{seed:11})+curtains(wx,wy,s,ww,wh,'#C8E8B8')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx+(Pp?200:320)*s,H],[wx+(Pp?40:30)*s,H]],.07)+dustSpk(wx,wy-30*s,240*s,H-wy,s,6613,8)+sparrow(wx+ww*.3*s,wy+2*s,s*1.1,.4);
  d+=bunting(-400,H*.05,W*.34,H*.04,24*s,s,['#FFCB4D','#FF9AB8','#8ED27A','#7EC6F0'])+bunting(W*.66,H*.04,W+400,H*.05,24*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#8ED27A']);
  d+=textureBoard(X(.4,.56),fy-104*s,s*(Pp?.75:.95))+sensePoster(X(.66,.5),fy-150*s,s*(Pp?.6:.8))+wallClock(X(.84,.88),fy-150*s,s,10,0)+cubbies(X(.84,.8),fy+8*s,s*(Pp?.7:.9),5,6614)+plantPot(X(.27,.06),fy-24*s,s*1.4,'#FF9A6A');
  d+=stripRug32(X(.5,.5),fy+(Pp?110:70)*s,s,(Pp?250:340),(Pp?70:60))+tableRound(X(.52,.5),fy+(Pp?120:86)*s,s*(Pp?1:1.25),'#7ED0F2')+mysteryBox(X(.52,.5),fy+(Pp?88:46)*s,s*(Pp?.8:.95))+blindfold(X(.4,.32),fy+(Pp?80:48)*s,s)+orangeF(X(.62,.68),fy+(Pp?84:52)*s,s*1.2)+bellS(X(.66,.74),fy+(Pp?84:50)*s,s*1.2)+fabrics(X(.36,.28),fy+(Pp?90:58)*s,s)+T(X(.69,.62),fy+(Pp?78:46)*s,s,bouquet(0,0,1.3));
  d+=fishBowl(X(.84,.8),fy-50*s,s);const K=Pp?1:1.05;
  d+=KM(X(.14,.16),fy+(Pp?250:150)*s,s*K,'lamb',{pose:'clap',cl:kidsC[5]})+KM(X(.3,.36),fy+(Pp?280:170)*s,s*K,'cat',{pose:'wave',cl:kidsC[2]})+KM(X(.72,.66),fy+(Pp?290:172)*s,s*K,'bear',{pose:'stand',cl:kidsC[3]});
  d+=T(X(.02,.04),H+8*s,s*1.2,shd(0,2,26,4)+P('M-24 0 Q-26 -18 -18 -22 H18 Q26 -18 24 0Z','#E8C090')+C(-10,-26,7,'#FFA040')+C(4,-28,7,'#FFA040')+C(14,-24,6,'#FFCB4D')+E(-8,-33,2.4,1.2,'#6CC46A'));
  return d},
 /* 66／68 幼兒園門口：圓頂小房子、彩色拱門、秋天的樹；早上（藍天）／放學（橘粉色天空、有大人來接） */
 gate66:(W,H)=>SCN32x.kgate(W,H,0),gate68:(W,H)=>SCN32x.kgate(W,H,1),
 kgate:(W,H,eve)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.5:.6);let d=eve?skyBG(W,H,'#FFB08A','#FFD8B4','#FFF0DA'):skyBG(W,H,'#5DB6F0','#A6DAF8','#E2F4FF');
  d+=(eve?C(X(.82,.8),H*(Pp?.12:.16),40*s,'#FFDCA0',' opacity=".8"')+C(X(.82,.8),H*(Pp?.12:.16),24*s,'#FFC870'):sunAt(X(.86,.84),H*(Pp?.06:.1),s))+clouds(W,H,s,eve?681:661,5,.04,.2)+birds(X(.24,.3),H*.12,s,eve?'#B87A7A':'#7A8AB8');
  d+=hills(W,gy-46*s,s,eve?'#E8B09A':'#98D284',34,eve?682:662)+treeRow(W,gy-20*s,s*.8,eve?683:663,eve?'#F2A060':'#E8C060');
  d+=kgBuilding(X(.5,.5),gy-4*s,s*(Pp?.62:.82),eve)+groundB(W,H,gy,eve?'#F0D0AA':'#F0D6A8','#E0B888');
  d+=P(`M${n(X(.5,.5)-40*s)} ${n(gy)} L${n(X(.5,.5)+40*s)} ${n(gy)} L${n(X(.5,.5)+(Pp?130:220)*s)} ${n(H+10)} L${n(X(.5,.5)-(Pp?130:220)*s)} ${n(H+10)}Z`,eve?'#FFDDB8':'#FFE6BC',' opacity=".95"')+hopC32(X(.54,.5),gy+(Pp?236:150)*s,s*(Pp?1:1.05));
  d+=gateArch(X(.5,.5),gy+40*s,s*(Pp?.7:1))+autumnTree(X(.1,.08),gy+30*s,s*(Pp?.8:1.05))+autumnTree(X(.9,.92),gy+20*s,s*(Pp?.7:.95),'#FF9A6A','#F28A4A')+leaves(X(.1,.08),gy-90*s,s,6,684,['#FFB84A','#FF8A4A','#FFD27A']);
  d+=flowersRow(W,H,gy+20*s,s,eve?685:665,8)+bench(X(.2,.22),gy+(Pp?150:84)*s,s*(Pp?.9:1.1))+butterfly(X(.3,.2),gy+20*s,s,'#FFB8D4',1);
  const K=Pp?1:1.05;
  if(eve){d+=KM(X(.24,.2),gy+(Pp?270:170)*s,s*K*1.15,'human',{pose:'wave',adult:true,cl:'#9AB8E8',hairS:'bob'})+KM(X(.34,.38),gy+(Pp?280:176)*s,s*K,'bunny',{pose:'wave',cl:kidsC[1],skirt:'#FF9AB8',walk:1,du:22})+KM(X(.68,.7),gy+(Pp?286:178)*s,s*K,'puppy',{pose:'stand',cl:kidsC[0]})}
  else d+=KM(X(.28,.26),gy+(Pp?270:172)*s,s*K,'piglet',{pose:'wave',cl:kidsC[3],skirt:'#FFCB4D'})+KM(X(.4,.4),gy+(Pp?280:178)*s,s*K,'mouse',{pose:'stand',cl:kidsC[4],walk:1,du:24})+KM(X(.7,.72),gy+(Pp?286:176)*s,s*K,'chick',{pose:'wave',cl:kidsC[0]});
  return d},
 /* 67 操場：跑道線、溜滑梯、盪鞦韆、沙坑、角錐；小朋友跑跑跳跳 */
 field67:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.46:.54);let d=skyBG(W,H,'#5DB6F0','#A8DCF8','#E4F6FF');
  d+=sunAt(X(.12,.16),H*(Pp?.06:.1),s)+clouds(W,H,s,671,6,.04,.22)+birds(X(.7,.6),H*.12,s,'#7A8AB8');
  d+=hills(W,gy-34*s,s,'#96D282',32,672)+treeRow(W,gy-10*s,s*.85,673,'#5DBE5A');
  d+=groundB(W,H,gy,'#86D46A','#62BE52')+P(`M-400 ${n(gy+40*s)} Q${n(W/2)} ${n(gy+10*s)} ${n(W+400)} ${n(gy+40*s)} V${n(H+10)} H-400Z`,'#F49C6E')+trackLines(W,gy+56*s,s);
  d+=slide(X(.16,.2),gy+30*s,s*(Pp?.7:.9))+swingSet(X(.82,.78),gy+34*s,s*(Pp?.7:.9))+sandbox(X(.62,.3),gy+(Pp?200:44)*s,s*(Pp?.8:.9));
  d+=cone(X(.3,.44),gy+(Pp?150:110)*s,s*1.2)+cone(X(.46,.62),gy+(Pp?160:118)*s,s*1.2,'#FFCB4D')+cone(X(.62,.8),gy+(Pp?150:110)*s,s*1.2)+ballS(X(.5,.5),gy+(Pp?220:150)*s,s*1.3,'#FF8A80','#FFFFFF',2);
  d+=butterfly(X(.4,.4),gy-10*s,s,'#FFCB4D',0)+butterfly(X(.7,.6),gy+10*s,s,'#B8A4F4',2);const K=Pp?1:1.05;
  d+=KM(X(.24,.18),gy+(Pp?290:182)*s,s*K,'puppy',{pose:'wave',cl:kidsC[0],walk:1,du:12})+KM(X(.4,.4),gy+(Pp?300:190)*s,s*K,'cat',{pose:'stretch',cl:kidsC[2]})+KM(X(.66,.66),gy+(Pp?296:186)*s,s*K,'bunny',{pose:'clap',cl:kidsC[1],skirt:'#FF9AB8',walk:1,du:16});
  d+=bushC32(X(.02,.04),H+6*s,s);
  return d},
 /* 67 小陽台：曬曬太陽、喝牛奶；小圓桌、牛奶壺和杯子、盆花、躺椅 */
 sunny67:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.48:.56);let d=skyBG(W,H,'#6CC0F4','#B2E2FA','#FFF2DC');
  d+=sunAt(X(.84,.8),H*(Pp?.06:.12),s*1.3)+clouds(W,H,s,6711,5,.04,.2)+birds(X(.3,.3),H*.14,s,'#7A8AB8');
  d+=hills(W,gy-40*s,s,'#A0D88C',30,6712)+treeRow(W,gy-18*s,s*.8,6713,'#62C25E')+T(X(.5,.5),gy-18*s,s,R(-400,-10,800,10,'#FFFFFF',0,' opacity=".0"'));
  d+=groundB(W,H,gy,'#F2CC98','#E0B07A')+(()=>{let g='';for(let x=-400;x<W+400;x+=40*s)g+=SL(`M${n(x)} ${n(gy)} L${n(x+(x-W/2)*.5)} ${n(H+10)}`,'#E0C49A',1.2*s,' opacity=".6"');return g})();
  d+=fenceWood(W,gy+4*s,s)+beam([[X(.84,.8)-30*s,H*.1],[X(.84,.8)+30*s,H*.1],[X(.4,.4),H],[X(.1,.1),H]],.07,'#FFF6C8');
  d+=T(X(.16,.12),gy+30*s,s*(Pp?.9:1.1),pot(0,0,2.6,'#FF9A6A'))+bush(X(.06,.06),gy+20*s,s*1.2,'#7CC46A')+T(X(.92,.9),gy+30*s,s*(Pp?.9:1.1),pot(0,0,2.6,'#7EC6F0'))+flowersRow(W,H,gy+14*s,s,6714,7);
  d+=bigTree(X(.04,.02),gy+60*s,s*(Pp?.9:1.15),'#7CC872')+sparrow(X(.3,.3),gy-34*s,s*1.2,.4)+sparrow(X(.62,.7),gy-34*s,s*1.1,1.6)+flowerBox(X(.38,.4),gy-36*s,s)+flowerBox(X(.7,.66),gy-36*s,s);
  d+=sunbed(X(.86,.18),gy+(Pp?140:96)*s,s*(Pp?.9:1.3),'#FFB8CC')+picnicMat(X(.22,.3),gy+(Pp?180:128)*s,s*(Pp?.8:1.2),'#BFE6FA','#FFFFFF')+milkCup(X(.18,.26),gy+(Pp?172:118)*s,s*1.2)+T(X(.27,.34),gy+(Pp?172:118)*s,s*1.2,E(0,-2,8,3,'#F2D2A0')+C(-3,-3,2,'#C8925A')+C(3,-2,2,'#C8925A'))+
   sunUmbrella(X(.52,.5),gy+(Pp?130:104)*s,s*(Pp?1:1.25))+tableRound(X(.52,.5),gy+(Pp?130:104)*s,s*(Pp?1:1.3),'#FFFFFF')+milkJug(X(.48,.46),gy+(Pp?92:62)*s,s*1.2)+[0,1,2].map(i=>milkCup(X(.54,.54)+i*16*s,gy+(Pp?94:64)*s,s*1.2)).join('')+T(X(.62,.6),gy+(Pp?190:140)*s,s*1.3,'<g class="rd4sw">'+P('M-8 0 L-10 -14 H10 L8 0Z','#7EC6F0')+SL('M10 -12 Q20 -14 22 -6','#7EC6F0',2.4)+'</g>');
  d+=butterfly(X(.24,.3),gy-20*s,s,'#FFB8D4',1)+butterfly(X(.7,.7),gy-6*s,s,'#FFCB4D',3);const K=Pp?1:1.05;
  d+=KM(X(.36,.22),gy+(Pp?260:172)*s,s*K,'chick',{pose:'hold',cl:kidsC[3],item:milkCup(0,0,1.2)})+KM(X(.66,.74),gy+(Pp?270:176)*s,s*K,'bear',{pose:'hold',cl:kidsC[0],item:milkCup(0,0,1.2)})+(Pp?'':KM(X(.14),gy+178*s,s*K,'lamb',{pose:'wave',cl:kidsC[1]}));
  return d},
 /* 68 食物滑水道：身體裡的繪本樂園（圓圓、亮亮的；沒有真實器官、沒有血） */
 slide68:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const g1=uid('sl');let d=`<defs>${lg(g1,[[0,'#FFD2E2'],[.35,'#FFE6C4'],[.68,'#D8F4DC'],[1,'#DCD4FF']],1,1)}</defs>`+R(-400,-10,W+800,H+20,`url(#${g1})`);
  const r=rng(681);for(let i=0;i<26;i++){const x=-300+r()*(W+600),y=r()*H;d+=`<g class="rd4bob" style="animation-duration:${(4+r()*3).toFixed(1)}s;animation-delay:-${(r()*4).toFixed(1)}s">${C(x,y,(6+r()*18)*s,['#FFFFFF','#FFB8D0','#FFD69A','#C8B8FF','#A8E8BC','#9AD8F6'][i%6],' opacity=".5"')}</g>`}
  const tube=(dd,w,c1,c2)=>SL(dd,c2,w+6*s)+SL(dd,c1,w)+SL(dd,'#FFFFFF',w*.18,' opacity=".55" stroke-dasharray="2 14"');
  // 位置（橫放：左上→右下；直放：上→下來回）
  const P1=Pp?[X(0,.24),H*.13]:[X(.1),H*.24],P2=Pp?[X(0,.7),H*.33]:[X(.38),H*.42],P3=Pp?[X(0,.3),H*.55]:[X(.66),H*.36],P4=Pp?[X(0,.68),H*.73]:[X(.56),H*.74],P5=Pp?[X(0,.3),H*.9]:[X(.9),H*.8];
  [[P1,'#FF7FA0',90],[[(P1[0]+P2[0])/2,(P1[1]+P2[1])/2+30*s],'#FFA552',80],[P2,'#FFD84D',100],[[P3[0],P3[1]+70*s],'#7ED67A',110],[P4,'#A98CF2',100],[P5,'#FFB84A',80]].forEach(([p,c,r0])=>{const gz=uid('zn');d+=`<defs>${rg(gz,[[0,c,.45],[1,c,0]])}</defs>`+C(p[0],p[1],r0*s*(Pp?1:1.3),`url(#${gz})`)});
  // 1 嘴巴大門（笑臉拱門、白白的牙齒、粉紅舌頭滑梯起點）
  d+=T(P1[0],P1[1],s*(Pp?.9:1.2),P('M-60 30 Q-60 -40 0 -40 Q60 -40 60 30Z','#FF7FA0')+P('M-46 30 Q-46 -26 0 -26 Q46 -26 46 30Z','#C85A7A')+[-30,-15,0,15,30].map(a=>R(a-6,-26+Math.abs(a)*.12,12,12,'#FFFFFF',4)).join('')+P('M-30 30 Q0 4 30 30Z','#FF8FA8')+C(-40,-46,6,'#FFE08A')+C(40,-46,6,'#FFE08A'));
  // 2 食道：長長的滑水道
  d+=tube(`M${n(P1[0]+20*s)} ${n(P1[1]+30*s)} Q${n((P1[0]+P2[0])/2)} ${n(P1[1]+80*s)} ${n(P2[0]-30*s)} ${n(P2[1])}`,32*s,'#FFC27A','#FF9A3C');
  // 3 胃：圓圓的泡泡池（會轉的漩渦）
  d+=T(P2[0],P2[1],s*(Pp?.95:1.25),E(0,10,64,40,'#FFC93C')+E(0,6,56,32,'#FFE680')+E(0,4,48,26,'#7ED6F0')+`<g class="a31xspin" style="animation-duration:16s">${SL('M-30 4 Q-20 -14 0 -10 Q20 -6 18 8 Q14 18 0 14','#FFFFFF',3,' opacity=".8"')}</g>`+[[-30,-10],[24,-16],[34,12]].map(([a,b],i)=>`<g class="a32xbub" style="animation-delay:-${i*1.4}s">${C(a,b,5,'#FFFFFF',' opacity=".9" stroke="#9AD8F2" stroke-width="1"')}</g>`).join(''));
  // 4 小腸：彎彎曲曲的河道（亮晶晶的營養球）
  const sx=P3[0],sy=P3[1];let zz=`M${n(P2[0]+50*s)} ${n(P2[1]+8*s)} Q${n(sx-40*s)} ${n(sy-40*s)} ${n(sx)} ${n(sy)}`;for(let i=0;i<4;i++)zz+=` q${n((i%2?-1:1)*60*s)} ${n(18*s)} 0 ${n(36*s)}`;
  d+=tube(zz,26*s,'#A6EBAF','#5CC57A')+[0,1,2,3,4,5].map(i=>`<g class="rd4tw" style="animation-delay:-${i*.5}s">${C(sx+(i%2?-30:30)*s,sy+18*s+i*24*s,4*s,['#FFCB4D','#FF8A80','#8ED27A'][i%3])}</g>`).join('');
  // 5 大腸：粗粗的彩色隧道，通到星星出口門
  d+=tube(`M${n(sx)} ${n(sy+144*s)} Q${n(P4[0]-40*s)} ${n(P4[1]+10*s)} ${n(P4[0]+40*s)} ${n(P4[1])} Q${n(P5[0]-60*s)} ${n(P4[1]-20*s)} ${n(P5[0]-30*s)} ${n(P5[1]-10*s)}`,40*s,'#C8B4FF','#9A7CF0');
  d+=T(P5[0],P5[1],s*(Pp?.8:1),P('M-40 0 Q-40 -76 0 -76 Q40 -76 40 0',`none`,' stroke="#FF7E7E" stroke-width="5"')+P('M-34 0 Q-34 -70 0 -70 Q34 -70 34 0','none',' stroke="#FFD84D" stroke-width="5"')+P('M-28 0 Q-28 -64 0 -64 Q28 -64 28 0','none',' stroke="#5EC2F2" stroke-width="5"')+R(-26,-56,52,56,'#FFB84A',8)+R(-21,-51,42,51,'#FFD98A',6)+P(star5(0,-28,10),'#FFFFFF')+C(14,-24,2.4,'#FFE08A')+R(-30,-60,60,8,'#6CB86A',4));
  // 站牌（1～5）
  [[P1,'#FF6F96'],[P2,'#FF9A3C'],[P3,'#F2B400'],[[sx+70*s,sy+90*s],'#3FB565'],[P4,'#8A6AE8']].forEach(([p,c],i)=>d+=stationNo(p[0]+(i===0?60:i===1?60:i===2?50:0)*s,p[1]-(i===0?40:i===1?40:i===2?10:30)*s,s,i+1,c));
  // 坐在小泳圈上的飯粒（就是「變小的一口飯」）
  d+=riceRider((P1[0]+P2[0])/2,P1[1]+66*s,s*1.5,0)+riceRider(P2[0]+10*s,P2[1]-4*s,s*1.4,1.2)+riceRider(sx+20*s,sy+60*s,s*1.2,.6)+riceRider(P4[0],P4[1]+6*s,s*1.4,1.8)+[[.3,.08],[.78,.12],[.18,.6],[.86,.5],[.42,.9]].map(([a,b],i)=>`<g class="rd4bob" style="animation-delay:-${i}s">${P(heartP(X(a,a),H*b,9*s),['#FFB8D0','#FFE08A','#C8E8FF','#D8F2C8','#E8D8FF'][i])}</g>`).join('');
  return d},
 /* 68 洗手台：長長的洗手槽、肥皂、洗手步驟圖（只有圖）、毛巾掛勾；小朋友在洗手台後面洗手（看得到臉） */
 wash68:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.58);let d=tileC32(W,H,fy,s,{a:'#C2F0D6',b:'#A2E2C0',band:['#5EC2F2','#FFD84D','#FF8FB0','#A98CF2','#FFA552','#7ED67A'],seed:68,line:'#82C6A2'})+floorC32(W,H,fy,s,{a:'#F4EEFA',b:'#E4DAF0',every:4});
  d+=washSteps(X(.5,.5),fy-124*s,s*(Pp?.7:1.25))+towelHooks(X(.17,.5),fy-200*s,s*(Pp?.7:1.2),5)+smallWindow(X(.86,.84),fy-150*s,s*(Pp?.8:1.3))+soapWall(X(.72,.2),fy-110*s,s*1.2)+mirrorStrip(X(.3,.3),X(.7,.7),fy-60*s,s);
  d+=beam([[X(.86,.84)-28*s,fy-174*s],[X(.86,.84)+28*s,fy-174*s],[X(.7,.7),H],[X(.5,.5),H]],.06)+plantPot(X(.06,.08),fy-24*s,s*1.3,'#FF9AB8');
  const K=Pp?1:1.05,ty=fy+(Pp?120:96)*s;
  d+=KM(X(.32,.26),ty+6*s,s*K,'bunny',{pose:'hold',cl:kidsC[1],skirt:'#FF9AB8'})+KM(X(.5,.5),ty+6*s,s*K,'bear',{pose:'hold',cl:kidsC[0]})+(Pp?'':KM(X(.68),ty+6*s,s*K,'piglet',{pose:'hold',cl:kidsC[3],skirt:'#FFCB4D'}));
  d+=troughSink(X(.5,.5),ty+40*s,s*(Pp?.6:1))+stoolS(X(.16,.14),fy+(Pp?220:150)*s,s*1.3)+T(X(.84,.8),fy+(Pp?220:150)*s,s*1.2,basket(0,0,1));
  return d},
 /* 69 星星班教室：小圓桌、牙齒換牙表（星星貼紙）、黑板上畫笑臉牙齒（沒有字）、置物格；小朋友開心笑 */
 class69:(W,H)=>SCN32x.classRoom(W,H,0),cert70:(W,H)=>SCN32x.classRoom(W,H,1),
 classRoom:(W,H,fest)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#FFE0BE',b:'#FFD0A2',pat:'tri',w1:'#8E9CF0',rail:'#FFF2C0',wd:1})+planks(W,H,fy,s,'#F4C584','#DEA462',6912);
  const wx=X(.86,.84),wy=fy-64*s,ww=Pp?100:126,wh=Pp?118:110;
  d+=winView32(wx,wy,s,ww,wh,{seed:13})+curtains(wx,wy,s,ww,wh,'#FFD2E2')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx-(Pp?40:30)*s,H],[wx-(Pp?240:320)*s,H]],.07)+dustSpk(wx-230*s,wy-40*s,220*s,H-wy,s,6913,8);
  d+=fest?ceilRibbons(W,s,0,12,6914)+bigBanner(X(.5,.5),H*.16,s*(Pp?.7:1))+balloons(X(.08,.1),fy-60*s,s*1.3,['#FF8A80','#FFCB4D','#7EC6F0'])+balloons(X(.7,.9),fy-80*s,s*1.2,['#B8A4F4','#FF9AB8','#8ED27A'],1):flagsTop(W,H,s);
  d+=chalkboard(X(.4,.56),fy-60*s,s*(Pp?.7:1),180,96)+T(X(.4,.56),fy-60*s,s*(Pp?.7:1),C(-40,-50,16,'none',' stroke="#FFFFFF" stroke-width="2"')+P('M-48 -46 Q-40 -38 -32 -46','none',' stroke="#FFFFFF" stroke-width="2"')+R(-44,-44,8,6,'#FFFFFF',2,' opacity=".9"')+C(-46,-54,1.6,'#FFFFFF')+C(-34,-54,1.6,'#FFFFFF')+P(star5(30,-60,10),'none',' stroke="#FFE08A" stroke-width="2"')+R(4,-36,12,14,'none',3,' stroke="#FFFFFF" stroke-width="2"')+R(22,-36,12,14,'none',3,' stroke="#FFFFFF" stroke-width="2"')+R(40,-36,12,14,'none',3,' stroke="#FFFFFF" stroke-width="2" stroke-dasharray="2 2"'));
  d+=toothChart(X(.14,.18),fy-(Pp?120:104)*s,s*(Pp?.52:.9))+cubbies(X(.16,.84),fy+8*s,s*(Pp?.7:.9),5,6915)+wallClock(X(.66,.56),fy-(Pp?190:150)*s,s,9,30)+plantPot(X(.7,.12),fy-24*s,s*1.3,'#7EC6F0');
  d+=fest?rugC32(X(.5,.5),fy+(Pp?150:104)*s,s*(Pp?.9:1),170,30)+certTable(X(.5,.5),fy+(Pp?150:96)*s,s*(Pp?.9:1.1))+podium(X(.62,.72),fy+(Pp?110:60)*s,s*.9):rugC32(X(.5,.5),fy+(Pp?140:100)*s,s*(Pp?.9:1),170,30)+tableRound(X(.5,.5),fy+(Pp?130:92)*s,s*(Pp?1:1.2),'#FFD25A')+T(X(.5,.5),fy+(Pp?100:58)*s,s,R(-20,-6,14,10,'#FFFFFF',1)+R(2,-8,16,11,'#FFF6D8',1)+R(-6,-12,4,10,'#FF8A80',1,' transform="rotate(70 -4 -7)"')+P(star5(22,-6,3),'#FF9AB8'));
  const K=Pp?1:1.05;
  d+=KM(X(.2,.16),fy+(Pp?270:160)*s,s*K,'bunny',{pose:fest?'clap':'wave',cl:kidsC[1],skirt:'#FF9AB8',happy:1})+KM(X(.34,.38),fy+(Pp?290:172)*s,s*K,'mouse',{pose:fest?'clap':'stand',cl:kidsC[4],happy:1})+KM(X(.66,.7),fy+(Pp?290:174)*s,s*K,'cat',{pose:fest?'clap':'wave',cl:kidsC[2],happy:1});
  if(fest)d+=confetti(W,H,s,22,6916);
  d+=T(X(.02,.04),H+8*s,s*1.2,shd(0,2,26,4)+R(-24,-26,48,26,'#B8A4F4',5)+R(-24,-30,48,8,'#9A88E0',4)+T(-8,-26,.4,C(0,-14,14,'#FFFFFF')+C(-10,-28,6,'#FFFFFF')+C(10,-28,6,'#FFFFFF')+C(-4,-16,1.6,'#2A1E36')+C(4,-16,1.6,'#2A1E36'))+C(12,-34,6,'#FFCB4D'));
  return d}
});
const flowerBox=(x,y,s)=>T(x,y,s,R(-26,-10,52,12,'#E8A878',3)+[-18,-6,6,18].map((a,i)=>SL(`M${a} -10 V-20`,'#5DAA5A',1.4)+C(a,-22,4,['#FF8FB8','#FFCB4D','#FFFFFF','#B8A4F4'][i])+C(a,-22,1.4,'#FFE08A')).join(''));
const sunUmbrella=(x,y,s)=>T(x,y,s,R(-1.6,-110,3.2,84,'#E8E0EA')+P('M-60 -104 Q0 -150 60 -104Z','#FF9AB8')+P('M-20 -104 Q-10 -142 0 -146 Q10 -142 20 -104Z','#FFFFFF')+P('M-60 -104 Q-50 -98 -40 -104 Q-30 -98 -20 -104 Q-10 -98 0 -104 Q10 -98 20 -104 Q30 -98 40 -104 Q50 -98 60 -104','none',' stroke="#FF9AB8" stroke-width="3"'));
const soapWall=(x,y,s)=>T(x,y,s,R(-10,-30,20,30,'#FFFFFF',5)+R(-8,-26,16,18,'#FFC8DA',3)+R(-3,-38,6,8,'#C8CCDC',2)+R(-3,-38,14,4,'#C8CCDC',2)+`<g class="a32xbub">${C(12,-24,3,'#FFFFFF',' opacity=".85" stroke="#B8E0F2" stroke-width=".8"')}</g>`);
const mirrorStrip=(x1,x2,y,s)=>R(x1,y-30*s,x2-x1,26*s,'#E4F4FC',4*s)+R(x1,y-30*s,x2-x1,26*s,'none',4*s,` stroke="#FFFFFF" stroke-width="${n(3*s)}"`)+[.2,.55,.8].map(a=>P(`M${n(x1+(x2-x1)*a)} ${n(y-6*s)} L${n(x1+(x2-x1)*a+14*s)} ${n(y-30*s)} L${n(x1+(x2-x1)*a+22*s)} ${n(y-30*s)} L${n(x1+(x2-x1)*a+8*s)} ${n(y-6*s)}Z`,'#FFFFFF',' opacity=".6"')).join('');
// 草叢＋小花（左下角前景）、木頭欄杆
const bushC32=(x,y,s)=>T(x,y,s,E(0,-4,44,16,'#3E8A4A')+E(-24,-16,22,18,'#4A9A58')+E(18,-20,24,20,'#459450')+E(-2,-28,18,14,'#5AAA68')+[[-30,-22,'#FFD24D'],[20,-30,'#FF8FB8'],[-8,-36,'#FFFFFF'],[34,-14,'#B8A4F4']].map(([dx,dy,c])=>C(dx,dy,4.6,c)+C(dx,dy,1.8,'#FFB830')).join(''));
const fenceWood=(W,y,s)=>{let d=R(-400,y-30*s,W+800,5*s,'#E8C090',2)+R(-400,y-16*s,W+800,5*s,'#E8C090',2);for(let x=-400;x<W+400;x+=24*s)d+=R(x,y-40*s,9*s,40*s,'#F2D2A2',3*s)+R(x,y-40*s,3*s,40*s,'#FFFFFF',1,' opacity=".35"');return d};
Object.keys(SCN32x).filter(k=>!/^(kgate|classRoom)$/.test(k)).forEach(k=>{if(!SCN32[k])SCN32[k]=(W,H)=>SCN32x[k](W,H)});
