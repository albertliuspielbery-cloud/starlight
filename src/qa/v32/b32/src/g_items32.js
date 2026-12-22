/* ---- g_items32：故事道具小圖、小客人禮物（64×64）、塗色頁「彩虹餐盤」、手作紙杯傳聲筒、房間佈置（身高尺 ruler32、小夜燈 lamp32） ---- */
const I100=c=>svgW('0 0 100 100',c,'a32xitem');
const W64=c=>svgW('0 0 64 64',c,'g25art');
// 故事頁道具（100×100，A32、n32f 用 ART32.item(id)）
const ITEMS32={
 notebook32:()=>I100(shd(50,88,30,3)+T(50,52,2.4,noteBook32(0,0,-6))),
 stamp32:()=>I100(shd(50,88,20,3)+T(50,70,3,stamp32(0,0,0))),
 orange32:()=>I100(shd(50,88,24,3)+T(50,82,4,orangeF(0,0,1))),
 bone32:()=>I100(shd(50,84,34,3)+T(50,52,2,R(-14,-6,28,12,'#FFFFFF',6)+C(-14,-4,4,'#FFFFFF')+C(-14,4,4,'#FFFFFF')+C(14,-4,4,'#FFFFFF')+C(14,4,4,'#FFFFFF')+R(-14,-6,28,12,'none',6,' stroke="#EADFCB" stroke-width="1"')+hi(-4,-3,6,1.2,.6))),
 spoon32:()=>I100(shd(50,88,24,3)+T(50,50,2.4,`<g transform="rotate(30)">${R(-1.6,-4,3.2,22,'#C8CCDC',1.6)+E(0,-10,6,8,'#DDE0EA')+hi(-2,-12,1.6,3,.7)}</g>`)),
 rice32:()=>I100(shd(50,88,30,3)+P('M22 54 Q50 92 78 54Z','#FF9AB8')+E(50,54,28,6,'#FFB8CC')+E(50,50,24,8,'#FFFFFF')+[[42,46],[52,44],[60,48],[46,52]].map(([x,y])=>E(x,y,3,1.6,'#F2EEE6')).join('')+P(star5(50,72,5),'#FFFFFF')),
 gauze32:()=>I100(shd(50,86,26,3)+R(28,34,44,40,'#FFFFFF',6)+SL('M34 44 H66 M34 54 H66 M34 64 H66','#EEF2F8',1.6)+SL('M40 38 V70 M50 38 V70 M60 38 V70','#EEF2F8',1.6)+hi(36,40,6,2,.7)),
 toothbox32:()=>I100(shd(50,86,28,3)+R(24,46,52,34,'#FFB8D0',8)+R(22,40,56,12,'#FF9AB8',6)+C(50,40,5,'#FFE08A')+T(50,64,1.4,R(-6,-6,12,12,'#FFFFFF',4)+hi(-2,-3,1.4,2.4,.7))+P(star5(32,62,3),'#FFFFFF')+P(star5(68,62,3),'#FFFFFF')),
 toothbrush32:()=>I100(shd(50,88,26,3)+`<g transform="rotate(-30 50 50)">${R(46,24,8,58,'#5CC4B0',4)+R(44,14,12,16,'#FFFFFF',3)+SL('M46 18 h8 M46 22 h8 M46 26 h8','#D8EEF8',1)+hi(48,40,1.2,10,.5)}</g>`),
 pea32:()=>I100(shd(50,86,30,3)+`<g transform="rotate(-20 50 50)">${P('M14 48 L64 42 L68 56 L14 58Z','#FFFFFF')+R(64,42,12,16,'#7EC6F0',2)+SL('M22 50 H56','#7EC6F0',2)}</g>`+C(30,30,8,'#BFF0D8')+C(28,28,2.6,'#FFFFFF')),
 milk32:()=>I100(shd(50,88,22,3)+T(50,86,2.6,milkCup(0,0,1))),
 heart32:()=>I100(P(heartP(50,48,26),'#FF8FB8')+hi(38,38,6,3,.55,-20)),
 flower32:()=>I100(shd(50,88,18,3)+T(50,90,2.6,bouquet(0,0,1))),
 pj32:()=>I100(shd(50,90,30,3)+P('M28 30 L40 22 Q50 28 60 22 L72 30 L80 46 L70 50 V84 H30 V50 L20 46Z','#B9C6F6')+P('M40 22 Q50 32 60 22','none',' stroke="#FFFFFF" stroke-width="3"')+moonBig66(49,54,13)+[[37,38,3.6,-14],[63,40,3.4,12],[37,74,3.6,16],[62,75,4,-12]].map(([x,y,r,t])=>moonP66(x,y,r,PJ.mo,t)).join('')+P(star5(64,58,2.4),'#FFFFFF')),
 coat32:()=>I100(shd(50,90,30,3)+P('M28 30 L40 22 Q50 28 60 22 L72 30 L80 50 L70 54 V86 H30 V54 L20 50Z','#FFFFFF')+P('M28 30 L40 22 Q50 28 60 22 L72 30 L80 50 L70 54 V86 H30 V54 L20 50Z','none',' stroke="#D2DAEA" stroke-width="2"')+P('M44 23 L50 40 L56 23','none',' stroke="#D2DAEA" stroke-width="2"')+R(58,40,10,8,'#E6ECF6',2)+R(60,34,3,10,'#7EC6F0',1)+[50,60,70].map(y=>C(50,y,1.8,'#7EC6F0')).join('')+R(20,46,10,4,'#7EC6F0',2)+R(70,46,10,4,'#7EC6F0',2)),
 mag32:()=>svgW('60 74 52 52',mag66(86,110,1.4),'a32xitem')
};
ITEMS32.b_coat32=ITEMS32.coat32;ITEMS32.b_pj32=ITEMS32.pj32;
// ---- 小客人禮物（64×64，G25ART 用） ----
const cupS=(x,y,k,c,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${k})">${P('M-8 -10 H8 L6 10 H-6Z',c)+E(0,-10,8,2.4,lt(c,.35))+E(0,-10,6,1.6,dk(c,.15))+R(-7,-2,14,3,'#FFFFFF',1,' opacity=".7"')+hi(-4,-4,1,3,.6)}</g>`;
const G32ART={
 cr32_cupphone:()=>W64(E(32,58,24,2.4,'#3A2A5A',' opacity=".14"')+SL('M18 34 Q32 44 46 30','#FF8FB8',1.4)+cupS(16,36,1.3,'#7EC6F0',-14)+cupS(48,30,1.3,'#FFCB4D',14)+P(star5(16,38,2.4),'#FFFFFF')+P(heartP(48,32,2.6),'#FFFFFF')),
 rm32_rope:()=>W64(E(32,56,22,2.4,'#3A2A5A',' opacity=".14"')+SL('M14 40 Q12 18 32 16 Q52 18 50 40','#FF8FB8',2.6)+SL('M14 40 Q12 18 32 16 Q52 18 50 40','#FFFFFF',1,' stroke-dasharray="2 4" opacity=".7"')+R(10,38,8,16,'#FFCB4D',3)+R(46,38,8,16,'#7EC6F0',3)+hi(12,42,1,3,.6)+hi(48,42,1,3,.6)),
 col32_68:()=>'',
 bt32_cup:()=>W64(E(32,58,18,2.4,'#3A2A5A',' opacity=".14"')+P('M18 22 H46 L43 56 Q32 60 21 56Z','#C8945E')+E(32,22,14,3.6,'#E0B080')+E(32,22,11,2.4,'#8A5E3A')+C(32,38,8,'#F6E0C4')+R(29,40,3,4,'#FFFFFF',1)+R(32.4,40,3,4,'#FFFFFF',1)+C(28.6,35.6,1.2,'#3A2A3A')+C(35.4,35.6,1.2,'#3A2A3A')+E(32,38,1.8,1.2,'#6A3A2A')+C(24,28,2.6,'#A06E40')+C(40,28,2.6,'#A06E40')+SL('M46 30 Q54 32 52 42 Q50 48 44 46','#C8945E',3)+hi(22,30,1.4,6,.4)),
 rm32_poster:()=>W64(E(32,59,20,2.2,'#3A2A5A',' opacity=".14"')+R(12,6,40,50,'#FFFFFF',3)+R(12,6,40,10,'#5CC4B0',3)+[0,1,2,3,4].map(i=>{const x=[20,32,44,26,38][i],y=[28,28,28,44,44][i];return C(x,y,5.4,['#E0F2FF','#FFF2D0','#FFE6EE','#E6F8E0','#F0E6FF'][i])+[()=>E(x,y,3,1.8,'#FFFFFF')+C(x,y,1.3,'#5A6AA8'),()=>R(x-3.6,y-1,7.2,2,'#C8A878',1),()=>C(x,y,2.6,'#FFCB4D'),()=>R(x-2,y-3,4,5,'#FFFFFF',1.4),()=>P(`M${x+1} ${y-3} a3 3 0 1 0 2.4 4.6 a2.4 2.4 0 1 1 -2.4 -4.6z`,'#FFE08A')][i]()}).join('')+P(star5(32,11,3),'#FFFFFF'))
};
// 塗色頁 col32_68「彩虹餐盤」（200×200；格式同 COL31）
const CINK32='#4A3A6A';const cdl32=(d,w=2)=>SL(d,CINK32,w);const ceye32=(x,y,r=2)=>C(x,y,r,CINK32)+C(x+r*.35,y-r*.4,r*.35,'#FFFFFF');
const COL32={id:'col32_68',n:'彩虹餐盤',ch:68,g25:1,lv47:3,lw43:5,r:[
 ['rect','x="0" y="0" width="200" height="200"'],                          // 0 背景
 ['path','d="M0 150 H200 V200 H0Z"'],                                       // 1 桌巾
 ['ellipse','cx="94" cy="116" rx="78" ry="46"'],                           // 2 大餐盤
 ['ellipse','cx="94" cy="112" rx="62" ry="34"'],                           // 3 餐盤中間
 ['circle','cx="60" cy="104" r="15"'],                                     // 4 紅番茄
 ['path','d="M84 86 Q96 80 104 90 L100 124 Q92 128 86 122Z"'],            // 5 黃玉米
 ['circle','cx="128" cy="98" r="11"'],                                     // 6 綠花椰菜 1
 ['circle','cx="140" cy="110" r="10"'],                                    // 7 綠花椰菜 2
 ['path','d="M128 110 L126 128 H138 L134 112Z"'],                          // 8 花椰菜梗
 ['circle','cx="70" cy="132" r="7"'],['circle','cx="82" cy="136" r="7"'],['circle','cx="76" cy="124" r="7"'],   // 9～11 紫葡萄
 ['path','d="M112 128 Q122 118 136 126 Q140 136 128 140 Q114 140 112 128Z"'], // 12 橘色紅蘿蔔片
 ['path','d="M168 76 H192 L188 146 Q180 150 172 146Z"'],                   // 13 水杯
 ['path','d="M170 100 H190 L188 144 Q180 147 172 144Z"'],                  // 14 杯子裡的水
 ['path','d="M30 30 Q40 18 54 24 Q62 16 72 24 Q82 22 82 32 Q84 38 74 38 H36 Q26 38 30 30Z"'],  // 15 雲
 ['circle','cx="160" cy="32" r="14"']],                                    // 16 太陽
 deco43:cdl32('M60 89 l-3 -5 M60 89 l3 -5',2)+cdl32('M88 94 H100 M87 102 H101 M86 110 H100 M86 118 H98',1.4)+cdl32('M122 92 q4 -4 8 0 M134 104 q4 -4 8 0',1.4)+cdl32('M118 132 q8 -4 16 -2',1.4)+
  ceye32(150,128,1.6)+ceye32(162,128,1.6)+cdl32('M152 134 Q156 137 160 134',1.4)+cdl32('M160 12 v-4 M180 32 h6 M176 18 l4 -4',2)+cdl32('M0 170 H200 M40 150 V200 M80 150 V200 M120 150 V200 M160 150 V200',1)};
