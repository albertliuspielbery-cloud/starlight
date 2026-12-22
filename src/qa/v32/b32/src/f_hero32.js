/* ---- f_hero32：小博士白袍 coat32／b_coat32（第 66 章；口袋插一支筆，不畫紅十字）、月亮睡衣 pj32／b_pj32（第 69 章）、小放大鏡 mag32（第 68 章，拿在右手的道具）。
 *   照第九季 S51 的 DRESS／PAT／JK／BOOT、BOY／BJ／BS 表掛法（同 3.1 的 S61X）；公主 120×172 座標，王子同一套座標。S66.hook() 可以重複呼叫。 ---- */
const CO={w:'#FFFFFF',w2:'#E6ECF6',e:'#D2DAEA',bl:'#7EC6F0',bl2:'#5AAEE0',pk:'#FFD2E2'};
const PJ={c:'#B9C6F6',l:'#DFE6FF',dk:'#8E9EDC',st:'#FFE07A',wt:'#FFFFFF',mn:'#FFF2B0',mo:'#FFE383'};
const sleeve66=(col,edge,cuff,hi)=>{const sl=d=>SL(d,edge,9.8)+SL(d,col,8.4);let o=sl('M41 85 Q34.4 99 37 107.4')+sl('M79 85 Q85.8 99 84 107.4');
 o+=SL('M37.4 90.4 Q34.6 98 35.6 104 M82.6 90.4 Q85.6 98 84.8 104',hi||'#FFFFFF',1.4,' opacity=".7"');
 return o+P('M31.6 101.6 Q37 99.6 42.4 101.6 L42 105.6 Q37 104 32 105.6Z M78.6 101.6 Q84 99.6 89.4 101.6 L89 105.6 Q84 104 79 105.6Z',cuff)};
const pen66=(x,y,c=CO.bl)=>R(x-1,y-8,2.2,9,c,1)+R(x-1.2,y-9.6,2.6,2.4,dk(c,.2),1)+SL(`M${x+1} ${y-8} v5`,'#C8CCDC',.8);
const pocket66=(x,y,w=8,h=6.4)=>R(x,y,w,h,CO.w2,1.6)+SL(`M${x} ${y+1.4} H${x+w}`,CO.e,.9);
// 彎彎的月亮（r 半徑、rot 轉幾度）；胸前那個大的會閉眼睛睡覺
const moonP66=(x,y,r,c=PJ.mo,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${n(r*10)/10/10})">${P('M2.6 -9.6 A10 10 0 1 0 9.8 4.6 A8.4 8.4 0 0 1 2.6 -9.6Z',c)}</g>`;
const moonBig66=(x,y,r)=>moonP66(x,y,r)+SL(`M${n(x-r*.62)} ${n(y+r*.02)} q${n(r*.16)} ${n(r*.16)} ${n(r*.32)} 0`,'#8A6A3A',r*.11)+SL(`M${n(x-r*.5)} ${n(y+r*.4)} q${n(r*.14)} ${n(r*.12)} ${n(r*.28)} 0`,'#C87A5A',r*.1)+C(x-r*.62,y+r*.26,r*.12,'#FFB0A8',' opacity=".8"');
const starBtn=(x,y,r=1.8)=>P(star5(x,y,r),PJ.st)+C(x,y,r*.3,'#FFFFFF',' opacity=".8"');
// 小放大鏡（拿在右手；hx,hy＝手、朝右上）
const mag66=(hx,hy,k=1)=>`<g class="s66mag" transform="translate(${n(hx)} ${n(hy)}) rotate(-34) scale(${k})">${R(-1.6,-1,3.2,12,'#C8925A',1.6)+R(-2,7,4,5,'#A8744A',1.6)+R(-1.4,-4,2.8,4,'#B8BCD0',1)+
 C(0,-12,8.4,'#9AA4C8')+C(0,-12,6.8,'#E4F6FF',' opacity=".92"')+P('M-4.6 -15 Q-3 -18.4 .6 -18.2','none',' stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"')+C(3,-9,1.2,'#FFFFFF',' opacity=".8"')}</g>`;
