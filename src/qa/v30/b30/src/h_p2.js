/* ---- h_p2：寵物奇異鳥、衣服 2 套、房間佈置 2 樣、章節圓章（介面照第九季 S51／PET51） ---- */
const S56X={};
/* 1. 寵物 PET56.kiwi30（120×120，viewBox 0 -6 120 120；坐著、頭在 .pbhead；部位 class 給 2.8 走路系統用） */
const KW={c:'#A8805A',c2:'#7E5A3A',bk:'#F2C890',ft:'#F2B066'};
const fluff=(cx,cy,rx,ry,c,k=22,a0=200,a1=520)=>{let d='';for(let i=0;i<=k;i++){const a=(a0+(a1-a0)*i/k)*D2R;d+=C(cx+rx*Math.cos(a),cy+ry*Math.sin(a),(i%2?3:3.8),c)}return d};
const kwHead=(g,mood)=>{let h=`<g class="pbhead k30hd" style="transform-box:fill-box;transform-origin:30% 80%">`+fluff(86,44,15,15,KW.c,16,150,390)+C(86,44,16,`url(#${g}h)`)+hi(80,36,5,2.6,.45,-20)+SL('M78 30 l-2 -4 M84 28 l0 -4 M90 29 l2 -4','#8E6A46',1.2,' opacity=".7"');
 if(mood==='sleep')h+=SL('M79 45 q3.4 2.6 6.8 0 M90 44 q3.4 2.6 6.8 0','#3A2A2A',1.6);
 else if(mood==='happy')h+=happyEyes(82,93,44,2.8,'#2A1E36');
 else h+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(81.6,44,3,3.4)}${eye(92.6,43.6,2.8,3.2)}</g>`;
 h+=cheek(77,51,3.2,.7)+cheek(97.6,50,2.8,.7)+P('M95 48 Q99 46 101.4 49 L114.6 64.6 Q115.4 66.6 113.6 66.4 L111.6 65.8 L98 52Z',KW.bk)+C(114,66,2.6,KW.bk)+C(113.4,65.2,.9,'#FFFFFF',' opacity=".6"')+SL('M97.6 50.4 L112 64.4','#E8B070',.9);
 return h+'</g>'};
const kwDefs=g=>`<defs>${rg(g+'b',[[0,lt(KW.c,.3)],[.6,KW.c],[1,KW.c2]],.38,.3,.8)}${rg(g+'h',[[0,lt(KW.c,.35)],[.6,KW.c],[1,KW.c2]],.38,.3,.8)}</defs>`;
const kwFoot=(x,dir)=>SL(`M${x} 88 L${x+dir} 104 M${x+dir} 104 l-6 2.4 M${x+dir} 104 l5.6 2 M${x+dir} 104 l0 4`,'#F2B066',3.4);
function kwSit(mood,o={}){const g=uid('kw');let s=kwDefs(g)+shd(58,110,38,4.6,.16);
 s+=`<g class="k30legA" style="transform-box:fill-box;transform-origin:50% 0%">${kwFoot(46,-2)}</g><g class="k30legB" style="transform-box:fill-box;transform-origin:50% 0%">${kwFoot(66,2)}</g>`;
 s+=`<g class="pbbody">`+fluff(56,70,34,25,'#93704E',30,0,360)+E(56,70,34,25,`url(#${g}b)`);for(let i=0;i<12;i++)s+=SL(`M${28+(i%4)*14} ${56+Math.floor(i/4)*11} l2.6 4 M${31+(i%4)*14} ${56+Math.floor(i/4)*11} l2.4 4.6`,dk(KW.c,.14),1.1,' opacity=".55"');
 s+=E(58,80,18,9,lt(KW.c,.28),' opacity=".6"')+`<g class="k30wg" style="transform-box:fill-box;transform-origin:20% 20%">${E(70,66,6,10,KW.c2,' transform="rotate(-25 70 66)"')}</g>`+hi(40,54,8,3,.3,-20)+'</g>';
 s+=kwHead(g,mood);if(o.extra)s+=o.extra;return s}
