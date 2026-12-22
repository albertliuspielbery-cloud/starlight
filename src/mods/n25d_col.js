/* ===================== 2.5 塗色本新頁 9 張（COL25）—— 星光工作室 Starlight Studio 2026-12-03（著作權與 IP 屬於星光工作室） =====================
 * 格式照第七～九季塗色頁（m8tb_s9art.js 的 S51.PICS）：畫紙 200×200；r＝可以塗的區塊（後面的蓋住前面的）；deco43＝畫在線上面、不能塗的裝飾；lw43＝5。
 * 每一塊都要放得進直徑 20 的圓（C43.analyze 量；長條例外：直徑 12 以上、面積 700 以上），不會被合併。
 * col25_1/2/4/10/18/19/20：小客人禮物（G25.has(id) 才打開，塗色本「我的家禮物」分類）
 * col25_9：完成第 9 章打開（好吃的）；col25_camel：有小駱駝寵物才打開（動物朋友的「我的寵物」那一排）
 * 這一段只畫圖，掛在 window.COL25；接進遊戲在後面的 __ev 外殼。 */
(function(G){
'use strict';
const INK='#3A2A5C';
const C=(t,a)=>[t,a];
const n1=v=>Math.round(v*10)/10;
const dl=(d,w=2.5)=>`<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
const hi=(x,y,r=1.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>`;
const eye=(x,y,r=3)=>dot(x,y,r)+hi(x+r*.35,y-r*.35,r*.42);
const cheek=(x,y,rx=5,ry=3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FF9FC0" opacity=".75"/>`;
// 圓角五角星（外半徑 R、內半徑 R*k）
function star5(cx,cy,R,k=.58,rot=0){let p=[];for(let i=0;i<10;i++){const r=i%2?R*k:R,a=(rot-90+i*36)*Math.PI/180;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}
 return 'M'+p.map(([x,y])=>n1(x)+' '+n1(y)).join(' L')+'Z'}
// 小亮點（四角星，裝飾用）
const spark=(x,y,r)=>`M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z`;
const sp=(x,y,r=4,c='#FFFFFF')=>`<path d="${spark(x,y,r)}" fill="${c}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
const tw=(x,y,r=4)=>dl(`M${x} ${y-r} V${y+r} M${x-r} ${y} H${x+r}`,2);
const grass=(x,y)=>dl(`M${x-5} ${y} Q${x-4} ${y-6} ${x-6} ${y-9} M${x} ${y} Q${x} ${y-7} ${x+1} ${y-11} M${x+5} ${y} Q${x+5} ${y-6} ${x+7} ${y-8}`,2);
const pics=[];

/* ---------- 1. 星光森林（第 1 章）：蘑菇小屋、彎彎小路、守門貓頭鷹、發光蝴蝶、月亮星星、兩棵大樹 ---------- */
pics.push({id:'col25_1',n:'星光森林',ch:1,g25:1,lv47:3,r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('circle','cx="30" cy="30" r="17"'),
 C('path',`d="${star5(168,32,24,.6)}"`),
 C('path','d="M0 126 Q50 106 100 120 Q150 104 200 122 V200 H0Z"'),
 C('rect','x="17" y="96" width="28" height="62" rx="4"'),
 C('path','d="M0 108 Q-4 82 12 74 Q14 52 34 52 Q54 50 58 70 Q72 82 62 100 Q52 114 32 110 Q14 116 0 108Z"'),
 C('rect','x="160" y="92" width="28" height="62" rx="4"'),
 C('path','d="M146 92 Q138 72 154 62 Q160 44 180 46 Q200 44 204 62 V102 Q190 112 174 104 Q156 108 146 92Z"'),
 C('path','d="M0 150 Q50 140 100 148 Q150 138 200 150 V200 H0Z"'),
 C('path','d="M82 200 Q88 178 106 168 Q118 160 114 150 H140 Q148 166 128 180 Q112 190 116 200Z"'),
 C('path','d="M70 106 H164 L160 154 Q115 160 74 154Z"'),
 C('path','d="M104 154 V134 Q104 120 118 120 Q132 120 132 134 V154Z"'),
 C('circle','cx="148" cy="134" r="13"'),
 C('path','d="M56 112 Q58 58 113 56 Q168 58 170 112 Q113 126 56 112Z"'),
 C('circle','cx="114" cy="80" r="15"'),
 C('circle','cx="78" cy="98" r="13"'),
 C('circle','cx="150" cy="96" r="13"'),
 C('path','d="M38 172 Q36 150 46 144 L42 130 L56 138 Q62 136 68 138 L82 130 L78 144 Q88 150 86 172 Q86 198 62 198 Q38 198 38 172Z"'),
 C('ellipse','cx="62" cy="179" rx="14" ry="15"'),
 C('ellipse','cx="86" cy="30" rx="15" ry="16"'),
 C('ellipse','cx="116" cy="30" rx="15" ry="16"'),
 C('path','d="M152 200 Q146 178 162 172 Q166 158 182 162 Q200 158 204 174 V200Z"')],
 deco43:()=>
  `<g transform="translate(18 8)"><circle cx="36" cy="146" r="7" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2"/><circle cx="52" cy="146" r="7" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2"/>`+eye(37,146,3)+eye(51,146,3)
  +`<path d="M41 153 L47 153 L44 158Z" fill="#FFB84D" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`+dl('M24 160 Q30 172 28 182 M64 160 Q58 172 60 182',2)+dl('M38 166 q3 3 6 0 q3 3 6 0 M38 175 q3 3 6 0 q3 3 6 0',1.6)+`</g>`
  +dl('M148 121 V147 M135 134 H161',2)+dot(126,140,2.4)
  +`<ellipse cx="101" cy="30" rx="3.4" ry="13" fill="${INK}"/>`+dl('M100 18 Q96 10 92 8 M102 18 Q106 10 110 8',2)+dot(92,8,2)+dot(110,8,2)
  +dl('M24 68 Q30 62 38 62 M164 62 Q170 56 178 58',2.4)+dl('M28 112 V140 M34 122 L38 128 M172 108 V140 M176 118 L180 124',1.6)
  +dl('M64 104 Q60 88 70 76',2.4)
  +[[30,150],[150,138],[176,160],[10,140],[98,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#FFF3A0" stroke="${INK}" stroke-width="1.4"/>`).join('')
  +sp(58,20,5)+sp(140,62,4)+sp(196,10,3.5)+sp(8,64,3.5)
  +grass(74,186)+grass(140,190)+grass(184,148)
},

/* ---------- 2. 月亮湖小鎮（第 2 章）：湖邊的鐘塔、兩間小房子、湖邊路燈、小鴨、月亮和湖裡的倒影 ---------- */
{id:'col25_2',n:'月亮湖小鎮',ch:2,g25:1,lv47:2,r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('circle','cx="168" cy="32" r="19"'),
 C('path','d="M16 44 Q12 30 26 30 Q30 18 44 20 Q56 16 62 28 Q76 28 74 42 Q74 50 64 50 H24 Q14 50 16 44Z"'),
 C('path','d="M0 110 Q40 86 80 102 Q120 84 160 100 Q184 90 200 98 V140 H0Z"'),
 C('rect','x="10" y="90" width="52" height="46" rx="3"'),
 C('path','d="M2 94 L36 60 L70 94Z"'),
 C('rect','x="80" y="58" width="42" height="78" rx="3"'),
 C('path','d="M74 62 L101 24 L128 62Z"'),
 C('circle','cx="101" cy="86" r="14.5"'),
 C('rect','x="142" y="92" width="52" height="44" rx="3"'),
 C('path','d="M134 96 L168 64 L202 96Z"'),
 C('circle','cx="131" cy="96" r="13"'),
 C('path','d="M0 132 H200 V174 Q150 184 100 176 Q50 186 0 174Z"'),
 C('ellipse','cx="166" cy="150" rx="21" ry="13.5"'),
 C('ellipse','cx="64" cy="158" rx="25" ry="14.5"'),
 C('circle','cx="42" cy="140" r="13.5"'),
 C('path','d="M0 174 Q50 186 100 176 Q150 184 200 174 V200 H0Z"'),
 C('path','d="M140 200 Q138 182 156 182 Q162 168 178 172 Q198 168 204 184 V200Z"')],
 deco43:()=>
  dl('M131 109 V134',3)+dl('M125 134 H137',3)+dl('M124 92 Q131 86 138 92',1.6)
  +dl('M101 86 V77 M101 86 L108 90',2.6)+dot(101,86,2.2)+dl('M101 72 V74 M101 98 V100 M87 86 H89 M113 86 H115',1.6)
  +`<path d="M94 136 V118 Q94 110 101 110 Q108 110 108 118 V136" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2"/>`
  +[[20,100],[42,100],[150,104],[172,104]].map(([x,y])=>`<rect x="${x}" y="${y}" width="12" height="12" rx="2" fill="#FFE79A" stroke="${INK}" stroke-width="2"/>`+dl(`M${x+6} ${y} V${y+12} M${x} ${y+6} H${x+12}`,1.4)).join('')
  +`<path d="M30 136 V122 Q30 116 36 116 Q42 116 42 122 V136" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`+`<path d="M180 136 V124 Q180 118 186 118 Q192 118 192 124 V136" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`
  +eye(38,138,2.6)+`<path d="M28 141 L20 144 L28 147Z" fill="#FFB84D" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`+cheek(45,145,3.4,2.2)
  +dl('M58 154 Q66 148 76 154',2)+dl('M86 150 L92 146',2)
  +dl('M150 150 q4 -3 8 0 M166 158 q4 -3 8 0 M20 166 q4 -3 8 0 M110 152 q4 -3 8 0 M128 166 q4 -3 8 0',1.6)
  +dl('M160 24 Q166 20 172 22',2)+sp(124,14,4)+sp(196,62,3.5)+sp(90,12,3)+sp(6,70,3)
  +grass(30,190)+grass(110,192)
},

