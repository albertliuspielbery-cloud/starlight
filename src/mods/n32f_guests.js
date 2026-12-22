/* ================= 3.2 小客人第 66～70 章＋故事事件（n32f_guests.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 做法照 3.1 的 n31f_guests.js。圖來自 n32e 的 ART32／G32ART／COL32／CR32（圓潤全身，不是 fullBody）。
 * 第一段（純美術）：客人全身 G25BODY、明信片 G25PC[66～70]、禮物圖 G25ART、浴缸旁的漱口杯 G25TUB、塗色頁 col32_68。
 * 第二段（接進遊戲）：G25.ITEMS 加 5 樣、__v25data.ch[66～70]、AN 登記、手作紙杯傳聲筒、小河狸漱口杯、彩色跳繩點了跳兩下、
 *   故事事件（第 3、6、9 關後＋結局；第 70 章結局頁放在季完結前，模式 st32end）。
 * 台詞：lines/G32_v.tsv（客人）、ST32_st.tsv（故事）、H32_home.tsv（我的家）；沒錄音只出字幕。 */
(function(G){try{
const A=()=>G.ART32||null;
const KEYS={elephant66:'elephant66',giraffe67:'giraffe67',hippo68:'hippo68',beaver69:'beaver69',sheep70:'sheep_nurse'};
G.G25BODY=G.G25BODY||{};
Object.keys(KEYS).forEach(k=>{G.G25BODY[k]=pose=>{const a=A();const s=a?a.friend(KEYS[k],pose==='wave'?'wave':'stand'):'';return s?s.replace('class="a32xfr','class="g25body g25'+k+' a32xfr'):''}});
G.__g32bodyKeys=Object.keys(KEYS);
const inner=s=>String(s||'').replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const PCBG={66:'sense66',67:'gym67',68:'snack68',69:'bath69',70:'check66'};
const PCK={66:'elephant66',67:'giraffe67',68:'hippo68',69:'beaver69',70:'sheep_nurse'};
const PCPROP={66:'flower32',67:'bone32',68:'spoon32',69:'toothbrush32',70:'notebook32'};
G.G25PC=G.G25PC||{};
Object.keys(PCBG).forEach(ch=>{G.G25PC[ch]=function(){const a=A();let bg='';try{const f=G.BG66&&G.BG66[PCBG[ch]];if(f)bg=f(800,400)}catch(e){}
 if(!bg)bg=`<rect width="800" height="400" fill="#FFF2E6"/><rect y="280" width="800" height="120" fill="#F2D2A0"/>`;
 let fr='',pr='';try{fr=inner(a.friend(PCK[ch],'wave'))}catch(e){}try{pr=inner(a.item(PCPROP[ch]))}catch(e){}
 return `<svg viewBox="0 0 800 400" class="g25pc" aria-hidden="true">${bg}<rect width="800" height="400" fill="#FFFFFF" opacity=".16"/>`+
  (pr?`<g transform="translate(560 40)"><circle cx="90" cy="80" r="84" fill="#FFFFFF" opacity=".9"/><svg x="20" y="10" width="140" height="140" viewBox="0 0 100 100">${pr}</svg></g>`:'')+
  (fr?`<svg x="40" y="150" width="240" height="240" viewBox="0 0 100 100" overflow="visible">${fr}</svg>`:'')+`</svg>`}});
G.G25ART=G.G25ART||{};G.G25TUB=G.G25TUB||{};
['cr32_cupphone','rm32_rope','col32_68','bt32_cup','rm32_poster'].forEach(id=>{G.G25ART[id]=size=>{try{let s=G.G32ART[id]();if(size)s=s.replace('<svg ',`<svg width="${size}" height="${size}" `);return s}catch(e){return ''}}});
G.G25TUB.bt32_cup=(x,y,s)=>{try{return `<g class="g25tub" transform="translate(${x} ${y}) scale(${s}) translate(-32 -56)">${inner(G.G32ART.bt32_cup())}</g>`}catch(e){return ''}};
// 塗色頁 col32_68 不能在這裡放進 COL25.PICS：會插在 3.1 的塗色頁前面，以前塗的顏色全部錯一張。由 n32c3 的 addAlbum 接在最後面（COL25.addLate）。
try{const C25=G.COL25;if(C25&&C25.DEMO&&G.COL32)C25.DEMO.col32_68=G.COL32.DEMO}catch(e){console.log('n32f col',e)}
}catch(e){try{console.log('n32f art',e)}catch(_){}}})(typeof window!=='undefined'?window:globalThis);

