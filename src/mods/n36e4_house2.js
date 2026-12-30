/* ================= 3.4（7.4.1）我的家重畫 之二：橫放的走廊、直放的兩層小房子、門上的小木牌（n36e4_house2.js）—— 2026-12-30 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） ================= */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__h36t;if(!X||!window.HOUSE36)return;
const {ink,G,GX,GR,GW,R,C,E,P,L,T,star,heart,leaf,flower,wall,crown,win,pic,shelf,lamp,lights,flags,draws,clock,hang,pot,TH,rng,O,lt,dk,n,D,W1,W2,W3,GO,GO2}=X;
/* ---------- 橫放：一長排的走廊（世界座標，地板 FY＝520；上面看得到多少跟著畫面，__h36top 把天花板線板移到最上面） ---------- */
const ZN=[['room',0,320],['piggy5',320,560],['bath24',560,805],['cab',805,1055],['craft23',1055,1268],['living31',1268,1560]];
HOUSE36.hall=(u,HO,FY,EX)=>ink(()=>{let s=R(0,-600,HO,FY+600,'#FFF3E8')+'<g>'+R(0,-600,1,1,'#FFF3E8');const top=-Math.max(330,(EX||0)+20);
 ZN.forEach(([k,a,b])=>{s+=wall(a,top,b-a,FY,TH[k](),104)});
 // 區跟區中間的白柱子
 [320,560,805,1055,1268].forEach(x=>{s+=R(x-9,top,18,FY-top,GX('#EBD9C4','#FFFFFF','#FFFDF8','#E2CDB4'))+R(x-1,top,2,FY-top,'#E6D2BA',0,O(.6))+R(x-13,FY-26,26,26,G('#FFFFFF','#E6D2BA'),3)});
 // 一區一個樣子
 s+=win(160,-120,150,132,X.BOY()?'#8FB8F0':'#FF9FC4')
 +shelf(440,34,176,['jar','plant','teddy','books'])
 +win(682,-122,118,118,'#8FD0F2',{pot:0})+shelf(682,72,150,['duck','bottle','towel'])
 +pic(930,-66,156,108,'castle')+pic(850,40,1,1,'vase').slice(0,0)
 +draws(1078,1252,-146,[0,1,2])+shelf(1166,22,164,['pens','paint','cup'])
 +win(1376,-122,112,128,'#8FD69A')+hang(1482,-150,60);
 s+=[-1,1].map(q=>P(star(930+q*108,-66,15),G('#FFF0A8','#FFC542'))+P(star(930+q*108,-24,8),'#FFFFFF')+P(star(930+q*108,-104,8),'#FFFFFF')).join('');
 // 吊燈
 s+=[320,800,1300].map(x=>lamp(x,top,74,x===800?'#FF9AB8':'#FFC860')).join('')
 // 地板：木紋、亮亮的反光、長地毯
 +R(0,FY,HO,82,G('#F6D3A2','#DDA876'))+(()=>{let q='',y=FY,h=12,i=0;const r=rng(9);while(y<602){q+=R(0,y,HO,1.6,'#A8703C',0,O(.32));let x=-(r()*90);while(x<HO){const w=110+r()*70;q+=R(x,y+1.6,w-1.6,h-1.6,r()>.5?'#FFFFFF':'#B97A48',0,O(.05+r()*.07))+R(x+w-1.6,y,1.6,h,'#A8703C',0,O(.26));x+=w}y+=h;h*=1.3;i++}return q})()+R(0,FY,HO,9,'#5A3A5A',0,O(.09))
 +R(112,FY+20,1300,46,X.dk('#B79AF2',.18),23,O(.5))+R(112,FY+17,1300,46,GX('#C9B2F8','#D9C8FC','#C9B2F8'),23)+R(120,FY+23,1284,34,'none',17,' stroke="#FFFFFF" stroke-width="2.400" stroke-dasharray="10 8" opacity=".85"')+Array.from({length:18},(_,i)=>P(i%2?heart(158+i*71,FY+40,6.5):star(158+i*71,FY+40,8),i%2?'#FFC2DC':'#FFE7A0')).join('')
 // 門跟門中間的小東西
 +pot(58,FY+2,1.04,'#FF9AB8')+T(1452,FY+4,.001,'')
 +'</g>'
 // 天花板：線板、燈串（跟著畫面高度移動）
 +`<g transform="translate(0 ${n(212-(EX||0))})">`+crown(0,-212,HO,'#FFFFFF')+ZN.map(([k,a,b],i)=>i%2?flags(a+12,b-12,-186,20,8):lights(a+12,b-12,-190,22,9)).join('')+'</g>';
 return s});
