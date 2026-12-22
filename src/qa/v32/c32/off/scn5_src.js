'use strict';
const n=v=>(+v).toFixed(1);
let U=0;const uid=p=>'zc5'+p+(++U);
const rng=seed=>{let x=seed;return()=>{x=(x*9301+49297)%233280;return x/233280}};
let LITE=false;
const lite=()=>{try{return !!S.lite}catch(e){return false}};
const A=(c,dl,du)=>LITE?'':` class="${c}" style="animation-delay:-${n(Math.abs(dl))}s${du?`;animation-duration:${n(du)}s`:''}"`;
const T=(x,y,s,c,extra='')=>`<g transform="translate(${n(x)} ${n(y)}) scale(${(+s).toFixed(3)})"${extra}>${c}</g>`;
const stops=st=>st.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('');
const lg=(id,st,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`;
const rg=(id,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(st)}</radialGradient>`;
const star5=(cx,cy,R,r=R*.46)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,rr=i%2?r:R;d+=(i?'L':'M')+n(cx+rr*Math.cos(a))+' '+n(cy+rr*Math.sin(a))}return d+'Z'};
const spark=(cx,cy,r)=>`M${n(cx)} ${n(cy-r)}Q${n(cx+r*.16)} ${n(cy-r*.16)} ${n(cx+r)} ${n(cy)}Q${n(cx+r*.16)} ${n(cy+r*.16)} ${n(cx)} ${n(cy+r)}Q${n(cx-r*.16)} ${n(cy+r*.16)} ${n(cx-r)} ${n(cy)}Q${n(cx-r*.16)} ${n(cy-r*.16)} ${n(cx)} ${n(cy-r)}Z`;
const heart=(x,y,r)=>`M${n(x)} ${n(y+r*.9)} C${n(x-r*1.5)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.45)} C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.5)} ${n(y-r*.1)} ${n(x)} ${n(y+r*.9)}Z`;
// 版面：直放（H>W）以 330×640 為準，橫放以 800×450 為準
const sc=(W,H)=>{const P=H>W;return {P,s:P?Math.min(W/330,H/640):Math.min(W/800,H/450)}};
// 蓬鬆雲（底平）
const puff=(x,y,w,c,hl,op=1)=>{const h=w*.36;return `<g opacity="${op}"><path d="M${n(x)} ${n(y)}Q${n(x-w*.04)} ${n(y-h*.55)} ${n(x+w*.18)} ${n(y-h*.5)}Q${n(x+w*.24)} ${n(y-h*1.15)} ${n(x+w*.46)} ${n(y-h*.95)}Q${n(x+w*.6)} ${n(y-h*1.45)} ${n(x+w*.78)} ${n(y-h*.8)}Q${n(x+w*1.06)} ${n(y-h*.62)} ${n(x+w*.94)} ${n(y-h*.04)}Q${n(x+w*.5)} ${n(y+h*.22)} ${n(x+w*.04)} ${n(y-h*.02)}Q${n(x-w*.02)} ${n(y-h*.02)} ${n(x)} ${n(y)}Z" fill="${c}"/>${hl?`<path d="M${n(x+w*.22)} ${n(y-h*.62)}Q${n(x+w*.3)} ${n(y-h*1.02)} ${n(x+w*.46)} ${n(y-h*.92)}M${n(x+w*.56)} ${n(y-h*1.08)}Q${n(x+w*.64)} ${n(y-h*1.3)} ${n(x+w*.76)} ${n(y-h*.86)}" stroke="${hl}" stroke-width="${n(Math.max(1.4,w*.025))}" fill="none" stroke-linecap="round" opacity=".7"/>`:''}</g>`};
const starsField=(r,cnt,x0,x1,y0,y1,c='#FFF6D8',tw=5)=>{cnt=LITE?Math.ceil(cnt*.5):cnt;let o='',k=0;for(let i=0;i<cnt;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),z=r();
 if(z>.93&&k<tw){k++;o+=`<g${A('rd4tw',r()*3)}><path d="${spark(x,y,2.4+z*2.4)}" fill="${c}"/></g>`}else o+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(.6+z*1.2)}" fill="${c}" opacity="${n(.3+z*.6)}"/>`}return o};
const tuft=(x,y,k,c,op=.45)=>`<path d="M${n(x-5*k)} ${n(y)} Q${n(x-6*k)} ${n(y-6*k)} ${n(x-9*k)} ${n(y-9*k)} Q${n(x-3*k)} ${n(y-6*k)} ${n(x-1*k)} ${n(y-2*k)} Q${n(x)} ${n(y-9*k)} ${n(x+1.5*k)} ${n(y-13*k)} Q${n(x+3*k)} ${n(y-7*k)} ${n(x+2.5*k)} ${n(y-2*k)} Q${n(x+5*k)} ${n(y-6*k)} ${n(x+9*k)} ${n(y-8*k)} Q${n(x+7*k)} ${n(y-4*k)} ${n(x+6*k)} ${n(y)}Z" fill="${c}" opacity="${op}"/>`;
const shadow=(x,y,rx,ry,op=.18,c='#3A2A5A')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}" opacity="${op}"/>`;
// 木地板（透視線）
const woodFloor=(W,H,FY,id,line)=>{let o=`<rect x="-400" y="${n(FY)}" width="${W+800}" height="${n(H-FY+2)}" fill="url(#${id})"/>`;
 for(let k=1;k<7;k++){const y=FY+(H-FY)*(k/7)**1.25;o+=`<line x1="-400" y1="${n(y)}" x2="${W+400}" y2="${n(y)}" stroke="${line}" stroke-width="1.4" opacity=".6"/>`}
 for(let k=-12;k<=12;k++)o+=`<line x1="${n(W/2+k*W*.07)}" y1="${n(FY)}" x2="${n(W/2+k*W*.2)}" y2="${H}" stroke="${line}" stroke-width="1" opacity=".3"/>`;return o};

/* ───────── 13 世界旅行站（傍晚的海邊，飛機和熱氣球；兩邊是世界各地的地標剪影） ───────── */
function airplane(g){return `<path d="M-46 -9 L-60 -36 H-46 L-26 -9Z" fill="#FF8FA8"/><path d="M-50 -30 L-46 -36" stroke="#FFFFFF" stroke-width="2" opacity=".7"/>
 <path d="M-2 -6 L-16 -22 H-5 L14 -6Z" fill="#C6CDEB"/>
 <path d="M-56 0 Q-58 -10 -44 -11 H34 Q56 -11 64 0 Q56 9 34 9 H-44 Q-58 9 -56 0Z" fill="url(#${g}pl)"/>
 <path d="M-48 -7 H36" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>
 <path d="M-52 4 H54" stroke="#7FC8F2" stroke-width="2.6" stroke-linecap="round"/>
 ${[-32,-24,-16,-8,0,8,16,24].map(x=>`<circle cx="${x}" cy="-2.5" r="2.4" fill="#6E9BE6"/>`).join('')}
 <path d="M46 -6 Q55 -6 59 -1 H48Z" fill="#4E78D0"/>
 <path d="M-6 2 L-30 28 H-15 L18 2Z" fill="#E6EAF8"/><path d="M-6 2 L-28 26" stroke="#FFFFFF" stroke-width="1.6" opacity=".8"/>
 <path d="M-50 -3 L-66 -2 L-50 5Z" fill="#E6EAF8"/>`}
function balloon(g,cols){return `<path d="M0 -62 C34 -62 44 -36 38 -16 C33 0 14 10 8 22 H-8 C-14 10 -33 0 -38 -16 C-44 -36 -34 -62 0 -62Z" fill="${cols[0]}"/>
 <path d="M0 -62 C14 -62 18 -36 16 -16 C14 0 8 10 4 22 H-4 C-8 10 -14 0 -16 -16 C-18 -36 -14 -62 0 -62Z" fill="${cols[1]}"/>
 <path d="M0 -62 C5 -62 6 -36 5 -16 C4 0 2 10 1 22 H-1 C-2 10 -4 0 -5 -16 C-6 -36 -5 -62 0 -62Z" fill="${cols[2]}"/>
 <path d="M-24 -48 Q-30 -36 -28 -22" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>
 <path d="M-7 22 L-8 34 M7 22 L8 34" stroke="#8A5A3A" stroke-width="1.4"/><rect x="-9" y="33" width="18" height="12" rx="2" fill="#B87A4A"/><path d="M-9 37 H9" stroke="#8A5A2A" stroke-width="1.2" opacity=".6"/>`}
