/* ================= 3.4 iCloud 自動備份（n36d7_icloud.js，A34）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 家長同意才開（預設關）。只有 App 裡有原生接口 window.webkit.messageHandlers.slCloud 才會出現；網頁版整個不出現。
 * 原生那邊（ios34/SceneDelegate.swift）只負責：壓縮、存、讀、刪、太多台或太大時先刪最舊的別台。其他都在這裡。
 *   一台裝置（一次安裝）一份：sl1.<編號>＝說明（JSON 文字）、sl1.<編號>.<小朋友>＝壓縮過的進度。編號存在 localStorage pp4icloud，不進備份檔。
 *   進度那一格：第一行是核對碼，第二行起是內容（說明和進度不是同一次存的也讀得到，壞掉的看得出來）。
 *   內容跟手動備份檔同格式 {app,ver,date,hero,ls}，多 kid（編號、主角）和 two（另一個主角的進度）；收藏櫃小圖、畫的圖、照片、錄音都不放。
 * 什麼時候存：過關回到地圖後、離開 App 時；最快 3 分鐘一次，內容沒變不存。存不進去只記下來，不影響玩，也不動原本的存檔。
 * 接回來：一定要家長按。先把現在的進度整份存到 IndexedDB（pp4undo／__ic36），全部寫好、讀回來核對過才算數；中間有錯、或寫到一半關掉，都會換回原本的。
 *   不動塗色本的畫、畫冊、攝影師的照片、錄音（少掉的那位小朋友，照片也先留著，見 st.kp 和 m8_photo.js 的 photoSweep）。
 *   還原點留最多三個：這一次的（__ic36，寫到一半關掉也靠它換回來）、再加上章節最多的和最近的（__ic36b）。
 * 不會蓋掉比較多的進度：這次的章節比上次存的少（接回別份、刪掉小朋友、存檔壞掉），就換一個新編號另外存，原本那一份留在 iCloud。
 * 孩子聽的新句子只有 I36_found（lines/I36_icloud.tsv），沒錄音前只出字。家長看的補充說明在 TX。
 * 測試：qa/v34/a34/ic/。window.__ic36now 可以換時鐘。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
/* 手動還原會把存檔裡的 < > 和引號拿掉，收藏櫃的小圖就變成一串字：不是圖的當作沒有圖，用共用圖示 */
{const K=window.KEEP29;if(K&&typeof K.list==='function'&&!K.__ic36){K.__ic36=1;const _l=K.list;K.list=function(){const r=_l.apply(this,arguments);try{r.forEach(x=>{if(x&&x.svg&&!/^\s*<svg/i.test(x.svg))x.svg=''})}catch(e){}return r}}}
const MH=()=>{try{return window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.slCloud||null}catch(e){return null}};
if(!MH())return;
const R=window.__rawLS,PK=window.__pkey;if(!R||typeof PK!=='function'||!window.PROF)return;

const FOUND='找到之前的進度了！請爸爸媽媽來看一下。';
const TX={t:'iCloud 自動備份',d:'打開以後，孩子的進度會自動存一份到您自己的 iCloud。換新的 iPhone、iPad，或是刪掉重裝，都可以接著玩。',
 yes:'章節進度、寶石、衣服、房間佈置、學習紀錄、孩子的暱稱。',no:'畫的圖（請用「備份與還原」存成檔案）、小小攝影師的照片、跟著唸的錄音。',pv:'資料只在您的 iCloud，我們看不到。',
 on:'開啟自動備份',off:'關閉自動備份',now:'現在備份一次',take:'從 iCloud 接回進度',none:'還沒有備份過',out:'這台裝置沒有登入 iCloud',
 ask:'要不要自動備份到 iCloud？',see:'看看',later:'先不要',go:'接著玩這一份',fresh:'重新開始',will:'這台現在的進度會換成這一份',
 // 以下是補的（只有家長看得到）
 sub:'換裝置、刪掉重裝，都可以接著玩',has:'iCloud 裡有之前的進度，可以接著玩',bad:'這台裝置現在不能用 iCloud',
 outH:'請到「設定」最上面，看看有沒有登入，iCloud 雲碟有沒有打開。',may:'如果沒有登入 iCloud，或是關掉了 iCloud 雲碟，備份會先留在這台裝置，不會送上去。',
 net:'現在沒有網路。連上以後，會自動送到 iCloud。',big:'iCloud 放不下，上次沒有存進去。請改用「備份與還原」存成檔案。',err:'上次沒有存成功，晚一點會再試。原本的進度都還在。',
 empty:'還沒有開始玩，不用備份。',wait:'iCloud 裡還沒有看到備份。剛裝好的話，要等一兩分鐘，iCloud 才會把資料送過來。',
 broke:'這份備份壞掉了，接不回來。這台裝置原本的進度都還在。',full:'這台裝置的空間不夠，接不回來。原本的進度都還在。',snap:'還原前的進度存不起來（空間可能不夠），先不接。原本的進度都還在。',
 part:'這一份還沒有全部下載好，等一下再試。',newer:'這一份是比較新的版本存的。請先到 App Store 更新遊戲，再接回來。',keep:'iCloud 裡還留著這台裝置的一份。不要的話，可以到「從 iCloud 接回進度」刪掉。',buy:'買過的章節不在備份裡。用同一個 Apple ID，在「完整版介紹」按「恢復購買」就會打開，不用再付錢。',done:'進度接回來了！'};
const LIM=3*60e3,MAX=900*1024,KEEP=8,KEY='pp4icloud',JK='pp4icj',UK='__ic36',UK2='__ic36b',HEROES=['princess','prince'],EACH=['pp4v2','pp4bag','pp4time'];
const NOW=()=>typeof window.__ic36now==='function'?window.__ic36now():Date.now();
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pop=()=>{try{sfx('pop')}catch(e){}};
const up=ov=>{if(ov&&$1('.overlay.f34'))ov.style.zIndex=30;return ov};   // 選主角的畫面（.f34）比一般視窗高一層，蓋在上面才按得到
const p2=n=>String(n).padStart(2,'0');
const when=t=>{const d=new Date(t);return (d.getFullYear()===new Date(NOW()).getFullYear()?'':d.getFullYear()+'/')+(d.getMonth()+1)+'/'+d.getDate()+' '+p2(d.getHours())+':'+p2(d.getMinutes())};
const J=t=>{const o=JSON.parse(t);if(!o||typeof o!=='object'||Array.isArray(o))throw new Error('json');return o};
const hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return (4294967296*(2097151&b)+(a>>>0)).toString(36)+'.'+s.length};
const heroOf=k=>k&&k.hero==='prince'?'prince':'princess',other=h=>h==='prince'?'princess':'prince';
const flush=()=>[()=>save(),()=>save2(),()=>saveBag(),()=>saveTM()].forEach(f=>{try{f()}catch(e){}});

