/* ---- e_scenes2：第十一季「星光藝術節」場景（BG61[key](W,H)）。橫放：上中留題目卡、中間答案卡、右下留主角；直放（H>W）另外構圖：主角在下方中間偏右 ---- */
const kidsC=['#7EC6F0','#FF9AB8','#FFCB4D','#8ED27A','#B8A4F4','#FF8A80'];
// 牆上的小星星彩旗（左右兩段，中間留空）
const flagsTop=(W,H,s,y=.05)=>bunting(-400,H*y,W*.36,H*(y-.01),26*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'])+bunting(W*.64,H*(y-.01),W+400,H*y,26*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A']);
const cabinetLow=(x,y,s,w=110,c='#E8C090')=>T(x,y,s,shd(0,2,w/2+4,4)+R(-w/2,-44,w,44,c,4)+R(-w/2,-44,w,6,lt(c,.2),3)+R(-w/2+6,-34,w/2-9,28,lt(c,.15),2)+R(3,-34,w/2-9,28,lt(c,.15),2)+C(-4,-20,1.6,'#9A6A42')+C(4,-20,1.6,'#9A6A42'));
const toyCorner=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-14,16,14,'#FF8A80',2)+R(-18,-14,16,14,'#7EC6F0',2)+R(-26,-28,16,14,'#FFCB4D',2)+P(star5(-18,-21,3),'#FFFFFF')+C(14,-10,10,'#8ED27A')+SL('M4 -10 Q14 -4 24 -10','#FFFFFF',1.6)+
 T(30,0,.42,E(0,-8,8,8,'#C8946A')+C(-6,-24,4,'#C8946A')+C(6,-24,4,'#C8946A')+C(0,-18,9,'#C8946A')+C(-3,-19,1.2,'#2A1E36')+C(3,-19,1.2,'#2A1E36')+E(0,-15,3,2,'#E8C8A8')));
const roundTable=(x,y,s,c='#FFE0A8')=>T(x,y,s,shd(0,2,46,6)+R(-3,-26,6,26,'#C8925A')+E(0,-28,46,11,dk(c,.1))+E(0,-31,46,11,c)+R(-24,-38,18,12,'#FFFFFF',1,' transform="rotate(-8 -15 -32)"')+R(4,-40,20,13,'#FFF6D8',1,' transform="rotate(6 14 -34)"')+
 ['#FF6A5A','#FFCB4D','#5AB4F0','#8ED27A'].map((cc,i)=>R(-6+i*5,-34+i%2,3.4,9,cc,1,` transform="rotate(${70+i*6} ${-4+i*5} -30)"`)).join('')+P(star5(14,-35,3),'#FF9AB8'));
