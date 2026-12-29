/* ================= 3.4 主角群加入故事（n36a2_story.js）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 1. 第 2、3、4 章原本的小事件各多兩頁：露比（鴨弟弟）、米亞（音樂盒）、里歐（化石腳印）來幫忙、然後一起走。原本的句子和圖不動。
 * 2. 第 5 章結局後多一頁（三位一起推開大門）；第 6 章開頭「找到王子以後，大家一起開舞會」那頁站五個人（不加句子）。
 * 3. 其他每一季的最後一章（10、15…75）結局後多一頁五人合照。
 * 4. 王子版第 26～75 章：火花那頁後面多一頁公主（家長 12/29 同意）。公主版第 27～55 章單數章：把以前拿掉的王子那頁放回來（錄音本來就有）。
 * 圖用 CAST36（B34）；沒有圖就不加頁，不會壞。包在 ST26.plan／list／avatar 外面（n26d、n27f、n32f、n33a 之後）。台詞 lines/C36_cast.tsv。window.__c36off=1 整個關掉。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
if(window.__c36off)return;
if(!window.CAST36||!CAST36.svg||!window.ST26||!ST26.plan||!window.ST33){if(TRY<60)setTimeout(()=>MAIN(TRY+1),TRY<4?0:100);else console.log('n36a2: 還沒有 CAST36，故事先照舊');return}
if(ST26.__c36)return;ST26.__c36=1;
const BOY=()=>{try{return !!ISBOY}catch(e){return window.HERO==='prince'}};
const PR=(()=>{try{return NPCP}catch(e){return '公\u2060主'}})();
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
/* 在哪一句後面加（c＝章的索引；k＝原本小事件的第幾句；頁：說的話、誰、姿勢） */
const JOIN={
 1:[[0,'一個綁紅髮帶的女生跑過來，說：「我叫露比！我跑得很快，我陪你去找！」','ruby','run'],[2,()=>BOY()?'露比說：「我也想幫你找火花，可以一起去嗎？」當然可以！':'露比說：「我也想幫你找王子，可以一起去嗎？」當然可以！','ruby','wave']],
 2:[[0,'一個戴護目鏡的女生走過來，說：「我叫米亞！我們打開看看，好不好？」','mia','hold'],[2,'米亞說：「我會修東西，路上一定用得到。我也要去！」','mia','wave']],
 3:[[0,'一個戴圓眼鏡的男生走過來，小聲說：「噓，你看！地上有小腳印。我叫里歐。」','leo','point'],[2,'里歐收好放大鏡，說：「我幫你們看路，我們一起走吧！」','leo','wave']]};
const GATE0='米亞、里歐、露比都來了。我們一起，把大門推開！',GATE1='米亞、里歐、露比都來了。我們一起去救火花！',GATE=BOY()?GATE1:GATE0;   // 王子版第 5 章是去彩虹上救火花
const PHOTO='來，我們五個一起，拍一張合照！';
/* 王子版的公主（索引＝第幾章） */
const PRL={26:'我們一起當小太空人！',27:'在月球上跳一跳，好像在飛！',28:'我要把北斗七星畫下來！',29:'我們一起輕輕刷，找化石！',30:'外套穿好，我們去看企鵝！',31:'我也要學存錢！',32:'我們先想一想，需要買什麼！',33:'我也來幫忙擺碗筷，等一下一起吃飯！',34:'我們一起去幫兔兔慶生！',35:'我想幫家人挑一份小禮物！',
 36:'我們一起當大自然小守護者！',37:'拿好放大鏡，我們慢慢看！',38:'玩水的時候，一定要有大人陪！',39:'地震的時候，我會用手護住頭和脖子！',40:'今天晚上，我們一起看星星！',41:'坐捷運的時候，我們都牽好大人的手！',42:'小聲一點，我們一起找好看的書！',43:'我陪你一起去，看醫生不害怕！',44:'小導遊，請你帶路！',45:'我好想快一點看到你的畫！',
 46:'我們一起當安全小隊員！',47:'我們回家就跟爸媽約好通關密語！',48:'我們一起在淺水區玩水！',49:'我們一起扣好安全帽的扣環！',50:'我來幫你拿小貼紙！',51:'我們一起坐熱氣球看地球！',52:'我來幫你找最大的海！',53:'我們一起陪滴滴去大海！',54:'我來幫駱駝爺爺找迷路的小動物！',55:'我們一起看大樹爺爺怎麼過一年！',
 56:'我們一起去亞洲！我的行李收好了！',57:'我最喜歡城堡了，我們一起去看！',58:'我們一起從北美洲飛到南美洲！',59:'我們一起安安靜靜地看動物！',60:'我要跟每一位朋友說他們家鄉的你好！',61:'我想學拉小提琴，我們一起去看！',62:'我來搖沙鈴，你當小鼓手！',63:'我來畫紅紅的太陽，你來畫藍藍的天空！',64:'我來演小貓，你來當說故事的人！',65:'我們一起跳舞，跳錯了也沒關係！',
 66:'我想看看我的眼睛有多厲害！',67:'我想學喀啦先生彎彎膝蓋！',68:'我也想知道飯會去哪裡！',69:'我的牙齒也搖搖的耶！',70:'我們比一比，誰先準備好睡覺！',71:'我第一次來的時候，也好緊張喔！',72:'我跟好朋友也吵過架，後來我們和好了！',73:'我來幫你們大聲加油！',74:'說實話的時候，我的心也會怦怦跳！',75:'我也來幫忙，大聲說歡迎光臨！'};