/* ---------- 3. 魔法博物館（第 4 章）：大柱子、拱形天空之窗（月亮）、牆上的畫、恐龍展台、恐龍蛋、形狀積木（三角形、正方形、圓形） ---------- */
{id:'col25_4',n:'魔法博物館',ch:4,g25:1,lv47:2,r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('path','d="M0 152 H200 V200 H0Z"'),
 C('path','d="M2 20 H46 V34 H40 V140 H46 V154 H2 V140 H8 V34 H2Z"'),
 C('path','d="M56 104 V48 Q56 18 84 18 Q112 18 112 48 V104Z"'),
 C('circle','cx="84" cy="52" r="15"'),
 C('rect','x="150" y="14" width="44" height="42" rx="3"'),
 C('rect','x="108" y="124" width="88" height="30" rx="4"'),
 C('path','d="M118 126 Q114 100 136 92 Q158 86 176 98 Q188 106 198 96 Q202 112 190 120 Q184 124 182 126 V134 Q182 140 176 140 H170 Q164 140 164 134 V128 H140 V134 Q140 140 134 140 H128 Q122 140 122 134 V128 Q118 128 118 126Z"'),
 C('path','d="M120 106 Q112 86 112 66 L140 60 Q142 82 150 96Z"'),
 C('ellipse','cx="118" cy="56" rx="21" ry="15"'),
 C('circle','cx="162" cy="108" r="13.2"'),
 C('rect','x="12" y="160" width="30" height="30" rx="3"'),
 C('path','d="M48 190 L70 152 L92 190Z"'),
 C('circle','cx="116" cy="176" r="16"'),
 C('ellipse','cx="170" cy="176" rx="15" ry="18"')],
 deco43:()=>
  dl('M8 48 H40 M8 128 H40',2)+dl('M16 56 V120 M24 56 V120 M32 56 V120',1.6)
  +dl('M84 18 V104 M56 76 H112',2)+sp(66,34,3.5)+sp(102,90,3.5)+sp(68,92,3)+dl('M78 44 Q84 40 90 44',1.6)
  +`<rect x="156" y="20" width="32" height="30" rx="2" fill="none" stroke="${INK}" stroke-width="1.6"/>`+`<circle cx="180" cy="29" r="4" fill="#FFE27A" stroke="${INK}" stroke-width="1.4"/>`+dl('M157 48 Q166 36 174 44 Q180 38 187 46',1.6)
  +eye(110,52,2.8)+cheek(110,62,3.6,2.2)+dl('M98 60 Q102 64 108 63',1.8)+dot(101,55,1.4)
  +`<g fill="#FFFFFF" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"><path d="M140 92 L146 82 L152 90Z"/><path d="M156 88 L163 79 L168 89Z"/><path d="M172 94 L181 87 L181 99Z"/></g>`
  +dl('M114 140 H190',1.6)+sp(152,146,4,'#FFE79A')
  +dl('M22 175 H32 M27 170 V180',2)+dl('M60 178 H80',2)+dl('M108 168 Q116 162 124 168',1.6)
  +dl('M162 168 L168 174 L174 166 L180 174',1.8)
},

