/* ================= 3.3 休息時間、今天玩夠了 換成晚安房間（n34a7_night.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換樣子：倒數、句子、語音、休息完抽禮物、家長長按的小按鈕都照 2.2 的 SCREENS.rest／limit／restDone，沒有動。
 *  1 休息時間、今天玩夠了：星星燈亮著的房間，主角蓋著被子睡著了，寵物睡在旁邊的小籃子裡。倒數是牆上的圓時鐘。
 *  2 休息好了：同一個房間變成早上，太陽出來，主角和寵物起床了，三個禮物盒大大的。
 * 閉眼睛：主角用畫好的眼皮；寵物找到眼睛那一組（.blink）量位置，換成彎彎的線。window.__a34oldrs=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const $1=(s,r)=>(r||document).querySelector(s);const BOY=()=>{try{return window.HERO==='prince'}catch(e){return false}};
const lite=()=>{try{return !!reduced||document.body.classList.contains('lite')}catch(e){return false}};
/* ---------- 房間（day＝早上）：fy 地板線、cx 床的中心 ---------- */
const room=(o)=>(W,H)=>{const K=MENU34.K,{E,C,R,P,L,T,G,GX,GR,GW,OP,SH,n,rng,rope,dk,lt}=K;const p=H>W,u=Math.min(p?W/390:W/900,H/(p?700:520)),fy=o.fy,d=o.day,low=H<430;let s='';
 s+=R(0,0,W,fy+4,d?G('#FFEFD2','#FFE3C4','#FFD9C0'):G('#40407E','#5C559C','#8A72B4'));
 const r=rng(41);for(let y=26*u;y<fy-30*u;y+=46*u)for(let x=(Math.round(y/(46*u))%2?20:44)*u;x<W;x+=48*u)s+=P(`M${n(x)} ${n(y-4*u)}l${n(1.3*u)} ${n(2.7*u)} ${n(2.7*u)} ${n(1.3*u)} ${n(-2.7*u)} ${n(1.3*u)} ${n(-1.3*u)} ${n(2.7*u)} ${n(-1.3*u)} ${n(-2.7*u)} ${n(-2.7*u)} ${n(-1.3*u)} ${n(2.7*u)} ${n(-1.3*u)}Z`,d?'#FFFFFF':'#FFE9B0',OP(d?.55:.16));
 // 窗戶
 const ww=(o.ww||132)*u,wh=ww*1.12,wx=o.wx*W,wy=o.wy;const win=()=>{let q=R(wx-ww/2-9*u,wy-9*u,ww+18*u,wh+18*u,d?'#FFFFFF':'#D9CCF2',16*u)+R(wx-ww/2,wy,ww,wh,d?G('#7CC8F4','#D6F1FF'):G('#1C2766','#4353A6'),9*u);
  if(d)q+=C(wx+ww*.2,wy+wh*.3,ww*.36,GW('#FFF3B8',.9))+C(wx+ww*.2,wy+wh*.3,ww*.15,GR('#FFF8D8','#FFD75A'))+E(wx-ww*.2,wy+wh*.42,ww*.17,ww*.05,'#FFFFFF',OP(.95))+E(wx-ww*.26,wy+wh*.38,ww*.08,ww*.06,'#FFFFFF');
  else{q+=C(wx+ww*.16,wy+wh*.3,ww*.4,GW('#FFF1B8',.75))+C(wx+ww*.16,wy+wh*.3,ww*.17,GR('#FFFBE6','#FFE490'))+C(wx+ww*.11,wy+wh*.27,ww*.03,'#F5D27C',OP(.7))+C(wx+ww*.22,wy+wh*.34,ww*.022,'#F5D27C',OP(.7));for(let i=0;i<9;i++)q+=C(wx-ww*.42+r()*ww*.84,wy+wh*(.08+r()*.5),(1+r()*1.5)*u,'#FFF6D0',OP(.9))}
  q+=P(`M${n(wx-ww/2)} ${n(wy+wh*.8)}Q${n(wx-ww*.2)} ${n(wy+wh*.62)} ${n(wx+ww*.1)} ${n(wy+wh*.78)}T${n(wx+ww/2)} ${n(wy+wh*.72)}V${n(wy+wh-6*u)}Q${n(wx+ww/2)} ${n(wy+wh)} ${n(wx+ww/2-9*u)} ${n(wy+wh)}H${n(wx-ww/2+9*u)}Q${n(wx-ww/2)} ${n(wy+wh)} ${n(wx-ww/2)} ${n(wy+wh-9*u)}Z`,d?G('#A6DE92','#7CC878'):G('#36458E','#2C3676'));
  q+=R(wx-2.6*u,wy,5.2*u,wh,d?'#FFFFFF':'#D9CCF2')+R(wx-ww/2,wy+wh*.5-2.6*u,ww,5.2*u,d?'#FFFFFF':'#D9CCF2')+R(wx-ww/2-15*u,wy+wh+7*u,ww+30*u,9*u,d?'#FFF6EA':'#E6DBF8',4*u);
  const cu=(k)=>{const x0=wx+k*(ww/2+16*u),x1=wx+k*ww*.3;return P(`M${n(x0)} ${n(wy-14*u)}H${n(x1)}Q${n(wx+k*ww*.34)} ${n(wy+wh*.45)} ${n(wx+k*ww*.5)} ${n(wy+wh*.66)}Q${n(wx+k*ww*.46)} ${n(wy+wh*.86)} ${n(wx+k*ww*.42)} ${n(wy+wh+12*u)}H${n(x0)}Z`,G('#FFB3CB',d?'#FF93B4':'#E07FA6'))+L(`M${n(x0-k*7*u)} ${n(wy)}V${n(wy+wh)}M${n(x0-k*16*u)} ${n(wy)}Q${n(x0-k*18*u)} ${n(wy+wh*.4)} ${n(x0-k*13*u)} ${n(wy+wh*.66)}`,'#FFFFFF',2*u,OP(.3))+R(wx+k*ww*.5-7*u,wy+wh*.62,14*u,7*u,'#FFD66B',3*u)};
  return q+cu(-1)+cu(1)+R(wx-ww/2-22*u,wy-20*u,ww+44*u,8*u,'#C99566',4*u)+C(wx-ww/2-22*u,wy-16*u,6.4*u,'#FFD66B')+C(wx+ww/2+22*u,wy-16*u,6.4*u,'#FFD66B')};
 s+=win();
 // 星星燈串
 const ST='M0 -9 L2.6 -3 9 -2.6 4.2 1.8 5.6 8.2 0 4.8 -5.6 8.2 -4.2 1.8 -9 -2.6 -2.6 -3Z';s+=rope(-10*u,W+10*u,(low?4:10)*u,(low?12:p?20:26)*u,p?7:12,(x,y,i)=>(d?'':C(x,y+8*u,22*u,GW('#FFE08A',.75)))+T(x,y+8*u,1.05*u,P(ST,['#FFE07A','#FFB6CE','#B9E4FF'][i%3],' stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"'),i%2?10:-8),d?'#E0A878':'#B7A2DC');
 // 書架、小熊
 if(o.sy){const sx=o.sx*W,sy=o.sy;s+=R(sx-52*u,sy,104*u,8*u,'#C99566',3*u)+[[-44,30,'#FF9FBC'],[-34,24,'#8CC4F2'],[-25,34,'#FFD66B'],[-14,27,'#93D68A']].map(([x,h,c])=>R(sx+x*u,sy-h*u,8.6*u,h*u,c,1.6*u)+R(sx+(x+1.6)*u,sy-(h-5)*u,5.4*u,2.4*u,'#FFFFFF',1*u,OP(.7))).join('');
  s+=T(sx+22*u,sy,u*.92,C(-9,-33,5.6,'#C98E5C')+C(9,-33,5.6,'#C98E5C')+C(-9,-33,3,'#F2C79C')+C(9,-33,3,'#F2C79C')+E(0,-10,13,11,'#D29A68')+E(0,-8,7.6,7,'#F2D3AE')+C(0,-25,12,'#D29A68')+E(0,-21,5.4,4.2,'#F6DFC4')+L('M-6 -27q2 1.800 4 0M2 -27q2 1.800 4 0','#5A3A2A',1.5)+E(0,-22.6,1.9,1.4,'#5A3A2A')+E(-10,-3,5,4,'#C98E5C')+E(10,-3,5,4,'#C98E5C')+P('M-6 -14L0 -11 6 -14 6 -9 0 -11 -6 -9Z','#FF7FA6'))}
 // 地板
 s+=R(0,fy,W,H-fy+2,d?G('#F2C894','#E2AE76'):G('#A27A8C','#7E5C78'));for(let i=1;i<6;i++){const y=fy+(H-fy)*Math.pow(i/6,1.35);s+=R(0,y,W,1.6*u,d?'#C98F58':'#5E4262',0,OP(.35))}
 s+=R(0,fy-9*u,W,11*u,d?'#FFFFFF':'#B9A4DA',0,OP(.9))+R(0,fy,W,3*u,'#3A2A5A',0,OP(.14));
 const rx=o.cx*W,ry=fy+Math.min(H-fy,130*u)*.56,rw=(o.bw||300*u)*.72;s+=E(rx,ry,rw,rw*.17,d?'#FFF4D6':'#C3A7DE')+E(rx,ry,rw*.86,rw*.135,d?'#FFD6E2':'#A98CCB')+E(rx,ry,rw*.7,rw*.1,d?'#FFF4D6':'#C3A7DE');
 if(!d)s+=C(o.lx,o.ly,300*u,GW('#FFD58A',.7));
 return s};
