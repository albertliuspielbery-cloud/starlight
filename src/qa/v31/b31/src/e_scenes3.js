/* ---- e_scenes3：第 62～65 章其他場景（每章再 2 張；直放另外構圖） ---- */
const fenceRow=(W,y,s,c='#FFFFFF')=>{let d=R(-400,y-24*s,W+800,4*s,c)+R(-400,y-12*s,W+800,4*s,c);for(let x=-400;x<W+400;x+=22*s)d+=P(`M${n(x)} ${n(y)} V${n(y-30*s)} L${n(x+5*s)} ${n(y-36*s)} L${n(x+10*s)} ${n(y-30*s)} V${n(y)}Z`,c);return d+R(-400,y-2*s,W+800,3*s,'#E8E0EA',0,' opacity=".6"')};
const chimes=(x,y,s)=>T(x,y,s,SL('M-14 0 H14','#9A6A42',2)+[-10,-4,2,8].map((a,i)=>`<g class="rd4sw" style="transform-box:view-box;transform-origin:${a}px 0px;animation-duration:${(2+i*.3).toFixed(1)}s">${SL(`M${a} 0 V${10+i*4}`,'#C8B8A8',.8)+R(a-1.4,10+i*4,2.8,12,['#FFCB4D','#7EC6F0','#FF9AB8','#8ED27A'][i],1.2)}</g>`).join(''));
const chalkArt=(x,y,s,k)=>T(x,y,s,`<g transform="scale(1 .55)" opacity=".9">${[()=>C(0,0,14,'none',' stroke="#FFE08A" stroke-width="3"')+[0,45,90,135,180,225,270,315].map(a=>SL(`M${n(18*Math.cos(a*D2R))} ${n(18*Math.sin(a*D2R))} l${n(6*Math.cos(a*D2R))} ${n(6*Math.sin(a*D2R))}`,'#FFE08A',3)).join(''),
 ()=>[0,72,144,216,288].map(a=>C(8*Math.cos(a*D2R),8*Math.sin(a*D2R),7,'none',' stroke="#FF9AB8" stroke-width="3"')).join('')+C(0,0,4,'#FFE08A'),
 ()=>P(star5(0,0,16),'none',' stroke="#7EC6F0" stroke-width="3"'),()=>P(heartP(0,0,12),'none',' stroke="#FF8A80" stroke-width="3"'),
 ()=>SL('M-20 6 L-8 -10 L4 6 Z M4 6 L14 -6 L24 6','#8ED27A',3)+SL('M-24 10 H28','#8ED27A',3)][k%5]()}</g>`);
const rhythmChart=(x,y,s)=>T(x,y,s,shd(0,2,40,4)+SL('M-30 0 L-18 -110 M30 0 L18 -110 M0 -4 V-100','#B8844E',3)+R(-60,-112,120,62,'#FFFFFF',4)+R(-56,-108,112,54,'#FFF6E8',2)+
 [0,1,2,3].map(i=>{const cx=-40+i*27;return i===2?C(cx,-81,11,'#DCE6FA')+P(`M${cx+4} -88 a8 8 0 1 0 2 12 a6 6 0 1 1 -2 -12z`,'#FFE08A')+SL(`M${cx-6} -70 h4 l-4 4 h4`,'#8A7AD8',1.2):C(cx,-81,11,['#FF8A80','#FFCB4D','','#8ED27A'][i])+SL(`M${cx-4} -84 v8 M${cx+3} -84 v8`,'#FFFFFF',2)}).join('')+SL('M-50 -62 H50','#C8B8E0',1.4,' stroke-dasharray="3 3"'));
