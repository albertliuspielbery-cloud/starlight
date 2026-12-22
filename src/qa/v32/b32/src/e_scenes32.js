/* ---- e_scenes32：第 66～70 章主場景（BG66[key](W,H) → SVG 內容；左右各多畫 400；H>W 直放重排；上中留題目卡、中間答案卡、右下主角；沒有文字、沒有英文字母）
 *   check66 健康檢查室（幼兒園教室佈置出來的小角落，不是醫院）、gym67 律動教室、snack68 點心餐桌、bath69 家裡浴室、night70 主角房間晚上。
 *   標準照 3.1 升級後：遠景（窗外山、房子、樹）＋中景（家具、道具、小朋友）＋前景框景（只放左右角落）、窗光光束、會動的小生命；不加暗紗、不畫血、不畫解剖圖、不畫針筒。 ---- */
const SCN32_NAME={check66:'健康檢查室',gym67:'律動教室',snack68:'點心餐桌',bath69:'家裡浴室',night70:'主角的房間（晚上）'};
const KM=(x,y,k,kind,o)=>kidM(x,y,k,kind,o||{});
// 窗外（白天：秋天的樹、遠山、房子、小鳥；晚上：月亮、星星、亮燈的房子、螢火蟲）
function winView32(x,y,s,w,h,o={}){const g=uid('wv'),cp=uid('wc');const nt=!!o.night;
 let d=`<defs>${lg(g,nt?[[0,'#2E3A8E'],[.6,'#5A5EB8'],[1,'#8E86D8']]:[[0,'#8FD0F6'],[.7,'#CDEBFB'],[1,'#F4FBFF']])}<clipPath id="${cp}"><rect x="${n(-w/2)}" y="${n(-h)}" width="${n(w)}" height="${n(h)}" rx="2"/></clipPath></defs>`;
 d+=R(-w/2-7,-h-7,w+14,h+14,'#FFFFFF',5)+R(-w/2-7,-4,w+14,9,'#F2ECF8',3);
 let v=R(-w/2,-h,w,h,`url(#${g})`);
 if(nt){v+=`<g class="a32xglow">${C(w*.26,-h*.72,22,'#FFF6C8',' opacity=".25"')}</g>`+P(`M${n(w*.26)} ${n(-h*.86)} a14 14 0 1 0 10 22 a10.6 10.6 0 1 1 -10 -22z`,'#FFF2B0');
  const r=rng(o.seed||7);for(let i=0;i<9;i++)v+=`<g class="rd4tw" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2+r()*2).toFixed(1)}s">${P(star5(-w/2+r()*w,-h+r()*h*.55,1.6+r()*1.8),'#FFFFFF')}</g>`;
  v+=P(`M${-w/2} ${-h*.26} Q${-w*.2} ${-h*.4} ${w*.05} ${-h*.3} Q${w*.3} ${-h*.42} ${w/2} ${-h*.3} V0 H${-w/2}Z`,'#4A4C9E',' opacity=".8"');
  [[-.4,.26,.2],[-.12,.32,.16],[.14,.24,.18],[.34,.3,.14]].forEach(([a,b,c],i)=>{v+=R(a*w,-h*b,c*w,h*b,'#5C5AAE')+P(`M${n(a*w-3)} ${n(-h*b)} L${n(a*w+c*w/2)} ${n(-h*b-12)} L${n(a*w+c*w+3)} ${n(-h*b)}Z`,'#4E4CA0')+R(a*w+c*w*.3,-h*b+8,c*w*.36,8,'#FFE89A',1,' opacity=".9"')});
  v+=[[-.3,-.42],[.18,-.5],[.36,-.2]].map(([a,b],i)=>`<g class="rd4fl" style="animation-delay:-${i*1.6}s">${C(a*w,b*h,1.8,'#FFF29A')+C(a*w,b*h,4.4,'#FFF29A',' opacity=".3"')}</g>`).join('')}
 else{v+=C(w*.3,-h*.76,11,'#FFF4C8')+`<g class="rd4dr" style="animation-duration:34s">${cloud(-w*.16,-h*.66,.34)}</g><g class="rd4dr" style="animation-duration:46s;animation-delay:-10s">${cloud(w*.3,-h*.5,.24,'#FFFFFF',.9)}</g>`;
  v+=P(`M${-w/2} ${-h*.32} Q${-w*.28} ${-h*.52} ${-w*.06} ${-h*.38} Q${w*.14} ${-h*.56} ${w*.34} ${-h*.4} L${w/2} ${-h*.44} V0 H${-w/2}Z`,'#C6D8EE',' opacity=".8"');
  [[-.44,.24,.16,'#FFE0C0','#F28A6A'],[-.22,.3,.13,'#FFF2D8','#7EA8E8'],[.12,.22,.15,'#FFE8EE','#F2A0B8'],[.32,.28,.13,'#F2F8E0','#8EC87A']].forEach(([a,b,c,wc,rc])=>{v+=R(a*w,-h*b,c*w,h*b,wc,1)+P(`M${n(a*w-2)} ${n(-h*b)} L${n(a*w+c*w/2)} ${n(-h*b-10)} L${n(a*w+c*w+2)} ${n(-h*b)}Z`,rc)+R(a*w+c*w*.32,-h*b+6,c*w*.34,7,'#BFE6FA',1)});
  v+=`<g class="rd4dr" style="animation-duration:26s">${bird(-w*.1,-h*.8,1.1)+bird(-w*.02,-h*.74,.9)}</g>`;
  const tr=(tx,ty,k,c1,c2)=>T(tx,ty,k,R(-2.4,-18,4.8,18,'#A8744A',2)+C(0,-30,16,c1)+C(-10,-24,10,c2)+C(9,-24,10,lt(c1,.1))+hi(-5,-38,5,2,.35));
  v+=tr(-w*.36,0,1,'#FFB84A','#FF9A4A')+tr(w*.06,2,.8,'#F2C85A','#E8A040')+tr(w*.38,0,1.1,'#FF9A6A','#F28A4A')+`<g class="a31xleaf">${E(-w*.2,-h*.5,2.6,1.6,'#FFB84A')}</g><g class="a31xleaf" style="animation-delay:-4s">${E(w*.2,-h*.6,2.6,1.6,'#FF9A4A')}</g>`}
 d+=`<g clip-path="url(#${cp})">${v}</g>`+SL(`M0 ${-h} V0 M${-w/2} ${-h/2} H${w/2}`,'#FFFFFF',4)+R(-w/2,-h,w,h,'none',2,' stroke="#E8E0F2" stroke-width="1.4"')+hi(-w*.3,-h*.8,w*.08,h*.04,.35,-30);
 return T(x,y,s,d)}
