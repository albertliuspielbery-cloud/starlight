/* ================= 2.9 HOME29 我的家連起來＋收藏櫃（n29e_home.js）—— 2026-12-05 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 說明：dev/home29.txt
 * 第一段：window.KEEP29 收藏品登記（載入時就定義，不依賴別的 mod）。存 V2.keep29 = {cat:{id:{n:名字,s:svg字串,t:日期,f:1(新的)}}}。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof V2==='undefined')return;
const sv2=()=>{try{save2()}catch(e){}};
const td=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const CATS=['write','photo','space','jungle','recipe','shop','float','fossil','stamp','recycle','dance','stage','bike','puzzle','english'];
const okc=c=>typeof c==='string'&&/^[a-z0-9_]{1,24}$/.test(c);
const oki=i=>(typeof i==='string'||typeof i==='number')&&String(i).length>0&&String(i).length<=60;
function st(){let k=V2.keep29;if(!k||typeof k!=='object'||Array.isArray(k))k=V2.keep29={};return k}
const K={
 CATS,
 /* add(cat,id,{name,svg}) → 'new'（第一次）／'have'（已經有，名字圖更新）／'bad'（參數不對） */
 add(cat,id,o){try{if(!okc(cat)||!oki(id))return 'bad';id=String(id);o=o&&typeof o==='object'?o:{};
  const k=st();const c=(k[cat]&&typeof k[cat]==='object'&&!Array.isArray(k[cat]))?k[cat]:(k[cat]={});
  let svg=typeof o.svg==='string'?o.svg:'';if(svg.length>40000)svg='';
  const name=typeof o.name==='string'?o.name.slice(0,40):'';
  const had=c[id]&&typeof c[id]==='object';
  if(had){if(name)c[id].n=name;if(svg)c[id].s=svg;sv2();return 'have'}
  c[id]={n:name,s:svg,t:td(),f:1};sv2();
  try{window.dispatchEvent(new CustomEvent('keep29',{detail:{cat,id}}))}catch(e){}
  return 'new'}catch(e){console.log('KEEP29.add',e);return 'bad'}},
 has(cat,id){try{const c=st()[cat];return !!(c&&typeof c==='object'&&c[String(id)])}catch(e){return false}},
 /* list(cat) → [{cat,id,name,svg,t,fresh}]，照拿到順序；不給 cat 就是全部 */
 list(cat){try{const k=st();const cs=cat?[cat]:Object.keys(k);const out=[];
  cs.forEach(c=>{const m=k[c];if(!m||typeof m!=='object')return;Object.keys(m).forEach(id=>{const x=m[id];if(!x||typeof x!=='object')return;
   out.push({cat:c,id,name:x.n||'',svg:x.s||'',t:x.t||'',fresh:!!x.f})})});return out}catch(e){return []}},
 count(cat){return K.list(cat).length},
 seen(cat,id){try{const c=st()[cat];if(c&&c[id]&&c[id].f){delete c[id].f;sv2()}}catch(e){}},
 fresh(){return K.list().filter(x=>x.fresh).length}
};
window.KEEP29=K;
}catch(e){console.log('n29e keep',e)}}).toString()+')()')})();
/* 第二段：我的家連起來（SCREENS.home29）＋收藏櫃。全部新畫的 SVG；主角、寵物用原本的 princess()／myPet()，寵物走路用 PET28.follow（n28a）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object'||typeof V2==='undefined')return;
const sv2=()=>{try{save2()}catch(e){}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
let U=0;const uid=p=>'h29'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
const SX=k=>{try{sfx(k)}catch(e){}};
/* ---------- 台詞（lines/H29.tsv） ---------- */
const LN={
 hi:'這是我們的家！點一下門，就可以走進去喔！',
 room:'我的房間！',bath24:'浴室！',craft23:'手作小工坊！',piggy5:'存錢小豬！',cab:'收藏櫃！',pethouse:'寵物小屋！',farm:'小小農場！',
 yard:'去後院玩！',house:'回到屋子裡！',
 cabhi:'這裡放著你玩遊戲得到的寶貝！',cabnone:'這一格還是空的，玩遊戲就會得到寶貝喔！',cabnew:'有新的寶貝喔！',
 lock:'爸爸媽媽可以幫你打開新的冒險喔！'
};
function sayL(k){try{const t=LN[k];if(!t)return;hush&&hush();say([t])}catch(e){}}
/* ---------- 地點（世界座標：高 600，地板 y=520） ---------- */
const FY=520,WW=2900,HOUSE=1560;
const PL=[
 {k:'room',x:200,kind:'door',c1:'#FFB6D5',c2:'#E86FA6',n:'房間'},
 {k:'piggy5',x:440,kind:'pig',n:'存錢小豬',need:31},
 {k:'bath24',x:680,kind:'door',c1:'#A8E4FF',c2:'#4FA8E0',n:'浴室'},
 {k:'cab',x:930,kind:'cab',n:'收藏櫃'},
 {k:'craft23',x:1180,kind:'door',c1:'#FFE08A',c2:'#E8A53A',n:'手作小工坊'},
 {k:'pethouse',x:1850,kind:'pethut',n:'寵物小屋'},
 {k:'farm',x:2330,kind:'farm',n:'小小農場',need:23}];
const PLK=k=>PL.find(p=>p.k===k);
const YC=2095;let TALL=false;   // 窄畫面（直放手機）：寵物小屋放在後面的小山坡上、農場在前面，兩個一起看得到
const pos=p=>TALL&&p.k==='pethouse'?{x:YC,y:FY-150,s:.78}:TALL&&p.k==='farm'?{x:YC,y:FY,s:.8}:{x:p.x,y:FY,s:1};
function plSVG(u){return (TALL?`<ellipse cx="${YC}" cy="${FY-140}" rx="330" ry="70" fill="#A8E08A"/><ellipse cx="${YC-60}" cy="${FY-170}" rx="200" ry="40" fill="#B6E89A"/>`:'')+PL.map(p=>{const q=pos(p);return `<g transform="translate(${q.x} ${q.y}) scale(${q.s})">${placeArt(p,u)}</g>`}).join('')}
const PLACES=['room','bath24','craft23','piggy5','pethouse','farm','wardrobe'];
const H29=window.H29=window.H29||{active:false,last:null,x:null};
const appOpen=n=>{try{return typeof window.__appOpen==='function'?!!window.__appOpen(n-1):true}catch(e){return true}};
function lockOf(p){if(!p.need)return '';if((S.chDone||0)<p.need)return 'ch';if(typeof IS_APP!=='undefined'&&IS_APP&&!appOpen(p.need))return 'app';
 if(p.k==='piggy5'&&typeof SCREENS.piggy5!=='function')return 'ch';return ''}
/* ---------- 美術 ---------- */
const g=(o,s)=>`<g transform="translate(${o})">${s}</g>`;
function sparkle(x,y,r,c){return `<path class="h29tw" d="M${x} ${y-r} Q${x+r*.18} ${y-r*.18} ${x+r} ${y} Q${x+r*.18} ${y+r*.18} ${x} ${y+r} Q${x-r*.18} ${y+r*.18} ${x-r} ${y} Q${x-r*.18} ${y-r*.18} ${x} ${y-r}Z" fill="${c||'#FFF4A8'}"/>`}
function iconOf(k,u){ // 門上招牌的小圖（中心 0,0，約 ±26）
 if(k==='room')return `<path d="M-22 6 L-22 -8 Q-22 -14 -16 -14 L16 -14 Q22 -14 22 -8 L22 6Z" fill="#FF9EC8"/><rect x="-26" y="4" width="52" height="12" rx="5" fill="#FFF"/><circle cx="-12" cy="-4" r="6" fill="#FFF"/><path d="M-10 -26 l4 7 l6 -9 l6 9 l4 -7 l-2 12 h-16Z" fill="#FFD84A"/>`;
 if(k==='bath24')return `<ellipse cx="0" cy="8" rx="24" ry="9" fill="#FFF"/><path d="M-24 6 Q0 22 24 6 L20 14 Q0 26 -20 14Z" fill="#7CCBF5"/><circle cx="-8" cy="-10" r="7" fill="#FFE04A"/><path d="M-2 -10 l8 2 l-8 3Z" fill="#FF9A3A"/><circle cx="-10" cy="-12" r="1.6" fill="#333"/><circle cx="12" cy="-14" r="5" fill="#fff" opacity=".9"/><circle cx="18" cy="-24" r="3.4" fill="#fff" opacity=".8"/>`;
 if(k==='craft23')return `<g transform="rotate(-20)"><circle cx="-7" cy="12" r="6" fill="none" stroke="#FF6F91" stroke-width="4"/><circle cx="7" cy="12" r="6" fill="none" stroke="#FF6F91" stroke-width="4"/><path d="M-4 7 L10 -20 M4 7 L-10 -20" stroke="#9AA4C8" stroke-width="4.4" stroke-linecap="round"/></g><path d="M14 -22 l3 6 l6 2 l-6 2 l-3 6 l-3 -6 l-6 -2 l6 -2Z" fill="#FFF07A"/>`;
 if(k==='pethouse')return `<ellipse cx="0" cy="6" rx="10" ry="9" fill="#C8783C"/><ellipse cx="-12" cy="-8" rx="5" ry="6" fill="#C8783C"/><ellipse cx="12" cy="-8" rx="5" ry="6" fill="#C8783C"/><ellipse cx="-4" cy="-16" rx="4.5" ry="5.5" fill="#C8783C"/><ellipse cx="5" cy="-16" rx="4.5" ry="5.5" fill="#C8783C"/>`;
 if(k==='farm')return `<path d="M0 18 V-4" stroke="#4FA84F" stroke-width="4" stroke-linecap="round"/><path d="M0 0 Q-20 -6 -18 -22 Q-2 -18 0 0Z" fill="#7CD66A"/><path d="M0 -2 Q18 -10 20 -24 Q2 -22 0 -2Z" fill="#5CC05A"/><ellipse cx="0" cy="20" rx="16" ry="5" fill="#B07A4A"/>`;
 return ''}
function sign(k,w,u){return `<g><rect x="${-w/2}" y="-30" width="${w}" height="60" rx="18" fill="#FFFDF6"/><rect x="${-w/2+4}" y="-26" width="${w-8}" height="14" rx="7" fill="#FFFFFF" opacity=".7"/>${iconOf(k,u)}</g>`}
function door(p,u){const c1=p.c1,c2=p.c2;return `<g class="h29dr" data-k="${p.k}">
 <rect x="-82" y="-326" width="164" height="326" rx="20" fill="#B98A62"/><rect x="-74" y="-318" width="148" height="318" rx="16" fill="#5A3E5E"/>
 <g class="h29leaf"><rect x="-70" y="-314" width="140" height="314" rx="14" fill="url(#${u}d${p.k})"/>
  <rect x="-54" y="-292" width="108" height="118" rx="12" fill="#FFFFFF" opacity=".28"/><rect x="-54" y="-150" width="108" height="124" rx="12" fill="#FFFFFF" opacity=".2"/>
  <rect x="-60" y="-304" width="10" height="280" rx="5" fill="#FFFFFF" opacity=".25"/>
  <circle cx="48" cy="-150" r="10" fill="#FFD84A"/><circle cx="45" cy="-153" r="3.4" fill="#FFF8C8"/></g>
 <g transform="translate(0 -372)"><path d="M-6 0 L-26 -26 M6 0 L26 -26" stroke="#C8A070" stroke-width="3"/>${sign(p.k,96,u)}</g>
 <defs><linearGradient id="${u}d${p.k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs></g>`}
