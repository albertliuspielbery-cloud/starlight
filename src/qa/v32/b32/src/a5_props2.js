/* ---- a5_props2：照 3.1 B31 的 e_props2.js 原樣複製（場景、角色共用小幫手；class 沿用 a31x，CSS 由 n31e 提供） ---- */
/* ---- e_props2：藝術節場景小物件（樂器、譜架、畫架、佈景、後台、戶外舞台、光線、地板） ---- */
// 光束（窗光、舞台燈），慢慢亮暗
const beam=(pts,op=.22,c='#FFFFFF',du=7)=>`<g class="rd4tw" style="animation-duration:${du}s">${P('M'+pts.map(p=>p.map(n).join(' ')).join(' L')+'Z',c,` opacity="${op}"`)}</g>`;
const dustSpk=(x,y,w,h,s,seed,k=8)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++)d+=`<g class="rd4tw" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2.4+r()*2).toFixed(1)}s">${C(x+r()*w,y+r()*h,(1+r()*1.4)*s,'#FFFFFF',' opacity=".8"')}</g>`;return d};
// 透視木地板（一條條木板、接縫錯開、亮面）
const planks=(W,H,fy,s,c1='#F2D2A0',c2='#DDB07A',seed=7)=>{const g=uid('pk');const r=rng(seed);let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);
 const vx=W/2,vy=fy-H*.9;const n0=26;for(let i=0;i<=n0;i++){const xb=-400+(W+800)*i/n0;const xt=vx+(xb-vx)*((fy-vy)/(H+10-vy));d+=SL(`M${n(xt)} ${n(fy)} L${n(xb)} ${n(H+10)}`,dk(c2,.1),1.1*s,' opacity=".45"')}
 for(let k=0;k<7;k++){const t=(k+1)/8,y=fy+(H-fy)*t*t*1.05;for(let i=0;i<n0;i++){if((i+k)%3)continue;const xa=-400+(W+800)*i/n0,xa2=-400+(W+800)*(i+1)/n0;const tt=(y-vy)/(H+10-vy);const x1=vx+(xa-vx)*tt,x2=vx+(xa2-vx)*tt;d+=SL(`M${n(x1)} ${n(y)} L${n(x2)} ${n(y)}`,dk(c2,.12),1*s,' opacity=".4"')}}
 for(let i=0;i<14;i++){const x=-300+r()*(W+600),y=fy+8*s+r()*(H-fy-10*s);d+=SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-1*s)} ${n(16*s)} 0`,lt(c1,.3),1.2*s,' opacity=".5"')}
 return d+R(-400,fy,W+800,3*s,'#FFFFFF',0,' opacity=".4"')};
// 牆（漸層＋小花紋）、護牆板、踢腳板
const roomWall=(W,H,fy,s,c1,c2,wc,seed)=>{let d=wallBG(W,H,c1,c2)+wallDots(W,0,fy-70*s,s,seed,lt(wc,.2));d+=R(-400,fy-62*s,W+800,62*s,wc)+R(-400,fy-64*s,W+800,5*s,lt(wc,.35))+R(-400,fy-8*s,W+800,8*s,dk(wc,.12));
 for(let x=-380;x<W+380;x+=74*s)d+=R(x,fy-52*s,64*s,38*s,'none',3*s,` stroke="${lt(wc,.3)}" stroke-width="${n(1.6*s)}"`);return d};
// 音符飄
const notesUp=(x,y,s,k,seed,cols=['#B8A4F4','#FF9AB8','#7EC6F0','#FFCB4D'])=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const nx=x+(r()-.5)*80*s,ny=y+r()*30*s;
 d+=`<g class="rd4up" style="animation-duration:${(6+r()*4).toFixed(1)}s;animation-delay:-${(r()*8).toFixed(1)}s">${T(nx,ny,s*(1+r()*.5),i%2?SL('M0 0 v-9 l6 -2 v8',cols[i%4],1.6)+C(-1.6,0,2.2,cols[i%4])+C(4.4,-2,2.2,cols[i%4]):SL('M0 0 v-10 q4 2 5 6',cols[i%4],1.6)+C(-1.8,0,2.4,cols[i%4]))}</g>`}return d};
// 臺灣傳統大鼓（紅色鼓身、金色鼓釘、木架）
const bigDrum=(x,y,s)=>T(x,y,s,shd(0,2,42,5)+SL('M-30 0 L-22 -40 M30 0 L22 -40 M-26 -14 H26','#8A5A3A',4)+E(0,-40,34,10,'#C8403A')+R(-34,-62,68,22,'#D84A40')+E(0,-40,34,10,'#B8362F',' opacity=".6"')+
 [-28,-14,0,14,28].map(a=>C(a,-60,1.6,'#FFCB4D')+C(a,-42,1.6,'#FFCB4D')).join('')+E(0,-62,34,10,'#F6E6C8')+E(0,-62,26,7,'#EED8B0')+hi(-22,-54,3,6,.35)+
 SL('M20 -66 L40 -84','#C8925A',2.6)+C(40,-84,3,'#E8504A')+SL('M-20 -66 L-36 -86','#C8925A',2.6)+C(-36,-86,3,'#E8504A'));
// 鑼（木架上掛著，會輕輕晃）
const gong=(x,y,s)=>T(x,y,s,shd(0,2,30,4)+R(-30,-96,6,96,'#9A6A42',2)+R(24,-96,6,96,'#9A6A42',2)+R(-34,-100,68,8,'#B8844E',3)+
 `<g class="rd4sw" style="transform-box:view-box;transform-origin:0px -92px;animation-duration:4s">${SL('M-8 -92 L-6 -78 M8 -92 L6 -78','#5A4A3A',1.2)+C(0,-56,22,'#E8B040')+C(0,-56,17,'#F2C860')+C(0,-56,6,'#E0A030')+hi(-8,-66,5,3,.5,-30)}</g>`+
 SL('M26 -20 L40 -44','#C8925A',2.2)+E(41,-46,4,5,'#E8504A'));
// 木琴（彩虹色琴鍵）
const xylo=(x,y,s)=>T(x,y,s,shd(0,2,40,4)+SL('M-34 0 L-30 -26 M34 0 L30 -26','#9A6A42',3)+R(-40,-34,80,8,'#C8925A',3)+['#FF6A5A','#FF9A4A','#FFCB4D','#8ED27A','#5AB4F0','#7A8AE8','#B48CF0'].map((c,i)=>R(-36+i*10.4,-42+i*1.2,9,14-i*1.2,c,2)+C(-31.5+i*10.4,-37,1,'#FFFFFF',' opacity=".8"')).join('')+
 SL('M20 -48 L34 -60','#C8925A',1.6)+C(34,-60,2.4,'#FF9AB8')+SL('M24 -46 L40 -54','#C8925A',1.6)+C(40,-54,2.4,'#FF9AB8'));
// 大提琴（立著）
const cello=(x,y,s)=>T(x,y,s,shd(0,1,14,2.4)+SL('M0 0 V-8','#5A4A4A',1.4)+E(0,-26,16,20,'#C86A2E')+E(0,-50,12,14,'#C86A2E')+R(-2,-112,4,56,'#5A3A2A',1.4)+E(0,-114,4,5,'#5A3A2A')+SL('M-1.4 -100 V-14 M1.4 -100 V-14','#FFE8C8',.5)+
 R(-6,-36,12,2.4,'#3A2A2A',1)+P('M-6 -40 q-2 4 0 8 M6 -40 q2 4 0 8','none',' stroke="#5A2A1A" stroke-width="1.4"')+hi(-8,-40,3,10,.25));
const violinWall=(x,y,s,rot=-20)=>T(x,y,s,`<g transform="rotate(${rot})">${E(0,8,9,11,'#C8702E')+E(0,-6,7,8,'#C8702E')+R(-1.4,-30,2.8,20,'#5A3A2A',1)+E(0,-32,2.6,3.4,'#5A3A2A')+SL('M-1 -26 V16 M1 -26 V16','#FFE8C8',.4)+hi(-4,-6,2,5,.3)}</g>`);
const guitarWall=(x,y,s,rot=12)=>T(x,y,s,`<g transform="rotate(${rot})">${E(0,14,15,13,'#F0A850')+E(0,-2,11,10,'#F0A850')+C(0,8,4,'#8A5A3A')+R(-2,-44,4,36,'#9A6A42',1)+R(-3.4,-52,6.8,9,'#7A4A2A',1.4)+R(-6,18,12,2.4,'#7A4A2A',1)+SL('M-1 -44 V20 M1 -44 V20','#FFF2DE',.4)+hi(-6,4,2.4,6,.3)}</g>`);
const trumpet=(x,y,s)=>T(x,y,s,R(-20,-4,26,5,'#F2C040',2)+P('M6 -6 L20 -12 L20 4 L6 -1Z','#F2C040')+R(-12,-10,3,6,'#E8B030',1)+R(-6,-10,3,6,'#E8B030',1)+R(0,-10,3,6,'#E8B030',1)+C(-22,-1.6,2.4,'#E8B030')+hi(-10,-3,6,1,.6));
const fluteCup=(x,y,s)=>T(x,y,s,shd(0,1,10,2)+R(-9,-16,18,16,'#7EC6F0',3)+[-5,-1,3,6].map((a,i)=>R(a,-46+i*3,2.6,32,'#D8B070',1.2)+[0,1,2,3].map(k=>C(a+1.3,-40+i*3+k*5,.6,'#8A6A3A')).join('')).join('')+hi(-6,-12,1.6,3,.4));
const musicStand=(x,y,s,c='#7A6AB8')=>T(x,y,s,shd(0,1,14,2)+SL('M-12 0 L0 -6 L12 0 M0 -6 V-44','none',0)+SL('M-12 0 L0 -8 L12 0 M0 -8 V-46',c,2.2)+P('M-18 -46 L18 -46 L16 -70 L-16 -70Z',c)+R(-15,-68,30,20,'#FFFFFF',1)+
 [0,1,2,3,4].map(i=>SL(`M-13 ${-65+i*3.4} H13`,'#C8C0D8',.5)).join('')+C(-8,-58,1.4,'#5A4A6A')+C(-2,-61,1.4,'#5A4A6A')+C(5,-56,1.4,'#5A4A6A')+SL('M-6.6 -58 v-6 M-.6 -61 v-6 M6.4 -56 v-6','#5A4A6A',.6));
const metronome=(x,y,s)=>T(x,y,s,shd(0,1,12,2)+P('M-11 0 L-5 -30 H5 L11 0Z','#C8925A')+R(-8,-12,16,8,'#E8C090',1)+`<g class="a31xmet" style="transform-box:view-box;transform-origin:0px -6px">${SL('M0 -6 L0 -34','#5A4A6A',1.4)+R(-2.4,-28,4.8,4,'#FFCB4D',1)}</g>`+hi(-6,-20,1.4,6,.3));
const pianoU=(x,y,s,c='#8A6AD8')=>T(x,y,s,shd(0,2,46,4)+R(-44,-70,88,70,c,5)+R(-44,-70,88,8,lt(c,.2),4)+R(-40,-58,80,14,dk(c,.12),2)+R(-38,-40,76,10,'#FFFFFF',1)+Array.from({length:14},(_,i)=>R(-37+i*5.4,-40,.6,10,'#C8C0D8')).join('')+[0,1,3,4,5,7,8,10,11,12].map(i=>R(-35+i*5.4,-40,3.2,6,'#3A2A5A',.6)).join('')+
 R(-42,-30,4,30,dk(c,.15))+R(38,-30,4,30,dk(c,.15))+R(-16,-82,32,12,'#FFFFFF',1)+[0,1,2].map(i=>SL(`M-14 ${-79+i*3} H14`,'#C8C0D8',.5)).join('')+hi(-34,-64,10,1.4,.4)+C(30,-76,5,'#FFCB4D')+P(star5(30,-76,3.4),'#FFFFFF'));
const tambWall=(x,y,s)=>T(x,y,s,C(0,0,9,'none',' stroke="#E8B060" stroke-width="3.4"')+C(0,0,7.4,'#FFF6E0')+[0,72,144,216,288].map(a=>C(9*Math.cos(a*D2R),9*Math.sin(a*D2R),1.8,'#FFD24D')).join('')+SL('M0 -9 V-14','#C8B8A8',1));
const triWall=(x,y,s)=>T(x,y,s,SL('M0 -10 V-16','#C8B8A8',1)+P('M-7 4 L7 4 L0 -9Z','none',' stroke="#C8C8D8" stroke-width="2"'));
// 掛樂器的洞洞板
const pegboard=(x,y,s,w,h)=>T(x,y,s,R(-w/2,-h,w,h,'#F2DEC0',4)+R(-w/2,-h,w,h,'none',4,' stroke="#D8B888" stroke-width="2"')+(()=>{let d='';for(let i=0;i<w/14;i++)for(let j=0;j<h/14;j++)d+=C(-w/2+8+i*14,-h+8+j*14,.9,'#D8B888');return d})());
// 樂器櫃（每一格有虛線輪廓＝放回原來的地方；有的已經放好）
const instCab=(x,y,s)=>{let d=shd(0,2,92,6)+R(-90,-118,180,118,'#C8925A',5)+R(-84,-112,168,106,'#FFF2DE',3)+R(-84,-62,168,5,'#C8925A')+R(-2,-112,4,106,'#C8925A');
 const sil=(cx,cy,art,full)=>full?T(cx,cy,1,art):`<g opacity=".55">${T(cx,cy,1,art).replace(/fill="#(?!FFFFFF)[0-9A-Fa-f]{6}"/g,'fill="none" stroke="#B8A4D8" stroke-width="1.6" stroke-dasharray="3 2"')}</g>`;
 d+=sil(-60,-72,R(-14,-12,28,14,'#E8504A',2)+E(0,-12,14,4,'#FFF8EC'),true)+sil(-22,-70,violinWall(0,0,.9,-80).replace(/^<g transform="translate\(0 0\)">/,'<g>'),false)+sil(22,-80,R(-20,-3,40,5,'#D8B070',2),true)+sil(62,-74,C(0,0,10,'#FFF6E0')+C(0,0,10,'none',' stroke="#E8B060" stroke-width="3"'),false);
 d+=sil(-58,-22,guitarWall(0,0,.62,70),false)+sil(-20,-20,trumpet(0,0,1.2),true)+sil(22,-24,P('M-10 6 L10 6 L0 -12Z','none',' stroke="#C8C8D8" stroke-width="2.4"'),true)+sil(62,-24,maraca(-6,8,-2,-6,'#FF8A80')+maraca(6,8,2,-6,'#FFCB4D'),false);
 return T(x,y,s,d+hi(-80,-108,30,2,.4))};
// 四個小樂隊的地墊（顏色＋圖示旗子）：k 0 敲(紅)、1 吹(藍)、2 拉(綠)、3 彈(黃)
const FAMC=['#FF8A80','#7EC6F0','#8ED27A','#FFCB4D'];
const famIcon=(k)=>[()=>R(-7,-3,14,8,'#E8504A',2)+E(0,-3,7,2.4,'#FFF8EC')+SL('M4 -6 L9 -12','#C8925A',1.4),()=>R(-9,-2,18,3,'#D8B070',1.2)+C(-4,-.5,.6,'#8A6A3A')+C(1,-.5,.6,'#8A6A3A')+C(5,-.5,.6,'#8A6A3A'),
 ()=>`<g transform="rotate(-30)">${E(0,2,4,5,'#C8702E')+E(0,-4,3,3.4,'#C8702E')+R(-.6,-12,1.2,8,'#5A3A2A')}</g>`+SL('M-8 6 L8 -8','#E8D8C0',1),()=>R(-9,-5,18,9,'#FFFFFF',1)+[0,1,2].map(i=>R(-6+i*5,-5,2.6,5,'#3A2A5A',.5)).join('')][k]();
const famMat=(x,y,s,k,w=120)=>T(x,y,s,E(0,0,w/2,w*.16,FAMC[k],' opacity=".85"')+E(0,0,w/2-6,w*.16-4,'none',` stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5 5" opacity=".8"`)+
 R(w/2-14,-58,3,58,'#C8B8D8',1)+`<g class="a31xfl">${P(`M${w/2-11} -58 L${w/2+16} -50 L${w/2-11} -40Z`,FAMC[k])}</g>`+C(w/2+22,-62,11,'#FFFFFF')+T(w/2+22,-62,1,famIcon(k)));