const handDrum=(x,y,s,c='#FF8A80')=>T(x,y,s,shd(0,1,10,2)+P('M-9 -20 L-6 0 H6 L9 -20Z',c)+E(0,-20,9,3,'#FFF8EC')+SL('M-8 -14 L8 -6 M-8 -6 L8 -14','#FFFFFF',1,' opacity=".6"'));
const workbench=(x,y,s,w=160)=>T(x,y,s,shd(0,2,w/2+6,5)+R(-w/2,-44,w,8,'#C8925A',2)+R(-w/2+6,-36,6,36,'#A87444')+R(w/2-12,-36,6,36,'#A87444')+R(-w/2+6,-12,w-12,4,'#A87444'));
const cutouts=(x,y,s)=>T(x,y,s,P('M-40 0 L-40 -30 Q-40 -46 -28 -46 Q-16 -46 -16 -30 L-16 0Z','#8ED27A')+R(-31,-10,6,10,'#9A6A42')+cloud(10,-30,.3)+P(star5(36,-22,12),'#FFCB4D')+C(-6,-50,10,'#FFB84A')+SL('M-46 -20 l4 4','#C8B8A8',1,' stroke-dasharray="2 2"'));
const scissorCup=(x,y,s)=>T(x,y,s,R(-8,-16,16,16,'#7EC6F0',3)+C(-3,-24,3,'none',' stroke="#FF8A80" stroke-width="2"')+C(3,-24,3,'none',' stroke="#FF8A80" stroke-width="2"')+SL('M-1 -21 L-2 -10 M1 -21 L2 -10','#A8B4C8',1.4)+R(-6,-30,3,14,'#FFCB4D',1)+hi(-4,-12,1,3,.5));
const jarShelf=(x,y,s,w=140)=>T(x,y,s,R(-w/2,0,w,6,'#C8925A',2)+R(-w/2,-50,w,6,'#C8925A',2)+['#FF4A4A','#FF8A3A','#FFCB4D','#8ED27A','#4AB4F0','#7A6AE8','#C88AF0'].map((c,i)=>R(-w/2+8+i*18,-20,13,20,'#F4F8FC',3)+R(-w/2+8+i*18,-14,13,14,c,3)+R(-w/2+7+i*18,-23,15,4,'#B8C0D0',1)).join('')+
 ['#FFFFFF','#FFD8D8','#D8ECFF'].map((c,i)=>R(-w/2+12+i*26,-70,20,20,c,3)+R(-w/2+12+i*26,-72,20,4,'#B8C0D0',1)).join(''));