const prl=n=>PRL[n]?`${PR}也來了，她說：${PRL[n]}`:'';
const V=x=>typeof x==='function'?x():x;
const cast=(id,pose)=>{try{return CAST36.svg(id,{pose:pose||'stand'})||''}catch(e){return ''}};
const hero=()=>{try{return princess(S.look)}catch(e){return ''}};
const partner=()=>{try{const s=window.R99&&R99.partnerSVG&&R99.partnerSVG();if(s)return s}catch(e){}try{return BOY()?princess(PRINCESS_NPC):prince()}catch(e){return ''}};
const HH={mia:92,leo:89,ruby:95};
const sp=(h,s,say)=>`<span class="st33i"${say?' data-say="1"':''} style="height:${h}%">${s}</span>`;
/* 用旁邊那一頁的背景，換上站著的人 */
const scOf=(base,html,big)=>{const b=base&&base.scene;if(!b||!b.cloneNode)return null;const sc=b.cloneNode(true);sc.classList.add('s33');const a=sc.querySelector('.actors');if(!a)return null;a.innerHTML=html+(big?'<i class="small" hidden></i>':'');a.removeAttribute('data-rmin');sc.querySelectorAll('.st33fr,.st33front').forEach(x=>x.remove());return sc};
const lazy=(t,mk,part)=>{const p={i:'c36',t,say:[t],scroll:null,names:null,part:part||'c36',c36:1};let v=null,done=0;Object.defineProperty(p,'scene',{configurable:true,enumerable:true,get(){if(!done){done=1;try{v=mk()}catch(e){console.log('c36 scene',e)}}return v},set(x){done=1;v=x}});return p};
const five=()=>{const P=partner();return sp(88,cast('mia','wave'),1)+sp(100,hero())+sp(100,P)+sp(92,cast('ruby','wave'))+sp(85,cast('leo','wave'))};
/* 五個人站滿整排（合照、第 6 章開頭）：寵物和旁邊的小圖先收起來，才放得下大一點的人 */
const group=(base,photo)=>{const sc=scOf(base,five(),1);if(!sc)return null;sc.classList.add('c36five');if(photo)sc.classList.add('c36photo');sc.querySelectorAll(':scope>.st19comp,:scope>.st27prop,:scope>.st33pt').forEach(x=>x.remove());return sc};
/* 第 6 章開頭第一句「找到王子以後，大家一起開舞會」：五個人都在 */
/* 第 75 章最後的合照：大家回到城堡前面拍（背景是新首頁的城堡，跟著現在的時間） */
const atCastle=sc=>{try{const H=window.HOME36;if(!sc||!H||!H.scene||(H.state&&H.state.off))return sc;const w=innerWidth,h=innerHeight,[W,K,art]=w>h&&h<520?[800,485,[215,16,370,238]]:w<h&&w/h<.52?[720,1000,[50,200,620,470]]:[1000,1000,[150,130,700,520]];
 const r=H.scene({W,H:K,ph:H.phase(),lite:document.body.classList.contains('lite'),nomush:1,art,pr:[-9999,0,1,1],zones:[[W*.1,K*.8,W*.8,K*.2]]}),d=document.createElement('div');d.innerHTML=r.svg;const g=d.firstElementChild,b=sc.querySelector('svg.bg');if(!g||!b)return sc;
 g.setAttribute('class','bg');g.removeAttribute('width');g.removeAttribute('height');g.setAttribute('preserveAspectRatio','xMidYMax slice');b.replaceWith(g)}catch(e){console.log('c36 castle',e)}return sc};