// 長頸鹿身高尺（彩色一格一格、刻度線，沒有數字）
const giraffeChart=(x,y,s,h=200)=>{const cols=['#FF9AA8','#FFB878','#FFE07A','#9ADE8A','#7EC6F0','#B8A4F4'];let d=shd(0,2,30,4)+R(-20,-h,40,h,'#FFF6E0',8)+R(-20,-h,40,h,'none',8,' stroke="#F2D8A8" stroke-width="2"');
 const k=6,sh=(h-40)/k;for(let i=0;i<k;i++)d+=R(-14,-sh*(i+1),12,sh-2,cols[i],3);
 for(let t=0;t<=(h-40);t+=10)d+=R(2,-t-1,t%50?7:12,1.6,'#C8A878',.6);
 d+=E(-6,-h+8,9,11,'#FFD670')+[[-12,-h+4],[-2,-h+12],[-8,-h+16]].map(([a,b])=>E(a,b,2.6,2,'#E89A4A')).join('')+T(-2,-h-8,1,E(0,0,12,9,'#FFD670')+SL('M-5 -8 v-6 M5 -8 v-6','#C8904A',2)+C(-5,-14.4,2,'#9A6A42')+C(5,-14.4,2,'#9A6A42')+eye(-4,-1,1.6,2)+eye(4,-1,1.6,2)+cheek(-8,3,2,.6)+cheek(8,3,2,.6)+smile(0,4,2.4,1.6,'#8A4A3A',1)+E(0,6,6,3,'#FFE8A8'));
 return T(x,y,s,d)};