function world13(W,H){const {P,s}=sc(W,H),g=uid('w'),r=rng(1301);
 const GY=H*(P?.66:.64),FG=H*(P?.8:.83);
 let d=`<defs>${lg(g+'sk',[[0,'#4F5BC0'],[.36,'#9C86D6'],[.66,'#F2A8BC'],[1,'#FFD9A2']])}${rg(g+'sun',[[0,'#FFFBE8'],[.6,'#FFE6A8'],[1,'#FFC77A']])}
 ${rg(g+'gl',[[0,'#FFE8B0',.75],[.45,'#FFD08A',.25],[1,'#FFD08A',0]])}${lg(g+'sea',[[0,'#A9B4EC'],[.4,'#7C93DC'],[1,'#5A72C4']])}
 ${lg(g+'pl',[[0,'#FFFFFF'],[1,'#DCE2F4']])}${lg(g+'mt',[[0,'#8F88D2'],[1,'#6A62B2']])}${lg(g+'py',[[0,'#F6CB92'],[1,'#E2A672']])}
 ${lg(g+'tw',[[0,'#8A7ACB'],[1,'#5E52A6']])}${lg(g+'gr',[[0,'#8CC79A'],[.5,'#6AAE82'],[1,'#4E9270']])}${lg(g+'sui',[[0,'#FF9DB8'],[1,'#F2789C']])}
 ${lg(g+'nyc',[[0,'#7E74C4'],[1,'#5A50A0']])}${rg(g+'gb',[[0,'#9FDCFF'],[.7,'#5AAEE8'],[1,'#3E8ED0']],.38,.35,.7)}</defs>`;
 d+=`<rect x="-400" y="-10" width="${W+800}" height="${n(GY+12)}" fill="url(#${g}sk)"/>`;
 d+=starsField(r,22,-200,W+200,0,GY*.32,'#FFF6E0',3);
 // 太陽（地平線上，柔光）
 const sx=W*(P?.5:.5),sy=GY-(P?8:10)*s;
 d+=`<circle cx="${n(sx)}" cy="${n(sy)}" r="${n(170*s)}" fill="url(#${g}gl)"/><circle cx="${n(sx)}" cy="${n(sy)}" r="${n(34*s)}" fill="url(#${g}sun)"/>`;
 // 雲
 [[-.08,.2,150],[.36,.1,110],[.6,.3,130],[.9,.14,150],[.22,.4,90]].forEach(([fx,fy,w],i)=>{if(P&&i===4)return;d+=`<g${A('rd4dr',i*9,40+i*6)}>${puff(W*fx,H*(P?fy*.8:fy)+30*s,w*s*(P?.7:1),i%2?'#FFE3EC':'#FFF4F0',i%2?'#FFFFFF':'#FFE0C8',.88)}</g>`});
 // 遠方的海
 d+=`<rect x="-400" y="${n(GY)}" width="${W+800}" height="${n(FG-GY+20*s)}" fill="url(#${g}sea)"/>`;
 for(let k=0;k<(LITE?5:9);k++){const y=GY+(4+k*k*1.6)*s,w=(18+k*9)*s;d+=`<g${A('rd4tw',k*.4,2.6+k*.3)}><path d="M${n(sx-w)} ${n(y)} H${n(sx+w)}" stroke="#FFF2D0" stroke-width="${n((2.2+k*.3)*s)}" stroke-linecap="round" opacity="${n(.95-k*.07)}"/></g>`}
 for(let k=0;k<(LITE?8:16);k++){const x=-100+r()*(W+200),y=GY+(8+r()*(FG-GY-20*s)/s)*s;d+=`<path d="M${n(x)} ${n(y)} q${n(5*s)} ${n(-3*s)} ${n(10*s)} 0" stroke="#D6DEFF" stroke-width="${n(1.4*s)}" fill="none" opacity=".5"/>`}
 // 小帆船
 d+=`<g${A('rd4bob',2,7)}>${T(W*(P?.6:.63),GY+16*s,s*(P?.55:.7),`<path d="M-22 0 H22 L16 9 H-16Z" fill="#FFFFFF"/><path d="M-22 0 H22" stroke="#FF8FA8" stroke-width="2"/><path d="M0 -2 V-40" stroke="#8A6A5A" stroke-width="2"/><path d="M2 -38 L20 -6 H2Z" fill="#FFF6E8"/><path d="M-2 -32 L-16 -6 H-2Z" fill="#FFE0A8"/>`)}</g>`;
 // 左邊：雪山、金字塔、風車
 const L0=-400,L1=W*(P?.36:.33),k=P?.72:1;
 d+=`<path d="M${L0} ${n(GY+6*s)} H${n(L1)} Q${n(L1+20*s)} ${n(GY+2*s)} ${n(L1+34*s)} ${n(GY+12*s)} H${L0}Z" fill="#7E70B8"/>`;
 const mx=W*(P?.04:.07),mw=230*s*k,mh=120*s*k;
 d+=`<path d="M${n(mx-mw/2)} ${n(GY+6*s)} L${n(mx-mw*.08)} ${n(GY-mh)} H${n(mx+mw*.08)} L${n(mx+mw/2)} ${n(GY+6*s)}Z" fill="url(#${g}mt)"/>`;
 d+=`<path d="M${n(mx-mw*.08)} ${n(GY-mh)} H${n(mx+mw*.08)} L${n(mx+mw*.2)} ${n(GY-mh*.62)} L${n(mx+mw*.12)} ${n(GY-mh*.68)} L${n(mx+mw*.05)} ${n(GY-mh*.58)} L${n(mx-mw*.03)} ${n(GY-mh*.7)} L${n(mx-mw*.11)} ${n(GY-mh*.6)} L${n(mx-mw*.2)} ${n(GY-mh*.64)}Z" fill="#F7F2FF"/>`;
 d+=`<path d="M${n(mx-mw*.06)} ${n(GY-mh*.96)} L${n(mx-mw*.16)} ${n(GY-mh*.68)}" stroke="#FFFFFF" stroke-width="${n(2.4*s)}" opacity=".8" stroke-linecap="round"/>`;
 const px=W*(P?.2:.21);[[px+30*s*k,64,40],[px-8*s*k,96,60]].forEach(([x,w,h])=>{w*=s*k;h*=s*k;const b=GY+6*s;
  d+=`<path d="M${n(x-w/2)} ${n(b)} L${n(x)} ${n(b-h)} L${n(x+w/2)} ${n(b)}Z" fill="url(#${g}py)"/><path d="M${n(x)} ${n(b-h)} L${n(x+w/2)} ${n(b)} H${n(x+w*.08)}Z" fill="#C98A62" opacity=".55"/>`;
  for(let j=1;j<4;j++){const yy=b-h*j/4,hw=w/2*(1-j/4);d+=`<path d="M${n(x-hw)} ${n(yy)} H${n(x+hw)}" stroke="#C98A62" stroke-width="${n(1*s)}" opacity=".45"/>`}});
 // 風車（葉片會轉）
 const wx=W*(P?.31:.3),wb=GY+4*s,wk=s*k*(P?.85:1);
 d+=T(wx,wb,wk,`<path d="M-14 0 L-9 -58 H9 L14 0Z" fill="#B87A72"/><path d="M-12 -58 H12 L0 -72Z" fill="#8E5A5A"/><path d="M-4 0 V-12 Q0 -17 4 -12 V0Z" fill="#6A3E3E"/><rect x="-4" y="-38" width="8" height="8" rx="2" fill="#FFE29A"/><path d="M-9 -56 L-12 -4" stroke="#FFFFFF" stroke-width="1.6" opacity=".35"/>`);
 d+=`<g transform="translate(${n(wx)} ${n(wb-62*wk)}) scale(${wk.toFixed(3)})"><g${A('zc5spin',0,14)}>${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><rect x="-3" y="-50" width="6" height="48" rx="2" fill="#F6EBDD"/><path d="M3 -48 H14 V-8 H3Z" fill="#FFF8EE" stroke="#D8C2A8" stroke-width="1"/><path d="M3 -36 H14 M3 -22 H14" stroke="#D8C2A8" stroke-width="1"/></g>`).join('')}<circle r="5" fill="#8E5A5A"/></g></g>`;
 // 鬱金香（風車腳下）
 if(!P)for(let i=0;i<9;i++){const x=wx-50*s+i*12*s,y=GY+10*s;d+=`<path d="M${n(x)} ${n(y)} V${n(y-9*s)}" stroke="#4E9A60" stroke-width="${n(1.4*s)}"/><path d="M${n(x-3.4*s)} ${n(y-9*s)} Q${n(x-3.4*s)} ${n(y-15*s)} ${n(x)} ${n(y-15*s)} Q${n(x+3.4*s)} ${n(y-15*s)} ${n(x+3.4*s)} ${n(y-9*s)}Z" fill="${['#FF7A9A','#FFD24D','#FF9F5A'][i%3]}"/>`}
 // 右邊：鐵塔、古代圓形大樓、高樓
 const R0=W*(P?.64:.67);
 d+=`<path d="M${n(R0-34*s)} ${n(GY+12*s)} Q${n(R0-20*s)} ${n(GY+2*s)} ${n(R0)} ${n(GY+6*s)} H${W+400} V${n(GY+12*s)}Z" fill="#7E70B8"/>`;
 // 高樓群（最遠、最右）
 const nx=W*(P?.9:.93);[[-30,22,88],[-6,26,126],[22,20,100],[44,24,150],[70,22,90],[94,28,118]].forEach(([dx,w,h],i)=>{const x=nx+dx*s*k,ww=w*s*k,hh=h*s*k,b=GY+6*s;
  d+=`<rect x="${n(x)}" y="${n(b-hh)}" width="${n(ww)}" height="${n(hh)}" fill="url(#${g}nyc)"/>`;if(i===3)d+=`<path d="M${n(x+ww/2)} ${n(b-hh)} V${n(b-hh-18*s*k)}" stroke="#5A50A0" stroke-width="${n(2*s)}"/><circle cx="${n(x+ww/2)}" cy="${n(b-hh-18*s*k)}" r="${n(2*s)}" fill="#FF8F8F"${A('rd4tw',1,2)}/>`;
  for(let yy=b-hh+8*s*k;yy<b-8*s*k;yy+=12*s*k)for(let xx=x+4*s*k;xx<x+ww-5*s*k;xx+=8*s*k)if(r()<.45)d+=`<rect x="${n(xx)}" y="${n(yy)}" width="${n(3.4*s*k)}" height="${n(4.6*s*k)}" fill="#FFE29A" opacity=".85"/>`});
 // 古代圓形大樓
 const cx=W*(P?.7:.73),cw=120*s*k,ch=46*s*k,cb=GY+6*s;
 d+=`<path d="M${n(cx-cw/2)} ${n(cb)} V${n(cb-ch*.8)} Q${n(cx-cw*.2)} ${n(cb-ch*1.04)} ${n(cx+cw*.1)} ${n(cb-ch)} L${n(cx+cw*.18)} ${n(cb-ch)} L${n(cx+cw*.18)} ${n(cb-ch*.84)} L${n(cx+cw*.34)} ${n(cb-ch*.8)} L${n(cx+cw*.34)} ${n(cb-ch*.6)} L${n(cx+cw/2)} ${n(cb-ch*.52)} V${n(cb)}Z" fill="#E7B98E"/>`;
 for(let row=0;row<3;row++){const yy=cb-ch*(.2+row*.28),nn=row===0?9:row===1?8:5;for(let i=0;i<nn;i++){const x=cx-cw*.44+i*cw*.105;if(row===2&&x>cx+cw*.12)continue;if(row===1&&x>cx+cw*.3)continue;
  d+=`<path d="M${n(x)} ${n(yy+8*s*k)} V${n(yy)} Q${n(x+cw*.035)} ${n(yy-6*s*k)} ${n(x+cw*.07)} ${n(yy)} V${n(yy+8*s*k)}Z" fill="#B57E5E" opacity=".8"/>`}}
 d+=`<path d="M${n(cx-cw/2)} ${n(cb-ch*.8)} Q${n(cx-cw*.2)} ${n(cb-ch*1.04)} ${n(cx+cw*.1)} ${n(cb-ch)}" stroke="#FFE6C2" stroke-width="${n(2*s)}" fill="none" opacity=".8"/>`;
 // 鐵塔（尖端小燈會閃）
 const tx=W*(P?.84:.86),th=200*s*k,tb=GY+6*s;
 d+=T(tx,tb,th/200,`<path d="M-44 0 Q-16 -62 -7 -150 L-2 -192 H2 L7 -150 Q16 -62 44 0 H30 Q12 -36 0 -38 Q-12 -36 -30 0Z" fill="url(#${g}tw)"/>
  <path d="M-34 -58 H34 L30 -50 H-30Z M-16 -118 H16 L14 -112 H-14Z" fill="#4C4294"/>
  <path d="M-30 -50 L-14 -118 M30 -50 L14 -118 M-24 -20 L24 -50 M24 -20 L-24 -50 M-12 -80 L12 -112 M12 -80 L-12 -112" stroke="#B8AEEA" stroke-width="1.2" opacity=".55"/>
  <path d="M-5 -150 L-2 -190" stroke="#C8BEF2" stroke-width="1.4" opacity=".7"/>`);
 d+=`<circle cx="${n(tx)}" cy="${n(tb-th-2*s)}" r="${n(3*s)}" fill="#FFF1A8"${A('rd4tw',.5,1.8)}/>`;
 // 飛機（左上往右飛，有尾跡雲）
 const ax=W*(P?.34:.24),ay=H*(P?.11:.17),ak=s*(P?.62:.9);
 d+=`<path d="M${n(ax-90*ak-260*s)} ${n(ay+40*ak)} Q${n(ax-180*ak)} ${n(ay+18*ak)} ${n(ax-64*ak)} ${n(ay+1*ak)}" stroke="#FFFFFF" stroke-width="${n(5*ak)}" fill="none" stroke-linecap="round" stroke-dasharray="${n(16*ak)} ${n(10*ak)}" opacity=".55"/>`;
 d+=`<g${A('rd4bob',0,6)}><g transform="translate(${n(ax)} ${n(ay)}) scale(${ak.toFixed(3)}) rotate(-7)">${airplane(g)}</g></g>`;
 // 熱氣球兩顆
 d+=`<g${A('rd4bob',1.5,7)}>${T(W*(P?.82:.8),H*(P?.17:.2),s*(P?.62:.85),balloon(g,['#FF8FA8','#FFD24D','#FF8FA8']))}</g>`;
 if(!P)d+=`<g${A('rd4bob',3,8)}>${T(W*.62,H*.1,s*.45,balloon(g,['#7FC8F2','#FFFFFF','#7FC8F2']))}</g>`;
 // 前景草地
 d+=`<path d="M-400 ${n(FG)} Q${n(W*.2)} ${n(FG-14*s)} ${n(W*.5)} ${n(FG-4*s)} Q${n(W*.8)} ${n(FG+6*s)} ${W+400} ${n(FG-10*s)} V${H+2} H-400Z" fill="url(#${g}gr)"/>`;
 d+=`<path d="M-400 ${n(FG)} Q${n(W*.2)} ${n(FG-14*s)} ${n(W*.5)} ${n(FG-4*s)} Q${n(W*.8)} ${n(FG+6*s)} ${W+400} ${n(FG-10*s)}" stroke="#B8E6A8" stroke-width="${n(3*s)}" fill="none" opacity=".7"/>`;
 for(let i=0;i<(LITE?10:22);i++){const x=-60+r()*(W+120),y=FG+(6+r()*(H-FG)/s*.8)*s;d+=tuft(x,y,s*(.8+r()*.5),'#3E8A5E',.4)}
 // 左下：行李箱（貼紙只有圖形）＋地球儀
 const bx=W*(P?.1:.3),by=P?H*.835:H-12*s,bk=s*(P?.6:.9);
 d+=shadow(bx+10*bk,by+2*bk,58*bk,7*bk)+T(bx,by,bk,`<path d="M-10 -66 V-78 Q-10 -84 -4 -84 H14 Q20 -84 20 -78 V-66" stroke="#8A5A6A" stroke-width="4" fill="none"/>
  <rect x="-34" y="-66" width="78" height="62" rx="9" fill="url(#${g}sui)"/><path d="M-20 -66 V-4 M30 -66 V-4" stroke="#D85A80" stroke-width="3" opacity=".55"/>
  <circle cx="-4" cy="-44" r="9" fill="#FFE27A"/><path d="${star5(-4,-44,6)}" fill="#FF9F5A"/><rect x="10" y="-30" width="18" height="12" rx="3" fill="#7FC8F2"/><path d="M13 -22 L19 -28 L25 -22" stroke="#FFFFFF" stroke-width="1.6" fill="none"/>
  <path d="${heart(-10,-20,6)}" fill="#FFFFFF" opacity=".9"/><path d="M-28 -60 Q-6 -64 36 -60" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>
  <circle cx="-24" cy="-1" r="4" fill="#5A4A6A"/><circle cx="34" cy="-1" r="4" fill="#5A4A6A"/>`);
 const gx=bx+(P?70:84)*bk,gy=by;
 d+=T(gx,gy,bk,`<path d="M-14 0 H14 L10 -6 H-10Z" fill="#B8865A"/><path d="M0 -6 V-14" stroke="#B8865A" stroke-width="3"/><path d="M-26 -40 A27 27 0 0 0 22 -22" stroke="#D8A060" stroke-width="3" fill="none"/>
  <circle cx="0" cy="-40" r="23" fill="url(#${g}gb)"/><path d="M-12 -54 Q-4 -58 2 -50 Q-2 -44 -10 -46 Q-16 -48 -12 -54Z M4 -36 Q14 -40 16 -30 Q10 -22 4 -26Z M-18 -36 Q-12 -32 -14 -26 Q-20 -28 -18 -36Z" fill="#8FD08A"/>
  <path d="M-12 -56 Q-18 -48 -16 -40" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>`);
 // 右下：方向指標（只有顏色箭頭，沒有字）
 if(!P){const ix=W*.66,iy=H-10*s;d+=shadow(ix,iy+2*s,22*s,4*s)+T(ix,iy,s,`<path d="M0 0 V-92" stroke="#8A5A3A" stroke-width="5" stroke-linecap="round"/>
  <path d="M-2 -88 H34 L44 -80 L34 -72 H-2Z" fill="#FF9AB4"/><path d="M2 -66 H-32 L-42 -58 L-32 -50 H2Z" fill="#7FC8F2"/><path d="M-2 -44 H28 L38 -36 L28 -28 H-2Z" fill="#FFD24D"/>
  <path d="M2 -84 H30 M-2 -62 H-28 M2 -40 H24" stroke="#FFFFFF" stroke-width="2" opacity=".6" stroke-linecap="round"/>`)}
 // 小紙飛機
 d+=`<g${A('rd4fl',1,9)}>${T(W*(P?.62:.4),H*(P?.36:.42),s*.7,`<path d="M-14 0 L16 -10 L4 6Z" fill="#FFFFFF"/><path d="M-14 0 L4 6 L2 12Z" fill="#E2E6F6"/>`)}</g>`;
 return d}

/* ───────── 14 心情花園（雨後的彩虹，花朵有表情，長椅上有小熊） ───────── */
function flower(x,y,R,pet,cen,face,s,stem=1){let o='';if(stem)o+=`<path d="M${n(x)} ${n(y+R)} Q${n(x+R*.3)} ${n(y+R*2.6)} ${n(x)} ${n(y+R*4)}" stroke="#4E9A60" stroke-width="${n(Math.max(1.4,R*.22))}" fill="none"/><path d="M${n(x)} ${n(y+R*2.8)} Q${n(x-R*1.3)} ${n(y+R*2.2)} ${n(x-R*1.6)} ${n(y+R*2.9)} Q${n(x-R*.8)} ${n(y+R*3.4)} ${n(x)} ${n(y+R*2.8)}Z" fill="#6CC08A"/>`;
 for(let i=0;i<6;i++){const a=i*60*Math.PI/180;o+=`<ellipse cx="${n(x+Math.cos(a)*R*.62)}" cy="${n(y+Math.sin(a)*R*.62)}" rx="${n(R*.5)}" ry="${n(R*.36)}" transform="rotate(${i*60} ${n(x+Math.cos(a)*R*.62)} ${n(y+Math.sin(a)*R*.62)})" fill="${pet}"/>`}
 o+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(R*.46)}" fill="${cen}"/><circle cx="${n(x-R*.14)}" cy="${n(y-R*.16)}" r="${n(R*.12)}" fill="#FFFFFF" opacity=".55"/>`;
 if(face){const e=R*.13,ey=y-R*.04,ex=R*.17;
  if(face==='happy')o+=`<path d="M${n(x-ex-e)} ${n(ey)} Q${n(x-ex)} ${n(ey-e*1.6)} ${n(x-ex+e)} ${n(ey)} M${n(x+ex-e)} ${n(ey)} Q${n(x+ex)} ${n(ey-e*1.6)} ${n(x+ex+e)} ${n(ey)}" stroke="#6A3A2A" stroke-width="${n(R*.07)}" fill="none" stroke-linecap="round"/><path d="M${n(x-R*.16)} ${n(y+R*.12)} Q${n(x)} ${n(y+R*.32)} ${n(x+R*.16)} ${n(y+R*.12)}Z" fill="#E8607A"/>`;
  else if(face==='calm')o+=`<path d="M${n(x-ex-e)} ${n(ey)} Q${n(x-ex)} ${n(ey+e*1.2)} ${n(x-ex+e)} ${n(ey)} M${n(x+ex-e)} ${n(ey)} Q${n(x+ex)} ${n(ey+e*1.2)} ${n(x+ex+e)} ${n(ey)}" stroke="#3A3A6A" stroke-width="${n(R*.07)}" fill="none" stroke-linecap="round"/><path d="M${n(x-R*.1)} ${n(y+R*.18)} Q${n(x)} ${n(y+R*.25)} ${n(x+R*.1)} ${n(y+R*.18)}" stroke="#3A3A6A" stroke-width="${n(R*.06)}" fill="none" stroke-linecap="round"/>`;
  else o+=`<circle cx="${n(x-ex)}" cy="${n(ey)}" r="${n(e*.75)}" fill="#5A2A3A"/><circle cx="${n(x+ex)}" cy="${n(ey)}" r="${n(e*.75)}" fill="#5A2A3A"/><path d="M${n(x-R*.08)} ${n(y+R*.16)} Q${n(x)} ${n(y+R*.24)} ${n(x+R*.08)} ${n(y+R*.16)}" stroke="#5A2A3A" stroke-width="${n(R*.06)}" fill="none" stroke-linecap="round"/>`;
  o+=`<ellipse cx="${n(x-R*.3)}" cy="${n(y+R*.1)}" rx="${n(R*.09)}" ry="${n(R*.06)}" fill="#FF7A9A" opacity=".55"/><ellipse cx="${n(x+R*.3)}" cy="${n(y+R*.1)}" rx="${n(R*.09)}" ry="${n(R*.06)}" fill="#FF7A9A" opacity=".55"/>`}
 return o}
