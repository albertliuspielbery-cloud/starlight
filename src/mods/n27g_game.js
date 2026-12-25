/* ================= 2.7 獎品修正、房間家具、寵物玩具、浴室梳頭髮（n27g_game.js）—— 2026-12-04 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 1. 隨機獎品每章限量：第一次玩那一章，衣服禮物（選禮物、禮物盒、氣球、轉盤）最多 2 件、房間驚喜 1、寵物禮物 1；重玩那一章再多 1 件衣服禮物。
 *    包 rwAvail／wearShow／REWARD.room（不改 base）。存檔 V2.rwq27={章:{g,r,p}}，舊存檔沒有就從 0 算。
 * 2. 小豬大目標（20 顆以上的房間東西）不會被房間驚喜抽到；piggy5 衣服不進隨機池。
 * 3. 王子版隨機池補標到 30 件。
 * 4. 大獎卡：第 42、45 章說出禮物名字；第 48 章補「海獺玩偶」（房間玩具，完成第 48 章補發）；第 15 章「星光女王禮服」改名「天空女王禮服」（公主版）。
 * 5. 房間家具：牆、床、地毯、檯燈、窗簾各加到第九季（RMPRIZE，完成那一章補發）。
 * 6. 寵物玩具加 4 樣（PTOYS）。
 * 7. 浴室開始卡多「梳頭髮」（公主：梳頭髮、綁頭髮；王子：梳頭髮）。
 * 新台詞 lines/G27.tsv（G27_），沒錄音前只出字幕。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
const T27=window.__T27=Object.assign(window.__T27||{},{
 "rw_otter":"得到海獺玩偶了！","rw_sky":"得到天空女王禮服和大星星權杖了！","n_sky":"天空女王禮服","n_otter":"海獺玩偶"
});
let UID=0;const uid=p=>(p||'g7')+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
window.__g27uid=uid;
const sv2=()=>{try{save2()}catch(e){}};
const BOY=()=>{try{return !!ISBOY}catch(e){return window.HERO==='prince'}};

/* ---------- 1. 隨機獎品每章限量 ---------- */
const QG=2,QG_RE=1,QR=1,QP=1;
const qKey=()=>String((S.ch|0)+1);
const qGet=()=>{if(!V2.rwq27||typeof V2.rwq27!=='object')V2.rwq27={};const k=qKey();if(!V2.rwq27[k])V2.rwq27[k]={g:0,r:0,p:0};return V2.rwq27[k]};
const isReplay=()=>{try{return !S.pmode&&S.screen==='stage'&&typeof S.prog==='number'&&S.level<S.prog}catch(e){return false}};
const gCap=()=>QG+(isReplay()?QG_RE:0);
const qOK=t=>{try{const q=qGet();if(t==='pick'||t==='box')return q.g<gCap();if(t==='room')return q.r<QR;if(t==='petgift')return q.p<QP;return true}catch(e){return true}};
window.__g27q={get:qGet,ok:qOK,cap:gCap,replay:isReplay};
{const _ra=rwAvail;rwAvail=function(t){if(!qOK(t))return false;return _ra.apply(this,arguments)}}
{const _ws=wearShow;wearShow=function(card,it,finish,msg){try{if(it&&(it.reward||it.box||it.petgift)&&!it.chapter&&!it.__g27c){const q=qGet();if(it.petgift)q.p++;else q.g++;sv2()}}catch(e){}return _ws.apply(this,arguments)}}
{const _rr=REWARD.room;REWARD.room=function(card,finish){try{if(roomLeft().length){qGet().r++;sv2()}}catch(e){}return _rr.apply(this,arguments)}}

/* ---------- 2. 小豬大目標不進隨機池 ---------- */
{const _rl=roomLeft;roomLeft=function(){const L=_rl.apply(this,arguments);try{return L.filter(([k,v])=>{const it=(ROOMITEMS[k]||[]).find(x=>x[0]===v);return !(it&&it[2]>=20)})}catch(e){return L}}}
try{ITEMS.forEach(i=>{if(i.piggy5||i.price>=20){delete i.reward;delete i.box}})}catch(e){}

/* ---------- 3. 王子版隨機池 ---------- */
if(BOY()){try{
 const RW=['b_sailor','b_chef','b_doctor','b_soccer','b_rain','b_cap','b_chefhat','b_beanie','b_ball','b_car'];
 const BX=['b_suit','b_police','b_cowboy','b_helmet','b_safari','b_pack','b_boot'];
 RW.forEach(id=>{const it=ITEM[id];if(it&&!it.chapter&&!it.piggy5)it.reward=1});
 BX.forEach(id=>{const it=ITEM[id];if(it&&!it.chapter&&!it.piggy5)it.box=1});
}catch(e){console.log('g27 boy pool',e)}}