/* ---------- 床和主角（420×300；床頭板、枕頭、頭、被子、小籃子） ---------- */
const Q=(a,b)=>`<linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">${b.map((c,i)=>`<stop offset="${i/(b.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const skinC=()=>{try{return (typeof SKT!=='undefined'&&SKT[S.look.skin])||SKIN}catch(e){return '#FFE4D4'}};
let uq=0;function bed(){const u='n34'+(++uq),b=BOY(),q=b?['#A9C8FF','#6E97E8']:['#FFC2DA','#F08DB4'],by=b?51:53;let hd='';try{const lk=Object.assign({},S.look,{head:'',prop:'',back:'',pet:'',dress:b?'b_pajama':'pajama'});hd=princess(lk,'class="r34hd"','22 8 76 68');hd=hd.replace(/<\/svg>\s*$/,[51,69].map(x=>`<ellipse cx="${x}" cy="${by}" rx="6.6" ry="6.4" fill="${skinC()}"/><path d="M${x-4.8} ${by+.4}Q${x} ${by+4.4} ${x+4.8} ${by+.4}" fill="none" stroke="#3A2A5C" stroke-width="1.7" stroke-linecap="round"/>`).join('')+'</svg>')}catch(e){}
 const star=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-1.5708+i*.62832,k=i%2?r*.5:r;d+=(i?'L':'M')+(x+Math.cos(a)*k).toFixed(1)+' '+(y+Math.sin(a)*k).toFixed(1)}return `<path d="${d}Z" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`};
 return `<div class="r34bed"><svg class="r34a" viewBox="0 0 420 300" aria-hidden="true"><defs>${Q(u+'h',['#F0C795','#C98F5C'])}${Q(u+'p',['#FFFFFF','#E9E2F8'])}${Q(u+'m',['#FFFFFF','#E4DCF2'])}${Q(u+'t',['#E2AE76','#B57A48'])}<radialGradient id="${u}g"><stop offset="0" stop-color="#FFF0B4" stop-opacity=".95"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="170" cy="286" rx="160" ry="10" fill="#3A2A5A" opacity=".22"/>
  <path d="M40 268V84Q40 34 90 34Q110 34 122 24Q170 -8 218 24Q230 34 250 34Q300 34 300 84V268Z" fill="url(#${u}h)"/><path d="M56 268V92Q56 52 96 50Q116 49 130 38Q170 12 210 38Q224 49 244 50Q284 52 284 92V268Z" fill="#FFF3DF" opacity=".55"/>${star(170,42,11,'#FFD66B')}
  <rect x="34" y="196" width="272" height="74" rx="18" fill="url(#${u}m)"/><rect x="42" y="262" width="20" height="24" rx="7" fill="#B57A48"/><rect x="278" y="262" width="20" height="24" rx="7" fill="#B57A48"/>
  <path d="M84 96Q80 80 98 80Q170 70 242 80Q260 80 256 96Q264 134 256 168Q258 182 242 182H98Q82 182 84 168Q76 134 84 96Z" fill="url(#${u}p)"/><path d="M96 92Q170 82 244 92" stroke="#D8CCEE" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>
  <circle cx="352" cy="104" r="78" fill="url(#${u}g)" class="r34gl"/><rect x="318" y="188" width="72" height="88" rx="10" fill="url(#${u}t)"/><rect x="312" y="180" width="84" height="12" rx="6" fill="#F0C795"/><rect x="327" y="202" width="54" height="26" rx="6" fill="#F0C795" opacity=".6"/><circle cx="354" cy="215" r="4" fill="#FFF3DF"/>
  <ellipse cx="352" cy="178" rx="20" ry="5" fill="#C98F5C"/><rect x="348" y="136" width="8" height="42" rx="4" fill="#E2AE76"/><path d="M326 138L336 96Q337 92 342 92H362Q367 92 368 96L378 138Q352 146 326 138Z" fill="#FFE9A6"/><path d="M326 138Q352 146 378 138" stroke="#FFC94D" stroke-width="4" fill="none" stroke-linecap="round"/></svg>
  <span class="r34h">${hd}</span>
  <svg class="r34q" viewBox="0 0 420 300" aria-hidden="true"><defs>${Q(u+'q',q)}</defs><g class="r34br"><path d="M28 206Q30 176 62 174Q118 160 170 166Q222 160 278 174Q310 176 312 206V258Q312 276 294 276H46Q28 276 28 258Z" fill="url(#${u}q)"/>
   <path d="M28 206Q30 176 62 174Q118 160 170 166Q222 160 278 174Q310 176 312 206Q300 196 276 198Q222 186 170 192Q118 186 64 198Q40 196 28 206Z" fill="#FFFDF6"/>
   <path d="M120 214Q132 240 124 270M222 212Q208 240 216 270" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".45"/>${[[74,226,9],[108,252,7],[150,222,7],[172,252,9],[204,226,8],[244,250,8],[276,224,9]].map(([x,y,r],i)=>i%2?`<path d="M${x} ${y+r}C${x-r*1.7} ${y-r*.2} ${x-r*.8} ${y-r*1.3} ${x} ${y-r*.4}C${x+r*.8} ${y-r*1.3} ${x+r*1.7} ${y-r*.2} ${x} ${y+r}Z" fill="#FFF4C8" opacity=".9"/>`:star(x,y,r,'#FFF4C8')).join('')}
   <ellipse cx="136" cy="177" rx="12" ry="9" fill="${skinC()}"/><ellipse cx="204" cy="177" rx="12" ry="9" fill="${skinC()}"/></g>
   <g class="r34z" fill="none" stroke="#FFF4C8" stroke-linecap="round" stroke-linejoin="round"><path d="M238 66h16l-16 18h16" stroke-width="5"/><path d="M264 38h12l-12 14h12" stroke-width="4"/><path d="M284 16h9l-9 11h9" stroke-width="3.400"/></g></svg></div>
  <div class="r34pt"><svg class="r34a" viewBox="0 0 200 160" aria-hidden="true"><defs>${Q(u+'b',['#E2B07A','#B57A48'])}</defs><ellipse cx="100" cy="150" rx="88" ry="8" fill="#3A2A5A" opacity=".22"/><path d="M12 92Q12 58 100 58Q188 58 188 92Z" fill="#A86E40"/><ellipse cx="100" cy="98" rx="80" ry="24" fill="#FFF3DF"/></svg><span class="r34p">${(()=>{try{return myPet()}catch(e){return ''}})()}</span>
   <svg class="r34q" viewBox="0 0 200 160" aria-hidden="true"><g class="r34br"><path d="M30 112Q36 90 62 94Q100 84 138 94Q164 90 170 112V128H30Z" fill="${q[0]}"/><path d="M30 112Q36 90 62 94Q100 84 138 94Q164 90 170 112Q136 104 100 106Q64 104 30 112Z" fill="#FFFDF6"/></g><path d="M8 100Q100 132 192 100L180 140Q178 150 166 150H34Q22 150 20 140Z" fill="url(#${u}b)"/><path d="M8 100Q100 132 192 100" stroke="#F0C795" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M26 124Q100 146 174 124M40 116V148M70 122V150M100 124V150M130 122V150M160 116V148" stroke="#8E5A32" stroke-width="2.600" fill="none" opacity=".35"/>
   <g class="r34z" fill="none" stroke="#FFF4C8" stroke-linecap="round" stroke-linejoin="round"><path d="M150 30h11l-11 13h11" stroke-width="4"/><path d="M168 10h8l-8 10h8" stroke-width="3"/></g></svg></div>`}