/* ---------- 這台裝置的設定（不進備份檔） ---------- */
let st=null;try{st=J(R.get(KEY)||'{}')}catch(e){st={}}
const put=()=>{try{R.set(KEY,JSON.stringify(st))}catch(e){}};
const mkid=()=>{const A='abcdefghijklmnopqrstuvwxyz0123456789',u=new Uint8Array(10);try{crypto.getRandomValues(u)}catch(e){for(let i=0;i<10;i++)u[i]=Math.random()*256}return [...u].map(x=>A[x%36]).join('')};
if(!/^[a-z0-9]{10}$/.test(st.id||'')){st.id=mkid();put()}

/* ---------- 跟原生說話 ---------- */
let H=null,LIST=[],got=0,busy=0,RST=0,tried=0;
const call=(m,ms)=>new Promise((res,rej)=>{let d=0;const end=(f,v)=>{if(d)return;d=1;clearTimeout(t);f(v)};const t=setTimeout(()=>end(rej,new Error('slow')),ms||10000);
 try{const h=MH();if(!h)throw new Error('none');Promise.resolve(h.postMessage(m)).then(r=>end(res,r),e=>end(rej,e))}catch(e){end(rej,e)}});
// 新手機用「從舊手機搬過去」時，連編號都會一起搬，兩台就會搶同一格：原生給的這台裝置代號（只在本機比對，不存到 iCloud）不一樣了，就換一個新編號
const state=r=>{H=Object.assign(H||{},r);let w=0;if(r.signed&&!st.tk)st.tk=w=1;if(r.tag){const g=hash(String(r.tag));if(st.tag&&st.tag!==g){st.id=mkid();st.last=0;st.h='';st.err='';delete st.tk}if(st.tag!==g){st.tag=g;w=1}}if(w)put()};
async function hello(){try{const r=await call({op:'hello'});if(r&&r.ok)state(r)}catch(e){console.log('ic36 hello',e)}return H}
async function list(){const r=await call({op:'list'});if(!r||!r.ok)throw new Error('list');state({sync:r.sync,signed:r.signed});const by={};
 (r.items||[]).forEach(x=>{const m=/^sl1\.([A-Za-z0-9]{1,24})(?:\.([A-Za-z0-9]{1,24}))?$/.exec(String(x.k));if(!m)return;const b=by[m[1]]||(by[m[1]]={id:m[1],parts:{},info:null});
  if(m[2])b.parts[m[2]]=1;else try{const i=J(x.s);if(Array.isArray(i.kids)&&i.kids.length&&i.prof&&Array.isArray(i.prof.kids))b.info=i}catch(e){}});
 LIST=Object.values(by).filter(b=>b.info).map(b=>Object.assign(b,{mine:b.id===st.id,pre:(st.pre||[]).includes(b.id),t:+b.info.t||0,full:b.info.kids.every(k=>k&&b.parts[k.id])})).sort((a,b)=>b.t-a.t);got=1;return LIST}
const isOut=()=>!!(H&&H.signed===false&&st.tk);   // 只有這台曾經查得到，才能說「沒有登入」（見 may）

/* ---------- 打包 ---------- */
// 拿掉圖：收藏櫃小圖、手作和恐龍塗的圖、寄給朋友的畫
function slim(t){const o=J(t),K=o.keep29;if(K&&typeof K==='object')for(const c in K){const m=K[c];if(m&&typeof m==='object')for(const i in m)if(m[i]&&typeof m[i]==='object'&&m[i].s)m[i].s=''}
 const w=(x,d)=>{if(!x||typeof x!=='object'||d>8)return;for(const k in x){const v=x[k];if(typeof v==='string'){if(v.length>30&&v.slice(0,5)==='data:')x[k]=''}else w(v,d+1)}};w(o,0);
 if(o.pm32&&Array.isArray(o.pm32.q)&&o.pm32.q.length)o.pm32.q=[];return JSON.stringify(o)}
const played=o=>!!(o&&((o.chDone|0)>0||(o.progs||[]).some(x=>x>0)||Object.keys(o.stars||{}).length||Object.keys((o.stats||{}).types||{}).length));
const kidHas=k=>HEROES.some(h=>{const t=R.get(PK('pp4',k.id,h));if(!t)return false;try{return played(JSON.parse(t))}catch(e){return true}});
const fresh=()=>{try{return !played(S)&&!(S.prog>0)&&!window.PROF.kids.some(kidHas)}catch(e){return false}};
function sumOf(p,k,h){const c=p.ch|0;return {id:k.id,n:String(p.name||'').slice(0,24),h,c:c+1,l:Math.min(10,((p.progs||[])[c]|0)+1),d:p.chDone|0,w:p.wallet|0}}
// 每位小朋友、兩個主角各破了幾章：用來看這次是不是比上次存的少
const tops=()=>{const o={};window.PROF.kids.forEach(k=>{const a={};HEROES.forEach(h=>{const x=R.get(PK('pp4',k.id,h));if(x)try{a[h]=J(x).chDone|0}catch(e){}});o[k.id]=a});return o};
const score=x=>Object.values(x||{}).reduce((s,a)=>s+(a.princess|0)+(a.prince|0),0);
const less=(a,b)=>Object.keys(a||{}).some(id=>!b[id]||HEROES.some(h=>(a[id][h]|0)>(b[id][h]|0)));
function pack(){flush();const P=window.PROF,t=NOW(),kids={},ks=[];let hs='',any=false;
 for(const k of P.kids){const h=heroOf(k),oh=other(h),p=R.get(PK('pp4',k.id,h));if(!p)continue;const a=J(p),ls={pp4:p};   // 有一份讀不懂就整個不存，不拿壞的去蓋好的
  const v=R.get(PK('pp4v2',k.id));if(v)ls.pp4v2=slim(v);const g=R.get(PK('pp4bag',k.id));if(g){J(g);ls.pp4bag=g}const m=R.get(PK('pp4time',k.id));if(m){J(m);ls.pp4time=m}
  const o={app:'starlight-princess',kind:'icloud',ver:APP_VERSION,date:t,hero:h,kid:{id:k.id,hero:h,chosen:k.chosen?1:0},ls};const q=R.get(PK('pp4',k.id,oh));if(q){const b=J(q);if(played(b))any=true;o.two={hero:oh,pp4:q}}
  if(played(a))any=true;const s=JSON.stringify(o);kids[k.id]=hash(s)+'\n'+s;hs+=[k.id,h,ls.pp4,ls.pp4v2||'',ls.pp4bag||'',q||''].join('\n');ks.push(sumOf(a,k,h))}
 if(!any||!ks.length)return null;
 return {kids,h:hash(hs),top:tops(),info:JSON.stringify({v:1,t,dev:(H&&H.dev)||(Math.min(screenW(),screenH())>=700?'iPad':'iPhone'),ver:APP_VERSION,kids:ks,prof:{cur:P.cur,next:P.next,kids:P.kids.map(k=>({id:k.id,hero:heroOf(k),chosen:k.chosen?1:0}))}})}}