/* ---------- 4. 糖果王國（第 9 章）：餅乾小屋（屋頂軟糖）、棉花糖雲、太陽、棒棒糖、拐杖糖、杯子蛋糕、包裝糖果、巧克力地面 ---------- */
{id:'col25_9',n:'糖果王國',ch:9,lv47:2,cat47:'food',r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('path','d="M146 32 Q142 16 158 14 Q166 2 180 6 Q196 4 198 20 Q208 30 196 40 H154 Q144 40 146 32Z"'),
 C('circle','cx="104" cy="22" r="15"'),
 C('path','d="M0 136 Q30 116 60 130 Q100 112 140 128 Q170 116 200 130 V200 H0Z"'),
 C('rect','x="66" y="98" width="76" height="66" rx="4"'),
 C('path','d="M58 102 L104 62 L150 102Z"'),
 C('path','d="M89 72 Q89 44 104 44 Q119 44 119 72Z"'),
 C('path','d="M98 164 V138 Q98 124 111 124 Q124 124 124 138 V164Z"'),
 C('circle','cx="82" cy="120" r="13.5"'),
 C('circle','cx="34" cy="58" r="21"'),
 C('path','d="M168 172 V112 A6 6 0 0 0 156 112 V126 A10 10 0 0 1 136 126 V112 A26 26 0 0 1 188 112 V172Z"'),
 C('path','d="M0 170 Q100 158 200 170 V200 H0Z"'),
 C('path','d="M12 154 H60 L54 190 H18Z"'),
 C('path','d="M8 156 Q4 140 18 136 Q22 120 36 122 Q52 118 56 134 Q68 140 64 156Z"'),
 C('circle','cx="38" cy="114" r="13.5"'),
 C('ellipse','cx="112" cy="184" rx="20" ry="13.5"')],
 deco43:()=>
  dl('M34 80 V150',3.2)
  +`<path d="M34 46 Q46 46 46 58 Q46 70 34 70 Q24 70 24 60 Q24 52 32 52 Q38 52 38 58" fill="none" stroke="${INK}" stroke-width="2"/>`+hi(26,48,2.4)
  +dl('M58 102 Q66 110 74 102 Q82 110 90 102 Q98 110 106 102 Q114 110 122 102 Q130 110 138 102 Q144 108 150 102',2)
  +[[80,92],[128,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>`).join('')+hi(98,54,2.2)
  +dl('M76 120 H88 M82 114 V126',1.8)+dot(118,146,2.2)
  +dl('M168 154 L188 140 M168 136 L188 122 M162 108 L176 96 M144 108 L150 92',3)
  +dl('M22 160 L26 186 M36 160 V188 M50 160 L46 186',1.6)
  +dl('M34 104 Q38 98 44 96',2)+dl('M28 134 q4 -4 8 0 q4 -4 8 0',1.6)
  +`<path d="M92 184 L80 176 V192Z M132 184 L144 176 V192Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`+dl('M104 176 L110 192 M116 176 L122 192',1.6)
  +`<circle cx="74" cy="150" r="3" fill="#FF9FC0"/><circle cx="134" cy="148" r="3" fill="#9FD8FF"/><circle cx="134" cy="114" r="3" fill="#FFE27A"/>`
  +dl('M104 2 V5 M124 22 H127 M118 8 L120 6 M84 22 H81 M90 8 L88 6',2)
  +sp(70,30,3.5)+sp(10,96,3)+sp(132,50,3)+dl('M8 190 q6 -4 12 0 M150 192 q6 -4 12 0',1.6)
},

/* ---------- 5. 星空神殿（第 10 章）：雲上的神殿（三根柱子、屋頂、兩層階梯）、最後一顆星星寶石、土星、月亮、流星、雲 ---------- */
{id:'col25_10',n:'星空神殿',ch:10,g25:1,lv47:2,r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('circle','cx="34" cy="36" r="20"'),
 C('circle','cx="170" cy="30" r="17"'),
 C('path',`d="${star5(100,36,26,.6)}"`),
 C('path',`d="${star5(164,80,21.5,.62,14)}"`),
 C('path','d="M6 84 Q4 70 18 70 Q22 58 36 62 Q50 60 50 74 Q58 78 54 88 H14 Q4 88 6 84Z"'),
 C('path','d="M26 98 L100 62 L174 98Z"'),
 C('rect','x="28" y="96" width="144" height="18" rx="3"'),
 C('rect','x="44" y="114" width="27" height="46"'),
 C('rect','x="87" y="114" width="27" height="46"'),
 C('rect','x="130" y="114" width="27" height="46"'),
 C('rect','x="26" y="158" width="148" height="24" rx="3"'),
 C('rect','x="14" y="178" width="172" height="26" rx="3"'),
 C('path','d="M-6 204 Q-8 178 12 178 Q18 162 36 168 Q50 164 52 180 Q64 184 60 204Z"'),
 C('path','d="M206 204 Q208 178 188 178 Q182 162 164 168 Q150 164 148 180 Q136 184 140 204Z"')],
 deco43:()=>
  dl('M4 42 Q2 50 10 50 Q30 48 64 30 Q70 24 62 22',2.4)+dl('M24 28 Q30 24 36 26',1.8)
  +dl('M162 22 Q168 18 174 20',1.8)+`<circle cx="176" cy="36" r="3" fill="none" stroke="${INK}" stroke-width="1.6"/>`
  +hi(92,28,2.4)
  +dl('M148 88 L126 100 M148 96 L132 106 M152 76 L132 82',2)
  +dl('M50 120 V154 M57 120 V154 M64 120 V154 M93 120 V154 M100 120 V154 M107 120 V154 M136 120 V154 M143 120 V154 M150 120 V154',1.4)
  +`<circle cx="100" cy="84" r="7" fill="#FFF3A0" stroke="${INK}" stroke-width="2"/>`+dl('M40 105 H160',1.4)
  +sp(188,108,4)+sp(70,14,3.5)+sp(132,10,3)+sp(14,138,3)+sp(186,140,3)+sp(124,58,3)+sp(70,56,3)
},

