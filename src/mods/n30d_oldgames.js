/* ================= 3.0 舊遊戲新東西（n30d_oldgames.js）—— 2026-12-08 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 挖化石（fossil26）：挖完一局，有時候土裡還藏著一顆「完整的恐龍蛋」：點三片蛋殼拼回去 → 蛋輕輕晃一晃、裂開一點點 →「又睡著了，還不會孵出來喔！」
 *   → 放進收藏櫃（KEEP29 cat 'fossil'，id egg30_star／egg30_dot／egg30_stripe，三種花紋，沒有的先出）。
 *   出現機會：還沒拿到蛋時每局一半，拿到以後每三局一次左右（每局隨機）。沒有輸、不扣分；不點也可以直接按「再挖一次」（蛋會留著下次再出）。
 * 王子舞會（dance）：跳舞的段落快快、慢慢輪流（patches/9za_a30.py 加節拍掛勾 window.__DN30.ms），右上角出現「快快跳！」「慢慢跳～」，舞步動畫跟著變快變慢（lite／減少動態不改動畫速度）。
 * 星光舞台（idolstage）：開始選單多一排「點一首歌」：星光小步舞曲（原本的）、跳跳糖（快）、月光搖籃曲（慢），和弦、鼓點、多一聲旋律都不一樣（全部原創；patches/9za_a30.py 加掛勾 window.IST30）。
 * 腳踏車小路新事件（小鴨過馬路、球滾到路邊按鈴請大人撿）在 mods/m8sfz_a30bike.js（要排在 m8sg_bike8.js 前面，才掛得進騎車流程；不改 m8sg 的檔）。
 * 台詞：lines/OG30_old.tsv（OG30_ 前綴）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const T={found:'咦？土裡還有一顆完整的恐龍蛋！',fix:'點一點蛋殼，把蛋拼回去！',wob:'蛋在晃耶！',crack:'蛋裂開一點點……',sleep:'又睡著了，還不會孵出來喔！',keep:'恐龍蛋放進收藏櫃了！',
 n_star:'完整的恐龍蛋（星星花紋）',n_dot:'完整的恐龍蛋（圓點花紋）',n_stripe:'完整的恐龍蛋（條紋）'};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const sayR=p=>{try{return say(p.filter(Boolean))}catch(e){return Promise.resolve()}};
let gid=0;const uid=()=>'og30'+(++gid).toString(36)+Math.random().toString(36).slice(2,5);
const KINDS=[['star','#9FE0C8','#5DB8A0'],['dot','#FFD8A8','#F0A860'],['stripe','#D8C8FF','#9A7AE8']];
const pat=(k,c)=>k==='star'?[[34,40],[62,52],[44,72],[66,30]].map(([x,y])=>`<path d="M${x} ${y-6} L${x+2} ${y-2} L${x+6} ${y-2} L${x+3} ${y+1} L${x+4} ${y+5} L${x} ${y+3} L${x-4} ${y+5} L${x-3} ${y+1} L${x-6} ${y-2} L${x-2} ${y-2}Z" fill="${c}" opacity=".8"/>`).join('')
 :k==='dot'?[[36,36,5],[60,44,6],[42,62,7],[64,70,5],[50,26,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".75"/>`).join('')
 :[34,48,62].map(y=>`<path d="M${28+(y-34)*.1} ${y} Q50 ${y+6} ${72-(y-34)*.1} ${y}" stroke="${c}" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>`).join('');
// 蛋：完整版（crack＝裂縫）或三片之一（part 0 上、1 左下、2 右下）
function eggSVG(k,o={}){const K=KINDS.find(x=>x[0]===k)||KINDS[0];const g=uid(),cp=uid();
 const body=`<path d="M50 8 C72 8 84 40 84 60 C84 82 68 94 50 94 C32 94 16 82 16 60 C16 40 28 8 50 8Z" fill="url(#${g})"/>`;
 const clip=o.part==null?'':o.part===0?`<clipPath id="${cp}"><path d="M0 0 H100 V44 L80 50 L64 42 L50 52 L36 42 L20 50 L0 44Z"/></clipPath>`:o.part===1?`<clipPath id="${cp}"><path d="M0 44 L20 50 L36 42 L50 52 L50 100 L0 100Z"/></clipPath>`:`<clipPath id="${cp}"><path d="M50 52 L64 42 L80 50 L100 44 V100 L50 100Z"/></clipPath>`;
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${g}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="${K[1]}"/><stop offset="1" stop-color="${K[2]}"/></radialGradient>${clip}</defs>
  ${o.part==null?'<ellipse cx="50" cy="96" rx="28" ry="4" fill="#000" opacity=".12"/>':''}<g ${o.part!=null?`clip-path="url(#${cp})"`:''}>${body}${pat(k,'#FFFFFF')}<ellipse cx="38" cy="30" rx="7" ry="12" fill="#fff" opacity=".45" transform="rotate(-20 38 30)"/></g>
  ${o.crack?`<path class="og30ck" d="M58 30 L52 38 L58 44 L50 52" stroke="#7A5A3A" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:''}</svg>`}
window.OG30={eggSVG};
const has=k=>{try{return !!(window.KEEP29&&KEEP29.has&&KEEP29.has('fossil','egg30_'+k))}catch(e){return false}};
const want=()=>{const miss=KINDS.map(x=>x[0]).filter(k=>!has(k));return miss.length?pick(miss):pick(KINDS.map(x=>x[0]))};
const chance=()=>{try{V2.og30=V2.og30||{n:0};V2.og30.n=(V2.og30.n||0)+1;const anyEgg=KINDS.some(x=>has(x[0]));return anyEgg?Math.random()<.34:Math.random()<.5}catch(e){return false}};
function eggEvent(card){if(!card||card.querySelector('.og30egg'))return;const k=want();const calm=RM();
 const box=document.createElement('div');box.className='og30egg';
 box.innerHTML=`<div class="og30t">${T.found}</div><div class="og30stage"><span class="og30slot">${eggSVG(k,{part:0}).replace('<svg ','<svg class="og30ghost" ')}</span>${[0,1,2].map(i=>`<button class="og30pc p${i}" data-i="${i}" aria-label="蛋殼">${eggSVG(k,{part:i})}</button>`).join('')}</div>`;
 const row=card.querySelector('.row')||card.lastElementChild;card.insertBefore(box,row);
 sayR([T.found,{pause:250},T.fix]);let left=3;
 box.querySelectorAll('.og30pc').forEach(b=>b.onclick=()=>{if(b.classList.contains('in'))return;b.classList.add('in');try{sfx('pop')}catch(e){}left--;
  if(!left)setTimeout(()=>{const st=box.querySelector('.og30stage');st.innerHTML=`<span class="og30whole${calm?'':' wob'}">${eggSVG(k)}</span>`;sayR([T.wob]);
   setTimeout(()=>{st.innerHTML=`<span class="og30whole${calm?'':' wob2'}">${eggSVG(k,{crack:1})}</span>`;try{sfx('ding22')}catch(e){}sayR([T.crack]).then(()=>sayR([T.sleep]));
    setTimeout(()=>{let r='';try{r=window.KEEP29&&KEEP29.add('fossil','egg30_'+k,{name:T['n_'+k],svg:eggSVG(k)})}catch(e){}
     box.querySelector('.og30t').textContent=T.keep;const tag=document.createElement('div');tag.className='og30got';tag.textContent=(r==='new'?'收藏櫃新收藏：':'收藏櫃：')+T['n_'+k];box.appendChild(tag)},calm?600:3200)},calm?300:1800)},350)})}
window.OG30.eggEvent=eggEvent;
// 挖化石結束卡出現（有「再挖一次」）時，有機會出現蛋
let wt=0;
function watch(){clearInterval(wt);let done=0;wt=setInterval(()=>{try{if(S.screen!=='fossil26'){clearInterval(wt);return}if(done)return;
  const b=[...document.querySelectorAll('#screen button, .overlay button')].find(x=>/^\s*再挖一次/.test(x.textContent||'')&&x.offsetParent);if(!b)return;done=1;
  const card=b.closest('.card')||b.parentElement&&b.parentElement.parentElement;if(window.__og30force||chance())setTimeout(()=>eggEvent(card),900);
  b.addEventListener('click',()=>{setTimeout(watch,500)},{once:true})}catch(e){}},500)}
if(SCREENS.fossil26){const _f=SCREENS.fossil26;SCREENS.fossil26=function(){const r=_f.apply(this,arguments);try{watch()}catch(e){console.log('og30',e)}return r}}
/* ---------- 王子舞會「換節奏」：跳舞的段落快快、慢慢輪流（每兩段換一次），畫面上出現「快快跳！」「慢慢跳～」小牌子，舞步動畫跟著變快變慢 ---------- */
const DN={seg:-1,last:0,mode:'mid',order:null};
const setRate=r=>{try{const p=document.getElementById('dpair');if(!p||RM())return;p.getAnimations({subtree:true}).forEach(a=>{try{a.playbackRate=r}catch(e){}})}catch(e){}};
function badge(mode){try{const host=document.querySelector('.dball');if(!host)return;let b=host.querySelector('.dn30b');if(!b){b=document.createElement('div');b.className='dn30b';host.appendChild(b)}
 b.className='dn30b '+mode;b.innerHTML=mode==='fast'?'<i>♪♪</i>快快跳！':'<i>♪</i>慢慢跳～';b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');try{tone(mode==='fast'?880:520,0,.12,'triangle',.06);tone(mode==='fast'?1175:660,.1,.14,'triangle',.05)}catch(e){}}catch(e){}}
window.__DN30={ms(b){try{if(S.screen!=='dance')return 430;const now=Date.now();if(now-DN.last>650){DN.seg++;if(!DN.order)DN.order=Math.random()<.5?['fast','slow']:['slow','fast'];
   const m=DN.seg<1?'mid':DN.order[Math.floor((DN.seg-1)/2)%2];if(m!==DN.mode){DN.mode=m;if(m!=='mid')badge(m);setRate(m==='fast'?1.35:m==='slow'?.75:1)}}
  DN.last=now;return DN.mode==='fast'?340:DN.mode==='slow'?600:430}catch(e){return 430}}};
if(SCREENS.dance){const _d=SCREENS.dance;SCREENS.dance=function(){DN.seg=-1;DN.last=0;DN.mode='mid';DN.order=null;return _d.apply(this,arguments)}}
/* ---------- 星光舞台「點歌」：開始選單多一排，三首原創節拍選一首（快慢、和弦、鼓點不一樣；patches/9za_a30.py 的 window.IST30 掛勾） ---------- */
const SONGS={star:{name:'星光小步舞曲',bpm:104,pic:'⭐',ROOT:null,kick:null,extra:null},
 candy:{name:'跳跳糖',bpm:118,pic:'🍬',ROOT:[[41,45,48],[43,47,50],[45,48,52],[48,52,55]],kick:(s,bar)=>s%4===0,
  extra:(s,bar,t,osc,mf,ch)=>{const M=[0,2,1,2,0,1,2,1];if(s%2===0&&s!==14){const m=ch[M[(s/2+bar)%8]]+24;osc('square',mf(m),t,.09,.018)}}},
 moon:{name:'月光搖籃曲',bpm:92,pic:'🌙',ROOT:[[48,52,55],[43,47,50],[45,48,52],[41,45,48]],kick:(s,bar)=>s===0||(s===8&&bar%2===1),
  extra:(s,bar,t,osc,mf,ch)=>{if(s===0||s===8)osc('sine',mf(ch[s===0?2:1]+24),t,.9,.03);if(s===4||s===12)osc('triangle',mf(ch[0]+12),t,.5,.02)}}};
const IST30=window.IST30={song:'star',ROOT:null,kick:null,extra:null,SONGS};
function applySong(k){const g=SONGS[k]||SONGS.star;IST30.song=SONGS[k]?k:'star';IST30.ROOT=g.ROOT;IST30.kick=g.kick;IST30.extra=g.extra;
 try{if(typeof IST!=='undefined'){IST.BPM=g.bpm;IST.beat=60/IST.BPM;IST.bar=IST.beat*4}}catch(e){}}
function songRow(){try{const mc=document.querySelector('#gc9menu .gc9mc');if(!mc||mc.querySelector('.og30songs'))return;
 const row=document.createElement('div');row.className='og30songs';
 row.innerHTML=`<div class="og30sl">點一首歌</div><div class="gc9row n3">${Object.entries(SONGS).map(([k,g])=>`<button class="ch5opt gc9opt og30so${k===IST30.song?' sel':''}" data-s="${k}" aria-label="${g.name}"><span class="gc9pic og30sp">${art(g.pic)}<i class="og30nt">♪</i></span><b>${g.name.replace(/^(星光|月光)/,'$1<wbr>')}</b></button>`).join('')}</div>`;
 const goB=mc.querySelector('#gc9go');mc.insertBefore(row,goB);
 const bs=[...row.querySelectorAll('.og30so')];bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.classList.toggle('sel',x===b));IST30.song=b.dataset.s;try{sfx('pop')}catch(e){}try{hush()}catch(e){}
  try{const a=audio();if(a&&S.sound){const g=SONGS[b.dataset.s];const sp=60/g.bpm;[0,1,2,3].forEach(i=>{const o=a.createOscillator(),v=a.createGain();o.type='sine';o.frequency.value=i%2?147:98;v.gain.setValueAtTime(.18,a.currentTime+i*sp);v.gain.exponentialRampToValueAtTime(.001,a.currentTime+i*sp+.2);o.connect(v).connect(a.destination);o.start(a.currentTime+i*sp);o.stop(a.currentTime+i*sp+.25)})}}catch(e){}
  try{say([SONGS[b.dataset.s].name])}catch(e){}})}catch(e){console.log('og30 song',e)}}