const screenW=()=>window.screen&&window.screen.width||innerWidth,screenH=()=>window.screen&&window.screen.height||innerHeight;

/* ---------- 存 ---------- */
async function backup(force){if(!st.on&&!force)return {off:1};if(busy||RST||window.__restoring)return {busy:1};
 const t=NOW(),l=Math.max(st.last||0,tried);if(!force&&t>=l&&t-l<LIM)return {wait:l+LIM-t};
 let P=null;try{P=pack()}catch(e){console.log('ic36 pack',e);return {err:'local'}}
 if(!P)return {empty:1};if(!force&&P.h===st.h&&!st.err)return {same:1};
 if(st.top&&less(st.top,P.top)){st.pre=[st.id].concat(st.pre||[]).slice(0,KEEP);st.id=mkid();st.last=0;st.h='';delete st.top;put()}   // 變少了：原本那一份不蓋掉
 busy=1;tried=t;let r=null;try{r=await call({op:'save',id:st.id,info:P.info,kids:P.kids,limit:MAX,keep:KEEP},20000)}catch(e){r={ok:false,err:'call'}}busy=0;
 if(r&&r.ok){st.last=t;st.h=P.h;st.top=P.top;st.err='';if(typeof r.sync==='boolean')state({sync:r.sync})}else st.err=(r&&r.err)||'call';put();paint();return r||{err:'call'}}
let tm=0;const soon=ms=>{clearTimeout(tm);if(st.on)tm=setTimeout(async()=>{try{const r=await backup();if(r&&r.wait)soon(r.wait+800)}catch(e){console.log('ic36 save',e)}},ms)};
const leave=()=>{try{if(st.on)backup().catch(()=>{})}catch(e){}};
{let iv=0;const _l=levelDone;levelDone=function(){const r=_l.apply(this,arguments);try{if(st.on){clearInterval(iv);let n=0;iv=setInterval(()=>{if(S.screen!=='stage'||++n>90){clearInterval(iv);soon(1500)}},2000)}}catch(e){}return r}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')leave()});addEventListener('pagehide',leave);
let ct=0,fix=0;
window.__slCloudEvent=w=>{w=String(w);if(w==='pause'){leave();return}if(!/^change/.test(w))return;const n=+w.split(':')[1];if(n===2&&st.on){st.err='quota';put()}
 clearTimeout(ct);ct=setTimeout(async()=>{try{await list()}catch(e){return}found();
  // 剛裝好第一次跟 iCloud 對的時候，太早存的會被丟掉：自己的那一份不見了就再存一次
  if(st.on&&st.last&&!fix&&!LIST.some(b=>b.mine)){fix=1;backup(true).catch(()=>{})}paint()},700)};

/* ---------- 還原點（IndexedDB，跟手動還原同一個資料庫） ---------- */
const udb=(mode,fn)=>new Promise((res,rej)=>{let r;try{r=indexedDB.open('pp4undo',1)}catch(e){rej(e);return}r.onupgradeneeded=()=>{try{r.result.createObjectStore('s')}catch(e){}};r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error('blocked'));
 r.onsuccess=()=>{const db=r.result;try{const t=db.transaction('s',mode),q=fn(t.objectStore('s'));t.oncomplete=()=>{db.close();res(q.result)};t.onerror=t.onabort=()=>{db.close();rej(t.error||new Error('abort'))}}catch(e){db.close();rej(e)}}});
const undoGet=()=>udb('readonly',s=>s.get(UK)).catch(()=>null),oldGet=()=>udb('readonly',s=>s.get(UK2)).then(a=>Array.isArray(a)?a.filter(x=>x&&x.keys):[]).catch(()=>[]);
// 存這一次的還原點。原本的往後退，留章節最多的和最近的；keep＝正要用的那一個，用完才拿掉
async function snapPut(rec,keep){const a=await udb('readonly',s=>s.get(UK)),b=await udb('readonly',s=>s.get(UK2)),L=[keep||null,a].concat(Array.isArray(b)?b:[]).filter((x,i,A)=>x&&x.keys&&A.findIndex(y=>y&&y.t===x.t)===i),nw=L.slice().sort((x,y)=>y.t-x.t),best=L.slice().sort((x,y)=>score(y.top)-score(x.top)||y.t-x.t)[0];
 const put2=v=>udb('readwrite',s=>{s.put(v.filter(Boolean),UK2);return s.put(rec,UK)}),two=[...new Set([keep||null,best,nw[0]].filter(Boolean))];
 try{await put2(two);return}catch(e){if(!two.length)throw e}
 try{await put2(keep?[keep]:[best]);return}catch(e){if(keep||score(best.top)>score(rec.top))throw e}   // 放不下：先留章節最多的；現在的進度已經是最多的，才可以都不留
 await put2([])}
const keysOf=ids=>[...new Set(ids.reduce((a,id)=>a.concat(HEROES.map(h=>PK('pp4',id,h)),EACH.map(n=>PK(n,id))),[]))];
function here(ids){const P=window.PROF,keys=keysOf([...new Set(P.kids.map(k=>k.id).concat(ids||[]))]);
 return {t:NOW(),keys,old:keys.map(k=>R.get(k)),prof:R.get('pp4prof'),top:tops(),sum:P.kids.map(k=>{let p={};try{p=J(R.get(PK('pp4',k.id,heroOf(k))))}catch(e){}return sumOf(p,k,heroOf(k))})}}
