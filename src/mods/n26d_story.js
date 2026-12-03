/* ================= 2.6 STORY26 故事（n26d_story.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 1. 故事拆段（1.9 st19）重排：每章原本的開場前情，集中在第 1～3 關後講完（原本已錄好的句子分組不變，才不會沒聲音）。
 *    第 16～25 章：寫信的朋友有自己的小事件，第 3、6、9 關後各一段；破關小劇場那句換成這章的結局（第 20、25 章是季末大結局，結局頁放在大結局前）。
 *    已經走過的關（seen 照 S.prog 記）不會重播；舊存檔沒有新欄位也照常。
 * 2. 公主版第 26～55 章「王子也來了，他說：…」那一頁，換成公主寵物的小插曲（所有寵物共用，用「小寵物」稱呼，不念名字）；
 *    畫面是公主＋目前的寵物，寵物只輕輕上下彈（不縮放）。王子版的火花那頁不動。第 26 章那頁有探險日誌的說明，所以保留、寵物插曲接在後面。
 * 3. 第 41 章邀請卡、第 45 章美術館展覽廳和兒童畫展區：金框裡掛她自己塗過的畫（跟房間「牆上的畫」同一張；沒塗過就照原本的畫）。
 * 4. 第 50 章居家安全小偵探「我的房間」：用她佈置的房間（roomSVG），危險點重新對位；沒佈置過就照原圖。
 * 新句子還沒錄音前只顯示字幕（st19 的 sayIf、小劇場的 sayRec 都只念有錄音的句子），不會用裝置語音。台詞 lines/ST26.tsv。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const BOY=()=>{try{return !!ISBOY}catch(e){return window.HERO==='prince'}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const ON=()=>{try{return !V2.st19off}catch(e){return true}};
/* ---------- 文字（content26.md 第二、三節） ---------- */
const NEW={
 15:['阿古說：「我的恐龍蛋還沒孵出來，我每天都幫它曬太陽。」','蛋殼上出現一條小小的裂縫，喀、喀、喀！','阿古說：「我們一起小聲數到三，等牠出來！」','破殼了！是一隻小小的恐龍妹妹，她對你眨眨眼睛。'],
 16:['公車司機小豬說：「新的公車站牌不見了，乘客找不到地方等車！」','路口的紅綠燈旁邊，好像有一塊藍色的牌子。','找到了！原來是被大風吹到花圃裡了。','站牌插回去了，乘客排好隊，公車叭叭出發囉！'],
 17:['母雞媽媽說：「咕咕，我的雞蛋少了一顆！」','稻草堆裡傳出小小的聲音：啾、啾、啾。','原來雞蛋滾進稻草堆，被小羊用身體暖暖地蓋著。','小雞孵出來了！母雞媽媽說：謝謝大家一起幫忙找。'],
 18:['小兔子說：「我想做一盞燈籠送給奶奶，可是我不會做。」','大家一起剪紙、黏貼，燈籠慢慢變出形狀了。','最後，在燈籠上畫一個圓圓的大月亮。','奶奶提著燈籠笑得好開心，說：這是最棒的禮物！'],
 19:['熊熊說：「糟糕！要頒給大家的獎牌不見了！」','跑道旁邊的草地上，有一個亮亮的東西在閃。','原來是小鳥以為獎牌是好吃的，叼去鳥窩了。','小鳥把獎牌還回來，熊熊說：今天每個人都是冠軍！'],
 20:['店長小豬說：「開幕的大氣球還沒吹好，客人快來了！」','貨架上的東西排得整整齊齊，只剩門口還沒佈置。','大家一起把氣球綁在門口，超市變得好漂亮。','小超市開幕囉！第一位客人笑著說：好方便喔！'],
 21:['貓頭鷹博士說：「今天要做彩虹實驗，可是少了一個透明杯子。」','找到杯子了！先倒水，再請大人幫忙加顏色。','一層一層慢慢倒，杯子裡出現了好多顏色。','彩虹做好了！大家一起說：科學好好玩！'],
 22:['兔兔園丁說：「我種的種子，怎麼都還沒發芽？」','原來土太乾了，種子要喝水、曬太陽。','每天澆一點水，土裡冒出一點點綠色的小芽。','小芽長大開花了！兔兔園丁說：謝謝你每天照顧它。'],
 23:['熊熊隊長說：「公園的回收桶滿出來了，垃圾車就要來了！」','紙類、塑膠、鐵罐，大家一起分好放進對的桶子。','音樂響起來了，垃圾車慢慢開過來。','公園乾乾淨淨！小動物都出來玩了。'],
 24:['鴿子郵差說：「晚會的邀請卡，還有好多家沒有送到！」','大家分工合作，一家一家把邀請卡送出去。','天黑了，鄰居們提著燈，一個一個走到廣場。','感謝晚會開始囉！大家一起說：謝謝社區的每一位幫手！']};
