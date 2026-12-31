/* ================= 2.4 第九季題型（m8te_learn9.js）—— 2026-11-28 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 由 dev/mk_l9.py 從 dev/l9src/*.js 組出來（大洲輪廓 dev/geo9.json 由 dev/mk_geo9.py 產生），不要直接改這個檔。說明：dev/types9.md。
 * 題型：spin9 轉轉地球　find9 地圖找一找　home9 送動物回家　month9 月份排排站　tall9 比高矮長短　temp9 比冷熱
 *       chart9 圖示圖表　land9 熱氣球降落　pin9 拼拼看（ㄞㄟㄠㄡ）　clock9 時鐘和一天
 * 規則：每題都用手玩（拖、轉、點；拖拉都可以改成點一下）。沒有輸、不扣分、不倒數；做錯彈回去＋說明，第二次錯發光。
 *   角色只移動、輕晃，不放大縮小。S.__auto 給測試自動作答。錯題本收整個代碼；學習報告分類 window.__s9cls(q)。
 * 地圖資料：Natural Earth 1:110m（台灣 1:50m），公有領域（https://www.naturalearthdata.com），取自 qa/globe/geo.json 再簡化；不畫國界、不畫國旗，台灣畫成島＋小星星。
 * 語音：句子都在 T（lines/s9_learn.tsv 由 dev/mk_s9l.js 產生，前綴 S9L_）；沒錄音時只出字幕（m9z_notts）。
 * 共用給 m8tf_quest9.js、m8tg_puzzle9.js：window.__s9t（地圖、地球、美術、拖拉；A9 用了 window.__s9）。 */
