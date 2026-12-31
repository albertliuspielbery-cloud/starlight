/* ================= 2.9 小遊戲變化（一）：雨林盪藤蔓、小小攝影師、火箭飛行（n29b_games1.js） =================
 * 2026-12-05 星光工作室 Starlight Studio 原創，著作權與 IP 屬於星光工作室（圖由 Claude 用程式繪製）。
 * 說明檔：dev/ga29.txt。台詞：lines/GA29.tsv（還沒錄音前只出字幕，不走裝置語音）。
 * 一、雨林盪藤蔓（vine6）整個畫面換新：原本「照順序接香蕉」的玩法不變，加上
 *    拍子（藤蔓照鼓聲擺、小猴子落在拍子上）、畫面連續往前（四層背景跟著捲）、第五根後選路（樹上／河邊）、
 *    每局天氣不同（白天／下雨／晚上螢火蟲）、雨林朋友路過（巨嘴鳥、鸚鵡、蝴蝶、樹懶），最後坐小船過河。
 * 二、小小攝影師（photo8）：開始畫面換成明亮動物園、大圖示卡；動物會走動、吃東西、做「精彩動作」，遊客走來走去。
 * 三、火箭飛行（rocket26）：開始選單大圖示卡；路上會出小狀況（引擎冒煙、太陽能板歪、隕石擦過）要拿工具修好；每次降落的星球不同。
 * 收集品：KEEP29.add('jungle'|'photo'|'space', …)。動畫：只移動、旋轉輕晃、眨眼、淡入淡出，角色不做放大縮小；減少動態／lite 停掉。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
/*LINES*/
const T29={
"v_menu":"雨林盪藤蔓！要怎麼數呢？",
"v_beat":"聽鼓聲，咚、咚，跟著拍子盪過去！",
"v_fork":"要走哪一條路呢？樹上，還是河邊？",
"v_up":"走樹上！好多花和小鳥！",
"v_down":"走河邊！聽，有流水的聲音！",
"v_rain":"下雨了！雨林的雨，涼涼的！",
"v_night":"天黑了，螢火蟲出來了！",
"v_day":"太陽出來了，雨林好亮！",
"v_beatok":"好有節奏！",
"v_boat":"到河邊了！坐小船，划過河！",
"v_keep":"你得到一個雨林朋友貼紙！",
"f_toucan":"是巨嘴鳥！","f_parrot":"是鸚鵡！","f_butterfly":"是大藍蝶！","f_sloth":"是樹懶慢慢！","f_frog":"是小青蛙！","f_firefly":"是螢火蟲！"
};
/*END*/
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const P5=window.__P5||null;
const V6=window.__V6||{};const T6=V6.T||{};
const sayR=(p)=>{try{if(P5&&P5.sayR)return Promise.resolve(P5.sayR(p));}catch(e){}return Promise.resolve(false)};
function gems(key){try{if(P5&&typeof P5.gems==='function')return P5.gems(key)}catch(e){}const first=V2[key]!==today();V2[key]=today();try{save2()}catch(e){}const n=first?3:1;S.wallet+=n;save();try{renderBar()}catch(e){}sfx('gem');return n}
const keep=(cat,id,o)=>{try{return window.KEEP29&&KEEP29.add(cat,id,o)}catch(e){console.log('keep29',e);return ''}};
const hasK=(cat,id)=>{try{return !!(window.KEEP29&&KEEP29.has(cat,id))}catch(e){return false}};
let UID=0;const uid=p=>'g29'+p+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const N=v=>(+v).toFixed(1);
const rng=seed=>{let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const EYE='#3A2A5C';
const eye=(x,y,r=2.4)=>`<g class="g29blink" style="transform-origin:${N(x)}px ${N(y)}px"><ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(r)}" ry="${N(r*1.2)}" fill="${EYE}"/><circle cx="${N(x+r*.38)}" cy="${N(y-r*.45)}" r="${N(r*.42)}" fill="#fff"/></g>`;
const blush=(x,y,rx=3,ry=1.8)=>`<ellipse cx="${N(x)}" cy="${N(y)}" rx="${rx}" ry="${ry}" fill="#FF8FAB" opacity=".55"/>`;
const smile=(x,y,w=2.4)=>`<path d="M${N(x-w)} ${N(y)} Q${N(x)} ${N(y+w*.9)} ${N(x+w)} ${N(y)}" stroke="${EYE}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const shadowG=(rx=22)=>`<ellipse cx="50" cy="95" rx="${rx}" ry="3" fill="#3A2A5A" opacity=".16"/>`;

/* ---------- 雨林朋友（圓潤全身，viewBox 0 0 100 100，腳底 y≈94） ---------- */
const FR={
 toucan(){const u=uid('tc');return `<defs>${rg(u+'b','#4A4E7A','#2E3260')}${lg(u+'k','#FFD84D','#FF8A3A',1,0)}</defs>${shadowG(18)}
  <path d="M30 70 Q18 86 26 92 Q34 86 40 74Z" fill="#2E3260"/><ellipse cx="44" cy="62" rx="22" ry="26" fill="url(#${u}b)"/><ellipse cx="50" cy="66" rx="12" ry="16" fill="#FFF4D8"/>
  <path d="M40 90 v4 M50 90 v4" stroke="#FF9A5A" stroke-width="4" stroke-linecap="round"/>
  <circle cx="52" cy="40" r="16" fill="url(#${u}b)"/><ellipse cx="56" cy="44" rx="9" ry="8" fill="#FFF4D8"/>
  <path d="M62 34 Q94 32 92 46 Q80 52 62 48Z" fill="url(#${u}k)"/><path d="M64 36 Q84 35 88 40" stroke="#fff" stroke-width="2" opacity=".6" fill="none" stroke-linecap="round"/><path d="M90 42 Q92 46 88 48" stroke="#E2503A" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="56" cy="36" r="5.2" fill="#9FE07A"/>${eye(56,36,2.4)}${blush(52,46,3,1.6)}<ellipse cx="38" cy="58" rx="8" ry="13" fill="#3A3E6C" transform="rotate(14 38 58)"/><ellipse cx="38" cy="54" rx="3" ry="5" fill="#fff" opacity=".18"/>`},
 parrot(){const u=uid('pr');return `<defs>${rg(u+'b','#FF7A6A','#E2403A')}</defs>${shadowG(16)}
  <path d="M44 80 L38 98 L46 96 L50 82Z" fill="#3A8AE8"/><path d="M50 80 L52 98 L58 94 L54 80Z" fill="#FFD24D"/>
  <ellipse cx="50" cy="62" rx="19" ry="23" fill="url(#${u}b)"/><path d="M34 56 Q26 74 40 84 Q44 70 42 56Z" fill="#3A8AE8"/><path d="M34 62 Q32 72 38 78" stroke="#FFD24D" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M44 88 v6 M54 88 v6" stroke="#8A8AA8" stroke-width="3.4" stroke-linecap="round"/>
  <circle cx="52" cy="38" r="15" fill="url(#${u}b)"/><ellipse cx="58" cy="38" rx="7" ry="6" fill="#FFF4E8"/>${eye(58,37,2.2)}
  <path d="M64 40 Q74 42 68 52 Q64 48 62 44Z" fill="#FFE7A8"/><path d="M64 40 Q70 42 68 46" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/>${blush(52,46,3,1.6)}<circle cx="46" cy="30" r="3" fill="#fff" opacity=".35"/>`},
 butterfly(){const u=uid('bf');return `<defs>${lg(u+'w','#7AC8FF','#3A6AE8',1,1)}</defs>
  <g class="g29wing"><path d="M48 50 Q20 18 12 38 Q8 58 46 56Z" fill="url(#${u}w)"/><path d="M48 54 Q22 64 24 80 Q34 88 48 60Z" fill="url(#${u}w)"/><circle cx="24" cy="38" r="4" fill="#fff" opacity=".7"/><circle cx="30" cy="72" r="3" fill="#FFE27A"/></g>
  <g class="g29wing r"><path d="M52 50 Q80 18 88 38 Q92 58 54 56Z" fill="url(#${u}w)"/><path d="M52 54 Q78 64 76 80 Q66 88 52 60Z" fill="url(#${u}w)"/><circle cx="76" cy="38" r="4" fill="#fff" opacity=".7"/><circle cx="70" cy="72" r="3" fill="#FFE27A"/></g>
  <ellipse cx="50" cy="60" rx="5" ry="16" fill="#5A4A8A"/><circle cx="50" cy="42" r="7.5" fill="#6A5A9A"/>${eye(47.5,42,1.5)}${eye(52.5,42,1.5)}<path d="M48 36 Q44 26 40 26 M52 36 Q56 26 60 26" stroke="#6A5A9A" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="40" cy="26" r="2" fill="#FF8FAB"/><circle cx="60" cy="26" r="2" fill="#FF8FAB"/>`},
 firefly(){const u=uid('ff');return `<defs><radialGradient id="${u}g"><stop offset="0" stop-color="#FFF8A8"/><stop offset=".5" stop-color="#E8FF7A" stop-opacity=".6"/><stop offset="1" stop-color="#E8FF7A" stop-opacity="0"/></radialGradient></defs>
  <circle cx="50" cy="66" r="30" fill="url(#${u}g)"/><ellipse cx="38" cy="44" rx="12" ry="8" fill="#E8F4FF" opacity=".75" transform="rotate(-24 38 44)"/><ellipse cx="62" cy="44" rx="12" ry="8" fill="#E8F4FF" opacity=".75" transform="rotate(24 62 44)"/>
  <ellipse cx="50" cy="66" rx="12" ry="14" fill="#FFF07A"/><ellipse cx="50" cy="52" rx="11" ry="8" fill="#6A6AA8"/><circle cx="50" cy="40" r="10" fill="#7A7AB8"/>${eye(46,40,1.8)}${eye(54,40,1.8)}${blush(44,45,2,1.2)}${blush(56,45,2,1.2)}
  <path d="M46 31 Q42 22 38 22 M54 31 Q58 22 62 22" stroke="#7A7AB8" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="46" cy="62" r="2.4" fill="#fff" opacity=".8"/>`},
 chameleon(){const u=uid('ch');return `<defs>${rg(u+'b','#9AE07A','#4AB04A')}</defs>${shadowG(24)}
  <path d="M20 66 Q6 66 8 54 Q12 46 20 52 Q16 56 20 60" stroke="#5AC05A" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="46" cy="66" rx="26" ry="18" fill="url(#${u}b)"/><path d="M30 56 Q46 46 64 56" stroke="#C8F09A" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M34 80 v12 M56 80 v12" stroke="#4AB04A" stroke-width="6" stroke-linecap="round"/>
  <circle cx="72" cy="56" r="15" fill="url(#${u}b)"/><circle cx="74" cy="52" r="6.4" fill="#C8F09A"/>${eye(75,52,2.4)}${smile(78,62,3)}${blush(70,62,2.6,1.5)}<circle cx="44" cy="62" r="3" fill="#FFE27A" opacity=".7"/><circle cx="54" cy="70" r="2.4" fill="#7AD0FF" opacity=".7"/>`},
 boat(){const u=uid('bt');return `<defs>${lg(u+'w','#D89A5A','#A8683A')}</defs>
  <path d="M6 82 Q50 92 94 82" stroke="#7AD0FF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M10 60 L90 60 Q84 84 50 84 Q16 84 10 60Z" fill="url(#${u}w)"/><path d="M14 66 L86 66" stroke="#F0C080" stroke-width="2.4" opacity=".8"/><path d="M50 60 V22" stroke="#C08A50" stroke-width="3.4"/><path d="M52 24 L78 52 L52 52Z" fill="#FFF4E0"/><path d="M48 28 L28 52 L48 52Z" fill="#FFB8C8"/><circle cx="30" cy="72" r="3" fill="#fff" opacity=".4"/>`},
 bananas(){const u=uid('bn');return `<defs>${lg(u+'y','#FFE57A','#F5BE2A')}</defs>${shadowG(24)}
  ${[[-38,0],[-13,-3],[13,-3],[38,0]].map(([r,d],i)=>`<path transform="rotate(${r} 50 30)" d="M43 32 Q28 62 46 ${86+d} Q57 92 59 83 Q44 64 57 32Z" fill="url(#${u}y)"/><path transform="rotate(${r} 50 30)" d="M46 42 Q38 62 49 78" stroke="#fff" stroke-width="2.4" opacity=".55" fill="none" stroke-linecap="round"/><circle transform="rotate(${r} 50 30)" cx="52" cy="${86+d}" r="2.6" fill="#8A6A3A"/>`).join('')}
  <rect x="44" y="18" width="12" height="18" rx="5" fill="#8A6A3A"/><path d="M50 18 Q48 10 54 6" stroke="#6AA84A" stroke-width="4" fill="none" stroke-linecap="round"/>`},
 flower(){const u=uid('fl');return `<defs>${rg(u+'p','#FF9AB8','#F0507A')}</defs><path d="M50 60 Q48 80 50 96" stroke="#4AA04A" stroke-width="5" fill="none"/><path d="M50 82 Q30 72 26 84 Q38 92 50 86Z" fill="#5AB85A"/>
  ${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="26" rx="13" ry="20" fill="url(#${u}p)" transform="rotate(${a} 50 46)"/>`).join('')}<circle cx="50" cy="46" r="9" fill="#FFE27A"/><circle cx="47" cy="43" r="3" fill="#fff" opacity=".7"/><path d="M50 46 Q66 30 72 22" stroke="#FFD24D" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="72" cy="22" r="3" fill="#FFD24D"/>`}
};
const frSVG=(k,cls='')=>{let inner='';try{if(k==='sloth')inner=CH36.sloth.f();else if(k==='frog'&&window.G25BODY&&G25BODY.frog)return G25BODY.frog('stand');else inner=FR[k]?FR[k]():''}catch(e){}return `<svg viewBox="0 0 100 100" aria-hidden="true" class="${cls}">${inner}</svg>`};
const JUNGLE=[['toucan','巨嘴鳥'],['parrot','鸚鵡'],['butterfly','大藍蝶'],['sloth','樹懶'],['frog','小青蛙'],['firefly','螢火蟲'],['chameleon','變色龍'],['flower','雨林大紅花'],['bananas','一串香蕉'],['boat','小木船']];
window.GA29ART={FR,frSVG,JUNGLE};

