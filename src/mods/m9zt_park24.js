/* ================= 2.4 舊小遊戲每局變化＋規則修正（m9zt_park24.js）—— 2026-11-28 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 由 qa/v24/park24/src/mk.py 從 qa/v24/park24/src/*.js 組出來，不要直接改這個檔。說明見 dev/park24.md。配合 patches/9i_park24.py。
 * 小小郵差：社區、天氣、住戶每局換，信送到亮出信裡的東西；禮物 ps_newletter 愛心包裹。
 * 火箭飛行：目的地每局換（月亮、火星、木星、土星；禮物 rk_planet 海王星）、路上的東西、彩虹星星、到站小驚喜＋小知識。
 * 回收分類：場地每局換、東西跟著換；困難級偶爾有新桶「紙容器」；禮物 rc_newbin 舊衣回收箱。
 * 小超市收銀台：店、客人每局換；第 47 章以後加 50 元和找錢（10 元內）。浮沉小水盆：東西每局換（先出玩得少的）、每一樣都有小知識。
 * 小收集：park23 每套再加 4 樣＋有禮物才有的 1 樣；結束時優先送這一局相關的。角色不放大縮小（同名 keyframes 覆蓋）。
 * 存檔：V2.p24（每個小朋友一份）；沒有＝舊存檔，照常玩。台詞：lines/p24.tsv（P24_），沒錄音時只出字幕。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
/* ---- 00_head.js ---- */
/* ---------- 共用（node 產生樣張時也會載入這一段，所以這裡不碰畫面） ---------- */
let UID24=0;const uid=p=>'p24'+(p||'')+(++UID24).toString(36)+Math.random().toString(36).slice(2,5);
const f1=v=>(+v).toFixed(1);
const pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const lg=(i,a,b,x2=0,y2=1)=>`<linearGradient id="${i}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(i,a,b,cx=.38,cy=.34,r=.78)=>`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const hl=(x,y,rx,ry,r=-30,o=.55)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="#fff" opacity="${o}"/>`;
const eye=(x,y,r=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3A2A2A"/><circle cx="${f1(x+r*.35)}" cy="${f1(y-r*.4)}" r="${f1(r*.38)}" fill="#fff"/>`;
const blush=(x,y,r=2.6)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${f1(r*.62)}" fill="#FF9FB0" opacity=".6"/>`;
const shd=(cx,cy,rx)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${f1(rx*.13)}" fill="#3A2A5A" opacity=".16"/>`;
const W64=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
const starP=(x,y,R,k=.48)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?R*k:R;d+=(i?'L':'M')+f1(x+r*Math.cos(a))+' '+f1(y+r*Math.sin(a))}return d+'Z'};
const heartP=(x,y,r)=>`M${x} ${f1(y+r*.9)} Q${f1(x-r*1.3)} ${y} ${f1(x-r*.9)} ${f1(y-r*.6)} Q${f1(x-r*.4)} ${f1(y-r*1.1)} ${x} ${f1(y-r*.4)} Q${f1(x+r*.4)} ${f1(y-r*1.1)} ${f1(x+r*.9)} ${f1(y-r*.6)} Q${f1(x+r*1.3)} ${y} ${x} ${f1(y+r*.9)}Z`;
const sparkP=(x,y,r)=>`M${f1(x)} ${f1(y-r)} Q${f1(x+r*.18)} ${f1(y-r*.18)} ${f1(x+r)} ${f1(y)} Q${f1(x+r*.18)} ${f1(y+r*.18)} ${f1(x)} ${f1(y+r)} Q${f1(x-r*.18)} ${f1(y+r*.18)} ${f1(x-r)} ${f1(y)} Q${f1(x-r*.18)} ${f1(y-r*.18)} ${f1(x)} ${f1(y-r)}Z`;

/* ---- 01_data.js ---- */
/* ---------- 資料（node 也會載入：產生台詞表） ---------- */
/*P24LINES*/
const TX={
 "pp_wx_sun":"今天出大太陽！",
 "pp_wx_rain":"下雨了，鴿子撐著小雨傘送信！",
 "pp_wx_snow":"下雪了，房子都戴上白帽子！",
 "pp_wx_rainbow":"雨停了，天上有彩虹！",
 "pp_wx_wind":"起風了，樹葉飛來飛去！",
 "pp_wx_night":"今天晚上，星星亮晶晶！",
 "pp_parcel":"今天還有一個愛心包裹要送喔！",
 "pp_gift":"郵差有新的愛心包裹了！",
 "rk_go":"出發！今天要飛去",
 "rk_gift":"火箭可以飛到海王星了！",
 "rk_bonus":"吃到彩虹星星了！",
 "rc_gift":"回收站有新的舊衣回收箱了！",
 "rc_newbin":"今天多了一個新的桶子！",
 "ca_ask":"一共幾元？",
 "ca_change_ask":"客人付了十元，要找幾元？",
 "ca_thanks":"謝謝光臨！",
 "fs_fact":"小知識："
};
/*END*/
// 郵差：社區、天氣、住戶、驚喜
const PP24={
 hood:{town:{n:'小鎮',bg:['town','market'],roof:null,deco:'chim'},
  forest:{n:'森林',bg:['forest','garden','town'],roof:['#5FA86A','#3E7A4A','#8FD09A'],deco:'flower'},
  beach:{n:'海邊',bg:['p24beach','lake','town'],roof:['#4F8FD0','#2F5F9A','#8FC0F0'],deco:'shell'},
  snow:{n:'下雪的小村子',bg:['town','forest'],roof:['#8A70C8','#5A4A9A','#B8A8E8'],deco:'snow'}},
 // 天氣：社區是下雪就一定是雪；晚上的背景不出太陽、彩虹
 wx:['sun','rain','rainbow','wind'],wxNight:['rain','wind','night'],
 nightBG:['town','forest','lake','sea','market35night','camp40night'],
 res:['kitten','bunny','dog','duck','bear','squirrel','hedgehog','pig','owl','deer','sheep','penguin','monkey','redpanda44','otter48','frog','hen','turtle'],
 // 信送到了：住戶拿到的東西（只是圖，不念）
 inLetter:['💌','🎂','🌷','🎨','🌻','🍓','⭐','🎈'],
 // 愛心包裹裡的驚喜（有台詞）
 parcel:[['🎂','生日蛋糕'],['🧸','小熊玩偶'],['🎈','好多氣球'],['🌷','一束花'],['🎨','畫畫顏料'],['📚','故事書']]
};
const PPCOL={red:'紅色',blue:'藍色',yellow:'黃色',green:'綠色'},PPICO={apple:'蘋果',fish:'小魚',flower:'花',star:'星星'};
const ppParcelQ=(c,i,mode)=>mode==='easy'?`這個包裹，要送到${c}的門！`:mode==='mid'?`這個包裹，要送到屋頂有${i}的家！`:`這個包裹，要送到${c}的門，屋頂有${i}的家！`;
// 火箭：目的地
const RK24={
 order:['moon','mars','jupiter','saturn'],gift:'neptune',
 P:{moon:{n:'月亮',sky:['#0B0F33','#1E1B5A','#3A2A7A'],fact:'月亮上沒有風，也不會下雨，腳印可以留好久好久！',sur:'月亮上的腳印'},
  mars:{n:'火星',sky:['#1A0E2E','#3A1E4A','#6A2E4A'],fact:'火星的沙土裡有像鐵鏽一樣的東西，所以看起來紅紅的！',sur:'紅紅的沙'},
  jupiter:{n:'木星',sky:['#0E1030','#2A2050','#5A3A5A'],fact:'木星是太陽系最大的行星，還有好多好多衛星！',sur:'好多衛星'},
  saturn:{n:'土星',sky:['#0D1236','#26205E','#4A3A70'],fact:'土星的光環，是好多冰塊和石頭排成的！',sur:'光環的冰塊'},
  neptune:{n:'海王星',sky:['#071438','#122A6A','#1E4A9A'],fact:'海王星離太陽最遠，藍藍的，風好大好大！',sur:'大風'}},
 fly:['sat','comet','shoot']  // 小行星（rock）不放：跟要躲的隕石長得太像，小朋友會以為要躲
};
const rkGoLine=k=>`出發！今天要飛去${RK24.P[k].n}！`;
const rkArrLine=k=>`抵達${RK24.P[k].n}！你好厲害！`;
// 回收：場地、新東西、新桶子
const RC24={
 scene:{park:{n:'公園',bg:['park49','garden','town'],helper:'bear',want:['news','pet','alcan','cup','tissue','mask','banana','straw','snack','tincan']},
  beach:{n:'海邊',bg:['p24beach','lake'],helper:'turtle',want:['pet','alcan','glass','straw','snack','tincan','chopsticks','cup']},
  kitchen:{n:'廚房',bg:['kitchen33','home31'],helper:'kitten',want:['banana','rice','leaf','applecore','milkbox','jamjar','tincan','bowl','tetra','shampoo']},
  school:{n:'教室',bg:['school15','library42'],helper:'owl',want:['news','box','pen','tetra','tissue','milkbox','bowl','pet','books']}},
 // [id, 名字, 圖, 簡單, 中等, 困難]（clothes／paperc 只有那個桶子在的時候才出）
 items:[['straw','用過的吸管','i:p24straw','trash','trash',null],['snack','零食包裝袋','i:p24snack','trash','trash',null],
  ['bowl','洗乾淨的紙碗','i:p24bowl','recycle','recycle','paperc'],['books','舊書','📚','recycle','recycle','paper'],
  ['shirt','舊衣服','👕','clothes','clothes','clothes'],['dress','舊洋裝','👗','clothes','clothes','clothes'],['coat','舊外套','🧥','clothes','clothes','clothes']],
 // 困難級的紙容器（原本困難不出鋁箔包、牛奶紙盒；有紙容器桶的那一局才出）
 paperc:['tetra','milkbox','bowl'],
 bins:{clothes:['clothes','舊衣回收','#B98AE8','#8A5CC8'],paperc:['paperc','紙容器','#F38BB5','#D0608E']},
 binName:{recycle:'資源回收',trash:'一般垃圾',food:'廚餘',paper:'紙類',plastic:'塑膠類',can:'鐵鋁罐',glass:'玻璃類',clothes:'舊衣回收',paperc:'紙容器'},
 // 原本（含 4.x 新增）東西的名字，產生「放進」台詞用
 old:{tetra:'鋁箔包',milkbox:'牛奶紙盒'}
};
// 收銀台：店、客人、50 元、找錢
const CA24={
 shop:{fruit:{n:'水果店',it:[['🍎','蘋果'],['🍌','香蕉'],['🍇','葡萄'],['🍊','橘子'],['🍓','草莓'],['🍉','西瓜']]},
  bakery:{n:'麵包店',it:[['🍞','麵包'],['🍪','餅乾'],['🍩','甜甜圈'],['🥛','牛奶'],['🍦','冰淇淋']]},
  book:{n:'文具店',it:[['✏️','鉛筆'],['📒','筆記本'],['🎨','顏料'],['📚','故事書']]},
  toy:{n:'玩具店',it:[['🧸','小熊'],['🎈','氣球'],['⚽','足球'],['🎨','畫畫顏料']]}},
 // 50 元的東西（跟著店）
 big:{fruit:[['🍉','大西瓜']],bakery:[['🎂','蛋糕']],book:[['📚','故事書']],toy:[['🧸','小熊'],['⚽','足球']]},
 guest:{pig:'小豬',bunny:'小兔子',bear:'小熊',duck:'小鴨子',kitten:'小貓',mouse:'小老鼠',dog:'小狗',squirrel:'小松鼠',hen:'母雞',sheep:'小綿羊',cow:'乳牛',penguin:'企鵝',giraffe:'長頸鹿',elephant:'大象',monkey:'小猴子',sloth:'樹懶',redpanda44:'小貓熊',otter48:'海獺',hippo43:'河馬',owl:'貓頭鷹',deer:'小鹿',hedgehog:'刺蝟',frog:'青蛙',turtle:'烏龜'}
};
const caShopLine=k=>`今天是${CA24.shop[k].n}！`;
const caGuestLine=k=>`${CA24.guest[k]}來買東西了！`;
// 浮沉：新東西、每一樣的小知識
const FS24={
 // [id, 名字, 會浮?, 浮的高度, 圖的來源]
 items:[['egg','雞蛋',0,0,'🥚'],['melon','西瓜',1,.05,'🍉'],['grape','葡萄',0,0,'🍇'],['cap','塑膠瓶蓋',1,-.16,'p24cap'],['clip','迴紋針',0,0,'p24clip']],
 fact:{block:'木頭比水輕，所以會浮起來！',leaf:'樹葉又輕又薄，會浮在水上！',feather:'羽毛好輕好輕，會浮在水上！',pingpong:'乒乓球裡面都是空氣，所以會浮起來！',
  duck:'塑膠小鴨裡面有空氣，所以會浮起來！',cork:'軟木塞裡有很多小小的空氣，所以會浮起來！',stone:'石頭比水重，所以會沉下去！',spoon:'鐵做的湯匙比水重，會沉下去！',
  marble:'彈珠是玻璃做的，比水重，會沉下去！',key:'鑰匙是金屬做的，比水重，會沉下去！',coin:'硬幣是金屬做的，小小的也會沉下去！',
  apple:'蘋果裡面有空氣，所以會浮起來！',sponge:'海綿有好多小洞，裡面有空氣，會浮起來！',pencil:'鉛筆外面是木頭，所以會浮起來！',screw:'鐵做的螺絲比水重，會沉下去！',toycar:'鐵做的小汽車比水重，會沉下去！',
  egg:'新鮮的雞蛋放進清水裡，會沉下去！',melon:'西瓜雖然很大，可是會浮起來喔！',grape:'葡萄小小的，可是比水重一點，會沉下去！',cap:'塑膠瓶蓋很輕，會浮在水上！',clip:'迴紋針是鐵做的，會沉下去！'}
};
const fsQ24=n=>`${n}，會浮起來，還是沉下去？`,fsA24=(n,f)=>`${n}會${f?'浮起來':'沉下去'}！`;
// 全部會念的句子（產生 lines/p24.tsv 用；遊戲裡不用）
function allLines24(){const L=[];const add=(k,t)=>L.push([k,t]);
 Object.entries(TX).forEach(([k,v])=>{if(k!=='rk_go'&&k!=='fs_fact')add(k,v)});
 PP24.parcel.forEach(([e,n],i)=>add('pp_in'+i,`包裹裡是${n}！`));
 const C=Object.values(PPCOL),I=Object.values(PPICO);C.forEach((c,a)=>add('pp_qe'+a,ppParcelQ(c,'','easy')));I.forEach((i,b)=>add('pp_qm'+b,ppParcelQ('',i,'mid')));C.forEach((c,a)=>I.forEach((i,b)=>add('pp_qh'+a+b,ppParcelQ(c,i,'hard'))));
 Object.keys(RK24.P).forEach(k=>{add('rk_go_'+k,rkGoLine(k));if(k!=='moon')add('rk_arr_'+k,rkArrLine(k));add('rk_fact_'+k,RK24.P[k].fact)});
 RC24.items.forEach(([id,n,_,a,b,c])=>{add('rc_n_'+id,n);add('rc_q_'+id,`${n}，要放進哪一個桶子呢？`);add('rc_h_'+id,`${n}，要放進發光的桶子喔！`);[...new Set([a,b,c].filter(Boolean))].forEach(x=>add('rc_a_'+id+'_'+x,`${n}放進${RC24.binName[x]}！`))});
 Object.entries(RC24.old).forEach(([id,n])=>add('rc_a_'+id+'_paperc',`${n}放進紙容器！`));
 Object.values(RC24.bins).forEach(b=>add('rc_bin_'+b[0],b[1]));
 Object.keys(RC24.scene).forEach(k=>add('rc_sc_'+k,`今天在${RC24.scene[k].n}做回收！`));
 Object.keys(CA24.shop).forEach(k=>add('ca_shop_'+k,caShopLine(k)));Object.keys(CA24.guest).forEach(k=>add('ca_g_'+k,caGuestLine(k)));
 [50,55,60,100].forEach(t=>add('ca_t'+t,`一共${t}元！`));[1,2,3,4,5].forEach(n=>add('ca_c'+n,`找你${n}元！`));
 FS24.items.forEach(([id,n,f])=>{add('fs_n_'+id,n);add('fs_q_'+id,fsQ24(n));add('fs_a_'+id,fsA24(n,f))});
 Object.entries(FS24.fact).forEach(([k,v])=>add('fs_f_'+k,v));
 return L}