const COL32DEMO=['#FFF4E6','#FFD2DA','#FFFFFF','#F6F2FA','#FF6A5A','#FFD84A','#7CC86A','#6CB85A','#8ED27A','#A07AD8','#B88AE8','#9A70D0','#FFA05A','#DFF4FF','#9AD8F6','#FFFFFF','#FFD24D'];
const colMini32=()=>COL32.r.map(([t,a],k)=>`<${t} ${a} fill="${COL32DEMO[k]||'#FFFFFF'}" stroke="${CINK32}" stroke-width="5" stroke-linejoin="round"/>`).join('')+COL32.deco43;
G32ART.col32_68=()=>{const u=uid('bc');return svgW('0 0 64 64',`<defs>${lg(u+'p',[[0,'#FFFFFF'],[1,'#F3ECFF']])}<clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs>`+E(33,60,24,2.6,'#3A2A5A',' opacity=".16"')+`<g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${colMini32()}</svg></g><rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9"/></g>`,'g25art')};
// 手作紙杯傳聲筒（m9zj 手作格式 200×200；照 3.1 的手作沙鈴）：一個紙杯＋線＋另一個杯子＋貼紙；杯底戳洞要請大人幫忙
const CUPP='M60 50 H140 L126 176 Q100 186 74 176Z';
const NEWCR32={cupphone32:{n:'手作紙杯傳聲筒',gift:'cr32_cupphone',piece:CUPP,cut:[CUPP.replace(/Z$/,'')],anim:'sway',org:[100,40],vb:[40,10,120,180],hang:0,
 over:(u,c)=>`<ellipse cx="100" cy="50" rx="40" ry="9" fill="#FFFFFF" opacity=".5"/><path d="M74 62 L84 168" stroke="#FFFFFF" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
 parts:{string:{at:[100,30],z:'front',box:[70,10,60,30],d:u=>`<path d="M100 44 Q120 20 150 26" stroke="#FF8FB8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="100" cy="44" r="3" fill="#FF8FB8"/>`},
  cup2:{at:[100,110],z:'front',box:[78,90,44,40],d:u=>`<path d="M84 96 H116 L112 128 Q100 132 88 128Z" fill="#FFCB4D"/><ellipse cx="100" cy="96" rx="16" ry="4" fill="#FFE89A"/>`},
  star:{at:[100,150],z:'front',box:[82,132,36,36],d:u=>`<path d="${star5(100,150,14)}" fill="#FFD86A"/><circle cx="95" cy="145" r="2.4" fill="#FFFFFF" opacity=".8"/>`}}}};