const S66DRESS={
 coat32:{shape:'short',c:CO.w,l:CO.w,dk:CO.e,pat:'s66coat',pc:CO.bl,idol:{s51:'coat32',sl:CO.w,se:CO.e,sh:CO.bl}},
 pj32:{shape:'short',c:PJ.c,l:PJ.l,dk:PJ.dk,pat:'s66pj',pc:PJ.st,idol:{s51:'pj32',sl:PJ.c,se:PJ.dk,sh:PJ.wt}}};
const S66BOY={
 b_coat32:{n:'小博士白袍',k:'jacket',c:CO.w,l:CO.w,p:'#8C96D8',s:CO.bl,s51:{t:'coat32'},chapter:66},
 b_pj32:{n:'月亮睡衣',k:'jacket',c:PJ.c,l:PJ.l,p:PJ.c,s:'#FFFFFF',s51:{t:'pj32'},chapter:69}};
S66BOY.coat32=Object.assign({},S66BOY.b_coat32);S66BOY.pj32=Object.assign({},S66BOY.b_pj32);
const S66PAT={
 s66coat:(x,y,c,i)=>{if(i!==0)return '';return SL('M60 106 V138',CO.e,1.4)+pocket66(39,118,10,8)+pocket66(71,118,10,8)+SL('M31.4 131 Q60 139.6 88.6 131',CO.bl,1.8)+SL('M40 110 Q38.6 120 39 128','#FFFFFF',1.6,' opacity=".8"')},
 s66pj:(x,y,c,i)=>{if(i!==0)return '';return [[41,115,3.8,-14],[56,124,4.6,8],[72,115,3.8,-20],[82,127,3.8,14],[40,130,4,20],[68,133.4,3.2,-8]].map(([a,b,r,t])=>moonP66(a,b,r,PJ.mo,t)).join('')+[[49,133],[63,113]].map(([a,b])=>P(star5(a,b,1.4),PJ.wt,' opacity=".85"')).join('')+SL('M30.6 132.6 Q60 141 89.4 132.6',PJ.wt,2)}};
const S66JK={
 // 公主白袍：長袖、粉紅襯衫的小 V 領、白翻領、胸前口袋插一支藍筆、淺藍釦子、小星星徽章
 coat32:(g,D,J)=>{let o=sleeve66(CO.w,CO.e,CO.bl);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',CO.w)+P('M54 78.6 L60 88 L66 78.6 Q60 81 54 78.6Z',CO.pk);
  o+=P('M53 77.6 L60 90 L50.6 86 L46.4 80Z M67 77.6 L60 90 L69.4 86 L73.6 80Z',CO.w2)+SL('M53 77.6 L60 90 L67 77.6',CO.e,1);
  o+=SL('M60 90 V104',CO.e,1.2)+[94,99].map(y=>C(62.4,y,1.2,CO.bl)).join('')+pocket66(65.4,88,7,5.6)+pen66(67.4,89.6)+P(star5(50,95,2.2),'#FFCB4D');
  return o+SL('M47.6 84 Q46.6 90 47.6 96','#FFFFFF',1.2,' opacity=".6"')+SL('M44.2 103.4 H75.8',CO.e,1.2)},
 // 公主月亮睡衣：長袖、白色滾邊小圓領、胸前一個睡著的大月亮、袖口白邊
 pj32:(g,D,J)=>{let o=sleeve66(PJ.c,PJ.dk,PJ.wt,PJ.l);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',PJ.c)+P('M51 77.4 Q60 84 69 77.4 Q66 81.6 60 82.4 Q54 81.6 51 77.4Z',PJ.wt);
  o+=moonBig66(59.4,93.4,7.4)+moonP66(48.6,87,2,PJ.mo,-16)+moonP66(72,98.6,2,PJ.mo,16)+P(star5(71,87.6,1.3),PJ.wt,' opacity=".9"');
  return o+SL('M44.2 103.4 H75.8',PJ.wt,1.6)}};