const sinkIn=(x,y,s)=>T(x,y,s,shd(0,1,26,3)+R(-24,-40,48,40,'#E8E0EA',4)+R(-26,-46,52,8,'#F4F8FC',3)+R(-3,-60,6,16,'#A8B4C8',1)+R(-3,-60,14,5,'#A8B4C8',1)+`<g class="rd4tw">${P('M10 -54 q2 4 0 6 q-2 -2 0 -6z','#7EC6F0')}</g>`+C(-14,-48,4,'#FFE08A')+[[12,-48,5],[18,-52,3]].map(([a,b,r])=>`<g class="rd4up" style="animation-duration:4s">${C(a,b,r,'#FFFFFF',' opacity=".85" stroke="#B8E0F8" stroke-width=".8"')}</g>`).join(''));
const lionStand=(x,y,s)=>T(x,y,s,shd(0,1,12,2)+R(-2,-40,4,40,'#A8B4C8')+E(0,-2,10,3,'#A8B4C8')+(()=>{let g='';for(let i=0;i<14;i++){const a=i/14*Math.PI*2;g+=C(14*Math.cos(a),-56+14*Math.sin(a),6,i%2?'#E8902A':'#F2B23A')}return g})()+C(0,-56,9,'#FFE0B0')+C(-6,-66,4,'#F2B23A')+C(6,-66,4,'#F2B23A'));
const exitDoor=(x,y,s)=>T(x,y,s,R(-24,-80,48,80,'#8ED27A',3)+R(-20,-76,40,76,'#A8E09A',2)+C(12,-36,2.4,'#FFE08A')+R(-14,-96,28,12,'#5DAA5A',3)+P(star5(0,-90,4),'#FFFFFF'));
const seatRow=(x1,x2,y,s,c='#D84A68')=>{let d='';const k=Math.max(2,Math.round((x2-x1)/(46*s)));for(let i=0;i<=k;i++){const x=x1+(x2-x1)*i/k;d+=T(x,y,s,shd(0,1,18,2)+R(-18,-44,36,24,c,6)+R(-16,-42,32,5,lt(c,.25),3)+R(-20,-22,40,10,dk(c,.12),3)+R(-14,-12,4,12,'#8A7A9A')+R(10,-12,4,12,'#8A7A9A'))}return d};
const waterTable=(x,y,s)=>T(x,y,s,shd(0,2,34,4)+R(-34,-30,68,6,'#E8C090',2)+R(-30,-24,4,24,'#C8925A')+R(26,-24,4,24,'#C8925A')+['#7EC6F0','#FF9AB8','#8ED27A','#FFCB4D'].map((c,i)=>R(-26+i*14,-46,10,16,c,3)+R(-25+i*14,-49,8,4,dk(c,.15),1.4)).join(''));
const bouquet=(x,y,s)=>T(x,y,s,P('M-6 0 L0 -16 L6 0Z','#B8E4FF')+[[-5,-20,'#FF8FB8'],[3,-22,'#FFCB4D'],[-1,-27,'#FF8A80'],[6,-17,'#B8A4F4']].map(([a,b,c])=>C(a,b,4,c)+C(a,b,1.4,'#FFFFFF')).join(''));
Object.assign(BGS,{
 /* 62-2 身體也是樂器：幼兒園院子，地上畫一個大圓圈，大家拍手、踏腳；樹上的風鈴會晃 */
 stomp62:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.44:.5);let d=skyBG(W,H,'#96D2F6','#FFF2DE');
  d+=sunAt(X(.86,.84),H*(Pp?.06:.1),s)+clouds(W,H,s,661,5,.03,.18)+birds(X(.3,.3),H*.12,s,'#7A8AB8');
  d+=hills(W,gy-30*s,s,'#D0E8B0',30,662)+treeRow(W,gy-8*s,s*.9,663,'#E8C060');
  d+=T(X(.66,.6),gy+4*s,s*(Pp?.8:.95),R(-110,-90,220,90,'#FFF2DE',4)+P('M-122 -88 L0 -132 L122 -88Z','#FF9A6A')+R(-122,-92,244,6,'#E8804A',2)+[-80,-40,40,80].map(a=>R(a-14,-74,28,28,'#BFE6FA',3)+SL(`M${a} -74 V-46`,'#FFFFFF',2)).join('')+R(-16,-50,32,50,'#FFCB4D',4)+C(8,-24,2,'#C8925A')+P(star5(0,-108,8),'#FFE08A'));
  d+=groundB(W,H,gy,'#F2E2C8','#E4CFAE')+fenceRow(W,gy+6*s,s);
  const r=rng(664);for(let i=0;i<30;i++){d+=C(-300+r()*(W+600),gy+16*s+r()*(H-gy),(1+r()*1.6)*s,'#D8C4A0',' opacity=".6"')}
  d+=autumnTree(X(.08,.1),gy+40*s,s*(Pp?1:1.1))+chimes(X(.08,.1)+28*s,gy-76*s,s*1.2)+leaves(X(.08,.1),gy-80*s,s,7,665,['#FFB84A','#FF8A4A','#FFD27A']);
  const cx=X(.5,.5),cy=H*(Pp?.72:.78),rx=(Pp?160:300)*s,ry=(Pp?60:70)*s;d+=E(cx,cy,rx,ry,'none',` stroke="#FFFFFF" stroke-width="${n(5*s)}" stroke-dasharray="${n(16*s)} ${n(8*s)}" opacity=".95"`);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;d+=T(cx+rx*Math.cos(a),cy+ry*Math.sin(a),s,i%2?E(-4,0,5,3,'#FF9AB8')+E(4,-2,5,3,'#FF9AB8'):`<g transform="scale(1 .5)">${P(heartP(0,0,6),'#7EC6F0')}</g>`)}
  d+=T(X(.86,.88),gy+40*s,s,shd(0,1,16,2)+SL('M-10 0 L0 -30 L10 0','#9A6A42',2.4)+R(-14,-44,28,16,'#E8504A',3)+E(0,-44,14,4,'#FFF8EC'));
  const K=Pp?1.15:1.05,P5=[['bunny','clap',0],['bear','stretch',3],['cat','clap',1],['chick','stand',2],['mouse','clap',5],['lamb','stretch',4],['puppy','clap',2]];
  P5.forEach(([k,p,ci],i)=>{const a=Math.PI*(1.06+i*.15);if(!Pp&&i>4)return;d+=kidM(cx+rx*Math.cos(a),cy+ry*Math.sin(a),s*K,k,{pose:p,cl:kidsC[ci],happy:i%2===0,look:i<3?1:-1})});
  d+=kidM(X(.18,.2),H*(Pp?.97:.98),s*K*1.1,'puppy',{pose:'clap',cl:kidsC[2],happy:1})+kidM(X(.34,.44),H*(Pp?.99:.99),s*K*1.1,'piglet',{pose:'stretch',cl:kidsC[1],skirt:'#FFB8D8'});
  d+=butterfly(X(.3,.3),gy-20*s,s,'#FFB8CC',1)+sparrow(X(.6,.7),gy+30*s,s*1.4,.3)+sparrow(X(.64,.8),gy+34*s,s*1.2,1);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A4A','#FFCB4D','#FF9AB8'])},
 /* 62-3 休息的那一拍：拍子圖（三個有聲的圓、一個睡覺的月亮＝休息）、手鼓一排、節拍器 */
 rest62:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.46:.54);let d=roomWall(W,H,fy,s,'#FFF5EC','#FFE8DA','#DCE4FA',671)+planks(W,H,fy,s,'#F0CC98','#DAA870',672);
  d+=wallDeco(W,H,fy,s,Pp,61).replace(/ch===62/,'');
  const wx=X(.88,.86),wy=fy-60*s;d+=windowV(wx,wy,s*.95,false,110,96)+curtains(wx,wy,s*.95,110,96,'#B8E4C8')+beam([[wx-55*s,wy-96*s],[wx+55*s,wy-96*s],[wx-(Pp?40:20)*s,H],[wx-(Pp?200:280)*s,H]],.14);
  d+=rhythmChart(X(.5,.5),fy+(Pp?40:30)*s,s*(Pp?1.1:1.25))+metronome(X(.66,.76),fy+(Pp?40:30)*s,s*1.3)+pianoU(X(.12,.16),fy+20*s,s*(Pp?.8:.95),'#FFB0C8');
  const K=Pp?1.15:1;const xs=Pp?[.16,.38,.62,.84]:[.18,.34,.5,.66];
  xs.forEach((a,i)=>{const y=H*(Pp?.86:.9);d+=handDrum(W*a+16*s,y,s*1.4,kidsC[i])+kidM(W*a,y,s*K,['bear','bunny','cat','mouse'][i],{pose:i===2?'stand':'clap',cl:kidsC[(i+2)%6],happy:i!==2,look:i<2?1:-1})});
  d+=T(X(.5,.5),H*(Pp?.86:.9)-(Pp?118:104)*s,s,`<g class="a31xst">${SL('M-4 0 h4 l-4 5 h4','#8A7AD8',1.6)}</g>`);
  d+=notesUp(X(.3,.3),fy-40*s,s,5,673)+tallPlant(X(.97,.95),fy+40*s,s*1.1);
  return d},
 /* 63-2 佈景工作室（室內）：工作桌、紙板樹和雲、剪刀尖尖朝下放在杯子裡、顏料罐一排（暖色到冷色）、洗手台 */
 studio63:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.46:.54);let d=roomWall(W,H,fy,s,'#FFF6E6','#FFEAD0','#E8D8B8',681)+planks(W,H,fy,s,'#E8C496','#D0A06C',682);
  d+=jarShelf(X(.24,.28),fy-90*s,s*(Pp?.95:1.1))+festPoster(X(.5,.56),fy-130*s,s,-2)+hookShelf(X(.72,.84),fy-110*s,s)+(Pp?'':photoFrame(X(.6),fy-140*s,s,4)+frameArt(X(.88),fy-130*s,s,-4));
  d+=backdrop(X(.58,.5),fy+(Pp?60:44)*s,s*(Pp?.75:.85),260,120)+ladder(X(.84,.86),fy+(Pp?70:56)*s,s*.9);
  d+=workbench(X(.24,.3),fy+(Pp?140:120)*s,s*(Pp?1:1.1))+T(X(.24,.3),fy+(Pp?96:76)*s,s*(Pp?.8:.9),cutouts(0,0,1))+scissorCup(X(.12,.12),fy+(Pp?96:76)*s,s*1.2)+paintCans(X(.36,.5),fy+(Pp?96:76)*s,s)+brushJar(X(.42,.6),fy+(Pp?96:76)*s,s);
  d+=sinkIn(X(.92,.9),fy+(Pp?220:110)*s,s*1.1);
  const K=Pp?1.15:1;
  d+=kidM(X(.46,.3),H*(Pp?.86:.92),s*K,'lamb',{pose:'paint',prop:'brush',cl:kidsC[2],hat:'beret'})+kidM(X(.62,.56),H*(Pp?.9:.95),s*K,'cat',{pose:'play',prop:'card',cl:kidsC[1],look:-1})+kidM(X(.1,.84),H*(Pp?.8:.96),s*K,'bear',{pose:'stand',cl:kidsC[3],happy:1,look:1});
  return d},
 /* 63-3 院子裡的粉筆畫：地上畫滿太陽、花、星星、愛心和跳格子，大家拿粉筆畫 */
 chalk63:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.4:.46);let d=skyBG(W,H,'#96D2F6','#FFF2DE');
  d+=sunAt(X(.14,.14),H*(Pp?.06:.1),s)+clouds(W,H,s,691,5,.03,.18)+birds(X(.6,.6),H*.1,s,'#7A8AB8');
  d+=hills(W,gy-30*s,s,'#D0E8B0',30,692)+treeRow(W,gy-8*s,s*.9,693,'#E8C060');
  d+=groundB(W,H,gy,'#ECE4D8','#DCD2C2')+fenceRow(W,gy+6*s,s,'#FFF6E8');
  for(let i=0;i<12;i++){const t=i/12;d+=SL(`M-400 ${n(gy+20*s+t*(H-gy))} H${n(W+400)}`,'#D4C8B4',1*s,' opacity=".35"')}
  d+=autumnTree(X(.92,.9),gy+30*s,s)+leaves(X(.92,.9),gy-80*s,s,6,694,['#FFB84A','#FF8A4A','#FFD27A'])+slide(X(.8,.7),gy+60*s,s*(Pp?.7:.8));
  const ar=Pp?[[.2,.58],[.5,.62],[.8,.6],[.3,.72],[.72,.74],[.16,.86]]:[[.12,.62],[.3,.7],[.52,.64],[.7,.86],[.16,.84],[.42,.92]];ar.forEach(([a,b],i)=>{d+=chalkArt(W*a,H*b,s*(Pp?1.2:1.5),i)});
  d+=hopGrid(X(.6,.5),H*(Pp?.96:.98),s*(Pp?1.6:1.8));
  d+=T(X(.22,.36),H*(Pp?.8:.78),s,[0,1,2,3].map(i=>R(-12+i*7,-3,5,10,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A'][i],2,` transform="rotate(${-20+i*12} ${-10+i*7} 2)"`)).join(''));
  const K=Pp?1.15:1;
  d+=kidM(X(.26,.2),H*(Pp?.7:.76),s*K,'zebra'==='x'?'bear':'bunny',{pose:'chalk',cl:kidsC[1],chalk:'#FFCB4D',happy:1})+kidM(X(.42,.66),H*(Pp?.84:.86),s*K,'puppy',{pose:'chalk',cl:kidsC[3],chalk:'#7EC6F0'})+kidM(X(.08,.84),H*(Pp?.9:.97),s*K,'cat',{pose:'wave',cl:kidsC[0],happy:1,look:1});
  d+=butterfly(X(.36,.3),gy-10*s,s,'#FFB8CC',1)+sparrow(X(.54,.5),gy+40*s,s*1.4,.4);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A4A','#FFCB4D','#FF9AB8'])},
 /* 64-2 後台：化妝鏡、服裝架、獅子頭套架、道具箱、貼好的電線、布幕邊邊（不拉不扯、不靠近舞台邊） */
 backstage64:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.58);let d=wallBG(W,H,'#F4E8F6','#E8D8EE')+wallDots(W,0,fy,s,701,'#FFFFFF');
  d+=planks(W,H,fy,s,'#E6D0E6','#D2BAD6',702);
  const cg=uid('cu');d+=`<defs>${lg(cg,[[0,'#E8607A'],[1,'#B83A58']],1,0)}</defs>`+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8s">${P(`M-400 0 H${n(X(.14,.1))} Q${n(X(.1,.06))} ${n(fy*.6)} ${n(X(.13,.09))} ${n(fy+20*s)} H-400Z`,`url(#${cg})`)}</g>`+beam([[X(.14,.1),fy*.2],[X(.18,.14),fy*.2],[X(.3,.3),H],[X(.14,.1),H]],.2,'#FFF6C8',4);
  d+=noteFlags(X(.2,.2),H*.08,X(.95,.98),H*.1,20*s,s)+festPoster(X(.4,.5),fy-130*s,s,-3)+photoFrame(X(.5,.66),fy-150*s,s,4)+starDoor(X(.64,.86),fy+4*s,s);
  d+=vanity(X(.8,.62),fy+40*s,s*(Pp?1.1:1.3))+costumeRack(X(.34,.36),fy+40*s,s*(Pp?1:1.15))+lionStand(X(.52,.2),fy+(Pp?120:60)*s,s*1.1)+propBox(X(.24,.62),fy+(Pp?150:120)*s,s*1.1)+cableTaped(X(.5,.5),fy+(Pp?190:150)*s,s*.9)+waterTable(X(.94,.86),fy+(Pp?150:60)*s,s)+flyRail(X(.2,.9),fy+6*s,s*.9);
  const K=Pp?1.15:1;
  d+=kidM(X(.62,.3),H*(Pp?.9:.94),s*K,'bunny',{pose:'play',prop:'script',cl:'#3A3A4A',hat:'ears',look:-1})+kidM(X(.42,.52),H*(Pp?.98:.98),s*K,'mouse',{pose:'stretch',cl:kidsC[4],happy:1})+kidM(X(.08,.12),H*(Pp?.96:.96),s*K,'chick',{pose:'stand',hold:'star',cl:kidsC[2],look:1});
  return d},
 /* 64-3 觀眾席：從舞台看下去，一排排紅色座位，觀眾坐好拍手、有人轉頭笑；出口小門 */
 seats64:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.34:.36);let d=wallBG(W,H,'#F6E8F2','#EAD6EA')+wallDots(W,0,fy,s,711,'#FFFFFF');
  for(let i=0;i<5;i++)d+=`<g class="rd4tw" style="animation-delay:-${i*.6}s;animation-duration:3s">${C(X(.1+i*.2,.1+i*.2),H*.05,8*s,'#FFF2A8')+C(X(.1+i*.2,.1+i*.2),H*.05,16*s,'#FFFFFF',' opacity=".3"')}</g>`;
  d+=exitDoor(X(.06,.08),fy+6*s,s)+exitDoor(X(.94,.92),fy+6*s,s)+noteFlags(X(.14,.18),H*.12,X(.86,.82),H*.12,30*s,s);
  d+=planks(W,H,fy,s,'#C8A0B8','#B08AA4',712);
  const rows=Pp?[.48,.6,.72,.84,.96]:[.5,.62,.74,.87,1];const kinds=['bunny','cat','bear','lamb','chick','mouse','puppy','piglet'];let n0=0;
  rows.forEach((ry,j)=>{const y=H*ry,k=s*(.7+j*.14),x0=X(.04,.04)-j*12*s,x1=X(.96,.96)+j*12*s;const cnt=Math.max(3,Math.round((x1-x0)/(60*k)));
   for(let i=0;i<=cnt;i++){const x=x0+(x1-x0)*i/cnt;d+=T(x,y,k,shd(0,1,22,2)+R(-22,-38,44,26,'#D84A68',8)+R(-20,-36,40,5,'#E8708A',3)+R(-24,-14,48,10,'#B83A58',3));if((i*3+j)%5===4||(!Pp&&j>=3&&x>W*.62))continue;
    d+=audM(x,y-8*k,k*.95,kinds[(n0++)%kinds.length],kidsC[(i+j)%6],x<W/2?1:-1,(i+j)%4)}});
  return d},
 /* 65-2 跳舞前先暖身：大舞台旁的草地（拉拉手、伸伸腰、綁好鞋帶、喝水） */
 warmup65:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.42:.48);let d=skyBG(W,H,'#8ACCF2','#FFE8CC');
  d+=sunAt(X(.86,.86),H*(Pp?.07:.12),s)+clouds(W,H,s,721,4,.02,.16)+birds(X(.3,.3),H*.08,s,'#8A7AB8');
  d+=hills(W,gy-30*s,s,'#E0E8B8',30,722)+treeRow(W,gy-8*s,s,723,'#F0B860');
  d+=T(X(.78,.7),gy+6*s,s*(Pp?.5:.6),bigStage(0,0,1,380).replace(/^<g transform="translate\(0 0\)">/,'<g>'));
  d+=groundB(W,H,gy,'#B8E096','#94CC74')+grassTex(W,H,gy,s,724,'#6DB85E');
  d+=bunting(-400,H*.04,W*.4,H*.06,28*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'])+balloonArch(X(.5,.5),gy+10*s,s*(Pp?.6:.7),120,150);
  d+=waterTable(X(.12,.16),gy+60*s,s*1.2)+autumnTree(X(.02,-.02),gy+30*s,s)+leaves(X(.02,.04),gy-80*s,s,5,725,['#FFB84A','#FF8A4A','#FFD27A']);
  const K=Pp?1.15:1.05,ps=Pp?[[.2,.7,'bunny','stretch'],[.5,.74,'cat','stretch'],[.8,.7,'bear','clap'],[.3,.86,'lamb','stretch'],[.66,.9,'chick','stand']]:[[.24,.74,'bunny','stretch'],[.38,.7,'cat','stretch'],[.52,.74,'bear','stretch'],[.3,.92,'lamb','clap'],[.46,.94,'chick','stretch'],[.66,.72,'mouse','stretch']];
  ps.forEach(([a,b,k,p],i)=>{d+=kidM(W*a,H*b,s*K,k,{pose:p,cl:kidsC[i%6],happy:i%2===0,look:a<.5?1:-1,skirt:i%3===1?'#FFB8D8':''})});
  d+=T(X(.12,.12),H*(Pp?.96:.96),s*1.3,E(0,-4,10,4,'#FF9AB8')+SL('M-6 -6 q4 -6 8 0 M0 -6 q4 -6 8 0','#FFFFFF',1.4));
  d+=confetti(W,H*.6,s,16,726);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A4A','#FFCB4D','#FF9AB8'])},
 /* 65-3 謝幕（季末 BG61_FIN）：大家站在大舞台上一起鞠躬，花束、紙花、聚光燈 */
 bow65:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.6:.7);let d=skyBG(W,H,'#8ACCF2','#FFE0C0','#FFCFA8');
  d+=`<g class="rd4tw" style="animation-duration:6s">${C(X(.88,.84),H*.14,70*s,'#FFE8B0',' opacity=".45"')}</g>`+C(X(.88,.84),H*.14,28*s,'#FFD890')+clouds(W,H,s,731,4,.02,.14);
  d+=hills(W,gy-120*s,s,'#E0E8B8',30,732)+treeRow(W,gy-100*s,s,733,'#F0B860');
  d+=T(X(.5,.5),gy,s*(Pp?.82:1.15),bigStage(0,0,1,Pp?440:520).replace(/^<g transform="translate\(0 0\)">/,'<g>'));
  d+=spotlight(X(.3,.3),-10*s,s,'#FFF6C8',-12)+spotlight(X(.7,.7),-10*s,s,'#FFE8F4',12);
  d+=groundB(W,H,gy+30*s,'#B8E096','#94CC74');
  const n0=Pp?5:7,sw=(Pp?.86:.7)*W;for(let i=0;i<n0;i++){const x=X(.5,.5)-sw/2+sw*i/(n0-1),k=['bunny','cat','bear','lamb','chick','mouse','puppy'][i];d+=kidM(x,gy-14*s,s*(Pp?.95:1),k,{pose:'stand',cl:kidsC[i%6],happy:1,bow:1,skirt:i%2?'#FFB8D8':''})}
  d+=picnicMat(X(.22,.3),H*(Pp?.9:.94),s*1.6,'#FF9AB8')+[[.08,.9,'bear'],[.2,.94,'bunny'],[.32,.9,'puppy'],[.44,.96,'piglet']].map(([a,b,k],i)=>Pp&&i>1?'':audM(X(a,a+.04),H*(Pp?b-.02:b),s*(Pp?1.1:1.05),k,kidsC[(i+3)%6],1,(i+1)%4)).join('');
  [[.58,.98],[.9,.9]].forEach(([a,b],i)=>{if(Pp&&i)return;d+=bouquet(W*a,H*b,s*2)});
  d+=confetti(W,H,s,46,734)+sparks(X(.5,.5),H*.2,s*1.4,10);
  return d}
});
