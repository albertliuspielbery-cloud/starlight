/* ================= 3.0 注音名牌（n30c_zyname.js）—— 2026-12-08 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 完成第四十六章（第一次拼讀）以後，在「我的房間」點床、檯燈、窗戶、書架、地毯、時鐘…，旁邊跳出一個小名牌：大大的國字＋右邊直式注音，念一次。
 * 只用到「已經完成的章節為止」教過的注音（例：床 ㄔㄨㄤˊ 要學過ㄤ，第五十七章以後才出現）。原本點東西會做的事照舊（名牌只是多一個，不擋操作）。
 * 字的讀音照教育部《重編國語辭典修訂本》／《國語辭典簡編本》的一般讀音（都是常用字，沒有破音）：https://dict.concised.moe.edu.tw/
 * 家長專區可以關（V2.zn30off）。台詞：lines/ZN30_name.tsv（每個名稱一句）。
 * 第 2 輪：收藏櫃（點寶貝看大圖，名字裡有認得的詞就貼名牌）、小超市收銀台（中等、困難，客人的東西在場景左上角排成會跳的名牌板，不擋價錢和硬幣，不念）。詞表只收辭典讀音確定、沒有破音的常用詞（葡萄用正讀 ㄆㄨˊ ㄊㄠˊ；「一束花」只標「花」，避開「一」的變調）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
// 名稱 → [[字, 注音]...]
const W={
 '床':[['床','ㄔㄨㄤˊ']],'檯燈':[['檯','ㄊㄞˊ'],['燈','ㄉㄥ']],'窗戶':[['窗','ㄔㄨㄤ'],['戶','ㄏㄨˋ']],'球':[['球','ㄑㄧㄡˊ']],'時鐘':[['時','ㄕˊ'],['鐘','ㄓㄨㄥ']],
 '書架':[['書','ㄕㄨ'],['架','ㄐㄧㄚˋ']],'盆栽':[['盆','ㄆㄣˊ'],['栽','ㄗㄞ']],'地毯':[['地','ㄉㄧˋ'],['毯','ㄊㄢˇ']],'玩具':[['玩','ㄨㄢˊ'],['具','ㄐㄩˋ']],
 '牆壁':[['牆','ㄑㄧㄤˊ'],['壁','ㄅㄧˋ']],'畫':[['畫','ㄏㄨㄚˋ']],'衣櫃':[['衣','ㄧ'],['櫃','ㄍㄨㄟˋ']],'書桌':[['書','ㄕㄨ'],['桌','ㄓㄨㄛ']]};
// 收藏櫃、小超市的名稱（第 2 輪）：詞 → 每個字的注音（空白分開；輕聲 ˙ 寫在最前面）。只收沒有破音、辭典讀音確定的常用詞。
const MORE='糖果:ㄊㄤˊ ㄍㄨㄛˇ|棒棒糖:ㄅㄤˋ ㄅㄤˋ ㄊㄤˊ|巧克力:ㄑㄧㄠˇ ㄎㄜˋ ㄌㄧˋ|剪刀:ㄐㄧㄢˇ ㄉㄠ|向日葵:ㄒㄧㄤˋ ㄖˋ ㄎㄨㄟˊ|盆栽:ㄆㄣˊ ㄗㄞ|尺:ㄔˇ|溜溜球:ㄌㄧㄡ ㄌㄧㄡ ㄑㄧㄡˊ|櫻花:ㄧㄥ ㄏㄨㄚ|花束:ㄏㄨㄚ ㄕㄨˋ|蠟筆:ㄌㄚˋ ㄅㄧˇ|風箏:ㄈㄥ ㄓㄥ|鳳梨:ㄈㄥˋ ㄌㄧˊ|鬱金香:ㄩˋ ㄐㄧㄣ ㄒㄧㄤ|葡萄:ㄆㄨˊ ㄊㄠˊ|花:ㄏㄨㄚ|蘋果:ㄆㄧㄥˊ ㄍㄨㄛˇ|香蕉:ㄒㄧㄤ ㄐㄧㄠ|牛奶:ㄋㄧㄡˊ ㄋㄞˇ|麵包:ㄇㄧㄢˋ ㄅㄠ|紅蘿蔔:ㄏㄨㄥˊ ㄌㄨㄛˊ ˙ㄅㄛ|餅乾:ㄅㄧㄥˇ ㄍㄢ|果汁:ㄍㄨㄛˇ ㄓ|雞蛋:ㄐㄧ ㄉㄢˋ|橘子:ㄐㄩˊ ˙ㄗ|草莓:ㄘㄠˇ ㄇㄟˊ|冰淇淋:ㄅㄧㄥ ㄑㄧˊ ㄌㄧㄣˊ|西瓜:ㄒㄧ ㄍㄨㄚ|氣球:ㄑㄧˋ ㄑㄧㄡˊ|小熊:ㄒㄧㄠˇ ㄒㄩㄥˊ|玩偶:ㄨㄢˊ ㄡˇ|故事書:ㄍㄨˋ ㄕˋ ㄕㄨ|甜甜圈:ㄊㄧㄢˊ ㄊㄧㄢˊ ㄑㄩㄢ|蛋糕:ㄉㄢˋ ㄍㄠ|顏料:ㄧㄢˊ ㄌㄧㄠˋ|筆記本:ㄅㄧˇ ㄐㄧˋ ㄅㄣˇ|足球:ㄗㄨˊ ㄑㄧㄡˊ|鉛筆:ㄑㄧㄢ ㄅㄧˇ|彩虹:ㄘㄞˇ ㄏㄨㄥˊ|地球:ㄉㄧˋ ㄑㄧㄡˊ|旗子:ㄑㄧˊ ˙ㄗ|菊石:ㄐㄩˊ ㄕˊ|恐龍:ㄎㄨㄥˇ ㄌㄨㄥˊ|恐龍蛋:ㄎㄨㄥˇ ㄌㄨㄥˊ ㄉㄢˋ|腳印:ㄐㄧㄠˇ ㄧㄣˋ|鈴鐺:ㄌㄧㄥˊ ㄉㄤ|貝殼:ㄅㄟˋ ㄎㄜˊ|化石:ㄏㄨㄚˋ ㄕˊ|郵票:ㄧㄡˊ ㄆㄧㄠˋ|徽章:ㄏㄨㄟ ㄓㄤ|貼紙:ㄊㄧㄝ ㄓˇ|護照:ㄏㄨˋ ㄓㄠˋ|音符:ㄧㄣ ㄈㄨˊ|月亮:ㄩㄝˋ ㄌㄧㄤˋ|星星:ㄒㄧㄥ ㄒㄧㄥ|太陽:ㄊㄞˋ ㄧㄤˊ|愛心:ㄞˋ ㄒㄧㄣ|花冠:ㄏㄨㄚ ㄍㄨㄢ|麥克風:ㄇㄞˋ ㄎㄜˋ ㄈㄥ|拼圖:ㄆㄧㄣ ㄊㄨˊ';
MORE.split('|').forEach(x=>{const [w,z]=x.split(':');const zs=z.split(' ');if([...w].length===zs.length&&!W[w])W[w]=[...w].map((c,i)=>[c,zs[i]])});
const findWord=name=>{const n=String(name||'');if(W[n])return n;let best='';Object.keys(W).forEach(w=>{if(w.length>best.length&&n.includes(w))best=w});return best};
// 房間點的地方（aria-label 或 data-k）→ 名稱
const MAP=[[/^床$/,'床'],[/檯燈/,'檯燈'],[/^窗戶/,'窗戶'],[/^球$/,'球'],[/^時鐘$/,'時鐘'],[/^書架$/,'書架'],[/盆栽/,'盆栽'],[/^地毯$/,'地毯'],[/^玩具$/,'玩具'],[/^牆壁$/,'牆壁'],[/畫$/,'畫'],[/^衣櫃$/,'衣櫃'],[/^書桌$/,'書桌']];
// 哪一章學完哪些韻母（第四十五章以前：二十一個聲母和ㄧㄨㄩ）
const BASE='ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩ';
const LATER={46:'ㄚ',47:'ㄛ',48:'ㄜ',49:'ㄝ',51:'ㄞ',52:'ㄟ',53:'ㄠ',54:'ㄡ',56:'ㄢㄣ',57:'ㄤㄥ',58:'ㄦ'};
const learned=()=>{const n=S.chDone|0;let s=BASE;Object.keys(LATER).forEach(c=>{if(n>=+c)s+=LATER[c]});return s};
const on=()=>{try{return (S.chDone|0)>=46&&!V2.zn30off}catch(e){return false}};
const canShow=nm=>{const L=learned();return !!W[nm]&&W[nm].every(([,z])=>[...z].every(ch=>/[ˊˇˋ˙]/.test(ch)||L.includes(ch)))};
const vh=k=>{try{return typeof voHas==='function'&&voHas(k)}catch(e){return false}};
const ZW=w=>vh('z1|'+w)?{zh:w,slow:1}:vh('z|'+w)?w:vh('z2|'+w)?{zh:w,slow:2}:w;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
// 直式注音：符號由上往下，聲調在最後一個符號右邊（輕聲在最上面）
const zyV=z=>{const lt=z.startsWith('˙');if(lt)z=z.slice(1);const t=/[ˊˇˋ]$/.test(z)?z.slice(-1):'';const b=t?z.slice(0,-1):z;return `<span class="zn30zy">${lt?'<i class="lt">˙</i>':''}${[...b].map((c,i,a)=>`<i>${c}${i===a.length-1&&t?`<em>${t}</em>`:''}</i>`).join('')}</span>`};
const tagHTML=nm=>`<span class="zn30tag" role="note" aria-label="${nm}">${W[nm].map(([c,z])=>`<span class="zn30c"><b>${c}</b>${zyV(z)}</span>`).join('')}</span>`;
let tmr=0;
function showTag(el,nm,quiet){try{document.querySelectorAll('.zn30tag').forEach(x=>x.remove());const host=document.getElementById('screen');if(!host)return;
 const r=el.getBoundingClientRect(),h=host.getBoundingClientRect();const d=document.createElement('div');d.innerHTML=tagHTML(nm);const t=d.firstElementChild;host.appendChild(t);
 const tw=t.offsetWidth,th=t.offsetHeight;let x=r.left-h.left+r.width/2-tw/2,y=r.top-h.top-th-6;if(y<56)y=r.bottom-h.top+6;x=Math.max(6,Math.min(h.width-tw-6,x));y=Math.max(56,Math.min(h.height-th-6,y));
 t.style.left=x+'px';t.style.top=y+'px';clearTimeout(tmr);tmr=setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),400)},3600);
 if(!quiet)setTimeout(()=>{try{say([ZW(nm)])}catch(e){}},450)}catch(e){console.log('zn30',e)}}
document.addEventListener('click',e=>{try{if(S.screen!=='room'||!on())return;const el=e.target.closest&&e.target.closest('.rmhit,.rtclock,.rmball,.r99pot');if(!el)return;
 const lab=(el.getAttribute('aria-label')||'').trim();const m=MAP.find(([re])=>re.test(lab));if(!m||!canShow(m[1]))return;showTag(el,m[1],el.classList.contains('rtclock'))}catch(_){}},true);
// 收藏櫃：點寶貝看大圖時，名字裡有認得的詞就在下面貼名牌（念一次）
// 小超市收銀台（中等、困難）：客人的東西在場景左上角排成「名牌板」（不念，免得蓋過題目；不擋價錢和硬幣）
const tagInline=(nm,cls)=>{const t=document.createElement('span');t.className='zn30tag zn30in '+(cls||'');t.innerHTML=tagHTML(nm).replace(/^<span class="zn30tag"[^>]*>/,'').replace(/<\/span>$/,'');return t};
function cashBoard(){const fl=document.querySelector('.cashier .cfloor');if(!fl)return;const old=document.getElementById('zn30cash');
 if(S.diff==='easy'){if(old)old.remove();return}
 const its=[...document.querySelectorAll('#ctable .ce[aria-label]')];const key=its.map(e=>e.getAttribute('aria-label')).join('|');
 if(old&&old.dataset.k===key)return;if(old)old.remove();if(!its.length)return;
 const rows=its.map(e=>{const w=findWord(e.getAttribute('aria-label'));return w&&canShow(w)?{w,a:e.innerHTML}:null}).filter(Boolean);if(!rows.length)return;
 const d=document.createElement('div');d.id='zn30cash';d.dataset.k=key;d.setAttribute('aria-hidden','true');
 d.innerHTML=rows.map((r,i)=>`<div class="zn30row" style="--i:${i}"><span class="zn30ra">${r.a}</span>${tagHTML(r.w).replace('class="zn30tag"','class="zn30tag zn30in zn30cs"')}</div>`).join('');fl.appendChild(d)}
let moT=0;new MutationObserver(()=>{if(moT)return;moT=requestAnimationFrame(()=>{moT=0;try{if(!on())return;
 document.querySelectorAll('.h29big .h29bigc:not([data-zn30])').forEach(c=>{c.dataset.zn30='1';const b=c.querySelector('b');const w=findWord(b&&b.textContent);if(!w||!canShow(w))return;const t=tagInline(w,'cab');b.after(t);setTimeout(()=>{try{say([ZW(w)])}catch(e){}},900)});
 if(S.screen==='cashier')cashBoard()}catch(e){console.log('zn30 mo',e)}})}).observe(document.body,{childList:true,subtree:true});
// 家長專區：注音名牌 開／關
if(typeof homeHub==='function'){const _hb=homeHub;homeHub=function(){const r=_hb.apply(this,arguments);try{if((S.chDone|0)<46)return r;const ov=$$('.overlay').pop();const card=ov&&$('.card.hub',ov);if(!card||$('.hrow[data-k="zn30"]',card))return r;
  const b=document.createElement('button');b.className='hrow';b.dataset.k='zn30';const lab=()=>`<span class="hic z7hic">${art('🏷️')}</span><span class="htx"><b>注音名牌：${V2.zn30off?'關':'開'}</b><small>房間、收藏櫃、小超市的東西旁邊出現國字和注音（只用學過的注音）</small></span><i>›</i>`;b.innerHTML=lab();
  const ref=$('.hrow[data-k="s10parent"]',card)||$('.hrow[data-k="guide"]',card)||$('.hrow',card);ref?ref.after(b):card.appendChild(b);
  b.onclick=()=>{V2.zn30off=!V2.zn30off;try{save2()}catch(e){}try{sfx('pop')}catch(e){}b.innerHTML=lab()}}catch(e){console.log('zn30 hub',e)}return r}}
window.__ZN30={W,learned,canShow,showTag};
const st=document.createElement('style');st.id='n30c-css';st.textContent=`
.zn30tag{position:absolute;z-index:60;display:flex;gap:6px;background:#FFFDF4;border-radius:14px;padding:6px 10px 6px 12px;box-shadow:0 4px 0 #E8C878,0 6px 16px rgba(40,20,90,.25);pointer-events:none;animation:zn30in .25s ease-out both}
.zn30tag:before{content:'';position:absolute;left:-6px;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:#FF8FB8}
.zn30tag.out{opacity:0;transition:opacity .35s}
.zn30c{display:flex;align-items:center;gap:2px}.zn30c b{font-size:clamp(30px,4.2vw,42px);font-weight:400;color:#3A2A6A;line-height:1}
.zn30zy{display:flex;flex-direction:column;line-height:1.02;font-size:clamp(14px,1.7vw,18px);color:#7A3AB0;font-family:"Huninn",var(--cjk)}.zn30zy i{font-style:normal;position:relative}.zn30zy em{position:absolute;right:-.7em;top:-.1em;font-style:normal;font-size:.9em}
.zn30tag.zn30in{position:static;display:inline-flex;margin:6px auto 0;box-shadow:0 3px 0 #E8C878;animation:none}.zn30tag.zn30in:before{display:none}.zn30tag.mini{position:absolute;right:-6px;top:-10px;padding:2px 6px;border-radius:10px;transform:scale(1);z-index:3;pointer-events:none}.zn30tag.mini .zn30c b{font-size:clamp(18px,2.4vw,24px)}.zn30tag.mini .zn30zy{font-size:clamp(14px,1.4vw,15px)}.citem{position:relative}.zn30zy i.lt{text-align:center;line-height:.6}
#zn30cash{position:absolute;left:1.5%;top:4%;z-index:4;display:flex;flex-direction:column;gap:6px;pointer-events:none}
#zn30cash .zn30row{display:flex;align-items:center;gap:4px;background:#FFFDF4;border-radius:14px;padding:4px 10px 4px 4px;box-shadow:0 3px 0 #E8C878,0 5px 12px rgba(40,20,90,.2);animation:zn30pop .45s cubic-bezier(.3,1.5,.5,1) both,zn30bob 3.2s ease-in-out infinite;animation-delay:calc(var(--i)*.18s),calc(.6s + var(--i)*.4s)}
#zn30cash .zn30ra{width:clamp(30px,3.6vw,40px);height:clamp(30px,3.6vw,40px);display:grid;place-items:center}#zn30cash .zn30ra svg,#zn30cash .zn30ra img{width:100%;height:100%}
#zn30cash .zn30cs{margin:0;padding:0;box-shadow:none;background:none}#zn30cash .zn30cs .zn30c b{font-size:clamp(20px,2.6vw,28px)}#zn30cash .zn30cs .zn30zy{font-size:clamp(14px,1.4vw,16px)}
@keyframes zn30pop{from{opacity:0;transform:scale(.6) translateX(-12px)}to{opacity:1;transform:none}}@keyframes zn30bob{0%,100%{transform:none}50%{transform:translateY(-3px)}}
body.lite #zn30cash .zn30row{animation:none}@media (prefers-reduced-motion:reduce){#zn30cash .zn30row{animation:none}}
@keyframes zn30in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.zn30tag{animation:none}}body.lite .zn30tag{animation:none}`;document.head.appendChild(st);
}catch(e){console.log('n30c',e)}
}).toString()+')()')})();
