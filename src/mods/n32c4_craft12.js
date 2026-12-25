/* ================= 3.2 手作小工坊 2 件新作品（n32c4_craft12.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 第十二季商店的大寶石東西（各 3 顆，BIG31.SHOP，n32c3_shop12.js 登記）：紙盤笑笑牙齒 mk32_teeth（完成第 69 章上架）、紙捲小望遠鏡 mk32_scope（完成第 66 章上架）。
 * 玩法照手作小工坊（m9zj）和 3.1 的 n31c4：選色紙 → 剪（手指沿虛線描）→ 塗顏色 → 貼貼紙 → 黏起來 → 完成 → 放進房間。
 *   CR[k]={n,gift,piece,cut,anim,org,vb,stand,sheet,over(u,c),parts}，掛到 __H23.art.CR、__H23ORD、__H23T（n_／d_／r_ 台詞）。
 *   gift 寫 'mk32_…'：G22.has 遇到 mk32_ 看 BIG31.has。還沒換到（而且上架了）的，在選單最後面多一張「大寶石 ×3」的卡，點了走 BIG31.buy。
 * 紙盤笑笑牙齒：圓紙盤是一張臉。選紙盤顏色 → 請大人幫忙剪嘴巴（沿著嘴巴的虛線）→ 塗顏色 → 貼貼紙 → 黏上面牙齒、下面牙齒、大眼睛、腮紅；完成後嘴巴會開開合合，點一下也會（省電模式點了才動）。每一步都是完整的臉。
 * 紙捲小望遠鏡：點一下成品（完成畫面、房間、我的作品），打開圓圓的「看出去」畫面，隨機看到小鳥、彩虹、小船、熱氣球、風箏、鯨魚、飛機、城堡、小島、月亮，再點一下換下一個（沒有太陽）。
 * 要剪的步驟畫成請大人幫忙：開始前先說「剪刀尖尖的，要剪的時候，請大人陪著你喔！」；剪的那一步旁邊有大人的手和剪刀，寫「請大人幫忙剪」。
 * 圖：程式畫的 SVG，沒有黑描邊、漸層 id 唯一；B32 的 ART32.item('cr32_teeth'／'cr32_scope') 當兌換圖示。台詞 MG32_（lines/MG32_games.tsv）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
const X=window.__s12data||{};const MG=X.MG32||{};
const n1=v=>Math.round(v*10)/10;
const B=()=>window.BIG31;
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
/* ---------- 形狀（200×200 畫紙座標） ---------- */
// 紙盤笑笑牙齒：圓圓的紙盤就是一張臉（家長：不能只有一張嘴）。大眼睛、腮紅、張開笑的嘴、白牙齒；從選顏色那一步就看得到淡淡的眼睛、腮紅和嘴巴
const PLATE='M24 102 A76 76 0 1 1 176 102 A76 76 0 1 1 24 102Z';
const MOUTH='M62 118 Q100 130 138 118 Q146 116 144 125 Q135 155 100 155 Q65 155 56 125 Q54 116 62 118Z';
const RIM=`<circle cx="100" cy="102" r="75" fill="none" stroke="#8A6A9A" stroke-width="2" opacity=".16"/><circle cx="100" cy="102" r="65" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity=".5"/>`+Array.from({length:28},(_,i)=>{const a=i/28*Math.PI*2,c=Math.cos(a),q=Math.sin(a);return `<path d="M${n1(100+68.5*c)} ${n1(102+68.5*q)} L${n1(100+73*c)} ${n1(102+73*q)}" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>`}).join('');
const GUIDE=`<g opacity=".34">${[74,126].map(x=>`<circle cx="${x}" cy="82" r="16.5" fill="#FFFFFF"/><circle cx="${x}" cy="83" r="13" fill="#6A5A8A"/><circle cx="${x+4.6}" cy="77.6" r="4.6" fill="#FFFFFF"/>`).join('')}${[46,154].map(x=>`<ellipse cx="${x}" cy="109" rx="11" ry="7.4" fill="#FF7A98"/>`).join('')}</g>`;
const SMILE=`<path d="${MOUTH}" fill="#FFFFFF" opacity=".34"/><path d="${MOUTH}" fill="none" stroke="#C04A7A" stroke-width="2" stroke-dasharray="5 5" opacity=".55"/>`;
const OPENM=`<path d="${MOUTH}" fill="#C4566F"/><g class="mk32jaw"><ellipse cx="100" cy="146.5" rx="17" ry="6" fill="#FF9AB0"/></g><path d="${MOUTH}" fill="none" stroke="#FF8FA6" stroke-width="4.4" stroke-linejoin="round"/>`;
const lipY=x=>{const t=(x-62)/76;return 118+24*t*(1-t)};
const SCOPE='M30 82 H128 L164 70 Q172 68 172 76 V124 Q172 132 164 130 L128 118 H30 Q24 118 24 112 V88 Q24 82 30 82Z';
const NEWCR={
 teeth32:{n:'紙盤笑笑牙齒',gift:'mk32_teeth',piece:PLATE,cut:[MOUTH.replace(/Z$/,'')],sheet:[24,26,152,152],anim:'twk',org:[100,178],vb:[20,22,160,160],stand:1,
  over:(u,c,full)=>RIM+(full?'':GUIDE)+OPENM,
  parts:{top:{at:[100,124],z:'front',box:[64,117,72,20],d:u=>`<defs>${lg(u+'tt','#FFFFFF','#EEF5FB')}</defs>`+[72,83.2,94.4,105.6,116.8,128].map((x,i)=>{const y=n1(lipY(x)+1),h=[8.5,10.5,11,11,10.5,8.5][i];return `<path d="M${n1(x-5.3)} ${y} H${n1(x+5.3)} V${n1(y+h-4.6)} Q${n1(x+5.3)} ${n1(y+h)} ${x} ${n1(y+h)} Q${n1(x-5.3)} ${n1(y+h)} ${n1(x-5.3)} ${n1(y+h-4.6)}Z" fill="url(#${u}tt)"/>`}).join('')},
   bottom:{at:[100,150],z:'front',box:[78,141,44,14],d:u=>`<defs>${lg(u+'tb','#FFFFFF','#EEF5FB')}</defs><g class="mk32jaw">${[[84.4,151.4],[94.8,152.8],[105.2,152.8],[115.6,151.4]].map(([x,y])=>`<path d="M${n1(x-4.9)} ${y} H${n1(x+4.9)} V${n1(y-3.6)} Q${n1(x+4.9)} ${n1(y-7.6)} ${x} ${n1(y-7.6)} Q${n1(x-4.9)} ${n1(y-7.6)} ${n1(x-4.9)} ${n1(y-3.6)}Z" fill="url(#${u}tb)"/>`).join('')}</g>`},
   eyes:{at:[100,82],z:'front',box:[56,64,88,36],d:u=>[74,126].map(x=>`<circle cx="${x}" cy="82" r="16.5" fill="#FFFFFF"/><circle cx="${x}" cy="83" r="13.6" fill="#4A3A6A"/><circle cx="${x+4.6}" cy="77.6" r="5" fill="#FFFFFF"/><circle cx="${x-4.8}" cy="88" r="2.6" fill="#FFFFFF" opacity=".85"/>`).join('')},
   cheeks:{at:[46,109],z:'front',box:[33,100,134,18],d:u=>[46,154].map(x=>`<ellipse cx="${x}" cy="109" rx="11" ry="7.4" fill="#FF8FA8" opacity=".9"/><ellipse cx="${x-3.2}" cy="106.8" rx="3.2" ry="1.7" fill="#FFFFFF" opacity=".5"/>`).join('')}}},
 scope32:{n:'紙捲小望遠鏡',gift:'mk32_scope',piece:SCOPE,cut:[SCOPE.replace(/Z$/,'')],sheet:[18,62,160,76],anim:'sway',org:[100,124],vb:[4,54,190,92],stand:1,
  over:(u,c)=>[60,96].map(x=>`<rect x="${x-4}" y="82" width="8" height="36" fill="${c[1]}" opacity=".7"/>`).join('')+`<path d="M128 82 V118" stroke="${c[1]}" stroke-width="4" opacity=".7"/><path d="M32 88 H124" stroke="#FFFFFF" stroke-width="3" opacity=".45" stroke-linecap="round"/><path d="M134 82 L162 74" stroke="#FFFFFF" stroke-width="3" opacity=".4" stroke-linecap="round"/>`,
  parts:{lens:{at:[170,100],z:'front',box:[154,66,32,68],d:u=>`<g class="mk32lens"/><defs>${lg(u+'ls','#E8F8FF','#7FC8F0',1,1)}</defs><ellipse cx="170" cy="100" rx="10" ry="29" fill="#FFD24D"/><ellipse cx="170" cy="100" rx="7" ry="25" fill="url(#${u}ls)"/><path d="M167 82 Q165 90 167 96" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round"/>`},
   eye:{at:[16,100],z:'back',box:[2,86,30,28],d:u=>`<rect x="6" y="90" width="22" height="20" rx="5" fill="#B8A4F4"/><rect x="8" y="92" width="18" height="5" rx="2.5" fill="#FFFFFF" opacity=".45"/>`},
   star:{at:[96,72],z:'front',box:[82,58,28,28],d:u=>`<path d="M96 60 L99.5 68 L108 68.5 L101.5 74 L103.5 82 L96 77.5 L88.5 82 L90.5 74 L84 68.5 L92.5 68Z" fill="#FFD24D"/><circle cx="93" cy="68" r="1.8" fill="#FFFFFF" opacity=".8"/>`}}}};
