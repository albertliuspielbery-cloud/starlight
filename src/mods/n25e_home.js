/* ================= 2.5 我的家（n25e_home.js）—— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * HOME25。說明：dev/home25.txt。台詞：lines/H25.tsv（H25_）。測試：qa/v25/home25/。配合 patches/9m_home25.py（m9zj／m9zr 的掛鉤）。
 * 1. 房間「擺飾架」：床尾前面地上一個矮木櫃（800×400 座標 x192–302、y266–398），上面 3 格、下面 2 個小格子，同時放 5 樣
 *    （房間玩具＋G25 的 room 禮物）。拿到 G25 room 禮物自動放上去，滿了收在「佈置房間」的新分類「擺飾架」。點東西會跳一下、念名字；
 *    點櫃子（或空格）打開「擺飾架」分類換東西。存檔 V2.shelf25={on:[…最多 5],k:{看過的禮物},seed:1}（每個小朋友一份）。
 *    玩具格（S.room.toy）完全照舊；正在玩具格的那一樣不會同時出現在架子上。
 * 2. 我的畫冊：塗色的畫下面加三排——手作作品（V2.craft23）、恐龍（挖化石塗的，V2.p23.fm）、照片（小小攝影師，這台裝置的相簿）。
 * 3. 手作小工坊加 4 種：紙皇冠 crown25、紙盤水母 jelly25、剪紙雪花 snow25、紙糖果串 candy25（G25.has('cr25_…') 才出現）。
 * 4. 浴室：bt25_dino、bt25_boat 浮在浴缸（照小鴨），點了會噴水／搖一搖。
 * 給 V25「帶她去看」：window.H25.showRoomItem(id)、showBathItem(id)、showCraftItem(id)、showColorPage(id)、show(id)。
 * 動畫只用移動、旋轉（物品）、淡入、亮光；角色不放大縮小。減少動態、流暢模式停。語音只用 say()（沒錄音只出字幕）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
const NS='http://www.w3.org/2000/svg';
const n1=v=>Math.round(v*10)/10;
const snd=k=>{try{sfx(k)}catch(e){}};
const sv2=()=>{try{save2()}catch(e){}};
const RMH=()=>{try{return !!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const LITE=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
let UID=0;const uid=p=>(p||'h25')+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const g25has=id=>{try{return !!(window.G25&&typeof G25.has==='function'&&G25.has(id))}catch(e){return false}};

/* ---------- 台詞（lines/H25.tsv：H25_＋key；dev/lines_h25.py 從這張表產生） ---------- */
/*H25LINES*/
const T={
"sh_tab":"擺飾架可以放五樣東西！點一下就放上去，再點一下就拿下來。",
"sh_none":"還沒有可以放的東西喔！",
"sh_full":"擺飾架滿了，換下最早放的那一樣。",
"sh_new":"新的擺飾放在擺飾架上了！",
"sh_newfull":"擺飾架滿了，新的擺飾收在佈置房間的擺飾架裡，想換的時候點一下就能放上去！",
"sh_name":"擺飾架",
"al_craft":"這是我做的手作作品！",
"bt_dino":"恐龍噴水，咻！",
"bt_boat":"小船搖呀搖！",
"bt_new_dino":"浴缸裡多了恐龍噴水玩具！洗澡的時候點點看！",
"bt_new_boat":"浴缸裡多了小船玩具！洗澡的時候點點看！",
"cr_new":"手作小工坊有新的作品可以做了！",
"col_new":"塗色本多了一張新的圖！",
"n_crown25":"紙皇冠！","n_jelly25":"紙盤水母！","n_snow25":"剪紙雪花！","n_candy25":"紙糖果串！",
"d_crown25":"紙皇冠閃閃發亮，好漂亮！","d_jelly25":"小水母輕輕游，觸手飄呀飄！","d_snow25":"雪花輕輕飄，像下雪一樣！","d_candy25":"彩色糖果串，甜甜的好可愛！",
"r_crown25":"這是我做的紙皇冠！","r_jelly25":"這是我做的紙盤水母！","r_snow25":"這是我做的剪紙雪花！","r_candy25":"這是我做的紙糖果串！",
"rm25_rainbow":"彩虹窗邊吊飾","rm25_cloudlamp":"雲朵小夜燈","rm25_tools":"小小工具架","rm25_taiwan":"台灣島掛畫","rm25_suitcase":"旅行小皮箱",
"rm25_moodpot":"心情小花盆","rm25_starmobile":"星星吊飾","rm25_pool48":"泳池小鴨水晶球",
"t_rocket26":"發射台小火箭","t_ammo29":"菊石化石擺飾","t_piggy31":"書桌上的存錢小豬","t_stall35":"市集小攤位玩具架","t_gifts5":"禮物和氣球擺飾",
"t_cake5":"生日大蛋糕擺飾","t_bugbox37":"昆蟲觀察箱","t_tent40":"小帳篷","t_shelf42":"小書架","t_rm_policecar":"小警車玩具","t_rm_balloonlamp":"熱氣球小夜燈","t_rm_compass":"小指南針"
};
/*H25END*/
const say25=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};

/* ======================================================================
 * 一、手作小工坊：4 種新作品（200×200 座標，格式跟 m9zj 的 CR 一樣）
 * ====================================================================== */