// 坐墊（音樂會一排一排）
const cushion=(x,y,s,c)=>T(x,y,s,E(0,2,16,5,dk(c,.18))+E(0,0,16,5,c)+E(-4,-1.6,6,1.4,'#FFFFFF',' opacity=".4"'));
// 小舞台（矮平台＋布幕＋燈）
const miniStage=(x,y,s,w=260,c='#FF8FB8')=>T(x,y,s,shd(0,6,w/2+10,6)+R(-w/2,-14,w,16,'#C8925A',3)+R(-w/2,-14,w,4,'#E8B87A',2)+R(-w/2+10,2,w-20,10,'#A87444',2)+
 `<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:7s">${P(`M${-w/2} -110 H${-w/2+40} Q${-w/2+24} -60 ${-w/2+32} -14 H${-w/2}Z`,c)}</g>`+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:7.6s">${P(`M${w/2} -110 H${w/2-40} Q${w/2-24} -60 ${w/2-32} -14 H${w/2}Z`,c)}</g>`+
 (()=>{let v=`M${-w/2} -110`;for(let xx=-w/2;xx<w/2;xx+=26)v+=` q13 12 26 0`;return R(-w/2,-122,w,12,dk(c,.1))+P(v+` V-122 H${-w/2}Z`,c)})()+R(-w/2,-124,w,3,'#FFCB4D'));