(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const G=window;
/* ---------- 0. 場景裡的小朋友：只有闖關和地圖畫；故事頁、小客人、明信片、繪本不畫（主角、朋友、寵物站在前面，會把他們蓋成半截）。第 61～65 章故事頁也一樣 ---------- */
window.__b32scr=()=>{try{return S.screen}catch(e){return ''}};
window.__b32nk=()=>{try{return !(S.screen==='stage'||S.screen==='map')}catch(e){return false}};
const STORYSCR=()=>{try{return /^(story|story19|intro|storyhouse|chend)$/.test(S.screen)}catch(e){return false}};
// 最上層的元素裡，有會眨的眼睛的＝小朋友（第十一季的場景是 B31 的檔，不改它，畫好以後在這裡拿掉）；台上表演的、坐在最後一排的留著（腳在 y≤KEEP61 的，主角蓋不到）
const KEEP61={concert61:.6,stage65:.56,theater64:.56,seats64:.5};
const noKids=(k,str,H)=>{try{const re=/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;let m,dep=0,s0=-1,out='',last=0;const lim=(KEEP61[k]||0)*H;
 const done=e=>{const t=str.slice(s0,e);if(t.indexOf('class="blink"')>=0||t.indexOf('a31xhd')>=0){const q=t.slice(0,600).match(/translate\((-?[\d.]+)[ ,](-?[\d.]+)\)(?: scale\(([\d.]+)\))?/);const fy=q?+q[2]+94*(q[3]?+q[3]:1):1e9;if(!(lim&&fy<=lim)){out+=str.slice(last,s0);last=e}}};
 while((m=re.exec(str))){if(m[1]){dep--;if(dep===0)done(re.lastIndex);continue}if(dep===0)s0=m.index;if(m[4]){if(dep===0)done(re.lastIndex)}else dep++}
 return out+str.slice(last)}catch(e){console.log('noKids',k,e);return str}};
window.__b32noKids=noKids;
const wrap61=last=>{let C=null;try{C=CHBG}catch(e){}[window.BG61,C].forEach(o=>{if(!o)return;Object.keys(window.BG61||{}).filter(k=>/6[1-5]$/.test(k)).forEach(k=>{const f=o[k];if(typeof f!=='function'||f.__nk61||(!f.__s31&&!last))return;   // 等 SCN31 包好（場景升級）再包最外面；沒有升級的場景最後一次再包
 const g=function(W,H){const r=f.apply(this,arguments);return typeof r==='string'&&STORYSCR()?noKids(k,r,H):r};g.__nk61=1;g.__s31=1;g.__orig=f.__orig;o[k]=g})})};
wrap61();[0,700].forEach(t=>setTimeout(wrap61,t));setTimeout(()=>wrap61(true),1600);
/* 開場故事（A32 的四頁輪流換場景）：第 67 章說「教室裡」→ 律動教室；第 70 章都是睡覺前 → 晚上的房間 */
const SBGMAP={'66:field67':'gym67','69:morning70':'night70'};
try{const _sbg=sbg;sbg=function(k){let kk=k;try{if(STORYSCR()&&SBGMAP[S.ch+':'+k])kk=SBGMAP[S.ch+':'+k]}catch(e){}return _sbg.call(this,kk)}}catch(e){console.log('n32f sbg',e)}
/* 小客人畫面：咩咩阿姨是大人，站在門口的那一個畫 1.6 倍大（150×150 的格子改看小一點的範圍），腳站在原來的地面線（y≈94）；郵票上的小圖不變 */
try{const _v25=SCREENS.visit25;if(typeof _v25==='function')SCREENS.visit25=function(){const r=_v25.apply(this,arguments);try{document.querySelectorAll('.v25gw svg.v25gs').forEach(v=>{if(v.querySelector('.b32sheep')){v.setAttribute('viewBox','18.75 35.25 62.5 62.5');v.setAttribute('overflow','visible');v.style.overflow='visible'}})}catch(e){}return r}}catch(e){console.log('n32f visit',e)}
const has=id=>{try{return !!(window.G25&&G25.has(id))}catch(e){return false}};
const sv2=()=>{try{save2()}catch(e){}};
const LITE=()=>{try{return document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* ---------- 1. 禮物登記 ---------- */
const ADD=[['cr32_cupphone','craft',66,'手作紙杯傳聲筒'],['rm32_rope','room',67,'彩色跳繩'],['col32_68','color',68,'彩虹餐盤塗色頁'],['bt32_cup','bath',69,'小河狸漱口杯'],['rm32_poster','room',70,'身體小博士海報']];
try{const GG=window.G25;if(GG&&Array.isArray(GG.ITEMS)){const PUT=GG.PUT||{};ADD.forEach(([id,kind,ch,name])=>{if(!GG.ITEMS.some(x=>x.id===id))GG.ITEMS.push({id,kind,ch,name,line:PUT[kind]||''})})}}catch(e){console.log('n32f items',e)}
/* ---------- 2. 小客人資料（content32 第三節；文字照抄） ---------- */
const giveLine=(kind,name)=>kind==='color'?'送你一張新的塗色頁！':kind==='craft'?`這是給你家的${name}材料包！`:kind==='bath'?`這是給你家浴室的${name}！`:`這是給你家的${name}！`;
const VD={
 66:['elephant66','小象鼻鼻',['那天你閉上眼睛，用鼻子就猜出箱子裡是橘子，好厲害！','我的鼻子長長的，最會聞香香的花了！'],'我想把你的回信插在我的花圈上，塗一塗、貼一貼吧！','sense66'],
 67:['giraffe67','小長頸鹿高高',['謝謝你陪我彎彎手肘、彎彎膝蓋，我們一起變強壯！','我的脖子好長，也是靠一節一節的骨頭撐著喔！'],'我想把你的回信貼在我的運動頭帶上，塗一塗、貼一貼吧！','gym67'],
 68:['hippo68','小河馬咕嚕',['那天你吃飯坐得好好的，慢慢嚼，一點都沒有噎到！','我現在每一口都嚼十下，肚子好舒服！'],'我想把你的回信放在我的餐桌上，塗一塗、貼一貼吧！','snack68'],
 69:['beaver69','小河狸牙牙',['你掉牙的時候好勇敢，還記得咬住乾淨的紗布！','我每天早晚刷牙，大門牙亮晶晶！'],'我想把你的回信掛在我的浴室門上，塗一塗、貼一貼吧！','bath69'],
 70:['sheep70','咩咩阿姨',['健康檢查那天，你站得直直的，真的長高了一點點！','早點睡、多運動，下次健康檢查，阿姨再幫你量一量！'],'我想把你的回信貼在身體小博士筆記裡，塗一塗、貼一貼吧！','check66']};
try{const D=window.__v25data&&typeof window.__v25data==='object'?window.__v25data:(window.__v25data={ver:1,ch:{},items:{},ids:{}});['ch','items','ids'].forEach(k=>{if(!D[k]||typeof D[k]!=='object')D[k]={}});
 ADD.forEach(([gift,kind,ch,gname])=>{const [who,name,card,reply,bg]=VD[ch];const c=String(ch);
  D.ch[ch]={who,name,come:`${name}來找你玩了！`,card,pic:{bg},gift,give:[giveLine(kind,gname)],reply};
  D.ids[ch]={come:`G32_c${c}`,card:[`G32_k${c}a`,`G32_k${c}b`],give:[`G32_g${c}`],reply:`G32_r${c}`};D.items[gift]={name:gname}})}catch(e){console.log('n32f vdata',e)}
/* ---------- 3. AN：角色（animal() 用；故事頁頭像） ---------- */
const AK={elephant66:'elephant66',giraffe67:'giraffe67',hippo68:'hippo68',beaver69:'beaver69',sheep70:'sheep_nurse',sheep_nurse:'sheep_nurse',kala:'kala'};
try{if(typeof AN==='object')Object.keys(AK).forEach(k=>{if(Object.prototype.hasOwnProperty.call(AN,k))return;
 Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){try{return window.ART32?ART32.friendIn(AK[k],'happy'):''}catch(e){return ''}}})})}catch(e){console.log('n32f AN',e)}
