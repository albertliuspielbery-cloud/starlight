/* ---- b1_town：小鎮街道（小小郵差、選單背景、腳踏車戴安全帽的背景）。800×400；iPad 的郵差場景只看得到下面 y 178～400，手機看得到整張中間 ---- */
const PAL33={
 day:{sky:['#5FB8F8','#A9DDFF','#EAF8FF'],far:'#B4D4F0',hill:['#A9DBC0','#8FD08A'],gr:['#A6E27C','#62BE60'],pv:['#FBEEDA','#E8CFAA'],cb:'#E2C7A0',lit:0,tr:['#6CC662','#84D272','#5AB868']},
 dusk:{sky:['#F2809A','#FFB48A','#FFE6B4'],far:'#D8A2C0',hill:['#C9A8A0','#A8B878'],gr:['#B6CC70','#669E58'],pv:['#FBE0C4','#DDB48E'],cb:'#D2A680',lit:1,tr:['#8DB45A','#A8BE62','#76A658']},
 rain:{sky:['#8CA6CE','#B6CAE4','#DEE8F2'],far:'#A8BAD4',hill:['#A0BEBC','#86B892'],gr:['#90CC8A','#4F9E6A'],pv:['#DCD8E2','#B8B4C6'],cb:'#A8A6BC',lit:1,tr:['#5FB070','#72BC7A','#4F9E68']},
 snow:{sky:['#8FBCEE','#C6E0F8','#F4F9FF'],far:'#BACFEA',hill:['#D3E2F2','#E6EFF9'],gr:['#FFFFFF','#DCE9F7'],pv:['#F2F6FC','#D2DEEE'],cb:'#C2D0E4',lit:1,snow:1,tr:['#6DB59A','#7EC0A4','#5EA890']},
 night:{sky:['#23246E','#4C46A4','#9A82D2'],far:'#5A56A8',hill:['#4A5A98','#3E7484'],gr:['#5A9E7A','#2F6A5A'],pv:['#CFC2E6','#9A8EC4'],cb:'#8478B2',lit:1,night:1,tr:['#4A9276','#58A082','#3E8470']}};
const HC33=[['#FFDCC4','#F0806E','#4F9FE8'],['#D6ECFF','#5F8FE0','#FF8FA8'],['#FFF0BC','#F2A23C','#5DB46A'],['#E6DAFF','#9A78E0','#F2B030'],['#FFD6E2','#E8688E','#4FB8A8'],['#D8F4DC','#4FAA78','#F0806E']];
const paveV=(x1,x2,y1,y2,P0,seed,s=1)=>{const r=rng(seed),vx=(x1+x2)/2,vy=y1-(y2-y1)*2.4,X=(u,y)=>vx+u*(y-vy)/(y2-vy);let a='',b='',c='';const U=(x2-x1)*.95;   // 石板有透視：往遠方收
 for(let y=y1+2.5,k=0;y<y2-2;k++){const h=(5.4+k*2.4)*s,yb=Math.min(y+h-1.6,y2);for(let u=-U-(k%2)*18*s;u<U;){const w=(34+r()*16)*s,g=1.6;const q=`M${n(X(u+g,y)+1.4)} ${n(y)}H${n(X(u+w-g,y)-1.4)}Q${n(X(u+w-g,y))} ${n(y)} ${n(X(u+w-g,y)+.3)} ${n(y+1.4)}L${n(X(u+w-g,yb))} ${n(yb)}H${n(X(u+g,yb))}Z`,z=r();if(z<.4)a+=q;else if(z<.72)b+=q;else c+=q;u+=w}y+=h}
 return P(a,'#FFFFFF',' opacity=".36"')+P(b,P0.cb,' opacity=".3"')+P(c,'#FFFFFF',' opacity=".16"')};
