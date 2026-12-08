/* ================= 3.0 小客人第 56～60 章＋故事事件（n30f_guests.js）—— 2026-12-08 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 第一段（純美術，載入時不呼叫別人）：五位筆友 G25BODY、明信片 G25PC[56～60]、禮物圖 G25ART、浴缸版 G25TUB、手作小護照 H30ART.NEWCR、塗色頁 col30_59。
 * 第二段（接進遊戲，照 n27a／n27b／n27e／n27f 的做法，不改它們）：G25.ITEMS 加 5 樣、__v25data 加第 56～60 章、V25LAST＝60
 *   （n25g 的 LAST 由 patches/9zb_b30.py 改成 60）、手作小工坊、浴缸玩具、帶她去看、故事事件（第 3、6、9 關後＋結局；第 60 章是季末，結局頁放在大結局前）。
 * 筆友的圖來自 n30e 的 ART30（圓潤全身，不是 fullBody）。台詞：lines/G30_v.tsv（客人）、G30_st.tsv（故事）、H30_home.tsv（我的家）；沒錄音只出字幕。 */
(function(G){try{
const n1=v=>Math.round(v*10)/10;
let U=0;const uid=p=>'g30'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
const A30=()=>G.ART30||null;
const KEYS=['elephant56','owl57','beaver58','meerkat59','platypus60'];
const CH2K={56:'elephant56',57:'owl57',58:'beaver58',59:'meerkat59',60:'platypus60'};
// 1. 客人全身（pose：stand／wave）
G.G25BODY=G.G25BODY||{};
KEYS.forEach(k=>{if(!G.G25BODY[k])G.G25BODY[k]=pose=>{const A=A30();const s=A?A.friend(k,pose==='wave'?'wave':'stand'):'';return s?s.replace('class="a30xfr','class="g25body g25'+k+' a30xfr'):''}});
G.__g30bodyKeys=KEYS.slice();
// 2. 明信片（800×400）：那一章的場景＋筆友＋小道具
const PCBG={56:'market56',57:'square57',58:'falls58',59:'savanna59',60:'beach60'};
const inner=s=>String(s||'').replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const PCPROP={56:['food','in'],57:['land','gb'],58:['land','ca'],59:['land','ke'],60:['land','au']};
G.G25PC=G.G25PC||{};
Object.keys(PCBG).forEach(ch=>{G.G25PC[ch]=function(){const A=A30();let bg='';try{const f=G.BG56&&G.BG56[PCBG[ch]];G.__a30noFr=1;if(f)bg=f(800,400)}catch(e){}finally{G.__a30noFr=0}
 if(!bg)bg=`<rect width="800" height="400" fill="#CFEFFF"/><rect y="280" width="800" height="120" fill="#BFE8A8"/>`;
 let fr='',pr='';try{fr=inner(A.friend(CH2K[ch],'wave'))}catch(e){}try{const [t,c]=PCPROP[ch];pr=inner(A[t](c))}catch(e){}
 return `<svg viewBox="0 0 800 400" class="g25pc" aria-hidden="true">${bg}<rect width="800" height="400" fill="#FFFFFF" opacity=".14"/>`+
  (pr?`<g transform="translate(560 40)"><circle cx="90" cy="80" r="84" fill="#FFFFFF" opacity=".9"/><svg x="18" y="20" width="144" height="120" viewBox="0 0 ${PCPROP[ch][0]==='food'?'100 100':'120 100'}">${pr}</svg></g>`:'')+
  (fr?`<svg x="40" y="150" width="240" height="240" viewBox="0 0 100 100" overflow="visible">${fr}</svg>`:'')+`</svg>`}});
// 3. 禮物圖（64×64）
const lg=(id,a,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${a.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const fx=`<g class="g22fx"><path d="M54 8 l1.4 3.2 3.2 1.4 -3.2 1.4 -1.4 3.2 -1.4 -3.2 -3.2 -1.4 3.2 -1.4Z" fill="#FFE27A"/><circle cx="9" cy="14" r="2" fill="#FFB3D1"/></g>`;
const W64=(inner,size)=>`<svg viewBox="0 0 64 64" ${size?`width="${size}" height="${size}"`:''} class="g25art" aria-hidden="true"><ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/>${inner}${fx}</svg>`;
// 小象噴水壺（原點：身體中間）
const eleCan=(u)=>`<defs>${lg(u+'e',[[0,'#C8D0EA'],[1,'#98A2C8']])}</defs><path d="M-17 6 Q-20 -12 -4 -15 Q14 -16 17 0 Q18 12 6 13 H-8 Q-17 13 -17 6Z" fill="url(#${u}e)"/>`+
 `<ellipse cx="-14" cy="-5" rx="5" ry="7" fill="#98A2C8"/><ellipse cx="-14" cy="-5" rx="3" ry="4.6" fill="#F4C4D4"/><path d="M15 -4 Q24 -6 26 -16 Q27 -20 30 -19" stroke="#B0B8D8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="30.4" cy="-19.4" r="3" fill="#98A2C8"/>`+
 `<circle cx="6" cy="-6" r="1.8" fill="#2A1E36"/><circle cx="6.6" cy="-6.8" r=".6" fill="#FFFFFF"/><ellipse cx="10" cy="-1" rx="2.4" ry="1.4" fill="#FF9AB0" opacity=".6"/><path d="M-4 -15 Q2 -24 8 -15" stroke="#FFB84A" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-6" cy="-9" rx="3.4" ry="1.6" fill="#FFFFFF" opacity=".45"/>`+
 `<g class="g25spray">${[[33,-24,1.8],[36,-19,1.5],[35,-28,1.3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#9FDBFF"/>`).join('')}</g>`;
// 手作小護照（作品）：摺起來的小冊子，封面星星，貼了三張國旗貼紙
const ppArt=(u)=>{const A=A30();const fl=c=>A?`<g transform="scale(.15)">${A.flagIn(c)}</g>`:'';
 return `<defs>${lg(u+'p',[[0,'#8A7AE8'],[1,'#5E4CC0']])}</defs><g transform="rotate(-6 32 34)"><rect x="12" y="10" width="40" height="46" rx="4" fill="#E4DCF8"/><rect x="10" y="8" width="38" height="46" rx="4" fill="url(#${u}p)"/><rect x="10" y="8" width="5" height="46" rx="2" fill="#4A3AA0"/>`+
 `<path d="M31 19 l2.2 4.6 5 .7 -3.6 3.4 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.4 5 -.7Z" fill="#FFD86A"/><g transform="translate(17 38)">${fl('tw')}</g><g transform="translate(30 40) rotate(8)">${fl('jp')}</g><g transform="translate(22 46) rotate(-6)">${fl('fr')}</g></g>`};
const frame=(u)=>{const A=A30();let s=`<defs>${lg(u+'f',[[0,'#FFD27A'],[1,'#E8A848']])}</defs><rect x="6" y="10" width="52" height="44" rx="6" fill="url(#${u}f)"/><rect x="11" y="15" width="42" height="34" rx="3" fill="#BFE6FA"/><rect x="11" y="38" width="42" height="11" fill="#FFE8B0"/>`;
 if(A)KEYS.forEach((k,i)=>{s+=`<svg x="${n1(9+i*8.6)}" y="22" width="13" height="26" viewBox="20 6 60 92">${inner(A.friend(k,i%2?'happy':'wave'))}</svg>`});
 return s+[[8,12],[56,12],[8,52],[56,52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#FF8FB8"/>`).join('')};
G.G25ART=G.G25ART||{};
G.G25ART.bt30_elephant=size=>{const u=uid('be');return W64(`<g transform="translate(28 40)">${eleCan(u)}</g>`,size)};
G.G25ART.cr30_passport=size=>{const u=uid('bp');return W64(ppArt(u),size)};
G.G25ART.rm30_friends=size=>{const u=uid('bf');return W64(frame(u),size)};
G.G25TUB=G.G25TUB||{};
G.G25TUB.bt30_elephant=(x,y,s)=>{const u=uid('bt');return `<g class="g25tub" transform="translate(${n1(x)} ${n1(y)}) scale(${s})">${eleCan(u)}</g>`};

// 4. 塗色頁 col30_59 大草原搬家（200×200；一排動物走過草原、吉普車停在旁邊，車上的人坐好）
const INK='#4A3A6A';
const C=(t,a)=>[t,a];
const dl=(d,w=2)=>`<path d="${d}" stroke="${INK}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye=(x,y,r=2.4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${n1(x+r*.35)}" cy="${n1(y-r*.4)}" r="${n1(r*.35)}" fill="#FFFFFF"/>`;
const COLP={id:'col30_59',n:'大草原搬家',ch:59,g25:1,lv47:3,lw43:5,r:[
 C('rect','x="0" y="0" width="200" height="200"'),                              // 0 天空
 C('path','d="M0 112 Q60 102 120 108 Q170 112 200 104 V200 H0Z"'),               // 1 草原
 C('circle','cx="170" cy="30" r="16"'),                                          // 2 太陽
 C('path','d="M60 108 Q90 66 120 84 Q140 70 168 106 Q110 102 60 108Z"'),        // 3 遠山
 C('ellipse','cx="176" cy="74" rx="30" ry="10"'),                                // 4 樹冠
 C('path','d="M172 82 L168 112 H182 L178 82Z"'),                                 // 5 樹幹
 C('path','d="M14 104 Q14 82 36 82 Q54 82 56 96 V122 H48 V112 H26 V122 H16Z"'), // 6 大象的身體
 C('circle','cx="62" cy="92" r="12"'),                                           // 7 大象的頭
 C('path','d="M80 106 Q80 94 94 94 H106 L112 80 Q118 76 122 82 L118 98 V124 H110 V112 H90 V124 H82Z"'), // 8 斑馬
 C('path','d="M128 110 Q128 98 142 98 H152 L158 88 Q164 86 166 92 L162 104 V126 H154 V116 H138 V126 H130Z"'), // 9 牛羚
 C('path','d="M18 166 Q18 150 32 148 H98 Q112 150 112 164 V178 H18Z"'),          // 10 吉普車
 C('path','d="M34 148 L44 124 H84 L94 148Z"'),                                   // 11 車窗
 C('circle','cx="40" cy="180" r="12"'),                                          // 12 輪子 1
 C('circle','cx="92" cy="180" r="12"'),                                          // 13 輪子 2
 C('circle','cx="64" cy="134" r="10"'),                                          // 14 車上的人
 C('path','d="M146 190 Q146 172 166 170 Q188 172 188 190Z"'),                    // 15 草叢
 C('path','d="M10 42 Q12 30 26 32 Q32 22 44 28 Q56 26 56 38 Q58 46 48 46 H18 Q8 46 10 42Z"')], // 16 雲
 deco43:eye(64,89,1.8)+dl('M56 86 Q48 92 54 100',2)+dl('M72 96 Q78 108 72 116',3)+dl('M88 98 v12 M96 96 v14 M104 96 v14 M114 86 l4 4',2.4)+eye(117,84,1.5)
  +dl('M160 88 l-2 -6 M164 88 l3 -6',2)+eye(162,93,1.5)+dl('M60 136 Q64 140 68 136',1.8)+eye(60,131,1.4)+eye(68,131,1.4)+dl('M52 140 L76 148',2.6)
  +dl('M40 180 m-4 0 h8 M92 180 m-4 0 h8',2)+dl('M106 158 h6',2.4)+dl('M170 8 v-4 M190 30 h6 M186 14 l4 -4 M154 14 l-4 -4',2)+dl('M18 162 H112',1.6)+dl('M124 190 q4 -6 8 0',1.6)};
const COLDEMO=['#BFE6FF','#BFE08A','#FFD24D','#C8B8E8','#6FD39A','#C8925A','#B8C0D8','#B8C0D8','#FFFFFF','#A88A6A','#FFC24D','#E6F7FF','#6A5A7A','#6A5A7A','#FFE4D4','#7FC86A','#FFFFFF'];
function colMini(){return COLP.r.map(([t,a],k)=>`<${t} ${a} fill="${COLDEMO[k]||'#FFFFFF'}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`).join('')+COLP.deco43}
G.G25ART.col30_59=size=>{const u=uid('bc');return `<svg viewBox="0 0 64 64" ${size?`width="${size}" height="${size}"`:''} class="g25art" aria-hidden="true"><defs>${lg(u+'p',[[0,'#FFFFFF'],[1,'#F3ECFF']])}<clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs><ellipse cx="33" cy="60" rx="24" ry="2.6" fill="#3A2A5A" opacity=".16"/><g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${colMini()}</svg></g><rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9"/></g>${fx}</svg>`};
try{const C25=G.COL25;if(C25&&Array.isArray(C25.PICS)&&!C25.PICS.some(Q=>Q.id==='col30_59'))C25.PICS.push(COLP);if(C25&&C25.DEMO)C25.DEMO.col30_59=COLDEMO}catch(e){console.log('n30f col',e)}

// 5. 手作小護照（m9zj 手作格式，200×200）：摺成一本小冊子，封面一顆大星星，貼國旗貼紙
const PP='M56 26 Q56 20 62 20 H140 Q146 20 146 26 V174 Q146 180 140 180 H62 Q56 180 56 174Z';
const NEWCR={passport30:{n:'手作小護照',gift:'cr30_passport',piece:PP,cut:[PP.replace(/Z$/,'')],anim:'sway',org:[100,10],vb:[40,0,120,196],hang:0,
 over:(u,c)=>`<path d="M68 22 V178" stroke="${c[1]}" stroke-width="5" opacity=".6"/><path d="M62 22 V178" stroke="#FFFFFF" stroke-width="2" opacity=".35"/><circle cx="104" cy="74" r="28" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".7"/>`,
 parts:{star:{at:[104,74],z:'front',box:[80,50,48,48],d:u=>`<path d="M104 52 l6.6 13.4 14.8 2.2 -10.7 10.4 2.5 14.7 -13.2 -6.9 -13.2 6.9 2.5 -14.7 -10.7 -10.4 14.8 -2.2Z" fill="#FFD86A"/><circle cx="98" cy="66" r="2.4" fill="#FFFFFF" opacity=".8"/>`},
  flags:{at:[104,140],z:'front',box:[72,120,66,44],d:u=>{const A=A30();if(!A)return '';return `<g transform="translate(74 124) rotate(-6) scale(.22)">${A.flagIn('tw')}</g><g transform="translate(100 120) rotate(5) scale(.2)">${A.flagIn('jp')}</g><g transform="translate(88 142) rotate(-3) scale(.2)">${A.flagIn('fr')}</g>`}}}}};
const NEWSAMPLE={passport30:{k:'passport30',c:4,s:[],t:[]}};
G.H30ART={ver:'2026-12-08',NEWCR,NEWSAMPLE,COLP,COLDEMO,GIFTK:{cr30_passport:'passport30'}};
}catch(e){try{console.log('n30f art',e)}catch(_){}}})(window);

