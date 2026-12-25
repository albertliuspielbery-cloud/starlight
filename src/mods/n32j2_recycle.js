/* ================= 3.2 回收材料變手作（n32j2_recycle.js，D32）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 1. 回收分類小幫手每玩完一局送 1 樣材料（紙盒、寶特瓶、紙捲輪流：紙盒、寶特瓶、紙盒、紙捲），結束卡上看得到「拿到一個紙盒！」。
 *    存 V2.rc32={m:{box,bottle,roll}（最多各 9 個）,n:送過幾次}（每個小朋友一份）。
 * 2. 手作小工坊選單最後多一張「回收材料箱」：看材料（點一下聽回收小知識）、選要做的作品：
 *    紙盒小車（紙盒 2）、寶特瓶花瓶（寶特瓶 1，可以插農場種出來的花）、紙捲小動物（紙捲 1，兔子／小貓／小熊）。
 *    每件 4 步（上面一排 4 張步驟小圖）：照手作原本的玩法（拖到發亮的地方、選顏色）；要剪、要戳洞的那一步畫成「請大人幫忙」（大人的手拿工具做）。
 *    做好的作品照手作原本的存法（V2.craft23.w，k＝rc32car／rc32vase_花／rc32roll_動物），作品櫃、放進房間、我的畫冊都照原本顯示（CR 掛到 __H23.art.CR）。
 *    材料在作品存起來時才扣。寶石照手作原本（__P5.gems('cr23Day')）。
 * 3. 回收小知識照環境部「一般廢棄物回收項目排出方式」（出處在 dev/d32.txt）。
 * 圖：全部程式畫的 SVG（平塗加柔和漸層、白色亮點、沒有黑色描邊）；作品動畫用手作原本的（晃、游）。台詞 lines/RC32_recycle.tsv（RC32_）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
/*RC32LINES*/
const RL={
RC32_got_box:'拿到一個紙盒！',
RC32_got_bottle:'拿到一個寶特瓶！',
RC32_got_roll:'拿到一個紙捲！',
RC32_box:'這是回收材料箱！用回收材料，做一個新玩具吧！',
RC32_need:'材料還不夠，去回收分類小幫手拿材料吧！',
RC32_t_box:'紙盒回收前，要拿掉膠帶，再壓扁。',
RC32_t_bottle:'寶特瓶回收前，要倒乾淨、洗一洗，再壓扁。',
RC32_t_roll:'衛生紙的紙捲可以回收，用過的衛生紙不行喔！',
RC32_n_car:'紙盒小車！',
RC32_n_vase:'寶特瓶花瓶！',
RC32_n_roll:'紙捲小動物！',
RC32_car1:'把小紙盒疊在大紙盒上面，黏起來！',
RC32_car4:'把瓶蓋輪子裝上去！',
RC32_vase1:'寶特瓶先倒乾淨，用手指刷一刷，洗乾淨！',
RC32_vase4:'插上你喜歡的花！',
RC32_roll1:'要做哪一隻動物呢？',
RC32_roll4:'貼上眼睛和小手！',
RC32_color:'塗上你喜歡的顏色！',
RC32_stk:'選顏色，再選一種貼紙！',
RC32_deco:'自由裝飾！點一個貼紙，貼在喜歡的地方！',
RC32_poke:'要戳洞了，請大人幫忙！',
RC32_cut:'要剪開了，請大人幫忙！',
RC32_helped:'大人幫忙弄好了！謝謝大人！',
RC32_clean:'洗乾淨了！',
RC32_farm:'這是農場種出來的花！',
RC32_d_car:'嘟嘟！小車出發囉！',
RC32_d_vase:'花瓶裡的花，好漂亮！',
RC32_d_roll:'紙捲小動物，好可愛！',
RC32_r_car:'這是我做的紙盒小車！',
RC32_r_vase:'這是我做的寶特瓶花瓶！',
RC32_r_roll:'這是我做的紙捲小動物！'
};
/*RC32END*/
// 手作小工坊原本錄好的句子（m9zj 的 T 表）
const OLD={done:'完成了！你做得好漂亮！',room_put:'放進房間了！去房間看看吧！',room_full:'房間的展示架滿了，換下最早放的那一件。',full12:'作品櫃滿了！選一件舊作品，換成新的。',glue_ok:'黏好了！',glue_try:'差一點點，再試一次！',glue_hint:'拖到發亮的圓圈裡面喔！',keep:'放進我的家的收藏櫃囉！'};
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd=k=>{try{sfx(k)}catch(e){}};
const sv=()=>{try{save2()}catch(e){}};
const n1=v=>Math.round(v*10)/10;
let UQ=0;const uid=p=>(p||'rc')+(++UQ).toString(36)+Math.random().toString(36).slice(2,6);
function sayL(list){const a=(Array.isArray(list)?list:[list]).filter(x=>typeof x==='string'&&x);const q=[];a.forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});
 if(!q.length)return Promise.resolve();try{hush()}catch(e){}try{return Promise.resolve(say(q)).catch(()=>{})}catch(e){return Promise.resolve()}}
const race=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const hl=(x,y,rx,ry,r=-30,o=.6)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FFFFFF" opacity="${o}" transform="rotate(${r} ${x} ${y})"/>`;
// 色紙（跟手作小工坊 m9zj 的 PAPER 同一組，作品存的是編號）
const PAPER=[['#FFB3CF','#FF8FB8'],['#FF8A8A','#F0645E'],['#FFC27A','#FF9E4A'],['#FFE88A','#FFD24D'],['#A8E8A0','#6FCB7A'],['#9AD6FF','#5FB4F0'],['#CDB4FF','#A88AF0'],['#FFFDF6','#F2EADA']];
const PAPERN=['粉紅色','紅色','橘色','黃色','綠色','藍色','紫色','白色'];
const CARD=['#EBC796','#CF9C62'];  // 紙盒、紙捲原本的顏色

/* ======================================================================
 * 一、材料：存檔、圖、回收分類結束送
 * ====================================================================== */
const MAT={box:{n:'紙盒',got:'RC32_got_box',tip:'RC32_t_box'},bottle:{n:'寶特瓶',got:'RC32_got_bottle',tip:'RC32_t_bottle'},roll:{n:'紙捲',got:'RC32_got_roll',tip:'RC32_t_roll'}};
const MAXM=9;
function st(){let o=V2.rc32;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.rc32={};if(!o.m||typeof o.m!=='object')o.m={};['box','bottle','roll'].forEach(k=>{o.m[k]=Math.max(0,Math.min(MAXM,+o.m[k]||0))});o.n=+o.n||0;return o}
// 隨機送一樣；做不了作品、最缺的那樣機率高（缺 1 個＋3、缺 2 個＋6）；缺的那樣 3 局都沒拿到，第 4 局一定給它（保證幾局就做得到三件）
const NEEDM={box:2,bottle:1,roll:1};
function grant(){const o=st();if(!o.dry||typeof o.dry!=='object')o.dry={};const ks=['box','bottle','roll'].filter(x=>o.m[x]<MAXM);let k;
 if(!ks.length)k=['box','bottle','roll'][Math.floor(Math.random()*3)];
 else{const short=x=>Math.max(0,NEEDM[x]-o.m[x]);const force=ks.filter(x=>short(x)>0&&(+o.dry[x]||0)>=3);
  if(force.length)k=force[0];else{const w=ks.map(x=>1+3*short(x));let r=Math.random()*w.reduce((a,b)=>a+b,0);k=ks[ks.length-1];for(let i=0;i<ks.length;i++){r-=w[i];if(r<0){k=ks[i];break}}}}
 ['box','bottle','roll'].forEach(x=>{o.dry[x]=x===k?0:(+o.dry[x]||0)+1});
 o.n++;if(o.m[k]<MAXM)o.m[k]++;sv();return k}
// 材料小圖（64×64）
function matSVG(k,cls){const u=uid('m');let g='';
 if(k==='box')g=`<defs>${lg(u,'#F0CC98','#CF9C62')}${lg(u+'s','#E2B47C','#B98450')}</defs><ellipse cx="32" cy="58.5" rx="23" ry="3" fill="#3A2A5A" opacity=".15"/>
  <path d="M10 25 L32 33 V58 L10 50Z" fill="url(#${u}s)"/><path d="M54 25 L32 33 V58 L54 50Z" fill="url(#${u})"/>
  <path d="M10 25 L4 15 L26 7 L32 17Z" fill="#F6DAAE"/><path d="M54 25 L60 15 L38 7 L32 17Z" fill="#E8C08A"/><path d="M10 25 L32 17 L54 25 L32 33Z" fill="#D8A86E"/>
  <path d="M29.5 33.6 L34.5 33.6 L34.5 58 L29.5 57Z" fill="#FFF3DA" opacity=".85"/>${hl(44,36,5,2.4,-25,.4)}`;
 else if(k==='bottle')g=`<defs>${lg(u,'#EAF8FF','#9AD2F0',1,0)}</defs><ellipse cx="32" cy="59.5" rx="13" ry="2.6" fill="#3A2A5A" opacity=".15"/>
  <rect x="26.5" y="3" width="11" height="8" rx="2.4" fill="#5FBF62"/><rect x="26.5" y="3" width="11" height="2.6" rx="1.2" fill="#9BE07A"/>
  <path d="M28 11 H36 Q36 16 41 20 V53 Q41 59 35 59 H29 Q23 59 23 53 V20 Q28 16 28 11Z" fill="url(#${u})" opacity=".96"/>
  <rect x="23" y="31" width="18" height="11" fill="#7FD0B8"/><path d="M27 36.5 H37" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  <path d="M23 24 H41 M23 49 H41" stroke="#FFFFFF" stroke-width="1.6" opacity=".7"/><rect x="26" y="20" width="3.4" height="30" rx="1.7" fill="#FFFFFF" opacity=".6"/>`;
 else g=`<defs>${lg(u,'#F4D6AC','#D3A066',1,0)}</defs><ellipse cx="32" cy="59" rx="16" ry="3" fill="#3A2A5A" opacity=".15"/>
  <path d="M18 14 V52 Q18 58 32 58 Q46 58 46 52 V14Z" fill="url(#${u})"/><path d="M18 26 L46 36 M18 42 L46 52" stroke="#C89060" stroke-width="1.8" opacity=".55"/>
  <ellipse cx="32" cy="14" rx="14" ry="5" fill="#EAC894"/><ellipse cx="32" cy="14.6" rx="9" ry="3" fill="#A87444"/><rect x="21" y="18" width="3" height="30" rx="1.5" fill="#FFFFFF" opacity=".45"/>`;
 return `<svg viewBox="0 0 64 64"${cls?` class="${cls}"`:''} aria-hidden="true">${g}</svg>`}
