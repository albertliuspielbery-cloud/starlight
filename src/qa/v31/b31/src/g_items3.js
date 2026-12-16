/* ---- g_items3：塗色圖集「我的家」「我的寵物」各 6 張線稿（200×200，格式同 ALB31.fest／COL25）—— 2026-12-15 星光工作室 Starlight Studio ---- */
const pt5=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)+' '}return `d="${d}Z"`};
const hrt=(x,y,s)=>`d="M${x} ${y+s*.9} C${x-s*1.3} ${y} ${x-s*.9} ${y-s*.9} ${x} ${y-s*.35} C${x+s*.9} ${y-s*.9} ${x+s*1.3} ${y} ${x} ${y+s*.9}Z"`;
const flw=(x,y,r)=>[0,72,144,216,288].map(t=>cr('circle',`cx="${(x+r*1.1*Math.cos(t*D2R)).toFixed(1)}" cy="${(y+r*1.1*Math.sin(t*D2R)).toFixed(1)}" r="${r}"`)).concat([cr('circle',`cx="${x}" cy="${y}" r="${r*.8}"`)]);
const BG=[cr('rect','x="0" y="0" width="200" height="200"')];
ALB31.home=[
 {id:'ah31_sofa',n:'客廳沙發',r:[...BG,cr('path','d="M0 152 H200 V200 H0Z"'),cr('rect','x="122" y="20" width="60" height="50" rx="6"'),cr('circle','cx="56" cy="42" r="16"'),
  cr('path','d="M30 98 Q30 80 48 80 H152 Q170 80 170 98 V124 H30Z"'),...kidR(100,72,.8),cr('rect','x="36" y="118" width="128" height="24" rx="10"'),
  cr('path','d="M18 104 Q18 92 30 92 Q42 92 42 104 V148 H18Z"'),cr('path','d="M158 104 Q158 92 170 92 Q182 92 182 104 V148 H158Z"'),cr('path',hrt(70,100,8)),cr('path',pt5(130,100,9))],
  deco43:kidD(100,72,.8)+cdl('M152 20 V70 M122 45 H182',2)+cdl('M100 120 V140',2)+cdl('M30 148 v8 M170 148 v8',3)+cdl('M48 42 q8 -10 16 0',2)},
 {id:'ah31_bed',n:'晚安小床',r:[...BG,cr('path','d="M0 160 H200 V200 H0Z"'),cr('path','d="M130 20 H180 V72 H130Z"'),cr('circle','cx="160" cy="40" r="10"'),cr('path','d="M16 64 Q16 50 30 50 Q44 50 44 64 V156 H16Z"'),
  cr('rect','x="30" y="112" width="156" height="30" rx="8"'),cr('ellipse','cx="64" cy="106" rx="22" ry="10"'),cr('circle','cx="64" cy="94" r="14"'),cr('path','d="M84 102 H178 Q188 102 188 112 V142 H84Z"'),cr('path',pt5(134,122,10)),cr('path',pt5(60,24,7)),cr('path',pt5(96,36,5))],
  deco43:cdl('M56 95 q3 3 6 0 M66 95 q3 3 6 0',1.8)+cdl('M60 102 q4 2 8 0',1.4)+cdl('M155 20 V72 M130 46 H180',2)+cdl('M36 142 v14 M180 142 v14',3)+cdl('M50 84 q14 -10 28 0',2)},
 {id:'ah31_bath',n:'洗澎澎',r:[...BG,cr('path','d="M0 170 H200 V200 H0Z"'),cr('path','d="M26 112 H174 Q174 160 138 164 H62 Q26 160 26 112Z"'),cr('circle','cx="100" cy="92" r="17"'),
  cr('rect','x="18" y="104" width="164" height="12" rx="6"'),cr('circle','cx="64" cy="94" r="11"'),cr('circle','cx="80" cy="82" r="7"'),cr('circle','cx="132" cy="90" r="12"'),cr('circle','cx="146" cy="74" r="7"'),
  cr('ellipse','cx="166" cy="98" rx="12" ry="8"'),cr('circle','cx="172" cy="86" r="7"'),cr('circle','cx="56" cy="170" r="7"'),cr('circle','cx="144" cy="170" r="7"'),cr('path','d="M30 20 Q30 10 40 10 H54 V30 H30Z"')],
  deco43:ceye(94,90,2)+ceye(106,90,2)+cdl('M95 98 Q100 102 105 98',1.6)+ceye(174,85,1.4)+cdl('M178 87 l6 1 -6 3',1.6)+cdl('M42 30 v12 M36 30 v8 M48 30 v8',1.6)+cdl('M0 60 H200 M50 0 V60 M100 0 V60 M150 0 V60',1.2)},
 {id:'ah31_study',n:'書房看書',r:[...BG,cr('path','d="M0 156 H200 V200 H0Z"'),cr('rect','x="20" y="20" width="56" height="44" rx="6"'),cr('rect','x="132" y="16" width="52" height="84" rx="4"'),
  ...kidR(92,74,.8),cr('rect','x="24" y="110" width="152" height="10" rx="4"'),cr('rect','x="32" y="120" width="10" height="38"'),cr('rect','x="158" y="120" width="10" height="38"'),
  cr('path','d="M70 110 L80 96 H104 L114 110Z"'),cr('circle','cx="150" cy="96" r="12"'),cr('path','d="M44 110 V92 L36 84 Q42 74 52 80 L48 92 V110Z"')],
  deco43:kidD(92,74,.8)+cdl('M92 96 V110',1.6)+cdl('M132 44 H184 M132 72 H184',2)+[140,150,160,170].map(x=>cdl(`M${x} 20 V42 M${x+2} 48 V70`,1.4)).join('')+cdl('M144 88 q6 8 12 0 M150 84 V108',1.4)+cdl('M48 30 l6 6 l12 -12',2)},
 {id:'ah31_house',n:'我的家',r:[...BG,cr('path','d="M0 150 H200 V200 H0Z"'),cr('circle','cx="172" cy="32" r="14"'),cr('rect','x="122" y="36" width="12" height="30"'),cr('rect','x="52" y="80" width="96" height="78"'),
  cr('path','d="M40 86 L100 36 L160 86Z"'),cr('path','d="M88 158 V130 Q100 116 112 130 V158Z"'),cr('rect','x="62" y="96" width="20" height="20" rx="3"'),cr('rect','x="118" y="96" width="20" height="20" rx="3"'),
  cr('circle','cx="22" cy="104" r="20"'),cr('rect','x="18" y="122" width="8" height="32"'),...flw(160,170,4),...flw(36,172,4),cr('path',hrt(100,64,6))],
  deco43:cdl('M72 96 V116 M62 106 H82 M128 96 V116 M118 106 H138',1.6)+C(106,144,2,CINK)+cdl('M172 10 v-6 M190 32 h6 M186 18 l4 -4 M154 18 l-4 -4',2)},
 {id:'ah31_farm',n:'小小農場',r:[...BG,cr('path','d="M0 140 H200 V200 H0Z"'),cr('circle','cx="30" cy="30" r="14"'),cr('rect','x="20" y="70" width="10" height="70"'),cr('rect','x="60" y="70" width="10" height="70"'),cr('rect','x="100" y="70" width="10" height="70"'),
  cr('rect','x="14" y="86" width="112" height="8"'),cr('rect','x="20" y="140" width="110" height="26" rx="5"'),cr('path','d="M40 140 L46 116 L52 140Z"'),cr('path','d="M70 140 L76 116 L82 140Z"'),cr('path','d="M100 140 L106 116 L112 140Z"'),
  ...flw(160,62,8),cr('rect','x="157" y="76" width="6" height="74"'),cr('path','d="M150 170 H184 L178 192 H156Z"')],
  deco43:cdl('M46 116 l-4 -8 M46 116 l4 -8 M76 116 l-4 -8 M76 116 l4 -8 M106 116 l-4 -8 M106 116 l4 -8',2)+cdl('M163 110 q10 -8 18 -2 M157 124 q-10 -8 -18 -2',2)+cdl('M30 10 v-6 M48 30 h6 M42 18 l4 -4',2)+cdl('M180 176 L194 164',5)}];