/* ---------------- 第二段：接進遊戲 ---------------- */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
window.V25LAST=60;
const G=window;
const has=id=>{try{return !!(window.G25&&G25.has(id))}catch(e){return false}};
const sv2=()=>{try{save2()}catch(e){}};
const LITE=()=>{try{return document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* ---------- 1. 禮物表 ---------- */
const ADD=[['bt30_elephant','bath',56,'小象噴水壺'],['clk30_cuckoo','clock',57,'咕咕鐘'],['cr30_passport','craft',58,'手作小護照'],['col30_59','color',59,'大草原搬家塗色頁'],['rm30_friends','room',60,'世界朋友合照框']];
try{const GG=window.G25;if(GG&&Array.isArray(GG.ITEMS)){const PUT=GG.PUT||{};if(!PUT.clock)PUT.clock='掛到房間的牆上了！';
 ADD.forEach(([id,kind,ch,name])=>{if(!GG.ITEMS.some(x=>x.id===id))GG.ITEMS.push({id,kind,ch,name,line:PUT[kind]||''})})}}catch(e){console.log('n30f items',e)}
/* ---------- 2. 小客人資料（格式照 dev/visit25.txt 第二節；文字照 content30 第三節） ---------- */
const giveLine=(kind,name)=>kind==='craft'?`這是給你家的${name}材料包！`:kind==='bath'?`這是給你家浴室的${name}！`:`這是給你家的${name}！`;
const VD={
 56:['elephant56','小象嘟嘟',['你那天雙手合十說你好，市集的大家都好開心！','下次來亞洲，我們再一起去逛熱鬧的市集吧！'],'我想把你的回信放進我的小背包，塗一塗、貼一貼吧！','market56'],
 57:['owl57','鐘塔貓頭鷹咕咕',['謝謝你幫忙修好鐘塔！','現在鐘塔每天都準時唱歌，小鎮的大家都不會遲到了！'],'我想把你的回信掛在鐘塔上，塗一塗、貼一貼吧！','square57'],
 58:['beaver58','河狸木木',['你看瀑布的時候，一直站在欄杆裡面，好棒！','我又幫小河蓋了一座新的小水壩喔！'],'我想把你的回信帶回小河邊，塗一塗、貼一貼吧！','falls58'],
 59:['meerkat59','狐獴望望',['你坐在吉普車上安安靜靜，動物們都好安心。','我每天站在洞口，幫大家看看有沒有危險！'],'我想把你的回信放在草原的洞口，塗一塗、貼一貼吧！','savanna59'],
 60:['platypus60','鴨嘴獸扁扁',['世界朋友大會好熱鬧，謝謝你來參加！','台灣是冬天的時候，我們這裡正是夏天喔！'],'我想把你的回信帶到海邊，塗一塗、貼一貼吧！','beach60']};
try{const D=window.__v25data&&typeof window.__v25data==='object'?window.__v25data:(window.__v25data={ver:1,ch:{},items:{},ids:{}});['ch','items','ids'].forEach(k=>{if(!D[k]||typeof D[k]!=='object')D[k]={}});
 ADD.forEach(([gift,kind,ch,gname])=>{const [who,name,card,reply,bg]=VD[ch];const c=String(ch);
  D.ch[ch]={who,name,come:`${name}來找你玩了！`,card,pic:{bg},gift,give:[giveLine(kind,gname)],reply};
  D.ids[ch]={come:`G30_c${c}`,card:[`G30_k${c}a`,`G30_k${c}b`],give:[`G30_g${c}`],reply:`G30_r${c}`};D.items[gift]={name:gname}})}catch(e){console.log('n30f vdata',e)}
/* ---------- 3. AN：五位筆友（animal() 用；沒有才登記，A30 已經登記就不蓋） ---------- */
try{if(typeof AN==='object')['elephant56','owl57','beaver58','meerkat59','platypus60'].forEach(k=>{if(Object.prototype.hasOwnProperty.call(AN,k))return;
 Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){try{return window.ART30?ART30.friendIn(k,'happy'):''}catch(e){return ''}}})})}catch(e){console.log('n30f AN',e)}