/* ---------- 雨林背景：四層，照種子畫，可以一直往右接 ---------- */
const PAL={
 day:{sky:['#9FE3F5','#E6FFF0'],far:['#A8DDB0','#C6EBC0'],trunk:['#A8754A','#7E5434'],leaf:['#56B85E','#7ACB6A','#3FA052','#8AD872'],front:['#2F9A50','#47B060','#5CC070'],ground:'#7CC860',water:['#7AD4F0','#4AB0E0']},
 rain:{sky:['#B6CFDC','#E2EEF0'],far:['#A2C8B4','#BCD8C6'],trunk:['#93704E','#6E5038'],leaf:['#4EA868','#6ABA78','#3A9258','#7CC888'],front:['#2E8A54','#3E9C62','#52AE70'],ground:'#6CB46A',water:['#88C8DC','#5AA4C8']},
 night:{sky:['#3A4A8E','#6A7AC0'],far:['#5A78A8','#6A88B4'],trunk:['#7A5E7A','#5E4A68'],leaf:['#3E8A80','#4E9A88','#367A78','#5AAA94'],front:['#2E6A66','#3A7A72','#468A7C'],ground:'#3E7A62',water:['#3A6AA8','#2A4E88']}};
function farTile(p,sd){const r=rng(sd),u=uid('f');let s=`<defs>${lg(u+'h',p.far[1],p.far[0])}</defs>`;
 s+=`<path d="M0 300 Q100 ${230+r()*40} 200 ${260+r()*30} T400 280 V450 H0Z" fill="url(#${u}h)" opacity=".9"/>`;
 for(let i=0;i<6;i++){const x=r()*400,y=190+r()*90,R=34+r()*34;s+=`<rect x="${N(x-4)}" y="${N(y)}" width="8" height="${N(450-y)}" fill="${p.far[0]}" opacity=".7"/><circle cx="${N(x)}" cy="${N(y)}" r="${N(R)}" fill="${i%2?p.far[0]:p.far[1]}"/><circle cx="${N(x-R*.3)}" cy="${N(y-R*.35)}" r="${N(R*.35)}" fill="#fff" opacity=".12"/>`}
 return s}
