/* ---------- 1. 海裡和水裡的朋友：整隻在游泳的樣子（100×100，沒有推車） ---------- */
let U=0;const uid=()=>'n33b1'+(U++).toString(36);
const f1=v=>(Math.round(v*10)/10);
// k33(fn)：fn({lg,rg,…}) 回傳圖；漸層收在同一個 defs，id 每次都不一樣
function k33(fn,vb,attr){let D='';
 const lg=(a,b,c,x1=0,y1=0,x2=0,y2=1)=>{const g=uid();D+=`<linearGradient id="${g}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;return `url(#${g})`};
 const rg=(a,b,c,cx=.38,cy=.28,r=.8)=>{const g=uid();D+=`<radialGradient id="${g}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</radialGradient>`;return `url(#${g})`};
 const body=fn({lg,rg});return `<svg viewBox="${vb||'0 0 100 100'}" aria-hidden="true"${attr||''}><defs>${D}</defs>${body}</svg>`}
const p=(d,f,x='')=>`<path d="${d}" fill="${f}"${x}/>`,c=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o}/>`,e=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${o}/>`,l=(d,s,w,o='')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
const eye=(x,y,r=3.4)=>e(x,y,r*.88,r*1.08,'#3A2A5C')+c(x+r*.32,y-r*.42,r*.4,'#fff')+c(x-r*.3,y+r*.42,r*.2,'#fff',' opacity=".8"');
const blush=(x,y,a=3.4)=>e(x,y,a,a*.62,'#FF9DB8',' opacity=".62"');
const bub=L=>L.map(([x,y,r])=>c(x,y,r,'#EAF8FF',' opacity=".55"')+`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#FFFFFF" stroke-width="${f1(r*.28)}" opacity=".9"/>`+c(x-r*.34,y-r*.36,r*.26,'#fff')).join('');
const SEA={
 dolphin:()=>k33(({lg,rg})=>{const b=lg('#8FD4FF','#4FA6EE','#2F7FD2'),w=lg('#FFFFFF','#DCEFFF'),d=lg('#5FB2F2','#2C78C8');
  return p('M74 47Q84 42 88 32Q96 34 97 42Q96 49 88 52Q94 58 92 67Q82 67 76 57Z',d)
   +p('M46 28Q52 13 65 11Q61 22 66 34Z',d)
   +p('M7 57Q8 52 17 51Q21 36 38 30Q62 23 77 41Q84 47 84 52Q82 58 74 58Q60 68 40 68Q24 68 18 61Q9 62 7 57Z',b)
   +p('M9 58.6Q15 60 21 58Q28 63 42 62Q58 60 70 57.4Q58 68 40 68Q24 68 18 61Q11 61.6 9 58.6Z',w)
   +p('M36 59Q38 76 52 81Q56 70 49 59Z',d)+l('M41 64Q43 72 49 76','#BFE6FF',1.4,' opacity=".7"')
   +l('M28 38Q40 30 56 32','#FFFFFF',3,' opacity=".6"')+l('M62 34.4Q66 36 69 39','#FFFFFF',2.2,' opacity=".4"')
   +eye(26,48,3.8)+blush(31,56)+l('M10 58Q17 60.4 23 56.4','#2A6CB4',1.5)+bub([[10,40,3],[16,32,1.9],[88,78,2.4],[63,84,1.6]])}),
 fish:()=>k33(({lg,rg})=>{const b=rg('#C4F0FF','#5FBDF2','#2E86D8'),t=lg('#FFD56A','#FF9A5C'),w=lg('#FFFFFF','#CFEFFF');
  return p('M70 50Q80 34 94 30Q97 42 88 51Q97 60 93 72Q79 68 70 54Z',t)+l('M78 46Q85 40 90 38M78 55Q85 60 89 64','#FFF0C0',1.6,' opacity=".8"')
   +p('M34 30Q46 12 62 18Q64 26 60 34Z',t)+p('M40 72Q46 84 58 82Q58 74 54 68Z',t)
   +e(43,51,34,25,b)+p('M13 58Q24 75 44 76Q62 75 72 61Q58 68 42 67Q24 66 13 58Z',w,' opacity=".75"')
   +[[48,42],[58,42],[53,50],[63,50],[48,58],[58,58]].map(([x,y])=>l(`M${x-4} ${y-3}Q${x+3} ${y} ${x-4} ${y+3}`,'#FFFFFF',1.6,' opacity=".55"')).join('')
   +p('M40 54Q52 52 55 60Q48 68 40 62Z',t)+l('M20 38Q30 28 46 29','#FFFFFF',3,' opacity=".65"')
   +eye(26,48,4.6)+blush(32,59)+l('M14 57Q18 61 23 58.4','#2566A8',1.6)+bub([[8,42,3],[13,33,1.8],[78,80,2.2]])}),
 turtle:()=>k33(({lg,rg})=>{const s=rg('#B6EC9A','#5FBE72','#2F8E5A'),k=lg('#C9F0A8','#7CCB86'),k2=lg('#8FD690','#4FA870');
  const sp=(x,y)=>e(x,y,2.2,1.5,'#4FA870',' opacity=".55"');
  return p('M60 38Q66 16 82 10Q84 26 70 44Z',k2)+p('M22 60Q8 60 4 70Q14 78 28 68Z',k2)
   +p('M66 48Q70 34 84 34Q97 36 97 48Q96 60 83 60Q72 60 66 56Z',k)
   +e(42,50,32,22,s)+p('M11 54Q22 73 44 73Q64 72 73 55Q60 63 42 63Q24 63 11 54Z','#FFF3C4')+l('M26 65.6V71M38 68V73M50 67.6V72.6M61 64V69.6','#E4CF8C',1.2,' opacity=".8"')
   +p('M42 34L52 39V49L42 54L32 49V39Z','#8FDB84',' opacity=".9"')+l('M42 34L52 39V49L42 54L32 49V39ZM42 34V28.6M52 39L62 34M52 49L66 55M32 39L21 35M32 49L17 54M42 54V62','#2F8E5A',1.7,' opacity=".6"')
   +l('M20 38Q30 30 44 30.6','#FFFFFF',2.8,' opacity=".55"')
   +p('M58 58Q64 78 48 92Q38 86 46 62Z',k)+sp(52,74)+sp(50,82)+sp(56,68)+sp(74,54)+sp(90,39)
   +eye(86,45.6,3.5)+blush(80,53)+l('M88 53Q92 54.6 94.6 51.6','#2F7A4E',1.5)+bub([[93,24,2.8],[88,16,1.7],[14,86,2.2]])}),
 octopus:()=>k33(({lg,rg})=>{const b=rg('#FFD0E4','#FF8FBE','#E0609C'),d=lg('#FF9CC6','#D85A98');
  const leg=(q,a)=>l(q,'#E873AA',9)+l(q,'#FF9FC8',6.4)+a.map(([x,y])=>c(x,y,1.5,'#FFE3EF')).join('');
  return leg('M34 62Q20 66 12 60Q6 54 12 50',[[25,65],[17,62.6],[10.6,56]])+leg('M66 62Q80 66 88 60Q94 54 88 50',[[75,65],[83,62.6],[89.4,56]])
   +leg('M36 66Q26 80 14 80Q6 79 9 73',[[29,75],[21,80]])+leg('M64 66Q74 80 86 80Q94 79 91 73',[[71,75],[79,80]])
   +leg('M43 68Q42 86 32 92Q25 94 25 88',[[42,79],[37,88]])+leg('M57 68Q58 86 68 92Q75 94 75 88',[[58,79],[63,88]])
   +p('M22 42Q22 9 50 8Q78 9 78 42Q78 56 71 64Q61 72 50 72Q39 72 29 64Q22 56 22 42Z',b)
   +l('M31 28Q37 16 50 14.6','#FFFFFF',4,' opacity=".65"')+c(66,22,3.2,'#FFC0DA')+c(71,30,2.2,'#FFC0DA')+c(29,40,2.2,'#FFC0DA')
   +eye(40,46,4.6)+eye(60,46,4.6)+blush(31,54,4)+blush(69,54,4)+l('M45 55Q50 60 55 55','#A83A70',1.8)+bub([[90,26,3],[84,16,1.8],[10,34,2.2]])}),
 crab:()=>k33(({lg,rg})=>{const b=rg('#FFC2A8','#FF7A66','#E04E4A'),d=lg('#FF9A84','#E85A50');
  const claw=(s)=>`<g transform="translate(50 0) scale(${s} 1)">${l('M26 56Q38 52 36 38','#E86A5C',7)}${p('M34 38Q22 30 26 16Q30 8 38 10Q35 18 39 22Q42 16 47 14Q52 26 45 35Q40 40 34 38Z',d)}${l('M29 20Q28 27 33 32','#FFFFFF',1.8,' opacity=".55"')}</g>`;
  const legs=s=>`<g transform="translate(50 0) scale(${s} 1)">${l('M24 66Q36 64 42 74M22 72Q33 74 36 84M17 77Q25 82 26 91','#E86A5C',5)}</g>`;
  return e(50,93,34,3.4,'#3A2A5A',' opacity=".14"')+legs(1)+legs(-1)+claw(1)+claw(-1)+l('M41 46V34M59 46V34','#F0705E',4.4)
   +e(50,64,30,21,b)+p('M24 72Q34 85 50 85Q66 85 76 72Q64 79 50 79Q36 79 24 72Z','#FFE0CC',' opacity=".85"')
   +l('M30 54Q38 46 52 46.4','#FFFFFF',3.4,' opacity=".55"')+c(66,54,2,'#FFB8A2')+c(70,60,1.6,'#FFB8A2')
   +c(41,33,6.2,'#FFFFFF')+c(59,33,6.2,'#FFFFFF')+eye(41.6,33.6,3.6)+eye(58.4,33.6,3.6)+blush(33,66,4)+blush(67,66,4)+l('M44 66Q50 72 56 66','#A83434',1.8)}),
 butterfly:()=>k33(({lg,rg})=>{const w=rg('#F6E0FF','#C48BF2','#8E5CD8',.6,.4,.9),v=rg('#FFE0EE','#FF9CC4','#E86AA4',.6,.3,.9),b=lg('#8A6AD0','#5A3FA0');
  const S=s=>`<g transform="translate(50 0) scale(${s} 1)">${p('M3 48Q10 14 34 12Q48 14 45 32Q42 50 5 54Z',w)}${p('M4 54Q30 52 36 66Q38 82 24 86Q10 84 3 60Z',v)}${c(31,27,6.4,'#FFF2B8')}${c(31,27,3.2,'#FFB45E')}${c(20,38,3,'#FFFFFF',' opacity=".75"')}${c(40,39,2.2,'#FFFFFF',' opacity=".7"')}${c(24,70,5,'#FFF0F8')}${c(24,70,2.4,'#FF7FB4')}${l('M10 34Q16 20 28 17','#FFFFFF',2,' opacity=".6"')}</g>`;
  return S(1)+S(-1)+l('M46 26Q42 12 34 10M54 26Q58 12 66 10','#5A3FA0',2)+c(34,10,2.8,'#FFD24D')+c(66,10,2.8,'#FFD24D')
   +e(50,62,6.6,20,b)+l('M44.6 58H55.4M44.4 66H55.6M45.6 74H54.4','#FFE08A',2.6)
   +c(50,35,12.4,'#FFE9D2')+p('M38 33Q40 22 50 22Q60 22 62 33Q56 28 50 28Q44 28 38 33Z',b)+eye(45.4,36,2.9)+eye(54.6,36,2.9)+blush(41.4,41,2.6)+blush(58.6,41,2.6)+l('M47.4 41.6Q50 44 52.6 41.6','#8A4A5A',1.3)}),
 whale:()=>k33(({lg,rg})=>{const b=lg('#9CC8FF','#5E94EC','#3E6CCC'),w=lg('#FFFFFF','#D4E6FF'),d=lg('#6FA4F0','#3A66C4');
  return l('M34 22Q33 12 25 9M35 22Q36 10 44 8','#BFEAFF',3.4)+c(23,8,2.4,'#DFF6FF')+c(46,7,2.4,'#DFF6FF')+c(35,6,2,'#DFF6FF')
   +p('M76 54Q86 48 84 34Q78 28 72 26Q74 20 84 23Q90 26 91 31Q95 26 99 29Q99 40 92 42Q94 60 80 70Z',d)
   +p('M4 56Q4 26 36 24Q62 23 74 46Q79 54 88 52Q90 66 76 74Q60 82 38 82Q6 82 4 56Z',b)
   +p('M4.6 60Q20 66 44 63Q58 62 66 68Q62 78 44 81.6Q8 84 4.6 60Z',w)+l('M14 66Q18 74 26 80M26 67.4Q29 74 37 80.6M39 66.6Q42 73 48 78.6M51 66Q54 70 58 74','#B4CDF2',1.4)
   +p('M44 66Q50 84 64 86Q66 74 56 64Z',d)+l('M14 42Q22 30 38 30','#FFFFFF',3.6,' opacity=".6"')+eye(22,52,3.8)+blush(28,60,4)+l('M6 59Q14 64 22 61.4','#2F58A8',1.6)+bub([[92,78,2.6],[84,88,1.8]])})
};
SEA.salmon=()=>{try{const s=String(__ev("animal('salmon')")).replace(/\sdata-an="[^"]*"/,'');return /^<svg/.test(s)?s:''}catch(e){return ''}};
/* 故事書封面會用到、原本沒有角色圖的朋友 */
const EX={
 snail:()=>k33(({lg,rg})=>{const s=rg('#FFD9A8','#E89A5C','#B8683A'),b=lg('#FFF4C8','#F2CE84');
  return e(50,92,38,3.6,'#3A2A5A',' opacity=".16"')+p('M8 90Q6 82 18 80Q46 82 60 74Q66 66 66 48Q67 36 78 35Q91 36 91 48Q91 62 84 74Q76 90 58 91Z',b)
   +l('M73 37Q70 24 64 20M83 37Q86 24 92 21','#EFCB84',3.6)+c(63.4,18.6,4.2,'#FFE6A8')+c(92.6,19.6,4.2,'#FFE6A8')+c(62.4,17.4,1.3,'#F2FFD8')+c(91.6,18.4,1.3,'#F2FFD8')
   +c(38,56,27,s)+l('M38 56Q38 50 44 50Q51 52 49 60Q45 69 34 67Q23 62 26 50Q31 38 45 39Q60 43 60 58','#8E4E2C',3,' opacity=".7"')+l('M18 48Q22 36 34 32','#FFFFFF',3.4,' opacity=".6"')
   +eye(74.6,49,3.4)+eye(84.6,49,3.4)+blush(70.6,56)+blush(88,56,2.6)+l('M76.6 56Q79.6 59 82.6 56','#A8703A',1.6)}),
 cloud:()=>k33(({lg,rg})=>{const b=rg('#FFFFFF','#EAF3FF','#B9D2F6',.4,.2,.95);
  return e(50,93,28,3.2,'#3A2A5A',' opacity=".12"')+l('M41 78V90M59 78V90','#9CB8E8',5)+e(38,91.4,6,3,'#7FA2DE')+e(62,91.4,6,3,'#7FA2DE')+l('M18 58Q8 54 7 44M82 58Q92 54 93 44','#C4D8F8',6)
   +p('M22 80Q8 78 9 64Q10 53 21 51Q20 34 36 30Q44 16 60 22Q72 25 74 38Q90 40 91 58Q91 78 76 80Z',b)+l('M26 44Q32 32 44 28','#FFFFFF',4,' opacity=".95"')
   +eye(40,56,4.4)+eye(60,56,4.4)+blush(31,64,4.4)+blush(69,64,4.4)+l('M45 64Q50 70 55 64','#5A6AA8',2)}),
 bin:()=>k33(({lg,rg})=>{const b=lg('#7FE0C0','#3DB894','#2A9478'),t=lg('#5CD0AC','#2A9478');
  return e(50,94,28,3.4,'#3A2A5A',' opacity=".16"')+c(32,90,5,'#4A5A7A')+c(68,90,5,'#4A5A7A')+c(32,90,2,'#C8D4E8')+c(68,90,2,'#C8D4E8')+p('M24 32H76L70 88Q69 91 66 91H34Q31 91 30 88Z',b)+`<rect x="19" y="21" width="62" height="13" rx="6" fill="${t}"/><rect x="40" y="13" width="20" height="10" rx="5" fill="${t}"/>`+l('M30 40L34 82','#FFFFFF',3,' opacity=".5"')
   +c(50,64,15,'#FFFFFF',' opacity=".9"')+eye(44.6,62,3)+eye(55.4,62,3)+blush(40,68,2.6)+blush(60,68,2.6)+l('M46.6 68Q50 71.4 53.4 68','#2A7A62',1.6)})
};
const sea33=k=>{const f=SEA[k];return f?f():''};