/* ---------- 6. 開心農場（第 18 章）：紅色穀倉、乳牛、母雞和兩顆蛋、蘋果樹、太陽、雲、小山 ---------- */
{id:'col25_18',n:'開心農場',ch:18,g25:1,lv47:2,r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('circle','cx="174" cy="28" r="17"'),
 C('path','d="M16 34 Q12 20 26 20 Q30 8 44 10 Q56 6 62 18 Q76 18 74 32 Q74 40 64 40 H24 Q14 40 16 34Z"'),
 C('path','d="M0 104 Q50 78 100 96 Q150 76 200 98 V140 H0Z"'),
 C('rect','x="80" y="66" width="26" height="60" rx="4"'),
 C('path','d="M60 62 Q54 42 70 34 Q74 14 94 16 Q114 14 118 34 Q132 44 124 62 Q116 78 94 74 Q72 80 60 62Z"'),
 C('path','d="M0 128 Q100 116 200 128 V200 H0Z"'),
 C('rect','x="122" y="86" width="64" height="58" rx="3"'),
 C('path','d="M112 90 L154 50 L196 90Z"'),
 C('rect','x="138" y="112" width="32" height="32" rx="2"'),
 C('path','d="M40 136 Q40 120 58 120 H104 Q120 120 120 136 V158 Q120 166 112 166 V186 H98 V166 H62 V186 H48 V166 Q40 166 40 158Z"'),
 C('circle','cx="92" cy="143" r="14"'),
 C('path','d="M14 110 Q8 98 18 94 Q28 90 32 100 Q40 90 50 94 Q58 100 52 110 Q56 122 50 134 Q44 146 32 146 Q20 146 14 134 Q8 122 14 110Z"'),
 C('ellipse','cx="32" cy="146" rx="18" ry="13.5"'),
 C('path','d="M148 168 Q146 150 162 148 Q164 136 176 138 Q186 140 184 152 Q196 158 192 172 Q186 186 166 186 Q150 186 148 168Z"'),
 C('ellipse','cx="132" cy="182" rx="13" ry="15"'),
 C('ellipse','cx="104" cy="190" rx="13" ry="14"')],
 deco43:()=>
  dl('M138 112 L170 144 M170 112 L138 144',2.2)+`<circle cx="154" cy="74" r="8" fill="#FFFFFF" stroke="${INK}" stroke-width="2.2"/>`+dl('M154 66 V82 M146 74 H162',1.4)+dl('M128 100 H180',1.4)
  +[[74,40],[100,28],[110,54],[84,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.6" fill="#FF6F7F" stroke="${INK}" stroke-width="1.8"/>`).join('')
  +eye(25,118,2.8)+eye(39,118,2.8)+`<ellipse cx="26" cy="148" rx="2.4" ry="3" fill="${INK}"/><ellipse cx="38" cy="148" rx="2.4" ry="3" fill="${INK}"/>`+cheek(18,130,3.6,2.2)+cheek(46,130,3.6,2.2)
  +`<path d="M20 96 Q14 86 18 82 Q22 86 24 94Z M44 96 Q50 86 46 82 Q42 86 40 94Z" fill="#FFF3DE" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  +dl('M120 140 Q130 142 128 152',2.2)+dot(128,154,2.6)
  +dl('M58 136 Q64 130 70 136',1.6)+dl('M86 84 L84 96 M98 82 L100 94',1.6)
  +eye(176,152,2.6)+`<path d="M186 156 L194 158 L186 162Z" fill="#FFB84D" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  +`<path d="M168 140 Q170 132 174 136 Q176 128 180 134 Q184 130 184 138" fill="#FF6F7F" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  +dl('M156 166 Q164 160 172 168',2)+cheek(180,162,3,2)+dl('M164 186 V194 M172 186 V194',2)
  +dl('M168 20 Q172 16 178 18',1.8)+dl('M174 4 V8 M194 28 H198 M188 12 L191 9 M156 28 H152 M160 12 L157 9',2)
  +grass(10,180)+grass(130,160)+grass(196,140)+dl('M8 120 Q12 112 8 106',1.6)
},

/* ---------- 7. 節日和家人（第 19 章）：中秋夜，兔子媽媽和小兔子一起賞月，三盞燈籠、月餅、柚子 ---------- */
{id:'col25_19',n:'節日和家人',ch:19,g25:1,lv47:2,r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('circle','cx="160" cy="52" r="28"'),
 C('path','d="M114 76 Q110 62 124 62 Q128 48 144 52 Q160 48 162 64 Q172 68 168 80 H122 Q112 82 114 76Z"'),
 C('ellipse','cx="24" cy="44" rx="18" ry="16"'),
 C('ellipse','cx="66" cy="54" rx="18" ry="16"'),
 C('ellipse','cx="106" cy="40" rx="18" ry="16"'),
 C('path','d="M0 144 Q100 128 200 144 V200 H0Z"'),
 C('rect','x="92" y="126" width="104" height="22" rx="4"'),
 C('path','d="M98 146 H190 L182 178 H106Z"'),
 C('ellipse','cx="118" cy="112" rx="18" ry="14"'),
 C('circle','cx="166" cy="106" r="20"'),
 C('path','d="M22 112 Q16 86 22 82 Q28 82 30 102 Q32 86 38 86 Q44 88 40 108 Q50 116 48 128 Q46 142 34 142 Q20 142 18 128 Q16 118 22 112Z"'),
 C('ellipse','cx="34" cy="168" rx="26" ry="28"'),
 C('path','d="M64 150 Q58 128 65 126 Q71 126 72 142 Q74 130 80 131 Q86 133 82 150 Q90 156 88 166 Q86 178 74 178 Q60 178 58 166 Q58 156 64 150Z"'),
 C('ellipse','cx="74" cy="190" rx="18" ry="13.5"'),
 C('path','d="M150 204 Q148 184 164 182 Q170 170 184 174 Q202 170 204 186 V204Z"')],
 deco43:()=>
  dl('M0 14 Q60 34 130 18',2)+dl('M24 28 V22 M66 38 V30 M106 24 V20',2)
  +[[24,44],[66,54],[106,40]].map(([x,y])=>`<rect x="${x-9}" y="${y-19}" width="18" height="6" rx="2" fill="#FFD24D" stroke="${INK}" stroke-width="1.8"/><rect x="${x-9}" y="${y+13}" width="18" height="6" rx="2" fill="#FFD24D" stroke="${INK}" stroke-width="1.8"/>`+dl(`M${x} ${y+19} V${y+28} M${x-3} ${y+28} H${x+3}`,2)+dl(`M${x-8} ${y-6} Q${x} ${y-10} ${x+8} ${y-6} M${x-8} ${y+6} Q${x} ${y+10} ${x+8} ${y+6} M${x} ${y-14} V${y+14}`,1.4)).join('')
  +`<circle cx="150" cy="44" r="5" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="174" cy="40" r="3" fill="none" stroke="${INK}" stroke-width="1.6"/>`
  +`<ellipse cx="118" cy="110" rx="10" ry="7" fill="none" stroke="${INK}" stroke-width="1.6"/>`+[[-6,0],[6,0],[0,-4],[0,4]].map(([dx,dy])=>`<circle cx="${118+dx}" cy="${110+dy}" r="1.6" fill="${INK}"/>`).join('')
  +`<ellipse cx="118" cy="126" rx="26" ry="3.4" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>`
  +`<path d="M166 86 Q172 76 182 78 Q178 88 166 86Z" fill="#8ED36A" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`+dl('M154 100 Q156 94 162 92',1.8)
  +dl('M114 156 Q144 164 174 156',1.6)
  +eye(28,118,2.6)+eye(42,118,2.6)+`<path d="M33 124 L37 124 L35 127Z" fill="${INK}"/>`+cheek(22,126,3.4,2.2)+cheek(46,126,3.4,2.2)+dl('M30 130 Q35 133 40 130',1.8)
  +dl('M26 98 Q26 92 28 88 M38 100 Q38 94 37 92',1.6)
  +eye(69,154,2.2)+eye(79,154,2.2)+cheek(65,160,2.8,1.8)+cheek(83,160,2.8,1.8)+dl('M71 163 Q74 165 77 163',1.6)+dl('M67 140 Q67 134 66 130 M77 142 Q78 137 79 134',1.4)
  +dl('M48 160 Q58 168 62 180',2)+dl('M20 190 Q34 196 48 190',1.6)
  +sp(140,16,3.5)+sp(194,96,3.5)+sp(86,90,3)+sp(134,90,3)
},

/* ---------- 8. 星光運動會（第 20 章）：氣球拱門、頒獎台（一二三名）、獎盃、獎牌、太陽、草地、跑道 ---------- */
{id:'col25_20',n:'星光運動會',ch:20,g25:1,lv47:3,r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('circle','cx="24" cy="22" r="15"'),
 C('path','d="M0 120 Q100 108 200 120 V200 H0Z"'),
 C('circle','cx="20" cy="110" r="15"'),
 C('circle','cx="30" cy="74" r="15"'),
 C('circle','cx="58" cy="46" r="15"'),
 C('circle','cx="100" cy="34" r="15"'),
 C('circle','cx="142" cy="46" r="15"'),
 C('circle','cx="170" cy="74" r="15"'),
 C('circle','cx="180" cy="110" r="15"'),
 C('rect','x="76" y="88" width="48" height="50" rx="3"'),
 C('rect','x="36" y="104" width="42" height="34" rx="3"'),
 C('rect','x="122" y="110" width="42" height="28" rx="3"'),
 C('path','d="M86 54 H114 Q116 78 100 80 Q84 78 86 54Z"'),
 C('circle','cx="57" cy="86" r="13"'),
 C('path','d="M0 146 Q100 132 200 146 V170 Q100 156 0 170Z"'),
 C('path','d="M0 170 Q100 156 200 170 V200 H0Z"'),
 C('circle','cx="174" cy="176" r="15"')],
 deco43:()=>
  dl('M100 80 V86 M90 88 H110',2.6)+`<path d="M86 60 Q74 60 76 68 Q78 74 86 72 M114 60 Q126 60 124 68 Q122 74 114 72" fill="none" stroke="${INK}" stroke-width="2.4"/>`+`<path d="${star5(100,66,6,.5)}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>`
  +dl('M50 76 L44 62 M64 76 L70 62',2.4)+`<path d="${star5(57,86,5,.5)}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>`
  +`<path d="${star5(100,106,7,.5)}" fill="#FFE27A" stroke="${INK}" stroke-width="1.6"/>`
  +[50,64].map(x=>`<path d="${star5(x,120,5,.5)}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>`).join('')
  +[130,143,156].map(x=>`<path d="${star5(x,124,4.4,.5)}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.4"/>`).join('')
  +[[20,110],[30,74],[58,46],[100,34],[142,46],[170,74],[180,110]].map(([x,y])=>dl(`M${x-7} ${y-4} Q${x-6} ${y-9} ${x-1} ${y-10}`,2)).join('')
  +dl('M14 160 L30 158 M60 154 L80 152 M120 152 L140 154 M170 158 L186 160',2.4)+dl('M0 184 H200',1.2)
  +dl('M162 168 Q174 176 186 168 M162 184 Q174 176 186 184',2)+`<circle cx="174" cy="176" r="4" fill="${INK}"/>`
  +dl('M24 4 V2 M44 22 H46 M38 8 L40 6 M6 8 L4 6',2)
  +sp(122,16,3.5)+sp(78,18,3)+sp(190,40,3)+grass(12,138)+grass(188,136)
},

/* ---------- 9. 我的小駱駝（第 54 章寵物）：綠洲旁邊坐著的小駱駝（圍巾、背上的毯子）、椰子樹、水池、沙丘、太陽 ---------- */
{id:'col25_camel',n:'我的小駱駝',petKind:'camel9',lv47:2,r:[
 C('rect','x="0" y="0" width="200" height="200"'),
 C('circle','cx="168" cy="28" r="17"'),
 C('path','d="M0 118 Q50 96 100 112 Q150 94 200 110 V200 H0Z"'),
 C('path','d="M24 62 H42 L46 160 H20Z"'),
 C('ellipse','cx="14" cy="62" rx="30" ry="14" transform="rotate(25 14 62)"'),
 C('ellipse','cx="54" cy="44" rx="30" ry="14" transform="rotate(-30 54 44)"'),
 C('ellipse','cx="62" cy="72" rx="28" ry="14" transform="rotate(28 62 72)"'),
 C('path','d="M0 150 Q60 134 120 146 Q160 138 200 148 V200 H0Z"'),
 C('ellipse','cx="40" cy="176" rx="34" ry="14"'),
 C('path','d="M98 134 Q100 98 124 98 Q148 98 148 134Z"'),
 C('path','d="M70 170 Q66 140 92 128 Q120 118 150 126 Q174 134 174 160 Q174 180 152 180 H86 Q70 180 70 170Z"'),
 C('path','d="M88 140 Q120 128 150 140 L146 164 Q118 172 92 164Z"'),
 C('path','d="M146 142 Q158 120 152 94 L180 90 Q188 124 172 148Z"'),
 C('ellipse','cx="168" cy="78" rx="22" ry="18"'),
 C('ellipse','cx="185" cy="90" rx="14" ry="13"'),
 C('path','d="M144 118 Q164 128 184 116 L188 142 Q166 154 142 144Z"')],
 deco43:()=>
  eye(164,76,3)+dl('M158 70 L156 67 M163 68 L162 64 M168 69 L169 65',1.6)
  +`<ellipse cx="152" cy="66" rx="4.5" ry="8" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8" transform="rotate(-50 152 66)"/>`
  +`<path d="M160 60 Q166 52 172 58 Q176 52 180 60" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`
  +dot(192,86,1.8)+dl('M180 96 Q186 100 192 96',1.8)+cheek(172,88,3.6,2.2)
  +dl('M150 130 L156 144 M164 126 L170 140',1.6)+dl('M184 134 Q192 146 186 156 M188 140 L194 150',2)
  +dl('M100 146 Q120 140 140 146 M104 156 Q120 152 136 156',1.6)
  +dl('M70 150 Q60 152 62 162',2.4)+dl('M112 108 Q118 104 126 104',1.8)
  +dl('M96 180 Q100 170 112 172 M130 180 Q134 170 146 172',2)
  +dl('M24 80 H40 M24 98 H41 M23 116 H42 M22 134 H43',1.6)
  +`<circle cx="36" cy="64" r="4.5" fill="#A87A4A" stroke="${INK}" stroke-width="1.6"/><circle cx="28" cy="66" r="4.5" fill="#A87A4A" stroke="${INK}" stroke-width="1.6"/>`
  +dl('M24 176 q5 -3 10 0 M46 180 q5 -3 10 0',1.6)
  +dl('M168 4 V8 M188 28 H192 M144 28 H148 M184 12 L187 9 M152 12 L149 9',2)
  +sp(110,26,4)+sp(84,12,3)+dl('M180 192 q6 -4 12 0 M90 194 q6 -4 12 0',1.6)
});