/* ---- 02_art.js ---- */
/* ---------- 新美術（全部程式畫 SVG；平塗＋柔和漸層、白色亮點、沒有黑色描邊；漸層 id 每次都新的） ---------- */
const A24={};
/* ===== 星球（64×64，中心 32,32，半徑約 20；土星的光環比較寬） ===== */
const PL={
 moon:u=>`<defs>${rg(u+'m','#FFF8E0','#DCD0EE')}</defs><circle cx="32" cy="32" r="20" fill="url(#${u}m)"/><circle cx="25" cy="27" r="4.4" fill="#D2C6E8"/><circle cx="38" cy="38" r="5.4" fill="#D2C6E8"/><circle cx="39" cy="24" r="2.4" fill="#D2C6E8"/><circle cx="26" cy="40" r="2" fill="#D2C6E8"/>${hl(25,22,4,2.4,-30,.7)}`,
 mars:u=>`<defs>${rg(u+'r','#FFB894','#D2553A')}</defs><circle cx="32" cy="32" r="20" fill="url(#${u}r)"/><path d="M15 34 Q22 30 28 35 Q24 41 17 40Z M34 22 Q42 20 46 26 Q40 29 35 27Z M33 42 Q40 39 46 43 Q41 48 35 47Z" fill="#B8432E" opacity=".45"/><ellipse cx="32" cy="13.6" rx="6" ry="2.2" fill="#FFFFFF" opacity=".9"/>${hl(24,23,4,2.4,-30,.55)}`,
 jupiter:u=>`<defs>${rg(u+'j','#FBE6C4','#D69A66')}<clipPath id="${u}c"><circle cx="32" cy="32" r="21"/></clipPath></defs><circle cx="32" cy="32" r="21" fill="url(#${u}j)"/><g clip-path="url(#${u}c)" opacity=".85"><path d="M8 20 Q32 16 56 20 V24 Q32 21 8 25Z" fill="#E0A877"/><path d="M8 29 Q32 26 56 30 V34 Q32 31 8 34Z" fill="#C88656"/><path d="M8 39 Q32 37 56 40 V44 Q32 42 8 45Z" fill="#E6B486"/></g><ellipse cx="40" cy="37" rx="6" ry="3.6" fill="#E46E4A"/><ellipse cx="40" cy="36.4" rx="3.4" ry="1.8" fill="#F49A78"/>${hl(24,22,4,2.4,-30,.6)}`,
 saturn:u=>`<defs>${rg(u+'s','#FFEFC8','#E6AE62')}${lg(u+'g','#F7E2B4','#D6AE72',1,0)}</defs><path d="M6 36 Q32 22 58 28" stroke="url(#${u}g)" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/><circle cx="32" cy="31" r="15" fill="url(#${u}s)"/><path d="M18 28 Q32 25 46 28" stroke="#F2CF96" stroke-width="2.4" fill="none" opacity=".8"/><path d="M18 36 Q32 33 46 36" stroke="#DCA866" stroke-width="2" fill="none" opacity=".6"/><path d="M58 28 Q62 34 46 40 Q32 45 14 42 Q4 40 6 36" stroke="url(#${u}g)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M57 29.4 Q59 33 46 37.4 Q32 41.6 15 39.6" stroke="#FFF6DE" stroke-width="1.2" fill="none" opacity=".8"/>${hl(26,24,3.4,2,-30,.65)}`,
 neptune:u=>`<defs>${rg(u+'n','#A8DEFF','#2C5AD0')}<clipPath id="${u}c"><circle cx="32" cy="32" r="20"/></clipPath></defs><circle cx="32" cy="32" r="20" fill="url(#${u}n)"/><g clip-path="url(#${u}c)"><path d="M10 26 Q32 22 54 27" stroke="#7FB8F8" stroke-width="3" fill="none" opacity=".7"/><path d="M10 38 Q32 35 54 39" stroke="#7FB8F8" stroke-width="2.6" fill="none" opacity=".6"/><path d="M22 44 Q30 42 38 45" stroke="#FFFFFF" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/></g><ellipse cx="38" cy="33" rx="5" ry="3" fill="#1E3E9A" opacity=".7"/><path d="M33 30 Q38 28 43 30" stroke="#FFFFFF" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/>${hl(24,22,4,2.4,-30,.6)}`
};
A24.planet=(k,u)=>(PL[k]||PL.moon)(u||uid('pl'));
// 太空貼紙（深藍圓底＋小星星）
const spaceBg=inner=>`<circle cx="32" cy="32" r="28" fill="#2E2A70"/>${[[12,16,1.4],[52,14,1.2],[50,50,1.5],[14,48,1.1],[44,8,.9]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF6D8"/>`).join('')}<g transform="translate(32 32) scale(.86) translate(-32 -32)">${inner}</g>`;
/* ===== 火箭路上的東西（畫在畫布上用 Path2D；樣張也用同一組形狀） ===== */
// 每樣：[[路徑, 顏色, 透明度], ...]，座標 0～64
const FLY={
 sat:[['M20 26 H8 V38 H20Z M44 26 H56 V38 H44Z','#7FA8F0',1],['M10 29 H18 M10 32 H18 M10 35 H18 M46 29 H54 M46 32 H54 M46 35 H54','#C8DCFF',1,'s'],['M22 24 H42 V40 H22Z','#F0F2FA',1],['M20 32 H22 M42 32 H44','#B8C0D8',1,'s'],['M32 24 V14','#B8C0D8',1,'s'],['M32 15 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0','#FF8A8A',1],['M26 28 H38 V36 H26Z','#FFD24D',1],['M27 29 H31 V31 H27Z','#FFFFFF',.8]],
 comet:[['M40 26 L6 50 L10 40 L4 42Z','#9ADCF6',.45],['M40 24 L10 46','#BFEFFF',.6,'s6'],['M40 24 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0','#FFFFFF',1],['M37 21 m-2.4 0 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0','#E0F6FF',1]],
 shoot:[['M44 20 L12 44','#FFE9A8',.5,'s4'],[starP(46,19,8),'#FFE27A',1],[sparkP(43,16,2),'#FFFFFF',.9]],
 rock:[['M14 36 Q10 26 20 22 Q30 16 40 22 Q50 28 46 38 Q42 46 30 46 Q18 46 14 36Z','#A48CB8',1],['M22 30 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M36 36 m-2.4 0 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0','#8A72A0',1],['M20 26 Q26 22 32 23','#FFFFFF',.4,'s3']],
 // 可以吃的「彩虹星星」（一顆算 3 顆星星）
 bonus:[[starP(32,33,22),'#FF9FC8',1],[starP(32,33,16),'#FFD24D',1],[starP(32,33,10),'#8EE0C0',1],[sparkP(25,25,3.4),'#FFFFFF',.9]]
};
A24.flySVG=k=>(FLY[k]||[]).map(([d,c,o,s])=>s?`<path d="${d}" stroke="${c}" stroke-width="${s==='s'?1.6:+s.slice(1)||2.4}" fill="none" stroke-linecap="round" opacity="${o}"/>`:`<path d="${d}" fill="${c}" opacity="${o}"/>`).join('');
A24.FLY=FLY;
/* ===== 到站的小驚喜（大圖：星球＋一樣小東西；120×90） ===== */
A24.arrive=(k)=>{const u=uid('ar');const big=`<g transform="translate(30 6) scale(1.25)">${A24.planet(k,u)}</g>`;let x='';
 if(k==='moon')x=[[18,70,-10],[30,76,8],[44,71,-6],[58,77,10]].map(([X,Y,R])=>`<g transform="translate(${X} ${Y}) rotate(${R})"><rect x="-4" y="-6" width="8" height="12" rx="4" fill="#CFC2E6"/><path d="M-3 -2 H3 M-3 1 H3 M-3 4 H3" stroke="#B8A8D8" stroke-width="1" /></g>`).join('');
 else if(k==='jupiter')x=`<ellipse cx="70" cy="46" rx="50" ry="14" fill="none" stroke="#FFE9B8" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7"/>${[[22,50,4],[112,40,3.4],[96,58,3],[44,34,2.6]].map(([X,Y,r])=>`<circle cx="${X}" cy="${Y}" r="${r}" fill="#F2E6D8"/><circle cx="${X-r*.3}" cy="${Y-r*.3}" r="${r*.35}" fill="#FFFFFF" opacity=".8"/>`).join('')}`;
 else if(k==='saturn')x=[[20,58],[30,64],[110,40],[100,30],[90,62],[16,44]].map(([X,Y],i)=>`<path d="M${X} ${Y-3} L${X+3} ${Y} L${X} ${Y+3} L${X-3} ${Y}Z" fill="${i%2?'#E0F2FF':'#FFFFFF'}"/>`).join('');
 else if(k==='neptune')x=`<path d="M8 30 Q26 22 40 30 Q30 34 24 30" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M84 66 Q100 58 114 64 Q106 70 100 66" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M92 20 Q104 14 114 20" stroke="#BFE6FF" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 else if(k==='mars')x=`<path d="M0 84 Q30 70 60 80 Q90 88 120 76 V90 H0Z" fill="#E87A54"/><path d="M10 82 Q30 76 46 80" stroke="#FFB08A" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 return `<svg viewBox="0 0 120 90" aria-hidden="true"><rect width="120" height="90" rx="14" fill="#2E2A70"/>${[[10,12],[104,10],[112,76],[8,58],[60,8]].map(([X,Y])=>`<circle cx="${X}" cy="${Y}" r="1.3" fill="#FFF6D8"/>`).join('')}${big}${x}</svg>`};
/* ===== 禮物三樣（64×64） ===== */
// 郵差的愛心包裹：牛皮紙盒＋粉紅緞帶＋愛心吊牌
A24.parcel=u=>{u=u||uid('pc');return `<defs>${lg(u+'b','#F6D2A0','#DCA868')}${lg(u+'t','#FFE2BC','#F2C48A')}</defs>${shd(32,58,22)}<path d="M10 26 L32 18 L54 26 V50 L32 58 L10 50Z" fill="url(#${u}b)"/><path d="M10 26 L32 34 L54 26 L32 18Z" fill="url(#${u}t)"/><path d="M32 34 V58" stroke="#C98E52" stroke-width="1.4" opacity=".6"/><path d="M19 22.6 L41 30.6 V54.4 M45 22.6 L23 30.6 V54.4" stroke="#FF7FA8" stroke-width="4" fill="none" stroke-linejoin="round"/><path d="M32 18 Q24 9 20 13 Q18 18 32 19 Q46 18 44 13 Q40 9 32 18Z" fill="#FF6F96"/><circle cx="32" cy="18.4" r="2.6" fill="#FF9FBE"/><path d="M41 31 L46 44" stroke="#C8A0B8" stroke-width="1.2"/><path d="${heartP(47,47,5.6)}" fill="#FF5F8A"/>${hl(44,44.6,1.4,2.2,-30,.75)}${hl(16,34,1.6,5,0,.45)}`};
// 藍色的海王星（貼紙樣式）
A24.neptuneGift=u=>spaceBg(A24.planet('neptune',u||uid('nt')));
// 舊衣回收箱：紫色箱子＋投入口＋白色衣服圖案
A24.clothesBin=u=>{u=u||uid('cb');return `<defs>${lg(u+'a','#CDA8F6','#9A6AD8')}</defs>${shd(32,59,20)}<path d="M14 22 Q14 16 20 16 H44 Q50 16 50 22 V54 Q50 58 46 58 H18 Q14 58 14 54Z" fill="url(#${u}a)"/><path d="M14 22 Q14 16 20 16 H44 Q50 16 50 22 V26 H14Z" fill="#8A58C8"/><rect x="21" y="19.4" width="22" height="4" rx="2" fill="#5E3A9A"/><path d="M24 33 L29 30 H35 L40 33 L43 38 L39 40 V50 H25 V40 L21 38Z" fill="#FFFFFF"/><path d="M29 30 Q32 33 35 30" stroke="#E0D0F6" stroke-width="1.4" fill="none"/><path d="M18 30 V52" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>`};
/* ===== 回收：新桶子的圖案（中心 0,0，約 ±12，白色）、新東西 ===== */
A24.binIco={
 clothes:`<path d="M-9.6 -6 L-4 -9.6 H4 L9.6 -6 L12.4 -0.4 L8 1.6 V10.8 H-8 V1.6 L-12.4 -0.4Z" fill="#FFFFFF"/><path d="M-4 -9.6 Q0 -5.6 4 -9.6" stroke="#E6D8FA" stroke-width="1.6" fill="none"/>`,
 paperc:`<path d="M-7.2 -6 L-3.6 -12 H3.6 L7.2 -6 V12 H-7.2Z" fill="#FFFFFF"/><path d="M-7.2 -6 H7.2" stroke="#FFD6E6" stroke-width="1.6"/><rect x="-7.2" y="0" width="14.4" height="5.4" fill="#FFB8D2"/><path d="M-1.6 -12 V-15" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>`};
