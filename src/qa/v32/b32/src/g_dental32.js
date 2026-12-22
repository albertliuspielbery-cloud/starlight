/* ---- g_dental32：小牙醫刷刷牙用的圖（給 A32）。全部圓潤、卡通，不畫牙齦細節、不畫血、不畫針筒。
 *   ART32.dental(animal,state)：animal＝dog cat bear bunny hippo beaver（陸地）otter dolphin seal（海底）；100×100。
 *     sit＝坐牙醫椅全身（會眨眼）；open／smile／scared＝鏡頭拉近的半身：坐在牙醫椅上，看得到頭、肩膀、圍兜、身體、椅背和扶手（頭身相連，不只畫頭）。
 *     open 張大嘴（可以刷），smile 刷完拿小鏡子笑，scared 怕怕、伸手握住主角的手。三個狀態構圖一樣，嘴巴位置 MG32。
 *   ART32.germ(k)：糖糖小細菌（亮亮的顏色、毛茸茸、調皮不可怕，沒有尖刺），k＝0～5。
 *   ART32.dentBG(kind,W,H)：room 幼兒園牙醫角／sea 海底牙醫站（預設 800×450，H>W 直放重排）；前中背景＋會動的小生命，中間下方留給病人和嘴巴特寫。ART32.dentChair()：牙醫椅 100×100。
 *   ART32.teeth(n,brushed)：疊在 open 上的牙齒（上下各 n/2 顆，位置跟 open 的嘴巴對齊），class 'a32xtooth' data-i 可以點。 ---- */
const DTA={dog:{c:'#F2DCC0',c2:'#D8B890',ear:'floppy',ec:'#C89A6A'},cat:{c:'#FFC98A',c2:'#E8A060',ear:'pointy'},bear:{c:'#C8946A',c2:'#A07048',ear:'round'},bunny:{c:'#FFFFFF',c2:'#E2DCEC',ear:'long'},
 hippo:{c:'#E2BCEA',c2:'#C49AD2',ear:'small',wide:1},beaver:{c:'#C8945E',c2:'#A06E40',ear:'round',buck:1},otter:{c:'#B8926E',c2:'#94704E',ear:'small',whisk:1,face:'#F2E2D0'},dolphin:{c:'#9CC8F0',c2:'#6EA2DC',ear:'none',snout:1,face:'#E8F4FF'},seal:{c:'#BCC8D8',c2:'#96A4BA',ear:'none',whisk:1,face:'#EEF2F8',spot:1}};
const dEars=(a,cx,cy,r)=>{const A=DTA[a]||DTA.dog;const c=A.c,c2=A.c2;
 if(A.ear==='floppy')return E(cx-r*.9,cy+r*.1,r*.32,r*.6,A.ec||c2,` transform="rotate(16 ${n(cx-r*.9)} ${n(cy+r*.1)})"`)+E(cx+r*.9,cy+r*.1,r*.32,r*.6,A.ec||c2,` transform="rotate(-16 ${n(cx+r*.9)} ${n(cy+r*.1)})"`);
 if(A.ear==='pointy')return P(`M${n(cx-r*.85)} ${n(cy-r*.3)} L${n(cx-r*.7)} ${n(cy-r*1.15)} L${n(cx-r*.2)} ${n(cy-r*.8)}Z M${n(cx+r*.85)} ${n(cy-r*.3)} L${n(cx+r*.7)} ${n(cy-r*1.15)} L${n(cx+r*.2)} ${n(cy-r*.8)}Z`,c)+P(`M${n(cx-r*.72)} ${n(cy-r*.5)} L${n(cx-r*.66)} ${n(cy-r*.95)} L${n(cx-r*.36)} ${n(cy-r*.76)}Z M${n(cx+r*.72)} ${n(cy-r*.5)} L${n(cx+r*.66)} ${n(cy-r*.95)} L${n(cx+r*.36)} ${n(cy-r*.76)}Z`,'#FFC8D4');
 if(A.ear==='round')return C(cx-r*.72,cy-r*.72,r*.3,c2)+C(cx+r*.72,cy-r*.72,r*.3,c2)+C(cx-r*.72,cy-r*.72,r*.16,'#F2C8A8')+C(cx+r*.72,cy-r*.72,r*.16,'#F2C8A8');
 if(A.ear==='long')return E(cx-r*.34,cy-r*1.2,r*.22,r*.62,c)+E(cx+r*.34,cy-r*1.2,r*.22,r*.62,c)+E(cx-r*.34,cy-r*1.16,r*.1,r*.44,'#FFC8D4')+E(cx+r*.34,cy-r*1.16,r*.1,r*.44,'#FFC8D4');
 if(A.ear==='small')return C(cx-r*.7,cy-r*.76,r*.2,c2)+C(cx+r*.7,cy-r*.76,r*.2,c2);return ''};