/* 寵物閉上眼睛 */
function shut(box){try{const sv=$1('svg',box);if(!sv)return;const NS='http://www.w3.org/2000/svg';sv.querySelectorAll('.blink').forEach(g=>{const es=[...g.querySelectorAll('ellipse,circle')].map(e=>{const q=e.getBBox();return {x:q.x+q.width/2,y:q.y+q.height/2,r:q.width/2}}).filter(e=>e.r>1.6).sort((a,b)=>b.r-a.r);const pk=[];es.forEach(e=>{if(!pk.some(z=>Math.abs(z.x-e.x)<z.r*1.4))pk.push(e)});if(!pk.length||pk.length>2)return;
  const h=document.createElementNS(NS,'g');h.innerHTML=pk.map(e=>`<path d="M${(e.x-e.r*1.05).toFixed(1)} ${e.y.toFixed(1)}q${(e.r*1.05).toFixed(1)} ${(e.r*.95).toFixed(1)} ${(e.r*2.1).toFixed(1)} 0" fill="none" stroke="#3A2A3A" stroke-width="${Math.max(1.3,e.r*.42).toFixed(1)}" stroke-linecap="round"/>`).join('');[...g.childNodes].forEach(c=>{if(c.style)c.style.display='none'});g.classList.remove('blink');g.appendChild(h)})}catch(e){}}