ALB31.pet=[
 {id:'ap31_bee',n:'蜜蜂嗡嗡',r:[...BG,cr('path','d="M0 160 H200 V200 H0Z"'),cr('rect','x="67" y="124" width="6" height="36" rx="3"'),...flw(70,116,11),cr('ellipse','cx="116" cy="44" rx="16" ry="11"'),cr('ellipse','cx="138" cy="40" rx="14" ry="10"'),
  cr('ellipse','cx="126" cy="74" rx="30" ry="22"'),cr('circle','cx="158" cy="64" r="16"')],
  deco43:cdl('M112 56 Q108 74 112 92 M126 52 Q122 74 126 96 M140 56 Q136 74 140 92',4)+ceye(154,62,2.4)+ceye(164,62,2.4)+cdl('M155 70 Q159 74 163 70',1.6)+cdl('M152 50 Q148 38 142 34 M162 50 Q166 38 172 34',2)+C(142,34,3,CINK)+C(172,34,3,CINK)+cdl('M96 74 l-8 0',3)},
 {id:'ap31_ham',n:'倉鼠豆豆',r:[...BG,cr('path','d="M0 160 H200 V200 H0Z"'),cr('circle','cx="70" cy="82" r="12"'),cr('circle','cx="130" cy="82" r="12"'),cr('ellipse','cx="100" cy="120" rx="48" ry="42"'),
  cr('ellipse','cx="100" cy="134" rx="28" ry="24"'),cr('ellipse','cx="78" cy="118" rx="9" ry="6"'),cr('ellipse','cx="122" cy="118" rx="9" ry="6"'),cr('ellipse','cx="100" cy="134" rx="8" ry="11"'),cr('ellipse','cx="80" cy="160" rx="10" ry="5"'),cr('ellipse','cx="120" cy="160" rx="10" ry="5"'),cr('path',hrt(40,40,9)),cr('path',hrt(166,52,7))],
  deco43:ceye(86,104,3)+ceye(114,104,3)+C(100,112,2.4,CINK)+cdl('M94 116 Q100 120 106 116',1.6)+cdl('M100 126 V142',1.4)+cdl('M60 110 l-12 -2 M60 116 l-12 2 M140 110 l12 -2 M140 116 l12 2',1.4)},
 {id:'ap31_pup',n:'小狗玩球',r:[...BG,cr('path','d="M0 158 H200 V200 H0Z"'),cr('path','d="M126 122 Q144 116 142 98 Q148 92 153 98 Q156 126 130 134Z"'),cr('ellipse','cx="96" cy="132" rx="36" ry="26"'),cr('circle','cx="92" cy="86" r="30"'),
  cr('path','d="M66 70 Q50 74 54 102 Q62 108 68 96Z"'),cr('path','d="M118 70 Q134 74 130 102 Q122 108 116 96Z"'),cr('ellipse','cx="92" cy="100" rx="14" ry="10"'),cr('ellipse','cx="76" cy="156" rx="10" ry="6"'),cr('ellipse','cx="114" cy="156" rx="10" ry="6"'),cr('circle','cx="164" cy="148" r="16"')],
  deco43:ceye(82,82,3)+ceye(102,82,3)+C(92,96,3.4,CINK)+cdl('M86 104 Q92 108 98 104',1.6)+cdl('M150 140 Q164 152 178 140 M164 132 V164',1.6)},
 {id:'ap31_cat',n:'小貓毛線球',r:[...BG,cr('path','d="M0 158 H200 V200 H0Z"'),cr('path','d="M118 136 Q150 140 146 104 Q144 92 154 86 Q164 90 156 100 Q160 148 120 148Z"'),cr('ellipse','cx="96" cy="132" rx="34" ry="26"'),
  cr('path','d="M66 72 L64 46 L84 60Z"'),cr('path','d="M118 72 L120 46 L100 60Z"'),cr('circle','cx="92" cy="86" r="28"'),cr('ellipse','cx="78" cy="156" rx="10" ry="6"'),cr('ellipse','cx="112" cy="156" rx="10" ry="6"'),cr('circle','cx="40" cy="150" r="16"')],
  deco43:ceye(82,84,3)+ceye(102,84,3)+cdl('M89 94 l3 3 l3 -3',1.6)+cdl('M92 97 q-4 5 -8 2 M92 97 q4 5 8 2',1.4)+cdl('M70 92 l-14 -2 M70 98 l-14 4 M114 92 l14 -2 M114 98 l14 4',1.2)+cdl('M28 142 Q40 156 54 144 M30 156 Q42 142 52 158',1.4)+cdl('M56 150 Q66 160 78 152',1.4)},
 {id:'ap31_bun',n:'小兔胡蘿蔔',r:[...BG,cr('path','d="M0 158 H200 V200 H0Z"'),cr('ellipse','cx="80" cy="48" rx="10" ry="28"'),cr('ellipse','cx="108" cy="48" rx="10" ry="28"'),cr('ellipse','cx="94" cy="132" rx="34" ry="28"'),
  cr('circle','cx="94" cy="90" r="27"'),cr('circle','cx="128" cy="140" r="9"'),cr('ellipse','cx="78" cy="158" rx="11" ry="6"'),cr('ellipse','cx="110" cy="158" rx="11" ry="6"'),cr('path','d="M150 120 L176 160 Q166 168 156 162 Z"'),cr('path','d="M160 122 Q150 104 158 100 Q164 110 162 120Z"')],
  deco43:ceye(84,88,3)+ceye(104,88,3)+C(94,98,2.6,CINK)+cdl('M88 104 Q94 108 100 104',1.6)+cdl('M80 32 V64 M108 32 V64',1.4)+cdl('M158 132 l6 -2 M164 144 l6 -2',1.6)},
 {id:'ap31_hut',n:'寵物小屋',r:[...BG,cr('path','d="M0 156 H200 V200 H0Z"'),cr('rect','x="46" y="80" width="108" height="78"'),cr('path','d="M34 86 L100 34 L166 86Z"'),cr('path','d="M78 158 V124 Q100 100 122 124 V158Z"'),
  cr('path',hrt(100,62,9)),cr('path','d="M20 170 Q20 158 36 158 H58 Q74 158 74 170Z"'),cr('ellipse','cx="164" cy="170" rx="18" ry="6"'),cr('circle','cx="150" cy="168" r="5"'),cr('circle','cx="178" cy="168" r="5"'),cr('circle','cx="24" cy="40" r="12"')],
  deco43:cdl('M30 164 h36',1.6)+cdl('M60 92 v20 M140 92 v20',1.4)+cdl('M24 20 v-6 M40 40 h6 M36 28 l4 -4',2)}];
['home','pet'].forEach(k=>ALB31[k].forEach(P=>{P.ch=0;P.alb=k+'31';P.lv47=3;P.lw43=5}));