A24.item={
 // 用過的塑膠吸管（一般垃圾）
 straw:u=>`${shd(32,58,18)}<path d="M18 54 L36 22 Q38 18 42 14 L48 8" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 54 L36 22 Q38 18 42 14 L48 8" stroke="#FF8FB8" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><path d="M20 49 L34 24" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`,
 // 零食包裝袋（一般垃圾；沒有品牌）
 snack:u=>{u=u||uid('sn');return `<defs>${lg(u+'a','#9AD8FF','#5A9AE8')}</defs>${shd(32,59,18)}<path d="M16 12 L20 9 L24 12 L28 9 L32 12 L36 9 L40 12 L44 9 L48 12 Q46 34 48 56 L44 59 L40 56 L36 59 L32 56 L28 59 L24 56 L20 59 L16 56 Q18 34 16 12Z" fill="url(#${u}a)"/><path d="${starP(32,33,9)}" fill="#FFD24D"/><circle cx="25" cy="46" r="3" fill="#FFB0C8"/><circle cx="40" cy="22" r="2.4" fill="#FFB0C8"/><path d="M20 16 Q19 34 21 52" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".5"/>`},
 // 洗乾淨的紙碗（紙容器）
 bowl:u=>`${shd(32,56,22)}<path d="M8 30 H56 Q55 50 40 54 H24 Q9 50 8 30Z" fill="#FFFFFF"/><ellipse cx="32" cy="30" rx="24" ry="5" fill="#F4F0FA"/><ellipse cx="32" cy="30.4" rx="20" ry="3.4" fill="#E6E0F2"/><path d="M14 38 Q32 44 50 38" stroke="#FF9FB8" stroke-width="2.4" fill="none" stroke-dasharray="4 3"/><path d="M13 34 Q16 46 24 50" stroke="#EEE8F6" stroke-width="2" fill="none"/>`,
 // 浮沉：塑膠瓶蓋（浮）、迴紋針（沉）
 cap:u=>{u=u||uid('cp');return `<defs>${lg(u+'a','#7FD8A8','#3FA870')}</defs><path d="M14 26 Q14 22 18 22 H46 Q50 22 50 26 V40 Q50 44 46 44 H18 Q14 44 14 40Z" fill="url(#${u}a)"/>${[18,23,28,33,38,43].map(x=>`<path d="M${x+1} 25 V41" stroke="#2E8A58" stroke-width="1.6" opacity=".5"/>`).join('')}<ellipse cx="32" cy="22.4" rx="18" ry="3" fill="#9AE8C0"/>${hl(21,30,1.6,5,0,.6)}`},
 clip:u=>`<path d="M24 50 V18 Q24 10 32 10 Q40 10 40 18 V44 Q40 50 34 50 Q28 50 28 44 V22" stroke="#9AA8C0" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 50 V18 Q24 10 32 10 Q40 10 40 18 V44 Q40 50 34 50 Q28 50 28 44 V22" stroke="#E0E8F4" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
};
/* ===== 郵差：房子的小裝飾（房子座標 100×124）、天氣、雨傘 ===== */
A24.house={
 snow:`<path d="M2 52 L50 5 L98 52 Q95 57 91 53 Q88 58 84 53 L50 17 L16 53 Q12 58 9 53 Q5 57 2 52Z" fill="#FFFFFF" opacity=".96"/><path d="M50 5 L42 13 Q46 11 50 14 Q54 11 58 13Z" fill="#EEF4FF"/><circle cx="30" cy="31" r="1.6" fill="#E4ECFF"/><circle cx="70" cy="31" r="1.6" fill="#E4ECFF"/>`,
 chim:`<rect x="70" y="16" width="11" height="22" rx="2" fill="#C88A6A"/><rect x="68" y="13" width="15" height="5" rx="2" fill="#A86A4E"/><circle cx="78" cy="7" r="4" fill="#FFFFFF" opacity=".8"/><circle cx="84" cy="2" r="3" fill="#FFFFFF" opacity=".6"/>`,
 flower:`<rect x="15" y="80" width="21" height="6" rx="2" fill="#C88A5A"/><rect x="64" y="80" width="21" height="6" rx="2" fill="#C88A5A"/>${[[19,78,'#FF8FB8'],[25.5,77,'#FFD24D'],[32,78,'#FF8FB8'],[68,78,'#B99CFF'],[74.5,77,'#FF8FB8'],[81,78,'#FFD24D']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.1" fill="#FFF6D0"/>`).join('')}`,
 shell:`<path d="M16 116 Q16 108 22 108 Q28 108 28 116Z" fill="#FFD0DC"/><path d="M22 116 V109 M19 116 L20 110 M25 116 L24 110" stroke="#F49AB6" stroke-width="1"/><path d="M76 116 L80 110 L84 116Z" fill="#FFB8A0"/>`
};
A24.wx={
 drop:`<path d="M6 0 Q12 9 12 13 Q12 18 6 18 Q0 18 0 13 Q0 9 6 0Z" fill="#9AD4FF"/><ellipse cx="4" cy="12" rx="1.4" ry="2.6" fill="#FFFFFF" opacity=".7"/>`,
 flake:`<g stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"><path d="M9 1 V17 M2 5 L16 13 M2 13 L16 5"/></g><circle cx="9" cy="9" r="2.2" fill="#FFFFFF"/>`,
 leaf:`<path d="M2 16 Q0 4 16 2 Q18 14 2 16Z" fill="#8EDB7A"/><path d="M2 16 L12 6" stroke="#5FB05A" stroke-width="1.4"/>`,
 sun:u=>`<defs>${rg(u+'s','#FFF6C0','#FFC93C')}</defs>${Array.from({length:10},(_,i)=>{const a=i*36*Math.PI/180;return `<path d="M${f1(40+26*Math.cos(a))} ${f1(40+26*Math.sin(a))} L${f1(40+36*Math.cos(a))} ${f1(40+36*Math.sin(a))}" stroke="#FFD24D" stroke-width="5" stroke-linecap="round" opacity=".85"/>`}).join('')}<circle cx="40" cy="40" r="20" fill="url(#${u}s)"/>${hl(33,33,4,2.6,-30,.7)}`,
 cloud:`<path d="M10 34 Q4 34 4 27 Q4 20 12 20 Q14 10 26 11 Q35 6 42 14 Q54 13 54 24 Q60 27 58 32 Q56 36 50 35Z" fill="#FFFFFF" opacity=".92"/>`,
 rainbow:['#FF8A8A','#FFC24D','#FFE57A','#8EDB7A','#7FC4FF','#B99CFF'].map((c,i)=>`<path d="M${8+i*7} 110 A${92-i*7} ${92-i*7} 0 0 1 ${192-i*7} 110" stroke="${c}" stroke-width="7" fill="none" opacity=".75"/>`).join('')
};
// 鴿子撐的小雨傘
A24.umb=u=>{u=u||uid('ub');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u+'a','#FF9FC8','#E8609A')}</defs><path d="M6 30 Q8 8 32 6 Q56 8 58 30 Q52 26 45 30 Q39 25 32 30 Q25 25 19 30 Q12 26 6 30Z" fill="url(#${u}a)"/><path d="M32 6 Q24 16 19 30 M32 6 Q40 16 45 30" stroke="#FFD0E4" stroke-width="1.6" fill="none"/><path d="M32 30 V54 Q32 59 27 58" stroke="#8A6ABE" stroke-width="3" fill="none" stroke-linecap="round"/>${hl(18,16,2,5,30,.6)}</svg>`};
// 愛心包裹放在信的位置（132×92，跟信一樣大；郵戳圈畫在右邊，跟信一樣）
A24.parcelLetter=(stamp)=>{const u=uid('pl');return `<svg viewBox="0 0 132 92" aria-hidden="true"><defs>${lg(u+'b','#F8D8A8','#E0AE70')}</defs><rect x="6" y="10" width="122" height="80" rx="8" fill="#000" opacity=".16"/><rect x="2" y="6" width="122" height="80" rx="8" fill="url(#${u}b)"/><path d="M2 40 H124 M50 6 V86" stroke="#FF7FA8" stroke-width="7"/><path d="M50 40 Q34 24 28 30 Q24 38 50 41 Q76 38 72 30 Q66 24 50 40Z" fill="#FF6F96"/><circle cx="50" cy="40.4" r="4" fill="#FF9FBE"/><path d="${heartP(22,66,7)}" fill="#FF5F8A"/>${hl(12,20,2,6,0,.4)}${stamp||''}</svg>`};
/* ===== 小收集（每套多幾樣；64×64） ===== */
const stampF=(u,inner,bg)=>`<defs>${lg(u+'s',bg[0],bg[1])}</defs><rect x="4" y="4" width="56" height="56" rx="2" fill="#FFFFFF"/>${Array.from({length:7},(_,i)=>`<circle cx="${f1(6+i*8.67)}" cy="4" r="2.4" fill="#E8E0F4"/><circle cx="${f1(6+i*8.67)}" cy="60" r="2.4" fill="#E8E0F4"/><circle cx="4" cy="${f1(6+i*8.67)}" r="2.4" fill="#E8E0F4"/><circle cx="60" cy="${f1(6+i*8.67)}" r="2.4" fill="#E8E0F4"/>`).join('')}<rect x="10" y="10" width="44" height="44" rx="4" fill="url(#${u}s)"/>${inner}`;
const badge=(c1,c2,inner)=>`<circle cx="32" cy="32" r="26" fill="${c1}"/><circle cx="32" cy="32" r="20" fill="${c2}"/>${inner}`;
const ring=(bg,inner)=>`<circle cx="32" cy="32" r="27" fill="${bg}"/>${inner}`;
A24.more={
 postgame:{
  st_rain:['雨傘郵票',u=>stampF(u,`<g transform="translate(14 12) scale(.56)">${A24.umb(u+'x').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>${[[18,46],[30,50],[42,46]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.4)">${A24.wx.drop}</g>`).join('')}`,['#EAF4FF','#C8E0FF'])],
  st_snow:['雪花郵票',u=>stampF(u,`<g transform="translate(17 17) scale(1.66)">${A24.wx.flake}</g>`,['#E4ECFF','#B8C8F4'])],
  st_wave:['海浪郵票',u=>stampF(u,`<path d="M10 40 Q18 30 26 38 Q34 46 42 36 Q48 30 54 36 V54 H10Z" fill="#5FB4E8"/><path d="M10 46 Q20 40 30 46 Q40 52 54 44" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".8"/><circle cx="40" cy="22" r="6" fill="#FFD24D"/>`,['#FFF6E0','#DDF2FF'])],
  st_tree:['大樹郵票',u=>stampF(u,`<rect x="29" y="34" width="6" height="16" rx="2" fill="#B07A4A"/><circle cx="32" cy="28" r="12" fill="#6FCF7A"/><circle cx="24" cy="32" r="7" fill="#5FB86A"/><circle cx="40" cy="32" r="7" fill="#5FB86A"/>${hl(27,22,2.4,4,-30,.5)}`,['#F0FFE8','#D4F4C8'])],
  st_parcel:['愛心包裹郵票',u=>stampF(u,`<g transform="translate(13 12) scale(.6)">${A24.parcel(u+'p')}</g>`,['#FFF0F6','#FFD6E8']),'ps_newletter']},
 rocket26:{
  sp_mars:['火星',u=>spaceBg(A24.planet('mars',u))],
  sp_jupiter:['木星',u=>spaceBg(A24.planet('jupiter',u))],
  sp_sat:['人造衛星',u=>spaceBg(A24.flySVG('sat'))],
  sp_neptune:['海王星',u=>spaceBg(A24.planet('neptune',u)),'rk_planet']},
 recyclesort:{
  bd_beach:['淨灘徽章',u=>badge('#7FC4FF','#EAF6FF',`<path d="M32 46 L18 30 Q20 18 32 16 Q44 18 46 30Z" fill="#FFC8D6"/>${[-10,-5,0,5,10].map(x=>`<path d="M32 44 L${f1(32+x*1.2)} 19" stroke="#F49AB6" stroke-width="1.4"/>`).join('')}<path d="M14 50 Q24 46 32 50 Q40 54 50 50" stroke="#5FB4E8" stroke-width="2.4" fill="none"/>`)],
  bd_carton:['紙盒徽章',u=>badge('#F38BB5','#FFF0F6',`<g transform="translate(32 33) scale(1.15)">${A24.binIco.paperc.replace(/#FFFFFF/g,'#FFB8D2').replace('#FFB8D2','#F38BB5')}</g>`)],
  bd_kitchen:['廚房小幫手徽章',u=>badge('#A98A6A','#FFF6E8',`<path d="M20 42 Q18 24 32 20 Q46 24 44 42Z" fill="#7FD27A"/><path d="M32 20 V42 M26 26 L32 32 M38 26 L32 32 M24 34 L32 40 M40 34 L32 40" stroke="#4FA84A" stroke-width="1.6" fill="none"/>`)],
  bd_shirt:['舊衣徽章',u=>badge('#B98AE8','#F6F0FF',`<g transform="translate(32 33) scale(1.3)">${A24.binIco.clothes.replace(/#FFFFFF/,'#B98AE8').replace('#E6D8FA','#E6D8FA')}</g>`),'rc_newbin']},
 cashier:{
  sk_coin50:['五十元貼紙',u=>ring('#FFF6E8',`<defs>${rg(u+'c','#FFF0A8','#E8B840')}</defs><circle cx="32" cy="32" r="19" fill="url(#${u}c)"/><circle cx="32" cy="32" r="14.5" fill="none" stroke="#FFF6D0" stroke-width="1.6" opacity=".8"/><text x="32" y="38.4" text-anchor="middle" fill="#A8741A" style="font:800 17px Baloo2,Huninn,sans-serif">50</text>${hl(24,24,3,2,-30,.7)}`)],
  sk_pencil:['鉛筆貼紙',u=>ring('#FFF6E8',`<g transform="rotate(-35 32 32)"><rect x="27" y="12" width="10" height="30" fill="#FFC24D"/><rect x="27" y="12" width="10" height="5" rx="1" fill="#FF9FB8"/><path d="M27 42 L32 52 L37 42Z" fill="#F6D8A8"/><path d="M30.6 48.6 L32 52 L33.4 48.6Z" fill="#6A5A8A"/><path d="M30 18 V40" stroke="#FFE6A0" stroke-width="1.6"/></g>`)],
  sk_bear:['小熊貼紙',u=>ring('#FFF6E8',`<circle cx="20" cy="20" r="7" fill="#C88A5A"/><circle cx="44" cy="20" r="7" fill="#C88A5A"/><circle cx="20" cy="20" r="3.4" fill="#F0C8A0"/><circle cx="44" cy="20" r="3.4" fill="#F0C8A0"/><circle cx="32" cy="34" r="17" fill="#D89A66"/><ellipse cx="32" cy="40" rx="8" ry="6" fill="#F6D8B8"/>${eye(25,31,2.4)}${eye(39,31,2.4)}<ellipse cx="32" cy="37.4" rx="2.6" ry="1.8" fill="#6A3A2A"/>${blush(21,38,2.6)}${blush(43,38,2.6)}`)],
  sk_donut:['甜甜圈貼紙',u=>ring('#FFF6E8',`<circle cx="32" cy="32" r="18" fill="#E8B070"/><path d="M15 30 Q16 15 32 14 Q48 15 49 30 Q46 36 40 33 Q36 38 30 34 Q24 38 20 33 Q16 35 15 30Z" fill="#FF9FC8"/><circle cx="32" cy="32" r="6" fill="#FFF6E8"/>${[[22,22,'#FFFFFF'],[38,20,'#7FD0FF'],[42,28,'#FFE27A'],[26,28,'#8EE0A8']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="4" height="1.6" rx=".8" fill="${c}" transform="rotate(30 ${x} ${y})"/>`).join('')}`)]},
 floatsink:{
  ty_frog:['青蛙玩具',u=>ring('#E0F4FF',`<ellipse cx="32" cy="38" rx="17" ry="12" fill="#7FD27A"/><circle cx="23" cy="25" r="6" fill="#7FD27A"/><circle cx="41" cy="25" r="6" fill="#7FD27A"/>${eye(23,25,2.6)}${eye(41,25,2.6)}<path d="M26 40 Q32 44 38 40" stroke="#3E8A4A" stroke-width="1.8" fill="none" stroke-linecap="round"/>${blush(20,38,2.6)}${blush(44,38,2.6)}`)],
  ty_ring:['小救生圈',u=>ring('#E0F4FF',`<circle cx="32" cy="32" r="17" fill="none" stroke="#FF7A7A" stroke-width="10"/>${[0,90,180,270].map(a=>`<path d="M${f1(32+12*Math.cos((a-20)*Math.PI/180))} ${f1(32+12*Math.sin((a-20)*Math.PI/180))} A12 12 0 0 1 ${f1(32+12*Math.cos((a+20)*Math.PI/180))} ${f1(32+12*Math.sin((a+20)*Math.PI/180))}" stroke="#FFFFFF" stroke-width="10.4" fill="none"/>`).join('')}${hl(22,20,2.4,4.4,-40,.7)}`)],
  ty_bucket:['小水桶',u=>ring('#E0F4FF',`<path d="M16 24 Q32 8 48 24" stroke="#5A8AE8" stroke-width="2.4" fill="none"/><path d="M14 24 H50 L46 50 Q45 53 42 53 H22 Q19 53 18 50Z" fill="#FFD24D"/><ellipse cx="32" cy="24" rx="18" ry="4" fill="#FFE88A"/><path d="${starP(32,39,6)}" fill="#FF9FB8"/>${hl(20,34,1.6,6,0,.6)}`)],
  ty_wheel:['小水車',u=>ring('#E0F4FF',`<circle cx="32" cy="32" r="16" fill="none" stroke="#C88A5A" stroke-width="3"/>${[0,45,90,135].map(a=>`<path d="M${f1(32-16*Math.cos(a*Math.PI/180))} ${f1(32-16*Math.sin(a*Math.PI/180))} L${f1(32+16*Math.cos(a*Math.PI/180))} ${f1(32+16*Math.sin(a*Math.PI/180))}" stroke="#C88A5A" stroke-width="2.4"/>`).join('')}${[0,45,90,135,180,225,270,315].map(a=>`<rect x="${f1(32+16*Math.cos(a*Math.PI/180)-3)}" y="${f1(32+16*Math.sin(a*Math.PI/180)-3)}" width="6" height="6" rx="1.4" fill="#7FC4FF"/>`).join('')}<circle cx="32" cy="32" r="4" fill="#E8A860"/>`)]}
};
/* ===== 白天的海邊背景（遊戲原本只有海底和晚上的湖）：800×400，左右各多畫 400 給寬螢幕；支援 __mkVeil ===== */
A24.beachBG=(W,H)=>{const u=uid('bb');const veil=typeof window!=='undefined'&&window.__mkVeil;
 const wave=(y,a)=>{let d=`M-400 ${y}`;for(let x=-400;x<1200;x+=60)d+=` q15 -${a} 30 0 t30 0`;return d};
 return `<defs>${lg(u+'s','#8ED6FF','#E4F6FF')}${lg(u+'w','#3FAEE6','#86D8F2')}${lg(u+'d','#FFE9BE','#F2C98A')}${rg(u+'g','#FFFBE0','#FFFBE0',.5,.5,.5).replace('</radialGradient>','').replace(/<stop offset="1"[^>]*\/>/,'<stop offset="1" stop-color="#FFFBE0" stop-opacity="0"/>')+'</radialGradient>'}</defs>
 <rect x="-400" y="-200" width="1600" height="600" fill="url(#${u}s)"/>
 <circle cx="640" cy="40" r="120" fill="url(#${u}g)" opacity=".6"/>
 ${[[90,70,1],[330,44,.8],[520,96,.7],[880,60,.9],[-180,90,.8]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})" opacity=".92"><ellipse cx="0" cy="0" rx="46" ry="16" fill="#FFFFFF"/><ellipse cx="-20" cy="-10" rx="22" ry="16" fill="#FFFFFF"/><ellipse cx="14" cy="-14" rx="26" ry="20" fill="#FFFFFF"/></g>`).join('')}
 <rect x="-400" y="196" width="1600" height="90" fill="url(#${u}w)"/>
 <path d="${wave(214,4)}" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".55"/><path d="${wave(236,5)}" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".5"/><path d="${wave(258,6)}" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".6"/>
 <path d="M-400 282 Q-300 270 -200 280 T0 278 T200 282 T400 276 T600 282 T800 278 T1000 282 T1200 278 V400 H-400Z" fill="url(#${u}d)"/>
 <path d="M-400 282 Q-300 270 -200 280 T0 278 T200 282 T400 276 T600 282 T800 278 T1000 282 T1200 278" stroke="#FFFFFF" stroke-width="6" fill="none" opacity=".85" stroke-linecap="round"/>
 ${[[60,340,'#FFC8D6'],[250,372,'#FFD8B8'],[470,350,'#FFC8D6'],[700,368,'#FFE0C8'],[930,345,'#FFD0DC'],[-160,360,'#FFD8B8']].map(([x,y,c])=>`<path d="M${x} ${y} l-9 -11 q2 -9 9 -9 q7 0 9 9Z" fill="${c}"/>`).join('')}
 ${[[160,382],[600,330],[860,385],[-260,330]].map(([x,y])=>`<path d="${starP(x,y,9,.45)}" fill="#FFAA88"/>`).join('')}
 ${[[120,300],[380,312],[540,300],[780,318],[1040,306]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="2.4" fill="#E8B878" opacity=".7"/>`).join('')}
 ${veil?`<rect x="-400" y="-200" width="1600" height="600" fill="#FFFFFF" opacity=".45"/>`:''}`};

/* ---- 03_common.js ---- */
/* ---------- 遊戲裡用的共用 ---------- */
if(typeof SCREENS==='undefined'||typeof V2==='undefined')return;
const RMo=()=>{try{return !!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
// 存檔：V2.p24（每個小朋友一份）
const ST24=k=>{if(!V2.p24||typeof V2.p24!=='object'||Array.isArray(V2.p24))V2.p24={};const o=V2.p24;if(k){if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={};return o[k]}return o};
const SV2=()=>{try{save2()}catch(e){}};
// 這一局換哪一個：不跟最近兩局一樣（選項少就只避開上一局）；記在 st.rc（最近的在前面）
const pickNew=(st,list)=>{const rc=Array.isArray(st.rc)?st.rc:(st.last?[st.last]:[]);let c=list.filter(x=>!rc.slice(0,2).includes(x));if(!c.length)c=list.filter(x=>x!==rc[0]);if(!c.length)c=list;const k=pk(c);st.rc=[k,...rc.filter(x=>x!==k)].slice(0,3);st.last=k;return k};
const gHas=id=>{try{return !!(window.G22&&typeof G22.has==='function'&&G22.has(id))}catch(e){return false}};
const gFresh=id=>{try{return !!G22.st().fresh[id]}catch(e){return false}};
const gSeen=id=>{try{const g=G22.st();if(g.fresh&&g.fresh[id]){delete g.fresh[id];save2()}}catch(e){}};
// 白天的海邊（新畫，02_art 的 A24.beachBG）
try{if(typeof CHBG!=='undefined'&&!CHBG.p24beach)CHBG.p24beach=(W,H)=>A24.beachBG(W,H)}catch(e){}
const hasBG=k=>{try{return typeof CHBG[k]==='function'}catch(e){return false}};
const firstBG=list=>list.find(hasBG)||'market';
const inSvg=s=>String(s||'').replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
// ICONART 的圖放進 64×64 的格子（viewBox 不是 0 0 64 64 的也放得對）
const icoIn=k=>{try{const s=String(ICONART[k]||'');if(!s)return '';const m=/viewBox="([^"]+)"/.exec(s);const vb=m?m[1]:'0 0 64 64';return vb==='0 0 64 64'?inSvg(s):`<svg x="0" y="0" width="64" height="64" viewBox="${vb}">${inSvg(s)}</svg>`}catch(e){return ''}};
// 念一句（沒錄音時 say 只出字幕，不會用裝置語音）；兩句之間一定隔開
const sayL=(...a)=>{const q=[];a.filter(x=>x!=null&&x!=='').forEach((t,i)=>{if(i&&typeof t==='string'&&typeof q[q.length-1]==='string')q.push({pause:300});q.push(t)});return q.length?say(q):Promise.resolve()};
const vHas24=t=>{try{return !!(VO.idx&&(voHas('z|'+t)||voHas('z|'+voCk(t))))}catch(e){return false}};
// 小收集（park23 的 V2.p23.pk；套數照 __P23.MORE，這裡把新的加進去）
const P23=()=>window.__P23&&window.__P23.MORE?window.__P23:null;

/* ---- 10_post.js ---- */
/* =====================================================================
 * 小小郵差：每局換社區（房子跟著換）、天氣、住戶；信送到亮出信裡的小東西；禮物 ps_newletter＝愛心包裹
 * 遊戲本體在 base，patch 9i 留了掛鉤 window.__PP24（bg／res／house／letter／q／intro／got）
 * ===================================================================== */
let PPS=null;
function ppBegin(){const st=ST24('pp');const hs=Object.keys(PP24.hood);let hood=pickNew(st,hs);
 if(window.__pp24force&&PP24.hood[window.__pp24force])hood=window.__pp24force;
 st.last=hood;st.rc=[hood,...(Array.isArray(st.rc)?st.rc:[]).filter(x=>x!==hood)].slice(0,3);st.n=(st.n||0)+1;
 const bgk=firstBG(PP24.hood[hood].bg),night=PP24.nightBG.includes(bgk);
 let wx=hood==='snow'?'snow':pk((night?PP24.wxNight:PP24.wx).filter(w=>w!==st.wx));if(window.__pp24wx)wx=window.__pp24wx;st.wx=wx;
 const parcel=gHas('ps_newletter'),fresh=parcel&&gFresh('ps_newletter');
 // 路線：房子排成一排、上坡、一高一低（底下的小路跟著社區換顏色）
 const route=pk(['flat','up','zig'].filter(x=>x!==st.route));st.route=route;
 PPS={hood,bgk,night,wx,route,parcel,fresh,parcelR:parcel?(fresh?0:pk([1,3,4])):-1,mode:null};SV2();return PPS}
function ppDeco(svg){const H=PP24.hood[PPS.hood];let s=svg;
 if(H.roof)s=s.replace('fill="#B85A4A" stroke="#7A3A2E"',`fill="${H.roof[0]}" stroke="${H.roof[1]}"`).replace('stroke="#D88070"',`stroke="${H.roof[2]}"`);
 const d=A24.house[H.deco]||'';if(H.deco==='chim')s=s.replace('<path d="M3 52',d+'<path d="M3 52');else s=s.replace(/<\/svg>\s*$/,d+'</svg>');return s}
// 信封左上角的小貼紙（跟著天氣）
const stk=(bg,inner)=>`<circle cx="12" cy="12" r="12" fill="${bg}"/>${inner}`;
const PPSTK={sun:u=>stk('#FFF1B8',`<circle cx="12" cy="12" r="7" fill="#FFC93C"/>${hl(9.6,9.6,1.6,1,-30,.8)}`),rain:()=>stk('#D6E8FF',`<g transform="translate(2 1.6) scale(.32)">${inSvg(A24.umb())}</g>`),snow:()=>stk('#8FB0E8',`<g transform="translate(3 3)">${A24.wx.flake}</g>`),
 rainbow:()=>stk('#E6F6FF',`<g transform="translate(1.6 6) scale(.104)">${A24.wx.rainbow}</g>`),wind:()=>stk('#DDF4E2',`<g transform="translate(3 3)">${A24.wx.leaf}</g>`),
 night:()=>stk('#3A3A86',`<path d="M15 5 A7.6 7.6 0 1 0 19 17 A6 6 0 1 1 15 5Z" fill="#FFE9A0"/>`)};
function ppStamp(letterSvg){const a=letterSvg.indexOf('M14 62');const e=letterSvg.indexOf('/>',a);return e>0?letterSvg.slice(e+2,letterSvg.lastIndexOf('</svg>')):''}
window.__PP24={
 bg(){ppBegin();setTimeout(ppDecorate,0);return PPS.bgk},
 res(n){return shuf(PP24.res.filter(k=>{try{return !!AN[k]}catch(e){return false}})).slice(0,n)},
 house(h){try{return ppDeco(ppHouse(h.c,h.i,h.n))}catch(e){return ppHouse(h.c,h.i,h.n)}},
 letter(h,lm,r){const base=ppLetter(h.c,h.i,lm,h.n);try{if(!PPS)return base;
  if(r===PPS.parcelR&&lm!=='num')return A24.parcelLetter(ppStamp(base));
  const st=(PPSTK[PPS.wx]||PPSTK.sun)(uid('st'));return base.replace(/<\/svg>\s*$/,`<g transform="translate(12 12)">${st}</g></svg>`)}catch(e){return base}},
 q(h,mode,r){try{if(PPS&&r===PPS.parcelR)return ppParcelQ(h.c[1],h.i[1],mode)}catch(e){}return null},
 async intro(live){try{if(!PPS)return;
  ppDecorate();const a=[TX['pp_wx_'+PPS.wx]];if(PPS.fresh){a.unshift(TX.pp_gift);gSeen('ps_newletter')}else if(PPS.parcel)a.push(TX.pp_parcel);
  await Promise.race([sayL(...a),wait(7000)])}catch(e){console.log('pp24 intro',e)}},
 async got(el,h,r){try{if(!PPS||!el)return;const box=el.closest('.pph')||el;
  if(r===PPS.parcelR){const [e,n]=pk(PP24.parcel);ppBubble(box,e,true);await Promise.all([sayL(`包裹裡是${n}！`),wait(1600)]);PPS.gotParcel=1}
  else ppBubble(box,pk(PP24.inLetter),false)}catch(e){console.log('pp24 got',e)}}
};
// 畫面畫好就放天氣、路線（重複呼叫沒關係）
function ppDecorate(){try{if(!PPS)return;const scr=document.querySelector('.postgame');if(!scr)return;scr.dataset.p24hood=PPS.hood;scr.dataset.p24wx=PPS.wx;ppWeather(scr);
 const hs=document.getElementById('pphouses');if(hs)hs.classList.add('p24route','r-'+PPS.route,'h-'+PPS.hood)}catch(e){console.log('pp24 deco',e)}}
// 信送到：房子上冒出一個小泡泡，裡面是信裡的東西（包裹的話大一點）
function ppBubble(box,e,big){try{const b=document.createElement('span');b.className='p24ppb'+(big?' big':'');b.innerHTML=`<i>${art(e)}</i>`;box.appendChild(b);setTimeout(()=>{try{b.remove()}catch(_){}},big?2600:1800)}catch(x){}}
// 天氣：疊在場景上（不擋點擊）
function ppWeather(scr){const sc=scr.querySelector('.ppscene');if(!sc||sc.querySelector('.p24wx'))return;const w=document.createElement('div');w.className='p24wx wx-'+PPS.wx;w.setAttribute('aria-hidden','true');
 const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 if(PPS.wx==='rain')w.innerHTML=R(18,i=>`<i class="dr" style="--y:${(5+Math.random()*80).toFixed(0)}%;left:${(i*5.6+Math.random()*3).toFixed(1)}%;--d:${(.7+Math.random()*.5).toFixed(2)}s;--dl:-${(Math.random()*1.2).toFixed(2)}s"><svg viewBox="0 0 12 18">${A24.wx.drop}</svg></i>`);
 else if(PPS.wx==='snow')w.innerHTML=R(16,i=>`<i class="fl" style="--y:${(5+Math.random()*80).toFixed(0)}%;left:${(i*6.3+Math.random()*3).toFixed(1)}%;--d:${(3+Math.random()*2.5).toFixed(2)}s;--dl:-${(Math.random()*4).toFixed(2)}s"><svg viewBox="0 0 18 18">${A24.wx.flake}</svg></i>`);
 else if(PPS.wx==='wind')w.innerHTML=R(7,i=>`<i class="lf" style="--x:${(8+i*13+Math.random()*5).toFixed(0)}%;top:${(8+i*9+Math.random()*5).toFixed(1)}%;--d:${(3.4+Math.random()*2).toFixed(2)}s;--dl:-${(Math.random()*4).toFixed(2)}s"><svg viewBox="0 0 18 18">${A24.wx.leaf}</svg></i>`);
 else if(PPS.wx==='rainbow')w.innerHTML=`<svg class="rb" viewBox="0 0 200 110">${A24.wx.rainbow}</svg><svg class="cl" viewBox="0 0 62 40">${A24.wx.cloud}</svg>`;
 else if(PPS.wx==='night')w.innerHTML=R(9,i=>`<i class="tw" style="left:${(6+i*10.5+Math.random()*4).toFixed(1)}%;top:${(4+Math.random()*34).toFixed(1)}%;--dl:-${(Math.random()*2).toFixed(2)}s"><svg viewBox="-6 -6 12 12"><path d="${sparkP(0,0,5.6)}" fill="#FFF3B0"/></svg></i>`);
 else w.innerHTML=`<svg class="sun" viewBox="0 0 80 80">${A24.wx.sun(uid('sn'))}</svg>`;
 sc.appendChild(w);
 // 下雨：鴿子撐小雨傘
 if(PPS.wx==='rain'){const p=sc.querySelector('.pphelp');if(p&&!p.querySelector('.p24umb')){const u=document.createElement('span');u.className='p24umb';u.innerHTML=A24.umb();p.appendChild(u)}}}

/* ---- 20_rocket.js ---- */
/* =====================================================================
 * 火箭飛行：每局換目的地（月亮、火星、木星、土星；禮物 rk_planet＝海王星）、路上的東西、彩虹星星、到站小驚喜＋小知識
 * 遊戲本體在 base 的 m99y（IIFE 裡），patch 9i 留了掛鉤 window.__RK24（start／sayStart／dest／bg／step／arrT／arrive）
 * ===================================================================== */
let RKS=null;
const P2D={};const p2d=d=>{try{return P2D[d]||(P2D[d]=new Path2D(d))}catch(e){return null}};
// 用 A24.FLY 的形狀畫在畫布上（s＝大小，0～64 的格子放大）
function flyDraw(cx,k,x,y,s,rot){try{if(window.MINI5&&MINI5.on()&&MINI5.RK.fly(cx,k,x,y,s*(k==='bonus'?.8:1.15),rot))return}catch(e){}const L=A24.FLY[k];if(!L)return;cx.save();cx.translate(x,y);if(rot)cx.rotate(rot);cx.scale(s/64,s/64);cx.translate(-32,-32);
 for(const [d,c,o,st] of L){const p=p2d(d);if(!p)continue;cx.globalAlpha=o;if(st){cx.strokeStyle=c;cx.lineWidth=st==='s'?1.6:(+st.slice(1)||2.4);cx.lineCap='round';cx.stroke(p)}else{cx.fillStyle=c;cx.fill(p)}}
 cx.restore();cx.globalAlpha=1}
function rkPick(G){const st=ST24('rk');const gift=gHas('rk_planet'),fresh=gift&&gFresh('rk_planet');let pool=RK24.order.slice();if(gift)pool.push('neptune');
 let k=fresh?'neptune':pickNew(st,pool);if(window.__rk24force&&RK24.P[window.__rk24force])k=window.__rk24force;
 st.last=k;st.rc=[k,...(Array.isArray(st.rc)?st.rc:[]).filter(x=>x!==k)].slice(0,3);st.seen=st.seen&&typeof st.seen==='object'?st.seen:{};st.seen[k]=(st.seen[k]||0)+1;SV2();
 let pk0={};try{pk0=Object.assign({},(V2.p23&&V2.p23.pk&&V2.p23.pk.rocket26)||{})}catch(e){}
 RKS={k,fresh,fly:shuf(RK24.fly).slice(0,2),objs:[],nb:5+Math.random()*3,bon:0,said:0,pk0};
 // 上面的進度條：終點換成這一局的星球
 try{const m=document.querySelector('.r26trip .m');if(m)m.innerHTML=W64(A24.planet(k,uid('rm')));const r=document.querySelector('.dball.r26');if(r)r.dataset.p24=k}catch(e){}
 if(gift)moreAdd('rocket26','sp_neptune');
 rkGround();return RKS}
// 2.2 的 m9zc 在火箭畫面放了「月亮表面」的背景圖：飛去別的星球時拿掉（回到原本的星空），飛月亮時放回來
function rkGround(){try{const f=document.getElementById('r26f');if(!f||!RKS)return;
 if(RKS.k==='moon'){if(f.dataset.v22bg==='p24'){delete f.dataset.v22bg;const V=window.__v22vis;if(V&&typeof V.addBg==='function')V.addBg('rocket26',true)}return}
 f.style.removeProperty('background-image');f.dataset.v22bg='p24';window.__v22r26a=1}catch(e){}}
{let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{try{if(S.screen==='rocket26'&&RKS&&RKS.k!=='moon')rkGround()}catch(e){}},450)})}
// 星球畫在畫布右邊（原本畫月亮的位置）
function rkPlanet(cx,k,x,y,r,calm){const P={mars:['#FFB894','#D2553A'],jupiter:['#FBE6C4','#D69A66'],saturn:['#FFEFC8','#E6AE62'],neptune:['#A8DEFF','#2C5AD0']}[k];if(!P)return false;try{if(window.MINI5&&MINI5.on()&&MINI5.RK.dest(cx,k,x,y,r))return true}catch(e){}
 cx.save();const glow=cx.createRadialGradient(x,y,r*.6,x,y,r*2.1);glow.addColorStop(0,k==='neptune'?'rgba(120,180,255,.28)':k==='mars'?'rgba(255,140,110,.22)':'rgba(255,220,160,.2)');glow.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=glow;cx.beginPath();cx.arc(x,y,r*2.1,0,7);cx.fill();
 const ring=(front)=>{cx.save();cx.translate(x,y);cx.rotate(-.18);cx.scale(1,.28);cx.lineWidth=r*.34;cx.strokeStyle=front?'rgba(240,214,164,.95)':'rgba(214,174,114,.85)';cx.beginPath();cx.arc(0,0,r*1.75,front?0:Math.PI,front?Math.PI:Math.PI*2);cx.stroke();cx.restore()};
 if(k==='saturn')ring(false);
 const g=cx.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);cx.globalAlpha=.95;cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill();
 cx.save();cx.beginPath();cx.arc(x,y,r,0,7);cx.clip();
 if(k==='jupiter'){[[-.45,'#E0A877',.12],[-.05,'#C88656',.14],[.38,'#E6B486',.12]].forEach(([b,c,h])=>{cx.fillStyle=c;cx.globalAlpha=.8;cx.fillRect(x-r,y+b*r,r*2,h*r*2)});cx.globalAlpha=1;cx.fillStyle='#E46E4A';cx.beginPath();cx.ellipse(x+r*.35,y+r*.3,r*.26,r*.15,0,0,7);cx.fill()}
 else if(k==='mars'){cx.fillStyle='rgba(184,67,46,.45)';[[-.5,.1,.28],[.3,-.4,.22],[.2,.5,.25]].forEach(([a,b,s])=>{cx.beginPath();cx.ellipse(x+a*r,y+b*r,s*r,s*r*.6,.3,0,7);cx.fill()});cx.fillStyle='rgba(255,255,255,.9)';cx.beginPath();cx.ellipse(x,y-r*.9,r*.32,r*.12,0,0,7);cx.fill()}
 else if(k==='neptune'){cx.strokeStyle='rgba(127,184,248,.7)';cx.lineWidth=r*.12;[-.3,.3].forEach(b=>{cx.beginPath();cx.moveTo(x-r,y+b*r);cx.quadraticCurveTo(x,y+b*r-r*.15,x+r,y+b*r);cx.stroke()});cx.fillStyle='rgba(30,62,154,.7)';cx.beginPath();cx.ellipse(x+r*.3,y+r*.05,r*.24,r*.14,0,0,7);cx.fill();
  const w=calm?0:Math.sin(Date.now()/600)*r*.05;cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=r*.06;cx.beginPath();cx.moveTo(x-r*.5+w,y+r*.55);cx.quadraticCurveTo(x,y+r*.45,x+r*.4+w,y+r*.6);cx.stroke()}
 else if(k==='saturn'){cx.strokeStyle='rgba(242,207,150,.8)';cx.lineWidth=r*.12;cx.beginPath();cx.moveTo(x-r,y-r*.2);cx.quadraticCurveTo(x,y-r*.35,x+r,y-r*.2);cx.stroke()}
 cx.restore();cx.fillStyle='rgba(255,255,255,.45)';cx.beginPath();cx.ellipse(x-r*.4,y-r*.45,r*.2,r*.12,-.5,0,7);cx.fill();
 if(k==='saturn')ring(true);
 cx.restore();cx.globalAlpha=1;return true}
window.__RK24={
 start(G){try{rkPick(G)}catch(e){console.log('rk24 start',e)}},
 sayStart(parts,sayR0){if(!RKS)return sayR0(parts);const a=[rkGoLine(RKS.k)];if(RKS.fresh){a.unshift(TX.rk_gift);gSeen('rk_planet')}
  try{const t=document.getElementById('r26toast');if(t){t.textContent=`${RK24.P[RKS.k].n}！`;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2200)}}catch(e){}
  return Promise.resolve(sayL(...a)).then(()=>sayR0(parts),()=>sayR0(parts))},
 dest(cx,mx,mr,t,calm){if(!RKS||RKS.k==='moon')return false;return rkPlanet(cx,RKS.k,mx,300,mr*(RKS.k==='jupiter'?1.08:RKS.k==='saturn'?.82:1),calm)},
 bg(cx,t,WW,calm,G){if(!RKS)return;try{
  // 路上的東西（背景，不能吃也不會撞到）：兩種輪流慢慢飄過去
  RKS.fly.forEach((k,i)=>{const per=WW+260,sp=calm?18:34+i*10,x=WW+130-((t*sp+i*per*.55)%per);const y=i?470:120;const rot=k==='sat'?Math.sin(t*.6+i)*.25:k==='comet'?-.2:0;flyDraw(cx,k,x,y,k==='comet'?96:k==='rock'?54:70,calm?0:rot)});
  for(const o of RKS.objs){const pulse=calm?0:Math.sin(t*5+o.y)*4,R=o.r*1.9+pulse;cx.save();const g=cx.createRadialGradient(o.x,o.y,o.r*.4,o.x,o.y,R);g.addColorStop(0,'rgba(255,243,176,.55)');g.addColorStop(1,'rgba(255,243,176,0)');cx.fillStyle=g;cx.beginPath();cx.arc(o.x,o.y,R,0,7);cx.fill();cx.restore();flyDraw(cx,'bonus',o.x,o.y,o.r*3.4,calm?0:Math.sin(t*2+o.y)*.2)}
 }catch(e){}},
 step(G,dt,sp,WW,HX,fx){if(!RKS||!G)return;try{RKS.nb-=dt;
  const busy=G.objs.some(o=>o.k==='L'&&o.x>WW*.25);
  if(RKS.nb<=0&&G.t<G.T-6){RKS.nb=8+Math.random()*5;if(!busy)RKS.objs.push({x:WW+40,y:90+Math.random()*420,r:26})}
  const rx=WW*.2;for(const o of RKS.objs){o.x-=sp*dt*.9;const dx=(o.x-rx)/(HX||1),dy=o.y-G.y;if(dx*dx+dy*dy<(o.r+34)**2){o.gone=1;G.score+=3;RKS.bon++;try{fx(o.x,o.y,'#FF9FC8',1)}catch(e){}try{sfx('gem')}catch(e){}
   try{const t=document.getElementById('r26toast');if(t){t.textContent=TX.rk_bonus+' +3';t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1600)}}catch(e){}
   if(!RKS.said&&!G.busy){RKS.said=1;sayL(TX.rk_bonus)}}}
  RKS.objs=RKS.objs.filter(o=>!o.gone&&o.x>-60)}catch(e){}},
 arrT(){return RKS?`抵達${RK24.P[RKS.k].n}！`:'抵達月亮！'},
 arrive(ov,n,sayR0,T){try{if(!RKS)return sayR0([T.r_arrive,n===3?T.gem3:T.gem1]);const k=RKS.k,P=RK24.P[k];
  const card=ov.querySelector('.card');const at=card&&(card.querySelector('.r26er .row')||card.querySelector('.row'));
  // 左邊原本的火箭圖換成這一站的小驚喜圖（手機橫放也不會變高）；沒有那一格才把圖放在小知識旁邊
  const pic=card&&card.querySelector('.r26pic');if(pic){pic.innerHTML=A24.arrive(k);pic.classList.add('p24pic')}
  const b=document.createElement('div');b.className='p24arr';b.innerHTML=`${pic?'':`<span class="p24arrp">${A24.arrive(k)}</span>`}<p class="p24fact"><b>小知識</b>${P.fact}</p>`;
  if(at&&at.parentNode)at.parentNode.insertBefore(b,at);else if(card)card.appendChild(b);
  ov.classList.add('p24ov');
  collectSwap('rocket26',[{moon:'sp_moon',mars:'sp_mars',jupiter:'sp_jupiter',saturn:'sp_saturn',neptune:'sp_neptune'}[k],RKS.fly.includes('sat')?'sp_sat':null,RKS.fly.includes('comet')?'sp_comet':null],RKS.pk0,ov);
  const line=k==='moon'?T.r_arrive:rkArrLine(k);
  Promise.resolve(sayL(line,P.fact)).then(()=>{if(ov.isConnected)sayR0([n===3?T.gem3:T.gem1])})}catch(e){console.log('rk24 arrive',e);try{sayR0([T.r_arrive])}catch(_){}}}
};