// 視力表（大小不同的「缺一角的圓圈」，不是字母）＋小指示棒
const eyeChart=(x,y,s)=>{let d=shd(0,4,34,3)+R(-34,-120,68,120,'#FFFFFF',5)+R(-34,-120,68,10,'#BFE6D4',5)+R(-30,-104,60,100,'none',3,' stroke="#E8F2EC" stroke-width="1.4"');
 const ring=(cx,cy,r,rot)=>`<g transform="rotate(${rot} ${n(cx)} ${n(cy)})">${C(cx,cy,r,'none',` stroke="#5A6A8A" stroke-width="${n(r*.42)}"`)+R(cx+r*.5,cy-r*.22,r*.9,r*.44,'#FFFFFF')}</g>`;
 d+=ring(0,-86,9,0)+ring(-10,-62,6,90)+ring(10,-62,6,270)+[-15,0,15].map((a,i)=>ring(a,-42,4,[180,0,90][i])).join('')+[-18,-6,6,18].map((a,i)=>ring(a,-24,2.8,[90,180,270,0][i])).join('');
 return T(x,y,s,d+SL('M30 -10 L52 30','#C8925A',2.4)+C(30,-10,2,'#FF9AB8'))};
// 摺疊屏風（三片，粉彩點點）
const screen3=(x,y,s)=>{let d=shd(0,2,74,5);[['#FFA8C4',-72,-6],['#8ED4F8',-24,0],['#FFD970',24,6]].forEach(([c,a,sk])=>{d+=P(`M${a} 0 V-112 Q${a+24} -${118+sk} ${a+48} -112 V0Z`,c)+R(a+2,-4,44,4,dk(c,.08),1);const r=rng(a+99);for(let i=0;i<9;i++)d+=C(a+8+r()*32,-100+r()*90,2.4,'#FFFFFF',' opacity=".75"')});
 d+=[-72,-24,24,72].map(a=>R(a-2,-114,4,114,'#E8D8F0',2)).join('');return T(x,y,s,d)};
// 體重計（圓圓的，指針會輕輕晃）
const scaleToy=(x,y,s)=>T(x,y,s,shd(0,2,26,4)+R(-24,-14,48,14,'#B8E4D8',7)+R(-22,-16,44,6,'#DDF4EC',4)+E(-10,-7,5,2,'#FFFFFF',' opacity=".6"')+E(10,-7,5,2,'#FFFFFF',' opacity=".6"')+R(-9,-34,18,18,'#FFFFFF',9)+C(0,-25,6.6,'#FFF6E0')+`<g class="a32xknee" style="transform-origin:0px -25px">${SL('M0 -25 L0 -30.6','#FF7A8A',1.4)}</g>`+C(0,-25,1.2,'#5A6A8A'));
// 小桌子：一疊身體小博士筆記、印台和印章、筆筒、小盆栽
const deskNotes=(x,y,s)=>T(x,y,s,shd(0,2,52,5)+R(-50,-46,100,8,'#F2C890',3)+R(-46,-38,6,38,'#D8A868')+R(40,-38,6,38,'#D8A868')+R(-46,-14,92,3,'#D8A868')+
 [0,1,2].map(i=>R(-38+i*1.6,-56-i*5,26,6,['#5CC4B0','#7EC6F0','#FF9AB8'][i],1.6)+R(-30+i*1.6,-55-i*5,10,1.6,'#FFFFFF',.6,' opacity=".8"')).join('')+P(star5(-24,-71,2.6),'#FFCB4D')+
 R(-2,-54,18,8,'#E86A90',2)+R(0,-53,14,5,'#FF9AB8',1.4)+T(26,-46,1,C(0,-14,3.4,'#C8925A')+R(-1.4,-11,2.8,5,'#B07E4A',1)+R(-5,-6,10,6,'#FF8FB0',1.6))+
 R(34,-62,10,16,'#B8A4F4',2)+R(35,-72,2,12,'#FFCB4D',1)+R(38,-70,2,10,'#7EC6F0',1)+R(41,-73,2,13,'#FF8A80',1));