const NEWSAMPLE={teeth32:{k:'teeth32',c:3,s:[],t:[]},scope32:{k:'scope32',c:5,s:[],t:[[1,60,100]]}};
const SHOPK={mk32_teeth:'teeth32',mk32_scope:'scope32'};
const T={};Object.keys(NEWCR).forEach(k=>['n','d','r'].forEach(p=>{const t=MG[`MG32_${p}_${k}`];if(t)T[`${p}_${k}`]=t}));
function install(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR)return false;
 Object.keys(NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=NEWSAMPLE[k]});
 const O=window.__H23ORD;if(Array.isArray(O))Object.keys(NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
 const TT=window.__H23T;if(TT&&typeof TT==='object')Object.keys(T).forEach(k=>{if(!TT[k])TT[k]=T[k]});
 return Array.isArray(O)}catch(e){console.log('mk32 install',e);return false}}
install();setTimeout(install,0);
// 做好了才上架（n32c3_shop12.js）：作品裝進手作小工坊了，商店才會放
try{window.SHOP12OK=window.SHOP12OK||{};Object.keys(SHOPK).forEach(id=>{window.SHOP12OK[id]=()=>{try{return !!(window.__H23&&__H23.art&&__H23.art.CR&&__H23.art.CR[SHOPK[id]])}catch(e){return false}}})}catch(e){}
// 手作：gift 'mk32_…' 看 BIG31.has
const hookG22=()=>{try{const G=window.G22;if(!G||typeof G.has!=='function')return false;if(G.has.__s32)return true;const _h=G.has;G.has=function(id){try{if(/^mk32_/.test(String(id)))return !!(B()&&B().has(id))}catch(e){}return _h.apply(this,arguments)};G.has.__s32=1;return true}catch(e){return false}};
if(!hookG22())setTimeout(hookG22,0);
// 作品圖（兌換、選單）
function art(k,size){const sz=size?` width="${size}" height="${size}"`:'';let inner='';
 try{const H=window.__H23;const w=NEWSAMPLE[k],c=NEWCR[k];if(H&&H.workSVG&&w){const vb=c.vb,s=Math.min(56/vb[2],56/vb[3]),ww=n1(vb[2]*s),hh=n1(vb[3]*s);
   inner=H.workSVG(w,{vx:vb[0],vy:vb[1]}).replace(/^<svg viewBox="0 0 200 200"[^>]*>/,`<svg x="${n1(32-ww/2)}" y="${n1(58-hh)}" width="${ww}" height="${hh}" viewBox="${vb.join(' ')}" overflow="visible">`)}}catch(e){}
 if(!inner)inner=`<circle cx="32" cy="32" r="20" fill="#FFE27A"/>`;
 return `<svg viewBox="0 0 64 64"${sz} aria-hidden="true"><ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/>${inner}</svg>`}
