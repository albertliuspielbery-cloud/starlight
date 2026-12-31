/* ================= 3.2 補齊（7.2.1）圖鑑全身、故事屋封面、海裡的動物用游的（n33b1_body.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始檔在 qa/v321/b32/body/（a_sea／b_dex／c_book／d_swim／z_css），用 qa/v321/b32/asm1.py 組起來，不要直接改這個檔。
 * 1. 圖鑑「動物朋友」：只有頭的換成圓潤全身（roundBody／ART33.kid），後面畫牠住的地方；還沒遇到的一樣是影子。
 * 2. 故事屋「故事書」：29 本都像書的封面（那本書的場景＋主角全身）；封面是一張圖（blob），捲到附近才畫，不卡。
 * 3. 海豚、鮭魚、小魚、海龜、鯨魚在水裡一律用游的（window.SEA33）。不改玩法、文字、語音、存檔。 */
(function(){if(typeof window.__ev!=='function')return;const __src=function(){'use strict';try{
/* ---------- 1. 海裡和水裡的朋友：整隻在游泳的樣子（100×100，沒有推車） ---------- */
let U=0;const uid=()=>'n33b1'+(U++).toString(36);
const f1=v=>(Math.round(v*10)/10);
// k33(fn)：fn({lg,rg,…}) 回傳圖；漸層收在同一個 defs，id 每次都不一樣
function k33(fn,vb,attr){let D='';
 const lg=(a,b,c,x1=0,y1=0,x2=0,y2=1)=>{const g=uid();D+=`<linearGradient id="${g}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</linearGradient>`;return `url(#${g})`};
 const rg=(a,b,c,cx=.38,cy=.28,r=.8)=>{const g=uid();D+=`<radialGradient id="${g}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</radialGradient>`;return `url(#${g})`};
 const body=fn({lg,rg});return `<svg viewBox="${vb||'0 0 100 100'}" aria-hidden="true"${attr||''}><defs>${D}</defs>${body}</svg>`}
const p=(d,f,x='')=>`<path d="${d}" fill="${f}"${x}/>`,c=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${o}/>`,e=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${o}/>`,l=(d,s,w,o='')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o}/>`;
const eye=(x,y,r=3.4)=>window.A5&&A5.on()?A5.k.eye(x,y,r*.8,r*.96):e(x,y,r*.88,r*1.08,'#3A2A5C')+c(x+r*.32,y-r*.42,r*.4,'#fff')+c(x-r*.3,y+r*.42,r*.2,'#fff',' opacity=".8"');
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
/* ---------- 0. 書的封面借場景當背景：拿掉場景裡的小動物，才不會躲在主角後面只露半身（小遊戲借場景由 n33c_scene.js 處理） ---------- */
const CL33=new Map();
// all＝1：連場景本來畫的小朋友（一隻一組，頭是 .a31xhd）也拿掉（書的封面用）
const clean33=(s,all)=>{if(typeof s!=='string'||s.indexOf('c33k')<0&&!(all&&s.indexOf('a31xhd')>=0))return s;if(!all&&CL33.has(s))return CL33.get(s);let r=s;try{const t=document.createElement('template');t.innerHTML='<svg>'+s+'</svg>';const v=t.content.firstChild;v.querySelectorAll('.c33k').forEach(e=>e.remove());if(all)v.querySelectorAll('.a31xhd').forEach(e=>{const g=e.parentElement;if(g&&g!==v&&g.children.length<60)g.remove()});r=v.innerHTML}catch(e){console.log('clean33',e);return s}if(all)return r;CL33.set(s,r);if(CL33.size>10)CL33.delete(CL33.keys().next().value);return r};
// 前景裡被主角、朋友擋住一半的小東西（農場的推車、澆水壺）：整組收起來
function tidy33(sv,sel){try{const B=[...document.querySelectorAll(sel)].map(e=>e.getBoundingClientRect()).filter(r=>r.width>20);if(!B.length)return;const base=Math.max(...B.map(r=>r.bottom)),G=[];
 const W0=(sv.parentElement||sv).getBoundingClientRect().width||innerWidth;
 // 只看單一的小東西；一大組的往裡面找，C32 的小動物（.c33k）不碰
 const walk=(c,d)=>{if(c.tagName!=='g'||c.classList.contains('c33k'))return;if(c.dataset.t33){c.style.display='';delete c.dataset.t33}if(d<3&&(c.querySelector('.c33k')||c.getBoundingClientRect().width>W0*.3))[...c.children].forEach(x=>walk(x,d+1));else G.push(c)};[...sv.children].forEach(c=>walk(c,0));
 G.forEach(g=>{const r=g.getBoundingClientRect();if(r.width<12||r.height<12||r.bottom<base-r.height*.35-12)return;const a=r.width*r.height;if(B.some(b=>{const w=Math.min(b.right,r.right)-Math.max(b.left,r.left),h=Math.min(b.bottom,r.bottom)-Math.max(b.top,r.top);return w>0&&h>0&&w*h>a*.12})){g.style.display='none';g.dataset.t33='1'}})}catch(e){console.log('tidy33',e)}}
{const _s=SCREENS.farm;if(typeof _s==='function'){const g=function(){const r=_s.apply(this,arguments);try{const sc=document.querySelector('.fmscene'),sv=sc&&sc.querySelector('svg.bg');if(sv){const root=sc.closest('.farm');
  // 畫面窄（手機直放、小手機橫放）：主角和小兔子站到花盆後面的草地上，整個人都看得到；手機橫放：花盆往左靠
  const f=()=>{const q=sc.getBoundingClientRect();if(q.width<60||q.height<60)return;const a=q.width/q.height;const cd=sc.querySelector('.h32fshop');root.classList.toggle('b33lock',!!cd);if(cd)root.style.setProperty('--b33c',Math.ceil(cd.offsetWidth)+'px');{const su=sc.querySelector('.fmsky');if(su){const z=su.getBoundingClientRect();if(z.width>4)root.style.setProperty('--b33s',Math.ceil(q.right-z.left+6)+'px')}}root.classList.toggle('b33stack',a<1.35);root.classList.toggle('b33side',a>=1.35&&q.height<420);tidy33(sv,'.fmscene .fmme,.fmscene .fmhelp')};f();setTimeout(f,300);new MutationObserver(M=>{if(M.some(m=>[...m.addedNodes,...m.removedNodes].some(n=>n.classList&&n.classList.contains('h32fshop'))))f()}).observe(sc,{childList:true});if(typeof ResizeObserver==='function')new ResizeObserver(f).observe(sc)}}catch(e){console.log('farm33',e)}return r};Object.assign(g,_s);SCREENS.farm=g}}
/* ---------- 2. 圖鑑：每張卡都是全身，後面是牠住的地方 ---------- */
const HAB={bunny:'meadow',frog:'pond',bear:'forest',deer:'forest',kitten:'home',hedgehog:'autumn',squirrel:'autumn',owl:'night',dog:'town',pig:'farm',duck:'pond',dolphin:'sea',fish:'sea',octopus:'sea',turtle:'sea',crab:'beach',bird:'sky',butterfly:'flower',bee:'flower',penguin:'snow',snowman:'snow',mouse:'home',elephant:'savanna',giraffe:'savanna',lion:'savanna',star:'night',
 blackbear:'forest',leopardcat:'forest',dino:'dino',cow:'farm',hen:'farm',sheep:'farm',robot:'home',rover:'moon',flyingsquirrel:'night',pangolin:'forest',polarbear:'snow',seal:'snow',tern:'beach',dongdong:'home',sloth:'jungle',ladybug:'flower',salmon:'river',monkey:'jungle',pigeon41:'town',bookworm42:'home',hippo43:'town',croc43:'town',redpanda44:'bamboo',peacock45:'flower',chameleon45:'jungle',firedog46:'town',otter48:'pond',cat49:'meadow',
 camel54:'desert',kiwi30:'beach',platypus60:'pond',meerkat59:'savanna',hamster31:'home',alpaca61:'farm',raccoon62:'autumn',zebra63:'savanna',fox64:'autumn',koala32:'jungle',elephant66:'home',giraffe67:'meadow',hippo68:'home',beaver69:'pond',
 donkey71:'meadow',rhino72:'savanna',cheetah73:'savanna',parrot74:'jungle',goat75:'farm',capy33:'pond'};
const HB33={
 land:({lg},o)=>`<rect width="100" height="92" fill="${lg(o.s[0],o.s[1])}"/>`+(o.sun?c(80,18,8,'#FFE27A')+c(80,18,12,'#FFE27A',' opacity=".3"'):'')+(o.cl?e(24,20,12,4.6,'#FFFFFF',' opacity=".9"')+e(31,16.6,7,5,'#FFFFFF',' opacity=".9"'):'')
  +p('M0 58Q24 44 52 56Q78 44 100 56V92H0Z',lg(o.h[0],o.h[1]))+(o.mid||'')+p('M0 74Q50 62 100 74V92H0Z',lg(o.g[0],o.g[1])),
 tree:(x,y,k,a,b)=>`<rect x="${x-1.8*k}" y="${y-10*k}" width="${3.6*k}" height="${12*k}" rx="1.4" fill="#A8744A"/>`+c(x,y-17*k,9*k,b)+c(x-6*k,y-13*k,6*k,b)+c(x+6*k,y-13*k,6*k,b)+c(x-2.4*k,y-19*k,5.4*k,a),
 pine:(x,y,k,a)=>`<rect x="${x-1.4*k}" y="${y-5*k}" width="${2.8*k}" height="${7*k}" fill="#9A6A44"/>`+p(`M${x} ${y-32*k}L${x+8*k} ${y-18*k}H${x-8*k}ZM${x} ${y-24*k}L${x+10*k} ${y-5*k}H${x-10*k}Z`,a),
 fl:(x,y,a)=>[[0,-2.2],[2.1,-.6],[1.3,1.9],[-1.3,1.9],[-2.1,-.6]].map(([q,r])=>c(f1(x+q),f1(y+r),1.7,a)).join('')+c(x,y,1.3,'#FFF3B8')};
const T3=(a,b)=>HB33.tree(14,66,1.15,a,b)+HB33.tree(88,64,1,a,b);
const HABF={
 meadow:g=>HB33.land(g,{s:['#8FD6FF','#E4F8FF'],h:['#B4E69A','#8AD07C'],g:['#9ADE7C','#66BE62'],sun:1,cl:1})+HB33.fl(10,82,'#FF9AC0')+HB33.fl(90,84,'#FFFFFF')+HB33.fl(80,78,'#FFD24D'),
 flower:g=>HB33.land(g,{s:['#FFD9EA','#FFF6E0'],h:['#BCE8A4','#94D488'],g:['#A6E28C','#72C46E'],sun:1})+[[8,78,'#FF8FB8'],[20,86,'#FFD24D'],[82,86,'#B98CFF'],[93,78,'#FF8FB8'],[70,80,'#FFFFFF'],[31,79,'#FFFFFF']].map(a=>HB33.fl(...a)).join(''),
 forest:g=>HB33.land(g,{s:['#A8E4F0','#EAFBE4'],h:['#8CCB84','#66AE6A'],g:['#86CC72','#55A458'],mid:HB33.pine(10,68,1.2,'#4E9E68')+HB33.pine(25,64,.9,'#66B47A')+HB33.pine(90,67,1.25,'#4E9E68')+HB33.pine(76,63,.85,'#66B47A')}),
 autumn:g=>HB33.land(g,{s:['#FFE0B4','#FFF6E2'],h:['#F6C878','#E8A858'],g:['#D8C46A','#B8A048'],mid:T3('#FFB45E','#EE8A48')})+e(30,84,2.6,1.4,'#EE7A48')+e(74,86,2.6,1.4,'#FFB45E'),
 jungle:g=>HB33.land(g,{s:['#B8F0D4','#F0FFE4'],h:['#6CC48A','#3E9E6C'],g:['#5CB870','#3A8E58'],mid:T3('#5CC078','#379A62')})+p('M0 0H34Q18 6 12 24Q8 10 0 12Z','#4CB070')+p('M100 0H70Q86 8 90 22Q92 10 100 10Z','#379A62')+l('M30 0Q34 12 28 22M66 0Q62 10 68 18','#4CA868',1.6),
 bamboo:g=>HB33.land(g,{s:['#CDF2DC','#F6FFE8'],h:['#A4DC90','#7CC474'],g:['#8AD070','#5CB05C']})+[[8,3.4],[18,2.8],[84,2.8],[93,3.4]].map(([x,w])=>`<rect x="${x-w/2}" y="0" width="${w}" height="78" fill="#6CB85A"/>`+[14,34,54].map(y=>l(`M${x-w/2-.4} ${y}H${x+w/2+.4}`,'#4A9444',1.1)).join('')+p(`M${x} ${20}q8 -4 11 2q-7 4 -11 -2z`,'#8CD070')).join(''),
 farm:g=>HB33.land(g,{s:['#8FD6FF','#FFF4DC'],h:['#CDE88C','#A4D070'],g:['#A6DE7C','#76C062'],sun:1,mid:`<rect x="8" y="42" width="22" height="20" rx="1" fill="#E86A5A"/>`+p('M5 43L19 31L33 43Z','#F6F0E8')+`<rect x="15" y="50" width="8" height="12" fill="#FFF3E0"/>`})+[66,76,86,96].map(x=>`<rect x="${x}" y="58" width="2.6" height="14" rx="1" fill="#FFFFFF"/>`).join('')+'<rect x="63" y="62" width="37" height="2.4" fill="#FFFFFF"/>',
 pond:g=>HB33.land(g,{s:['#A4E0FF','#EEFBFF'],h:['#A8DE98','#80C47C'],g:['#8CD67C','#62B862'],mid:T3('#8CD67C','#5CB066'),cl:1})+e(50,84,44,10,g.lg('#8FE0F6','#4FB4E0'))+e(38,80,12,1.6,'#FFFFFF',' opacity=".6"')+e(14,82,6,2.2,'#6CC46A')+c(14,80,2,'#FF9AC0')+l('M92 82V62M96 84V68','#6CA85A',1.4)+`<rect x="90.4" y="58" width="3.2" height="8" rx="1.6" fill="#A8744A"/>`,
 river:g=>HB33.land(g,{s:['#A4DCF4','#F0FBFF'],h:['#9CCFA4','#6CAE84'],g:['#8CCE84','#5CA868'],mid:p('M8 58L28 28L48 58Z','#A4B8DC')+p('M28 28L34 38L28 36L22 38Z','#FFFFFF')+HB33.pine(88,66,1.1,'#4E9E78')})+p('M40 60Q62 66 38 74Q14 84 20 92H92Q84 80 66 74Q52 66 56 60Z',g.lg('#A8E8FA','#5CBCE8'))+l('M34 84Q44 80 54 84M52 76Q60 73 66 77','#FFFFFF',1.4,' opacity=".8"'),
 sea:g=>`<rect width="100" height="92" fill="${g.lg('#6CD0F4','#3E9EE4','#2668B8')}"/>`+p('M20 0H36L22 92H-6Z','#FFFFFF',' opacity=".14"')+p('M58 0H70L78 92H54Z','#FFFFFF',' opacity=".12"')+p('M0 82Q30 74 56 82Q80 88 100 80V92H0Z',g.lg('#FFE8B8','#E8C48A'))+l('M12 84Q6 74 12 66Q18 58 12 50','#4CC08A',3)+l('M90 84Q96 74 90 66','#3AA878',3)+l('M80 84V72M80 78L74 72M80 76L86 70','#FF8FA8',3)+c(18,30,2.4,'#FFFFFF',' opacity=".5"')+c(84,40,1.8,'#FFFFFF',' opacity=".5"')+c(88,24,2.6,'#FFFFFF',' opacity=".45"'),
 beach:g=>`<rect width="100" height="92" fill="${g.lg('#8FD8FF','#F0FBFF')}"/>`+c(82,18,8,'#FFE27A')+c(82,18,12,'#FFE27A',' opacity=".3"')+e(24,20,12,4.4,'#FFFFFF')+`<rect y="48" width="100" height="24" fill="${g.lg('#5CC4EC','#8FE0F2')}"/>`+l('M10 56H26M60 53H80M40 61H54','#FFFFFF',1.4,' opacity=".7"')+p('M0 70Q26 62 52 70Q78 77 100 68V92H0Z',g.lg('#FFEBC0','#F2CF92'))+l('M0 70Q26 62 52 70Q78 77 100 68','#FFFFFF',2.4,' opacity=".9"')+p('M12 86l2.4 -5l2.4 5l5 .4l-4 3l1.4 4.6h-9.6l1.4 -4.6l-4 -3z','#FF9A7A'),
 sky:g=>`<rect width="100" height="92" fill="${g.lg('#5CB4F8','#CDEEFF')}"/>`+c(82,18,8,'#FFE27A')+c(82,18,13,'#FFE27A',' opacity=".3"')+[[20,26,1],[86,56,.8],[14,68,1.1]].map(([x,y,k])=>e(x,y,13*k,5*k,'#FFFFFF')+c(x-3*k,y-4*k,6*k,'#FFFFFF')+c(x+5*k,y-3*k,5*k,'#FFFFFF')).join('')+p('M0 84Q50 74 100 84V92H0Z','#8CD67C'),
 snow:g=>`<rect width="100" height="92" fill="${g.lg('#9CC8F6','#EAF6FF')}"/>`+p('M0 60L18 36L34 58L52 40L72 60L86 46L100 60V92H0Z','#C8DEFA')+p('M18 36L25 46L18 44L12 45ZM52 40L59 47L52 46L46 47Z','#FFFFFF')+p('M0 68Q26 58 54 68Q80 60 100 68V92H0Z',g.lg('#FFFFFF','#DCEBFF'))+[[12,14],[30,24],[68,12],[88,26],[52,20],[80,50],[20,48]].map(([x,y],i)=>c(x,y,1.2+i%3*.4,'#FFFFFF')).join(''),
 savanna:g=>HB33.land(g,{s:['#FFD59A','#FFF3D2'],h:['#F0CC7C','#DCAE5A'],g:['#EEC46A','#CFA048'],sun:1,mid:l('M14 64Q13 52 17 42M15 52L24 44','#9A6A44',2.6)+e(18,40,16,5,'#8CB85A')+e(24,36.6,9,4,'#A8CC6C')})+l('M88 84l-2 -8M90 84v-9M92 84l2 -7M8 88l-2 -6M10 88v-7','#B88A3A',1.4),
 desert:g=>HB33.land(g,{s:['#FFCF9C','#FFF0D0'],h:['#F6CC88','#E8B068'],g:['#F2C47C','#DCA45A'],sun:1,mid:p('M60 58L72 42L84 58Z','#E8B878')+p('M72 42L84 58H76Z','#CF9A58')})+l('M12 78V58M12 70H7V63M12 67H17V60','#6CB87A',4),
 night:g=>`<rect width="100" height="92" fill="${g.lg('#2E2A78','#6A5AC0')}"/>`+c(80,20,9,'#FFF0B0')+c(76.4,17.4,8,'#3A3484')+[[12,14,1.4],[28,28,1],[44,10,1.2],[60,24,1],[92,44,1.2],[10,46,1]].map(([x,y,r])=>c(x,y,r,'#FFF3C0')).join('')+p('M0 72Q26 60 52 72Q80 62 100 70V92H0Z',g.lg('#5C6AC0','#3E4A98'))+HB33.pine(10,78,1.2,'#3A4494')+HB33.pine(90,78,1,'#3A4494'),
 moon:g=>`<rect width="100" height="92" fill="${g.lg('#1E1C5A','#4A3E9A')}"/>`+c(82,20,9,'#7CC4FF')+p('M76 16q5 -4 9 0q-2 5 -7 4zM84 24q4 -2 5 1q-3 3 -5 -1z','#8CDC9C')+[[12,14],[30,24],[50,12],[64,30],[92,46],[10,44]].map(([x,y])=>c(x,y,1.2,'#FFF3C0')).join('')+p('M0 72Q50 58 100 72V92H0Z',g.lg('#D8D6EC','#A8A4CC'))+e(18,82,8,2.6,'#9A96C0')+e(80,80,6,2,'#9A96C0'),
 dino:g=>HB33.land(g,{s:['#FFC8A0','#FFF0D0'],h:['#A8D88C','#7CBC74'],g:['#94D080','#60AC60'],mid:p('M54 60L70 34H80L96 60Z','#B07A6A')+p('M68 37H82L79 42L75 38.6L71 43Z','#FF8A5A')+e(76,28,6,4,'#FFFFFF',' opacity=".8"')})+l('M10 84V60','#A8744A',3)+p('M10 60Q0 54 -2 62Q6 58 10 60Q4 50 -2 50Q8 48 10 60Q14 48 24 52Q16 54 10 60Q20 58 22 66Q16 60 10 60Z','#5CB870'),
 town:g=>HB33.land(g,{s:['#9CD8FF','#FFF4E4'],h:['#B4E09C','#90CC84'],g:['#E8DCC8','#CFC0AA'],cl:1,mid:[[2,24,20,'#FFC0A8','#E87A6A'],[24,30,16,'#FFE0A0','#7AA8E8'],[62,28,17,'#C8E4C0','#E8A05A'],[80,22,20,'#D8C8F6','#8A6AD0']].map(([x,y,w,a,b])=>`<rect x="${x}" y="${y+12}" width="${w}" height="${58-y}" fill="${a}"/>`+p(`M${x-2} ${y+13}L${x+w/2} ${y}L${x+w+2} ${y+13}Z`,b)+`<rect x="${x+3}" y="${y+18}" width="5" height="6" rx="1" fill="#FFF8D8"/><rect x="${x+w-8}" y="${y+18}" width="5" height="6" rx="1" fill="#FFF8D8"/>`).join('')}),
 home:g=>`<rect width="100" height="66" fill="${g.lg('#FFE6CC','#FFD8C8')}"/>`+[10,30,50,70,90].map(x=>`<rect x="${x}" width="6" height="66" fill="#FFFFFF" opacity=".22"/>`).join('')+`<rect x="8" y="12" width="26" height="24" rx="3" fill="#FFFFFF"/><rect x="10.4" y="14.4" width="21.2" height="19.2" rx="1.6" fill="#A8E0FF"/>`+p('M10.4 28Q20 22 31.6 28V32Q31.6 33.6 30 33.6H12Q10.4 33.6 10.4 32Z','#A4DC8C')+l('M21 14V34','#FFFFFF',1.6)+`<rect x="70" y="16" width="22" height="16" rx="2" fill="#FFFFFF"/><rect x="72" y="18" width="18" height="12" rx="1" fill="#FFD9EA"/>`+c(81,24,3.4,'#FF8FB8')+`<rect y="64" width="100" height="28" fill="${g.lg('#E8B88A','#CF9868')}"/><rect y="62" width="100" height="3.4" fill="#FFFFFF"/>`+e(50,84,40,7,'#FFB8D0')+e(50,84,32,5,'#FFD4E2')
};
const hab=k=>{const f=HABF[HAB[k]||'meadow']||HABF.meadow;return k33(f,'0 0 100 92',' preserveAspectRatio="xMidYMax slice" class="hb33"')};
// 只有頭的（或畫得比較平的）換成全身；第 41 章以後的朋友本來就是全身，照原樣（牠們的衣服和工具是那一章的樣子）
const DOGC={dog:['puppy',{cl:'#7EC6F0',pose:'wave'}],pig:['piglet',{cl:'#FF9AB8',pose:'wave'}]};
const FACE33={owl42:1,chameleon45:1,croc43:1,hippo43:1,bookworm42:1,didi51:1,hamster31:1,koala32:1,cat49bike:1};
function body33(k,pose){try{
 if(SEA[k])return sea33(k);
 if(k==='owl'&&pose!=='doc')return OWL33();if(k==='elephant'&&window.CAST5&&CAST5.wired)return CAST5.draw('elephantP',pose==='wave'?'wave':'stand');
 if(DOGC[k]&&window.CAST5&&CAST5.wired)return CAST5.draw(k,'wave',{fit:'plain',nomo:1});
 if(DOGC[k]&&window.ART33&&ART33.kid){const s=ART33.kid(...DOGC[k]);if(s&&s.length>200)return s}
 if(FACE33[k])return String(__ev('animal('+JSON.stringify(k)+')'));
 const r=RB0&&RB0(k,pose||'wave');if(r)return r;
}catch(e){console.log('body33',k,e)}try{return String(__ev('animal('+JSON.stringify(k)+')'))}catch(e){return ''}}
const RB0=window.roundBody||null;
// 7.5.0：先畫看得到的，下面的捲到附近才畫（七十幾隻一次畫完，舊 iPad 會等很久）
let DXF=null;
function dexFix(){try{if(DXF){DXF.disconnect();DXF=null}const L=[...document.querySelectorAll('#dbody .dcard[data-k]')];const fill=d=>{const q=d.querySelector('.dpic');if(!q||q.dataset.b33)return;const k=d.dataset.k;const h=body33(k,'stand');if(!h){if(!q.firstElementChild)q.innerHTML=__ev('animal')(k);return}
 q.dataset.b33='1';q.innerHTML=(d.classList.contains('unk')?'':hab(k))+`<span class="db33${SEA[k]&&HAB[k]==='sea'?' sw':''}">${h}</span>`};
 L.forEach(d=>{if(d.querySelector('.dpic'))d.classList.add('dc33')});if(typeof IntersectionObserver!=='function'){L.forEach(fill);return}
 const T=L.map(d=>d.getBoundingClientRect().top),far=[];L.forEach((d,i)=>{if(T[i]<innerHeight*1.1)fill(d);else far.push(d)});if(!far.length)return;
 DXF=new IntersectionObserver(E=>E.forEach(x=>{if(!x.isIntersecting)return;try{DXF.unobserve(x.target)}catch(e){}fill(x.target)}),{rootMargin:'800px 0px'});far.forEach(d=>DXF.observe(d))}catch(e){console.log('dex33',e)}}
// 省電：68 隻不要一起動。看不到的格子完全不動；看得到的每 4 秒輪流 3 隻眨眨眼（點一下照樣會跳）
let DXT=0,DXO=null;
function dexCalm(){try{clearInterval(DXT);if(DXO)DXO.disconnect();DXO=null;const L=[...document.querySelectorAll('#dbody .dcard.dc33')];if(!L.length)return;const on=new Set();
 DXO=typeof IntersectionObserver==='function'?new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting)on.add(x.target);else{on.delete(x.target);x.target.classList.remove('dcgo')}})):null;if(DXO)L.forEach(d=>DXO.observe(d));
 const calm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};let last=[];
 const turn=()=>{if(!document.contains(L[0])){clearInterval(DXT);if(DXO)DXO.disconnect();return}last.forEach(d=>d.classList.remove('dcgo'));last=[];if(document.hidden||calm())return;const V=[...on].filter(d=>!d.classList.contains('unk'));for(let i=0;i<3&&V.length;i++){const d=V.splice(Math.floor(Math.random()*V.length),1)[0];d.classList.add('dcgo');last.push(d)}};
 setTimeout(turn,900);DXT=setInterval(turn,4000)}catch(e){console.log('dexcalm',e)}}
{const _d=SCREENS.dex;SCREENS.dex=function(){const r=_d.apply(this,arguments);dexFix();dexCalm();return r}}
/* ---------- 3. 故事屋：每一本都像一本書的封面（那本書的場景＋主角全身） ---------- */
// 把一張 <svg …> 放進另一張圖：位置 x,y（左上）、寬 w
const put33=(s,x,y,w,o={})=>{s=String(s||'').trim();const m=s.match(/^<svg\b([^>]*)>/);if(!m)return '';const vb=(m[1].match(/viewBox="([^"]+)"/)||[])[1]||'0 0 100 100';const [,,vw,vh]=vb.split(/[\s,]+/).map(Number);const h=w*vh/vw;
 const t=`<svg x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" overflow="visible">${s.slice(m[0].length)}`;return o.flip?`<g transform="translate(${f1(2*x+w)} 0) scale(-1 1)">${t}</g>`:o.rot?`<g transform="rotate(${o.rot} ${f1(x+w/2)} ${f1(y+h/2)})">${t}</g>`:t};
// 角色：腳踩在 (cx,fy)，高 h（圖是 100×100，腳在 y≈94）
const who33=(s,cx,fy,h,o)=>{const k=h/88;return put33(s,cx-50*k,fy-94*k,100*k,o)};
const hero33=(cx,fy,h)=>{const s=String(__ev("actor('P')"));const vb=(s.match(/viewBox="([^"]+)"/)||[])[1]||'0 0 120 172';const [,,w,H]=vb.split(/[\s,]+/).map(Number);return put33(s,cx-h*w/H/2,fy-h*.985,h*w/H)};
const pet33=(cx,fy,w,o)=>{try{const s=String(__ev('myPet()'));return put33(s,cx-w/2,fy-w*.94,w,o)}catch(e){return ''}};
const ico33=(k,x,y,w,o)=>{try{return put33(String(__ev('ICONART['+JSON.stringify(k)+']')||''),x,y,w,o)}catch(e){return ''}};
const shd33=(x,y,a)=>e(x,y,a,a*.16,'#2A1E50',' opacity=".2"');
// 場景裁一塊：vx＝從左邊哪裡開始（場景 800×400），vw＝寬
const scn33=(k,vx,vy=0,vh=400)=>{let h='';try{h=clean33(typeof k==='function'?k():String(__ev('sbg('+JSON.stringify(k)+')')||''),1)}catch(e){console.log('cover bg',k,e)}return `<svg x="0" y="0" width="300" height="400" viewBox="${vx} ${vy} ${f1(vh*.75)} ${vh}" preserveAspectRatio="xMidYMid slice">${h}</svg>`};
const PR33={
 carrot:(x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${p('M-13 -20Q0 -30 13 -20Q12 14 0 46Q-12 14 -13 -20Z','#FF9A3E')}${p('M4 -24Q13 -22 13 -20Q12 14 0 46Q6 8 4 -24Z','#EE7A28',' opacity=".55"')}${l('M-9 -8H-1M-8 6H2M-4 20H3','#E8762A',2)}${l('M-6 -14Q-4 -20 0 -21','#FFFFFF',2.6,' opacity=".6"')}${p('M0 -24Q-16 -32 -16 -46Q-4 -44 -1 -30Q-4 -50 3 -58Q10 -48 3 -30Q8 -44 19 -44Q17 -30 0 -24Z','#5CBE62')}</g>`,
 brush:(x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><rect x="-4" y="-10" width="8" height="66" rx="4" fill="#5CB8F2"/><rect x="-2.4" y="-6" width="2" height="54" rx="1" fill="#FFFFFF" opacity=".6"/><rect x="-5" y="-30" width="10" height="22" rx="3" fill="#4AA4E4"/><rect x="4" y="-30" width="9" height="20" rx="2" fill="#FFFFFF"/>${[-26,-21,-16].map(q=>l(`M5 ${q}H12`,'#CFE4F6',1.2)).join('')}${p('M6 -34Q12 -40 18 -34Q22 -28 16 -26Q8 -28 6 -34Z','#BFF0F6')}</g>`,
 sunpot:(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${shd33(0,0,26)}${l('M0 -34V-74','#5CAE5A',5)}${p('M0 -48Q-20 -58 -24 -46Q-12 -38 0 -44ZM0 -42Q20 -54 25 -41Q12 -32 0 -38Z','#7CCB6A')}${Array.from({length:12},(_,i)=>`<ellipse cx="0" cy="-21" rx="6" ry="11" fill="${i%2?'#FFC83E':'#FFD968'}" transform="translate(0 -86) rotate(${i*30})"/>`).join('')}${c(0,-86,13.6,'#A86A3A')}${c(-3,-89,4,'#C88A50')}${p('M-20 -36H20L15 0H-15Z','#EE8A5C')}<rect x="-23" y="-42" width="46" height="10" rx="4" fill="#F8A078"/>${l('M-14 -28L-11 -6','#FFFFFF',3,' opacity=".4"')}</g>`,
 tulip:(x,y,k=1,a='#FF7FA8')=>`<g transform="translate(${x} ${y}) scale(${k})">${l('M0 0V-30','#5CAE5A',4)}${p('M0 -6Q-14 -16 -13 -28Q-2 -20 0 -8Q2 -22 13 -26Q13 -12 0 -4Z','#7CCB6A')}${p('M-12 -46L-6 -39L0 -50L6 -39L12 -46Q15 -26 0 -26Q-15 -26 -12 -46Z',a)}${l('M-7 -38Q-8 -32 -4 -30','#FFFFFF',2,' opacity=".6"')}</g>`,
 balloon:(x,y,k,a)=>`<g transform="translate(${x} ${y}) scale(${k})">${l('M0 24Q-6 44 2 66','#FFFFFF',1.6,' opacity=".9"')}${e(0,0,18,22,a)}${p('M-4 21L4 21L0 27Z',a)}${e(-6,-8,4,7,'#FFFFFF',' opacity=".55" transform="rotate(24 -6 -8)"')}</g>`,
 heart:(x,y,k=1,a='#FF7FA8')=>`<g transform="translate(${x} ${y}) scale(${k})">${p('M0 10C-16 0 -13 -13 -5 -12Q-1 -11 0 -6Q1 -11 5 -12C13 -13 16 0 0 10Z',a)}${e(-5.4,-6.4,2.4,1.6,'#FFFFFF',' opacity=".7"')}</g>`,
 star:(x,y,r,a='#FFD75A')=>p(Array.from({length:10},(_,i)=>{const q=i%2?r*.46:r,t=-Math.PI/2+i*Math.PI/5;return (i?'L':'M')+f1(x+q*Math.cos(t))+' '+f1(y+q*Math.sin(t))}).join('')+'Z',a,` stroke="${a}" stroke-width="${f1(r*.25)}" stroke-linejoin="round"`)+c(x-r*.2,y-r*.2,r*.16,'#FFFFFF',' opacity=".8"'),
 note:(x,y,k,a)=>`<g transform="translate(${x} ${y}) scale(${k})">${l('M0 0V-26L16 -30V-4',a,4)}${e(-5,1,6.4,4.6,a,' transform="rotate(-18 -5 1)"')}${e(11,-3,6.4,4.6,a,' transform="rotate(-18 11 -3)"')}</g>`,
 mag:(x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><rect x="-4.4" y="18" width="8.8" height="34" rx="4.4" fill="#E89A4A"/>${c(0,0,21,'#FFD07A')}${c(0,0,16,'#CDEFFF')}${l('M-9 -3Q-7 -10 0 -11','#FFFFFF',3.4,' opacity=".9"')}</g>`,
 paddle:(x,y,k=1,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><rect x="-3" y="14" width="6" height="44" rx="3" fill="#C8925A"/>${c(0,0,21,'#FFFFFF')}${c(0,0,18,'#4CC08A')}${c(0,-7,3.6,'#FFFFFF')}${l('M0 -2V5M0 -1L-6 4M0 -1L6 3M0 5L-5 12M0 5L6 11','#FFFFFF',3)}</g>`,
 cap:(cx,cy,k,a,b)=>`<g transform="translate(${cx} ${cy}) scale(${k})">${p('M-21 3Q-22 -17 0 -18Q22 -17 21 3Q0 -4 -21 3Z',a)}${p('M-23 2Q0 -7 23 2Q24 8 17 7Q0 1 -17 7Q-24 8 -23 2Z',b)}${l('M-13 -5Q-11 -12 -4 -14','#FFFFFF',2.4,' opacity=".6"')}</g>`,
 helmet:(cx,cy,k)=>`<g transform="translate(${cx} ${cy}) scale(${k})">${p('M-20 2Q-21 -19 0 -20Q21 -19 20 2Z','#FFC83E')}${p('M-4 -20Q0 -24 4 -20L5 0H-5Z','#F2A62A')}${p('M-26 3Q0 -6 26 3Q27 9 20 8Q0 2 -20 8Q-27 9 -26 3Z','#F2A62A')}${c(0,-5,5,'#FFFFFF')}${p('M0 -9q4 4 0 7q-4 -3 0 -7z','#EE5A4A')}${l('M-13 -6Q-12 -13 -6 -15','#FFFFFF',2.4,' opacity=".7"')}</g>`,
 rainbow:(x,y,r)=>['#FF8FA8','#FFC27A','#FFE888','#9CE0A0','#90CCFF','#C4A8FF'].map((q,i)=>`<path d="M${x-r+i*r*.075} ${y}A${f1(r-i*r*.075)} ${f1(r-i*r*.075)} 0 0 1 ${x+r-i*r*.075} ${y}" stroke="${q}" stroke-width="${f1(r*.08)}" fill="none" opacity=".9"/>`).join(''),
 letter:(x,y,k,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><rect x="-22" y="-15" width="44" height="30" rx="4" fill="#FFFFFF"/>${l('M-20 -12L0 4L20 -12','#E8C8D8',2.4)}<g transform="translate(0 2) scale(.6)">${p('M0 10C-16 0 -13 -13 -5 -12Q-1 -11 0 -6Q1 -11 5 -12C13 -13 16 0 0 10Z','#FF7FA8')}</g></g>`
};
// 小熊的房間（晚上）：大圓窗、月亮、星星、暖暖的小燈、床
const bearRoom=()=>k33(({lg,rg})=>`<rect width="300" height="400" fill="${lg('#5A4AA8','#7A64C4')}"/>`+[20,70,120,170,220,270].map(x=>`<rect x="${x}" width="18" height="290" fill="#FFFFFF" opacity=".045"/>`).join('')
  +c(196,184,82,'#F2C98A')+c(196,184,72,lg('#1E2468','#4A58B8'))+c(234,162,21,'#FFF2B8')+c(225,157,17.4,'#262C74')+[[150,150,5],[176,196,4],[218,214,5],[250,200,4],[190,138,3.4],[150,196,3]].map(([x,y,r])=>PR33.star(x,y,r,'#FFE27A')).join('')+p('M126 206Q150 192 178 210Q216 190 264 204A72 72 0 0 1 128 214Z','#3A4698')+l('M196 112V256M124 184H268','#F2C98A',5)
  +p('M96 104Q124 150 112 214Q106 250 90 268H64V104Z',lg('#FF9EC0','#E8709C'))+p('M290 104Q268 150 280 214Q284 250 296 268H300V104Z',lg('#FF9EC0','#E8709C'))+l('M80 112Q90 180 78 260','#FFFFFF',3,' opacity=".25"')+'<rect x="54" y="96" width="246" height="11" rx="5.5" fill="#C8925A"/>'
  +`<rect y="290" width="300" height="110" fill="${lg('#B8804E','#8E5C3A')}"/>`+l('M0 322H300M0 356H300','#7A4C30',1.6,' opacity=".4"')+'<rect y="284" width="300" height="9" fill="#EADCF8"/>'
  +e(150,366,140,28,'#6AA8E8')+e(150,366,122,22,'#8CC4F6')+e(150,366,100,16,'#A8D6FC')
  +`<circle cx="256" cy="262" r="60" fill="${rg('#FFE28C','#FFE28C')}" opacity=".18"/><circle cx="256" cy="262" r="36" fill="#FFE28C" opacity=".2"/>`+'<rect x="230" y="286" width="54" height="56" rx="5" fill="#C8925A"/><rect x="237" y="294" width="40" height="18" rx="3" fill="#E0AC74"/>'+c(257,303,3,'#8E5C3A')+l('M257 286V270','#F2D9A8',4)+p('M242 270L249 246H265L272 270Z','#FFE08A'),'0 0 300 400');
/* id → 封面：bg 場景、vx 從場景哪裡裁、dr 前面的角色和東西 */
const CV={
 carrot:{bg:'creek38',vx:70,sp:'#4CA868',dr:()=>shd33(150,356,70)+who33(body33('bunny','wave'),128,352,210)+PR33.carrot(224,290,1.5,14)},
 bear:{bg:()=>bearRoom(),vx:0,sp:'#5A4AA8',dr:()=>shd33(118,362,60)+who33(body33('bear','stand'),118,358,188)},
 lion:{bg:'bath69',vx:250,sp:'#3EA4C8',dr:()=>shd33(140,360,66)+who33(body33('lion','wave'),138,356,214)+PR33.brush(236,290,1.5,16)+bub([[58,170,9],[84,150,6],[246,166,8],[230,146,5],[40,206,6]])},
 bird:{bg:'meadow37',vx:300,sp:'#4C9CE8',dr:()=>l('M34 330Q90 340 110 290','#FFFFFF',4,' stroke-dasharray="2 12" opacity=".9"')+who33(body33('bird','wave'),158,298,176,{rot:-8})+put33(sea33('butterfly'),216,146,62,{rot:14})+PR33.heart(66,176,1.2)},
 squirrel:{bg:'home31',vx:210,sp:'#E08A4A',dr:()=>shd33(120,360,64)+who33(body33('squirrel','wave'),122,356,204)+PR33.sunpot(236,362,1.25)},
 duck:{bg:'market',vx:330,sp:'#F2B43A',dr:()=>shd33(150,360,60)+who33(body33('duck','wave'),150,356,196)},
 night:{bg:'desk91',vx:450,sp:'#8A6AD0',dr:()=>shd33(122,366,52)+hero33(122,364,238)+pet33(228,366,104)+PR33.star(246,176,10)+PR33.star(268,206,6)},
 dolphin:{bg:'sea',vx:250,sp:'#2E86C8',dr:()=>put33(sea33('dolphin'),40,136,210)+put33(sea33('fish'),176,256,96,{flip:1})+bub([[60,160,7],[250,170,7],[240,236,5],[90,330,6],[70,306,4]])},
 snail:{bg:'garden',vx:330,sp:'#6CAE4A',dr:()=>PR33.balloon(74,176,1,'#FF8FA8')+PR33.balloon(112,160,.8,'#FFD24D')+shd33(156,352,78)+who33(EX.snail(),156,350,172)},
 snow:{bg:()=>window.ART33&&ART33.town?ART33.town('snow'):String(__ev("sbg('ice')")),vx:250,sp:'#5AA0E0',dr:()=>shd33(150,356,66)+who33(body33('snowman','wave'),142,352,214)+PR33.tulip(244,364,1.3)+PR33.tulip(48,368,1,'#FFC24D')},
 fire:{bg:'fire46out',vx:270,sp:'#E85A4A',dr:()=>shd33(140,360,62)+who33(body33('dogshiba','wave'),138,356,214)+PR33.helmet(...HATP.dogshiba(138,356,214))+who33(body33('kitten','stand'),244,364,104)},
 cross:{bg:'traffic17',vx:250,sp:'#4CB07A',dr:()=>shd33(140,360,62)+who33(body33('dogcorgi','wave'),130,356,214)+PR33.cap(...HATP.dogcorgi(130,356,214),'#4CC08A','#2E9A6C')+PR33.paddle(232,264,1.4,10)},
 clinic:{bg:'clinic43doc',vx:120,sp:'#5CB8C8',dr:()=>shd33(150,360,62)+who33(RB0('owl','wave'),150,356,206)+PR33.heart(248,176,2)+PR33.heart(60,190,1.3,'#FFB45E')},
 mood:{bg:'mood14',vx:250,sp:'#F29AB8',dr:()=>PR33.rainbow(150,262,124)+shd33(150,350,62)+who33(EX.cloud(),150,348,190)+PR33.heart(50,318,1.3)+PR33.star(256,300,11)},
 slide:{bg:'playground91',vx:30,sp:'#F28A5C',dr:()=>shd33(104,362,54)+who33(body33('bear','wave'),104,358,186)+shd33(220,364,42)+who33(body33('bunny','wave'),218,360,148)},
 trash:{bg:'recycle',vx:60,sp:'#3EA88A',dr:()=>shd33(104,364,50)+hero33(104,362,226)+shd33(222,364,46)+who33(EX.bin(),222,362,158)},
 metro:{bg:'metro41',vx:240,sp:'#4C8CD8',dr:()=>shd33(108,364,50)+hero33(108,362,226)+shd33(220,364,44)+who33(body33('granny30','stand'),220,361,164)},
 libvoice:{bg:'library42',vx:250,sp:'#A86A3A',dr:()=>shd33(150,362,62)+who33(body33('owl42'),150,358,212)},
 mypainting:{bg:'museum45',vx:200,sp:'#3E9A9A',dr:()=>shd33(150,362,70)+who33(body33('peacock45','wave'),150,358,214)},
 orangehelmet:{bg:'park49',vx:330,sp:'#F28A3A',dr:()=>shd33(150,360,90)+who33(body33('cat49bike'),150,356,220)},
 homedetective:{bg:'home50',vx:330,sp:'#3E62B0',dr:()=>shd33(130,362,62)+who33(body33('bearcop47','wave'),130,358,212)+PR33.mag(244,250,1.25,-20)},
 earthspin:{bg:'sky51earth',vx:200,sp:'#4A4AA8',dr:()=>shd33(150,362,52)+who33(body33('didi51'),150,358,196)},
 dropjourney:{bg:'river53',vx:260,sp:'#3E9AD8',dr:()=>shd33(150,360,52)+who33(body33('drop53','wave'),150,356,204)},
 hello30:{bg:'beach60',vx:170,sp:'#2EA8A8',dr:()=>shd33(136,362,62)+who33(body33('kiwi30','wave'),136,358,200)+PR33.letter(238,196,1.25,12)+PR33.heart(206,150,1)},
 suitcase30:{bg:'airport56',vx:60,sp:'#8A7AE0',dr:()=>shd33(116,362,52)+who33(body33('bunny30','wave'),116,358,214)+ico33('i:b30_suitcase',182,266,100)},
 hamster31:{bg:'class61',vx:260,sp:'#E89A4A',dr:()=>shd33(150,362,64)+who33(body33('hamster31'),150,358,196)},
 bell31:{bg:'music61',vx:300,sp:'#B8703A',dr:()=>shd33(130,362,60)+who33(body33('owl_teacher','wave'),130,358,206)+ico33('i:b31_bell',206,232,76)+PR33.note(58,150,1,'#FF8FB8')+PR33.note(236,140,.9,'#5CB8F2')},
 kala32:{bg:'field67',vx:260,sp:'#E06A4A',dr:()=>shd33(140,362,50)+who33(body33('kala','wave'),140,358,220)+ico33('i:b32_flag',210,236,82)},
 train32:{bg:'night70',vx:160,sp:'#6A5AC0',dr:()=>shd33(130,362,58)+who33(body33('koala32'),128,358,200)+ico33('i:b32_train',196,276,92)},
 sorry33:{bg:'bk34studio',vx:240,sp:'#E0606E',dr:()=>window.BK34?BK34.cover('sorry33'):''},
 last33:{bg:'bk34track',vx:250,sp:'#4CA86A',dr:()=>window.BK34?BK34.cover('last33'):''}
};
// 帽子的位置：ROUND31 狗狗的頭頂（100×100 圖上的 x,y,大小）
const HATP={dogshiba:(cx,fy,h)=>hp33(cx,fy,h,50,21,.72),dogcorgi:(cx,fy,h)=>hp33(cx,fy,h,50,20,.66)};
const hp33=(cx,fy,h,x,y,k)=>{const q=h/88;return [f1(cx+(x-50)*q),f1(fy+(y-94)*q),f1(k*q)]};
function coverSVG(id){const V=CV[id];if(!V)return '';
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="450" height="600">${typeof V.bg==='function'&&V.bg===CV.bear.bg?put33(V.bg(),0,0,300):scn33(V.bg,V.vx,V.vy||0,V.vh||400)}<defs><linearGradient id="cv33a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".12"/><stop offset=".3" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".62" stop-color="#2A1E50" stop-opacity="0"/><stop offset="1" stop-color="#2A1E50" stop-opacity=".3"/></linearGradient><radialGradient id="cv33b" cx=".5" cy=".6" r=".5"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".5"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient></defs><rect width="300" height="400" fill="url(#cv33a)"/><ellipse cx="150" cy="250" rx="150" ry="130" fill="url(#cv33b)"/>${V.dr()}</svg>`}
const CC33={};
function coverURL(id){let key=id;if(/night|trash|metro/.test(id)){try{key+=JSON.stringify(__ev('S.look'))+__ev('typeof S.hero==="string"?S.hero:""')}catch(e){}}
 if(CC33[key])return CC33[key];
 const d=new DOMParser().parseFromString('<body>'+coverSVG(id)+'</body>','text/html').body.firstElementChild;if(!d)return '';
 const s=new XMLSerializer().serializeToString(d);return CC33[key]=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}))}
let IO33=null;
function paint33(q){if(q.dataset.b33==='2')return;q.dataset.b33='2';const id=q.dataset.bid;try{const u=coverURL(id);if(!u){q.dataset.b33='0';return}const im=new Image();im.alt='';im.decoding='async';im.draggable=false;im.onload=()=>{if(q.isConnected){q.replaceChildren(im);q.classList.add('ok')}};im.onerror=()=>{console.log('cover img',id)};im.src=u}catch(e){console.log('cover',id,e)}}
function houseFix(){try{const L=[...document.querySelectorAll('#screen .sgrid:not(.advgrid) .scover[data-i]')];if(!L.length)return;const g=L[0].parentElement;g.classList.add('bk33g');
 if(IO33)IO33.disconnect();IO33=typeof IntersectionObserver==='function'?new IntersectionObserver(E=>E.forEach(x=>{if(x.isIntersecting){IO33.unobserve(x.target);paint33(x.target)}}),{rootMargin:'500px 0px'}):null;
 L.forEach(b=>{const i=+b.dataset.i;let B=null;try{B=__ev('STORYBOOK['+i+']')}catch(e){}const q=b.querySelector('.sc-art');if(!B||!q||!CV[B.id]||b.classList.contains('bk33'))return;
  b.classList.add('bk33');b.style.setProperty('--sp',CV[B.id].sp);q.dataset.bid=B.id;
  const t=document.createElement('span');t.className='bk33t';const tb=b.querySelector(':scope>b');if(tb)t.appendChild(tb);b.appendChild(t);
  IO33?IO33.observe(q):paint33(q)})}catch(e){console.log('house33',e)}}
{const _h=SCREENS.storyhouse;SCREENS.storyhouse=function(){const r=_h.apply(this,arguments);houseFix();return r}}
/* ---------- 3b. 全遊戲：還是「一顆頭」的動物換成全身 ---------- */
// 貓頭鷹（沒穿醫生袍的）：圖鑑、題目選項用
const OWL33=tea=>window.CAST5&&CAST5.wired?CAST5.draw('owl','stand',{plain:1,glasses:tea?1:0,hatF:tea?CAST5.HAT.grad:null,nkF:tea?I=>CAST5.bow(I,'#FF7FA8',50,57.6,.9):null}):k33(({lg,rg})=>{const b=rg('#C9B4F6','#9D82E0','#7458BC'),w=lg('#8A6CD4','#6448AC'),t=rg('#FFFFFF','#F2EAFF','#D8C8F6');
 return e(50,95,24,3.4,'#2A1E50',' opacity=".17"')+l('M41 86L37 94M41 86V95M41 86L45 94M59 86L55 94M59 86V95M59 86L63 94','#F5A93A',3)
  +p('M24 48Q10 62 19 84Q30 80 33 66ZM76 48Q90 62 81 84Q70 80 67 66Z',w)+p('M27 20Q28 6 24 3Q38 5 44 14H56Q62 5 76 3Q72 6 73 20Q82 34 79 60Q76 90 50 90Q24 90 21 60Q18 34 27 20Z',b)
  +e(50,70,19,18,t)+l('M40 64q3 4 6 0M50 64q3 4 6 0M45 71q3 4 6 0M55 71q3 4 5 0M41 78q3 4 6 0M51 78q3 4 6 0','#B49CE8',1.7,' opacity=".85"')
  +c(37,38,13.4,t)+c(63,38,13.4,t)+eye(38.4,38.4,5.4)+eye(61.6,38.4,5.4)+p('M50 43L45.6 48Q50 56 54.4 48Z','#FFB43A')+blush(27,51,4)+blush(73,51,4)+l('M30 18Q34 12 42 13','#FFFFFF',3,' opacity=".5"')
  // 貓頭鷹老師：圓眼鏡、學士帽、蝴蝶結
  +(tea?`<circle cx="37" cy="38" r="13.6" fill="none" stroke="#F2B43A" stroke-width="2.6"/><circle cx="63" cy="38" r="13.6" fill="none" stroke="#F2B43A" stroke-width="2.6"/>`+p('M37 13Q50 18 63 13V20Q50 25 37 20Z','#3E4A98')+p('M50 2L77 10L50 18L23 10Z',lg('#6A78D8','#4A58B4'))+l('M50 10L72 12V22','#FFD24D',1.8)+c(72,23.6,2.6,'#FFD24D')+p('M50 60L40 55V65ZM50 60L60 55V65Z','#FF7FA8')+c(50,60,2.6,'#E8588A'):'')});
// 這些圖原本只畫一顆頭（其他的本來就是整隻）
const HEAD33=new Set('bunny bear frog kitten squirrel owl deer hedgehog dog pig duck mouse elephant giraffe lion dogshiba pupshiba dogcorgi pupcorgi dogpoodle puppoodle dogdach pupdach doghusky puphusky dogfu pupfu blackbear leopardcat cow polarbear dolphin'.split(' '));
const NOSW='.pz9map,.wrcv,canvas,[data-keephead]';
function swap33(){try{const L=document.querySelectorAll('svg[data-an]');const T=[];
 L.forEach(s=>{if(s.dataset.fb||s.dataset.h33)return;const k=s.getAttribute('data-an');if(!HEAD33.has(k))return;const pa=s.parentElement;if(!pa||pa.closest('svg')||s.closest(NOSW))return;T.push([s,k])});
 if(!T.length)return;const Z=T.map(([s])=>{const r=s.getBoundingClientRect();return r.width});
 T.forEach(([s,k],i)=>{if(Z[i]===0)return;if(Z[i]<34){return}s.dataset.h33='1';const h=k==='owl'?OWL33(!!s.closest('.eact')):body33(k,'stand');const m=String(h).match(/^<svg[^>]*?viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);if(!m)return;s.setAttribute('viewBox',m[1]);s.innerHTML=m[2];s.style.overflow='visible';s.dataset.fb=k;s.classList.add('b33full')})}catch(e){console.log('swap33',e)}}
{let q=0;const run=()=>{q=0;swap33()};const ask=()=>{if(!q)q=requestAnimationFrame(run)};new MutationObserver(M=>{for(const m of M)if(m.addedNodes.length){ask();break}}).observe(document.body,{childList:true,subtree:true})}
/* ---------- 4. 海豚、鮭魚、海龜、小魚、鯨魚：在水裡一律用游的（不坐推車） ---------- */
// 會自動換全身的地方都經過 window.roundBody；海豚、鮭魚原本拿到的是「坐水箱推車」，改成游泳的樣子。到家裡作客（n25g／n26 用 G25BODY）在陸地上，推車照舊。
const isSea=()=>{try{const s=__ev('S.screen');if(s==='puzzle9')return true;const sc=document.querySelector('#screen .scene,#screen .rscene');if(!sc)return false;const L=__ev('typeof curLevel==="function"?curLevel():(CHAPTERS[S.ch]&&CHAPTERS[S.ch].levels[S.lv])');return !!(L&&/^(sea|map52sea|bay56|river53lake|river53sea|pool48)/.test(L.decor||L.bg||''))}catch(e){return false}};
const SWIM={dolphin:1,salmon:1,fish:1,octopus:1,crab:1,butterfly:1};
if(RB0){const rb=function(k,pose,o){if(SWIM[k])return sea33(k)||RB0(k,pose,o);if(k==='turtle'&&isSea())return sea33('turtle');return RB0(k,pose,o)};
 Object.assign(rb,RB0);rb.has=function(k,pose){if(SWIM[k])return !pose||pose==='stand'||pose==='wave';return RB0.has(k,pose)};window.roundBody=rb}
// 直接拿 G25BODY 的地方（第 51～55 章故事、題目）：不是在家裡作客，也用游的
const LAND33=/^(visit25|home29|living31|study31|room|pm32visit|bath24|pcbox25|title|park|album)$/;
try{const B=window.G25BODY;if(B)['dolphin','salmon'].forEach(k=>{const f=B[k];if(typeof f!=='function'||f.__sw33)return;const g=function(pose){let sc='';try{sc=__ev('S.screen')}catch(e){}return LAND33.test(sc)?f.apply(this,arguments):(sea33(k)||f.apply(this,arguments))};g.__sw33=1;g.cart=f;B[k]=g})}catch(e){console.log('swim g25',e)}
window.SEA33={draw:sea33,list:Object.keys(SEA),body:body33,extra:EX,isSea,hab,hk:k=>HAB[k]};

// 世界大拼圖：海裡的動物只在大海的地方游（印度洋、太平洋），不會站在南極洲的邊邊、也不會游到陸地上；蓋在地圖上跟著地圖的大小走
{const _z=SCREENS.puzzle9;if(typeof _z==='function')SCREENS.puzzle9=function(){const r=_z.apply(this,arguments);try{const st=document.getElementById('pz9st');if(st){
 const fit=()=>{const sea=st.querySelector('.gc9sea'),mp=st.querySelector('#pz9map svg');if(!sea)return;const m=st.querySelector('#pz9map');sea.style.visibility=(!mp||(m&&m.classList.contains('roll')))?'hidden':'';if(!mp)return;const a=st.getBoundingClientRect(),b=mp.getBoundingClientRect();if(b.width<50)return;const L=getComputedStyle(st);
  sea.classList.add('sea33');sea.style.left=f1(b.left-a.left-(parseFloat(L.borderLeftWidth)||0))+'px';sea.style.top=f1(b.top-a.top-(parseFloat(L.borderTopWidth)||0))+'px';sea.style.width=f1(b.width)+'px';sea.style.height=f1(b.height)+'px'};
 // 卡片的圖：歐洲只留主要的陸地（右邊遠遠的小點拿掉、放大置中）；南極洲拉高一點，跟別張一樣大
 const cards=()=>st.querySelectorAll('.pz9pc[data-k="eu"],.pz9pc[data-k="an"]').forEach(b=>{if(b.dataset.b33)return;const sv=b.querySelector('.pz9pv svg'),p=sv&&sv.querySelector('path');if(!p||!sv.getBoundingClientRect().width)return;b.dataset.b33=1;try{
  if(b.dataset.k==='an'){const q=p.getBBox();sv.setAttribute('viewBox',[q.x-2,q.y-1.5,q.width+4,q.height+3].map(f1).join(' '));sv.setAttribute('preserveAspectRatio','none');return}
  const Q=p.getAttribute('d').split(/(?=M)/).filter(x=>x.trim()).map(d=>{const c=p.cloneNode();c.setAttribute('d',d);sv.appendChild(c);const q=c.getBBox();c.remove();return {d,q,a:q.width*q.height}});const M=Q.reduce((a,b)=>b.a>a.a?b:a).q;
  const K=Q.filter(({q})=>q.x<M.x+M.width*1.04&&q.x+q.width>M.x-M.width*.5&&q.y<M.y+M.height*1.1&&q.y+q.height>M.y-M.height*.25);const x0=Math.min(...K.map(k=>k.q.x)),y0=Math.min(...K.map(k=>k.q.y)),x1=Math.max(...K.map(k=>k.q.x+k.q.width)),y1=Math.max(...K.map(k=>k.q.y+k.q.height));
  p.setAttribute('d',K.map(k=>k.d).join(''));p.setAttribute('stroke-width','.5');sv.setAttribute('viewBox',[x0-1,y0-1,x1-x0+2,y1-y0+2].map(f1).join(' '))}catch(e){console.log('card33',e)}});
 const iv=setInterval(()=>{if(!document.contains(st)){clearInterval(iv);return}fit();cards();},250)}}catch(e){console.log('sea33',e)}return r}}
/* ---------- 5. 農場：三盆長一樣的時候只講一次；鎖住的種子卡不蓋到對話框 ---------- */
// 「向日葵 長高了！小番茄 長高了！草莓 長高了！」→「向日葵、小番茄、草莓 長高了！」：名字和那一句都是原本錄好的，只是同一句不重複
const FMNM=()=>{const s=new Set(['鬱金香','牽牛花','紅蘿蔔']);try{Object.values(FM_SEEDS).forEach(x=>x&&x.n&&s.add(x.n))}catch(e){}return s};
// 名字和句子中間留一點點空，才會各自播錄好的檔；黏在一起時「草莓種子睡在土裡，」沒有整句錄音，會變成裝置語音
function once33(parts){if(!Array.isArray(parts))return null;const N=FMNM();let i=0;while(i<parts.length&&!N.has(parts[i]))i++;const P=[];let j=i;while(j+1<parts.length&&N.has(parts[j])&&typeof parts[j+1]==='string'&&!N.has(parts[j+1])){P.push([parts[j],parts[j+1]]);j+=2}
 if(!P.length)return null;const G=[];P.forEach(([n,l])=>{const g=G.find(x=>x[1]===l);if(g)g[0].push(n);else G.push([[n],l])});
 const out=[];G.forEach(([ns,l],k)=>{if(k)out.push({pause:260});ns.forEach(n=>{out.push(n);out.push({pause:120})});out.push(l)});
 return {parts:[...parts.slice(0,i),...(i?[{pause:200}]:[]),...out,...(j<parts.length?[{pause:200}]:[]),...parts.slice(j)],from:P.map(x=>x.join('')).join(''),to:G.map(([ns,l])=>ns.join('、')+l).join('')}}
{const _sy=say;say=function(parts,opt){try{if(S.screen==='farm'){const r=once33(parts);if(r){const b=document.getElementById('fmbub');if(b&&b.textContent.includes(r.from))b.textContent=b.textContent.replace(r.from,r.to);const a=[...arguments];a[0]=r.parts;return _sy.apply(this,a)}}}catch(e){console.log('once33',e)}return _sy.apply(this,arguments)}}
/* ---------- 6. 答案卡、對話、數數題的大象 🐘：原本只有一顆頭，換成跟其他動物一樣坐著的圓潤全身（顏色照圖鑑的大象） ---------- */
{const E=[25.8,38.2].map(x=>`<ellipse cx="${x}" cy="23" rx="2" ry="2.5" fill="#3A2A5C"/><circle cx="${x+.7}" cy="22" r=".85" fill="#fff"/>`).join('');
 const el=IA(`<ellipse cx="32" cy="59" rx="17" ry="2.6" fill="#3A2A5A" opacity=".14"/><path d="M18 50 Q11 50 9.6 44" stroke="#8E9FD8" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M9 45.4 Q5.8 42.2 8.4 38.8 Q12 41 11 45Z" fill="#7F90CC"/>
<ellipse cx="32" cy="46" rx="15.6" ry="12" fill="url(#b_b33el)"/><ellipse cx="32" cy="49" rx="9" ry="7.4" fill="#E6ECFB"/><ellipse cx="18.4" cy="46.4" rx="3.8" ry="5.2" fill="url(#b_b33el)"/><ellipse cx="45.6" cy="46.4" rx="3.8" ry="5.2" fill="url(#b_b33el)"/>
<ellipse cx="24.4" cy="56.2" rx="5.8" ry="3.6" fill="#8E9FD8"/><ellipse cx="39.6" cy="56.2" rx="5.8" ry="3.6" fill="#8E9FD8"/><path d="M21.4 57.6 v1 M24.4 58 v1 M27.4 57.6 v1 M36.6 57.6 v1 M39.6 58 v1 M42.6 57.6 v1" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
<ellipse cx="14.4" cy="22.4" rx="10.2" ry="12" fill="#9FB0E6" transform="rotate(8 14.4 22.4)"/><ellipse cx="49.6" cy="22.4" rx="10.2" ry="12" fill="#9FB0E6" transform="rotate(-8 49.6 22.4)"/><ellipse cx="14.8" cy="23" rx="6.2" ry="8" fill="#FFBFD2" transform="rotate(8 14.8 23)"/><ellipse cx="49.2" cy="23" rx="6.2" ry="8" fill="#FFBFD2" transform="rotate(-8 49.2 23)"/>
<circle cx="32" cy="23" r="14" fill="url(#b_b33el)"/><path d="M26.6 32 Q25.6 35 27.6 36.2 M37.4 32 Q38.4 35 36.4 36.2" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M32 28 Q31.6 41.6 43 42.6 Q54.6 43.4 56 37" stroke="#8496D4" stroke-width="7.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 27 Q31.6 41.6 43 42.6 Q54.6 43.4 56 37" stroke="#B9C7F2" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M29.8 32.6 h4.4 M31 36.8 l4.2 -1.6" stroke="#8E9FD8" stroke-width=".9" stroke-linecap="round"/>
${E}<ellipse cx="22" cy="28.4" rx="2.6" ry="1.6" fill="#FF8FAB" opacity=".6"/><ellipse cx="42" cy="28.4" rx="2.6" ry="1.6" fill="#FF8FAB" opacity=".6"/><ellipse cx="25" cy="14" rx="4" ry="2.2" transform="rotate(-30 25 14)" fill="#fff" opacity=".55"/>`,
 `<radialGradient id="b_b33el" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#DCE5FB"/><stop offset=".55" stop-color="#B4C4F2"/><stop offset="1" stop-color="#8E9FD8"/></radialGradient>`);
 ICONART['🐘']=el;if(typeof AN!=='undefined')AN.elephant=`<g transform="translate(4 4) scale(1.44)">${el.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')}</g>`}
/* ---------- 7. 答案卡、猜影子、數數題的長頸鹿 🦒：原本只有頭和脖子，換成站著的圓潤全身（長脖子、身體、四隻腳；顏色照圖鑑的長頸鹿） ---------- */
{const S='#D98A3A',leg=(x,y,c)=>`<path d="M${x} ${y} V55.4" stroke="${c}" stroke-width="5.2" stroke-linecap="round"/><path d="M${x-2.6} 55 h5.2 v1.6 q0 2.4 -2.6 2.4 t-2.6 -2.4Z" fill="#A8693A"/>`,sp=(x,y,a,b,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${S}"${r?` transform="rotate(${r} ${x} ${y})"`:''}/>`;
 const gi=IA(`<ellipse cx="27" cy="59.6" rx="19" ry="2.4" fill="#3A2A5A" opacity=".14"/><path d="M12.6 38 Q6.4 39.6 6.6 46" stroke="#EDB04E" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="6.6" cy="48" rx="2" ry="3" fill="#A8693A"/>
${leg(21.8,44,'#E4A646')}${leg(30.4,44,'#E4A646')}<path d="M34.4 41 Q38.6 32 40.6 20" stroke="#EDB04E" stroke-width="12.4" fill="none" stroke-linecap="round"/><path d="M34.4 41 Q38.6 32 40.6 20" stroke="#FFD27A" stroke-width="10.6" fill="none" stroke-linecap="round"/><path d="M28.6 33.6 Q33 26.6 34.4 17" stroke="#C9783A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="25.4" cy="41.6" rx="15" ry="9.8" fill="url(#b_b33gi)"/>${leg(14,46,'#FFD27A')}${leg(38,45,'#FFD27A')}<ellipse cx="26" cy="47.6" rx="8.4" ry="3.2" fill="#FFF0CC"/>
${sp(18,38.4,3.6,2.8,-14)}${sp(26.4,37,3.4,2.7,10)}${sp(20.8,44,2.6,2)}${sp(31.4,42.6,2.9,2.3,-12)}${sp(38.6,34,2.4,2.9,16)}${sp(37.2,27.6,2,2.4,10)}${sp(42.8,28.4,1.7,2.2,10)}
<path d="M40 8.6 L38.6 4 M48.4 8.6 L49.8 4" stroke="#D9964E" stroke-width="2.6" stroke-linecap="round"/><circle cx="38.4" cy="3.6" r="2.3" fill="#A8693A"/><circle cx="50" cy="3.6" r="2.3" fill="#A8693A"/>
<ellipse cx="32.4" cy="12.6" rx="5.2" ry="2.9" fill="#F6BE5E" transform="rotate(16 32.4 12.6)"/><ellipse cx="56" cy="12.6" rx="5.2" ry="2.9" fill="#F6BE5E" transform="rotate(-16 56 12.6)"/><ellipse cx="32.8" cy="12.8" rx="3" ry="1.4" fill="#FFB8C4" transform="rotate(16 32.8 12.8)"/><ellipse cx="55.6" cy="12.8" rx="3" ry="1.4" fill="#FFB8C4" transform="rotate(-16 55.6 12.8)"/>
<ellipse cx="44.2" cy="15.4" rx="9.8" ry="9.4" fill="url(#b_b33gi)"/><ellipse cx="44.2" cy="20.8" rx="7.6" ry="5.2" fill="#FFF0CC"/><ellipse cx="42" cy="19.8" rx=".9" ry=".7" fill="#A8693A"/><ellipse cx="46.4" cy="19.8" rx=".9" ry=".7" fill="#A8693A"/><path d="M41.6 22.4 Q44.2 24.6 46.8 22.4" stroke="#7A4A2E" stroke-width="1.1" fill="none" stroke-linecap="round"/>
<ellipse cx="39.6" cy="14" rx="1.9" ry="2.4" fill="#3A2A5C"/><circle cx="40.2" cy="13.1" r=".8" fill="#fff"/><ellipse cx="48.8" cy="14" rx="1.9" ry="2.4" fill="#3A2A5C"/><circle cx="49.4" cy="13.1" r=".8" fill="#fff"/><ellipse cx="36.8" cy="18" rx="1.8" ry="1.2" fill="#FF8FAB" opacity=".6"/><ellipse cx="51.6" cy="18" rx="1.8" ry="1.2" fill="#FF8FAB" opacity=".6"/><ellipse cx="40.4" cy="8.8" rx="2.8" ry="1.4" fill="#fff" opacity=".55" transform="rotate(-24 40.4 8.8)"/>`,
 `<radialGradient id="b_b33gi" cx=".4" cy=".28" r=".85"><stop offset="0" stop-color="#FFE9B4"/><stop offset=".55" stop-color="#FFD27A"/><stop offset="1" stop-color="#EDB04E"/></radialGradient>`);
 ICONART['🦒']=gi}
const css=document.createElement('style');css.id='n33b1-css';css.textContent=`
/* 圖鑑 */
.dgrid .dcard.dc33{padding:0 0 8px;overflow:hidden;justify-content:flex-start}
.dcard.dc33 .dpic{position:relative;display:block;width:100%;height:auto;aspect-ratio:100/88;overflow:hidden;border-radius:15px 15px 0 0;margin-bottom:5px}
.dcard.dc33 .dpic .hb33{position:absolute;inset:0;width:100%;height:100%;display:block}
.dcard.dc33 .db33{position:absolute;left:50%;bottom:2%;width:86%;transform:translateX(-50%);display:block;line-height:0}
.dcard.dc33 .db33 svg{width:100%;height:auto;aspect-ratio:1;display:block;overflow:visible}
.dcard.dc33 .db33.sw{bottom:8%;width:80%}
.dcard.dc33.unk .dpic{filter:none;opacity:1;background:linear-gradient(180deg,#5A4CA8,#3C3286)}
.dcard.dc33.unk .db33{filter:brightness(0) invert(.32);opacity:.6}
.dcard.dc33 b{line-height:1.2;padding:0 3px}.dcard.dc33 small{padding:0 3px;line-height:1.25}
/* 故事屋的書 */
.sgrid.bk33g{box-sizing:border-box;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:20px 20px;padding:10px 18px 26px 2px}
.scover.bk33{padding:0;display:block;aspect-ratio:3/4;min-height:0;height:auto;border:0;border-radius:7px 14px 14px 7px;background:var(--sp,#6A5AC0);box-shadow:2px 2px 0 #FFF9EC,4px 3px 0 #E9DBC0,6px 5px 0 #FFF9EC,7px 6px 0 #D8C6A6,0 12px 18px rgba(14,6,40,.45);overflow:visible}
.scover.bk33 .sc-art{position:absolute;inset:0;width:100%;height:100%;border-radius:7px 14px 14px 7px;overflow:hidden;display:block;background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.05))}
.scover.bk33 .sc-art>svg{opacity:0}
.scover.bk33 .sc-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}
.scover.bk33::before{content:"";position:absolute;z-index:2;left:0;top:0;bottom:0;width:9.5%;border-radius:7px 0 0 7px;background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(255,255,255,.28) 34%,rgba(0,0,0,.05) 70%,rgba(0,0,0,.28) 96%,rgba(255,255,255,.35)),var(--sp,#6A5AC0);pointer-events:none}
.scover.bk33::after{content:"";position:absolute;z-index:2;inset:0;border-radius:7px 14px 14px 7px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.3),inset 0 3px 0 rgba(255,255,255,.28);pointer-events:none}
.scover.bk33 .bk33t{position:absolute;z-index:3;left:14%;right:5%;top:5%;min-height:22%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:5px 6px;border-radius:12px;background:linear-gradient(180deg,#FFFDF5,#FFF2D8);box-shadow:0 0 0 2px var(--sp,#6A5AC0),0 4px 8px rgba(30,12,60,.28)}
.scover.bk33 .bk33t b{color:#4A2E78;font-size:clamp(16px,1.75vw,19px);line-height:1.22;text-align:center;text-wrap:balance;margin:0}
.scover.bk33>i{position:absolute;z-index:3;right:5%;bottom:3.5%;margin:0;padding:3px 9px;border-radius:999px;background:#FFF9EC;color:#5A3A8E;font-size:14px;line-height:1.3;box-shadow:0 0 0 1.5px var(--sp,#6A5AC0),0 2px 5px rgba(30,12,60,.3)}
.scover.bk33>i.lk99t{color:#7A4E14;font-size:14px}
.scover.bk33 .new99{z-index:4;top:-9px;right:-10px;box-shadow:0 0 0 2px #FFF9EC,0 3px 6px rgba(60,20,60,.35)}
.scover.bk33.lk99 .sc-art{opacity:.75}
@media (max-width:520px){.sgrid.bk33g{grid-template-columns:repeat(2,1fr);gap:18px 20px}.scover.bk33 .bk33t b{font-size:18px}}
/* 泳池題：深水區的動物頭一定在水面上 */
.s8zone[data-z="neck"] .s8fr>svg.b33full{transform:translateY(-15%)}.s8zone[data-z="deep"] .s8fr>svg.b33full{transform:translateY(-64%)}
/* 游泳的朋友：海豚、小魚的圖頭在左邊，往右游的要轉過來 */
.gc9walk.r>b svg[data-fb="dolphin"],.gc9walk.r>b svg[data-fb="fish"],.gc9walk.r>b svg[data-fb="salmon"]{transform:scaleX(-1)}
.gc9walk.l>b svg[data-fb="dolphin"],.gc9walk.l>b svg[data-fb="fish"],.gc9walk.l>b svg[data-fb="salmon"]{transform:none}
.gc9amb.sea33{inset:auto;overflow:hidden;border-radius:14px}
.gc9amb.sea33 .gc9walk{animation:sea33 11s ease-in-out infinite alternate;animation-delay:calc(var(--n,0) * -3s);left:var(--x);top:var(--y);width:9%;transform:none}
.gc9amb.sea33 .gc9walk>b{width:100%;transform:translateY(-50%)}
.gc9amb.sea33 .gc9walk:nth-child(1){--x:14%;--y:62%!important;width:7%}
.gc9amb.sea33 .gc9walk:nth-child(2){--x:52%;--y:47%!important;--n:1}
.gc9amb.sea33 .gc9walk:nth-child(3){--x:54%;--y:77%!important;--n:2}
.gc9amb.sea33 .gc9walk:nth-child(4){--x:52%;--y:22%!important;--n:3;width:6%}
@keyframes sea33{0%{translate:-14% 0}100%{translate:46% 0}}
body.lite .gc9amb.sea33 .gc9walk,.gc9amb.sea33.still .gc9walk{animation:none}
@media (prefers-reduced-motion:reduce){.gc9amb.sea33 .gc9walk{animation:none}}
/* 圖鑑：往下捲的時候上面是紙的顏色，標題看得清楚；兩個分頁看得出現在在哪一頁 */
body[data-scr="dex"] #screen>.park.stk.stkon>.phead:not(.c431up){background:#FFF9EA;box-shadow:0 0 0 4px #FFF9EA,0 9px 12px -5px rgba(96,60,24,.42)}
body[data-scr="dex"] .dtabs .tab{background:#FFFDF6;color:#6A5A96;border:2px solid #D6C8E8;box-shadow:none;opacity:1}
body[data-scr="dex"] .dtabs .tab[aria-pressed="true"]{background:linear-gradient(180deg,#FFDC85,#FFB94E);color:#4A2460;border-color:#E89A32;box-shadow:0 3px 0 #D98A2A,0 6px 10px rgba(120,70,20,.25)}
/* 圖鑑省電：格子都不動，只有輪到的眨兩次眼（跳格，只重畫四次） */
.dcard.dc33 .dpic *{animation:none!important}
.dcard.dc33.dcgo .db33 .blink{animation:b33blk 2.8s step-end both!important}@keyframes b33blk{0%,38%,73%,100%{transform:scaleY(1)}33%,68%{transform:scaleY(.12)}}
/* 農場：主角、小兔子不被花盆擋住 */
.g22farm.g31f3.b33stack .fmpot{height:30%;bottom:2.5%;left:20%}.g22farm.g31f3.b33stack #fmpot2{left:50%}.g22farm.g31f3.b33stack #fmpot3{left:80%}
.farm.b33stack .fmscene .fmme{right:8%;bottom:33.5%;width:min(31%,23vh)}.farm.b33stack .fmscene .fmhelp{left:29%;bottom:33.5%;width:min(21%,16vh)}
@media (orientation:portrait){.farm.b33stack .fmscene .fmme{width:min(31%,14vh)}}
.g22farm.g31f3.b33stack .fmscene .fmcan{left:5%;right:auto;bottom:34%;width:18%}
.g22farm.g31f3.b33side .fmpot{height:47%;left:30%}.g22farm.g31f3.b33side #fmpot2{left:47%}.g22farm.g31f3.b33side #fmpot3{left:64%}
/* 農場：鎖住的種子卡放左上角，對話框從卡片右邊開始 */
.farm.b33lock .fmscene .h32fshop{top:4%;left:2%}
.farm.b33lock .fmscene .fmbub{left:calc(2% + var(--b33c,84px) + 10px)!important;right:auto;box-sizing:border-box;max-width:min(54%,calc(98% - var(--b33c,84px) - 10px - var(--b33s,90px)))!important}
@media (max-width:700px),(max-height:500px){.farm.b33lock .h32fshop .h32tile{min-width:58px;min-height:0;padding:4px 5px;border-radius:15px}.farm.b33lock .h32fshop .h32ta{width:42px;height:42px}.farm.b33lock .h32fshop .h32tc{font-size:16px}.farm.b33lock .h32fshop .h32cg{width:18px;height:18px}
 .farm.b33lock .fmscene .fmbub{max-width:calc(98% - var(--b33c,68px) - 10px - var(--b33s,56px))!important;padding:5px 10px;font-size:15px!important;line-height:1.3;border-radius:15px}}
@media (max-width:380px),(max-height:380px){.farm.b33lock .fmscene .fmbub{font-size:14px!important;line-height:1.26;padding:4px 9px}}
@media (orientation:landscape) and (max-height:380px){.farm.b33stack .fmscene .fmme{width:min(25%,17.5vh)}}
@media (orientation:portrait) and (max-height:720px){.farm.b33lock .fmscene .fmbub{top:2%!important}.farm.b33lock .fmscene .h32fshop{top:2%}}
/* 農場手機橫放：點點排成短短幾排，場景才會寬，字不用擠 */
@media (orientation:landscape) and (max-height:500px){.farm.farm .fmsteps{max-width:204px;justify-content:center;justify-self:center}}
/* 牙醫：看牙齒的時候，再聽一次的喇叭要在最上面、按得到，不被放大的臉蓋住 */
.dt32play>.dt32spk{z-index:9}
@media (orientation:portrait) and (max-width:520px){.dt32cu .dt32ps{flex-wrap:nowrap;gap:8px}.dt32cu .dt32pz{min-width:0;flex:1 1 0;padding:6px 4px}.dt32cu .dt32pz svg{width:100%}}
@media (orientation:portrait) and (max-height:720px){.dt32cu{justify-content:flex-end}.dt32play:has(.dt32cu) .dt32bench{visibility:hidden}.dt32play>.dt32spk{width:48px;height:48px;top:2%}}
/* 今天的小客人（小手機橫放）：明信片左邊是圖、圖下面放按鈕，右邊整塊寫字，整段看得完 */
@media (max-height:500px) and (min-aspect-ratio:1/1){
 .v25s .v25pnl:has(>.v25pc.front){--v25a:min(52%,calc(2*(min(59vh,240px) - 62px)));display:block;width:calc(100% - 16px);top:6px}
 .v25s .v25pnl>.v25pc.front{width:100%;max-width:100%;height:min(59vh,240px);grid-template-columns:var(--v25a) minmax(0,1fr);box-sizing:border-box}
 .v25s .v25pnl>.v25pc.front .v25pci{height:0;padding-bottom:50%;align-self:start;border-right:0;border-radius:0 0 12px 0}
 .v25s .v25pnl>.v25pc.front .v25pct{padding:8px 14px;gap:6px;min-width:0;border-left:2px dashed #F0D6A8}.v25s .v25pnl>.v25pc.front .v25pct p{font-size:17px;line-height:1.4}
 .v25s .v25pnl:has(>.v25pc.front)>.v25btns{position:absolute;left:8px;bottom:12px;width:calc(var(--v25a) - 18px);flex-direction:row;flex-wrap:nowrap;gap:8px;z-index:3}
 .v25s .v25pnl:has(>.v25pc.front)>.v25btns :is(.btn,.btn2){flex:1 1 0;min-width:0;padding-inline:4px;font-size:18px;white-space:nowrap;min-height:48px}}
@media (max-height:500px) and (min-aspect-ratio:1/1) and (min-width:781px){.v25s .v25pnl:has(>.v25pc.front)>.v25btns :is(.btn,.btn2){white-space:nowrap;font-size:18px;padding-inline:6px}}
@media (max-aspect-ratio:1/1){.v25s .v25pc.front .v25pct p.l1{min-height:calc(clamp(40px,7vmin,58px) + 2px)}}   /* 第一句很短的時候，第二句不要跑到郵票下面 */
/* 小小廚師選單：「開始做！」一打開就看得到，不用往下捲 */
.ch5menu .ch5mc>.ch5go{position:sticky;bottom:0;z-index:3}
@media (orientation:portrait) and (max-height:720px){.ch5 #ch5modes.c31has{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important}.ch5 #ch5modes.c31has .ch5opt{min-height:0!important;padding:5px 2px!important}}
@media (orientation:landscape) and (max-height:380px){.ch5menu .ch5mc{padding:4px 14px 6px!important}.ch5menu .ch5mc .ch5mh .ch5mi,.ch5menu .ch5mc .ch5mh .ch5mi svg{width:36px!important;height:36px!important}.ch5menu .ch5mc .ch5go{height:46px!important;margin-top:3px!important}}
/* 英文「開頭的音」：喇叭放在圖卡下面（橫放手機放在圖卡旁邊），不蓋圖、不蓋字母；圖卡不頂到題目 */
.s11root .s11ph,.play>.s11ph,.s11ph.s11ph{display:grid;grid-template-columns:auto auto;grid-template-rows:auto auto auto;justify-content:center;justify-items:center;gap:8px 6px}
.s11ph.s11ph .s11owl{display:contents}.s11ph.s11ph .s11ow{grid-row:1/3;grid-column:1;height:clamp(150px,26vh,230px)}
.s11ph.s11ph .s11pc{grid-row:1;grid-column:2;align-self:end;margin:0;box-sizing:border-box}.s11ph.s11ph>.s11spk{position:static;grid-row:2;grid-column:2;align-self:start}.s11ph.s11ph>.s11lets{grid-row:3;grid-column:1/3}
@media (max-height:720px){.s11ph.s11ph>.s11spk{width:52px;height:52px;padding:8px}}
@media (orientation:landscape) and (max-height:500px){.s11ph.s11ph{grid-template-columns:auto auto auto;align-items:center;gap:8px 12px}.s11ph.s11ph .s11ow{grid-row:1;height:92px}.s11ph.s11ph .s11pc{width:92px;height:92px;align-self:center}.s11ph.s11ph>.s11spk{grid-row:1;grid-column:3;align-self:center}.s11ph.s11ph>.s11lets{grid-row:2;grid-column:1/4}
 .s11bl .s11owl .s11pc{width:84px;height:84px;margin-bottom:0;box-sizing:border-box}}
/* 超市：喇叭跟星星同一排，帳單整條留給商品、價錢和錢幣 */
.cashier.c90 .c90side{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;row-gap:8px;column-gap:0;position:relative}
.cashier.c90 .c90side>.dnotes{grid-row:1;grid-column:1/3;justify-self:center;align-self:center}
.cashier.c90 .c90side>.c90speak.spk22pin{grid-row:1;grid-column:2;position:relative!important;left:auto!important;top:auto!important;right:auto!important;margin:0 12px 0 0!important}
.cashier.c90 .c90side>.c90bill{grid-row:2;grid-column:1/3;min-width:0}.cashier.c90 .c90side>.dq{grid-row:3;grid-column:1/3;min-width:0}
.cashier.c90.c90land .c90side{align-content:center}.cashier.c90.c90land .c90side>.c90speak.spk22pin{margin:0!important}
/* 小手機直放：錢很多的時候，圖和價錢排一列、錢幣排下面，場景才不會被壓矮；單字卡小一點不蓋到客人的臉 */
@media (orientation:portrait) and (max-width:520px) and (max-height:720px){
 .cashier.c90 .ctable.c90many:not(.c90col) .c90it{display:grid;grid-template-columns:auto auto;justify-content:center;justify-items:center;align-items:center;gap:4px 6px}.cashier.c90 .ctable.c90many:not(.c90col) .c90pc{display:contents}
 .cashier.c90 .ctable.c90many:not(.c90col) .c90it .ce{grid-row:1;grid-column:1;width:32px;height:32px}.cashier.c90 .ctable.c90many:not(.c90col) .c90pc b{grid-row:1;grid-column:2}.cashier.c90 .ctable.c90many:not(.c90col) .c90coins{grid-row:2;grid-column:1/3}
 .cashier.c90 .ctable.c90many:not(.c90col) .c90coin svg{width:var(--cz,29px)!important}
 .cashier .cfloor>div:has(>.zn30row){scale:.84;transform-origin:0 0}.cashier .p24sign{top:2%;scale:.88;transform-origin:100% 0}}
@media (orientation:landscape) and (max-height:380px){.cashier .cfloor>div:has(>.zn30row){scale:.8;transform-origin:0 0}.cashier .p24sign{scale:.84;transform-origin:100% 0}}
/* 超市：小螢幕不要有推車的客人從收銀台前面走過（只露半個） */
@media (max-width:700px),(max-height:500px){.cashier .gb9wk{display:none!important}}
/* 廚師橫放：公主的腳不要超出畫面 */
@media (max-height:500px) and (orientation:landscape){.ch5 .gb9hero{translate:0 -10px}}
/* 選單的「出發！」手機直放至少 48px */
@media (max-width:700px){#gc9go{min-height:48px!important}}
/* 世界大拼圖：選單後面只有書桌；七張卡一樣寬；手機橫放選單放得下「出發！」 */
.pz9.b33pz .gc9pzpv{display:none}
/* 橫放：放不下的時候縮地圖，不壓扁右邊的卡片 */
.pz9.b33pz .pz9play.land .pz9tray{flex:none}.pz9.b33pz .pz9play.land .pz9map{flex:0 1 auto}
.pz9 .pz9pc[data-k="an"] .pz9pv{width:clamp(58px,11vmin,104px);height:clamp(44px,8vmin,76px)}
@media (orientation:portrait) and (max-width:520px){.pz9 .pz9pc[data-k="an"] .pz9pv{width:96px;height:68px}}
/* 小手機：卡片小一點，直放一排三張、橫放一排四張，不互相壓到，地圖不蓋住字幕 */
@media (orientation:portrait) and (max-width:520px) and (max-height:760px){.pz9.b33pz .pz9pc{box-sizing:border-box;min-width:0;min-height:0;width:106px;padding:4px 4px 3px}.pz9.b33pz .pz9pc .pz9pv,.pz9.b33pz .pz9pc[data-k="an"] .pz9pv{width:84px;height:44px}.pz9.b33pz .pz9pc small{font-size:16px;line-height:1.2}.pz9.b33pz .pz9tray{gap:7px;max-width:340px}.pz9.b33pz .pz9play{gap:8px}.pz9.b33pz .pz9map{width:min(94vw,calc((100vh - 500px)*2.24))!important}}
@media (orientation:landscape) and (max-height:500px) and (max-width:720px){.pz9.b33pz .pz9pc{box-sizing:border-box;min-width:0;min-height:0;width:60px;padding:2px;border-width:2px;border-radius:13px}.pz9.b33pz .pz9pc .pz9pv,.pz9.b33pz .pz9pc[data-k="an"] .pz9pv{width:50px;height:38px}.pz9.b33pz .pz9pc small{font-size:14px;line-height:1.2}}
.pz9pc[data-k="an"] .pz9pv{overflow:hidden;display:flex;align-items:flex-end}.pz9pc[data-k="an"] .pz9pv svg{height:52%}
@media (max-height:500px){.pz9menu{padding:4px 10px!important}.pz9menu .ch5mc{padding:8px 14px 10px!important;max-width:640px!important}.pz9menu .ch5mc .ch5lab{display:none!important}
 .pz9menu .ch5mc .ch5mh .ch5mi,.pz9menu .ch5mc .ch5mh .ch5mi svg{width:36px!important;height:36px!important}.pz9menu .ch5mc .ch5mh{margin-bottom:6px}.pz9menu .ch5mh b{font-size:20px!important}
 .pz9menu .ch5mc .ch5opt{min-height:0!important;padding:6px 6px 7px!important;gap:2px}.pz9menu .ch5mc .ch5opt .gc9pic{max-width:96px!important}.pz9menu .ch5opt b{font-size:18px!important}
 .pz9menu .pz9mrow{margin-top:8px}.pz9menu .ch5mc .ch5go{height:48px!important;min-height:48px!important;font-size:22px!important}.pz9menu .pz9bk{min-height:48px!important}}
`;document.head.appendChild(css);
}catch(e){console.log('n33b1',e);window.__n33b1err=String(e&&e.stack||e)}};window.__ev('('+__src.toString()+')()')})();
