/* ================= 3.3 第十三季「好朋友的心」第七十一～七十五章（n34a1_s13logic.js，接進遊戲） =================
   2026-12-24　星光工作室 Starlight Studio　｜　著作權與 IP 屬於星光工作室（全部原創）。
   接法照第十二季 n32a1_s12logic.js（同一套步驟，章號、季名、購買項目、獎狀從 SZ 來）；原始碼 dev/a34src/logic.js、events.js，用 dev/a34src/asm.py 組成。
   資料：window.__s13data（n34a0_s13data.js，dev/gen_s13.py 產生）。第十二季沒接上：第十三季不接。
   美術：B33 的 ART33（friend／item／card／piece／heart／cert）、PET73（寵物）、S73（衣服）；C33 的場景 BG71／CHBG。都排在後面 → 一律「用到的那一刻」才讀；沒有圖用這裡畫的暫代圖（圓潤全身、不用手機 emoji）。
   新題型：n34a2_types.js；第十一季的題型資料（OK31、ORDER31、QUEST31、ZY、PW、PH_LET）在這裡併進去。
   愛心拼圖：每章結局拼上一片（V2.pz33＝{71:1,…}），第七十五章拼好，頒「星光好朋友」獎狀。
   故事事件、小客人、第二輪明信片：第 20～22 段。動畫只用淡入、移動、亮光；人物沒有整體放大縮小。 */