// 畫架（畫布上的畫 art：0 太陽房子、1 花、2 彩虹、3 獅子、4 草稿線條）
const ARTS=[()=>R(-18,-14,36,28,'#CDEBFF')+C(10,-6,5,'#FFCB4D')+R(-12,0,14,10,'#FF9AB8')+P('M-14 0 L-5 -8 L4 0Z','#E85A5A')+R(-18,10,36,4,'#8ED27A'),
 ()=>R(-18,-14,36,28,'#FFF6E8')+[0,72,144,216,288].map(a=>C(4*Math.cos(a*D2R),-2+4*Math.sin(a*D2R),4,'#FF8FB8')).join('')+C(0,-2,2.6,'#FFCB4D')+SL('M0 2 V12','#5DAA5A',1.6),
 ()=>R(-18,-14,36,28,'#EAF6FF')+[['#FF6A5A',14],['#FFCB4D',11],['#8ED27A',8],['#5AB4F0',5]].map(([c,r])=>P(`M${-r} 8 A${r} ${r} 0 0 1 ${r} 8`,'none',` stroke="${c}" stroke-width="2.6"`)).join(''),
 ()=>R(-18,-14,36,28,'#FFF2D8')+C(0,0,9,'#F2B23A')+C(0,0,6,'#FFD27A')+C(-2,-1,.9,'#3A2A2A')+C(2,-1,.9,'#3A2A2A')+R(-18,10,36,4,'#C8E890'),
 ()=>R(-18,-14,36,28,'#FFFFFF')+SL('M-12 6 L-4 -6 L4 6Z M6 -8 a5 5 0 1 0 .1 0 M-14 10 Q0 4 14 10','#B8B0C8',1,' stroke-dasharray="2 1.4"'),
 ()=>R(-19,-15,38,30,'#FFD8E8',2)+R(-15,-11,30,22,'#FFFFFF',1.4)+R(-11,-2,22,9,'#B8A4F4',1)+P('M-11 -2 Q0 -8 11 -2Z','#FF8FB8')+P(star5(0,-6,3),'#FFCB4D')+SL('M-9 -9 v-3 l3 -1 v3 M7 -9 v-3 l3 -1 v3','#7EC6F0',.8)+C(14,10,5,'#FF6A8A')+P(star5(14,10,3),'#FFE08A')];