function pigNook(u){return `<g class="h29dr" data-k="piggy5">
 <ellipse cx="0" cy="-2" rx="110" ry="14" fill="#3A2A4A" opacity=".12"/>
 <rect x="-70" y="-130" width="140" height="16" rx="8" fill="#E8B07A"/><rect x="-62" y="-118" width="12" height="118" rx="5" fill="#C88A58"/><rect x="50" y="-118" width="12" height="118" rx="5" fill="#C88A58"/>
 <ellipse cx="0" cy="-136" rx="66" ry="10" fill="#FF9EC8"/>
 <g class="h29pig"><ellipse cx="0" cy="-186" rx="54" ry="46" fill="url(#${u}pg)"/><ellipse cx="-30" cy="-226" rx="12" ry="15" fill="#FF9EC0" transform="rotate(-22 -30 -226)"/><ellipse cx="30" cy="-226" rx="12" ry="15" fill="#FF9EC0" transform="rotate(22 30 -226)"/>
  <rect x="-14" y="-236" width="28" height="7" rx="3.5" fill="#C8507E"/>
  <ellipse cx="0" cy="-178" rx="20" ry="14" fill="#FF9EC0"/><ellipse cx="-7" cy="-178" rx="3.6" ry="5" fill="#C8507E"/><ellipse cx="7" cy="-178" rx="3.6" ry="5" fill="#C8507E"/>
  <g class="h29blink"><circle cx="-22" cy="-200" r="5" fill="#3A2A3A"/><circle cx="22" cy="-200" r="5" fill="#3A2A3A"/><circle cx="-20.5" cy="-202" r="1.7" fill="#fff"/><circle cx="23.5" cy="-202" r="1.7" fill="#fff"/></g>
  <ellipse cx="-36" cy="-184" rx="8" ry="5" fill="#FF7FA8" opacity=".6"/><ellipse cx="36" cy="-184" rx="8" ry="5" fill="#FF7FA8" opacity=".6"/>
  <ellipse cx="-26" cy="-210" rx="16" ry="9" fill="#FFFFFF" opacity=".35"/>
  <rect x="-30" y="-148" width="14" height="14" rx="6" fill="#FF9EC0"/><rect x="16" y="-148" width="14" height="14" rx="6" fill="#FF9EC0"/></g>
 <g class="h29coin"><circle cx="0" cy="-262" r="11" fill="#FFD84A"/><circle cx="-3" cy="-265" r="3.4" fill="#FFF5B0"/></g>
 <defs><radialGradient id="${u}pg" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFE0EE"/><stop offset="1" stop-color="#FFA8CC"/></radialGradient></defs></g>`}
function cabinet(u){const items=[['#FF8FB8','#FFD3E4'],['#7FD0FF','#D2F0FF'],['#FFD84A','#FFF2B0'],['#8BE09A','#D8F7DE'],['#C7A2FF','#EADCFF'],['#FFB27A','#FFE3CC']];
 let sh='';[-250,-180,-110].forEach((y,ri)=>{for(let i=0;i<3;i++){const it=items[(ri*3+i)%6];const x=-62+i*62;
  sh+=ri===0?`<circle cx="${x}" cy="${y+28}" r="17" fill="${it[0]}"/><circle cx="${x-5}" cy="${y+23}" r="5" fill="${it[1]}"/>`:ri===1?`<rect x="${x-16}" y="${y+12}" width="32" height="34" rx="6" fill="${it[0]}"/><rect x="${x-11}" y="${y+17}" width="22" height="16" rx="3" fill="${it[1]}"/>`:`<path d="M${x} ${y+12} l6 12 l13 2 l-10 9 l3 13 l-12 -7 l-12 7 l3 -13 l-10 -9 l13 -2Z" fill="${it[0]}"/>`}});
 return `<g class="h29dr" data-k="cab"><ellipse cx="0" cy="-2" rx="118" ry="14" fill="#3A2A4A" opacity=".12"/>
 <rect x="-106" y="-336" width="212" height="336" rx="18" fill="url(#${u}cw)"/><path d="M-112 -330 Q0 -372 112 -330 L112 -318 L-112 -318Z" fill="#B97A52"/>
 <rect x="-92" y="-314" width="184" height="276" rx="10" fill="#EAF7FF"/>${sh}
 <rect x="-92" y="-246" width="184" height="6" fill="#C89A6E"/><rect x="-92" y="-176" width="184" height="6" fill="#C89A6E"/><rect x="-92" y="-106" width="184" height="6" fill="#C89A6E"/>
 <rect x="-92" y="-314" width="184" height="276" rx="10" fill="#FFFFFF" opacity=".16"/><path d="M-80 -300 L-40 -300 L-86 -150Z" fill="#FFFFFF" opacity=".45"/><path d="M20 -300 L40 -300 L-10 -120 L-30 -120Z" fill="#FFFFFF" opacity=".3"/>
 <rect x="-2" y="-314" width="4" height="276" fill="#C89A6E"/><circle cx="-10" cy="-176" r="5" fill="#FFD84A"/><circle cx="10" cy="-176" r="5" fill="#FFD84A"/>
 <rect x="-92" y="-30" width="184" height="22" rx="6" fill="#B97A52"/>
 ${sparkle(-70,-290,10)}${sparkle(76,-200,8)}${sparkle(-20,-60,7)}
 <g class="h29cabnew" style="display:none"><circle cx="96" cy="-330" r="26" fill="#FF5F8F"/><path d="${(()=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?7:15;d+=(i?'L':'M')+(96+r*Math.cos(a)).toFixed(1)+' '+(-330+r*Math.sin(a)).toFixed(1)}return d+'Z'})()}" fill="#FFF4A8"/></g>
 <defs><linearGradient id="${u}cw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2A878"/><stop offset="1" stop-color="#C08058"/></linearGradient></defs></g>`}
function petHut(u){return `<g class="h29dr" data-k="pethouse"><ellipse cx="0" cy="0" rx="170" ry="18" fill="#2E6A3A" opacity=".18"/>
 <rect x="-130" y="-250" width="260" height="250" rx="16" fill="url(#${u}pw)"/>
 <path d="M-160 -236 L0 -380 L160 -236 Q166 -224 152 -222 L-152 -222 Q-166 -224 -160 -236Z" fill="url(#${u}pr)"/>
 <path d="M-120 -250 L0 -356 L120 -250" fill="none" stroke="#FFFFFF" stroke-width="6" opacity=".35" stroke-linecap="round"/>
 <path d="M0 -322 m-14 -6 a10 10 0 0 1 14 -4 a10 10 0 0 1 14 4 q0 12 -14 22 q-14 -10 -14 -22Z" fill="#FFF0F5"/>
 <path d="M-64 0 V-120 Q0 -196 64 -120 V0Z" fill="#6A4A5E"/><path d="M-50 0 V-116 Q0 -176 50 -116 V0Z" fill="#8A6A7E"/>
 <rect x="-112" y="-196" width="44" height="44" rx="10" fill="#BFE9FF"/><rect x="68" y="-196" width="44" height="44" rx="10" fill="#BFE9FF"/><path d="M-110 -190 l16 0 l-16 18Z M70 -190 l16 0 l-16 18Z" fill="#fff" opacity=".7"/>
 <g transform="translate(0 -216)">${sign('pethouse',84,u)}</g>
 <g class="h29sway"><path d="M-150 0 q-6 -30 6 -44 q10 16 -6 44Z M150 0 q6 -30 -6 -44 q-10 16 6 44Z" fill="#6FCB7A"/><circle cx="-148" cy="-48" r="9" fill="#FF8FB8"/><circle cx="150" cy="-48" r="9" fill="#FFD84A"/></g>
 <ellipse cx="96" cy="-8" rx="26" ry="9" fill="#FF9EC8"/><ellipse cx="96" cy="-14" rx="18" ry="5" fill="#C8783C"/>
 <defs><linearGradient id="${u}pw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3DC"/><stop offset="1" stop-color="#F6D8AE"/></linearGradient>
 <linearGradient id="${u}pr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A8A"/><stop offset="1" stop-color="#E8606A"/></linearGradient></defs></g>`}
function farmArt(u){let beds='';[[-100,'#FF5A5A'],[100,'#FFB13A']].forEach(([x,c],i)=>{
 beds+=`<g transform="translate(${x} 0)"><rect x="-64" y="-40" width="128" height="40" rx="12" fill="#A8683E"/><rect x="-58" y="-48" width="116" height="20" rx="10" fill="#7A4A2A"/>`;
 for(let j=0;j<3;j++){const px=-38+j*38;beds+=`<g class="h29sway" style="animation-delay:${(i*3+j)*-.4}s"><path d="M${px} -46 V-96" stroke="#4FA84F" stroke-width="5" stroke-linecap="round"/><path d="M${px} -70 q-22 -6 -22 -22 q18 0 22 22Z M${px} -78 q22 -8 22 -24 q-18 2 -22 24Z" fill="#6FCB6A"/>${i===1?`<circle cx="${px}" cy="-104" r="14" fill="#FFD84A"/><circle cx="${px}" cy="-104" r="6" fill="#B07A3A"/>`:`<circle cx="${px+6}" cy="-62" r="10" fill="${c}"/><circle cx="${px+3}" cy="-65" r="3" fill="#fff" opacity=".7"/>`}</g>`}
 beds+='</g>'});
 let fence='';for(let i=0;i<9;i++){const x=-200+i*50;fence+=`<path d="M${x-12} -10 V-120 l12 -14 l12 14 V-10Z" fill="#FFFFFF"/>`}
 return `<g class="h29dr" data-k="farm"><ellipse cx="0" cy="0" rx="240" ry="20" fill="#2E6A3A" opacity=".16"/>
 <g transform="translate(0 -70)">${fence}<rect x="-212" y="-104" width="424" height="12" rx="6" fill="#F2EAF8"/><rect x="-212" y="-54" width="424" height="12" rx="6" fill="#F2EAF8"/></g>
 <g transform="translate(0 6)">${beds}</g>
 <g transform="translate(-238 -10)"><rect x="-4" y="-150" width="8" height="150" rx="4" fill="#B98A62"/><g transform="translate(0 -170)">${sign('farm',84,u)}</g></g>
 <g transform="translate(250 -6)"><path d="M-30 -40 L30 -40 L22 -6 L-22 -6Z" fill="#7FB8FF"/><circle cx="-14" cy="-2" r="8" fill="#5A4A6A"/><path d="M30 -40 l30 -24" stroke="#B98A62" stroke-width="6" stroke-linecap="round"/><circle cx="-6" cy="-48" r="9" fill="#FF6F6F"/><circle cx="10" cy="-50" r="8" fill="#FFB13A"/></g></g>`}
