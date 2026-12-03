/* ================= 2.7 我的家：手作 2 種＋塗色頁 2 張的圖（n27e_home.js 第一段）—— 2026-12-04 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼：qa/v27/vis27/src/home27.js（＋src/hook27.js，用 qa/v27/vis27/mkhome.sh 合成 mods/n27e_home.js）。
 * 只畫圖，掛在 window.H27ART；塗色頁另外在載入時接進 window.COL25.PICS（n25d 的 setup 在 setTimeout 0 才跑，會把這 2 張一起接進塗色本，
 * 編號接在 col26 那 2 張後面）。手作格式照 m9zj 的 CR（200×200），塗色格式照 COL25（畫紙 200×200、線寬 5、r＝可塗區塊、deco43＝不能塗的裝飾）。不寫字、不畫品牌。 */
(function(G){
'use strict';
const n1=v=>Math.round(v*10)/10;
const star5=(cx,cy,R,k=.46)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?R*k:R;d+=(i?'L':'M')+n1(cx+r*Math.cos(a))+' '+n1(cy+r*Math.sin(a))}return d+'Z'};
const lg=(id,a,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const rgd=(id,a)=>`<radialGradient id="${id}" cx=".38" cy=".32" r=".75">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const enc=v=>{v=Math.max(0,Math.min(1295,Math.round(v)));return (v<36?'0':'')+v.toString(36)};
const SK=(c,b,pts)=>[c,b,pts.map(q=>enc(q[0])+enc(q[1])).join('')];
const hrt=(x,y,s)=>`M${x} ${n1(y+s*.9)} C${n1(x-s*1.3)} ${n1(y+s*.1)} ${n1(x-s*1.1)} ${n1(y-s*.9)} ${x} ${n1(y-s*.35)} C${n1(x+s*1.1)} ${n1(y-s*.9)} ${n1(x+s*1.3)} ${n1(y+s*.1)} ${x} ${n1(y+s*.9)}Z`;

/* ======================================================================
 * 一、手作 2 種
 * ====================================================================== */
// 1. 書籤（第 42 章）：長長的圓頭書籤，下面剪一個 V 字缺口；上面綁流蘇
const BMK='M72 34 Q72 22 84 22 H116 Q128 22 128 34 V178 L100 160 L72 178Z';
// 2. 紙熱氣球（第 51 章）：圓圓的氣球，下面收窄；下面掛小籃子
const BAL='M100 18 C148 18 170 52 164 88 C158 114 130 130 116 140 H84 C70 130 42 114 36 88 C30 52 52 18 100 18Z';
const NEWCR={
 bookmark27:{n:'書籤',gift:'cr27_bookmark',piece:BMK,cut:[BMK.replace(/Z$/,'')],anim:'sway',org:[100,4],vb:[52,0,96,192],hang:1,
  over:(u,c)=>`<path d="M80 40 V150" stroke="#FFFFFF" stroke-width="3" opacity=".35" stroke-linecap="round"/>`
   +[60,96,132].map((y,i)=>`<path d="M74 ${y} Q100 ${y-10} 126 ${y}" stroke="${i%2?'#FFFFFF':c[1]}" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>`).join('')
   +[[88,78],[112,114],[90,140],[114,50]].map(([x,y],i)=>`<path d="${hrt(x,y,i%2?5:6)}" fill="#FFFFFF" opacity=".6"/>`).join(''),
  parts:{tassel:{at:[100,14],z:'back',box:[84,0,32,46],d:u=>`<circle cx="100" cy="30" r="4" fill="#FFFFFF"/><path d="M100 30 Q92 18 100 8 Q108 18 100 30" stroke="#B48CF0" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="100" cy="6" r="4.4" fill="#FFC24D"/>`},
   bow:{at:[100,170],z:'front',box:[78,150,44,40],d:u=>`<defs>${rgd(u+'b7r',[[0,'#FFF0F6'],[.6,'#FFB3D1'],[1,'#FF7FAF']])}</defs><path d="M100 172 Q84 158 82 170 Q84 182 100 172 Q116 158 118 170 Q116 182 100 172Z" fill="url(#${u}b7r)"/><circle cx="100" cy="172" r="4" fill="#FF8FB8"/><path d="M96 176 L90 188 M104 176 L110 188" stroke="#FF8FB8" stroke-width="3" stroke-linecap="round"/>`},
   star:{at:[100,82],z:'front',box:[84,66,32,32],d:u=>`<defs>${rgd(u+'b7s',[[0,'#FFF8C0'],[.6,'#FFD84A'],[1,'#F2A83A']])}</defs><path d="${star5(100,82,13)}" fill="url(#${u}b7s)"/><circle cx="96" cy="78" r="2" fill="#FFFFFF" opacity=".85"/>`}}},
 balloon27:{n:'紙熱氣球',gift:'cr27_balloon',piece:BAL,cut:[BAL.replace(/Z$/,'')],anim:'sway',org:[100,4],vb:[28,0,144,200],hang:1,
  over:(u,c)=>`<path d="M100 20 Q76 70 88 138 M100 20 Q124 70 112 138" stroke="${c[1]}" stroke-width="3" fill="none" opacity=".6"/><path d="M100 20 Q50 60 64 124 M100 20 Q150 60 136 124" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".5"/>`
   +`<path d="M40 84 Q100 104 160 84" stroke="#FFFFFF" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/><path d="M56 44 Q66 30 82 26" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/>`,
  parts:{loop:{at:[100,10],z:'back',box:[86,0,28,24],d:u=>`<path d="M100 22 V10 M93 10 Q93 0 100 0 Q107 0 107 10" stroke="#C8955E" stroke-width="3" fill="none" stroke-linecap="round"/>`},
   basket:{at:[100,168],z:'front',box:[74,136,52,60],d:u=>`<defs>${lg(u+'b7k',[[0,'#F2C890'],[1,'#C98652']])}</defs><path d="M88 140 L90 158 M112 140 L110 158 M96 141 L97 158 M104 141 L103 158" stroke="#B98A5A" stroke-width="2" stroke-linecap="round"/>`
    +`<path d="M84 158 H116 L112 182 Q111 186 106 186 H94 Q89 186 88 182Z" fill="url(#${u}b7k)"/><path d="M86 166 H114 M87 174 H113" stroke="#A86A3A" stroke-width="1.6" opacity=".6"/><rect x="82" y="155" width="36" height="6" rx="3" fill="#E8B878"/>`},
   flag:{at:[150,128],z:'mid',box:[132,116,38,24],d:u=>`<path d="M134 120 Q150 124 166 118" stroke="#B98A5A" stroke-width="1.4" fill="none"/>${[[140,'#FF8FA3'],[150,'#FFE07A'],[160,'#8CC8FF']].map(([x,c])=>`<path d="M${x-4} ${121} L${x+4} ${121} L${x} ${132}Z" fill="${c}"/>`).join('')}`}}}
};
// 示範作品（禮物圖、樣張用）：c＝色紙（PAPER 編號）、s＝畫筆、t＝貼紙 [貼紙編號,x,y]
const NEWSAMPLE={
 bookmark27:{k:'bookmark27',c:5,s:[SK(0,1,[[84,120],[100,128],[116,120]])],t:[[1,100,140]]},
 balloon27:{k:'balloon27',c:3,s:[SK(5,2,[[60,70],[80,60],[100,64],[120,60],[140,70]])],t:[[0,100,96],[5,70,100],[5,130,100]]}
};
const GIFTK27={cr27_bookmark:'bookmark27',cr27_balloon:'balloon27'};

/* ======================================================================
 * 二、塗色頁 2 張（格式照 COL25）
 * ====================================================================== */
const INK='#3A2A5C';
const C=(t,a)=>[t,a];
const dl=(d,w=2.5)=>`<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot=(x,y,r=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;
const hi=(x,y,r=1.2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>`;
const eye=(x,y,r=3)=>dot(x,y,r)+hi(x+r*.35,y-r*.35,r*.42);
const cheek=(x,y,rx=5,ry=3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FF9FC0" opacity=".75"/>`;
const spark=(x,y,r)=>`M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z`;
const sp=(x,y,r=4)=>`<path d="${spark(x,y,r)}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
const pics=[];

/* ---------- col27_43 看醫生不害怕（第 43 章）：診所裡，主角坐在椅子上，河馬醫生波波拿著聽診器；牆上愛心海報、窗外藍天（不畫打針、不畫藥） ---------- */
pics.push({id:'col27_43',n:'看醫生不害怕',ch:43,g25:1,lv47:3,r:[
 C('rect','x="0" y="0" width="200" height="200"'),                        // 0 牆
 C('path','d="M0 150 H200 V200 H0Z"'),                                     // 1 地板
 C('rect','x="12" y="16" width="58" height="50" rx="6"'),                 // 2 窗戶
 C('path','d="M104 12 Q84 12 84 30 Q84 46 104 60 Q124 46 124 30 Q124 12 104 12Z"'), // 3 愛心海報（圓角）
 C('ellipse','cx="64" cy="176" rx="56" ry="14"'),                         // 4 地毯
 C('rect','x="26" y="96" width="62" height="16" rx="6"'),                 // 5 椅子坐墊
 C('rect','x="26" y="62" width="14" height="40" rx="6"'),                 // 6 椅背
 C('path','d="M40 112 V150 M80 112 V150"'),                               // (線) 椅腳 → 用 deco；這裡放空區塊會太小，改成：
 C('path','d="M44 98 Q42 74 60 72 Q78 74 76 98Z"'),                       // 8 主角的衣服
 C('circle','cx="60" cy="56" r="17"'),                                     // 9 主角的臉
 C('path','d="M43 54 Q42 34 60 34 Q78 34 77 54 Q70 44 60 46 Q50 44 43 54Z"'),   // 10 主角的頭髮
 C('path','d="M48 98 H86 Q92 98 92 106 V112 H48Z"'),                      // 11 褲子（腿伸出去）
 C('path','d="M118 150 Q112 96 146 92 Q180 96 174 150Z"'),                // 12 波波的白袍
 C('ellipse','cx="146" cy="74" rx="24" ry="21"'),                          // 13 波波的頭
 C('ellipse','cx="146" cy="84" rx="16" ry="10"'),                          // 14 波波的嘴巴
 C('circle','cx="104" cy="104" r="11"'),                                   // 15 聽診器的圓頭
 C('rect','x="174" y="118" width="20" height="32" rx="4"'),               // 16 花盆
 C('circle','cx="184" cy="104" r="14"')],                                  // 17 盆栽的葉子
 deco43:()=>
  dl('M41 16 V66 M12 41 H70',2.4)+dl('M22 30 q6 -6 12 0 q6 -6 12 0',1.8)
  // 椅腳、主角的鞋子、手
  +dl('M34 112 V150 M80 112 V150',4)+`<ellipse cx="94" cy="110" rx="7" ry="5" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>`
  +dl('M50 82 Q46 92 52 96 M70 82 Q76 90 70 96',2)
  // 主角的臉：眼睛、腮紅、笑
  +eye(54,57,2.8)+eye(66,57,2.8)+cheek(49,63,3.6,2.2)+cheek(71,63,3.6,2.2)+dl('M56 64 Q60 68 64 64',2)
  // 波波：耳朵、眼睛、鼻孔、牙、聽診器
  +`<circle cx="130" cy="56" r="6" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><circle cx="162" cy="56" r="6" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>`
  +eye(138,70,3.2)+eye(154,70,3.2)+dot(141,83,1.6)+dot(151,83,1.6)+dl('M140 90 Q146 94 152 90',2)+cheek(127,80,4,2.6)+cheek(165,80,4,2.6)
  +dl('M134 96 Q128 116 140 120 M158 96 Q164 116 152 120 M140 120 Q146 124 152 120 M146 122 V128',2.4)
  +dl('M130 112 Q118 108 112 106',2.4)+dl('M146 106 L140 150 M146 106 L152 150',1.6)
  +`<circle cx="104" cy="104" r="5" fill="#FFFFFF" stroke="${INK}" stroke-width="1.8"/>`
  // 愛心海報上的小愛心、葉脈、盆栽、亮點
  +`<path d="${hrt(104,32,8)}" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`+dl('M184 92 V116 M184 100 L178 96 M184 108 L190 103',1.8)
  +sp(176,24,4)+sp(112,140,3)+dl('M10 190 q6 -4 12 0 M170 190 q6 -4 12 0',1.6)
});

/* ---------- col27_50 居家小偵探（第 50 章）：客廳裡，主角拿著大放大鏡，插座和櫃子上貼著提醒小貼紙 ---------- */
pics.push({id:'col27_50',n:'居家小偵探',ch:50,g25:1,lv47:3,r:[
 C('rect','x="0" y="0" width="200" height="200"'),                         // 0 牆
 C('path','d="M0 140 H200 V200 H0Z"'),                                      // 1 地板
 C('rect','x="74" y="14" width="56" height="48" rx="5"'),                  // 2 窗戶
 C('path','d="M66 10 H86 Q82 40 88 70 H66Z"'),                              // 3 左邊窗簾
 C('path','d="M138 10 H118 Q122 40 116 70 H138Z"'),                         // 4 右邊窗簾
 C('ellipse','cx="104" cy="176" rx="70" ry="16"'),                          // 5 地毯
 C('rect','x="140" y="86" width="52" height="54" rx="6"'),                  // 6 小櫃子
 C('circle','cx="166" cy="104" r="11"'),                                    // 7 櫃子上的提醒貼紙
 C('rect','x="10" y="98" width="24" height="30" rx="5"'),                   // 8 牆上的插座蓋
 C('circle','cx="22" cy="86" r="11"'),                                      // 9 插座上方的提醒貼紙
 C('path','d="M44 140 Q40 104 66 100 Q92 104 88 140Z"'),                    // 10 主角的衣服
 C('circle','cx="66" cy="82" r="18"'),                                      // 11 主角的臉
 C('path','d="M48 80 Q46 58 66 58 Q86 58 84 80 Q76 70 66 72 Q56 70 48 80Z"'),   // 12 主角的頭髮
 C('circle','cx="114" cy="110" r="20"'),                                    // 13 放大鏡的鏡片
 C('path','d="M98 126 L84 148 Q80 154 86 156 Q90 156 92 152 L104 132Z"'),   // 14 放大鏡的把手
 C('path','d="M150 30 L162 14 H182 L194 30Z"'),                             // 15 檯燈燈罩
 C('rect','x="166" y="30" width="12" height="56" rx="3"'),                  // 16 檯燈的桿子
 C('rect','x="14" y="20" width="40" height="32" rx="4"')],                  // 17 牆上的畫
 deco43:()=>
  dl('M102 14 V62 M74 38 H130',2.4)+dl('M80 30 q5 -5 10 0 q5 -5 10 0',1.6)
  // 插座的兩個孔、貼紙上的打勾
  +dl('M18 108 V116 M26 108 V116',2.6)+dl('M16 86 L20 90 L28 81',2.4)+dl('M160 104 L164 108 L172 99',2.4)
  // 櫃子的抽屜和把手
  +dl('M140 118 H192',2)+`<circle cx="158" cy="128" r="2.4" fill="${INK}"/><circle cx="174" cy="128" r="2.4" fill="${INK}"/>`
  // 主角：眼睛、腮紅、笑、拿放大鏡的手
  +eye(60,84,3)+eye(72,84,3)+cheek(54,91,3.8,2.4)+cheek(78,91,3.8,2.4)+dl('M61 92 Q66 96 71 92',2)
  +`<circle cx="92" cy="124" r="6" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>`+dl('M80 112 Q86 120 90 122',2.4)
  // 鏡片的亮光、小星星
  +dl('M104 102 Q108 96 116 96',2.4)+sp(132,92,4)
  // 畫裡的山和太陽
  +dl('M18 48 L28 34 L36 42 L42 36 L50 48',2)+`<circle cx="44" cy="28" r="4" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>`
  +sp(40,166,3.4)+sp(186,164,3)+dl('M120 194 q6 -4 12 0',1.6)
});

const DEMO={
 col27_43:['#E6F0FF','#F2D2A8','#BFE3FF','#FFB8D6','#B99CFF','#FF9A7A','#FF9A7A','#FFFFFF','#FFD24D','#FFE4D4','#8A5A3A','#7FB8FF','#FFFFFF','#B9AEDC','#D8CCF0','#7EC6F0','#FF9A3C','#6FD39A'],
 col27_50:['#FFF3DE','#E0B070','#BFE3FF','#FF8FC8','#FF8FC8','#B99CFF','#7FB8FF','#6FD39A','#FFFFFF','#FFD24D','#FF9A7A','#FFE4D4','#8A5A3A','#E6F7FF','#FFD24D','#FFB8D6','#C8A26A','#BFE3FF']};
// 第 43 張的第 7 塊（椅腳）是線不是面：拿掉，免得出現一塊點不到的區塊
pics[0].r=pics[0].r.filter(x=>!/M40 112 V150 M80 112 V150/.test(x[1]));DEMO.col27_43.splice(7,1);
const PICS=pics.map(P=>{const o=Object.assign({},P,{lw43:5});o.deco43=P.deco43();return o});

// 塗色頁的禮物小圖（64×64）：照 COL25 那種（一張塗好色的小畫紙＋蠟筆），id 每次唯一
let U=0;
function mini(P){const cols=DEMO[P.id]||[];return P.r.map(([t,a],k)=>`<${t} ${a} fill="${cols[k]||'#FFFFFF'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`).join('')+P.deco43}
function colGift(P,size){const s=+size>0?+size:64;const u='c27g'+(++U)+Math.random().toString(36).slice(2,5)+'_';
 return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true"><defs><linearGradient id="${u}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3ECFF"/></linearGradient><linearGradient id="${u}k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFB3D1"/><stop offset="1" stop-color="#FF7FAF"/></linearGradient><clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs>
 <ellipse cx="33" cy="60" rx="24" ry="2.6" fill="#3A2A5A" opacity=".16"/>
 <g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${mini(P)}</svg></g>
 <rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9" transform="rotate(4 30 8)"/><path d="M13 13 Q12 30 14 50" stroke="#fff" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/></g>
 <g transform="rotate(38 50 46)"><rect x="44" y="30" width="9" height="26" rx="3" fill="url(#${u}k)"/><path d="M44 56 H53 L48.5 63Z" fill="#FFF0F6"/><path d="M47 60 L48.5 63 L50 60Z" fill="#FF7FAF"/><rect x="44" y="35" width="9" height="3" fill="#fff" opacity=".6"/></g>
 <path d="${spark(55,10,3.6)}" fill="#FFE27A"/><path d="${spark(7,40,2.4)}" fill="#FFF3C4"/></svg>`}

G.H27ART={ver:'2026-12-04',NEWCR,NEWSAMPLE,GIFTK27,PICS,DEMO,mini,colGift};
G.G25ART=G.G25ART||{};
PICS.forEach(P=>{if(!G.G25ART[P.id])G.G25ART[P.id]=size=>colGift(P,size)});
// 接進 COL25（n25d 的 setup 在 setTimeout 0 才跑，這時還來得及；它會一起處理分類、鎖、「新」、收集冊、G25SEE.color）
try{const C25=G.COL25;if(C25&&Array.isArray(C25.PICS)){PICS.forEach(P=>{if(!C25.PICS.some(Q=>Q.id===P.id))C25.PICS.push(P)});if(C25.DEMO)Object.assign(C25.DEMO,DEMO)}}catch(e){console.log('n27e col',e)}
})(window);

/* ================= 2.7 我的家：接進遊戲（n27e_home.js 第二段）—— 2026-12-04 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/vis27.txt。台詞：lines/H27.tsv（H27_；qa/v27/vis27/mkhome.sh 從下面的台詞表產生）。照 n26e_home.js 的做法，不改 n25e／n26e：
 * 1. 手作小工坊加 2 種：bookmark27 書籤（cr27_bookmark）、balloon27 紙熱氣球（cr27_balloon）。「拿到才能做」靠 patches/9p_home26.py 讓 avail 也認 cr27_。
 * 2. 浴室：bt27_* 3 樣（消防車放浴缸左邊地上、海獺浮板浮在主角前面的水上、水滴灑水玩具放在窗台上），包一層 window.__H25tub；點了會冒水花、念一句。
 * 3. 帶她去看：G25SEE.bath／craft、H25.show 再包一層，bt27_／cr27_ 自己處理，rm27_ 走擺飾架、col27_ 走塗色本。
 * 動畫只用移動、淡入；角色不放大縮小。減少動態、流暢模式不冒水花。語音只用 say()（沒錄音只出字幕）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
const A=window.H27ART;if(!A)return;
const NS='http://www.w3.org/2000/svg';
const n1=v=>Math.round(v*10)/10;
const sv2=()=>{try{save2()}catch(e){}};
const RMH=()=>{try{return !!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const LITE=()=>{try{return !!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const has=id=>{try{return !!(window.G25&&typeof G25.has==='function'&&G25.has(id))}catch(e){return false}};

/*H27LINES*/
const T={
"n_bookmark27":"書籤！","n_balloon27":"紙熱氣球！",
"d_bookmark27":"夾一張書籤，下次就知道看到哪裡了！","d_balloon27":"紙熱氣球輕輕飄，要飛到哪裡去呢？",
"r_bookmark27":"這是我做的書籤！","r_balloon27":"這是我做的紙熱氣球！",
"bt_firetruck":"小消防車噴水囉，嘩！","bt_otter":"海獺浮板浮呀浮！","bt_drop":"小水滴下雨囉，滴滴答答！",
"bt_new_firetruck":"浴缸旁邊多了消防車噴水玩具！洗澡的時候點點看！","bt_new_otter":"浴缸裡多了海獺浮板！洗澡的時候點點看！","bt_new_drop":"浴缸邊多了水滴灑水玩具！洗澡的時候點點看！",
"rm27_metro":"捷運小列車","rm27_zoomap":"動物園地圖掛畫","rm27_easel":"小畫架","rm27_bearcop":"黑熊警察玩偶","rm27_bike":"小腳踏車模型",
"rm27_maprug":"世界地圖地毯","rm27_cactus":"小仙人掌盆栽","rm27_seasons":"四季小樹燈"
};
/*H27END*/
const say27=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};

/* ---------- 一、手作小工坊 ---------- */
function crInstall(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR)return false;
  Object.keys(A.NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=A.NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=A.NEWSAMPLE[k]});
  const O=window.__H23ORD;if(Array.isArray(O))Object.keys(A.NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
  const TT=window.__H23T;if(TT&&typeof TT==='object')Object.keys(T).forEach(k=>{if(/^[ndr]_\w+27$/.test(k)&&!TT[k])TT[k]=T[k]});
  return Array.isArray(O)}catch(e){console.log('h27 cr',e);return false}}
const CROK=crInstall();
// 作品圖（64×64，跟 n26e 的 cr26 禮物圖同一種）
function craftArt(id,size){const k=A.GIFTK27[id];const sz=size?` width="${size}" height="${size}"`:'';let inner='';
 try{const H=window.__H23;const w=A.NEWSAMPLE[k],c=A.NEWCR[k];if(H&&H.workSVG&&w){const vb=c.vb,s=Math.min(56/vb[2],56/vb[3]),ww=n1(vb[2]*s),hh=n1(vb[3]*s);
   inner=H.workSVG(w,{vx:vb[0],vy:vb[1]}).replace(/^<svg viewBox="0 0 200 200"[^>]*>/,`<svg x="${n1(32-ww/2)}" y="${n1(58-hh)}" width="${ww}" height="${hh}" viewBox="${vb.join(' ')}" overflow="visible">`)}}catch(e){}
 if(!inner)inner=`<circle cx="32" cy="32" r="20" fill="#FFE27A"/>`;
 return `<svg viewBox="0 0 64 64"${sz} aria-hidden="true"><ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/>${inner}<g class="g22fx"><path d="M54 8 l1.4 3.2 3.2 1.4 -3.2 1.4 -1.4 3.2 -1.4 -3.2 -3.2 -1.4 3.2 -1.4Z" fill="#FFE27A"/><circle cx="9" cy="14" r="2" fill="#FFB3D1"/></g></svg>`}
try{const GA=window.G25ART=window.G25ART||{};Object.keys(A.GIFTK27).forEach(id=>{if(!GA[id])GA[id]=size=>craftArt(id,size)})}catch(e){}
function showCraftItem(id){try{const k=A.GIFTK27[id];if(!k||!has(id)||typeof SCREENS.craft23!=='function')return false;crInstall();
  try{V2.cr23last=k;sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('craft23');
  setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector(`.cr23opt[data-k="${k}"]`);if(b){const o=b.querySelector('.cr23new');if(o){o.textContent='新！';o.classList.add('fresh')}else b.insertAdjacentHTML('beforeend','<small class="cr23new fresh">新！</small>');try{b.scrollIntoView({block:'nearest',inline:'center'})}catch(_){}}
   say27('cr_new','n_'+k)},1400);return true}catch(e){console.log('h27 craft',e);return false}}
T.cr_new=T.cr_new||'手作小工坊有新的作品可以做了！';   // 跟 H25_cr_new 同一句（已在 H25.tsv，不另外錄）

/* ---------- 二、浴室 ---------- */
// [id, x, y（底部）, 縮放, 浮在水上？]（浴室 500×400 座標；浴缸 x85–415、水面 y≈244；2.5／2.6 已用：恐龍 112、小鮭魚 158、小豬 212、主角頭 236、恐龍蛋 260、小船 298、小鴨 344、小火箭 394、花灑壺地上 448）
const BT27=[['bt27_firetruck',44,352,.95,0],['bt27_otter',236,250,.55,1],['bt27_drop',76,118,.45,0]];   // 消防車：浴缸左邊地上；海獺浮板：浮在主角前面；水滴：放在窗台上
const TK={bt27_firetruck:'firetruck',bt27_otter:'otter',bt27_drop:'drop'};
function nest(svg,x,y,w,h){const m=String(svg||'').match(/^\s*<svg\b([^>]*)>/i);if(!m)return '';const vb=(m[1].match(/viewBox="([^"]+)"/)||[0,'0 0 64 64'])[1];
 return String(svg).replace(/^\s*<svg\b[^>]*>/i,`<svg x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" viewBox="${vb}" preserveAspectRatio="xMidYMax meet" overflow="visible">`)}
function tubItems(o,fm){let d='';
 BT27.forEach(([id,x,y,s,fl])=>{if(!has(id))return;const yy=y-(fl&&o.hero?Math.round((fm||0)*6):0);let g='';
  try{const f=window.G25TUB&&G25TUB[id];if(typeof f==='function')g=String(f(x,n1(yy-13*s),s)||'')}catch(e){}   // n27c 的原點在玩具中間，底部＝y+13×s
  if(!g){let a='';try{a=window.G25&&G25.art?G25.art(id,64):''}catch(e){}const w=n1(76*s);g=nest(a,x-w/2,yy-w,w,w)}
  d+=`<g class="bt24duck h27tb" data-k="${id}">${g}</g>`});return d}
const _tub=window.__H25tub;
window.__H25tub=function(o,u,GEO,fm){let d='';try{d=typeof _tub==='function'?(_tub.apply(this,arguments)||''):''}catch(e){console.log('h27 tub0',e)}
 try{if(o&&o.floats)d+=tubItems(o,fm)}catch(e){console.log('h27 tub',e)}return d};
document.addEventListener('pointerdown',e=>{try{const g=e.target&&e.target.closest&&e.target.closest('.h27tb');if(!g)return;const id=g.dataset.k;const k=TK[id];if(!k)return;
 if(!RMH()){let b=null;try{b=g.getBBox()}catch(_){}if(b){const sp=document.createElementNS(NS,'g');sp.setAttribute('class','h25spray h27fx');
  const cx=b.x+b.width*(k==='firetruck'?.8:.5),cy=b.y+(k==='drop'?b.height:0);
  sp.innerHTML=[[-9,0],[0,-5],[9,0],[-4,-3],[4,-3],[0,2]].slice(0,LITE()?3:6).map(([dx,dy],i)=>`<circle cx="${n1(cx+dx)}" cy="${n1(cy+dy)}" r="${i%2?3:4}" fill="#9FDBFF" style="animation-delay:${i*.06}s"/>`).join('');
  g.parentNode.appendChild(sp);setTimeout(()=>sp.remove(),1200)}}
 try{hush()}catch(_){}say([T['bt_'+k]])}catch(_){}},true);
function showBathItem(id){try{const k=TK[id];if(!k||!has(id)||typeof SCREENS.bath24!=='function')return false;
  try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}
  try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
  S.from='park';go('bath24');
  setTimeout(()=>{if(S.screen!=='bath24')return;const b=document.querySelector('.bt24opt[data-k="bath"]');if(b){if(!b.querySelector('.bt24new'))b.insertAdjacentHTML('beforeend','<small class="bt24new">新！</small>');b.classList.add('h25pulse')}
   say27('bt_new_'+k)},1400);return true}catch(e){console.log('h27 bath',e);return false}}

/* ---------- 三、帶她去看（包一層） ---------- */
const SEE=window.G25SEE=window.G25SEE||{};
const _b=SEE.bath,_c=SEE.craft;
SEE.bath=function(id){if(/^bt27_/.test(String(id)))return showBathItem(id);return typeof _b==='function'?_b.apply(this,arguments):false};
SEE.craft=function(id){if(/^cr27_/.test(String(id)))return showCraftItem(id);return typeof _c==='function'?_c.apply(this,arguments):false};
try{if(window.H25&&typeof H25.show==='function'){const _s=H25.show;H25.show=function(id){id=String(id||'');if(/^bt27_/.test(id))return showBathItem(id);if(/^cr27_/.test(id))return showCraftItem(id);
  if(/^rm27_/.test(id))return H25.showRoomItem(id);if(/^col27_/.test(id))return H25.showColorPage(id);return _s.apply(this,arguments)};SEE.show=H25.show}}catch(e){}
window.H27={showBathItem,showCraftItem,craftOK:()=>CROK,BT27,T,ver:'2026-12-04'};
}catch(e){console.log('n27e_home',e)}}).toString()+')()')})();
