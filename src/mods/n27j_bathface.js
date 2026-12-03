/* ================= 2.7 浴室主角的臉（n27j_bathface.js）—— 2026-12-04 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/art27.txt 第 8 節。沒有台詞。不改 m9zr／n26g／n27g。
 * 浴室（刷牙、洗澡、擦乾穿衣吹頭髮、洗手、睡前、梳頭髮）裡的主角：
 *  - 頭：改用遊戲主角本人的臉（princess(S.look) 拿掉頭飾、道具、背後配件；公主／王子都照換裝間的髮型、眼睛）。
 *    濕頭髮只是頭髮顏色深一點（不變灰）；閉眼、笑眼、張嘴照原本的步驟疊上去；洗頭泡泡帽、水滴照原本。
 *  - 半身像：有肩膀、手臂、手的半身，穿大毛巾（披在肩上、雙手拉著）、浴袍（腰帶）、睡衣（星星、釦子）；顏色照原本步驟。
 * 做法：m9zr 的 head()／bust() 是內部函式，外面換不到；所以在 bath24 畫面用 MutationObserver，
 *   找到舊的頭（<g> 裡第一個 <defs> 有 …h／…s 漸層和泡泡漸層）和舊的半身像（.bt24bh 的上一層），
 *   從舊圖讀出參數（王子、閉眼／笑眼、嘴巴、濕、泡泡帽幾層、彩色泡泡、水滴、吹蓬），換成新圖。外框 <g>（動畫 class、位置）不動。
 *   洗澡時還是只露肩膀以上：浴缸的不透明水面和泡泡照原本畫在頭的前面。
 * 角色不做整體縮放動畫；沒有新動畫。window.N27J.off=1 可關掉（拍「改之前」用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
const N=window.N27J={ver:'2026-12-04'};
let UID=0;const uid=p=>(p||'nj')+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const f1=v=>Math.round(v*10)/10;
const hx=c=>{c=String(c||'').replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');const n=parseInt(c,16);return isNaN(n)?[128,128,128]:[n>>16&255,n>>8&255,n&255]};
const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mx=(a,b,t)=>{const A=hx(a),B=hx(b);return toHex(A.map((v,i)=>v+(B[i]-v)*t))};
const hsl=c=>{let [r,g,b]=hx(c).map(v=>v/255);const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,s,l]};
const st5=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+f1(cx+r*Math.cos(a))+' '+f1(cy+r*Math.sin(a))}return d+'Z'};
const lg=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
const rg=(id,stops,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`;
const BUBC=['#FFB3D1','#B3E0FF','#FFE59A','#C8F2B8','#D9C2FF','#FFD0A8'];
const bub=(x,y,r,u,ci)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${ci==null?`url(#${u}b)`:`url(#${u}c${ci})`}"/><ellipse cx="${f1(x-r*.35)}" cy="${f1(y-r*.4)}" rx="${f1(r*.28)}" ry="${f1(r*.18)}" fill="#FFFFFF" opacity=".85" transform="rotate(-30 ${f1(x-r*.35)} ${f1(y-r*.4)})"/>`;
const bubDefs=u=>rg(u+'b',[[0,'#FFFFFF'],[.7,'#F4FAFF'],[1,'#D8ECFF']],.42,.38,.62)+BUBC.map((c,i)=>rg(u+'c'+i,[[0,'#FFFFFF'],[.55,mx(c,'#FFFFFF',.45)],[1,c]],.42,.38,.62)).join('');
const isBoy=()=>{try{return window.HERO==='prince'}catch(e){return false}};
const look=()=>{let L={};try{L=Object.assign({},S.look||{})}catch(e){}return L};
const hairHex=()=>{try{const L=S.look||{};return (ITEM[L.hair]||{}).c||'#8A5238'}catch(e){return '#8A5238'}};
const skinHex=()=>{try{return (typeof SKT!=='undefined'&&SKT[(S.look||{}).skin])||'#FFE4D4'}catch(e){return '#FFE4D4'}};

/* ---------- 新的頭：座標跟舊 head() 一樣（臉中心 (0,0)、臉寬約 92、頭頂約 -60、下巴約 +46） ---------- */
// princess() 的頭：中心 (60,50)、半徑 23.5 → 放大 1.915 倍、移到 (0,2)
const K=1.915;
function heroSVGInner(wet){let s='';try{s=princess(Object.assign(look(),{head:'',prop:'',back:'',wrist:''}))}catch(e){}
 const m=String(s||'').match(/<svg[^>]*>([\s\S]*)<\/svg>/);if(!m)return '';let t=m[1];
 if(wet){const H=hsl(hairHex());t=t.replace(/#[0-9A-Fa-f]{6}\b/g,c=>{const [h,s2,l]=hsl(c);let dh=Math.abs(h-H[0]);dh=Math.min(dh,360-dh);
   return (dh<20&&Math.abs(s2-H[1])<.22&&l>.1&&l<.62)?mx(c,'#2A1830',.2):c})}
 return t}