function scene(u){ // 整個世界：0～HOUSE 屋子裡、HOUSE～WW 後院
 let wall='';for(let x=20;x<HOUSE;x+=60)wall+=`<rect x="${x}" y="-560" width="22" height="930" fill="#FFFFFF" opacity=".22"/>`;
 let planks='';for(let y=FY;y<600;y+=26)planks+=`<rect x="0" y="${y}" width="${HOUSE}" height="2" fill="#B98A62" opacity=".35"/>`;
 for(let i=0;i<14;i++)planks+=`<rect x="${i*112+(i%2?40:0)}" y="${FY+((i*26)%78)}" width="2" height="26" fill="#B98A62" opacity=".3"/>`;
 let lamps='';[320,800,1300].forEach(x=>{lamps+=`<g><rect x="${x-2}" y="-600" width="4" height="640" fill="#C8A070"/><path d="M${x-34} 70 Q${x} 26 ${x+34} 70Z" fill="#FFE8A8"/><ellipse class="h29glow" cx="${x}" cy="78" rx="70" ry="26" fill="#FFF6C8" opacity=".5"/></g>`});
 const frames=`<g transform="translate(560 160)"><rect x="-46" y="-36" width="92" height="72" rx="10" fill="#E8B07A"/><rect x="-38" y="-28" width="76" height="56" rx="6" fill="#BFE9FF"/><path d="M-38 20 Q-10 -6 10 10 Q24 -2 38 14 V28 H-38Z" fill="#7CD66A"/><circle cx="20" cy="-12" r="8" fill="#FFD84A"/></g>
 <g transform="translate(1060 150)"><rect x="-36" y="-44" width="72" height="88" rx="36" fill="#E8B07A"/><rect x="-28" y="-36" width="56" height="72" rx="28" fill="#FFE4EE"/><path d="M0 18 m-14 -16 a10 10 0 0 1 14 -4 a10 10 0 0 1 14 4 q0 14 -14 24 q-14 -10 -14 -24Z" fill="#FF7FA8"/></g>
 <g transform="translate(60 230)"><rect x="-44" y="-120" width="88" height="150" rx="40" fill="#FFFFFF"/><rect x="-36" y="-112" width="72" height="134" rx="34" fill="url(#${u}sky)"/><path class="h29cl" d="M-30 -60 q6 -14 20 -8 q8 -10 18 0 q12 -2 10 10 h-48Z" fill="#FFFFFF"/><rect x="-2" y="-112" width="4" height="134" fill="#FFFFFF"/></g>
 <g transform="translate(330 ${FY+6})"><rect x="-44" y="-8" width="88" height="14" rx="7" fill="#9FDCFF"/><ellipse cx="-16" cy="-12" rx="14" ry="7" fill="#FF8FB8"/><ellipse cx="14" cy="-12" rx="14" ry="7" fill="#FF8FB8"/><ellipse cx="-20" cy="-14" rx="5" ry="2.4" fill="#fff" opacity=".6"/></g>
 <g transform="translate(810 ${FY})"><rect x="-30" y="-6" width="60" height="8" rx="4" fill="#3A2A4A" opacity=".1"/><path d="M-22 0 L-18 -46 L18 -46 L22 0Z" fill="#7FC8FF"/><g class="h29sway"><circle cx="-12" cy="-62" r="12" fill="#FF8FB8"/><circle cx="10" cy="-66" r="12" fill="#FFD84A"/><circle cx="0" cy="-80" r="11" fill="#C7A2FF"/><path d="M0 -46 V-60" stroke="#4FA84F" stroke-width="4"/></g></g>
 <g class="h29sway" transform="translate(1420 ${FY})"><path d="M-26 0 L-20 -50 L20 -50 L26 0Z" fill="#FF9A7A"/><path d="M0 -50 q-40 -40 -30 -110 q20 30 30 110Z M0 -50 q40 -50 26 -120 q-24 40 -26 120Z M0 -50 q-4 -70 6 -130 q14 60 -6 130Z" fill="#5CC05A"/></g>`;
 // 屋子到後院：玻璃後門（走過去就到後院）
 const back=`<g transform="translate(${HOUSE-40} ${FY})"><rect x="-70" y="-360" width="150" height="360" rx="18" fill="#B98A62"/><rect x="-58" y="-348" width="126" height="348" rx="12" fill="url(#${u}sky)"/>
  <path d="M-58 -90 Q-10 -140 30 -110 Q50 -130 68 -116 V0 H-58Z" fill="#7CD66A"/><path class="h29cl" d="M-40 -280 q8 -18 26 -10 q10 -14 24 0 q16 -2 12 12 h-62Z" fill="#fff"/>
  <rect x="2" y="-348" width="6" height="348" fill="#E8C49A"/><path d="M-50 -330 L-20 -330 L-54 -200Z" fill="#fff" opacity=".45"/>
  <g transform="translate(5 -400)"><rect x="-56" y="-28" width="112" height="56" rx="18" fill="#FFFDF6"/><path d="M-20 0 h30 M0 -14 l16 14 l-16 14" stroke="#5CC05A" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-34 2) scale(.55)">${iconOf('farm')}</g></g></g>`;
 let clouds='';[[1700,90,1],[2150,60,.8],[2620,110,1.1],[1950,150,.6]].forEach(([x,y,s],i)=>{clouds+=`<g class="h29cl" style="animation-delay:${-i*4}s"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 20 q0 -30 30 -28 q10 -30 44 -24 q24 -24 52 2 q30 0 28 30Z" fill="#FFFFFF"/><path d="M-50 14 q30 6 110 0" stroke="#E6F2FF" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`});
 let trees='';[[1640,1],[2160,.9],[2800,1.1]].forEach(([x,s])=>{trees+=window.HOUSE36&&HOUSE36.tree?`<g transform="translate(${x} ${FY-26}) scale(${s*1.22})">${HOUSE36.tree(0,0,1,'#FF6F6F')}</g>`:`<g transform="translate(${x} ${FY-60}) scale(${s})"><rect x="-12" y="-80" width="24" height="120" rx="10" fill="#B07A4A"/><g class="h29sway"><circle cx="0" cy="-130" r="70" fill="#6FCB6A"/><circle cx="-44" cy="-100" r="46" fill="#5CC05A"/><circle cx="46" cy="-100" r="46" fill="#5CC05A"/><circle cx="-20" cy="-160" r="26" fill="#9BE68A" opacity=".8"/><circle cx="-30" cy="-110" r="9" fill="#FF6F6F"/><circle cx="26" cy="-140" r="9" fill="#FF6F6F"/><circle cx="34" cy="-92" r="9" fill="#FF6F6F"/></g></g>`});
 let flowers='';for(let i=0;i<26;i++){const x=HOUSE+40+i*52+(i%3)*10,y=FY+20+(i%4)*16,c=['#FF8FB8','#FFD84A','#FFFFFF','#C7A2FF'][i%4];flowers+=window.HOUSE36&&HOUSE36.flw?`<g class="h29sway" style="animation-delay:${-i*.3}s">${HOUSE36.flw(x,y,1,c)}</g>`:`<g class="h29sway" style="animation-delay:${-i*.3}s"><path d="M${x} ${y} v-14" stroke="#4FA84F" stroke-width="3"/><circle cx="${x}" cy="${y-16}" r="6" fill="${c}"/><circle cx="${x}" cy="${y-16}" r="2.4" fill="#FFB13A"/></g>`}
 const flies=`<g class="h29bf"><g transform="translate(2050 300)"><path class="h29wg" d="M0 0 q-16 -18 -20 -4 q4 12 20 4Z M0 0 q16 -18 20 -4 q-4 12 -20 4Z" fill="#FF8FC8"/><ellipse cx="0" cy="0" rx="2.4" ry="7" fill="#7A4A6A"/></g></g>
  <g class="h29bf h29bf2"><g transform="translate(2550 260)"><path class="h29wg" d="M0 0 q-14 -16 -18 -4 q4 10 18 4Z M0 0 q14 -16 18 -4 q-4 10 -18 4Z" fill="#FFD84A"/><ellipse cx="0" cy="0" rx="2.2" ry="6" fill="#7A4A6A"/></g></g>
  <g class="h29bird"><g transform="translate(1800 120)"><path d="M-16 0 q8 -10 16 0 q8 -10 16 0" stroke="#7A6A9A" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`;
 return `<svg class="h29bg" viewBox="0 0 ${WW} 600" preserveAspectRatio="xMinYMax meet" aria-hidden="true"><defs>
 <linearGradient id="${u}wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9F0"/><stop offset="1" stop-color="#FFD6E2"/></linearGradient>
 <linearGradient id="${u}fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2C894"/><stop offset="1" stop-color="#E0A874"/></linearGradient>
 <linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD8FF"/><stop offset="1" stop-color="#DDF4FF"/></linearGradient>
 <linearGradient id="${u}gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BE07A"/><stop offset="1" stop-color="#6CC25A"/></linearGradient></defs>
 <rect x="${HOUSE}" y="-600" width="${WW-HOUSE}" height="1200" fill="url(#${u}sky)"/>
 <g transform="translate(2700 70)"><circle r="44" fill="#FFE45A"/><circle r="58" fill="#FFE45A" opacity=".25" class="h29glow"/></g>${clouds}
 <path d="M${HOUSE} ${FY-80} Q${HOUSE+300} ${FY-170} ${HOUSE+620} ${FY-90} Q${HOUSE+900} ${FY-160} ${WW} ${FY-100} V600 H${HOUSE}Z" fill="#B6E89A"/>
 ${trees}<rect x="${HOUSE}" y="${FY-10}" width="${WW-HOUSE}" height="${600-FY+10}" fill="url(#${u}gr)"/>
 <path d="M${HOUSE+60} 600 Q${HOUSE+300} ${FY+30} ${HOUSE+560} ${FY+40} Q${HOUSE+900} ${FY+50} ${WW} ${FY+30}" stroke="#F4E2C0" stroke-width="40" fill="none" stroke-linecap="round" opacity=".8"/>
 ${flowers}${flies}
 ${window.HOUSE36&&HOUSE36.hall?'<rect x="0" y="-600" width="1" height="1" fill="none"/>':`<rect x="0" y="-600" width="${HOUSE}" height="${FY+600}" fill="url(#${u}wl)"/>${wall}
 <rect x="0" y="${FY-110}" width="${HOUSE}" height="110" fill="#FFF3E8"/><rect x="0" y="${FY-118}" width="${HOUSE}" height="12" rx="4" fill="#E8B07A"/>
 <rect x="0" y="4" width="${HOUSE}" height="14" rx="4" fill="#F4C8D8"/>${lamps}${frames}
 <rect x="0" y="${FY}" width="${HOUSE}" height="${600-FY}" fill="url(#${u}fl)"/>${planks}
 <rect x="120" y="${FY+16}" width="1200" height="44" rx="22" fill="#C7A2FF" opacity=".55"/><rect x="140" y="${FY+26}" width="1160" height="6" rx="3" fill="#FFFFFF" opacity=".5"/>`}
 <rect x="${HOUSE-14}" y="-600" width="34" height="${FY+680}" fill="#FFF3E2"/><rect x="${HOUSE+14}" y="-600" width="8" height="${FY+680}" fill="#E8C8A8"/>
 <g transform="translate(${HOUSE+4} 0)"><path d="M-40 0 L60 0 L90 40 L-40 40Z" fill="#F0705E"/><path d="M-40 34 L88 34" stroke="#FFFFFF" stroke-width="4" opacity=".35"/></g>
 <g transform="translate(${HOUSE+50} ${FY-150})"><rect x="0" y="0" width="56" height="70" rx="10" fill="#FFF3E2"/><rect x="6" y="6" width="44" height="58" rx="7" fill="#BFE9FF"/><path d="M8 10 l14 0 l-14 20Z" fill="#fff" opacity=".7"/><rect x="0" y="66" width="56" height="10" rx="4" fill="#FF9EC8"/><circle cx="12" cy="66" r="7" fill="#FF6F91"/><circle cx="28" cy="64" r="7" fill="#FFD84A"/><circle cx="44" cy="66" r="7" fill="#FF6F91"/></g>
 ${window.HOUSE36&&HOUSE36.back?'':back}${upper(u)}
 </svg>`}
