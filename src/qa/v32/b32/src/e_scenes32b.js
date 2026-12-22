/* ---- e_scenes32b：第 67～70 章主場景（律動教室、點心餐桌、家裡浴室、晚上的房間） ---- */
// 律動教室的東西：鏡子牆＋扶手、肋木、彩色軟墊、呼拉圈、彩帶棒、小平衡木、球
const mirrorWall=(x1,x2,y1,y2,s)=>{const g=uid('mr');let d=`<defs>${lg(g,[[0,'#DDF0FA'],[.5,'#F2FAFF'],[1,'#CDE6F4']],1,1)}</defs>`+R(x1-6*s,y1-6*s,x2-x1+12*s,y2-y1+12*s,'#E8D8C8',4*s)+R(x1,y1,x2-x1,y2-y1,`url(#${g})`,2*s);
 for(let x=x1+70*s;x<x2;x+=110*s)d+=SL(`M${n(x)} ${n(y1)} V${n(y2)}`,'#FFFFFF',2*s,' opacity=".8"');
 for(let x=x1+20*s;x<x2;x+=110*s)d+=P(`M${n(x)} ${n(y2)} L${n(x+26*s)} ${n(y1)} L${n(x+40*s)} ${n(y1)} L${n(x+14*s)} ${n(y2)}Z`,'#FFFFFF',' opacity=".45"');
 const by=y2-26*s;d+=R(x1-10*s,by,x2-x1+20*s,6*s,'#D8A86E',3*s)+R(x1-10*s,by,x2-x1+20*s,2*s,'#F2D2A2',1*s);for(let x=x1+20*s;x<x2;x+=130*s)d+=R(x-2*s,by,4*s,26*s,'#C8925A',1*s);return d};
const wallBars=(x,y,s,h=170)=>T(x,y,s,shd(0,2,30,4)+R(-28,-h,7,h,'#D8A86E',3)+R(21,-h,7,h,'#D8A86E',3)+Array.from({length:9},(_,i)=>R(-22,-h+14+i*((h-24)/8),44,4.4,i%2?'#F2C890':'#E8B878',2)).join('')+hi(-25,-h+20,1.6,30,.35));
const gymMat=(x,y,s,w,c)=>T(x,y,s,P(`M${-w/2} 0 L${-w/2+12} -26 H${w/2-12} L${w/2} 0Z`,c)+P(`M${-w/2} 0 H${w/2} V6 H${-w/2}Z`,dk(c,.14))+SL(`M${-w/2+16} -13 H${w/2-16}`,'#FFFFFF',1.4,' opacity=".5" stroke-dasharray="4 4"'));
const hoop=(x,y,s,c,rot=0)=>T(x,y,s,`<g transform="rotate(${rot})">${E(0,-24,18,24,'none',` stroke="${dk(c,.12)}" stroke-width="5.6"`)+E(0,-24,18,24,'none',` stroke="${c}" stroke-width="4"`)+SL('M-12 -42 Q-17 -32 -17 -20','#FFFFFF',1.4,' opacity=".6"')}</g>`);
const ballS=(x,y,s,c1,c2,bob)=>`<g${bob?` class="rd4bob" style="animation-duration:${bob}s"`:''}>${T(x,y,s,shd(0,2,11,2)+C(0,-10,10,c1)+P('M-10 -10 Q0 -4 10 -10 Q0 -16 -10 -10Z',c2)+hi(-4,-15,3,1.6,.6))}</g>`;
const ribbonStick=(x,y,s,c)=>T(x,y,s,SL('M0 0 L-8 -40','#C8925A',2.4)+`<g class="a32xlf" style="transform-box:view-box;transform-origin:-8px -40px;animation-duration:2.6s">${SL('M-8 -40 Q8 -56 -2 -66 Q-14 -76 4 -90 Q16 -98 8 -110',c,4)}</g>`);
const beamLow=(x,y,s)=>T(x,y,s,shd(0,2,60,4)+R(-58,-16,116,8,'#F2C890',3)+R(-58,-16,116,3,'#FFE2B8',2)+R(-48,-8,8,8,'#C8925A',1)+R(40,-8,8,8,'#C8925A',1));
const speaker=(x,y,s)=>T(x,y,s,shd(0,1,14,2)+R(-13,-36,26,36,'#8A84C8',4)+C(0,-24,7,'#5A5498')+C(0,-24,3,'#B8B4E8')+C(0,-8,4,'#5A5498'));
// 點心：長桌（格子桌巾）、餐盤、杯子、湯鍋、圖片菜單、飲水機、洗手台
const plateFood=(x,y,s,k)=>T(x,y,s,E(0,0,16,5,'#E8E4F0')+E(0,-1,14,4,'#FFFFFF')+[()=>E(-4,-3,6,3,'#FFFFFF')+E(-4,-3.6,5,2.4,'#F6F2E8')+C(5,-3,2.6,'#6CC46A')+C(8,-2,2,'#5DAA5A'),()=>C(-5,-3,3,'#FF6A5A')+C(0,-3.4,3,'#FFCB4D')+C(5,-3,3,'#8ED27A'),()=>E(-3,-3,5,2.6,'#F6F2E8')+P('M2 -2 Q6 -8 10 -2Z','#FFB84A')+C(-6,-4,1.6,'#FF8A80')][k%3]());
const cupW=(x,y,s,c)=>T(x,y,s,P('M-4 0 L-5 -11 H5 L4 0Z',c,' opacity=".9"')+R(-4.4,-8,8.8,6,'#9AD8F6',1,' opacity=".9"')+hi(-2.4,-8,.8,2.6,.6));
const longTable=(x1,x2,y,s)=>{const g=uid('tc');let d=`<defs><pattern id="${g}" width="${n(16*s)}" height="${n(16*s)}" patternUnits="userSpaceOnUse"><rect width="${n(16*s)}" height="${n(16*s)}" fill="#FFFFFF"/><rect width="${n(8*s)}" height="${n(16*s)}" fill="#FF8A80" opacity=".5"/><rect width="${n(16*s)}" height="${n(8*s)}" fill="#FF8A80" opacity=".5"/></pattern></defs>`;
 d+=E((x1+x2)/2,y+40*s,(x2-x1)/2+16*s,8*s,'#3A2A5A',' opacity=".12"')+R(x1+10*s,y,8*s,40*s,'#C8925A')+R(x2-18*s,y,8*s,40*s,'#C8925A')+P(`M${n(x1-8*s)} ${n(y-14*s)} H${n(x2+8*s)} L${n(x2+14*s)} ${n(y+14*s)} H${n(x1-14*s)}Z`,`url(#${g})`)+R(x1-14*s,y+12*s,x2-x1+28*s,4*s,'#F2B8B0',1);
 return d};