const puddle=(x,y,s,dl=0)=>T(x,y,s,E(0,0,26,5.4,'#FFFFFF',' opacity=".5"')+E(0,.6,24,4.4,LG('pud',[[0,'#D4E6FA'],[1,'#8FB4E0']]))+`<g class="i33rip" style="animation-delay:-${dl}s">${E(-5,0,7,1.7,'none',' stroke="#FFFFFF" stroke-width="1"')+E(9,1,5,1.2,'none',' stroke="#FFFFFF" stroke-width=".9"')}</g>`);
const palmV=(x,y,s)=>T(x,y,s,E(0,1,16,3,'#3A2A5A',' opacity=".14"')+SL('M0 0 Q5 -26 -3 -56','#B98A5C',5)+SL('M-1.4 -6 h4 M.6 -16 h4 M1 -27 h4 M0 -38 h4','#9A6E44',1.2)+`<g class="rd4sw" style="animation-duration:7s">`+[[-150,1],[-180,.9],[-35,1],[0,.9],[-95,.8],[-120,.86],[-62,.86]].map(([a,k],i)=>`<g transform="translate(-3 -57) rotate(${a}) scale(${k})">${P('M0 0 Q18 -11 36 3 Q20 -1 0 3Z',i%2?'#5DB866':'#74CC74')}</g>`).join('')+C(-5,-53,2.8,'#A8744A')+C(1,-52,2.8,'#B98458')+'</g>');
const cabinV=(x,y,s,L)=>houseD(x,y,s,Object.assign({w:74,h:48,c:'#D8A06A',r:'#5FA87C',k:1,gable:1,rh:34,door:'#8A5E3E',cu:'#FFE8B8'},L));
const townBG=(kind='day',o={})=>scene33(()=>{const L=PAL33[kind]||PAL33.day,hood=o.hood||(L.snow?'snow':'town'),W=800,H=400,li=L.lit,sn=L.snow;const HB=(k,e={})=>{const q=HC33[k%6];return Object.assign({c:q[0],r:q[1],door:q[2],lit:li,snow:sn,fl:sn?['#FFFFFF']:undefined},e)};
 let d=R(-400,-10,1600,420,LG('sky'+kind,[[0,L.sky[0]],[.55,L.sky[1]],[.78,L.sky[2]]]));
 // 天上
 if(kind==='day')d+=glow33(662,74,120,'#FFF6C8',.9)+`<g class="a31xspin" style="animation-duration:60s;transform-box:fill-box;transform-origin:50% 50%">${Array.from({length:12},(_,i)=>P('M656 26 L662 12 L668 26Z','#FFE48A',` transform="rotate(${i*30} 662 74)"`)).join('')}</g>`+C(662,74,34,RG('sun',[[0,'#FFF8D0'],[.6,'#FFDF78'],[1,'#FFC64A']]))+raysV(662,74,420,5,'#FFFFFF',.1);
 else if(kind==='dusk')d+=glow33(560,214,170,'#FFF0B0',.95)+C(560,214,40,RG('sun2',[[0,'#FFF6CC'],[1,'#FFC76A']]))+[[120,60],[250,34],[700,52],[430,40]].map(([x,y],i)=>`<g class="rd4tw" style="animation-delay:-${i}s">${P(star5(x,y,3.4),'#FFF6D0')}</g>`).join('');
 else if(kind==='night')d+=glow33(650,72,110,'#FFF3C0',.8)+P('M662 36 a38 38 0 1 0 26 60 a30 30 0 1 1 -26 -60z','#FFF2B8')+starsTw(W,H,1,33,34,.5);
 d+=clouds(W,H,1.15,kind==='rain'?71:kind.length*13+7,kind==='rain'?8:6,.04,.36,kind==='rain'?.8:kind==='night'?.22:.96);
 if(kind==='rain')d+=[[80,46,1.5],[300,30,1.7],[560,50,1.6],[760,34,1.4]].map(([x,y,s],i)=>`<g class="rd4dr" style="animation-delay:-${i*9}s">${cloud(x,y,s,'#A3B4D2',.75)}</g>`).join('');
 // 遠山、遠方小鎮
 d+=hills(W,236,1,L.hill[0],34,o.seed||41);
 if(hood==='beach'){d+=R(-400,212,1600,70,LG('sea'+kind,[[0,kind==='dusk'?'#F2A8A8':'#6CC4F0'],[1,kind==='dusk'?'#FFD0A8':'#A8E4F8']]))+foam(W,232,.8,0)+foam(W,250,1,2)+sailFar(250,226,1.8)+sailFar(560,222,1.4,'#FFE27A')+islandFar(410,222,.86,true)}
 else d+=farTown(-60,860,238,1.05,57,L.far,li)+`<g>${T(400,241,.66,R(-13,-66,26,70,LG('tw'+kind,[[0,lt(L.far,.45)],[1,L.far]]),2)+P('M-18 -66 L0 -96 L18 -66Z',dk(L.far,.12))+C(0,-50,9,'#FFFFFF')+SL('M0 -50 V-56 M0 -50 L4 -47',dk(L.far,.4),1.6)+R(-5,-34,10,12,li?'#FFE9A0':'#FFFFFF',4,' opacity=".9"'))}</g>`;
 d+=hills(W,262,1,L.hill[1],22,43)+R(-400,262,1600,150,LG('gb'+kind,[[0,L.gr[0]],[1,L.gr[1]]]));
 // 後排：小一點、淡一點的房子和樹
 const back=[[292,268,.62,0],[508,268,.64,3],[352,264,.5,4],[452,264,.5,2]];
 if(hood==='forest')d+=[[250,.8],[285,1],[330,.86],[470,.9],[515,1.05],[555,.8],[20,1],[780,1]].map(([x,s],i)=>pineV(x,268,s*1.25,i%2?'#5EA88A':'#6CB48E',sn)).join('');
 else if(hood!=='beach')d+=back.map(([x,y,s,k])=>houseD(x,y,s,HB(k,{ch:0,box:0}))).join('');
 d+=`<g opacity=".34">${R(-400,196,1600,80,LG('hz'+kind,[[0,lt(L.sky[2],.2),0],[1,lt(L.sky[2],.2),1]]))}</g>`;
 // 中排：樹、有細節的房子
 const TR=(x,y,s,k=0)=>hood==='forest'||(sn&&k===1)?pineV(x,y,s*1.3,L.tr[k%3],sn):hood==='beach'?palmV(x,y,s*1.35):treeV(x,y,s,L.tr[k%3],{snow:sn,fr:kind==='day'&&k===2?'#FF8A7A':0});
 d+=TR(36,284,1.15,1)+TR(150,282,.95,0)+TR(262,280,.86,2)+TR(546,280,.9,1)+TR(652,282,.98,2)+TR(768,284,1.2,0);
 const HS=hood==='forest'?[cabinV(92,292,1.02,{lit:li,snow:sn}),cabinV(206,290,.92,{lit:li,snow:sn,c:'#C8905E',r:'#E08A5A'}),cabinV(598,290,.94,{lit:li,snow:sn,c:'#E0AC78',r:'#D8697A'}),cabinV(712,292,1.04,{lit:li,snow:sn,r:'#4F8FB8'})]
  :[houseD(92,292,1.06,HB(0,{k:1,w:82,h:64,dorm:1,aw:'#FFFFFF',dx:0})),houseD(206,290,.98,HB(1,{k:2,w:70,h:62,gable:1,rh:36,chx:-24})),houseD(598,290,.98,HB(2,{k:0,w:72,h:60,gable:1,rh:34,ivy:!sn})),houseD(712,292,1.08,HB(hood==='beach'?4:3,{k:1,w:82,h:64,dorm:1,aw:'#FFE27A'}))];
 d+=HS.join('');
 // 人行道、石板路、矮籬笆
 d+=P('M372 268 Q392 262 428 268 Q446 286 486 302 H314 Q354 286 372 268Z',LG('pv'+kind,[[0,L.pv[0]],[1,L.pv[1]]]));
 d+=fenceP(18,60,297,.95,'#FFFFFF',sn)+fenceP(128,170,297,.95,'#FFFFFF',sn)+fenceP(632,674,297,.95,'#FFFFFF',sn)+fenceP(752,800,297,.95,'#FFFFFF',sn);
 d+=bushV(256,298,.72,L.tr[0],undefined,sn)+bushV(548,298,.72,L.tr[1],undefined,sn);
 d+=R(-400,299,1600,58,LG('st'+kind,[[0,L.pv[0]],[1,L.pv[1]]]))+paveV(-20,820,300,357,L,91)+R(-400,297.4,1600,3.2,'#FFFFFF',0,' opacity=".85"')+R(-400,300.6,1600,2.4,dk(L.pv[1],.12),0,' opacity=".5"');
 if(li&&!L.night)d+=[156,644].map(x=>E(x,318,70,13,'#FFF0B8',' opacity=".35"')).join('');
 if(kind==='rain')d+=puddle(268,338,1.3,0)+puddle(520,322,1,1)+puddle(660,344,1.4,.5)+puddle(120,322,.9,1.6);
 d+=lampV(156,304,1.06,li,sn)+lampV(644,304,1.06,li,sn)+(li?`<g class="a31xglow33"></g>`:'')+postBox(290,308,.95)+benchV(532,309,.94,sn);
 d+=hood==='beach'?umbrella(478,312,.8,'#FF9AB8','#FFFFFF')+shell(452,352,1.6)+starfish(560,350,1.6):kind==='snow'?snowmanV(470,318,.72):kind==='rain'?T(476,312,.9,E(0,1,12,2.4,'#3A2A5A',' opacity=".16"')+P('M-9 0 L-7 -22 H7 L9 0Z','#B8A4F4')+R(-9,-24,18,4,'#9A88E0',2)+SL('M-3 -24 L-7 -46 M3 -24 L6 -44','#7A84A8',1.8)+P('M-12 -44 Q-7 -58 -3 -45Z','#FF8FB8')+P('M2 -43 Q6 -56 11 -42Z','#FFD24D')):catWall(470,310,.92);
 // 前面的草地和花（下面兩角留給鴿子和主角）
 d+=P('M-400 362 Q-200 350 0 356 Q200 348 400 354 Q600 348 800 356 Q1000 350 1200 362 V412 H-400Z',LG('fg'+kind,[[0,L.gr[0]],[1,L.gr[1]]]))+SL('M-400 362 Q-200 350 0 356 Q200 348 400 354 Q600 348 800 356 Q1000 350 1200 362','#FFFFFF',2,' opacity=".4"');
 d+=sn?Array.from({length:18},(_,i)=>E(20+i*46,372+(i*7)%22,14,2.4,'#C8DAEE',' opacity=".5"')).join('')+bushV(214,392,.95,L.tr[2],undefined,1)+bushV(590,394,.95,L.tr[0],undefined,1):meadow(0,800,360,400,1.05,17,30,{c1:dk(L.gr[1],.12),c2:lt(L.gr[0],.5)})+bushV(214,392,.95,L.tr[2])+bushV(590,394,.95,L.tr[0]);
 if(kind==='day'||kind==='dusk')d+=butterfly(330,300,.7,'#FFB8D4',1)+butterfly(500,250,.62,'#C8B8FF',3)+birds(300,110,1.1,kind==='dusk'?'#A86A8A':'#6A86B8');
 if(kind==='day')d+=sparrow(430,346,1.15,.6)+sparrow(450,350,1,.2);
 if(kind==='night'||kind==='dusk')d+=Array.from({length:9},(_,i)=>`<g class="rd4fl" style="animation-delay:-${i*.9}s">${glow33(60+i*86,300+(i*37)%80,8,'#FFF4A0',.9)}</g>`).join('');
 return d});
