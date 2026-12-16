/* ---- e_round：ROUND31——缺圓潤全身的動物（獅子、五種狗狗和小狗、海豹、鱷魚、貓頭鷹、變色龍）＋「推推車」「拿東西」動作 ---- */
const furHead=(cx,cy,r,c1,c2,k=14)=>{let g='';for(let i=0;i<k;i++){const a=i/k*Math.PI*2;g+=C(cx+r*Math.cos(a),cy+r*.92*Math.sin(a),r*.3,i%2?c1:c2)}return g};
const dogEar=(t,c)=>t==='point'?P('M35 26 L36 8 L47 20Z M65 26 L64 8 L53 20Z',c)+P('M37.4 22 L38 12 L44 19Z M62.6 22 L62 12 L56 19Z','#FFC0CC'):t==='big'?P('M34 28 L30 4 L48 18Z M66 28 L70 4 L52 18Z',c)+P('M36.4 23 L34 10 L44 18Z M63.6 23 L66 10 L56 18Z','#FFC0CC'):
 E(33,36,6,11,c,' transform="rotate(16 33 36)"')+E(67,36,6,11,c,' transform="rotate(-16 67 36)"');
const RK={
 lion:o=>MK('bear',Object.assign({c:'#F2B23A',cl:'#FF9AB8'},o,{under:furHead(50,36,22,'#E8902A','#D87A20',16),ear:C(36,22,5,'#F2B23A')+C(64,22,5,'#F2B23A'),tailX:SL('M62 84 Q78 86 76 72','#F2B23A',2.6)+C(76,70,4,'#D87A20')})),
 shiba:o=>MK('puppy',Object.assign({c:'#E8A060',cl:'#7EC6F0'},o,{ear:dogEar('point','#E8A060'),faceX:E(50,42,8,5.4,'#FFF4E6'),headX:E(50,40,2,1.4,'#3A2A2A'),tailX:SL('M62 82 Q74 76 70 68 Q66 64 64 70','#E8A060',3.4)})),
 corgi:o=>MK('puppy',Object.assign({c:'#F0A858',cl:'#8ED27A'},o,{ear:dogEar('big','#F0A858'),faceX:P('M50 22 L46 40 Q50 46 54 40Z','#FFFFFF',' opacity=".9"')+E(50,42,8,5.4,'#FFFFFF'),headX:E(50,40,2,1.4,'#3A2A2A'),tailX:C(64,84,3.4,'#F0A858')})),
 poodle:o=>MK('puppy',Object.assign({c:'#FFF0DC',cl:'#FF9AB8'},o,{ear:[[30,34],[30,42],[70,34],[70,42]].map(([x,y])=>C(x,y,5.4,'#F4E0C4')).join(''),under:furHead(50,24,10,'#FFF6EA','#F4E0C4',10),headX:E(50,40,2,1.4,'#5A3A3A'),tailX:C(66,80,4.6,'#FFF0DC')})),
 dachshund:o=>MK('puppy',Object.assign({c:'#B8743E',cl:'#FFCB4D'},o,{ear:E(32,40,6,13,'#8A5430',' transform="rotate(12 32 40)"')+E(68,40,6,13,'#8A5430',' transform="rotate(-12 68 40)"'),faceX:E(50,43,8,5,'#C88A5A'),headX:E(50,40,2.2,1.6,'#3A2A2A'),tailX:SL('M62 84 Q76 82 78 74','#B8743E',2.6)})),
 husky:o=>MK('puppy',Object.assign({c:'#A8B0C0',cl:'#FF8A80'},o,{ear:dogEar('point','#A8B0C0'),faceX:P('M41 40 Q50 37 59 40 Q59 49 50 49 Q41 49 41 40Z','#FFFFFF',' opacity=".95"')+P('M50 22 L47 32 L50 34 L53 32Z','#FFFFFF',' opacity=".9"'),headX:E(50,40,2.2,1.6,'#3A3040'),tailX:SL('M62 82 Q76 78 72 66','#A8B0C0',4.4)+SL('M72 70 Q74 66 72 64','#FFFFFF',3)})),
 fu:o=>MK('puppy',Object.assign({c:'#F2E0C0',cl:'#E8504A'},o,{ear:dogEar('floppy','#E0B070'),headX:E(50,40,2.2,1.6,'#3A2A2A')+C(50,56,3,'#FFCB4D')})),
 seal:o=>{let s=shd(50,96,26,3.4);const g=uid('se');s+=`<defs><radialGradient id="${g}" gradientUnits="userSpaceOnUse" cx="44" cy="30" r="66">${stops([[0,'#E4EAF4'],[.34,'#C6D0E0'],[1,'#94A2BA']])}</radialGradient></defs>`+
  P('M64 90 Q80 94 84 86 Q78 82 68 84Z','#98A6BE')+P('M36 90 Q20 94 16 86 Q22 82 32 84Z','#98A6BE')+P('M30 92 Q22 70 34 52 Q42 44 50 44 Q58 44 66 52 Q78 70 70 92Z',`url(#${g})`)+
  `<g class="a31xwv" style="transform-box:view-box;transform-origin:62px 66px;animation-duration:1.4s">${P('M62 66 Q76 62 80 72 Q72 74 62 72Z','#A8B4CA')}</g>`+P('M38 66 Q24 62 20 72 Q28 74 38 72Z','#A8B4CA')+E(50,78,10,9,'#E8EEF6',' opacity=".8"');
  let h=C(50,40,16,`url(#${g})`)+hi(44,32,4,2,.5,-20)+E(50,46,6.4,4.2,'#EEF2F8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,38,2.6,3.2)}${eye(56,38,2.6,3.2)}</g>`+E(50,44,2,1.4,'#3A3040')+SL('M44 46 l-8 -1 M44 48 l-8 1 M56 46 l8 -1 M56 48 l8 1','#7A8498',.7)+SL('M47.6 48.4 Q50 50.4 52.4 48.4','#5A5A6A',1)+cheek(40,44,2.4,.6)+cheek(60,44,2.4,.6);
  return s+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%">${h}</g>`},
 croc:o=>MK('bear',Object.assign({c:'#7CC46A',cl:'#FFCB4D'},o,{ear:C(42,22,4,'#6AB45A')+C(58,22,4,'#6AB45A'),headX:E(50,47,13,6,'#8CD47A')+C(46,46,1,'#3A5A3A')+C(54,46,1,'#3A5A3A')+SL('M40 50 Q50 54 60 50','#4A8A4A',1)+[42,46,50,54,58].map(x=>P(`M${x} 50 l1.4 2.4 l1.4 -2.4`,'#FFFFFF')).join(''),tailX:P('M60 84 Q80 88 86 78 Q78 80 62 78Z','#6AB45A')})),
 owl:o=>MK('chick',Object.assign({c:'#B8946A',cl:'#7EC6F0'},o,{ear:P('M36 24 L34 14 L42 20Z M64 24 L66 14 L58 20Z','#9A7650'),under:'',faceX:P('M37 38 Q37 27 50 27 Q63 27 63 38 Q61 47 50 47 Q39 47 37 38Z','#F2E2C8',' opacity=".7"'),headX:P('M48 40 L50 45 L52 40Z','#FFA03A')})),
 cham:o=>MK('bear',Object.assign({c:'#8ED27A',cl:'#FF9AB8'},o,{noEyes:1,ear:P('M38 24 Q40 12 50 9 Q60 12 62 24Z','#7CC46A')+[[42,15],[50,11],[58,15]].map(([x,y])=>C(x,y,3,'#6AB45A')).join(''),backX:[[58,17,3.6],[64,23,3.6],[67.6,31,3.4],[68.6,40,3.2],[68.4,48,3],[70.4,56,3],[72,64,2.8],[72.4,72,2.6]].map(([x,y,r])=>C(x,y,r,'#6AB45A')).join(''),headX:C(38.6,35,7,'#A8E094')+C(61.4,35,7,'#A8E094')+C(38.6,35,7,'none',' stroke="#7CC46A" stroke-width="1.2"')+C(61.4,35,7,'none',' stroke="#7CC46A" stroke-width="1.2"')+eye(39.4,35,3.1,3.5)+eye(60.6,35,3.1,3.5),tailX:SL('M62 84 Q78 86 78 76 Q78 68 70 70 Q66 74 70 76','#7CC46A',3.4)}))
};
const RMAP={lion:'lion',pupshiba:['shiba',.82],dogshiba:'shiba',pupcorgi:['corgi',.82],dogcorgi:'corgi',dogpoodle:'poodle',puppoodle:['poodle',.82],dogdach:'dachshund',pupdach:['dachshund',.82],doghusky:'husky',puphusky:['husky',.82],dogfu:'fu',pupfu:['fu',.82],seal:'seal',croc43:'croc',owl42:'owl',chameleon45:'cham'};
const ROUND31={
 list:()=>Object.keys(RMAP).concat(['kiwi30','gull30','bunny30','granny30','owl_teacher','alpaca61','raccoon62','zebra63','fox64']),
 has:k=>!!RMAP[k]||['kiwi30','gull30','bunny30','granny30','owl_teacher','alpaca61','raccoon62','zebra63','fox64'].includes(k),
 // pose：stand（預設）／wave／clap／push（推推車：兩手往前握把手）／hold（拿東西：o.item＝SVG 內容，畫在胸前，原點在手中間）／sit
 body:(k,pose,o={})=>{pose=pose||'stand';
  if(['kiwi30','gull30','bunny30','granny30'].includes(k)){try{return G.ART30?G.ART30.friend(k,pose==='wave'?'wave':'stand'):''}catch(e){return ''}}
  if(['owl_teacher','alpaca61','raccoon62','zebra63','fox64'].includes(k))return ART31.friend(k,pose==='wave'?'wave':'stand');
  const m=RMAP[k];if(!m)return '';const [kk,sz]=Array.isArray(m)?m:[m,1];const pz=['push','hold','wave','clap','sit','stand'].includes(pose)?pose:'stand';
  let inner=RK[kk](Object.assign({pose:pz},o));if(sz!==1)inner=T(50*(1-sz),96*(1-sz),sz,inner);return svgW('0 0 100 100',inner,'a31xfr g31round')}};
G.ROUND31=ROUND31;