const soupPot=(x,y,s)=>T(x,y,s,shd(0,2,24,3)+R(-26,-20,52,20,'#F2D2A2',3)+R(-22,-4,6,4,'#C8925A')+R(16,-4,6,4,'#C8925A')+R(-14,-40,28,20,'#FF9A8A',6)+E(0,-40,15,4,'#E87A6A')+R(-18,-36,4,4,'#E87A6A',2)+R(14,-36,4,4,'#E87A6A',2)+C(0,-45,2.4,'#FFFFFF')+
 [0,1,2].map(i=>`<g class="rd4up" style="animation-duration:6s;animation-delay:-${i*2}s">${SL(`M${-6+i*6} -48 q-4 -6 0 -12 q4 -6 0 -12`,'#FFFFFF',2.4,' opacity=".8"')}</g>`).join(''));
const menuBoard=(x,y,s)=>T(x,y,s,R(-70,-58,140,82,'#C8925A',6)+R(-64,-52,128,70,'#FFF8EC',4)+[[-40,-30,0],[0,-30,1],[40,-30,2],[-40,2,3],[0,2,4],[40,2,5]].map(([a,b,k])=>C(a,b,12,['#FFE6CC','#E6F8E0','#FFE0E8','#E0F2FF','#FFF2C8','#F0E6FF'][k])+[
 ()=>E(a,b+3,8,4,'#E8E0F2')+E(a,b,7,5,'#FFFFFF'),()=>C(a-3,b-2,4,'#6CC46A')+C(a+3,b-3,4,'#5DAA5A')+R(a-1,b,2,6,'#8ED27A'),()=>C(a,b,6,'#FF6A5A')+SL(`M${a} ${b-6} q2 -3 4 -2`,'#5DAA5A',1.4),
 ()=>R(a-4,b-6,8,12,'#FFFFFF',2)+R(a-4,b-1,8,7,'#9AD8F6',2),()=>E(a,b+2,7,4,'#F6E8C8')+P(`M${a-6} ${b+1} Q${a} ${b-8} ${a+6} ${b+1}Z`,'#FFB84A'),()=>C(a-3,b,3,'#B88AE8')+C(a+2,b-2,3,'#A07AD8')+C(a+1,b+3,3,'#B88AE8')][k]()).join(''));
const dispenser=(x,y,s)=>T(x,y,s,shd(0,2,18,3)+R(-16,-58,32,58,'#E8F4FA',5)+R(-12,-96,24,38,'#BFE6FA',8)+R(-12,-80,24,22,'#7EC6F0',4,' opacity=".7"')+hi(-6,-88,2,6,.6)+R(-6,-44,12,8,'#5AAEE0',2)+R(-2,-36,4,6,'#5AAEE0',1)+`<g class="a32xdrip">${E(0,-28,1.4,2,'#7EC6F0')}</g>`+R(-10,-14,20,4,'#C8D8E8',2));
const sinkWall=(x,y,s)=>T(x,y,s,shd(0,2,26,3)+R(-26,-36,52,10,'#FFFFFF',4)+P('M-24 -26 H24 Q20 -6 0 -4 Q-20 -6 -24 -26Z','#F2F6FA')+R(-3,-56,6,20,'#C8CCDC',2)+R(-3,-56,14,5,'#C8CCDC',2)+R(-6,-4,12,22,'#E8ECF2',2)+
 E(-14,-38,5,3,'#FF9AB8')+hi(-15,-39,2,1,.6)+R(-60,-70,30,4,'#C8925A',2)+[-56,-44].map((a,i)=>R(a,-66,10,24,['#8ED27A','#FFCB4D'][i],2)).join('')+R(30,-96,40,44,'#E8F4FA',6)+R(33,-93,34,38,'#D4ECF8',4)+hi(42,-86,5,8,.5,20));
// 浴室：磁磚牆、浴缸（泡泡、小鴨）、淋浴簾、洗手台和圓鏡、牙刷杯、毛巾架、小窗、踏墊
const tileWall=(W,H,fy,s)=>{const g=uid('tl');let d=`<defs>${lg(g,[[0,'#E6F6FA'],[1,'#D2EEF4']])}</defs>`+R(-400,-10,W+800,fy+10,`url(#${g})`);
 for(let y=fy;y>-10;y-=26*s)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,'#FFFFFF',1.4*s,' opacity=".9"');for(let x=-400;x<W+400;x+=26*s)d+=SL(`M${n(x)} -10 V${n(fy)}`,'#FFFFFF',1.4*s,' opacity=".9"');
 const by=fy-78*s;d+=R(-400,by,W+800,26*s,'#FFE6EE');for(let x=-400,i=0;x<W+400;x+=26*s,i++)d+=i%2?P(star5(x+13*s,by+13*s,5*s),'#FFFFFF',' opacity=".9"'):C(x+13*s,by+13*s,4*s,'#BFE6FA');
 return d+R(-400,fy-6*s,W+800,6*s,'#C8E4EE')};
