/* ================= 2.6 浴室新流程、小小廚師新點心、地球儀國旗、去看看小修（n26g_game.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 由 qa/v26/game26/src/assemble.py 組出來（原始碼 src/game_src.js、國旗 src/flags26.js），不要直接改這個檔。
 * 1. 浴室（m9zr_bath24 的畫面 bath24）開始卡多兩個：
 *    「洗手」照疾管署、衛福部「濕、搓、沖、捧、擦」五步驟；搓手照「內、外、夾、弓、大、立、完」七字訣，至少搓 20 秒（不倒數，七個部位一個一個亮）。
 *    「睡前準備」換睡衣 → 刷牙（可以直接去玩原本的刷牙）→ 上廁所（沖水、洗手）→ 整理玩具或書包 → 跟家人說晚安。
 *    主角只露頭和肩膀（鏡子裡的頭、睡衣半身像），手是從畫面下面伸出來的兩隻小手。不改 m9zr：包 SCREENS.bath24、用 __BT24.art 的圖。
 * 2. 小小廚師（chef5）「做什麼」多三樣：水果剉冰（點配料）、手捏飯糰、生日蛋糕裝飾。不用刀、不用火、不放蠟燭；在同一個畫面玩（包 SCREENS.chef5）。
 * 3. 地球儀（globe8）點國家跳出的小卡：名字旁邊加國旗（38 國含台灣，照各國官方比例）。看 #gl8card 的變化補上，不改 m8_globe。
 * 4. 「今天的小客人」送禮「去看看」帶到房間時，「房間有新東西！」那張卡移到不擋擺飾架發亮的位置。
 * 新台詞 lines/G26.tsv（G26_），沒錄音前只出字幕（say 不走裝置語音）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
/*LINES*/
let UID=0;const uid=p=>(p||'g6')+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const f1=v=>Math.round(v*10)/10;
const mx=(a,b,t)=>{try{return mix(a,b,t)}catch(e){return a}};
const lg=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
const rg=(id,stops,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`;
const st5=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+f1(cx+r*Math.cos(a))+' '+f1(cy+r*Math.sin(a))}return d+'Z'};
const spk=(x,y,r,c='#FFFFFF',cls='')=>`<path${cls?` class="${cls}"`:''} d="M${x} ${f1(y-r)} Q${f1(x+r*.18)} ${f1(y-r*.18)} ${f1(x+r)} ${y} Q${f1(x+r*.18)} ${f1(y+r*.18)} ${x} ${f1(y+r)} Q${f1(x-r*.18)} ${f1(y+r*.18)} ${f1(x-r)} ${y} Q${f1(x-r*.18)} ${f1(y-r*.18)} ${x} ${f1(y-r)}Z" fill="${c}"/>`;
const snd=k=>{try{sfx(k)}catch(e){}};
const sv2=()=>{try{save2()}catch(e){}};
const RM=()=>{try{return !!reduced||!!S.lite||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const shuffle2=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const SAYK=k=>T26[k]||(window.__P5&&__P5.T&&__P5.T[k])||'';
// 一句台詞＝一個錄音單位；兩句之間停 300ms
const say26=(...keys)=>{try{const a=[];keys.filter(Boolean).forEach(k=>{const t=SAYK(k);if(!t)return;if(a.length)a.push({pause:300});a.push(t)});if(!a.length)return Promise.resolve();try{hush()}catch(e){}return Promise.resolve(say(a)).catch(()=>{})}catch(e){return Promise.resolve()}};
const ART=()=>(window.__BT24&&__BT24.art)||null;
const heroLook=()=>{try{return ART().heroLook()}catch(e){return {boy:window.HERO==='prince',hair:'#8A5238',skin:'#FFE4D4'}}};
// ICONART 圖示（整張 <svg viewBox="0 0 64 64">）放進場景
const icoAt=(k,x,y,w)=>{try{let s=ICONART[k];if(!s||typeof s!=='string')return '';s=s.trim();if(!/^<svg/.test(s))return '';return s.replace(/^<svg/,`<svg x="${f1(x-w/2)}" y="${f1(y-w/2)}" width="${w}" height="${w}"`)}catch(e){return ''}};

/* ======================================================================
 * 1. 浴室：洗手、睡前準備
 * ====================================================================== */
// 兩隻小手（從畫面下面伸上來，手心朝前）。o: wet, foam(0~1), clean, cup(捧水), y 偏移
function kidHand(u,sk,flip){const sd=mx(sk,'#E89A80',.3);const F=[[-21,-70,10,36,-13],[-11,-80,11,44,-4.5],[0,-79,11,43,4.5],[11,-68,10,32,13]];
 const fing=F.map(([x,y,w,h,r])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w/2}" transform="rotate(${r} ${x+w/2} -40)" fill="url(#${u}k)"/>`).join('');
 return `<g transform="scale(${flip?-1:1} 1)">${fing}<path d="M-22 -46 Q-25 -20 -17 -6 Q-8 4 0 4 Q8 4 17 -6 Q25 -20 22 -46 Q0 -54 -22 -46Z" fill="url(#${u}k)"/><rect x="-6" y="-34" width="12" height="32" rx="6" transform="translate(18 -14) rotate(46)" fill="url(#${u}k)"/>
  ${F.map(([x,y,w,h,r])=>`<ellipse cx="${x+w*.6}" cy="${y+6}" rx="2.4" ry="3.8" fill="#FFFFFF" opacity=".5" transform="rotate(${r} ${x+w/2} -40)"/>`).join('')}<path d="M-12 -24 Q0 -18 12 -24" stroke="${sd}" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"/></g>`}
