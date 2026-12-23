/* ================= 3.2 補齊（7.2.1）十字標誌全部換掉（n33c2_cross.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 繪製） =================
 * 紅十字是受法律保護的標誌，遊戲裡看病、急救、防災的東西一律用「愛心＋小星星」，牆上的小加號花紋用小愛心。
 * 做法：不改別人的檔，等大家都載好以後，在最外面包一層，把畫好的圖裡那幾筆十字換掉。
 *   場景：第 22 章實驗室急救箱、小鎮街道的診所圓牌、第 39 章紅背包、第 41 章愛心座標誌、第 43 章診所牆紙／櫃台／招牌
 *   圖示：🏥；衣服：小醫生袍；小客人第 39 章明信片的防災包；小偵探廚房的藥盒（只換盒子上的標誌，位置和大小不動）
 *   塗色本：第 21、123 張只換「畫在線上面、不能塗」的裝飾（deco43），可以塗的區塊 r 完全不碰，以前塗好的顏色對得上
 * 比對用：X33.set(false) 看換之前、X33.set(true) 換回來。沒有新台詞。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const n=v=>{const x=Math.round(v*100)/100;return Object.is(x,-0)?'0':String(x)};
const heart=(x,y,s)=>{const q=(a,b)=>n(x+a*s)+' '+n(y+b*s);return `M${q(0,.95)}C${q(-.55,.5)} ${q(-1.05,.1)} ${q(-1.05,-.35)}C${q(-1.05,-.75)} ${q(-.75,-.95)} ${q(-.5,-.95)}C${q(-.25,-.95)} ${q(-.08,-.8)} ${q(0,-.6)}C${q(.08,-.8)} ${q(.25,-.95)} ${q(.5,-.95)}C${q(.75,-.95)} ${q(1.05,-.75)} ${q(1.05,-.35)}C${q(1.05,.1)} ${q(.55,.5)} ${q(0,.95)}Z`};
const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,q=i%2?r*.52:r;d+=(i?'L':'M')+n(x+q*Math.cos(a))+' '+n(y+q*Math.sin(a))}return d+'Z'};
const ST=(x,y,r,c)=>`<path d="${star(x,y,r)}" fill="${c}" stroke="${c}" stroke-width="${n(r*.22)}" stroke-linejoin="round"/>`;
const HS=(x,y,s,h,c)=>`<path d="${heart(x,y,s)}" fill="${h}"/>`+ST(x,y-s*.08,s*.43,c);   // 愛心＋小星星
const E='(?:\\/>|><\\/path>)',ER='(?:\\/>|><\\/rect>)';
// 一塊「十二個角的加號」→ 中心和大小；不是加號回傳 null
const plus=d=>{const t=d.match(/[MhvHV]|-?(?:\d+\.?\d*|\.\d+)/g)||[];let i=0,c='',x=0,y=0;const p=[];while(i<t.length){if(/[MhvHV]/.test(t[i]))c=t[i++];const a=parseFloat(t[i++]);if(!(a===a))return null;if(c==='M'){x=a;y=parseFloat(t[i++])}else if(c==='h')x+=a;else if(c==='v')y+=a;else if(c==='H')x=a;else y=a;p.push([x,y])}
 if(p.length<12||p.length>14)return null;const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),w=x1-x0,h=y1-y0;if(!(w>0&&h>0)||w/h>1.7||h/w>1.7)return null;
 const e=w*.06;if(p.some(q=>(Math.abs(q[0]-x0)<e||Math.abs(q[0]-x1)<e)&&(Math.abs(q[1]-y0)<e||Math.abs(q[1]-y1)<e)))return null;return {x:(x0+x1)/2,y:(y0+y1)/2,w,h}};
const PLP=/<path d="((?:M-?[\d.]+ -?[\d.]+(?:\s*[hvHV]\s*-?[\d.]+){9,13}\s*Z?\s*)+)"([^>]*?)(?:\/>|><\/path>)/g;
const plusAll=s=>s.replace(PLP,(m,d,at)=>{const L=d.match(/M[^M]+/g).map(q=>plus(q.replace(/Z\s*$/,'')));if(L.some(q=>!q))return m;
  if(L.length>1)return `<path d="${L.map(q=>heart(q.x,q.y,q.w*.5)).join('')}"${at}/>`;   // 牆上的花紋 → 小愛心
  const q=L[0],f=(/fill="([^"]+)"/.exec(at)||[])[1]||'#3FB8A0';return HS(q.x,q.y,q.w*.6,f,'#FFFFFF')});   // 箱子上的一個 → 愛心＋星星
const RULE=[
 ['M-1.4 -4 H1.4',new RegExp('<path d="M-1\\.4 -4 H1\\.4 V-1\\.4 H4 V1\\.4 H1\\.4 V4 H-1\\.4 V1\\.4 H-4 V-1\\.4 H-1\\.4Z" fill="([^"]+)"[^>]*?'+E,'g'),(m,c)=>ST(0,1.2,2.7,c)],                     // 白色愛心標誌裡的小十字（捷運、診所櫃台）
 ['M-2 -5 H2',new RegExp('<path d="M-2 -5 H2 V-1 H6 V3 H2 V7 H-2 V3 H-6 V-1 H-2Z"[^>]*?'+E,'g'),()=>ST(0,2.3,4.1,'#FFFFFF')],                                                                          // 診所招牌
 ['M-6 -16 h12 M0 -22',new RegExp('<path d="M-6 -16 h12 M0 -22 v12"[^>]*?'+E,'g'),()=>HS(0,-16,6.6,'#FFFFFF','#FF8A6A')],                                                                               // 第 39 章紅背包
 ['width="4.8" height="12"',new RegExp('<rect x="-2\\.4" y="(-?[\\d.]+)" width="4\\.8" height="12"[^>]*?'+ER+'<rect x="-6" y="-?[\\d.]+" width="12" height="4\\.8"[^>]*?'+ER,'g'),(m,y)=>HS(0,+y+6.2,6.2,'#FFFFFF','#2FAE8A')],   // 小鎮診所的圓牌
 ['<rect x="-4" y="-28"',new RegExp('<rect x="-4" y="-28" width="8" height="18"[^>]*?'+ER+'<rect x="-9" y="-23" width="18" height="8"[^>]*?'+ER,'g'),()=>HS(0,-19,9.4,'#FFFFFF','#FF8A4A')],             // 明信片的防災包
 ['<rect x="-4" y="-22"',new RegExp('<rect x="-4" y="-22" width="8" height="18"[^>]*?'+ER+'<rect x="-9" y="-17" width="18" height="8"[^>]*?'+ER,'g'),()=>HS(0,-13,9.4,'#FF7FA6','#FFFFFF')]];             // 小偵探廚房的藥盒
let ON=true;const on=()=>ON&&!window.__c33x0;
const fix=(s,pl)=>{RULE.forEach(([k,re,f])=>{if(s.indexOf(k)>=0)s=s.replace(re,f)});return pl?plusAll(s):s};
const MEM=new Map();const fixM=(s,pl)=>{if(typeof s!=='string'||s.length<40||!on())return s;let r=MEM.get(s);if(r===undefined){try{r=fix(s,pl)}catch(e){console.log('n33c2',e);r=s}MEM.set(s,r);if(MEM.size>8)MEM.delete(MEM.keys().next().value)}return r};
// 在最外面包一層（別人的記號照抄，這樣場景工具不會以為沒裝過）
const wrap=(o,k,pl)=>{if(!o)return 0;const f=o[k];if(typeof f!=='function'||f.__x33)return 0;const g=function(){return fixM(f.apply(this,arguments),pl)};try{Object.assign(g,f)}catch(e){}g.__x33=1;o[k]=g;return 1};
const KEYS={lab:1,town:0,safety39:0,metro41map:0,metro41car:0,metro41gate:0,metro41door:0,metro41:0,clinic43:1,clinic43doc:1,clinic43dent:1,clinic43med:1,clinic43out:1,fin43:1};
function scenes(){let c=0;[typeof CHBG!=='undefined'?CHBG:null,window.RD40BG,window.BG36,window.BG41].forEach(o=>{if(o)Object.keys(KEYS).forEach(k=>{c+=wrap(o,k,KEYS[k])})});
 if(window.G25PC)c+=wrap(window.G25PC,39,0);
 try{const q=window.__danger8.SC.home50b.items.find(z=>z.id==='pills');if(q)c+=wrap(q,'good',0)}catch(e){}return c}
// 塗色本：只換裝飾那一層的字串
const INK3='stroke="#3A2A5C"';const DECO=[];
function deco(){const done=(P,f)=>{if(!P||typeof P.deco43!=='string'||P.__x33d)return;const a=P.deco43,b=f(a);if(a===b)return;try{Object.defineProperty(P,'__x33d',{value:1,enumerable:false,configurable:true})}catch(e){}DECO.push([P,a,b]);P.deco43=b};
 const f123=s=>s.replace(/<path d="M37 69 H43 V73 H47 V79 H43 V83 H37 V79 H33 V73 H37Z"([^>]*?)\/>/,(m,a)=>`<path d="${heart(40,76,7.6)}"${a}/>`).replace(/<path d="M35 173 H43 V177 H47 V185 H43 V189 H35 V185 H31 V177 H35Z"([^>]*?)\/>/,(m,a)=>`<path d="${heart(39,181,8.6)}"${a}/>`);
 const f21=s=>s.replace(/<path d="M161 158 H173 M167 152 V164"[^>]*?stroke="#FFFFFF"[^>]*?\/>/,`<path d="${heart(167,158.4,7.2)}" fill="#FFFFFF" stroke="#3D2C5E" stroke-width="1.6" stroke-linejoin="round"/>`).replace(/<path d="M161 158 H173 M167 152 V164"[^>]*?\/>/g,'');
 if(typeof PICS!=='undefined')PICS.forEach(P=>{if(P&&P.n==='防災小隊')done(P,f123);else if(P&&P.n==='醫生Q比')done(P,f21)});
 [window.H26ART,window.COL25].forEach(o=>{((o&&o.PICS)||[]).forEach(P=>{if(P&&P.id==='col26_39')done(P,f123)})})}
// 🏥 圖示（用 getter 登記的，每次拿都會換 id，所以包 getter）
const fixI=v=>typeof v==='string'&&on()?v.replace(/<path d="M32 33 V40\.6 M28\.2 36\.8 H35\.8"[^>]*?\/>/,ST(32,38.6,2.9,'#FFFFFF')):v;
function icons(){if(typeof ICONART==='undefined')return;['🏥','🏥\uFE0F'].forEach(k=>{const d=Object.getOwnPropertyDescriptor(ICONART,k);if(!d||!d.configurable||(d.get&&d.get.__x33))return;const g=d.get?()=>fixI(d.get.call(ICONART)):()=>fixI(d.value);g.__x33=1;Object.defineProperty(ICONART,k,{configurable:true,enumerable:d.enumerable,get:g,set:d.set||(()=>{})})})}
// 小醫生袍胸口的標誌
let EMB=0;function emb(){if(EMB||typeof boyEmb!=='function')return;EMB=1;const _b=boyEmb;boyEmb=function(t,x,y,r){if(t==='cross'&&on())return HS(x,y,r*1.1,'#FF8FB1','#FFFFFF');return _b.apply(this,arguments)}}
const all=()=>{let c=0;try{c=scenes()}catch(e){console.log('n33c2 s',e)}try{deco()}catch(e){console.log('n33c2 d',e)}try{icons()}catch(e){console.log('n33c2 i',e)}try{emb()}catch(e){console.log('n33c2 e',e)}X.n+=c;return c};
const X=window.X33={n:0,fix,all,set:v=>{ON=!!v;DECO.forEach(([P,a,b])=>{P.deco43=v?b:a});MEM.clear();return ON}};
// 檔名排在 n33c_scene.js 前面：等場景都裝好才包；有些舊場景是頁面載好才登記的，所以載好以後再看一次
let T=0;const go33=()=>{if(!(window.C33SCN&&C33SCN.n)&&T++<40){setTimeout(go33,T<3?0:100);return}all()};
setTimeout(go33,0);const late=()=>{setTimeout(all,0);setTimeout(all,1200)};if(document.readyState==='complete')late();else window.addEventListener('load',late);
}catch(e){console.log('n33c2',e);window.__c33xerr=String(e&&e.stack||e)}}).toString()+')()')})();