const floorTiles=(W,H,fy,s)=>{const g=uid('ft');let d=`<defs>${lg(g,[[0,'#F4F0FA'],[1,'#E4DEF0']])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);
 const vx=W/2,vy=fy-H*.9;for(let i=0;i<=24;i++){const xb=-400+(W+800)*i/24;const xt=vx+(xb-vx)*((fy-vy)/(H+10-vy));d+=SL(`M${n(xt)} ${n(fy)} L${n(xb)} ${n(H+10)}`,'#FFFFFF',1.2*s,' opacity=".9"')}
 for(let k=1;k<7;k++){const y=fy+(H-fy)*(k/7)*(k/7)*1.1;d+=SL(`M-400 ${n(y)} H${n(W+400)}`,'#FFFFFF',1.2*s,' opacity=".9"')}return d};
const bubC=(x,y,r,dl=0,rise)=>`<g${rise?` class="a32xbub" style="animation-delay:-${dl}s;animation-duration:${(5+dl%3).toFixed(1)}s"`:''}>${C(x,y,r,'#FFFFFF',' opacity=".85" stroke="#B8E0F2" stroke-width=".8"')+C(x-r*.35,y-r*.35,r*.28,'#FFFFFF')}</g>`;
const duckT=(x,y,s,dl=0)=>`<g class="rd4bob" style="animation-duration:3.2s;animation-delay:-${dl}s">${T(x,y,s,E(0,-6,9,6,'#FFD84A')+C(6,-13,5,'#FFD84A')+P('M10 -13 l5 1 l-5 2z','#FF9A4A')+C(7,-14.4,.9,'#2A1E36')+E(-3,-6,4,2.4,'#FFE88A')+hi(4,-16,1.6,.9,.6))}</g>`;
const bathtub=(x,y,s)=>{let d=shd(0,4,96,6)+[-70,70].map(a=>P(`M${a-6} 0 Q${a} -10 ${a+6} 0Z`,'#C8B8E0')).join('')+P('M-90 -70 H90 Q92 -10 60 -4 H-60 Q-92 -10 -90 -70Z','#FFFFFF')+P('M-84 -66 H84 Q84 -40 70 -30 H-70 Q-84 -40 -84 -66Z','#EAF6FC');
 d+=P('M-84 -62 Q-40 -70 0 -62 Q40 -70 84 -62 V-56 H-84Z','#BFE6FA',' opacity=".9"')+R(-94,-74,188,8,'#F4F0FA',4)+hi(-60,-30,20,4,.4);
 const r=rng(691);let b='';for(let i=0;i<22;i++)b+=bubC(-80+r()*160,-74-r()*14,(3+r()*5),0,false);d+=b;
 d+=duckT(-30,-70,1.3,0)+duckT(36,-72,1,1.4)+[0,1,2,3,4,5].map(i=>bubC(-60+i*24,-90-(i%2)*8,(3+i%3),i*1.1,true)).join('');
 return T(x,y,s,d)};
const showerSet=(x,y,s)=>T(x,y,s,R(-2,-200,4,90,'#C8CCDC',2)+R(-2,-200,30,4,'#C8CCDC',2)+E(30,-194,10,4,'#B8BCD0')+[0,1,2].map(i=>`<g class="a32xdrip" style="animation-delay:-${i}s">${E(24+i*6,-186,1,1.8,'#9AD8F6')}</g>`).join('')+
 R(-120,-226,250,4,'#D8D2E8',2)+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:0% 0%;animation-duration:7s">${P('M-118 -222 Q-110 -150 -120 -80 H-86 Q-80 -150 -90 -222Z','#FFD8E6')+[-112,-104,-96].map(a=>SL(`M${a} -220 Q${a+3} -150 ${a-2} -84`,'#FFFFFF',1.4,' opacity=".6"')).join('')+[[-108,-180],[-100,-130],[-110,-110]].map(([a,b])=>C(a,b,3,'#FFFFFF',' opacity=".8"')).join('')}</g>`);
