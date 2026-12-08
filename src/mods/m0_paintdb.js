/* ================= 塗色本的畫改存 IndexedDB＋存檔保險（m0_paintdb.js，7.0.1） =================
 * 2026-12-09 星光工作室 Starlight Studio 原創，著作權與 IP 屬於星光工作室。
 * 問題（家長回報，用回報附的備份檔確認）：
 *   塗色本每一張畫都是 600×600 PNG，整包存在 localStorage「pp4paint」。iPad 的 localStorage 一個 App 只有 5MB，
 *   畫多了就滿了（實例：22 張畫 5.09MB，最大一張 1.2MB）。滿了以後，進度（pp4）、遊戲時間（pp4time）這些會變大的存檔
 *   全部存不進去，而且沒有任何提示 → 玩的時候看起來正常，重開 App 就回到存滿的那一刻（實例：一直回到同一章同一關，好幾天的進度都沒存到）。
 * 做法：
 *  1. 開機把 localStorage 裡每位小朋友的 pp4paint 搬到 IndexedDB「pp4paintdb」（一張畫一筆，key＝小朋友|圖號）。
 *     寫好（交易完成）才刪 localStorage 那一份；寫失敗就留著，照舊用 localStorage。
 *  2. 遊戲裡的 PAINT（目前小朋友的畫）換成 Proxy：哪一張改了就記下來，只把改過的寫進 IndexedDB。
 *     paintSave() 原本會把整包 JSON 寫進 localStorage，現在 JSON.stringify(PAINT) 只會得到 {"__pdb":1}，攔下來改成寫 IndexedDB。
 *  3. 用到 pp4paint 的備份、還原、還原前備份、刪除小朋友：localStorage.getItem、__rawLS.get／set／del 都轉到這裡，備份檔格式不變。
 *  4. 存檔保險：localStorage 存不進去時，先清掉可以重算的快取、少幾張攝影師照片，再試一次；還是不行就記錯誤、提醒一次。
 *     theater93 的 guardOn／guardOff 會換掉 setItem，patches/9zu_lsguard.py 讓它還原成換之前的那一個（不會把這裡的保險拿掉）。
 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(window.__PDB)return;
const LS=window.localStorage,raw=window.__rawLS,IDB=window.indexedDB;
if(!LS||!raw||typeof paintGet!=='function')return;
const SP=Storage.prototype;
const ME=(()=>{try{return (window.KID&&KID.id)||'c1'}catch(e){return 'c1'}})();
const kidOf=k=>{const m=/^pp4paint(?:@(.+))?$/.exec(String(k));return m?(m[1]||'c1'):null};
const keyOf=id=>id==='c1'?'pp4paint':'pp4paint@'+id;
const rg=raw.get,rs=raw.set,rd=raw.del;
const okObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const isMark=o=>okObj(o)&&o.__pdb===1;
const parse=s=>{if(s==null||s==='')return null;try{const o=JSON.parse(s);return okObj(o)?o:null}catch(e){return null}};
const clean=o=>{const r={};if(!okObj(o))return r;for(const k of Object.keys(o)){if(k==='__pdb')continue;if(typeof o[k]==='string'&&o[k])r[k]=o[k]}return r};

/* ---------- IndexedDB：pp4paintdb／store「p」，key＝小朋友|圖號，值＝dataURL ---------- */
let idbBad=!IDB,dbp=null;
const db=()=>dbp||(dbp=new Promise((res,rej)=>{let r;try{r=IDB.open('pp4paintdb',1)}catch(e){rej(e);return}
 r.onupgradeneeded=()=>{try{r.result.createObjectStore('p')}catch(e){}};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error('blocked'))}).catch(e=>{dbp=null;throw e}));
const rng=id=>IDBKeyRange.bound(id+'|',id+'|￿');
const run=(mode,fn)=>db().then(d=>new Promise((res,rej)=>{let t;try{t=d.transaction('p',mode)}catch(e){rej(e);return}const st=t.objectStore('p');const out={v:undefined};
 try{fn(st,out)}catch(e){try{t.abort()}catch(_){}rej(e);return}t.oncomplete=()=>res(out.v);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error||new Error('abort'))}));
const idbLoad=id=>run('readonly',(st,out)=>{out.v={};const c=st.openCursor(rng(id));c.onsuccess=()=>{const cu=c.result;if(!cu)return;const k=String(cu.key).slice(id.length+1);if(typeof cu.value==='string')out.v[k]=cu.value;cu.continue()}});
const idbReplace=(id,o)=>run('readwrite',st=>{st.delete(rng(id));for(const k of Object.keys(o))st.put(o[k],id+'|'+k)});
const idbApply=(id,ops)=>run('readwrite',st=>{ops.forEach((v,k)=>{if(v==null)st.delete(id+'|'+k);else st.put(v,id+'|'+k)})});
// 照順序一個一個做（清掉再寫、寫了再改，不會亂掉）
let Q=Promise.resolve();
const q=fn=>{const p=Q.then(()=>fn());Q=p.catch(()=>{});return p};
const gen={};
const replaceLater=(id,o)=>{const t=gen[id]=(gen[id]||0)+1;return q(()=>gen[id]!==t?null:idbReplace(id,o))};