(function(){if(typeof window.__ev!=='function'){console.log('s13: 找不到 __ev，沒有接上');return}
window.__ev('('+(function(){
'use strict';
try{
const X=window.__s13data||{};
const DATA={D:X.S13D,Q:X.S13Q||[],FIN:X.S13FIN,QTAG:X.S13QTAG||{},PT:X.S13PT||[],DEX:X.S13DEX||[],SEG:X.SEG13||null,TH:X.S13TH||null,PARENT:X.S13PARENT||null,FB:X.S13FB||{},GIFT:X.G33GIFT||[],NB:X.PZ33||[],NBT:X.PZ33T||{}};
if(!DATA.D||!DATA.FIN){console.log('s13: 還沒有 S13D／S13FIN，第十三季先不接');window.__s13={off:1};return}
if(!window.__s12||window.__s12.off){console.log('s13: 第十二季沒有接上，第十三季先不接');window.__s13={off:1};return}
/* ---------- 0. 這一季的設定 ---------- */
const SZ={n:13,cn:'十三',arc:'第十五段',arcT:'好朋友的心',c0:71,stage:'stage15',stageName:'第七十一～七十五章',prevFin:'.fin12',prevP:'p.s12',
 cert:'星光好朋友',certKey:'cert13_',ic:'i:s13arc',icFB:'💗',
 icons:['👋','🤝','👏','🌼','💗'],chic:['i:s13c71','i:s13c72','i:s13c73','i:s13c74','i:s13c75'],
 fallbackBG:{class71:'class69',door71:'class69',yard71:'field67',block72:'class69',calm72:'class69',castle72:'class69',field73:'field67',tunnel73:'field67',finish73:'field67',shelf74:'class69',shop74:'class69',pot74:'class69',fair75:'field67',booth75:'field67',nook75:'library42kids',stage75:'field67'}};
const CH13=[0,1,2,3,4].map(k=>SZ.c0+k);
const CI0=SZ.c0-1,CIL=SZ.c0+3;                   // CHAPTERS 的 index：70～74
const D13=DATA.D,Q13=DATA.Q,FIN13=DATA.FIN;
SZ.arcSay=FIN13.arc||'第十三季，好朋友的心！';
const inS13=i=>i>=CI0&&i<=CIL;
if(CHAPTERS.length!==CI0){console.log('s13: CHAPTERS.length='+CHAPTERS.length+'（第十三季要接在第七十章後面）');if(CHAPTERS.length>CI0){window.__s13={off:1};return}}
window.__s13on=1;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const IS_APPX=()=>{try{return typeof IS_APP!=='undefined'&&!!IS_APP}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CNUM=n=>{const d='零一二三四五六七八九';if(n<=10)return n===10?'十':d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};
const chCN=c=>(D13[c]&&D13[c].cn)||CNUM(c);
const hasIA=k=>{try{return !!k&&typeof ICONART!=='undefined'&&!!ICONART[k]}catch(e){return false}};
const icOr=(k,fb)=>hasIA(k)?k:fb;
const inner=svg=>String(svg||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const vbOf=svg=>(String(svg||'').match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
const nest=(svg,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vbOf(svg)}">${inner(svg)}</svg>`;
let gK=0;const gid=()=>'s13g'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);

/* ---------- 第十一季題型的資料：併進 window.__s11data（第十一季題型在出題那一刻才讀） ---------- */
try{const S11=window.__s11data;if(S11){
 const put=(name,obj)=>{if(!obj)return;if(!S11[name]||typeof S11[name]!=='object')S11[name]={};Object.keys(obj).forEach(k=>{if(!(k in S11[name]))S11[name][k]=obj[k]})};
 put('OK31',X.OK33);put('ORDER31',X.ORDER33);put('QUEST31',X.QUEST33);put('ZY',X.ZY);put('ZYL',X.ZYL);put('PW',X.PW);put('PH_LET',X.PH_LET);put('PH_CAP',X.PH_CAP);put('T11',X.QT33)}
 const S12D0=window.__s12data;if(S12D0&&S12D0.PW&&X.PW)Object.keys(X.PW).forEach(k=>{if(!(k in S12D0.PW))S12D0.PW[k]=X.PW[k]})}catch(e){console.log('s13 merge',e)}

/* ---------- 美術：用到的那一刻才讀（B33 的 n34b*、C33 的 n34c* 排在後面） ---------- */
const ART=()=>window.ART33||null;
const PET13=()=>window.PET73||null;
const call=(f,...a)=>{try{const A=ART();if(A&&typeof A[f]==='function'){const s=A[f](...a);if(s&&String(s).length>30)return String(s)}}catch(e){console.log('art33',f,e)}return ''};
window.__s13art=()=>({friend:!!(window.ART33&&ART33.friend),pet:!!window.PET73,scene:!!window.BG71});
const defIA=(k,f)=>{try{if(Object.prototype.hasOwnProperty.call(ICONART,k))return;Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return f()}catch(e){return ''}}})}catch(e){console.log('ia13',k,e)}};

/* ---------- 1. 圖示：大地圖第十五段（愛心拼圖）、章節圓章、詞的退路圖 ---------- */
// 愛心分成五片（黃 藍 綠 紫 紅）；B33 有 ART33.piece／heart 就用 B33 的
const PC=['#FFD24D','#6FB4F5','#7FD07A','#B08CF5','#FF7A8C'],PCD=['#E8A92A','#4A8FD6','#55AE58','#8A64D8','#E2506A'];
const HEARTP='M50 90 C16 66 6 46 10 28 C15 8 39 8 50 27 C61 8 85 8 90 28 C94 46 84 66 50 90Z';
const PCP=['M0 0 H52 V34 C44 30 40 40 48 43 L30 60 L0 46Z','M52 0 H100 V46 L70 60 L48 43 C40 40 44 30 52 34Z','M0 46 L30 60 L36 78 L30 100 H0Z','M100 46 L70 60 L64 78 L70 100 H100Z','M48 43 L70 60 L64 78 L70 100 H30 L36 78 L30 60Z'];
const heartFB=(got,a)=>{const c=gid();return `<svg viewBox="0 0 100 100" ${a||''} aria-hidden="true"><defs><clipPath id="${c}"><path d="${HEARTP}"/></clipPath></defs><path d="${HEARTP}" fill="#F4EEFB"/><g clip-path="url(#${c})">${PCP.map((d,i)=>got.includes(i+1)?`<path d="${d}" fill="${PC[i]}" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>`:`<path d="${d}" fill="none" stroke="#D8CCE8" stroke-width="1.8" stroke-dasharray="4 3"/>`).join('')}<path d="M22 24 Q30 16 38 20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="${got.length?.55:0}"/></g><path d="${HEARTP}" fill="none" stroke="${got.length>=5?'#FFB8C8':'#D8CCE8'}" stroke-width="3"/></svg>`};
const heartSVG=(got,a)=>{const s=(()=>{try{const A=ART();if(A&&typeof A.heart==='function'){const v=A.heart(got);if(v&&String(v).length>60)return String(v)}}catch(e){console.log('heart33',e)}return ''})();return s?(a?s.replace('<svg ',`<svg ${a} `):s):heartFB(got,a)};
const pieceSVG=(n,on)=>{if(on){const s=call('piece',n);if(s)return s}const c=gid();return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${c}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><path d="M12 16 H25 C21 5 43 5 39 16 H52 V29 C63 25 63 47 52 43 V56 H12 V43 C23 47 23 25 12 29Z" ${on?`fill="${PC[n-1]}" stroke="${PCD[n-1]}" stroke-width="1.6"`:'fill="#F4EEFB" stroke="#CDBFE4" stroke-width="2.4" stroke-dasharray="4 3"'} stroke-linejoin="round"/>${on?`<path d="M12 16 H25 C21 5 43 5 39 16 H52 V29 C63 25 63 47 52 43 V56 H12 V43 C23 47 23 25 12 29Z" fill="url(#${c})"/>`:''}</svg>`};
window.__s13piece=pieceSVG;window.__s13heart=heartSVG;
defIA('i:s13arc',()=>heartSVG([1,2,3,4,5]));
CH13.forEach((c,k)=>defIA(SZ.chic[k],()=>{try{const A=ART();if(A&&typeof A.chic==='function'){const s=A.chic(c);if(s)return s}}catch(e){}
 const ic=SZ.icons[k];const g=gid();const a=(()=>{try{return hasIA(ic)?ICONART[ic]:''}catch(e){return ''}})();
 return `<svg viewBox="0 0 64 64"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${PC[k]}"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#${g})"/><circle cx="32" cy="32" r="24" fill="#FFFDF4"/>${a?nest(a,14,14,36,36):''}<circle cx="22" cy="20" r="4" fill="#fff" opacity=".6"/></svg>`}));
// 看注音找圖、單字卡的圖：B33 的 ART33.card(詞) 有就用；沒有用這裡的小圖（圓潤全身小動物＋一樣東西）
{const RB=(k,p)=>{try{const s=window.roundBody&&window.roundBody(k,p||'stand');if(s)return s}catch(e){}try{return `<svg viewBox="0 0 100 100">${inner(animal(k))}</svg>`}catch(e){return '<svg viewBox="0 0 100 100"></svg>'}};
 const FF=(k,o)=>`<svg viewBox="0 0 100 100">${friendIn(k,o)}</svg>`;
 const pic=(bg,s)=>`<svg viewBox="0 0 100 100"><rect x="2" y="2" width="96" height="96" rx="20" fill="${bg}"/><ellipse cx="50" cy="90" rx="38" ry="5" fill="#3A2A5A" opacity=".1"/>${s}</svg>`;
 const B=(k,p,x,y,w)=>nest(RB(k,p),x,y,w,w),F=(k,o,x,y,w)=>nest(FF(k,o),x,y,w,w),I=(e,x,y,w)=>hasIA(e)?nest(ICONART[e],x,y,w,w):'';
 const HT=(x,y,k,c)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 9 C-14 -1 -11 -13 -4 -11 Q-1 -10 0 -6 Q1 -10 4 -11 C11 -13 14 -1 0 9Z" fill="${c||'#FF6F8E'}"/>`;
 const BUB=(x,y,w,h,s,tx)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fff"/><path d="M${x-w*.3} ${y+h*.7} L${tx||x-w*.6} ${y+h*1.55} L${x+w*.15} ${y+h*.9}Z" fill="#fff"/>${s}`;
 const CK=(x,y,k)=>`<path d="M${x-9*k} ${y} L${x-2*k} ${y+8*k} L${x+11*k} ${y-9*k}" stroke="#3FB873" stroke-width="${5*k}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 const FLG=(x,y,c)=>`<path d="M${x} ${y} V${y-26}" stroke="#B98450" stroke-width="2.6" stroke-linecap="round"/><path d="M${x+1} ${y-26} Q${x+10} ${y-30} ${x+18} ${y-24} Q${x+10} ${y-18} ${x+1} ${y-14}Z" fill="${c}"/>`;
 const STR=(x,y,r,c)=>`<path transform="translate(${x} ${y}) scale(${r/10})" d="M0 -10 L2.9 -3.6 L9.8 -3 L4.6 1.6 L6.2 8.4 L0 4.8 L-6.2 8.4 L-4.6 1.6 L-9.8 -3 L-2.9 -3.6Z" fill="${c||'#FFC93D'}"/>`;
 const LN=(d,c)=>`<path d="${d}" stroke="${c||'#FFB84D'}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
 const WP={
  w33_pals:['好朋友',()=>pic('#FFE9F0',B('bunny','stand',4,32,58)+B('kitten','stand',40,32,58)+HT(50,20,1.35))],
  w33_hi:['打招呼',()=>pic('#FFF3C8',B('bear','wave',12,18,78)+LN('M84 22 q6 6 4 14 M91 17 q8 9 5 20'))],
  w33_new:['新朋友',()=>pic('#E3F2FF',`<rect x="50" y="14" width="40" height="72" rx="6" fill="#C8925A"/><rect x="55" y="19" width="30" height="67" rx="4" fill="#FFF6DC"/><circle cx="59" cy="54" r="2.4" fill="#FFD24D"/>`+F('donkey71',{pose:'stand',ear:'half'},22,26,66)+STR(18,24,9)+STR(32,14,5.6))],
  w33_sorry:['對不起',()=>pic('#E6EEFF',B('dogcorgi','stand',4,34,58)+`<path d="M66 86 L76 74 L86 86Z" fill="#FF8A6A"/><rect x="68" y="80" width="26" height="8" rx="3" fill="#FFB84D"/><path d="M74 74 l4 -8 M82 76 l8 -5" stroke="#8A7AA8" stroke-width="2.6" stroke-linecap="round"/>`+BUB(70,28,24,18,HT(70,30,1.1,'#FF9AAE')+'<path d="M64 28 h12" stroke="#fff" stroke-width="0"/><rect x="62" y="26" width="16" height="7" rx="3.5" fill="#FFE2C0" transform="rotate(-24 70 29)"/><path d="M68 28 h4 M69 31 h3" stroke="#E0A878" stroke-width="1.2" transform="rotate(-24 70 29)"/>',44))],
  w33_fine:['沒關係',()=>pic('#E4F7E4',B('kitten','stand',4,32,62)+BUB(70,28,25,20,'<circle cx="70" cy="28" r="13" fill="#FFD95A"/><path d="M64 26 q2 -3 4 0 M72 26 q2 -3 4 0" stroke="#5A3A2A" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M63 31 Q70 40 77 31" stroke="#5A3A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>',46))],
  w33_peace:['和好了',()=>pic('#EDE6FF',F('rhino72',{pose:'happy'},-2,28,60)+B('bunny','stand',44,30,58)+'<rect x="37" y="66" width="26" height="22" rx="4" fill="#4E8FD0"/><rect x="37" y="63" width="26" height="20" rx="4" fill="#7FBCF5"/>'+`<path d="M22 26 Q50 -4 78 26" stroke="#FF8FA8" stroke-width="4" fill="none"/><path d="M27 28 Q50 3 73 28" stroke="#FFD24D" stroke-width="4" fill="none"/><path d="M32 30 Q50 10 68 30" stroke="#7FD07A" stroke-width="4" fill="none"/>`)],
  w33_go:['加油',()=>pic('#FFE8D2',B('bunny','wave',8,22,74)+FLG(68,55,'#FF6F8E')+LN('M14 26 l8 6 M10 40 l9 2'))],
  w33_clap:['拍拍手',()=>I('👏',0,0,100)||pic('#FFE1EE','')],
  w33_best:['你好棒',()=>pic('#FFF6CC',I('👍',20,24,62)+STR(20,24,9)+STR(80,20,7)+STR(84,70,6))],
  w33_team:['大家加油',()=>pic('#D9F0FF',B('kitten','wave',-4,38,48)+B('bear','wave',26,30,52)+B('duck','wave',56,38,48)+FLG(33,59,'#FF6F8E')+FLG(65,53,'#FFC23D')+FLG(80,46,'#5FB878'))],
  w33_true:['說實話',()=>pic('#EFE8FF',F('parrot74',{pose:'stand'},2,30,64)+BUB(70,28,25,19,CK(70,28,1.15),44))],
  w33_brave:['勇敢',()=>pic('#FFE3E0',`<path d="M30 44 Q12 74 16 90 Q50 80 84 90 Q88 74 70 44Z" fill="#E8505A"/><path d="M30 44 Q18 70 20 84" stroke="#FF8A8A" stroke-width="3" fill="none"/>`+B('bear','stand',14,18,72)+STR(50,74,9))],
  w33_keep:['說到做到',()=>pic('#E2F6EA',I('🌼',10,40,44)+I('🪣',0,0,0)+`<path d="M58 60 H84 L81 84 H61Z" fill="#6FB4F5"/><path d="M60 62 Q46 58 40 50" stroke="#6FB4F5" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M80 60 Q96 62 84 76" stroke="#4A8FD6" stroke-width="4" fill="none"/><path d="M36 54 l-3 7 M41 57 l-2 8" stroke="#7FC8FF" stroke-width="3" stroke-linecap="round"/><circle cx="74" cy="26" r="17" fill="#fff"/>`+CK(73,26,1.1))],
  w33_help:['幫忙',()=>pic('#FFF0DC',B('kitten','stand',-6,30,54)+B('dogcorgi','stand',52,30,54)+'<rect x="28" y="58" width="44" height="28" rx="4" fill="#E8B070"/><rect x="28" y="58" width="44" height="8" rx="4" fill="#F7D2A0"/><rect x="46" y="58" width="8" height="28" fill="#D09A58"/>')],
  w33_thanks:['謝謝你',()=>pic('#FFE4EA',B('bunny','wave',0,24,70)+'<g transform="rotate(8 74 52)"><rect x="56" y="38" width="36" height="28" rx="5" fill="#FFFDF4"/><rect x="56" y="38" width="36" height="28" rx="5" fill="none" stroke="#FFB8C8" stroke-width="2.4"/>'+HT(74,53,1)+'</g>'+HT(84,20,.7)+HT(66,14,.5,'#FFA6BC'))],
  w33_letme:['我來幫你',()=>pic('#E0F4FF',F('donkey71',{pose:'wave',ear:'up'},-2,18,74)+['#FF8FA8','#FFD24D','#7FB8F5','#8FD88A'].map((c,i)=>`<rect x="${62+(i%2)*2}" y="${80-i*9}" width="30" height="8" rx="2.4" fill="${c}"/><rect x="${64+(i%2)*2}" y="${82-i*9}" width="26" height="3" rx="1.5" fill="#fff" opacity=".65"/>`).join(''))],
  w33_jam:['jam',()=>pic('#FFF0F2','<rect x="26" y="34" width="48" height="50" rx="12" fill="#FFD9DF"/><path d="M28 48 Q50 42 72 48 V72 Q72 82 62 82 H38 Q28 82 28 72Z" fill="#F0506E"/><rect x="24" y="22" width="52" height="15" rx="6" fill="#FFC23D"/><rect x="34" y="54" width="32" height="20" rx="6" fill="#FFFDF4"/><path d="M50 71 C41 66 42 57 50 58 C58 57 59 66 50 71Z" fill="#F0506E"/><path d="M47 57 L50 60 L54 56" stroke="#4FA858" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M33 42 V66" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".6"/>')],
  w33_van:['van',()=>pic('#E4F2FF','<path d="M12 36 Q12 28 20 28 H62 Q72 28 78 40 L86 52 Q90 54 90 60 V72 H12Z" fill="#7FB8F5"/><path d="M64 34 H67 Q71 34 75 41 L81 52 H64Z" fill="#E8F6FF"/><rect x="20" y="35" width="38" height="17" rx="4" fill="#fff" opacity=".85"/><rect x="12" y="60" width="78" height="5" fill="#4A8FD6"/><circle cx="29" cy="74" r="10" fill="#4A4468"/><circle cx="29" cy="74" r="4.4" fill="#D8DCEC"/><circle cx="72" cy="74" r="10" fill="#4A4468"/><circle cx="72" cy="74" r="4.4" fill="#D8DCEC"/><circle cx="87" cy="61" r="3" fill="#FFE27A"/>')],
  w33_vet:['vet',()=>pic('#E6F8EE',(()=>{let s='';try{s=window.ART32&&ART32.friend?ART32.friend('sheep_nurse','stand'):''}catch(e){}return s?nest(s,-2,14,64,76):B('lamb','stand',-2,22,66)})()+B('dogcorgi','stand',50,42,50)+HT(76,28,.95,'#FF8FA8')+'<rect x="70" y="24" width="12" height="6" rx="3" fill="#FFE2C0" transform="rotate(-20 76 27)"/>')],
  w33_win:['win',()=>pic('#FFF6D2','<path d="M30 20 H70 V42 Q70 62 50 64 Q30 62 30 42Z" fill="#FFC23D"/><path d="M30 26 H18 Q18 46 34 48 M70 26 H82 Q82 46 66 48" stroke="#F0A52A" stroke-width="5.6" fill="none"/><rect x="45" y="62" width="10" height="12" fill="#F0A52A"/><rect x="32" y="73" width="36" height="11" rx="4" fill="#8A6AC8"/><path d="M36 26 V42" stroke="#fff" stroke-width="4.4" stroke-linecap="round" opacity=".6"/>'+STR(52,40,10,'#FFF6D2')+STR(16,68,6)+STR(86,62,5))],
  w33_zip:['zip',()=>pic('#EAE4FF','<path d="M24 26 Q36 18 46 24 V88 H24 Q18 60 24 26Z" fill="#8FA8F0"/><path d="M76 26 Q64 18 54 24 V88 H76 Q82 60 76 26Z" fill="#8FA8F0"/><path d="M46 24 L50 46 L54 24Z" fill="#FFF6DC"/><path d="M50 46 V88" stroke="#5A4A8A" stroke-width="7"/><path d="M50 50 V88" stroke="#FFE27A" stroke-width="5" stroke-dasharray="2.6 2.6"/><rect x="45" y="40" width="10" height="12" rx="4" fill="#FFB020"/><rect x="47" y="51" width="6" height="13" rx="3" fill="#FFCF5A"/>')],
  w33_mix:['mix',()=>pic('#FFF3DC','<ellipse cx="50" cy="52" rx="34" ry="9" fill="#FFF8E8"/><path d="M16 52 Q18 86 50 86 Q82 86 84 52Q66 62 50 61Q34 62 16 52Z" fill="#7FC8E8"/><ellipse cx="50" cy="53" rx="28" ry="6.4" fill="#F7CFA0"/><path d="M36 53 q8 -5 16 0 t14 0" stroke="#E0A86A" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M56 50 L76 14" stroke="#B98450" stroke-width="6" stroke-linecap="round"/><path d="M26 32 q-6 -8 4 -13 M80 40 q8 -2 8 -10" stroke="#FFB84D" stroke-width="3.4" fill="none" stroke-linecap="round"/>')]};
 Object.keys(WP).forEach(k=>defIA('i:'+k,()=>call('card',WP[k][0])||WP[k][1]()));window.__s13WP=WP}
/* ---------- 2. 新朋友（AN）和背景 ---------- */
const SH=`<ellipse cx="50" cy="95" rx="24" ry="4" fill="#000" opacity=".12"/>`;
const CHEEK=(y,a=36,b=64)=>`<ellipse cx="${a}" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/><ellipse cx="${b}" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/>`;
const EYE=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#2A1A14"/><circle cx="${x+.9}" cy="${y-.9}" r="1" fill="#fff"/>`;
// 暫代圖：B33 的 ART33.friend 還沒進來時用（圓圓胖胖的全身，頭身連著；朵朵有三種耳朵）
const PHF=(k,o)=>{o=o||{};const ps=o.pose==='shy'||o.pose==='talk'||o.pose==='sit'?'stand':o.pose||'stand',ear=o.pose==='shy'||o.pose==='sad'?'down':o.ear||'up';const C={donkey71:['#B9A79A','#8E7A6E','#F0E6DC'],rhino72:['#A9BAD4','#7C90B4','#DCE6F4'],cheetah73:['#F6D07A','#D9A646','#FFF6DC'],parrot74:['#6FCB72','#46A552','#FFE27A'],goat75:['#F7F0E2','#D9CBB2','#FFFFFF']}[k]||['#F2D2B8','#C89878','#FFF3E6'];
 const [a,b,c]=C;const sad=ps==='sad',hap=ps==='happy'||ps==='wave'||ps==='run';
 const eye=sad?EYE(42,36)+EYE(58,36)+'<path d="M36 29 Q40 26 45 29 M64 29 Q60 26 55 29" stroke="#5A4438" stroke-width="1.8" fill="none" stroke-linecap="round"/>':ps==='happy'?'<path d="M38 37 Q42 32 46 37 M54 37 Q58 32 62 37" stroke="#2A1A14" stroke-width="2.4" fill="none" stroke-linecap="round"/>':EYE(42,36)+EYE(58,36);
 const mouth=y=>sad?`<path d="M45 ${y+3} Q50 ${y-1} 55 ${y+3}" stroke="#7A4438" stroke-width="2" fill="none" stroke-linecap="round"/>`:`<path d="M44 ${y} Q50 ${y+5} 56 ${y}" stroke="#7A4438" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 const armR=ps==='wave'?'M66 62 Q78 54 80 40':ps==='hold'?'M66 62 Q64 72 54 72':'M66 62 Q74 70 72 78',armL=ps==='hold'?'M34 62 Q36 72 46 72':'M34 62 Q26 70 28 78';
 const arm=(d,w=8)=>`<path d="${d}" stroke="${a}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const legs=`<rect x="38" y="80" width="9" height="14" rx="4.5" fill="${b}"/><rect x="53" y="80" width="9" height="14" rx="4.5" fill="${b}"/>`;
 const body=`${legs}<ellipse cx="50" cy="69" rx="20" ry="18" fill="${a}"/><ellipse cx="50" cy="73" rx="12" ry="12" fill="${c}"/><rect x="43" y="48" width="14" height="10" fill="${a}"/>`;
 if(k==='donkey71'){const E1=(s,m)=>{const x=s<0?36:64;const r=m==='up'?s*10:s*108;return `<g transform="rotate(${r} ${x} 22)"><ellipse cx="${x}" cy="6" rx="5.6" ry="17" fill="${a}"/><ellipse cx="${x}" cy="6" rx="2.8" ry="12" fill="#F6CFC4"/></g>`};
  return SH+arm(armL)+arm(armR)+body+E1(-1,ear==='down'?'down':'up')+E1(1,ear==='up'?'up':'down')+`<circle cx="50" cy="35" r="21" fill="${a}"/><path d="M42 17 Q50 8 58 17 Q55 24 50 22 Q45 24 42 17Z" fill="#5A463C"/><ellipse cx="50" cy="46" rx="12" ry="8.6" fill="${c}"/><circle cx="46" cy="44" r="1.4" fill="#8E7A6E"/><circle cx="54" cy="44" r="1.4" fill="#8E7A6E"/>${eye}${CHEEK(42,34,66)}${mouth(48)}<path d="M36 55 Q50 62 64 55 V60 Q50 67 36 60Z" fill="#FFCB3D"/><path d="M58 60 L63 72 H56Z" fill="#F0B020"/>`}
 if(k==='rhino72')return SH+arm(armL,10)+arm(armR,10)+`${legs}<ellipse cx="50" cy="69" rx="24" ry="20" fill="${a}"/><path d="M30 68 H70 V78 Q66 89 50 89 Q34 89 30 78Z" fill="#4E8AE0"/><path d="M38 68 L36 56 M62 68 L64 56" stroke="#4E8AE0" stroke-width="5" stroke-linecap="round"/><circle cx="31" cy="20" r="7" fill="${a}"/><circle cx="31" cy="20" r="3.6" fill="#F6CFD8"/><circle cx="69" cy="20" r="7" fill="${a}"/><circle cx="69" cy="20" r="3.6" fill="#F6CFD8"/><circle cx="50" cy="36" r="23" fill="${a}"/><ellipse cx="50" cy="46" rx="15" ry="9.6" fill="${c}"/><path d="M45 42 Q46 30 50 29 Q54 30 55 42Z" fill="#FFF6E0"/>${eye}${CHEEK(43,32,68)}${mouth(49)}`;
 if(k==='cheetah73')return SH+'<path d="M66 82 Q88 82 84 58" stroke="#F6D07A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M84.6 64 L84 56" stroke="#5A463C" stroke-width="6" stroke-linecap="round"/>'+arm(armL)+arm(armR)+body+[[38,64],[62,64],[35,73],[65,73]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#7A5A34"/>`).join('')+`<circle cx="32" cy="19" r="8" fill="${a}"/><circle cx="32" cy="19" r="4" fill="#7A5A34"/><circle cx="68" cy="19" r="8" fill="${a}"/><circle cx="68" cy="19" r="4" fill="#7A5A34"/><circle cx="50" cy="35" r="21" fill="${a}"/><path d="M30 28 Q50 18 70 28 L69 22 Q50 12 31 22Z" fill="#4FB86A"/><ellipse cx="50" cy="45" rx="11" ry="8" fill="${c}"/><path d="M42 40 Q42 46 45 49 M58 40 Q58 46 55 49" stroke="#7A5A34" stroke-width="1.6" fill="none"/><path d="M47 41 H53 L50 44.6Z" fill="#7A4438"/>${eye}${CHEEK(43,33,67)}${mouth(47)}`;
 if(k==='parrot74')return SH+`<path d="M42 84 V93 M58 84 V93" stroke="#F0953A" stroke-width="4" stroke-linecap="round"/><path d="M50 80 L42 97 L50 93 L58 97Z" fill="#46A552"/><ellipse cx="50" cy="66" rx="22" ry="21" fill="${a}"/><ellipse cx="50" cy="70" rx="13" ry="14" fill="${c}"/>${ps==='wave'||ps==='happy'?'<path d="M70 58 Q90 48 88 34 Q74 38 66 52Z" fill="#46A552"/><path d="M88 34 Q86 44 78 50" stroke="#F0605A" stroke-width="4" fill="none" stroke-linecap="round"/>':'<path d="M71 56 Q82 68 74 82 Q64 74 66 58Z" fill="#46A552"/><path d="M76 70 Q77 77 74 81" stroke="#F0605A" stroke-width="4" fill="none" stroke-linecap="round"/>'}<path d="M29 56 Q18 68 26 82 Q36 74 34 58Z" fill="#46A552"/><path d="M24 70 Q23 77 26 81" stroke="#F0605A" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="36" r="21" fill="${a}"/><path d="M46 16 Q44 6 52 5 Q52 11 57 8 Q58 14 54 17Z" fill="#46A552"/><circle cx="41" cy="36" r="7" fill="#fff"/><circle cx="59" cy="36" r="7" fill="#fff"/>${eye}<path d="M44 42 Q50 38 56 42 Q56 52 50 55 Q44 52 44 42Z" fill="#FFB02E"/>${CHEEK(47,33,67)}`;
 if(k==='goat75')return SH+`<path d="M34 10 Q30 -2 40 -3 Q42 6 42 14Z" fill="#CDB48A"/><path d="M66 10 Q70 -2 60 -3 Q58 6 58 14Z" fill="#CDB48A"/>`+arm(armL)+arm(armR)+legs+`<path d="M30 60 Q32 46 50 46 Q68 46 70 60 L72 84 Q50 92 28 84Z" fill="#3F7A5A"/><path d="M50 48 V88" stroke="#2F6248" stroke-width="2"/><circle cx="53" cy="62" r="1.6" fill="#FFE27A"/><circle cx="53" cy="72" r="1.6" fill="#FFE27A"/><ellipse cx="28" cy="26" rx="10" ry="5" fill="${b}" transform="rotate(24 28 26)"/><ellipse cx="72" cy="26" rx="10" ry="5" fill="${b}" transform="rotate(-24 72 26)"/><ellipse cx="50" cy="31" rx="19" ry="22" fill="${a}"/><path d="M40 46 Q42 66 50 70 Q58 66 60 46Z" fill="#FFFFFF"/><ellipse cx="50" cy="42" rx="9" ry="6.4" fill="#FFF9EE"/>${EYE(42,30)}${EYE(58,30)}<circle cx="42" cy="30" r="7" fill="none" stroke="#8A6A4A" stroke-width="1.8"/><circle cx="58" cy="30" r="7" fill="none" stroke="#8A6A4A" stroke-width="1.8"/><path d="M49 30 H51" stroke="#8A6A4A" stroke-width="1.8"/>${mouth(43)}${ps==='hold'?'<rect x="34" y="66" width="32" height="6" rx="2" fill="#FF8FA8"/><rect x="36" y="60" width="28" height="6" rx="2" fill="#7FB8F5"/><rect x="34" y="72" width="32" height="6" rx="2" fill="#FFD24D"/>':''}`;
 return ''};
const FKEY=new Set(['donkey71','rhino72','cheetah73','parrot74','goat75']);
const MOON={moon73a:'kitten',moon73b:'duck',moon73c:'bear'};
const roundOf=(k,pose)=>{try{const R=window.roundBody;if(R&&(!R.has||R.has(k))){const s=R(k,pose||'stand');if(s&&s.length>80)return inner(s)}}catch(e){}return ''};
// 月亮班：現有的小貓、小鴨、小熊，加一條藍色小領巾和月亮（B33 的藍色隊服做好就換）
const moonIn=(k,pose)=>{const s=roundOf(MOON[k],pose==='wave'||pose==='happy'?'wave':'stand');return s?s+'<circle cx="50" cy="72" r="6.4" fill="#5A8FE0"/><path d="M52.4 68 Q46.6 69 46.6 72.4 Q46.6 76 52.4 76.6 Q49.4 74.6 49.4 72.4 Q49.4 70 52.4 68Z" fill="#FFF3B0"/>':''};
const friendIn=function(k,o){o=typeof o==='string'?{pose:o}:(o||{});
 try{const A=ART();if(A&&typeof A.friend==='function'){const s=A.friend(k,Object.assign({pose:o.pose||'stand',ear:o.ear||(k==='donkey71'?'up':undefined),back:false},o.prop?{prop:o.prop}:{}));if(s&&String(s).length>60)return inner(String(s))}}catch(e){console.log('friend33',k,e)}
 if(k==='capy33'){try{const P=PET13();if(P&&typeof P.capy33==='function'){const v=P.capy33('','',2);if(v&&v.length>100)return inner(v)}}catch(e){}return inner(PH_PET(''))}
 if(FKEY.has(k))return k==='donkey71'||k==='goat75'?`<g transform="translate(5 10) scale(.9)">${PHF(k,o)}</g>`:PHF(k,o);if(MOON[k])return moonIn(k,o.pose);
 return roundOf(k,o.pose==='wave'||o.pose==='happy'?'wave':'stand')||(()=>{try{return inner(animal(k))}catch(e){return ''}})()};
window.__s13friendSVG=(k,o)=>{const s=friendIn(k,o);return s?`<svg viewBox="0 0 100 100" class="s13frs s13f-${k}" overflow="visible" aria-hidden="true">${s}</svg>`:''};
const friendSVG=(k,pose)=>friendIn(k,{pose:pose||'stand'});window.__s13friend=friendSVG;
// 故事頁用：新朋友用全身圖（朵朵有耳朵），其他照舊 animal()
const figS=(k,pose,ear,prop)=>{if(FKEY.has(k)||MOON[k])return window.__s13friendSVG(k,{pose,ear,prop});return animal(k)};
const helpers=new Set(['donkey71','rhino72','cheetah73','parrot74','goat75','capy33','moon73a','moon73b','moon73c']);
helpers.forEach(k=>{if(Object.prototype.hasOwnProperty.call(AN,k))return;
 try{Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){return friendSVG(k)},set(v){Object.defineProperty(AN,k,{configurable:true,enumerable:true,writable:true,value:v})}})}catch(e){console.log('an13',k,e)}});
// 圓潤全身：roundBody 認得新角色
try{const R=window.roundBody;if(R&&typeof R==='function'&&!R.__s13){const _r=R;const own=k=>FKEY.has(k)||!!MOON[k];const nr=function(k,pose){if(own(k))return window.__s13friendSVG(k,{pose:pose||'stand'});return _r.apply(this,arguments)};
 Object.keys(_r).forEach(p=>{nr[p]=_r[p]});nr.has=(k,p)=>own(k)||(_r.has?_r.has(k,p):false);nr.__s13=1;window.roundBody=nr}}catch(e){console.log('round13',e)}
// 場景（C33：BG71[名字](W,H)，也登記進 CHBG）；還沒有的用現有場景
const SCN13={71:['class71','door71','yard71'],72:['block72','calm72','castle72'],73:['field73','tunnel73','finish73'],74:['shelf74','shop74','pot74'],75:['fair75','booth75','nook75','stage75']};
const BGKEYS=[...new Set([].concat(...Object.values(SCN13)))];
const MAINBG=CH13.map(c=>D13[c].bg);
const near=k=>{if(k==='yard71')return '';const m=+k.slice(-2);const L=(SCN13[m]||[]).filter(x=>x!==k&&bgHas(x));return L[0]||''};   // 同一章已經有的場景先頂著用（yard71 是院子，不用教室頂）
const fbBG=(k,W,H)=>{const n=near(k);if(n)return window.BG71[n](W,H);const fb=SZ.fallbackBG[k]||'hall';try{const f=CHBG[fb]&&CHBG[fb]!==CHBG[k]?CHBG[fb]:CHBG.hall;if(f)return f(W,H)}catch(e){}return ''};
const bgHas=k=>{try{return !!(window.BG71&&typeof window.BG71[k]==='function')}catch(e){return false}};
const bgFn=k=>{const f=function(W,H){try{if(bgHas(k)){const s=window.BG71[k](W,H);if(s)return s}}catch(e){console.log('bg71',k,e)}return fbBG(k,W,H)};f.__a33=1;return f};
BGKEYS.forEach(k=>{if(!CHBG[k])CHBG[k]=bgFn(k)});
// 題目畫面背景：每一關輪流用這一章的場景（C33 有那一張才用，沒有用主場景）
const lvScene=(c,lv)=>{try{const L=(SCN13[c]||[]).filter(k=>bgHas(k)&&k!=='stage75');if(!L.length)return D13[c].bg;return L[(lv|0)%L.length]}catch(e){return D13[c].bg}};
window.__s13scene=lvScene;
try{if(window.RD40BG)BGKEYS.forEach(k=>{if(!CHBG[k])return;const main=MAINBG.includes(k);RD40BG[k]=(W,H)=>{let kk=k;try{if(main&&S.screen==='stage'&&!S.pmode&&inS13(S.ch)&&CHAPTERS[S.ch].bg===k)kk=lvScene(S.ch+1,S.level)}catch(e){}return CHBG[kk](W,H)}})}catch(e){}
try{const _d13=decor2;decor2=function(id){if(BGKEYS.includes(id)&&CHBG[id]){let own=false;try{own=CHAPTERS[S.ch].bg===id&&!S.pmode}catch(e){}
  if(!own){const fn=CHBG[id];delete CHBG[id];try{return _d13(id)}finally{CHBG[id]=fn}}}return _d13(id)}}catch(e){}
/* ---------- 3. 題庫和標籤顏色 ---------- */
Object.assign(QTAG,DATA.QTAG);
const Q13_0=QUIZ.length;Q13.forEach(q=>QUIZ.push(JSON.parse(JSON.stringify(q))));window.__s13Q0=Q13_0;

/* ---------- 4. 獎品（S13D[c].prize：dress／boy、prop、pet、room） ---------- */
const PZ=c=>D13[c].prize||{};
const GIFT={};const ROOM13=[];
const NAMEI=id=>(ITEM[id]||{}).name||'';
CH13.forEach(c=>{const P=PZ(c);const g=[];
 if(P.pet){ITEMS.push({id:P.pet[0],slot:'pet',name:P.pet[1],price:0,chapter:c});g.push(P.pet[0])}
 if(P.dress||P.boy){const it=ISBOY?(P.boy||P.dress):(P.dress||P.boy);ITEMS.push({id:it[0],slot:'dress',name:it[1],price:0,chapter:c});g.push(it[0])}
 if(P.prop){ITEMS.push({id:P.prop[0],slot:'prop',name:P.prop[1],price:0,chapter:c});g.push(P.prop[0])}
 if(P.room)ROOM13.push(['pal33',P.room[0],P.room[1],c]);
 GIFT[c]=g});
// 衣服：先借現有的（暫代），B33 的 S73.hook() 會換成真的
const dressFB=()=>CH13.forEach(c=>{const P=PZ(c);try{if(P.dress){const d=P.dress[0];if(!DRESS[d]){const s=DRESS[c===73?'dress37':'dress30']||DRESS.dress37||DRESS.basic;if(s)DRESS[d]=Object.assign({},s)}}
  if(P.boy){const b=P.boy[0];if(!BFIT[b]){const s=BFIT.b_tee||BFIT.b_basic;if(s)BFIT[b]=Object.assign({},s,{n:P.boy[1],chapter:c})}}}catch(e){console.log('dress71',e)}});
dressFB();
ITEMS.forEach(i=>{ITEM[i.id]=i});
// 寵物：ICONPET → ICONART（PET73.capy33 有就用，沒有用圓圓的小水豚：頭上一顆小橘子）
const PH_PET=a=>{const g=gid();return `<svg viewBox="0 0 100 100" ${a||''} aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#D9AE80"/><stop offset="1" stop-color="#A97A4E"/></radialGradient></defs><ellipse cx="50" cy="94" rx="28" ry="4" fill="#000" opacity=".12"/>
 <rect x="30" y="80" width="11" height="13" rx="5" fill="#8A6038"/><rect x="59" y="80" width="11" height="13" rx="5" fill="#8A6038"/><ellipse cx="50" cy="70" rx="28" ry="21" fill="url(#${g})"/><ellipse cx="50" cy="77" rx="16" ry="12" fill="#E8C8A0"/>
 <g class="pbhead"><ellipse cx="30" cy="24" rx="6" ry="5.4" fill="#A97A4E"/><ellipse cx="70" cy="24" rx="6" ry="5.4" fill="#A97A4E"/><rect x="26" y="20" width="48" height="40" rx="19" fill="url(#${g})"/><rect x="34" y="38" width="32" height="20" rx="10" fill="#C89866"/><path d="M34 34 Q39 31 44 35 M56 35 Q61 31 66 34" stroke="#3A2414" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="39" cy="35.4" r="2" fill="#3A2414"/><circle cx="61" cy="35.4" r="2" fill="#3A2414"/><ellipse cx="45" cy="44" rx="2" ry="1.6" fill="#6A4424"/><ellipse cx="55" cy="44" rx="2" ry="1.6" fill="#6A4424"/><path d="M45 51 Q50 54 55 51" stroke="#6A4424" stroke-width="2" fill="none" stroke-linecap="round"/>${CHEEK(43,31,69)}
 <circle cx="50" cy="13" r="8" fill="#FFA63D"/><ellipse cx="47" cy="10" rx="2.6" ry="1.8" fill="#fff" opacity=".6"/><path d="M50 6 Q54 1 58 4 Q55 8 50 6Z" fill="#5FB85A"/></g></svg>`};
const PETS13=CH13.map(c=>PZ(c).pet).filter(Boolean).map(p=>p[0]);
PETS13.forEach(id=>{try{if(ICONPET[id])return;const key='i:s13pet_'+id;
  Object.defineProperty(ICONART,key,{configurable:true,get(){try{const P=PET13();if(P&&typeof P[id]==='function')return P[id]('','',2)}catch(e){console.log('pet73',e)}return PH_PET('')}});
  ICONPET[id]=key;
  if(!ACCANCH[id])ACCANCH[id]={h:[50,22],n:[50,62],s:.8};
  if(window.__p19&&__p19.K&&!__p19.K[id])__p19.K[id]={hd:'pb',pv:[50,50]}}catch(e){console.log('pet13reg',e)}});
// 義賣小圍裙：B33 的圖叫 apron33／b_apron33，但 b_apron33 是第 33 章王子的「小管家圍裙裝」→ 遊戲裡一律用 apron75／b_apron75；S73.hook() 誰先叫都會把第 33 章的衣服放回來
const OLD33=(()=>{try{return BFIT.b_apron33}catch(e){return null}})();
const apron75=()=>{try{const X3=window.S73;if(!X3)return;if(OLD33&&BFIT.b_apron33!==OLD33)BFIT.b_apron33=OLD33;if(X3.DRESS&&X3.DRESS.apron33&&!X3.DRESS.apron75)DRESS.apron75=Object.assign({},X3.DRESS.apron33);if(X3.BOY&&X3.BOY.b_apron33&&!X3.BOY.b_apron75)BFIT.b_apron75=Object.assign({},X3.BOY.b_apron33);
 if(typeof X3.hook==='function'&&!X3.hook.__a33){const h=X3.hook;X3.hook=function(){const r=h.apply(this,arguments);apron75();return r};X3.hook.__a33=1}}catch(e){console.log('apron75',e)}};
// 所有 mod 跑完以後：寵物錨點、呼叫 B33 的 hook()（衣服、配件、房間）
setTimeout(()=>{try{const PP=PET13();PETS13.forEach(id=>{if(PP&&PP.anchor&&PP.anchor[id])ACCANCH[id]=Object.assign({},ACCANCH[id],PP.anchor[id]);if(PP&&PP.p19&&PP.p19[id]&&window.__p19&&__p19.K)__p19.K[id]=PP.p19[id]});
  [window.S73,window.ART33].forEach(A=>{if(A&&typeof A.hook==='function'&&!A.__s13hooked){A.__s13hooked=1;try{A.hook()}catch(e){console.log('s73hook',e)}}});apron75();setTimeout(apron75,900)}catch(e){console.log('s73hook',e)}},0);
// 房間：新的一格「好朋友角落」pal33（第 72 章好朋友照片牆、第 74 章謝謝卡小信箱，兩個都有可以一起放）。圖：B33 的 ART33.roomPlace／roomThumb／ROOMPOS 有就用，沒有用這裡的。
const SLOTS13=[['pal33','好朋友角落',SZ.c0+1]];
if(!ROOMITEMS.pal33)ROOMITEMS.pal33=[['none','空空的角落',0]];
ROOM13.forEach(([s,v,nm,c])=>{RMPRIZE.push([s,v,nm,c]);if(ROOMITEMS[s])ROOMITEMS[s].push([v,nm,999])});
const BOTH='pal33both',BOTHN='好朋友照片牆和謝謝卡小信箱';
RMPRIZE.push(['pal33',BOTH,BOTHN,SZ.c0+3]);ROOMITEMS.pal33.push([BOTH,BOTHN,999]);
const RPOS={photo33:[74,10,112,78],mail33:[206,112,64,64]};   // 退路位置 [x,y,寬,高]：照片牆、信箱都掛在牆上，地上給寵物走
// 照片牆：這一季認識的朋友，完成一章多一張（全身照）
const PHOTOW=[['donkey71',71],['rhino72',72],['cheetah73',73],['parrot74',74],['goat75',75]];
const FRC=['#FFD24D','#7FB8F5','#8FD88A','#C8A8F5','#FF9AAE'];
const PH_ROOM={
 photo33:()=>{const g=gid();const cell=(i,x,y)=>{const [k,c]=PHOTOW[i];const on=(S.chDone|0)>=c;return `<g transform="translate(${x} ${y}) rotate(${[-3,2,-2,3,-2][i]} 21 24)"><rect width="42" height="48" rx="4" fill="${on?'#FFFFFF':'#FBF4E4'}"/><rect x="3" y="3" width="36" height="36" rx="3" fill="${on?FRC[i]:'#EFE4CC'}" opacity="${on?.55:.7}"/>${on?`<svg x="3" y="3" width="36" height="36" viewBox="0 0 100 100">${friendIn(k,{pose:'wave',ear:'up'})}</svg>`:'<path d="M21 14 l2.6 5.4 6 .8 -4.4 4.2 1.1 6 -5.3 -2.9 -5.3 2.9 1.1 -6 -4.4 -4.2 6 -.8Z" fill="#DCCDA8"/>'}<circle cx="21" cy="1" r="3" fill="${FRC[(i+2)%5]}"/></g>`};
  return `<svg viewBox="0 0 160 112" class="s13ph" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2D2A0"/><stop offset="1" stop-color="#DCAE70"/></linearGradient></defs><rect x="1" y="1" width="158" height="110" rx="10" fill="#C08A50"/><rect x="6" y="6" width="148" height="100" rx="6" fill="url(#${g})"/>${cell(0,10,9)}${cell(1,59,8)}${cell(2,108,9)}${cell(3,34,58)}${cell(4,84,58)}<path d="M18 88 C12 84 11 79 14 77 C17 75 20 77 20 80 C20 77 24 75 26 78 C28 82 24 86 18 88Z" fill="#FF7A92"/><path d="M142 88 C136 84 135 79 138 77 C141 75 144 77 144 80 C144 77 148 75 150 78 C152 82 148 86 142 88Z" fill="#FF7A92"/></svg>`},
 mail33:()=>{const g=gid();return `<svg viewBox="0 0 100 100" class="s13ml1" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9FB4"/><stop offset="1" stop-color="#E8607E"/></linearGradient></defs><rect x="22" y="78" width="56" height="10" rx="4" fill="#C08A50"/><path d="M28 88 V96 M72 88 V96" stroke="#A87440" stroke-width="5" stroke-linecap="round"/><path d="M12 80 V40 Q12 16 36 16 H64 Q88 16 88 40 V80Z" fill="url(#${g})"/><path d="M20 76 V42 Q20 25 36 25 Q52 25 52 42 V76Z" fill="#FFF1F4"/><rect x="27" y="42" width="18" height="5" rx="2.5" fill="#C8506C"/><path d="M36 70 C27 64 26 57 30 54 C34 53 36 56 36 58 C36 56 39 53 42 54 C46 57 45 64 36 70Z" fill="#FF6F8E"/><rect x="74" y="18" width="5" height="26" rx="2.5" fill="#8A5A30"/><path d="M79 18 H96 L91 25 L96 32 H79Z" fill="#FFD24D"/><path d="M60 28 Q72 28 76 40" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/></svg>`}};
const phRoom=id=>{const f=PH_ROOM[id];return typeof f==='function'?f():''};
const roomArt=id=>{try{const A=ART();if(A&&typeof A.roomPlace==='function'){const r=A.roomPlace(id);if(r)return r}}catch(e){console.log('room71',e)}
 const p=((ART()||{}).ROOMPOS||{})[id]||RPOS[id];return phRoom(id).replace('<svg ',`<svg data-s13="${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]||p[2]}" `)};
const tabOn=s=>{try{return S.screen==='room'&&!!document.querySelector(`.tab[data-s="${s}"][aria-selected="true"]`)}catch(e){return false}};
const slotVal=s=>{try{if(tabOn(s)){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}return roomGet(s)};
{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{const v=slotVal('pal33');
  if(v===BOTH)R.bg=(R.bg||'')+roomArt('photo33')+roomArt('mail33');else if(v==='photo33'||v==='mail33')R.bg=(R.bg||'')+roomArt(v)}catch(e){console.log('room13',e)}return R}}
const XS='xmlns="http://www.w3.org/2000/svg"';
const thumbOne=id=>{try{const A=ART();if(A&&typeof A.roomThumb==='function'){const t=A.roomThumb(id);if(t)return t}}catch(e){}return phRoom(id).replace('<svg ',`<svg ${XS} `)};
const EMPTY=`<svg ${XS} viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" rx="14" fill="#E8F4FF"/><path d="M0 74 H100" stroke="#C8D8E8" stroke-width="3"/><rect x="22" y="20" width="56" height="40" rx="4" fill="none" stroke="#B8CCE0" stroke-width="3" stroke-dasharray="4 6"/></svg>`;
function thumb(v){if(v===BOTH){const a=thumbOne('photo33'),b=thumbOne('mail33');return `<svg ${XS} viewBox="0 0 200 100">${nest(a,4,6,116,88)}${nest(b,124,0,74,98)}</svg>`}
 if(v==='photo33'||v==='mail33')return thumbOne(v);return EMPTY}
const fillT=(host,v,wide)=>{if(!host)return;host.innerHTML=`<span class="s13rt${wide?' s13w':''}">${thumb(v)}</span>`};
// 信箱：點一下，掉出一張謝謝卡，念一句謝謝的話（照順序，不連續重複）
let thK=-1;const THX=X.THANKS33||[];const TCARD=i=>{const c=['#FFE1EA','#E3F0FF','#E5F6E2','#FFF2CC','#EFE6FF','#FFE7D6'][i%6];const ic=['💗','🌼','⭐','🌈','🎈','🍀'][i%6];return `<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="3" y="3" width="114" height="84" rx="12" fill="#fff"/><rect x="8" y="8" width="104" height="74" rx="9" fill="${c}"/>${hasIA(ic)?nest(ICONART[ic],35,14,50,50):''}<path d="M34 73 H86" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/></svg>`};
const popCard=(x,y)=>{thK=(thK+1)%Math.max(1,THX.length);document.querySelectorAll('.s13tc').forEach(e=>e.remove());const d=document.createElement('div');d.className='s13tc';d.innerHTML=TCARD(thK)+`<b>${esc(THX[thK]||'')}</b>`;const w=Math.min(230,innerWidth*.5);d.style.width=w+'px';d.style.left=Math.max(8,Math.min(innerWidth-w-8,x-w/2))+'px';d.style.top=Math.max(8,Math.min(innerHeight-w*.95-8,y-w*.9))+'px';document.body.appendChild(d);d.onclick=()=>d.remove();setTimeout(()=>{if(d.isConnected)d.remove()},4200);try{sfx('gem')}catch(e){}say([THX[thK]||''])};
// 房間的牆壁上面有一層透明的「點牆壁」，信箱要自己放一顆透明按鈕在上面（最小 44px；位置用信箱畫出來的位置算）
const mailBtn=()=>{try{const old=document.querySelector('.s13mlb');const e=S.screen==='room'?document.querySelector('[data-s13="mail33"]'):null;const wl=document.querySelector('.rfxwall');const host=wl&&wl.parentElement;if(!e||!host){if(old)old.remove();return}
 const F=host.getBoundingClientRect(),r=e.getBoundingClientRect();if(!F.width||!r.width)return;const w=Math.max(48,r.width),h=Math.max(48,r.height);const b=old&&old.parentElement===host?old:document.createElement('button');if(b!==old){if(old)old.remove();b.className='rmhit s13mlb';b.setAttribute('aria-label','謝謝卡小信箱');b.onclick=ev=>{ev.stopPropagation();const q=b.getBoundingClientRect();popCard(q.left+q.width/2,q.top+q.height*.2)};host.appendChild(b)}
 b.style.cssText=`left:${((r.left+r.width/2-w/2-F.left)/F.width*100).toFixed(2)}%;top:${((r.top+r.height/2-h/2-F.top)/F.height*100).toFixed(2)}%;width:${(w/F.width*100).toFixed(2)}%;height:${(h/F.height*100).toFixed(2)}%;z-index:1`}catch(e){console.log('mail33',e)}};
document.addEventListener('click',()=>{if(S.screen==='room')setTimeout(mailBtn,90)},true);addEventListener('resize',()=>{if(S.screen==='room')setTimeout(mailBtn,200)});
{const _sh=show;show=function(){try{document.querySelectorAll('.s13tc').forEach(e=>e.remove())}catch(e){}return _sh.apply(this,arguments)}}
{const _rm=SCREENS.room;SCREENS.room=function(sel){
  try{SLOTS13.forEach(([s,n,c])=>{const want=s13Open(c-1)&&S.chDone>=c;const k=ROOMSLOTS.findIndex(x=>x[0]===s);if(want&&k<0)ROOMSLOTS.push([s,n]);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel===s)sel='bed'})}catch(e){}
  const r=_rm.call(this,sel);[60,500].forEach(t=>setTimeout(mailBtn,t));
  try{SLOTS13.forEach(([s])=>{const tab=document.querySelector(`.tab[data-s="${s}"]`);if(tab){const ti=tab.querySelector('.p88ti');if(ti)fillT(ti,roomGet(s),roomGet(s)===BOTH)}});
   if(sel==='pal33')document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const v=b.dataset.v;const th=b.querySelector('.p88th');if(th)fillT(th,v,v===BOTH);else if(!b.querySelector('.s13rt'))b.insertAdjacentHTML('afterbegin',`<span class="s13rt s13sm">${thumb(v)}</span>`)})}catch(e){console.log('room13thumb',e)}
  return r}}
