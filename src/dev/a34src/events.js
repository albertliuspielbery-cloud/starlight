/* ---------- 20. 小客人（第 71～75 章；content33 第六節，文字照抄）。圖：B33 的 n34b1_guests 有就用（排在後面會蓋過去），沒有用這裡的退路 ---------- */
const V33=X.VISIT33||{};const V25B={71:'yard71',72:'castle72',73:'finish73',74:'pot74',75:'nook75'};
try{window.G25BODY=window.G25BODY||{};[...FKEY].forEach(k=>{if(!window.G25BODY[k])window.G25BODY[k]=pose=>window.__s13friendSVG(k,{pose:pose==='wave'?'wave':'stand',ear:'up'}).replace('class="','class="g25body g25'+k+' ')});
 window.G25PC=window.G25PC||{};
 CH13.forEach(c=>{const v=V33[c];if(!v||window.G25PC[c])return;window.G25PC[c]=function(){let bg='';try{bg=CHBG[v.bg](800,400)}catch(e){}if(!bg)bg='<rect width="800" height="400" fill="#FFF2E6"/>';
  return `<svg viewBox="0 0 800 400" class="g25pc" aria-hidden="true">${bg}<rect width="800" height="400" fill="#FFFFFF" opacity=".14"/><g transform="translate(560 40)"><circle cx="90" cy="80" r="84" fill="#FFFFFF" opacity=".9"/>${nest(pieceSVG(c-70,true),28,18,124,124)}</g><svg x="40" y="140" width="250" height="250" viewBox="0 0 100 100" overflow="visible">${friendIn(v.who,{pose:'wave',ear:'up'})}</svg></svg>`}})}catch(e){console.log('n34 pc',e)}
// 禮物的暫代圖（B33 第二階段會換成真的）
const GI={
 cr33_band:()=>'<path d="M50 20 a30 30 0 1 0 .1 0" fill="none" stroke="#FFD24D" stroke-width="13"/><path d="M50 20 a30 30 0 1 0 .1 0" fill="none" stroke="#FF8FA8" stroke-width="13" stroke-dasharray="12 14"/><path d="M50 32 C39 24 39 13 46 12 C49 12 50 14 50 16 C50 14 51 12 54 12 C61 13 61 24 50 32Z" fill="#FF6F8E"/><path d="M36 78 L30 94 M64 78 L70 94" stroke="#7FB8F5" stroke-width="5" stroke-linecap="round"/>',
 rm33_blocks:()=>'<rect x="12" y="56" width="36" height="32" rx="6" fill="#6FB4F5"/><rect x="52" y="56" width="36" height="32" rx="6" fill="#FFD24D"/><rect x="32" y="22" width="36" height="32" rx="6" fill="#FF8FA8"/><circle cx="30" cy="72" r="8" fill="#fff" opacity=".85"/><path d="M70 62 L80 80 H60Z" fill="#fff" opacity=".85"/><path d="M50 28 l3 6.4 7 .8 -5.2 4.7 1.4 6.9 -6.2 -3.5 -6.2 3.5 1.4 -6.9 -5.2 -4.7 7 -.8Z" fill="#fff" opacity=".9"/>',
 col33_73:()=>'<rect x="14" y="10" width="72" height="80" rx="8" fill="#FFFFFF"/><rect x="14" y="10" width="72" height="80" rx="8" fill="none" stroke="#C8B8F0" stroke-width="3"/><path d="M26 74 H74 M58 74 V40 M58 40 L76 46 L58 54" stroke="#5A4A8A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="50" r="10" fill="none" stroke="#5A4A8A" stroke-width="3"/><path d="M30 74 Q30 62 38 62 Q46 62 46 74" stroke="#5A4A8A" stroke-width="3" fill="none"/><path d="M70 92 L88 70" stroke="#FF8FA8" stroke-width="7" stroke-linecap="round"/>',
 bt33_bubble:()=>'<rect x="34" y="40" width="32" height="48" rx="12" fill="#8FE0B0"/><rect x="34" y="60" width="32" height="14" fill="#FFF6C8"/><rect x="42" y="26" width="16" height="16" rx="5" fill="#46A552"/><path d="M46 26 Q46 16 58 18" stroke="#46A552" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="67" r="5" fill="#FFB02E"/><circle cx="74" cy="26" r="9" fill="#BFE8FF" opacity=".9"/><circle cx="86" cy="42" r="6" fill="#D9C8FF" opacity=".9"/><circle cx="22" cy="34" r="7" fill="#FFD6E6" opacity=".9"/><path d="M40 48 V66" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".7"/>',
 rm33_nook:()=>'<rect x="10" y="20" width="34" height="68" rx="5" fill="#D9A060"/><rect x="15" y="26" width="24" height="16" rx="2" fill="#FFF3DC"/><rect x="15" y="47" width="24" height="16" rx="2" fill="#FFF3DC"/><rect x="15" y="68" width="24" height="14" rx="2" fill="#FFF3DC"/><path d="M18 42 V30 M23 42 V32 M28 42 V29 M18 63 V51 M24 63 V53 M30 63 V50" stroke="#FF8FA8" stroke-width="4"/><path d="M50 88 V66 Q50 54 64 54 H78 Q90 54 90 66 V88Z" fill="#8FC8A0"/><rect x="54" y="70" width="32" height="12" rx="6" fill="#B8E6C4"/><path d="M70 54 V22" stroke="#B98450" stroke-width="4"/><path d="M56 30 Q58 14 70 14 Q82 14 84 30Z" fill="#FFE27A"/>'};