const easel=(x,y,s,art=0)=>T(x,y,s,shd(0,2,20,3)+SL('M-14 0 L-4 -60 M14 0 L4 -60 M0 -4 L0 -54','#B8844E',3)+R(-16,-26,32,4,'#9A6A42',1.4)+T(0,-44,1,R(-21,-17,42,34,'#FFFFFF',2)+ARTS[art%ARTS.length]()));
const paintCans=(x,y,s)=>T(x,y,s,[['#FF6A5A',-18],['#FFCB4D',0],['#5AB4F0',18]].map(([c,a],i)=>shd(a,1,8,1.6)+R(a-7,-14+i,14,14-i,'#D8DEEA',2)+E(a,-14+i,7,2.4,c)+P(`M${a-7} ${-12+i} q2 6 3 0 q1 5 2 1 V${-14+i}Z`,c)+SL(`M${a+4} ${-14+i} L${a+10} ${-26+i}`,'#C8925A',1.4)).join(''));
const brushJar=(x,y,s)=>T(x,y,s,R(-6,-14,12,14,'#BFE6FA',3)+['#FF6A5A','#FFCB4D','#8ED27A','#B48CF0'].map((c,i)=>SL(`M${-3+i*2} -12 L${-6+i*4} -30`,'#E8C090',1.4)+C(-6+i*4,-31,1.6,c)).join('')+hi(-3,-10,1,3,.5));
// 大佈景板（左邊上好色、右邊還是草稿線）＋梯子
const backdrop=(x,y,s,w=260,h=130)=>{const g=uid('bk');return T(x,y,s,shd(0,2,w/2,6)+R(-w/2-6,-h-6,w+12,h+12,'#C8925A',3)+`<defs><clipPath id="${g}"><rect x="${-w/2}" y="${-h}" width="${w/2+10}" height="${h}"/></clipPath></defs>`+R(-w/2,-h,w,h,'#FFFFFF')+
 `<g clip-path="url(#${g})">${R(-w/2,-h,w,h,'#FFE0B8')+C(-w*.3,-h*.7,18,'#FFCB4D')+P(`M${-w/2} ${-h*.3} Q${-w*.3} ${-h*.6} ${-w*.1} ${-h*.35} Q${w*.1} ${-h*.55} ${w*.2} ${-h*.3} V0 H${-w/2}Z`,'#FF9A6A')+P(`M${-w/2} ${-h*.15} Q${-w*.2} ${-h*.35} ${w*.1} ${-h*.15} V0 H${-w/2}Z`,'#E8604E')}</g>`+
 SL(`M${10} ${-h*.3} Q${w*.2} ${-h*.55} ${w*.4} ${-h*.32} M10 ${-h*.15} Q${w*.25} ${-h*.3} ${w/2} ${-h*.14} M${w*.3} ${-h*.72} a14 14 0 1 0 .1 0`,'#9A90B8',1.4,' stroke-dasharray="4 3"')+P(`M${w*.12} ${-h*.6} l6 -10 l6 10 l-6 -4z`,'#7EC6F0',' opacity=".8"')+
 R(-w/2-10,-4,12,4,'#9A6A42')+R(w/2-2,-4,12,4,'#9A6A42'))};