// 新小段用哪一頁的畫面（有寫信朋友的那一頁）
const SCN={15:1,16:0,17:0,18:0,19:0,20:1,21:0,22:0,23:0,24:0};
const PET={26:'小寵物想要一頂太空帽，在頭上試戴了一個碗，大家都笑了。',27:'小寵物在月球上輕輕一跳，跳得好高好高！',28:'小寵物對著流星眨眼睛，偷偷許了一個願望。',29:'小寵物找到一塊亮亮的石頭，開心地拿來給你看。',
 30:'小寵物看到企鵝走路搖搖擺擺，也跟著搖搖擺擺。',31:'小寵物把一顆鈕扣放進咚咚的肚子，咚咚說：那不是錢喔！',32:'小寵物把橡皮擦當成小枕頭，抱著不放。',33:'小寵物幫忙拿湯匙，一次只拿一支，走得好認真。',
 34:'小寵物戴上生日小帽，在門口等著說生日快樂。',35:'小寵物在市集看到彩色氣球，眼睛都亮了。',36:'小寵物也想學樹懶，慢慢地、慢慢地爬上樹枝。',37:'小寵物看到瓢蟲，輕輕地蹲下來，只用眼睛看。',
 38:'小寵物想跳進小溪，聽到大家說要大人陪，就乖乖坐在岸邊。',39:'小寵物也學會了，地震的時候躲到桌子下面。',40:'小寵物靠在營火旁邊，暖暖地打了一個大哈欠。',41:'小寵物在捷運上坐得好好的，看著窗外的風景。',
 42:'小寵物找到一本好小好小的書，假裝在看。',43:'小寵物也乖乖讓醫生聽聽心跳，一點都不怕。',44:'小寵物看到長頸鹿，抬頭抬得好高好高。',45:'小寵物在畫紙上踩了一個小腳印，當作牠的畫。',
 46:'小寵物戴上小消防帽，向消防員敬禮。',47:'小寵物看到黑熊警察，也學他站得直直的。',48:'小寵物穿上游泳圈，在淺水區踢踢腳。',49:'小寵物坐在腳踏車的小籃子裡，風吹得好舒服。',
 50:'小寵物記住了家裡的逃生路線，第一個走到門口。',51:'小寵物從熱氣球往下看，地球圓圓的好漂亮。',52:'小寵物在世界地圖上，找到了台灣小島。',53:'小寵物看著小水滴，跟著它一路往下滑。',
 54:'小寵物在沙漠的沙子上，畫了一顆愛心。',55:'小寵物接住一片落葉，開心地轉了一圈。'};
const SPK={'阿古':'dino','公車司機小豬':'pig','母雞媽媽':'hen','小兔子':'bunny','熊熊':'bear','店長小豬':'pig','貓頭鷹博士':'owl','兔兔園丁':'bunny','熊熊隊長':'bear','鴿子郵差':'pigeon'};
const ENDCH=[19,24];   // 季末大結局（沒有破關小劇場那句）：結局頁放在大結局畫面前

/* ---------- 畫面 ---------- */
const clone=p=>p&&p.scene?p.scene.cloneNode(true):null;
const mk=(t,scene,part)=>({i:'st26',t,say:[t],scene,scroll:null,names:null,part:part||'st26'});
function petScene(base){const sc=base?base.cloneNode(true):null;if(!sc)return null;const a=sc.querySelector('.actors');if(!a)return sc;
 let h='',p='';try{h=princess(S.look)}catch(e){}try{p=myPet()}catch(e){}
 a.innerHTML=h+`<span class="bob st26pet">${p}<i class="small" hidden></i></span>`;return sc}