function back(r){r.keys.forEach(k=>{try{R.del(k)}catch(e){}});let bad=0;r.keys.forEach((k,i)=>{if(r.old[i]!=null)try{R.set(k,r.old[i])}catch(e){bad++}});try{r.prof==null?R.del('pp4prof'):R.set('pp4prof',r.prof)}catch(e){bad++}if(!bad)try{R.del(JK)}catch(e){}return !bad}
// 上次接到一半就關掉：換回原本的
{const j=R.get(JK);if(j!=null){RST=1;window.__restoring=1;(async()=>{let r=null,bad=0;
 // 資料庫有時候剛打開會讀不到：多試幾次。真的讀不到就把記號留著，下次打開再換回來
 if(j==='1')for(const w of [0,400,1200,3000,6000]){if(w)await new Promise(q=>setTimeout(q,w));try{r=await Promise.race([udb('readonly',s=>s.get(UK)),new Promise((_,x)=>setTimeout(()=>x(new Error('slow')),4000))]);bad=0;break}catch(e){bad=1}}
 if(r&&r.keys){let c=0;try{c=+(sessionStorage.getItem('ic36r')||0);sessionStorage.setItem('ic36r',c+1)}catch(e){}if(back(r)||c<3){location.reload();return}}else if(!bad)try{R.del(JK)}catch(e){}
 RST=0;window.__restoring=0})()}}

/* ---------- 接回來 ---------- */
async function read(b){const ok=[],bad=[];for(const k of b.info.kids){let o=null;try{const r=await call({op:'load',id:b.id,kid:k.id},20000);const i=r&&r.ok&&typeof r.text==='string'?r.text.indexOf('\n'):-1,s=i>0?r.text.slice(i+1):'';if(s&&hash(s)===r.text.slice(0,i)){o=J(s);if(o.app!=='starlight-princess'||!o.ls||typeof o.ls.pp4!=='string')o=null;else{['pp4'].concat(EACH).forEach(n=>{if(o.ls[n]!=null)J(o.ls[n])});if(o.two)J(o.two.pp4)}}}catch(e){o=null}(o?ok:bad).push([k,o])}return {ok,bad}}
// 這台收藏櫃本來就有的小圖留著用
function pics(v,old){try{const a=J(v),b=J(old).keep29,K=a.keep29;if(!b||!K)return v;for(const c in K)for(const i in K[c]||{}){const x=K[c][i],y=b[c]&&b[c][i];if(x&&!x.s&&y&&/^\s*<svg/i.test(y.s||''))x.s=y.s}return JSON.stringify(a)}catch(e){return v}}
async function apply(b,ok,fr){flush();const rec=here(ok.map(x=>x[0].id));let snap=0;try{await snapPut(rec);snap=1}catch(e){console.log('ic36 snap',e)}
 if(!snap&&!fr)throw new Error('snap');
 const set={};ok.forEach(([k,o])=>{const h=heroOf(o),v=PK('pp4v2',k.id);set[PK('pp4',k.id,h)]=o.ls.pp4;if(o.two)set[PK('pp4',k.id,heroOf(o.two))]=o.two.pp4;EACH.forEach(n=>{if(o.ls[n]!=null)set[PK(n,k.id)]=o.ls[n]});const w=rec.old[rec.keys.indexOf(v)];if(set[v]&&w)set[v]=pics(set[v],w)});
 const lost=new Set(b.info.kids.map(k=>k.id).filter(id=>!ok.some(x=>x[0].id===id))),pk=b.info.prof.kids.filter(k=>k&&/^c\d{1,3}$/.test(k.id)&&!lost.has(k.id)).map(k=>Object.assign({id:k.id,hero:heroOf(k)},k.chosen?{chosen:1}:{}));
 // 接不回來的那一位，這台本來就有的話，留著這台原本的；不在新名單上的，照片先不要清掉（還可以回到還原前）
 const P0=window.PROF,stay=P0.kids.filter(k=>lost.has(k.id)&&R.get(PK('pp4',k.id,heroOf(k)))!=null),sk=new Set(keysOf(stay.map(k=>k.id)));stay.forEach(k=>pk.push(Object.assign({},k)));
 const gone=P0.kids.map(k=>k.id).filter(id=>!pk.some(k=>k.id===id));if(gone.length){st.kp=st.kp||{};gone.forEach(id=>{st.kp[id]=NOW()});put()}
 const prof={cur:pk.some(k=>k.id===b.info.prof.cur)?b.info.prof.cur:ok[0][0].id,next:Math.max(2,b.info.prof.next|0,P0.next|0),kids:pk};
 RST=1;window.__restoring=1;
 try{R.set(JK,snap?'1':'0');rec.keys.forEach(k=>{if(!sk.has(k))R.del(k)});Object.keys(set).forEach(k=>R.set(k,set[k]));R.set('pp4prof',JSON.stringify(prof));
  Object.keys(set).forEach(k=>{if(R.get(k)!==set[k])throw new Error('verify')});R.del(JK)}
 catch(e){back(rec);RST=0;window.__restoring=0;throw e}}
const reload=()=>{window.__restoring=1;try{hush()}catch(e){}setTimeout(()=>{try{location.reload()}catch(e){}},250)};

/* ---------- 圖 ---------- */
const CLOUD='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M17 50 Q5 50 5 38 Q5 28 15 26 Q17 12 31 12 Q43 12 47 24 Q59 25 59 38 Q59 50 47 50Z" fill="#8FD3FF"/><path d="M15 26 Q17 12 31 12 Q43 12 47 24 Q38 20 31 26 Q24 22 15 26Z" fill="#fff" opacity=".45"/><path d="M32 24 l3.6 7.300 8 1.200 -5.800 5.600 1.400 8 -7.200 -3.800 -7.200 3.800 1.400 -8 -5.800 -5.600 8 -1.200Z" fill="#FFE27A"/></svg>';
const DEV={iPad:'<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="3" width="28" height="34" rx="4" fill="#5A4FB8"/><rect x="9" y="6" width="22" height="28" rx="2" fill="#BFE4FF"/></svg>',iPhone:'<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="11" y="3" width="18" height="34" rx="5" fill="#5A4FB8"/><rect x="13.500" y="7" width="13" height="26" rx="2" fill="#BFE4FF"/></svg>'};
const HN=h=>h==='prince'?'小王子':'小公\u2060主';
const kidLine=k=>`<li><b>${esc(k.n||'還沒取名字')}</b><span>${HN(k.h)}・第 ${k.c|0} 章第 ${k.l|0} 關・寶石 ${k.w|0} 顆</span></li>`;
const lnH=()=>{const v=esc(lineOf());return window.SEG36L?SEG36L(v):v};
const lineOf=()=>{if(H&&H.sync===false)return TX.bad;if(isOut())return TX.out;if(st.on)return st.last?'上次備份：'+when(st.last):TX.none;return LIST.some(b=>!b.mine)?TX.has:TX.sub};