// 小朋友的畫（三張，用夾子掛在繩子上）
const drawingsLine=(x1,x2,y,s)=>{let d=SL(`M${n(x1)} ${n(y)} Q${n((x1+x2)/2)} ${n(y+10*s)} ${n(x2)} ${n(y)}`,'#C8B8D8',1.2*s);const k=3;for(let i=0;i<k;i++){const t=(i+.5)/k,px=x1+(x2-x1)*t,py=y+10*s*4*t*(1-t);
 d+=`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:${(4+i).toFixed(1)}s">${T(px,py,s,R(-12,0,24,20,'#FFFFFF',1.4)+[()=>C(0,10,5,'#FFCB4D')+SL('M-7 17 H7','#8ED27A',2),()=>P(heartP(0,10,6),'#FF9AB8'),()=>E(-3,10,4,5,'#7EC6F0')+E(4,9,3,4,'#B8A4F4')][i]()+R(-2,-3,4,5,'#FFB84A',1))}</g>`}return d};
// 五種感覺海報（眼睛、耳朵、鼻子、嘴巴、手；只有圖）
const senseIcon=(k,x,y,r)=>{let d=C(x,y,r,['#E0F2FF','#FFE6EE','#FFF2D0','#FFE0E0','#E6F8E0'][k]);
 if(k===0)d+=E(x,y,r*.62,r*.36,'#FFFFFF')+C(x,y,r*.28,'#5A6AA8')+C(x+r*.08,y-r*.08,r*.09,'#FFFFFF');
 else if(k===1)d+=P(`M${n(x-r*.2)} ${n(y+r*.5)} Q${n(x-r*.55)} ${n(y-r*.1)} ${n(x-r*.1)} ${n(y-r*.55)} Q${n(x+r*.5)} ${n(y-r*.6)} ${n(x+r*.4)} ${n(y)} Q${n(x+r*.3)} ${n(y+r*.3)} ${n(x+r*.05)} ${n(y+r*.4)}Z`,'#FFC8B4')+SL(`M${n(x-r*.05)} ${n(y-r*.25)} q${n(r*.25)} 0 ${n(r*.2)} ${n(r*.3)}`,'#E89A8A',r*.1);
 else if(k===2)d+=P(`M${n(x)} ${n(y-r*.5)} Q${n(x+r*.12)} ${n(y+r*.1)} ${n(x+r*.36)} ${n(y+r*.3)} Q${n(x)} ${n(y+r*.55)} ${n(x-r*.36)} ${n(y+r*.3)} Q${n(x-r*.12)} ${n(y+r*.1)} ${n(x)} ${n(y-r*.5)}Z`,'#FFC8A8')+C(x-r*.14,y+r*.3,r*.08,'#C88A7A')+C(x+r*.14,y+r*.3,r*.08,'#C88A7A');
 else if(k===3)d+=P(`M${n(x-r*.5)} ${n(y-r*.05)} Q${n(x)} ${n(y-r*.25)} ${n(x+r*.5)} ${n(y-r*.05)} Q${n(x)} ${n(y+r*.6)} ${n(x-r*.5)} ${n(y-r*.05)}Z`,'#FF8FA0')+E(x,y+r*.2,r*.2,r*.1,'#FFC0C8');
 else d+=E(x,y+r*.15,r*.3,r*.34,'#FFD8C4')+[-.3,-.1,.1,.3].map((a,i)=>R(x+a*r-r*.08,y-r*.55,r*.16,r*.5,'#FFD8C4',r*.08)).join('')+R(x+r*.25,y-r*.05,r*.4,r*.16,'#FFD8C4',r*.08,` transform="rotate(-35 ${n(x+r*.3)} ${n(y)})"`);
 return d};
