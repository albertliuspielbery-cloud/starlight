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
const scn33=(k,vx,vy=0,vh=400)=>{let h='';try{h=typeof k==='function'?k():String(__ev('sbg('+JSON.stringify(k)+')')||'')}catch(e){console.log('cover bg',k,e)}return `<svg x="0" y="0" width="300" height="400" viewBox="${vx} ${vy} ${f1(vh*.75)} ${vh}" preserveAspectRatio="xMidYMid slice">${h}</svg>`};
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
 train32:{bg:'night70',vx:160,sp:'#6A5AC0',dr:()=>shd33(130,362,58)+who33(body33('koala32'),128,358,200)+ico33('i:b32_train',196,276,92)}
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