window.__s13GIFT=GIFT;

/* ---------- 5. 大地圖第十五段、章節 ---------- */
CH13.forEach((c,k)=>{const D=D13[c];const col=DATA.QTAG[D.tag]||'#B8C8F0';
 WORLD.push({i:c-1,ic:()=>art(icOr(SZ.chic[k],SZ.icons[k])),c:D.wc||[col,'#2A3A7A'],name:D.name})});
ARCS.push({t:SZ.arcT,n:SZ.arc,from:CI0,ic:()=>art(icOr(SZ.ic,SZ.icFB)),say:SZ.arcSay});
CH13.forEach(c=>{const D=D13[c];
 const lv=D.levels.map(L=>L_(L[0],L[1],D.bg,L[3].slice(),L[4],L[5]));
 CHAPTERS.push({name:D.name,title:D.title,levels:lv,bg:D.bg,mix:[...S2MIX,'quiz:'+D.tag,'pin','m20','eword'],
  firstSay:D.firstSay,letter:D.letter_p,prize:PZ(c).pet?[PZ(c).pet[0]]:[],gems:10,prizeName:'',endText:D.endText,s13:c});
 const C=CHAPTERS[CHAPTERS.length-1];const P=PZ(c);
 const on=P.dress||P.boy?(ISBOY?(P.boy||P.dress):(P.dress||P.boy)):P.prop||null;if(on&&!P.pet)C.outfitName=on[1];
 if(ISBOY){C.letter=D.letter_b;C.boyLetter=1;try{DRAGON_SAY.add(voiceT(C.letter.replace(/<br>/g,'')))}catch(e){}}
 else{try{PRINCE_LETTERS.add(C.letter.replace(/<br>/g,''))}catch(e){}}});