const ICONK={mk32_teeth:'cr32_teeth',mk32_scope:'cr32_scope'};
const shopArt=id=>{try{const A=window.ART32;if(A&&A.item){const s=A.item(ICONK[id]||id);if(s&&s.length>40)return s}}catch(e){}const k=SHOPK[id];return k?art(k).replace('viewBox="0 0 64 64"','viewBox="0 0 64 64" width="100%" height="100%"'):''};
/* ---------- 選單：還沒換到（而且上架了）的放最後（大寶石 ×3） ---------- */
function menu(){const opts=document.getElementById('cr23opts');if(!opts||!B())return;try{window.SHOP12&&SHOP12.sync()}catch(e){}
 opts.querySelectorAll('.cr23opt').forEach(b=>{if(NEWCR[b.dataset.k]){const s=b.querySelector('.cr23new:not(.fresh)');if(s)s.remove()}});
 opts.querySelectorAll('.mk32lock').forEach(b=>b.remove());
 Object.keys(SHOPK).forEach(id=>{const k=SHOPK[id];if(B().has(id))return;const it=B().SHOP[id];if(!it)return;
  opts.insertAdjacentHTML('beforeend',`<button class="cr23opt mk32lock" type="button" data-big="${id}"><span class="cr23oi">${(()=>{try{return window.__H23.workSVG(NEWSAMPLE[k])}catch(e){return art(k)}})()}</span><b>${NEWCR[k].n}</b><small class="mk31big"><i>${B().art()}</i>×${it.cost}</small></button>`)});
 opts.querySelectorAll('.mk32lock').forEach(b=>b.onclick=e=>{e.stopPropagation();try{sfx('pop');hush()}catch(_){}B().buy(b.dataset.big,{onDone:()=>{if(S.screen==='craft23'){try{if(B().has(b.dataset.big))V2.cr23last=SHOPK[b.dataset.big];SCREENS.craft23()}catch(_){}}}})})}