/* ---- 30_recycle.js ---- */
/* =====================================================================
 * 回收分類：每局換場地（公園、海邊、廚房、教室）→ 東西跟著換；困難級偶爾換成新桶「紙容器」；禮物 rc_newbin＝舊衣回收箱
 * 不改 base：桶子、圖案加進 RC_BINS／RC_ICO，rcRound 換成這裡的版本（原本的放在 _rcBase），畫面畫好後換背景和小幫手
 * ===================================================================== */
let RCS=null;
const RC_SET0=JSON.parse(JSON.stringify(RC_SET));
try{Object.entries(RC24.bins).forEach(([k,b])=>{RC_BINS[k]=b});Object.entries(A24.binIco).forEach(([k,v])=>{RC_ICO[k]=v})}catch(e){console.log('rc24 bins',e)}
// 新東西的圖（getter：每次讀都是新的漸層 id）
try{[['i:p24straw','straw'],['i:p24snack','snack'],['i:p24bowl','bowl']].forEach(([key,k])=>{Object.defineProperty(ICONART,key,{configurable:true,enumerable:true,get:()=>W64(A24.item[k](uid('it')))})})}catch(e){console.log('rc24 art',e)}
function rcBegin(diff){const st=ST24('rc');const sc=Object.keys(RC24.scene);let scene=pickNew(st,sc);if(window.__rc24scene&&RC24.scene[window.__rc24scene])scene=window.__rc24scene;st.last=scene;
 const gift=gHas('rc_newbin'),fresh=gift&&gFresh('rc_newbin');let set=(RC_SET0[diff]||RC_SET0.mid).slice();const add=[];
 if(diff==='hard'){if(Math.random()<.35||window.__rc24paperc){set[set.indexOf('glass')]='paperc';add.push('paperc')}if(gift&&(fresh||Math.random()<.45||window.__rc24clothes)){set[set.indexOf('can')]='clothes';add.push('clothes')}}
 else if(gift&&(fresh||Math.random()<.55||window.__rc24clothes)){set.push('clothes');add.push('clothes')}
 RC_SET[diff]=set;let pk0={};try{pk0=Object.assign({},(V2.p23&&V2.p23.pk&&V2.p23.pk.recyclesort)||{})}catch(e){}
 RCS={scene,diff,set,add,gift,fresh,said:0,pk0};SV2();
 if(gift)moreAdd('recyclesort','bd_shirt');return RCS}