const butterfly=(c,c2)=>`<path d="M0 0 Q-12 -14 -14 -4 Q-14 4 0 0Z M0 0 Q12 -14 14 -4 Q14 4 0 0Z" fill="${c}"/><path d="M0 0 Q-9 8 -6 11 Q-1 10 0 0Z M0 0 Q9 8 6 11 Q1 10 0 0Z" fill="${c2}"/><path d="M0 -5 V6" stroke="#5A3A5A" stroke-width="1.6" stroke-linecap="round"/>`;
function mood14(W,H){const {P,s}=sc(W,H),g=uid('m'),r=rng(1401);
 const GY=H*(P?.62:.56);
 let d=`<defs>${lg(g+'sk',[[0,'#86C8FA'],[.55,'#C4E4FF'],[1,'#FFE8F0']])}${rg(g+'sun',[[0,'#FFFDF0'],[.55,'#FFF0B8'],[1,'#FFE08A']])}${rg(g+'sg',[[0,'#FFF4C8',.7],[1,'#FFF4C8',0]])}
 ${lg(g+'h1',[[0,'#B4E2B4'],[1,'#94CFA0']])}${lg(g+'h2',[[0,'#9AD69A'],[1,'#7CC488']])}${lg(g+'gr',[[0,'#A6DE92'],[.5,'#8ACF7E'],[1,'#68B86E']])}
 ${lg(g+'pa',[[0,'#FFF0D8'],[1,'#F0D2AE']])}${lg(g+'hd',[[0,'#7CCB7C'],[1,'#4E9E5E']])}${lg(g+'rc',[[0,'#C8D2E6'],[1,'#A8B4CE']])}${lg(g+'pd',[[0,'#CBE6FF'],[1,'#A2CCF2']])}</defs>`;
 d+=`<rect x="-400" y="-10" width="${W+800}" height="${n(GY+14)}" fill="url(#${g}sk)"/>`;
 // 彩虹（淡淡的，在題目卡後面）
 const rx=W*.5,rR=(P?175:300)*s;['#FF9AA8','#FFC58A','#FFE88A','#A8E6A0','#9CCCF6','#C2A8F2'].forEach((c,i)=>{const R=rR-i*9*s;d+=`<path d="M${n(rx-R)} ${n(GY+4*s)} A${n(R)} ${n(R)} 0 0 1 ${n(rx+R)} ${n(GY+4*s)}" stroke="${c}" stroke-width="${n(9.4*s)}" fill="none" opacity=".42"/>`});
 // 太陽
 const sx=W*(P?.84:.12),sy=H*(P?.08:.14);
 d+=`<circle cx="${n(sx)}" cy="${n(sy)}" r="${n(90*s)}" fill="url(#${g}sg)"/><g${A('rd4tw',0,6)}>${[...Array(10)].map((_,i)=>{const a=i*36*Math.PI/180;return `<path d="M${n(sx+Math.cos(a)*40*s)} ${n(sy+Math.sin(a)*40*s)} L${n(sx+Math.cos(a)*52*s)} ${n(sy+Math.sin(a)*52*s)}" stroke="#FFE08A" stroke-width="${n(4*s)}" stroke-linecap="round"/>`}).join('')}</g><circle cx="${n(sx)}" cy="${n(sy)}" r="${n(30*s)}" fill="url(#${g}sun)"/>`;
 // 雲（右邊一朵小雨雲，下著小雨）
 [[.3,.14,120,'#FFFFFF'],[.62,.08,100,'#FFFFFF'],[-.1,.3,120,'#FFFFFF']].forEach(([fx,fy,w,c],i)=>{d+=`<g${A('rd4dr',i*11,44+i*5)}>${puff(W*fx,H*fy+30*s,w*s,c,'#E6F2FF',.92)}</g>`});
 const cx=W*(P?.12:.84),cy=H*(P?.2:.2);
 d+=`<g${A('rd4dr',6,50)}>${puff(cx-50*s,cy,110*s,'#C8D4EC','#E8EEFA',.95)}</g>`;
 for(let i=0;i<(LITE?3:6);i++){const x=cx-38*s+i*15*s;d+=`<g${A('rd4fall',i*.7+r(),3.2+r())}><path d="M${n(x)} ${n(cy+6*s)} q${n(-2*s)} ${n(6*s)} 0 ${n(9*s)} q${n(2*s)} ${n(-3*s)} 0 ${n(-9*s)}Z" fill="#8EC0F0"/></g>`}
 // 遠山
 d+=`<path d="M-400 ${n(GY-20*s)} Q${n(W*.1)} ${n(GY-70*s)} ${n(W*.3)} ${n(GY-34*s)} Q${n(W*.5)} ${n(GY-6*s)} ${n(W*.7)} ${n(GY-40*s)} Q${n(W*.9)} ${n(GY-74*s)} ${W+400} ${n(GY-24*s)} V${n(GY+8*s)} H-400Z" fill="url(#${g}h1)"/>`;
 d+=`<path d="M-400 ${n(GY-4*s)} Q${n(W*.25)} ${n(GY-36*s)} ${n(W*.5)} ${n(GY-8*s)} Q${n(W*.75)} ${n(GY-34*s)} ${W+400} ${n(GY-6*s)} V${n(GY+10*s)} H-400Z" fill="url(#${g}h2)"/>`;
 // 遠處的白色拱門（上面有粉紅玫瑰）
 const ax=W*.5,ay=GY+2*s,ak=s*(P?.6:.8);
 d+=T(ax,ay,ak,`<path d="M-34 0 V-44 Q-34 -76 0 -78 Q34 -76 34 -44 V0" stroke="#FFFFFF" stroke-width="6" fill="none"/><path d="M-26 0 V-42 Q-26 -66 0 -68 Q26 -66 26 -42 V0" stroke="#F2F2FA" stroke-width="3" fill="none"/>
  ${[[-34,-30],[-30,-56],[-14,-74],[8,-76],[26,-62],[34,-36],[-34,-10],[34,-14]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="#7CC488"/><circle cx="${x+3}" cy="${y-2}" r="4.6" fill="${i%2?'#FF9AB8':'#FFC2D4'}"/>`).join('')}`);
 // 草地
 d+=`<rect x="-400" y="${n(GY+4*s)}" width="${W+800}" height="${n(H-GY)}" fill="url(#${g}gr)"/>`;
 // 石板小路（從下面中間彎到拱門）
 const pb=H+4,pw=(P?120:200)*s;
 d+=`<path d="M${n(W*.5-pw)} ${pb} Q${n(W*.5-pw*.2)} ${n(GY+(H-GY)*.55)} ${n(W*.5-10*s)} ${n(GY+6*s)} H${n(W*.5+10*s)} Q${n(W*.5+pw*.35)} ${n(GY+(H-GY)*.55)} ${n(W*.5+pw*.75)} ${pb}Z" fill="url(#${g}pa)" opacity=".9"/>`;
 for(let i=0;i<8;i++){const t=i/8,y=GY+10*s+(H-GY)*t*t*1.02,x=W*.5+(-pw*.1+pw*.18*t)*(i%2?1:-.6),rr=(5+t*26)*s;d+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rr)}" ry="${n(rr*.42)}" fill="#E6C8A4" opacity=".65"/>`}
 // 愛心樹籬（左右）
 const hedge=(x,y,k)=>T(x,y,k,`<path d="M-10 0 H10 L8 22 H-8Z" fill="#E8906A"/><rect x="-12" y="-3" width="24" height="6" rx="2" fill="#F2A880"/><path d="M0 -4 V-14" stroke="#7A5A3A" stroke-width="4"/><path d="${heart(0,-40,26)}" fill="url(#${g}hd)"/><path d="M-14 -56 Q-20 -48 -18 -40" stroke="#B8F0B0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>${[[-12,-46],[10,-36],[2,-56],[-4,-28]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#FFD0E0"/>`).join('')}`);
 d+=hedge(W*(P?.12:.3),GY+(P?24:30)*s,s*(P?.7:.8))+hedge(W*(P?.88:.7),GY+(P?24:30)*s,s*(P?.7:.8));
 // 小水窪（下過雨）
 const qx=W*(P?.66:.62),qy=GY+(H-GY)*(P?.5:.4);
 d+=`<ellipse cx="${n(qx)}" cy="${n(qy)}" rx="${n(34*s)}" ry="${n(8*s)}" fill="url(#${g}pd)" opacity=".9"/><g${A('rd4tw',1,3)}><ellipse cx="${n(qx-6*s)}" cy="${n(qy)}" rx="${n(10*s)}" ry="${n(2.4*s)}" fill="none" stroke="#FFFFFF" stroke-width="${n(1.2*s)}" opacity=".8"/></g>`;
 // 長椅＋小熊（安靜的角落）
 const bx=W*(P?.24:.17),by=GY+(H-GY)*(P?.36:.42),bk=s*(P?.62:.85);
 d+=shadow(bx,by+4*bk,70*bk,8*bk,.15)+T(bx,by,bk,`<path d="M-58 0 V-18 M58 0 V-18 M-50 -18 V-56 M50 -18 V-56" stroke="#B88A5A" stroke-width="5" stroke-linecap="round"/>
  ${[0,1,2].map(i=>`<rect x="-62" y="${-58+i*12}" width="124" height="8" rx="3" fill="#FFFFFF" stroke="#E2D2C2" stroke-width="1.2"/>`).join('')}<rect x="-66" y="-22" width="132" height="9" rx="3" fill="#FFF8F0" stroke="#E2D2C2" stroke-width="1.2"/>
  <g transform="translate(18 -24)"><ellipse cx="0" cy="-14" rx="15" ry="14" fill="#C8905A"/><ellipse cx="0" cy="-10" rx="8" ry="8" fill="#F2D2A8"/><circle cx="-11" cy="-34" r="6" fill="#C8905A"/><circle cx="11" cy="-34" r="6" fill="#C8905A"/><circle cx="-11" cy="-34" r="3" fill="#F2B8A8"/><circle cx="11" cy="-34" r="3" fill="#F2B8A8"/>
   <circle cx="0" cy="-30" r="12" fill="#D29A62"/><ellipse cx="0" cy="-26" rx="5.4" ry="4" fill="#F2D2A8"/><circle cx="-4.6" cy="-32" r="1.6" fill="#3A2A2A"/><circle cx="4.6" cy="-32" r="1.6" fill="#3A2A2A"/><circle cx="0" cy="-27.6" r="1.4" fill="#3A2A2A"/>
   <ellipse cx="-12" cy="-6" rx="4" ry="6" fill="#C8905A"/><ellipse cx="12" cy="-6" rx="4" ry="6" fill="#C8905A"/><path d="${heart(0,-12,4)}" fill="#FF8FA8"/></g>`);
 // 花圃：每一種顏色是一種心情（大花有表情）
 const bed=(x0,x1,y,cnt,k,seed)=>{const rr=rng(seed);let o='';const C=[['#FFD24D','#FF9F3A'],['#FF9AB8','#FFE27A'],['#8EC4F6','#FFF2B0'],['#FF8A6A','#FFE27A'],['#C2A2F2','#FFE6A8'],['#FFFFFF','#FFD24D']];
  for(let i=0;i<cnt;i++){const x=x0+(x1-x0)*(i+.5)/cnt+(rr()-.5)*12*k,yy=y+(rr()-.5)*14*k,c=C[i%C.length];o+=flower(x,yy,(6+rr()*3)*k,c[0],c[1],null,k)}return o};
 const FY=GY+(H-GY)*(P?.72:.66);
 d+=bed(-80,W*(P?.3:.32),FY,P?7:12,s,5)+bed(W*(P?.7:.68),W+80,FY,P?7:12,s,9);
 // 三朵大花：開心（黃）、平靜（藍）、不好意思（粉紅）
 const bk2=P?.8:1;
 d+=`<g${A('rd4sw',0,6)}>${flower(W*(P?.1:.07),H-(P?74:84)*s*bk2,22*s*bk2,'#FFD24D','#FF9F3A','happy',s)}</g>`;
 d+=`<g${A('rd4sw',2,7)}>${flower(W*(P?.3:.22),H-(P?46:48)*s*bk2,14*s*bk2,'#FF9AB8','#FFE27A','shy',s)}</g>`;
 d+=`<g${A('rd4sw',1,6.5)}>${flower(W*(P?.7:.74),H-(P?60:66)*s*bk2,18*s*bk2,'#8EC4F6','#FFF2B0','calm',s)}</g>`;
 // 前景小草
 for(let i=0;i<(LITE?12:26);i++){const x=-60+r()*(W+120),y=H-r()*30*s;d+=tuft(x,y,s*(.9+r()*.6),'#4E9E5E',.45)}
 // 蝴蝶
 [[.36,.42,'#FFB0C8','#FF8FA8'],[.66,.32,'#FFE27A','#FFC24D'],[.86,.48,'#B8A8F2','#9A88E2']].forEach(([fx,fy,c,c2],i)=>{if(P&&i===1)return;d+=`<g${A('rd4fl',i*2.2,7+i)}>${T(W*fx,H*(P?fy+.14:fy),s*(P?.7:.9),butterfly(c,c2))}</g>`});
 return d}

/* ───────── 15 星光學校（星空下的學校，一條星星小路通到天上） ───────── */
function school15(W,H){const {P,s}=sc(W,H),g=uid('s'),r=rng(1501);
 const GY=H*(P?.72:.68);
 let d=`<defs>${lg(g+'sk',[[0,'#131A4E'],[.42,'#2C2A76'],[.75,'#56469A'],[1,'#8C68B2']])}${rg(g+'mg',[[0,'#FFF6D2',.55],[.4,'#FFF6D2',.18],[1,'#FFF6D2',0]])}
 ${lg(g+'hl',[[0,'#4A4A92'],[1,'#2A2860']])}${lg(g+'h2',[[0,'#5A4E9E'],[1,'#3A3478']])}${lg(g+'wl',[[0,'#F6E8FF'],[1,'#D8C6F2']])}${lg(g+'rf',[[0,'#7A6AD8'],[1,'#5A4AB0']])}
 ${rg(g+'st',[[0,'#FFFDE8'],[.5,'#FFE98A'],[1,'#FFC94A']])}${rg(g+'sg',[[0,'#FFE98A',.8],[.35,'#FFE98A',.28],[1,'#FFE98A',0]])}${rg(g+'wg',[[0,'#FFE7A0',.6],[1,'#FFE7A0',0]])}
 ${lg(g+'bag',[[0,'#FF8FA8'],[1,'#E8668A']])}${lg(g+'cl',[[0,'#C8B8F0'],[1,'#9A86D6']])}</defs>`;
 d+=`<rect x="-400" y="-10" width="${W+800}" height="${n(GY+14)}" fill="url(#${g}sk)"/>`;
 d+=starsField(r,P?60:90,-300,W+300,0,GY*.85,'#FFF6D8',7);
 // 月亮（彎月）
 const mx=W*(P?.16:.88),my=H*(P?.08:.13);
 d+=`<circle cx="${n(mx)}" cy="${n(my)}" r="${n(80*s)}" fill="url(#${g}mg)"/><path d="M${n(mx+8*s)} ${n(my-26*s)} A${n(27*s)} ${n(27*s)} 0 1 0 ${n(mx+8*s)} ${n(my+26*s)} A${n(21*s)} ${n(21*s)} 0 1 1 ${n(mx+8*s)} ${n(my-26*s)}Z" fill="#FFF2C2"/>`;
 // 星座小線
 if(!P){const pts=[[.36,.07],[.4,.13],[.46,.11],[.5,.17]];d+=`<path d="M${pts.map(([x,y])=>n(W*x)+' '+n(H*y)).join(' L')}" stroke="#C8BEFF" stroke-width="${n(1*s)}" opacity=".5" fill="none"/>`+pts.map(([x,y])=>`<circle cx="${n(W*x)}" cy="${n(H*y)}" r="${n(2*s)}" fill="#FFF6D8"/>`).join('')}
 // 遠方雲海、山丘
 d+=`<g opacity=".7">${[[-.1,GY-30*s,200],[.3,GY-14*s,240],[.66,GY-26*s,220],[.95,GY-10*s,200]].map(([fx,y,w],i)=>puff(W*fx,y+20*s,w*s,i%2?'#7C68B8':'#8A74C2',null,.8)).join('')}</g>`;
 d+=`<path d="M-400 ${n(GY-6*s)} Q${n(W*.2)} ${n(GY-48*s)} ${n(W*.42)} ${n(GY-16*s)} Q${n(W*.62)} ${n(GY+4*s)} ${n(W*.82)} ${n(GY-30*s)} Q${n(W*.95)} ${n(GY-46*s)} ${W+400} ${n(GY-14*s)} V${n(GY+10*s)} H-400Z" fill="url(#${g}h2)"/>`;
 // 遠處星光王國的小房子（右）
 for(let i=0;i<(P?3:5);i++){const x=W*(P?.6:.62)+i*(P?34:44)*s,y=GY-(10+(i%2)*10)*s,k=s*(.5+r()*.2);d+=T(x,y,k,`<rect x="-14" y="-18" width="28" height="22" fill="#4A3E86"/><path d="M-18 -18 L0 -34 L18 -18Z" fill="#3A2E70"/><rect x="-5" y="-12" width="10" height="9" rx="1" fill="#FFE29A"/>`)}
 // 前景山丘
 d+=`<path d="M-400 ${n(GY)} Q${n(W*.3)} ${n(GY-24*s)} ${n(W*.55)} ${n(GY-4*s)} Q${n(W*.8)} ${n(GY+12*s)} ${W+400} ${n(GY-8*s)} V${H+2} H-400Z" fill="url(#${g}hl)"/>`;
 d+=`<path d="M-400 ${n(GY)} Q${n(W*.3)} ${n(GY-24*s)} ${n(W*.55)} ${n(GY-4*s)} Q${n(W*.8)} ${n(GY+12*s)} ${W+400} ${n(GY-8*s)}" stroke="#8A80D8" stroke-width="${n(2.4*s)}" fill="none" opacity=".6"/>`;
 // 操場跑道（淡淡的橢圓）
 const ox=W*(P?.5:.5),oy=GY+(H-GY)*(P?.42:.4);
 d+=`<ellipse cx="${n(ox)}" cy="${n(oy)}" rx="${n((P?130:230)*s)}" ry="${n((P?18:26)*s)}" fill="none" stroke="#C86A7A" stroke-width="${n(7*s)}" opacity=".22"/><ellipse cx="${n(ox)}" cy="${n(oy)}" rx="${n((P?130:230)*s)}" ry="${n((P?18:26)*s)}" fill="none" stroke="#FFFFFF" stroke-width="${n(1*s)}" stroke-dasharray="${n(6*s)} ${n(6*s)}" opacity=".2"/>`;
 // 小路燈、樹叢
 [[P?.46:.4,0],[P?.62:.55,1]].forEach(([fx],i)=>{const x=W*fx,y=GY+(P?6:4)*s,k=s*(P?.6:.8);d+=`<circle cx="${n(x)}" cy="${n(y-50*k)}" r="${n(26*k)}" fill="url(#${g}wg)"/>`+T(x,y,k,`<path d="M0 0 V-46" stroke="#8A80C8" stroke-width="3"/><path d="M-7 -46 H7 L4 -56 H-4Z" fill="#FFF2B0"/><path d="M-8 -46 H8" stroke="#8A80C8" stroke-width="2"/>`)});
 [[P?.08:.04,1],[P?.4:.36,.8],[.94,1.1]].forEach(([fx,kk],i)=>{if(P&&i===2)return;const x=W*fx,y=GY+(P?10:8)*s,k=s*kk*(P?.7:1);d+=T(x,y,k,`<ellipse cx="0" cy="-10" rx="26" ry="14" fill="#3E4E8A"/><ellipse cx="-12" cy="-14" rx="14" ry="11" fill="#4A5E9A"/><ellipse cx="12" cy="-16" rx="13" ry="10" fill="#4A5E9A"/><circle cx="-6" cy="-20" r="2.4" fill="#FFB8D8"/><circle cx="10" cy="-22" r="2.4" fill="#FFF0A0"/>`)});
 for(let i=0;i<(LITE?8:18);i++){const x=-40+r()*(W+80),y=GY+18*s+r()*(H-GY-24*s);d+=tuft(x,y,s*(.8+r()*.5),'#5A5AA8',.5)}
 // 學校（左）：主樓＋中間鐘樓（鐘只有指針），窗戶亮著
 const sx=W*(P?.24:.2),sb=GY+(P?2:0)*s,k=s*(P?.62:.95);
 d+=`<circle cx="${n(sx)}" cy="${n(sb-90*k)}" r="${n(150*k)}" fill="url(#${g}wg)" opacity=".5"/>`;
 d+=T(sx,sb,k,`<rect x="-120" y="-70" width="240" height="70" fill="url(#${g}wl)"/><path d="M-128 -70 L-100 -92 H100 L128 -70Z" fill="url(#${g}rf)"/>
  ${[-104,-80,-56,32,56,80].map(x=>[-58,-34].map(y=>`<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="#FFE29A"/><path d="M${x+8} ${y} V${y+16} M${x} ${y+8} H${x+16}" stroke="#E2C27A" stroke-width="1.4"/>`).join('')).join('')}
  <rect x="-32" y="-150" width="64" height="150" fill="url(#${g}wl)"/><path d="M-40 -150 L0 -190 L40 -150Z" fill="url(#${g}rf)"/>
  <circle cx="0" cy="-118" r="19" fill="#FFFDF2" stroke="#B8A6E8" stroke-width="4"/><path d="M0 -118 V-130 M0 -118 L9 -113" stroke="#5A4A9A" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-118" r="2.4" fill="#5A4A9A"/>
  <path d="M-14 0 V-40 Q-14 -56 0 -56 Q14 -56 14 -40 V0Z" fill="#8A5ACF"/><path d="M0 -56 V0" stroke="#6A3EAA" stroke-width="2"/><circle cx="-5" cy="-24" r="2" fill="#FFE29A"/><circle cx="5" cy="-24" r="2" fill="#FFE29A"/>
  <rect x="-22" y="-84" width="44" height="18" rx="4" fill="#FFE29A"/><path d="M0 -84 V-66" stroke="#E2C27A" stroke-width="1.6"/>
  <path d="M-120 -70 H120" stroke="#FFFFFF" stroke-width="2" opacity=".7"/><path d="M-30 -148 V-4" stroke="#FFFFFF" stroke-width="2" opacity=".45"/>
  <path d="M140 0 V-110" stroke="#C8C0E8" stroke-width="3"/><path d="M141 -108 L170 -98 L141 -88Z" fill="#FFD24D"/><path d="${star5(152,-98,4)}" fill="#FF8FA8"/>
  ${[-150,-136,-122].map(x=>`<path d="M${x} 0 V-16" stroke="#E6DEF8" stroke-width="3"/>`).join('')}<path d="M-156 -10 H-116" stroke="#E6DEF8" stroke-width="3"/>
  <circle cx="-170" cy="-26" r="22" fill="#4E8A7A"/><circle cx="-160" cy="-40" r="16" fill="#5E9E88"/><path d="M-168 0 V-14" stroke="#7A5A4A" stroke-width="5"/>`);
 // 鐘樓頂上的星星（亮亮的）
 d+=`<g${A('rd4tw',0,4)}><circle cx="${n(sx)}" cy="${n(sb-196*k)}" r="${n(22*k)}" fill="url(#${g}sg)"/></g><path d="${star5(sx,sb-198*k,9*k)}" fill="url(#${g}st)"/>`;
 // 星星小路：從右下一路飄到天上，盡頭是回家的小星星
 const p0=[W*(P?.86:.72),H-(P?84:46)*s],p1=[W*(P?.98:.98),H*(P?.42:.4)],p2=[W*(P?.62:.6),H*(P?.12:.1)];
 const bez=t=>[(1-t)*(1-t)*p0[0]+2*t*(1-t)*p1[0]+t*t*p2[0],(1-t)*(1-t)*p0[1]+2*t*(1-t)*p1[1]+t*t*p2[1]];
 d+=`<path d="M${n(p0[0])} ${n(p0[1])} Q${n(p1[0])} ${n(p1[1])} ${n(p2[0])} ${n(p2[1])}" stroke="#FFE98A" stroke-width="${n(14*s)}" fill="none" stroke-linecap="round" opacity=".12"/>`;
 const NS=LITE?9:16;for(let i=0;i<NS;i++){const t=i/(NS-1),[x,y]=bez(t),rr=(9-t*5)*s;
  d+=i%3===0?`<g${A('rd4tw',i*.3,2.6)}><path d="${star5(x,y,rr)}" fill="#FFE98A"/></g>`:`<g${A('rd4tw',i*.3,3.2)}><path d="${spark(x,y,rr*.7)}" fill="#FFF6D8"/></g>`}
 d+=`<circle cx="${n(p2[0])}" cy="${n(p2[1])}" r="${n(46*s)}" fill="url(#${g}sg)"/><g${A('rd4bob',0,5)}><path d="${star5(p2[0],p2[1],16*s)}" fill="url(#${g}st)"/><path d="M${n(p2[0]-6*s)} ${n(p2[1]-6*s)} l${n(3*s)} ${n(-4*s)}" stroke="#FFFFFF" stroke-width="${n(2*s)}" stroke-linecap="round" opacity=".8"/></g>`;
 // 左下：書包＋書＋鉛筆
 const bx=W*(P?.1:.3),by=P?H*.83:H-10*s,bk=s*(P?.6:.85);
 d+=shadow(bx+20*bk,by+2*bk,60*bk,7*bk,.3,'#0A0828')+T(bx,by,bk,`<rect x="-28" y="-64" width="56" height="62" rx="12" fill="url(#${g}bag)"/><path d="M-28 -44 Q0 -30 28 -44 V-56 Q28 -64 20 -64 H-20 Q-28 -64 -28 -56Z" fill="#FFB0C4"/><rect x="-6" y="-42" width="12" height="12" rx="2" fill="#FFE27A"/><path d="M-18 -64 Q-18 -78 0 -78 Q18 -78 18 -64" stroke="#C8507A" stroke-width="4" fill="none"/><path d="M-20 -58 Q-6 -62 10 -60" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>
  <rect x="34" y="-14" width="46" height="12" rx="2" fill="#7FC8F2"/><rect x="38" y="-26" width="40" height="12" rx="2" fill="#FFD24D"/><rect x="36" y="-38" width="42" height="12" rx="2" fill="#8FD8A8"/><path d="M36 -8 H78 M40 -20 H76 M38 -32 H76" stroke="#FFFFFF" stroke-width="1.4" opacity=".6"/>
  <g transform="rotate(-18 60 -46)"><rect x="40" y="-50" width="38" height="7" rx="1" fill="#FFB84A"/><path d="M78 -50 L88 -46.5 L78 -43Z" fill="#F6D8B0"/><rect x="36" y="-50" width="5" height="7" fill="#FF8FA8"/></g>`);
 // 草叢裡的小燈（螢火）
 for(let i=0;i<(LITE?6:14);i++){const x=-40+r()*(W+80),y=GY+10*s+r()*(H-GY-20*s);d+=`<g${A('rd4fl',r()*7,6+r()*3)}><circle cx="${n(x)}" cy="${n(y)}" r="${n((1.4+r()*1.4)*s)}" fill="#FFF0A0" opacity=".85"/></g>`}
 return d}

/* ───────── 17 交通小城市（台灣街口：紅綠燈、行人號誌、斑馬線、機車待轉區、腳踏車道、公車、捷運高架） ───────── */
function building(x,b,w,h,c1,c2,s,seed,side){const r=rng(seed);let o=`<rect x="${n(x)}" y="${n(b-h)}" width="${n(w)}" height="${n(h)}" fill="${c1}"/><rect x="${n(x)}" y="${n(b-h)}" width="${n(w)}" height="${n(4*s)}" fill="${c2}"/>`;
 // 一樓騎樓（柱子）＋空白招牌
 const ah=34*s;o+=`<rect x="${n(x)}" y="${n(b-ah)}" width="${n(w)}" height="${n(ah)}" fill="#5A4E6E" opacity=".55"/>`;
 const cols=Math.max(2,Math.round(w/(40*s)));for(let i=0;i<=cols;i++){const cx=x+i*w/cols;o+=`<rect x="${n(cx-3*s)}" y="${n(b-ah)}" width="${n(6*s)}" height="${n(ah)}" fill="${c2}"/>`}
 for(let i=0;i<cols;i++){const cx=x+(i+.5)*w/cols;if(r()<.7)o+=`<rect x="${n(cx-8*s)}" y="${n(b-ah+10*s)}" width="${n(16*s)}" height="${n(ah-10*s)}" rx="${n(2*s)}" fill="#FFE8B8" opacity=".75"/>`}
 const SC=['#FF9AA8','#7FC8F2','#FFD24D','#8FD8A8','#C2A8F2'];
 o+=`<rect x="${n(x+4*s)}" y="${n(b-ah-14*s)}" width="${n(w-8*s)}" height="${n(11*s)}" rx="${n(2*s)}" fill="${SC[Math.floor(r()*5)]}"/><path d="M${n(x+8*s)} ${n(b-ah-11*s)} H${n(x+w*.5)}" stroke="#FFFFFF" stroke-width="${n(1.4*s)}" opacity=".6"/>`;
 // 直立招牌（空白、彩色）
 const vx=side<0?x+w-4*s:x-6*s;o+=`<rect x="${n(vx)}" y="${n(b-h*.82)}" width="${n(10*s)}" height="${n(h*.42)}" rx="${n(2*s)}" fill="${SC[Math.floor(r()*5)]}" stroke="#FFFFFF" stroke-width="${n(1.2*s)}"/>`;
 // 窗戶、鐵窗、冷氣、陽台盆栽
 const rows=Math.max(1,Math.floor((h-ah-24*s)/(30*s))),wc=Math.max(1,Math.floor(w/(30*s)));
 for(let j=0;j<rows;j++)for(let i=0;i<wc;i++){const wx=x+(i+.5)*w/wc-9*s,wy=b-ah-24*s-(j+1)*30*s+6*s;if(wy<b-h+6*s)continue;
  o+=`<rect x="${n(wx)}" y="${n(wy)}" width="${n(18*s)}" height="${n(16*s)}" rx="${n(1.5*s)}" fill="#A8D8F2"/><path d="M${n(wx+2*s)} ${n(wy+4*s)} l${n(6*s)} ${n(-3*s)}" stroke="#FFFFFF" stroke-width="${n(1.4*s)}" opacity=".7"/>`;
  if(r()<.45)o+=`<path d="M${n(wx+4.5*s)} ${n(wy)} V${n(wy+16*s)} M${n(wx+9*s)} ${n(wy)} V${n(wy+16*s)} M${n(wx+13.5*s)} ${n(wy)} V${n(wy+16*s)}" stroke="#E6E2EC" stroke-width="${n(1.2*s)}"/>`;
  if(r()<.3)o+=`<rect x="${n(wx+11*s)}" y="${n(wy+14*s)}" width="${n(10*s)}" height="${n(6*s)}" rx="${n(1*s)}" fill="#E8E8F0" stroke="#B8B8C8" stroke-width="${n(.8*s)}"/>`;
  else if(r()<.4)o+=`<rect x="${n(wx)}" y="${n(wy+14*s)}" width="${n(18*s)}" height="${n(3*s)}" fill="#C89A6A"/><circle cx="${n(wx+5*s)}" cy="${n(wy+12*s)}" r="${n(3.4*s)}" fill="#6CC08A"/><circle cx="${n(wx+12*s)}" cy="${n(wy+12*s)}" r="${n(3*s)}" fill="#FF9AB8"/>`}
 return o}
const scooter=(c)=>`<circle cx="-14" cy="0" r="6" fill="#3A3A4A"/><circle cx="14" cy="0" r="6" fill="#3A3A4A"/><circle cx="-14" cy="0" r="2.4" fill="#B8B8C8"/><circle cx="14" cy="0" r="2.4" fill="#B8B8C8"/>
 <path d="M-20 -4 Q-20 -16 -6 -16 H6 L12 -4 Z" fill="${c}"/><path d="M8 -6 L16 -30 H20" stroke="#5A5A6A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 -24 L22 -6 Q20 -2 12 -4Z" fill="${c}"/><rect x="-18" y="-21" width="22" height="6" rx="3" fill="#3A3A4A"/><circle cx="21" cy="-27" r="2.6" fill="#FFF2B0"/>`;
const bike=(c)=>`<circle cx="-16" cy="0" r="11" fill="none" stroke="#3A3A4A" stroke-width="3"/><circle cx="16" cy="0" r="11" fill="none" stroke="#3A3A4A" stroke-width="3"/><path d="M-16 0 L-4 -18 L10 -18 L16 0 M-4 -18 L0 0 L10 -18 M0 0 L-16 0" stroke="${c}" stroke-width="3" fill="none" stroke-linejoin="round"/>
 <path d="M-6 -22 H2" stroke="#3A3A4A" stroke-width="3.4" stroke-linecap="round"/><path d="M10 -18 L12 -26 H18" stroke="#3A3A4A" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M14 -24 h10 l-2 8 h-8Z" fill="#FFE6A8" stroke="#C8A060" stroke-width="1"/>`;