const enc=v=>{v=Math.max(0,Math.min(1295,Math.round(v)));return (v<36?'0':'')+v.toString(36)};
const SK=(c,b,pts)=>[c,b,pts.map(q=>enc(q[0])+enc(q[1])).join('')];
const star5=(cx,cy,R,k=.46)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?R*k:R;d+=(i?'L':'M')+n1(cx+r*Math.cos(a))+' '+n1(cy+r*Math.sin(a))}return d+'Z'};
const lg=(id,a,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const rgd=(id,a)=>`<radialGradient id="${id}" cx=".38" cy=".32" r=".75">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
// 紙皇冠
const CROWN='M30 150 V74 Q30 66 37 71 L64 100 L93 52 Q100 42 107 52 L136 100 L163 71 Q170 66 170 74 V150 Q100 160 30 150Z';
// 紙盤水母（半個紙盤，下緣波浪）
const JELLY='M34 112 Q34 44 100 44 Q166 44 166 112 Q155 122 144 112 Q133 122 122 112 Q111 122 100 112 Q89 122 78 112 Q67 122 56 112 Q45 122 34 112Z';
// 剪紙雪花（六角星，尖角圓圓的）
const SNOW=(()=>{let d='';for(let i=0;i<12;i++){const a=(-90+i*30)*Math.PI/180,r=i%2?40:80;d+=(i?'L':'M')+n1(100+r*Math.cos(a))+' '+n1(100+r*Math.sin(a))}return d+'Z'})();
// 紙糖果串（三顆包裝糖果）
const candy=(cx,cy)=>`M${cx-28} ${cy-17} L${cx-15} ${cy-6} Q${cx-13} ${cy-18} ${cx} ${cy-18} Q${cx+13} ${cy-18} ${cx+15} ${cy-6} L${cx+28} ${cy-17} L${cx+28} ${cy+17} L${cx+15} ${cy+6} Q${cx+13} ${cy+18} ${cx} ${cy+18} Q${cx-13} ${cy+18} ${cx-15} ${cy+6} L${cx-28} ${cy+17}Z`;
const CANDYX=[36,100,164],CANDYY=106;
const CANDY=CANDYX.map(x=>candy(x,CANDYY)).join(' ');
const NEWCR={
 crown25:{n:'紙皇冠',gift:'cr25_crown',piece:CROWN,cut:[CROWN.replace(/Z$/,'')],anim:'twk',org:[100,150],vb:[22,18,156,144],stand:1,
  over:(u,c)=>`<path d="M30 126 Q100 136 170 126 V150 Q100 160 30 150Z" fill="${c[1]}" opacity=".5"/><path d="M32 128 Q100 138 168 128" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".55"/>`
   +[[48,140],[72,143],[128,143],[152,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#FFFFFF" opacity=".7"/>`).join('')
   +[[36,76],[164,76]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.5" fill="#FFF3A0"/><circle cx="${x-1.6}" cy="${y-1.6}" r="1.6" fill="#FFFFFF"/>`).join(''),
  parts:{star:{at:[100,40],z:'front',box:[82,22,36,36],d:u=>`<defs>${rgd(u+'c5s',[[0,'#FFF8C0'],[.6,'#FFD84A'],[1,'#F2A83A']])}</defs><path d="${star5(100,40,17)}" fill="url(#${u}c5s)"/><circle cx="95" cy="35" r="2.6" fill="#FFFFFF" opacity=".8"/>`},
   gem:{at:[100,138],z:'front',box:[84,122,32,34],d:u=>`<defs>${lg(u+'c5g',[[0,'#FFB3E0'],[1,'#E0508F']],1,1)}</defs><path d="M100 123 L114 133 L100 153 L86 133Z" fill="url(#${u}c5g)"/><path d="M86 133 H114 M93 133 L100 123 L107 133" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".6" stroke-linejoin="round"/><circle cx="94" cy="130" r="2" fill="#FFFFFF" opacity=".85"/>`}}},
 jelly25:{n:'紙盤水母',gift:'cr25_jelly',piece:JELLY,cut:[JELLY.replace(/Z$/,'')],anim:'sway',org:[100,22],vb:[28,10,144,188],hang:1,
  over:(u,c)=>`<path d="M46 104 Q46 56 100 56 Q154 56 154 104" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`
   +`<circle cx="82" cy="86" r="6" fill="#3A2A5A"/><circle cx="118" cy="86" r="6" fill="#3A2A5A"/><circle cx="84" cy="84" r="2.2" fill="#FFFFFF"/><circle cx="120" cy="84" r="2.2" fill="#FFFFFF"/>`
   +`<ellipse cx="70" cy="98" rx="7" ry="4" fill="#FF8FB0" opacity=".7"/><ellipse cx="130" cy="98" rx="7" ry="4" fill="#FF8FB0" opacity=".7"/><path d="M92 98 Q100 106 108 98" stroke="#C8586A" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  parts:{tent:{at:[100,152],z:'back',box:[40,108,120,92],d:u=>[[48,'#FF8FC8'],[74,'#FFD24D'],[100,'#6FE3A8'],[126,'#7FC8FF'],[152,'#B99CFF']].map(([x,c],i)=>`<path d="M${x} 110 Q${x+(i%2?-10:10)} 128 ${x} 146 Q${x+(i%2?10:-10)} 164 ${x} 182 Q${x+(i%2?-6:6)} 190 ${x} 196" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')},
   loop:{at:[100,30],z:'back',box:[86,8,28,40],d:u=>`<path d="M100 46 V24 M92 24 Q92 10 100 10 Q108 10 108 24" stroke="#C8955E" stroke-width="3.4" fill="none" stroke-linecap="round"/>`}}},
 snow25:{n:'剪紙雪花',gift:'cr25_snow',piece:SNOW,cut:[SNOW.replace(/Z$/,'')],anim:'sway',org:[100,6],vb:[16,0,168,184],hang:1,
  over:(u,c)=>{let s=`<g stroke="${c[1]}" stroke-width="2" opacity=".5" fill="none" stroke-linecap="round">`;for(let i=0;i<6;i++){const a=(-90+i*60)*Math.PI/180;s+=`<path d="M100 100 L${n1(100+66*Math.cos(a))} ${n1(100+66*Math.sin(a))}"/>`}s+='</g>';
   for(let i=0;i<6;i++){const a=(-90+i*60)*Math.PI/180,x=100+50*Math.cos(a),y=100+50*Math.sin(a),p=a+Math.PI/2;
    s+=`<path d="M${n1(x+8*Math.cos(a))} ${n1(y+8*Math.sin(a))} L${n1(x+6*Math.cos(p))} ${n1(y+6*Math.sin(p))} L${n1(x-8*Math.cos(a))} ${n1(y-8*Math.sin(a))} L${n1(x-6*Math.cos(p))} ${n1(y-6*Math.sin(p))}Z" fill="#FFFFFF" opacity=".7"/>`;
    const x2=100+28*Math.cos(a+Math.PI/6),y2=100+28*Math.sin(a+Math.PI/6);s+=`<circle cx="${n1(x2)}" cy="${n1(y2)}" r="3.4" fill="#FFFFFF" opacity=".6"/>`}return s},
  parts:{loop:{at:[100,14],z:'back',box:[86,0,28,28],d:u=>`<path d="M100 24 V12 M93 12 Q93 2 100 2 Q107 2 107 12" stroke="#9AA8D6" stroke-width="3" fill="none" stroke-linecap="round"/>`},
   gem:{at:[100,100],z:'front',box:[80,80,40,40],d:u=>`<defs>${rgd(u+'c5c',[[0,'#FFFFFF'],[.55,'#CFEFFF'],[1,'#7FC8FF']])}</defs>`+[0,60,120,180,240,300].map(a=>`<ellipse cx="100" cy="90" rx="5" ry="10" fill="url(#${u}c5c)" transform="rotate(${a} 100 100)"/>`).join('')+`<circle cx="100" cy="100" r="6" fill="#FFFFFF"/><circle cx="98" cy="98" r="2" fill="#FFF3A0"/>`}}},
 candy25:{n:'紙糖果串',gift:'cr25_candy',piece:CANDY,cut:CANDYX.map(x=>candy(x,CANDYY).replace(/Z$/,'')),anim:'flut',org:[100,72],vb:[0,58,200,114],hang:1,
  over:(u,c)=>CANDYX.map(x=>`<path d="M${x-12} ${CANDYY-9} Q${x} ${CANDYY+3} ${x+12} ${CANDYY-9} M${x-13} ${CANDYY+4} Q${x} ${CANDYY+16} ${x+12} ${CANDYY+5}" stroke="#FFFFFF" stroke-width="3.4" fill="none" opacity=".6" stroke-linecap="round"/>`
   +`<path d="M${x-25} ${CANDYY-9} L${x-17} ${CANDYY-3} M${x-25} ${CANDYY+9} L${x-17} ${CANDYY+3} M${x+25} ${CANDYY-9} L${x+17} ${CANDYY-3} M${x+25} ${CANDYY+9} L${x+17} ${CANDYY+3}" stroke="${c[1]}" stroke-width="2" opacity=".7" stroke-linecap="round"/>`).join(''),
  parts:{rope:{at:[100,78],z:'back',box:[0,60,200,34],d:u=>`<path d="M2 66 Q100 92 198 66" stroke="#C8955E" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4 64 Q100 89 196 64" stroke="#F2D2A8" stroke-width="1.4" fill="none" stroke-linecap="round"/>`+CANDYX.map(x=>`<path d="M${x} ${n1(66+26*(1-Math.pow((x-100)/98,2))*.98)} V${CANDYY-12}" stroke="#C8955E" stroke-width="2.4" stroke-linecap="round"/>`).join('')},
   heart:{at:[100,152],z:'front',box:[84,124,32,46],d:u=>`<defs>${lg(u+'c5h',[[0,'#FFB3CF'],[1,'#FF5F95']])}</defs><path d="M100 124 V140" stroke="#C8955E" stroke-width="2.4" stroke-linecap="round"/><path d="M100 166 C86 156 84 146 90 141 C95 137 100 141 100 145 C100 141 105 137 110 141 C116 146 114 156 100 166Z" fill="url(#${u}c5h)"/><circle cx="93" cy="146" r="2.2" fill="#FFFFFF" opacity=".8"/>`}}}
};
const NEWSAMPLE={
 crown25:{k:'crown25',c:3,s:[SK(6,2,[[50,138],[74,142],[126,142],[150,138]])],t:[[0,62,116],[0,138,116],[5,100,92]]},
 jelly25:{k:'jelly25',c:6,s:[SK(7,2,[[62,70],[100,58],[138,70]])],t:[[2,52,100],[1,148,100]]},
 snow25:{k:'snow25',c:5,s:[],t:[[5,100,34],[5,100,166],[5,43,67],[5,157,67],[5,43,133],[5,157,133]]},
 candy25:{k:'candy25',c:3,s:[SK(0,1,[[26,96],[36,104],[46,96],[36,114],[26,106]]),SK(4,1,[[90,96],[100,104],[110,96],[100,114],[90,106]]),SK(5,1,[[154,96],[164,104],[174,96],[164,114],[154,106]])],t:[]}
};
const GIFTK25={cr25_crown:'crown25',cr25_jelly:'jelly25',cr25_snow:'snow25',cr25_candy:'candy25'};
function crInstall(){try{const A=window.__H23&&__H23.art;if(!A||!A.CR)return false;
  Object.keys(NEWCR).forEach(k=>{if(!A.CR[k])A.CR[k]=NEWCR[k];if(A.SAMPLE&&!A.SAMPLE[k])A.SAMPLE[k]=NEWSAMPLE[k]});
  const O=window.__H23ORD;if(Array.isArray(O))Object.keys(NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
  const TT=window.__H23T;if(TT&&typeof TT==='object')Object.keys(T).forEach(k=>{if(/^[ndr]_\w+25$/.test(k)&&!TT[k])TT[k]=T[k]});
  return Array.isArray(O)}catch(e){console.log('h25 cr',e);return false}}
const CROK=crInstall();
// 作品圖（64×64，跟禮物圖同一種：影子 cy=60.5、閃光在 g22fx）
function craftArt(id,size){const k=GIFTK25[id];const sz=size?` width="${size}" height="${size}"`:'';let inner='';
 try{const H=window.__H23;const w=NEWSAMPLE[k],c=NEWCR[k];if(H&&H.workSVG&&w){const vb=c.vb,s=Math.min(56/vb[2],56/vb[3]),ww=n1(vb[2]*s),hh=n1(vb[3]*s);
   inner=H.workSVG(w,{vx:vb[0],vy:vb[1]}).replace(/^<svg viewBox="0 0 200 200"[^>]*>/,`<svg x="${n1(32-ww/2)}" y="${n1(58-hh)}" width="${ww}" height="${hh}" viewBox="${vb.join(' ')}" overflow="visible">`)}}catch(e){}
 if(!inner)inner=`<circle cx="32" cy="32" r="20" fill="#FFE27A"/>`;
 return `<svg viewBox="0 0 64 64"${sz} aria-hidden="true"><ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/>${inner}<g class="g22fx"><path d="M54 8 l1.4 3.2 3.2 1.4 -3.2 1.4 -1.4 3.2 -1.4 -3.2 -3.2 -1.4 3.2 -1.4Z" fill="#FFE27A"/><circle cx="9" cy="14" r="2" fill="#FFB3D1"/></g></svg>`}
try{const GA=window.G25ART=window.G25ART||{};Object.keys(GIFTK25).forEach(id=>{if(!GA[id])GA[id]=size=>craftArt(id,size)})}catch(e){}

/* ======================================================================
 * 二、房間擺飾架
 * ====================================================================== */
const RM25=['rm25_rainbow','rm25_cloudlamp','rm25_tools','rm25_taiwan','rm25_suitcase','rm25_moodpot','rm25_starmobile','rm25_pool48'];
const MAX=5;
const roomIds=()=>{let a=RM25.slice();try{if(window.G25&&Array.isArray(G25.ITEMS))G25.ITEMS.forEach(x=>{if(x&&x.kind==='room'&&x.id&&!a.includes(x.id))a.push(x.id)})}catch(e){}return a};
const g25name=id=>{try{const it=window.G25&&Array.isArray(G25.ITEMS)&&G25.ITEMS.find(x=>x&&x.id===id);if(it&&it.name)return it.name}catch(e){}try{const m=window.G25META&&G25META[id];if(m&&m.name&&!T[id])return m.name}catch(e){}return T[id]||'擺飾'};
const isToy=id=>/^toy:/.test(id);
const toyV=id=>id.slice(4);
const toyName=v=>{try{const t=ROOMITEMS.toy.find(x=>x[0]===v);return t?t[1]:v}catch(e){return v}};
const nameOf=id=>isToy(id)?toyName(toyV(id)):g25name(id);
const mainToy=()=>{try{return roomGet('toy')}catch(e){return ''}};
const ownToy=v=>{try{return !!ROOMITEMS.toy.find(x=>x[0]===v)&&rOwn('toy',v)}catch(e){return false}};
const owned=id=>isToy(id)?ownToy(toyV(id)):g25has(id);
function st(){let o=V2.shelf25;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.shelf25={};if(!Array.isArray(o.on))o.on=[];if(!o.k||typeof o.k!=='object')o.k={};return o}
// 架子上現在看得到的（擁有、不是玩具格那一樣、最多 5）
const showing=()=>{const mt='toy:'+mainToy();return st().on.filter(id=>id!==mt&&owned(id)).slice(0,MAX)};
// 可以放的全部：G25 房間禮物（先）＋擁有的玩具（玩具格那一樣除外）
function choices(){const mt=mainToy();const a=roomIds().filter(g25has);try{ROOMITEMS.toy.forEach(t=>{if(t[0]!==mt&&ownToy(t[0]))a.push('toy:'+t[0])})}catch(e){}return a}
// 同步：第一次（舊存檔）先擺 3 樣最近拿到的玩具；新的 G25 房間禮物自動放上去，滿了就收在分類裡
function sync(){const o=st();let ch=false;const added=[],over=[];
 if(!o.seed){o.seed=1;ch=true;try{const mt=mainToy();const toys=ROOMITEMS.toy.filter(t=>t[0]!==mt&&ownToy(t[0])&&t[0]!=='giraffe').map(t=>'toy:'+t[0]);toys.slice(-3).reverse().forEach(id=>{if(o.on.length<3&&!o.on.includes(id))o.on.push(id)})}catch(e){}}
 roomIds().forEach(id=>{if(o.k[id]||!g25has(id))return;o.k[id]=1;ch=true;
  o.on=o.on.filter(x=>owned(x));if(o.on.includes(id))return;
  // 滿了：先換下架上最早放的玩具（玩具還在「玩具」分類）；5 樣都是禮物才收進分類
  if(o.on.length>=MAX){const j=o.on.findIndex(isToy);if(j>=0)o.on.splice(j,1)}
  if(o.on.length<MAX){o.on.push(id);added.push(id)}else over.push(id)});
 if(ch)sv2();return {added,over}}
function setOn(id,on){const o=st();o.on=o.on.filter(x=>x!==id&&owned(x)&&x!=='toy:'+mainToy());let bumped=null;if(on){o.on.push(id);while(o.on.length>MAX)bumped=o.on.shift()}sv2();return bumped}
// 物品的圖（完整 svg 字串）
const PH=()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="60.5" rx="16" ry="2.6" fill="#3A2A5A" opacity=".16"/><circle cx="32" cy="34" r="20" fill="#FFF1B8"/><path d="${star5(32,34,13)}" fill="#FFD24D"/><circle cx="27" cy="29" r="3" fill="#FFFFFF" opacity=".8"/></svg>`;
const withToy=(v,fn)=>{const had=Object.prototype.hasOwnProperty.call(S.room,'toy'),old=S.room.toy;S.room.toy=v;try{return fn()}finally{if(had)S.room.toy=old;else delete S.room.toy}};
const TOYC=new Map();
function toyArt(v){const key=v+':'+(window.HERO||'');if(TOYC.has(key))return TOYC.get(key);let s='';try{s=String(withToy(v,()=>roomSVG().toy)||'')}catch(e){}if(!/^\s*<svg/i.test(s))s=PH();TOYC.set(key,s);return s}
function artOf(id){if(isToy(id))return toyArt(toyV(id));try{const f=window.G25ART&&G25ART[id];if(typeof f==='function'){const s=f();if(s&&/<svg/i.test(s))return s}}catch(e){}
 try{if(window.G25&&typeof G25.art==='function'){const s=G25.art(id);if(s&&/<svg/i.test(s))return s}}catch(e){}return PH()}
// 把一張完整的 svg 放進另一張 svg 的一格（id 全部換成新的，免得同一張圖出現兩次時漸層亂掉）
function nest(svg,x,y,w,h,par){const m=svg.match(/^\s*<svg\b([^>]*)>/i);if(!m)return '';const vb=(m[1].match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
 let inner=svg.slice(m[0].length).replace(/<\/svg>\s*$/i,'');const suf=uid('n');const ids=[];inner.replace(/\bid="([^"]+)"/g,(a,i)=>{ids.push(i);return a});
 if(ids.length){const set=new Set(ids);inner=inner.replace(/\bid="([^"]+)"/g,(a,i)=>`id="${i}${suf}"`).replace(/url\(#([^)\s]+)\)/g,(a,i)=>set.has(i)?`url(#${i}${suf})`:a).replace(/href="#([^"]+)"/g,(a,i)=>set.has(i)?`href="#${i}${suf}"`:a)}
 return `<svg x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" viewBox="${vb}" preserveAspectRatio="${par||'xMidYMax meet'}" overflow="visible">${inner}</svg>`}
// 櫃子位置（房間 800×400）：床尾前面的地上（地毯左邊一點；節慶的地上佈置在 x≤200 的後面一層，不會被蓋住）
const CAB={x:186,y:312,w:124};
const SLOTS=[{x:208,b:315,w:38,h:56},{x:248,b:315,w:38,h:56},{x:288,b:315,w:38,h:56},{x:221,b:386,w:44,h:52},{x:275,b:386,w:44,h:52}];
const ZONE={x:CAB.x,y:SLOTS[0].b-SLOTS[0].h,w:CAB.w,h:398-(SLOTS[0].b-SLOTS[0].h)};
function cabSVG(u){const x=CAB.x,y=CAB.y,w=CAB.w;if(window.LIV5&&LIV5.on())try{return LIV5.cab(x,y,w)}catch(e){console.log('cab5',e)}
 return `<defs>${lg(u+'w',[[0,'#F2CFA0'],[1,'#D9A468']])}${lg(u+'t',[[0,'#FFE7C4'],[1,'#E8BC84']])}${lg(u+'h',[[0,'#B57E4C'],[1,'#9A653A']])}</defs>
 <ellipse cx="${x+w/2}" cy="396" rx="${w*.56}" ry="4" fill="#5A3A2A" opacity=".18"/>
 <rect x="${x+8}" y="388" width="10" height="8" rx="2" fill="#B07A44"/><rect x="${x+w-18}" y="388" width="10" height="8" rx="2" fill="#B07A44"/>
 <rect class="h25cabb" x="${x+4}" y="${y+6}" width="${w-8}" height="${388-y-4}" rx="6" fill="url(#${u}w)"/>
 <rect x="${x+12}" y="${y+18}" width="46" height="58" rx="5" fill="url(#${u}h)"/><rect x="${x+66}" y="${y+18}" width="46" height="58" rx="5" fill="url(#${u}h)"/>
 <rect x="${x+12}" y="${y+18}" width="46" height="6" rx="3" fill="#7A4A26" opacity=".35"/><rect x="${x+66}" y="${y+18}" width="46" height="6" rx="3" fill="#7A4A26" opacity=".35"/>
 <rect x="${x}" y="${y}" width="${w}" height="9" rx="4" fill="url(#${u}t)"/><rect x="${x+4}" y="${y+1.4}" width="${w-8}" height="2" rx="1" fill="#FFFFFF" opacity=".7"/>
 <path d="M${x+8} ${y+9} q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0" fill="#FFB3D1" opacity=".9"/>
 <path d="${star5(x+w/2,y+81,4)}" fill="#FFE27A"/>`}
let LTOK=0;
function shelfLayer(){try{const sc=document.querySelector('.rscene2');if(!sc)return;sc.querySelectorAll(':scope>svg.h25sh').forEach(e=>e.remove());
 const items=showing();if(!items.length)return;
 const bg=sc.querySelector(':scope>svg.bg');const par=(bg&&bg.getAttribute('preserveAspectRatio'))||'xMidYMid slice';const u=uid('sh');
 let d=cabSVG(u);
 SLOTS.forEach((s,i)=>{const id=items[i];if(!id){d+=`<g class="h25emp"><circle cx="${s.x}" cy="${s.b-15}" r="9" fill="#FFFFFF" opacity=".28"/><path d="M${s.x-4} ${s.b-15} H${s.x+4} M${s.x} ${s.b-19} V${s.b-11}" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".8"/></g>`;return}
  d+=`<g class="h25it" data-id="${esc(id)}"><g class="h25ia">${nest(artOf(id),s.x-s.w/2,s.b-s.h,s.w,s.h)}</g><rect class="h25hit" x="${s.x-s.w/2}" y="${s.b-s.h}" width="${s.w}" height="${s.h}" fill="#FFFFFF" fill-opacity="0"/></g>`});
 d+=`<rect class="h25cabhit" x="${CAB.x}" y="${CAB.y}" width="${CAB.w}" height="${398-CAB.y}" fill="#FFFFFF" fill-opacity="0"/>`;
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','h25sh');svg.setAttribute('viewBox','0 0 800 400');svg.setAttribute('preserveAspectRatio',par);svg.setAttribute('aria-hidden','true');
 svg.innerHTML=d;svg.dataset.k=items.join('|');if(bg)bg.after(svg);else sc.prepend(svg);
 // 小格子裡的東西在櫃子點擊區上面
 svg.querySelectorAll('.h25it').forEach(g=>svg.appendChild(g));
 svg.querySelectorAll('.h25it').forEach(g=>g.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();tapItem(g)}));
 svg.querySelector('.h25cabhit').addEventListener('click',e=>{e.stopPropagation();e.preventDefault();snd('pop');openDeco()})}catch(e){console.log('h25 shelf',e)}}
