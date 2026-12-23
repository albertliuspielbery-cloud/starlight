/* ---- b4_bike：腳踏車小路的公園地圖（河濱公園）。車道、馬路、斑馬線、虛線是遊戲原本畫的（安全教學，位置和樣子不動），這裡只換草地、河、每一塊草地上的東西和邊邊 ----
 *   bikeGround：畫在「橫的」座標（直放時遊戲整組轉），取代原本的草地＋河；bikeDeco：直立的東西，座標已經換算好 */
const BKP={sun:{gr:['#BDEB98','#8FD47C'],st:'#D2F4B0',wa:['#8EDCFA','#4FA8E8'],bank:'#F2E2C0',tr:['#6CC46A','#84D272','#5AB868'],lit:0,ed:'#6FB862'},rain:{gr:['#A6D49C','#74B482'],st:'#B8DEB0',wa:['#A8C4E4','#6C92C8'],bank:'#D6D0D0',tr:['#5FB070','#72BC7A','#4F9E68'],lit:1,ed:'#5E9E72'},dusk:{gr:['#D2DA8C','#9CB868'],st:'#E2E2A0',wa:['#FFC4A0','#D08AA8'],bank:'#F4D6B0',tr:['#8DB45A','#A8BE62','#76A658'],lit:1,ed:'#8CA456'}};
const bikeGround=(VW,o)=>{const K=BKP[o.kind]||BKP.sun,k0=o.kind||'sun';let d=R(-610,-400,VW+1220,392,K.gr[0])+R(-610,506,VW+1220,400,K.wa[1])+R(-610,-10,VW+1220,520,LG('bg'+k0,[[0,K.gr[0]],[1,K.gr[1]]]));
 // 割過的草（一條深一條淺）、光斑
 let p='';for(let x=-60-52*11;x<VW+600;x+=52)p+=`M${x} -10h26l-40 480h-26z`;d+=P(p,K.st,' opacity=".34"');
 const r=rng(o.seed||5);d+=Array.from({length:9},()=>E(r()*VW,r()*430,50+r()*60,16+r()*18,'#FFFFFF',' opacity=".12"')).join('');
 // 河：步道、河岸、河水、波光
 const wv=(y,a)=>{let q=`M-610 ${y}`;for(let x=-610;x<VW+600;x+=100)q+=` q25 ${-a} 50 0 t50 0`;return q};
 d+=P(wv(441,5)+` V510 H-610Z`,K.bank)+P(wv(447,5)+` V510 H-610Z`,dk(K.bank,.14))+P(wv(451,5)+` V510 H-610Z`,LG('bw'+k0,[[0,K.wa[0]],[1,K.wa[1]]]))+SL(wv(453.4,5),'#FFFFFF',2.4,' opacity=".75"');
 for(let i=0;i<Math.round(VW/70);i++){const x=20+i*70+r()*30,y=466+r()*26;d+=`<g class="rd4tw" style="animation-delay:-${n(r()*4)}s;animation-duration:4s">${SL(`M${n(x)} ${n(y)} q8 -4 16 0 q8 4 16 0`,'#FFFFFF',2.4,' opacity=".7"')}</g>`}
 return d};
