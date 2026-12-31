/* ================= 3.3 故事頁變成一本打開的故事書（n34a5_story.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換樣子：故事、句子、語音、翻頁、線索星星、點朋友都照 1.9 的 SCREENS.story19，沒有動。
 *  1 直放：上面是大圖、下面是同一本書的字頁；圖吃掉多出來的高度，按鈕在書頁最下面。橫放：左邊圖、右邊字頁。
 *  2 字：一頁一頁照螢幕量，放得下多大就多大（手機最大 26、iPad 最大 36），太長的才縮小。
 *  3 有瀏海的手機：外框已經讓開瀏海，這裡不再讓第二次。
 * 接口：故事頁每畫一頁會叫 window.__st19lo(root)（A32 留的），換成這裡的 fit。window.__a34oldst=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const OLD=window.__st19lo;
/* 好斷的地方才斷行：把字切成一個一個詞，中間放可以換行的點（字的內容不變）；太舊的瀏覽器沒有切詞就照原本 */
let SG=null;try{SG=new Intl.Segmenter('zh-Hant',{granularity:'word'})}catch(e){}
/* 切詞會切錯的詞（新朋友、市集、屋頂、存錢筒…）、數字和單位、短短的「」整個不拆開；以後看到新的，加在 KW 就好 */
const KW=new RegExp(['([一-龥]{2})\\1|([一-龥])來\\2去|([一-龥])\\3([一-龥])\\4|[這那]一?[個種季隊站次頭層面棵]|下一[個班站次]月?|一整[年天]|長[高壯大]|打拍子|轉圈圈|掃街|指揮中心|自行車道|候診椅|大鐘塔|扭結麵包|小禮物袋|綠花椰菜|[鐵紙]做的|(?:長頸鹿|大象|海鮮|飲料|水果|蔬菜|麵包)區|新朋友|好朋友家?|朋友家|小?公主|小?王子|太空人|小綠人|小紅人|機器人|雪人|陌生人|市集|月台|洗手台|收銀台|手扶梯|電扶梯|電梯門|車門|捷運[門站]|冰箱門|車子|輪子|鍋子|盤子|椅子|桌子|袋子|尖帽子鍋|鋁罐|鋁箔包|塑膠[杯袋]|飲料杯|垃圾[車袋桶]|廚餘桶?|回收桶|存錢筒|手電筒|澆水壺|熱水壺|洗衣球|止滑墊|置物櫃|游泳圈|扣環|耳溫槍|身高尺|便當盒|圖畫紙|色紙|紙船|紙箱|消防[員車]|護理師|老師們|藝術節|屋頂|木地板|木頭|冰屋|冰原|野菇|花椰菜|小番茄苗?|小黃鴨|橡果|菊石|長毛象|迅猛龍|北極狐|燕鷗|牛羚|奇異鳥|櫻花鉤吻鮭|台灣藍鵲|月球車|日食|月食|水霧|淨灘|博愛座|嬰兒車|繪本區|繪本|圖卡|鬼抓人|躲貓貓|手作|之旅|五大洋|七大洲|橫條|米字旗|海鮮燉飯|燉飯|肉派|玉米[餅糕]|口袋餅|泡泡水|乳牙|換牙|新牙齒?|沙堡|沙包|沙子|見面|下課|上課|走丟|充電|充飽電?|跑累|走累|舉起手|洗完[手澡]|刷完牙|游完泳|過年前?|過馬路|過生日|騎車|寄信|怦怦跳|不過氣|這一季|吃剩|唸起來|叫號燈|展覽廳|颱風天|星星班|月亮班|小提琴|愛心[幣箱]|喀啦先生|看得[到見]|聽得[到見]|不知道|不[會能可]以?|好一鍋|一一[九零]|[\\d一二兩三四五六七八九十幾]+ ?[個隻顆條根片枝張塊盒袋瓶杯本座棵朵台輛元件排次句頁層疊](?:人|月|章|洲)?|[\\d]+ [元個顆盒瓶]|第[一二三四五六七八九十幾]+[個排名站頁層章關]?|哪一?[個種國邊顆張根條頁間區站班次隊]|「[^」]{1,6}」'].join('|'),'g');
const kept=s=>{const o=new Set();KW.lastIndex=0;let m;while((m=KW.exec(s))){for(let i=1;i<m[0].length;i++)o.add(m.index+i);KW.lastIndex=m.index+1}return o};
/* 一段字可以斷的地方：回傳 [[第幾個字前面, 好不好斷]…]，2 好斷（標點後面是 3）、1 勉強可以（只有排兩行太難看的時候才用） */
const cuts=s=>{const g=[...SG.segment(s)].map(x=>x.segment),K=kept(s),out=[];let at=0,b='';g.forEach((x,i)=>{const p=g[i-1]||'';if(i){const pun=/[，。！？、；：…]\s*$/.test(p)||/[，。！？…]」$/.test(s.slice(0,at)),aft=s.slice(at+x.length,at+x.length+1),never=K.has(at)||x==='前'||(/^[上下]$/.test(x)&&/^[，。？！、的有]?$/.test(aft))||/^[\s，。！？、；：」』）…～・]/.test(x)||/[「『（]$/.test(p)||(/[\dA-Za-z]\s*$/.test(s.slice(0,at))&&/^\s|^[元個顆]/.test(x));
  const glue=!pun&&(p.slice(-1)===x[0]||(/^(公主|王子|老師|爺爺|阿姨|教練)$/.test(x)&&!/[，。！？、；：」』）\s]$/.test(p))||/^(了|的|吧|呢|喔|嗎|著|過|們|裡|上|下|來|去|個|顆|隻|間|樣|些|好|完|到|媽|爸|邊|們|時候|以後|以前|之前|之後)$/.test(x)||(/^(好|很|太|更|最|不|沒|再|先|就|也|都|要|會|把|被|跟|在|往|從|對|向|讓|幫|一|這|那|每|第|小|大|多|少|有|又|還|是|去|來|快|用|和)$/.test(p)&&b.length+x.length<8));
  const bad=/^(了|的|吧|呢|喔|嗎|著|過|們|裡|個|顆|隻|間|樣|些|完|到|媽|爸|邊)$/.test(x)||p.slice(-1)===x[0]||/^(好|很|太|更|最|不|沒|再|一|這|那|每|第|小|大)$/.test(p);
  if(!never){if(!glue){out.push([at,pun?3:2]);b=''}else if(!bad)out.push([at,1])}}b+=x;at+=x.length});return out};
