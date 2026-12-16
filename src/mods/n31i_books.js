/* ================= 3.1 故事屋新書 2 本（n31i_books.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 《教室裡的小倉鼠》（完成第 61 章打開）、《安靜的小鈴鐺》（完成第 64 章打開）。做法照 n30i_books.js：接在 STORYBOOK 最後面（順序不能改）。
 * 文字照 content31 v2 第五節；不提主角，公主王子共用一份錄音（lines/B31_books.tsv）。
 * 角色：AN 登記 owl_teacher、hamster31（豆豆，n31e 的 PET61）；小兔妮妮 bunny30 沿用第十季。場景：BG61（沒有在 CHBG 就補登記）。道具小圖 ICONART['i:b31_*']（ART31.item）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof STORYBOOK==='undefined'||!Array.isArray(STORYBOOK))return;
const A=()=>window.ART31;const inner=s=>String(s||'').replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
// 1. 角色
const AK={owl_teacher:()=>A()?A().friendIn('owl_teacher','happy'):'',hamster31:()=>window.PET61?inner(PET61.pose('hamster31','normal')):''};
Object.keys(AK).forEach(k=>{try{if(Object.prototype.hasOwnProperty.call(AN,k))return;Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){try{return AK[k]()}catch(e){return ''}}})}catch(e){}});
// 2. 場景
try{const B=window.BG61||{};Object.keys(B).forEach(k=>{if(!CHBG[k])CHBG[k]=(W,H)=>B[k](W,H)});if(window.RD40BG)Object.keys(B).forEach(k=>{if(!RD40BG[k])RD40BG[k]=(W,H)=>B[k](W,H)})}catch(e){console.log('books31 bg',e)}
// 3. 道具小圖
const EXTRA={
 box:()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="90" rx="34" ry="4" fill="#3A2A5A" opacity=".14"/><path d="M18 46 H82 V84 Q82 88 78 88 H22 Q18 88 18 84Z" fill="#E8B87A"/><path d="M14 40 H86 L82 50 H18Z" fill="#F2CC94"/><path d="M50 50 V88" stroke="#C8925A" stroke-width="2"/><g transform="translate(60 40) rotate(14)"><path d="M-9 6 Q-10 -8 0 -10 Q10 -8 9 6 L12 9 H-12Z" fill="#FFCB4D"/><circle cx="0" cy="11" r="2.6" fill="#C8902A"/></g><g class="a31xst"><path d="M76 24 q6 4 4 10" stroke="#FFCB4D" stroke-width="2" fill="none"/></g></svg>`,
 peek:()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="90" rx="38" ry="4" fill="#3A2A5A" opacity=".14"/><path d="M14 86 Q14 40 50 36 Q86 40 86 86Z" fill="#E8C090"/><path d="M26 86 Q26 54 50 52 Q74 54 74 86Z" fill="#8A6A4A"/><ellipse cx="50" cy="80" rx="20" ry="14" fill="#F2B872"/><ellipse cx="50" cy="86" rx="12" ry="5" fill="#FFF4E2"/><circle cx="50" cy="70" r="3" fill="#FFB0C0"/><path d="M30 50 q6 -8 12 0 M58 50 q6 -8 12 0" stroke="#C8985A" stroke-width="2" fill="none"/></svg>`};
const ICK=['bell','drum','trumpet','wheel','water','chart','nest','heart','cup','star','sticks'];
try{ICK.forEach(k=>{const key='i:b31_'+k;if(ICONART[key])return;Object.defineProperty(ICONART,key,{configurable:true,enumerable:true,get(){try{return A()?A().item(k):''}catch(e){return ''}}})});
 Object.keys(EXTRA).forEach(k=>{const key='i:b31_'+k;if(!ICONART[key])Object.defineProperty(ICONART,key,{configurable:true,enumerable:true,get(){return EXTRA[k]()}})})}catch(e){console.log('books31 icons',e)}
// 第 64 章注音圖卡「鼓棒」：A31 資料用 🥁（鼓）的圖 → 換成鼓棒（i:b31_sticks）。A31 改資料以後這段就不會做事。
// 注音看圖的動物也都用圓潤全身的圖（原本貓、馬、老虎、老鼠、熊、獅子是只有頭的 emoji 圖）
try{const R=k=>()=>{try{return window.ROUND31?ROUND31.body(k,'stand'):''}catch(e){return ''}};const MKB=(k,o)=>()=>{try{return window.__MK31?__MK31(k,o):''}catch(e){return ''}};
 const FB={'i:b31_bear':MKB('bear',{cl:'#7EC6F0'}),'i:b31_lion':R('lion')};Object.keys(FB).forEach(key=>{if(!ICONART[key])Object.defineProperty(ICONART,key,{configurable:true,enumerable:true,get(){return FB[key]()}})})}catch(e){}
try{const Z=window.__s11data&&__s11data.ZY;const MAP={'鼓棒':['🥁','i:b31_sticks'],'貓':['🐱','🐈'],'馬':['🐴','🐎'],'虎':['🐯','🐅'],'鼠':['🐭','🐀'],'熊':['🐻','i:b31_bear'],'獅':['🦁','i:b31_lion'],'獅子':['🦁','i:b31_lion']};
 if(Z)Object.keys(MAP).forEach(w=>{if(Z[w]&&Z[w].p===MAP[w][0])Z[w].p=MAP[w][1]})}catch(e){}
// 書頁的角色都要在 AN 裡（沒有的話印出英文字）：檢查不到就換成小兔
const okA=a=>/^i:/.test(a)||(()=>{try{return Object.prototype.hasOwnProperty.call(AN,a)||!!AN[a]}catch(e){return false}})();
// 4. 書（content31 v2 第五節）
const has=k=>{try{return !!k&&!!CHBG[k]}catch(e){return false}};
const sc=(k,fb)=>has(k)?k:(has(fb)?fb:'hall');
const BOOKS=[
 {id:'hamster31',t:'教室裡的小倉鼠',c:'hamster31',g:61,p:[
  [sc('class61','hall'),['hamster31','i:b31_nest'],'星星班的教室角落，住著一隻小倉鼠，牠叫豆豆。'],
  [sc('class61','hall'),['hamster31','i:b31_wheel'],'豆豆白天喜歡睡覺，到了晚上，才起來跑滾輪。'],
  [sc('class61','hall'),['owl_teacher','hamster31','i:b31_water'],'小朋友都好想摸豆豆。博博老師說：「先洗手，再輕輕地、慢慢地摸；摸完了，也要洗手喔。」'],
  [sc('class61','hall'),['bunny','kitten','i:b31_chart'],'大家排好照顧表，每天輪一個人，幫豆豆換清水。'],
  [sc('class61','hall'),['bunny30','hamster31','i:b31_cup'],'輪到小兔妮妮的時候，她把水換好，還小聲說：「豆豆早安。」'],
  [sc('class61','hall'),['bear','kitten','i:b31_nest'],'有一天，豆豆的小窩亂七八糟，大家一起幫牠整理乾淨。'],
  [sc('class61','hall'),['bunny','i:b31_peek'],'豆豆鑽回窩裡，只露出圓圓的小屁股，大家都笑了。'],
  [sc('class61','hall'),['owl_teacher','bunny30','hamster31','i:b31_heart'],'原來，一起照顧一個小生命，每個人都會變得更溫柔。']],
  q:[['摸豆豆之前，要先做什麼？',['先洗手，再輕輕地摸','直接把牠抓起來']],['豆豆白天喜歡做什麼？',['睡覺','跑滾輪']]]},
 {id:'bell31',t:'安靜的小鈴鐺',c:'owl_teacher',g:64,p:[
  [sc('music61','hall'),['i:b31_bell'],'樂器教室裡，有一個小小的鈴鐺，它的聲音小小的。'],
  [sc('music61','hall'),['i:b31_drum','i:b31_trumpet'],'大鼓咚咚咚，好大聲；小喇叭叭叭叭，好響亮。'],
  [sc('music61','hall'),['i:b31_bell'],'小鈴鐺想：「我的聲音這麼小，大家一定聽不到。」'],
  [sc('rehearsal62','hall'),['i:b31_box'],'藝術節快到了，樂器們一起練習，小鈴鐺卻躲在箱子裡。'],
  [sc('rehearsal62','hall'),['owl_teacher','i:b31_drum'],'練習的時候，博博老師說：「咦？好像少了什麼？」'],
  [sc('rehearsal62','hall'),['owl_teacher','i:b31_box'],'大家安靜下來，聽見箱子裡傳來小小的「叮鈴」。'],
  [sc('concert61','hall'),['i:b31_bell','i:b31_star'],'原來，沒有小鈴鐺，音樂就少了亮晶晶的聲音。'],
  [sc('stage65','hall'),['owl_teacher','i:b31_bell'],'藝術節那天，小鈴鐺站在最前面，叮鈴叮鈴，大家都笑了。']],
  q:[['大家安靜下來的時候，聽到了什麼？',['小鈴鐺的叮鈴聲','大鼓的咚咚聲']],['小鈴鐺的聲音小小的，就不重要嗎？',['每個聲音都很重要','聲音小就不重要']]]}];
BOOKS.forEach(B=>{if(STORYBOOK.some(x=>x&&x.id===B.id))return;STORYBOOK.push({id:B.id,t:B.t,c:B.c,g:B.g,s31:1,p:B.p.map(([k,a,t])=>[k,a.map(x=>okA(x)?x:(console.log('books31 no AN',x),'bunny')),t]),q:B.q.map(([q,o])=>[q,o.slice()])})});
window.__books31={ids:BOOKS.map(b=>b.id),idx:STORYBOOK.map((b,i)=>b&&b.s31?i:-1).filter(i=>i>=0)};
}catch(e){console.log('n31i_books',e)}}).toString()+')()')})();