const giftSVG=id=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="93" rx="34" ry="4" fill="#3A2A5A" opacity=".12"/>${GI[id]()}</svg>`;
try{window.G25ART=window.G25ART||{};Object.keys(GI).forEach(id=>{if(!window.G25ART[id])window.G25ART[id]=size=>{let s=giftSVG(id);if(size)s=s.replace('<svg ',`<svg width="${size}" height="${size}" `);return s}})}catch(e){}
try{const GG=window.G25;if(GG&&Array.isArray(GG.ITEMS)){const PUT=GG.PUT||{};CH13.forEach(c=>{const v=V33[c];if(v&&!GG.ITEMS.some(x=>x.id===v.gift))GG.ITEMS.push({id:v.gift,kind:v.kind,ch:c,name:v.gname,line:PUT[v.kind]||''})})}}catch(e){console.log('n34 items',e)}
try{const D=window.__v25data&&typeof window.__v25data==='object'?window.__v25data:(window.__v25data={ver:1,ch:{},items:{},ids:{}});['ch','items','ids'].forEach(k=>{if(!D[k]||typeof D[k]!=='object')D[k]={}});
 CH13.forEach(c=>{const v=V33[c];if(!v)return;D.ch[c]={who:v.who,name:v.name,come:v.come,card:v.card.slice(),pic:{bg:v.bg},gift:v.gift,give:v.give.slice(),reply:v.reply};
  D.ids[c]={come:`G33_c${c}`,card:[`G33_k${c}a`,`G33_k${c}b`],give:[`G33_g${c}`],reply:`G33_r${c}`};D.items[v.gift]={name:v.gname}})}catch(e){console.log('n34 vdata',e)}
/* ---------- 21. 第二輪明信片、寶物徽章的話 ---------- */
try{const R=window.__v31r2;if(R&&R.ch)CH13.forEach(c=>{if(!R.ch[String(c)]&&(X.ROUND33||{})[c])R.ch[String(c)]=X.ROUND33[c].slice()});
 const X1=window.__s11data;if(X1){X1.TR31=X1.TR31||{};CH13.forEach(c=>{X1.TR31['TR31_c'+c]=`這是第${chCN(c)}章的寶物徽章！`})}}catch(e){console.log('n34 r2',e)}

/* ---------- 22. 故事事件（content33 第四節；第 3、6、9 關後＋結局；第 75 章結局放在季完結前，模式 st34end）。key 是 0 起算的章：70＝第 71 章 … 74＝第 75 章 ---------- */
const NEW34={};CH13.forEach(c=>{const L=(X.EV33||{})[c];if(L)NEW34[c-1]=L.slice()});
window.ST34={NEW:NEW34};
const ENDCH34=[74];
const FR34E={70:'donkey71',71:'rhino72',72:'cheetah73',73:'parrot74',74:'goat75'};
// [朋友, 姿勢, 耳朵, 手上拿的]（B33 第 2 版的姿勢；沒寫的用 FR34E 站著）
const POSE34={'70:0':['donkey71','talk','half'],'70:1':['donkey71','sit','half'],'70:2':['donkey71','talk','half'],'70:3':['donkey71','happy','up'],
 '71:0':['rhino72','sad'],'71:1':['rhino72','talk'],'71:2':['rhino72','hold','','block'],'71:3':['rhino72','happy'],
 '72:0':['cheetah73','sad'],'72:1':['cheetah73','sad'],'72:2':['cheetah73','happy'],'72:3':['cheetah73','hold','','bag'],
 '73:0':['parrot74','talk'],'73:1':['owl_teacher'],'73:2':['parrot74','hold','','pot'],'73:3':['parrot74','happy'],
 '74:0':['donkey71','wave','up'],'74:1':['goat75','hold'],'74:2':['owl_teacher'],'74:3':['goat75','happy']};
const SCN34E={70:['door71','class71','yard71','class71'],71:['calm72','calm72','castle72','castle72'],72:['field73','finish73','finish73','finish73'],73:['shelf74b','shelf74b','pot74','shop74'],74:['booth75','nook75','fair75','stage75']};
const BLUE='<svg viewBox="0 0 100 100"><ellipse cx="50" cy="90" rx="38" ry="5" fill="#3A2A5A" opacity=".16"/><rect x="12" y="30" width="76" height="58" rx="10" fill="#4A8FD6"/><rect x="12" y="24" width="76" height="52" rx="10" fill="#7FBCF5"/><rect x="20" y="30" width="28" height="10" rx="5" fill="#fff" opacity=".5"/></svg>';
const SAND='<svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="36" ry="5" fill="#3A2A5A" opacity=".16"/><path d="M18 46 Q50 28 82 46 Q90 66 80 82 Q50 92 20 82 Q10 66 18 46Z" fill="#7FD07A"/><path d="M18 46 Q50 60 82 46" stroke="#fff" stroke-width="4" stroke-dasharray="6 6" fill="none"/><path d="M50 58 l3.6 7.6 8.4 1 -6.2 5.6 1.7 8.2 -7.5 -4.1 -7.5 4.1 1.7 -8.2 -6.2 -5.6 8.4 -1Z" fill="#FFE27A"/></svg>';
const POTB='<svg viewBox="0 0 100 100"><ellipse cx="50" cy="90" rx="42" ry="5" fill="#3A2A5A" opacity=".16"/><path d="M10 88 L18 62 L38 70 L34 88Z" fill="#F0905A"/><path d="M62 88 L58 68 L80 58 L90 88Z" fill="#E07A46"/><path d="M34 88 Q38 72 52 72 Q64 74 66 88Z" fill="#8A5A3A"/><path d="M50 74 Q46 58 34 50" stroke="#5FB85A" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(30 46)">'+[0,72,144,216,288].map(a=>`<circle cx="0" cy="-9" r="6.6" fill="#FFD24D" transform="rotate(${a})"/>`).join('')+'<circle r="6" fill="#F0953A"/></g></svg>';
const PROP34=(c,j)=>{const ic=e=>hasIA(e)?ICONART[e]:'';try{if(j===3)return pieceSVG(c-69,true);
 return ({'70:1':()=>ic('🖍️'),'70:2':()=>ic('🛍️'),'71:0':()=>BLUE,'71:2':()=>BLUE,'72:0':()=>SAND,'72:2':()=>ic('👏'),'73:0':()=>POTB,'73:2':()=>ic('🪴'),'74:0':()=>ic('💌'),'74:1':()=>ic('📚'),'74:2':()=>ic('🩹')}[c+':'+j]||(()=>''))()}catch(e){return ''}};
const syncBG=k=>{try{const f=CHBG[k];return f?`<svg class="bg st34bg" viewBox="${k==='shelf74b'?-94:0} 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f(800,450)}</svg>`:''}catch(e){return ''}};
function scene34(c,j,P){const base=P?((P[1]&&P[1].scene)?P[1]:P.find(p=>p&&p.scene)):null;const sc=base&&base.scene?base.scene.cloneNode(true):null;if(!sc)return null;
 const a=sc.querySelector('.actors');if(!a)return sc;const p=POSE34[c+':'+j]||[FR34E[c]];const b=p[0]?figS(p[0],p[1]||'stand',p[2]||'up',p[3]):'';
 a.innerHTML=princess(S.look)+(b?`<span class="bob st27fr">${b}</span>`:'');sc.querySelectorAll(':scope>.st19comp,:scope>.st27prop').forEach(x=>x.remove());
 try{const bg=syncBG((SCN34E[c]||[])[j]);if(bg){const old=sc.querySelector(':scope>svg.bg');const t=document.createElement('div');t.innerHTML=bg;const nb=t.firstElementChild;if(old){nb.setAttribute('class',old.getAttribute('class')||'bg');old.replaceWith(nb)}}}catch(e){}
 const ps=PROP34(c,j);if(ps){const q=document.createElement('span');q.className='st27prop';q.setAttribute('aria-hidden','true');q.innerHTML=ps;sc.appendChild(q)}return sc}
