/* ---- a3_mini：照 3.1 B31 的 e_mini.js 原樣複製（場景、角色共用小幫手；class 沿用 a31x，CSS 由 n31e 提供） ---- */
/* ---- e_mini：場景裡的小朋友（動物）——圓潤全身、穿衣服、會眨眼、頭會晃；姿勢 stand／wave／clap／play／paint／sit／back ---- */
const MKC={human:['#FFE4D4','#F2C4AE'],bunny:['#FFFFFF','#E2DCEC'],cat:['#FFC98A','#E8A060'],bear:['#C8946A','#A07048'],puppy:['#F2DCC0','#D8B890'],piglet:['#FFC8D4','#EFA2B6'],mouse:['#CBCBDB','#A8A8BE'],chick:['#FFE27A','#F2C040'],lamb:['#FFF6E8','#E8D8C0']};
// 手上的道具（hx,hy＝右手；lx,ly＝左手）
const MPROP={
 drum:()=>T(50,76,1,R(-11,-5,22,12,'#E8504A',2)+E(0,-5,11,3.4,'#FFF8EC')+E(0,7,11,3,'#C8403A')+[-7,-2,3,8].map(a=>SL(`M${a} -3 L${a+2} 6`,'#FFE08A',1)).join(''))+`<g class="a31xwv" style="transform-box:view-box;transform-origin:36px 68px;animation-duration:.5s">${SL('M36 68 L46 64','#E8C090',1.8)+C(46,64,1.6,'#FFF2DE')}</g><g class="a31xwv" style="transform-box:view-box;transform-origin:64px 68px;animation-duration:.5s;animation-delay:-.25s">${SL('M64 68 L54 64','#E8C090',1.8)+C(54,64,1.6,'#FFF2DE')}</g>`,
 flute:()=>R(30,47,40,3.4,'#D8B070',1.6)+[38,43,48,53,58].map(x=>C(x,48.7,.8,'#8A6A3A')).join('')+R(30,47,3,3.4,'#B8884A',1),
 violin:()=>`<g transform="rotate(-28 40 58)">${E(40,62,7,9,'#C8702E')+E(40,55,5.4,6,'#C8702E')+R(39,36,2.4,16,'#6A3A2A',1)+SL('M38 52 V68 M41.6 52 V68','#FFE8C8',.5)+E(40,60,2,1,'#6A3A2A')}</g>`+`<g class="a31xwv" style="transform-box:view-box;transform-origin:66px 66px;animation-duration:1.2s">${SL('M66 66 L40 50','#E8D8C0',1.4)}</g>`,
 guitar:()=>`<g transform="rotate(32 50 68)">${E(50,72,10,8,'#E8A050')+E(50,64,7.6,6,'#E8A050')+C(50,69,2.6,'#8A5A3A')+R(48.6,40,2.8,24,'#9A6A42',1)+R(47.6,37,4.8,5,'#7A4A2A',1)+SL('M49.4 44 V76 M50.6 44 V76','#FFF2DE',.4)}</g>`,
 tri:()=>SL('M64 70 L60 54','#B8B0C8',1)+P('M54 58 L66 58 L60 47Z','none',' stroke="#C8C8D8" stroke-width="1.8"')+`<g class="a31xwv" style="transform-box:view-box;transform-origin:34px 68px;animation-duration:.6s">${SL('M34 68 L54 54','#C8C8D8',1.4)}</g>`,
 maracas:()=>`<g class="a31xmar" style="transform-box:view-box;transform-origin:32px 70px">${maraca(32,70,28,58,'#FF8A80')}</g><g class="a31xmar" style="transform-box:view-box;transform-origin:68px 70px;animation-delay:-.2s">${maraca(68,70,72,58,'#FFCB4D')}</g>`,
 tamb:()=>`<g class="a31xmar" style="transform-box:view-box;transform-origin:68px 66px">${C(70,56,8,'none',' stroke="#E8B060" stroke-width="3"')+C(70,56,6.4,'#FFF6E0',' opacity=".9"')+[0,90,180,270].map(a=>C(70+8*Math.cos(a*D2R),56+8*Math.sin(a*D2R),1.6,'#FFD24D')).join('')}</g>`,
 brush:()=>palette(31,77,-10)+`<g class="a31xwv" style="transform-box:view-box;transform-origin:68px 62px;animation-duration:2s">${brushB(68,62,76,46,'#FF6A5A')}</g>`,
 script:()=>`<g transform="rotate(-8 50 70)">${R(40,62,20,14,'#FFFFFF',1.4)+SL('M43 66 h14 M43 69 h11 M43 72 h13','#C8C0D8',1)}</g>`,
 ribbon:()=>SL('M68 72 L74 50','#C8925A',1.6)+`<g class="a31xfl" style="animation-duration:1.8s">${SL('M74 50 Q86 40 80 30 Q72 20 86 12','#FF7A9A',2.4)}</g>`,
 flower:()=>SL('M66 74 L70 58','#5DAA5A',1.4)+[0,72,144,216,288].map(a=>C(70+3*Math.cos(a*D2R),56+3*Math.sin(a*D2R),2.4,'#FF9AB8')).join('')+C(70,56,1.8,'#FFE08A'),
 star:()=>SL('M68 72 L72 52','#C8925A',1.6)+P(star5(72,50,5),'#FFCB4D'),
 card:()=>R(54,58,16,12,'#FFF6E0',1.4)+P(star5(62,64,3),'#FF9AB8')
};
// 人物頭髮（2.2 人物圖示／公主王子那套：短髮、馬尾、雙辮、妹妹頭、捲短髮，輪流）
const HAIRC31=['#6A4A3A','#4A3A42','#8A5A3A','#5A3A2A'],HAIRS31=['boy','pony','twin','bob','boy2'];
const hsum31=s=>{let t=0;for(const ch of String(s))t+=ch.charCodeAt(0);return t};
function hairMK(st,hc,hy){const cap=`M34 ${hy-1} Q32.6 ${hy-20} 50 ${hy-19.6} Q67.4 ${hy-20} 66 ${hy-1} Q63.6 ${hy-11} 56 ${hy-12} Q51 ${hy-8.6} 45 ${hy-12.6} Q39 ${hy-10} 34 ${hy-1}Z`;
 let b='',f=P(cap,hc)+hi(42,hy-15.6,5,1.6,.35,-10);
 if(st==='boy')f+=P(`M48 ${hy-19} q4 -5 8 -2 q-4 0 -5 3z`,hc);
 else if(st==='boy2')f=P(`M33.6 ${hy} Q31 ${hy-21} 50 ${hy-20.6} Q69 ${hy-21} 66.4 ${hy} Q64 ${hy-9} 58 ${hy-10.6} Q54 ${hy-7.6} 50 ${hy-11} Q46 ${hy-7.6} 42 ${hy-10.6} Q36 ${hy-9} 33.6 ${hy}Z`,hc)+[38,44,50,56,62].map((x,i)=>C(x,hy-17+(i%2)*1.4,4.2,hc)).join('')+hi(42,hy-17,4,1.4,.3,-10);
 else if(st==='pony'){b=P(`M61 ${hy-13} Q77 ${hy-11} 73 ${hy+8} Q71 ${hy+17} 64 ${hy+19} Q68 ${hy+6} 61 ${hy-2}Z`,hc);f+=C(64.4,hy-11.4,2.6,'#FF8FB8')+C(63.8,hy-12,.9,'#FFFFFF',' opacity=".7"')}
 else if(st==='twin'){b=E(30.6,hy+6,5.4,9.4,hc,` transform="rotate(12 30.6 ${hy+6})"`)+E(69.4,hy+6,5.4,9.4,hc,` transform="rotate(-12 69.4 ${hy+6})"`);f+=C(34.6,hy-3,2.6,'#FF8FB8')+C(65.4,hy-3,2.6,'#FF8FB8')}
 else if(st==='bob'){b=P(`M32.6 ${hy+9} Q29.6 ${hy-4} 34 ${hy-8} L66 ${hy-8} Q70.4 ${hy-4} 67.4 ${hy+9} Q62 ${hy+11} 60 ${hy+4} L40 ${hy+4} Q38 ${hy+11} 32.6 ${hy+9}Z`,hc);f+=P(`M54 ${hy-17} q6 -2.6 8.4 1.6 q-5 1.4 -8.4 -1.6z`,'#FFCB4D')}
 return [b,f]}