/* ---------- 4. 大獎卡 ---------- */
// 第 15 章禮服改名（公主版；第 10 章那件還是「星光女王禮服」）
try{if(!BOY()&&ITEM.skyqueen){ITEM.skyqueen.name=T27.n_sky;const C=CHAPTERS[14];if(C&&C.outfit&&C.outfit[0]==='skyqueen')C.outfitName=T27.n_sky+'和'+((ITEM.starscepter||{}).name||'大星星權杖')}}catch(e){console.log('g27 sky',e)}
// 第 48 章：海獺玩偶（房間玩具）
const OTTER=()=>{const g=uid('ot'),h=uid('oh');return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#C89466"/><stop offset="1" stop-color="#8E5E3A"/></radialGradient><radialGradient id="${h}" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#FFF6EA"/><stop offset="1" stop-color="#F2DCC2"/></radialGradient></defs>
 <ellipse cx="50" cy="93" rx="30" ry="5" fill="#000" opacity=".12"/>
 <ellipse cx="50" cy="68" rx="27" ry="24" fill="url(#${g})"/><ellipse cx="50" cy="72" rx="17" ry="16" fill="url(#${h})"/>
 <ellipse cx="32" cy="88" rx="10" ry="6" fill="#8E5E3A"/><ellipse cx="68" cy="88" rx="10" ry="6" fill="#8E5E3A"/>
 <circle cx="50" cy="36" r="23" fill="url(#${g})"/><circle cx="30" cy="20" r="6" fill="#8E5E3A"/><circle cx="70" cy="20" r="6" fill="#8E5E3A"/><circle cx="30" cy="20" r="3" fill="#D8A880"/><circle cx="70" cy="20" r="3" fill="#D8A880"/>
 <ellipse cx="50" cy="44" rx="15" ry="11" fill="url(#${h})"/>
 <circle cx="41" cy="33" r="3.4" fill="#2A1A10"/><circle cx="59" cy="33" r="3.4" fill="#2A1A10"/><circle cx="42.2" cy="31.8" r="1.2" fill="#fff"/><circle cx="60.2" cy="31.8" r="1.2" fill="#fff"/>
 <ellipse cx="50" cy="40" rx="4.4" ry="3" fill="#4A2A1A"/><ellipse cx="49" cy="39" rx="1.4" ry=".8" fill="#fff" opacity=".8"/>
 <path d="M45 46 Q50 50 55 46" stroke="#7A4A2A" stroke-width="1.8" fill="none" stroke-linecap="round"/>
 <ellipse cx="35" cy="43" rx="4.5" ry="3" fill="#FF9FB8" opacity=".7"/><ellipse cx="65" cy="43" rx="4.5" ry="3" fill="#FF9FB8" opacity=".7"/>
 <path d="M38 62 Q50 54 62 62 L58 74 Q50 78 42 74Z" fill="#FFB3C8"/><path d="M42 64 L46 72 M50 61 V74 M58 64 L54 72" stroke="#FF8FB0" stroke-width="1.6" stroke-linecap="round"/>
 <ellipse cx="36" cy="64" rx="7" ry="5" fill="#8E5E3A" transform="rotate(-30 36 64)"/><ellipse cx="64" cy="64" rx="7" ry="5" fill="#8E5E3A" transform="rotate(30 64 64)"/>
 <ellipse cx="40" cy="24" rx="6" ry="3" fill="#fff" opacity=".35" transform="rotate(-25 40 24)"/>
 <path d="M73 76 Q90 72 88 58" stroke="#8E5E3A" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`};
window.__g27otter=OTTER;
try{if(ROOMITEMS.toy&&!ROOMITEMS.toy.some(x=>x[0]==='g27otter')){RMPRIZE.push(['toy','g27otter',T27.n_otter,48]);ROOMITEMS.toy.push(['g27otter',T27.n_otter,999])}}catch(e){console.log('g27 otter',e)}
{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{if(R&&roomGet('toy')==='g27otter')R.toy=OTTER()}catch(e){}return R}}
// 第 42、45、48 章：大獎卡原本只寫「好棒！」→ 說出禮物名字
const PRZ={41:['小書架',()=>{try{return (window.A7&&A7.TOY&&A7.TOY.shelf42)||''}catch(e){return ''}}],44:['我的畫',()=>''],47:[T27.n_otter,OTTER]};
let FIX=null;
{const _rc=REWARD.chapter;REWARD.chapter=function(card,finish){FIX=PRZ[S.ch]?{n:PRZ[S.ch][0],pic:PRZ[S.ch][1],card}:null;return _rc.apply(this,arguments)}}
{const _say=say;say=function(parts,opt){try{if(FIX&&Array.isArray(parts)&&parts[0]==='好棒！'&&parts[1]==='還有十顆寶石！'&&FIX.card&&FIX.card.isConnected){
  const f=FIX;FIX=null;const h=f.card.querySelector('h2');if(h&&h.textContent==='好棒！')h.textContent=`得到${f.n}！`;
  try{const ps=f.card.querySelector('.petshow');const p=f.pic();if(ps&&p&&!ps.querySelector('.g27prz')){const sp=document.createElement('span');sp.className='g27prz bob';sp.innerHTML=p;ps.appendChild(sp)}}catch(e){}
  if(S.ch===47){try{if(!S.roomOwned.includes('toy:g27otter')){S.roomOwned.push('toy:g27otter');V2[RNK()]=(V2[RNK()]||[]).concat([T27.n_otter]);save2();saveP()}}catch(e){}}
  parts=[`得到${f.n}了！`].concat(parts.slice(1))}}catch(e){console.log('g27 prz',e)}return _say.call(this,parts,opt)}}
{const st=document.createElement('style');st.textContent=`.petshow .g27prz{display:inline-block;width:clamp(70px,16vw,120px);vertical-align:bottom}.petshow .g27prz svg{width:100%;height:auto;display:block}`;document.head.appendChild(st)}

/* ---------- 6. 英文動一動：主角 8 個新動作（只動關節：手臂、頭、身體輕晃；不放大縮小整個角色） ---------- */
try{if(window.RIG&&RIG.ok&&RIG.MV){
 const R=(a,b)=>`translate(${a}px,${b}px)`;
 const LITE=['root','uaL','uaR','faL','faR','propL','propR','head','fx'];
 const MV={
  g27swim:{dur:1.6,key:25,p:{uaR:{0:-20,25:-165,50:-90,75:10,100:-20},faR:{0:0,25:-10,50:20,75:30,100:0},uaL:{0:90,25:-10,50:20,75:165,100:90},faL:{0:-20,25:-30,50:-10,75:10,100:-20},
   tor:{0:0,25:-5,50:0,75:5,100:0},head:{0:0,25:-6,50:0,75:6,100:0},root:{0:R(0,0),50:R(0,-2),100:R(0,0)}}},
  g27flap:{dur:1.0,key:25,p:{uaL:{0:30,25:115,50:30,75:115,100:30},uaR:{0:-30,25:-115,50:-30,75:-115,100:-30},faL:{0:10,25:-15,50:10,75:-15,100:10},faR:{0:-10,25:15,50:-10,75:15,100:-10},
   root:{0:R(0,0),25:R(0,-4),50:R(0,0),75:R(0,-4),100:R(0,0)}}},
  g27brush:{dur:1.4,key:30,p:{uaR:{0:0,15:-18,85:-18,100:0},faR:{0:0,15:-150,30:-135,45:-150,60:-135,75:-150,85:-150,100:0},head:{0:0,15:-4,85:-4,100:0}}},
  g27wash:{dur:1.4,key:30,p:{uaL:{0:0,15:22,85:22,100:0},uaR:{0:0,15:-22,85:-22,100:0},faL:{0:0,15:-95,30:-80,45:-95,60:-80,75:-95,85:-95,100:0},faR:{0:0,15:95,30:80,45:95,60:80,75:95,85:95,100:0},
   tor:{0:0,30:2,60:-2,100:0}}},
  g27nod:{dur:1.2,key:25,p:{head:{0:R(0,0),20:R(0,4),40:R(0,0),60:R(0,4),80:R(0,0),100:R(0,0)},tor:{0:0,20:1,40:0,60:1,80:0,100:0}}},
  g27shake:{dur:1.2,key:20,p:{head:{0:0,15:-9,35:9,55:-9,75:9,90:0,100:0}}},
  g27drive:{dur:1.6,key:30,p:{uaL:{0:0,15:25,85:25,100:0},uaR:{0:0,15:-25,85:-25,100:0},faL:{0:0,15:-75,35:-60,60:-90,85:-75,100:0},faR:{0:0,15:75,35:90,60:60,85:75,100:0},
   tor:{0:0,35:-4,60:4,85:0,100:0},head:{0:0,35:-4,60:4,85:0,100:0}}},
  g27hug:{dur:1.6,key:40,p:{uaL:{0:0,20:35,80:35,100:0},uaR:{0:0,20:-35,80:-35,100:0},faL:{0:0,20:-115,80:-115,100:0},faR:{0:0,20:115,80:115,100:0},
   tor:{0:0,35:-4,55:4,75:-2,100:0},head:{0:0,35:-5,55:5,75:-2,100:0}}}};
 const f2=n=>+(+n).toFixed(2);
 const val=(kf,t)=>{const ks=Object.keys(kf).map(Number).sort((a,b)=>a-b);if(!ks.length)return 0;const g=v=>typeof v==='number'?v:0;if(t<=ks[0])return g(kf[ks[0]]);for(let i=1;i<ks.length;i++)if(t<=ks[i]){const a=ks[i-1],b=ks[i],va=g(kf[a]),vb=g(kf[b]);return va+(vb-va)*(t-a)/(b-a)}return g(kf[ks[ks.length-1]])};
 for(const M of Object.values(MV)){M.lite=LITE;for(const Sd of ['L','R']){const ua=M.p['ua'+Sd]||{},fa=M.p['fa'+Sd]||{};const ts=[...new Set([...Object.keys(ua),...Object.keys(fa)].map(Number))].sort((a,b)=>a-b);
  if(!ts.length)continue;const kf={};ts.forEach(t=>{kf[t]=f2(-.85*(val(ua,t)+val(fa,t)))});if(Object.values(kf).some(v=>Math.abs(v)>1))M.p['prop'+Sd]=kf}}
 const tf=v=>typeof v==='number'?`rotate(${v}deg)`:v;let o='';
 for(const [id,M] of Object.entries(MV)){if(RIG.MV[id])continue;RIG.MV[id]=M;
  for(const p of Object.keys(M.p)){const kf=M.p[p],name=`rj_${id}_${p}`;
   o+=`@keyframes ${name}{${Object.entries(kf).map(([t,v])=>`${t}%{transform:${tf(v)}}`).join('')}}\n.rj.rjm-${id} .rj-${p}{animation:${name} ${M.dur}s ease-in-out infinite}\n.rj.rjm-${id}.rj-once .rj-${p}{animation-iteration-count:1}\n`;
   if(!M.lite.includes(p))o+=`.rj.rj-lite.rjm-${id} .rj-${p}{animation:none}\n`;
   const ks=Object.keys(kf).map(Number).sort((a,b)=>a-b);let kk=ks.find(x=>x>=M.key);if(kk==null)kk=ks[ks.length-1];
   o+=`.rj.rj-rm.rjm-${id} .rj-${p}{animation:none!important;transform:${tf(kf[kk])}}\n`}}
 const st=document.createElement('style');st.id='g27mv';st.textContent=o;document.head.appendChild(st);
 const _play=RIG.play;RIG.play=function(svg,mv,opt){if(typeof mv==='string'&&mv.slice(0,3)==='g27'){const o2=Object.assign({},opt||{});o2.nofit=true;return _play.call(this,svg,mv,o2)}return _play.apply(this,arguments)};
 Object.assign(T27,{ea_swim:'游泳',ea_flap:'拍拍翅膀',ea_brush:'刷牙',ea_wash:'洗手',ea_nod:'點點頭',ea_shake:'搖搖頭',ea_drive:'開車',ea_hug:'抱一抱'});
}}catch(e){console.log('g27 rig',e)}

/* ---------- 7. 寵物玩具加 4 樣（完成第 20、30、34、51 章，舊存檔自動補發） ---------- */
try{if(typeof PTOYS!=='undefined'&&typeof PTART!=='undefined'){
 const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
 const PT={
  g27ball:()=>{const u=uid('pb');return `<svg viewBox="0 0 60 60"><defs>${rg(u,'#FFFFFF','#E8E0F8')}<clipPath id="${u}c"><circle cx="30" cy="32" r="20"/></clipPath></defs><circle cx="30" cy="32" r="20" fill="url(#${u})"/><g clip-path="url(#${u}c)">${['#FF6F91','#FFB84D','#FFE07A','#6FE3A8','#7FB8FF','#B99CFF'].map((c,i)=>`<rect x="${10+i*6.7}" y="10" width="6.8" height="44" fill="${c}" opacity=".9"/>`).join('')}</g><ellipse cx="23" cy="24" rx="6" ry="4" fill="#fff" opacity=".65" transform="rotate(-30 23 24)"/></svg>`},
  g27sled:()=>{const u=uid('ps');return `<svg viewBox="0 0 60 60"><defs>${lg(u,'#FF8FA8','#E8506E')}</defs><path d="M8 46 H48 Q56 46 56 38" stroke="#8A94A8" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M14 40 V46 M40 40 V46" stroke="#8A94A8" stroke-width="3"/><rect x="10" y="28" width="38" height="12" rx="5" fill="url(#${u})"/><path d="M14 28 Q14 18 22 18 H26" stroke="#E8506E" stroke-width="3.4" fill="none" stroke-linecap="round"/><rect x="16" y="31" width="26" height="3" rx="1.5" fill="#fff" opacity=".6"/></svg>`},
  g27xylo:()=>{const C=['#FF6F91','#FFB84D','#FFE07A','#6FE3A8','#7FB8FF','#B99CFF'];return `<svg viewBox="0 0 60 60"><path d="M6 24 L54 30 M6 46 L54 40" stroke="#C99A6A" stroke-width="3.4" stroke-linecap="round"/>${C.map((c,i)=>{const x=10+i*7.6,h=26-i*2.2;return `<rect x="${x}" y="${35-h/2}" width="6.2" height="${h}" rx="2.4" fill="${c}"/><circle cx="${x+3.1}" cy="${35-h/2+3}" r="1" fill="#fff" opacity=".8"/>`}).join('')}<path d="M44 8 L34 20" stroke="#C99A6A" stroke-width="2.6" stroke-linecap="round"/><circle cx="33" cy="21" r="3.4" fill="#FF8FC8"/></svg>`},
  g27kite:()=>{const u=uid('pk');return `<svg viewBox="0 0 60 60"><defs>${lg(u,'#7FD8FF','#4A9AE8',1,1)}</defs><path d="M30 4 L48 22 L30 44 L12 22Z" fill="url(#${u})"/><path d="M30 4 L30 44 M12 22 H48" stroke="#fff" stroke-width="1.6" opacity=".8"/><path d="M30 4 L48 22 L30 22Z" fill="#FFE07A" opacity=".85"/><path d="M30 44 Q24 50 30 54 Q36 58 30 60" stroke="#FF8FC8" stroke-width="1.8" fill="none"/><path d="M27 50 l-4 -2 l1 4Z M33 55 l4 -2 l-1 4Z" fill="#FF6F91"/></svg>`}};
 const NEW=[['g27ball','彩虹小球',20,'小球滾過來，滾過去，追追追！'],['g27sled','小雪橇',30,'坐上小雪橇，咻～滑下來囉！'],['g27xylo','小木琴',34,'叮叮咚咚，敲出好聽的歌！'],['g27kite','小風箏',51,'風箏飛高高，飛到雲上面！']];
 NEW.forEach(t=>{if(!PTOYS.some(x=>x[0]===t[0]))PTOYS.push(t);try{Object.defineProperty(PTART,t[0],{configurable:true,enumerable:true,get:PT[t[0]]})}catch(e){PTART[t[0]]=PT[t[0]]()}});
 NEW.forEach(([id,n,c,l])=>{T27['pt_'+id]=l;T27['ptn_'+id]=`寵物有新玩具：${n}！`;T27['ptl_'+id]=`完成第${CHN(c-1)}章，就可以得到${n}喔！`});
 const st=document.createElement('style');st.textContent=`.pt-g27ball{animation:g27roll 1.2s ease-in-out 2}.pt-g27kite{animation:g27kite 1.3s ease-in-out 2}@keyframes g27roll{0%,100%{transform:translateX(0) rotate(0)}50%{transform:translateX(40px) rotate(180deg)}}@keyframes g27kite{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-14px) rotate(6deg)}}@media (prefers-reduced-motion:reduce){.pt-g27ball,.pt-g27kite{animation:none}}body.lite .pt-g27ball,body.lite .pt-g27kite{animation:none}`;document.head.appendChild(st);
 window.__g27pt=PT;
}}catch(e){console.log('g27 ptoys',e)}