const S13NEXT=`下一站：第${SZ.cn}季「${SZ.arcT}」！`;
const S13AD=`這是第${SZ.cn}季的冒險內容，請爸爸媽媽到家長專區看看喔！`;

/* ---------- 6. 題型保險：新題型還沒進來時，換成現有題型（出題那一刻才判斷） ---------- */
const FBK=new Set(Object.keys(DATA.FB||{}));
function fb13(code){const t=String(code||'').split(':')[0];if(!FBK.has(t))return null;if(typeof BUILD[t]==='function')return null;
 let tag='';try{tag=inS13(S.ch)?(D13[S.ch+1]||{}).tag||'':''}catch(e){}
 if(!tag){try{const m=String(code).match(/:(7[1-5])\b/);tag=m?D13[+m[1]].tag:D13[SZ.c0].tag}catch(e){tag=D13[SZ.c0].tag}}
 const f=String(DATA.FB[t]||'quiz:{tag}').replace('{tag}',tag);const ft=f.split(':')[0];
 return typeof BUILD[ft]==='function'?f:'quiz:'+tag}
window.__s13fb=fb13;
{const _rq=renderQ;renderQ=function(){try{if(Array.isArray(S.qs)&&inS13(S.ch)){const cur=S.qs[S.q];const f=typeof cur==='string'?fb13(cur):null;if(f){console.log('s13: 題型還沒有，先用',cur,'→',f);S.qs[S.q]=f}}}catch(e){console.log('s13fb',e)}return _rq.apply(this,arguments)}}

/* ---------- 7. 開場故事頁 ---------- */
const FRIEND13={'博博':'owl_teacher','博博老師':'owl_teacher','貓頭鷹老師博博':'owl_teacher','朵朵':'donkey71','小驢子朵朵':'donkey71','墩墩':'rhino72','小犀牛墩墩':'rhino72','飛飛':'cheetah73','小獵豹飛飛':'cheetah73','巧巧':'parrot74','小鸚鵡巧巧':'parrot74','山羊爺爺':'goat75','爺爺':'goat75'};
try{if(window.__ST19SPK)Object.keys(FRIEND13).forEach(k=>{if(!__ST19SPK[k])__ST19SPK[k]=FRIEND13[k]})}catch(e){}
const SPG={71:['class71','class71','door71','door71','class71'],72:['block72','block72','block72','block72','calm72'],73:['field73','tunnel73','field73','field73','field73'],74:['shelf74','shelf74b','shelf74b','shelf74b','shelf74b'],75:['fair75','nook75b','fair75','fair75','booth75']};
const pgBg=(c,i,n,main)=>(SPG[c]||[])[i]||main;
const SAYERS=(()=>{const s=new Set(['火花',...Object.keys(FRIEND13)]);return [...s].sort((a,b)=>b.length-a.length)})();
const SAYRE=new RegExp(`(?=(?:${SAYERS.join('|')})說：)`);
function talk(t){if(!ISBOY||!/火花說：/.test(t))return [t];const seg=t.split(SAYRE).filter(Boolean);const o=[];
 seg.forEach(s=>{if(o.length)o.push({pause:200});o.push(s.startsWith('火花說：')?{zh:s.slice(4),who:'dragon'}:s)});return o}