// 回收材料箱（選單卡用）：一個打開的木條箱，裡面露出三樣材料
function boxIcon(){const u=uid('bx');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u,'#9FDCB0','#4FB878')}${lg(u+'f','#B8EAC4','#6FCB8A')}</defs>
 <ellipse cx="32" cy="59" rx="26" ry="3" fill="#3A2A5A" opacity=".16"/>
 <g transform="translate(14 4) scale(.42)">${matSVG('bottle').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
 <g transform="translate(30 10) scale(.38)">${matSVG('roll').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
 <g transform="translate(2 14) scale(.4)">${matSVG('box').replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>
 <path d="M6 30 H58 L54 56 Q53 58 50 58 H14 Q11 58 10 56Z" fill="url(#${u})"/><path d="M6 30 H58 V36 H6Z" fill="url(#${u}f)"/>
 <path d="M12 42 H52 M14 50 H50" stroke="#FFFFFF" stroke-width="2.4" opacity=".45" stroke-linecap="round"/>
 <path d="M32 40 l5 3 l-2 5 h-6 l-2 -5Z" fill="#FFFFFF" opacity=".85"/>${hl(16,33,6,2,0,.5)}</svg>`}
// 結束卡：等「再玩一次」出現，送一樣材料、卡上寫「拿到一個紙盒！」
function watchRC(){let n=0;const t=setInterval(()=>{try{if(S.screen!=='recyclesort'||++n>3000){clearInterval(t);return}
  const b=document.getElementById('ragain');if(!b||!b.offsetParent)return;const card=b.closest('.card');if(!card||card.querySelector('.rc32got')){clearInterval(t);return}clearInterval(t);
  const k=grant();const o=st();const d=document.createElement('div');d.className='rc32got';
  d.innerHTML=`<span class="rc32gi">${matSVG(k)}</span><span class="rc32gt"><b>拿到一個${MAT[k].n}！</b><small>回收材料箱：${MAT[k].n} ×${o.m[k]}</small></span>`;
  const row=card.querySelector('.row');if(row)row.before(d);else card.appendChild(d);snd('gem');
  // 等原本的話說完再念
  let w=0;const tw=setInterval(()=>{w++;const busy=(()=>{try{return !!(VO&&VO.cur)}catch(e){return false}})();if(S.screen!=='recyclesort'){clearInterval(tw);return}if((!busy&&w>=11)||w>30){clearInterval(tw);sayL([RL[MAT[k].got]])}},300)
 }catch(e){console.log('rc32 end',e);clearInterval(t)}},300)}
if(typeof SCREENS.recyclesort==='function'){const _r=SCREENS.recyclesort;SCREENS.recyclesort=function(){const r=_r.apply(this,arguments);try{if(document.getElementById('rcscene'))watchRC()}catch(e){console.log('rc32 wrap',e)}return r}}

/* ======================================================================
 * 二、作品的圖（200×200，跟手作小工坊 CR 同一種格式，存檔後照原本畫）
 * ====================================================================== */
const CARP='M30 98 Q30 92 36 92 H62 V62 Q62 56 68 56 H124 Q130 56 130 62 V92 H164 Q170 92 170 98 V146 Q170 152 164 152 H36 Q30 152 30 146Z';
const BODYP='M30 98 Q30 92 36 92 H164 Q170 92 170 98 V146 Q170 152 164 152 H36 Q30 152 30 146Z';
const CABP='M62 96 V62 Q62 56 68 56 H124 Q130 56 130 62 V96Z';
const VASEP='M62 100 Q62 94 68 94 H132 Q138 94 138 100 V166 Q138 176 128 178 Q118 182 100 182 Q82 182 72 178 Q62 176 62 166Z';
const BOTTLEP='M88 14 H112 V26 Q112 34 124 42 Q138 52 138 68 V166 Q138 176 128 178 Q118 182 100 182 Q82 182 72 178 Q62 176 62 166 V68 Q62 52 76 42 Q88 34 88 26Z';
const ROLLP='M70 172 V74 Q70 66 100 66 Q130 66 130 74 V172 Q130 182 100 182 Q70 182 70 172Z';
const EARP={bunny:'M70 172 V76 Q70 70 76 70 Q70 36 80 22 Q90 14 94 34 Q95 52 94 70 H106 Q105 52 106 34 Q110 14 120 22 Q130 36 124 70 Q130 70 130 76 V172 Q130 182 100 182 Q70 182 70 172Z',
 cat:'M70 172 V76 L72 42 L94 66 H106 L128 42 L130 76 V172 Q130 182 100 182 Q70 182 70 172Z',
 bear:'M70 172 V76 Q70 68 74 66 Q70 52 82 49 Q96 48 95 64 H105 Q104 48 118 49 Q130 52 126 66 Q130 68 130 76 V172 Q130 182 100 182 Q70 182 70 172Z'};
const EARCUT={bunny:'M70 76 Q70 70 76 70 Q70 36 80 22 Q90 14 94 34 Q95 52 94 70 H106 Q105 52 106 34 Q110 14 120 22 Q130 36 124 70 Q130 70 130 76',
 cat:'M70 76 L72 42 L94 66 H106 L128 42 L130 76',bear:'M70 76 Q70 68 74 66 Q70 52 82 49 Q96 48 95 64 H105 Q104 48 118 49 Q130 52 126 66 Q130 68 130 76'};
const ANIMAL={bunny:'小兔子',cat:'小貓',bear:'小熊'};
const FLOWER={daisy:'小雛菊',pink:'粉紅小花',sun:'向日葵',tulip:'鬱金香',morning:'牽牛花'};
// 瓶蓋輪子
function capW(x,y,col,u){return `<g><circle cx="${x}" cy="${y+2}" r="18" fill="#3A2A5A" opacity=".15"/><circle cx="${x}" cy="${y}" r="18" fill="${col}"/><circle cx="${x}" cy="${y}" r="16" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="2.6 3" opacity=".55"/><circle cx="${x}" cy="${y}" r="9" fill="#FFFFFF" opacity=".35"/><circle cx="${x}" cy="${y}" r="3.6" fill="#FFFFFF" opacity=".85"/>${hl(x-6,y-7,5,2.4,-30,.55)}</g>`}
// 花：一朵
function bloom(k,x,y,s){const u=uid('fl');s=s||1;const T=(inner)=>`<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
 if(k==='sun')return T(`${Array.from({length:12},(_,i)=>`<ellipse cx="0" cy="-15" rx="5" ry="10" fill="#FFD24D" transform="rotate(${i*30})"/>`).join('')}<circle r="10" fill="#A8744A"/><circle r="10" fill="none" stroke="#7A4A2A" stroke-width="2" stroke-dasharray="1.6 2.4"/>${hl(-3,-4,3,1.6)}`);
 if(k==='tulip')return T(`<path d="M-12 -4 Q-14 -22 -6 -26 L0 -14 L6 -26 Q14 -22 12 -4 Q10 10 0 10 Q-10 10 -12 -4Z" fill="#FF6F8E"/><path d="M-6 -26 L0 -14 L6 -26 Q0 -30 -6 -26Z" fill="#FF9AB0"/><path d="M-7 -6 Q-8 -16 -4 -20" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>`);
 if(k==='morning')return T(`<circle r="16" fill="#8A7AF0"/><circle r="11" fill="#B8AAFF"/><path d="M0 -10 L2.6 -3 L10 -2 L4 3 L6 10 L0 6 L-6 10 L-4 3 L-10 -2 L-2.6 -3Z" fill="#FFFFFF" opacity=".9"/><circle r="3" fill="#FFE27A"/>`);
 if(k==='pink')return T(`${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-10" r="8.4" fill="#FF9EC4" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#FFFFFF"/><circle r="3" fill="#FFD24D"/>`);
 return T(`${Array.from({length:10},(_,i)=>`<ellipse cx="0" cy="-11" rx="4" ry="8" fill="#FFFFFF" transform="rotate(${i*36})"/>`).join('')}<circle r="6.4" fill="#FFD24D"/>${hl(-2,-2,2.4,1.2)}`)}
function bunch(k){return `<g><path d="M92 100 Q84 70 74 44 M100 100 Q100 60 100 28 M108 100 Q116 72 126 48" stroke="#5FB86A" stroke-width="4.4" fill="none" stroke-linecap="round"/>
 <path d="M86 78 Q70 72 66 82 Q78 90 87 84Z M112 74 Q128 66 134 76 Q122 86 112 80Z" fill="#7FD08A"/>${bloom(k,74,44,1)}${bloom(k,126,48,1)}${bloom(k,100,28,1.12)}</g>`}
// 紙捲小動物的臉
function face(k){const eyes=`<circle cx="88" cy="104" r="5" fill="#2A2A3A"/><circle cx="112" cy="104" r="5" fill="#2A2A3A"/><circle cx="89.6" cy="102.4" r="1.8" fill="#FFFFFF"/><circle cx="113.6" cy="102.4" r="1.8" fill="#FFFFFF"/>
 <ellipse cx="80" cy="116" rx="6" ry="3.4" fill="#FF9AB0" opacity=".75"/><ellipse cx="120" cy="116" rx="6" ry="3.4" fill="#FF9AB0" opacity=".75"/>`;
 if(k==='bear')return `<g>${eyes}<ellipse cx="100" cy="118" rx="12" ry="9" fill="#FFF3E0"/><ellipse cx="100" cy="114.6" rx="4.4" ry="3.2" fill="#6A4A3A"/><path d="M96 120 Q100 124 104 120" stroke="#6A4A3A" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
 if(k==='cat')return `<g>${eyes}<path d="M97 112 L103 112 L100 116Z" fill="#FF7F9E"/><path d="M95 119 Q97.5 122 100 119 Q102.5 122 105 119" stroke="#C8586A" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M78 110 H66 M78 114 L67 118 M122 110 H134 M122 114 L133 118" stroke="#B89A88" stroke-width="1.8" stroke-linecap="round"/></g>`;
 return `<g>${eyes}<ellipse cx="100" cy="113" rx="3.6" ry="2.8" fill="#FF7F9E"/><path d="M100 116 V119 M96 120 Q100 123 104 120" stroke="#C8586A" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`}
const ARMS=`<g><path d="M71 128 Q56 132 54 146 Q58 152 64 146 Q66 138 72 138Z" fill="#FF9FC4"/><path d="M129 128 Q144 132 146 146 Q142 152 136 146 Q134 138 128 138Z" fill="#FF9FC4"/><path d="M60 140 Q62 134 68 132 M140 140 Q138 134 132 132" stroke="#FFFFFF" stroke-width="1.8" opacity=".6" fill="none" stroke-linecap="round"/></g>`;
const NEWCR={
 rc32car:{n:'紙盒小車',gift:'',piece:CARP,cut:[CARP.replace(/Z$/,'')],sheet:[30,56,140,96],anim:'swim',org:[100,152],vb:[22,48,158,126],stand:1,
  over:(u,c)=>`<path d="M62 92 H130" stroke="#5A3A1E" stroke-width="2" opacity=".18"/><path d="M36 100 H164" stroke="#FFFFFF" stroke-width="2" opacity=".28"/>
   <rect x="90" y="92" width="13" height="60" fill="#FFF3DA" opacity=".5"/><path d="M118 100 V144" stroke="#5A3A1E" stroke-width="2" opacity=".16"/><circle cx="124" cy="120" r="2.6" fill="#5A3A1E" opacity=".3"/>
   <rect x="70" y="64" width="24" height="24" rx="6" fill="#E2F4FF"/><rect x="100" y="64" width="24" height="24" rx="6" fill="#E2F4FF"/><path d="M74 84 L89 69 M104 84 L119 69" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
   <circle cx="163" cy="112" r="7" fill="#FFE27A"/><circle cx="161" cy="110" r="2.4" fill="#FFFFFF"/><rect x="31" y="104" width="6" height="13" rx="2.4" fill="#FF8A8A"/><rect x="158" y="136" width="13" height="8" rx="3" fill="#D8D8E8"/>`,
  parts:{w1:{at:[64,152],z:'front',box:[44,132,40,42],d:u=>capW(64,152,'#FF6F6F',u)},w2:{at:[136,152],z:'front',box:[116,132,40,42],d:u=>capW(136,152,'#4F9BE8',u)}}}};
Object.keys(FLOWER).forEach(f=>{NEWCR['rc32vase_'+f]={n:'寶特瓶花瓶',gift:'',piece:VASEP,cut:[VASEP.replace(/Z$/,'')],sheet:[62,94,76,88],anim:'sway',org:[100,182],vb:[40,6,120,180],stand:1,
 over:(u,c)=>`<path d="M62 118 H138 M62 152 H138" stroke="#FFFFFF" stroke-width="6" opacity=".32"/><path d="M62 98 Q100 104 138 98" stroke="#FFFFFF" stroke-width="3" opacity=".75" fill="none"/>
  <rect x="70" y="102" width="7" height="66" rx="3.5" fill="#FFFFFF" opacity=".38"/><path d="M72 178 Q80 172 88 180 Q96 172 104 181 Q112 172 120 180 Q126 174 130 177" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".5"/>
  <path d="M100 146 Q90 138 91 132 Q92 128 96 129 Q99 130 100 133 Q101 130 104 129 Q108 128 109 132 Q110 138 100 146Z" fill="#FFFFFF" opacity=".85"/>`,
 parts:{flowers:{at:[100,56],z:'back',box:[44,8,112,96],d:u=>bunch(f)}}}});
Object.keys(ANIMAL).forEach(a=>{NEWCR['rc32roll_'+a]={n:'紙捲小動物',gift:'',piece:EARP[a],cut:[EARCUT[a]],sheet:[70,20,60,162],anim:'twk',org:[100,182],vb:[44,12,112,174],stand:1,
 over:(u,c)=>`${a==='bunny'?`<path d="M80 66 Q76 40 82 28 Q88 24 89 38 Q90 52 88 66Z M120 66 Q124 40 118 28 Q112 24 111 38 Q110 52 112 66Z" fill="#FFC8DA" opacity=".85"/>`:a==='cat'?`<path d="M75 60 L76 50 L86 62Z M125 60 L124 50 L114 62Z" fill="#FFC8DA" opacity=".85"/>`:`<circle cx="83" cy="58" r="6" fill="#FFC8DA" opacity=".85"/><circle cx="117" cy="58" r="6" fill="#FFC8DA" opacity=".85"/>`}
  <rect x="118" y="62" width="12" height="122" fill="#3A2A5A" opacity=".08"/><path d="M70 136 L130 152 M70 164 L130 180" stroke="#FFFFFF" stroke-width="2" opacity=".3"/><ellipse cx="100" cy="152" rx="17" ry="14" fill="#FFFFFF" opacity=".45"/><rect x="76" y="76" width="5" height="96" rx="2.5" fill="#FFFFFF" opacity=".35"/>`,
 parts:{face:{at:[100,110],z:'front',box:[64,94,72,32],d:u=>face(a)},arms:{at:[100,138],z:'front',box:[50,124,100,32],d:u=>ARMS}}}});
const KN=k=>/^rc32car/.test(k)?'car':/^rc32vase/.test(k)?'vase':/^rc32roll/.test(k)?'roll':'';
const TT={};Object.keys(NEWCR).forEach(k=>{const w=KN(k);TT['n_'+k]=RL['RC32_n_'+w];TT['d_'+k]=RL['RC32_d_'+w];TT['r_'+k]=RL['RC32_r_'+w]});
function install(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR)return false;Object.keys(NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=NEWCR[k]});
 const T=window.__H23T;if(T&&typeof T==='object')Object.keys(TT).forEach(k=>{if(!T[k])T[k]=TT[k]});return true}catch(e){console.log('rc32 install',e);return false}}
