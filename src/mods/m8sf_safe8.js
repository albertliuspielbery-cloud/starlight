/* ================= 第八季安全題（m8sf_safe8.js）—— 2026-11-28 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 題型：danger8:<場景> 找危險大圖｜phone8:119／110 打電話演練｜okno8:<章> 可以／不可以。說明檔 dev/types8_safe.md。
 * 規則：沒有輸、不扣分、不計時；做錯彈回、說明、再試，第二次錯發光。找危險點到「沒問題」的東西不算錯。
 * 畫面：大圖全部用程式畫 SVG（平塗＋柔和漸層＋白色亮點，沒有黑色描邊；人物膚色 #FFE4D4、黑點眼加白亮點、粉紅腮紅）。
 *   漸層 id 每次產生都唯一。角色不做放大縮小動畫，只有淡入、亮光、上下輕彈。
 * 語音：台詞全部在 lines/s8_safe.tsv（S8S_），沒錄音時只出字幕（m9z_notts），不用裝置內建語音。
 * 安全內容依台灣現行宣導（內政部消防署：小火快逃、濃煙關門、不躲浴室、有煙才低姿勢、不搭電梯），來源見 dev/notes_safe8.md。
 * 原始碼在 dev/c2src/sf_*.js，用 dev/c2src/mk.sh 組成這一個檔。 */