const sensePoster=(x,y,s)=>T(x,y,s,R(-74,-34,148,50,'#FFFFFF',8)+R(-74,-34,148,10,'#FFE2A8',8)+[0,1,2,3,4].map(i=>senseIcon(i,-56+i*28,-6,11)).join('')+R(-44,10,88,2.4,'#E8E0F2',1));
const SCN32={
 /* 66 健康檢查室：幼兒園教室的一角佈置成健康檢查站——長頸鹿身高尺、圓圈視力表、屏風、體重計、蓋章的小桌子；小朋友排隊 */
 check66:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.6);let d=wallC32(W,H,fy,s,{a:'#C4EBFB',b:'#A6DCF4',pat:'dots',w1:'#6FD0B4',rail:'#FFF2C0',wd:1})+planks(W,H,fy,s,'#F4C584','#DEA462',662);
  const wx=X(.84,.8),wy=fy-64*s,ww=Pp?110:136,wh=Pp?120:112;
  d+=winView32(wx,wy,s,ww,wh)+curtains(wx,wy,s,ww,wh,'#FFD2A8')+beam([[wx-ww/2*s,wy-wh*s],[wx+ww/2*s,wy-wh*s],[wx-(Pp?40:30)*s,H],[wx-(Pp?240:330)*s,H]],.07)+dustSpk(wx-230*s,wy-40*s,220*s,H-wy,s,663,9)+sparrow(wx-ww*.3*s,wy+2*s,s*1.2,1.2);
  d+=flagsTop(W,H,s)+drawingsLine(X(.54,.36),X(.7,.66),fy-150*s,s)+sensePoster(X(.36,.5),fy-112*s,s*(Pp?.7:.9))+(Pp?'':wallClock(X(.47),fy-150*s,s*1.1,9,0));
  d+=giraffeChart(X(.08,.12),fy+6*s,s*(Pp?.95:1.05),210)+eyeChart(X(.24,.42),fy-56*s,s*(Pp?.8:.95));
  d+=screen3(X(.48,.56),fy+12*s,s*(Pp?.7:.9))+cabinetLow(X(.68,.84),fy+18*s,s*(Pp?.8:1),120,'#FFA88A')+fishBowl(X(.65,.8),fy-26*s,s*1.1)+plantPot(X(.73,.9),fy-24*s,s*1.4,'#7EC6F0');
  d+=deskNotes(X(.6,.3),fy+(Pp?88:62)*s,s*(Pp?.9:1))+scaleToy(X(.34,.66),fy+(Pp?62:44)*s,s*1.1);
  d+=rugC32(X(.24,.3),H*(Pp?.86:.9),s,(Pp?120:190),(Pp?20:26))+[0,1,2,3].map(i=>T(X(.13,.18)+i*56*s,H*(Pp?.86:.9),s,P('M-8 -2 Q-6 -8 0 -6 Q6 -8 8 -2 Q4 2 0 1 Q-4 2 -8 -2Z',RB32[i+1],' opacity=".85"'))).join('');
  const K=Pp?1:1.05;
  d+=KM(X(.1,.14),fy+(Pp?150:118)*s,s*K,'bunny',{pose:'stand',cl:kidsC[1],skirt:'#FF9AB8'})+KM(X(.2,.3),fy+(Pp?250:160)*s,s*K,'bear',{pose:'wave',cl:kidsC[0]})+KM(X(.3,.48),fy+(Pp?262:168)*s,s*K,'piglet',{pose:'stand',cl:kidsC[3],skirt:'#FFCB4D'})+KM(X(.4,.62),fy+(Pp?250:172)*s,s*K,'puppy',{pose:'clap',cl:kidsC[4]});
  d+=tallPlant(X(.02,.04),H+8*s,s*1.3);
  return d},
 gym67:(W,H)=>SCN32x.gym67(W,H),snack68:(W,H)=>SCN32x.snack68(W,H),bath69:(W,H)=>SCN32x.bath69(W,H),night70:(W,H)=>SCN32x.night70(W,H)
};
const SCN32x={};