// 臉（cx,cy 中心、r 半徑；mouth＝smile／open／oh；eyes＝open／happy／up／worry）
function dFace(a,cx,cy,r,mouth,eyes){const A=DTA[a]||DTA.dog;const g=uid('df');let d=`<defs>${rg(g,[[0,lt(A.c,.3)],[.6,A.c],[1,A.c2]],.38,.32,.8)}</defs>`+dEars(a,cx,cy,r)+C(cx,cy,r,`url(#${g})`)+hi(cx-r*.4,cy-r*.55,r*.26,r*.12,.45,-20);
 if(A.face)d+=E(cx,cy+r*.28,r*.62,r*.5,A.face);if(A.spot)d+=[[-.5,-.5,.08],[.56,-.4,.06],[.3,-.72,.05]].map(([a2,b2,k2])=>C(cx+r*a2,cy+r*b2,r*k2,A.c2,' opacity=".7"')).join('');if(A.wide)d+=E(cx,cy+r*.36,r*.7,r*.44,lt(A.c,.25));
 const ey=cy-r*.18,ex=r*.36;
 if(eyes==='happy')d+=happyEyes(cx-ex,cx+ex,ey,r*.12);
 else if(eyes==='worry')d+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(cx-ex,ey,r*.1,r*.13)+eye(cx+ex,ey,r*.1,r*.13)}</g>`+SL(`M${n(cx-ex-r*.14)} ${n(ey-r*.24)} L${n(cx-ex+r*.12)} ${n(ey-r*.3)} M${n(cx+ex+r*.14)} ${n(ey-r*.24)} L${n(cx+ex-r*.12)} ${n(ey-r*.3)}`,'#5A4A6A',r*.05);
 else if(eyes==='up')d+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(cx-ex,ey-r*.04,r*.1,r*.13)+eye(cx+ex,ey-r*.04,r*.1,r*.13)}</g>`;
 else d+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(cx-ex,ey,r*.11,r*.14)+eye(cx+ex,ey,r*.11,r*.14)}</g>`;
 d+=cheek(cx-r*.58,cy+r*.14,r*.14,.6)+cheek(cx+r*.58,cy+r*.14,r*.14,.6);
 if(A.snout)d+=E(cx,cy+r*.34,r*.36,r*.22,lt(A.c,.2));
 if(!A.snout&&!A.wide)d+=E(cx,cy+r*.06,r*.12,r*.09,'#6A4A4A');else if(A.wide)d+=E(cx-r*.18,cy+r*.18,r*.06,r*.05,'#A880B8')+E(cx+r*.18,cy+r*.18,r*.06,r*.05,'#A880B8');
 if(A.whisk)d+=SL(`M${n(cx-r*.3)} ${n(cy+r*.12)} l${n(-r*.4)} ${n(-r*.06)} M${n(cx-r*.3)} ${n(cy+r*.2)} l${n(-r*.4)} ${n(r*.06)} M${n(cx+r*.3)} ${n(cy+r*.12)} l${n(r*.4)} ${n(-r*.06)} M${n(cx+r*.3)} ${n(cy+r*.2)} l${n(r*.4)} ${n(r*.06)}`,'#8A6A4A',r*.03,' opacity=".7"');
 const my=cy+r*.38;
 if(mouth==='big'){const m2=cy+r*.28;d+=P(`M${n(cx-r*.56)} ${n(m2)} Q${n(cx)} ${n(m2-r*.14)} ${n(cx+r*.56)} ${n(m2)} Q${n(cx+r*.52)} ${n(m2+r*.7)} ${n(cx)} ${n(m2+r*.72)} Q${n(cx-r*.52)} ${n(m2+r*.7)} ${n(cx-r*.56)} ${n(m2)}Z`,'#8A3A54')+E(cx,m2+r*.5,r*.3,r*.14,'#FF9AB0')+hi(cx+r*.1,m2+r*.46,r*.08,r*.03,.35)}
 else if(mouth==='open'){d+=P(`M${n(cx-r*.46)} ${n(my-r*.08)} Q${n(cx)} ${n(my-r*.2)} ${n(cx+r*.46)} ${n(my-r*.08)} Q${n(cx+r*.42)} ${n(my+r*.5)} ${n(cx)} ${n(my+r*.52)} Q${n(cx-r*.42)} ${n(my+r*.5)} ${n(cx-r*.46)} ${n(my-r*.08)}Z`,'#8A3A54')+E(cx,my+r*.36,r*.24,r*.12,'#FF9AB0')}
 else if(mouth==='oh')d+=E(cx,my+r*.06,r*.1,r*.12,'#8A3A54');
 else d+=P(`M${n(cx-r*.26)} ${n(my-r*.02)} Q${n(cx)} ${n(my+r*.3)} ${n(cx+r*.26)} ${n(my-r*.02)} Q${n(cx)} ${n(my+r*.08)} ${n(cx-r*.26)} ${n(my-r*.02)}Z`,'#8A3A54')+R(cx-r*.16,my,r*.32,r*.08,'#FFFFFF',r*.03);
 if(A.buck&&mouth!=='open'&&mouth!=='big')d+=R(cx-r*.1,my+r*.02,r*.09,r*.14,'#FFFFFF',r*.02)+R(cx+r*.01,my+r*.02,r*.09,r*.14,'#FFFFFF',r*.02);
 return d}
// 張嘴特寫（open）的嘴巴位置；ART32.teeth 的牙齒跟它對齊
const MG32={cx:50,cy:38,r:29};
const teeth32=(n2=10,brushed=false,G=MG32)=>{const cx=G.cx,cy=G.cy,r=G.r,my=cy+r*.28;let d='';const half=Math.max(2,Math.min(8,Math.round(n2/2))),span=r*.84,w=span/half,h=r*.19;
 for(let row=0;row<2;row++)for(let i=0;i<half;i++){const x=cx-span/2+w*(i+.5),u=(x-cx)/(r*.56),tt=(x-(cx-r*.56))/(r*1.12);
  const y=row?my+r*.68*Math.sqrt(Math.max(0,1-u*u))-h-r*.03:my-r*.28*tt*(1-tt)+r*.02;
  d+=`<g class="a32xtooth" data-i="${row*half+i}">${R(x-w*.45,y,w*.9,h,'#FFFFFF',w*.3)+R(x-w*.45,row?y:y+h*.72,w*.9,h*.28,'#EEF4FA',w*.14)+hi(x-w*.15,y+h*.38,w*.1,h*.2,.75)}</g>`}
 if(brushed)d+=`<g class="rd4tw">${[[cx-r*.3,my+r*.06],[cx+r*.34,my+r*.1],[cx+r*.04,my+r*.62]].map(([x,y])=>P(star5(x,y,r*.08),'#FFF2A8')).join('')}</g>`;return d};
const dentChairIn=()=>shd(50,94,36,3.4)+R(46,70,8,22,'#C8CCDC',2)+E(50,92,20,4,'#B8BCD0')+P('M18 62 Q16 50 26 50 H70 Q80 50 82 60 L84 70 H20Z','#7CD8C0')+P('M60 22 Q58 14 66 14 H74 Q80 14 80 22 V60 H62Z','#7CD8C0')+P('M60 22 Q58 14 66 14 H74 Q72 16 70 22 V60 H62Z','#A8EAD8')+R(16,58,10,6,'#5CC4A8',3)+R(80,58,10,6,'#5CC4A8',3)+SL('M80 20 Q90 6 76 2 Q64 0 60 8','#C8CCDC',2.4)+E(58,10,8,5,'#FFF2B0')+E(58,10,5,3,'#FFFFFF');
// 鏡頭拉近的半身：椅背、頭枕、扶手、身體、圍兜、手（頭畫在最上面，跟身體連在一起）
const cuBody=(a,st)=>{const A=DTA[a]||DTA.dog,c=A.c,c2=A.c2,gb=uid('cb'),gc=uid('cc');
 let d=`<defs>${lg(gc,[[0,'#B4F0DE'],[1,'#68C9B0']])}${rg(gb,[[0,lt(c,.3)],[.6,c],[1,c2]],.45,.3,.9)}</defs>`;
 d+=R(12,46,76,62,`url(#${gc})`,18)+hi(20,58,3.4,12,.35)+R(20,0,60,36,`url(#${gc})`,16)+hi(28,6,7,2.4,.45);
 d+=R(-2,80,28,11,'#5CC4A8',5.5)+R(74,80,28,11,'#5CC4A8',5.5)+hi(7,82,6,1.6,.45)+hi(83,82,6,1.6,.45);
 d+=P('M21 106 Q19 74 31 64 Q50 56 69 64 Q81 74 79 106Z',`url(#${gb})`);
 d+=P('M31 67 Q18 71 13 81 Q13 87 19 86 Q24 78 34 75Z',c)+E(16,83,6.4,4.4,c2)+hi(14,81.6,2,1,.4);
 if(st==='scared')d+=P('M69 67 Q80 64 85 57 Q90 60 89 65 Q83 73 67 75Z',c)+R(93,50,14,15,'#FFB8CC',6)+E(88,60,5.6,4.4,c2)+C(91.5,58.5,4.6,'#FFE4D4')+hi(90,57,1.6,1,.6);
 else if(st==='smile')d+=P('M69 67 Q82 67 84 58 Q88 56 90 59 Q88 73 67 75Z',c)+R(85,45,3,12,'#FFCB4D',1.5)+C(86.5,39,8.6,'#FFCB4D')+C(86.5,39,6.8,'#DFF4FF')+hi(84.6,36.6,2,3,.85,-20)+E(87,57,5,4,c2);
 else d+=P('M69 67 Q82 71 87 81 Q87 87 81 86 Q76 78 66 75Z',c)+E(84,83,6.4,4.4,c2)+hi(82,81.6,2,1,.4);
 d+=P('M33 64 Q50 72 67 64 L70 91 Q60 97 50 97 Q40 97 30 91Z','#C6EAFB')+SL('M30.6 90.6 Q40 96.4 50 96.4 Q60 96.4 69.4 90.6','#8FCFF2',1.8)+[[38,84],[62,84],[50,92]].map(([x,y])=>C(x,y,1.2,'#FFFFFF',' opacity=".8"')).join('')+
  P('M44 76 Q44 71.6 47 71.6 Q50 72.6 53 71.6 Q56 71.6 56 76 Q56 82 54 87.6 Q53 89.6 52 87.6 L50 82.6 L48 87.6 Q47 89.6 46 87.6 Q44 82 44 76Z','#FFFFFF')+hi(47,75,1.2,2,.9)+
  SL('M33 64 Q50 59 67 64','#9AB0C8',.9)+C(34,64.4,1.6,'#9AB0C8')+C(66,64.4,1.6,'#9AB0C8')+hi(38,68,4,1.4,.45);
 return d};