function hands(o={}){const u=uid('kh');const L=heroLook();const sk=L.skin||'#FFE4D4';const sl=o.sleeve||(L.boy?'#7FB8FF':'#FFB3D1');
 let d=`<defs>${lg(u+'k',[[0,mx(sk,'#FFFFFF',.25)],[1,mx(sk,'#F2C6BC',.5)]])}${lg(u+'s',[[0,mx(sl,'#FFFFFF',.3)],[1,sl]])}${rg(u+'b',[[0,'#FFFFFF'],[.7,'#F4FAFF'],[1,'#D8ECFF']],.42,.38,.62)}${lg(u+'w',[[0,'#CFF0FF',.9],[1,'#7CC8FF',.9]])}</defs>`;
 if(o.cup){// 兩手合起來捧水
  d+=`<path d="M-70 60 Q-74 0 -40 -16 Q0 -30 40 -16 Q74 0 70 60Z" fill="url(#${u}s)"/><path d="M-66 -8 Q-70 -44 -40 -54 Q0 -62 40 -54 Q70 -44 66 -8 Q60 18 0 22 Q-60 18 -66 -8Z" fill="url(#${u}k)"/>
   ${o.water?`<ellipse cx="0" cy="-36" rx="50" ry="13" fill="url(#${u}w)"/><path d="M-30 -40 Q-10 -46 10 -42" stroke="#FFFFFF" stroke-width="3" opacity=".8" fill="none" stroke-linecap="round"/>`:''}
   <path d="M-50 -46 Q-60 -26 -52 -8 M50 -46 Q60 -26 52 -8" stroke="#FFFFFF" stroke-width="3" opacity=".4" fill="none" stroke-linecap="round"/><path d="M0 -50 V12" stroke="${mx(sk,'#E89A80',.3)}" stroke-width="2" opacity=".4"/>`;
  return d}
 [[-46,-10,1],[46,10,0]].forEach(([x,r,fl])=>{d+=`<g transform="translate(${x} 0) rotate(${r})"><path d="M-26 0 H26 L30 90 H-30Z" fill="url(#${u}s)"/><path d="M-24 10 H24" stroke="#FFFFFF" stroke-width="4" opacity=".55"/>${kidHand(u,sk,fl)}</g>`});
 if(o.wet)d+=[[-60,-60],[-34,-84],[40,-80],[62,-50],[-8,-40],[20,-30]].map(([x,y],i)=>`<path class="g26drip" style="--dl:${i*.25}s" d="M${x} ${y-6} Q${x+4} ${y} ${x} ${y+4} Q${x-4} ${y} ${x} ${y-6}Z" fill="#8FD0FF"/>`).join('');
 if(o.foam>0){const n=Math.round(4+o.foam*16);const P=[[-46,-40,14],[46,-40,14],[-30,-60,11],[30,-62,11],[-56,-70,10],[56,-70,10],[-44,-20,12],[44,-22,12],[-20,-36,10],[20,-36,10],[-52,-92,8],[52,-92,8],[-36,-84,9],[36,-84,9],[0,-30,9],[-64,-30,8],[64,-30,8],[-10,-60,8],[10,-56,8],[-30,-100,7]];
  P.slice(0,n).forEach(([x,y,r])=>{d+=`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${u}b)"/><circle cx="${f1(x-r*.35)}" cy="${f1(y-r*.4)}" r="${f1(r*.28)}" fill="#FFFFFF"/>`})}
 if(o.clean)d+=spk(-64,-96,9,'#FFE27A','g26tw')+spk(66,-84,8,'#FFFFFF','g26tw')+spk(0,-70,7,'#FFE27A','g26tw');
 return d}
// 洗手台場景：鏡子裡的頭（只有頭）＋水龍頭＋肥皂＋毛巾＋兩隻手
const SINK={knob:{x:236,y:204},spout:{x:272,y:206},soap:{x:394,y:206},towel:{x:452,y:150},hands:{x:262,y:350}};
function soapPump(u,press){return `<g><defs>${lg(u+'sp',[[0,'#D8F4FF'],[1,'#8FD0F0']])}</defs><rect x="-18" y="-6" width="36" height="34" rx="10" fill="url(#${u}sp)"/><rect x="-14" y="2" width="28" height="22" rx="7" fill="#FFFFFF" opacity=".35"/><text x="0" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#3A8AC0">皂</text>
 <rect x="-5" y="${press?-14:-20}" width="10" height="14" rx="3" fill="#B8C4DC"/><path d="M-3 ${press?-14:-20} H20 V${press?-8:-14}" stroke="#B8C4DC" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-12 0 Q-14 10 -10 20" stroke="#FFFFFF" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/></g>`}