function tapItem(g){const id=g.dataset.id;snd('pop');const a=g.querySelector('.h25ia');
 if(a&&!RMH()){a.classList.remove('h25hop');void a.getBoundingClientRect();a.classList.add('h25hop');clearTimeout(g._t);g._t=setTimeout(()=>a.classList.remove('h25hop'),1300)}
 try{burstEl(g.querySelector('.h25hit'),LITE()?4:8)}catch(_){}
 const nm=nameOf(id);try{hush()}catch(e){}try{if(isToy(id)){const v=toyV(id);const has=t=>{try{return voHas('z|'+t)||voHas('z|'+voCk(t))}catch(e){return false}};
   if(has(nm))say([nm]);else if(RMSAY[v])say(typeof RMSAY[v]==='function'?RMSAY[v]():RMSAY[v]);else say([T['t_'+v]||nm])}else say([nm])}catch(e){}}
// 打開「佈置房間」＋擺飾架分類
function openDeco(say1=true){try{if(typeof RM==='object'&&RM&&!RM.open){const b=document.querySelector('.rmdeco');if(b)b.click()}}catch(e){}openTab(say1)}

/* ---------- 佈置房間：「擺飾架」分類 ---------- */
const CHECK=()=>{try{return window.__fest9.CHECK}catch(e){return '✓'}};
const TABI=()=>{const u=uid('ti');return `<svg viewBox="0 0 48 40" aria-hidden="true"><defs>${lg(u+'w',[[0,'#F2CFA0'],[1,'#D9A468']])}</defs><rect width="48" height="40" rx="6" fill="#FFE9F1"/>
 <rect x="8" y="22" width="32" height="15" rx="2" fill="url(#${u}w)"/><rect x="11" y="25" width="12" height="9" rx="1.4" fill="#A86F42"/><rect x="25" y="25" width="12" height="9" rx="1.4" fill="#A86F42"/><rect x="6" y="20" width="36" height="4" rx="2" fill="#FFE2B8"/>
 <path d="${star5(14,14,5)}" fill="#FFD24D"/><circle cx="25" cy="15" r="4.6" fill="#7FC8FF"/><path d="M31 19 L34 9 L37 19Z" fill="#FF8FB8"/></svg>`};
