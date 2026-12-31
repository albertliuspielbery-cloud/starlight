/* ================= 3.1 第十一季新題型（n31a2_types.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 題型：train31 拼音小火車　zpic31 看注音找圖　ph31 聽開頭的音找字母　blend31 把音合起來　pv31 十條和一塊　ten31 湊十　tally31 一個一個畫下來
 *       seat31 第幾排第幾個（form 排好隊形）　clk31 休息十分鐘　bag31 收拾東西（藝術節版沒有用到）　ok31 可以不可以　order31 先做什麼　num31 座位號碼　quest31 第 10 關大冒險　pat31 接下去（節奏、圖形規律）
 * 另外：PH31（字母的音 ph|s、單字 pw|sat 的錄音 key 和播放；沒錄音只出字幕停一下，不會走到裝置語音）。
 * 規則：做錯彈回去，第二次錯發光；沒有輸、不扣分、不倒數。角色只移動、輕晃，不放大縮小。S.__auto 給測試自動作答。
 * 台詞：window.__s11data.T11（dev/s11_data.py → lines/S11_types.tsv）。圖：遊戲現有的 ICONART；phonics 圖卡 ART31.card（B31），沒有用現有圖示。
 * 參數說明：dev/a31.txt。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof BUILD==='undefined')return;
const X=window.__s11data||{};const T11=X.T11||{};const ZYD=X.ZY||{};const PWD=X.PW||{};const PHL=X.PH_LET||{};const PHC=X.PH_CAP||{};
const T=k=>T11[k]||'';
const byD=(e,m,h)=>S.diff==='easy'?e:S.diff==='hard'?h:m;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const LOG=p=>{try{if(window.__s7log)p.forEach(x=>{if(typeof x==='string'&&x.trim())__s7log.push(x)})}catch(e){}return p};
const clean=p=>p.filter(x=>x!=null&&x!=='');
const SAY=p=>{try{return say(LOG(clean(p)))}catch(e){return Promise.resolve()}};
const P=(html,parts,sp)=>setPrompt(html,LOG(clean(parts)),sp);
const PS=(text,parts)=>{try{return petSay(text,LOG(clean(parts||[text])))}catch(e){}};
const OK=(el,parts,ex)=>right(el,LOG(clean([praise(),{pause:250},...parts])),ex||0);
const _=(n)=>({pause:n||300});
const W=el=>{try{wrong(el)}catch(e){}};
const ding=el=>{try{sfx('ding22')}catch(e){}if(el)el.classList.add('s11ok')};
const bump=el=>{if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const later=(f,ms)=>{const sc=S.screen,q=S.q;setTimeout(()=>{if(S.screen===sc&&S.q===q)f()},RM()?Math.min(ms,200):ms)};
const pickNot=(list,last)=>{let s,g=0;do{s=pick(list)}while(s===last&&list.length>1&&g++<12);return s};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const CHN=()=>+window.__s11chT||((S.ch|0)+1);
const CUR=()=>{const c=CHN();if(c>=61&&c<=70)return c;return Math.min(70,Math.max(61,S.chDone|0))};   // 3.2：第十二季（66～70 章）也借用這些題型
const FULL=type=>{try{const c=String(S.qs&&S.qs[S.q]||'');if(c.startsWith(type+':'))return c;
 if(c.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+c.slice(4));if(e&&String(e.t).startsWith(type+':'))return String(e.t)}}catch(e){}return type+':auto'};
const ARG=type=>FULL(type).slice(type.length+1);
const begin=()=>{S.__auto=null;S.ans=null;S.revKey=null;S.hint=null;S.miss=0};
const vh=k=>{try{return typeof voHas==='function'&&voHas(k)}catch(e){return false}};
const ZW=w=>vh('z1|'+w)?{zh:w,slow:1}:vh('z|'+w)?w:vh('z2|'+w)?{zh:w,slow:2}:w;
const ZR=t=>({zh:(typeof ZREAD!=='undefined'&&ZREAD[t])||t,slow:1});
const ST=window.__s9t||{};
const drag=(el,o)=>{if(typeof ST.drag9==='function')return ST.drag9(el,o);el.addEventListener('click',()=>o.onTap&&o.onTap())};
const uid=()=>{try{return 's11'+nid()}catch(e){return 's11'+Math.random().toString(36).slice(2,8)}};
const PAINT=c=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="88" rx="30" ry="6" fill="#2A1A4A" opacity=".15"/><path d="M24 34H76L72 84Q50 90 28 84Z" fill="#F7F3FF"/><path d="M24 34H76L75 47Q50 54 25 47Z" fill="${c}"/><path d="M33 46Q36 60 33 68Q29 60 31 46Z" fill="${c}"/><ellipse cx="50" cy="34" rx="26" ry="7.5" fill="${c}"/><ellipse cx="42" cy="32" rx="9" ry="2.6" fill="#fff" opacity=".55"/><rect x="34" y="60" width="32" height="15" rx="5" fill="${c}"/><path d="M28 40Q27 64 30 82" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/><path d="M62 10L70 30" stroke="#B8823A" stroke-width="5" stroke-linecap="round"/><path d="M68 26L74 38Q70 42 66 36Z" fill="${c}"/></svg>`;
const ICX={clap:`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="46" fill="#FFE1EE"/><path d="M28 20Q20 14 15 24M74 18Q82 13 87 22M17 42Q9 42 7 50M85 40Q93 40 95 48" stroke="#E8405A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M47 22Q40 20 36 30L28 62Q25 78 38 84Q50 88 54 72L53 30Q52 23 47 22Z" fill="#E88A5E"/><path d="M57 24Q64 20 68 30L76 62Q79 78 66 84Q54 88 50 72L51 30Q52 25 57 24Z" fill="#F4A878"/><path d="M40 34L35 58M46 32L43 58M64 34L69 58M58 32L61 58" stroke="#B85A32" stroke-width="3.4" stroke-linecap="round"/><path d="M60 30Q63 28 65 33" stroke="#fff" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/></svg>`,
 foot:`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="46" fill="#DDEEFF"/><path d="M16 88H84" stroke="#3A78E0" stroke-width="7" stroke-linecap="round"/><path d="M20 76L9 68M80 76L91 68M26 84L14 82M74 84L86 82" stroke="#3A78E0" stroke-width="5.5" stroke-linecap="round"/><path d="M42 28Q60 24 64 46Q68 64 60 76Q52 86 40 82Q30 76 32 58Q30 38 42 28Z" fill="#E88A5E"/><circle cx="40" cy="21" r="6.4" fill="#F4A878"/><circle cx="51" cy="17" r="5.8" fill="#F4A878"/><circle cx="60" cy="20" r="5" fill="#F4A878"/><circle cx="67" cy="26" r="4.4" fill="#F4A878"/><path d="M44 42Q40 56 44 68" stroke="#fff" stroke-width="3.4" opacity=".55" fill="none" stroke-linecap="round"/></svg>`};
const icn=e=>{if(typeof e==='string'){if(e.startsWith('svg:')&&window.BOARD5&&BOARD5.on()&&ICX[e.slice(4)])return BOARD5.ico(e.slice(4));if(e.startsWith('paint:'))return PAINT(e.slice(6));if(e.startsWith('svg:')&&ICX[e.slice(4)])return ICX[e.slice(4)]}try{if(ICONART[e])return ICONART[e]}catch(_){}return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#FFE27A"/></svg>`};
const heroSVG=()=>{try{return princess(S.look)}catch(e){return ''}};
const inner=s=>String(s||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const listArg=(a,ok)=>a&&a!=='auto'?a.split('|').map(x=>x.trim()).filter(ok):[];
const friend=(k,pose)=>{try{const A=window.ART31;if(A&&typeof A.friend==='function'){const s=A.friend(k,pose||'stand');if(s&&s.length>40)return s}}catch(e){}try{return animal(k)}catch(e){return ''}};
const glowEl=el=>{try{glow(el)}catch(e){}};
const NUMS=n=>String(n);
// 動物一律用圓潤全身（roundBody：B31 的 ROUND31、G25BODY）；沒有才用 animal()
const body=k=>{try{if(typeof window.roundBody==='function'){const s=window.roundBody(k,'stand');if(s)return s}const B=window.G25BODY;if(B&&typeof B[k]==='function'){const s=B[k]('stand');if(s)return s}}catch(e){}try{return animal(k)}catch(e){return ''}};

/* ---------- 0. 字母的音、單字的錄音：PH31（say 遇到 {ph:key}：有錄音播錄音，沒有就安靜停一下，不走裝置語音） ---------- */
const PH31=window.PH31={snd:l=>({ph:'ph|'+l}),word:w=>({ph:'pw|'+w}),
 blend:w=>{const o=[];[...w].forEach((l,i)=>{if(i)o.push({pause:220});o.push({ph:'ph|'+l})});o.push({pause:300},{ph:'pw|'+w});return o},
 cap:k=>{const [p,v]=String(k).split('|');return p==='ph'?(PHC[v]||'/'+v+'/'):v||''},
 say:(...a)=>say(a.map(x=>typeof x==='string'?(x.length===1?PH31.snd(x):PH31.word(x)):x)),
 has:k=>vh(k),LET:PHL,WORDS:PWD};
try{const _vs=voSpeak;voSpeak=async function(p,opt,gen){if(p&&typeof p==='object'&&p.ph){const k=String(p.ph);
  try{if(S.vo&&VO.idx&&vh(k)){const b=await voBuf(k);if(b&&gen===sayGen){const ok=await voPlay(b);if(ok!==false)return}}}catch(e){console.log('ph31',e)}
  console.log('ph31: 沒有錄音',k);await new Promise(r=>setTimeout(r,k.startsWith('pw|')?900:600));return}
 return _vs.apply(this,arguments)}}catch(e){console.log('ph31 hook',e)}
// voSpeak 沒有跑（關掉語音包）時，speakOne 也不念 {ph}
try{const _so=speakOne;speakOne=function(p,o){if(p&&typeof p==='object'&&p.ph)return new Promise(r=>setTimeout(r,500));return _so.apply(this,arguments)}}catch(e){}

/* ---------- 共用：圖、直式注音 ---------- */
const TMK='ˊˇˋ';
const parse=s=>{let t='',b=String(s);if(b[0]==='˙'){t='˙';b=b.slice(1)}else if(TMK.includes(b.slice(-1))){t=b.slice(-1);b=b.slice(0,-1)}return {t,sym:[...b]}};
const zyS=s=>{const {t,sym}=parse(s);return `<span class="s11zs">${t==='˙'?'<i class="s11qs">˙</i>':''}${sym.map((c,i)=>`<span class="s11zc">${c}${i===sym.length-1&&t&&t!=='˙'?`<i class="s11tm">${t}</i>`:''}</span>`).join('')}</span>`};
const zyV=z=>`<span class="s11zv">${String(z).split(' ').map(zyS).join('')}</span>`;
const zyOf=w=>(ZYD[w]||{}).z||'';
const zyRead=z=>{const o=[];String(z).split(' ').forEach((s,k)=>{if(k)o.push({pause:250});parse(s).sym.forEach(c=>o.push(ZR(c)))});return o};
const zyPic=w=>icn((ZYD[w]||{}).p||'⭐');
const zyWords=(f)=>Object.keys(ZYD).filter(w=>ZYD[w].ch<=CUR()&&(!f||f(w)));
const pwPic=w=>{try{for(const A of [window.ART32,window.ART31]){if(A&&typeof A.card==='function'){const s=A.card(w);if(s&&s.length>40)return s}}}catch(e){}const fb=(PWD[w]||{}).fb;try{if(fb&&ICONART[fb])return ICONART[fb]}catch(e){}return ''};
// 3.2：小寫字母畫在四線格上（window.__LO32，n32a2），小寫 l 才不會跟大寫 I 分不清
const LOW=(x,o)=>{try{if(window.__LO32&&__LO32.has())return __LO32.word(x,o)}catch(e){}return esc(x)};
const pwCard=w=>pwPic(w)||(()=>{try{if(window.__LO32&&__LO32.has()){const r=__LO32.inner(w,{});return `<svg viewBox="0 0 100 100"><rect x="6" y="14" width="88" height="72" rx="14" fill="#FFFDF4"/><svg x="12" y="24" width="76" height="52" viewBox="-6 4 ${r.W+12} 92">${r.svg}</svg></svg>`}}catch(e){}return `<svg viewBox="0 0 100 100"><rect x="6" y="14" width="88" height="72" rx="14" fill="#FFFDF4"/><text x="50" y="62" font-size="30" text-anchor="middle" fill="#5A3AB0" font-family="var(--latin)">${esc(w)}</text></svg>`})();
const pwOK=w=>!!pwPic(w);
const lets=()=>Object.keys(PHL).filter(l=>PHL[l]<=CUR());
// 選圖的干擾：圖不同、group 不同
const distractZY=(w,n,pool)=>shuffle((pool||zyWords()).filter(x=>x!==w&&ZYD[x].p!==ZYD[w].p)).slice(0,n);
const distractPW=(w,n)=>shuffle(Object.keys(PWD).filter(x=>x!==w&&PWD[x].grp!==PWD[w].grp&&pwOK(x))).slice(0,n);

/* ---------- 1. 拼音小火車 train31 ---------- */
const ENGINE=(c1,c2,who)=>{const g=uid();return `<svg viewBox="0 0 140 100" class="s11eng" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
 <g class="s11smoke"><circle cx="30" cy="12" r="7" fill="#FFFFFF" opacity=".8"/><circle cx="20" cy="6" r="5" fill="#FFFFFF" opacity=".6"/></g>
 <rect x="24" y="22" width="14" height="20" rx="4" fill="${c2}"/><rect x="14" y="40" width="74" height="40" rx="12" fill="url(#${g})"/><rect x="72" y="20" width="50" height="60" rx="10" fill="url(#${g})"/><rect x="80" y="28" width="34" height="24" rx="8" fill="#DFF4FF"/>
 ${who?`<svg x="84" y="26" width="26" height="28" viewBox="0 0 100 100">${inner(who)}</svg>`:''}<path d="M6 76 L14 64 L14 80Z" fill="${c2}"/>
 <circle cx="30" cy="58" r="3" fill="#2A1A14"/><circle cx="31" cy="57" r="1" fill="#fff"/><circle cx="48" cy="58" r="3" fill="#2A1A14"/><circle cx="49" cy="57" r="1" fill="#fff"/><path d="M34 66 Q39 70 44 66" stroke="#2A1A14" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="64" rx="4" ry="2.4" fill="#FF9AAE" opacity=".7"/><ellipse cx="54" cy="64" rx="4" ry="2.4" fill="#FF9AAE" opacity=".7"/>
 <g class="s11whl"><circle cx="34" cy="84" r="10" fill="#5A4A8A"/><circle cx="34" cy="84" r="4" fill="#FFD24D"/><circle cx="96" cy="84" r="10" fill="#5A4A8A"/><circle cx="96" cy="84" r="4" fill="#FFD24D"/></g><rect x="18" y="44" width="40" height="5" rx="2.5" fill="#fff" opacity=".35"/></svg>`};