const _story=SCREENS.story;
SCREENS.story=function(){if(!inS13(S.ch))return _story.apply(this,arguments);
 const c=S.ch+1,D=D13[c];const bg=k=>`<svg class="bg" viewBox="${k==='shelf74b'?-84:0} 0 800 400" preserveAspectRatio="xMidYMax slice">${sbg(k)}</svg>`;
 const ver=ISBOY?D.story_b:D.story_p;const T=D.story.slice();T.splice(D.storyAt,0,ver);const hp=D.helper0||'bird';
 const fireB=()=>{try{if(S.look.pet==='dragon')return myPet();return petSVG('dragon','','')}catch(e){return myPet()}};
 const LK=T.length-1;
 // 開場五頁：[朋友, 姿勢, 耳朵, 手上拿的]；第 4 頁（王子／火花）另外畫
 const PG={71:[['owl_teacher'],['owl_teacher'],['donkey71','shy','down'],0,['donkey71','shy','down']],72:[['rhino72','stand'],['rhino72','hold','','block'],['rhino72','sad'],0,['owl_teacher']],73:[['cheetah73','stand'],['cheetah73','run'],['cheetah73','talk'],0,['cheetah73','happy']],
  74:[['parrot74','hold','','pot'],['parrot74','stand'],['parrot74','stand'],0,['parrot74','talk']],75:[['goat75','wave'],['goat75','sad'],['goat75','talk'],0,['donkey71','happy','up']]};
 const fig=k=>{const f=(PG[c]||[])[k]||[hp];return figS(f[0],f[1]||'stand',f[2]||'up',f[3])};
 const P=T.map((t,k)=>({t,a:()=>k===D.storyAt?`${princess(S.look)}<span class="bob">${ISBOY?fireB():prince()}</span>`:k===T.length-1?`${myPet('class="small"')}${princess(S.look)}<span class="bob">${fig(k)}</span>`:`${princess(S.look)}<span class="bob">${fig(k)}</span>`}));
 let i=0;
 function render(){const p=P[i];
  screen.innerHTML=`<div class="story s4story s5story s6story s7story s8story s9story s10story s11story s13story"><button class="skip" id="skip">跳過</button><div class="scard">
   <div class="scene">${bg(pgBg(c,i,P.length,D.bg))}<div class="actors">${p.a()}</div></div><p class="stext">${p.t}</p>
   <div class="sdots">${P.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
   <button class="btn" id="next">${i<P.length-1?'下一頁':'去換裝'}</button></div></div>`;
  say(talk(p.t));
  $('#next').onclick=()=>{if(i<P.length-1){i++;sfx('pop');render()}else go('guide')};
  $('#skip').onclick=()=>go('guide')}
 render()};

/* ---------- 8. 每一關先從那一關主題的題目抽；還沒玩到第十三季的，一般問答不抽第十三季的題目 ---------- */
{const _qz=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{const c=S.ch+1;const D=inS13(S.ch)?D13[c]:null;
   if(D&&fcat===D.tag&&S.qs&&S.qs.__lv!==undefined&&D.lv&&D.lv[S.level]&&D.lv[S.level].length&&!S.pmode){
    const base=D.lv[S.level].map(k=>k+Q13_0).filter(k=>QUIZ[k]&&QUIZ[k][0]===D.tag);
    const seen=S.qs.__u13||(S.qs.__u13=[]);let i;const F=(D.first||{})[String(S.level)];
    if(S.qs.indexOf('quiz:'+D.tag)===S.q&&F!=null&&!seen.length)i=F+Q13_0;
    else{let pool=base.filter(x=>!S.usedQ.includes(x)&&!seen.includes(x));
     if(!pool.length){S.usedQ=S.usedQ.filter(x=>!base.includes(x));pool=base.filter(x=>!seen.includes(x))}
     if(!pool.length){const all=QUIZ.map((q,k)=>k).filter(k=>QUIZ[k][0]===D.tag&&!seen.includes(k));pool=all.length?all:base}
     i=pick(pool)}
    if(i!=null&&QUIZ[i]){seen.push(i);
     const keep=S.usedQ.filter(x=>x!==i);S.usedQ=keep.concat(QUIZ.map((q,k)=>k).filter(k=>k!==i&&QUIZ[k][0]===D.tag&&!keep.includes(k)));
     try{return _qz.apply(this,arguments)}finally{S.usedQ=keep.concat([i])}}}}catch(e){console.log('q71lv',e)}
  return _qz.apply(this,arguments)}}
const appOk=i=>{try{return typeof window.__appOpen==='function'?!!window.__appOpen(i):true}catch(e){return false}};
const s13Open=i=>{try{return appOk(i)&&(IS_APPX()||(typeof s3Ok==='function'?!!s3Ok():!!V2.s3pw))}catch(e){return false}};
const s13QOk=()=>{try{if(inS13(S.ch)&&!S.pmode)return true;if(IS_APPX())return s13Open(CI0)&&S.chDone>=CI0;return S.chDone>=CI0}catch(e){return false}};
window.__s13QOk=s13QOk;window.__s13Open=s13Open;
{const _qzg=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{if(!fcat&&!s13QOk()&&Array.isArray(S.usedQ)&&Q13.length){const SS=new Set();for(let k=Q13_0;k<Q13_0+Q13.length;k++)SS.add(k);
    let keep=S.usedQ.filter(x=>!SS.has(x));
    if(!QUIZ.some((q,k)=>!SS.has(k)&&!keep.includes(k)))keep=[];
    S.usedQ=keep.concat([...SS]);
    try{return _qzg.apply(this,arguments)}finally{const add=S.usedQ.filter(x=>!SS.has(x)&&!keep.includes(x));S.usedQ=keep.concat(add)}}}catch(e){console.log('q71gen',e)}
  return _qzg.apply(this,arguments)}}

/* ---------- 9. 破關小劇場（第 71～74 章各一句；第 75 章用季完結） ---------- */
try{const A=k=>()=>animal(k),I=e=>()=>art(e);const TH=window.TH93;
 const isAN=k=>{try{return !!k&&Object.prototype.hasOwnProperty.call(AN,k)}catch(e){return false}};
 if(TH&&TH.T93){CH13.slice(0,4).forEach((c,k)=>{const D=D13[c];if(!D.theater)return;const h=D.helper0||'bird';const Xd=(DATA.TH||{})[c];
  TH.T93[c-1]=Xd?{line:D.theater,o:Xd.o||'50% 60%',tint:Xd.tint||'day',deco:(Xd.deco||[]).map(([k2,an,x,y,sz])=>[isAN(k2)?A(k2):I(icOr(k2,'i:s13arc')),an,x,y,sz])}:{line:D.theater,o:'50% 60%',tint:'day',deco:[[A(h),'bob',84,56,14],[I(icOr(SZ.icons[k],'i:s13arc')),'pop',16,16,8]]}});
 TH.BIG[CIL]='chend'}}catch(e){console.log('th71',e)}

/* ---------- 10. 第七十章大結局：接到第十三季 ---------- */
{const _ce70=SCREENS.chend;SCREENS.chend=function(){const r=_ce70.apply(this,arguments);
 try{if(S.ch===CI0-1&&$(SZ.prevFin)&&CHAPTERS[CI0]){const ln=$(`${SZ.prevFin} ${SZ.prevP}`);
   if(appOk(CI0)){if(ln)ln.textContent=S13NEXT;const eb=$(`${SZ.prevFin} .endbtns`);
    if(eb&&!$('#nextch13')){const b=document.createElement('button');b.className='btn';b.id='nextch13';b.textContent=`前往第${SZ.cn}季`;eb.insertBefore(b,eb.firstChild);
     const gc=$('#gcert');if(gc)gc.className='btn2';
     b.onclick=()=>{clearEnd();hush();setCh(CI0);if(S.prog>=NL)S.prog=0;S.walkFrom=null;save();go(S.prog===0?'story':'guide')}}}
   else if(ln)ln.textContent=S13AD}}catch(e){console.log('fin12to13',e)}
 return r}}

/* ---------- 11. 章末禮物（第 71～75 章）＋愛心拼圖；第 75 章之後接季完結 ---------- */
const NBK='pz33';
const nbGet=()=>{try{const o=V2[NBK];return o&&typeof o==='object'?o:{}}catch(e){return {}}};
const nbSet=c=>{try{const o=nbGet();if(o[c])return false;o[c]=1;V2[NBK]=o;save2();return true}catch(e){return false}};
const nbOn=c=>!!(nbGet()[c]||S.chDone>=c);
const nbCount=()=>CH13.filter(nbOn).length;
const gotN=no=>DATA.NB.filter(([c])=>nbOn(c)&&c!==no).map(n=>n[1]);
function nbHTML(cur){return `<div class="s13nb"><div class="s13nbh"><b>${esc(DATA.NBT.title||'愛心拼圖')}</b></div><div class="s13nbb"><span class="s13hrt">${heartSVG(gotN(cur))}</span>
 <div class="s13nbrow">${DATA.NB.map(([c,k,nm])=>{const on=nbOn(c)&&c!==cur;return `<button class="s13st${on?' on':''}${c===cur?' now':''}" data-c="${c}" aria-label="${esc(nm)}"><span class="s13sti">${pieceSVG(k,on)}</span><small>${esc(nm)}</small></button>`}).join('')}</div></div></div>`}
