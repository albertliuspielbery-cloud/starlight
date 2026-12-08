/* ================= 3.0 故事屋新書 2 本（n30i_books.js）—— 2026-12-08 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 《五種你好》（完成第 56 章打開）、《行李箱裡的禮物》（完成第 59 章打開）。做法照 m8th_books9.js：書的格式一樣，接在 STORYBOOK 最後面（順序不能改）。
 * 文字照 content30 第五節；不提主角，所以公主王子共用一份錄音（lines/B30_books.tsv）。念的方式照現有閱讀頁（只播整句錄音，沒有錄音就只出字幕）。
 * 角色：AN 登記 kiwi30 奇奇、gull30 海鷗姊姊、bunny30 妮妮、granny30 兔奶奶（n30e 的 ART30 圓潤全身；已經有就不蓋）；五位筆友 AN 由 n30f／A30 登記。
 * 場景：第十季背景 BG56（沒有在 CHBG 的話這裡補登記）；道具小圖 ICONART['i:b30_*']（ART30 畫的）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof STORYBOOK==='undefined'||!Array.isArray(STORYBOOK))return;
const A=()=>window.ART30;
// 1. 角色
['kiwi30','gull30','bunny30','granny30','elephant56','owl57','beaver58','meerkat59','platypus60'].forEach(k=>{try{if(Object.prototype.hasOwnProperty.call(AN,k))return;
 Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){try{return A()?A().friendIn(k,'happy'):''}catch(e){return ''}}})}catch(e){}});
// 2. 場景：BG56 沒有在 CHBG 就補（A30 的 n30a1 也會登記；先登記的為準）
try{const B=window.BG56||{};Object.keys(B).forEach(k=>{if(!CHBG[k])CHBG[k]=(W,H)=>B[k](W,H)});if(window.RD40BG)Object.keys(B).forEach(k=>{if(!RD40BG[k])RD40BG[k]=(W,H)=>B[k](W,H)})}catch(e){console.log('books30 bg',e)}
// 3. 道具小圖
const PROPS={letter:['obj','letter'],postcard:['obj','postcard'],suitcase:['obj','suitcase'],hello:['obj','hello'],passport:['obj','passport'],
 nz:['flag','nz'],in:['flag','in'],de:['flag','de'],mx:['flag','mx'],ke:['flag','ke'],sheep:['land','nz']};
const EXTRA={
 cloth:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="58" rx="24" ry="3" fill="#3A2A5A" opacity=".14"/><path d="M4 16 Q32 8 60 16 V50 Q32 58 4 50Z" fill="#FF8FB8"/><path d="M4 26 Q32 18 60 26 M4 38 Q32 30 60 38" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".7"/>${[[14,20],[30,16],[46,20],[20,44],[40,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#FFE08A"/>`).join('')}</svg>`,
 shell:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="56" rx="20" ry="3" fill="#3A2A5A" opacity=".14"/><path d="M32 12 Q50 16 54 34 Q54 50 32 52 Q10 50 10 34 Q14 16 32 12Z" fill="#FFD8C0"/><path d="M32 14 V50 M24 16 Q20 34 22 50 M40 16 Q44 34 42 50 M16 24 Q14 38 16 48 M48 24 Q50 38 48 48" stroke="#F2A888" stroke-width="2" fill="none"/><ellipse cx="26" cy="22" rx="5" ry="2.4" fill="#FFFFFF" opacity=".55"/></svg>`,
 flower:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="58" rx="16" ry="3" fill="#3A2A5A" opacity=".14"/><path d="M32 58 V30" stroke="#5DAA5A" stroke-width="3"/><ellipse cx="24" cy="46" rx="7" ry="3.4" fill="#6CC46A" transform="rotate(-30 24 46)"/>${[0,72,144,216,288].map(a=>`<circle cx="${(32+9*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(24+9*Math.sin(a*Math.PI/180)).toFixed(1)}" r="7" fill="#FFB8D8"/>`).join('')}<circle cx="32" cy="24" r="5.4" fill="#FFE08A"/></svg>`,
 drawing:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="58" rx="22" ry="3" fill="#3A2A5A" opacity=".14"/><rect x="10" y="10" width="44" height="40" rx="4" fill="#FFFFFF"/><path d="M14 44 L24 30 L30 38 L36 28 L50 44Z" fill="#9ED27A"/><circle cx="44" cy="20" r="5" fill="#FFD24D"/><path d="M14 20 q4 -4 8 0 q4 -4 8 0" stroke="#7EC6F0" stroke-width="2" fill="none"/><rect x="46" y="44" width="5" height="16" rx="2" fill="#FF8A80" transform="rotate(30 48 52)"/></svg>`,
 heart:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54 C10 40 8 24 18 18 C26 14 30 20 32 24 C34 20 38 14 46 18 C56 24 54 40 32 54Z" fill="#FF8FB8"/><ellipse cx="22" cy="26" rx="4" ry="2.4" fill="#FFFFFF" opacity=".6"/></svg>`};
try{Object.keys(PROPS).forEach(k=>{const key='i:b30_'+k;if(ICONART[key])return;Object.defineProperty(ICONART,key,{configurable:true,enumerable:true,get(){try{const [f,c]=PROPS[k];return A()?A()[f](c):''}catch(e){return ''}}})});
 Object.keys(EXTRA).forEach(k=>{const key='i:b30_'+k;if(!ICONART[key])Object.defineProperty(ICONART,key,{configurable:true,enumerable:true,get(){return EXTRA[k]()}})})}catch(e){console.log('books30 icons',e)}
// 4. 書（content30 第五節）
const has=k=>{try{return !!k&&!!CHBG[k]}catch(e){return false}};
const sc=(k,fb)=>has(k)?k:(has(fb)?fb:'hall');
const BOOKS=[
 {id:'hello30',t:'五種你好',c:'kiwi30',g:56,s30:1,p:[
  [sc('beach60','sea'),['kiwi30','i:b30_nz'],'奇異鳥奇奇住在大洋洲。牠不會飛，可是好想認識世界各地的朋友。'],
  [sc('beach60','sea'),['kiwi30','gull30','i:b30_letter'],'奇奇寫了好幾封信，請海鷗姊姊幫忙送出去。'],
  [sc('market56','hall'),['elephant56','i:b30_in'],'第一封回信從亞洲來。小象嘟嘟雙手合十說：「那瑪斯戴！」'],
  [sc('square57','hall'),['owl57','i:b30_de'],'第二封回信從歐洲來。貓頭鷹咕咕眨眨眼睛說：「古騰塔克！」'],
  [sc('market58','hall'),['beaver58','i:b30_mx'],'第三封回信從美洲來。河狸木木拍拍尾巴說：「歐拉！」'],
  [sc('savanna59','hall'),['meerkat59','i:b30_ke'],'第四封回信從非洲來。狐獴望望站得直直的說：「江波！」'],
  [sc('beach60','sea'),['kiwi30','i:b30_hello'],'奇奇也大聲回答：「奇亞歐拉！」這也是「你好」的意思。'],
  [sc('party60','sea'),['kiwi30','elephant56','owl57'],'原來世界上有好多種「你好」，每一種聽起來都好溫暖。']],
  q:[['奇奇住在哪一洲？',['大洋洲','亞洲','歐洲']],['世界各地說「你好」，都一樣嗎？',['不一樣，可是都很溫暖','都一樣']]]},
 {id:'suitcase30',t:'行李箱裡的禮物',c:'bunny30',g:59,s30:1,p:[
  [sc('airport56','hall'),['bunny30','bunny','i:b30_suitcase'],'小兔妮妮跟著爸爸媽媽去旅行，她帶了一個空空的小行李箱。'],
  [sc('airport56','hall'),['bunny30','i:b30_suitcase'],'妮妮說：「我要帶一樣禮物回家，送給奶奶。」'],
  [sc('market58','hall'),['bunny30','i:b30_cloth'],'在市集，她看到一塊好漂亮的大花布，可是太大了，放不進行李箱。'],
  [sc('beach60','sea'),['bunny30','crab','i:b30_shell'],'在海邊，她看到好多貝殼，可是貝殼是寄居蟹的家，不可以帶走。'],
  [sc('castle57','forest'),['bunny30','i:b30_flower'],'在山上，她看到一朵小花，可是小花要留在山上，給大家一起看。'],
  [sc('train57','forest'),['bunny30','i:b30_suitcase'],'妮妮有點難過：「我找不到可以帶回家的禮物……」'],
  [sc('train57','forest'),['bunny30','bunny','i:b30_drawing'],'媽媽說：「把你看到的畫下來吧！」妮妮畫了一張又一張。'],
  [sc('home50','hall'),['granny30','bunny30','i:b30_drawing'],'回到家，奶奶一張一張看著畫，笑著說：「這是我收過最棒的禮物！」']],
  q:[['為什麼海邊的貝殼不能帶走？',['那是寄居蟹的家','太重了']],['妮妮最後送奶奶什麼？',['自己畫的畫','大花布']]]}];
BOOKS.forEach(B=>{if(STORYBOOK.some(x=>x&&x.id===B.id))return;STORYBOOK.push({id:B.id,t:B.t,c:B.c,g:B.g,s30:1,p:B.p.map(([k,a,t])=>[k,a.slice(),t]),q:B.q.map(([q,o])=>[q,o.slice()])})});
window.__books30={ids:BOOKS.map(b=>b.id),idx:STORYBOOK.map((b,i)=>b&&b.s30?i:-1).filter(i=>i>=0)};
}catch(e){console.log('n30i_books',e)}}).toString()+')()')})();