function addTab(){const tabs=document.querySelector('.rside .tabs');if(!tabs||tabs.querySelector('.h25tab'))return;const p88=tabs.classList.contains('p88tabs');
 const t=document.createElement('button');t.type='button';t.className='tab h25tab';t.setAttribute('aria-label',T.sh_name);t.setAttribute('aria-selected','false');
 t.innerHTML=p88?`<i class="p88ti">${TABI()}</i><span class="p88tl">${T.sh_name}</span>`:`${TABI()}<span>${T.sh_name}</span>`;
 t.onclick=e=>{e.stopPropagation();if(document.querySelector('.overlay'))return;snd('pop');openTab(true)};
 const toy=tabs.querySelector('.tab[data-s="toy"]');if(toy&&toy.nextSibling)tabs.insertBefore(t,toy.nextSibling);else tabs.appendChild(t)}
function openTab(say1,hl){const sel=(document.querySelector('.rside .tab[aria-selected="true"][data-s]')||{}).dataset;try{SCREENS.room(sel&&sel.s||'bed')}catch(e){}
 const box=document.querySelector('.rside .ropts'),tabs=document.querySelector('.rside .tabs');if(!box||!tabs)return;
 tabs.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected','false'));const t=tabs.querySelector('.h25tab');if(t)t.setAttribute('aria-selected','true');
 box.classList.add('fs9box','h25box');renderTab(box,hl);if(say1)say25(choices().length?'sh_tab':'sh_none');
 try{const side=document.querySelector('.rside');if(side)setTimeout(()=>side.scrollIntoView({behavior:RMH()?'auto':'smooth',block:'nearest'}),60)}catch(e){}}