/* ---------- 8. 房間家具：牆、床、地毯、檯燈、窗簾各加 5 樣（第 31～55 章，每季一樣；完成那一章就有，舊存檔進房間時補發） ---------- */
const FURN=[
 ['wall','g27crayon','蠟筆塗鴉牆',32],['wall','g27leaf','樹葉森林牆',37],['wall','g27book','小書本壁紙',42],['wall','g27wave','海浪條紋牆',48],['wall','g27globe','小地球壁紙',53],
 ['bed','g27party','派對氣球床',34],['bed','g27tent','露營帳篷床',40],['bed','g27paint','調色盤小床',45],['bed','g27fire','消防車小床',46],['bed','g27tree','大樹葉子床',55],
 ['rug','g27coin','金幣圓地毯',31],['rug','g27grass','小草地地毯',36],['rug','g27metro','捷運路線地毯',41],['rug','g27star','星星地毯',47],['rug','g27ocean','海洋地毯',51],
 ['lamp','g27cupcake','杯子蛋糕燈',33],['lamp','g27cloud','雨滴雲朵燈',39],['lamp','g27tooth','牙齒小夜燈',43],['lamp','g27helmet','安全帽小燈',49],['lamp','g27cactus','仙人掌小燈',54],
 ['curtain','g27stripe','市集條紋窗簾',35],['curtain','g27fish','小魚窗簾',38],['curtain','g27art','彩色畫布窗簾',44],['curtain','g27check','格子窗簾',50],['curtain','g27season','四季葉子窗簾',52]];