let cur=null;
function layout(){const c=cur;if(!c||!c.bg.isConnected)return;const h=c.h,sc=c.bg,W=sc.clientWidth,H=sc.clientHeight;if(W<40)return;const ls=W>H,low=ls&&H<430;h.classList.toggle('ls',ls);h.classList.toggle('low',low);sc.classList.toggle('ls',ls);
 const B=sc.getBoundingClientRect(),sh=$1('.rshow svg',h),q=$1('.restpet',h)||$1('.r34up',h)||sh,box=q&&($1('.r34in',q)||sh);let fy=H*.72,cx=.5,bw=W*.7,lx=W*.7,ly=H*.4;const u=Math.min(ls?W/900:W/390,H/(ls?520:700));
 if(q&&box){if(!c.day){const w=Math.min(q.clientWidth,(q.clientHeight-(low?10:0))*1.18,ls?760:Math.max(640,W*.86));box.style.width=Math.max(120,Math.round(w))+'px'}const r=box.getBoundingClientRect();if(r.width>20){fy=Math.min(H-24,r.bottom-B.top-r.height*(c.day?.14:.2));cx=(r.left+r.width/2-B.left)/W;bw=box===sh?r.width*2:r.width;lx=r.left-B.left+r.width*.704;ly=r.top-B.top+r.height*.245}}
 const t=(c.day&&!ls&&$1('.rtip',h))||$1('.gtitle',h),tb=t?t.getBoundingClientRect().bottom-B.top:90,ring=!!$1('.restring',h);let o;
 if(ls)o=c.day?{wx:.15,wy:Math.max(48*u,H*.12),ww:low?84:124,sx:.88,sy:low?0:H*.32}:{wx:.905,wy:Math.max(52*u,H*.13),ww:low?92:124,sx:.2,sy:!low&&!ring?H*.3:0};
 else o={wx:.25,wy:tb+30*u,ww:H/W>1.9?132:118,sx:.8,sy:ring&&!c.day?0:tb+110*u};
 if(!o.ww)o.wy=-900;Object.assign(o,{day:c.day,fy,cx,bw,lx,ly});MENU34.paint(sc,room(o),{key:'n34'+JSON.stringify([c.day?1:0,Math.round(fy),Math.round(cx*W),Math.round(bw),Math.round(o.wy),o.ww,ring])})}