const roundMirror=(x,y,s)=>T(x,y,s,C(0,0,34,'#F2D8B8')+C(0,0,29,'#DDF2FA')+P('M-18 -14 L-6 -24 L-2 -20 L-14 -10Z','#FFFFFF',' opacity=".7"')+P('M6 14 L16 6 L18 9 L8 17Z','#FFFFFF',' opacity=".5"')+R(-30,-36,60,4,'#E8C8A0',2,' opacity="0"'));
const brushCup=(x,y,s)=>T(x,y,s,R(-6,-12,12,12,'#B8A4F4',3)+R(-4,-26,2.6,16,'#FF9AB8',1.2)+R(-4.6,-30,3.8,5,'#FFFFFF',1)+R(1.4,-24,2.6,14,'#7EC6F0',1.2)+R(.8,-28,3.8,5,'#FFFFFF',1)+hi(-3,-8,1,3,.5));
const pasteTube=(x,y,s)=>T(x,y,s,P('M-12 -2 L8 -5 L10 1 L-12 2Z','#FFFFFF')+R(8,-5,5,6,'#7EC6F0',1)+SL('M-8 -1 H4','#7EC6F0',1.4));
const towelRack=(x,y,s)=>T(x,y,s,R(-40,-2,80,4,'#C8CCDC',2)+C(-40,0,3,'#B8BCD0')+C(40,0,3,'#B8BCD0')+[[-24,'#FFB8CC','#FFFFFF'],[6,'#BFE6FA','#FFFFFF'],[28,'#FFE08A','#FFFFFF']].map(([a,c1,c2],i)=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:${(5+i).toFixed(1)}s">${R(a-12,0,24,58-i*8,c1,3)+R(a-12,40-i*8,24,6,c2,1)+R(a-12,48-i*8,24,3,c2,1)}</g>`).join(''));
const smallWindow=(x,y,s)=>T(x,y,s,R(-34,-30,68,60,'#FFFFFF',5)+R(-28,-24,56,48,'#E4F4FF',3)+SL('M0 -24 V24 M-28 0 H28','#FFFFFF',3)+P('M-28 -24 L-8 -24 L-28 -4Z','#FFFFFF',' opacity=".55"')+R(-38,28,76,6,'#F2ECF8',3)+T(18,28,.9,plantPot(0,0,1.2,'#FF9AB8')));
const bathMat=(x,y,s)=>T(x,y,s,E(0,0,50,12,'#FFC8DA')+E(0,-1,44,9,'#FFDDE8')+[-30,-15,0,15,30].map(a=>C(a,0,2.4,'#FFFFFF',' opacity=".8"')).join(''));
const stoolS=(x,y,s)=>T(x,y,s,shd(0,2,18,3)+R(-18,-24,36,8,'#8ED27A',4)+R(-14,-16,6,16,'#6CB86A',2)+R(8,-16,6,16,'#6CB86A',2));
const basket=(x,y,s)=>T(x,y,s,shd(0,2,22,3)+P('M-20 0 L-24 -36 H24 L20 0Z','#E8C890')+[-28,-20,-12].map(b=>SL(`M-23 ${b} H23`,'#C8A068',1.6)).join('')+P('M-18 -36 Q-10 -46 0 -40 Q10 -48 18 -36Z','#BFE6FA'));
// 晚上的房間：小床（星星被子）、床頭櫃和小夜燈（暖暖的光）、身高尺（亮的格子）、書架、星星吊飾、圓地毯、拖鞋
const bedS=(x,y,s)=>T(x,y,s,shd(0,4,96,6)+R(-96,-96,16,96,'#C8925A',5)+P('M-96 -96 Q-88 -120 -80 -96Z','#C8925A')+P(star5(-88,-78,6),'#FFE08A',' opacity=".9"')+R(-90,-46,182,22,'#E8B878',4)+R(84,-60,10,60,'#C8925A',4)+R(-86,-30,8,30,'#B07E4A')+R(78,-30,8,30,'#B07E4A')+
 E(-58,-56,26,12,'#FFFFFF')+E(-58,-58,22,8,'#F4F0FF')+P('M-34 -64 Q20 -74 88 -60 L88 -40 Q20 -36 -40 -40Z','#9EC2F2')+P('M-34 -64 Q20 -74 88 -60 L88 -54 Q20 -66 -34 -58Z','#BFD8FA')+
 [[-10,-54],[16,-58],[44,-54],[70,-56],[2,-46],[32,-46],[60,-46]].map(([a,b],i)=>P(star5(a,b,i%2?2.6:3.4),'#FFE07A')).join('')+SL('M-38 -41 Q20 -36 88 -42','#FFFFFF',2,' opacity=".7"')+
 T(-62,-66,.55,E(0,-8,10,9,'#FFFFFF')+E(-5,-26,3,9,'#FFFFFF')+E(5,-26,3,9,'#FFFFFF')+E(-5,-26,1.4,6,'#FFC8D4')+E(5,-26,1.4,6,'#FFC8D4')+C(0,-16,8,'#FFFFFF')+SL('M-4 -16 q2 2 4 0 M1 -16 q2 2 4 0','#3A2A4A',.8)+cheek(-4,-12,1.6,.6)+cheek(4,-12,1.6,.6)));
const nightLamp=(x,y,s)=>{const g=uid('nl');return T(x,y,s,`<defs>${rg(g,[[0,'#FFF2B8',.85],[.45,'#FFE08A',.32],[1,'#FFE08A',0]],.5,.5,.5)}</defs>`+`<g class="a32xglow">${C(0,-70,110,`url(#${g})`)}</g>`+shd(0,2,34,4)+R(-32,-46,64,46,'#C8925A',4)+R(-28,-40,56,16,'#E8B878',3)+C(0,-32,2,'#8A5E3A')+R(-28,-20,56,16,'#E8B878',3)+C(0,-12,2,'#8A5E3A')+
 R(-4,-62,8,16,'#FFFFFF',2)+P('M-18 -62 Q-18 -84 0 -86 Q18 -84 18 -62Z','#FFE6A0')+P('M-18 -62 Q-18 -84 0 -86 Q-8 -78 -10 -62Z','#FFF6D0')+C(-7,-74,2,'#FFFFFF',' opacity=".8"')+C(5,-70,2.4,'#FFD06A',' opacity=".8"')+
 R(10,-54,16,8,'#7EC6F0',2)+R(12,-58,12,4,'#FF9AB8',2)+T(-20,-46,1,C(0,-8,8,'#FFFFFF')+C(0,-8,6,'#F4F0FF')+SL('M0 -8 V-12 M0 -8 L3 -6','#5A5A8A',1)+C(-5,-15,2,'#FF9AB8')+C(5,-15,2,'#FF9AB8')))};
const heightRuler=(x,y,s,lit=3)=>{const cols=['#FF9AA8','#FFB878','#FFE07A','#9ADE8A','#7EC6F0','#B8A4F4'];let d=R(-16,-190,32,190,'#FFF6E0',6)+R(-16,-190,32,190,'none',6,' stroke="#E8D2A8" stroke-width="2"');
 for(let i=0;i<6;i++){const y0=-30*(i+1)-4;const on=i<lit;d+=(on?`<g class="a32xglow" style="animation-delay:-${i*.6}s">${R(-20,y0-2,40,30,cols[i],5,' opacity=".35"')}</g>`:'')+R(-10,y0,20,26,on?cols[i]:'#EDE6F4',4)+(on?P(star5(0,y0+13,5),'#FFFFFF',' opacity=".9"'):'')}
 for(let t=0;t<180;t+=10)d+=R(10,-t-6,t%30?4:6,1.4,'#C8A878',.6);return T(x,y,s,d+T(0,-196,1,C(0,0,9,'#FFD670')+eye(-3,-1,1.2,1.5)+eye(3,-1,1.2,1.5)+smile(0,3,2,1.2,'#8A4A3A',.9)))};
const shelfN=(x,y,s)=>T(x,y,s,shd(0,1,40,3)+R(-40,-110,80,110,'#C8925A',4)+R(-36,-106,72,102,'#E8C8A0',2)+[-72,-38].map(b=>R(-36,b,72,5,'#C8925A')).join('')+
 [[-30,'#FF9AB8',30],[-22,'#7EC6F0',34],[-14,'#FFCB4D',28],[-6,'#8ED27A',32]].map(([a,c,h])=>R(a,-72-h,7,h,c,1)).join('')+T(18,-72,.5,C(0,-14,14,'#C8946A')+C(-10,-28,6,'#C8946A')+C(10,-28,6,'#C8946A')+C(-4,-16,1.6,'#2A1E36')+C(4,-16,1.6,'#2A1E36')+E(0,-10,4,3,'#E8C8A8'))+
 R(-30,-36,50,6,'#B8A4F4',2)+R(-28,-30,46,6,'#FF9AB8',2)+C(20,-14,9,'#FFCB4D')+P(star5(20,-14,5),'#FFFFFF'));
const rugStar=(x,y,s)=>T(x,y,s,E(0,0,110,22,'#C8B8F0')+E(0,-1,98,17,'#DCD2F8')+[-60,-30,0,30,60].map((a,i)=>P(star5(a,(i%2)*4-2,5),'#FFF2A8',' opacity=".9"')).join(''));
const slippers=(x,y,s)=>T(x,y,s,E(-8,0,9,4,'#FFC8DA')+E(10,2,9,4,'#FFC8DA')+P('M-15 -1 Q-8 -8 -1 -1Z','#FFFFFF')+P('M3 1 Q10 -6 17 1Z','#FFFFFF')+C(-8,-3,1.6,'#FF9AB8')+C(10,-1,1.6,'#FF9AB8'));
const bottleShelf=(x,y,s)=>T(x,y,s,R(-34,0,68,6,'#FFFFFF',3)+R(-30,6,6,6,'#E0E4F0',1)+R(24,6,6,6,'#E0E4F0',1)+[[-24,'#FF9AB8',22],[-10,'#7EC6F0',28],[4,'#B8E4C8',20],[18,'#FFE08A',24]].map(([a,c,h])=>R(a-5,-h,10,h,c,3)+R(a-3,-h-4,6,5,dk(c,.15),1.4)+hi(a-2,-h+5,1,h*.25,.5)).join('')+E(28,-4,6,4,'#FFE6A0'));
const frameN=(x,y,s,k)=>T(x,y,s,R(-20,-16,40,32,'#E8C090',3)+R(-16,-12,32,24,k?'#2E3A8E':'#DDF0FF',1)+(k?P('M2 -6 a5 5 0 1 0 4 8 a4 4 0 1 1 -4 -8z','#FFF2B0')+P(star5(-8,-4,2),'#FFFFFF')+P(star5(-4,5,1.6),'#FFFFFF'):C(-6,0,5,'#FFCB4D')+P('M-16 12 Q-4 2 6 8 Q12 4 16 8 V12Z','#8ED27A')));
const moonLight=(x,y,s)=>T(x,y,s,`<g class="a32xglow">${C(0,0,26,'#FFF2B8',' opacity=".35"')}</g>`+P('M4 -14 a14 14 0 1 0 10 22 a11 11 0 1 1 -10 -22z','#FFF2B0')+C(-3,2,1.4,'#F2D88A')+C(-6,-4,1,'#F2D88A'));
const toyChest=(x,y,s)=>T(x,y,s,shd(0,2,30,4)+R(-28,-30,56,30,'#8ED2C8',4)+R(-28,-34,56,8,'#6CBEB2',4)+P(star5(0,-16,6),'#FFFFFF')+T(-12,-30,.4,C(0,-14,14,'#C8946A')+C(-10,-28,6,'#C8946A')+C(10,-28,6,'#C8946A')+C(-4,-16,1.6,'#2A1E36')+C(4,-16,1.6,'#2A1E36'))+C(14,-38,6,'#FF9AB8')+hi(12,-40,2,1,.6));
Object.assign(SCN32x,{
 /* 67 律動教室：鏡子牆和扶手、肋木、彩色軟墊、呼拉圈、彩帶、小平衡木；小朋友在伸展 */
 gym67:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#FFD8B4',b:'#FFC796',pat:'stripe',w1:'#6EB6F0',rail:'#FFE27A',wd:1})+planks(W,H,fy,s,'#F6CA88','#E0A864',672);
  const wx=X(.86,.82),wy=fy-64*s,ww=Pp?100:130,wh=Pp?120:118;
  d+=winView32(wx,wy,s,ww,wh,{seed:5})+curtains(wx,wy,s,ww,wh,'#BFE6FA')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx-(Pp?40:20)*s,H],[wx-(Pp?220:320)*s,H]],.07)+dustSpk(wx-220*s,wy-30*s,210*s,H-wy,s,673,8);
  d+=flagsTop(W,H,s)+mirrorWall(X(.18,.08),X(.6,.7),fy-170*s,fy-6*s,s)+mirrorDeco(X(.18,.08),X(.6,.7),fy-170*s,fy-6*s,s)+wallBars(X(.06,.08),fy+4*s,s*(Pp?.9:1.05))+hookRail(X(.685,.9),fy-124*s,s*(Pp?.7:.85));
  d+=hoop(X(.725,.86),fy+6*s,s,'#FF9AB8',-8)+hoop(X(.755,.9),fy+8*s,s*.9,'#8ED27A',6)+speaker(X(.6,.18),fy+10*s,s*1.1)+notesUp(X(.6,.18),fy-40*s,s,5,674)+wallClock(X(.42,.5),fy-196*s,s,10,0);
  d+=gymMat(X(.24,.3),fy+64*s,s,140,'#FF8FB0')+gymMat(X(.46,.68),fy+70*s,s,140,'#5EC2F2')+gymMat(X(.34,.5),fy+124*s,s,150,'#FFD84D')+hopC32(X(.86,.62),fy+(Pp?400:172)*s,s*(Pp?1.1:1.15))+matsC32(X(.9,.86),fy+(Pp?70:36)*s,s*(Pp?.8:.9),3,2,30)+beamLow(X(.62,.4),fy+(Pp?190:126)*s,s*(Pp?.8:1));
  d+=ballS(X(.56,.78),fy+(Pp?120:96)*s,s*1.2,'#FF8A80','#FFFFFF',2.2)+ballS(X(.16,.2),fy+(Pp?330:170)*s,s,'#7EC6F0','#FFFFFF')+ribbonStick(X(.68,.88),fy+(Pp?210:150)*s,s,'#FF8FB8');
  const K=Pp?1:1.05;
  d+=KM(X(.22,.26),fy+(Pp?140:118)*s,s*K,'cat',{pose:'stretch',cl:kidsC[2]})+KM(X(.44,.66),fy+(Pp?150:126)*s,s*K,'bunny',{pose:'stretch',cl:kidsC[4],skirt:'#B8A4F4'})+KM(X(.34,.44),fy+(Pp?250:172)*s,s*K,'puppy',{pose:'wave',cl:kidsC[0]})+KM(X(.1,.16),fy+(Pp?280:178)*s,s*K,'mouse',{pose:'clap',cl:kidsC[3],skirt:'#8ED27A'});
  d+=T(X(.02,.04),H+6*s,s*1.2,shd(0,2,30,4)+P('M-28 0 L-32 -30 H32 L28 0Z','#C8B8E8')+SL('M-30 -14 H30','#B0A0D8',1.6)+C(-14,-34,9,'#FF8A80')+C(4,-36,10,'#FFCB4D')+C(20,-32,8,'#8ED27A')+hi(-16,-38,2.4,1.2,.6));
  return d},
 /* 68 點心餐桌：長桌、格子桌巾、餐盤、水杯，小朋友坐好慢慢吃；圖片菜單、湯鍋冒煙、飲水機、洗手台 */
 snack68:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#FFF0A6',b:'#FFE07E',pat:'dots',w1:'#86D27A',rail:'#FFFFFF',wd:1})+planks(W,H,fy,s,'#F4C584','#DEA462',682);
  const wx=X(.13,.2),wy=fy-64*s,ww=Pp?100:130,wh=Pp?120:112;
  d+=winView32(wx,wy,s,ww,wh,{seed:9})+curtains(wx,wy,s,ww,wh,'#FFE08A')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx+(Pp?200:330)*s,H],[wx+(Pp?40:30)*s,H]],.07)+dustSpk(wx,wy-30*s,240*s,H-wy,s,683,8)+sparrow(wx+ww*.32*s,wy+2*s,s*1.2,.6);
  d+=flagsTop(W,H,s)+menuBoard(X(.38,.5),fy-96*s,s*(Pp?.75:.95))+wallClock(X(.58,.86),fy-150*s,s*1.1,10,0)+sinkWall(X(.9,.84),fy+20*s,s*(Pp?.8:1))+dispenser(X(.76,.6),fy+20*s,s*(Pp?.8:1));
  d+=soupPot(X(.62,.3),fy+(Pp?60:40)*s,s*(Pp?.9:1))+plantPot(X(.27,.06),fy-24*s,s*1.4,'#FF9A6A')+cabinetLow(X(.27,.08),fy+18*s,s*(Pp?.6:.8),90,'#FF9E8A');
  const tx1=X(.12,.06),tx2=X(.62,.94),ty=fy+(Pp?190:116)*s;const K=Pp?1:1.05;
  d+=KM(tx1+60*s,ty-4*s,s*K,'bear',{pose:'sit',cl:kidsC[0]})+KM(tx1+150*s,ty-4*s,s*K,'piglet',{pose:'sit',cl:kidsC[1],skirt:'#FF9AB8'})+KM(tx1+240*s,ty-4*s,s*K,'chick',{pose:'sit',cl:kidsC[3]})+(Pp?'':KM(tx1+330*s,ty-4*s,s*K,'lamb',{pose:'sit',cl:kidsC[4]}));
  d+=longTable(tx1,tx2,ty,s)+[0,1,2,3].filter(i=>!Pp||i<3).map(i=>plateFood(tx1+60*s+i*90*s,ty-4*s,s*1.1,i)+cupW(tx1+86*s+i*90*s,ty-4*s,s*1.1,'#FFFFFF')).join('')+T((tx1+tx2)/2+10*s,ty-6*s,s,bouquet(0,0,1.2));
  d+=`<g class="a31xbf">${T(X(.24,.3),fy-30*s,s,E(-4,-2,4.4,3.4,'#FFB8D4',' transform="rotate(-25 -4 -2)"')+E(4,-2,4.4,3.4,'#FFB8D4',' transform="rotate(25 4 -2)"')+R(-.6,-6,1.2,8,'#6A4A5A',.6))}</g>`;
  d+=T(X(.02,.04),H+8*s,s*1.2,shd(0,2,28,4)+P('M-26 0 Q-28 -20 -20 -24 H20 Q28 -20 26 0Z','#E8C090')+C(-10,-28,8,'#FF6A5A')+C(6,-30,8,'#FFCB4D')+C(16,-26,7,'#8ED27A')+C(-2,-36,7,'#B88AE8')+hi(-12,-32,2.4,1.2,.6));
  return d},
 /* 69 家裡浴室：浴缸泡泡和小鴨、淋浴簾、洗手台和圓鏡子、牙刷杯（粉紅、藍）、毛巾架、小窗戶、踏墊 */
 bath69:(W,H,o={})=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.52:.62);const nt=!!o.night;let d=tileC32(W,H,fy,s,{a:'#B2E6F8',b:'#94D6EE',band:['#FF8FB0','#FFD84D','#7ED67A','#5EC2F2','#A98CF2','#FFA552'],seed:69,line:'#8CC8DE'})+floorC32(W,H,fy,s,{a:'#FFF4E2',b:'#F2E2C8',every:3})+bathUpper(W,H,fy,s,X,Pp,nt);
  d+=(nt?smallWindowN(X(.44,.5),fy-170*s,s*(Pp?.8:1))+nightGlow(X(.68,.74),fy-120*s,s):smallWindow(X(.44,.5),fy-170*s,s*(Pp?.8:1))+beam([[X(.44,.5)-28*s,fy-194*s],[X(.44,.5)+28*s,fy-194*s],[X(.44,.5)+120*s,H],[X(.44,.5)-60*s,H]],.07));
  d+=showerSet(X(.2,.26),fy+4*s,s*(Pp?.8:1.15))+bathtub(X(.2,.3),fy+(Pp?70:74)*s,s*(Pp?.8:1.3))+bottleShelf(X(.06,.1),fy-60*s,s*(Pp?.8:1.1));
  d+=roundMirror(X(.68,.74),fy-120*s,s*(Pp?.8:1.3))+T(X(.68,.74),fy+(Pp?20:22)*s,s*(Pp?.85:1.3),shd(0,2,30,3)+R(-30,-50,60,10,'#FFFFFF',4)+P('M-28 -40 H28 Q24 -18 0 -16 Q-24 -18 -28 -40Z','#F2F6FA')+R(-7,-16,14,16,'#E8ECF2',2)+R(-3,-66,6,16,'#C8CCDC',2)+R(-3,-66,14,4,'#C8CCDC',2)+`<g class="a32xdrip">${E(9,-58,1.2,1.8,'#9AD8F6')}</g>`)+
   brushCup(X(.68,.74)-26*s,fy-42*s,s*1.4)+pasteTube(X(.68,.74)+22*s,fy-42*s,s*1.3)+E(X(.68,.74)+36*s,fy-44*s,7,4,'#FFE6A0');
  d+=towelRack(X(.9,.9),fy-130*s,s*(Pp?.8:1.25))+basket(X(.84,.9),fy+28*s,s*(Pp?.8:1.1));
  d+=bathMat(X(.44,.5),fy+(Pp?190:118)*s,s*(Pp?.8:1.4))+T(X(.66,.7),fy+(Pp?220:150)*s,s*1.2,`<g class="rd4bob" style="animation-duration:4s">${P('M-16 0 H16 Q12 8 0 8 Q-12 8 -16 0Z','#FF9A6A')+R(-1,-20,2,20,'#C8925A')+P('M1 -20 L14 -6 H1Z','#FFFFFF')}</g>`)+stoolS(X(.54,.62),fy+(Pp?130:70)*s,s*(Pp?.9:1.4))+T(X(.54,.62),fy+(Pp?104:38)*s,s*1.3,`<g class="a32xswim">${E(0,0,7,4,'#FF9A6A')+P('M6 0 l6 -4 v8z','#FF9A6A')+C(-3,-1,1,'#2A1E36')}</g>`);
  d+=[0,1,2,3].map(i=>bubC(X(.3,.4)+(i-1.5)*40*s,fy-120*s+(i%2)*16*s,(4+i)*s,i*1.3,true)).join('');
  d+=T(X(.02,.04),H+6*s,s*1.1,shd(0,2,24,3)+R(-22,-30,44,30,'#FFFFFF',6)+R(-22,-30,44,8,'#FFB8CC',4)+duckT(2,-30,1,0));
  return d},
 /* 70 主角的房間（晚上）：窗外月亮星星、小夜燈暖暖亮著、星星被子的小床、身高尺、書架、星星吊飾；不加暗紗，房間是溫暖的藍紫色 */
 night70:(W,H,o={})=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.52:.62);const day=!!o.day;let d=day?wallC32(W,H,fy,s,{a:'#FFE6A0',b:'#FFD682',pat:'star',w1:'#FF9EB4',rail:'#FFFFFF',wd:1})+planks(W,H,fy,s,'#F2C486','#DCA462',704):wallC32(W,H,fy,s,{a:'#8C88E0',b:'#A49CEC',pat:'star',pc:['#FFE08A','#FFB8D8','#9FE8FF','#B8F0A8'],w1:'#6C64C8',w2:'#8279D6',rail:'#FFE08A',wd:1})+planks(W,H,fy,s,'#E6B88E','#C8946C',702);
  d+=R(-400,-10,W+800,H+20,'#FFFFFF',0,' opacity="0"');
  const wx=X(.42,.5),wy=fy-74*s,ww=Pp?110:140,wh=Pp?120:118;
  d+=day?winView32(wx,wy,s,ww,wh,{seed:3})+curtains(wx,wy,s,ww,wh,'#FFD2E2')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx+(Pp?120:200)*s,H],[wx-(Pp?60:80)*s,H]],.1,'#FFF6C8')+dustSpk(wx-80*s,wy,240*s,H-wy,s,707,9):winView32(wx,wy,s,ww,wh,{night:1,seed:3})+curtains(wx,wy,s,ww,wh,'#D8C8F8');
  d+=stringLights(-200,H*.07,X(.3,.4),H*.1,22*s,s,9)+stringLights(X(.56,.62),H*.1,W+200,H*.07,22*s,s,9)+starMobile(X(.16,.16),0,s,5,705)+heightRuler(X(.68,.86),fy-2*s,s*(Pp?.8:1.05),day?5:4)+shelfN(X(.86,.74),fy+10*s,s*(Pp?.8:1.3))+frameN(X(.12,.2),fy-150*s,s,0)+frameN(X(.24,.3),fy-128*s,s*.8,1);
  d+=bedS(X(.17,.26),fy+(Pp?110:96)*s,s*(Pp?.8:1.25))+(day?dayTable(X(.37,.6),fy+(Pp?54:44)*s,s*(Pp?.8:1.05)):nightLamp(X(.37,.6),fy+(Pp?54:44)*s,s*(Pp?.8:1.05)))+toyChest(X(.76,.5),fy+30*s,s*(Pp?.8:1));
  d+=T(X(.27,.34),fy+(Pp?38:22)*s,s*.9,shd(0,1,10,2)+E(0,-8,9,8,'#FFD6A8')+C(-6,-18,3.4,'#FFD6A8')+C(6,-18,3.4,'#FFD6A8')+C(0,-14,7,'#FFD6A8')+C(-2.4,-15,.9,'#2A1E36')+C(2.4,-15,.9,'#2A1E36')+E(0,-11.6,2.4,1.6,'#FFF2E0'));
  d+=rugC32(X(.5,.5),fy+(Pp?230:132)*s,s*(Pp?.8:1.2),110,22,RB32,day?1:.85)+P(star5(X(.5,.5),fy+(Pp?230:132)*s,6*s),'#FFE08A')+slippers(X(.34,.4),fy+(Pp?140:110)*s,s*1.3)+T(X(.56,.3),fy+(Pp?200:120)*s,s,cushion(0,0,1.4,'#FF8FB8'))+T(X(.6,.4),fy+(Pp?210:128)*s,s,cushion(0,0,1.2,'#5EC2F2'));
  const r=rng(706);if(!day)for(let i=0;i<10;i++)d+=`<g class="rd4tw" style="animation-delay:-${(r()*3).toFixed(1)}s">${P(star5(-300+r()*(W+600),r()*(fy-90*s),(2+r()*2)*s),'#FFF6C8',' opacity=".7"')}</g>`;
  d+=T(X(.03,.04),H+6*s,s*1.2,shd(0,2,24,3)+C(-6,-20,18,'#FFFFFF')+C(-14,-36,6,'#FFFFFF')+C(2,-36,6,'#FFFFFF')+C(-10,-24,1.6,'#2A1E36')+C(-2,-24,1.6,'#2A1E36')+cheek(-14,-18,2.4,.6)+cheek(2,-18,2.4,.6));
  return d}
});
// 鏡子上的倒影（淡淡的軟墊、窗光）和小朋友貼的星星、愛心貼紙；鏡子旁邊的掛勾（毛巾、水壺、小外套）
const mirrorDeco=(x1,x2,y1,y2,s)=>{let d='';const w=x2-x1,h=y2-y1;
 d+=R(x1+w*.08,y2-h*.3,w*.26,h*.14,'#FFC8DA',3*s,' opacity=".35"')+R(x1+w*.42,y2-h*.32,w*.26,h*.14,'#C8E6FA',3*s,' opacity=".4"')+R(x1+w*.74,y1+h*.18,w*.16,h*.36,'#FFFFFF',3*s,' opacity=".45"')+E(x1+w*.6,y2-h*.18,w*.05,h*.06,'#FF8A80',' opacity=".3"');
 d+=[[.06,.12,'#FFCB4D',1],[.14,.2,'#FF9AB8',0],[.9,.14,'#8ED27A',1],[.5,.1,'#7EC6F0',0],[.3,.16,'#B8A4F4',1],[.7,.12,'#FF8A80',0]].map(([a,b,c,st])=>st?P(star5(x1+w*a,y1+h*b,7*s),c):P(heartP(x1+w*a,y1+h*b,6*s),c)).join('');
 d+=[.2,.5,.8].map(a=>T(x1+w*a,y2-28*s,s,P('M-6 0 L0 -4 L6 0 L0 4Z','#FF9AB8')+C(0,0,1.6,'#FFFFFF'))).join('');return d};