const phrase=el=>{if(!el||!SG||el.dataset.w34)return;el.dataset.w34='1';try{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),L=[];let t;const HT=typeof heroT==='function'&&!(el.closest&&el.closest('.vlog'))?heroT:null;/* 主角是王子：先把「公主」換成「王子」再切詞，不然切開以後就換不到了 */while(t=w.nextNode())if(/[\u3400-\u9fff]/.test(t.nodeValue)){if(HT){const h=HT(t.nodeValue);if(h!==t.nodeValue)t.nodeValue=h}L.push(t)}
 L.forEach(t=>{const v=t.nodeValue,f=document.createDocumentFragment();let a=0;cuts(v).forEach(([i,q])=>{if(q<2)return;f.appendChild(document.createTextNode(v.slice(a,i)));f.appendChild(document.createElement('wbr'));a=i});f.appendChild(document.createTextNode(v.slice(a)));t.parentNode.replaceChild(f,t)});el.classList.add('w34');if(!window.__a34oldw&&el.matches('.stage>.talk .prompt'))even(el)}catch(e){console.log('n34a5 詞',e)}};
/* 挑斷的地方：行數最少，每行字數差不多，標點後面最好，盡量不留一兩個字、不斷在單個字旁邊 */
const pick=(s,B,at,Lx,Rx,W,o=0)=>{const N=at.length;if(Rx[N-1]+o<=W)return [];const len=(a,b)=>s.slice(at[a],b<N?at[b]:s.length).replace(/[\s，。！？、；：「」『』（）…～・]/g,'').length,wid=(a,b)=>Rx[b-1]-(a?Lx[a]:-o);
 for(let n=2;n<8;n++){const mean=Rx[N-1]/n,D=Array.from({length:n+1},()=>Array(N+1).fill(null));D[0][0]=[0,-1];
  for(let l=1;l<=n;l++)for(let b=1;b<=N;b++)for(let a=0;a<b;a++){if(!D[l-1][a]||wid(a,b)>W)continue;const c=len(a,b),q=b<N?B.get(at[b]):3,sg=q===2&&(b<N&&(/^.$/.test(s.slice(at[b],b+1<N?at[b+1]:s.length).replace(/[，。！？、；：」]/g,''))||at[b]-at[b-1]===1));const v=D[l-1][a][0]+((Rx[b-1]-(a?Lx[a]:0)-mean)/W)**2*1.300+(c<2?3:c<3?.6:c<4?.06:0)+(q===3?0:q===2?(sg?.17:.08):.32);if(!D[l][b]||v<D[l][b][0])D[l][b]=[v,a]}
  if(!D[n][N])continue;const out=[];let b=N;for(let l=n;l>0;l--){b=D[l][b][1];if(b>0)out.push(at[b])}return out}return []};