const _rcBase=rcRound;
rcRound=function(diff){if(!RCS)return _rcBase.apply(this,arguments);try{
 const set=RCS.set,col=diff==='easy'?3:diff==='mid'?4:5;const N=typeof RC_N==='number'?RC_N:8;
 let m97=[];try{m97=(window.__m97&&__m97.RC_NEW)||[]}catch(e){}
 const all=[];const seen=new Set();[...RC_ITEMS,...m97,...RC24.items].forEach(x=>{if(!seen.has(x[0])){seen.add(x[0]);all.push(x)}});
 const binOf=x=>{let b=x[col];if(set.includes('paperc')&&RC24.paperc.includes(x[0]))b='paperc';if(b==='paperc'&&!set.includes('paperc'))b=null;return b&&set.includes(b)?b:null};
 const pool=all.map(x=>({x,b:binOf(x)})).filter(o=>o.b);
 const want=RC24.scene[RCS.scene].want;const pref=o=>want.includes(o.x[0])||(o.b==='clothes')||(o.b==='paperc');
 const order=[...shuf(pool.filter(pref)),...shuf(pool.filter(o=>!pref(o)))];
 const out=[];set.forEach(b=>{const c=order.find(o=>o.b===b&&!out.includes(o));if(c)out.push(c)});
 const cap=Math.ceil(N/set.length),cnt=b=>out.filter(o=>o.b===b).length;
 for(const o of order){if(out.length>=N)break;if(!out.includes(o)&&cnt(o.b)<cap)out.push(o)}
 for(const o of order){if(out.length>=N)break;if(!out.includes(o))out.push(o)}
 return shuf(out).slice(0,N).map(o=>({id:o.x[0],name:o.x[1],art:o.x[2],bin:o.b}))}catch(e){console.log('rc24 round',e);return _rcBase.apply(this,arguments)}};
{const _rs=SCREENS.recyclesort;SCREENS.recyclesort=function(){const diff=RC_SET0[S.diff]?S.diff:'mid';try{rcBegin(diff)}catch(e){console.log('rc24 begin',e);RCS=null}
 const r=_rs.apply(this,arguments);try{if(RCS)rcDecor()}catch(e){console.log('rc24 decor',e)}return r}}