// 馬路過河的橋：欄杆（畫在馬路上面、車道下面）
const bikeBridge=(x0,x1)=>[[x0-8],[x1+1]].map(([x])=>R(x,440,7,70,LG('bb',[[0,'#FFFFFF'],[1,'#C8C0DC']],1,0),2)+[440,462,484].map(y=>R(x-1.6,y,10.2,9,'#B8AED0',2.4)+R(x-.6,y+.6,8,3,'#FFFFFF',1.4,' opacity=".7"')).join('')).join('');
const duckV=(x,y,s,c='#FFFFFF',dl=0)=>`<g class="a31xswim" style="animation-delay:-${dl}s;animation-duration:9s">${T(x,y,s,E(0,2,15,2.6,'#FFFFFF',' opacity=".5"')+P('M-13 -2 Q-15 -10 -9 -7 Q-2 -11 6 -7 Q12 -5 11 0 Q6 4 -3 3 Q-11 3 -13 -2Z',vol(c))+C(9,-12,5.2,vol(c))+P('M13 -13 l6 2 l-6 2z','#FFA03A')+C(10.6,-13.2,1,'#2A1E36')+cheek(8,-10,1.4,.6)+P('M-7 -4 Q-1 -8 3 -3 Q-2 0 -7 -4Z',dk(c,.08)))}</g>`;
const picnicV=(x,y,s)=>T(x,y,s,P('M-36 2 L-22 -20 H24 L38 2Z','#FF8FA8')+P('M-29 -9 H31 L38 2 H-36Z M-8 -20 L-16 2 H4 L6 -20Z','#FFFFFF',' opacity=".45"')+E(-10,-9,7,2.6,'#FFFFFF')+C(-12,-11,2.2,'#FF6A5A')+C(-8,-11,2.2,'#FFCB4D')+R(8,-22,17,12,LG('pk',[[0,'#E8B878'],[1,'#B8804A']]),3)+SL('M10 -22 Q16.5 -33 23 -22','#B8804A',2)+P('M9 -22 q8 -5 15 0z','#FFFFFF')+C(0,-4,2.8,'#FFA040'));
const gazeboV=(x,y,s)=>T(x,y,s,E(0,2,38,6,'#3A2A5A',' opacity=".16"')+P('M-34 0 L-28 -8 H28 L34 0Z','#F2E6D4')+[-25,-9,9,25].map(a=>R(a-2,-42,4,36,LG('gz',[[0,'#FFFFFF'],[1,'#D8CCE4']],1,0),1.4)).join('')+R(-27,-20,16,3,'#FFFFFF',1)+R(11,-20,16,3,'#FFFFFF',1)+P('M-38 -40 Q0 -84 38 -40 Q0 -47 -38 -40Z',LG('gr',[[0,'#FFA6B8'],[1,'#E8688E']]))+SL('M0 -70 Q-20 -56 -22 -42 M0 -70 Q20 -56 22 -42 M0 -70 V-44','#FFFFFF',1.6,' opacity=".5"')+C(0,-72,3.4,'#FFD84D'));
const fountV=(x,y,s)=>T(x,y,s,E(0,2,36,7,'#3A2A5A',' opacity=".14"')+P('M-34 -10 H34 Q32 4 0 5 Q-32 4 -34 -10Z',LG('ft',[[0,'#F4F0FA'],[1,'#C4BCD8']]))+E(0,-10,34,8,'#FFFFFF')+E(0,-10,30,6.4,LG('fw',[[0,'#A8E4FA'],[1,'#5CB4E8']]))+R(-3.4,-34,6.8,24,LG('ft2',[[0,'#FFFFFF'],[1,'#CFC6E0']],1,0),2)+E(0,-34,14,4,'#FFFFFF')+E(0,-34.6,11.6,2.8,'#8ED4F6')+`<g class="rd4tw" style="animation-duration:1.8s">${SL('M0 -38 Q-9 -56 -15 -36 M0 -38 Q9 -56 15 -36 M0 -38 V-54 M-12 -33 Q-20 -28 -22 -13 M12 -33 Q20 -28 22 -13','#DDF6FF',2.6,' opacity=".95"')}</g>`);
const pondV=(x,y,s)=>T(x,y,s,E(0,-6,44,17,'#F2E2C0')+E(0,-6,39,14,LG('pd',[[0,'#A8E6FA'],[1,'#58B4E8']]))+P('M-32 -12 Q0 -24 32 -12 Q0 -17 -32 -12Z','#FFFFFF',' opacity=".5"'))+duckV(x-10*s,y-6*s,s*.82,'#FFFFFF',1)+duckV(x+17*s,y-1*s,s*.5,'#FFE27A',2)+T(x,y,s,E(27,-2,7,2.6,'#6CC46A')+C(27,-4,2.4,'#FF9FC8')+E(-29,-13,6,2.2,'#6CC46A'));
const flowerBedV=(x,y,s)=>T(x,y,s,E(0,1,42,7,'#3A2A5A',' opacity=".12"')+E(0,-5,40,11,'#C8925E')+E(0,-6,37,9,'#7A5638')+[['#FF8FB8',-26,-6],['#FFD24D',-15,-11],['#FF8FB8',-5,-5],['#C49CFF',6,-11],['#FFFFFF',16,-5],['#FF9A7A',26,-9],['#C49CFF',-17,-2],['#FFD24D',4,-1],['#FF8FB8',22,-1]].map(([c,a,b])=>flw(a,b,1.25,c,9)).join(''));
const swingV=(x,y,s)=>T(x,y,s,E(0,1,38,4.4,'#3A2A5A',' opacity=".14"')+SL('M-34 0 L-27 -54 L-20 0 M20 0 L27 -54 L34 0','#6C8CE0',3.6)+R(-30,-57,60,5,'#4F6CC4',2.4)+`<g class="a31xhang" style="transform-box:view-box;transform-origin:-9px -53px;animation-duration:3s">${SL('M-15 -53 V-17 M-3 -53 V-17','#C8C0DC',1.5)+R(-18,-18,18,4.4,'#FF8A80',2)}</g><g class="a31xhang" style="transform-box:view-box;transform-origin:11px -53px;animation-duration:3.4s;animation-delay:-1.4s">${SL('M5 -53 V-19 M17 -53 V-19','#C8C0DC',1.5)+R(2,-20,18,4.4,'#FFD24D',2)}</g>`);
const slideV=(x,y,s)=>T(x,y,s*.62,slide(-10,0,1));
// blocks：每一塊草地 {x,y,w,h}（畫面座標，中心點）；edge：畫布 {W,H,port}
const bikeDeco=(o)=>{const K=BKP[o.kind]||BKP.sun,r=rng(o.seed||9);let d='';const it=[];
 const L=['tree','flower','pond','picnic','tree2','gaze','bench','fount','swing','slide','tree','flower'];let q=o.first||0;
 o.blocks.forEach((b,i)=>{const s=Math.max(.5,Math.min(1.35,b.w/118,b.h/72)),k=L[(q+i)%L.length],y=b.y+b.h*.36,x=b.x,t=s*.86;const put=(yy,f)=>it.push([yy,f]);const cx=b.w/2-14*s;
  if(k==='tree'){put(y,()=>treeV(x-24*s,y-4*s,t*.86,K.tr[i%3],{fr:i%2?'#FF8A7A':0}));put(y+2,()=>treeV(x+20*s,y,t*.7,K.tr[(i+1)%3])+bushV(x+cx*.72,y+3*s,t*.4,K.tr[(i+2)%3]))}
  else if(k==='tree2'){put(y,()=>treeV(x+18*s,y-3*s,t*.9,K.tr[(i+1)%3])+benchV(x-20*s,y+2*s,t*.62)+flw(x-cx*.85,y+4*s,t*1.1,'#FF8FB8')+flw(x-cx*.7,y+6*s,t*.9,'#FFD24D'))}
  else if(k==='flower')put(y,()=>flowerBedV(x,y+1*s,t*1.12));
  else if(k==='pond')put(y,()=>pondV(x,y,t*1.05)+reedsS(x+36*s,y-6*s,t*.4));
  else if(k==='picnic')put(y,()=>treeV(x+30*s,y-8*s,t*.74,K.tr[i%3])+picnicV(x-10*s,y+3*s,t*.98));
  else if(k==='gaze')put(y,()=>gazeboV(x,y+2*s,t*.86)+bushV(x-cx*.82,y+4*s,t*.42,K.tr[i%3])+bushV(x+cx*.82,y+4*s,t*.42,K.tr[(i+1)%3]));
  else if(k==='bench')put(y,()=>lampV(x-cx*.7,y,t*.62,K.lit)+benchV(x+4*s,y+1*s,t*.86)+bushV(x+cx*.78,y+3*s,t*.42,K.tr[i%3]));
  else if(k==='fount')put(y,()=>fountV(x,y+2*s,t*1.02)+flw(x-cx*.85,y+4*s,t*1.1,'#FFFFFF')+flw(x+cx*.85,y+4*s,t*1.1,'#FF8FB8'));
  else if(k==='swing')put(y,()=>swingV(x,y+3*s,t));
  else put(y,()=>slideV(x,y+3*s,t))});
 // 邊邊：上面一排樹、左右兩邊的樹叢和花（不碰到車道）
 (o.rim||[]).forEach(([x,y,s,k],i)=>it.push([y,()=>k==='b'?bushV(x,y,s,K.tr[i%3]):k==='f'?flw(x,y,s,['#FF8FB8','#FFD24D','#FFFFFF','#C49CFF'][i%4]):k==='l'?lampV(x,y,s,K.lit):treeV(x,y,s,K.tr[i%3])]));
 (o.water||[]).forEach(([x,y,s,k],i)=>it.push([y,()=>k==='boat'?sailV(x,y,s,['#FF9AB8','#FFE27A'][i%2]):k==='lily'?lilyV(x,y,s,1):duckV(x,y,s,i%2?'#FFE27A':'#FFFFFF',i)]));
 it.sort((a,b)=>a[0]-b[0]).forEach(z=>d+=z[1]());return d};
const reedsS=(x,y,s)=>reedV(x,y,s);
const sailV=(x,y,s,c)=>`<g class="a31xswim" style="animation-duration:12s">${T(x,y,s,E(0,6,24,3,'#FFFFFF',' opacity=".5"')+P('M-20 -2 H20 Q16 8 0 8 Q-16 8 -20 -2Z',LG('sb1',[[0,'#D89A5E'],[1,'#A06A3C']]))+R(-1,-34,2,32,'#8A5E3E')+P('M2 -33 Q18 -20 17 -5 H2Z',c)+P('M-2 -28 Q-13 -16 -13 -5 H-2Z','#FFFFFF')+P('M0 -36 l9 3 l-9 3z','#FF6F96'))}</g>`;