install();
const WS=(w,opt)=>{try{return window.__H23.workSVG(w,opt||{})}catch(e){return ''}};
const SAMPLE={car:{k:'rc32car',c:5,s:[],t:[]},vase:{k:'rc32vase_daisy',c:0,s:[],t:[]},roll:{k:'rc32roll_bunny',c:0,s:[],t:[]}};
const NEED={car:{box:2},vase:{bottle:1},roll:{roll:1}};
const WORKN={car:'紙盒小車',vase:'寶特瓶花瓶',roll:'紙捲小動物'};

/* ---------- 大人的手（比小朋友的手大，袖口、拿工具；沒有黑色描邊） ---------- */
// 大人的手（跟按鈕上同一位媽媽：黃色短袖、前臂露出來）：手腕、手指彎起來握著工具（工具尖端的位置跟原本一樣，見 TIP）。袖子畫很長，一直連到畫布外面，不會看到切斷的地方
function adultHand(tool){const u=uid('ah');const H={
 poke:`<path d="M10 8 L4 34" stroke="#FFE4D4" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M-6.500 30 L-40 104 L-8 116 L14.700 37Z" fill="#FFE4D4"/><path d="M-13 46 L-36 97" stroke="#F0BDA6" stroke-width="2" stroke-linecap="round"/><path d="M-2 44 L-24 92" stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round"/><path d="M-44 88 Q-51 91 -54 101 L-134 286 L-74 312 L3 130 Q7 117 -4 107 Q-22 91 -44 88Z" fill="url(#${u})"/><path d="M-43 90 Q-22 93 -5 108" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-46 112 L-108 256" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/><ellipse cx="7.2" cy="-2.2" rx="19" ry="14" fill="#FFE4D4" transform="rotate(-50 7.2 -2.2)"/><g transform="translate(18 -14) rotate(-50)"><rect x="-26" y="-3" width="43" height="14" rx="7" fill="#E8B070"/><rect x="-24" y="-1.5" width="39" height="4" rx="2" fill="#F6D2A0"/><rect x="14" y="-1" width="5" height="10" rx="2" fill="#C98A4A"/><path d="M18 1.5 L34 4 L18 6.500Z" fill="#B8C0D6"/></g><path d="M-5.0 4.5 L8.8 16.1" stroke="#F0BDA6" stroke-width="9.0" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5.0 4.5 L8.8 16.1" stroke="#FFE4D4" stroke-width="6.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-0.1 -1.3 L13.7 10.3" stroke="#F0BDA6" stroke-width="9.0" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-0.1 -1.3 L13.7 10.3" stroke="#FFE4D4" stroke-width="6.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.8 -7.1 L18.5 4.5" stroke="#F0BDA6" stroke-width="9.0" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.8 -7.1 L18.5 4.5" stroke="#FFE4D4" stroke-width="6.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.6 -12.9 L22.7 -2.0" stroke="#F0BDA6" stroke-width="9.0" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.6 -12.9 L22.7 -2.0" stroke="#FFE4D4" stroke-width="6.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6.7 1.8 L6.8 -14.3" stroke="#FFE4D4" stroke-width="12" stroke-linecap="round"/><path d="M2.3 -8.9 Q13.8 -16.3 22.9 -13.2" stroke="#F0BDA6" stroke-width="9.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.3 -8.9 Q13.8 -16.3 22.9 -13.2" stroke="#FFE4D4" stroke-width="7.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 scissors:`<path d="M10 8 L4 34" stroke="#FFE4D4" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M-6.500 30 L-40 104 L-8 116 L14.700 37Z" fill="#FFE4D4"/><path d="M-13 46 L-36 97" stroke="#F0BDA6" stroke-width="2" stroke-linecap="round"/><path d="M-2 44 L-24 92" stroke="#fff" stroke-width="4" opacity=".5" stroke-linecap="round"/><path d="M-44 88 Q-51 91 -54 101 L-134 286 L-74 312 L3 130 Q7 117 -4 107 Q-22 91 -44 88Z" fill="url(#${u})"/><path d="M-43 90 Q-22 93 -5 108" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-46 112 L-108 256" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/><ellipse cx="2" cy="16" rx="15" ry="18" fill="#FFE4D4" transform="rotate(14 2 16)"/><path d="M0 6 Q2 -6 12 -8" stroke="#F0BDA6" stroke-width="10.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 6 Q2 -6 12 -8" stroke="#FFE4D4" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(22 -8) rotate(-28)"><path d="M-3 0 L34 -6 Q36 -4 34 -2 L-2 6Z" fill="#C8CEDE"/><path d="M-3 6 L34 6 Q36 8 34 10 L-2 1Z" fill="#B0B8CC"/><circle cx="-9" cy="-5" r="8" fill="none" stroke="#FF6F91" stroke-width="4.5"/><circle cx="-9" cy="11.5" r="8" fill="none" stroke="#FF6F91" stroke-width="4.5"/><circle cx="2" cy="3" r="2.4" fill="#8A8FA8"/></g><path d="M4 20 Q14 16 20 7" stroke="#F0BDA6" stroke-width="9.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 20 Q14 16 20 7" stroke="#FFE4D4" stroke-width="7.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 27 Q15 25 21 16" stroke="#F0BDA6" stroke-width="9.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 27 Q15 25 21 16" stroke="#FFE4D4" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 33 Q11 33 17 26" stroke="#F0BDA6" stroke-width="8.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 33 Q11 33 17 26" stroke="#FFE4D4" stroke-width="6.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 12 L0 31" stroke="#FFE4D4" stroke-width="13" stroke-linecap="round"/><ellipse cx="13.5" cy="-9" rx="3" ry="2.2" fill="#FFCFC0" transform="rotate(-20 13.5 -9)"/>`};
 return `<g class="rc32ah"><defs>${lg(u,'#FFF1B8','#FFDE84')}</defs>${H[tool==='scissors'?'scissors':'poke']}</g>`}
const HANDI=t=>(window.BP34&&BP34.face&&BP34.face(t||'scissors'))||`<svg viewBox="-36 -38 100 130" aria-hidden="true">${adultHand('scissors')}</svg>`;

/* ======================================================================
 * 三、手作小工坊：回收材料箱、4 步做一件
 * ====================================================================== */
function crSt(){let o=V2.craft23;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.craft23={w:[],show:[]};if(!Array.isArray(o.w))o.w=[];if(!Array.isArray(o.show))o.show=[];return o}
const worksN=()=>{try{return window.__H23.works().length}catch(e){return crSt().w.length}};
function setShow(id){const o=crSt();const ids=(()=>{try{return __H23.works().map(w=>w.i)}catch(e){return o.w.map(w=>w.i)}})();o.show=o.show.filter(i=>i!==id&&ids.includes(i));let bumped=null;o.show.push(id);while(o.show.length>4)bumped=o.show.shift();sv();return bumped}
function farmFlowers(){try{const s=(V2.farm&&Array.isArray(V2.farm.sill))?V2.farm.sill:[];return ['sun','tulip','morning'].filter(k=>s.includes(k))}catch(e){return []}}
const enough=w=>Object.entries(NEED[w]).every(([m,n])=>st().m[m]>=n);
const made=w=>{try{return crSt().w.some(x=>x&&KN(x.k)===w)}catch(e){return false}};
function menuCard(){const opts=document.getElementById('cr23opts');if(!opts||opts.querySelector('.rc32opt'))return;const o=st();
 opts.insertAdjacentHTML('beforeend',`<button class="cr23opt rc32opt" type="button" data-k="rc32box"><span class="cr23oi">${boxIcon()}</span><b>回收材料箱</b><small class="rc32cnt">${['box','bottle','roll'].map(k=>`<i>${matSVG(k)}${o.m[k]}</i>`).join('')}</small></button>`);
 const me=opts.querySelector('.rc32opt');me.onclick=e=>{e.stopPropagation();snd('pop');opts.querySelectorAll('.cr23opt').forEach(x=>x.classList.toggle('sel',x===me));openBox()}}
{const _c=SCREENS.craft23;if(typeof _c==='function'){SCREENS.craft23=function(){install();const r=_c.apply(this,arguments);try{menuCard()}catch(e){console.log('rc32 menu',e)}return r}}}
function openBox(){const root=document.querySelector('#screen .cr23');if(!root||document.querySelector('#screen .rc32box'))return;const o=st();
 const d=overlay(screen,`<div class="card rc32bc"><div class="rc32bh"><span class="rc32bi">${boxIcon()}</span><b>回收材料箱</b><button type="button" class="rc32x" aria-label="關起來">✕</button></div>
  <div class="rc32mats">${['box','bottle','roll'].map(k=>`<button type="button" class="rc32mat" data-m="${k}" aria-label="${MAT[k].n}"><span class="rc32mi">${matSVG(k)}</span><b>${MAT[k].n}</b><span class="rc32n">×${o.m[k]}</span></button>`).join('')}</div>
  <div class="rc32made">做過的回收作品 ${['car','vase','roll'].filter(made).length}／3</div><div class="rc32works">${['car','vase','roll'].map(w=>{const ok=enough(w);return `<button type="button" class="rc32work${ok?'':' need'}" data-w="${w}"><span class="rc32wi">${WS(SAMPLE[w])}</span>${made(w)?'<small class="rc32done">做過了</small>':''}<b>${WORKN[w]}</b><span class="rc32req">${Object.entries(NEED[w]).map(([m,n])=>`<i>${matSVG(m)}×${n}</i>`).join('')}</span></button>`}).join('')}</div></div>`);
 d.classList.add('rc32box');
 d.querySelector('.rc32x').onclick=()=>{snd('pop');try{hush()}catch(e){}d.remove()};
 d.querySelectorAll('.rc32mat').forEach(b=>b.onclick=()=>{snd('pop');b.classList.remove('rc32bump');void b.offsetWidth;b.classList.add('rc32bump');sayL([RL[MAT[b.dataset.m].tip]])});
 d.querySelectorAll('.rc32work').forEach(b=>b.onclick=()=>{const w=b.dataset.w;snd('pop');
  if(!enough(w)){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');Object.keys(NEED[w]).forEach(m=>{const x=d.querySelector(`.rc32mat[data-m="${m}"]`);if(x){x.classList.remove('rc32bump');void x.offsetWidth;x.classList.add('rc32bump')}});sayL([RL.RC32_need]);return}
  d.remove();make(w)});
 sayL([RL.RC32_box])}

/* ---------- 做一件（借用手作小工坊的畫布、提示、工具區，版面照原本） ---------- */
let M=null;const STEPN={car:['疊紙盒','請大人戳洞','塗顏色','裝輪子'],vase:['洗乾淨','請大人剪開','貼膠帶','插花'],roll:['選動物','請大人剪耳朵','塗顏色','貼眼睛和手']};
const $i=id=>document.getElementById(id);
const live=()=>!!M&&S.screen==='craft23'&&!!document.querySelector('#screen .cr23');
// 難度跟著她：同一件第二次做，塗顏色那步多一排貼紙可以選；第三次起多一步「自由裝飾」（自己點貼紙貼在喜歡的地方）
const madeN=w=>{const o=st();return (o.made&&+o.made[w])||0};
function make(w){const root=document.querySelector('#screen .cr23');if(!root)return;const mn=madeN(w);M={w,step:0,c:w==='roll'?2:w==='car'?5:0,kind:w==='roll'?'bunny':'daisy',glued:[],t:[],stk:-1,mn,seq:mn>=2?[0,1,2,'deco',3]:[0,1,2,3],tok:Math.random()};
 const menu=$i('cr23menu');if(menu)menu.style.display='none';['cr23top','cr23tipw','cr23main'].forEach(id=>{const e=$i(id);if(e)e.hidden=false});
 const top=$i('cr23top');if(top){const dots=$i('cr23dots');if(dots)dots.style.display='none';if(!top.querySelector('.rc32steps'))top.insertAdjacentHTML('afterbegin','<div class="rc32steps"></div>')}
 const spk=$i('cr23spk');if(spk)spk.onclick=e=>{e.stopPropagation();if(M&&M.tipK)sayL([RL[M.tipK]||M.tipK])};
 addEventListener('resize',onRes);step(0);
 // 每一件都有一位小客人隨機走進畫布來看（點牠會開心跳，2.9 的 GC29.guest，台詞是錄好的）
 try{const G=window.GC29,cv=$i('cr23canv'),tk=M.tok;if(G&&G.guest&&cv)G.guest(cv,()=>!!M&&M.tok===tk&&live(),{who:{car:['dog','kitten','duck'],vase:['bee','butterfly','bunny'],roll:['bunny','kitten','hedgehog']}[w],gift:'heart',y:98,w:20,end:4,min:4000,max:11000,stay:8000})}catch(e){}}
function onRes(){if(!live()){removeEventListener('resize',onRes);return}fit()}
function setTip(k){if(!M)return;M.tipK=k;const t=$i('cr23tip');if(t)t.textContent=ht(RL[k]||OLD[k]||k);sayL([RL[k]||OLD[k]||k])}
function chips(){const box=document.querySelector('#cr23top .rc32steps');if(!box||!M)return;const n=M.seq.length;
 box.innerHTML=M.seq.map((b,i)=>`<span class="rc32chip${i<M.step?' on':''}${i===M.step?' now':''}"><svg viewBox="0 0 200 200" aria-hidden="true">${b==='deco'?thumbDeco(M.w):thumb(M.w,b)}</svg><i>${i<M.step?'✓':i+1}</i></span>`).join('');
 const stn=$i('cr23stn');if(stn)stn.textContent=M.step<n?`${M.step+1}. ${M.seq[M.step]==='deco'?'自由裝飾':STEPN[M.w][M.seq[M.step]]}`:'完成！'}
function step(i){if(!live())return;M.step=i;M.busy=false;chips();{const rt=document.querySelector('#screen .cr23');if(rt)rt.classList.add('rc32on')}const tl=$i('cr23tools');if(tl){tl.innerHTML='';tl.className='cr23tools rc32tools rc32t'+i}
 const F={car:[carStack,adult,paint,carWheels],vase:[wash,adult,paint,flowers],roll:[pickAnimal,adult,paint,rollParts]}[M.w];if(i>=M.seq.length)return done();const b=M.seq[i];(b==='deco'?deco:F[b])();fit()}
function canvas(svg){const c=$i('cr23canv');if(!c)return null;const old=c.querySelector('#rc32svg');if(old)old.remove();[...c.children].forEach(x=>{if(!x.classList.contains('gc9guest'))x.remove()});c.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 200 200" id="rc32svg" class="rc32cv">${svg}</svg>`);return $i('rc32svg')}
function svgPt(svg,e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();if(!m)return {x:0,y:0};const q=p.matrixTransform(m.inverse());return {x:q.x,y:q.y}}
const curK=()=>M.w==='car'?'rc32car':M.w==='vase'?'rc32vase_'+M.kind:'rc32roll_'+M.kind;
const workNow=parts=>WS({k:curK(),c:M.c,s:[],t:(M&&M.t)||[]},{parts:parts||[]}).replace(/^<svg[^>]*>|<\/svg>$/g,'');
const nextBtn=(txt,f)=>`<button class="btn cr23next" id="rc32next" type="button">${txt||'下一步'}</button>`;
function bindNext(f){const b=$i('rc32next');if(b)b.onclick=()=>{snd('pop');(f||(()=>step(M.step+1)))()}}
// 畫布：正方形，算法照手作小工坊（直放在上、橫放在左）
function fit(){try{const m=$i('cr23main'),cv=$i('cr23canv'),tl=$i('cr23tools');if(!m||!cv)return;
 if(matchMedia('(orientation:landscape) and (max-height:500px)').matches){const root=m.closest('.cr23');const R0=root.getBoundingClientRect();m.classList.add('land');cv.style.width=cv.style.height=Math.max(150,Math.floor(Math.min(R0.height-24,R0.width*.5)))+'px';return}
 const r=m.getBoundingClientRect();const land=r.width>r.height*1.05;m.classList.toggle('land',land);let s=land?Math.min(r.height-8,r.width*.58):Math.min(r.width-8,r.height*.64);
 if(!land&&tl){const kids=[...tl.children].filter(c=>c.offsetParent!==null);let need=kids.reduce((t,c)=>t+c.offsetHeight,0)+8*Math.max(0,kids.length-1)+12;if(s+need+10>r.height)s=r.height-need-10}
 cv.style.width=cv.style.height=Math.max(150,Math.floor(s))+'px'}catch(e){}}

/* ---------- 原料的樣子（第 1、2 步） ---------- */
const RAWDEF=u=>`<defs>${lg(u+'c',CARD[0],CARD[1])}${lg(u+'cs','#E2B47C','#B98450')}${lg(u+'b','#EAF8FF','#A8D8F2',1,0)}${lg(u+'r','#F4D6AC','#D3A066',1,0)}</defs>`;
function rawCar(u,o){o=o||{};const dx=o.dx||0,dy=o.dy||0;const holes=o.holes||0;
 return `<ellipse cx="100" cy="158" rx="76" ry="7" fill="#3A2A5A" opacity=".12"/>
  <path d="${BODYP}" fill="url(#${u}c)"/><path d="M36 100 H164" stroke="#FFFFFF" stroke-width="2" opacity=".3"/><rect x="90" y="92" width="13" height="60" fill="#FFF3DA" opacity=".55"/>
  ${holes>0?`<circle cx="64" cy="146" r="4.4" fill="#7A4A2A"/>`:''}${holes>1?`<circle cx="136" cy="146" r="4.4" fill="#7A4A2A"/>`:''}
  ${o.target?`<path d="${CABP}" fill="#FFF3A0" opacity=".45" class="rc32pulse"/><path d="${CABP}" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-dasharray="6 5"/>`:''}
  <g id="rc32cab" transform="translate(${dx} ${dy})"><path d="${CABP}" fill="url(#${u}cs)"/><path d="M62 70 H130" stroke="#FFFFFF" stroke-width="2" opacity=".3"/><rect x="90" y="56" width="12" height="40" fill="#FFF3DA" opacity=".55"/>${hl(74,64,7,3,-20,.45)}</g>`}
function rawBottle(u,o){o=o||{};const dirt=o.dirt==null?1:o.dirt;const cut=o.cut||0;const k=uid('bc');
 const body=`<path d="${BOTTLEP}" fill="url(#${u}b)" opacity=".96"/><rect x="62" y="110" width="76" height="30" fill="#7FD0B8"/><path d="M74 125 H126" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <path d="M62 80 H138 M62 160 H138" stroke="#FFFFFF" stroke-width="2.4" opacity=".7"/><rect x="70" y="64" width="7" height="104" rx="3.5" fill="#FFFFFF" opacity=".55"/>
  <path d="M64 170 Q100 160 136 170 V166 Q136 176 128 178 Q118 182 100 182 Q82 182 72 178 Q64 176 64 166Z" fill="#E8D070" opacity="${(.55*dirt).toFixed(2)}"/>
  ${[[86,90,7],[118,98,6],[96,150,8],[124,146,5],[80,136,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#B89060" opacity="${(.55*dirt).toFixed(2)}"/>`).join('')}`;
 return `<defs><clipPath id="${k}t"><rect x="0" y="0" width="200" height="96"/></clipPath><clipPath id="${k}b"><rect x="0" y="96" width="200" height="110"/></clipPath></defs>
  <ellipse cx="100" cy="184" rx="44" ry="6" fill="#3A2A5A" opacity=".12"/>
  <g id="rc32top" ${cut?'class="rc32away"':''}><g clip-path="url(#${k}t)">${body}</g><rect x="86" y="6" width="28" height="12" rx="4" fill="#5FBF62"/><rect x="86" y="6" width="28" height="4" rx="2" fill="#9BE07A"/></g>
  <g clip-path="url(#${k}b)">${body}</g>${cut?`<path d="M62 97 Q100 103 138 97" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".8"/>`:''}
  ${o.line?`<path d="M58 96 H142" stroke="#6A4AB0" stroke-width="2.6" stroke-dasharray="7 5" stroke-linecap="round"/>`:''}`}
function rawRoll(u,o){o=o||{};const a=o.a||'bunny';const cut=o.cut||0;
 return `<ellipse cx="100" cy="186" rx="40" ry="6" fill="#3A2A5A" opacity=".12"/>
  <path d="${cut?EARP[a]:ROLLP}" fill="url(#${u}r)"/><path d="M70 110 L130 126 M70 146 L130 162" stroke="#C89060" stroke-width="2.4" opacity=".5"/><rect x="76" y="76" width="5" height="96" rx="2.5" fill="#FFFFFF" opacity=".4"/>
  ${cut?'':`<ellipse cx="100" cy="70" rx="30" ry="8" fill="#EAC894"/><ellipse cx="100" cy="71" rx="22" ry="5" fill="#A87444"/>`}
  ${!cut&&o.line?`<path d="${EARCUT[a]}" fill="none" stroke="#6A4AB0" stroke-width="2.6" stroke-dasharray="7 5" stroke-linecap="round" stroke-linejoin="round"/>`:''}`}
// 步驟小圖（上面一排）
function thumb(w,i){const u=uid('th');
 if(w==='car'){if(i===0)return RAWDEF(u)+rawCar(u,{dx:-20,dy:-36});if(i===1)return RAWDEF(u)+rawCar(u,{holes:2})+`<g transform="translate(150 120) scale(.9)">${adultHand('poke')}</g>`;if(i===2)return WS({k:'rc32car',c:1,s:[],t:[]},{parts:[]}).replace(/^<svg[^>]*>|<\/svg>$/g,'');return WS(SAMPLE.car).replace(/^<svg[^>]*>|<\/svg>$/g,'')}
 if(w==='vase'){if(i===0)return RAWDEF(u)+rawBottle(u,{dirt:.6})+[[60,60],[140,80],[150,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#FFFFFF" opacity=".8"/>`).join('');if(i===1)return RAWDEF(u)+rawBottle(u,{dirt:0,line:1})+`<g transform="translate(150 96) scale(.9)">${adultHand('scissors')}</g>`;if(i===2)return WS({k:'rc32vase_daisy',c:0,s:[],t:[]},{parts:[]}).replace(/^<svg[^>]*>|<\/svg>$/g,'');return WS(SAMPLE.vase).replace(/^<svg[^>]*>|<\/svg>$/g,'')}
 if(i===0)return RAWDEF(u)+rawRoll(u,{a:'bunny',line:1});if(i===1)return RAWDEF(u)+rawRoll(u,{a:'bunny',cut:1})+`<g transform="translate(150 60) scale(.9)">${adultHand('scissors')}</g>`;if(i===2)return WS({k:'rc32roll_bunny',c:0,s:[],t:[]},{parts:[]}).replace(/^<svg[^>]*>|<\/svg>$/g,'');return WS(SAMPLE.roll).replace(/^<svg[^>]*>|<\/svg>$/g,'')}

