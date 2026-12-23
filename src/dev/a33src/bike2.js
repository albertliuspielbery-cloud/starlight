/* ---------- 2. 一台有人騎的腳踏車（SVG，會動的地方留 id） ---------- */
// 腿：髖→踏板，兩段一樣長，膝蓋往前彎
const legD=(hx,hy,a)=>{const fx=Math.cos(a)*10,fy=-28+Math.sin(a)*10-3,l=29;const dx=fx-hx,dy=fy-hy,d=Math.min(l*2-.5,Math.hypot(dx,dy));const m=Math.sqrt(Math.max(0,l*l-d*d/4));const kx=(hx+fx)/2+dy/d*m,ky=(hy+fy)/2-dx/d*m;return [`M${hx} ${hy} L${n1(kx)} ${n1(ky)} L${n1(fx)} ${n1(fy)}`,n1(fx),n1(fy)]};
const shoe=c=>P('M-7 -4 Q-7 -8 -2 -8 Q2 -7 5 -4 Q12 -3 12 1 Q12 3.500 9 3.500 H-5 Q-8 3.500 -7 -4Z',c)+P('M-7.500 1 H12 Q12 3.500 9 3.500 H-5 Q-8 3.500 -7.500 1Z','#FFFFFF')+R(-9,3.500,20,4,2,'#8A7AB0');
// 車燈的光：另外一張不會動的圖（跟著車子移動，不用每一格重畫，舊 iPad 才順）
const beamSVG=len=>{const u=uid('q');return `<svg class="rdbeam" viewBox="-124 -196 216 206" overflow="visible" aria-hidden="true">${D(`<linearGradient id="${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFE4" stop-opacity="1"/><stop offset=".45" stop-color="#FFF9B8" stop-opacity=".72"/><stop offset="1" stop-color="#FFEFA0" stop-opacity="0"/></linearGradient>`,glow(u+'g','#FFF8C0',.95),glow(u+'p','#FFFBD0',.95),glow(u+'r','#FF5A6A',.9))}${P(`M86 -76 L${86+len} -84 Q${n1(104+len)} -40 ${86+len} 4 L${n1(86+len*.42)} 4 L86 -65Z`,`url(#${u})`)}${E(86+len*.72,1,len*.40,12,`url(#${u}p)`)}${C(88,-71,30,`url(#${u}g)`)}${C(-64,-52,20,`url(#${u}r)`)}</svg>`};
const lampF=()=>`<g class="rdlamp">${R(74,-77,9,11,3,'#6A5A8A')}${P('M80 -80 Q90 -80 91 -71 Q90 -62 80 -62 Q77 -71 80 -80Z','#DDE4F4')}${E(89,-71,4.200,7.600,'#FFFFFF')}${E(89.500,-71,2.600,5.400,'#FFF6A8')}</g>`;
const lampR=()=>{return `<g class="rdlamp">${R(-68,-57,8,10,3,'#6A5A8A')}${E(-67,-52,4,5.600,'#FF4A5C')}${E(-68,-54,1.400,1.900,'#FFD0D4')}</g>`};
function riderSVG(cfg,o){o=o||{};const mom=o.mom;const top=mom?{html:momTop(),skin:'#FFE4D4',legc:'#7FA8E8'}:heroTop(cfg);const lc=top.legc||top.skin;const id=o.id||'rdh';const sk2=mom?'#FFE27A':'#7EC6F0';
 return `<svg class="rdsvg" id="${id}" viewBox="-124 -196 216 206" overflow="visible" aria-hidden="true">${E(2,1,66,5.500,'#241A4A','opacity=".18"')}<g class="rdall"><g class="rddeco">${mom?'':deco(cfg.d)}</g>
  <g transform="translate(-46 -28)"><g class="rdw">${wheel(cfg.w)}</g></g><g transform="translate(50 -28)"><g class="rdw">${wheel(cfg.w)}</g></g>
  <path class="rdlegB" d="" fill="none" stroke="${lc}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" style="filter:brightness(.92)"/><g class="rdshB">${shoe(sk2)}</g>
  ${frame(cfg.c)}<g transform="translate(0 -28)"><g class="rdcr"><path d="M0 0 H10 M0 0 H-10" stroke="#C9D2E6" stroke-width="4" stroke-linecap="round"/></g></g>${crank()}
  <path class="rdlegF" d="" fill="none" stroke="${lc}" stroke-width="8.600" stroke-linecap="round" stroke-linejoin="round"/><g class="rdshF">${shoe(sk2)}</g>
  <g class="rdbob">${top.html}</g>
  <g transform="translate(58 -62)" class="rdbsk" data-p="b">${basket(cfg.b,'')}</g><g transform="translate(38 -87)" class="rdbel" data-p="l">${bell(cfg.l)}</g>${o.lamp?lampR()+lampF():''}</g></svg>`}
function rider(el){const q=s=>el.querySelector(s),qa=s=>[...el.querySelectorAll(s)];const r={el,wh:qa('.rdw'),lb:q('.rdlegB'),lf:q('.rdlegF'),sb:q('.rdshB'),sf:q('.rdshF'),cr:q('.rdcr'),bob:q('.rdbob'),all:q('.rdall'),spin:q('.rdspin'),rib:qa('.rdr'),bal:q('.rdbal'),hair:q('.rdhair'),skirt:q('.rdskirt'),wing:qa('.rdwing'),flag:q('.rdflag'),a:.6,w:0,s:0,t:0};
 r.pose=(dist,ped,sp,dt,slope)=>{r.t+=dt;r.w+=dist/28*57.3;r.a+=ped;r.wh.forEach(e=>e.setAttribute('transform',`rotate(${n1(r.w%360)})`));if(r.cr)r.cr.setAttribute('transform',`rotate(${n1(r.a*57.3%360)})`);
  const A=legD(-20,-70,r.a+Math.PI),B0=legD(-12,-69,r.a);r.lb.setAttribute('d',A[0]);r.sb.setAttribute('transform',`translate(${A[1]} ${A[2]})`);r.lf.setAttribute('d',B0[0]);r.sf.setAttribute('transform',`translate(${B0[1]} ${B0[2]})`);
  const calm=CALM();const b=calm?0:Math.sin(r.a*2)*Math.min(1.4,sp*1.4);r.bob.setAttribute('transform',`translate(0 ${n1(b)})`);if(slope!=null)r.all.setAttribute('transform',`rotate(${n1(slope)} 0 -14)`);
  if(calm)return;const f=Math.min(1.5,sp);if(r.spin){r.s+=(20+f*560)*dt;r.spin.setAttribute('transform',`rotate(${n1(r.s%360)})`)}
  if(r.rib.length)r.rib.forEach((e,i)=>{const k=r.t*(3+f*5)+i*.8,m=8+f*4,dr=(1-Math.min(1,f*1.4))*26;e.setAttribute('d',`M-46 ${-64+i*3} C-${66-dr*.4} ${n1(-76+i*9+Math.sin(k)*m+dr*.5)} -${n1(84-dr)} ${n1(-54+i*8+Math.sin(k+1.4)*m+dr)} -${n1(110-dr*1.5)} ${n1(-74+i*13+Math.sin(k+2.6)*m+dr*1.6)}`)});
  if(r.bal)r.bal.setAttribute('transform',`rotate(${n1(-f*13+Math.sin(r.t*2)*3)} -46 -54)`);if(r.flag)r.flag.setAttribute('transform',`translate(0 ${n1(Math.sin(r.t*(4+f*5))*2)}) skewY(${n1(Math.sin(r.t*(3+f*5))*(3+f*3))})`);
  r.wing.forEach((e,i)=>e.setAttribute('transform',`rotate(${n1(Math.sin(r.t*(4+f*7)+i*.4)*(6+f*7))} -42 -58)`));
  if(r.hair)r.hair.style.transform=`skewX(${n1(f*5+Math.sin(r.t*4)*f*1.6)}deg)`;if(r.skirt)r.skirt.style.transform=`skewX(${n1(f*3+Math.sin(r.t*5)*f*1.8)}deg)`};
 r.pose(0,0,0,0);return r}