/* ---------- 家長專區：小卡、一列、資料頁 ---------- */
const close=ov=>{try{hush()}catch(e){}ov.remove()};
try{const _h=homeHub;homeHub=function(){const r=_h.apply(this,arguments);try{const ov=$a('.overlay').pop(),card=ov&&$1('.card.hub',ov);if(card&&!$1('.hrow[data-k="ic36"]',card)){
  const b=document.createElement('button');b.className='hrow';b.dataset.k='ic36';b.innerHTML=`<span class="hic">${CLOUD}</span><span class="htx"><b>${TX.t}</b><small class="ic36ln">${lnH()}</small></span><i>›</i>`;b.onclick=()=>{pop();close(ov);page()};const x=$1('#hubx',card);x?x.before(b):card.appendChild(b);
  const set=()=>{const s=$1('.hrow[data-k="set"]',card);if(s&&s.nextElementSibling!==b)s.after(b)};set();setTimeout(set,0);setTimeout(set,60);
  if(!st.on&&!st.ask&&!(H&&H.sync===false)){st.ask=1;put();const d=document.createElement('section');d.className='ic36ask';d.innerHTML=`<span class="ic36i">${CLOUD}</span><b>${TX.ask}</b><div class="row"><button class="btn small" type="button" data-a="1">${TX.see}</button><button class="btn2 small" type="button" data-a="0">${TX.later}</button></div>`;
   const h=$1('h2',card);let at=h;while(at&&at.nextElementSibling&&at.nextElementSibling.matches('p'))at=at.nextElementSibling;at?at.after(d):card.prepend(d);$a('[data-a]',d).forEach(q=>q.onclick=()=>{pop();if(q.dataset.a==='1'){close(ov);page()}else d.remove()})}
  list().then(paint,()=>{})}}catch(e){console.log('ic36 hub',e)}return r};window.__homeHub=homeHub}catch(e){}
try{const _p=parentPanel;parentPanel=function(){const r=_p.apply(this,arguments);setTimeout(()=>{try{const c=$a('.overlay .s8card').pop();if(!c||$1('#ic36row',c))return;const d=document.createElement('div');d.id='ic36row';d.className='s8blk s8links';d.dataset.s8own='1';d.dataset.s8='data';d.style.order=5;
  d.innerHTML=`<button class="s8link z7nb" type="button"><span><b>${TX.t}</b><small class="ic36ln">${lnH()}</small></span><i>›</i></button>`;$1('button',d).onclick=()=>{pop();const o=c.closest('.overlay');if(o)o.remove();page()};c.appendChild(d)}catch(e){console.log('ic36 data',e)}},0);return r}}catch(e){}

/* ---------- 備份頁 ---------- */
let PG=null;
function note(){const a=[];if(H&&H.sync===false)return a;if(isOut())a.push(TX.outH);else{if(st.on&&st.err)a.push(/big|quota/.test(st.err)?TX.big:TX.err);if(st.on&&navigator.onLine===false)a.push(TX.net);if(!st.on&&LIST.some(b=>b.mine))a.push(TX.keep);if(H&&!H.signed)a.push(TX.may)}return a}
function paint(){try{$a('.ic36ln').forEach(e=>{e.innerHTML=lnH()});if(!PG||!PG.isConnected)return;const s=$1('.ic36st',PG),n=$1('.ic36no',PG),b=$1('.ic36b',PG);s.textContent=st.on||isOut()||H&&H.sync===false?lineOf():'';n.innerHTML=note().map(x=>`<p>${esc(x)}</p>`).join('');
 const k=st.on?'on':'off';if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=st.on?`<button class="btn" type="button" data-b="now">${TX.now}</button><button class="btn2" type="button" data-b="take">${TX.take}</button><button class="btn2" type="button" data-b="off">${TX.off}</button>`:`<button class="btn" type="button" data-b="on">${TX.on}</button><button class="btn2" type="button" data-b="take">${TX.take}</button>`;
  $a('[data-b]',b).forEach(q=>q.onclick=()=>act(q))}}catch(e){console.log('ic36 paint',e)}}
async function act(q){pop();const k=q.dataset.b;if(k==='take'){close(PG);pick(false);return}
 if(k==='off'){st.on=0;put();paint();return}
 if(k==='on'){st.on=1;st.ask=1;put();paint();await run36();return}
 q.disabled=true;await run36();q.disabled=false}
async function run36(){const s=PG&&$1('.ic36st',PG);if(s)s.textContent='備份中…';const r=await backup(true);paint();if(r&&r.empty&&PG){const n=$1('.ic36no',PG);if(n)n.innerHTML=`<p>${TX.empty}</p>`}else if(r&&r.err==='local'&&PG){const n=$1('.ic36no',PG);if(n)n.innerHTML=`<p>${TX.err}</p>`}return r}
function page(){PG=overlay(screen,`<div class="card ic36c"><h2><span class="ic36i">${CLOUD}</span>${TX.t}</h2><p>${TX.d}</p><dl><dt>會備份</dt><dd>${TX.yes}</dd><dt>不會備份</dt><dd>${TX.no}</dd></dl><p class="ic36pv">${TX.pv}</p><p class="ic36st" role="status"></p><div class="ic36no"></div><div class="ic36b"></div><div class="ic36u"></div><button class="btn2 ic36x" type="button">回家長專區</button></div>`);
 const ov=PG;$1('.ic36x',ov).onclick=()=>{pop();close(ov);try{homeHub()}catch(e){}};paint();list().then(paint,()=>{});
 Promise.all([undoGet(),oldGet()]).then(([a,o])=>{const L=[a].concat(o).filter(x=>x&&x.sum).sort((x,y)=>score(y.top)-score(x.top)||y.t-x.t);if(!L.length||!ov.isConnected)return;const u=$1('.ic36u',ov);   // 章節最多的排前面
  u.innerHTML=`<p>接回來之前，這台裝置會自動存一份還原前的進度：</p>`+L.map((r,i)=>`<div><span>${esc(when(r.t))}<b>${r.sum.map(k=>esc(k.n||'還沒取名字')+' 第 '+(k.c|0)+' 章').join('、')}</b></span><button class="btn2 small" type="button" data-i="${i}">回到這一份…</button></div>`).join('');$a('button',u).forEach(q=>q.onclick=()=>undo(L[+q.dataset.i]))})}