const CARC={ini:['#FFB86B','#F08A3A'],med:['#9FDB8A','#5FB85A'],fin:['#8FCBF5','#4A9AE0']};
const PALS=[['#FF8FB8','#E05A8A'],['#B99CFF','#7A5CE0'],['#FFD24D','#E8A820'],['#7FD4F0','#3A9AD0']];
function bTrain(play,sp){begin();const a=ARG('train31');let list=listArg(a,x=>!!(ZY1()[x]||wordOfSyl(x)));
 if(!list.length){const pool=zyWords(w=>w.length===1);list=pool.filter(w=>ZYD[w].ch===CUR()).map(w=>ZYD[w].z);if(!list.length)list=pool.map(w=>ZYD[w].z)}
 const s=pickNot(list,S.last);S.last=s;const w=ZY1()[s]||wordOfSyl(s);const {t,sym}=parse(s);
 const role=i=>sym.length===1?'fin':i===0&&!'ㄧㄨㄩ'.includes(sym[0])?'ini':i===sym.length-1?'fin':'med';
 const extra=shuffle([...'ㄅㄆㄇㄉㄊㄋㄌㄍㄏㄐㄒㄕㄚㄛㄜㄞㄠㄡㄢㄤ'].filter(c=>!sym.includes(c))).slice(0,byD(0,1,2));
 const cards=shuffle(sym.map((c,i)=>({c,i})).concat(extra.map(c=>({c,i:-1}))));
 const pal=pick(PALS);let who='';
 const needT=!!t&&t!=='˙';let k=0,toned=!needT;
 P(`<b class="kw">${zyS(s)}</b>：${sym.length>1?'把車廂接起來':'接上車廂'}`,[sym.length>1?T('S11T_tr_i'):T('S11T_tr_i1')],sp);
 play.innerHTML=`<div class="s11tr"><div class="s11track"><div class="s11train">${ENGINE(pal[0],pal[1],who)}${sym.map((c,i)=>`<span class="s11car s11e" data-i="${i}" style="--c1:${CARC[role(i)][0]};--c2:${CARC[role(i)][1]}"><b></b><i class="s11wh"></i><i class="s11wh r"></i></span>`).join('')}<span class="s11flag" hidden></span></div><div class="s11rail"></div></div>
  <div class="s11parts">${cards.map((o,j)=>`<button class="s11cc" data-j="${j}" style="--c1:${o.i>=0?CARC[role(o.i)][0]:'#E8E0F8'};--c2:${o.i>=0?CARC[role(o.i)][1]:'#B8A8E0'}" aria-label="${o.c}">${o.c}</button>`).join('')}</div>
  <div class="s11flags">${needT?[...TMK].filter(x=>x===t||S.diff!=='easy').map(x=>`<button class="s11fg" data-t="${x}" disabled aria-label="聲調"><svg viewBox="0 0 40 56"><path d="M8 4 V54" stroke="#B89A72" stroke-width="4" stroke-linecap="round"/><path d="M10 6 H36 L30 16 L36 26 H10Z" fill="#FF6F91"/></svg><b>${x}</b></button>`).join(''):''}</div><div class="s11pics"></div></div>`;
 const slots=$$('.s11car',play),cs=$$('.s11cc',play),fgs=$$('.s11fg',play),pics=$('.s11pics',play),flag=$('.s11flag',play),train=$('.s11train',play);
 const nx=()=>slots[k];
 const glowNext=()=>cs.forEach(c=>c.classList.toggle('s11nx',S.diff==='easy'&&!c.disabled&&cards[+c.dataset.j].i===k));glowNext();
 const opts=shuffle([w,...distractZY(w,byD(1,2,3),zyWords(x=>x.length===1&&x!==w)).filter(Boolean)]);
 const pair=Object.keys(ZYD).find(x=>x!==w&&x.length===1&&parse(ZYD[x].z).sym.join('')===sym.join('')&&ZYD[x].ch<=CUR());
 if(pair&&!opts.includes(pair)){const j=opts.length>1?opts.findIndex(x=>x!==w):-1;if(j>=0)opts[j]=pair;else opts.push(pair)}
 const go=()=>{train.classList.add('go');try{tone(520,0,.1,'square',.05);tone(660,.12,.1,'square',.05)}catch(e){}
  SAY([T('S11T_tr_go'),_(200),...sym.map(ZR),_(250),ZW(w)]);later(showPics,RM()?300:1600)};
 const showPics=()=>{train.classList.remove('go');pics.innerHTML=shuffle(opts.slice()).map((x,i)=>`<button class="s11pic" data-w="${x}" style="--dl:${(i*.08).toFixed(2)}s" aria-label="圖">${zyPic(x)}</button>`).join('');S.miss=0;
  P(`<b class="kw">${zyS(s)}</b> 是哪一個？`,[T('S11T_tr_q'),_(200),...sym.map(ZR),_(200),ZW(w)],true);$$('.s11pic',pics).forEach(b=>b.onclick=()=>choose(b))};
 const attach=el=>{if(S.lock||el.disabled||k>=sym.length)return;const o=cards[+el.dataset.j];if(o.i!==k){bump(el);W(el);if(o.i<0)PS(T('S11T_tr_w'));return}
  el.disabled=true;el.classList.add('gone');const sl=nx();sl.classList.remove('s11e');$('b',sl).textContent=o.c;SAY([ZR(o.c)]);try{tone(600+k*90,0,.12,'triangle',.08)}catch(e){}k++;S.miss=0;glowNext();
  if(k<sym.length){P(`<b class="kw">${zyS(s)}</b>：再接下一節`,[T('S11T_tr_next')],false);return}
  if(!toned){fgs.forEach(b=>b.disabled=false);P(`<b class="kw">${zyS(s)}</b>：插上聲調旗`,[T('S11T_tr_t')],true);return}
  if(!t)SAY([T('S11T_tr_t1')]);later(go,t?300:900)};
 const putT=el=>{if(S.lock||toned||k<sym.length)return;if(el.dataset.t!==t){bump(el);W(el);return}toned=true;flag.hidden=false;flag.innerHTML=`<svg viewBox="0 0 40 56"><path d="M8 4 V54" stroke="#B89A72" stroke-width="4" stroke-linecap="round"/><path d="M10 6 H36 L30 16 L36 26 H10Z" fill="#FF6F91"/></svg><b>${t}</b>`;fgs.forEach(b=>b.disabled=true);el.classList.add('gone');try{sfx('pop')}catch(e){}later(go,300)};
 function choose(b){if(S.lock)return;if(b.dataset.w!==w){W(b);return}OK(b,[ZW(w),_(150),X.ZYL&&X.ZYL[w]||''])}
 cs.forEach(el=>drag(el,{targets:()=>k<sym.length?[nx()]:[],onDrop:()=>attach(el),onTap:()=>attach(el),canStart:()=>!el.disabled}));
 fgs.forEach(el=>drag(el,{targets:()=>[slots[slots.length-1]],onDrop:()=>putT(el),onTap:()=>putT(el),canStart:()=>!toned&&k>=sym.length}));
 S.hint=m=>{if(m===1)PS(T('S11T_tr_h'));else{PS(T('S11T_glow'));if(k<sym.length)glowEl(cs.find(c=>cards[+c.dataset.j].i===k));else if(!toned)glowEl(fgs.find(x=>x.dataset.t===t));else glowEl($(`.s11pic[data-w="${w}"]`,pics))}};
 S.__auto=()=>{while(k<sym.length&&!S.lock)attach(cs.find(c=>cards[+c.dataset.j].i===k));if(!toned)putT(fgs.find(x=>x.dataset.t===t));let g=0;const iv=setInterval(()=>{const b=$(`.s11pic[data-w="${w}"]`,pics);if(b||++g>40||!pics.isConnected){clearInterval(iv);if(b)choose(b)}},150)}}
const ZY1=()=>X.ZY1||{};
const wordOfSyl=s=>Object.keys(ZYD).find(w=>w.length===1&&ZYD[w].z===s)||'';

/* ---------- 2. 看注音找圖 zpic31（tone: 聲調不一樣的兩個字；r: 看圖找注音卡） ---------- */
const TPAIR=w=>{const z=ZYD[w]&&ZYD[w].z;if(!z||w.length>1)return '';const b=parse(z).sym.join('');return Object.keys(ZYD).find(x=>x!==w&&x.length===1&&parse(ZYD[x].z).sym.join('')===b)||''};
const tweak=z=>{const ss=String(z).split(' ');const i=0;const p=parse(ss[i]);const alts=['','ˊ','ˇ','ˋ'].filter(x=>x!==p.t&&p.t!=='˙');const t=pick(alts);ss[i]=(t==='˙'?'˙':'')+p.sym.join('')+t;return ss.join(' ')};
function bZpic(play,sp){begin();let a=ARG('zpic31');let mode='n';if(a.startsWith('tone:')){mode='t';a=a.slice(5)}else if(a.startsWith('r:')){mode='r';a=a.slice(2)}
 let list=listArg(a,x=>!!ZYD[x]);if(!list.length){list=zyWords(x=>ZYD[x].ch===CUR());if(!list.length)list=zyWords()}
 if(mode==='t'){const l2=list.filter(TPAIR);if(l2.length)list=l2;else mode='n'}
 const w=pickNot(list,S.last);S.last=w;const z=ZYD[w].z;const two=w.length>1;
 if(mode==='r'){const vs=[z];let g=0;while(vs.length<byD(2,2,3)&&g++<20){const v=g%3===2?(ZYD[pick(zyWords(x=>x!==w&&x.length===w.length))]||{}).z:tweak(z);if(v&&!vs.includes(v))vs.push(v)}
  const ops=shuffle(vs);
  P(`這是什麼？找出對的注音卡`,[T('S11T_zp_qr')],sp);
  play.innerHTML=`<div class="s11zp"><div class="s11zbig">${zyPic(w)}</div><div class="s11zops">${ops.map(v=>`<button class="s11zcard" data-v="${esc(v)}" aria-label="注音卡">${zyV(v)}</button>`).join('')}</div></div>`;
  const bs=$$('.s11zcard',play);bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.v!==z){W(b);SAY(zyRead(b.dataset.v));return}OK(b,[ZW(w),_(150),X.ZYL&&X.ZYL[w]||(two?w+'！':'')])});
  S.hint=m=>{if(m===1)PS(T('S11T_zp_ht'));else{PS(T('S11T_glow'));glowEl(bs.find(b=>b.dataset.v===z))}};S.__auto=()=>bs.find(b=>b.dataset.v===z).click();return}
 let ops;if(mode==='t'){ops=[w,TPAIR(w)];if(S.diff==='hard')ops.push(...distractZY(w,1).filter(x=>!ops.includes(x)))}
 else{let pool=zyWords(x=>(x.length>1)===two);if(pool.length<4)pool=Object.keys(ZYD).filter(x=>(x.length>1)===two);ops=[w,...distractZY(w,byD(1,2,3),pool)]}
 ops=shuffle(ops.filter(Boolean));
 P(`看注音，讀一讀`,[mode==='t'?T('S11T_zp_qt'):two?T('S11T_zp_q2'):T('S11T_zp_q')],sp);
 play.innerHTML=`<div class="s11zp"><div class="s11zcardb${two?' two':''}">${zyV(z)}</div><div class="s11pics">${ops.map((x,i)=>`<button class="s11pic" data-w="${x}" style="--dl:${(i*.08).toFixed(2)}s" aria-label="圖">${zyPic(x)}</button>`).join('')}</div></div>`;
 const bs=$$('.s11pic',play);bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.w!==w){W(b);return}OK(b,[ZW(w),_(150),X.ZYL&&X.ZYL[w]||(two?w+'！':'')])});
 S.hint=m=>{if(m===1){const zz=z.includes('˙')?T('S11T_zp_hn'):mode==='t'?T('S11T_zp_ht'):T('S11T_zp_h');PS(zz,[zz,_(200),...zyRead(z)])}else{PS(T('S11T_glow'));glowEl(bs.find(b=>b.dataset.w===w))}};
 S.__auto=()=>bs.find(b=>b.dataset.w===w).click()}

/* ---------- 3. 聽開頭的音找字母 ph31（只放字母的音，不念字母名） ---------- */
const owlCard=pic=>{let o='';try{const A=window.ART31;if(A&&typeof A.friend==='function')o=A.friend('owl_teacher','card')||''}catch(e){}if(!o||o.length<40)o='';
 return `<div class="s11owl">${o?`<span class="s11ow">${o}</span>`:`<span class="s11ow">${friend('owl_teacher')}</span>`}<span class="s11pc">${pic}</span></div>`};