/* 題目列（H6）：一行放得下就跟小牌子（「交通」「保護自己」）同一行；放不下的，小牌子自己一行、題目從下一行開始，每一行差不多長。
 * 斷的地方放 <br class="b34">。四行以上的字縮一點（最小縮到 .86；375×667 這種矮的手機三行就縮到 .91）。矮的橫放地方小：多一行的時候，小牌子才留在同一行。字寬用畫布量，不用整頁重排 */
let QX=null;const qw=(f,t)=>{QX=QX||document.createElement('canvas').getContext('2d');QX.font=f;return QX.measureText(t).width};
function even(p){p.querySelectorAll('br.b34').forEach(b=>b.remove());p.classList.remove('tg34','sz34');if(p.querySelector('br,.h22pq,.ear,svg,img,ruby,button'))return;const cs=getComputedStyle(p),W=p.clientWidth-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0)-1;p.__w34=p.clientWidth+'|'+cs.fontSize;if(W<60)return;
 const T=[],w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let t,s='';while(t=w.nextNode()){if(t.parentElement.closest('.qtag')||!t.nodeValue)continue;T.push([t,s.length]);s+=t.nodeValue}if(s.length<4)return;
 const x=[0];T.forEach(([t])=>{const c=getComputedStyle(t.parentElement),f=c.fontWeight+' '+c.fontSize+' '+c.fontFamily,ls=parseFloat(c.letterSpacing)||0,v=t.nodeValue,b=x[x.length-1];for(let i=1;i<=v.length;i++)x.push(b+qw(f,v.slice(0,i))+ls*i)});
 const tag=p.querySelector('.qtag'),tw=tag?tag.offsetWidth+(parseFloat(getComputedStyle(tag).marginRight)||0):0;if(tw+x[s.length]<=W)return;
 const B=new Map(cuts(s).map(q=>[q[0],q[1]])),at=[0].concat([...B.keys()].filter(i=>i>0&&i<s.length).sort((a,b)=>a-b)),end=at.slice(1).concat(s.length).map(i=>{while(i>1&&/\s/.test(s[i-1]))i--;return i});
 const go=(k,o)=>x[s.length]*k+o<=W?[]:pick(s,B,at,at.map(i=>x[i]*k),end.map(i=>x[i]*k),W,o);
 let k=1,L=go(1,0);const low=innerHeight<=520&&innerWidth>innerHeight;if(tag&&low){const q=go(1,tw);if(q.length&&q.length<L.length+1){L=q}else p.classList.add('tg34')}else{if(tag)p.classList.add('tg34');if(!L.length&&x[s.length]>W)for(const z of [.955,.91,.86,.8]){const q=go(z,0);if(q.length){k=z;L=q;break}}/* 有一塊不能拆的比框還寬（「我不認識你！」）：字再縮一點 */const mx=innerHeight<700?1:2;if(L.length>mx)for(const z of [.955,.91,.86]){if(z<.9&&L.length<3)break;const q=go(z,0);if(q.length&&q.length<L.length){k=z;L=q;if(L.length<=mx)break}}if(L.length>mx&&k>.91){const q=go(.91,0);if(q.length){k=.91;L=q}}}
 if(k<1){p.style.setProperty('--q34',(parseFloat(cs.fontSize)*k).toFixed(1)+'px');p.classList.add('sz34')}
 L.sort((a,b)=>b-a).forEach(i=>{const q=T.filter(z=>z[1]<=i).pop();let nd=q[0];if(i>q[1])nd=nd.splitText(i-q[1]);while(!nd.previousSibling&&nd.parentNode!==p)nd=nd.parentNode;const e=document.createElement('br');e.className='b34';nd.parentNode.insertBefore(e,nd)})}