function renderTab(box,hl){const on=showing();const list=choices();
 box.innerHTML=list.length?list.map(id=>{const k=on.includes(id);return `<button type="button" class="ropt fs9o h25o${k?' on':''}${hl===id?' h25hl':''}" data-id="${esc(id)}" aria-label="${esc(nameOf(id))}${k?'（在擺飾架上）':''}"><span class="p88th h25th">${nest(artOf(id),0,0,64,64,'xMidYMid meet').replace(/^<svg x="0" y="0" width="64" height="64"/,'<svg')}</span><b class="fs9n">${esc(nameOf(id))}</b><span class="p88st${k?' p88on':''}">${k?CHECK():''}</span></button>`}).join('')
  :`<p class="small h25none">${T.sh_none}</p>`;
 box.querySelectorAll('.h25o').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.dataset.id,k=showing().includes(id);const bumped=setOn(id,!k);snd(k?'pop':'gem');shelfLayer();renderTab(box);
  say25(k?'收起來了！':(bumped?'sh_full':'放上去了！'))});
 try{const h=box.querySelector('.h25hl');if(h)h.scrollIntoView({block:'nearest',inline:'center'});else box.scrollLeft=0}catch(e){}}
{const _room=SCREENS.room;SCREENS.room=function(){const r=_room.apply(this,arguments);try{addTab()}catch(e){console.log('h25tab',e)}return r}}
{const _rm=rmEnhance;rmEnhance=function(){const r=_rm.apply(this,arguments);try{sync();shelfLayer()}catch(e){console.log('h25 rmEnhance',e)}return r}}
// 換了玩具格（佈置模式的 refresh）之後也重畫架子（那一樣不能同時在兩個地方）
try{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{if(S.screen==='room'){clearTimeout(LTOK);LTOK=setTimeout(()=>{try{const sc=document.querySelector('.rscene2 svg.h25sh');const want=showing().join('|');if((sc?sc.dataset.k:'')!==want){shelfLayer();const n=document.querySelector('.rscene2 svg.h25sh');if(n)n.dataset.k=want}}catch(e){}},60)}}catch(e){}return R}}catch(e){}

