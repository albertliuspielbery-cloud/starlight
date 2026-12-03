/* ================= 2.6 我的家：手作 3 種＋塗色頁 2 張的圖（n26e_home.js 第一段）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼：qa/v26/home26/src/art26.js（＋src/hook26.js 用 qa/v26/home26/mkmod.sh 合成 mods/n26e_home.js）。
 * 只畫圖，掛在 window.H26ART；塗色頁另外在載入時接進 window.COL25.PICS（n25d 的 setup 在 setTimeout 0 才跑，會把這 2 張一起接進塗色本，
 * 編號接在 col25 那 9 張後面：122、123）。
 * 手作格式照 m9zj 的 CR（200×200）：piece 色紙形狀、cut 剪刀虛線、over 色紙上的花紋、parts 要黏的東西、vb 作品框、hang／stand。
 * 塗色格式照 COL25：畫紙 200×200、線寬 5、r＝可塗區塊（後面蓋前面）、deco43＝不能塗的裝飾。不寫字、不畫品牌。 */
(function(G){
'use strict';
const n1=v=>Math.round(v*10)/10;
const star5=(cx,cy,R,k=.46)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?R*k:R;d+=(i?'L':'M')+n1(cx+r*Math.cos(a))+' '+n1(cy+r*Math.sin(a))}return d+'Z'};
const lg=(id,a,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const rgd=(id,a)=>`<radialGradient id="${id}" cx=".38" cy=".32" r=".75">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const enc=v=>{v=Math.max(0,Math.min(1295,Math.round(v)));return (v<36?'0':'')+v.toString(36)};
const SK=(c,b,pts)=>[c,b,pts.map(q=>enc(q[0])+enc(q[1])).join('')];
const circ=(cx,cy,r)=>`M${cx-r} ${cy} A${r} ${r} 0 1 0 ${cx+r} ${cy} A${r} ${r} 0 1 0 ${cx-r} ${cy}Z`;

/* ======================================================================
 * 一、手作 3 種
 * ====================================================================== */
// 1. 星座吊飾：圓圓的夜空色紙，上面一組北斗七星（白點連線），下面垂三顆小星星
const DISC=circ(100,84,60);
const DIP=[[56,66],[74,60],[92,68],[106,82],[110,106],[138,110],[142,86]];
// 2. 生日派對帽：圓頭的三角錐（不放蠟燭）
const HAT='M100 30 Q106 30 109 37 L160 154 Q100 174 40 154 L91 37 Q94 30 100 30Z';
// 3. 紙蝴蝶：上下兩對翅膀一筆剪下
const BFLY='M100 80 C86 44 26 26 32 70 C36 94 70 100 92 102 C66 112 44 142 64 156 C84 168 98 142 100 126 C102 142 116 168 136 156 C156 142 134 112 108 102 C130 100 164 94 168 70 C174 26 114 44 100 80Z';
const NEWCR={
 stars26:{n:'星座吊飾',gift:'cr26_stars',piece:DISC,cut:[DISC.replace(/Z$/,'')],anim:'sway',org:[100,4],vb:[34,0,132,200],hang:1,
  over:(u,c)=>`<path d="M52 108 Q52 46 100 32" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>`
   +`<path d="M${DIP.map(p=>p.join(' ')).join(' L')} L${DIP[3].join(' ')}" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".75" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 5"/>`
   +DIP.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?5:6}" fill="#FFF3A0" opacity=".45"/><path d="${star5(x,y,i%3?5.5:7,.42)}" fill="#FFFBE0"/>`).join('')
   +[[64,120],[126,52],[86,128],[150,124],[120,136]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#FFFFFF" opacity=".8"/>`).join(''),
  parts:{loop:{at:[100,14],z:'back',box:[86,0,28,28],d:u=>`<path d="M100 26 V12 M93 12 Q93 2 100 2 Q107 2 107 12" stroke="#C8955E" stroke-width="3" fill="none" stroke-linecap="round"/>`},
   tails:{at:[100,170],z:'back',box:[56,140,88,60],d:u=>`<defs>${rgd(u+'s6t',[[0,'#FFF8C0'],[.6,'#FFD84A'],[1,'#F2A83A']])}</defs>`
    +[[66,166],[100,184],[134,166]].map(([x,y])=>`<path d="M${x} ${x===100?142:136} V${y-9}" stroke="#E8C29A" stroke-width="2.2" stroke-linecap="round"/><path d="${star5(x,y,11)}" fill="url(#${u}s6t)"/><circle cx="${x-3}" cy="${y-3}" r="1.8" fill="#FFFFFF" opacity=".85"/>`).join('')},
   moon:{at:[68,110],z:'front',box:[50,90,34,40],d:u=>`<defs>${lg(u+'s6m',[[0,'#FFF6B0'],[1,'#FFC94A']],1,1)}</defs><path d="M78 92 A18 18 0 1 0 78 128 A22 22 0 0 1 78 92Z" fill="url(#${u}s6m)"/><circle cx="62" cy="104" r="2.2" fill="#FFFFFF" opacity=".8"/>`}}},
 hat26:{n:'生日派對帽',gift:'cr26_hat',piece:HAT,cut:[HAT.replace(/Z$/,'')],anim:'twk',org:[100,166],vb:[30,6,140,180],stand:1,
  over:(u,c)=>[60,84,108,132].map((y,i)=>{const hw=(y-30)*.52;return `<path d="M${n1(100-hw)} ${y+10} Q100 ${y-4} ${n1(100+hw)} ${y+10}" stroke="${i%2?'#FFFFFF':c[1]}" stroke-width="7" fill="none" opacity="${i%2?.55:.6}" stroke-linecap="round"/>`}).join('')
   +[[96,52],[112,76],[80,96],[124,118],[70,134],[104,140],[136,142]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?3:3.8}" fill="#FFFFFF" opacity=".7"/>`).join('')
   +`<path d="M93 44 L62 120" stroke="#FFFFFF" stroke-width="3" opacity=".35" stroke-linecap="round"/>`,
  parts:{pom:{at:[100,26],z:'front',box:[80,6,40,40],d:u=>`<defs>${rgd(u+'h6p',[[0,'#FFF6FA'],[.6,'#FFC6DD'],[1,'#FF8FB8']])}</defs>`
    +[[0,-9],[8,-3],[6,7],[-6,7],[-8,-3]].map(([x,y])=>`<circle cx="${100+x}" cy="${26+y}" r="8.5" fill="url(#${u}h6p)"/>`).join('')+`<circle cx="100" cy="26" r="7" fill="#FFE0EC"/><circle cx="95" cy="20" r="2.4" fill="#FFFFFF" opacity=".9"/>`},
   trim:{at:[100,156],z:'front',box:[34,138,132,38],d:u=>{let d='';const N=9;for(let i=0;i<=N;i++){const t=i/N,x=40+120*t,y=154+Math.sin(Math.PI*t)*10;d+=`<circle cx="${n1(x)}" cy="${n1(y)}" r="8.5" fill="${['#FFE27A','#7FD8FF','#B99CFF','#8FF0C8','#FF9AC6'][i%5]}"/><circle cx="${n1(x-2.5)}" cy="${n1(y-2.5)}" r="2" fill="#FFFFFF" opacity=".75"/>`}return d}},
   bow:{at:[150,100],z:'mid',box:[136,90,28,22],d:u=>`<path d="M150 100 Q138 90 138 100 Q138 110 150 100 Q162 90 162 100 Q162 110 150 100Z" fill="#FF6F9E"/><circle cx="150" cy="100" r="3.6" fill="#FFB3CF"/>`}}},
 butterfly26:{n:'紙蝴蝶',gift:'cr26_butterfly',piece:BFLY,cut:[BFLY.replace(/Z$/,'')],anim:'flut',org:[100,8],vb:[26,0,148,176],hang:1,
  over:(u,c)=>`<path d="M96 92 Q66 60 44 56 M94 98 Q62 88 40 80 M96 112 Q76 128 66 146 M104 112 Q124 128 134 146 M104 92 Q134 60 156 56 M106 98 Q138 88 160 80" stroke="${c[1]}" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>`
   +[[52,58,9],[150,58,9],[70,140,6.5],[130,140,6.5],[66,80,5],[134,80,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" opacity=".6"/><circle cx="${x}" cy="${y}" r="${n1(r*.45)}" fill="${c[1]}" opacity=".7"/>`).join('')
   +`<path d="M40 64 Q44 46 62 44" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`,
  parts:{loop:{at:[100,30],z:'back',box:[86,0,28,50],d:u=>`<path d="M100 60 V12 M93 12 Q93 2 100 2 Q107 2 107 12" stroke="#C8955E" stroke-width="3" fill="none" stroke-linecap="round"/>`},
   body:{at:[100,104],z:'front',box:[84,58,32,92],d:u=>`<defs>${lg(u+'b6b',[[0,'#9C7FE0'],[1,'#6A4AB0']],1,0)}</defs>`
    +`<path d="M95 66 Q86 52 80 54 M105 66 Q114 52 120 54" stroke="#6A4AB0" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="79" cy="54" r="4" fill="#FF8FB8"/><circle cx="121" cy="54" r="4" fill="#FF8FB8"/>`
    +`<rect x="93" y="84" width="14" height="58" rx="7" fill="url(#${u}b6b)"/><path d="M94 100 H106 M94 112 H106 M94 124 H106" stroke="#FFFFFF" stroke-width="1.6" opacity=".35"/>`
    +`<circle cx="100" cy="76" r="13" fill="#FFE4D4"/><circle cx="95" cy="75" r="2.2" fill="#2A2A3A"/><circle cx="105" cy="75" r="2.2" fill="#2A2A3A"/><circle cx="95.8" cy="74.2" r=".8" fill="#FFFFFF"/><circle cx="105.8" cy="74.2" r=".8" fill="#FFFFFF"/>`
    +`<ellipse cx="91" cy="80" rx="2.6" ry="1.6" fill="#FF9AB0" opacity=".8"/><ellipse cx="109" cy="80" rx="2.6" ry="1.6" fill="#FF9AB0" opacity=".8"/><path d="M97 81 Q100 84 103 81" stroke="#C8586A" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="96" cy="70" r="2.6" fill="#FFFFFF" opacity=".6"/>`}}}
};
// 示範作品（禮物圖、樣張用）：c＝色紙（PAPER 編號）、s＝畫筆、t＝貼紙 [貼紙編號,x,y]
const NEWSAMPLE={
 stars26:{k:'stars26',c:6,s:[],t:[[0,128,62],[5,104,130]]},
 hat26:{k:'hat26',c:5,s:[SK(0,2,[[84,70],[116,90],[72,116],[128,130]])],t:[[1,100,108],[0,118,60]]},
 butterfly26:{k:'butterfly26',c:2,s:[SK(5,1,[[48,70],[60,64],[72,72]])],t:[[2,54,132],[2,146,132],[5,62,70],[5,138,70]]}
};
const GIFTK26={cr26_stars:'stars26',cr26_hat:'hat26',cr26_butterfly:'butterfly26'};

/* ======================================================================
 * 二、塗色頁 2 張（格式照 COL25）
 * ====================================================================== */
const INK='#3A2A5C';
const C=(t,a)=>[t,a];
const dl=(d,w=2.5)=>`<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
const hi=(x,y,r=1.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>`;
const eye=(x,y,r=3)=>dot(x,y,r)+hi(x+r*.35,y-r*.35,r*.42);
const cheek=(x,y,rx=5,ry=3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FF9FC0" opacity=".75"/>`;
const spark=(x,y,r)=>`M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z`;
const sp=(x,y,r=4)=>`<path d="${spark(x,y,r)}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
const aw=(x,w)=>`d="M${x} 34 H${x+w} V58 Q${n1(x+w/2)} 72 ${x} 58Z"`;
const pics=[];

/* ---------- col26_32 小小文具店（第 32 章）：石虎姊姊站在櫃台後面、櫥窗裡有筆記本和蠟筆、地上一支大鉛筆 ---------- */
pics.push({id:'col26_32',n:'小小文具店',ch:32,g25:1,lv47:3,r:[
 C('rect','x="0" y="0" width="200" height="200"'),                       // 0 天空
 C('circle','cx="178" cy="20" r="15"'),                                   // 1 太陽
 C('path','d="M0 168 H200 V200 H0Z"'),                                    // 2 地面
 C('rect','x="14" y="40" width="172" height="128"'),                      // 3 店的牆
 C('rect','x="60" y="3" width="80" height="31" rx="8"'),                  // 4 招牌
 C('path',aw(10,45)),C('path',aw(55,45)),C('path',aw(100,45)),C('path',aw(145,45)),   // 5-8 遮雨棚
 C('rect','x="22" y="74" width="76" height="70" rx="5"'),                 // 9 櫥窗
 C('rect','x="28" y="79" width="32" height="29" rx="3"'),                 // 10 筆記本
 C('path','d="M64 80 H94 L91 109 H67Z"'),                                 // 11 蠟筆杯
 C('path','d="M116 144 Q116 106 142 106 Q168 106 168 144Z"'),             // 12 石虎姊姊的身體
 C('path','d="M124 82 Q122 68 130 70 Q136 72 136 79 Q142 77 148 79 Q148 72 154 70 Q162 68 160 82 Q164 92 158 104 Q150 114 142 114 Q134 114 126 104 Q120 92 124 82Z"'), // 13 石虎的頭
 C('rect','x="98" y="138" width="64" height="19" rx="6"'),               // 14 櫃台桌面
 C('rect','x="101" y="157" width="58" height="20"'),                      // 15 櫃台
 C('path','d="M22 176 H124 L148 186 L124 196 H22 Q16 186 22 176Z"'),      // 16 大鉛筆
 C('ellipse','cx="179" cy="148" rx="15" ry="18"'),                        // 17 葉子
 C('path','d="M162 167 H194 L190 198 H166Z"')],                           // 18 花盆
 deco43:()=>
  // 招牌上的鉛筆和尺（不寫字）
  dl('M72 24 L92 13 L96 18 L76 29Z M72 24 L70 31 L76 29',2)+dl('M106 12 H130 V25 H106Z M111 12 V17 M116 12 V19 M121 12 V17 M126 12 V19',1.8)
  +dl('M80 34 V40 M120 34 V40',2)
  // 太陽光
  +dl('M178 0 V2 M159 20 H157 M164 6 L162 4 M192 6 L194 4',2)
  // 櫥窗層板、蠟筆、筆記本線
  +dl('M22 112 H98',3)+dl('M69 80 L70 70 L74 68 L74 80 M78 80 L79 67 L82 65 L83 80 M87 80 L89 70 L92 69 L91 80',1.8)
  +dl('M36 86 H54 M36 92 H54 M36 98 H50',1.6)+dl('M33 79 V108',1.6)
  +`<rect x="32" y="120" width="22" height="14" rx="3" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>`+dl('M43 120 V134',1.4)
  +`<rect x="64" y="118" width="22" height="18" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>`+dl('M75 118 V136 M64 126 H86',1.4)
  // 石虎姊姊：額頭兩條白紋、耳朵、眼睛、腮紅、手放在桌上
  +dl('M137 80 Q136 74 138 70 M147 80 Q148 74 146 70',2)+dl('M128 74 Q130 77 132 78 M156 74 Q154 77 152 78',1.6)
  +eye(134,92,3.2)+eye(150,92,3.2)+`<path d="M139 98 H145 L142 101Z" fill="#FF8FB0" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`
  +dl('M142 101 Q139 105 136 103 M142 101 Q145 105 148 103',1.6)+cheek(128,100,4,2.6)+cheek(156,100,4,2.6)
  +dl('M120 98 L112 96 M120 102 L112 103 M164 98 L172 96 M164 102 L172 103',1.4)
  +dot(130,86,1.4)+dot(154,86,1.4)
  +`<ellipse cx="128" cy="141" rx="8" ry="5" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/><ellipse cx="156" cy="141" rx="8" ry="5" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`
  +dl('M124 122 Q142 130 160 122',1.8)
  // 櫃台上的小清單
  +`<rect x="102" y="128" width="12" height="10" rx="1.5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6" transform="rotate(-8 108 133)"/>`
  // 大鉛筆：筆尖、木頭、橡皮擦那一頭
  +dl('M124 176 Q122 186 124 196',2)+`<path d="M141 183 L148 186 L141 189Z" fill="${INK}"/>`+dl('M34 176 V196 M22 186 H34',2)+dl('M40 182 H116',1.4)
  // 葉子的葉脈
  +dl('M179 134 V166 M179 146 L171 139 M179 154 L187 147',1.8)
  +sp(40,20,4)+sp(20,54,3)+dl('M96 199 q6 -4 12 0 M150 199 q6 -4 12 0',1.6)
});

/* ---------- col26_39 防災小隊（第 39 章）：防災中心裡，救難犬小柴穿背心，桌上有緊急包、水、手電筒（不畫災難場面） ---------- */
pics.push({id:'col26_39',n:'防災小隊',ch:39,g25:1,lv47:3,r:[
 C('rect','x="0" y="0" width="200" height="200"'),                       // 0 牆
 C('path','d="M0 162 H200 V200 H0Z"'),                                    // 1 地板
 C('rect','x="10" y="8" width="84" height="54" rx="6"'),                 // 2 窗戶（天空）
 C('circle','cx="79" cy="23" r="13"'),                                    // 3 太陽
 C('path','d="M14 56 Q10 42 26 40 Q28 26 44 28 Q56 20 64 35 Q78 35 76 48 Q76 58 64 58 H20 Q14 58 14 56Z"'), // 4 雲
 C('rect','x="104" y="8" width="58" height="46" rx="6"'),                 // 5 海報（避難路線：小房子、箭頭、小人；不寫字）
 C('rect','x="8" y="118" width="146" height="19" rx="5"'),                // 7 桌面
 C('rect','x="16" y="137" width="130" height="27"'),                      // 8 櫃子
 C('path','d="M14 78 Q14 66 26 66 H54 Q66 66 66 78 V120 H14Z"'),          // 9 緊急包
 C('path','d="M14 78 Q14 66 26 66 H54 Q66 66 66 78 V88 Q40 98 14 88Z"'),  // 10 包包上蓋
 C('rect','x="72" y="80" width="30" height="40" rx="8"'),                 // 11 大水瓶
 C('rect','x="114" y="93" width="26" height="27" rx="4"'),                // 12 手電筒握把
 C('path','d="M106 66 H148 L140 94 H114Z"'),                              // 13 手電筒頭
 C('path','d="M154 118 Q172 110 190 118 L192 176 H152Z"'),                // 14 小柴的身體
 C('path','d="M152 120 Q172 112 192 120 V146 H152Z"'),                    // 15 救難背心
 C('path','d="M152 86 Q148 66 154 62 Q158 60 166 72 Q172 70 178 72 Q186 60 190 62 Q196 66 192 86 Q196 100 186 108 Q178 114 172 114 Q166 114 158 108 Q148 100 152 86Z"'), // 16 小柴的頭
 C('rect','x="16" y="167" width="46" height="29" rx="5"'),                // 17 急救箱
 C('rect','x="70" y="168" width="42" height="28" rx="6"')],               // 18 收音機
 deco43:()=>
  // 太陽光
  dl('M66 12 L68 14 M90 12 L88 14',1.6)
  // 海報：箭頭和小人（不寫字）
  +`<path d="M112 46 V30 L126 20 L140 30 V46Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><rect x="122" y="36" width="8" height="10" rx="1.5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>`
  +dl('M144 34 H152 M149 30 L153 34 L149 38',2)+`<circle cx="155" cy="18" r="3" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>`+dl('M155 21 V27 M151 24 H159',1.6)
  // 緊急包：十字、扣子、背帶
  +`<path d="M37 69 H43 V73 H47 V79 H43 V83 H37 V79 H33 V73 H37Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`
  +`<circle cx="40" cy="94" r="2.6" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>`+dl('M24 104 V116 M56 104 V116',1.6)
  // 大水瓶：瓶蓋、水的線、亮點
  +`<rect x="80" y="71" width="14" height="9" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`
  +dl('M74 96 Q87 91 100 96',1.6)+dl('M78 102 V114',1.6)
  // 手電筒：開關、光（往旁邊）
  +`<rect x="123" y="100" width="8" height="8" rx="2" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>`+`<ellipse cx="127" cy="66" rx="19" ry="5" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`+dl('M114 80 H140',1.4)
  +dl('M112 56 L106 48 M127 55 V46 M142 56 L148 48',2.2)
  // 櫃子門把
  +dl('M81 137 V164',2.4)+dot(74,150,2.4)+dot(88,150,2.4)
  // 小柴：耳朵裡面、白色嘴邊、眼睛、鼻子、嘴、腮紅、背心反光條、腳
  +dl('M157 68 Q160 72 162 76 M187 68 Q184 72 182 76',1.6)
  +`<path d="M162 98 Q172 90 182 98 Q182 110 172 112 Q162 110 162 98Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>`
  +eye(164,88,3.2)+eye(180,88,3.2)+`<ellipse cx="172" cy="98" rx="3.6" ry="2.6" fill="${INK}"/>`+hi(171,97,.9)+dl('M172 100 V103 Q168 107 165 104 M172 103 Q176 107 179 104',1.6)
  +cheek(158,98,3.6,2.2)+cheek(186,98,3.6,2.2)
  +dl('M153 132 H191 M153 138 H191',2.4)+dl('M172 120 V146',1.8)
  +dl('M164 176 V164 M180 176 V164',2)
  // 急救箱十字、提把；收音機
  +`<path d="M35 173 H43 V177 H47 V185 H43 V189 H35 V185 H31 V177 H35Z" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`+dl('M31 167 Q39 158 47 167',2.2)
  +dl('M102 168 L112 152',2)+`<circle cx="84" cy="182" r="7" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>`+dl('M96 176 H106 M96 182 H106 M96 188 H106',1.6)
  +sp(98,6,3)+sp(6,96,3)
});