window.PH34=phrase;window.PH34c=cuts;
const need=sd=>{const cs=getComputedStyle(sd),k=[...sd.children].filter(e=>e.offsetHeight),g=parseFloat(cs.rowGap)||0;return k.reduce((t,e)=>t+e.offsetHeight,0)+g*Math.max(0,k.length-1)+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)};
const fit=root=>{if(!root)return;if(window.__a34oldst){if(OLD)OLD(root);return}
 root.classList.remove('lo');root.classList.add('b34');root.querySelectorAll('.st19text,.st19tip').forEach(phrase);const m=root.querySelector('.st19main'),sd=root.querySelector('.st19side'),fr=root.querySelector('.st19frame');if(!m||!sd||!fr)return;
 const W=m.clientWidth,H=m.clientHeight,pt=innerHeight>=innerWidth,low=!pt&&innerHeight<=520;root.classList.toggle('pt',pt);root.classList.toggle('low',low);
 const set=(f,w)=>{root.style.setProperty('--tf',f+'px');if(w)root.style.setProperty('--sw',w+'%')};
 if(pt){const pad=W>600,mx=pad?36:Math.min(26,Math.round(W*.068)),mn=pad?26:19,lim=H-Math.min(H*.52,W*(pad?.92:.98));let f=mx;set(f);while(f>mn&&need(sd)>lim)set(--f);return}
 const st=low?[[37,20,18],[42,19,17],[48,18,16],[55,16,15]]:[[32,Math.round(Math.min(34,16+innerHeight*.022)),24],[38,26,20]];
 for(const [w,a,b] of st)for(let f=a;f>=b;f--){set(f,w);if(need(sd)<=sd.clientHeight+.5)return}};
