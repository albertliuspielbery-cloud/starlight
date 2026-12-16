/* ---- g_color：塗色圖集「藝術節」6 張線稿（200×200，格式同 COL25：r＝可以塗的區塊、deco43＝線條和五官） ---- */
const cr=(t,a)=>[t,a];const ck=(x,y,r=2)=>C(x,y,r,CINK)+C(x+r*.35,y-r*.4,r*.35,'#FFFFFF');
const kidR=(x,y,k=1)=>[cr('path',`d="M${x-14*k} ${y+40*k} Q${x-16*k} ${y+14*k} ${x} ${y+12*k} Q${x+16*k} ${y+14*k} ${x+14*k} ${y+40*k}Z"`),cr('circle',`cx="${x}" cy="${y}" r="${14*k}"`)];
const kidD=(x,y,k=1)=>ck(x-5*k,y-1*k,1.8*k)+ck(x+5*k,y-1*k,1.8*k)+cdl(`M${x-4*k} ${y+6*k} Q${x} ${y+9*k} ${x+4*k} ${y+6*k}`,1.6);
const ALB31={fest:[
 {id:'af31_drum',n:'小鼓手',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 150 H200 V200 H0Z"'),cr('path','d="M62 120 H138 V168 Q100 180 62 168Z"'),cr('ellipse','cx="100" cy="120" rx="38" ry="10"'),
  ...kidR(100,46),cr('circle','cx="88" cy="32" r="6"'),cr('circle','cx="112" cy="32" r="6"'),cr('path','d="M30 40 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2Z"'),cr('path','d="M164 30 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2Z"')],
  deco43:kidD(100,46)+cdl('M80 100 L96 116 M120 100 L104 116',3)+cdl('M62 136 L80 164 M100 140 V172 M138 136 L120 164',2)+cdl('M40 100 v-12 l10 -3 v11 M160 104 v-12 l10 -3 v11',2)},
 {id:'af31_piano',n:'彈鋼琴',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 160 H200 V200 H0Z"'),cr('path','d="M30 60 H170 V160 H30Z"'),cr('path','d="M38 104 H162 V122 H38Z"'),...kidR(100,60,.9),cr('circle','cx="150" cy="40" r="12"')],
  deco43:kidD(100,60,.9)+[50,62,74,86,98,110,122,134,146].map(x=>cdl(`M${x} 104 V122`,1.4)).join('')+[56,68,92,104,116,140].map(x=>`<rect x="${x-2}" y="104" width="5" height="10" fill="${CINK}"/>`).join('')+cdl('M146 30 v-8 l8 -2 v8',2)},
 {id:'af31_paint',n:'畫舞台佈景',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 150 H200 V200 H0Z"'),cr('path','d="M96 30 H184 V110 H96Z"'),cr('circle','cx="160" cy="56" r="12"'),cr('path','d="M96 110 Q130 80 184 96 V110Z"'),
  ...kidR(52,80),cr('path','d="M20 140 Q16 126 30 122 Q50 120 54 130 Q58 140 46 142 Q42 136 36 140 Q28 146 20 140Z"')],
  deco43:kidD(52,80)+cdl('M110 110 L104 170 M170 110 L176 170 M140 110 V170',3)+cdl('M66 104 L92 70',2.4)+[[28,130],[38,128],[46,134]].map(([x,y])=>C(x,y,3,'none',` stroke="${CINK}" stroke-width="1.6"`)).join('')},
 {id:'af31_stage',n:'大舞台',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 0 H50 Q30 90 44 170 H0Z"'),cr('path','d="M200 0 H150 Q170 90 156 170 H200Z"'),cr('path','d="M0 170 H200 V200 H0Z"'),cr('path','d="M100 56 l12 24 26 4 -19 18 5 26 -24 -12 -24 12 5 -26 -19 -18 26 -4Z"'),
  cr('path','d="M50 0 H150 V20 Q125 34 100 20 Q75 34 50 20Z"'),cr('circle','cx="70" cy="150" r="10"'),cr('circle','cx="130" cy="150" r="10"')],
  deco43:cdl('M60 170 L70 160 M140 170 L130 160',2)+cdl('M70 40 L50 150 M130 40 L150 150',1.4)},
 {id:'af31_lion',n:'小獅子演戲',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 160 H200 V200 H0Z"'),cr('circle','cx="100" cy="74" r="46"'),cr('circle','cx="100" cy="74" r="28"'),cr('path','d="M74 168 Q70 118 100 112 Q130 118 126 168Z"'),cr('circle','cx="78" cy="42" r="9"'),cr('circle','cx="122" cy="42" r="9"'),cr('path','d="M126 150 Q160 150 162 128 Q164 116 154 118"')],
  deco43:ck(90,70,2.4)+ck(110,70,2.4)+`<ellipse cx="100" cy="82" rx="5" ry="3.4" fill="${CINK}"/>`+cdl('M92 90 Q100 96 108 90',1.8)+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>cdl(`M${n(100+30*Math.cos(a*D2R))} ${n(74+30*Math.sin(a*D2R))} L${n(100+44*Math.cos(a*D2R))} ${n(74+44*Math.sin(a*D2R))}`,1.4)).join('')},
 {id:'af31_dance',n:'一起跳舞',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 160 H200 V200 H0Z"'),...kidR(64,70),cr('path','d="M48 106 Q64 98 80 106 L92 132 H36Z"'),...kidR(136,70),cr('path','d="M120 106 Q136 98 152 106 L164 132 H108Z"'),cr('path','d="M94 40 Q100 20 116 24 Q106 34 112 44 Q100 50 94 40Z"')],
  deco43:kidD(64,70)+kidD(136,70)+cdl('M78 96 Q100 104 122 96',2.4)+cdl('M56 132 V156 M72 132 V156 M128 132 V156 M144 132 V156',3)+cdl('M50 96 L34 76 M150 96 L166 76',2.4)+cdl('M30 40 v-10 l8 -2 v9 M170 36 v-10 l8 -2 v9',2)}]};
const ALBDEMO31=['#FFF2E0','#F2D2A0','#FF8A80','#FFF8EC','#7EC6F0','#FFE4D4','#FFE4D4','#FFCB4D','#B8A4F4','#FF9AB8','#8ED27A','#FFD24D'];
ALB31.fest.forEach(P=>{P.ch=61;P.alb='fest31';P.lv47=3;P.lw43=5});