const ladder=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+SL('M-12 0 L-6 -90 M12 0 L6 -90','#C8925A',3)+[0,1,2,3,4].map(i=>SL(`M${-11+i*1.2} ${-14-i*17} H${11-i*1.2}`,'#C8925A',2.4)).join(''));
const sinkOut=(x,y,s)=>T(x,y,s,shd(0,1,22,3)+R(-20,-30,40,30,'#D8DEEA',4)+R(-22,-34,44,6,'#EEF2F8',3)+R(-2,-48,4,14,'#A8B4C8',1)+R(-2,-48,10,4,'#A8B4C8',1)+`<g class="rd4tw">${P('M7 -42 q2 4 0 6 q-2 -2 0 -6z','#7EC6F0')}</g>`+C(14,-36,3.6,'#FFE08A')+R(-14,-24,10,8,'#7EC6F0',2));
// 佈景工作室（木屋，門打開看得到紙板樹和雲）
const workshop=(x,y,s)=>T(x,y,s,shd(0,3,96,6)+R(-90,-100,180,100,'#E8C090',3)+[0,1,2,3,4,5].map(i=>R(-90,-96+i*16,180,1.4,'#C8985A')).join('')+P('M-100 -98 L0 -140 L100 -98Z','#C8604A')+R(-100,-100,200,6,'#A84A3A',2)+
 R(-50,-80,100,80,'#FFF2DE',2)+P('M-40 0 L-40 -40 Q-40 -54 -30 -54 Q-20 -54 -20 -40 L-20 0Z','#8ED27A')+R(-32,-14,4,14,'#9A6A42')+cloud(14,-54,.3)+P(star5(30,-30,9),'#FFCB4D')+R(-50,-80,100,6,'#C8985A')+
 R(-60,-84,10,84,'#B8844E')+R(50,-84,10,84,'#B8844E')+R(-88,-70,30,24,'#BFE6FA',2)+R(58,-70,30,24,'#BFE6FA',2)+SL('M-73 -70 V-46 M73 -70 V-46','#FFFFFF',2));
// 秋天的樹（橘黃葉子）
const autumnTree=(x,y,s,c1='#FFB84A',c2='#FF8A4A')=>bigTree(x,y,s,c1).replace(/#5DB866/g,c1)+T(x,y,s,`<g class="rd4sw" style="animation-duration:7s">${C(-30,-90,14,c2,' opacity=".85"')+C(24,-112,12,c2,' opacity=".8"')+C(8,-70,10,'#FFD27A',' opacity=".8"')}</g>`);
// 道具箱、服裝架、化妝鏡（燈泡會閃）、地上的電線（貼好膠帶）
const propBox=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+P('M-24 -36 L-30 -46 L-4 -50Z','#FFCB4D')+P(star5(-14,-46,6),'#FFE08A')+R(-28,-30,56,30,'#C8925A',3)+R(-28,-30,56,6,'#E8B87A',2)+SL('M-28 -16 H28','#A87444',2)+
 SL('M10 -30 L18 -52','#C8925A',2)+P(star5(18,-54,6),'#FFCB4D')+E(-2,-34,10,5,'#FF8FB8')+C(-10,-36,4,'#FFFFFF')+C(0,-38,3,'#FFFFFF'));
const costumeRack=(x,y,s)=>T(x,y,s,shd(0,1,46,3)+SL('M-44 0 V-92 M44 0 V-92 M-48 -92 H48','#A8B4C8',3)+SL('M-48 0 h10 M38 0 h10','#A8B4C8',3)+
 [['#FFCB4D',-30,'lion'],['#FF9AB8',-8,'dress'],['#7EC6F0',14,'cape'],['#8ED27A',34,'vest']].map(([c,a,k])=>SL(`M${a} -92 v6`,'#8A94A8',1.2)+(k==='lion'?C(a,-70,14,'#E8902A')+C(a,-70,10,'#F2B23A')+C(a,-70,5,'#FFD27A'):k==='dress'?P(`M${a-6} -86 H${a+6} L${a+12} -50 H${a-12}Z`,c)+P(star5(a,-66,3),'#FFFFFF'):k==='cape'?P(`M${a-8} -86 H${a+8} L${a+10} -44 Q${a} -40 ${a-10} -44Z`,c):P(`M${a-8} -86 H${a+8} V-58 H${a-8}Z`,c)+C(a,-76,1.4,'#FFCB4D')+C(a,-68,1.4,'#FFCB4D'))).join(''));
const vanity=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+R(-30,-30,60,30,'#E8C090',3)+R(-26,-90,52,56,'#FFFFFF',4)+R(-22,-86,44,48,'#DCEEFA',3)+SL('M-14 -80 L-4 -70 M6 -84 L14 -76','#FFFFFF',2,' opacity=".8"')+
 [[-26,-88],[-26,-70],[-26,-52],[26,-88],[26,-70],[26,-52],[-10,-92],[10,-92]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.4}s;animation-duration:2.4s">${C(a,b,3.4,'#FFF2A8')}</g>`).join('')+R(-14,-34,8,4,'#FF8FB8',2)+C(12,-33,3,'#B8A4F4'));
const cableTaped=(x,y,s)=>T(x,y,s,SL('M-70 0 Q-40 -6 -10 0 T50 0 Q70 2 74 -6','#5A5A6A',2.4)+[-56,-24,8,40].map(a=>R(a-5,-4,10,7,'#FFCB4D',1)).join('')+C(76,-8,6,'none',' stroke="#5A5A6A" stroke-width="2.4"'));
// 舞台布景：草原（小獅子和小貓的戲）
const lionSet=(x,y,s,w=300,h=130)=>T(x,y,s,R(-w/2,-h,w,h,'#FFE8C0')+C(w*.28,-h*.7,18,'#FFCB4D')+C(w*.28,-h*.7,26,'#FFE08A',' opacity=".4"')+P(`M${-w/2} ${-h*.3} Q${-w*.2} ${-h*.5} 0 ${-h*.32} Q${w*.25} ${-h*.5} ${w/2} ${-h*.3} V0 H${-w/2}Z`,'#C8E080')+
 P(`M${-w*.3} ${-h*.32} Q${-w*.3} ${-h*.6} ${-w*.34} ${-h*.7} M${-w*.3} ${-h*.32} Q${-w*.28} ${-h*.6} ${-w*.24} ${-h*.7}`,'none',' stroke="#9A6A42" stroke-width="4"')+E(-w*.29,-h*.74,40,9,'#7CB85A')+cloud(-w*.08,-h*.8,.3));