// 圓潤全身小人物：頭和身體是同一隻（同一個漸層，脖子、肩膀、手臂上段是毛色／膚色），衣服從胸口開始；
// 'back' 不再畫純背面，改成斜側面（看得到眼睛和臉）；o.adult 大人比例（頭小一點、身體和腿長一點）；o.faceX 畫在臉的底色（眼睛下面）；o.noEyes 自己畫眼睛；o.backX 畫在最後面（變色龍的背鰭）
function MK(kind,o={}){let pose=o.pose||'stand';
 if(pose==='back'){pose=o.sitb?'sit':(o.cheer?'wave':'stand');o=Object.assign({},o,{look:(o.look||1)*1.5,arms:o.cheer&&o.sitb?'wave':o.arms})}
 const [c,c2]=o.c?[o.c,dk(o.c,.15)]:(MKC[kind]||MKC.bear);const cl=o.cl||'#7EC6F0',cl2=dk(cl,.16);
 const sit=pose==='sit',ad=!!o.adult&&!sit,K=.86;const by=sit?6:0,bA=ad?-10:0,b2=by+bA;
 const [gF,dF]=shareId('mf'+c+c2+b2,'mf'),[gH,dH]=shareId('mh'+c+c2+b2+(ad?1:0),'mh'),[gC,dC]=shareId('mc'+cl,'mc'),[cp,dP]=shareId('mk'+b2,'mk');
 const hc0=[44,26+b2,64],hcH=ad?[50+(44-50)/K,(52+by)+((26+b2)-(52+by)-bA)/K,64/K]:hc0;
 const FS=stops([[0,lt(c,.34)],[.34,c],[1,c2]]);
 const df=(dF?`<radialGradient id="${gF}" gradientUnits="userSpaceOnUse" cx="${n(hc0[0])}" cy="${n(hc0[1])}" r="${n(hc0[2])}">${FS}</radialGradient>`:'')+(dH?`<radialGradient id="${gH}" gradientUnits="userSpaceOnUse" cx="${n(hcH[0])}" cy="${n(hcH[1])}" r="${n(hcH[2])}">${FS}</radialGradient>`:'')+(dC?lg(gC,[[0,lt(cl,.12)],[1,cl2]]):'');
 let s=(df?`<defs>${df}</defs>`:'')+shd(50,96,sit?24:20,3.2);
 if(o.backX)s+=o.backX;
 const tail={cat:SL('M62 84 Q78 84 75 68',c,3.8),bunny:C(68,84,5,'#FFFFFF'),piglet:SL('M66 82 q7 -2 5 -7 q-4 -2 -2 3',c2,2),mouse:SL('M62 86 Q80 92 78 74 Q77 68 73 70',c2,2.4),puppy:SL('M64 82 Q74 78 72 68',c,3.8),bear:C(66,84,4,c2),chick:'',lamb:C(66,82,4.6,c)}[kind]||'';
 const tail2=o.tailX!=null?o.tailX:tail;
 if(tail2)s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 100%">${tail2}</g>`;
 // 腳（大人穿長褲）
 if(sit)s+=E(41,90,7,4.6,c2)+E(59,90,7,4.6,c2)+E(36,91,3.4,3.4,dk(c2,.08))+E(64,91,3.4,3.4,dk(c2,.08));
 else{const ly=ad?72:80,lc=ad?(o.pants||'#6A78A8'):c2;s+=R(40,ly,8.4,92-ly,lc,4.2)+R(51.6,ly,8.4,92-ly,lc,4.2)+E(44,92.6,5.6,2.8,o.shoe||dk(c2,.12))+E(56,92.6,5.6,2.8,o.shoe||dk(c2,.12))+hi(42,91.8,1.8,.7,.35)+hi(54,91.8,1.8,.7,.35)}
 // 身體：毛色／膚色和頭同一個漸層；肩膀一路接到頭下面
 const bd=`M37 ${53+b2} Q40 ${45+b2} 50 ${45+b2} Q60 ${45+b2} 63 ${53+b2} Q71 ${58+b2} 70.6 ${71+b2} Q70.4 ${88.4+b2} 50 ${88.8+b2} Q29.6 ${88.4+b2} 29.4 ${71+b2} Q29 ${58+b2} 37 ${53+b2}Z`;
 s+=(dP?`<clipPath id="${cp}"><path d="${bd}"/></clipPath>`:'')+P(bd,`url(#${gF})`);
 // 衣服從胸口開始（領口 y≈64）
 const ny=64+b2;
 const sw=ad?[29.6,44.4,55.6,70.4]:[38.2,43.8,56.2,61.8];   // 背心（小朋友、動物）／短袖（大人）：肩帶蓋過肩膀，領口在胸口
 s+=`<g clip-path="url(#${cp})">`+P(`M20 ${ny+3} H${sw[0]} V${40+b2} H${sw[1]} V${ny-1.6} Q50 ${ny+4.4} ${sw[2]} ${ny-1.6} V${40+b2} H${sw[3]} V${ny+3} H80 V100 H20Z`,`url(#${gC})`)+
  SL(`M${sw[1]} ${ny-1.6} Q50 ${ny+4.4} ${sw[2]} ${ny-1.6}`,lt(cl,.45),1.6)+hi(35,ny+9,1.8,6,.3)+hi((sw[0]+sw[1])/2-1,50+b2,1,4,.35,0)+'</g>';
 if(o.skirt)s+=P(`M33 ${77+b2} Q50 ${75+b2} 67 ${77+b2} L71 ${89+b2} Q50 ${94+b2} 29 ${89+b2}Z`,o.skirt)+SL(`M30.6 ${88+b2} Q50 ${93+b2} 69.4 ${88+b2}`,'#FFFFFF',1.2,' opacity=".6"');
 s+=o.pat==='star'?P(star5(56,74+b2,2.6),'#FFFFFF',' opacity=".9"'):o.pat==='dot'?[[44,72],[55,76],[48,82]].map(([a,b])=>C(a,b+b2,1.6,'#FFFFFF',' opacity=".8"')).join(''):'';
 // 手（上段是毛色／膚色，從肩膀出來）
 const W=6.4,ac=c,ac2=c2,L=34.6,Rr=65.4,y0=60+b2,hd=ad?6:0;let ar='';
 if(pose==='wave')ar=arm(L,y0,33,76+b2+hd,ac,ac2,W)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(Rr,y0,76,44+b2,ac,ac2,W)}</g>`;
 else if(pose==='clap')ar=`<g class="a31xclap" style="transform-box:view-box;transform-origin:${L}px ${y0}px">${arm(L,y0,47,66+b2,ac,ac2,W)}</g><g class="a31xclap a31xclap2" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,53,66+b2,ac,ac2,W)}</g>`;
 else if(pose==='play'||pose==='paint'){const pr=o.prop||'drum';const hp={drum:[[36,68],[64,68]],flute:[[34,50],[60,49]],violin:[[38,58],[66,66]],guitar:[[42,72],[58,62]],tri:[[34,68],[64,70]],maracas:[[32,70],[68,70]],tamb:[[34,74],[68,66]],brush:[[33,77],[68,62]],script:[[42,70],[58,70]],ribbon:[[33,77],[68,72]],flower:[[33,77],[66,74]],star:[[33,77],[68,72]],card:[[52,66],[66,66]]}[pr]||[[33,77],[67,77]];
  ar=arm(L,y0,hp[0][0],hp[0][1]+b2,ac,ac2,W)+arm(Rr,y0,hp[1][0],hp[1][1]+b2,ac,ac2,W)+(MPROP[pr]?`<g transform="translate(0 ${b2})">${MPROP[pr]()}</g>`:'')}
 else if(pose==='stretch')ar=`<g class="a31xwv" style="transform-box:view-box;transform-origin:${L}px ${y0}px;animation-duration:2.4s">${arm(L,y0,30,40+b2,ac,ac2,W)}</g><g class="a31xwv" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px;animation-duration:2.4s;animation-delay:-1.2s">${arm(Rr,y0,70,40+b2,ac,ac2,W)}</g>`;
 else if(pose==='chalk')ar=arm(L,y0,33,77+b2,ac,ac2,W)+arm(Rr,y0,62,84+b2,ac,ac2,W)+R(60,84+b2,4,8,o.chalk||'#FF9AB8',1.4);
 else if(pose==='push')ar=arm(L,y0,40,72+b2,ac,ac2,W)+arm(Rr,y0,60,72+b2,ac,ac2,W);
 else if(pose==='pat'){const pt=o.patTo||[84,70];ar=arm(L,y0,33,77+b2+hd,ac,ac2,W)+`<g class="a31xpat" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,pt[0],pt[1]+b2,ac,ac2,W)}</g>`}   // 輕輕拍：右手伸出去（o.patTo＝手的位置）
 else if(pose==='hold')ar=arm(L,y0,42,70+b2,ac,ac2,W)+arm(Rr,y0,58,70+b2,ac,ac2,W)+(o.item?T(50,70+b2,1,o.item):'')+C(42,70+b2,3.4,ac)+C(58,70+b2,3.4,ac);
 else if(sit&&o.arms==='clap')ar=`<g class="a31xclap" style="transform-box:view-box;transform-origin:${L}px ${y0}px">${arm(L,y0,47,68+b2,ac,ac2,W)}</g><g class="a31xclap a31xclap2" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,53,68+b2,ac,ac2,W)}</g>`;
 else if(sit&&o.arms==='wave')ar=arm(L,y0,34,78+b2,ac,ac2,W)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(Rr,y0,76,46+b2,ac,ac2,W)}</g>`;
 else ar=arm(L,y0,33,77+b2+hd,ac,ac2,W)+arm(Rr,y0,67,77+b2+hd,ac,ac2,W);
 if(o.hold)ar+=`<g transform="translate(0 ${b2})">${MPROP[o.hold]?MPROP[o.hold]():''}</g>`;
 // 頭（和身體同一個漸層，底下沒有一圈邊）
 const hy=36+by;let h='';
 const ears={bunny:()=>E(42,hy-20,4.4,12,c,' transform="rotate(-8 42 '+(hy-20)+')"')+E(58,hy-20,4.4,12,c,' transform="rotate(8 58 '+(hy-20)+')"')+E(42,hy-20,2,8,'#FFC8D4',' transform="rotate(-8 42 '+(hy-20)+')"')+E(58,hy-20,2,8,'#FFC8D4',' transform="rotate(8 58 '+(hy-20)+')"'),
  cat:()=>P(`M33 ${hy-6} L34 ${hy-22} L45 ${hy-14}Z M67 ${hy-6} L66 ${hy-22} L55 ${hy-14}Z`,c)+P(`M35.6 ${hy-9} L36 ${hy-18} L42 ${hy-13}Z M64.4 ${hy-9} L64 ${hy-18} L58 ${hy-13}Z`,'#FFC0CC'),
  human:()=>'',
  bear:()=>C(35,hy-12,6,c)+C(65,hy-12,6,c)+C(35,hy-12,3,c2)+C(65,hy-12,3,c2),
  puppy:()=>'',piglet:()=>P(`M36 ${hy-9} L37 ${hy-19} L45 ${hy-13}Z M64 ${hy-9} L63 ${hy-19} L55 ${hy-13}Z`,c2),
  mouse:()=>C(33,hy-12,8,c)+C(67,hy-12,8,c)+C(33,hy-12,5,'#FFC8D4')+C(67,hy-12,5,'#FFC8D4'),chick:()=>SL(`M50 ${hy-16} q-2 -6 2 -8 M50 ${hy-16} q3 -5 6 -4`,c2,1.6),
  lamb:()=>E(32,hy-2,6,3,c2,' transform="rotate(20 32 '+(hy-2)+')"')+E(68,hy-2,6,3,c2,' transform="rotate(-20 68 '+(hy-2)+')"')};
 const [hb,hf]=kind==='human'?hairMK(o.hairS||HAIRS31[hsum31(cl+kind)%5],o.hc||HAIRC31[hsum31(cl)%4],hy):['',''];
 h+=hb+(o.ear!=null?o.ear:(ears[kind]||ears.bear)());
 if(o.under)h=o.under+h;
 h+=C(50,hy,16,`url(#${gH})`)+hi(44,hy-9,4.4,2,.45,-20);
 if(kind==='lamb')h+=[[38,hy-12],[44,hy-15],[50,hy-16],[56,hy-15],[62,hy-12]].map(([x,y])=>C(x,y,4,'#FFFFFF')).join('');
 if(kind==='puppy'&&o.ear==null)h+=E(34,hy-2,5,9,'#B8885A',' transform="rotate(18 34 '+hy+')"')+E(66,hy-2,5,9,'#B8885A',' transform="rotate(-18 66 '+hy+')"');
 if(o.faceX)h+=o.faceX;
 {const h0=h.length;
  if(kind==='cat')h+=SL(`M46 ${hy-14} v4 M50 ${hy-15} v5 M54 ${hy-14} v4`,c2,1.6);
  if(kind==='bear'||kind==='puppy')h+=E(50,hy+6,7,5,lt(c,.4));
  // 眼睛一定看得到（開心也是睜眼）
  if(!o.noEyes)h+=o.happy?eye(44,hy-.4,2.6,3.1)+eye(56,hy-.4,2.6,3.1):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,hy,2.4,2.9)}${eye(56,hy,2.4,2.9)}</g>`;
  h+=cheek(39.6,hy+5,2.4,.6)+cheek(60.4,hy+5,2.4,.6);
  if(kind==='piglet')h+=E(50,hy+5,4.4,3,c2)+C(48.6,hy+5,.9,'#C86A84')+C(51.4,hy+5,.9,'#C86A84');
  else if(kind==='chick')h+=P(`M47 ${hy+4} L53 ${hy+4} L50 ${hy+8}Z`,'#FF9A3A');
  else if(kind==='human')h+=E(50,hy+4,1.2,.9,'#E8A898');
  else h+=E(50,hy+4,1.8,1.3,kind==='bunny'||kind==='mouse'?'#FF8FA8':'#5A3A3A');
  if(o.mouth==='sad')h+=SL(`M47 ${hy+9} Q50 ${hy+6.6} 53 ${hy+9}`,'#5A3A3A',1.2)+(o.tear?P(`M${57} ${hy+2} q2 4 0 6 q-2 -2 0 -6z`,'#7EC6F0'):'');
  else if(o.mouth==='o')h+=E(50,hy+8,1.8,2,'#6A2A3A');
  else if(kind!=='chick')h+=(pose==='clap'||o.happy||pose==='play'&&o.prop!=='flute')?openM(50,hy+8,2,1.8):pose==='play'&&o.prop==='flute'?'':smile(50,hy+8,2,1.4,'#5A3A3A',1.1);
  if(kind==='cat'||kind==='mouse')h+=SL(`M40 ${hy+5} l-6 -1 M40 ${hy+7} l-6 1 M60 ${hy+5} l6 -1 M60 ${hy+7} l6 1`,'#FFFFFF',.7,' opacity=".9"');
  if(o.look){h=h.slice(0,h0)+`<g transform="translate(${n(o.look*3.6)} 0)">${h.slice(h0)}</g>`}}
 h+=hf;
 if(o.hat)h+=o.hat==='crown'?P(`M40 ${hy-12} L42 ${hy-20} L46 ${hy-15} L50 ${hy-22} L54 ${hy-15} L58 ${hy-20} L60 ${hy-12}Z`,'#FFCB4D'):o.hat==='bow'?P(`M56 ${hy-14} q6 -6 10 -1 q-4 4 -10 1z M56 ${hy-14} q6 6 10 1 q-4 -4 -10 -1z`,'#FF8FB8')+C(57,hy-14,1.8,'#FF6FA0'):
  o.hat==='beret'?E(50,hy-14,13,4.4,'#E85A7A')+C(50,hy-19,2,'#E85A7A'):o.hat==='ears'?P(`M38 ${hy-10} L40 ${hy-22} L47 ${hy-14}Z M62 ${hy-10} L60 ${hy-22} L53 ${hy-14}Z`,'#3A3A4A')+R(36,hy-13,28,3,'#3A3A4A',1.5):'';
 if(o.headX)h+=o.headX;
 if(o.bow)h=`<g transform="translate(0 7) rotate(${o.look?o.look*4:0} 50 ${hy+16})">${h}</g>`;
 if(ad)h=`<g transform="translate(0 ${bA}) translate(50 ${52+by}) scale(${K}) translate(-50 ${-(52+by)})">${h}</g>`;
 return s+ar+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:${(3.6+(kind.length%4)*.5).toFixed(1)}s">${h}</g>`}
// 放到場景：腳底在 (x,y)，k＝大小（1＝高 94）
const benchSeat=(x,y,w,s,c='#E8B87A')=>T(x,y,s,shd(0,2,w/2+4,4)+R(-w/2,-12,w,10,c,4)+R(-w/2,-12,w,3,lt(c,.3),2)+R(-w/2+6,-2,5,8,dk(c,.2),1)+R(w/2-11,-2,5,8,dk(c,.2),1));
// 觀眾（坐著、斜側面看舞台；有的轉頭看鏡頭笑、揮手、拍手）：side＝1 看右邊、-1 看左邊
const audM=(x,y,k,kind,cl,side,v=0)=>kidM(x,y,k,kind,{pose:'sit',cl,look:v===2?0:side,happy:v===2||v===3,arms:v===1?'clap':v===3?'wave':''});
const kidM=(x,y,k,kind,o={})=>{const inner=T(x-50*k,y-94*k,k,MK(kind,o));return o.walk?`<g class="a31xwk" style="animation-duration:${o.du||20}s;animation-delay:-${o.dl||0}s">${inner}</g>`:inner};