window.__g27furn=FURN;
try{FURN.forEach(([k,v,n,c])=>{if(!ROOMITEMS[k]||ROOMITEMS[k].some(x=>x[0]===v))return;RMPRIZE.push([k,v,n,c]);ROOMITEMS[k].push([v,n,999]);T27['rmn_'+v]=`房間多了${n}，快去佈置看看！`;T27['rml_'+v]=`完成第${CHN(c-1)}章，就可以得到${n}喔！`})}catch(e){console.log('g27 furn',e)}
const starP=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return d+'Z'};
const C6=['#FF8FB0','#FFC24D','#FFE27A','#7FD8A8','#7FB8FF','#B99CFF'];
// 牆（800×290 的牆面）
const WALL={
 g27crayon:()=>{let d=`<rect width="800" height="290" fill="#FFF8EC"/>`;for(let i=0;i<14;i++){const x=(i*61)%800,y=20+(i*47)%230,c=C6[i%6];d+=`<path d="M${x} ${y} q20 -14 40 0 t40 0" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`}for(let i=0;i<10;i++)d+=`<circle cx="${(i*83+40)%800}" cy="${(i*59+30)%260}" r="6" fill="${C6[(i+2)%6]}" opacity=".6"/>`;return d},
 g27leaf:()=>{let d=`<rect width="800" height="290" fill="#E6F6E0"/>`;for(let i=0;i<26;i++){const x=(i*67)%800,y=(i*43)%270,r=(i*37)%360;d+=`<path d="M${x} ${y} q10 -16 22 -4 q-6 16 -22 4z" fill="${i%2?'#9AD88A':'#B8E8A8'}" transform="rotate(${r} ${x} ${y})"/>`}return d},
 g27book:()=>{let d=`<rect width="800" height="290" fill="#FFF3E0"/>`;for(let i=0;i<20;i++){const x=(i*89)%780+10,y=(i*53)%250+10,c=C6[i%6];d+=`<rect x="${x}" y="${y}" width="22" height="28" rx="3" fill="${c}" opacity=".75"/><rect x="${x+4}" y="${y+6}" width="14" height="4" rx="2" fill="#fff" opacity=".8"/>`}return d},
 g27wave:()=>{let d=`<rect width="800" height="290" fill="#E4F6FF"/>`;for(let y=20;y<290;y+=48)d+=`<path d="M0 ${y} ${Array.from({length:20},(_,i)=>`q20 ${i%2?14:-14} 40 0`).join(' ')}" stroke="#9FD8F5" stroke-width="10" fill="none"/>`;return d},
 g27globe:()=>{let d=`<rect width="800" height="290" fill="#E8F0FF"/>`;for(let i=0;i<12;i++){const x=(i*137+60)%800,y=(i*71+40)%250;d+=`<circle cx="${x}" cy="${y}" r="16" fill="#8FD0F5"/><path d="M${x-8} ${y-6} q6 -6 10 0 q-2 8 -10 6z M${x+2} ${y+4} q8 -2 10 6 q-8 4 -10 -6z" fill="#8FD88A"/><circle cx="${x-5}" cy="${y-7}" r="3" fill="#fff" opacity=".6"/>`}for(let i=0;i<16;i++)d+=`<path d="${starP((i*97+20)%800,(i*41+10)%270,5)}" fill="#FFE27A" opacity=".8"/>`;return d}};
// 床（蓋在原本小床的位置 x 26～234、y 160～304）
const bed=(main,sheet,deco,head)=>`<rect x="26" y="168" width="22" height="136" rx="9" fill="${head||'#C99A6A'}"/><rect x="210" y="196" width="22" height="108" rx="9" fill="${head||'#C99A6A'}"/><rect x="30" y="198" width="200" height="94" rx="16" fill="${main}"/><rect x="40" y="184" width="72" height="38" rx="17" fill="${sheet}"/><path d="M120 206 H226 V280 Q170 292 120 280Z" fill="${sheet}" opacity=".55"/>${deco}<ellipse cx="70" cy="192" rx="18" ry="5" fill="#fff" opacity=".5"/>`;
const BED={
 g27party:()=>bed('#FFB3D0','#FFF6FA',[[150,150,'#FF6F91'],[176,134,'#7FB8FF'],[200,152,'#FFE27A']].map(([x,y,c])=>`<path d="M${x} ${y+26} Q${x-4} ${y+46} ${x} ${y+60}" stroke="#fff" stroke-width="1.6" fill="none"/><ellipse cx="${x}" cy="${y}" rx="13" ry="16" fill="${c}"/><ellipse cx="${x-4}" cy="${y-6}" rx="3" ry="5" fill="#fff" opacity=".6"/>`).join('')+[140,170,200].map((x,i)=>`<circle cx="${x}" cy="${246+i%2*14}" r="6" fill="${C6[i+1]}"/>`).join('')),
 g27tent:()=>`<path d="M22 214 L130 116 L238 214Z" fill="#7FC88A"/><path d="M130 116 L238 214 H178Z" fill="#5FAE6A"/><path d="M130 116 V102" stroke="#C99A6A" stroke-width="4"/><path d="M130 102 L150 108 L130 114Z" fill="#FF8FB0"/>`+bed('#FFD98A','#FFFFFF',[[150,250],[176,262],[202,248]].map(([x,y])=>`<path d="${starP(x,y,7)}" fill="#FFF6C8"/>`).join(''),'#B8865A'),
 g27paint:()=>bed('#FFF3E0','#FFFFFF',`<path d="M120 236 Q150 210 196 222 Q222 236 208 262 Q196 282 166 274 Q150 268 150 280 Q138 292 124 276 Q106 256 120 236Z" fill="#F2D6A4"/>${[[140,236,'#FF6F91'],[164,228,'#FFE27A'],[188,236,'#7FB8FF'],[192,258,'#7FD8A8'],[168,262,'#B99CFF']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}`,'#E8A870'),
 g27fire:()=>`<rect x="26" y="196" width="208" height="96" rx="14" fill="#F2505A"/><rect x="30" y="160" width="60" height="50" rx="10" fill="#F2505A"/><rect x="38" y="168" width="44" height="26" rx="6" fill="#BFE4FF"/><rect x="100" y="176" width="126" height="10" rx="5" fill="#C8CCD8"/>${[116,140,164,188,212].map(x=>`<rect x="${x-2}" y="172" width="4" height="18" fill="#C8CCD8"/>`).join('')}<rect x="96" y="210" width="128" height="40" rx="14" fill="#FFFFFF" opacity=".9"/><circle cx="66" cy="296" r="16" fill="#4A4A6A"/><circle cx="194" cy="296" r="16" fill="#4A4A6A"/><circle cx="66" cy="296" r="6" fill="#C8CCD8"/><circle cx="194" cy="296" r="6" fill="#C8CCD8"/><rect x="40" y="250" width="180" height="8" rx="4" fill="#FFE27A"/>`,
 g27tree:()=>bed('#9AD88A','#F4FFF0',[[150,240],[180,256],[206,236],[134,262]].map(([x,y],i)=>`<path d="M${x} ${y} q10 -16 22 -4 q-6 16 -22 4z" fill="${['#FF9A5A','#FFD24D','#FF7FA8','#7FC86A'][i]}"/>`).join(''),'#8A5A36')+`<circle cx="36" cy="160" r="22" fill="#7FC86A"/><circle cx="222" cy="186" r="20" fill="#7FC86A"/><circle cx="30" cy="150" r="5" fill="#FF8FB0"/>`};