/* 示範配色（樣張用；也給禮物小圖用）：每張一組，照 r 的順序 */
const DEMO={
 col25_1:['#3F4FA8','#FFF3A0','#FFD24D','#2F8F6A','#A87A4A','#3FB88A','#A87A4A','#6FD39A','#7FD07A','#F4D7A1','#FFF3DE','#B99CFF','#FFE79A','#FF4F6F','#FFFFFF','#FFFFFF','#FFFFFF','#A87A4A','#FFE3C4','#FF8FC8','#7FB8FF','#3FB88A'],
 col25_2:['#B9A8F0','#FFF3A0','#FFFFFF','#6FD39A','#FFE3F0','#FF8FC8','#FFF3DE','#7F6FE0','#FFFFFF','#E6F0FF','#3F8FE0','#FFE79A','#7FB8FF','#FFF3A0','#FFFFFF','#FFFFFF','#8ED36A','#FF8FC8'],
 col25_4:['#F4ECFF','#D6AE80','#FFF3DE','#3F4FA8','#FFF3A0','#BFE3FF','#B99CFF','#6FD39A','#6FD39A','#6FD39A','#FFD24D','#FF9A3C','#3FB8A0','#FF4F6F','#FFF3DE'],
 col25_9:['#BFE3FF','#FFE3F0','#FFD24D','#FFB8D6','#D9A066','#FF6F9F','#7FD07A','#FFFFFF','#9FD8FF','#FF9A3C','#FFFFFF','#8A5A3A','#7FB8FF','#FFF3DE','#FF4F6F','#B99CFF'],
 col25_10:['#3F3A8A','#FFB86B','#FFF3A0','#FFD24D','#FFE79A','#E9DFFF','#7F6FE0','#E9DFFF','#FFFFFF','#FFFFFF','#FFFFFF','#B99CFF','#9A7BF0','#FFFFFF','#FFFFFF'],
 col25_18:['#BFE3FF','#FFD24D','#FFFFFF','#8ED36A','#A87A4A','#3FB88A','#B8E68A','#FF4F6F','#A8323F','#FFF3DE','#FFFFFF','#3D3D4A','#FFFFFF','#FFB8D6','#FFFFFF','#FFF3DE','#FFE3C4'],
 col25_19:['#2F3A7A','#FFF3A0','#B9A8F0','#FF4F6F','#FF9A3C','#FF4F6F','#3FB88A','#A87A4A','#FF8FC8','#D9A066','#B8E68A','#FFFFFF','#FFB8D6','#FFFFFF','#B99CFF','#6FD39A'],
 col25_20:['#BFE3FF','#FFD24D','#8ED36A','#FF4F6F','#FF9A3C','#FFD24D','#6FD39A','#7FB8FF','#B99CFF','#FF8FC8','#FFD24D','#D7D2E6','#E0A060','#FFD24D','#FFD24D','#FF6F5A','#FF9A7A','#FFFFFF'],
 col25_camel:['#BFE3FF','#FFB84D','#F2D08A','#A87A4A','#3FB88A','#6FD39A','#3FB88A','#FFE0A0','#7FB8FF','#D9A066','#E8B878','#B99CFF','#E8B878','#E8B878','#F4D2A0','#FF6F9F']};