/* ---------- 4. 我的家：手作小工坊、浴缸、帶她去看 ---------- */
const T={n_passport30:'手作小護照！',d_passport30:'摺一本小護照，貼上國旗貼紙，就可以去旅行了！',r_passport30:'這是我做的小護照！',
 bt_elephant:'小象噴水囉，嘩啦嘩啦！',bt_new_elephant:'浴缸旁邊多了小象噴水壺！洗澡的時候點點看！',cr_new:'手作小工坊有新的作品可以做了！'};
const say30=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};
const AR=window.H30ART;
function crInstall(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR||!AR)return false;
 Object.keys(AR.NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=AR.NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=AR.NEWSAMPLE[k]});
 const O=window.__H23ORD;if(Array.isArray(O))Object.keys(AR.NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
 const TT=window.__H23T;if(TT&&typeof TT==='object')['n_passport30','d_passport30','r_passport30'].forEach(k=>{if(!TT[k])TT[k]=T[k]});
 return Array.isArray(O)}catch(e){console.log('h30 cr',e);return false}}
crInstall();
function showCraft(id){try{if(id!=='cr30_passport'||!has(id)||typeof SCREENS.craft23!=='function')return false;crInstall();
 try{V2.cr23last='passport30';sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
 S.from='park';go('craft23');setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector('.cr23opt[data-k="passport30"]');if(b){try{b.scrollIntoView({block:'center'})}catch(_){}b.classList.add('g22newc')}say30('cr_new','n_passport30')},1400);return true}catch(e){console.log('h30 craft',e);return false}}