function kwCurl(){const g=uid('kwc');return kwDefs(g)+shd(60,110,40,4.6,.16)+fluff(56,90,38,20,'#93704E',30,180,360)+E(56,90,38,20,`url(#${g}b)`)+`<g transform="translate(-10 42)">${kwHead(g,'sleep')}</g>`+`<g class="rd4tw">${P(star5(92,58,4),'#FFF2A8')}</g>`}
const PSVG56=(c,a='',vb='0 -6 120 120')=>`<svg viewBox="${vb}" ${a||''} aria-hidden="true" data-pk="kiwi30">${c}</svg>`;
const SPK=(x,y,r)=>P(star5(x,y,r),'#FFF2A8');
function kwPose(act,a=''){
 if(act==='sleep')return PSVG56(kwCurl(),a);
 if(act==='eat')return PSVG56(kwSit('happy',{extra:`<g transform="translate(100 100)"><ellipse cx="0" cy="4" rx="14" ry="5" fill="#C8CCD8"/><path d="M-12 0 Q0 9 12 0 L10 -4 H-10Z" fill="#7EC6F0"/>${[-6,0,6].map(x=>C(x,-5,3,'#9ACB4A')).join('')}</g>`}),a);
 if(act==='play')return PSVG56(kwSit('happy',{extra:`<g transform="translate(22 70)">${C(0,0,9,'#FF8A80')}${SL('M-9 0 Q0 5 9 0','#FFFFFF',2)}</g><g class="rd4tw">${SPK(18,46,4)}</g>`}),a);
 if(act==='bath')return PSVG56(kwSit('happy',{extra:[[66,22,7],[86,16,8],[104,30,6],[30,50,6],[20,72,5]].map(([x,y,r],k)=>`<g class="rd4bob" style="animation-delay:${k*.3}s">${C(x,y,r,'#E8F8FF',' opacity=".85" stroke="#9AD8F2" stroke-width="1"')}${C(x-r*.35,y-r*.35,r*.3,'#FFFFFF')}</g>`).join('')}),a);
 if(act==='brush')return PSVG56(kwSit('happy',{extra:`<g class="rd4tw">${[[60,22,5],[108,30,4],[24,56,4]].map(([x,y,r])=>SPK(x,y,r)).join('')}</g>`}),a);
 return PSVG56(kwSit('normal'),a)}
const PET56={kiwi30:(a='')=>PSVG56(kwSit('normal'),a),anchor:{h:[86,26],n:[82,60],s:.8},anchorAt:()=>({h:[86,26],n:[82,60],s:.8}),p19:{hd:'pb',pv:[84,56]},
 preview:(st,a='')=>PSVG56(kwSit('normal'),a),pose:kwPose,
 rig:{view:'side',face:'R',gait:'walk2',cx:58,ground:108,wrap:[['legA','.k30legA'],['legB','.k30legB'],['head','.k30hd'],['wingR','.k30wg']]}};
G.PET56=PET56;G.PET56_NAME={kiwi30:'奇異鳥'};

/* 2. 衣服（公主 120×172；王子 jacket；照 S51 的 JK／PAT／BOOT／BJ／BS 掛法） */
const sleeveL=(col,edge,cuff)=>{const sl=d=>SL(d,edge,9.6)+SL(d,col,8.2);return sl('M41 85 Q34.4 99 37 107.4')+sl('M79 85 Q85.8 99 84 107.4')+SL('M37.4 90.4 Q34.6 98 35.6 104 M82.6 90.4 Q85.6 98 84.8 104','#FFFFFF',1.4,' opacity=".6"')+P('M31.6 101.6 Q37 99.6 42.4 101.6 L42 105.6 Q37 104 32 105.6Z M78.6 101.6 Q84 99.6 89.4 101.6 L89 105.6 Q84 104 79 105.6Z',cuff)};
const suitcaseS=(x,y)=>T(x,y,1,R(-8,-18,16,18,'#FF8A80',4)+R(-4,-22,8,5,'none',2,' stroke="#C8604A" stroke-width="1.6"')+R(-8,-11,16,2.4,'#E2635C')+P(star5(0,-14,3),'#FFE08A')+C(-5,1,1.6,'#5A4A6A')+C(5,1,1.6,'#5A4A6A')+hi(-5,-15,1.4,3,.45));
const RIB=['#FF7A8A','#FFCB4D','#6CC46A','#5AB4F0','#B48CF0'];
const S56DRESS={traveler30:{shape:'short',c:'#E8C896',l:'#F6E2BC',dk:'#C8A070',pat:'s56trav',pc:'#B8885A',idol:{s51:'trav30',sl:'#E8C896',se:'#C8A070',sh:'#9A6A42'}},
 fest30:{shape:'short',c:'#B8A4F4',l:'#E2D8FF',dk:'#9480DC',pat:'s56fest',pc:'#FFCB4D',idol:{s51:'fest30',sl:'#FFE08A',se:'#E8B840',sh:'#F2B840'}}};