(function(){if(typeof window.__ev!=='function'){console.log('learn9: 找不到 __ev');return}window.__ev('('+(function(){
try{
if(typeof BUILD==='undefined')return;
const T={};
const OLD={glow:'我幫你，看發光的那一個！'};
/* ---------- 共用 ---------- */
const byD=(e,m,h)=>S.diff==='easy'?e:S.diff==='hard'?h:m;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const LOG=p=>{try{if(window.__s7log)p.forEach(x=>{if(typeof x==='string'&&x.trim())__s7log.push(x)})}catch(e){}return p};
const clean=p=>p.filter(x=>x!=null&&x!=='');
const SAY=p=>{try{return say(LOG(clean(p)))}catch(e){return Promise.resolve()}};
const P=(html,parts,sp)=>setPrompt(html,LOG(clean(parts)),sp);
const PS=(text,parts)=>{try{return petSay(text,LOG(clean(parts||[text])))}catch(e){}};
const OK=(el,parts)=>right(el,LOG(clean([praise(),{pause:250},...parts])));   // 叮咚和綠框由 m9zf（celebrate）負責
const _=()=>({pause:300});   // 把句子分開（每一句各自有錄音）
const ZR=t=>({zh:(typeof ZREAD!=='undefined'&&ZREAD[t])||t,slow:1});
const vh=k=>{try{return typeof voHas==='function'&&voHas(k)}catch(e){return false}};
const ZW=w=>vh('z1|'+w)?{zh:w,slow:1}:vh('z|'+w)?w:vh('z2|'+w)?{zh:w,slow:2}:w;
const CNN=n=>{const d='零一二三四五六七八九';if(n<=10)return n===10?'十':d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};
const bump=el=>{if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const W=el=>{try{wrong(el)}catch(e){}};
const ic=e=>{try{if(ICONART[e])return ICONART[e]}catch(_){}return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="30" fill="#FFE27A"/></svg>`};
const anSafe=k=>{try{if(typeof AN!=='undefined'&&AN[k])return animal(k)}catch(e){}return ''};
const heroSVG=()=>{try{return princess(S.look)}catch(e){return ''}};
const uid=()=>{try{return 's9'+nid()}catch(e){return 's9'+Math.random().toString(36).slice(2,8)}};
const CH=()=>+window.__s9chT||((S.ch|0)+1);
const FULL=type=>{try{const c=String(S.qs&&S.qs[S.q]||'');if(c.startsWith(type+':'))return c;
 if(c.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+c.slice(4));if(e&&String(e.t).startsWith(type+':'))return String(e.t)}}catch(e){}return type+':auto'};
const ARG=type=>FULL(type).slice(type.length+1);
const ARGS=(type,ok)=>{const a=ARG(type);const l=a&&a!=='auto'?a.split('|').map(x=>x.trim()).filter(ok):[];return l};
const begin=()=>{S.__auto=null;S.ans=null;S.revKey=null;S.hint=null};
const okMark=el=>{if(el)el.classList.add('s9ok')};
const later=(f,ms)=>{const sc=S.screen,q=S.q;setTimeout(()=>{if(S.screen===sc&&S.q===q)f()},ms)};
const pickNot=(list,last)=>{let s,g=0;do{s=pick(list)}while(s===last&&list.length>1&&g++<12);return s};
// 拖拉：按住拖到目標放開；只點一下就呼叫 onTap。o.free：遊樂園用（不看闖關的 S.lock）。targets() 回傳可以放的元素；hit(x,y) 可以自己判斷（地圖用）。
function drag9(el,o){let dn=null;el.classList.add('s9dg');
 const hitT=(x,y)=>{if(o.hit)return o.hit(x,y);return (o.targets()||[]).find(t=>{const r=t.getBoundingClientRect();return r.width&&x>=r.left-6&&x<=r.right+6&&y>=r.top-6&&y<=r.bottom+6})||null};
 el.addEventListener('pointerdown',e=>{if((!o.free&&S.lock)||(o.canStart&&!o.canStart()))return;const r=el.getBoundingClientRect();dn={id:e.pointerId,x:e.clientX,y:e.clientY,mv:false,z:(el.offsetWidth?r.width/el.offsetWidth:1)||1};try{el.setPointerCapture(e.pointerId)}catch(_){}});
 el.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;if(!dn.mv&&Math.abs(dx)+Math.abs(dy)>10){dn.mv=true;el.classList.add('s9drag');if(o.onStart)o.onStart()}
  if(dn.mv){e.preventDefault();el.style.transform=`translate(${dx/dn.z}px,${dy/dn.z}px)`;if(o.onMove)o.onMove(e.clientX,e.clientY);else{const t=hitT(e.clientX,e.clientY);(o.targets?o.targets()||[]:[]).forEach(x=>x.classList.toggle('s9over',x===t))}}});
 const end=(e,cancel)=>{if(!dn||e.pointerId!==dn.id)return;const mv=dn.mv;dn=null;el.classList.remove('s9drag');el.style.transform='';(o.targets?o.targets()||[]:[]).forEach(x=>x.classList.remove('s9over'));
  if(cancel)return;if(mv){const t=hitT(e.clientX,e.clientY);if(t)o.onDrop(t,e.clientX,e.clientY);else{bump(el);if(o.onMiss)o.onMiss()}}else if(o.onTap)o.onTap()};
 el.addEventListener('pointerup',e=>end(e,false));el.addEventListener('pointercancel',e=>end(e,true));
 el.addEventListener('click',e=>{if(e.detail===0&&o.onTap)o.onTap()})}
const flyTo=(src,dst,html)=>{try{if(RM()||!src||!dst)return;const a=src.getBoundingClientRect(),b=dst.getBoundingClientRect();if(!a.width||!b.width)return;const f=document.createElement('div');f.className='s9fly';f.innerHTML=html;
 Object.assign(f.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});document.body.appendChild(f);
 f.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px)`,opacity:.25}],{duration:380,easing:'ease-in'}).finished.then(()=>f.remove()).catch(()=>f.remove())}catch(e){}};
const land=()=>innerWidth>innerHeight*1.15;
const numBtns=opts=>`<div class="s9nums">${opts.map(v=>`<button class="s9num" data-v="${v}" aria-label="${v}">${v}</button>`).join('')}</div>`;
// 選好的東西「放進格子」：把 el 移進 slot（實際搬 DOM）
const putIn=(el,slot)=>{slot.appendChild(el);el.classList.add('s9in')};
/* ---------- 地圖、地球（大洲輪廓：Natural Earth 簡化，見檔頭） ---------- */
const GEO9=/*GEO9*/{"cont":{"as":[[233,100,239,100,241,104,240,106,247,107,252,106,255,100,262,96,270,97,266,90,262,90,262,86,259,82,255,80,259,74,258,70,253,69,252,73,254,74,249,76,251,79,242,78,244,81,243,82,235,77,239,74,245,75,238,70,244,63,243,56,237,49,232,46,222,43,221,41,220,43,216,43,212,40,218,31,218,23,210,17,210,20,200,27,198,18,207,10,208,3,207,2,203,6,200,13,197,17,197,16,198,23,194,34,191,31,188,32,187,39,183,46,181,46,181,44,174,43,164,33,161,32,160,21,155,16,147,32,145,43,141,42,133,51,123,50,115,51,114,54,107,54,98,61,96,60,98,55,102,50,103,52,104,48,108,48,113,53,114,48,120,45,115,38,110,34,87,25,85,35,69,56,69,62,72,73,59,72,53,76,52,79,58,82,70,84,81,82,83,84,80,87,91,85,95,82,97,84,101,81,98,78,98,75,108,74,106,82,109,82,107,84,106,82,105,86,101,89,106,91,106,94,97,93,93,97,95,101,97,100,102,103,111,101,123,102,120,104,123,106,123,108,138,111,147,107,154,109,160,102,167,102,175,98,184,102,195,99,198,104,217,99,233,100],[262,84,262,90,266,90,270,97,262,96,255,100,252,106,247,107,240,106,241,104,236,99,229,100,217,99,198,104,195,99,184,102,175,98,167,102,160,102,154,109,147,107,138,111,123,108,123,106,120,104,123,103,120,102,120,137,122,138,120,139,137,136,138,137,134,139,133,142,138,146,145,146,144,143,146,141,145,138,147,137,143,133,145,132,150,136,150,138,147,139,149,141,146,143,150,144,149,146,151,145,151,143,155,145,163,143,161,147,174,148,172,149,174,150,202,153,209,155,214,153,228,152,219,148,238,146,254,147,263,142,265,144,280,143,278,145,281,146,299,144,306,142,318,142,322,139,336,139,339,137,342,138,341,140,351,140,365,136,371,133,371,134,376,134,380,132,375,131,374,129,360,132,360,130,355,129,358,125,347,123,341,120,338,121,327,120,324,116,326,115,326,112,314,102,311,111,312,114,327,122,329,125,320,121,319,124,313,123,308,120,310,118,303,118,303,119,300,119,284,118,270,109,280,108,283,106,280,97,270,87,265,87,262,84],[231,11,233,14,238,11,235,6,238,2,236,2,232,-8,220,-6,218,3,222,4,231,11],[209,-2,210,-5,212,-6,212,-12,209,-12,203,-6,197,4,191,11,195,10,201,4,203,4,205,3,208,0,207,-1,209,-2],[282,-5,282,-18,280,-17,275,-17,277,-15,276,-11,267,-7,266,-8,264,-6,267,-4,264,-4,261,-2,265,-1,268,-2,269,-6,271,-7,275,-3,282,-5],[284,78,282,76,281,70,274,69,272,67,270,68,270,69,262,68,264,66,263,63,261,62,260,63,261,65,259,67,265,71,271,71,273,75,275,74,279,76,281,82,283,83,284,78],[246,2,248,2,250,3,249,1,242,1,240,0,240,-1,242,-3,247,-1,247,-2,246,-2,243,-4,246,-11,244,-11,245,-9,243,-10,242,-7,242,-5,241,-6,241,-11,240,-11,239,-7,238,-6,240,0,242,3,246,2],[188,162,192,163,200,160,200,158,190,158,182,161,188,162],[217,-13,217,-14,225,-14,226,-15,231,-17,229,-18,213,-15,213,-14,211,-14,212,-12,217,-13],[289,88,291,89,291,87,288,86,286,84,283,85,282,83,280,83,280,85,281,87,283,87,284,91,286,89,289,88],[286,107,287,101,289,98,286,99,285,96,287,92,285,93,284,92,284,102,283,104,283,107,285,109,286,107],[245,36,245,34,243,32,243,29,248,28,248,25,246,27,245,26,241,28,242,29,240,31,241,37,245,36],[278,152,290,151,289,150,278,149,274,151,278,152],[120,152,132,154,138,153,120,150],[253,17,252,13,252,15,251,11,248,12,248,15,247,16,244,14,247,17,248,16,251,18,251,20,252,19,253,17],[206,159,211,157,210,157,199,156,203,158,206,159],[164,15,163,13,161,12,159,16,160,20,164,15],[52,84,56,84,58,83,53,80,52,81,53,83,52,84],[244,49,241,44,240,47,243,51,244,50,244,49],[219,36,217,37,217,39,222,40,222,39,219,36],[259,-6,261,-6,262,-8,256,-7,256,-6,259,-6],[265,67,268,69,270,68,266,65,265,67],[251,24,252,22,250,23,251,21,250,20,249,23,250,24,249,25,251,24],[256,4,257,2,257,1,256,1,256,-2,255,2,256,4],[250,-19,247,-20,250,-17,255,-17,250,-19],[245,20,246,22,247,22,247,21,248,22,246,18,245,20],[296,151,301,150,296,150,292,150,296,151],[280,147,284,148,287,146,280,147]],"eu":[[120,104,119,101,105,103,102,103,97,100,95,101,93,97,98,93,93,89,97,84,96,82,75,89,73,90,78,94,77,95,79,96,80,99,71,101,68,105,64,104,63,106,65,107,62,111,56,112,55,115,55,117,58,120,56,121,63,126,60,127,59,130,60,132,58,134,60,135,57,137,57,138,64,140,82,135,82,134,77,132,66,133,70,132,70,129,74,128,73,130,74,130,79,129,81,130,80,131,84,133,88,132,89,134,87,137,93,136,94,135,91,135,93,133,107,138,109,138,107,136,118,138,120,137],[59,91,56,84,47,81,49,80,45,81,48,75,46,76,46,73,45,73,39,81,39,84,32,87,30,90,28,90,28,91,25,91,25,88,37,80,34,81,34,78,32,76,31,80,24,83,20,88,15,87,12,93,16,98,5,102,9,106,18,108,17,114,21,115,22,113,19,111,22,108,28,108,35,110,45,109,43,110,42,114,45,116,48,114,49,117,47,118,56,119,55,115,56,112,62,111,65,107,63,106,64,104,68,105,71,101,80,99,79,96,70,91,63,93,59,91],[48,132,36,125,34,123,38,120,34,117,32,112,26,111,21,119,17,117,11,117,10,124,12,125,38,140,49,142,63,141,60,140,62,139,57,137,60,135,58,134,60,132,59,130,63,126,56,121,46,120,43,121,43,126,51,130,48,132],[12,99,16,98,12,93,15,87,4,85,-3,86,-2,92,-9,97,-3,97,-4,100,-2,99,5,102,12,99],[-15,74,-18,74,-19,77,-18,82,-19,86,-11,87,6,85,2,82,0,77,-4,73,-11,72,-15,74],[-6,107,-6,108,-10,110,-10,112,-11,111,-11,113,-12,114,-10,117,-6,117,-8,115,-4,115,-6,112,-4,112,-2,109,-1,109,1,106,3,105,2,104,3,103,1,102,-6,101,-10,100,-12,100,-7,103,-11,104,-8,105,-10,106,-9,107,-6,107],[-29,133,-29,132,-27,130,-37,127,-46,128,-44,129,-48,130,-44,131,-49,131,-47,133,-44,133,-41,131,-38,133,-29,133],[107,148,112,149,111,150,120,152,120,150,111,145,111,143,115,141,107,142,103,143,103,144,105,144,105,146,109,147,107,148],[30,159,34,160,43,158,38,157,34,154,32,154,28,155,29,155,22,158,21,159,30,159],[-12,108,-12,106,-14,105,-20,104,-18,106,-19,108,-15,110,-11,109,-12,108],[55,160,46,159,35,161,46,161,55,160],[67,92,73,91,68,89,65,91,67,92],[30,76,31,76,30,73,25,75,25,76,30,76],[49,156,45,155,41,155,43,156,42,157,46,157,49,156],[17,82,18,82,20,81,19,78,18,78,16,82,17,82],[45,109,39,109,43,110,46,110,45,109],[90,161,103,161,95,160,93,160,94,161,90,161],[25,112,25,111,24,110,22,111,22,112,25,112],[360,143,365,143,358,142,357,142,360,143]],"af":[[78,-9,77,-12,81,-22,82,-29,79,-33,70,-40,71,-48,65,-51,64,-58,56,-66,39,-70,36,-68,36,-63,30,-54,29,-44,24,-36,27,-21,24,-10,18,-2,20,6,17,10,12,9,9,13,-4,9,-18,10,-33,24,-35,29,-32,36,-34,44,-29,53,-19,60,-19,65,-12,72,-4,70,3,73,19,75,22,74,21,68,38,61,43,66,58,62,69,62,70,59,68,56,65,60,65,57,71,46,74,44,75,37,86,25,85,23,89,21,102,24,97,11,81,-5,78,-9],[99,-25,101,-31,99,-31,94,-50,91,-51,88,-50,87,-46,89,-39,88,-35,89,-32,93,-32,99,-25]],"na":[[438,139,447,138,464,141,468,139,471,140,471,139,490,138,492,137,489,136,493,135,502,135,504,136,502,137,504,137,508,138,517,135,525,137,528,136,528,135,532,138,527,140,530,144,534,143,537,140,535,139,539,139,539,137,542,139,544,137,545,134,549,140,555,139,557,138,556,136,557,134,548,133,545,130,539,127,532,122,531,118,534,118,535,114,555,110,556,107,560,102,563,105,560,109,567,113,563,118,565,120,564,125,572,125,581,122,581,118,585,116,591,121,597,114,596,113,608,107,609,104,600,100,587,100,578,94,590,98,592,97,590,96,591,92,597,92,599,94,600,92,589,87,588,89,591,91,586,90,578,86,580,83,572,82,570,78,569,79,568,74,567,78,567,76,566,76,569,71,557,63,559,50,557,52,553,60,547,61,541,60,542,59,540,58,531,59,525,55,524,45,528,38,531,36,537,38,539,42,546,43,542,32,553,31,553,21,557,18,563,19,565,15,564,14,562,18,558,14,549,20,545,27,537,28,531,32,527,31,513,37,509,40,508,46,492,63,490,64,491,60,501,47,500,46,496,49,495,52,490,55,492,57,485,66,479,69,471,81,472,91,471,96,475,94,474,98,465,102,464,105,452,116,426,122,417,118,419,123,412,119,413,118,412,116,403,112,390,109,403,114,406,118,396,117,395,120,389,121,389,124,398,128,397,129,398,130,390,129,384,131,391,133,397,132,386,137,388,138,407,143,438,139],[626,165,666,167,678,165,657,164,696,163,680,160,685,160,681,158,681,155,683,154,677,153,680,152,681,150,679,150,681,149,673,147,675,144,670,145,676,141,669,143,667,140,675,140,640,131,634,125,633,120,630,120,623,122,617,127,612,134,618,140,611,139,611,142,617,141,608,143,611,145,605,149,597,152,583,152,577,154,586,155,573,156,589,159,584,160,595,164,619,165,631,163,626,165],[562,145,582,141,586,138,582,137,596,134,592,130,584,133,591,127,590,125,582,127,588,124,570,129,565,128,563,129,564,131,572,131,575,135,573,136,562,140,543,141,541,142,543,142,540,142,540,144,543,147,548,148,547,146,548,145,555,148,558,144,562,145],[537,164,567,166,596,165,585,163,589,163,578,160,566,159,569,157,559,152,541,153,544,154,543,156,550,155,544,157,550,159,546,161,556,161,545,161,537,164],[507,146,511,142,518,140,515,139,515,138,493,137,485,140,495,141,484,141,488,143,481,143,490,147,500,146,504,143,503,146,507,146],[477,149,485,148,489,147,482,145,479,143,474,142,468,144,472,147,470,149,477,149],[544,149,535,150,534,152,526,154,527,154,537,154,542,151,558,151,560,150,556,149,544,149],[528,161,535,163,544,161,548,159,542,157,534,157,532,158,534,159,528,159,527,160,528,161],[609,103,606,100,608,100,609,100,608,99,613,98,612,97,614,97,615,95,614,93,612,94,612,96,609,94,608,94,609,95,607,95,601,95,602,97,602,97,605,101,608,103,609,103],[504,152,508,152,509,151,507,150,496,149,492,149,496,150,485,150,489,153,502,151,499,153,501,154,503,153,504,152],[555,46,563,45,572,41,564,40,566,41,564,41,563,43,556,44,556,45,556,45,550,44,555,46],[519,145,517,147,525,148,526,147,524,146,527,145,527,143,523,143,515,145,519,145],[552,130,560,127,558,127,554,128,549,126,548,127,546,127,547,128,548,131,552,130],[577,36,571,37,571,37,575,37,574,40,578,40,583,37,583,36,579,37,577,35,577,36],[531,148,539,148,531,144,529,144,528,146,529,148,531,148],[523,153,525,153,524,150,515,151,515,153,523,153],[474,152,482,155,488,155,487,154,486,153,474,152],[473,97,469,98,464,100,463,102,468,101,473,97],[509,159,518,158,521,156,510,157,512,157,509,159],[527,139,529,138,527,138,520,139,524,140,527,139],[560,146,558,147,559,148,567,146,560,146],[526,158,529,157,525,156,523,157,523,158,526,158],[533,150,532,149,526,150,530,151,533,150]],"sa":[[603,-68,606,-74,605,-76,595,-78,596,-81,590,-82,590,-84,593,-85,585,-91,585,-93,589,-94,582,-101,584,-105,578,-106,577,-108,569,-103,569,-97,572,-94,569,-93,571,-88,574,-89,575,-85,571,-86,574,-79,573,-74,577,-65,580,-40,579,-37,568,-29,557,-9,560,-5,558,-4,560,2,566,8,565,17,569,19,570,22,576,25,578,24,576,23,577,18,577,22,580,24,584,21,596,21,595,20,598,19,603,14,612,12,611,5,614,4,617,8,620,3,619,0,623,0,623,-2,624,-1,630,-3,631,-5,640,-6,650,-11,650,-18,643,-26,638,-44,625,-50,622,-57,612,-69,608,-70,603,-68],[583,-105,584,-108,590,-109,589,-110,586,-110,584,-111,578,-110,571,-106,578,-108,579,-106,583,-105],[617,8,614,4,611,5,612,7,611,10,612,12,617,8],[598,-104,603,-102,605,-103,601,-104,600,-104,599,-105,598,-104]],"oc":[[252,-64,247,-68,240,-68,236,-70,230,-68,232,-64,227,-52,228,-53,227,-45,242,-39,251,-28,254,-28,259,-30,261,-25,265,-24,264,-23,265,-22,273,-24,274,-25,271,-30,280,-35,283,-33,285,-21,288,-29,291,-30,293,-38,301,-45,306,-51,307,-56,306,-63,300,-75,293,-78,290,-76,287,-78,281,-76,279,-72,276,-71,276,-69,274,-71,276,-66,272,-70,269,-65,263,-63,252,-64],[282,-5,289,-8,292,-11,295,-12,296,-13,294,-13,294,-15,301,-21,296,-20,292,-16,289,-15,287,-16,287,-18,282,-18,282,-5],[339,-87,346,-81,346,-83,348,-82,348,-84,345,-87,346,-88,343,-88,341,-92,339,-93,333,-92,337,-88,339,-87],[354,-80,352,-83,350,-83,349,-83,350,-81,348,-79,349,-78,349,-75,345,-69,349,-71,352,-75,357,-75,356,-78,354,-78,354,-80],[295,-82,297,-82,296,-86,292,-87,289,-81,295,-82],[303,-12,299,-13,297,-11,300,-11,300,-10,302,-11,303,-10,303,-8,304,-8,305,-10,303,-12],[332,-42,334,-44,333,-45,328,-40,332,-42]],"an":[[-360,-169,-340,-168,-316,-171,-286,-170,-307,-167,-306,-164,-314,-162,-301,-163,-293,-161,-311,-158,-316,-156,-317,-154,-303,-155,-292,-153,-293,-151,-290,-150,-228,-147,-225,-149,-201,-151,-200,-150,-205,-148,-207,-145,-195,-147,-178,-145,-152,-148,-138,-146,-134,-144,-137,-140,-135,-134,-126,-129,-116,-127,-118,-129,-124,-130,-124,-132,-131,-136,-124,-141,-122,-147,-141,-153,-154,-153,-147,-156,-156,-157,-156,-158,-116,-166,-100,-163,-86,-164,-57,-161,-59,-159,-71,-159,-72,-157,-35,-150,-31,-149,-32,-147,-21,-143,-15,-143,-14,-142,0,-143,15,-140,22,-142,27,-140,54,-141,64,-139,68,-137,77,-140,109,-132,123,-136,138,-136,139,-139,136,-141,138,-141,136,-144,140,-145,148,-140,176,-132,178,-134,192,-135,199,-134,206,-131,212,-134,227,-132,240,-135,270,-132,270,-131,275,-134,291,-134,298,-137,309,-137,323,-141,342,-143,339,-147,332,-149,327,-152,329,-156,334,-158,324,-158,320,-162,339,-168,360,-169,360,-169],[-97,-156,-90,-156,-88,-157,-87,-160,-97,-162,-108,-161,-102,-159,-97,-156],[-148,-143,-144,-142,-143,-139,-141,-138,-137,-143,-138,-144,-145,-145,-144,-144,-150,-144,-148,-143],[-133,-161,-124,-161,-121,-159,-119,-160,-120,-162,-129,-162,-133,-161]]},"tw":[121.0,22.6,120.9,22.4,120.85,21.9,120.75,21.95,120.6,22.35,120.3,22.55,120.05,23.15,120.15,23.65,121.05,25.05,121.6,25.3,121.9,25.05,121.95,24.95,121.8,24.8,121.85,24.55,121.6,24.05,121.4,23.15,121.0,22.6],"anb":[-152,-150,-145,-143,-142,-142,-140,-140,-140,-140,-140,-139,-137,-137,-135,-132,-132,-132,-135,-136,-139,-134,-132,-132,-134,-131,-131,-132,-132,-133,-133,-133,-131,-131,-134,-134,-137,-139,-141,-142,-143,-168,-168,-168,-156,-154,-154,-153,-150,-150,-149,-147,-146,-147,-147,-147,-144,-143,-144,-145,-145,-146,-142,-134,-129,-127,-127,-156,-156,-157,-155,-153,-152,-150,-145,-143],"ocean":"a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|a0.3|3x.3,3.1,60.3|3u.3,6.1,60.3|3s.3,8.1,60.3|3s.3,8.1,60.3|3s.3,8.1,60.3|3s.3,8.1,60.3|3r.3,9.1,60.3|3q.3,a.1,1l.3,6.1,49.3|31.3,6.1,i.3,b.1,1j.3,9.1,48.3|d.0,5.3,6.0,2d.3,1d.1,7.3,u.1,2.3,c.1,33.3,5.0,3.3,3.0,3.3,6.0,c.3,8.0|14.0,1y.3,2d.1,1.3,d.1,32.3,t.0,2.3,a.0|17.0,2.3,2.0,1v.3,2n.1,2y.3,19.0|1e.0,1s.3,2n.1,2x.3,1a.0|1g.0,1q.3,2o.1,2u.3,1c.0|1i.0,1n.3,2q.1,2r.3,1e.0|1l.0,1k.3,2r.1,2l.3,1j.0|1n.0,1k.3,2p.1,2j.3,1l.0|1o.0,1j.3,2q.1,4.3,1.1,2c.3,1m.0|1q.0,1g.3,2r.1,2.3,4.1,29.3,1o.0|1s.0,1e.3,2y.1,24.3,1s.0|1t.0,1d.3,30.1,20.3,1u.0|1v.0,16.3,38.1,1v.3,1w.0|1x.0,13.3,3b.1,1o.3,21.0|1z.0,11.3,3e.1,1i.3,24.0|22.0,x.3,3i.1,1e.3,25.0|23.0,v.3,3k.1,1b.3,27.0|24.0,u.3,3m.1,y.3,4.2,6.3,28.0|24.0,t.3,3q.1,r.3,a.2,2.3,2a.0|25.0,r.3,3s.1,7.2,h.3,d.2,2b.0|25.0,q.3,3t.1,a.2,c.3,f.2,2b.0|26.0,o.3,3u.1,b.2,a.3,g.2,2b.0|25.0,a.1,e.3,3v.1,c.2,7.3,i.2,2b.0|25.0,h.1,1.3,41.1,11.2,2b.0|24.0,4g.1,15.2,2b.0|24.0,4e.1,17.2,2b.0|24.0,49.1,1c.2,2b.0|24.0,47.1,1e.2,2b.0|24.0,46.1,1g.2,2a.0|24.0,45.1,1i.2,29.0|24.0,45.1,1i.2,29.0|24.0,44.1,1k.2,28.0|24.0,43.1,1l.2,28.0|24.0,43.1,1l.2,28.0|24.0,42.1,1m.2,28.0|24.0,41.1,1n.2,28.0|24.0,3t.1,1v.2,28.0|24.0,3q.1,1y.2,28.0|24.0,3p.1,1z.2,28.0|25.0,3o.1,1z.2,28.0|25.0,3o.1,1z.2,28.0|25.0,3n.1,20.2,28.0|25.0,3n.1,20.2,28.0|26.0,3k.1,22.2,28.0|27.0,3j.1,22.2,28.0|27.0,3i.1,23.2,28.0|29.0,3f.1,24.2,28.0|2a.0,3e.1,24.2,28.0|2c.0,3c.1,25.2,27.0|2h.0,35.1,27.2,27.0|2i.0,34.1,27.2,27.0|2k.0,32.1,26.2,28.0|2k.0,32.1,25.2,29.0|2k.0,32.1,25.2,29.0|2j.0,33.1,25.2,29.0|2i.0,35.1,23.2,2a.0|2h.0,37.1,22.2,2a.0|2g.0,39.1,22.2,29.0|2f.0,3b.1,21.2,29.0|2e.0,3d.1,22.2,27.0|2e.0,3e.1,21.2,27.0|2e.0,3e.1,22.2,26.0|2e.0,3e.1,22.2,26.0|2e.0,3d.1,24.2,25.0|2e.0,3c.1,24.2,26.0|2e.0,3c.1,24.2,26.0|2e.0,3b.1,25.2,26.0|2e.0,3a.1,27.2,25.0|2e.0,3a.1,27.2,25.0|2e.0,r.1,6.0,2d.1,28.2,24.0|2e.0,p.1,a.0,2a.1,29.2,24.0|2e.0,o.1,f.0,26.1,2a.2,23.0|2e.0,n.1,i.0,23.1,2d.2,21.0|2e.0,n.1,k.0,21.1,2g.2,1y.0|2e.0,n.1,m.0,1y.1,2l.2,1u.0|2e.0,m.1,r.0,1.1,1.0,1r.1,2x.2,1j.0|2e.0,m.1,u.0,1p.1,2y.2,1j.0|2e.0,m.1,u.0,1p.1,2z.2,1i.0|2e.0,l.1,v.0,1n.1,31.2,1i.0|2e.0,l.1,v.0,1m.1,33.2,1h.0|2e.0,k.1,x.0,1j.1,35.2,1h.0|2e.0,k.1,y.0,1h.1,35.2,1i.0|2e.0,j.1,11.0,1d.1,34.2,1l.0|3w.0,1h.1,32.2,1l.0|3u.0,1k.1,32.2,1k.0|3t.0,1n.1,30.2,1k.0|3q.0,1r.1,2z.2,1k.0|3n.0,1w.1,2x.2,1k.0|3l.0,1z.1,2w.2,1k.0|3j.0,22.1,2v.2,1k.0|3h.0,26.1,2t.2,1k.0|3f.0,29.1,34.2,18.0|3d.0,2a.1,39.2,14.0|3c.0,2a.1,3c.2,12.0|3b.0,2b.1,3d.2,11.0|3b.0,2b.1,3d.2,11.0|39.0,2c.1,3e.2,11.0|39.0,2c.1,3e.2,11.0|39.0,2b.1,3f.2,11.0|38.0,2c.1,3f.2,11.0|37.0,2d.1,3f.2,11.0|36.0,2e.1,3f.2,11.0|35.0,2f.1,3f.2,11.0|34.0,2g.1,3f.2,11.0|34.0,2g.1,3f.2,11.0|34.0,2g.1,3g.2,10.0|33.0,2h.1,3g.2,10.0|32.0,2i.1,3g.2,10.0|33.0,2h.1,3g.2,10.0|33.0,2h.1,3g.2,10.0|32.0,2i.1,3g.2,10.0|31.0,2j.1,3g.2,10.0|31.0,2j.1,3g.2,10.0|31.0,2j.1,3g.2,10.0|30.0,2k.1,3g.2,10.0|30.0,2k.1,3g.2,10.0|30.0,2k.1,3g.2,10.0|30.0,2k.1,3g.2,10.0|31.0,2j.1,3g.2,10.0|33.0,2h.1,3g.2,10.0|35.0,2f.1,3g.2,10.0|35.0,2f.1,3g.2,10.0|35.0,2f.1,3g.2,10.0|35.0,2f.1,3g.2,10.0|35.0,2f.1,3g.2,10.0|35.0,2f.1,3g.2,10.0|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4|a0.4"};
const D2R=Math.PI/180;
const CONT9={as:{n:'亞洲',c:'#F7C873',d:'#E8A93E',lon:95,lat:45},eu:{n:'歐洲',c:'#B9A2F0',d:'#8E72D8',lon:18,lat:52},af:{n:'非洲',c:'#F5A66E',d:'#E07E3C',lon:20,lat:4},na:{n:'北美洲',c:'#8FD68A',d:'#5DB45A',lon:-100,lat:45},
 sa:{n:'南美洲',c:'#F49AC1',d:'#E06A9E',lon:-60,lat:-16},oc:{n:'大洋洲',c:'#FF9C8A',d:'#F06A55',lon:138,lat:-25},an:{n:'南極洲',c:'#F2F8FF',d:'#C8DDF2',lon:0,lat:-82}};
const OCN9={pa:{n:'太平洋',lon:-160,lat:4,mx:205},at:{n:'大西洋',lon:-35,lat:18,mx:325},io:{n:'印度洋',lon:78,lat:-22,mx:78},ar:{n:'北極海',lon:0,lat:78,mx:90},so:{n:'南冰洋',lon:0,lat:-62,mx:150}};
const OCI=['pa','at','io','ar','so'];
const TWC=[121,23.7],TWK=2.6;   // 台灣：放大 2.6 倍畫，手指才點得到
const ringsLL=k=>(GEO9.cont[k]||[]).map(r=>{const a=[];for(let i=0;i<r.length;i+=2)a.push([r[i]/2,r[i+1]/2]);return a});
const RINGS={};Object.keys(CONT9).forEach(k=>RINGS[k]=ringsLL(k));
const TWR=(()=>{const t=GEO9.tw,a=[];for(let i=0;i<t.length;i+=2)a.push([TWC[0]+(t[i]-TWC[0])*TWK,TWC[1]+(t[i+1]-TWC[1])*TWK]);return a})();
let OCG=null;const ocAt=(lon,lat)=>{if(!OCG){OCG=new Int8Array(360*180);GEO9.ocean.split('|').forEach((row,j)=>{let i=0;row.split(',').forEach(run=>{const [n,l]=run.split('.');const nn=parseInt(n,36),ll=+l;for(let k=0;k<nn;k++)OCG[j*360+i+k]=ll;i+=nn})})}
 lon=((lon+180)%360+360)%360-180;const i=Math.min(359,Math.max(0,Math.floor(lon+180))),j=Math.min(179,Math.max(0,Math.floor(90-lat)));return OCI[OCG[j*360+i]]||'pa'};
/* 平面地圖：x＝經度＋26（太平洋在中間），y＝84－緯度；viewBox 0 0 376 168 */
const MX=lon=>lon+26,MY=lat=>84-Math.max(-84,Math.min(84,lat));
const MW=376,MH=168;
const pathFlat=r=>'M'+r.map(([x,y])=>MX(x).toFixed(1)+' '+MY(y).toFixed(1)).join('L')+'Z';
const ANB=()=>{const b=GEO9.anb.map(v=>Math.max(v/2,-71));return 'M0 '+MH+' '+b.map((v,i)=>'L'+Math.min(MW,i*5).toFixed(1)+' '+MY(v).toFixed(1)).join('')+'L'+MW+' '+MH+'Z'};
const FLAT={};Object.keys(CONT9).forEach(k=>FLAT[k]=k==='an'?ANB():RINGS[k].map(pathFlat).join(''));
const TWFLAT=pathFlat(TWR);
const lonU=(lon)=>{let x=lon;while(x<-26)x+=360;while(x>350)x-=360;return x};   // 經度換到地圖的範圍
const star=(x,y,r,fill='#FFE27A',extra='')=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*D2R,rr=i%2?r*.46:r;d+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(2)+' '+(y+rr*Math.sin(a)).toFixed(2)}return `<path d="${d}Z" fill="${fill}" ${extra}/>`};
// o：{only:[洲] 只畫這些（其他畫淡）, outline:[洲] 畫虛線輪廓, hide:[洲], tw:true, oceans:true 寫洋名, grid:true}
function mapSVG(o={}){const g=uid(),h=uid();const ks=Object.keys(CONT9);
 let s=`<svg class="s9map" viewBox="0 0 ${MW} ${MH}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBF5"/><stop offset="1" stop-color="#3E93E0"/></linearGradient>
  <radialGradient id="${h}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect x="0" y="0" width="${MW}" height="${MH}" rx="10" fill="url(#${g})"/>`;
 // 淡淡的波浪
 for(let i=0;i<9;i++){const x=20+((i*83)%340),y=18+((i*47)%130);s+=`<path d="M${x} ${y} q4 -3 8 0 t8 0" stroke="#fff" stroke-width="1" fill="none" opacity=".35"/>`}
 ks.forEach(k=>{if(o.hide&&o.hide.includes(k))return;const C=CONT9[k];const dim=o.only&&!o.only.includes(k);
  if(o.outline&&o.outline.includes(k)){s+=`<path class="s9ol" data-k="${k}" d="${FLAT[k]}" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-width=".9" stroke-dasharray="3 2.4" stroke-linejoin="round"/>`;return}
  s+=`<path class="s9ct" data-k="${k}" d="${FLAT[k]}" fill="${dim?'#DDE7EF':C.c}" ${k==='an'?'':''} stroke="${dim?'#C8D4DE':C.d}" stroke-width=".5" stroke-linejoin="round"/>`});
 if(o.tw!==false&&!(o.hide&&o.hide.includes('as'))&&!(o.outline&&o.outline.includes('as')))s+=twMark();
 if(o.oceans)OCI.forEach(k=>{const O=OCN9[k];s+=`<text class="s9on" x="${O.mx}" y="${MY(O.lat)+3}" text-anchor="middle">${O.n}</text>`});
 s+=`<rect x="0" y="0" width="${MW}" height="${MH}" rx="10" fill="url(#${h})" pointer-events="none"/></svg>`;return s}
const twMark=(big)=>`<g class="s9tw"><path d="${TWFLAT}" fill="#8FE08A" stroke="#fff" stroke-width=".8"/>${star(MX(TWC[0])+5.5,MY(TWC[1])-4.5,3.4,'#FFE27A','stroke="#E8A93E" stroke-width=".5"')}</g>`;
// 平面地圖上的點 → 洲／洋／台灣
function pip(x,y,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [xi,yi]=r[i],[xj,yj]=r[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function whatAt(lon,lat){for(const k of Object.keys(CONT9)){if(k==='an'){const b=Math.max(GEO9.anb[Math.max(0,Math.min(GEO9.anb.length-1,Math.round((lonU(lon)+26)/5)))]/2,-71);if(lat<-58&&lat<b+.8)return k;continue}
  for(const r of RINGS[k]){const xs=lonU(lon);const r2=r;let hit=pip(xs,lat,r2)||pip(xs-360,lat,r2)||pip(xs+360,lat,r2);if(hit)return k}}return ocAt(lon,lat)}
// 螢幕座標 → 地圖上的經緯度
function svgLL(svg,cx,cy){try{const p=svg.createSVGPoint();p.x=cx;p.y=cy;const q=p.matrixTransform(svg.getScreenCTM().inverse());return [q.x-26,84-q.y,q.x,q.y]}catch(e){return null}}
function mapPick(svg,cx,cy,twPx=24){const ll=svgLL(svg,cx,cy);if(!ll)return null;
 // 台灣：點在島上或旁邊一點點（twPx 個螢幕點）都算
 try{const m=svg.getScreenCTM();const tx=m.a*MX(TWC[0])+m.e,ty=m.d*MY(TWC[1])+m.f;if(Math.hypot(cx-tx,cy-ty)<twPx)return 'tw'}catch(e){}
 return whatAt(ll[0],ll[1])}
// 某個地方在螢幕上的位置（給測試、提示用）
function mapXY(svg,k){const m=svg.getScreenCTM();let x,y;if(k==='tw'){x=MX(TWC[0]);y=MY(TWC[1])}else if(CONT9[k]){const C=CONT9[k];x=MX(lonU(C.lon));y=MY(k==='an'?-76:C.lat);if(k==='eu'){x=MX(20);y=MY(50)}if(k==='na'){x=MX(lonU(-100));y=MY(42)}if(k==='as'){x=MX(95);y=MY(50)}}
 else if(OCN9[k]){x=OCN9[k].mx;y=MY(OCN9[k].lat)}else return null;return {x:m.a*x+m.e,y:m.d*y+m.f}}

/* 地球（正射投影）：l0 中心經度、t0 往北傾斜的角度；太陽在左邊，左半邊白天、右半邊晚上 */
function proj(lon,lat,l0,t0){const la=lat*D2R,dl=(lon-l0)*D2R,ct=Math.cos(t0*D2R),st=Math.sin(t0*D2R),cl=Math.cos(la);
 return [cl*Math.sin(dl),ct*Math.sin(la)-st*cl*Math.cos(dl),st*Math.sin(la)+ct*cl*Math.cos(dl)]}
function ringG(r,l0,t0,R){let d='',vis=0;for(let i=0;i<r.length;i++){let [x,y,z]=proj(r[i][0],r[i][1],l0,t0);if(z<0){const h=Math.hypot(x,y)||1;x/=h;y/=h}else vis++;d+=(i?'L':'M')+(x*R).toFixed(1)+' '+(-y*R).toFixed(1)}return vis?d+'Z':''}
// 地球元件：mkGlobe(host,{lon,tilt,night,onRot,onEnd,drag,size}) → {set(l),lon(),xyz(lon,lat),mark(id,lon,lat,html),svg,el}
function mkGlobe(host,o={}){const R=100,t0=o.tilt==null?14:o.tilt;let l0=o.lon==null?121:o.lon;const g=uid(),hl=uid(),nt=uid(),cp=uid();
 const el=document.createElement('div');el.className='s9globe'+(o.cls?' '+o.cls:'');
 el.innerHTML=`<svg viewBox="-112 -112 224 224" aria-hidden="true"><defs><radialGradient id="${g}" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#7FD0FA"/><stop offset="1" stop-color="#2F7FD8"/></radialGradient>
  <radialGradient id="${hl}" cx=".3" cy=".28" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="${nt}" x1="-14" y1="0" x2="16" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#16124A" stop-opacity="0"/><stop offset="1" stop-color="#16124A" stop-opacity=".62"/></linearGradient>
  <clipPath id="${cp}"><circle r="${R}"/></clipPath></defs>
  <circle r="${R+7}" fill="#FFF6C8" opacity="${o.night===false?0:.0}" class="s9gh"/>
  <circle r="${R}" fill="url(#${g})"/><g class="s9gc"></g><g class="s9gm"></g>
  ${o.night===false?'':`<g clip-path="url(#${cp})"><rect x="-120" y="-120" width="240" height="240" fill="url(#${nt})"/>${[[40,-60],[66,-20],[30,30],[72,40],[50,70],[20,-30]].map(([x,y])=>star(x,y,2.6,'#FFF6C8','opacity=".85"')).join('')}</g>`}
  <circle r="${R}" fill="url(#${hl})" pointer-events="none"/></svg>`;
 host.appendChild(el);const svg=el.querySelector('svg'),gc=el.querySelector('.s9gc'),gm=el.querySelector('.s9gm');const marks={};
 const draw=()=>{let s='';Object.keys(CONT9).forEach(k=>{const C=CONT9[k];const hi=o.hi&&o.hi.includes(k);const d=RINGS[k].map(r=>ringG(r,l0,t0,R)).join('');if(d)s+=`<path data-k="${k}" d="${d}" fill="${o.dim&&!hi&&o.dim.includes(k)?'#DDE7EF':C.c}" stroke="${C.d}" stroke-width=".6" stroke-linejoin="round"/>`});
  const tw=ringG(TWR,l0,t0,R);if(tw&&proj(TWC[0],TWC[1],l0,t0)[2]>0){const [x,y]=proj(TWC[0],TWC[1],l0,t0);s+=`<g class="s9twg"><path d="${tw}" fill="#8FE08A" stroke="#fff" stroke-width=".9"/>${star(x*R+8,-y*R-6,4.6,'#FFE27A','stroke="#E8A93E" stroke-width=".6"')}</g>`}
  gc.innerHTML=s;
  Object.values(marks).forEach(m=>{const [x,y,z]=proj(m.lon,m.lat,l0,t0);m.g.setAttribute('transform',`translate(${(x*R).toFixed(1)} ${(-y*R).toFixed(1)})`);m.g.style.display=z>.05?'':'none'})};
 const api={el,svg,R,lon:()=>l0,set(l){l0=((l%360)+540)%360-180;draw();if(o.onRot)o.onRot(l0)},xyz:(lon,lat)=>proj(lon,lat,l0,t0),
  mark(id,lon,lat,html){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=html;gm.appendChild(g);marks[id]={g,lon,lat};draw();return g},
  unmark(id){if(marks[id]){marks[id].g.remove();delete marks[id]}},redraw:draw,
  // 螢幕位置（測試、提示用）
  screenOf(lon,lat){const [x,y]=proj(lon,lat,l0,t0);const r=svg.getBoundingClientRect();const k=r.width/224;return {x:r.left+r.width/2+x*R*k,y:r.top+r.height/2-y*R*k}},
  tapDist(cx,cy,lon,lat){const [x,y,z]=proj(lon,lat,l0,t0);if(z<.1)return Infinity;const p=api.screenOf(lon,lat);return Math.hypot(cx-p.x,cy-p.y)},
  spinTo(target,ms=700){return new Promise(res=>{const a=l0;let d=((target-a)%360+540)%360-180;if(RM()||ms<=0){api.set(a+d);return res()}const t1=performance.now();const st=n=>{const k=Math.min(1,(n-t1)/ms);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;api.set(a+d*e);if(k<1)requestAnimationFrame(st);else res()};requestAnimationFrame(st)})}};
 if(o.drag!==false){let dn=null;svg.style.touchAction='none';
  svg.addEventListener('pointerdown',e=>{api.lastMoved=false;if(S.lock&&S.screen==='stage')return;if(o.canDrag&&!o.canDrag())return;dn={id:e.pointerId,x:e.clientX,l:l0,mv:0,cap:0}});
  svg.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const r=svg.getBoundingClientRect();const k=224/r.width;const dx=(e.clientX-dn.x)*k;if(Math.abs(dx)>3&&!dn.mv){dn.mv=1;try{svg.setPointerCapture(e.pointerId)}catch(_){}}if(dn.mv)api.set(dn.l-dx/R/D2R*.9)});
  const up=(e,c)=>{if(!dn||e.pointerId!==dn.id)return;const mv=dn.mv;dn=null;api.lastMoved=!!mv;if(!c&&o.onEnd)o.onEnd(mv,e)};
  svg.addEventListener('pointerup',e=>up(e,0));svg.addEventListener('pointercancel',e=>up(e,1))}
 draw();return api}
/* ---------- 新美術（原創 SVG：平塗＋柔和漸層、白色亮點、沒有黑色描邊；漸層 id 每次都不一樣） ---------- */
const hl=(x,y,rx,ry,a=-20)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" transform="rotate(${a} ${x} ${y})"/>`;
const eyes=(x1,x2,y,r=2.6)=>`<circle cx="${x1}" cy="${y}" r="${r}" fill="#3A2A3A"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#3A2A3A"/><circle cx="${x1+.9}" cy="${y-.9}" r="${r*.38}" fill="#fff"/><circle cx="${x2+.9}" cy="${y-.9}" r="${r*.38}" fill="#fff"/>`;
const blush=(x1,x2,y,rx=4)=>`<ellipse cx="${x1}" cy="${y}" rx="${rx}" ry="${rx*.6}" fill="#FF9FB8" opacity=".7"/><ellipse cx="${x2}" cy="${y}" rx="${rx}" ry="${rx*.6}" fill="#FF9FB8" opacity=".7"/>`;
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const SV=(vb,body,cls='')=>`<svg viewBox="${vb}" aria-hidden="true"${cls?` class="${cls}"`:''}>${body}</svg>`;
const nest=(svg,x,y,w,h)=>String(svg||'').replace(/^<svg /,`<svg x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet" `);
// ART9 有圖就用（window.CH51／OBJ51），沒有就用這裡的簡單版
// ART9（m8tb）有圖就用：CH51[k].svg()（朋友 100×100）、OBJ51[k]（64×64 內容）；沒有就用這裡的簡單版。window.S9ART===false 時一律用簡單版
const A9ON=()=>window.S9ART!==false&&!!window.S51;
const art9=(k,fb)=>{try{if(A9ON()){const C=window.CH51||{},O=window.OBJ51||{};const c=C[k];if(c&&typeof c.svg==='function'){const s=c.svg('');if(s&&/<svg/.test(s))return s}
  const o=O[k];const s=typeof o==='function'?o():o;if(typeof s==='string'&&s.length>30)return /^\s*<svg/.test(s)?s:`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`}}catch(e){}return fb()};
const B5=()=>{try{return !!(window.BOARD5&&BOARD5.on())}catch(e){return false}};
const A9={
 sun:()=>{if(B5()&&window.OBJ5&&!window.O5off)return OBJ5.svg('☀️');const g=uid();return SV('0 0 100 100',`<defs>${rg(g,'#FFF6C8','#FFC93C')}</defs>${Array.from({length:10},(_,i)=>{const a=i*36*D2R;return `<path d="M${50+34*Math.cos(a-.12)} ${50+34*Math.sin(a-.12)} L${50+47*Math.cos(a)} ${50+47*Math.sin(a)} L${50+34*Math.cos(a+.12)} ${50+34*Math.sin(a+.12)}Z" fill="#FFB33A"/>`}).join('')}<circle cx="50" cy="50" r="30" fill="url(#${g})"/>${hl(40,38,6,10)}`)},
 moon:()=>{if(B5()&&window.OBJ5&&!window.O5off)return OBJ5.svg('🌙');const g=uid();return SV('0 0 100 100',`<defs>${rg(g,'#FFFBE0','#FFE27A')}</defs><path d="M62 14 A38 38 0 1 0 86 70 A30 30 0 1 1 62 14Z" fill="url(#${g})"/>${hl(40,40,4,9)}`)},
 balloon:(hero=true)=>{try{if(A9ON()&&typeof S51.BALLOON==='function'){const b=S51.BALLOON(hero?{}:{noHero:1,noPet:1});if(b&&b.length>100)return b}}catch(e){}const g=uid(),h=uid(),k=uid();let he='';if(hero){const p=heroSVG();if(p)he=nest(p,33,62,34,49)}
  return SV('0 0 100 130',`<defs>${lg(g,'#FFB0D8','#FF6FA8',1,0)}${lg(h,'#C9B2FF','#8C6CF0',1,0)}${lg(k,'#E8B888','#C48A58')}</defs>
  <path d="M50 4 C20 4 8 28 14 48 C20 66 36 74 40 82 H60 C64 74 80 66 86 48 C92 28 80 4 50 4Z" fill="url(#${g})"/>
  <path d="M50 4 C40 10 34 30 36 50 C38 66 42 74 44 82 H56 C58 74 62 66 64 50 C66 30 60 10 50 4Z" fill="url(#${h})"/>
  <path d="M50 4 C47 20 47 60 49 82 H51 C53 60 53 20 50 4Z" fill="#FFE27A"/>${star(50,40,5,'#FFF6C8')}${hl(28,26,5,12,-25)}
  <path d="M41 82 L38 98 M59 82 L62 98" stroke="#B07A4A" stroke-width="1.6"/>${he}<rect x="33" y="96" width="34" height="24" rx="5" fill="url(#${k})"/><path d="M33 103 H67" stroke="#A86E40" stroke-width="2"/>${hl(39,106,2,4)}`)},
 camel:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#F2C98A','#D9A25E')}</defs><ellipse cx="50" cy="94" rx="32" ry="4" fill="#000" opacity=".1"/>
  <path d="M30 60 L28 92 M40 62 L40 92 M62 62 L62 92 M72 60 L74 92" stroke="#C98E4E" stroke-width="7" stroke-linecap="round"/>
  <path d="M22 62 Q22 46 34 44 Q42 24 54 40 Q62 34 72 44 Q80 48 78 62 Q50 70 22 62Z" fill="url(#${g})"/>
  <path d="M76 52 Q84 40 82 26 Q82 16 90 16 Q98 18 96 26 Q92 30 88 30 Q88 44 80 58Z" fill="url(#${g})"/>
  <ellipse cx="88" cy="14" rx="4" ry="2.6" fill="#C98E4E"/>${eyes(90,90,22,2.2).split('<circle').slice(0,1).join('')}<circle cx="91" cy="22" r="2.2" fill="#3A2A3A"/><circle cx="91.8" cy="21.2" r=".8" fill="#fff"/><ellipse cx="88" cy="27" rx="2.6" ry="1.6" fill="#FF9FB8" opacity=".8"/>${hl(44,40,4,7)}`)},
 lizard:()=>ic('🦎'),
 thermo:(lv,cls='')=>{try{if(A9ON()&&typeof S51.thermo==='function'){const t=S51.thermo(lv);if(t&&t.length>30)return `<svg viewBox="0 0 64 64" aria-hidden="true"${cls?` class="${cls}"`:''}>${t}</svg>`}}catch(e){}const g=uid(),h=uid();const top=86-lv*70;return SV('0 0 60 120',`<defs>${lg(g,'#FFFFFF','#E8EEF8',1,0)}${lg(h,'#FF8A8A','#FF3E5E',1,0)}</defs>
  <rect x="20" y="6" width="20" height="92" rx="10" fill="url(#${g})"/><circle cx="30" cy="100" r="16" fill="url(#${g})"/>
  <rect x="25" y="${top}" width="10" height="${100-top}" rx="5" fill="url(#${h})" class="s9red"/><circle cx="30" cy="100" r="11" fill="url(#${h})"/>
  ${[24,38,52,66,80].map(y=>`<path d="M41 ${y} H47" stroke="#C8D0E8" stroke-width="2" stroke-linecap="round"/>`).join('')}${hl(26,16,2,6,0)}${hl(25,96,3,4)}`,cls)},
 // 四種家（大卡片背景）
 hab:(k)=>{if(B5())return BOARD5.hab(k);const g=uid(),h=uid();const B={
  desert:[`<defs>${lg(g,'#FFE6A8','#FFD27A')}${lg(h,'#F7C25E','#E8A63E')}</defs><rect width="160" height="100" fill="url(#${g})"/><circle cx="130" cy="22" r="13" fill="#FFF3B0"/><path d="M0 70 Q40 50 80 66 T160 60 V100 H0Z" fill="url(#${h})"/><path d="M0 84 Q50 72 100 84 T160 80 V100 H0Z" fill="#F2B54A"/>
   <path d="M34 72 V46 a5 5 0 0 1 10 0 V72Z M34 58 H28 V50 a3 3 0 0 1 6 0Z M44 54 H50 V46 a3 3 0 0 1 -6 0Z" fill="#6CC562"/>`],
  grass:[`<defs>${lg(g,'#CFF2FF','#EAFAD8')}${lg(h,'#B8E07A','#8CC85A')}</defs><rect width="160" height="100" fill="url(#${g})"/><path d="M0 64 Q80 54 160 64 V100 H0Z" fill="url(#${h})"/>
   <path d="M112 64 V40 M112 44 L102 36 M112 42 L122 34" stroke="#9A6A40" stroke-width="3" stroke-linecap="round"/><ellipse cx="112" cy="34" rx="22" ry="8" fill="#6CB55A"/>${[10,30,50,70,140].map(x=>`<path d="M${x} 80 l3 -9 l3 9 l3 -7 l2 7" stroke="#6CAA44" stroke-width="2" fill="none"/>`).join('')}`],
  rain:[`<defs>${lg(g,'#9ED9B8','#4FA878')}${lg(h,'#3E9A68','#2E7A52')}</defs><rect width="160" height="100" fill="url(#${g})"/>${[[20,40,26],[60,34,30],[104,40,28],[146,36,24]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${h})"/>`).join('')}
   <rect x="0" y="66" width="160" height="34" fill="#3E8A5A"/>${[[30,10],[70,20],[110,8],[140,22],[50,30],[90,4]].map(([x,y])=>`<path d="M${x} ${y} q-3 5 0 7 q3 -2 0 -7Z" fill="#BFE9FF"/>`).join('')}<path d="M40 100 V70 M120 100 V72" stroke="#7A5032" stroke-width="5"/>`],
  ice:[`<defs>${lg(g,'#DDF2FF','#F6FBFF')}${lg(h,'#FFFFFF','#D8ECFA')}</defs><rect width="160" height="100" fill="url(#${g})"/><path d="M0 62 L30 40 L52 58 L84 30 L118 56 L140 44 L160 58 V100 H0Z" fill="url(#${h})"/><path d="M84 30 L92 44 L80 46Z M30 40 L36 50 L26 50Z" fill="#B8DDF5"/>
   <rect x="0" y="78" width="160" height="22" fill="#9FD4F2"/>${[[20,14],[70,10],[130,16]].map(([x,y])=>`<path d="M${x} ${y-5} V${y+5} M${x-5} ${y} H${x+5} M${x-3.5} ${y-3.5} l7 7 M${x+3.5} ${y-3.5} l-7 7" stroke="#fff" stroke-width="1.6"/>`).join('')}`]
 };const b=B[k]||B.grass;return `<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b[0]}</svg>`},
 mtn:(h,snow,c='#8FC98A',name='')=>{if(B5())return BOARD5.mtn(h,snow,c,name);const g=uid();const top=100-h;return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs>${lg(g,c,'#5E9E68')}</defs><path d="M6 100 L50 ${top} L94 100Z" fill="url(#${g})"/>${snow?`<path d="M50 ${top} L${50-h*.16} ${top+h*.3} L${50-h*.06} ${top+h*.24} L50 ${top+h*.32} L${50+h*.07} ${top+h*.24} L${50+h*.16} ${top+h*.3}Z" fill="#FFFFFF"/>`:''}${hl(40,top+h*.4,2,h*.12,30)}</svg>`},
 river:(len)=>{if(B5())return BOARD5.river(len);const g=uid();const w=20+len*76;let d=`M6 30`;const nW=Math.max(2,Math.round((w-6)/16)),st=(w-6)/nW;for(let k=0;k<nW;k++)d+=` q${(st/2).toFixed(2)} -10 ${st.toFixed(2)} 0`;return `<svg viewBox="0 0 100 60" aria-hidden="true"><defs>${lg(g,'#9FE0FF','#3E9EE8',1,0)}</defs><path d="${d}" stroke="url(#${g})" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="6" cy="30" r="5" fill="#E8F6FF"/><path d="M${w} 22 q6 8 0 16" stroke="#3E9EE8" stroke-width="3" fill="none"/></svg>`},
 block:()=>{const g=uid();return SV('0 0 40 40',`<defs>${lg(g,'#FFD27A','#FFB33A')}</defs><rect x="2" y="2" width="36" height="36" rx="7" fill="url(#${g})"/>${hl(12,11,3,5)}`)},
 season:(k,plain)=>{if(plain&&k==='winter'&&B5()&&window.OBJ5&&!window.O5off)return OBJ5.svg('❄️');if(!plain){const b=art9('basket_'+k,()=>'');if(b)return b}const g=uid();const S0={spring:`<circle cx="50" cy="50" r="12" fill="#FFD24D"/>${[0,72,144,216,288].map(a=>`<ellipse cx="${50+20*Math.cos(a*D2R)}" cy="${50+20*Math.sin(a*D2R)}" rx="13" ry="11" fill="#FF9FC8"/>`).join('')}<circle cx="50" cy="50" r="11" fill="#FFE27A"/>`,
  summer:A9.sunBody(),autumn:`<path d="M50 14 L58 34 L76 28 L68 46 L86 52 L68 60 L74 78 L56 70 L50 88 L44 70 L26 78 L32 60 L14 52 L32 46 L24 28 L42 34Z" fill="#FF8A4A"/><path d="M50 30 V92" stroke="#B0502A" stroke-width="3"/>`,
  winter:`${[0,60,120].map(a=>`<path d="M${50-34*Math.cos(a*D2R)} ${50-34*Math.sin(a*D2R)} L${50+34*Math.cos(a*D2R)} ${50+34*Math.sin(a*D2R)}" stroke="#7FC8F5" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle cx="50" cy="50" r="8" fill="#fff"/>`};return SV('0 0 100 100',S0[k]||'')},
 sunBody:()=>`${Array.from({length:8},(_,i)=>{const a=i*45*D2R;return `<path d="M${50+26*Math.cos(a)} ${50+26*Math.sin(a)} L${50+40*Math.cos(a)} ${50+40*Math.sin(a)}" stroke="#FFB33A" stroke-width="7" stroke-linecap="round"/>`}).join('')}<circle cx="50" cy="50" r="22" fill="#FFD24D"/>${hl(43,42,4,7)}`,
 // 一天四個時段的小圖卡
 day:k=>{if(B5())return BOARD5.day(k);const g=uid();const sky={am:['#FFE3C8','#BFE6FF'],noon:['#8ED3FF','#CFF0FF'],pm:['#FFD9A0','#FFB8A0'],night:['#2E2A6E','#5A4A9E']}[k];const sunY={am:70,noon:24,pm:52}[k];
  return SV('0 0 120 90',`<defs>${lg(g,sky[0],sky[1])}</defs><rect width="120" height="90" rx="14" fill="url(#${g})"/>${k==='night'?`<path d="M88 14 A16 16 0 1 0 100 40 A12 12 0 1 1 88 14Z" fill="#FFE27A"/>${star(30,20,4,'#FFF6C8')}${star(60,12,3,'#FFF6C8')}`:`<circle cx="${k==='am'?24:k==='pm'?96:60}" cy="${sunY}" r="13" fill="#FFD24D"/>`}
   <rect x="0" y="70" width="120" height="20" rx="0" fill="${k==='night'?'#3E3A7E':'#9EDB7E'}"/>${{am:`<rect x="58" y="44" width="34" height="26" rx="6" fill="#FFFFFF"/><path d="M64 52 H86 M64 60 H80" stroke="#FFB0C8" stroke-width="3" stroke-linecap="round"/><path d="M48 50 l10 -8 v16Z" fill="#FFB33A"/>`,
    noon:`<ellipse cx="60" cy="66" rx="24" ry="8" fill="#FFFFFF"/><path d="M40 60 Q60 80 80 60Z" fill="#FFB0C8"/><circle cx="54" cy="58" r="4" fill="#FFE27A"/><circle cx="64" cy="57" r="4" fill="#8FE08A"/>`,
    pm:`<circle cx="44" cy="62" r="9" fill="#FF8FB8"/><path d="M36 62 H52 M44 54 V70" stroke="#fff" stroke-width="2"/><path d="M70 70 V48 a8 8 0 0 1 16 0 V70Z" fill="#B99CFF"/>`,
    night:`<rect x="30" y="54" width="62" height="18" rx="6" fill="#B99CFF"/><rect x="30" y="48" width="20" height="10" rx="5" fill="#FFFFFF"/><path d="M48 56 Q70 46 92 56 V64 H48Z" fill="#FFB0D8"/>`}[k]}`)},
 // 拼拼看的小圖
 pin:{
  cloud:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#9ED9FF','#CFF0FF')}</defs><rect x="4" y="4" width="92" height="92" rx="18" fill="url(#${g})"/><path d="M24 66 a14 14 0 0 1 6 -26 a18 18 0 0 1 34 -6 a14 14 0 0 1 14 20 a12 12 0 0 1 -4 12Z" fill="#FFFFFF"/>${hl(40,44,4,7)}`)},
  basket:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#FFC9A0','#E8A068')}</defs><path d="M30 44 Q50 6 70 44" stroke="#C48A58" stroke-width="6" fill="none"/><path d="M14 44 H86 L78 86 Q76 92 70 92 H30 Q24 92 22 86Z" fill="url(#${g})"/><path d="M24 58 H76 M28 74 H72" stroke="#D89060" stroke-width="3"/>
   <circle cx="38" cy="40" r="9" fill="#FF6F7F"/><path d="M58 30 q8 -6 14 4 q-8 8 -14 -4Z" fill="#8FE08A"/>${hl(30,54,3,6)}`)},
  sea:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#7FD0FA','#2F7FD8')}</defs><rect x="4" y="4" width="92" height="92" rx="18" fill="#DDF4FF"/><circle cx="76" cy="26" r="10" fill="#FFD24D"/><path d="M4 52 q12 -10 23 0 t23 0 t23 0 t23 0 V80 Q96 96 80 96 H20 Q4 96 4 80Z" fill="url(#${g})"/><path d="M14 70 q8 -6 16 0 M50 76 q8 -6 16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`)},
  north:()=>{const g=uid(),h=uid();return SV('0 0 100 100',`<defs>${rg(g,'#7FD0FA','#2F7FD8')}${lg(h,'#FF8A8A','#FF4F6F')}</defs><circle cx="50" cy="62" r="32" fill="url(#${g})"/><path d="M26 42 Q50 26 74 42 Q60 36 50 36 Q40 36 26 42Z" fill="#FFFFFF"/><path d="M50 4 L62 22 H54 V34 H46 V22 H38Z" fill="url(#${h})"/>${hl(36,52,4,8)}`)},
  bird:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#9ED9FF','#6FB8F0')}</defs><rect x="4" y="4" width="92" height="92" rx="18" fill="#EAF7FF"/><path d="M20 56 Q36 30 54 50 Q64 26 84 36 Q68 44 62 60 Q50 74 34 66Z" fill="url(#${g})"/><circle cx="58" cy="52" r="10" fill="#9ED9FF"/><circle cx="62" cy="50" r="2.4" fill="#3A2A3A"/><circle cx="62.8" cy="49.2" r=".9" fill="#fff"/><path d="M68 52 l9 2 l-9 3Z" fill="#FFB33A"/>${[[20,24],[34,16]].map(([x,y])=>`<path d="M${x} ${y} q4 -4 8 0 q4 -4 8 0" stroke="#B8C8E0" stroke-width="2" fill="none"/>`).join('')}`)},
  black:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#5A5A6A','#2A2A36')}</defs><rect x="22" y="30" width="56" height="62" rx="12" fill="url(#${g})"/><rect x="18" y="20" width="64" height="16" rx="6" fill="#FFB0D8"/><path d="M60 30 Q66 50 58 60 Q54 54 56 44Z" fill="#3A3A48"/><path d="M8 92 Q30 78 52 88 T92 84" stroke="#2A2A36" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="32" y="52" width="36" height="18" rx="6" fill="#FFFFFF" opacity=".9"/><circle cx="50" cy="61" r="6" fill="#2A2A36"/>${hl(30,44,3,8)}`)},
  tall:()=>art9('giraffe',()=>anSafe('giraffe')),
  island:()=>{const g=uid(),h=uid();return SV('0 0 100 100',`<defs>${lg(g,'#7FD0FA','#2F7FD8')}${lg(h,'#FFE6A8','#F2C470')}</defs><rect x="4" y="4" width="92" height="92" rx="18" fill="url(#${g})"/><ellipse cx="50" cy="70" rx="32" ry="12" fill="url(#${h})"/><path d="M50 70 Q52 46 46 34" stroke="#9A6A40" stroke-width="5" fill="none"/><path d="M46 34 q-18 -4 -24 8 q12 -6 24 -8 q-4 -14 12 -16 q-6 8 -12 16 q16 -6 24 4 q-14 -4 -24 -4Z" fill="#6CC562"/>${hl(30,20,3,8)}`)},
  cont:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#7FD0FA','#3E93E0')}</defs><rect x="4" y="4" width="92" height="92" rx="18" fill="url(#${g})"/><path d="M22 34 Q30 18 52 22 Q70 20 76 34 Q86 44 74 54 Q62 70 54 82 Q46 70 38 64 Q20 56 22 34Z" fill="#F7C873"/><path d="M60 30 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1Z" fill="#FF8FB8"/>${hl(30,40,3,7)}`)}
 },
 // 降落地點（land9）：每一塊 100×100
 spot:k=>{if(B5())return BOARD5.spot(k);const g=uid(),h=uid();const B={
  desert:`<defs>${lg(g,'#FFE6A8','#F7C25E')}</defs><rect width="100" height="100" fill="url(#${g})"/><path d="M0 70 Q30 54 60 68 T100 64 V100 H0Z" fill="#E8A63E"/><path d="M70 74 V52 a5 5 0 0 1 10 0 V74Z M70 62 H64 V56 a3 3 0 0 1 6 0Z" fill="#6CC562"/>`,
  grass:`<defs>${lg(g,'#D8F4B8','#9ED27A')}</defs><rect width="100" height="100" fill="url(#${g})"/><path d="M70 70 V50 M70 54 L62 46 M70 52 L78 44" stroke="#9A6A40" stroke-width="3" stroke-linecap="round"/><ellipse cx="70" cy="44" rx="18" ry="6" fill="#6CB55A"/>${[12,30,46].map(x=>`<path d="M${x} 86 l3 -9 l3 9 l3 -7 l2 7" stroke="#6CAA44" stroke-width="2" fill="none"/>`).join('')}`,
  rain:`<defs>${lg(g,'#5FB888','#2E7A52')}</defs><rect width="100" height="100" fill="url(#${g})"/>${[[18,40,20],[52,34,22],[86,42,20]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3E9A68"/>`).join('')}${[[20,12],[60,8],[80,18]].map(([x,y])=>`<path d="M${x} ${y} q-3 5 0 7 q3 -2 0 -7Z" fill="#BFE9FF"/>`).join('')}`,
  ice:`<defs>${lg(g,'#E8F6FF','#FFFFFF')}</defs><rect width="100" height="100" fill="url(#${g})"/><path d="M0 64 L24 44 L44 60 L70 36 L100 58 V100 H0Z" fill="#FFFFFF"/><path d="M70 36 L76 48 L66 50Z" fill="#B8DDF5"/><rect y="82" width="100" height="18" fill="#BFE6FA"/>`,
  lake:`<defs>${lg(g,'#C8F0B0','#8CC85A')}${lg(h,'#9FE0FF','#3E9EE8')}</defs><rect width="100" height="100" fill="url(#${g})"/><ellipse cx="50" cy="66" rx="38" ry="18" fill="url(#${h})"/><path d="M30 64 q6 -4 12 0 M56 70 q6 -4 12 0" stroke="#fff" stroke-width="2" fill="none"/><circle cx="16" cy="40" r="10" fill="#6CB55A"/><circle cx="86" cy="36" r="12" fill="#6CB55A"/>`,
  sea:`<defs>${lg(g,'#7FD0FA','#2F7FD8')}</defs><rect width="100" height="100" fill="url(#${g})"/>${[30,52,74].map(y=>`<path d="M6 ${y} q8 -6 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>`).join('')}`,
  tw:`<defs>${lg(g,'#7FD0FA','#2F7FD8')}</defs><rect width="100" height="100" fill="url(#${g})"/><g transform="translate(50 58) rotate(14) scale(1.6 1.6)"><path d="M-6 -24 Q4 -26 7 -14 Q9 0 4 14 Q0 24 -6 20 Q-10 8 -9 -6 Q-10 -18 -6 -24Z" fill="#8FE08A"/><path d="M-1 -14 L2 -2 L-2 8" stroke="#5DB45A" stroke-width="3" fill="none" stroke-linecap="round"/></g>${star(70,30,7,'#FFE27A')}`,
  snow:`<defs>${lg(g,'#CFEFFF','#EAF8FF')}${lg(h,'#8FC98A','#5E9E68')}</defs><rect width="100" height="100" fill="url(#${g})"/><path d="M0 100 L50 20 L100 100Z" fill="url(#${h})"/><path d="M50 20 L38 40 L46 36 L50 42 L55 36 L62 40Z" fill="#FFFFFF"/>`
 };return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${B[k]||B.grass}</svg>`}
};
const anArt=k=>k==='camel'?art9('camel',A9.camel):k==='lizard'?art9('lizard',A9.lizard):k==='zebra'?art9('zebra',()=>anSafe('giraffe')):anSafe(k)||art9(k,()=>ic('⭐'));
/* ---------- 1. 轉轉地球 spin9 ---------- */
Object.assign(T,/*T9*/{
 SP_DAY:'轉一轉地球，讓台灣轉到太陽照得到的那一邊，變成白天！',SP_NIGHT:'轉一轉地球，讓台灣轉到太陽照不到的那一邊，變成晚上！',SP_OTHER:'先把台灣轉到白天！',
 SP_HOW:'用手指左右滑一滑地球，地球就會轉。',SP_OKD:'台灣變白天了！對著太陽的那一面，就是白天。',SP_OKN:'台灣變晚上了！背對太陽的那一面，就是晚上。',
 SP_WHY:'太陽沒有下山去睡覺，是地球轉過去了。',SP_WD:'這一邊是晚上喔，要轉到太陽照得到的那一邊。',SP_WN:'這一邊太陽照得到，是白天喔，要轉到暗暗的那一邊。',
 SP_BACK:'台灣跑到地球後面去了，轉回來看看。',SP_O2:'台灣是白天的時候，地球的另一邊呢？按一下，走到地球後面看看。',SP_GO:'走到地球後面看看',
 SP_O3:'這是地球的另一邊，有南美洲。南美洲現在是白天，還是晚上？',SP_OOK:'是晚上！台灣是白天的時候，地球另一邊的小朋友正在睡覺。',SP_OW:'看看南美洲，太陽照得到嗎？',
 SP_SUN:'太陽好亮，不可以直接用眼睛看太陽喔！',W_DAY:'白天',W_NIGHT:'晚上'
}/*/T9*/);
const TWLL=[121,23.7],SALL=[-60,-14];
function bSpin(play,sp){begin();let a=ARG('spin9');if(a==='tw')a='tw_day';if(!['tw_day','tw_night','other'].includes(a))a=pick(S.diff==='hard'?['tw_day','tw_night','other']:['tw_day','tw_night']);
 if(a==='other'&&S.diff!=='hard')a='tw_day';const want=a==='tw_night'?'night':'day';S.last=a;
 const thr=byD(.02,.15,.15);const l00=want==='day'?TWLL[0]-42:TWLL[0]+42;
 P(want==='day'?(a==='other'?'先把<b class="kw">台灣</b>轉到<b class="kw">白天</b>':'把<b class="kw">台灣</b>轉到<b class="kw">白天</b>'):'把<b class="kw">台灣</b>轉到<b class="kw">晚上</b>',[a==='other'?T.SP_OTHER:want==='day'?T.SP_DAY:T.SP_NIGHT,_(),S.__sp9?'':T.SP_HOW],sp);S.__sp9=1;
 play.innerHTML=`<div class="s9spin${land()?' land':''}"><div class="s9sun" aria-label="太陽">${A9.sun()}</div><div class="s9gw"></div><div class="s9side"><div class="s9arr"><button class="s9rb" data-d="-1" aria-label="往左轉">◀</button><button class="s9rb" data-d="1" aria-label="往右轉">▶</button></div><div class="s9pick"></div></div></div>`;
 const gw=$('.s9gw',play),sun=$('.s9sun',play),side=$('.s9side',play);let step=1,done=false,lj=l00;
 const G=mkGlobe(gw,{lon:l00,onEnd:mv=>{if(mv)judge()},canDrag:()=>step===1&&!done});
 const arrow=S.diff==='easy'?G.mark('tw',TWLL[0],TWLL[1],`<g class="s9pt"><circle r="15" fill="none" stroke="#FFE27A" stroke-width="3.4" stroke-dasharray="5 4"/></g>`):G.mark('tw',TWLL[0],TWLL[1],`<circle r="14" fill="none" stroke="#FFE27A" stroke-width="2.4" opacity=".8"/>`);
 const zone=()=>{const [x,,z]=G.xyz(...TWLL);if(z<.08)return 'back';return x<-thr?'day':x>thr?'night':'mid'};
 const judge=()=>{if(done||S.lock||step!==1)return;const zn=zone();
  if(zn===want){done=true;const ok=want==='day'?T.SP_OKD:T.SP_OKN;okMark(gw);if(a==='other'){tone(880,0,.14,'triangle',.08);SAY([ok]);step=2;G.spinTo(TWLL[0]+45,400);later(stepTwo,1600);return}OK(gw,[ok,_(),T.SP_WHY]);return}
  const dl=Math.abs(((G.lon()-lj)%360+540)%360-180);lj=G.lon();
  if(zn==='mid')return;
  if(zn==='back'){PS(T.SP_BACK);return}
  if(dl<25)return;   // 只是輕輕摸一下，不算錯
  W(gw);G.spinTo(l00,500).then(()=>{lj=l00})};
 $$('.s9rb',play).forEach(b=>b.onclick=()=>{if(done||S.lock||step!==1)return;G.spinTo(G.lon()+(+b.dataset.d)*-32,420).then(judge)});
 sun.onclick=()=>PS(T.SP_SUN);
 function stepTwo(){if(!play.isConnected)return;P('台灣是白天的時候，<b class="kw">另一邊</b>呢？',[T.SP_O2],true);
  $('.s9pick',play).innerHTML=`<button class="s9okb s9go">${T.SP_GO} ↻</button>`;$('.s9go',play).onclick=goBack}
 let back=null;
 function goBack(){if(step!==2)return;step=3;$('.s9pick',play).innerHTML='';gw.innerHTML='';sun.classList.add('r');play.querySelector('.s9spin').classList.add('back');
  back=mkGlobe(gw,{lon:TWLL[0]+45+180,tilt:14,drag:false,cls:'flip'});back.mark('sa',SALL[0],SALL[1],`<circle r="18" fill="none" stroke="#FFE27A" stroke-width="3" stroke-dasharray="5 4"/>`);
  P('南美洲現在是<b class="kw">白天</b>還是<b class="kw">晚上</b>？',[T.SP_O3],true);
  $('.s9pick',play).innerHTML=`<div class="s9dn"><button class="s9dc" data-v="day">${A9.sun()}<b>${T.W_DAY}</b></button><button class="s9dc" data-v="night">${A9.moon()}<b>${T.W_NIGHT}</b></button></div>`;
  $$('.s9dc',play).forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.v!=='night'){W(b);return}okMark(b);OK(b,[T.SP_OOK])})}
 S.hint=m=>{if(step===3){if(m===1)PS(T.SP_OW);else{PS(OLD.glow);glow($('.s9dc[data-v="night"]',play))}return}
  if(m===1)PS(want==='day'?T.SP_WD:T.SP_WN);else{PS(OLD.glow);glow(want==='day'?sun:gw);glow($(`.s9rb[data-d="${want==='day'?-1:1}"]`,play))}};
 S.__auto=async()=>{if(step===1){await G.spinTo(want==='day'?TWLL[0]+45:TWLL[0]-45,60);judge()}
  for(let i=0;i<40&&step===2;i++)await new Promise(r=>setTimeout(r,80));if(step===2)goBack();if(step===3){const b=$('.s9dc[data-v="night"]',play);if(b)b.click()}};
 window.__s9g=G}

