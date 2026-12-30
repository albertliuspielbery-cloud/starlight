/* ================= 2.8 寵物部位定義：另外 17 隻（n28c_pets17.js）—— 2026-12-05 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * piggy fawn teddy pupshiba leopardcat frogprince dino dragon bluebird pigeon cloudy stardrake squirrel31 sloth36 redpanda44 spotdog46 camel9
 * 格式見 s7_peta/dev/pet28api.txt；系統 n28a_petrig.js。只包原圖元素成部位，不改圖案；正面那一格（front）是新畫的 SVG，漸層 id 用 u 前綴。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const P=window.PET28;if(!P)return;
// 一條畫了兩隻腳的 path 拆成兩條（同樣的屬性），全部出現的地方都拆
function split(s,d,parts){const k='<path d="'+d+'"';let i=s.indexOf(k);
 while(i>=0){const e=s.indexOf('/>',i);if(e<0)break;const at=s.slice(i+k.length,e);const rep=parts.map(p=>'<path d="'+p+'"'+at+'/>').join('');
  s=s.slice(0,i)+rep+s.slice(e+2);i=s.indexOf(k,i+rep.length)}return s}
const PBpre=s=>split(s,'M40 94 v-2 M43 94 v-2 M56 94 v-2 M59 94 v-2',['M40 94 v-2 M43 94 v-2','M56 94 v-2 M59 94 v-2']);
const PBlegs=[['legA',['<ellipse cx="42" cy="93"','<path d="M40 94 v-2 M43 94 v-2"'],42,95],['legB',['<ellipse cx="58" cy="93"','<path d="M56 94 v-2 M59 94 v-2"'],58,95]];
const pb=(o,w)=>P.def(o.k,Object.assign({view:'front',gait:'step',cx:50,ground:97,look:6,pre:PBpre},o,{wrap:PBlegs.concat([['sit','.pbbody'],['head','.g7hd']],w)}));
// ======== 坐姿寵物走路時的站姿身體（照 pet28api 第七節：def.walk＋['sit',…]） ========
// 把 [起點字串, 終點字串] 之間（不含終點）包成 <g class="q8s1">、q8s2…，再用 ['sit','.q8s1'] 讓走路時藏起來
function sitG(s,ranges){ranges.forEach(([a,b],k)=>{const i=s.indexOf(a);if(i<0)return;const e=s.indexOf(b,i);if(e<0)return;
 s=s.slice(0,i)+`<g class="q8s${k+1}">`+s.slice(i,e)+'</g>'+s.slice(e)});return s}
const leg=(role,cx,hx,hy,gy,w,fill,paw,st)=>`<g class="p8p p8-${role} ${hx>=cx?'p8lf':'p8lb'}" style="transform-origin:${hx}px ${hy}px"><rect x="${hx-w/2}" y="${hy-3}" width="${w}" height="${gy-hy}" rx="${w/2}" fill="${fill}"${st||''}/><ellipse cx="${hx+1.6}" cy="${gy-2.4}" rx="${w/2+1.6}" ry="${(w*.36).toFixed(1)}" fill="${paw}"${st||''}/></g>`;
// 側面站姿四腳身體（朝右）。o：cx、gy 地面、b [cx,cy,rx,ry]、h {bf,bn,ff,fn} 髖／肩、w 腿寬、fur、far、paw、pawF、near、belly、st/stF/bst 描邊、tail [svg,ox,oy]、body（自訂身體）、extra
function quad2(o){const [cx,cy,rx,ry]=o.b,h=o.h,w=o.w||9,g=o.gy,C=o.cx;
 return leg('legB',C,h.ff[0],h.ff[1],g,w,o.far,o.pawF||o.far,o.stF)+leg('legA',C,h.bf[0],h.bf[1],g,w,o.far,o.pawF||o.far,o.stF)
 +(o.tail?`<g class="p8p p8-tail" style="transform-origin:${o.tail[1]}px ${o.tail[2]}px">${o.tail[0]}</g>`:'')
 +(o.body||(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${o.fur}"${o.bst||''}/>`
 +(o.belly?`<ellipse cx="${cx+3}" cy="${cy+ry*.45}" rx="${rx*.6}" ry="${ry*.42}" fill="${o.belly}" opacity=".5"/>`:'')
 +`<ellipse cx="${cx-rx*.3}" cy="${cy-ry*.5}" rx="${rx*.35}" ry="${ry*.22}" fill="#fff" opacity=".28"/>`))+(o.extra||'')+(o.neck?`<ellipse cx="${o.neck[0]}" cy="${o.neck[1]}" rx="${o.neck[2]}" ry="${o.neck[3]}" fill="${o.nfill||o.fur}"${o.bst||''}/>`:'')
 +leg('legB',C,h.bn[0],h.bn[1],g,w,o.near||o.fur,o.paw,o.st)+leg('legA',C,h.fn[0],h.fn[1],g,w,o.near||o.fur,o.paw,o.st)}
const SH=(cx,y,rx)=>`<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="4.4" fill="#2A2050" opacity=".16"/>`;

// ---- A. 坐姿正面（pb 身體）：前掌左右交替踏步，頭輕點，五官往要去的方向看 ----
pb({k:'piggy',walk:P.quad({y:69,c:'#FFC2D4',c2:'#ffe8ef',sh:'#F2A6BE',foot:'#F7B3C8',tail:'<path d="M28 64 C20 64 18 58 22 56 C25 55 26 59 23 60" fill="none" stroke="#d19fae" stroke-width="2.6" stroke-linecap="round"/>'})},[['tail','<path d="M70 78 C78 78',70,78],
 ['earL','<path d="M24 36 L22 18',30,34],['earR','<path d="M76 36 L78 18',70,34],
 ['face','<ellipse cx="50" cy="68" rx="12"',7,50,64]]);
pb({k:'fawn',walk:P.quad({y:69,c:'#D9A06B',c2:'#f1dbc7',sh:'#C08852',foot:'#8A5A3A',tail:'puff',deco:'<circle cx="42" cy="62" r="2.2" fill="#FFF3E0"/><circle cx="50" cy="60" r="2" fill="#FFF3E0"/><circle cx="58" cy="62" r="2.2" fill="#FFF3E0"/><circle cx="46" cy="66" r="1.8" fill="#FFF3E0"/><circle cx="55" cy="66" r="1.8" fill="#FFF3E0"/>'})},[['tail','<ellipse cx="71" cy="76" rx="5"',68,78],
 ['earL','<ellipse cx="26" cy="44" rx="11"',34,46],['earR','<ellipse cx="74" cy="44" rx="11"',66,46],
 ['face','<ellipse cx="50" cy="75" rx="13"',5,50,64]]);
pb({k:'teddy',walk:P.quad({y:69,c:'#C98B5E',c2:'#ead3c2',sh:'#AE7348',foot:'#F2C9A8',tail:'<circle cx="27" cy="64" r="5.5" fill="#C98B5E"/>'})},[['tail','<circle cx="71" cy="80" r="5"',68,82],
 ['earL',['<circle cx="27" cy="33" r="12"','<circle cx="27" cy="33" r="6"'],34,40],['earR',['<circle cx="73" cy="33" r="12"','<circle cx="73" cy="33" r="6"'],66,40],
 ['face','<ellipse cx="50" cy="71" rx="14"',6,50,64]]);
pb({k:'pupshiba',walk:P.quad({y:69,c:'#E8934A',c2:'#f6d6ba',sh:'#CC7A36',foot:'#FFF1DC',tail:'curl'})},[['tail','.pbwag',68,76],
 ['earL','<path d="M24 46 L22 14',2,32,42],['earR','<path d="M76 46 L78 14',2,68,42],
 ['face','<ellipse cx="50" cy="72" rx="18"',6,50,64]]);
pb({k:'leopardcat',walk:P.quad({y:69,c:'#D9AE70',c2:'#f1e0c9',sh:'#BE9458',foot:'#f1e0c9',tail:'long',deco:'<circle cx="38" cy="64" r="2.4" fill="#6A4A2A"/><circle cx="47" cy="60" r="2.4" fill="#6A4A2A"/><circle cx="57" cy="62" r="2.4" fill="#6A4A2A"/><circle cx="64" cy="66" r="2.2" fill="#6A4A2A"/><circle cx="42" cy="70" r="2" fill="#6A4A2A"/>'})},[['tail','.g7tl'],
 ['earL',['<path d="M22 46 L24 14','<circle cx="31" cy="27" r="3"'],32,42],['earR',['<path d="M78 46 L76 14','<circle cx="69" cy="27" r="3"'],68,42],
 ['face','<ellipse cx="50" cy="72" rx="15"',5,50,64]]);
// 青蛙王子：走路時換成側面的青蛙（大後腿＋小前腳交替）
const frogWalk=u=>`<defs><radialGradient id="${u}f" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#A4EDB8"/><stop offset="1" stop-color="#6CC888"/></radialGradient></defs>`
 +`<g class="p8p p8-legB p8lf" style="transform-origin:62px 80px"><rect x="58" y="77" width="7" height="16" rx="3.5" fill="#5FA874"/><ellipse cx="64" cy="94.5" rx="6.5" ry="2.8" fill="#5FA874"/></g>`
 +`<g class="p8p p8-legA p8lb" style="transform-origin:36px 78px"><ellipse cx="34" cy="84" rx="11" ry="8" fill="#5FA874"/><ellipse cx="36" cy="94.5" rx="9" ry="3" fill="#5FA874"/></g>`
 +`<ellipse cx="50" cy="74" rx="24" ry="15" fill="url(#${u}f)"/><ellipse cx="55" cy="80" rx="14" ry="7" fill="#CFF5D8"/><ellipse cx="42" cy="67" rx="8" ry="3" fill="#fff" opacity=".3"/>`
 +`<circle cx="40" cy="70" r="2.2" fill="#5FB878" opacity=".7"/><circle cx="32" cy="74" r="1.8" fill="#5FB878" opacity=".7"/>`
 +`<g class="p8p p8-legB p8lb" style="transform-origin:32px 80px"><ellipse cx="30" cy="86" rx="12" ry="8.5" fill="#7ED99A"/><ellipse cx="33" cy="95" rx="10" ry="3.2" fill="#7ED99A"/></g>`
 +`<g class="p8p p8-legA p8lf" style="transform-origin:66px 82px"><rect x="62" y="79" width="7.5" height="15" rx="3.7" fill="#7ED99A"/><ellipse cx="68" cy="95" rx="7" ry="3" fill="#7ED99A"/></g>`;
P.def('frogprince',{view:'front',gait:'step',cx:50,ground:98,look:6,walk:frogWalk,wrap:[
 ['legA',['<ellipse cx="18" cy="94"','<ellipse cx="41" cy="94"'],30,94],['legB',['<ellipse cx="82" cy="94"','<ellipse cx="59" cy="94"'],70,94],
 ['sit','.pbbody'],['head','.g7hd'],['face','.blink'],['face','<ellipse cx="24" cy="62" rx="5"',3,50,62]]});

// ---- B. 側面四腳（臉朝右）：兩隻腳對角交替 ----
P.def('dino',{view:'side',face:'R',gait:'walk4',cx:56,ground:104,wrap:[
 ['legB','<rect x="40" y="86"',45.5,88],['legA','<rect x="66" y="86"',71.5,88],
 ['tail','.tail'],['head','.nod']]});
// 小飛龍：飛（兩片翅膀拍）
P.def('dragon',{view:'side',face:'R',gait:'fly',cx:56,ground:104,wrap:[
 ['legB','<rect x="42" y="88"',47,90],['legA','<rect x="64" y="88"',69,90],
 ['wingL','<path d="M50 62 Q30 24',44,60],['wingR','<path d="M62 60 Q60 22',66,58],
 ['tail','.tail'],['head','.nod']]});

// ---- C. 側面鳥（臉朝左） ----
const bbPre=s=>split(split(s,'M24 50 V57 M33 50 V57',['M24 50 V57','M33 50 V57']),'M21 57 H27 M30 57 H36',['M21 57 H27','M30 57 H36']);
P.def('bluebird',{view:'side',face:'L',gait:'fly',cx:30,ground:57,pre:bbPre,wrap:[
 ['legA',['<path d="M24 50 V57"','<path d="M21 57 H27"'],24,50],['legB',['<path d="M33 50 V57"','<path d="M30 57 H36"'],33,50],
 ['tail','.g7tl'],['wingL','.g7wg']]});
P.def('pigeon',{view:'side',face:'L',gait:'walk2',cx:52,ground:95,pre:s=>split(s,'M46 88 V95 M58 88 V95',['M46 88 V95','M58 88 V95']),wrap:[
 ['legA','<path d="M46 88 V95"',46,88],['legB','<path d="M58 88 V95"',58,88],
 ['tail','.g7tl'],['wingL','.g7wg'],['head','<circle cx="34" cy="38" r="17"',6,40,54]]});

// ---- D. 正面有翅膀的小龍：飛 ----
P.def('cloudy',{view:'front',gait:'fly',cx:60,ground:110,look:4,wrap:[
 ['wingL','<path d="M42 60 Q30 30',40,62],['wingR','<path d="M78 60 Q90 30',80,62],
 ['legA','<ellipse cx="46" cy="105"',46,103],['legB','<ellipse cx="74" cy="105"',74,103],
 ['tail','<path d="M76 96 Q98 104',4,78,94],
 ['head','<path d="M46 28 Q38 14',8,60,66],['face','<g class="g7bl"',5,60,50]]});
P.def('stardrake',{view:'front',gait:'fly',cx:60,ground:110,look:4,wrap:[
 ['wingL','<path d="M40 60 Q24 22',40,62],['wingR','<path d="M80 60 Q96 22',80,62],
 ['legA','<ellipse cx="46" cy="105"',46,103],['legB','<ellipse cx="74" cy="105"',74,103],
 ['tail','<path d="M78 94 Q100 100',2,78,96],
 ['head','<path d="M46 28 L44 12',7,60,66],['face','<g class="g7bl"',4,60,50]]});

// ---- E. 小松鼠（側面朝右）：一跳一跳 ----
P.def('squirrel31',{view:'side',face:'R',gait:'hop',cx:66,ground:104,wrap:[
 ['legA','.sqfA',74,95],['legB','.sqfB',58,93],
 ['tail','.tail'],['head','.nod'],
 ['earL','.sqeL',78,32],['earR','.sqeR',98,30]]});

// ---- F. 小樹懶（正面）：走路時換成側面慢慢爬的站姿（長手長腳、爪子） ----
const slothWalk=u=>`<defs><linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8B49A"/><stop offset="1" stop-color="#A8927A"/></linearGradient></defs>`+SH(60,110,32)
 +quad2({cx:60,gy:111,b:[56,80,28,13],w:9,neck:[67,70,12,8],h:{bf:[40,83],bn:[33,85],ff:[76,83],fn:[69,85]},fur:`url(#${u}f)`,far:'#9A846C',pawF:'#E8DCC4',near:'#B8A288',paw:'#F4EEDC',belly:'#C8B49A',
  tail:['<ellipse cx="30" cy="80" rx="5" ry="4" fill="#A8927A"/>',32,80],extra:'<path d="M36 76 Q46 70 58 72 M40 84 Q50 80 62 82" stroke="#9A846C" stroke-width="1.4" fill="none" opacity=".5" stroke-linecap="round"/>'});
P.def('sloth36',{view:'front',gait:'step',cx:60,ground:110,look:4,walk:slothWalk,lift:5,
 pre:s=>split(sitG(s,[['<ellipse cx="60" cy="110"','<g class="g7hd"']]),'M36 98 Q30 104 38 108 M84 98 Q90 104 82 108',['M36 98 Q30 104 38 108','M84 98 Q90 104 82 108']),wrap:[
 ['legA','<path d="M36 98 Q30 104 38 108"',36,100],['legB','<path d="M84 98 Q90 104 82 108"',84,100],
 ['sit','.q8s1'],['head','.g7hd'],['face','.slfc',60,50]]});

// ---- G. 小貓熊、小斑點狗（正面坐姿；走路時換成側面站姿四腳走） ----
P.def('redpanda44',{view:'front',gait:'step',cx:60,ground:108,look:5,lift:5,
 walk:u=>`<defs><radialGradient id="${u}f" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#F59A5C"/><stop offset=".6" stop-color="#D9662E"/><stop offset="1" stop-color="#A8461E"/></radialGradient></defs>`+SH(60,110,30)
  +quad2({cx:60,gy:109,b:[56,85,27,14],w:10,neck:[67,76,12,9],h:{bf:[42,88],bn:[35,90],ff:[74,88],fn:[68,90]},
  fur:`url(#${u}f)`,far:'#3A2018',pawF:'#3A2018',near:'#5A3026',paw:'#4E2A22',belly:'#5A2A1A',
  tail:[`<path d="M30 84 Q12 84 8 66 Q6 54 14 48" stroke="#D9662E" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M22 85 Q16 82 14 78 M11 70 Q9 64 10 60 M11 52 L16 50" stroke="#F2C08C" stroke-width="13" fill="none" opacity=".95"/><circle cx="14" cy="48" r="5.5" fill="#A8461E"/>`,30,84]}),
 pre:s=>sitG(s,[['<ellipse cx="60.0" cy="110.0"','<g class="g7hd"']]),
 wrap:[['sit','.q8s1'],['tail','.rd4sw'],['head','.g7hd'],
 ['earL','<g transform="translate(60 0) scale(1 1)',42,34],['earR','<g transform="translate(60 0) scale(-1 1)',78,34],
 ['face','<path d="M49 60 Q49 52 60 52',7,60,56]]});
const SDST=' stroke="#D8D0E4" stroke-width="1.4"';
P.def('spotdog46',{view:'front',gait:'step',cx:60,ground:108,look:5,lift:5,
 walk:u=>`<defs><radialGradient id="${u}f" cx=".4" cy=".25" r=".85"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#FBF8FF"/><stop offset="1" stop-color="#E4DEEC"/></radialGradient></defs>`+SH(60,110,30)
  +quad2({cx:60,gy:109,b:[56,85,27,14],w:10,neck:[67,76,12,9],h:{bf:[42,88],bn:[35,90],ff:[74,88],fn:[68,90]},
  fur:`url(#${u}f)`,bst:' stroke="#D8D0E4" stroke-width="1.6"',far:'#E2DAEC',pawF:'#D8D0E4',near:'#FFFFFF',paw:'#FFFFFF',st:SDST,stF:SDST,
  extra:'<ellipse cx="42" cy="82" rx="8" ry="6" fill="#B07A50" opacity=".85"/><circle cx="64" cy="93" r="3.6" fill="#B07A50" opacity=".8"/><circle cx="52" cy="78" r="2.4" fill="#B07A50" opacity=".7"/>',
  tail:['<path d="M29 84 Q16 82 14 68 Q14 62 18 60" stroke="#D8D0E4" stroke-width="7.4" fill="none" stroke-linecap="round"/><path d="M29 84 Q16 82 14 68 Q14 62 18 60" stroke="#FFFFFF" stroke-width="5.6" fill="none" stroke-linecap="round"/><circle cx="17" cy="61" r="2.6" fill="#B07A50"/>',29,84]}),
 pre:s=>sitG(s,[['<ellipse cx="60.0" cy="110.0"','<g class="sdsc"'],['<path d="M48 82 Q47','<g class="g7hd"']]),
 wrap:[['sit','.q8s1'],['sit','.q8s2'],['tail','.rd4sw'],['head','.g7hd'],
 ['earL','.sdeL',32,32],['earR','.sdeR',88,32],
 ['face','<ellipse cx="60" cy="60" rx="13"',7,60,56]]});

// ---- H. 小駱駝（趴著；走路時站起來，四條長腿）。頭在右邊脖子上，所以整隻用側面鏡像，不用正面看向 ----
P.def('camel9',{view:'side',face:'R',gait:'step',cx:56,ground:112,lift:5,walkHx:0.001,
 walk:u=>`<defs><radialGradient id="${u}f" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#FFF0D2"/><stop offset=".55" stop-color="#EFCB98"/><stop offset="1" stop-color="#D2A068"/></radialGradient></defs>`+SH(56,111,42)
  +quad2({cx:56,gy:113,b:[52,78,38,10],w:8,h:{bf:[30,86],bn:[24,88],ff:[76,86],fn:[70,88]},far:'#D9AE78',pawF:'#A87444',near:'#EFCB98',paw:'#B88450',
  tail:['<path d="M16 76 Q8 78 8 88" stroke="#D2A068" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M5.6 86 Q8 94 10.6 87Z" fill="#C08048"/>',16,76],
  body:`<path d="M14 82 Q10 66 26 60 Q28 46 38 46 Q46 46 48 58 Q52 60 56 58 Q58 46 66 46 Q76 46 78 60 Q92 64 94 80 Q95 92 76 92 H30 Q14 92 14 82Z" fill="url(#${u}f)"/><path d="M32 50 Q36 46 42 48 M60 50 Q64 46 70 48" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/><path d="M22 86 Q50 91 82 86" stroke="#D2A068" stroke-width="1.6" fill="none" opacity=".45"/>`}),
 pre:s=>sitG(s,[['<ellipse cx="58.0" cy="110.0"','<path d="M70 92 Q72 76']]),
 wrap:[['sit','.q8s1'],['tail','.rd4sw'],['head','.g7hd',80,62],
 ['earL','.cmeL',66,30],['earR','.cmeR',94,30]]});

// ---- 側面寵物轉身中間那一格：正面全身（新畫，原圖座標，漸層 id 用 u 前綴） ----
const E=(cx,cy,c)=>window.P9&&P9.ON()?P9.eyeF(cx,cy):`<ellipse cx="${cx}" cy="${cy}" rx="3.2" ry="4" fill="${c||'#3A2A5C'}"/><circle cx="${cx+1.2}" cy="${cy-1.5}" r="1.3" fill="#fff"/>`;
const BL=(x1,x2,y,c)=>`<ellipse cx="${x1}" cy="${y}" rx="4" ry="2.6" fill="${c||'#FF8FAB'}" opacity=".6"/><ellipse cx="${x2}" cy="${y}" rx="4" ry="2.6" fill="${c||'#FF8FAB'}" opacity=".6"/>`;
const FRONT={
 dino:u=>`<defs><radialGradient id="${u}b" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#8FE0A4"/><stop offset="1" stop-color="#5CBF7A"/></radialGradient></defs>
<path d="M72 94 Q94 98 98 82 Q90 90 74 88Z" fill="#5CBF7A"/>
<rect x="43" y="88" width="11" height="16" rx="5" fill="#5CBF7A"/><rect x="58" y="88" width="11" height="16" rx="5" fill="#5CBF7A"/>
<ellipse cx="56" cy="80" rx="22" ry="18" fill="url(#${u}b)"/><ellipse cx="56" cy="85" rx="13" ry="10" fill="#CFF5D8"/>
<ellipse cx="36" cy="80" rx="4" ry="6.5" transform="rotate(20 36 80)" fill="#5CBF7A"/><ellipse cx="76" cy="80" rx="4" ry="6.5" transform="rotate(-20 76 80)" fill="#5CBF7A"/>
<rect x="48" y="50" width="16" height="22" rx="8" fill="#6FCF8A"/>
<path d="M45 34 L49 20 L54 33Z M52 31 L56 16 L60 31Z M58 33 L63 20 L67 34Z" fill="#FF9A6B"/>
<ellipse cx="56" cy="44" rx="19" ry="16" fill="#6FCF8A"/><ellipse cx="50" cy="35" rx="6" ry="3" fill="#fff" opacity=".25"/>
${E(49,42)}${E(63,42)}${BL(44,68,49)}<path d="M50 51 Q56 56 62 51" stroke="#2F7A4E" stroke-width="2" fill="none" stroke-linecap="round"/>`,
 dragon:u=>`<defs><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4B8"/><stop offset="1" stop-color="#FFB33A"/></linearGradient><radialGradient id="${u}b" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#C6B0F8"/><stop offset="1" stop-color="#9A78EC"/></radialGradient></defs>
<path d="M44 74 Q22 40 10 52 Q20 56 18 66 Q30 64 40 80Z" fill="#FFB3D9" opacity=".95"/><path d="M68 74 Q90 40 102 52 Q92 56 94 66 Q82 64 72 80Z" fill="#FFC9E6" opacity=".95"/>
<path d="M72 96 Q92 100 96 86 Q88 92 74 90Z" fill="#9A78EC"/><path d="M95 80 L101 85 L94 89Z" fill="#FF8FC8"/>
<rect x="44" y="88" width="10" height="16" rx="5" fill="#8C6BDA"/><rect x="58" y="88" width="10" height="16" rx="5" fill="#8C6BDA"/>
<ellipse cx="56" cy="80" rx="21" ry="17" fill="url(#${u}b)"/><ellipse cx="56" cy="85" rx="12" ry="9" fill="#E6DCFF"/>
<rect x="48" y="52" width="16" height="20" rx="8" fill="#A98BF0"/>
<path d="M47 33 L44 18 L53 29Z M65 33 L68 18 L59 29Z" fill="url(#${u}g)"/>
<ellipse cx="56" cy="45" rx="18" ry="15" fill="#A98BF0"/><ellipse cx="50" cy="36" rx="6" ry="3" fill="#fff" opacity=".25"/>
${E(49,43)}${E(63,43)}${BL(44,50,50).replace('cx="50"','cx="68"')}<circle cx="53.5" cy="51" r="1.2" fill="#5A3A8A"/><circle cx="58.5" cy="51" r="1.2" fill="#5A3A8A"/><path d="M51 54 Q56 57.5 61 54" stroke="#5A3A8A" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
 bluebird:u=>`<defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC4F5"/><stop offset="1" stop-color="#4A96DC"/></linearGradient></defs>
<path d="M26 50 V57 M35 50 V57" stroke="#F2A040" stroke-width="2.4" stroke-linecap="round"/><path d="M23 57 H29 M32 57 H38" stroke="#F2A040" stroke-width="2" stroke-linecap="round"/>
<path d="M15 28 Q6 38 10 48 Q17 46 19 37Z" fill="#3A8AE0"/><path d="M46 28 Q55 38 51 48 Q44 46 42 37Z" fill="#3A8AE0"/>
<path d="M27 13 Q25 5 30 3 Q30 8 31 12Z" fill="#3A8AE0"/><path d="M30 12 Q32 5 37 5 Q35 10 33 13Z" fill="#4FA8F0"/>
<ellipse cx="30.5" cy="32" rx="17" ry="20" fill="url(#${u}b)"/><ellipse cx="30.5" cy="40" rx="10.5" ry="11" fill="#E8F6FF"/>
<path d="M22 17 Q30 14 38 17" stroke="#BFE4FF" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="24.5" cy="24" rx="2.6" ry="3.2" fill="#1E2A50"/><circle cx="25.4" cy="22.8" r="1" fill="#fff"/><ellipse cx="36.5" cy="24" rx="2.6" ry="3.2" fill="#1E2A50"/><circle cx="37.4" cy="22.8" r="1" fill="#fff"/>
<path d="M27.5 28 L33.5 28 L30.5 33Z" fill="#FFA43A"/><ellipse cx="21" cy="30" rx="2.6" ry="1.6" fill="#FF8FAB" opacity=".55"/><ellipse cx="40" cy="30" rx="2.6" ry="1.6" fill="#FF8FAB" opacity=".55"/>`,
 pigeon:u=>`<defs><radialGradient id="${u}b" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#E2DFF4"/><stop offset="1" stop-color="#C2BDE0"/></radialGradient></defs>
<path d="M47 86 V95 M57 86 V95" stroke="#FF9A6B" stroke-width="3" stroke-linecap="round"/>
<path d="M33 60 Q22 72 28 84 Q36 80 38 68Z" fill="#B3AED6"/><path d="M71 60 Q82 72 76 84 Q68 80 66 68Z" fill="#B3AED6"/>
<ellipse cx="52" cy="70" rx="20" ry="19" fill="url(#${u}b)"/>
<rect x="43" y="70" width="18" height="12" rx="2" fill="#FFF8EC" stroke="#E8C8A0" stroke-width="1.2"/><path d="M43 71 L52 77 L61 71" stroke="#E8C8A0" stroke-width="1.2" fill="none"/><circle cx="52" cy="77" r="2.2" fill="#FF6F8F"/>
<circle cx="52" cy="40" r="16" fill="#CFCBE8"/><ellipse cx="46" cy="31" rx="5" ry="2.6" fill="#fff" opacity=".35"/>
<path d="M38 50 Q52 60 66 50 Q64 58 52 60 Q40 58 38 50Z" fill="#7FD3B0" opacity=".9"/><path d="M42 54 Q52 58 62 54" stroke="#B99CFF" stroke-width="2.4" fill="none" opacity=".9"/>
<ellipse cx="46" cy="38" rx="3.6" ry="4.6" fill="#3A2A5C"/><circle cx="47.3" cy="36.4" r="1.5" fill="#fff"/><ellipse cx="58" cy="38" rx="3.6" ry="4.6" fill="#3A2A5C"/><circle cx="59.3" cy="36.4" r="1.5" fill="#fff"/>
<path d="M49 43 L55 43 L52 48Z" fill="#FFB36B"/>${BL(41,63,46)}`,
 squirrel31:u=>`<defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2CDB4"/><stop offset="1" stop-color="#BCA088"/></linearGradient><linearGradient id="${u}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEDFCA"/><stop offset="1" stop-color="#86694F"/></linearGradient><linearGradient id="${u}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A5C"/><stop offset="1" stop-color="#F2703A"/></linearGradient></defs>
<ellipse cx="66" cy="104" rx="30" ry="4" fill="#3A2A7A" opacity=".18"/>
<path d="M76 98 C104 98 114 72 106 50 C100 32 84 32 82 46 C90 50 94 62 88 74 C84 84 80 90 72 92Z" fill="url(#${u}t)"/><path d="M86 40 C94 34 104 40 106 52" stroke="#EEDFCA" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="57" cy="100" rx="7.4" ry="3.6" fill="#86694F"/><ellipse cx="75" cy="100" rx="7.4" ry="3.6" fill="#86694F"/>
<ellipse cx="66" cy="82" rx="17" ry="19" fill="url(#${u}b)"/><ellipse cx="66" cy="87" rx="10" ry="13" fill="url(#${u}o)"/>
<g transform="translate(66 76) scale(0.85)"><path d="M-6 -1 Q-6 9 0 11 Q6 9 6 -1Z" fill="#C88A4A"/><path d="M-7.4 -1 Q-7 -7 0 -7.4 Q7 -7 7.4 -1Z" fill="#8A5A34"/><path d="M0 -7.4 Q1 -10 3 -10.6" stroke="#6A4224" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>
<ellipse cx="59" cy="76" rx="4" ry="3.2" fill="#D9BFA4"/><ellipse cx="73" cy="76" rx="4" ry="3.2" fill="#D9BFA4"/>
<path d="M50 34 Q44 16 52 11 Q60 16 58 30Z" fill="#BCA088"/><path d="M52 31 Q48 19 52.6 15 Q57 19 57 30Z" fill="#F8CFB6"/><path d="M51.6 11.6 Q52 6 55.4 6.6" stroke="#86694F" stroke-width="2" stroke-linecap="round" fill="none"/>
<path d="M82 34 Q88 16 80 11 Q72 16 74 30Z" fill="#BCA088"/><path d="M80 31 Q84 19 79.4 15 Q75 19 75 30Z" fill="#F8CFB6"/><path d="M80.4 11.6 Q80 6 76.6 6.6" stroke="#86694F" stroke-width="2" stroke-linecap="round" fill="none"/>
<circle cx="66" cy="46" r="20" fill="url(#${u}b)"/><ellipse cx="66" cy="55" rx="10" ry="7" fill="#FFF5E8"/>
<ellipse cx="66" cy="51" rx="3" ry="2.4" fill="#6A3A2A"/><path d="M62 56 Q64 58.6 66 56 Q68 58.6 70 56" stroke="#6A3A2A" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="57.5" cy="43" rx="5" ry="6.2" fill="#3A2A5C"/><circle cx="59.2" cy="40.6" r="2" fill="#fff"/><ellipse cx="74.5" cy="43" rx="5" ry="6.2" fill="#3A2A5C"/><circle cx="76.2" cy="40.6" r="2" fill="#fff"/>
${BL(52,80,52)}`,
 camel9:u=>`<defs><radialGradient id="${u}b" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#FFF0D2"/><stop offset=".55" stop-color="#EFCB98"/><stop offset="1" stop-color="#D2A068"/></radialGradient><radialGradient id="${u}h" cx=".42" cy=".32" r=".8"><stop offset="0" stop-color="#FFF4DC"/><stop offset=".6" stop-color="#FBE4C0"/><stop offset="1" stop-color="#EFCB98"/></radialGradient></defs>
<ellipse cx="56" cy="110" rx="40" ry="4.6" fill="#2A2050" opacity=".16"/>
<path d="M18 106 Q14 82 32 74 Q36 62 46 64 Q52 66 56 70 Q60 66 66 64 Q76 62 80 74 Q98 82 94 106Z" fill="url(#${u}b)"/><path d="M36 70 Q40 66 46 67" stroke="#fff" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/>
<ellipse cx="38" cy="106" rx="13" ry="5.6" fill="#EFCB98"/><ellipse cx="74" cy="106" rx="13" ry="5.6" fill="#EFCB98"/><ellipse cx="28" cy="108" rx="4.2" ry="2.6" fill="#B88450"/><ellipse cx="84" cy="108" rx="4.2" ry="2.6" fill="#B88450"/>
<path d="M48 96 Q48 78 49 60 L63 60 Q64 78 64 96Z" fill="url(#${u}b)"/>
<path d="M47 66 Q56 72 65 66 L65 71 Q56 78 47 71Z" fill="#4FC4AE"/><path d="M53 74 Q53 70 56 70 Q59 70 59 74 L60 78 H52Z" fill="#FFCB4D"/><circle cx="56" cy="79" r="1.4" fill="#E0A030"/>
<ellipse cx="39" cy="26" rx="6" ry="4" fill="#D2A068" transform="rotate(-30 39 26)"/><ellipse cx="39.4" cy="26" rx="3.4" ry="2" fill="#F6B8A8" transform="rotate(-30 39.4 26)"/><ellipse cx="73" cy="26" rx="6" ry="4" fill="#D2A068" transform="rotate(30 73 26)"/><ellipse cx="72.6" cy="26" rx="3.4" ry="2" fill="#F6B8A8" transform="rotate(30 72.6 26)"/>
<path d="M40 36 Q39 18 56 17 Q73 18 72 36 Q74 48 70 56 Q64 64 56 64 Q48 64 42 56 Q38 48 40 36Z" fill="url(#${u}h)"/><ellipse cx="56" cy="53" rx="12.4" ry="9.6" fill="#FFF4E2"/>
<path d="M48 20 Q46 12 52 11 Q54 6 59 8 Q65 6 65 12 Q69 14 66 19 Q56 15 48 20Z" fill="#C08048"/>
<ellipse cx="48.6" cy="36.6" rx="4.1" ry="4.9" fill="#2A1612"/><ellipse cx="49.8" cy="34.7" rx="1.7" ry="1.8" fill="#fff"/><ellipse cx="63.4" cy="36.6" rx="4.1" ry="4.9" fill="#2A1612"/><ellipse cx="64.6" cy="34.7" rx="1.7" ry="1.8" fill="#fff"/>
<ellipse cx="52" cy="50" rx="1.6" ry="1" fill="#A87048"/><ellipse cx="60" cy="50" rx="1.6" ry="1" fill="#A87048"/><path d="M56 53 V55.4 M51.6 55.4 Q53.8 58 56 55.4 Q58.2 58 60.4 55.4" stroke="#5A3420" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<ellipse cx="42.4" cy="47" rx="3.6" ry="2.4" fill="#FF9FB8" opacity=".55"/><ellipse cx="69.6" cy="47" rx="3.6" ry="2.4" fill="#FF9FB8" opacity=".55"/>`};
// 7.4.6：轉身中間那一格的臉也換成新的眼睛、耳朵、頭毛（hero/pets9.js）
if(window.P9&&P9.ON()){const Q=(k,L)=>{const f=FRONT[k];FRONT[k]=u=>{let s=f(u);L.forEach(([x,y,g])=>{const i=s.indexOf(x),j=i<0?-1:s.indexOf(y,i);if(j>=0)s=s.slice(0,i)+g()+s.slice(j+y.length)});return s}},T=s=>`<g transform="translate(-24 0)">${s}</g>`,M=s=>`<g transform="translate(160 0) scale(-1 1)">${s}</g>`;
 Q('squirrel31',[['<ellipse cx="57.5" cy="43"','<circle cx="76.2" cy="40.6" r="2" fill="#fff"/>',()=>`<ellipse cx="57.4" cy="43.4" rx="7.4" ry="8.8" fill="#FFF8EC" opacity=".6"/><ellipse cx="74.6" cy="43.4" rx="7.4" ry="8.8" fill="#FFF8EC" opacity=".6"/>`+P9.eyes([[57.5,43,5.3,6.6],[74.5,43,5.3,6.6]],null,66,43)+`<path d="M50.6 38C52.8 32.4 57 29.2 62 28.2" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>`]]);
 Q('camel9',[['<path d="M47 66 Q56 72','fill="#E0A030"/>',()=>T(P9.cmScarf())],['<ellipse cx="39" cy="26"','transform="rotate(30 72.6 26)"/>',()=>T(P9.cmEar()+M(P9.cmEar()))],['<ellipse cx="56" cy="53"','fill="#FFF4E2"/>',()=>T(P9.cmHead())],['<path d="M48 20 Q46 12','fill="#C08048"/>',()=>T(P9.cmHair())],['<ellipse cx="48.6" cy="36.6"','<ellipse cx="64.6" cy="34.7" rx="1.7" ry="1.8" fill="#fff"/>',()=>P9.eyes([[48.4,36.8,4.7,5.7],[63.6,36.8,4.7,5.7]],null,56,36.8)+T(P9.cmLash())],['<ellipse cx="42.4" cy="47"','fill="#FF9FB8" opacity=".55"/>',()=>P9.bl(42.6,47.6,5,3.3)],['<ellipse cx="69.6" cy="47"','fill="#FF9FB8" opacity=".55"/>',()=>P9.bl(69.4,47.6,5,3.3)]])}
for(const k in FRONT){const D=P.DEF[k];if(D)D.front=FRONT[k]}
}catch(e){console.log('n28c_pets17',e)}}).toString()+')()')})();