// 浴缸：小象噴水壺放在浴缸右邊的地上（浴室 500×400；跟 2.5～2.7 的玩具錯開）
const BT30=[['bt30_elephant',470,372,.9]];
const _tub=window.__H25tub;
window.__H25tub=function(o,u,GEO,fm){let d='';try{d=typeof _tub==='function'?(_tub.apply(this,arguments)||''):''}catch(e){console.log('h30 tub0',e)}
 try{if(o&&o.floats)BT30.forEach(([id,x,y,s])=>{if(!has(id))return;let g='';try{g=String(G25TUB[id](x,y-13*s,s)||'')}catch(_){}if(g)d+=`<g class="bt24duck h30tb" data-k="${id}">${g}</g>`})}catch(e){console.log('h30 tub',e)}return d};
document.addEventListener('pointerdown',e=>{try{const g=e.target&&e.target.closest&&e.target.closest('.h30tb');if(!g)return;
 if(!LITE()){g.classList.remove('h30sq');void g.getBBox();g.classList.add('h30sq');setTimeout(()=>g.classList.remove('h30sq'),1100)}try{hush()}catch(_){}say([T.bt_elephant])}catch(_){}},true);
function showBath(id){try{if(id!=='bt30_elephant'||!has(id)||typeof SCREENS.bath24!=='function')return false;
 try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
 S.from='park';go('bath24');setTimeout(()=>{if(S.screen==='bath24')say30('bt_new_elephant')},1200);return true}catch(e){console.log('h30 bath',e);return false}}
