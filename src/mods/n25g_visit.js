/* ================= 2.5 今天的小客人（n25g_visit.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 說明：dev/visit25.txt。台詞：lines/v25.tsv（V25_）；每章的客人、明信片、送禮句由 C25 放 window.__v25data（沒有就用這裡的佔位資料）。
 * 1. 每天一位舊章節的朋友來「我的家」（第 1 章起照順序，只來完成過的章；一天一位；沒做完明天還是同一位；第 1～20 章都來過後第二輪來收回信）。
 *    入口：遊樂園大門「我的家」那一格客人從門邊探頭、「我的家」區第一張卡、首頁「小任務」換成「小客人」、家長「每天先複習」提示卡上的按鈕。
 *    當天第一次進遊樂園，歡迎詞換成「叮咚！」＋客人那句（不多念）。
 * 2. 流程（畫面 visit25）：門邊探頭 → 明信片 → 陪我玩一下（stage，pmode k:'v25'，2 題：那章動手玩＋該複習的注音或字母）→ 回信（塗一筆、貼貼紙）
 *    → 送禮（G25.give）→ 去看看（G25SEE[kind]）。明信片盒（畫面 pcbox25）。
 * 3. 做完算今天的星星小考（__rv181 D().d.done）；家長「每天先複習」算 1 關（__p19.addDone('v25')）；有客人時首頁小任務 +3、朋友求救不出現。
 * 動畫只用移動、淡入、上下輕晃、亮光；角色不縮放。減少動態、流暢模式停。語音只用 say()（沒錄音只出字幕），不用裝置語音。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object'||typeof V2==='undefined'||!window.G25)return;
const G=window.G25;
const sv2=()=>{try{save2()}catch(e){}};
const td=()=>{try{return today()}catch(e){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const BOY=()=>{try{return window.HERO==='prince'}catch(e){return false}};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const snd=k=>{try{sfx(k)}catch(e){}};
let U=0;const uid=p=>'v25'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
const LAST=20;   // 2.5 先做第 1～20 章

/* ---------- 台詞（lines/v25.tsv） ---------- */
const L={
 ding:'叮咚！',
 card:'我帶了一張明信片給你！',
 play:'陪我玩一下好不好？',
 intro:'我們一起玩兩題吧！',
 played:'謝謝你陪我玩！',
 reply:'畫一畫、貼貼紙，回信給我吧！',
 send:'寄出去囉！',
 thanks:'謝謝你的回信，我會好好收著！',
 gift:'我還帶了一份禮物給你！',
 open:'點一下，打開禮物！',
 see:'我們去看看吧！',
 bye:'今天玩得好開心，謝謝你！',
 done:'今天的小客人回家了，明天還會有朋友來喔！',
 box:'這是明信片盒，朋友寄來的明信片都在這裡！',
 boxtap:'點一張明信片，可以看你的回信！',
 back2:'我又來了！我想再看看你的回信！',
 gate:'去找小客人玩，也算複習一關喔！',
 none:'今天沒有小客人喔，先去冒險吧！'
};
// say：一句一個錄音單位，中間停一下（不讓 say 併句）
function sayL(list){const a=(Array.isArray(list)?list:[list]).filter(x=>typeof x==='string'&&x);const q=[];a.forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});
 if(!q.length)return Promise.resolve();try{hush()}catch(e){}try{return Promise.resolve(say(q))}catch(e){return Promise.resolve()}}

/* ---------- 佔位資料（C25 的 __v25data 一格一格蓋掉） ---------- */
const ANN={frog:'小青蛙',duck:'小鴨子',kitten:'小貓咪',deer:'小鹿',squirrel:'小松鼠',octopus:'小章魚',butterfly:'小蝴蝶',snowman:'雪人先生',mouse:'小老鼠',elephant:'小象',
 bee:'小蜜蜂',leopardcat:'小石虎',penguin:'小企鵝',hedgehog:'小刺蝟',dino:'小恐龍',dog:'小狗',hen:'母雞媽媽',bear:'小熊',giraffe:'長頸鹿',bunny:'小兔子',owl:'貓頭鷹',pig:'小豬',dolphin:'小海豚',turtle:'海龜爺爺'};
const PHW=[null,'frog','duck','kitten','deer','squirrel','octopus','butterfly','snowman','mouse','elephant','bee','leopardcat','penguin','hedgehog','kitten','dino','dog','hen','bear','giraffe'];
function D(ch){const c=ch-1,C=CHAPTERS[c]||{};let who=PHW[ch]||((C.levels&&C.levels[0]&&C.levels[0].helper)||'bunny');const name=ANN[who]||'好朋友';
 const o={who,name,come:name+'來找你玩了！',card:['那天謝謝你的幫忙！','我們現在每天都過得很開心喔！'],pic:{bg:C.bg,bright:.35},play:null,gift:G.forCh(ch),
  give:['這是送給你的禮物！'],reply:L.reply,thanks:L.thanks,back:[L.back2],ph:1};
 try{const d=window.__v25data&&window.__v25data.ch&&(window.__v25data.ch[ch]||window.__v25data.ch[String(ch)]);
  if(d&&typeof d==='object'){o.ph=0;
   ['who','name','come','reply','thanks','play'].forEach(k=>{if(typeof d[k]==='string'&&d[k])o[k]=d[k]});
   if(typeof d.gift==='string'&&G.item(d.gift))o.gift=d.gift;
   const arr=v=>Array.isArray(v)?v.filter(x=>typeof x==='string'&&x):typeof v==='string'&&v?[v]:null;
   const cd=arr(BOY()&&d.cardB?d.cardB:d.card);if(cd&&cd.length)o.card=cd;
   const gv=arr(BOY()&&d.giveB?d.giveB:d.give);if(gv&&gv.length)o.give=gv;
   const bk=arr(d.back);if(bk&&bk.length)o.back=bk;
   if(d.pic&&typeof d.pic==='object')o.pic=d.pic;
   if(typeof d.name==='string'&&d.name&&typeof d.come!=='string')o.come=d.name+'來找你玩了！'}}catch(e){console.log('v25 data',e)}
 if(!(typeof AN!=='undefined'&&AN[o.who])&&!(typeof ICONART!=='undefined'&&ICONART[o.who]))o.who=PHW[ch]||'bunny';
 return o}
