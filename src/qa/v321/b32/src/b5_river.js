/* ---- b5_river：河濱自行車道（A32「兜風」），1600×500，左右無縫；far（天空、山、對岸、大橋）／mid（河面、草坡、樹、長椅、路燈）／near（車道、前面草地） ---- */
const RVP={day:{sky:['#5CB8F8','#A8DEFF','#F2FBFF'],m1:'#B0CCEE',m2:'#A4D8C4',far:'#BCD6F0',bank:['#A8E08C','#7CC878'],wa:['#A4E4FA','#5CB8EC','#3E9CDC'],gr:['#B4EA8C','#6CC468'],lane:['#F6BE96','#E89E76'],tr:['#6CC46A','#84D272','#5AB868'],cl:'#FFFFFF',lit:0,sun:1},
 rain:{sky:['#8CA6CE','#B8CCE4','#E2EAF4'],m1:'#A2B4D0',m2:'#94B8B4',far:'#AEBED6',bank:['#94C890','#6CA880'],wa:['#C0D4EA','#8CA8D0','#6C8CC0'],gr:['#A4D498','#64AC78'],lane:['#E0B09C','#C08E80'],tr:['#5FB070','#72BC7A','#4F9E68'],cl:'#D4DEEC',lit:1,rain:1},
 dusk:{sky:['#EE7C9C','#FFB08C','#FFE8B8'],m1:'#C49AC4',m2:'#B8A6A0',far:'#D8A2C0',bank:['#C4C47C','#94AC68'],wa:['#FFD8A8','#F2A09C','#B87CA8'],gr:['#CCD47C','#8CB05C'],lane:['#F4B48E','#D88E70'],tr:['#8DB45A','#A8BE62','#76A658'],cl:'#FFE2D0',lit:1,sun:2}};