/* ---------- 目前小朋友的畫：記憶體＋Proxy ---------- */
const T={};const dirty=new Map(),touched=new Set();let ready=false,ft=0,warned=0,moving=0;
const kick=()=>{clearTimeout(ft);ft=setTimeout(flush,700)};
const P=new Proxy(T,{
 set(t,k,v){t[k]=v;if(typeof k==='string'){dirty.set(k,v);touched.add(k);kick()}return true},
 deleteProperty(t,k){delete t[k];if(typeof k==='string'){dirty.set(k,null);touched.add(k);kick()}return true},
 get(t,k){if(k==='toJSON')return ()=>({__pdb:1});return t[k]}});
const lsWrite=()=>{try{rs.call(raw,keyOf(ME),JSON.stringify(T));return true}catch(e){if(!warned){warned=1;try{toast('空間不夠，畫作存不下來')}catch(_){}}return false}};
function flush(){clearTimeout(ft);if(!dirty.size)return Promise.resolve();
 if(idbBad){dirty.clear();lsWrite();return Promise.resolve()}
 const ops=new Map(dirty);dirty.clear();
 return q(()=>idbApply(ME,ops)).catch(e=>{console.log('paintdb 寫不進去',e);idbBad=true;lsWrite()})}
function replaceMine(o){clearTimeout(ft);dirty.clear();for(const k of Object.keys(T))delete T[k];Object.assign(T,clean(o));ready=true;
 if(idbBad){lsWrite();return}
 replaceLater(ME,Object.assign({},T)).catch(e=>{console.log('paintdb 整份寫不進去',e);idbBad=true;lsWrite()})}
const refresh=()=>{try{if(S.screen==='coloring'&&typeof go==='function')go('coloring')}catch(e){}};
const resave=()=>{[()=>save(),()=>save2(),()=>saveBag(),()=>saveTM()].forEach(f=>{try{f()}catch(e){}})};
// 搬完（空出 localStorage）就把現在的進度重存一次；搬家前存不進去的不算，重存後還存不進去才提醒
function moved(){if(--moving>0)return;const was=[...FAIL];FAIL.clear();resave();if(FAIL.size)FAIL.forEach(k=>warnFail(k));else if(was.length)console.log('paintdb 搬好了，重存成功',was.join(','))}

/* ---------- 開機：搬家 ---------- */
// 目前小朋友：localStorage 裡有畫（第一次搬、或舊版還原過）→ 跟 IndexedDB 合在一起，同一張以 localStorage 的為準，寫好才刪 localStorage。
// 只有記號 {"__pdb":1}、空的 {}、或沒有 → 都從 IndexedDB 讀，不能拿來蓋掉 IndexedDB。
// 注意：開機時遊戲可能已經 paintGet() 過（PAINT＝從 localStorage 讀的，可能被開機的舊資料搬移刪掉幾張；localStorage 沒有畫時只是空的 {}）。
let pre=null;try{if(PAINT&&!isMark(PAINT))pre=PAINT}catch(e){}
const lsMine=parse(rg.call(raw,keyOf(ME)));
const lsC=lsMine&&!isMark(lsMine)?clean(lsMine):{};
const lsReal=Object.keys(lsC).length>0;
const base=pre?clean(pre):lsC;
const hadLS=rg.call(raw,keyOf(ME))!=null;
for(const k of Object.keys(base)){T[k]=base[k];touched.add(k);dirty.set(k,base[k])}
if(lsReal&&pre)for(const k of Object.keys(lsC))if(!(k in base)){touched.add(k);dirty.set(k,null)}
if(idbBad){ready=true;dirty.clear()}
else{
 q(()=>idbLoad(ME)).then(o=>{for(const k of Object.keys(o||{}))if(!touched.has(k))T[k]=o[k];ready=true;refresh()}).catch(e=>{console.log('paintdb 讀不到',e);idbBad=true;ready=true});
 if(dirty.size){const ops=new Map(dirty);dirty.clear();if(hadLS)moving++;
  q(()=>idbApply(ME,ops)).then(()=>{if(hadLS)try{rd.call(raw,keyOf(ME))}catch(e){}}).catch(e=>{console.log('paintdb 搬家失敗，先留在 localStorage',e);idbBad=true}).then(()=>{if(hadLS)moved()})}
 else if(hadLS){try{rd.call(raw,keyOf(ME))}catch(e){}}
}
// 其他小朋友：一起搬（合在一起、同一張以 localStorage 為準），空出 localStorage
try{const ks=[];for(let i=0;i<LS.length;i++){const k=LS.key(i);const id=kidOf(k);if(id&&id!==ME)ks.push([k,id])}
 ks.forEach(([k,id])=>{const o=parse(rg.call(raw,k));const c=o&&!isMark(o)?clean(o):{};
  if(!Object.keys(c).length){try{rd.call(raw,k)}catch(e){}return}if(idbBad)return;
  moving++;q(()=>idbApply(id,new Map(Object.entries(c)))).then(()=>{try{rd.call(raw,k)}catch(e){}}).catch(e=>console.log('paintdb 其他小朋友搬家失敗',e)).then(moved)})}catch(e){console.log('paintdb others',e)}