function upper(u){ // 直放手機時上面多出來的牆和天空（y<0）也有東西看
 let s='';const cs=['#FF8FB8','#FFD84A','#7FD0FF','#8BE09A','#C7A2FF'];
 s+=`<path d="M0 -40 ${Array.from({length:15},(_,i)=>`Q${i*100+50} 0 ${i*100+100} -40`).join(' ')}" stroke="#C8A070" stroke-width="3" fill="none"/>`;
 for(let i=0;i<30;i++){const x=25+i*50,y=-40+(i%2?18:14)-(Math.abs(((i*50)%100)-50)/50)*14;s+=`<g><ellipse class="h29tw" style="animation-delay:${-i*.25}s" cx="${x}" cy="${y+10}" rx="8" ry="11" fill="${cs[i%5]}"/><rect x="${x-4}" y="${y-4}" width="8" height="6" rx="2" fill="#B98A62"/></g>`}
 [[180,-200],[700,-230],[1200,-190]].forEach(([x,y],i)=>{s+=`<g transform="translate(${x} ${y})"><rect x="-50" y="-40" width="100" height="80" rx="12" fill="#E8B07A"/><rect x="-42" y="-32" width="84" height="64" rx="8" fill="${['#FFF3B0','#D8F0FF','#FFE4EE'][i]}"/>${i===0?`<circle cx="-12" cy="-4" r="12" fill="#FFE4D4"/><circle cx="14" cy="0" r="10" fill="#FFE4D4"/><path d="M-30 32 q18 -24 36 0 M2 32 q12 -20 26 0" fill="#FF8FB8"/>`:i===1?`<path d="M-30 20 l16 -26 l14 18 l10 -12 l20 20Z" fill="#8ED87A"/><circle cx="22" cy="-16" r="8" fill="#FFD84A"/>`:`<path d="M0 18 m-16 -18 a12 12 0 0 1 16 -5 a12 12 0 0 1 16 5 q0 16 -16 28 q-16 -12 -16 -28Z" fill="#FF7FA8"/>`}</g>`});
 s+=`<g transform="translate(450 -190)"><circle r="44" fill="#FFFFFF"/><circle r="36" fill="#FFF6E0"/><path d="M0 0 V-24 M0 0 L16 8" stroke="#7A5A9A" stroke-width="5" stroke-linecap="round"/><circle r="4" fill="#FF6F91"/></g>`;
 s+=`<g transform="translate(960 -200)">${[0,1,2].map(i=>`<path d="M${i*60-60} ${-10*i} l7 14 l15 2 l-11 10 l3 15 l-14 -7 l-14 7 l3 -15 l-11 -10 l15 -2Z" fill="${cs[i+1]}" opacity=".85"/>`).join('')}</g>`;
 if(window.HOUSE36&&HOUSE36.hall)s='';
 s+=`<g opacity=".55"><path d="M${HOUSE+120} -40 A520 520 0 0 1 ${HOUSE+1160} -40" stroke="#FF8FA8" stroke-width="22" fill="none"/><path d="M${HOUSE+142} -40 A498 498 0 0 1 ${HOUSE+1138} -40" stroke="#FFD84A" stroke-width="22" fill="none"/><path d="M${HOUSE+164} -40 A476 476 0 0 1 ${HOUSE+1116} -40" stroke="#8BE09A" stroke-width="22" fill="none"/><path d="M${HOUSE+186} -40 A454 454 0 0 1 ${HOUSE+1094} -40" stroke="#7FC8FF" stroke-width="22" fill="none"/></g>`;
 s+=`<g class="h29cl"><g transform="translate(${HOUSE+300} -260)"><path d="M-70 20 q0 -30 30 -28 q10 -30 44 -24 q24 -24 52 2 q30 0 28 30Z" fill="#FFFFFF"/></g></g><g class="h29cl" style="animation-delay:-7s"><g transform="translate(${HOUSE+1000} -330) scale(.8)"><path d="M-70 20 q0 -30 30 -28 q10 -30 44 -24 q24 -24 52 2 q30 0 28 30Z" fill="#FFFFFF"/></g></g>`;
 return s}
function placeArt(p,u){if(window.HOUSE36){const q=HOUSE36.place(p);if(q)return q}if(p.kind==='door')return door(p,u);if(p.kind==='pig')return pigNook(u);if(p.kind==='cab')return cabinet(u);if(p.kind==='pethut')return petHut(u);return farmArt(u)}
window.__H29ART={scene,placeArt,PL,iconOf};
/* ---------- 收藏櫃 ---------- */
const GROUPS=[
 {id:'wish36',n:'願望星',cats:['wish36'],c:'#8E7BE0'},   // 3.4：資料由 n36a_wish.js 的 WISH36.cab() 給
 {id:'write',n:'字卡',cats:['write','english'],c:'#FF8FB8'},
 {id:'photo',n:'照片',cats:['photo'],c:'#7FC8FF'},
 {id:'fossil',n:'化石',cats:['fossil'],c:'#E0B07A'},
 {id:'recipe',n:'食譜',cats:['recipe'],c:'#FFB13A'},
 {id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},
 {id:'trip',n:'探險',cats:['space','jungle','bike','globe32'],c:'#A88BFF'},
 {id:'cam32',n:'旅行',cats:['cam32'],c:'#5FC0D8'},
 {id:'gift',n:'紀念品',cats:['shop','float','recycle','dance','stage','puzzle'],c:'#FF9A7A'}];