/* ---------- 2. 地圖找一找 find9 ---------- */
Object.assign(T,/*T9*/{
 FD_I:'把熱氣球拖到題目說的地方，也可以直接點地圖。',
 FQ_tw:'台灣在哪裡？',FQ_pa:'最大的海，太平洋在哪裡？',FQ_an:'最冷的洲，南極洲在哪裡？',FQ_as:'最大的洲，亞洲在哪裡？',FQ_eu:'歐洲在哪裡？',FQ_af:'非洲在哪裡？',FQ_na:'北美洲在哪裡？',FQ_sa:'南美洲在哪裡？',FQ_oc:'大洋洲在哪裡？',
 FQ_at:'大西洋在哪裡？',FQ_io:'印度洋在哪裡？',FQ_ar:'北極海在哪裡？',FQ_so:'南冰洋在哪裡？',
 FH_tw:'我們的家在哪裡？它是亞洲旁邊的一座島。',FH_pa:'台灣旁邊，最大的海在哪裡？',FH_an:'最冷的洲在哪裡？',FH_as:'最大的洲在哪裡？',
 NM_tw:'這是台灣。',NM_as:'這是亞洲。',NM_eu:'這是歐洲。',NM_af:'這是非洲。',NM_na:'這是北美洲。',NM_sa:'這是南美洲。',NM_oc:'這是大洋洲。',NM_an:'這是南極洲。',
 NM_pa:'這是太平洋。',NM_at:'這是大西洋。',NM_io:'這是印度洋。',NM_ar:'這是北極海。',NM_so:'這是南冰洋。',FD_AG:'再找找看！',
 FO_tw:'找到台灣了！台灣在亞洲，是一座島，旁邊就是最大的太平洋。',FO_pa:'這是太平洋，地球上最大的海！',FO_an:'南極洲最冷，到處都是冰，也沒有國家。',FO_as:'亞洲是最大的洲，台灣就在亞洲旁邊。',
 FI_tw:'台灣是一座小小的島，旁邊有一顆小星星。',FI_pa:'太平洋是最大的一片藍色的海，在地圖的中間。',FI_an:'南極洲在地圖的最下面，白白的。',FI_as:'亞洲是最大的一塊陸地。',FI_x:'慢慢看，找一找題目說的地方。'
}/*/T9*/);
const FD_ALL=['tw','pa','an','as','eu','af','na','sa','oc','at','io','ar','so'];
const nameOf=k=>k==='tw'?'台灣':CONT9[k]?CONT9[k].n:OCN9[k]?OCN9[k].n:k;
function findPool(){const c=CH();if(c<=51)return ['tw','pa'];if(c===52)return S.diff==='easy'?['tw','pa','an','as']:FD_ALL;return S.diff==='easy'?['tw','pa','as','an']:['tw','pa','an','as','af','sa','oc','eu','na']}
function bFind(play,sp){begin();let list=ARGS('find9',k=>FD_ALL.includes(k));if(!list.length)list=findPool();const t=pickNot(list,S.last);S.last=t;
 const hard=S.diff==='hard',desc=hard&&T['FH_'+t];const q=desc?T['FH_'+t]:T['FQ_'+t];
 const FHD={tw:'我們的<b class="kw">家</b>在哪裡？',pa:'台灣旁邊<b class="kw">最大的海</b>？',an:'<b class="kw">最冷的洲</b>在哪裡？',as:'<b class="kw">最大的洲</b>在哪裡？'};
 P(desc?FHD[t]:`<b class="kw">${nameOf(t)}</b>在哪裡？`,[q,_(),S.__fd9?'':T.FD_I],sp);S.__fd9=1;
 play.innerHTML=`<div class="s9find${land()?' land':''}"><div class="s9mapw">${mapSVG({oceans:S.diff==='easy'&&!OCN9[t]?false:false})}</div><div class="s9tray"><div class="s9bal" aria-label="熱氣球">${A9.balloon(true)}</div></div></div>`;
 const mw=$('.s9mapw',play),svg=$('svg',mw),bal=$('.s9bal',play);let done=false;
 const pickAt=(x,y)=>mapPick(svg,x,y,Math.max(22,svg.getBoundingClientRect().width*.04));
 const hiOver=k=>{$$('.s9ct',svg).forEach(p=>p.classList.toggle('s9hv',p.dataset.k===k))};
 const choose=(k,x,y)=>{if(done||S.lock||!k)return;hiOver(null);
  if(k!==t){W(mw);SAY([T['NM_'+k],_(),T.FD_AG]);flash(k);return}
  done=true;flash(k,true);okMark(mw);OK(mw,[T['FO_'+t]||T['NM_'+t]])};
 const flash=(k,keep)=>{try{if(CONT9[k]){const p=$(`.s9ct[data-k="${k}"]`,svg);if(p){p.classList.remove('s9fl');void p.getBBox();p.classList.add(keep?'s9got':'s9fl')}return}
  const xy=k==='tw'?{x:MX(TWC[0]),y:MY(TWC[1])}:OCN9[k]?{x:OCN9[k].mx,y:MY(OCN9[k].lat)}:null;if(!xy)return;
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','s9lab'+(keep?' keep':''));g.innerHTML=`<rect x="${xy.x-24}" y="${xy.y-17}" width="48" height="13" rx="6" fill="#fff" opacity=".92"/><text x="${xy.x}" y="${xy.y-7.5}" text-anchor="middle">${nameOf(k)}</text>`;svg.appendChild(g);if(!keep)setTimeout(()=>g.remove(),1800)}catch(e){}};
 drag9(bal,{hit:(x,y)=>{const r=svg.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?svg:null},onDrop:(t0,x,y)=>choose(pickAt(x,y),x,y),
  onMove:(x,y)=>{const r=svg.getBoundingClientRect();hiOver(x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?pickAt(x,y):null)},onTap:()=>PS(T.FD_I)});
 svg.addEventListener('click',e=>choose(pickAt(e.clientX,e.clientY),e.clientX,e.clientY));
 S.hint=m=>{if(m===1)PS(T['FI_'+t]||T.FI_x);else{PS(OLD.glow);flashHint()}};
 const flashHint=()=>{try{const xy=mapXY(svg,t);const r=mw.getBoundingClientRect();const d=document.createElement('i');d.className='s9ring';d.style.left=(xy.x-r.left)+'px';d.style.top=(xy.y-r.top)+'px';mw.appendChild(d);setTimeout(()=>d.remove(),3600)}catch(e){}};
 S.__auto=()=>{const xy=mapXY(svg,t);if(xy)choose(pickAt(xy.x,xy.y)===t?t:t)};
 window.__s9find={svg,t,pickAt,mapXY:k=>mapXY(svg,k)}}
/* ---------- 3. 送動物回家 home9 ---------- */
Object.assign(T,/*T9*/{
 HM_I:'這些動物迷路了！把每一隻動物送回牠的家。',HZ_desert:'沙漠',HZ_grass:'草原',HZ_rain:'雨林',HZ_ice:'冰原',HZ_north:'北邊的北極',HZ_south:'南邊的南極',
 HA_camel:'駱駝回到沙漠了！駱駝很會存水，不怕熱。',HA_lizard:'蜥蜴回到沙漠了！',HA_giraffe:'長頸鹿回到草原了！',HA_lion:'獅子回到草原了！',HA_elephant:'大象回到草原了！',
 HA_sloth:'樹懶回到雨林了！雨林天天下雨，又濕又熱。',HA_monkey:'猴子回到雨林了！',HA_frog:'青蛙回到雨林了！',HA_polarbear:'北極熊回到冰原了！',HA_penguin:'企鵝回到冰原了！',HA_seal:'海豹回到冰原了！',
 HA_polarbearN:'北極熊住在北邊的北極！',HA_penguinS:'企鵝住在南邊的南極！',
 HM_DONE:'大家都回家了！',HM_DONEC:'北極熊住北邊，企鵝住南邊，牠們不會碰面喔！',HM_W:'這裡不是牠的家喔。',
 HH_desert:'牠的家很熱、很少下雨。',HH_grass:'牠的家有好多草，又寬又大。',HH_rain:'牠的家天天下雨，樹好多好多。',HH_ice:'牠的家很冷，到處都是冰。',HH_north:'北極熊住在地球的北邊。',HH_south:'企鵝住在地球的南邊。'
}/*/T9*/);
const HOME={a:[['camel','desert'],['giraffe','grass'],['sloth','rain'],['polarbear','ice']],b:[['lizard','desert'],['lion','grass'],['monkey','rain'],['penguin','ice']],
 c:[['camel','desert'],['giraffe','grass'],['sloth','rain'],['polarbear','north'],['penguin','south']]};
Object.assign(T,/*T9*/{AN_camel:'駱駝',AN_lizard:'蜥蜴',AN_giraffe:'長頸鹿',AN_lion:'獅子',AN_elephant:'大象',AN_sloth:'樹懶',AN_monkey:'猴子',AN_frog:'青蛙',AN_polarbear:'北極熊',AN_penguin:'企鵝',AN_seal:'海豹'}/*/T9*/);
const ANN={};['camel','lizard','giraffe','lion','elephant','sloth','monkey','frog','polarbear','penguin','seal'].forEach(k=>ANN[k]=T['AN_'+k]);
function bHome(play,sp){begin();let a=ARG('home9');if(!HOME[a])a=S.diff==='hard'?pick(['c','a','b']):pick(['a','b']);if(a==='c'&&S.diff!=='hard')a='a';S.last=a;
 let pairs=HOME[a].slice();
 if(S.diff==='easy'){const two=pick([['desert','ice'],['rain','ice'],['desert','rain'],['grass','ice']]);pairs=pairs.filter(p=>two.includes(p[1]))}
 if(S.diff==='hard'&&a!=='c'){const ex=a==='a'?[['lion','grass'],['monkey','rain']]:[['camel','desert'],['seal','ice']];pairs=pairs.concat(ex)}
 const zones=a==='c'?['desert','grass','rain','ice']:[...new Set(HOME[a].filter(p=>pairs.some(q=>q[1]===p[1])).map(p=>p[1]))];
 P('把動物送回<b class="kw">牠的家</b>',[T.HM_I],sp);
 const zHTML=z=>z==='ice'&&a==='c'?`<div class="s9zone ice split"><div class="s9zbg">${A9.hab('ice')}</div><button class="s9zt" data-z="north" aria-label="北極"><b>北極</b><span class="s9zin"></span></button><button class="s9zt" data-z="south" aria-label="南極"><b>南極</b><span class="s9zin"></span></button></div>`
  :`<button class="s9zone s9zt ${z}" data-z="${z}" aria-label="${T['HZ_'+z]}"><span class="s9zbg">${A9.hab(z)}</span><b>${T['HZ_'+z]}</b><span class="s9zin"></span></button>`;
 play.innerHTML=`<div class="s9home n${zones.length}${land()?' land':''}"><div class="s9zones">${zones.map(zHTML).join('')}</div><div class="s9lost">${shuffle(pairs).map(([k])=>`<button class="s9an" data-k="${k}" aria-label="${ANN[k]}">${anArt(k)}</button>`).join('')}</div></div>`;
 const tg=()=>$$('.s9zt',play),cards=$$('.s9an',play);let sel=null,left=pairs.length;
 const homeOf=k=>pairs.find(p=>p[0]===k)[1];
 const place=(c,zEl)=>{if(S.lock||c.disabled)return;const z=zEl.dataset.z,k=c.dataset.k;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));
  if(homeOf(k)!==z){W(c);SAY([T.HM_W]);S.__lastK=k;return}
  c.disabled=true;c.classList.remove('s9sel');putIn(c,$('.s9zin',zEl));tone(760,0,.12,'triangle',.08);left--;
  const line=a==='c'&&(k==='polarbear'||k==='penguin')?T['HA_'+k+(k==='polarbear'?'N':'S')]:T['HA_'+k];
  if(!left){okMark($('.s9zones',play));OK($('.s9zones',play),[line,_(),a==='c'?T.HM_DONEC:T.HM_DONE]);return}SAY([line])};
 cards.forEach(c=>drag9(c,{targets:tg,onDrop:z=>place(c,z),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([ANN[c.dataset.k]])},canStart:()=>!c.disabled}));
 tg().forEach(z=>z.addEventListener('click',e=>{if(sel&&!sel.disabled){e.stopPropagation();place(sel,z)}}));
 S.hint=m=>{const c=cards.find(x=>!x.disabled&&x.dataset.k===S.__lastK)||cards.find(x=>!x.disabled);if(!c)return;const z=homeOf(c.dataset.k);if(m===1)PS(T['HH_'+z]);else{PS(OLD.glow);glow(c);glow(tg().find(x=>x.dataset.z===z))}};
 S.__auto=()=>{cards.forEach(c=>{if(!c.disabled&&!S.lock)place(c,tg().find(x=>x.dataset.z===homeOf(c.dataset.k)))})}}