const S66BOOT={
 coat32:J=>{const fy=166;return [52,66].map(x=>P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,CO.bl)+R(x-3.6,fy-4.6,9.6,2.4,'#FFFFFF',1.2)+hi(x+4,fy-2,2.4,.8,.5)).join('')},
 // 毛毛拖鞋（白色、鞋面一個月亮）
 pj32:J=>{const fy=166;return [52,66].map(x=>E(x+2,fy+.6,8.6,3.6,'#F4F0FF')+P(`M${x-5} ${fy} Q${x+2} ${fy-7} ${x+9} ${fy} Z`,'#FFFFFF')+moonP66(x+2.4,fy-2,2.2)+hi(x-1.6,fy-2.6,1.8,.7,.5)).join('')}};
const S66BJ={
 coat32:(g,F,J)=>P('M39 112 Q37 124 38 132 L47 131 Q45 122 46 114Z M81 112 Q83 124 82 132 L73 131 Q75 122 74 114Z',CO.w)+SL('M38.2 131.6 L46.8 131 M81.8 131.6 L73.2 131',CO.bl,1.4)+
  P('M52 76.6 L60 92 L68 76.6 Q60 80 52 76.6Z',CO.pk)+P('M51 76.4 L60 92 L48.6 88 L43.6 80Z M69 76.4 L60 92 L71.4 88 L76.4 80Z',CO.w2)+SL('M51 76.4 L60 92 L69 76.4',CO.e,1)+
  SL('M60 92 V118',CO.e,1.3)+[98,105,112].map(y=>C(63,y,1.4,CO.bl)).join('')+pocket66(66,90,9,7)+pen66(68.6,92)+pocket66(42,106,9,7)+P(star5(48,96,2.4),'#FFCB4D')+SL('M45 84 Q43.6 92 44.6 100','#FFFFFF',1.4,' opacity=".5"'),
 pj32:(g,F,J)=>P('M50.6 76.4 Q60 84 69.4 76.4 Q66 81 60 82 Q54 81 50.6 76.4Z',PJ.wt)+moonBig66(59.6,98,9.4)+[[46.6,88,2.8,-16],[74,90,2.6,14],[47,111,3,18],[73.4,112,3,-14]].map(([a,b,r,t])=>moonP66(a,b,r,PJ.mo,t)).join('')+P(star5(71,102.6,1.5),PJ.wt,' opacity=".9"')+SL('M39.4 118 Q60 123 80.6 118',PJ.wt,1.8)+
  [[49.6,131,2.8,-12],[70,139,2.8,14],[50.4,147,2.6,10],[70,152,2.2,-10]].map(([a,b,r,t])=>moonP66(a,b,r,PJ.mo,t)).join('')};
const S66BS={
 coat32:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',CO.bl),
 pj32:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',PJ.wt)};
// 道具 mag32（給 look.prop 用；公主右手在 (84,112) 附近、王子 (85,118)）
const S66PROP={mag32:mag66(86,110,1),b_mag32:mag66(87,116,1.05)};
const S66X={DRESS:S66DRESS,BOY:S66BOY,DRESS_NAME:{coat32:'小博士白袍',b_coat32:'小博士白袍',pj32:'月亮睡衣',b_pj32:'月亮睡衣'},PROP:S66PROP,PROP_NAME:{mag32:'小放大鏡'},
 PAT:S66PAT,JK:S66JK,BOOT:S66BOOT,BJ:S66BJ,BS:S66BS,
 ICON:{get mag32(){return svgW('60 74 52 52',mag66(86,110,1.4))}},
 hook:function(){const E=G.__ev;if(typeof E!=='function')return false;
  try{const S51=G.S51;if(S51){if(typeof S51.hook==='function')S51.hook(true);['PAT','JK','BOOT','BJ','BS'].forEach(k=>{if(!S51[k])S51[k]={}});Object.assign(S51.PAT,S66PAT);Object.assign(S51.JK,S66JK);Object.assign(S51.BOOT,S66BOOT);Object.assign(S51.BJ,S66BJ);Object.assign(S51.BS,S66BS)}}catch(e){console.log('s66 tables',e)}
  try{const DR=E('DRESS'),BF=E('BFIT');Object.keys(S66DRESS).forEach(k=>{DR[k]=Object.assign({},S66DRESS[k])});Object.keys(S66BOY).forEach(k=>{BF[k]=Object.assign({},S66BOY[k])})}catch(e){console.log('s66 reg',e)}
  return true}};