if(typeof SCREENS.craft23==='function'&&!SCREENS.craft23.__mk32){const _c=SCREENS.craft23;SCREENS.craft23=function(){install();const r=_c.apply(this,arguments);try{menu();hookGo()}catch(e){console.log('mk32 menu',e)}return r};SCREENS.craft23.__mk32=1}
/* ---------- 開始前說剪刀安全；剪的那一步：大人的手和剪刀，「請大人幫忙剪」 ---------- */
let cutK=null,saidSafe=0;
const SAFE=()=>((window.__s11data||{}).MG31||{}).MG31_k_safe||'剪刀尖尖的，要剪的時候，請大人陪著你喔！';
const ADULT=`<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M8 60 Q4 44 18 40 L46 34 Q56 32 58 40 Q60 48 50 50 L34 54" fill="#F2C8A8"/><path d="M8 60 Q20 74 44 70 L60 64" fill="#E8B898"/><rect x="0" y="54" width="22" height="26" rx="6" fill="#7A8AD8"/>
 <g transform="translate(64 18) rotate(18)"><circle cx="8" cy="34" r="7" fill="none" stroke="#FF8FB8" stroke-width="4"/><circle cx="24" cy="36" r="7" fill="none" stroke="#FF8FB8" stroke-width="4"/><path d="M12 28 L40 4 M20 30 L44 10" stroke="#B8C8D8" stroke-width="4" stroke-linecap="round"/></g></svg>`;
function hookGo(){const root=document.querySelector('#screen .cr23');if(!root||root.__mk32)return;root.__mk32=1;
 root.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('#cr23go');if(!g)return;if(g.__pass32){g.__pass32=0;return}
  const sel=document.querySelector('#cr23opts .cr23opt.sel');const k=sel&&sel.dataset.k;cutK=k&&NEWCR[k]?k:null;if(!cutK)return;
  e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();try{sfx('pop');hush()}catch(_){}
  const fin=()=>{if(!g.isConnected)return;g.__pass32=1;g.click()};let done=false;const once=()=>{if(done)return;done=true;fin()};
  try{Promise.resolve(say([SAFE()])).then(()=>setTimeout(once,250)).catch(once)}catch(_){once()}setTimeout(once,saidSafe++?2600:4200)},true)}
const CUTT=()=>MG.MG32_cut||'要剪的地方，請大人幫忙剪喔！';
document.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('#cr23spk');if(!b||!document.querySelector('#screen .cr23 .mk32adult'))return;const tp=document.getElementById('cr23tip');if(tp&&tp.textContent!==CUTT())return;e.stopImmediatePropagation();e.preventDefault();sfx('pop');hush();say([CUTT()])}catch(_){}},true);
// 剪的畫面出現時（#cr23svg.cr23cut），而且是這兩件作品，就放「請大人幫忙剪」
new MutationObserver(()=>{try{if(!cutK||S.screen!=='craft23')return;const c=document.querySelector('#screen .cr23 #cr23svg.cr23cut');const host=document.getElementById('cr23tools');if(!host)return;
 const has=host.querySelector('.mk32adult');if(c&&!has){const d=document.createElement('div');d.className='mk32adult';d.innerHTML=`${(window.BP34&&BP34.face&&BP34.face('scissors'))||ADULT}<b>${MG.MG32_cut_btn||'請大人幫忙剪'}</b>`;host.insertBefore(d,host.firstChild);const t=CUTT();const tp=document.getElementById('cr23tip');if(tp)tp.textContent=t;try{hush()}catch(e){}try{say([t])}catch(e){}}
 else if(!c&&has)has.remove()}catch(e){}}).observe(document.documentElement,{childList:true,subtree:true});
/* ---------- 紙盤笑笑牙齒：選顏色、剪的兩步也看得到臉（這兩步 m9zj 只畫紙的形狀，這裡補上紙盤邊、淡淡的眼睛腮紅和嘴巴；剪好了嘴巴就打開） ---------- */
function face(){if(cutK!=='teeth32'||S.screen!=='craft23')return;const svg=document.querySelector('#screen .cr23 #cr23svg');if(!svg)return;
 const add=(h,cls,before)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class',cls);g.setAttribute('pointer-events','none');g.innerHTML=h;before?svg.insertBefore(g,before):svg.appendChild(g)};
 const cls=svg.getAttribute('class')||'';
 if(!cls){if(svg.querySelector('.mk32face'))return;const rs=[...svg.querySelectorAll(':scope > rect')];if(rs.length<3)return;const pp=rs[1].getAttribute('fill'),hl=rs[2].getAttribute('fill');rs.forEach(r=>r.style.display='none');
  add(`<path d="${PLATE}" fill="#3A2A5A" opacity=".14" transform="translate(3 5)"/><path d="${PLATE}" fill="${pp}"/><path d="${PLATE}" fill="${hl}"/>${RIM}${GUIDE}${SMILE}`,'mk32face');return}
 if(cls.includes('cr23cut')){const sh=svg.querySelector('#cr23sheet > rect');if(sh)sh.style.display='none';const sc=svg.querySelector('#cr23scrap'),dash=svg.querySelector('.cr23dash');
  if(dash&&!svg.querySelector('.mk32face'))add(RIM+GUIDE+`<path d="${MOUTH}" fill="#FFFFFF" opacity=".34"/>`,'mk32face',dash);
  if(!dash&&!svg.querySelector('.mk32open'))add(`${OPENM}<path d="${MOUTH}" fill="${sc?sc.getAttribute('fill'):'#FFD24D'}" class="cr23fall"/>`,'mk32open')}}