HOUSE36.back=(u,x,FY)=>`<g transform="translate(${x} ${FY})">`+ink(()=>{const g='M-62 0V-300Q-62 -342 -22 -345H32Q72 -342 72 -300V0Z',k=X.clip(`<path d="${g}"/>`);
 return E(5,1,98,9,'#3A2A4A',O(.13))+P('M-84 0V-302Q-84 -361 -30 -364H40Q94 -361 94 -302V0Z',G('#FFFDF7','#F1DCC0'))+L('M-72 0V-301Q-72 -350 -27 -353H37Q82 -350 82 -301V0','#CDA57C',2.400)+R(-90,-24,24,24,G('#FFFDF7','#E6CBA6'),4)+R(76,-24,24,24,G('#FFFDF7','#E6CBA6'),4)
 +`<g clip-path="url(#${k})"><rect x="-62" y="-346" width="134" height="346" fill="${G('#8FD8FF','#DDF4FF')}"/><g transform="translate(5 0) scale(1.120 1) translate(-5 0)"><path d="M-58 -90 Q-10 -140 30 -110 Q50 -130 68 -116 V0 H-58Z" fill="#7CD66A"/></g>`+`<path class="h29cl" d="M-40 -280 q8 -18 26 -10 q10 -14 24 0 q16 -2 12 12 h-62Z" fill="#fff"/>`+P('M-30 0Q-10 -60 14 -96H26Q20 -50 44 0Z','#F6E2C0')+flower(-40,-40,11,'#FF9AB8')+flower(56,-54,11,'#FFE27A')+flower(-46,-78,8,'#FFFFFF')+P('M-52 -336H-16L-58 -196Z','#FFFFFF',O(.38))+P('M16 -336H46L8 -206Z','#FFFFFF',O(.24))+'</g>'
 +R(1,-345,8,345,GX('#FFFFFF','#E6D2BA'))+[-236,-118].map(y=>R(-62,y,134,6,G('#FFFFFF','#E6D2BA'))).join('')+R(-7,-186,6,30,GO,3)+R(11,-186,6,30,GO,3)+P('M-54 3H64L74 15H-64Z','#A9DDA0')+P('M-48 5.500H58L64 12H-54Z','none',' stroke="#FFFFFF" stroke-width="1.600" stroke-dasharray="6 5" opacity=".9"')
 +T(5,-402,1,R(-50,-22,100,46,'#A8703C',14)+R(-50,-26,100,46,G('#FFFBEE','#FFE4B2'),14)+R(-50,-26,100,46,'none',14,' stroke="#C98F5C" stroke-width="3.500"')+T(-24,-2,.72,L('M0 22V-2','#4FA84F',5)+P('M0 2Q-22 -4 -21 -22Q-3 -19 0 2Z','#7CD66A')+P('M0 0Q19 -9 21 -25Q2 -23 0 0Z','#5CC05A'))+L('M2 -3H30M18 -15L31 -3L18 9','#5CB85A',7))})+'</g>';