/* ---------- 第 1 步 ---------- */
// 紙盒小車：把小紙盒拖到大紙盒上面
function carStack(){const u=uid('cs');let dx=-34,dy=-38,miss=0,drag=null,ok=false;
 const draw=o=>{const svg=canvas(RAWDEF(u)+rawCar(u,o));bind(svg);return svg};
 function bind(svg){svg.onpointerdown=e=>{if(ok)return;const p=svgPt(svg,e);if(p.x>62+dx-12&&p.x<130+dx+12&&p.y>56+dy-12&&p.y<96+dy+12){e.preventDefault();try{svg.setPointerCapture(e.pointerId)}catch(_){}drag={x:p.x-dx,y:p.y-dy}}};
  svg.onpointermove=e=>{if(!drag)return;const p=svgPt(svg,e);dx=p.x-drag.x;dy=p.y-drag.y;const g=svg.querySelector('#rc32cab');if(g)g.setAttribute('transform',`translate(${n1(dx)} ${n1(dy)})`)};
  svg.onpointerup=svg.onpointercancel=()=>{if(!drag)return;drag=null;
   if(Math.hypot(dx,dy)<28){ok=true;dx=0;dy=0;draw({});snd('gem');try{burstEl($i('cr23canv'),12)}catch(_){}setTip('glue_ok');const my=M.step;setTimeout(()=>{if(live()&&M.step===my)step(my+1)},RM()?500:1200)}
   else{miss++;snd('hop');dx=-34;dy=-38;draw({dx,dy,target:1});setTip(miss>=2?'glue_hint':'glue_try')}}}
 draw({dx,dy,target:1});
 const tl=$i('cr23tools');tl.innerHTML=`<div class="rc32big">${matSVG('box')}${matSVG('box')}</div><p class="cr23note">用手指把小紙盒拖到發亮的地方</p>`;
 setTip('RC32_car1')}