/* ---------- 4. 月份排排站 month9 ---------- */
Object.assign(T,/*T9*/{
 MO_I:'月份排排站！把月份卡放進空空的格子。',MO_OK:'排好了！一年有十二個月。',MO_OKE:'排好了！',MO_H1:'看看前面和後面是幾月，中間就是它！',MO_W:'不是這一格喔。',
 M1:'一月',M2:'二月',M3:'三月',M4:'四月',M5:'五月',M6:'六月',M7:'七月',M8:'八月',M9:'九月',M10:'十月',M11:'十一月',M12:'十二月',
 SE_I:'把月份卡放進對的季節籃子！',SE_IC:'看顏色，放進一樣顏色的籃子！',SN_spring:'春天',SN_summer:'夏天',SN_autumn:'秋天',SN_winter:'冬天',
 SE_OK:'春天是三、四、五月，夏天是六、七、八月，秋天是九、十、十一月，冬天是十二、一、二月。',SE_OKE:'放好了！每一個季節都有三個月。',SE_H1:'看看卡片的顏色，跟哪一個籃子一樣呢？',
 MS_1:'一月是冬天。',MS_2:'二月是冬天。',MS_3:'三月是春天。',MS_4:'四月是春天。',MS_5:'五月是春天。',MS_6:'六月是夏天。',MS_7:'七月是夏天。',MS_8:'八月是夏天。',MS_9:'九月是秋天。',MS_10:'十月是秋天。',MS_11:'十一月是秋天。',MS_12:'十二月是冬天。'
}/*/T9*/);
const SEA=m=>m>=3&&m<=5?'spring':m>=6&&m<=8?'summer':m>=9&&m<=11?'autumn':'winter';
const SEAC={spring:['#FFD0E4','#FF9FC8'],summer:['#FFF0A8','#FFD24D'],autumn:['#FFD8B0','#FFA868'],winter:['#D8F0FF','#8CCBF5']};
const mCard=(m,col)=>{const g=uid();const c=col?SEAC[SEA(m)]:['#FFFFFF','#EDE6FF'];return `<svg viewBox="0 0 80 84" aria-hidden="true"><defs>${lg(g,c[0],c[1])}</defs><rect x="3" y="8" width="74" height="72" rx="12" fill="url(#${g})"/><rect x="3" y="8" width="74" height="18" rx="9" fill="${col?c[1]:'#B99CFF'}"/><circle cx="22" cy="10" r="4" fill="#9A8AC0"/><circle cx="58" cy="10" r="4" fill="#9A8AC0"/>
 <text x="40" y="66" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="${m>9?30:36}" fill="#4A2A7A">${m}</text><text x="${m>9?66:60}" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="#6A4A9A">月</text>${hl(14,34,2.4,6)}</svg>`};