// 拼上一片（她自己拼）：發亮的那一片在下面等，點一下或拖上去（不動的話三秒自己飛）→ 轉一圈飛進愛心 → 其他片一片一片跳起來跟它打招呼；五片都到齊，愛心整顆亮、飄出小愛心
function nbStamp(host,c,after){const n=DATA.NB.find(x=>x[0]===c);if(!n){after&&after();return}
 nbSet(c);const k=n[1],calm=RM();host.innerHTML=nbHTML(c)+`<p class="s13nbp">${esc(n[3])}</p><button class="btn" id="s13nbok">${esc(DATA.NBT.ok||'好棒！')}</button>`;
 const btn=host.querySelector(`.s13st[data-c="${c}"]`),slot=btn&&btn.querySelector('.s13sti'),ht=host.querySelector('.s13hrt'),ok=host.querySelector('#s13nbok'),tx=host.querySelector('.s13nbp');const alive=()=>slot&&slot.isConnected;
 const T5=(f,at,l,g)=>{try{tone(f,at||0,l||.14,'triangle',g||.07)}catch(e){}};
 const say2=()=>say([n[3]].concat(c===SZ.c0+4?[{pause:250},DATA.NBT.full]:[]));
 let st=0;const land=()=>{if(!alive())return;ht.innerHTML=heartSVG(gotN(0));ht.classList.add('lit');slot.innerHTML=pieceSVG(k,true);slot.style.opacity='';btn.classList.add('on');btn.classList.remove('wait');tx.classList.remove('hid');ok.classList.remove('hid');try{sfx('gem')}catch(e){}say2();if(calm)return;
   try{burstEl(ht,16)}catch(e){}const gs=gotN(0);const pcs=gs.map(q=>ht.querySelector('.a34pc'+q)).filter(Boolean);const hop=(e,d,y)=>{try{e.animate([{transform:'translate(0,0)'},{transform:`translate(0,${y}px)`,offset:.4},{transform:'translate(0,0)'}],{duration:420,delay:d,easing:'ease-out'})}catch(_){}};
   const me=ht.querySelector('.a34pc'+k);if(me)hop(me,0,-7);pcs.filter(p=>p!==me).forEach((p,i)=>{hop(p,300+i*170,-5);T5([523,587,659,784][i],.3+i*.17)});
   if(gs.length>=5){const R=ht.getBoundingClientRect();pcs.forEach((p,i)=>hop(p,1250+i*110,-6));[523,659,784,1047,1319].forEach((f,i)=>T5(f,1.25+i*.11,.24,.08));for(let i=0;i<10;i++){const d=document.createElement('i');d.className='s13fh';d.innerHTML='<svg viewBox="0 0 40 40"><path d="M20 35 C4 23 5 8 14 8 Q18 8 20 13 Q22 8 26 8 C35 8 36 23 20 35Z" fill="'+['#FFC23D','#6FB4F5','#7CCB73','#B892F2','#FF7F98'][i%5]+'"/></svg>';d.style.cssText=`left:${R.left+R.width*(.1+.8*Math.random())}px;top:${R.top+R.height*.6}px;animation-delay:${(1.2+i*.12).toFixed(2)}s;--dx:${Math.round((Math.random()-.5)*90)}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),4600)}try{confetti()}catch(e){}}};
 const fly=(x0,y0)=>{if(st)return;st=1;clearTimeout(tm);if(!alive())return;const a=slot.getBoundingClientRect(),h=ht.getBoundingClientRect(),z=Math.max(a.width,h.width*.42);btn.classList.remove('wait');{const hd=btn.querySelector('.s13hd');if(hd)hd.remove()}const cl=document.createElement('div');cl.className='s13fly';cl.innerHTML=pieceSVG(k,true);const sx=x0==null?a.left+a.width/2:x0,sy=y0==null?a.top+a.height/2:y0,ex=h.left+h.width/2,ey=h.top+h.height/2;cl.style.cssText=`left:${ex-z/2}px;top:${ey-z/2}px;width:${z}px;height:${z}px`;slot.style.opacity='.15';document.body.appendChild(cl);[392,494,587].forEach((f,i)=>T5(f,i*.1,.1,.06));
  let an=null;try{an=cl.animate([{transform:`translate(${sx-ex}px,${sy-ey}px) rotate(0deg)`},{transform:`translate(${(sx-ex)*.45+40}px,${(sy-ey)*.4-h.height*.42}px) rotate(200deg)`,offset:.55},{transform:'translate(0,0) rotate(360deg)'}],{duration:900,easing:'cubic-bezier(.4,.1,.4,1)',fill:'both'})}catch(e){}
  setTimeout(()=>{cl.remove();land()},an?900:60)};
 let tm=0;if(calm||!slot){setTimeout(()=>{if(alive()){st=1;land()}},0)}else{slot.innerHTML=pieceSVG(k,true);btn.classList.add('wait');tx.classList.add('hid');ok.classList.add('hid');try{btn.insertAdjacentHTML('beforeend','<span class="uxhand s13hd">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>')}catch(e){}
  let g=null;const pt=e=>[e.clientX,e.clientY];btn.style.touchAction='none';btn.addEventListener('pointerdown',e=>{if(st)return;clearTimeout(tm);const hd=btn.querySelector('.s13hd');if(hd)hd.remove();g={id:e.pointerId,p:pt(e),mv:0};try{btn.setPointerCapture(e.pointerId)}catch(_){}});
  btn.addEventListener('pointermove',e=>{if(!g||st||e.pointerId!==g.id)return;const p=pt(e);g.mv=Math.max(g.mv,Math.hypot(p[0]-g.p[0],p[1]-g.p[1]));slot.style.transform=`translate(${p[0]-g.p[0]}px,${p[1]-g.p[1]}px)`;slot.style.position='relative';slot.style.zIndex=5});
  const up=e=>{if(!g||st)return;const p=pt(e),q=g;g=null;slot.style.transform='';if(e.type==='pointercancel'){tm=setTimeout(()=>fly(),2500);return}fly(q.mv>8?p[0]:null,q.mv>8?p[1]:null)};btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);tm=setTimeout(()=>fly(),3200)}
 const t0=Date.now();let on=0;if(ok)ok.onclick=()=>{if(on||Date.now()-t0<450||ok.classList.contains('hid'))return;on=1;hush();after&&after()}}
window.PZ33={open(after){const ov=overlay(screen,`<div class="card s13nbcard">${nbHTML(0)}<p class="s13nbp">${esc(nbCount()>=5?DATA.NBT.full:DATA.NBT.tap)}</p><button class="btn" id="s13nbx">${esc(DATA.NBT.ok||'好棒！')}</button></div>`);
  say([nbCount()>=5?DATA.NBT.full:DATA.NBT.open]);
  $$('.s13st',ov).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;const k=c-SZ.c0;if(b.classList.contains('on')){sfx('gem');say([(FIN13.badge||[])[k]||''])}else{say([FIN13.badge_no||'這一片還沒拼上喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}});
  $('#s13nbx',ov).onclick=()=>{hush();ov.remove();after&&after()};return ov},get:nbGet,count:nbCount,stamp:nbStamp};
{const _rw=REWARD.chapter;REWARD.chapter=function(card,finish){if(!inS13(S.ch))return _rw.apply(this,arguments);
 const c=S.ch+1,C=CHAPTERS[S.ch],ids=GIFT[c]||[];
 card.innerHTML=`<div class="scroll">${C.letter}<span class="sign">—— 王子</span>${sealSVG()}</div><button class="btn" id="next">看看禮物</button>`;
 say([{zh:C.letter.replace(/<br>/g,''),who:'prince'}]);
 let once=0;const nxt=$('#next',card);nxt.onclick=()=>{if(once)return;once=1;   /* 連點兩下只送一次 */ids.forEach(id=>{if(!owns(id))S.owned.push(id)});S.newPrize=ids.slice();
  ids.forEach(id=>{const it=ITEM[id];if(!it)return;if(it.slot==='dress')S.look.dress=id;if(it.slot==='head')S.look.head=id;if(it.slot==='prop')S.look.prop=id});
  const n=C.gems||10;S.wallet+=n;save();try{renderBar()}catch(e){}
  const room=ROOM13.filter(r=>r[3]===c);
  const nl=ids.map(NAMEI).filter(Boolean).concat(room.map(r=>r[2]));const names=nl.length>1?nl.slice(0,-1).join('和')+'和'+nl[nl.length-1]:(nl[0]||'');const it0=ITEM[ids[0]]||{};
  const roomPic=room.length?`<span class="s13rmc">${thumbOne(room[0][1])}</span>`:'';
  const petPic=id=>{let x='';try{const k=ICONPET[id];if(k&&ICONART[k])x=ICONART[k]}catch(e){}if(!x||x.length<100){try{x=petSVG(id,'')}catch(e){}}return x&&x.length>=100?x:PH_PET('')};
  const pic=it0.slot==='pet'?`<span class="bob s13petc">${petPic(ids[0])}</span>${princess(S.look)}${roomPic}`:roomPic?`${princess(S.look)}${roomPic}`:`${princess(S.look)}<span class="bob">${myPet('class="small"')}</span>`;
  card.classList.add('s13pz');card.innerHTML=`<div class="petshow">${pic}</div><h2>${names?`得到${esc(names)}！`:'好棒！'}</h2><p class="small">還有 ${n} 顆寶石！</p><button class="btn" id="cont">太棒了！</button>`;
  sfx('gem');confetti();say([names?`得到${names}了！`:'好棒！',{pause:200},'還有十顆寶石！']);
  const t0=Date.now();let on2=0;$('#cont',card).onclick=()=>{if(on2||Date.now()-t0<450)return;on2=1;hush();card.classList.add('s13nbc');nbStamp(card,c,finish)}}}}
const NEWPET='你得到新的衣服和寵物了！點「換裝間」，可以換上新衣服喔！';
function catchUp(){let ch=false;CH13.forEach(c=>{if(S.chDone>=c)(GIFT[c]||[]).forEach(id=>{if(!owns(id)){S.owned.push(id);ch=true}})});if(ch)save()}
window.__s13CatchUp=catchUp;
{const _say=say;say=function(parts,opt){try{if(Array.isArray(parts)&&inS13(S.ch)&&parts.includes(NEWPET)){const g=D13[S.ch+1].gift;const k=parts.indexOf(NEWPET);parts=parts.slice(0,k).concat(g?[g]:[],parts.slice(k+1));if(!parts.length)return Promise.resolve()}}catch(e){}return _say.call(this,parts,opt)}}

/* ---------- 12. 第十三季完結：愛心拼圖拼好＋獎狀「星光好朋友」 ---------- */
const C13K=()=>SZ.certKey+(window.HERO||'princess');window.CERT13K=C13K;
const dStr=k=>{const c=V2[k];if(!c||!c.d)return '';const [y,m,d]=c.d.split('-');return `${y} 年 ${+m} 月 ${+d} 日`};
const give=k=>{if(V2[k])return false;const n=new Date();V2[k]={d:`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`};save2();return true};
const FIN_END=D13[SZ.c0+4].endText;
const PH_BADGE=(a='')=>{const g=gid();return `<svg ${a} viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFFDF4"/><stop offset="1" stop-color="#FFD9E2"/></radialGradient></defs><path d="M70 150 L56 196 L76 186 L86 200 L96 156Z" fill="#FFB84D"/><path d="M130 150 L144 196 L124 186 L114 200 L104 156Z" fill="#7FB8F5"/>
 <circle cx="100" cy="92" r="80" fill="#FF8FA8"/><circle cx="100" cy="92" r="67" fill="url(#${g})"/>${nest(heartSVG([1,2,3,4,5]),52,46,96,96)}<path d="M100 6 L106 22 L122 22 L110 32 L114 48 L100 38 L86 48 L90 32 L78 22 L94 22Z" fill="#FFF3B0"/><circle cx="66" cy="56" r="7" fill="#FFFFFF" opacity=".5"/></svg>`};
const BADGE=(a='')=>PH_BADGE(a);window.S13BADGE=BADGE;
function certHTML(o){const s=call('certHTML',o);if(s)return s;const ca=call('cert');const nm=(o.name||'').trim();const F=FIN13;
 return `<div class="card certcard cert3 cert13 cert13ph" role="dialog" aria-label="${esc(F.cert_title)}獎狀"><div class="certin"><div class="certrib">獎　狀</div>
  <div class="certtt">${esc(F.cert_title)}</div><div class="certto">頒給：<b>${nm?esc(nm):esc(F.cert_to)}</b></div>
  <div class="certbody">${(F.cert_body||[]).map(s=>s==='<br>'?'<br>':`<span>${esc(s)}</span>`).join('')}</div>
  <div class="certart"><span>${o.hero}</span><span class="c3badge">${BADGE()}</span><span class="u">${o.pet}</span></div>
  <div class="certfoot"><div><div class="certsig">${esc(F.cert_sign)}</div><div class="certdt">${o.date||''}</div></div><span class="c3mini s13stamps">${DATA.NB.map(n=>pieceSVG(n[1],true)).join('')}</span></div></div>
  <button class="btn" id="certok">好棒！</button></div>`}
function certShow13(after){const old=$('.certov');if(old)old.remove();
 const ov=overlay(screen,certHTML({name:S.name||'',hero:princess(S.look),pet:myPet(),date:dStr(C13K())}));ov.classList.add('certov');
 const ok=$('#certok',ov);if(ok)ok.onclick=()=>{hush();ov.remove();if(after)after()};
 say([FIN13.c1,{pause:200},FIN13.c2,{pause:200},FIN13.c3]);return ov}
window.cert13Show=certShow13;
const capOK=n=>{try{if(IS_APPX()&&typeof window.__bkCap==='function')return __bkCap()>=n;return true}catch(e){return false}};
const certVisible=()=>{try{return !!V2[C13K()]&&capOK(SZ.c0+4)}catch(e){return false}};
window.__cert13Visible=certVisible;
{const _cp=certPick;certPick=function(){if(!certVisible())return _cp.apply(this,arguments);
 const K=f=>{try{const k=typeof f==='function'?f():null;return !!(k&&V2[k])}catch(e){return false}};
 const vis=f=>{try{return typeof f==='function'&&!!f()}catch(e){return false}};
 const T7=(window.S7FIN&&window.S7FIN.cert_title)||'城市小旅行家',T8=(window.S8FIN&&window.S8FIN.cert_title)||'星光安全小隊員',T9=(window.S9FIN&&window.S9FIN.cert_title)||'星光地球探險家',T10=(window.S10FIN&&window.S10FIN.cert_title)||'星光世界小使者',T11=(window.S11FIN&&window.S11FIN.cert_title)||'星光小藝術家',T12F=(window.S12FIN&&window.S12FIN.cert_title)||'身體小博士';
 const L=[[K(typeof CERTK==='function'?CERTK:null),'2','星光小勇士','第二季'],[K(typeof CERT3K==='function'?CERT3K:null),'3','星光小幫手','第三季'],
  [K(window.CERT4K),'4','星光太空探險隊','第四季'],[K(window.CERT5K)&&capOK(35),'5','星光小管家','第五季'],[K(window.CERT6K)&&capOK(40),'6','大自然小守護者','第六季'],
  [vis(window.__cert7Visible),'7',T7,'第七季'],[vis(window.__cert8Visible),'8',T8,'第八季'],[vis(window.__cert9Visible),'9',T9,'第九季'],[vis(window.__cert10Visible),'10',T10,'第十季'],[vis(window.__zy60Visible),'zy','注音字母小達人','第六十章'],
  [vis(window.__cert11Visible),'11',T11,'第十一季'],[vis(window.__cert12Visible),'12',T12F,'第十二季'],[true,'13',FIN13.cert_title,`第${SZ.cn}季`]].filter(x=>x[0]);
 const open=s=>s==='13'?certShow13():s==='12'?window.cert12Show():s==='11'?window.cert11Show():s==='zy'?window.zy60Show():s==='10'?window.cert10Show():s==='9'?window.cert9Show():s==='8'?window.cert8Show():s==='7'?window.cert7Show():s==='6'?cert6Show():s==='5'?cert5Show():s==='4'?cert4Show():s==='3'?cert3Show():certShow();
 const seal=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#E8505A"/><path d="M50 28 L56 44 L72 44 L59 54 L64 70 L50 60 L36 70 L41 54 L28 44 L44 44Z" fill="#FFE27A"/></svg>`;const bd=f=>{try{return f()||seal}catch(e){return seal}};
 const ic={'2':seal,'3':bd(()=>S25BADGE()),'4':bd(()=>S4BADGE()),'5':bd(()=>S5BADGE()),'6':bd(()=>window.S6BADGE()),'7':bd(()=>window.S7BADGE()),'8':bd(()=>window.S8BADGE()),'9':bd(()=>window.S9BADGE()),'10':bd(()=>window.S10BADGE()),'zy':bd(()=>window.S10TROPHY()),'11':bd(()=>window.S11BADGE()),'12':bd(()=>window.S12BADGE()),'13':BADGE()};
 const ov=overlay(screen,`<div class="card certpick s10cp s11cp s12cp s13cp"><h2>想看哪一張？</h2><div class="cprow">
  ${L.map(([,s,t,nn])=>`<button class="cpbtn" data-s="${s}"><span class="cpic">${ic[s]}</span><b>${esc(t)}</b><small>${nn}</small></button>`).join('')}</div>
  <button class="btn2" id="cpno">關閉</button></div>`);
 say(['你想看哪一張？']);
 $$('.cpbtn',ov).forEach(b=>b.onclick=()=>{sfx('pop');hush();ov.remove();open(b.dataset.s)});
 $('#cpno',ov).onclick=()=>{hush();ov.remove();sfx('pop')}}}
let finTok=0,finCert=0;
function grandFinale13(){clearEnd();const tok=++finTok;const live=()=>tok===finTok&&S.screen==='chend';
 const calm=RM();const first=give(C13K());finCert=0;nbSet(SZ.c0+4);
 screen.innerHTML=`<div class="ending grand fin4 fin9 fin10 fin11 fin12 fin13"><svg class="fin13bg" aria-hidden="true"></svg>
  <div class="gparade">${(FIN13.f||[]).map(([k],j)=>`<span class="gfr" data-k="${k}" style="animation-delay:${(1.2+j*.22).toFixed(2)}s">${animal(k)}</span>`).join('')}</div>
  <div class="trio"><div class="walkin">${princess(S.look)}</div><div class="fromdoor">${prince()}</div><div class="walkin u" style="animation-delay:.3s">${myPet()}</div></div>
  <h2 class="endh">${esc(FIN13.h)}</h2><p class="endp">${esc(FIN13.p)}</p>
  <div class="endbtns"><button class="btn" id="gcert">看獎狀</button><button class="btn2" id="gnote">看拼圖</button><button class="btn2" id="again">再玩一次</button><button class="btn2" id="endworld">大地圖</button><button class="btn2" id="home">回首頁</button></div>
  <p class="s13">${esc(FIN13.next||FIN_END)}</p></div>`;
 finBg();
 const T=(ms,f)=>endTimers.push(setTimeout(f,calm?0:ms));
 if(!calm){for(let k=0;k<10;k++)T(1800+k*900,()=>{if(!live()||finCert)return;burst(innerWidth*(.12+Math.random()*.76),innerHeight*(.06+Math.random()*.28),46);if(k%3===0)sfx('gem')});
  T(3000,()=>{if(live()&&!finCert)confetti()});T(3400,()=>$$('.fin13 .trio > div,.fin13 .gfr').forEach(d=>{const s=d.firstElementChild||d;s.classList.add('jig')}))}
 const cert=()=>{if(!live())return;finCert=1;clearEnd();hush();certShow13(()=>{if(!live())return;say([FIN_END])})};
 $('#gcert').onclick=cert;
 $('#gnote').onclick=()=>{finCert=1;clearEnd();hush();window.PZ33.open()};
 $('#again').onclick=()=>{finTok++;clearEnd();hush();S.prog=0;S.walkFrom=null;save();go('guide')};
 $('#endworld').onclick=()=>{finTok++;clearEnd();hush();go('world')};
 $('#home').onclick=()=>{finTok++;clearEnd();hush();go('title')};
 (async()=>{const sw=a=>Promise.all([say(a),wait(calm?300:1800)]);const stop=()=>!live()||finCert;
  const talkEl=async(sel,a)=>{const el=$(sel);if(el){el.classList.add('gtalk');if(!calm)burstEl(el,14)}await sw(a);if(el)el.classList.remove('gtalk')};
  await sw([FIN13.h,{pause:200},FIN13.p]);if(stop())return;
  for(const [k,t] of (FIN13.f||[])){if(stop())return;await talkEl(`.fin13 .gfr[data-k="${k}"]`,[t])}
  if(stop())return;await talkEl('.fin13 .fromdoor',[ISBOY?{zh:FIN13.dr,who:'dragon'}:{zh:FIN13.pr,who:'prince'}]);
  if(stop())return;if(!first){await sw([FIN_END]);return}
  if($('.certov'))return;cert()})()}
window.grandFinale13=grandFinale13;
function finBg(){const fe=$('.fin13'),g=fe&&$('.fin13bg',fe);if(!g)return;const r=fe.getBoundingClientRect();if(!r.width||!r.height)return;
 let W=Math.round(500*r.width/r.height),H=500;if(r.height>r.width){W=400;H=Math.round(400*r.height/r.width)}const key=W+'x'+H;if(g.dataset.k===key)return;
 g.dataset.k=key;g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.setAttribute('preserveAspectRatio','xMidYMax slice');
 try{const k=bgHas('stage75')?'stage75':D13[SZ.c0+4].bg;const f=CHBG[k];g.innerHTML=f?f(W,H):''}catch(e){}}
{let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{try{if($('.fin13'))finBg()}catch(e){}},150)})}
{const _ce=SCREENS.chend;SCREENS.chend=function(){if(S.ch===CIL)return grandFinale13();return _ce.apply(this,arguments)}}