new MutationObserver(()=>{try{face()}catch(e){console.log('mk32 face',e)}}).observe(document.documentElement,{childList:true,subtree:true});
// 點一下成品（完成畫面、做好的卡片），嘴巴開開合合（房間和「我的作品」點一下本來就會動）
document.addEventListener('click',e=>{try{const v=e.target.closest&&e.target.closest('.cr23ep svg.cr23w,#cr23canv svg.cr23w');if(!v||!v.querySelector('.mk32jaw'))return;v.classList.remove('mk32bite');void v.getBoundingClientRect();v.classList.add('mk32bite');try{sfx('pop')}catch(_){}clearTimeout(v._t32);v._t32=setTimeout(()=>v.classList.remove('mk32bite'),2600)}catch(_){}});
/* ---------- 紙捲小望遠鏡：點一下，看出去 ---------- */
const SKYS=[['#8FD4FF','#E4F7FF'],['#A9C8FF','#FFE6F2'],['#7FDCE8','#E8FFF6'],['#C7B6FF','#FFEAD6']];
const CL=(x,y,k,o=.92)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="#FFFFFF" opacity="${o}"><circle cx="0" cy="0" r="13"/><circle cx="16" cy="-7" r="15"/><circle cx="32" cy="0" r="12"/><rect x="-2" y="0" width="36" height="12" rx="6"/></g>`;
const SEA=(u,y=132)=>`<defs>${lg(u+'se','#5FC4EE','#2F86CE')}</defs><rect x="0" y="${y}" width="200" height="${200-y}" fill="url(#${u}se)"/><g stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".6"><path class="v32w" d="M14 ${y+18} q10 -6 20 0 t20 0"/><path class="v32w b" d="M112 ${y+30} q10 -6 20 0 t20 0"/><path class="v32w" d="M58 ${y+46} q10 -6 20 0 t20 0"/></g>`;
const HILL=(c1,c2)=>`<path d="M0 168 Q50 138 104 160 T200 150 V200 H0Z" fill="${c1}"/><path d="M0 182 Q70 160 130 178 T200 172 V200 H0Z" fill="${c2}"/>`;
const VIEW={
 bird:['小鳥',u=>`<defs>${lg(u+'b','#7FC0FF','#4A8AE0')}</defs>${CL(24,46,.9)}${CL(136,150,.8,.8)}<g class="v32fly"><path d="M62 104 L34 92 L40 110 L32 122 L62 118Z" fill="#3F78CC"/><ellipse cx="94" cy="108" rx="38" ry="27" fill="url(#${u}b)"/><ellipse cx="100" cy="119" rx="25" ry="15" fill="#FFF3D8"/><circle cx="130" cy="90" r="20" fill="url(#${u}b)"/><path d="M148 86 L164 92 L148 98Z" fill="#FFB03A"/><circle cx="135" cy="86" r="5.4" fill="#FFFFFF"/><circle cx="136.4" cy="86.6" r="3.4" fill="#3A2A5A"/><circle cx="137.6" cy="85.2" r="1.2" fill="#FFFFFF"/><ellipse cx="130" cy="97" rx="4.4" ry="2.8" fill="#FF9AB0" opacity=".85"/><path class="v32wing" d="M78 104 Q74 60 42 46 Q58 84 62 108 Q70 116 90 108Z" fill="#3F78CC"/></g>`],
 rainbow:['彩虹',u=>`${CL(20,60,.7,.8)}<g fill="none" stroke-width="11">${['#FF7A7A','#FFB05A','#FFE066','#7FD88A','#6FB8FF','#B08AF0'].map((c,i)=>`<path class="v32arc" pathLength="100" style="animation-delay:${(i*.06).toFixed(2)}s" d="M${20+i*11} 160 A${80-i*11} ${80-i*11} 0 0 1 ${180-i*11} 160" stroke="${c}"/>`).join('')}</g>${HILL('#8FD88A','#5FBF72')}${CL(8,158,1)}${CL(144,158,1)}`],
 boat:['小船',u=>`${CL(28,44,.9)}${CL(130,62,.7,.8)}${SEA(u,136)}<g class="v32bob"><path d="M100 130 V44" stroke="#A8784A" stroke-width="5" stroke-linecap="round"/><path d="M106 48 Q150 84 146 120 H106Z" fill="#FF8FA8"/><path d="M94 58 Q66 90 64 120 H94Z" fill="#FFF6E8"/><path d="M50 130 H152 Q148 158 126 160 H76 Q54 158 50 130Z" fill="#E8734E"/><path d="M52 138 H150" stroke="#FFE27A" stroke-width="5"/><path d="M100 44 L116 38 L100 32Z" fill="#FFD24D"/></g>`],
 balloon:['熱氣球',u=>`<defs>${lg(u+'h','#FF9FC0','#F06A98')}</defs>${CL(20,150,.8,.85)}${CL(136,50,.8,.85)}<g class="v32up"><path d="M100 30 Q152 32 152 82 Q150 112 116 134 H84 Q50 112 48 82 Q48 32 100 30Z" fill="url(#${u}h)"/><path d="M100 30 Q80 60 84 134 H116 Q120 60 100 30Z" fill="#FFE27A"/><path d="M62 58 Q70 42 84 38" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/><path d="M86 134 L90 150 M114 134 L110 150" stroke="#A8784A" stroke-width="2.6"/><rect x="86" y="149" width="28" height="19" rx="5" fill="#C98A50"/><path d="M87 156 H113" stroke="#E8B884" stroke-width="3"/></g>`],
 kite:['風箏',u=>`${CL(18,60,.8,.85)}${CL(138,120,.7,.8)}${HILL('#A8E08A','#6CC872')}<g class="v32kite"><path d="M108 116 Q92 140 104 156 T92 190" stroke="#FFFFFF" stroke-width="2.4" fill="none"/><path d="M108 34 L142 72 L108 116 L74 72Z" fill="#FFD24D"/><path d="M108 34 L142 72 H108Z" fill="#FF8FA8"/><path d="M74 72 H108 V116Z" fill="#7FC8FF"/><path d="M100 134 l-10 -6 v12Z M100 134 l10 -6 v12Z" fill="#FF8FA8"/><path d="M101 158 l-10 -6 v12Z M101 158 l10 -6 v12Z" fill="#B08AF0"/></g>`],
 whale:['鯨魚',u=>`<defs>${lg(u+'w','#7FB4EE','#4A7CC8')}</defs>${CL(24,42,.9)}${CL(140,56,.6,.8)}${SEA(u,140)}<g class="v32bob"><g class="v32sp" fill="none" stroke="#CFF0FF" stroke-width="7" stroke-linecap="round"><path d="M88 74 Q86 50 68 44"/><path d="M88 74 Q90 50 108 44"/></g><path d="M150 122 Q176 116 178 92 Q164 90 158 102 Q148 90 136 96 Q138 116 150 122Z" fill="#4A7CC8"/><path d="M28 132 Q30 80 88 80 Q138 82 158 118 Q160 146 130 152 H56 Q30 152 28 132Z" fill="url(#${u}w)"/><path d="M29 134 Q60 128 96 140 Q116 146 138 150 Q130 153 122 153 H56 Q31 152 29 134Z" fill="#EAF6FF"/><circle cx="58" cy="116" r="6" fill="#FFFFFF"/><circle cx="57" cy="116.6" r="4" fill="#2E2A55"/><circle cx="55.6" cy="115" r="1.5" fill="#FFFFFF"/><path d="M38 128 Q46 136 56 132" stroke="#2E4A80" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="70" cy="125" rx="6" ry="3.6" fill="#FF9AB0" opacity=".8"/></g>`],
 plane:['飛機',u=>`<defs>${lg(u+'p','#FFFFFF','#D4E0F4')}</defs>${CL(10,140,1,.9)}${CL(130,46,.8,.85)}<g class="v32fly"><path d="M40 92 L28 62 H46 L66 92Z" fill="#FF8A5A"/><path d="M36 92 H140 Q168 94 172 106 Q168 118 140 118 H58 Q38 114 36 92Z" fill="url(#${u}p)"/><path d="M36 100 H172" stroke="#5FA8F0" stroke-width="5" opacity=".75"/><path d="M98 108 L70 146 H88 L124 110Z" fill="#FF8A5A"/>${[70,86,102,118].map(x=>`<circle cx="${x}" cy="96" r="4.4" fill="#7FC8F0"/>`).join('')}<path d="M144 95 Q158 96 163 103 H146Z" fill="#7FC8F0"/></g>`],
 castle:['城堡',u=>`<defs>${lg(u+'c','#FFF0F6','#E8CCE8')}</defs>${CL(14,50,.7,.85)}${CL(146,40,.6,.8)}${HILL('#9ADC8E','#64C078')}<g><rect x="62" y="92" width="76" height="72" fill="url(#${u}c)"/><rect x="42" y="74" width="28" height="90" rx="3" fill="url(#${u}c)"/><rect x="130" y="74" width="28" height="90" rx="3" fill="url(#${u}c)"/><rect x="86" y="62" width="28" height="60" rx="3" fill="url(#${u}c)"/><path d="M38 76 L56 42 L74 76Z M126 76 L144 42 L162 76Z" fill="#8A7AE0"/><path d="M82 64 L100 26 L118 64Z" fill="#FF8FB8"/><path class="v32flag" d="M100 26 V10 L118 16 L100 22Z" fill="#FFD24D"/><path d="M88 164 V140 Q88 128 100 128 Q112 128 112 140 V164Z" fill="#B07A4A"/><circle cx="56" cy="96" r="5" fill="#7FC8F0"/><circle cx="144" cy="96" r="5" fill="#7FC8F0"/><circle cx="100" cy="82" r="5.4" fill="#7FC8F0"/></g>`],
 island:['小島',u=>`${CL(20,46,.8)}${CL(136,60,.7,.8)}${SEA(u,142)}<path d="M36 152 Q60 124 100 124 Q142 124 166 152 Q100 166 36 152Z" fill="#FFE2A0"/><g class="v32palm"><path d="M104 130 Q96 98 108 68" stroke="#B07A44" stroke-width="9" fill="none" stroke-linecap="round"/>${[[-46,1],[-8,1],[34,1],[-46,-1],[-8,-1],[34,-1]].map(([a,m],i)=>`<path d="M0 0 q18 -15 44 5 q-22 -2 -44 -5Z" fill="${i%2?'#4DB86A':'#64CC7C'}" transform="translate(108 68) scale(${m} 1) rotate(${a})"/>`).join('')}<circle cx="102" cy="74" r="5" fill="#A8683A"/><circle cx="112" cy="76" r="5" fill="#A8683A"/></g><path d="M132 140 l5 -10 l5 10 l-5 -3Z" fill="#FF8FA8"/>`],
 moon:['月亮',u=>`<defs>${lg(u+'n','#1E1C5E','#5A4AA8')}<radialGradient id="${u}m" cx=".4" cy=".36" r=".7"><stop offset="0" stop-color="#FFFBE0"/><stop offset="1" stop-color="#F0D890"/></radialGradient></defs><rect width="200" height="200" fill="url(#${u}n)"/>${[[30,40],[60,24],[164,44],[176,96],[24,110],[40,160],[150,168],[96,182],[178,140]].map(([x,y],i)=>`<path class="v32tw" style="animation-delay:${(i*.2).toFixed(1)}s" d="M${x} ${y-6} Q${x+1} ${y-1} ${x+6} ${y} Q${x+1} ${y+1} ${x} ${y+6} Q${x-1} ${y+1} ${x-6} ${y} Q${x-1} ${y-1} ${x} ${y-6}Z" fill="#FFF3B0"/>`).join('')}<circle cx="100" cy="100" r="50" fill="url(#${u}m)"/>${[[82,82,9],[120,94,12],[92,120,7],[112,128,5],[76,106,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#D9BE78" opacity=".55"/>`).join('')}`]};
let scN=0,scLast='',scBag=[];
const viewSVG=k=>{const u='v32'+(++scN).toString(36);const c=SKYS[scN%SKYS.length];return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs>${lg(u+'sk',c[0],c[1])}</defs><rect width="200" height="200" fill="url(#${u}sk)"/>${VIEW[k][1](u)}</svg>`};
const nextView=()=>{if(!scBag.length){scBag=Object.keys(VIEW).sort(()=>Math.random()-.5);if(scBag[0]===scLast)scBag.push(scBag.shift())}return scLast=scBag.shift()};
function lookOut(quiet){try{const old=document.querySelector('.mk32scope');if(old)return;const el=document.createElement('div');el.className='mk32scope';el.innerHTML=`<button class="mk32ring" type="button" aria-label="看下一個"><span class="mk32vw"></span><i class="mk32gl"></i></button><b class="mk32nm"></b><button class="btn mk32ok" type="button">好</button>`;document.body.appendChild(el);
 const vw=el.querySelector('.mk32vw'),nm=el.querySelector('.mk32nm');
 const show=first=>{const k=nextView();vw.innerHTML=viewSVG(k);vw.dataset.k=k;nm.textContent=VIEW[k][0];vw.classList.remove('in');void vw.offsetWidth;vw.classList.add('in');try{tone(523,0,.12,'sine',.06);tone(784,.12,.16,'sine',.06)}catch(e){}
  if(!(first&&quiet)){try{hush();say(first?['看！',{pause:120},VIEW[k][0]]:[VIEW[k][0]])}catch(e){}}};
 el.querySelector('.mk32ring').onclick=e=>{e.stopPropagation();show()};const close=e=>{e.stopPropagation();try{sfx('pop');hush()}catch(_){}el.remove()};el.querySelector('.mk32ok').onclick=close;el.onclick=e=>{if(e.target===el)close(e)};
 show(true)}catch(e){console.log('mk32 scope',e)}}
// 點成品：完成畫面、做好的卡片馬上看；房間、我的作品先說「這是我做的…」（原本就會說），再打開
document.addEventListener('click',e=>{try{const t=e.target;if(!t.closest||t.closest('.mk32scope'))return;const a=t.closest('.cr23ep svg.cr23w,#cr23canv svg.cr23w'),b=t.closest('.h23it,.cr23gw,.h25big');const v=a||b;if(!v||!v.querySelector('.mk32lens'))return;
 clearTimeout(lookOut.t);if(a){try{sfx('pop')}catch(_){}lookOut();return}const sc=S.screen;lookOut.t=setTimeout(()=>{if(S.screen===sc)lookOut()},1900)}catch(_){}},true);
window.__CRAFT32={VIEW,viewSVG,lookOut,NEWCR,NEWSAMPLE,art,install,SHOPK,shopArt};
const css=document.createElement('style');css.id='n32c4-css';css.textContent=`
.cr23opt.mk32lock .cr23oi{filter:saturate(.45);opacity:.7}
.mk32adult{position:relative;margin:0 auto 6px;width:max-content;z-index:2;display:flex;flex-direction:column;align-items:center;gap:2px;background:#FFFFFF;border-radius:18px;padding:6px 10px;box-shadow:0 0 0 4px #FFE27A,0 4px 0 #D8C8F8;pointer-events:none;animation:mk32in .4s ease-out both}
.mk32adult svg{width:96px;height:64px}.mk32adult b{font-size:17px;color:#C04A7A}@keyframes mk32in{from{opacity:0;translate:0 -10px}to{opacity:1;translate:0 0}}
.mk32scope{position:fixed;inset:0;z-index:95;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:radial-gradient(circle at 50% 42%,rgba(70,50,130,.82),rgba(24,18,66,.94));animation:mk32fd .3s ease-out}@keyframes mk32fd{from{opacity:0}to{opacity:1}}
.mk32ring{position:relative;width:min(74vw,66vh,560px);aspect-ratio:1;border:none;padding:0;border-radius:50%;background:#FFD24D;box-shadow:0 0 0 10px #FFD24D,0 0 0 16px #E8A93A,0 0 0 30px #B8A4F4,0 0 0 34px #9A86E0,0 14px 40px rgba(0,0,0,.45);cursor:pointer;overflow:hidden}
.mk32vw{position:absolute;inset:0;border-radius:50%;overflow:hidden}.mk32vw svg{width:100%;height:100%;display:block}.mk32vw.in{animation:mk32ir .55s ease-out both}@keyframes mk32ir{from{clip-path:circle(4% at 50% 50%)}to{clip-path:circle(71% at 50% 50%)}}
.mk32gl{position:absolute;left:12%;top:9%;width:30%;height:18%;border-radius:50%;background:linear-gradient(160deg,rgba(255,255,255,.55),rgba(255,255,255,0));rotate:-32deg;pointer-events:none}
.mk32nm{margin-top:34px;font-size:clamp(24px,4vw,34px);font-weight:400;color:#FFF3C8}.mk32ok{min-width:120px;min-height:50px}
.v32fly{animation:v32fly 3.4s ease-in-out infinite alternate}@keyframes v32fly{from{transform:translate(-12px,8px)}to{transform:translate(12px,-10px)}}.v32wing{transform-box:fill-box;transform-origin:90% 100%;animation:v32wg .5s ease-in-out infinite alternate}@keyframes v32wg{from{transform:rotate(-10deg)}to{transform:rotate(34deg)}}
.v32bob{animation:v32bob 2.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes v32bob{from{transform:translateY(2px) rotate(-3deg)}to{transform:translateY(-4px) rotate(3deg)}}.v32up{animation:v32up 5s ease-in-out infinite alternate}@keyframes v32up{from{transform:translate(-6px,12px)}to{transform:translate(8px,-10px)}}
.v32kite{animation:v32kt 2.6s ease-in-out infinite alternate;transform-origin:92px 190px}@keyframes v32kt{from{transform:rotate(-8deg)}to{transform:rotate(9deg)}}.v32palm{transform-origin:104px 130px;animation:v32kt 3.4s ease-in-out infinite alternate}.v32palm{animation-name:v32pm}@keyframes v32pm{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}
.v32arc{stroke-dasharray:100;stroke-dashoffset:0;animation:v32arc .6s ease-out backwards}@keyframes v32arc{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}.v32tw{animation:v32tw 1.8s ease-in-out infinite}@keyframes v32tw{50%{opacity:.25}}.v32w{animation:v32w 2.2s ease-in-out infinite alternate}.v32w.b{animation-delay:-1s}@keyframes v32w{from{transform:translateX(-6px)}to{transform:translateX(8px)}}
.v32sp{animation:v32tw 1.6s ease-in-out infinite}.v32flag{transform-box:fill-box;transform-origin:0 50%;animation:v32fg 1s ease-in-out infinite alternate}@keyframes v32fg{from{transform:skewY(-6deg)}to{transform:skewY(8deg)}}
body.lite .mk32scope *{animation:none!important}body.lite .v32arc{stroke-dashoffset:0}
@media (max-height:500px) and (orientation:landscape){.mk32scope{flex-direction:row;gap:56px}.mk32ring{width:min(72vh,50vw)}.mk32nm{margin:0}.mk32ok{min-height:46px}}
@media (prefers-reduced-motion:reduce){.mk32scope,.mk32scope *{animation:none!important}.v32arc{stroke-dashoffset:0}}
.cr23anim .mk32jaw,.mk32bite .mk32jaw{animation:mk32jaw .5s ease-in-out infinite alternate}@keyframes mk32jaw{0%,20%{transform:translateY(0)}80%,100%{transform:translateY(-8.5px)}}
@media (prefers-reduced-motion:reduce){.mk32adult,.cr23anim .mk32jaw{animation:none}}body.lite .mk32adult,body.lite .cr23anim:not(.cr23one):not(.mk32bite) .mk32jaw,body.lite .mk32open .cr23fall{animation:none}body.lite .mk32open .cr23fall{opacity:0}`;document.head.appendChild(css);
}catch(e){console.log('n32c4',e);window.__mk32err=String(e&&e.stack||e)}}).toString()+')()')})();