function towelRing(u,c,hide){return `<g><circle cx="0" cy="-26" r="16" fill="none" stroke="#C4D0E6" stroke-width="5"/><rect x="-4" y="-48" width="8" height="10" rx="3" fill="#C4D0E6"/>${hide?'':`<g transform="translate(0 6) scale(.9)">${(ART()&&ART().towel)?ART().towel(u,c):''}</g>`}</g>`}
function water(on,cup){if(!on)return '';const x=SINK.spout.x;return `<g class="g26water"><path d="M${x-5} 206 Q${x-7} 236 ${x-5} ${cup?262:300} H${x+5} Q${x+7} 236 ${x+5} 206Z" fill="#9FDBFF" opacity=".85"/><path d="M${x-1} 210 V${cup?256:292}" stroke="#FFFFFF" stroke-width="2" opacity=".8"/></g>`}
function sceneWash(o={}){const A=ART();if(!A)return '';const u=uid('gw');
 let d=A.sceneSink({eyes:o.eyes||'open',mouth:o.mouth||'smile'});
 d+=`<g class="g26knob${o.glowKnob?' g26pulse':''}" transform="translate(${SINK.knob.x} ${SINK.knob.y})"><circle r="${o.waterOn?13:11}" fill="${o.waterOn?'#9FDBFF':'#C4D0E6'}"/><circle r="4" fill="#FFFFFF"/></g>`;
 d+=`<g class="g26soap${o.glowSoap?' g26pulse':''}" transform="translate(${SINK.soap.x} ${SINK.soap.y})">${soapPump(u,o.press)}</g>`;
 d+=`<g class="g26towel${o.glowTowel?' g26pulse':''}" transform="translate(${SINK.towel.x} ${SINK.towel.y})">${towelRing(u,o.towelC||'#AEE8FF',o.towelOut)}</g>`;
 d+=water(o.waterOn,o.cup);
 if(o.splash)d+=`<g class="g26splash">${[[226,190],[246,184],[230,214],[256,196]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${4+i%2*2}" fill="#9FDBFF" opacity=".9"/>`).join('')}${spk(250,176,9,'#FFFFFF','g26tw')}</g>`;
 const H=SINK.hands;d+=`<g class="g26hands" transform="translate(${H.x} ${H.y+(o.up||0)}) scale(1.32)">${hands(o)}</g>`;
 return d}
// 睡前：臥室（牆色照她房間的牆）
function bedroomBG(u,o={}){let wall='#FFD6E8',dot='#FFB3D9',bedc=['#FFB3D9','#FFFFFF'];try{const w=roomGet('wall');const W={pink:['#FFD6E8','#FFB3D9'],blue:['#BFD8FF','#FFF6D0'],mint:['#CFF5E6','#A8E8CF'],purple:['#D9C8FF','#B99CFF']}[w];if(W){wall=W[0];dot=W[1]}const b=roomGet('bed');bedc={basic:['#FFB3D9','#FFFFFF'],canopy:['#C9A8FF','#FFF0F8'],star:['#3A3A9A','#FFE27A']}[b]||bedc}catch(e){}
 let d=`<defs>${lg(u+'wl',[[0,mx(wall,'#FFFFFF',.2)],[1,wall]])}${lg(u+'sky',[[0,'#2A2F7A'],[1,'#5A5AB0']])}</defs><rect width="500" height="400" fill="url(#${u}wl)"/>`;
 for(let i=0;i<26;i++)d+=`<circle cx="${(i*83)%500}" cy="${(i*47)%280}" r="4" fill="${dot}" opacity=".7"/>`;
 d+=`<rect y="300" width="500" height="100" fill="#D8AE80"/><rect y="300" width="500" height="6" fill="#B88A5A"/>`;
 d+=`<g transform="translate(330 46)"><rect x="-6" y="-6" width="142" height="112" rx="16" fill="#FFFFFF"/><rect width="130" height="100" rx="12" fill="url(#${u}sky)"/><circle cx="96" cy="30" r="14" fill="#FFF3C4"/><circle cx="102" cy="26" r="12" fill="url(#${u}sky)"/><path d="${st5(30,28,5)}" fill="#FFF4C8"/><path d="${st5(52,70,4)}" fill="#FFF4C8"/><path d="${st5(110,78,3.4)}" fill="#FFF4C8"/><path d="M65 0V100M0 50H130" stroke="#FFFFFF" stroke-width="5"/></g>`;
 if(o.bed!==false)d+=`<g><rect x="20" y="214" width="190" height="86" rx="14" fill="${bedc[0]}"/><rect x="30" y="200" width="66" height="34" rx="15" fill="${bedc[1]}"/><path d="M90 230 Q150 214 206 226 V290 H90Z" fill="${mx(bedc[0],'#FFFFFF',.4)}"/><rect x="18" y="186" width="16" height="124" rx="7" fill="#C99A6A"/><rect x="196" y="214" width="16" height="96" rx="7" fill="#C99A6A"/></g>`;
 return d}
// 玩具箱
function toyBox(u){return `<g><defs>${lg(u+'tb',[[0,'#FFC8DE'],[1,'#F08AB8']])}</defs><path d="M-70 -30 H70 L62 50 Q60 58 50 58 H-50 Q-60 58 -62 50Z" fill="url(#${u}tb)"/><rect x="-76" y="-40" width="152" height="16" rx="8" fill="#F590BE"/><path d="${st5(0,14,16)}" fill="#FFF4B8"/><path d="M-56 -20 Q-58 10 -52 40" stroke="#FFFFFF" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/></g>`}
function pencilCase(u){return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u+'pc',[[0,'#B3E0FF'],[1,'#5AA8E8']])}</defs><rect x="6" y="22" width="52" height="24" rx="12" fill="url(#${u}pc)"/><path d="M12 30 H52" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="3 3"/><rect x="48" y="26" width="6" height="8" rx="2" fill="#FFD24D"/><path d="M12 26 Q20 24 30 25" stroke="#FFFFFF" stroke-width="2" opacity=".7" fill="none" stroke-linecap="round"/></svg>`}
function bottle(u){return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u+'bo',[[0,'#C8F2D8'],[1,'#6FCF9A']])}</defs><rect x="22" y="8" width="20" height="9" rx="4" fill="#FF9FC8"/><rect x="20" y="16" width="24" height="42" rx="10" fill="url(#${u}bo)"/><rect x="20" y="30" width="24" height="12" fill="#FFFFFF" opacity=".55"/><path d="${st5(32,36,4)}" fill="#FFD24D"/><path d="M25 20 V52" stroke="#FFFFFF" stroke-width="2.4" opacity=".6" stroke-linecap="round"/></svg>`}
function toilet(u,flush){return `<g><defs>${lg(u+'tl',[[0,'#FFFFFF'],[1,'#E2EAF6']])}</defs><rect x="-50" y="-150" width="100" height="78" rx="14" fill="url(#${u}tl)"/><rect class="g26flush" x="22" y="-136" width="20" height="12" rx="6" fill="#B8C4DC"/>
 <path d="M-62 -66 H62 Q66 -10 30 4 L24 60 H-24 L-30 4 Q-66 -10 -62 -66Z" fill="url(#${u}tl)"/><ellipse cx="0" cy="-66" rx="64" ry="16" fill="#F4F8FF"/><ellipse cx="0" cy="-66" rx="50" ry="10" fill="${flush?'#9FDBFF':'#D8ECF8'}"/>${flush?`<path class="g26swirl" d="M-30 -66 Q0 -80 30 -66 Q0 -56 -20 -66" stroke="#FFFFFF" stroke-width="3" fill="none"/>`:''}<path d="M-48 -40 Q-44 -14 -24 -2" stroke="#FFFFFF" stroke-width="5" opacity=".7" fill="none" stroke-linecap="round"/></g>`}
function sceneToilet(o={}){const A=ART();const u=uid('gt');let d=bedroomBG(u,{bed:false}).replace(/url\(#([^)]+)wl\)/,`url(#$1wl)`);
 d=`<defs>${lg(u+'tw',[[0,'#E4F4FF'],[1,'#F4EEFF']])}</defs><rect width="500" height="400" fill="url(#${u}tw)"/>`+Array.from({length:7},(_,i)=>Array.from({length:9},(_,j)=>`<rect x="${j*58+4}" y="${i*46+4}" width="52" height="40" rx="8" fill="#FFFFFF" opacity=".45"/>`).join('')).join('')+`<rect y="320" width="500" height="80" fill="#C8E6F2"/><path d="M0 320 H500" stroke="#A8D4E6" stroke-width="3"/>`;
 d+=`<g transform="translate(180 300)">${toilet(u,o.flush)}</g>`;
 d+=`<g transform="translate(380 230)"><rect x="-60" y="0" width="120" height="16" rx="8" fill="#FFFFFF"/><path d="M-50 16 H50 V60 Q50 90 20 90 H-20 Q-50 90 -50 60Z" fill="#F4F8FF"/><ellipse cx="0" cy="8" rx="40" ry="6" fill="#D6E6F6"/><path d="M0 0 V-24 H16" stroke="#C4D0E6" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
 if(o.clean)d+=spk(380,170,12,'#FFE27A','g26tw')+spk(330,200,8,'#FFFFFF','g26tw');
 return d}

let BTOK=0;
const MODE26={wash:{n:'洗手',steps:['打開水沖濕','抹肥皂搓手','沖乾淨','捧水沖水龍頭','擦乾']},bed:{n:'睡前準備',steps:['換睡衣','刷牙','上廁所','整理','說晚安']}};
// 七字訣：內（手心）、外（手背）、夾（指縫）、弓（指背）、大（大拇指）、立（指尖）、完（手腕）
const RUB7=[['內','手心'],['外','手背'],['夾','指縫'],['弓','指背'],['大','大拇指'],['立','指尖'],['完','手腕']];
function b26(){let o=V2.bath26;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.bath26={};if(!o.n||typeof o.n!=='object')o.n={};return o}
function optIcon(k){const u=uid('oi');if(k==='wash')return `<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 54) scale(.34)">${hands({foam:.6})}</g></svg>`;
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u+'n',[[0,'#3A3A9A'],[1,'#6A6AC8']])}</defs><circle cx="32" cy="32" r="28" fill="url(#${u}n)"/><circle cx="40" cy="22" r="10" fill="#FFF3C4"/><circle cx="45" cy="18" r="9" fill="url(#${u}n)"/><path d="${st5(18,18,4)}" fill="#FFF4C8"/><path d="${st5(22,40,3)}" fill="#FFF4C8"/><path d="M12 50 Q22 40 32 46 Q42 40 52 50 Z" fill="#FFB3D9"/><rect x="10" y="48" width="44" height="10" rx="5" fill="#FFB3D9"/><circle cx="22" cy="46" r="6" fill="#FFFFFF"/></svg>`}

function hookBath(){const opts=document.getElementById('bt24opts');if(!opts||opts.querySelector('.g26o'))return;const my=++BTOK;
 const live=()=>my===BTOK&&S.screen==='bath24';
 opts.insertAdjacentHTML('beforeend',['wash','bed'].map(k=>`<button class="bt24opt g26o" type="button" data-k="${k}"><span class="bt24oi">${optIcon(k)}</span><b>${MODE26[k].n}</b></button>`).join(''));
 let mine=null;const pets=document.getElementById('bt24pets'),ex=document.getElementById('bt24extra');
 const pickMine=k=>{mine=k;opts.querySelectorAll('.bt24opt').forEach(x=>x.classList.toggle('sel',x.dataset.k===k));if(pets)pets.hidden=true;if(ex)ex.hidden=true};
 opts.querySelectorAll('.g26o').forEach(b=>b.onclick=()=>{snd('pop');pickMine(b.dataset.k);say26('o_'+b.dataset.k)});
 opts.querySelectorAll('.bt24opt:not(.g26o)').forEach(b=>b.addEventListener('click',()=>{mine=null}));
 if(MODE26[b26().last])pickMine(b26().last);
 const go=document.getElementById('bt24go');
 if(go)go.addEventListener('click',e=>{if(!mine)return;e.stopImmediatePropagation();e.preventDefault();snd('pop');b26().last=mine;sv2();startBath(mine,live)},true);
 // 原本的刷牙／洗澡被選時，清掉我記的「上次」
 opts.querySelectorAll('.bt24opt:not(.g26o)').forEach(b=>b.addEventListener('click',()=>{if(b26().last){delete b26().last;sv2()}}))}
if(SCREENS.bath24&&!SCREENS.bath24.__g26){const _b=SCREENS.bath24;SCREENS.bath24=function(){const r=_b.apply(this,arguments);try{hookBath()}catch(e){console.log('g26 bath hook',e)}return r};SCREENS.bath24.__g26=1}

function startBath(mode,live0){const calm=RM();const $i=id=>document.getElementById(id);const fromRoom=S.from==='room';
 const G={mode,si:0,wrong:0,h:null,tipK:''};window.__G26B=G;
 const live=()=>live0()&&window.__G26B===G;
 $i('bt24menu').style.display='none';['bt24top','bt24tipw','bt24stage','bt24tools'].forEach(id=>{const e=$i(id);if(e)e.hidden=false});
 const fit=()=>{try{dispatchEvent(new Event('resize'))}catch(e){}};
 const later=(fn,ms)=>setTimeout(()=>{if(live())fn()},calm?Math.min(ms,150):ms);
 function tip(k,noSay){G.tipK=k;$i('bt24tip').textContent=SAYK(k)||k;if(!noSay)say26(k)}
 // 喇叭：念我的那一句（原本的喇叭會念 m9zr 的 G.tipK，這裡先攔下來）
 const spkB=$i('bt24spk');if(spkB)spkB.addEventListener('click',e=>{if(!live())return;e.stopImmediatePropagation();if(G.tipK)say26(G.tipK)},true);
 function dots(){const st=MODE26[mode].steps;$i('bt24dots').innerHTML=st.map((t,i)=>`<i class="${i<G.si?'on':i===G.si?'now':''}"></i>`).join('');$i('bt24stn').textContent=G.si<st.length?`${G.si+1}. ${st[G.si]}`:'完成！'}
 function tools(html){const t=$i('bt24tools');t.innerHTML=html||'';t.classList.toggle('empty',!html);fit();requestAnimationFrame(fit);return t}
 const btn=(id,label,icon,cls='')=>`<button class="btn bt24act ${cls}" id="${id}" type="button">${icon?`<span class="bt24ai">${icon}</span>`:''}<span>${label}</span></button>`;
 function glowEl(el){if(!el)return;const c=(el instanceof SVGElement)?'g26pulse':'bt24glow';el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c)}
 function oops(k,glow){G.wrong=(G.wrong||0)+1;snd('wrong');tip(k);if(G.wrong>=2&&glow)glowEl(typeof glow==='function'?glow():glow)}
 let SVG=null,LB=null,LF=null;
 function stageSVG(){const h=$i('bt24stage');h.classList.remove('html');h.innerHTML=`<svg class="bt24svg" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g class="g26lb"></g><g class="g26lf"></g></svg>`;
  SVG=h.firstChild;LB=SVG.querySelector('.g26lb');LF=SVG.querySelector('.g26lf');bind();fit()}
 function htmlStage(html){const h=$i('bt24stage');h.classList.add('html');h.innerHTML=`<div class="bt24hs">${html}</div>`;SVG=null;fit();return h.firstChild}
 const base=s=>{if(!SVG)stageSVG();LB.innerHTML=s};
 function pt(e){const p=SVG.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=SVG.getScreenCTM();if(!m)return {x:0,y:0};const q=p.matrixTransform(m.inverse());return {x:q.x,y:q.y}}
 function bind(){let id=null;SVG.addEventListener('pointerdown',e=>{if(!live()||!G.h)return;const p=pt(e);if(G.h.down&&G.h.down(p)!==false){id=e.pointerId;try{SVG.setPointerCapture(id)}catch(_){}}});
  SVG.addEventListener('pointermove',e=>{if(id!==e.pointerId||!G.h)return;e.preventDefault();G.h.move&&G.h.move(pt(e))});
  const up=e=>{if(id!==e.pointerId)return;id=null;if(G.h&&G.h.up)G.h.up(pt(e))};SVG.addEventListener('pointerup',up);SVG.addEventListener('pointercancel',up)}
 function ring(x,y,p){if(!LF)return;let g=LF.querySelector('.g26ring');if(p==null){if(g)g.remove();return}
  if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','g26ring');g.innerHTML=`<circle r="22" fill="rgba(255,255,255,.88)"/><circle r="17" fill="none" stroke="#E8E0FF" stroke-width="7"/><circle class="a" r="17" fill="none" stroke="#FFC24D" stroke-width="7" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="0 200"/><path d="${st5(0,0,7)}" fill="#FFC24D"/>`;LF.appendChild(g)}
  g.setAttribute('transform',`translate(${f1(x)} ${f1(y)})`);g.querySelector('.a').setAttribute('stroke-dasharray',`${f1(106.8*Math.min(1,p))} 200`)}
 function sparkle(x,y,n=5){if(!LF)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=26+Math.random()*16;s+=spk(f1(x+Math.cos(a)*r),f1(y+Math.sin(a)*r),6+Math.random()*5,['#FFE27A','#FFFFFF','#FFB3D1','#9FDBFF'][i%4])}
  g.innerHTML=s;g.setAttribute('class','g26spk');LF.appendChild(g);setTimeout(()=>g.remove(),calm?400:1100)}
 function next(fn){if(!live())return;G.si++;G.wrong=0;G.h=null;dots();ring(0,0,null);fn()}
 // 按住不放就累積（手放到水下面）：o.zone(p)、o.sec、o.onHold(true/false)、o.add(dt)
 function holdZone(o){let held=false,raf=0,lt=0;const tick=n=>{if(!held||!live())return;const dt=Math.min(.1,(n-lt)/1000);lt=n;o.add(dt/(o.sec||2.4));raf=requestAnimationFrame(tick)};
  G.h={down(p){if(!o.zone(p))return false;held=true;lt=performance.now();o.onHold&&o.onHold(true);raf=requestAnimationFrame(tick);return true},up(){if(!held)return;held=false;cancelAnimationFrame(raf);o.onHold&&o.onHold(false)}};
  return {stop(){held=false;cancelAnimationFrame(raf);G.h=null}}}
 const HZ=p=>Math.abs(p.x-SINK.hands.x)<120&&p.y>200;
 dots();
 if(mode==='wash')washGame();else bedGame();

 /* ===== 洗手：濕、搓、沖、捧、擦 ===== */
 function washGame(){const ST={waterOn:0,wet:0,foam:0,up:0,clean:0,cup:0,water:0,splash:0,towelOut:0,press:0};
  const draw=(x)=>base(sceneWash(Object.assign({},ST,x||{})));
  stageSVG();draw();tools('');
  // 1. 濕：打開水龍頭 → 按住小手放到水下面
  tip('w_open',true);say26('w_hello','w_open');
  G.h={down(p){const K=SINK.knob;if(Math.hypot(p.x-K.x,p.y-K.y)<40){G.h=null;ST.waterOn=1;snd('pop');try{tone(700,0,.12,'sine',.06)}catch(e){}draw();later(wet,500);return true}
    if(HZ(p)||Math.hypot(p.x-SINK.soap.x,p.y-SINK.soap.y)<50){oops('w_open_hint',()=>LB.querySelector('.g26knob'));return true}return false}};
  function wet(){tip('w_wet');let p=0;const hz=holdZone({zone:HZ,sec:2.2,onHold(on){ST.up=on?-40:0;draw()},add(d){p=Math.min(1,p+d);ring(380,120,p);if(p>.5&&!ST.wet){ST.wet=1;draw()}
    if(p>=1){hz.stop();ST.up=0;ST.wet=1;ring(0,0,null);draw();snd('ding22');sparkle(SINK.hands.x,280,5);say26('w_wet_ok');later(()=>next(soap),calm?200:1500)}}})}
  // 2. 搓：按一下肥皂 → 搓搓搓（七字訣一個一個亮，至少 20 秒）
  function soap(){ST.waterOn=0;draw({glowSoap:0});tip('w_soap');
   G.h={down(p){const B=SINK.soap;if(Math.hypot(p.x-B.x,p.y-B.y)<52){G.h=null;ST.press=1;ST.foam=.15;draw();snd('pop');later(()=>{ST.press=0;draw();rub()},350);return true}
     if(HZ(p)){oops('w_soap',()=>LB.querySelector('.g26soap'));return true}return false}}}
  function rub(){let k=0,acc=0,last=null,t0=performance.now();
   const chips=()=>`<div class="g26rub">${RUB7.map(([a,b],i)=>`<span class="g26r${i<k?' on':i===k?' now':''}"><b>${a}</b><small>${b}</small></span>`).join('')}</div>`;
   tools(chips());tip('w_rub',true);say26('w_rub','w_r0');
   G.h={down(p){if(!HZ(p))return false;last=p;return true},move(p){if(!last||k>=7)return;const d=Math.hypot(p.x-last.x,p.y-last.y);last=p;if(!HZ(p))return;acc+=d;
     if(Math.random()<.25){try{tone(900+Math.random()*500,0,.05,'sine',.03)}catch(e){}}
     ST.foam=Math.min(1,.15+(k+acc/320)/7*.85);if(Math.random()<.2)draw();
     // 每個部位：搓夠了（約 320 的距離）而且至少 2.8 秒，才換下一個 → 七個加起來大約 20 秒
     if(acc>=320&&performance.now()-t0>=(calm?600:2800)){acc=0;t0=performance.now();k++;draw();tools(chips());try{tone(520+k*90,0,.18,'triangle',.08)}catch(e){}
      if(k<7){$i('bt24tip').textContent=SAYK('w_r'+k);G.tipK='w_r'+k;say26('w_r'+k)}
      else{G.h=null;ST.foam=1;draw();snd('ding22');say26('w_rub_ok');later(()=>next(rinse),calm?200:2600)}}},up(){last=null}}}
  // 3. 沖：打開水，按住小手沖乾淨
  function rinse(){tools('');ST.waterOn=1;draw();tip('w_rinse');let p=0;const f0=ST.foam;
   const hz=holdZone({zone:HZ,sec:2.6,onHold(on){ST.up=on?-40:0;draw()},add(d){p=Math.min(1,p+d);ring(380,120,p);const nf=Math.max(0,f0*(1-p));if(Math.abs(nf-ST.foam)>.08||p>=1){ST.foam=p>=1?0:nf;draw()}
     if(p>=1){hz.stop();ST.up=0;ST.foam=0;ST.wet=1;ring(0,0,null);draw();snd('ding22');sparkle(SINK.hands.x,280,6);say26('w_rinse_ok');later(()=>next(cup),calm?200:1500)}}})}
  // 4. 捧：雙手捧水，沖一沖水龍頭，再關水
  function cup(){tip('w_cup');tools(btn('g26cup','把手合起來捧水',`<svg viewBox="-80 -70 160 140" aria-hidden="true">${hands({cup:1,water:1})}</svg>`));
   const doCup=()=>{if(ST.cup)return;G.wrong=0;ST.cup=1;ST.water=1;ST.wet=0;draw();snd('pop');tools('');tip('w_cup2');
    G.h={down(p){const K=SINK.knob;if(Math.hypot(p.x-K.x,p.y-K.y)<60||(p.y<240&&Math.abs(p.x-250)<60)){G.h=null;ST.water=0;ST.splash=1;draw();try{tone(600,0,.1,'sine',.06);tone(900,.08,.12,'sine',.05)}catch(e){}say26('w_cup_ok');later(off,calm?200:1600);return true}
      if(HZ(p)){oops('w_cup2',()=>LB.querySelector('.g26knob'));return true}return false}}};
   $i('g26cup').onclick=doCup;G.h={down(p){if(HZ(p)){doCup();return true}return false}};
   function off(){ST.splash=0;ST.cup=0;draw({glowKnob:1});tip('w_off');
    G.h={down(p){const K=SINK.knob;if(Math.hypot(p.x-K.x,p.y-K.y)<44){G.h=null;ST.waterOn=0;ST.wet=1;draw();snd('ding22');sparkle(K.x,K.y,5);say26('w_off_ok');later(()=>next(dry),calm?200:1600);return true}
      oops('w_off',()=>LB.querySelector('.g26knob'));return true}}}}
  // 5. 擦：把毛巾拖到手上擦乾
  function dry(){tip('w_dry');ST.towelOut=1;draw();const A=ART();const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','g26held');LF.appendChild(g);
   const home={x:SINK.towel.x,y:SINK.towel.y+10};let x=home.x,y=home.y,held=false,p=0,raf=0,lt=0;const L=heroLook();const tc=L.boy?'#AEE8FF':'#FFC8DE';
   const set=(nx,ny)=>{x=nx;y=ny;g.setAttribute('transform',`translate(${f1(x)} ${f1(y)}) scale(.9)`)};g.innerHTML=A.towel(uid('tw'),tc);set(x,y);
   const inZ=()=>Math.abs(x-SINK.hands.x)<110&&y>220;
   const tick=n=>{if(!held||!live())return;const dt=Math.min(.1,(n-lt)/1000);lt=n;if(inZ())add(dt/2.4);raf=requestAnimationFrame(tick)};
   function add(d){p=Math.min(1,p+d);ring(380,120,p);if(p>.5&&ST.wet){ST.wet=0;draw()}if(p>=1){held=false;cancelAnimationFrame(raf);G.h=null;g.remove();ST.towelOut=0;ST.clean=1;ring(0,0,null);draw();snd('ding22');sparkle(SINK.hands.x,270,7);say26('w_dry_ok');later(()=>finish('wash'),calm?300:2200)}}
   G.h={down(q){if(Math.hypot(q.x-x,q.y-y)>80&&!(HZ(q)&&Math.hypot(q.x-x,q.y-y)<200))return false;held=true;set(q.x,q.y);lt=performance.now();raf=requestAnimationFrame(tick);return true},
    move(q){if(!held)return;const d=Math.hypot(q.x-x,q.y-y);set(q.x,q.y);if(inZ())add(d/900)},
    up(){if(!held)return;held=false;cancelAnimationFrame(raf);if(p<1){set(home.x,home.y);G.wrong++;if(G.wrong>=2)glowEl(g)}}}}
 }

 /* ===== 睡前準備：換睡衣、刷牙、上廁所、整理、說晚安 ===== */
 function bedGame(){const L=heroLook();const A=ART();let pj=L.boy?'#9FC8FF':'#FFC0DA';
  // 1. 換睡衣（三件挑一件）
  (function pjStep(){const cols=L.boy?['#9FC8FF','#A8E6C8','#FFD98A']:['#FFC0DA','#D9C8FF','#A8E6C8'];
   const pic=c=>`<svg viewBox="-100 -70 200 222" aria-hidden="true">${A.bust({wear:'pj',c,eyes:'happy',mouth:'smile'},uid('pj'))}</svg>`;
   const h=htmlStage(`<div class="bt24q"><div class="g26pjs">${cols.map((c,i)=>`<button class="bt24qo g26pj" type="button" data-c="${c}"><span class="g26pji">${pic(c)}</span><b>${['第一件','第二件','第三件'][i]}</b></button>`).join('')}</div></div>`);
   tools('');tip('n_pj',true);say26('n_hello','n_pj');
   h.querySelectorAll('.g26pj').forEach(b=>b.onclick=()=>{if(G.h==='x')return;G.h='x';pj=b.dataset.c;b.classList.add('ok22');snd('ding22');
    later(()=>{stageSVG();base(A.sceneBust({wear:'pj',c:pj,eyes:'happy',mouth:'open',night:true}));sparkle(250,200,7);say26('n_pj_ok');later(()=>next(brushStep),calm?200:2200)},500)})})();
  // 2. 刷牙：去玩原本的刷牙（刷完回來接著做），或「已經刷好了」
  function brushStep(){G.h=null;stageSVG();base(A.sceneSink({eyes:'open',mouth:'smile'}));tip('n_brush');
   tools(btn('g26gob','去刷牙',A.stepIcon('tooth'))+btn('g26done','已經刷好了',A.stepIcon('check'),'btn2'));
   $i('g26gob').onclick=()=>{snd('pop');let st=null;try{st=window.__BT24.G&&__BT24.G()}catch(e){}
    if(!st||typeof st.start!=='function'){say26('n_brushed');next(toiletStep);return}
    G.inBrush=1;window.__G26B=null;// 讓我的流程先停下來
    const mo=new MutationObserver(()=>{const ov=screen.querySelector('.bt24ov');if(!ov)return;mo.disconnect();ov.remove();window.__G26B=G;G.inBrush=0;
     try{hush()}catch(e){}say26('n_brush_back');later(()=>{G.si=1;next(toiletStep)},calm?200:1800)});
    mo.observe(screen,{childList:true,subtree:true});
    // 離開浴室就不用等了
    const stop=()=>{if(S.screen!=='bath24'){mo.disconnect();return}setTimeout(stop,1500)};setTimeout(stop,1500);
    st.start('brush')};
   $i('g26done').onclick=()=>{snd('pop');say26('n_brushed');later(()=>next(toiletStep),calm?200:2000)}}
  // 3. 上廁所：沖水 → 洗手
  function toiletStep(){dots();stageSVG();base(sceneToilet({}));tip('n_toilet');tools(btn('g26fl','沖水','<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#D8ECF8"/><path d="M18 30 Q32 18 46 30 Q32 40 22 32" stroke="#5AA8E8" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'));
   const flush=()=>{if(G.h==='x')return;G.h='x';snd('pop');base(sceneToilet({flush:1}));try{tone(300,0,.4,'sine',.05);tone(220,.2,.5,'sine',.04)}catch(e){}say26('n_flush_ok');
    later(()=>{base(sceneToilet({}));tools(btn('g26wh','洗手',optIcon('wash')));tip('n_wash');G.h=null;$i('g26wh').onclick=()=>{snd('ding22');base(sceneToilet({clean:1}));sparkle(380,200,6);tools('');say26('n_wash_ok');later(()=>next(tidyStep),calm?200:2200)}},calm?200:1800)};
   $i('g26fl').onclick=flush;G.h={down(p){if(Math.abs(p.x-212)<40&&Math.abs(p.y-170)<30){flush();return true}return false}}}
  // 4. 整理玩具或書包：點一下，收進箱子／書包
  function tidyStep(){const bag=Math.random()<.5;MODE26.bed.steps[3]=bag?'整理書包':'整理玩具';dots();
   const items=bag?[['📚','book'],['📖','book2'],['pc','pencil'],['bt','bottle']]:[['🧸','teddy'],['⚽','ball'],['🚗','car'],['🪀','yoyo']];
   const spots=shuffle2([[90,330],[190,360],[300,340],[410,360],[250,300]]).slice(0,4);
   const st=items.map((it,i)=>({k:it[0],x:spots[i][0],y:spots[i][1],done:0}));const BX={x:400,y:250};
   const itemSVG=(it,x,y,w)=>{if(it.k==='pc')return pencilCase(uid('pc')).replace(/^<svg/,`<svg x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}"`);if(it.k==='bt')return bottle(uid('bt')).replace(/^<svg/,`<svg x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}"`);return icoAt(it.k,x,y,w)||`<circle cx="${x}" cy="${y}" r="${w/3}" fill="#FFD24D"/>`};
   const draw=()=>{const u=uid('td');let d=bedroomBG(u);d+=bag?`<g transform="translate(${BX.x} ${BX.y-10})">${icoAt('🎒',0,0,150)||toyBox(u)}</g>`:`<g transform="translate(${BX.x} ${BX.y})">${toyBox(u)}</g>`;
    st.forEach((it,i)=>{if(!it.done)d+=`<g class="g26it" data-i="${i}">${itemSVG(it,it.x,it.y,78)}</g>`});base(d)};
   stageSVG();draw();tools('');tip(bag?'n_bag':'n_toys');
   G.h={down(p){let best=-1,bd=60;st.forEach((it,i)=>{if(it.done)return;const d=Math.hypot(p.x-it.x,p.y-it.y);if(d<bd){bd=d;best=i}});
     if(best<0){if(Math.hypot(p.x-BX.x,p.y-BX.y)<80){G.wrong++;if(G.wrong>=2)LB.querySelectorAll('.g26it').forEach(glowEl)}return false}
     const it=st[best];it.done=1;snd('pop');try{tone(560+st.filter(x=>x.done).length*110,0,.16,'triangle',.08)}catch(e){}
     // 飛進箱子
     const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=itemSVG(it,it.x,it.y,78);g.setAttribute('class','g26fly');g.style.setProperty('--dx',(BX.x-it.x)+'px');g.style.setProperty('--dy',(BX.y-30-it.y)+'px');LF.appendChild(g);
     draw();setTimeout(()=>{g.remove();sparkle(BX.x,BX.y-40,4)},calm?50:600);
     if(st.every(x=>x.done)){G.h=null;later(()=>{snd('ding22');say26(bag?'n_bag_ok':'n_toys_ok');later(()=>next(nightStep),calm?200:2200)},700)}
     return true}}}
  // 5. 跟家人說晚安：點爸爸、媽媽（還有寵物）
  function nightStep(){let pet=null;try{const p=S.look&&S.look.pet;if(p&&owns(p))pet=p}catch(e){}
   const who=[{k:'dad',e:'👨',x:150},{k:'mom',e:'👩',x:270}].concat(pet?[{k:'pet',x:390}]:[]);if(!pet){who[0].x=180;who[1].x=320}
   const said={};const draw=dark=>{const u=uid('nt');let d=bedroomBG(u);
    who.forEach(w=>{const y=250;d+=`<g class="g26who" data-k="${w.k}">${w.k==='pet'?(()=>{try{return petSVG(pet,'').replace(/^<svg/,`<svg x="${w.x-60}" y="${y-60}" width="120" height="120"`)}catch(e){return ''}})():icoAt(w.e,w.x,y,120)}${said[w.k]?`<g transform="translate(${w.x+40} ${y-62})"><path d="M0 8 C-12 -4 -6 -14 0 -8 C6 -14 12 -4 0 8Z" fill="#FF7FA8"/></g><g transform="translate(${w.x} ${y+78})"><rect x="-42" y="-16" width="84" height="30" rx="15" fill="#FFFFFF" opacity=".92"/><text x="0" y="6" text-anchor="middle" font-size="18" font-weight="700" fill="#6A4AB0">晚安</text></g>`:''}</g>`});
    if(dark)d+=`<rect width="500" height="400" fill="#1A1650" opacity=".45"/><circle cx="440" cy="60" r="22" fill="#FFF3C4"/>`+[[60,50],[140,90],[260,40],[360,110]].map(([x,y])=>`<path d="${st5(x,y,6)}" fill="#FFF4C8"/>`).join('');
    base(d)};
   stageSVG();draw();tools('');tip('n_night');
   G.h={down(p){let hit=null;who.forEach(w=>{if(Math.abs(p.x-w.x)<70&&Math.abs(p.y-250)<80)hit=w});if(!hit||said[hit.k])return false;said[hit.k]=1;snd('pop');draw();sparkle(hit.x,200,4);
     say26('n_gn_'+hit.k);if(who.every(w=>said[w.k])){G.h=null;later(()=>{draw(true);snd('ding22');say26('n_sleep');later(()=>finish('bed'),calm?300:3200)},1600)}return true}}}
 }

 /* ===== 完成 ===== */
 function finish(kind){if(!live())return;G.si=MODE26[kind].steps.length;dots();const o=b26();o.n[kind]=(o.n[kind]||0)+1;sv2();
  let gem=0;try{const P5=window.__P5;if(P5&&typeof P5.gems==='function')gem=P5.gems('bt24Day')}catch(e){}
  const A=ART();const L=heroLook();
  const pic=kind==='wash'?`<svg class="bt24svg" viewBox="0 0 500 400">${sceneWash({clean:1,eyes:'happy',mouth:'open'})}</svg>`:`<svg class="bt24svg" viewBox="0 0 500 400">${A.sceneBust({wear:'pj',c:L.boy?'#9FC8FF':'#FFC0DA',eyes:'closed',mouth:'smile',night:true})}</svg>`;
  const ov=overlay(screen,`<div class="card bt24end"><div class="bt24ep">${pic}</div><h2>${SAYK('done_'+kind)}</h2>${gem?`<p class="small bt24gem">得到 ${gem} 顆寶石！</p>`:''}
   <div class="row"><button class="btn" id="g26again" type="button">再玩一次</button><button class="btn2" id="g26out" type="button">${fromRoom?'回房間':'回遊樂園'}</button></div></div>`);
  ov.classList.add('bt24ov','g26ov');say26('done_'+kind,kind==='wash'?'w_when':'n_nine');
  ov.querySelector('#g26again').onclick=()=>{snd('pop');ov.remove();SCREENS.bath24()};
  ov.querySelector('#g26out').onclick=()=>{snd('pop');ov.remove();window.__G26B=null;try{hush()}catch(e){}go(fromRoom?'room':'park')}}
 window.__G26B_T={G,finish};
}
window.__G26=Object.assign(window.__G26||{},{sceneWash,sceneToilet,bedroomBG,hands,optIcon});

/*CHEF*/

/*GLOBE*/

/*VISIT*/

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='g26css';css.textContent=`
.g26o .bt24oi svg{width:100%;height:100%}
.g26pulse{animation:g26p 1s ease-in-out infinite alternate}@keyframes g26p{from{opacity:1}to{opacity:.55}}
.g26drip{animation:g26d 1.4s ease-in infinite;animation-delay:var(--dl,0s)}@keyframes g26d{0%{transform:translateY(0);opacity:1}100%{transform:translateY(16px);opacity:0}}
.g26tw{animation:g26t 1.2s ease-in-out infinite alternate}@keyframes g26t{from{opacity:.4}to{opacity:1}}
.g26water{animation:g26w .5s linear infinite alternate}@keyframes g26w{from{opacity:.75}to{opacity:1}}
.g26fly{animation:g26f .6s ease-in forwards}@keyframes g26f{to{transform:translate(var(--dx),var(--dy));opacity:0}}
.g26rub{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:300px}
.g26r{display:flex;flex-direction:column;align-items:center;justify-content:center;width:62px;min-height:62px;border-radius:16px;background:rgba(255,255,255,.18);color:#E8E0FF;border:2px solid rgba(255,255,255,.25)}
.g26r b{font-size:24px;line-height:1.1}.g26r small{font-size:14px}
.g26r.now{border-color:#FFD98A;color:#FFF8EC;box-shadow:0 0 12px rgba(255,217,138,.6)}.g26r.on{background:#FFE27A;color:#5A3A14;border-color:#FFE27A}
.g26pjs{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.g26pj{width:220px}.g26pji{display:block;width:180px;height:196px;margin:0 auto}.g26pji svg{width:100%;height:100%}
@media (max-width:600px),(max-height:500px){.g26pj{width:104px;min-height:0}.g26pji{width:80px;height:88px}.g26r{width:50px;min-height:50px}.g26r b{font-size:20px}.g26r small{font-size:14px}.g26rub{max-width:none}}
.bt24.calm .g26drip,.bt24.calm .g26tw,.bt24.calm .g26water,.bt24.calm .g26fly,.bt24.calm .g26pulse,body.lite .g26drip,body.lite .g26tw,body.lite .g26water,body.lite .g26pulse{animation:none}
@media (prefers-reduced-motion:reduce){.g26drip,.g26tw,.g26water,.g26fly,.g26pulse{animation:none}}
/*CSS*/
`;document.head.appendChild(css);
}catch(e){console.log('n26g_game',e)}}).toString()+')()')})();