const PICS=pics.map(P=>{const o=Object.assign({},P,{lw43:5});o.deco43=P.deco43();return o});
// 禮物小圖（64×64）：一張塗好色的小畫紙，旁邊一支蠟筆。每次呼叫 id 都不一樣。
let U=0;
function mini(P){const cols=DEMO[P.id]||[];return P.r.map(([t,a],k)=>{const none=/fill="none"/.test(a);return `<${t} ${a} fill="${none?'none':(cols[k]||'#FFFFFF')}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`}).join('')+P.deco43}
function sheet(P){const u='c25g'+(++U)+'_';
 return `<defs><linearGradient id="${u}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3ECFF"/></linearGradient><linearGradient id="${u}k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFB8D6"/><stop offset="1" stop-color="#FF6F9F"/></linearGradient><clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs>
 <ellipse cx="33" cy="60" rx="24" ry="2.6" fill="#3A2A5A" opacity=".16"/>
 <g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${mini(P)}</svg></g>
 <rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9" transform="rotate(4 30 8)"/><path d="M13 13 Q12 30 14 50" stroke="#fff" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/></g>
 <g transform="rotate(38 50 46)"><rect x="44" y="30" width="9" height="26" rx="3" fill="url(#${u}k)"/><path d="M44 56 H53 L48.5 63Z" fill="#FFE0EC"/><path d="M47 60 L48.5 63 L50 60Z" fill="#FF6F9F"/><rect x="44" y="35" width="9" height="3" fill="#fff" opacity=".6"/></g>
 <path d="${spark(55,10,3.6)}" fill="#FFE27A"/><path d="${spark(7,40,2.4)}" fill="#FFF3C4"/>`}