const hookRail=(x,y,s)=>T(x,y,s,R(-44,-3,88,6,'#C8925A',3)+[-30,-10,10,30].map(a=>SL(`M${a} 3 v6 q0 3 3 3`,'#A87444',1.6)).join('')+
 `<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:5s">${R(-40,10,20,30,'#FFB8CC',3)+R(-40,32,20,3,'#FFFFFF',1)}</g>`+R(-16,12,10,22,'#7EC6F0',3)+R(-15,8,8,5,'#5AA0D8',2)+SL('M-11 8 Q-11 2 -7 2','#5AA0D8',1.2)+
 R(4,12,10,22,'#8ED27A',3)+R(5,8,8,5,'#5FB86A',2)+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:6s">${P('M20 10 H40 L42 40 H18Z','#FFCB4D')+SL('M30 12 V40','#F2B42A',1)+C(27,20,1.2,'#FFFFFF')+C(27,28,1.2,'#FFFFFF')}</g>`);
// 浴室上半部牆：吊掛小盆栽、小魚和泡泡的壁貼、放小鴨和瓶子的小架子、星星吊飾（避開上方題目列和中間答案卡）
const bathUpper=(W,H,fy,s,X,Pp,nt)=>{let d='';
 d+=T(X(.585,.62),0,s,SL('M0 0 V70','#C8B8A8',1.2)+`<g class="rd4sw" style="transform-box:view-box;transform-origin:0px 0px;animation-duration:7s">${P('M-14 70 Q-14 92 0 92 Q14 92 14 70Z','#FFB8CC')+R(-16,66,32,6,'#FF9AB8',3)+[[-14,64,-40],[12,62,40],[0,58,0],[-18,80,-70],[18,80,70]].map(([a,b,r])=>E(a,b,4,10,'#6CC46A',` transform="rotate(${r} ${a} ${b})"`)).join('')}</g>`);
 const fish=(x,y,k,c,dl)=>`<g class="a32xswim" style="animation-delay:-${dl}s">${T(x,y,k,E(0,0,10,6,c)+P('M8 0 l8 -6 v12z',c)+C(-4,-1,1.4,'#3A2A4A')+SL('M-1 -4 q2 4 0 8','#FFFFFF',1,' opacity=".6"'))}</g>`;
 d+=fish(X(.27,.2),fy-178*s,s*1.1,'#FF9A6A',0)+fish(X(.6,.8),fy-170*s,s,'#7EC6F0',3)+fish(X(.78,.62),fy-120*s,s*.9,'#FFCB4D',5)+[[.24,-190],[.36,-130],[.56,-200],[.72,-160],[.84,-200]].map(([a,b],i)=>C(X(a,a),fy+b*s,(4+i%3*2)*s,'#FFFFFF',' opacity=".75" stroke="#B8E0F2" stroke-width=".8"')).join('');
 d+=T(X(.315,.3),fy-(Pp?250:104)*s,s*(Pp?.8:1),R(-40,0,80,6,'#FFFFFF',3)+R(-36,6,6,6,'#E0E4F0',1)+R(30,6,6,6,'#E0E4F0',1)+duckT(-22,0,1,.4)+duckT(-4,0,.8,1.6)+R(12,-20,10,20,'#B8E4C8',3)+R(14,-24,6,5,'#8ED2AE',1.4)+T(30,0,.8,plantPot(0,0,1,'#FFCB4D')));
 if(nt)d+=R(-400,-10,W+800,fy+10,'#5A5AA8',0,' opacity=".06"');
 return d};
const smallWindowN=(x,y,s)=>T(x,y,s,R(-34,-30,68,60,'#FFFFFF',5)+R(-28,-24,56,48,'#4A56B0',3)+P('M8 -18 a8 8 0 1 0 6 12 a6 6 0 1 1 -6 -12z','#FFF2B0')+P(star5(-14,-10,2.4),'#FFFFFF')+P(star5(-6,8,1.8),'#FFFFFF')+SL('M0 -24 V24 M-28 0 H28','#FFFFFF',3)+R(-38,28,76,6,'#F2ECF8',3)+T(18,28,.9,plantPot(0,0,1.2,'#FF9AB8')));
const nightGlow=(x,y,s)=>{const g=uid('ng');return T(x,y,s,`<defs>${rg(g,[[0,'#FFF2B8',.6],[1,'#FFF2B8',0]],.5,.5,.5)}</defs><g class="a32xglow">${C(0,0,90,`url(#${g})`)}</g>`)};
const dayTable=(x,y,s)=>T(x,y,s,shd(0,2,34,4)+R(-32,-46,64,46,'#C8925A',4)+R(-28,-40,56,16,'#E8B878',3)+C(0,-32,2,'#8A5E3A')+R(-28,-20,56,16,'#E8B878',3)+C(0,-12,2,'#8A5E3A')+
 R(-4,-62,8,16,'#FFFFFF',2)+P('M-18 -62 Q-18 -84 0 -86 Q18 -84 18 -62Z','#F2E6C8')+R(-20,-54,22,6,'#FFB8CC',2)+R(-18,-60,18,6,'#7EC6F0',2)+T(18,-46,1,R(-6,-14,12,14,'#FFFFFF',2)+R(-4,-12,8,6,'#FFE08A',1)+P(star5(0,-20,3),'#FFCB4D')));
SCN32x.bathN69=(W,H)=>SCN32x.bath69(W,H,{night:1});SCN32x.morning70=(W,H)=>SCN32x.night70(W,H,{day:1});