const NEWSAMPLE32={cupphone32:{k:'cupphone32',c:5,s:[],t:[]}};
// ---- 房間佈置：身高尺 ruler32（牆上；lit＝亮幾格）、小夜燈 lamp32（on＝亮著）；100×100（身高尺 60×200 的直條，畫在 100×100 裡置中） ----
const RULC=['#FF9AA8','#FFB878','#FFE07A','#9ADE8A','#7EC6F0','#B8A4F4','#FF9AC8'];
const ruler32=(lit=0,o={})=>{const N=14;lit=Math.max(0,Math.min(N,lit|0));let d=R(36,4,28,92,'#FFF6E0',6)+R(36,4,28,92,'none',6,' stroke="#E8D2A8" stroke-width="1.6"');
 const sh=84/N;for(let i=0;i<N;i++){const y=90-sh*(i+1);const on=i<lit;d+=(on&&!o.still?`<g class="a32xglow" style="animation-delay:-${(i*.4).toFixed(1)}s">${R(37,y-.6,26,sh+1.2,RULC[i%7],2,' opacity=".35"')}</g>`:'')+R(42,y+.6,12,sh-1.2,on?RULC[i%7]:'#EDE6F4',2)+(on?P(star5(48,y+sh/2,2),'#FFFFFF',' opacity=".9"'):'')}
 for(let t=0;t<=84;t+=6)d+=R(56,90-t-.5,t%30?4:6,1,'#C8A878',.4);
 return d+T(50,4,1,C(0,0,8,'#FFD670')+eye(-2.8,-.6,1.1,1.4)+eye(2.8,-.6,1.1,1.4)+smile(0,2.6,1.8,1.1,'#8A4A3A',.8)+C(-6,-6,2,'#FFD670')+C(6,-6,2,'#FFD670'))};