function fix34(c,list,P){const TT=NEW34[c];if(!TT||!list)return list;list.forEach(p=>{if(!p||typeof p.t!=='string')return;const j=TT.indexOf(p.t);if(j<0||p.__s34)return;try{const s=scene34(c,j,P);if(s){p.scene=s;p.__s34=1}}catch(e){console.log('st34 scene',e)}});return list}
const PASS34E={c:-1};
function hook34(){const ST26=window.ST26;if(!ST26||ST26.__s34)return false;ST26.__s34=1;
 Object.assign(ST26.NEW||(ST26.NEW={}),NEW34);const _plan=ST26.plan,_list=ST26.list,_av=ST26.avatar;
 ST26.plan=function(r,P){Object.assign(ST26.NEW,NEW34);const q=_plan?_plan.apply(this,arguments):r;try{if(q&&NEW34[q.c])(q.segs||[]).forEach(s=>fix34(q.c,s.pages,P))}catch(e){console.log('st34 plan',e)}return q};
 ST26.list=function(mode,c,K,pl,P,arg){Object.assign(ST26.NEW,NEW34);
  if(mode==='st34end'){const TT=NEW34[c];if(!TT)return null;const e={i:'st34',t:TT[3],say:[TT[3]],scene:null,scroll:null,names:null,part:'end34'};fix34(c,[e],P);
   return {list:[e],endLabel:'看季完結',onEnd:()=>{PASS34E.c=c;go('chend')}}}
  const o=_list?_list.apply(this,arguments):null;try{if(o&&o.list&&NEW34[c])fix34(c,o.list,P)}catch(e){console.log('st34 list',e)}return o};
 ST26.avatar=function(t){t=String(t||'');const m=/^([^，。！？：「」]{1,12}?)說：/.exec(t);const k=m&&FRIEND13[m[1]];
  if(k&&inS13(S.ch)){try{if(typeof AN!=='undefined'&&Object.prototype.hasOwnProperty.call(AN,k))return {h:animal(k),n:m[1]}}catch(e){}}
  return _av?_av.apply(this,arguments):null};
 return true}