/* ---------- 4. 我的家：手作紙杯傳聲筒、小河狸漱口杯、彩色跳繩 ---------- */
const T={n_cupphone32:'手作紙杯傳聲筒！',d_cupphone32:'兩個紙杯、一條線，請大人幫忙在杯底戳洞，把線穿過去打個結，拉直了就可以講悄悄話！',r_cupphone32:'這是我做的紙杯傳聲筒！',
 bt_cup:'小河狸漱口杯，刷完牙漱漱口！',bt_new_cup:'浴室多了小河狸漱口杯！洗澡的時候點點看！',cr_new:'手作小工坊有新的作品可以做了！'};
const say32=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};
const AR=window.CR32;
function crInstall(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR||!AR)return false;
 ['cupphone32'].forEach(k=>{if(!H.CR[k])H.CR[k]=AR.NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=AR.NEWSAMPLE[k]});
 const O=window.__H23ORD;if(Array.isArray(O)&&!O.includes('cupphone32'))O.push('cupphone32');
 const TT=window.__H23T;if(TT&&typeof TT==='object')['n_cupphone32','d_cupphone32','r_cupphone32'].forEach(k=>{if(!TT[k])TT[k]=T[k]});
 return Array.isArray(O)}catch(e){console.log('h32 cr',e);return false}}