const grpOf=cat=>GROUPS.find(g=>g.cats.includes(cat))||GROUPS[GROUPS.length-1];
function gIcon(id){const I={
 wish36:`<path d="M0 -28 V-22" stroke="#FFE9B0" stroke-width="3" stroke-linecap="round"/><path d="M0 -22 Q3.500 -22 5.500 -17 L9 -9 L18 -8 Q24 -7 20 -2 L13 5 L15 14 Q16 21 10 18 L0 12.500 L-10 18 Q-16 21 -15 14 L-13 5 L-20 -2 Q-24 -7 -18 -8 L-9 -9 L-5.500 -17 Q-3.500 -22 0 -22Z" fill="#FFE27A" stroke="#FFFFFF" stroke-width="2.400" stroke-linejoin="round"/>`,
 write:`<rect x="-20" y="-24" width="40" height="48" rx="8" fill="#FFF"/><path d="M-6 -13 v9 h13 q0 11 -9 17" fill="none" stroke="#FF6FA8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
 photo:`<rect x="-24" y="-16" width="48" height="36" rx="8" fill="#FFF"/><rect x="-10" y="-22" width="16" height="8" rx="3" fill="#FFF"/><circle cx="0" cy="2" r="11" fill="#5AA8E8"/><circle cx="-3" cy="-1" r="4" fill="#D8F0FF"/>`,
 fossil:`<ellipse cx="0" cy="0" rx="22" ry="20" fill="#FFF3DC"/><path d="M-10 6 q10 -24 20 0 M-6 0 h12 M-8 6 h16" stroke="#B07A4A" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
 recipe:`<path d="M-22 -2 h44 q0 22 -22 22 q-22 0 -22 -22Z" fill="#FFF"/><path d="M-8 -6 q-4 -10 2 -16 M4 -6 q-4 -10 2 -16" stroke="#FFF" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
 stamp:`<rect x="-20" y="-22" width="40" height="44" rx="4" fill="#FFF"/><rect x="-14" y="-16" width="28" height="32" rx="3" fill="#8BD88A"/><circle cx="0" cy="-2" r="7" fill="#FFF07A"/>`,
 trip:`<path d="M0 -24 q14 12 10 30 h-20 q-4 -18 10 -30Z" fill="#FFF"/><circle cx="0" cy="-6" r="5" fill="#7FC8FF"/><path d="M-10 6 l-8 10 l10 -2Z M10 6 l8 10 l-10 -2Z" fill="#FFF"/><path d="M-5 8 q5 14 10 0" fill="#FFB13A"/>`,
 cam32:`<path d="M-24 -14 L-8 -20 L8 -14 L24 -20 V14 L8 20 L-8 14 L-24 20Z" fill="#FFF"/><path d="M-8 -20 V14 M8 -14 V20" stroke="#BFE6EE" stroke-width="2.4"/><path d="M-17 8 Q-6 -8 2 2 T16 -8" stroke="#FF8FA8" stroke-width="3" stroke-dasharray="4 4" fill="none" stroke-linecap="round"/><circle cx="16" cy="-8" r="4.6" fill="#FF6F91"/>`,
 gift:`<rect x="-20" y="-8" width="40" height="28" rx="5" fill="#FFF"/><rect x="-24" y="-16" width="48" height="10" rx="4" fill="#FFF"/><rect x="-4" y="-16" width="8" height="36" fill="#FF6F91"/><path d="M0 -16 q-16 -16 -16 -4 Z M0 -16 q16 -16 16 -4Z" fill="#FF6F91"/>`};
 return `<svg viewBox="-30 -30 60 60" aria-hidden="true">${I[id]||I.gift}</svg>`}
const clean=s=>String(s||'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi,'').replace(/(href|xlink:href)\s*=\s*("(?!#|data:image\/(?:jpeg|png|webp);base64,)[^"]*"|'(?!#|data:image\/(?:jpeg|png|webp);base64,)[^']*')/gi,'');
const NOPIC=`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="24" fill="#FFF3B0"/><path d="M30 14 l5 10 l11 2 l-8 8 l2 11 l-10 -5 l-10 5 l2 -11 l-8 -8 l11 -2Z" fill="#FFC94A"/></svg>`;
let cabG='write';
const WQ=()=>{try{return window.WISH36&&WISH36.cab?WISH36.cab():[]}catch(e){return []}};
function openCab(){const host=document.querySelector('#screen .h29');if(!host||host.querySelector('.h29cab'))return;
 const K=window.KEEP29;const all=(K?K.list():[]).concat(WQ());
 const firstWith=GROUPS.find(g=>all.some(x=>g.cats.includes(x.cat)||(g.id==='gift'&&!GROUPS.some(G=>G.cats.includes(x.cat)))));
 if(firstWith&&!all.some(x=>grpOf(x.cat).id===cabG))cabG=firstWith.id;
 const d=document.createElement('div');d.className='h29cab';d.innerHTML=`<div class="h29cabp" role="dialog" aria-label="收藏櫃"><div class="h29cabh"><b>收藏櫃</b><button class="h29x" type="button" aria-label="關上">✕</button></div>
 <div class="h29tabs"></div><div class="h29shelf"></div></div>`;host.appendChild(d);
 const tabs=d.querySelector('.h29tabs');
 GROUPS.forEach(G=>{const n=all.filter(x=>grpOf(x.cat).id===G.id).length;const nf=all.filter(x=>grpOf(x.cat).id===G.id&&x.fresh).length;
  const b=document.createElement('button');b.type='button';b.className='h29tab'+(G.id===cabG?' on':'');b.dataset.g=G.id;b.style.setProperty('--c',G.c);
  b.innerHTML=`<span class="ti">${gIcon(G.id)}</span><span class="tn">${G.n}</span>${n?`<i class="tc">${n}</i>`:''}${nf?'<i class="tf"></i>':''}`;
  b.onclick=()=>{cabG=G.id;tabs.querySelectorAll('.h29tab').forEach(x=>x.classList.toggle('on',x===b));SX('pop');fill()};tabs.appendChild(b)});
 d.querySelector('.h29x').onclick=closeCab;d.addEventListener('click',e=>{if(e.target===d)closeCab()});
 function fill(){const sh=d.querySelector('.h29shelf');const K=window.KEEP29;const its=(K?K.list():[]).concat(WQ()).filter(x=>grpOf(x.cat).id===cabG);const wq=cabG==='wish36'&&window.WISH36;
  if(!its.length){sh.innerHTML=`<div class="h29empty">${[0,1,2].map(()=>`<span class="h29sil">${gIcon(cabG)}</span>`).join('')}<p>${wq?'你的願望星，都會收在這裡！':'玩遊戲就會得到寶貝喔！'}</p></div>`;if(wq&&WISH36.cabNone)WISH36.cabNone();else sayL('cabnone');return}
  sh.innerHTML='<div class="h29grid">'+its.map((x,i)=>`<button type="button" class="h29it" data-i="${i}"><span class="pic${x.svg?'':' gi'}" style="--c:${grpOf(x.cat).c}">${x.svg?clean(x.svg):gIcon(grpOf(x.cat).id)}</span><span class="nm">${esc(x.name||'寶貝')}</span>${x.fresh?'<i class="nw">新</i>':''}</button>`).join('')+'</div>';
  sh.querySelectorAll('.h29it').forEach(b=>b.onclick=()=>{const x=its[+b.dataset.i];big(x);if(wq&&WISH36.cabTap)WISH36.cabTap(x.id);try{K.seen(x.cat,x.id)}catch(e){}const nw=b.querySelector('.nw');if(nw)nw.remove();updNew()});
  if(its.some(x=>x.fresh))sayL('cabnew')}
 function big(x){const v=document.createElement('div');v.className='h29big';v.innerHTML=`<div class="h29bigc"><span class="pic${x.svg?'':' gi'}" style="--c:${grpOf(x.cat).c}">${x.svg?clean(x.svg):gIcon(grpOf(x.cat).id)}</span><b>${esc(x.name||'寶貝')}</b><button type="button" class="btn2 h29ok">好</button></div>`;
  d.appendChild(v);SX('ding22');const cl=()=>{v.remove();SX('pop')};v.onclick=cl}
 fill();if(!all.length)sayL('cabhi');else if(!all.some(x=>x.fresh))sayL('cabhi');SX('pop')}
function closeCab(){const c=document.querySelector('#screen .h29cab');if(c){c.remove();SX('pop');updNew()}}
function updNew(){try{const n=window.KEEP29?KEEP29.fresh():0;document.querySelectorAll('#screen .h29cabnew').forEach(g=>g.style.display=n?'':'none')}catch(e){}}
/* ---------- 我的家畫面 ---------- */
let tok=0;
SCREENS.home29=function(){const my=++tok;const live=()=>my===tok&&S.screen==='home29';
 const u=uid('w');const last=H29.last;H29.last=null;
 let hx=null;
 screen.innerHTML=`<div class="h29"><div class="phead"><button class="btn2 small p88back" id="h29back" type="button">回遊樂園</button><h2 class="gtitle">我的家</h2><span class="phsp"></span></div>
 <div class="h29vp"><div class="h29w">${scene(u)}<svg class="h29pl" viewBox="0 0 ${WW} 600" preserveAspectRatio="xMinYMax meet" aria-hidden="true"></svg>
 <div class="h29hits">${PL.map(p=>{const L=lockOf(p);return `<button type="button" class="h29hit${L?' lk':''}" data-k="${p.k}" aria-label="${p.n}"><span class="nm">${p.n}${L?'<i class="lki">'+(typeof ICON!=='undefined'&&ICON.lock?ICON.lock('#FFD98A'):'')+'</i>':''}</span></button>`}).join('')}</div>
 <div class="h29pet" data-p8follow="1">${myPet()}</div><div class="h29hero">${princess(S.look,'class="pr"')}</div></div>
 <button type="button" class="h29go h29gor" aria-label="去後院"><span>後院</span><svg viewBox="0 0 24 24"><path d="M8 4 L17 12 L8 20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
 <button type="button" class="h29go h29gol" aria-label="回屋子裡"><svg viewBox="0 0 24 24"><path d="M16 4 L7 12 L16 20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>屋裡</span></button></div></div>`;
 const root=screen.querySelector('.h29'),vp=root.querySelector('.h29vp'),w=root.querySelector('.h29w'),hero=root.querySelector('.h29hero'),pet=root.querySelector('.h29pet');
 let k=1,cam=0,px=0,busy=false,wt=0,mode=null;
 function layout(){const H=vp.clientHeight||500,W=vp.clientWidth||800;k=Math.min(H/600,Math.max(W/400,.3));const EX=Math.max(0,H/k-600);w.style.width=(WW*k)+'px';w.style.height=H+'px';
  w.querySelectorAll(':scope>svg').forEach(v=>v.setAttribute('viewBox',`0 ${-EX} ${WW} ${600+EX}`));
  TALL=W/k<900;root.classList.toggle('tall',TALL);if(mode!==TALL){mode=TALL;w.querySelector('.h29pl').innerHTML=plSVG(u)}
  if(hx==null){hx=last&&PLK(last)?pos(PLK(last)).x:(H29.x!=null?H29.x:300);px=hx-120}
  root.style.setProperty('--k',k);
  root.querySelectorAll('.h29hit').forEach(b=>{const p=PLK(b.dataset.k);const wd=p.kind==='farm'?540:p.kind==='pethut'?330:p.kind==='cab'?230:180;const ht=p.kind==='farm'?250:p.kind==='pig'?300:400;
   const q=pos(p);const ex2=TALL&&p.k==='pethouse'?0:40;
   b.style.left=((q.x-wd*q.s/2)*k)+'px';b.style.top=((q.y-ht*q.s+EX)*k)+'px';b.style.width=(wd*q.s*k)+'px';b.style.height=((ht*q.s+ex2)*k)+'px'});
  hero.style.width=(190*k)+'px';hero.style.height=(270*k)+'px';hero.style.top=((FY+28-270+EX)*k)+'px';hero.style.marginLeft=(-95*k)+'px';
  pet.style.width=(165*k)+'px';pet.style.height=(165*k)+'px';pet.style.top=((FY+28-165+EX)*k)+'px';pet.style.marginLeft=(-82*k)+'px';
  place(0);return W}
 const camFor=x=>{const W=vp.clientWidth||800;if(x>HOUSE+40){const half=W/k/2-110;x=Math.max(x-half,Math.min(x+half,YC))}return Math.max(0,Math.min(WW*k-W,x*k-W/2))};
 function place(dur){const tr=dur?`transform ${dur}s linear`:'none';hero.style.transition=tr;pet.style.transition=dur?`transform ${dur+.3}s linear`:'none';w.style.transition=dur?`transform ${dur}s ease-in-out`:'none';
  hero.style.transform=`translateX(${hx*k}px)`;pet.style.transform=`translateX(${px*k}px)`;cam=camFor(hx);w.style.transform=`translateX(${-cam}px)`;
  root.classList.toggle('yard',hx>HOUSE)}
 function walkTo(x,cb){x=Math.max(70,Math.min(WW-80,x));const d=Math.abs(x-hx);if(d<6){cb&&cb();return}
  const dir=x>hx?1:-1;const dur=RM()?0:Math.min(3.4,d/430+.15);hx=x;px=Math.max(40,Math.min(WW-40,x-dir*125));
  clearTimeout(wt);hero.classList.toggle('walk',!!dur);place(dur);
  wt=setTimeout(()=>{if(!live())return;hero.classList.remove('walk');H29.x=hx;cb&&cb()},dur*1000+30)}
 function enter(p){if(!live())return;const L=lockOf(p);const hit=root.querySelector(`.h29hit[data-k="${p.k}"]`);
  if(L){hit&&(hit.classList.remove('shake'),void hit.offsetWidth,hit.classList.add('shake'));SX('hint');if(L==='app')sayL('lock');busy=false;return}
  if(p.k==='cab'){busy=false;openCab();return}
  const g=root.querySelector(`.h29pl .h29dr[data-k="${p.k}"]`);if(g)g.classList.add('open');SX('pop');sayL(p.k);
  setTimeout(()=>{if(!live())return;H29.active=true;H29.last=p.k;H29.x=pos(p).x;try{V2.parkSeen=V2.parkSeen||{};V2.parkSeen[p.k]=(V2.parkSeen[p.k]||0)+1;sv2()}catch(e){}
   S.from='park';try{hush()}catch(e){}busy=false;go(p.k)},RM()?150:650)}
 root.querySelectorAll('.h29hit').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();if(busy||root.querySelector('.h29cab'))return;const p=PLK(b.dataset.k);busy=true;
  walkTo(pos(p).x+(TALL&&p.k==='farm'?150:TALL&&p.k==='pethouse'?-90:0),()=>enter(p))}));
 w.addEventListener('click',e=>{if(busy||e.target.closest('.h29hit'))return;const r=w.getBoundingClientRect();walkTo((e.clientX-r.left)/k);SX('pop')});
 root.querySelector('.h29gor').onclick=()=>{if(busy)return;sayL('yard');walkTo(TALL?YC-60:HOUSE+220)};
 root.querySelector('.h29gol').onclick=()=>{if(busy)return;sayL('house');walkTo(HOUSE-260)};
 root.querySelector('#h29back').onclick=()=>{if(root.querySelector('.h29cab')){closeCab();return}tok++;H29.active=false;H29.x=hx;try{hush()}catch(e){}go('park')};
 layout();vp.addEventListener('scroll',()=>{vp.scrollLeft=0;vp.scrollTop=0});
 try{if(window.PET28&&PET28.follow)PET28.follow(pet,{ref:w})}catch(e){}
 const ro=()=>{if(!live()){window.removeEventListener('resize',ro);return}layout()};window.addEventListener('resize',ro);
 // 標題列晚一點才排好，框變高的話重排一次（手機直放最下面會露出一條天空的顏色）
 if(window.ResizeObserver){let H0=vp.clientHeight;const o=new ResizeObserver(()=>{if(!live()){o.disconnect();return}if(Math.abs(vp.clientHeight-H0)>1){H0=vp.clientHeight;layout()}});o.observe(vp)}
 // 從某個地方回來：門先開著，再關上
 if(last){const g=root.querySelector(`.h29pl .h29dr[data-k="${last}"]`);if(g){g.classList.add('open');setTimeout(()=>{if(live())g.classList.remove('open')},RM()?50:500)}}
 updNew();
 V2.h29n=(V2.h29n||0)+1;sv2();if(V2.h29n<=2&&!last)setTimeout(()=>{if(live())sayL('hi')},500);
 if(window.KEEP29&&KEEP29.fresh()&&!last){}
};
/* 從我的家走進去的地方，按「回遊樂園」改回我的家 */
{const _go=go;go=function(n){try{if(n==='park'&&H29.active&&PLACES.includes(S.screen)){arguments[0]='home29'}else if(n!=='home29'&&n!=='park'&&!PLACES.includes(n))H29.active=false;
  if(n==='park'&&!PLACES.includes(S.screen))H29.active=false}catch(e){}return _go.apply(this,arguments)}}