/* ---------- 直放：一整間看得到的兩層小房子 ---------- */
const tree=(x,y,s,fr)=>T(x,y,s,E(0,2,46,8,'#3A2A5A',O(.14))+P('M-9 2Q-6 -40 -12 -74H12Q6 -40 9 2Z',GX('#C98F5C','#A8703C'))+C(-38,-98,38,G('#8AD884','#5FB562'))+C(38,-98,38,G('#7CCB78','#54A858'))+C(0,-126,56,GR('#A9E89A','#7CCB78','#5FB562'))+E(-16,-150,24,14,'#FFFFFF',O(.2))+(fr?[[-30,-108],[22,-136],[34,-90],[-4,-94],[-10,-140]].map(q=>C(q[0],q[1],8,GR('#FFD0C8',fr))).join(''):''));
const bushF=(x,y,s)=>T(x,y,s,E(0,2,54,7,'#3A2A5A',O(.12))+C(-28,-17,22,G('#8AD884','#5FB562'))+C(28,-17,22,G('#7CCB78','#54A858'))+C(0,-27,28,GR('#A9E89A','#7CCB78','#5FB562'))+R(-48,-16,96,18,'#5FB562',9)+[[-26,-20,'#FF9AB8'],[-6,-34,'#FFFFFF'],[16,-24,'#FFE27A'],[32,-14,'#FF9AB8'],[-10,-12,'#C6ADF8']].map(q=>flower(q[0],q[1],8,q[2])).join(''));
const flw=(x,y,s,c)=>T(x,y,s,L('M0 0V-22','#5DAA5A',2.6)+leaf(0,-6,11,52,'#7FCF74')+leaf(0,-9,10,-52,'#6CBE64')+flower(0,-25,11,c));
HOUSE36.tall=(u,g)=>ink(()=>{const {x0,G:G0,FH,up,ceil,VW,EX,cx,lift}=g,HS=1560,a=x0+16,b=HS-14,mid=(a+b)/2,top=-EX,lampAt=g.lamps=[];let d='';
 // 天空、遠山、草地
 d+=ink(()=>R(x0-20,top,VW+20,600+EX,G('#8FD4FB','#E4F6FF'),0,' data-o="1"')).replace(/(id="|url\(#)(\w+)x\b/g,'$1$2s')+C(b-46,top+66,34,'#FFE27A',' data-o="1"')+`<g data-o="1">`+ink(()=>C(b-46,top+66,74,GW('#FFF0A0',.8))+[[a+46,top+60,.62],[mid+96,top+30,.44]].map(q=>T(q[0],q[1],q[2],P('M-60 0Q-62 -22 -38 -24Q-30 -46 -6 -40Q8 -58 30 -42Q56 -46 56 -22Q76 -18 70 0Z',G('#FFFFFF','#E8F2FC')))).join('')+P(`M${n(x0-20)} 470Q${n(x0+120)} 380 ${n(mid)} 430T${HS} 400V600H${n(x0-20)}Z`,'#BDEBA0')+R(x0-20,G0+20,VW+20,140,G('#A6E584','#6FC45E')))+'</g>';
 // 煙囪
 const rt=Math.max(top+38,ceil-250),rh=ceil-rt;d+='<g data-o="1">'+ink(()=>{let o='';
 o+=R(b-170,rt+rh*.08,56,rh*.75,GX('#E89A72','#F6BE98','#D9835C'),3)+(()=>{let q='';for(let y=rt+rh*.08+6,i=0;y<ceil-rh*.2;y+=13,i++)q+=R(b-170,y,56,1.8,'#FFE2CC',0,O(.75))+[i%2?14:26,i%2?40:50].map(x=>R(b-170+x,y,1.8,12,'#FFE2CC',0,O(.7))).join('');return q})()+R(b-178,rt+rh*.08-12,72,16,G('#FFF3E0','#E6C8A2'),5)+(rh>120?[[0,0,11],[15,-22,8.5],[5,-42,6]].map(q=>C(b-142+q[0],rt+rh*.08-26+q[1],q[2],'#FFFFFF',O(.85))).join(''):'');
 // 屋頂：一片一片的瓦
 const sh=Math.min(150,rh*.7),ex=y=>{const t=(y-rt)/(ceil+6-rt);return sh*(1-t)};const RD=[['#FF9E90','#F27C7A'],['#FFAD9C','#F58A84'],['#F98E88','#E86C72']];const ps=['','',''];const r=rng(41);const tw=32,th=25;
 for(let y=rt+12,i=0;y<ceil+4;y+=th*.8,i++){const e=ex(Math.min(y+th*.5,ceil+6));for(let x=a-46+(i%2?tw/2:0);x<b+40;x+=tw){const X0=x,X1=x+tw-1.6;if(X1<a-16+e||X0>b+14-e)continue;const w=X1-X0;ps[r()*3|0]+=`M${n(X0)} ${n(y)}H${n(X1)}V${n(y+th*.5)}Q${n(X1)} ${n(y+th)} ${n(X0+w/2)} ${n(y+th)}Q${n(X0)} ${n(y+th)} ${n(X0)} ${n(y+th*.5)}Z`}}
 o+=P(`M${n(a-14)} ${n(ceil+8)}L${n(a+sh)} ${n(rt+4)}H${n(b-sh)}L${n(b+12)} ${n(ceil+8)}Z`,'#D9606A')+`<g clip-path="url(#${X.clip(`<path d="M${n(a-14)} ${n(ceil+8)}L${n(a+sh)} ${n(rt+4)}H${n(b-sh)}L${n(b+12)} ${n(ceil+8)}Z"/>`)})">`+ps.map((q,i)=>q?P(q,G(...RD[i])):'').join('')+'</g>'+L(`M${n(a-10)} ${n(ceil+4)}L${n(a+sh)} ${n(rt+8)}M${n(b+8)} ${n(ceil+4)}L${n(b-sh)} ${n(rt+8)}`,'#FFD0C4',5,O(.85))+R(a+sh-10,rt-6,b-a-2*sh+20,20,G('#FFFDF6','#EED6B6'),10)+[a+sh-6,b-sh+6].map(x=>C(x,rt-12,9,GR('#FFF6D0',GO,GO2))+P(star(x,rt-12,5),'#FFFFFF')).join('');
 // 屋頂上的星星風向標
 if(EX>300)o+='';
 // 閣樓的小窗（亮著燈）
 {const q=Math.min(1.12,rh/170),y=ceil-6;g.attic=[mid,y-54*q,30*q];o+=T(mid,y,q,P('M-74 2V-70L0 -128L74 -70V2Z',G('#FFFDF6','#F6E2C6'))+P('M-92 -62L0 -138L92 -62L82 -50L0 -116L-82 -50Z',G('#FFA596','#E86C72'))+P('M-92 -62L0 -138L92 -62','none',' stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".7"')+C(0,-54,37,G('#FFFFFF','#EBD8C0')))+C(mid,y-54*q,30*q,'#FFE58E')+T(mid,y,q,P('M-29 -62Q-26 -82 -8 -83Q-10 -56 -27 -44Q-31 -52 -29 -62ZM29 -62Q26 -82 8 -83Q10 -56 27 -44Q31 -52 29 -62Z',G('#FFC4DA','#FF8FB4'))+L('M0 -84V-24M-30 -52H30','#FFFFFF',4)+P(star(0,-106,8),G('#FFF0A0','#FFBE36'))+R(-44,-20,88,14,G('#F0C592','#C08250'),4)+[-32,-16,0,16,32].map((x,i)=>leaf(x,-18,11,-30,'#6CBE64')+leaf(x,-18,11,30,'#8AD07C')+flower(x,-28,10,['#FF9AB8','#FFFFFF','#FFD35A','#C6ADF8','#FF9AB8'][i])).join(''))}
 // 屋簷＋燈泡
 o+=R(a-24,ceil-3,b-a+48,17,G('#FFFFFF','#F0DCC0'),8)+(()=>{const m=Math.round((b-a+40)/26),w=(b-a+40)/m;let q=`M${n(a-20)} ${n(ceil+12)}`;for(let i=0;i<m;i++)q+=`q${n(w/2)} 13 ${n(w)} 0`;return P(q+'Z',G('#FFFFFF','#F6E4CC'))+Array.from({length:m-1},(_,i)=>C(a-20+w*(i+1),ceil+16,3.4,['#FF9AB8','#FFD35A','#8FD8F8','#A8E29A','#C6ADF8'][i%5])).join('')})();
 return o})+'</g>';
 // 兩層的房間
 const bd=[a+12,(cx[0]+cx[1])/2,lift-54,lift+54,b-12],K=[['room','bath24',0,'cab'],['piggy5','craft23',0,'living31']];d+=R(a,ceil+12,b-a,G0-ceil-12,'#FFF6E8');let w1='';
 [[up,0],[G0,1]].forEach(([fy,r0])=>{const cy=fy-FH+(r0?24:14);
  [0,1,3].forEach(i=>{const X1=bd[i],w=bd[i+1]-X1,k=K[r0][i];w1+=wall(X1,cy,w,fy,TH[k](),88)+crown(X1,cy,w,i===1?'#FFFFFF':'#FFFFFF')});
  w1+=R(bd[1]-4,cy,8,fy-cy,GX('#EBD9C4','#FFFFFF','#E2CDB4'));
  // 門上面到天花板中間：窗、畫、層板。gp＝空的高度
  const y0=cy+34,y1=fy-(r0?406:406),gp=y1-y0,m=(y0+y1)/2;const cw=[bd[1]-bd[0],bd[2]-bd[1],bd[4]-bd[3]];
  if(gp>70){const h=Math.min(100,gp-34),wy=y0+(gp-h)/2-1;
   if(!r0)w1+=win(cx[0],wy,Math.min(100,h*1.1),h-14,X.BOY()?'#8FB8F0':'#FF9FC4')+(gp>96?pic(cx[1],m+4,Math.min(104,h*1.16),h*.74,'ball'):'')+pic(cx[2]-52,m+(gp>96?4:0),72,h*.7,'castle','#FFC4DA','#EE8AB0')+pic(cx[2]+52,m+(gp>96?4:0),72,h*.7,'moon','#BFE0FA','#7FB4E8');
   else w1+=draws(bd[1]+14,bd[2]-14,y0+4,gp>108?[1,2,0]:[1,2,0],Math.min(1,(gp-16)/72))+win(cx[2],wy,Math.min(116,h*1.24),h-14,'#8FD69A')}
  if(r0){const py=fy-346,ph2=py-y0;if(ph2>84)w1+=shelf(cx[0],py,144,['plant','books','jar'])+(ph2>124?(g.ck=[cx[0],y0+36,29],''):'')}
  w1+=flags(bd[0]+8,bd[2]-8,cy+15,9,15)+lights(bd[3]+8,bd[4]-8,cy+16,11,8)});
 // 走廊吊燈（掛在兩扇門中間）
 [[up,0],[G0,1]].forEach(([fy,r0])=>{const cy=fy-FH+(r0?24:14);const ly=Math.min(cy+104,fy-384);if(fy-406-cy<118)return;w1+=T(bd[1],ly,.84,lamp(0,(cy+8-ly)/.84,0,r0?'#FF9AB8':'#FFC860'));lampAt.push([bd[1],ly+10])});
 d+=`<g>${w1}</g>`+lampAt.map(q=>E(q[0],q[1],1,1,'#FFF6C8',O(0))).join('');
 // 雲朵電梯
 {const y1=ceil+30,w=88;let e=R(lift-54,ceil+14,108,G0-ceil-14,GX('#E9CDA6','#FFF3DC','#E2C296'))+P(`M${n(lift-w/2-5)} ${G0}V${n(y1+44)}A49 49 0 0 1 ${n(lift+w/2+5)} ${n(y1+44)}V${G0}Z`,G('#FFE9A0','#E8AE3C'))+P(`M${n(lift-w/2)} ${G0}V${n(y1+44)}A44 44 0 0 1 ${n(lift+w/2)} ${n(y1+44)}V${G0}Z`,G('#6E7AE0','#A898F0','#F2C4E4','#FFE3D8'));
  const q=rng(17);for(let i=0;i<26;i++){const y=y1+36+i*(G0-y1-70)/26,x=lift+(q()*64-32);if(i<2)continue;e+=i%3?C(x,y,1.2+q()*1.4,'#FFFFFF',O(.85)):P(star(x,y,4+q()*4),'#FFF6D8',O(.95))}
  e+=T(lift,y1+44,1,P('M6 -26A20 20 0 1 0 18 8A16 16 0 1 1 6 -26Z',G('#FFF6C4','#FFD35A')))+T(lift-14,up+110,1,C(0,0,13,GR('#FFD9C4','#F29A86'))+E(0,1,21,5,'none',' stroke="#FFE9B0" stroke-width="3" transform="rotate(-18)"'))+T(lift+16,G0-250,1,C(0,0,10,GR('#C4F0DC','#6CC4A6'))+C(-3,-2,2.4,'#FFFFFF',O(.5)))
  +P(`M${n(lift-w/2+9)} ${n(y1+50)}V${n(G0-10)}H${n(lift-w/2+19)}V${n(y1+30)}Q${n(lift-w/2+10)} ${n(y1+36)} ${n(lift-w/2+9)} ${n(y1+50)}Z`,'#FFFFFF',O(.22))
  +[up,G0].map(y=>R(lift-56,y-11,112,11,G('#FFE9A0','#E0A02E'),3)+P(star(lift,y-5.500,5),'#FFFFFF')).join('')+C(lift,ceil+31,10,GR('#FFF6D0',GO,GO2))+P(star(lift,ceil+31,6),'#FFFFFF');d+=`<g>${e}</g>`}
 // 樓板、地板
 {let e='';[[up,0],[G0,1]].forEach(([y,r0])=>{const h=r0?32:26;e+=R(a,y,b-a,h,G('#F6CE9C','#D89E6A'),4)+R(a,y,b-a,4,'#FFE9CC',2);const q=rng(r0?5:8);let x=a;while(x<b){const w=58+q()*46;e+=R(x,y+5,1.8,h-6,'#A8703C',0,O(.34))+R(x+4,y+9+q()*8,w*.4,1.4,'#A8703C',1,O(.2));x+=w}e+=R(a,y+h-3,b-a,3,'#A8703C',0,O(.3));if(!r0)e+=R(a,y+h,b-a,7,'#5A3A5A',0,O(.1))});d+=`<g>${e}</g>`}
 // 樓梯口的雲
 g.cloud=ink(()=>`<g class="b33lift">`+E(lift,G0+20,42,5,'#8A7ACB',O(.18))+C(lift-26,G0+6,14,'#FFFFFF')+C(lift+26,G0+6,14,'#FFFFFF')+C(lift-7,G0,17,'#FFFFFF')+C(lift+12,G0+2,14,'#FFFFFF')+E(lift,G0+12,44,9,G('#FFFFFF','#DCE9FA'))+E(lift-10,G0-6,9,5,'#FFFFFF')+'</g>');
 // 外牆、藤蔓、地基、花圃、石板路
 d+='<g data-o="1">'+ink(()=>{let f=R(a-8,ceil+13,17,G0-ceil+19,GX('#FFFFFF','#F6E6CE'),4)+R(b-9,ceil+13,17,G0-ceil+19,GX('#FFFDF6','#E9D2B2'),4);
 {const q=rng(12);let v=`M${n(a)} ${G0+34}`;let y=G0+34;while(y>ceil+130){y-=36;v+=`Q${n(a+(q()*18-9))} ${n(y+18)} ${n(a+(q()*8-4))} ${n(y)}`}f+=L(v,'#5FA85A',3);let i=0;for(let yy=G0+22;yy>ceil+126;yy-=13,i++){f+=leaf(a,yy,15,i%2?58:-58,['#6CC26C','#8AD884','#5FB562'][i%3]);if(i%5===3)f+=flower(a+(i%2?7:-7),yy-5,9,['#FF9AB8','#FFFFFF','#FFD35A'][i%3])}}
 f+=R(a-14,G0+31,b-a+28,14,G('#E6CBA8','#C49A70'),5);for(let i=0;i<Math.ceil((b-a+20)/48);i++)f+=R(a-10+i*48,G0+33,43,10,i%3===1?'#F6E2C6':'#EFD4B0',4);
 f+=[[0,G0+52,34,9],[14,G0+72,38,10],[44,G0+94,44,11],[104,G0+110,40,10],[162,G0+118,40,10],[222,G0+122,40,10]].map(q=>E(lift+q[0],q[1]+3,q[2],q[3],'#5E9A52',O(.35))+E(lift+q[0],q[1],q[2],q[3],G('#FFFBEF','#EAD6B4'))).join('');
 // 信箱、花
 f+=T(x0+VW*.485,G0+92,1,E(0,2,18,4,'#3A2A5A',O(.14))+R(-3,-34,6,36,W3,2)+P('M-20 -34V-52Q-20 -64 -8 -64H12Q22 -64 22 -52V-34Z',G('#FF9FB4','#EC6E8C'))+C(-8,-50,9,'#D9557A')+C(-8,-50,7,'#FFE3EC')+R(14,-70,3,20,GO2)+P('M17 -70H27V-61H17Z',GO)+P(heart(8,-49,4.400),'#FFFFFF'));
 [[.045,'#FF9AB8',92],[.09,'#FFFFFF',112],[.15,'#FFE27A',88],[.2,'#C6ADF8',110],[.265,'#FF9AB8',90],[.32,'#FFFFFF',112],[.375,'#FFE27A',88],[.425,'#FF9AB8',114]].forEach(q=>{f+=flw(x0+VW*q[0],G0+q[2],1.12,q[1])});f+=bushF(x0+40,G0+66,.74)+bushF(x0+VW*.33,G0+64,.62);
 return f})+'</g>';return d});
/* ---------- 名字改成門上面的小木牌：圖示＋字 ---------- */
const IC={room:()=>P('M-20 12L-24 -12L-10 -2L0 -19L10 -2L24 -12L20 12Z','#FFC93A')+R(-20,11,40,7,'#E8A02E',3)+C(-24,-13,3.6,'#FF7FA8')+C(24,-13,3.6,'#FF7FA8')+C(0,-20,4,'#7EC6F0'),
 bath24:()=>E(-2,6,19,12,'#FFC93A')+C(9,-9,11,'#FFD657')+P('M18 -10L29 -6L18 -2Z','#FF8A3A')+C(12,-12,2.4,'#4A2E2A')+E(-6,5,8,5,'#F2B030'),
 craft23:()=>T(0,0,1,L('M-8 -22L8 6M8 -22L-8 6','#8E9CB8',6)+C(-9,14,7.500,'none',' stroke="#FF6F91" stroke-width="5"')+C(9,14,7.500,'none',' stroke="#FF6F91" stroke-width="5"')),
 living31:()=>R(-20,-17,40,20,'#8FD0A8',8)+R(-24,-2,48,17,'#6CBC8E',7)+R(-28,-8,12,23,'#5AA87C',6)+R(16,-8,12,23,'#5AA87C',6)+R(-20,14,5,7,W3)+R(15,14,5,7,W3),
 piggy5:()=>P('M-18 -10L-22 -24L-8 -18ZM18 -10L22 -24L8 -18Z','#F584AC')+C(0,0,20,'#FFA8C6')+E(0,5,9,6.400,'#F27EA8')+C(-3,5,1.800,'#B8416C')+C(3,5,1.800,'#B8416C')+C(-9,-5,2.600,'#3A2434')+C(9,-5,2.600,'#3A2434'),
 cab:()=>P('M-14 -20H14V-8Q14 6 3 8V13H10V19H-10V13H-3V8Q-14 6 -14 -8Z','#FFC93A')+L('M-14 -16Q-24 -16 -22 -6Q-20 2 -12 2M14 -16Q24 -16 22 -6Q20 2 12 2','#E8A02E',4)+P(star(0,-7,7),'#FFFFFF')};
Object.assign(IC,{pethouse:()=>E(0,8,13,11,'#C8783C')+[[-17,-6,-24],[17,-6,24],[-6.500,-16,0],[6.500,-16,0]].map(q=>`<ellipse cx="${q[0]}" cy="${q[1]}" rx="5.800" ry="7.600" fill="#C8783C" transform="rotate(${q[2]} ${q[0]} ${q[1]})"/>`).join(''),farm:()=>L('M0 22V-2','#4FA84F',5)+P('M0 2Q-22 -4 -21 -22Q-3 -19 0 2Z','#7CD66A')+P('M0 0Q19 -9 21 -25Q2 -23 0 0Z','#5CC05A')+E(0,22,17,5,'#B07A4A'),play33:()=>C(0,0,20,'#FF9AB8')+P('M-19 -6Q0 6 19 -6M-13 15Q0 0 13 15','none',' stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"')});
const OUTK=/^(pethouse|farm|play33)$/;
const tags=()=>{try{const h=document.querySelector('#screen .h29');if(!h)return;h.classList.add('h36');h.querySelectorAll('.h29hit').forEach(b=>{const k=b.dataset.k,f=IC[k],m=b.querySelector('.nm');if(!f||!m||m.querySelector('.h36i'))return;m.classList.add('h36n',OUTK.test(k)?'h36o':'h36d');m.insertAdjacentHTML('afterbegin',`<span class="h36i"><svg viewBox="-30 -30 60 60" width="24" height="24" aria-hidden="true">${f()}</svg></span>`)});}catch(e){console.log('n36e4 tag',e)}};
if(typeof SCREENS.home29==='function'){const _h=SCREENS.home29;const f=function(){const r=_h.apply(this,arguments);tags();return r};Object.assign(f,_h);SCREENS.home29=f}
const css=document.createElement('style');css.id='h36css';css.textContent=`
.h29.b33t .h29hit[data-k="farm"] .nm.h36n.h36n{left:79%}
.h29.h36 .h29hit .nm.h36n.h36n{display:inline-flex;align-items:center;gap:3px;padding:2px 10px 2px 6px;border-radius:11px;color:#5A3420;background:linear-gradient(#FFFBEE,#FFE4B2);box-shadow:0 0 0 2.5px #C98F5C,0 4px 0 1.5px #A8703C,0 6px 9px rgba(80,40,20,.24);text-shadow:0 1px 0 rgba(255,255,255,.8);line-height:1.3}
.h29.h36 .h29hit .nm.h36n::before,.h29.h36 .h29hit .nm.h36n::after{content:'';position:absolute;top:50%;width:4px;height:4px;margin-top:-2px;border-radius:50%;background:#C98F5C;display:none}
.h29.h36 .h29hit .nm.h36d.h36d{top:auto!important;bottom:calc(var(--k)*386px)}
.h36i{flex:none;display:block;width:1.25em;height:1.25em}.h36i svg{display:block;width:100%;height:100%}
.h29.h36 .h29hit[data-k="piggy5"] .nm.h36d.h36d{bottom:calc(var(--k)*318px)}
.h29.h36.b33t .h29hit .nm.h36d.h36d{bottom:calc(var(--k)*370px);font-size:max(15px,calc(var(--k)*25px))}.h29.h36.b33t .h29hit[data-k="piggy5"] .nm.h36d.h36d{bottom:calc(var(--k)*306px);transform:translateX(-54%)}.h29.h36.b33t .h29hit .nm.h36n.h36n{padding:2px 8px 2px 5px;gap:2px}
@media (max-height:430px){.h29.h36 .h29hit .nm.h36n.h36n{padding:1px 6px 1px 3px;border-radius:9px;gap:1px;font-size:13px!important}.h29.h36:not(.tall) .h29hit[data-k="craft23"] .nm.h36d.h36d{transform:translateX(-57%)}.h29.h36:not(.tall) .h29hit[data-k="living31"] .nm.h36d.h36d{transform:translateX(-40%)}}
`;document.head.appendChild(css);
}catch(e){console.log('n36e4',e)}}).toString()+')()')})();
