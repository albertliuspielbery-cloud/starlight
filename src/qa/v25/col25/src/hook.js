
/* ===================== 2.5 塗色本新頁接進遊戲（COL25）—— 星光工作室 Starlight Studio 2026-12-03（著作權與 IP 屬於星光工作室） =====================
 * 1. 9 張接在塗色本所有圖的最後面（setTimeout 0，排在 m8tb 那 5 張之後；編號固定，塗過的顏色才對得上；以後的新圖要接在這 9 張後面）。
 * 0. 每張都有 g25:'col25_x'（＝禮物 id，HOME25 的 H25.showColorPage 用它找圖）、col25（同一個 id）、cat47（分類）。
 * 2. 小客人禮物 7 張（P.gift25）：G25.has(id) 才放進塗色本，放在新分類「我的家禮物」；沒有 G25（V25 還沒載入）一律不打開。
 *    沒拿到時，用 petKind 的「還沒有就拿掉卡片」那條路藏起來（一個永遠沒有的 key），拿到後 petKind 是空的、照一般圖顯示。
 *    col25_9：P.ch=9，完成第 9 章才能塗（照舊圖的章節鎖，卡片顯示「完成第九章」）；分類「好吃的」。
 *    col25_camel：petKind='camel9'，有小駱駝寵物才出現，在「動物朋友」的「我的寵物」那一排（跟其他寵物頁一樣不標「新」）。
 * 3. 「新」：G25.fresh(id) 的禮物頁、還沒打開過的第 9 章頁和小駱駝頁（借 c47 的 new47／V2.c47seen）；打開那一頁就 G25.seen(id)。
 * 4. window.G25SEE.color(id)：小客人送禮後「帶她去看」→ 打開塗色本「我的家禮物」，那張卡發光、捲到看得見。
 * 5. 收集冊「塗色作品」：還沒拿到的禮物頁、還沒有小駱駝時的小駱駝頁不列出來。
 * 6. 區塊分析：每一塊都放得進直徑 20 的圓（qa/v25/col25/an.py 量過），先填好 __C43FIX，不用現場算。
 * 台詞：lines/COL25.tsv（頁名、分類名；有錄音才念，沒錄好不出聲）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const C25=window.COL25;if(!C25||typeof SCREENS==='undefined'||typeof PICS==='undefined'||!SCREENS.coloring)return;
const NOPE='__col25_none';
const g25=f=>{try{return window.G25&&typeof G25[f]==='function'?G25[f].bind(G25):null}catch(e){return null}};
const has=id=>{try{const f=g25('has');return !!(f&&f(id))}catch(e){return false}};
const fresh=id=>{try{const f=g25('fresh');return !!(f&&f(id))}catch(e){return false}};
const seen=id=>{try{const f=g25('seen');if(f)f(id)}catch(e){}};
const CAT={id:'home25',n:'我的家禮物',c:'#FF6FA8',bg:'#FFEEF5',icon:8,ic:{}};
let IDX={};          // id → PICS 編號
let hl=null;         // G25SEE 帶過來時要發光的那張
function mk(Q){const P={n:Q.n,r:Q.r,deco43:Q.deco43,lw43:5,lv47:Q.lv47,col25:Q.id,g25:Q.id,occ:1};
 if(Q.g25){P.gift25=1;P.cat47='home25';Object.defineProperty(P,'petKind',{enumerable:true,configurable:true,get(){return has(Q.id)?undefined:NOPE}})}
 else{if(Q.cat47)P.cat47=Q.cat47;if(Q.ch)P.ch=Q.ch;if(Q.petKind){P.petKind=Q.petKind;P.cat47='animal'}}
 Object.defineProperty(P,'new47',{enumerable:true,configurable:true,get(){try{if(Q.g25)return fresh(Q.id);if(Q.ch)return S.chDone>=Q.ch}catch(e){}return false}});
 return P}
const anyG25=()=>C25.PICS.some(Q=>Q.g25&&has(Q.id));
function setup(){
 // 1. 接在最後面
 C25.PICS.forEach(Q=>{let i=PICS.findIndex(x=>x&&x.col25===Q.id);if(i<0){PICS.push(mk(Q));i=PICS.length-1}IDX[Q.id]=i;
  try{if(window.__C43FIX&&window.C43&&C43.sigOf){const n=Q.r.filter(([t,a])=>!/fill="none"/.test(a)).length;window.__C43FIX[i]={sig:C43.sigOf(PICS[i].r),m:{},fl:[],h:[],n0:n,n1:n}}}catch(e){}});
 // 2. 分類「我的家禮物」（圖示用星光森林那張上色）
 try{const D=C25.DEMO.col25_1||[];D.forEach((c,k)=>CAT.ic[k]=c);CAT.icon=IDX.col25_1;
  if(Array.isArray(window.CATS47)&&!CATS47.some(x=>x.id==='home25'))CATS47.push(CAT)}catch(e){console.log('col25 cat',e)}
 try{const st=document.createElement('style');st.textContent=`
.c47tabs.c25n9{grid-template-columns:repeat(9,minmax(0,1fr))}
.c47port .c47tabs.c25n9{grid-template-columns:repeat(5,minmax(0,1fr))}
.c47tab.c25tab b{white-space:normal;text-align:center;line-height:1.05}
.c47tab.c25tab b .c25br{display:none}
.c47port .c47tab.c25tab b .c25br,.c47land .c47tab.c25tab b .c25br{display:inline}`;document.head.appendChild(st)}catch(e){}
 // 3. 塗色本畫面
 const _cs=SCREENS.coloring;SCREENS.coloring=function(){
  const on=anyG25();try{if(!on&&V2.c47cat==='home25')V2.c47cat='animal'}catch(e){}
  const r=_cs.apply(this,arguments);
  try{const tabs=document.querySelector('.c47tabs');const t=tabs&&tabs.querySelector('.c47tab[data-c="home25"]');
   if(t){if(!on)t.remove();else{t.classList.add('c25tab');const b=t.querySelector('b');if(b)b.innerHTML='我的家<br class="c25br">禮物';tabs.classList.add('c25n9')}}
   if(hl!=null){const i=IDX[hl];hl=null;setTimeout(()=>{try{const b=document.querySelector(`.ccard[data-i="${i}"]`);if(b){b.classList.add('g22newc');try{b.scrollIntoView({block:'nearest'})}catch(_){}}}catch(_){}},60)}}catch(e){console.log('col25 coloring',e)}
  return r};
 // 4. 從別的地方直接打開也擋住；打開了就不算「新」
 const _cp=colorPic;colorPic=function(i){const P=PICS[i];
  if(P&&P.col25){if(P.gift25&&!has(P.col25)){if(S.screen!=='coloring')go('coloring');return}
   if(P.col25==='col25_camel'&&!owns('camel9')){if(S.screen!=='coloring')go('coloring');return}
   if(P.gift25&&fresh(P.col25))seen(P.col25)}
  return _cp.apply(this,arguments)};
 // 5. 收集冊「塗色作品」
 try{if(typeof paintItems==='function'){const _pi=paintItems;paintItems=function(){const r=_pi.apply(this,arguments);try{return r.filter(x=>{const i=+String(x.k||'').replace('pc_','');const p=PICS[i];if(!p||!p.col25)return true;if(p.gift25)return has(p.col25);if(p.col25==='col25_camel')return owns('camel9');return true})}catch(e){return r}}}}catch(e){console.log('col25 paintItems',e)}
 // 6. 小客人送禮後「帶她去看」
 window.G25SEE=window.G25SEE||{};
 window.G25SEE.color=function(id){try{const i=IDX[id];if(i==null||!has(id))return false;const P=PICS[i];V2.c47cat=P.cat47||'home25';try{save2()}catch(e){}hl=id;go('coloring');return true}catch(e){console.log('col25 see',e);return false}};
 window.__col25={IDX,has,ver:C25.ver}}
setTimeout(()=>{try{setup()}catch(e){console.log('col25 setup',e)}},0);
}catch(e){console.log('n25d_col',e)}}).toString()+')()')})();