window.__st19lo=fit;window.STORY34={fit};
const css=document.createElement('style');css.id='a34css5';css.textContent=`
.w34{word-break:keep-all;overflow-wrap:anywhere}
#screen .st19.b34{padding:6px 2px 8px;gap:8px}
#screen .st19.b34 .st19main{gap:0;padding:7px;border-radius:32px;background:linear-gradient(145deg,#FFF3C4,#E8B850 30%,#FFE7A0 52%,#C8901E 78%,#FFE7A0);box-shadow:0 0 0 2px rgba(120,70,10,.35),0 0 28px 4px rgba(255,214,120,.38),0 12px 26px rgba(10,6,40,.45);overflow:hidden auto}
#screen .st19.b34 .st19frame{padding:0;background:none;box-shadow:none;min-width:0;border-radius:25px;animation:none}
#screen .st19.b34 .st19stage{inset:0;border-radius:25px;animation:b34in .5s ease-out both}
#screen .st19.b34 .st19side{position:relative;box-sizing:border-box;gap:8px;background:radial-gradient(120% 90% at 50% 40%,#FFFDF5,#FFF6DF 70%,#FBE9C2);justify-content:flex-start}
#screen .st19.b34 .st19side::before{content:'';position:absolute;inset:7px;border:2px solid #EFD49A;border-radius:18px;pointer-events:none}
#screen .st19.b34 .st19say{display:block;animation:b34in .5s ease-out .15s both;margin:0}
#screen .st19.b34 .st19say:not(.st19sp){flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;align-items:stretch}
#screen .st19.b34 .st19say:not(.st19sp)>.st19av{align-self:flex-start;margin-bottom:-58px;position:relative;z-index:1}
#screen .st19.b34 .st19av{width:58px;height:58px;box-shadow:0 3px 8px rgba(120,80,20,.28)}
#screen .st19.b34 .st19say:not(.st19sp)>.st19bub{flex:none;background:none!important;border:0!important;box-shadow:none!important;padding:0;border-radius:0!important;min-height:62px}
#screen .st19.b34 .st19say:not(.st19sp)>.st19bub::before{content:'';position:static;float:left;width:68px;height:56px;background:none;border:0;transform:none;border-radius:0}
#screen .st19.b34 .st19text,#screen .st19.b34 .st19say.st19sp .st19text{color:#4A2E1A;font-size:var(--tf,24px);line-height:1.5}
#screen .st19.b34 .st19say:not(.st19sp)>.st19bub:has(.st19tip){min-height:max(62px,calc(var(--tf,24px)*2.8))}
#screen .st19.b34 .st19nm{font-size:calc(var(--tf,24px)*.95);line-height:1.4}
#screen .st19.b34 .st19tip{font-size:var(--tf,24px);color:#A86E12;padding:0 6px 0 66px;line-height:1.35;text-align:center;text-wrap:balance}
#screen .st19.b34 .st19say.st19sp{display:flex;align-items:center;gap:12px;animation-delay:1.2s}
#screen .st19.b34 .st19say.st19sp .st19av{width:48px;height:48px}
#screen .st19.b34 .st19say.st19sp .st19bub{flex:0 1 auto;padding:5px 14px;border-radius:20px!important;background:linear-gradient(180deg,#FFF0F6,#FFDFEC)!important;border-color:#F5A9C6!important;box-shadow:0 3px 0 rgba(200,90,140,.28)!important}
#screen .st19.b34 .st19say.st19sp .st19bub::before{left:-9px;bottom:calc(50% - 8px);width:13px;height:13px;background:#FFE7F0;border-left:2px solid #F5A9C6;border-bottom:2px solid #F5A9C6}
#screen .st19.b34 .st19say.st19sp .st19text{font-size:calc(var(--tf,24px)*.86);text-wrap:balance}
#screen .st19.b34 .st19row{flex:none;padding:0 0 4px;position:relative}
#screen .st19.b34 .st19next{min-width:min(100%,240px)}
#screen .st19.b34 .st19cn.bl,#screen .st19.b34 .st19cn.br{display:none}
#screen .st19.b34 .st19cn{width:40px;height:40px}
#screen .st19.b34 .st19cn.tl{left:-6px;top:-6px}#screen .st19.b34 .st19cn.tr{right:-6px;top:-6px}
#screen .st19.b34 .st19ribbon{top:0}
#screen .st19.b34 .snames{position:relative}#screen .st19.b34 .sname{background:linear-gradient(180deg,#FFFFFF,#FFF0F7);color:#8A3F6A;border:3px solid #F7A9C8;box-shadow:0 4px 0 rgba(226,87,130,.24);min-height:48px;padding:6px 18px}#screen .st19.b34 .sname[aria-pressed="true"],#screen .st19.b34 .sname.on,#screen .st19.b34 .sname.sel{background:linear-gradient(180deg,#FFF2B8,#FFD45E);border-color:#E9A62B;color:#6A3A00}
@media (orientation:portrait) and (max-height:760px){#screen .st19.b34 .snames{gap:7px}#screen .st19.b34 .sname{font-size:18px;min-height:44px;padding:4px 13px}}
#screen .st19.b34.pt .st19frame{flex:1000 1 0px;height:auto;max-height:calc(132vw - 30px);min-height:38%;border-radius:25px 25px 0 0}
#screen .st19.b34.pt .st19stage{border-radius:25px 25px 0 0}
#screen .st19.b34.pt .st19side{flex:1 0 auto;padding:20px 22px 16px;border-radius:0 0 25px 25px;box-shadow:inset 0 12px 14px -10px rgba(140,90,30,.4)}
#screen .st19.b34:not(.pt) .st19main{flex-direction:row}
#screen .st19.b34:not(.pt) .st19frame{flex:1 1 0;border-radius:25px 0 0 25px}
#screen .st19.b34:not(.pt) .st19stage{border-radius:25px 0 0 25px}
#screen .st19.b34:not(.pt) .st19cn.tr{display:none}#screen .st19.b34:not(.pt) .st19cn.bl{display:block;left:-6px;bottom:-6px}
#screen .st19.b34:not(.pt) .st19side{flex:0 0 var(--sw,32%);padding:24px 24px 20px 28px;border-radius:0 25px 25px 0;box-shadow:inset 18px 0 18px -14px rgba(140,90,30,.42)}
#screen .st19.b34.low{gap:4px;padding-top:2px;padding-bottom:4px}#screen .st19.b34.low .st19top{min-height:46px}
#screen .st19.b34.low .st19main{padding:5px;border-radius:26px}
#screen .st19.b34.low .st19side{padding:13px 14px 8px 20px;gap:4px}#screen .st19.b34.low .st19side::before{inset:5px}
#screen .st19.b34.low .st19av{width:42px;height:42px;border-width:2px}#screen .st19.b34.low .st19say:not(.st19sp)>.st19av{margin-bottom:-42px}
#screen .st19.b34.low .st19say:not(.st19sp)>.st19bub{min-height:44px}#screen .st19.b34.low .st19say:not(.st19sp)>.st19bub::before{width:50px;height:40px}
#screen .st19.b34.low .st19say.st19sp{gap:10px}#screen .st19.b34.low .st19say.st19sp .st19av{width:36px;height:36px}#screen .st19.b34.low .st19say.st19sp .st19bub{padding:2px 12px}
#screen .st19.b34.low .st19text,#screen .st19.b34.low .st19say.st19sp .st19text{line-height:1.42}#screen .st19.b34.low .st19tip{padding-left:50px}
#screen .st19.b34.low .st19next,#screen .st19.b34.low .st19next.st19big{min-height:46px;min-width:150px;font-size:20px;letter-spacing:.04em;padding-top:4px;padding-bottom:4px}
#screen .st19.b34.low .snames{gap:6px;margin:0}#screen .st19.b34.low .sname{font-size:17px;min-height:44px;padding:4px 13px}
#screen .st19.b34.low .st19ribbon{padding:3px 24px 5px}#screen .st19.b34.low .st19ribbon b{font-size:24px}
/* 信的那一頁：晚霞的天空、星星，信大大的 */
#screen .st19.b34.isscroll .st19stage{background:radial-gradient(3px 3px at 14% 16%,#FFF6D0 98%,transparent),radial-gradient(2.400px 2.400px at 32% 9%,#fff 98%,transparent),radial-gradient(3px 3px at 71% 12%,#FFF6D0 98%,transparent),radial-gradient(2.400px 2.400px at 88% 24%,#fff 98%,transparent),radial-gradient(2.400px 2.400px at 7% 38%,#fff 98%,transparent),radial-gradient(2.400px 2.400px at 52% 18%,#fff 98%,transparent),radial-gradient(70% 46% at 50% 50%,rgba(255,240,190,.55),rgba(255,240,190,0)),radial-gradient(90% 40% at 20% 108%,#8E6CC8 98%,transparent),radial-gradient(90% 34% at 82% 106%,#A47CD4 98%,transparent),linear-gradient(180deg,#4B4FA6,#8A6CC4 52%,#F2A7B8)}
#screen .st19.b34.isscroll .st19stage .scroll{box-sizing:border-box;width:84%;max-width:84%;font-size:clamp(18px,3.700vmin,34px);line-height:1.7;text-wrap:balance;box-shadow:0 14px 30px rgba(40,20,90,.35)}
#screen .st19.b34.low.isscroll .st19stage .scroll{font-size:18px;line-height:1.55}
@keyframes b34in{from{opacity:0}to{opacity:1}}
@media (min-width:700px) and (min-height:700px){
 #screen .st19.b34 .st19av{width:84px;height:84px}#screen .st19.b34 .st19say:not(.st19sp)>.st19av{margin-bottom:-84px}
 #screen .st19.b34 .st19say:not(.st19sp)>.st19bub{min-height:88px}#screen .st19.b34 .st19say:not(.st19sp)>.st19bub::before{width:98px;height:80px}
 #screen .st19.b34 .st19tip{padding-left:96px}#screen .st19.b34 .st19say.st19sp .st19av{width:62px;height:62px}
 #screen .st19.b34.pt .st19side{padding:28px 40px 24px}#screen .st19.b34 .st19side::before{inset:10px}
 #screen .st19.b34:not(.pt) .st19say:not(.st19sp)>.st19av{margin-bottom:12px;align-self:center}
 #screen .st19.b34:not(.pt) .st19say:not(.st19sp)>.st19bub::before{display:none}#screen .st19.b34:not(.pt) .st19tip{padding:0}
}
body.lite #screen .st19.b34 *,.lite #screen .st19.b34 *{animation-duration:.01s!important;animation-delay:0s!important}
@media (prefers-reduced-motion:reduce){#screen .st19.b34 *{animation:none!important}}
`;document.head.appendChild(css);
}catch(e){console.log('n34a5',e)}}).toString()+')()')})();
