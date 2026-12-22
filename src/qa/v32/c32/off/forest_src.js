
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