if(!hook34())setTimeout(hook34,0);
const ON34=()=>{try{return !V2.st19off}catch(e){return true}};
setTimeout(()=>{try{const _show=show;show=function(name,arg){
 try{if(name==='chend'&&ENDCH34.includes(S.ch)&&ON34()&&!S.pmode&&!(window.TH93&&TH93.TH&&TH93.TH.big)){if(PASS34E.c===S.ch){PASS34E.c=-1}else return _show.call(this,'story19',{mode:'st34end',c:S.ch})}}catch(e){console.log('st34 end',e)}
 return _show.apply(this,arguments)}}catch(e){console.log('st34 show',e)}},0);
/* 開場故事：每一頁照文字配場景（四頁＋王子火花那一頁） */
/* 第 65 章故事頁：大舞台上跳舞的三位小朋友，跟站在前面的人碰到時一起往旁邊挪一點；挪不開的（手機橫放）碰到的那位先收起來 */
function stage65(sc){if(!sc||sc.__p65)return;const bg=sc.querySelector(':scope>svg.bg')||sc.querySelector(':scope>svg'),a=sc.querySelector('.actors');if(!bg||!a)return;const F=sc.getBoundingClientRect();if(!F.width)return;const K=new Set();
 bg.querySelectorAll('.blink,.a31xhd').forEach(b=>{if(b.closest('defs'))return;let e=b.parentNode,t=null;while(e&&e!==bg&&e.nodeType===1&&e.tagName.toLowerCase()==='g'){const r=e.getBoundingClientRect();if(r.width>F.width*.22||r.height>F.height*.3)break;if(/^\s*translate\(/.test(e.getAttribute('transform')||''))t=e;e=e.parentNode}if(t)K.add(t)});
 const kids=[...K].filter(t=>{const r=t.getBoundingClientRect();return r.width>6&&r.bottom<F.top+F.height*.72});if(!kids.length)return;sc.__p65=1;const m0=kids.map(t=>t.getAttribute('transform'));
 const run=()=>{if(!sc.isConnected)return;kids.forEach((t,i)=>{t.setAttribute('transform',m0[i]);t.style.opacity=''});const S0=sc.getBoundingClientRect();
  const bx=[...a.children,...sc.querySelectorAll(':scope>.st27prop,:scope>.st19comp')].map(x=>{const i=x.tagName.toLowerCase()==='svg'?x:x.querySelector('svg');if(!i)return null;const v=i.getBoundingClientRect();if(v.width<=4)return null;
   // 圖框上面常常有空白：量看得到的零件，才知道頭在哪裡
   let l=1e9,q=-1e9,t=1e9;i.querySelectorAll('path,circle,ellipse,rect').forEach(p=>{if(p.closest('defs,clipPath,mask'))return;const cs=getComputedStyle(p);if(cs.display==='none'||cs.visibility==='hidden')return;const g=p.closest('[style*="opacity:0"],[style*="display:none"]');if(g)return;const u=p.getBoundingClientRect();if(u.width<v.width*.04||u.height<v.height*.012||u.width>v.width*1.02)return;l=Math.min(l,u.left);q=Math.max(q,u.right);t=Math.min(t,u.top)});if(t>1e8)return null;
   return {l:Math.max(v.left,l)+v.width*.06,r:Math.min(v.right,q)-v.width*.06,t:Math.max(v.top,t),b:v.bottom}}).filter(Boolean);
  const R=kids.map(t=>t.getBoundingClientRect()),gap=3,hit=(r,d)=>bx.some(q=>r.left+d+r.width*.08-gap<q.r&&r.right+d-r.width*.08+gap>q.l&&r.top<q.b&&r.bottom-r.height*.07>q.t);if(!R.some(r=>hit(r,0)))return;
  const mx=S0.width*.15;let dx=null;for(let d=2;d<=mx&&dx==null;d+=2)for(const s of [d,-d])if(!R.some(r=>hit(r,s)||r.left+s<S0.left+4||r.right+s>S0.right-4)){dx=s;break}
  if(dx!=null){const z=(bg.getScreenCTM()||{a:1}).a||1;kids.forEach((t,i)=>{t.setAttribute('transform',m0[i].replace(/translate\(\s*(-?[\d.]+)/,(q,x)=>'translate('+(+x+dx/z).toFixed(1)))})}
  else kids.forEach((t,i)=>{if(hit(R[i],0))t.style.opacity=0})};
 [140,440,1020,2220].forEach(t=>setTimeout(()=>{try{run()}catch(e){console.log('st65',e)}},t))}
try{const _f=window.__s33fit;if(typeof _f==='function')window.__s33fit=sc=>{const r=_f(sc);try{const c=ST65.c;if(c===64)setTimeout(()=>stage65(sc),60)}catch(e){console.log('st65',e)}return r}}catch(e){console.log('st65',e)}
const ST65={c:-1};try{const _s=SCREENS.story19;if(typeof _s==='function')SCREENS.story19=function(q){ST65.c=q&&q.c!=null?+q.c:(+S.ch||0);return _s.apply(this,arguments)}}catch(e){}