async function undo(r){pop();const f=window.__s8twice;const ok=f?await f({title:'回到還原前的進度？',ok:'下一步',act:'回去',body:`<p>會用 ${esc(when(r.t))} 自動存的進度<b>換掉現在的進度</b>。現在的進度會先存起來，之後還可以再換回來。</p><ul class="ic36k">${r.sum.map(kidLine).join('')}</ul>`,body2:`<p>真的要回到 ${esc(when(r.t))} 的進度嗎？</p>`}):true;if(!ok)return;
 flush();const cur=here(),ks=[...new Set(cur.keys.concat(r.keys))];cur.keys=ks;cur.old=ks.map(k=>R.get(k));try{await snapPut(cur,r)}catch(e){say1(TX.snap);return}
 RST=1;window.__restoring=1;try{R.set(JK,'1')}catch(e){}   // 寫到一半關掉：下次打開會換回現在的
 ks.forEach(k=>{if(!r.keys.includes(k))R.del(k)});if(!back(r)){back(cur);RST=0;window.__restoring=0;say1(TX.full);return}
 try{const o=(await oldGet()).filter(x=>x.t!==r.t);await udb('readwrite',s=>s.put(o,UK2))}catch(e){}reload()}

/* ---------- 選一份 ---------- */
const say1=t=>{const ov=up(overlay(screen,`<div class="card ic36c ic36s"><p>${esc(t)}</p><button class="btn" type="button">好</button></div>`));$1('button',ov).onclick=()=>{pop();ov.remove()};return ov};
async function pick(fr){const ov=up(overlay(screen,`<div class="card ic36c"><h2><span class="ic36i">${CLOUD}</span>${TX.take}</h2><div class="ic36l"><p class="ic36w">讀取中…</p></div><div class="ic36f">${fr?`<button class="btn2" type="button" data-f="new">${TX.fresh}</button>`:''}<button class="btn2" type="button" data-f="x">${fr?'關閉':'回上一頁'}</button></div></div>`));
 const box=$1('.ic36l',ov);const out=()=>{close(ov);if(!fr)page()};$1('[data-f="x"]',ov).onclick=()=>{pop();out()};const nw=$1('[data-f="new"]',ov);if(nw)nw.onclick=()=>{pop();st.no=1;put();close(ov);found()};
 const draw=()=>{if(!ov.isConnected)return;box.innerHTML=LIST.length?LIST.map(b=>`<section data-id="${b.id}"><div class="ic36h"><span>${DEV[b.info.dev]||DEV.iPad}</span><b>${b.info.dev==='iPhone'?'iPhone':'iPad'}</b><small>${esc(when(b.t))}${b.mine?'・這台裝置':b.pre?'・這台裝置之前的':''}</small></div><ul class="ic36k">${b.info.kids.map(kidLine).join('')}</ul><div class="ic36r"><button class="btn small" type="button" data-g="1">${TX.go}</button><button class="ic36del" type="button" data-g="0">刪掉這一份</button></div></section>`).join(''):`<p class="ic36w">${TX.wait}</p><button class="btn2 small" type="button" data-g="r">再找一次</button>`;
  $a('[data-g]',box).forEach(q=>q.onclick=()=>{pop();const s=q.closest('section'),b=s&&LIST.find(x=>x.id===s.dataset.id);if(q.dataset.g==='r'){load();return}if(!b)return;q.dataset.g==='1'?take(b,fr,ov,q):del(b)})};
 const load=async()=>{try{await list()}catch(e){console.log('ic36 list',e)}draw()};
 async function del(b){const f=window.__s8ask1;const ok=f?await f({title:'刪掉 iCloud 裡的這一份？',ok:'刪掉',body:`<p>${b.info.dev==='iPhone'?'iPhone':'iPad'}・${esc(when(b.t))}</p><p>只會刪掉 iCloud 裡的備份，這台裝置上的進度不會動。刪掉就找不回來。</p>`}):true;if(!ok)return;try{await call({op:'remove',id:b.id});if(b.mine){st.last=0;st.h='';delete st.top;put()}}catch(e){console.log('ic36 del',e)}load()}
 await load();return ov}
const newer=v=>{const a=String(v||'').split('.').map(Number),b=String(APP_VERSION).split('.').map(Number);for(let i=0;i<2;i++)if((a[i]|0)!==(b[i]|0))return (a[i]|0)>(b[i]|0);return false};
const PT={};
async function take(b,fr,ov,q){if(RST)return;if(newer(b.info.ver)){say1(TX.newer);return}if(!b.full){try{await list()}catch(e){}b=LIST.find(x=>x.id===b.id)||b;if(!b.full&&((PT[b.id]=(PT[b.id]|0)+1)<3||!b.info.kids.some(k=>b.parts[k.id]))){say1(TX.part);return}}
 q.disabled=true;const t0=q.textContent;q.textContent='讀取中…';const d=await read(b);q.disabled=false;q.textContent=t0;if(!ov.isConnected)return;if(!d.ok.length){say1(TX.broke);return}
 const miss=d.bad.length?`<p class="ic36bad">${d.bad.map(x=>`「${esc(x[0].n||'還沒取名字')}」的資料${b.parts[x[0].id]?'壞掉了':'還沒有下載好'}`).join('，')}，這次接不回來。${d.bad.some(x=>window.PROF.kids.some(k=>k.id===x[0].id))&&!fr?'這台裝置原本的會留著。':''}</p>`:'';
 if(!fr||d.bad.length){const now=here().sum,f=window.__s8twice;const body=`${fr?'':`<p><b>${TX.will}</b>。</p>`}${miss}<p>現在：</p><ul class="ic36k">${now.map(kidLine).join('')}</ul><p>換成 ${b.info.dev==='iPhone'?'iPhone':'iPad'}・${esc(when(b.t))}：</p><ul class="ic36k">${d.ok.map(x=>kidLine(x[0])).join('')}</ul><p class="small">這台裝置上畫的圖和照片不會動。換之前會自動存一份「還原前的進度」，換錯了可以在「${TX.t}」換回來。</p>`;
  const ok=f?await f({title:TX.take+'？',ok:'下一步',act:'換成這一份',body,body2:`<p>${TX.will}，真的要換嗎？</p>`}):false;if(!ok)return}
 try{await apply(b,d.ok,fr)}catch(e){console.log('ic36 apply',e);say1(String(e&&e.message)==='snap'?TX.snap:TX.full);return}
 try{sfx('gem')}catch(e){}ov.remove();hideF();doneCard(d.ok)}