// 季完結的站位：朋友跟主角站在同一片地上，不疊在主角、王子的頭上（第十二季同一個版面，一起修；直放手機排在主角後面一排，手機橫放排在主角前面的地上）
function placeFin(){try{const fe=$('.fin12');if(!fe)return;const pr=$('.gparade',fe),tr=$('.trio',fe);if(!pr||!tr)return;const port=innerWidth<innerHeight,short=innerHeight<=500&&!port;fe.classList.add('gp13');fe.classList.toggle('gside',!port&&!short);fe.classList.toggle('gshort',short);
 pr.style.cssText='';tr.style.marginTop='';if(short)return;const n=pr.children.length||5,W=fe.clientWidth;
 if(port){const h=Math.floor(Math.min(innerHeight*.13,(W-24)/(n+.4)));tr.style.marginTop=(h+8)+'px';pr.style.setProperty('height',h+'px','important');pr.style.top=(tr.offsetTop-h-4)+'px';return}
 const F=fe.getBoundingClientRect(),T=tr.getBoundingClientRect();const cs=[...tr.children].map(c=>{const g=c.querySelector('svg');const w=Math.max(c.offsetWidth,g?g.getBoundingClientRect().width:0),m=tr.offsetLeft+c.offsetLeft+c.offsetWidth/2;return [m-w/2,m+w/2]});const x0=Math.min(...cs.map(c=>c[0])),x1=Math.max(...cs.map(c=>c[1]));
 const side=Math.min(x0,W-x1)-18;const h=Math.floor(Math.min(150,innerHeight*.18,side/3-4));pr.style.setProperty('height',h+'px','important');pr.style.top=(T.bottom-F.top+fe.scrollTop-h)+'px'}catch(e){console.log('fin13 place',e)}}
{const _cp=SCREENS.chend;SCREENS.chend=function(){const r=_cp.apply(this,arguments);if($('.fin12')){placeFin();[80,700,1700,2800].forEach(t=>setTimeout(placeFin,t))}return r};let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(placeFin,160)})}

/* ---------- 13. 自由練習 ---------- */
DATA.PT.forEach(([k,n,e,h,bg,qs])=>PTOPICS.push([k,n,e,h,bg,qs.slice()]));
const PT13=Object.fromEntries(DATA.PT.map(x=>[x[0],x[6]]));
const CLS=t=>['ear32','zpic31'].includes(t)?'zy':['ph31','blend31','cvc32'].includes(t)?'en':['cal33','score33','shop33','more33'].includes(t)?'ma':'li';
try{if(window.__PCHN)Object.assign(__PCHN,PT13);const CT=window.__PCATS;if(CT){DATA.PT.forEach(([k,,,,,qs])=>{const t=String(qs[0]||'').split(':')[0];const id=CLS(t);const c=CT.find(x=>x.id===id);if(c&&!c.ks.includes(k))c.ks.push(k)})}}catch(e){console.log('pcat13',e)}
{const _pp=SCREENS.practice;SCREENS.practice=function(){const r=_pp.apply(this,arguments);try{Object.entries(PT13).forEach(([k,c])=>{const i=c-1;
  const ok=s13Open(i)&&S.chDone>i;
  if(!ok){const b=document.querySelector(`.tcard[data-k="${k}"]`);if(b)b.remove()}})}catch(e){console.log('pt13',e)}return r}}

/* ---------- 14. 圖鑑：第十三季的朋友；寶物「愛心拼圖」一排（五片） ---------- */
try{DATA.DEX.forEach(d=>{if(!DEX.some(x=>x[0]===d[0]))DEX.push(d)})}catch(e){}
const BADGE_ROW=FIN13.badge_row||'愛心拼圖';
{const _dx=SCREENS.dex;SCREENS.dex=function(tab){const r=_dx.apply(this,arguments);try{if((tab||'ani')!=='tre')return r;const body=$('#dbody');if(!body||$('.trow.s13b',body))return r;
  const B=CH13.map((c,k)=>({c:c-1,k,ok:(S.chDone>c-1||!!nbGet()[c])&&s13Open(c-1)}));if(!B.some(x=>x.ok)&&S.chDone<CI0)return r;
  const row=document.createElement('div');row.className='trow s13b';row.innerHTML=`<h3>${art(icOr(SZ.ic,SZ.icFB))}${BADGE_ROW}</h3><div class="titems">${B.map(x=>`<button class="titem${x.ok?'':' unk'}" data-c="${x.c}"><span class="tpic">${x.ok?`<span class="s13mini">${pieceSVG(DATA.NB[x.k][1],true)}</span>`:WICON.stamp}</span><small>${x.ok?esc(DATA.NB[x.k][2]):'？'}</small></button>`).join('')}</div>`;
  body.appendChild(row);
  $$('.titem',row).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(b.classList.contains('unk')){say([FIN13.badge_no||'這一片還沒拼上喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
   b.classList.remove('jig');void b.offsetWidth;b.classList.add('jig');sfx('gem');burstEl(b,16);say([(FIN13.badge||[])[c-CI0]||''])})}catch(e){console.log('dex13',e)}return r}}

/* ---------- 15. 網頁版密碼標題；App：stage15「第七十一～七十五章」（完整版 full＝STAGES 全部的段） ---------- */
{let want=-1;const _sh=show;show=function(name,arg){try{want=S.ch;if(name==='title'||name==='chend')catchUp()}catch(e){}return _sh.apply(this,arguments)};
 const _g=s3Gate;s3Gate=function(then){const r=_g.apply(this,arguments);try{if(want>=CI0){const h=$('.s3gate h2');if(h)h.textContent=`第${SZ.cn}季搶先玩`}}catch(e){}return r};window.__s3Gate=s3Gate}
try{if(typeof STAGES!=='undefined'&&!STAGES.some(s=>s[0]===SZ.stage))STAGES.push([SZ.stage,SZ.stageName,CI0,CI0+5])}catch(e){console.log(SZ.stage,e)}
const SEGX=Object.assign({id:SZ.stage,r:SZ.stageName,arc:`第${SZ.cn}季・${SZ.arcT}`,from:SZ.c0,learn:[],extra:'',park:[]},DATA.SEG||{});
window.__S13SEG=SEGX;
{const _ih=window.__iapShopHook;window.__iapShopHook=function(ov,price){const r=_ih?_ih.apply(this,arguments):undefined;try{const d=$('.f3intro',ov);if(!d||$('.f3seg[data-seg="s13"]',d))return r;
  let own=false;try{own=!!stageOpen(SZ.stage)}catch(e){}const g=SEGX;
  const items=ITEMS.filter(x=>x.chapter>=SZ.c0&&x.chapter<=SZ.c0+4&&['pet','dress','prop','head'].includes(x.slot));
  const sec=document.createElement('section');sec.className='f3seg'+(own?' own':'');sec.dataset.seg='s13';
  sec.innerHTML=`<div class="f3sh"><div><small>${g.r}</small><b>${g.arc}</b></div>${own?'<span class="f3tag">已解鎖 ✓</span>':''}</div>
   <div class="f3scs">${[0,1,2,3,4].map(i=>{const C=CHAPTERS[g.from-1+i];let bg='';try{bg=sbg(C.bg)}catch(e){}return `<figure class="f3sc" data-c="${g.from+i}"><span class="f3sv"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${bg}</svg></span><figcaption>${esc(C.name)}</figcaption></figure>`}).join('')}</div>
   <div class="f3sub">學什麼</div><ul class="f3ul">${g.learn.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
   <div class="f3sub">新的寵物、衣服和道具</div><div class="f3its">${items.map(it=>`<figure class="f3it"><span class="f3iv">${(()=>{try{return still(it.slot==='pet'?petSVG(it.id,''):princess({...S.look,[it.slot]:it.id},'',VB[it.slot]))}catch(e){return ''}})()}</span><figcaption>${esc(it.name)}</figcaption></figure>`).join('')}</div>
   ${g.park&&g.park.length?`<div class="f3sub">遊樂園新遊戲</div><div class="f3pks">${g.park.map(([e,n,fb])=>`<span class="f3pk"><span class="pic">${art(hasIA(e)?e:icOr(fb,'i:s13arc'))}</span>${esc(n)}</span>`).join('')}</div>`:''}<p class="f3ex">${esc(g.extra)}</p>`;
  const s11=$('.f3seg[data-seg="s12"]',d);const how=$('.f3how',d);if(s11&&s11.nextSibling)d.insertBefore(sec,s11.nextSibling);else if(how)d.insertBefore(sec,how);else d.appendChild(sec);
  }catch(e){console.log('intro13',e)}return r}}
// App：還沒打開的第七十一～七十五章，「完成第七十一章…」這類字樣不顯示
if(IS_APPX()){try{const CNm={};CH13.forEach(c=>{CNm[chCN(c)]=c});const RE=new RegExp(`第(${Object.keys(CNm).join('|')})章`);
 const lockT=t=>{const m=String(t).match(RE);return !!(m&&!appOk(CNm[m[1]]-1))};
 const sweep=()=>{try{$$('.opt[data-id]').forEach(b=>{if(b.style.display==='none')return;const it=ITEM[b.dataset.id];if(it&&it.chapter>=SZ.c0&&!appOk(it.chapter-1)&&!owns(it.id))b.style.display='none'});
  $$('button,[role="button"],.pbtn,.rmitem,.citem,li').forEach(b=>{if(b.style.display==='none'||b.classList.contains('wnode')||b.closest('.overlay .card.left')||b.classList.contains('pcard')||b.classList.contains('gzci'))return;const t=b.textContent||'';if(t.length<80&&lockT(t))b.style.display='none'})}catch(e){}};
 let sw=0;new MutationObserver(()=>{if(sw)return;sw=requestAnimationFrame(()=>{sw=0;sweep()})}).observe(document.body,{childList:true,subtree:true});
 const RES=new RegExp(`完成第(${Object.keys(CNm).join('|')})章`);
 const _sl=say;say=function(parts,opt){try{if(Array.isArray(parts)&&parts.some(p=>typeof p==='string'&&RES.test(p)&&lockT(p)))return Promise.resolve()}catch(e){}return _sl.call(this,parts,opt)}}catch(e){console.log('applock13',e)}}

/* ---------- 16. 給爸爸媽媽（S13PARENT，完成第七十五章以後家長專區多一列） ---------- */
if(DATA.PARENT&&typeof homeHub==='function'){const PA=DATA.PARENT;const _hb=homeHub;homeHub=function(){const r=_hb.apply(this,arguments);try{if(!V2[C13K()])return r;const ov=$$('.overlay').pop();const card=ov&&$('.card.hub',ov);if(!card||$('.hrow[data-k="s13parent"]',card))return r;
  const b=document.createElement('button');b.className='hrow';b.dataset.k='s13parent';b.innerHTML=`<span class="hic">${art('📮')}</span><span class="htx"><b>${esc(PA.t)}</b><small>這一季學了什麼、在家可以一起做</small></span><i>›</i>`;
  const ref=$('.hrow[data-k="s12parent"]',card)||$('.hrow[data-k="s11parent"]',card)||$('.hrow[data-k="s10parent"]',card)||$('.hrow[data-k="guide"]',card)||$('.hrow',card);ref?ref.after(b):card.appendChild(b);
  b.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();const o2=overlay(screen,`<div class="card left s9pa"><h2>${esc(PA.t)}</h2>${(PA.p||[]).map(t=>`<p>${esc(t)}</p>`).join('')}${PA.note?`<p class="small">${esc(PA.note)}</p>`:''}<button class="btn" id="s13pax">回家長專區</button></div>`);$('#s13pax',o2).onclick=()=>{o2.remove();homeHub()}}}catch(e){console.log('parent13',e)}return r}}
window.__S13STAGE=SZ.stage;window.__S13C0=SZ.c0;

// 友誼手環（配件 wrist33）戴在手上：B33 的 S73.wrist 有就用，沒有畫一圈粉紅色的
try{if(typeof IDOL!=='undefined'&&typeof IDOL.PR==='function'){const _pr=IDOL.PR;IDOL.PR=function(){const o=_pr.apply(this,arguments);try{if(o&&!o.wrist33){const b=window.HERO==='prince',w=window.S73&&S73.wrist;o.wrist33=w?(b?w.boy():w.girl()):`<rect x="${b?80.6:79.6}" y="${b?115:107.4}" width="9.2" height="4" rx="2" fill="#FF8FB0"/>`}}catch(e){}return o}}}catch(e){console.log('wrist33',e)}