// 地毯（中心 400,345）
const RUG={
 g27coin:()=>`<ellipse cx="400" cy="345" rx="180" ry="36" fill="#FFD24D"/><ellipse cx="400" cy="345" rx="150" ry="27" fill="#FFE68A"/><ellipse cx="400" cy="345" rx="150" ry="27" fill="none" stroke="#F2B544" stroke-width="4" stroke-dasharray="10 8"/><text x="400" y="355" text-anchor="middle" font-size="30" font-weight="900" fill="#E8A830">$</text>`,
 g27grass:()=>`<rect x="230" y="316" width="340" height="62" rx="28" fill="#8ED47A"/>${Array.from({length:16},(_,i)=>`<path d="M${246+i*20} 360 q4 -14 8 0 q4 -12 8 0" stroke="#5FB060" stroke-width="3" fill="none"/>`).join('')}${[[280,334,'#FF8FB0'],[360,328,'#FFE27A'],[460,336,'#B99CFF'],[530,330,'#FFFFFF']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2" fill="#FFC24D"/>`).join('')}`,
 g27metro:()=>`<rect x="220" y="314" width="360" height="64" rx="16" fill="#F4F6FA"/><path d="M240 330 H380 Q400 330 400 346 V362 H560" stroke="#FF6F91" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M240 360 H340 Q360 360 360 344 V336 H560" stroke="#4FA8E8" stroke-width="7" fill="none" stroke-linecap="round"/>${[[240,330],[400,346],[560,362],[240,360],[360,336],[560,336]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#6A6A8A" stroke-width="3"/>`).join('')}`,
 g27star:()=>`<ellipse cx="400" cy="345" rx="190" ry="36" fill="#3A3A9A"/>${[[270,342,9],[330,356,6],[390,334,10],[450,358,7],[510,340,9],[350,330,4],[470,330,5]].map(([x,y,r])=>`<path d="${starP(x,y,r)}" fill="#FFE27A"/>`).join('')}`,
 g27ocean:()=>`<ellipse cx="400" cy="345" rx="190" ry="36" fill="#6FC3E8"/><ellipse cx="400" cy="345" rx="150" ry="26" fill="#8FD8F5"/>${[[300,342],[420,350],[500,338]].map(([x,y],i)=>`<path d="M${x} ${y} q10 -8 20 0 q-10 8 -20 0z M${x+20} ${y} l8 -5 v10z" fill="${['#FF9A5A','#FFE27A','#FF8FB0'][i]}"/>`).join('')}<path d="M260 352 q12 -8 24 0 t24 0 M500 356 q12 -8 24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`};
// 檯燈（小桌子 x 262～322）
const table='';
const glow=(y=195)=>`<circle cx="292" cy="${y}" r="44" fill="#FFF3C4" opacity=".25"/>`;
const LAMP={
 g27cupcake:()=>table+`<path d="M276 214 H308 L302 232 H282Z" fill="#7FB8FF"/><path d="M274 214 Q270 196 284 196 Q286 182 296 184 Q308 182 308 196 Q316 198 310 214Z" fill="#FFC8E0"/><circle cx="296" cy="182" r="5" fill="#FF5A7A"/>`+glow(),
 g27cloud:()=>table+`<rect x="289" y="208" width="6" height="24" fill="#8A8AA8"/><path d="M270 204 Q262 188 278 184 Q282 170 298 174 Q312 168 316 184 Q326 190 318 204Z" fill="#FFFFFF" stroke="#D8E6FF" stroke-width="2"/>${[280,294,308].map((x,i)=>`<path d="M${x} ${210+i%2*6} q-4 7 0 9 q4 -2 0 -9z" fill="#7FC8F0"/>`).join('')}`+glow(),
 g27tooth:()=>table+`<path d="M276 186 Q276 172 290 176 Q296 178 302 176 Q314 172 312 188 Q310 204 306 222 Q304 230 300 222 L296 206 L290 222 Q286 230 284 222 Q280 204 276 186Z" fill="#FFFFFF" stroke="#E0E6F2" stroke-width="2"/><circle cx="287" cy="192" r="2" fill="#3A2A2A"/><circle cx="301" cy="192" r="2" fill="#3A2A2A"/><path d="M290 200 Q294 204 298 200" stroke="#FF8FB0" stroke-width="2" fill="none" stroke-linecap="round"/>`+glow(),
 g27helmet:()=>table+`<rect x="289" y="210" width="6" height="22" fill="#8A8AA8"/><path d="M266 212 Q266 180 292 180 Q318 180 318 212Z" fill="#7FB8FF"/><path d="M276 196 Q292 184 308 196" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><rect x="264" y="208" width="56" height="6" rx="3" fill="#4F8FE8"/>`+glow(),
 g27cactus:()=>table+`<path d="M280 232 H304 L300 214 H284Z" fill="#E8905A"/><rect x="286" y="176" width="12" height="40" rx="6" fill="#6FC06A"/><path d="M286 198 H278 Q274 198 274 192 V186" stroke="#6FC06A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M298 192 H306 Q310 192 310 186 V182" stroke="#6FC06A" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="292" cy="174" r="4" fill="#FF8FB0"/>`+glow(186)};
// 窗簾：換掉兩片窗簾的顏色（漸層／花紋）
const CURT={
 g27stripe:u=>`<pattern id="${u}" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#FFFFFF"/><rect width="10" height="20" fill="#FF8FA8"/></pattern>`,
 g27fish:u=>`<pattern id="${u}" width="34" height="30" patternUnits="userSpaceOnUse"><rect width="34" height="30" fill="#BFE8FF"/><path d="M6 15 q8 -8 16 0 q-8 8 -16 0z M22 15 l6 -5 v10z" fill="#FF9A5A"/><circle cx="11" cy="14" r="1.4" fill="#3A2A2A"/></pattern>`,
 g27art:u=>`<linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8FB0"/><stop offset=".35" stop-color="#FFE27A"/><stop offset=".7" stop-color="#7FD8A8"/><stop offset="1" stop-color="#7FB8FF"/></linearGradient>`,
 g27check:u=>`<pattern id="${u}" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#FFF4D8"/><rect width="12" height="12" fill="#FFC870" opacity=".7"/><rect x="12" y="12" width="12" height="12" fill="#FFC870" opacity=".7"/></pattern>`,
 g27season:u=>`<pattern id="${u}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#FFFBEA"/><path d="M6 10 q6 -10 14 -2 q-4 10 -14 2z" fill="#FF9FC0"/><path d="M24 14 q6 -10 14 -2 q-4 10 -14 2z" fill="#7FC86A"/><path d="M6 30 q6 -10 14 -2 q-4 10 -14 2z" fill="#FF9A5A"/><circle cx="31" cy="30" r="4" fill="#FFFFFF" stroke="#BFD8FF" stroke-width="1.5"/></pattern>`};