const RW=1600;
// 左右接得起來：靠邊的東西在另一邊再畫一次
const wr33=(x,h,f)=>f(x)+(x<h?f(x+RW):'')+(x>RW-h?f(x-RW):'');
const wave33=(base,A,bot,c,x='')=>{let d='';for(let i=0;i<=80;i++){const t=i/80*Math.PI*2;let y=base;A.forEach(([a,k,p])=>y+=a*Math.sin(k*t+p));d+=(i?'L':'M')+n(i*20)+' '+n(y)}return P(d+`V${bot}H0Z`,c,x)};
const WY=[[4,2,.4],[2.4,5,1.2]];   // 草坡上緣
const slopeY=x=>{let y=352;const t=x/RW*Math.PI*2;WY.forEach(([a,k,p])=>y+=a*Math.sin(k*t+p));return y};
const riverBG=(layer,kind)=>{const K=RVP[kind]||RVP.day,k=RVP[kind]?kind:'day';const R0=o=>o;void R0;
 if(layer==='far')return scene33(()=>{let d=R(0,0,RW,500,LG('rs'+k,[[0,K.sky[0]],[.3,K.sky[1]],[.52,K.sky[2]],[1,K.wa[1]]]));
  if(K.sun===1)d+=glow33(1230,92,120,'#FFF3B0',.8)+C(1230,92,34,vol('#FFDA5C'));if(K.sun===2)d+=glow33(860,196,190,'#FFF0B8',.9)+C(860,200,46,LG('su'+k,[[0,'#FFF6C8'],[1,'#FFC46C']]));
  d+=wave33(196,[[30,2,.6],[16,5,2.1],[9,9,.7]],300,LG('m1'+k,[[0,K.m1],[1,lt(K.m1,.3)]]))+wave33(222,[[14,3,1.4],[8,7,.3]],300,LG('m2'+k,[[0,lt(K.m2,.15)],[1,K.m2]]));
  [[120,70,1],[420,46,.72],[720,86,.9],[1010,52,.7],[1420,64,.86],[1560,112,.6]].forEach(([x,y,s])=>d+=wr33(x,100,q=>cloud(q,y,s,K.cl,.95)));
  d+=farTown(30,560,246,.8,91,K.far,K.lit)+farTown(1010,1570,246,.8,97,K.far,K.lit);
  // 對岸的樹和小房子
  d+=wave33(250,[[3,4,.2]],300,LG('bk'+k,[[0,K.bank[0]],[1,K.bank[1]]]));
  for(let i=0;i<20;i++){const x=20+i*80+(i*37%30),s=.42+(i*7%5)*.04;d+=wr33(x,40,q=>i%4===3?pineV(q,258,s*1.1,dk(K.tr[i%3],.06)):treeV(q,258,s,K.tr[i%3]))}
  [[236,0],[340,3],[1130,2],[1290,1],[1460,4]].forEach(([x,h],i)=>{const q=HC33[h];d+=houseD(x,258,.5,{c:q[0],r:q[1],door:q[2],lit:K.lit,gable:i%2})});
  d+=R(0,256,RW,7,LG('dk'+k,[[0,'#F6EEDC'],[1,'#D8CCB8']]))+R(0,262,RW,240,LG('w0'+k,[[0,K.wa[0]],[.35,K.wa[1]],[1,K.wa[2]]]));
  // 大橋：兩個拱、橋墩、吊索、小車
  const bx=600,bw=380,by=236,a1='#FFFFFF',a2=k==='rain'?'#B4BEDA':k==='dusk'?'#F4C0C8':'#C6D4EE';
  [0,1].forEach(j=>{const x=bx+j*bw/2,w=bw/2;let c='';for(let i=1;i<9;i++){const t=i/9,yy=by-4*66*t*(1-t);c+=`M${n(x+w*t)} ${n(yy)}V${by}`}d+=SL(c,a1,1.6,' opacity=".85"')+SL(`M${x} ${by}Q${x+w/2} ${by-132} ${x+w} ${by}`,dk(a2,.12),8)+SL(`M${x} ${by}Q${x+w/2} ${by-132} ${x+w} ${by}`,a1,4.4)});
  d+=[0,1,2].map(j=>{const x=bx+j*bw/2;return R(x-7,by,14,44,LG('pr'+k,[[0,a1],[1,a2]],1,0),2)+E(x,by+45,13,3,'#FFFFFF',' opacity=".55"')}).join('')+R(bx-60,by-4,bw+120,10,LG('dc'+k,[[0,a1],[1,a2]]),4)+SL(`M${bx-56} ${by-9}H${bx+bw+56}`,a2,1.6)+[[bx+70,'#FF8F9C'],[bx+240,'#FFD75A'],[bx+330,'#7CC4FF']].map(([x,c])=>P(`M${x-11} ${by-4}V${by-9}Q${x-9} ${by-10} ${x-6} ${by-10}L${x-3} ${by-15}H${x+4}L${x+7} ${by-10}Q${x+11} ${by-10} ${x+11} ${by-4}Z`,c)+R(x-2,by-13.6,5,3.4,'#EAF8FF',1)).join('');
  return d});
 if(layer==='mid')return scene33(()=>{let d='';
  // 河面：一條一條亮亮的水光，天上的顏色映在水裡
  const r=rng(k.length*31+7);let a='',b='';for(let i=0;i<64;i++){const y=272+Math.pow(r(),.8)*66,x=r()*RW,w=16+(y-262)*.7*(.6+r());const s=`M${n(x)} ${n(y)}q${n(w/2)} ${n(-2.4)} ${n(w)} 0`;const s2=x+w>RW?`M${n(x-RW)} ${n(y)}q${n(w/2)} ${n(-2.4)} ${n(w)} 0`:'';if(i%3)a+=s+s2;else b+=s+s2}
  d+=SL(a,'#FFFFFF',1.8,' opacity=".5"')+SL(b,lt(K.wa[0],.3),3,' opacity=".6"');
  if(K.sun===2)d+=Array.from({length:7},(_,i)=>E(860+(i%2?8:-6),272+i*10,40-i*3,2.6,'#FFF3C8',' opacity=".75"')).join('');
  d+=sailV(698,306,.86,'#FF9AB8')+sailV(1180,292,.7,'#FFE27A')+duckV(520,322,.9,'#FFFFFF',1)+duckV(556,330,.6,'#FFE27A',2)+duckV(1390,326,.86,'#FFFFFF',3)+duckV(1124,322,.7,'#FFE27A',4);
  if(K.rain)d+=[[90,300],[410,322],[700,296],[840,330],[1060,304],[1290,312],[1520,328]].map(([x,y],i)=>`<g class="i33rip" style="animation-delay:-${(i*.4).toFixed(1)}s"><ellipse cx="${x}" cy="${y}" rx="13" ry="3.6" fill="none" stroke="#FFFFFF" stroke-width="1.8" opacity=".85"/></g>`).join('');
  // 岸邊的石頭、蘆葦、草坡
  d+=wave33(350,WY.map(([q,w,p])=>[q,w,p]),420,LG('gs'+k,[[0,K.gr[0]],[1,K.gr[1]]]));
  let e='';for(let i=0;i<=80;i++){const x=i*20;e+=(i?'L':'M')+x+' '+n(slopeY(x)-2)}d+=SL(e,lt(K.gr[0],.45),4,' opacity=".9"');
  for(let i=0;i<22;i++){const x=30+i*73+(i*29%22),y=slopeY(x)+3;d+=wr33(x,20,q=>E(q,y,8+i%3*2,4.6,vol(i%2?'#D8D2DE':'#C6C0D0')))}
  [150,480,900,1260,1575].forEach((x,i)=>d+=wr33(x,40,q=>reedsS(q,slopeY(x)+4,.62+i%2*.1)));
  d+=meadow(0,RW,364,392,1.1,51,26,{c1:dk(K.gr[1],.06),c2:lt(K.gr[0],.35)});
  // 樹、長椅、路燈、小東西
  const T1=[[60,384,1.5,0],[210,376,1.1,1],[410,386,1.6,2],[640,378,1.24,0],[840,386,1.56,1],[1066,378,1.16,2],[1236,386,1.6,0],[1490,380,1.3,1]];
  const I=[];T1.forEach(([x,y,s,c],i)=>I.push([y,()=>wr33(x,80,q=>treeV(q,y,s,K.tr[c],{fr:i%3===1&&k==='day'?'#FF8A7A':0}))]));
  [[300,388],[730,388],[1150,388],[1570,388]].forEach(([x,y])=>I.push([y,()=>wr33(x,60,q=>lampV(q,y,1.16,K.lit))]));
  [[530,389,1],[1370,389,1]].forEach(([x,y,s])=>I.push([y+1,()=>benchV(x,y,s*1.06)]));
  [[136,390,.72,0],[336,391,.6,1],[590,391,.7,2],[930,391,.74,0],[1106,391,.6,1],[1306,391,.7,2]].forEach(([x,y,s,c])=>I.push([y,()=>bushV(x,y,s,K.tr[c])]));
  I.push([387,()=>gazeboV(980,388,1.0)]);I.sort((a,b)=>a[0]-b[0]).forEach(z=>d+=z[1]());return d});
 return scene33(()=>{let d='';const cl=['#FF8FB8','#FFD24D','#FFFFFF','#C49CFF'];
  // 車道：y 392～462，中線 428
  d+=R(0,388,RW,78,LG('sh'+k,[[0,'#FFFFFF'],[1,dk(K.lane[1],.12)]]))+R(0,392,RW,70,LG('la'+k,[[0,K.lane[0]],[1,K.lane[1]]]))+R(0,394,RW,2.4,'#FFFFFF',0,' opacity=".7"')+R(0,458,RW,2.4,'#FFFFFF',0,' opacity=".7"');
  const r=rng(77);let sp='';for(let i=0;i<150;i++){const x=6+r()*(RW-12),y=398+r()*58;sp+=`M${n(x)} ${n(y)}h2`}d+=SL(sp,dk(K.lane[1],.1),1.8,' opacity=".4"');
  for(let i=0;i<20;i++)d+=R(i*80+18,426,44,4.4,'#FFFFFF',2,' opacity=".95"');
  // 地上的腳踏車圖案
  [440,1240].forEach(x=>d+=`<g transform="translate(${x} 410) scale(1 .62)" stroke="#FFFFFF" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"><circle cx="-16" cy="4" r="10"/><circle cx="16" cy="4" r="10"/><path d="M-16 4L-6 -12H9L16 4M-6 -12L1 4H-16M9 -12L1 4M-10 -12H-3M9 -12L7 -18H13"/></g>`);
  if(K.rain)d+=[[180,440,1],[700,410,.8],[1010,446,1],[1480,412,.8]].map(([x,y,s],i)=>puddle(x,y,s,i*.5)).join('');
  // 前面草地
  d+=R(0,463,RW,37,LG('fg'+k,[[0,K.gr[0]],[1,dk(K.gr[1],.06)]]));let e='';for(let x=0;x<RW;x+=16)e+=`M${x} 466l4 ${-8-(x*7%5)}l4 ${8+(x*7%5)-1}M${x+7} 466l3 -6l4 6`;d+=SL(e,dk(K.gr[1],.05),2.2);
  d+=meadow(0,RW,474,497,1.5,33,30,{c1:dk(K.gr[1],.12),c2:lt(K.gr[0],.3)});
  for(let i=0;i<34;i++){const x=24+i*47+(i*31%19),y=480+(i*13%17);d+=wr33(x,12,q=>flw(q,y,1.5+(i%3)*.16,cl[i%4]))}
  [[90,1],[620,0],[1120,2],[1400,1]].forEach(([x,c])=>d+=bushV(x,500,.86,K.tr[c]));return d})};