function newHead(o,u){const boy=isBoy();const sk=skinHex(),skd=mx(sk,'#E89A80',.35),hc=hairHex(),hcw=o.wet?mx(hc,'#2A1830',.2):hc;
 const by=boy?51:53;let d=`<defs>${bubDefs(u)}${lg(u+'hb',[[0,mx(hcw,'#FFFFFF',.1)],[1,mx(hcw,'#2A1830',.12)]])}<clipPath id="${u}hc"><circle cx="60" cy="50" r="23.8"/><rect x="16" y="-4" width="88" height="${boy?60:64}"/></clipPath></defs>`;
 // 長髮（後面）：公主的頭髮往下垂到肩膀後面（被衣服、毛巾、泡泡蓋住的部分不用管）
 if(!boy)d+=`<path d="M-54 -10 Q-58 -66 0 -68 Q58 -66 54 -10 Q62 40 ${o.fluffy?62:56} ${o.fluffy?92:86} Q30 ${o.fluffy?100:94} 0 92 Q-30 ${o.fluffy?100:94} ${o.fluffy?-62:-56} ${o.fluffy?92:86} Q-62 40 -54 -10Z" fill="url(#${u}hb)"/>`;
 // 脖子
 d+=`<path d="M-11 30 V64 H11 V30Z" fill="${skd}"/><path d="M-11 52 Q0 58 11 52 V64 H-11Z" fill="${mx(skd,'#C87A68',.2)}" opacity=".5"/>`;
 // 主角本人的頭（照換裝間）＋表情
 let ex='';
 const shut=x=>`<ellipse cx="${x}" cy="${by}" rx="6.6" ry="6.6" fill="${sk}"/><path d="M${x-4.6} ${by+.4}Q${x} ${by+4.2} ${x+4.6} ${by+.4}" fill="none" stroke="#3A2A5C" stroke-width="1.5" stroke-linecap="round"/>`;
 const happy=x=>`<ellipse cx="${x}" cy="${by}" rx="6.6" ry="6.6" fill="${sk}"/><path d="M${x-4.6} ${by+2}Q${x} ${by-3} ${x+4.6} ${by+2}" fill="none" stroke="#3A2A5C" stroke-width="1.6" stroke-linecap="round"/>`;
 if(o.eyes==='closed')ex+=shut(51)+shut(69);else if(o.eyes==='happy')ex+=happy(51)+happy(69);
 const my=boy?61:63;
 if(o.mouth==='open')ex+=`<ellipse cx="60" cy="${my}" rx="4.4" ry="4.4" fill="${sk}"/><path d="M55.6 ${my-1.4}Q60 ${my+6} 64.4 ${my-1.4}Z" fill="#B3364F"/><ellipse cx="60" cy="${my+2}" rx="2.4" ry="1.4" fill="#FF8FA3"/>`;
 else if(o.mouth==='o')ex+=`<ellipse cx="60" cy="${my}" rx="4.4" ry="3.6" fill="${sk}"/><ellipse cx="60" cy="${my+.4}" rx="2.2" ry="2.6" fill="#B3364F"/>`;
 d+=`<g transform="translate(0 2) scale(${K}) translate(-60 -50)"><g clip-path="url(#${u}hc)">${heroSVGInner(o.wet)}${ex}</g></g>`;
 // 吹蓬蓬（吹頭髮）：兩側多一點蓬鬆的髮尾
 if(o.fluffy&&!boy)d+=`<path d="M-58 30 q-12 18 -2 40 M58 30 q12 18 2 40" stroke="url(#${u}hb)" stroke-width="9" stroke-linecap="round" fill="none"/>`;
 if(o.fluffy&&boy)d+=`<path d="M-30 -60 q6 -10 14 -6 M4 -66 q8 -8 14 -2 M26 -58 q8 -6 12 2" stroke="${hc}" stroke-width="6" stroke-linecap="round" fill="none"/>`;
 // 水滴
 if(o.wet&&!o.foam)d+=[[-54,24],[54,30],[-38,-50],[32,-56]].map(([x,y],i)=>`<path class="bt24drip" style="--dl:${i*.3}s" d="M${x} ${y-6} Q${x+4} ${y} ${x} ${y+4} Q${x-4} ${y} ${x} ${y-6}Z" fill="#8FD0FF"/>`).join('');
 // 泡泡帽（洗頭）：照原本的位置，再往上、往外一點，蓋住主角的頭髮
 if(o.foam){const lv=o.foam,cl=o.color;
  if(lv===1)d+=bub(-6,-64,12,u,cl?0:null)+bub(10,-68,9,u,cl?2:null);
  else{const top=lv>=3?-98:-82,w=lv>=3?66:60;let s=`<path d="M${-w} -18 Q${-w-6} ${top} 0 ${top-4} Q${w+6} ${top} ${w} -18 Q30 -34 0 -30 Q-30 -34 ${-w} -18Z" fill="url(#${u}b)"/>`;
   const pts=lv>=3?[[-56,-26,14],[-40,-54,17],[-14,-76,18],[14,-80,17],[42,-60,16],[58,-32,13],[-28,-34,12],[2,-48,15],[30,-38,12],[-4,-94,12],[24,-96,9],[-32,-84,10]]:[[-52,-24,13],[-34,-48,15],[-8,-64,16],[20,-64,15],[44,-44,14],[56,-22,11],[-16,-36,12],[16,-40,12]];
   pts.forEach(([x,y,r],i)=>{s+=bub(x,y,r,u,cl?i%6:null)});
   if(lv>=3)s+=bub(-68,-86,6,u,cl?1:null)+bub(70,-74,7,u,cl?3:null)+bub(56,-106,5,u,cl?4:null);d+=s}}
 return d}