try{const SEE=window.G25SEE=window.G25SEE||{};const _b=SEE.bath,_c=SEE.craft;
 SEE.bath=function(id){if(/^bt30_/.test(id))return showBath(id);return _b?_b.apply(this,arguments):false};
 SEE.craft=function(id){if(/^cr30_/.test(id))return showCraft(id);return _c?_c.apply(this,arguments):false}}catch(e){}
try{const HS=window.H25&&H25.show;if(HS)H25.show=function(id){id=String(id||'');if(/^bt30_/.test(id))return showBath(id);if(/^cr30_/.test(id))return showCraft(id);if(/^clk30_/.test(id))return G25SEE.clock&&G25SEE.clock(id);return HS.apply(this,arguments)}}catch(e){}

/* ---------- 5. 故事事件（content30 第四節；照 n27f：第 3、6、9 關後＋結局；章是 0 起算） ---------- */
const NEW30={
 55:['嘟嘟的信上寫著：「來亞洲玩！我在市集門口等你。」主角拿著星光護照，坐上星光飛船出發。','市集好熱鬧，每個攤子說的「你好」都不一樣，主角一句一句跟著學。','主角雙手合十說「那瑪斯戴」，賣烤餅的奶奶也笑著合起手來。','護照蓋上了第一個章，嘟嘟捲捲鼻子說：「下一站，歐洲見！」'],
 56:['火車開進歐洲的小鎮，廣場上的大鐘塔卻停住不動了。','住在鐘塔裡的貓頭鷹咕咕說：「齒輪卡住了，鐘塔沒辦法報時！」','大家把齒輪擦乾淨，一起轉一轉，指針又開始走了。','噹、噹、噹！鐘塔又唱歌了，咕咕說：「謝謝你！我要送你一個會唱歌的小時鐘！」'],
 57:['飛船飛到北美洲，大瀑布的水花濺得好高好高。','河狸木木站在欄杆裡面揮手：「看瀑布要站在欄杆裡面喔！」','大家一路往南飛，天氣越來越熱，下面出現一大片綠綠的雨林。','木木說：「世界最大的雨林就在這裡，我們一起好好保護它！」'],
 58:['小船沿著好長好長的大河，慢慢往前開。','換坐吉普車到大草原，狐獴望望站得直直的，在洞口幫大家看路。','一大群動物排成長長的隊伍在搬家，大家都安安靜靜地坐在車上看。','望望說：「你們沒有下車、沒有大叫，動物們都好安心！」'],
 59:['飛船降落在大洋洲的海邊，這裡正是夏天，太陽好大。','鴨嘴獸扁扁說：「五大洲的朋友都要來了，我們一起佈置會場！」','嘟嘟、咕咕、木木、望望都到了，大家用自己家鄉的話說「你好」。','大家一起為你拍手：你學會了全部的注音和字母，是星光世界小使者！']};