function busFront(g){return `<rect x="-46" y="-92" width="92" height="88" rx="12" fill="#F6FAFC"/><rect x="-46" y="-36" width="92" height="20" fill="#3FA6D8"/><rect x="-46" y="-20" width="92" height="12" fill="#2E86BE"/>
 <rect x="-38" y="-86" width="76" height="11" rx="3" fill="#3A2E3A"/><rect x="-32" y="-84" width="64" height="7" rx="2" fill="#FFB84A" opacity=".9"/>
 <path d="M-40 -72 H40 L38 -40 H-38Z" fill="url(#${g}ws)"/><path d="M-30 -70 L-14 -42 M-16 -70 L-4 -50" stroke="#FFFFFF" stroke-width="3" opacity=".35"/>
 <path d="M-48 -70 h-8 v18" stroke="#3A3A4A" stroke-width="2.4" fill="none"/><path d="M48 -70 h8 v18" stroke="#3A3A4A" stroke-width="2.4" fill="none"/><rect x="-60" y="-56" width="6" height="12" rx="2" fill="#3A3A4A"/><rect x="54" y="-56" width="6" height="12" rx="2" fill="#3A3A4A"/>
 <circle cx="-32" cy="-26" r="6" fill="#FFF6C8"/><circle cx="32" cy="-26" r="6" fill="#FFF6C8"/><rect x="-14" y="-30" width="28" height="9" rx="2" fill="#E8F2F8"/>
 <rect x="-42" y="-6" width="16" height="10" rx="3" fill="#2A2A36"/><rect x="26" y="-6" width="16" height="10" rx="3" fill="#2A2A36"/>`}