// 公主版：那一章「王子…」那一頁（第一個以「王子」開頭的頁）
function princePage(c,P){if(BOY()||c<25||!PET[c+1])return -1;for(let i=1;i<P.length;i++){if(/^王子/.test(ht(P[i].t||'')))return i}return -1}
function petPage(c,P,idx){return mk(PET[c+1],petScene(P[idx]&&P[idx].scene),'pet26')}
function swapPrince(list,c,P){const idx=princePage(c,P);if(idx<0)return list;const out=[];let done=false;
 list.forEach(p=>{if(p.i===idx){if(c===25){out.push(p);return}if(!done){out.push(petPage(c,P,idx));done=true}return}out.push(p)});
 if(c===25){let k=-1;out.forEach((p,j)=>{if(p.i===idx)k=j});if(k>=0)out.splice(k+1,0,petPage(c,P,idx))}
 return out}
const newSegs=(c,P)=>{const T=NEW[c];if(!T)return [];const base=P[SCN[c]]||P[0];return T.slice(0,3).map(t=>mk(t,clone(base)))};
const endPage=(c,P)=>{const T=NEW[c];if(!T)return null;return mk(T[3],clone(P[SCN[c]]||P[0]),'end26')};
const ST26=window.ST26=window.ST26||{};
ST26.NEW=NEW;ST26.PET=PET;
ST26.plan=function(r,P){if(!r||!P)return r;const c=r.c;
 let pcs=[];(r.segs||[]).forEach(s=>pcs.push(...s.pages));
 pcs=swapPrince(pcs,c,P);
 const segs=[];const R=pcs.length;
 if(R){const n=Math.min(R,3),base=Math.floor(R/n);let extra=R%n,k=0;for(let s=0;s<n;s++){const m=base+(extra>0?1:0);if(extra>0)extra--;segs.push({at:s+1,pages:pcs.slice(k,k+m)});k+=m}}
 newSegs(c,P).forEach((pg,j)=>{const at=[3,6,9][j];if(at>=(r.nl||10))return;const s=segs.find(x=>x.at===at);if(s)s.pages.push(pg);else segs.push({at,pages:[pg]})});
 segs.sort((a,b)=>a.at-b.at);r.segs=segs;r.st26=1;return r};
ST26.list=function(mode,c,K,pl,P,arg){
 if(mode==='full'){let L=swapPrince(P.slice(),c,P);if(NEW[c]){L=L.concat(newSegs(c,P));const e=endPage(c,P);if(e)L.push(e)}return {list:L}}
 if(mode==='st26end'){const e=endPage(c,P);return {list:e?[e]:[],endLabel:'看大結局',onEnd:()=>{PASS.c=c;go('chend')}}}
 return null};
ST26.avatar=function(t){t=String(t||'');
 if(/^小寵物/.test(t)){try{return {h:myPet('class="small"'),n:'小寵物'}}catch(e){return null}}
 const m=/^([^，。！？：「」]{1,7}?)說：/.exec(t);const k=m&&m[1];if(k&&SPK[k]&&typeof AN!=='undefined'&&AN[SPK[k]]){try{return {h:animal(SPK[k]),n:k}}catch(e){}}return null};
/* 破關小劇場那句換成結局 */
function fixT93(){try{const T=window.TH93&&TH93.T93;if(!T)return;Object.keys(NEW).forEach(k=>{const c=+k;if(T[c]){T[c].line=NEW[c][3];delete T[c].b}})}catch(e){console.log('st26 t93',e)}}
/* 第 20、25 章：大結局前先播結局頁 */
const PASS={c:-1};
function wrapShow(){const _show=show;show=function(name,arg){
 try{if(name==='chend'&&ENDCH.includes(S.ch)&&ON()&&!S.pmode&&!(window.TH93&&TH93.TH&&TH93.TH.big)){if(PASS.c===S.ch){PASS.c=-1}else return _show.call(this,'story19',{mode:'st26end',c:S.ch})}}catch(e){console.log('st26 end',e)}
 return _show.apply(this,arguments)}}