function bMonth(play,sp){begin();let a=ARG('month9');if(!['order','season','cal','bday'].includes(a))a=pickNot(['order','season'],S.last);S.last=a;
 if(a==='cal')return bCal(play,sp);if(a==='bday')return bBday(play,sp);
 if(a==='order'){const N=byD(6,12,12),k=byD(2,3,5);const blanks=shuffle(Array.from({length:N},(_,i)=>i+1)).slice(0,k);
  P('<b class="kw">月份</b>排排站',[T.MO_I],sp);
  play.innerHTML=`<div class="s9mon${land()?' land':''}"><div class="s9cal n${N}">${Array.from({length:N},(_,i)=>i+1).map(m=>blanks.includes(m)?`<button class="s9ms" data-m="${m}" aria-label="空格"></button>`:`<div class="s9ms fix">${mCard(m,S.diff!=='hard')}</div>`).join('')}</div>
   <div class="s9mtray">${shuffle(blanks).map(m=>`<button class="s9mc" data-m="${m}" aria-label="${T['M'+m]}">${mCard(m,S.diff!=='hard')}</button>`).join('')}</div></div>`;
  const slots=$$('button.s9ms',play),cards=$$('.s9mc',play);let sel=null,left=k;
  const put=(c,s)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.m!==s.dataset.m){W(c);SAY([T['M'+c.dataset.m],_(),T.MO_W]);return}
   c.disabled=true;s.innerHTML='';putIn(c,s);s.classList.add('on');tone(700+left*30,0,.12,'triangle',.08);left--;if(!left){okMark($('.s9cal',play));OK($('.s9cal',play),[N===12?T.MO_OK:T.MO_OKE]);return}SAY([T['M'+c.dataset.m]])};
  cards.forEach(c=>drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([T['M'+c.dataset.m]])},canStart:()=>!c.disabled}));
  slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
  S.hint=m=>{const c=cards.find(x=>!x.disabled);if(!c)return;if(m===1)PS(T.MO_H1);else{PS(OLD.glow);glow(c);glow(slots.find(s=>s.dataset.m===c.dataset.m))}};
  S.__auto=()=>cards.forEach(c=>{if(!c.disabled&&!S.lock)put(c,slots.find(s=>s.dataset.m===c.dataset.m))});return}
 // season
 const col=S.diff!=='hard';const n=byD(4,8,8);let ms=[];const per={spring:[3,4,5],summer:[6,7,8],autumn:[9,10,11],winter:[12,1,2]};
 Object.values(per).forEach(l=>ms.push(...shuffle(l).slice(0,n/4)));ms=shuffle(ms);
 P('把月份放進<b class="kw">季節</b>籃子',[T.SE_I,...(col?[_(),T.SE_IC]:[])],sp);
 play.innerHTML=`<div class="s9sea${land()?' land':''}"><div class="s9bsk">${['spring','summer','autumn','winter'].map(s=>`<button class="s9bk ${col?s:''}" data-s="${s}" aria-label="${T['SN_'+s]}"><span class="s9bi">${A9.season(s)}</span><b>${T['SN_'+s]}</b><span class="s9zin"></span></button>`).join('')}</div>
  <div class="s9mtray">${ms.map(m=>`<button class="s9mc" data-m="${m}" aria-label="${T['M'+m]}">${mCard(m,col)}</button>`).join('')}</div></div>`;
 const bk=$$('.s9bk',play),cards=$$('.s9mc',play);let sel=null,left=ms.length;
 const put=(c,b)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));const m=+c.dataset.m;if(SEA(m)!==b.dataset.s){W(c);SAY([T['MS_'+m]]);S.__lastM=m;return}
  c.disabled=true;putIn(c,$('.s9zin',b));tone(700,0,.12,'triangle',.08);left--;if(!left){okMark($('.s9bsk',play));OK($('.s9bsk',play),[S.diff==='easy'?T.SE_OKE:T.SE_OK]);return}SAY([T['M'+m],{pause:120},T['SN_'+SEA(m)]])};
 cards.forEach(c=>drag9(c,{targets:()=>bk,onDrop:b=>put(c,b),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([T['M'+c.dataset.m]])},canStart:()=>!c.disabled}));
 bk.forEach(b=>b.onclick=()=>{if(sel)put(sel,b)});
 S.hint=m=>{const c=cards.find(x=>!x.disabled&&+x.dataset.m===S.__lastM)||cards.find(x=>!x.disabled);if(!c)return;if(m===1)PS(col?T.SE_H1:T['MS_'+c.dataset.m]);else{PS(OLD.glow);glow(c);glow(bk.find(b=>b.dataset.s===SEA(+c.dataset.m)))}};
 S.__auto=()=>cards.forEach(c=>{if(!c.disabled&&!S.lock)put(c,bk.find(b=>b.dataset.s===SEA(+c.dataset.m)))})}

/* month9:cal 看月曆「今天幾月幾日」、month9:bday 生日在幾月 */
Object.assign(T,/*T9*/{
 CA_I:'看月曆，圈起來的是今天。今天是幾月幾日？把數字卡放進空格。',CA_IE:'看月曆，圈起來的是今天。今天是幾日？把數字卡放進空格。',CA_OK:'對了！你會看月曆了！',CA_H1:'月份寫在月曆最上面，圈起來的那一格是今天。',CA_W:'不是這個數字喔。',
 BD_I:'把生日蛋糕，放到生日的那一個月！',BD_OK:'生日快樂！每個人的生日，在不同的月份。',BD_H1:'看月份卡上的數字，找一樣的那一張。',BD_HH:'先找到那個月，再往後走一個月。',
 BD_1:'小熊的生日在一月！',BD_2:'小熊的生日在二月！',BD_3:'小熊的生日在三月！',BD_4:'小熊的生日在四月！',BD_5:'小熊的生日在五月！',BD_6:'小熊的生日在六月！',
 BD_7:'小熊的生日在七月！',BD_8:'小熊的生日在八月！',BD_9:'小熊的生日在九月！',BD_10:'小熊的生日在十月！',BD_11:'小熊的生日在十一月！',BD_12:'小熊的生日在十二月！',
 BN_1:'小熊的生日，在一月的下一個月！',BN_2:'小熊的生日，在二月的下一個月！',BN_3:'小熊的生日，在三月的下一個月！',BN_4:'小熊的生日，在四月的下一個月！',BN_5:'小熊的生日，在五月的下一個月！',BN_6:'小熊的生日，在六月的下一個月！',
 BN_7:'小熊的生日，在七月的下一個月！',BN_8:'小熊的生日，在八月的下一個月！',BN_9:'小熊的生日，在九月的下一個月！',BN_10:'小熊的生日，在十月的下一個月！',BN_11:'小熊的生日，在十一月的下一個月！'
}/*/T9*/);
const cake=()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#FFE6F0','#FFB0CF')}</defs><rect x="18" y="44" width="64" height="40" rx="10" fill="url(#${g})"/><path d="M18 56 q8 8 16 0 t16 0 t16 0 t16 0" fill="#fff"/><rect x="47" y="24" width="6" height="20" rx="3" fill="#B99CFF"/><path d="M50 12 q6 7 0 12 q-6 -5 0 -12Z" fill="#FFB33A"/>${hl(30,62,3,7)}`)};
function bCal(play,sp){const M=rand(1,12),days=[31,28,31,30,31,30,31,31,30,31,30,31][M-1],D=rand(1,days);const easy=S.diff==='easy';
 const lead=(new Date(2026,M-1,1)).getDay();
 const nm=k=>shuffle([...new Set([k,...shuffle([k+1,k-1,k+2,k+10,k-10].filter(x=>x>=1&&x<=(k===M?12:days)))].slice(0,byD(2,3,4)))]);
 const mOpts=easy?[]:nm(M),dOpts=nm(D);
 P('今天是<b class="kw">幾月幾日</b>？',[easy?T.CA_IE:T.CA_I],sp);
 play.innerHTML=`<div class="s9calq${land()?' land':''}"><div class="s9cpage"><div class="s9ch"><b>${M}</b>月</div><div class="s9cg">${['日','一','二','三','四','五','六'].map(x=>`<i class="h">${x}</i>`).join('')}${Array.from({length:lead},()=>'<i></i>').join('')}${Array.from({length:days},(_,i)=>`<i class="${i+1===D?'td':''}">${i+1}</i>`).join('')}</div></div>
  <div class="s9cside2"><div class="s9sent">今天是 <button class="s9blank${easy?' on':''}" data-w="m">${easy?M:''}</button> 月 <button class="s9blank" data-w="d"></button> 日</div>
  <div class="s9ncards">${mOpts.map(v=>`<button class="s9nc m" data-w="m" data-v="${v}">${v}</button>`).join('')}${dOpts.map(v=>`<button class="s9nc d" data-w="d" data-v="${v}">${v}</button>`).join('')}</div></div></div>`;
 const bl=$$('.s9blank',play),cs=$$('.s9nc',play);let sel=null;const need=easy?1:2;let got=0;
 const put=(c,b)=>{if(S.lock||c.disabled)return;sel=null;cs.forEach(x=>x.classList.remove('s9sel'));const ok=c.dataset.w===b.dataset.w&&+c.dataset.v===(b.dataset.w==='m'?M:D);if(!ok||b.classList.contains('on')){W(c);return}
  c.disabled=true;c.classList.add('gone9');b.textContent=c.dataset.v;b.classList.add('on');got++;tone(700,0,.12,'triangle',.08);if(got>=need){okMark($('.s9sent',play));OK($('.s9sent',play),[T.CA_OK])}};
 cs.forEach(c=>drag9(c,{targets:()=>bl.filter(b=>!b.classList.contains('on')),onDrop:b=>put(c,b),onTap:()=>{if(c.disabled)return;cs.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel')},canStart:()=>!c.disabled}));
 bl.forEach(b=>b.onclick=()=>{if(sel)put(sel,b)});
 S.hint=m=>{if(m===1)PS(T.CA_H1);else{PS(OLD.glow);const b=bl.find(x=>!x.classList.contains('on'));if(b){glow(b);glow(cs.find(c=>c.dataset.w===b.dataset.w&&+c.dataset.v===(b.dataset.w==='m'?M:D)))}}};
 S.__auto=()=>bl.forEach(b=>{if(b.classList.contains('on'))return;const c=cs.find(c=>c.dataset.w===b.dataset.w&&+c.dataset.v===(b.dataset.w==='m'?M:D));if(c)put(c,b)})}
function bBday(play,sp){const hard=S.diff==='hard';let base=rand(1,hard?11:12);const ans=hard?base+1:base;const N=byD(6,12,12);
 const shown=N===12?Array.from({length:12},(_,i)=>i+1):(()=>{const st=Math.max(1,Math.min(7,ans-rand(0,5)));return Array.from({length:6},(_,i)=>st+i)})();
 const line=hard?T['BN_'+base]:T['BD_'+base];
 P(hard?`小熊的生日：<b class="kw">${base}月</b>的下一個月`:`小熊的生日在 <b class="kw">${base}月</b>`,[line,_(),T.BD_I],sp);
 play.innerHTML=`<div class="s9bd${land()?' land':''}"><div class="s9bdl"><span class="s9bear">${anSafe('bear')}</span><button class="s9cake" aria-label="生日蛋糕">${cake()}</button></div><div class="s9cal n${shown.length}">${shown.map(m=>`<button class="s9ms bd" data-m="${m}" aria-label="${T['M'+m]}">${mCard(m,false)}</button>`).join('')}</div></div>`;
 const ck=$('.s9cake',play),ms=$$('.s9ms',play);
 const put=b=>{if(S.lock)return;if(+b.dataset.m!==ans){W(b);SAY([T['M'+b.dataset.m]]);return}b.appendChild(ck);ck.classList.add('s9in','on');okMark(b);OK(b,[T.BD_OK])};
 drag9(ck,{targets:()=>ms,onDrop:put,onTap:()=>PS(line)});ms.forEach(b=>b.onclick=()=>put(b));
 S.hint=m=>{if(m===1)PS(hard?T.BD_HH:T.BD_H1);else{PS(OLD.glow);glow(ms.find(b=>+b.dataset.m===ans))}};S.__auto=()=>put(ms.find(b=>+b.dataset.m===ans))}
/* ---------- 5. 比高矮長短 tall9 ---------- */
Object.assign(T,/*T9*/{
 TL_IM:'把山從最高排到最矮！',TL_IR:'把河從最長排到最短！',TL_OKM:'排好了！最高的是玉山，玉山是台灣最高的山。',TL_OKR:'排好了！最長的是濁水溪，濁水溪是台灣最長的河。',
 TL_Q2:'第二高的是哪一座山？點它！',TL_Q2R:'第二長的是哪一條河？點它！',TL_WM:'比一比，這座山比較高還是比較矮？',TL_WR:'比一比，這條河比較長還是比較短？',
 TL_H1M:'從最高的開始找，山頂在最上面的那一座。',TL_H1R:'看哪一條河伸得最遠，就是最長的。',
 TL_IB:'用積木量量看！把積木一個一個疊在山的旁邊，疊到一樣高。',TL_SAME:'一樣高了！',TL_QB:'一共疊了幾個積木？',TL_FULL:'已經一樣高了，不用再疊囉。',TL_HB:'疊積木的時候，一個一個數。',
 TL_B3:'三個積木那麼高！',TL_B4:'四個積木那麼高！',TL_B5:'五個積木那麼高！',TL_B6:'六個積木那麼高！',TL_B7:'七個積木那麼高！',TL_B8:'八個積木那麼高！',
 TL_TOP:'最高',TL_LOW:'最矮',TL_LONG:'最長',TL_SHORT:'最短'
}/*/T9*/);
function bTall(play,sp){begin();let a=ARG('tall9');if(!['mtn','river','blk'].includes(a))a=pickNot(['mtn','river','blk'],S.last);S.last=a;
 if(a==='blk')return bBlock(play,sp);
 const N=byD(3,4,5),gap=byD(22,15,11);const mtn=a==='mtn';const vals=Array.from({length:N},(_,i)=>(mtn?92:.98)-i*(mtn?gap:gap/100));   // 第 0 個最高／最長
 const ids=shuffle(vals.map((v,i)=>i));const cols=['#8FC98A','#9ED27A','#7FC49A','#A8D88A','#86C2A0'];
 const art=i=>mtn?A9.mtn(vals[i],i===0,cols[i]):A9.river(vals[i]);
 const lab=i=>i===0?(mtn?'玉山':'濁水溪'):'';
 P(mtn?'從<b class="kw">最高</b>排到<b class="kw">最矮</b>':'從<b class="kw">最長</b>排到<b class="kw">最短</b>',[mtn?T.TL_IM:T.TL_IR],sp);
 play.innerHTML=`<div class="s9tall ${mtn?'mtn':'riv'}${land()?' land':''}"><div class="s9slots">${vals.map((v,k)=>`<button class="s9sl" data-k="${k}" aria-label="第${k+1}"><i>${k===0?(mtn?T.TL_TOP:T.TL_LONG):k===N-1?(mtn?T.TL_LOW:T.TL_SHORT):k+1}</i><span class="s9zin"></span></button>`).join('')}</div>
  <div class="s9ttray">${ids.map(i=>`<button class="s9tc" data-i="${i}" aria-label="${lab(i)||'卡片'}">${art(i)}${lab(i)?`<b>${lab(i)}</b>`:''}</button>`).join('')}</div></div>`;
 const slots=$$('.s9sl',play),cards=$$('.s9tc',play);let sel=null,left=N,step=1;
 const put=(c,s)=>{if(S.lock||c.disabled||step!==1)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.i!==s.dataset.k){W(c);return}
  c.disabled=true;putIn(c,$('.s9zin',s));s.classList.add('on');tone(640+left*40,0,.12,'triangle',.08);left--;
  if(!left){if(S.diff==='hard'){step=2;tone(880,0,.14,'triangle',.08);SAY([mtn?T.TL_OKM:T.TL_OKR]);later(ask2,1800);return}okMark($('.s9slots',play));OK($('.s9slots',play),[mtn?T.TL_OKM:T.TL_OKR])}};
 const ask2=()=>{P(mtn?'<b class="kw">第二高</b>的是哪一座？':'<b class="kw">第二長</b>的是哪一條？',[mtn?T.TL_Q2:T.TL_Q2R],true);step=3;cards.forEach(c=>{c.disabled=false;c.classList.add('s9tap')})};
 cards.forEach(c=>{drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(step===3){if(S.lock)return;if(c.dataset.i!=='1'){W(c);return}okMark(c);OK(c,[praise()]);return}if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel')},canStart:()=>!c.disabled&&step===1})});
 slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
 S.hint=m=>{if(step===3){if(m>=2){PS(OLD.glow);glow(cards.find(c=>c.dataset.i==='1'))}else PS(mtn?T.TL_Q2:T.TL_Q2R);return}const c=cards.find(x=>!x.disabled&&!slots.some(s=>s.classList.contains('on')&&s.dataset.k===x.dataset.i));const nx=slots.find(s=>!s.classList.contains('on'));
  if(m===1)PS(mtn?T.TL_H1M:T.TL_H1R);else if(nx){PS(OLD.glow);glow(cards.find(x=>x.dataset.i===nx.dataset.k));glow(nx)}};
 S.__auto=()=>{if(step===1)slots.forEach(s=>{const c=cards.find(x=>x.dataset.i===s.dataset.k);if(c&&!c.disabled&&!S.lock)put(c,s)});if(step===2)later(()=>{if(step===3)cards.find(c=>c.dataset.i==='1').click()},2200);if(step===3)cards.find(c=>c.dataset.i==='1').click()}}
function bBlock(play,sp){const H=byD(3,5,pick([6,7])),lim=8;let n=0,step=1;
 P('用<b class="kw">積木</b>量量看',[T.TL_IB],sp);
 play.innerHTML=`<div class="s9blk${land()?' land':''}"><div class="s9bm"><div class="s9bmt" style="--h:${H}">${A9.mtn(96,true,'#8FC98A')}</div><div class="s9col" style="--h:${H}"></div></div><div class="s9bside"><button class="s9pile" aria-label="積木">${A9.block()}${A9.block()}${A9.block()}</button><div class="s9bq"></div></div></div>`;
 const col=$('.s9col',play),pile=$('.s9pile',play),bq=$('.s9bq',play);
 const add=()=>{if(S.lock||step!==1)return;if(n>=H){bump(pile);PS(T.TL_FULL);return}n++;const b=document.createElement('i');b.innerHTML=A9.block();b.dataset.n=n;col.appendChild(b);tone(520+n*50,0,.12,'triangle',.08);SAY([String(n)]);
  if(n===H){step=2;later(()=>{SAY([T.TL_SAME,_(),T.TL_QB]);P('一共疊了<b class="kw">幾個</b>積木？',[],false);const opts=shuffle([...new Set([H,H-1,H+1].filter(x=>x>=2&&x<=lim))]);bq.innerHTML=numBtns(opts);
   $$('.s9num',bq).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.v!==H){W(b);return}okMark(b);OK(b,[T['TL_B'+H]])})},500)}};
 drag9(pile,{targets:()=>[col],onDrop:add,onTap:add,canStart:()=>step===1});col.onclick=add;
 S.hint=m=>{if(m===1)PS(T.TL_HB);else{PS(OLD.glow);const b=$(`.s9num[data-v="${H}"]`,bq);if(b)glow(b)}};
 S.__auto=()=>{while(step===1&&n<H)add();later(()=>{const b=$(`.s9num[data-v="${H}"]`,bq);if(b)b.click()},700)}}

/* ---------- 6. 比冷熱 temp9（只看紅線高低，不讀數字） ---------- */
Object.assign(T,/*T9*/{
 TP_IM:'山頂和山腳，哪裡比較冷？把雪花拖到比較冷的那一邊。',TP_OKM:'對！山頂比較冷。山越高越冷，很高的山頂有雪。',TP_IO2:'溫泉和小溪的水，哪一個比較燙？把小太陽拖到比較燙的那一邊。',TP_OKO2:'對！溫泉好燙！溫泉和熱水，要大人試過才可以碰。',
 PL_top:'山頂',PL_foot:'山腳',PL_onsen:'溫泉',PL_creek:'冷冷的溪水',TP_H1P:'看溫度計，紅線高的比較熱，紅線低的比較冷。',
 TP_IA:'紅線越高越熱。哪一個比較熱？把小太陽拖到比較熱的溫度計。',TP_IAC:'紅線越低越冷。哪一個比較冷？把雪花拖到比較冷的溫度計。',
 TP_IB:'紅線越高越熱。把每個地方放到它的溫度計下面。',TP_IC:'沙漠的白天和晚上，哪一個熱、哪一個冷？放到它的溫度計下面。',TP_IO:'把溫度計從最冷排到最熱！',
 TP_OKA:'對！紅線比較高，比較熱。',TP_OKAC:'對！紅線比較低，比較冷。',TP_OKB:'都放好了！紅線越高越熱，越低越冷。',TP_OKC:'沙漠白天很熱，晚上很冷！',TP_OKO:'排好了！從最冷到最熱。',
 TP_SAFE:'天氣很熱的時候，要多喝水、戴帽子、躲到陰涼的地方。',TP_H1:'看溫度計的紅線，紅線高高的就是熱。',TP_H1C:'紅線低低的就是冷。',
 PL_dday:'沙漠的白天',PL_dnight:'沙漠的晚上',PL_grass:'草原',PL_ice:'冰原',TP_COLD:'最冷',TP_HOT:'最熱'
}/*/T9*/);
const PLV={dday:.92,grass:.62,dnight:.3,ice:.06};
const plArt=k=>`<span class="s9pl ${k}">${A9.hab(k==='dday'||k==='dnight'?'desert':k)}${k==='dnight'?`<i class="s9dk"></i><i class="s9mo">${A9.moon()}</i>`:k==='dday'?`<i class="s9su">${A9.sun()}</i>`:''}</span>`;
function bTemp(play,sp){begin();let a=ARG('temp9');if(a==='a'&&CH()===53)a='mtn';if(a==='a'&&CH()===55)a='onsen';if(!['a','b','c','mtn','onsen'].includes(a))a=pickNot(['a','b','c'],S.last);S.last=a;
 if(a==='mtn'||a==='onsen')return bTempPair(play,sp,a);
 if(a==='a'){const cold=S.diff==='hard'&&Math.random()<.5;const lv=shuffle(byD([.86,.2],[.8,.36],[.72,.5]));const ans=cold?lv.indexOf(Math.min(...lv)):lv.indexOf(Math.max(...lv));
  P(cold?'哪一個比較<b class="kw">冷</b>？':'哪一個比較<b class="kw">熱</b>？',[cold?T.TP_IAC:T.TP_IA],sp);
  play.innerHTML=`<div class="s9tmp${land()?' land':''}"><div class="s9ths">${lv.map((v,i)=>`<button class="s9th" data-i="${i}" aria-label="溫度計">${A9.thermo(v)}</button>`).join('')}</div><div class="s9ttk"><button class="s9tok" aria-label="${cold?'雪花':'小太陽'}">${cold?A9.season('winter',1):A9.sun()}</button></div></div>`;
  const ths=$$('.s9th',play),tok=$('.s9tok',play);
  const put=t=>{if(S.lock)return;if(+t.dataset.i!==ans){W(t);return}t.appendChild(tok);tok.classList.add('s9in');okMark(t);OK(t,cold?[T.TP_OKAC]:[T.TP_OKA,_(),T.TP_SAFE])};
  drag9(tok,{targets:()=>ths,onDrop:put,onTap:()=>PS(cold?T.TP_IAC:T.TP_IA)});ths.forEach(t=>t.onclick=()=>put(t));
  S.hint=m=>{if(m===1)PS(cold?T.TP_H1C:T.TP_H1);else{PS(OLD.glow);glow(ths[ans])}};S.__auto=()=>put(ths[ans]);return}
 // b／c：地方配溫度計
 let ks=a==='c'?['dday','dnight']:byD(['dday','ice'],['dday','grass','ice'],['dday','grass','dnight','ice']);
 const order=S.diff==='hard'&&a==='b'&&Math.random()<.4;   // 困難：有時候改成把溫度計從冷排到熱
 if(order){const lv=shuffle(ks.map(k=>PLV[k]));const srt=lv.slice().sort((x,y)=>x-y);
  P('從<b class="kw">最冷</b>排到<b class="kw">最熱</b>',[T.TP_IO],sp);
  play.innerHTML=`<div class="s9tmp ord${land()?' land':''}"><div class="s9slots">${srt.map((v,k)=>`<button class="s9sl" data-k="${k}" aria-label="第${k+1}"><i>${k===0?T.TP_COLD:k===srt.length-1?T.TP_HOT:k+1}</i><span class="s9zin"></span></button>`).join('')}</div><div class="s9ttray">${lv.map(v=>`<button class="s9tc s9thc" data-r="${srt.indexOf(v)}" aria-label="溫度計">${A9.thermo(v)}</button>`).join('')}</div></div>`;
  const slots=$$('.s9sl',play),cards=$$('.s9tc',play);let sel=null,left=cards.length;
  const put=(c,s)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.r!==s.dataset.k){W(c);return}c.disabled=true;putIn(c,$('.s9zin',s));s.classList.add('on');left--;tone(600+left*40,0,.12,'triangle',.08);if(!left){okMark($('.s9slots',play));OK($('.s9slots',play),[T.TP_OKO])}};
  cards.forEach(c=>drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel')},canStart:()=>!c.disabled}));
  slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
  S.hint=m=>{const nx=slots.find(s=>!s.classList.contains('on'));if(m===1)PS(T.TP_H1C);else if(nx){PS(OLD.glow);glow(cards.find(c=>c.dataset.r===nx.dataset.k));glow(nx)}};
  S.__auto=()=>slots.forEach(s=>{const c=cards.find(x=>x.dataset.r===s.dataset.k);if(c&&!c.disabled&&!S.lock)put(c,s)});return}
 const thK=shuffle(ks.slice());
 P(a==='c'?'沙漠的<b class="kw">白天</b>和<b class="kw">晚上</b>':'紅線<b class="kw">越高越熱</b>',[a==='c'?T.TP_IC:T.TP_IB],sp);
 play.innerHTML=`<div class="s9tmp${land()?' land':''}"><div class="s9ths">${thK.map(k=>`<div class="s9thw"><div class="s9th">${A9.thermo(PLV[k])}</div><button class="s9ts" data-k="${k}" aria-label="放這裡"><span class="s9zin"></span></button></div>`).join('')}</div>
  <div class="s9ttray">${shuffle(ks.slice()).map(k=>`<button class="s9pc" data-k="${k}" aria-label="${T['PL_'+k]}">${plArt(k)}<b>${T['PL_'+k]}</b></button>`).join('')}</div></div>`;
 const slots=$$('.s9ts',play),cards=$$('.s9pc',play);let sel=null,left=ks.length;
 const put=(c,s)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.k!==s.dataset.k){W(c);SAY([T['PL_'+c.dataset.k]]);return}
  c.disabled=true;putIn(c,$('.s9zin',s));s.classList.add('on');left--;tone(640,0,.12,'triangle',.08);if(!left){okMark($('.s9ths',play));OK($('.s9ths',play),a==='c'?[T.TP_OKC]:[T.TP_OKB,_(),T.TP_SAFE]);return}SAY([T['PL_'+c.dataset.k]])};
 cards.forEach(c=>drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([T['PL_'+c.dataset.k]])},canStart:()=>!c.disabled}));
 slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
 S.hint=m=>{const c=cards.find(x=>!x.disabled);if(!c)return;if(m===1)PS(T.TP_H1);else{PS(OLD.glow);glow(c);glow(slots.find(s=>s.dataset.k===c.dataset.k))}};
 S.__auto=()=>cards.forEach(c=>{if(!c.disabled&&!S.lock)put(c,slots.find(s=>s.dataset.k===c.dataset.k))})}

