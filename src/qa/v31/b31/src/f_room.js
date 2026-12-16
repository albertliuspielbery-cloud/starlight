/* ---- f_room：房間佈置（62 小木鼓樂器角 drum31、65 小舞台背景 stage31）、徽章展示板 S61.tr31Board ---- */
const ROOM61={
 // 小木鼓樂器角（地上；100×100）：小木鼓、小木琴、沙鈴籃、譜架、圓地墊
 drum31:()=>{const g=uid('dr');return E(50,90,46,8,'#FFD8E8')+E(50,90,40,5.4,'none',' stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="4 4"')+
  T(26,84,.62,musicStand(0,0,1,'#B8A4F4'))+T(70,88,.7,xylo(0,0,1))+
  `<defs>${lg(g,[[0,'#E8B87A'],[1,'#C8925A']],1,0)}</defs>`+T(44,92,1,shd(0,0,18,3)+R(-16,-30,32,28,`url(#${g})`,4)+[-10,-3,4,11].map(a=>SL(`M${a} -28 V-4`,'#A87444',1.2,' opacity=".6"')).join('')+E(0,-30,16,5,'#FFF6E0')+E(0,-30,12,3.4,'#F2E2C4')+R(-16,-10,32,3,'#E8504A',1)+R(-16,-24,32,3,'#E8504A',1)+SL('M10 -36 L22 -50','#C8925A',2)+C(22,-50,2.6,'#FF8A80'))+
  T(84,72,1,R(-9,-8,18,10,'#E8C090',3)+maraca(-3,-6,-6,-16,'#FFCB4D')+maraca(3,-6,6,-16,'#FF8A80'))},
 // 小舞台背景（掛在牆上；100×100）：小布幕、星星背板、彩旗
 stage31:()=>{const g=uid('sg');return `<defs>${lg(g,[[0,'#E8607A'],[1,'#B83A58']],1,0)}</defs>`+R(6,10,88,80,'#FFF0F6',4)+P('M14 80 A36 32 0 0 1 86 80','none',' stroke="#FFCB4D" stroke-width="5"')+P('M22 80 A28 25 0 0 1 78 80','none',' stroke="#8ED27A" stroke-width="5"')+P('M30 80 A20 18 0 0 1 70 80','none',' stroke="#7EC6F0" stroke-width="5"')+P(star5(50,46,10),'#FFCB4D')+
  P(`M6 10 H28 Q18 46 24 90 H6Z`,`url(#${g})`)+P(`M94 10 H72 Q82 46 76 90 H94Z`,`url(#${g})`)+(()=>{let v='M6 10';for(let x=6;x<94;x+=11)v+=' q5.5 7 11 0';return P(v+' V2 H6Z','#D84A68')})()+R(4,2,92,4,'#FFCB4D',2)+R(2,88,96,8,'#C8925A',2)+
  [16,32,48,64,80].map((x,i)=>P(`M${x-5} 6 L${x+5} 6 L${x} 14Z`,['#FFCB4D','#7EC6F0','#FF9AB8','#8ED27A','#B8A4F4'][i])).join('')}};
const ROOM61_NAME={drum31:'小木鼓樂器角',stage31:'小舞台背景',tr31board:'徽章展示板'};
const ROOMPOS61={drum31:[612,258,112],stage31:[392,16,112],tr31board:[214,118,100]};
S61X.ROOM=ROOM61;S61X.ROOM_NAME=ROOM61_NAME;S61X.ROOMPOS=ROOMPOS61;
S61X.roomPlace=(id,x,y,w)=>{const f=ROOM61[id];if(!f)return '';const p=ROOMPOS61[id]||[0,0,100];x=x!=null?x:p[0];y=y!=null?y:p[1];w=w!=null?w:p[2];
 return `<svg class="s61rm s11rm s11rm-${id}" data-id="${id}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w)}" viewBox="0 0 100 100" overflow="visible">${f()}</svg>`};
S61X.roomThumb=id=>{const f=ROOM61[id];return f?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#FFF4E8"/>${f()}</svg>`:''};
// 徽章展示板（房間座標 svg；lv 1～6，badges＝章號陣列；徽章圖用 TR31.badge(c)）
S61X.tr31Board=(lv,list)=>{lv=Math.max(1,Math.min(6,lv|0));list=Array.isArray(list)?list:[];const p=ROOMPOS61.tr31board;const g=uid('tb');
 const FR=['#C8925A','#B8B8C8','#F2C040','#8ED27A','#7EC6F0','#B48CF0'];const fc=FR[lv-1];const cap=Math.min(list.length,lv*10);const L=list.slice(-Math.min(30,cap));
 const cols=10,rows=Math.max(1,Math.ceil(L.length/cols));const cw=12,chh=15;const W=140,H=36+rows*chh+12;
 let b='';const TR=G.TR31;L.forEach((c,k)=>{let s='';try{s=TR&&TR.badge?TR.badge(c):''}catch(e){}const x=10+(k%cols)*cw,y=30+Math.floor(k/cols)*chh;
  s=String(s||'');const m=s.match(/^\s*<svg[^>]*viewBox="([^"]+)"/);b+=s&&m?`<svg x="${x}" y="${y}" width="${cw-1}" height="${chh-1}" viewBox="${m[1]}">${s.replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`:P(star5(x+5.5,y+7,5),'#FFCB4D')});
 const stars=Array.from({length:lv},(_,k)=>P(star5(W/2-(lv-1)*6+k*12,15,4.6),'#FFE27A')).join('');
 return `<svg class="tr31rm s61board" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${n(p[2]*H/W)}" viewBox="0 0 ${W} ${H}" overflow="visible"><defs>${lg(g,[[0,'#FFF2DC'],[1,'#F2D8B0']])}</defs>`+
  R(2,4,W-4,H-4,dk(fc,.15),8)+R(0,0,W-4,H-6,fc,8)+R(5,24,W-14,H-36,`url(#${g})`,5)+R(W/2-34,4,64,18,'#FFFFFF',9)+stars+b+
  SL(`M14 ${H-12} H${W-18}`,'#FFFFFF',2,' opacity=".6"')+C(10,6,3,'#FF8A80')+C(W-14,6,3,'#FF8A80')+`</svg>`};