/* ---------- 給 V25：送禮後「帶她去看」 ---------- */
function scrollToShelf(){try{const scr=document.querySelector('.rmscroll');if(!scr||scr.scrollWidth<=scr.clientWidth+4)return;const x=(CAB.x+CAB.w/2)/800*scr.scrollWidth-scr.clientWidth/2;scr.scrollTo({left:Math.max(0,x),behavior:RMH()?'auto':'smooth'})}catch(e){}}
function showRoomItem(id){try{const r=sync();if(!g25has(id)&&!isToy(id))return false;
  try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  go('room');const onShelf=()=>showing().includes(id);
  setTimeout(()=>{if(S.screen!=='room')return;
   if(onShelf()){scrollToShelf();const g=document.querySelector(`.rscene2 svg.h25sh .h25it[data-id="${id}"]`);if(g){g.classList.add('h25glow');setTimeout(()=>g.classList.remove('h25glow'),6000);try{burstEl(g.querySelector('.h25hit'),LITE()?5:12)}catch(_){}}say25('sh_new')}
   else{openDeco(false);setTimeout(()=>{const box=document.querySelector('.rside .ropts');if(box)renderTab(box,id)},50);say25('sh_newfull')}},450);
  return true}catch(e){console.log('h25 showRoomItem',e);return false}}

/* ======================================================================
 * 三、我的畫冊：手作作品、恐龍、照片三排
 * ====================================================================== */