/* ---------- 17. 遊樂園禮物（第 71～75 章第 3、6、9 關第一次過關送）：塔頂小旗子 15 面（第二階段插在「一起蓋積木塔」的塔頂） ---------- */
const GIFTS=DATA.GIFT;   // [id, 章, 關, 名稱, 圖]
const FGI={
 star:'<path d="M0 -11 L3.2 -4 L10.8 -3.3 L5 1.7 L6.8 9.2 L0 5.2 L-6.8 9.2 L-5 1.7 L-10.8 -3.3 L-3.2 -4Z" fill="#FFE27A"/>',
 heart:'<path d="M0 10 C-15 -1 -12 -13 -4.5 -11.5 Q-1 -10.5 0 -6 Q1 -10.5 4.5 -11.5 C12 -13 15 -1 0 10Z" fill="#fff"/>',
 sun:'<circle r="6.4" fill="#FFE27A"/>'+[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -8.6 V-12" stroke="#FFE27A" stroke-width="2.8" stroke-linecap="round" transform="rotate(${a})"/>`).join(''),
 cloud:'<path d="M-10 6 q-5 -7 2 -9 q2 -8 9 -5 q8 -2 8 6 q5 5 -1 8Z" fill="#fff"/>',
 moon:'<path d="M3 -11 Q-9 -8 -9 0 Q-9 9 3 11 Q-3 6 -3 0 Q-3 -6 3 -11Z" fill="#FFF3B0"/><circle cx="6" cy="-3" r="1.8" fill="#FFF3B0"/>',
 bow:['#FF6F6F','#FFD24D','#5FC87A','#5FA8F0'].map((c,i)=>`<path d="M${-12+i*3} 7 A${12-i*3} ${12-i*3} 0 0 1 ${12-i*3} 7" stroke="${c}" stroke-width="3" fill="none"/>`).join(''),
 leaf:'<path d="M-9 9 Q-11 -9 10 -11 Q11 8 -9 9Z" fill="#B8F0A8"/><path d="M-9 9 Q-1 1 6 -6" stroke="#4FA858" stroke-width="1.8" fill="none"/>',
 ball:'<circle r="10" fill="#fff"/><path d="M-9.6 -3 Q0 3 9.6 -3 M0 -10 Q-4 0 0 10" stroke="#FF8A6A" stroke-width="3" fill="none"/>',
 crown:'<path d="M-11 8 L-12 -7 L-5 0 L0 -10 L5 0 L12 -7 L11 8Z" fill="#FFE27A"/><circle cx="0" cy="3" r="2" fill="#FF6F8E"/>',
 flower:[0,72,144,216,288].map(a=>`<circle cx="0" cy="-6.4" r="4.6" fill="#fff" transform="rotate(${a})"/>`).join('')+'<circle r="4" fill="#FFD24D"/>',
 fish:'<path d="M-12 -6 L-5 0 L-12 6Z" fill="#fff"/><ellipse cx="2" cy="0" rx="9.6" ry="6.6" fill="#fff"/><circle cx="6" cy="-1.6" r="1.5" fill="#3A4A8A"/>',
 bird:'<path d="M-11 2 Q-6 -9 3 -7 Q10 -6 9 1 Q6 9 -3 8 Q-8 7 -11 2Z" fill="#fff"/><path d="M9 -2 L14 0 L9 2Z" fill="#FFB02E"/><circle cx="5" cy="-2.4" r="1.4" fill="#3A4A8A"/><path d="M-5 0 Q0 5 4 1" stroke="#8FC0F0" stroke-width="2" fill="none" stroke-linecap="round"/>',
 book:'<path d="M0 -6 Q-6 -10 -12 -7 V7 Q-6 4 0 8 Q6 4 12 7 V-7 Q6 -10 0 -6Z" fill="#fff"/><path d="M0 -6 V8" stroke="#E0A0B0" stroke-width="1.6"/>',
 cake:'<rect x="-10" y="-1" width="20" height="10" rx="2.6" fill="#fff"/><path d="M-10 0 q3.3 5 6.6 0 q3.3 5 6.7 0 q3.3 5 6.7 0 V-3 H-10Z" fill="#FF9AB8"/><rect x="-1.2" y="-10" width="2.4" height="7" fill="#7FB8F5"/><circle cx="0" cy="-11.6" r="2" fill="#FFD24D"/>',
 balloon:'<ellipse cx="0" cy="-3" rx="7.6" ry="9" fill="#fff"/><path d="M0 6 Q3 9 0 13" stroke="#fff" stroke-width="1.8" fill="none"/><ellipse cx="-2.6" cy="-6" rx="2" ry="3" fill="#FFD6E2"/>'};
const FCOL=[['#FF8FA8','#E0607E'],['#6FB4F5','#4A8FD6'],['#7FD07A','#55AE58'],['#B08CF5','#8A64D8'],['#FFA95C','#E08434']];
const flagSVG=id=>{const g=GIFTS.find(x=>x[0]===id);if(!g)return '';const s=call('item',id);if(s)return s;const [c,d]=FCOL[(g[1]-SZ.c0)%5];
 return `<svg viewBox="0 0 64 64" class="s13flg" aria-hidden="true"><ellipse cx="17" cy="60" rx="9" ry="2.4" fill="#3A2A5A" opacity=".16"/><rect x="13" y="6" width="5" height="54" rx="2.5" fill="#B98450"/><circle cx="15.5" cy="6" r="4.4" fill="#FFD24D"/><path d="M18 11 Q30 5 41 10 T60 10 V40 Q50 45 40 40 T18 41Z" fill="${c}"/><path d="M18 36 Q30 31 40 36 T60 35 V40 Q50 45 40 40 T18 41Z" fill="${d}" opacity=".55"/><g transform="translate(39 24)">${FGI[g[4]]||FGI.star}</g></svg>`};
window.__S13GIFT={GIFTS,svg:flagSVG};
function gReg(){try{const G=window.G22;if(!G||!Array.isArray(G.ITEMS)||!G.ART)return false;
 GIFTS.forEach(([id,ch,lv,name])=>{if(!G.ITEMS.some(y=>y.id===id||(y.ch===ch&&y.lv===lv)))G.ITEMS.push({id,ch,lv,game:'tower33',name})});
 G.GAMENAME=Object.assign(G.GAMENAME||{},{tower33:'積木塔'});
 GIFTS.forEach(([id])=>{try{if(!Object.getOwnPropertyDescriptor(G.ART,id))Object.defineProperty(G.ART,id,{enumerable:true,configurable:true,get:()=>flagSVG(id)});
  if(G.SIL&&!Object.getOwnPropertyDescriptor(G.SIL,id))Object.defineProperty(G.SIL,id,{enumerable:true,configurable:true,get:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="13" y="6" width="5" height="54" rx="2.5" fill="#8C7CE6"/><path d="M18 11 Q30 5 41 10 T60 10 V40 Q50 45 40 40 T18 41Z" fill="#8C7CE6"/></svg>`})}catch(e){}});
 // 積木塔（第二階段 n34a3_tower.js 的畫面 tower33）：完成第七十二章才打開；遊戲還沒有時不給「去遊樂園試試看」
 try{if(G.SCR&&!Object.getOwnPropertyDescriptor(G.SCR,'tower33'))Object.defineProperty(G.SCR,'tower33',{enumerable:true,configurable:true,get:()=>((S.chDone|0)>=SZ.c0+1&&s13Open(SZ.c0)&&typeof SCREENS.tower33==='function')?'tower33':undefined})}catch(e){}
 return true}catch(e){console.log('s13 g22',e);return false}}
if(!gReg())setTimeout(()=>{if(!gReg())setTimeout(gReg,500)},0);
/* ---------- 18. 樣式（淡入、移動、亮光；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n34a1-css';st.textContent=`
.fin13{background:#6A5AA8}
.fin13 .fin13bg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.fin13 .gfr.gtalk,.fin13 .fromdoor.gtalk{transform:translateY(-8px);filter:drop-shadow(0 0 10px rgba(255,230,140,.95));transition:transform .3s}
.fin12.gp13 .gparade{position:absolute!important;left:12px!important;right:12px!important;transform:none!important;width:auto!important;max-width:none!important;z-index:2;display:flex;align-items:flex-end;justify-content:center;gap:4px}
.fin12.gp13:not(.gshort) .gparade{height:0}.fin12.gp13:not(.gshort) .gparade[style]{height:auto}
.fin12 .gparade .gfr{height:100%;aspect-ratio:1;flex:0 0 auto}.fin12 .gparade .gfr svg{width:100%;height:100%;overflow:visible}
.fin12.gside .gparade .gfr:nth-child(2){margin-right:auto}.fin12.gside .gparade{justify-content:flex-start}
.fin12.gp13 .gparade .gfr[data-k="goat75"],.fin12.gp13 .gparade .gfr[data-k="sheep_nurse"]{height:124%}
.fin12.gp13 .endh{order:1}.fin12.gp13 .endp{order:2}.fin12.gp13 .trio{order:3}.fin12.gp13 .endbtns{order:4}.fin12.gp13 .s12,.fin12.gp13 .s13{order:5}
.fin12.gp13.gshort .gparade{top:auto!important;bottom:6px;right:auto!important;height:min(15vh,56px)!important;gap:0;margin:0}.fin12.gp13.gshort .trio{margin-bottom:min(15vh,56px)}
.fin13 .endh{display:inline-block;padding:2px 22px;border-radius:999px;background:rgba(48,32,84,.74);box-shadow:0 3px 10px rgba(10,10,40,.3)}
.fin13 .endp{display:inline-block;padding:4px 16px;border-radius:14px;background:rgba(48,32,84,.68);color:#fff}
.fin13 .s13{display:inline-block;padding:2px 14px;border-radius:12px;background:rgba(48,32,84,.62);color:#FFF3C8}
.cert13ph .certin{background:linear-gradient(180deg,#FFF8FA,#FFFBEA)}.cert13ph .certrib{background:linear-gradient(90deg,#FF8FA8,#FFB84D)}.cert13ph .certtt{color:#C0486A;text-shadow:0 2px 0 #FFE4EC}.cert13ph .c3badge svg{height:100%;width:auto}
.cert13ph .s13stamps{display:flex!important;gap:2px;width:auto!important}.cert13ph .s13stamps svg{width:26px;height:26px}
.certpick.s13cp .cprow{grid-template-columns:repeat(7,minmax(0,1fr))}
@media (max-width:700px){.certpick.s13cp .cprow{grid-template-columns:repeat(3,minmax(0,1fr))}}
.s13rt{display:flex;align-items:center;justify-content:center;width:100%;height:100%}.s13rt svg{width:100%;height:100%;display:block}.s13rt.s13sm{width:44px;height:44px;margin-right:6px;flex:0 0 auto}
.petshow .s13rmc{display:inline-block;width:clamp(80px,22vmin,150px);height:clamp(80px,22vmin,150px)}.petshow .s13rmc svg{width:100%;height:100%}
.card .petshow .s13petc{display:block;height:78%;align-self:flex-end}.card .petshow .s13petc svg{height:100%;width:auto}
.s13b .s13mini{display:block;width:100%;height:100%}.s13b .s13mini svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(20,10,60,.35))}
[data-s13]{pointer-events:none}
.s13tc{position:fixed;z-index:60;background:#FFFDF6;border-radius:18px;box-shadow:0 8px 24px rgba(30,20,70,.35);padding:8px;box-sizing:border-box;cursor:pointer;text-align:center;animation:s13tc .5s ease-out both}.s13tc svg{width:100%;height:auto;display:block}.s13tc b{display:block;font-size:20px;line-height:1.35;color:#5A3AB0;font-weight:400;padding:6px 2px 2px}
@keyframes s13tc{from{opacity:0;transform:translateY(46px)}to{opacity:1;transform:none}}
.s13nb{width:100%;max-width:540px;margin:0 auto;background:linear-gradient(180deg,#FFFDF8,#FFF1F5);border-radius:20px;padding:8px 12px 12px;box-sizing:border-box;box-shadow:inset 0 0 0 3px #FFC2D0;color:#4A2A4A}
.s13nbh b{font-size:clamp(20px,2.6vw,25px);color:#C0486A}
.s13nbb{display:flex;flex-direction:column;align-items:center;gap:8px}.s13hrt{display:block;width:clamp(130px,24vh,210px);height:clamp(130px,24vh,210px)}.s13hrt svg{width:100%;height:100%;display:block}.s13hrt.lit svg{filter:drop-shadow(0 0 10px rgba(255,190,90,.85))}
.s13nbrow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;width:100%}
.s13st{border:none;background:#FFFFFF;border-radius:16px;padding:6px 2px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:44px;cursor:pointer;box-shadow:0 3px 0 #F4DCE4;font-family:inherit;color:#4A2A4A}
.s13st .s13sti{display:block;width:clamp(40px,8vw,58px);height:clamp(40px,8vw,58px)}.s13st .s13sti svg{width:100%;height:100%;display:block}.s13st small{font-size:16px;white-space:nowrap}
.s13st.now{box-shadow:0 0 0 3px #FFD24D,0 3px 0 #F4DCE4}.s13st{position:relative}.s13st.wait{box-shadow:0 0 0 4px #FFD24D,0 0 18px 5px rgba(255,214,80,.85)}.s13st.wait .s13sti{animation:s13bob 1.1s ease-in-out infinite}.s13nbp.hid,.btn.hid{visibility:hidden}.s13hd{position:absolute;right:-6px;bottom:-12px;width:44px;pointer-events:none;z-index:6}.s13hd svg{width:100%;height:auto}
.s13fly{position:fixed;z-index:9999;pointer-events:none}.s13fly svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 6px 6px rgba(80,30,60,.3))}.s13fh{position:fixed;z-index:9998;width:26px;height:26px;pointer-events:none;opacity:0;animation:s13fh 2.6s ease-out both}.s13fh svg{width:100%;height:100%;display:block}@keyframes s13bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes s13fh{0%{opacity:0;transform:translate(0,20px)}20%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-190px)}}body.lite .s13st.wait .s13sti{animation:none}
@keyframes s13drop{from{opacity:0;transform:translateY(-60px)}to{opacity:1;transform:translateY(0)}}
.s13nbp{font-size:clamp(16px,2.2vw,20px);margin:8px 4px}
.card.s13nbc{max-width:min(94vw,600px)}.s13nbcard{max-width:min(94vw,600px);background:linear-gradient(180deg,#8A6AC8,#5A4A9A)!important}
@media (max-width:420px){.s13st small{font-size:14.5px}}
@media (orientation:landscape) and (max-height:500px){.s13nb{padding:4px 10px 6px}.s13nbh b{font-size:18px}.s13nbb{flex-direction:row;gap:12px;justify-content:center}.s13hrt{width:92px;height:92px;flex:0 0 auto}.s13nbc .s13nbh{display:none}.s13nbc .s13nbp{font-size:14.5px;margin:3px 0}.s13nbrow{gap:5px;flex:1 1 0}.s13st{padding:3px 2px 2px}.s13st .s13sti{width:38px;height:38px}.s13st small{font-size:14px}.s13nbp{font-size:15px;line-height:1.25;margin:3px 4px}.card:has(.s13nbc) .lvbonus{display:none}.s13nbc #s13nbok,.s13nbcard #s13nbx{min-height:44px;padding-top:4px;padding-bottom:4px;margin-top:2px}}
.s13pz{max-width:100%}.s13pz h2{white-space:normal;overflow-wrap:anywhere}
@media (max-height:500px){.s13pz #cont{min-height:46px}.s13pz .petshow{height:84px;min-height:84px;flex:0 0 auto;margin:0}.s13pz h2{font-size:22px;margin:2px 0}.s13pz .small{margin:0}.s13pz .s13rmc{width:84px;height:84px}}
@media (max-width:600px){.s13pz h2{font-size:21px}.s13pz .petshow{gap:4px;max-width:100%;height:clamp(60px,12vh,96px)}.s13pz .s13rmc{width:64px;height:64px}}
.scene .actors>.bob:has(.s13f-goat75):not(:has(.small)){height:112%}
@media (prefers-reduced-motion:reduce){.fin13 .gfr.gtalk{transition:none}.s13st.drop .s13sti svg,.s13tc{animation:none}}
body.lite .s13st.drop .s13sti svg,body.lite .s13tc{animation:none}
`;document.head.appendChild(st);
/* ---------- 19. 重新打開時回到第七十一～七十五章 ---------- */
try{const c=window.__svCh41;
 if(typeof c==='number'&&c>=CI0&&c<CHAPTERS.length&&c!==S.ch&&c<=Math.max(S.chDone||0,0)&&s13Open(c)
  &&(typeof window.__chOpen!=='function'||window.__chOpen(c))){setCh(c);try{save()}catch(e){}}}catch(e){console.log('ch71restore',e)}
window.__s13={SZ,CI0,CIL,CH13,D13,Q13_0,GIFT,ROOM13,grandFinale13,certShow13,inS13,fb13,DATA,lvScene,friend:friendSVG,PH:{pet:PH_PET,badge:PH_BADGE,room:PH_ROOM,friend:PHF},pieceSVG,heartSVG};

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
}catch(e){console.log('n34a1',e);window.__s13err=String(e&&e.stack||e)}
}).toString()+')()')})();