const isAN=k=>{try{return !!AN[k]}catch(e){return false}};
// 一張 svg 放進另一張 svg（自己的屬性放最前面，重複的屬性以第一個為準）
const nest=(s,x,y,w,h,cls)=>String(s||'').replace(/^\s*<svg\b/,`<svg x="${x}" y="${y}" width="${w}" height="${h}"${cls?` class="${cls}"`:''}`);
// 全身（100×100，腳 y≈94）：遊戲共用的 fullBody；本來就有身體的（小鳥、母雞、雪人、小恐龍…）fullBody 回 ''，就用 animal() 原圖
function bodySVG(who,pose){try{const GB=window.G25BODY&&window.G25BODY[who];if(typeof GB==='function'){const s=GB(pose==='wave'?'wave':'stand');if(s&&/<svg/.test(s))return s}}catch(e){}try{if(isAN(who)){let b='';try{b=typeof window.fullBody==='function'?window.fullBody(who,{pose:pose||'wave'}):''}catch(e){b=''}
  return b&&/<svg/.test(b)?b:animal(who)}}catch(e){}return whoSVG(who)}
function whoSVG(who,a){try{if(isAN(who))return animal(who,a||'');const s=ICONART[who];if(s)return a?String(s).replace(/^\s*<svg\b/,'<svg '+a):s}catch(e){}return G.ph(64)}

/* ---------- 今天的客人 ---------- */
const onV=()=>{try{return G.st().on!==false}catch(e){return true}};
function guestToday(){try{if(!onV())return null;const g=G.st(),v=g.visit,d=td();
 if(v.cur&&v.cur.day===d&&+v.cur.ch>=1)return {ch:+v.cur.ch,round:+v.cur.round||1,step:+v.cur.step||0,done:(+v.cur.step||0)>=3};
 if(v.day===d)return null;   // 今天做完了但沒有 cur（舊資料）：當沒有
 const max=Math.min(+S.chDone||0,LAST,(CHAPTERS||[]).length);if(max<1)return null;
 const round=+v.round||1;
 if(round<2){const nx=(+v.ch||0)+1;if(nx<=max)return {ch:nx,round:1,step:0,done:false};
  if((+v.ch||0)>=LAST){const r2=((+v.r2||0)%max)+1;return {ch:r2,round:2,step:0,done:false}}return null}
 const r2=((+v.r2||0)%max)+1;return {ch:r2,round:2,step:0,done:false}}catch(e){console.log('v25 today',e);return null}}
const pending=()=>{const g=guestToday();return g&&!g.done?g:null};
const active=()=>!!guestToday();
function cur(){const g=G.st(),v=g.visit,d=td();const t=guestToday();if(!t)return null;
 if(!v.cur||v.cur.day!==d)v.cur={day:d,ch:t.ch,round:t.round,step:0};return v.cur}
function setStep(n){const c=cur();if(!c)return;if((+c.step||0)<n)c.step=n;
 if(n>=3){const v=G.st().visit;if(c.round>=2){v.r2=c.ch;v.round=2}else{v.ch=Math.max(+v.ch||0,c.ch);if(v.ch>=LAST)v.round=Math.max(+v.round||1,1)}
  v.day=td();v.n=(+v.n||0)+1}sv2()}

/* ---------- 明信片的圖（獨立的 svg 檔，不會跟畫面上的漸層 id 打架） ---------- */
function clean(s){return s.replace(/<([a-zA-Z][\w:-]*)((?:\s+[^\s=>\/]+="[^"]*")+)\s*(\/?)>/g,(m,t,at,sl)=>{const seen=new Set();const a=at.replace(/\s+([^\s=>\/]+)="[^"]*"/g,(x,n)=>{if(seen.has(n))return '';seen.add(n);return x});return '<'+t+a+(sl?'/':'')+'>'})}
const PIC=new Map();
function picURL(ch,pic,ph){const p=pic&&typeof pic==='object'?pic:{};const key=ch+'|'+JSON.stringify(p)+(ph?'p':'');if(PIC.has(key))return PIC.get(key);
 // C25 的 __v25data.pic(ch)：整張亮的明信片圖
 if(!ph){try{const P=window.G25PC&&window.G25PC[ch];const f=typeof P==='function'?P:(window.__v25data&&window.__v25data.pic);const s=typeof f==='function'?String((f===P?f():f(ch))||''):'';
  if(/^\s*<svg\b/.test(s)){const t=clean(s.replace(/^\s*<svg\b/,'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="800" height="400"'));
   const u=URL.createObjectURL(new Blob([t],{type:'image/svg+xml'}));PIC.set(key,u);return u}}catch(e){console.log('v25 pic25',e)}}
 let body='',W=800,H=400;
 try{if(p.book&&window.ART99&&ART99.has(p.book,+p.pg||0))body=ART99.page(p.book,+p.pg||0);
  else if(p.art&&window.G25ART&&typeof G25ART[p.art]==='function'){const s=String(G25ART[p.art](400)||'');const m=s.match(/^\s*<svg\b[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);if(m){const vb=m[1].split(/[\s,]+/).map(Number);W=vb[2];H=vb[3];body=m[2]}}
  if(!body){const k=p.bg||(CHAPTERS[ch-1]&&CHAPTERS[ch-1].bg);const f=typeof CHBG!=='undefined'&&CHBG[k];body=f?f(800,400):(typeof sbg==='function'&&k?sbg(k):'');if(!body&&typeof CHBG!=='undefined'&&CHBG.lake)body=CHBG.lake(800,400)}}catch(e){console.log('v25 pic',e);body=''}
 const br=Math.max(0,Math.min(.5,p.bright!=null?+p.bright:(ph?.35:0)));
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMax slice">${clean(body)}${br?`<rect x="-10" y="-10" width="${W+20}" height="${H+20}" fill="#FFF8EC" opacity="${br}"/>`:''}</svg>`;
 let u='';try{u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}))}catch(e){}PIC.set(key,u);return u}

