
const f=n=>Math.round(n*10)/10, f3=n=>Math.round(n*1000)/1000;
let U=0;const uid=p=>'r4'+p+(++U);
const rng=s=>{let x=s;return()=>{x=(x*9301+49297)%233280;return x/233280}};
const lite=()=>{try{return !!S.lite}catch(e){return false}};
// 動畫屬性：只能加在「沒有 transform 屬性」的 <g> 上
let LITE=false;
const A=(c,d,dur)=>LITE?'':` class="${c}" style="animation-delay:-${f(d)}s${dur?`;animation-duration:${f(dur)}s`:''}"`;
// 漸層
const stops=st=>st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('');
const lg=(id,st,x2=0,y2=1,us)=>us?`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${us[0]}" x2="0" y2="${us[1]}">${stops(st)}</linearGradient>`:`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`;
const rg=(id,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`;
const glowG=(id,c,a=.7)=>rg(id,[[0,c,a],[.4,c,a*.35],[1,c,0]]);
const spark=(cx,cy,r)=>`M${f(cx)} ${f(cy-r)}Q${f(cx+r*.16)} ${f(cy-r*.16)} ${f(cx+r)} ${f(cy)}Q${f(cx+r*.16)} ${f(cy+r*.16)} ${f(cx)} ${f(cy+r)}Q${f(cx-r*.16)} ${f(cy+r*.16)} ${f(cx-r)} ${f(cy)}Q${f(cx-r*.16)} ${f(cy-r*.16)} ${f(cx)} ${f(cy-r)}Z`;
// 星空：n 顆，y 從 y0 到 y1（設計座標），部分四芒星會閃
const stars=(r,n,y0,y1,c='#FFF6D8',tw=4,x0=-200,x1=1000)=>{n=LITE?Math.ceil(n*.5):n;let o='',k=0;for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),s=r();
  if(s>.94&&k<tw){k++;o+=`<g${A('rd4tw',r()*3)}><path d="${spark(x,y,2.4+s*2.2)}" fill="${c}"/></g>`}else o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.5+s*1.1)}" fill="${c}" opacity="${f(.35+s*.55)}"/>`}return o};
// 蓬鬆雲（底部平），w 寬
const puff=(x,y,w,c,hl,op=1)=>{const h=w*.36;return `<g opacity="${op}"><path d="M${f(x)} ${f(y)}Q${f(x-w*.04)} ${f(y-h*.55)} ${f(x+w*.18)} ${f(y-h*.5)}Q${f(x+w*.24)} ${f(y-h*1.15)} ${f(x+w*.46)} ${f(y-h*.95)}Q${f(x+w*.6)} ${f(y-h*1.45)} ${f(x+w*.78)} ${f(y-h*.8)}Q${f(x+w*1.06)} ${f(y-h*.62)} ${f(x+w*.94)} ${f(y-h*.04)}Q${f(x+w*.5)} ${f(y+h*.22)} ${f(x+w*.04)} ${f(y-h*.02)}Q${f(x-w*.02)} ${f(y-h*.02)} ${f(x)} ${f(y)}Z" fill="${c}"/>${hl?`<path d="M${f(x+w*.22)} ${f(y-h*.62)}Q${f(x+w*.3)} ${f(y-h*1.02)} ${f(x+w*.46)} ${f(y-h*.92)}M${f(x+w*.56)} ${f(y-h*1.08)}Q${f(x+w*.64)} ${f(y-h*1.3)} ${f(x+w*.76)} ${f(y-h*.86)}" stroke="${hl}" stroke-width="${f(Math.max(1.4,w*.025))}" fill="none" stroke-linecap="round" opacity=".7"/>`:''}</g>`};
// 外框：設計稿 800×400 → 等比縮放，靠下置中；天空用 userSpace 漸層往上延伸
function wrap(W,H,defs,skyId,body,vig){const s=Math.max(W/800,H/800);const tx=f((W-800*s)/2),ty=f(H-400*s);
 const v=uid('vg');
 return `<defs>${defs}${rg(v,[[.55,vig||'#05061E',0],[1,vig||'#05061E',.5]],.5,.42,.78)}</defs><rect x="-400" y="-10" width="${W+800}" height="${H+20}" fill="url(#${skyId})"/><g transform="translate(${tx} ${ty}) scale(${f3(s)})"><rect x="-1200" y="-1600" width="3200" height="2400" fill="url(#${skyId})"/>${body}</g><rect x="0" y="0" width="${W}" height="${H}" fill="url(#${v})" pointer-events="none"/>`}
const sky=(id,st)=>lg(id,st,0,1,[0,400]);

