/* ================= 3.1 大寶石兌換清單（n31c2_shop.js）—— 2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 家長 12/15 定案的清單（contract2 第 8 點，共 75 顆）全部登記在 BIG31.SHOP（資料 dev/s11_data.py 的 SHOP31，台詞 GM31_need_／ask_／yay_）：
 *   第十一季：蜜蜂 10（n31c_gems）、藝術節塗色本 4、紙盒小吉他 3、紙盤鈴鼓 3、調色盤水果拼盤 3、書房 12（B31）
 *   舊內容：鬆餅疊疊樂／水果優格杯／彩虹果凍杯 各 3、紙扇子／摺紙小青蛙／毛根小花 各 3、我的家／我的寵物塗色本 各 4、
 *           沙發／玩具箱／小帳篷／小鋼琴 各 2、畫框 3 個各 1（B31）、小熊擺鐘 1、雲朵鬧鐘 2（時鐘在 n31c1_piggy）
 *   B31 的書房、客廳家具、畫框（sofa31 toybox31 tent31 piano31 frame31_1～3 study31）由 B31 的 n31h_home.js 自己登記、存 V2.liv31，這裡不登記。
 * 換到了：BIG31.own(id)；誰要知道有沒有換到就問 BIG31.has(id)（B31 的我的家、書房、客廳、塗色本都用這個）。
 * 圖：B31 有畫就用 window.SHOP31ART[id]()（100×100 的完整 svg）；沒有用這裡的暫代圖。點心、手作的圖用 n31c3／n31c4 畫的成品。
 * 塗色本：B31 畫的三集線稿 window.ALB31.fest／home／pet（各 6 張）接在塗色本最後面（setTimeout 0；順序 n25d → 這裡 → n31d1 恐龍頁），
 *   放在新分類「寶石畫冊」；換到那一集才出現（petKind 藏卡片的做法，照 n25d），沒換到的在那個分類裡顯示封面＋大寶石 ×4，點了走 BIG31.buy。
 *   換到的那幾張（PICS[i].alb31＝那一集的兌換 id）塗的時候不扣寶石（包 payPark）。
 * 手作：作品的 gift 寫 'mk31_…'，G22.has 遇到 mk31_ 開頭就看 BIG31.has。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s11data||{};const GM=X.GM31||{};const L=(X.SHOP31||[]);
const T=k=>GM[k]||'';
let gK=0;const gid=()=>'s31g'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
const B=()=>window.BIG31;
/* ---------- 暫代圖（100×100，沒有黑描邊；B31 的 SHOP31ART 有就不用） ---------- */
const sh=`<ellipse cx="50" cy="92" rx="34" ry="4.5" fill="#3A2A5A" opacity=".14"/>`;
const W=s=>`<svg viewBox="0 0 100 100" aria-hidden="true">${sh}${s}</svg>`;
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const ALB={fest:['#FF9FC0','#E8508A',`<path d="M44 40 V62 M44 40 L60 36 V58" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="40" cy="62" r="5" fill="#fff"/><circle cx="56" cy="58" r="5" fill="#fff"/>`],
 home:['#9FD0FF','#4A8AE0',`<path d="M34 54 L50 40 L66 54 V68 H34Z" fill="#fff"/><rect x="46" y="58" width="8" height="10" rx="2" fill="#4A8AE0"/>`],
 pet:['#A8E8A0','#4AB86A',`<ellipse cx="50" cy="60" rx="10" ry="8" fill="#fff"/>${[[36,48],[45,42],[55,42],[64,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.6" fill="#fff"/>`).join('')}`]};
const album=k=>{const g=gid(),[a,b,ic]=ALB[k];return W(`<defs>${lg(g,a,b)}</defs><rect x="22" y="14" width="58" height="74" rx="8" fill="#FFF8EC"/><rect x="18" y="12" width="58" height="74" rx="8" fill="url(#${g})"/><rect x="18" y="12" width="9" height="74" rx="4" fill="#fff" opacity=".3"/>
 <rect x="30" y="28" width="40" height="44" rx="10" fill="#fff" opacity=".25"/>${ic}${[['#FF7A8A',30,80],['#FFD24D',40,80],['#7FC8FF',50,80],['#9FDB8A',60,80]].map(([c,x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="${c}"/>`).join('')}`)};
const FB={
 alb31_fest:()=>album('fest'),alb31_home:()=>album('home'),alb31_pet:()=>album('pet'),
};
const artOf=id=>{try{const A=window.SHOP31ART;if(A&&typeof A[id]==='function'){const s=A[id]();if(s&&String(s).length>40)return s}}catch(e){console.log('shop31 art',id,e)}
 try{if(/^ck31_/.test(id)&&window.__CH31&&__CH31.shopArt){const s=__CH31.shopArt(id);if(s)return s}}catch(e){}
 try{if(/^mk31_/.test(id)&&window.__CRAFT31&&__CRAFT31.shopArt){const s=__CRAFT31.shopArt(id);if(s)return s}}catch(e){}
 try{const f=FB[id];if(f)return f()}catch(e){}try{return B().art()}catch(e){return ''}};
/* ---------- 登記 ---------- */
function reg(){const b=B();if(!b)return false;
 L.forEach(([id,grp,cost,name])=>{if(b.SHOP[id])return;
  b.SHOP[id]={id,grp,cost,name,kind:id.split('_')[0],need:T('GM31_need_'+id),ask:T('GM31_ask_'+id),yay:T('GM31_yay_'+id),
   art:()=>artOf(id),owned:()=>b.has(id),give:()=>{b.own(id);try{const f=window.SHOP31GIVE&&SHOP31GIVE[id];if(typeof f==='function')f()}catch(e){console.log('shop31 give',id,e)}}}});
 // 時鐘（n31c1 登記）：台詞補上
 ['clk30_bear','clk30_cloud'].forEach(id=>{const it=b.SHOP[id];if(it){it.need=it.need||T('GM31_need_'+id);it.ask=it.ask||T('GM31_ask_'+id);it.yay=it.yay||T('GM31_yay_'+id)}});
 return true}
if(!reg())setTimeout(reg,0);
setTimeout(()=>{reg();try{const b=B();['clk30_bear','clk30_cloud'].forEach(id=>{const it=b&&b.SHOP[id];if(it){it.need=T('GM31_need_'+id);it.ask=T('GM31_ask_'+id);it.yay=T('GM31_yay_'+id)}})}catch(e){}},10);
/* ---------- 手作：gift 'mk31_…' 看 BIG31.has ---------- */
const hookG22=()=>{try{const G=window.G22;if(!G||typeof G.has!=='function'||G.has.__s31)return !!(G&&G.has&&G.has.__s31);const _h=G.has;G.has=function(id){try{if(/^mk31_/.test(String(id)))return !!(B()&&B().has(id))}catch(e){}return _h.apply(this,arguments)};G.has.__s31=1;return true}catch(e){return false}};
if(!hookG22())setTimeout(hookG22,0);
/* ---------- 塗色本：換來的那幾本，塗的時候不扣寶石 ---------- */
try{if(typeof payPark==='function'){const _pp=payPark;payPark=function(key,then){try{if(/^c\d+$/.test(String(key))&&typeof PICS!=='undefined'){const P=PICS[+String(key).slice(1)];const al=P&&(P.alb31||P.album31);if(al&&B()&&B().has(al))return then()}}catch(e){}return _pp.apply(this,arguments)}}}catch(e){console.log('shop31 pay',e)}
/* ---------- 塗色本：B31 的三集線稿接進來 ---------- */
const ALBK={fest:'alb31_fest',home:'alb31_home',pet:'alb31_pet'};
const NOPEA='__alb31_none';
const CAT31={id:'alb31',n:T('GM31_col_tab')||'寶石畫冊',c:'#E8508A',bg:'#FFEAF4',icon:0,ic:{0:'#FFE3F0',1:'#9FDB8A',2:'#FFD24D',3:'#7FC8FF',4:'#FF8FB8',5:'#B99CFF',6:'#FFB86B'}};
const ALBIDX={};
function addAlbums(){try{const A=window.ALB31;if(!A||typeof PICS==='undefined')return false;
 Object.keys(ALBK).forEach(k=>(A[k]||[]).forEach(Q=>{if(!Q||!Q.r)return;if(PICS.some(x=>x&&x.alb31p===Q.id))return;const sid=ALBK[k];
  const P={n:Q.n,r:Q.r,deco43:typeof Q.deco43==='function'?Q.deco43():(Q.deco43||''),lw43:5,lv47:Q.lv47||3,alb31:sid,alb31p:Q.id,occ:1,cat47:'alb31'};
  Object.defineProperty(P,'petKind',{enumerable:true,configurable:true,get(){return B()&&B().has(sid)?undefined:NOPEA}});
  PICS.push(P);(ALBIDX[sid]=ALBIDX[sid]||[]).push(PICS.length-1)}));
 if(ALBIDX.alb31_fest)CAT31.icon=ALBIDX.alb31_fest[0];
 if(Array.isArray(window.CATS47)&&!CATS47.some(x=>x.id==='alb31'))CATS47.push(CAT31);return true}catch(e){console.log('alb31 add',e);return false}}
setTimeout(addAlbums,0);
// 從別的地方直接打開：沒換到那一集就回塗色本
try{if(typeof colorPic==='function'){const _cp=colorPic;colorPic=function(i){try{const P=PICS[i];if(P&&P.alb31&&!(B()&&B().has(P.alb31))){if(S.screen!=='coloring')go('coloring');return}}catch(e){}return _cp.apply(this,arguments)}}}catch(e){}
// 塗色本畫面：頁籤多一個要排得下；「大寶石塗色本」分類裡放還沒換到的封面
try{if(typeof SCREENS.coloring==='function'){const _cs=SCREENS.coloring;SCREENS.coloring=function(){const r=_cs.apply(this,arguments);try{albUI()}catch(e){console.log('alb31 ui',e)}return r}}}catch(e){}
function albUI(){const wrap=document.querySelector('.c47wrap');if(!wrap||!B())return;
 const tabs=wrap.querySelector('.c47tabs');
 if(tabs){const n=tabs.children.length;const port=!!wrap.closest('.c47port');tabs.style.gridTemplateColumns=`repeat(${port?Math.ceil(n/2):n},minmax(0,1fr))`}
 const t=wrap.querySelector('.c47tab[data-c="alb31"]');if(t&&!t.__a31){t.__a31=1;t.addEventListener('click',()=>setTimeout(covers,0))}
 if(V2.c47cat==='alb31')covers()}
function covers(){const g=document.querySelector('.c47wrap .c47panel .cgrid');if(!g||!B())return;g.querySelectorAll('.a31buy').forEach(x=>x.remove());
 // 換到的那幾集：卡片上不顯示「1 顆寶石」（塗的時候不扣），只留難度星星
 g.querySelectorAll('.ccard[data-i]').forEach(c=>{try{const P=PICS[+c.dataset.i];if(!P||!P.alb31||!B().has(P.alb31))return;const t=c.querySelector('i.cost');if(!t)return;const lv=t.querySelector('.c47lv');t.innerHTML='';if(lv)t.appendChild(lv);t.classList.remove('cost')}catch(e){}});
 Object.keys(ALBK).forEach(k=>{const id=ALBK[k];if(B().has(id)||!B().SHOP[id])return;const it=B().SHOP[id];
  const b=document.createElement('button');b.className='ccard a31buy';b.type='button';b.dataset.alb=id;b.setAttribute('aria-label',it.name);
  b.innerHTML=`<span class="a31cv">${artOf(id)}</span><b>${esc(it.name)}</b><span class="a31c"><i>${B().art()}</i>×${it.cost}</span>`;
  b.onclick=e=>{e.stopPropagation();try{sfx('pop');hush()}catch(_){}B().buy(id,{onDone:()=>{if(S.screen==='coloring'){try{if(B().has(id)){V2.c47cat='alb31';sayR31([T('GM31_col_free')])}SCREENS.coloring()}catch(_){}}}})};
  g.appendChild(b)})}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayR31=p=>{try{setTimeout(()=>{try{say(p)}catch(e){}},1600)}catch(e){}};
const css31=document.createElement('style');css31.id='n31c2-css';css31.textContent=`
.ccard.a31buy{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}.ccard.a31buy .a31cv{display:block;width:64%;aspect-ratio:1}.ccard.a31buy .a31cv svg{width:100%;height:100%}
.ccard.a31buy b{font-size:15px}.a31c{display:inline-flex;align-items:center;gap:2px;font:700 15px var(--latin);color:#8A3A6A;background:#FFF0F6;border-radius:10px;padding:0 6px}.a31c i{display:inline-block;width:18px;height:18px}.a31c i svg{width:100%;height:100%}`;document.head.appendChild(css31);
window.__SHOP31={artOf,FB,list:L,reg,addAlbums,ALBIDX,covers};
}catch(e){console.log('n31c2',e);window.__shop31err=String(e&&e.stack||e)}}).toString()+')()')})();