if(SCREENS.idolstage){const _is=SCREENS.idolstage;SCREENS.idolstage=function(){const G=window.GC29;const starting=!!(G&&G.goIS)||!G;if(starting)applySong(IST30.song);else applySong('star');
 const r=_is.apply(this,arguments);try{if(!starting)setTimeout(songRow,0)}catch(e){}return r}}

const st=document.createElement('style');st.id='n30d-css';st.textContent=`
.og30egg{display:flex;flex-direction:column;align-items:center;gap:6px;margin:6px auto;background:rgba(255,253,244,.95);border-radius:18px;padding:8px 14px;max-width:420px}
.og30t{font-size:clamp(16px,2.2vw,20px);color:#5A3A1A}.og30got{font-size:15px;color:#7A5CE0;background:#F0E8FF;border-radius:999px;padding:3px 12px}
.og30stage{position:relative;width:150px;height:150px}
.og30slot{position:absolute;inset:0}.og30slot svg{width:100%;height:100%;opacity:.18}
.og30pc{position:absolute;width:150px;height:150px;border:none;background:none;padding:0;cursor:pointer;transition:transform .45s ease-out}
.og30pc svg{width:100%;height:100%;filter:drop-shadow(0 3px 4px rgba(90,60,20,.3))}
.og30pc.p0{transform:translate(-90px,-24px) rotate(-14deg)}.og30pc.p1{transform:translate(-70px,34px) rotate(10deg)}.og30pc.p2{transform:translate(84px,18px) rotate(16deg)}
.og30pc.in{transform:none;cursor:default}
.og30whole{display:block;width:150px;height:150px;transform-origin:50% 90%}.og30whole svg{width:100%;height:100%}
.og30whole.wob{animation:og30w 1s ease-in-out 2}.og30whole.wob2{animation:og30w .6s ease-in-out 1}
.og30ck{stroke-dasharray:40;stroke-dashoffset:40;animation:og30c .8s ease-out forwards}
@keyframes og30w{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}@keyframes og30c{to{stroke-dashoffset:0}}
@media (max-width:600px){.og30pc.p0{transform:translate(-60px,-20px) rotate(-14deg)}.og30pc.p1{transform:translate(-50px,30px) rotate(10deg)}.og30pc.p2{transform:translate(60px,14px) rotate(16deg)}}
.dn30b{position:absolute;right:12px;top:64px;z-index:6;background:linear-gradient(180deg,#FFF3B0,#FFD24D);color:#6A3A00;border-radius:999px;padding:6px 14px;font-size:clamp(16px,2.2vw,22px);box-shadow:0 4px 0 #D89A20;pointer-events:none}.dn30b.slow{background:linear-gradient(180deg,#D8ECFF,#9FD0FF);color:#1A3A7A;box-shadow:0 4px 0 #5A8AD0}.dn30b i{font-style:normal;margin-right:4px}.dn30b.pop{animation:dn30p .5s ease-out}@keyframes dn30p{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
.og30songs{margin:6px 0 8px}.og30sl{color:#FFE27A;font-size:clamp(16px,2vw,20px);margin-bottom:4px}.og30sp{position:relative;display:flex!important;align-items:center;justify-content:center;height:clamp(54px,9vh,84px)!important;aspect-ratio:auto!important}.og30sp svg{height:100%!important;width:auto!important;max-width:100%}.og30songs .gc9opt{padding-top:6px;padding-bottom:6px}
@media (max-width:600px){.og30songs .gc9opt b{font-size:14px;letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere}.og30songs .gc9opt{padding-left:2px;padding-right:2px}}.og30nt{position:absolute;right:8%;top:6%;font-style:normal;color:#FF8FB8;font-size:22px;animation:og30n 1.2s ease-in-out infinite}@keyframes og30n{50%{transform:translateY(-5px)}}
@media (prefers-reduced-motion:reduce){.og30nt{animation:none}.og30whole{animation:none!important}.dn30b.pop{animation:none}.og30ck{animation:none;stroke-dashoffset:0}.og30pc{transition:none}}
body.lite .og30whole,body.lite .og30nt{animation:none!important}body.lite .og30ck{animation:none;stroke-dashoffset:0}`;document.head.appendChild(st);
}catch(e){console.log('n30d',e)}
}).toString()+')()')})();