const ICO={
 craft:()=>{try{return art('i:craft23')}catch(e){return ''}},
 dino:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 44 Q12 30 26 28 Q30 14 42 12 Q54 12 54 22 Q54 28 46 28 Q44 36 46 46 Q36 52 22 50 Q14 50 10 44Z" fill="#8FD39A"/><path d="M26 28 l4 -6 l3 6 l4 -7 l3 7" fill="#FFB84D"/><circle cx="46" cy="19" r="2.4" fill="#3A2A5A"/><circle cx="47" cy="18" r=".8" fill="#FFFFFF"/><ellipse cx="50" cy="24" rx="3" ry="1.8" fill="#FF9FB8" opacity=".7"/><rect x="20" y="48" width="6" height="8" rx="3" fill="#6FBF7A"/><rect x="34" y="48" width="6" height="8" rx="3" fill="#6FBF7A"/></svg>`,
 photo:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="18" width="48" height="34" rx="7" fill="#FF8FB8"/><rect x="22" y="12" width="20" height="10" rx="4" fill="#FF8FB8"/><circle cx="32" cy="35" r="12" fill="#FFFFFF"/><circle cx="32" cy="35" r="8" fill="#7FC8FF"/><circle cx="29" cy="32" r="2.6" fill="#FFFFFF"/><circle cx="48" cy="25" r="3" fill="#FFE27A"/></svg>`};
function crafts(){try{const H=window.__H23;if(!H||!H.works)return [];const CR=(H.art&&H.art.CR)||{};return H.works().slice().reverse().map(w=>({t:'craft',w,name:(CR[w.k]||{}).n||'作品',d:w.d?w.d*1000:0,svg:()=>H.workSVG(w,{cls:'h25cw'})}))}catch(e){return []}}
function dinos(){try{const P=window.__P23;if(!P||!P.st)return [];const fm=P.st().fm||{};const T26=window.__T26||{};
  return (P.DINO?Object.keys(P.DINO):Object.keys(fm)).filter(k=>fm[k]).map(k=>({t:'dino',k,e:fm[k],name:T26['n_'+k]||(P.TP&&P.TP['n_'+k])||k,d:fm[k].t||0,svg:()=>P.dinoSVG(k,fm[k])})).sort((a,b)=>b.d-a.d)}catch(e){return []}}
function photos(){try{const P=window.__PH8;if(!P||!P.albumGet)return [];const Z=window.ZOO8&&ZOO8.LIST||[];
  return P.albumGet().slice().reverse().map(p=>{const L=Z.find(x=>x.k===p.k)||{};return {t:'photo',p,name:L.zh||'照片',en:L.en||'',d:p.t||0,img:p.d}})}catch(e){return []}}
const ROWS=[['craft','手作作品',crafts,'還沒有手作作品，去手作小工坊做一個吧！'],['dino','我的恐龍',dinos,'去挖化石，幫恐龍塗上顏色，就會放在這裡！'],['photo','我拍的照片',photos,'去小小攝影師拍動物，照片就會放在這裡！']];
const FR=[['#FFD98A','#D9A441'],['#FFB8D4','#E07AA8'],['#B9D8FF','#6F9BE0'],['#C6EBC9','#6FBF85'],['#D9C8FF','#9C7FE0'],['#E3B07A','#B97E48']];
function cardHTML(it,i){const f=FR[i%FR.length];const pic=it.img?`<img src="${it.img}" alt="" loading="lazy" draggable="false">`:it.svg();
 return `<button type="button" class="h25card h25c-${it.t}" data-i="${i}" style="--f1:${f[0]};--f2:${f[1]}" aria-label="${esc(it.name)}"><span class="h25frm">${pic}</span><b>${esc(it.name)}</b>${it.d?`<small>${dstr(it.d)}</small>`:''}</button>`}
function albumRows(){const pk=document.querySelector('#screen>.park.c43alb')||document.querySelector('#screen>.park');if(!pk||pk.querySelector('.h25al'))return;
 const data=ROWS.map(([k,n,fn,e])=>({k,n,e,list:fn()}));const any=data.some(r=>r.list.length);
 const g=pk.querySelector('#agrid'),em=pk.querySelector('.aempty');
 const sec=document.createElement('div');sec.className='h25al';
 sec.innerHTML=data.map(r=>`<section class="h25sec" data-k="${r.k}"><h3 class="h25h"><span class="h25hi">${ICO[r.k]()}</span>${r.n}${r.list.length?`<small>${r.list.length} ${r.k==='photo'?'張':r.k==='dino'?'隻':'件'}</small>`:''}</h3>
  <div class="h25row">${r.list.length?r.list.map(cardHTML).join(''):`<div class="h25empty"><p>${r.e}</p>${r.k==='craft'?`<button type="button" class="btn2 small h25go">去手作小工坊</button>`:''}</div>`}</div></section>`).join('');
 // 塗色的畫：加一個標題（跟下面三排一樣）
 if(g){const h=document.createElement('h3');h.className='h25h h25ph';h.innerHTML=`<span class="h25hi">${(()=>{try{return art('🎨')}catch(e){return ''}})()}</span>塗色的畫`;g.before(h);g.after(sec)}
 else if(em){if(any){const p=em.querySelector('p');if(p)p.textContent='還沒有塗色的畫喔！'}em.after(sec)}else pk.appendChild(sec);
 data.forEach(r=>{const s=sec.querySelector(`.h25sec[data-k="${r.k}"]`);if(!s)return;s.querySelectorAll('.h25card').forEach(b=>b.onclick=()=>{const it=r.list[+b.dataset.i];if(it){snd('pop');view(it)}})});
 const go2=sec.querySelector('.h25go');if(go2)go2.onclick=()=>{snd('pop');try{hush()}catch(e){}S.from='park';go('craft23')}}
function view(it){const pic=it.img?`<img src="${it.img}" alt="">`:it.svg().replace('class="cr23w h25cw"','class="cr23w h25cw'+(it.t==='craft'&&!RMH()?' cr23anim':'')+'"');
 const ov=overlay(screen,`<div class="card h25view"><button class="xclose" type="button" aria-label="關閉">✕</button><div class="h25big h25b-${it.t}">${pic}</div><h2>${esc(it.name)}</h2>${it.en?`<p class="h25en">${esc(it.en)}</p>`:''}${it.d?`<p class="small">${dstr(it.d)}</p>`:''}<div class="row"><button class="btn" type="button" id="h25vok">好</button></div></div>`);
 ov.classList.add('h25ov');const close=()=>{try{hush()}catch(e){}ov.remove()};ov.querySelector('.xclose').onclick=close;ov.querySelector('#h25vok').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close()});
 try{hush()}catch(e){}
 try{if(it.t==='craft'){const TT=window.__H23T||{};say([TT['r_'+it.w.k]||T['r_'+it.w.k]||T.al_craft])}else say([it.name])}catch(e){}}
{const _al=SCREENS.album;if(typeof _al==='function'){SCREENS.album=async function(){const r=await _al.apply(this,arguments);try{if(S.screen==='album')albumRows()}catch(e){console.log('h25 album',e)}return r}}}

/* ======================================================================
 * 四、浴室：G25 浴缸玩具（m9zr 的 sceneTub 掛鉤，見 patches/9m_home25.py）
 * ====================================================================== */
const BT25=[['bt25_dino',112,236,.74],['bt25_boat',298,242,.68]];
window.__H25tub=(o,u,GEO,fm)=>{if(!o||!o.floats)return '';let d='';
 BT25.forEach(([id,x,y,s])=>{if(!g25has(id))return;const yy=y-(o.hero?Math.round((fm||0)*6):0);let g='';
  try{const f=window.G25TUB&&G25TUB[id];if(typeof f==='function')g=f(x,yy,s)}catch(e){}
  if(!g){g=nest(artOf(id),x-22,yy-30,44,44,'xMidYMid meet')}
  d+=`<g class="bt24duck h25tb" data-k="${id}">${g}</g>`});return d};
document.addEventListener('pointerdown',e=>{try{const g=e.target&&e.target.closest&&e.target.closest('.h25tb');if(!g)return;const id=g.dataset.k;
 if(id==='bt25_dino'&&!RMH()){const b=g.getBBox();const sp=document.createElementNS(NS,'g');sp.setAttribute('class','h25spray');
  sp.innerHTML=[[-8,0],[0,-4],[8,0],[-4,-2],[4,-2]].map(([dx,dy],i)=>`<circle cx="${n1(b.x+b.width*.7+dx)}" cy="${n1(b.y+dy)}" r="${i%2?3:4}" fill="#9FDBFF" style="animation-delay:${i*.06}s"/>`).join('');
  g.parentNode.appendChild(sp);setTimeout(()=>sp.remove(),1200)}
 try{hush()}catch(_){}say([T[id==='bt25_dino'?'bt_dino':'bt_boat']])}catch(_){}},true);
function showBathItem(id){try{if(!/^bt25_/.test(id))return false;try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}
  try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  if(typeof SCREENS.bath24!=='function')return false;S.from='park';go('bath24');
  setTimeout(()=>{if(S.screen!=='bath24')return;const b=document.querySelector('.bt24opt[data-k="bath"]');if(b){if(!b.querySelector('.bt24new'))b.insertAdjacentHTML('beforeend','<small class="bt24new">新！</small>');b.classList.add('h25pulse')}
   say25(id==='bt25_dino'?'bt_new_dino':'bt_new_boat')},1400);return true}catch(e){console.log('h25 bath',e);return false}}

/* ======================================================================
 * 五、手作小工坊、塗色本：帶她去看
 * ====================================================================== */
function showCraftItem(id){try{const k=GIFTK25[id];if(!k||typeof SCREENS.craft23!=='function')return false;crInstall();
  try{V2.cr23last=k;sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('craft23');
  setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector(`.cr23opt[data-k="${k}"]`);if(b){{const o=b.querySelector('.cr23new');if(o){o.textContent='新！';o.classList.add('fresh')}else b.insertAdjacentHTML('beforeend','<small class="cr23new fresh">新！</small>')}try{b.scrollIntoView({block:'nearest',inline:'center'})}catch(_){}}
   say25('cr_new','n_'+k)},1400);return true}catch(e){console.log('h25 craft',e);return false}}
function picIndex(id){try{if(typeof PICS==='undefined')return -1;return PICS.findIndex(p=>p&&(p.g25===id||p.id===id||p.g22===id||p.key===id))}catch(e){return -1}}
function showColorPage(id){try{const i=picIndex(id);if(i<0)return false;const P=PICS[i];try{if(P.cat47)V2.c47cat=P.cat47;sv2()}catch(e){}
  try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  go('coloring');setTimeout(()=>{if(S.screen!=='coloring')return;const b=document.querySelector(`.ccard[data-i="${i}"]`);if(b){b.classList.add('g22newc','h25pulse');try{b.scrollIntoView({block:'center'})}catch(_){}}say25('col_new')},900);return true}catch(e){console.log('h25 color',e);return false}}
function show(id){id=String(id||'');if(/^rm25_/.test(id))return showRoomItem(id);if(/^bt25_/.test(id))return showBathItem(id);if(/^cr25_/.test(id))return showCraftItem(id);if(/^col25_/.test(id))return showColorPage(id);return false}
// V25 的說明用 G25SEE.room/bath/craft/color(id)：指到同一組函式（兩個名字都留）
window.G25SEE=Object.assign({color:showColorPage},window.G25SEE||{},{room:showRoomItem,bath:showBathItem,craft:showCraftItem,show});
window.H25={show,showRoomItem,showBathItem,showCraftItem,showColorPage,
 shelf:{list:()=>showing(),all:()=>choices(),set:setOn,sync,MAX,ZONE,SLOTS,CAB},craftOK:()=>CROK,art:{craft:craftArt,cr:NEWCR,sample:NEWSAMPLE,cab:()=>{const u=uid('ca');return `<svg viewBox="${CAB.x-6} ${SLOTS[0].b-SLOTS[0].h-4} ${CAB.w+12} ${400-(SLOTS[0].b-SLOTS[0].h-4)}">${cabSVG(u)}</svg>`}},ver:'2026-12-03'};

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='h25css';css.textContent=`
.rscene2>svg.h25sh{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}
.h25sh .h25hit,.h25sh .h25cabhit{pointer-events:all;cursor:pointer}
.h25sh .h25ia{transform-box:fill-box;transform-origin:50% 100%}
.h25sh .h25ia.h25hop{animation:h25hop .42s ease-in-out 2}
@keyframes h25hop{0%,100%{transform:translateY(0)}50%{transform:translateY(-14%) rotate(-3deg)}}
.h25sh .h25it.h25glow .h25ia{filter:drop-shadow(0 0 6px #FFF3A0) drop-shadow(0 0 3px #FFFFFF);animation:h25hop .5s ease-in-out 3}
.h25box .h25th svg{width:100%;height:100%;display:block}
.h25box .h25o.h25hl{box-shadow:0 0 0 4px #FFE27A,0 0 18px #FFE27A}
.h25none{padding:10px 14px}
.h25tab .p88ti svg{width:100%;height:100%}
.h25pulse{animation:h25pl 1.2s ease-in-out 3}
@keyframes h25pl{0%,100%{box-shadow:0 0 0 0 rgba(255,226,122,0)}50%{box-shadow:0 0 0 6px rgba(255,226,122,.85)}}
.h25tb .h25spray circle,.h25spray circle{animation:h25sp 1s ease-out forwards}
@keyframes h25sp{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-36px);opacity:0}}
.h25al{width:min(100%,980px);margin:4px auto 30px;padding:0 6px;box-sizing:border-box;display:flex;flex-direction:column;gap:14px}
.h25h{display:flex;align-items:center;gap:8px;margin:6px auto 0;width:min(100%,980px);padding:0 10px;box-sizing:border-box;font-size:20px;color:#5A3E7A;text-shadow:0 2px 0 #fff,0 0 8px #fff}
.h25h small{font-size:16px;color:#8A6A9A;font-weight:400}
.h25hi{width:34px;height:34px;flex:0 0 auto;display:inline-block}.h25hi svg,.h25hi .emoji{width:100%;height:100%;display:block;font-size:28px}
.h25sec .h25h{padding:0 4px}
.h25row{display:flex;gap:14px;overflow-x:auto;overflow-y:hidden;padding:8px 6px 12px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.h25row::-webkit-scrollbar{display:none}
.h25card{flex:0 0 auto;width:150px;display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:0;color:#4A3366;cursor:pointer}
.h25frm{display:block;width:150px;height:150px;box-sizing:border-box;padding:10px;border-radius:14px;background:linear-gradient(160deg,var(--f1),var(--f2));box-shadow:0 5px 12px rgba(80,40,90,.25)}
.h25frm>svg,.h25frm>img{display:block;width:100%;height:100%;border-radius:8px;background:#FFFDF6;object-fit:cover}
.h25c-dino{width:210px}.h25c-dino .h25frm{width:210px}.h25c-dino .h25frm>svg{background:radial-gradient(circle at 50% 40%,#FFFDF2,#F3E6CC)}
.h25card b{font-size:16px;line-height:1.2;text-align:center}.h25card small{font-size:14px;color:#8A6A9A}
.h25empty{display:flex;align-items:center;gap:12px;flex-wrap:wrap;min-height:72px;padding:10px 16px;border-radius:16px;background:rgba(255,255,255,.78);color:#5A3E7A;font-size:16px}
.h25empty p{margin:0}
.h25ov .h25view{max-width:min(92vw,560px)}
.h25big{width:min(78vw,52vh,420px);aspect-ratio:1;margin:6px auto 4px;border-radius:18px;background:#FFFDF6;overflow:hidden;box-shadow:inset 0 0 0 4px #FFE2A8}
.h25big>svg,.h25big>img{width:100%;height:100%;display:block;object-fit:contain}
.h25b-dino{aspect-ratio:600/340;width:min(84vw,70vh,520px)}
.h25en{margin:0;font-size:18px;color:#7A5A9A}
@media (max-width:500px){.h25card{width:118px}.h25frm{width:118px;height:118px;padding:8px}.h25c-dino,.h25c-dino .h25frm{width:160px}.h25h{font-size:18px}.h25b-dino{width:84vw}}
@media (prefers-reduced-motion:reduce){.h25sh .h25ia,.h25pulse,.h25spray circle{animation:none!important}}
body.lite .h25pulse{animation:none}
`;document.head.appendChild(css);
}catch(e){console.log('n25e_home',e)}}).toString()+')()')})();