function traffic17(W,H){const {P,s}=sc(W,H),g=uid('t'),r=rng(1701);
 const HY=H*(P?.5:.44),VX=W*.5;   // 地平線、消失點
 let d=`<defs>${lg(g+'sk',[[0,'#6EB8F6'],[.6,'#B2DCFF'],[1,'#E2F2FF']])}${lg(g+'rd',[[0,'#8A8AA2'],[1,'#5E5E76']])}${lg(g+'sw',[[0,'#E6D8C8'],[1,'#CDB8A2']])}
 ${lg(g+'ws',[[0,'#5A7AC8'],[1,'#8AB8E8']])}${lg(g+'mrt',[[0,'#E8EEF6'],[1,'#C8D2E2']])}${lg(g+'mt',[[0,'#9CC8D8'],[1,'#B8DCE6']])}${rg(g+'gl',[[0,'#7CFFB0',.8],[1,'#7CFFB0',0]])}${rg(g+'rg',[[0,'#FF7A7A',.5],[1,'#FF7A7A',0]])}</defs>`;
 d+=`<rect x="-400" y="-10" width="${W+800}" height="${n(HY+20)}" fill="url(#${g}sk)"/>`;
 [[.08,.12,130],[.5,.06,110],[.8,.16,140]].forEach(([fx,fy,w],i)=>{d+=`<g${A('rd4dr',i*13,52)}>${puff(W*fx,H*fy+24*s,w*s,'#FFFFFF','#E6F4FF',.95)}</g>`});
 // 遠山、遠處的樓
 d+=`<path d="M-400 ${n(HY)} Q${n(W*.2)} ${n(HY-70*s)} ${n(W*.42)} ${n(HY-40*s)} Q${n(W*.6)} ${n(HY-86*s)} ${n(W*.85)} ${n(HY-44*s)} Q${W+100} ${n(HY-20*s)} ${W+400} ${n(HY)}Z" fill="url(#${g}mt)" opacity=".85"/>`;
 for(let i=0;i<14;i++){const x=VX-150*s+i*22*s,hh=(20+r()*50)*s;d+=`<rect x="${n(x)}" y="${n(HY-hh)}" width="${n(20*s)}" height="${n(hh)}" fill="#B6C6E0"/>`;for(let yy=HY-hh+5*s;yy<HY-4*s;yy+=8*s)d+=`<rect x="${n(x+4*s)}" y="${n(yy)}" width="${n(12*s)}" height="${n(2.4*s)}" fill="#DCE8F6"/>`}
 // 捷運高架（橫跨遠方），列車慢慢移動
 const my=HY-(P?40:44)*s;
 d+=`<rect x="-400" y="${n(my)}" width="${W+800}" height="${n(10*s)}" fill="url(#${g}mrt)"/><rect x="-400" y="${n(my+10*s)}" width="${W+800}" height="${n(3*s)}" fill="#A8B4C8"/>`;
 for(let x=-400;x<W+400;x+=90*s)d+=`<path d="M${n(x)} ${n(my+12*s)} V${n(HY)} M${n(x+6*s)} ${n(my+12*s)} V${n(HY)}" stroke="#C8D2E2" stroke-width="${n(5*s)}"/>`;
 d+=`<g${A('rd4dr',4,30)}>${T(W*(P?.46:.4),my,s,`<rect x="-80" y="-22" width="160" height="20" rx="7" fill="#FFFFFF"/><rect x="-80" y="-12" width="160" height="4" fill="#3FA6D8"/>${[-68,-44,-20,4,28,52].map(x=>`<rect x="${x}" y="-19" width="14" height="6" rx="1.5" fill="#6A8ACF"/>`).join('')}<path d="M-1 -22 V-2 M-41 -22 V-2 M39 -22 V-2" stroke="#D8E2EE" stroke-width="1.2"/>`)}</g>`;
 // 兩邊的樓（正面，騎樓）
 const SB=HY+(P?50:40)*s; // 人行道後緣
 const BL=P?[[-120,90,300,'#F6D8C8','#E6B8A8'],[-30,104,240,'#DDE6F6','#B8C6E2'],[74,92,330,'#FFF0D2','#EED2A8']]:[[-170,120,250,'#F6D8C8','#E6B8A8'],[-50,110,300,'#DDE6F6','#B8C6E2'],[60,118,210,'#FFF0D2','#EED2A8'],[178,96,270,'#E6DCF6','#C8B8E8']];
 const scl=k=>k*s;
 BL.forEach(([ox,w,h,c1,c2],i)=>{const x=(P?0:0)+ox*s+(P?0:0);if(x+w*s>W*(P?.36:.36))return;d+=building(x,SB,w*s,h*s,c1,c2,s,170+i,-1)});
 const BR=P?[[-74,92,320,'#E6DCF6','#C8B8E8'],[18,104,250,'#FFE2E2','#F2B8B8'],[122,96,300,'#DDF2E6','#B2DCC2']]:[[-180,110,280,'#E6DCF6','#C8B8E8'],[-70,118,220,'#FFE2E2','#F2B8B8'],[48,104,300,'#DDF2E6','#B2DCC2'],[152,120,250,'#FFF0D2','#EED2A8']];
 BR.forEach(([ox,w,h,c1,c2],i)=>{const x=W+ox*s;if(x<W*(P?.64:.64))return;d+=building(x,SB,w*s,h*s,c1,c2,s,180+i,1)});
 // 行道樹
 [[P?.3:.33,-1],[P?.7:.67,1]].forEach(([fx],i)=>{const x=W*fx,y=SB+6*s;d+=`<path d="M${n(x)} ${n(y)} V${n(y-44*s)}" stroke="#8A5A3A" stroke-width="${n(5*s)}"/><g${A('rd4sw',i*2,7)}><circle cx="${n(x)}" cy="${n(y-58*s)}" r="${n(24*s)}" fill="#6CC08A"/><circle cx="${n(x-14*s)}" cy="${n(y-46*s)}" r="${n(16*s)}" fill="#5AB07A"/><circle cx="${n(x+14*s)}" cy="${n(y-48*s)}" r="${n(17*s)}" fill="#7ACC94"/><circle cx="${n(x-6*s)}" cy="${n(y-66*s)}" r="${n(6*s)}" fill="#A8E6B0" opacity=".7"/></g>`});
 // 馬路（梯形，往消失點縮小）
 const rb=(P?.6:.6)*W/2+(P?40:110)*s;  // 底部半寬
 const RL=y=>{const t=(y-HY)/(H-HY);return [VX-(10*s+(rb-10*s)*t),VX+(10*s+(rb-10*s)*t)]};
 d+=`<rect x="-400" y="${n(HY-1)}" width="${W+800}" height="${n(SB-HY+2)}" fill="#D8CCC0"/><path d="M-400 ${n(SB)} H${W+400} V${H+2} H-400Z" fill="url(#${g}sw)"/>`;
 for(let x=-400;x<W+400;x+=46*s)d+=`<path d="M${n(x)} ${n(SB)} L${n(VX+(x-VX)*1.6)} ${H}" stroke="#B8A08A" stroke-width="1" opacity=".35"/>`;
 // 人行道磚紋
 for(let k=1;k<6;k++){const y=SB+(H-SB)*(k/6)**1.3;d+=`<path d="M-400 ${n(y)} H${W+400}" stroke="#B8A08A" stroke-width="1" opacity=".5"/>`}
 d+=`<path d="M${n(VX-10*s)} ${n(HY)} H${n(VX+10*s)} L${n(VX+rb)} ${H+2} H${n(VX-rb)}Z" fill="url(#${g}rd)"/>`;
 // 路邊石（紅白）
 d+=`<path d="M${n(VX-10*s)} ${n(HY)} L${n(VX-rb)} ${H+2} M${n(VX+10*s)} ${n(HY)} L${n(VX+rb)} ${H+2}" stroke="#F4F4F8" stroke-width="${n(4*s)}"/>`;
 // 雙黃線（中間）
 d+=`<path d="M${n(VX-1.4*s)} ${n(HY)} L${n(VX-5*s)} ${H+2} M${n(VX+1.4*s)} ${n(HY)} L${n(VX+5*s)} ${H+2}" stroke="#FFD24D" stroke-width="${n(1.8*s)}"/>`;
 // 車道虛線
 const zy0=H-(P?150:118)*s,zy1=H-(P?92:58)*s;
 [-.5,.5].forEach(f=>{for(let k=0;k<9;k++){const t0=(k/9)**1.8,t1=((k+.45)/9)**1.8,y0=HY+(H-HY)*t0,y1=HY+(H-HY)*t1;if(y1>zy0-40*s&&y0<zy1+4*s)continue;const x0=VX+f*(10*s+(rb-10*s)*t0)*1.0,x1=VX+f*(10*s+(rb-10*s)*t1);d+=`<path d="M${n(x0)} ${n(y0)} L${n(x1)} ${n(y1)}" stroke="#FFFFFF" stroke-width="${n((1+t1*3)*s)}" opacity=".85"/>`}});
 // 腳踏車道（左邊綠色帶＋腳踏車圖案）
 const bl=y=>{const [a]=RL(y);const t=(y-HY)/(H-HY);return [a,a+(4*s+(P?40:70)*s*t)]};
 const by0=HY+(H-HY)*.25,by1=H+2;{const [a0,b0]=bl(by0),[a1,b1]=bl(by1);d+=`<path d="M${n(a0)} ${n(by0)} L${n(b0)} ${n(by0)} L${n(b1)} ${n(by1)} L${n(a1)} ${n(by1)}Z" fill="#6CC08A" opacity=".75"/>`}
 {const yy=HY+(H-HY)*.45,[a,b]=bl(yy),x=(a+b)/2,k=s*(P?.32:.45);d+=T(x,yy,k,`<circle cx="-14" cy="0" r="9" fill="none" stroke="#FFFFFF" stroke-width="3.4"/><circle cx="14" cy="0" r="9" fill="none" stroke="#FFFFFF" stroke-width="3.4"/><path d="M-14 0 L-4 -14 L8 -14 L14 0 M-4 -14 L0 0 L8 -14 M-6 -18 H2 M8 -14 L10 -20 H15" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`)}
 // 斑馬線
 {const [l0,r0]=RL(zy0),[l1,r1]=RL(zy1);const N=P?7:10;for(let i=0;i<N;i++){const t0=(i+.18)/N,t1=(i+.82)/N;d+=`<path d="M${n(l0+(r0-l0)*t0)} ${n(zy0)} L${n(l0+(r0-l0)*t1)} ${n(zy0)} L${n(l1+(r1-l1)*t1)} ${n(zy1)} L${n(l1+(r1-l1)*t0)} ${n(zy1)}Z" fill="#FFFFFF"/>`}}
 // 停止線＋機車待轉區（右車道）
 {const sy=zy0-12*s,[l,rr]=RL(sy);d+=`<path d="M${n(VX+4*s)} ${n(sy)} H${n(rr-4*s)}" stroke="#FFFFFF" stroke-width="${n(3*s)}"/>`;
  const wy0=sy-34*s,wy1=sy-8*s,[,r0]=RL(wy0),[,r1]=RL(wy1);const xa0=VX+(r0-VX)*.5,xb0=VX+(r0-VX)*.84,xa1=VX+(r1-VX)*.5,xb1=VX+(r1-VX)*.84;
  d+=`<path d="M${n(xa0)} ${n(wy0)} L${n(xb0)} ${n(wy0)} L${n(xb1)} ${n(wy1)} L${n(xa1)} ${n(wy1)}Z" fill="none" stroke="#FFFFFF" stroke-width="${n(2*s)}" opacity=".9"/>`;
  d+=T((xa1+xb1)/2,wy1-6*s,s*(P?.3:.4),`<circle cx="-12" cy="0" r="6" fill="none" stroke="#FFFFFF" stroke-width="3"/><circle cx="12" cy="0" r="6" fill="none" stroke="#FFFFFF" stroke-width="3"/><path d="M-12 -2 Q-12 -12 0 -12 H6 L12 -2 M8 -10 L12 -22 H16" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>`)}
 // 公車（右車道，開過來）
 {const yy=HY+(H-HY)*(P?.36:.42),[,rr]=RL(yy),x=VX+(rr-VX)*.5,k=s*(P?.42:.56)*(.5+(yy-HY)/(H-HY));d+=shadow(x,yy+2*k,52*k,6*k,.25,'#2A2A3A')+T(x,yy,k,busFront(g))}
 // 機車停在騎樓前（右邊人行道）
 if(!P)[[.76,'#FF9AB8'],[.82,'#7FC8F2'],[.88,'#FFD24D']].forEach(([fx,c])=>{d+=T(W*fx,SB+28*s,s*.62,scooter(c))});
 else d+=T(W*.8,SB+26*s,s*.5,scooter('#7FC8F2'));
 // 腳踏車（左邊人行道）
 d+=T(W*(P?.16:.18),SB+(P?34:30)*s,s*(P?.5:.62),bike('#3FC0A0'));
 // 紅綠燈（左前：車輛號誌橫的、綠燈亮；行人號誌綠色小人）
 const tl=(x,y,k,flip)=>{let o=`<path d="M0 0 V-150" stroke="#6A7A82" stroke-width="7" stroke-linecap="round"/><path d="M0 -146 H${flip*76}" stroke="#6A7A82" stroke-width="6" stroke-linecap="round"/>
  <rect x="${flip>0?30:-80}" y="-162" width="50" height="22" rx="8" fill="#2E3440"/>${[0,1,2].map(i=>`<circle cx="${(flip>0?30:-80)+9+i*16}" cy="-151" r="6.4" fill="${['#5A2A2A','#5A4A1A','#3CE08A'][i]}"/>`).join('')}
  <circle cx="${(flip>0?30:-80)+41}" cy="-151" r="18" fill="url(#${g}gl)"/>
  <rect x="${flip>0?8:-30}" y="-108" width="22" height="40" rx="5" fill="#2E3440"/><rect x="${flip>0?11:-27}" y="-104" width="16" height="15" rx="2" fill="#3A2A2A"/><rect x="${flip>0?11:-27}" y="-86" width="16" height="15" rx="2" fill="#1A3A2A"/>
  <g transform="translate(${flip>0?19:-19} -79)"><circle cx="0" cy="-4.4" r="1.9" fill="#4CF29A"/><path d="M0 -2.4 L-1 2.2 L-3.4 5.6 M-1 2.2 L1.6 5.6 M-0.4 -1.4 L-3 1.2 M-0.4 -1.4 L2.6 0.6" stroke="#4CF29A" stroke-width="1.5" stroke-linecap="round" fill="none"/></g>
  <circle cx="${flip>0?19:-19}" cy="-79" r="13" fill="url(#${g}gl)" opacity=".6"/>
  <path d="M-3 -146 V-6" stroke="#FFFFFF" stroke-width="1.6" opacity=".35"/>`;return T(x,y,k,o)};
 const tk=s*(P?.62:.78);
 d+=shadow(W*(P?.1:.24),zy0-2*s,14*tk,3*tk,.25,'#2A2A3A')+tl(W*(P?.1:.24),zy0-2*s,tk,1);
 if(!P)d+=shadow(W*.76,zy0-2*s,14*tk,3*tk,.25,'#2A2A3A')+tl(W*.76,zy0-2*s,tk,-1);
 // 公車站牌（空白）
 if(!P)d+=T(W*.66,SB+20*s,s*.7,`<path d="M0 0 V-70" stroke="#6A7A82" stroke-width="4"/><rect x="-14" y="-92" width="28" height="26" rx="4" fill="#3FA6D8"/><rect x="-10" y="-88" width="20" height="8" rx="2" fill="#FFFFFF" opacity=".85"/><rect x="-10" y="-77" width="20" height="6" rx="2" fill="#FFFFFF" opacity=".55"/>`);
 return d}

