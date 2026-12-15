/* ---- g_misc：護照章、小物件 ---- */
// 每國章的主色（取國旗顏色）
const STC={tw:'#E8403A',vn:'#DA251D',th:'#3A4A8A',in:'#F08A2A',jp:'#BC002D',gb:'#2A4A9A',de:'#D8A400',es:'#C8302A',fr:'#2A4AAA',it:'#1E9A50',ca:'#D52B1E',mx:'#1E7A50',br:'#1E9A4A',us:'#3C3B9E',ke:'#1E7A3A',ma:'#C1272D',eg:'#B8902A',au:'#2A50A8',nz:'#1E3A8A',done:'#E8A020'};
function STAMP(k){const c=STC[k];if(!c)return '';const g=uid('st');const r=rng(k.charCodeAt(0)*31+(k.charCodeAt(1)||7));let s=`<defs><clipPath id="${g}c"><circle cx="50" cy="50" r="30"/></clipPath><mask id="${g}m"><rect width="100" height="100" fill="#FFFFFF"/>`;
 for(let i=0;i<26;i++)s+=C(8+r()*84,8+r()*84,.6+r()*1.6,'#000000');s+='</mask></defs>';
 let b=C(50,50,44,c)+C(50,50,39,'#FFFFFF',' opacity=".96"')+C(50,50,36.4,'none',` stroke="${c}" stroke-width="1.6" stroke-dasharray="2 2.4"`);
 for(let i=0;i<12;i++){const a=i*30*D2R;b+=P(star5(50+41.6*Math.cos(a),50+41.6*Math.sin(a),1.8),'#FFFFFF')}
 if(k==='done'){b+=P(star5(50,52,26),'#FFCB4D')+P(star5(50,52,16),'#FFE08A')+hi(42,40,5,2.4,.6,-30)}
 else{const L=LAND[k]?LAND[k]():'';b+=`<g clip-path="url(#${g}c)">${T(50-36,50-30,.6,L.replace(/<rect x="4\.6"[^>]*\/>/,''))}</g>`+C(50,50,30,'none',` stroke="${c}" stroke-width="2.4"`)+T(70,74,.18,flagIn(k))}
 return svgW('0 0 100 100',`<g transform="rotate(${n((r()-.5)*14)} 50 50)" mask="url(#${g}m)">${b}</g>`,'a30xstamp')}