// 「主角」照公主／王子換字（畫面文字會經過 heroT；念的時候兩版各錄一句，見 lines/G30_st.tsv）
const HERO=()=>{try{return window.HERO==='prince'?'王子':'公主'}catch(e){return '公主'}};
const NEWX={};const syncHero=()=>{const h=HERO();Object.keys(NEW30).forEach(c=>{NEWX[c]=NEW30[c].map(t=>t.replace(/主角/g,h))})};syncHero();
window.ST30={NEW:NEW30,list:()=>NEWX};
const ENDCH30=[59];
const SPK30={'鴨嘴獸扁扁':'platypus60','住在鐘塔裡的貓頭鷹咕咕':'owl57'};
const FR30={55:'elephant56',56:'owl57',57:'beaver58',58:'meerkat59',59:'platypus60'};
const FRX30={'56:0':'','57:0':'','58:0':''};   // 第一段（還沒見到朋友）不放朋友
const PROP30={55:[['obj','passport'],['obj','hello'],['food','in'],['stamp','vn']],56:[['land','gb'],['obj','gear'],['obj','gear'],['clock','cuckoo']],57:[['land','ca'],['land','ca'],['land','br'],['land','br']],
 58:[['obj','boat'],['obj','jeep'],['land','ke'],['obj','jeep']],59:[['land','au'],['obj','hello'],['obj','hello'],['stamp','done']]};