/* ---------- 3. 第 41、45 章：金框裡掛她塗過的畫 ---------- */
function painted(){let P={};try{P=paintGet()||{}}catch(e){}try{return PICS.map((p,i)=>i).filter(i=>PICS[i]&&PICS[i].r&&(!!P[i]||Object.keys((S.colors||{})[i]||{}).length>0))}catch(e){return []}}
function myPic(){const L=painted();if(!L.length)return -1;let k=-1;try{k=V2.wallPic7}catch(e){}return L.includes(k)?k:L[L.length-1]}
const KA='<rect width="100" height="75" fill="#FFF6EC"/>',KE='fill="#FF8A80"/>';
const KA5='<rect width="100" height="75" fill="#FFF8E8"/>',KE5='d="M28 30 q4 -4 8 0 q4 -4 8 0"';
function swapArt(s){const i=myPic();if(i<0||typeof s!=='string'||(s.indexOf(KA)<0&&s.indexOf(KA5)<0))return s;
 let pic='';try{pic=String(picSVG(i,true)||'')}catch(e){return s}const m=pic.match(/<svg[\s\S]*<\/svg>/);if(!m)return s;
 const one=m[0].replace(/^<svg([^>]*)>/,(x,a)=>'<svg'+a.replace(/\s(x|y|width|height|preserveAspectRatio|class|style)="[^"]*"/g,'')+' x="0" y="0" width="100" height="75" preserveAspectRatio="xMidYMid slice">');
 // 主角的畫（kidArt 7：兒童畫展區金框、邀請卡）和展覽廳金框那一張（kidArt 5）都換成她的畫
 const rep=(s,A,E)=>{let out='',k=0;for(;;){const a=s.indexOf(A,k);if(a<0){out+=s.slice(k);break}let b=s.indexOf(E,a);if(b<0){out+=s.slice(k);break}b=s.indexOf('/>',b);if(b<0){out+=s.slice(k);break}
  out+=s.slice(k,a)+'<rect width="100" height="75" fill="#FFFFFF"/>'+one;k=b+2}return out};
 return rep(rep(s,KA,KE.slice(0,-2)),KA5,KE5)}
function wrapBG(){try{[typeof CHBG!=='undefined'?CHBG:null,window.BG41].forEach(O=>{if(!O)return;Object.keys(O).filter(k=>/^(museum45|home41)/.test(k)).forEach(k=>{const f=O[k];if(typeof f!=='function'||f.__st26)return;const g=function(){const s=f.apply(this,arguments);try{return swapArt(s)}catch(e){return s}};g.__st26=1;O[k]=g})})}catch(e){console.log('st26 bg',e)}}
ST26.myPic=myPic;ST26.swapArt=swapArt;

/* ---------- 4. 第 50 章：我的房間＝她佈置的房間 ---------- */
const roomOK=()=>{try{return !!S.room&&Object.keys(S.room).some(k=>S.room[k])}catch(e){return false}};
ST26.roomOK=roomOK;
// 每個危險點：新的點擊位置、壞的樣子／好的樣子各要移多少（原本的圖照用，整個搬過去）
const LAY={bagbed:{x:150,y:250,b:[-40,-50],g:[-40,-50]},flash:{x:262,y:364,a:[-42,46]},strip:{x:560,y:450,b:[230,30],g:[230,30]},
 scis:{x:600,y:312,b:[0,30],g:[0,30]},chair:{x:740,y:346,b:[384,56],g:[0,60]},toys:{x:150,y:420,b:[-590,0],g:[-260,0]},map:{x:430,y:150}};
const mv=(f,d)=>K=>{const s=f(K);return d&&s?`<g transform="translate(${d[0]} ${d[1]})">${s}</g>`:s};
function setupHome50(){try{const D=window.__danger8;if(!D||!D.SC||!D.SC.home50r||D.SC.home50r.__st26)return;const H=D.SC.home50r;H.__st26=1;
 const ORIG={bg:H.bg,items:H.items.map(it=>Object.assign({},it))};
 const apply=on=>{H.items.forEach(it=>{const o=ORIG.items.find(x=>x.id===it.id);if(!o)return;const L=on&&LAY[it.id];
   it.x=L?L.x:o.x;it.y=L?L.y:o.y;if(o.bad)it.bad=L&&L.b?mv(o.bad,L.b):o.bad;if(o.good)it.good=L&&L.g?mv(o.good,L.g):o.good;if(o.art)it.art=L&&L.a?mv(o.art,L.a):o.art})};
 const hero=()=>{try{return `<g class="q8hero">${String(princess(S.look)).replace(/^<svg /,'<svg x="380" y="300" width="105" height="150" preserveAspectRatio="xMidYMax meet" ')}</g>`}catch(e){return ''}};
 const mag=`<g transform="translate(500 370)"><g transform="scale(1.1)"><path d="M10 10 L30 30" stroke="#B8865A" stroke-width="8" stroke-linecap="round" fill="none"/><circle r="16" fill="#DFF4FF" stroke="#FFD24D" stroke-width="6"/><ellipse cx="-5" cy="-5" rx="5" ry="3" fill="#FFFFFF" opacity=".8"/></g></g>`;
 const desk=`<g transform="translate(0 30)"><rect x="520" y="300" width="180" height="14" rx="5" fill="#E8B888"/><rect x="530" y="314" width="10" height="80" rx="3" fill="#D8A070"/><rect x="680" y="314" width="10" height="80" rx="3" fill="#D8A070"/><rect x="540" y="240" width="8" height="60" rx="3" fill="#B8A8E8"/><path d="M524 240 h40 l-8 -24 h-24Z" fill="#FFE07A"/><rect x="620" y="262" width="26" height="38" rx="6" fill="#9FE0C8"/></g>`;
 const map=`<g transform="translate(430 150)"><rect x="-58" y="-42" width="116" height="84" rx="6" fill="#FFFFFF"/><rect x="-50" y="-34" width="100" height="68" rx="3" fill="#F4F8FF"/><path d="M-46 -28 H46 V28 H-46Z M-4 -28 V0 H46" stroke="#9AA8C8" stroke-width="2.4" fill="none"/><path d="M-26 -10 L-26 16 L-42 16" stroke="#3FCB84" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M-42 16 l7 -5 v10Z" fill="#3FCB84"/><circle cx="-26" cy="-10" r="4.4" fill="#FF6A8A"/></g>`;
 // 樓梯口（左下角：往下的樓梯＋扶手）
 const stairs=`<g><path d="M0 428 H122 V500 H0Z" fill="#B88A5E"/>${[0,1,2,3].map(i=>`<rect x="${6+i*8}" y="${436+i*16}" width="${110-i*16}" height="10" rx="3" fill="#E8C8A0"/>`).join('')}<path d="M126 500 V418" stroke="#C99A6A" stroke-width="7" stroke-linecap="round"/><path d="M0 410 H128" stroke="#E0B080" stroke-width="7" stroke-linecap="round"/>${[24,56,90].map(x=>`<path d="M${x} 410 V428" stroke="#E0B080" stroke-width="4"/>`).join('')}</g>`;
 H.bg=function(K){const on=roomOK();apply(on);if(!on)return ORIG.bg.apply(this,arguments);
  let R;try{R=roomSVG()}catch(e){R=null}if(!R||!R.bg){apply(false);return ORIG.bg.apply(this,arguments)}
  // 房間圖是 800×400，這裡是 800×500：上下各 50 用房間最上面、最下面那一條拉長補滿
  return `<svg x="0" y="0" width="800" height="54" viewBox="0 0 800 30" preserveAspectRatio="none" overflow="hidden">${R.bg}</svg><svg x="0" y="446" width="800" height="54" viewBox="0 370 800 30" preserveAspectRatio="none" overflow="hidden">${R.bg}</svg><svg x="0" y="50" width="800" height="400" viewBox="0 0 800 400" overflow="hidden">${R.bg}</svg>`+map+desk+stairs+hero()+mag};
 }catch(e){console.log('st26 home50',e)}}

setTimeout(()=>{try{fixT93();wrapShow();wrapBG();setupHome50()}catch(e){console.log('st26 init',e)}},0);
const css=document.createElement('style');css.textContent=`.scene .actors>.st26pet{height:58%;align-self:flex-end;display:inline-flex;align-items:flex-end}.scene .actors>.st26pet>svg{height:100%;width:auto}
@media (prefers-reduced-motion:reduce){.scene .actors>.st26pet{animation:none!important}}.lite .scene .actors>.st26pet{animation:none!important}`;document.head.appendChild(css);
}catch(e){console.log('n26d_story',e)}}).toString()+')()')})();