// 第 53 章山頂／山腳、第 55 章溫泉／溪水：每個地方下面一支溫度計，把雪花（或小太陽）拖到對的地方
function bTempPair(play,sp,a){const mtn=a==='mtn';const ks=shuffle(mtn?[['top',.18],['foot',.6]]:[['onsen',.9],['creek',.2]]);const ans=mtn?'top':'onsen';
 const pic=k=>B5()?BOARD5.pair(k):k==='top'?art9('snowpeak',()=>A9.spot('snow')):k==='foot'?art9('hill',()=>A9.spot('grass')):k==='onsen'?art9('onsen',()=>A9.spot('lake')):art9('stream',()=>A9.spot('lake'));
 P(mtn?'哪裡比較<b class="kw">冷</b>？':'哪一個比較<b class="kw">燙</b>？',[mtn?T.TP_IM:T.TP_IO2],sp);
 play.innerHTML=`<div class="s9tmp pair${land()?' land':''}"><div class="s9ths">${ks.map(([k,v])=>`<button class="s9th s9pr" data-k="${k}" aria-label="${T['PL_'+k]}"><span class="s9prp">${pic(k)}</span>${A9.thermo(v)}<b>${T['PL_'+k]}</b></button>`).join('')}</div><div class="s9ttk"><button class="s9tok" aria-label="${mtn?'雪花':'小太陽'}">${mtn?A9.season('winter',1):A9.sun()}</button></div></div>`;
 const ths=$$('.s9th',play),tok=$('.s9tok',play);
 const put=t=>{if(S.lock)return;if(t.dataset.k!==ans){W(t);return}t.appendChild(tok);tok.classList.add('s9in');okMark(t);OK(t,[mtn?T.TP_OKM:T.TP_OKO2])};
 drag9(tok,{targets:()=>ths,onDrop:put,onTap:()=>PS(mtn?T.TP_IM:T.TP_IO2)});ths.forEach(t=>t.onclick=()=>put(t));
 S.hint=m=>{if(m===1)PS(T.TP_H1P);else{PS(OLD.glow);glow(ths.find(t=>t.dataset.k===ans))}};S.__auto=()=>put(ths.find(t=>t.dataset.k===ans))}

/* ---------- 7. 圖示圖表 chart9 ---------- */
Object.assign(T,/*T9*/{
 CG_I:'把每一小塊地圖放到對的那一排：陸地放一排，海洋放一排。',CG_Q:'陸地和海洋，哪一個比較多？點那一排。',CG_OK:'海洋比較多！地球上的海洋比陸地多好多。',CG_QD:'海洋比陸地多幾格？',
 CG_WL:'這一塊是陸地喔。',CG_WS:'這一塊是海洋喔。',CG_L:'陸地',CG_S:'海洋',
 CZ_I:'把每一隻動物，放到牠住的地方那一排。',CZ_QM:'哪裡的動物最多？點那一排。',CZ_QL:'哪裡的動物最少？點那一排。',CZ_W:'牠住在別的地方喔。',
 CZ_M_desert:'沙漠的動物最多！',CZ_M_rain:'雨林的動物最多！',CZ_M_ice:'冰原的動物最多！',CZ_L_desert:'沙漠的動物最少！',CZ_L_rain:'雨林的動物最少！',CZ_L_ice:'冰原的動物最少！',
 CZ_D_rain_desert:'雨林的動物比沙漠多幾隻？',CZ_D_rain_ice:'雨林的動物比冰原多幾隻？',CZ_D_ice_desert:'冰原的動物比沙漠多幾隻？',CZ_D_desert_ice:'沙漠的動物比冰原多幾隻？',CZ_D_desert_rain:'沙漠的動物比雨林多幾隻？',CZ_D_ice_rain:'冰原的動物比雨林多幾隻？',
 N_1:'多一個！',N_2:'多兩個！',N_3:'多三個！',N_4:'多四個！',N_5:'多五個！',
 CH9_H1:'一格一個，看哪一排疊得最高。',CH9_H2:'一格一個，看哪一排疊得最矮。',CH9_HD:'把兩排比一比，多出來的有幾格？'
}/*/T9*/);
const tileArt=k=>{const g=uid();return k==='L'?SV('0 0 50 50',`<defs>${lg(g,'#FFE6A8','#9ED27A')}</defs><rect width="50" height="50" rx="8" fill="url(#${g})"/><circle cx="16" cy="18" r="7" fill="#6CB55A"/><path d="M28 40 L36 24 L44 40Z" fill="#8FC98A"/>`):SV('0 0 50 50',`<defs>${lg(g,'#7FD0FA','#3E93E0')}</defs><rect width="50" height="50" rx="8" fill="url(#${g})"/><path d="M8 20 q5 -4 10 0 t10 0 M18 34 q5 -4 10 0 t10 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".8"/>`)};
const ZOO={desert:['camel','lizard'],rain:['monkey','sloth','frog'],ice:['penguin','polarbear','seal']};
function bChart(play,sp){begin();let a=ARG('chart9');if(!['grid','zoo','zoo2'].includes(a))a=pickNot(CH()===52?['grid']:CH()===54?['zoo','zoo2']:['grid','zoo'],S.last);S.last=a;
 let cols,items,ask,diffQ=null;
 if(a==='grid'){const [l,s]=byD([2,4],[3,5],pick([[3,7],[4,6],[2,6]]));cols=['L','S'];items=shuffle([...Array(l).fill('L'),...Array(s).fill('S')]);ask='most';if(S.diff==='hard')diffQ=['S','L']}
 else{cols=['desert','rain','ice'];let cnt;for(let g=0;g<40;g++){cnt=cols.map(()=>rand(1,byD(4,5,6)));const mx=Math.max(...cnt),mn=Math.min(...cnt);if(cnt.filter(x=>x===mx).length===1&&cnt.filter(x=>x===mn).length===1)break}
  if(S.diff==='easy'){cols=['desert','ice'];cnt=pick([[2,4],[4,1],[3,5],[5,2]])}
  items=shuffle(cols.flatMap((c,i)=>Array.from({length:cnt[i]},()=>pick(ZOO[c]))));
  ask=S.diff==='mid'&&Math.random()<.4?'least':'most';
  if(a==='zoo2'||S.diff==='hard'){const o=cols.map((c,i)=>[c,cnt[i]]).sort((x,y)=>y[1]-x[1]);if(o[0][1]-o[o.length-1][1]<=5)diffQ=[o[0][0],o[o.length-1][0]]}}
 const isG=a==='grid';const colOf=it=>isG?it:Object.keys(ZOO).find(c=>ZOO[c].includes(it));const nm=c=>isG?(c==='L'?T.CG_L:T.CG_S):T['HZ_'+c];
 P(isG?'<b class="kw">陸地</b>和<b class="kw">海洋</b>':'動物住在<b class="kw">哪裡</b>',[isG?T.CG_I:T.CZ_I],sp);
 const maxN=Math.max(...cols.map(c=>items.filter(x=>colOf(x)===c).length));
 play.innerHTML=`<div class="s9cht${land()?' land':''}"><div class="s9park">${items.map((it,i)=>`<button class="s9it" data-i="${i}" data-c="${colOf(it)}" aria-label="${isG?nm(it):ANN[it]}">${isG?tileArt(it):anArt(it)}</button>`).join('')}</div>
  <div class="s9cols">${cols.map(c=>`<button class="s9cc" data-c="${c}" aria-label="${nm(c)}"><span class="s9cells" style="--r:${Math.max(maxN,4)}">${Array.from({length:Math.max(maxN,4)},()=>'<i></i>').join('')}</span><span class="s9clab">${isG?tileArt(c):A9.hab(c)}<b>${nm(c)}</b></span></button>`).join('')}</div><div class="s9cq"></div></div>`;
 const its=$$('.s9it',play),cc=$$('.s9cc',play),cq=$('.s9cq',play);let sel=null,left=items.length,phase=1;
 const put=(it,c)=>{if(S.lock||it.disabled||phase!==1)return;sel=null;its.forEach(x=>x.classList.remove('s9sel'));if(it.dataset.c!==c.dataset.c){W(it);SAY([isG?(it.dataset.c==='L'?T.CG_WL:T.CG_WS):T.CZ_W]);return}
  it.disabled=true;const cell=[...c.querySelectorAll('.s9cells i')].find(x=>!x.classList.contains('on'));if(cell){cell.classList.add('on');cell.innerHTML=it.innerHTML}it.classList.add('gone9');left--;tone(600+left*20,0,.1,'triangle',.07);
  if(!left){phase=2;$('.s9park',play).classList.add('done');later(askQ,500)}};
 const cnt=c=>items.filter(x=>colOf(x)===c).length;
 const askQ=()=>{phase=2;const q=isG?T.CG_Q:ask==='most'?T.CZ_QM:T.CZ_QL;P(isG?'哪一個比較<b class="kw">多</b>？':ask==='most'?'哪裡<b class="kw">最多</b>？':'哪裡<b class="kw">最少</b>？',[q],true);cc.forEach(c=>c.classList.add('ask'))};
 const target=()=>{const v=cols.map(cnt);const k=ask==='most'?Math.max(...v):Math.min(...v);return cols[v.indexOf(k)]};
 const pickCol=c=>{if(S.lock||phase!==2)return;if(c.dataset.c!==target()){W(c);return}cc.forEach(x=>x.classList.remove('ask'));okMark(c);
  const line=isG?T.CG_OK:T['CZ_'+(ask==='most'?'M_':'L_')+c.dataset.c];
  if(diffQ){phase=3;tone(880,0,.14,'triangle',.08);SAY([line]);later(askD,1500);return}OK(c,[line])};
 const askD=()=>{const d=cnt(diffQ[0])-cnt(diffQ[1]);const q=isG?T.CG_QD:T['CZ_D_'+diffQ[0]+'_'+diffQ[1]];P(isG?'海洋比陸地多<b class="kw">幾格</b>？':`${nm(diffQ[0])}比${nm(diffQ[1])}多<b class="kw">幾隻</b>？`,[q],true);
  const opts=shuffle([...new Set([d,d+1,Math.max(1,d-1),d+2])].filter(x=>x>0).slice(0,3));if(!opts.includes(d))opts[0]=d;cq.innerHTML=numBtns(shuffle(opts));
  $$('.s9num',cq).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.v!==d){W(b);return}okMark(b);OK(b,[T['N_'+d]||String(d)])})};
 its.forEach(it=>drag9(it,{targets:()=>cc,onDrop:c=>put(it,c),onTap:()=>{if(it.disabled)return;its.forEach(x=>x.classList.remove('s9sel'));sel=it;it.classList.add('s9sel')},canStart:()=>!it.disabled&&phase===1}));
 cc.forEach(c=>c.onclick=()=>{if(phase===1&&sel)put(sel,c);else if(phase===2)pickCol(c)});
 S.hint=m=>{if(phase===1){const it=its.find(x=>!x.disabled);if(!it)return;if(m===1)PS(isG?(it.dataset.c==='L'?T.CG_WL:T.CG_WS):T['HH_'+it.dataset.c]);else{PS(OLD.glow);glow(it);glow(cc.find(c=>c.dataset.c===it.dataset.c))}return}
  if(phase===2){if(m===1)PS(ask==='most'?T.CH9_H1:T.CH9_H2);else{PS(OLD.glow);glow(cc.find(c=>c.dataset.c===target()))}return}
  if(m===1)PS(T.CH9_HD);else{PS(OLD.glow);glow($(`.s9num[data-v="${cnt(diffQ[0])-cnt(diffQ[1])}"]`,cq))}};
 S.__auto=()=>{its.forEach(it=>{if(!it.disabled)put(it,cc.find(c=>c.dataset.c===it.dataset.c))});later(()=>{pickCol(cc.find(c=>c.dataset.c===target()));later(()=>{const b=diffQ&&$(`.s9num[data-v="${cnt(diffQ[0])-cnt(diffQ[1])}"]`,cq);if(b)b.click()},1700)},700)}}