function put(h,day){if(window.__a34oldrs||!window.MENU34||!h)return;const scr=h.parentNode;let bg=$1('.r34bg',scr);if(!bg){bg=document.createElement('div');bg.className='r34bg m34s';bg.setAttribute('aria-hidden','true');scr.insertBefore(bg,h)}
 h.classList.add('r34');h.classList.toggle('day',!!day);h.classList.remove('dim');cur={h,bg,day};
 if(!day){const q=$1('.restpet',h);if(q){q.innerHTML='<span class="r34in">'+bed()+'</span>';shut($1('.r34p',q))}const t=$1('.rtip',h);if(t)t.innerHTML=t.innerHTML.replace(/<br>/g,'<br class="r34brk">')}
 h.querySelectorAll('.rtip').forEach(x=>{if(window.PH34)PH34(x)});layout();requestAnimationFrame(layout)}
const up=()=>`<div class="r34up" aria-hidden="true"><span class="r34in"><span class="a">${princess(S.look)}</span><span class="b">${myPet()}</span></span></div>`;
{const _r=SCREENS.rest;SCREENS.rest=function(){const r=_r.apply(this,arguments);try{const h=$1('#screen .restscr');if(h&&!h.classList.contains('r34'))put(h,false)}catch(e){console.log('n34a7 rest',e)}return r}}
{const _l=SCREENS.limit;SCREENS.limit=function(){const r=_l.apply(this,arguments);try{const h=$1('#screen .restscr');if(h){put(h,false);h.classList.add('lim')}}catch(e){console.log('n34a7 limit',e)}return r}}
{const _d=restDone;restDone=function(){const r=_d.apply(this,arguments);try{const h=$1('#screen .restscr');if(h&&$1('.rgifts',h)&&!$1('.r34up',h)&&!window.__a34oldrs){h.insertAdjacentHTML('beforeend',up());put(h,true);const mo=new MutationObserver(()=>{if(!h.isConnected){mo.disconnect();return}if($1('#rok',h)){mo.disconnect();h.classList.add('got');if(!$1('.rshow',h)&&!$1('.r34up',h))h.insertAdjacentHTML('beforeend',up());cur={h,bg:cur.bg,day:true};requestAnimationFrame(layout)}});mo.observe(h,{childList:true})}}catch(e){console.log('n34a7 done',e)}return r}}
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{try{layout()}catch(e){}},160)});
window.NIGHT34={room,bed,shut,layout};
const css=document.createElement('style');css.id='a34css7';css.textContent=`
#screen .r34bg{position:absolute;inset:0;margin:4px;z-index:0;background:#5C559C}
#screen .restscr.r34{position:relative;z-index:1;box-sizing:border-box;justify-content:flex-start;gap:10px;padding:34px 18px 18px;border-radius:26px}
.r34 .gtitle{order:0;flex:none;margin:0;padding:6px 30px 9px;font-size:clamp(28px,4.400vmin,42px);color:#fff;text-shadow:0 2px 0 rgba(50,30,110,.5);background:linear-gradient(180deg,#A48DF0,#7458CE);border:4px solid #FFE7A0;border-radius:24px;box-shadow:0 0 0 2px #E0A83A,0 6px 14px rgba(30,14,70,.35)}
.r34.day .gtitle{background:linear-gradient(180deg,#FF93BA,#E25782);text-shadow:0 2px 0 rgba(120,20,60,.45)}
.r34:not(.ls) .restring,.r34:not(.ls)>p.small{align-self:flex-end}.r34:not(.ls) .restring{margin-right:7%!important}.r34:not(.ls)>p.small{width:calc(14% + clamp(116px,17vmin,150px));min-width:132px;text-align:center}
.r34 .restring{order:1;flex:none;width:clamp(116px,17vmin,150px);height:clamp(116px,17vmin,150px);border-radius:50%;background:radial-gradient(circle at 40% 34%,#FFFFFF,#FFF1CC);box-shadow:0 0 0 7px #E2AE76,0 0 0 10px #FFF3DF,0 0 34px 10px rgba(255,224,140,.45);margin:10px 0 4px}
.r34 .restring svg{width:100%;height:100%}.r34 .restring b{color:#5A3FA8!important;font-size:clamp(28px,4.400vmin,38px)}
.r34 .restring .rr0{stroke:#EFDDB6}.r34 .restring .rr1{stroke:#F2A83A}
.r34>p.small{order:2;flex:none;margin:0;color:#FFF4D0;font-size:18px;text-shadow:0 1px 3px rgba(30,14,70,.6)}
.r34 .restpet{order:3;flex:1 1 0;min-height:0;height:auto;width:100%;display:flex;align-items:flex-end;justify-content:center;gap:0}
.r34 .rtip{order:4;flex:none;margin:0;max-width:640px;box-sizing:border-box;background:rgba(255,252,242,.95);color:#4A3560;border:3px solid #F4C65E;border-radius:24px;padding:12px 20px;font-size:clamp(20px,2.800vmin,27px);line-height:1.5;text-wrap:balance;box-shadow:0 5px 0 rgba(120,80,30,.25)}
.r34 .hold{order:5;flex:none;min-height:44px;font-size:16px}
.r34in{position:relative;display:block;height:100%;aspect-ratio:1.18;max-width:100%;max-height:100%}
.r34 .restpet .r34in{height:auto;flex:none;max-width:none;max-height:none}
.r34bed{position:absolute;left:0;top:0;width:84%;aspect-ratio:1.4}.r34 .restpet svg,.r34up svg{display:block}
.r34bed>svg,.r34pt>svg{position:absolute;inset:0;width:100%!important;height:100%!important}
.r34h{position:absolute;left:24.500%;top:22%;width:32%;aspect-ratio:1.118}.r34h svg{width:100%!important;height:100%!important;overflow:hidden!important}
.r34pt{position:absolute;right:0;bottom:0;width:46%;aspect-ratio:1.25}
.r34p{position:absolute;left:23%;bottom:22%;width:54%;height:76%;display:flex;align-items:flex-end;justify-content:center}.r34p svg{width:auto!important;height:100%!important;max-width:100%}
.r34br,.r34h{animation:r34br 4.200s ease-in-out infinite}.r34h{animation-name:r34hd}
@keyframes r34br{50%{transform:translateY(-2.500px)}}@keyframes r34hd{50%{translate:0 -1.500px}}
.r34z{animation:r34zz 4.200s ease-in-out infinite}@keyframes r34zz{0%,100%{opacity:.25;transform:translateY(5px)}50%{opacity:1;transform:translateY(-3px)}}
.r34gl{animation:r34gl 5s ease-in-out infinite}@keyframes r34gl{50%{opacity:.75}}
.r34 .rgifts{order:2;flex:none;display:flex;flex-wrap:nowrap;justify-content:center;gap:3%;width:min(100%,620px);margin:auto 0 0}.r34 .rgifts{position:relative;padding:0 2% 15px;box-sizing:border-box}.r34 .rgifts::before,.r34 .rgifts::after{content:'';position:absolute;pointer-events:none}.r34 .rgifts::after{left:-1%;right:-1%;bottom:0;height:17px;border-radius:6px;background:linear-gradient(180deg,#F0C795,#C98F5C 70%,#A86E40);box-shadow:0 7px 9px rgba(120,70,40,.26)}.r34 .rgifts::before{left:12%;right:12%;top:100%;height:26px;background:linear-gradient(90deg,#B57A48,#C98F5C) 0 0/16px 100% no-repeat,linear-gradient(90deg,#B57A48,#C98F5C) 100% 0/16px 100% no-repeat;border-radius:0 0 7px 7px}.r34 .rgift{position:relative;z-index:1;width:min(31%,190px);filter:drop-shadow(0 8px 6px rgba(120,70,40,.28))}.r34 .rgift svg{width:100%;height:auto}
.r34.day .rtip{order:1}.r34up{order:4;flex:0 1 38%;min-height:0;width:100%;display:flex;justify-content:center;align-items:flex-end}.r34up .r34in{aspect-ratio:1.32;height:100%;max-width:none}.r34up span span{position:absolute;bottom:0}.r34up .a{left:8%;height:100%}.r34up .b{right:2%;height:54%}.r34up svg{height:100%;width:auto}
.r34 .rshow{order:2;flex:1 1 0;min-height:0;display:flex;align-items:flex-end;justify-content:center}.r34 .rshow svg{height:min(100%,52vh)}.r34 .row{order:4;flex:none}.r34 .gembig{order:2;margin:auto}.r34.got .r34up{order:3;flex:0 1 42%}.r34.got:not(.ls)>.gembig{margin:auto auto 2px;translate:19vw 0}.r34.ls.day.got:has(.r34up) .row{margin-left:26%}.r34.ls.day.got:has(.r34up) .gembig{margin-left:calc(50% + 13% - 60px)}
.r34.got .gtitle{max-width:100%;box-sizing:border-box;text-wrap:balance}
.r34 .row .btn{min-width:220px;min-height:64px}
#screen .restscr.r34.ls:not(.day){display:grid;grid-template-columns:minmax(0,.86fr) minmax(0,1fr);grid-template-rows:1fr repeat(5,auto) 1fr;justify-items:center;align-items:center;column-gap:18px;row-gap:12px;padding:40px 22px 16px}
.r34.ls:not(.day)>*{grid-column:1}.r34.ls:not(.day) .gtitle{grid-row:2}.r34.ls:not(.day) .restring{grid-row:3}.r34.ls:not(.day)>p.small{grid-row:4}.r34.ls:not(.day) .rtip{grid-row:5}.r34.ls:not(.day) .hold{grid-row:6}
.r34.ls:not(.day) .restpet{grid-column:2;grid-row:1 / -1;height:100%;align-self:stretch;min-height:0;position:relative}
.r34.ls.day{padding-top:44px}.r34.ls.day .r34up{position:absolute;left:1.500%;bottom:3%;width:41%;height:46%}.r34.ls.day .rgifts{margin:auto 0 auto 36%;width:min(60%,620px)}.r34.ls.day.got .rshow{padding-bottom:6px}
#screen .restscr.r34.ls.low:not(.day){grid-template-columns:minmax(0,.44fr) minmax(0,.5fr) minmax(0,1.05fr);padding:10px 14px 10px;row-gap:5px;column-gap:10px}
.r34.ls.low:not(.day) .gtitle,.r34.ls.low:not(.day) .rtip,.r34.ls.low:not(.day) .hold{grid-column:1 / span 2}.r34.ls.low:not(.day) .restring{grid-column:1;justify-self:end}.r34.ls.low:not(.day)>p.small{grid-column:2;grid-row:3;justify-self:start}.r34.ls.low:not(.day) .restpet{grid-column:3}
.r34.low .gtitle{font-size:24px;padding:3px 22px 5px;border-width:3px}.r34.low .restring{width:76px;height:76px;margin:4px 0 0;box-shadow:0 0 0 5px #E2AE76,0 0 26px 6px rgba(255,224,140,.45)}.r34.low .restring b{font-size:22px}
.r34.low>p.small{font-size:16px}.r34.low .rtip{font-size:17px;line-height:1.4;padding:6px 14px;border-radius:18px}
.r34.low.day{padding:28px 14px 8px!important;gap:6px!important}.r34.ls.low.day .r34up{height:60%;width:36%}.r34.low .rgift{width:min(24%,130px)}.r34.low .rgifts{margin:auto 0}
@media (orientation:portrait) and (max-width:600px){.r34 .rtip{font-size:19px;padding:10px 16px}.r34brk{display:none}}
.r34.low .r34brk{display:none}@media (max-height:380px){.r34.low .rtip{font-size:16px;line-height:1.32;padding:4px 12px}}
@media (orientation:portrait) and (max-height:760px){.r34 .rtip{font-size:19px;padding:9px 14px}#screen .restscr.r34{gap:7px;padding:26px 12px 12px}.r34 .restring{width:104px;height:104px}}
body.lite .r34 *{animation:none!important}@media (prefers-reduced-motion:reduce){.r34 *{animation:none!important}}
`;document.head.appendChild(css);
}catch(e){console.log('n34a7',e)}}).toString()+')()')})();