const party=p0=>{let v=null,done=0;const o=Object.assign({},p0);delete o.scene;const old=p0.scene;Object.defineProperty(o,'scene',{configurable:true,enumerable:true,get(){if(!done){done=1;try{v=group(p0,0)||old}catch(e){v=old}}return v},set(x){done=1;v=x}});o.c36=1;return o};
const has=(L,t)=>L.some(p=>p.t===t);
function addJoin(c,pages){const J=JOIN[c],N=(window.ST33&&ST33.NEW||{})[c];if(!J||!N)return;J.forEach(([k,tx,id,pose])=>{const t=V(tx);const i=pages.findIndex(p=>p.t===N[k]);if(i<0||has(pages,t))return;const base=pages[i];pages.splice(i+1,0,lazy(t,()=>scOf(base,sp(100,hero())+sp(HH[id],cast(id,pose),1),0),'c36j'))})}
const isFire=p=>/^火花/.test(ht(p.t||''));
function addPrincess(c,pages){const t=prl(c+1);if(!BOY()||!t||has(pages,t))return;const i=pages.findIndex(isFire);if(i<0)return;const base=pages[i];pages.splice(i+1,0,lazy(t,()=>scOf(base,sp(100,hero())+sp(100,partner(),1),1),'c36p'))}
function backPrince(c,pages,P0){const n=c+1;if(BOY()||n<27||n>55||n%2===0)return;const i=pages.findIndex(p=>/^小寵物/.test(p.t||''));if(i<0)return;const o=(P0||[]).find((p,k)=>k>0&&/^王子(?!.*基地)/.test(ht(p.t||'')));if(!o||has(pages,o.t))return;pages.splice(i+1,0,o)}
const ENDS=[9,14,19,24,29,34,39,44,49,54,59,64,69,74];
const _plan=ST26.plan,_list=ST26.list,_av=ST26.avatar;
ST26.plan=function(r,P0){const q=_plan.apply(this,arguments);try{if(q)(q.segs||[]).forEach(s=>{addJoin(q.c,s.pages);addPrincess(q.c,s.pages);backPrince(q.c,s.pages,P0)});if(q&&q.c===5&&q.hookPage&&!q.hookPage.c36&&cast('mia'))q.hookPage=party(q.hookPage)}catch(e){console.log('c36 plan',e)}return q};
ST26.list=function(mode,c,K,pl,P0,arg){const o=_list.apply(this,arguments);try{
 if(o&&o.list&&mode==='full'){addJoin(c,o.list);addPrincess(c,o.list);backPrince(c,o.list,P0);if(c===5&&o.list[0]&&!o.list[0].c36&&cast('mia'))o.list[0]=party(o.list[0])}
 if(o&&o.list&&/^st\d+end$/.test(mode)){const base=o.list[o.list.length-1];if(base&&base.scene){if(c===4&&!has(o.list,GATE))o.list.push(lazy(GATE,()=>scOf(base,sp(88,cast('mia','wave'),1)+sp(100,hero())+sp(85,cast('leo','wave'))+sp(92,cast('ruby','wave')),1),'c36g'));else if(ENDS.includes(c)&&!has(o.list,PHOTO))o.list.push(lazy(PHOTO,()=>{const g=group(c===54&&window.ST33&&ST33.scene&&{scene:ST33.scene(54,0,P0)}||base,1);return c===74?atCastle(g):g},'c36f'))}}
 }catch(e){console.log('c36 list',e)}return o};
/* 說話的人的頭像 */
const WHO=[[/露比/,'ruby','露比'],[/米亞/,'mia','米亞'],[/里歐/,'leo','里歐']];
ST26.avatar=function(t){t=String(t||'');if(t===GATE||t===PHOTO)return null;if(/^公\u2060?主(也來了|說)/.test(t)&&BOY()){try{return {h:partner(),n:'公主'}}catch(e){}}for(const [r,id,n] of WHO)if(r.test(t)&&t.includes('說')){const s=cast(id,'stand');if(s)return {h:s,n}}return _av?_av.apply(this,arguments):null};
/* 小手指：指說話的那一位 */
try{const _a=window.__st19aim;if(typeof _a==='function')window.__st19aim=function(o){try{const e=o&&o.p&&o.p.c36&&o.scene&&o.scene.querySelector('.actors>[data-say]');const s=e&&e.querySelector('svg');const r=s&&s.getBoundingClientRect();if(r&&r.width)return {el:e,x:r.left+r.width*.5,y:r.top+r.height*.56}}catch(x){}return _a.apply(this,arguments)}}catch(e){}
window.CASTST36={JOIN,PRL,prl,GATE,PHOTO,five,partner};
const css=document.createElement('style');css.id='c36css';css.textContent=`.scene.c36photo::after{content:'';position:absolute;inset:0;border:10px solid #FFFDF6;border-bottom-width:26px;border-radius:14px;box-shadow:inset 0 0 0 2px #EAD8B8;pointer-events:none;z-index:5}.scene.c36five .actors,.st19stage .scene.c36five .actors{gap:0!important;left:3%!important;right:3%!important;width:94%!important;max-width:none!important;margin:0!important;transform:none!important;translate:none!important;scale:none!important;height:min(34cqw,60cqh)!important;justify-content:center!important}.scene.c36photo .actors,.st19stage .scene.c36photo .actors{bottom:32px!important}.scene.c36five .actors>.st33i+.st33i{margin-left:min(-5.6cqw,-1px)}`;document.head.appendChild(css);
}catch(e){console.log('n36a2',e)}};MAIN(0)}).toString()+')()')})();