const DEMO={
 col26_32:['#BFE3FF','#FFD24D','#B8E68A','#FFF3DE','#FFB8D6','#FF6F9F','#FFFFFF','#FF6F9F','#FFFFFF','#E6F0FF','#7FB8FF','#FFD24D','#E8B878','#F2C890','#D9A066','#B97E48','#FFD24D','#6FD39A','#E07A5A'],
 col26_39:['#FFF3DE','#E0C8A0','#BFE3FF','#FFD24D','#FFFFFF','#E6F0FF','#D9A066','#C08A58','#FF6F5A','#FF4F4F','#9FD8FF','#7F8FB0','#FFD24D','#F2B060','#FF9A3C','#F2B060','#FFFFFF','#7FB8FF']};
const PICS=pics.map(P=>{const o=Object.assign({},P,{lw43:5});o.deco43=P.deco43();return o});

// 塗色頁的禮物小圖（64×64）：照 COL25 那種（一張塗好色的小畫紙＋蠟筆），id 每次唯一
let U=0;
function mini(P){const cols=DEMO[P.id]||[];return P.r.map(([t,a],k)=>`<${t} ${a} fill="${cols[k]||'#FFFFFF'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`).join('')+P.deco43}
function colGift(P,size){const s=+size>0?+size:64;const u='c26g'+(++U)+Math.random().toString(36).slice(2,5)+'_';
 return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true"><defs><linearGradient id="${u}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3ECFF"/></linearGradient><linearGradient id="${u}k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9FD8FF"/><stop offset="1" stop-color="#4F9BF0"/></linearGradient><clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs>
 <ellipse cx="33" cy="60" rx="24" ry="2.6" fill="#3A2A5A" opacity=".16"/>
 <g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${mini(P)}</svg></g>
 <rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9" transform="rotate(4 30 8)"/><path d="M13 13 Q12 30 14 50" stroke="#fff" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/></g>
 <g transform="rotate(38 50 46)"><rect x="44" y="30" width="9" height="26" rx="3" fill="url(#${u}k)"/><path d="M44 56 H53 L48.5 63Z" fill="#E0F0FF"/><path d="M47 60 L48.5 63 L50 60Z" fill="#4F9BF0"/><rect x="44" y="35" width="9" height="3" fill="#fff" opacity=".6"/></g>
 <path d="${spark(55,10,3.6)}" fill="#FFE27A"/><path d="${spark(7,40,2.4)}" fill="#FFF3C4"/></svg>`}

G.H26ART={ver:'2026-12-03',NEWCR,NEWSAMPLE,GIFTK26,PICS,DEMO,mini,colGift};
G.G25ART=G.G25ART||{};
PICS.forEach(P=>{if(!G.G25ART[P.id])G.G25ART[P.id]=size=>colGift(P,size)});
// 接進 COL25（n25d 的 setup 在 setTimeout 0 才跑，這時還來得及；它會一起處理分類、鎖、「新」、收集冊、G25SEE.color）
try{const C25=G.COL25;if(C25&&Array.isArray(C25.PICS)){PICS.forEach(P=>{if(!C25.PICS.some(Q=>Q.id===P.id))C25.PICS.push(P)});if(C25.DEMO)Object.assign(C25.DEMO,DEMO)}}catch(e){console.log('n26e col',e)}
})(window);
/* ================= 2.6 我的家：接進遊戲（n26e_home.js 第二段）—— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/home26.txt。台詞：lines/H26.tsv（H26_；dev/lines_h26.py 從下面的台詞表產生）。
 * 1. 手作小工坊加 3 種：stars26 星座吊飾（cr26_stars）、hat26 生日派對帽（cr26_hat）、butterfly26 紙蝴蝶（cr26_butterfly）。
 *    照 n25e 的做法裝進 m9zj 的 CR／SAMPLE／ORDERC／台詞表；「拿到才能做」靠 patches/9p_home26.py 讓 avail 也認 cr26_。
 * 2. 浴室：bt26_* 5 樣浮在浴缸／放在浴缸邊（照 n25e 的 __H25tub，包一層），點了會跳一下（m9zr 的小鴨那種）＋噴水或冒泡、念一句。
 *    圖：ART26 的 window.G25TUB[id](x,y,s)；沒有就用 G25ART 縮小（再沒有是星星佔位）。
 * 3. 帶她去看：G25SEE.bath／craft 包一層，bt26_／cr26_ 自己處理，其他照原本。房間 rm26_*、塗色 col26_* 原本就支援。
 * 動畫只用移動、旋轉（物品）、淡入；角色不放大縮小。減少動態、流暢模式不噴水。語音只用 say()（沒錄音只出字幕）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
const A=window.H26ART;if(!A)return;
const NS='http://www.w3.org/2000/svg';
const n1=v=>Math.round(v*10)/10;
const sv2=()=>{try{save2()}catch(e){}};
const RMH=()=>{try{return !!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const LITE=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const has=id=>{try{return !!(window.G25&&typeof G25.has==='function'&&G25.has(id))}catch(e){return false}};

/*H26LINES*/
const T={
"n_stars26":"星座吊飾！","n_hat26":"生日派對帽！","n_butterfly26":"紙蝴蝶！",
"d_stars26":"星座吊飾輕輕搖，星星一閃一閃！","d_hat26":"戴上派對帽，一起來慶祝！","d_butterfly26":"紙蝴蝶拍拍翅膀，好像要飛起來了！",
"r_stars26":"這是我做的星座吊飾！","r_hat26":"這是我做的生日派對帽！","r_butterfly26":"這是我做的紙蝴蝶！",
"bt_watercan":"花灑下雨囉，嘩啦啦！","bt_rocket":"小火箭噴水，咻！","bt_egg":"恐龍蛋冒出好多泡泡！","bt_pigsponge":"小豬海綿，搓一搓！","bt_salmon":"小鮭魚噴水，噗！",
"bt_new_watercan":"浴缸邊多了小澆水壺花灑！洗澡的時候點點看！","bt_new_rocket":"浴缸裡多了火箭噴水玩具！洗澡的時候點點看！","bt_new_egg":"浴缸裡多了恐龍蛋泡澡球！洗澡的時候點點看！",
"bt_new_pigsponge":"浴缸裡多了小豬海綿！洗澡的時候點點看！","bt_new_salmon":"浴缸裡多了小鮭魚水槍！洗澡的時候點點看！",
"rm26_cart":"迷你購物車","rm26_rainbowjar":"彩虹實驗瓶","rm26_bins":"三色回收小桶","rm26_lamp":"社區小路燈","rm26_moonpillow":"月亮抱枕",
"rm26_penguin":"企鵝玩偶","rm26_kitchen":"小廚房玩具","rm26_lights":"市集小燈串","rm26_sloth":"樹懶吊床玩偶","rm26_campfire":"營火小夜燈"
};
/*H26END*/
const say26=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};

/* ---------- 一、手作小工坊 ---------- */
function crInstall(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR)return false;
  Object.keys(A.NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=A.NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=A.NEWSAMPLE[k]});
  const O=window.__H23ORD;if(Array.isArray(O))Object.keys(A.NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
  const TT=window.__H23T;if(TT&&typeof TT==='object')Object.keys(T).forEach(k=>{if(/^[ndr]_\w+26$/.test(k)&&!TT[k])TT[k]=T[k]});
  return Array.isArray(O)}catch(e){console.log('h26 cr',e);return false}}
const CROK=crInstall();
// 作品圖（64×64，跟 n25e 的 cr25 禮物圖同一種）
function craftArt(id,size){const k=A.GIFTK26[id];const sz=size?` width="${size}" height="${size}"`:'';let inner='';
 try{const H=window.__H23;const w=A.NEWSAMPLE[k],c=A.NEWCR[k];if(H&&H.workSVG&&w){const vb=c.vb,s=Math.min(56/vb[2],56/vb[3]),ww=n1(vb[2]*s),hh=n1(vb[3]*s);
   inner=H.workSVG(w,{vx:vb[0],vy:vb[1]}).replace(/^<svg viewBox="0 0 200 200"[^>]*>/,`<svg x="${n1(32-ww/2)}" y="${n1(58-hh)}" width="${ww}" height="${hh}" viewBox="${vb.join(' ')}" overflow="visible">`)}}catch(e){}
 if(!inner)inner=`<circle cx="32" cy="32" r="20" fill="#FFE27A"/>`;
 return `<svg viewBox="0 0 64 64"${sz} aria-hidden="true"><ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/>${inner}<g class="g22fx"><path d="M54 8 l1.4 3.2 3.2 1.4 -3.2 1.4 -1.4 3.2 -1.4 -3.2 -3.2 -1.4 3.2 -1.4Z" fill="#FFE27A"/><circle cx="9" cy="14" r="2" fill="#FFB3D1"/></g></svg>`}
try{const GA=window.G25ART=window.G25ART||{};Object.keys(A.GIFTK26).forEach(id=>{if(!GA[id])GA[id]=size=>craftArt(id,size)})}catch(e){}
function showCraftItem(id){try{const k=A.GIFTK26[id];if(!k||!has(id)||typeof SCREENS.craft23!=='function')return false;crInstall();
  try{V2.cr23last=k;sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('craft23');
  setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector(`.cr23opt[data-k="${k}"]`);if(b){const o=b.querySelector('.cr23new');if(o){o.textContent='新！';o.classList.add('fresh')}else b.insertAdjacentHTML('beforeend','<small class="cr23new fresh">新！</small>');try{b.scrollIntoView({block:'nearest',inline:'center'})}catch(_){}}
   say26('cr_new','n_'+k)},1400);return true}catch(e){console.log('h26 craft',e);return false}}
T.cr_new=T.cr_new||'手作小工坊有新的作品可以做了！';   // 跟 H25_cr_new 同一句（已在 H25.tsv，不另外錄）

/* ---------- 二、浴室 ---------- */
// [id, x, y（底部）, 縮放, 浮在水上？]（浴室 500×400 座標；浴缸 x85–415、水面 y≈244，小鴨 344、恐龍 112、小船 298、主角頭 236；花灑壺放在浴缸右邊的地上）
const BT26=[['bt26_salmon',158,246,.62,1],['bt26_pigsponge',212,248,.55,1],['bt26_egg',260,250,.5,1],['bt26_rocket',394,244,.6,1],['bt26_watercan',448,342,.85,0]];
const TK={bt26_watercan:'watercan',bt26_rocket:'rocket',bt26_egg:'egg',bt26_pigsponge:'pigsponge',bt26_salmon:'salmon'};
function nest(svg,x,y,w,h){const m=String(svg||'').match(/^\s*<svg\b([^>]*)>/i);if(!m)return '';const vb=(m[1].match(/viewBox="([^"]+)"/)||[0,'0 0 64 64'])[1];
 return String(svg).replace(/^\s*<svg\b[^>]*>/i,`<svg x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" viewBox="${vb}" preserveAspectRatio="xMidYMax meet" overflow="visible">`)}
function tubItems(o,fm){let d='';
 BT26.forEach(([id,x,y,s,fl])=>{if(!has(id))return;const yy=y-(fl&&o.hero?Math.round((fm||0)*6):0);let g='';
  try{const f=window.G25TUB&&G25TUB[id];if(typeof f==='function')g=String(f(x,n1(yy-13*s),s)||'')}catch(e){}   // ART26 的原點在玩具中間，底部＝y+13×s
  if(!g){let a='';try{a=window.G25&&G25.art?G25.art(id,64):''}catch(e){}const w=n1(76*s);g=nest(a,x-w/2,yy-w,w,w)}
  d+=`<g class="bt24duck h26tb" data-k="${id}">${g}</g>`});return d}
const _tub=window.__H25tub;
window.__H25tub=function(o,u,GEO,fm){let d='';try{d=typeof _tub==='function'?(_tub.apply(this,arguments)||''):''}catch(e){console.log('h26 tub0',e)}
 try{if(o&&o.floats)d+=tubItems(o,fm)}catch(e){console.log('h26 tub',e)}return d};
document.addEventListener('pointerdown',e=>{try{const g=e.target&&e.target.closest&&e.target.closest('.h26tb');if(!g)return;const id=g.dataset.k;const k=TK[id];if(!k)return;
 if(!RMH()){let b=null;try{b=g.getBBox()}catch(_){}if(b){const sp=document.createElementNS(NS,'g');sp.setAttribute('class','h25spray h26fx');
  const bub=k==='egg'||k==='pigsponge';const cx=b.x+b.width*(k==='salmon'?.15:k==='watercan'?.85:.5),cy=b.y+(bub?b.height*.2:0);
  sp.innerHTML=[[-9,0],[0,-5],[9,0],[-4,-3],[4,-3],[0,2]].slice(0,LITE()?3:6).map(([dx,dy],i)=>`<circle cx="${n1(cx+dx)}" cy="${n1(cy+dy)}" r="${bub?(i%2?3.5:5):(i%2?3:4)}" fill="${bub?'#FFFFFF':'#9FDBFF'}" opacity="${bub?.85:1}" style="animation-delay:${i*.06}s"/>`).join('');
  g.parentNode.appendChild(sp);setTimeout(()=>sp.remove(),1200)}}
 try{hush()}catch(_){}say([T['bt_'+k]])}catch(_){}},true);
function showBathItem(id){try{const k=TK[id];if(!k||!has(id)||typeof SCREENS.bath24!=='function')return false;
  try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}
  try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('bath24');
  setTimeout(()=>{if(S.screen!=='bath24')return;const b=document.querySelector('.bt24opt[data-k="bath"]');if(b){if(!b.querySelector('.bt24new'))b.insertAdjacentHTML('beforeend','<small class="bt24new">新！</small>');b.classList.add('h25pulse')}
   say26('bt_new_'+k)},1400);return true}catch(e){console.log('h26 bath',e);return false}}

/* ---------- 三、帶她去看（包一層） ---------- */
const SEE=window.G25SEE=window.G25SEE||{};
const _b=SEE.bath,_c=SEE.craft;
SEE.bath=function(id){if(/^bt26_/.test(String(id)))return showBathItem(id);return typeof _b==='function'?_b.apply(this,arguments):false};
SEE.craft=function(id){if(/^cr26_/.test(String(id)))return showCraftItem(id);return typeof _c==='function'?_c.apply(this,arguments):false};
try{if(window.H25&&typeof H25.show==='function'){const _s=H25.show;H25.show=function(id){id=String(id||'');if(/^bt26_/.test(id))return showBathItem(id);if(/^cr26_/.test(id))return showCraftItem(id);
  if(/^rm26_/.test(id))return H25.showRoomItem(id);if(/^col26_/.test(id))return H25.showColorPage(id);return _s.apply(this,arguments)};SEE.show=H25.show}}catch(e){}
window.H26={showBathItem,showCraftItem,craftOK:()=>CROK,BT26,T,ver:'2026-12-03'};
}catch(e){console.log('n26e_home',e)}}).toString()+')()')})();