/* ---------- 小圖 ---------- */
const STARD=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return d+'Z'};
const HEART=(x,y,s)=>`M${x} ${y+s*.35} C${x-s*.9} ${y-s*.3} ${x-s*.45} ${y-s*.95} ${x} ${y-s*.45} C${x+s*.45} ${y-s*.95} ${x+s*.9} ${y-s*.3} ${x} ${y+s*.35}Z`;
const STK={
 star:(x,y,s)=>`<path d="${STARD(x,y,s)}" fill="#FFC94A"/><path d="${STARD(x-s*.18,y-s*.2,s*.32)}" fill="#FFF3B8" opacity=".8"/>`,
 heart:(x,y,s)=>`<path d="${HEART(x,y,s)}" fill="#FF7FA8"/><ellipse cx="${x-s*.32}" cy="${y-s*.4}" rx="${s*.14}" ry="${s*.09}" fill="#fff" opacity=".8"/>`,
 flower:(x,y,s)=>[0,1,2,3,4].map(i=>{const a=i*Math.PI*2/5-Math.PI/2;return `<circle cx="${(x+Math.cos(a)*s*.48).toFixed(1)}" cy="${(y+Math.sin(a)*s*.48).toFixed(1)}" r="${(s*.36).toFixed(1)}" fill="#B99CFF"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="${s*.3}" fill="#FFD24D"/>`,
 sun:(x,y,s)=>`<circle cx="${x}" cy="${y}" r="${s*.62}" fill="#FFB84A"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<circle cx="${(x+Math.cos(a)*s*.92).toFixed(1)}" cy="${(y+Math.sin(a)*s*.92).toFixed(1)}" r="${(s*.13).toFixed(1)}" fill="#FFD24D"/>`}).join('')}<circle cx="${x-s*.2}" cy="${y-s*.22}" r="${s*.14}" fill="#fff" opacity=".7"/>`
};
const STKN={star:'星星',heart:'愛心',flower:'小花',sun:'太陽'};
const COLS=['#FF6F8F','#FFB33A','#58C98A','#5AA8FF','#9B7BFF'];
const stkSVG=k=>`<svg viewBox="0 0 40 40" aria-hidden="true">${STK[k](20,21,15)}</svg>`;

/* ---------- 場景（800×400，靠下對齊，不裁切） ---------- */
function sceneSVG(gd){const u=uid('s');const who=gd.who;const hero=(()=>{try{return princess(S.look)}catch(e){return ''}})();
 const gu=bodySVG(who,'wave');
 if(window.MINI5&&MINI5.on()){try{return `<svg class="v25bg m5" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${MINI5.visit(u)}
 <g class="v25gw"><g class="v25gb">${nest(gu,531,198,150,150,'v25gs')}</g></g>
 <g class="v25hero">${nest(hero,70,150,140,200,'v25hs')}</g></svg>`}catch(e){console.log('visit5',e)}}
 return `<svg class="v25bg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs>
 <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4E4"/><stop offset="1" stop-color="#FFE2C8"/></linearGradient>
 <linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1C596"/><stop offset="1" stop-color="#DDA06C"/></linearGradient>
 <linearGradient id="${u}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFBEA"/><stop offset="1" stop-color="#FFE9B0"/></linearGradient>
 <linearGradient id="${u}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F7C98B"/><stop offset="1" stop-color="#E8A868"/></linearGradient>
 <linearGradient id="${u}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE6FF"/><stop offset="1" stop-color="#E9F7FF"/></linearGradient>
 <radialGradient id="${u}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6C8" stop-opacity="0"/></radialGradient></defs>
 <rect x="-400" y="-400" width="1600" height="720" fill="url(#${u}w)"/>
 ${Array.from({length:9},(_,i)=>`<circle cx="${40+i*90}" cy="40" r="5" fill="#FFD1DC" opacity=".7"/><circle cx="${85+i*90}" cy="110" r="5" fill="#FFE3A8" opacity=".8"/><circle cx="${40+i*90}" cy="180" r="5" fill="#FFD1DC" opacity=".7"/>`).join('')}
 <rect x="-400" y="232" width="1600" height="6" fill="#F6C9A6"/><rect x="-400" y="238" width="1600" height="62" fill="#FFEBD6"/>
 <g transform="translate(250 44)"><rect x="0" y="0" width="150" height="118" rx="12" fill="#F2C79C"/><rect x="9" y="9" width="132" height="100" rx="8" fill="url(#${u}k)"/>
  <circle cx="108" cy="38" r="14" fill="#FFE27A"/><path d="M20 92 Q44 62 70 84 Q92 66 130 92 V109 H9 V92Z" fill="#9FDFA0"/><ellipse cx="44" cy="34" rx="18" ry="7" fill="#fff" opacity=".9"/>
  <rect x="72" y="9" width="6" height="100" fill="#F2C79C"/><rect x="-10" y="112" width="170" height="10" rx="5" fill="#E9B282"/></g>
 <rect x="-400" y="300" width="1600" height="120" fill="url(#${u}f)"/>${Array.from({length:10},(_,i)=>`<rect x="${i*90-20}" y="300" width="2" height="100" fill="#C98B5A" opacity=".25"/>`).join('')}
 <ellipse cx="330" cy="352" rx="170" ry="28" fill="#FFC6D6" opacity=".9"/><ellipse cx="330" cy="352" rx="140" ry="20" fill="#FFDCE6"/>
 <!-- 門口（裡面亮亮的） -->
 <rect x="606" y="118" width="112" height="196" rx="6" fill="url(#${u}d)"/><circle cx="662" cy="210" r="90" fill="url(#${u}g)"/>
 <!-- 門框、開著的門 -->
 <path d="M596 314 V112 Q596 104 604 104 H720 Q728 104 728 112 V314 H718 V114 H606 V314Z" fill="#D9A06C"/>
 <path d="M718 116 L770 98 V330 L718 314Z" fill="url(#${u}l)"/><circle cx="760" cy="214" r="5" fill="#FFD24D"/><path d="M728 124 L762 113 V160 L728 168Z" fill="#fff" opacity=".25"/>
 <path d="M692 116 H718 V314 H692Z" fill="#F7C98B" class="v25leaf"/><rect x="696" y="124" width="6" height="150" rx="3" fill="#fff" opacity=".35" class="v25leaf"/>
 <rect x="590" y="312" width="144" height="8" rx="4" fill="#C98B5A"/>
 <!-- 客人全身站在門前（腳 y≈342，高約主角的七成） -->
 <ellipse cx="606" cy="344" rx="44" ry="7" fill="#B9784A" opacity=".18"/>
 <g class="v25gw"><g class="v25gb">${nest(gu,531,198,150,150,'v25gs')}</g></g>
 <g class="v25hero">${nest(hero,70,150,140,200,'v25hs')}</g></svg>`}

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='v25css';css.textContent=`
.v25s{height:100%;display:flex;flex-direction:column;gap:6px;min-height:0;position:relative}
.v25s .phead{flex:0 0 auto}
.v25st{position:relative;flex:1 1 auto;min-height:0;border-radius:22px;overflow:hidden;background:#FFF0DE;box-shadow:inset 0 0 0 3px rgba(255,255,255,.5)}
.v25st .v25bg{position:absolute;left:0;bottom:0;width:100%;height:100%}
.v25gw{transform:translate(60px,0);opacity:0;transition:transform 1s ease,opacity .6s ease}
.v25st.peek .v25gw{transform:translate(40px,0);opacity:1}
.v25st.inn .v25gw{transform:translate(0,0);opacity:1}
.v25gb{animation:v25bob 2.4s ease-in-out infinite}
.v25pnl{position:absolute;left:50%;top:clamp(8px,2vh,20px);translate:-50% 0;width:min(560px,calc(100% - 20px));display:flex;flex-direction:column;align-items:center;gap:10px;z-index:2;animation:v25up .5s ease-out both}
.v25pc{position:relative;width:100%;aspect-ratio:3/2;max-height:min(46vh,380px);border-radius:16px;background:#FFFDF6;box-shadow:0 8px 24px rgba(40,20,90,.28),inset 0 0 0 3px #FFE6B8;display:grid;grid-template-columns:1.05fr 1fr;overflow:hidden;color:#4A3A6A;margin:0 auto}
.v25pc .v25pci{position:relative;overflow:hidden;background:#E8F4FF;border-right:2px dashed #F0D6A8}
.v25pc .v25pci img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.v25pc .v25pct{position:relative;padding:12px 14px 10px;display:flex;flex-direction:column;justify-content:center;gap:6px;text-align:left}
.v25pc .v25pct p{margin:0;font-size:clamp(16px,1.2vmin + 11px,21px);line-height:1.5}
.v25pc .v25sig{text-align:right;color:#B06A2A;font-size:clamp(16px,1vmin + 11px,19px)!important}
.v25pc .v25stamp{position:absolute;right:8px;top:8px;width:clamp(40px,7vmin,58px);aspect-ratio:1;border-radius:8px;background:#FFF;box-shadow:0 0 0 3px #FF9BCB inset;display:flex;padding:4px;box-sizing:border-box}
.v25pc .v25stamp svg{width:100%;height:100%}
.v25pc .v25pct p.l1{padding-right:calc(clamp(40px,7vmin,58px) + 2px)}
.v25pc.back{display:block;background:#FFFDF6}
.v25pc.back svg.v25draw{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
.v25btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.v25btns .btn,.v25btns .btn2{min-height:60px;min-width:150px;font-size:clamp(20px,1.6vmin + 12px,26px)}
.v25tools{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;background:rgba(40,24,100,.55);padding:6px 10px;border-radius:999px}
.v25tools button{width:48px;height:48px;border-radius:50%;border:3px solid rgba(255,255,255,.7);padding:4px;display:flex;align-items:center;justify-content:center;background:#fff;cursor:pointer}
.v25tools button.col{background:var(--c)}
.v25tools button.on{border-color:#FFD24D;box-shadow:0 0 0 3px #FFD24D,0 0 12px 3px rgba(255,216,74,.8)}
.v25tools button svg{width:100%;height:100%}
.v25tools .sep{width:2px;height:30px;background:rgba(255,255,255,.35)}
.v25tip{margin:0;padding:6px 14px;border-radius:14px;background:rgba(40,24,100,.6);color:#FFF6D8;font-size:clamp(17px,1vmin + 12px,21px);text-align:center}
.v25gift{width:clamp(150px,28vmin,220px);height:clamp(150px,28vmin,220px);border:0;background:none;padding:0;cursor:pointer;animation:v25bob 1.8s ease-in-out infinite}
.v25gift svg{width:100%;height:100%}
.v25gift .g25rays{opacity:0}
.phead .v25boxb{min-height:44px;margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:16px}
.phead .v25boxb svg{width:28px;height:28px}
/* 遊樂園大門「我的家」探頭 */
.gzt[data-z="home"]{position:relative}
.gzt .v25peek{position:absolute;left:55%;top:50%;width:24%;max-width:96px;aspect-ratio:1;pointer-events:none;animation:v25peek 1.1s ease-out .5s both}
.gzt .v25peek svg{width:100%;height:100%}
.gzt .v25peek .v25pb{display:block;width:100%;height:100%;animation:v25bob 2.4s ease-in-out 1.6s infinite}
.gzt .v25dg{opacity:0;transform:translate(-6px,0);animation:v25dpk 1.1s ease-out .6s forwards}.gzt .v25dgb{animation:v25bob 2.4s ease-in-out 1.8s infinite}
@keyframes v25dpk{to{opacity:1;transform:translate(0,0)}}
.gzt .v25tag{position:absolute;right:4%;top:4%;padding:2px 10px;border-radius:999px;background:#FF6F8F;color:#fff;font-size:16px;font-style:normal;box-shadow:0 2px 0 rgba(0,0,0,.15);animation:v25fade .6s ease 1.2s both}
.pcard[data-k="visit25"]{order:-2!important}.pcard[data-k="pcbox25"]{order:-1!important}
.pcard[data-k="visit25"] .pic svg,.pcard[data-k="pcbox25"] .pic svg{width:100%;height:100%}
.home2 #quest.tile.v25t .tic svg{width:100%;height:100%}
/* 明信片盒 */
.pcb25{flex:1 1 auto;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;padding:6px 4px 20px;align-content:start}
.pcb25 button{border:0;padding:0;background:none;cursor:pointer;display:flex;flex-direction:column;gap:4px;align-items:center;color:#fff;font:inherit;font-size:16px}
.pcb25 .v25pc{pointer-events:none}
.pcb25 .v25pc .v25pct p{display:none}
.pcb25 .v25pc .v25pct{min-height:60px}
.pcb25 button>span{font-size:18px}
.v25big{width:min(620px,94vw);display:flex;flex-direction:column;gap:10px;align-items:center}
.v25big .v25two{display:grid;grid-template-columns:1fr;gap:10px;width:100%}
@media (min-width:900px) and (min-height:600px){.v25big{width:min(980px,94vw)}.v25big .v25two{grid-template-columns:1fr 1fr}}
.overlay.v25ov{background:rgba(24,12,60,.82);z-index:60}
.v25empty{margin:30px auto;text-align:center;color:#fff;font-size:20px}
@media (max-aspect-ratio:1/1){.v25pc{grid-template-columns:1fr;grid-template-rows:1fr auto;aspect-ratio:auto;max-height:none}.v25pc .v25pci{aspect-ratio:2/1;border-right:0;border-bottom:2px dashed #F0D6A8}
 .v25pc.back{aspect-ratio:3/2}.v25pnl{top:8px}}
@media (max-height:500px){.v25pc{max-height:58vh}.v25pnl{gap:6px;top:4px}.v25btns .btn,.v25btns .btn2{min-height:48px;min-width:120px;font-size:19px}.v25tools button{width:44px;height:44px}}
@media (max-height:500px) and (min-aspect-ratio:1/1){.v25pnl{display:grid;grid-template-columns:auto auto;align-items:center;justify-items:center;column-gap:12px;row-gap:6px;width:calc(100% - 16px);top:6px}
 .v25pnl>.v25pc{grid-row:1/span 3;height:min(66vh,250px);width:auto;max-height:none}.v25pnl>.v25btns{flex-direction:column;flex-wrap:nowrap}.v25pnl>.v25tools{border-radius:22px;max-width:260px}}
@keyframes v25bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes v25up{from{opacity:0;translate:-50% 14px}to{opacity:1;translate:-50% 0}}
@keyframes v25peek{from{opacity:0;transform:translateX(-45%)}to{opacity:1;transform:translateX(0)}}
@keyframes v25fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.gzt .v25dg{animation:none!important;opacity:1;transform:none}.gzt .v25dgb{animation:none!important}.v25gw,.v25st .v25leaf{transition:none!important}.v25gb,.v25gift,.gzt .v25peek,.gzt .v25peek .v25pb,.gzt .v25tag,.v25pnl{animation:none!important}}
body.lite .gzt .v25dgb,body.lite .v25gb,body.lite .v25gift,body.lite .gzt .v25peek .v25pb{animation:none!important}
`;document.head.appendChild(css);

/* ---------- 明信片 ---------- */
function pcFront(ch,gd,opt){opt=opt||{};const lines=(opt.lines||gd.card).map((t,i)=>`<p class="l${i+1}">${esc(ht(t))}</p>`).join('');
 return `<div class="v25pc front"><div class="v25pci"><img alt="" src="${picURL(ch,gd.pic,gd.ph)}"></div><div class="v25pct">${lines}<p class="v25sig">${esc(gd.name)}</p>
  <span class="v25stamp">${bodySVG(gd.who,"wave")}</span></div></div>`}
function replySVG(r,inner){const u=uid('r');const s=(r&&Array.isArray(r.s)?r.s:[]).map(([c,p])=>`<polyline points="${esc(String(p||''))}" fill="none" stroke="${COLS[+c]||COLS[0]}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
 const t=(r&&Array.isArray(r.t)?r.t:[]).map(([k,x,y])=>STK[k]?STK[k](+x,+y,16):'').join('');
 return `<svg class="${inner?'v25draw':'v25rv'}" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet" style="position:absolute;inset:0;width:100%;height:100%"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#FFF4DE"/></linearGradient></defs>
  <rect width="300" height="200" fill="url(#${u})"/>${[60,90,120,150].map(y=>`<line x1="22" y1="${y}" x2="190" y2="${y}" stroke="#F0D6A8" stroke-width="2" stroke-dasharray="6 5"/>`).join('')}
  <rect x="236" y="14" width="48" height="56" rx="6" fill="none" stroke="#FF9BCB" stroke-width="3" stroke-dasharray="5 4"/><path d="${STARD(260,42,13)}" fill="#FFE27A"/>
  <g class="v25ink">${s}${t}</g></svg>`}

/* ---------- 狀態 ---------- */
const V={from:null,src:null,prevCh:null,ch:null,tok:0,peekDone:false};

/* ---------- 畫面：今天的小客人 ---------- */
function backLabel(){const f=V.from;return (!f||['title','world','map','chapters','chend',''].includes(f))?(f==='map'||f==='world'?'返回':'回首頁'):'回遊樂園'}
function goBack(){try{hush()}catch(e){}snd('pop');const f=V.from;
 // 從「每天先複習」提示卡來的：複習夠了就進遊樂園，還不夠回原處再出提示卡
 if(V.src==='gate'&&window.__p19&&V2.p19park===true){V.src=null;try{if(__p19.left()<=0){go('park');return}go(f&&f!=='chend'?f:'title');setTimeout(()=>{try{__p19.gate()}catch(e){}},700);return}catch(e){}}
 if(!f||['title','world','map','chapters','chend',''].includes(f)){go(f&&f!=='chend'?f:'title');return}
 if(f==='park'||f==='room'||f==='bath24'||f==='craft23'||f==='coloring'||f==='storyhouse'){go('park');return}go('park')}
function restoreCh(){try{if(V.prevCh!=null&&S.ch!==V.prevCh){setCh(V.prevCh);try{save()}catch(e){}}if(V.prevCh!=null){V.prevCh=null;if(V2.qret!=null){V2.qret=null;sv2()}}}catch(e){}}
SCREENS.visit25=function(arg){const tok=++V.tok;restoreCh();
 const g=guestToday();const box=G.st().box.length;
 const boxBtn=box?`<button class="btn2 small v25boxb" id="v25box" type="button">${boxIcon()}<span>明信片盒</span></button>`:'';
 screen.innerHTML=`<div class="v25s"><div class="phead"><button class="btn2 small p88back" id="v25back"><span class="p88ar">${typeof ARROW!=='undefined'?ARROW:''}</span><span>${backLabel()}</span></button><h2 class="gtitle">今天的小客人</h2>${boxBtn||'<span class="phsp"></span>'}</div>
  <div class="v25st" id="v25st"></div></div>`;
 $('#v25back').onclick=goBack;const bb=$('#v25box');if(bb)bb.onclick=()=>{snd('pop');try{hush()}catch(e){}go('pcbox25')};
 const st=$('#v25st');
 if(!g){st.innerHTML=`<p class="v25empty">${esc(L.none)}</p>`;sayL([L.none]);return}
 const gd=D(g.ch);st.innerHTML=sceneSVG(gd)+'<div class="v25pnl" id="v25pnl"></div>';
 const step=g.step||0;
 const live=()=>tok===V.tok&&S.screen==='visit25';
 if(step>=3){st.classList.add('inn');doneView(g,gd);return}
 if(step===2){st.classList.add('inn');giftView(g,gd);return}
 if(step===1){st.classList.add('inn');replyView(g,gd);return}
 // 第 0 步：探頭 → 走進來 → 明信片
 cur();
 const T=RM()?60:1;
 setTimeout(()=>{if(!live())return;st.classList.add('peek');snd('pop')},150*T);
 setTimeout(()=>{if(!live())return;st.classList.add('inn');cardView(g,gd)},RM()?200:1500)};
function cardView(g,gd){const p=$('#v25pnl');if(!p)return;
 const lines=g.round>=2?gd.back:gd.card;
 p.innerHTML=pcFront(g.ch,gd,{lines})+`<div class="v25btns"><button class="btn" id="v25play" type="button">陪我玩一下！</button><button class="btn2" id="v25again" type="button">再聽一次</button></div>`;
 const read=()=>sayL([g.round>=2?null:L.card,...lines,L.play].filter(Boolean));read();
 $('#v25again').onclick=()=>{snd('pop');read()};
 $('#v25play').onclick=()=>{snd('pop');try{hush()}catch(e){}startPlay(g,gd)}}

/* ---------- 陪我玩一下（stage） ---------- */
function handsOf(c){const out=[];try{(CHAPTERS[c].levels||[]).forEach(Lv=>(Lv.qs||[]).forEach(q=>{if(/:h22:u\d+/.test(String(q))&&!out.includes(q))out.push(q)}))}catch(e){}return out}
function reviewQ(c){let due=[];try{due=glDue(duePools())}catch(e){}
 const x=due.find(y=>isZy(y)||isLt(y));if(x)return 'warm:'+x;
 try{const X=window.__rv181;const q=X&&X.pickDaily(1)[0];if(q&&(q.t==='zy'||q.t==='lt')&&q.x)return 'warm:'+q.x}catch(e){}
 try{const qs=[].concat(...CHAPTERS[c].levels.map(Lv=>Lv.qs||[]));if(qs.includes('zhuyin'))return 'zhuyin';if(qs.includes('letter'))return 'letter'}catch(e){}
 return 'zhuyin'}
function startPlay(g,gd){try{const c=g.ch-1;const C=CHAPTERS[c];if(!C)return;audio();
 const hs=handsOf(c);let h=gd.play&&hs.includes(gd.play)?gd.play:(gd.play&&/:h22:u\d+/.test(gd.play)?gd.play:(hs.length?pick(hs):'memory'));
 const rv=reviewQ(c);
 if(S.ch!==c){V.prevCh=S.ch;V2.qret=S.ch;sv2();setCh(c)}else V.prevCh=null;
 const L0=C.levels[0]||{};_LVsave=LEVELS;S.pmode={k:'v25',name:'小客人',ch:c};
 LEVELS=[{name:'和'+gd.name+'玩一下',helper:isAN(gd.who)?gd.who:L0.helper,decor:L0.decor,qs:[h,rv],reward:'box',intro:L.intro}];
 S.level=0;S.q=0;S.lvMiss=0;S.qs=[h,rv];S.walkFrom=null;go('stage')}catch(e){console.log('v25 play',e);restoreCh()}}
// 第二題的「暖身」小標換成「複習」
{const _rq=renderQ;renderQ=function(){const r=_rq.apply(this,arguments);try{if(S.pmode&&S.pmode.k==='v25'){const t=document.querySelector('.bubble .warmtag');if(t)t.textContent='複習'}}catch(e){}return r}}
// 做完 2 題：不走 sosDone，自己回小客人畫面
function playDone(){try{setStep(1);
  // 今天的星星小考算做完（那天不再跳出來）
  try{const X=window.__rv181;if(X){const r=X.D();r.d.done=1;r.d.prog=Math.max(+r.d.prog||0,(X.RULE&&X.RULE.daily)||3);r.d.shown=1;sv2()}}catch(e){}
  // 家長「每天先複習」：算 1 關
  try{const P=window.__p19;if(P&&V2.p19park===true)P.addDone('v25')}catch(e){}
  try{sfx('ding22')}catch(e){}try{confetti()}catch(e){}
 }catch(e){console.log('v25 done',e)}
 setTimeout(()=>{try{go('visit25')}catch(e){}},RM()?300:900)}
{const _ld=levelDone;levelDone=function(){if(S.pmode&&S.pmode.k==='v25')return playDone();return _ld.apply(this,arguments)}}
{const _stg=SCREENS.stage;SCREENS.stage=function(){const r=_stg.apply(this,arguments);try{if(S.pmode&&S.pmode.k==='v25'){const h=$('.stage .overlay .card h2');if(h)h.textContent=LEVELS[0].name}}catch(e){}return r}}

/* ---------- 回信 ---------- */
function replyView(g,gd){const p=$('#v25pnl');if(!p)return;
 const R={s:[],t:[]};let tool='c0',npts=0;
 p.innerHTML=`<div class="v25pc back">${replySVG(R,true)}</div>
  <div class="v25tools">${COLS.map((c,i)=>`<button type="button" class="col${i===0?' on':''}" data-t="c${i}" style="--c:${c}" aria-label="顏色 ${i+1}"></button>`).join('')}<span class="sep"></span>${Object.keys(STK).map(k=>`<button type="button" data-t="${k}" aria-label="${STKN[k]}貼紙">${stkSVG(k)}</button>`).join('')}</div>
  <div class="v25btns"><button class="btn" id="v25send" type="button" disabled>寄出去！</button><button class="btn2" id="v25clr" type="button">擦掉重來</button></div>`;
 sayL([L.played,gd.reply]);
 const sv=$('svg.v25draw',p),ink=$('.v25ink',sv),send=$('#v25send',p);
 const upd=()=>{send.disabled=!(R.s.length||R.t.length)};
 $$('.v25tools button',p).forEach(b=>b.onclick=()=>{snd('pop');tool=b.dataset.t;$$('.v25tools button',p).forEach(x=>x.classList.toggle('on',x===b))});
 const pt=e=>{const m=sv.getScreenCTM();if(!m)return null;const P=sv.createSVGPoint();P.x=e.clientX;P.y=e.clientY;const q=P.matrixTransform(m.inverse());return [Math.max(0,Math.min(300,Math.round(q.x))),Math.max(0,Math.min(200,Math.round(q.y)))]};
 let drawing=null;
 sv.addEventListener('pointerdown',e=>{e.preventDefault();const q=pt(e);if(!q)return;
  if(STK[tool]){if(R.t.length>=10)return;R.t.push([tool,q[0],q[1]]);ink.insertAdjacentHTML('beforeend',STK[tool](q[0],q[1],16));snd('pop');upd();return}
  if(npts>700)return;const ci=+tool.slice(1)||0;const pl=document.createElementNS('http://www.w3.org/2000/svg','polyline');
  pl.setAttribute('fill','none');pl.setAttribute('stroke',COLS[ci]);pl.setAttribute('stroke-width','6');pl.setAttribute('stroke-linecap','round');pl.setAttribute('stroke-linejoin','round');
  ink.appendChild(pl);drawing={pl,ci,a:[q,[q[0]+.5,q[1]]]};pl.setAttribute('points',drawing.a.map(x=>x.join(',')).join(' '));try{sv.setPointerCapture(e.pointerId)}catch(_){}});
 sv.addEventListener('pointermove',e=>{if(!drawing)return;const q=pt(e);if(!q)return;const l=drawing.a[drawing.a.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])<3)return;
  if(npts+drawing.a.length>700)return;drawing.a.push(q);drawing.pl.setAttribute('points',drawing.a.map(x=>x.join(',')).join(' '))});
 const end=()=>{if(!drawing)return;const a=drawing.a.map(x=>[Math.round(x[0]),Math.round(x[1])]);R.s.push([drawing.ci,a.map(x=>x.join(',')).join(' ')]);npts+=a.length;drawing=null;upd()};
 sv.addEventListener('pointerup',end);sv.addEventListener('pointercancel',end);sv.addEventListener('pointerleave',end);
 $('#v25clr',p).onclick=()=>{snd('pop');R.s=[];R.t=[];npts=0;ink.innerHTML='';upd()};
 send.onclick=()=>{if(send.disabled)return;snd('whoosh');try{const g2=G.st();const c=cur();
   // 同一章的明信片只留一張（第二輪換成新的回信）
   g2.box=g2.box.filter(x=>+x.ch!==g.ch);g2.box.push({ch:g.ch,day:td(),r:R});setStep(2)}catch(e){console.log('v25 send',e)}
  p.innerHTML=`<p class="v25tip">${esc(L.send)}</p>`;sayL([L.send,gd.thanks]);
  setTimeout(()=>{if(S.screen!=='visit25')return;if(g.round>=2){setStep(3);doneView(g,gd)}else giftView(g,gd)},RM()?500:1600)}}

/* ---------- 送禮 ---------- */
function giftView(g,gd){const p=$('#v25pnl');if(!p)return;const id=gd.gift;
 if(!id||g.round>=2){setStep(3);doneView(g,gd);return}
 p.innerHTML=`<p class="v25tip">${esc(L.open)}</p><button class="v25gift" id="v25gift" type="button" aria-label="打開禮物">${G.boxSVG()}</button>`;
 sayL([L.gift,L.open]);
 $('#v25gift',p).onclick=()=>{snd('pop');try{hush()}catch(e){}p.innerHTML='';
  try{const it=G.item(id);sayL([...gd.give,it&&it.line].filter(Boolean))}catch(e){sayL(gd.give)}
  G.give(id,{title:gd.name+'送你的禮物'}).then(r=>{setStep(3);if(r==='see'){seeGift(id);return}if(S.screen==='visit25')doneView(g,gd)})}}
function seeGift(id){const it=G.item(id);if(!it)return;sayL([L.see]);
 try{const f=window.G25SEE&&window.G25SEE[it.kind];if(typeof f==='function'&&f(id)===true)return}catch(e){console.log('v25 see',e)}
 go({room:'room',bath:'bath24',craft:'craft23',color:'coloring'}[it.kind]||'room')}

/* ---------- 今天做完了 ---------- */
function doneView(g,gd){const p=$('#v25pnl');if(!p)return;const id=gd.gift;const got=g.round<2&&id&&G.has(id);
 p.innerHTML=pcFront(g.ch,gd,{lines:[L.bye]})+`<div class="v25btns">${got?`<button class="btn" id="v25see" type="button">去看看禮物</button>`:''}<button class="btn2" id="v25bx" type="button">明信片盒</button></div>`;
 sayL([L.bye,L.done]);
 const s=$('#v25see',p);if(s)s.onclick=()=>{snd('pop');try{hush()}catch(e){}seeGift(id)};
 $('#v25bx',p).onclick=()=>{snd('pop');try{hush()}catch(e){}go('pcbox25')}}

/* ---------- 明信片盒 ---------- */
function boxIcon(){try{const f=window.G25ART&&G25ART.pc25_box;if(typeof f==='function'){const s=String(f(undefined,G.st().box.length)||'');if(/<svg/.test(s))return s}}catch(e){}const u=uid('x');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC9DA"/><stop offset="1" stop-color="#F28FB0"/></linearGradient></defs>
 <ellipse cx="32" cy="58" rx="24" ry="3" fill="#3A2A5A" opacity=".15"/><rect x="14" y="14" width="34" height="24" rx="3" fill="#FFFDF6" transform="rotate(-10 31 26)"/><rect x="20" y="10" width="32" height="24" rx="3" fill="#FFF4DE" transform="rotate(8 36 22)"/><path d="${STARD(40,20,5)}" fill="#FFC94A" transform="rotate(8 36 22)"/>
 <rect x="8" y="28" width="48" height="27" rx="6" fill="url(#${u})"/><rect x="8" y="28" width="48" height="6" rx="3" fill="#fff" opacity=".4"/><path d="${HEART(32,44,9)}" fill="#fff" opacity=".85"/></svg>`}
let boxFrom='park';
SCREENS.pcbox25=function(){const g=G.st();const list=g.box.slice().sort((a,b)=>(+a.ch)-(+b.ch));
 screen.innerHTML=`<div class="v25s"><div class="phead"><button class="btn2 small p88back" id="pcbback"><span class="p88ar">${typeof ARROW!=='undefined'?ARROW:''}</span><span>${boxFrom==='visit25'?'返回':'回遊樂園'}</span></button><h2 class="gtitle">明信片盒</h2><span class="phsp"></span></div>
  ${list.length?`<div class="pcb25">${list.map((x,i)=>{const gd=D(+x.ch);return `<button type="button" data-i="${i}" aria-label="第${+x.ch}章 ${esc(gd.name)}的明信片">${pcFront(+x.ch,gd)}<span>${esc(gd.name)}</span></button>`}).join('')}</div>`:`<p class="v25empty">${esc(L.none)}</p>`}</div>`;
 $('#pcbback').onclick=()=>{snd('pop');try{hush()}catch(e){}go(boxFrom==='visit25'?'visit25':'park')};
 sayL(list.length?[L.box,L.boxtap]:[]);
 $$('.pcb25 button').forEach(b=>b.onclick=()=>{snd('pop');const x=list[+b.dataset.i];if(!x)return;const gd=D(+x.ch);const c=+x.ch-1;
  const ov=overlay(screen,`<div class="v25big"><div class="v25two">${pcFront(+x.ch,gd)}<div class="v25pc back">${replySVG(x.r,false)}</div></div>
   <div class="v25btns"><button class="btn" id="v25story" type="button">看故事</button><button class="btn2" id="v25x" type="button">好了</button></div></div>`);ov.classList.add('v25ov');
  sayL(gd.card);
  $('#v25x',ov).onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove()};
  $('#v25story',ov).onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove();try{if(SCREENS.story19)go('story19',{mode:'full',c});else go('storyhouse')}catch(e){go('storyhouse')}}})};

/* ---------- 記住從哪裡來；遊樂園：星星小考不自動跳、叮咚、探頭、卡片 ---------- */
{const _sh=show;show=function(name,arg){const prev=S.screen;
  try{// 陪玩做到一半離開（不是回小客人畫面）：先把章節換回來
   if(prev==='stage'&&S.pmode&&S.pmode.k==='v25'&&name!=='stage'&&name!=='visit25')restoreCh();
   if(name==='visit25'&&!['visit25','stage','pcbox25'].includes(prev))V.from=prev;
   if(name==='pcbox25'&&prev!=='pcbox25')boxFrom=prev==='visit25'?'visit25':'park';
   if(name==='park'&&pending()){const X=window.__rv181;if(X&&V2.rvDaily!==false){const r=X.D();if(!r.d.done&&!r.d.shown){r.d.shown=1;sv2()}}}}catch(e){console.log('v25 show',e)}
  return _sh.apply(this,arguments)}}
try{PARKS.push('visit25','pcbox25')}catch(e){}
const WELCOME='歡迎來到星光遊樂園！想玩什麼呢？';
{const _pk=SCREENS.park;SCREENS.park=function(){const g=pending();let swap=false;
  try{if(g){const v=G.st().visit;if(v.wd!==td()){swap=true}}}catch(e){}
  if(!swap){const r=_pk.apply(this,arguments);decorPark();return r}
  const _s=say;let used=false;
  say=function(parts,opt){try{if(!used&&Array.isArray(parts)&&parts.length===1&&parts[0]===WELCOME){used=true;say=_s;const v=G.st().visit;v.wd=td();sv2();
     const gd=D(g.ch);return _s(['叮咚！',{pause:250},gd.come],opt)}}catch(e){}return _s.apply(this,arguments)};
  let r;try{r=_pk.apply(this,arguments)}finally{if(say!==_s&&!used)say=_s;else if(say!==_s)say=_s}
  decorPark();return r}}
// 房子圖示（viewBox 3 2 58 58）的門在 x26.4–37.6、y37–56：門框 60×80 疊上去，客人夾在中間
function doorG(g){try{const A=window.G25ART;if(!A||typeof A.door25_back!=='function'||typeof A.door25_front!=='function')return '';const gd=D(g.ch);
 const inner=s=>{const m=String(s||'').match(/^\s*<svg\b[^>]*>([\s\S]*)<\/svg>\s*$/);return m?m[1]:''};
 return `<svg class="v25dr" x="23.6" y="35.6" width="16.8" height="22.4" viewBox="0 0 60 80" aria-hidden="true">${inner(A.door25_back())}${inner(A.door25_front())}</svg>`}catch(e){return ''}}
// 客人全身（房子圖示座標，腳踩在 y≈57 的地上，站在門右邊）
function standG(g){const gd=D(g.ch);return `<g class="v25dg"><g class="v25dgb"><ellipse cx="45.5" cy="57.2" rx="7" ry="1.3" fill="#7A4A1A" opacity=".18"/>${nest(bodySVG(gd.who,'wave'),34,35.4,23,23)}</g></g>`}
function addPeek(t,g){if(!t||!g||t.querySelector('.v25peek,.v25dg'))return;const sv=t.querySelector('.gzi svg');
 if(sv){sv.insertAdjacentHTML('beforeend',doorG(g)+standG(g));t.insertAdjacentHTML('beforeend','<i class="v25tag">小客人</i>')}else t.insertAdjacentHTML('beforeend',peekHTML(g))}
function peekHTML(g){const gd=D(g.ch);return `<span class="v25peek" aria-hidden="true"><span class="v25pb">${bodySVG(gd.who,'wave')}</span></span><i class="v25tag">小客人</i>`}
function mkCards(grid){if(!grid)return;const g=guestToday();const nb=G.st().box.length;
 const add=(k,pic,n,d)=>{if(grid.querySelector(`[data-k="${k}"]`))return;const b=document.createElement('button');b.className='pcard';b.dataset.k=k;b.dataset.gz='home';
  b.innerHTML=`<span class="pic">${pic}</span><b>${n}</b><span>${d}</span>`;try{if(document.querySelector('#screen>.park.gzon')&&window.__gate&&__gate.cur!=='home')b.classList.add('gzoff')}catch(e){}
  grid.insertBefore(b,grid.firstChild)};
 if(nb)add('pcbox25',boxIcon(),'明信片盒','朋友寄來的明信片');
 if(g)add('visit25',bodySVG(D(g.ch).who,'wave'),'今天的小客人',g.done?'今天玩過了':D(g.ch).name+'來了')}
function decorPark(){try{const grid=document.querySelector('#screen>.park>.pgrid');mkCards(grid);
  const g=pending();const t=document.querySelector('#screen>.park .gzt[data-z="home"]');if(g&&t)addPeek(t,g)}catch(e){console.log('v25 park',e)}}
// 大門每次排卡片前會讀 __gateExt：那時候先把卡片放進去（跟手作小工坊同一招）
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{visit25:'home',pcbox25:'home'})}catch(e){}
try{const d=Object.getOwnPropertyDescriptor(window,'__gateExt');const fix=()=>{try{if(S.screen==='park')mkCards(document.querySelector('#screen>.park>.pgrid'))}catch(e){}};
 if(d&&d.get){Object.defineProperty(window,'__gateExt',{configurable:true,get(){fix();return d.get.call(window)},set(v){d.set&&d.set.call(window,v)}})}
 else{let X=window.__gateExt;Object.defineProperty(window,'__gateExt',{configurable:true,get(){fix();return X},set(v){X=v}})}}catch(e){console.log('v25 ext',e)}
// 大門重畫（回到大門）時把探頭補回去
new MutationObserver(()=>{if(S.screen!=='park')return;const t=document.querySelector('#screen>.park .gzt[data-z="home"]');if(t&&pending())addPeek(t,pending())}).observe(document.querySelector('#screen')||document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="visit25"],.pcard[data-k="pcbox25"]');if(!c)return;
 e.stopImmediatePropagation();e.preventDefault();snd('pop');try{hush()}catch(_){}V.src='park';go(c.dataset.k)}catch(_){}},true);

/* ---------- 首頁：小任務 → 小客人 ---------- */
{const _t=SCREENS.title;SCREENS.title=function(){const r=_t.apply(this,arguments);try{const g=guestToday();if(!g)return r;
  let q=document.querySelector('#quest');const tl=document.querySelector('.title .tiles');
  if(!q){q=document.createElement('button');q.id='quest';q.className='questbtn tile';if(tl)tl.insertBefore(q,tl.firstChild);else{const sub=document.querySelector('.title .sub');if(sub)sub.after(q);else return r}}
  const gd=D(g.ch);q.classList.add('tile','v25t');q.classList.toggle('qdone',!!g.done);
  q.innerHTML=`<span class="tic">${bodySVG(gd.who,'wave')}</span><span class="tlab">${g.done?'玩過了':'小客人'}</span>${g.done?'':'<i class="badge">1</i>'}`;
  q.setAttribute('aria-label','今天的小客人');
  q.onclick=()=>{try{audio();startMusic()}catch(e){}snd('pop');V.src='title';go('visit25')}}catch(e){console.log('v25 title',e)}return r}}

/* ---------- 有小客人：小任務 +3、朋友求救都不出現 ---------- */
try{const _q=questToday;questToday=function(){if(active())return null;return _q.apply(this,arguments)}}catch(e){console.log('v25 quest',e)}
try{const _s=sosToday;sosToday=function(){if(active())return null;return _s.apply(this,arguments)}}catch(e){console.log('v25 sos',e)}

/* ---------- 家長「每天先複習」提示卡上的入口（patches/9l_visit25.py 會呼叫） ---------- */
window.__v25gate={
 html(){try{const g=pending();if(!g)return '';const gd=D(g.ch);return `<button class="btn2 pr19v25" type="button" style="display:inline-flex;align-items:center;gap:6px"><span style="display:inline-flex;width:44px;height:44px">${bodySVG(gd.who,'wave')}</span>小客人</button>`}catch(e){return ''}},
 bind(card,ov){try{const b=card&&card.querySelector('.pr19v25');if(!b)return;b.onclick=()=>{snd('pop');try{ov.remove()}catch(e){}V.src='gate';go('visit25')}}catch(e){}},
 line:L.gate};
window.__v25={V,L,D,guestToday,pending,active,startPlay,setStep,picURL,cur};
}catch(e){console.log('n25g_visit',e)}}).toString()+')()')})();