N.head=(o,u)=>newHead(o||{},u||uid('nh'));

/* ---------- 新的半身像：肩膀、手臂、手＋大毛巾／浴袍／睡衣（座標跟舊 bust() 一樣，脖子在 (0,36～62)） ---------- */
function newBust(o,c,wear,u){const boy=isBoy();const sk=skinHex(),skd=mx(sk,'#E89A80',.3);
 const c1=mx(c,'#FFFFFF',.22),c2=mx(c,'#7A5AA0',.14),c3=mx(c,'#7A5AA0',.26),lt=mx(c,'#FFFFFF',.6);
 let d=`<defs>${lg(u+'w',[[0,c1],[1,c2]])}${lg(u+'a',[[0,c2],[1,c3]],1,0)}${lg(u+'k',[[0,sk],[1,mx(sk,'#FFC8B0',.5)]])}</defs>`;
 const head=newHead(o,u+'k');
 // 頭（含後面的長髮、脖子）先畫，衣服蓋在脖子下面；前面的頭再畫一次（只有臉和瀏海）會重複，所以用：後髮＋脖子 → 衣服 → 頭（clip 掉脖子以下）
 const torso='M-14 58 Q-50 60 -64 76 Q-74 92 -72 152 H72 Q74 92 64 76 Q50 60 14 58Z';
 const armL='M-62 76 Q-82 88 -84 118 Q-85 136 -80 152 H-60 Q-63 132 -60 104Z',armR='M62 76 Q82 88 84 118 Q85 136 80 152 H60 Q63 132 60 104Z';
 const hand=(x,y,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${u}k)"/><path d="M${x-r*.5} ${y-r*.45} Q${x} ${y-r*.8} ${x+r*.45} ${y-r*.5}" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".6" stroke-linecap="round"/>`;
 let body='',front='';
 if(wear==='towel'){
  // 毛巾披在肩上，兩手在胸前拉著（手臂在毛巾裡）
  body+=`<path d="${torso}" fill="${mx(c,'#FFFFFF',.45)}"/>`;
  body+=`<path d="M-22 56 Q-74 58 -88 98 Q-94 128 -90 152 H-8 Q-12 120 -16 100 Q-20 80 -22 56Z" fill="url(#${u}w)"/><path d="M22 56 Q74 58 88 98 Q94 128 90 152 H8 Q12 120 16 100 Q20 80 22 56Z" fill="url(#${u}w)"/>`;
  body+=`<path d="M-80 106 Q-50 100 -18 108 M-86 132 Q-50 124 -12 132 M80 106 Q50 100 18 108 M86 132 Q50 124 12 132" stroke="#FFFFFF" stroke-width="4" opacity=".55" fill="none"/>`;
  body+=`<path d="M-60 70 Q-70 84 -72 100" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>`;
  front+=`<path d="M-30 58 Q0 80 30 58 Q24 72 0 78 Q-24 72 -30 58Z" fill="${lt}"/>`+hand(-14,112,9.5)+hand(14,116,9.5);
 }else if(wear==='robe'){
  body+=`<path d="${armL}" fill="url(#${u}a)"/><path d="${armR}" fill="url(#${u}a)"/><path d="${torso}" fill="url(#${u}w)"/>`;
  body+=`<path d="M-62 80 Q-72 100 -72 124" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>`;
  // 領子（左右交疊）、腰帶、袖口、手
  body+=`<path d="M-16 58 Q-36 62 -42 70 Q-20 96 2 128 L12 120 Q-6 92 -16 58Z" fill="${lt}"/><path d="M16 58 Q36 62 42 70 Q24 96 6 124 L-2 116 Q10 90 16 58Z" fill="${lt}"/>`;
  body+=`<path d="M-10 60 Q0 76 10 60 L4 92 Q0 96 -4 92Z" fill="${sk}"/>`;
  body+=`<path d="M-70 132 H70" stroke="${c3}" stroke-width="11" stroke-linecap="round"/><path d="M8 134 q14 6 10 18 M14 134 q20 0 22 14" stroke="${c3}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  body+=`<rect x="-86" y="140" width="28" height="9" rx="4.5" fill="${lt}"/><rect x="58" y="140" width="28" height="9" rx="4.5" fill="${lt}"/>`;
  front+=hand(-72,153,9)+hand(72,153,9);
 }else{
  body+=`<path d="${armL}" fill="url(#${u}a)"/><path d="${armR}" fill="url(#${u}a)"/><path d="${torso}" fill="url(#${u}w)"/>`;
  body+=`<path d="M-62 80 Q-72 100 -72 124" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>`;
  // 圓圓的小翻領、釦子、星星、袖口、手
  body+=`<path d="M-2 62 Q-22 58 -30 66 Q-26 84 -4 76Z M2 62 Q22 58 30 66 Q26 84 4 76Z" fill="#FFFFFF"/><path d="M0 74 V152" stroke="${c3}" stroke-width="2" opacity=".5"/>`;
  body+=[90,110,130].map(y=>`<circle cx="6" cy="${y}" r="3.4" fill="#FFFFFF"/>`).join('');
  body+=[[-44,96],[38,104],[-26,128],[50,136],[-54,140]].map(([x,y])=>`<path d="${st5(x,y,6.4)}" fill="#FFF4B8"/>`).join('');
  body+=`<rect x="-86" y="140" width="28" height="9" rx="4.5" fill="#FFFFFF" opacity=".9"/><rect x="58" y="140" width="28" height="9" rx="4.5" fill="#FFFFFF" opacity=".9"/>`;
  front+=hand(-72,153,9)+hand(72,153,9);
 }
 // 公主的長髮從肩膀前面垂下來兩撮
 const strands=boy?'':`<path d="M-50 20 Q-60 56 -52 96 Q-44 90 -40 70 Q-38 44 -40 22Z M50 20 Q60 56 52 96 Q44 90 40 70 Q38 44 40 22Z" fill="${mx(o.wet?mx(hairHex(),'#2A1830',.2):hairHex(),'#2A1830',.06)}"/>`;
 // 順序：後髮＋脖子（head 的前段）→ 身體 → 前面的頭（head 的臉）：head 字串裡的後髮與脖子先畫在身體後面，臉再畫一次在最上面會多一次；
 // 所以把 head 拆成兩段：後段（臉）放最上面
 const cut=head.indexOf('<g transform="translate(0 2)');const hBack=cut>0?head.slice(0,cut):'',hFront=cut>0?head.slice(cut):head;
 return {back:hBack,body:d+body+strands+front,front:hFront}}
N.bust=(o,c,wear,u)=>newBust(o||{},c||'#FFB3D1',wear||'towel',u||uid('nb'));

/* ---------- 從舊圖讀參數 ---------- */
const isOldHead=g=>{const d=g&&g.firstElementChild;if(!d||d.tagName.toLowerCase()!=='defs')return false;const ids=[...d.children].map(x=>x.id||'');
 return ids.length>=3&&ids.some(i=>/h$/.test(i))&&ids.some(i=>/s$/.test(i))&&ids.some(i=>/c0$/.test(i))&&!g.querySelector('[data-n27j]')};
function readHead(g){const o={};const H=g.innerHTML;
 o.eyes=/M-27 3 Q-18 10 -9 3/.test(H)?'closed':/M-27 6 Q-18 -4 -9 6/.test(H)?'happy':'open';
 o.mouth=/<path d="M-9 20 Q0 34 9 20Z"/.test(H)?'open':/<ellipse cx="0" cy="24" rx="4.4" ry="5" fill="#D94F70"/.test(H)?'o':'smile';
 o.fluffy=/q-10 14 -2 30/.test(H);
 o.color=/url\(#[^)]*c\d\)"\/>/.test(H.replace(/<defs>[\s\S]*?<\/defs>/,''));
 const nb=(H.replace(/<defs>[\s\S]*?<\/defs>/,'').match(/<circle[^>]*fill="url\(#[^)]*(?:b|c\d)\)"/g)||[]).length;
 o.foam=nb>=13?3:nb>=6?2:nb>=1?1:0;
 // 濕：頭髮漸層第一格比原本頭髮顏色暗
 try{const d=g.firstElementChild;const hg=[...d.children].find(x=>/h$/.test(x.id));const st=hg&&hg.querySelector('stop');const c=st&&st.getAttribute('stop-color');
  if(c){const want=mx(hairHex(),'#FFFFFF',.12);o.wet=hsl(c)[2]<hsl(want)[2]-.03}}catch(e){}
 if(g.querySelector('.bt24drip'))o.wet=true;
 return o}
function readBust(root){const H=root.innerHTML;const wear=/stroke-width="10"/.test(H)&&/stroke-linecap="round"/.test(H)&&/<path d="M-60 132 H60"/.test(H)?'robe':/fill="#FFF4B8"/.test(H)?'pj':'towel';
 let c='#FFB3D1';try{const d=[...root.children].find(x=>x.tagName.toLowerCase()==='defs');const st=d&&d.querySelector('stop');const s0=st&&st.getAttribute('stop-color');
  if(s0){const a=hx(s0);c=toHex(a.map(v=>(v-255*.25)/.75))}}catch(e){}
 return {wear,c}}

/* ---------- 換圖 ---------- */
function fix(root){if(N.off)return 0;let n=0;
 try{(root||document).querySelectorAll('g.bt24bh').forEach(bh=>{const b=bh.parentNode;if(!b||b.dataset&&b.dataset.n27j)return;const o=readHead(bh);const {wear,c}=readBust(b);const u=uid('nb');
   const B=newBust(o,c,wear,u);b.innerHTML=`<g data-n27j="1">${B.back}</g>${B.body}<g class="bt24bh" data-n27j="1">${B.front}</g>`;b.setAttribute('data-n27j','1');n++})}catch(e){console.log('n27j bust',e)}
 try{(root||document).querySelectorAll('g').forEach(g=>{if(!isOldHead(g))return;if(g.closest('[data-n27j]'))return;const o=readHead(g);g.innerHTML=newHead(o,uid('nh'));g.setAttribute('data-n27j','1');n++})}catch(e){console.log('n27j head',e)}
 return n}
N.fix=fix;
const onBath=()=>{try{return S.screen==='bath24'}catch(e){return false}};
try{const mo=new MutationObserver(ms=>{if(N.off||!onBath())return;let hit=false;for(const m of ms){for(const nd of m.addedNodes){if(nd.nodeType===1&&(nd.tagName.toLowerCase()==='svg'||nd.querySelector&&nd.querySelector('svg')||nd.tagName.toLowerCase()==='g')){hit=true;break}}if(hit)break}
  if(hit)fix(document.querySelector('#screen')||document)});
 mo.observe(document.documentElement,{childList:true,subtree:true})}catch(e){console.log('n27j mo',e)}
// 選單小圖示（洗頭、擦乾）在 SCREENS.bath24 畫完時也換一次
if(SCREENS.bath24&&!SCREENS.bath24.__n27j){const _b=SCREENS.bath24;SCREENS.bath24=function(){const r=_b.apply(this,arguments);try{fix(document.querySelector('#screen'))}catch(e){}return r};SCREENS.bath24.__n27j=1}
}catch(e){console.log('n27j_bathface',e)}}).toString()+')()')})();