// 戶外大舞台（桁架、彩色燈、星星背板、喇叭、彩帶）
const bigStage=(x,y,s,w=420)=>{let d=shd(0,8,w/2+20,10)+R(-w/2,-20,w,24,'#C8925A',4)+R(-w/2,-20,w,6,'#E8B87A',3)+R(-w/2+16,4,w-32,14,'#A87444',3);
 d+=R(-w/2+20,-200,w-40,180,'#FFF0F6')+P(`M${-w/2+20} -200 H${w/2-20} V-20 H${-w/2+20}Z`,'none',' stroke="#FFD8E8" stroke-width="2"')+[['#FF9AB8',150],['#FFCB4D',130],['#8ED27A',110],['#7EC6F0',90],['#B8A4F4',70]].map(([c,r])=>P(`M${-r} -20 A${r} ${r*.95} 0 0 1 ${r} -20 H${r-14} A${r-14} ${(r-14)*.95} 0 0 0 ${-r+14} -20Z`,c,' opacity=".85"')).join('')+P(star5(0,-120,22),'#FFFFFF',' opacity=".9"')+(()=>{let g='',v=`M${-w/2+20} -196`;for(let x=-w/2+20;x<w/2-20;x+=30)v+=` q15 16 30 0`;g+=SL(v,'#FFB8D8',3);for(let x=-w/2+35;x<w/2-20;x+=30)g+=[0,72,144,216,288].map(a=>C(x+3*Math.cos(a*D2R),-188+3*Math.sin(a*D2R),2.6,['#FF8FB8','#FFCB4D','#B8A4F4'][Math.abs(Math.round(x))%3])).join('')+C(x,-188,1.6,'#FFFFFF');
 [[-150,-160],[-110,-176],[110,-176],[150,-160],[-170,-120],[170,-120],[-60,-170],[60,-170]].forEach(([a,b],i)=>{g+=`<g class="rd4tw" style="animation-delay:-${i*.4}s">${i%3?P(star5(a,b,7),['#FFCB4D','#7EC6F0','#FF9AB8'][i%3]):SL(`M${a} ${b} v-9 l7 -2 v8`,'#B8A4F4',2)+C(a-2,b,2.6,'#B8A4F4')+C(a+5,b-2,2.6,'#B8A4F4')}</g>`});return g})();
 d+=SL(`M${-w/2} -20 V-230 M${w/2} -20 V-230 M${-w/2-6} -230 H${w/2+6}`,'#B8B0C8',8)+SL(`M${-w/2} -20 V-230 M${w/2} -20 V-230 M${-w/2-6} -230 H${w/2+6}`,'#D8D2E4',3);
 for(let i=0;i<11;i++){const lx=-w/2+20+i*(w-40)/10;d+=`<g class="rd4tw" style="animation-delay:-${(i*.35).toFixed(2)}s;animation-duration:1.8s">${C(lx,-222,5,['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4'][i%5])+C(lx,-222,9,'#FFFFFF',' opacity=".25"')}</g>`}
 const spk=(sx)=>R(sx-16,-60,32,60,'#4A4A6A',4)+C(sx,-42,9,'#6A6A8A')+C(sx,-42,4,'#8A8AA8')+C(sx,-16,6,'#6A6A8A');d+=spk(-w/2-26)+spk(w/2+26);
 for(let i=0;i<9;i++){const sx=-w/2+40+i*(w-80)/8;d+=`<g class="a31xfl" style="animation-delay:-${i*.3}s;animation-duration:${(2.4+i%3*.4).toFixed(1)}s">${SL(`M${sx} -230 q${i%2?6:-6} 20 0 40 q${i%2?-6:6} 18 0 34`,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5],3)}</g>`}
 return T(x,y,s,d)};
const balloonArch=(x,y,s,w=120,h=150,cols=['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'])=>{let d='';for(let i=0;i<=14;i++){const t=i/14,a=Math.PI*t;const bx=-w/2*Math.cos(a),by=-h*Math.sin(a);d+=E(bx,by,9,10.6,cols[i%cols.length])+hi(bx-3,by-4,2.2,3,.5,-20)}return `<g class="rd4bob" style="animation-duration:5s">${T(x,y,s,d)}</g>`};
const picnicMat=(x,y,s,c1='#FF9AB8',c2='#FFFFFF',w=120)=>T(x,y,s,P(`M${-w/2} 0 L${-w/2+14} -26 H${w/2-14} L${w/2} 0Z`,c1)+[0,1,2,3,4].map(i=>P(`M${-w/2+i*w/5+(i?0:0)} 0 L${-w/2+14+i*(w-28)/5} -26 H${-w/2+14+(i+.5)*(w-28)/5} L${-w/2+(i+.5)*w/5} 0Z`,c2,' opacity=".55"')).join(''));
// 吊燈（暖光）、一串小燈泡、舞台腳燈
const pendant=(x,y,s,c='#FFCB4D')=>T(x,y,s,SL('M0 0 V40','#C8B8A8',1.4)+P('M-16 52 Q0 30 16 52Z',c)+E(0,52,16,3,dk(c,.12))+`<g class="rd4tw" style="animation-duration:5s">${C(0,56,10,'#FFF6C8',' opacity=".7"')+P('M-14 54 L-40 120 H40 L14 54Z','#FFF6C8',' opacity=".14"')}</g>`);
const stringLights=(x1,y1,x2,y2,sag,s,k=12)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#8A7AB8',1.2*s);for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2;
 d+=`<g class="rd4tw" style="animation-delay:-${(i*.37%2).toFixed(2)}s;animation-duration:2.2s">${C(x,y+5*s,3.6*s,['#FFE08A','#FFB8CC','#B8E4FF','#C8F0B0'][i%4])+C(x,y+5*s,7*s,'#FFFFFF',' opacity=".25"')}</g>`}return d};