// 三間門牌房子（郵差的答案）：保留 .ppdoor／.ppin／.ppwin／.ppknob／.ppnum 和門的顏色、屋頂圖案、信箱位置（送信動畫飛到 75%、75%）
const HOOD33={town:{r:'#E87E6A',c:'#FFEFD8',k:0},forest:{r:'#5FAE78',c:'#F4D2A4',k:1},beach:{r:'#58A8E4',c:'#FFF6E2',k:1},snow:{r:'#A08AE0',c:'#FFF3EA',k:2,sn:1}};
const doorHouse=(old,hood)=>{const q=HOOD33[hood]||HOOD33.town;const ico=(old.match(/<g transform="translate\(50 35\) scale\(\.95\)">[\s\S]*?<\/g>(?=<rect class="ppwin")/)||[''])[0]||((old.match(/<g transform="translate\(50 35\)[\s\S]*?(?=\s*<rect class="ppwin")/)||[''])[0]);const num=(old.match(/<g class="ppnum">[\s\S]*?<\/g>/)||[''])[0];const dm=old.match(/class="ppdoor"[^>]*fill="([^"]+)" stroke="([^"]+)"/);if(!ico||!dm)return old;const dc=dm[1],ds=dm[2];
 return `<svg viewBox="0 0 100 124" aria-hidden="true">`+scene33(()=>{let d=E(50,120,47,4.2,'#1A1238',' opacity=".26"');
  d+=R(70,10,10,24,LG('ch',[[0,'#F0AE98'],[1,'#BE7664']],1,0),1.4)+R(68,8,14,4.6,'#A86454',1.6)+(q.sn?R(68,5.6,14,3.6,'#FFFFFF',1.8):'')+[0,1,2].map(i=>`<g class="rd4up" style="animation-duration:8s;animation-delay:-${i*2.6}s">${C(75+i*1.6,4-i*2,2.6+i,'#FFFFFF',' opacity=".6"')}</g>`).join('');
  d+=R(12,48,76,70,wallG(q.c),3.4)+(q.k===1?SL('M12 60 H88 M12 70 H88 M12 80 H88 M12 90 H88 M12 100 H88',dk(q.c,.12),.8,' opacity=".6"'):q.k===2?[[20,86],[30,92],[24,102],[74,84],[80,106],[18,58],[82,58]].map(([a,b])=>C(a,b,1.3,'#FFFFFF',' opacity=".8"')).join(''):[[14,84],[14,92],[20,88],[78,104],[72,108],[14,57],[79,57]].map(([a,b])=>R(a,b,7,3,dk(q.c,.14),.8,' opacity=".55"')).join(''));
  d+=R(12,110,76,8,dk(q.c,.18),2)+R(80,48,8,70,'#3A2A5A',0,' opacity=".06"')+R(12,48,76,8,'#3A2A5A',0,' opacity=".09"');
  // 屋頂
  const rp='M1.6 53 L46 8.4 Q50 5 54 8.4 L98.4 53 Q99 56.4 95.4 56.4 H4.6 Q1 56.4 1.6 53Z';
  d+=P(rp,LG('rf',[[0,lt(q.r,.26)],[1,dk(q.r,.1)]]))+P(rp,pat33('tl',9,7,SL('M0 0 Q4.5 7 9 0',dk(q.r,.2),1,' opacity=".5"')))+R(1.4,52.6,97.2,4.6,dk(q.r,.2),2.3)+SL('M6 53.6 H90','#FFFFFF',1,' opacity=".45"')+SL('M12 46 L48 11','#FFFFFF',2.2,' opacity=".35"');
  if(q.sn)d+=P('M-.4 54 L46 5.6 Q50 2 54 5.6 L100.4 54 Q92 50 86 45 Q78 47 74 36 Q64 37 62 24 Q56 14 50 13 Q44 14 38 24 Q36 37 26 36 Q22 47 14 45 Q8 50 -.4 54Z','#FFFFFF');
  d+=C(50,36,16.4,dk(q.r,.22))+C(50,35,14.6,'#FFFFFF')+ico;
  // 窗：外框、窗台花（亮燈由 .ppwin 的 CSS 控制）
  [[17,62],[66,62]].forEach(([x,y])=>{d+=R(x-2,y-2,21,21,'#FFFFFF',4)+`<rect class="ppwin" x="${x}" y="${y}" width="17" height="17" rx="3"/>`+P(`M${x} ${y} h7 q-1.6 8 -7 12z M${x+17} ${y} h-7 q1.6 8 7 12z`,'#FFD6E4',' opacity=".8"')+SL(`M${x+8.5} ${y} v17 M${x} ${y+8.6} h17`,'#FFFFFF',1.5)});
  const fb=(x,k)=>R(x-3,80.6,23,5,'#B87C4E',2)+(q.sn?P(`M${x-3} 81 q5 -5 11 -2.4 q7 -3.6 12 2.4z`,'#FFFFFF'):[0,1,2].map(i=>C(x+2+i*6.6,79.4,3,['#FF7FA8','#FFD24D','#C49CFF','#FFFFFF'][(i+k)%4])+C(x+2+i*6.6,79.4,1.1,'#FFF3C0')).join(''));d+=fb(17,0);
  // 門（門框、台階、門燈、花圈在門旁）
  d+=R(31,115.4,38,4.4,'#EDE6F2',2)+R(34,112.6,32,3.6,'#FFFFFF',1.8)+P('M34.4 116 V82 Q34.4 67.4 50 67.4 Q65.6 67.4 65.6 82 V116Z','#FFFFFF')+`<path class="ppin" d="M37 118 V82 Q37 70 50 70 Q63 70 63 82 V118Z" fill="#FFE9A0"/><path class="ppdoor" d="M37 118 V82 Q37 70 50 70 Q63 70 63 82 V118Z" fill="${dc}" stroke="${ds}" stroke-width="1.6"/><circle class="ppknob" cx="57.5" cy="96" r="2.2" fill="#FFE27A" stroke="#A8782A" stroke-width=".8"/>`;
  d+=num;
  // 草叢、信箱
  d+=(q.sn?P('M8 119 Q10 108 18 110 Q26 104 31 119Z','#FFFFFF'):C(13,113,6.4,vol('#6CC46A'))+C(21,111,7.4,vol('#7FD078'))+C(28,114,5,vol('#5DB866'))+[[12,110],[20,107],[27,112]].map(([a,b],i)=>C(a,b,1.8,['#FF8FB8','#FFFFFF','#FFD24D'][i])).join(''));
  d+=R(74.4,99,2.8,19,LG('mp',[[0,'#8A94B8'],[1,'#56608A']],1,0),1)+R(67.6,87.6,16,11.6,LG('mb',[[0,'#7AD29A'],[1,'#3A9A62']]),3.4)+R(70.6,91.4,10,2.2,'#1F5A3C',1.1)+hi(71,89.4,2.4,.9,.6)+(q.sn?P('M66.6 89 Q70 84.4 76 85.4 Q82 84 84.6 89Z','#FFFFFF'):'');
  return d})+`</svg>`};
// 房子後面的街道（下半部）：1000×360 的一條街，當 .pphouses 的背景
const yardBG=(kind='day',hood)=>scene33(()=>{const L=PAL33[kind]||PAL33.day,W=1000,H=360,sn=L.snow;let d=R(0,0,W,H,LG('ys'+kind,[[0,L.sky[1]],[.5,L.sky[2]]]))+hills(W,150,1.4,L.hill[0],30,51)+farTown(-20,1020,158,1.3,77,L.far,L.lit)+hills(W,186,1.4,L.hill[1],20,52)+R(0,184,W,H,LG('yg'+kind,[[0,L.gr[0]],[1,L.gr[1]]]));
 const TR=(x,y,s,k)=>hood==='forest'?pineV(x,y,s*1.4,L.tr[k%3],sn):hood==='beach'?palmV(x,y,s*1.4):treeV(x,y,s,L.tr[k%3],{snow:sn});
 d+=TR(48,218,1.7,0)+TR(168,206,1.3,1)+TR(832,206,1.3,2)+TR(956,218,1.7,1)+TR(330,196,1,2)+TR(670,196,1,0);
 d+=fenceP(-10,1010,236,1.7,'#FFFFFF',sn)+bushV(110,246,1.3,L.tr[2],undefined,sn)+bushV(890,246,1.3,L.tr[0],undefined,sn);
 d+=R(0,268,W,92,LG('yp'+kind,[[0,L.pv[0]],[1,L.pv[1]]]))+paveV(-20,1020,270,360,L,97,1.4)+R(0,265,W,4,'#FFFFFF',0,' opacity=".85"')+R(0,269,W,3,dk(L.pv[1],.12),0,' opacity=".45"');
 d+=lampV(34,276,1.5,L.lit,sn)+lampV(966,276,1.5,L.lit,sn);if(kind==='rain')d+=puddle(180,330,1.7,0)+puddle(830,318,1.5,1);
 if(!sn)d+=[[250,256],[290,260],[700,258],[745,262],[70,262],[930,262]].map(([x,y],i)=>flw(x,y,1.8,['#FF8FB8','#FFD24D','#C49CFF'][i%3])).join('');
 return d});