const DENT={
 dental:(a,st)=>{a=DTA[a]?a:'dog';st=st||'sit';let d='';
  if(st==='sit'){const A=DTA[a];const g=uid('db');d+=dentChairIn()+`<defs>${rg(g,[[0,lt(A.c,.3)],[.6,A.c],[1,A.c2]],.38,.3,.8)}</defs>`+E(46,66,16,12,`url(#${g})`)+E(46,70,9,7,lt(A.c,.4))+E(36,76,5,3.4,A.c2)+E(56,76,5,3.4,A.c2)+C(32,60,4.4,A.c)+C(60,60,4.4,A.c)+P('M34 58 Q46 66 58 58 L56 64 Q46 70 36 64Z','#BFE6FA')+dFace(a,46,40,15,'smile','open')}
  else{const G=MG32;d+=cuBody(a,st);
   if(st==='open')d+=dFace(a,G.cx,G.cy,G.r,'big','up')+teeth32(10,false,G);
   else if(st==='smile')d+=dFace(a,G.cx,G.cy,G.r,'smile','happy')+`<g class="rd4tw">${[[14,18],[74,10],[10,56]].map(([x,y])=>P(star5(x,y,4),'#FFF2A8')).join('')}</g>`;
   else d+=dFace(a,G.cx,G.cy,G.r,'oh','worry')}
  return svgW('0 0 100 100',d,'a32xdent a32xdent-'+a+' a32xdent-'+st)},
 germ:k=>{k=(k|0)%6;const c=['#8EDB6A','#FF9AC8','#FFB65C','#7CCCF6','#B9A0FF','#FFD65A'][k],g=uid('gm'),cx=50,cy=54;
  const fz=(R0,N,amp,ph)=>{let q='';for(let i=0;i<N;i++){const a0=i/N*Math.PI*2+ph,a1=(i+1)/N*Math.PI*2+ph,am=(a0+a1)/2;q+=(i?'':`M${n(cx+R0*Math.cos(a0))} ${n(cy+R0*Math.sin(a0))}`)+` Q${n(cx+(R0+amp*2)*Math.cos(am))} ${n(cy+(R0+amp*2)*Math.sin(am))} ${n(cx+R0*Math.cos(a1))} ${n(cy+R0*Math.sin(a1))}`}return q+'Z'};
  let s=`<defs>${rg(g,[[0,lt(c,.55)],[.62,lt(c,.08)],[1,dk(c,.06)]],.42,.36,.72)}</defs>`+shd(50,93,22,3,.12)+E(40,88,6,4,dk(c,.05))+E(60,88,6,4,dk(c,.05));
  s+=P(fz(29,24,2.2,.13),lt(c,.35),' opacity=".55"')+P(fz(27,34,1.5,0),`url(#${g})`);
  s+=[...Array(12)].map((_,i)=>{const a=i/12*Math.PI*2+.3,r1=20,r2=25;return SL(`M${n(cx+r1*Math.cos(a))} ${n(cy+r1*Math.sin(a))} Q${n(cx+(r1+3)*Math.cos(a+.12))} ${n(cy+(r1+3)*Math.sin(a+.12))} ${n(cx+r2*Math.cos(a+.05))} ${n(cy+r2*Math.sin(a+.05))}`,'#FFFFFF',1.2,' opacity=".38"')}).join('');
  s+=hi(39,38,8,4,.55,-24)+hi(62,70,4,2,.25,-24);
  s+=SL('M46 28 Q42 18 48 16 Q53 15 51 21','#FFFFFF',3.2,' opacity=".0"')+SL('M47 28 Q43 19 48.6 17 Q53 16 51 21',lt(c,.2),3.4)+SL('M53 28 Q56 20 61 21 Q64 23 61 26',lt(c,.2),3)+C(51,21,1.6,lt(c,.5));
  const W2=(x,y)=>SL(`M${n(x-3.6)} ${n(y+1)} Q${n(x)} ${n(y-3)} ${n(x+3.6)} ${n(y+1)}`,'#3A2A4A',1.8);
  const F=[()=>eye(42,50,3.6,4.4)+eye(58,50,3.6,4.4)+P('M43 60 Q50 67 57 60 Q50 63 43 60Z','#7A3A54')+R(48.6,60.6,3,2.4,'#FFFFFF',.8),
   ()=>eye(42,50,3.6,4.4)+W2(58,50)+P('M44 60 Q50 65 56 60Z','#7A3A54')+E(52.6,63.4,2.6,2.2,'#FF8FA8'),
   ()=>eye(42,49,4,4.8)+eye(58,49,4,4.8)+E(50,62,3.2,3.6,'#7A3A54')+E(50,63.6,1.8,1.2,'#FF8FA8'),
   ()=>E(42,50,3.6,4.2,'#FFFFFF')+E(58,50,3.6,4.2,'#FFFFFF')+C(44,50.6,2.4,'#3A2A4A')+C(60,50.6,2.4,'#3A2A4A')+C(44.6,49.6,.8,'#FFFFFF')+C(60.6,49.6,.8,'#FFFFFF')+SL('M44 61 Q50 64 56 59','#7A3A54',1.8),
   ()=>happyEyes(42,58,50,3.4,'#3A2A4A')+P('M43 59 Q50 68 57 59Z','#7A3A54')+E(50,64,2.6,1.6,'#FF8FA8'),
   ()=>eye(42,50,3.6,4.4)+eye(58,50,3.6,4.4)+P('M42 60 Q50 66 58 60 Q50 62.4 42 60Z','#7A3A54')+R(45.6,60.6,2.6,2,'#FFFFFF',.6)+R(51.8,60.6,2.6,2,'#FFFFFF',.6)][k];
  return svgW('0 0 100 100',s+F()+cheek(34,58,3.4,.6)+cheek(66,58,3.4,.6),'a32xgerm')},
 dentChair:k=>svgW('0 0 100 100',k==='sea'?dentChairIn().replace(/#7CD8C0/g,'#8ECDF4').replace(/#A8EAD8/g,'#C4E8FA').replace(/#5CC4A8/g,'#5EA8E0'):dentChairIn(),'a32xchair'),
 dentBG:(kind,W,H)=>{W=W||800;H=H||450;const {Pp,s}=sc(W,H);const X=X_(W,Pp);let d='';
  if(kind==='sea'){const g=uid('sea'),fy=H*(Pp?.8:.82);d+=`<defs>${lg(g,[[0,'#A2E8FC'],[.45,'#4DB8EE'],[1,'#3486CE']])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`);
   d+=[0,1,2,3].map(i=>`<g class="rd4tw" style="animation-duration:${6+i}s">${P(`M${n(X(.1+i*.25))} -10 L${n(X(.18+i*.25))} -10 L${n(X(.3+i*.25))} ${n(H)} L${n(X(.14+i*.25))} ${n(H)}Z`,'#FFFFFF',' opacity=".12"')}</g>`).join('');
   d+=P(`M-400 ${n(fy-30*s)} `+[...Array(14)].map((_,i)=>`Q${n(-400+(i+.5)*(W+800)/14)} ${n(fy-(i%3?78:58)*s)} ${n(-400+(i+1)*(W+800)/14)} ${n(fy-30*s)}`).join(' ')+` V${n(H)} H-400Z`,'#7CC6EE',' opacity=".55"');
   d+=[[.12,.55],[.36,.7],[.66,.6],[.9,.72]].map(([a,k])=>T(X(a),fy-24*s,s*k,SL('M0 0 V-40 M0 -16 Q-12 -20 -16 -36 M0 -26 Q12 -28 16 -44 M-16 -36 Q-22 -44 -20 -52','#A8D8F4',6,' opacity=".7"'))).join('');
   d+=`<g class="a32xswim" style="animation-duration:14s">${[[.52,.2],[.56,.16],[.6,.21],[.55,.25],[.63,.17]].map(([a,b])=>T(X(a),H*b,s*.7,E(0,0,6,3.6,'#FFF2A8')+P('M5 0 l5 -4 v8z','#FFF2A8')+C(-2.4,-.8,.9,'#2A1E36'))).join('')}</g>`;
   d+=P(`M-400 ${n(fy)} Q${n(W*.3)} ${n(fy-14*s)} ${n(W*.6)} ${n(fy-4*s)} T${n(W+400)} ${n(fy-8*s)} V${n(H+10)} H-400Z`,'#F6D492')+[...Array(10)].map((_,i)=>C(X(.05+i*.1),fy+(10+i%3*12)*s,(1.6+i%2)*s,'#E2C48C')).join('');
   const kelp=(x,y,k,c,du)=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:${du}s">${T(x,y,k,[-8,0,8].map((o,j)=>SL(`M${o} 0 Q${o-10} -20 ${o} -40 Q${o+10} -58 ${o} ${-70-j*8}`,j===1?lt(c,.12):c,6)).join(''))}</g>`;
   d+=kelp(X(.06),fy+6*s,s*1.1,'#4FAF6A',5)+kelp(X(.2),fy,s*.8,'#6CC46A',6)+kelp(X(.8),fy,s*.9,'#5ABA70',5.5)+kelp(X(.95),fy+6*s,s*1.2,'#4FAF6A',6.5);
   const coralB=(x,y,k,c)=>T(x,y,k,SL('M0 0 V-24 M0 -10 Q-10 -14 -13 -28 M0 -18 Q10 -20 13 -34 M-13 -28 Q-18 -32 -18 -40 M13 -34 Q18 -38 16 -46',c,5.4)+[[0,-24],[-18,-40],[16,-46],[-13,-28],[13,-34]].map(([a,b])=>C(a,b,3.2,lt(c,.3))).join(''));
   d+=coralB(X(.14),fy+4*s,s*1.2,'#FF8FB8')+coralB(X(.88),fy+4*s,s*1.1,'#FFB84A')+coralB(X(.3),fy+8*s,s*.8,'#B8A4F4');
   d+=[[.24,'#FF8FB8'],[.72,'#FFB84A'],[.8,'#B8A4F4']].map(([a,c])=>T(X(a),fy+10*s,s,C(-10,-10,9,c)+C(4,-18,11,lt(c,.15))+C(14,-6,8,dk(c,.08))+[[-10,-14],[4,-22],[14,-10]].map(([x,y])=>C(x,y,2,'#FFFFFF',' opacity=".6"')).join(''))).join('');
   d+=T(X(.66),fy+14*s,s,`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:4s">${[-12,-6,0,6,12].map(o=>SL(`M${o*.6} 0 Q${o} -10 ${o*1.3} -18`,'#FFB8D8',4)+C(o*1.3,-18,2.4,'#FFE0EE')).join('')}</g>`+E(0,0,12,4,'#E888B8'));
   d+=T(X(.44),fy+16*s,s*.8,E(0,0,30,10,'#A8B4C8')+E(-14,-6,16,9,'#BCC6D6')+hi(-16,-10,6,2,.4))+T(X(.9),fy+22*s,s,starfish(0,0,2.4))+T(X(.12),fy+26*s,s,shell(0,0,2.4))+T(X(.56),fy+28*s,s,shell(0,0,1.8,'#FFE0EC'));
   d+=`<g class="a32xswim" style="animation-duration:11s">${T(X(.34),fy+18*s,s,shd(0,4,10,2)+E(0,0,10,7,'#FF8A6A')+E(-11,-2,4,3,'#FF8A6A')+E(11,-2,4,3,'#FF8A6A')+SL('M-6 -6 v-5 M6 -6 v-5','#FF8A6A',1.6)+C(-6,-12,2,'#FFFFFF')+C(6,-12,2,'#FFFFFF')+C(-6,-12,1,'#2A1E36')+C(6,-12,1,'#2A1E36')+smile(0,1,3,2,'#A84A3A',1.2)+hi(-3,-3,3,1.4,.4))}</g>`;
   d+=[[.24,.32,'#FFCB4D'],[.74,.26,'#FF9A6A'],[.46,.12,'#B8A4F4'],[.9,.42,'#7EE0C8']].map(([a,b,c],i)=>`<g class="a32xswim" style="animation-delay:-${i*2}s">${T(X(a),H*b,s*1.4,E(0,0,10,6,c)+P('M8 0 l8 -6 v12z',c)+C(-4,-1,1.4,'#2A1E36')+SL('M-1 -4 q2 4 0 8','#FFFFFF',1,' opacity=".6"'))}</g>`).join('');
   d+=[...Array(10)].map((_,i)=>`<g class="a32xbub" style="animation-delay:-${(i*.7).toFixed(1)}s;animation-duration:${(5+i%3).toFixed(1)}s">${C(X(.06+i*.1),fy-(i%4)*30*s,(3+i%3*2)*s,'#FFFFFF',' opacity=".7"')+C(X(.06+i*.1)-1.2*s,fy-(i%4)*30*s-1.2*s,1.2*s,'#FFFFFF')}</g>`).join('');
   d+=`<g class="a32xswim" style="animation-duration:16s;animation-delay:-5s">${T(X(.8,.72),H*(Pp?.42:.36),s*(Pp?1.3:1.1),E(-22,-2,6,4,'#8ED29A',' transform="rotate(-20 -22 -2)"')+E(18,10,6,4,'#8ED29A',' transform="rotate(30 18 10)"')+E(-14,12,5,3.4,'#8ED29A')+E(0,0,20,14,'#6CBF7A')+E(0,-2,16,11,'#9AD8A4')+[[-6,-6],[6,-6],[0,3],[-9,3],[9,3]].map(([x,y])=>E(x,y,3.4,2.6,'#6CBF7A',' opacity=".7"')).join('')+C(-26,-6,7,'#9AD8A4')+eye(-28,-8,1.4,1.7)+smile(-25,-4,2.4,1.4,'#3A6A4A',1)+cheek(-30,-4,1.4,.6)+hi(-6,-8,5,2,.35))}</g>`+(Pp?`<g class="a32xswim" style="animation-duration:10s">${T(X(.3),H*.5,s*1.3,E(0,0,10,6,'#FF8FB8')+P('M8 0 l8 -6 v12z','#FF8FB8')+C(-4,-1,1.4,'#2A1E36'))}</g>`:'');
   d+=kelp(X(-.02),H+10*s,s*1.8,'#3E9A5A',7)+kelp(X(1.02),H+10*s,s*1.7,'#3E9A5A',6)}
  else{const fy=H*(Pp?.56:.62);
   d+=wallC32(W,H,fy,s,{a:'#BDEBF8',b:'#A0DDF2',pat:'heart',w1:'#FFB08A',rail:'#FFFFFF',wd:1})+floorC32(W,H,fy,s,{a:'#F8F2FC',b:'#EAE0F4',every:3})+flagsTop(W,H,s);
   const wx=X(.64,.78),wy=fy-(Pp?190:62)*s;
   d+=winView32(wx,wy,s,120,100,{seed:21})+curtains(wx,wy,s,120,100,'#BFE6FA')+sparrow(wx-34*s,wy+1*s,s,1)+T(wx+30*s,wy-2*s,s*.8,plantPot(0,0,1,'#FFCB4D'))+
    beam([[wx-60*s,wy-100*s],[wx+60*s,wy-100*s],[wx+20*s,H],[wx-150*s,H]],.08);
   d+=T(X(.2,.26),fy-(Pp?300:158)*s,s*1.35,R(-46,-38,92,76,'#FFFFFF',8)+R(-46,-38,92,14,'#7CD8C0',8)+P('M-16 -16 Q-16 -24 -9 -24 Q-4 -22 1 -24 Q8 -24 8 -16 Q8 -4 4 8 Q3 11 1 8 L-4 -1 L-9 8 Q-11 11 -12 8 Q-16 -4 -16 -16Z','#F4FBFF')+eye(-8,-12,1.8,2.2)+eye(1,-12,1.8,2.2)+smile(-3.6,-5,3,2,'#5A6A8A',1.2)+cheek(-12,-7,1.8,.6)+cheek(5,-7,1.8,.6)+
    T(20,-4,1,R(-2,-20,4,26,'#7EC6F0',2)+R(-4,-26,8,8,'#FFFFFF',2)+R(-3,-25,6,3,'#FF9AB8',1))+[[14,-26,3],[28,-14,2.4],[22,-30,1.8]].map(([x,y,r])=>C(x,y,r,'#FFFFFF',' stroke="#B8E0F2" stroke-width=".8"')).join('')+P(star5(-34,-20,4),'#FFCB4D')+P(star5(34,22,3.4),'#FF9AB8'));
   d+=T(X(.52,.62),0,s*(Pp?1.2:1.5),`<g class="rd4sw" style="transform-box:view-box;transform-origin:0px 0px;animation-duration:6s">${SL('M0 0 V36','#C8B8A8',1.2)+SL('M-30 40 Q0 32 30 40','#E8B878',2.4)+SL('M-30 40 V56 M0 36 V64 M30 40 V54','#C8B8A8',1)+P(star5(-30,62,7),'#FFCB4D')+T(0,72,.55,P('M-12 -10 Q-12 -18 -6 -18 Q0 -16 6 -18 Q12 -18 12 -10 Q12 0 8 10 Q6 14 4 10 L0 2 L-4 10 Q-6 14 -8 10 Q-12 0 -12 -10Z','#FFFFFF')+eye(-4,-8,1.6,2)+eye(4,-8,1.6,2)+smile(0,-2,3,2,'#5A6A8A',1.2))+P(heartP(30,60,6),'#FF9AB8')}</g>`);
   d+=wallClock(X(.44,.2),fy-(Pp?190:156)*s,s,10,0);
   d+=rugC32(X(.5),fy+(Pp?150:70)*s,s,150,26);
   const toothM=(x,y,k)=>T(x,y,k,shd(0,0,12,2)+P('M-12 -30 Q-12 -40 -5 -40 Q0 -38 5 -40 Q12 -40 12 -30 Q12 -16 8 -4 Q6 0 4 -4 L0 -14 L-4 -4 Q-6 0 -8 -4 Q-12 -16 -12 -30Z','#FFFFFF')+E(4,-16,5,10,'#EEF4FA')+hi(-6,-32,2.4,4,.8)+eye(-4,-28,1.6,2)+eye(4,-28,1.6,2)+smile(0,-23,2.6,1.8,'#5A6A8A',1)+cheek(-7,-24,1.6,.6)+cheek(7,-24,1.6,.6));
   d+=T(X(.36,.14),fy+16*s,s*(Pp?.9:1.15),shd(0,2,52,5)+R(-48,-158,96,158,'#FFFFFF',8)+R(-48,-158,96,12,'#7CD8C0',8)+R(-42,-142,84,130,'#D9F2EA',4)+R(-42,-100,84,4,'#B8E6D4',2)+R(-42,-58,84,4,'#B8E6D4',2)+
    toothM(-18,-102,.9)+toothM(16,-102,1.1)+brushCup(-26,-60,1.3)+brushCup(-6,-60,1.3)+brushCup(14,-60,1.3)+T(32,-60,1,R(-6,-12,12,12,'#FFB8CC',3)+R(-2,-24,2.6,14,'#8ED27A',1.2)+R(-2.6,-28,3.8,5,'#FFFFFF',1))+
    pasteTube(-18,-18,1.2)+pasteTube(16,-22,1.1)+T(26,-14,1,duckT(0,0,.9,.6))+R(-42,-142,42,130,'#FFFFFF',4,' opacity=".16"')+R(0,-142,42,130,'#FFFFFF',4,' opacity=".1"')+SL('M-36 -118 L-22 -132 M-30 -104 L-14 -120 M8 -40 L20 -52','#FFFFFF',2,' opacity=".7"')+C(-4,-78,2,'#B8E6D4')+C(4,-78,2,'#B8E6D4'));
   const fishS=(c,f)=>`<g transform="scale(${f?-1:1} 1)">${E(0,0,9,6,c)+P('M7 0 l8 -6 v12z',c)+C(-4,-1.4,1.3,'#2A1E36')+SL('M-1 -4 q2 4 0 8','#FFFFFF',1,' opacity=".6"')}</g>`;
   const tx=X(.86,.8),ty=fy+(Pp?-8:18)*s,tg=uid('ft');
   d+=cabinetLow(tx,ty,s*1.15,124,'#FFFFFF')+T(tx,ty-50.6*s,s*1.15,`<defs>${lg(tg,[[0,'#DDF6FF'],[1,'#8ED2F4']])}</defs>`+R(-52,-62,104,62,`url(#${tg})`,6,' opacity=".94"')+P('M-50 -2 Q-20 -12 0 -6 Q24 -12 50 -4 V-1 H-50Z','#F2DCA8')+
    [[-34,5],[36,6.4]].map(([x,du])=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:${du}s">${SL(`M${x} -4 Q${x-6} -20 ${x+2} -32 Q${x+8} -42 ${x+2} -50`,'#6CC46A',4)}</g>`).join('')+C(-12,-5,3,'#FF9AB8')+C(-4,-4,2.4,'#B8A4F4')+C(20,-5,3,'#FFCB4D')+
    `<g class="a32xswim">${T(-6,-36,1,fishS('#FF9A6A'))}</g><g class="a32xswim" style="animation-delay:-4s;animation-duration:7s">${T(12,-20,.8,fishS('#FFCB4D',1))}</g>`+
    [0,1,2].map(i=>`<g class="a32xtbub" style="animation-delay:-${i*1.2}s">${C(28+i*3,-10,1.6+i*.5,'#FFFFFF',' opacity=".85"')}</g>`).join('')+R(-56,-66,112,7,'#7CD8C0',3)+hi(-42,-48,3,10,.55));
   if(Pp)d+=T(X(.27,.2),fy+(Pp?60:44)*s,s,shd(0,2,40,4)+R(-38,-22,76,10,'#FFCB8A',5)+R(-34,-12,6,14,'#E8A868',2)+R(28,-12,6,14,'#E8A868',2)+T(-14,-22,.9,C(0,-10,8,'#C8946A')+C(-6,-17,3,'#C8946A')+C(6,-17,3,'#C8946A')+eye(-3,-11,1.2,1.4)+eye(3,-11,1.2,1.4)+E(0,-7,2,1.4,'#6A4A4A')+E(0,4,9,7,'#C8946A'))+T(16,-24,1,R(-10,-2,20,4,'#7EC6F0',1)+R(-10,-6,20,4,'#FF9AB8',1)));
   d+=T(X(.52,.38),fy-(Pp?170:60)*s,s,R(-44,0,88,6,'#FFFFFF',3)+R(-40,6,6,8,'#E0E4F0',1)+R(34,6,6,8,'#E0E4F0',1)+T(-26,0,1,R(-7,-20,14,3,'#E8B878',1)+P('M-6 -17 L6 -17 L0 -10Z M-6 -3 L6 -3 L0 -10Z','#BFE6FA')+P('M-4 -5 L4 -5 L0 -9Z','#FFCB4D')+R(-7,-3,14,3,'#E8B878',1))+T(0,0,.8,C(0,-10,8,'#FFFFFF')+C(-6,-17,3,'#FFFFFF')+C(6,-17,3,'#FFFFFF')+C(-6,-17,1.6,'#FFC8D4')+C(6,-17,1.6,'#FFC8D4')+eye(-3,-11,1.2,1.4)+eye(3,-11,1.2,1.4)+E(0,-7,1.6,1.2,'#FF9AB0')+E(0,4,9,7,'#FFFFFF'))+T(26,0,1,plantPot(0,0,1,'#B8A4F4')))+
    [[.45,.4,-96,'#FFCB4D'],[.53,.6,-120,'#FF9AB8'],[.4,.7,-60,'#7EC6F0'],[.58,.32,-70,'#8ED27A']].map(([a,b,y,c],i)=>i%2?P(heartP(X(a,b),fy+(Pp?y*1.6:y)*s,5*s),c,' opacity=".55"'):P(star5(X(a,b),fy+(Pp?y*1.6:y)*s,6*s),c,' opacity=".55"')).join('');
   d+=(Pp?T(X(.17,.12),H-(Pp?120:26)*s,s,shd(0,2,26,4)+P('M-24 -20 L24 -20 L20 0 L-20 0Z','#E8B878')+SL('M-22 -12 H22 M-21 -6 H21','#D09A5A',1.4)+C(-10,-24,7,'#FF9AB8')+C(6,-26,8,'#7EC6F0')+C(16,-22,5,'#FFCB4D')+hi(-12,-27,2,1.2,.6)+hi(4,-29,2.4,1.4,.6)):'')+
   plantPot(X(.03,.06),H-(Pp?30:16)*s,s*2.4,'#7EC6F0')+plantPot(X(.97,.94),H-(Pp?24:12)*s,s*2,'#FF9AB8')}
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="a32xscene a32xdbg" aria-hidden="true">${d}</svg>`},
 teeth:(nn,b)=>svgW('0 0 100 100',teeth32(nn||10,!!b,MG32),'a32xteeth')};