/* ---------- 8. 熱氣球降落 land9 ---------- */
Object.assign(T,/*T9*/{
 LD_I:'把熱氣球拖下去，降落在對的地方！',
 LQ_desert:'熱氣球要降落在沙漠！',LQ_grass:'熱氣球要降落在草原！',LQ_rain:'熱氣球要降落在雨林！',LQ_ice:'熱氣球要降落在冰原！',LQ_lake:'熱氣球要降落在湖邊！',LQ_sea:'熱氣球要降落在大海旁邊！',LQ_tw:'熱氣球要降落在台灣島！',LQ_snow:'熱氣球要降落在有雪的山頂！',
 LH_desert:'降落在很少下雨、白天很熱的地方！',LH_grass:'降落在有好多草、動物會跟著水和草搬家的地方！',LH_rain:'降落在天天下雨、又濕又熱的地方！',LH_ice:'降落在一年到頭都結冰的地方！',
 LH_lake:'降落在陸地上的一大片水旁邊！',LH_sea:'降落在河流最後流進去的地方！',LH_tw:'降落在我們的家，一座島！',LH_snow:'降落在很高很高、很冷、有雪的地方！',
 SN_desert:'這是沙漠。',SN_grass:'這是草原。',SN_rain:'這是雨林。',SN_ice:'這是冰原。',SN_lake:'這是湖。',SN_sea:'這是大海。',SN_tw:'這是台灣島。',SN_snow:'這是有雪的高山。',
 LO_desert:'降落在沙漠了！沙漠很少下雨，白天很熱、晚上很冷。',LO_grass:'降落在草原了！草原上的動物，會跟著水和草搬家。',LO_rain:'降落在雨林了！雨林天天下雨，又濕又熱。',LO_ice:'降落在冰原了！這裡一年到頭都結冰。',
 LO_lake:'降落在湖邊了！湖是陸地上的一大片水。',LO_sea:'降落在大海旁邊了！小溪合成大河，最後流進大海。',LO_tw:'降落在台灣了！我們的家是一座島。',LO_snow:'降落在山頂了！山越高越冷，很高的山頂有雪。',
 LD_UP:'熱氣球飛回天上，再試一次！'
}/*/T9*/);
const LAND_ALL=['desert','grass','rain','ice','lake','sea','tw','snow'];
const LAND_MIX={lake:['sea','grass','snow'],sea:['lake','tw','grass'],tw:['sea','lake','desert'],snow:['lake','grass','ice'],desert:['ice','grass','rain'],grass:['desert','rain','ice'],rain:['desert','ice','grass'],ice:['desert','rain','grass']};
function bLand(play,sp){begin();let list=ARGS('land9',k=>LAND_ALL.includes(k));if(!list.length){const c=CH();list=c===53?['lake','sea','snow']:c===52?['tw','sea']:c===54?['desert','grass','rain','ice']:LAND_ALL}const t=pickNot(list,S.last);S.last=t;
 const n=byD(2,3,4);const spots=shuffle([t,...shuffle(LAND_MIX[t]).slice(0,n-1)]);const hard=S.diff==='hard';
 const LHD={desert:'很少下雨、白天很熱的地方',grass:'有好多草的地方',rain:'天天下雨的地方',ice:'一年到頭都結冰的地方',lake:'陸地上的一大片水',sea:'河流最後流進去的地方',tw:'我們的家，一座島',snow:'很高、很冷、有雪的地方'};
 P(hard?`降落在<b class="kw">${LHD[t]}</b>`:`降落在<b class="kw">${T['SN_'+t].replace(/^這是|。$/g,'')}</b>`,[hard?T['LH_'+t]:T['LQ_'+t],...(S.__ld9?[]:[_(),T.LD_I])],sp);S.__ld9=1;
 play.innerHTML=`<div class="s9land${land()?' land':''}"><div class="s9sky"><div class="s9bal big" aria-label="熱氣球">${A9.balloon(true)}</div></div><div class="s9spots n${n}">${spots.map(k=>`<button class="s9sp" data-k="${k}" aria-label="${T['SN_'+k]}">${A9.spot(k)}<b>${hard?'':T['SN_'+k].replace(/^這是|。$/g,'')}</b></button>`).join('')}</div></div>`;
 const bal=$('.s9bal',play),sps=$$('.s9sp',play);let done=false;
 const choose=s=>{if(done||S.lock)return;if(s.dataset.k!==t){W(s);SAY([T['SN_'+s.dataset.k],_(),T.LD_UP]);return}done=true;
  try{if(!RM()){const a=bal.getBoundingClientRect(),b=s.getBoundingClientRect();bal.animate([{transform:'translate(0,0)'},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top-a.top-a.height*.55}px)`}],{duration:900,easing:'ease-out',fill:'forwards'})}}catch(e){}
  okMark(s);OK(s,[T['LO_'+t]])};
 drag9(bal,{targets:()=>sps,onDrop:choose,onTap:()=>PS(hard?T['LH_'+t]:T['LQ_'+t])});sps.forEach(s=>s.onclick=()=>choose(s));
 S.hint=m=>{if(m===1)PS(T['LH_'+t]);else{PS(OLD.glow);glow(sps.find(s=>s.dataset.k===t))}};
 S.__auto=()=>choose(sps.find(s=>s.dataset.k===t))}
/* ---------- 9. 拼拼看 pin9（ㄞ ㄟ ㄠ ㄡ，有聲調） ---------- */
Object.assign(T,/*T9*/{
 PN_I:'把左邊的注音，滑到右邊的注音上，合在一起！',PN_T:'再把聲調放上去！',PN_Q:'合起來是什麼音？點對的圖。',PN_H1:'按住左邊的卡片，滑到右邊的卡片上。',PN_AG:'再聽一次：',
 PN_HI:'聽聽看，要拼出這個音：',PN_HQ:'哪一個注音要滑上去呢？',PN_HT:'是第幾聲呢？把對的聲調放上去。',PN_HH:'嘴巴慢慢念，第一個音是什麼呢？',PN_TH:'聲音往上爬是二聲，先下去再上來是三聲，往下滑是四聲。',
 TN2:'二聲',TN3:'三聲',TN4:'四聲',
 PW_bai:'白，白色的白！',PW_mai:'買，買東西的買！',PW_hai:'海，大海的海！',PW_bei:'北，北極的北！',PW_fei:'飛，小鳥飛的飛！',PW_hei:'黑，黑色的黑！',
 PW_gao:'高，高高的高！',PW_dao:'島，小島的島！',PW_mao:'貓，小貓的貓！',PW_hou:'猴，猴子的猴！',PW_gou:'狗，小狗的狗！',PW_zhou:'洲，七大洲的洲！',
 Z_bai:'白',Z_mai:'買',Z_hai:'海',Z_bei:'北',Z_fei:'飛',Z_hei:'黑',Z_gao:'高',Z_dao:'島',Z_mao:'貓',Z_hou:'猴',Z_gou:'狗',Z_zhou:'洲'
}/*/T9*/);
const PIN9={'ㄅㄞˊ':{w:'白',ch:51,p:'cloud',l:'PW_bai'},'ㄇㄞˇ':{w:'買',ch:51,p:'basket',l:'PW_mai'},'ㄏㄞˇ':{w:'海',ch:51,p:'sea',l:'PW_hai'},
 'ㄅㄟˇ':{w:'北',ch:52,p:'north',l:'PW_bei'},'ㄈㄟ':{w:'飛',ch:52,p:'bird',l:'PW_fei'},'ㄏㄟ':{w:'黑',ch:52,p:'black',l:'PW_hei'},
 'ㄍㄠ':{w:'高',ch:53,p:'tall',l:'PW_gao'},'ㄉㄠˇ':{w:'島',ch:53,p:'island',l:'PW_dao'},'ㄇㄠ':{w:'貓',ch:53,p:'kitten',l:'PW_mao'},
 'ㄏㄡˊ':{w:'猴',ch:54,p:'monkey',l:'PW_hou'},'ㄍㄡˇ':{w:'狗',ch:54,p:'dog',l:'PW_gou'},'ㄓㄡ':{w:'洲',ch:54,p:'cont',l:'PW_zhou'}};
const TMK=['ˊ','ˇ','ˋ'],TNM={'ˊ':'TN2','ˇ':'TN3','ˋ':'TN4'};
const pinArt=k=>A9.pin[k]?A9.pin[k]():anSafe(k)||ic('⭐');
const pz=s=>{const t=TMK.includes(s.slice(-1))?s.slice(-1):'';const b=t?s.slice(0,-1):s;return {c:b[0],v:b.slice(1),t}};
const zv9=(s,mk)=>`<span class="s9zv">${[...s].map((c,i,a)=>`<span>${c}${i===a.length-1&&mk?`<i class="s9tm">${mk}</i>`:''}</span>`).join('')}</span>`;
function pin9Pool(){const ch=CH();const all=Object.keys(PIN9);if(ch<51||ch>=55)return all;const now=all.filter(k=>PIN9[k].ch===ch);return now.length?now:all}
function bPin9(play,sp){begin();const a=ARG('pin9');let list=[];
 if(a&&a!=='auto')a.split('|').forEach(x=>{x=x.trim();if(PIN9[x])list.push(x);else{const k=Object.keys(PIN9).find(k=>PIN9[k].w===x);if(k)list.push(k);else if(/^[ㄞㄟㄠㄡ]$/.test(x))list.push(...Object.keys(PIN9).filter(k=>k.includes(x)))}});
 if(!list.length)list=pin9Pool();const s=pickNot(list,S.last);S.last=s;const it=PIN9[s],{c,v,t}=pz(s);
 const hard=S.diff==='hard',easy=S.diff==='easy';let merged=false,toned=!t||easy;
 const opts=shuffle([s,...shuffle(Object.keys(PIN9).filter(k=>k!==s&&PIN9[k].p!==it.p)).slice(0,byD(1,2,2))]);
 const cons=hard?shuffle([c,...shuffle([...new Set(Object.keys(PIN9).map(k=>k[0]).filter(x=>x!==c))]).slice(0,2)]):[c];
 const tones=t&&!easy?(hard?shuffle(TMK.slice()):[t]):[];
 const sound=()=>[ZR(c),{pause:160},ZR(v),{pause:260},ZW(it.w)];
 if(hard)P(`拼出這個音：<span class="s9pinq">${pinArt(it.p)}</span>`,[T.PN_HI,_(),ZW(it.w),_(),T.PN_HQ],sp);
 else P(`把 <b class="kw">${c}</b> 滑到 <b class="kw">${v}</b> 上`,[T.PN_I],sp);
 play.innerHTML=`<div class="s9pin${hard?' hard':''}"><div class="s9pinrow"><div class="s9cons">${cons.map(x=>`<button class="s9zy s9c" data-c="${x}" aria-label="${x}">${x}</button>`).join('')}</div>
  <svg class="s9arw" viewBox="0 0 60 30" aria-hidden="true"><path d="M4 15 H46 M36 5 L50 15 L36 25" stroke="#FFC93C" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div class="s9zy s9v" data-v="${v}">${zv9(v)}</div><div class="s9tones">${tones.map(x=>`<button class="s9tk" data-t="${x}" aria-label="${T[TNM[x]]}" disabled>${x}</button>`).join('')}</div></div><div class="s9pics"></div></div>`;
 const vEl=$('.s9v',play),cEls=$$('.s9c',play),pics=$('.s9pics',play),tks=$$('.s9tk',play);let sel=null;
 const showPics=()=>{if(hard){S.miss=0;OK(vEl,[...sound(),{pause:200},T[it.l]]);return}pics.innerHTML=opts.map((k,i)=>`<button class="s9pic" data-k="${k}" style="--dl:${(i*.1).toFixed(2)}s" aria-label="圖">${pinArt(PIN9[k].p)}</button>`).join('');
  $$('.s9pic',pics).forEach(b=>b.onclick=()=>choose(b));S.miss=0;P(`<b class="kw">${s}</b> 是哪一個？`,[...sound(),{pause:250},T.PN_Q],true)};
 const merge=el=>{if(S.lock||merged)return;const x=el.dataset.c;if(x!==c){bump(el);W(el);return}
  merged=true;flyTo(el,vEl,x);el.classList.add('gone');cEls.forEach(b=>b.disabled=true);vEl.classList.add('merged');vEl.innerHTML=zv9(c+v,easy?t:'');tone(660,0,.16,'triangle',.1);tone(990,.12,.2,'triangle',.08);
  if(!toned){tks.forEach(b=>b.disabled=false);S.miss=0;P(`<b class="kw">${c+v}</b>：放上聲調`,[hard?T.PN_HT:T.PN_T],true);return}showPics()};
 const putT=el=>{if(S.lock||toned||!merged)return;if(el.dataset.t!==t){bump(el);W(el);SAY([T[TNM[el.dataset.t]]]);return}toned=true;flyTo(el,vEl,t);el.classList.add('gone');tks.forEach(b=>b.disabled=true);vEl.innerHTML=zv9(c+v,t);tone(880,0,.14,'triangle',.08);
  if(hard){S.miss=0;OK(vEl,[...sound(),{pause:200},T[it.l]]);return}showPics()};
 function choose(b){if(S.lock||!merged||!toned)return;if(b.dataset.k!==s){W(b);return}okMark(b);OK(b,[ZW(it.w),{pause:150},T[it.l]])}
 cEls.forEach(el=>drag9(el,{targets:()=>[vEl],onDrop:()=>merge(el),onTap:()=>{if(!hard)return merge(el);cEls.forEach(x=>x.classList.remove('s9sel'));sel=el;el.classList.add('s9sel');SAY([ZR(el.dataset.c)])},canStart:()=>!merged}));
 tks.forEach(el=>drag9(el,{targets:()=>[vEl],onDrop:()=>putT(el),onTap:()=>{if(!hard)return putT(el);tks.forEach(x=>x.classList.remove('s9sel'));sel=el;el.classList.add('s9sel');SAY([T[TNM[el.dataset.t]]])},canStart:()=>merged&&!toned}));
 vEl.onclick=()=>{if(sel&&!merged&&sel.dataset.c)return merge(sel);if(sel&&merged&&!toned&&sel.dataset.t)return putT(sel);if(merged)SAY(sound())};
 S.hint=m=>{if(!merged){if(m===1)PS(hard?T.PN_HH:T.PN_H1,hard?[T.PN_HH,_(),ZW(it.w)]:[T.PN_H1]);else{PS(OLD.glow);glow(cEls.find(x=>x.dataset.c===c))}}
  else if(!toned){if(m===1)PS(T.PN_TH,[T.PN_TH,_(),ZW(it.w)]);else{PS(OLD.glow);glow(tks.find(x=>x.dataset.t===t))}}
  else{if(m===1)PS(T.PN_AG,[T.PN_AG,...sound()]);else{PS(OLD.glow);glow($(`.s9pic[data-k="${s}"]`,pics))}}};
 S.__auto=()=>{if(!merged)merge(cEls.find(x=>x.dataset.c===c));if(!toned)putT(tks.find(x=>x.dataset.t===t));if(!hard&&!S.lock){const b=$(`.s9pic[data-k="${s}"]`,pics);if(b)choose(b)}}}

/* ---------- 10. 時鐘和一天 clock9 ---------- */
Object.assign(T,/*T9*/{
 CK_I:'把時鐘撥到',CK_DO:'轉一轉時鐘的針，撥好了，按「撥好了」！',CK_EASY:'轉一轉短短的針，撥好了，按「撥好了」！',
 CK_H1:'短短的針指著幾點；長長的針指著十二是整點，指著六是半點。',CK_HM:'長長的針走一格是五分鐘：指著一是五分，指著二是十分。',CK_NOT:'還不對喔，再看看兩根針。',CK_OKB:'撥好了',
 CP_am:'早上，起床囉！',CP_noon:'中午，吃午餐囉！',CP_pm:'下午，出去玩囉！',CP_night:'晚上，要睡覺囉！',
 DY_I:'一天裡面，什麼先、什麼後？把圖卡從早到晚排好。',DY_am:'早上',DY_noon:'中午',DY_pm:'下午',DY_night:'晚上',
 DY_OK:'排好了！早上、中午、下午、晚上。',DY_OKE:'排好了！早上、中午、晚上。',DY_H1:'太陽剛出來是早上，月亮出來是晚上。',DY_FIRST:'第一',DY_LAST:'最後'
}/*/T9*/);
const PER=h=>h>=5&&h<=10?'am':h>=11&&h<=13?'noon':h>=14&&h<=17?'pm':'night';
function bClock9(play,sp){begin();const a=ARG('clock9');if(a==='day'||(!/^\d/.test(a||'')&&Math.random()<.3))return bDay(play,sp);
 const m=/^(\d{1,2})(?::(\d{1,2}))?/.exec(a||'');let h24,mm;const hard=S.diff==='hard',easy=S.diff==='easy';
 if(m&&+m[1]>=0&&+m[1]<=23){h24=+m[1];mm=Math.round((+(m[2]||0))/5)*5%60}else{h24=pick([7,8,12,15,16,19,20]);mm=hard?pick([0,15,25,30,40,50]):pick([0,30])}
 if(!hard&&mm!==0&&mm!==30)mm=mm<15?0:mm<45?30:0;if(easy)mm=mm;const h=((h24+11)%12)+1;S.last=h;
 const per=PER(h24<=12&&h24>=1&&!m?h24:h24);const step=hard?5:30;
 let ch=((h+rand(2,8)-1)%12)+1,cm=easy?mm:hard?pick([0,10,20,35,45,55].filter(x=>x!==mm)):(mm?0:30);if(ch===h)ch=h%12+1;
 const say0=`${h}點${mm===30&&!hard?'半':mm?mm+'分':''}`;
 P(`撥到 <b class="kw">${{am:'早上',noon:'中午',pm:'下午',night:'晚上'}[per]} ${h}:${String(mm).padStart(2,'0')}</b>`,[T.CK_I,_(),say0,{pause:200},easy?T.CK_EASY:T.CK_DO],sp);
 play.innerHTML=`<div class="s9clk${land()?' land':''}"><div class="s9face"><svg viewBox="0 0 200 200" aria-hidden="true"></svg></div><div class="s9cside"><span class="s9per">${A9.day(per)}<small>${T['DY_'+per]}</small></span><button class="s9okb s9ckok" aria-label="撥好了">${T.CK_OKB}</button></div></div>`;
 const face=$('.s9face',play),svg=$('svg',face),okb=$('.s9ckok',play);let dragK=null,done=false;
 const draw=()=>{const g=uid(),k=uid();const H=((ch%12)+cm/60)*30,M=cm*6;let t='';for(let i=0;i<60;i++){const q=i*6*D2R,r1=i%5?86:81;t+=`<line x1="${(100+Math.sin(q)*r1).toFixed(1)}" y1="${(100-Math.cos(q)*r1).toFixed(1)}" x2="${(100+Math.sin(q)*90).toFixed(1)}" y2="${(100-Math.cos(q)*90).toFixed(1)}" stroke="#B8A8E8" stroke-width="${i%5?1.2:2.6}"/>`}
  let nm='';for(let i=1;i<=12;i++){const q=i*30*D2R;nm+=`<text x="${(100+Math.sin(q)*68).toFixed(1)}" y="${(108-Math.cos(q)*68).toFixed(1)}" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="22" fill="#3A2A6A">${i}</text>`}
  svg.innerHTML=`<defs>${rg(g,'#FFFFFF','#F2ECFF')}${lg(k,'#FF8FB8','#FF5F98')}</defs><circle cx="100" cy="100" r="96" fill="#C9B8F8"/><circle cx="100" cy="100" r="90" fill="url(#${g})"/>${t}${nm}
   <g transform="rotate(${M} 100 100)" class="s9mh"><rect x="96" y="22" width="8" height="84" rx="4" fill="#6FA8FF"/><circle cx="100" cy="24" r="9" fill="#6FA8FF" opacity="${easy?0:.35}"/></g>
   <g transform="rotate(${H} 100 100)" class="s9hh"><rect x="94" y="48" width="12" height="58" rx="6" fill="url(#${k})"/><circle cx="100" cy="50" r="11" fill="#FF8FB8" opacity=".35"/></g><circle cx="100" cy="100" r="8" fill="#FFD24D"/>${hl(60,50,6,14,-40)}`};
 draw();
 const ang=e=>{const r=svg.getBoundingClientRect();const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;return [(Math.atan2(x,-y)/D2R+360)%360,Math.hypot(x,y)/(r.width/2)]};
 svg.style.touchAction='none';
 svg.addEventListener('pointerdown',e=>{if(S.lock||done)return;const [an,rr]=ang(e);const dh=Math.abs(((an-((ch%12)+cm/60)*30)+540)%360-180),dm=Math.abs(((an-cm*6)+540)%360-180);
  dragK=easy?'h':(rr>.62&&dm<40)?'m':(dh<40?'h':(rr>.6?'m':'h'));try{svg.setPointerCapture(e.pointerId)}catch(_){}move(e)});
 const move=e=>{if(!dragK)return;const [an]=ang(e);if(dragK==='h'){ch=Math.round(an/30)%12||12}else{cm=Math.round(an/6/step)*step%60}draw()};
 svg.addEventListener('pointermove',move);svg.addEventListener('pointerup',()=>{if(dragK)tone(700,0,.06,'triangle',.05);dragK=null});svg.addEventListener('pointercancel',()=>dragK=null);
 okb.onclick=()=>{if(S.lock||done)return;if(ch===h&&cm===mm){done=true;okMark(face);OK(face,[T['CP_'+per]]);return}W(face)};
 S.hint=m=>{if(m===1)PS(hard?T.CK_HM:T.CK_H1);else{PS(OLD.glow);glow(face);ch=h;if(!hard)cm=mm;draw()}};
 S.__auto=()=>{ch=h;cm=mm;draw();okb.click()}}
function bDay(play,sp){const ks=S.diff==='easy'?['am','noon','night']:['am','noon','pm','night'];
 P('從<b class="kw">早</b>排到<b class="kw">晚</b>',[T.DY_I],sp);
 play.innerHTML=`<div class="s9day${land()?' land':''}"><div class="s9slots">${ks.map((k,i)=>`<button class="s9sl" data-k="${i}" aria-label="第${i+1}"><i>${i===0?T.DY_FIRST:i===ks.length-1?T.DY_LAST:i+1}</i><span class="s9zin"></span></button>`).join('')}</div>
  <div class="s9ttray">${shuffle(ks.map((k,i)=>[k,i])).map(([k,i])=>`<button class="s9tc s9dyc" data-i="${i}" data-p="${k}" aria-label="${T['DY_'+k]}">${A9.day(k)}<b>${T['DY_'+k]}</b></button>`).join('')}</div></div>`;
 const slots=$$('.s9sl',play),cards=$$('.s9tc',play);let sel=null,left=ks.length;
 const put=(c,s)=>{if(S.lock||c.disabled)return;sel=null;cards.forEach(x=>x.classList.remove('s9sel'));if(c.dataset.i!==s.dataset.k){W(c);return}c.disabled=true;putIn(c,$('.s9zin',s));s.classList.add('on');left--;tone(600+left*40,0,.12,'triangle',.08);
  if(!left){okMark($('.s9slots',play));OK($('.s9slots',play),[ks.length===4?T.DY_OK:T.DY_OKE]);return}SAY([T['DY_'+c.dataset.p]])};
 cards.forEach(c=>drag9(c,{targets:()=>slots.filter(s=>!s.classList.contains('on')),onDrop:s=>put(c,s),onTap:()=>{if(c.disabled)return;cards.forEach(x=>x.classList.remove('s9sel'));sel=c;c.classList.add('s9sel');SAY([T['DY_'+c.dataset.p]])},canStart:()=>!c.disabled}));
 slots.forEach(s=>s.onclick=()=>{if(sel)put(sel,s)});
 S.hint=m=>{const nx=slots.find(s=>!s.classList.contains('on'));if(m===1)PS(T.DY_H1);else if(nx){PS(OLD.glow);glow(cards.find(c=>c.dataset.i===nx.dataset.k));glow(nx)}};
 S.__auto=()=>slots.forEach(s=>{const c=cards.find(x=>x.dataset.i===s.dataset.k);if(c&&!c.disabled&&!S.lock)put(c,s)})}
/* ---------- 接進遊戲 ---------- */
const B9={spin9:bSpin,find9:bFind,home9:bHome,month9:bMonth,tall9:bTall,temp9:bTemp,chart9:bChart,land9:bLand,pin9:bPin9,clock9:bClock9};
Object.keys(B9).forEach(t=>{BUILD[t]=function(play,sp){try{return B9[t](play,sp)}catch(e){console.log('learn9',t,e);try{S.__auto=null;return BUILD.quiz(play,sp,'')}catch(_){}}}});
try{Object.assign(TNAME,{spin9:'轉轉地球',find9:'地圖找一找',home9:'送動物回家',month9:'月份排排站',tall9:'比高矮長短',temp9:'比冷熱',chart9:'圖示圖表',land9:'熱氣球降落',pin9:'拼拼看',clock9:'時鐘和一天',quest9:'大冒險'})}catch(e){}
try{REVOK.push(...Object.keys(B9))}catch(e){}
const CLS9={pin9:'zy',month9:'ma',tall9:'ma',temp9:'ma',chart9:'ma',clock9:'ma',spin9:'life',find9:'life',home9:'life',land9:'life'};
window.__s9cls=q=>{try{let t=String(q||'');if(t.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+t.slice(4));t=e?String(e.t):''}return CLS9[t.split(':')[0]]||''}catch(e){return ''}};
const hook=()=>{try{const H=window.__h22;if(!H||H.__s9t)return !!H;const o=H.cls;H.cls=q=>window.__s9cls(q)||(typeof o==='function'?o(q):'');H.__s9t=1;return true}catch(e){return false}};
if(!hook())setTimeout(hook,0);
window.__s9t={T,B9,CONT9,OCN9,RINGS,TWR,TWC,mapSVG,mapPick,mapXY,mkGlobe,proj,A9,anArt,ANN,drag9,star,uid,lg,rg,hl,eyes,blush,SV,nest,art9,MX,MY,MW,MH,FLAT,TWFLAT,whatAt,svgLL,PIN9,mCard,SEA};

/* ---------- 樣式（只有淡入、移動、亮光；角色不放大縮小） ---------- */
const st=document.createElement('style');st.id='m8te-css';st.textContent=`
.s9dg{touch-action:none;-webkit-user-select:none;user-select:none;cursor:grab}
.s9drag{z-index:40;position:relative;transition:none!important;box-shadow:0 10px 24px rgba(60,30,120,.28)!important;cursor:grabbing}
.s9over{box-shadow:0 0 0 4px #FFD24D,0 0 18px #FFE27A!important}
.s9sel{box-shadow:0 0 0 4px #FFD24D!important}
.s9ok{box-shadow:0 0 0 4px #6FE3A8,0 0 18px rgba(111,227,168,.8)!important;border-radius:18px}
.gone,.gone9{opacity:0!important;pointer-events:none}
.s9fly{position:fixed;z-index:60;pointer-events:none;display:grid;place-items:center;font-size:40px;color:#4A2A7A;font-weight:700}.s9fly svg{width:100%;height:100%}
.s9nums{display:flex;gap:clamp(10px,2.4vmin,20px);justify-content:center;flex-wrap:wrap;margin-top:6px}
.s9num{min-width:clamp(64px,12vmin,96px);min-height:clamp(56px,11vmin,84px);border-radius:20px;border:3px solid #fff;background:linear-gradient(#B99CFF,#8C6CF0);color:#fff;font:800 clamp(30px,6vmin,46px)/1 var(--latin,'Baloo 2',sans-serif);box-shadow:0 4px 0 #6A4AC8;animation:s9in .35s both}
@keyframes s9in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.s9okb{min-width:112px;min-height:56px;padding:0 22px;border-radius:999px;border:3px solid #fff;background:linear-gradient(#FFE27A,#FFB83A);color:#6A3A00;font-weight:800;font-size:clamp(18px,3.2vmin,24px);box-shadow:0 4px 0 #D88A1A}
.s9in{position:static!important}
/* spin9 */
.s9spin{display:grid;grid-template-columns:auto auto;grid-template-rows:auto auto;align-items:center;justify-content:center;gap:clamp(6px,2vmin,18px);width:fit-content;max-width:100%;margin:auto;box-sizing:border-box;padding:clamp(8px,2vmin,16px);border-radius:26px;background:radial-gradient(circle at 30% 40%,#3A3290,#1E1A5A 70%);box-shadow:0 4px 18px rgba(20,10,60,.35)}   /* 太空小窗：背景場景的太陽不會搶走「太陽在左邊」 */
.s9sun{width:clamp(70px,15vmin,130px);border:none;cursor:pointer}.s9sun svg{width:100%;display:block}.s9spin.back .s9sun{grid-column:2;grid-row:1}.s9spin.back .s9gw{grid-column:1;grid-row:1}
.s9gw{width:min(56vmin,400px);aspect-ratio:1}.s9spin.land .s9gw{width:min(calc(100vh - 200px),400px)}
.s9globe{width:100%;height:100%}.s9globe svg{width:100%;height:100%;display:block;cursor:grab}
.s9globe.flip .s9gc,.s9globe.flip .s9gm{transform:none}.s9globe.flip g[clip-path]{transform:scaleX(-1)}
.s9side{grid-column:1/3;display:flex;flex-direction:column;align-items:center;gap:8px}.s9spin.land{grid-template-columns:auto auto auto}.s9spin.land .s9side{grid-column:auto}
.s9arr{display:flex;gap:18px}.s9rb{width:64px;height:56px;border-radius:18px;border:3px solid #fff;background:linear-gradient(#C9B8F8,#8C6CF0);color:#fff;font-size:24px;box-shadow:0 4px 0 #6A4AC8}
.s9spin.back .s9arr{display:none}
.s9dn{display:flex;gap:14px}.s9dc{display:flex;flex-direction:column;align-items:center;gap:2px;width:clamp(96px,18vmin,140px);border-radius:22px;border:3px solid #fff;background:linear-gradient(#FFFFFF,#EFE8FF);padding:8px;box-shadow:0 4px 0 rgba(90,60,160,.18)}
.s9dc svg{width:70%}.s9dc b{font-size:clamp(18px,3vmin,24px);color:#4A2A7A}
.s9pt{animation:s9pu 1.6s ease-in-out infinite}@keyframes s9pu{50%{opacity:.35}}
/* find9 */
.s9find{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}.s9find.land{flex-direction:row;justify-content:center}
.s9mapw{position:relative;width:min(100%,900px,calc((100vh - 300px)*2.24));min-width:300px}.s9find.land .s9mapw{width:min(78vw,calc((100vh - 130px)*2.24))}
.s9map{width:100%;display:block;border-radius:14px;box-shadow:0 4px 14px rgba(20,10,60,.25);cursor:pointer;touch-action:manipulation}
.s9map .s9on{font-size:7px;font-weight:800;fill:#fff;opacity:.9}
.s9map .s9ct.s9hv{stroke:#fff;stroke-width:1.6}.s9map .s9ct.s9fl{animation:s9fl 1.4s ease-in-out 2}.s9map .s9ct.s9got{stroke:#6FE3A8;stroke-width:2.2;filter:drop-shadow(0 0 3px #6FE3A8)}
@keyframes s9fl{50%{stroke:#fff;stroke-width:2.4;filter:brightness(1.1)}}
.s9map .s9lab text{font-size:7.5px;font-weight:800;fill:#4A2A7A}.s9map .s9lab.keep rect{fill:#DFFFEF}
.s9ring{position:absolute;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:5px solid #FFE27A;box-shadow:0 0 16px #FFE27A;pointer-events:none;animation:s9pu 1s ease-in-out infinite}
.s9tray{display:flex;align-items:center;justify-content:center}.s9bal{width:clamp(70px,13vmin,110px);border-radius:20px;background:rgba(255,255,255,.55);padding:4px}.s9bal svg{width:100%;display:block}
/* home9 */
.s9home{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9home.land{flex-direction:row;justify-content:center}
.s9zones{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(6px,1.6vmin,14px);width:min(100%,760px)}.s9home.n2 .s9zones{grid-template-columns:repeat(2,minmax(0,1fr))}
.s9home.land .s9zones{width:min(68vw,760px)}.s9home.land.n4 .s9zones{grid-template-columns:repeat(4,minmax(0,1fr))}
.s9zone{position:relative;border:none;border-radius:20px;overflow:hidden;min-height:clamp(96px,22vmin,180px);padding:0;box-shadow:0 4px 0 rgba(60,40,120,.18);background:#fff}
.s9zbg{position:absolute;inset:0;display:block}.s9zbg svg{width:100%;height:100%;display:block}
.s9zone>b,.s9zt>b{position:absolute;left:8px;top:6px;background:rgba(255,255,255,.92);border-radius:12px;padding:1px 10px;font-size:clamp(16px,2.6vmin,20px);color:#4A2A7A;z-index:1}
.s9zin{position:absolute;left:0;right:0;bottom:4px;display:flex;justify-content:center;gap:2px;flex-wrap:wrap}
.s9zone.split{display:grid;grid-template-rows:1fr 1fr}.s9zone.split .s9zt{position:relative;border:none;background:transparent;min-height:0}.s9zone.split .s9zt+.s9zt{border-top:3px dashed #7FB8E8}
.s9lost{display:flex;gap:clamp(6px,1.6vmin,14px);flex-wrap:wrap;justify-content:center}.s9home.land .s9lost{flex-direction:column;max-height:calc(100vh - 160px);flex-wrap:wrap}
.s9an{width:clamp(64px,13vmin,100px);aspect-ratio:1;border-radius:20px;border:3px solid #fff;background:linear-gradient(#FFFFFF,#F2ECFF);box-shadow:0 4px 0 rgba(90,60,160,.18);padding:4px}.s9an svg{width:100%;height:100%;display:block}
.s9zin .s9an{width:clamp(46px,8vmin,70px);border-width:2px;box-shadow:none;background:rgba(255,255,255,.75);animation:s9bob 2.4s ease-in-out infinite}
@keyframes s9bob{50%{transform:translateY(-4px)}}
/* month9 */
.s9mon,.s9sea{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9mon.land,.s9sea.land{flex-direction:row;justify-content:center}
.s9cal{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:clamp(4px,1vmin,8px);width:min(100%,720px)}.s9mon.land .s9cal{width:min(64vw,720px)}
.s9ms{aspect-ratio:80/84;border-radius:14px;border:3px dashed #B99CFF;background:rgba(255,255,255,.5);padding:0;display:grid;place-items:center;min-height:44px}.s9ms.fix{border:none;background:none}.s9ms svg{width:100%;display:block}.s9ms.on{border-style:solid;border-color:#6FE3A8}
.s9mtray{display:flex;gap:clamp(6px,1.4vmin,12px);flex-wrap:wrap;justify-content:center;max-width:min(100%,720px)}.s9mon.land .s9mtray,.s9sea.land .s9mtray{max-width:30vw}
.s9mc{width:clamp(58px,11vmin,92px);aspect-ratio:80/84;border:none;background:none;padding:0}.s9mc svg{width:100%;display:block;filter:drop-shadow(0 3px 0 rgba(90,60,160,.18))}
.s9ms .s9mc{width:100%}
.s9bsk{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(6px,1.4vmin,12px);width:min(100%,760px)}.s9sea.land .s9bsk{width:min(62vw,760px)}
.s9bk{position:relative;border-radius:22px;border:3px solid #fff;background:linear-gradient(#FFFFFF,#F2ECFF);min-height:clamp(120px,26vmin,220px);display:flex;flex-direction:column;align-items:center;padding:6px 4px;box-shadow:0 4px 0 rgba(90,60,160,.18)}
.s9bk.spring{background:linear-gradient(#FFF0F6,#FFD0E4)}.s9bk.summer{background:linear-gradient(#FFFBE0,#FFEFA0)}.s9bk.autumn{background:linear-gradient(#FFF2E4,#FFD8B0)}.s9bk.winter{background:linear-gradient(#EEF8FF,#D0ECFF)}
.s9bi{width:clamp(36px,7vmin,56px)}.s9bi svg{width:100%;display:block}.s9bk b{font-size:clamp(16px,2.6vmin,22px);color:#4A2A7A}
.s9bk .s9zin{position:static;margin-top:4px}.s9bk .s9mc{width:clamp(34px,6.4vmin,52px)}
/* tall9 */
.s9tall,.s9day,.s9tmp.ord{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9tall.land,.s9day.land,.s9tmp.ord.land{flex-direction:row;justify-content:center}
.s9slots{display:flex;gap:clamp(6px,1.4vmin,12px);justify-content:center}
.s9sl{position:relative;width:clamp(70px,14vmin,128px);min-height:clamp(96px,19vmin,170px);border-radius:18px;border:3px dashed #B99CFF;background:rgba(255,255,255,.55);padding:22px 4px 4px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
.s9sl>i{position:absolute;top:2px;left:0;right:0;font-style:normal;font-weight:800;font-size:clamp(14px,2.2vmin,18px);color:#7A5AB0}.s9sl.on{border-style:solid;border-color:#6FE3A8}
.s9sl .s9zin{position:static}.s9sl .s9tc{width:100%;box-shadow:none;border:none;background:transparent}
.s9ttray{display:flex;gap:clamp(6px,1.4vmin,12px);flex-wrap:wrap;justify-content:center}
.s9tc{width:clamp(70px,14vmin,128px);border-radius:18px;border:3px solid #fff;background:linear-gradient(#FFFFFF,#EEF6FF);padding:4px;box-shadow:0 4px 0 rgba(90,60,160,.18);display:flex;flex-direction:column;align-items:center}
.s9tc svg{width:100%;display:block;aspect-ratio:1}.s9tall.riv .s9tc svg{aspect-ratio:100/60}.s9tc b{font-size:clamp(14px,2.2vmin,18px);color:#2E7A58}.s9tc.s9tap{animation:s9pu2 1.6s ease-in-out infinite}
@keyframes s9pu2{50%{box-shadow:0 0 0 4px #FFE27A}}
.s9blk{display:flex;align-items:flex-end;justify-content:center;gap:clamp(10px,3vmin,30px);width:100%}
.s9bm{display:flex;align-items:flex-end;gap:6px;height:min(50vh,360px);background:linear-gradient(#DDF4FF,#F6FCFF);border-radius:20px;padding:10px 14px;box-sizing:border-box}
.s9bmt{height:calc(var(--h)*min(6.2vh,44px));aspect-ratio:1}.s9bmt svg{width:100%;height:100%;display:block}
.s9col{width:min(6.2vh,44px);height:calc(var(--h)*min(6.2vh,44px));border:3px dashed #FFB33A;border-radius:8px;display:flex;flex-direction:column-reverse;cursor:pointer;min-width:44px}
.s9col i{display:block;width:100%;aspect-ratio:1}.s9col i svg{width:100%;height:100%;display:block}
.s9bside{display:flex;flex-direction:column;align-items:center;gap:10px}.s9pile{display:flex;flex-direction:column;border:none;background:rgba(255,255,255,.6);border-radius:16px;padding:6px;width:64px}.s9pile svg{width:100%}
/* temp9 */
.s9tmp{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9tmp.land{flex-direction:row;justify-content:center}
.s9ths{display:flex;gap:clamp(10px,3vmin,30px);justify-content:center;align-items:flex-end}
.s9th{position:relative;border:none;background:rgba(255,255,255,.6);border-radius:18px;padding:6px 10px;width:clamp(64px,11vmin,96px)}.s9th svg{width:100%;display:block}
.s9th .s9tok{position:absolute;right:-18px;top:-6px;width:44px}
.s9thw{display:flex;flex-direction:column;align-items:center;gap:6px}
.s9ts{width:clamp(86px,16vmin,130px);min-height:clamp(70px,12vmin,100px);border-radius:16px;border:3px dashed #B99CFF;background:rgba(255,255,255,.55);padding:2px;position:relative}.s9ts.on{border-style:solid;border-color:#6FE3A8}.s9ts .s9zin{position:static}.s9ts .s9pc{width:100%;box-shadow:none}
.s9ttk{display:flex;justify-content:center}.s9tok{width:clamp(64px,12vmin,96px);border:none;background:rgba(255,255,255,.6);border-radius:50%;padding:6px}.s9tok svg{width:100%;display:block}
.s9pc{width:clamp(86px,16vmin,130px);border-radius:16px;border:3px solid #fff;background:#fff;padding:3px;box-shadow:0 4px 0 rgba(90,60,160,.18);display:flex;flex-direction:column;align-items:center}
.s9pc b{font-size:clamp(14px,2.2vmin,17px);color:#4A2A7A}
.s9pl{position:relative;display:block;width:100%;aspect-ratio:160/100;border-radius:12px;overflow:hidden}.s9pl>svg{width:100%;height:100%;display:block}
.s9pl .s9dk{position:absolute;inset:0;background:rgba(30,24,90,.55)}.s9pl .s9mo,.s9pl .s9su{position:absolute;right:4%;top:4%;width:30%}.s9pl .s9mo svg,.s9pl .s9su svg{width:100%;display:block}
.s9thc svg{height:clamp(80px,15vmin,130px);width:auto!important;aspect-ratio:auto!important}
/* chart9 */
.s9cht{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}.s9cht.land{flex-direction:row;justify-content:center;align-items:flex-end;flex-wrap:wrap}
.s9park{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:min(100%,640px);background:linear-gradient(#E8FFE8,#C8F0C8);border-radius:18px;padding:8px}.s9cht.land .s9park{max-width:40vw}.s9park.done{display:none}
.s9it{border:none;background:rgba(255,255,255,.7);border-radius:14px;padding:3px;width:clamp(50px,9vmin,72px);aspect-ratio:1}.s9it svg{width:100%;height:100%;display:block}
.s9cols{display:flex;gap:clamp(10px,3vmin,26px);align-items:flex-end;justify-content:center}
.s9cc{display:flex;flex-direction:column;align-items:center;border:none;background:rgba(255,255,255,.6);border-radius:16px;padding:6px;gap:4px}.s9cc.ask{animation:s9pu2 1.6s infinite}
.s9cells{display:flex;flex-direction:column-reverse;gap:2px}.s9cells i{width:clamp(44px,8vmin,64px);height:clamp(22px,min(4.4vmin,calc((100vh - 340px)/var(--r))),40px);min-height:16px;border:2px dashed #D0C4F0;border-radius:6px;display:grid;place-items:center;box-sizing:border-box}
.s9cells i.on{border:2px solid #fff;background:#fff}.s9cells i svg{height:100%;width:auto}
.s9clab{display:flex;flex-direction:column;align-items:center}.s9clab svg{width:clamp(44px,8vmin,64px);height:auto;border-radius:8px}.s9clab b{font-size:clamp(14px,2.2vmin,17px);color:#4A2A7A}
.s9cq:empty{display:none}
/* land9 */
.s9land{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}
.s9sky{width:min(100%,820px);display:flex;justify-content:center;background:linear-gradient(#BFE6FF,#EAF8FF);border-radius:20px;padding:6px 0}.s9bal.big{width:clamp(80px,15vmin,130px)}
.s9spots{display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:clamp(6px,1.4vmin,12px);width:min(100%,820px)}.s9spots.n2{--n:2}.s9spots.n3{--n:3}.s9spots.n4{--n:4}
.s9sp{position:relative;border:none;border-radius:18px;overflow:hidden;aspect-ratio:1;max-height:calc(100vh - 380px);padding:0;box-shadow:0 4px 0 rgba(60,40,120,.18);min-height:80px}.s9sp svg{width:100%;height:100%;display:block}
.s9sp b{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);background:rgba(255,255,255,.92);border-radius:12px;padding:1px 10px;font-size:clamp(16px,2.6vmin,20px);color:#4A2A7A;white-space:nowrap}.s9sp b:empty{display:none}
.s9land.land{flex-direction:row;align-items:stretch}.s9land.land .s9sky{width:auto;flex-direction:column;justify-content:center;padding:6px}.s9land.land .s9spots{width:min(70vw,calc((100vh - 140px)*var(--n,4)))}.s9land.land .s9sp{max-height:none}
/* pin9 */
.s9pin{display:flex;flex-direction:column;align-items:center;gap:clamp(8px,2.4vmin,22px);width:100%}
.s9pinrow{display:flex;align-items:center;justify-content:center;gap:clamp(10px,3vmin,28px)}
.s9cons,.s9tones{display:flex;flex-direction:column;gap:12px}.s9tones:empty{display:none}
.s9zy{width:clamp(80px,17vmin,150px);min-height:clamp(80px,17vmin,150px);border-radius:26px;display:grid;place-items:center;font-size:clamp(46px,10vmin,90px);font-weight:700;color:#4A2A7A;border:3px solid #fff;box-shadow:0 5px 0 rgba(90,60,160,.25);padding:6px 0;box-sizing:border-box}
.s9c{background:linear-gradient(#FFD0E4,#FF9FC8)}.s9v{background:linear-gradient(#DDF4FF,#A8DDFF);outline:3px dashed #6FB8F0;outline-offset:-10px}
.s9v.merged{outline:none;background:linear-gradient(#FFF6D0,#FFE27A);font-size:clamp(36px,7.4vmin,62px)}
.s9tk{width:clamp(56px,10vmin,80px);height:clamp(56px,10vmin,80px);border-radius:20px;border:3px solid #fff;background:linear-gradient(#E6FFE8,#9FE8B8);font-size:clamp(34px,7vmin,56px);color:#2E7A58;font-weight:800;box-shadow:0 4px 0 rgba(46,122,88,.3)}.s9tk:disabled{opacity:.45}
.s9pin.hard .s9cons{flex-direction:row}.s9pin.hard .s9zy{width:clamp(72px,13vmin,110px);min-height:clamp(72px,13vmin,110px)}
.s9arw{width:clamp(40px,7vmin,64px);opacity:.9}
@media (max-aspect-ratio:1/1){.s9pin.hard .s9pinrow{flex-direction:column;gap:8px}.s9pin.hard .s9arw{transform:rotate(90deg)}.s9pin.hard .s9tones{flex-direction:row}}
.s9zv{display:inline-flex;flex-direction:column;align-items:center;position:relative;line-height:1.02;vertical-align:middle}.s9zv>span{position:relative;display:block}.s9tm{position:absolute;right:-.62em;top:10%;font-style:normal;font-size:.62em;line-height:1}
.s9pics{display:flex;gap:clamp(10px,2.6vmin,24px);justify-content:center;min-height:clamp(84px,18vmin,150px)}
.s9pic{width:clamp(88px,18vmin,150px);height:clamp(88px,18vmin,150px);border-radius:24px;background:#fff;border:3px solid #E8DEFF;box-shadow:0 5px 0 rgba(90,60,160,.18);padding:8px;animation:s9in .4s both;animation-delay:var(--dl)}
.s9pic svg{width:100%;height:100%}.s9pinq{display:inline-block;width:1.9em;height:1.9em;vertical-align:middle;background:#fff;border-radius:12px;padding:2px}.s9pinq svg{width:100%;height:100%}
/* clock9 */
.s9clk{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9clk.land{flex-direction:row;justify-content:center}
.s9face{width:min(60vmin,340px);aspect-ratio:1}.s9face svg{width:100%;height:100%;display:block;touch-action:none;cursor:grab}.s9clk.land .s9face{width:min(calc(100vh - 170px),340px)}
.s9cside{display:flex;align-items:center;gap:14px}.s9clk.land .s9cside{flex-direction:column}
.s9per{display:flex;flex-direction:column;align-items:center;width:clamp(90px,16vmin,130px)}.s9per svg{width:100%;border-radius:14px}.s9per small{font-size:clamp(16px,2.4vmin,20px);font-weight:800;color:#4A2A7A}
.s9dyc svg{aspect-ratio:120/90!important}
/* temp9 pair、month9 cal／bday */
.s9tmp.pair .s9th{display:flex;flex-direction:column;align-items:center;gap:4px;width:clamp(120px,24vmin,200px);padding:8px}.s9prp{display:block;width:100%;aspect-ratio:1.3;border-radius:12px;overflow:hidden}.s9prp svg{width:100%;height:100%;display:block}
.s9tmp.pair .s9th>svg{width:46%}.s9tmp.pair .s9th b{font-size:clamp(16px,2.6vmin,20px);color:#4A2A7A}.s9tmp.pair .s9th .s9tok{position:absolute;right:-10px;top:-10px;width:52px}
.s9calq{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9calq.land{flex-direction:row;justify-content:center}
.s9cpage{background:#fff;border-radius:18px;padding:8px 10px;box-shadow:0 4px 0 rgba(90,60,160,.18);width:min(92vw,380px)}.s9ch{text-align:center;font-weight:800;color:#4A2A7A;font-size:20px;background:#FFB0CF;border-radius:12px;margin-bottom:4px}.s9ch b{font:800 30px/1.2 var(--latin,'Baloo 2',sans-serif)}
.s9cg{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}.s9cg i{font-style:normal;text-align:center;font:700 clamp(14px,2.4vmin,18px)/1.7 var(--latin,'Baloo 2',sans-serif);color:#5A4A7A;border-radius:8px}.s9cg i.h{font-family:inherit;color:#B07AC8;font-size:clamp(14px,2.4vmin,16px)}
.s9cg i.td{background:#FFE27A;box-shadow:0 0 0 3px #FF8FB8;color:#4A2A7A}
.s9cside2{display:flex;flex-direction:column;align-items:center;gap:10px}.s9sent{font-size:clamp(20px,3.6vmin,30px);font-weight:800;color:#4A2A7A;background:rgba(255,255,255,.9);border-radius:18px;padding:8px 14px;display:flex;align-items:center;gap:6px}
.s9blank{min-width:64px;min-height:56px;border-radius:14px;border:3px dashed #B99CFF;background:#F6F2FF;font:800 30px/1 var(--latin,'Baloo 2',sans-serif);color:#4A2A7A}.s9blank.on{border-style:solid;border-color:#6FE3A8;background:#fff}
.s9ncards{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.s9nc{min-width:60px;min-height:56px;border-radius:16px;border:3px solid #fff;font:800 28px/1 var(--latin,'Baloo 2',sans-serif);color:#fff;box-shadow:0 4px 0 rgba(90,60,160,.25)}.s9nc.m{background:linear-gradient(#FFB0CF,#FF7FAE)}.s9nc.d{background:linear-gradient(#B99CFF,#8C6CF0)}
.s9bd{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.s9bd.land{flex-direction:row;justify-content:center}.s9bdl{display:flex;align-items:flex-end;gap:8px}.s9bear{width:clamp(70px,13vmin,110px)}.s9bear svg{width:100%}
.s9cake{width:clamp(64px,12vmin,96px);border:none;background:rgba(255,255,255,.6);border-radius:18px;padding:4px}.s9cake svg{width:100%;display:block}.s9cake.on{position:absolute;right:-6px;top:-10px;width:50px;background:none}.s9ms.bd{position:relative;border-style:solid;border-color:#fff;background:transparent}
@media (prefers-reduced-motion:reduce){.s9pt,.s9ring,.s9tc.s9tap,.s9cc.ask,.s9zin .s9an,.s9pic,.s9num,.s9map .s9ct.s9fl{animation:none!important}}
body.lite .s9pt,body.lite .s9ring,body.lite .s9zin .s9an,body.lite .s9tc.s9tap,body.lite .s9cc.ask{animation:none!important}
`;document.head.appendChild(st);
}catch(e){console.log('m8te_learn9',e)}
}).toString()+')()')})();