(function(){if(typeof window.__ev!=='function'){console.log('m8sf: 找不到 __ev');return}window.__ev('('+(function(){
try{
if(typeof BUILD==='undefined')return;
const RM=()=>{try{return !!reduced||!!S.lite}catch(e){return false}};
const byD=(e,m,h)=>S.diff==='easy'?e:S.diff==='hard'?h:m;
const LOG=p=>{try{if(window.__s7log)p.forEach(x=>{if(typeof x==='string'&&x.trim())__s7log.push(x)})}catch(e){}return p};
const clean=p=>p.filter(x=>x!=null&&x!=='');
const SAY=p=>{try{return say(LOG(clean(p)))}catch(e){return Promise.resolve()}};
const PS=(text,parts)=>{try{return petSay(text,LOG(clean(parts||[text])))}catch(e){}};
const bump=el=>{if(!el)return;try{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let UID=0;const uid=p=>(p||'s8')+'_'+(++UID)+Math.random().toString(36).slice(2,6);
const okSfx=()=>{try{sfx('ding22')}catch(e){try{sfx('pop')}catch(_){}}};
const popSfx=()=>{try{sfx('pop')}catch(e){}};
/* ---------- 美術小工具（大圖用；全部原創） ---------- */
const SK='#FFE4D4',BL='#FFB3C1',EY='#2B2630';
let CK=null;   // 現在正在畫的那一張圖的工具箱（out() 之後就清掉，後面畫的不會用到不存在的漸層）
const hx7=f=>CK&&typeof f==='string'&&f.length===7&&f[0]==='#';
const EDG=(f,w=1)=>` stroke="${dk(f,.36)}" stroke-width="${w}" stroke-opacity=".38"`;
const R=(x,y,w,h,f,rx=0,ex='')=>{const ar=w*h;if(!hx7(f)||ar<90||/opacity|stroke/.test(ex))return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${ex}/>`;
 const big=ar>42000;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${CK.av(f,big)}"${big?'':EDG(f)} ${ex}/>`+(big||w<16||h<9?'':`<path d="M${x+Math.max(2,rx*.8)} ${y+1.9}H${x+w-Math.max(2,rx*.8)}" stroke="#fff" stroke-width="1.5" opacity=".5" stroke-linecap="round"/>`)};
const C=(x,y,r,f,ex='')=>!hx7(f)||r<3||/opacity|stroke/.test(ex)?`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="${CK.ar(f)}"${r<6?'':EDG(f,.8)} ${ex}/>`;
const E=(x,y,rx,ry,f,ex='')=>!hx7(f)||rx*ry<26||/opacity|stroke/.test(ex)?`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`:`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${ry<rx*.4?CK.av(f):CK.ar(f)}" ${ex}/>`;
const P=(d,f,ex='')=>!hx7(f)||d.length<16||/opacity|stroke/.test(ex)?`<path d="${d}" fill="${f}" ${ex}/>`:`<path d="${d}" fill="${CK.av(f)}"${EDG(f,.9)} stroke-linejoin="round" ${ex}/>`;
const Ln=(x1,y1,x2,y2,c,w,ex='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
const PL=(d,c,w,ex='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
const TB=(d,c,w)=>PL(d,dk(c,.24),w)+PL(d,c,Math.max(1,w-1.7),'transform="translate(-.4 -.5)"')+PL(d,lt(c,.6),w*.22,`opacity=".75" transform="translate(${-(w*.16).toFixed(2)} ${-(w*.2).toFixed(2)})"`);
const G=(x,y,inner,ex='')=>`<g transform="translate(${x} ${y})" ${ex}>${inner}</g>`;
const HI=(x,y,rx,ry,o=.55)=>E(x,y,rx,ry,'#fff',`opacity="${o}"`);
const TX=(x,y,t,sz,f,ex='')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" text-anchor="middle" font-weight="700" font-family="var(--cjk,sans-serif)" ${ex}>${t}</text>`;
// 漸層：K 是一張圖的工具箱（id 每次唯一）
function kit(){const pre=uid('d8');let n=0;const defs=[],M={};
 const K={defs,id:()=>pre+'_'+(n++),
  lg(c1,c2,hz){const id=K.id();defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="${hz?1:0}" y2="${hz?0:1}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`);return `url(#${id})`},
  rg(c1,c2){const id=K.id();defs.push(`<radialGradient id="${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`);return `url(#${id})`},
  av(c,big){const w=c.toUpperCase()==='#FFFFFF',k='v'+(big?1:0)+c;return M[k]||(M[k]=(()=>{const id=K.id();defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt(c,big?.12:.34)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${w?'#DDE3F6':dk(c,big?.05:.15)}"/></linearGradient>`);return `url(#${id})`})())},
  sm(){return M.sm||(M.sm=(()=>{const id=K.id();defs.push(`<radialGradient id="${id}" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#F1EFF8"/><stop offset=".6" stop-color="#CFCBE0"/><stop offset="1" stop-color="#A9A4C2" stop-opacity=".75"/></radialGradient>`);return `url(#${id})`})())},
  ar(c){const w=c.toUpperCase()==='#FFFFFF',k='r'+c;return M[k]||(M[k]=(()=>{const id=K.id();defs.push(`<radialGradient id="${id}" cx=".37" cy=".3" r=".8"><stop offset="0" stop-color="${lt(c,.5)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${w?'#D3DBF2':dk(c,.2)}"/></radialGradient>`);return `url(#${id})`})())},
  out(){if(CK===K)CK=null;return defs.length?`<defs>${defs.join('')}</defs>`:''}};
 CK=K;return K}
const lt=(hex,a=.35)=>{try{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r+(255-r)*a);g=Math.round(g+(255-g)*a);b=Math.round(b+(255-b)*a);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}catch(e){return hex}};
const dk=(hex,a=.2)=>{try{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r*(1-a));g=Math.round(g*(1-a));b=Math.round(b*(1-a));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}catch(e){return hex}};
/* 小朋友／大人：(x,y)＝兩腳中間；小朋友約 100 高，大人約 160 高。
   o: s 大小、pose(stand|walk|run|low|reach|wave|up|hold|phone|sit|push|point|cover)、girl、adult、shirt、pants、hair、flip、mouth(smile|o|open)、
      hat(helmet 安全帽｜fire 消防帽｜cap 泳帽｜police)、strap(true 扣好｜false 沒扣)、mask 面罩、ear 耳機、wet 濕的手、hand 手上拿的東西（svg，畫在右手） */
function person(K,x,y,o={}){
 const s=o.s||1,ad=!!o.adult,girl=o.girl!==false,pose=o.pose||'stand';
 const shirt=o.shirt||(girl?'#FF9EC4':'#7FC8F8'),pants=o.pants||(ad?'#5F70C2':'#6F80DC');const hs=[...(shirt+(girl?1:0))].reduce((a,c)=>a*7+c.charCodeAt(0)&1023,3);
 const hair=o.hair||(ad?['#4A3432','#5C4032','#3C303A'][hs%3]:['#6B4632','#4A3530','#8A5836','#3E3038'][hs%4]);const shoe=ad?'#54466A':['#E86A8A','#F0884A','#5A8AE0','#8A6AD8'][hs%4];
 const hr=ad?18.5:19,hy=ad?-131:-68,bt=ad?-112:-51,bb=ad?-58:-23,bw=ad?42:31;const f1=v=>Math.round(v*10)/10;
 let g=E(0,0,ad?29:23,5.4,'#2A1A4A','opacity=".17"');
 const low=pose==='low',sit=pose==='sit';
 // 腳
 const lw=ad?12:9.6;const foot=(fx,fy,d=1)=>`<g transform="translate(${f1(fx)} ${f1(fy)}) scale(${d} 1)">${P('M-5.6 -6Q-2 -8.6 3 -6.4Q9.6 -5 10.2 -.6Q10.2 1.8 8 1.8H-4.6Q-6.6 1.8 -6.6 -.6Z',shoe)+R(-6.4,.4,16.4,2,'#FFFFFF',1)+HI(1,-4.4,3,1.1,.6)}</g>`;
 if(low){g+=TB('M-4 -15 L10 -12 L6 -4',pants,lw)+foot(6,-2)+TB('M6 -15 L20 -10 L18 -4',pants,lw)+foot(19,-2)}
 else if(sit){g+=TB(`M-7 ${bb+2} L-7 ${bb+6} L18 ${bb+9}`,pants,lw)+TB(`M7 ${bb+2} L24 ${bb+7}`,pants,lw)+foot(22,bb+13)+foot(29,bb+11)}
 else{const sp=pose==='run'?[[-14,4],[16,-6]]:pose==='walk'||pose==='push'?[[-9,0],[10,0]]:[[-7.4,0],[7.4,0]];
  sp.forEach(([dx,ly],i)=>{const sx=i?(ad?8:6.6):(ad?-8:-6.6);g+=TB(`M${sx} ${bb} L${f1(sx+dx*.5-(sp[0][0]===-7.4?dx*.44:0))} ${f1(bb/2)} L${dx} ${-6+ly}`,pants,lw)+foot(dx+(i?1:-1),-2+ly,sp[0][0]===-7.4&&!i?-1:1)})}
 // 身體＋手（上半身可以往前彎）
 let up='';const body=(c)=>`M${-bw/2+5} ${bt}Q0 ${bt-3} ${bw/2-5} ${bt}Q${bw/2+1.4} ${bt+2} ${bw/2+1} ${bt+11}L${bw/2} ${bb+1}Q${bw/2} ${bb+5} ${bw/2-4} ${bb+5.4}Q0 ${bb+7.4} ${-bw/2+4} ${bb+5.4}Q${-bw/2} ${bb+5} ${-bw/2} ${bb+1}L${-bw/2-1} ${bt+11}Q${-bw/2-1.4} ${bt+2} ${-bw/2+5} ${bt}Z`;
 up+=P(body(),shirt);
 if(girl&&!ad&&!o.hatNoSkirt)up+=P(`M${-bw/2+1} ${bb-8} Q0 ${bb-5} ${bw/2-1} ${bb-8} L${bw/2+5.4} ${bb+6} Q0 ${bb+12} ${-bw/2-5.4} ${bb+6}Z`,dk(shirt,.07))+PL(`M${-bw/4} ${bb-4} L${-bw/3.2} ${bb+7.6} M0 ${bb-3.6} V${bb+8.6} M${bw/4} ${bb-4} L${bw/3.2} ${bb+7.6}`,dk(shirt,.24),1.1,'opacity=".5"');
 up+=PL(`M-6.6 ${bt} Q0 ${bt+7} 6.6 ${bt}`,lt(shirt,.75),2.8)+HI(-bw/3.4,bt+10,3,8,.38);
 if(!o.vest&&!o.fire&&!ad)up+=(hs%3===0?P(`M0 ${bt+21} C-9 ${bt+15} -5 ${bt+9.4} 0 ${bt+13.4} C5 ${bt+9.4} 9 ${bt+15} 0 ${bt+21}Z`,lt(shirt,.75)):hs%3===1?PL(`M${-bw/2+2} ${bt+13} Q0 ${bt+16} ${bw/2-2} ${bt+13} M${-bw/2+1.6} ${bt+19} Q0 ${bt+22} ${bw/2-1.6} ${bt+19}`,lt(shirt,.7),2.2,'opacity=".9"'):C(0,bt+14,4.4,lt(shirt,.72)));
 if(!o.vest&&!o.fire&&ad)up+=PL(`M0 ${bt+7} V${bb+2}`,dk(shirt,.2),1.2,'opacity=".6"')+[16,28,40].map(v=>C(0,bt+v,1.5,'#FFFFFF')).join('')+R(-bw/2+1,bb-1,bw-2,5,'#5A4A5E',2)+R(-3.6,bb-1.4,7.2,5.8,'#FFD24D',1.4);
 if(o.vest)up+=P(body(),'#FFE14D')+R(-bw/2+2,bt+16,bw-4,4.6,'#fff')+R(-bw/2+2,bt+27,bw-4,4.6,'#fff')+PL(`M0 ${bt+4} V${bb+3}`,'#D8A81E',1.4);
 if(o.fire)up+=P(body(),'#EDB457')+R(-bw/2+.5,bt+20,bw-1,5.4,'#F2FF9A',1)+R(-bw/2+.5,bt+35,bw-1,5.4,'#F2FF9A',1)+PL(`M0 ${bt+5} V${bb+4}`,'#A8701E',1.6)+[12,30,46].map(v=>R(-3,bt+v,6,2.6,'#C8D0E4',1)).join('');
 const sh=[[-bw/2+4,bt+8],[bw/2-4,bt+8]];
 const H={stand:[[-bw/2-6,bt+30],[bw/2+6,bt+30]],walk:[[-bw/2-9,bt+26],[bw/2+9,bt+30]],run:[[-bw/2-14,bt+18],[bw/2+14,bt+30]],
  reach:[[-bw/2-6,bt+30],[bw/2+26,bt+2]],wave:[[-bw/2-6,bt+30],[bw/2+15,bt-16]],up:[[-bw/2-13,bt-18],[bw/2+13,bt-18]],hold:[[-8,bt+22],[8,bt+22]],
  phone:[[-bw/2-6,bt+30],[13,hy+21]],sit:[[-bw/2-4,bt+28],[bw/2+10,bt+24]],push:[[bw/2+10,bt+16],[bw/2+24,bt+14]],point:[[-bw/2-6,bt+30],[bw/2+30,bt+8]],
  cover:[[-8,hy+13],[8,hy+13]],low:[[bw/2+10,bt+34],[bw/2+18,bt+20]],bike:[[bw/2+18,bt+26],[bw/2+22,bt+24]]}[pose]||[[-bw/2-6,bt+30],[bw/2+6,bt+30]];
 const aw=ad?10:8.4,slv=o.fire?'#EDB457':shirt;let ov='';
 H.forEach(([hx,hy2],i)=>{const q=sh[i],front=pose==='cover'||(pose==='phone'&&i);const mx0=q[0]+(hx-q[0])*.5+(pose==='hold'?(i?6:-6):0),my=q[1]+(hy2-q[1])*.55+(hy2<q[1]?3:0);const ex2=mx0+(hx-mx0)*(ad?.62:.2),ey=my+(hy2-my)*(ad?.62:.2);
  let a=TB(`M${f1(mx0)} ${f1(my)} L${hx} ${hy2}`,'#FFDCC4',aw-1.4)+TB(`M${q[0]} ${q[1]} Q${f1(mx0)} ${f1(my)} ${f1(ex2)} ${f1(ey)}`,slv,aw)+C(hx,hy2,aw*.6,SK)+HI(hx-1.2,hy2-1.6,1.5,.9,.7);
  if(o.wet)a+=P(`M${hx+4} ${hy2+6} q3 5 0 7 q-3 -2 0 -7Z`,'#5FC0FA')+P(`M${hx-5} ${hy2+9} q2.4 4 0 5.6 q-2.4 -1.6 0 -5.6Z`,'#5FC0FA');if(front)ov+=a;else up+=a});
 if(o.hand){const [hx,hy2]=H[1];const t=G(hx,hy2,o.hand);if(ov)ov+=t;else up+=t}
 // 頭
 let hd='';const hv=o.hat?'':girl?['tail','bob','bun'][hs%3]:'';
 if(girl){if(ad)hd+=P(`M${-hr-2} ${hy-2} Q${-hr-4} ${hy+hr+7} ${-hr+4} ${hy+hr+6} H${hr-4} Q${hr+4} ${hy+hr+7} ${hr+2} ${hy-2}Z`,hair);
  else if(hv==='bob')hd+=P(`M${-hr-1.6} ${hy-3} Q${-hr-4.6} ${hy+hr*.9} ${-hr+3} ${hy+hr*.86} H${hr-3} Q${hr+4.6} ${hy+hr*.9} ${hr+1.6} ${hy-3}Z`,hair);
  else if(hv==='bun')hd+=C(-hr*.74,hy-hr*.86,hr*.4,hair)+C(hr*.74,hy-hr*.86,hr*.4,hair)+C(-hr*.5,hy-hr*.66,2.6,'#FF7FA8')+C(hr*.5,hy-hr*.66,2.6,'#FF7FA8');
  else hd+=[-1,1].map(q=>P(`M${q*hr*.86} ${hy-1} Q${q*(hr+11)} ${hy-3} ${q*(hr+8.6)} ${hy+11} Q${q*(hr+6)} ${hy+18} ${q*(hr+1)} ${hy+13} Q${q*(hr+4)} ${hy+6} ${q*hr*.86} ${hy+6}Z`,hair)+C(q*hr*.98,hy+2,2.7,'#FF7FA8')).join('')}
 hd+=[-1,1].map(q=>C(q*hr*.97,hy+3,3.7,'#FFD6BE')+C(q*hr*.99,hy+3.4,1.7,'#F2AE98')).join('')+E(0,hy+.6,hr,hr*.97,SK);
 hd+=P(`M${-hr-.8} ${hy+1.6} Q${-hr-1.6} ${hy-hr-4} 0 ${hy-hr-2.6} Q${hr+1.6} ${hy-hr-4} ${hr+.8} ${hy+1.6} Q${f1(hr*.78)} ${f1(hy-hr*.34)} ${f1(hr*.34)} ${f1(hy-hr*.5)} Q${f1(hr*.1)} ${f1(hy-hr*.3)} ${f1(-hr*.2)} ${f1(hy-hr*.46)} Q${f1(-hr*.74)} ${f1(hy-hr*.24)} ${-hr-.8} ${hy+1.6}Z`,hair)+PL(`M${f1(-hr*.62)} ${f1(hy-hr*.56)} Q${f1(-hr*.3)} ${f1(hy-hr*.92)} ${f1(hr*.16)} ${f1(hy-hr*.88)}`,lt(hair,.5),2.2,'opacity=".6"');
 const ex=hr*.4;
 const eyes=(k=1)=>[-ex,ex].map((x2,i)=>E(x2,hy+3,2.7*k,3.6*k,'#33242E')+C(f1(x2-.8),f1(hy+1.6),1.15*k,'#fff')+C(f1(x2+.9),f1(hy+4.4),.6,'#fff')+(girl?PL(`M${f1(x2+(i?1:-1)*2)} ${f1(hy+.4)} l${i?2:-2} -1.2`,'#33242E',1):'')).join('');
 if(!o.mask){hd+=eyes()+[-1,1].map(q=>PL(`M${f1(q*ex-2.6)} ${f1(hy-3.6+(q<0?.5:-.1))} q2.6 -1.7 5.2 ${q<0?-.4:.4}`,dk(hair,.1),1.3,'opacity=".75"')).join('');
  hd+=E(f1(-hr*.66),f1(hy+hr*.44),3.5,2.2,'#FF9CA6','opacity=".6"')+E(f1(hr*.66),f1(hy+hr*.44),3.5,2.2,'#FF9CA6','opacity=".6"')+E(0,f1(hy+hr*.36),1.3,.8,'#F0A58E','opacity=".8"');
  hd+=o.mouth==='o'?E(0,f1(hy+hr*.62),2.6,3.2,'#A83A4A'):o.mouth==='open'?P(`M-4.4 ${f1(hy+hr*.5)} H4.4 Q4 ${f1(hy+hr*.84)} 0 ${f1(hy+hr*.84)} Q-4 ${f1(hy+hr*.84)} -4.4 ${f1(hy+hr*.5)}Z`,'#A83A4A')+E(0,f1(hy+hr*.76),2.2,1.2,'#FF9AA6'):PL(`M-4 ${f1(hy+hr*.54)} Q0 ${f1(hy+hr*.76)} 4 ${f1(hy+hr*.54)}`,'#B84A58',1.7)}
 if(o.hat==='helmet'){const hc=o.hc||'#FF8A5C';hd+=P(`M${-hr-3} ${hy-3} Q${-hr-2} ${hy-hr-9} 0 ${hy-hr-9} Q${hr+2} ${hy-hr-9} ${hr+3} ${hy-3}Z`,hc)+[-.52,0,.52].map(q=>P(`M${f1(q*hr-2)} ${f1(hy-7)} Q${f1(q*hr*.9-2.4)} ${f1(hy-hr-1)} ${f1(q*hr*.7)} ${f1(hy-hr-4.6+Math.abs(q)*4)} Q${f1(q*hr*.9+2.4)} ${f1(hy-hr-1)} ${f1(q*hr+2)} ${f1(hy-7)}Z`,dk(hc,.34))).join('')+R(-hr-4,hy-5,2*hr+8,4.6,dk(hc,.12),2.3)+HI(-hr*.46,hy-hr-2,hr*.3,2.6,.65);
  if(o.strap===false)hd+=PL(`M${-hr+1} ${hy-1} L${-hr-3} ${hy+14}`,'#4C4C6E',2.4)+PL(`M${hr-1} ${hy-1} L${hr+5} ${hy+12}`,'#4C4C6E',2.4)+R(hr+3,hy+11,5,4,'#FFD24D',1);
  else hd+=PL(`M${-hr+1} ${hy-1} Q${-hr+2} ${hy+hr} 0 ${hy+hr+1} Q${hr-2} ${hy+hr} ${hr-1} ${hy-1}`,'#4C4C6E',2.4)+R(-3.4,hy+hr-1,6.8,4.4,'#FFD24D',1.2)}
 if(o.hat==='fire'){hd+=P(`M${-hr-5} ${hy-2} Q${-hr-3} ${hy-hr-11} 0 ${hy-hr-11} Q${hr+3} ${hy-hr-11} ${hr+5} ${hy-2}Z`,'#F0483E')+PL(`M0 ${hy-hr-11} V${hy-6}`,'#B82A26',3,'opacity=".7"')+E(0,hy-2,hr+10,4.6,'#D0342E')+P(`M-6 ${hy-hr-6} L0 ${hy-hr-9.6} L6 ${hy-hr-6} L4.6 ${hy-hr+5} L0 ${hy-hr+8} L-4.6 ${hy-hr+5}Z`,'#FFD24D')+HI(-hr*.5,hy-hr-2,hr*.26,2.8,.6)}
 if(o.hat==='cap'){const hc=o.hc||'#6FD3FF';hd+=P(`M${-hr-1.4} ${hy} Q${-hr} ${hy-hr-6} 0 ${hy-hr-6} Q${hr} ${hy-hr-6} ${hr+1.4} ${hy} Q0 ${f1(hy-hr*.62)} ${-hr-1.4} ${hy}Z`,hc)+PL(`M${f1(-hr*.5)} ${f1(hy-hr*.46)} Q${f1(-hr*.4)} ${hy-hr-3} 0 ${hy-hr-6} M${f1(hr*.5)} ${f1(hy-hr*.46)} Q${f1(hr*.4)} ${hy-hr-3} 0 ${hy-hr-6}`,lt(hc,.65),1.8,'opacity=".8"')+HI(-hr*.44,hy-hr*.9,hr*.28,2.6,.65)}
 if(o.hat==='police'){hd+=P(`M${-hr-3} ${hy-5} L${-hr} ${hy-hr-7} Q0 ${hy-hr-12} ${hr} ${hy-hr-7} L${hr+3} ${hy-5}Z`,'#3A5AB8')+R(-hr-4,hy-6,2*hr+8,5,'#26387E',2.4)+C(0,hy-hr-2,3.8,'#FFD24D')}
 if(o.mask){hd+=E(0,hy+3,hr*.84,hr*.72,'#4A5478')+E(0,hy+2.4,hr*.76,hr*.62,'#CDEBFF')+HI(-hr*.36,hy-3.4,hr*.24,2.6,.9)+eyes(.95)+E(-hr*.52,hy+hr*.42,2.8,1.7,'#FF9CA6','opacity=".7"')+E(hr*.52,hy+hr*.42,2.8,1.7,'#FF9CA6','opacity=".7"')+PL(`M0 ${f1(hy+hr*.86)} Q9 ${hy+hr+9} 14 ${bt+14}`,'#6A7898',3.4)+R(-6,hy+hr*.6,12,7,'#6A7898',3.4)+[-2.6,0,2.6].map(q=>PL(`M${q} ${f1(hy+hr*.68)} v3.6`,'#C8D4EA',1)).join('')}
 if(o.ear){hd+=TB(`M${-hr-2} ${hy+2} Q0 ${hy-hr-13} ${hr+2} ${hy+2}`,'#7A6AD8',3.6)+R(-hr-6.4,hy-3.6,8.4,13,'#9A8AF0',4)+R(hr-2,hy-3.6,8.4,13,'#9A8AF0',4)}
 if(o.earNeck){up+=PL(`M${-10} ${bt+1} Q0 ${bt+11} ${10} ${bt+1}`,'#7A6AD8',3.4)+R(-15,bt-3,8,11,'#9A8AF0',4)+R(7,bt-3,8,11,'#9A8AF0',4)}
 if(o.bag)hd+=P(`M${-hr-5} ${hy+hr*.55} Q${-hr-7} ${hy-hr-10} 0 ${hy-hr-12} Q${hr+7} ${hy-hr-10} ${hr+5} ${hy+hr*.55}Z`,'#E8F4FF','opacity=".72"')+PL(`M${-hr-5} ${hy+hr*.55} L${hr+5} ${hy+hr*.55}`,'#BFD8F0',2)+HI(-hr*.5,hy-hr*.4,3,7,.8);
 const nk=R(-4.6,hy+hr*.74,9.2,Math.max(6,bt-hy-hr*.74+4),'#F6C6AC',3);
 let bd=nk+up+hd+ov;
 if(low){bd=`<g transform="translate(4 ${ad?14:9}) rotate(24 0 ${bb})">${bd}</g>`}
 if(sit)bd=G(0,6,bd);
 return `<g transform="translate(${x} ${y}) scale(${o.flip?-s:s} ${s})">${g}${bd}</g>`}
/* 動物朋友：有 B 畫好的（AN 裡有）就用，沒有用現有的 */
const ANX={firedog46:'dog',bearcop47:'blackbear',otter48:'seal',cat49:'kitten',spotdog46:'dog'};
function anKey(k){try{if(AN&&Object.prototype.hasOwnProperty.call(AN,k))return k;const f=ANX[k];if(f&&Object.prototype.hasOwnProperty.call(AN,f))return f}catch(e){}return null}
function an(k,x,y,sz,flip){const kk=anKey(k);if(!kk)return '';let s='';try{s=animal(kk)}catch(e){return ''}
 s=s.replace(/^<svg /,`<svg x="${flip?-x-sz/2:x-sz/2}" y="${y-sz}" width="${sz}" height="${sz}" `);return flip?`<g transform="scale(-1 1)">${s}</g>`:s}
/* 常用小東西 */
const smoke=(x,y,s=1,o=.55)=>G(x,y,`<g opacity="${Math.min(.92,o+.2)}" class="d8smoke">${CK?`<g fill="${CK.sm()}">`:'<g fill="#C9C6D8">'}${[[0,2,18],[20,-9,23],[43,-1,18],[18,9,17],[34,9,14],[-12,8,11],[56,8,10]].map(q=>`<circle cx="${q[0]*s}" cy="${q[1]*s}" r="${q[2]*s}"/>`).join('')}</g>${PL(`M${-8*s} ${-2*s} q${6*s} ${-10*s} ${14*s} ${-4*s} M${14*s} ${-20*s} q${10*s} ${-8*s} ${18*s} ${2*s}`,'#FFFFFF',2.4*s,'opacity=".7"')}</g>`);
const flame=(x,y,s=1)=>G(x,y,`<g class="d8flame">${P(`M0 0 Q${-12*s} ${-8*s} ${-4*s} ${-24*s} Q${-1*s} ${-14*s} ${4*s} ${-20*s} Q${2*s} ${-30*s} ${8*s} ${-34*s} Q${14*s} ${-18*s} ${11*s} ${-6*s} Q${9*s} 0 0 0Z`,'#FF9A3C')+P(`M${2*s} ${-2*s} Q${-4*s} ${-8*s} ${1*s} ${-16*s} Q${4*s} ${-10*s} ${6*s} ${-14*s} Q${9*s} ${-6*s} ${2*s} ${-2*s}Z`,'#FFE27A')}</g>`);
const okSticker=(x,y)=>G(x,y,C(0,0,17,'#6FE3A8')+C(0,0,13,'#3FCB84')+PL('M-7 0 L-2 6 L8 -6','#fff',4.2)+HI(-5,-8,5,2.5,.6),'class="d8ok"');
const sparkle=(x,y,c='#FFF2A8')=>P(`M${x} ${y-7} L${x+2} ${y-2} L${x+7} ${y} L${x+2} ${y+2} L${x} ${y+7} L${x-2} ${y+2} L${x-7} ${y} L${x-2} ${y-2}Z`,c);
const bottle=(K,x,y,c,lab)=>G(x,y,R(-9,-34,18,34,K.lg(lt(c,.35),c),6)+R(-5,-44,10,11,dk(c,.15),3)+R(-9,-24,18,12,'#fff',2,'opacity=".85"')+(lab||'')+HI(-4,-28,2,6,.6));
const spray=(K,x,y,c)=>G(x,y,R(-10,-36,20,36,K.lg(lt(c,.3),c),6)+P('M-6 -36 h10 v-8 h10 v6 h-6 v2 h-14Z',dk(c,.25))+R(-7,-26,14,12,'#fff',2,'opacity=".9"')+P('M-3 -24 l3 4 l3 -4 m-6 8 l3 -4 l3 4','none','stroke="#C8506A" stroke-width="1.6"')+HI(-5,-30,2,6,.6));
const cup=(x,y,c)=>G(x,y,E(0,.6,9,2,'#2A1A4A','opacity=".15"')+P('M-9.4 -21 H9.4 L6.6 0 H-6.6Z',c)+E(0,-21,9.6,2.6,lt(c,.6))+PL('M3 -21 L7 -31 L11 -32','#FFFFFF',2)+HI(-4.4,-13,1.6,5,.7));
const chair=(K,x,y,c='#E8A86A')=>G(x,y,E(0,1,26,4,'#2A1A4A','opacity=".16"')+R(-20,-72,7,72,dk(c,.1),3)+R(13,-72,7,72,dk(c,.1),3)+R(-20,-74,40,11,c,5)+R(-14,-58,28,6,lt(c,.12),3)+R(-14,-49,28,6,lt(c,.12),3)+R(-23,-39,46,10,c,5)+R(-21,-29,7,29,dk(c,.18),3)+R(14,-29,7,29,dk(c,.18),3)+R(-17,-42,34,6,'#FF9FC0',3));
const stool=(x,y,c='#7FD0C8')=>G(x,y,R(-18,-36,36,8,c,4)+R(-15,-30,6,30,dk(c,.15),3)+R(9,-30,6,30,dk(c,.15),3)+HI(-6,-33,8,2,.5));
const box=(K,x,y,w,h,c='#E8C08A')=>G(x,y,R(-w/2,-h,w,h,K.lg(lt(c,.2),c),4)+R(-w/2,-h,w,6,dk(c,.12),3)+R(-4,-h,8,h*.5,lt(c,.4),1));
const teddy=(x,y,s=1)=>G(x,y,`<g transform="scale(${s})">${E(0,1,15,3,'#2A1A4A','opacity=".15"')+C(-10,-33,6,'#C8905A')+C(10,-33,6,'#C8905A')+C(-10,-33,3,'#F2C8A0')+C(10,-33,3,'#F2C8A0')+E(-8,-2,6.4,4.8,'#C8905A')+E(8,-2,6.4,4.8,'#C8905A')+E(0,-11,12.6,12,'#D8A06A')+E(0,-9,7.4,7.4,'#F4D6B0')+E(-13,-13,4.4,7,'#C8905A','transform="rotate(24 -13 -13)"')+E(13,-13,4.4,7,'#C8905A','transform="rotate(-24 13 -13)"')+C(0,-28,12.6,'#D8A06A')+E(0,-24.6,5.6,4.4,'#F6DDBC')+E(-4.6,-30,1.8,2.3,'#33242E')+E(4.6,-30,1.8,2.3,'#33242E')+C(-5.1,-30.8,.7,'#fff')+C(4.1,-30.8,.7,'#fff')+E(0,-26.4,1.9,1.3,'#5A3A2E')+PL('M-2.4 -23.6 Q0 -21.8 2.4 -23.6','#5A3A2E',1)+P('M0 -16.4 L-6.4 -19.4 V-13.4Z M0 -16.4 L6.4 -19.4 V-13.4Z','#FF6A8A')+C(0,-16.4,1.8,'#E04A6A')}</g>`);
const phoneS=(c='#7A6AD8')=>R(-5,-9,10,16,c,2.5)+R(-3.5,-7,7,11,'#BFE8FF',1);
const plant=(K,x,y,s=1)=>G(x,y,`<g transform="scale(${s})">${E(0,1,18,3.4,'#2A1A4A','opacity=".16"')+[[0,-20,26,0],[-3,-20,24,-34],[3,-20,24,34],[-4,-19,20,-62],[4,-19,20,62]].map((q,i)=>`<g transform="translate(${q[0]} ${q[1]}) rotate(${q[3]})">${P(`M0 0 C-7 ${-q[2]*.3} -6.4 ${-q[2]*.8} 0 ${-q[2]} C6.4 ${-q[2]*.8} 7 ${-q[2]*.3} 0 0Z`,i%2?'#4FB565':'#6FCB7A')+PL(`M0 -3 V${-q[2]*.84}`,'#C2EFC4',1,'opacity=".8"')}</g>`).join('')+P('M-13 -18 H13 L9.6 0 H-9.6Z','#E88E66')+R(-15.4,-22.6,30.8,6.6,'#F2A07A',3)}</g>`);
/* ---------- 找危險大圖：場景（800×500） ---------- */
// item：{id,k:'bad'|'ok',x,y,r（點擊範圍）,bad(K),good(K),art(K),why,nm,hard}
const bike=(K,x,y,c='#FF7AA8',o={})=>G(x,y,(()=>{const w=cx=>C(cx,-17,17,'none','stroke="#3C3C58" stroke-width="4.6"')+C(cx,-17,14,'none','stroke="#C9CEE4" stroke-width="1.6"')+[0,30,60,90,120,150].map(a=>`<path d="M${cx-13.4} -17H${cx+13.4}" stroke="#B4BAD6" stroke-width=".9" transform="rotate(${a} ${cx} -17)"/>`).join('')+C(cx,-17,3.6,'#8E94B4')+PL(`M${cx-12} -28 A16.4 16.4 0 0 1 ${cx-2} -33`,'#8A8EAE',1.6,'opacity=".9"');
 return E(0,1,46,3.6,'#2A1A4A','opacity=".14"')+w(-28)+w(28)+TB('M-28 -17 L-6 -17 M-28 -17 L-14 -42',dk(c,.08),4)+TB('M-6 -17 L12 -44 L-14 -44 L-6 -17',c,5)+TB('M10 -46 L28 -17',c,4.6)+C(-6,-17,6,'#6E7394')+C(-6,-17,2.6,'#D8DCEE')+PL('M-6 -17 L-1 -8 M-4 -7.4 H2.6','#50546E',2.6)+PL('M-14 -44 L-15.4 -51','#8E94B4',3)+P('M-25 -55 Q-14 -58 -6 -53.6 Q-6 -50.6 -10 -50.4 Q-18 -48.6 -24 -50.4 Q-27 -52.4 -25 -55Z','#5A4668')+PL('M11 -45 L13.4 -57','#8E94B4',3.4)+TB('M13.4 -57 Q19 -61 24 -57','#4A4668',3.8)+PL('M20 -58 L25 -56.4','#FF9FC0',4.6)+R(11,-42,10,7,'#FFE9A6',2)+(o.bell?C(18,-62.4,4.4,'#FFD24D')+HI(16.8,-63.6,1.4,1,.9):'')})());
const car=(K,x,y,c='#7FB8FF',o={})=>G(x,y,(()=>{const wh=cx=>C(cx,-14,14.6,'#3C3C58')+C(cx,-14,8.6,'#DDE2F2')+C(cx,-14,3.4,'#8E94B4')+[0,72,144,216,288].map(a=>`<circle cx="${cx}" cy="-19.4" r="1.5" fill="#9AA0BE" transform="rotate(${a} ${cx} -14)"/>`).join('');
 return E(0,1,78,5,'#2A1A4A','opacity=".18"')+P('M-70 -16 Q-74 -44 -52 -48 L-36 -72 Q-31 -79 -20 -79 L26 -79 Q37 -79 43 -71 L58 -49 Q75 -46 73 -20 Q73 -14 66 -14 H-64 Q-70 -14 -70 -16Z',c)+P('M-70 -24 H73 Q73 -14 66 -14 H-64 Q-70 -14 -70 -24Z',dk(c,.2))+P('M-30 -71 L-43 -49 L-5 -49 L-5 -72 L-22 -72 Q-28 -73 -30 -71Z','#CDEBFF')+P('M3 -72 L3 -49 L48 -49 L36 -68 Q33 -72 27 -72Z','#CDEBFF')+PL('M-28 -56 L-19 -68 M12 -54 L23 -68','#FFFFFF',3,'opacity=".8"')+PL('M-1 -76 V-18 M-46 -40 V-22','#2A2A4A',1.1,'opacity=".25"')+R(-16,-42,10,3.4,'#FFFFFF',1.7)+R(8,-42,10,3.4,'#FFFFFF',1.7)+PL('M-62 -44 Q0 -50 62 -44','#FFFFFF',2,'opacity=".45"')+wh(-40)+wh(40)+E(67,-36,5,6,'#FFF2A8')+HI(65.6,-38,1.8,2.4,.9)+R(-73,-40,5,11,'#F0606A',2)+R(66,-22,10,5,'#E4E8F6',2.4)+(o.open?P('M-5 -73 L-5 -18 L-38 -11 L-36 -66Z',lt(c,.12))+P('M-9 -68 L-9 -46 L-33 -42 L-32 -62Z','#CDEBFF')+R(-15,-38,7,3,'#FFFFFF',1.5):'')})());
const kidBike=(K,x,y,o={})=>{const kb=Object.assign({pose:'bike',s:.82},o);return G(x,y,bike(K,0,0,o.bc||'#FF7AA8',{bell:o.bell})+person(K,-8,-12,kb))};
const exitSign=(x,y)=>G(x,y,R(-26,-14,52,28,'#2FB86A',5)+C(-11,-4,3.4,'#fff')+PL('M-11 0 L-13 7 M-12 2 L-6 5 M-12 2 L-17 5 M-13 7 L-9 11 M-13 7 L-17 11','#fff',2.2)+P('M2 -6 h12 v-4 l8 10 l-8 10 v-4 h-12Z','#fff'));
const SC={};
/* ===== fire46 消防局的逃生演練屋 ===== */
SC.fire46={nm:'消防局的逃生演練屋',
 bg:K=>{let s=R(0,0,800,500,K.lg('#FFE9DC','#F7D3C3'))+R(0,0,800,40,'#E86A6A')+R(0,40,800,6,'#FFD24D');
  s+=R(0,410,800,90,K.lg('#D8C8E8','#C4B0DA'));
  // 房子
  s+=P('M140 74 L430 26 L730 74Z',K.lg('#FFB28A','#F28A6A'))+R(150,70,572,342,'#E8D8F4',6);
  s+=R(160,80,552,152,K.lg('#FBF6FF','#F0E6FF'),4)+R(160,242,552,166,K.lg('#FFFBF2','#FFF0DA'),4)+R(150,232,572,10,'#C9A0D8',2);
  // 樓梯（右邊）
  for(let i=0;i<8;i++)s+=R(600+i*14,400-i*21,122-i*14,21,i%2?'#E2C8A0':'#EBD4AE');
  s+=PL('M596 400 L712 236','#B8906A',4)+TX(650,226,'樓梯','15','#8A5A3A');
  // 二樓：牆上指示燈、窗
  s+=exitSign(640,110)+R(420,98,70,50,'#CFEFFF',6)+Ln(455,98,455,148,'#fff',3)+HI(436,110,8,4,.7);
  // 小小的火和一點煙（演練）
  s+=R(560,206,26,26,'#B8B8D0',4)+flame(566,208,.7)+smoke(390,96,.9,.45)+smoke(470,112,.8,.4)+smoke(520,92,.7,.35);
  // 一樓：門、桌子
  s+=R(160,318,58,90,'#8FD0A8',4)+R(166,324,46,84,'#BFEBD0',3)+C(204,366,3,'#5A8A6A')+TX(189,312,'出口','14','#2F8A5A');
  s+=R(290,350,90,10,'#D8A06A',3)+R(296,360,8,48,'#C08A58',2)+R(366,360,8,48,'#C08A58',2);
  // 外面：消防車的頭
  s+=P('M0 300 L60 300 Q80 300 84 320 L90 400 L0 400Z',K.lg('#FF6A6A','#E04040'))+R(4,312,50,34,'#CFEFFF',4)+C(40,404,16,'#4A4A6A')+C(40,404,6,'#B8B8D0')+R(0,286,40,14,'#FFD24D',3);
  return s},
 items:[
  {id:'closet',k:'bad',x:335,y:170,r:60,nm:'躲在衣櫃裡',why:'不可以躲在衣櫃裡！要趕快往外、往下逃。',
   bad:K=>R(298,108,76,124,K.lg('#E8B888','#D49A68'),6)+R(304,114,32,112,'#3A2A4A',3)+person(K,322,226,{s:.78,pose:'hold',shirt:'#FFB0D0'})+R(338,114,32,112,'#E2AE7E',3)+P('M304 114 L282 120 L282 226 L304 226Z','#E2AE7E')+C(344,170,3,'#8A5A3A'),
   good:K=>R(298,108,76,124,K.lg('#E8B888','#D49A68'),6)+R(304,114,32,112,'#E2AE7E',3)+R(338,114,32,112,'#E2AE7E',3)+C(330,170,3,'#8A5A3A')+C(342,170,3,'#8A5A3A')+HI(316,124,6,3,.5)},
  {id:'lift',k:'bad',x:212,y:172,r:58,nm:'搭電梯',why:'失火了不搭電梯，要走樓梯往下逃。',
   bad:K=>R(172,104,74,128,'#C8D4E8',4)+R(176,108,32,124,K.lg('#E4ECF8','#C4D0E4'))+R(210,108,32,124,K.lg('#E4ECF8','#C4D0E4'))+R(250,150,14,26,'#9AA8C8',3)+C(257,157,3.4,'#FFD24D')+C(257,169,3.4,'#FFE9A0')+person(K,232,228,{s:.78,pose:'reach',girl:false,shirt:'#8FD0FF'}),
   good:K=>R(172,104,74,128,'#C8D4E8',4)+R(176,108,32,124,K.lg('#E4ECF8','#C4D0E4'))+R(210,108,32,124,K.lg('#E4ECF8','#C4D0E4'))+R(250,150,14,26,'#9AA8C8',3)+R(182,140,56,34,'#FFF',4)+TX(210,154,'失火','12','#E04A4A')+TX(210,168,'不搭電梯','11','#E04A4A')},
  {id:'smoke',k:'bad',x:500,y:180,r:60,nm:'站著走進煙裡',why:'有煙的時候，壓低身體、沿著牆走，不要站直。',
   bad:K=>person(K,500,230,{s:.8,pose:'walk',shirt:'#FFD06A'})+smoke(470,150,.9,.6),
   good:K=>person(K,520,230,{s:.8,pose:'low',shirt:'#FFD06A',flip:true})+smoke(470,150,.9,.45)},
  {id:'teddy',k:'bad',x:470,y:350,r:58,nm:'回去拿玩具',why:'不回去拿玩具！人先逃出去，最重要。',
   bad:K=>teddy(430,404,1.1)+person(K,480,404,{s:.8,pose:'reach',shirt:'#B8A8FF',flip:true}),
   good:K=>teddy(430,404,1.1)+P('M452 360 q6 -8 12 0 q6 -8 12 0 q0 10 -12 16 q-12 -6 -12 -16Z','#FF9EC4','opacity=".8"')},
  {id:'lighter',k:'bad',hard:1,x:336,y:322,r:52,nm:'玩打火機',why:'打火機、火柴不是玩具，不玩，交給大人。',
   bad:K=>person(K,336,404,{s:.72,pose:'hold',girl:false,shirt:'#7FE0C0'})+G(337,386,R(-6,-11,12,17,'#FF4F74',2.6)+R(-5,-16,10,6,'#C8CEE4',1.4)+R(-3,-18.6,5,3,'#8E94B4',1)+HI(-2.6,-4,1.6,4,.6)),
   good:K=>G(336,342,R(-26,-8,52,10,'#C8A0E0',3)+TX(0,-12,'交給大人','12','#8A5AAA'))},
  {id:'fireman',k:'ok',x:96,y:368,r:62,why:'消防員戴著面罩，不可怕。看到他，要走向他喔！',art:K=>person(K,100,452,{adult:true,s:.82,fire:true,hat:'fire',mask:true,shirt:'#E0A848',pants:'#C08A3A',girl:false,pose:'wave'})},
  {id:'exit',k:'ok',x:640,y:110,r:44,why:'綠色的逃生指示燈，照著它走就對了！',art:K=>''}
 ]};
/* ===== pool48 社區游泳池 ===== */
SC.pool48={nm:'社區游泳池',
 bg:K=>{let s=R(0,0,800,140,K.lg('#BFEFFF','#E8FAFF'))+C(90,50,26,'#FFE27A')+HI(84,44,8,5,.6);
  s+=R(0,120,800,40,'#FFFFFF')+(()=>{let f='';for(let x=10;x<800;x+=26)f+=R(x,104,8,40,'#F0F4FF',3);return f})();
  s+=R(0,150,800,350,K.lg('#FBEFDF','#F2E0C8'));
  s+=R(140,232,560,214,K.lg('#9FE6FF','#4FB8EC',true),18)+R(140,232,560,214,K.lg('#ffffff00','#2A88C833'),18);
  s+=R(146,238,548,8,'#fff',4,'opacity=".45"');
  for(let x=160;x<690;x+=22){s+=C(x,300,4,(x/22|0)%2?'#FF7A7A':'#fff')+C(x,375,4,(x/22|0)%2?'#FFD24D':'#fff')}
  s+=G(196,214,R(-36,-14,72,24,'#fff',6)+TX(0,4,'淺水區','15','#3A8ACA'))+G(640,214,R(-36,-14,72,24,'#fff',6)+TX(0,4,'深水區','15','#2A5A9A'));
  // 救生員高椅
  s+=PL('M716 236 L726 120 M770 236 L760 120 M720 190 L766 190','#FFFFFF',6)+R(712,112,64,12,'#FF8A8A',4);
  // 蓮蓬頭
  s+=PL('M40 300 L40 150 Q40 136 56 136 L70 136','#B8C0D8',6)+E(72,142,12,6,'#C8D0E4');
  s+=E(400,494,120,8,'#7FD0FF','opacity=".25"');
  return s},
 items:[
  {id:'run',k:'bad',x:420,y:440,r:56,nm:'池邊奔跑',why:'池邊地板滑滑的，不奔跑，慢慢走。',
   bad:K=>E(380,488,22,5,'#7FD0FF','opacity=".7"')+E(456,492,18,4,'#7FD0FF','opacity=".7"')+person(K,420,486,{s:.78,pose:'run',shirt:'#FF8AB8',hat:'cap'}),
   good:K=>E(380,488,22,5,'#7FD0FF','opacity=".5"')+person(K,420,486,{s:.78,pose:'stand',shirt:'#FF8AB8',hat:'cap'})},
  {id:'push',k:'bad',x:330,y:182,r:58,nm:'推人',why:'不推人！在池邊推人，很危險。',
   bad:K=>person(K,306,228,{s:.74,pose:'push',girl:false,shirt:'#7FE0C0',hat:'cap',hc:'#FFB86A'})+person(K,350,226,{s:.74,pose:'up',shirt:'#FFB0D0',hat:'cap',mouth:'o',flip:true}),
   good:K=>person(K,306,228,{s:.74,pose:'stand',girl:false,shirt:'#7FE0C0',hat:'cap',hc:'#FFB86A'})+person(K,350,228,{s:.74,pose:'wave',shirt:'#FFB0D0',hat:'cap',flip:true})},
  {id:'jump',k:'bad',x:540,y:186,r:58,nm:'跳水',why:'不跳水！從樓梯慢慢下水。',
   bad:K=>person(K,540,196,{s:.74,pose:'up',girl:false,shirt:'#FFD06A',hat:'cap',hc:'#8AE07A'})+E(540,246,26,6,'#fff','opacity=".7"'),
   good:K=>PL('M566 228 L566 270 M590 228 L590 270 M566 242 L590 242 M566 258 L590 258','#E8EEF8',4.5)+person(K,540,228,{s:.74,pose:'point',girl:false,shirt:'#FFD06A',hat:'cap',hc:'#8AE07A'})},
  {id:'deep',k:'bad',x:620,y:350,r:62,nm:'一個人在深水區',why:'只在站得到的淺水區，大人要在旁邊。游泳圈是玩具，不能代替大人。',
   bad:K=>inWT(K,620,360,person(K,0,30,{s:.66,pose:'up',shirt:'#B8A8FF',hat:'cap',hc:'#FF8AB8'}),8,30)+G(620,360,P('M-31 6Q-31 18 0 18Q31 18 31 6Q31 0 22 -2Q24 10 0 10Q-24 10 -22 -2Q-31 0 -31 6Z','#FF8A5A')+LS('M-24 5l4 8M-8 11v6M10 11l-1 6M24 5l-4 8','#FFFFFF',3.4,.9)),
   good:K=>inWT(K,232,348,person(K,0,24,{s:.62,pose:'wave',shirt:'#B8A8FF',hat:'cap',hc:'#FF8AB8'}),6,24)+inWT(K,290,350,person(K,0,48,{adult:true,s:.62,pose:'wave',shirt:'#7FB8FF',girl:false}),14,29)},
  {id:'guard',k:'ok',x:744,y:124,r:56,why:'救生員吹哨子的時候，大家停下來聽，這樣很好喔！',art:K=>an('otter48',744,114,70)+C(760,92,4,'#FFD24D')},
  {id:'shower',k:'ok',x:60,y:250,r:56,why:'下水前先沖水、做暖身，這樣很好喔！',art:K=>PL('M66 150 l-6 20 M72 150 l0 22 M78 150 l6 20','#7FD0FF',2.4)+person(K,64,300,{s:.72,pose:'up',girl:false,shirt:'#FFB86A',hat:'cap',hc:'#7FD0FF'})}
 ]};
/* ===== park49 河濱自行車道和路口 ===== */
const tree=(K,x,y,s=1)=>G(x,y,`<g transform="scale(${s})">${E(0,1,20,4,'#2A1A4A','opacity=".15"')+P('M-5 0 Q-3.4 -16 -5.4 -32 H5.4 Q3.4 -16 6 0Z','#A8744A')+PL('M0 -30 L-9 -40 M1 -30 L10 -40','#A8744A',3.4)+C(-15,-40,14,'#4FAE62')+C(15,-40,14,'#4FAE62')+C(0,-34,13,'#4FAE62')+C(-9,-53,15,'#6FCB7A')+C(10,-52,14,'#66C272')+C(0,-61,13,'#82D888')+HI(-7,-64,6,3,.5)+HI(-16,-46,4,2.4,.4)+[[-14,-36],[12,-42],[3,-50],[-4,-40]].map(q=>PL(`M${q[0]} ${q[1]} q3 3 6 0`,'#3A8E50',1.3,'opacity=".6"')).join('')}</g>`);
SC.park49={nm:'河濱自行車道和路口',
 bg:K=>{let s=R(0,0,800,120,K.lg('#BFEBFF','#E9F9FF'))+C(700,46,22,'#FFE27A');
  s+=P('M0 80 Q60 60 120 78 Q180 58 250 80 L250 120 L0 120Z','#B8E0C8')+P('M500 84 Q580 56 660 82 Q720 64 800 86 L800 120 L500 120Z','#B8E0C8');
  s+=R(0,110,800,40,K.lg('#8FD8F8','#5FC0EC'))+PL('M30 128 q16 -6 32 0 M200 136 q16 -6 32 0 M420 126 q16 -6 32 0 M640 134 q16 -6 32 0','#fff',2.4,'opacity=".7"');
  s+=R(0,150,800,44,'#A8E09A')+R(0,194,800,96,K.lg('#F6B8A0','#EDA48A'))+PL('M0 242 L800 242','#fff',3,'stroke-dasharray="22 18"');
  s+=G(460,236,PL('M-14 0 a7 7 0 1 0 0.1 0 M14 0 a7 7 0 1 0 0.1 0 M-14 0 L-4 0 L4 -12 L-8 -12 M4 -12 L14 0','#fff',2.2,'opacity=".75"'));
  s+=R(0,290,800,34,'#A8E09A')+tree(K,40,300,.9)+tree(K,250,300,.8)+tree(K,770,300,.9);
  s+=R(0,322,800,26,'#E8E2F0')+R(0,348,800,120,K.lg('#8A8AA8','#77779A'))+R(0,468,800,32,'#E8E2F0');
  for(let y=356;y<462;y+=18)s+=R(420,y,120,10,'#FFFFFF',2,'opacity=".92"');
  s+=PL('M0 408 L380 408 M580 408 L800 408','#FFE27A',4,'stroke-dasharray="26 20"');
  s+=G(600,322,R(-4,-80,8,80,'#6A6A8A',3)+R(-12,-112,24,40,'#4A4A6A',6)+C(0,-102,7,'#8A3A4A')+C(0,-84,7,'#6FE3A8'));
  s+=car(K,130,440,'#9AC8FF');
  return s},
 items:[
  {id:'helmet',k:'bad',x:160,y:236,r:56,nm:'安全帽沒扣',why:'安全帽要戴正，扣好扣環。鬆鬆的不算喔！',
   bad:K=>kidBike(K,160,286,{hat:'helmet',strap:false,shirt:'#FFB0D0'}),good:K=>kidBike(K,160,286,{hat:'helmet',strap:true,shirt:'#FFB0D0'})},
  {id:'zebra',k:'bad',x:480,y:412,r:58,nm:'騎車過斑馬線',why:'過馬路要下車，牽著腳踏車走。',
   bad:K=>kidBike(K,480,446,{hat:'helmet',girl:false,shirt:'#8FD0FF',bc:'#7ACF9A'}),
   good:K=>bike(K,500,446,'#7ACF9A')+person(K,462,448,{s:.8,pose:'walk',girl:false,shirt:'#8FD0FF',hat:'helmet',hc:'#7ACF9A'})},
  {id:'phone',k:'bad',x:660,y:440,r:56,nm:'邊過馬路邊滑手機',why:'過馬路不滑手機，頭抬起來，眼睛看車子。',
   bad:K=>person(K,660,492,{s:.8,pose:'phone',shirt:'#FFD06A',mouth:'o',hand:phoneS()}),
   good:K=>person(K,660,492,{s:.8,pose:'point',shirt:'#FFD06A',flip:true})},
  {id:'ear',k:'bad',x:300,y:440,r:56,nm:'戴耳機過馬路',why:'過馬路不戴耳機聽音樂，耳朵要聽車子的聲音。',
   bad:K=>person(K,300,492,{s:.8,pose:'walk',girl:false,shirt:'#B8A8FF',ear:true}),
   good:K=>person(K,300,492,{s:.8,pose:'stand',girl:false,shirt:'#B8A8FF',earNeck:true})},
  {id:'nohand',k:'bad',hard:1,x:580,y:236,r:54,nm:'放手騎車',why:'騎車兩手要握好，不放手騎。',
   bad:K=>G(580,286,bike(K,0,0,'#FFB86A')+person(K,-8,-12,{s:.82,pose:'up',shirt:'#9FE0A0',hat:'helmet',hc:'#FFB86A'})),
   good:K=>kidBike(K,580,286,{hat:'helmet',hc:'#FFB86A',shirt:'#9FE0A0',bc:'#FFB86A'})},
  {id:'bell',k:'ok',x:370,y:236,r:52,why:'按鈴說「借過」，讓走路的人先走，這樣很好喔！',art:K=>kidBike(K,370,286,{hat:'helmet',hc:'#B88AFF',shirt:'#FFE07A',bc:'#B88AFF',bell:true})+TX(408,214,'叮！','16','#B86A00')},
  {id:'adult',k:'ok',x:720,y:230,r:56,why:'大人陪著，在自行車道上騎車，這樣很好喔！',art:K=>G(720,286,bike(K,0,0,'#7FB8FF')+person(K,-8,-12,{adult:true,s:.62,pose:'bike',girl:false,shirt:'#7FB8FF',hat:'helmet',hc:'#7FB8FF'}))}
 ]};
/* ===== 第 50 章：主角的家（客廳、廚房、浴室、陽台） ===== */
const wallFloor=(K,c1,c2,f1,f2,fy=380)=>R(0,0,800,fy,K.lg(c1,c2))+R(0,fy,800,500-fy,K.lg(f1,f2))+R(0,fy-6,800,8,dk(c2,.1));
const windowW=(K,x,y,w,h)=>R(x-8,y-8,w+16,h+16,'#FFFFFF',8)+R(x,y,w,h,K.lg('#BFE9FF','#E6F7FF'),4)+Ln(x+w/2,y,x+w/2,y+h,'#fff',5)+Ln(x,y+h/2,x+w,y+h/2,'#fff',5)+HI(x+w*.25,y+h*.2,w*.12,h*.06,.7);
SC.home50a={nm:'客廳',
 bg:K=>{let s=wallFloor(K,'#FFF4E4','#FCE6CC','#E8C8A0','#D8B088');
  s+=windowW(K,48,70,150,190)+P('M30 56 L76 56 L66 280 L26 280Z','#FF9EC4')+P('M170 56 L216 56 L222 280 L180 280Z','#FF9EC4')+R(22,50,200,10,'#C88A9A',4);
  s+=R(300,300,240,62,K.lg('#A8C8FF','#88A8F0'),18)+R(290,272,260,46,K.lg('#B8D4FF','#98B8F8'),20)+R(286,300,26,80,'#88A8F0',12)+R(528,300,26,80,'#88A8F0',12)+E(360,296,24,10,'#FFE07A')+E(470,296,24,10,'#FFB0D0');
  s+=R(310,380,10,14,'#8A6A9A',2)+R(520,380,10,14,'#8A6A9A',2);
  s+=R(690,170,86,210,K.lg('#D8A878','#C08A58'),6)+R(698,178,70,196,'#E8B888',4)+C(756,280,5,'#FFD24D')+TX(733,160,'大門','14','#8A5A3A');
  s+=R(612,318,22,30,'#FFFFFF',4)+C(619,328,2,'#8A8AA8')+C(627,328,2,'#8A8AA8')+R(621,336,2,5,'#8A8AA8');
  s+=E(600,440,60,10,'#000','opacity=".05"');
  return s},
 items:[
  {id:'chair',k:'bad',x:124,y:300,r:62,nm:'窗邊的椅子',why:'窗戶旁邊不放椅子，也不爬窗戶。',
   bad:K=>chair(K,124,392,'#F2B880')+person(K,126,336,{s:.74,pose:'reach',shirt:'#FFD06A',flip:true}),
   good:K=>R(110,252,30,10,'#8A8AA8',3)+TX(124,248,'鎖','12','#5A5A7A')},
  {id:'cord',k:'bad',x:246,y:290,r:56,nm:'拉著窗簾繩子玩',why:'窗簾的繩子要綁高高的，不拿來玩，也不繞在脖子上。',
   bad:K=>PL('M214 70 L216 250 Q222 276 238 290','#C88A9A',3)+person(K,256,380,{s:.74,pose:'reach',girl:false,shirt:'#8FD0FF',flip:true}),
   good:K=>PL('M214 70 L216 120 Q226 132 216 140 Q206 132 216 120','#C88A9A',3)+C(216,118,4,'#FFD24D')},
  {id:'bag',k:'bad',x:420,y:296,r:58,nm:'拿塑膠袋要套頭玩',why:'塑膠袋不套在頭上玩，用完交給大人收好。',
   bad:K=>person(K,420,350,{s:.72,pose:'up',shirt:'#FFB0D0',mouth:'open'})+G(420,276,P('M-20 -14 Q-22 -34 0 -36 Q22 -34 20 -14 L16 8 H-16Z','#E8F4FF','opacity=".85"')+PL('M-16 8 L16 8','#BFD8F0',2)+HI(-8,-22,3,7,.8)),
   good:K=>person(K,420,350,{s:.72,pose:'sit',shirt:'#FFB0D0'})},
  {id:'plug',k:'bad',x:604,y:370,r:58,nm:'濕的手要碰插座',why:'插座不碰；手濕濕的，也不碰電器。',
   bad:K=>person(K,592,440,{s:.8,pose:'reach',shirt:'#9FE0A0',wet:true})+cup(560,440,'#7FD0FF'),
   good:K=>R(611,318,24,32,'#FFE07A',5)+person(K,592,440,{s:.8,pose:'hold',shirt:'#9FE0A0'})+R(579,407,27,17,'#FFFFFF',4)+LS('M583 412H602M583 417H602','#FF9FC0',2,.9)},
  {id:'door',k:'bad',hard:1,x:730,y:290,r:58,nm:'自己去開門',why:'有人按門鈴，小朋友不自己開門，先叫大人來。',
   bad:K=>P('M698 178 L740 190 L740 366 L698 374Z','#E8B888')+R(740,186,30,190,'#FFF6E0')+person(K,722,440,{s:.78,pose:'reach',girl:false,shirt:'#FFB86A'})+TX(650,200,'叮咚！','15','#C85A8A'),
   good:K=>R(698,178,70,196,'#E8B888',4)+C(756,280,5,'#FFD24D')+R(744,240,20,4,'#8A8AA8',2)+person(K,690,440,{s:.78,pose:'phone',girl:false,shirt:'#FFB86A',hand:phoneS()})},
  {id:'map',k:'ok',x:420,y:150,r:58,why:'牆上貼著我家的逃生路線圖，全家一起看過，這樣很好喔！',
   art:K=>G(420,150,R(-60,-46,120,92,'#FFFFFF',6)+R(-52,-38,104,76,'#F4F8FF',3)+PL('M-48 -30 H48 V30 H-48Z M-4 -30 V0 H48 M-48 6 H-10','#9AA8C8',2.5)+PL('M-26 -14 L-26 18 L-44 18','#3FCB84',4)+P('M-44 18 l8 -6 v12Z','#3FCB84')+C(-26,-14,5,'#FF6A8A')+R(-58,-56,116,14,'#FFD24D',4)+TX(0,-45,'我家的逃生路線','11','#8A5A00'))},
  {id:'toys',k:'ok',x:480,y:450,r:46,why:'玩具收好了，走路不會絆倒，這樣很好喔！',art:K=>box(K,480,478,72,40,'#B8E0FF')+teddy(470,446,.7)+C(496,440,8,'#FF8A8A')}
 ]};
SC.home50b={nm:'廚房',
 bg:K=>{let s=wallFloor(K,'#EFFFF6','#DDF6EA','#F2E6D2','#E2D2B8',470);
  for(let x=0;x<800;x+=40)for(let y=150;y<290;y+=40)s+=R(x+2,y+2,36,36,'#FFFFFF',4,'opacity=".35"');
  s+=R(40,30,340,104,K.lg('#FFD8A8','#F2BE88'),8)+[60,170,280].map(x=>R(x,40,90,84,'#FFE4C0',6)+C(x+78,84,3.4,'#B8865A')).join('');
  s+=R(30,290,630,12,'#E8E8F4',4)+R(36,302,618,168,K.lg('#FFE0B8','#F2C898'),6)+[50,200,350,500].map(x=>R(x,314,136,146,'#FFEACC',6)+C(x+68,330,3.4,'#B8865A')).join('');
  s+=R(180,272,120,22,'#C8D8F0',8)+Ln(240,250,240,272,'#A8B8D8',5)+PL('M240 250 Q240 240 252 240','#A8B8D8',5);
  s+=R(420,270,150,22,'#5A5A7A',6)+E(460,272,22,5,'#3A3A4A')+E(530,272,22,5,'#3A3A4A')+C(570,320,7,'#E0E0EC')+C(590,320,7,'#E0E0EC');
  s+=R(676,110,110,360,K.lg('#F4F8FF','#DCE4F4'),12)+Ln(676,220,786,220,'#C8D0E4',3)+R(690,160,8,40,'#B8C0D8',3)+R(690,240,8,60,'#B8C0D8',3);
  s+=R(60,404,150,10,'#C8A0E0',3)+R(68,414,8,56,'#A880C8',2)+R(194,414,8,56,'#A880C8',2);
  return s},
 items:[
  {id:'cleaner',k:'bad',x:136,y:376,r:58,nm:'清潔劑放在飲料旁',why:'清潔劑不是飲料，要放在高高的櫃子裡，不碰。',
   bad:K=>bottle(K,96,404,'#FFB86A')+cup(126,404,'#FF9EC4')+spray(K,160,404,'#B88AFF')+person(K,232,470,{s:.78,pose:'reach',shirt:'#FFD06A',flip:true}),
   good:K=>bottle(K,110,404,'#FFB86A')+cup(146,404,'#FF9EC4')+G(105,116,spray(K,0,0,'#B88AFF'))+R(88,60,50,4,'#B8865A',2)},
  {id:'pot',k:'bad',x:452,y:262,r:56,nm:'鍋柄朝外',why:'熱鍋、熱湯不碰！鍋柄要轉到裡面。',
   bad:K=>P('M440 268 h60 v-30 q0 -8 -8 -8 h-44 q-8 0 -8 8Z',K.lg('#E8E8F4','#B8C0D8'))+R(386,240,56,8,'#6A6A8A',4)+PL('M456 222 q-6 -10 0 -18 M472 222 q-6 -10 0 -18','#fff',3,'opacity=".8"')+person(K,392,470,{s:.8,pose:'up',girl:false,shirt:'#8FD0FF'}),
   good:K=>P('M440 268 h60 v-30 q0 -8 -8 -8 h-44 q-8 0 -8 8Z',K.lg('#E8E8F4','#B8C0D8'))+R(498,240,40,8,'#6A6A8A',4)+PL('M456 222 q-6 -10 0 -18 M472 222 q-6 -10 0 -18','#fff',3,'opacity=".8"')},
  {id:'pills',k:'bad',x:330,y:266,r:50,nm:'藥放在桌上像糖果',why:'藥不是糖果，顏色再漂亮也不吃，交給大人收好。',
   bad:K=>R(318,262,20,28,'#FFFFFF',5)+R(316,256,24,8,'#FF8AB8',3)+['#FF8A8A','#FFD24D','#7FD0FF','#9FE0A0','#B88AFF'].map((c,i)=>E(296+i*16+(i%2)*4,286-(i%2)*4,6,4,c)).join(''),
   good:K=>G(330,286,R(-22,-26,44,26,'#FFFFFF',5)+R(-4,-22,8,18,'#FF6A8A',1)+R(-9,-17,18,8,'#FF6A8A',1))},
  {id:'gas',k:'bad',x:624,y:390,r:56,nm:'聞到瓦斯味',why:'聞到怪怪的瓦斯味，不碰開關，馬上告訴大人。',
   bad:K=>PL('M580 326 q10 -10 20 0 q10 10 20 0 M584 344 q10 -10 20 0 q10 10 20 0','#9AD07A',3,'opacity=".9"')+person(K,630,470,{s:.8,pose:'cover',shirt:'#FFB0D0',flip:true}),
   good:K=>person(K,630,470,{s:.8,pose:'wave',shirt:'#FFB0D0',flip:true})+G(600,362,R(-40,-18,80,26,'#FFFFFF',10)+TX(0,0,'告訴大人！','13','#C8506A'))},
  {id:'sos',k:'ok',x:730,y:170,r:44,why:'冰箱上貼著緊急電話，這樣很好喔！',art:K=>G(730,168,R(-30,-34,60,64,'#FFFBE0',4)+C(0,-36,5,'#FF6A8A')+TX(0,-10,'119','17','#E04A4A','font-family="var(--latin,sans-serif)"')+TX(0,16,'110','17','#3A5AB8','font-family="var(--latin,sans-serif)"'))},
  {id:'sink',k:'ok',x:240,y:256,r:40,why:'用完水，水龍頭關好了，這樣很好喔！',art:K=>''}
 ]};
SC.home50c={nm:'浴室',
 bg:K=>{let s=R(0,0,800,360,K.lg('#E4F6FF','#CDEBFA'));for(let x=0;x<800;x+=50)for(let y=0;y<360;y+=50)s+=R(x+2,y+2,46,46,'#FFFFFF',5,'opacity=".3"');
  s+=R(0,360,800,140,K.lg('#F4FAFF','#DDEAF6'));for(let x=0;x<800;x+=60)s+=Ln(x,360,x-30,500,'#C8DCEC',2);
  s+=R(20,276,250,120,K.lg('#FFFFFF','#E4ECF8'),26)+R(30,284,230,22,'#9FE0FF',10)+R(52,250,10,30,'#C8D0E4',3)+R(46,246,28,8,'#C8D0E4',4)+C(84,264,6,'#FF8A8A')+C(100,264,6,'#7FB8FF');
  s+=R(410,300,124,124,K.lg('#FFFFFF','#E8EEF8'),8)+R(400,276,144,30,'#FFFFFF',12)+E(472,284,46,8,'#BFE9FF')+R(466,250,12,26,'#C8D0E4',4);
  s+=R(420,120,104,120,K.lg('#E8F8FF','#C8E8F8'),12)+HI(446,150,12,24,.6);
  s+=R(560,210,22,30,'#FFFFFF',4)+C(567,220,2,'#8A8AA8')+C(575,220,2,'#8A8AA8');
  s+=R(600,70,170,10,'#C8A0E0',4)+R(610,80,6,20,'#A880C8',2)+R(750,80,6,20,'#A880C8',2);
  s+=R(700,380,84,90,K.lg('#FFE4C0','#F2C898'),10)+PL('M700 400 H784 M700 420 H784 M700 440 H784','#E8B880',2);
  return s},
 items:[
  {id:'run',k:'bad',x:330,y:440,r:58,nm:'濕地板上跑',why:'浴室地板滑滑的，要慢慢走。',
   bad:K=>E(300,486,26,6,'#9FE0FF','opacity=".9"')+E(360,476,20,5,'#9FE0FF','opacity=".9"')+person(K,330,490,{s:.8,pose:'run',shirt:'#FFB0D0'}),
   good:K=>R(286,480,92,14,'#B8E8C8',6)+person(K,330,490,{s:.8,pose:'stand',shirt:'#FFB0D0'})},
  {id:'dryer',k:'bad',x:516,y:268,r:46,nm:'吹風機放在水旁邊',why:'吹風機不放在水旁邊，用完請大人拔掉插頭收好。',
   bad:K=>G(512,276,R(-4,-14,26,16,'#B88AFF',8)+R(10,-2,8,16,'#9A6AE0',3))+PL('M526 284 Q560 300 566 238','#6A6A8A',2.5),
   good:K=>G(600,140,R(-4,-14,26,16,'#B88AFF',8)+R(10,-2,8,16,'#9A6AE0',3))+R(590,104,4,22,'#A880C8',2)},
  {id:'hide',k:'bad',x:472,y:368,r:50,nm:'要躲進櫃子',why:'不躲進櫃子裡，玩捉迷藏要選安全、大人看得到的地方。',
   bad:K=>R(420,312,104,104,'#5A4A6A',6)+R(474,312,50,104,'#F4F8FF',4)+C(482,364,3,'#B8C0D8')+P('M420 312 L398 320 L398 414 L420 416Z','#F4F8FF')+person(K,388,470,{s:.62,pose:'reach',girl:false,shirt:'#9FE0A0'}),
   good:K=>R(420,312,50,104,'#F4F8FF',4)+R(474,312,50,104,'#F4F8FF',4)+C(462,364,3,'#B8C0D8')+C(482,364,3,'#B8C0D8')},
  {id:'pods',k:'bad',x:650,y:440,r:50,nm:'洗衣球放在地上',why:'洗衣球不是糖果，不碰不吃，放在高高的地方。',
   bad:K=>R(624,440,52,34,'#FFFFFF',8)+['#FF8AB8','#7FD0FF','#FFD24D','#9FE0A0'].map((c,i)=>C(632+i*12,438-(i%2)*6,7,c)+HI(630+i*12,435-(i%2)*6,2.4,1.4,.7)).join('')+C(690,470,7,'#7FD0FF'),
   good:K=>G(700,70,R(-26,-30,52,30,'#FFFFFF',8)+R(-26,-32,52,8,'#FF8AB8',4))},
  {id:'hot',k:'bad',hard:1,x:110,y:262,r:50,nm:'自己開熱水',why:'熱水很燙！洗澡水請大人幫忙放好。',
   bad:K=>PL('M56 288 q-6 -12 0 -22 M70 288 q-6 -12 0 -22','#FFFFFF',3,'opacity=".9"')+person(K,140,360,{s:.72,pose:'reach',shirt:'#FFD06A',flip:true}),
   good:K=>G(150,300,E(0,0,12,8,'#FFE27A')+C(8,-8,7,'#FFE27A')+P('M14 -8 l6 2 l-6 2Z','#FF9A3C')+C(10,-10,1.4,EY))},
  {id:'mat',k:'ok',x:150,y:430,r:48,why:'浴缸前面鋪了止滑墊，這樣很好喔！',art:K=>R(90,416,120,26,'#9FE0C8',10)+[100,120,140,160,180].map(x=>C(x+6,429,4,'#7FD0B0')).join('')}
 ]};
SC.home50d={nm:'陽台',
 bg:K=>{let s=R(0,0,800,380,K.lg('#BFEBFF','#EAF9FF'))+C(620,60,24,'#FFE27A');
  s+=[[30,150,90],[140,120,70],[230,170,60],[520,140,80],[620,180,60]].map(([x,y,w])=>R(x,y,w,240-y+120,'#D8E4F4',6)+R(x+10,y+14,14,14,'#F4F8FF',3)+R(x+w-24,y+14,14,14,'#F4F8FF',3)).join('');
  s+=R(0,232,800,10,'#FFFFFF',4)+(()=>{let r='';for(let x=12;x<800;x+=28)r+=R(x,240,8,140,'#F0F4FF',3);return r})();
  s+=R(0,380,800,120,K.lg('#F2E6D8','#E2D2C0'));
  s+=R(20,286,130,140,K.lg('#FFFFFF','#E4ECF8'),12)+R(30,296,110,16,'#D8E0F0',4)+C(46,304,4,'#7FE3A8');
  s+=PL('M380 40 L380 380 M640 40 L640 380 M370 70 L650 70','#C8C8DC',5);
  s+=[[430,'#FF9EC4'],[490,'#8FD0FF'],[550,'#FFE07A']].map(([x,c])=>PL(`M${x} 70 l-14 14 h28 Z`,'#B8B8D0',2)+P(`M${x-18} 84 h36 v40 h-36Z`,c)).join('');
  s+=R(680,110,110,280,'#E8F4FF',6)+(()=>{let r='';for(let y=120;y<386;y+=12)r+=Ln(686,y,784,y,'#C8D8EC',1);return r})()+R(676,104,118,8,'#B8C8E0',3);
  s+=R(600,150,70,10,'#C8A0E0',3)+R(606,160,6,16,'#A880C8',2)+R(658,160,6,16,'#A880C8',2);
  return s},
 items:[
  {id:'climb',k:'bad',x:330,y:300,r:62,nm:'箱子靠著欄杆',why:'欄杆旁邊不放箱子、椅子，也不爬上去。',
   bad:K=>box(K,320,392,80,60,'#E8C08A')+box(K,330,334,60,44,'#F2D0A0')+person(K,334,292,{s:.74,pose:'up',girl:false,shirt:'#FFB86A'}),
   good:K=>box(K,600,470,70,46,'#E8C08A')+box(K,600,426,52,36,'#F2D0A0')},
  {id:'washer',k:'bad',x:110,y:376,r:62,nm:'要爬進洗衣機',why:'洗衣機不能爬進去玩！',
   bad:K=>C(84,366,40,'#3A3A5A')+C(84,366,30,'#4A4A6A')+P('M44 366 a40 40 0 0 1 -28 -30 l-8 34Z','#C8D0E4','opacity=".95"')+person(K,170,470,{s:.66,pose:'reach',shirt:'#FFB0D0',flip:true}),
   good:K=>C(84,366,40,'#C8D0E4')+C(84,366,30,K.rg('#E8F8FF','#9FC8E8'))+HI(72,352,10,6,.7)},
  {id:'bleach',k:'bad',x:236,y:440,r:52,nm:'漂白水放在地上',why:'漂白水放在高高的地方，小朋友不碰。',
   bad:K=>bottle(K,226,470,'#B8E0FF',TX(0,-16,'漂白','8','#3A5AB8'))+cup(258,470,'#FFB86A'),
   good:K=>G(634,146,bottle(K,0,0,'#B8E0FF',TX(0,-16,'漂白','8','#3A5AB8')))},
  {id:'rope',k:'bad',x:500,y:420,r:56,nm:'拿繩子要繞脖子玩',why:'繩子不繞在脖子上玩。',
   bad:K=>person(K,500,480,{s:.8,pose:'up',shirt:'#9FE0A0'})+PL('M478 398 Q500 370 522 398 Q530 430 516 452','#E86A8A',3),
   good:K=>G(380,200,PL('M0 0 a10 10 0 1 0 0.1 0 m0 4 a6 6 0 1 0 0.1 0','#E86A8A',3))},
  {id:'pot',k:'bad',hard:1,x:200,y:220,r:46,nm:'花盆放在欄杆上',why:'花盆不放在欄杆上，可能會掉下去。',
   bad:K=>plant(K,200,234,.9),good:K=>plant(K,160,474,.9)},
  {id:'mom',k:'ok',x:700,y:410,r:52,why:'大人在晾衣服，小朋友在旁邊幫忙拿衣架，這樣很好喔！',art:K=>person(K,720,470,{adult:true,s:.62,pose:'up',shirt:'#B8A8FF'})},
  {id:'screen',k:'ok',x:736,y:220,r:44,why:'紗門關好了，這樣很好喔！',art:K=>''}
 ]};
/* ===== police47 回家的路上（可選）：只畫親切的陌生人，不畫可怕的人 ===== */
const shop=(K,x,w,c,icon)=>R(x,150,w,230,K.lg('#FFF8F0','#F4E8DA'),6)+P(`M${x-6} 150 h${w+12} l-10 36 h${-w+8}Z`,c)+(()=>{let r='';for(let i=0;i<w;i+=24)r+=P(`M${x+i} 150 h12 l-4 36 h-12Z`,'#FFFFFF','opacity=".55"');return r})()+R(x+14,200,w-28,90,'#CFEFFF',6)+HI(x+30,214,12,5,.6)+R(x+w/2-20,300,40,80,'#E8C8A0',4)+G(x+w/2,130,R(-26,-16,52,26,'#FFFFFF',8)+icon);
SC.police47={nm:'回家的路上',
 bg:K=>{let s=R(0,0,800,380,K.lg('#CFEFFF','#F2FBFF'))+C(90,60,24,'#FFE27A');
  s+=shop(K,20,180,'#FF9EC4',E(-6,0,10,7,'#E8B068')+E(8,0,10,7,'#F2C080'))+shop(K,240,170,'#9FE0A0',C(0,0,8,'#FF8A8A')+R(-2,-12,4,6,'#6FCB7A'));
  s+=R(450,170,140,210,K.lg('#E8F0FF','#D0DCF4'),6)+R(450,150,140,26,'#3A5AB8',6)+TX(520,170,'派出所','16','#FFFFFF')+R(470,200,100,70,'#CFEFFF',6)+R(500,290,40,90,'#B8C8E8',4)+C(520,140,8,'#FF6A6A');
  s+=R(610,190,180,190,K.lg('#FFF4E0','#F4E0C0'),6)+P('M600 190 L700 130 L800 190Z','#F2A07A')+R(670,300,40,80,'#D8A878',4)+R(630,220,40,40,'#CFEFFF',4)+R(730,220,40,40,'#CFEFFF',4)+TX(700,176,'我家','15','#8A5A3A');
  s+=R(0,380,800,90,K.lg('#EFE8F4','#E0D8EA'))+R(0,470,800,30,'#8A8AA8')+PL('M0 486 L800 486','#FFE27A',3,'stroke-dasharray="24 18"');
  return s},
 items:[
  {id:'car',k:'bad',x:130,y:420,r:62,nm:'跟不熟的人上車',why:'不熟的人叫你上車，就算很親切、說認識爸媽，也說「不要」，馬上走開。',
   bad:K=>car(K,110,500,'#C8B8FF',{open:true})+person(K,100,470,{adult:true,s:.56,pose:'wave',girl:false,shirt:'#9FD8C0'})+person(K,170,468,{s:.7,pose:'reach',shirt:'#FFD06A',flip:true}),
   good:K=>car(K,110,500,'#C8B8FF')+person(K,210,468,{s:.7,pose:'run',shirt:'#FFD06A'})+G(204,380,R(-30,-14,60,24,'#FFFFFF',10)+TX(0,4,'不要！','14','#C8506A'))},
  {id:'candy',k:'bad',x:330,y:420,r:58,nm:'拿不熟的人給的糖果',why:'不熟的人給的糖果、飲料，不拿、不吃。',
   bad:K=>person(K,300,470,{adult:true,s:.56,pose:'reach',shirt:'#FFC8A0'})+G(336,408,E(0,0,8,6,'#FF8AB8')+P('M-8 0 l-6 -5 v10Z M8 0 l6 -5 v10Z','#FF8AB8'))+person(K,350,468,{s:.7,pose:'reach',girl:false,shirt:'#8FD0FF',flip:true}),
   good:K=>person(K,300,470,{adult:true,s:.56,pose:'stand',shirt:'#FFC8A0'})+person(K,360,468,{s:.7,pose:'stand',girl:false,shirt:'#8FD0FF',flip:true})+G(370,380,R(-40,-14,80,24,'#FFFFFF',10)+TX(0,4,'不要，謝謝','13','#C8506A'))},
  {id:'wallet',k:'bad',x:470,y:430,r:52,nm:'撿到錢包放口袋',why:'撿到東西，交給警察或大人。',
   bad:K=>person(K,470,470,{s:.7,pose:'hold',shirt:'#FFB0D0',hand:R(-10,-6,16,11,'#B8865A',3)}),
   good:K=>person(K,500,470,{s:.7,pose:'reach',shirt:'#FFB0D0',hand:R(-2,-6,16,11,'#B8865A',3)})},
  {id:'cop',k:'ok',x:590,y:410,r:50,why:'黑熊警察在派出所，需要幫忙可以找他。',art:K=>an('bearcop47',590,470,80)},
  {id:'fam',k:'ok',x:720,y:420,r:52,why:'和家人一起走，這樣很好喔！',art:K=>person(K,705,470,{adult:true,s:.56,pose:'hold',shirt:'#7FB8FF',girl:false})+person(K,742,470,{s:.6,pose:'wave',shirt:'#FFE07A',flip:true})}
 ]};
SC.home50=SC.home50a;
/* ===== home50r 主角自己的房間（第 50 章大冒險：居家安全小偵探）：只畫東西「正要出問題」的樣子，主角拿放大鏡在房間裡 ===== */
const strip=(n)=>G(0,0,R(-46,-12,92,22,'#FFFFFF',8)+R(-46,-12,92,6,'#E8ECF8',4)+Array.from({length:4},(_,i)=>R(-36+i*22,-6,12,10,'#C8D0E4',3)).join('')+Array.from({length:n},(_,i)=>R(-38+i*22,-24,16,18,['#FF9EC4','#8FD0FF','#FFE07A','#9FE0A0','#B8A8FF'][i%5],4)+PL(`M${-30+i*22} -24 Q${-30+i*22} -44 ${-40+i*30} -52`,'#8A8AA8',2.4)).join('')+PL('M46 0 Q70 4 80 -10','#8A8AA8',3));
const scissors=(open)=>open?G(0,0,PL('M-4 0 L26 -14 M-4 0 L26 10','#9AA8C8',5)+C(-12,-6,7,'none','stroke="#FF7AA8" stroke-width="4"')+C(-12,8,7,'none','stroke="#FF7AA8" stroke-width="4"')):G(0,0,PL('M-2 0 L26 -2','#9AA8C8',5)+C(-10,-5,6,'none','stroke="#FF7AA8" stroke-width="4"')+C(-10,6,6,'none','stroke="#FF7AA8" stroke-width="4"'));
const roomHero=()=>{try{return `<g class="q8hero">${String(princess(S.look)).replace(/^<svg /,'<svg x="380" y="300" width="105" height="150" preserveAspectRatio="xMidYMax meet" ')}</g>`}catch(e){return ''}};
const magnifier=(x,y,s=1)=>G(x,y,`<g transform="scale(${s})">${PL('M10 10 L30 30','#B8865A',8)+C(0,0,16,'#DFF4FF','stroke="#FFD24D" stroke-width="6"')+HI(-5,-5,5,3,.8)}</g>`);
SC.home50r={nm:'我的房間',
 bg:K=>{let s=R(0,0,800,390,K.lg('#FFF0F8','#F8E0F0'))+R(0,384,800,116,K.lg('#E8C8A0','#D8B088'))+R(0,380,800,8,'#E8B8D0');
  for(let x=20;x<800;x+=60)s+=C(x,30,3,'#FFD0E8')+C(x+30,70,3,'#FFE4F0');
  s+=windowW(K,300,80,150,150)+P('M284 66 L324 66 L316 246 L280 246Z','#B8A8FF')+P('M426 66 L466 66 L470 246 L434 246Z','#B8A8FF')+R(276,60,196,10,'#9A8AD8',4);
  s+=R(30,300,240,90,K.lg('#FFFFFF','#F4E8FF'),14)+R(30,276,30,120,'#E8B8D0',8)+R(24,262,42,22,'#F2C8DC',10)+R(70,318,200,60,K.lg('#FFB0D0','#FF8AB8'),12)+R(76,296,70,28,'#FFFFFF',12)+HI(110,330,30,6,.4);
  s+=R(276,330,56,60,'#E8C8A0',6)+R(282,338,44,8,'#D8B088',3);
  s+=G(150,150,R(-56,-40,112,80,'#FFFFFF',6)+R(-48,-32,96,64,'#F4F8FF',3)+PL('M-44 -26 H44 V26 H-44Z M-4 -26 V0 H44','#9AA8C8',2.2)+PL('M-24 -10 L-24 16 L-40 16','#3FCB84',3.5)+C(-24,-10,4,'#FF6A8A'));
  s+=R(520,300,180,14,'#E8B888',5)+R(530,314,10,80,'#D8A070',3)+R(680,314,10,80,'#D8A070',3)+R(540,240,8,60,'#B8A8E8',3)+P('M524 240 h40 l-8 -24 h-24Z','#FFE07A')+R(620,262,26,38,'#9FE0C8',6);
  s+=R(716,150,78,240,'#F4E0C8',4)+R(722,156,66,234,'#FFF8EE',3);for(let i=0;i<5;i++)s+=R(726,340-i*28+28,58,10,'#E8C8A0',2);s+=TX(755,146,'樓梯','14','#8A5A3A');
  s+=roomHero()+magnifier(500,370,1.1);
  return s},
 items:[
  {id:'strip',k:'bad',x:330,y:420,r:62,nm:'插座插得滿滿的',why:'插座不要插得滿滿的，請大人整理好。',bad:K=>G(330,440,strip(5)),good:K=>G(330,440,strip(2))},
  {id:'scis',k:'bad',x:600,y:282,r:58,nm:'剪刀打開放在桌邊',why:'剪刀用完合起來，收進筆筒，不拿著跑。',bad:K=>G(670,292,scissors(true)),good:K=>G(633,250,`<g transform="rotate(-80)">${scissors(false)}</g>`)},
  {id:'chair',k:'bad',x:376,y:290,r:62,nm:'窗戶旁邊的椅子',why:'窗戶旁邊不放椅子，也不爬窗戶。',bad:K=>chair(K,376,384,'#FFB86A'),good:K=>chair(K,610,396,'#FFB86A')},
  {id:'toys',k:'bad',x:740,y:420,r:62,nm:'玩具丟在樓梯口',why:'玩具收進箱子，樓梯口空空的，才不會絆倒。',bad:K=>teddy(724,446,.9)+C(760,440,10,'#FF8A8A')+R(736,456,22,14,'#8FD0FF',3)+C(706,470,7,'#FFD24D'),good:K=>box(K,520,486,70,40,'#B8E0FF')+teddy(510,452,.6)+C(536,446,7,'#FF8A8A')},
  {id:'bagbed',k:'bad',hard:1,x:170,y:300,r:58,nm:'塑膠袋放在床上',why:'塑膠袋不放在床上，用完交給大人收好。',bad:K=>G(190,306,P('M-20 -10 Q-22 -32 0 -34 Q22 -32 20 -10 L16 12 H-16Z','#E8F4FF','opacity=".9"')+HI(-8,-20,3,7,.8)),good:K=>''},
  {id:'flash',k:'ok',x:304,y:318,r:52,why:'床邊放手電筒，晚上停電也看得到路，這樣很好喔！',art:K=>G(304,326,R(-16,-6,32,14,'#FF8AB8',6)+R(12,-8,10,18,'#FFE07A',4)+P('M22 -6 L44 -14 L44 16 L22 8Z','#FFF8C8','opacity=".7"'))},
  {id:'map',k:'ok',x:150,y:150,r:58,why:'牆上貼著我家的逃生路線圖，這樣很好喔！',art:K=>''}
 ]};
const inWT=(K,x,y,inner,wy,w)=>{const a=K.id(),b=K.id();K.defs.push(`<clipPath id="${a}"><rect x="-90" y="${wy-260}" width="180" height="260"/></clipPath><clipPath id="${b}"><rect x="-90" y="${wy}" width="180" height="90"/></clipPath>`);
 return G(x,y,`<g clip-path="url(#${b})" opacity=".34">${inner}</g>`+E(0,wy+1,w,w*.24,'#D8F4FF','opacity=".55"')+`<g clip-path="url(#${a})">${inner}</g>`+`<ellipse cx="0" cy="${wy+1}" rx="${w}" ry="${nn(w*.24)}" fill="none" stroke="#fff" stroke-width="2.4" opacity=".9"/><ellipse cx="0" cy="${wy+2}" rx="${nn(w*1.42)}" ry="${nn(w*.36)}" fill="none" stroke="#fff" stroke-width="1.8" opacity=".5"/>`)};
/* ---------- 大圖的背景（3.5 新畫法：牆面、地板、窗戶、樹都有厚度和光影；東西的位置跟原本一樣） ---------- */
const nn=v=>Math.round(v*10)/10;
const OV=(d,c,o)=>P(d,c,`opacity="${o}"`),LS=(d,c,w,o)=>PL(d,c,w,`opacity="${o}"`);
const brickW=(x,y,w,h,c,bh=16,bw=36,o=.5)=>{let d='';for(let r=0,yy=y;yy<y+h-1;yy+=bh,r++){if(yy>y)d+=`M${x} ${yy}H${x+w}`;for(let xx=x+(r%2?bw/2:0);xx<x+w;xx+=bw)if(xx>x)d+=`M${xx} ${yy}V${Math.min(yy+bh,y+h)}`}return R(x,y,w,h,c)+LS(d,lt(c,.6),1.6,o)};
const tileW=(x,y,w,h,s,c='#FFFFFF',o=.5)=>{let d='';for(let xx=x+s;xx<x+w;xx+=s)d+=`M${xx} ${y}V${y+h}`;for(let yy=y+s;yy<y+h;yy+=s)d+=`M${x} ${yy}H${x+w}`;return LS(d,c,2,o)};
const plank=(x,y,w,h,c,n=5)=>{let d='';const st=h/n;for(let i=0;i<n;i++){const yy=y+st*i;if(i)d+=`M${x} ${nn(yy)}H${x+w}`;for(let xx=x+((i*137)%190)+40;xx<x+w;xx+=190)d+=`M${xx} ${nn(yy)}V${nn(yy+st)}`}return R(x,y,w,h,c)+LS(d,dk(c,.3),1.5,.4)+LS(d,'#FFFFFF',.8,.35)};
const stripeW=(x,y,w,h,c,s=34)=>{let d='';for(let xx=x+s/2;xx<x+w;xx+=s*2)d+=`M${xx} ${y}h${Math.min(s,x+w-xx)}v${h}h${-Math.min(s,x+w-xx)}Z`;return OV(d,c,.45)};
const skirt=(x,y,w,c)=>R(x,y-11,w,11,c,2)+LS(`M${x+2} ${y-8.6}H${x+w-2}`,'#FFFFFF',1.4,.7)+OV(`M${x} ${y}H${x+w}V${y+7}H${x}Z`,'#2A1A4A',.1);
const win5=(K,x,y,w,h,o={})=>{const f=o.f||'#FFFFFF';return R(x-9,y-9,w+18,h+18,f,7)+R(x,y,w,h,K.night?K.lg('#16225C','#4656A4'):K.lg('#9ED9FC','#E6F8FF'),3)+(o.city||K.night?'':OV(`M${x} ${nn(y+h*.78)}Q${nn(x+w*.25)} ${nn(y+h*.62)} ${nn(x+w*.5)} ${nn(y+h*.76)}T${x+w} ${nn(y+h*.7)}V${y+h}H${x}Z`,'#8ED89A',.95)+C(nn(x+w*.8),nn(y+h*.7),nn(Math.min(w,h)*.1),'#5CBC70')+C(nn(x+w*.14),nn(y+h*.74),nn(Math.min(w,h)*.09),'#5CBC70'))+(K.night?'':G(nn(x+w*.24),nn(y+h*.24),HI(0,0,w*.12,h*.05,.95)+HI(-w*.06,-h*.03,w*.07,h*.05,.95)+HI(w*.05,-h*.03,w*.06,h*.045,.95)))+OV(`M${nn(x+w*.62)} ${y}L${nn(x+w*.36)} ${y+h}H${nn(x+w*.5)}L${nn(x+w*.76)} ${y}Z`,'#FFFFFF',.32)+R(nn(x+w/2-2.6),y,5.2,h,f)+R(x,nn(y+h*.46),w,5.2,f)+R(x-13,y+h+7,w+26,8,f,3)+OV(`M${x} ${y}H${x+w}V${y+4}H${x}Z`,'#2A3A6A',.14)};
const curt5=(x,y,w,h,c,rod)=>{const q=(X,d)=>P(`M${X} ${y}H${X+d*w*.26}Q${nn(X+d*w*.27)} ${nn(y+h*.42)} ${nn(X+d*w*.1)} ${nn(y+h*.62)}Q${nn(X+d*w*.17)} ${nn(y+h*.8)} ${nn(X+d*w*.19)} ${y+h}H${nn(X-d*4)}Z`,c)+LS([.05,.11,.17].map(t=>`M${nn(X+d*w*t)} ${y+4}Q${nn(X+d*w*(t+.01))} ${nn(y+h*.4)} ${nn(X+d*w*t*.5)} ${nn(y+h*.6)}M${nn(X+d*w*t*.5)} ${nn(y+h*.66)}L${nn(X+d*w*t*.95)} ${y+h-4}`).join(''),dk(c,.3),1.6,.4)+R(nn(d>0?X-5:X-w*.11),nn(y+h*.6),nn(w*.11+5),7,'#FFE07A',3.5);
 let fr='';const n=Math.max(4,Math.round(w/26)),st=w/n;for(let i=0;i<n;i++)fr+=`${i?'L':'M'}${nn(x+st*i)} ${y}Q${nn(x+st*(i+.5))} ${y+34} ${nn(x+st*(i+1))} ${y}`;
 return q(x,1)+q(x+w,-1)+P(`M${x-2} ${y-2}H${x+w+2}V${y+7}`+[...Array(n)].map((_,i)=>`Q${nn(x+w-st*(i+.5))} ${y+25} ${nn(x+w-st*(i+1))} ${y+7}`).join('')+'Z',lt(c,.18))+R(x-10,y-9,w+20,7,rod||'#C88A5A',3.5)+C(x-11,y-5.5,5.4,'#FFD24D')+C(x+w+11,y-5.5,5.4,'#FFD24D')};
const pic5=(x,y,w,h,inner,c='#C98F58')=>OV(`M${x+3} ${y+5}h${w}v${h}h${-w}Z`,'#2A1A4A',.12)+R(x,y,w,h,c,4)+R(x+5,y+5,w-10,h-10,'#FFFFFF',2)+inner;
const door5=(K,x,y,w,h,c,o={})=>R(x-7,y-7,w+14,h+7,lt(c,.45),5)+R(x,y,w,h,c,3)+(o.glass?R(x+8,y+9,w-16,h*.4,K.lg('#D6F2FF','#A8DCF6'),4)+OV(`M${x+14} ${nn(y+h*.36)}L${x+w*.6} ${y+13}H${x+w*.78}L${x+30} ${nn(y+h*.36)}Z`,'#FFFFFF',.5)+R(x+8,nn(y+h*.52),w-16,nn(h*.4),lt(c,.2),4):R(x+7,y+9,w-14,nn(h*.4),lt(c,.2),4)+R(x+7,nn(y+h*.53),w-14,nn(h*.39),lt(c,.2),4))+C(o.l?x+9:x+w-9,nn(y+h*.52),4,'#FFD24D');
const sun5=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*2.1}" fill="#FFF4B8" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r*1.5}" fill="#FFF0A0" opacity=".4"/>`+C(x,y,r,'#FFDC5E');
const cl5=(x,y,k=1,o=.95)=>G(x,y,`<g transform="scale(${k})" opacity="${o}">`+[[-26,2,14],[-8,-8,19],[16,-4,17],[34,4,11]].map(q=>C(q[0],q[1],q[2],'#FFFFFF')).join('')+R(-38,2,82,12,'#F4F8FF',6)+'</g>');
const grass5=(x0,x1,y,n,c='#4FA85C')=>{let d='';for(let i=0;i<n;i++){const x=nn(x0+(x1-x0)*((i*61.8)%100)/100),yy=nn(y+((i*37)%9));d+=`M${x} ${yy}q-1.6 -5 -3.6 -7M${x} ${yy}v-9M${x} ${yy}q1.6 -5 4 -6.6`}return LS(d,c,1.6,.8)};
const flw5=(x,y,c,k=1)=>G(x,y,`<g transform="scale(${k})">`+PL('M0 0V-9','#4FA85C',1.8)+[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-14.6" rx="2.7" ry="3.5" fill="${c}" transform="rotate(${a} 0 -11)"/>`).join('')+'<circle cx="0" cy="-11" r="2" fill="#FFE07A"/></g>');
const BG5={
fire46:K=>{let s=brickW(0,46,800,364,'#F6CDBB',18,44,.55)+R(0,0,800,42,'#E2514E')+LS('M0 8H800','#FFFFFF',2,.4)+R(0,40,800,8,'#FFD24D')+[60,140,680,760].map(x=>C(x,21,6,'#FFD24D')).join('');
 s+=R(0,410,800,90,'#CFC4E4')+LS('M0 440H800M0 470H800M70 410L30 500M210 410L180 500M350 410L336 500M490 410L494 500M630 410L650 500M760 410L800 500','#FFFFFF',2.4,.5)+OV('M0 410H800V418H0Z','#2A1A4A',.12);
 s+=P('M132 78 L428 20 L740 78Z','#F08A62')+LS('M196 66 L668 66 M262 53 L606 53 M330 40 L536 40','#C85A3E',2.4,.55)+LS('M170 71 l8 7 M240 58 l8 8 M320 58 l0 8 M400 58 l0 8 M480 58 l0 8 M560 58 l-2 8 M640 60 l-8 6 M290 46 l5 7 M360 46 l2 7 M430 46 l0 7 M500 46 l-1 7 M570 48 l-5 5','#C85A3E',2,.45)+R(132,74,608,9,'#C9583E',3);
 s+=R(148,80,576,332,'#E4D4F4',6)+R(160,86,552,146,K.lg('#FDF8FF','#F0E4FF'),2)+stripeW(160,86,552,134,'#E7D6FB',17)+skirt(160,232,552,'#FFFFFF')+R(160,242,552,166,K.lg('#FFFBF0','#FFEFD4'),2);
 for(let i=0;i<9;i++)for(let j=0;j<4;j++)s+=`<circle cx="${190+i*48+(j%2)*24}" cy="${262+j*34}" r="3" fill="#FFD9A8" opacity=".55"/>`;
 s+=plank(160,396,552,14,'#D9A876',2)+skirt(160,396,440,'#FFFFFF')+R(148,231,576,12,'#B992D4',3)+OV('M160 243H712V251H160Z','#2A1A4A',.1);
 s+=win5(K,420,102,70,54,{city:1})+R(412,212,96,9,'#F2A0C0',4.5)+LS('M418 216H502','#FFFFFF',1.6,.6);
 for(let i=0;i<8;i++)s+=R(600+i*14,400-i*21,112-i*14,21,i%2?'#DDBB8C':'#E9CDA0',1)+R(598+i*14,398-i*21,114-i*14,5,'#F6E2BE',2);
 for(let i=0;i<8;i++)s+=PL(`M${605+i*14} ${396-i*21}V${360-i*21}`,'#C99A6C',3);
 s+=TB('M598 368 L712 196','#A8703E',6)+R(626,206,48,24,'#FFFFFF',8)+TX(650,224,'樓梯','15','#8A4A24')+PL('M626 90V98M654 90V98','#B992D4',2.4)+exitSign(640,110);
 s+=G(573,206,R(-15,2,30,25,'#A9B0CC',5)+R(-17,-1,34,6,'#C9D0E6',3)+LS('M-8 9V23M0 9V23M8 9V23','#7C84A6',2,.6))+flame(567,207,.8)+smoke(390,96,.9,.45)+smoke(470,112,.8,.4)+smoke(520,92,.7,.35);
 s+=door5(K,162,322,54,86,'#6CC59A',{glass:1})+R(166,294,46,21,'#2FA868',5)+TX(189,310,'出口','15','#FFFFFF');
 s+=pic5(252,272,60,44,R(259,279,46,30,K.lg('#BFE8FF','#E8F9FF'))+C(292,288,5,'#FFD24D')+OV('M259 309L272 292L284 304L292 296L305 309Z','#6CC57A',1))+E(335,409,58,5,'#2A1A4A','opacity=".12"')+R(296,358,8,50,'#B8794A',2)+R(366,358,8,50,'#B8794A',2)+R(286,346,98,13,'#DDA06A',5)+R(292,360,86,7,'#C48A58',2);
 s+=G(420,300,'')+E(36,418,60,6,'#2A1A4A','opacity=".2"')+P('M0 298 L56 298 Q78 298 83 322 L92 404 Q92 410 86 410 H0Z','#EE4A44')+R(0,352,88,9,'#FFFFFF')+R(0,362,89,3,'#FFD24D')+P('M8 310 H50 Q60 310 62 322 L66 344 H8Z','#CDEBFF')+OV('M22 344 L38 310 H48 L32 344Z','#FFFFFF',.55)+R(0,284,44,14,'#C9D0E6',3)+LS('M8 284V298M18 284V298M28 284V298','#7C84A6',2,.7)+R(48,288,16,10,'#5AB0F8',4)+C(84,382,6,'#FFF0A0')+C(38,406,19,'#3C3C58')+C(38,406,10,'#DDE2F2')+C(38,406,4,'#8E94B4');
 return s},
pool48:K=>{let s=R(0,0,800,150,K.lg('#8ED6FC','#E4F8FF'))+cl5(240,48,1)+cl5(560,36,.8)+sun5(90,50,25);
 for(let i=0;i<9;i++)s+=C(20+i*98,118-(i%3)*6,34+(i%2)*8,i%2?'#7CD088':'#64C076');
 s+=R(0,104,800,6,'#FFFFFF',3)+R(0,134,800,6,'#FFFFFF',3)+(()=>{let f='';for(let x=6;x<800;x+=26)f+=P(`M${x} 152V102Q${x+6} 92 ${x+12} 102V152Z`,'#FFFFFF');return f})();
 s+=R(0,150,800,350,K.lg('#FBE9D2','#EFD5B4'))+tileW(0,150,800,350,50,'#FFFFFF',.55)+OV('M0 150H800V158H0Z','#2A1A4A',.1);
 s+=R(124,216,592,246,'#FFFFFF',28)+LS('M150 224H690','#FFFFFF',3,.9)+R(132,224,576,230,'#8ED4F6',24)+tileW(140,226,560,226,28,'#FFFFFF',.4)+R(140,232,560,214,K.lg('#A6EAFF','#3AA6E6',true),18)+R(140,232,560,214,K.lg('#ffffff22','#1E7CC03A'),18)+OV('M140 250Q140 232 158 232H682Q700 232 700 250V256H140Z','#1E6AA8',.2);
 let wv='';for(let i=0;i<34;i++){const x=166+((i*149)%500),y=258+((i*83)%176);wv+=`M${x} ${y}q9 -6 18 0t18 0`}s+=LS(wv,'#FFFFFF',2.4,.5);
 s+=PL('M150 300H690M150 375H690','#FFFFFF',1.4,'opacity=".8"');for(let x=160;x<690;x+=22)s+=C(x,300,5.4,(x/22|0)%2?'#FF6A6E':'#FFFFFF')+C(x,375,5.4,(x/22|0)%2?'#FFC93A':'#FFFFFF');
 s+=[196,640].map((x,i)=>PL(`M${x} 225V238`,'#C0C8DC',5)+G(x,206,R(-42,-17,84,30,i?'#3A7AC8':'#4FBCEA',9)+TX(0,5,i?'深水區':'淺水區','18','#FFFFFF'))).join('');
 s+=G(94,0,PL('M160 224 q0 -22 12 -22 q12 0 12 22 M160 224 V268 M184 224 V268 M160 246 H184 M160 260 H184','#B9C4DE',5.4)+PL('M160 224 q0 -22 12 -22 q12 0 12 22 M160 224 V268 M184 224 V268','#FFFFFF',2));
 s+=TB('M716 238 L728 122','#FFFFFF',8)+TB('M772 238 L760 122','#FFFFFF',8)+PL('M722 176 H766 M720 200 H768 M718 222 H770','#E4EAF6',5)+R(710,110,68,13,'#FF6E72',5)+G(782,204,C(0,0,15,'none','stroke="#FF6E72" stroke-width="9"')+[45,135,225,315].map(a=>`<path d="M0 -19.5V-10.5" stroke="#fff" stroke-width="6" transform="rotate(${a})"/>`).join(''));
 s+=R(18,296,96,12,'#C8E6F4',5)+TB('M40 300 L40 152 Q40 138 56 138 L70 138','#B9C4DE',8)+E(74,145,16,7,'#C8D2E8')+C(40,230,6,'#FF6E72')+C(40,248,6,'#5AB0F8');
 s+=R(30,452,76,12,'#F2A25E',5)+R(36,464,8,24,'#C67A3E',2)+R(92,464,8,24,'#C67A3E',2)+R(38,440,34,12,'#FF9FC0',5)+R(40,430,30,11,'#8ED4F6',5);
 s+=E(400,494,120,8,'#7FD0FF','opacity=".35"');return s},
park49:K=>{let s=R(0,0,800,124,K.lg('#8ED6FC','#E4F8FF'))+cl5(200,40,.9)+cl5(520,30,.7)+sun5(700,46,22);
 s+=[[40,58,30,'#C9D6EE'],[82,44,36,'#D8E2F4'],[130,62,28,'#C9D6EE'],[560,54,32,'#D8E2F4'],[602,40,30,'#C9D6EE'],[640,60,40,'#D8E2F4']].map(q=>{let d='';for(let y=q[1]+8;y<100;y+=11)for(let x=q[0]+6;x<q[0]+q[2]-6;x+=9)d+=`M${x} ${y}h4v5h-4Z`;return R(q[0],q[1],q[2],56,q[3],3)+OV(d,'#FFFFFF',.8)}).join('');
 s+=P('M0 88 Q60 66 120 84 Q180 62 260 88 T500 86 Q580 62 660 86 Q720 68 800 88 V122 H0Z','#8FD2A0')+P('M0 104 Q100 88 220 104 T480 102 T800 104 V122 H0Z','#74C48A');
 s+=R(0,112,800,42,K.lg('#7CD0F8','#4FB2E8'))+LS('M20 126 q10 -5 20 0 t20 0 M150 138 q10 -5 20 0 t20 0 M300 124 q10 -5 20 0 t20 0 M420 140 q10 -5 20 0 t20 0 M560 126 q10 -5 20 0 t20 0 M690 138 q10 -5 20 0 t20 0','#FFFFFF',2.4,.75)+G(350,134,P('M-18 0H18L12 8H-12Z','#FF7A6E')+PL('M0 0V-26','#A8703E',2)+P('M2 -26L18 -4H2Z','#FFFFFF')+P('M-2 -22L-12 -4H-2Z','#FFE07A'));
 s+=R(0,150,800,48,'#8ED88A')+grass5(0,800,166,40)+[[60,184,'#FF9FC0'],[210,176,'#FFFFFF'],[330,186,'#FFD95A'],[470,178,'#FF9FC0'],[620,186,'#FFFFFF'],[760,178,'#C9A6F6']].map(q=>flw5(...q)).join('');
 s+=R(0,192,800,5,'#FFFFFF')+R(0,197,800,94,K.lg('#F2A68C','#E28C72'))+OV([...Array(46)].map((_,i)=>`M${(i*177)%800} ${206+(i*41)%78}h3v2h-3Z`).join(''),'#FFFFFF',.35)+PL('M0 243 L800 243','#FFFFFF',4,'stroke-dasharray="26 18"')+R(0,288,800,5,'#FFFFFF');
 s+=G(460,240,`<g transform="scale(1.15)">${PL('M-14 0 a7 7 0 1 0 0.1 0 M14 0 a7 7 0 1 0 0.1 0 M-14 7 L-4 7 L4 -6 L-8 -6 L-4 7 M4 -6 L14 7 M4 -6 L5 -11 L10 -12 M-8 -6 L-10 -11','#FFFFFF',2.4,'opacity=".92"')}</g>`);
 s+=R(0,293,800,31,'#84D082')+grass5(0,800,312,34)+tree(K,40,306,.95)+tree(K,250,306,.86)+tree(K,770,306,.95);
 s+=R(0,322,800,28,'#DCD6EA')+LS([...Array(14)].map((_,i)=>`M${30+i*60} 324V346`).join(''),'#A9A2C4',1.6,.6)+R(0,346,800,6,'#F6F2FC')+R(0,352,800,116,K.lg('#7E80A0','#6A6A8C'))+OV([...Array(60)].map((_,i)=>`M${(i*193)%800} ${358+(i*47)%104}h3v2h-3Z`).join(''),'#FFFFFF',.16)+R(0,464,800,6,'#F6F2FC')+R(0,470,800,30,'#DCD6EA')+LS([...Array(14)].map((_,i)=>`M${20+i*60} 472V500`).join(''),'#A9A2C4',1.6,.6);
 for(let y=357;y<462;y+=18)s+=R(416,y,128,11,'#FFFFFF',2);
 s+=PL('M0 408 L380 408 M580 408 L800 408','#FFDB6A',5,'stroke-dasharray="28 20"');
 s+=G(600,322,E(0,3,10,3,'#2A1A4A','opacity=".2"')+R(-4,-82,8,84,'#5A5A7E',3)+R(-15,-126,30,52,'#3E3E5E',8)+R(-15,-126,30,5,'#5A5A7E',2.5)+C(0,-111,9,'#6E3040')+C(0,-88,9,'#5CE6A0')+HI(-2.6,-91,2.6,1.8,.8))+car(K,130,440,'#7EB6F6');return s},
home50a:K=>{let s=R(0,0,800,380,K.lg('#FFF5E2','#FCE4C6'))+stripeW(0,0,800,380,'#FBE0BE',20)+plank(0,380,800,120,'#DDAE7C',5)+skirt(0,380,800,'#FFFFFF');
 s+=E(420,446,250,44,'#F2B4CC')+E(420,446,226,37,'#FFD6E4')+`<ellipse cx="420" cy="446" rx="205" ry="31" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" opacity=".9"/>`;
 s+=win5(K,48,72,150,190)+curt5(26,60,194,226,'#FF9EC4');
 s+=E(420,392,150,8,'#2A1A4A','opacity=".14"')+R(306,376,12,20,'#8A5A3E',3)+R(520,376,12,20,'#8A5A3E',3)+R(290,262,258,66,'#A3C0FA',24)+LS('M376 274V322M462 274V322','#6E90DE',2,.45)+R(302,316,234,46,'#8FB0F4',14)+LS('M380 320V358M458 320V358','#5E80CE',2,.5)+R(284,298,34,84,'#7E9FEA',15)+R(520,298,34,84,'#7E9FEA',15)+HI(298,310,5,6,.5)+HI(534,310,5,6,.5)+`<g transform="rotate(-10 350 300)">${R(328,278,46,40,'#FFDC6A',12)}${LS('M336 298H366M351 284V312','#FFFFFF',2,.7)}</g><g transform="rotate(10 488 300)">${R(466,278,46,40,'#FFA9C6',12)}${P('M489 306C478 299 482 290 489 295C496 290 500 299 489 306Z','#FFFFFF')}</g>`;
 s+=R(684,166,98,214,'#FFFFFF',6)+R(692,174,82,206,'#C98F58',4)+R(698,178,70,196,'#DFA873',4)+R(706,188,54,76,'#EABB88',4)+R(706,276,54,84,'#EABB88',4)+C(757,280,5,'#FFD24D')+R(708,132,50,24,'#FFFFFF',8)+TX(733,150,'大門','16','#8A4A24')+R(690,384,92,14,'#8EC8A0',6)+LS('M700 391H772','#FFFFFF',2,.7);
 s+=R(609,314,28,38,'#FFFFFF',5)+R(614,319,18,28,'#F2F4FC',5)+C(619,329,2.2,'#5A5A7A')+C(627,329,2.2,'#5A5A7A')+R(621.6,337,2.8,5,'#5A5A7A',1)+pic5(584,96,62,50,R(591,103,48,36,K.lg('#BFE8FF','#FFF4DC'))+C(626,113,6,'#FFD24D')+OV('M591 139L606 118L618 132L626 124L639 139Z','#6CC57A',1));return s},
home50b:K=>{let s=R(0,0,800,150,K.lg('#F2FFF8','#E0F8EC'))+R(0,150,800,140,'#D4F0E4')+tileW(0,150,800,140,40,'#FFFFFF',.9)+R(0,290,800,180,K.lg('#E0F6EC','#CDEBDD'))+OV([...Array(12)].map((_,i)=>`M${30+(i*113)%760} ${160+(i%3)*40}h20v20h-20Z`).join(''),'#A8DCC4',.4)+plank(0,470,800,30,'#DFC49C',2)+skirt(0,470,800,'#FFFFFF');
 s+=win5(K,440,40,170,96)+R(432,146,186,6,'#FFFFFF',3)+plant(K,470,147,.7)+plant(K,584,147,.62);
 s+=OV('M42 134H378V146H42Z','#2A1A4A',.12)+R(34,24,352,112,'#EDB27A',8)+[60,170,280].map(x=>R(x-12,34,102,92,'#FFDDB0',6)+R(x-3,44,84,72,'#FFE9CC',5)+R(x+74,72,5,24,'#C88A4A',2.5)).join('');
 s+=OV('M30 302H660V316H30Z','#2A1A4A',.14)+R(36,302,618,168,'#EDB27A',4)+[46,198,350,502].map(x=>R(x,312,146,150,'#FFDDB0',6)+R(x+10,322,126,130,'#FFE9CC',5)+R(x+52,328,42,6,'#C88A4A',3)).join('')+R(24,286,642,17,'#F4F6FE',5)+LS('M34 291H656','#FFFFFF',2.4,1)+OV([...Array(26)].map((_,i)=>`M${34+(i*97)%616} ${295+(i*3)%5}h4v2h-4Z`).join(''),'#A8B2D4',.5);
 s+=R(172,270,136,20,'#B9C6DE',9)+R(182,274,116,12,'#DDE6F4',6)+TB('M240 272 V246 Q240 232 254 232 Q266 232 266 244','#C4CEE4',7)+R(228,262,10,6,'#FF6E72',3)+R(244,262,10,6,'#5AB0F8',3);
 s+=R(414,266,168,24,'#4C4C68',6)+R(420,270,156,5,'#6A6A8C',2)+E(460,268,26,5,'#2E2E44')+E(530,268,26,5,'#2E2E44')+LS('M440 267q20 5 40 0M510 267q20 5 40 0','#FF9A5A',1.6,.8)+R(556,316,90,22,'#5A5A7A',6)+C(574,327,7.6,'#E4E8F6')+C(600,327,7.6,'#E4E8F6')+C(626,327,7.6,'#E4E8F6')+PL('M574 327V321M600 327V321M626 327V321','#5A5A7A',2);
 s+=E(731,472,62,5,'#2A1A4A','opacity=".16"')+R(674,104,114,366,'#EAF1FC',14)+LS('M680 220H782','#A9B8D6',3,1)+LS('M681 124V212M681 232V452','#FFFFFF',4,.9)+R(686,158,9,44,'#A9B6D0',4.5)+R(686,238,9,66,'#A9B6D0',4.5)+C(764,250,7,'#FF9FC0')+C(752,264,5,'#FFD24D')+P('M760 292C750 285 754 277 760 281C766 277 770 285 760 292Z','#FF6E8A');
 s+=E(136,471,80,5,'#2A1A4A','opacity=".14"')+R(66,414,9,56,'#9A72C0',2)+R(195,414,9,56,'#9A72C0',2)+R(54,402,162,13,'#C29AE4',5)+R(62,416,146,6,'#A880D0',2);return s},
home50c:K=>{let s=R(0,0,800,362,K.lg('#E2F6FF','#C4E8FA'))+tileW(0,0,800,362,50,'#FFFFFF',.95)+OV([...Array(16)].map((_,i)=>`M${((i*3)%16)*50+4} ${((i*5)%7)*50+4}h42v42h-42Z`).join(''),'#A6DCF4',.35)+R(0,176,800,14,'#6CC4EC')+LS('M0 183H800','#FFFFFF',3,.8);
 s+=R(0,360,800,140,K.lg('#EAF4FC','#CADFF0'));for(let x=-60;x<900;x+=64)s+=Ln(x,360,nn(400+(x-400)*1.5),500,'#FFFFFF',2.4);s+=LS('M0 388H800M0 422H800M0 464H800','#FFFFFF',2.4,.95)+OV('M0 360H800V368H0Z','#2A3A6A',.14);
 s+=win5(K,300,40,84,84)+E(145,400,132,8,'#2A1A4A','opacity=".14"')+R(16,268,258,20,'#FFFFFF',10)+P('M24 284H266L256 372Q252 398 226 398H64Q38 398 34 372Z','#FFFFFF')+R(30,280,230,18,K.lg('#A6E6FF','#6CC8F2'),9)+HI(80,287,22,3,.8)+[[60,276,9],[78,272,12],[98,277,8],[210,275,10],[228,277,8]].map(q=>C(q[0],q[1],q[2],'#FFFFFF')).join('')+HI(62,330,7,24,.9)+R(60,398,18,9,'#E8B84A',4)+R(212,398,18,9,'#E8B84A',4);
 s+=TB('M56 280 V252 Q56 240 68 240 H76','#C4CEE4',8)+R(44,244,22,7,'#C4CEE4',3.5)+C(94,258,6.6,'#FF6E72')+C(110,258,6.6,'#5AB0F8')+G(226,262,E(0,0,14,9,'#FFDB5A')+C(10,-10,8,'#FFDB5A')+P('M17 -11 l9 2.4 l-9 3Z','#FF8A3C')+C(12.4,-12,1.6,EY));
 s+=E(472,426,76,6,'#2A1A4A','opacity=".14"')+R(410,304,124,120,'#F4F8FF',7)+R(394,272,156,34,'#FFFFFF',14)+E(472,281,50,9,'#C9E8F8')+E(472,282,40,6,K.lg('#9FDDF8','#D6F2FF'))+TB('M472 276 V250 Q472 240 484 240 Q492 240 492 248','#C4CEE4',7)+R(454,266,12,5,'#FF6E72',2.5)+R(478,266,12,5,'#5AB0F8',2.5);
 s+=R(412,112,120,132,'#FFFFFF',16)+R(420,120,104,116,K.lg('#E4F6FF','#B6E0F4'),11)+OV('M436 236L480 120H500L456 236ZM466 236L508 126L516 130L476 236Z','#FFFFFF',.6)+C(472,104,9,'#FFF0A0')+C(440,107,7,'#FFF0A0')+C(504,107,7,'#FFF0A0');
 s+=R(556,206,30,38,'#FFFFFF',5)+R(561,211,20,28,'#F0F4FC',5)+C(567,221,2.2,'#5A5A7A')+C(575,221,2.2,'#5A5A7A')+R(569.4,229,2.8,5,'#5A5A7A',1);
 s+=OV('M604 82H768V92H604Z','#2A3A6A',.14)+R(598,68,174,13,'#C29AE4',5)+R(612,81,7,20,'#9A72C0',2)+R(752,81,7,20,'#9A72C0',2)+R(636,50,34,18,'#FFFFFF',6)+LS('M638 56H668M638 62H668','#FF9FC0',2.4,1)+R(724,46,30,22,'#8ED4F6',6)+LS('M728 53H750M728 60H750','#FFFFFF',2.4,1);
 s+=R(616,150,130,6,'#C4CEE4',3)+C(616,153,5,'#C4CEE4')+C(746,153,5,'#C4CEE4')+R(630,152,46,86,'#FFB0CC',4)+LS('M630 216H676M630 224H676','#FFFFFF',3,.9)+R(688,152,42,70,'#9EDCC0',4)+LS('M688 202H730M688 210H730','#FFFFFF',3,.9);
 s+=E(742,474,50,5,'#2A1A4A','opacity=".14"')+P('M696 388H788L780 472H704Z','#E8B272')+LS('M698 404H786M699 420H785M701 436H783M702 452H782','#B87A3E',2.4,.55)+LS('M714 390L718 470M730 390L732 470M746 390V470M760 390L758 470M774 390L770 470','#F8D8A8',2.4,.7)+R(692,382,100,12,'#F2C48A',6)+P('M708 384q8 -14 20 -4q10 -12 22 -2q12 -8 20 6Z','#8ED4F6');return s},
home50d:K=>{let s=R(0,0,800,382,K.lg('#8ED6FC','#E8F9FF'))+cl5(200,50,1)+cl5(520,40,.8)+sun5(640,60,24);
 s+=[[20,160,96,'#C9D6EE'],[130,128,80,'#D8E2F4'],[222,178,68,'#C9D6EE'],[300,196,70,'#D8E2F4'],[510,150,90,'#C9D6EE'],[612,186,70,'#D8E2F4']].map(q=>{let d='';for(let y=q[1]+16;y<360;y+=24)for(let x=q[0]+12;x<q[0]+q[2]-12;x+=20)d+=`M${x} ${y}h11v13h-11Z`;return R(q[0],q[1],q[2],204,q[3],5)+OV(d,'#FFF4C8',.85)+R(q[0]-3,q[1]-5,q[2]+6,9,'#B4C4E2',3)}).join('');
 for(let i=0;i<11;i++)s+=C(i*80,352-(i%3)*10,40,i%2?'#7CD088':'#64C076');
 s+=R(0,374,800,12,'#FFFFFF',3)+(()=>{let r='';for(let x=12;x<800;x+=28)r+=R(x,240,9,138,'#F4F7FF',4);return r})()+R(0,228,800,15,'#FFFFFF',7)+LS('M4 233H796','#FFFFFF',2,1);
 s+=R(0,382,800,118,K.lg('#EFDCC4','#DDC2A2'));for(let x=-60;x<900;x+=74)s+=Ln(x,382,nn(400+(x-400)*1.4),500,'#FFFFFF',2);s+=LS('M0 408H800M0 446H800','#FFFFFF',2,.8)+OV('M0 382H800V390H0Z','#2A1A4A',.12);
 s+=E(85,430,76,6,'#2A1A4A','opacity=".16"')+R(16,282,138,146,'#FFFFFF',13)+R(24,290,122,24,'#DDE5F4',6)+C(40,302,6,'#5CD69A')+C(60,302,6,'#FFD24D')+R(92,296,46,12,'#4C5478',4)+LS('M97 302H120','#8EF0C0',3,.9);
 s+=[380,640].map(x=>TB(`M${x} 384 V44`,'#C4CEE4',7)+R(x-16,380,32,9,'#A9B6D0',4)).join('')+TB('M366 70 H654','#C4CEE4',7);
 s+=[[430,'#FF9EC4'],[490,'#8FD0FF'],[550,'#FFD95A']].map(([x,c],i)=>PL(`M${x} 68 q5 -7 0 -8 M${x} 70 l-15 12 h30 Z`,'#8E94B4',2.2)+(i===1?P(`M${x-15} 82 H${x+15} L${x+17} 138 H${x+3} L${x} 100 L${x-3} 138 H${x-17}Z`,c):P(`M${x-10} 80 Q${x} 88 ${x+10} 80 L${x+25} 91 L${x+18} 103 L${x+13} 99 V134 H${x-13} V99 L${x-18} 103 L${x-25} 91Z`,c)+(i?P(starP(x,113,7),'#FFFFFF'):P(`M${x} 121C${x-10} 114 ${x-6} 106 ${x} 111C${x+6} 106 ${x+10} 114 ${x} 121Z`,'#FFFFFF')))).join('');
 s+=OV('M672 112H684V390H672Z','#2A3A6A',.12)+R(676,104,118,288,'#FFFFFF',7)+R(686,116,98,264,K.lg('#D6F0FF','#EAF6FF'),4)+(()=>{let d='';for(let y=122;y<378;y+=9)d+=`M688 ${y}H782`;for(let x=694;x<784;x+=9)d+=`M${x} 118V378`;return LS(d,'#8EA6C8',.9,.55)})()+R(732,116,6,264,'#FFFFFF')+R(720,240,7,26,'#A9B6D0',3.5);
 s+=OV('M606 160H666V168H606Z','#2A3A6A',.14)+R(596,146,78,13,'#C29AE4',5)+R(604,159,7,20,'#9A72C0',2)+R(660,159,7,20,'#9A72C0',2);return s},
police47:K=>{let s=R(0,0,800,382,K.lg('#8ED6FC','#EAF9FF'))+cl5(300,46,.9)+cl5(610,40,.8)+sun5(90,54,24);
 for(let i=0;i<10;i++)s+=C(i*92-6,352-(i%3)*14,48,i%2?'#8FD69A':'#78CB88');
 const shop5=(x,w,c,wall,goods,icon)=>{let aw='';const n=Math.round((w+16)/20),st=(w+16)/n;for(let i=0;i<n;i++){const X=nn(x-8+st*i),X2=nn(X+st);aw+=P(`M${X} 146H${X2}V178Q${nn((X+X2)/2)} 194 ${X} 178Z`,i%2?'#FFFFFF':c)}
  return R(x,120,w,260,wall,5)+LS([...Array(4)].map((_,i)=>`M${x+4} ${306+i*18}H${x+w-4}`).join(''),dk(wall,.2),1.4,.35)+R(x-6,112,w+12,12,lt(c,.2),4)+R(x+14,196,w-28,96,'#FFFFFF',6)+R(x+20,202,w-40,84,K.lg('#CDEFFF','#F2FBFF'),4)+goods(x+20,w-40)+OV(`M${x+30} 286L${x+62} 202H${x+80}L${x+48} 286Z`,'#FFFFFF',.4)+OV(`M${x} 178H${x+w}V202H${x}Z`,'#2A1A4A',.1)+aw+R(x-8,140,w+16,8,dk(c,.1),4)+door5(K,x+w/2-21,306,42,74,'#D79B62',{glass:1})+plant(K,x+22,381,.7)+plant(K,x+w-22,381,.7)+G(x+w/2,126,R(-30,-22,60,34,'#FFFFFF',11)+icon)};
 s+=shop5(20,180,'#FF8AB4','#FFF1DE',(x,w)=>R(x,262,w,5,'#C98F58',2)+[0,1,2,3].map(i=>E(x+22+i*32,254,12,8,i%2?'#E8A65A':'#D98C46')+LS(`M${x+16+i*32} 251l4 5M${x+23+i*32} 250l4 5`,'#FFE9C0',1.6,.9)).join('')+R(x,232,w,4,'#C98F58',2)+[0,1,2,3].map(i=>C(x+22+i*32,223,8,['#FF9FC0','#FFE07A','#B98AF0','#8ED4F6'][i])+C(x+22+i*32,223,2.6,'#FFFFFF')).join(''),E(-9,-4,11,8,'#E8A65A')+E(10,-4,11,8,'#D98C46')+LS('M-14 -7l4 5M-7 -8l4 5M5 -7l4 5M12 -8l4 5','#FFE9C0',1.6,.95));
 s+=shop5(240,170,'#6CC878','#FBF6E4',(x,w)=>R(x,262,w,5,'#C98F58',2)+[0,1,2,3,4].map(i=>C(x+16+i*25,253,9,['#FF6E62','#FFB03A','#8ED06A','#FFD24D','#B98AF0'][i])+PL(`M${x+16+i*25} 245v-4`,'#5A8A3E',2)).join('')+R(x,232,w,4,'#C98F58',2)+[0,1,2,3].map(i=>P(`M${x+20+i*29} 231q-9 -14 0 -20q9 6 0 20Z`,'#FF9A4A')+PL(`M${x+20+i*29} 212l-4 -6M${x+20+i*29} 212l4 -6`,'#5AB05A',2)).join(''),C(0,-3,10,'#FF6A62')+PL('M0 -13V-17','#5A8A3E',2.6)+E(5,-16,5,2.6,'#6CC45A'));
 s+=R(450,162,140,218,'#DCE6F8',5)+tileW(450,176,140,204,28,'#FFFFFF',.55)+R(442,144,156,34,'#3A5AB8',7)+LS('M450 150H590','#FFFFFF',2,.45)+TX(520,168,'派出所','20','#FFFFFF')+C(520,132,10,'#FF5E5E')+R(512,138,16,7,'#C9D0E6',2)+R(464,194,112,78,'#FFFFFF',6)+R(470,200,100,66,K.lg('#BFE6FF','#E8F8FF'),4)+OV('M486 266L514 200H532L504 266Z','#FFFFFF',.5)+R(518,200,5,66,'#FFFFFF')+door5(K,497,290,46,90,'#6E8CD4',{glass:1})+R(558,300,20,28,'#FFFFFF',4)+P('M568 306l3 5.4 6 1-4.4 4.2 1 6-5.6-3-5.6 3 1-6-4.4-4.2 6-1Z','#FFD24D');
 s+=R(612,190,176,190,'#FFF0D2',5)+LS([...Array(9)].map((_,i)=>`M616 ${206+i*20}H784`).join(''),'#E2C08A',1.4,.35)+P('M596 194 L692 122 Q700 116 708 122 L804 194Z','#EE8A66')+LS('M640 170H760M664 152H736M620 184H780','#C45A3C',2.2,.5)+R(740,124,22,42,'#D98A6A',3)+R(674,154,52,27,'#FFFFFF',9)+TX(700,174,'我家','18','#A8502E')+R(622,214,56,54,'#FFFFFF',5)+R(628,220,44,42,K.lg('#BFE6FF','#E8F8FF'),3)+PL('M650 220V262M628 240H672','#FFFFFF',4)+R(722,214,56,54,'#FFFFFF',5)+R(728,220,44,42,K.lg('#BFE6FF','#E8F8FF'),3)+PL('M750 220V262M728 240H772','#FFFFFF',4)+[622,722].map(x=>R(x,268,56,9,'#C98F58',3)+[10,28,46].map((d,i)=>C(x+d,266,6,['#FF9FC0','#FFE07A','#B98AF0'][i])).join('')).join('')+door5(K,672,300,38,80,'#C98452')+R(662,374,58,7,'#B9A2C8',3);
 s+=R(0,380,800,90,K.lg('#EAE3F4','#D6CCE6'))+LS('M0 408H800M0 438H800'+[...Array(13)].map((_,i)=>`M${i*70} 380L${nn(400+(i*70-400)*1.2)} 470`).join(''),'#FFFFFF',2,.7)+OV('M0 380H800V387H0Z','#2A1A4A',.12)+R(0,464,800,7,'#F8F4FC')+R(0,471,800,29,K.lg('#7E80A0','#6A6A8C'))+PL('M0 487 L800 487','#FFDB6A',4,'stroke-dasharray="26 18"');return s},
home50r:K=>{let s=R(0,0,800,384,K.lg('#FFEAF5','#F8D8EC'))+stripeW(0,0,800,384,'#FBDCEE',20);
 for(let x=20;x<800;x+=60)for(let y=34;y<370;y+=68)s+=((x/60|0)+(y/68|0))%2?`<path d="M${x} ${y+5}c-7 -5 -4 -11 0 -7.6c4 -3.4 7 2.6 0 7.6Z" fill="#FFB4D2" opacity=".55"/>`:`<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" opacity=".9"/>`;
 s+=plank(0,384,800,116,'#DDAE7C',5)+skirt(0,384,800,'#FFFFFF')+E(420,452,220,38,'#C9B2F4')+E(420,452,196,31,'#E4D8FC')+`<ellipse cx="420" cy="452" rx="176" ry="26" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8" opacity=".9"/>`;
 s+=win5(K,300,80,150,150)+curt5(280,68,192,184,'#B8A0F4','#9A72C0');
 s+=E(150,398,130,8,'#2A1A4A','opacity=".14"')+R(24,250,36,146,'#E89ABE',12)+C(42,248,11,'#F6BCD6')+R(258,320,20,76,'#E89ABE',8)+C(268,318,8,'#F6BCD6')+R(44,316,222,30,'#FFFFFF',12)+R(50,340,214,46,'#F6BCD6',8)+P('M96 312Q180 304 260 314Q266 316 266 324V372Q180 382 92 372Q88 338 96 312Z','#FF9AC0')+LS('M112 330Q180 322 256 330M108 350Q180 342 258 350','#FFFFFF',2.6,.65)+[130,170,210,246].map((x,i)=>C(x,341+(i%2)*18,4.4,'#FFFFFF')).join('')+P('M92 314Q180 304 262 314V324Q180 314 92 325Z','#FFFFFF')+R(58,292,66,32,'#FFFFFF',14)+HI(80,301,14,4,1);
 s+=R(276,328,58,64,'#D79B62',6)+R(272,322,66,10,'#EABB88',4)+R(283,340,44,18,'#EABB88',4)+R(283,363,44,18,'#EABB88',4)+C(305,349,2.8,'#A8622E')+C(305,372,2.8,'#A8622E');
 s+=pic5(90,106,120,88,R(98,114,104,72,'#F6FAFF',3)+PL('M104 122 H196 V178 H104Z M146 122 V150 H196','#8EA0C8',2.4)+PL('M126 140 L126 168 L110 168','#2FBE74',4)+P('M110 161 l-9 7 l9 7Z','#2FBE74')+C(126,138,5,'#FF5E7E'),'#FFC24A');
 s+=E(610,398,104,6,'#2A1A4A','opacity=".12"')+R(526,312,12,84,'#C07C46',3)+R(684,312,12,84,'#C07C46',3)+R(530,316,162,16,'#D2935C',4)+R(512,298,198,16,'#EABB88',6)+G(544,298,R(-12,-5,24,5,'#9A72C0',2.5)+R(-3.4,-58,6.8,54,'#B08AE4',3)+P('M-24 -56 L-15 -88 H15 L24 -56Z','#FFDC6A')+LS('M-12 -60L-8 -84M0 -60V-84M12 -60L8 -84','#E0A83A',1.6,.5))+R(618,264,30,36,'#7ED6B4',6)+LS('M622 276H644','#FFFFFF',2.4,.8)+PL('M626 264V246','#FFB03A',4)+PL('M640 264V250','#5AB0F8',4);
 s+=R(712,146,86,246,'#EBCBA4',5)+R(720,154,72,238,K.lg('#FFF6E4','#FFE6C6'),3)+(()=>{let r='';for(let i=0;i<6;i++)r+=R(722+i*3,366-i*30,68-i*3,30,i%2?'#E2BE90':'#EFD2A8',1)+R(720+i*3,364-i*30,70-i*3,5,'#FBE8C8',2);return r})()+TB('M722 330 L786 158','#A8703E',5)+R(728,118,54,25,'#FFFFFF',9)+TX(755,137,'樓梯','16','#8A4A24');
 s+=roomHero()+magnifier(500,370,1.1);return s}
};
function starP(x,y,r){let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,z=i%2?r*.5:r;d+=(i?'L':'M')+nn(x+z*Math.cos(a))+' '+nn(y+z*Math.sin(a))}return d+'Z'}
if(!window.B5off)Object.keys(BG5).forEach(k=>{if(SC[k])SC[k].bg=BG5[k]});
/* ---------- 台詞（id＝S8S_＋key；TSV 由 dev/c2src/lines.js 產生） ---------- */
const LN={
 d_done:'全部找到了！你是安全小偵探！',d_ok:'這樣很好喔！',d_tip1:'仔細看看，誰做得不對呢？',d_tip2:'我幫你，看發光的地方！',d_more:'還有喔，再找找看！',
 d_in_fire46:'逃生演練屋：誰做得不對？點一下，幫他改過來！',
 d_in_police47:'回家的路上：誰做得不對？點一下，幫他改過來！',
 d_in_pool48:'社區游泳池：誰做得不對？點一下，幫他改過來！',
 d_in_park49:'自行車道：誰做得不對？點一下，幫他改過來！',
 d_in_home50a:'客廳：哪裡有危險？點一下，貼上小貼紙！',
 d_in_home50b:'廚房：哪裡有危險？點一下，貼上小貼紙！',
 d_in_home50c:'浴室：哪裡有危險？點一下，貼上小貼紙！',
 d_in_home50r:'我的房間：哪裡有危險？點一下，貼上小貼紙！',
 d_in_home50d:'陽台：哪裡有危險？點一下，貼上小貼紙！'};
const L=k=>LN[k]||'';
/* 選項念出來：題目念完，一張一張亮起來、念它的字（不識字也聽得懂）；小朋友點了就停 */
async function readOpts(els,txt,ok){try{for(const el of els){if(!el.isConnected||(ok&&!ok()))return;el.classList.add('reading');await Promise.race([SAY([txt(el)]),wait(window.__s8fast?20:2600)]);el.classList.remove('reading');if(!el.isConnected||(ok&&!ok()))return;await wait(window.__s8fast?5:120)}}catch(e){}}
/* 手機橫放時寵物泡泡會蓋住題目：改成只念＋放在自己的說明格 */
const PS2=(text,box)=>{if(shortLand2()||document.querySelector('.stage.q8full')){if(box){box.textContent=text;box.hidden=false}return SAY([text])}return PS(text)};
function shortLand2(){return innerHeight<=500&&innerWidth>innerHeight}
const D8LIST=['fire46','police47','pool48','park49','home50a','home50b','home50c','home50d','home50r'];
D8LIST.forEach(sc=>SC[sc].items.forEach(it=>{LN['d_'+sc+'_'+it.id]=it.why;it.r=Math.max(it.r,it.k==='bad'?58:52)}));  // 手機上點擊範圍至少約 44pt
/* ---------- 版面：手機橫放時題目區太矮，改用泡泡下面到舞台底的整塊空間 ---------- */
let curFit=null;
const refit=()=>{[0,160,520].forEach(t=>setTimeout(()=>{try{curFit&&curFit()}catch(e){}},t))};
const shortLand=()=>innerHeight<=500&&innerWidth>innerHeight;
function avail(play,full){
 try{if(play.dataset.s8s){play.style.cssText='';delete play.dataset.s8s}
  const st=play.closest('.stage');if(st)st.classList.remove('q8full');
  if(full&&st&&!shortLand()&&innerWidth<700&&innerHeight>innerWidth){const sr=st.getBoundingClientRect(),b=st.querySelector('.bubble'),br=b?b.getBoundingClientRect():null;
   const top=(br&&br.height?br.bottom:sr.top+120)+6,left=sr.left+10,right=sr.right-10,bottom=sr.bottom-10;play.dataset.s8s=1;st.classList.add('q8full');
   play.style.cssText=`position:absolute;left:${left-sr.left}px;top:${top-sr.top}px;width:${right-left}px;height:${Math.max(160,bottom-top)}px;flex:none;justify-content:center;gap:4px;margin:0;z-index:2`;
   return {w:right-left,h:Math.max(160,bottom-top),land:false,full:true}}
  if(shortLand()&&st){const sr=st.getBoundingClientRect(),b=st.querySelector('.bubble'),br=b?b.getBoundingClientRect():null,tm=document.getElementById('team'),trc=tm?tm.getBoundingClientRect():null;
   const top=(br&&br.height?br.bottom:sr.top+90)+6,left=sr.left+12;let right=sr.right-10;if(trc&&trc.width&&trc.left>sr.left+sr.width*.6)right=Math.min(right,trc.left-4);
   const bottom=sr.bottom-8;play.dataset.s8s=1;
   play.style.cssText=`position:absolute;left:${left-sr.left}px;top:${top-sr.top}px;width:${Math.max(200,right-left)}px;height:${Math.max(120,bottom-top)}px;flex:none;justify-content:center;gap:4px;margin:0`;
   return {w:Math.max(200,right-left),h:Math.max(120,bottom-top),land:true}}
  const r=play.getBoundingClientRect();return {w:r.width,h:r.height,land:false}}catch(e){return {w:320,h:240,land:false}}}
addEventListener('resize',()=>{try{if(curFit&&S.screen==='stage')setTimeout(()=>{try{curFit&&curFit()}catch(e){}},60)}catch(e){}});
{const _rq=renderQ;renderQ=function(){try{curFit=null;const p=document.querySelector('.stage .play');if(p&&p.dataset.s8s){p.style.cssText='';delete p.dataset.s8s}document.querySelectorAll('.stage.q8full').forEach(x=>x.classList.remove('q8full'));document.querySelectorAll('.d8hold').forEach(x=>x.remove())}catch(e){}return _rq.apply(this,arguments)}}
/* ---------- 找危險：可以放進任何容器（大冒險關第 50 章也用） ---------- */
function d8svg(sc,o={}){const D=SC[sc]||SC.home50a;const K=kit();const fixed=o.fixed||new Set();const hard=!!o.hard;
 let body=D.bg(K),top='',hits='';
 const act=D.items.filter(it=>it.k==='bad'&&(!it.hard||hard)&&(!o.only||o.only.includes(it.id)));
 D.items.forEach(it=>{
  if(it.k==='ok'){body+=`<g class="d8i d8okit" data-id="${it.id}">${it.art(K)}</g>`;hits+=`<circle class="d8hit" data-id="${it.id}" data-k="ok" cx="${it.x}" cy="${it.y}" r="${it.r}" fill="#000" fill-opacity="0"/>`;return}
  if(!act.includes(it))return;  // 困難才出的那一個：其他難度整個不畫
  const f=fixed.has(it.id);
  body+=`<g class="d8i d8bad${f?' fixed':''}" data-id="${it.id}"><g class="d8b">${it.bad(K)}</g><g class="d8g">${it.good(K)}</g></g>`;
  top+=`<g class="d8st${f?' on':''}" data-id="${it.id}">${okSticker(it.x+it.r*.55,it.y-it.r*.55)}</g><circle class="d8ring" data-id="${it.id}" cx="${it.x}" cy="${it.y}" r="${it.r-4}" fill="none" stroke="#FFE27A" stroke-width="10"/>`;
  hits+=`<circle class="d8hit" data-id="${it.id}" data-k="bad" cx="${it.x}" cy="${it.y}" r="${it.r}" fill="#000" fill-opacity="0"/>`});
 return {svg:`<svg class="d8svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(D.nm)}">${K.out()}<rect class="d8bgk" x="0" y="0" width="800" height="500" fill="#000" fill-opacity="0"/>${body}${top}<g class="d8hits">${hits}</g></svg>`,act}}
function mountDanger(host,sc,o={}){
 const D=SC[sc]||SC.home50a;sc=SC[sc]?sc:'home50a';const fixed=new Set();
 const built=d8svg(sc,{hard:o.hard,only:o.only});const act=built.act;const need=Math.min(o.need||act.length,act.length);
 host.innerHTML=built.svg;const svg=host.querySelector('svg');
 const bar=o.bar;let busy=false,miss=0,done=false,idleT=0;
 const drawBar=(msg)=>{if(!bar)return;bar.innerHTML=`<div class="d8slots">${Array.from({length:need},(_,i)=>`<i class="${i<fixed.size?'on':''}">${i<fixed.size?'✓':''}</i>`).join('')}</div>${msg?`<div class="d8why">${esc(msg)}</div>`:''}`};
 drawBar('');
 const ring=id=>{const r=svg.querySelector(`.d8ring[data-id="${id}"]`);if(r){r.classList.remove('on');void r.getBBox;r.classList.add('on')}};
 const left=()=>act.filter(it=>!fixed.has(it.id));
 const hint=m=>{if(done)return;if(m===1){PS2(L('d_tip1'))}else{const it=left()[0];if(it){PS2(L('d_tip2'));ring(it.id);show(it);if(o.onHint)try{o.onHint(it)}catch(e){}}}};
 const arm=()=>{clearTimeout(idleT);idleT=setTimeout(()=>{if(!done&&host.isConnected&&!busy){hint(2);arm()}},o.idle||22000)};arm();
 const fix=async id=>{if(done||busy||fixed.has(id))return;const it=act.find(x=>x.id===id);if(!it)return;
  fixed.add(id);busy=true;arm();
  const g=svg.querySelector(`.d8bad[data-id="${id}"]`);if(g)g.classList.add('fixed');const st=svg.querySelector(`.d8st[data-id="${id}"]`);if(st)st.classList.add('on');
  const r=svg.querySelector(`.d8ring[data-id="${id}"]`);if(r)r.classList.remove('on');
  okSfx();try{if(!RM())burstEl(svg.querySelector(`.d8hit[data-id="${id}"]`),8)}catch(e){}
  drawBar(it.why);if(o.onItem)try{o.onItem(it,fixed.size)}catch(e){}
  const last=fixed.size>=need;
  const p=SAY([it.why]);
  if(last){done=true;clearTimeout(idleT);await Promise.race([p,wait(window.__s8fast?50:5200)]);busy=false;if(host.isConnected&&o.onDone)o.onDone(svg);return}
  await Promise.race([p,wait(window.__s8fast?50:900)]);busy=false};
 const okTap=id=>{const it=D.items.find(x=>x.id===id);if(!it||busy)return;popSfx();drawBar(it.why);SAY([it.why]);
  try{const h=svg.querySelector(`.d8hit[data-id="${id}"]`);if(h&&!RM())burstEl(h,5)}catch(e){}};
 svg.addEventListener('click',e=>{if(done)return;const h=e.target.closest&&e.target.closest('.d8hit');
  if(h){if(h.dataset.k==='bad'){if(!fixed.has(h.dataset.id))fix(h.dataset.id);return}okTap(h.dataset.id);return}
  miss++;if(miss%3===0)hint(miss>=6?2:1)});
 const auto=async()=>{for(const it of left()){if(done)break;while(busy)await wait(40);fix(it.id);await wait(60)}};
 // 直式手機：大圖用螢幕高度的 55～60%，比畫面寬，左右滑著看（點擊圈跟著變大）；iPad、橫放照原本整張放進去
 const fit=(w,h,panH)=>{if(panH){const H=Math.floor(panH),W=Math.floor(H*1.6);svg.style.width=W+'px';svg.style.height=H+'px';host.classList.add('pan');host.style.width=Math.floor(w)+'px';host.style.height=H+'px';
   if(!host.dataset.sx){host.dataset.sx=1;host.scrollLeft=0}return W>w+4}
  host.classList.remove('pan');host.style.width='';host.style.height='';const W=Math.max(120,Math.min(w,h*1.6));svg.style.width=Math.floor(W)+'px';svg.style.height=Math.floor(W/1.6)+'px';return false};
 const show=it=>{try{if(!host.classList.contains('pan'))return;const W=svg.getBoundingClientRect().width,w=host.clientWidth;host.scrollTo({left:Math.max(0,it.x/800*W-w/2),behavior:RM()?'auto':'smooth'})}catch(e){}};
 return {svg,hint,auto,fit,need,act,fixed,host,stop:()=>{done=true;clearTimeout(idleT)}}}
// 直式手機用全舞台（藏起舞台下方的主角寵物）＋左右滑；回傳大圖高度（不用滑時回 0）
const portraitPhone=()=>!shortLand()&&innerWidth<700&&innerHeight>innerWidth;
const panH=(A,reserve)=>portraitPhone()?Math.max(220,Math.min(A.h-reserve,innerHeight*.58)):0;
BUILD.danger8=function(play,sp,arg){
 const sc=SC[arg]?arg:'home50a';S.ans=null;S.revKey=null;
 setPrompt(`<span class="qtag" style="--tagc:#FFB86A">找危險</span>${esc(L('d_in_'+sc))}`,LOG([L('d_in_'+sc)]),sp);
 play.innerHTML=`<div class="d8wrap"><div class="d8box"></div><div class="d8swipe" hidden>← 左右滑一滑，看整張圖 →</div><div class="d8bar"></div></div>`;
 const wrap=play.querySelector('.d8wrap'),bar=play.querySelector('.d8bar'),sw=play.querySelector('.d8swipe');
 const M=mountDanger(play.querySelector('.d8box'),sc,{hard:S.diff==='hard',bar,onDone:el=>{right(el,[praise(),L('d_done')])}});
 S.hint=M.hint;S.__auto=M.auto;
 curFit=()=>{const A=avail(play,portraitPhone());wrap.classList.toggle('land',!!A.land);const side=A.land||A.w>A.h*1.9;wrap.classList.toggle('side',side);
  if(side){M.fit(A.w-Math.min(A.land?190:250,A.w*.3)-8,A.h);sw.hidden=true}else{const ph=panH(A,64+28);const sc=M.fit(A.w,A.h-(innerWidth<700?64:70),ph);sw.hidden=!sc}};
 M.host.addEventListener('scroll',()=>{if(!sw.hidden)sw.classList.add('seen')},{passive:true});
 refit()};
/* ---------- 打電話演練 phone8:119／110（原創手機畫面，練習用，不會真的撥出去） ---------- */
Object.assign(LN,{
 p_note:'練習用，不會真的撥出去',p_note_say:'這是練習用的電話，不會真的撥出去喔！',
 p_in_119:'來練習打一一九！先按一、一、九，再按綠色的電話。',p_in_110:'來練習打一一零！先按一、一、零，再按綠色的電話。',
 p_wk_119:'要按一、一、九喔！我們再按一次。',p_wk_110:'要按一、一、零喔！我們再按一次。',p_glow:'我幫你，看發光的按鍵！',
 p_dial:'按好了！按綠色的電話，撥出去。',p_ring:'嘟……嘟……接通了！',
 p_119_q1:'這裡是一一九，請問在哪裡？',p_110_q1:'這裡是一一零，請問在哪裡？',p_q2:'發生什麼事？',p_q3:'請問你是誰？',
 p_119_end:'好，我們馬上到！',p_110_end:'好，警察馬上到！',
 p_119_a1:'在我家',p_119_a2:'失火了！',p_119_a3:'我是小朋友',p_110_a1:'在公園',p_110_a2:'有人一直跟著我',p_110_a3:'我是小朋友',
 p_w1:'對方問「在哪裡」，要先說在哪裡喔！',p_w2:'對方問「發生什麼事」，要說發生什麼事喔！',p_w3:'對方問「你是誰」，要說出自己是誰喔！',
 p_hang:'等對方說「好」，才可以掛電話喔！',p_hangnow:'對方說好了，現在可以掛電話了！',
 p_end_119:'說得好！一一九不可以亂打，真的有火災、有人受傷才打。',p_end_110:'說得好！一一零不可以亂打，真的需要警察幫忙才打。',
 p_tip:'要說三件事：在哪裡、什麼事、我是誰。',p_real:'真的打電話，要說你的名字；地址請爸媽教你。'});
const PIC8={119:['<svg viewBox="0 0 40 40"><path d="M6 20 L20 7 L34 20 V34 H6Z" fill="#FFB0C8"/><path d="M3 21 L20 5 L37 21" fill="none" stroke="#E86A8A" stroke-width="4" stroke-linecap="round"/><rect x="16" y="23" width="9" height="11" rx="2" fill="#C88A5A"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 36 Q8 34 10 22 Q12 14 18 8 Q18 16 24 18 Q24 10 28 6 Q34 16 30 28 Q28 36 20 36Z" fill="#FF9A3C"/><path d="M20 34 Q14 32 16 26 Q18 22 20 20 Q22 26 25 26 Q26 32 20 34Z" fill="#FFE27A"/></svg>','KID'],110:['<svg viewBox="0 0 40 40"><rect x="17" y="22" width="6" height="14" rx="2" fill="#B8865A"/><circle cx="20" cy="16" r="12" fill="#6FCF7A"/><circle cx="12" cy="20" r="7" fill="#5ABB6A"/><circle cx="28" cy="20" r="7" fill="#5ABB6A"/></svg>','<svg viewBox="0 0 40 40"><ellipse cx="13" cy="26" rx="5" ry="8" fill="#9A8AF0"/><ellipse cx="27" cy="14" rx="5" ry="8" fill="#9A8AF0"/><circle cx="9" cy="16" r="2" fill="#9A8AF0"/><circle cx="13" cy="15" r="2" fill="#9A8AF0"/><circle cx="23" cy="4.5" r="2" fill="#9A8AF0"/><circle cx="27" cy="4" r="2" fill="#9A8AF0"/></svg>','KID']};
const kidIc=()=>{const K=kit();return `<svg viewBox="-24 -100 48 48">${K.out()}${person(K,0,-30,{s:.9,pose:'wave',shirt:'#FFB0D0'})}</svg>`};
const ICALL=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 8 q-4 2 -4 8 q2 10 12 16 q6 2 8 -2 l2 -4 q0 -2 -2 -3 l-5 -2 q-2 0 -3 2 l-1 1 q-5 -3 -7 -7 l1 -1 q2 -1 2 -3 l-2 -5 q-1 -2 -3 -2Z" fill="#fff"/></svg>`;
const IHANG=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 22 q14 -10 28 0 l-2 5 q-1 1 -3 1 l-4 -2 q-1 -1 -1 -3 v-2 q-4 -1 -8 0 v2 q0 2 -1 3 l-4 2 q-2 0 -3 -1Z" fill="#fff"/></svg>`;
function opSVG(){const K=kit();return `<svg class="p8opsvg" viewBox="-34 -160 68 68" aria-hidden="true">${K.out()}${C(0,-126,33,'#FFFFFF')}${C(0,-126,33,'#BFE9FF','opacity=".5"')}${person(K,0,-40,{adult:true,s:.62,pose:'hold',girl:true,shirt:'#7FC8F8',ear:true,hair:'#6B4A3A'})}</svg>`}
BUILD.phone8=function(play,sp,arg){
 const num=arg==='110'?'110':'119';const dig=num.split('');S.ans=null;S.revKey=null;
 let phase='dial',typed='',kMiss=0,step=0,cMiss=0,fast=false,alive=true,readTk=0;
 setPrompt(`<span class="qtag" style="--tagc:#FF8A8A">打電話演練</span>${esc(L('p_in_'+num))}`,LOG([L('p_in_'+num),L('p_note_say')]),sp);
 const keys=['1','2','3','4','5','6','7','8','9','del','0','call'];
 play.innerHTML=`<div class="p8wrap"><div class="p8phone"><div class="p8scr"><div class="p8note">${L('p_note')}</div><div class="p8num" aria-live="polite"></div><div class="p8st">要按 <b>${dig.join(' ')}</b></div></div>
  <div class="p8pad">${keys.map(k=>k==='call'?`<button class="p8k p8call" data-k="call" aria-label="撥出">${ICALL}</button>`:k==='del'?`<button class="p8k p8del" data-k="del" aria-label="清除">⌫</button>`:`<button class="p8k" data-k="${k}">${k}</button>`).join('')}</div></div>
  <div class="p8talk" hidden><div class="p8op"><span class="p8opi">${opSVG()}</span><div class="p8ob"></div></div><div class="p8cards"></div><div class="p8me"></div><button class="p8hang" aria-label="掛斷">${IHANG}<span>掛斷</span></button></div></div>`;
 const live=()=>{if(!play.isConnected||S.screen!=='stage')alive=false;return alive};  // 離開關卡後不再念
 const $p=s=>play.querySelector(s),wrap=$p('.p8wrap'),nm=$p('.p8num'),stx=$p('.p8st'),talk=$p('.p8talk'),ob=$p('.p8ob'),cards=$p('.p8cards'),me=$p('.p8me'),hang=$p('.p8hang'),callB=$p('.p8call');
 const show=()=>{nm.textContent=typed;callB.classList.toggle('ready',typed===num)};
 const keyEl=k=>play.querySelector(`.p8k[data-k="${k}"]`);
 const nextKey=()=>typed===num?'call':dig[typed.length]||dig[0];
 const Q=[{q:L('p_'+num+'_q1'),a:1,w:'p_w1'},{q:L('p_q2'),a:2,w:'p_w2'},{q:L('p_q3'),a:3,w:'p_w3'}];
 const A=[1,2,3].map(i=>L('p_'+num+'_a'+i));
 let order=shuffle([1,2,3]);
 S.hint=m=>{if(!live())return;if(phase==='dial'){if(kMiss<=1)PS2(L('p_wk_'+num));else{PS2(L('p_glow'));glow(keyEl(nextKey()))}}
  else if(phase==='talk'){const q=Q[step];if(!q)return;if(cMiss<=1)PS2(L(q.w));else{PS2(L('p_tip'));glow(cards.querySelector(`[data-a="${q.a}"]`))}}
  else if(phase==='hang')glow(hang)};
 const press=k=>{if(phase!=='dial'||S.lock||!alive)return;const b=keyEl(k);popSfx();try{tone(520+(+k||0)*40,0,.12,'sine',.08)}catch(e){}
  if(k==='del'){typed='';show();return}
  if(k==='call'){if(typed===num){connect();return}kMiss++;typed='';show();wrong(b);return}
  if(typed.length>=num.length){kMiss++;typed='';show();wrong(b);return}
  if(k!==dig[typed.length]){kMiss++;typed='';show();wrong(b);return}
  typed+=k;show();if(typed===num){stx.textContent='';SAY([L('p_dial')]);try{callB.classList.add('ready')}catch(e){}}};
 play.querySelectorAll('.p8k').forEach(b=>b.onclick=()=>press(b.dataset.k));
 const ask=async()=>{if(!live())return;const q=Q[step];cMiss=0;ob.textContent=q.q;ob.classList.remove('in');void ob.offsetWidth;ob.classList.add('in');
  order=shuffle([1,2,3]);cards.innerHTML=order.map(i=>{const ic=PIC8[num][i-1];return `<button class="p8c" data-a="${i}"><span class="p8ci">${ic==='KID'?kidIc():ic}</span><span>${esc(A[i-1])}</span></button>`}).join('');
  cards.querySelectorAll('.p8c').forEach(c=>c.onclick=()=>pick(c));const tk=++readTk;await SAY([q.q]);await readOpts([...cards.querySelectorAll('.p8c')],c=>A[+c.dataset.a-1],()=>tk===readTk&&phase==='talk')};
 const pick=async c=>{if(phase!=='talk'||S.lock||!alive||c.disabled)return;const q=Q[step];readTk++;try{hush()}catch(e){}cards.querySelectorAll('.p8c').forEach(x=>x.classList.remove('reading'));
  if(+c.dataset.a!==q.a){cMiss++;wrong(c);return}
  okSfx();c.classList.add('ok22');cards.querySelectorAll('.p8c').forEach(x=>x.disabled=true);
  me.innerHTML+=`<span class="p8said">${esc(A[q.a-1])}</span>`;await Promise.race([SAY([A[q.a-1]]),wait(fast?40:1600)]);if(!live())return;
  step++;if(step<Q.length){ask();return}
  phase='hang';cards.innerHTML='';const e=L('p_'+num+'_end');ob.textContent=e;ob.classList.remove('in');void ob.offsetWidth;ob.classList.add('in');
  await Promise.race([SAY([e]),wait(fast?40:2600)]);if(!live())return;hang.classList.add('ready');stx.textContent='';if(live())SAY([L('p_hangnow')])};
 hang.onclick=async()=>{if(S.lock||!alive)return;if(phase!=='hang'){bump(hang);PS2(L('p_hang'));return}
  phase='end';popSfx();try{tone(330,0,.18,'sine',.08)}catch(e){}hang.classList.remove('ready');talk.classList.add('ended');ob.textContent='';
  right(hang,[praise(),L('p_real'),L('p_end_'+num)],1600)};
 const connect=async()=>{phase='ring';callB.classList.remove('ready');stx.textContent='';nm.textContent=num;wrap.classList.add('calling');
  play.querySelector('.p8pad').hidden=true;talk.hidden=false;ob.textContent=L('p_ring');
  try{if(S.sound){tone(440,0,.5,'sine',.06);tone(440,.9,.5,'sine',.06)}}catch(e){}
  await wait(fast?60:1700);if(!live())return;phase='talk';curFit&&curFit();ask()};
 S.__auto=async()=>{fast=true;for(let i=0;i<20&&phase==='dial'&&!S.lock;i++){press(nextKey());await wait(30)}
  for(let i=0;i<200&&phase!=='hang'&&alive;i++){if(phase==='talk'){const c=cards.querySelector(`.p8c[data-a="${(Q[step]||{}).a}"]:not([disabled])`);if(c)pick(c)}await wait(60)}
  for(let i=0;i<100&&!hang.classList.contains('ready')&&alive;i++)await wait(60);hang.click()};
 show();
 curFit=()=>{if(!play.isConnected){alive=false;return}const A0=avail(play);wrap.classList.toggle('land',!!A0.land)};refit();
};
/* ---------- 可以／不可以 okno8:<章>（情境卡，舉手或搖頭，不計時） ---------- */
// [情境, 可以1／不可以0, 為什麼, 小圖]
const OKNO8={
 46:[['逃生要開門前，先用手背摸摸門把。',1,'對！門把燙燙的，外面可能有火，就不要開。','door|🚪'],
  ['衣服燒起來了，停下來、躺下、滾一滾。',1,'對！停、躺、滾，雙手遮住臉，把火壓熄。','fire|🧥'],
  ['插座冒煙了，自己拿水去潑。',0,'電器冒煙不碰、不潑水，馬上告訴大人，一起往外逃。','smoke|🔌'],
  ['逃出來以後，跟消防員說「家裡還有小狗」。',1,'對！告訴消防員請他們幫忙，自己不跑回去。','firehelmet|🐶'],
  ['平常就跟家人一起走一走逃生路線。',1,'對！平常練習，真的有事就不會慌。','exitsign|🗺️'],
  ['手電筒放在床邊，停電的時候用。',1,'對！手電筒放在找得到的地方，晚上也看得到路。','flashlight|🔦'],
  ['把玩具堆在樓梯和門口。',0,'樓梯和門口是逃生的路，要空空的。','stairs|🧸'],
  ['失火了，先打電話給好朋友聊天。',0,'先逃出去！到了安全的地方，再請大人打一一九。','phone|☎️']],
 47:[['一位親切的奶奶，請你幫她搬東西到她的車上。',0,'大人需要幫忙會找別的大人，不跟不熟的人去車子那裡。','car|🚗'],
  ['不熟的叔叔說他是爸爸的同事，要帶你去買冰淇淋。',0,'說認識爸媽、要請你吃東西，都不跟他走，先問爸爸媽媽。','gift|🍦'],
  ['有人一直跟著你，你跑進旁邊的店裡，請店員幫忙。',1,'對！跑到人多、明亮的店裡，請大人幫忙。','shop|🏪'],
  ['路邊有人發試喝的飲料包，叫你喝喝看。',0,'不知道是什麼的飲料不喝，說「不要」，告訴大人。','drinkpack|🧃'],
  ['在路上撿到一支手機，交給派出所的警察。',1,'對！撿到東西交給警察，幫忙找到主人。','policehat|📱'],
  ['車子裡的人跟你問路，你走近車子告訴他。',0,'問路應該問大人，小朋友站遠遠的，不靠近車子。','car|🚙'],
  ['不認識的人問你住在哪裡，你告訴他。',0,'不告訴不認識的人你住哪裡，馬上告訴大人。','lockheart|🏠'],
  ['出門前，跟爸媽說要去哪裡、跟誰去。',1,'對！爸媽知道你在哪裡，才放心。','👨‍👩‍👧']],
 48:[['沒有大人陪，自己去游泳池玩水。',0,'玩水一定要有大人陪在旁邊。','ring|🏊'],
  ['下水前，先上廁所。',1,'對！先上好廁所，在水裡比較舒服，池子也乾淨。','🚻'],
  ['戴好泳帽，把長頭髮綁起來。',1,'對！頭髮綁好，比較乾淨，也不會被勾住。','goggles|👧'],
  ['在泳池裡吐口水。',0,'池水是大家一起用的，要保持乾淨。','💦'],
  ['躲在水裡憋氣很久，嚇好朋友。',0,'在水裡不惡作劇，大家才不會擔心。','🫧'],
  ['游完泳，用毛巾擦乾、換上乾衣服。',1,'對！擦乾、穿暖，才不會感冒。','towel|🧺'],
  ['在河邊、海邊，沒有大人就自己下水玩。',0,'河邊、海邊的水又深又會流，一定要大人陪，在可以玩水的地方玩。','whistle|🌊'],
  ['出太陽的時候，擦防曬、戴帽子。',1,'對！保護皮膚，才不會曬傷。','🧢']],
 49:[['騎車穿亮色的衣服或反光背心。',1,'對！亮亮的，別人很遠就看得到你。','vest|🦺'],
  ['鞋帶鬆鬆的，就上車騎。',0,'鞋帶綁好再騎，才不會捲進車輪。','👟'],
  ['長長的褲管捲起來，再騎腳踏車。',1,'對！衣服不會捲進車輪。','👖'],
  ['一邊騎車，一邊吃冰淇淋。',0,'騎車兩手握好，眼睛看前面。','🍦'],
  ['下坡的時候，慢慢騎、輕輕按煞車。',1,'對！下坡慢慢騎，才停得住。','brake|⛰️'],
  ['腳踏車停在走道中間。',0,'腳踏車停在停車架，不擋住別人的路。','bike|🚲'],
  ['溜滑板車的時候，也戴好安全帽。',1,'對！騎腳踏車、溜滑板車，都要戴安全帽。','scooter|🛴']],
 50:[['浴缸放了水，大人不在，自己進去玩。',0,'浴缸的水很危險，大人在旁邊才可以洗澡。','wetfloor|🛁'],
  ['把小珠子放進嘴巴、鼻子裡。',0,'小東西會卡住，不放進嘴巴和鼻子。','📿'],
  ['吹風機用完，請大人拔插頭收好。',1,'對！電器用完收好。','💨'],
  ['在樓梯上跑跑跳跳。',0,'上下樓梯扶著扶手，一步一步走。','stairs|🪜'],
  ['生病要吃的藥，等大人拿給你。',1,'對！吃藥要大人拿給你，不自己拿。','medicine|💊'],
  ['把衣服放在電暖器上面烤。',0,'電暖器旁邊不放衣服和紙，會燒起來。','fire|🔥'],
  ['玩具玩完收好，地上空空的。',1,'對！地上空空的，大家都不會絆倒。','🧸'],
  ['把電線拉來拉去，當跳繩玩。',0,'電線不是玩具，不拉、不咬。','cord|🔌']]};
Object.assign(LN,{o_in:'可以，還是不可以？可以就舉手，不可以就搖頭！',o_yes:'可以',o_no:'不可以',o_done:'全部答對了！你好會判斷喔！',o_glow:'我幫你，看發光的那一個！'});
Object.keys(OKNO8).forEach(c=>OKNO8[c].forEach((r,i)=>{LN[`o_${c}_${i}`]=r[0];LN[`o_${c}_${i}w`]=r[2]}));
const icoHTML=sp=>{const [k0,e]=String(sp).includes('|')?String(sp).split('|'):['',sp];try{if(k0&&typeof ICONART!=='undefined'&&ICONART['i:s46'+k0])return ICONART['i:s46'+k0];const q=window.S46&&S46.QI&&S46.QI[e];if(q&&typeof ICONART!=='undefined'&&ICONART['i:s46'+q])return ICONART['i:s46'+q];if(typeof ICONART!=='undefined'&&ICONART[e])return ICONART[e]}catch(_){}return `<span class="o8emo">${e}</span>`};
const HANDUP=`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 26 V12 a3 3 0 0 1 6 0 V22 V8 a3 3 0 0 1 6 0 V22 V10 a3 3 0 0 1 6 0 V24 V16 a3 3 0 0 1 6 0 V30 q0 12 -12 12 q-8 0 -12 -6 l-8 -10 a3 3 0 0 1 5 -4Z" fill="${SK}"/><path d="M18 40 q6 4 14 1" stroke="#F2B8A0" stroke-width="2" fill="none"/></svg>`;
const SHAKE=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="15" fill="${SK}"/><path d="M9 22 Q10 8 24 8 Q38 8 39 22 Q32 14 24 15 Q16 14 9 22Z" fill="#6B4A3A"/><circle cx="18" cy="25" r="2" fill="${EY}"/><circle cx="30" cy="25" r="2" fill="${EY}"/><path d="M20 32 h8" stroke="#C8506A" stroke-width="2" stroke-linecap="round"/><path d="M4 18 q-3 6 0 12 M44 18 q3 6 0 12" stroke="#FF8AB8" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;
BUILD.okno8=function(play,sp,arg){
 const ch=OKNO8[arg]?arg:'46';S.ans=null;S.revKey=null;const all=OKNO8[ch].map((r,i)=>({t:r[0],a:r[1],w:r[2],ic:r[3],i}));
 const n=byD(3,3,4);const SEEN=window.__o8seen||(window.__o8seen={});const seen=SEEN[ch]||(SEEN[ch]=[]);if(all.length-seen.length<n)seen.length=0;  // 同一章兩題可以／不可以，先出還沒出過的
 let list;for(let g=0;g<30;g++){const fresh=shuffle(all.filter(x=>!seen.includes(x.i)));list=fresh.slice(0,n);const y=list.filter(x=>x.a).length;if(y>=1&&y<n)break}
 list.forEach(x=>seen.push(x.i));
 let k=0,miss=0,fast=false,busy=false;
 setPrompt(`<span class="qtag" style="--tagc:#9FE0A0">可以不可以</span>${esc(L('o_in'))}`,LOG([L('o_in')]),sp);
 play.innerHTML=`<div class="o8wrap"><div class="q8dots">${list.map(()=>'<i></i>').join('')}</div><div class="o8card"><div class="o8ic"></div><div class="o8t"></div><div class="o8why" hidden></div></div>
  <div class="o8btns"><button class="o8b yes" data-v="1">${HANDUP}<span>${L('o_yes')}</span></button><button class="o8b no" data-v="0">${SHAKE}<span>${L('o_no')}</span></button></div></div>`;
 const card=play.querySelector('.o8card'),ic=play.querySelector('.o8ic'),tt=play.querySelector('.o8t'),why=play.querySelector('.o8why'),btn=v=>play.querySelector(`.o8b[data-v="${v}"]`);
 const dots=[...play.querySelectorAll('.q8dots i')];
 const show=async()=>{const it=list[k];miss=0;ic.innerHTML=icoHTML(it.ic);tt.textContent=it.t;why.hidden=true;dots.forEach((d,j)=>{d.classList.toggle('on',j<k);d.classList.toggle('now',j===k)});
  card.classList.remove('in');void card.offsetWidth;card.classList.add('in');play.querySelectorAll('.o8b').forEach(b=>b.classList.remove('ok22','hintglow'));
  if(k>0||!sp)SAY([it.t]);else setTimeout(()=>{try{if(list[k]===it&&card.isConnected)SAY([it.t])}catch(e){}},50)};
 S.hint=m=>{const it=list[k];if(!it)return;why.textContent=it.w;why.hidden=false;if(miss<=1)PS2(it.w);else{PS2(L('o_glow'));glow(btn(it.a))}};
 const ans=async b=>{if(S.lock||busy)return;const it=list[k];if(!it)return;
  if(+b.dataset.v!==it.a){miss++;wrong(b);return}
  busy=true;okSfx();b.classList.add('ok22');why.textContent=it.w;why.hidden=false;dots[k].classList.add('on');
  if(k===list.length-1){busy=false;right(b,[praise(),it.w],600);return}
  await Promise.race([SAY([it.w]),wait(fast?40:2600)]);await wait(fast?20:300);k++;busy=false;if(card.isConnected)show()};
 play.querySelectorAll('.o8b').forEach(b=>b.onclick=()=>ans(b));
 S.__auto=async()=>{fast=true;for(let g=0;g<20&&!S.lock&&card.isConnected;g++){while(busy)await wait(30);if(S.lock)break;ans(btn(list[k].a));await wait(40)}};
 show();curFit=()=>{const A0=avail(play);play.querySelector('.o8wrap').classList.toggle('land',!!A0.land)};refit()};
/* ---------- 樣式 ---------- */
const st8=document.createElement('style');st8.id='m8sf-css';st8.textContent=`
.d8wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:100%;height:100%;min-height:0}
.d8wrap.land,.d8wrap.side{flex-direction:row;gap:12px}
.d8box{display:flex;align-items:center;justify-content:center;min-height:0}
.d8box.pan{display:block;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;border-radius:18px;box-shadow:0 4px 18px rgba(20,10,60,.35);touch-action:pan-x}.d8box.pan::-webkit-scrollbar{display:none}.d8box.pan .d8svg{max-width:none;border-radius:0;box-shadow:none}
.d8swipe{font-size:15px;font-weight:700;color:#FFE27A;line-height:1.2;text-align:center;transition:opacity .4s}.d8swipe[hidden]{display:none}.d8swipe.seen{opacity:.55}
.d8svg{display:block;border-radius:18px;box-shadow:0 4px 18px rgba(20,10,60,.35);background:#fff;touch-action:manipulation;-webkit-tap-highlight-color:transparent;max-width:100%}
.d8svg .d8hit{cursor:pointer;pointer-events:all}
.d8svg .d8bad .d8g{display:none}.d8svg .d8bad.fixed .d8b{display:none}.d8svg .d8bad.fixed .d8g{display:inline;animation:d8in .45s ease}
.d8svg .d8st{opacity:0;pointer-events:none}.d8svg .d8st.on{opacity:1;animation:d8in .4s ease}
.d8svg .d8ring{opacity:0;pointer-events:none}.d8svg .d8ring.on{animation:d8ring 1.1s ease-in-out 4}
@keyframes d8in{from{opacity:0}to{opacity:1}}
@keyframes d8ring{0%,100%{opacity:0}50%{opacity:1}}
.d8svg .d8smoke{animation:d8drift 5s ease-in-out infinite alternate}
@keyframes d8drift{from{transform:translateX(0)}to{transform:translateX(10px)}}
.d8svg .d8flame{animation:d8flick .8s ease-in-out infinite alternate}
@keyframes d8flick{from{opacity:.85}to{opacity:1}}
.d8bar{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;min-height:56px;max-width:100%}
.d8wrap.land .d8bar,.d8wrap.side .d8bar{flex-direction:column;width:min(240px,28%);min-height:0}.d8wrap.side .d8slots{flex-wrap:wrap;justify-content:center}
.d8slots{display:flex;gap:6px}
.d8slots i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.18);border:2px dashed rgba(255,255,255,.55);color:#fff;font-style:normal;font-weight:800;font-size:20px;transition:background .3s}
.d8slots i.on{background:#3FCB84;border:2px solid #6FE3A8;box-shadow:0 0 10px rgba(111,227,168,.7)}
.d8why{background:#FFFDF5;color:#4A2A7A;border-radius:14px;padding:6px 12px;font-size:17px;line-height:1.35;max-width:min(560px,100%);box-shadow:0 2px 8px rgba(20,10,60,.25);animation:d8in .3s ease}
.d8wrap.land .d8why{font-size:14px;padding:5px 8px}
@media (max-width:600px){.d8why{font-size:15px}.d8slots i{width:30px;height:30px;font-size:18px}.d8bar{min-height:50px;gap:6px}}
/* 大冒險關：直式手機把題目區放大到舞台底，舞台下方的主角和寵物先藏起來（畫面裡已經有主角和寵物）；寵物說話泡泡會蓋住題目，這時提示只念出來＋發光 */
.stage.q8full #team>*{visibility:hidden}.stage.q8full #petbub{display:none!important}.stage.q8full .play{justify-content:flex-start!important;padding-top:4px}.stage.q8full .q8wrap{justify-content:flex-start}
/* 打電話 */
.p8wrap{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:clamp(10px,2.4vw,26px);width:100%;max-height:100%}
.p8phone{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 14px 14px;border-radius:30px;background:linear-gradient(180deg,#5A4A8A,#3A2E66);box-shadow:0 6px 20px rgba(10,6,40,.45),inset 0 2px 0 rgba(255,255,255,.25)}
.p8scr{width:100%;min-width:200px;border-radius:16px;background:linear-gradient(180deg,#E8F8FF,#C8E8FA);padding:6px 10px;text-align:center;color:#2A3A6A}
.p8note{font-size:16px;font-weight:800;color:#D0406A;line-height:1.25}
.p8num{font:800 34px/1.15 var(--latin,'Baloo 2',sans-serif);letter-spacing:6px;min-height:40px;color:#2A2A5A}
.p8st{font-size:16px;color:#4A5A8A;min-height:20px}.p8st b{font-family:var(--latin,'Baloo 2',sans-serif);font-size:20px;letter-spacing:3px;color:#D0406A}
.p8pad{display:grid;grid-template-columns:repeat(3,auto);gap:8px}
.p8k{--kz:clamp(48px,min(8.4vh,15vw),66px);width:var(--kz);height:var(--kz);border-radius:50%;border:0;background:linear-gradient(180deg,#FFFFFF,#E4E0F4);color:#3A2E66;font:800 calc(var(--kz)*.46)/1 var(--latin,'Baloo 2',sans-serif);box-shadow:0 3px 0 #B8B0D8;cursor:pointer;-webkit-tap-highlight-color:transparent;display:grid;place-items:center;padding:0}
.p8k:active{transform:translateY(2px);box-shadow:0 1px 0 #B8B0D8}
.p8k.p8del{font-size:calc(var(--kz)*.36);color:#8A7AB8}
.p8k.p8call{background:linear-gradient(180deg,#7FE8A8,#3FC878);box-shadow:0 3px 0 #2A9A58}.p8k.p8call svg{width:56%;height:56%}
.p8k.p8call.ready{box-shadow:0 0 0 4px #FFE27A,0 0 18px #FFE27A}
.p8wrap.calling .p8pad{display:none}
.p8talk{display:flex;flex-direction:column;align-items:center;gap:8px;max-width:min(520px,100%)}
.p8talk[hidden]{display:none}
.p8op{display:flex;align-items:center;gap:8px}
.p8opi{width:64px;height:64px;flex:none;display:block}.p8opi svg{width:100%;height:100%;display:block}
.p8ob{background:#FFFDF5;color:#3A2E66;border-radius:16px;padding:8px 14px;font-size:19px;font-weight:700;line-height:1.3;box-shadow:0 2px 8px rgba(20,10,60,.25);min-height:24px}
.p8ob.in{animation:d8in .35s ease}
.p8cards{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.p8c{min-height:56px;min-width:110px;max-width:200px;padding:8px 12px;border-radius:16px;border:3px solid #FFE27A;background:#FFFFFF;color:#4A2A7A;font-size:18px;font-weight:800;line-height:1.25;cursor:pointer;box-shadow:0 3px 0 rgba(20,10,60,.25)}
.p8c{display:flex;flex-direction:column;align-items:center;gap:2px}.p8ci{width:36px;height:36px;display:block}.p8ci svg{width:100%;height:100%;display:block}.p8c.reading,.q8opt.reading{box-shadow:0 0 0 4px #FFE27A,0 0 16px #FFE27A}
.p8c.ok22{border-color:#6FE3A8;box-shadow:0 0 0 3px #6FE3A8,0 0 14px #6FE3A8}
.p8c[disabled]{opacity:.75}
.p8me{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.p8said{background:#6FE3A8;color:#144A30;border-radius:12px;padding:3px 10px;font-size:16px;font-weight:700}
.p8hang{display:flex;align-items:center;gap:6px;min-height:52px;padding:6px 18px;border-radius:30px;border:0;background:linear-gradient(180deg,#FF8A8A,#E04A5A);color:#fff;font-size:18px;font-weight:800;box-shadow:0 3px 0 #A82A3A;cursor:pointer}
.p8hang svg{width:34px;height:34px}.p8hang.ready{box-shadow:0 0 0 4px #FFE27A,0 0 18px #FFE27A}
.p8talk.ended .p8cards{display:none}
@media (max-width:700px) and (orientation:portrait){.p8wrap{flex-direction:column;gap:8px}.p8phone{padding:8px 10px 10px;gap:6px}.p8pad{gap:6px}.p8k{--kz:clamp(44px,min(7vh,15vw),60px)}.p8num{font-size:28px;min-height:32px}.p8scr{min-width:180px;padding:4px 8px}
 .p8c{min-width:88px;font-size:16px;padding:6px 8px}.p8ob{font-size:17px}.p8opi{width:52px;height:52px}}
@media (max-height:700px) and (orientation:portrait){.p8k{--kz:44px}.p8pad{gap:4px}.p8st{display:none}.p8num{font-size:24px;min-height:28px}.p8note{font-size:14px}}
.p8wrap.land{gap:10px}.p8wrap.land .p8phone{flex-direction:row;padding:8px;gap:8px}.p8wrap.land .p8scr{min-width:150px;max-width:170px;align-self:stretch;display:flex;flex-direction:column;justify-content:center}
.p8wrap.land .p8k{--kz:44px}.p8wrap.land .p8pad{gap:4px}.p8wrap.land .p8note{font-size:14px}
.p8wrap.land.calling .p8phone{flex-direction:column}.p8wrap.land .p8talk{gap:5px}.p8wrap.land .p8ob{font-size:16px;padding:5px 10px}.p8wrap.land .p8c{min-height:46px;font-size:15px;padding:4px 8px;min-width:90px}.p8wrap.land .p8opi{width:44px;height:44px}.p8wrap.land .p8hang{min-height:46px;font-size:16px}
@media (min-width:900px) and (min-height:600px){.p8ob{font-size:24px;padding:10px 18px}.p8c{font-size:22px;min-height:66px;min-width:150px;max-width:260px}.p8opi{width:84px;height:84px}.p8said{font-size:19px}.p8hang{font-size:22px;min-height:60px}.p8talk{gap:14px}.p8wrap.calling .p8scr{min-width:240px}}
/* 可以／不可以 */
.o8wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2vh,16px);width:100%}
.q8dots{display:flex;gap:6px;align-items:center}
.q8dots i{font-style:normal;line-height:1}.q8dots i::before{content:'★';font-size:24px;color:rgba(255,255,255,.3);transition:color .3s,text-shadow .3s}
.q8dots i.on::before{color:#FFE27A;text-shadow:0 0 10px #FFE27A}.q8dots i.now:not(.on)::before{color:rgba(255,226,122,.6)}
.o8card{display:flex;align-items:center;gap:14px;background:#FFFDF5;border-radius:22px;padding:14px 20px;max-width:min(640px,96%);box-shadow:0 4px 14px rgba(20,10,60,.3);flex-wrap:wrap;justify-content:center}
.o8card.in{animation:d8in .35s ease}
.o8ic{width:clamp(56px,10vh,88px);height:clamp(56px,10vh,88px);display:grid;place-items:center;flex:none}.o8ic svg{width:100%;height:100%}.o8emo{font-size:clamp(44px,8vh,70px);line-height:1}
.o8t{font-size:clamp(19px,2.8vh,26px);font-weight:800;color:#3A2E66;line-height:1.35;flex:1;min-width:180px}
.o8why{flex-basis:100%;font-size:17px;color:#7A4A9A;background:#F4ECFF;border-radius:12px;padding:6px 10px;line-height:1.35}
.o8why[hidden]{display:none}
.o8btns{display:flex;gap:clamp(14px,4vw,40px)}
.o8b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:clamp(110px,22vw,170px);min-height:clamp(84px,14vh,130px);border-radius:24px;border:4px solid #fff;font-size:clamp(18px,2.6vh,24px);font-weight:800;cursor:pointer;box-shadow:0 4px 0 rgba(20,10,60,.3)}
.o8b svg{width:clamp(40px,7vh,64px);height:clamp(40px,7vh,64px)}
.o8b.yes{background:linear-gradient(180deg,#B8F4D0,#6FDCA0);color:#145A34}.o8b.no{background:linear-gradient(180deg,#FFD0E0,#FF9AB8);color:#7A1A3A}
.o8b.ok22{box-shadow:0 0 0 4px #6FE3A8,0 0 18px #6FE3A8}
@media (max-width:600px){.o8card{padding:10px 12px;gap:10px}.o8t{font-size:17px;min-width:150px}.o8why{font-size:15px}}
.o8wrap.land{flex-direction:row;flex-wrap:wrap;gap:8px}.o8wrap.land .q8dots{flex-basis:100%;justify-content:center}.o8wrap.land .o8card{max-width:58%;padding:8px 12px}.o8wrap.land .o8t{font-size:16px;min-width:120px}.o8wrap.land .o8ic{width:48px;height:48px}.o8wrap.land .o8emo{font-size:40px}
.o8wrap.land .o8btns{flex-direction:column;gap:8px}.o8wrap.land .o8b{min-height:52px;width:120px;flex-direction:row;font-size:17px}.o8wrap.land .o8b svg{width:34px;height:34px}.o8wrap.land .o8why{font-size:14px}
@media (prefers-reduced-motion:reduce){.d8svg .d8smoke,.d8svg .d8flame{animation:none}.d8svg .d8ring.on{animation:none;opacity:1}}
body.lite .d8svg .d8smoke,body.lite .d8svg .d8flame{animation:none}
`;document.head.appendChild(st8);
/* ---------- 給別的 mod 用 ---------- */
try{if(typeof TNAME!=='undefined'&&TNAME)Object.assign(TNAME,{danger8:'找危險',phone8:'打電話演練',okno8:'可以不可以',quest8:'大冒險關'})}catch(e){}
window.__danger8={list:D8LIST,SC,panH,portraitPhone,svg:(sc,o)=>d8svg(sc,o||{}).svg,mount:mountDanger};
window.__s8s={inWT,OV,LS,cl5,sun5,grass5,flw5,win5,door5,TB,plank,LN,L,SC,kit,person,an,anKey,smoke,flame,okSticker,sparkle,bottle,cup,box,teddy,tree,bike,kidBike,car,exitSign,chair,plant,phoneS,R,C,E,P,Ln,PL,G,HI,TX,lt,dk,avail,panH,portraitPhone,setFit:f=>{curFit=f},refit,SAY,PS,PS2,readOpts,okSfx,popSfx,esc,RM,byD,OKNO8,uid,mountDanger,ICALL,IHANG,opSVG};
}catch(e){console.log('m8sf',e)}
}).toString()+')()')})();