function propSVG(c,j){try{const p=(PROP30[c]||[])[j];if(!p)return '';if(p[0]==='clock')return window.CLOCK30?CLOCK30.svg(p[1]):'';const A=window.ART30;return A&&A[p[0]]?A[p[0]](p[1]):''}catch(e){return ''}}
function bodyOf(k){if(!k)return '';try{const A=window.ART30;if(A)return A.friend(k,'wave')}catch(e){}return ''}
function scene30(c,j,P){const base=P?((P[1]&&P[1].scene)?P[1]:P.find(p=>p&&p.scene)):null;const sc=base&&base.scene?base.scene.cloneNode(true):null;if(!sc)return null;
 const a=sc.querySelector('.actors');if(!a)return sc;let h='';try{h=princess(S.look)}catch(e){}
 const fk=FRX30[c+':'+j]!=null?FRX30[c+':'+j]:FR30[c];
 let fb='';if(c===59&&j>=2){const ks=['elephant56','owl57','beaver58','meerkat59','platypus60'];const ins=k=>String(bodyOf(k)).replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');fb=`<span class="bob st27fr g30fr5"><svg viewBox="0 0 270 100" aria-hidden="true" overflow="visible">${ks.map((k,i)=>`<svg x="${i*42}" y="${i%2?4:0}" width="100" height="100" viewBox="0 0 100 100" overflow="visible">${ins(k)}</svg>`).join('')}</svg></span>`}else{const b=bodyOf(fk);fb=b?`<span class="bob st27fr">${b}</span>`:''}
 a.innerHTML=h+fb;sc.querySelectorAll(':scope>.st19comp,:scope>.st27prop').forEach(x=>x.remove());
 const ps=propSVG(c,j);if(ps){const p=document.createElement('span');p.className='st27prop';p.setAttribute('aria-hidden','true');p.innerHTML=ps;sc.appendChild(p)}return sc}
function fixPages(c,list,P){const TT=NEWX[c];if(!TT||!list)return list;list.forEach(p=>{if(!p||typeof p.t!=='string')return;const j=TT.indexOf(p.t);if(j<0||p.__s30)return;try{const s=scene30(c,j,P);if(s){p.scene=s;p.__s30=1}}catch(e){console.log('st30 scene',e)}});return list}
const PASS30E={c:-1};
function hook(){const ST26=window.ST26;if(!ST26||ST26.__s30)return false;ST26.__s30=1;syncHero();
 Object.assign(ST26.NEW||(ST26.NEW={}),NEWX);
 const _plan=ST26.plan,_list=ST26.list,_av=ST26.avatar;
 ST26.plan=function(r,P){syncHero();Object.assign(ST26.NEW,NEWX);const q=_plan?_plan.apply(this,arguments):r;try{if(q&&NEWX[q.c])(q.segs||[]).forEach(s=>fixPages(q.c,s.pages,P))}catch(e){console.log('st30 plan',e)}return q};
 ST26.list=function(mode,c,K,pl,P,arg){syncHero();Object.assign(ST26.NEW,NEWX);
  if(mode==='st30end'){const TT=NEWX[c];if(!TT)return null;const e={i:'st30',t:TT[3],say:[TT[3]],scene:null,scroll:null,names:null,part:'end30'};fixPages(c,[e],P);
   return {list:[e],endLabel:'看大結局',onEnd:()=>{PASS30E.c=c;go('chend')}}}
  const o=_list?_list.apply(this,arguments):null;try{if(o&&o.list&&NEWX[c])fixPages(c,o.list,P)}catch(e){console.log('st30 list',e)}return o};
 ST26.avatar=function(t){t=String(t||'');const m=/^([^，。！？：「」]{1,12}?)說：/.exec(t);const k=m&&SPK30[m[1]];
  if(k){try{if(typeof AN!=='undefined'&&Object.prototype.hasOwnProperty.call(AN,k))return {h:animal(k),n:m[1]}}catch(e){}}
  return _av?_av.apply(this,arguments):null};
 return true}
if(!hook())setTimeout(hook,0);
const ON=()=>{try{return !V2.st19off}catch(e){return true}};
setTimeout(()=>{try{const _show=show;show=function(name,arg){
 try{if(name==='chend'&&ENDCH30.includes(S.ch)&&ON()&&!S.pmode&&!(window.TH93&&TH93.TH&&TH93.TH.big)){if(PASS30E.c===S.ch){PASS30E.c=-1}else return _show.call(this,'story19',{mode:'st30end',c:S.ch})}}catch(e){console.log('st30 end',e)}
 return _show.apply(this,arguments)}}catch(e){console.log('st30 show',e)}},0);
const css=document.createElement('style');css.id='g30css';css.textContent=`.scene .actors>.st27fr.g30fr5{height:66%}
.h30sq{animation:h30sq .5s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}@keyframes h30sq{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg)}}
@media (prefers-reduced-motion:reduce){.h30sq{animation:none}}body.lite .h30sq{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n30f_guests',e)}}).toString()+')()')})();