function leaf(x,y,sz,rot,c,vein){return `<g transform="translate(${N(x)} ${N(y)}) rotate(${N(rot)})"><path d="M0 0 Q${N(sz*.5)} ${N(-sz*.36)} ${N(sz)} 0 Q${N(sz*.5)} ${N(sz*.36)} 0 0Z" fill="${c}"/>${vein?`<path d="M${N(sz*.1)} 0 L${N(sz*.85)} 0" stroke="${vein}" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>`:''}</g>`}
function hib(x,y,s,c){return `<g transform="translate(${N(x)} ${N(y)})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="${N(-s*.55)}" rx="${N(s*.38)}" ry="${N(s*.55)}" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="${N(s*.22)}" fill="#FFE27A"/></g>`}
function midTile(p,sd,route,night){const r=rng(sd),u=uid('m');let s=`<defs>${lg(u+'t',p.trunk[0],p.trunk[1],1,0)}</defs>`;
 const nT=1+Math.floor(r()*2);
 for(let i=0;i<nT;i++){const x=60+r()*280+(i?120:0),w=24+r()*16;const cy=90+r()*40;
  s+=`<path d="M${N(x-w/2)} 450 Q${N(x-w/2+6)} 300 ${N(x-w/3)} ${N(cy)} H${N(x+w/3)} Q${N(x+w/2-4)} 300 ${N(x+w/2)} 450Z" fill="url(#${u}t)"/><path d="M${N(x-w/6)} 420 Q${N(x-w/8)} 300 ${N(x-w/8)} ${N(cy+30)}" stroke="#fff" stroke-width="3" opacity=".14" fill="none"/>`;
  s+=`<path d="M${N(x)} ${N(cy+120)} Q${N(x+40)} ${N(cy+90)} ${N(x+70)} ${N(cy+100)}" stroke="${p.trunk[1]}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  for(let j=0;j<6;j++){const a=j/6*Math.PI*2,R=50+r()*30;s+=`<circle cx="${N(x+Math.cos(a)*R*.9)}" cy="${N(cy+Math.sin(a)*R*.5-10)}" r="${N(36+r()*22)}" fill="${p.leaf[j%p.leaf.length]}"/>`}
  s+=`<circle cx="${N(x-20)}" cy="${N(cy-40)}" r="18" fill="#fff" opacity=".12"/>`;
  for(let j=0;j<2;j++){const lx=x-50+r()*100,ly=cy+20,len=120+r()*140;s+=`<path d="M${N(lx)} ${N(ly)} q${N(8+r()*10)} ${N(len/2)} 0 ${N(len)}" stroke="${p.leaf[2]}" stroke-width="3" fill="none"/>`;for(let k=1;k<5;k++)s+=leaf(lx+(k%2?4:-4),ly+len*k/5,12,k%2?20:160,p.leaf[1])}
  if(route==='up'||r()<.5)for(let k=0;k<3;k++)s+=hib(x-60+r()*120,cy-30+r()*70,9+r()*4,pick(night?['#C87AB8','#E88AA8']:['#FF7A9A','#FF9A5A','#FF6AA8','#FFC24D']))}
 for(let i=0;i<5;i++){const x=r()*400;s+=`<ellipse cx="${N(x)}" cy="${N(436+r()*10)}" rx="${N(40+r()*30)}" ry="${N(26+r()*10)}" fill="${p.leaf[i%3]}"/>`}
 if(route==='down'){s+=`<path d="M0 404 Q100 396 200 404 T400 404 V450 H0Z" fill="${p.water[0]}"/><path d="M0 420 Q100 414 200 420 T400 420 V450 H0Z" fill="${p.water[1]}" opacity=".7"/><path d="M${N(40+r()*80)} 412 h30 M${N(220+r()*80)} 428 h40" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
  for(let i=0;i<3;i++)s+=`<g transform="translate(${N(r()*380)} ${N(392+r()*8)})"><ellipse rx="16" ry="5" fill="#5AB85A"/><circle cx="3" cy="-2" r="2.4" fill="${p.leaf[3]}"/></g>`}
 if(route==='up'){for(let i=0;i<2;i++){const x=40+r()*320,y=40+r()*60;s+=`<path d="M${N(x)} ${N(y)} q6 -6 12 0 q6 -6 12 0" stroke="${night?'#9AA8D8':'#5A6A9A'}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}}
 return s}
function frontTile(p,sd,last){const r=rng(sd),u=uid('fr');let s='';
 for(let i=0;i<4;i++){const x=r()*400;s+=leaf(x,-6,60+r()*50,60+r()*60,p.front[i%3],'#fff')}
 s+=`<path d="M0 450 V${N(418+r()*8)} Q100 ${N(404+r()*12)} 200 ${N(414+r()*8)} T400 ${N(416+r()*6)} V450Z" fill="${p.ground}"/>`;
 for(let i=0;i<5;i++){const x=r()*400,y=448;const sz=70+r()*60;s+=leaf(x,y,sz,-60-r()*70,p.front[i%3],'#fff')}
 if(r()<.4){const x=40+r()*320;s+=`<g transform="translate(${N(x)} 428)"><rect x="-3" y="-4" width="6" height="12" rx="3" fill="#FFF4E0"/><path d="M-10 -2 Q0 -16 10 -2Z" fill="#FF7A6A"/><circle cx="-3" cy="-8" r="1.8" fill="#fff"/></g>`}
 return s}
const TW=400,TH=450;
function tileSVG(inner,cls){return `<svg class="${cls||''}" viewBox="0 0 ${TW} ${TH}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`}

/* ---------- 香蕉、藤蔓 ---------- */
const BANA=()=>{const u=uid('ba');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u,'#FFE57A','#F2B828')}</defs><path d="M14 20 Q20 52 52 46 Q56 44 52 40 Q28 40 22 16 Q18 12 14 20Z" fill="url(#${u})"/><path d="M19 22 Q24 40 44 43" stroke="#fff" stroke-width="2.6" opacity=".6" fill="none" stroke-linecap="round"/><path d="M14 20 L12 14" stroke="#8A6A3A" stroke-width="3.4" stroke-linecap="round"/></svg>`};
const ROWB=()=>{const u=uid('rb');return `<svg viewBox="0 0 100 50" aria-hidden="true" class="vn29hull"><defs>${lg(u,'#D89A5A','#A8683A')}</defs><path d="M60 6 L92 40" stroke="#C08A50" stroke-width="4" stroke-linecap="round"/><ellipse cx="94" cy="42" rx="7" ry="3.4" fill="#C08A50"/><path d="M4 14 L96 14 Q88 44 50 44 Q12 44 4 14Z" fill="url(#${u})"/><path d="M10 21 L90 21" stroke="#F0C080" stroke-width="2.4" opacity=".8"/><circle cx="26" cy="30" r="3" fill="#fff" opacity=".4"/></svg>`};
const MKSVG=()=>{try{return `<svg viewBox="0 0 100 100" aria-hidden="true">${CH36.monkey.f()}</svg>`}catch(e){return frSVG('bananas')}};

/* ---------- 遊戲畫面 ---------- */
const DN={easy:'簡單',mid:'中等',hard:'高難度'};
function seqOf(diff){if(diff==='easy')return {step:1,start:1,rule:'v_r1'};if(diff==='mid')return {step:10,start:10,rule:'v_r10'};return S.chDone>=37?{step:2,start:2,rule:'v_r2'}:{step:10,start:10,rule:'v_r10'}}
function choices(diff,want,step){if(diff==='easy')return [want];const o=new Set([want]);const cand=(step===10?[want+10,want+20,want-10,want+5]:[want+2,want-2,want+4,want+1]).filter(v=>v>0&&v!==want);for(const c of shuffle(cand)){if(o.size>=3)break;o.add(c)}return shuffle([...o])}
const BEAT=600; // 一拍 0.6 秒（每分鐘 100 拍）
let vTok=0,VS={diff:null};
const cardIc=(nums,mk)=>`<svg viewBox="0 0 120 90" aria-hidden="true">${nums.map((n,i)=>`<g transform="translate(${8+i*36} ${i%2?20:8})"><path d="M18 0 V22" stroke="#4E8A2E" stroke-width="3"/><g transform="translate(0 16) scale(.56)">${BANA().replace(/<\/?svg[^>]*>/g,'')}</g><rect x="4" y="40" width="30" height="20" rx="10" fill="#fff"/><text x="19" y="55" text-anchor="middle" font-size="15" font-weight="700" fill="#6A3A1A">${n}</text></g>`).join('')}</svg>`;
SCREENS.vine6=function(){const tok=++vTok;const live=()=>tok===vTok&&S.screen==='vine6';const calm=RM();
 if(!VS.diff)VS.diff=DN[S.diff]?S.diff:'mid';
 const hard=S.chDone>=37?['2','4','6']:['10','20','30'];
 screen.innerHTML=`<div class="dball vn29${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="pback">回遊樂園</button><h2 class="gtitle">雨林盪藤蔓</h2><span class="phsp"></span></div>
  <div class="vn29st" id="vn29st"><div class="vn29sky"></div><div class="vn29sun"></div>
   <div class="vn29L far" id="vnL0"></div><div class="vn29L mid" id="vnL1"></div><div class="vn29fx" id="vn29fx"></div>
   <div class="vn29w" id="vn29w"></div><div class="vn29mk" id="vn29mk"><div class="vn29mkb">${MKSVG()}</div></div>
   <div class="vn29L front" id="vnL2"></div><div class="vn29wx" id="vn29wx"></div>
   <p class="vn29bub" id="vn29bub"></p><div class="vn29beat" id="vn29beat" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>
  <div class="vn29got ch5dots" id="vn29got"></div>
  <div class="ch5menu vn29menu" id="vn29menu"><div class="ch5mc">
   <div class="ch5mh"><span class="ch5mi">${art('i:vine6')}</span><div><b>雨林盪藤蔓</b><small>跟著鼓聲，照順序接香蕉！</small></div></div>
   <div class="vn29cards" id="vn29cards">
    <button class="ch5opt vn29card" data-v="easy" type="button">${cardIc(['1','2','3'])}<b>一個一個數</b></button>
    <button class="ch5opt vn29card" data-v="mid" type="button">${cardIc(['10','20','30'])}<b>十個十個數</b></button>
    <button class="ch5opt vn29card" data-v="hard" type="button">${cardIc(hard)}<b>${S.chDone>=37?'兩個兩個數':'看時機接'}</b></button></div>
  </div></div></div>`;
 const st=$('#vn29st'),wEl=$('#vn29w'),mk=$('#vn29mk'),bub=$('#vn29bub'),got=$('#vn29got'),fxEl=$('#vn29fx'),wx=$('#vn29wx');
 const Ls=[$('#vnL0'),$('#vnL1'),$('#vnL2')],FAC=[.18,.5,1.25];
 const later=(f,ms)=>setTimeout(()=>{if(live())f()},ms);
 const tell=(t,parts)=>{bub.textContent=t;bub.classList.add('on');return sayR(parts||[t])};
 let G=null,raf=0;
 const back=()=>{vTok++;cancelAnimationFrame(raf);G=null;hush();go('park')};$('#pback').onclick=back;
 const sel=()=>$$('#vn29cards .vn29card').forEach(b=>b.classList.toggle('sel',b.dataset.v===VS.diff));sel();
 $$('#vn29cards .vn29card').forEach(b=>b.onclick=()=>{VS.diff=b.dataset.v;sel();sfx('pop');hush();$('#vn29menu').style.display='none';start()});
 // 開始畫面就把雨林畫好（不要一片空白），天氣先決定
 let weather=pick(['day','day','rain','night']),route='mid';const seed0=Math.floor(Math.random()*1e6);
 function buildLayers(from){const p=PAL[weather];const W=st.clientWidth||800,tw=Math.max(120,(st.clientHeight||450)*TW/TH);const n=FAC.map(f=>Math.min(60,Math.ceil((8.4*W*f+W)/tw)+1));
  Ls.forEach((L,li)=>{let h='';for(let i=0;i<n[li];i++){const sd=seed0+li*1000+i;const rt=i>=from[li]?route:'mid';
   h+=li===0?tileSVG(farTile(p,sd)):li===1?tileSVG(midTile(p,sd,rt,weather==='night')):tileSVG(frontTile(p,sd))}L.innerHTML=h});
  st.dataset.w=weather}
 buildLayers([99,99,99]);
 // 天氣：雨、螢火蟲
 function weatherFx(){let h='';if(weather==='rain'&&!calm){for(let i=0;i<26;i++)h+=`<i class="rn" style="left:${(Math.random()*100).toFixed(1)}%;--d:${(.5+Math.random()*.4).toFixed(2)}s;--dl:${(-Math.random()).toFixed(2)}s"></i>`}
  if(weather==='night'){for(let i=0;i<16;i++)h+=`<i class="ffy" style="left:${(Math.random()*96).toFixed(1)}%;top:${(20+Math.random()*60).toFixed(1)}%;--d:${(2.4+Math.random()*2).toFixed(2)}s;--dl:${(-Math.random()*3).toFixed(2)}s"></i>`;h+=`<b class="moon"></b>`}
  if(weather==='day')h+=`<b class="beam b1"></b><b class="beam b2"></b>`;
  wx.innerHTML=h}
 weatherFx();
 // 鏡頭：cam 是畫面寬的倍數（往右走了幾個畫面寬）
 let cam=0;
 function setCam(c,dur){cam=c;const W=st.clientWidth;const tr=dur&&!calm?`transform ${dur}ms cubic-bezier(.45,.05,.4,1)`:'none';
  wEl.style.transition=tr;wEl.style.transform=`translateX(${(-c*100).toFixed(2)}%)`;
  Ls.forEach((L,i)=>{L.style.transition=tr;L.style.transform=`translateX(${(-c*W*FAC[i]).toFixed(1)}px)`})}
 addEventListener('resize',onRs);function onRs(){if(!live()){removeEventListener('resize',onRs);return}setCam(cam,0)}
 // 小猴子位置（畫面百分比）
 const setMk=(x,y,ms)=>{mk.style.transition=ms&&!calm?`left ${ms}ms ease-in-out, top ${ms}ms ease-in-out`:'none';mk.style.left=x+'%';mk.style.top=y+'%'};
 setMk(20,44,0);
 wEl.innerHTML=vineHTML(cam*100+20,null,'home');
 tell(T29.v_menu,[T29.v_menu]);
 function vineHTML(x,v,cls,i=0){return `<div class="vn29vine ${cls}" style="left:${x.toFixed(1)}%;--ph:${i}" ${v!=null?`data-v="${v}"`:''}><div class="vn29sw"><i class="vn29rope"></i>${[18,38,58].map((t,k)=>`<i class="vn29lf" style="top:${t}%;--r:${k%2?30:150}deg"></i>`).join('')}${v!=null?`<button class="vn29ban" type="button" aria-label="香蕉 ${v}">${BANA()}<b>${v}</b></button>`:''}</div></div>`}
 /* --- 拍子：鼓聲＋藤蔓照拍子擺 --- */
 let t0=0,lastBeat=-1;
 const MEL={day:[523,659,784,659,587,698,880,698],rain:[440,523,659,523,494,587,698,587],night:[392,494,587,494,440,523,659,523]};
 function drum(b){if(!G||G.done)return;try{if(b%2===0){tone(110,0,.22,'sine',.18);tone(70,0,.18,'sine',.12)}else tone(330,0,.06,'triangle',.05);const m=MEL[weather]||MEL.day;tone(m[b%8],0,.2,'triangle',.035)}catch(e){}
  const bt=$$('#vn29beat i');bt.forEach((x,j)=>x.classList.toggle('on',j===b%4));if(!calm){st.classList.add('bt');setTimeout(()=>st.classList.remove('bt'),170)}}
 function loop(ts){if(!live()){return}if(!t0)t0=ts;const el=ts-t0;const b=Math.floor(el/BEAT);if(b!==lastBeat){lastBeat=b;drum(b)}
  if(!calm){const ph=el/BEAT*Math.PI;  // 兩拍擺一次來回：拍子正好在最左、最右
   const amp=innerWidth<700?4.6:9;$$('.vn29vine .vn29sw',wEl).forEach(sw=>{const v=sw.parentNode;if(v.dataset.lock)return;const k=+v.style.getPropertyValue('--ph')||0;const a=amp*Math.cos(ph+k*.35);sw.style.transform=`rotate(${a.toFixed(2)}deg)`;v.classList.toggle('near',a>amp*.45)});
   const mb=mk.firstElementChild;if(mb&&!G.busy)mb.style.transform=`translateY(${(Math.abs(Math.sin(ph))*-5).toFixed(1)}px)`}
  raf=requestAnimationFrame(loop)}
 const nextBeatIn=()=>{if(calm||!t0)return 0;const el=performance.now()-t0;return BEAT-(el%BEAT)};
 const onBeat=()=>{if(!t0)return false;const el=performance.now()-t0,m=el%BEAT;return m<140||m>BEAT-140};
 /* --- 路過的雨林朋友 --- */
 function cameo(){if(!G||calm&&Math.random()<.5)return;const ks=weather==='night'?['firefly','butterfly','sloth']:['toucan','parrot','butterfly','sloth','frog'];const k=pick(ks);
  const fly=['toucan','parrot','butterfly','firefly'].includes(k);const d=document.createElement('button');d.type='button';d.className='vn29cam '+(fly?'fly':k);d.dataset.k=k;d.setAttribute('aria-label',T29['f_'+k]||k);
  d.innerHTML=`<span class="vn29camb">${frSVG(k)}</span>`;d.style.top=fly?(12+Math.random()*22).toFixed(0)+'%':k==='sloth'?'-4%':'72%';
  if(!fly)d.style.left=(55+Math.random()*30).toFixed(0)+'%';fxEl.appendChild(d);G.seen.add(k);
  d.onclick=e=>{e.stopPropagation();sfx('pop');hush();tell(T29['f_'+k]||'');d.classList.add('hi')};
  setTimeout(()=>{try{d.remove()}catch(e){}},fly?9000:7000)}
 /* --- 一局 --- */
 function start(){const sq=seqOf(VS.diff);G={diff:VS.diff,step:sq.step,next:sq.start,n:0,total:10,miss:0,busy:false,timing:VS.diff==='hard'&&!calm,done:false,seen:new Set(),beatOK:0,forked:false};
  // 每局天氣重新抽（第一局用開始畫面那個）
  if(VS.played){weather=pick(['day','rain','night'].filter(w=>w!==weather).concat(['day']));route='mid';buildLayers([99,99,99]);weatherFx()}VS.played=1;
  setCam(0,0);cam=0;setMk(20,44,0);wEl.innerHTML=vineHTML(20,null,'home');fxEl.innerHTML='';
  got.innerHTML=Array.from({length:G.total},()=>'<i></i>').join('');
  const wl=weather==='rain'?T29.v_rain:weather==='night'?T29.v_night:T29.v_day;
  tell(T6[sq.rule]||'',[T6.v_hi,T6[sq.rule]]).then(()=>{if(live()&&G){tell(wl);sayR([T29.v_beat])}});
  t0=0;lastBeat=-1;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
  later(round,calm?200:900);later(cameo,4200)}
 function round(){if(!live()||!G)return;G.miss=0;G.busy=false;
  if(G.n===5&&!G.forked)return fork();
  const ch=choices(G.diff,G.next,G.step);st.dataset.next=G.next;const xs=ch.length===1?[58]:innerWidth<700?[42,61.5,81]:[48,68,88];
  const base=cam*100;wEl.insertAdjacentHTML('beforeend',ch.map((v,i)=>vineHTML(base+xs[i],v,'c in',i)).join(''));
  $$('.vn29vine.c.in',wEl).forEach(v=>{const b=$('.vn29ban',v);b.onclick=()=>tap(v);setTimeout(()=>v.classList.remove('in'),600)});
  if(G.n%3===2)later(cameo,1800)}
 function fork(){G.forked=true;G.busy=true;const base=cam*100;
  wEl.insertAdjacentHTML('beforeend',`<div class="vn29fork" style="left:${(base+60).toFixed(1)}%"><button class="vn29way up" data-r="up" type="button"><span>${frSVG('parrot')}</span><b>樹上</b></button><button class="vn29way down" data-r="down" type="button"><span>${frSVG('frog')}</span><b>河邊</b></button></div>`);
  tell(T29.v_fork);
  $$('.vn29way',wEl).forEach(b=>b.onclick=()=>{if(!G||!G.busy)return;sfx('pop');hush();route=b.dataset.r;const fk=$('.vn29fork',wEl);if(fk)fk.classList.add('out');later(()=>{if(fk)fk.remove()},500);
   // 選了路，前面（還沒看到的）背景換成那條路
   const W=st.clientWidth;const shown=Ls.map((L,i)=>{const sv=L.firstElementChild;const tw=sv?sv.getBoundingClientRect().width:W;return Math.ceil((cam*W*FAC[i]+W)/tw)+1});
   const p=PAL[weather];Ls.forEach((L,li)=>{if(li!==1)return;[...L.children].forEach((sv,i)=>{if(i>=shown[li])sv.innerHTML=midTile(p,seed0+li*1000+i,route,weather==='night')})});
   if(route==='down')st.classList.add('river');else st.classList.add('canopy');
   tell(route==='up'?T29.v_up:T29.v_down);G.busy=false;later(round,calm?100:700)})}
 const posOf=v=>{const R=st.getBoundingClientRect(),b=$('.vn29ban',v).getBoundingClientRect();return {x:(b.left+b.width/2-R.left)/R.width*100,y:(b.top-R.top)/R.height*100}};
 function tap(v){if(!G||G.busy||!live())return;hush();const val=+v.dataset.v;const p=posOf(v);
  if(G.timing&&!v.classList.contains('near')){G.busy=true;swingTry(p,()=>{G.busy=false;tell(T6.v_miss||'')});return}
  if(val!==G.next){G.busy=true;G.miss++;sfx('wrong');swingTry(p,()=>{G.busy=false;tell(T6.v_oops||'');if(G.miss>=2){v.parentNode&&$$('.vn29vine.c',wEl).forEach(x=>{if(+x.dataset.v===G.next){x.classList.remove('hintglow');void x.offsetWidth;x.classList.add('hintglow')}})}});return}
  G.busy=true;const okBeat=onBeat();v.dataset.lock=1;sfx('pop');
  // 等下一拍出發，一拍盪過去，落在拍子上
  const wait=nextBeatIn();
  // 一個連續動作：小猴子在原地往前盪（兩拍），整個雨林同時往後捲（遠山慢、樹林中、近葉快），目標藤蔓剛好盪到手上
  later(()=>{const sw=$('.vn29sw',v);if(sw)sw.style.transform='';const vx=parseFloat(v.style.left)-cam*100;const dc=(vx-20)/100;const D=calm?60:BEAT*2;
   $$('.vn29vine',wEl).forEach(x=>{if(x!==v&&!x.classList.contains('home'))x.classList.add('out')});$$('.vn29vine.home',wEl).forEach(x=>x.classList.add('gone'));
   mk.classList.add('swing');setCam(cam+dc,calm?0:D);
   if(!calm&&mk.animate){mk.style.transition='none';mk.animate([{left:'20%',top:'44%'},{left:'25%',top:'60%',offset:.45},{left:'23%',top:'38%',offset:.8},{left:'20%',top:'44%'}],{duration:D,easing:'ease-in-out'})}
   setMk(20,44,0);if(okBeat&&!calm)beatFX();try{tone(220,0,.12,'sine',.08)}catch(e){}
   later(()=>land(v,val,okBeat),D)},calm?0:wait)}
 function beatFX(){try{tone(784,0,.16,'sine',.07);tone(1047,.09,.2,'sine',.07);tone(1568,.18,.22,'sine',.04)}catch(e){}
  const r=document.createElement('i');r.className='vn29ring';r.style.left=mk.style.left;r.style.top=(parseFloat(mk.style.top)+8)+'%';st.appendChild(r);setTimeout(()=>r.remove(),900);try{burstEl(mk,12)}catch(e){}}
 function land(v,val,okBeat){mk.classList.remove('swing');const bn=$('.vn29ban',v);if(bn)bn.classList.add('got');const cell=got.children[G.n];if(cell){cell.classList.add('on');cell.dataset.v=val}
  tone(560+G.n*40,0,.14,'triangle',.08);try{burstEl(v,10)}catch(_){}
  if(okBeat&&!calm){G.beatOK++;if(G.beatOK===2||G.beatOK===6){bub.textContent=T29.v_beatok;sayR([T29.v_beatok])}}
  sayR([String(val)]);G.n++;G.next+=G.step;
  later(()=>{$$('.vn29vine.out,.vn29vine.gone',wEl).forEach(x=>x.remove());v.classList.remove('c');v.classList.add('home');delete v.dataset.lock;if(bn)bn.remove()},500);
  if(G.n>=G.total){later(()=>boat(0),400);return}
  later(round,calm?150:350)}
 function swingTry(p,done){const x0=parseFloat(mk.style.left),y0=parseFloat(mk.style.top);setMk(x0+(p.x-x0)*.35,y0+8,380);
  later(()=>{setMk(x0,y0,380);later(done,380)},calm?50:420)}
 /* --- 最後：坐小船過河 --- */
 function boat(dc){G.done=true;cancelAnimationFrame(raf);$$('#vn29beat i').forEach(x=>x.classList.remove('on'));
  setCam(cam+dc,1000);setMk(20,44,1000);
  later(()=>{st.classList.add('end');const rv=document.createElement('div');rv.className='vn29river';rv.innerHTML=`<i class="wv w1"></i><i class="wv w2"></i><div class="vn29boat" id="vn29boat"><div class="vn29bmk">${MKSVG()}</div>${ROWB()}</div>`;st.appendChild(rv);
   tell(T29.v_boat);setMk(20,64,600);later(()=>{mk.style.visibility='hidden';const b=$('#vn29boat');if(b)b.classList.add('go');setCam(cam+1.2,calm?0:4200);try{tone(392,0,.2,'triangle',.06);tone(523,.25,.2,'triangle',.06)}catch(e){}},700);
   later(finish,calm?1400:4600)},1100)}
 async function finish(){if(!live())return;const n=gems('vine6Day');try{if(!calm)confetti()}catch(e){}
  // 收集品：這局看到的朋友優先，晚上給螢火蟲，最後坐的小船
  const order=[...(weather==='night'?['firefly']:[]),...G.seen,'boat','bananas','flower','chameleon',...JUNGLE.map(j=>j[0])];
  let k=order.find(x=>!hasK('jungle',x))||pick(JUNGLE)[0];const nm=(JUNGLE.find(j=>j[0]===k)||[k,k])[1];
  const r=keep('jungle',k,{name:nm,svg:frSVG(k)});
  const ov=overlay(screen,`<div class="card vn29end"><div class="vn29epic">${frSVG(k)}</div><h2>${T6.v_end||'全部接到了！'}</h2><p class="vn29enm">${r==='new'?'新的雨林朋友：':'雨林朋友：'}<b>${nm}</b>　${typeof gem==='function'?gem('#7FD8FF'):''}＋${n}</p>
   <div class="row"><button class="btn" id="vn29again" type="button">再玩一次</button><button class="btn2" id="vn29out" type="button">回遊樂園</button></div></div>`);
  ov.querySelector('#vn29again').onclick=()=>{sfx('pop');ov.remove();const rv=$('.vn29river',st);if(rv)rv.remove();st.classList.remove('end','river','canopy');mk.style.visibility='';$('#vn29menu').style.display=''};
  ov.querySelector('#vn29out').onclick=()=>{sfx('pop');ov.remove();back()};
  await tell(T6.v_end||'',[T6.v_end,n>=3?T6.gem3:T6.gem1]);if(live()&&r==='new')sayR([T29.v_keep])}
};
const css=`
.vn29{position:relative;display:flex;flex-direction:column;height:100%;gap:6px;box-sizing:border-box}
.vn29st{position:relative;flex:1;min-height:300px;border-radius:22px;overflow:hidden;margin:0 6px;box-shadow:0 4px 0 rgba(40,30,80,.18);background:#BFEAD8;touch-action:manipulation}
.vn29sky{position:absolute;inset:0;background:linear-gradient(#9FE3F5,#E6FFF0)}
.vn29st[data-w=rain] .vn29sky{background:linear-gradient(#B6CFDC,#E2EEF0)}
.vn29st[data-w=night] .vn29sky{background:linear-gradient(#34428A,#7A88C8)}
.vn29sun{position:absolute;right:8%;top:6%;width:13vmin;height:13vmin;border-radius:50%;background:radial-gradient(circle at 40% 40%,#FFFBE0,#FFE27A 60%,rgba(255,226,122,0) 72%)}
.vn29st[data-w=rain] .vn29sun{opacity:.35}.vn29st[data-w=night] .vn29sun{display:none}
.vn29L{position:absolute;left:0;top:0;bottom:0;display:flex;width:max-content;will-change:transform;pointer-events:none}
.vn29L svg{overflow:visible;height:100%;width:auto;aspect-ratio:${TW}/${TH};flex:none;display:block}
.vn29L.far{opacity:.95}.vn29L.front{z-index:4}
.vn29fx{position:absolute;inset:0;z-index:2;pointer-events:none}
.vn29w{position:absolute;inset:0;z-index:3;will-change:transform;pointer-events:none}
.vn29wx{position:absolute;inset:0;z-index:5;pointer-events:none;overflow:hidden}
.vn29wx .rn{position:absolute;top:-12%;width:2px;height:9%;border-radius:2px;background:linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.85));animation:vn29rain var(--d) linear infinite var(--dl)}
@keyframes vn29rain{to{transform:translate(-30px,130vh)}}
.vn29wx .ffy{position:absolute;width:9px;height:9px;border-radius:50%;background:#F4FF9A;box-shadow:0 0 12px 5px rgba(232,255,122,.65);animation:vn29ff var(--d) ease-in-out infinite alternate var(--dl)}
@keyframes vn29ff{0%{transform:translate(0,0);opacity:.25}50%{opacity:1}100%{transform:translate(26px,-22px);opacity:.4}}
.vn29wx .moon{position:absolute;right:9%;top:7%;width:11vmin;height:11vmin;border-radius:50%;background:radial-gradient(circle at 38% 38%,#FFFDF0,#F4EBC0);box-shadow:0 0 30px rgba(255,248,200,.5)}
.vn29wx .beam{position:absolute;top:-10%;width:14%;height:120%;background:linear-gradient(rgba(255,255,220,.35),rgba(255,255,220,0));transform:rotate(18deg);transform-origin:top}
.vn29wx .beam.b1{right:18%}.vn29wx .beam.b2{right:36%;width:8%;opacity:.7}
.vn29vine{position:absolute;top:-2%;width:clamp(70px,15vmin,112px);height:60%;margin-left:calc(clamp(70px,15vmin,112px)/-2);transition:opacity .5s;pointer-events:none}
.vn29vine.home{height:48%}
.vn29vine.in{animation:vn29in .55s backwards}
@keyframes vn29in{from{opacity:0;transform:translateY(-24px)}to{opacity:1;transform:none}}
.vn29vine.out,.vn29vine.gone{opacity:0}
.vn29sw{position:absolute;inset:0;transform-origin:50% 0}
.vn29rope{position:absolute;left:50%;top:0;bottom:16%;width:6px;margin-left:-3px;border-radius:3px;background:linear-gradient(90deg,#4E7A2A,#7AAE44,#4E7A2A)}
.vn29vine.home .vn29rope{bottom:0}
.vn29lf{position:absolute;left:50%;width:22px;height:12px;margin-left:-2px;border-radius:0 100% 0 100%;background:linear-gradient(#7ACB5A,#4EA040);transform:rotate(var(--r));transform-origin:0 50%}
.vn29ban{pointer-events:auto;position:absolute;left:-10%;right:-10%;bottom:0;height:36%;display:grid;place-items:center;cursor:pointer;border:0;background:none;padding:0;min-height:44px}
.vn29ban svg{width:76%;height:100%}
.vn29ban b{position:absolute;bottom:22%;left:50%;transform:translateX(-50%);min-width:2.1em;padding:0 6px;border-radius:999px;background:#FFFFFF;color:#6A3A1A;border:3px solid #FFB81C;font-size:clamp(18px,4.2vmin,26px);line-height:1.3}
.vn29vine.near .vn29ban{filter:drop-shadow(0 0 10px #FFF06A) drop-shadow(0 0 4px #FFFFFF)}
.vn29vine.hintglow .vn29ban{filter:drop-shadow(0 0 14px #FFE27A) drop-shadow(0 0 6px #fff)}
.vn29ban.got{opacity:0;transition:opacity .4s}
.vn29mk{position:absolute;width:clamp(76px,17vmin,124px);margin-left:calc(clamp(76px,17vmin,124px)/-2);z-index:3;pointer-events:none}
.vn29mk svg{width:100%;height:auto;display:block}.vn29mk.swing svg{transform:rotate(-14deg);transition:transform .25s}
.vn29bub{position:absolute;top:8px;left:50%;transform:translateX(-50%);max-width:86%;margin:0;padding:6px 14px;border-radius:16px;background:rgba(255,255,255,.94);color:#3A2A5A;font-size:clamp(16px,3.6vmin,21px);text-align:center;z-index:6;opacity:0;transition:opacity .3s}
.vn29bub.on{opacity:1}
.vn29st.bt .vn29vine.c .vn29ban b{box-shadow:0 0 0 3px #FFF3A8,0 0 14px #FFE27A}
.vn29ban b{transition:box-shadow .12s}
.vn29ring{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:5px solid #FFE27A;box-shadow:0 0 18px #FFF3A8;z-index:6;pointer-events:none;animation:vn29ring .8s ease-out forwards}
@keyframes vn29ring{from{transform:scale(.3);opacity:1}to{transform:scale(1.4);opacity:0}}
.vn29beat{position:absolute;right:12px;bottom:12px;z-index:6;display:flex;gap:6px}
.vn29beat i{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.45)}
.vn29beat i.on{background:#FFD24D;box-shadow:0 0 10px #FFE27A}
.vn29beat i:nth-child(odd).on{background:#FF8FAB;box-shadow:0 0 10px #FFB8C8}
.vn29cam{position:absolute;width:clamp(56px,11vmin,86px);height:clamp(56px,11vmin,86px);border:0;background:none;padding:0;pointer-events:auto;cursor:pointer}
.vn29cam svg{width:100%;height:100%}
.vn29cam.fly{left:105%;animation:vn29fly 8.5s linear forwards}
@keyframes vn29fly{0%{left:105%}100%{left:-20%}}
.vn29cam.fly .vn29camb{display:block;transform:scaleX(-1);animation:vn29bob .5s ease-in-out infinite alternate}
@keyframes vn29bob{to{translate:0 -8px}}
.vn29cam.sloth{animation:vn29down 7s ease-in-out forwards}
@keyframes vn29down{0%{translate:0 -110%}20%,80%{translate:0 0}100%{translate:0 -110%}}
.vn29cam.frog{animation:vn29peek 7s ease-in-out forwards}
@keyframes vn29peek{0%{translate:0 80%;opacity:0}15%,85%{translate:0 0;opacity:1}100%{translate:0 80%;opacity:0}}
.vn29cam.hi{filter:drop-shadow(0 0 10px #FFF3A8)}
.vn29fork{position:absolute;top:22%;display:flex;gap:16px;transform:translateX(-50%);pointer-events:auto;transition:opacity .4s;animation:vn29in .5s backwards}
.vn29fork.out{opacity:0}
.vn29way{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:130px;padding:10px 14px 12px;border:0;border-radius:24px;background:linear-gradient(#8ED46A,#4EA040);color:#fff;font-size:20px;box-shadow:0 4px 0 #2E7A2E,0 6px 14px rgba(0,0,0,.2);cursor:pointer}
.vn29way.down{background:linear-gradient(#7AD4F0,#3A9AD8);box-shadow:0 4px 0 #2A6AA8,0 6px 14px rgba(0,0,0,.2)}
.vn29way span{width:84px;height:84px;display:block}.vn29way span svg{width:100%;height:100%}
.vn29way b{text-shadow:0 1px 0 rgba(0,0,0,.2)}
.vn29river{position:absolute;left:0;right:0;bottom:0;height:34%;z-index:4;background:linear-gradient(#7AD4F0,#3A9AD8);border-top-left-radius:40% 20%;border-top-right-radius:40% 20%;animation:vn29riv .8s backwards}
@keyframes vn29riv{from{transform:translateY(100%)}}
.vn29river .wv{position:absolute;left:0;right:0;height:6px;border-radius:3px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.75) 0 40px,transparent 40px 90px);animation:vn29wv 2.4s linear infinite}
.vn29river .w1{top:30%}.vn29river .w2{top:62%;animation-duration:3.2s;opacity:.7}
@keyframes vn29wv{to{background-position:90px 0}}
.vn29boat{position:absolute;left:8%;top:-30%;width:clamp(110px,24vmin,180px);transition:left 3.8s ease-in-out}
.vn29boat>svg{width:100%;display:block}.vn29boat.go{left:70%}
.vn29bmk{position:absolute;left:26%;top:-62%;width:48%}.vn29hull{position:relative;width:100%;display:block}.vn29bmk svg{width:100%}
.vn29st.river::after{content:'';position:absolute;left:0;right:0;bottom:0;height:9%;z-index:4;pointer-events:none;background:repeating-linear-gradient(90deg,rgba(255,255,255,.7) 0 34px,transparent 34px 96px) 0 40%/auto 4px no-repeat,linear-gradient(#8ADCF4,#4AAEE0);border-top-left-radius:50% 30%;border-top-right-radius:50% 30%;animation:vn29wv2 3s linear infinite}
@keyframes vn29wv2{to{background-position:96px 40%,0 0}}
.vn29st[data-w=night].river::after{background:repeating-linear-gradient(90deg,rgba(255,255,255,.5) 0 34px,transparent 34px 96px) 0 40%/auto 4px no-repeat,linear-gradient(#6A9ADA,#3A6AB0)}
.vn29st.end::after{display:none}
.vn29got{display:flex;justify-content:center;padding:2px 8px 6px}
.vn29menu{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(20,16,60,.35);z-index:8;padding:12px;box-sizing:border-box}
.vn29menu .ch5mc{max-width:620px;width:100%;padding:16px 18px 18px;box-sizing:border-box;max-height:100%;overflow:auto}
.vn29menu .ch5mh{display:flex;gap:10px;align-items:center}.vn29menu .ch5mi{width:64px;height:64px;flex:none}.vn29menu .ch5mi svg{width:100%;height:100%}.vn29menu .ch5mh b{font-size:24px;display:block}
.vn29cards{display:flex;gap:12px;margin-top:14px}
.vn29card{flex:1 1 0;min-width:0!important;box-sizing:border-box;display:flex!important;flex-direction:column;align-items:center;gap:4px;padding:10px 6px 12px!important;min-height:150px;cursor:pointer}
.vn29card svg{width:100%;max-width:150px;height:auto}
.vn29card b{font-size:20px}
.vn29end .vn29epic{width:130px;height:130px;margin:0 auto}.vn29end .vn29epic svg{width:100%;height:100%}
.vn29enm{font-size:20px}.vn29enm svg{width:22px;height:22px;vertical-align:-4px}
.g29wing{transform-origin:50px 54px;animation:g29flap .35s ease-in-out infinite alternate}.g29wing.r{animation-direction:alternate-reverse}
@keyframes g29flap{to{transform:rotate(8deg)}}
.g29blink{animation:g29bl 4.2s infinite}
@keyframes g29blink{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}
@keyframes g29bl{0%,94%,100%{opacity:1}97%{opacity:.15}}
@media (max-width:600px),(max-height:500px){.vn29cards{gap:8px;margin-top:8px}.vn29card{min-height:118px}.vn29card b{font-size:16px}.vn29menu .ch5mh b{font-size:20px}.vn29way{min-width:88px;font-size:17px}.vn29way span{width:48px;height:48px}}
@media (max-height:500px){.vn29card svg{max-width:96px}}
.vn29.calm *,body.lite .vn29 *{animation:none!important;transition:none!important}
.vn29.calm .vn29wx .ffy,body.lite .vn29wx .ffy{opacity:.8}
.vn29.calm .vn29cam.fly,body.lite .vn29cam.fly{left:70%}
@media (prefers-reduced-motion:reduce){.vn29 *{animation:none!important;transition:none!important}.vn29cam.fly{left:70%}}`;
const st=document.createElement('style');st.id='n29bcss';st.textContent=css;document.head.appendChild(st);
/* ================= 二、小小攝影師（photo8）：明亮動物園、會動的動物、遊客、精彩照片 ================= */
const TP={
"p_wowtip":"動物在做動作的時候拍，會拍到精彩照片喔！",
"p_wow":"拍到精彩的一張！",
"p_keep":"照片放進我的家的收藏櫃了！",
"p_rainbow":"下過雨，天上有彩虹！","p_balloon":"今天動物園好熱鬧！","p_sunset":"太陽要下山了，天空好漂亮！"
};
function personSVG(r){const skin='#FFE4D4';const hair=pick(['#5A3A2A','#3A2A2A','#8A5A3A','#2A2A3A']);const top=pick(['#FF8FAB','#7AC8FF','#FFC24D','#9AD884','#C8A8FF','#FF9A6A']);const kid=r<.5;const s=kid?.75:1;const u=uid('pp');let g='',m5='';
 // 新畫風：跟場景裡的小朋友同一套，腳還是一前一後地走
 if(window.MK5&&!window.C5off&&typeof window.__MK31==='function')try{const m=window.__MK31('human',{cl:top,hc:hair,hairS:pick(['boy','pony','twin','bob','boy2']),adult:kid?0:1,noleg:1,happy:Math.random()<.4?1:0}),y0=kid?-15:-23,pc=pick(['#5A6AA8','#6A5A8E','#4E7A8E','#8A6A52']);m5=m.slice(m.indexOf('>')+1,m.lastIndexOf('</svg>')).replace(/<ellipse cx="50" cy="96"[^>]*\/>/,'');
  const lg=(x,b)=>`<g class="z9leg${b?' b':''}"><path d="M${x} ${y0}H${x+7}V-4C${x+7} -2.6 ${x} -2.6 ${x} -4Z" fill="${pc}"/><path d="M${x+4.6} ${y0}H${x+7}V-4H${x+5}Z" fill="#1E1A3A" opacity=".16"/><path d="M${x-.8} -2.4C${x-.8} -5 ${x+1.6} -5.6 ${x+4} -5.4C${x+7} -5.2 ${x+9.4} -3.6 ${x+9.4} -1.4C${x+9.4} -.2 ${x+8.6} 0 ${x+7.6} 0H${x}C${x-.6} 0 ${x-.8} -1.2 ${x-.8} -2.4Z" fill="#4A3E5E"/></g>`;
  g=`<g transform="scale(${s*1.12})"><ellipse cx="0" cy="0" rx="15" ry="3.4" fill="#3A2A5A" opacity=".14"/>${lg(-8)}${lg(1,1)}<g transform="translate(-50 -94)">${m5}</g>`}catch(e){console.log('person5',e);m5=''}
 if(!m5)g=`<g transform="scale(${s})"><ellipse cx="0" cy="0" rx="14" ry="3.4" fill="#3A2A5A" opacity=".14"/>
  <g class="z9leg"><rect x="-7" y="-22" width="6" height="22" rx="3" fill="#5A6AA8"/></g><g class="z9leg b"><rect x="1" y="-22" width="6" height="22" rx="3" fill="#5A6AA8"/></g>
  <path d="M-12 -24 Q-12 -50 0 -50 Q12 -50 12 -24 Q0 -18 -12 -24Z" fill="${top}"/><path d="M-6 -46 Q0 -42 6 -46" stroke="#fff" stroke-width="2" opacity=".5" fill="none"/>
  <circle cx="0" cy="-62" r="13" fill="${skin}"/><path d="M-13 -62 Q-12 -78 0 -77 Q13 -78 13 -62 Q8 -70 -2 -69 Q-9 -68 -13 -62Z" fill="${hair}"/>
  <circle cx="-4.4" cy="-61" r="1.8" fill="${EYE}"/><circle cx="4.4" cy="-61" r="1.8" fill="${EYE}"/><circle cx="-3.8" cy="-61.7" r=".6" fill="#fff"/><circle cx="5" cy="-61.7" r=".6" fill="#fff"/>${blush(-7,-57,2.4,1.4)}${blush(7,-57,2.4,1.4)}`;
 if(kid&&r<.25)g+=`<path d="M10 -40 Q18 -70 16 -96" stroke="#fff" stroke-width="1.2" fill="none"/><ellipse cx="16" cy="-104" rx="9" ry="11" fill="${pick(['#FF7A9A','#FFD24D','#7AD0FF'])}"/><circle cx="13" cy="-108" r="2.4" fill="#fff" opacity=".6"/>`;
 else if(!kid&&r>.8)g+=`<rect x="-9" y="-44" width="18" height="11" rx="3" fill="#5A6AA8"/><circle cx="0" cy="-38.5" r="3.4" fill="#BFE6FF"/>`;
 else if(!kid&&r>.6)g+=`<path d="M-15 -74 Q0 -86 15 -74 Z" fill="${pick(['#FFF4C8','#FFB8C8'])}"/><ellipse cx="0" cy="-74" rx="19" ry="3.4" fill="${pick(['#FFF4C8','#FFB8C8'])}"/>`;
 return g+'</g>'}
function signSVG(x,y,sp,dir){let ic='';try{ic=ZOO8.draw(sp,'stand')}catch(e){}return `<g transform="translate(${x} ${y}) scale(1.35)"><rect x="-4" y="-70" width="8" height="70" rx="3" fill="#B8865A"/><rect x="-44" y="-118" width="88" height="52" rx="12" fill="#FFF8E8"/><rect x="-44" y="-118" width="88" height="52" rx="12" fill="none" stroke="#7ACB6A" stroke-width="4"/>
 <g transform="translate(${dir>0?-40:-6} -116) scale(.46)">${ic}</g><path d="M${dir>0?14:-14} -92 h${dir>0?18:-18} m${dir>0?-8:8} -8 l${dir>0?8:-8} 8 l${dir>0?-8:8} 8" stroke="#5AA84A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function zooLife(svg,theme){if(!svg||svg.dataset.z9)return;svg.dataset.z9=1;const Z=window.ZOO8;if(!Z)return;const HZ=430,ns='http://www.w3.org/2000/svg';
 // 1. 動物：每隻包一層，輕輕走動、低頭吃、左右看（只移動和輕晃）
 svg.querySelectorAll('g.z8a').forEach((a,i)=>{if(a.querySelector(':scope>.z9mv'))return;const w=document.createElementNS(ns,'g');w.setAttribute('class','z9mv '+pick(['walk','walk','nib','look']));w.style.setProperty('--d',(5+Math.random()*5).toFixed(1)+'s');w.style.setProperty('--dl',(-Math.random()*6).toFixed(1)+'s');
  [...a.childNodes].forEach(c=>{if(c.nodeType===1&&(c.tagName==='defs'||c.classList.contains('z8halo')))return;w.appendChild(c)});a.appendChild(w)});
 // 2. 背景小生命：指示牌、遊客、小鳥、主題（彩虹、氣球、夕陽）
 const first=svg.querySelector('g.z8a,g.z8kp');let h='';
 if(theme==='rainbow')h+=`<g opacity=".55">${['#FF8FAB','#FFC24D','#FFF07A','#9AD884','#7AC8FF','#B8A0FF'].map((c,i)=>`<path d="M1500 ${HZ+20} A900 300 0 0 1 3300 ${HZ+20}" stroke="${c}" stroke-width="16" fill="none" transform="translate(0 ${i*15})"/>`).join('')}</g>`;
 [[700,1],[2080,1],[3280,1],[4320,1],[600,-1],[3800,-1]].forEach(([x,d],i)=>{const sp=['giraffe','meerkat','panda','koala','monkey','kangaroo'][i];h+=signSVG(x,HZ+84,sp,d)});
 for(let i=0;i<9;i++){const x0=Math.random()*5200,dx=(Math.random()<.5?-1:1)*(900+Math.random()*1200);h+=`<g transform="translate(${x0.toFixed(0)} ${HZ+44+Math.random()*14}) scale(1.45)"><g class="z9ppl" style="--dx:${dx.toFixed(0)}px;--d:${(50+Math.random()*40).toFixed(0)}s;--dl:${(-Math.random()*60).toFixed(0)}s"><g transform="scale(${dx<0?-1:1} 1)">${personSVG(Math.random())}</g></g></g>`}
 for(let i=0;i<5;i++){const y=230+Math.random()*90;h+=`<g transform="translate(${(Math.random()*5600).toFixed(0)} ${y.toFixed(0)})"><g class="z9bird" style="--d:${(26+Math.random()*20).toFixed(0)}s;--dl:${(-Math.random()*30).toFixed(0)}s"><path class="z9wg" d="M-14 0 Q-7 -9 0 0 Q7 -9 14 0" stroke="#6A7AB8" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`}
 if(theme==='balloon')for(let i=0;i<6;i++){const c=pick(['#FF7A9A','#FFD24D','#7AD0FF','#9AD884','#C8A8FF']);h+=`<g transform="translate(${(400+Math.random()*4800).toFixed(0)} 560)"><g class="z9bal" style="--d:${(14+Math.random()*10).toFixed(0)}s;--dl:${(-Math.random()*20).toFixed(0)}s"><path d="M0 0 q-6 30 2 60" stroke="#fff" stroke-width="2" fill="none"/><ellipse cx="0" cy="-14" rx="16" ry="20" fill="${c}"/><circle cx="-5" cy="-20" r="4" fill="#fff" opacity=".6"/></g></g>`}
 const g=document.createElementNS(ns,'g');g.setAttribute('class','z9bg');g.innerHTML=h;if(first)first.parentNode.insertBefore(g,first);else svg.appendChild(g);
 if(theme==='sunset'){const t=document.createElementNS(ns,'rect');t.setAttribute('x',0);t.setAttribute('y',0);t.setAttribute('width',Z.W);t.setAttribute('height',Z.H);t.setAttribute('fill','#FFB070');t.setAttribute('opacity','.14');t.setAttribute('pointer-events','none');svg.appendChild(t)}}
function zooPreview(){const Z=window.ZOO8,PT=window.__photo8T;if(!Z||!PT)return '';let R=null;try{R=PT.makeRound('e')}catch(e){}const M=R?R.M:[];const VY0=200;
 const mem=m=>{const s=m.size/100,tx=m.flip?m.x+m.size/2:m.x-m.size/2,ty=m.y-m.size*.95;let inner=Z.draw(m.sp,m.st);if(m.wl){const id=uid('pw');inner=`<defs><clipPath id="${id}"><rect x="-20" y="-20" width="140" height="${m.wl+20}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`}
  return `<g class="z8a" transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${(m.flip?-s:s).toFixed(4)} ${s.toFixed(4)})">${inner}</g>`};
 const K=Z.KEEP;const q8=document.querySelector('#ph8st'),far=700+(q8&&q8.clientHeight>60?q8.clientWidth/q8.clientHeight:2.7)*800*1.42+320;const ms=M.filter(m=>m.x<far).sort((a,b)=>a.y-b.y);   // 開始畫面只看得到左邊一段，右邊的不用畫
 return `<svg class="ph9pv" viewBox="0 ${VY0} ${Z.W} ${Z.H-VY0}" preserveAspectRatio="xMinYMin meet">${Z.bg()}${ms.map(mem).join('')}<g class="z8kp" transform="translate(${K.x-K.size/2} ${K.y-K.size*.95}) scale(${K.size/100})">${Z.keeper()}</g>${Z.front()}</svg>`}
const phIc=(sps,n)=>{let s='';try{s=sps.map((sp,i)=>`<g transform="translate(${6+i*34} ${i%2?18:10}) scale(.5)">${ZOO8.draw(sp,'stand')}</g>`).join('')}catch(e){}
 return `<svg viewBox="0 0 120 92" aria-hidden="true"><rect x="2" y="4" width="116" height="74" rx="14" fill="#DFF3FF"/><path d="M2 60 Q60 50 118 60 V64 Q118 78 104 78 H16 Q2 78 2 64Z" fill="#B6E39A"/>${s}${Array.from({length:3},(_,i)=>`<circle cx="${44+i*16}" cy="86" r="5" fill="${i<n?'#FFC24D':'#E6E0F4'}"/>`).join('')}</svg>`};
function wrapPhoto29(){if(!SCREENS.photo8)return false;if(SCREENS.photo8.__ga29)return true;const _p=SCREENS.photo8;
 SCREENS.photo8=function(){const r=_p.apply(this,arguments);try{photo29()}catch(e){console.log('ga29 photo',e)}return r};SCREENS.photo8.__ga29=1;
 Object.keys(_p).forEach(k=>{if(!(k in SCREENS.photo8))SCREENS.photo8[k]=_p[k]});return true}
if(!wrapPhoto29()){let n=0;const iv=setInterval(()=>{if(wrapPhoto29()||++n>80)clearInterval(iv)},250)}
function photo29(){if(S.screen!=='photo8')return;const root=document.querySelector('.ph8');if(!root||root.dataset.ga29)return;root.dataset.ga29=1;const calm=RM();
 const st=$('#ph8st'),wEl=$('#ph8w'),menu=$('#ph8menu'),mc=menu&&menu.querySelector('.ph8mc');if(!st||!wEl||!mc)return;
 const theme=pick(['sun','rainbow','balloon','sunset','sun']);
 // 開始畫面：先畫出明亮的動物園（開始玩時，遊戲會換成這一輪的場景）
 const fitPv=()=>{const sv=wEl.querySelector('svg.ph9pv');if(!sv)return;const h=st.clientHeight,k=h/800,w=5600*k;sv.setAttribute('width',w.toFixed(0));sv.setAttribute('height',h);wEl.style.width=w.toFixed(0)+'px';wEl.style.height=h+'px';wEl.style.transform=`translateX(${(-700*k).toFixed(0)}px)`};
 if(!wEl.children.length){wEl.innerHTML=zooPreview();fitPv();zooLife(wEl.querySelector('svg'),theme);if(!calm)wEl.classList.add('ph9pan')}
 const onRs=()=>{if(S.screen!=='photo8'){removeEventListener('resize',onRs);return}if(wEl.querySelector('svg.ph9pv'))fitPv()};addEventListener('resize',onRs);
 // 大圖示卡
 const cards=document.createElement('div');cards.className='ph9cards';
 cards.innerHTML=[['easy',['giraffe'],1,'找動物'],['mid',['panda','panda'],2,'看仔細'],['hard',['lion','zebra','elephant'],3,'小專家']].map(([v,sp,n,t])=>`<button class="ph8opt ph9card" data-v="${v}" type="button">${phIc(sp,n)}<b>${t}</b></button>`).join('');
 const diffs=$('#ph8diffs');const lab=mc.querySelector('.ph8lab');if(lab)lab.style.display='none';if(diffs){diffs.style.display='none';diffs.after(cards)}else mc.appendChild(cards);
 const go8=$('#ph8go');if(go8)go8.style.display='none';
 const mh=mc.querySelector('.ph8mh small');if(mh)mh.textContent='幫動物拍照，等牠做動作再拍！';
 const syncSel=()=>{const cur=diffs&&diffs.querySelector('.ph8opt.sel');cards.querySelectorAll('.ph9card').forEach(b=>b.classList.toggle('sel',!!cur&&b.dataset.v===cur.dataset.v))};syncSel();
 cards.querySelectorAll('.ph9card').forEach(b=>b.onclick=()=>{const d=diffs&&diffs.querySelector(`.ph8opt[data-v="${b.dataset.v}"]`);if(d)d.click();syncSel();wEl.classList.remove('ph9pan');if(go8)go8.click()});
 // 遊戲畫面換新的時候（開始一輪），加上會動的東西
 let wow=[],pend=false,act=0,tipT=0;const tip=document.createElement('p');tip.className='ph9tip';st.appendChild(tip);
 const say9=t=>{tip.textContent=t;tip.classList.add('on');clearTimeout(tipT);tipT=setTimeout(()=>tip.classList.remove('on'),3200);sayR([t])};
 const mo=new MutationObserver(()=>{if(S.screen!=='photo8'||!document.body.contains(root)){mo.disconnect();clearInterval(act);return}
  const sv=wEl.querySelector('svg:not(.ph9pv)');if(sv&&!sv.dataset.z9){zooLife(sv,theme);wow=[];if(!calm&&!act){act=setInterval(action,3200);setTimeout(()=>{if(S.screen==='photo8')say9(TP.p_wowtip)},5200)}
   const tl=theme==='rainbow'?TP.p_rainbow:theme==='balloon'?TP.p_balloon:theme==='sunset'?TP.p_sunset:'';if(tl)setTimeout(()=>{if(S.screen==='photo8'&&!tip.classList.contains('on'))say9(tl)},9000)}});
 mo.observe(wEl,{childList:true});
 // 精彩動作：畫面裡隨機一隻動物跳一跳、轉頭（亮星星），這時候拍到就是精彩照片
 function action(){if(S.screen!=='photo8'){clearInterval(act);return}const R=st.getBoundingClientRect();const vis=[...wEl.querySelectorAll('g.z8a')].filter(a=>{const b=a.getBoundingClientRect();return b.right>R.left+20&&b.left<R.right-20&&b.width>0});
  if(!vis.length)return;const a=pick(vis),w=a.querySelector('.z9mv');if(!w||w.classList.contains('z9act'))return;const kind=pick(['hop','hop','peek']);w.classList.add('z9act',kind);
  const sp=document.createElementNS('http://www.w3.org/2000/svg','g');sp.setAttribute('class','z9spk');sp.innerHTML=`<path d="M50 -24 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2Z" fill="#FFD24D"/><circle cx="50" cy="-12" r="3" fill="#fff"/>`;w.appendChild(sp);
  setTimeout(()=>{w.classList.remove('z9act','hop','peek');sp.remove()},2400)}
 const shut=$('#ph8shut'),strip=$('#ph8strip');
 if(shut)shut.addEventListener('click',()=>{const vf=$('#ph8vf');if(!vf)return;const F=vf.getBoundingClientRect();pend=[...wEl.querySelectorAll('.z9act')].some(w=>{const b=w.getBoundingClientRect();const cx=b.left+b.width/2,cy=b.top+b.height/2;return cx>F.left&&cx<F.right&&cy>F.top&&cy<F.bottom})},true);
 if(strip){let seen=0;new MutationObserver(()=>{const on=strip.querySelectorAll('.ph8slot.on').length;if(on>seen){for(let j=seen;j<on;j++)wow[j]=pend;if(pend){say9(TP.p_wow);try{burstEl(strip.children[on-1],16)}catch(e){}}pend=false}seen=on}).observe(strip,{subtree:true,attributes:true,attributeFilter:['class'],childList:true})}
 // 結束：照片放進收藏櫃（同一種動物留最新一張；精彩照片另外收）
 const mo2=new MutationObserver(()=>{if(S.screen!=='photo8'||!document.body.contains(root)){mo2.disconnect();return}const end=root.parentNode&&document.querySelector('.ph8end');if(!end||end.dataset.ga29)return;end.dataset.ga29=1;let nw=0;
  end.querySelectorAll('.ph8pol').forEach((b,j)=>{const k=b.dataset.k,img=b.querySelector('img'),nm=(b.querySelector('b')||{}).textContent||k;const d=img&&img.getAttribute('src');if(!k||!d||d.length>36000)return;
   const pol=`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="88" height="92" rx="4" fill="#FFFDF6"/><image href="${d}" x="12" y="10" width="76" height="64" preserveAspectRatio="xMidYMid slice"/>${wow[j]?`<path d="M80 6 l4 8 9 1 -7 6 2 9 -8 -4 -8 4 2 -9 -7 -6 9 -1Z" fill="#FFD24D"/>`:''}</svg>`;
   const r1=keep('photo',k,{name:nm+'的照片',svg:pol});if(r1==='new')nw++;
   if(wow[j]){const r2=keep('photo','wow_'+k,{name:'精彩的'+nm,svg:pol});if(r2==='new')nw++;b.classList.add('ph9wow')}});
  if(nw)setTimeout(()=>{if(S.screen==='photo8')sayR([TP.p_keep])},3800)});
 mo2.observe(document.getElementById('screen')||document.body,{childList:true,subtree:true});
}
const css2=`
.ph8menu{background:rgba(20,16,60,.22)!important}
.ph8world.ph9pan{animation:ph9pan 40s ease-in-out infinite alternate}
@keyframes ph9pan{to{margin-left:-38%}}
.ph9cards{display:flex;gap:12px;margin:12px 0 6px}
.ph9card{flex:1 1 0;min-width:0!important;box-sizing:border-box;display:flex!important;flex-direction:column;align-items:center;gap:2px;padding:8px 6px 10px!important;min-height:140px;cursor:pointer}
.ph9card svg{width:100%;max-width:150px;height:auto}.ph9card b{font-size:20px}
.ph9tip{position:absolute;left:50%;bottom:46px;transform:translateX(-50%);margin:0;padding:6px 14px;border-radius:16px;background:rgba(255,255,255,.95);color:#3A2A5A;font-size:clamp(16px,3.4vmin,20px);z-index:7;opacity:0;transition:opacity .3s;pointer-events:none;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis}
.ph9tip.on{opacity:1}
.z9mv.walk{animation:z9walk var(--d) ease-in-out infinite alternate var(--dl)}
@keyframes z9walk{from{transform:translateX(-10px)}to{transform:translateX(12px)}}
.z9mv.nib{animation:z9nib var(--d) ease-in-out infinite var(--dl);transform-box:fill-box;transform-origin:50% 100%}
@keyframes z9nib{0%,60%,100%{transform:none}70%,90%{transform:translateY(4px) rotate(4deg)}}
.z9mv.look{animation:z9look var(--d) ease-in-out infinite var(--dl);transform-box:fill-box;transform-origin:50% 100%}
@keyframes z9look{0%,40%,100%{transform:none}50%,80%{transform:rotate(-4deg)}}
.z9mv.z9act.hop{animation:z9hop .6s ease-in-out 4}
@keyframes z9hop{0%,100%{transform:none}50%{transform:translateY(-16px)}}
.z9mv.z9act.peek{animation:z9peek 2.4s ease-in-out 1}
@keyframes z9peek{0%,100%{transform:none;opacity:1}30%,60%{transform:translateY(26px);opacity:.35}}
.z9spk{animation:z9spk .6s ease-in-out infinite alternate}
@keyframes z9spk{to{opacity:.4}}
.z9ppl{animation:z9pw var(--d) linear infinite var(--dl)}
@keyframes z9pw{0%{transform:translateX(0);opacity:0}4%,96%{opacity:1}100%{transform:translateX(var(--dx));opacity:0}}
.z9leg{animation:z9leg .5s ease-in-out infinite alternate}.z9leg.b{animation-delay:-.5s}
@keyframes z9leg{to{transform:translateY(-3px)}}
.z9bird{animation:z9bird var(--d) linear infinite var(--dl)}
@keyframes z9bird{from{transform:translateX(-600px)}to{transform:translateX(900px)}}
.z9wg{animation:z9wg .4s ease-in-out infinite alternate}
@keyframes z9wg{to{transform:translateY(5px)}}
.z9bal{animation:z9bal var(--d) ease-in-out infinite var(--dl)}
@keyframes z9bal{0%{transform:translateY(0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translateY(-420px);opacity:0}}
.ph8pol.ph9wow{box-shadow:0 0 0 3px #FFC24D,0 0 16px rgba(255,194,77,.7)!important}
@media (max-width:600px),(max-height:500px){.ph9cards{gap:8px;margin:8px 0 4px}.ph9card{min-height:110px}.ph9card b{font-size:16px}}
@media (max-height:500px){.ph9card svg{max-width:96px}}
.ph8.calm .z9mv,.ph8.calm .z9ppl,.ph8.calm .z9bird,.ph8.calm .z9bal,.ph8.calm .z9leg,.ph8.calm .z9wg,body.lite .ph8 *{animation:none!important}
@media (prefers-reduced-motion:reduce){.ph8 .z9mv,.ph8 .z9ppl,.ph8 .z9bird,.ph8 .z9bal,.ph8 .z9leg,.ph8 .z9wg,.ph8world.ph9pan{animation:none!important}}`;
const st2=document.createElement('style');st2.id='n29bcss2';st2.textContent=css2;document.head.appendChild(st2);
/* ================= 三、火箭飛行（rocket26）：小狀況要修、每次降落的星球不同、大圖示開始卡、更亮的太空 =================
 * 主程式的掛勾在 patches/9za_ga29.py（newGame、step、draw、finish 各一個；沒有 R29 時完全照舊）。 */
const TR={
"r_smoke":"引擎冒煙了！拿扳手修一修！",
"r_panel":"太陽能板歪掉了！拿螺絲起子轉一轉！",
"r_graze":"隕石擦過去了！貼上膠帶補一補！",
"r_fixed":"修好了！繼續飛！",
"r_other":"嗯，換一個工具試試看！",
"r_glow":"看，發亮的那一個！",
"r_keep":"星球章放進我的家的收藏櫃了！"
};
const TOOLS={wrench:['扳手','#9AA8C8'],screw:['螺絲起子','#FFB04A'],tape:['膠帶','#FF8FAB']};
const NEED={smoke:'wrench',panel:'screw',graze:'tape'};
const toolSVG=k=>{const u=uid('tl');if(k==='wrench')return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u,'#DDE4F4','#8A98BC',1,1)}</defs><path d="M20 44 L40 24" stroke="url(#${u})" stroke-width="10" stroke-linecap="round"/><path d="M38 14 a12 12 0 1 0 12 12 l-7 -1 -4 -4 -1 -7Z" fill="url(#${u})"/><path d="M14 50 a6 6 0 1 0 8 -8" fill="#8A98BC"/><path d="M22 40 L36 26" stroke="#fff" stroke-width="2.4" opacity=".7" stroke-linecap="round"/></svg>`;
 if(k==='screw')return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u,'#FFD07A','#F08A2A',1,0)}</defs><rect x="12" y="34" width="26" height="14" rx="7" fill="url(#${u})" transform="rotate(-40 25 41)"/><path d="M34 30 L52 12" stroke="#C8D0E4" stroke-width="5" stroke-linecap="round"/><path d="M50 10 l6 -2 -2 6Z" fill="#C8D0E4"/><path d="M18 40 l12 -10" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/></svg>`;
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u,'#FFC0D4','#FF7AA8',1,1)}</defs><circle cx="30" cy="34" r="20" fill="url(#${u})"/><circle cx="30" cy="34" r="8" fill="#FFF4F8"/><path d="M44 46 L58 52 L56 58 L42 52Z" fill="#FFB8CC"/><circle cx="23" cy="25" r="4" fill="#fff" opacity=".6"/></svg>`};
const uniq=sv=>{const sf='u'+(++UID).toString(36)+Math.random().toString(36).slice(2,5);return String(sv||'').replace(/id="([^"]+)"/g,(m,i)=>`id="${i}${sf}"`).replace(/url\(#([^)]+)\)/g,(m,i)=>`url(#${i}${sf})`).replace(/href="#([^"]+)"/g,(m,i)=>`href="#${i}${sf}"`)};
const R29=window.R29={T:TR,
 init(G){G.r29={at:[9+Math.random()*6,30+Math.random()*8],ks:shuffle(['smoke','panel','graze']).slice(0,2),patch:0,fixed:[],
  nb:Array.from({length:4},()=>({x:Math.random()*2000,y:80+Math.random()*440,r:14+Math.random()*22,c:pick(['#FF9AC8','#9AE0C8','#FFD27A','#B8A8FF','#8AC8FF']),z:.12+Math.random()*.12}))};
  G.fix=null;const fx=document.getElementById('r29fix');if(fx)fx.remove()},
 step(G,dt,ctx){if(!G.r29)return false;if(G.fix){G.fix.t+=dt;if(G.fix.done)G.fix.dt+=dt;G.y+=(300-G.y)*Math.min(1,dt*2.5);G.vy=0;G.ty=null;return true}
  if(G.r29.at.length&&G.t>=G.r29.at[0]&&G.t<G.T-6){G.r29.at.shift();const k=G.r29.ks.shift();if(k){trouble(G,k,ctx);return true}}return false},
 // 背景亮一點：彩色星雲、遠方小星球、偶爾劃過的流星（畫在星星、目的地星球後面）
 neb(cx,G,WW,t,calm){if(!G.r29)return;const M5=window.MINI5&&MINI5.on()&&MINI5.RK;if(M5)M5.sky(cx,WW,t,calm);
  for(const n of G.r29.nb){let x=((n.x-(calm?0:t*60*n.z))%(WW+300)+WW+300)%(WW+300)-150;const rg2=cx.createRadialGradient(x,n.y,2,x,n.y,n.r*5);rg2.addColorStop(0,n.c+'44');rg2.addColorStop(1,n.c+'00');cx.fillStyle=rg2;cx.beginPath();cx.arc(x,n.y,n.r*5,0,7);cx.fill();if(M5&&M5.neb(cx,n.c,x,n.y,n.r))continue;
   cx.fillStyle=n.c;cx.globalAlpha=.75;cx.beginPath();cx.arc(x,n.y,n.r*.55,0,7);cx.fill();cx.globalAlpha=.35;cx.fillStyle='#fff';cx.beginPath();cx.arc(x-n.r*.2,n.y-n.r*.2,n.r*.18,0,7);cx.fill();cx.globalAlpha=1}
  if(!calm){const ph=(t%11)/11;if(ph<.2){const p=ph/.2,x=WW*(1.1-p*1.3),y=50+p*110;const tg=cx.createLinearGradient(x,y,x+120,y-40);tg.addColorStop(0,'rgba(255,255,255,.9)');tg.addColorStop(1,'rgba(255,255,255,0)');cx.strokeStyle=tg;cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+120,y-40);cx.stroke();cx.fillStyle='#FFFBE0';cx.beginPath();cx.arc(x,y,5,0,7);cx.fill()}}},
 fx(cx,G,rx,ry,t,calm){if(!G.r29)return;const F=G.fix,R=G.r29;const bad=F&&!F.done;const fade=F&&F.done?Math.max(0,1-F.dt/1.1):1;
  // 壞掉時：火箭四周一閃一閃的紅光、機頭警示燈（修好後慢慢消失）
  if(F&&fade>0){const on=calm?1:(.5+.5*Math.sin(t*9));cx.save();const rg=cx.createRadialGradient(rx,ry,20,rx,ry,95);rg.addColorStop(0,`rgba(255,90,90,${(.32*on*fade).toFixed(3)})`);rg.addColorStop(1,'rgba(255,90,90,0)');cx.fillStyle=rg;cx.beginPath();cx.arc(rx,ry,95,0,7);cx.fill();
   cx.globalAlpha=fade;cx.fillStyle=on>.5?'#FF4A4A':'#FFB0B0';cx.beginPath();cx.arc(rx+50,ry,6,0,7);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(rx+48,ry-2,2,0,7);cx.fill();cx.restore()}
  if(bad){const by=ry-82+(calm?0:Math.sin(t*5)*4);cx.fillStyle='#FFFFFF';cx.beginPath();cx.arc(rx+14,by,17,0,7);cx.fill();cx.beginPath();cx.moveTo(rx+6,by+12);cx.lineTo(rx+14,by+26);cx.lineTo(rx+20,by+12);cx.fill();cx.fillStyle='#FF4A4A';cx.fillRect(rx+11.5,by-10,5,13);cx.beginPath();cx.arc(rx+14,by+8,3,0,7);cx.fill()}
  // 太陽能板（平常是直的；出狀況時歪一大邊、晃來晃去，修好後慢慢轉回來）
  let tilt=0;if(F&&F.k==='panel'){const a=-1.05+(calm?0:Math.sin(t*7)*.12);tilt=bad?a:a*Math.max(0,1-F.dt/.6)}
  cx.save();cx.translate(rx-4,ry-24);cx.rotate(tilt);if(!(window.MINI5&&MINI5.on()&&MINI5.RK.panel(cx))){cx.fillStyle='#C8D0E4';cx.fillRect(-2,-16,4,16);
  cx.fillStyle='#4A7AE8';cx.fillRect(-24,-30,48,15);cx.fillStyle='#7AB0FF';for(let i=0;i<4;i++)cx.fillRect(-22+i*11.5,-28,10,11);cx.fillStyle='rgba(255,255,255,.5)';cx.fillRect(-22,-28,10,3)}
  if(F&&F.k==='panel'&&bad&&!calm&&Math.floor(t*5)%2){cx.fillStyle='#FFE27A';cx.beginPath();cx.arc(0,-2,3,0,7);cx.fill()}cx.restore();
  // 引擎冒煙：一團一團灰煙往後飄（修好後散掉）
  if(F&&F.k==='smoke'&&fade>0){for(let i=0;i<12;i++){const p=((calm?0:t*.8)+i/12)%1;const x=rx-48-p*130,y=ry-2-p*70+Math.sin(p*8+i)*8,r=10+p*26;cx.globalAlpha=.7*(1-p)*fade;cx.fillStyle=i%3?'#C8C4D8':'#9A96B0';cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}cx.globalAlpha=1}
  // 隕石擦過：先看到隕石飛過來擦到，火箭身上留下凹痕和刮痕、冒小火花
  if(F&&F.k==='graze'&&F.t<1.1&&!calm){const p=F.t/1.1,x=rx+300-p*460,y=ry-110+p*70;cx.fillStyle='#8E6E9E';cx.beginPath();cx.arc(x,y,24,0,7);cx.fill();cx.fillStyle='#6E5080';cx.beginPath();cx.arc(x-6,y-4,7,0,7);cx.fill();cx.strokeStyle='rgba(255,226,160,.7)';cx.lineWidth=12;cx.lineCap='round';cx.beginPath();cx.moveTo(x+22,y-8);cx.lineTo(x+100,y-36);cx.stroke()}
  if(F&&F.k==='graze'&&fade>0&&(F.t>=.7||calm)){cx.globalAlpha=fade;cx.fillStyle='#9A92B8';cx.beginPath();cx.ellipse(rx+6,ry-12,11,6,.3,0,7);cx.fill();cx.strokeStyle='#7A6E98';cx.lineWidth=3;cx.lineCap='round';[[-18,-12,-2,-20],[-12,-4,6,-12],[-4,4,12,-4]].forEach(([a,b,c,d])=>{cx.beginPath();cx.moveTo(rx+a,ry+b);cx.lineTo(rx+c,ry+d);cx.stroke()});
   if(bad&&!calm)for(let i=0;i<3;i++){if((Math.floor(t*8)+i)%3)continue;cx.fillStyle='#FFE27A';cx.beginPath();cx.arc(rx+12+i*5,ry-18-i*6,3.4,0,7);cx.fill()}cx.globalAlpha=1}
  if(R.patch){cx.save();cx.translate(rx+4,ry-12);cx.rotate(.5);cx.fillStyle='#FFB8CC';cx.fillRect(-14,-5,28,10);cx.rotate(-1);cx.fillRect(-14,-5,28,10);cx.fillStyle='rgba(255,255,255,.6)';cx.fillRect(-12,-4,8,3);cx.restore()}},
 // 結束：這一站的星球章、修好的工具章收進收藏櫃（星球名、圖從 2.4 的到站卡拿）
 end(G,ov){if(!G||!G.r29)return;setTimeout(()=>{try{const h=ov.querySelector('h2');const m=/抵達(.+?)！/.exec(h?h.textContent:'');const nm=m?m[1]:'月亮';
   const root=document.querySelector('.dball.r26');const k=(root&&root.dataset.p24)||'moon';const pic=ov.querySelector('.r26pic svg');
   const r=keep('space',k,{name:nm+'星球章',svg:pic?uniq(pic.outerHTML):''});let nw=r==='new';
   G.r29.fixed.forEach(t=>{const r2=keep('space','tool_'+t,{name:'修理工具：'+TOOLS[t][0],svg:toolSVG(t)});if(r2==='new')nw=true});
   const p=ov.querySelector('.r26er p');if(p&&G.r29.fixed.length)p.insertAdjacentHTML('afterend',`<p class="r29stamp">路上的小狀況，修好 <b>${G.r29.fixed.length}</b> 次！</p>`);
   if(nw)setTimeout(()=>{if(S.screen==='rocket26'&&ov.isConnected)sayR([TR.r_keep])},5200)}catch(e){console.log('r29 end',e)}},0)}};
const RS29={last:null};
function trouble(G,k,ctx){const f=document.getElementById('r26f');if(!f)return;G.fix={k,t:0,dt:0,miss:0,done:false};try{sfx('hint');tone(660,0,.12,'square',.04);tone(520,.16,.14,'square',.04)}catch(e){}
 // 不是考題框：上面一句話泡泡在火箭旁邊，下面一排工具箱；火箭會慢慢移到中間高度，讓大家看到哪裡壞了
 const msg=TR['r_'+k];const box=document.createElement('div');box.id='r29fix';box.className='r29fix';
 box.innerHTML=`<p class="r29msg">${msg}</p><div class="r29tray"><span class="r29box" aria-hidden="true"></span>${shuffle(Object.keys(TOOLS)).map(t=>`<button class="r29tool" data-t="${t}" type="button" aria-label="${TOOLS[t][0]}">${toolSVG(t)}<b>${TOOLS[t][0]}</b></button>`).join('')}</div>`;
 ['pointerdown','pointerup','touchstart'].forEach(ev=>box.addEventListener(ev,e=>e.stopPropagation()));f.appendChild(box);try{ctx&&ctx.sayR&&ctx.sayR([msg])}catch(e){}
 const calm=RM();
 box.querySelectorAll('.r29tool').forEach(b=>b.onclick=e=>{e.stopPropagation();if(!G.fix||G.fix.done||G.fix.busy)return;hush();
  if(b.dataset.t!==NEED[k]){G.fix.miss++;sfx('wrong');b.classList.remove('no');void b.offsetWidth;b.classList.add('no');const t=G.fix.miss>=2?TR.r_glow:TR.r_other;box.querySelector('.r29msg').textContent=t;sayR([t]);
   if(G.fix.miss>=2){const ok=box.querySelector(`.r29tool[data-t="${NEED[k]}"]`);if(ok)ok.classList.add('glow')}return}
  G.fix.busy=true;sfx('right');box.classList.add('using');
  // 工具飛到火箭壞掉的地方，在那裡動一動（扳手來回轉、螺絲起子轉螺絲、膠帶貼上去），然後煙散掉、板子轉正、凹痕補好
  const R=f.getBoundingClientRect(),B=b.getBoundingClientRect();const kx=R.height/600;const spot={smoke:[-40,4],panel:[-4,-50],graze:[6,-12]}[k];
  const tx=R.width*.2+spot[0]*kx-(B.left-R.left+B.width/2),ty=(G.y+spot[1])*kx-(B.top-R.top+B.height/2);
  b.classList.add('fly');b.style.transform=`translate(${tx.toFixed(0)}px,${ty.toFixed(0)}px)`;
  const act=calm?0:650;
  setTimeout(()=>{b.classList.add('act-'+NEED[k]);for(let i=0;i<4;i++)try{tone(880+i*110,i*.22,.08,'triangle',.07)}catch(_){}},act);
  setTimeout(()=>{G.fix.done=true;G.fix.dt=0;if(k==='graze')G.r29.patch=1;if(!G.r29.fixed.includes(NEED[k]))G.r29.fixed.push(NEED[k]);try{burstEl(b,16)}catch(_){}
   try{tone(1047,0,.2,'sine',.08);tone(1319,.12,.24,'sine',.08)}catch(_){}box.querySelector('.r29msg').textContent=TR.r_fixed;sayR([TR.r_fixed]);b.classList.add('gone')},act+1000);
  setTimeout(()=>{box.remove();if(G.fix&&G.fix.done){G.fix=null;G.inv=1.4}},act+2300)})}
// 開始選單：玩法換成大圖示卡（點了就出發）；難度那一排留著
function wrapRocket29(){if(!SCREENS.rocket26||SCREENS.rocket26.__ga29)return;const _r=SCREENS.rocket26;
 SCREENS.rocket26=function(){const r=_r.apply(this,arguments);try{rocket29()}catch(e){console.log('ga29 rocket',e)}return r};SCREENS.rocket26.__ga29=1}
wrapRocket29();
function rocket29(){if(S.screen!=='rocket26')return;const modes=document.getElementById('r26modes');if(!modes||modes.dataset.ga29)return;modes.dataset.ga29=1;
 const mc=modes.closest('.r26mc');const labs=mc.querySelectorAll('.r26lab');const zy=(document.getElementById('r26pzy')||{}).textContent||'',ab=(document.getElementById('r26pab')||{}).textContent||'';
 const ic=(ch,c)=>`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="2" y="2" width="116" height="80" rx="16" fill="#2E3488"/>${[[14,14],[100,18],[90,66],[22,70],[60,10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#FFF6D8"/>`).join('')}<path d="M60 14 l9 19 21 3 -15 15 4 21 -19 -10 -19 10 4 -21 -15 -15 21 -3Z" fill="#FFD24D"/><circle cx="60" cy="44" r="${ch?13:0}" fill="#fff"/>${ch?`<text x="60" y="51" text-anchor="middle" font-size="19" font-weight="700" fill="#3A2E8A">${ch}</text>`:''}</svg>`;
 const cards=document.createElement('div');cards.className='r29cards';
 cards.innerHTML=[['star','','吃星星'],['zy','ㄅ','聽注音'],['ab','A','聽字母']].map(([v,ch,t])=>`<button class="r26opt r29card" data-v="${v}" type="button">${ic(ch)}<b>${t}</b>${v!=='star'?`<small>${v==='zy'?zy:ab}</small>`:''}</button>`).join('');
 modes.style.display='none';if(labs[0])labs[0].style.display='none';
 const diffs=document.getElementById('r26diffs');if(labs[1])labs[1].textContent='怎麼飛';
 const foot=mc.querySelector('.r26foot');foot.before(cards);const go2=document.getElementById('r26go');if(go2)go2.style.display='none';
 const h=mc.querySelector('.r26mh small');if(h)h.textContent='飛向星球！路上會出小狀況，要修一修喔！';
 cards.querySelectorAll('.r29card').forEach(b=>b.onclick=()=>{const m=modes.querySelector(`.r26opt[data-v="${b.dataset.v}"]`);if(m)m.click();if(go2)go2.click()})}
const css3=`
.r29cards{display:flex;gap:12px;margin:12px 0 8px;width:100%;max-width:100%;box-sizing:border-box;align-self:stretch}
.r29card{flex:1 1 0;min-width:0!important;box-sizing:border-box;display:flex!important;flex-direction:column;align-items:center;gap:2px;padding:8px 6px 10px!important;min-height:130px;cursor:pointer}
.r29card svg{width:100%;max-width:140px;height:auto}.r29card b{font-size:20px}
.r29card small{display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.r29fix{position:absolute;inset:0;z-index:6;pointer-events:none}
.r29msg{position:absolute;left:30%;top:12px;margin:0;max-width:62%;padding:8px 16px;border-radius:18px;background:rgba(255,255,255,.95);color:#3A2A5A;font-size:clamp(17px,3.6vmin,22px);box-shadow:0 4px 12px rgba(0,0,0,.25);animation:r29in .35s backwards}
@keyframes r29in{from{opacity:0;translate:0 -12px}}
.r29tray{position:absolute;right:14px;bottom:12px;display:flex;gap:10px;align-items:flex-end;padding:10px 12px 10px 14px;border-radius:24px;background:linear-gradient(#FFB04A,#E8802A);box-shadow:0 5px 0 #B85A1A,0 8px 18px rgba(0,0,0,.3);pointer-events:auto;animation:r29up .4s backwards}
@keyframes r29up{from{opacity:0;translate:0 60px}}
.r29box{position:absolute;left:10px;right:10px;top:-10px;height:14px;border-radius:8px 8px 0 0;background:#FFC86A}
.r29tool{position:relative;width:104px;min-height:104px;border:3px solid #fff;border-radius:20px;background:#FFF8EC;color:#3A2A55;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:17px;cursor:pointer;box-shadow:0 3px 0 rgba(120,60,10,.4);transition:transform .65s cubic-bezier(.4,.1,.3,1),opacity .4s}
.r29tool svg{width:62px;height:62px}
.r29tool.glow{border-color:#FFE27A;box-shadow:0 0 0 3px #FFE27A,0 0 18px rgba(255,226,122,.9)}
.r29tool.no{animation:r29no .4s}
@keyframes r29no{25%{translate:-8px 0}75%{translate:8px 0}}
.r29fix.using .r29tool:not(.fly){opacity:.3}
.r29tool.fly{z-index:2;background:none;border-color:transparent;box-shadow:none}.r29tool.fly b{opacity:0}
.r29tool.fly svg{filter:drop-shadow(0 0 8px #FFF3A8)}
.r29tool.act-wrench svg{animation:r29turn .32s ease-in-out 3 alternate}
@keyframes r29turn{from{transform:rotate(-35deg)}to{transform:rotate(35deg)}}
.r29tool.act-screw svg{animation:r29twist .25s linear 4}
@keyframes r29twist{from{transform:rotate(0)}to{transform:rotate(360deg)}}
.r29tool.act-tape svg{animation:r29tape 1s ease-in-out}
@keyframes r29tape{0%{translate:-14px 0}50%{translate:14px 4px}100%{translate:-6px 0}}
.r29tool.gone{opacity:0}
.r29stamp{font-size:18px}
.r26trip .m svg{width:100%;height:100%}
@media (max-width:600px),(max-height:500px){.r29cards{gap:8px;margin:8px 0 6px}.r29card{min-height:104px}.r29card b{font-size:16px}.r29tool{width:80px;min-height:80px;font-size:15px}.r29tool svg{width:46px;height:46px}.r29tray{gap:6px;padding:8px;right:8px;bottom:8px}.r29msg{left:8px;right:8px;max-width:none;top:8px}}
@media (max-height:500px){.r29card svg{max-width:90px}}
@media (prefers-reduced-motion:reduce){.r29fix *{animation:none!important;transition:none!important}}
body.lite .r29fix *{animation:none!important;transition:none!important}`;
const st3=document.createElement('style');st3.id='n29bcss3';st3.textContent=css3;document.head.appendChild(st3);

try{Object.assign(window.GA29ART,{toolSVG,personSVG,signSVG,TOOLS})}catch(e){}
window.__GA29={T29,TP,TR,ver:'2026-12-05'};
}catch(e){console.log('n29b_games1',e)}}).toString()+')()')})();