crInstall();setTimeout(crInstall,0);
function showCraft(id){try{if(id!=='cr32_cupphone'||!has(id)||typeof SCREENS.craft23!=='function')return false;crInstall();
 try{V2.cr23last='cupphone32';sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
 S.from='park';go('craft23');setTimeout(()=>{if(S.screen!=='craft23')return;const b=document.querySelector('.cr23opt[data-k="cupphone32"]');if(b){try{b.scrollIntoView({block:'center'})}catch(_){}b.classList.add('g22newc')}say32('cr_new','n_cupphone32')},1400);return true}catch(e){console.log('h32 craft',e);return false}}
// 漱口杯放在浴缸左邊的地上（浴室畫面 500×400）
const BT32=[['bt32_cup',58,318,.7]];
const _tub=window.__H25tub;
window.__H25tub=function(o,u,GEO,fm){let d='';try{d=typeof _tub==='function'?(_tub.apply(this,arguments)||''):''}catch(e){console.log('h32 tub0',e)}
 try{if(o&&o.floats)BT32.forEach(([id,x,y,s])=>{if(!has(id))return;let g='';try{g=String(G25TUB[id](x,y,s)||'')}catch(_){}if(g)d+=`<g class="bt24duck h32tb" data-k="${id}">${g}</g>`})}catch(e){console.log('h32 tub',e)}return d};
// 彩色跳繩（房間裡）點了跳兩下（合成音效「咻、咻」）
function hopSnd(){try{const C=window.__ac32||(window.__ac32=new (window.AudioContext||window.webkitAudioContext)());[0,.32].forEach(t=>{const o=C.createOscillator(),g=C.createGain();o.type='triangle';o.frequency.setValueAtTime(320,C.currentTime+t);o.frequency.exponentialRampToValueAtTime(760,C.currentTime+t+.16);g.gain.setValueAtTime(.0001,C.currentTime+t);g.gain.exponentialRampToValueAtTime(.16,C.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,C.currentTime+t+.26);o.connect(g);g.connect(C.destination);o.start(C.currentTime+t);o.stop(C.currentTime+t+.3)})}catch(e){}}
document.addEventListener('pointerdown',e=>{try{const t=e.target;if(!t||!t.closest)return;const g=t.closest('.h32tb');
 if(g){if(!LITE()){g.classList.remove('h32sq');void g.getBBox();g.classList.add('h32sq');setTimeout(()=>g.classList.remove('h32sq'),1100)}try{hush()}catch(_){}say([T.bt_cup]);return}
 const b=t.closest('[data-id="rm32_rope"],[data-k="rm32_rope"]');if(b){hopSnd();if(!LITE()){b.classList.remove('h32hop');void b.getBoundingClientRect();b.classList.add('h32hop');setTimeout(()=>b.classList.remove('h32hop'),900)}}}catch(_){}},true);
function showBath(id){try{if(id!=='bt32_cup'||!has(id)||typeof SCREENS.bath24!=='function')return false;
 try{const o=V2.bath24&&typeof V2.bath24==='object'?V2.bath24:(V2.bath24={});o.last='bath';sv2()}catch(e){}try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
 S.from='park';go('bath24');setTimeout(()=>{if(S.screen==='bath24')say32('bt_new_cup')},1200);return true}catch(e){console.log('h32 bath',e);return false}}
try{const SEE=window.G25SEE=window.G25SEE||{};const _b=SEE.bath,_c=SEE.craft;
 SEE.bath=function(id){if(/^bt32_/.test(id))return showBath(id);return _b?_b.apply(this,arguments):false};
 SEE.craft=function(id){if(/^cr32_/.test(id))return showCraft(id);return _c?_c.apply(this,arguments):false}}catch(e){}
try{const HS=window.H25&&H25.show;if(HS)H25.show=function(id){id=String(id||'');if(/^bt32_/.test(id))return showBath(id);if(/^cr32_/.test(id))return showCraft(id);return HS.apply(this,arguments)}}catch(e){}
/* ---------- 5. 故事事件（content32 第四節；第 3、6、9 關後＋結局）。key 是 0 起算的章（同 3.1 NEW31 的 60～64、S.ch）：65＝第 66 章 … 69＝第 70 章；上面小客人的 key 是 1 起算的章號（同 3.1）。 ---------- */
const NEW32={
 65:['咩咩阿姨打開「身體小博士筆記」，裡面畫著眼睛、耳朵、鼻子、舌頭，還有小手。','感覺探索角有一個猜猜箱。小象鼻鼻閉上眼睛，聞一聞、摸一摸：「是橘子！」','咩咩阿姨說：「小東西不放進鼻子和耳朵，不認識的瓶子不聞也不嚐。」','主角的筆記蓋上第一個章：眼睛、耳朵、鼻子、舌頭、皮膚，五種感覺幫我們認識世界！'],
 66:['律動教室裡，喀啦先生站得直直的，請大家摸一摸自己的手肘和膝蓋。','喀啦先生彎彎手肘、彎彎膝蓋，喀啦喀啦：「有骨頭撐著、有關節能彎，我們才站得直、動得了！」','小長頸鹿高高說：「我的脖子這麼長，也是靠一節一節的骨頭撐著，才抬得高高的！」','大家到操場跑跑跳跳，主角的筆記蓋上第二個章。'],
 67:['點心時間到了，大家坐好準備吃飯糰。小河馬咕嚕說：「我們一口一口，慢慢嚼！」','主角想像自己變小，跟著一口飯滑進「食物滑水道」：嘴巴、食道、胃、小腸、大腸。','放學時，幼兒園門口有人送糖果。咕嚕搖搖頭：「不知道哪裡來的東西，不拿也不吃，先問老師和爸媽！」','吃飽了，大家一起去洗手。主角的筆記蓋上第三個章。'],
 68:['主角的門牙搖了好幾天，早上刷牙的時候，終於掉下來了！','主角咬住乾淨的紗布，告訴爸爸媽媽。小河狸牙牙說：「別擔心，下面有新牙要長出來了！」','晚上刷牙，牙膏擠一顆豌豆那麼大，刷完再請大人幫忙刷一次。','主角把掉下來的小牙齒放進小盒子，筆記蓋上第四個章。'],
 69:['晚上九點以前，主角上好廁所、刷好牙，換上月亮睡衣。','小夜燈暖暖地亮著，愛睡覺的小無尾熊呼呼打了一個大哈欠。','早上醒來，主角站到身高尺旁邊：「我長高了！」','咩咩阿姨蓋上第五個章：「五個章都蓋滿了，你是身體小博士！」']};
const HERO=()=>{try{return window.HERO==='prince'?'王子':'公主'}catch(e){return '公主'}};
const NEWX={};const syncHero=()=>{const h=HERO();Object.keys(NEW32).forEach(c=>{NEWX[c]=NEW32[c].map(t=>t.replace(/主角/g,h))})};syncHero();
window.ST32={NEW:NEW32,list:()=>NEWX};
const ENDCH32=[69];
const SPK32={'咩咩阿姨':'sheep_nurse','綿羊護理師咩咩阿姨':'sheep_nurse','喀啦先生':'kala','小象鼻鼻':'elephant66','鼻鼻':'elephant66','小長頸鹿高高':'giraffe67','高高':'giraffe67','小河馬咕嚕':'hippo68','咕嚕':'hippo68','小河狸牙牙':'beaver69','牙牙':'beaver69'};
const FR32={65:'sheep_nurse',66:'kala',67:'hippo68',68:'beaver69',69:'sheep_nurse'};
const FRX32={'65:1':'elephant66','66:2':'giraffe67','66:3':'giraffe67','67:1':'','68:0':'','68:2':'','68:3':'','69:0':'','69:1':'koala32','69:2':''};
const SCN32={65:['check66','sense66','check66','check66'],66:['gym67','gym67','field67','field67'],67:['snack68','slide68','gate68','wash68'],68:['bath69','bath69','bathN69','night70'],69:['night70','night70','morning70','cert70']};   // 每一頁照文字配場景
const PROP32={65:['notebook32','orange32','heart32','stamp32'],66:['bone32','bone32','heart32','milk32'],67:['spoon32','rice32','heart32','stamp32'],68:['toothbrush32','gauze32','pea32','toothbox32'],69:['pj32','heart32','','notebook32']};
const PJ32={'69:0':1,'69:1':1};
function propSVG(c,j){try{const k=(PROP32[c]||[])[j];if(c===69&&j===2&&window.S66&&S66.ruler)return S66.ruler(Math.min(14,Math.floor(((S&&S.chDone)||0)/5)));return k&&window.ART32?ART32.item(k):''}catch(e){return ''}}
function bodyOf(k){if(!k)return '';try{if(k==='koala32'&&window.PET66)return PET66.pose('koala32','yawn');const A=window.ART32;if(A)return A.friend(k,k==='kala'?'bend':(k==='sheep_nurse'?'stamp':'wave'))}catch(e){}return ''}
function bgOf(c,j){try{const k=(SCN32[c]||[])[j];const f=k&&window.BG66&&BG66[k];return f?`<svg class="bg st32bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f(800,450)}</svg>`:''}catch(e){return ''}}
function heroSVG(c,j){try{if(PJ32[c+':'+j])return princess(Object.assign({},S.look,{dress:window.HERO==='prince'?'b_pj32':'pj32',prop:'',pet:''}));return princess(S.look)}catch(e){return ''}}
function scene32(c,j,P){const base=P?((P[1]&&P[1].scene)?P[1]:P.find(p=>p&&p.scene)):null;const sc=base&&base.scene?base.scene.cloneNode(true):null;if(!sc)return null;
 const a=sc.querySelector('.actors');if(!a)return sc;const h=heroSVG(c,j);
 const fk=FRX32[c+':'+j]!=null?FRX32[c+':'+j]:FR32[c];const b=bodyOf(fk);const fb=b?`<span class="bob st27fr">${b}</span>`:'';
 a.innerHTML=h+fb;sc.querySelectorAll(':scope>.st19comp,:scope>.st27prop').forEach(x=>x.remove());
 try{const bg=bgOf(c,j);if(bg){const old=sc.querySelector(':scope>svg.bg');const t=document.createElement('div');t.innerHTML=bg;const nb=t.firstElementChild;if(old){nb.setAttribute('class',old.getAttribute('class')||'bg');old.replaceWith(nb)}}}catch(e){}
 const ps=propSVG(c,j);if(ps){const p=document.createElement('span');p.className='st27prop';p.setAttribute('aria-hidden','true');p.innerHTML=ps;sc.appendChild(p)}return sc}
function fixPages(c,list,P){const TT=NEWX[c];if(!TT||!list)return list;list.forEach(p=>{if(!p||typeof p.t!=='string')return;const j=TT.indexOf(p.t);if(j<0||p.__s32)return;try{const s=scene32(c,j,P);if(s){p.scene=s;p.__s32=1}}catch(e){console.log('st32 scene',e)}});return list}
const PASS32E={c:-1};
function hook(){const ST26=window.ST26;if(!ST26||ST26.__s32)return false;ST26.__s32=1;syncHero();
 Object.assign(ST26.NEW||(ST26.NEW={}),NEWX);
 const _plan=ST26.plan,_list=ST26.list,_av=ST26.avatar;
 ST26.plan=function(r,P){syncHero();Object.assign(ST26.NEW,NEWX);const q=_plan?_plan.apply(this,arguments):r;try{if(q&&NEWX[q.c])(q.segs||[]).forEach(s=>fixPages(q.c,s.pages,P))}catch(e){console.log('st32 plan',e)}return q};
 ST26.list=function(mode,c,K,pl,P,arg){syncHero();Object.assign(ST26.NEW,NEWX);
  if(mode==='st32end'){const TT=NEWX[c];if(!TT)return null;const e={i:'st32',t:TT[3],say:[TT[3]],scene:null,scroll:null,names:null,part:'end32'};fixPages(c,[e],P);
   return {list:[e],endLabel:'看季完結',onEnd:()=>{PASS32E.c=c;go('chend')}}}
  const o=_list?_list.apply(this,arguments):null;try{if(o&&o.list&&NEWX[c])fixPages(c,o.list,P)}catch(e){console.log('st32 list',e)}return o};
 ST26.avatar=function(t){t=String(t||'');const m=/^([^，。！？：「」]{1,12}?)說：/.exec(t);const k=m&&SPK32[m[1]];
  if(k){try{if(typeof AN!=='undefined'&&Object.prototype.hasOwnProperty.call(AN,k))return {h:animal(k),n:m[1]}}catch(e){}}
  return _av?_av.apply(this,arguments):null};
 return true}
if(!hook())setTimeout(hook,0);
const ON=()=>{try{return !V2.st19off}catch(e){return true}};
setTimeout(()=>{try{const _show=show;show=function(name,arg){
 try{if(name==='chend'&&ENDCH32.includes(S.ch)&&ON()&&!S.pmode&&!(window.TH93&&TH93.TH&&TH93.TH.big)){if(PASS32E.c===S.ch){PASS32E.c=-1}else return _show.call(this,'story19',{mode:'st32end',c:S.ch})}}catch(e){console.log('st32 end',e)}
 return _show.apply(this,arguments)}}catch(e){console.log('st32 show',e)}},0);
const css=document.createElement('style');css.id='g32css';css.textContent=`/* 咩咩阿姨是大人：故事頁比主角高（約 1.25 倍），腳站同一條線；圖兩邊的空白不佔位置 */
.scene .actors>.bob:has(.b32sheep),.st19stage .scene .actors>.bob:has(.b32sheep):not(:has(.small)){height:112%;width:auto;aspect-ratio:.6;display:inline-flex;justify-content:center;align-items:flex-end;align-self:flex-end;animation:none}
.st19stage .scene .actors>.bob:has(.b32sheep):not(:has(.small)){height:122%}
.scene .actors>.bob:has(.b32sheep)>svg{height:100%;width:auto;flex:none;overflow:visible}
/* 小客人，手機橫放：明信片、回信卡佔滿整個畫面的時候，主角和客人先退場（不然只露出兩雙腳） */
@media (max-height:500px) and (min-aspect-ratio:1/1){.v25st:has(.v25pc) .v25hero,.v25st:has(.v25pc) .v25gw,.v25st:has(.v25pc) .v25bg>ellipse[ry="7"]{opacity:0!important;transition:none}}
@media (min-width:900px) and (min-height:600px){.v25s .v25st:has(.v25gw .b32sheep) .v25pnl>.v25pc.front{height:min(35vh,286px);grid-template-columns:calc(min(35vh,286px)*2) minmax(240px,300px)}}   /* 明信片矮一點，不碰到阿姨的帽子 */
/* 食物滑水道的飯糰：白色飯糰放在白板上看不見，加淡淡的邊 */
.s12rice svg path:first-child{stroke:#E0B47E;stroke-width:1.8}
.h32sq{animation:h32sq .5s ease-in-out 2;transform-box:fill-box;transform-origin:50% 100%}@keyframes h32sq{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg)}}
.h32hop{animation:h32hop .42s ease-out 2;transform-box:fill-box}@keyframes h32hop{0%,100%{transform:translateY(0)}45%{transform:translateY(-14px)}}
@media (prefers-reduced-motion:reduce){.h32sq,.h32hop{animation:none}}body.lite .h32sq,body.lite .h32hop{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n32f_guests',e)}}).toString()+')()')})();