PAINT=P;

/* ---------- localStorage／__rawLS 讀寫 pp4paint 轉到這裡 ---------- */
const g0=SP.getItem,s0=SP.setItem,r0=SP.removeItem;
SP.getItem=function(k){if(this===LS&&String(k)==='pp4paint')return JSON.stringify(T);return g0.apply(this,arguments)};
SP.removeItem=function(k){if(this===LS&&String(k)==='pp4paint'){if(!window.__restoring)replaceMine({});return}return r0.apply(this,arguments)};
raw.get=function(k){const id=kidOf(k);if(id===ME)return JSON.stringify(T);return rg.apply(raw,arguments)};
raw.set=function(k,v){const id=kidOf(k);if(!id)return rs.apply(raw,arguments);const o=parse(String(v));if(!o||isMark(o))return;
 if(id===ME){replaceMine(o);return}
 if(idbBad)return rs.apply(raw,arguments);replaceLater(id,clean(o)).catch(e=>console.log('paintdb set',e))};
raw.del=function(k){const id=kidOf(k);if(!id)return rd.apply(raw,arguments);try{rd.call(raw,k)}catch(e){}
 if(id===ME){replaceMine({});return}
 if(!idbBad)replaceLater(id,{}).catch(e=>console.log('paintdb del',e))};

/* ---------- 存檔保險 ---------- */
const FAIL=new Set();let failToast=0;
const isQ=e=>!!e&&(e.name==='QuotaExceededError'||e.name==='NS_ERROR_DOM_QUOTA_REACHED'||e.code===22||e.code===1014||/quota/i.test(String(e.message||'')));
function freeSpace(){let did=false;
 try{if(rg.call(raw,'c43fix')!=null){rd.call(raw,'c43fix');did=true}}catch(e){}
 try{const a=JSON.parse(rg.call(raw,'pp4err')||'[]');if(Array.isArray(a)&&a.length>8){rs.call(raw,'pp4err',JSON.stringify(a.slice(-8)));did=true}}catch(e){}
 // 小小攝影師的照片（每位小朋友一份）：最舊的先拿掉 10 張
 try{const ks=[];for(let i=0;i<LS.length;i++){const k=LS.key(i);if(/^pp4photo8(@.+)?$/.test(k))ks.push(k)}
  ks.forEach(k=>{const a=JSON.parse(rg.call(raw,k)||'[]');if(Array.isArray(a)&&a.length){rs.call(raw,k,JSON.stringify(a.slice(Math.min(10,a.length))));did=true}})}catch(e){}
 return did}
function noteFail(k){if(FAIL.has(k))return;FAIL.add(k);if(moving>0)return;warnFail(k)}
function warnFail(k){console.log('存檔存不進去',k);
 try{errLog('存檔存不進去（空間不夠）：'+k,'m0_paintdb')}catch(e){}
 if(!failToast&&/^(pp4|pp4v2|pp4bag|pp4time)$/.test(k)){failToast=1;try{toast('存檔空間不夠了，請爸爸媽媽到「家長」看一下')}catch(e){}}}
SP.setItem=function(k,v){
 if(this===LS&&String(k)==='pp4paint'){if(window.__restoring)return;const sv=String(v);
  if(sv.indexOf('"__pdb"')>=0){flush();return}
  const o=parse(sv);if(o)replaceMine(o);return}
 try{const r=s0.apply(this,arguments);if(FAIL.size&&this===LS)FAIL.delete(String(k));return r}catch(e){if(this!==LS||!isQ(e))throw e;
  if(freeSpace()){try{const r=s0.apply(this,arguments);FAIL.delete(String(k));return r}catch(e2){e=e2}}
  noteFail(String(k));throw e}};

/* ---------- 收尾：切到背景先寫、回報問題多兩行、測試用 ---------- */
try{document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});window.addEventListener('pagehide',()=>flush())}catch(e){}
try{if(typeof bugReport==='function'){const _br=bugReport;bugReport=function(){let r=_br.apply(this,arguments);
 try{r+=`\n存檔：${FAIL.size?'存不進去（'+[...FAIL].join('、')+'）':'正常'}\n塗色本的畫：${Object.keys(T).length} 張（${idbBad?'localStorage':'IndexedDB'}）`}catch(e){}return r}}}catch(e){}
window.__PDB={T,flush,ready:()=>ready,bad:()=>idbBad,fail:()=>[...FAIL],queue:()=>Q,ME};
}catch(e){console.log('m0_paintdb',e)}}).toString()+')()')})();