const lamp32=(on=true)=>{const g=uid('lp');return `<defs>${rg(g,[[0,'#FFF2B8',.85],[.5,'#FFE08A',.3],[1,'#FFE08A',0]],.5,.5,.5)}</defs>`+(on?`<g class="a32xglow h32glow">${C(50,46,46,`url(#${g})`)}</g>`:'')+shd(50,92,18,2.6)+
 R(42,80,16,12,'#C8925A',4)+R(46,66,8,16,'#FFFFFF',3)+P('M28 66 Q28 34 50 32 Q72 34 72 66Z',on?'#FFE6A0':'#E8E0D0')+P('M28 66 Q28 34 50 32 Q38 40 36 66Z',on?'#FFF6D0':'#F4EEE4')+
 C(40,50,3,on?'#FFFFFF':'#FFFFFF',' opacity=".7"')+C(58,46,3.4,on?'#FFD06A':'#DCD2C0',' opacity=".8"')+C(52,58,2.4,on?'#FFD06A':'#DCD2C0',' opacity=".7"')+R(28,64,44,4,on?'#F2C860':'#D8CCB8',2)+(on?P(star5(50,20,3),'#FFF2A8',' class="rd4tw"'):'')};
const ROOM32={ruler32:(lit)=>ruler32(lit==null?(G.__h32lit||0):lit),lamp32:(on)=>lamp32(on==null?!(G.__h32lampOff):on)};
const ROOM32_NAME={ruler32:'彩虹身高尺',lamp32:'蘑菇小夜燈'};