G.G25ART=G.G25ART||{};
PICS.forEach(P=>{G.G25ART[P.id]=function(size){const s=+size>0?+size:64;return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true">${sheet(P)}</svg>`}});
G.COL25={ver:'2026-12-03',PICS,DEMO,ids:PICS.map(P=>P.id),mini};
})(window);

/* ===================== 2.5 塗色本新頁接進遊戲（COL25）—— 星光工作室 Starlight Studio 2026-12-03（著作權與 IP 屬於星光工作室） =====================
 * 1. 9 張接在塗色本所有圖的最後面（setTimeout 0，排在 m8tb 那 5 張之後；編號固定，塗過的顏色才對得上；以後的新圖要接在這 9 張後面）。
 * 0. 每張都有 g25:'col25_x'（＝禮物 id，HOME25 的 H25.showColorPage 用它找圖）、col25（同一個 id）、cat47（分類）。
 * 2. 小客人禮物 7 張（P.gift25）：G25.has(id) 才放進塗色本，放在新分類「我的家禮物」；沒有 G25（V25 還沒載入）一律不打開。
 *    沒拿到時，用 petKind 的「還沒有就拿掉卡片」那條路藏起來（一個永遠沒有的 key），拿到後 petKind 是空的、照一般圖顯示。
 *    col25_9：P.ch=9，完成第 9 章才能塗（照舊圖的章節鎖，卡片顯示「完成第九章」）；分類「好吃的」。
 *    col25_camel：petKind='camel9'，有小駱駝寵物才出現，在「動物朋友」的「我的寵物」那一排（跟其他寵物頁一樣不標「新」）。
 * 3. 「新」：G25.fresh(id) 的禮物頁、還沒打開過的第 9 章頁和小駱駝頁（借 c47 的 new47／V2.c47seen）；打開那一頁就 G25.seen(id)。
 * 4. window.G25SEE.color(id)：小客人送禮後「帶她去看」→ 打開塗色本「我的家禮物」，那張卡發光、捲到看得見。
 * 5. 收集冊「塗色作品」：還沒拿到的禮物頁、還沒有小駱駝時的小駱駝頁不列出來。
 * 6. 區塊分析：每一塊都放得進直徑 20 的圓（qa/v25/col25/an.py 量過），先填好 __C43FIX，不用現場算。
 * 台詞：lines/COL25.tsv（頁名、分類名；有錄音才念，沒錄好不出聲）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const C25=window.COL25;if(!C25||typeof SCREENS==='undefined'||typeof PICS==='undefined'||!SCREENS.coloring)return;
const NOPE='__col25_none';
const g25=f=>{try{return window.G25&&typeof G25[f]==='function'?G25[f].bind(G25):null}catch(e){return null}};
const has=id=>{try{const f=g25('has');return !!(f&&f(id))}catch(e){return false}};
const fresh=id=>{try{const f=g25('fresh');return !!(f&&f(id))}catch(e){return false}};
const seen=id=>{try{const f=g25('seen');if(f)f(id)}catch(e){}};
const CAT={id:'home25',n:'我的家禮物',c:'#FF6FA8',bg:'#FFEEF5',icon:8,ic:{}};
let IDX={};          // id → PICS 編號
let hl=null;         // G25SEE 帶過來時要發光的那張
function mk(Q){const P={n:Q.n,r:Q.r,deco43:Q.deco43,lw43:5,lv47:Q.lv47,col25:Q.id,g25:Q.id,occ:1};
 if(Q.g25){P.gift25=1;P.cat47='home25';Object.defineProperty(P,'petKind',{enumerable:true,configurable:true,get(){return has(Q.id)?undefined:NOPE}})}
 else{if(Q.cat47)P.cat47=Q.cat47;if(Q.ch)P.ch=Q.ch;if(Q.petKind){P.petKind=Q.petKind;P.cat47='animal'}}
 Object.defineProperty(P,'new47',{enumerable:true,configurable:true,get(){try{if(Q.g25)return fresh(Q.id);if(Q.ch)return S.chDone>=Q.ch}catch(e){}return false}});
 return P}
const anyG25=()=>C25.PICS.some(Q=>Q.g25&&has(Q.id));
function setup(){
 // 1. 接在最後面
 const add25=Q=>{let i=PICS.findIndex(x=>x&&x.col25===Q.id);if(i<0){PICS.push(mk(Q));i=PICS.length-1}IDX[Q.id]=i;
  try{if(window.__C43FIX&&window.C43&&C43.sigOf){const n=Q.r.filter(([t,a])=>!/fill="none"/.test(a)).length;window.__C43FIX[i]={sig:C43.sigOf(PICS[i].r),m:{},fl:[],h:[],n0:n,n1:n}}}catch(e){}};
 C25.PICS.forEach(add25);
 // 3.2 起新的塗色頁要排在所有舊頁後面（顏色用編號存，插在中間會讓以前塗的跑到別張）：呼叫 COL25.addLate(頁)
 C25.addLate=Q=>{if(!C25.PICS.some(x=>x.id===Q.id))C25.PICS.push(Q);add25(Q)};
 // 2. 分類「我的家禮物」（圖示用星光森林那張上色）
 try{const D=C25.DEMO.col25_1||[];D.forEach((c,k)=>CAT.ic[k]=c);CAT.icon=IDX.col25_1;
  if(Array.isArray(window.CATS47)&&!CATS47.some(x=>x.id==='home25'))CATS47.push(CAT)}catch(e){console.log('col25 cat',e)}
 try{const st=document.createElement('style');st.textContent=`
.c47tabs.c25n9{grid-template-columns:repeat(9,minmax(0,1fr))}
.c47port .c47tabs.c25n9{grid-template-columns:repeat(5,minmax(0,1fr))}
.c47tab.c25tab b{white-space:normal;text-align:center;line-height:1.05}
.c47tab.c25tab b .c25br{display:none}
.c47port .c47tab.c25tab b .c25br,.c47land .c47tab.c25tab b .c25br{display:inline}`;document.head.appendChild(st)}catch(e){}
 // 3. 塗色本畫面
 const _cs=SCREENS.coloring;SCREENS.coloring=function(){
  const on=anyG25();try{if(!on&&V2.c47cat==='home25')V2.c47cat='animal'}catch(e){}
  const r=_cs.apply(this,arguments);
  try{const tabs=document.querySelector('.c47tabs');const t=tabs&&tabs.querySelector('.c47tab[data-c="home25"]');
   if(t){if(!on)t.remove();else{t.classList.add('c25tab');const b=t.querySelector('b');if(b)b.innerHTML='我的家<br class="c25br">禮物';tabs.classList.add('c25n9')}}
   if(hl!=null){const i=IDX[hl];hl=null;setTimeout(()=>{try{const b=document.querySelector(`.ccard[data-i="${i}"]`);if(b){b.classList.add('g22newc');try{b.scrollIntoView({block:'nearest'})}catch(_){}}}catch(_){}},60)}}catch(e){console.log('col25 coloring',e)}
  return r};
 // 4. 從別的地方直接打開也擋住；打開了就不算「新」
 const _cp=colorPic;colorPic=function(i){const P=PICS[i];
  if(P&&P.col25){if(P.gift25&&!has(P.col25)){if(S.screen!=='coloring')go('coloring');return}
   if(P.col25==='col25_camel'&&!owns('camel9')){if(S.screen!=='coloring')go('coloring');return}
   if(P.gift25&&fresh(P.col25))seen(P.col25)}
  return _cp.apply(this,arguments)};
 // 5. 收集冊「塗色作品」
 try{if(typeof paintItems==='function'){const _pi=paintItems;paintItems=function(){const r=_pi.apply(this,arguments);try{return r.filter(x=>{const i=+String(x.k||'').replace('pc_','');const p=PICS[i];if(!p||!p.col25)return true;if(p.gift25)return has(p.col25);if(p.col25==='col25_camel')return owns('camel9');return true})}catch(e){return r}}}}catch(e){console.log('col25 paintItems',e)}
 // 6. 小客人送禮後「帶她去看」
 window.G25SEE=window.G25SEE||{};
 window.G25SEE.color=function(id){try{const i=IDX[id];if(i==null||!has(id))return false;const P=PICS[i];V2.c47cat=P.cat47||'home25';try{save2()}catch(e){}hl=id;go('coloring');return true}catch(e){console.log('col25 see',e);return false}};
 window.__col25={IDX,has,ver:C25.ver}}
setTimeout(()=>{try{setup()}catch(e){console.log('col25 setup',e)}},0);
}catch(e){console.log('n25d_col',e)}}).toString()+')()')})();
