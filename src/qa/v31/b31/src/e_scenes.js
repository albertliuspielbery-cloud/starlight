/* ---- e_scenes：第 61～65 章主場景（BG61[key](W,H) → SVG 內容；左右各多畫 400；H>W 直放重排；上中留題目卡、中間答案卡、右下主角；沒有文字） ---- */
const X_=(W,Pp)=>(a,b)=>W*(Pp&&b!=null?b:a);
const wallBG=(W,H,c1,c2)=>{const g=uid('wl');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`)};
const floorWood=(W,H,fy,s,c1='#EECB98',c2='#DDB07A')=>{const g=uid('fw');let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);for(let y=fy+14*s,k=0;y<H;y+=18*s+k*3*s,k++)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,dk(c2,.06),1.2*s,' opacity=".5"');
 const r=rng(fy|0);for(let i=0;i<26;i++){const x=-300+r()*(W+600),y=fy+r()*(H-fy);d+=SL(`M${n(x)} ${n(y)} v${n(14*s)}`,dk(c2,.08),1*s,' opacity=".4"')}return d+R(-400,fy,W+800,4*s,'#FFFFFF',0,' opacity=".35"')};
const wallDots=(W,y0,y1,s,seed,c='#FFFFFF')=>{const r=rng(seed);let d='';for(let i=0;i<40;i++){const x=-380+r()*(W+760),y=y0+r()*(y1-y0);d+=i%3?C(x,y,2*s,c,' opacity=".5"'):P(star5(x,y,3.4*s),c,' opacity=".5"')}return d};
const BGS={
 /* 學校版（第 91～100 章用；3.1 不列出）
 * 61 參觀小學：早上的校園（大樓、鐘塔、國旗、大樹、走路上學的小朋友戴黃帽） */
 campus91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.5:.6);let d=skyBG(W,H,'#8ED0F6','#EAF6FF');
  d+=sunAt(X(.9,.84),H*(Pp?.07:.11),s)+clouds(W,H,s,611,5,.03,.2)+birds(X(.56,.3),H*.12,s,'#7A8AB8');
  d+=hills(W,gy-24*s,s,'#C8EAB8',34,612)+treeRow(W,gy-6*s,s*.95,613,'#86CE78');
  d+=school(X(.36,.42),gy+4*s,s*(Pp?.92:1),{w:Pp?330:400});
  d+=flagpole(X(.7,.9),gy+8*s,s*(Pp?.9:1));
  d+=groundB(W,H,gy,'#B4E296','#8ECC72')+grassTex(W,H,gy,s,614,'#6DB85E');
  // 步道（淺紅磚，從大門口往前）
  const ex=X(.36,.42);d+=P(`M${n(ex-34*s)} ${n(gy)} L${n(ex+34*s)} ${n(gy)} L${n(X(.66,.86))} ${n(H+10)} L${n(X(.06,0))} ${n(H+10)}Z`,'#F6DCC4')+P(`M${n(ex-34*s)} ${n(gy)} L${n(ex-26*s)} ${n(gy)} L${n(X(.1,.04))} ${n(H+10)} L${n(X(.06,0))} ${n(H+10)}Z`,'#E8C4A4');
  for(let i=1;i<9;i++){const t=i/9,y=gy+(H-gy)*t;d+=SL(`M${n(ex-34*s+(X(.06,0)-ex+34*s)*t)} ${n(y)} L${n(ex+34*s+(X(.66,.86)-ex-34*s)*t)} ${n(y)}`,'#E8C4A4',1.4*s,' opacity=".7"')}
  // 花圃（大樓前面）
  d+=R(X(.36,.42)-210*s,gy-2*s,150*s,10*s,'#B8885A',3*s)+R(X(.36,.42)+60*s,gy-2*s,150*s,10*s,'#B8885A',3*s);
  for(let i=0;i<10;i++){d+=flower(X(.36,.42)-200*s+i*15*s,gy+2*s,s*1.1,['#FF9AB8','#FFCB4D','#FFFFFF','#B8A4F4'][i%4])+flower(X(.36,.42)+70*s+i*15*s,gy+2*s,s*1.1,['#FF8A80','#FFFFFF','#FFCB4D'][i%3])}
  // 大樹＋長椅（右邊），葉子飄下來
  d+=bigTree(X(.88,.84),gy+56*s,s*(Pp?1.1:1.05),'#5DB866',{nest:1})+leaves(X(.88,.84),gy-60*s,s,7,615)+bench(X(.8,.7),gy+70*s,s*1.1)+T(X(.8,.7)-6*s,gy+46*s,s*.5,sleepCat(0,0,1,'#C8C0D8'));
  // 走路上學的小朋友（戴黃色通學帽、背書包）
  d+=kid(X(.22,.2),gy+84*s,s,'bunny','#F4E0C8',{du:22})+kid(X(.44,.5),gy+118*s,s*1.05,'cat','#C8C0D8',{bag:'#7EC6F0',dl:6,du:20})+kid(X(.33,.4),gy+34*s,s*.8,'bear','#E8B88A',{bag:'#8ED27A',dl:11,du:24});
  d+=sparrow(X(.62,.7),gy+132*s,s*1.5,0)+sparrow(X(.68,.8),gy+150*s,s*1.3,1.1)+sparrow(X(.13,.12),gy+40*s,s*1.2,.6);
  d+=butterfly(X(.12,.1),gy-14*s,s,'#FFB8CC',1)+butterfly(X(.56,.62),gy+6*s,s,'#B8E4FF',3)+butterfly(X(.74,.6),gy+90*s,s,'#FFE08A',5);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A80','#FFCB4D','#FF9AB8'])},
 /* 62 自己整理書包：上學前一晚的書桌（暖暖的檯燈、課表圖示、窗外星星月亮、睡覺的小貓、金魚） */
 desk91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.7:.72);let d=wallBG(W,H,'#FFF4E8','#FFE6D6')+wallDots(W,0,fy-70*s,s,621,'#FFD0DC');
  d+=R(-400,fy-66*s,W+800,66*s,'#FFDCCB')+R(-400,fy-70*s,W+800,6*s,'#FFFFFF',0,' opacity=".7"')+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>R(-380+i*(W+760)/16,fy-58*s,(W+760)/16-10*s,50*s,'none',3*s,' stroke="#FFC8B4" stroke-width="1.4"')).join('');
  d+=floorWood(W,H,fy,s);
  // 窗戶（晚上）＋窗簾
  const wx=X(.78,.72),wy=H*(Pp?.34:.5);d+=windowV(wx,wy,s*(Pp?.9:1.05),true,150,120)+curtains(wx,wy,s*(Pp?.9:1.05),150,120,'#FFB8CC');
  // 課表（圖示）＋小星星掛飾
  d+=timetable(X(.17,.2),H*(Pp?.2:.28),s*(Pp?1.1:1.3));
  d+=T(X(.36,.6),H*(Pp?.06:.08),s,SL('M-60 0 Q0 18 60 0','#C8B8E0',1.2)+[-44,-22,0,22,44].map((a,i)=>`<g class="rd4sw" style="animation-delay:-${i}s">${SL(`M${a} ${Math.abs(a)*-.12+8} v6`,'#C8B8E0',1)+P(star5(a,Math.abs(a)*-.12+20,6),['#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A','#B8A4F4'][i])}</g>`).join(''));
  d+=frameArt(wx-(Pp?0:118)*s,H*(Pp?.12:.2),s*1.2,-4)+frameArt(wx+(Pp?60:110)*s,H*(Pp?.13:.16),s,5);
  d+=T(X(.42,.5),H*.02,s,SL(`M${-W*.5} 10 Q0 ${30} ${W*.5} 10`,'#C8B8E0',1)) ;
  // 牆上的層架：書、金魚缸、盆栽
  const sx=Pp?X(0,.24):X(.3),sy=H*(Pp?.44:.36);d+=R(sx-70*s,sy,140*s,7*s,'#C8925A',2*s)+R(sx-70*s,sy+7*s,140*s,3*s,'#A87444')+[0,1,2,3].map(i=>R(sx-62*s+i*9*s,sy-30*s+(i%2)*4*s,8*s,30*s-(i%2)*4*s,['#FF8A80','#7EC6F0','#FFCB4D','#B8A4F4'][i],1.6*s)).join('')+fishBowl(sx+4*s,sy,s*.9)+plantPot(sx+44*s,sy,s);
  // 書桌（木頭）＋桌上的東西
  d+=bookcase(X(.05,.06),fy+40*s,s*(Pp?1.1:1.25));
  const dx=X(.38,.42),dy=fy+34*s,dw=Pp?300*s:380*s;d+=shd(dx,dy+66*s,dw*.5,6*s)+R(dx-dw/2,dy-12*s,dw,14*s,'#E8B87A',4*s)+R(dx-dw/2,dy+2*s,dw,6*s,'#C8925A',2*s)+R(dx-dw/2+8*s,dy+8*s,70*s,56*s,'#E0A868',3*s)+R(dx+dw/2-78*s,dy+8*s,70*s,56*s,'#E0A868',3*s)+
   [0,1].map(i=>R(dx-dw/2+18*s,dy+18*s+i*24*s,50*s,18*s,'#F0C088',2*s)+R(dx-dw/2+37*s,dy+25*s+i*24*s,12*s,4*s,'#B8885A',2*s)).join('')+R(dx-dw/2+8*s,dy-10*s,dw-16*s,3*s,'#FFFFFF',1,' opacity=".4"');
  d+=lamp(dx-dw/2+34*s,dy-12*s,s*1.1)+T(dx-dw/2+80*s,dy-12*s,s,[0,1,2].map(i=>R(-18+i*2,-10-i*9,36-i*4,9,['#7EC6F0','#FF9AB8','#8ED27A'][i],2)).join('')+R(-16,-37,30,8,'#FFCB4D',2))+
   T(dx-6*s,dy-12*s,s,R(-6,-18,12,18,'#B8A4F4',3)+SL('M-3 -18 l-2 -14 M1 -18 l1 -16 M4 -18 l3 -12','#FFCB4D',2.4)+C(-5,-32,1.6,'#FF8FB8')+C(2,-34,1.6,'#FF8FB8')+C(7,-30,1.6,'#FF8FB8'))+
   stickerSheet(dx+34*s,dy-18*s,s*1.1)+bottle(dx+70*s,dy-12*s,s*1.2)+alarm(dx+dw/2-40*s,dy-12*s,s*1.1)+T(dx+dw/2-84*s,dy-14*s,s,pcase(0,0,0));
  d+=deskChair(dx+20*s,dy+92*s,s*1.4,'#B8A4F4');
  // 椅子上的書包（打開，正在整理）
  d+=schoolBag(X(.68,.74),fy+64*s,s*1.6,'#FF8FB8',true)+T(X(.6,.62),fy+66*s,s,R(-10,-4,20,4,'#E8E0F0',1)+R(-8,-8,16,4,'#7EC6F0',1));
  // 地毯＋睡覺的小貓
  d+=E(X(.5,.5),H*(Pp?.9:.93),220*s,26*s,'#D8CCFA',' opacity=".7"')+E(X(.5,.5),H*(Pp?.9:.93),190*s,18*s,'none',' stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 6" opacity=".7"');
  d+=sleepCat(X(.14,.14),H*(Pp?.94:.95),s*1.5,'#F4C890');
  return d},
 /* 63 下課十分鐘：操場和走廊（溜滑梯排隊、盪鞦韆、跳格子、飲水機、大樹落葉、麻雀） */
 playground91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.46:.5);let d=skyBG(W,H,'#94D2F6','#EEF8FF');
  d+=sunAt(X(.12,.12),H*(Pp?.06:.1),s)+clouds(W,H,s,631,5,.03,.18)+birds(X(.62,.6),H*.1,s,'#7A8AB8');
  // 走廊大樓（兩層，有欄杆、柱子、樓梯）
  const bx=X(.3,.4),bw=(Pp?360:560)*s,bh=118*s,by=gy+4*s;d+=shd(bx,by+2*s,bw/2+10*s,6*s)+R(bx-bw/2,by-bh,bw,bh,'#FFF2DE',3*s)+P(`M${n(bx-bw/2-12*s)} ${n(by-bh+2*s)} L${n(bx-bw/2+10*s)} ${n(by-bh-18*s)} H${n(bx+bw/2-10*s)} L${n(bx+bw/2+12*s)} ${n(by-bh+2*s)}Z`,'#E07A5A');
  for(let f=0;f<2;f++){const fy=by-bh+f*58*s;d+=R(bx-bw/2,fy+10*s,bw,40*s,'#FFE2C8');for(let x=bx-bw/2+16*s,i=0;x<bx+bw/2-30*s;x+=56*s,i++)d+=R(x,fy+16*s,22*s,32*s,['#FF9A8A','#7EC6F0','#8ED27A','#FFCB4D'][(i+f)%4],3*s)+C(x+18*s,fy+33*s,1.6*s,'#FFFFFF')+R(x+28*s,fy+18*s,20*s,16*s,'#BFE6FA',2*s);
   d+=R(bx-bw/2,fy+50*s,bw,4*s,'#E8896A')+R(bx-bw/2,fy+38*s,bw,3*s,'#FFFFFF');for(let x=bx-bw/2;x<bx+bw/2;x+=12*s)d+=R(x,fy+38*s,2*s,12*s,'#FFFFFF')}
  for(let x=bx-bw/2;x<=bx+bw/2;x+=bw/6)d+=R(x-3*s,by-bh,6*s,bh,'#F6DCC0');
  d+=T(bx-bw/2+bw/6,by-bh+28*s,s,C(0,0,7,'#FFCB4D')+C(0,0,4,'#F2B020')+C(-2,-2,1.4,'#FFFFFF'));
  // 走廊上慢慢走的小朋友（全身）

  // 樓梯（右邊，有扶手）
  const stx=bx+bw/2;d+=[0,1,2,3,4,5,6].map(i=>R(stx+i*8*s,by-(i+1)*8*s,12*s,(i+1)*8*s,i%2?'#E8D8C8':'#F2E4D4',1)).join('')+SL(`M${n(stx+4*s)} ${n(by-14*s)} L${n(stx+60*s)} ${n(by-70*s)}`,'#9A88E0',2.4*s);
  d+=groundB(W,H,gy,'#A8DC8A','#8ECC72')+grassTex(W,H,gy,s,632,'#6DB85E');
  d+=R(-400,gy,W+800,10*s,'#E8DCC8')+fountain(bx-bw/2+bw*.36,gy+8*s,s*1.2)+kid(bx-bw/2+bw*.36+18*s,gy+14*s,s*.8,'bunny','#FFFFFF',{bag:'',walk:false})+kid(bx+bw*.14,gy+12*s,s*.8,'cat','#F4D8A8',{bag:'',dl:8,du:30})+kid(bx+bw*.3,gy+14*s,s*.8,'bear','#C8A884',{bag:'',dl:3,du:24});
  // 跑道（紅色 PU、白線）
  d+=P(`M-400 ${n(gy+30*s)} Q${n(W/2)} ${n(gy+4*s)} ${n(W+400)} ${n(gy+30*s)} V${n(gy+64*s)} Q${n(W/2)} ${n(gy+38*s)} -400 ${n(gy+64*s)}Z`,'#F2A084')+[0,1,2].map(i=>SL(`M-400 ${n(gy+38*s+i*9*s)} Q${n(W/2)} ${n(gy+12*s+i*9*s)} ${n(W+400)} ${n(gy+38*s+i*9*s)}`,'#FFFFFF',1.4*s,' opacity=".85"')).join('');
  // 大樹（左），落葉
  d+=bigTree(X(.03,.06),gy+40*s,s*1.05,'#5DB866')+leaves(X(.03,.06),gy-70*s,s,6,633);
  // 盪鞦韆（左邊）、溜滑梯（右邊），排隊的小朋友
  d+=swingSet(X(.16,.2),gy+120*s,s*(Pp?.9:1),'#F4E0C8');
  const slx=X(.72,.68),sly=gy+130*s;d+=slide(slx,sly,s*(Pp?.9:1));
  d+=kid(slx-74*s,sly+4*s,s*.95,'cat','#C8C0D8',{walk:false})+kid(slx-100*s,sly+8*s,s*.95,'bunny','#F4E0C8',{walk:false,bag:'#7EC6F0'})+kid(slx-126*s,sly+12*s,s*.95,'bear','#E8B88A',{walk:false,bag:'#8ED27A'});
  d+=T(slx+34*s,sly-58*s,s*1.5,`<g transform="rotate(30)">${E(0,-6,6,6,'#FFE4D4')+C(0,-16,6.4,'#FFC8A0')+C(-4,-21,2.4,'#FFC8A0')+C(4,-21,2.4,'#FFC8A0')+C(-2.2,-16.6,.9,'#2A1E36')+C(2.2,-16.6,.9,'#2A1E36')+cheek(-3.6,-14,1.2,.7)+cheek(3.6,-14,1.2,.7)+P('M-6.4 -20 Q0 -26 6.4 -20Z','#FFD84A')+SL('M2 -2 l8 0 M2 2 l8 0','#FFC8A0',2.4)+openM(0,-13,1.8,1.6)}</g>`);
  d+=sandbox(X(.3,.18),gy+150*s,s*(Pp?.9:1.1))+kid(X(.3,.18)-30*s,gy+150*s,s*.9,'bunny','#F4E0C8',{walk:false,bag:''});
  // 跳格子（粉筆）＋沙包、麻雀、蝴蝶
  d+=hopGrid(X(.44,.5),H*(Pp?.96:.97),s*1.5);
  d+=sparrow(X(.56,.82),gy+96*s,s*1.4,.2)+sparrow(X(.6,.9),gy+104*s,s*1.2,.9)+sparrow(X(.3,.3),gy+150*s,s*1.3,.5);
  d+=butterfly(X(.36,.3),gy+40*s,s,'#FFB8CC',2)+butterfly(X(.86,.9),gy-30*s,s,'#FFE08A',4);
  return d+fgC(W,H,s,'#5DAA5A',['#FF9AB8','#FFFFFF','#FFCB4D'])},
 /* 64 營養午餐小幫手：教室（黑板、窗戶、打菜桌和熱湯、戴白帽口罩的小幫手、課桌上的餐盤、角落的倉鼠籠） */
 lunch91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.52:.58);let d=wallBG(W,H,'#FFF8EC','#FFF0DC');
  d+=R(-400,fy-40*s,W+800,40*s,'#C8EAD8')+R(-400,fy-42*s,W+800,4*s,'#FFFFFF',0,' opacity=".7"');
  // 地板（淺色磁磚）
  const g=uid('tl');d+=`<defs>${lg(g,[[0,'#EEE8DA'],[1,'#DDD4C2']])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);for(let x=-400;x<W+400;x+=48*s)d+=SL(`M${n(x)} ${n(fy)} L${n(W/2+(x-W/2)*1.6)} ${n(H+10)}`,'#D2C8B4',1*s,' opacity=".7"');for(let y=fy+20*s,k=1;y<H;y+=16*s*k,k+=.4)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,'#D2C8B4',1*s,' opacity=".7"');
  d+=tubeLight(X(.3,.25),H*.01,s)+tubeLight(X(.7,.75),H*.01,s)+ceilingFan(X(.38,.3),-4*s,s*1.1)+ceilingFan(X(.62,.7),-4*s,s*1.1)+board(X(.48,.24),fy-74*s,s*(Pp?.8:.9));
  d+=chalkboard(X(.17,.26),H*(Pp?.24:.34),s*(Pp?.9:1),190,100)+wallClock(X(.5,.74),H*(Pp?.05:.09),s*1.1,12,0);
  // 窗戶（白天）＋窗簾、窗台的盆栽
  const w1=X(.74,.5),w2=X(.92,.86),wy=H*(Pp?.38:.4);d+=windowV(w1,wy,s,false,110,96)+curtains(w1,wy,s,110,96,'#B8E4C8')+windowV(w2,wy,s,false,110,96)+curtains(w2,wy,s,110,96,'#B8E4C8')+
   birds(w1-20*s,wy-70*s,s*.6,'#7A8AB8')+plantPot(w1-36*s,wy+8*s,s*.9)+plantPot(w2+30*s,wy+8*s,s*.9,'#7EC6F0');
  // 後面的書包櫃、倉鼠豆豆的籠子
  d+=cubbies(X(.48,.24),fy,s*(Pp?.8:.9),6,641)+R(X(.92,.84)-44*s,fy-36*s,88*s,36*s,'#E8C090',3*s)+hamCage(X(.92,.84),fy-36*s,s*(Pp?1:1.2));
  // 打菜桌：飯桶、湯桶（熱氣）、菜盤；兩位小幫手（白帽、口罩、圍裙）
  const tx=X(.24,.3),ty=fy+70*s;d+=shd(tx,ty+46*s,120*s,6*s)+R(tx-118*s,ty-8*s,236*s,10*s,'#E8C090',3*s)+R(tx-112*s,ty+2*s,224*s,44*s,'#F2D8B0',2*s)+R(tx-112*s,ty+2*s,224*s,6*s,'#D8B888')+
   souppot(tx-70*s,ty-8*s,s,'#FFFFFF')+souppot(tx+70*s,ty-8*s,s,'#FFD27A')+tray(tx,ty-8*s,s,C(-14,-14,5,'#8ED27A')+C(-4,-15,5,'#6CC46A')+C(8,-14,5,'#FFB84A')+C(16,-15,4,'#FF8A80'));
  d+=helperKid(tx-150*s,ty+50*s,s*1.3,'#F4E0C8','bunny')+helperKid(tx+150*s,ty+52*s,s*1.3,'#D8703E','bear');
  // 課桌（餐盤、水杯）
  d+=desk(X(.62,.36),fy+64*s,s*1.1,{tray:1})+desk(X(.84,.78),fy+60*s,s*1.1,{tray:1,cup:1})+desk(X(.5,.62),fy+124*s,s*1.25,{tray:1,cup:1})+chairB(X(.62,.36)-4*s,fy+92*s,s,'#7EC6F0')+chairB(X(.84,.78)-4*s,fy+88*s,s,'#FFCB4D')+desk(X(.73,.9),fy+104*s,s*1.15,{tray:1})+chairB(X(.73,.9)-4*s,fy+134*s,s*1.1,'#FF9AB8')+
   T(tx-100*s,ty+50*s,s,R(-14,-22,28,22,'#7EC6F0',4)+R(-16,-24,32,5,'#5AAEE0',2)+R(-8,-30,6,8,'#FFFFFF',1)+R(2,-28,6,6,'#E4E8F0',1));
  // 排隊拿午餐的小朋友（全身、捧著餐盤，不推擠）
  [[.08,.1,'bunny','#FFFFFF'],[.17,.24,'cat','#F4D8A8'],[.26,.38,'bear','#C8A884']].forEach(([a,b,k,c],i)=>{const qx=X(a,b),qy=H*(Pp?.86:.95);d+=kid(qx,qy,s*1.05,k,c,{bag:'',hat:'',walk:false})+T(qx,qy-24*s,s*1.6,R(-9,-2,18,4,'#E4E8F0',1.4)+C(-4,-3,2.4,'#FFFFFF')+C(2,-3,2,'#8ED27A'))});
  d+=butterfly(w2,wy-30*s,s*.7,'#FFE08A',2);
  return d},
 /* 65 開學典禮：禮堂（舞台布幕、沒有字的歡迎布條、氣球、聚光燈、彩色紙花、講台和花、一排排椅子） */
 hall91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const sy=H*(Pp?.46:.56);let d=wallBG(W,H,'#FFF2F6','#FFE6EE')+wallDots(W,0,sy,s,651,'#FFC8DC');
  d+=spotlight(X(.3,.3),-10*s,s,'#FFF6C8',-14)+spotlight(X(.7,.7),-10*s,s,'#FFF6C8',14);
  // 舞台
  d+=R(X(.06,.02),sy-12*s,W*(Pp?.96:.88),12*s,'#E8C090')+R(X(.06,.02),sy,W*(Pp?.96:.88),34*s,'#C8925A')+R(X(.06,.02),sy,W*(Pp?.96:.88),5*s,'#E8B87A')+[0,1,2].map(i=>R(W*.44-i*8*s,sy+34*s+i*10*s,W*.12+i*16*s,10*s,i%2?'#D8A870':'#E8C090',2)).join('');
  d+=stageBack(W*.5,sy-12*s,s*(Pp?.9:1.1))+pianoS(X(.24,.14),sy-12*s,s*1.2)+flowerRowS(X(.14,.06),X(.86,.94),sy+30*s,s*1.1);
  d+=stageCurtain(W,H,s,H*(Pp?.06:.08),sy-H*(Pp?.06:.08)-12*s,'#B86AD8');
  d+=banner(W*.5,H*(Pp?.12:.15),s*(Pp?.9:1),Pp?260:320);
  d+=podium(X(.62,.72),sy-12*s,s*1.1)+plantPot(X(.3,.18),sy-12*s,s*1.4,'#B8A4F4')+plantPot(X(.7,.86),sy-12*s,s*1.4,'#FF9AB8');
  // 氣球、彩旗
  d+=balloons(X(.1,.08),sy+10*s,s*1.3,['#FF8A80','#FFCB4D','#7EC6F0','#B8A4F4'],0)+balloons(X(.92,.92),sy+6*s,s*1.3,['#8ED27A','#FF9AB8','#FFCB4D','#7EC6F0'],1.4);
  d+=bunting(-400,H*.04,W*.34,H*(Pp?.02:.03),30*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'])+bunting(W*.66,H*(Pp?.02:.03),W+400,H*.04,30*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#7EC6F0']);
  d+=floorWood(W,H,sy+64*s,s,'#F2D4A8','#E0B882');
  // 從側門走進來的朋友（全身、拿小花）
  d+=kid(X(.04,.06),sy+110*s,s*1.1,'bunny','#FFFFFF',{bag:'',hat:'',du:20})+kid(X(.12,.16),sy+120*s,s*1.1,'cat','#F4D8A8',{bag:'',hat:'',dl:6,du:22});
  // 一排排椅子（背面，空的；有的綁了氣球）
  const rows=Pp?[[.64,5,.12],[.76,5,.06]]:[[.8,6,.14],[.95,6,.1]];rows.forEach(([ry,k,x0],j)=>{for(let i=0;i<k;i++){const cx=W*(x0+i*(Pp?.17:.1)),cy=H*ry;d+=chairB(cx,cy,s*(1.6+j*.25),['#B8A4F4','#FF9AB8','#7EC6F0','#FFCB4D'][(i+j)%4]);if((i+j)%3===0)d+=balloons(cx,cy-34*s,s*.5,[['#FF8A80','#FFCB4D','#8ED27A'][i%3]],i*.7)}});
  d+=confetti(W,H,s,46,652)+sparks(X(.5,.5),H*(Pp?.24:.3),s*1.4,8);
  return d}
};