function rcDecor(){const sc=document.getElementById('rcscene');if(!sc)return;const Z=RC24.scene[RCS.scene];
 const root=sc.closest('.rcsort');if(root)root.dataset.p24=RCS.scene;
 const bg=document.createElement('div');bg.className='p24rcbg';bg.setAttribute('aria-hidden','true');
 bg.innerHTML=`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${(()=>{window.__mkPlain=1;window.__mkVeil=1;try{return sbg(firstBG(Z.bg))}catch(e){return ''}finally{window.__mkPlain=0;window.__mkVeil=0}})()}</svg>`;sc.insertBefore(bg,sc.firstChild);
 const h=sc.querySelector('.rchelp');try{if(h&&AN[Z.helper])h.innerHTML=animal(Z.helper)}catch(e){}
 const chip=document.createElement('div');chip.className='p24chip';chip.textContent=Z.n+(RCS.add.length?'　新桶子！':'');sc.appendChild(chip);
 RCS.add.forEach(k=>{const b=document.querySelector(`.rcbin[data-b="${k}"]`);if(b)b.classList.add('p24new')})}
// 結束：照場地／新桶子挑相關的小徽章
function rcEnd(ov){if(!RCS)return;collectSwap('recyclesort',[RCS.add.includes('clothes')?'bd_shirt':null,RCS.add.includes('paperc')?'bd_carton':null,{beach:'bd_beach',kitchen:'bd_kitchen'}[RCS.scene]],RCS.pk0,ov)}

/* ---- 40_cash.js ---- */
/* =====================================================================
 * 小超市收銀台：每局換店（水果、麵包、文具、玩具），每題客人不一樣；完成第 47 章以後多「50 元」和「找錢（10 元內）」
 * cashQ 換成這裡的版本；patch 9i 在 c90 收銀台留了掛鉤 window.__CA24（ask／render／tip／done），coinsOf 加 50 元
 * 數字範圍：一般題照原本（簡單 5 元內、其他 10 元內）；50 元題只有 50、55、60、100（第 47、48 章教過的湊法）；找錢只找 1～5 元
 * ===================================================================== */
let CAS=null;
const caOK47=()=>{try{return (+S.chDone||0)>=47}catch(e){return false}};
function caBegin(){const st=ST24('ca');const ks=Object.keys(CA24.shop);let shop=pickNew(st,ks);if(window.__ca24shop&&CA24.shop[window.__ca24shop])shop=window.__ca24shop;st.last=shop;
 const N=typeof CASH_N==='number'?CASH_N:6;const easy=S.diff==='easy';
 let kinds=Array(N).fill('sum');if(caOK47()||window.__ca24kinds){kinds=easy?shuf(['sum','sum','sum','sum','change','sum']):shuf(['sum','sum','sum','big','change','change']);
  // 找錢、50 元不要放在第一題
  if(kinds[0]!=='sum'){const i=kinds.indexOf('sum');[kinds[0],kinds[i]]=[kinds[i],kinds[0]]}}
 if(Array.isArray(window.__ca24kinds))kinds=window.__ca24kinds.slice(0,N);
 const guests=shuf(Object.keys(CA24.guest).filter(k=>{try{return !!AN[k]}catch(e){return false}}));
 let pk0={};try{pk0=Object.assign({},(V2.p23&&V2.p23.pk&&V2.p23.pk.cashier)||{})}catch(e){}
 CAS={shop,kinds,guests,r:0,cur:null,asked:0,hadBig:0,pk0};SV2();return CAS}
const _cashQ0=cashQ;
const caOpts=(t,step,lo,hi)=>{const set=new Set([t]);let g=0;while(set.size<3&&g++<40){const v=t+pk([-2,-1,1,2].map(x=>x*step));if(v>=lo&&v<=hi)set.add(v)}let v=lo;while(set.size<3&&v<=hi+step*3){set.add(v);v+=step}return shuf([...set])};
cashQ=function(){if(!CAS)return _cashQ0.apply(this,arguments);try{
 const r=CAS.r++,kind=CAS.kinds[r]||'sum',guest=CAS.guests[r%CAS.guests.length]||pk(CASH_GUEST);const its0=CA24.shop[CAS.shop].it;const easy=S.diff==='easy';
 if(kind==='change'){const it=pk(its0);const price=easy?pk([8,9]):pk([5,6,7,8,9]);const t=10-price;
  return {its:[it],p:[price],t,opts:caOpts(t,1,1,5),guest,kind,price,pay:10}}
 if(kind==='big'){CAS.hadBig=1;const B=CA24.big[CAS.shop]||CA24.big.toy;const b=pk(B);const roll=Math.random();let its=[b],p=[50];
  if(roll<.4){its.push(pk(its0));p.push(pk([5,10]))}else if(roll<.55&&B.length>1){let b2=pk(B.filter(x=>x!==b));its.push(b2);p.push(50)}
  const t=p.reduce((a,c)=>a+c,0);return {its,p,t,opts:caOpts(t,t===100?50:5,50,t===100?150:70).filter(v=>v>0),guest,kind}}
 // 一般題：照原本的算法，只是東西從這家店拿
 const two=!easy||Math.random()<.5,max=easy?5:10;const its=shuf(its0).slice(0,two?2:1);let p;
 do{p=its.map(()=>1+Math.floor(Math.random()*(two?(easy?3:5):5)))}while(p.reduce((a,b)=>a+b,0)>max);
 const t=p.reduce((a,b)=>a+b,0);const set=new Set([t]);while(set.size<3){const v=t+pk([-2,-1,1,2,3]);if(v>=1&&v<=max+2)set.add(v)}
 return {its,p,t,opts:shuf([...set]),guest,kind:'sum'}}catch(e){console.log('ca24 q',e);return _cashQ0.apply(this,arguments)}};