const S56BOY={b_traveler30:{n:'小旅行家風衣',k:'jacket',c:'#E8C896',l:'#F6E2BC',p:'#7A6A9A',s:'#9A6A42',s51:{t:'trav30'},chapter:56},
 b_fest30:{n:'世界朋友慶典服',k:'jacket',c:'#8A7AE8',l:'#C8BCFA',p:'#5A4AA8',s:'#F2B840',s51:{t:'fest30'},chapter:60}};
S56BOY.traveler30=Object.assign({},S56BOY.b_traveler30);S56BOY.fest30=Object.assign({},S56BOY.b_fest30);
const S56PAT={
 s56trav:(x,y,c,i)=>{if(i!==0)return '';return SL('M31 112 Q60 118 89 112','#B8885A',3)+[[52,120],[52,130],[68,120],[68,130]].map(([a,b])=>C(a,b,1.8,'#9A6A42')).join('')+SL('M30 136 Q60 144 90 136','#C8A070',1.6)},
 s56fest:(x,y,c,i)=>{if(i!==0)return '';let o='';RIB.forEach((cc,k)=>{o+=SL(`M${30+k*13} ${112} Q${34+k*13} ${126} ${28+k*14} ${140}`,cc,3.4,' opacity=".85"')});
  return o+[[40,124],[60,132],[80,122],[50,138],[72,140]].map(([a,b])=>P(star5(a,b,2.6),'#FFFFFF')).join('')}};
const S56JK={
 trav30:(g,D,J)=>{let o=sleeveL(J.sl,J.se,'#C8A070');
  o+=P('M45 78 Q60 82 75 78 Q78 90 76 104 H44 Q42 90 45 78Z',J.sl)+P('M52 77 L60 90 L68 77 L64 76 L60 84 L56 76Z','#FFFFFF')+P('M47 79 L52 77 L58 92 L50 90Z M73 79 L68 77 L62 92 L70 90Z',J.se);
  o+=R(44,97,32,4,'#9A6A42',2)+R(58,96.4,5,5.2,'#FFE08A',1.4)+[[54,86],[54,92],[66,86],[66,92]].map(([a,b])=>C(a,b,1.3,'#9A6A42')).join('')+P('M56 78 Q60 82 64 78 L66 82 Q60 86 54 82Z','#FF7A8A');
  return o},
 fest30:(g,D,J)=>{let o=sleeveL('#B8A4F4','#9480DC',J.sl);
  o+=P('M45 78 Q60 82 75 78 Q78 90 76 104 H44 Q42 90 45 78Z','#B8A4F4');RIB.forEach((cc,k)=>o+=SL(`M${47+k*2.6} ${78+k*.4} L${70+k*1.2} ${101}`,cc,2));
  return o+P(star5(52,88,4.4),'#FFE08A')+C(52,88,1.4,'#FFFFFF')+P(star5(70,82,2.4),'#FFFFFF')}};
const S56BOOT={
 trav30:J=>{const fy=166;return [52,66].map(x=>P(`M${x-4.6} ${fy-10} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,J.sh)).join('')+suitcaseS(88,fy+3)},
 fest30:J=>{const fy=166;return [52,66].map(x=>P(`M${x-4.6} ${fy-6} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,'#F2B840')+P(star5(x+2,fy-2,2),'#FFFFFF')).join('')}};
