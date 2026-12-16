/* ---- g_items：藝術節小物件（100×100）、小客人禮物（64×64，G25ART 用）、塗色頁線稿 ---- */
const I100=(c,cls='a31xitem')=>svgW('0 0 100 100',c,cls);
const W64=(inner)=>svgW('0 0 64 64',E(32,60.5,20,2.6,'#3A2A5A',' opacity=".16"')+inner+`<g class="g22fx">${P(star5(54,12,4),'#FFE27A')+C(9,14,2,'#FFB3D1')}</g>`,'g25art');
const bellIcon=(x,y,k,c='#FFCB4D')=>T(x,y,k,P('M-9 6 Q-10 -8 0 -10 Q10 -8 9 6 L12 9 H-12Z',c)+C(0,11,2.6,dk(c,.2))+C(0,-12,2.4,dk(c,.15))+hi(-4,-3,2,4,.5));
const ITEMF={
 invite:()=>I100(shd(50,90,30,3)+`<g transform="rotate(-6 50 52)">${R(18,24,64,52,'#FFD8E8',4)+P('M18 28 L50 54 L82 28','none',' stroke="#FF9AB8" stroke-width="2.4"')+R(26,40,48,30,'#FFFFFF',3)+R(34,52,32,14,'#B8A4F4',2)+P('M34 52 Q50 42 66 52Z','#FF8FB8')+P(star5(50,48,5),'#FFCB4D')+C(70,70,8,'#FF6A8A')+P(star5(70,70,5),'#FFE08A')}</g>`),
 sticks:()=>I100(shd(50,88,32,3.4)+`<g transform="rotate(-38 50 52)">${R(16,45,66,9,'#D8A060',4.5)+C(84,49.5,7.4,'#FFE08A')+R(19,46.4,44,2.2,'#FFFFFF',1,' opacity=".45"')}</g>`+`<g transform="rotate(-12 50 60)">${R(14,57,66,9,'#C8904E',4.5)+C(82,61.5,7.4,'#FFE08A')+R(17,58.4,44,2.2,'#FFFFFF',1,' opacity=".45"')}</g>`+C(78,30,2,'#FFCB4D')+SL('M70 22 l4 4 M86 24 l-3 4','#FFCB4D',1.6)),   // 鼓棒一對
 drum:()=>I100(shd(50,90,28,3)+T(50,70,2.2,R(-11,-5,22,12,'#E8504A',2)+E(0,-5,11,3.4,'#FFF8EC')+E(0,7,11,3,'#C8403A')+[-7,-2,3,8].map(a=>SL(`M${a} -3 L${a+2} 6`,'#FFE08A',1)).join(''))+SL('M30 40 L46 52','#E8C090',3)+SL('M70 38 L56 52','#E8C090',3)+C(30,40,3,'#FFF2DE')+C(70,38,3,'#FFF2DE')),
 bell:()=>I100(shd(50,90,22,3)+bellIcon(50,52,2.6)+`<g class="a31xst">${SL('M74 34 q6 4 4 10 M80 28 q8 6 6 16','#FFCB4D',2)}</g>`),
 bells:()=>I100(SL('M18 20 Q50 34 82 20','#C8925A',2.4)+[24,38,52,66,80].map((x,i)=>SL(`M${x} ${22+Math.sin(i)*3} V${44+(i%2)*10}`,'#C8B8A8',1.2)+bellIcon(x,54+(i%2)*10,1.1,['#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A','#B8A4F4'][i])).join('')+P(heartP(50,24,6),'#FF8FB8')),
 maracas:()=>I100(shd(50,90,26,3)+T(50,90,2.2,maraca(-6,0,-12,-24,'#FF8A80')+maraca(6,0,12,-24,'#FFCB4D'))),
 clap:()=>I100(T(50,50,1,E(-10,4,14,18,'#FFE4D4',' transform="rotate(-20 -10 4)"')+E(10,4,14,18,'#FFE4D4',' transform="rotate(20 10 4)"')+SL('M-24 -22 l-6 -6 M24 -22 l6 -6 M0 -30 v-8','#FFCB4D',2.6))),
 palette:()=>I100(shd(50,90,30,3)+T(50,52,3,palette(0,0,-10).replace(/^<g transform="translate\(0 0\) rotate\(-10\)">/,'<g transform="rotate(-10)">'))+brushB(64,78,84,40,'#FF6A5A')),
 scissors:()=>I100(shd(50,90,20,3)+T(50,84,2.4,scissorCup(0,0,1))),
 chalk:()=>I100(shd(50,90,30,3)+[0,1,2,3].map(i=>R(26+i*12,46,9,30,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A'][i],3,` transform="rotate(${-14+i*9} ${30+i*12} 61)"`)).join('')),
 script:()=>I100(shd(50,90,26,3)+`<g transform="rotate(-6 50 50)">${R(26,20,48,62,'#FFFFFF',3)+R(26,20,48,10,'#FFD8E8',3)+[36,44,52,60,68].map(y=>SL(`M32 ${y} H${y%16?66:58}`,'#C8C0D8',2)).join('')+P(star5(66,26,4),'#FFCB4D')}</g>`),
 lionmask:()=>I100(shd(50,92,30,3)+T(50,52,1.5,(()=>{let g='';for(let i=0;i<16;i++){const a=i/16*Math.PI*2;g+=C(22*Math.cos(a),22*Math.sin(a),8,i%2?'#E8902A':'#F2B23A')}return g})()+C(0,0,16,'#FFD8A0')+C(-12,-16,5,'#F2B23A')+C(12,-16,5,'#F2B23A')+C(-5,-3,2,'#3A2A2A')+C(5,-3,2,'#3A2A2A')+E(0,4,3,2,'#8A5A3A')+SL('M-4 9 Q0 12 4 9','#8A5A3A',1.4))),
 bouquet:()=>I100(shd(50,92,20,3)+T(50,88,3,bouquet(0,0,1))),
 poster:()=>I100(T(50,52,1.25,festPoster(0,0,1,-4))),
 ribbon:()=>I100(SL('M40 86 L50 40','#C8925A',3)+`<g class="a31xfl">${SL('M50 40 Q70 24 60 14 Q48 6 70 2','#FF7A9A',4)+SL('M50 40 Q30 30 36 18','#B8A4F4',3)}</g>`),
 star:()=>I100(shd(50,90,20,3)+P(star5(50,48,30),'#FFCB4D')+P(star5(50,48,14),'#FFE89A')+hi(40,34,6,3,.6,-20)),
 trumpet:()=>I100(T(50,56,2.4,trumpet(0,0,1))),
 wheel:()=>I100(shd(50,90,26,3)+C(50,50,30,'none',' stroke="#FFB84A" stroke-width="5"')+SL('M20 50 H80 M50 20 V80 M29 29 L71 71 M71 29 L29 71','#FFB84A',2)+R(46,78,8,12,'#C8925A')),
 water:()=>I100(shd(50,90,22,3)+P('M30 40 H70 L66 84 Q50 90 34 84Z','#BFE6FA')+P('M33 56 H67 L65 82 Q50 88 35 82Z','#7EC6F0')+hi(40,62,3,10,.5)),
 nest:()=>I100(shd(50,90,34,3)+E(50,70,32,14,'#E8C090')+[0,1,2,3,4,5].map(i=>SL(`M${24+i*9} 62 q4 6 8 0`,'#C8985A',2)).join('')+E(50,64,24,6,'#FFF2C8')),
 chart:()=>I100(R(20,16,60,70,'#FFFFFF',4)+R(20,16,60,14,'#B8E4C8',4)+[0,1,2,3].map(i=>C(32,42+i*12,4,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A'][i])+SL(`M40 ${42+i*12} H70`,'#C8C0D8',2)+(i<2?P(star5(72,42+i*12,4),'#FFCB4D'):'')).join('')),
 heart:()=>I100(P(heartP(50,48,28),'#FF8FB8')+hi(38,38,6,3,.55,-20)),
 cup:()=>I100(shd(50,90,22,3)+P('M30 30 H70 L66 82 Q50 88 34 82Z','#FFCB4D')+E(50,30,20,5,'#FFE89A')+hi(38,46,3,10,.4))
};
// 小客人禮物（64×64）
const G31ART={
 rm31_bells:()=>W64(T(32,30,.62,ITEMF.bells().replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')).replace('translate(32 30)','translate(1 4)')),
 cr31_shaker:()=>W64(R(22,22,20,34,'#DFF4FF',7,' opacity=".95"')+[[28,46],[34,50],[30,52],[37,44],[26,52],[36,54]].map(([x,y],i)=>E(x,y,2.6,2,['#C8783A','#E8B04A','#8A5A3A'][i%3])).join('')+R(20,14,24,10,'#FF8A80',3)+R(20,14,24,4,'#FFB0A8',2)+P(star5(32,36,4),'#FFCB4D')+hi(26,30,1.6,6,.6)),
 col31_63:()=>'',
 bt31_sponge:()=>W64(T(32,34,1,(()=>{let g='';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g+=C(16*Math.cos(a),16*Math.sin(a),6,i%2?'#F2B23A':'#FFD27A')}return g})()+C(0,0,12,'#FFE89A')+C(-4,-2,1.6,'#3A2A2A')+C(4,-2,1.6,'#3A2A2A')+E(0,3,2.4,1.6,'#C8783A')+SL('M-3 6 Q0 8 3 6','#C8783A',1.2)+[[-8,8],[8,8],[0,-8]].map(([a,b])=>C(a,b,1.2,'#F2C860',' opacity=".8"')).join(''))+[[50,14,4],[56,24,3],[12,42,3]].map(([x,y,r])=>C(x,y,r,'#E8F8FF',' stroke="#9AD8F2" stroke-width=".8"')).join('')),
 rm31_poster:()=>W64(T(32,32,.8,festPoster(0,0,1,-4)))
};
// 塗色頁 col31_63「院子裡的粉筆畫」（200×200）
const CINK='#4A3A6A';const cdl=(d,w=2)=>SL(d,CINK,w);const ceye=(x,y,r=2)=>C(x,y,r,CINK)+C(x+r*.35,y-r*.4,r*.35,'#FFFFFF');
const COL31={id:'col31_63',n:'院子裡的粉筆畫',ch:63,g25:1,lv47:3,lw43:5,r:[
 ['rect','x="0" y="0" width="200" height="200"'],                          // 0 天空
 ['path','d="M0 92 H200 V200 H0Z"'],                                        // 1 院子地上
 ['circle','cx="166" cy="30" r="15"'],                                      // 2 太陽
 ['path','d="M0 70 H200 V92 H0Z"'],                                         // 3 圍牆
 ['ellipse','cx="30" cy="44" rx="26" ry="22"'],                             // 4 樹冠
 ['path','d="M26 62 L24 94 H36 L34 62Z"'],                                  // 5 樹幹
 ['path','d="M86 186 L94 150 H130 L126 186Z"'],                             // 6 跳格子 1
 ['path','d="M96 148 L102 120 H134 L132 148Z"'],                            // 7 跳格子 2
 ['path','d="M104 118 L108 96 H136 L136 118Z"'],                            // 8 跳格子 3
 ['circle','cx="40" cy="132" r="14"'],                                      // 9 粉筆太陽
 ['path','d="M170 140 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2Z"'], // 10 粉筆星星
 ['path','d="M44 176 Q36 166 44 160 Q50 156 54 164 Q58 156 64 160 Q72 166 64 176 L54 186Z"'], // 11 粉筆愛心
 ['path','d="M148 120 Q140 106 150 98 H170 Q180 106 172 120 V140 H148Z"'], // 12 小朋友的衣服
 ['circle','cx="160" cy="88" r="13"'],                                      // 13 小朋友的頭
 ['ellipse','cx="152" cy="74" rx="4" ry="9"'],                              // 14 耳朵 1
 ['ellipse','cx="168" cy="74" rx="4" ry="9"'],                              // 15 耳朵 2
 ['path','d="M100 30 Q102 20 114 22 Q120 14 130 20 Q140 18 140 28 Q142 34 134 34 H106 Q98 34 100 30Z"']], // 16 雲
 deco43:ceye(155,87,1.6)+ceye(165,87,1.6)+cdl('M156 94 Q160 97 164 94',1.6)+cdl('M148 128 L142 140 M172 128 L176 136',3)+R(174,134,4,10,CINK,1)+cdl('M40 112 v-6 M40 152 v6 M20 132 h-6 M60 132 h6 M26 118 l-4 -4 M54 118 l4 -4 M26 146 l-4 4 M54 146 l4 4',2)+
  cdl('M166 8 v-4 M186 30 h6 M182 14 l4 -4',2)+cdl('M0 80 H200',1.4)+[16,48,80,112,144,176].map(x=>cdl(`M${x} 70 V92`,1.4)).join('')+cdl('M100 170 q6 -4 12 0 M112 138 q5 -4 10 0',1.6)};
const COL31DEMO=['#BFE6FF','#EDE4D6','#FFD24D','#FFF2E0','#FFB84A','#C8925A','#FF9AB8','#FFCB4D','#7EC6F0','#FFE08A','#8ED27A','#FF8A80','#B8A4F4','#FFFFFF','#FFFFFF','#FFFFFF','#FFFFFF'];
const colMini31=()=>COL31.r.map(([t,a],k)=>`<${t} ${a} fill="${COL31DEMO[k]||'#FFFFFF'}" stroke="${CINK}" stroke-width="5" stroke-linejoin="round"/>`).join('')+COL31.deco43;
G31ART.col31_63=()=>{const u=uid('bc');return svgW('0 0 64 64',`<defs>${lg(u+'p',[[0,'#FFFFFF'],[1,'#F3ECFF']])}<clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs>`+E(33,60,24,2.6,'#3A2A5A',' opacity=".16"')+`<g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${colMini31()}</svg></g><rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9"/></g>`,'g25art')};
// 手作沙鈴（m9zj 手作格式 200×200）：小瓶子裝豆子、蓋子、貼紙
const SHK='M72 60 Q72 50 82 50 H118 Q128 50 128 60 V170 Q128 182 116 182 H84 Q72 182 72 170Z';
const NEWCR31={shaker31:{n:'手作沙鈴',gift:'cr31_shaker',piece:SHK,cut:[SHK.replace(/Z$/,'')],anim:'sway',org:[100,30],vb:[50,10,100,180],hang:0,
 over:(u,c)=>`<path d="M82 60 V172" stroke="#FFFFFF" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
 parts:{lid:{at:[100,40],z:'front',box:[70,24,60,30],d:u=>`<rect x="70" y="26" width="60" height="26" rx="8" fill="#FF8A80"/><rect x="70" y="26" width="60" height="8" rx="4" fill="#FFB0A8"/>`},
  beans:{at:[100,150],z:'front',box:[76,124,48,52],d:u=>[[86,160],[98,166],[110,158],[92,150],[106,148],[100,172],[116,170],[84,172]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4.4" fill="${['#C8783A','#E8B04A','#8A5A3A'][i%3]}"/>`).join('')},
  star:{at:[100,100],z:'front',box:[80,80,40,40],d:u=>`<path d="${star5(100,100,16)}" fill="#FFD86A"/><circle cx="95" cy="95" r="2.4" fill="#FFFFFF" opacity=".8"/>`}}}};
const NEWSAMPLE31={shaker31:{k:'shaker31',c:3,s:[],t:[]}};