/* ---------- 1 星光森林 ---------- */
function forest(W,H){const g=uid('fo'),r=rng(7);
 const defs=sky(g+'s',[[0,'#0F1640'],[.45,'#26266A'],[.72,'#4A3888'],[1,'#7A5AA8']])
 +glowG(g+'mo','#FFF6D2',.5)+rg(g+'mf',[[0,'#FFFCEB'],[.8,'#FFEFB8'],[1,'#F6D98A']],.4,.38,.65)
 +lg(g+'ry',[[0,'#FFF4C8',.16],[1,'#FFF4C8',0]],1,1)+lg(g+'m1',[[0,'#5A4A9A'],[1,'#7A62B0']])+lg(g+'t1',[[0,'#3C3A86'],[1,'#5E4E9E']])+lg(g+'t2',[[0,'#22306E'],[1,'#2E3878']])
 +lg(g+'hz',[[0,'#B8A6E8',0],[.6,'#B8A6E8',.3],[1,'#B8A6E8',0]])+lg(g+'gr',[[0,'#2C5A6E'],[.5,'#1F4058'],[1,'#152C44']])+lg(g+'g2',[[0,'#1C3A50'],[1,'#0E2034']])
 +lg(g+'pa',[[0,'#C9B8F0',.5],[1,'#E8D6B8',.9]])+lg(g+'tk',[[0,'#1E1636'],[.55,'#3A2A58'],[.85,'#55407A'],[1,'#2A1E48']],1,0)+lg(g+'tR',[[0,'#4A3870'],[.4,'#34264E'],[1,'#1E1636']],1,0)
 +rg(g+'lf',[[0,'#2F6E74'],[.7,'#1A4656'],[1,'#102E42']],.35,.3,.8)+rg(g+'lm',[[0,'#3E8A8A'],[.6,'#25606E'],[1,'#17405A']],.35,.3,.8)
 +glowG(g+'fl','#FFE27A',.9)+glowG(g+'g1','#FF9FD8',.6)+glowG(g+'g3','#8FF0FF',.6)+glowG(g+'ln','#FFE9A0',.8)
 +rg(g+'c1',[[0,'#FFC8E8'],[.6,'#FF7FC0'],[1,'#D04A98']],.4,.3,.8)+rg(g+'c2',[[0,'#D8FDFF'],[.6,'#6FD8F0'],[1,'#3098C0']],.4,.3,.8);
 let o=stars(r,70,-380,220);
 // 月亮、月光
 o+=`<circle cx="262" cy="78" r="150" fill="url(#${g}mo)"/>`;
 // 月光：從月亮放射的柔和光束（三層疊出柔邊，不用模糊濾鏡）
 [[470,250,70],[660,330,60],[300,360,50]].forEach(([cx,cy,w])=>{[1,.66,.36].forEach(k=>{const a=Math.atan2(cy-74,cx-250),nx=-Math.sin(a),ny=Math.cos(a),ww=w*k;const ws=26*k;o+=`<path d="M${f(250+nx*ws)} ${f(74+ny*ws)}L${f(cx+nx*ww)} ${f(cy+ny*ww)}L${f(cx-nx*ww)} ${f(cy-ny*ww)}L${f(250-nx*ws)} ${f(74-ny*ws)}Z" fill="#FFF4C8" opacity=".05"/>`})});
 o+=`<path d="M272 44A36 36 0 1 0 272 112A28 28 0 1 1 272 44Z" fill="url(#${g}mf)"/><circle cx="240" cy="82" r="4" fill="#F0D890" opacity=".5"/><circle cx="248" cy="98" r="2.6" fill="#F0D890" opacity=".5"/>`;
 o+=`<g${A('rd4dr',8)}>`+puff(470,62,90,'#8A78C8','#B8A8F0',.35)+`</g><g${A('rd4dr',30,60)}>`+puff(620,108,120,'#8A78C8','#B8A8F0',.25)+`</g>`;
 // 遠山、遠樹
 o+=`<path d="M-200 252Q-60 196 0 250Q90 190 190 232Q270 180 380 226Q470 186 560 222Q660 176 800 236Q900 200 1000 240V400H-200Z" fill="url(#${g}m1)" opacity=".85"/>`;
 const pine=(x,b,h,fill,rim)=>{const w=h*.36;let d='';for(let k=0;k<3;k++){const t=b-h*k*.28,ww=w*(1-k*.22),hh=h*.48;d+=`M${f(x-ww)} ${f(t)}L${f(x)} ${f(t-hh)}L${f(x+ww)} ${f(t)}Z`}return `<path d="${d}" fill="${fill}"/>${rim?`<path d="M${f(x)} ${f(b-h*1.04)}L${f(x-w*.56)} ${f(b-h*.56)}" stroke="${rim}" stroke-width="1.2" opacity=".5"/>`:''}`};
 for(let i=0;i<28;i++){const x=-140+i*40+(r()-.5)*20;o+=pine(x,262+r()*10,40+r()*34,`url(#${g}t1)`,'#9A8AD8')}
 o+=`<rect x="-200" y="200" width="1200" height="110" fill="url(#${g}hz)"/>`;
 const roundTree=(x,b,s)=>`<g transform="translate(${f(x)} ${f(b)}) scale(${f(s)})"><path d="M-4 0V-34Q0 -40 4 -34V0Z" fill="#241C44"/><path d="M-30 -30Q-38 -54 -18 -62Q-14 -84 6 -80Q26 -86 30 -64Q44 -56 34 -36Q30 -24 10 -28Q0 -20 -12 -26Q-26 -20 -30 -30Z" fill="url(#${g}lm)"/><path d="M-22 -56Q-18 -72 -2 -74M-28 -40Q-30 -50 -22 -54" stroke="#8FE0C8" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/></g>`;
 [[30,290,1.15],[150,282,.9],[250,292,.8],[560,288,.85],[660,284,1],[770,292,1.1],[-60,288,1],[880,290,1]].forEach(([x,b,s],i)=>{o+=i%2?pine(x,b,110*s,`url(#${g}t2)`,'#7FA8D8'):roundTree(x,b,s)});
 o+=`<rect x="-200" y="262" width="1200" height="44" fill="url(#${g}hz)"/>`;
 // 地面、小徑
 o+=`<path d="M-200 298Q0 284 200 290Q300 282 400 292T800 288Q900 282 1000 290V420H-200Z" fill="url(#${g}gr)"/>`;
 o+=`<path d="M372 292Q400 290 420 293Q470 320 450 345Q430 372 520 404H300Q350 368 372 340Q392 316 372 292Z" fill="url(#${g}pa)" opacity=".7"/>`;
 [[396,302,6],[410,318,8],[402,340,10],[420,362,12],[400,386,14]].forEach(([x,y,s])=>{o+=`<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${f(s*.42)}" fill="#F4E8D0" opacity=".85"/><ellipse cx="${f(x-s*.2)}" cy="${f(y-s*.12)}" rx="${f(s*.5)}" ry="${f(s*.16)}" fill="#fff" opacity=".55"/>`});
 const tuft=(x,y,s)=>`<path d="M${f(x-6*s)} ${f(y)}Q${f(x-5*s)} ${f(y-9*s)} ${f(x-2*s)} ${f(y-12*s)}Q${f(x-2*s)} ${f(y-6*s)} ${f(x)} ${f(y-2*s)}Q${f(x+s)} ${f(y-10*s)} ${f(x+4*s)} ${f(y-14*s)}Q${f(x+4*s)} ${f(y-6*s)} ${f(x+6*s)} ${f(y)}Z" fill="#2A6672"/>`;
 for(let i=0;i<(LITE?10:20);i++){const x=-100+r()*1000,y=300+r()*30;if(x>330&&x<470)continue;o+=tuft(x,y,.8+r()*.5)}
 const FC=[['#FFB3D9','#FFE27A'],['#FFFFFF','#FFC24D'],['#C9B0FF','#FFE27A'],['#9FE8FF','#FFF0A0']];
 const flower=(x,y,s,c,ce)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><path d="M0 0V-10" stroke="#3A8A7A" stroke-width="1.4"/><path d="M0 -14.2a2.6 2.6 0 1 1 .1 0M3.4 -11.7a2.6 2.6 0 1 1 .1 0M2.1 -7.7a2.6 2.6 0 1 1 .1 0M-2.1 -7.7a2.6 2.6 0 1 1 .1 0M-3.4 -11.7a2.6 2.6 0 1 1 .1 0" fill="${c}"/><circle cy="-10.6" r="2" fill="${ce}"/></g>`;
 for(let i=0;i<(LITE?10:20);i++){const x=-60+r()*920,y=306+r()*30;if(x>320&&x<480)continue;const c=FC[i%4];o+=flower(x,y,.6+r()*.4,c[0],c[1])}
 o+=`<path d="M-200 352Q-40 330 120 330Q250 352 310 404H-200Z" fill="url(#${g}g2)"/><path d="M1000 350Q840 330 680 330Q560 354 492 404H1000Z" fill="url(#${g}g2)"/>`;
 // 前景大樹（左右框景）
 const trunk=(L)=>{const s=L?1:-1,x0=L?0:800,T=v=>f(x0+s*v);
  return `<path d="M${T(-60)} -400H${T(70)}Q${T(58)} 120 ${T(62)} 240Q${T(66)} 320 ${T(104)} 372Q${T(70)} 366 ${T(52)} 380Q${T(30)} 368 ${T(-60)} 384Z" fill="url(#${g}${L?'tk':'tR'})"/><path d="M${T(30)} 20Q${T(24)} 120 ${T(32)} 220M${T(48)} 60Q${T(44)} 140 ${T(50)} 250M${T(14)} 140Q${T(10)} 220 ${T(18)} 320" stroke="#140E28" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/><path d="M${T(60)} 30Q${T(54)} 140 ${T(58)} 250" stroke="#7A68B8" stroke-width="2" fill="none" opacity="${L?.55:.25}" stroke-linecap="round"/><path d="M${T(62)} 250Q${T(50)} 244 ${T(40)} 256Q${T(52)} 258 ${T(64)} 266Z" fill="#3E8A6E" opacity=".9"/>`};
 o+=trunk(true)+trunk(false);
 o+=`<circle cx="38" cy="190" r="30" fill="url(#${g}ln)"/><ellipse cx="38" cy="190" rx="11" ry="15" fill="#1A1030"/><path d="M28 196Q38 176 48 196V203H28Z" fill="#FFD27A" opacity=".85"/><path d="M38 178V203M28 192H48" stroke="#7A4A2A" stroke-width="1.6"/>`;
 o+=`<g transform="translate(742 140)"><ellipse rx="13" ry="16" fill="#2A1E48"/><path d="M-11 -10L-8 -20L-3 -13M11 -10L8 -20L3 -13" fill="#2A1E48"/><circle cx="-5" cy="-4" r="4" fill="#FFE27A"/><circle cx="5" cy="-4" r="4" fill="#FFE27A"/><circle cx="-5" cy="-4" r="1.8" fill="#2A1E48"/><circle cx="5" cy="-4" r="1.8" fill="#2A1E48"/><path d="M-2 2L0 5L2 2Z" fill="#FFB33A"/><path d="M-16 14H18" stroke="#3A2A58" stroke-width="4" stroke-linecap="round"/></g>`;
 const canopy=(L)=>{const s=L?1:-1,x0=L?0:800,T=v=>f(x0+s*v);let c='';
  [[30,10,60],[90,-10,54],[150,-20,44],[10,60,40],[70,40,38],[200,-30,34],[-30,-40,70],[60,-60,60]].forEach(([x,y,rr])=>{c+=`<circle cx="${T(x)}" cy="${y}" r="${rr}" fill="url(#${g}lf)"/>`});
  [[40,0,30],[100,-12,24],[16,48,20],[150,-20,20]].forEach(([x,y,rr])=>{c+=`<path d="M${T(x-rr*.6)} ${f(y+rr*.4)}Q${T(x)} ${f(y-rr*.5)} ${T(x+rr*.6)} ${f(y-rr*.1)}" stroke="#5FB8A8" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>`});
  [[120,30,70],[176,10,60],[60,80,50]].forEach(([x,y,l],i)=>{c+=`<path d="M${T(x)} ${y}Q${T(x+6)} ${f(y+l*.5)} ${T(x-2)} ${y+l}" stroke="#2F6E64" stroke-width="1.6" fill="none"/>`;for(let k=1;k<=3;k++){const yy=f(y+l*k/3.2);c+=`<ellipse cx="${T(x+2)}" cy="${yy}" rx="3" ry="2" fill="#3E8A6E" transform="rotate(${s*30} ${T(x+2)} ${yy})"/>`}c+=`<g${A('rd4tw',i*1.1,4)}><circle cx="${T(x-2)}" cy="${y+l+4}" r="8" fill="url(#${g}ln)"/></g><path d="M${T(x-5)} ${y+l}Q${T(x-2)} ${y+l+9} ${T(x+1)} ${y+l}Z" fill="#FFE9A0"/>`});
  return c};
 o+=canopy(true)+canopy(false);
 const shroom=(x,y,s,cap,gl)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><circle cy="-12" r="22" fill="url(#${g}${gl})"/><path d="M-4 0Q-5 -8 -3 -14H3Q5 -8 4 0Z" fill="#F4ECFF"/><path d="M-13 -13Q-12 -27 0 -27Q12 -27 13 -13Q0 -10 -13 -13Z" fill="url(#${g}${cap})"/>${[[-6,-20,2.2],[3,-23,1.6],[7,-17,1.8]].map(([a,b,rr])=>`<circle cx="${a}" cy="${b}" r="${rr}" fill="#fff" opacity=".9"/>`).join('')}<path d="M-8 -22Q-4 -26 1 -25.6" stroke="#fff" stroke-width="1.4" opacity=".7" fill="none" stroke-linecap="round"/></g>`;
 o+=shroom(118,372,1.25,'c1','g1')+shroom(146,380,.85,'c2','g3')+shroom(96,384,.7,'c1','g1')+shroom(668,376,1.1,'c2','g3')+shroom(694,386,.75,'c1','g1')+shroom(232,318,.55,'c2','g3')+shroom(590,314,.5,'c1','g1');
 const fern=(x,y,s,rot,c)=>{let d='';for(let k=0;k<6;k++){const t=k/6,px=f(-t*60),py=f(-t*t*36),L=14*(1-t*.7);d+=`<ellipse cx="${px}" cy="${f(py-L*.4)}" rx="${f(L*.32)}" ry="${f(L*.6)}" transform="rotate(${f(-30-t*20)} ${px} ${py})"/><ellipse cx="${px}" cy="${f(py+L*.4)}" rx="${f(L*.32)}" ry="${f(L*.6)}" transform="rotate(${f(30-t*20)} ${px} ${py})"/>`}
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${c}"><path d="M0 0Q-30 -6 -62 -38" stroke="${c}" stroke-width="2" fill="none"/>${d}</g>`};
 const ferns=fern(70,400,1.3,-20,'#2E7470')+fern(40,404,1.1,-60,'#368A80')+fern(170,404,.9,-10,'#2A6468');
 o+=ferns+`<g transform="translate(800 0) scale(-1 1)">${ferns}</g>`;
 for(let i=0;i<8;i++){const L=i<4,x=L?20+r()*230:560+r()*230,y=368+r()*28,c=FC[i%4];o+=flower(x,y,1+r()*.4,c[0],c[1])}
 // 螢火蟲：中央題目區少放
 for(let i=0;i<(LITE?14:30);i++){const d=r();let x=-60+r()*920;const y=150+r()*230;if(x>300&&x<500&&y<300&&r()<.7)x+=(x<400?-160:160);const rr=d<.5?1.4:d<.85?2.4:3.4;
  o+=`<g${i%5===0?A('rd4fl',r()*7,5+r()*4):''}><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr*4)}" fill="url(#${g}fl)" opacity="${d<.5?.5:.85}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(rr*.55)}" fill="#FFFBE0"/></g>`}
 return wrap(W,H,defs,g+'s',o)}

/* ---------- 2 月亮湖小鎮 ---------- */
function lake(W,H){const g=uid('lk'),r=rng(21);
 const defs=sky(g+'s',[[0,'#0E1440'],[.38,'#22256A'],[.56,'#45388A'],[.64,'#8A5FA0'],[.7,'#B97FA8']])
 +glowG(g+'mo','#FFF3C8',.55)+rg(g+'mf',[[0,'#FFFDF0'],[.75,'#FFF0C0'],[1,'#F2D88E']],.42,.4,.62)
 +lg(g+'h1',[[0,'#4A3E92'],[1,'#3A3280']])+lg(g+'h2',[[0,'#2E2A72'],[1,'#262262']])
 +lg(g+'wa',[[0,'#6A5AAE'],[.12,'#3E4C9E'],[.6,'#27367E'],[1,'#1B2462']])+lg(g+'sh',[[0,'#1E4A5A'],[1,'#0F2638']])
 +lg(g+'wl',[[0,'#463E8E'],[1,'#332C70']])+lg(g+'rf',[[0,'#7A5AB8'],[1,'#5A3F96']])+lg(g+'rf2',[[0,'#9A5FA8'],[1,'#6E3F88']])
 +glowG(g+'wi','#FFD98A',.75)+rg(g+'mr',[[0,'#FFF3C8',.32],[1,'#FFF3C8',0]])+glowG(g+'fl','#FFE27A',.85)
 +lg(g+'dk',[[0,'#6A4A3A'],[1,'#4A2E28']]);
 let o=stars(r,80,-380,180);
 o+=`<circle cx="610" cy="74" r="140" fill="url(#${g}mo)"/><circle cx="610" cy="74" r="30" fill="url(#${g}mf)"/><circle cx="600" cy="66" r="5" fill="#EAD8A0" opacity=".45"/><circle cx="620" cy="84" r="3.4" fill="#EAD8A0" opacity=".45"/><circle cx="598" cy="88" r="2.4" fill="#EAD8A0" opacity=".4"/>`;
 o+=`<g${A('rd4dr',5)}>`+puff(150,80,110,'#7E6AB8','#B3A3E8',.35)+`</g><g${A('rd4dr',25,56)}>`+puff(420,52,80,'#7E6AB8','#B3A3E8',.25)+`</g>`;
 // 遠山
 o+=`<path d="M-200 236Q-80 200 40 222Q150 180 270 214Q350 196 420 218Q520 186 640 214Q760 184 1000 226V300H-200Z" fill="url(#${g}h1)" opacity=".9"/>`;
 // 對岸小屋（小）
 const house=(x,b,w,h,roof,lit,s=1)=>{const hw=w/2;let d=`<g transform="translate(${f(x)} ${f(b)}) scale(${s})"><rect x="${-hw}" y="${-h}" width="${w}" height="${h}" fill="url(#${g}wl)"/><path d="M${-hw-5} ${-h+1}L0 ${f(-h-w*.55)}L${hw+5} ${-h+1}Z" fill="url(#${g}${roof})"/><path d="M0 ${f(-h-w*.55)}L${hw+5} ${-h+1}" stroke="#C8B0F0" stroke-width="1.6" opacity=".6"/>`;
  lit.forEach(([wx,wy])=>{d+=`<circle cx="${wx}" cy="${wy}" r="13" fill="url(#${g}wi)"/><rect x="${wx-4}" y="${wy-5}" width="8" height="10" rx="2" fill="#FFE29A"/><path d="M${wx} ${wy-5}V${wy+5}M${wx-4} ${wy}H${wx+4}" stroke="#B8864A" stroke-width=".9"/>`});
  return d+`<rect x="${f(hw*.35)}" y="${f(-h-w*.42)}" width="${f(w*.14)}" height="${f(w*.3)}" fill="#3A3070"/></g>`};
 o+=house(60,232,34,26,'rf',[[-7,-14]],.8)+house(110,226,40,30,'rf2',[[8,-16]],.8)+house(720,230,36,26,'rf2',[[0,-14]],.8)+house(770,224,40,32,'rf',[[-8,-18],[8,-18]],.8);
 // 塔樓
 o+=`<g transform="translate(176 222)"><rect x="-10" y="-62" width="20" height="62" fill="url(#${g}wl)"/><path d="M-14 -61L0 -92L14 -61Z" fill="url(#${g}rf)"/><circle cy="-46" r="6.5" fill="#FFF0C4"/><path d="M0 -46V-50.5M0 -46H3.5" stroke="#8A6A3A" stroke-width="1.2" stroke-linecap="round"/><circle cy="-22" r="12" fill="url(#${g}wi)"/><rect x="-3.5" y="-27" width="7" height="10" rx="3.5" fill="#FFE29A"/><path d="M0 -92V-100" stroke="#C8B0F0" stroke-width="1.4"/></g>`;
 // 湖
 o+=`<path d="M-200 240Q100 228 400 236Q700 228 1000 240V370H-200Z" fill="url(#${g}wa)"/>`;
 o+=`<path d="M-200 241Q100 229 400 237Q700 229 1000 241" stroke="#D8C0F0" stroke-width="1.4" fill="none" opacity=".35"/>`;
 // 月影
 o+=`<ellipse cx="610" cy="282" rx="46" ry="44" fill="url(#${g}mr)"/>`;
 [[610,246,40],[606,256,30],[614,266,46],[608,278,26],[612,290,38],[604,304,22],[614,316,30]].forEach(([x,y,w],i)=>{o+=`<g${i%2?A('rd4tw',i*.7,3.6):''}><rect x="${f(x-w/2)}" y="${y}" width="${w}" height="2.6" rx="1.3" fill="#FFF3C4" opacity="${f(.7-i*.07)}"/></g>`});
 // 水面細波紋
 for(let i=0;i<(LITE?8:16);i++){const x=-100+r()*1000,y=250+r()*70,w=12+r()*26;if(x>300&&x<520)continue;o+=`<path d="M${f(x)} ${f(y)}q${f(w/2)} -3 ${f(w)} 0" stroke="#8C9AE0" stroke-width="1.2" fill="none" opacity=".35"/>`}
 // 近岸（左、右高，中間低）
 o+=`<path d="M-200 318Q60 300 230 330Q330 346 400 344Q480 344 560 330Q720 300 1000 318V420H-200Z" fill="url(#${g}sh)"/>`;
 o+=`<path d="M-200 318Q60 300 230 330Q330 346 400 344Q480 344 560 330Q720 300 1000 318" stroke="#5FA8A0" stroke-width="2" fill="none" opacity=".45"/>`;
 // 碼頭＋燈柱（左）
 o+=`<path d="M120 336L250 300L262 304L136 344Z" fill="url(#${g}dk)"/>`;
 for(let k=0;k<6;k++){const x=134+k*21,y=f(338-k*5.8);o+=`<path d="M${x} ${y}L${x+3} ${f(y-1)}" stroke="#2E1A18" stroke-width="1.2"/><rect x="${x-1}" y="${y}" width="3" height="14" fill="#3A2420"/>`}
 o+=`<g transform="translate(244 300)"><rect x="-1.6" y="-40" width="3.2" height="40" fill="#2A2050"/><circle cy="-44" r="22" fill="url(#${g}wi)"/><path d="M-6 -50H6L4 -38H-4Z" fill="#FFE29A" stroke="#2A2050" stroke-width="1.4"/><path d="M-7 -50L0 -56L7 -50Z" fill="#2A2050"/></g>`;
 // 路燈（右）
 o+=`<g transform="translate(700 316)"><rect x="-2" y="-70" width="4" height="70" fill="#2A2050"/><path d="M0 -70Q12 -78 18 -70" stroke="#2A2050" stroke-width="3" fill="none"/><circle cx="18" cy="-62" r="26" fill="url(#${g}wi)"/><path d="M12 -70H24L22 -58H14Z" fill="#FFE29A" stroke="#2A2050" stroke-width="1.4"/></g>`;
 // 前景小屋（右下角）
 o+=house(790,330,70,52,'rf2',[[-16,-28],[14,-28]],1);
 // 荷葉、荷花
 const pad=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0A16 6 0 1 1 1 -.2L0 -6Z" fill="#2E7A6A"/><path d="M-12 -1Q0 4 12 -1" stroke="#5FB89A" stroke-width="1" fill="none" opacity=".6"/></g>`;
 o+=pad(300,300,1.2)+pad(340,312,.9)+pad(470,306,1)+pad(520,296,.8)+pad(90,286,1.1);
 const lotus=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0Q-9 -3 -10 -11Q-3 -9 0 -3Q3 -9 10 -11Q9 -3 0 0Z" fill="#FF9FCB"/><path d="M0 -2Q-4 -10 0 -16Q4 -10 0 -2Z" fill="#FFC4E0"/></g>`;
 o+=lotus(304,296)+lotus(472,302);
 // 蘆葦
 const reed=(x,y,h,lean)=>`<path d="M${x} ${y}Q${f(x+lean*.4)} ${f(y-h*.6)} ${f(x+lean)} ${f(y-h)}" stroke="#2E6A5A" stroke-width="2" fill="none"/><ellipse cx="${f(x+lean)}" cy="${f(y-h+6)}" rx="2.6" ry="7" fill="#7A4A30" transform="rotate(${f(lean*1.5)} ${f(x+lean)} ${f(y-h+6)})"/>`;
 let rl='',rr2='';for(let i=0;i<6;i++){rl+=reed(14+i*16,346+(i%2)*6,50+r()*30,-6+r()*12);rr2+=reed(600+i*15,342+(i%2)*6,44+r()*28,-6+r()*12)}
 o+=`<g${A('rd4sw',2,6)}>${rl}</g><g${A('rd4sw',4,7)}>${rr2}</g>`;
 // 螢火蟲
 for(let i=0;i<(LITE?6:14);i++){let x=-40+r()*880;if(x>300&&x<520)x+=x<410?-200:200;const y=250+r()*120;o+=`<g${i%3===0?A('rd4fl',r()*7):''}><circle cx="${f(x)}" cy="${f(y)}" r="9" fill="url(#${g}fl)"/><circle cx="${f(x)}" cy="${f(y)}" r="1.3" fill="#FFFBE0"/></g>`}
 return wrap(W,H,defs,g+'s',o)}

/* ---------- 3 城堡舞會（大廳） ---------- */
function hallCommon(g,P,r){// P：色票
 let defs=sky(g+'s',[[0,P.ceil],[.12,P.wall0],[.7,P.wall1]])
 +lg(g+'co',[[0,P.colD],[.35,P.colL],[.55,P.colM],[1,P.colD]],1,0)+lg(g+'fl',[[0,P.fl0],[1,P.fl1]])
 +lg(g+'wn',[[0,P.win0],[1,P.win1]])+glowG(g+'lt','#FFE6A8',.8)+lg(g+'mb',[[0,'#FFF4D8',.22],[1,'#FFF4D8',0]])
 +lg(g+'rf',[[0,P.colL,.35],[1,P.colL,0]])+rg(g+'sp',[[0,P.spot,.5],[.6,P.spot,.15],[1,P.spot,0]]);
 let o='';
 // 天花板飾帶
 o+=`<rect x="-400" y="-400" width="1600" height="428" fill="${P.ceil}"/><rect x="-400" y="26" width="1600" height="6" fill="${P.trim}" opacity=".75"/><rect x="-400" y="34" width="1600" height="2" fill="${P.trim}" opacity=".4"/>`;
 return {defs,o}}
function arches(g,P,xs,top,bot,w,inner){let o='';
 xs.forEach(x=>{const hw=w/2;o+=`<path d="M${x-hw-6} ${bot}V${top+hw}A${hw+6} ${hw+6} 0 0 1 ${x+hw+6} ${top+hw}V${bot}Z" fill="${P.frame}"/><path d="M${x-hw} ${bot}V${top+hw}A${hw} ${hw} 0 0 1 ${x+hw} ${top+hw}V${bot}Z" fill="url(#${g}wn)"/>`+inner(x,hw)+`<path d="M${x-hw} ${top+hw}A${hw} ${hw} 0 0 1 ${x+hw} ${top+hw}" stroke="${P.trim}" stroke-width="2" fill="none" opacity=".55"/><rect x="${x-hw-10}" y="${bot}" width="${w+20}" height="7" rx="2" fill="${P.frame}"/><rect x="${x-hw-10}" y="${bot}" width="${w+20}" height="2" fill="${P.trim}" opacity=".6"/>`});return o}
function column(g,P,x,top,bot,w=24){return `<rect x="${x-w/2}" y="${top}" width="${w}" height="${bot-top}" fill="url(#${g}co)"/><path d="M${x-w/2-6} ${top}h${w+12}v8h-${w+12}Z" fill="${P.cap}"/><path d="M${x-w/2-4} ${top+8}h${w+8}l-4 6h-${w}Z" fill="${P.cap}" opacity=".8"/><path d="M${x-w/2-6} ${bot-10}h${w+12}v10h-${w+12}Z" fill="${P.cap}"/>${[-.25,0,.25].map(k=>`<path d="M${f(x+k*w)} ${top+16}V${bot-12}" stroke="${P.colD}" stroke-width="1.4" opacity=".55"/>`).join('')}`}
function floorTiles(g,P,top,vx){let o=`<rect x="-400" y="${top}" width="1600" height="${420-top}" fill="url(#${g}fl)"/>`;
 for(let k=-14;k<=14;k++)o+=`<path d="M${vx+k*40} ${top}L${vx+k*130} 420" stroke="${P.line}" stroke-width="1.3" opacity=".5"/>`;
 for(let k=1;k<7;k++){const y=f(top+(420-top)*Math.pow(k/7,1.5));o+=`<path d="M-400 ${y}H1200" stroke="${P.line}" stroke-width="1.2" opacity=".45"/>`}
 return o+`<rect x="-400" y="${top}" width="1600" height="3" fill="${P.trim}" opacity=".5"/>`}
function hall(W,H){const g=uid('ha'),r=rng(33);
 const P={ceil:'#1C1650',wall0:'#2C2276',wall1:'#4A3A9C',colD:'#2A2068',colL:'#9A86E8',colM:'#5E4CB4',fl0:'#4A3A9E',fl1:'#22185E',win0:'#141A52',win1:'#3C3A98',trim:'#E8C873',frame:'#3A2E88',cap:'#C9A960',line:'#7A68D0',spot:'#FFB8E8'};
 const c=hallCommon(g,P,r);let defs=c.defs+lg(g+'cu',[[0,'#7A2A70'],[.3,'#C84A9A'],[.55,'#E070B4'],[.8,'#B0408A'],[1,'#6A2266']],1,0)+lg(g+'cv',[[0,'#D25AA6'],[1,'#9A3480']]);
 let o=c.o;
 // 大窗（窗外夜空＋星）
 o+=arches(g,P,[80,240,400,560,720],70,250,88,(x,hw)=>{let s='';for(let i=0;i<7;i++){const sx=x-hw+8+r()*(hw*2-16),sy=80+r()*140;s+=`<circle cx="${f(sx)}" cy="${f(sy)}" r="${f(.6+r())}" fill="#FFF6D8" opacity=".8"/>`}
  return s+`<path d="M${x} ${70}V250M${x-hw} 170H${x+hw}" stroke="${P.frame}" stroke-width="3"/>`});
 o+=`<path d="M566 96A12 12 0 1 0 566 120A16.0 16.0 0 0 1 566 96Z" fill="#FFF0C0" opacity=".9"/>`;
 // 月光灑地
 [80,240,400,560,720].forEach(x=>{o+=`<path d="M${x-44} 250L${x+44} 250L${x+110} 400L${x+10} 400Z" fill="url(#${g}mb)"/>`});
 // 柱子＋壁燈
 [0,160,320,480,640,800].forEach(x=>{o+=column(g,P,x,40,270);if(x>0&&x<800)o+=`<circle cx="${x}" cy="150" r="26" fill="url(#${g}lt)"/><path d="M${x-6} 156h12l-2 6h-8Z" fill="${P.cap}"/><path d="M${x} 156c-4 -4 -3 -10 0 -14c3 4 4 10 0 14Z" fill="#FFE9A0"/>`});
 // 燈串（頂端）
 let gar=`<path d="M60 44Q230 86 400 52Q570 86 740 44" stroke="${P.trim}" stroke-width="1.4" fill="none" opacity=".7"/>`;
 for(let k=0;k<17;k++){const t=k/16,x=60+t*680,y=t<.5?44+42*Math.sin(t*2*Math.PI)*.95:44+42*Math.sin((t-.5)*2*Math.PI)*.95;gar+=`<g${k%4===0?A('rd4tw',k*.4,3):''}><circle cx="${f(x)}" cy="${f(y+4)}" r="7" fill="url(#${g}lt)"/><circle cx="${f(x)}" cy="${f(y+4)}" r="2.2" fill="${['#FFE9A0','#FFB8E8','#BFE8FF'][k%3]}"/></g>`}
 o+=gar;
 // 地板＋柱影＋中央聚光
 o+=floorTiles(g,P,270,400);
 [0,160,320,480,640,800].forEach(x=>{o+=`<rect x="${x-12}" y="273" width="24" height="70" fill="url(#${g}rf)"/>`});
 o+=`<ellipse cx="400" cy="350" rx="260" ry="48" fill="url(#${g}sp)"/>`;
 // 小吊燈（頂端中央，小小的不擋題目）
 o+=`<g transform="translate(400 0)"><path d="M0 -40V14" stroke="${P.cap}" stroke-width="2"/><circle cy="30" r="56" fill="url(#${g}lt)" opacity=".7"/><path d="M-34 26Q0 44 34 26" stroke="${P.cap}" stroke-width="3" fill="none"/><path d="M-22 18Q0 30 22 18" stroke="${P.cap}" stroke-width="2.4" fill="none"/>`;
 [-34,-17,0,17,34].forEach((x,i)=>{const y=i%2?32:26;o+=`<rect x="${x-2}" y="${y-8}" width="4" height="8" fill="#FFF4E0"/><path d="M${x} ${y-8}c-3 -3 -2 -8 0 -10c2 2 3 7 0 10Z" fill="#FFE27A"/><g${i%2?A('rd4tw',i):''}><path d="M${x} ${y+4}l3 5l-3 5l-3 -5Z" fill="#E8F4FF" opacity=".9"/></g>`});
 o+=`<path d="M-8 14h16l-8 -6Z" fill="${P.cap}"/></g>`;
 // 窗簾（左右框景）＋上方垂幔
 const drape=(L)=>{const s=L?1:-1,x0=L?-40:840,T=v=>f(x0+s*v);return `<path d="M${T(0)} -400H${T(140)}V40Q${T(120)} 140 ${T(96)} 200Q${T(118)} 300 ${T(150)} 420H${T(0)}Z" fill="url(#${g}cu)"/><path d="M${T(40)} 40Q${T(48)} 220 ${T(40)} 420M${T(80)} 40Q${T(78)} 200 ${T(92)} 420" stroke="#5A1A55" stroke-width="2" fill="none" opacity=".45"/><path d="M${T(-10)} 188Q${T(50)} 206 ${T(100)} 194L${T(100)} 204Q${T(50)} 216 ${T(-10)} 198Z" fill="${P.trim}"/><path d="M${T(-10)} 190Q${T(50)} 207 ${T(100)} 196" stroke="#FFF2C0" stroke-width="1.2" fill="none" opacity=".7"/><circle cx="${T(98)}" cy="200" r="5" fill="${P.trim}"/><path d="M${T(98)} 204L${T(93)} 226H${T(103)}Z" fill="${P.trim}"/>`};
 o+=drape(true)+drape(false);
 let sw='';for(let k=0;k<6;k++){const x=40+k*120;sw+=`<path d="M${x} 0Q${x+60} 34 ${x+120} 0Z" fill="url(#${g}cv)"/><path d="M${x+4} 2Q${x+60} 30 ${x+116} 2" stroke="${P.trim}" stroke-width="1.6" fill="none" opacity=".7"/>`}
 o+=`<rect x="-400" y="-30" width="1600" height="32" fill="#9A3480"/><rect x="-400" y="-34" width="1600" height="4" fill="${P.trim}" opacity=".7"/>`+sw;
 // 金色亮片
 for(let i=0;i<(LITE?6:12);i++){let x=r()*800;if(x>260&&x<540)x+=x<400?-220:220;const y=60+r()*300;o+=`<g${i%2?A('rd4tw',r()*3):''}><path d="${spark(x,y,2+r()*2.4)}" fill="#FFE9B0" opacity=".85"/></g>`}
 return wrap(W,H,defs,g+'s',o)}

/* ---------- 4 魔法博物館 ---------- */
function museum(W,H){const g=uid('mu'),r=rng(44);
 const P={ceil:'#141E4E',wall0:'#1E2C6A',wall1:'#2E3E86',colD:'#1A2460',colL:'#8AA4E8',colM:'#40549E',fl0:'#3A4A90',fl1:'#1A2456',win0:'#22306E',win1:'#2A3A7E',trim:'#E8C873',frame:'#283676',cap:'#B8A070',line:'#6A7CC8',spot:'#BFD8FF'};
 const c=hallCommon(g,P,r);let defs=c.defs+lg(g+'gf',[[0,'#F6DC8A'],[.5,'#D8B060'],[1,'#B08A40']],1,1)+lg(g+'cone',[[0,'#FFF4D0',.28],[1,'#FFF4D0',0]])+lg(g+'pd',[[0,'#D8E0F8'],[1,'#8A98C8']],1,0)
 +rg(g+'gm',[[0,'#E8FFFF'],[.5,'#7FE0F0'],[1,'#3A8AC0']],.35,.3,.8)+glowG(g+'gg','#9FF0FF',.6)+lg(g+'wa',[[0,'#1A2660'],[1,'#141C4C']]);
 let o=c.o;
 // 牆面腰板
 o+=`<rect x="-400" y="210" width="1600" height="62" fill="url(#${g}wa)"/><rect x="-400" y="208" width="1600" height="3" fill="${P.trim}" opacity=".55"/>`;
 for(let x=-380;x<1200;x+=80)o+=`<rect x="${x+8}" y="220" width="64" height="42" rx="3" fill="none" stroke="#3A4C96" stroke-width="1.6"/>`;
 // 三個壁龕＋畫作
 o+=arches(g,P,[160,400,640],64,206,150,()=>'');
 const frame=(x,y,w,h,art)=>`<rect x="${x-w/2-8}" y="${y-8}" width="${w+16}" height="${h+16}" rx="3" fill="url(#${g}gf)"/><rect x="${x-w/2-3}" y="${y-3}" width="${w+6}" height="${h+6}" fill="#8A6A2A"/><rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" fill="#FFF6E6"/>${art}<path d="M${x-w/2-8} ${y-8}h${w+16}" stroke="#FFF4C0" stroke-width="2" opacity=".7"/>`;
 // 左：太陽和山丘
 o+=frame(160,120,96,62,`<rect x="112" y="120" width="96" height="40" fill="#BFE8FF"/><circle cx="182" cy="138" r="10" fill="#FFC94D"/><path d="M112 168Q140 138 168 160Q186 146 208 160V182H112Z" fill="#7FCB7A"/><path d="M112 182V172Q150 160 208 174V182Z" fill="#5AAE62"/>`);
 // 中：花瓶花
 o+=frame(400,110,80,76,`<rect x="360" y="110" width="80" height="76" fill="#FFE8F2"/><path d="M392 186Q384 166 392 156H408Q416 166 408 186Z" fill="#6FA8F0"/><path d="M400 156V136M400 150L390 142M400 146L410 140" stroke="#4FA060" stroke-width="2"/>${[0,72,144,216,288].map(a=>`<ellipse cx="400" cy="124" rx="4.4" ry="7" fill="#FF7FB0" transform="rotate(${a} 400 131)"/>`).join('')}<circle cx="400" cy="131" r="4" fill="#FFD24D"/><circle cx="388" cy="146" r="4" fill="#FFB3D0"/><circle cx="412" cy="140" r="3.6" fill="#B99CFF"/>`);
 // 右：星空與樹
 o+=frame(640,120,96,62,`<rect x="592" y="120" width="96" height="62" fill="#2A3A88"/><circle cx="606" cy="132" r="1.4" fill="#fff"/><circle cx="626" cy="128" r="1.1" fill="#fff"/><circle cx="672" cy="134" r="1.3" fill="#fff"/><path d="M660 128A7 7 0 1 0 660 142A9.07 9.07 0 0 1 660 128Z" fill="#FFE9A0"/><path d="M592 182V166Q640 154 688 168V182Z" fill="#3E7A9A"/><path d="M620 168V152M612 158L620 146L628 158Z" fill="#2E5E5A" stroke="#2E5E5A" stroke-width="2"/>`);
 // 投射燈光錐
 [160,400,640].forEach((x,i)=>{o+=`<path d="M${x-10} 40L${x+10} 40L${x+80} 200L${x-80} 200Z" fill="url(#${g}cone)"/><path d="M${x-8} 36h16l-3 8h-10Z" fill="${P.cap}"/><circle cx="${x}" cy="44" r="14" fill="url(#${g}lt)"/>`});
 // 柱子
 [40,280,520,760].forEach(x=>{o+=column(g,P,x,40,272,22)});
 o+=floorTiles(g,P,272,400);
 // 地板反光
 [160,400,640].forEach(x=>{o+=`<ellipse cx="${x}" cy="300" rx="70" ry="10" fill="#FFF4D0" opacity=".08"/>`});
 o+=`<ellipse cx="400" cy="352" rx="250" ry="44" fill="url(#${g}sp)"/>`;
 // 左：展示台＋魔法寶石
 const ped=(x,top)=>`<rect x="${x-26}" y="${top}" width="52" height="${392-top}" fill="url(#${g}pd)"/><rect x="${x-32}" y="${top-8}" width="64" height="10" rx="3" fill="#E8EEFF"/><rect x="${x-32}" y="384" width="64" height="12" rx="3" fill="#B0BCE0"/><path d="M${x-26} ${top+8}h52" stroke="#fff" stroke-width="1.4" opacity=".5"/>`;
 o+=ped(86,300)+`<circle cx="86" cy="268" r="44" fill="url(#${g}gg)"/><g${A('rd4bob',1,5)}><path d="M86 244L102 262L86 290L70 262Z" fill="url(#${g}gm)"/><path d="M70 262H102M86 244L80 262L86 290M86 244L92 262" stroke="#E8FFFF" stroke-width="1" fill="none" opacity=".7"/></g>`;
 for(let i=0;i<4;i++)o+=`<g${A('rd4tw',i*.8)}><path d="${spark(60+i*18,236+(i%2)*40,3)}" fill="#DFFBFF"/></g>`;
 // 右：玻璃罩＋金色星星
 o+=ped(714,304)+`<path d="M690 296V262A24 24 0 0 1 738 262V296Z" fill="#CFE8FF" opacity=".25" stroke="#E8F4FF" stroke-width="1.6"/><path d="M696 262A18 18 0 0 1 708 246" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/><path d="${spark(714,274,1)}" fill="none"/><path d="M714 260l4 8.4l9.2 1.2l-6.8 6.4l1.8 9.2l-8.2 -4.6l-8.2 4.6l1.8 -9.2l-6.8 -6.4l9.2 -1.2Z" fill="#FFD24D" stroke="#E0A82A" stroke-width="1"/>`;
 // 紅絨繩欄
 const post=x=>`<rect x="${x-3}" y="330" width="6" height="56" fill="url(#${g}gf)"/><circle cx="${x}" cy="328" r="6" fill="url(#${g}gf)"/><ellipse cx="${x}" cy="388" rx="12" ry="4" fill="#B08A40"/>`;
 o+=`<path d="M150 336Q190 362 230 336" stroke="#C83A5A" stroke-width="5" fill="none"/><path d="M570 336Q610 362 650 336" stroke="#C83A5A" stroke-width="5" fill="none"/>`+post(150)+post(230)+post(570)+post(650);
 // 光中浮塵
 for(let i=0;i<(LITE?5:10);i++){const k=i%3,x=[160,400,640][k]+(r()-.5)*90,y=80+r()*110;o+=`<g${i%2?A('rd4tw',r()*3,4):''}><circle cx="${f(x)}" cy="${f(y)}" r="${f(.8+r()*.9)}" fill="#FFF6D8" opacity=".75"/></g>`}
 return wrap(W,H,defs,g+'s',o)}

/* ---------- 5 彩虹城堡 ---------- */
function rainbow(W,H){const g=uid('rb'),r=rng(55);
 const defs=sky(g+'s',[[0,'#1E1A5E'],[.35,'#3A2E82'],[.6,'#6A4AA2'],[.76,'#B97AB8'],[.86,'#F0A8C0']])
 +glowG(g+'rg','#FFF0F8',.35)+lg(g+'w',[[0,'#B8A4F4'],[1,'#8A72D8']],1,0)+lg(g+'w2',[[0,'#9A84E4'],[1,'#7058C0']],1,0)
 +lg(g+'rf',[[0,'#FF9FCB'],[1,'#E0609E']],1,0)+glowG(g+'wi','#FFE29A',.8)+lg(g+'h1',[[0,'#6A52A8'],[1,'#4A3A8E']])+lg(g+'h2',[[0,'#3E3088'],[1,'#2A2268']])
 +lg(g+'rd',[[0,'#FFE9F4',.0],[1,'#FFE9F4',.5]]);
 let o=stars(r,70,-380,150);
 // 彩虹（柔光）
 o+=`<circle cx="400" cy="300" r="250" fill="url(#${g}rg)"/>`;
 const RC=['#FF6F8F','#FFA65A','#FFE066','#7FDB8A','#6FC8F0','#8F9BFF','#C98BF0'];
 RC.forEach((c,i)=>{const R=200-i*9;o+=`<path d="M${400-R} 300A${R} ${R} 0 0 1 ${400+R} 300" stroke="${c}" stroke-width="9.4" fill="none" opacity=".82"/>`});
 o+=`<path d="M206 300A194 194 0 0 1 594 300" stroke="#fff" stroke-width="1.4" fill="none" opacity=".45"/>`;
 // 雲
 o+=`<g${A('rd4dr',3)}>`+puff(40,96,130,'#F4DDF4','#FFFFFF',.55)+`</g><g${A('rd4dr',20,52)}>`+puff(610,80,120,'#F4DDF4','#FFFFFF',.5)+`</g>`;
 o+=puff(150,300,120,'#F8E4F4','#FFFFFF',.9)+puff(540,300,120,'#F8E4F4','#FFFFFF',.9);
 // 遠山
 o+=`<path d="M-200 300Q0 262 160 290Q280 270 400 292Q540 268 660 290Q820 260 1000 296V420H-200Z" fill="url(#${g}h1)"/>`;
 // 城堡
 const tower=(x,b,w,h,cone,win)=>`<rect x="${x-w/2}" y="${b-h}" width="${w}" height="${h}" fill="url(#${g}w2)"/><rect x="${x-w/2}" y="${b-h}" width="${f(w*.2)}" height="${h}" fill="#fff" opacity=".18"/><path d="M${x-w/2-5} ${b-h}L${x} ${b-h-cone}L${x+w/2+5} ${b-h}Z" fill="url(#${g}rf)"/><path d="M${x} ${b-h-cone}L${x-w/2-5} ${b-h}" stroke="#FFD0E6" stroke-width="1.6"/><path d="M${x} ${b-h-cone}V${b-h-cone-14}" stroke="#E8C873" stroke-width="1.6"/><g${A('rd4sw',x/100,4)}><path d="M${x} ${b-h-cone-14}l12 4l-12 4Z" fill="#FFE066"/></g>${win?`<circle cx="${x}" cy="${b-h+18}" r="12" fill="url(#${g}wi)"/><rect x="${x-4}" y="${b-h+12}" width="8" height="12" rx="4" fill="#FFE9A8"/>`:''}`;
 o+=`<circle cx="400" cy="240" r="110" fill="url(#${g}wi)" opacity=".35"/><g transform="translate(400 300) scale(.86) translate(-400 -300)">`;
 o+=tower(346,300,30,92,46,1)+tower(454,300,30,92,46,1);
 o+=`<rect x="356" y="222" width="88" height="78" fill="url(#${g}w)"/><path d="M356 222h88" stroke="#fff" stroke-width="1.4" opacity=".5"/>`;
 for(let k=0;k<6;k++)o+=`<rect x="${358+k*15}" y="214" width="9" height="9" fill="url(#${g}w)"/>`;
 o+=tower(400,244,34,70,56,1);
 o+=`<path d="M386 300V276A14 14 0 0 1 414 276V300Z" fill="#5A3A8A"/><path d="M386 300V276A14 14 0 0 1 414 276V300" stroke="#E8C873" stroke-width="2.4" fill="none"/><circle cx="378" cy="250" r="9" fill="url(#${g}wi)"/><rect x="375" y="245" width="6" height="10" rx="3" fill="#FFE9A8"/><circle cx="422" cy="250" r="9" fill="url(#${g}wi)"/><rect x="419" y="245" width="6" height="10" rx="3" fill="#FFE9A8"/>`;
 o+=`</g>`;
 // 近景山坡＋彩虹小路
 o+=`<path d="M-200 330Q60 300 300 322Q360 300 400 300Q440 300 500 322Q740 300 1000 330V420H-200Z" fill="url(#${g}h2)"/>`;
 o+=`<path d="M392 300Q380 340 330 404H470Q420 340 408 300Z" fill="url(#${g}rd)"/>`;
 // 小花＋亮點
 const FC=['#FFB3D9','#FFE27A','#9FE8FF','#C9B0FF','#FFFFFF'];
 for(let i=0;i<(LITE?14:28);i++){const x=-80+r()*960,y=330+r()*66;if(x>310&&x<490)continue;const c=FC[i%5],s=.7+r()*.6;o+=`<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><path d="M0 0V-7" stroke="#5AAE8A" stroke-width="1.2"/>${[0,90,180,270].map(a=>`<circle cx="0" cy="-10.4" r="2.4" fill="${c}" transform="rotate(${a} 0 -8)"/>`).join('')}<circle cy="-8" r="1.6" fill="#FFF4C0"/></g>`}
 for(let i=0;i<(LITE?6:12);i++){let x=r()*800;if(x>300&&x<500)x+=x<400?-180:180;const y=40+r()*260;o+=`<g${i%2?A('rd4tw',r()*3):''}><path d="${spark(x,y,2+r()*2.6)}" fill="${['#FFE9F4','#FFF6C0','#D8F4FF'][i%3]}" opacity=".9"/></g>`}
 return wrap(W,H,defs,g+'s',o)}

/* ---------- 6 海底王國 ---------- */
function sea(W,H){const g=uid('se'),r=rng(66);
 const defs=sky(g+'s',[[0,'#2C8EAA'],[.18,'#1A6E92'],[.5,'#114A74'],[1,'#0A2E52']])
 +lg(g+'ry',[[0,'#BFF4FF',.22],[1,'#BFF4FF',0]])+lg(g+'sd',[[0,'#3E7A88'],[.5,'#2A5A70'],[1,'#1C3E58']])+lg(g+'pl',[[0,'#3A88A6',.6],[1,'#2A6A8E',.2]])
 +lg(g+'kp',[[0,'#3FB88A'],[1,'#1E6A5A']])+rg(g+'pe',[[0,'#FFFFFF'],[.6,'#F0E8FF'],[1,'#B8A8E0']],.35,.3,.7)+glowG(g+'pg','#E8F8FF',.6)
 +rg(g+'bu',[[0,'#E8FBFF',.05],[.8,'#E8FBFF',.15],[1,'#FFFFFF',.7]])+lg(g+'rk',[[0,'#1E4E6E'],[1,'#163A58']]);
 let o='';
 // 水面光紋
 o+=`<path d="M-200 -400H1000V10Q900 18 800 8Q700 -2 600 10Q500 20 400 8Q300 -2 200 10Q100 20 0 8Q-100 -2 -200 10Z" fill="#5CC8DC" opacity=".25"/>`;
 for(let i=0;i<10;i++){const x=-100+i*100+r()*40;o+=`<path d="M${f(x)} ${f(14+r()*10)}q14 -6 28 0t28 0" stroke="#BFF4FF" stroke-width="1.4" fill="none" opacity=".35"/>`}
 // 光束
 [[120,60],[300,40],[520,70],[700,50],[-40,60]].forEach(([x,w],i)=>{o+=`<g${i%2?A('rd4tw',i*2,9):''}><path d="M${x} 0L${x+w} 0L${x+w+120} 400L${x+40} 400Z" fill="url(#${g}ry)"/></g>`});
 // 遠方宮殿剪影（淡）
 o+=`<g fill="url(#${g}pl)" opacity=".6"><path d="M318 296V246H336V214Q336 196 345 186Q354 196 354 214V246H382V200Q382 172 400 158Q418 172 418 200V246H446V214Q446 196 455 186Q464 196 464 214V246H482V296Z"/><path d="M300 296Q310 286 318 286H482Q490 286 500 296Z"/><path d="M400 158V136M345 186V174M455 186V174" stroke="#3A88A6" stroke-width="2"/><circle cx="400" cy="132" r="4"/></g>`;
 [[345,222],[455,222],[400,206],[390,262],[410,262]].forEach(([x,y])=>{o+=`<rect x="${x-3}" y="${y-5}" width="6" height="10" rx="3" fill="#BFF4FF" opacity=".55"/>`});
 // 岩石
 o+=`<path d="M-200 300Q-100 210 0 250Q60 200 140 260Q180 240 220 300Z" fill="url(#${g}rk)"/><path d="M1000 300Q900 220 820 254Q760 196 680 262Q640 246 600 300Z" fill="url(#${g}rk)"/>`;
 // 遠方魚群
 const fishS=(x,y,s,c)=>`<path d="M${x} ${y}q${6*s} ${-4*s} ${12*s} 0q${-6*s} ${4*s} ${-12*s} 0Zm${12*s} 0l${4*s} ${-3*s}v${6*s}Z" fill="${c}"/>`;
 let sch='';for(let i=0;i<9;i++)sch+=fishS(560+(i%3)*18+r()*6,110+Math.floor(i/3)*12+r()*4,1,'#2A6A8E');
 o+=`<g${A('rd4bob',2,8)} opacity=".8">${sch}</g>`;
 // 沙地＋光網
 o+=`<path d="M-200 300Q100 286 400 296Q700 286 1000 300V420H-200Z" fill="url(#${g}sd)"/>`;
 for(let i=0;i<(LITE?8:16);i++){const x=-60+r()*920,y=306+r()*80;if(x>300&&x<500&&y<350)continue;o+=`<path d="M${f(x)} ${f(y)}q10 -5 20 0q10 5 20 0" stroke="#8FD8E0" stroke-width="1.2" fill="none" opacity=".28"/>`}
 // 海草（會搖）
 const kelp=(x,h,c,w=7)=>{let d=`M${x} 400`;for(let k=1;k<=6;k++){const y=400-h*k/6,dx=(k%2?14:-14)*(1-k/9);d+=` Q${f(x+dx)} ${f(y+h/12)} ${x} ${f(y)}`}return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`+[.3,.55,.8].map(t=>`<ellipse cx="${f(x+(t>.5?6:-6))}" cy="${f(400-h*t)}" rx="7" ry="3" fill="${c}" transform="rotate(${t>.5?-30:30} ${f(x+(t>.5?6:-6))} ${f(400-h*t)})"/>`).join('')};
 o+=`<g${A('rd4sw',0,6)}>${kelp(20,230,'url(#'+g+'kp)',8)}</g><g${A('rd4sw',2,7)}>${kelp(64,170,'#2E9A7A')}</g>${kelp(-20,200,'#25806A')}<g${A('rd4sw',3,6.5)}>${kelp(770,220,'url(#'+g+'kp)',8)}</g>${kelp(730,150,'#2E9A7A')}${kelp(816,190,'#25806A')}`;
 // 珊瑚
 const branch=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"><path d="M0 0V-30M0 -14L-14 -32M0 -20L14 -40M-14 -32L-20 -44M14 -40L22 -48M0 -30L-4 -46"/></g>`;
 const fan=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0V-22H2V0Z" fill="${c}"/><path d="M-4 -20Q-34 -26 -30 -50Q-24 -70 0 -70Q24 -70 30 -50Q34 -26 4 -20Z" fill="${c}" opacity=".85"/><path d="M0 -20L-20 -56M0 -20L0 -66M0 -20L20 -56M0 -20L-27 -38M0 -20L27 -38M-22 -50Q0 -42 22 -50M-14 -62Q0 -58 14 -62" stroke="#FFE4F4" stroke-width="1.2" fill="none" opacity=".55"/></g>`;
 const brain=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0A22 18 0 0 1 22 0Z" fill="#FFA65A"/><path d="M-14 -4Q-8 -12 0 -6Q8 -14 14 -6M-18 -2Q0 -4 18 -2" stroke="#E07A3A" stroke-width="1.6" fill="none"/><path d="M-12 -12Q-4 -17 4 -16" stroke="#FFD8A8" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
 o+=fan(120,360,1.3,'#B07AE8')+branch(160,390,1.2,'#FF7FA8')+brain(90,394,1.1)+branch(196,396,.8,'#FFA65A');
 o+=fan(680,370,1.2,'#FF7FA8')+branch(636,394,1.1,'#B07AE8')+brain(716,396,1.2)+branch(600,398,.8,'#FF9FCB');
 // 海星、貝殼、珍珠貝
 const star5=(x,y,s,c)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,rr=i%2?5*s:12*s;d+=(i?'L':'M')+f(x+rr*Math.cos(a))+' '+f(y+rr*Math.sin(a))}return `<path d="${d}Z" fill="${c}" stroke="#E06A3A" stroke-width="1" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="${f(1.6*s)}" fill="#FFD8A8"/>`};
 o+=star5(250,388,1.1,'#FF9A5A')+star5(560,392,.9,'#FFB36B');
 o+=`<g transform="translate(290 396)"><path d="M-10 0Q-10 -14 0 -16Q10 -14 10 0Z" fill="#FFD8E8"/><path d="M0 -16V0M-5 -14L-3 0M5 -14L3 0" stroke="#E8A8C8" stroke-width="1"/></g>`;
 o+=`<g transform="translate(520 398)"><path d="M-22 0Q-24 -10 0 -12Q24 -10 22 0Z" fill="#8A7AC8"/><circle cy="-10" r="16" fill="url(#${g}pg)"/><circle cy="-10" r="6" fill="url(#${g}pe)"/><path d="M-22 -8Q-20 -30 0 -32Q20 -30 22 -8Q0 -16 -22 -8Z" fill="#A898E0"/><path d="M-14 -24Q0 -28 14 -24" stroke="#D8D0FF" stroke-width="1.2" fill="none"/></g>`;
 // 小魚（左、右各一）
 const fish=(x,y,s,c,c2,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><path d="M-16 0Q-6 -12 10 -6Q16 -3 16 0Q16 3 10 6Q-6 12 -16 0Z" fill="${c}"/><path d="M-14 0L-26 -9L-23 0L-26 9Z" fill="${c2}"/><path d="M-2 -8Q2 -14 8 -8" fill="${c2}"/><path d="M-4 -9V9" stroke="${c2}" stroke-width="2.4" opacity=".8"/><circle cx="8" cy="-2" r="2.2" fill="#1A2A40"/><circle cx="8.6" cy="-2.6" r=".7" fill="#fff"/></g>`;
 o+=`<g${A('rd4bob',1,5)}>${fish(176,200,1.1,'#FFC94D','#FF8A3A')}</g><g${A('rd4bob',3,6)}>${fish(650,180,1,'#7FDBF0','#3A9AC8',1)}</g>`;
 // 泡泡（部分會往上飄）
 const bub=(x,y,rr)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="url(#${g}bu)" stroke="#DFFBFF" stroke-width=".8" opacity=".85"/><circle cx="${f(x-rr*.35)}" cy="${f(y-rr*.35)}" r="${f(rr*.25)}" fill="#fff" opacity=".8"/>`;
 for(let i=0;i<(LITE?8:16);i++){let x=-60+r()*920;if(x>280&&x<520)x+=x<400?-220:220;const y=60+r()*300,rr=2+r()*5;o+=i%2&&!LITE?`<g${A('rd4up',r()*9,8+r()*5)}>${bub(x,y,rr)}</g>`:bub(x,y,rr)}
 return wrap(W,H,defs,g+'s',o,'#021428')}

/* ---------- 7 雲朵天空城 ---------- */
function cloud(W,H){const g=uid('cl'),r=rng(77);
 const defs=sky(g+'s',[[0,'#22226E'],[.3,'#3E3A94'],[.55,'#7A68C0'],[.75,'#C8A4D8'],[.9,'#F4C8D0']])
 +glowG(g+'mo','#FFF3C8',.45)+lg(g+'cw',[[0,'#FFFFFF'],[1,'#DCD2F6']])+lg(g+'cs',[[0,'#C8BCF0'],[1,'#9A8AD8']])
 +lg(g+'tw',[[0,'#FFFFFF'],[1,'#D8D0F4']],1,0)+lg(g+'rf',[[0,'#8FA8FF'],[1,'#6A7ADF']],1,0)+lg(g+'rf2',[[0,'#FFB3D4'],[1,'#E880B0']],1,0)+glowG(g+'wi','#FFE29A',.8)
 +lg(g+'fl',[[0,'#F6F0FF'],[.5,'#E2D8FA'],[1,'#C4B4EC']])+lg(g+'hz',[[0,'#F0C4D8',0],[.6,'#F2CCDC',.85],[1,'#F2CCDC',1]]);
 let o=stars(r,60,-380,140);
 o+=`<circle cx="130" cy="70" r="90" fill="url(#${g}mo)"/><path d="M140 52A24 24 0 1 0 140 92A20 20 0 1 1 140 52Z" fill="#FFF3C8"/>`;
 // 遠雲帶（夕色）
 o+=`<g opacity=".55">`+puff(-180,272,300,'#D8A8D4')+puff(80,280,280,'#E4B4D6')+puff(330,270,300,'#D8A8D4')+puff(600,278,300,'#E4B4D6')+puff(840,272,260,'#D8A8D4')+`</g>`;
 o+=`<rect x="-400" y="236" width="1600" height="80" fill="url(#${g}hz)"/>`;
 // 飄雲
 o+=`<g${A('rd4dr',4)}>`+puff(250,120,120,'#E8E0FF','#FFFFFF',.55)+`</g><g${A('rd4dr',22,58)}>`+puff(480,80,100,'#E8E0FF','#FFFFFF',.45)+`</g>`;
 // 浮空島（左、右）＋小塔
 const island=(x,y,s,flip)=>{const tw=(tx,h,rf,w=16)=>`<rect x="${tx-w/2}" y="${-h}" width="${w}" height="${h}" fill="url(#${g}tw)"/><path d="M${tx-w/2-3} ${-h}L${tx} ${-h-w*1.4}L${tx+w/2+3} ${-h}Z" fill="url(#${g}${rf})"/><circle cx="${tx}" cy="${f(-h*.55)}" r="8" fill="url(#${g}wi)"/><rect x="${tx-2.4}" y="${f(-h*.55-4)}" width="4.8" height="8" rx="2.4" fill="#FFE9A8"/><path d="M${tx} ${f(-h-w*1.4)}v-8" stroke="#E8C873" stroke-width="1.2"/>`;
  return `<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">${tw(-14,40,'rf')}${tw(12,58,'rf2',18)}${tw(36,32,'rf')}<path d="M-50 0Q-40 -14 -20 -8Q-6 -20 12 -12Q30 -22 46 -10Q64 -12 70 2Q40 14 10 12Q-24 16 -50 0Z" fill="url(#${g}cw)"/><path d="M-44 4Q-10 18 64 6Q40 30 10 26Q-20 28 -44 4Z" fill="url(#${g}cs)"/><path d="M-30 -8Q-20 -14 -10 -10" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`};
 o+=`<g${A('rd4bob',1,7)}>${island(110,210,1.2)}</g><g${A('rd4bob',4,8)}>${island(690,190,1.05,1)}</g><g opacity=".6">${island(560,120,.5)}</g>`;
 // 小鳥
 [[300,160],[322,150],[600,214]].forEach(([x,y],i)=>{o+=`<g${A('rd4bob',i*2,4)}><path d="M${x-7} ${y}Q${x-3} ${y-5} ${x} ${y}Q${x+3} ${y-5} ${x+7} ${y}" stroke="#F4ECFF" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`});
 // 雲海地面（多層）
 o+=`<path d="M-200 312Q-120 290 -40 304Q20 280 100 300Q180 282 250 304Q330 290 400 300Q470 290 550 304Q620 282 700 300Q780 280 840 304Q920 290 1000 306V420H-200Z" fill="url(#${g}fl)" opacity=".75"/>`;
 o+=puff(-160,360,240,'#DCD0F6','#FFFFFF')+puff(40,372,230,'#E6DCF8','#FFFFFF')+puff(560,368,240,'#E6DCF8','#FFFFFF')+puff(760,362,220,'#DCD0F6','#FFFFFF');
 o+=`<path d="M-200 360Q100 344 400 352Q700 344 1000 360V420H-200Z" fill="url(#${g}fl)"/>`;
 o+=puff(-120,412,200,'#F2ECFF','#FFFFFF')+puff(250,420,300,'#F6F2FF','#FFFFFF')+puff(640,414,220,'#F2ECFF','#FFFFFF');
 for(let i=0;i<(LITE?6:12);i++){let x=r()*800;if(x>290&&x<510)x+=x<400?-200:200;const y=40+r()*240;o+=`<g${i%2?A('rd4tw',r()*3):''}><path d="${spark(x,y,2+r()*2.4)}" fill="#FFF6E0" opacity=".9"/></g>`}
 return wrap(W,H,defs,g+'s',o,'#120E3A')}

/* ---------- 8 冰雪城堡 ---------- */
function ice(W,H){const g=uid('ic'),r=rng(88);
 const defs=sky(g+'s',[[0,'#0A1036'],[.35,'#15225A'],[.62,'#26407E'],[.78,'#4A6CA8']])
 +lg(g+'a1',[[0,'#7FFFD8',0],[.6,'#7FFFD8',.32],[1,'#7FFFD8',0]])+lg(g+'a2',[[0,'#B99CFF',0],[.6,'#B99CFF',.28],[1,'#7FD8FF',0]])
 +lg(g+'mt',[[0,'#3E5A98'],[1,'#2A3E78']])+lg(g+'sn',[[0,'#F4FAFF'],[.6,'#D8E8FF'],[1,'#A8C2EE']])+lg(g+'s2',[[0,'#E4F0FF'],[1,'#B8CCF2']])
 +lg(g+'ic',[[0,'#E8FBFF'],[.5,'#9FDCF8'],[1,'#5AA8E0']],1,1)+lg(g+'cs',[[0,'#BFE4FF',.7],[1,'#8AB8EE',.5]],1,0)+glowG(g+'wi','#BFF4FF',.7)
 +lg(g+'pn',[[0,'#2A5A7A'],[1,'#1A3E5E']]);
 let o=stars(r,80,-380,200,'#F4F8FF');
 // 極光
 o+=`<g${A('rd4tw',0,12)}><path d="M-200 120Q0 40 200 100Q400 160 600 70Q800 0 1000 60V150Q800 90 600 160Q400 240 200 180Q0 130 -200 200Z" fill="url(#${g}a1)"/></g>`;
 o+=`<path d="M-200 60Q100 0 300 50Q500 100 700 30Q850 -10 1000 20V80Q850 50 700 100Q500 160 300 110Q100 70 -200 130Z" fill="url(#${g}a2)"/>`;
 // 遠山（雪頂）
 o+=`<path d="M-200 280L-80 190L20 262L120 170L230 262L320 214L400 262L480 204L580 262L680 176L780 262L880 196L1000 270V320H-200Z" fill="url(#${g}mt)"/>`;
 const cap=(x,y,l,rr)=>{const a=x-l*1.0,b=x+rr*1.1;return `<path d="M${x} ${y}L${f(x-l)} ${f(y+l*.8)}L${f(x-l*.6)} ${f(y+l*.7)}L${f(x-l*.3)} ${f(y+l*.88)}L${f(x)} ${f(y+l*.66)}L${f(x+rr*.4)} ${f(y+rr*.86)}L${f(x+rr*.8)} ${f(y+rr*.7)}L${f(x+rr)} ${f(y+rr*.6)}Z" fill="#EAF3FF"/><path d="M${x} ${y}L${f(x+rr)} ${f(y+rr*.6)}L${f(x+rr*.8)} ${f(y+rr*.7)}L${f(x+rr*.4)} ${f(y+rr*.86)}L${f(x)} ${f(y+l*.66)}Z" fill="#B8CCEE" opacity=".7"/>`};
 o+=cap(-80,190,30,34)+cap(120,170,34,38)+cap(320,214,18,22)+cap(480,204,20,24)+cap(680,176,32,36)+cap(880,196,26,30);
 // 冰城堡（右遠，半透明）
 const spire=(x,b,w,h)=>`<path d="M${x-w/2} ${b}V${b-h}L${x} ${b-h-w*1.8}L${x+w/2} ${b-h}V${b}Z" fill="url(#${g}cs)"/><path d="M${x} ${b-h-w*1.8}L${x+w/2} ${b-h}V${b}" fill="#fff" opacity=".2"/>`;
 o+=`<g opacity=".9">${spire(600,272,18,40)+spire(626,272,22,64)+spire(652,272,18,46)+spire(676,272,14,30)}<rect x="592" y="246" width="92" height="26" fill="url(#${g}cs)"/><circle cx="626" cy="232" r="10" fill="url(#${g}wi)"/><rect x="623" y="226" width="6" height="10" rx="3" fill="#E8FFFF"/><circle cx="600" cy="250" r="7" fill="url(#${g}wi)"/><circle cx="652" cy="250" r="7" fill="url(#${g}wi)"/></g>`;
 // 雪地
 o+=`<path d="M-200 290Q100 272 400 284Q700 272 1000 292V420H-200Z" fill="url(#${g}s2)"/>`;
 o+=`<ellipse cx="400" cy="330" rx="200" ry="22" fill="#CFE6FF" opacity=".5"/><path d="M260 330Q400 318 540 330" stroke="#fff" stroke-width="1.6" fill="none" opacity=".6"/>`;
 // 雪松
 const pine=(x,b,h)=>{const w=h*.34;let d='',sn='';for(let k=0;k<3;k++){const t=b-h*k*.28,ww=w*(1-k*.22),hh=h*.46;d+=`M${f(x-ww)} ${f(t)}L${f(x)} ${f(t-hh)}L${f(x+ww)} ${f(t)}Z`;sn+=`<path d="M${f(x-ww*.9)} ${f(t-1)}Q${f(x-ww*.4)} ${f(t-hh*.22)} ${f(x)} ${f(t-hh*.1)}Q${f(x+ww*.4)} ${f(t-hh*.25)} ${f(x+ww*.9)} ${f(t-1)}Q${f(x)} ${f(t-hh*.38)} ${f(x-ww*.9)} ${f(t-1)}Z" fill="#F4FAFF"/><path d="M${f(x-ww*.55)} ${f(t-hh*.45)}L${f(x)} ${f(t-hh)}L${f(x+ww*.2)} ${f(t-hh*.8)}Z" fill="#fff" opacity=".7"/>`}
  return `<rect x="${f(x-3)}" y="${b}" width="6" height="10" fill="#3A2E4E"/><path d="${d}" fill="url(#${g}pn)"/>${sn}`};
 o+=pine(30,330,120)+pine(90,320,90)+pine(-30,326,100)+pine(150,296,56)+pine(770,328,116)+pine(712,318,84)+pine(830,322,100)+pine(660,300,52);
 // 冰晶（漂浮）
 const crys=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26L12 -6L0 26L-12 -6Z" fill="url(#${g}ic)"/><path d="M0 -26L0 26M-12 -6H12M0 -26L-4 -6L0 26" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/><path d="M-12 -6L0 -26L4 -6Z" fill="#fff" opacity=".35"/></g>`;
 o+=`<g${A('rd4bob',0,6)}>${crys(196,150,1)}</g><g${A('rd4bob',2,7)}>${crys(250,210,.6)}</g><g${A('rd4bob',3,6.5)}>${crys(560,140,.8)}</g><g${A('rd4bob',5,7.5)}>${crys(740,120,.9)}</g>`;
 // 近景雪堆
 o+=`<path d="M-200 380Q-60 340 80 362Q180 340 260 372Q300 386 320 420H-200Z" fill="url(#${g}sn)"/><path d="M1000 376Q860 338 720 360Q620 342 540 372Q500 388 480 420H1000Z" fill="url(#${g}sn)"/>`;
 o+=`<path d="M-200 380Q-60 340 80 362Q180 340 260 372" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/><path d="M1000 376Q860 338 720 360Q620 342 540 372" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>`;
 // 雪面亮點
 for(let i=0;i<(LITE?6:12);i++){let x=-40+r()*880;if(x>300&&x<500)x+=x<400?-180:180;const y=300+r()*90;o+=`<g${i%3===0?A('rd4tw',r()*3):''}><path d="${spark(x,y,1.6+r()*1.8)}" fill="#fff"/></g>`}
 // 雪花
 for(let i=0;i<(LITE?10:22);i++){const x=-40+r()*880,y=-60+r()*340,rr=.8+r()*1.8;const c=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="#fff" opacity="${f(.5+r()*.4)}"/>`;o+=i%4===0&&!LITE?`<g${A('rd4fall',r()*12,10+r()*6)}>${c}</g>`:c}
 return wrap(W,H,defs,g+'s',o,'#040A24')}

/* ---------- 9 糖果王國 ---------- */
function candy(W,H){const g=uid('ca'),r=rng(99);
 const defs=sky(g+'s',[[0,'#2A1652'],[.35,'#4E2272'],[.6,'#86347E'],[.78,'#C45E96'],[.9,'#F09AB4']])
 +lg(g+'h1',[[0,'#C46AB4'],[1,'#A04E9E']])+lg(g+'h2',[[0,'#FF9FC8'],[1,'#E070A8']])+lg(g+'h3',[[0,'#FFC4DC'],[1,'#F29CC2']])
 +lg(g+'st',[[0,'#FFFFFF'],[1,'#E8DCEC']],1,0)+glowG(g+'lg','#FFF0F8',.4)+lg(g+'gd',[[0,'#FFF4FA',.6],[1,'#FFF4FA',0]],1,1)
 +rg(g+'cc',[[0,'#FFE4F2'],[1,'#F2A8D0']],.4,.35,.7)+rg(g+'cb',[[0,'#E4F4FF'],[1,'#A8D0F2']],.4,.35,.7);
 let o=stars(r,64,-380,150);
 // 棉花糖雲
 o+=`<g${A('rd4dr',6)}>`+puff(60,100,130,'url(#'+g+'cc)','#FFFFFF',.7)+`</g><g${A('rd4dr',24,54)}>`+puff(560,74,120,'url(#'+g+'cb)','#FFFFFF',.6)+`</g>`+puff(320,168,70,'#F8D8EC','#FFFFFF',.35);
 // 遠丘（糖霜邊）
 o+=`<path d="M-200 260Q-60 200 80 240Q200 196 330 238Q440 206 540 236Q660 196 800 236Q900 214 1000 244V420H-200Z" fill="url(#${g}h1)"/>`;
 // 遠處糖果屋（杯子蛋糕形）
 const cup=(x,b,s)=>`<g transform="translate(${x} ${b}) scale(${s})"><path d="M-20 0L-24 -26H24L20 0Z" fill="#E88AB8"/><path d="M-14 0L-16 -26M-5 0L-6 -26M5 0L6 -26M14 0L16 -26" stroke="#C86A9A" stroke-width="1.4"/><path d="M-28 -26Q-30 -44 -12 -46Q-4 -62 8 -50Q28 -52 28 -26Z" fill="#FFF0F6"/><circle cx="0" cy="-56" r="5" fill="#FF4A6A"/><rect x="-5" y="-14" width="10" height="14" rx="5" fill="#7A3A6A"/><circle cx="-10" cy="-36" r="1.6" fill="#7FDBF0"/><circle cx="12" cy="-40" r="1.6" fill="#FFD24D"/><circle cx="2" cy="-34" r="1.6" fill="#8FE08A"/></g>`;
 o+=cup(136,262,.75)+cup(668,258,.7);
 o+=`<path d="M-200 290Q0 250 200 280Q300 262 400 276Q520 258 620 282Q800 252 1000 286V420H-200Z" fill="url(#${g}h2)"/>`;
 // 糖霜邊（細波浪＋圓滴）
 o+=`<path d="M-200 300Q0 260 200 288Q300 270 400 284Q520 266 620 290Q800 260 1000 294L1000 302Q800 268 620 298Q520 274 400 292Q300 278 200 296Q0 268 -200 308Z" fill="#FFE2F0" opacity=".9"/>`;
 {const yAt=x=>{const P=[[-200,304],[0,280],[200,292],[400,288],[620,294],[1000,298]];for(let k=1;k<P.length;k++)if(x<=P[k][0]){const t=(x-P[k-1][0])/(P[k][0]-P[k-1][0]);return P[k-1][1]+(P[k][1]-P[k-1][1])*t}return 298};
  for(let x=-180;x<1000;){const w=9+r()*7,l=3+r()*9;const y=yAt(x)-1;o+=`<path d="M${f(x)} ${f(y)}V${f(y+l)}a${f(w/2)} ${f(w/2)} 0 0 0 ${f(w)} 0V${f(y)}Z" fill="#FFE2F0" opacity=".9"/>`;x+=w+40+r()*70}}
 // 棒棒糖（側邊）
 const lolli=(x,b,h,R,c1,c2)=>{let sw='';for(let k=0;k<4;k++){const rr=R*(1-k*.24);sw+=`<circle cx="${x}" cy="${b-h}" r="${f(rr)}" fill="${k%2?c2:c1}"/>`}
  return `<rect x="${x-3}" y="${b-h}" width="6" height="${h}" fill="url(#${g}st)"/>${[0,1,2,3].map(k=>`<path d="M${x-3} ${f(b-h+20+k*((h-20)/4))}l6 -5" stroke="#FF8AB8" stroke-width="2"/>`).join('')}<circle cx="${x}" cy="${b-h}" r="${R+10}" fill="url(#${g}lg)"/>${sw}<path d="M${x} ${b-h}m-${f(R*.12)} 0a${f(R*.12)} ${f(R*.12)} 0 1 1 ${f(R*.24)} 0a${f(R*.3)} ${f(R*.3)} 0 1 1 -${f(R*.5)} 0a${f(R*.5)} ${f(R*.5)} 0 1 1 ${f(R*.8)} 0" stroke="#fff" stroke-width="2" fill="none" opacity=".55"/><path d="M${f(x-R*.6)} ${f(b-h-R*.4)}Q${f(x-R*.3)} ${f(b-h-R*.8)} ${f(x+R*.1)} ${f(b-h-R*.75)}" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>`};
 o+=`<g${A('rd4sw',1,6)}>${lolli(70,330,110,30,'#FF6FA8','#FFC4DC')}</g>${lolli(200,320,80,22,'#FFD24D','#FFF0A8')}${lolli(600,322,84,22,'#7FE3F0','#D8FBFF')}<g${A('rd4sw',3,6.5)}>${lolli(730,332,104,28,'#B99CFF','#E8DCFF')}</g>`;
 // 拐杖糖
 const cane=(x,b,h,flip)=>{const s=flip?-1:1,d=`M${x} ${b}V${b-h}a${14*s} 14 0 0 ${flip?0:1} ${28*s} 0v8`;return `<path d="${d}" stroke="#B83A5A" stroke-width="11" fill="none" stroke-linecap="round" opacity=".35"/><path d="${d}" stroke="#FFFFFF" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#FF4A6A" stroke-width="9" fill="none" stroke-dasharray="5 6"/><path d="M${x-2} ${b-4}V${b-h}" stroke="#fff" stroke-width="2" opacity=".6"/>`};
 // 近景糖霜地
 o+=`<path d="M-200 340Q0 316 200 334Q320 322 400 330Q480 322 600 334Q800 316 1000 340V420H-200Z" fill="url(#${g}h3)"/>`;
 o+=cane(262,376,62)+cane(538,376,58,1);
 // 軟糖
 const gum=(x,b,s,c)=>`<g transform="translate(${x} ${b}) scale(${s})"><path d="M-14 0Q-16 -22 0 -22Q16 -22 14 0Z" fill="${c}"/><path d="M-8 -14Q-6 -19 -1 -19" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>${[[-6,-8],[4,-12],[7,-4],[-2,-4]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.1" fill="#fff" opacity=".8"/>`).join('')}</g>`;
 o+=gum(130,372,1.2,'#7FDB8A')+gum(170,384,.9,'#FF8A6A')+gum(100,392,.8,'#FFD24D')+gum(660,376,1.1,'#FF7FB0')+gum(700,388,.9,'#6FC8F0')+gum(630,394,.8,'#B99CFF');
 // 包裝糖
 const wrapC=(x,y,c,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-8 0L-16 -6V6Z M8 0L16 -6V6Z" fill="${c}" opacity=".85"/><ellipse rx="9" ry="7" fill="${c}"/><path d="M-4 -4Q0 -6 4 -4" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/></g>`;
 o+=wrapC(240,388,'#FF6FA8',-12)+wrapC(560,392,'#FFC94D',10)+wrapC(30,374,'#7FE3F0',6)+wrapC(780,370,'#8FE08A',-8);
 // 彩色糖粒
 const SC=['#FF4A6A','#FFD24D','#7FDBF0','#8FE08A','#B99CFF','#FFFFFF'];
 for(let i=0;i<(LITE?16:34);i++){let x=-60+r()*920;if(x>320&&x<480&&r()<.6)continue;const y=342+r()*56;o+=`<rect x="${f(x)}" y="${f(y)}" width="6" height="2.2" rx="1.1" fill="${SC[i%6]}" transform="rotate(${f(r()*180)} ${f(x+3)} ${f(y+1)})"/>`}
 for(let i=0;i<(LITE?6:12);i++){let x=r()*800;if(x>300&&x<500)x+=x<400?-200:200;const y=30+r()*230;o+=`<g${i%2?A('rd4tw',r()*3):''}><path d="${spark(x,y,2+r()*2.4)}" fill="#FFF0F8" opacity=".9"/></g>`}
 return wrap(W,H,defs,g+'s',o,'#1A0828')}

/* ---------- 10 星空神殿 ---------- */
function space(W,H){const g=uid('sp'),r=rng(101);
 const defs=sky(g+'s',[[0,'#04051C'],[.4,'#0C0B34'],[.75,'#1A1450'],[1,'#261C62']])
 +rg(g+'n1',[[0,'#B07AE8',.45],[.5,'#7A4AC8',.18],[1,'#7A4AC8',0]])+rg(g+'n2',[[0,'#FF8AC8',.35],[.6,'#C04A9A',.1],[1,'#C04A9A',0]])+rg(g+'n3',[[0,'#6AC8FF',.3],[1,'#3A6AE0',0]])
 +rg(g+'p1',[[0,'#FFE0A8'],[.55,'#FFB36B'],[1,'#D8743A']],.35,.3,.8)+rg(g+'p2',[[0,'#D8F0FF'],[.5,'#7FB8FF'],[1,'#3A62C8']],.35,.3,.8)
 +lg(g+'mr',[[0,'#F4F0FF'],[.5,'#C8BCF0'],[1,'#8A7CC8']],1,0)+lg(g+'rk',[[0,'#3A2E78'],[1,'#1A1446']])+glowG(g+'gl','#FFE9A8',.8)+lg(g+'cm',[[0,'#FFFFFF',0],[1,'#FFFFFF',.9]],1,0)
 +rg(g+'cr',[[0,'#F0E8FF'],[.5,'#B99CFF'],[1,'#7A5AD8']],.35,.3,.8);
 let o='';
 // 銀河帶＋星雲
 o+=`<ellipse cx="400" cy="140" rx="560" ry="70" fill="url(#${g}n1)" transform="rotate(-14 400 140)"/><ellipse cx="160" cy="110" rx="200" ry="90" fill="url(#${g}n2)"/><ellipse cx="660" cy="230" rx="220" ry="90" fill="url(#${g}n3)"/><ellipse cx="400" cy="-200" rx="400" ry="160" fill="url(#${g}n1)"/>`;
 o+=stars(r,150,-380,300,'#FFF6E8',5);
 // 星座連線（左上、右上）
 const cons=(pts)=>`<path d="M${pts.map(p=>p.join(' ')).join('L')}" stroke="#BFD0FF" stroke-width=".9" fill="none" opacity=".4"/>`+pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#E8F0FF"/>`).join('');
 o+=cons([[40,40],[74,62],[110,52],[136,80],[120,112]])+cons([[690,40],[724,30],[760,58],[748,92]]);
 // 流星
 o+=`<path d="M220 30L300 58" stroke="url(#${g}cm)" stroke-width="2" stroke-linecap="round"/><circle cx="300" cy="58" r="2.4" fill="#fff"/>`;
 // 行星
 o+=`<g transform="translate(664 78)"><path d="M-46 4A48 12 0 0 1 46 -4" stroke="#FFE0A8" stroke-width="4" fill="none" opacity=".55" transform="rotate(-12)"/><circle r="28" fill="url(#${g}p1)"/><path d="M-24 -6Q0 -2 26 -10M-27 6Q0 10 27 2" stroke="#E8945A" stroke-width="3" fill="none" opacity=".5"/><path d="M-46 4A48 12 0 0 0 46 -4" stroke="#FFE0A8" stroke-width="4" fill="none" opacity=".9" transform="rotate(-12)"/></g>`;
 o+=`<g transform="translate(210 176)"><circle r="20" fill="url(#${g}p2)"/><circle cx="-6" cy="4" r="4" fill="#5A8AE0" opacity=".5"/><circle cx="7" cy="-6" r="2.6" fill="#5A8AE0" opacity=".5"/><path d="M-12 -12A16 16 0 0 1 4 -17" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/></g>`;
 o+=`<circle cx="520" cy="40" r="7" fill="#E8E0FF" opacity=".8"/><circle cx="518" cy="38" r="2" fill="#fff"/>`;
 // 遠方神殿（中下，淡）
 o+=`<g opacity=".55"><path d="M330 300H470L460 292H340Z" fill="#8A7CC8"/><path d="M336 248L400 222L464 248Z" fill="#8A7CC8"/><rect x="340" y="248" width="120" height="6" fill="#9A8CD8"/>${[350,372,394,416,438].map(x=>`<rect x="${x}" y="256" width="10" height="36" fill="#7A6CB8"/>`).join('')}<circle cx="400" cy="238" r="5" fill="#FFE9A8"/></g><circle cx="400" cy="238" r="30" fill="url(#${g}gl)" opacity=".5"/>`;
 // 浮空岩台（下方）
 o+=`<path d="M-200 316Q100 296 400 306Q700 296 1000 316L960 340Q700 326 400 336Q100 326 -160 340Z" fill="url(#${g}rk)" opacity=".7"/>`;
 // 左右神殿柱（框景）
 const col=(x,b,h,w)=>`<rect x="${x-w/2}" y="${b-h}" width="${w}" height="${h}" fill="url(#${g}mr)"/>${[-.25,0,.25].map(k=>`<path d="M${f(x+k*w)} ${b-h+10}V${b-6}" stroke="#7A6CB8" stroke-width="1.2" opacity=".6"/>`).join('')}<rect x="${x-w/2-6}" y="${b-h-8}" width="${w+12}" height="10" rx="2" fill="#E8C873"/><rect x="${x-w/2-6}" y="${b-8}" width="${w+12}" height="10" rx="2" fill="#C9A960"/><circle cx="${x}" cy="${b-h-24}" r="20" fill="url(#${g}gl)"/><path d="${spark(x,b-h-24,10)}" fill="#FFE9A8"/>`;
 const plat=(x,y,w)=>`<path d="M${x-w/2} ${y}H${x+w/2}L${x+w*.3} ${y+28}L${x+w*.1} ${y+46}L${x-w*.15} ${y+34}L${x-w*.35} ${y+24}Z" fill="url(#${g}rk)"/><path d="M${x-w/2} ${y}H${x+w/2}" stroke="#9A8CE0" stroke-width="2" opacity=".7"/>`;
 o+=plat(70,360,220)+col(20,360,150,24)+col(110,360,120,22);
 o+=plat(730,356,220)+col(780,356,150,24)+col(690,356,116,22);
 // 浮空水晶
 const crys=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -18L8 -4L0 18L-8 -4Z" fill="url(#${g}cr)"/><path d="M-8 -4L0 -18L3 -4Z" fill="#fff" opacity=".4"/></g>`;
 o+=`<g${A('rd4bob',0,6)}>${crys(186,280,1)}</g><g${A('rd4bob',3,7)}>${crys(612,268,1.1)}</g><g${A('rd4bob',5,8)}>${crys(560,330,.6)}</g>`;
 // 底下柔光星塵
 for(let i=0;i<(LITE?8:16);i++){const x=-40+r()*880,y=330+r()*70;o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(.8+r()*1.4)}" fill="#D8C8FF" opacity="${f(.4+r()*.4)}"/>`}
 return wrap(W,H,defs,g+'s',o,'#000010')}

// 共用動畫樣式（只注入一次；減少動態、流暢模式都會關掉）
function css(){if(typeof document==='undefined'||document.getElementById('rd40css'))return;const st=document.createElement('style');st.id='rd40css';st.textContent=
`@media (prefers-reduced-motion:no-preference){.rd4tw{animation:rd4tw 3.2s ease-in-out infinite}.rd4dr{animation:rd4dr 46s ease-in-out infinite alternate}.rd4bob{animation:rd4bob 6s ease-in-out infinite}.rd4sw{animation:rd4sw 5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}.rd4up{animation:rd4up 9s linear infinite}.rd4fl{animation:rd4fl 7s ease-in-out infinite}.rd4fall{animation:rd4fall 12s linear infinite}}
@keyframes rd4tw{0%,100%{opacity:1}50%{opacity:.25}}@keyframes rd4dr{from{transform:translateX(-26px)}to{transform:translateX(26px)}}@keyframes rd4bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes rd4sw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}@keyframes rd4up{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-150px);opacity:0}}@keyframes rd4fl{0%,100%{transform:translate(0,0);opacity:1}50%{transform:translate(7px,-9px);opacity:.35}}@keyframes rd4fall{0%{transform:translate(0,-30px);opacity:0}10%{opacity:1}100%{transform:translate(24px,220px);opacity:0}}
.lite .rd4tw,.lite .rd4dr,.lite .rd4bob,.lite .rd4sw,.lite .rd4up,.lite .rd4fl,.lite .rd4fall{animation:none!important}`;(document.head||document.documentElement).appendChild(st)}
css();
const NEW={forest,lake,hall,museum,rainbow,sea,cloud,ice,candy,space};
// 每次呼叫前讀一次流暢模式
const wrapLite=fn=>function(W,H){LITE=lite();try{return fn(W,H)}finally{LITE=false}};
G.RD40BG={};Object.keys(NEW).forEach(k=>G.RD40BG[k]=wrapLite(NEW[k]));
// ---- 選用：題目畫面（.stage）也放章節背景 ----
// 目前遊戲的題目畫面不畫 CHBG（只有底部 decor 剪影）。若要讓背景也出現在題目後面，
// 在 SCREENS.stage 畫完後呼叫 RD40BG.stageBackdrop($('.stage'), CHAPTERS[S.ch].bg)。
// 會用 stage 的實際寬高畫（直式手機也不會被拉扁），疊一層柔和的暗紗讓題目卡與文字更清楚，並隱藏原本的 decor。
G.RD40BG.stageBackdrop=function(stage,key){if(!stage||!G.RD40BG[key])return;const old=stage.querySelector(':scope>.rd40sbg');if(old)old.remove();
 const b=stage.getBoundingClientRect(),W=Math.max(200,Math.round(b.width)),H=Math.max(200,Math.round(b.height));
 const d=document.createElement('div');d.className='rd40sbg';d.setAttribute('aria-hidden','true');
 d.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">${G.RD40BG[key](W,H)}</svg><i></i>`;
 stage.insertBefore(d,stage.firstChild);stage.classList.add('rd40on')};
if(typeof document!=='undefined'&&!document.getElementById('rd40css2')){const st=document.createElement('style');st.id='rd40css2';st.textContent=
'.rd40sbg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;border-radius:inherit}.rd40sbg svg{display:block;width:100%;height:100%}.rd40sbg i{position:absolute;inset:0;background:radial-gradient(ellipse 72% 62% at 50% 44%,rgba(12,10,44,.5),rgba(12,10,44,.22) 70%,rgba(12,10,44,.08))}.stage.rd40on>.decor{display:none}';(document.head||document.documentElement).appendChild(st)}
// ---- 安裝到遊戲（只有在遊戲裡才做） ----
if(typeof CHBG!=='undefined'){
 const PRE=['forest','lake','hall','museum','rainbow'];// 原本不在 CHBG 裡的鍵
 Object.keys(NEW).forEach(k=>CHBG[k]=G.RD40BG[k]);
 // decor2 舊包裝會把「CHBG 裡有的 id」當成第六～十章來畫題目區底飾；
 // 第一～五章的 id 先暫時拿掉再呼叫，讓它照原本的路走（森林、湖、大廳…底飾不變）
 if(typeof decor2==='function'){const _d40=decor2;decor2=function(id){if(PRE.includes(id)&&CHBG[id]){const fn=CHBG[id];delete CHBG[id];try{return _d40(id)}finally{CHBG[id]=fn}}return _d40(id)}}
}