function doneCard(ok){const ask=!st.on;const ov=up(overlay(screen,`<div class="card ic36c ic36s"><h2><span class="ic36i">${CLOUD}</span>${TX.done}</h2><ul class="ic36k">${ok.map(x=>kidLine(x[0])).join('')}</ul><p class="small">${TX.buy}</p>${ask?`<p class="ic36q">${TX.ask}</p>`:''}<div class="ic36b">${ask?`<button class="btn" type="button" data-d="1">${TX.on}</button><button class="btn2" type="button" data-d="0">${TX.later}</button>`:`<button class="btn" type="button" data-d="2">好</button>`}</div></div>`));
 $a('[data-d]',ov).forEach(q=>q.onclick=()=>{pop();if(q.dataset.d==='1'){st.on=1;st.due=1}st.ask=1;st.no=1;st.h='';put();$a('button',ov).forEach(x=>x.disabled=true);reload()})}

/* ---------- 重裝後，首頁的小卡 ---------- */
let F=null,DIS=0,fi=0,said=0;
const hideF=()=>{if(F){F.remove();F=null}};
const rc=e=>e.getBoundingClientRect(),lap=(a,b)=>{const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);return w>4&&h>4?w*h:0};
let SA=null;
// 三種大小（一般、一行、小的兩行）、幾個位置都試一遍，挑不擋按鈕和字、最少擋到主角的臉的那一個；取名字的畫面真的沒地方放就先收著
function place(){if(!F)return;const W=innerWidth,V=innerHeight,pk=$1('.overlay.f34.pick'),nm=pk?null:$1('.overlay.f34.name'),ov=pk||nm,root=ov||$1('.title');if(!root)return;
 if(!SA||!SA.isConnected){SA=document.createElement('div');SA.className='ic36sa';document.body.appendChild(SA)}const cs=getComputedStyle(SA),[sT,sR,sB,sL]=['Top','Right','Bottom','Left'].map(k=>parseFloat(cs['padding'+k])||0);
 const box=q=>$a(q,root).map(rc).filter(r=>r.width>4&&r.height>4),hd=box(ov?'h2':'.topbar')[0],cd=nm&&box('.card')[0];
 const hard=box(pk?'.herocard,h2':nm?'.card,h2':'.topbar button,.gembag,.logo h1,.rib,.sub,.namechip,.actions button');
 const soft=pk?box('p.small'):box(nm?'.f34h span svg':'.art>svg.pr').map(r=>({left:r.left+r.width*.2,right:r.right-r.width*.2,top:r.top,bottom:r.top+r.height*.45}));
 const y0=sT+6,y1=V-sB-6;let best=null,i=0;
 for(const m of W<350?['c2']:['','c1','c2']){F.className='ic36f'+(m?' '+m:'');const w=F.offsetWidth,h=F.offsetHeight,cx=(W-w)/2,at=[[cx,(hd?hd.bottom:y0)+9]];
  if(cd)at.push([cx,(y0+hd.top-h)/2],[cx,cd.bottom+14]);else if(!pk&&hd)at.push([cx,hd.top+(hd.height-h)/2]);
  at.push([cx,y1-h],[sL+14,y0+8],[W-sR-14-w,y0+8],[sL+14,y1-h],[W-sR-14-w,y1-h]);
  for(const [x,y] of at){i++;if(x<sL+2||x+w>W-sR-2||y<y0-2||y+h>y1+2)continue;const r={left:x,top:y,right:x+w,bottom:y+h},sum=l=>l.reduce((a,b)=>a+lap(r,b),0),hh=sum(hard),n=(hh?1e9+hh:0)+sum(soft)+i*60;if(!best||n<best.n)best={n,m,x,y}}}
 const no=!best||nm&&best.n>=1e9;F.className='ic36f'+(best&&best.m?' '+best.m:'')+(no?' ic36hide':'');if(best){F.style.left=Math.round(best.x)+'px';F.style.top=Math.round(best.y)+'px'}}
function found(){try{const L=LIST.filter(b=>!b.mine);const can=!st.no&&!DIS&&!RST&&L.length&&fresh();if(!can){hideF();if(st.no||!fresh())clearInterval(fi),fi=0;return}
 if(!fi)fi=setInterval(found,800);
 const ovs=$a('.overlay').filter(o=>!o.classList.contains('f34')),dl=$1('.s8dlg');if(S.screen!=='title'||ovs.length||dl){hideF();return}
 if(F&&F.isConnected){place();return}
 F=document.createElement('div');F.className='ic36f';F.setAttribute('role','alert');F.innerHTML=`<button type="button" class="ic36fg"><span class="ic36i">${CLOUD}</span><b>${FOUND.replace(/^(.*?！)(.*)$/,'<span>$1</span><span>$2</span>')}</b><i>›</i></button><button type="button" class="ic36fx" aria-label="關閉">✕</button>`;document.body.appendChild(F);place();
 $1('.ic36fg',F).onclick=()=>{pop();hideF();parentGate(()=>pick(true));up($a('.overlay').pop())};$1('.ic36fx',F).onclick=()=>{pop();DIS=1;hideF()};
 if(!said){said=1;try{if(S.sound&&typeof voHas==='function'&&voHas('z|'+FOUND))say([FOUND])}catch(e){}}}catch(e){console.log('ic36 found',e)}}
// 剛裝好的時候 iCloud 的資料會晚一點才到：先問，之後隔一陣子再問；有新資料時原生也會通知
async function watch(){await hello();if(st.on&&st.due){delete st.due;put();setTimeout(()=>backup(true).catch(()=>{}),8000)}if(st.no||!fresh())return;let t=0;for(const w of [600,2500,4000,7000,10000,15000,20000,30000,30000,30000]){await new Promise(r=>setTimeout(r,w));if(st.no||DIS||!fresh())return;if(LIST.some(b=>!b.mine)){found();return}try{await list()}catch(e){}found()}}
if(!RST)watch();