const footLights=(x1,x2,y,s)=>{let d='';const k=Math.max(4,Math.round((x2-x1)/(40*s)));for(let i=0;i<=k;i++){const x=x1+(x2-x1)*i/k;d+=R(x-6*s,y-6*s,12*s,7*s,'#5A4A6A',2*s)+`<g class="rd4tw" style="animation-delay:-${(i*.3).toFixed(1)}s;animation-duration:3s">${E(x,y-7*s,6*s,3*s,'#FFF2A8')+P(`M${n(x-6*s)} ${n(y-7*s)} L${n(x-14*s)} ${n(y-40*s)} H${n(x+14*s)} L${n(x+6*s)} ${n(y-7*s)}Z`,'#FFF6C8',' opacity=".2"')}</g>`}return d};
// 鼓組（小鼓、中鼓、銅鈸）
const drumKit=(x,y,s)=>T(x,y,s,shd(0,2,40,4)+E(0,-14,22,20,'#5AB4F0')+E(0,-14,16,14,'#FFF8EC')+E(0,-14,5,4,'#E8E8F0')+R(-34,-34,20,16,'#5AB4F0',3)+E(-24,-34,10,3,'#FFF8EC')+R(16,-36,18,14,'#5AB4F0',3)+E(25,-36,9,3,'#FFF8EC')+
 SL('M-44 0 L-40 -60 M44 0 L40 -66','#B8B0C8',1.6)+`<g class="rd4sw" style="animation-duration:2s">${E(-40,-62,14,3,'#F2C860')+E(40,-68,12,3,'#F2C860')}</g>`+P(star5(0,-14,4),'#FFCB4D'));
// 樂器家族的牆上圓牌（只有圖示）
const famBadge=(x,y,s,k)=>T(x,y,s,C(0,0,18,FAMC[k])+C(0,0,14,'#FFFFFF')+T(0,2,1.3,famIcon(k))+C(0,-20,2,'#C8B8A8'));
// 懶骨頭椅、高盆栽
const beanBag=(x,y,s,c='#B8A4F4')=>T(x,y,s,shd(0,2,26,4)+P('M-24 0 Q-30 -26 -8 -30 Q10 -38 22 -22 Q30 -8 24 0Z',c)+P('M-14 -10 Q0 -22 16 -10','none',` stroke="${lt(c,.3)}" stroke-width="3" stroke-linecap="round"`)+hi(-10,-22,6,3,.35,-20));
const tallPlant=(x,y,s)=>T(x,y,s,shd(0,1,14,2)+P('M-12 0 Q-14 -16 -10 -22 H10 Q14 -16 12 0Z','#FF9A6A')+R(-13,-26,26,5,'#E8804A',2)+`<g class="rd4sw" style="animation-duration:6s">${[[-14,-60,-30],[12,-66,25],[-4,-80,-5],[16,-44,40],[-18,-40,-45]].map(([a,b,r])=>E(a,b,7,18,'#5DAA5A',` transform="rotate(${r} ${a} ${b})"`)+SL(`M${a*.3} -24 L${a} ${b}`,'#4E9A4E',1.2)).join('')}</g>`);
// 後台：吊桿繩子和沙包、腳架燈、星星門
const flyRail=(x,y,s)=>T(x,y,s,R(-4,-140,8,140,'#9A88B8',2)+[0,1,2,3].map(i=>SL(`M${-20+i*13} -150 V${-30-i*16}`,'#C8B8A8',1.6)+R(-26+i*13,-30-i*16,12,14,'#B8A078',3)).join('')+R(-30,-152,70,6,'#8A78A8',2));
const spotStand=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+SL('M-14 0 L0 -54 L14 0 M0 0 V-54','#5A5A6A',2.4)+`<g class="rd4sw" style="animation-duration:5s">${R(-12,-70,24,18,'#4A4A6A',4)+E(12,-61,4,8,'#FFF2A8')+`<g class="rd4tw">${P('M14 -66 L60 -90 L60 -30 L14 -56Z','#FFF6C8',' opacity=".25"')}</g>`}</g>`);
const starDoor=(x,y,s)=>T(x,y,s,R(-26,-96,52,96,'#C8925A',4)+R(-22,-92,44,92,'#E8B87A',3)+P(star5(0,-62,12),'#FFCB4D')+C(16,-44,2.6,'#FFE08A')+R(-30,-100,60,6,'#A87444',2));
const benchBottles=(x,y,s)=>T(x,y,s,shd(0,1,40,3)+R(-38,-22,76,6,'#E8C090',2)+R(-34,-16,4,16,'#C8925A')+R(30,-16,4,16,'#C8925A')+['#8ED27A','#FF9AB8','#7EC6F0','#FFCB4D'].map((c,i)=>R(-30+i*14,-40,9,18,c,3)+R(-29+i*14,-43,7,4,dk(c,.15),1.4)).join('')+R(14,-28,26,6,'#FFFFFF',2));
// 天花板垂下來的彩帶
const ceilRibbons=(W,s,y,k,seed)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-200+r()*(W+400);if(x>W*.3&&x<W*.7)continue;const c=['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5];d+=`<g class="a31xfl" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2.6+r()).toFixed(1)}s">${SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(20*s)} 0 ${n(40*s)} q${n(-8*s)} ${n(18*s)} 0 ${n(36*s)}`,c,3*s)}</g>`}return d};
// 天花板垂下來的紙星星（長短不一、慢慢晃）
const starMobile=(x,y,s,k=5,seed=1)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const dx=(i-(k-1)/2)*22*s,len=(30+r()*60)*s,c=['#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A','#B8A4F4'][i%5];
 d+=`<g class="rd4sw" style="transform-box:view-box;transform-origin:${n(x+dx)}px ${n(y)}px;animation-duration:${(3+r()*2).toFixed(1)}s;animation-delay:-${(r()*3).toFixed(1)}s">${SL(`M${n(x+dx)} ${n(y)} V${n(y+len)}`,'#C8B8D8',1*s)+P(star5(x+dx,y+len+8*s,9*s),c)+P(star5(x+dx,y+len+8*s,4*s),'#FFFFFF',' opacity=".5"')}</g>`}return d};
