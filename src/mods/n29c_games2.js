/* ================= 2.9 GB29 小小廚師、小超市收銀台、浮沉小水盆（n29c_games2.js）—— 2026-12-05 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原本玩法保留，在 2.7（n27i）之上加變化、讓畫面動起來：
 * 1. 小小廚師：明亮溫暖的新廚房（窗外景、吊櫃、瓶罐、會冒熱氣的鍋、料理台上的食材）、主角站在料理台旁、盤子每位客人不同、客人吃完有不同反應、開始選單大圖示、食譜收集（KEEP29 recipe）。
 * 2. 小超市收銀台：開始選「今天開哪一家店」（大圖示卡）、店裡有客人推車走來走去、窗外雲和鳥、掃描嗶一下、客人東西掉地上要撿、小店卡收集（KEEP29 shop）。
 * 3. 浮沉小水盆：大水箱重畫（水草、石頭、光影、小魚、泡泡、水面晃）、東西多 9 樣（約 42 樣）、每局 8 樣、慢慢沉或漂、魚被水花嚇跑、
 *    開始選「猜一猜」或「讓它浮起來」挑戰（沉下去的東西放到小船／浮板上浮起來）、水盆圖鑑收集（KEEP29 float）。
 * 新台詞 lines/GB29.tsv（GB29_），沒錄音前只出字幕（say 不走裝置語音）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
let UID=0;const uid=p=>(p||'gb')+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('lite')}catch(e){return false}};
const rr=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b,cx=.38,cy=.32)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const hi=(x,y,rx,ry,r=-30,o=.75)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${r} ${x} ${y})"/>`;
const eye=(x,y,r=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3A2A2A"/><circle cx="${(x+r*.35).toFixed(1)}" cy="${(y-r*.4).toFixed(1)}" r="${(r*.38).toFixed(1)}" fill="#fff"/>`;
const blush=(x,y,r=3)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r*.62).toFixed(1)}" fill="#FF9FB0" opacity=".6"/>`;
const T29=window.__T29=window.__T29||{};
const L=(k,t)=>{T29[k]=t;return t};
// 只念有錄音的句子（沒錄音前只出字幕，不走裝置語音）
const rec=t=>{try{if(!(S.vo&&VO.idx))return false;t=String(t||'').trim();if(!t)return false;if(voHas('z|'+t)||voHas('z|'+voCk(t)))return true;const ss=voSents(t);return ss.length>0&&ss.every(x=>voResolve(x).every(g=>typeof g==='string'))}catch(e){return false}};
const sayL=(arr)=>{try{const a=arr.filter(t=>t&&rec(t));if(!a.length)return Promise.resolve();const o=[];a.forEach((t,i)=>{if(i)o.push({pause:300});o.push(t)});return say(o)}catch(e){return Promise.resolve()}};
// 存起來／複製的 SVG：裡面的 id 全部換成新的（同一頁有好幾張也不會互相搶漸層）
const uniqIds=svg=>{try{const ids=[...new Set([...String(svg).matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))];let o=String(svg);ids.forEach(id=>{const n=uid('k');o=o.split('id="'+id+'"').join('id="'+n+'"').split('#'+id+')').join('#'+n+')').split('#'+id+'"').join('#'+n+'"')});return o}catch(e){return svg}};
const keep=(cat,id,name,svg)=>{try{return window.KEEP29?KEEP29.add(cat,id,{name,svg:uniqIds(svg)}):null}catch(e){console.log('gb29 keep',e);return null}};
const wsvg=(inner,vb='0 0 64 64')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
const GB=window.__GB29=window.__GB29||{};

/* ---------- 共用：會動的小生命 ---------- */
const cloud=(x,y,k,o=.95)=>`<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}"><ellipse cx="0" cy="0" rx="40" ry="14" fill="#fff"/><ellipse cx="-16" cy="-9" rx="18" ry="14" fill="#fff"/><ellipse cx="12" cy="-12" rx="22" ry="17" fill="#fff"/></g>`;
const bird=(c='#5A6AA8')=>`<g class="gb9wing"><path d="M-10 0 Q-5 -7 0 0 Q5 -7 10 0" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
const butterfly=(c1,c2)=>`<g><g class="gb9flap"><ellipse cx="-5" cy="-3" rx="6" ry="7" fill="${c1}"/><ellipse cx="-4" cy="5" rx="4" ry="5" fill="${c2}"/></g><g class="gb9flap r"><ellipse cx="5" cy="-3" rx="6" ry="7" fill="${c1}"/><ellipse cx="4" cy="5" rx="4" ry="5" fill="${c2}"/></g><rect x="-1" y="-6" width="2" height="13" rx="1" fill="#6A4A7A"/></g>`;

/* ---------- 共用：大圖示開始選單 ---------- */
// cards:[{k,name,svg,line}]；回傳 Promise(k)。返回鍵用畫面原本的 .p88back。
function bigMenu(host,{title,ask,cards,sel}){return new Promise(res=>{
 const m=document.createElement('div');m.className='gb9menu';
 m.innerHTML=`<div class="gb9mc"><h2>${title}</h2><div class="gb9cards n${cards.length}">${cards.map(c=>`<button class="gb9card" data-k="${c.k}" aria-label="${c.name}"><span class="gb9ci">${c.svg}</span><b>${c.name}</b></button>`).join('')}</div><button class="btn gb9go" disabled>開始！</button></div>`;
 host.appendChild(m);let cur=null;
 const pickC=k=>{cur=k;m.querySelectorAll('.gb9card').forEach(b=>b.classList.toggle('sel',b.dataset.k===k));m.querySelector('.gb9go').disabled=false};
 if(sel&&cards.some(c=>c.k===sel))pickC(sel);
 m.querySelectorAll('.gb9card').forEach(b=>b.onclick=()=>{sfx('pop');try{hush()}catch(e){}pickC(b.dataset.k);const c=cards.find(x=>x.k===b.dataset.k);if(c&&c.line)sayL([c.line]);
  b.classList.remove('gb9hop');void b.offsetWidth;b.classList.add('gb9hop')});
 m.querySelector('.gb9go').onclick=()=>{if(!cur)return;sfx('pop');try{hush()}catch(e){}m.remove();res(cur)};
 if(ask)setTimeout(()=>{if(m.isConnected)sayL([ask])},250)})}
GB.bigMenu=bigMenu;

/* =====================================================================
 * 1. 小小廚師：新廚房
 * ===================================================================== */
function kitchenSVG(){const u=uid('k');
 const jar=(x,y,w,h,c,lid)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w*.25}" fill="${c}" opacity=".92"/><rect x="${x+w*.12}" y="${y-6}" width="${w*.76}" height="8" rx="3" fill="${lid}"/><rect x="${x+w*.18}" y="${y+h*.35}" width="${w*.64}" height="${h*.3}" rx="3" fill="#FFF8EC" opacity=".85"/>${hi(x+w*.25,y+h*.25,2,h*.15,0,.7)}</g>`;
 const pot=(x,y)=>`<g><ellipse cx="${x}" cy="${y+46}" rx="62" ry="8" fill="#000" opacity=".08"/><path d="M${x-54} ${y} H${x+54} V${y+34} Q${x+54} ${y+48} ${x+40} ${y+48} H${x-40} Q${x-54} ${y+48} ${x-54} ${y+34}Z" fill="url(#${u}pot)"/><rect x="${x-72}" y="${y+8}" width="20" height="8" rx="4" fill="#C8604A"/><rect x="${x+52}" y="${y+8}" width="20" height="8" rx="4" fill="#C8604A"/><g class="gb9lid"><rect x="${x-60}" y="${y-6}" width="120" height="10" rx="5" fill="#F4876E"/><ellipse cx="${x}" cy="${y-8}" rx="10" ry="5" fill="#C8604A"/></g>${hi(x-36,y+16,4,10,0,.5)}
  <g class="gb9steam"><path d="M${x-22} ${y-14} q-10 -16 0 -30 q10 -14 0 -30" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/><path d="M${x+2} ${y-16} q-10 -16 0 -30 q10 -14 0 -30" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/><path d="M${x+24} ${y-14} q-10 -16 0 -30 q10 -14 0 -30" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/></g></g>`;
 const fruitBowl=(x,y)=>`<g><path d="M${x-44} ${y} Q${x} ${y+44} ${x+44} ${y}Z" fill="#7FC8E8"/><path d="M${x-44} ${y} Q${x} ${y+12} ${x+44} ${y}" fill="#A8DCF2"/><circle cx="${x-18}" cy="${y-8}" r="13" fill="#FF6A5A"/><circle cx="${x+6}" cy="${y-12}" r="14" fill="#FFB03A"/><circle cx="${x+26}" cy="${y-6}" r="11" fill="#9ED36A"/><path d="M${x-26} ${y-14} q6 -8 14 -4" stroke="#FFE26A" stroke-width="8" fill="none" stroke-linecap="round"/>${hi(x-22,y-12,3,2)}${hi(x+2,y-17,3,2)}</g>`;
 const herb=(x,y)=>`<g class="gb9sway" style="transform-origin:${x}px ${y}px"><path d="M${x-16} ${y} H${x+16} L${x+12} ${y+30} H${x-12}Z" fill="#F08A5A"/><rect x="${x-18}" y="${y-4}" width="36" height="8" rx="4" fill="#FFAA7A"/>${[-12,-4,4,12].map((d,i)=>`<path d="M${x+d*.4} ${y-2} Q${x+d} ${y-24} ${x+d*1.6} ${y-36-i%2*6}" stroke="#4FA84A" stroke-width="3" fill="none"/><ellipse cx="${x+d*1.6}" cy="${y-36-i%2*6}" rx="7" ry="4.4" fill="#6FC86A" transform="rotate(${d*4} ${x+d*1.6} ${y-36-i%2*6})"/>`).join('')}</g>`;
 const lamp=x=>`<g><path d="M${x} 0 V44" stroke="#C8A27A" stroke-width="3"/><path d="M${x-26} 70 Q${x-26} 44 ${x} 44 Q${x+26} 44 ${x+26} 70Z" fill="#FFD27A"/><ellipse cx="${x}" cy="72" rx="12" ry="5" fill="#FFF6D0"/><ellipse class="gb9glow" cx="${x}" cy="96" rx="70" ry="40" fill="url(#${u}glow)"/></g>`;
 return `<svg class="gb9kbg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${lg(u+'wall','#FFF4E2','#FFE6CC')}${lg(u+'sky','#8FD8FF','#DDF4FF')}${lg(u+'cab','#9EDDD0','#7CC8BC')}${lg(u+'ctr','#F6D3A8','#E8B886')}${lg(u+'top','#FFFDF8','#F2E6D6')}${lg(u+'pot','#FF9A7E','#E8705A')}${lg(u+'flr','#F7DDBE','#EEC9A0')}${rg(u+'glow','#FFF3C0','#FFF3C0',.5,.5).replace(/<stop offset="1"[^>]*\/>/,'<stop offset="1" stop-color="#FFF3C0" stop-opacity="0"/>')}</defs>
 <rect x="0" y="0" width="1000" height="620" fill="url(#${u}wall)"/>
 ${Array.from({length:9},(_,r)=>Array.from({length:26},(_,c)=>`<rect x="${c*40+(r%2)*20-20}" y="${250+r*22}" width="38" height="20" rx="4" fill="${(r+c)%5===0?'#FFE0D2':'#FFFFFF'}" opacity=".7"/>`).join('')).join('')}
 <g><rect x="330" y="56" width="340" height="200" rx="18" fill="#FFFFFF"/><rect x="342" y="68" width="316" height="176" rx="12" fill="url(#${u}sky)"/>
  <clipPath id="${u}win"><rect x="342" y="68" width="316" height="176" rx="12"/></clipPath>
  <g clip-path="url(#${u}win)"><circle cx="610" cy="102" r="20" fill="#FFE27A"/><circle cx="610" cy="102" r="30" fill="#FFE27A" opacity=".3"/>
   <g class="gb9cloud" style="--d:38s">${cloud(300,110,.9)}</g><g class="gb9cloud" style="--d:52s;--dl:-20s">${cloud(300,150,.6,.85)}</g>
   <path d="M342 210 Q420 170 500 196 Q580 168 658 200 V244 H342Z" fill="#9ED88A"/><path d="M342 228 Q430 204 520 224 Q600 210 658 226 V244 H342Z" fill="#7CC86A"/>
   <g><rect x="398" y="174" width="8" height="30" fill="#A8784A"/><circle cx="402" cy="166" r="22" fill="#6FC06A"/><circle cx="392" cy="160" r="8" fill="#8FD88A"/></g>
   <g transform="translate(560 192)"><rect x="-20" y="-8" width="40" height="26" fill="#FFF4E8"/><path d="M-26 -8 L0 -28 L26 -8Z" fill="#FF8A7A"/><rect x="-6" y="4" width="12" height="14" fill="#C8905A"/></g>
   <g class="gb9fly" style="--d:16s">${bird()}</g><g class="gb9fly b2" style="--d:22s;--dl:-9s">${bird('#7A6AB8')}</g></g>
  <rect x="496" y="68" width="8" height="176" fill="#FFFFFF"/><rect x="342" y="152" width="316" height="7" fill="#FFFFFF"/>
  <path d="M322 50 Q350 160 330 262 H360 Q372 150 352 50Z" fill="#FFB3C6"/><path d="M678 50 Q650 160 670 262 H640 Q628 150 648 50Z" fill="#FFB3C6"/>
  <rect x="316" y="44" width="368" height="12" rx="6" fill="#E8A0B4"/><rect x="320" y="256" width="360" height="14" rx="5" fill="#F6E2CC"/>
  ${herb(374,226)}<g transform="translate(626 252)"><ellipse cx="0" cy="0" rx="18" ry="4" fill="#000" opacity=".08"/><path d="M-12 0 Q-14 -20 0 -22 Q14 -20 12 0Z" fill="#FFF"/><circle cx="-4" cy="-24" r="4" fill="#FFD24D"/><circle cx="4" cy="-26" r="4" fill="#FF8FB8"/><circle cx="0" cy="-30" r="4" fill="#B99CFF"/></g></g>
 <g>${[[40,30,250],[700,30,260]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="140" rx="14" fill="url(#${u}cab)"/><rect x="${x}" y="${y+130}" width="${w}" height="12" rx="6" fill="#6AB4A8"/>${[0,1].map(i=>`<rect x="${x+10+i*(w/2)}" y="${y+12}" width="${w/2-20}" height="112" rx="10" fill="#B8E8DE"/><circle cx="${x+(i?w/2+18:w/2-18)}" cy="${y+70}" r="5" fill="#FFD27A"/>`).join('')}`).join('')}</g>
 <g><rect x="40" y="196" width="250" height="10" rx="5" fill="#D8A870"/>${jar(56,150,32,44,'#FFD24D','#FF8A7A')}${jar(98,140,36,54,'#FF9FB8','#7FC8E8')}${jar(144,156,28,38,'#9ED36A','#FFB03A')}${jar(182,146,34,48,'#B99CFF','#FFD24D')}${jar(226,152,40,42,'#7FD0FF','#FF8FB8')}</g>
 <g><rect x="700" y="196" width="260" height="10" rx="5" fill="#D8A870"/><path d="M720 196 V172 Q720 160 732 160 H770 Q782 160 782 172 V196Z" fill="#FFF"/><path d="M728 168 H774" stroke="#7FC8E8" stroke-width="4"/>
  ${[810,850,890,930].map((x,i)=>`<g class="gb9swing" style="transform-origin:${x}px 150px;--dl:${-i*.4}s"><path d="M${x} 150 V176" stroke="#9A9AB0" stroke-width="3"/>${['<ellipse cx="'+x+'" cy="186" rx="9" ry="12" fill="#C8CCE0"/>','<rect x="'+(x-8)+'" y="176" width="16" height="20" rx="3" fill="#F2B07A"/>','<path d="M'+(x-8)+' 176 H'+(x+8)+' L'+(x+4)+' 196 H'+(x-4)+'Z" fill="#C8CCE0"/>','<circle cx="'+x+'" cy="188" r="10" fill="none" stroke="#C8CCE0" stroke-width="3"/>'][i]}</g>`).join('')}<rect x="800" y="146" width="150" height="6" rx="3" fill="#C8A27A"/></g>
 ${lamp(200)}${lamp(800)}
 <rect x="0" y="410" width="1000" height="210" fill="url(#${u}flr)"/>
 <rect x="0" y="372" width="1000" height="170" fill="url(#${u}ctr)"/>${[0,1,2,3,4,5].map(i=>`<rect x="${14+i*166}" y="404" width="150" height="118" rx="12" fill="#FFE2BE"/><rect x="${74+i*166}" y="416" width="30" height="7" rx="3.5" fill="#D8A060"/>`).join('')}
 <rect x="-10" y="352" width="1020" height="30" rx="10" fill="url(#${u}top)"/><rect x="-10" y="378" width="1020" height="6" fill="#E2CDB4"/>
 <g><rect x="790" y="330" width="170" height="20" rx="8" fill="#5A5A7A"/><circle cx="830" cy="340" r="4" fill="#FF8A5A"/><circle cx="920" cy="340" r="4" fill="#FFD27A"/>${pot(875,262)}</g>
 ${fruitBowl(112,330)}
 <g transform="translate(244 300)"><g class="gb9toast"><rect x="12" y="2" width="20" height="26" rx="6" fill="#F2C890"/><rect x="38" y="2" width="20" height="26" rx="6" fill="#F2C890"/><rect x="15" y="6" width="14" height="18" rx="4" fill="#FFF0D2"/><rect x="41" y="6" width="14" height="18" rx="4" fill="#FFF0D2"/></g>
  <rect x="0" y="14" width="70" height="40" rx="14" fill="#FF9FB8"/><rect x="8" y="12" width="54" height="8" rx="4" fill="#E87A9A"/>${hi(14,26,5,2,0,.6)}<rect x="60" y="30" width="12" height="6" rx="3" fill="#C8607A"/><circle cx="35" cy="40" r="4" fill="#FFF6D0"/></g>
 <g class="gb9sill" transform="translate(590 250)"><g class="gb9sb"><ellipse cx="0" cy="-10" rx="11" ry="9" fill="#FFB0C0"/><circle cx="7" cy="-18" r="7" fill="#FFB0C0"/><path d="M13 -18 l6 2 l-6 2Z" fill="#FFB03A"/>${eye(9,-19,1.6)}<path d="M-10 -10 l-8 -4 l2 8Z" fill="#F29AB0"/>${blush(5,-15,1.6)}</g></g>
 <g transform="translate(700 322)"><rect x="-8" y="0" width="54" height="28" rx="6" fill="#E8B070"/><path d="M-4 0 Q20 -22 42 0Z" fill="#9ED36A"/><circle cx="6" cy="-6" r="7" fill="#FF6A5A"/></g>
 </svg>`}
GB.kitchenSVG=kitchenSVG;
// 盤子樣式（每位客人換一個）
const PLATES=[{f:'#FFFFFF',s:'#BFD3E6'},{f:'#FFE8F0',s:'#F4A8C0'},{f:'#E8F6FF',s:'#8FC8EA'},{f:'#FFF4D6',s:'#E8C87A'},{f:'#EAFBEA',s:'#9AD89A'}];
const REACT=['heart','star','note','sparkle'];
function chefDecor(){const root=document.querySelector('#screen .ch5');if(!root||root.querySelector('.gb9kbg'))return;
 root.classList.add('gb9chef');root.insertAdjacentHTML('afterbegin',kitchenSVG());
 const board=root.querySelector('#ch5board');
 // 盤子和點心放大：上面空白裁掉（所有點心的圖都在 y≥60 以下，見 dev/gb29.txt）
 const sv0=root.querySelector('#ch5sv');if(sv0)sv0.setAttribute('viewBox','0 56 240 174');
 if(board&&!board.querySelector('.gb9hero')){const h=document.createElement('div');h.className='gb9hero';try{h.innerHTML=princess(S.look)}catch(e){}board.appendChild(h)}
 const g=root.querySelector('#ch5guest');
 // 客人來了：換盤子；客人吃完：隨機反應
 // 廚房小事件：鍋蓋跳一跳、吐司跳出來、小鳥停在窗台（每 7 秒一次）
 const kb=root.querySelector('.gb9kbg');if(kb&&!RM()){const evs=['ev-lid','ev-toast','ev-bird'];let li=-1;const iv=setInterval(()=>{if(!root.isConnected){clearInterval(iv);return}let i;do{i=Math.floor(Math.random()*evs.length)}while(i===li);li=i;kb.classList.add(evs[i]);setTimeout(()=>kb.classList.remove(evs[i]),evs[i]==='ev-bird'?5200:2600)},7000)}
 // 每做完一位客人（進度點多一顆）就記下食譜（lite 模式沒有 happy 動畫也記得到）
 const dt=root.querySelector('#ch5dots');if(dt){let on=0;const mo3=new MutationObserver(()=>{if(!root.isConnected){mo3.disconnect();return}const n=dt.querySelectorAll('i.on').length;if(n>on)recordDish();on=n});mo3.observe(dt,{childList:true,subtree:true,attributes:true})}
 if(g){const mo=new MutationObserver(ms=>{if(!root.isConnected){mo.disconnect();return}
   if(ms.some(m=>m.type==='childList'&&[...m.addedNodes].some(n=>n.nodeType===1&&n.nodeName.toLowerCase()==='svg'))){if(g.__mine){g.__mine=0}else if(g.querySelector('svg')){const p=rr(PLATES);root.style.setProperty('--gb9pf',p.f);root.style.setProperty('--gb9ps',p.s);g.__mine=1;newGuest(g);g.dataset.gb9=''}}
   const c=g.className;if(/\bhappy\b/.test(c)&&g.dataset.gb9!=='happy'){g.dataset.gb9='happy';chefReact(root,g)}else if(!/\bhappy\b/.test(c)&&g.dataset.gb9==='happy')g.dataset.gb9=''});
  mo.observe(g,{attributes:true,attributeFilter:['class'],childList:true})}
}
// 客人換更多動物朋友（圓潤全身的 animal()，不用 fullBody）
const CG=['bunny','bear','kitten','squirrel','owl','frog','pig','duck','dog','deer','hedgehog','penguin','panda','fox','koala','mouse','sheep','monkey','raccoon','leopardcat','elephant','otter'];
let CGQ=[];function newGuest(g){try{const ok=CG.filter(k=>{try{return !!AN[k]}catch(e){return false}});if(!ok.length){g.__mine=0;return}if(!CGQ.length)CGQ=shuf(ok);const k=CGQ.pop();g.innerHTML=animal(k);g.dataset.gk=k}catch(e){}}
function chefReact(root,g){try{const kind=rr(REACT);const fx=document.createElement('div');fx.className='gb9react k'+kind;
  const ic={heart:`<path d="M12 21 Q2 13 2 7 Q2 2 7 2 Q10 2 12 5 Q14 2 17 2 Q22 2 22 7 Q22 13 12 21Z" fill="#FF6F9A"/>`,star:`<path d="M12 1 L15 8.5 L23 9 L17 14 L19 22 L12 18 L5 22 L7 14 L1 9 L9 8.5Z" fill="#FFD24D"/>`,
   note:`<path d="M9 3 V16 A4 4 0 1 1 7 13 V5 L19 2 V14 A4 4 0 1 1 17 11 V5Z" fill="#8A6AE8"/>`,sparkle:`<path d="M12 1 Q13 10 23 12 Q13 14 12 23 Q11 14 1 12 Q11 10 12 1Z" fill="#7FD8FF"/>`}[kind];
  fx.innerHTML=Array.from({length:6},(_,i)=>`<i style="--x:${(Math.random()*80-40).toFixed(0)}px;--dl:${(i*.18).toFixed(2)}s"><svg viewBox="0 0 24 24">${ic}</svg></i>`).join('');g.appendChild(fx);
  const yum=document.createElement('b');yum.className='gb9yum';yum.textContent=rr(['好好吃！','謝謝小廚師！','吃得飽飽的！','我還要再來！']);g.appendChild(yum);
  setTimeout(()=>{fx.remove();yum.remove()},2400);
  const sv=root.querySelector('#ch5sv');if(sv&&!RM())sv.classList.add('gb9eat');setTimeout(()=>{if(sv)sv.classList.remove('gb9eat')},2200)}catch(e){console.log('gb29 react',e)}}
// 食譜收集：記下這一局做過的點心
let DISH=[];
function recordDish(){try{let st=null,mode='sand';try{const c=window.__CH31&&__CH31.state&&__CH31.state();if(c&&c.m&&c.phase!=='end')st={mode:c.m,seq:c.put||[]}}catch(e){}
  if(!st)try{st=window.__CH26&&__CH26.state&&__CH26.state()}catch(e){}
  if(!st||!st.mode){st=window.__CH5&&__CH5.state&&__CH5.state()}if(!st)return;mode=st.mode||'sand';const seq=(st.seq||st.put||[]).slice();DISH.push({mode,seq})}catch(e){}}
const ING_N={bread:'麵包',lettuce:'生菜',tomato:'番茄',cheese:'起司',egg:'蛋',straw:'草莓',banana:'香蕉',grape:'葡萄',orange:'橘子',guava:'芭樂',cucumber:'小黃瓜',mango:'芒果'};
function recipeOut(){const out=[];const root=document.querySelector('#screen .ch5');
 const icon=k=>{try{const b=root&&root.querySelector(`.ch5it[data-k="${k}"] svg`);return b?uniqIds(b.innerHTML):''}catch(e){return ''}};
 const modeBtn=m=>{try{const b=root&&root.querySelector(`.ch5opt[data-v="${m}"]`);return b?{n:(b.querySelector('b')||b).textContent.trim(),svg:uniqIds((b.querySelector('svg')||{}).outerHTML||'')}:null}catch(e){return null}};
 DISH.forEach(d=>{const mb=modeBtn(d.mode);if(d.mode==='sand'||d.mode==='fruit'){const fill=[...new Set(d.seq.filter(k=>k!=='bread'))].sort();if(!fill.length)return;
   const id=d.mode+':'+fill.join('+');const nm=fill.map(k=>ING_N[k]||'').join('')+(d.mode==='sand'?'三明治':'水果串');
   const u=uid('rc');const parts=fill.slice(0,3).map((k,i)=>`<g transform="translate(${8+i*16} ${20+(i%2)*4}) scale(.42)">${icon(k)}</g>`).join('');
   out.push([id,nm,wsvg(`<defs>${lg(u,'#FFF8EC','#FFE6C8')}</defs><rect x="2" y="2" width="60" height="60" rx="12" fill="url(#${u})"/><ellipse cx="32" cy="50" rx="24" ry="6" fill="#fff" stroke="#E8C8A0" stroke-width="1.5"/>${parts}<rect x="8" y="6" width="48" height="8" rx="4" fill="#FF9FB8" opacity=".8"/>`)])}
  else if(mb)out.push([d.mode,mb.n,mb.svg||wsvg('')])});
 const seen=new Set();return out.filter(x=>!seen.has(x[0])&&seen.add(x[0]))}
function chefEnd(){try{const r=recipeOut();DISH=[];let got=null;r.forEach(([id,n,svg])=>{const k=keep('recipe',id,n+'食譜',svg);if(k==='new'&&!got)got=[n,svg]});
  const ov=document.querySelector('.ch5ov .card');if(ov&&r.length&&!ov.querySelector('.gb9got')){const [n,svg]=got||r[0];const d=document.createElement('div');d.className='gb9got';d.innerHTML=`<span>${svg}</span><b>${got?'新食譜：':'食譜：'}${n}</b>`;const row=ov.querySelector('.row');ov.insertBefore(d,row)}}catch(e){console.log('gb29 chefEnd',e)}}
if(SCREENS.chef5){const _c=SCREENS.chef5;SCREENS.chef5=function(){DISH=[];const r=_c.apply(this,arguments);try{chefDecor()}catch(e){console.log('gb29 chef',e)}return r}}
// 結束卡出現就收食譜
new MutationObserver(ms=>{try{if(S.screen!=='chef5')return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList&&n.classList.contains('ch5ov'))setTimeout(chefEnd,30)}catch(e){}}).observe(document.getElementById('screen')||document.body,{childList:true,subtree:true});
GB.chef={react:chefReact,recipes:recipeOut,end:chefEnd,dish:()=>DISH};

/* ---------- 樣式（共用＋廚師） ---------- */
const css=document.createElement('style');css.id='gb29css';css.textContent=`
.gb9menu{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(20,16,60,.5);padding:12px;box-sizing:border-box}
.gb9mc{background:linear-gradient(180deg,rgba(60,50,140,.97),rgba(34,28,94,.97));border:2px solid #FFD98A;border-radius:32px;color:#FFF8EC;box-shadow:0 10px 30px rgba(0,0,0,.38);padding:16px 20px 18px;max-width:min(760px,100%);width:100%;box-sizing:border-box;max-height:100%;overflow:auto;text-align:center}
.gb9mc h2{margin:0 0 12px;font-size:26px;font-weight:400;color:#FFF8EC}
.gb9cards{display:grid;gap:14px;grid-template-columns:repeat(var(--n,3),minmax(0,1fr))}.gb9cards.n2{--n:2}.gb9cards.n3{--n:3}.gb9cards.n4{--n:4}
.gb9card{background:#fff;color:#3A2A55;border:4px solid #fff;border-radius:24px;box-shadow:0 4px 0 rgba(16,10,56,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 6px;min-height:44px;cursor:pointer}
.gb9card.sel{border-color:#FFC93A;box-shadow:0 0 0 3px #FFE27A,0 4px 0 rgba(16,10,56,.45)}
.gb9card .gb9ci{width:clamp(76px,14vw,150px);aspect-ratio:1;display:block}.gb9card .gb9ci svg{width:100%;height:100%;display:block}
.gb9card b{font-size:clamp(18px,2.4vw,26px);font-weight:400;margin-top:4px;white-space:nowrap}
.gb9card.gb9hop{animation:gb9hop .4s}@keyframes gb9hop{40%{transform:translateY(-8px)}}
.gb9go{display:block;margin:16px auto 0;min-width:10em;min-height:56px}.gb9go:disabled{opacity:.5}
@media (orientation:landscape) and (max-height:560px){.gb9mc{padding:8px 14px 10px}.gb9mc h2{font-size:20px;margin-bottom:6px}.gb9card .gb9ci{width:min(24vh,100px)}.gb9go{margin-top:8px;min-height:48px}.gb9card b{font-size:18px}}
@media (max-width:420px){.gb9cards{gap:8px}.gb9cards.n4,.gb9cards.n3{--n:2}.gb9card .gb9ci{width:min(26vw,100px)}.gb9mc{padding:12px 10px 14px}}
/* 會動的小生命 */
.gb9cloud{animation:gb9cl var(--d,40s) linear infinite;animation-delay:var(--dl,0s)}@keyframes gb9cl{from{transform:translateX(0)}to{transform:translateX(460px)}}
.gb9fly{animation:gb9fl var(--d,16s) linear infinite;animation-delay:var(--dl,0s)}@keyframes gb9fl{0%{transform:translate(320px,110px)}50%{transform:translate(500px,90px)}100%{transform:translate(700px,120px)}}
.gb9fly.b2{animation-name:gb9fl2}@keyframes gb9fl2{0%{transform:translate(320px,140px)}50%{transform:translate(480px,120px)}100%{transform:translate(700px,96px)}}
.gb9wing{animation:gb9wg .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes gb9wg{to{transform:scaleY(-.6)}}
.gb9flap{animation:gb9fp .35s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:right center}.gb9flap.r{transform-origin:left center}@keyframes gb9fp{to{transform:scaleX(.35)}}
.gb9steam path{animation:gb9st 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom center}.gb9steam path:nth-child(2){animation-delay:-.9s}.gb9steam path:nth-child(3){animation-delay:-1.7s}
@keyframes gb9st{0%{opacity:0;transform:translateY(10px)}40%{opacity:.85}100%{opacity:0;transform:translateY(-26px)}}
.gb9sway{animation:gb9sw 3.4s ease-in-out infinite alternate}@keyframes gb9sw{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
.gb9swing{animation:gb9sg 2.8s ease-in-out infinite alternate;animation-delay:var(--dl,0s)}@keyframes gb9sg{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.gb9glow{animation:gb9gw 3s ease-in-out infinite alternate}@keyframes gb9gw{from{opacity:.55}to{opacity:.9}}
.gb9kbg .gb9lid{transform-box:fill-box;transform-origin:center bottom}.gb9kbg.ev-lid .gb9lid{animation:gb9lid .3s ease-in-out 6 alternate}@keyframes gb9lid{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-7px) rotate(3deg)}}
.gb9kbg.ev-lid .gb9steam path{animation-duration:1.1s}
.gb9kbg .gb9toast{transform:translateY(14px)}.gb9kbg.ev-toast .gb9toast{animation:gb9tst 2.4s ease-out}@keyframes gb9tst{0%{transform:translateY(14px)}15%{transform:translateY(-26px)}30%,75%{transform:translateY(-4px)}100%{transform:translateY(14px)}}
.gb9kbg .gb9sill{opacity:0;transition:opacity .6s}.gb9kbg.ev-bird .gb9sill{opacity:1}.gb9kbg.ev-bird .gb9sb{animation:gb9sb .5s ease-in-out 6 alternate}@keyframes gb9sb{to{transform:translateY(-4px)}}
.floatsink .gb9scare .gb9surf{animation-duration:.7s}
/* 小小廚師 */
.ch5.gb9chef{position:relative;isolation:isolate}
.ch5.gb9chef>.gb9kbg{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.ch5.gb9chef .gtitle{color:#7A3A2A!important;text-shadow:0 2px 0 #FFF4E0}
.ch5.gb9chef .ch5guest{width:min(26vw,150px)}
.ch5.gb9chef .ch5guest{position:relative}
.ch5.gb9chef .ch5board{max-width:900px}
.ch5.gb9chef .ch5board svg{position:relative;z-index:1}
.ch5.gb9chef #ch5sv>ellipse:first-child{fill:var(--gb9pf,#fff);stroke:var(--gb9ps,#BFD3E6)}
.ch5.gb9chef #ch5sv{filter:drop-shadow(0 6px 4px rgba(120,70,30,.18))}
.ch5.gb9chef #ch5sv.gb9eat{animation:gb9eat 2s ease-in forwards}@keyframes gb9eat{0%,30%{opacity:1}100%{opacity:.15}}
.ch5.gb9chef .gb9hero{position:absolute;right:2%;bottom:0;height:96%;aspect-ratio:120/172;z-index:0;pointer-events:none}.ch5.gb9chef .gb9hero svg{width:100%;height:100%}
.ch5.gb9chef .ch5tray{background:rgba(255,236,210,.82);border-radius:22px 22px 0 0;box-shadow:0 -3px 10px rgba(140,90,40,.15)}
.ch5.gb9chef .ch5it{background:#FFFFFF;box-shadow:0 4px 0 #E8C8A0}
.ch5.gb9chef .ch5card{background:#FFFDF6}
.gb9react{position:absolute;left:50%;top:10%;width:0;height:0;pointer-events:none;z-index:3}
.gb9react i{position:absolute;left:var(--x);top:0;width:30px;height:30px;opacity:0;animation:gb9up 1.6s var(--dl) ease-out forwards}.gb9react i svg{width:100%;height:100%}
@keyframes gb9up{0%{opacity:0;transform:translateY(20px)}20%{opacity:1}100%{opacity:0;transform:translateY(-90px)}}
.gb9yum{position:absolute;left:62%;top:-6px;white-space:nowrap;background:#fff;color:#C8406A;font-weight:400;font-size:18px;padding:3px 12px;border-radius:999px;box-shadow:0 3px 8px rgba(120,60,60,.2);z-index:3;animation:pop .4s both}
.ch5ov .gb9got,.overlay .gb9got{display:flex;align-items:center;justify-content:center;gap:10px;margin:6px auto 10px;background:rgba(255,255,255,.14);border-radius:16px;padding:6px 14px;width:max-content;max-width:100%}
.gb9got span{width:56px;height:56px;flex:0 0 auto}.gb9got span svg{width:100%;height:100%}.gb9got b{font-weight:400;font-size:18px}
/* 開始選單：小小廚師（原本的選單，做什麼改大圖示） */
.ch5.gb9chef .ch5mc{max-width:720px}
.ch5.gb9chef #ch5modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.ch5.gb9chef #ch5modes .ch5opt{min-height:120px}
.ch5.gb9chef #ch5modes .ch5oi,.ch5.gb9chef #ch5modes .ch5opt>span:first-child{width:clamp(64px,10vw,96px)!important;height:clamp(64px,10vw,96px)!important}
.ch5.gb9chef #ch5modes .ch5opt b{font-size:clamp(18px,2.2vw,24px)!important;font-weight:400}
.ch5.gb9chef #ch5diffs .ch5opt{min-height:48px}.ch5.gb9chef #ch5diffs .ch5opt small{display:none}
@media (orientation:landscape) and (max-height:560px){.ch5.gb9chef #ch5diffs .ch5opt{min-height:44px}.ch5.gb9chef #ch5modes{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.ch5.gb9chef #ch5modes .ch5opt{min-height:84px}.ch5.gb9chef #ch5modes .ch5oi,.ch5.gb9chef #ch5modes .ch5opt>span:first-child{width:48px!important;height:48px!important}.ch5.gb9chef #ch5modes .ch5opt b{font-size:16px!important}}
@media (orientation:portrait) and (max-height:740px){.ch5.gb9chef #ch5modes{gap:6px}.ch5.gb9chef #ch5modes .ch5opt{min-height:76px}.ch5.gb9chef #ch5modes .ch5oi,.ch5.gb9chef #ch5modes .ch5opt>span:first-child{width:44px!important;height:44px!important}.ch5.gb9chef #ch5modes .ch5opt b{font-size:17px!important}.ch5.gb9chef .ch5mc{padding:10px 12px}}
@media (max-width:420px){.ch5.gb9chef #ch5modes{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (orientation:portrait) and (max-width:560px){.ch5.gb9chef .gb9hero{display:none}}
@media (prefers-reduced-motion:reduce){.gb9cloud,.gb9fly,.gb9wing,.gb9flap,.gb9steam path,.gb9sway,.gb9swing,.gb9glow,.gb9react i,.gb9card.gb9hop{animation:none!important}}
body.lite .gb9cloud,body.lite .gb9fly,body.lite .gb9wing,body.lite .gb9flap,body.lite .gb9sway,body.lite .gb9swing,body.lite .gb9glow{animation:none!important}
body.lite .gb9steam path{animation-duration:5s}
`;document.head.appendChild(css);

/* =====================================================================
 * 2. 小超市收銀台：選店（大圖示）、店裡有人走動、掃描嗶、東西掉地上要撿、小店卡收集
 * ===================================================================== */
const SHOPC={fruit:['#FF7A6A','#FFE0D8'],bakery:['#E8A060','#FFEBD2'],book:['#6FA8F0','#E2F0FF'],toy:['#B98AE8','#F2E8FF'],g27candy:['#FF8FB8','#FFE8F2'],g27flower:['#6FC06A','#E6F8E2']};
const SHOPL={fruit:L('GB29_ca_s_fruit','水果店'),bakery:L('GB29_ca_s_bakery','麵包店'),book:L('GB29_ca_s_book','文具店'),toy:L('GB29_ca_s_toy','玩具店'),g27candy:L('GB29_ca_s_candy','糖果店'),g27flower:L('GB29_ca_s_flower','花店')};
L('GB29_ca_menu','今天要開哪一家店？');
L('GB29_ca_thx','謝謝你幫我撿起來！');
L('GB29_ca_oops','哎呀，東西掉了！');
function storeSVG(k){const u=uid('st');const [c,c2]=SHOPC[k]||['#FF9A7A','#FFF0E6'];
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>${lg(u,c2,'#FFFFFF')}</defs><rect x="10" y="28" width="80" height="64" rx="8" fill="url(#${u})"/><rect x="10" y="84" width="80" height="8" rx="4" fill="${c}" opacity=".5"/>
 <path d="M6 30 Q6 16 18 16 H82 Q94 16 94 30Z" fill="${c}"/>${[0,1,2,3,4,5].map(i=>`<path d="M${6+i*14.67} 30 q7.3 10 14.67 0" fill="${i%2?c:'#FFFFFF'}"/>`).join('')}${hi(22,22,8,2,0,.5)}
 <rect x="62" y="50" width="20" height="42" rx="4" fill="${c}" opacity=".85"/><circle cx="78" cy="72" r="2" fill="#FFF6D0"/></svg>`}
function shopCard(k){const C=window.__P24&&__P24.CA24;const it=C&&C.shop[k]&&C.shop[k].it;const e=it&&it[0]&&it[0][0];
 let a='';try{a=e?art(e):''}catch(x){}
 return `<span class="gb9shop">${storeSVG(k)}<i>${a}</i></span>`}
GB.storeSVG=storeSVG;
function caDecor(){const f=document.querySelector('#screen .cashier .cfloor');if(!f||f.querySelector('.gb9walk'))return;
 const ks=shuf(['pig','bunny','bear','duck','kitten','mouse','dog','squirrel','panda','fox','koala','penguin'].filter(k=>{try{return !!AN[k]}catch(e){return false}})).slice(0,3);
 const w=document.createElement('div');w.className='gb9walk';w.setAttribute('aria-hidden','true');
 w.innerHTML=ks.map((k,i)=>{let a='';try{a=animal(k)}catch(e){}return `<span class="gb9wk${i%2?' rev':''}" style="--d:${(20+i*7)}s;--dl:${-(i*9+3)}s;--b:${[30,34,27][i]}%"><span class="gb9wb">${a}<i class="gb9cart"><svg viewBox="0 0 40 30"><path d="M2 4 H8 L12 20 H34 L37 8 H10" fill="none" stroke="#8A94A8" stroke-width="2.6" stroke-linejoin="round"/><circle cx="15" cy="26" r="3" fill="#6A7080"/><circle cx="31" cy="26" r="3" fill="#6A7080"/><rect x="13" y="6" width="8" height="8" rx="2" fill="#FFB03A"/><rect x="22" y="4" width="8" height="10" rx="2" fill="#7FD0FF"/></svg></i></span></span>`}).join('');
 const bg=f.querySelector('svg.bg');if(bg)bg.after(w);else f.prepend(w);
 const ct=document.getElementById('ctable');if(!ct)return;let drops=0,rnd=0,last='';
 const mo=new MutationObserver(()=>{if(!ct.isConnected){mo.disconnect();return}const its=[...ct.querySelectorAll('.citem')];const sig=its.map(x=>x.textContent).join('|');if(!its.length||sig===last)return;last=sig;rnd++;
  // 掃描嗶：一樣一樣亮一下
  its.forEach((el,i)=>setTimeout(()=>{if(!el.isConnected)return;el.classList.remove('gb9scan');void el.offsetWidth;el.classList.add('gb9scan');try{tone(1320,0,.07,'square',.04)}catch(e){}},500+i*380));
  // 東西掉地上（每局最多 2 次，不在第一題）
  const old=f.querySelector('.gb9drop');if(old)old.remove();
  if(rnd>1&&drops<2&&Math.random()<.45){drops++;setTimeout(()=>{if(ct.isConnected)dropThing(f)},1600)}});
 mo.observe(ct,{childList:true,subtree:true})}
const DROPS=[['umbrella',L('GB29_ca_d_umb','雨傘'),u=>`<defs>${lg(u,'#FF9FB8','#E8607A')}</defs><path d="M6 30 Q8 8 32 8 Q56 8 58 30 Q52 26 45 30 Q39 26 32 30 Q25 26 19 30 Q12 26 6 30Z" fill="url(#${u})"/><path d="M32 8 V50 Q32 56 26 56 Q22 56 22 52" stroke="#8A5A7A" stroke-width="3" fill="none" stroke-linecap="round"/>${hi(20,16,6,2.4)}`],
 ['hat',L('GB29_ca_d_hat','帽子'),u=>`<defs>${lg(u,'#FFE27A','#F2B83A')}</defs><ellipse cx="32" cy="42" rx="26" ry="8" fill="url(#${u})"/><path d="M16 42 Q16 18 32 18 Q48 18 48 42Z" fill="url(#${u})"/><rect x="16" y="34" width="32" height="6" fill="#FF8FB8"/>${hi(24,26,3,6,0,.5)}`],
 ['scarf',L('GB29_ca_d_scarf','手帕'),u=>`<defs>${lg(u,'#B8E4FF','#7CC4F0')}</defs><path d="M10 14 H54 V50 H10Z" fill="url(#${u})" transform="rotate(-8 32 32)"/>${[18,28,38,48].map(x=>`<circle cx="${x}" cy="${x%20+20}" r="3" fill="#fff" opacity=".8"/>`).join('')}`],
 ['keyring',L('GB29_ca_d_key','鑰匙圈'),u=>`<defs>${rg(u,'#FFD8E8','#FF8FB8')}</defs><circle cx="22" cy="22" r="10" fill="none" stroke="#C8CCE0" stroke-width="3.4"/><path d="M30 30 L40 40" stroke="#C8CCE0" stroke-width="3"/><circle cx="44" cy="44" r="12" fill="url(#${u})"/>${eye(40,42,1.8)}${eye(48,42,1.8)}<path d="M41 48 Q44 51 47 48" stroke="#C8406A" stroke-width="1.4" fill="none"/>`]];
function dropThing(f){if(RM()&&false)return;const d=rr(DROPS);const u=uid('dr');const b=document.createElement('button');b.className='gb9drop';b.setAttribute('aria-label','撿起'+d[1]);
 b.innerHTML=`<svg viewBox="0 0 64 64">${d[2](u)}</svg><b>${T29.GB29_ca_oops}</b>`;f.appendChild(b);try{sfx('pop')}catch(e){}
 b.onclick=()=>{if(b.dataset.ok)return;b.dataset.ok=1;try{sfx('ding22')}catch(e){};b.classList.add('ok');const bb=b.querySelector('b');if(bb)bb.textContent=T29.GB29_ca_thx;sayL([T29.GB29_ca_thx]);try{burstEl(b,14)}catch(e){}setTimeout(()=>b.remove(),900)}}
GB.ca={drop:()=>{const f=document.querySelector('#screen .cashier .cfloor');if(f)dropThing(f)}};
function caEndKeep(ov){try{const k=window.__P24&&__P24.ca&&__P24.ca()&&__P24.ca().shop;const C=__P24.CA24;if(!k||!C.shop[k])return;const n=C.shop[k].n;
  const r=keep('shop',k,n+'小店卡',`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${storeSVG(k).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`);
  const card=ov.querySelector('.card');if(card&&!card.querySelector('.gb9got')){const d=document.createElement('div');d.className='gb9got';d.innerHTML=`${shopCard(k)}<b>${r==='new'?'新的小店卡：':'小店卡：'}${n}</b>`;const row=card.querySelector('.row');card.insertBefore(d,row)}}catch(e){console.log('gb29 caEnd',e)}}
if(SCREENS.cashier){const _ca=SCREENS.cashier;
 SCREENS.cashier=function(){
  if(window.__gb29caGo||window.__ca24shop){window.__gb29caGo=0;const r=_ca.apply(this,arguments);try{caDecor()}catch(e){console.log('gb29 ca',e)}return r}
  const C=window.__P24&&__P24.CA24;if(!C)return _ca.apply(this,arguments);
  let ks=Object.keys(C.shop);const st=(V2.gb29=V2.gb29||{});const lastK=st.caLast;ks=shuf(ks.filter(k=>k!==lastK)).slice(0,3);
  let bgs='';try{window.__mkPlain=1;bgs=sbg('market')}catch(e){}finally{window.__mkPlain=0}
  screen.innerHTML=`<div class="dball cashier gb9pre"><div class="phead"><button class="btn2 small p88back" id="cback">回遊樂園</button><h2 class="gtitle">小超市收銀台</h2><span class="phsp"></span></div><div class="cfloor gb9prefloor"><svg class="bg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${bgs}</svg></div></div>`;
  const root=screen.querySelector('.cashier');screen.querySelector('#cback').onclick=()=>{try{hush()}catch(e){}go('park')};
  bigMenu(root,{title:T29.GB29_ca_menu,ask:T29.GB29_ca_menu,cards:ks.map(k=>({k,name:C.shop[k].n,svg:shopCard(k),line:SHOPL[k]}))}).then(k=>{if(S.screen!=='cashier'||!root.isConnected)return;
   st.caLast=k;try{save2()}catch(e){}window.__ca24shop=k;try{SCREENS.cashier()}finally{window.__ca24shop=null}})}}
new MutationObserver(ms=>{try{if(S.screen!=='cashier')return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList&&n.classList.contains('overlay')&&n.querySelector('#cagain'))setTimeout(()=>caEndKeep(n),30)}catch(e){}}).observe(document.getElementById('screen')||document.body,{childList:true,subtree:true});
{const st=document.createElement('style');st.textContent=`
.gb9shop{position:relative;display:block;width:100%;height:100%}.gb9shop>svg{position:absolute;inset:0;width:100%;height:100%}.gb9shop>i{position:absolute;left:16%;top:44%;width:40%;height:44%}.gb9shop>i svg{width:100%;height:100%}
.gb9got .gb9shop{width:56px;height:56px}
.cashier.gb9pre .cfloor{flex:1 1 auto}
.cashier .gb9walk{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.cashier .gb9wk{position:absolute;bottom:var(--b,30%);left:-20%;height:20%;aspect-ratio:1;animation:gb9wk var(--d,22s) linear infinite;animation-delay:var(--dl,0s);opacity:.92}
.cashier .gb9wk.rev{animation-name:gb9wkr}.cashier .gb9wk.rev .gb9wb{transform:scaleX(-1)}
@keyframes gb9wk{from{left:-22%}to{left:112%}}@keyframes gb9wkr{from{left:112%}to{left:-22%}}
.cashier .gb9wb{position:relative;display:block;width:100%;height:100%;animation:gb9bob .5s ease-in-out infinite alternate}.cashier .gb9wb>svg{width:100%;height:100%}
@keyframes gb9bob{to{translate:0 -5%}}
.cashier .gb9cart{position:absolute;left:62%;bottom:2%;width:62%}.cashier .gb9cart svg{width:100%;height:auto;display:block}
.cashier .citem.gb9scan{animation:gb9scan .45s}.cashier .citem.gb9scan .ce{box-shadow:0 0 0 3px #FF6A6A55;border-radius:12px}
@keyframes gb9scan{0%{filter:none}30%{filter:drop-shadow(0 0 6px #FF4A4A)}100%{filter:none}}
.cashier .gb9drop{position:absolute;left:18%;bottom:3%;width:clamp(64px,9vw,92px);aspect-ratio:1;border:0;background:rgba(255,255,255,.7);border-radius:50%;padding:8px;z-index:4;box-shadow:0 0 0 4px #FFE27A,0 0 18px #FFD24D;animation:gb9fall .7s cubic-bezier(.3,1.4,.5,1) both;cursor:pointer}
.cashier .gb9drop svg{width:100%;height:100%;display:block}
.cashier .gb9drop b{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#C8406A;font-weight:400;font-size:16px;padding:2px 10px;border-radius:999px;margin-bottom:4px;box-shadow:0 2px 6px rgba(0,0,0,.15)}
.cashier .gb9drop.ok{animation:gb9pick .9s ease-in forwards}
@keyframes gb9fall{0%{transform:translateY(-140px) rotate(-30deg);opacity:0}60%{opacity:1}100%{transform:none}}
@keyframes gb9pick{to{transform:translate(-20px,-160px);opacity:0}}
@media (prefers-reduced-motion:reduce){.cashier .gb9wk,.cashier .gb9wb{animation:none!important}.cashier .gb9wk{display:none}}
body.lite .cashier .gb9wb{animation:none}body.lite .cashier .gb9wk:nth-child(n+2){display:none}
`;document.head.appendChild(st)}

/* =====================================================================
 * 3. 浮沉小水盆：大水箱、9 樣新東西、每局 8 樣、慢慢沉或漂、「讓它浮起來」挑戰、水盆圖鑑
 * ===================================================================== */
const FSA={
 twig:u=>`<defs>${lg(u,'#C8905A','#8E5A30')}</defs><path d="M6 44 Q22 36 34 34 Q46 30 58 18" stroke="url(#${u})" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M30 35 Q28 24 22 18 M44 29 Q50 34 54 42" stroke="url(#${u})" stroke-width="4.4" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="15" rx="7" ry="4" fill="#7FCB6A" transform="rotate(-30 20 15)"/><ellipse cx="56" cy="45" rx="6" ry="3.6" fill="#9ED88A" transform="rotate(40 56 45)"/>${hi(24,36,4,1.4,-15,.5)}`,
 coconut:u=>`<defs>${rg(u,'#B07A4A','#6E4424')}</defs><circle cx="32" cy="34" r="22" fill="url(#${u})"/>${[[24,24],[32,20],[40,24]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="3.4" fill="#4A2A14"/>`).join('')}<path d="M14 36 Q20 40 18 46 M48 30 Q46 38 50 42 M26 50 Q32 46 38 52" stroke="#8E5A30" stroke-width="1.6" fill="none" opacity=".6"/>${hi(22,26,5,3,-30,.35)}`,
 chop:u=>`<defs>${lg(u,'#F6DCA8','#D8B070',1,0)}</defs><g transform="rotate(-28 32 32)"><rect x="8" y="26" width="50" height="5" rx="2.4" fill="url(#${u})"/><rect x="8" y="34" width="50" height="5" rx="2.4" fill="url(#${u})"/><rect x="8" y="26" width="12" height="5" rx="2" fill="#FF8FB8"/><rect x="8" y="34" width="12" height="5" rx="2" fill="#FF8FB8"/></g>`,
 lemon:u=>`<defs>${rg(u,'#FFF4A0','#F2CC2A')}</defs><path d="M8 34 Q8 16 32 14 Q56 16 56 34 Q56 50 32 52 Q8 50 8 34Z" fill="url(#${u})"/><path d="M6 34 L10 32 L10 36Z M58 34 L54 32 L54 36Z" fill="#E8C020"/><path d="M30 14 Q34 6 42 8 Q38 14 30 14Z" fill="#6FC06A"/>${hi(22,24,6,3)}`,
 nail:u=>`<defs>${lg(u,'#E2E6EE','#9AA2B4',1,0)}</defs><g transform="rotate(-35 32 32)"><rect x="20" y="10" width="24" height="6" rx="2.4" fill="url(#${u})"/><path d="M29 16 H35 V48 L32 58 L29 48Z" fill="url(#${u})"/><path d="M30 18 V46" stroke="#fff" stroke-width="1.4" opacity=".7"/></g>`,
 fork:u=>`<g transform="rotate(-35 32 32)"><path d="M24 6 V18 Q24 26 32 26 Q40 26 40 18 V6" stroke="#B8C0D0" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M29 6 V20 M35 6 V20" stroke="#B8C0D0" stroke-width="3" stroke-linecap="round"/><path d="M32 26 V58" stroke="#A8B0C4" stroke-width="6" stroke-linecap="round"/><path d="M31 30 V54" stroke="#fff" stroke-width="1.4" opacity=".8" stroke-linecap="round"/></g>`,
 bell:u=>`<defs>${rg(u,'#FFF0A8','#E0AA2A')}</defs><circle cx="32" cy="10" r="4" fill="none" stroke="#E0AA2A" stroke-width="2.4"/><path d="M14 46 Q14 14 32 14 Q50 14 50 46Z" fill="url(#${u})"/><rect x="10" y="44" width="44" height="6" rx="3" fill="#E8B83A"/><circle cx="32" cy="54" r="4.4" fill="#C8902A"/>${hi(24,26,3,7,15,.6)}`,
 lock:u=>`<defs>${lg(u,'#FFD27A','#E8A03A')}</defs><path d="M20 30 V20 Q20 8 32 8 Q44 8 44 20 V30" stroke="#B8C0D0" stroke-width="5" fill="none"/><rect x="12" y="28" width="40" height="28" rx="7" fill="url(#${u})"/><circle cx="32" cy="40" r="4" fill="#8A5A1A"/><rect x="30.6" y="40" width="2.8" height="8" rx="1.2" fill="#8A5A1A"/>${hi(19,34,2,5,0,.6)}`,
 brick:u=>`<defs>${lg(u,'#F28A6A','#C8583A')}</defs><path d="M8 26 L20 16 H58 L46 26Z" fill="#F6A68A"/><path d="M46 26 L58 16 V38 L46 48Z" fill="#B04A30"/><rect x="8" y="26" width="38" height="22" fill="url(#${u})"/><path d="M8 37 H46 M20 26 V37 M34 37 V48" stroke="#E8B8A0" stroke-width="1.6"/>`};
const FS29=[['gb29twig','小樹枝',1,-.16,'twig',L('GB29_fs_x_twig','乾乾的小樹枝是木頭，很輕，會浮在水上！')],
 ['gb29coco','椰子',1,.02,'coconut',L('GB29_fs_x_coco','椰子的外皮裡有好多纖維和空氣，會浮起來！')],
 ['gb29chop','竹筷子',1,-.2,'chop',L('GB29_fs_x_chop','竹筷子是竹子做的，很輕，會浮起來！')],
 ['gb29lemon','檸檬',1,0,'lemon',L('GB29_fs_x_lemon','檸檬皮裡有小小的空氣，會浮起來！')],
 ['gb29nail','鐵釘',0,0,'nail',L('GB29_fs_x_nail','鐵釘是鐵做的，比水重，會沉下去！')],
 ['gb29fork','鐵叉子',0,0,'fork',L('GB29_fs_x_fork','鐵叉子是鐵做的，會沉下去！')],
 ['gb29bell','小鈴鐺',0,0,'bell',L('GB29_fs_x_bell','小鈴鐺是金屬做的，會沉下去！')],
 ['gb29lock','鎖頭',0,0,'lock',L('GB29_fs_x_lock','鎖頭小小的，可是很重，會沉下去！')],
 ['gb29brick','磚塊',0,0,'brick',L('GB29_fs_x_brick','磚塊又硬又重，會沉下去！')]];
FS29.forEach(([id,n,f])=>{L('GB29_fs_q_'+id.slice(4),n+'，會浮起來，還是沉下去？');L('GB29_fs_a_'+id.slice(4),n+'會'+(f?'浮起來':'沉下去')+'！')});
// 新東西要「題目、答案、小知識」三句都錄好才出現（跟 m97 一樣）；測試用 window.__gb29fsAll=1 全部出現
function fs29Sync(){try{FS29.forEach(([id,n,f,o,a,fact])=>{const i=FS_ITEMS.findIndex(x=>x[0]===id);const ok=window.__gb29fsAll||(rec(fsQ([id,n,f]))&&rec(fsA([id,n,f]))&&rec(fact));
  if(ok){if(i<0)FS_ITEMS.push([id,n,f,o,FSA[a](uid('f'))]);FS_EXTRA[id]=fact}else if(i>=0)FS_ITEMS.splice(i,1)})}catch(e){console.log('gb29 fs sync',e)}}
{const _fr=fsRounds;fsRounds=function(){fs29Sync();return _fr.apply(this,arguments)}}
fs29Sync();
// 大水箱（300×200，跟原本一樣：水面 y=70、水底 y=184）
function tankBack(){const u=uid('tk');
 const weed=(x,h,c,d)=>`<g class="gb9weed" style="transform-origin:${x}px 186px;--dl:${d}s"><path d="M${x} 186 Q${x-8} ${186-h*.35} ${x+2} ${186-h*.6} Q${x+10} ${186-h*.85} ${x+1} ${186-h}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>${[.3,.55,.8].map((k,i)=>`<ellipse cx="${x+(i%2?6:-5)}" cy="${186-h*k}" rx="6" ry="2.8" fill="${c}" transform="rotate(${i%2?-30:30} ${x+(i%2?6:-5)} ${186-h*k})"/>`).join('')}</g>`;
 const fish=(c1,c2,cls,y)=>`<g class="gb9fish ${cls}" style="--y:${y}px"><g class="gb9fb"><g transform="scale(1.5)"><path d="M-2 0 L-12 -6 L-10 0 L-12 6Z" fill="${c2}"/><ellipse cx="4" cy="0" rx="10" ry="6.4" fill="${c1}"/><path d="M2 -6 Q6 -10 9 -5" fill="${c2}"/>${eye(9,-1,1.6)}${hi(3,-3,3,1.2,0,.6)}</g></g></g>`;
 return `<svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><defs>${lg(u+'w','#AEE6FF','#3E9ED8')}${lg(u+'s','#F6E2B8','#E2C08A')}${lg(u+'r','#FFFFFF','#FFFFFF')}</defs>
 <rect x="8" y="8" width="284" height="184" rx="20" fill="#EAF8FF" fill-opacity=".6" stroke="#9FD0EA" stroke-width="3"/>
 <clipPath id="${u}c"><path d="M10 70 Q75 64 150 70 Q225 76 290 70 V172 Q290 190 272 190 H28 Q10 190 10 172Z"/></clipPath>
 <g clip-path="url(#${u}c)"><rect x="0" y="60" width="300" height="140" fill="url(#${u}w)" opacity=".85"/>
  <g class="gb9ray">${[[60,40],[130,30],[200,44]].map(([x,w])=>`<path d="M${x} 66 L${x+w} 66 L${x+w+40} 196 L${x+10} 196Z" fill="#FFFFFF" opacity=".16"/>`).join('')}</g>
  <path d="M10 178 Q60 168 110 176 Q170 166 220 176 Q260 170 292 176 V200 H10Z" fill="url(#${u}s)"/>
  ${weed(26,70,'#3FAE6A',0)}${weed(40,48,'#6FCB7A',-1.2)}${weed(266,78,'#3FAE6A',-.6)}${weed(252,52,'#8FD88A',-1.8)}${weed(280,40,'#6FCB7A',-2.4)}
  <ellipse cx="74" cy="182" rx="16" ry="8" fill="#A8B0C0"/><ellipse cx="70" cy="179" rx="6" ry="2.4" fill="#D8DEE8"/><ellipse cx="94" cy="186" rx="10" ry="5" fill="#C8B8D8"/>
  <ellipse cx="214" cy="184" rx="14" ry="7" fill="#B8C4D0"/><ellipse cx="232" cy="188" rx="8" ry="4" fill="#E8C8A8"/>
  <path d="M184 186 l-6 -8 q2 -6 6 -6 q4 0 6 6Z" fill="#FFB8C8"/><path d="M120 188 l3 -6 l3 6 l6 1 l-5 4 l2 6 l-6 -3 l-6 3 l2 -6 l-5 -4Z" fill="#FFA888" transform="translate(-6 -6)"/>
  ${fish('#FF9A5A','#FFC27A','f1',104)}${fish('#7FC8FF','#B8E4FF','f2',132)}${fish('#FF8FB8','#FFC8DC','f3',156)}
  <g class="gb9bubs">${[0,1,2,3,4].map(i=>`<circle cx="${238+(i%2)*4}" cy="180" r="${2+i%3}" fill="none" stroke="#fff" stroke-width="1.2" style="--dl:${-i*.7}s"/>`).join('')}</g></g></svg>`}
function tankFront(){return `<svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
 <path d="M10 70 Q75 64 150 70 Q225 76 290 70 V172 Q290 190 272 190 H28 Q10 190 10 172Z" fill="#7FCDF0" opacity=".14"/>
 <clipPath id="gb9sfc"><rect x="10" y="56" width="280" height="30"/></clipPath>
 <g clip-path="url(#gb9sfc)"><path class="gb9surf" d="M-290 70 Q-252 64 -215 70 T-140 70 T-65 70 T10 70 T85 70 T160 70 T235 70 T310 70 T385 70" stroke="#FFFFFF" stroke-width="3.2" fill="none" opacity=".9"/></g>
 <rect x="8" y="8" width="284" height="184" rx="20" fill="none" stroke="#FFFFFF" stroke-width="4" opacity=".75"/>
 <path d="M28 24 V150" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".45"/><path d="M42 24 V70" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".4"/>
 <rect x="0" y="0" width="300" height="14" rx="7" fill="#9FD0EA"/><rect x="2" y="2" width="296" height="5" rx="2.5" fill="#FFFFFF" opacity=".7"/></svg>`}
GB.tank={back:tankBack,front:tankFront};
let FSMODE='guess',FSLOG=[];
function fsDecor(){const tk=document.querySelector('#screen .floatsink #ftank');if(!tk||tk.dataset.gb9)return;tk.dataset.gb9=1;
 const root=tk.closest('.floatsink');root.classList.add('gb9fs');
 const b=tk.querySelector('.fback'),f=tk.querySelector('.ffront');if(b)b.innerHTML=tankBack();if(f)f.innerHTML=tankFront();
 const fx=tk.querySelector('#ffx');if(fx){const mo=new MutationObserver(()=>{if(!tk.isConnected){mo.disconnect();return}if(fx.querySelector('.frip')&&!tk.classList.contains('gb9scare')){tk.classList.add('gb9scare');
   // 多一點水花
   fx.insertAdjacentHTML('beforeend',[-1.4,-.9,-.3,.4,.9,1.5].map((d,k)=>`<b class="fdrop gb9dr" style="top:${fx.querySelector('.frip').style.top};--dx:${d*46}px;--dl:${(k*.03).toFixed(2)}s"></b>`).join(''));
   setTimeout(()=>tk.classList.remove('gb9scare'),1600)}});mo.observe(fx,{childList:true})}
 // 記下這局看過的東西（水盆圖鑑）
 const fn=root.querySelector('#fname'),fi=root.querySelector('#fitem');if(fn&&fi){const mo2=new MutationObserver(()=>{if(!fn.isConnected){mo2.disconnect();return}const n=fn.textContent.trim();if(!n)return;
   const it=[...FS_ITEMS,...((window.__m97&&__m97.FS_NEW)||[])].find(x=>x[1]===n);const id=it?it[0]:n;if(!FSLOG.some(x=>x.id===id))FSLOG.push({id,n,svg:fi.innerHTML})});mo2.observe(fn,{childList:true,subtree:true,characterData:true})}}
function fsKeepEnd(ov){try{if(!ov.__gb9){let nw=0,first=null;FSLOG.forEach(x=>{const svg=x.svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');const r=keep('float',x.id,x.n,svg);if(r==='new'){nw++;if(!first)first=x}});
   const x=first||FSLOG[FSLOG.length-1];ov.__gb9=x?`<span>${x.svg}</span><b>${nw?'水盆圖鑑多了 '+nw+' 樣！':'水盆圖鑑：'+x.n}</b>`:'';FSLOG=[]}
  // 別的 mod 會重畫結束卡，所以晚一點再補一次
  const html=ov.__gb9;const put=()=>{if(!html)return;const ag=document.querySelector('#fagain,#gb9again');const row=ag&&ag.closest('.row')||ag&&ag.parentElement;const card=row&&row.parentElement;if(!card||card.querySelector('.gb9got'))return;const d=document.createElement('div');d.className='gb9got';d.innerHTML=html;card.insertBefore(d,row)};
  put();setTimeout(put,500);setTimeout(put,1500)}catch(e){console.log('gb29 fsKeep',e)}}
new MutationObserver(ms=>{try{if(S.screen!=='floatsink')return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&n.classList&&n.classList.contains('overlay')&&n.querySelector('#fagain')){document.querySelectorAll('.floatsink .p24fsf').forEach(c=>c.classList.remove('on'));setTimeout(()=>fsKeepEnd(n),30)}}catch(e){}}).observe(document.getElementById('screen')||document.body,{childList:true,subtree:true});
L('GB29_fs_menu','今天要玩什麼？');
const FSC={guess:L('GB29_fs_m_guess','猜一猜'),lift:L('GB29_fs_m_lift','讓它浮起來')};
const menuArt={guess:()=>{const u=uid('mg');return `<svg viewBox="0 0 100 100"><defs>${lg(u,'#BDEBFF','#5FB4E8')}</defs><rect x="8" y="30" width="84" height="62" rx="14" fill="url(#${u})"/><path d="M8 44 Q29 38 50 44 Q71 50 92 44" stroke="#fff" stroke-width="3" fill="none"/><circle cx="34" cy="40" r="11" fill="#FFD24D"/><circle cx="66" cy="80" r="10" fill="#9AA0B0"/><path d="M34 6 L44 20 H38 V26 H30 V20 H24Z" fill="#FF7A5A"/><path d="M66 66 L76 52 H70 V46 H62 V52 H56Z" fill="#5A7AE8"/><text x="84" y="26" font-size="24" fill="#8A6AE8" text-anchor="middle" font-weight="700">?</text></svg>`},
 lift:()=>{const u=uid('ml');return `<svg viewBox="0 0 100 100"><defs>${lg(u,'#BDEBFF','#5FB4E8')}${lg(u+'b','#E8B070','#B8783E')}</defs><rect x="8" y="34" width="84" height="58" rx="14" fill="url(#${u})"/><path d="M8 48 Q29 42 50 48 Q71 54 92 48" stroke="#fff" stroke-width="3" fill="none"/><path d="M24 44 H76 L68 58 H32Z" fill="url(#${u}b)"/><circle cx="50" cy="36" r="9" fill="#9AA0B0"/><ellipse cx="47" cy="33" rx="3" ry="2" fill="#C8CDD8"/>${[[20,14],[80,18],[50,8]].map(([x,y])=>`<path d="M${x} ${y-7} Q${x+1} ${y-1} ${x+7} ${y} Q${x+1} ${y+1} ${x} ${y+7} Q${x-1} ${y+1} ${x-7} ${y} Q${x-1} ${y-1} ${x} ${y-7}Z" fill="#FFD24D"/>`).join('')}</svg>`}};
if(SCREENS.floatsink){const _fs=SCREENS.floatsink;
 SCREENS.floatsink=function(){
  if(window.__gb29fsGo){window.__gb29fsGo=0;try{FS_N=8}catch(e){}FSLOG=[];window.__gb29slow=1.5;const r=_fs.apply(this,arguments);try{fsDecor()}catch(e){console.log('gb29 fs',e)}return r}
  const bgk=CHBG.lab?'lab':'market';let bgs='';try{window.__mkPlain=1;window.__mkVeil=1;bgs=sbg(bgk)}catch(e){}finally{window.__mkPlain=0;window.__mkVeil=0}
  screen.innerHTML=`<div class="dball floatsink gb9fs gb9pre"><div class="phead"><button class="btn2 small p88back" id="fback">回遊樂園</button><h2 class="gtitle">浮沉小水盆</h2><span class="phsp"></span></div><div class="fscene"><svg class="bg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${bgs}</svg><div class="ftank" id="ftank"><div class="fback">${tankBack()}</div><div class="ffront">${tankFront()}</div></div></div></div>`;
  const root=screen.querySelector('.floatsink');screen.querySelector('#fback').onclick=()=>{try{hush()}catch(e){}go('park')};
  const st=(V2.gb29=V2.gb29||{});
  bigMenu(root,{title:T29.GB29_fs_menu,ask:T29.GB29_fs_menu,sel:st.fsLast,cards:['guess','lift'].map(k=>({k,name:FSC[k],svg:menuArt[k](),line:FSC[k]}))}).then(k=>{if(S.screen!=='floatsink'||!root.isConnected)return;
   st.fsLast=k;try{save2()}catch(e){}if(k==='lift')fsLift();else{window.__gb29fsGo=1;SCREENS.floatsink()}})}}
/* ---------- 讓它浮起來 ---------- */
const HELP={boat:{n:L('GB29_fs_h_boat','小木船'),ok:1,top:-.46,x:L('GB29_fs_hx_boat','小木船裡面有空氣，可以載著東西浮在水上！'),
  a:u=>`<defs>${lg(u,'#F2C890','#B8783E')}</defs><path d="M4 30 H60 L50 50 Q48 54 44 54 H20 Q16 54 14 50Z" fill="url(#${u})"/><path d="M4 30 H60" stroke="#FFE2B8" stroke-width="3" stroke-linecap="round"/><path d="M14 40 H50" stroke="#9A6030" stroke-width="1.6" opacity=".6"/>${hi(16,36,5,1.6,0,.5)}`},
 board:{n:L('GB29_fs_h_board','浮板'),ok:1,top:-.4,x:L('GB29_fs_hx_board','浮板裡面有好多小小的空氣，放上去也會浮起來！'),
  a:u=>`<defs>${lg(u,'#7FD8FF','#3AA8E8')}</defs><rect x="4" y="34" width="56" height="16" rx="8" fill="url(#${u})"/><path d="M10 40 H54" stroke="#FFE27A" stroke-width="3" stroke-linecap="round"/>${hi(14,38,5,1.6,0,.6)}`},
 ring:{n:L('GB29_fs_h_ring','游泳圈'),ok:1,top:-.38,x:L('GB29_fs_hx_ring','游泳圈裡面裝滿空氣，可以讓東西浮起來！'),
  a:u=>`<ellipse cx="32" cy="42" rx="27" ry="11" fill="none" stroke="#FF7A7A" stroke-width="9"/>${[0,1,2,3].map(i=>`<path d="M${[8,24,40,56][i]} ${[42,32,32,42][i]-1} l3 2" stroke="#fff" stroke-width="9"/>`).join('')}${hi(18,36,5,1.6,-10,.6)}`},
 rock:{n:L('GB29_fs_h_rock','大石頭'),ok:0,x:L('GB29_fs_hx_rock','大石頭也會沉下去，再試試別的！'),
  a:u=>`<defs>${rg(u,'#C8CDD8','#7A8090')}</defs><path d="M8 46 Q4 28 22 22 Q38 16 52 26 Q62 36 54 48 Q46 56 30 56 Q12 56 8 46Z" fill="url(#${u})"/>${hi(20,32,6,2.4)}`},
 spoon:{n:L('GB29_fs_h_spoon','鐵湯匙'),ok:0,x:L('GB29_fs_hx_spoon','鐵湯匙也會沉下去，再試試別的！'),
  a:u=>{try{const it=FS_ITEMS.find(x=>x[0]==='spoon');if(it)return it[4]}catch(e){}return `<path d="M32 10 V54" stroke="#A8B0C4" stroke-width="6" stroke-linecap="round"/>`}}};
L('GB29_fs_l_intro','東西沉下去了，我們來想辦法，讓它浮起來！');
L('GB29_fs_l_ask','用什麼可以讓它浮起來？');
L('GB29_fs_l_yay','浮起來了！');
L('GB29_fs_l_end','你想到好多辦法！');
Object.keys(HELP).forEach(k=>{const a0=HELP[k].a;HELP[k].a=u=>{const s=window.PROP5&&PROP5.on()?PROP5.inner('h_'+k):'';return s||a0(u)}});
let lfTok=0;
function fsLift(){const tok=++lfTok;const live=()=>tok===lfTok&&S.screen==='floatsink';const N=4;
 const bgk=CHBG.lab?'lab':'market';let bgs='';try{window.__mkPlain=1;window.__mkVeil=1;bgs=sbg(bgk)}catch(e){}finally{window.__mkPlain=0;window.__mkVeil=0}
 screen.innerHTML=`<div class="dball floatsink gb9fs gb9lift"><div class="phead"><button class="btn2 small p88back" id="fback">回遊樂園</button><h2 class="gtitle">讓它浮起來</h2><span class="phsp"></span></div>
  <div class="fscene"><svg class="bg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${bgs}</svg><div class="fhelp">${(()=>{try{return animal('duck')}catch(e){return ''}})()}</div><div class="fme">${princess(S.look)}</div>
   <div class="ftank" id="ftank"><div class="fback">${tankBack()}</div><div class="gb9hp" id="gb9hp"></div><div class="fitem" id="fitem"></div><div class="ffx" id="ffx"></div><div class="ffront">${tankFront()}</div></div><div class="fname" id="fname"></div></div>
  <div class="dnotes" id="fnotes">${Array.from({length:N},(_,k)=>`<i data-k="${k}">★</i>`).join('')}</div><div class="dq" id="fq"><p class="dtip">${T29.GB29_fs_l_intro}</p></div></div>`;
 const q=screen.querySelector('#fq'),fi=screen.querySelector('#fitem'),hp=screen.querySelector('#gb9hp'),tank=screen.querySelector('#ftank'),fname=screen.querySelector('#fname'),fx=screen.querySelector('#ffx');
 screen.querySelector('#fback').onclick=()=>{lfTok++;try{hush()}catch(e){}go('park')};
 const calm=RM();const geo=()=>{const h=tank.clientHeight,s=fi.clientHeight;return {h,s,surf:h*70/200,bot:h*184/200-s*.5}};
 const put=(el,y,rot=0)=>{el.style.transform=`translate(-50%,${(y-el.clientHeight/2).toFixed(1)}px) rotate(${rot}deg)`};
 const mv=(el,y0,y1,ms,rot=0)=>calm?(put(el,y1,rot),Promise.resolve()):el.animate([{transform:`translate(-50%,${(y0-el.clientHeight/2).toFixed(1)}px)`},{transform:`translate(-50%,${(y1-el.clientHeight/2).toFixed(1)}px) rotate(${rot}deg)`}],{duration:ms,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>{el.getAnimations().forEach(a=>a.cancel());put(el,y1,rot)});
 const splash=y=>{fx.innerHTML=`<i class="frip" style="top:${y}px"></i><i class="frip r2" style="top:${y}px"></i>${[-1,1,-.5,.6].map((d,k)=>`<b class="fdrop" style="top:${y}px;--dx:${d*40}px;--dl:${k*.04}s"></b>`).join('')}`;try{sfx('splash')}catch(e){};tank.classList.add('gb9scare');setTimeout(()=>tank.classList.remove('gb9scare'),1400)};
 const pool=shuf([...FS_ITEMS].filter(x=>!x[2]&&!/peeled/.test(x[0]))).slice(0,N);
 const sc=screen.querySelector('.fscene');const sub=t=>{let c=sc.querySelector('.p24fsf');if(!c){c=document.createElement('div');c.className='p24fsf';sc.appendChild(c)}c.innerHTML=`<span>${t}</span>`;c.classList.remove('on');void c.offsetWidth;c.classList.add('on')};const subOff=()=>{const c=sc.querySelector('.p24fsf');if(c)c.classList.remove('on')};
 const sayS=(arr)=>{sub(arr.join(''));return sayL(arr)};
 (async()=>{await Promise.all([sayL([T29.GB29_fs_l_intro]),wait(2200)]);if(!live())return;
  for(let r=0;r<N;r++){const it=pool[r];fi.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true">${it[4]}</svg>`;hp.innerHTML='';hp.className='gb9hp';fi.style.opacity=1;
   fname.innerHTML=`<b>${it[1]}</b>`;fname.classList.remove('on');void fname.offsetWidth;fname.classList.add('on');
   let g=geo();put(fi,-g.s*.6);await wait(200);if(!live())return;await mv(fi,-g.s*.6,g.surf,500);splash(g.surf);await mv(fi,g.surf,g.bot,1800,6);if(!live())return;
   const opts=shuf([...shuf(['boat','board','ring']).slice(0,2),rr(['rock','spoon'])]);let miss=0;
   q.innerHTML=`<div class="gb9hbtns">${opts.map(k=>`<button class="gb9hb" data-k="${k}" aria-label="${HELP[k].n}"><svg viewBox="0 0 64 64">${HELP[k].a(uid('h'))}</svg><b>${HELP[k].n}</b></button>`).join('')}<button class="speak fspeak" aria-label="再聽一次">${ICON.speaker('#2A2266')}</button></div>`;
   sayS([T29.GB29_fs_l_ask]);q.querySelector('.fspeak').onclick=()=>sayS([T29.GB29_fs_l_ask]);
   const pickK=await new Promise(res=>{q.querySelectorAll('.gb9hb').forEach(b=>b.onclick=async()=>{if(!live()||q.dataset.busy)return;const k=b.dataset.k,H=HELP[k];
     try{hush()}catch(e){}if(H.ok){b.classList.add('win');try{sfx('ding22')}catch(e){}res(k);return}
     q.dataset.busy=1;miss++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');try{sfx('hint')}catch(e){}
     hp.innerHTML=`<svg viewBox="0 0 64 64">${H.a(uid('h'))}</svg>`;g=geo();put(hp,-g.s*.5);await mv(hp,-g.s*.5,g.surf,400);splash(g.surf);await mv(hp,g.surf,g.bot+g.s*.1,1200,-8);
     await Promise.all([sayS([H.x]),wait(2600)]);hp.innerHTML='';b.disabled=true;b.classList.add('dim');delete q.dataset.busy;
     if(miss>=1){q.querySelectorAll('.gb9hb').forEach(x=>{if(HELP[x.dataset.k].ok)x.classList.add('hintglow')})}})});
   if(!live())return;const H=HELP[pickK];q.querySelectorAll('.gb9hb').forEach(x=>x.disabled=true);
   // 幫手先浮在水面，東西慢慢升上來坐上去
   hp.innerHTML=`<svg viewBox="0 0 64 64">${H.a(uid('h'))}</svg>`;g=geo();put(hp,-g.s*.5);await mv(hp,-g.s*.5,g.surf+g.s*.05,600);splash(g.surf);
   await mv(fi,g.bot,g.surf+g.s*.05+g.s*H.top,1600,0);if(!live())return;hp.classList.add('fbob2');fi.classList.add('fbob2');
   try{sfx('right');burstEl(fi,20)}catch(e){}
   FSLOG.push({id:'lift:'+pickK,n:H.n+'載東西',svg:hp.innerHTML.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')});
   sub(T29.GB29_fs_l_yay+H.x);await Promise.all([sayL([T29.GB29_fs_l_yay,H.x]),wait(3000)]);if(!live())return;
   const nt=screen.querySelector(`#fnotes i[data-k="${r}"]`);if(nt)nt.classList.add('on');try{sfx('gem')}catch(e){}
   subOff();hp.classList.remove('fbob2');fi.classList.remove('fbob2');await wait(400);if(!live())return}
  try{confetti()}catch(e){}
  const first=V2.fsDay!==today();V2.fsDay=today();try{save2()}catch(e){}const n=first?3:1;S.wallet+=n;try{save();renderBar()}catch(e){}try{sfx('gem')}catch(e){}
  const ov=overlay(screen,`<div class="card"><div class="face big">${princess(S.look)}</div><h2>${T29.GB29_fs_l_end}</h2><p>你是小小科學家！<br>得到 ${n} 顆寶石！</p><div class="row"><button class="btn" id="gb9again">再玩一次</button><button class="btn2" id="gb9out">回遊樂園</button></div></div>`);
  subOff();fsKeepEnd(ov);sayL([T29.GB29_fs_l_end,first?'送你三顆寶石！':'送你一顆寶石！']);
  ov.querySelector('#gb9again').onclick=()=>{ov.remove();SCREENS.floatsink()};ov.querySelector('#gb9out').onclick=()=>{ov.remove();lfTok++;go('park')}})()}
GB.fs={lift:fsLift,log:()=>FSLOG,items:FS29};GB.art={help:HELP,drops:DROPS,fsa:FSA,menu:menuArt,uid};
{const st=document.createElement('style');st.textContent=`
.floatsink.gb9fs .ftank{height:72%;max-width:68%}
.floatsink.gb9pre .fscene{flex:1 1 auto}
@media (max-aspect-ratio:1/1){.floatsink.gb9fs .ftank{height:auto;width:80%;max-width:none;aspect-ratio:3/2}}
.floatsink .gb9weed{animation:gb9sw 3s ease-in-out infinite alternate;animation-delay:var(--dl,0s)}
.floatsink .gb9ray{animation:gb9ry 4s ease-in-out infinite alternate}@keyframes gb9ry{from{opacity:.5}to{opacity:1}}
.floatsink .gb9fish{animation:gb9fsw 14s linear infinite}.floatsink .gb9fish.f2{animation-duration:19s;animation-delay:-7s;animation-name:gb9fsw2}.floatsink .gb9fish.f3{animation-duration:16s;animation-delay:-12s}
@keyframes gb9fsw{0%{transform:translate(-20px,var(--y))}48%{transform:translate(320px,calc(var(--y) - 8px))}50%{transform:translate(320px,var(--y)) scaleX(-1)}98%{transform:translate(-20px,calc(var(--y) + 6px)) scaleX(-1)}100%{transform:translate(-20px,var(--y))}}
@keyframes gb9fsw2{0%{transform:translate(320px,var(--y)) scaleX(-1)}48%{transform:translate(-20px,calc(var(--y) - 6px)) scaleX(-1)}50%{transform:translate(-20px,var(--y))}98%{transform:translate(320px,calc(var(--y) + 6px))}100%{transform:translate(320px,var(--y)) scaleX(-1)}}
.floatsink .gb9fb{animation:gb9wig .4s ease-in-out infinite alternate}@keyframes gb9wig{to{transform:rotate(4deg)}}
.floatsink .gb9scare .gb9fish{animation-duration:4s!important}
.floatsink .gb9bubs circle{animation:gb9bb 3.5s linear infinite;animation-delay:var(--dl,0s)}@keyframes gb9bb{0%{transform:translateY(0);opacity:0}10%{opacity:.9}90%{opacity:.8}100%{transform:translateY(-112px);opacity:0}}
.floatsink .gb9surf{animation:gb9sf 3s linear infinite}@keyframes gb9sf{to{transform:translateX(150px)}}
.floatsink .gb9dr{width:7px;height:7px}
.floatsink .ftank .gb9hp{position:absolute;inset:auto;left:50%;top:0;height:42%;aspect-ratio:1;z-index:1}.floatsink .ftank .gb9hp svg{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 2px rgba(20,40,80,.25))}
.floatsink .fbob2{animation:gb9fb2 2.2s ease-in-out infinite}@keyframes gb9fb2{50%{translate:0 4px;rotate:2deg}}
.floatsink .gb9hbtns{display:flex;align-items:center;justify-content:center;gap:clamp(10px,2.4vw,26px);flex-wrap:wrap}
.floatsink .gb9hb{display:flex;flex-direction:column;align-items:center;width:clamp(104px,18vw,156px);padding:8px 6px;border-radius:24px;border:3px solid #fff;background:#fff;color:#2A2266;box-shadow:0 6px 0 rgba(0,0,0,.25)}
.floatsink .gb9hb svg{width:72%;aspect-ratio:1}.floatsink .gb9hb b{font-weight:400;font-size:clamp(18px,2.4vw,24px)}
@media (max-height:700px) and (orientation:portrait){.floatsink .gb9hbtns{gap:8px}.floatsink .gb9hb{width:min(29vw,112px);padding:4px 4px 6px}.floatsink .gb9hb svg{width:58%}}
.floatsink .gb9hb.win{border-color:#6FE3A8;box-shadow:0 0 0 4px #6FE3A8}.floatsink .gb9hb.dim{opacity:.45}.floatsink .gb9hb.shake{animation:shake .4s}
.floatsink .gb9hb.hintglow{box-shadow:0 0 0 5px #FFE27A,0 0 22px #FFD24D}
@media (prefers-reduced-motion:reduce){.floatsink .gb9weed,.floatsink .gb9ray,.floatsink .gb9fish,.floatsink .gb9fb,.floatsink .gb9bubs circle,.floatsink .gb9surf,.floatsink .fbob2{animation:none!important}.floatsink .gb9fish{transform:translate(120px,var(--y))}}
body.lite .floatsink .gb9weed,body.lite .floatsink .gb9ray,body.lite .floatsink .gb9fb,body.lite .floatsink .gb9surf{animation:none}body.lite .floatsink .gb9fish.f3{display:none}
`;document.head.appendChild(st)}

}catch(e){console.log('n29c_games2',e)}}).toString()+')()')})();