const S56BJ={
 trav30:(g,F,J)=>P('M52 76 L60 92 L68 76 L64 75 L60 86 L56 75Z','#FFFFFF')+P('M44 78 L52 76 L58 96 L46 92Z M76 78 L68 76 L62 96 L74 92Z','#C8A070')+R(40,100,40,5,'#9A6A42',2.4)+R(57,99.4,6,6.2,'#FFE08A',1.6)
  +[[53,88],[53,96],[53,110],[67,88],[67,96],[67,110]].map(([a,b])=>C(a,b,1.6,'#9A6A42')).join('')+P('M55 76 Q60 80 65 76 L67 81 Q60 86 53 81Z','#FF7A8A')+suitcaseS(96,160),
 fest30:(g,F,J)=>RIB.map((cc,k)=>SL(`M${44+k*2.8} ${77+k*.4} L${72+k*1.4} ${112}`,cc,2.4)).join('')+P(star5(52,92,5),'#FFE08A')+C(52,92,1.6,'#FFFFFF')+P(star5(70,84,2.6),'#FFFFFF')+P(star5(66,106,2.4),'#FFFFFF')};
const S56BS={trav30:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z','#C8A070'),
 fest30:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z','#FFCB4D')};
try{const S51=G.S51;if(S51){['PAT','JK','BOOT','BJ','BS'].forEach(k=>{if(!S51[k])S51[k]={}});Object.assign(S51.PAT,S56PAT);Object.assign(S51.JK,S56JK);Object.assign(S51.BOOT,S56BOOT);Object.assign(S51.BJ,S56BJ);Object.assign(S51.BS,S56BS)}}catch(e){console.log('s56 dress',e)}

/* 3. 房間佈置：世界地圖牆（蓋過章的國家會亮）、紀念品架（各章小客人送的東西） */
const stamped=()=>{try{return G.PASS30?G.PASS30.list():[]}catch(e){return []}};
const MAPPT={tw:[78,40],vn:[73,42],th:[70,43],in:[63,40],jp:[83,34],gb:[46,22],de:[50,23],es:[45,30],fr:[47,26],it:[51,28],ca:[18,20],mx:[16,38],br:[30,56],us:[20,30],ke:[56,50],ma:[44,34],eg:[54,36],au:[82,62],nz:[92,70]};
const ROOMART={
 worldmap30:()=>{const g=uid('wm');const on=new Set(stamped());let s=`<defs>${lg(g,[[0,'#D6EEFF'],[1,'#A8D8F6']])}</defs>`+R(2,2,96,76,'#E8C898',6)+R(6,6,88,68,`url(#${g})`,4);
  s+=P('M10 18 Q20 10 30 14 Q32 26 22 34 Q16 40 20 46 Q12 44 10 34Z M26 48 Q34 50 34 60 Q30 70 26 72 Q22 62 24 54Z M42 18 Q52 14 56 20 Q52 26 46 26Z M44 30 Q56 28 60 38 Q60 52 52 58 Q46 50 44 40Z M58 18 Q76 14 88 22 Q86 34 74 40 Q66 44 60 34Z M76 58 Q86 54 88 62 Q84 68 76 66Z M90 66 L94 72 L90 74Z','#9ED27A');
  Object.entries(MAPPT).forEach(([k,[x,y]])=>{const lit=on.has(k);s+=lit?`<g class="rd4tw" style="animation-duration:2.4s">${C(x,y,5.4,'#FFE27A',' opacity=".45"')}</g>`+P(star5(x,y,3.6),'#FFC94A'):C(x,y,1.8,'#FFFFFF',' opacity=".8"')});
  return s+hi(16,10,8,1.6,.5)},
 shelf30:()=>{const g=uid('sf');let s=`<defs>${lg(g,[[0,'#E8C090'],[1,'#C89868']])}</defs>`+R(6,6,88,90,`url(#${g})`,6)+R(10,10,80,82,'#FFF4E0',4)+R(10,48,80,5,'#C89868')+R(10,86,80,5,'#C89868');
  const it=[['bt30_elephant',14,16],['clk30_cuckoo',40,14],['rm30_friends',64,16],['cr30_passport',16,56],['col30_59',42,56]];
  const has=id=>{try{return !!(G.G25&&G.G25.has(id))}catch(e){return false}};
  it.forEach(([id,x,y])=>{if(!has(id))return;let a='';try{a=G.G25ART[id](64)}catch(e){}if(a)s+=a.replace(/^<svg[^>]*viewBox="([^"]+)"[^>]*>/,`<svg x="${x}" y="${y}" width="24" height="30" viewBox="$1" preserveAspectRatio="xMidYMax meet">`)});
  stamped().slice(0,3).forEach((c,i)=>{const st=STAMP(c);s+=st.replace(/^<svg[^>]*>/,`<svg x="${66+i*7}" y="${58+(i%2)*4}" width="18" height="18" viewBox="0 0 100 100">`)});
  return s+P(star5(84,30,3),'#FFE08A')+hi(16,20,2,18,.3)}};
const ROOM_NAME={worldmap30:'世界地圖牆',shelf30:'紀念品架'};
const ROOMVB={worldmap30:'0 0 100 80',shelf30:'0 0 100 100'};
const ROOMPOS={worldmap30:[108,28,72],shelf30:[748,128,48]};   // 地圖牆：書架上面的空牆（不蓋城堡畫、窗戶、時鐘）；紀念品架：窗簾右邊的空牆
S56X.ROOM={worldmap30:()=>svgW(ROOMVB.worldmap30,ROOMART.worldmap30()),shelf30:()=>svgW(ROOMVB.shelf30,ROOMART.shelf30())};
S56X.ROOM_NAME=ROOM_NAME;S56X.ROOMPOS=ROOMPOS;
S56X.roomPlace=(id,x,y,w)=>{if(!ROOMART[id])return '';const p=(x==null)?ROOMPOS[id]:[x,y,w||ROOMPOS[id][2]];const vb=ROOMVB[id].split(' ').map(Number);const h=Math.round(p[2]*vb[3]/vb[2]);
 return `<svg class="s10rm s56rm s10rm-${id}" data-id="${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${h}" viewBox="${ROOMVB[id]}">${ROOMART[id]()}</svg>`};
S56X.roomThumb=id=>ROOMART[id]?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ROOMVB[id]}">${ROOMART[id]()}</svg>`:'';
S56X.DRESS=S56DRESS;S56X.BOY=S56BOY;S56X.DRESS_NAME={traveler30:'小旅行家風衣',fest30:'世界朋友慶典服'};
// S56.hook()：確定第九季的衣服掛勾已經掛上（JK／PAT／BOOT／BJ／BS 是動態查表，n30e 已經加進去）
const HOOK56=()=>{try{if(G.S51&&typeof G.S51.hook==='function')G.S51.hook()}catch(e){}};

/* 4. 章節圓章（大地圖、章節卡）：ART30.chic(ch) → 64×64 */
const CHIC={56:'vn',57:'gb',58:'ca',59:'ke',60:'au'};
const CHICC={56:'#FF9A6A',57:'#7A8AE8',58:'#E8604A',59:'#E8B84A',60:'#4EC0E8'};
const chic=ch=>{const k=CHIC[ch];if(!k)return '';const g=uid('cc');const L=(()=>{RAWL=0;return LAND[k]?LAND[k]():''})();
 return svgW('0 0 64 64',`<defs><clipPath id="${g}"><circle cx="32" cy="32" r="25"/></clipPath></defs>`+C(32,32,30,CHICC[ch])+C(32,32,26.4,'#FFFFFF')+`<g clip-path="url(#${g})">${T(32-36,32-30,.6,L.replace(/<rect x="4\.6"[^>]*\/>/,''))}</g>`+C(32,32,25,'none',` stroke="${CHICC[ch]}" stroke-width="1.6"`)+[0,1,2,3,4,5].map(i=>{const a=(i*60-90)*D2R;return P(star5(32+28.2*Math.cos(a),32+28.2*Math.sin(a),2),'#FFFFFF')}).join(''),'a30xchic')};