window.__CA24={
 ask(){const q=CAS&&CAS.cur;if(!q)return ['一共幾元？'];const a=[];if(!CAS.asked){if(CAS.r===1)a.push(caShopLine(CAS.shop));if(CA24.guest[q.guest])a.push(caGuestLine(q.guest))}CAS.asked++;
  a.push(q.kind==='change'?TX.ca_change_ask:TX.ca_ask);const o=[];a.forEach((t,i)=>{if(i)o.push({pause:300});o.push(t)});return o},
 render(q,ct){if(!CAS)return;CAS.cur=q;CAS.asked=0;try{
  const cg=document.getElementById('cguest');if(cg&&CA24.guest[q.guest]&&!cg.querySelector('.p24gn')){const n=document.createElement('b');n.className='p24gn';n.textContent=CA24.guest[q.guest];cg.appendChild(n)}
  if(q.kind!=='change')return;const [e,nm]=q.its[0];const cells=[];for(let v=q.price+1;v<=10;v++)cells.push(v);
  const hard=S.diff==='hard';
  // 帳單：東西（價錢）→ 找錢格子（從價錢下一個數到 10，點一格放一個 1 元）＋「找？元」（題目那句說客人付了十元）
  ct.innerHTML=`<span class="citem c90it" style="--dl:0s"><span class="ce" role="img" aria-label="${nm}">${art(e)}</span><span class="c90pc"><b>${q.price}元</b></span></span><i class="cplus p24w">→</i>`+
   `<span class="citem c90it p24chg" style="--dl:.2s"><span class="c90pc"><b class="p24paid" aria-label="客人付十元，找幾元">找？元</b><span class="c90coins p24cells" style="--cc:${Math.min(cells.length,3)}">${cells.map(v=>`<i class="c90coin v1 p24cell" data-c="1" role="button" aria-label="${v}">${coinSVG(1)}${hard?'':`<small>${v}</small>`}</i>`).join('')}</span></span></span>`;
  ct.classList.add('p24chgbill')}catch(e){console.log('ca24 render',e)}},
 tip(q){return q&&q.kind==='change'?`找你${q.t}元！謝謝光臨！`:`一共${q.t}元！謝謝光臨！`},
 done(q){try{const ct=document.getElementById('ctable');if(ct)ct.classList.remove('p24chgbill');const b=ct&&ct.querySelector('.p24chg b');if(b&&q.kind==='change')b.innerHTML=`找${q.t}元`}catch(e){}
  return [q&&q.kind==='change'?`找你${q.t}元！`:`一共${q.t}元！`,{pause:300},TX.ca_thanks]}
};
{const _cs=SCREENS.cashier;SCREENS.cashier=function(){try{caBegin()}catch(e){console.log('ca24 begin',e);CAS=null}const r=_cs.apply(this,arguments);
 try{const f=document.querySelector('.cashier .cfloor');if(f&&CAS&&!f.querySelector('.p24sign')){const s=document.createElement('div');s.className='p24sign';s.innerHTML=`<i>${art(CA24.shop[CAS.shop].it[0][0])}</i><b>${CA24.shop[CAS.shop].n}</b>`;f.appendChild(s);const root=document.querySelector('.dball.cashier');if(root)root.dataset.p24=CAS.shop}}catch(e){}
 return r}}
function caEnd(ov){if(!CAS)return;collectSwap('cashier',[CAS.hadBig?'sk_coin50':null,{fruit:'sk_apple',bakery:'sk_donut',book:'sk_pencil',toy:'sk_bear'}[CAS.shop]],CAS.pk0,ov)}

/* ---- 50_float.js ---- */
/* =====================================================================
 * 浮沉小水盆：每局東西不一樣（先出玩得最少的），多 5 樣新東西；每一樣猜完都有一句小知識（字幕框＋水盆下面的小卡）
 * fsRounds 換成這裡的版本；FS_EXTRA 補上每一樣的小知識（原本有的橘子、剝皮橘子、冰塊照舊）
 * ===================================================================== */
const FSN=[];
try{FS24.items.forEach(([id,n,f,o,src])=>{const svg=()=>src.startsWith('p24')?A24.item[src.slice(3)](uid('fs')):icoIn(src);FSN.push([id,n,f,o,svg])})}catch(e){console.log('fs24 items',e)}
try{Object.entries(FS24.fact).forEach(([k,v])=>{if(!FS_EXTRA[k])FS_EXTRA[k]=v})}catch(e){}
const isFact=t=>{try{return typeof t==='string'&&t.length>4&&Object.values(FS_EXTRA).includes(t)}catch(e){return false}};
const _fsBase=fsRounds;
fsRounds=function(){try{const st=ST24('fs');st.seen=st.seen&&typeof st.seen==='object'?st.seen:{};
 let m97=[];try{m97=((window.__m97&&__m97.FS_NEW)||[]).filter(x=>vHas24(fsQ(x)))}catch(e){}
 const all=[];const ids=new Set();[...FS_ITEMS,...m97,...FSN.map(x=>[x[0],x[1],x[2],x[3],x[4]()])].forEach(x=>{if(!ids.has(x[0])){ids.add(x[0]);all.push(x)}});
 const least=list=>{const s=shuf(list);s.sort((a,b)=>(st.seen[a[0]]||0)-(st.seen[b[0]]||0));return s};
 const n=typeof FS_N==='number'?FS_N:6,h=Math.floor(n/2);
 const f=least(all.filter(x=>x[2])).slice(0,h),s=least(all.filter(x=>!x[2])).slice(0,n-h);const R=shuf([...f,...s]);
 R.forEach(x=>{st.seen[x[0]]=(st.seen[x[0]]||0)+1});SV2();
 const a=R.findIndex(x=>x[0]==='orange'),b=R.findIndex(x=>x[0]==='peeled');if(a>=0&&b>=0&&b<a){const t=R[a];R[a]=R[b];R[b]=t}
 try{const X=window.__m97&&__m97.FS_NEWX;if(X)Object.entries(X).forEach(([k,v])=>{if(!FS_EXTRA[k]&&vHas24(v))FS_EXTRA[k]=v})}catch(e){}
 return R}catch(e){console.log('fs24 rounds',e);return _fsBase.apply(this,arguments)}};
// 小知識卡（水盆下面），說完一題換下一題時拿掉
function fsFact(t){try{const sc=document.querySelector('.floatsink .fscene');if(!sc)return;let c=sc.querySelector('.p24fsf');if(!c){c=document.createElement('div');c.className='p24fsf';sc.appendChild(c)}
 c.innerHTML=`<b>小知識</b><span>${t}</span>`;c.classList.remove('on');void c.offsetWidth;c.classList.add('on')}catch(e){}}
function fsFactOff(){try{const c=document.querySelector('.floatsink .p24fsf');if(c)c.classList.remove('on')}catch(e){}}

/* ---- 60_collect.js ---- */
/* =====================================================================
 * 小收集（往 2.3 park23 的 __P23.MORE 加；park23 每玩完一次送一樣，先送還沒有的）
 * 這裡：每套多 4 樣；有禮物才有的 1 樣（拿到禮物後才加進那一套）；結束時如果這一局有「相關的」那一樣還沒拿到，就換成送它
 * ===================================================================== */
const GIFTONLY={};
function moreInit(){const P=P23();if(!P)return;try{Object.entries(A24.more).forEach(([g,o])=>{const M=P.MORE[g];if(!M||!M.items)return;Object.entries(o).forEach(([k,v])=>{if(v[2]){GIFTONLY[k]=[g,v];if(gHas(v[2])&&!M.items[k])M.items[k]=[v[0],v[1]]}else if(!M.items[k])M.items[k]=[v[0],v[1]]})})}catch(e){console.log('p24 more',e)}}
function moreAdd(g,k){const P=P23();if(!P)return;try{const x=GIFTONLY[k];const M=P.MORE[g];if(x&&M&&M.items&&!M.items[k])M.items[k]=[x[1][0],x[1][1]]}catch(e){}}
moreInit();
// 收集到的換成這一局相關的那一樣（還沒有才換）；同時改結束卡上的小條
function collectSwap(g,want,before,ov){try{const P=P23();if(!P||!want||!ov)return;const M=P.MORE[g];if(!M)return;
 if(Array.isArray(want))want=want.find(k=>k&&M.items[k]&&!(before||{})[k]);if(!want||!M.items[want])return;
 const o=(V2.p23&&V2.p23.pk&&V2.p23.pk[g])||null;if(!o)return;if((before||{})[want])return;
 const given=Object.keys(o).find(k=>(o[k]||0)>((before||{})[k]||0));if(!given||given===want)return;
 o[given]--;if(o[given]<=0)delete o[given];o[want]=(o[want]||0)+1;SV2();
 const box=ov.querySelector('.p23col');if(!box)return;const ks=Object.keys(M.items);const fresh=!(before||{})[want];
 const ic=box.querySelector('.p23cn');if(ic)ic.innerHTML=P.moreSVG(g,want);
 const cd=box.querySelector('.p23cd');if(cd)cd.innerHTML=`${M.items[want][0]}　${ks.map(k=>`<s class="${o[k]?'got':''}${k===want?' new':''}"></s>`).join('')}`;
 box.setAttribute('aria-label',M.got+M.items[want][0]);
 const t=box.querySelector('.p23colt');if(t)t.textContent=fresh&&ks.every(k=>o[k])?M.all:M.got}catch(e){console.log('p24 swap',e)}}

/* ---- 70_gift.js ---- */
/* =====================================================================
 * 遊樂園禮物三樣的圖：G22.ART[id]（getter，每次讀都是新的完整 svg，漸層 id 不重複）；剪影讓 m9zk 從 ART 自動做
 * ps_newletter 郵差的愛心包裹、rk_planet 藍色的海王星、rc_newbin 舊衣回收箱（資料、名稱、台詞由 A9 在 m8ta 寫）
 * ===================================================================== */
try{if(window.G22){G22.ART=G22.ART||{};
 const def=(id,f)=>{try{Object.defineProperty(G22.ART,id,{configurable:true,enumerable:true,get:()=>W64(f(uid('g')))})}catch(e){}};
 def('ps_newletter',u=>A24.parcel(u));def('rk_planet',u=>A24.neptuneGift(u));def('rc_newbin',u=>A24.clothesBin(u));
 G22.P24={ART:['ps_newletter','rk_planet','rc_newbin'],NAME:{ps_newletter:'郵差的愛心包裹',rk_planet:'藍色的海王星',rc_newbin:'舊衣回收箱'}}}}catch(e){console.log('p24 gift',e)}

/* ---- 75_hooks.js ---- */
/* ---------- 郵差：結束時挑相關的郵票 ---------- */
{const _b=ppBegin;ppBegin=function(){const r=_b.apply(this,arguments);try{r.pk0=Object.assign({},(V2.p23&&V2.p23.pk&&V2.p23.pk.postgame)||{});if(r.parcel)moreAdd('postgame','st_parcel')}catch(e){}return r}}
function ppEnd(ov){if(!PPS)return;const w=[PPS.gotParcel?'st_parcel':null,{rain:'st_rain',snow:'st_snow'}[PPS.wx],{beach:'st_wave',forest:'st_tree'}[PPS.hood]];collectSwap('postgame',w,PPS.pk0,ov)}
/* ---------- say：回收開場加一句今天的場地；水盆的小知識前面隔開（一句是一個錄音單位）並顯示小知識卡 ---------- */
{const _s=say;say=function(parts){try{if(Array.isArray(parts)&&parts.length){const sc=S.screen;
  if(sc==='recyclesort'&&RCS&&!RCS.said&&(parts[0]==='歡迎來到回收分類小幫手！'||parts[0]==='幫忙把東西放進對的桶子！')){RCS.said=1;
   const ex=[`今天在${RC24.scene[RCS.scene].n}做回收！`];if(RCS.fresh){ex.unshift(TX.rc_gift);gSeen('rc_newbin')}else if(RCS.add.length)ex.push(TX.rc_newbin);ex.forEach(t=>parts.push({pause:300},t))}
  else if(sc==='floatsink'){if(typeof parts[0]==='string'&&/，會浮起來，還是沉下去？$/.test(parts[0]))fsFactOff();
   let f=null;for(let i=parts.length-1;i>0;i--){if(isFact(parts[i])){f=parts[i];if(!(parts[i-1]&&parts[i-1].pause))parts.splice(i,0,{pause:300})}}if(f)fsFact(f)}}}catch(e){}
 return _s.apply(this,arguments)}}
/* ---------- 結束卡：換成這一局相關的小收集 ---------- */
{const _ov=overlay;overlay=function(host,html){const ov=_ov.apply(this,arguments);try{const sc=S.screen;
 if(sc==='recyclesort'&&ov&&ov.querySelector('#ragain'))rcEnd(ov);
 else if(sc==='cashier'&&ov&&ov.querySelector('#cagain'))caEnd(ov);
 else if(sc==='postgame'&&ov&&ov.querySelector('#ppagain'))ppEnd(ov)}catch(e){console.log('p24 end',e)}return ov}}