// 藝術節海報（大舞台、星星、音符；沒有字）
const festPoster=(x,y,s,rot=0,c='#FFD8E8')=>T(x,y,s,`<g transform="rotate(${rot})">${R(-24,-32,48,64,'#FFFFFF',3)+R(-21,-29,42,58,c,2)+P('M-16 18 H16 V12 H-16Z','#C8925A')+P('M-14 12 V-6 Q0 -18 14 -6 V12Z','#B86AD8')+P('M-10 12 V-3 Q0 -12 10 -3 V12Z','#FFF6E0')+P(star5(0,-2,5),'#FFCB4D')+
 SL('M-14 -20 v-5 l4 -1 v4','#7EC6F0',1)+C(-15,-20,1.6,'#7EC6F0')+P(star5(13,-22,3.4),'#FF8A80')+C(-17,22,2,'#FF8A80')+C(0,24,2,'#8ED27A')+C(17,22,2,'#7EC6F0')+C(0,-31,2,'#FF6A8A')}</g>`);
// 照片框（小朋友的合照：圓圓的頭＋身體）
const photoFrame=(x,y,s,rot=0)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-20,-16,40,32,'#E8B87A',3)+R(-16,-12,32,24,'#D8F0FF',1)+R(-16,4,32,8,'#BFE8A8')+[[-9,'#FFFFFF','#FF9AB8'],[0,'#FFC98A','#7EC6F0'],[9,'#C8946A','#FFCB4D']].map(([a,c,cl])=>E(a,6,4,4,cl)+C(a,-1,4,c)+C(a-1.4,-1.4,.6,'#2A1E36')+C(a+1.4,-1.4,.6,'#2A1E36')).join('')}</g>`);
// 掛勾小架子（帽子、彩帶、小鼓）
const hookShelf=(x,y,s)=>T(x,y,s,R(-40,-4,80,6,'#C8925A',2)+[-28,-8,12,30].map(a=>SL(`M${a} 2 v8 q0 3 3 3`,'#A87444',1.6)).join('')+P('M-34 10 Q-28 4 -22 10 L-24 20 H-32Z','#FFCB4D')+`<g class="a31xfl">${SL('M-8 13 q4 10 -1 18 q-4 8 1 14','#FF9AB8',2.4)}</g>`+R(6,12,12,10,'#E8504A',2)+E(12,12,6,2,'#FFF8EC')+C(33,18,5,'#7EC6F0')+
 R(-36,-22,14,18,'#7EC6F0',2)+R(-20,-18,10,14,'#FF8A80',2)+P(star5(8,-12,7),'#FFE08A')+C(26,-10,7,'#8ED27A')+hi(-34,-18,2,4,.4));
// 音符小彩旗
const noteFlags=(x1,y1,x2,y2,sag,s)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#C8B8E0',1.2*s);const k=Math.max(3,Math.round(Math.abs(x2-x1)/(34*s)));
 for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2,c=['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5];
  d+=`<g class="a31xfl" style="animation-delay:-${i%4}s">${T(x,y,s,R(-8,0,16,18,c,2)+SL('M-1 13 v-8 l5 -1.4 v7','#FFFFFF',1.2)+C(-2,13,1.8,'#FFFFFF')+C(3,11.6,1.8,'#FFFFFF'))}</g>`}return d};
// 牆面佈置（左右兩邊；中間上方留給題目卡）
const wallDeco=(W,H,top,s,Pp,ch)=>{let d='';const X=(a,b)=>W*(Pp&&b!=null?b:a);
 if(ch===61){d+=noteFlags(X(.28,.06),H*(Pp?.13:.15),X(.44,.44),H*(Pp?.12:.14),18*s,s)+noteFlags(X(.56,.56),H*(Pp?.12:.14),X(.74,.94),H*(Pp?.13:.15),18*s,s)+
  festPoster(X(.3,.36),top-(Pp?190:165)*s,s*(Pp?1:1.05),-3)+photoFrame(X(.39,.6),top-(Pp?205:182)*s,s,4)+(Pp?'':photoFrame(X(.62),top-182*s,s,-4)+festPoster(X(.7),top-170*s,s,3,'#DCEEFF'))+hookShelf(X(.82,.78),top-(Pp?150:140)*s,s);
  [0,1,2].forEach(i=>{d+=frameArt(X(.06+i*.06,.08+i*.1),top-(Pp?230:200)*s+(i%2)*8*s,s*.9,i%2?5:-5)})}
 if(ch===62){d+=noteFlags(X(-.05,-.05),top-48*s,X(.36,.4),top-40*s,16*s,s)+noteFlags(X(.64,.6),top-40*s,X(1.05,1.05),top-48*s,16*s,s)+
  festPoster(X(.2,.2),top-(Pp?110:96)*s,s*.95,-3)+photoFrame(X(.3,.8),top-(Pp?118:104)*s,s,4)+(Pp?'':festPoster(X(.8),top-96*s,s*.95,3,'#E0F4D8')+photoFrame(X(.7),top-104*s,s,-4)+hookShelf(X(.08),top-80*s,s*.9))}
 return d};