const OBJ_NAME={passport:'星光護照',letter:'信封',postcard:'明信片',ship:'星光飛船',plane:'飛機',train:'火車',boat:'小船',jeep:'吉普車',suitcase:'行李箱',ticket:'車票',coin1:'1 元',coin5:'5 元',coin10:'10 元',coin50:'50 元',maple:'楓葉',gear:'齒輪',hello:'對話泡泡'};
const coin=(r,c1,c2)=>()=>{const g=uid('cn');return `<defs>${rg(g,[[0,lt(c1,.4)],[.7,c1],[1,c2]],.4,.35,.7)}</defs>`+shd(32,58,r*.8,2.4)+C(32,32,r,c2)+C(32,30.6,r,`url(#${g})`)+C(32,30.6,r*.74,'none',` stroke="${lt(c1,.45)}" stroke-width="1.6"`)+hi(32-r*.35,30.6-r*.4,r*.28,r*.14,.6,-30)};
const shipIn=()=>{const g=uid('sp');return `<defs>${lg(g,[[0,'#FFFFFF'],[1,'#D8D0F4']])}</defs>`+P('M8 40 Q14 22 32 18 Q50 22 56 40 Q32 48 8 40Z',`url(#${g})`)+E(32,24,9,7,'#9ED8F6')+hi(29,21,3,1.6,.7)+P('M8 40 Q32 48 56 40 L52 46 Q32 52 12 46Z','#A99BE8')+[16,26,38,48].map(x=>C(x,44,1.8,'#FFCB4D')).join('')+P(star5(32,36,4),'#FFCB4D')+P('M14 36 L4 42 L12 42Z M50 36 L60 42 L52 42Z','#FF9AB8')};
const OBJ={
 passport:()=>{const g=uid('pp');return shd(32,58,18,2.4)+`<defs>${lg(g,[[0,'#7A6AD8'],[1,'#5A4AB8']])}</defs>`+R(14,8,36,48,`url(#${g})`,5)+R(14,8,5,48,'#4A3A9A',2)+P(star5(34,28,9),'#FFCB4D')+C(34,28,13,'none',' stroke="#FFCB4D" stroke-width="1.4"')+R(24,44,20,3,'#FFCB4D',1.5)+hi(22,14,3,1.4,.4)},
 letter:()=>shd(32,54,22,2.4)+R(8,16,48,34,'#FFFFFF',4)+P('M8 20 L32 36 L56 20','none',' stroke="#D8D0EC" stroke-width="2"')+P('M8 18 Q8 16 12 16 H52 Q56 16 56 18 L32 34Z','#F4F0FA')+R(42,22,10,12,'#FF9AB8',1.6)+P(star5(47,28,3.4),'#FFFFFF'),
 postcard:()=>shd(32,54,24,2.4)+R(6,14,52,36,'#FFFDF4',4)+R(10,18,22,28,'#9ED8F6',3)+P('M10 46 L18 32 L24 40 L28 34 L32 46Z','#6CC46A')+C(26,24,3,'#FFE08A')+SL('M38 26 h14 M38 32 h14 M38 38 h10','#D8D0EC',1.6)+R(46,18,8,9,'#FF9AB8',1.4),
 ship:()=>shd(32,58,22,2.4)+shipIn(),
 plane:()=>shd(32,56,22,2.4)+P('M6 34 Q8 28 16 28 H50 Q58 28 58 32 Q58 36 50 36 H16 Q8 38 6 34Z','#FFFFFF')+P('M28 28 L40 12 H44 L38 28Z M28 36 L40 50 H44 L38 36Z','#9EC0F2')+P('M10 28 L8 18 H12 L18 28Z','#FF8A9A')+[22,28,34,40].map(x=>C(x,32,1.6,'#7EC6F0')).join('')+hi(30,29.6,10,1,.6),
 train:()=>shd(32,58,24,2.4)+R(8,16,48,34,'#4FC4AE',8)+R(8,16,48,8,'#3AA894',6)+[12,26,40].map(x=>R(x,26,12,10,'#E4F8FF',2)).join('')+R(8,40,48,4,'#FFCB4D')+C(18,52,5,'#5A4A6A')+C(46,52,5,'#5A4A6A')+C(18,52,2,'#C8C0D8')+C(46,52,2,'#C8C0D8')+hi(14,19,5,1.4,.5),
 boat:()=>shd(32,58,24,2.4)+P('M6 40 H58 L50 52 H14Z','#E8834A')+R(30,10,2.4,30,'#A8743E')+P('M33 12 L52 36 H33Z','#FFFFFF')+P('M29 16 L14 36 H29Z','#FFE4A0')+SL('M4 56 q6 -3 12 0 q6 3 12 0 q6 -3 12 0 q6 3 12 0','#7EC6F0',2),
 jeep:()=>shd(32,58,26,2.4)+R(6,30,52,16,'#E8B84A',5)+P('M14 30 L20 18 H44 L48 30Z','#D8A83A')+R(22,21,10,8,'#E4F8FF',1.6)+R(34,21,10,8,'#E4F8FF',1.6)+C(18,48,7,'#5A4A6A')+C(46,48,7,'#5A4A6A')+C(18,48,3,'#C8C0D8')+C(46,48,3,'#C8C0D8')+R(54,32,6,8,'#5A4A6A',2)+hi(14,33,6,1.4,.5),
 suitcase:()=>shd(32,60,20,2.4)+R(24,8,16,8,'none',4,' stroke="#8A5A3A" stroke-width="3"')+R(12,14,40,40,'#FF8A80',6)+R(12,14,40,40,'#FFFFFF',6,' opacity=".1"')+R(20,14,4,40,'#E2635C')+R(40,14,4,40,'#E2635C')+C(32,30,6,'#FFCB4D')+P(star5(32,30,4),'#FFFFFF')+C(18,56,2.6,'#5A4A6A')+C(46,56,2.6,'#5A4A6A')+hi(16,20,2.4,5,.4),
 ticket:()=>shd(32,52,22,2.4)+P('M8 18 H56 V28 Q52 32 56 36 V46 H8 V36 Q12 32 8 28Z','#FFE08A')+SL('M42 20 V44','#E8B84A',1.4,' stroke-dasharray="2 2"')+P(star5(50,32,4),'#FF9AB8')+SL('M14 26 h20 M14 32 h16 M14 38 h20','#E8B84A',1.8),
 coin1:coin(11,'#E8B878','#B07E3A'),coin5:coin(13.6,'#E4E4EE','#A8A8C0'),coin10:coin(15.6,'#DCDCE8','#9A9AB4'),coin50:coin(18,'#FFD86A','#D8A830'),
 maple:()=>shd(32,58,16,2.2)+T(32-4800*.0118,6-400*.0118,.0118,P(MAPLE,'#E8503A'))+hi(26,20,3,1.6,.4,-30),
 gear:()=>{let s=shd(32,58,18,2.4);let t='';for(let i=0;i<10;i++)t+=R(-4,-24,8,8,'#F2B840',2,` transform="rotate(${i*36})"`);return s+T(32,32,1,t+C(0,0,19,'#FFCB4D')+C(0,0,7,'#C8902A')+C(0,0,4,'#FFE8A0')+hi(-7,-8,5,2.6,.5,-30))},
 hello:()=>shd(32,58,20,2.4)+P('M10 14 H54 Q58 14 58 18 V40 Q58 44 54 44 H26 L16 54 L18 44 H10 Q6 44 6 40 V18 Q6 14 10 14Z','#FFFFFF')+C(22,29,3,'#FF9AB8')+C(32,29,3,'#FFCB4D')+C(42,29,3,'#7EC6F0')
};