/* ---------- 測試掛鉤 ---------- */
window.__P24={ver:'2026-11-28',A24,TX,PP24,RK24,RC24,CA24,FS24,allLines:allLines24,st:ST24,pp:()=>PPS,rk:()=>RKS,rc:()=>RCS,ca:()=>CAS,collectSwap,moreAdd};

/* ---- 80_rules.js ---- */
/* =====================================================================
 * 規則修正：角色（公主、王子、動物、寵物）不做整體放大縮小的動畫 —— 同名 @keyframes 放在最後面覆蓋（後定義的生效）
 * 全專案掃過（qa/v24/park24/tools/kflast.py，看「實際生效」的那一份）：其他用到 scale 的是按鈕、寶石、星星、泡泡、題目卡，不是角色。
 * 只做左右翻面（scaleX 1↔-1，看到的還是正面，不會看到後腦勺）的轉圈保留：dspin、dtip、dtwirl、dm96star、mvspin、pkspin、pk6spin、pk6chase、pk6gl、x91spin、rmspin、rmpace、prtwirl、twirl2。
 * 餵食題的小動物（#fpa，JS 的 animate）在 patch 9i 改。
 * ===================================================================== */
// 2.2 的 m9zc 有一個一直保持在 head 最後的 <style id="v22anim">（同名 keyframes 後面的贏）：接在它的字後面，就不用自己再搶最後（兩個都搶會互相一直搬）
{const KF24=`
/* 樹上的小松鼠吃東西（.sq.chomp）：壓扁變寬 → 低頭點一下 */
@keyframes chomp{50%{transform:translateY(4px) rotate(-4deg)}}
/* 王子舞會：公主自己轉圈（dm-twirl／dm-tiptoe）：身體變窄變寬 → 只左右擺、上下彈 */
@keyframes dtw2{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}45%{transform:rotate(0) translateY(-3%)}70%{transform:rotate(7deg)}}
@keyframes dtw2t{0%,100%{transform:translateY(0) rotate(0)}20%{transform:translateY(-6%) rotate(-6deg)}45%{transform:translateY(-8%) rotate(0)}70%{transform:translateY(-6%) rotate(6deg)}}
/* 第四章片尾：王子（或火花）從門口出來：從很小變大 → 從上面滑下來、淡入 */
@keyframes fromdoor{from{transform:translateY(-22vh);opacity:0}}
/* 存錢小豬咚咚吃到錢：壓扁彈起 → 上下彈一下、輕晃 */
@keyframes pg5bump{30%{transform:translateY(-6%) rotate(-4deg)}60%{transform:translateY(0) rotate(3deg)}}
/* 房間窗外飛過的小鳥：上下壓扁拍翅 → 輕輕上下晃 */
@keyframes rtflap{to{transform:translateY(-8%) rotate(-6deg)}}
/* 房間玩具（rfx-sway，有動物玩偶）：搖的時候變大 → 只搖 */
@keyframes rfxsway{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}50%{transform:rotate(6deg) translateY(-3%)}75%{transform:rotate(-3deg)}}
/* 寵物吃點心（獎勵卡 .trt .yum）：壓扁 → 上下彈 */
@keyframes yum{50%{transform:translateY(-8%) rotate(-3deg)}}
/* 蝴蝶題（.bfly）飛進來：從小變大 → 從旁邊飛進來 */
@keyframes flyin{from{transform:translate(var(--fx),var(--fy)) rotate(var(--fr));opacity:0}}
`;
 try{const k=document.getElementById('v22anim');if(k){if(!k.textContent.includes('p24rules'))k.textContent+='\n/* p24rules */'+KF24}else{const st=document.createElement('style');st.id='p24rules';st.textContent=KF24;document.head.appendChild(st)}}catch(e){console.log('p24 rules',e)}}

/* ---- 90_css.js ---- */
/* ---------- 樣式（新加的動畫只用移動、旋轉、淡入；減少動態／流暢模式停掉） ---------- */
{const st=document.createElement('style');st.id='p24css';st.textContent=`
/* 郵差：天氣 */
.postgame .p24wx{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}
.p24wx i{position:absolute;top:-8%;display:block}
.p24wx .dr{width:1.6%;min-width:7px;animation:p24rain var(--d,.9s) linear var(--dl,0s) infinite}
.p24wx .fl{width:2.6%;min-width:11px;animation:p24snow var(--d,4s) linear var(--dl,0s) infinite}
.p24wx .lf{left:-6%;width:3.4%;min-width:14px;animation:p24leaf var(--d,4s) linear var(--dl,0s) infinite}
.p24wx i svg,.p24wx>svg{display:block;width:100%;height:auto}
.p24wx .sun{position:absolute;right:2%;top:3%;width:min(16%,110px);animation:p24spin 30s linear infinite}
.p24wx .rb{position:absolute;right:-4%;top:2%;width:min(46%,340px);opacity:.85}
.p24wx .cl{position:absolute;right:30%;top:4%;width:min(14%,90px)}
.p24wx .tw{width:1.8%;min-width:9px;animation:p24tw 2s ease-in-out var(--dl,0s) infinite}
@keyframes p24tw{50%{opacity:.25}}
@keyframes p24rain{to{transform:translateY(62vh)}}
@keyframes p24snow{0%{transform:translate(0,0)}50%{transform:translate(14px,32vh)}100%{transform:translate(-6px,64vh)}}
@keyframes p24leaf{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(110vw,8vh) rotate(540deg)}}
@keyframes p24spin{to{transform:rotate(360deg)}}
.postgame .pphelp{z-index:2}
.postgame .p24umb{position:absolute;left:44%;top:-34%;width:62%;pointer-events:none;transform:rotate(-12deg)}
.postgame .p24umb svg{display:block;width:100%;height:auto}
/* 郵差：路線（房子底下的小路；上坡、一高一低） */
.postgame .pphouses.p24route{position:relative}
.postgame .pphouses.p24route::before{content:'';position:absolute;left:4%;right:4%;bottom:6px;height:12px;border-radius:6px;background:repeating-linear-gradient(90deg,var(--p24road,#D8D0E8) 0 22px,transparent 22px 34px);opacity:.9;pointer-events:none}
.postgame .pphouses.h-forest{--p24road:#9AD8A0}.postgame .pphouses.h-beach{--p24road:#F2DCA8}.postgame .pphouses.h-snow{--p24road:#FFFFFF}
.postgame .pphouses.r-up .pph:nth-child(1){margin-top:24px}.postgame .pphouses.r-up .pph:nth-child(2){margin-top:14px}.postgame .pphouses.r-up .pph:nth-child(3){margin-top:6px}
.postgame .pphouses.r-zig .pph:nth-child(even){margin-top:18px}
@media (max-height:500px){.postgame .pphouses.r-up .pph,.postgame .pphouses.r-zig .pph{margin-top:0!important}}
/* 郵差：送到了，信裡的東西 */
.postgame .pph .p24ppb{position:absolute;left:50%;top:-6%;width:44%;aspect-ratio:1;margin-left:-22%;border-radius:50%;background:#FFFFFF;box-shadow:0 4px 14px rgba(40,30,90,.25);display:grid;place-items:center;z-index:4;pointer-events:none;animation:p24bub 1.8s ease-out both}
.postgame .pph .p24ppb.big{width:58%;margin-left:-29%;top:-14%;animation-duration:2.6s;box-shadow:0 0 0 4px #FFB8D2,0 6px 18px rgba(40,30,90,.3)}
.postgame .pph .p24ppb i{display:block;width:72%}.postgame .pph .p24ppb i svg{display:block;width:100%;height:auto}
@keyframes p24bub{0%{opacity:0;transform:translateY(20px)}15%{opacity:1;transform:translateY(0)}80%{opacity:1;transform:translateY(-6px)}100%{opacity:0;transform:translateY(-14px)}}
/* 房子進場：原本是從小變大（房子裡有住戶），改成往上浮 */
.postgame .pph{animation-name:p24rise}
@keyframes p24rise{from{opacity:0;transform:translateY(24px)}}
/* 火箭：到站的小驚喜 */
.r26ov .r26end .p24arr,.p24ov .p24arr{display:flex;align-items:center;gap:10px;margin:4px 0 8px;text-align:left}
.p24arr .p24arrp{flex:0 0 auto;width:clamp(110px,22vw,170px)}.p24arr .p24arrp svg{display:block;width:100%;height:auto;border-radius:14px}
.p24arr .p24fact{margin:0;font-size:clamp(16px,2.2vw,19px);line-height:1.45;color:#FFF3D6}
.p24arr .p24fact b{display:inline-block;margin-right:6px;padding:0 8px;border-radius:999px;background:#FFE27A;color:#5A3A0A;font-size:.85em}
@media (max-height:500px){.p24arr .p24arrp{width:96px}.p24arr .p24fact{font-size:15px;line-height:1.35}.p24arr{margin:2px 0 4px}}
@media (orientation:portrait) and (max-width:430px){.p24arr{flex-direction:column;text-align:center;gap:4px}.p24arr .p24arrp{width:120px}}
.r26ov .r26pic.p24pic{width:clamp(120px,28vh,200px)}.r26ov .card>.r26pic.p24pic{width:min(38%,220px)}.r26ov .r26pic.p24pic svg{display:block;width:100%;height:auto;border-radius:14px}
/* 回收：場地背景、標籤、新桶子 */
.rcsort .rcscene{isolation:isolate}
.rcsort .p24rcbg{position:absolute;inset:0;z-index:-1;border-radius:22px;overflow:hidden;pointer-events:none}
.rcsort .p24rcbg::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 70% at 50% 45%,rgba(255,246,234,.72),rgba(255,236,214,.5) 70%,rgba(248,214,190,.42))}
.rcsort .p24rcbg svg{display:block;width:100%;height:100%}
.rcsort .p24chip,.cashier .p24sign b{font-size:16px}
.rcsort .p24chip{position:absolute;right:3%;top:4%;padding:3px 14px;border-radius:999px;background:rgba(255,255,255,.92);color:#2A2266;box-shadow:0 3px 10px rgba(40,30,90,.18);pointer-events:none;z-index:2}
.rcsort .rcbin.p24new::after{content:'新';position:absolute;right:2%;top:-4%;min-width:26px;height:26px;border-radius:13px;background:#FF6F96;color:#fff;font-size:16px;line-height:26px;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.2)}
.rcsort .rcbin{position:relative}
/* 收銀台：店的招牌、客人名字、找錢格子 */
.cashier .p24sign{position:absolute;right:3%;top:4%;display:flex;align-items:center;gap:6px;padding:4px 14px 4px 6px;border-radius:999px;background:rgba(255,255,255,.94);color:#2A2266;box-shadow:0 3px 10px rgba(40,30,90,.2);pointer-events:none;z-index:3}
.cashier .p24sign i{display:block;width:30px;height:30px}.cashier .p24sign i svg{width:100%;height:100%}
.cashier .cguest{position:absolute}.cashier .cguest .p24gn{position:absolute;left:50%;bottom:-2px;transform:translateX(-50%);white-space:nowrap;padding:0 10px;border-radius:999px;background:rgba(255,255,255,.9);color:#2A2266;font-size:15px;font-weight:400;pointer-events:none}
.cashier .p24w{font-style:normal;font-size:clamp(16px,2.4vw,22px)!important;color:#7A5AB8}
.cashier .p24cells .p24cell{position:relative;border-radius:50%;box-shadow:inset 0 0 0 3px #B8A8E0;background:rgba(255,255,255,.7)}
.cashier .p24cells .p24cell svg{opacity:0;transition:opacity .2s}
.cashier .p24cells .p24cell.counted svg{opacity:1}.cashier .p24cells .p24cell.counted{box-shadow:inset 0 0 0 3px #6FE3A8,0 0 0 2px #6FE3A8}
.cashier .p24cells .p24cell small{position:absolute;inset:0;display:grid;place-items:center;font-size:clamp(16px,calc(var(--cz,40px)*.5),24px);font-weight:800;color:#6A58B0;font-family:var(--latin,inherit);pointer-events:none}
.cashier .p24cells .p24cell.counted small{color:#FFFFFF;text-shadow:0 1px 2px rgba(60,40,0,.6)}
.cashier .p24cells .p24cell::after{content:none!important}
.cashier .p24chgbill .p24chg b{color:#8A5AE0}
.cashier .p24paid{white-space:nowrap}
.cashier.c90 .p24chg .c90pc{flex-direction:row-reverse;gap:8px}
@media (max-width:500px){.cashier #ctable.p24chgbill{padding-right:58px;box-sizing:border-box}}
/* 水盆：小知識卡 */
.floatsink .p24fsf{position:absolute;left:50%;bottom:3%;transform:translateX(-50%);max-width:92%;display:flex;align-items:center;gap:8px;padding:6px 14px;border-radius:16px;background:rgba(255,255,255,.95);color:#2A2266;font-size:clamp(16px,2.2vw,20px);line-height:1.35;box-shadow:0 4px 12px rgba(40,30,90,.2);opacity:0;pointer-events:none;z-index:6;transition:opacity .3s}
.floatsink .p24fsf.on{opacity:1}
.floatsink .p24fsf b{flex:0 0 auto;padding:0 8px;border-radius:999px;background:#FFE27A;color:#5A3A0A;font-size:.85em}
/* 減少動態／流暢模式：雨、雪、葉子不動，停在畫面上（看得到天氣，但不飄） */
@media (prefers-reduced-motion:reduce){.p24wx i,.p24wx .sun,.postgame .pph .p24ppb,.postgame .pph{animation:none!important}.p24wx .dr,.p24wx .fl{top:var(--y)}.p24wx .lf{left:var(--x);transform:rotate(30deg)}.postgame .pph .p24ppb{opacity:1}}
body.lite .p24wx i,body.lite .p24wx .sun,body.lite .postgame .pph .p24ppb{animation:none!important}body.lite .p24wx .dr,body.lite .p24wx .fl{top:var(--y)}body.lite .p24wx .lf{left:var(--x);transform:rotate(30deg)}
`;document.head.appendChild(st);
}

}catch(e){console.log('m9zt_park24',e)}}).toString()+')()')})();