const css=document.createElement('style');css.id='ic36css';css.textContent=`
.ic36c{max-width:min(calc(100vw - 32px),600px);gap:10px;text-align:left;align-items:stretch}.ic36c h2{display:flex;align-items:center;justify-content:center;gap:10px;margin:0;text-align:center}.ic36c p{margin:0;font-size:17px;line-height:1.65}
.ic36i{flex:none;display:inline-grid;width:46px;height:46px}.ic36i svg{width:100%;height:100%}
.ic36c dl{margin:2px 0;padding:10px 14px;border-radius:18px;background:rgba(255,255,255,.08);display:grid;grid-template-columns:auto 1fr;gap:6px 12px;font-size:16px;line-height:1.6}.ic36c dt{color:#FFE7B0;white-space:nowrap}.ic36c dd{margin:0}
.ic36c .ic36pv{color:#CFE9FF}.ic36c .ic36st{text-align:center;color:#FFD98A;font-size:18px}.ic36st:empty,.ic36no:empty,.ic36u:empty{display:none}.ic36no p{padding:8px 12px;border-radius:14px;background:rgba(255,217,138,.12);border:1px dashed rgba(255,217,138,.5);font-size:15px}.ic36no{display:grid;gap:8px}
.ic36b{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.ic36b button{flex:1 1 220px;margin:0;min-height:54px;padding-left:10px;padding-right:10px;font-size:19px!important;letter-spacing:.04em;white-space:nowrap}.ic36u{display:grid;gap:8px;justify-items:start;padding-top:10px;border-top:1px dashed rgba(255,255,255,.25)}.ic36u p{font-size:15px;opacity:.9}.ic36u div{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px}.ic36u span{font-size:15px;line-height:1.5;color:#FFD98A}.ic36u span b{display:block;color:#fff;font-weight:400;font-size:16px}.ic36u button{flex:none;margin:0;min-height:44px;white-space:nowrap}
.ic36x{align-self:center;margin:4px 0 0}.ic36l{display:grid;gap:12px}.ic36w{text-align:center;padding:14px 4px}.ic36l>.btn2{justify-self:center}
.ic36l section{padding:12px 14px;border-radius:20px;background:rgba(255,255,255,.08);border:1px solid rgba(255,217,138,.4);display:grid;gap:8px}.ic36h{display:flex;align-items:center;gap:8px}.ic36h span{width:36px;height:36px;flex:none}.ic36h b{font-size:20px;font-weight:400}.ic36h small{font-size:15px;color:#FFD98A}
.ic36k{list-style:none;margin:0;padding:0;display:grid;gap:4px}.ic36k li{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline;font-size:16px;line-height:1.5}.ic36k b{font-weight:700;color:#FFE7B0}.ic36r{display:flex;align-items:center;justify-content:space-between;gap:10px}.ic36r .btn{margin:0;min-height:48px}
.ic36del{border:0;background:none;color:inherit;opacity:.75;font:inherit;font-size:15px;text-decoration:underline;min-height:44px;padding:0 6px;cursor:pointer}.ic36f .ic36i{width:58px;height:58px}.ic36c .ic36f{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.ic36s{max-width:min(calc(100vw - 32px),480px)}.ic36s>.btn{align-self:center}.ic36q{text-align:center;color:#FFE7B0;font-size:19px!important}.ic36bad{color:#FFC4C4}
.ic36ask{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center;width:100%;box-sizing:border-box;padding:14px 16px;border-radius:20px;background:linear-gradient(#FFF8E4,#FFEBC0);color:#46337A;text-align:left;margin-top:6px}.ic36ask b{font-size:20px;font-weight:400;line-height:1.4}.ic36ask .row{grid-column:1/-1;display:flex;gap:10px;justify-content:center;margin:0}.ic36ask .row button{margin:0;min-width:120px;min-height:46px;font-size:18px}.ic36ask .btn2{background:#fff!important;color:#5A48A8!important;border-color:#B9A8E8!important}
.ic36sa{position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}
body>.ic36f{position:fixed;left:0;top:0;margin:0;z-index:60;box-sizing:border-box;width:min(520px,calc(100vw - 44px));display:flex;align-items:center;border-radius:26px;border:3px solid #FFC95A;background:linear-gradient(#FFFBEE,#FFEDC2);box-shadow:0 10px 26px rgba(30,16,80,.4);animation:ic36in .5s ease-out}
.ic36fg{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:12px 4px 12px 14px;border:0;background:none;color:#46337A;font:inherit;text-align:left;cursor:pointer}.ic36fg b{flex:1;font-size:clamp(17px,2.6vw,22px);font-weight:400;line-height:1.45}.ic36fg b span{display:block;white-space:nowrap}
body>.ic36f.c1,body>.ic36f.c2{width:max-content;border-width:2px;border-radius:22px}.ic36f.c1 .ic36i,.ic36f.c2 .ic36i{width:38px;height:38px}.ic36f.c1 .ic36fg,.ic36f.c2 .ic36fg{gap:8px;padding:0 2px 0 10px;min-height:44px}.ic36f.c2 .ic36fg{padding-top:5px;padding-bottom:5px}.ic36f.c1 b,.ic36f.c2 b{font-size:17px;line-height:1.4}.ic36f.c1 b span{display:inline}.ic36f.c1 .ic36fg i,.ic36f.c2 .ic36fg i{font-size:24px}.ic36f.c1 .ic36fx,.ic36f.c2 .ic36fx{margin-right:0;background:none}.ic36hide{visibility:hidden!important;pointer-events:none!important}.ic36fg i{font-style:normal;font-size:30px;color:#F0A020}.ic36fx{flex:none;width:44px;height:44px;margin-right:6px;border:0;border-radius:50%;background:rgba(90,70,160,.1);color:#6A58B0;font:inherit;font-size:18px;cursor:pointer}
@keyframes ic36in{from{transform:translateY(-24px);opacity:0}to{transform:none;opacity:1}}
@media (max-width:480px){.ic36c{padding:18px 16px!important}.ic36c h2{font-size:22px}.ic36c dl{grid-template-columns:1fr;gap:2px}.ic36c dd{margin-bottom:6px}.ic36c p{font-size:16px}.ic36r{flex-wrap:wrap}}
@media (prefers-reduced-motion:reduce){body>.ic36f{animation:none}}.lite .ic36f{animation:none!important}
`;document.head.appendChild(css);
window.__ic36={st:()=>st,H:()=>H,list,LIST:()=>LIST,backup,pack,slim,read,apply,page,pick,fresh,found,hash,undoGet,oldGet,undo,tops,less,score,on:()=>!!st.on,has:1,TX,FOUND};
}catch(e){console.log('n36d7',e)}}).toString()+')()')})();