const kidChair=(x,y,s,c)=>T(x,y,s,shd(0,1,11,2)+R(-10,-30,20,16,c,4)+R(-11,-16,22,5,dk(c,.12),2)+R(-9,-12,3,12,'#B8B0C8',1)+R(6,-12,3,12,'#B8B0C8',1));
Object.assign(BGS,{
 /* 61-1 星星班教室：收到藝術節的邀請卡（開場） */
 class61:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.52:.6);let d=roomWall(W,H,fy,s,'#FFF7EC','#FFEBD8','#CDEEDD',611)+planks(W,H,fy,s,'#F4D8A8','#E2B880',612);
  const wx=X(.14,.22),wy=fy-58*s;d+=windowV(wx,wy,s*1.05,false,128,112)+curtains(wx,wy,s*1.05,128,112,'#FFC8D8')+T(wx+30*s,wy-80*s,s*.8,bird(0,0,1.4,'#7A8AB8'));
  d+=beam([[wx-60*s,wy-110*s],[wx+64*s,wy-110*s],[wx+(Pp?150:300)*s,H],[wx+(Pp?10:60)*s,H]],.15)+dustSpk(wx,wy-40*s,(Pp?120:220)*s,H-wy,s,613,10);
  d+=flagsTop(W,H,s)+board(X(.36,.66),fy-118*s,s*(Pp?.9:1.05))+cubbies(X(.54,.5),fy+2*s,s*(Pp?.82:.95),6,614)+(Pp?'':frameArt(X(.66),fy-112*s,s*1.2,-4)+frameArt(X(.73),fy-126*s,s,5))+pendant(X(.24,.12),-6*s,s*.9)+pendant(X(.78,.88),-6*s,s*.9,'#FF9AB8')+starMobile(X(.08,.1),-4*s,s,4,617)+starMobile(X(.92,.9),-4*s,s,4,618)+wallDeco(W,H,fy,s,Pp,61);
  d+=P(`M${n(wx-30*s)} ${n(fy+20*s)} L${n(wx+60*s)} ${n(fy+20*s)} L${n(wx+(Pp?120:170)*s)} ${n(fy+(Pp?110:90)*s)} L${n(wx+(Pp?10:40)*s)} ${n(fy+(Pp?110:90)*s)}Z`,'#FFFBE8',' opacity=".55"')+SL(`M${n(wx+15*s)} ${n(fy+20*s)} L${n(wx+(Pp?65:105)*s)} ${n(fy+(Pp?110:90)*s)}`,'#F2D0A0',3*s,' opacity=".5"');
  d+=cabinetLow(X(.88,.84),fy+6*s,s*(Pp?1:1.15),110)+hamCage(X(.86,.8),fy-38*s,s*(Pp?.95:1.15))+fishBowl(X(.96,.95),fy-40*s,s*.9)+plantPot(X(.78,.94),fy+10*s,s*1.4);
  d+=E(X(.48,.48),H*(Pp?.82:.86),(Pp?160:260)*s,(Pp?36:44)*s,'#FFD8E8',' opacity=".85"')+[0,1,2,3,4,5,6].map(i=>P(star5(X(.48,.48)+Math.cos(i*.9)*(Pp?110:170)*s,H*(Pp?.82:.86)+Math.sin(i*.9)*22*s,6*s),'#FFFFFF',' opacity=".8"')).join('');
  d+=tallPlant(X(.985,.04),fy+(Pp?60:40)*s,s*1.3)+beanBag(X(.06,.86),fy+(Pp?100:104)*s,s*1.3)+toyCorner(X(.05,.1),fy+(Pp?190:56)*s,s*1.2)+roundTable(X(.3,.28),fy+(Pp?110:82)*s,s*1.1)+kidChair(X(.21,.12),fy+(Pp?126:98)*s,s,'#FF9AB8')+kidChair(X(.39,.44),fy+(Pp?126:98)*s,s,'#7EC6F0');
  d+=easel(X(.68,.7),fy+(Pp?100:96)*s,s*(Pp?1.6:2),5)+`<g class="rd4tw">${P(star5(X(.66,.7)+30*s,fy-30*s,5*s),'#FFE08A')}</g>`;
  const K=Pp?1.25:1.05;
  d+=kidM(X(.15,.16),fy+(Pp?250:130)*s,s*K,'cat',{pose:'wave',cl:kidsC[0],pat:'star'})+kidM(X(.57,.58),fy+(Pp?172:118)*s,s*K,'bunny',{pose:'play',prop:'card',cl:kidsC[1],happy:1})+
   kidM(X(.42,.4),fy+(Pp?268:142)*s,s*K,'puppy',{pose:'sit',cl:kidsC[2],happy:1})+kidM(X(.29,.3),fy+(Pp?170:76)*s,s*K*.9,'chick',{pose:'clap',cl:kidsC[3]});
  return d},
 /* 61-2 樂器教室（主場景）：大鼓、鑼、鋼琴、譜架、木琴、大提琴、牆上的吉他小提琴笛子 */
 music61:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.48:.58);let d=roomWall(W,H,fy,s,'#FFF5E8','#FFE9D4','#E8C8A0',621)+planks(W,H,fy,s,'#EFC690','#D8A66C',622);
  const wx=X(.86,.84),wy=fy-62*s;d+=windowV(wx,wy,s,false,116,104)+curtains(wx,wy,s,116,104,'#FFD27A')+beam([[wx-58*s,wy-104*s],[wx+58*s,wy-104*s],[wx-(Pp?60:20)*s,H],[wx-(Pp?220:300)*s,H]],.14)+dustSpk(wx-200*s,wy,200*s,H-wy,s,623,9);
  const px=X(.36,.36),py=fy-30*s;d+=pegboard(px,py,s*(Pp?.9:1.15),220,112)+T(px,py,s*(Pp?.9:1.15),guitarWall(-80,-58,.9,10)+violinWall(-40,-64,.85,-16)+violinWall(-16,-62,.75,14)+tambWall(16,-82,1)+tambWall(40,-60,.9)+triWall(66,-84,1.1)+R(4,-36,96,5,'#C8925A',2)+trumpet(30,-38,1.2)+fluteCup(80,-38,1));
  d+=flagsTop(W,H,s)+notesUp(X(.5,.5),fy-90*s,s*1.2,8,624);
  d+=gong(X(.12,.16),fy+(Pp?30:22)*s,s*(Pp?1.1:1.15))+bigDrum(X(.2,.3),fy+(Pp?120:92)*s,s*(Pp?1.15:1.1));
  d+=pianoU(X(.6,.62),fy+14*s,s*(Pp?.9:1.05))+metronome(X(.6,.62)+28*s,fy+14*s-74*s*(Pp?.9:1.05),s*.9)+cello(X(.94,.9),fy+(Pp?120:34)*s,s*(Pp?.9:1));
  d+=E(X(.5,.52),H*(Pp?.78:.84),(Pp?150:220)*s,(Pp?30:34)*s,'#B8E0D0',' opacity=".7"')+E(X(.5,.52),H*(Pp?.78:.84),(Pp?130:196)*s,(Pp?22:26)*s,'none',' stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 6" opacity=".7"');
  d+=drumKit(X(.8,.84),fy+(Pp?70:60)*s,s*(Pp?.9:1))+stringLights(-200,H*.1,X(.3,.4),H*.08,20*s,s,8)+stringLights(X(.7,.6),H*.08,W+200,H*.1,20*s,s,8)+pendant(X(.5,.5),-8*s,s*.8);
  d+=musicStand(X(.44,.5),fy+(Pp?70:58)*s,s*1.1)+musicStand(X(.74,.78),fy+(Pp?64:56)*s,s,'#E87A9A')+xylo(X(.36,.62),fy+(Pp?150:124)*s,s*(Pp?1.1:1.2));
  const K=Pp?1.2:1;
  d+=kidM(X(.08,.12),fy+(Pp?290:160)*s,s*K,'bear',{pose:'play',prop:'drum',cl:kidsC[3]})+kidM(X(.5,.44),fy+(Pp?196:132)*s,s*K,'piglet',{pose:'play',prop:'violin',cl:kidsC[4],skirt:'#FF9AB8'})+
   kidM(X(.66,.84),fy+(Pp?214:110)*s,s*K,'mouse',{pose:'play',prop:'guitar',cl:kidsC[5]})+kidM(X(.27,.36),fy+(Pp?300:168)*s,s*K,'puppy',{pose:'play',prop:'tri',cl:kidsC[0]});
  return d},
 /* 61-3 四個小樂隊：敲的（紅）、吹的（藍）、拉的（綠）、彈的（黃）地墊，後面樂器櫃（虛線＝放回原來的地方） */
 bands61:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.42:.5);let d=roomWall(W,H,fy,s,'#FFF6F0','#FFE8E0','#D8E4FA',631)+planks(W,H,fy,s,'#F2D4A4','#DEB27A',632);
  const wx=X(.1,.14),wy=fy-50*s;d+=windowV(wx,wy,s*.9,false,104,96)+beam([[wx-50*s,wy-96*s],[wx+50*s,wy-96*s],[wx+(Pp?140:240)*s,H],[wx+20*s,H]],.13);
  d+=flagsTop(W,H,s,.04)+instCab(X(.5,.5),fy+4*s,s*(Pp?.95:1.3))+(Pp?'':[0,1,2,3].map(k=>famBadge(W*(.25+k*.5/3)+(k<2?-1:1)*0,fy-150*s,s,k)).join(''))+benchBottles(X(.2,.86),fy+10*s,s*.9)+pendant(X(.08,.1),-6*s,s*.8)+pendant(X(.92,.9),-6*s,s*.8,'#7EC6F0')+starMobile(X(.26,.3),-4*s,s,3,637)+starMobile(X(.74,.7),-4*s,s,3,638)+plantPot(X(.82,.9),fy+6*s,s*1.5)+T(X(.92,.94),fy-70*s,s,wallClock(0,0,1,10,10));
  const M=Pp?[[.26,.6],[.74,.6],[.26,.8],[.74,.8]]:[[.13,.7],[.38,.86],[.62,.86],[.87,.7]];const mw=Pp?150:150;
  M.forEach(([a,b],k)=>{const mx=W*a,my=H*b;d+=famMat(mx,my,s*(Pp?.95:1),k,mw)});
  const on=(k,dx,dy,art)=>T(W*M[k][0]+dx*s,H*M[k][1]+dy*s,s,art);
  d+=on(0,-30,0,R(-12,-10,24,12,'#E8504A',2)+E(0,-10,12,3.4,'#FFF8EC'))+on(0,10,2,tambWall(0,-6,1.1))+on(0,32,-2,P('M-7 4 L7 4 L0 -9Z','none',' stroke="#C8C8D8" stroke-width="2"'));
  d+=on(1,-26,0,R(-16,-3,32,4,'#D8B070',2))+on(1,14,0,trumpet(0,0,1.3));
  d+=on(2,-24,2,violinWall(0,-8,1,70))+on(2,24,4,T(0,0,.5,cello(0,0,1).replace('<g transform','<g transform')));
  d+=on(3,-20,4,guitarWall(0,-10,.8,70))+on(3,26,0,R(-18,-12,36,12,'#FFFFFF',2)+[0,1,2,3,4,5].map(i=>R(-16+i*6,-12,5,12,'#F4F0FA',1)).join('')+[0,1,3,4].map(i=>R(-12.6+i*6,-12,3,7,'#3A2A5A',.6)).join('')+R(-18,-15,36,4,'#FF9AB8',2));
  const K=Pp?1.15:.95;
  d+=kidM(X(.26,.12),H*(Pp?.98:.97),s*K,'cat',{pose:'play',prop:'tamb',cl:kidsC[1],walk:1,du:18})+kidM(X(.5,.5),H*(Pp?.7:.74),s*K,'bunny',{pose:'stand',hold:'flower',cl:kidsC[0],happy:1})+
   kidM(X(.74,.62),H*(Pp?.98:.99),s*K,'bear',{pose:'play',prop:'guitar',cl:kidsC[2],walk:1,du:24,dl:6})+kidM(X(.27,.8),H*(Pp?.72:.62),s*K*.9,'puppy',{pose:'play',prop:'flute',cl:kidsC[4]})+kidM(X(.74,.5),H*(Pp?.88:.62),s*K*.9,'mouse',{pose:'stand',hold:'star',cl:kidsC[5],happy:1});
  return d},
 /* 61-4 小小音樂會：小舞台上四個小樂隊演奏，台下一排一排坐好（安靜聽，結束才拍手） */
 concert61:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.46:.52);let d=roomWall(W,H,fy,s,'#FFF2F6','#FFE4EE','#F2D0E0',641)+planks(W,H,fy,s,'#F0CE9C','#D8A872',642);
  d+=stringLights(-200,H*.06,X(.36,.3),H*.04,24*s,s,9)+stringLights(X(.64,.7),H*.04,W+200,H*.06,24*s,s,9)+tallPlant(X(.06,.06),fy+20*s,s*1.2)+tallPlant(X(.94,.94),fy+20*s,s*1.2)+ceilRibbons(W,s,0,10,645);
  const sx=X(.5,.5),sy=fy+(Pp?40:36)*s,ss=s*(Pp?1.05:1.3),sw=Pp?300:340;d+=beam([[sx-150*s,-10],[sx-120*s,-10],[sx-60*s,sy],[sx-170*s,sy]],.2,'#FFF6C8',4)+beam([[sx+120*s,-10],[sx+150*s,-10],[sx+170*s,sy],[sx+60*s,sy]],.2,'#FFF6C8',5)+miniStage(sx,sy,ss,sw,'#B86AD8');
  const pk=[['bear','drum',kidsC[3]],['puppy','flute',kidsC[2]],['piglet','violin',kidsC[4]],['mouse','guitar',kidsC[5]]];pk.forEach(([k,p,c],i)=>{d+=kidM(sx+(-1.5+i)*sw*.22*ss,sy-14*ss,ss*.82,k,{pose:'play',prop:p,cl:c})});d+=footLights(sx-sw*.46*ss,sx+sw*.46*ss,sy+2*ss,s);
  d+=musicStand(sx-sw*.42*ss,sy-12*ss,ss*.7)+musicStand(sx+sw*.42*ss,sy-12*ss,ss*.7,'#E87A9A')+notesUp(sx,sy-150*s,s,7,643);
  // 後面站著的大人（爸媽、老師），氣球、彩帶、小橫布條（沒有字）
  const AD=Pp?[[.08,'bear','#8ED27A'],[.92,'bunny','#B8A4F4']]:[[.05,'bear','#8ED27A'],[.14,'puppy','#FFCB4D'],[.86,'bunny','#B8A4F4'],[.95,'cat','#7EC6F0']];
  AD.forEach(([a,k,c],i)=>{d+=kidM(W*a,fy+(Pp?70:56)*s,s*(Pp?1.4:1.35),k,{pose:i%2?'clap':'stand',cl:c,happy:i%2===0,look:a<.5?1:-1})});
  d+=balloons(sx-sw*.56*ss,sy-20*s,s*1.1,['#FF8A80','#FFCB4D','#7EC6F0'],0)+balloons(sx+sw*.56*ss,sy-20*s,s*1.1,['#8ED27A','#FF9AB8','#B8A4F4'],1.2);
  d+=T(sx,sy-132*ss,s*(Pp?.8:1),R(-90,-14,180,26,'#FFF6E0',4)+P('M-90 -14 l-14 13 l14 13Z M90 -14 l14 13 l-14 13Z','#FF9AB8')+[-60,-30,0,30,60].map((a,i)=>i===2?P(star5(a,-1,9),'#FFCB4D'):P(heartP(a,-1,6),['#FF8A80','#7EC6F0','','#8ED27A','#B8A4F4'][i])).join(''));
  // 台下：三排（第幾排第幾個），左右兩邊斜斜地看舞台；有人轉頭看鏡頭笑、揮手、拍手；有空位
  const kinds=['bunny','cat','bear','lamb','chick','mouse','puppy','piglet'];let n0=0;
  const rows=Pp?[[.66,[.08,.24,.76,.92]],[.78,[.06,.22,.78,.94]],[.9,[.1,.28]]]:[[.72,[.05,.13,.21,.29,.71,.79,.87,.95]],[.84,[.04,.13,.22,.31,.4]],[.97,[.07,.18,.29,.4]]];
  rows.forEach(([ry,xs],j)=>{const cy=H*ry,k=s*(Pp?1.05+j*.12:.86+j*.14);[xs.filter(a=>a<.5),xs.filter(a=>a>=.5)].forEach(g=>{if(!g.length)return;const a0=Math.min(...g),a1=Math.max(...g);d+=benchSeat(W*(a0+a1)/2,cy+2*s,(W*(a1-a0)+70*s)/s,s,'#E8B87A')});
   xs.forEach((a,i)=>{const side=a<.5?1:-1;if((i+j*3)%7===5)return;d+=audM(W*a,cy,k,kinds[(n0++)%kinds.length],kidsC[(i+2*j+1)%6],side,(i+j)%4)})});
  return d},
 /* 62 一起打拍子：排練教室（鏡子牆、扶手桿、高窗的光落在木地板上、地上一圈站位圓點、節拍器、樂器籃） */
 rehearsal62:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.44:.5);let d=wallBG(W,H,'#FFF6EE','#FFEADC');
  // 高窗
  for(let i=0;i<5;i++){const wx=X(.1+i*.2,.1+i*.4),wy=H*(Pp?.1:.13);if(Pp&&i>2)break;d+=T(wx,wy,s,R(-40,-26,80,52,'#FFFFFF',4)+R(-36,-22,72,44,'#CDEBFF',2)+SL('M0 -22 V22','#FFFFFF',3)+cloud(-8,0,.18)+C(20,-8,5,'#FFF2B8'))}
  // 鏡子牆＋扶手桿
  const mg=uid('mr');d+=`<defs>${lg(mg,[[0,'#E8F4FB'],[1,'#CFE4F2']])}</defs>`+R(-400,fy-(Pp?150:126)*s,W+800,(Pp?142:118)*s,`url(#${mg})`)+R(-400,fy-(Pp?154:130)*s,W+800,5*s,'#FFFFFF');
  for(let x=-380;x<W+380;x+=170*s)d+=R(x,fy-(Pp?150:126)*s,3*s,(Pp?142:118)*s,'#FFFFFF')+SL(`M${n(x+30*s)} ${n(fy-100*s)} l${n(40*s)} ${n(-30*s)} M${n(x+60*s)} ${n(fy-70*s)} l${n(50*s)} ${n(-40*s)}`,'#FFFFFF',3*s,' opacity=".7"');
  d+=SL(`M-400 ${n(fy-46*s)} H${n(W+400)}`,'#C8925A',5*s)+SL(`M-400 ${n(fy-47*s)} H${n(W+400)}`,'#E8C090',2*s)+[0.06,.3,.54,.78,.98].map(a=>R(W*a-3*s,fy-46*s,6*s,40*s,'#C8B8D0',2)).join('')+R(-400,fy-8*s,W+800,8*s,'#E8D0C0');
  d+=wallDeco(W,H,fy-(Pp?150:126)*s+6*s,s,Pp,62);
  d+=planks(W,H,fy,s,'#F2C890','#DCA668',625);
  // 窗光落在地板上（亮亮的斜塊）
  for(let i=0;i<(Pp?2:4);i++){const lx=X(.14+i*.22,.2+i*.46),ly=fy+(Pp?60:40)*s;d+=beam([[lx-30*s,ly],[lx+40*s,ly],[lx+90*s,ly+(Pp?160:120)*s],[lx+10*s,ly+(Pp?160:120)*s]],.28,'#FFF8DC',6+i)}
  d+=dustSpk(X(.1,.05),H*.2,W*.8,H*.5,s,626,12);
  // 地上的站位圓點（一圈）
  const cx=X(.5,.5),cy=fy+(Pp?150:116)*s,rx=(Pp?150:260)*s,ry=(Pp?70:66)*s;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;d+=E(cx+rx*Math.cos(a),cy+ry*Math.sin(a),12*s,4*s,kidsC[i%6],' opacity=".85"')}
  d+=T(X(.9,.86),fy+(Pp?50:30)*s,s,shd(0,1,16,2)+R(-14,-30,28,6,'#E8C090',2)+R(-12,-24,4,24,'#C8925A')+R(8,-24,4,24,'#C8925A'))+metronome(X(.9,.86),fy+(Pp?20:0)*s,s*1.2);
  d+=pianoU(X(.07,.14),fy+(Pp?40:30)*s,s*(Pp?.8:.95),'#7EC6F0')+wallClock(X(.5,.5),fy-(Pp?175:150)*s,s*1.1,10,10);
  d+=T(X(.06,.1),fy+(Pp?330:200)*s,s*1.2,shd(0,1,28,3)+P('M-26 0 L-30 -26 H30 L26 0Z','#E8B87A')+SL('M-28 -18 H28 M-27 -9 H27','#C8925A',1.4)+R(-20,-38,16,12,'#E8504A',2)+E(-12,-38,8,2.6,'#FFF8EC')+maraca(4,-26,8,-40,'#FFCB4D')+maraca(14,-26,20,-36,'#FF8A80')+tambWall(-4,-48,.9));
  // 圍成一圈的小朋友（後面那一半）
  d+=benchBottles(X(.76,.86),fy+(Pp?40:24)*s,s)+tallPlant(X(.97,.95),fy+(Pp?50:30)*s,s*1.1)+ceilRibbons(W,s,0,12,627);
  const K=Pp?1.15:1.08,kk=[['bunny','clap',0],['bear','drum',3],['chick','maracas',2],['mouse','clap',5],['lamb','tamb',4]];
  kk.forEach(([k,p,ci],i)=>{const a=Math.PI*(1.12+i*.19);d+=kidM(cx+rx*Math.cos(a),cy+ry*Math.sin(a),s*K,k,{pose:p==='clap'?'clap':'play',prop:p,cl:kidsC[ci]})});
  d+=kidM(X(.2,.16),H*(Pp?.86:.93),s*K*1.12,'puppy',{pose:'clap',cl:kidsC[1]})+kidM(X(.36,.4),H*(Pp?.9:.97),s*K*1.12,'cat',{pose:'play',prop:'drum',cl:kidsC[0]});
  return d},
 /* 63 畫舞台佈景：戶外寫生花園＋佈景工作室（秋天的樹、大佈景板一半上色一半草稿、畫架、顏料、洗手台、晾畫的繩子、跳格子） */
 garden63:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.44:.5);let d=skyBG(W,H,'#94D0F4','#FFF1DC');
  d+=sunAt(X(.12,.14),H*(Pp?.06:.1),s)+clouds(W,H,s,631,5,.03,.18)+birds(X(.58,.62),H*.1,s,'#7A8AB8');
  d+=hills(W,gy-30*s,s,'#D8E8B0',32,632)+treeRow(W,gy-8*s,s*.9,633,'#E8B860');
  d+=workshop(X(.82,.7),gy+10*s,s*(Pp?.8:.95));
  d+=groundB(W,H,gy,'#B8E096','#94CC74')+grassTex(W,H,gy,s,634,'#6DB85E');
  // 石頭小路
  const r=rng(635);for(let i=0;i<14;i++){const t=i/14;d+=E(X(.82,.7)-(t*(Pp?120:260))*s,gy+20*s+t*(H-gy-20*s),(10+t*14)*s,(4+t*5)*s,'#E8E0D2')}
  d+=autumnTree(X(.05,.08),gy+46*s,s*(Pp?1:1.1))+leaves(X(.05,.08),gy-80*s,s,8,636,['#FFB84A','#FF8A4A','#FFD27A']);
  // 晾畫的繩子（畫會飄）
  const l1=X(.12,.12),l2=X(.62,.88),ly=gy-(Pp?20:40)*s;d+=SL(`M${n(l1)} ${n(ly)} Q${n((l1+l2)/2)} ${n(ly+24*s)} ${n(l2)} ${n(ly)}`,'#C8B8A8',1.4*s);
  for(let i=1;i<5;i++){const t=i/5,px=l1+(l2-l1)*t,py=ly+24*s*4*t*(1-t)*.5+4*s;d+=`<g class="a31xfl" style="animation-delay:-${i*.6}s;animation-duration:3s">${T(px,py,s*.9,R(-12,0,24,20,'#FFFFFF',1)+ARTS[i%4]().replace(/^/,'<g transform="translate(0 10) scale(.6)">')+'</g>'+R(-2,-3,4,6,'#FF9AB8',1))}</g>`}
  // 大佈景板＋梯子
  d+=backdrop(X(.44,.44),gy+(Pp?40:30)*s,s*(Pp?.95:1),Pp?240:280,Pp?120:130)+ladder(X(.66,.86),gy+(Pp?60:44)*s,s*.9)+T(X(.66,.86)+2*s,gy+(Pp?60:44)*s-48*s,s*.9,R(-8,-12,16,12,'#D8DEEA',2)+E(0,-12,8,2.4,'#5AB4F0'));
  // 畫架、顏料桌
  d+=easel(X(.14,.16),gy+(Pp?170:104)*s,s*(Pp?1.4:1.3),0)+easel(X(.3,.62),gy+(Pp?180:126)*s,s*(Pp?1.4:1.3),2);
  d+=T(X(.58,.4),gy+(Pp?110:110)*s,s,shd(0,2,40,4)+R(-38,-30,76,6,'#E8C090',2)+R(-34,-24,4,24,'#C8925A')+R(30,-24,4,24,'#C8925A'))+paintCans(X(.56,.38),gy+(Pp?80:80)*s,s)+brushJar(X(.62,.44),gy+(Pp?80:80)*s,s)+palette(X(.52,.34)-14*s,gy+77*s,0);
  d+=sinkOut(X(.94,.92),gy+(Pp?100:70)*s,s);
  // 粉筆跳格子（院子一角）
  d+=hopGrid(X(.08,.12),H*.99,s*1.2,'#FFFFFF');
  const K=Pp?1.15:1;
  d+=kidM(X(.21,.3),gy+(Pp?180:118)*s,s*K,'lamb',{pose:'paint',prop:'brush',cl:kidsC[2],hat:'beret'})+kidM(X(.38,.72),gy+(Pp?196:142)*s,s*K,'cat',{pose:'paint',prop:'brush',cl:kidsC[1]})+kidM(X(.56,.24),gy+(Pp?280:160)*s,s*K,'piglet',{pose:'wave',cl:kidsC[0],skirt:'#FF9AB8'});
  d+=butterfly(X(.3,.3),gy-10*s,s,'#FFB8CC',1)+butterfly(X(.7,.6),gy+60*s,s,'#FFE08A',3)+sparrow(X(.48,.5),gy+(Pp?330:200)*s,s*1.5,.4)+sparrow(X(.66,.56),gy+(Pp?350:210)*s,s*1.3,1);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A4A','#FFCB4D','#FF9AB8'])},
 /* 64 小劇場演戲：舞台上草原佈景（小獅子和小貓）、聚光燈、後台（服裝架、化妝鏡、道具箱、貼好的電線）、台下坐好的觀眾 */
 theater64:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const sy=H*(Pp?.46:.56);let d=wallBG(W,H,'#F8EAF4','#EEDCF0')+wallDots(W,0,sy,s,641,'#FFFFFF');
  const st0=X(.04,.02),st1=X(.72,.98);
  d+=T(0,0,1,R(st0,sy-(Pp?200:200)*s,st1-st0,(Pp?200:200)*s,'#FFF6EC'))+T((st0+st1)/2,sy,s*(Pp?.9:1),lionSet(0,0,1,(st1-st0)/(s*(Pp?.9:1))-20,Pp?190:190));
  d+=beam([[X(.2,.2),-10],[X(.26,.3),-10],[X(.34,.44),sy],[X(.14,.1),sy]],.24,'#FFF6C8',4)+beam([[X(.5,.7),-10],[X(.56,.8),-10],[X(.62,.92),sy],[X(.42,.56),sy]],.22,'#FFE8F4',5);
  // 舞台地板
  d+=R(st0,sy-4*s,st1-st0,10*s,'#E8B87A')+R(st0,sy+6*s,st1-st0,30*s,'#C8925A')+R(st0,sy+6*s,st1-st0,4*s,'#A87444')+R((st0+st1)/2-60*s,sy+36*s,120*s,12*s,'#D8A870',2)+R((st0+st1)/2-80*s,sy+48*s,160*s,12*s,'#E8C090',2);
  // 布幕（左右、上面）
  const cg=uid('cu');d+=`<defs>${lg(cg,[[0,'#E8607A'],[.5,'#D84A68'],[1,'#B83A58']],1,0)}</defs>`;
  d+=`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8s">${P(`M${n(st0-10*s)} 0 H${n(st0+70*s)} Q${n(st0+30*s)} ${n(sy*.5)} ${n(st0+50*s)} ${n(sy)} H${n(st0-10*s)}Z`,`url(#${cg})`)+C(st0+46*s,sy*.55,6*s,'#FFCB4D')}</g>`;
  d+=`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8.6s">${P(`M${n(st1+10*s)} 0 H${n(st1-70*s)} Q${n(st1-30*s)} ${n(sy*.5)} ${n(st1-50*s)} ${n(sy)} H${n(st1+10*s)}Z`,`url(#${cg})`)+C(st1-46*s,sy*.55,6*s,'#FFCB4D')}</g>`;
  let v=`M${n(st0)} ${n(30*s)}`;for(let x=st0;x<st1;x+=40*s)v+=` q${n(20*s)} ${n(20*s)} ${n(40*s)} 0`;d+=R(st0,-10,st1-st0,40*s,'#C8405E')+P(v+` V-10 H${n(st0)}Z`,'#E8607A')+R(st0,28*s,st1-st0,3*s,'#FFCB4D');
  // 舞台上的道具：紙板石頭、草叢，演小貓的小朋友（拿台詞）
  d+=footLights(st0+20*s,st1-20*s,sy+10*s,s)+T(X(.2,.2),sy,s,E(0,-10,26,14,'#B8B0C8')+E(-8,-16,10,5,'#D0C8DC')+shd(0,0,28,3))+T(X(.6,.82),sy,s,`<g class="rd4sw">${P('M-24 0 Q-26 -26 -12 -22 Q-8 -40 4 -28 Q14 -38 20 -20 Q30 -22 26 0Z','#8ED27A')}</g>`)+kidM(X(.44,.5),sy-2*s,s*(Pp?1.05:.95),'bunny',{pose:'play',prop:'script',cl:'#3A3A4A',hat:'ears',happy:1});
  // 後台（右邊）：服裝架、化妝鏡、道具箱、貼好膠帶的電線；直放時放到下面左邊
  if(!Pp){d+=R(st1,0,W+400-st1,H,'#F2E6F4')+R(st1,sy-6*s,W+400-st1,H,'#E2D0E4')+planks(W,H,sy-6*s,s,'#E8D2E8','#D4BCD8',646).replace(/<rect x="-400"/,'<rect x="'+n(st1)+'"')+starDoor(X(.9),sy-6*s,s*1.05)+flyRail(X(.76),sy-6*s,s*.9)+spotStand(X(.99),sy+60*s,s)+costumeRack(X(.84),sy+56*s,s*1.05)+propBox(X(.78),sy+110*s,s*1.1)+cableTaped(X(.86),sy+132*s,s*.8)+vanity(X(1.02),sy+120*s,s)}
  else{d+=planks(W,H,sy+48*s,s,'#E8D2E8','#D4BCD8',647)+starDoor(X(0,.84),sy+150*s,s)+flyRail(X(0,.62),sy+150*s,s*.8)+costumeRack(X(0,.24),sy+190*s,s)+spotStand(X(0,.08),sy+250*s,s*.9)+propBox(X(0,.66),sy+236*s,s*1.1)+cableTaped(X(0,.4),sy+262*s,s*.6)+vanity(X(0,.92),sy+250*s,s*.85)}
  d+=dustSpk(X(.2,.1),H*.1,W*.5,sy*.8,s,642,10)+starsTw(W,H*.18,s*.8,643,6,1);
  // 台下的觀眾（坐好、不踢前面的椅子）：斜側面看舞台，有人轉頭看鏡頭笑、拍手
  if(!Pp){d+=benchSeat(W*.3,H*.99,(W*.56)/s,s,'#D84A68');[.06,.17,.28,.42,.54].forEach((a,i)=>{if(i===2)return;d+=audM(W*a,H*.98,s*.9,['cat','bear','lamb','puppy','mouse'][i],kidsC[i],1,i%4)})}
  else{d+=benchSeat(W*.74,H*.995,(W*.44)/s,s,'#D84A68');[.62,.86].forEach((a,i)=>{d+=audM(W*a,H*.99,s*.95,['cat','bear'][i],kidsC[i+1],-1,i?2:1)})}
  return d},
 /* 65 藝術節大舞台：戶外（傍晚暖光、桁架舞台、彩色燈、彩帶、氣球拱門、草地上的朋友揮手拍手、紙花） */
 stage65:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.46:.56);let d=skyBG(W,H,'#8ACCF2','#FFE4C4','#FFD2B0');
  d+=`<g class="rd4tw" style="animation-duration:6s">${C(X(.9,.86),H*(Pp?.12:.16),70*s,'#FFE8B0',' opacity=".45"')}</g>`+C(X(.9,.86),H*(Pp?.12:.16),28*s,'#FFD890')+clouds(W,H,s,651,4,.02,.16)+birds(X(.2,.2),H*.08,s,'#8A7AB8');
  d+=hills(W,gy-36*s,s,'#E0E8B8',30,652)+treeRow(W,gy-10*s,s,653,'#F0B860');
  d+=groundB(W,H,gy,'#B8E096','#94CC74')+grassTex(W,H,gy,s,654,'#6DB85E');
  const sx=X(.5,.5),ss=s*(Pp?.68:.9);d+=bigStage(sx,gy+10*s,ss,Pp?440:440)+balloonArch(sx-(Pp?175:225)*s,gy+10*s,s*(Pp?.6:.8),80,170)+balloonArch(sx+(Pp?175:225)*s,gy+10*s,s*(Pp?.6:.8),80,170);
  d+=autumnTree(X(.03,-.04),gy+30*s,s*1.05)+autumnTree(X(.98,1.04),gy+26*s,s*1.05,'#FFCB6A','#FF9A4A')+leaves(X(.03,.04),gy-80*s,s,6,655,['#FFB84A','#FF8A4A','#FFD27A']);
  d+=bunting(-400,H*.03,W*.3,H*.06,30*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'])+bunting(W*.7,H*.06,W+400,H*.03,30*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#7EC6F0']);
  // 舞台上跳舞的小朋友
  [['bunny','ribbon',1],['cat','star',2],['chick','ribbon',0]].forEach(([k,p,ci],i)=>{d+=kidM(sx+(-1+i)*90*ss,gy-8*s,ss*.95,k,{pose:'play',prop:p,cl:kidsC[ci],happy:1,skirt:i%2?'':'#FFB8D8'})});
  // 野餐墊和來看表演的朋友（背面、揮手）；兩邊站著的朋友（正面、拿花和小旗子）
  d+=picnicMat(X(.18,.26),H*(Pp?.74:.8),s*(Pp?1.4:1.6),'#FF9AB8')+picnicMat(X(.5,.72),H*(Pp?.86:.92),s*(Pp?1.4:1.6),'#7EC6F0');
  const aud=Pp?[[.16,.76,'bear'],[.34,.76,'bunny'],[.62,.88,'lamb'],[.8,.88,'piglet']]:[[.1,.82,'bear'],[.22,.82,'bunny'],[.42,.94,'lamb'],[.56,.94,'piglet'],[.32,.82,'mouse']];
  aud.forEach(([a,b,k],i)=>{d+=audM(W*a,H*b,s*(Pp?1.15:1.1),k,kidsC[i%6],a<.5?1:-1,i%4)});
  d+=kidM(X(.07,.1),gy+(Pp?64:50)*s,s*(Pp?1:1.05),'puppy',{pose:'wave',cl:kidsC[3]})+kidM(X(.16,.26),gy+(Pp?70:56)*s,s*(Pp?.95:1),'chick',{pose:'stand',hold:'star',cl:kidsC[1],happy:1})+kidM(X(.9,.9),gy+(Pp?64:48)*s,s*(Pp?1:1.05),'mouse',{pose:'stand',hold:'flower',cl:kidsC[4],happy:1})+(Pp?'':kidM(X(.81),gy+56*s,s,'cat',{pose:'clap',cl:kidsC[0]}));
  d+=footLights(sx-200*ss,sx+200*ss,gy+12*s,s*.9);
  d+=confetti(W,H,s,40,656)+sparks(sx,gy-120*s,s*1.2,8);
  return d}
});
