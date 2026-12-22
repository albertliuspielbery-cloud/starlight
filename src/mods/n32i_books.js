/* ================= 3.2 故事屋新書 2 本（n32i_books.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 《喀啦先生的運動會》（完成第 67 章打開）、《呼呼的睡前小火車》（完成第 70 章打開，那時候呼呼來了）。做法照 n31i_books.js：接在 STORYBOOK 最後面（順序不能改）。
 * 文字照 content32 第五節；不提主角，公主王子共用一份錄音（lines/B32_books.tsv）。
 * 角色：AN 登記 koala32（呼呼，n32e 的 PET66）；喀啦先生 kala、咩咩阿姨 sheep_nurse 在 n32f 登記。場景：BG66（沒有在 CHBG 就補登記）。道具小圖 ICONART['i:b32_*']。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof STORYBOOK==='undefined'||!Array.isArray(STORYBOOK))return;
const A=()=>window.ART32;const inner=s=>String(s||'').replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
// 1. 角色
const AK={koala32:()=>window.PET66?inner(PET66.pose('koala32','normal')):'',kala:()=>A()?A().friendIn('kala','happy'):'',sheep_nurse:()=>A()?A().friendIn('sheep_nurse','happy'):''};
Object.keys(AK).forEach(k=>{try{if(Object.prototype.hasOwnProperty.call(AN,k))return;Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){try{return AK[k]()}catch(e){return ''}}})}catch(e){}});
// 2. 場景
try{const B=window.BG66||{};Object.keys(B).forEach(k=>{if(!CHBG[k])CHBG[k]=(W,H)=>B[k](W,H)});if(window.RD40BG)Object.keys(B).forEach(k=>{if(!RD40BG[k])RD40BG[k]=(W,H)=>B[k](W,H)})}catch(e){console.log('books32 bg',e)}
// 3. 道具小圖
const V=c=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="90" rx="30" ry="4" fill="#3A2A5A" opacity=".14"/>${c}</svg>`;
const EXTRA={
 train:()=>V([[14,'#FF8A80'],[40,'#FFCB4D'],[66,'#7EC6F0']].map(([x,c],i)=>`<rect x="${x}" y="${i?54:44}" width="${i?22:24}" height="${i?26:36}" rx="5" fill="${c}"/><circle cx="${x+6}" cy="84" r="5" fill="#5A5478"/><circle cx="${x+(i?16:18)}" cy="84" r="5" fill="#5A5478"/>`).join('')+`<rect x="18" y="34" width="8" height="12" rx="2" fill="#5A5478"/><circle cx="22" cy="26" r="5" fill="#FFFFFF" opacity=".8"/><circle cx="30" cy="18" r="4" fill="#FFFFFF" opacity=".6"/><rect x="20" y="50" width="14" height="10" rx="2" fill="#E4F6FF"/><path d="M8 88 H92" stroke="#C8B8D8" stroke-width="2"/>`),
 bubble:()=>V([[34,50,16],[60,40,12],[56,66,10],[30,72,8],[72,62,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E8F8FF" stroke="#9AD8F2" stroke-width="1.6"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.28}" fill="#FFFFFF"/>`).join('')),
 hand:()=>V(`<ellipse cx="40" cy="60" rx="14" ry="18" fill="#FFD8C4" transform="rotate(-14 40 60)"/><ellipse cx="60" cy="60" rx="14" ry="18" fill="#FFE4D4" transform="rotate(14 60 60)"/>`+[[30,36,6],[50,30,5],[70,38,6],[44,80,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="#9AD8F2" stroke-width="1.2"/>`).join('')),
 book:()=>V(`<path d="M14 34 Q32 28 50 36 V82 Q32 74 14 80Z" fill="#FFB8CC"/><path d="M86 34 Q68 28 50 36 V82 Q68 74 86 80Z" fill="#BFE6FA"/><path d="M50 36 V82" stroke="#E8D8F0" stroke-width="2"/><path d="M22 46 Q32 42 42 46 M22 56 Q32 52 42 56 M58 46 Q68 42 78 46" stroke="#FFFFFF" stroke-width="2.4" fill="none"/>`),
 moon:()=>V(`<path d="M58 18 a30 30 0 1 0 22 48 a24 24 0 1 1 -22 -48z" fill="#FFE6A0"/><circle cx="46" cy="52" r="3" fill="#F2C860"/><circle cx="54" cy="66" r="2" fill="#F2C860"/><path d="M50 50 q3 2 6 0 M60 50 q3 2 6 0" stroke="#8A6A3A" stroke-width="1.6" fill="none"/>`+[[22,24],[80,22],[26,70]].map(([x,y])=>`<path d="M${x} ${y-5} L${x+1.4} ${y-1.4} L${x+5} ${y} L${x+1.4} ${y+1.4} L${x} ${y+5} L${x-1.4} ${y+1.4} L${x-5} ${y} L${x-1.4} ${y-1.4}Z" fill="#FFF2A8"/>`).join('')),
 flag:()=>V(`<path d="M30 88 V18" stroke="#C8925A" stroke-width="4" stroke-linecap="round"/><path d="M32 20 L76 30 L32 42Z" fill="#FF8A80"/><path d="M32 42 L70 50 L32 60Z" fill="#FFCB4D"/><circle cx="30" cy="16" r="4" fill="#FFCB4D"/>`),
 jump:()=>V(`<path d="M16 76 Q50 18 84 70" stroke="#C8B8E8" stroke-width="3" fill="none" stroke-dasharray="6 6"/><path d="M78 64 L86 72 L74 74Z" fill="#C8B8E8"/><ellipse cx="22" cy="80" rx="10" ry="5" fill="#7EC6F0"/><ellipse cx="80" cy="80" rx="10" ry="5" fill="#7EC6F0"/>`),
 ball:()=>V(`<circle cx="50" cy="54" r="26" fill="#FF8A80"/><path d="M24 54 Q50 66 76 54 Q50 42 24 54Z" fill="#FFFFFF"/><ellipse cx="40" cy="40" rx="7" ry="4" fill="#FFFFFF" opacity=".6"/>`),
 rope:()=>V(`<path d="M8 56 Q30 46 50 56 Q70 66 92 56" stroke="#E8B878" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M8 56 Q30 46 50 56 Q70 66 92 56" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-dasharray="4 6" opacity=".6"/><rect x="46" y="44" width="8" height="22" rx="3" fill="#FF8A80"/>`),
 star:()=>V(`<path d="M50 16 L59 39 L84 40 L64 55 L71 80 L50 65 L29 80 L36 55 L16 40 L41 39Z" fill="#FFD24D"/><circle cx="42" cy="38" r="4" fill="#FFFFFF" opacity=".7"/>`)};
const FROMA={brush:'toothbrush32',pj:'pj32',heart:'heart32',water:'milk32'};
try{Object.keys(EXTRA).forEach(k=>{const key='i:b32_'+k;if(!ICONART[key])Object.defineProperty(ICONART,key,{configurable:true,enumerable:true,get(){return EXTRA[k]()}})});
 Object.keys(FROMA).forEach(k=>{const key='i:b32_'+k;if(!ICONART[key])Object.defineProperty(ICONART,key,{configurable:true,enumerable:true,get(){try{return A()?A().item(FROMA[k]):''}catch(e){return ''}}})});
 if(!ICONART['i:b32_lamp'])Object.defineProperty(ICONART,'i:b32_lamp',{configurable:true,enumerable:true,get(){try{return window.S66?S66.lamp(true):''}catch(e){return ''}}})}catch(e){console.log('books32 icons',e)}
const okA=a=>/^i:/.test(a)||(()=>{try{return Object.prototype.hasOwnProperty.call(AN,a)||!!AN[a]}catch(e){return false}})();
// 4. 書（content32 第五節，文字照抄）
const has=k=>{try{return !!k&&!!CHBG[k]}catch(e){return false}};
const sc=(k,fb)=>has(k)?k:(has(fb)?fb:'hall');
const BOOKS=[
 {id:'kala32',t:'喀啦先生的運動會',c:'kala',g:67,p:[
  [sc('field67','hall'),['kala','i:b32_flag'],'喀啦先生要參加運動會，他先彎彎手肘、彎彎膝蓋。'],
  [sc('field67','hall'),['kala','i:b32_jump'],'第一項：跳遠！膝蓋彎下去，咻，跳出去！'],
  [sc('field67','hall'),['kala','i:b32_ball'],'第二項：丟球！肩膀轉一圈，手臂往前伸。'],
  [sc('field67','hall'),['kala','bunny','bear','i:b32_rope'],'第三項：拔河！大家的手臂一起出力。'],
  [sc('sunny67','hall'),['kala','i:b32_water'],'跑累了，喀啦先生坐下來，喝一口水，休息一下。'],
  [sc('field67','hall'),['kala','bunny','i:b32_heart'],'他跌了一跤，好痛！小朋友馬上去告訴大人。'],
  [sc('field67','hall'),['sheep_nurse','kala','i:b32_heart'],'咩咩阿姨看一看：「沒事了，下次慢慢跑。」'],
  [sc('field67','hall'),['kala','sheep_nurse','bunny','i:b32_star'],'運動會結束，大家一起說：「多運動，骨頭和肌肉都強壯！」']],
  q:[['跌倒了好痛，要怎麼做？',['馬上告訴大人','自己硬撐著繼續跑']],['跑累了，可以怎麼做？',['坐下來喝水休息','一直跑不休息']]]},
 {id:'train32',t:'呼呼的睡前小火車',c:'koala32',g:70,p:[
  [sc('night70','hall'),['koala32','i:b32_train'],'晚上到了，小無尾熊呼呼的睡前小火車要出發囉！'],
  [sc('bathN69','hall'),['koala32','i:b32_bubble'],'第一節車廂：洗澎澎，洗得香香的。'],
  [sc('bathN69','hall'),['koala32','i:b32_hand'],'第二節車廂：上廁所，再洗洗手。'],
  [sc('bathN69','hall'),['koala32','i:b32_brush'],'第三節車廂：刷牙，上面下面、裡面外面都刷到。'],
  [sc('night70','hall'),['koala32','i:b32_pj'],'第四節車廂：換上軟軟的睡衣。'],
  [sc('night70','hall'),['koala32','i:b32_book'],'第五節車廂：選一本故事書，請大人念給呼呼聽。'],
  [sc('night70','hall'),['koala32','i:b32_lamp'],'最後一節車廂：關大燈，開小夜燈，說晚安。'],
  [sc('night70','hall'),['koala32','i:b32_moon'],'嘟嘟——小火車開進夢裡，呼呼閉上眼睛囉。明天早上見！']],
  q:[['刷牙的時候，要刷哪裡？',['上面下面、裡面外面都刷到','只刷前面一點點']],['睡前最後一節車廂要做什麼？',['關大燈，開小夜燈，說晚安','再玩一下平板']]]}];
BOOKS.forEach(B=>{if(STORYBOOK.some(x=>x&&x.id===B.id))return;STORYBOOK.push({id:B.id,t:B.t,c:B.c,g:B.g,s32:1,p:B.p.map(([k,a,t])=>[k,a.map(x=>okA(x)?x:(console.log('books32 no AN',x),'bunny')),t]),q:B.q.map(([q,o])=>[q,o.slice()])})});
window.__books32={ids:BOOKS.map(b=>b.id),idx:STORYBOOK.map((b,i)=>b&&b.s32?i:-1).filter(i=>i>=0)};
}catch(e){console.log('n32i_books',e)}}).toString()+')()')})();