// 寶特瓶：用手指刷一刷，洗乾淨
function wash(){const u=uid('vw');let dirt=1,dist=0,last=null;wash.n=0;const svg=canvas(RAWDEF(u)+`<g id="rc32bt">${rawBottle(u,{dirt})}</g><g id="rc32bub"></g>`);
 const bt=svg.querySelector('#rc32bt'),bub=svg.querySelector('#rc32bub');let cleaned=false;
 const on=e=>{if(cleaned)return;const p=svgPt(svg,e);if(p.x<56||p.x>144||p.y<10||p.y>186){last=null;return}if(last){const d=Math.hypot(p.x-last.x,p.y-last.y);dist+=d;
   if(d>3&&!RM()&&bub.childElementCount<14){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',n1(p.x+(Math.random()*16-8)));c.setAttribute('cy',n1(p.y+(Math.random()*16-8)));c.setAttribute('r',n1(4+Math.random()*6));c.setAttribute('class','rc32bb');bub.appendChild(c);setTimeout(()=>c.remove(),900)}}
  last=p;const nd=Math.max(0,1-dist/900);if(Math.abs(nd-dirt)>.04||nd===0){dirt=nd;bt.innerHTML=rawBottle(u,{dirt})}
  if(Math.floor(dist/160)>(wash.n||0)){wash.n=Math.floor(dist/160);snd('crunch')}if(dirt<=0){cleaned=true;snd('gem');try{burstEl($i('cr23canv'),14)}catch(_){}setTip('RC32_clean');const my=M.step;setTimeout(()=>{if(live()&&M.step===my)step(my+1)},RM()?600:1400)}};
 svg.onpointerdown=e=>{e.preventDefault();try{svg.setPointerCapture(e.pointerId)}catch(_){}last=null;on(e)};svg.onpointermove=e=>{if(e.buttons||e.pointerType==='touch')on(e)};svg.onpointerup=svg.onpointercancel=()=>{last=null};
 const tl=$i('cr23tools');tl.innerHTML=`<div class="rc32big">${matSVG('bottle')}<svg viewBox="0 0 40 40" class="rc32drop" aria-hidden="true"><path d="M20 4 Q32 20 30 27 Q28 36 20 36 Q12 36 10 27 Q8 20 20 4Z" fill="#7FC8FF"/><ellipse cx="16" cy="24" rx="3" ry="5" fill="#FFFFFF" opacity=".6"/></svg></div><p class="cr23note">在寶特瓶上，用手指來回刷一刷</p>`;
 setTip('RC32_vase1')}
// 紙捲：選一隻動物
function pickAnimal(){const u=uid('ra');const draw=()=>canvas(RAWDEF(u)+rawRoll(u,{a:M.kind,line:1}));draw();
 const tl=$i('cr23tools');tl.innerHTML=`<div class="cr23row rc32ani">${Object.keys(ANIMAL).map(a=>{const v=uid('pa');return `<button type="button" class="rc32pick${a===M.kind?' sel':''}" data-a="${a}" aria-label="${ANIMAL[a]}"><svg viewBox="40 10 120 180" aria-hidden="true">${RAWDEF(v)}${rawRoll(v,{a,cut:1})}${face(a)}</svg><b>${ANIMAL[a]}</b></button>`}).join('')}</div>${nextBtn()}`;
 tl.querySelectorAll('.rc32pick').forEach(b=>b.onclick=()=>{M.kind=b.dataset.a;tl.querySelectorAll('.rc32pick').forEach(x=>x.classList.toggle('sel',x===b));snd('pop');draw()});
 bindNext();setTip('RC32_roll1')}

/* ---------- 第 2 步：請大人幫忙（剪、戳洞） ---------- */
function adult(){const u=uid('ad');const w=M.w;const tool=w==='car'?'poke':'scissors';
 const base=()=>w==='car'?rawCar(u,{holes:M.holes||0}):w==='vase'?rawBottle(u,{dirt:0,line:!M.cutDone,cut:M.cutDone?1:0}):rawRoll(u,{a:M.kind,cut:M.cutDone?1:0,line:!M.cutDone});
 M.holes=0;M.cutDone=0;
 const draw=()=>{const s=canvas(RAWDEF(u)+`<g id="rc32base">${base()}</g>${w==='car'?`<g opacity=".9"><circle cx="64" cy="146" r="9" fill="none" stroke="#6A4AB0" stroke-width="2.4" stroke-dasharray="4 3"/><circle cx="136" cy="146" r="9" fill="none" stroke="#6A4AB0" stroke-width="2.4" stroke-dasharray="4 3"/></g>`:''}<g id="rc32hand" transform="translate(160 90)" opacity="0">${adultHand(tool)}</g>`);return s};
 const svg=draw();const tl=$i('cr23tools');
 tl.innerHTML=`<div class="rc32help"><span class="rc32hi">${HANDI(tool)}</span><span class="rc32ht"><b>請大人幫忙</b><small><i>${tool==='poke'?'戳洞要用尖尖的工具':'剪刀尖尖的'}，</i><i>請大人來做</i></small></span></div><button class="btn rc32ask" id="rc32ask" type="button"><span class="rc32ai">${HANDI(tool)}</span>請大人幫忙</button>`;
 setTip(tool==='poke'?'RC32_poke':'RC32_cut');
 $i('rc32ask').onclick=()=>{if(M.busy)return;M.busy=true;snd('pop');const b=$i('rc32ask');b.disabled=true;
  const hand=svg.querySelector('#rc32hand');const base=svg.querySelector('#rc32base');
  const TIP=tool==='poke'?[40,-34]:[53,-22];
  const pts=(w==='car'?[[198,64],[64,146],[64,146],[136,146],[136,146],[198,64]]:w==='vase'?[[198,70],[58,96],[100,96],[142,96],[198,60]]:(()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',EARCUT[M.kind]);svg.appendChild(p);const L=p.getTotalLength();const o=[[198,40]];for(let i=0;i<=8;i++){const q=p.getPointAtLength(L*i/8);o.push([q.x,q.y])}o.push([198,40]);p.remove();return o})()).map(q=>[q[0]-TIP[0],q[1]-TIP[1]]);
  const dur=RM()?300:1300;const t0=performance.now();hand.setAttribute('opacity','1');let hi=0;
  // t 一定夾在 0～1（requestAnimationFrame 給的時間可能比按下去的時間早一點點，t 會變成負的）
  const at=t=>{const f=Math.max(0,Math.min(1,t))*(pts.length-1);const i=Math.min(pts.length-2,Math.floor(f)),k=f-i;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k,f]};
  const stp=M.step;let fd=0;const fin=()=>{if(fd||!live()||M.step!==stp)return;fd=1;clearTimeout(guard);hand.setAttribute('opacity','0');M.cutDone=1;M.holes=2;base.innerHTML=w==='car'?rawCar(u,{holes:2}):w==='vase'?rawBottle(u,{dirt:0,cut:1}):rawRoll(u,{a:M.kind,cut:1});
   snd('gem');try{burstEl($i('cr23canv'),14)}catch(_){}setTip('RC32_helped');const my=M.step;setTimeout(()=>{if(live()&&M.step===my)step(my+1)},RM()?500:600)};
  // 保險：動畫不管怎麼了（出錯、切到背景畫面不跑動畫），時間到一定做完這一步，不會卡住
  const guard=setTimeout(fin,dur+1200);
  const tick=now=>{if(fd||!live()||M.step!==stp)return;try{const t=Math.max(0,Math.min(1,(now-t0)/dur));const [x,y,f]=at(t);hand.setAttribute('transform',`translate(${n1(x)} ${n1(y)})`);
   if(w==='car'){const nh=f>=1.6?(f>=3.6?2:1):0;if(nh!==M.holes){M.holes=nh;base.innerHTML=rawCar(u,{holes:nh});snd('pop')}}
   else if(Math.floor(f)>hi){hi=Math.floor(f);if(hi%2)snd('crunch')}
   if(t<1)requestAnimationFrame(tick);else fin()}catch(e){console.log('rc32 hand',e);fin()}};
  if(RM()){const m=at(.5);hand.setAttribute('transform',`translate(${n1(m[0])} ${n1(m[1])})`);if(w==='car'){M.holes=1;base.innerHTML=rawCar(u,{holes:1})}setTimeout(fin,900)}else requestAnimationFrame(tick)}}

/* ---------- 第 3 步：顏色 ---------- */
const STKPOS={car:[[46,130],[150,128],[96,124]],vase:[[80,118],[120,118],[100,164]],roll:[[100,152],[84,170],[116,170]]};
const stkArt=i=>{try{return __H23.art.sticker(i)}catch(e){return ''}};
function paint(){const draw=()=>canvas(workNow([]));draw();const two=M.mn>=1;
 const tl=$i('cr23tools');tl.innerHTML=`<div class="cr23lab">顏色</div><div class="cr23sw">${PAPER.map((p,i)=>`<button type="button" class="cr23pap${i===M.c?' sel':''}" data-i="${i}" aria-label="${PAPERN[i]}" style="--a:${p[0]};--b:${p[1]}"></button>`).join('')}</div>
  ${two?`<div class="cr23lab">貼紙</div><div class="cr23row rc32stks">${[-1,0,1,2,4].map(i=>`<button type="button" class="rc32stk${i===M.stk?' sel':''}" data-i="${i}" aria-label="${i<0?'不要貼紙':'貼紙'}">${i<0?'<b>不要</b>':stkArt(i)}</button>`).join('')}</div>`:''}${nextBtn()}`;
 tl.querySelectorAll('.cr23pap').forEach(b=>b.onclick=()=>{M.c=+b.dataset.i;tl.querySelectorAll('.cr23pap').forEach(x=>x.classList.toggle('sel',x===b));snd('pop');draw()});
 tl.querySelectorAll('.rc32stk').forEach(b=>b.onclick=()=>{M.stk=+b.dataset.i;M.t=M.stk<0?[]:STKPOS[M.w].map(p=>[M.stk,p[0],p[1]]);tl.querySelectorAll('.rc32stk').forEach(x=>x.classList.toggle('sel',x===b));snd('pop');draw()});
 bindNext();setTip(two?'RC32_stk':'RC32_color')}
// 第三次起：自由裝飾（點一個貼紙，再點作品上想貼的地方；最多 14 個）
function deco(){let si=M.stk>=0?M.stk:0;const c=NEWCR[curK()];
 const draw=()=>{const svg=canvas(workNow([])+`<path d="${c.piece}" fill="#FFFFFF" fill-opacity="0" id="rc32hit"/>`);
  svg.onpointerdown=e=>{e.preventDefault();const q=svgPt(svg,e);const x=Math.round(q.x),y=Math.round(q.y);let inside=true;try{const h=svg.querySelector('#rc32hit');const P=svg.createSVGPoint();P.x=x;P.y=y;if(h&&h.isPointInFill)inside=h.isPointInFill(P)}catch(_){}
   if(!inside){snd('hop');return}if(M.t.length>=14){snd('hint');return}M.t.push([si,x,y]);snd('pop');draw();try{burstEl($i('cr23canv'),6)}catch(_){}}};draw();
 const tl=$i('cr23tools');tl.innerHTML=`<div class="cr23lab">點一個貼紙，再點作品</div><div class="cr23row rc32stks">${[0,1,2,3,4,5].map(i=>`<button type="button" class="rc32stk${i===si?' sel':''}" data-i="${i}" aria-label="貼紙">${stkArt(i)}</button>`).join('')}</div>
  <div class="cr23row"><button class="btn2 cr23undo" id="rc32undo" type="button">拿掉一個</button>${nextBtn()}</div>`;
 tl.querySelectorAll('.rc32stk').forEach(b=>b.onclick=()=>{si=+b.dataset.i;tl.querySelectorAll('.rc32stk').forEach(x=>x.classList.toggle('sel',x===b));snd('pop')});
 $i('rc32undo').onclick=()=>{if(!M.t.length)return;M.t.pop();snd('pop');draw()};
 bindNext();setTip('RC32_deco')}
function thumbDeco(w){const k=w==='car'?'rc32car':w==='vase'?'rc32vase_daisy':'rc32roll_bunny';const P=STKPOS[w];return WS({k,c:w==='car'?3:w==='vase'?6:5,s:[],t:[[0,P[0][0],P[0][1]],[1,P[1][0],P[1][1]],[2,P[2][0],P[2][1]]]},{parts:[]}).replace(/^<svg[^>]*>|<\/svg>$/g,'')}

/* ---------- 第 4 步 ---------- */
// 拖到發亮的地方（照手作原本的「黏起來」）
function glue(ids,tipK){const c=NEWCR[curK()];const miss={};
 const draw=()=>{const left=ids.filter(id=>!M.glued.includes(id));canvas(workNow(M.glued)+left.map(id=>{const a=c.parts[id].at;return `<g class="cr23tg" data-id="${id}"><circle cx="${a[0]}" cy="${a[1]}" r="20" fill="#FFF3A0" opacity=".55" class="rc32pulse"/><circle cx="${a[0]}" cy="${a[1]}" r="20" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="4 4"/></g>`}).join(''));
  const tl=$i('cr23tools');tl.innerHTML=`<div class="cr23lab">拖到發亮的地方</div><div class="cr23tray">${left.map(id=>{const p=c.parts[id],b=p.box;return `<button type="button" class="cr23part" data-id="${id}" aria-label="拖到發亮的地方"><svg viewBox="${b[0]-4} ${b[1]-4} ${b[2]+8} ${b[3]+8}" aria-hidden="true">${p.d(uid('pt'))}</svg></button>`}).join('')}</div>`;
  tl.querySelectorAll('.cr23part').forEach(bind);fit()};
 function bind(btn){const id=btn.dataset.id;let ghost=null,sx=0,sy=0,mv=false;
  btn.onpointerdown=e=>{e.preventDefault();try{btn.setPointerCapture(e.pointerId)}catch(_){}sx=e.clientX;sy=e.clientY;mv=false;const r=btn.getBoundingClientRect();
   ghost=document.createElement('div');ghost.className='cr23ghost';ghost.innerHTML=btn.innerHTML;Object.assign(ghost.style,{width:r.width+'px',height:r.height+'px',left:r.left+'px',top:r.top+'px'});ghost.dataset.ox=e.clientX-r.left;ghost.dataset.oy=e.clientY-r.top;document.body.appendChild(ghost);btn.classList.add('drag')};
  btn.onpointermove=e=>{if(!ghost)return;if(Math.hypot(e.clientX-sx,e.clientY-sy)>6)mv=true;ghost.style.left=(e.clientX-ghost.dataset.ox)+'px';ghost.style.top=(e.clientY-ghost.dataset.oy)+'px'};
  btn.onpointerup=e=>{if(!ghost)return;const g=ghost;ghost=null;btn.classList.remove('drag');
   if(!mv){g.remove();snd('pop');setTip('glue_hint');const t=document.querySelector(`#rc32svg .cr23tg[data-id="${id}"]`);if(t){t.classList.remove('cr23hint');void t.getBoundingClientRect();t.classList.add('cr23hint')}return}
   const svg=$i('rc32svg');const q=svgPt(svg,e);const a=c.parts[id].at;
   if(Math.hypot(q.x-a[0],q.y-a[1])<40){g.remove();M.glued.push(id);snd('gem');draw();try{burstEl($i('cr23canv'),14)}catch(_){}
    if(M.glued.length>=ids.length){setTip('glue_ok');const my=M.step;setTimeout(()=>{if(live()&&M.step===my)step(my+1)},RM()?500:1100)}else setTip('glue_ok');return}
   miss[id]=(miss[id]||0)+1;snd('hop');const r=btn.getBoundingClientRect();g.classList.add('back');g.style.left=r.left+'px';g.style.top=r.top+'px';setTimeout(()=>g.remove(),RM()?0:320);
   if(miss[id]>=2){const t=document.querySelector(`#rc32svg .cr23tg[data-id="${id}"]`);if(t)t.classList.add('cr23hint');setTip('glue_hint')}else setTip('glue_try')};
  btn.onpointercancel=()=>{if(ghost){ghost.remove();ghost=null;btn.classList.remove('drag')}}}
 M.glued=[];draw();setTip(tipK)}
function carWheels(){glue(['w1','w2'],'RC32_car4')}
function rollParts(){glue(['face','arms'],'RC32_roll4')}
// 寶特瓶花瓶：選一種花（農場種出來的花標「農場」）
function flowers(){const farm=farmFlowers();const list=['daisy','pink'].concat(farm);if(!list.includes(M.kind))M.kind=list[0];
 const draw=()=>canvas(workNow(['flowers']));draw();
 const tl=$i('cr23tools');tl.innerHTML=`<div class="cr23lab">選一種花</div><div class="cr23row rc32fl">${list.map(f=>`<button type="button" class="rc32pick rc32fpick${f===M.kind?' sel':''}" data-f="${f}" aria-label="${FLOWER[f]}"><svg viewBox="60 0 80 70" aria-hidden="true">${bloom(f,100,34,1.6)}</svg><b>${FLOWER[f]}</b>${farm.includes(f)?'<small class="rc32farm">農場</small>':''}</button>`).join('')}</div>${nextBtn('做好了！')}`;
 tl.querySelectorAll('.rc32fpick').forEach(b=>b.onclick=()=>{M.kind=b.dataset.f;tl.querySelectorAll('.rc32fpick').forEach(x=>x.classList.toggle('sel',x===b));snd('pop');draw();if(farm.includes(M.kind))sayL([RL.RC32_farm])});
 bindNext(()=>step(M.step+1));setTip('RC32_vase4')}

/* ---------- 完成：存作品（照手作原本的格式）、扣材料、寶石、放進房間 ---------- */
function done(){const k=curK();const w={k,c:M.c,s:[],t:(M.t||[]).slice(0,14)};{const o=st();if(!o.made||typeof o.made!=='object')o.made={};o.made[M.w]=(+o.made[M.w]||0)+1;sv()}chips();const cv=$i('cr23canv');if(cv)cv.innerHTML=WS(w,{cls:'cr23anim'});const tl=$i('cr23tools');if(tl)tl.innerHTML='';
 w.i='w'+Date.now().toString(36);w.d=Math.round(Date.now()/1000);
 let gem=0;try{const P5=window.__P5;gem=P5&&typeof P5.gems==='function'?P5.gems('cr23Day'):0}catch(e){}
 try{confetti()}catch(e){}
 const use=()=>{const o=st();Object.entries(NEED[M.w]).forEach(([m,n])=>{o.m[m]=Math.max(0,o.m[m]-n)});sv()};
 if(worksN()>=12)replacePick(w,()=>{use();endCard(w,gem)},()=>endCard(null,gem));else{crSt().w.push(w);sv();use();endCard(w,gem)}}
function endCard(w,gem){if(!live())return;const wk=M.w,k=curK();const fromRoom=S.from==='room';
 const ov=overlay(screen,`<div class="card cr23end rc32end"><div class="cr23ep">${WS(w||{k,c:M.c,s:[],t:[]},{cls:'cr23anim'})}</div><h2>做好了！</h2>${gem?`<p class="small cr23gem">得到 ${gem} 顆寶石！</p>`:''}
  ${w?`<button class="btn cr23room" id="rc32room" type="button">放進房間</button>`:''}
  <div class="row"><button class="btn" id="rc32again" type="button">再玩一次</button><button class="btn2" id="rc32out" type="button">${fromRoom?'回房間':'回遊樂園'}</button></div></div>`);
 ov.classList.add('cr23ov');race(sayL([OLD.done,RL['RC32_d_'+wk]]),8000);
 const rb=ov.querySelector('#rc32room');
 if(rb)rb.onclick=()=>{if(rb.dataset.done){snd('pop');ov.remove();M=null;try{hush()}catch(e){}S.from='craft23';go('room');return}
  const bumped=setShow(w.i);snd('gem');rb.dataset.done='1';rb.textContent='去房間看看';rb.classList.add('ok');sayL(bumped?[OLD.room_full,OLD.room_put]:[OLD.room_put])};
 ov.querySelector('#rc32again').onclick=()=>{snd('pop');ov.remove();M=null;SCREENS.craft23()};
 ov.querySelector('#rc32out').onclick=()=>{snd('pop');ov.remove();M=null;try{hush()}catch(e){}go(fromRoom?'room':'park')}}
// 作品櫃滿了：選一件舊的換掉（照原本的做法）
function replacePick(w,ok,no){let pick=null;let ws=[];try{ws=__H23.works()}catch(e){}const nm=x=>{try{return (__H23.art.CR[x.k]||{}).n||'作品'}catch(e){return '作品'}};
 const ov=overlay(screen,`<div class="card cr23gcard"><h2>作品櫃滿了！</h2><p class="small">選一件舊作品，換成新的</p><div class="cr23grid">${ws.map(x=>`<button type="button" class="cr23gi" data-i="${x.i}">${WS(x)}<b>${esc(nm(x))}</b></button>`).join('')}</div>
  <div class="row"><button class="btn" id="rc32rep" type="button" disabled>換成新的</button><button class="btn2" id="rc32keep" type="button">先不要存</button></div></div>`);
 ov.classList.add('cr23ov');sayL([OLD.full12]);
 ov.querySelectorAll('.cr23gi').forEach(b=>b.onclick=()=>{pick=b.dataset.i;ov.querySelectorAll('.cr23gi').forEach(x=>x.classList.toggle('sel',x===b));ov.querySelector('#rc32rep').disabled=false;snd('pop')});
 ov.querySelector('#rc32rep').onclick=()=>{if(!pick)return;const o=crSt();const j=o.w.findIndex(x=>x&&x.i===pick);if(j>=0)o.w.splice(j,1,w);else o.w.push(w);o.show=o.show.filter(i=>i!==pick);sv();snd('gem');ov.remove();ok()};
 ov.querySelector('#rc32keep').onclick=()=>{snd('pop');ov.remove();no()}}

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n32j2-recycle';css.textContent=`
.rc32got{display:flex;align-items:center;justify-content:center;gap:10px;margin:6px auto 4px;padding:6px 14px 6px 8px;border-radius:18px;background:#EFFBF2;color:#2E5A3E;width:max-content;max-width:100%;box-sizing:border-box;animation:rc32in .5s ease-out both}
.rc32got .rc32gi{width:56px;height:56px;flex:none}.rc32got .rc32gi svg{width:100%;height:100%;display:block}
.rc32gt{display:flex;flex-direction:column;text-align:left}.rc32gt b{font-size:19px;color:#2E7A4E}.rc32gt small{font-size:14px;color:#5A7A64}
@keyframes rc32in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rc32opt .rc32cnt{display:flex;gap:4px;justify-content:center;font:700 13px var(--latin);color:#5A4A86}.rc32opt .rc32cnt i{display:inline-flex;align-items:center;font-style:normal;gap:1px}.rc32opt .rc32cnt svg{width:18px;height:18px}
.overlay.rc32box{position:fixed;inset:0;z-index:40;padding:10px;border-radius:0}
.overlay .card.rc32bc{width:min(760px,100%);max-height:100%;overflow:auto;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:26px;background:linear-gradient(170deg,#4A3A9A,#2E2470);color:#fff;box-shadow:0 0 0 3px #FFE27A,0 8px 0 rgba(0,0,0,.25)}
.rc32bh{display:flex;align-items:center;gap:10px}.rc32bh b{flex:1;font-weight:400;font-size:24px}.rc32bi{width:56px;height:56px;flex:none}.rc32bi svg{width:100%;height:100%}
.rc32x{width:48px;height:48px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}
.rc32mats{display:flex;gap:10px;justify-content:center}
.rc32mat{flex:1 1 0;max-width:170px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 4px 8px;border:0;border-radius:18px;background:rgba(255,255,255,.14);color:#fff;font:inherit;cursor:pointer;min-height:44px}
.rc32mat .rc32mi{width:56px;height:56px}.rc32mat .rc32mi svg{width:100%;height:100%}.rc32mat b{font-weight:400;font-size:17px}.rc32mat .rc32n{font:700 20px var(--latin);color:#FFE27A}
.rc32mat.rc32bump{animation:rc32bump .5s ease-out}@keyframes rc32bump{30%{transform:translateY(-8px)}60%{transform:none}80%{transform:translateY(-3px)}}
.rc32works{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.rc32work{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 6px 10px;border:3px solid #FFFFFF;border-radius:22px;background:#FFFFFF;color:#3A2A55;font:inherit;cursor:pointer;box-shadow:0 3px 0 rgba(16,10,56,.45)}
.rc32work .rc32wi{width:100%;max-width:140px;aspect-ratio:1}.rc32work .rc32wi svg{width:100%;height:100%;display:block}
.rc32work b{font-weight:400;font-size:18px}.rc32req{display:flex;gap:6px}.rc32req i{display:inline-flex;align-items:center;gap:2px;font:700 16px var(--latin);font-style:normal;color:#5A4A86;background:#F2ECFF;border-radius:10px;padding:0 6px}.rc32req svg{width:24px;height:24px}
.rc32work.need .rc32wi{filter:saturate(.5);opacity:.75}
.rc32work{position:relative}.rc32done{position:absolute;top:6px;right:6px;padding:0 8px;border-radius:10px;background:#6FCB7A;color:#fff;font-size:13px}
.rc32made{text-align:center;font-size:15px;color:#FFE7B0}
#cr23canv .gc9guest{z-index:3}
.rc32steps{display:flex;gap:8px;align-items:center}
.rc32chip{position:relative;width:52px;height:52px;border-radius:14px;background:rgba(255,255,255,.85);box-shadow:0 2px 0 rgba(16,10,56,.35);opacity:.6}
.rc32chip svg{width:100%;height:100%;display:block}.rc32chip i{position:absolute;right:-6px;top:-6px;width:22px;height:22px;border-radius:50%;background:#B8A8E8;color:#fff;font:700 13px/22px var(--latin);font-style:normal;text-align:center}
.rc32chip.now{opacity:1;box-shadow:0 0 0 3px #FFE27A,0 2px 0 rgba(16,10,56,.35)}.rc32chip.now i{background:#FFB020}.rc32chip.on{opacity:.95}.rc32chip.on i{background:#5FBF62}
.rc32cv{touch-action:none}
.rc32pulse{animation:cr23pl 1.2s ease-in-out infinite}
.rc32bb{fill:#FFFFFF;opacity:.8;animation:rc32bub .9s ease-out forwards}@keyframes rc32bub{to{opacity:0;transform:translateY(-14px)}}
.rc32away{animation:rc32away 1s ease-in forwards}@keyframes rc32away{to{transform:translate(60px,-40px);opacity:0}}
.rc32big{display:flex;gap:8px;justify-content:center}.rc32big svg{width:72px;height:72px}
.rc32help{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:18px;background:rgba(255,255,255,.92);color:#3A2A55;max-width:100%;box-sizing:border-box}
.rc32hi{width:62px;height:62px;flex:none;border-radius:50%;background:#FFF3DA;display:grid;place-items:center}.rc32hi svg{width:56px;height:56px}
.rc32ht{display:flex;flex-direction:column}.rc32ht b{font-size:20px;color:#E8508A}.rc32ht small{font-size:15px;color:#6A5A8A}.rc32ht small i{font-style:normal;display:inline-block}.rc32mat b{white-space:nowrap;letter-spacing:0}
.rc32ask{display:inline-flex;align-items:center;gap:8px;min-height:60px;font-size:21px;padding:4px 22px 4px 10px}.rc32ask .rc32ai{width:44px;height:44px;display:block}.rc32ask .rc32ai svg{width:100%;height:100%}
.rc32ask[disabled]{opacity:.6}
.rc32pick{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;width:96px;padding:4px 4px 6px;border:3px solid #FFFFFF;border-radius:18px;background:#FFFFFF;color:#3A2A55;font:inherit;cursor:pointer;box-shadow:0 3px 0 rgba(16,10,56,.4)}
.rc32pick svg{width:72px;height:72px;display:block}.rc32pick b{font-weight:400;font-size:15px;white-space:nowrap}
.rc32pick.sel{border-color:#FFC24D;background:#FFF6DA;box-shadow:0 0 0 2px #FFC24D,0 0 14px rgba(255,194,77,.6)}
.rc32stk{width:54px;height:54px;padding:6px;border:3px solid #FFFFFF;border-radius:16px;background:#FFFFFF;cursor:pointer;box-shadow:0 3px 0 rgba(16,10,56,.4);display:grid;place-items:center;color:#5A4A86;font:inherit}.rc32stk svg{width:100%;height:100%;display:block}.rc32stk b{font-weight:400;font-size:15px}.rc32stk.sel{border-color:#FFC24D;background:#FFF6DA;box-shadow:0 0 0 2px #FFC24D,0 3px 0 rgba(16,10,56,.4)}
.rc32farm{position:absolute;top:-6px;right:-6px;padding:0 6px;border-radius:10px;background:#6FCB7A;color:#fff;font-size:13px}
.rc32drop{width:40px;height:40px;align-self:center}
.rc32tools .cr23note{padding:4px 14px;border-radius:14px;background:rgba(46,36,112,.78);color:#FFF6E0;max-width:100%;box-sizing:border-box}
.rc32end .cr23room.ok{background:linear-gradient(170deg,#C8F0C0,#7FD08A)}
@media (max-width:600px),(max-height:500px){.rc32works{gap:6px}.rc32work b{font-size:15px}.rc32work .rc32wi{max-width:96px}.rc32req i{font-size:14px}.rc32req svg{width:18px;height:18px}.rc32bh b{font-size:20px}.rc32mat .rc32mi{width:44px;height:44px}.rc32pick{width:84px}.rc32pick svg{width:58px;height:58px}.rc32ask{min-height:54px;font-size:18px}.rc32help{padding:6px 8px}.rc32ht b{font-size:17px}.rc32ht small{font-size:14px}.rc32hi{width:50px;height:50px}.rc32hi svg{width:46px;height:46px}.rc32big svg{width:56px;height:56px}}
@media (orientation:landscape) and (max-height:500px){.rc32bc{padding:8px 12px;gap:6px}.rc32mats .rc32mat{flex-direction:row;gap:6px;padding:4px 8px}.rc32mat .rc32mi{width:36px;height:36px}.rc32work .rc32wi{max-width:72px}.cr23.rc32on>.h29cdeco{display:none}.rc32tools{justify-content:center;gap:12px}.rc32ht small{font-size:15px}.rc32got{margin:2px auto}.rc32got .rc32gi{width:42px;height:42px}}
@media (prefers-reduced-motion:reduce){.rc32pulse,.rc32bb,.rc32mat.rc32bump{animation:none!important}}
body.lite .rc32pulse,body.lite .rc32bb{animation:none!important}`;document.head.appendChild(css);
window.__RC32={RL,NEWCR,matSVG,boxIcon,adultHand,thumb,st,grant,SAMPLE,make:w=>make(w),openBox:()=>openBox(),step:i=>step(i),M:()=>M,WS,rawCar,rawBottle,rawRoll,RAWDEF,bloom};
}catch(e){console.log('n32j2_recycle',e)}}).toString()+')()')})();