const spk=()=>`<button class="s11spk" aria-label="再聽一次">${icn('🔊')}</button>`;
function bPh(play,sp){begin();let a=ARG('ph31');let snd=false;if(a.startsWith('snd:')){snd=true;a=a.slice(4)}
 const L0=lets();let list=listArg(a,x=>!!PHL[x]);if(!list.length)list=L0.slice();
 const L=pickNot(list,S.last);S.last=L;
 const words=Object.keys(PWD).filter(x=>x[0]===L&&pwOK(x)&&PWD[x].ch<=Math.max(CUR(),62));const w=!snd&&words.length?pick(words):'';const useS=!w;
 const pool=L0.filter(x=>x!==L&&!(/[ck]/.test(x)&&/[ck]/.test(L)));const ops=shuffle([L,...shuffle(pool).slice(0,byD(1,2,3))]);
 const q=useS?[T('S11T_ph_qs'),_(),PH31.snd(L)]:[T('S11T_ph_q'),_(),PH31.word(w)];
 P(useS?'這是哪一個字母的音？':'開頭的音，是哪一個字母？',q,sp);
 play.innerHTML=`<div class="s11ph">${owlCard(useS?`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#FFF3B0"/><path d="M40 30 V62 M40 30 L62 26 V58" stroke="#7A5CE0" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="34" cy="64" r="8" fill="#7A5CE0"/><circle cx="56" cy="60" r="8" fill="#7A5CE0"/></svg>`:pwCard(w))}${spk()}
  <div class="s11lets">${ops.map(x=>`<button class="s11let" data-l="${x}" aria-label="字母">${LOW(x)}</button>`).join('')}</div></div>`;
 $('.s11spk',play).onclick=()=>{sfx('pop');SAY(useS?[PH31.snd(L)]:[PH31.word(w)])};
 const bs=$$('.s11let',play);
 bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.l!==L){W(b);SAY([PH31.snd(b.dataset.l)]);return}OK(b,[T('S11T_ph_a'),_(200),PH31.snd(L),...(useS?[]:[_(200),PH31.word(w)])])});
 S.hint=m=>{if(m===1)PS(T('S11T_ph_h'),[T('S11T_ph_h'),_(200),...(useS?[PH31.snd(L)]:[PH31.word(w),_(300),PH31.snd(L)])]);else{PS(T('S11T_glow'));glowEl(bs.find(b=>b.dataset.l===L))}};
 S.__auto=()=>bs.find(b=>b.dataset.l===L).click()}

/* ---------- 4. 把音合起來 blend31 ---------- */
const BUB=['#FF9FC8','#FFD24D','#8FCBF5'];
function bBlend(play,sp){begin();const a=ARG('blend31');let list=listArg(a,x=>!!PWD[x]&&pwOK(x));
 if(!list.length){list=Object.keys(PWD).filter(x=>PWD[x].ch<=CUR()&&pwOK(x));if(!list.length)list=['sat']}
 const w=pickNot(list,S.last);S.last=w;const ls=[...w];const tapped=new Set();let merged=false;
 const ops=shuffle([w,...distractPW(w,byD(1,2,3))]);
 P('點一點，聽三個音',[T('S11T_bl_i')],sp);
 play.innerHTML=`<div class="s11bl">${owlCard(`<svg viewBox="0 0 100 100"><rect x="10" y="20" width="80" height="60" rx="12" fill="#FFFDF4"/><text x="50" y="66" font-size="40" text-anchor="middle" fill="#C9B8F0">?</text></svg>`)}
  <div class="s11bubs">${ls.map((l,i)=>`<button class="s11bub" data-i="${i}" style="--bc:${BUB[i%3]};--dl:${(i*.15).toFixed(2)}s" aria-label="音">${LOW(l,{c:'currentColor'})}</button>`).join('')}</div>
  <button class="btn s11mg" hidden>${esc('合起來')}</button><div class="s11pics"></div></div>`;
 const bubs=$$('.s11bub',play),mg=$('.s11mg',play),pics=$('.s11pics',play),bw=$('.s11bubs',play);
 const doMerge=()=>{if(merged||S.lock)return;merged=true;mg.hidden=true;bw.classList.add('m');try{tone(700,0,.12,'triangle',.08);tone(880,.12,.12,'triangle',.08)}catch(e){}
  SAY([T('S11T_bl_m'),_(200),...ls.map((l,i)=>i?[{pause:90},PH31.snd(l)]:[PH31.snd(l)]).flat()]);
  later(()=>{pics.innerHTML=ops.map((x,i)=>`<button class="s11pic" data-w="${x}" style="--dl:${(i*.08).toFixed(2)}s" aria-label="圖">${pwPic(x)}</button>`).join('');S.miss=0;P('合起來，是哪一張圖？',[T('S11T_bl_q')],true);
   $$('.s11pic',pics).forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.w!==w){W(b);return}const oc=$('.s11pc',play);if(oc)oc.innerHTML=pwCard(w);OK(b,[...PH31.blend(w)])})},RM()?300:1400)};
 bubs.forEach(b=>b.onclick=()=>{if(S.lock)return;const i=+b.dataset.i;b.classList.add('on');SAY([PH31.snd(ls[i])]);tapped.add(i);if(tapped.size>=ls.length&&!merged){mg.hidden=false;later(doMerge,900)}});
 mg.onclick=doMerge;
 S.hint=m=>{if(!merged){PS(T('S11T_bl_i'));glowEl(bubs.find(b=>!b.classList.contains('on')));return}
  if(m===1)PS(T('S11T_bl_h'),[T('S11T_bl_h'),_(200),...ls.map(l=>[PH31.snd(l),{pause:300}]).flat(),...ls.map(l=>[PH31.snd(l),{pause:60}]).flat()]);else{PS(T('S11T_glow'));glowEl($(`.s11pic[data-w="${w}"]`,pics))}};
 S.__auto=()=>{bubs.forEach(b=>b.click());doMerge();setTimeout(()=>{const b=$(`.s11pic[data-w="${w}"]`,pics);if(b)b.click()},RM()?500:1700)}}

/* ---------- 5. 十條和一塊 pv31（build:N 拼出數、read 數積木選數字、ten 一塊放滿十個變十條） ---------- */
const ROD=(a='')=>`<svg viewBox="0 0 20 100" ${a} aria-hidden="true">${Array.from({length:10},(_,i)=>`<rect x="2" y="${1+i*9.8}" width="16" height="9" rx="2" fill="#6FA8F0"/><rect x="4" y="${2.5+i*9.8}" width="5" height="2.2" rx="1" fill="#fff" opacity=".45"/>`).join('')}</svg>`;
const CUBE=(a='')=>`<svg viewBox="0 0 20 20" ${a} aria-hidden="true"><rect x="2" y="2" width="16" height="16" rx="3" fill="#FFB347"/><rect x="4" y="4" width="6" height="3" rx="1.5" fill="#fff" opacity=".5"/></svg>`;
const numHTML=n=>{const s=String(n);return s.length===2?`<b class="s11dg1">${s[0]}</b><b class="s11dg0">${s[1]}</b>`:`<b class="s11dg0">${s}</b>`};
const pvSay=(t,o,n)=>!o?`${t}條十條，就是${n}！`:!t?`${o}個一塊，就是${n}！`:`${t}條十條和${o}個一塊，就是${n}！`;
function bPv(play,sp){begin();let a=ARG('pv31');let mode=a.split(':')[0];if(!['build','read','ten'].includes(mode))mode=pick(['build','read','ten']);
 const lim=byD([11,39],[20,69],[30,99]);
 if(mode==='build'){let n=+(a.split(':')[1]);if(!(n>=1&&n<=100))n=rnd(lim[0],lim[1]);if(S.diff==='easy'&&n>49)n=rnd(lim[0],lim[1]);const tt=Math.floor(n/10),oo=n%10;let t=0,o=0;
  P(`拼出 <b class="kw s11num">${numHTML(n)}</b>`,[T('S11T_pv_b'),_(),NUMS(n)],sp);
  play.innerHTML=`<div class="s11pv"><div class="s11pvn">${numHTML(n)}</div><div class="s11tray"><div class="s11rods"></div><div class="s11cubes"></div></div>
   <div class="s11src"><button class="s11sr" data-k="t" aria-label="十條">${ROD()}<span>十條</span></button><button class="s11sr" data-k="o" aria-label="一塊">${CUBE()}<span>一塊</span></button></div></div>`;
  const rods=$('.s11rods',play),cubes=$('.s11cubes',play),tray=$('.s11tray',play);
  const draw=()=>{rods.innerHTML=Array.from({length:t},(_,i)=>`<span class="s11r1" data-i="${i}">${ROD()}</span>`).join('');cubes.innerHTML=Array.from({length:o},(_,i)=>`<span class="s11c1" data-i="${i}">${CUBE()}</span>`).join('');
   rods.classList.toggle('has',t>0);cubes.classList.toggle('has',o>0)};
  rods.setAttribute('role','button');rods.setAttribute('aria-label','拿掉一條十條');cubes.setAttribute('role','button');cubes.setAttribute('aria-label','拿掉一塊');
  rods.onclick=()=>{if(S.lock||t<=0)return;t--;try{sfx('pop')}catch(e){}draw()};cubes.onclick=()=>{if(S.lock||o<=0)return;o--;try{sfx('pop')}catch(e){}draw()};
  const check=()=>{if(t===tt&&o===oo){ding(tray);OK(tray,[pvSay(tt,oo,n)]);return}
   if(t>tt||(t===tt&&o>oo)){if(!check.w){check.w=1;PS(T('S11T_pv_less'))}}};
  $$('.s11sr',play).forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.k==='t'){if(t>=10){bump(b);return}t++;try{tone(520,0,.1,'triangle',.07)}catch(e){}}
   else{o++;try{tone(780,0,.08,'triangle',.06)}catch(e){}if(o>=10){o=0;t++;SAY([T('S11T_pv_full')])}}draw();check()});
  draw();
  S.hint=m=>{if(m===1)PS(T('S11T_pv_h'));else{PS(T('S11T_glow'));glowEl($(`.s11sr[data-k="${t<tt?'t':'o'}"]`,play))}};
  S.__auto=()=>{t=tt;o=oo;draw();check()};return}
 if(mode==='read'){const n=rnd(lim[0],Math.min(lim[1],99));const tt=Math.floor(n/10),oo=n%10;
  const alt=[oo*10+tt,n+10,n-10,n+1,n-1].filter(x=>x!==n&&x>0&&x<=100&&String(x).length>=1);const ops=shuffle([n,...shuffle([...new Set(alt)]).slice(0,2)]);
  P('這是多少？',[T('S11T_pv_r')],sp);
  play.innerHTML=`<div class="s11pv"><div class="s11tray ro"><div class="s11rods">${Array.from({length:tt},()=>`<span class="s11r1">${ROD()}</span>`).join('')}</div><div class="s11cubes">${Array.from({length:oo},()=>`<span class="s11c1">${CUBE()}</span>`).join('')}</div></div>
   <div class="s11nums">${ops.map(x=>`<button class="s11numb" data-n="${x}">${numHTML(x)}</button>`).join('')}</div></div>`;
  const bs=$$('.s11numb',play);bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==n){W(b);return}OK(b,[pvSay(tt,oo,n)])});
  S.hint=m=>{if(m===1)PS(T('S11T_pv_h'));else{PS(T('S11T_glow'));glowEl(bs.find(b=>+b.dataset.n===n))}};S.__auto=()=>bs.find(b=>+b.dataset.n===n).click();return}
 // ten：一塊一個一個放進框框，滿十個變十條
 const n=byD(10+rnd(1,5),10+rnd(1,9),20+rnd(1,9));const tt=Math.floor(n/10),oo=n%10;let placed=0,rodsDone=0;
 P('一個一個放進框框！',[T('S11T_pv_t')],sp);
 play.innerHTML=`<div class="s11pv"><div class="s11frame10">${Array.from({length:10},(_,i)=>`<i data-i="${i}"></i>`).join('')}</div><div class="s11tray ro"><div class="s11rods"></div><div class="s11cubes"></div></div>
  <div class="s11loose">${Array.from({length:n},(_,i)=>`<button class="s11lc" style="--rx:${rnd(-8,8)}deg" aria-label="一塊">${CUBE()}</button>`).join('')}</div><div class="s11nums"></div></div>`;
 const fr=$$('.s11frame10 i',play),lc=$$('.s11lc',play),rods=$('.s11rods',play),cubes=$('.s11cubes',play),nums=$('.s11nums',play);
 const ask=()=>{const ops=shuffle([n,...shuffle([oo*10+tt,n+10,n-1,n+1].filter(x=>x!==n&&x>0)).slice(0,2)]);cubes.innerHTML=Array.from({length:oo},()=>`<span class="s11c1">${CUBE()}</span>`).join('');
  lc.forEach(b=>b.remove());nums.innerHTML=ops.map(x=>`<button class="s11numb" data-n="${x}">${numHTML(x)}</button>`).join('');P('一共有幾個？',[T('S11T_pv_tq')],true);
  $$('.s11numb',nums).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==n){W(b);return}OK(b,[pvSay(tt,oo,n)])})};
 const put=b=>{if(S.lock||b.disabled||rodsDone>=tt)return;b.disabled=true;b.classList.add('gone');fr[placed].classList.add('on');placed++;try{tone(560+placed*40,0,.08,'triangle',.06)}catch(e){}SAY([NUMS(rodsDone*10+placed)]);
  if(placed>=10){placed=0;rodsDone++;later(()=>{fr.forEach(f=>f.classList.remove('on'));rods.insertAdjacentHTML('beforeend',`<span class="s11r1 s11new">${ROD()}</span>`);SAY([T('S11T_pv_full')]);if(rodsDone>=tt)later(ask,1200)},350)}};
 lc.forEach(b=>b.onclick=()=>put(b));
 {const f10=$('.s11frame10',play);f10.setAttribute('role','button');f10.setAttribute('aria-label','放進框框');f10.onclick=()=>{const b=lc.find(x=>!x.disabled);if(b)put(b)}}
 S.hint=m=>{if(rodsDone<tt){PS(T('S11T_pv_t'));if(m>=2)glowEl(lc.find(b=>!b.disabled))}else if(m===1)PS(T('S11T_pv_h'));else{PS(T('S11T_glow'));glowEl($(`.s11numb[data-n="${n}"]`,nums))}};
 S.__auto=()=>{lc.slice(0,tt*10).forEach(b=>{b.disabled=true});placed=0;rodsDone=tt;rods.innerHTML=Array.from({length:tt},()=>`<span class="s11r1">${ROD()}</span>`).join('');ask();setTimeout(()=>{const b=$(`.s11numb[data-n="${n}"]`,nums);if(b)b.click()},80)}}

/* ---------- 6. 湊十 ten31（9＋幾、8＋幾、7＋幾，一枚一枚往上數） ---------- */
function bTen(play,sp){begin();let a=ARG('ten31');let m=String(a).match(/^(\d)\+(\d)$/);let x,y;
 if(m){x=+m[1];y=+m[2]}else{const c=CUR();x=c<=62?9:c===63?pick([8,7]):pick([9,8,7]);y=rnd(11-x,9)}
 const s=x+y;let k=0;
 P(`<b class="kw">${x}＋${y}</b>`,[T('S11T_tn_q')],sp);
 play.innerHTML=`<div class="s11ten"><div class="s11eq">${x}＋${y}＝<b>？</b></div><div class="s11tfs"><div class="s11tf a">${Array.from({length:10},(_,i)=>`<i class="${i<x?'r':''}"></i>`).join('')}</div><div class="s11tf b">${Array.from({length:10},()=>'<i></i>').join('')}</div></div>
  <div class="s11dots">${Array.from({length:y},(_,i)=>`<button class="s11dot" data-i="${i}" aria-label="小圓點"></button>`).join('')}</div><div class="s11nums"></div></div>`;
 const fa=$$('.s11tf.a i',play),fb=$$('.s11tf.b i',play),ds=$$('.s11dot',play),nums=$('.s11nums',play);
 const ask=()=>{const ops=shuffle([s,...shuffle([s-1,s+1,s+2,s-2].filter(v=>v>10&&v!==s)).slice(0,2)]);nums.innerHTML=ops.map(v=>`<button class="s11numb" data-n="${v}">${numHTML(v)}</button>`).join('');P(`<b class="kw">${x}＋${y}＝？</b>`,[T('S11T_tn_ask')],true);
  $$('.s11numb',nums).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==s){W(b);return}$('.s11eq b',play).textContent=s;OK(b,[`${x}加${y}，等於${s}！`])})};
 const put=b=>{if(S.lock||b.disabled)return;b.disabled=true;b.classList.add('gone');const v=x+k+1;const cell=v<=10?fa[v-1]:fb[v-11];if(cell)cell.classList.add('bl');k++;try{tone(560+k*50,0,.08,'triangle',.06)}catch(e){}
  if(v===10){SAY([NUMS(10),_(150),T('S11T_tn_full')]);ding($('.s11tf.a',play))}else SAY([NUMS(v)]);if(k>=y)later(ask,900)};
 ds.forEach(b=>b.onclick=()=>put(b));
 S.hint=m=>{if(k<y){PS(T('S11T_tn_h'));if(m>=2)glowEl(ds.find(b=>!b.disabled))}else if(m===1)PS(T('S11T_tn_h'));else{PS(T('S11T_glow'));glowEl($(`.s11numb[data-n="${s}"]`,nums))}};
 S.__auto=()=>{ds.forEach(b=>{b.disabled=true});k=y;ask();setTimeout(()=>{const b=$(`.s11numb[data-n="${s}"]`,nums);if(b)b.click()},80)}}

/* ---------- 7. 一個一個畫下來 tally31（正字記號，畫面上不寫「畫記」） ---------- */
const TSTK=['M6 4 H34','M20 4 V36','M20 20 H32','M10 20 V36','M4 36 H36'];
const zheng=n=>{let o='';const g=Math.ceil(n/5);for(let j=0;j<g;j++){const m=Math.min(5,n-j*5);o+=`<svg viewBox="0 0 40 40" class="s11zh" aria-hidden="true">${TSTK.slice(0,m).map(d=>`<path d="${d}" stroke="#E8505A" stroke-width="4" stroke-linecap="round" fill="none"/>`).join('')}</svg>`}return o};
function bTally(play,sp){begin();const key=(X.TALLY31||{})[ARG('tally31')]?ARG('tally31'):pick(Object.keys(X.TALLY31||{desk:1}));const set=(X.TALLY31||{})[key]||[];
 let cnt;do{cnt=set.map(()=>rnd(2,byD(4,6,7)))}while(cnt.filter(c=>c===Math.max(...cnt)).length>1);
 const items=shuffle(cnt.map((c,i)=>Array.from({length:c},()=>i)).flat());const got=set.map(()=>0);let left=items.length;
 P('一個一個畫下來！',[T('S11T_ta_q')],sp);
 play.innerHTML=`<div class="s11ta"><div class="s11desk">${items.map((i,j)=>`<button class="s11ti" data-i="${i}" style="--rx:${rnd(-14,14)}deg" aria-label="${esc(set[i][0])}">${icn(set[i][1])}</button>`).join('')}</div>
  <div class="s11rows">${set.map((it,i)=>`<button class="s11trow" data-i="${i}" disabled><span class="s11th">${icn(it[1])}</span><span class="s11tz"></span></button>`).join('')}</div><div class="s11nums"></div></div>`;
 const rows=$$('.s11trow',play),its=$$('.s11ti',play),nums=$('.s11nums',play);const mx=cnt.indexOf(Math.max(...cnt)),mn=Math.min(...cnt);
 const more=()=>{const d=cnt[mx]-mn;const ops=shuffle([d,...shuffle([d+1,d+2,d-1].filter(v=>v>0&&v!==d)).slice(0,2)]);nums.innerHTML=ops.map(v=>`<button class="s11numb" data-n="${v}">${numHTML(v)}</button>`).join('');P('多幾個？',[T('S11T_ta_more')],true);
  $$('.s11numb',nums).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==d){W(b);return}OK(b,[`多${d}個！`])});S.hint=m=>{if(m===1)PS(T('S11T_ta_h2'));else{PS(T('S11T_glow'));glowEl($(`.s11numb[data-n="${d}"]`,nums))}}};
 const askMost=()=>{rows.forEach(r=>r.disabled=false);P('哪一樣最多？',[T('S11T_ta_most')],true);
  rows.forEach(r=>r.onclick=()=>{if(S.lock)return;if(+r.dataset.i!==mx){W(r);return}if(S.diff==='hard'&&!r.__m){r.__m=1;ding(r);SAY([T('S11T_ta_a')]);later(more,1300);return}ding(r);OK(r,[T('S11T_ta_a'),_(200),T(`S11T_ta_${key}_${mx}`)])});
  S.hint=m=>{if(m===1)PS(T('S11T_ta_h'));else{PS(T('S11T_glow'));glowEl(rows[mx])}}};
 its.forEach(b=>b.onclick=()=>{if(S.lock||b.disabled)return;const i=+b.dataset.i;b.disabled=true;b.classList.add('gone');got[i]++;$('.s11tz',rows[i]).innerHTML=zheng(got[i]);try{tone(640+got[i]*40,0,.08,'triangle',.06)}catch(e){}left--;if(left<=0)later(askMost,500)});
 S.hint=m=>{PS(T('S11T_ta_q'));if(m>=2)glowEl(its.find(b=>!b.disabled))};
 S.__auto=()=>{its.forEach(b=>b.click());setTimeout(()=>{rows[mx].click();if(S.diff==='hard')setTimeout(()=>{const d=cnt[mx]-mn;const b=$(`.s11numb[data-n="${d}"]`,nums);if(b)b.click()},RM()?400:1600)},RM()?300:700)}}

/* ---------- 8. 第幾排第幾個 seat31（黑板在前面；排從前面數、個從左邊數） ---------- */
function bSeat(play,sp){begin();const a=ARG('seat31');if(a==='form')return bForm(play,sp);const R=byD(3,4,4),C=byD(3,4,5);const who=a==='who';
 let m=String(a).match(/^(\d)-(\d)$/);let r=m?Math.min(+m[1],R):rnd(1,R),c=m?Math.min(+m[2],C):rnd(1,C);if(who){r=rnd(1,R);c=rnd(1,C)}
 const showR=S.diff!=='hard',showC=S.diff==='easy';
 const kids=['kitten','squirrel','duck','hedgehog','dog','pig','bear','frog'];
 play.innerHTML=`<div class="s11seat"><div class="s11board s11stage"><span>${icn('🎭')}</span></div><div class="s11grid" style="--cols:${C}">
  ${showC?`<i></i>${Array.from({length:C},(_,j)=>`<i class="s11cn">${j+1}</i>`).join('')}`:''}
  ${Array.from({length:R},(_,i)=>`${showR?`<i class="s11rn">${i+1}</i>`:(showC?'<i></i>':'')}${Array.from({length:C},(_,j)=>{const me=who&&i+1===r&&j+1===c;const oth=!me&&Math.random()<.3;return `<button class="s11dk${me?' who':''}" data-r="${i+1}" data-c="${j+1}" aria-label="座位">${me?`<span class="s11kid">${body('bunny')}</span>`:oth?`<span class="s11kid">${body(pick(kids))}</span>`:''}<i class="s11tb"></i></button>`}).join('')}`).join('')}</div><div class="s11nums"></div></div>`;
 if(!showR&&!showC)$('.s11grid',play).classList.add('nolab');else if(!showC)$('.s11grid',play).classList.add('rlab');
 const dks=$$('.s11dk',play),nums=$('.s11nums',play);
 if(who){let step=0;const askN=()=>{const n=step===0?R:C;nums.innerHTML=Array.from({length:n},(_,i)=>`<button class="s11numb" data-n="${i+1}">${i+1}</button>`).join('');
   P(step===0?'小兔坐在第幾排？':'小兔坐在第幾個？',[step===0?T('S11T_st_wr'):T('S11T_st_wc')],step===0?sp:true);
   $$('.s11numb',nums).forEach(b=>b.onclick=()=>{if(S.lock)return;const want=step===0?r:c;if(+b.dataset.n!==want){W(b);return}
    if(step===0){ding(b);step=1;SAY([`第${r}排`]);later(askN,700)}else OK(b,[`第${r}排、第${c}個！`])})};
  askN();S.hint=m=>{if(m===1)PS(T('S11T_st_h'),[T('S11T_st_i'),_(200),T('S11T_st_h')]);else{PS(T('S11T_glow'));glowEl($(`.s11numb[data-n="${step===0?r:c}"]`,nums))}};
  S.__auto=()=>{const tap=n=>{const b=$(`.s11numb[data-n="${n}"]`,nums);if(b)b.click()};if(step===1){tap(c);return}tap(r);setTimeout(()=>{if(step===1)tap(c)},RM()?800:900)};return}
 P(`坐到 <b class="kw">第${r}排・第${c}個</b>`,[T('S11T_st_i'),_(),`請坐到第${r}排、第${c}個！`],sp);
 dks.forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.r!==r||+b.dataset.c!==c){W(b);return}
  b.insertAdjacentHTML('afterbegin',`<span class="s11kid me">${heroSVG()}</span>`);OK(b,[T('S11T_st_ok'),_(150),`第${r}排、第${c}個！`])});
 S.hint=m=>{if(m===1)PS(T('S11T_st_h'));else{PS(T('S11T_glow'));glowEl(dks.find(b=>+b.dataset.r===r&&+b.dataset.c===c))}};
 S.__auto=()=>dks.find(b=>+b.dataset.r===r&&+b.dataset.c===c).click()}

/* ---------- 9. 下課十分鐘 clk31（長針往前撥兩大格；困難級再問幾點幾分） ---------- */
const clockSVG=(h,mm,hi)=>{const ha=(h%12+mm/60)*30,ma=mm*6;return `<svg viewBox="0 0 200 200" class="s11ck" aria-hidden="true"><circle cx="100" cy="100" r="94" fill="#FFD24D"/><circle cx="100" cy="100" r="84" fill="#FFFDF4"/>
 ${hi?`<path d="M100 100 L${100+80*Math.sin(ma*Math.PI/180)} ${100-80*Math.cos(ma*Math.PI/180)} A80 80 0 0 1 ${100+80*Math.sin((ma+60)*Math.PI/180)} ${100-80*Math.cos((ma+60)*Math.PI/180)}Z" fill="#9FDB8A" opacity=".45"/>`:''}
 ${Array.from({length:60},(_,i)=>{const a=i*6*Math.PI/180,b=i%5===0;const r1=b?70:76;return `<line x1="${100+r1*Math.sin(a)}" y1="${100-r1*Math.cos(a)}" x2="${100+82*Math.sin(a)}" y2="${100-82*Math.cos(a)}" stroke="${b?'#7A5CE0':'#C9B8F0'}" stroke-width="${b?4:2}" stroke-linecap="round"/>`}).join('')}
 ${Array.from({length:12},(_,i)=>{const n=i+1,a=n*30*Math.PI/180;return `<text x="${100+58*Math.sin(a)}" y="${100-58*Math.cos(a)+7}" font-size="20" text-anchor="middle" fill="#3A2A6A" font-family="var(--latin)">${n}</text>`}).join('')}
 <g class="s11hh" style="transform:rotate(${ha}deg)"><rect x="96" y="52" width="8" height="52" rx="4" fill="#E8505A"/></g><g class="s11mh" style="transform:rotate(${ma}deg)"><rect x="97" y="26" width="6" height="78" rx="3" fill="#4A6AD0"/><circle cx="100" cy="26" r="7" fill="#4A6AD0" opacity=".35"/></g><circle cx="100" cy="100" r="7" fill="#7A5CE0"/></svg>`};
function bClk(play,sp){begin();const hard=S.diff==='hard';const h=pick([8,9,10,11,1,2]);const m0=hard?pick([0,30]):0;let step=0;
 P(`<b class="kw">${h}:${String(m0).padStart(2,'0')}</b> 休息一下`,[`現在是${h}點${m0?m0+'分':''}。`,_(200),T('S11T_ck_q')],sp);
 play.innerHTML=`<div class="s11clk"><div class="s11ckw">${clockSVG(h,m0,S.diff==='easy')}<button class="s11mhb" aria-label="長針"></button></div><div class="s11nums"></div></div>`;
 const mh=$('.s11mh',play),btn=$('.s11mhb',play),nums=$('.s11nums',play);
 const fin=()=>{const mm=m0+10;if(!hard){try{sfx('ding22');tone(880,.1,.4,'sine',.08)}catch(e){}OK($('.s11ckw',play),[T('S11T_ck_2')]);return}
  SAY([T('S11T_ck_2')]);later(()=>{const lab=(hh,m)=>`${hh}:${String(m).padStart(2,'0')}`;const ops=shuffle([[h,mm],[h,mm+10],[h===12?1:h+1,mm]]);nums.innerHTML=ops.map(([hh,m])=>`<button class="s11numb s11tm2" data-v="${hh}-${m}">${lab(hh,m)}</button>`).join('');
   P('現在是幾點幾分？',[T('S11T_ck_hq')],true);$$('.s11numb',nums).forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.v!==`${h}-${mm}`){W(b);return}OK(b,[`${h}點${mm}分！`])})},1600)};
 const tap=()=>{if(S.lock||step>=2)return;step++;mh.style.transform=`rotate(${(m0+step*5)*6}deg)`;try{tone(700,0,.06,'square',.05)}catch(e){}
  if(step===1)SAY([T('S11T_ck_1')]);else later(fin,500)};
 btn.onclick=tap;$('.s11ck',play).addEventListener('click',tap);
 S.hint=mm=>{if(step<2){PS(T('S11T_ck_h'));if(mm>=2)glowEl(btn)}else{PS(T('S11T_glow'));glowEl($(`.s11numb[data-v="${h}-${m0+10}"]`,nums))}};
 S.__auto=()=>{tap();tap();if(hard)setTimeout(()=>{const b=$(`.s11numb[data-v="${h}-${m0+10}"]`,nums);if(b)b.click()},RM()?900:2400)}}

/* ---------- 10. 整理書包 bag31（sched 照課表放、heavy 重的靠背＋兩邊肩帶、name 剪刀收好＋貼名字） ---------- */
const BAGSVG=(cls='')=>{const g=uid();return `<svg viewBox="0 0 120 130" class="s11bagsvg ${cls}" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9FB8"/><stop offset="1" stop-color="#E86A8A"/></linearGradient></defs>
 <path d="M38 30 Q38 8 60 8 Q82 8 82 30" stroke="#C84A6A" stroke-width="7" fill="none"/><rect x="14" y="26" width="92" height="100" rx="22" fill="url(#${g})"/><rect x="24" y="66" width="72" height="44" rx="12" fill="#FFB8C8"/><rect x="52" y="60" width="16" height="12" rx="4" fill="#FFD24D"/><rect x="20" y="32" width="10" height="80" rx="5" fill="#fff" opacity=".25"/></svg>`};
function bBag(play,sp){begin();let a=ARG('bag31');if(!['sched','heavy','name'].includes(a))a=pick(['sched','heavy']);const B=X.BAG31||{need:[],toy:[]};
 if(a==='sched'){const need=B.need.map((x,i)=>[...x,i]);const sch=shuffle(need.slice()).slice(0,byD(2,3,3));const no=shuffle(need.filter(x=>!sch.includes(x))).slice(0,byD(1,2,2));const toy=shuffle(B.toy.map((x,i)=>[...x,i])).slice(0,1);
  const desk=shuffle([...sch.map(x=>[...x,'s']),...no.map(x=>[...x,'n']),...toy.map(x=>[...x,'t'])]);let left=sch.length;
  P('照課表，把要用的放進書包！',[T('S11T_bg_q')],sp);
  play.innerHTML=`<div class="s11bag"><div class="s11sch"><b>${icn('📅')}</b>${sch.map(x=>`<span class="s11si">${icn(x[1])}</span>`).join('')}</div><div class="s11bagrow"><div class="s11bagw">${BAGSVG()}</div>
   <div class="s11desk2">${desk.map((x,j)=>`<button class="s11bi" data-k="${x[3]}" data-j="${j}" aria-label="${esc(x[0])}">${icn(x[1])}<small>${esc(x[0])}</small></button>`).join('')}</div></div></div>`;
  const bw=$('.s11bagw',play),bis=$$('.s11bi',play);
  const put=b=>{if(S.lock||b.disabled)return;const x=desk[+b.dataset.j];if(x[3]==='t'){bump(b);W(b);SAY([T('S11T_bg_toy')]);return}if(x[3]==='n'){bump(b);W(b);SAY([T('S11T_bg_no')]);return}
   b.disabled=true;b.classList.add('gone');ding(null);bw.classList.remove('s11gulp');void bw.offsetWidth;bw.classList.add('s11gulp');SAY([T('S11T_bg_need_'+x[2])]);left--;if(!left)OK(bw,[T('S11T_bg_done')])};
  bis.forEach(b=>drag(b,{targets:()=>[bw],onDrop:()=>put(b),onTap:()=>put(b),canStart:()=>!b.disabled}));
  S.hint=m=>{if(m===1)PS(T('S11T_bg_h1'));else{PS(T('S11T_glow'));glowEl(bis.find(b=>!b.disabled&&desk[+b.dataset.j][3]==='s'))}};
  S.__auto=()=>bis.filter(b=>desk[+b.dataset.j][3]==='s').forEach(put);return}
 if(a==='heavy'){let step=0,straps=new Set();
  P('最重的課本放哪一邊？',[T('S11T_bg_heavy')],sp);
  play.innerHTML=`<div class="s11bag hv"><div class="s11book">${icn('📚')}</div><div class="s11sec"><button class="s11side" data-s="back"><span class="s11back">${icn('🧍')}</span><b>${esc(T('S11T_bg_lb_back'))}</b></button><div class="s11bagw">${BAGSVG()}</div><button class="s11side" data-s="front"><b>${esc(T('S11T_bg_lb_front'))}</b></button></div>
   <div class="s11straps" hidden><button class="s11strap l" aria-label="左邊肩帶"></button><span class="s11hero">${heroSVG()}</span><button class="s11strap r" aria-label="右邊肩帶"></button></div></div>`;
  const sides=$$('.s11side',play),sw=$('.s11straps',play),stp=$$('.s11strap',play);
  sides.forEach(b=>b.onclick=()=>{if(S.lock||step)return;if(b.dataset.s!=='back'){W(b);SAY([T('S11T_bg_front')]);return}step=1;ding(b);SAY([T('S11T_bg_back')]);$('.s11book',play).classList.add('in');
   later(()=>{$('.s11sec',play).hidden=true;sw.hidden=false;S.miss=0;P('兩邊肩帶都背好！',[T('S11T_bg_strap')],true)},1400)});
  stp.forEach(b=>b.onclick=()=>{if(S.lock||!step)return;b.classList.add('on');straps.add(b);try{sfx('pop')}catch(e){}if(straps.size>=2)OK(sw,[T('S11T_bg_done')])});
  S.hint=m=>{if(!step){if(m===1)PS(T('S11T_bg_heavy'));else{PS(T('S11T_glow'));glowEl(sides[0])}}else glowEl(stp.find(b=>!b.classList.contains('on')))};
  S.__auto=()=>{sides[0].click();setTimeout(()=>stp.forEach(b=>b.click()),RM()?400:1700)};return}
 // name：剪刀收進筆盒，再貼名字貼紙
 const its=[['課本','📖'],['彩色筆','🖍️'],['水壺','🥤'],['聯絡簿','📒']].slice(0,byD(2,3,4));let sc=false;let left=its.length;const nm=(String(S.name||'').trim()||'').slice(0,4);
 P('剪刀先收進筆盒！',[T('S11T_bg_sc')],sp);
 play.innerHTML=`<div class="s11bag nm"><div class="s11scw"><button class="s11scis" aria-label="剪刀">${icn('✂️')}</button><span class="s11case">${icn('✏️')}<small>筆盒</small></span></div>
  <div class="s11desk2">${its.map((x,j)=>`<button class="s11bi" data-j="${j}" disabled aria-label="${esc(x[0])}">${icn(x[1])}<small>${esc(x[0])}</small><i class="s11lab" hidden>${nm?esc(nm):'★'}</i></button>`).join('')}</div></div>`;
 const scis=$('.s11scis',play),cs=$('.s11case',play),bis=$$('.s11bi',play);
 const doSc=()=>{if(S.lock||sc)return;sc=true;scis.classList.add('gone');cs.classList.add('on');ding(cs);SAY([T('S11T_bg_scok')]);bis.forEach(b=>b.disabled=false);later(()=>{S.miss=0;P('貼上名字貼紙！',[T('S11T_bg_name')],true)},1300)};
 drag(scis,{targets:()=>[cs],onDrop:doSc,onTap:doSc,canStart:()=>!sc});
 bis.forEach(b=>b.onclick=()=>{if(S.lock||b.disabled||!sc)return;b.disabled=true;$('.s11lab',b).hidden=false;try{sfx('pop')}catch(e){}left--;if(!left)OK($('.s11desk2',play),[T('S11T_bg_done')])});
 S.hint=m=>{if(!sc){PS(T('S11T_bg_sc'));if(m>=2)glowEl(scis)}else{PS(T('S11T_bg_name'));if(m>=2)glowEl(bis.find(b=>!b.disabled))}};
 S.__auto=()=>{doSc();setTimeout(()=>bis.forEach(b=>b.click()),RM()?300:1400)}}

/* ---------- 11. 可以／不可以 ok31（舉手可以、搖頭不可以） ---------- */
function bOk(play,sp){begin();const key=String((X.OK31||{})[ARG('ok31')]?ARG('ok31'):CUR());const L=((X.OK31||{})[key]||[]).map((x,i)=>[...x,i]);
 const n=byD(3,3,4);let cards;do{cards=shuffle(L.slice()).slice(0,n)}while(L.length>=4&&(!cards.some(c=>c[1])||!cards.some(c=>!c[1])));
 let k=0;
 play.innerHTML=`<div class="s11okq"><div class="s11okc"></div><div class="s11okb"><button class="s11yes" data-v="1">${icn('🙋')}<b>${esc(T('S11T_ok_y'))}</b></button><button class="s11no" data-v="0">${icn('🙅')}<b>${esc(T('S11T_ok_n'))}</b></button></div><div class="s11okd">${cards.map(()=>'<i></i>').join('')}</div></div>`;
 const cw=$('.s11okc',play),bs=$$('.s11okb button',play),dd=$$('.s11okd i',play);
 const show=first=>{const c=cards[k];cw.innerHTML=`<div class="s11card" style="--dl:0s"><span>${icn(c[2])}</span><p>${esc(c[0])}</p></div>`;dd.forEach((d,j)=>d.classList.toggle('now',j===k));S.miss=0;
  P('可以嗎？',first?[T('S11T_ok_q'),_(),T(`S11T_ok_${key}_${c[3]}`)]:[T(`S11T_ok_${key}_${c[3]}`)],true)};
 bs.forEach(b=>b.onclick=()=>{if(S.lock||!cards[k])return;const c=cards[k];if(+b.dataset.v!==c[1]){W($('.s11card',cw)||b);return}
  ding(b);dd[k].classList.add('on');k++;setTimeout(()=>b.classList.remove('s11ok'),700);
  if(k>=cards.length){OK(b,[c[1]?T('S11T_ok_a1'):T('S11T_ok_a0')]);return}SAY([c[1]?T('S11T_ok_a1'):T('S11T_ok_a0')]);later(()=>show(false),1300)});
 show(true);
 S.hint=m=>{if(m===1)PS(T('S11T_ok_h'));else{PS(T('S11T_glow'));glowEl(bs.find(b=>+b.dataset.v===cards[k][1]))}};
 S.__auto=async()=>{for(let g=0;g<6&&k<cards.length&&!S.lock;g++){bs.find(b=>+b.dataset.v===cards[k][1]).click();await new Promise(r=>setTimeout(r,RM()?250:1400))}}}

/* ---------- 12. 先做什麼、再做什麼 order31 ---------- */
function bOrder(play,sp){begin();const key=(X.ORDER31||{})[ARG('order31')]?ARG('order31'):pick(Object.keys(X.ORDER31||{recess:1}));const L=((X.ORDER31||{})[key]||[]).slice(0,byD(3,4,4)).map((x,i)=>[...x,i]);
 let cards;do{cards=shuffle(L.slice())}while(cards.every((c,i)=>c[2]===i));let k=0;
 P('先做什麼、再做什麼？',[T('S11T_or_q')],sp);
 play.innerHTML=`<div class="s11or"><div class="s11slots">${L.map((_,i)=>`<span class="s11os" data-i="${i}"><i>${i+1}</i></span>`).join('')}</div><div class="s11ocs">${cards.map(c=>`<button class="s11oc" data-i="${c[2]}" aria-label="${esc(c[0])}">${icn(c[1])}<small>${esc(c[0])}</small></button>`).join('')}</div></div>`;
 const sl=$$('.s11os',play),cs=$$('.s11oc',play);
 const put=b=>{if(S.lock||b.disabled)return;if(+b.dataset.i!==k){bump(b);W(b);return}b.disabled=true;b.classList.add('gone');sl[k].innerHTML=`<i>${k+1}</i>${icn(L[k][1])}<small>${esc(L[k][0])}</small>`;sl[k].classList.add('on');
  SAY([T(`S11T_or_${key}_${k}`)]);try{tone(600+k*80,0,.1,'triangle',.07)}catch(e){}k++;S.miss=0;if(k>=L.length)OK($('.s11slots',play),[T('S11T_or_a')])};
 cs.forEach(b=>drag(b,{targets:()=>k<L.length?[sl[k]]:[],onDrop:()=>put(b),onTap:()=>put(b),canStart:()=>!b.disabled}));
 S.hint=m=>{if(m===1)PS(T('S11T_or_h'));else{PS(T('S11T_glow'));glowEl(cs.find(b=>+b.dataset.i===k))}};
 S.__auto=()=>{for(let g=0;g<L.length;g++){const b=cs.find(x=>+x.dataset.i===k);if(b)put(b)}}}

/* ---------- 13. 座位號碼 num31（一百以內的順序） ---------- */
function bNum(play,sp){begin();let st=+ARG('num31');if(!(st>=0&&st<=90))st=pick([10,20,30,40,50,60,70,80]);if(S.diff==='easy')st=Math.min(st,40);
 const ns=Array.from({length:10},(_,i)=>st+i+1);const nb=byD(2,3,4);const blanks=shuffle(ns.slice(1)).slice(0,nb).sort((a,b)=>a-b);
 const deco=S.diff==='easy'?[]:[pick([st-1>0?st-1:st+12,st+12,st+15].filter(x=>x>0&&!ns.includes(x)))];
 const cards=shuffle([...blanks,...deco]);let left=blanks.length;
 P('把號碼卡放回去！',[T('S11T_nm_q')],sp);
 play.innerHTML=`<div class="s11nm"><div class="s11cub">${ns.map(n=>`<span class="s11cb${blanks.includes(n)?' bl':''}" data-n="${n}"><b>${blanks.includes(n)?'':n}</b><i></i></span>`).join('')}</div><div class="s11nums">${cards.map(n=>`<button class="s11numb" data-n="${n}">${n}</button>`).join('')}</div></div>`;
 const cbs=$$('.s11cb.bl',play),bs=$$('.s11numb',play);
 const put=(b,t)=>{if(S.lock||b.disabled)return;const n=+b.dataset.n;const tgt=t&&+t.dataset.n===n?t:cbs.find(x=>+x.dataset.n===n&&!x.classList.contains('ok'));if(!tgt||(t&&+t.dataset.n!==n)){bump(b);W(b);return}
  b.disabled=true;b.classList.add('gone');tgt.classList.add('ok');$('b',tgt).textContent=n;SAY([NUMS(n)]);try{tone(620,0,.08,'triangle',.06)}catch(e){}left--;S.miss=0;if(!left)OK($('.s11cub',play),[T('S11T_nm_a')])};
 bs.forEach(b=>drag(b,{targets:()=>cbs.filter(x=>!x.classList.contains('ok')),onDrop:t=>put(b,t),onTap:()=>put(b,null),canStart:()=>!b.disabled}));
 S.hint=m=>{if(m===1)PS(T('S11T_nm_h'));else{PS(T('S11T_glow'));const t=cbs.find(x=>!x.classList.contains('ok'));if(t)glowEl(bs.find(b=>+b.dataset.n===+t.dataset.n))}};
 S.__auto=()=>bs.filter(b=>blanks.includes(+b.dataset.n)).forEach(b=>put(b,null))}

/* ---------- 14. 第 10 關大冒險 quest31 ---------- */
const QD=X.QUEST31||{};
const bgArt=k=>{try{if(typeof CHBG!=='undefined'&&CHBG[k]){const s=CHBG[k](800,500);if(s)return `<div class="q9bgimg" style="--vl:.34"><svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${s}</svg></div>`}}catch(e){}return ''};
BUILD.quest31=function(play,sp,arg){const a=String(arg||ARG('quest31')||'61');const ch=QD[a]?+a:(QD[String(CHN())]?CHN():61);const QQ=QD[String(ch)];S.ans=null;S.revKey=null;S.__auto=null;
 let i=0,alive=true,busy=false,fast=false;
 play.innerHTML=`<div class="q9wrap s11q"><div class="q9dots">${QQ.steps.map(()=>'<i></i>').join('')}</div><div class="q9main"></div></div>`;
 const main=$('.q9main',play),dots=$$('.q9dots i',play);
 const L=id=>T(id)||id;const sid=(n,x)=>`S11Q_${ch}_${n}${x||''}`;
 const prompt=(parts,cap)=>{setPrompt(`<span class="qtag" style="--tagc:#FFE27A">大冒險</span>${esc(cap)}`,parts,!fast)};
 const succ=async(el,after)=>{if(busy)return;busy=true;try{sfx('ding22')}catch(e){}if(el)el.classList.add('s9ok','s11ok');try{if(!RM()&&el)burstEl(el,6)}catch(e){}dots[i]&&dots[i].classList.add('on');
  if(after){const wt=ms=>new Promise(r=>setTimeout(r,ms));const pa=Array.isArray(after)?after:[after];await Promise.race([Promise.all([Promise.resolve(say(pa)).catch(()=>{}),wt(fast?40:1600)]),wt(fast?40:4200)])}if(!main.isConnected){alive=false;return}
  await new Promise(r=>setTimeout(r,fast?20:300));if(!alive||!main.isConnected)return;i++;busy=false;if(i<QQ.steps.length)run();else fin()};
 const miss=el=>{try{wrong(el)}catch(e){}};
 const bg=()=>{let k=QQ.bg;try{if(typeof window.__s11scene==='function')k=window.__s11scene(ch,i)}catch(e){}return bgArt(k)};
 function fit(){try{const sc=main.querySelector('.q9sc');if(!sc)return;const r=main.getBoundingClientRect();
   // iPhone 橫放：從題目列下面一直用到畫面底（中間沒有角色擋住，左右留給小動物和主角），不蓋到題目；「點一點」「選一個」寬寬一排
   if(innerHeight<=500&&innerWidth>innerHeight){const tap=sc.matches('.s11qt,.s11qo');const h0=Math.max(110,innerHeight-r.top-10),w0=main.clientWidth-4;main.style.alignItems='flex-start';const w1=Math.min(w0,tap?Math.max(400,Math.min(720,innerWidth-220)):h0*1.75);const h1=tap?Math.min(h0,200):Math.min(h0,w1/1.6);sc.style.width=Math.floor(w1)+'px';sc.style.height=Math.floor(h1)+'px';sc.style.aspectRatio='auto';sc.style.marginRight=tap?'50px':'';return}main.style.alignItems='';sc.style.marginRight='';
   const aw=r.width-4;const ah=r.height>=160?r.height-4:Math.max(160,innerHeight-r.top-12);const port=innerWidth<innerHeight;const k=port?1.05:1.6;let w=Math.min(aw,ah*k,port?9999:880);sc.style.width=Math.floor(w)+'px';sc.style.height=Math.floor(Math.min(ah,w/k))+'px';sc.style.aspectRatio='auto'}catch(e){}}
 const onRz=()=>{if(!play.isConnected){removeEventListener('resize',onRz);return}fit()};addEventListener('resize',onRz);
 try{const ro=new ResizeObserver(()=>{if(!main.isConnected){ro.disconnect();return}requestAnimationFrame(fit)});ro.observe(main)}catch(e){}   // 題目區放好位置以後再量一次
 function run(){const s=QQ.steps[i];S.miss=0;dots.forEach((d,j)=>{d.classList.toggle('on',j<i);d.classList.toggle('now',j===i)});main.innerHTML='';S.__step=null;
  prompt([L(sid(i+1))],s.cap);({tap:stTap,opt:stOpt,zpic:stZpic,ph:stPh,bag:stBag,clk:stClk,count:stCount,badge:stBadge})[s.k](s);fit()}
 // 選一個：上面（橫放手機在左邊）是要讀的注音卡／圖卡＋喇叭，下面三張卡橫排；主角右下角本來就有一個，框裡不再畫
 function optBox(items,want,onOK,wl,cls,ask){main.innerHTML=`<div class="q9sc q9opt s11qo ${cls||'s11qg'}">${bg()}${ask?`<div class="s11qask">${ask}</div>`:''}<div class="q9opts">${items.map((h,k)=>`<button class="q8opt q9o" data-k="${k}">${h}</button>`).join('')}</div></div>`;
  const bs=$$('.q9o',main);bs.forEach(b=>b.onclick=()=>{if(busy||S.lock)return;if(+b.dataset.k!==want){miss(b);if(wl)try{say(Array.isArray(wl)?wl:[wl])}catch(e){}return}onOK(b)});
  S.hint=m=>{if(m===1)PS(L(sid(i+1)));else{PS(T('S11T_glow'));glowEl(bs[want])}};S.__step=()=>bs[want].click();return bs}
 function stOpt(s){const want=s.o.findIndex(o=>o[2]);optBox(s.o.map((o,k)=>`<span class="q9oi">${icn(o[0])}</span><span>${esc(L(sid(i+1,'o'+k)))}</span>`),want,b=>succ(b,L(sid(i+1,'a'))),s.w?L(sid(i+1,'w')):'')}
 function stZpic(s){let pool=(s.ws||[]).filter(x=>ZYD[x]);const w=pick(pool);let ops;
  if(s.tone){const p=TPAIR(w);ops=shuffle([w,p].filter(Boolean))}else ops=shuffle([w,...shuffle(pool.filter(x=>x!==w&&ZYD[x].p!==ZYD[w].p)).slice(0,2)]);
  optBox(ops.map(x=>`<span class="q9oi">${zyPic(x)}</span>`),ops.indexOf(w),b=>succ(b,[ZW(w),{pause:150},X.ZYL&&X.ZYL[w]||(w.length>1?w+'！':'')]),'','s11qz',`<div class="s11qzc">${zyV(ZYD[w].z)}</div>`)}
 function stPh(s){const ls=(s.l||lets()).filter(l=>PHL[l]);const L0=pick(ls);const words=Object.keys(PWD).filter(x=>x[0]===L0&&pwOK(x));const w=words.length?pick(words):'';
  const ops=shuffle([L0,...shuffle(Object.keys(PHL).filter(x=>x!==L0&&PHL[x]<=ch&&!(/[ck]/.test(x)&&/[ck]/.test(L0)))).slice(0,2)]);
  optBox(ops.map(x=>`<span class="s11qlet">${x}</span>`),ops.indexOf(L0),b=>succ(b,[PH31.snd(L0),...(w?[{pause:150},PH31.word(w)]:[])]),'','s11qph',`<div class="s11qpc">${w?pwCard(w):''}</div>`);
  const sc=$('.s11qask',main);const sp2=document.createElement('button');sp2.className='s11spk s11qspk';sp2.innerHTML=icn('🔊');sp2.setAttribute('aria-label','再聽一次');sp2.onclick=()=>{sfx('pop');SAY([w?PH31.word(w):PH31.snd(L0)])};sc.appendChild(sp2);
  prompt([L(sid(i+1)),{pause:300},w?PH31.word(w):PH31.snd(L0)],s.cap)}
 // 圖示：'st:…' 消化道五站（B32 的 ART32.piece，沒有用 n32a2 的）、'tt:…' 刷牙四個面；其他照舊
 const tapIc=c=>{try{const m=String(c).match(/^(st|tt):(\w+)$/);if(m){const q=window.__s12t;const v=q&&(m[1]==='st'?q.stIcon:q.toothIcon)(m[2]);if(v)return v}}catch(e){}return icn(c)};
 function stTap(s){main.innerHTML=`<div class="q9sc q9opt s11qt">${bg()}<div class="s11qts">${s.items.map((it,k)=>`<button class="s11qti" data-k="${k}" style="--dl:${(k*.12).toFixed(2)}s" aria-label="${esc(it[1])}">${tapIc(it[0])}<small>${esc(it[1])}</small></button>`).join('')}</div></div>`;
  const ts=$$('.s11qti',main);let left=ts.length;ts.forEach(b=>b.onclick=()=>{if(busy||b.classList.contains('on'))return;b.classList.add('on');left--;try{tone(560+(ts.length-left)*90,0,.12,'triangle',.08)}catch(e){}
   if(new Set(s.items.map(x=>x[1])).size>1)SAY([s.items[+b.dataset.k][1]]);if(!left)succ($('.s11qts',main),L(sid(i+1,'a')))});
  S.hint=m=>{PS(T('S11Q_tapw'));if(m>=2)glowEl(ts.find(b=>!b.classList.contains('on')))};S.__step=()=>ts.forEach(b=>b.click())}
 function stBag(s){const B=X.BAG31||{need:[],toy:[]};const need=shuffle(B.need.map((x,k)=>[...x,k])).slice(0,3);const toy=pick(B.toy);const all=shuffle([...need.map(x=>[...x,1]),[...toy,-1,0]]);let left=need.length;
  main.innerHTML=`<div class="q9sc q9opt s11qb">${bg()}<div class="s11sch sm"><b>${icn('📅')}</b>${need.map(x=>`<span class="s11si">${icn(x[1])}</span>`).join('')}</div><div class="s11bagrow"><div class="s11bagw">${BAGSVG()}</div><div class="s11desk2">${all.map((x,k)=>`<button class="s11bi" data-k="${k}" aria-label="${esc(x[0])}">${icn(x[1])}<small>${esc(x[0])}</small></button>`).join('')}</div></div></div>`;
  const bis=$$('.s11bi',main),bw=$('.s11bagw',main);bis.forEach(b=>b.onclick=()=>{if(busy||b.disabled)return;const x=all[+b.dataset.k];if(!x[3]){miss(b);SAY([T('S11T_bg_toy')]);return}b.disabled=true;b.classList.add('gone');try{sfx('pop')}catch(e){}left--;if(!left)succ(bw,T('S11T_bg_done'))});
  S.hint=m=>{PS(T('S11T_bg_h1'));if(m>=2)glowEl(bis.find(b=>!b.disabled&&all[+b.dataset.k][3]))};S.__step=()=>bis.filter(b=>all[+b.dataset.k][3]).forEach(b=>b.click())}
 function stClk(s){const h=s.h||pick([9,10]),m0=s.m||0;let st=0;main.innerHTML=`<div class="q9sc q9opt s11qc">${bg()}<div class="s11ckw sm">${clockSVG(h,m0,true)}<button class="s11mhb" aria-label="長針"></button></div></div>`;
  const mh=$('.s11mh',main);const tap=()=>{if(busy||st>=2)return;st++;mh.style.transform=`rotate(${(m0+st*5)*6}deg)`;if(m0){const hh=$('.s11hh',main);if(hh)hh.style.transform=`rotate(${(h%12+(m0+st*5)/60)*30}deg)`};try{tone(700,0,.06,'square',.05)}catch(e){}if(st===1)SAY([T('S11T_ck_1')]);else succ($('.s11ckw',main),s.a?L(sid(i+1,'a')):T('S11T_ck_2'))};
  $('.s11mhb',main).onclick=tap;$('.s11ck',main).addEventListener('click',tap);S.hint=m=>{PS(T('S11T_ck_h'));if(m>=2)glowEl($('.s11mhb',main))};S.__step=()=>{tap();tap()}}
 function stCount(s){const n=byD(3,4,5);let k=0;main.innerHTML=`<div class="q9sc q9opt s11qn">${bg()}<div class="s11bund">${Array.from({length:n},(_,j)=>`<button class="s11bd" data-j="${j}" aria-label="一疊十個">${Array.from({length:10},(_,q)=>`<i style="--q:${q}">${icn(s.icon||'🥄')}</i>`).join('')}</button>`).join('')}</div><div class="s11nums"></div></div>`;
  const bds=$$('.s11bd',main),nums=$('.s11nums',main);
  const ask=()=>{const ops=shuffle([n*10,n*10+10,n*10-10].filter(v=>v>0));nums.innerHTML=ops.map(v=>`<button class="s11numb" data-n="${v}">${v}</button>`).join('');$$('.s11numb',nums).forEach(b=>b.onclick=()=>{if(busy)return;if(+b.dataset.n!==n*10){miss(b);return}succ(b,[`一共${n*10}${s.unit||'支'}！`])});S.__step=()=>$(`.s11numb[data-n="${n*10}"]`,nums).click()};
  bds.forEach(b=>b.onclick=()=>{if(busy||b.classList.contains('on'))return;b.classList.add('on');k++;SAY([NUMS(k*10)]);try{tone(560+k*60,0,.1,'triangle',.07)}catch(e){}if(k>=n)later(ask,700)});
  S.hint=m=>{PS(T('S11T_pv_h'));if(m>=2)glowEl(bds.find(b=>!b.classList.contains('on'))||$(`.s11numb[data-n="${n*10}"]`,nums))};S.__step=()=>{bds.forEach(b=>b.click());k=n;ask();$(`.s11numb[data-n="${n*10}"]`,nums).click()}}
 function stBadge(s){let bd='';try{bd=window.__s11&&__s11.PH&&__s11.PH.room&&__s11.PH.room.badge31?__s11.PH.room.badge31():''}catch(e){}
  main.innerHTML=`<div class="q9sc q9opt s11qbd">${bg()}<div class="s11qbh">${heroSVG()}<span class="s11qtgt"></span></div><span class="s11qowl">${friend('owl_teacher','happy')}</span><button class="s11qpin" aria-label="徽章">${bd}</button></div>`;
  const pin=$('.s11qpin',main),tg=$('.s11qtgt',main);const done=()=>{if(busy)return;pin.classList.add('on');tg.innerHTML=bd;succ(tg,L(sid(i+1,'a')))};
  drag(pin,{targets:()=>[$('.s11qbh',main)],onDrop:done,onTap:done});S.hint=m=>{PS(s.cap);if(m>=2)glowEl(pin)};S.__step=done}
 function fin(){dots.forEach(d=>d.classList.add('on'));const fr=['owl_teacher','alpaca61','raccoon62','zebra63','fox64'].slice(0,ch===65?5:ch-59);
  main.innerHTML=`<div class="q8fin q9fin s11fin"><div class="q9fh">${heroSVG()}</div><div class="q8fint"><b>${esc(T('S11Q_fin'))}</b><span>${esc(L(`S11Q_${ch}_fin`))}</span></div><div class="s11frs">${fr.map(k=>`<span>${animal(k)}</span>`).join('')}</div></div>`;
  setPrompt(`<span class="qtag" style="--tagc:#FFE27A">大冒險</span>${esc(T('S11Q_fin'))}`,[],false);try{if(!RM())confetti()}catch(e){}
  right($('.s11fin',main),[L(`S11Q_${ch}_fin`)],1200)}
 S.__auto=async()=>{fast=true;for(let g=0;g<30&&alive&&!S.lock&&play.isConnected&&i<QQ.steps.length;g++){while(busy)await new Promise(r=>setTimeout(r,30));if(i>=QQ.steps.length||S.lock)break;if(S.__step)await S.__step();await new Promise(r=>setTimeout(r,120))}};
 run()};

/* ---------- 15. 接下去 pat31（beat 咚咚拍、rest 有休息的一拍、shape 顏色和形狀；先聽後看：一格一格亮、一個一個響，最後一格問接下去是什麼） ---------- */
const RESTSVG=()=>{const g=uid();return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#F4F0FF"/><stop offset="1" stop-color="#D8CCF8"/></radialGradient></defs><circle cx="50" cy="52" r="38" fill="url(#${g})"/><rect x="36" y="34" width="10" height="36" rx="5" fill="#8A74D8"/><rect x="54" y="34" width="10" height="36" rx="5" fill="#8A74D8"/><circle cx="36" cy="38" r="6" fill="#fff" opacity=".35"/></svg>`};
const SHP={c:'<circle cx="50" cy="52" r="32" fill="F"/>',t:'<path d="M50 16 L86 82 L14 82Z" fill="F" stroke="F" stroke-width="8" stroke-linejoin="round"/>',s:'<rect x="20" y="22" width="60" height="60" rx="12" fill="F"/>',h:'<path d="M50 86 C18 64 12 44 24 30 C34 18 48 24 50 34 C52 24 66 18 76 30 C88 44 82 64 50 86Z" fill="F"/>',x:'<path d="M50 12 L60 38 L88 38 L66 55 L74 84 L50 67 L26 84 L34 55 L12 38 L40 38Z" fill="F" stroke="F" stroke-width="5" stroke-linejoin="round"/>'};
const SHC=[['#FF7A8A','紅色'],['#FFB347','橘色'],['#FFD24D','黃色'],['#7FD08A','綠色'],['#6FB8F0','藍色'],['#B38AE8','紫色']];
const shapeSVG=(s,c)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${SHP[s].replace(/F/g,c)}<ellipse cx="38" cy="38" rx="10" ry="6" fill="#fff" opacity=".35"/></svg>`;
const PATU={easy:['AB'],medium:['AAB','ABB','ABC'],hard:['ABC','AABB','ABAC']};
function bPat(play,sp){begin();let mode=ARG('pat31');if(!['beat','rest','shape'].includes(mode))mode=pick(['beat','rest','shape']);
 const sound=mode!=='shape';
 let unit=pick(PATU[S.diff]||PATU.medium);
 let A,B,C;
 if(mode==='beat'){A={k:'d',ic:'🥁',w:T('S11T_pt_dong')};B={k:'p',ic:'👏',w:T('S11T_pt_pa')};C={k:'b',ic:'🔔',w:T('S11T_pt_ding')||'叮'};if(unit.includes('C')&&S.diff!=='hard')unit='AAB'}
 else if(mode==='rest'){A={k:'d',ic:'🥁',w:T('S11T_pt_dong')};B={k:'p',ic:'👏',w:T('S11T_pt_pa')};C={k:'r',svg:RESTSVG(),w:T('S11T_pt_rest')};unit=pick(S.diff==='easy'?['ABC']:S.diff==='hard'?['ABCC','AABC','ACBC']:['ABC','AAC'])}
 else{const sh=shuffle(Object.keys(SHP)).slice(0,3),co=shuffle(SHC.slice()).slice(0,3);const one=S.diff==='easy';[A,B,C]=[0,1,2].map(j=>({k:'s'+j,svg:shapeSVG(one?sh[0]:sh[j],co[j][0]),w:''}))}
 const M={A,B,C};const U=unit.split('').map(ch=>M[ch]);
 const reps=S.diff==='easy'?3:2;const seq=[];for(let r=0;r<reps;r++)seq.push(...U);
 const cut=S.diff==='hard'?seq.length-1-rnd(0,Math.min(1,U.length-1)):seq.length-1;   // 最後一格（困難級有時候問倒數第二格後面那一個）
 const want=seq[cut];const shown=seq.slice(0,cut);
 const used=[...new Set(U.map(x=>x.k))].map(k=>[A,B,C].find(x=>x.k===k));
 let ops=used.slice();if(ops.length<2){ops.push([A,B,C].find(x=>!ops.includes(x)))}if(S.diff!=='easy'&&ops.length<3){const ex=[A,B,C].find(x=>!ops.includes(x));if(ex)ops.push(ex)}ops=shuffle(ops);
 const pic=x=>x.svg||icn(x.ic);
 play.innerHTML=`<div class="s11pat ${mode}"><div class="s11ptseq">${shown.map((x,j)=>`<span class="s11ptc${sound?' hid':''}" data-j="${j}"><i class="s11ptq">♪</i><b>${pic(x)}</b>${x.w?`<small>${esc(x.w)}</small>`:''}</span>`).join('')}<span class="s11ptc s11ptask"><i class="s11ptq2">?</i></span>${sound?`<button class="s11spk s11ptspk" aria-label="再聽一次">${icn('🔊')}</button>`:''}</div>
  <div class="s11ptops">${ops.map(x=>`<button class="s11pto" data-k="${x.k}" disabled aria-label="${esc(x.w||'圖形')}">${pic(x)}${x.w?`<small>${esc(x.w)}</small>`:''}</button>`).join('')}</div></div>`;
 const pcs=$$('.s11ptc[data-j]',play),bs=$$('.s11pto',play),ask=$('.s11ptc.s11ptask',play),spk=$('.s11ptspk',play);
 let ready=false,run=0;
 const snd=x=>{try{if(x.k==='d'){tone(120,0,.26,'sine',.24);tone(80,.02,.22,'sine',.16)}else if(x.k==='p'){tone(1500,0,.05,'square',.05);tone(1100,.012,.06,'triangle',.06)}else if(x.k==='b'){tone(1320,0,.4,'sine',.08)}}catch(e){}};
 const wt=ms=>new Promise(r=>setTimeout(r,RM()?Math.min(ms,120):ms));
 const listen=async first=>{const my=++run;const sc=S.screen,q=S.q;const live=()=>my===run&&S.screen===sc&&S.q===q&&play.isConnected;
  if(!first)pcs.forEach(p=>p.classList.remove('now'));
  for(let j=0;j<pcs.length;j++){if(!live())return;const p=pcs[j],x=shown[j];p.classList.remove('hid');p.classList.add('now');snd(x);
   await Promise.all([x.w?Promise.resolve(SAY([x.w])).catch(()=>{}):null,wt(x.k==='r'?720:560)]);p.classList.remove('now')}
  if(!live())return;ask.classList.add('now');ready=true;bs.forEach(b=>b.disabled=false)};
 const start=()=>{if(sound){P('先聽一聽！',[T('S11T_pt_q')],sp);later(()=>listen(true),RM()?200:1500)}else{P('接下去是什麼？',[T('S11T_pt_qs')],sp);ready=true;bs.forEach(b=>b.disabled=false);ask.classList.add('now')}};
 bs.forEach(b=>b.onclick=()=>{if(S.lock||!ready)return;const x=[A,B,C].find(o=>o.k===b.dataset.k);snd(x);if(b.dataset.k!==want.k){W(b);return}
  ask.innerHTML=`<b>${pic(want)}</b>${want.w?`<small>${esc(want.w)}</small>`:''}`;ask.classList.add('ok');OK(b,[T('S11T_pt_a')])});
 if(spk)spk.onclick=()=>{try{sfx('pop')}catch(e){}SAY([T('S11T_pt_ag')]);later(()=>listen(false),RM()?100:700)};
 start();
 S.hint=m=>{if(m===1)PS(T('S11T_pt_h'));else{PS(T('S11T_glow'));glowEl(bs.find(b=>b.dataset.k===want.k))}};
 S.__auto=()=>{let g=0;const iv=setInterval(()=>{if(ready||++g>220||!play.isConnected){clearInterval(iv);const b=bs.find(x=>x.dataset.k===want.k);if(b&&ready)b.click()}},120)}}

/* ---------- 16. 排好隊形 seat31:form（舞台上的隊形：幾排？每一排幾個人？） ---------- */
function bForm(play,sp){const R=byD(2,rnd(2,3),rnd(3,4)),C=byD(rnd(2,3),rnd(3,4),rnd(4,5));let step=0;
 const kids=shuffle(['bunny','kitten','squirrel','duck','hedgehog','dog','pig','bear','frog','alpaca61','raccoon62','zebra63','fox64']);
 play.innerHTML=`<div class="s11form"><div class="s11stg"><div class="s11cur l"></div><div class="s11cur r"></div><div class="s11fgrid" style="--cols:${C}">${Array.from({length:R},(_,i)=>`<div class="s11frow" data-r="${i+1}">${Array.from({length:C},(_,j)=>`<span class="s11fk" style="--dl:${((i*C+j)*.05).toFixed(2)}s">${body(kids[(i*C+j)%kids.length])}</span>`).join('')}</div>`).join('')}</div><div class="s11floor"></div></div><div class="s11nums"></div></div>`;
 const rows=$$('.s11frow',play),nums=$('.s11nums',play);
 const askN=()=>{const n=step===0?R:C;const ops=shuffle([n,...shuffle([n-1,n+1,n+2].filter(v=>v>0&&v!==n)).slice(0,2)]).sort((a,b)=>a-b);
  nums.innerHTML=ops.map(v=>`<button class="s11numb" data-n="${v}">${v}</button>`).join('');S.miss=0;
  P(step===0?'隊形排成幾排？':'每一排有幾個人？',[step===0?T('S11T_fm_r'):T('S11T_fm_c')],step===0?sp:true);
  if(step===1)rows[0].classList.add('on');
  $$('.s11numb',nums).forEach(b=>b.onclick=()=>{if(S.lock)return;const want=step===0?R:C;if(+b.dataset.n!==want){W(b);return}
   if(step===0){ding(b);step=1;SAY([`${R}排！`]);later(askN,900)}else OK(b,[`每排${C}個！`])})};
 rows.forEach((r,i)=>r.onclick=()=>{if(S.lock)return;r.classList.add('on');try{tone(520+i*80,0,.1,'triangle',.06)}catch(e){}});
 askN();
 S.hint=m=>{if(m===1){PS(T('S11T_fm_h'));rows.forEach((r,i)=>setTimeout(()=>r.classList.add('on'),i*300))}else{PS(T('S11T_glow'));glowEl($(`.s11numb[data-n="${step===0?R:C}"]`,nums))}};
 S.__auto=()=>{const tap=n=>{const b=$(`.s11numb[data-n="${n}"]`,nums);if(b)b.click();return !!b};if(step===1){tap(C);return}tap(R);setTimeout(()=>{if(step===1)tap(C)},RM()?950:1000)}}

/* ---------- 接進遊戲 ---------- */
const B11={pat31:bPat,train31:bTrain,zpic31:bZpic,ph31:bPh,blend31:bBlend,pv31:bPv,ten31:bTen,tally31:bTally,seat31:bSeat,clk31:bClk,bag31:bBag,ok31:bOk,order31:bOrder,num31:bNum};
const fitPlay=play=>{try{const root=play&&play.firstElementChild;if(!root||!root.className||String(root.className).indexOf('s11')<0)return;root.classList.add('s11root');
 // iPhone 橫放：題目區改用「題目列下面到舞台底」整塊（同 m8sf 的做法，下一題 renderQ 會清掉）
 const shortL=()=>innerHeight<=500&&innerWidth>innerHeight;
 const place=()=>{const st=play.closest('.stage');if(!st)return;if(!shortL()){if(play.dataset.s11p){play.style.cssText='';delete play.dataset.s11p;delete play.dataset.s8s}return}
  const sr=st.getBoundingClientRect(),t=st.querySelector('.talk'),tr=t?t.getBoundingClientRect():null;const top=Math.round((tr&&tr.height?tr.bottom:sr.top+70)+4-sr.top),h=Math.max(120,Math.round(sr.height-6-top));
  const css=`position:absolute;left:10px;right:10px;top:${top}px;height:${h}px;flex:none;justify-content:center;gap:4px;margin:0;z-index:2`;if(play.style.cssText.replace(/\s/g,'')!==css.replace(/\s/g,'')){play.style.cssText=css}play.dataset.s11p=1;play.dataset.s8s=1};
 const fit=()=>{if(!root.isConnected){if(ro)ro.disconnect();return}place();root.style.transform='';const ph=play.clientHeight,pw=play.clientWidth;if(!ph||!pw)return;
  const h=root.scrollHeight,w=root.scrollWidth;const k=Math.min(1,(ph-6)/Math.max(1,h),(pw-6)/Math.max(1,w));root.style.transform=k<.985?`scale(${Math.max(.55,k).toFixed(3)})`:''};
 let ro=null;if(typeof ResizeObserver==='function'){ro=new ResizeObserver(()=>requestAnimationFrame(fit));ro.observe(root);ro.observe(play)}fit();setTimeout(fit,450)}catch(e){}};
Object.keys(B11).forEach(t=>{BUILD[t]=function(play,sp){try{const r=B11[t](play,sp);fitPlay(play);return r}catch(e){console.log('types11',t,e);try{S.__auto=null;return BUILD.quiz(play,sp,'')}catch(_){}}}});
try{Object.assign(TNAME,{train31:'拼音小火車',zpic31:'看注音找圖',ph31:'聽開頭的音',blend31:'把音合起來',pv31:'十條和一塊',ten31:'湊十',tally31:'一個一個畫下來',seat31:'第幾排第幾個',clk31:'休息十分鐘',bag31:'收拾東西',pat31:'接下去',ok31:'可以不可以',order31:'先做什麼',num31:'數字順序',quest31:'大冒險'})}catch(e){}
try{REVOK.push(...Object.keys(B11))}catch(e){}
const CLS={pat31:'ma',train31:'zy',zpic31:'zy',ph31:'en',blend31:'en',pv31:'ma',ten31:'ma',tally31:'ma',seat31:'ma',clk31:'ma',num31:'ma',bag31:'life',ok31:'life',order31:'life'};
window.__s11cls=q=>{try{let t=String(q||'');if(t.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+t.slice(4));t=e?String(e.t):''}return CLS[t.split(':')[0]]||''}catch(e){return ''}};
const hook=()=>{try{const H=window.__h22;if(!H||H.__s11t)return !!H;const o=H.cls;H.cls=q=>window.__s11cls(q)||(typeof o==='function'?o(q):'');H.__s11t=1;return true}catch(e){return false}};
if(!hook())setTimeout(hook,0);
window.__s11t={bPat,bForm,B11,PH31,zyV,parse,T,clockSVG,ROD,CUBE,BAGSVG,ENGINE,pwPic,zyPic,fitPlay,icn};

/* ---------- 樣式（只有淡入、移動、亮光；角色不放大縮小） ---------- */
const st=document.createElement('style');st.id='n31a2-css';st.textContent=`
.s11ok{box-shadow:0 0 0 4px #6FE3A8,0 0 16px rgba(111,227,168,.8)!important}
.s11pat{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(14px,3vh,28px);width:100%;height:auto;position:relative}.s11pat>*{flex:0 0 auto;height:auto}
.s11ptseq{display:flex;flex-wrap:wrap;justify-content:center;align-content:flex-start;gap:clamp(5px,.9vw,10px);max-width:100%}
.s11ptc{position:relative;flex:0 0 auto;width:clamp(54px,7.4vw,92px);height:clamp(68px,9vw,112px);border-radius:18px;background:#fff;box-shadow:0 4px 0 #D8C8F8;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:background .25s,box-shadow .25s,transform .25s}
.s11ptc b{display:block;width:76%;height:62%}.s11ptc b svg{width:100%;height:100%}.s11ptc small{font-size:clamp(16px,1.9vw,20px);font-weight:800;color:#5A3FB0;line-height:1.1}
.s11ptc .s11ptq{display:none;font-style:normal;font-size:30px;color:#B8A8E8}.s11ptc.hid{background:#EEE8FF}.s11ptc.hid b,.s11ptc.hid small{visibility:hidden}.s11ptc.hid .s11ptq{display:block;position:absolute}
.s11ptc.now{box-shadow:0 0 0 4px #FFD24D,0 4px 0 #E8B820;transform:translateY(-6px)}
.s11ptc.s11ptask{background:#FFF8D8;border:3px dashed #FFC84D}.s11ptc.s11ptask .s11ptq2{font-style:normal;font-size:40px;font-weight:900;color:#E8A020}.s11ptc.s11ptask.ok{border-style:solid;border-color:#6FE3A8;background:#F0FFF6}
.s11ptops{display:flex;gap:clamp(14px,3vw,30px);justify-content:center}
.s11pto{width:clamp(96px,13vw,136px);height:clamp(104px,14vw,148px);border:none;border-radius:22px;background:#fff;box-shadow:0 5px 0 #D8C8F8;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px}
.s11pto svg{width:72%;height:auto;max-height:70%}.s11pto small{font-size:clamp(16px,2vw,22px);font-weight:800;color:#5A3FB0}.s11pto:disabled{opacity:.55;cursor:default}
.s11ptspk{position:static!important;flex:0 0 auto;align-self:center;margin-left:4px}
.s11form{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2.4vh,22px);width:100%}
.s11stg{position:relative;width:min(92vw,720px);padding:22px 64px 34px;border-radius:24px;background:linear-gradient(#5A3FA8,#7A5CE0 60%);overflow:hidden}
.s11cur{position:absolute;top:0;bottom:0;width:54px;background:linear-gradient(90deg,#E84A74,#FF7A9A 50%,#D83A64)}.s11cur.l{left:0;border-radius:0 0 40px 0}.s11cur.r{right:0;border-radius:0 0 0 40px}
.s11floor{position:absolute;left:0;right:0;bottom:0;height:30px;background:linear-gradient(#E8B070,#C8864A)}
.s11fgrid{position:relative;z-index:1;display:flex;flex-direction:column;gap:6px;align-items:center}
.s11frow{display:grid;grid-template-columns:repeat(var(--cols),clamp(52px,8vw,84px));gap:6px;justify-content:center;padding:4px 10px;border-radius:16px;transition:background .3s;cursor:pointer}
.s11frow.on{background:rgba(255,226,122,.35);box-shadow:0 0 0 3px #FFE27A inset}
.s11fk{display:block;height:clamp(58px,8.6vw,92px);animation:s11in .4s both;animation-delay:var(--dl)}.s11fk svg{width:100%;height:100%}
.s11board.s11stage{background:linear-gradient(#FF7A9A,#D84A74)}
@media (max-width:600px),(max-height:500px){.s11stg{padding:14px 44px 28px}.s11cur{width:36px}.s11ptc{width:52px;height:66px}.s11ptc small{font-size:14px}.s11ptc .s11ptq{font-size:22px}.s11ptask .s11ptq2{font-size:30px}.s11pto{width:88px;height:96px}}
body.lite .s11ptc,body.lite .s11fk{transition:none;animation:none}
@media (prefers-reduced-motion:reduce){.s11ptc,.s11fk{transition:none;animation:none}.s11ptc.now{transform:none}}
.s11zv{display:inline-flex;gap:.35em;align-items:flex-start}.s11zs{position:relative;display:inline-flex;flex-direction:column;align-items:center;line-height:1.02;padding-top:.32em}
.s11zc{position:relative;display:block}.s11tm{position:absolute;right:-.62em;top:.05em;font-style:normal;font-size:.72em;color:#E8505A}.s11qs{position:absolute;top:-.12em;left:50%;transform:translateX(-50%);font-style:normal;font-size:.8em;line-height:1;color:#E8505A}
.kw .s11zs{padding-top:0}.kw .s11zs .s11zc{display:inline}.kw .s11zs{flex-direction:row}.kw .s11tm{position:static;font-size:.9em}
.s11pics{display:flex;gap:clamp(10px,2.4vw,22px);justify-content:center;flex-wrap:wrap;min-height:8px}
.s11pic{width:clamp(96px,15vw,150px);height:clamp(96px,15vw,150px);border:none;border-radius:24px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:10px;cursor:pointer;animation:s11in .4s both;animation-delay:var(--dl)}.s11pic svg{width:100%;height:100%}
@keyframes s11in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.s11tr{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}
.s11track{position:relative;width:min(94vw,760px);padding-bottom:8px}.s11rail{height:8px;border-radius:4px;background:repeating-linear-gradient(90deg,#B89A72 0 10px,#D8C0A0 10px 22px);margin-top:-4px}
.s11train{display:flex;align-items:flex-end;gap:6px;transition:transform .9s ease-in-out}.s11train.go{transform:translateX(-26px)}
.s11eng{width:clamp(110px,17vw,176px);height:auto;flex:0 0 auto}.s11smoke{animation:s11smk 2.4s ease-in-out infinite}@keyframes s11smk{0%,100%{transform:translateY(0);opacity:.9}50%{transform:translateY(-5px);opacity:.5}}
.s11car{position:relative;width:clamp(70px,11vw,110px);height:clamp(70px,11vw,110px);border-radius:16px;background:linear-gradient(180deg,var(--c1),var(--c2));display:flex;align-items:center;justify-content:center;box-shadow:0 4px 0 rgba(60,30,120,.2);margin-bottom:10px}
.s11car b{font-size:clamp(36px,6vw,56px);color:#fff;font-weight:400;text-shadow:0 2px 0 rgba(0,0,0,.15)}.s11car.s11e{background:rgba(255,255,255,.55);outline:3px dashed var(--c2);outline-offset:-6px}
.s11wh{position:absolute;bottom:-10px;left:12%;width:20px;height:20px;border-radius:50%;background:#5A4A8A;box-shadow:inset 0 0 0 6px #5A4A8A,inset 0 0 0 10px #FFD24D}.s11wh.r{left:auto;right:12%}
.s11flag{position:relative;width:40px;height:72px;align-self:flex-start;margin-left:-12px}.s11flag svg{width:100%;height:100%}.s11flag b,.s11fg b{position:absolute;left:50%;top:2px;font-size:22px;color:#fff;font-weight:400;transform:translateX(-30%)}
.s11parts{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.s11cc{width:clamp(64px,10vw,86px);height:clamp(64px,10vw,86px);border:none;border-radius:16px;background:linear-gradient(180deg,var(--c1),var(--c2));color:#fff;font-size:clamp(34px,5.6vw,50px);font-family:inherit;box-shadow:0 4px 0 rgba(60,30,120,.25);cursor:pointer}
.s11cc.gone,.s11fg.gone,.s11lc.gone,.s11dot.gone,.s11ti.gone,.s11bi.gone,.s11oc.gone,.s11numb.gone,.s11scis.gone{visibility:hidden}.s11cc.s11nx{box-shadow:0 0 0 4px #FFE27A,0 4px 0 rgba(60,30,120,.25)}
.s11flags{display:flex;gap:10px;justify-content:center}.s11fg{position:relative;width:56px;height:76px;border:none;background:#fff;border-radius:14px;box-shadow:0 4px 0 #D8C8F8;padding:4px;cursor:pointer}.s11fg svg{width:100%;height:100%}.s11fg:disabled{opacity:.45}
.s11zp{display:flex;flex-direction:column;align-items:center;gap:12px}.s11zcardb{min-width:clamp(90px,14vw,130px);padding:10px 28px;border-radius:24px;background:#FFFDF4;box-shadow:0 5px 0 #E8D8B8;font-size:clamp(44px,7.4vw,80px);color:#3A2A6A;display:flex;justify-content:center}
.s11zbig{width:clamp(120px,20vw,190px);height:clamp(120px,20vw,190px);background:#fff;border-radius:26px;box-shadow:0 5px 0 #D8C8F8;padding:12px}.s11zbig svg{width:100%;height:100%}
.s11zops{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}.s11zcard{min-width:clamp(80px,12vw,110px);min-height:clamp(110px,16vh,150px);border:none;border-radius:20px;background:#FFFDF4;box-shadow:0 5px 0 #E8D8B8;font-size:clamp(30px,5vw,46px);color:#3A2A6A;cursor:pointer;font-family:inherit;padding:8px 12px}
.s11ph,.s11bl{display:flex;flex-direction:column;align-items:center;gap:10px;position:relative}
.s11owl{display:flex;align-items:flex-end;gap:4px;height:clamp(130px,26vh,230px)}.s11ow{height:100%;display:block}.s11ow svg{height:100%;width:auto}.s11pc{width:clamp(96px,15vw,140px);height:clamp(96px,15vw,140px);background:#fff;border-radius:18px;box-shadow:0 4px 0 #D8C8F8;padding:8px;margin-bottom:20%}.s11pc svg{width:100%;height:100%}
.s11spk{width:60px;height:60px;border-radius:50%;border:none;background:linear-gradient(180deg,#FFE27A,#FFC23D);box-shadow:0 4px 0 #D89A20;padding:10px;cursor:pointer}.s11spk svg{width:100%;height:100%}.s11ph .s11spk{position:absolute;right:2%;top:30%}
.s11lets{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}.s11let .lo32{width:78%;height:78%}.s11bub .lo32{height:62%;width:auto}.s11let{width:clamp(80px,12vw,110px);height:clamp(80px,12vw,110px);border:none;border-radius:22px;background:linear-gradient(180deg,#FFFFFF,#FFF0F8);font:700 clamp(46px,7vw,66px) var(--latin);color:#C04A8A;box-shadow:0 5px 0 #F0C8E0;cursor:pointer}
.s11bubs{display:flex;gap:clamp(14px,4vw,40px);transition:gap .6s}.s11bubs.m{gap:2px}.s11bub{width:clamp(72px,11vw,96px);height:clamp(72px,11vw,96px);border:none;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,var(--bc));font:700 clamp(40px,6vw,56px) var(--latin);color:#5A3AB0;box-shadow:0 5px 0 rgba(90,58,176,.25);cursor:pointer;animation:s11in .4s both;animation-delay:var(--dl)}.s11bub.on{box-shadow:0 0 0 4px #FFE27A,0 5px 0 rgba(90,58,176,.25)}
.s11mg{min-height:52px}
.s11pv{display:flex;flex-direction:column;align-items:center;gap:10px}.s11pvn,.s11num{font:700 clamp(40px,7vw,64px) var(--latin)}.s11dg1{color:#3A7AE0}.s11dg0{color:#F08A1A}.kw.s11num{font-size:1.2em}
.s11tray{display:flex;align-items:flex-end;gap:14px;min-height:clamp(110px,18vh,160px);min-width:min(80vw,520px);background:rgba(255,255,255,.96);border-radius:20px;padding:10px 14px;box-shadow:0 4px 0 #D8E4F8;justify-content:center}
.s11rods{display:flex;gap:4px;align-items:flex-end}.s11cubes{display:flex;flex-wrap:wrap-reverse;width:clamp(70px,12vw,96px);gap:3px}.s11r1{width:clamp(18px,2.8vw,24px);height:clamp(90px,15vh,120px);border:none;background:none;padding:0;display:block}.s11r1 svg,.s11c1 svg{width:100%;height:100%;display:block}
.s11c1{width:clamp(18px,2.8vw,24px);height:clamp(18px,2.8vw,24px);border:none;background:none;padding:0;display:block}.s11new{animation:s11in .5s both}
.s11src{display:flex;gap:16px}.s11sr{display:flex;align-items:center;gap:10px;border:none;border-radius:20px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:10px 22px;min-height:84px;font-size:22px;color:#3A2A6A;cursor:pointer;font-family:inherit}.s11sr svg{height:70px;width:auto}
.s11nums{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.s11numb{min-width:72px;min-height:64px;border-radius:18px;border:none;background:#fff;font:700 30px var(--latin);color:#5A3AB0;box-shadow:0 4px 0 #D8C8F8;cursor:pointer;padding:0 12px}
.s11frame10{display:grid;grid-template-columns:repeat(10,clamp(26px,4.4vw,40px));gap:3px;background:#fff;padding:6px;border-radius:12px;box-shadow:0 3px 0 #D8E4F8}.s11frame10 i{height:clamp(26px,4.4vw,40px);border-radius:6px;background:#EEF4FF}.s11frame10 i.on{background:#FFB347}
.s11loose{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:min(90vw,640px)}.s11lc{width:44px;height:44px;border:none;background:none;padding:2px;cursor:pointer;transform:rotate(var(--rx))}.s11lc svg{width:100%;height:100%}
.s11ten{display:flex;flex-direction:column;align-items:center;gap:10px}.s11eq{font:700 clamp(30px,5vw,46px) var(--latin);color:#fff;text-shadow:0 2px 4px rgba(30,10,60,.4)}.s11eq b{color:#FFE27A}
.s11tfs{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}.s11tf{display:grid;grid-template-columns:repeat(5,clamp(34px,5.4vw,50px));gap:4px;background:#fff;border-radius:14px;padding:6px;box-shadow:0 3px 0 #D8E4F8}.s11tf i{height:clamp(34px,5.4vw,50px);border-radius:50%;background:#EEF4FF}.s11tf i.r{background:#FF7A8A}.s11tf i.bl{background:#5AA8F0;animation:s11in .3s both}
.s11dots{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.s11dot{width:52px;height:52px;border-radius:50%;border:none;background:radial-gradient(circle at 35% 30%,#BFE4FF,#5AA8F0);box-shadow:0 4px 0 #3A7AC0;cursor:pointer}
.s11ta{display:flex;flex-direction:column;align-items:center;gap:10px;width:min(94vw,760px)}.s11desk{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;background:rgba(240,200,140,.9);border-radius:18px;padding:8px}.s11ti{width:clamp(48px,7vw,62px);height:clamp(48px,7vw,62px);border:none;background:none;padding:2px;transform:rotate(var(--rx));cursor:pointer}.s11ti svg{width:100%;height:100%}
.s11rows{display:flex;flex-direction:column;gap:6px;width:100%}.s11trow{display:flex;align-items:center;gap:10px;border:none;border-radius:16px;background:rgba(255,255,255,.94);padding:4px 10px;min-height:56px;box-shadow:0 3px 0 #E0D0F8;cursor:pointer}.s11trow:disabled{cursor:default;opacity:1;color:inherit}
.s11th{width:48px;height:48px;flex:0 0 auto}.s11th svg{width:100%;height:100%}.s11tz{display:flex;gap:6px}.s11zh{width:38px;height:38px}
.s11seat{display:flex;flex-direction:column;align-items:center;gap:8px;width:min(94vw,720px)}.s11board{width:70%;height:34px;border-radius:8px;background:#3A7A5A;box-shadow:0 4px 0 #C8A070;display:flex;justify-content:center}.s11board span{width:30px}.s11board svg{width:100%;height:100%}
.s11grid{display:grid;grid-template-columns:auto repeat(var(--cols),minmax(0,1fr));gap:6px;width:100%;align-items:center}.s11grid.nolab{grid-template-columns:repeat(var(--cols),minmax(0,1fr))}
.s11grid i{font:700 18px var(--latin);color:#fff;text-align:center;font-style:normal;text-shadow:0 1px 3px rgba(0,0,0,.4);min-width:22px}
.s11dk{position:relative;height:clamp(52px,9vh,74px);border:none;border-radius:12px;background:rgba(255,255,255,.55);cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding:0}.s11dk .s11tb{position:absolute;left:8%;right:8%;bottom:0;height:34%;border-radius:8px;background:linear-gradient(180deg,#F2CF9A,#D8A868)}
.s11kid{position:relative;z-index:1;height:80%;display:block;margin-bottom:12%}.s11kid svg{height:100%;width:auto}
.s11clk{display:flex;flex-direction:column;align-items:center;gap:10px}.s11ckw{position:relative;width:clamp(200px,34vh,300px);height:clamp(200px,34vh,300px)}.s11ckw.sm{width:clamp(170px,30vh,250px);height:clamp(170px,30vh,250px);margin:auto}.s11ck{width:100%;height:100%;cursor:pointer}
.s11mh,.s11hh{transform-origin:100px 100px;transition:transform .45s ease-out}.s11mhb{position:absolute;left:44%;top:6%;width:12%;height:40%;border:none;background:transparent;cursor:pointer;border-radius:12px}
.s11tm2{font-size:28px}
.s11bag{display:flex;flex-direction:column;align-items:center;gap:10px;width:min(94vw,780px)}.s11sch{display:flex;align-items:center;gap:8px;background:#FFFDF4;border-radius:16px;padding:6px 14px;box-shadow:0 3px 0 #E8D8B8}.s11sch b{width:44px;height:44px}.s11sch b svg{width:100%;height:100%}.s11si{width:54px;height:54px;background:#EEF6FF;border-radius:12px;padding:4px}.s11si svg{width:100%;height:100%}
.s11sch.sm{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:2}
.s11bagrow{display:flex;align-items:center;gap:16px;justify-content:center;flex-wrap:wrap}.s11bagw{width:clamp(110px,18vw,160px)}.s11bagsvg{width:100%;height:auto}.s11gulp{animation:s11gp .45s ease-out}@keyframes s11gp{0%{transform:translateY(0)}40%{transform:translateY(6px)}100%{transform:translateY(0)}}
.s11desk2{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:min(90vw,520px)}.s11bi{position:relative;width:clamp(78px,11vw,100px);min-height:clamp(84px,12vw,110px);border:none;border-radius:18px;background:#fff;box-shadow:0 4px 0 #D8C8F8;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px;cursor:pointer;font-family:inherit}.s11bi svg{width:70%;height:auto}.s11bi small{font-size:16px;color:#3A2A6A}
.s11lab{position:absolute;right:-6px;top:-6px;background:#FFE27A;color:#7A3A9A;border-radius:10px;padding:2px 8px;font-size:15px;font-style:normal;box-shadow:0 2px 0 #E8B820}
.s11sec{display:flex;align-items:center;gap:12px}.s11side{min-width:110px;min-height:110px;border:none;border-radius:20px;background:#fff;box-shadow:0 4px 0 #D8C8F8;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:18px;color:#3A2A6A;cursor:pointer;font-family:inherit}.s11back{width:54px;height:54px}.s11back svg{width:100%;height:100%}
.s11book{width:clamp(70px,11vw,96px);transition:transform .7s,opacity .7s}.s11book svg{width:100%;height:auto}.s11book.in{transform:translateY(60px);opacity:0}
.s11straps{display:flex;align-items:center;gap:16px}.s11hero{height:clamp(150px,30vh,220px)}.s11hero svg{height:100%;width:auto}.s11strap{width:60px;height:110px;border:none;border-radius:30px;background:repeating-linear-gradient(180deg,#FF9FB8 0 12px,#FFB8C8 12px 24px);box-shadow:0 4px 0 #C84A6A;cursor:pointer;opacity:.6}.s11strap.on{opacity:1;box-shadow:0 0 0 4px #6FE3A8}
.s11scw{display:flex;align-items:center;gap:20px}.s11scis{width:84px;height:84px;border:none;background:#fff;border-radius:18px;box-shadow:0 4px 0 #D8C8F8;padding:10px;cursor:pointer}.s11scis svg{width:100%;height:100%}.s11case{display:flex;flex-direction:column;align-items:center;width:110px;height:84px;border-radius:18px;background:#E8E0FF;justify-content:center;font-size:16px}.s11case svg{width:46px;height:46px}.s11case.on{box-shadow:0 0 0 4px #6FE3A8}
.s11okq{gap:12px}.s11okq,.s11or{display:flex;flex-direction:column;align-items:center;width:min(94vw,720px)}.s11okc{min-height:clamp(150px,26vh,220px);display:flex;justify-content:center}
.s11card{display:flex;align-items:center;gap:14px;background:#fff;border-radius:24px;padding:12px 20px;box-shadow:0 5px 0 #E0D0F8;max-width:min(90vw,620px);animation:s11in .4s both}.s11card span{width:clamp(90px,14vw,130px);height:clamp(90px,14vw,130px);flex:0 0 auto}.s11card span svg{width:100%;height:100%}.s11card p{margin:0;font-size:clamp(20px,3vw,28px);color:#3A2A6A;line-height:1.4}
.s11okb{display:flex;gap:clamp(16px,5vw,48px)}.s11okb button{min-width:130px;min-height:96px;border:none;border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:22px;cursor:pointer;font-family:inherit;padding:6px 14px}.s11okb svg{width:56px;height:56px}
.s11yes{background:linear-gradient(180deg,#E8FFF0,#B8F0CC);color:#2A7A4A;box-shadow:0 5px 0 #7AC89A}.s11no{background:linear-gradient(180deg,#FFF0F0,#FFC8C8);color:#B83A4A;box-shadow:0 5px 0 #E08A9A}
.s11okd{display:flex;gap:8px}.s11okd i{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.5)}.s11okd i.now{box-shadow:0 0 0 3px #FFE27A}.s11okd i.on{background:#FFD24D}
.s11slots{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.s11os{position:relative;width:clamp(96px,15vw,140px);min-height:clamp(110px,17vw,150px);border-radius:20px;background:rgba(255,255,255,.5);outline:3px dashed #C9B8F0;outline-offset:-6px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.s11os i{position:absolute;left:8px;top:6px;font:700 22px var(--latin);color:#7A5CE0;font-style:normal}.s11os.on{background:#fff;outline:none;box-shadow:0 4px 0 #D8C8F8}.s11os svg{width:62%;height:auto}.s11os small{font-size:16px;color:#3A2A6A;text-align:center}
.s11ocs{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px}.s11oc{width:clamp(96px,15vw,140px);min-height:clamp(110px,17vw,150px);border:none;border-radius:20px;background:#fff;box-shadow:0 4px 0 #D8C8F8;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;font-family:inherit;padding:6px}.s11oc svg{width:62%;height:auto}.s11oc small{font-size:16px;color:#3A2A6A}
.s11nm{display:flex;flex-direction:column;align-items:center;gap:12px}.s11cub{display:grid;grid-template-columns:repeat(5,clamp(64px,10vw,96px));gap:6px;background:#C8A070;padding:8px;border-radius:14px}
.s11cb{height:clamp(56px,9vh,76px);border-radius:8px;background:#FFF4E0;display:flex;align-items:center;justify-content:center;position:relative}.s11cb b{font:700 clamp(22px,3.4vw,30px) var(--latin);color:#5A3AB0}.s11cb.bl{background:#FFFDF4;outline:3px dashed #C9B8F0;outline-offset:-5px}.s11cb.ok{outline:none;background:#E8FFF0}.s11cb i{position:absolute;right:6px;bottom:6px;width:10px;height:10px;border-radius:50%;background:#E8C898}
.s11q .s11qz .q9opts .q9oi svg,.s11q .s11qph .q9opts .q9oi svg{width:100%;height:100%}
.s11q .s11qo{flex-direction:column;justify-content:center;gap:clamp(10px,3.4%,26px);padding:12px 18px;box-sizing:border-box}
.s11q .s11qn{flex-direction:column;justify-content:center;gap:12px;padding:10px;box-sizing:border-box}.s11q .s11qn .s11bund{height:auto;width:100%;flex:0 1 auto;flex-wrap:nowrap}.s11q .s11qn .s11bd{flex:1 1 0;min-width:44px;max-width:104px;height:clamp(96px,14vw,130px)}.s11q .s11qn .s11bd i{left:calc(5% + var(--q)*6%)}.s11q .s11qn .s11nums{position:static;min-height:56px;display:flex;align-items:center;justify-content:center;gap:10px}
body:has(.s11qbd) #team .pr,body:has(.s11fin) #team .pr{visibility:hidden}   /* 別徽章、最後恭喜：畫面中間已經有主角，右下角那一個先收起來 */
.s11q .s11qask{display:flex;align-items:center;justify-content:center;gap:16px;flex:none}
.s11q .s11qzc{background:#FFFDF4;border-radius:20px;padding:8px 26px;font-size:clamp(34px,5.2vw,50px);color:#3A2A6A;box-shadow:0 0 0 4px #FFE27A,0 6px 0 #E8D8B8}
.s11q .s11qo .q9opts{display:flex;flex-direction:row;align-items:stretch;justify-content:center;gap:clamp(10px,2vw,20px);width:100%;min-height:0;flex:0 1 auto}
.s11q .s11qo .q9o{flex:1 1 0;min-width:0;max-width:250px;min-height:clamp(110px,20vh,180px);margin:0;padding:8px 10px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;font-size:clamp(17px,2.2vw,23px);line-height:1.25}
.s11q .s11qo .q9oi{width:clamp(64px,11vw,112px);height:clamp(64px,11vw,112px);flex:0 1 auto;min-height:0}
@media (max-width:520px) and (max-height:760px){body:has(.s11q) .petbub{display:none}}   /* 小手機直放：對話框會蓋到卡片下緣 */
@media (max-width:520px) and (orientation:portrait){.s11q .s11qo .q9o{min-height:clamp(92px,13vh,120px)}.s11q .s11qo{padding:10px}.s11q .s11qg .q9opts{flex-direction:column;align-items:center}.s11q .s11qg .q9o{flex:0 1 auto;width:100%;max-width:none;min-height:84px;flex-direction:row;justify-content:flex-start;gap:12px;text-align:left;padding:8px 14px}.s11q .s11qg .q9oi{flex:none;width:64px;height:64px}}
.s11qlet{font:700 clamp(40px,6vw,60px) var(--latin);color:#C04A8A}.s11q .s11qpc{flex:none;width:clamp(92px,15vw,140px);height:clamp(92px,15vw,140px);box-sizing:border-box;background:#fff;border-radius:16px;padding:6px;z-index:2;box-shadow:0 4px 0 #D8C8F8}.s11q .s11qpc:empty{display:none}.s11qpc svg{width:100%;height:100%}.s11q .s11qspk{flex:none}
.s11qts{position:relative;z-index:1;display:flex;gap:12px;flex-wrap:wrap;justify-content:center;align-items:center;height:100%}.s11qti{width:clamp(84px,13vw,120px);min-height:clamp(96px,15vw,136px);border:none;border-radius:20px;background:rgba(255,255,255,.92);box-shadow:0 4px 0 #D8C8F8;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;animation:s11in .4s both;animation-delay:var(--dl);font-family:inherit}.s11qti svg{width:66%;height:auto}.s11qti small{font-size:clamp(16px,2vw,20px);line-height:1.25;color:#4A2A90}.s11qti.on{box-shadow:0 0 0 4px #6FE3A8;background:#F0FFF6}
.s11qb .s11bagrow{position:relative;z-index:1;height:100%;align-content:center}.s11qc .s11ckw,.s11qn .s11bund{position:relative;z-index:1}
.s11bund{display:flex;gap:10px;justify-content:center;align-items:center;height:70%;flex-wrap:wrap}.s11bd{position:relative;width:clamp(70px,10vw,96px);height:clamp(90px,14vw,120px);border:none;border-radius:16px;background:rgba(255,255,255,.9);box-shadow:0 4px 0 #D8C8F8;cursor:pointer}.s11bd i{position:absolute;left:calc(8% + var(--q)*7%);top:12%;width:34%;height:76%;font-style:normal}.s11bd i svg{width:100%;height:100%}.s11bd.on{box-shadow:0 0 0 4px #6FE3A8}
.s11qn .s11nums{position:absolute;bottom:6%;left:0;right:0;z-index:2}
.s11qbd .s11qbh{position:absolute;left:30%;bottom:4%;height:78%;z-index:1}.s11qbh svg{height:100%;width:auto}.s11qtgt{position:absolute;left:30%;top:48%;width:40%}.s11qtgt svg{width:100%;height:auto}
.s11qowl{position:absolute;right:6%;bottom:6%;height:46%;z-index:1}.s11qowl svg{height:100%;width:auto}.s11qpin{position:absolute;right:30%;top:14%;width:clamp(70px,11vw,100px);border:none;background:none;padding:0;z-index:2;cursor:pointer}.s11qpin svg{width:100%;height:auto}.s11qpin.on{visibility:hidden}
.s11frs{display:flex;gap:8px;justify-content:center}.s11frs span{width:clamp(60px,9vw,90px);height:clamp(60px,9vw,90px)}.s11frs svg{width:100%;height:100%}
@media (max-width:600px){.s11cub{grid-template-columns:repeat(5,56px)}.s11pic{width:92px;height:92px}.s11card{flex-direction:column;text-align:center}.s11okb button{min-width:110px}.s11frame10{grid-template-columns:repeat(10,26px)}.s11frame10 i{height:26px}}
@media (max-height:500px){.s11owl{height:96px}.s11car{width:60px;height:60px}.s11eng{width:96px}.s11pic{width:84px;height:84px}.s11tray{min-height:90px}.s11r1{height:80px}.s11dk{height:44px}.s11ckw{width:170px;height:170px}}
@media (prefers-reduced-motion:reduce){.s11smoke,.s11pic,.s11bub,.s11card,.s11qti{animation:none}.s11train,.s11bubs,.s11mh,.s11book{transition:none}}
body.lite .s11smoke,body.lite .s11pic,body.lite .s11bub,body.lite .s11card,body.lite .s11qti{animation:none}
/* 3.1 審查：題型面板改不透明（後面的角色不會透出來像鬼影）；白字加底；小孩點的東西至少 44px；座位表、隊形看得清楚 */
.s11root{transform-origin:50% 50%}
.s11tray{background:#FFFFFF}.s11car.s11e{background:#FFF8EC}.s11os{background:#FFFBF2}.s11trow{background:#FFFFFF}.s11desk{background:#F2CC94}.s11qti{background:#FFFFFF}.s11bd{background:#FFFFFF}
.s11eq{display:inline-block;padding:2px 18px;border-radius:16px;background:rgba(58,42,106,.88);box-shadow:0 3px 0 rgba(30,10,60,.35)}
.s11rods,.s11cubes{min-height:44px;min-width:44px;border-radius:12px;cursor:pointer;transition:background .2s}.s11rods.has,.s11cubes.has{background:#F4F8FF}.s11tray.ro .s11rods,.s11tray.ro .s11cubes{cursor:default;background:none}
.s11frame10{cursor:pointer}.s11frame10 i{min-height:30px}
.s11mhb{left:calc(50% - 24px);width:48px;min-height:44px}
.s11seat{background:#FFF6E6;border-radius:20px;padding:10px 10px 12px;box-shadow:0 5px 0 rgba(150,100,60,.25);box-sizing:border-box;max-width:100%}
.s11grid{gap:5px}.s11grid i{font:800 20px var(--latin);color:#5A3AB0;background:#FFE27A;border-radius:12px;min-width:30px;min-height:30px;line-height:30px;text-shadow:none;box-shadow:0 2px 0 #E8B820}.s11grid>i:empty{background:none;box-shadow:none}
.s11dk{background:#FFFFFF;min-height:44px;min-width:0;box-shadow:0 3px 0 #E8D8B8}.s11kid{height:94%;margin-bottom:6%}.s11kid svg{max-width:100%}
.s11dk.who .s11kid{height:100%}
@media (orientation:portrait) and (max-width:600px){.s11seat{padding:8px 6px}.s11grid{gap:4px}.s11grid i{min-width:24px;font-size:17px}}
.s11numb{min-height:48px;min-width:56px}
.s11trow{min-height:52px}.s11ti{min-width:44px;min-height:44px}
/* 題型不要比題目區寬（vw 寬度＋內距會超出，整塊被縮小，按鈕就小於 44px） */
.play>.s11root{max-width:100%;box-sizing:border-box}.s11root .s11stg,.s11root .s11tray,.s11root .s11loose,.s11root .s11seat,.s11root .s11form{box-sizing:border-box;max-width:100%}
.s11ti{min-width:46px;min-height:46px}.s11rods,.s11cubes{min-height:46px;min-width:46px}.s11numb{min-height:50px}.s11lc{width:46px;height:46px}
@media (max-width:600px){.s11stg{padding:12px 16px 22px}.s11frame10{grid-template-columns:repeat(10,26px);gap:2px}.s11frame10 i{height:40px;min-height:40px}.s11tray{min-width:0;width:100%}}
/* iPhone 橫放（矮螢幕）：精簡版面，答案一定在畫面裡；▶ 移到左下角，不蓋中間的答案 */
@media (max-height:500px){
 .s11tr{flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 14px}
 .s11track{width:auto;flex:0 1 auto}.s11eng{width:78px}.s11car{width:52px;height:52px;margin-bottom:8px}.s11car b{font-size:30px}.s11wh{width:14px;height:14px;bottom:-7px}
 .s11parts{gap:8px}.s11cc{width:48px;height:48px;font-size:28px}.s11flags{gap:6px}.s11fg{width:44px;height:58px}.s11flag{width:30px;height:52px}
 .s11pics{gap:8px}.s11pic{width:72px;height:72px;padding:6px;border-radius:18px}
 .s11ten{gap:6px}.s11eq{font-size:28px;padding:0 14px}.s11tfs{gap:8px}.s11tf{grid-template-columns:repeat(5,26px);gap:3px;padding:4px}.s11tf i{height:26px}.s11dots{gap:8px}.s11dot{width:44px;height:44px}
 .s11pv{gap:6px}.s11pvn,.s11num{font-size:34px}.s11tray{min-height:64px;padding:6px 10px}.s11r1{height:62px}.s11frame10{grid-template-columns:repeat(10,28px);padding:4px}.s11frame10 i{height:30px;min-height:30px}.s11loose{gap:4px}.s11sr{min-height:56px;padding:4px 14px}.s11sr svg{height:46px}
 .s11form{gap:6px}.s11stg{padding:8px 40px 16px}.s11fk{height:40px}.s11frow{grid-template-columns:repeat(var(--cols),44px);gap:4px;padding:2px 6px}
 .s11nums{gap:10px}.s11numb{min-height:46px;min-width:56px;font-size:26px}
 .s11seat{padding:6px 8px}.s11dk{height:44px}.s11board{height:24px}
 .s11ckw{width:150px;height:150px}.s11clk{gap:6px}
 .s11owl{height:88px}.s11lets{gap:10px}.s11let{width:64px;height:64px;font-size:40px}
 body:has(.play .s11root) .nexthint{left:14px!important;right:auto!important;transform:none!important}
 .s11frame10 i{height:36px;min-height:36px}.s11tray{min-width:0}
}
/* iPhone 橫放：題目列變矮一點，題型改左右排，按鈕保持 44px 以上 */
@media (orientation:landscape) and (max-height:500px){
 .stage:has(.play .s11root) .bubble{min-height:0;padding:3px 8px 3px 14px}
 .stage:has(.play .s11root) .prompt{font-size:22px;line-height:1.25}
 .stage:has(.play .s11root) .speak{width:48px!important;height:48px!important}
 .play>.s11seat{display:grid;grid-template-columns:auto auto;grid-template-rows:auto auto;column-gap:14px;row-gap:2px;width:auto;align-items:center;padding:2px 8px}
 .play>.s11seat>.s11board{grid-column:1;grid-row:1;width:70%;justify-self:center;height:16px}.play>.s11seat>.s11grid{grid-column:1;grid-row:2;width:auto;grid-template-columns:auto repeat(var(--cols),minmax(64px,84px));gap:2px}
 .play>.s11seat>.s11nums{grid-column:2;grid-row:1 / span 2;display:grid;grid-template-columns:repeat(2,auto);gap:8px}.play>.s11seat>.s11nums:empty{display:none}
 .play>.s11seat .s11grid i{min-width:26px;min-height:26px;line-height:26px;font-size:17px}
 .play>.s11ta{flex-direction:row;align-items:center;width:auto;max-width:100%;gap:12px}.play>.s11ta>.s11desk{max-width:46%;padding:6px}.play>.s11ta>.s11rows{width:auto;flex:1;min-width:260px}
 .play>.s11or{flex-direction:row;align-items:center;width:auto;gap:16px}.play>.s11or .s11slots,.play>.s11or .s11ocs{flex-wrap:nowrap;margin-top:0;gap:6px}.play>.s11or .s11os,.play>.s11or .s11oc{width:84px;min-height:96px}
 .play>.s11pv .s11tray{min-height:56px}.play>.s11pv .s11loose{gap:2px}.play>.s11pv .s11lc{width:44px;height:44px}.play>.s11pv{gap:3px}
 .play>.s11form{flex-direction:row;justify-content:center;align-items:center;gap:16px}.play>.s11form>.s11nums{flex-direction:column;flex-wrap:nowrap;gap:8px}.play>.s11form .s11stg{padding:6px 30px 12px}
 .play>.s11ten{display:grid;grid-template-columns:auto auto;column-gap:16px;row-gap:4px;align-items:center;justify-items:center}.play>.s11ten>*{grid-column:1}.play>.s11ten>.s11nums{grid-column:2;grid-row:1 / span 3;flex-direction:column;flex-wrap:nowrap;gap:8px}.play>.s11ten>.s11nums:empty{display:none}
 .s11q .s11qo{flex-direction:row;gap:14px;padding:8px 14px}.s11q .s11qo .q9opts{flex:1 1 auto;width:auto;height:100%;align-items:center;gap:10px}.s11q .s11qo .q9o{height:100%;max-height:150px;min-height:0;font-size:17px;padding:6px}.s11q .s11qo .q9oi{width:clamp(48px,9.6vw,80px);height:clamp(48px,9.6vw,80px)}.s11q .s11qzc{font-size:clamp(24px,8.4vh,34px);padding:6px 16px}.s11q .s11qask{gap:8px}.s11q .s11qph .s11qask{flex-direction:column}.s11q .s11qpc{width:clamp(76px,24vh,96px);height:clamp(76px,24vh,96px)}.s11q .s11qspk{width:48px;height:48px;padding:8px}
 .s11q .s11qn{gap:6px;padding:6px 10px}.s11q .s11qn .s11bd{height:96px}
 body:has(.s11q) .petbub{display:none}   /* 橫放手機：寵物的對話框會蓋住右邊的卡片 */
 .s11q .s11qts{width:100%;flex-wrap:nowrap;gap:10px;padding:6px 12px;box-sizing:border-box}.s11q .s11qti{flex:1 1 0;width:auto;min-width:52px;max-width:124px;height:100%;max-height:150px;min-height:0;padding:5px 4px;box-sizing:border-box}.s11q .s11qti svg{width:auto;height:auto;max-width:84%;flex:1 1 auto;min-height:0}.s11q .s11qti small{flex:none;font-size:16px;white-space:nowrap}
 .play>.s11zp{flex-direction:row;gap:18px}.play>.s11okq{flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center}.play>.s11okq .s11okc{min-height:0;max-height:150px}
}`;document.head.appendChild(st);
}catch(e){console.log('n31a2',e);window.__s11terr=String(e&&e.stack||e)}}).toString()+')()')})();