/* ───────── 19 節日的家（家裡客廳過節：紅燈籠、春聯、團圓飯、湯圓、柚子、月餅、兔子燈；窗外滿月和煙火） ───────── */
const lantern=(g,k=1)=>`<path d="M0 -40 V-28" stroke="#C8962E" stroke-width="2"/><rect x="-10" y="-30" width="20" height="6" rx="2" fill="#E8B84A"/><ellipse cx="0" cy="0" rx="28" ry="25" fill="url(#${g}ln)"/>
 <path d="M-14 -22 Q-20 0 -14 22 M0 -25 V25 M14 -22 Q20 0 14 22" stroke="#C8302E" stroke-width="1.6" fill="none" opacity=".6"/><path d="M-18 -14 Q-22 -4 -20 6" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>
 <rect x="-10" y="22" width="20" height="6" rx="2" fill="#E8B84A"/><path d="M-4 28 V44 M0 28 V46 M4 28 V44" stroke="#F2C24A" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="#FFD24D" opacity=".85"/><path d="${star5(0,0,4.4)}" fill="#E8302E" opacity=".8"/>`;
function festival19(W,H){const {P,s}=sc(W,H),g=uid('f'),r=rng(1901);
 const FY=H*(P?.74:.7);
 let d=`<defs>${lg(g+'wl',[[0,'#FFEFD8'],[1,'#FAD8B4']])}${lg(g+'fl',[[0,'#D99A62'],[1,'#B8784A']])}${lg(g+'wn',[[0,'#F2C49A'],[1,'#E2A878']])}
 ${rg(g+'ln',[[0,'#FF7A5A'],[.7,'#E8382E'],[1,'#B8201E']],.42,.38,.7)}${rg(g+'lg',[[0,'#FFB070',.55],[1,'#FFB070',0]])}${lg(g+'dr',[[0,'#B86A3E'],[1,'#8E4A2A']])}
 ${lg(g+'red',[[0,'#F0483A'],[1,'#D02E28']])}${lg(g+'ns',[[0,'#1E2460'],[.6,'#3A3A86'],[1,'#6A4E9A']])}${rg(g+'mn',[[0,'#FFFBE6'],[.7,'#FFEFB0'],[1,'#FFE08A']])}${rg(g+'mg',[[0,'#FFF2C2',.6],[1,'#FFF2C2',0]])}
 ${lg(g+'tb',[[0,'#E8463A'],[1,'#B82A26']])}${rg(g+'yz',[[0,'#F6F8B8'],[.7,'#DCE47A'],[1,'#B8C850']],.38,.35,.7)}${rg(g+'rb',[[0,'#FFFFFF'],[1,'#F2E6F2']],.4,.35,.7)}</defs>`;
 // 牆
 d+=`<rect x="-400" y="-10" width="${W+800}" height="${n(FY+10)}" fill="url(#${g}wl)"/>`;
 for(let i=0;i<40;i++){const x=-400+r()*(W+800),y=r()*(FY-70*s);d+=`<path d="M${n(x)} ${n(y-3*s)} l${n(3*s)} ${n(3*s)} l${n(-3*s)} ${n(3*s)} l${n(-3*s)} ${n(-3*s)}Z" fill="#F2C49A" opacity=".45"/>`}
 // 腰板
 d+=`<rect x="-400" y="${n(FY-56*s)}" width="${W+800}" height="${n(56*s)}" fill="url(#${g}wn)"/><rect x="-400" y="${n(FY-58*s)}" width="${W+800}" height="${n(5*s)}" fill="#FFFFFF" opacity=".75"/>`;
 for(let x=-400;x<W+400;x+=46*s)d+=`<rect x="${n(x+6*s)}" y="${n(FY-46*s)}" width="${n(34*s)}" height="${n(36*s)}" rx="${n(3*s)}" fill="none" stroke="#D8946A" stroke-width="${n(1.4*s)}" opacity=".6"/>`;
 d+=woodFloor(W,H,FY,g+'fl','#A86A3E')+`<rect x="-400" y="${n(FY-4*s)}" width="${W+800}" height="${n(7*s)}" fill="#A8683E"/>`;
 // 左：家門＋春聯（紅紙、金色花紋，沒有字）＋門上的斗方
 const dx=W*(P?.1:.1),dw=(P?92:118)*s,dh=(P?190:230)*s,dt=FY-dh;
 d+=`<rect x="${n(dx-dw/2-34*s)}" y="${n(dt-38*s)}" width="${n(dw+68*s)}" height="${n(dh+38*s)}" fill="#E8C49A" opacity=".5"/>`;
 d+=`<rect x="${n(dx-dw/2)}" y="${n(dt)}" width="${n(dw)}" height="${n(dh)}" rx="${n(4*s)}" fill="url(#${g}dr)"/><path d="M${n(dx)} ${n(dt)} V${n(FY)}" stroke="#7A3A1E" stroke-width="${n(2*s)}"/>`;
 [-1,1].forEach(k=>{const cx=dx+k*dw/4;d+=`<rect x="${n(cx-dw*.17)}" y="${n(dt+dh*.1)}" width="${n(dw*.34)}" height="${n(dh*.36)}" rx="${n(3*s)}" fill="none" stroke="#D8946A" stroke-width="${n(1.6*s)}" opacity=".7"/><rect x="${n(cx-dw*.17)}" y="${n(dt+dh*.52)}" width="${n(dw*.34)}" height="${n(dh*.38)}" rx="${n(3*s)}" fill="none" stroke="#D8946A" stroke-width="${n(1.6*s)}" opacity=".7"/><circle cx="${n(dx+k*6*s)}" cy="${n(dt+dh*.55)}" r="${n(3.4*s)}" fill="#F2C24A"/>`});
 // 斗方（菱形紅紙，金色花）
 [-1,1].forEach(k=>{const cx=dx+k*dw/4,cy=dt+dh*.28,q=dw*.13;d+=`<path d="M${n(cx)} ${n(cy-q)} L${n(cx+q)} ${n(cy)} L${n(cx)} ${n(cy+q)} L${n(cx-q)} ${n(cy)}Z" fill="url(#${g}red)" stroke="#F2C24A" stroke-width="${n(1.2*s)}"/>${[0,72,144,216,288].map(a=>{const t=a*Math.PI/180;return `<circle cx="${n(cx+Math.cos(t)*q*.32)}" cy="${n(cy+Math.sin(t)*q*.32)}" r="${n(q*.2)}" fill="#F6CC5A"/>`}).join('')}<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(q*.14)}" fill="#FFF2B0"/>`});
 // 春聯：左右直條＋上面橫條（只有金色花紋和點點）
 const cw=16*s,chh=dh*.86;
 [[dx-dw/2-cw-8*s],[dx+dw/2+8*s]].forEach(([x])=>{d+=`<rect x="${n(x)}" y="${n(dt+4*s)}" width="${n(cw)}" height="${n(chh)}" fill="url(#${g}red)"/><rect x="${n(x+2*s)}" y="${n(dt+6*s)}" width="${n(cw-4*s)}" height="${n(chh-4*s)}" fill="none" stroke="#F2C24A" stroke-width="${n(1*s)}"/>`;
  for(let k=0;k<6;k++){const y=dt+18*s+k*(chh-24*s)/5.4;d+=`<path d="${star5(x+cw/2,y,4*s)}" fill="#F6CC5A" opacity=".9"/>`}});
 d+=`<rect x="${n(dx-dw/2-6*s)}" y="${n(dt-26*s)}" width="${n(dw+12*s)}" height="${n(18*s)}" fill="url(#${g}red)"/><rect x="${n(dx-dw/2-4*s)}" y="${n(dt-24*s)}" width="${n(dw+8*s)}" height="${n(14*s)}" fill="none" stroke="#F2C24A" stroke-width="${n(1*s)}"/>`;
 for(let k=0;k<4;k++)d+=`<circle cx="${n(dx-dw/2+(k+.5)*dw/4)}" cy="${n(dt-17*s)}" r="${n(3.2*s)}" fill="#F6CC5A"/>`;
 // 右：窗戶（晚上：滿月和煙火）＋紅窗簾
 const wx=W*(P?.66:.76),wy=H*(P?.2:.14),ww=(P?120:180)*s,wh=(P?130:150)*s;
 d+=`<rect x="${n(wx-10*s)}" y="${n(wy-10*s)}" width="${n(ww+20*s)}" height="${n(wh+20*s)}" rx="${n(8*s)}" fill="#FFFFFF" stroke="#E2C2A2" stroke-width="${n(2*s)}"/><clipPath id="${g}wc"><rect x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}" rx="${n(4*s)}"/></clipPath><g clip-path="url(#${g}wc)"><rect x="${n(wx)}" y="${n(wy)}" width="${n(ww)}" height="${n(wh)}" fill="url(#${g}ns)"/>`;
 for(let i=0;i<14;i++)d+=`<circle cx="${n(wx+r()*ww)}" cy="${n(wy+r()*wh*.6)}" r="${n((.6+r())*s)}" fill="#FFF6D8" opacity=".8"/>`;
 const mnx=wx+ww*.3,mny=wy+wh*.32;d+=`<circle cx="${n(mnx)}" cy="${n(mny)}" r="${n(44*s)}" fill="url(#${g}mg)"/><circle cx="${n(mnx)}" cy="${n(mny)}" r="${n(18*s)}" fill="url(#${g}mn)"/><circle cx="${n(mnx+5*s)}" cy="${n(mny+4*s)}" r="${n(3*s)}" fill="#F2DC9A" opacity=".6"/>`;
 // 煙火（點點放射）
 [[.72,.26,22,'#FF9AB8'],[.86,.5,16,'#FFE27A'],[.56,.6,13,'#8FE0FF']].forEach(([fx,fy,R,c],j)=>{const x=wx+ww*fx,y=wy+wh*fy;let o='';for(let i=0;i<12;i++){const a=i*30*Math.PI/180;o+=`<circle cx="${n(x+Math.cos(a)*R*s)}" cy="${n(y+Math.sin(a)*R*s)}" r="${n(1.8*s)}" fill="${c}"/><path d="M${n(x+Math.cos(a)*R*.4*s)} ${n(y+Math.sin(a)*R*.4*s)} L${n(x+Math.cos(a)*R*.8*s)} ${n(y+Math.sin(a)*R*.8*s)}" stroke="${c}" stroke-width="${n(1.2*s)}" opacity=".7"/>`}d+=`<g${A('rd4tw',j*.8,2.4+j*.5)}>${o}</g>`});
 // 遠處屋頂剪影
 let bx=wx-6*s;while(bx<wx+ww){const bw=(26+r()*24)*s,bh=(16+r()*26)*s;d+=`<rect x="${n(bx)}" y="${n(wy+wh-bh)}" width="${n(bw)}" height="${n(bh)}" fill="#2E2A66"/><rect x="${n(bx+5*s)}" y="${n(wy+wh-bh+6*s)}" width="${n(5*s)}" height="${n(5*s)}" fill="#FFD27A" opacity="${r()<.7?.9:0}"/>`;bx+=bw+2*s}
 d+=`</g><path d="M${n(wx+ww/2)} ${n(wy)} V${n(wy+wh)} M${n(wx)} ${n(wy+wh*.45)} H${n(wx+ww)}" stroke="#FFFFFF" stroke-width="${n(5*s)}"/>`;
 d+=`<rect x="${n(wx-16*s)}" y="${n(wy+wh+8*s)}" width="${n(ww+32*s)}" height="${n(8*s)}" rx="${n(3*s)}" fill="#F4E2C8" stroke="#E2C2A2" stroke-width="${n(1.4*s)}"/>`;
 [-1,1].forEach(k=>{const x0=k<0?wx-36*s:wx+ww-6*s,w=42*s,y0=wy-22*s,h=wh+50*s;const dd=k<0?`M${n(x0)} ${n(y0)} H${n(x0+w)} Q${n(x0+w*.55)} ${n(y0+h*.45)} ${n(x0+w*.85)} ${n(y0+h*.6)} Q${n(x0+w*.6)} ${n(y0+h*.8)} ${n(x0+w*.7)} ${n(y0+h)} H${n(x0)}Z`:`M${n(x0+w)} ${n(y0)} H${n(x0)} Q${n(x0+w*.45)} ${n(y0+h*.45)} ${n(x0+w*.15)} ${n(y0+h*.6)} Q${n(x0+w*.4)} ${n(y0+h*.8)} ${n(x0+w*.3)} ${n(y0+h)} H${n(x0+w)}Z`;
  d+=`<path d="${dd}" fill="#E8463A"/><path d="${dd}" fill="none" stroke="#B82A26" stroke-width="${n(1.4*s)}" opacity=".5"/><ellipse cx="${n(k<0?x0+w*.75:x0+w*.25)}" cy="${n(y0+h*.6)}" rx="${n(7*s)}" ry="${n(4*s)}" fill="#F2C24A"/>`});
 d+=`<rect x="${n(wx-40*s)}" y="${n(wy-28*s)}" width="${n(ww+80*s)}" height="${n(7*s)}" rx="${n(3.5*s)}" fill="#C8955E"/>`;
 // 全家福（牆上：只畫人形）
 if(!P){const fx=W*.3,fy=H*.2;d+=`<g transform="translate(${n(fx)} ${n(fy)}) scale(${s.toFixed(3)}) rotate(2)"><rect x="-40" y="-28" width="80" height="58" rx="4" fill="#C8955E"/><rect x="-34" y="-22" width="68" height="46" fill="#FFF8EC"/>
  ${[[-18,'#5A9AE8',9],[-6,'#FF7AA8',8.4],[6,'#FFB84A',5.6],[18,'#8FD08A',5.2]].map(([x,c,h])=>`<circle cx="${x}" cy="${n(16-h*1.7)}" r="${n(h*.45)}" fill="#F8D2B0"/><path d="M${n(x-h*.45)} 18 L${x} ${n(16-h*1.2)} L${n(x+h*.45)} 18Z" fill="${c}"/>`).join('')}<path d="${heart(0,-12,5)}" fill="#FF8FA8"/></g>`}
 // 上面：一串紅燈籠（會輕輕晃）
 const LX=P?[.24,.5,.78]:[.2,.36,.5,.64];d+=`<path d="M-400 ${n(10*s)} Q${n(W*.5)} ${n(44*s)} ${W+400} ${n(10*s)}" stroke="#B8862E" stroke-width="${n(2*s)}" fill="none"/>`;
 LX.forEach((fx,i)=>{const x=W*fx,t=fx,y=10*s+(1-(2*t-1)**2)*30*s,len=(i%2?34:52)*s,k=s*(P?.78:.92)*(i%2?.8:1);d+=`<circle cx="${n(x)}" cy="${n(y+len+12*k)}" r="${n(54*k)}" fill="url(#${g}lg)"/><g${A('rd4sw',i*1.3,5+i*.4)}><path d="M${n(x)} ${n(y)} V${n(y+len-28*k)}" stroke="#B8862E" stroke-width="${n(1.6*s)}"/>${T(x,y+len+12*k,k,lantern(g))}</g>`});
 // 右邊矮櫃：柚子、月餅、小橘子樹
 const kx=W*(P?.84:.9),kw=(P?100:140)*s,kh=66*s,ky=FY+6*s;
 d+=shadow(kx,ky+2*s,kw*.55,6*s,.16,'#5A2A1A')+`<rect x="${n(kx-kw/2)}" y="${n(ky-kh)}" width="${n(kw)}" height="${n(kh)}" rx="${n(6*s)}" fill="#C8804E"/><rect x="${n(kx-kw/2-4*s)}" y="${n(ky-kh-6*s)}" width="${n(kw+8*s)}" height="${n(9*s)}" rx="${n(4*s)}" fill="#E2A070"/><rect x="${n(kx-kw/2+8*s)}" y="${n(ky-kh+10*s)}" width="${n(kw-16*s)}" height="${n(kh-22*s)}" rx="${n(4*s)}" fill="#D8925E" stroke="#A8683E" stroke-width="${n(1.2*s)}"/><circle cx="${n(kx)}" cy="${n(ky-kh/2)}" r="${n(3.4*s)}" fill="#F2C24A"/>`;
 const top=ky-kh-6*s;
 // 柚子（堆起來）
 [[-.3,0],[-.16,0],[-.23,-1]].forEach(([fx,lv])=>{const x=kx+kw*fx,y=top-10*s-lv*16*s;d+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(11*s)}" fill="url(#${g}yz)"/><path d="M${n(x-5*s)} ${n(y-9*s)} Q${n(x)} ${n(y-14*s)} ${n(x+5*s)} ${n(y-9*s)}Z" fill="#D8E07A"/><path d="M${n(x)} ${n(y-10*s)} q${n(4*s)} ${n(-6*s)} ${n(9*s)} ${n(-4*s)}" stroke="#4E9A50" stroke-width="${n(2*s)}" fill="none"/><path d="M${n(x+4*s)} ${n(y-14*s)} q${n(6*s)} ${n(-2*s)} ${n(8*s)} ${n(2*s)} q${n(-5*s)} ${n(2*s)} ${n(-8*s)} ${n(-2*s)}Z" fill="#6CC08A"/>`});
 // 月餅（圓的、花紋）
 [[.06,0],[.2,0]].forEach(([fx])=>{const x=kx+kw*fx,y=top-6*s;d+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(11*s)}" ry="${n(6*s)}" fill="#C8803A"/><ellipse cx="${n(x)}" cy="${n(y-2*s)}" rx="${n(10*s)}" ry="${n(4.6*s)}" fill="#E8A85A"/><path d="${star5(x,y-2*s,4*s,2*s)}" fill="#C8803A" opacity=".7" transform="translate(0 0) scale(1)"/>`});
 // 小橘子樹（盆栽，櫃子旁邊地上）
 const nx=kx-kw/2-(P?24:34)*s,ny=FY+(P?26:30)*s;d+=shadow(nx,ny+2*s,22*s,5*s,.18,'#5A2A1A')+T(nx,ny,s*(P?.7:.85),`<path d="M-16 0 L-12 -22 H12 L16 0Z" fill="#E8463A"/><rect x="-15" y="-26" width="30" height="6" rx="2" fill="#F2C24A"/><path d="M0 -26 V-40" stroke="#7A5A3A" stroke-width="3"/><circle cx="0" cy="-58" r="24" fill="#4E9A5A"/><circle cx="-14" cy="-48" r="14" fill="#5AAE66"/><circle cx="14" cy="-50" r="15" fill="#5AAE66"/>
  ${[[-12,-60],[6,-68],[14,-52],[-4,-46],[-18,-46],[2,-58],[16,-64],[-8,-72]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#FFA43A"/><circle cx="${x-1.2}" cy="${y-1.2}" r="1.2" fill="#FFE0A8"/>`).join('')}<path d="M-4 -26 L-8 -14 M4 -26 L8 -14" stroke="#F2C24A" stroke-width="1.6"/>`);
 // 團圓飯：圓桌（紅桌巾）、魚、湯圓、水餃、筷子
 const tx=W*(P?.58:.47),ty=FY+(H-FY)*(P?.4:.42),tw2=(P?110:150)*s,tt=(P?24:28)*s;
 d+=shadow(tx,ty+tt*1.9,tw2*.8,tt*.5,.18,'#5A2A1A');
 d+=`<path d="M${n(tx-tw2*.6)} ${n(ty+tt*.2)} V${n(ty+tt*1.6)} M${n(tx+tw2*.6)} ${n(ty+tt*.2)} V${n(ty+tt*1.6)}" stroke="#8E4A2A" stroke-width="${n(6*s)}" stroke-linecap="round"/>`;
 d+=`<path d="M${n(tx-tw2)} ${n(ty)} A${n(tw2)} ${n(tt)} 0 0 0 ${n(tx+tw2)} ${n(ty)} V${n(ty+tt*.62)} A${n(tw2)} ${n(tt)} 0 0 1 ${n(tx-tw2)} ${n(ty+tt*.62)}Z" fill="#B82A26"/>`;
 for(let i=0;i<9;i++){const a=Math.PI*(i+.5)/9,x=tx-Math.cos(a)*tw2*.98,y=ty+Math.sin(a)*tt+tt*.62;d+=`<path d="M${n(x-6*s)} ${n(y-2*s)} Q${n(x)} ${n(y+5*s)} ${n(x+6*s)} ${n(y-2*s)}" stroke="#F2C24A" stroke-width="${n(1.4*s)}" fill="none"/>`}
 d+=`<ellipse cx="${n(tx)}" cy="${n(ty)}" rx="${n(tw2)}" ry="${n(tt)}" fill="url(#${g}tb)"/><ellipse cx="${n(tx)}" cy="${n(ty)}" rx="${n(tw2-6*s)}" ry="${n(tt-4*s)}" fill="none" stroke="#F2C24A" stroke-width="${n(1.6*s)}" opacity=".8"/>`;
 // 魚（盤子）
 d+=`<ellipse cx="${n(tx)}" cy="${n(ty-2*s)}" rx="${n(34*s)}" ry="${n(10*s)}" fill="url(#${g}rb)"/><path d="M${n(tx-22*s)} ${n(ty-3*s)} Q${n(tx-4*s)} ${n(ty-14*s)} ${n(tx+16*s)} ${n(ty-3*s)} Q${n(tx-4*s)} ${n(ty+7*s)} ${n(tx-22*s)} ${n(ty-3*s)}Z M${n(tx+14*s)} ${n(ty-3*s)} L${n(tx+26*s)} ${n(ty-10*s)} L${n(tx+24*s)} ${n(ty-3*s)} L${n(tx+26*s)} ${n(ty+4*s)}Z" fill="#FF9A5A"/><circle cx="${n(tx-14*s)}" cy="${n(ty-5*s)}" r="${n(1.6*s)}" fill="#3A2A2A"/><path d="M${n(tx-6*s)} ${n(ty-8*s)} q${n(4*s)} ${n(4*s)} 0 ${n(9*s)} M${n(tx+2*s)} ${n(ty-8*s)} q${n(4*s)} ${n(4*s)} 0 ${n(9*s)}" stroke="#E87A3A" stroke-width="${n(1.2*s)}" fill="none"/>`;
 // 湯圓兩碗
 [[-.55,0],[.55,0]].forEach(([fx],i)=>{const x=tx+tw2*fx,y=ty+tt*.1;d+=`<path d="M${n(x-16*s)} ${n(y-6*s)} Q${n(x-14*s)} ${n(y+10*s)} ${n(x)} ${n(y+10*s)} Q${n(x+14*s)} ${n(y+10*s)} ${n(x+16*s)} ${n(y-6*s)}Z" fill="#FFFFFF" stroke="#E2D2E2" stroke-width="${n(1*s)}"/><path d="M${n(x-14*s)} ${n(y+2*s)} H${n(x+14*s)}" stroke="#7FB0F0" stroke-width="${n(1.4*s)}"/><ellipse cx="${n(x)}" cy="${n(y-6*s)}" rx="${n(16*s)}" ry="${n(4*s)}" fill="#FFF2E2"/>${[[-7,'#FFFFFF'],[0,'#FFB8CC'],[7,'#FFFFFF'],[-3,'#FFB8CC'],[4,'#FFFFFF']].map(([dx,c],j)=>`<circle cx="${n(x+dx*s)}" cy="${n(y-(j>2?9:6)*s)}" r="${n(3.6*s)}" fill="${c}" stroke="#E8D2D8" stroke-width="${n(.6*s)}"/>`).join('')}`});
 // 水餃盤＋筷子
 {const x=tx-tw2*.25,y=ty-tt*.45;d+=`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(20*s)}" ry="${n(6*s)}" fill="url(#${g}rb)"/>${[-9,0,9].map(dx=>`<path d="M${n(x+dx*s-6*s)} ${n(y)} Q${n(x+dx*s)} ${n(y-9*s)} ${n(x+dx*s+6*s)} ${n(y)}Z" fill="#FFF8EC" stroke="#E2D2B8" stroke-width="${n(.8*s)}"/>`).join('')}`;
  const x2=tx+tw2*.28,y2=ty-tt*.42;d+=`<ellipse cx="${n(x2)}" cy="${n(y2)}" rx="${n(18*s)}" ry="${n(5.4*s)}" fill="url(#${g}rb)"/>${[-8,0,8].map((dx,j)=>`<circle cx="${n(x2+dx*s)}" cy="${n(y2-3*s)}" r="${n(4.4*s)}" fill="${['#8FD08A','#FFB84A','#FF8F8F'][j]}"/>`).join('')}`;
  d+=`<path d="M${n(tx+tw2*.7)} ${n(ty+tt*.3)} L${n(tx+tw2*.86)} ${n(ty-tt*.2)} M${n(tx+tw2*.74)} ${n(ty+tt*.34)} L${n(tx+tw2*.9)} ${n(ty-tt*.16)}" stroke="#C8302E" stroke-width="${n(1.8*s)}" stroke-linecap="round"/>`}
 // 兩張圓凳
 [[-1.08],[1.08]].forEach(([fx])=>{const x=tx+tw2*fx,y=ty+tt*1.4;d+=`<path d="M${n(x-10*s)} ${n(y)} V${n(y+22*s)} M${n(x+10*s)} ${n(y)} V${n(y+22*s)}" stroke="#8E4A2A" stroke-width="${n(4*s)}" stroke-linecap="round"/><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(18*s)}" ry="${n(6*s)}" fill="#D88A4E"/><ellipse cx="${n(x)}" cy="${n(y-1.6*s)}" rx="${n(16*s)}" ry="${n(4.6*s)}" fill="#E8A468"/>`});
 // 左下：兔子燈（地上，亮亮的）
 const rx=W*(P?.12:.74),ry=P?H*.835:H-16*s,rk=s*(P?.6:.85);
 d+=`<circle cx="${n(rx)}" cy="${n(ry-30*rk)}" r="${n(60*rk)}" fill="url(#${g}lg)"/>`+shadow(rx,ry+2*rk,30*rk,5*rk,.2,'#5A2A1A')+T(rx,ry,rk,`<circle cx="-16" cy="-4" r="6" fill="#E8463A"/><circle cx="16" cy="-4" r="6" fill="#E8463A"/><circle cx="-16" cy="-4" r="2.4" fill="#F2C24A"/><circle cx="16" cy="-4" r="2.4" fill="#F2C24A"/>
  <ellipse cx="0" cy="-26" rx="30" ry="20" fill="#FFF6EE"/><ellipse cx="-24" cy="-40" rx="13" ry="12" fill="#FFF6EE"/><ellipse cx="-30" cy="-60" rx="4.6" ry="13" fill="#FFF6EE" transform="rotate(-14 -30 -60)"/><ellipse cx="-20" cy="-60" rx="4.6" ry="13" fill="#FFF6EE" transform="rotate(8 -20 -60)"/>
  <ellipse cx="-30" cy="-60" rx="2" ry="8" fill="#FFB8C8" transform="rotate(-14 -30 -60)"/><ellipse cx="-20" cy="-60" rx="2" ry="8" fill="#FFB8C8" transform="rotate(8 -20 -60)"/><circle cx="-28" cy="-42" r="2.2" fill="#E8302E"/><circle cx="30" cy="-30" r="5" fill="#FFF6EE"/>
  <path d="M-10 -40 Q0 -30 14 -40 M-10 -22 Q4 -14 18 -24" stroke="#FF8FA8" stroke-width="2.4" fill="none"/><path d="M-6 -12 Q6 -8 20 -14" stroke="#7FC8F2" stroke-width="2.4" fill="none"/><path d="M10 -44 V-64 H18" stroke="#B8862E" stroke-width="2" fill="none"/><path d="M18 -64 L46 -80" stroke="#8A5A3A" stroke-width="3" stroke-linecap="round"/>`);
 // 粽子（掛在門邊）
 if(!P){const zx=dx+dw/2+40*s,zy=dt+30*s;d+=`<path d="M${n(zx)} ${n(zy-24*s)} V${n(zy+50*s)}" stroke="#C8962E" stroke-width="${n(1.4*s)}"/>`;[0,1,2].forEach(i=>{const y=zy+i*24*s;d+=`<path d="M${n(zx-10*s)} ${n(y)} L${n(zx+10*s)} ${n(y)} L${n(zx)} ${n(y+16*s)}Z" fill="#7CBF6A" stroke="#4E8A4A" stroke-width="${n(1*s)}"/><path d="M${n(zx-6*s)} ${n(y+5*s)} H${n(zx+6*s)}" stroke="#C8962E" stroke-width="${n(1.4*s)}"/>`})}
 return d}

/* ───────── 給遊戲用 ───────── */
const wrapL=fn=>function(W,H){LITE=lite();try{return fn(W,H)}finally{LITE=false}};
const ART={world13,mood14,school15,traffic17,festival19};
G.SCN5={};Object.keys(ART).forEach(k=>G.SCN5[k]=wrapL(ART[k]));
// 風車轉動（減少動態、流暢模式會停）
if(typeof document!=='undefined'&&!document.getElementById('zc5css')){const st=document.createElement('style');st.id='zc5css';st.textContent=
 '@media (prefers-reduced-motion:no-preference){.zc5spin{animation:zc5spin 14s linear infinite;transform-box:view-box;transform-origin:0 0}}@keyframes zc5spin{to{transform:rotate(360deg)}}.lite .zc5spin{animation:none!important}';
 (document.head||document.documentElement).appendChild(st)}
