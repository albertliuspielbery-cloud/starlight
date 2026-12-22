/* ================= 3.2 第十二季新題型（n32a2_types.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * ear32  耳朵小偵探：聽一個字，二選一（ㄓ／ㄗ、ㄕ／ㄙ、ㄔ／ㄘ、ㄣ／ㄥ），旁邊有嘴巴鏡子（舌頭捲起來／平平的；嘴巴閉一點／聲音從鼻子後面出來）
 *        ear32:zh｜sh｜ch｜en｜all｜auto
 * body32 身體拼圖：face 五官放回臉上、joint 關節貼紙貼回喀啦先生的手肘膝蓋、slide 食物滑水道五站照順序
 * cvc32  換一個音：cvc32:cat-hat（自己找出換的是開頭、中間還是最後的音）｜auto
 * hand32 用手掌量一量：span 一個手掌一個手掌量（再看小長頸鹿量的不一樣）｜cmp 哪一個比較長（困難級不對齊）｜tall 身高尺旁邊誰最高
 * sub32  十幾減幾（拆一條十）：sub32:13-5｜auto
 * cmp32  一百以內比大小（先比十位）：cmp32:46|64｜auto
 * quest32 第 10 關大冒險：借 quest31 的畫面（資料在 QUEST31['66'～'70']，n32a1 併進去）
 * 圖：B32 的 ART32.piece／card 有就用，沒有用 A32 程式畫的圖（不用手機 emoji）。一句台詞一個錄音單位；數字用 n|、p| 片段。
 * 一定開心結束：答錯彈回來再試，第二次給發光提示；沒有扣分、沒有倒數。動畫只用移動、淡入、亮光。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof BUILD==='undefined')return;
/* ---------- 小寫字母畫在四線格上（照她寫字練習的字形 __LO7：12 最上線、38 中間虛線、64 紅色基線、90 最下線），小寫 l 才不會跟大寫 I 分不清 ---------- */
window.__LO32=window.__LO32||(()=>{const ADV={i:30,l:30,j:36,f:40,t:40,r:38,m:62,w:66};const esc2=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function inner(w,o){o=o||{};const LO=window.__LO7||{};let x=0,g='',hl='';const c=o.c||'#5A3AB0';const sw=o.sw||8;
  [...String(w)].forEach((ch,i)=>{const a=ADV[ch]||46;const p=LO[ch];
   if(i===o.hi)hl+=`<rect x="${x-3}" y="8" width="${a+6}" height="86" rx="10" fill="${o.hc||'#FFE27A'}"/>`;
   if(p)g+=`<path d="${p}" transform="translate(${x+a/2-50} 0)" fill="none" stroke="${i===o.hi?(o.hiC||'#C04A2A'):c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
   else g+=`<text x="${x+a/2}" y="64" font-size="60" text-anchor="middle" fill="${c}" font-family="var(--latin)">${esc2(ch)}</text>`;x+=a});
  const W=Math.max(30,x);const L=(y,col,d,wd)=>`<path d="M-4 ${y} H${W+4}" stroke="${col}" stroke-width="${wd||1.6}" ${d?'stroke-dasharray="4 4"':''} fill="none"/>`;
  const grid=o.grid===false?'':L(12,'#CDD4EC')+L(38,'#CDD4EC',1)+L(64,'#FFA8B8',0,2.2)+L(90,'#CDD4EC');
  return {W,svg:hl+grid+g}}
 function word(w,o){o=o||{};const r=inner(w,o);return `<svg class="lo32${o.cls?' '+o.cls:''}" viewBox="-6 4 ${r.W+12} 92" aria-label="${esc2(w)}" role="img">${r.svg}</svg>`}
 return {word,inner,has:()=>!!window.__LO7}})();
const X=window.__s12data||{};const T12=X.T12||{};const EAR=X.EAR32||{};const EARM=X.EARM||{};const HAND=X.HAND32||{};const PWD=X.PW||{};
const U=()=>window.__s11t||{};
const T=k=>T12[k]||'';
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
const glowEl=el=>{try{glow(el)}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const later=(f,ms)=>{const sc=S.screen,q=S.q;setTimeout(()=>{if(S.screen===sc&&S.q===q)f()},RM()?Math.min(ms,200):ms)};
const pickNot=(list,last)=>{let s,g=0;do{s=pick(list)}while(s===last&&list.length>1&&g++<12);return s};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const CHN=()=>(S.ch|0)+1;
const CUR=()=>{const c=CHN();if(c>=66&&c<=70)return c;return Math.min(70,Math.max(66,S.chDone|0))};
const FULL=type=>{try{const c=String(S.qs&&S.qs[S.q]||'');if(c.startsWith(type+':'))return c;
 if(c.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+c.slice(4));if(e&&String(e.t).startsWith(type+':'))return String(e.t)}}catch(e){}return type+':auto'};
const ARG=type=>FULL(type).slice(type.length+1);
const begin=()=>{S.__auto=null;S.ans=null;S.revKey=null;S.hint=null;S.miss=0};
const vh=k=>{try{return typeof voHas==='function'&&voHas(k)}catch(e){return false}};
const ZW=w=>vh('z1|'+w)?{zh:w,slow:1}:w;
const PH=()=>U().PH31||window.PH31||{snd:l=>({ph:'ph|'+l}),word:w=>({ph:'pw|'+w}),blend:w=>[{ph:'pw|'+w}]};
const icn=e=>{try{const f=U().icn;if(typeof f==='function')return f(e)}catch(_){}try{if(ICONART[e])return ICONART[e]}catch(_){}return ''};
const piece=id=>{try{const A=window.ART32;if(A&&typeof A.piece==='function'){const s=A.piece(id);if(s&&s.length>40)return s}}catch(e){}return ''};
let gk=0;const gid=()=>'s12t'+(++gk).toString(36)+Math.random().toString(36).slice(2,5);
const EYE=(x,y,r=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#2A1A14"/><circle cx="${x+r*.3}" cy="${y-r*.3}" r="${r*.34}" fill="#fff"/>`;
const spk=()=>`<button class="s11spk s12spk" aria-label="再聽一次">${icn('🔊')}</button>`;

/* ---------- 1. 耳朵小偵探 ear32 ---------- */
const MIRROR=(sym)=>{const g=gid();const curl=/[ㄓㄔㄕ]/.test(sym),flat=/[ㄗㄘㄙ]/.test(sym),en=sym==='ㄣ',eng=sym==='ㄥ';
 const mouth=en?'<path d="M30 62 Q50 72 70 62 Q50 66 30 62Z" fill="#C84A64"/>':'<path d="M28 58 Q50 84 72 58 Q50 64 28 58Z" fill="#C84A64"/>';
 const tongue=curl?'<path d="M36 70 Q50 74 60 64 Q64 58 58 56" stroke="#FF8FA0" stroke-width="7" fill="none" stroke-linecap="round"/>'
  :flat?'<ellipse cx="50" cy="71" rx="14" ry="4.5" fill="#FF8FA0"/>':en?'<path d="M40 64 Q50 60 58 62" stroke="#FF8FA0" stroke-width="4" fill="none" stroke-linecap="round"/>':'<ellipse cx="50" cy="73" rx="12" ry="4" fill="#FF8FA0"/>';
 const nose=eng?'<path d="M50 34 Q46 44 50 48 Q54 44 50 34Z" fill="#F2B8A0"/>'+[0,1,2].map(i=>`<path d="M${60+i*6} ${34+i*2} q4 4 0 8" stroke="#7A9AE8" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="${1-i*.25}"/>`).join(''):'<path d="M50 36 Q47 44 50 47 Q53 44 50 36Z" fill="#F2B8A0"/>';
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D8ECFF"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="#B8D8F8"/><circle cx="50" cy="50" r="40" fill="url(#${g})"/>
  <circle cx="50" cy="54" r="30" fill="#FFE4D4"/>${EYE(40,44,3)}${EYE(60,44,3)}${nose}${mouth}${tongue}<ellipse cx="36" cy="56" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/><ellipse cx="64" cy="56" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/><path d="M28 24 Q36 18 44 22" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/></svg>`};
const EARSVG=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="#FFF3B0"/><path d="M38 28 Q62 20 66 44 Q66 58 56 62 Q52 74 44 74 Q36 72 38 64" stroke="#F2B8A0" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M48 40 Q56 42 54 50" stroke="#E8A088" stroke-width="4" fill="none" stroke-linecap="round"/>${[0,1].map(i=>`<path d="M${74+i*7} ${38+i*0} q6 10 0 20" stroke="#7A5CE0" stroke-width="3" fill="none" stroke-linecap="round" opacity="${1-i*.4}"/>`).join('')}</svg>`;
function bEar(play,sp){begin();let a=ARG('ear32').split(':')[0];
 let grps=Object.keys(EAR).filter(k=>(EAR[k].ch||66)<=CUR());if(!grps.length)grps=Object.keys(EAR);
 const gk2=EAR[a]?a:pickNot(grps,S.__ear32g);S.__ear32g=gk2;const G=EAR[gk2];if(!G)return BUILD.quiz(play,sp,'');
 const w=pickNot(G.w,S.__ear32w);S.__ear32w=w;const ans=w[1];const fin=!!G.fin;
 const pic=w[2]?icn(w[2]):'';const syms=Math.random()<.5?[G.a,G.b]:[G.b,G.a];
 P(fin?T('S12T_ear_capf'):T('S12T_ear_cap'),[fin?T('S12T_ear_qf'):T('S12T_ear_q'),_(),ZW(w[0])],sp);
 play.innerHTML=`<div class="s12ear"><div class="s12ecard">${pic?`<span class="s12epic">${pic}</span>`:`<span class="s12epic">${EARSVG}</span>`}${spk()}</div>
  <div class="s12eops">${syms.map(s=>`<button class="s12eop" data-s="${s}" aria-label="${s}"><b>${s}</b><span class="s12mir">${MIRROR(s)}</span></button>`).join('')}</div></div>`;
 $('.s12spk',play).onclick=()=>{try{sfx('pop')}catch(e){}SAY([ZW(w[0])])};
 const bs=$$('.s12eop',play);
 bs.forEach(b=>b.onclick=()=>{if(S.lock)return;const s=b.dataset.s;if(s!==ans){W(b);SAY([EARM[s]||'',_(250),ZW(w[0])]);return}
  OK(b,[w[3],_(250),EARM[ans]||''])});
 S.hint=m=>{if(m===1)PS(fin?T('S12T_ear_hf'):T('S12T_ear_h'),[fin?T('S12T_ear_hf'):T('S12T_ear_h'),_(250),ZW(w[0])]);else{PS(T('S12T_glow'));glowEl(bs.find(b=>b.dataset.s===ans))}};
 S.__auto=()=>bs.find(b=>b.dataset.s===ans).click()}

/* ---------- 2. 身體拼圖 body32 ---------- */
const SKIN='#FFE4D4';
// 五官（B32 的 ART32.piece('eyes') 這類有就用）
const FACEP={
 eyes:()=>piece('eyes')||`<svg viewBox="0 0 100 40"><ellipse cx="26" cy="20" rx="13" ry="14" fill="#fff"/><ellipse cx="74" cy="20" rx="13" ry="14" fill="#fff"/>${EYE(27,22,7)}${EYE(75,22,7)}</svg>`,
 ears:()=>piece('ears')||`<svg viewBox="0 0 100 40"><path d="M14 6 Q2 20 14 34 Q22 30 20 20 Q22 10 14 6Z" fill="#FFD2BC"/><path d="M86 6 Q98 20 86 34 Q78 30 80 20 Q78 10 86 6Z" fill="#FFD2BC"/><path d="M12 14 Q8 20 12 26" stroke="#F2A890" stroke-width="2.4" fill="none"/><path d="M88 14 Q92 20 88 26" stroke="#F2A890" stroke-width="2.4" fill="none"/></svg>`,
 nose:()=>piece('nose')||`<svg viewBox="0 0 100 40"><path d="M50 4 Q42 26 38 30 Q50 38 62 30 Q58 26 50 4Z" fill="#FFC8B0"/><circle cx="45" cy="30" r="2.6" fill="#E8A088"/><circle cx="55" cy="30" r="2.6" fill="#E8A088"/></svg>`,
 mouth:()=>piece('mouth')||`<svg viewBox="0 0 100 40"><path d="M26 12 Q50 44 74 12 Q50 22 26 12Z" fill="#E8506A"/><path d="M38 26 Q50 34 62 26 Q50 30 38 26Z" fill="#FF9AAE"/></svg>`,
 brows:()=>piece('brows')||`<svg viewBox="0 0 100 40"><path d="M10 26 Q24 12 40 22" stroke="#7A4A2A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M60 22 Q76 12 90 26" stroke="#7A4A2A" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`};
// 臉上的位置（％，在 300×300 的臉上）[左, 上, 寬, 高]
// 每個位置一格（耳朵左右各一格，不會蓋住眼睛、鼻子的格子）
const EAR1=(r)=>`<svg viewBox="0 0 30 50"><g transform="${r?'translate(30 0) scale(-1 1)':''}"><path d="M22 6 Q4 10 6 26 Q8 42 22 44 Q28 36 24 26 Q28 14 22 6Z" fill="#FFD2BC"/><path d="M18 16 Q12 24 18 34" stroke="#F2A890" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></svg>`;
const FSL=[['brows',22,23,56,15],['eyes',20,38,60,17],['nose',36,55,28,15],['mouth',30,70,40,15],['ears',1,40,16,24,()=>piece('ear_l')||EAR1(0)],['ears',83,40,16,24,()=>piece('ear_r')||EAR1(1)]];
const FNAME={eyes:'眼睛',ears:'耳朵',nose:'鼻子',mouth:'嘴巴',brows:'眉毛'};
const FQ={eyes:'S12T_eyes',ears:'S12T_ears',nose:'S12T_nose',mouth:'S12T_mouth',brows:'S12T_brows'};
const FACE=()=>{const g=gid();return piece('face')||`<svg viewBox="0 0 300 300" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFF0E6"/><stop offset="1" stop-color="${SKIN}"/></radialGradient></defs>
 <path d="M58 120 Q50 40 150 34 Q250 40 242 120 Q236 80 150 74 Q64 80 58 120Z" fill="#8A5A3A"/><ellipse cx="150" cy="160" rx="96" ry="112" fill="url(#${g})"/><path d="M60 130 Q70 64 150 60 Q230 64 240 130 Q220 92 150 90 Q80 92 60 130Z" fill="#8A5A3A"/>
 <ellipse cx="96" cy="196" rx="16" ry="9" fill="#FF9AAE" opacity=".5"/><ellipse cx="204" cy="196" rx="16" ry="9" fill="#FF9AAE" opacity=".5"/><ellipse cx="110" cy="96" rx="22" ry="10" fill="#fff" opacity=".2"/></svg>`};
function bFace(play,sp){const all=['eyes','nose','mouth','ears','brows'];const n=byD(3,4,5);const parts=shuffle(all.slice(0,n));let k=0;const done=new Set();
 P(T('S12T_face_q'),[T('S12T_face_q')],sp);
 play.innerHTML=`<div class="s12face"><div class="s12fbox"><span class="s12fsv">${FACE()}</span>${FSL.filter(x=>all.slice(0,n).includes(x[0])).map(([p,l,t,w,h],i)=>`<button class="s12fslot" data-p="${p}" data-i="${FSL.findIndex(y=>y[0]===p&&y[1]===l)}" style="left:${l}%;top:${t}%;width:${w}%;height:${h}%" aria-label="${FNAME[p]}的位置"><span class="s12fin"></span></button>`).join('')}</div>
  <div class="s12ftray"><span class="s12fcur"></span><b class="s12fnm"></b></div></div>`;
 const tray=$('.s12fcur',play),nm=$('.s12fnm',play),slots=$$('.s12fslot',play);
 const show=()=>{const p=parts[k];tray.innerHTML=FACEP[p]();nm.textContent=FNAME[p];tray.parentElement.classList.remove('s12in');void tray.offsetWidth;tray.parentElement.classList.add('s12in');later(()=>SAY([T(FQ[p])]),k?500:1400)};
 const pickM=innerHeight<=500&&innerWidth>innerHeight;if(!pickM)show();
 slots.forEach(b=>b.onclick=()=>{if(S.lock)return;const p=parts[k];if(!p)return;if(b.dataset.p!==p){if(done.has(b.dataset.p))return;W(b);SAY([T(FQ[p])]);return}
  slots.filter(x=>x.dataset.p===p).forEach(x=>{const f=FSL[+x.dataset.i];x.querySelector('.s12fin').innerHTML=f&&f[5]?f[5]():FACEP[p]();x.classList.add('done')});done.add(p);ding(null);k++;
  if(k>=parts.length){tray.parentElement.style.visibility='hidden';OK(b,[T('S12T_face_a')])}else{if(vh('z|'+FNAME[p]))SAY([FNAME[p]]);show()}});
 S.hint=m=>{const p=parts[k];if(!p)return;if(m===1)PS(T(FQ[p]));else{PS(T('S12T_glow'));glowEl(slots.find(b=>b.dataset.p===p))}};
 S.__auto=()=>{const go=()=>{const p=parts[k];if(!p)return;const b=slots.find(x=>x.dataset.p===p);b.click();if(k<parts.length)setTimeout(go,RM()?150:350)};go()};
 // iPhone 橫放：臉只有兩百多像素高，五官的格子太小（不到 44pt）→ 改成「發光的地方要放什麼？」三張大卡片選一張
 if(pickM)facePick(play,parts,slots,tray,nm)}
function facePick(play,parts,slots,tray,nm){let k=0;const wrap=tray.parentElement;wrap.classList.add('s12pick');slots.forEach(b=>{b.tabIndex=-1;b.style.pointerEvents='none'});
 const all=[...new Set(slots.map(b=>b.dataset.p))];
 const ask=()=>{const p=parts[k];slots.forEach(b=>b.classList.toggle('s12tgt',b.dataset.p===p&&!b.classList.contains('done')));
  const ops=shuffle([p,...shuffle(all.filter(x=>x!==p)).slice(0,2)]);
  wrap.innerHTML=ops.map(o=>`<button class="s12fop" data-p="${o}" aria-label="${FNAME[o]}"><span>${FACEP[o]()}</span><b>${FNAME[o]}</b></button>`).join('');
  $$('.s12fop',wrap).forEach(x=>x.onclick=()=>{if(S.lock)return;const want=parts[k];if(!want)return;if(x.dataset.p!==want){W(x);return}
   slots.filter(y=>y.dataset.p===want).forEach(y=>{const f=FSL[+y.dataset.i];y.querySelector('.s12fin').innerHTML=f&&f[5]?f[5]():FACEP[want]();y.classList.add('done');y.classList.remove('s12tgt')});ding(null);k++;
   if(k>=parts.length){wrap.style.visibility='hidden';OK(x,[T('S12T_face_a')])}else{if(vh('z|'+FNAME[want]))SAY([FNAME[want]]);ask()}});
  later(()=>SAY([T('S12T_face_pick')]),k?500:1400)};
 ask();
 S.hint=m=>{const p=parts[k];if(!p)return;if(m===1)PS(T('S12T_face_pick'));else{PS(T('S12T_glow'));glowEl($$('.s12fop',wrap).find(b=>b.dataset.p===p))}};
 S.__auto=()=>{const go=()=>{const p=parts[k];if(!p)return;const b=$$('.s12fop',wrap).find(x=>x.dataset.p===p);if(b)b.click();if(k<parts.length)setTimeout(go,RM()?150:350)};go()}}
// 喀啦先生的關節：手肘、膝蓋（位置照 A32 畫的木頭小人；B32 的圖有就用，位置照 ART32.piece('kala_pos')）
const STICKER=()=>piece('joint_sticker')||`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="#FFD24D"/><path d="M30 12 L35 25 L49 25 L38 33 L42 47 L30 39 L18 47 L22 33 L11 25 L25 25Z" fill="#FFF6C8"/><circle cx="22" cy="20" r="4" fill="#fff" opacity=".6"/></svg>`;
function bJoint(play,sp){const kala=b=>{try{const f=window.__s12friend;if(f)return `<svg viewBox="0 0 100 100">${f('kala',b?'bend':'stand')}</svg>`}catch(e){}return ''};
 // 關節位置（％，在 100×100 的人偶上）：B32 的喀啦先生用 ART32.kalaPos(pose)；沒有時用 A32 退路人偶的位置
 const KP=p=>{try{const f=window.ART32&&ART32.kalaPos;const o=f&&f(p);if(o&&o.elbow&&o.knee)return [['elbow',...o.elbow[0]],['elbow',...o.elbow[1]],['knee',...o.knee[0]],['knee',...o.knee[1]]]}catch(e){}
  return p==='bend'?[['elbow',26,62],['elbow',74,62],['knee',36,86],['knee',64,86]]:[['elbow',27,66],['elbow',73,66],['knee',42,87],['knee',58,87]]};
 const JP=KP('stand');
 const order=shuffle(byD(['elbow','knee'],['elbow','knee','elbow'],['elbow','knee','elbow','knee']));let k=0;
 P(T('S12T_joint_q'),[T('S12T_joint_q')],sp);
 play.innerHTML=`<div class="s12joint"><div class="s12jbox"><span class="s12jsv">${kala(false)}</span>${JP.map(([t,x,y],i)=>`<button class="s12jslot" data-t="${t}" data-i="${i}" style="left:${x}%;top:${y}%" aria-label="${t==='elbow'?'手肘':'膝蓋'}"><span class="s12jin"></span></button>`).join('')}</div>
  <div class="s12ftray"><span class="s12fcur">${STICKER()}</span><b class="s12fnm"></b></div></div>`;
 const slots=$$('.s12jslot',play),nm=$('.s12fnm',play);
 const ask=()=>{const t=order[k];nm.textContent=t==='elbow'?'手肘':'膝蓋';later(()=>SAY([T(t==='elbow'?'S12T_elbow':'S12T_knee')]),k?400:1300)};ask();
 slots.forEach(b=>b.onclick=()=>{if(S.lock)return;const t=order[k];if(!t||b.classList.contains('done'))return;if(b.dataset.t!==t){W(b);SAY([T(t==='elbow'?'S12T_elbow':'S12T_knee')]);return}
  b.querySelector('.s12jin').innerHTML=STICKER();b.classList.add('done');ding(null);k++;
  if(k>=order.length){$('.s12jsv',play).innerHTML=kala(true);const JB=KP('bend');slots.forEach(x=>{const q=JB[+x.dataset.i];if(q){x.style.left=q[1]+'%';x.style.top=q[2]+'%'}});try{tone(330,0,.08,'triangle',.06);tone(440,.1,.08,'triangle',.06)}catch(e){}OK(b,[T('S12T_joint_a')])}else ask()});
 S.hint=m=>{const t=order[k];if(!t)return;if(m===1)PS(T(t==='elbow'?'S12T_elbow':'S12T_knee'));else{PS(T('S12T_glow'));glowEl(slots.find(b=>b.dataset.t===t&&!b.classList.contains('done')))}};
 S.__auto=()=>{const go=()=>{const t=order[k];if(!t)return;const b=slots.find(x=>x.dataset.t===t&&!x.classList.contains('done'));if(b)b.click();if(k<order.length)setTimeout(go,RM()?150:350)};go()}}
// 食物滑水道五站（明亮、圓圓的繪本風；不畫真實解剖）
const STN=[['mouth','S12T_st_mouth','#FF8FA8'],['eso','S12T_st_eso','#FFB86B'],['stom','S12T_st_stom','#FF9AC8'],['small','S12T_st_small','#9FDB8A'],['large','S12T_st_large','#8FCBF5']];
const STIC={
 mouth:'<path d="M14 26 Q32 52 50 26 Q32 34 14 26Z" fill="#E8506A"/><path d="M22 30 L26 34 L30 30 L34 34 L38 30 L42 34" stroke="#fff" stroke-width="2.4" fill="none"/>',
 eso:'<path d="M20 8 Q14 24 26 32 Q40 40 32 56" stroke="#FFB86B" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M20 8 Q14 24 26 32 Q40 40 32 56" stroke="#FFE2B8" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 6"/>',
 stom:'<path d="M22 12 Q46 10 48 30 Q50 52 28 50 Q14 48 18 36 Q22 28 30 30" stroke="#FF9AC8" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="34" cy="34" r="2" fill="#fff"/><circle cx="40" cy="26" r="1.6" fill="#fff"/>',
 small:'<path d="M14 16 Q32 8 46 16 Q50 24 32 26 Q14 28 16 36 Q20 44 46 42 Q52 48 34 52" stroke="#9FDB8A" stroke-width="7" fill="none" stroke-linecap="round"/>',
 large:'<path d="M14 50 V20 Q14 12 22 12 H42 Q50 12 50 20 V50" stroke="#8FCBF5" stroke-width="10" fill="none" stroke-linecap="round"/>'};
const stIcon=k=>piece('st_'+k)||`<svg viewBox="0 0 64 64" aria-hidden="true">${STIC[k]||''}</svg>`;
// 刷牙的四個面：上面、下面＝張開的嘴，那一排牙齒發亮；裡面、外面＝從上往下看一排牙齒，舌頭那一邊／嘴唇那一邊發亮。每張底色不同
const SPK=(x,y,r)=>`<path d="M${x} ${y-r} L${x+r*.28} ${y-r*.28} L${x+r} ${y} L${x+r*.28} ${y+r*.28} L${x} ${y+r} L${x-r*.28} ${y+r*.28} L${x-r} ${y} L${x-r*.28} ${y-r*.28}Z" fill="#FFD24D"/>`;
const TOOTHI={
 // 上面、下面：一張笑笑的臉（不單獨畫一張嘴），那一排牙齒有金色的邊
 row(up){const T1=(y,h,on,fl)=>[17.6,24.8,32,39.2,46.4].map((x,i)=>{const e=[2,.5,0,.5,2][i]*(fl?-1:1);return `<rect x="${(x-3.3).toFixed(1)}" y="${(y+e).toFixed(1)}" width="6.6" height="${h}" rx="2.4" fill="${on?'#FFFFFF':'#D48A9C'}"${on?' stroke="#FFC21A" stroke-width="1.8"':''}/>`}).join('');
  return `<rect x="1" y="1" width="62" height="62" rx="16" fill="${up?'#CFE9FF':'#CDF3DC'}"/><circle cx="32" cy="33" r="28" fill="#FFDCC4"/>${[21,43].map(x=>`<circle cx="${x}" cy="18" r="4.2" fill="#4A3A6A"/><circle cx="${x+1.4}" cy="16.4" r="1.5" fill="#FFFFFF"/>`).join('')}<ellipse cx="11.5" cy="27" rx="4" ry="2.8" fill="#FF9AAE"/><ellipse cx="52.5" cy="27" rx="4" ry="2.8" fill="#FF9AAE"/>
   <path d="M11.5 30 Q32 24 52.5 30 Q52 56 32 56.5 Q12 56 11.5 30Z" fill="#B2455F" stroke="#FF8FA6" stroke-width="2.2"/>${T1(28.4,9.4,up,false)}${T1(42.4,8.8,!up,true)}${up?SPK(56,9,5.4)+SPK(8,9,4):SPK(56,55,5.4)+SPK(8,55,4)}`},
 arch(inn){const N=9,P=[];for(let i=0;i<N;i++){const a=Math.PI*(1-i/(N-1));P.push([32+19*Math.cos(a),45-25*Math.sin(a),90-a*180/Math.PI])}
  return `<rect x="2" y="2" width="60" height="60" rx="16" fill="${inn?'#E6DCFF':'#FFF0BF'}"/><path d="M6 50 Q4 9 32 9 Q60 9 58 50 Q56 57 46 57 H18 Q8 57 6 50Z" fill="#FFA3B6"/><path d="M22 57 Q20 33 32 33 Q44 33 42 57Z" fill="#F2708E"/><path d="M32 39 V54" stroke="#DE5878" stroke-width="1.6" stroke-linecap="round"/>
   <path d="${inn?'M20.4 50 Q18 27.6 32 27.6 Q46 27.6 43.6 50':'M7 50 Q5 12.4 32 12.4 Q59 12.4 57 50'}" stroke="#FFC21A" stroke-width="5" fill="none" stroke-linecap="round"/>${P.map(([x,y,r])=>`<rect x="${(x-3.8).toFixed(1)}" y="${(y-4.6).toFixed(1)}" width="7.6" height="9.2" rx="3" fill="#FFFFFF" transform="rotate(${r.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`).join('')}${inn?SPK(32,46,6):SPK(9,10,5.6)+SPK(55,10,5.6)}`}};
const toothIcon=k=>{try{const b=k==='up'?TOOTHI.row(true):k==='down'?TOOTHI.row(false):k==='in'?TOOTHI.arch(true):k==='out'?TOOTHI.arch(false):'';return b?`<svg viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`:''}catch(e){return ''}};
const RICE=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="21" r="19" fill="#FFC98A"/><path d="M20 6 Q34 22 32 30 Q28 36 20 36 Q12 36 8 30 Q6 22 20 6Z" fill="#FFFFFF" stroke="#E8A860" stroke-width="1"/><rect x="11" y="26" width="18" height="9" rx="3" fill="#3A5A4A"/>${EYE(16,22,1.8)}${EYE(24,22,1.8)}<path d="M18 26 Q20 28 22 26" stroke="#8A5A3A" stroke-width="1.2" fill="none"/></svg>`;
function bSlide(play,sp){let k=0;const order=STN.map(s=>s[0]);const cards=shuffle(STN.slice());
 P(T('S12T_slide_q'),[T('S12T_slide_q')],sp);
 const SP=[[14,20],[30,46],[50,30],[68,56],[86,34]];   // 五站在滑水道上的位置（％）
 const g=gid();
 play.innerHTML=`<div class="s12slide"><div class="s12sbox"><svg class="s12ssv" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFD0DC"/><stop offset=".5" stop-color="#FFE8C8"/><stop offset="1" stop-color="#D8ECFF"/></linearGradient></defs>
   <path d="M56 28 C 90 30, 100 70, 120 64 S 180 30, 200 42 S 250 90, 272 78 S 330 40, 344 48" stroke="url(#${g})" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M56 28 C 90 30, 100 70, 120 64 S 180 30, 200 42 S 250 90, 272 78 S 330 40, 344 48" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="3 12" opacity=".8"/></svg>
   ${SP.map(([x,y],i)=>`<span class="s12stop" data-i="${i}" style="left:${x}%;top:${y}%"><i>${i+1}</i></span>`).join('')}<span class="s12rice" style="left:${SP[0][0]-9}%;top:${SP[0][1]-14}%">${RICE}</span></div>
  <div class="s12scards">${cards.map(([k2,t])=>`<button class="s12scard" data-k="${k2}"><span>${stIcon(k2)}</span><b>${esc(T(t))}</b></button>`).join('')}</div></div>`;
 const bs=$$('.s12scard',play),rice=$('.s12rice',play),stops=$$('.s12stop',play);
 bs.forEach(b=>b.onclick=()=>{if(S.lock||b.classList.contains('done'))return;const want=order[k];if(b.dataset.k!==want){W(b);if(k===0)SAY([T('S12T_slide_h')]);return}
  b.classList.add('done');const st=stops[k];st.classList.add('on');st.innerHTML=stIcon(want);const [x,y]=SP[k];rice.style.left=(x-9)+'%';rice.style.top=(y-14)+'%';ding(null);
  const line=T(STN[k][1]+'_s');k++;
  if(k>=order.length){OK(b,[line,_(300),T('S12T_slide_a')])}else SAY([line])});
 S.hint=m=>{const w=order[k];if(m===1)PS(k===0?T('S12T_slide_h'):T('S12T_slide_q'));else{PS(T('S12T_glow'));glowEl(bs.find(b=>b.dataset.k===w))}};
 S.__auto=()=>{const go=()=>{const w=order[k];if(!w)return;bs.find(b=>b.dataset.k===w).click();if(k<order.length)setTimeout(go,RM()?150:450)};go()}}
function bBody(play,sp){begin();const a=ARG('body32');const m=['face','joint','slide'].includes(a)?a:pick(['face','joint','slide']);
 if(m==='joint')return bJoint(play,sp);if(m==='slide')return bSlide(play,sp);return bFace(play,sp)}

/* ---------- 3. 換一個音 cvc32 ---------- */
const pwPic=w=>{try{const f=U().pwPic;if(typeof f==='function'){const s=f(w);if(s)return s}}catch(e){}return ''};
const ALLW=()=>{const A=Object.assign({},(window.__s11data||{}).PW||{},PWD);return A};
const wcard=(w,hi)=>{const p=pwPic(w);const L=window.__LO32?__LO32.word(w,{hi:hi>=0?hi:undefined}):[...w].map((c,i)=>`<i${i===hi?' class="hi"':''}>${esc(c)}</i>`).join('');
 return `<span class="s12wpic">${p||(()=>{try{if(window.__LO32&&__LO32.has()){const r=__LO32.inner(w,{});return `<svg viewBox="0 0 100 70" aria-hidden="true"><rect x="4" y="6" width="92" height="58" rx="14" fill="#FFFDF4"/><svg x="10" y="12" width="80" height="46" viewBox="-6 4 ${r.W+12} 92">${r.svg}</svg></svg>`}}catch(e){}return `<svg viewBox="0 0 100 70" aria-hidden="true"><rect x="4" y="6" width="92" height="58" rx="14" fill="#FFFDF4"/><text x="50" y="47" font-size="30" text-anchor="middle" fill="#5A3AB0" font-family="var(--latin)">${esc(w)}</text></svg>`})()}</span><span class="s12wl">${L}</span>`};
const CVC_AUTO=['cat-hat','cat-bat','big-pig','hot-pot','hop-top','pen-ten','hen-pen','bed-red','fan-pan','fin-pin','log-dog','lid-kid','cap-map','pot-pet','bat-bag','bed-red','net-pet','bag-tag'];
function bCvc(play,sp){begin();let a=ARG('cvc32');let m=a.match(/^([a-z]{3})-([a-z]{3})$/);
 if(!m){const ok=CVC_AUTO.filter(x=>{const [f,t]=x.split('-');const W2=ALLW();return W2[f]&&W2[t]&&(W2[f].ch||61)<=CUR()&&(W2[t].ch||61)<=CUR()});m=pickNot(ok.length?ok:CVC_AUTO,S.__cvc).match(/^([a-z]{3})-([a-z]{3})$/);S.__cvc=m[0]}
 const [,from,to]=m;let pos=0;for(let i=0;i<3;i++)if(from[i]!==to[i]){pos=i;break}
 const nl=to[pos];const W2=ALLW();
 const pool=Object.keys(W2).filter(x=>x!==from&&x!==to&&x.length===3&&(W2[x].ch||61)<=Math.max(CUR(),66)&&(pwPic(x)||byD(0,1,1)));
 const near=pool.filter(x=>[0,1,2].filter(i=>x[i]===to[i]).length>=1);
 const ops=shuffle([to,...shuffle(near.length>=2?near:pool).slice(0,byD(1,2,2))]);
 const q=T('S12T_cvc_q'+pos);
 P(`<b class="kw s12lo">${window.__LO32?__LO32.word(from,{c:'currentColor'}):esc(from)}</b> → ？`,[q,_(),PH().word(from),_(300),T('S12T_cvc_change'),PH().snd(nl)],sp);
 play.innerHTML=`<div class="s12cvc"><div class="s12cfrom">${wcard(from,pos)}</div><span class="s12carrow"><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M6 20 H44 M34 8 L48 20 L34 32" stroke="#7A5CE0" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><b class="s12cnew">${window.__LO32?__LO32.word(nl,{c:'#C04A2A'}):esc(nl)}</b></span>${spk()}
  <div class="s12cops">${ops.map(w=>`<button class="s12cop" data-w="${w}" aria-label="${w}">${wcard(w,-1)}</button>`).join('')}</div></div>`;
 $('.s12spk',play).onclick=()=>{try{sfx('pop')}catch(e){}SAY([PH().word(from),_(300),T('S12T_cvc_change'),PH().snd(nl)])};
 const bs=$$('.s12cop',play);
 bs.forEach(b=>b.onclick=()=>{if(S.lock)return;const w=b.dataset.w;if(w!==to){W(b);SAY([PH().word(w)]);return}OK(b,[...[].concat(PH().blend(to))])});
 S.hint=m2=>{if(m2===1)PS(T('S12T_cvc_h'),[T('S12T_cvc_h'),_(250),PH().snd(nl)]);else{PS(T('S12T_glow'));glowEl(bs.find(b=>b.dataset.w===to))}};
 S.__auto=()=>bs.find(b=>b.dataset.w===to).click()}

/* ---------- 4. 用手掌量一量 hand32 ---------- */
const HANDSVG=(c)=>`<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M6 30 Q4 22 10 20 L16 20 L14 10 Q14 6 18 6 Q21 6 21 10 L22 18 L24 6 Q25 2 28 3 Q31 4 30 8 L29 18 L33 8 Q34 5 37 6 Q40 7 39 11 L35 22 L42 14 Q45 11 48 13 Q50 16 47 19 L38 30 Q32 36 20 36 Q8 36 6 30Z" fill="${c||'#FFD2BC'}"/><path d="M14 26 Q24 30 34 26" stroke="#F2A890" stroke-width="1.6" fill="none"/></svg>`;
const OBJ={desk:(w)=>`<svg viewBox="0 0 ${w} 60" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="6" width="${w}" height="16" rx="6" fill="#E8B070"/><rect x="0" y="6" width="${w}" height="5" rx="2.5" fill="#F7D2A0"/><rect x="8" y="22" width="10" height="36" rx="3" fill="#C8925A"/><rect x="${w-18}" y="22" width="10" height="36" rx="3" fill="#C8925A"/></svg>`,
 shelf:(w)=>`<svg viewBox="0 0 ${w} 60" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="4" width="${w}" height="52" rx="6" fill="#C8A0F0"/><rect x="6" y="10" width="${w-12}" height="18" rx="3" fill="#FFF6FF"/><rect x="6" y="32" width="${w-12}" height="18" rx="3" fill="#FFF6FF"/>${Array.from({length:Math.floor(w/26)},(_,i)=>`<rect x="${10+i*26}" y="12" width="12" height="15" rx="2" fill="${['#FF8FA8','#7FC8FF','#FFD24D','#9FDB8A'][i%4]}"/>`).join('')}</svg>`,
 bed:(w)=>`<svg viewBox="0 0 ${w} 60" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="22" width="${w}" height="24" rx="8" fill="#9FC8F0"/><rect x="0" y="16" width="${Math.min(70,w*.2)}" height="18" rx="8" fill="#FFFFFF"/><rect x="0" y="44" width="${w}" height="10" rx="4" fill="#B8865A"/><rect x="${w*.3}" y="20" width="${w*.7}" height="16" rx="8" fill="#FFB8D0"/></svg>`,
 rope:(w)=>`<svg viewBox="0 0 ${w} 60" preserveAspectRatio="none" aria-hidden="true"><path d="M12 30 ${Array.from({length:8},(_,i)=>`Q${12+(i+.5)*(w-24)/8} ${i%2?22:38} ${12+(i+1)*(w-24)/8} 30`).join(' ')}" stroke="#FF8FB8" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="0" y="22" width="14" height="16" rx="5" fill="#7FC8FF"/><rect x="${w-14}" y="22" width="14" height="16" rx="5" fill="#7FC8FF"/></svg>`};
function bSpan(play,sp){const L=HAND.span||[['桌子',6,'desk']];const o=pickNot(L,S.__span);S.__span=o;const [nm,n0,kind]=o;const n=Math.max(3,n0+byD(-2,0,1));const fr=Math.max(2,Math.round(n*.6));
 P(`用手掌量${esc(nm)}`,[T('S12T_span_q')],sp);
 play.innerHTML=`<div class="s12span"><div class="s12room"><div class="s12sobj"><i class="s12floor"></i>${(OBJ[kind]||OBJ.desk)(n*60)}<div class="s12hands"></div><div class="s12hands fr"></div></div></div>
  <button class="s12bigbtn" aria-label="放一個手掌"><span>${HANDSVG()}</span><b>放手掌</b></button><div class="s11nums s12nums"></div></div>`;
 const box=$('.s12hands',play),frb=$('.s12hands.fr',play),btn=$('.s12bigbtn',play),nums=$('.s12nums',play);let k=0,fin=false;
 later(()=>SAY([T('S12T_span_how')]),1500);
 const place=()=>{if(S.lock||fin||k>=n)return;k++;const h=document.createElement('span');h.className='s12hand';h.style.left=((k-1)/n*100)+'%';h.style.width=(100/n)+'%';h.innerHTML=HANDSVG();box.appendChild(h);try{tone(500+k*40,0,.08,'triangle',.06)}catch(e){}SAY([String(k)]);
  if(k>=n){fin=true;btn.disabled=true;later(ask,700)}};
 btn.onclick=place;$('.s12sobj',play).onclick=place;
 const ask=()=>{const ops=shuffle([n,n+1,n-1].filter(v=>v>0));nums.innerHTML=ops.map(v=>`<button class="s11numb" data-n="${v}">${v}</button>`).join('');SAY([T('S12T_span_n')]);
  $$('.s11numb',nums).forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==n){W(b);return}ding(b);nums.innerHTML='';
   SAY([`一共${n}個手掌！`,_(300),T('S12T_span_fr')]).then(()=>{if(!play.isConnected)return;for(let i=0;i<fr;i++){const h=document.createElement('span');h.className='s12hand big';h.style.left=(i/fr*100)+'%';h.style.width=(100/fr)+'%';h.innerHTML=HANDSVG('#F2C890');frb.appendChild(h)}
    later(()=>OK(btn,[`一共${fr}個手掌！`,_(300),T('S12T_span_diff')]),500)})})};
 S.hint=m=>{if(m===1)PS(T('S12T_span_how'));else{PS(T('S12T_glow'));glowEl(k<n?btn:$$('.s11numb',nums).find(b=>+b.dataset.n===n))}};
 S.__auto=()=>{const go=()=>{if(k<n){place();setTimeout(go,RM()?60:180)}else{const t=()=>{const b=$$('.s11numb',nums).find(x=>+x.dataset.n===n);if(b)b.click();else setTimeout(t,200)};setTimeout(t,RM()?300:900)}};go()}}
const STICK=(c,len,off,ic)=>`${ic?`<span class="s12sic">${icn(ic)||''}</span>`:''}<span class="s12trk"><i style="margin-left:${off}%;width:${len}%;background:${c}"></i></span>`;
function bCmp(play,sp){const L=HAND.cmp||[['鉛筆','蠟筆','✏️','🖍️']];const o=pickNot(L,S.__hcmp);S.__hcmp=o;const [a,b,ia,ib]=o;
 let la=rnd(45,92),lb=rnd(45,92);while(Math.abs(la-lb)<12)lb=rnd(45,92);const far=S.diff==='hard';const win=la>lb?0:1;
 P(T('S12T_cmp_q'),[far?T('S12T_cmp_far'):T('S12T_cmp_q')],sp);
 const off=far?[rnd(0,8),rnd(0,8)]:[0,0];
 const pics=[ia,ib].every(x=>x&&!/^[a-z]/.test(x));   // 兩個都有圖才放圖，不然不留空位
 play.innerHTML=`<div class="s12cmp${far?' far':''}${pics?'':' nop'}">${[[a,la,ia,'#FFB86B'],[b,lb,ib,'#7FC8FF']].map(([nm,len,ic,c],i)=>`<button class="s12crow" data-i="${i}" aria-label="${esc(nm)}" ">${STICK(c,len,off[i],pics?ic:'')}<b>${esc(nm)}</b></button>`).join('')}</div>`;
 const bs=$$('.s12crow',play);
 bs.forEach(x=>x.onclick=()=>{if(S.lock)return;if(+x.dataset.i!==win){W(x);return}OK(x,[T('S12T_cmp_long')])});
 S.hint=m=>{if(m===1)PS(T('S12T_cmp_h'));else{PS(T('S12T_glow'));glowEl(bs[win])}};
 S.__auto=()=>bs[win].click()}
function bTall(play,sp){const ks=shuffle((HAND.tall||['bunny','kitten','dog']).slice()).slice(0,3);const hs=shuffle([46,70,96]);const qs=S.diff==='hard'&&Math.random()<.5;
 const want=hs.indexOf(qs?46:96);
 P(qs?T('S12T_tall_qs'):T('S12T_tall_q'),[qs?T('S12T_tall_qs'):T('S12T_tall_q')],sp);
 const rul=`<svg viewBox="0 0 30 200" preserveAspectRatio="none" aria-hidden="true"><rect x="2" y="0" width="26" height="200" rx="6" fill="#FFE8B8"/>${Array.from({length:12},(_,i)=>`<rect x="6" y="${186-i*16}" width="18" height="10" rx="3" fill="${['#FF8FA8','#FFB86B','#FFE27A','#9FDB8A','#7FC8FF','#B8A8F0'][i%6]}" opacity=".85"/>`).join('')}</svg>`;
 play.innerHTML=`<div class="s12tall"><span class="s12rul">${rul}</span>${ks.map((k,i)=>`<button class="s12tk" data-i="${i}" aria-label="朋友"><span>${(()=>{try{const f=window.__s12friend;return f?`<svg viewBox="15 0 70 100" aria-hidden="true">${f(k,'stand')}</svg>`:''}catch(e){return ''}})()}</span></button>`).join('')}<span class="s12rul">${rul}</span></div>`;
 const bs=$$('.s12tk',play);
 // 每個朋友的圖上下留白不一樣：把畫框改成剛好包住身體，再照 46：70：96 給高度，眼睛看到的就是真的高度（差至少一個頭）
 const box=$('.s12tall',play);const asp=bs.map(b=>{try{const v=b.querySelector('svg'),q=v.getBBox();if(q.width>10&&q.height>10){v.setAttribute('viewBox',[q.x,q.y,q.width,q.height].map(z=>z.toFixed(1)).join(' '));v.setAttribute('preserveAspectRatio','xMidYMax meet');return q.width/q.height}}catch(e){}return .75});
 const lay=()=>{try{if(!box.isConnected){removeEventListener('resize',lay);return}const cs=getComputedStyle(box);const ru=$$('.s12rul',box).filter(e=>e.offsetWidth);const gap=parseFloat(cs.columnGap)||8;const W0=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-ru.reduce((t,e)=>t+e.offsetWidth,0)-gap*(ru.length+2);const H0=box.clientHeight-parseFloat(cs.paddingTop)-4;
  const need=hs.reduce((t,h,i)=>t+Math.max(44,h/100*H0*asp[i]),0);const H=H0*Math.min(1,W0/need);bs.forEach((b,i)=>{const h=H*hs[i]/100;b.style.height=h.toFixed(1)+'px';b.style.width=Math.max(44,h*asp[i]).toFixed(1)+'px'})}catch(e){}};lay();later(lay,300);addEventListener('resize',lay);
 bs.forEach(x=>x.onclick=()=>{if(S.lock)return;if(+x.dataset.i!==want){W(x);return}OK(x,[T('S12T_tall_a')])});
 S.hint=m=>{if(m===1)PS(T('S12T_tall_h'));else{PS(T('S12T_glow'));glowEl(bs[want])}};
 S.__auto=()=>bs[want].click()}
function bHand(play,sp){begin();const a=ARG('hand32');const m=['span','cmp','tall'].includes(a)?a:pick(['span','cmp','tall']);
 if(m==='cmp')return bCmp(play,sp);if(m==='tall')return bTall(play,sp);return bSpan(play,sp)}

/* ---------- 5. 十幾減幾（拆十）sub32 ---------- */
const CUBE=(c)=>`<svg viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="2" width="26" height="26" rx="6" fill="${c||'#FFB347'}"/><rect x="5" y="5" width="9" height="6" rx="3" fill="#fff" opacity=".45"/></svg>`;
function bSub(play,sp){begin();let m=ARG('sub32').match(/^(\d+)-(\d+)$/);let a,b;
 if(m){a=+m[1];b=+m[2]}else{a=rnd(11,byD(15,18,20));const o=a%10;b=rnd(Math.min(9,o+1),Math.min(9,a-1))}
 const tens0=Math.floor(a/10),ones0=a%10;let taken=0;
 P(`<b class="kw">${a}－${b}</b>`,[`${a}減${b}`,_(250),T('S12T_sub_q')],sp);
 play.innerHTML=`<div class="s12sub"><div class="s12sbx"><span class="s12rods">${Array.from({length:tens0},()=>`<button class="s12rod" aria-label="一條十">${Array.from({length:10},()=>`<i>${CUBE('#7FC8FF')}</i>`).join('')}</button>`).join('')}</span><div class="s12loose">${Array.from({length:ones0},()=>`<button class="s12lc" aria-label="一個">${CUBE()}</button>`).join('')}</div></div>
  <div class="s12take"><b class="s12tn0">0</b><small>／${b}</small></div><div class="s11nums s12nums"></div></div>`;
 const loose=$('.s12loose',play),tn=$('.s12tn0',play),nums=$('.s12nums',play);
 const rods=()=>$$('.s12rod:not(.gone)',play);const left=()=>$$('.s12lc:not(.gone)',loose);
 const take=c=>{if(S.lock||taken>=b)return;c.classList.add('gone');c.onclick=null;taken++;tn.textContent=taken;try{tone(600+taken*30,0,.06,'triangle',.05)}catch(e){}SAY([String(taken)]);
  if(taken>=b)later(ask,600)};
 const bindLoose=()=>left().forEach(c=>c.onclick=()=>take(c));
 const brk=r=>{if(S.lock||taken>=b||r.classList.contains('gone'))return;if(left().length){W(r);SAY([T('S12T_sub_h')]);return}
  r.classList.add('gone');for(let i=0;i<10;i++){const x=document.createElement('button');x.className='s12lc s12from';x.setAttribute('aria-label','一個');x.innerHTML=CUBE('#7FC8FF');loose.appendChild(x)}bindLoose();SAY([T('S12T_sub_break')])};
 $$('.s12rod',play).forEach(r=>r.onclick=()=>brk(r));
 bindLoose();
 const ask=()=>{const r=a-b;const ops=shuffle([r,r+1,r-1].filter(v=>v>=0));nums.innerHTML=ops.map(v=>`<button class="s11numb" data-n="${v}">${v}</button>`).join('');SAY([T('S12T_sub_left')]);
  $$('.s11numb',nums).forEach(x=>x.onclick=()=>{if(S.lock)return;if(+x.dataset.n!==r){W(x);return}OK(x,[`${a}減${b}等於${r}！`])})};
 S.hint=k=>{if(k===1)PS(T('S12T_sub_h'));else{PS(T('S12T_glow'));const c=left()[0];glowEl(taken<b?(c||rods().pop()):$$('.s11numb',nums).find(x=>+x.dataset.n===a-b))}};
 S.__auto=()=>{const go=()=>{if(taken<b){const c=left()[0];if(c)take(c);else{const r=rods().pop();if(r)brk(r)}setTimeout(go,RM()?60:220)}else{const t=()=>{const x=$$('.s11numb',nums).find(y=>+y.dataset.n===a-b);if(x)x.click();else setTimeout(t,200)};setTimeout(t,RM()?300:900)}};go()}}

/* ---------- 6. 一百以內比大小 cmp32 ---------- */
const ROD=`<svg viewBox="0 0 12 60" aria-hidden="true"><rect x="1" y="1" width="10" height="58" rx="3" fill="#7FC8FF"/>${Array.from({length:9},(_,i)=>`<path d="M1 ${7+i*5.8} H11" stroke="#fff" stroke-width=".8" opacity=".7"/>`).join('')}</svg>`;
function bCmp100(play,sp){begin();let m=ARG('cmp32').match(/^(\d+)\|(\d+)$/);let x,y;
 if(m){x=+m[1];y=+m[2]}else{x=rnd(21,98);do{y=Math.random()<.4?Math.floor(x/10)*10+rnd(0,9):rnd(21,98)}while(y===x)}
 const big=Math.max(x,y),sameT=Math.floor(x/10)===Math.floor(y/10);
 P(T('S12T_cmp100_q'),[T('S12T_cmp100_q')],sp);
 const blk=n=>`<span class="s12tens">${Array.from({length:Math.floor(n/10)},()=>`<i>${ROD}</i>`).join('')}</span><span class="s12ones">${Array.from({length:n%10},()=>`<i>${CUBE()}</i>`).join('')}</span>`;
 play.innerHTML=`<div class="s12c100">${[x,y].map(n=>`<button class="s12nbx" data-n="${n}" aria-label="${n}"><b>${n}</b><span class="s12blk">${blk(n)}</span></button>`).join('')}</div>`;
 const bs=$$('.s12nbx',play);
 bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==big){W(b);return}OK(b,[sameT?T('S12T_cmp100_o'):T('S12T_cmp100_t'),_(150),`${big}比較大！`])});
 S.hint=k=>{if(k===1)PS(T('S12T_cmp100_h'));else{PS(T('S12T_glow'));glowEl(bs.find(b=>+b.dataset.n===big))}};
 S.__auto=()=>bs.find(b=>+b.dataset.n===big).click()}

/* ---------- 7. 第 10 關大冒險 quest32 → quest31 ---------- */
BUILD.quest32=function(play,sp){const a=ARG('quest32')||String(CUR());try{if(typeof BUILD.quest31==='function')return BUILD.quest31(play,sp,a)}catch(e){console.log('quest32',e)}return BUILD.quiz(play,sp,'')};

/* ---------- 註冊 ---------- */
const B12={ear32:bEar,body32:bBody,cvc32:bCvc,hand32:bHand,sub32:bSub,cmp32:bCmp100};
Object.keys(B12).forEach(t=>{BUILD[t]=function(play,sp){try{const r=B12[t](play,sp);try{const f=U().fitPlay;if(typeof f==='function'){const root=play.firstElementChild;if(root&&!/s11/.test(root.className))root.classList.add('s11x');f(play)}}catch(e){}return r}catch(e){console.log('types12',t,e);try{S.__auto=null;return BUILD.quiz(play,sp,'')}catch(_){}}}});
try{Object.assign(TNAME,{ear32:'耳朵小偵探',body32:'身體拼圖',cvc32:'換一個音',hand32:'用手掌量一量',sub32:'十幾減幾',cmp32:'比大小',quest32:'大冒險'})}catch(e){}
try{REVOK.push(...Object.keys(B12))}catch(e){}
const CLS={ear32:'zy',cvc32:'en',body32:'life',hand32:'ma',sub32:'ma',cmp32:'ma'};
{const o=window.__s11cls;window.__s11cls=q=>{try{let t=String(q||'');if(t.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+t.slice(4));t=e?String(e.t):''}const c=CLS[t.split(':')[0]];if(c)return c}catch(e){}return typeof o==='function'?o(q):''}}
window.__s12t={B12,MIRROR,FACEP,STN,wcard,stIcon,toothIcon};

/* ---------- 樣式（淡入、移動、亮光；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n32a2-css';st.textContent=`
.s11x{transform-origin:50% 50%}
.s12spk{position:static!important;flex:0 0 auto}
.s12ear{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2vh,18px)}
.s12ecard{display:flex;align-items:center;gap:14px;background:#fff;border-radius:24px;padding:10px 18px;box-shadow:0 5px 0 #E0D0F8}
.s12epic{display:block;width:clamp(96px,14vw,140px);height:clamp(96px,14vw,140px)}.s12epic svg{width:100%;height:100%}
.s12eops{display:flex;gap:clamp(14px,4vw,40px)}
.s12eop{display:flex;align-items:center;gap:10px;border:none;border-radius:24px;background:linear-gradient(180deg,#FFFFFF,#F3EEFF);box-shadow:0 5px 0 #D8C8F8;padding:10px 16px;cursor:pointer;min-width:44px;min-height:44px}
.s12eop b{font-size:clamp(52px,8vw,78px);color:#5A3AB0;line-height:1}.s12mir{display:block;width:clamp(70px,10vw,96px);height:clamp(70px,10vw,96px)}.s12mir svg{width:100%;height:100%}
.s12face{display:flex;align-items:center;gap:clamp(12px,3vw,30px)}
.s12fbox{position:relative;width:clamp(220px,34vw,320px);aspect-ratio:1}.s12fsv,.s12fsv svg{position:absolute;inset:0;width:100%;height:100%}
.s12fslot{position:absolute;border:3px dashed rgba(122,92,224,.55);border-radius:16px;background:rgba(255,255,255,.25);cursor:pointer;padding:0;min-height:30px}
.s12fslot.done{border-color:transparent;background:none}.s12fin{display:block;width:100%;height:100%}.s12fin svg{width:100%;height:100%}
.s12ftray{display:flex;flex-direction:column;align-items:center;gap:6px;background:#fff;border-radius:22px;padding:10px 14px;box-shadow:0 5px 0 #E0D0F8;min-width:120px}
.s12ftray.s12in{animation:s12in .4s ease-out both}
.s12ftray.s12pick{flex-direction:row;gap:8px;padding:8px}.s12fop{display:flex;flex-direction:column;align-items:center;gap:2px;border:none;border-radius:16px;background:#F6F2FF;box-shadow:0 4px 0 #D8C8F8;padding:6px 8px;min-width:76px;min-height:76px;cursor:pointer;font-family:inherit}.s12fop span{display:block;width:64px;height:34px}.s12fop span svg{width:100%;height:100%}.s12fop b{font-size:16px;color:#5A3AB0;font-weight:400}
.s12fslot.s12tgt{border-color:#FFB020;background:rgba(255,226,122,.45);box-shadow:0 0 0 3px rgba(255,200,60,.5)}.s12fcur{display:block;width:clamp(96px,14vw,140px);height:clamp(60px,9vw,90px)}.s12fcur svg{width:100%;height:100%}.s12fnm{font-size:clamp(20px,2.6vw,26px);color:#5A3AB0}
@keyframes s12in{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:translateY(0)}}
.s12joint{display:flex;align-items:center;gap:clamp(12px,3vw,30px)}
.s12jbox{position:relative;width:clamp(220px,32vw,320px);aspect-ratio:1;background:#FFFDF4;border-radius:24px;box-shadow:0 5px 0 #E8D8B8}.s12jsv,.s12jsv svg{position:absolute;inset:0;width:100%;height:100%}
.s12jslot{position:absolute;width:48px;height:48px;margin:-24px 0 0 -24px;border:3px dashed rgba(232,120,40,.7);border-radius:50%;background:rgba(255,255,255,.5);cursor:pointer;padding:2px}
.s12jslot.done{border-color:transparent;background:none}.s12jin{display:block;width:100%;height:100%}.s12jin svg{width:100%;height:100%}
.s12slide{display:flex;flex-direction:column;align-items:center;gap:10px;width:min(94vw,760px)}
.s12sbox{position:relative;width:100%;aspect-ratio:400/140;background:linear-gradient(180deg,#FFF6F8,#F2F8FF);border-radius:24px;box-shadow:0 5px 0 #E0D0F8}.s12ssv{position:absolute;inset:0;width:100%;height:100%}
.s12stop{position:absolute;width:clamp(40px,7vw,60px);height:clamp(40px,7vw,60px);margin:calc(clamp(40px,7vw,60px)/-2) 0 0 calc(clamp(40px,7vw,60px)/-2);border-radius:50%;background:#fff;box-shadow:0 0 0 3px #D8C8F8;display:flex;align-items:center;justify-content:center}
.s12stop i{font:700 22px var(--latin);color:#B8A8E0;font-style:normal}.s12stop.on{box-shadow:0 0 0 3px #6FE3A8}.s12stop svg{width:86%;height:86%}
.s12rice{position:absolute;width:clamp(36px,6vw,52px);height:clamp(36px,6vw,52px);transition:left .5s ease-out,top .5s ease-out;z-index:2}.s12rice svg{width:100%;height:100%}
.s12scards{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.s12scard{display:flex;flex-direction:column;align-items:center;gap:2px;border:none;border-radius:18px;background:#fff;box-shadow:0 4px 0 #D8C8F8;padding:6px 10px;min-width:100px;min-height:96px;cursor:pointer;font-family:inherit}
.s12scard span{display:block;width:62px;height:62px}.s12scard span svg{width:100%;height:100%}.s12scard b{font-size:20px;color:#5A3AB0;font-weight:400}.s12scard.done{opacity:.35;pointer-events:none}
.s12cvc{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;max-width:min(94vw,760px)}
.s12cfrom{display:flex;align-items:center;gap:8px;background:#fff;border-radius:22px;padding:8px 14px;box-shadow:0 5px 0 #E0D0F8}
.s12wpic{display:block;width:clamp(70px,10vw,100px);height:clamp(70px,10vw,100px)}.s12wpic svg{width:100%;height:100%}
.s12wl{display:flex;gap:2px;height:clamp(44px,6vw,62px)}.s12wl .lo32{height:100%;width:auto}.s12cnew .lo32{height:1.1em;width:auto;vertical-align:middle}.s12lo .lo32{height:1.15em;width:auto;vertical-align:-.2em}.s12wl i{font:700 clamp(30px,4.4vw,42px) var(--latin);font-style:normal;color:#5A3AB0;padding:0 4px;border-radius:8px}.s12wl i.hi{background:#FFE27A;color:#C04A2A}
.s12carrow{display:flex;align-items:center;gap:4px}.s12carrow svg{width:54px;height:36px}.s12cnew{font:700 clamp(40px,6vw,56px) var(--latin);color:#C04A2A;background:#FFF3C8;border-radius:14px;padding:0 12px}
.s12cops{display:flex;gap:clamp(10px,2.4vw,20px);justify-content:center;width:100%}
.s12cop{display:flex;flex-direction:column;align-items:center;gap:2px;border:none;border-radius:22px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:8px 12px;cursor:pointer;min-width:44px;min-height:44px}
.s12span{display:flex;flex-direction:column;align-items:center;gap:10px;width:min(94vw,760px)}
.s12sobj{position:relative;width:min(86vw,640px);height:clamp(100px,19vh,150px);cursor:pointer}.s12sobj>svg{position:absolute;left:0;right:0;bottom:0;width:100%;height:70%}
.s12hands{position:absolute;left:0;right:0;top:0;height:42%}.s12hands.fr{top:auto;bottom:-46%;height:42%}
.s12room{width:100%;box-sizing:border-box;padding:10px 0 clamp(46px,9vh,72px);display:flex;justify-content:center;background:linear-gradient(180deg,#FFF7E4,#FFEFD2);border-radius:24px;overflow:hidden;box-shadow:0 5px 0 #E8D8B8}.s12room .s12sobj{width:min(calc(100% - 28px),640px)}.s12floor{position:absolute;left:-400px;right:-400px;top:84%;height:400px;background:linear-gradient(180deg,#D9A877,#E6BE90 70px);box-shadow:inset 0 5px 0 #F4D9B4}
.s12hand{position:absolute;top:0;height:100%;display:flex;justify-content:center;animation:s12in .3s ease-out both}.s12hand svg{height:100%;width:auto;max-width:100%}
.s12bigbtn{display:flex;align-items:center;gap:8px;border:none;border-radius:999px;background:linear-gradient(180deg,#FFE27A,#FFC23D);box-shadow:0 4px 0 #D89A20;padding:6px 20px;min-height:56px;cursor:pointer;margin-top:0}
.s12bigbtn span{display:block;width:54px;height:36px}.s12bigbtn span svg{width:100%;height:100%}.s12bigbtn b{font-size:24px;color:#6A3A10}.s12bigbtn:disabled{opacity:.5}
.s12nums{position:static!important}
.s12cmp{display:flex;flex-direction:column;gap:14px;width:min(90vw,680px)}
.s12crow{display:flex;align-items:center;gap:10px;border:none;border-radius:18px;background:#fff;box-shadow:0 4px 0 #D8C8F8;padding:10px 12px;min-height:64px;cursor:pointer;width:100%}
.s12crow b{flex:0 0 2.2em;text-align:center;font-size:20px;color:#5A3AB0;font-weight:400;white-space:nowrap}
.s12cmp{box-sizing:border-box;max-width:100%}.s12crow{box-sizing:border-box}.s12trk{display:block;flex:1 1 0;min-width:0;padding:8px 0;border-left:3px dashed #C8B8F0}.far .s12trk{border-left-color:transparent}.s12trk i{display:block;box-sizing:border-box;height:24px;border-radius:0 12px 12px 0;box-shadow:inset 0 -5px 0 rgba(0,0,0,.08)}.far .s12trk i{border-radius:12px}.s12sic{display:block;width:40px;height:40px;flex:0 0 auto}.s12sic svg{width:100%;height:100%}
.s12tall{display:flex;align-items:flex-end;justify-content:center;gap:clamp(8px,2vw,20px);height:clamp(200px,40vh,320px);width:min(90vw,640px);background:linear-gradient(180deg,#F6FBFF,#E8F4E0);border-radius:24px;padding:8px 10px 0;box-shadow:0 5px 0 #D8E4C8}
.s12rul{display:block;height:100%;width:26px;flex:0 0 26px}.s12rul svg{width:100%;height:100%}
.s12tk{border:none;background:none;padding:0;cursor:pointer;display:flex;align-items:flex-end;min-width:44px;flex:0 0 auto}.s12tk span{display:block;width:100%;height:100%}.s12tk svg{display:block;width:100%;height:100%}
.s12sub{display:flex;flex-direction:column;align-items:center;gap:10px}
.s12sbx{display:flex;align-items:center;gap:14px;background:#fff;border-radius:22px;padding:10px 14px;box-shadow:0 5px 0 #E0D0F8;min-height:120px}
.s12rods{display:flex;gap:6px}.s12rod{display:flex;flex-direction:column;gap:2px;border:none;background:#EEF6FF;border-radius:10px;padding:4px;cursor:pointer;min-width:44px}.s12rod i{display:block;width:24px;height:24px}.s12rod i svg{width:100%;height:100%}.s12rod.gone{display:none}
.s12loose{display:flex;flex-wrap:wrap;gap:6px;max-width:min(60vw,420px)}
.s12lc{width:46px;height:46px;border:none;background:none;padding:2px;cursor:pointer}.s12lc svg{width:100%;height:100%}.s12lc.gone{opacity:.15;pointer-events:none}.s12lc.s12from{animation:s12in .4s ease-out both}
.s12take{display:flex;align-items:baseline;justify-content:center;gap:4px;background:#FFFFFF;border-radius:18px;padding:4px 18px;box-shadow:0 4px 0 #D8C8F8;position:relative;z-index:1}.s12take b{font:700 34px var(--latin);color:#4A2A90}.s12take small{font:700 24px var(--latin);color:#4A2A90}
.s12c100{display:flex;flex-direction:row;gap:clamp(14px,3vw,30px)}
.s12nbx{display:flex;flex-direction:column;align-items:center;gap:6px;border:none;border-radius:22px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:12px 18px;min-width:170px;cursor:pointer}
.s12nbx b{font:700 clamp(44px,6vw,60px) var(--latin);color:#5A3AB0}.s12blk{display:flex;align-items:flex-end;gap:8px;height:90px}.s12tens{display:flex;gap:3px}.s12tens i{display:block;width:14px;height:86px}.s12tens svg{width:100%;height:100%}
.s12ones{display:flex;flex-wrap:wrap-reverse;width:60px;gap:3px}.s12ones i{display:block;width:17px;height:17px}.s12ones svg{width:100%;height:100%}
@media (max-width:600px){.s12face,.s12joint{flex-direction:column}.s12fbox{width:min(92vw,300px)}.s12tall{height:200px;gap:4px;padding:6px 4px 0}.s12tall .s12rul:last-child{display:none}.s12rul{width:18px;flex-basis:18px}.s12eop{padding:8px 10px;gap:6px}.s12scard{min-width:64px;padding:4px 6px}.s12scard span{width:40px;height:40px}.s12scard b{font-size:16px}.s12cops{flex-wrap:wrap}}
@media (orientation:landscape) and (max-height:500px){
 .s12ecard{padding:6px 12px}.s12epic{width:76px;height:76px}.s12eops{gap:16px}.s12eop b{font-size:46px}.s12mir{width:64px;height:64px}.play>.s12ear{flex-direction:row;gap:16px}
 .s12fbox,.s12jbox{width:min(46vh,200px)}.s12fcur{width:80px;height:52px}
 .s12sbox{width:min(100%,560px)}.s12scard{min-height:56px;flex-direction:row;padding:4px 8px}.s12scard span{width:36px;height:36px}.s12slide{gap:6px}
 .s12wpic{width:60px;height:60px}.s12cop{padding:4px 8px}.s12cvc{gap:6px}
 .s12sobj{height:70px}.s12room{padding:6px 0 34px}.s12bigbtn{min-height:48px}.s12span{gap:6px}
 .s12tall{height:min(52vh,200px)}.s12sub{flex-direction:row;gap:12px}.s12sbx{min-height:0;padding:6px 10px}.s12rod{min-width:46px}.s12rod i{width:16px;height:15px}.s12lc{width:44px;height:44px}
 .s12blk{height:44px}.s12tens i{height:42px}.s12nbx{padding:6px 10px}
}
@media (prefers-reduced-motion:reduce){.s12ftray.s12in,.s12hand,.s12lc.s12from{animation:none}.s12rice{transition:none}}
body.lite .s12ftray.s12in,body.lite .s12hand,body.lite .s12lc.s12from{animation:none}body.lite .s12rice{transition:none}
`;document.head.appendChild(st);
}catch(e){console.log('n32a2',e);window.__s12terr=String(e&&e.stack||e)}}).toString()+')()')})();