window.__g27room={WALL,BED,RUG,LAMP,CURT};
// 房間的背景是 RD41.room 整張重畫（base 13960）：照第四季 S26 的做法，先換成現有的值畫，再把那一塊換成新的
const WAIN={g27crayon:['#FFE8C8','#F8D0A0'],g27leaf:['#CDEBC0','#A8D898'],g27book:['#FFE0C0','#F2C49A'],g27wave:['#C8E8F8','#9FD0EE'],g27globe:['#D6E2FF','#B8C8F0']};
function rdFix(){const RR=window.RD41;if(!RR||typeof RR.room!=='function'||RR.room.__g27)return;const _rm=RR.room;
 RR.room=function(o){o=Object.assign({},o);const w=WALL[o.wall]?o.wall:null,b=BED[o.bed]?o.bed:null,r=RUG[o.rug]?o.rug:null,l=LAMP[o.lamp]?o.lamp:null,c=CURT[o.curtain]?o.curtain:null;
  if(w)o.wall='pink';if(b)o.bed='cloud';if(r)o.rug='s26none';if(l)o.lamp='g27none';if(c)o.curtain='pink';let s=_rm.call(this,o);
  try{if(w){s=s.replace(/<rect width="800" height="290" fill="url\(#[^)]*wa\)"\/>[\s\S]*?(?=<rect width="800" height="12")/,()=>WALL[w]());
    s=s.replace(/(<linearGradient id="[^"]*wn"[^>]*>)<stop offset="0" stop-color="[^"]*"\/><stop offset="1" stop-color="[^"]*"\/>/,(m,h)=>`${h}<stop offset="0" stop-color="${WAIN[w][0]}"/><stop offset="1" stop-color="${WAIN[w][1]}"/>`)}
   if(r)s=s.replace(/(<ellipse cx="400" cy="351" rx="206" ry="42"[^>]*\/>)/,(m,h)=>h+RUG[r]());
   if(b)s=s.replace(/<path d="M26 296Q14 270[\s\S]*?(?=<ellipse cx="292" cy="296")/,()=>BED[b]());
   if(c){const u=uid('cu');s=s.replace(/(<path d="M520 40H582[^"]*") fill="url\(#[^)]*\)"/,`$1 fill="url(#${u})"`).replace(/(<path d="M740 40H678[^"]*") fill="url\(#[^)]*\)"/,`$1 fill="url(#${u})"`);s=s.replace(/<defs>/,'<defs>'+CURT[c](u))}
   if(l)s=s.replace(/<\/svg>\s*$/,'')+`<g transform="translate(0 -8)">${LAMP[l]()}</g>`+(/<\/svg>\s*$/.test(s)?'</svg>':'')}catch(e){console.log('g27 rd41',e)}
  return s};RR.room.__g27=1}
rdFix();
{const _r=SCREENS.room;SCREENS.room=function(){rdFix();return _r.apply(this,arguments)}}

/* ---------- 9. 浴室：梳頭髮（公主：拿梳子 → 梳一梳 → 綁頭髮（髮型＋髮圈）→ 照鏡子；王子：拿梳子 → 梳一梳 → 照鏡子） ---------- */
Object.assign(T27,{o_hair:'梳頭髮！',h_hello_p:'早安！頭髮睡得亂亂的，我們來梳頭髮、綁頭髮吧！',h_hello_b:'早安！頭髮睡得亂亂的，我們來梳頭髮吧！',
 h_comb:'先拿起梳子。',h_comb_hint:'點一下發光的梳子喔！',h_brush:'點一點亂亂的頭髮，從上面往下，輕輕地梳。',h_brush_hint:'點一點翹起來的頭髮喔！',h_brush_mid:'輕輕地梳，一點都不痛！',h_brushed:'頭髮梳順了！',
 h_style:'要綁什麼髮型呢？',s_pony:'馬尾',s_twin:'雙馬尾',s_bun:'包包頭',h_tie:'選一個髮圈！',h_cute:'好可愛！',
 h_mirror:'照照鏡子，看看自己！',h_mirror_hint:'點一下發光的鏡子喔！',done_hair_p:'頭髮綁好了，好漂亮！',done_hair_b:'頭髮梳好了，好帥氣！',h_put:'梳子用完，記得放回原來的地方喔！'});
const sayK=(...ks)=>{const a=[];ks.filter(Boolean).forEach(k=>{const t=T27[k];if(!t)return;if(a.length)a.push({pause:300});a.push(t)});if(!a.length)return Promise.resolve();try{hush()}catch(e){}try{return say(a)}catch(e){return Promise.resolve()}};
const RMb=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const HB=()=>window.__BT24&&__BT24.art;
const hb27=()=>{let o=V2.bath27;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.bath27={};if(!o.n)o.n=0;return o};
const mxc=(a,b,t)=>{try{return mix(a,b,t)}catch(e){return a}};
const TIES=['#FF7FA8','#7FB8FF','#FFD24D'];
function combSVG(u,x,y,r=0,glow){return `<g class="g27comb${glow?' g27pulse':''}" transform="translate(${x} ${y}) rotate(${r})"><defs><linearGradient id="${u}cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC8E0"/><stop offset="1" stop-color="#FF8FC0"/></linearGradient></defs>${glow?'<circle r="44" fill="#FFF3B0" opacity=".55"/>':''}<rect x="-40" y="-14" width="80" height="16" rx="8" fill="url(#${u}cb)"/>${Array.from({length:12},(_,i)=>`<rect x="${-36+i*6.4}" y="0" width="3.4" height="18" rx="1.7" fill="#FF9FC8"/>`).join('')}<rect x="-30" y="-11" width="40" height="4" rx="2" fill="#FFFFFF" opacity=".7"/></g>`}
function mirrorSVG(x,y,glow){return `<g class="g27mir${glow?' g27pulse':''}" transform="translate(${x} ${y})">${glow?'<circle r="54" fill="#FFF3B0" opacity=".55"/>':''}<ellipse cx="0" cy="72" rx="25" ry="6.500" fill="#9A7CE0"/><rect x="-8" y="26" width="16" height="46" rx="8" fill="#B99CFF"/><circle r="38" fill="#B99CFF"/><circle r="30" fill="#DFF4FF"/><path d="M-16 -10 L4 -24 M-14 6 L14 -16" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>`}
// 亂亂的頭髮（翹起來的小撮），中心在頭（250,198）
const TUFT=[[-34,-62,-30],[-8,-72,-6],[18,-70,14],[42,-56,36],[-52,-34,-60],[56,-30,64]];
function tufts(hc,n){return TUFT.slice(0,n).map(([x,y,r])=>`<path d="M${250+x} ${198+y} q-6 -18 4 -26 q2 12 8 16 q-2 -14 8 -18 q-2 16 -6 28Z" fill="${hc}" transform="rotate(${r} ${250+x} ${198+y})"/>`).join('')}
// 髮型：後面的頭髮畫在主角後面，髮圈畫在前面（才看得到）；位置對 n27j_bathface 的新頭（中心約 250,190）
function styleSVG(st,tie,hc,front){const h2=mxc(hc,'#FFFFFF',.25),t=tie||TIES[0];const tieC=(x,y,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${t}"/><circle cx="${x-2.6}" cy="${y-2.8}" r="${(r*.3).toFixed(1)}" fill="#fff" opacity=".75"/>`;
 if(st==='pony')return front?tieC(300,152):`<path d="M296 146 Q350 146 352 200 Q354 250 330 282 Q322 240 316 210 Q310 180 292 166Z" fill="${hc}"/><path d="M312 166 Q336 190 334 240" stroke="${h2}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
 if(st==='twin')return [[-1,190],[1,310]].map(([sx,x])=>front?tieC(x,160,8.5):`<path d="M${x} 156 Q${x+sx*40} 166 ${x+sx*38} 218 Q${x+sx*34} 258 ${x+sx*16} 278 Q${x+sx*20} 238 ${x+sx*10} 194 Q${x+sx*4} 176 ${x} 168Z" fill="${hc}"/>`).join('');
 return front?`<rect x="228" y="124" width="44" height="10" rx="5" fill="${t}"/><circle cx="236" cy="127" r="2" fill="#fff" opacity=".7"/>`:`<circle cx="250" cy="106" r="24" fill="${hc}"/><path d="M236 96 Q250 86 264 96" stroke="${h2}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`}
function hairScene(o){const A=HB();const L=A.heroLook();const c=L.boy?'#9FC8FF':'#FFC0DA';
 let d=A.sceneBust({wear:'pj',c,eyes:o.eyes||'open',mouth:o.mouth||'smile',night:false});
 const hc=L.hair;
 if(o.style){d=d.replace(/(<g class="bt24bust"[^>]*>)/,`${styleSVG(o.style,o.tie,hc)}$1`);d+=styleSVG(o.style,o.tie,hc,1)}
 if(o.tufts)d+=tufts(hc,o.tufts);
 if(o.combAt)d+=combSVG(uid('cm'),o.combAt[0],o.combAt[1],o.combAt[2]||0,o.combGlow);
 if(o.mirror)d+=mirrorSVG(392,254,o.mirrorGlow);
 if(o.spark)d+=o.spark;
 return d}
let HTOK=0;
function hookHair(){const opts=document.getElementById('bt24opts');if(!opts||opts.querySelector('.g27o'))return;const my=++HTOK;const live=()=>my===HTOK&&S.screen==='bath24';
 const ic=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#FFE6F2"/><g transform="translate(32 38) scale(.5)">${combSVG(uid('oc'),0,0,-20)}</g><circle cx="22" cy="18" r="6" fill="#FF7FA8"/><circle cx="20" cy="16" r="2" fill="#fff"/></svg>`;
 opts.insertAdjacentHTML('beforeend',`<button class="bt24opt g27o" type="button" data-k="hair"><span class="bt24oi">${ic}</span><b>梳頭髮</b></button>`);
 let mine=false;const pets=document.getElementById('bt24pets'),ex=document.getElementById('bt24extra');const b=opts.querySelector('.g27o');
 const sel=on=>{mine=on;if(on){opts.querySelectorAll('.bt24opt').forEach(x=>x.classList.toggle('sel',x===b));if(pets)pets.hidden=true;if(ex)ex.hidden=true}};
 b.onclick=()=>{try{sfx('pop')}catch(e){}sel(true);sayK('o_hair')};
 opts.querySelectorAll('.bt24opt:not(.g27o)').forEach(x=>x.addEventListener('click',()=>{if(mine){mine=false;b.classList.remove('sel');if(hb27().last){delete hb27().last;sv2()}}}));
 if(hb27().last==='hair')setTimeout(()=>{if(live())sel(true)},0);
 // 出發鈕：在 document 的捕捉階段先攔（比 n26g 掛在按鈕上的攔截早），選了梳頭髮就一定進梳頭髮
 HCUR={mine:()=>mine,live,go:()=>{try{sfx('pop')}catch(_){}hb27().last='hair';sv2();startHair(live)}};
 b.addEventListener('click',()=>{try{if(V2.bath26&&V2.bath26.last){delete V2.bath26.last;sv2()}}catch(e){}})}
let HCUR=null;
document.addEventListener('click',e=>{try{if(!HCUR||!HCUR.live()||!HCUR.mine())return;const t=e.target&&e.target.closest&&e.target.closest('#bt24go');if(!t)return;
 e.stopImmediatePropagation();e.preventDefault();HCUR.go()}catch(_){}},true);
if(SCREENS.bath24){const _b=SCREENS.bath24;SCREENS.bath24=function(){const r=_b.apply(this,arguments);try{hookHair()}catch(e){console.log('g27 hair hook',e)}return r}}
function startHair(live0){const A=HB();if(!A)return;const $i=id=>document.getElementById(id);const calm=RMb();const L=A.heroLook();const boy=L.boy;const fromRoom=S.from==='room';
 const G={si:0,wrong:0,h:null,tipK:'',style:null,tie:null,t:TUFT.length};window.__G27H=G;const live=()=>live0()&&window.__G27H===G;
 const steps=boy?['拿梳子','梳一梳','照鏡子']:['拿梳子','梳一梳','綁頭髮','照鏡子'];
 $i('bt24menu').style.display='none';['bt24top','bt24tipw','bt24stage','bt24tools'].forEach(id=>{const e=$i(id);if(e)e.hidden=false});
 const fit=()=>{try{dispatchEvent(new Event('resize'))}catch(e){}};
 const later=(fn,ms)=>setTimeout(()=>{if(live())fn()},calm?Math.min(ms,150):ms);
 const tip=(k,noSay)=>{G.tipK=k;$i('bt24tip').textContent=T27[k]||'';if(!noSay)sayK(k)};
 const spkB=$i('bt24spk');if(spkB)spkB.addEventListener('click',e=>{if(!live())return;e.stopImmediatePropagation();if(G.tipK)sayK(G.tipK)},true);
 const dots=()=>{$i('bt24dots').innerHTML=steps.map((t,i)=>`<i class="${i<G.si?'on':i===G.si?'now':''}"></i>`).join('');$i('bt24stn').textContent=G.si<steps.length?`${G.si+1}. ${steps[G.si]}`:'完成！'};
 const tools=html=>{const t=$i('bt24tools');t.innerHTML=html||'';t.classList.toggle('empty',!html);t.classList.remove('g27row');fit();requestAnimationFrame(fit);return t};
 let SVG=null;const draw=o=>{const h=$i('bt24stage');h.classList.remove('html');h.innerHTML=`<svg class="bt24svg g27hs" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${hairScene(Object.assign({style:G.style,tie:G.tie},o))}</svg>`;SVG=h.firstChild;
  const pt=e=>{const p=SVG.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=SVG.getScreenCTM();if(!m)return {x:0,y:0};const q=p.matrixTransform(m.inverse());return {x:q.x,y:q.y}};
  SVG.addEventListener('pointerdown',e=>{if(!live()||!G.h)return;G.h(pt(e))});fit()};
 const spark=(x,y)=>[0,1,2,3,4].map(i=>{const a=i/5*Math.PI*2,r=34;const cx=(x+Math.cos(a)*r).toFixed(1),cy=(y+Math.sin(a)*r).toFixed(1);return `<path class="g27tw" d="M${cx} ${cy-7} Q${cx} ${cy} ${+cx+7} ${cy} Q${cx} ${cy} ${cx} ${+cy+7} Q${cx} ${cy} ${cx-7} ${cy} Q${cx} ${cy} ${cx} ${cy-7}Z" fill="${['#FFE27A','#FFFFFF','#FFB3D1','#9FDBFF','#FFE27A'][i]}"/>`}).join('');
 const next=fn=>{if(!live())return;G.si++;G.wrong=0;G.h=null;dots();fn()};
 const oops=(k,glowFn)=>{G.wrong++;try{sfx('wrong')}catch(e){}tip(k);if(G.wrong>=2&&glowFn)glowFn()};
 dots();
 // 1. 拿梳子
 const s1=()=>{tools('');draw({tufts:G.t,combAt:[398,316,-7],eyes:'open',mouth:'o'});tip(boy?'h_hello_b':'h_hello_p');later(()=>tip('h_comb'),calm?200:3600);
  G.h=p=>{if(Math.abs(p.x-398)<66&&Math.abs(p.y-312)<54){G.h=null;try{sfx('pop')}catch(e){}next(s2)}else oops('h_comb_hint',()=>draw({tufts:G.t,combAt:[398,316,-7],combGlow:1,mouth:'o'}))}};
 // 2. 梳一梳：點翹起來的頭髮，梳子從上往下梳一下，少一撮
 const s2=()=>{tools('');draw({tufts:G.t,combAt:[330,150,-30]});tip('h_brush');
  G.h=p=>{if(p.x>170&&p.x<330&&p.y>100&&p.y<300){if(G.busy)return;G.busy=1;try{tone(700+(6-G.t)*90,0,.14,'triangle',.08)}catch(e){}
    G.t=Math.max(0,G.t-1);const sd=Math.abs(p.x-250)>14?(p.x<250?-1:1):(G.t%2?-1:1),cx=x=>250+sd*x,yb=boy?218:262;   // 梳子從頭頂往外、沿著臉的旁邊往下梳（直的、梳齒朝頭髮），不會蓋到眼睛嘴巴
    draw({tufts:G.t,combAt:[cx(62),boy?182:206,sd*90]});
    const cb=SVG.querySelector('.g27comb');if(cb&&!calm){cb.animate([{transform:`translate(${cx(22)}px,122px) rotate(${sd*24}deg)`},{transform:`translate(${cx(58)}px,139px) rotate(${sd*62}deg)`,offset:.35},{transform:`translate(${cx(64)}px,${boy?186:200}px) rotate(${sd*90}deg)`,offset:.65},{transform:`translate(${cx(66)}px,${yb}px) rotate(${sd*90}deg)`}],{duration:450,easing:'ease-in-out',fill:'forwards'})}
    later(()=>{G.busy=0;if(G.t===3)sayK('h_brush_mid');
     if(G.t<=0){G.h=null;draw({tufts:0,eyes:'happy',mouth:'open',spark:spark(250,170)});try{sfx('ding22')}catch(e){}tip('h_brushed');later(()=>next(boy?s4:s3),calm?300:2200)}
     else draw({tufts:G.t,combAt:[330,150,-30]})},calm?60:520)}
   else oops('h_brush_hint')}};
 // 3. 綁頭髮（公主）：髮型 → 髮圈
 const s3=()=>{draw({});tip('h_style');
  const P3=window.BP34,mini=k=>P3&&P3.mini?P3.mini({wear:'pj',c:L.boy?'#9FC8FF':'#FFC0DA',eyes:'open',mouth:'smile'},styleSVG(k,TIES[0],L.hair),styleSVG(k,TIES[0],L.hair,1)):null;   // 按鈕上的小像：有臉、有肩膀，放在圓框裡
  const styBtn=k=>mini(k)?`<button class="btn bt24act g27sty g27cd" data-s="${k}" type="button"><span class="bt24ai">${mini(k)}</span><span>${T27['s_'+k]}</span></button>`:`<button class="btn bt24act g27sty" data-s="${k}" type="button"><span class="bt24ai"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="64" r="30" fill="${L.skin}"/><path d="M28 60 Q26 26 60 24 Q94 26 92 60 Q84 40 60 40 Q36 40 28 60Z" fill="${L.hair}"/>${k==='pony'?`<path d="M88 44 Q112 52 108 84 Q100 70 92 60Z" fill="${L.hair}"/><circle cx="90" cy="46" r="6" fill="#FF7FA8"/>`:k==='twin'?`<path d="M30 46 Q6 56 12 88 Q20 70 28 60Z M90 46 Q114 56 108 88 Q100 70 92 60Z" fill="${L.hair}"/><circle cx="30" cy="48" r="6" fill="#FF7FA8"/><circle cx="90" cy="48" r="6" fill="#FF7FA8"/>`:`<circle cx="60" cy="18" r="14" fill="${L.hair}"/><rect x="48" y="28" width="24" height="6" rx="3" fill="#FF7FA8"/>`}</svg></span><span>${T27['s_'+k]}</span></button>`;
  tools(['pony','twin','bun'].map(styBtn).join('')).classList.add('g27row');
  $i('bt24tools').querySelectorAll('.g27sty').forEach(b=>b.onclick=()=>{if(!live())return;G.style=b.dataset.s;try{sfx('pop')}catch(e){}draw({});sayK('s_'+G.style);later(tieStep,calm?200:1200)})};
 const tieStep=()=>{tip('h_tie');tools(TIES.map((c,i)=>`<button class="btn bt24act g27tie${window.BP34&&BP34.tie?' g27cd':''}" data-i="${i}" type="button" aria-label="髮圈"><span class="bt24ai">${window.BP34&&BP34.tie?BP34.tie(c):`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="20" fill="none" stroke="${c}" stroke-width="10"/><circle cx="24" cy="22" r="3" fill="#fff" opacity=".8"/></svg>`}</span></button>`).join('')).classList.add('g27row');
  $i('bt24tools').querySelectorAll('.g27tie').forEach(b=>b.onclick=()=>{if(!live())return;G.tie=TIES[+b.dataset.i];try{sfx('gem')}catch(e){}tools('');draw({eyes:'happy',mouth:'open',spark:spark(G.style==='bun'?250:G.style==='twin'?250:300,150)});sayK('h_cute');later(()=>next(s4),calm?300:1800)})};
 // 4. 照鏡子
 const s4=()=>{tools('');draw({mirror:1});tip('h_mirror');
  G.h=p=>{if(Math.abs(p.x-392)<64&&Math.abs(p.y-264)<76){G.h=null;try{sfx('ding22')}catch(e){}draw({mirror:1,eyes:'happy',mouth:'open',spark:spark(250,180)+spark(392,250)});later(finish,calm?300:1400)}else oops('h_mirror_hint',()=>draw({mirror:1,mirrorGlow:1}))}};
 function finish(){if(!live())return;G.si=steps.length;dots();const o=hb27();o.n++;o.style=G.style||o.style||null;sv2();
  let gem=0;try{const P5=window.__P5;if(P5&&typeof P5.gems==='function')gem=P5.gems('bt24Day')}catch(e){}
  const k=boy?'done_hair_b':'done_hair_p';
  const ov=overlay(screen,`<div class="card bt24end"><div class="bt24ep"><svg class="bt24svg" viewBox="0 0 500 400">${hairScene({style:G.style,tie:G.tie,eyes:'happy',mouth:'open'})}</svg></div><h2>${T27[k]}</h2>${gem?`<p class="small bt24gem">得到 ${gem} 顆寶石！</p>`:''}
   <div class="row"><button class="btn" id="g27again" type="button">再玩一次</button><button class="btn2" id="g27out" type="button">${fromRoom?'回房間':'回遊樂園'}</button></div></div>`);
  ov.classList.add('bt24ov','g26ov');sayK(k,'h_put');
  ov.querySelector('#g27again').onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();SCREENS.bath24()};
  ov.querySelector('#g27out').onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();window.__G27H=null;try{hush()}catch(e){}go(fromRoom?'room':'park')}}
 window.__G27H_T={G,finish,s2,s3,s4};
 s1()}
{const st=document.createElement('style');st.textContent=`.g27pulse{animation:g27pulse 1s ease-in-out 3}@keyframes g27pulse{50%{opacity:.55}}.g27tw{animation:g27tw .9s ease-out forwards}@keyframes g27tw{from{opacity:1}to{opacity:0}}
.bt24tools .g27sty .bt24ai svg,.bt24tools .g27tie .bt24ai svg{width:56px;height:56px;display:block}.bt24tools .g27sty,.bt24tools .g27tie{min-height:44px}
#screen .bt24tools .g27cd{flex:1 1 0;min-width:0;max-width:150px;flex-direction:column;gap:4px;padding:8px 6px 9px;border-radius:26px;font-size:clamp(17px,4.6vw,22px)}#screen .bt24tools .g27cd .bt24ai{width:clamp(64px,19vw,96px)!important;height:auto!important;aspect-ratio:1;margin:0}#screen .bt24tools .g27cd .bt24ai svg{width:100%;height:100%;display:block}#screen .bt24tools .g27cd>span:last-child{white-space:nowrap}#screen .bt24tools .g27tie.g27cd{max-width:118px;padding:9px}
#screen .bt24.land .bt24tools .g27cd{flex:none;width:138px}#screen .bt24.land .bt24tools .g27cd .bt24ai{width:88px!important;height:88px!important}#screen .bt24.land .bt24tools .g27tie.g27cd{width:112px}
#screen .bt24.phl .bt24tools.g27row{flex-direction:row;flex-wrap:nowrap;gap:8px}#screen .bt24.phl .bt24tools .g27cd{flex:1 1 0;width:auto;max-width:112px;padding:5px 4px 7px;font-size:17px;gap:2px;letter-spacing:0}#screen .bt24.phl .bt24tools .g27cd .bt24ai{width:64px!important;height:64px!important}
@media (prefers-reduced-motion:reduce){.g27pulse,.g27tw{animation:none}}body.lite .g27pulse,body.lite .g27tw{animation:none}`;document.head.appendChild(st)}

/* __G27_MORE__ */
}catch(e){console.log('n27g_game',e)}}).toString()+')()')})();