const relabel=()=>{try{if(!H29.active||!PLACES.includes(S.screen))return;document.querySelectorAll('#screen .p88back,#pback').forEach(b=>{const sp=b.querySelector('span:last-child')||b;if(/回遊樂園|遊樂園/.test(sp.textContent)&&!/大門/.test(sp.textContent)){sp.textContent='回我的家';b.setAttribute('aria-label','回我的家')}})}catch(e){}};
PLACES.forEach(k=>{const f=SCREENS[k];if(typeof f!=='function')return;SCREENS[k]=function(){const r=f.apply(this,arguments);relabel();setTimeout(relabel,60);setTimeout(relabel,400);return r}});
/* ---------- 遊樂園「我的家」區的第一張卡 ---------- */
const CARDI=()=>{const u=uid('c');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FDCFF"/><stop offset="1" stop-color="#E2F6FF"/></linearGradient></defs>
 <rect x="2" y="6" width="60" height="54" rx="12" fill="url(#${u}s)"/><rect x="2" y="44" width="60" height="16" rx="6" fill="#8ED87A"/>
 <rect x="6" y="22" width="28" height="30" rx="4" fill="#FFF0E0"/><path d="M2 24 L20 8 L38 24Z" fill="#F0705E"/><rect x="14" y="34" width="10" height="18" rx="4" fill="#E86FA6"/>
 <rect x="40" y="32" width="18" height="16" rx="3" fill="#FFF3DC"/><path d="M37 34 L49 22 L61 34Z" fill="#FF9A8A"/><circle cx="49" cy="42" r="4" fill="#8A6A7E"/>
 <path d="M26 56 q8 -6 14 -2" stroke="#FFF" stroke-width="2.4" fill="none" stroke-dasharray="3 3"/></svg>`};
try{ICONART['i:home29']=CARDI()}catch(e){}
try{UXPD.home29='房間、浴室、後院走走看'}catch(e){}
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{home29:'home'})}catch(e){}
function mkCard(gr){if(!gr||gr.querySelector('[data-k="home29"]'))return;
 const first=[...gr.querySelectorAll('.pcard[data-k]')].find(c=>c.dataset.gz==='home'||['room','pethouse','farm','craft23','bath24','piggy5'].includes(c.dataset.k));
 const b=document.createElement('button');b.className='pcard h29card';b.dataset.k='home29';b.style.setProperty('--dl','.05s');
 b.innerHTML=`<span class="pic">${CARDI()}</span><b>走走我的家</b><span>房間、浴室、後院走走看</span>`;
 b.dataset.gz='home';try{const gz=window.__gate;if(gz&&document.querySelector('#screen>.park.gzon')&&gz.cur!=='home')b.classList.add('gzoff')}catch(e){}
 gr.insertBefore(b,first||null)}
try{const d=Object.getOwnPropertyDescriptor(window,'__gateExt');const fix=()=>{try{if(S.screen==='park')mkCard(document.querySelector('#screen>.park>.pgrid'))}catch(e){}};
 if(d&&d.get){Object.defineProperty(window,'__gateExt',{configurable:true,get(){fix();return d.get.call(window)},set(v){d.set&&d.set.call(window,v)}})}
 else{let X=window.__gateExt;Object.defineProperty(window,'__gateExt',{configurable:true,get(){fix();return X},set(v){X=v}})}}catch(e){console.log('h29 ext',e)}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkCard(document.querySelector('#screen>.park>.pgrid')||document.querySelector('.pgrid'))}catch(e){console.log('park h29',e)}return r}}
try{PARKS.push('home29')}catch(e){}
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="home29"]');if(!c)return;
 e.stopImmediatePropagation();e.preventDefault();try{hush()}catch(_){}H29.last=null;S.from='park';SX('pop');go('home29')}catch(_){}},true);
/* ---------- 樣式 ---------- */
{const st=document.createElement('style');st.id='h29css';st.textContent=`
.h29{position:absolute;inset:0;display:flex;flex-direction:column;gap:6px;padding:0 6px 8px;box-sizing:border-box}
.h29vp{position:relative;flex:1;min-height:0;overflow:hidden;border-radius:22px;background:#FFE9F0;box-shadow:0 6px 20px rgba(40,20,80,.25);touch-action:manipulation}
.h29w{position:absolute;left:0;top:0;will-change:transform}
.h29w>svg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.h29hits{position:absolute;inset:0;pointer-events:none}
.h29hit{position:absolute;pointer-events:auto;background:none;border:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:24px}
.h29hit .nm{position:absolute;left:50%;top:-8px;transform:translateX(-50%);white-space:nowrap;font-size:max(16px,calc(var(--k)*26px));font-weight:900;color:#5A2E7A;background:rgba(255,255,255,.92);padding:3px 14px;border-radius:999px;box-shadow:0 3px 8px rgba(80,40,120,.2)}
.h29hit .lki{display:inline-block;width:1em;height:1em;margin-left:4px;vertical-align:-2px}.h29hit .lki svg{width:100%;height:100%}
.h29hit.lk .nm{color:#8A7A9A}
.h29.tall .h29hit[data-k="farm"] .nm{top:auto;bottom:-4px;left:22%}
.pcard[data-k="home29"]{order:-1!important}
.h29hit.shake{animation:h29sh .4s}
@keyframes h29sh{20%{transform:translateX(-6px)}60%{transform:translateX(6px)}}
.h29hero,.h29pet{position:absolute;left:0;pointer-events:none;will-change:transform}
.h29hero>svg,.h29pet>svg{width:100%;height:100%;display:block;overflow:visible}
.h29hero.walk>svg{animation:h29bob .32s ease-in-out infinite alternate;transform-origin:50% 100%}
@keyframes h29bob{0%{transform:translateY(0) rotate(-2deg)}100%{transform:translateY(-6px) rotate(2deg)}}
.h29go{position:absolute;top:50%;margin-top:-34px;min-width:64px;height:68px;border:0;border-radius:34px;background:linear-gradient(#7FD06A,#3FA24A);color:#fff;font-weight:900;font-size:18px;display:flex;align-items:center;gap:2px;padding:0 10px;box-shadow:0 4px 10px rgba(30,80,30,.3);cursor:pointer}
.h29go svg{width:26px;height:26px}.h29gor{right:8px}.h29gol{left:8px;display:none;background:linear-gradient(#FF9EC8,#E86FA6)}
.h29.yard .h29gor{display:none}.h29.yard .h29gol{display:flex}
.h29dr .h29leaf{transition:transform .45s ease;transform-box:fill-box;transform-origin:0% 50%}
.h29dr.open .h29leaf{transform:skewY(-6deg) scaleX(.22)}
.h29pig{animation:h29pb 2.6s ease-in-out infinite}
@keyframes h29pb{50%{transform:translateY(-6px)}}
.h29coin{animation:h29cn 2.6s ease-in-out infinite}@keyframes h29cn{0%,100%{transform:translateY(0);opacity:1}50%{transform:translateY(16px);opacity:.3}}
.h29blink{animation:h29bl 4s infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes h29bl{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
.h29sway{animation:h29sw 3.2s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes h29sw{0%{transform:rotate(-3deg)}100%{transform:rotate(3deg)}}
.h29cl{animation:h29c 14s ease-in-out infinite alternate}@keyframes h29c{0%{transform:translateX(-30px)}100%{transform:translateX(40px)}}
.h29glow{animation:h29g 3s ease-in-out infinite alternate}@keyframes h29g{0%{opacity:.25}100%{opacity:.6}}
.h29tw{animation:h29t 2.2s ease-in-out infinite alternate}@keyframes h29t{0%{opacity:.2}100%{opacity:1}}
.h29bf{animation:h29f 9s ease-in-out infinite alternate}.h29bf2{animation-duration:11s;animation-direction:alternate-reverse}
@keyframes h29f{0%{transform:translate(0,0)}25%{transform:translate(80px,-40px)}50%{transform:translate(160px,10px)}75%{transform:translate(60px,50px)}100%{transform:translate(-60px,-20px)}}
.h29wg{animation:h29wf .25s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes h29wf{0%{transform:scaleY(1)}100%{transform:scaleY(.35)}}
.h29bird{animation:h29bd 22s linear infinite}@keyframes h29bd{0%{transform:translate(-200px,0)}100%{transform:translate(1200px,-40px)}}
body.lite .h29 *,body.lite .h29 *::before{animation:none!important}
@media (prefers-reduced-motion:reduce){.h29 *{animation:none!important;transition:none!important}}
.h29cab{position:absolute;inset:0;z-index:30;background:rgba(30,16,60,.55);display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box}
.h29cabp{width:min(960px,100%);max-height:100%;display:flex;flex-direction:column;gap:10px;background:linear-gradient(#4A2F8A,#33206A);border-radius:28px;padding:14px;box-sizing:border-box;box-shadow:0 10px 30px rgba(0,0,0,.35);color:#fff}
.h29cabh{display:flex;align-items:center;justify-content:center;position:relative;min-height:52px}.h29cabh b{font-size:26px;letter-spacing:2px}
.h29x{position:absolute;right:0;top:0;width:52px;height:52px;border-radius:50%;border:0;background:#fff;color:#5A3E9A;font-size:24px;font-weight:900;cursor:pointer}
.h29tabs{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;flex:0 0 auto;-webkit-overflow-scrolling:touch}
.h29tab{position:relative;flex:0 0 auto;width:84px;min-height:86px;border:3px solid transparent;border-radius:20px;background:#fff;color:#5A3E9A;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding:4px}
.h29tab .ti{width:46px;height:46px;border-radius:50%;background:var(--c);display:block}.h29tab .ti svg{width:100%;height:100%}
.h29tab .tn{font-size:16px;font-weight:900}.h29tab.on{border-color:#FFD84A;box-shadow:0 0 0 3px rgba(255,216,74,.4)}
.h29tab .tc{position:absolute;right:4px;top:4px;min-width:22px;height:22px;border-radius:11px;background:#7C5CD6;color:#fff;font-size:14px;font-style:normal;font-weight:900;line-height:22px}
.h29tab .tf{position:absolute;left:6px;top:6px;width:14px;height:14px;border-radius:50%;background:#FF5F8F}
.h29shelf{flex:1;min-height:150px;overflow-y:auto;background:linear-gradient(#FFF6E6,#FFE8CC);border-radius:20px;padding:12px;box-sizing:border-box}
.h29grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:12px}
.h29it{position:relative;border:0;background:#fff;border-radius:18px;padding:8px 6px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;box-shadow:0 4px 0 #E8C49A}
.h29it .pic{width:92px;height:92px;display:block}.h29it .pic svg{width:100%;height:100%}.h29it .pic.gi,.h29bigc .pic.gi{background:var(--c);border-radius:50%}
.h29it .nm{font-size:16px;font-weight:800;color:#5A3E5E;text-align:center;line-height:1.2}
.h29it .nw{position:absolute;right:-4px;top:-6px;background:#FF5F8F;color:#fff;font-style:normal;font-weight:900;font-size:15px;border-radius:12px;padding:2px 8px}
.h29empty{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:14px;padding:16px;color:#8A6A5A}
.h29sil{width:90px;height:90px;border-radius:20px;border:3px dashed #E0BC90;display:flex;align-items:center;justify-content:center;opacity:.5}.h29sil svg{width:60px;height:60px;filter:grayscale(1)}
.h29empty p{width:100%;text-align:center;font-size:20px;font-weight:800;margin:4px}
.h29big{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(30,16,60,.6)}
.h29bigc{background:#FFF8EC;border-radius:28px;padding:18px 22px;display:flex;flex-direction:column;align-items:center;gap:10px;max-width:92%}
.h29bigc .pic{width:min(56vh,62vw,420px);height:min(56vh,62vw,420px);display:block}.h29bigc .pic svg{width:100%;height:100%}
.h29bigc b{font-size:26px;color:#5A3E5E}.h29bigc .h29ok{min-width:120px;min-height:52px;font-size:20px}
@media (max-width:600px){.h29tabs{flex-wrap:wrap;justify-content:center;overflow-x:visible}.h29tab{width:72px;min-height:78px}.h29tab .ti{width:40px;height:40px}.h29grid{grid-template-columns:repeat(auto-fill,minmax(100px,1fr))}.h29it .pic{width:78px;height:78px}.h29cabh b{font-size:22px}}
@media (max-height:430px){.h29cabp{padding:8px;gap:6px}.h29tab{min-height:64px}.h29tab .ti{width:34px;height:34px}.h29go{height:56px;margin-top:-28px}}
`;document.head.appendChild(st)}
}catch(e){console.log('n29e home',e)}}).toString()+')()')})();
/* 第三段：連起來時一起提升畫面（農場、存錢小豬、手作小工坊）、iPhone 直放浴室下方空白、首頁家長專區字 16px。只加圖層和 CSS，不改原本的按鈕和流程。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
let U=0;const uid=p=>'h29l'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
const bfly=(x,y,c,cl)=>`<g class="${cl||'h29bf'}"><g transform="translate(${x} ${y})"><path class="h29wg" d="M0 0 q-13 -15 -16 -3 q3 10 16 3Z M0 0 q13 -15 16 -3 q-3 10 -16 3Z" fill="${c}"/><ellipse cx="0" cy="0" rx="2" ry="6" fill="#7A4A6A"/></g></g>`;
const bee=(x,y,cl)=>`<g class="${cl}"><g transform="translate(${x} ${y})"><ellipse class="h29wg" cx="-3" cy="-9" rx="6" ry="8" fill="#FFFFFF" opacity=".85"/><ellipse class="h29wg" cx="5" cy="-9" rx="6" ry="8" fill="#FFFFFF" opacity=".85"/><ellipse cx="0" cy="0" rx="11" ry="9" fill="#FFD84A"/><path d="M-3 -8 v16 M4 -8 v16" stroke="#7A5A3A" stroke-width="3"/><circle cx="7" cy="-2" r="1.6" fill="#3A2A3A"/></g></g>`;
const cloud=(x,y,s,d)=>`<g class="h29cl" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 16 q0 -26 26 -24 q8 -26 38 -20 q22 -20 44 2 q26 0 24 26Z" fill="#FFFFFF" opacity=".95"/></g></g>`;
const fl=(x,y,c,d)=>`<g class="h29sway" style="animation-delay:${d}s"><path d="M${x} ${y} v-22" stroke="#4FA84F" stroke-width="3.4"/><path d="M${x} ${y-10} q-10 -2 -12 -10 q9 0 12 10Z" fill="#6FCB6A"/>${[0,72,144,216,288].map(a=>`<circle cx="${x+6*Math.cos(a*Math.PI/180)}" cy="${y-26+6*Math.sin(a*Math.PI/180)}" r="5" fill="${c}"/>`).join('')}<circle cx="${x}" cy="${y-26}" r="3.6" fill="#FFB13A"/></g>`;
function farmLife(night){let s='';
 if(!night){s+=cloud(160,60,1,0)+cloud(560,40,.8,-6)+cloud(380,90,.6,-3);
  s+=bfly(250,190,'#FF8FC8')+bfly(600,160,'#FFD84A','h29bf h29bf2')+bee(470,130,'h29bee')+bee(320,240,'h29bee h29bee2');
  s+=`<g class="h29bird"><g transform="translate(0 70)"><path d="M-14 0 q7 -9 14 0 q7 -9 14 0" stroke="#7A6A9A" stroke-width="3.4" fill="none" stroke-linecap="round"/></g></g>`}
 else{for(let i=0;i<7;i++)s+=`<circle class="h29ff" style="animation-delay:${-i*.7}s" cx="${120+i*95}" cy="${170+(i%3)*50}" r="4" fill="#FFF6A0"/>`}
 const cs=['#FF8FB8','#FFFFFF','#FFD84A','#C7A2FF','#FF7F7F'];
 for(let i=0;i<8;i++)s+=fl(150+i*22+(i%2)*6,392-(i%2)*6,cs[i%5],-i*.4);
 for(let i=0;i<8;i++)s+=fl(500+i*22+(i%2)*6,392-(i%2)*6,cs[(i+2)%5],-i*.35);
 return `<svg class="h29life" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`}
const _fm=SCREENS.farm;if(typeof _fm==='function')SCREENS.farm=function(){const r=_fm.apply(this,arguments);
 try{const sc=document.querySelector('#screen .farm .fmscene');if(sc&&!sc.querySelector('.h29life')){const bg=sc.querySelector('svg.bg');const night=!!document.querySelector('#screen .farm.night');
  bg.insertAdjacentHTML('afterend',farmLife(night));document.querySelector('#screen .farm').classList.add('h29up')}}catch(e){console.log('h29 farm',e)}return r};
/* 手作小工坊：牆面加亮、加細節（窗戶、彩旗、架子上的色紙和蠟筆、會飄的紙蝴蝶） */
function craftDeco(){const u=uid('c');return `<svg class="h29cdeco" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FDCFF"/><stop offset="1" stop-color="#E2F6FF"/></linearGradient></defs>
 <path d="M0 18 Q100 50 200 18 Q300 50 400 18 Q500 50 600 18 Q700 50 800 18" stroke="#E8B07A" stroke-width="3" fill="none"/>
 ${Array.from({length:16},(_,i)=>{const x=25+i*50,y=18+(i%2?14:10)+((i*50)%200<100?8:0);return `<path class="h29sway" style="animation-delay:${-i*.3}s" d="M${x-12} ${y+8} L${x+12} ${y+8} L${x} ${y+34}Z" fill="${['#FF8FB8','#FFD84A','#7FD0FF','#8BE09A','#C7A2FF'][i%5]}"/>`}).join('')}
 <g transform="translate(64 120)"><rect x="0" y="0" width="120" height="140" rx="16" fill="#FFFFFF"/><rect x="8" y="8" width="104" height="124" rx="10" fill="url(#${u}s)"/>${cloud(60,50,.5,0).replace('h29cl','h29cl')}<path d="M8 110 Q50 84 112 104 V132 H8Z" fill="#8ED87A"/><rect x="58" y="8" width="4" height="124" fill="#fff"/></g>
 <g transform="translate(610 300)"><rect x="0" y="0" width="160" height="12" rx="6" fill="#E8B07A"/>${['#FF6F91','#FFD84A','#7FC8FF','#8BE09A','#C7A2FF'].map((c,i)=>`<rect x="${10+i*28}" y="-40" width="22" height="40" rx="4" fill="${c}"/>`).join('')}</g>
 <g transform="translate(610 400)"><rect x="0" y="0" width="160" height="12" rx="6" fill="#E8B07A"/>${['#FF6F91','#FFB13A','#FFD84A','#6FCB6A','#5AA8E8','#A88BFF'].map((c,i)=>`<rect x="${12+i*24}" y="-34" width="12" height="34" rx="5" fill="${c}"/><path d="M${12+i*24} -34 l6 -12 l6 12Z" fill="${c}"/>`).join('')}</g>
 ${bfly(300,170,'#FF8FC8')}${bfly(520,130,'#7FD0FF','h29bf h29bf2')}
 </svg>`}
const _cr=SCREENS.craft23;if(typeof _cr==='function')SCREENS.craft23=function(){const r=_cr.apply(this,arguments);
 try{const c=document.querySelector('#screen .cr23');if(c&&!c.querySelector('.h29cdeco')){c.classList.add('h29up');c.insertAdjacentHTML('afterbegin',craftDeco())}}catch(e){console.log('h29 craft',e)}return r};
/* 浴室：iPhone 直放下方空白 → 浴室地板（踏墊、拖鞋、小盆栽、小鴨），舞台往下靠 */
function bathFloor(){const u=uid('b');return `<svg class="h29bfl" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8F0FF"/><stop offset="1" stop-color="#A8D8F5"/></linearGradient></defs>
 <path d="M0 40 Q200 20 400 40 V200 H0Z" fill="url(#${u}f)"/>${Array.from({length:9},(_,i)=>`<path d="M${i*50} 36 L${i*60-40} 200" stroke="#FFFFFF" stroke-width="2" opacity=".6"/>`).join('')}<path d="M0 110 H400" stroke="#FFFFFF" stroke-width="2" opacity=".5"/>
 <rect x="110" y="100" width="180" height="64" rx="32" fill="#FF9EC8"/><rect x="122" y="110" width="156" height="44" rx="22" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="6 6" opacity=".8"/>
 <g transform="translate(60 150)"><ellipse cx="0" cy="0" rx="16" ry="9" fill="#FFD84A"/><ellipse cx="26" cy="4" rx="16" ry="9" fill="#FFD84A"/><ellipse cx="-4" cy="-3" rx="8" ry="3" fill="#FFF6C0"/></g>
 <g transform="translate(345 150)"><path d="M-16 0 L-12 -30 L12 -30 L16 0Z" fill="#7FC8FF"/><g class="h29sway"><path d="M0 -30 q-22 -20 -16 -46 q12 14 16 46Z M0 -30 q22 -24 14 -50 q-14 18 -14 50Z" fill="#6FCB6A"/></g></g>
 <g class="h29duck" transform="translate(300 96)"><ellipse cx="0" cy="0" rx="20" ry="13" fill="#FFE04A"/><circle cx="12" cy="-12" r="10" fill="#FFE04A"/><path d="M20 -12 l10 3 l-10 4Z" fill="#FF9A3A"/><circle cx="14" cy="-15" r="2" fill="#3A2A3A"/><circle cx="14.6" cy="-15.6" r=".7" fill="#fff"/><ellipse cx="-4" cy="-2" rx="8" ry="4" fill="#FFF3A0"/></g>
 <circle class="h29tw" cx="90" cy="70" r="7" fill="#FFFFFF" opacity=".8"/><circle class="h29tw" style="animation-delay:-1s" cx="250" cy="60" r="5" fill="#FFFFFF" opacity=".8"/></svg>`}
const _bt=SCREENS.bath24;if(typeof _bt==='function')SCREENS.bath24=function(){const r=_bt.apply(this,arguments);
 try{const b=document.querySelector('#screen .bt24');if(b&&!b.querySelector('.h29bfl')){b.classList.add('h29up');b.insertAdjacentHTML('afterbegin',bathFloor())}}catch(e){console.log('h29 bath',e)}return r};
/* 存錢小豬：版面從表單改成三張彩色大卡、字少 */
const _pg=SCREENS.piggy5;if(typeof _pg==='function')SCREENS.piggy5=function(){const r=_pg.apply(this,arguments);
 try{const p=document.querySelector('#screen .pg5');if(p){p.classList.add('h29up');const l=p.querySelector('.pg5left');if(l&&!l.querySelector('.h29life'))l.insertAdjacentHTML('afterbegin',`<svg class="h29life" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[[60,80],[330,120],[90,300],[320,320],[200,40]].map(([x,y],i)=>`<path class="h29tw" style="animation-delay:${-i*.5}s" d="M${x} ${y-10} Q${x+2} ${y-2} ${x+10} ${y} Q${x+2} ${y+2} ${x} ${y+10} Q${x-2} ${y+2} ${x-10} ${y} Q${x-2} ${y-2} ${x} ${y-10}Z" fill="#FFF4A8"/>`).join('')}</svg>`)}}catch(e){console.log('h29 pig',e)}return r};
{const st=document.createElement('style');st.id='h29upcss';st.textContent=`
.farm.h29up .fmscene{flex:1 1 auto;height:auto;min-height:min(46vh,80vw)}
.farm.h29up .dq{flex:0 0 auto;padding:6px 0 4px}
.farm.h29up .fmme{width:min(25%,210px)}@media (max-width:600px){.farm.h29up .fmme{width:32%}.farm.h29up .fmhelp{width:24%}}
.farm.h29up .fmhelp{width:min(19%,150px)}
.h29life{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.h29ff{animation:h29ffa 3s ease-in-out infinite alternate}@keyframes h29ffa{0%{opacity:.15;transform:translate(0,0)}100%{opacity:1;transform:translate(14px,-18px)}}
.h29bee{animation:h29be 7s ease-in-out infinite alternate}.h29bee2{animation-duration:9s;animation-direction:alternate-reverse}
@keyframes h29be{0%{transform:translate(0,0)}33%{transform:translate(60px,-30px)}66%{transform:translate(120px,10px)}100%{transform:translate(30px,40px)}}
.cr23.h29up{background:linear-gradient(#FFF3F8,#FFE6D6)}
.cr23.h29up>.h29cdeco{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;border-radius:inherit}
.cr23.h29up>*:not(.h29cdeco){position:relative;z-index:1}
.pg5.h29up .pg5left{position:relative}.pg5.h29up .pg5left>.h29life{z-index:0}.pg5.h29up .pg5left>*:not(.h29life){position:relative;z-index:1}
.pg5.h29up .pg5box,.pg5.h29up .pg5goal,.pg5.h29up .pg5tray{border-radius:26px!important;border:0!important;box-shadow:0 6px 0 rgba(60,30,90,.18)!important}
.pg5.h29up .pg5box{background:linear-gradient(#FFE4F0,#FFC4DC)!important}
.pg5.h29up .pg5goal{background:linear-gradient(#FFF6D0,#FFE08A)!important}
.pg5.h29up .pg5tray{background:linear-gradient(#E2F4FF,#B8E2FF)!important}
@media (min-height:560px){.pg5.h29up .pg5tot b{font-size:clamp(34px,5vw,52px)!important}}
.pg5.h29up .pg5bh>b,.pg5.h29up .pg5e{display:none!important}
.pg5.h29up .pg5pig svg{filter:drop-shadow(0 8px 0 rgba(120,40,90,.15))}
.h29bfl{display:none}
@media (orientation:portrait) and (max-width:600px){
 .bt24.h29up>.h29bfl{display:block;position:absolute;left:0;right:0;bottom:0;width:100%;height:clamp(90px,19vh,170px);pointer-events:none}
 .bt24.h29up>:is(.bt24stage,.bt24tools){position:relative}
 .bt24.h29up.calm .h29duck{animation:none}}
.h29duck{animation:h29dk 2.4s ease-in-out infinite alternate}@keyframes h29dk{0%{transform:translate(300px,96px) rotate(-4deg)}100%{transform:translate(300px,92px) rotate(4deg)}}
body.lite .h29life *,body.lite .h29cdeco *,body.lite .h29bfl *{animation:none!important}
@media (prefers-reduced-motion:reduce){.h29life *,.h29cdeco *,.h29bfl *{animation:none!important}}
@media (orientation:landscape),(max-width:899px){.home2 .pzone{font-size:16px}}
`;document.head.appendChild(st)}
}catch(e){console.log('n29e up',e)}}).toString()+')()')})();
/* 第四段：寵物小屋、首頁的寵物會走來走去（位置用 CSS translate 屬性移動，不碰原本反應動畫用的 transform；走路、轉身交給 PET28.follow） */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const rnd=(a,b)=>a+Math.random()*(b-a);
const R=window.H29ROAM={list:[]};
function stopAll(){R.list.forEach(o=>{o.dead=1;clearTimeout(o.t)});R.list=[]}
/* el：要移動的元素；ref：範圍（畫面）元素；o.speed px/秒；o.max 最多離家多遠（px）；o.tap(el) 點牠時回傳目標 x（相對家的位置） */
function roam(el,ref,o){if(!el||!ref||el.__h29r)return;el.__h29r=1;const st={el,ref,x:0,dead:0,t:0,o};R.list.push(st);
 el.classList.add('h29roam');
 try{if(window.PET28&&PET28.follow)PET28.follow(el,{ref})}catch(e){}
 const alive=()=>!st.dead&&document.body.contains(el)&&!RM();
 const lim=()=>{const r=ref.getBoundingClientRect(),b=el.getBoundingClientRect();const home=b.left-st.x;const pad=Math.max(6,b.width*.05);
  let lo=r.left+pad-home,hi=r.right-pad-b.width-home;const m=o.max||r.width*.35;lo=Math.max(lo,-m);hi=Math.min(hi,m);if(o.lim)[lo,hi]=o.lim(lo,hi,b,r,home);if(hi<lo)hi=lo=0;return [lo,hi]};
 const move=(x,sp,cb)=>{const d=Math.abs(x-st.x);if(d<3){cb&&cb();return}const dur=d/(sp||o.speed||70);st.x=x;el.style.transition=`translate ${dur.toFixed(2)}s linear`;el.style.translate=`${x.toFixed(1)}px 0`;
  clearTimeout(st.t);st.t=setTimeout(()=>{if(alive())cb&&cb()},dur*1000+60)};
 const next=()=>{if(!alive())return;clearTimeout(st.t);st.t=setTimeout(act,rnd(o.wait0||1800,o.wait1||4200))};
 function act(){if(!alive())return;if(document.querySelector('#screen .overlay, .overlay.on'))return next();const [lo,hi]=lim();const r=Math.random();
  if(r<.55){let x=rnd(lo,hi);if(Math.abs(x-st.x)<30)x=st.x+(x>st.x?1:-1)*rnd(30,60);x=Math.max(lo,Math.min(hi,x));move(x,0,next)}
  else if(r<.75){ // 嗅嗅：往前一點點、慢慢退回來
   const f=(Math.random()<.5?-1:1)*rnd(10,18),x0=st.x;const x=Math.max(lo,Math.min(hi,x0+f));move(x,18,()=>setTimeout(()=>{if(alive())move(x0,22,next)},700))}
  else if(r<.87&&o.look){try{o.look(el)}catch(e){}next()}
  else if(r<.95&&o.play){ // 玩一下：原地開心跳兩下（只上下移動）
   let n=0;const hop=()=>{if(!alive())return;if(n>=4){el.style.translate=`${st.x.toFixed(1)}px 0`;return next()}const up=n%2===0;n++;
    el.style.transition='translate .2s ease-out';el.style.translate=`${st.x.toFixed(1)}px ${up?-16:0}px`;st.t=setTimeout(hop,220)};hop()}
  else next()}           // 停下來坐好
 el.addEventListener('pointerdown',()=>{if(!alive()||!o.tap)return;try{const [lo,hi]=lim();let x=o.tap(el,st.x);if(x==null)return;x=Math.max(lo,Math.min(hi,x));move(x,(o.speed||70)*1.8,next)}catch(e){}},{passive:true});
 next()}
function petsIn(scope){return [...scope.querySelectorAll('svg.p8r,svg.g7pm')].filter(s=>!s.closest('button.btn2,.pside,.overlay,.pacts'))}
function pethouse(){const sc=document.querySelector('#screen .pscene')||document.querySelector('#screen .phouse');if(!sc)return;
 petsIn(sc).forEach(sv=>{let m=sv.parentElement;while(m&&m!==sc&&getComputedStyle(m).position==='static')m=m.parentElement;if(!m||m===sc||m.__h29r)return;
  roam(m,sc,{speed:85,play:1,max:sc.clientWidth*.38,tap:(el,x)=>{const r=sc.getBoundingClientRect(),b=el.getBoundingClientRect();const home=b.left-x;return (r.left+r.width/2-b.width/2)-home+rnd(-40,40)}})})}
function title(){const t=document.querySelector('#screen .title');if(!t)return;const pw=t.querySelector('.art .petw');const art=t.querySelector('.art');const pr=t.querySelector('.art .pr');if(!pw||!art)return;
 const prX=()=>{const b=pr&&pr.getBoundingClientRect();return b?b.left+b.width/2:null};
 roam(pw,art,{speed:45,wait0:2600,wait1:5200,
  lim:(lo,hi,b,r,home)=>{const w=b.width;return [Math.max(lo,-w*.45),Math.min(hi,w*.45)]},
  look:el=>{const c=prX();if(c==null||!window.PET28)return;const b=el.getBoundingClientRect();const sv=el.querySelector('svg.p8r');if(sv)PET28.face(sv,c<b.left+b.width/2?'L':'R')},
  tap:(el,x)=>{const c=prX();if(c==null)return null;const b=el.getBoundingClientRect();const mid=b.left+b.width/2;const want=c+(mid<c?-1:1)*b.width*.42;return x+(want-mid)}})}
const hookS=(k,f)=>{const o=SCREENS[k];if(typeof o!=='function')return;SCREENS[k]=function(){stopAll();const r=o.apply(this,arguments);setTimeout(()=>{try{if(S.screen===k)f()}catch(e){console.log('h29 roam',k,e)}},900);return r}};
hookS('pethouse',pethouse);hookS('title',title);
{const _go=go;go=function(){try{stopAll()}catch(e){}return _go.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent=`.h29roam{will-change:translate}`;document.head.appendChild(st)}
}catch(e){console.log('n29e roam',e)}}).toString()+')()')})();
