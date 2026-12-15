/* ======================================================================
 * 2. 小小廚師：水果剉冰、手捏飯糰、生日蛋糕裝飾（不用刀、不用火、不放蠟燭）
 * 資料格式照 base 小小廚師（i_ 名字、h_ 提示、m_ 點心名）；在 chef5 同一個畫面玩，原本的三明治、水果串不動。
 * ====================================================================== */
const CI={// 名字、提示（第二次放錯時念）
 mango:['芒果','是黃黃的芒果喔！'],straw:['草莓','是紅紅的草莓喔！'],bean:['紅豆','是小小的紅豆喔！'],boba:['粉圓','是圓圓的粉圓喔！'],kiwi:['奇異果','是綠綠的奇異果喔！'],
 wrap:['保鮮膜','先鋪保鮮膜喔！'],rice:['白飯','是白白的飯喔！'],floss:['肉鬆','是鬆鬆的肉鬆喔！'],tuna:['鮪魚','是鮪魚喔！'],corn:['玉米','是黃黃的玉米喔！'],plum:['梅子','是紅紅的梅子喔！'],press:['捏一捏','要捏一捏喔！'],nori:['海苔','是黑黑的海苔喔！'],
 blue:['藍莓','是藍藍的藍莓喔！'],choco:['巧克力片','是咖啡色的巧克力片喔！'],cream:['奶油花','是白白的奶油花喔！'],sprk:['彩色糖珠','是彩色的糖珠喔！']};
const CMODE={ice:{n:'水果剉冰',k:'m_ice',items:['mango','straw','bean','boba','kiwi']},rice:{n:'手捏飯糰',k:'m_rice',fill:['floss','tuna','corn','plum']},cake:{n:'生日蛋糕',k:'m_cake',items:['straw','blue','choco','cream','sprk']}};
function cIcon(k){const u=uid('ci');const W=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;const sh=`<ellipse cx="32" cy="58.4" rx="20" ry="2.6" fill="#3A2A7A" opacity=".14"/>`;
 switch(k){
 case 'mango':try{const m=window.G22&&G22.chefIcon&&G22.chefIcon('mango');if(m)return m}catch(e){}return W(`<rect x="14" y="18" width="36" height="34" rx="6" fill="#FFC93A"/>`);
 case 'straw':return W(`<defs>${rg(u+'s',[[0,'#FF8A9A'],[1,'#E8304A']],.4,.35,.7)}</defs>${sh}<path d="M32 56 Q14 44 14 28 Q14 18 24 18 Q32 18 32 22 Q32 18 40 18 Q50 18 50 28 Q50 44 32 56Z" fill="url(#${u}s)"/><path d="M22 14 Q32 20 42 14 Q38 22 32 21 Q26 22 22 14Z" fill="#4CB35A"/><g fill="#FFE8A0"><circle cx="24" cy="30" r="1.4"/><circle cx="32" cy="34" r="1.4"/><circle cx="40" cy="30" r="1.4"/><circle cx="28" cy="42" r="1.4"/><circle cx="36" cy="42" r="1.4"/></g><path d="M20 26 Q22 22 26 22" stroke="#fff" stroke-width="2.4" opacity=".7" fill="none" stroke-linecap="round"/>`);
 case 'bean':return W(`${sh}<path d="M10 40 Q12 28 32 26 Q52 28 54 40 Q52 52 32 52 Q12 52 10 40Z" fill="#F4EEE6"/>${[[20,38],[28,34],[36,36],[44,38],[24,44],[32,42],[40,44],[30,38]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="3" fill="#9A3A3A" transform="rotate(-20 ${x} ${y})"/><ellipse cx="${x-1}" cy="${y-1}" rx="1.2" ry=".8" fill="#fff" opacity=".6"/>`).join('')}`);
 case 'boba':return W(`${sh}<path d="M10 40 Q12 28 32 26 Q52 28 54 40 Q52 52 32 52 Q12 52 10 40Z" fill="#F4EEE6"/>${[[20,38],[30,34],[40,36],[24,46],[34,44],[44,44],[30,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.6" fill="#5A3A2A"/><circle cx="${x-1.4}" cy="${y-1.6}" r="1.4" fill="#fff" opacity=".7"/>`).join('')}`);
 case 'kiwi':return W(`${sh}<circle cx="32" cy="34" r="20" fill="#8A6A3A"/><circle cx="32" cy="34" r="17.4" fill="#9CD45A"/><circle cx="32" cy="34" r="6" fill="#F4FFE0"/>${Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<ellipse cx="${f1(32+10*Math.cos(a))}" cy="${f1(34+10*Math.sin(a))}" rx="1" ry="1.8" fill="#3A2A1A" transform="rotate(${f1(a*180/Math.PI+90)} ${f1(32+10*Math.cos(a))} ${f1(34+10*Math.sin(a))})"/>`}).join('')}`);
 case 'wrap':return W(`${sh}<path d="M10 20 L50 14 L56 48 L14 54Z" fill="#DDF2FF" opacity=".9"/><path d="M16 24 L44 20 M18 30 L40 27" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><path d="M10 20 L50 14 L56 48 L14 54Z" fill="none" stroke="#B8DCF2" stroke-width="1.6"/>`);
 case 'rice':return W(`<defs>${rg(u+'r',[[0,'#FFFFFF'],[1,'#ECE8F2']],.4,.3,.8)}</defs>${sh}<path d="M12 38 Q14 20 32 18 Q50 20 52 38 Q50 52 32 54 Q14 52 12 38Z" fill="url(#${u}r)"/>${[[22,30],[30,26],[38,28],[44,36],[26,38],[34,36],[40,44],[20,44],[30,46]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.2" ry="1.3" fill="#E4E0EC" transform="rotate(${(x*7)%50-25} ${x} ${y})"/>`).join('')}`);
 case 'floss':return W(`${sh}<ellipse cx="32" cy="42" rx="20" ry="10" fill="#F4EEE6"/>${Array.from({length:14},(_,i)=>`<path d="M${18+(i*7)%28} ${30+(i*5)%14} q4 -3 8 0" stroke="${i%2?'#C8843A':'#E0A458'}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('')}`);
 case 'tuna':return W(`${sh}<ellipse cx="32" cy="42" rx="20" ry="10" fill="#F4EEE6"/><path d="M16 40 Q22 28 32 30 Q44 28 48 40 Q40 46 32 44 Q22 46 16 40Z" fill="#FFD6C0"/><path d="M22 36 Q28 34 34 36 M30 40 Q36 38 42 40" stroke="#F0B49A" stroke-width="1.6" fill="none"/>`);
 case 'corn':return W(`${sh}<ellipse cx="32" cy="42" rx="20" ry="10" fill="#F4EEE6"/>${[[22,38],[28,34],[34,36],[40,38],[26,42],[32,40],[38,44],[44,42],[30,46],[20,44]].map(([x,y])=>`<rect x="${x-3}" y="${y-2.6}" width="6" height="5.2" rx="2" fill="#FFD24D"/>`).join('')}`);
 case 'plum':return W(`${sh}<ellipse cx="32" cy="42" rx="20" ry="10" fill="#F4EEE6"/><circle cx="32" cy="36" r="10" fill="#E8506A"/><path d="M32 27 Q30 36 32 45" stroke="#C83A54" stroke-width="1.4" fill="none"/><circle cx="28" cy="32" r="2.4" fill="#fff" opacity=".6"/>`);
 case 'press':return W(`<circle cx="32" cy="32" r="26" fill="#FFF0D8"/><path d="M22 20 L44 20 L33 40Z" fill="#FFFFFF" stroke="#E4E0EC" stroke-width="1.4" stroke-linejoin="round"/><path d="M10 34 Q16 24 24 30 L26 44 Q16 48 10 40Z" fill="#FFE4D4"/><path d="M54 34 Q48 24 40 30 L38 44 Q48 48 54 40Z" fill="#FFE4D4"/><path d="M14 50 l4 -3 M50 50 l-4 -3" stroke="#FFB04D" stroke-width="2.4" stroke-linecap="round"/>`);
 case 'nori':return W(`${sh}<rect x="14" y="16" width="36" height="40" rx="4" fill="#2E3A2E"/><path d="M18 22 H46 M18 30 H46 M18 38 H46 M18 46 H46" stroke="#4A5A40" stroke-width="1.6"/><path d="M18 18 V52" stroke="#6A7A5A" stroke-width="2" opacity=".6"/>`);
 case 'blue':return W(`${sh}${[[24,38],[40,38],[32,26]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#4A6AD8"/><circle cx="${x}" cy="${y}" r="10" fill="#7A9AF0" opacity=".35"/><path d="${st5(x,y-4,3,.5)}" fill="#2A3A8A"/><circle cx="${x-4}" cy="${y-2}" r="2" fill="#fff" opacity=".6"/>`).join('')}`);
 case 'choco':return W(`${sh}<path d="M14 18 L50 22 L46 50 L10 46Z" fill="#7A4A30"/><path d="M14 18 L50 22 L48 28 L12 24Z" fill="#9A6448"/><path d="M18 30 L44 33 M16 38 L42 41" stroke="#5A3420" stroke-width="1.6"/>`);
 case 'cream':return W(`${sh}<path d="M14 50 Q12 38 22 36 Q20 26 30 24 Q30 14 36 12 Q38 20 42 24 Q52 28 48 38 Q54 42 50 50Z" fill="#FFFFFF"/><path d="M20 46 Q24 40 30 40 M28 34 Q34 30 40 32" stroke="#ECE6F4" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
 case 'sprk':return W(`${sh}<ellipse cx="32" cy="44" rx="20" ry="9" fill="#F4EEE6"/>${[['#FF7FA0',20,40],['#7FB8FF',28,36],['#FFD24D',36,40],['#8FD68A',44,38],['#B99CFF',26,46],['#FF9A3A',34,46],['#7FB8FF',42,46],['#FFD24D',30,40]].map(([c,x,y],i)=>`<rect x="${x-3}" y="${y-1.2}" width="6" height="2.6" rx="1.3" fill="${c}" transform="rotate(${i*40} ${x} ${y})"/>`).join('')}`);
 case 'oni':return W(`${sh}<path d="M32 8 Q38 8 54 40 Q58 52 48 54 H16 Q6 52 10 40 Q26 8 32 8Z" fill="#FFFFFF" stroke="#E4E0EC" stroke-width="1.6"/><path d="M22 36 H42 L45 54 H19Z" fill="#2E3A2E"/><path d="M24 40 H40" stroke="#4A5A40" stroke-width="1.4"/><circle cx="32" cy="26" r="4" fill="#D8944A"/><path d="M24 18 Q28 13 32 12" stroke="#E8E4F0" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
 case 'cakei':return W(`${sh}<path d="M10 34 V50 Q32 58 54 50 V34Z" fill="#F7D9A8"/><path d="M10 42 Q32 50 54 42" stroke="#FF9AB8" stroke-width="3" fill="none"/><ellipse cx="32" cy="34" rx="22" ry="8" fill="#FFFFFF" stroke="#F2DCE6" stroke-width="1.4"/><path d="M10 34 Q14 40 18 36 Q22 42 26 37 Q30 43 34 37 Q38 43 42 37 Q46 42 50 36 Q53 39 54 34" fill="#FFFFFF"/>${[[20,28],[32,25],[44,28]].map(([x,y])=>`<path d="M${x} ${y+6} Q${x-5} ${y+2} ${x-4} ${y-2} Q${x} ${y-5} ${x+4} ${y-2} Q${x+5} ${y+2} ${x} ${y+6}Z" fill="#FF4F6A"/><path d="M${x-2} ${y-3} L${x} ${y-6} L${x+2} ${y-3}" stroke="#4CB35A" stroke-width="1.6" fill="none"/>`).join('')}`);
 }return W('')}
// 盤子上的樣子（#ch5sv：240×230）
function iceBoard(put,n,calm){const u=uid('ib');let d=`<defs>${lg(u+'b',[[0,'#B3E0FF'],[1,'#5AA8E8']])}${rg(u+'s',[[0,'#FFFFFF'],[.7,'#F4FAFF'],[1,'#D8ECF8']],.45,.3,.75)}</defs>`;
 d+=`<ellipse cx="120" cy="214" rx="78" ry="10" fill="#3A2A7A" opacity=".15"/><path d="M40 160 H200 Q196 206 150 212 H90 Q44 206 40 160Z" fill="url(#${u}b)"/><path d="M52 172 Q120 184 188 172" stroke="#FFFFFF" stroke-width="3" opacity=".6" fill="none"/>`;
 d+=`<path d="M46 162 Q50 86 120 80 Q190 86 194 162Z" fill="url(#${u}s)"/>${[[70,130],[100,104],[140,100],[170,134],[120,140],[86,150],[150,152]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#FFFFFF"/>`).join('')}`;
 const SL=[[120,96],[84,124],[156,124],[100,150],[140,150],[120,124]];
 put.forEach((k,i)=>{const [x,y]=SL[i%SL.length];d+=`<g class="ch5fr${i===put.length-1&&!calm?' drop':''}" transform="translate(${x-26} ${y-30}) scale(.82)">${cIcon(k).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`});
 if(put.length<n){const [x,y]=SL[put.length%SL.length];d+=`<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#9A86E0" stroke-width="2.5" stroke-dasharray="5 5" opacity=".8"/>`}
 return d}
function riceBoard(put,calm,shape){const u=uid('rb');const has=k=>put.includes(k);const nr=put.filter(k=>k==='rice').length;const fill=put.find(k=>CMODE.rice.fill.includes(k));const pressed=has('press');
 let d=`<defs>${rg(u+'r',[[0,'#FFFFFF'],[1,'#E8E4F0']],.4,.3,.8)}</defs><ellipse cx="120" cy="214" rx="100" ry="12" fill="#fff" stroke="#BFD3E6" stroke-width="3"/>`;
 if(has('wrap'))d+=`<path d="M40 196 L196 186 L206 214 L34 222Z" fill="#DDF2FF" opacity=".85"/><path d="M60 200 L170 192" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>`;
 if(pressed){d+=`<path d="M120 86 Q132 86 176 170 Q184 190 164 194 H76 Q56 190 64 170 Q108 86 120 86Z" fill="url(#${u}r)"/>`+(fill?`<circle cx="120" cy="150" r="9" fill="${{floss:'#D8944A',tuna:'#FFC8B0',corn:'#FFD24D',plum:'#E8506A'}[fill]}" opacity=".9"/>`:'');
  if(has('nori'))d+=`<path d="M92 150 H148 L156 194 H84Z" fill="#2E3A2E"/><path d="M96 160 H144" stroke="#4A5A40" stroke-width="1.6"/>`;
  d+=`<path d="M100 110 Q108 98 116 96" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 else{if(nr>=1)d+=`<ellipse class="${!calm&&put[put.length-1]==='rice'&&nr===1?'ch5ly drop':''}" cx="120" cy="184" rx="58" ry="${nr>=2?36:20}" fill="url(#${u}r)"/>`;
  if(fill)d+=`<g transform="translate(94 ${nr>=2?150:148}) scale(.82)">${cIcon(fill).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
  if(nr>=2)d+=`<path d="M64 180 Q66 130 120 126 Q174 130 176 180 Q150 196 120 196 Q90 196 64 180Z" fill="url(#${u}r)"/>`}
 if(shape)d+=spk(170,96,9,'#FFE27A')+spk(70,110,7,'#FFFFFF');
 return d}
function cakeBoard(put,n,calm){const u=uid('cb');let d=`<defs>${lg(u+'c',[[0,'#FFF4DE'],[1,'#F2D8A8']])}${lg(u+'t',[[0,'#FFFFFF'],[1,'#FFE9F2']])}</defs>`;
 d+=`<ellipse cx="120" cy="212" rx="104" ry="13" fill="#fff" stroke="#BFD3E6" stroke-width="3"/><path d="M32 140 V196 Q120 214 208 196 V140Z" fill="url(#${u}c)"/><path d="M32 170 Q120 186 208 170" stroke="#FF9AB8" stroke-width="6" fill="none"/>
  <ellipse cx="120" cy="140" rx="88" ry="20" fill="url(#${u}t)"/><path d="M32 140 Q40 156 50 146 Q60 160 72 148 Q84 162 96 150 Q108 164 120 152 Q132 164 144 150 Q156 162 168 148 Q180 160 190 146 Q200 156 208 140" fill="url(#${u}t)"/><path d="M44 182 Q46 190 54 194" stroke="#FFFFFF" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/>`;
 const xs=Array.from({length:n},(_,i)=>48+(144)*(n===1?.5:i/(n-1)));
 xs.forEach((x,i)=>{if(i<put.length)d+=`<g class="ch5fr${i===put.length-1&&!calm?' drop':''}" transform="translate(${f1(x-17)} 108) scale(.54)">${cIcon(put[i]).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
  else d+=`<circle cx="${f1(x)}" cy="130" r="12" fill="none" stroke="#C88AF0" stroke-width="2.4" stroke-dasharray="4 4" opacity="${i===put.length?.9:.35}"/>`});
 return d}
function mkOrder26(mode,diff){const pick=(a,n)=>shuffle2(a).slice(0,n);const rr=a=>a[Math.floor(Math.random()*a.length)];
 if(mode==='ice'){const all=CMODE.ice.items;if(diff==='easy'){const s=pick(all,3);return {seq:s,tray:shuffle2(s),show:'all'}}
  if(diff==='mid'){const s=pick(all,4);return {seq:s,tray:shuffle2(all),show:'all'}}
  const s=pick(all,3);return {seq:s,tray:shuffle2(all),show:'none',say:['c_want',...s.map(k=>'i_'+k)]}}
 if(mode==='rice'){const f=rr(CMODE.rice.fill);const seq=['wrap','rice',f,'rice','press','nori'];
  const tray=diff==='easy'?shuffle2(['wrap','rice',f,'press','nori']):shuffle2(['wrap','rice','press','nori',...pick(CMODE.rice.fill,diff==='mid'?3:4).concat(f).filter((x,i,a)=>a.indexOf(x)===i)]);
  return diff==='hard'?{seq,tray,show:'nofill',fill:f,say:['c_want',`i_${f}`,'c_riceball']}:{seq,tray,show:'all',fill:f}}
 const all=CMODE.cake.items;
 if(diff==='easy'){const [a,b]=pick(all,2);return {seq:[a,b,a],tray:shuffle2([a,b]),show:'all'}}
 if(diff==='mid'){const [a,b,c]=pick(all,3);const pat=Math.random()<.5?[a,b]:[a,a,b];const seq=[];while(seq.length<6)seq.push(pat[seq.length%pat.length]);return {seq,tray:shuffle2([a,b,c]),show:4,pattern:1}}
 const ks=pick(all,2);const grp=ks.map(k=>[k,1+Math.floor(Math.random()*3)]);const seq=grp.flatMap(([k,n])=>Array(n).fill(k));
 return {seq,tray:shuffle2(all),show:'none',say:['c_want',...grp.flatMap(([k,n])=>['n'+n,'i_'+k])]}}
window.__CH26={mk:mkOrder26,icon:cIcon};
let CTOK=0;
function hookChef(){const modes=document.getElementById('ch5modes');if(!modes||modes.querySelector('.g26c'))return;const my=++CTOK;const live=()=>my===CTOK&&S.screen==='chef5';const calm=RM();
 modes.classList.add('g26modes');
 modes.insertAdjacentHTML('beforeend',['ice','rice','cake'].map(k=>`<button class="ch5opt g26c" data-v="${k}"><span class="ch5oi">${cIcon(k==='ice'?'mango':k==='rice'?'oni':'cakei')}</span><b>${CMODE[k].n}</b></button>`).join(''));
 let mine=null;const mark=()=>{if(!mine)return;modes.querySelectorAll('.ch5opt').forEach(b=>b.classList.toggle('sel',b.dataset.v===mine))};
 modes.querySelectorAll('.g26c').forEach(b=>b.onclick=()=>{mine=b.dataset.v;mark();snd('pop');say26(CMODE[mine].k)});
 modes.querySelectorAll('.ch5opt:not(.g26c)').forEach(b=>b.addEventListener('click',()=>{mine=null}));
 document.querySelectorAll('#ch5diffs .ch5opt').forEach(b=>b.addEventListener('click',()=>{mark();setTimeout(mark,0)}));
 try{const last=V2.chef26last;if(CMODE[last]){mine=last;mark()}}catch(e){}
 const root=document.querySelector('.ch5'),$c=id=>document.getElementById(id);
 const go=$c('ch5go');
 if(go)go.addEventListener('click',e=>{if(!mine)return;e.stopImmediatePropagation();e.preventDefault();snd('pop');try{hush()}catch(_){}V2.chef26last=mine;sv2();$c('ch5menu').style.display='none';start(mine)},true);
 modes.querySelectorAll('.ch5opt:not(.g26c)').forEach(b=>b.addEventListener('click',()=>{if(V2.chef26last){delete V2.chef26last;sv2()}}));
 let G=null,cur=null;const P5T=(window.__P5&&__P5.T)||{};
 const later=(f,ms)=>setTimeout(()=>{if(live()&&G)f()},calm?Math.min(ms,200):ms);
 const txt=k=>T26[k]||P5T[k]||k;
 const tell=(...keys)=>{$c('ch5bub').textContent=txt(keys[keys.length-1]);cur=keys;return say26(...keys)};
 $c('ch5ag').addEventListener('click',e=>{if(!G||!live())return;e.stopImmediatePropagation();snd('pop');if(G.o&&G.o.say&&G.phase==='make')say26(...G.o.say);else if(cur)say26(...cur)},true);
 const diff=()=>{const b=document.querySelector('#ch5diffs .ch5opt.sel');return (b&&b.dataset.v)||'mid'};
 const GUESTS=()=>{const a=['bunny','bear','kitten','squirrel','owl','frog'].filter(k=>{try{return !!AN[k]}catch(e){return false}});return shuffle2(a.length?a:['bunny'])};
 function start(mode){G={mode,diff:diff(),guests:GUESTS(),n:0,total:3,phase:'make'};root.classList.add('playing');root.classList.remove('fruit');nextGuest(true)}
 function dots(){$c('ch5dots').innerHTML=Array.from({length:G.total},(_,i)=>`<i class="${i<G.n?'on':''}"></i>`).join('')}
 function nextGuest(first){const gk=G.guests[G.n%G.guests.length];G.o=mkOrder26(G.mode,G.diff);G.put=[];G.miss={};G.phase='make';dots();
  try{$c('ch5guest').innerHTML=animal(gk)}catch(e){}$c('ch5guest').className='ch5guest'+(calm?'':' in');drawCard();drawBoard();drawTray();$c('ch5nums').innerHTML='';
  const hello=G.mode==='cake'?'c_bday':first?'c_hello':'c_next';const hint=G.o.say?'c_listen':G.o.pattern?(G.mode==='cake'?'c_pattern_cake':'c_pattern'):G.mode==='rice'?'c_rice_look':'c_look';
  if(first&&G.mode==='rice')tell(hello,'c_rice_wash',hint);else if(first&&G.mode==='ice')tell(hello,'c_ice_safe',hint);else tell(hello,hint);
  if(G.o.say)later(()=>{if(G.phase==='make')say26(...G.o.say)},calm?400:4200)}
 function drawCard(){const o=G.o;const card=$c('ch5card');card.innerHTML=o.seq.map((k,i)=>{const shown=o.show==='all'||(typeof o.show==='number'&&i<o.show)||(o.show==='nofill'&&k!==o.fill);const done=i<G.put.length;
   return `<span class="ch5ci${done?' done':''}${shown?'':' q'}">${shown||done?cIcon(shown?k:G.put[i]):'<b>?</b>'}</span>`}).join(G.mode==='cake'?'':'<i class="ch5dash g26dash"></i>');card.classList.remove('up')}
 function drawBoard(shape){const sv=$c('ch5sv');sv.innerHTML=G.mode==='ice'?iceBoard(G.put,G.o.seq.length,calm):G.mode==='rice'?riceBoard(G.put,calm,shape):cakeBoard(G.put,G.o.seq.length,calm)}
 function drawTray(){const tray=$c('ch5tray');tray.innerHTML=G.o.tray.map(k=>`<button class="ch5it" data-k="${k}" aria-label="${CI[k][0]}"><span>${cIcon(k)}</span><b>${CI[k][0]}</b></button>`).join('');
  tray.querySelectorAll('.ch5it').forEach(b=>b.onclick=()=>place(b.dataset.k,b))}
 function place(k,b){if(!G||G.phase!=='make')return;try{hush()}catch(e){}const i=G.put.length,want=G.o.seq[i];const tray=$c('ch5tray');
  if(k===want){G.put.push(k);snd('pop');tray.querySelectorAll('.ch5it').forEach(x=>x.classList.remove('glow'));drawBoard();drawCard();
   if(k==='press'){try{tone(400,0,.1,'sine',.06);tone(500,.12,.1,'sine',.06);tone(620,.24,.12,'sine',.06)}catch(e){}}
   if(G.put.length===G.o.seq.length){G.phase='ask';tell(G.mode==='ice'?'c_done_ice':G.mode==='rice'?'c_done_rice':'c_done_cake');later(ask,calm?500:1600);return}
   say26('i_'+k);$c('ch5bub').textContent=txt(['c_ok1','c_ok2','c_ok3'][i%3]);return}
  G.miss[i]=(G.miss[i]||0)+1;snd('hint');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
  if(G.miss[i]>=2){const w=tray.querySelector(`.ch5it[data-k="${want}"]`);if(w)w.classList.add('glow');tell('h_'+want)}else tell(G.mode==='rice'&&i===0?'c_rice_first':'c_oops')}
 // 剉冰、蛋糕：數一數；飯糰：是什麼形狀
 function ask(){const nums=$c('ch5nums');
  if(G.mode==='rice'){drawBoard(true);let opts=G.diff==='easy'?['tri','circle']:['tri','circle','square'];opts=shuffle2(opts);
   const SH={tri:'<svg viewBox="0 0 40 40"><path d="M20 6 L35 33 H5Z" fill="#FFFFFF" stroke="#7A5CE0" stroke-width="3" stroke-linejoin="round"/></svg>',circle:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#FFFFFF" stroke="#7A5CE0" stroke-width="3"/></svg>',square:'<svg viewBox="0 0 40 40"><rect x="7" y="7" width="26" height="26" rx="2" fill="#FFFFFF" stroke="#7A5CE0" stroke-width="3"/></svg>'};
   tell('c_shape_q');nums.innerHTML=`<p>${txt('c_shape_q')}</p><div>${opts.map(v=>`<button class="ch5num g26shape" data-v="${v}" aria-label="${{tri:'三角形',circle:'圓形',square:'正方形'}[v]}">${SH[v]}</button>`).join('')}</div>`;
   nums.querySelectorAll('.ch5num').forEach(b=>b.onclick=()=>{if(G.phase!=='ask')return;if(b.dataset.v==='tri'){G.phase='eat';b.classList.add('ok');snd('ding22');tell('c_shape_ok');later(eat,calm?600:2200)}
    else{snd('hint');b.classList.add('dim');tell('c_shape_no')}});return}
  const n=G.o.seq.length;let opts=G.diff==='easy'?[n,n+(Math.random()<.5?1:-1)]:[n-1,n,n+1];opts=shuffle2(opts.filter(x=>x>0));
  const q=G.mode==='ice'?'c_count_ice':'c_count_cake';tell(q);
  nums.innerHTML=`<p>${txt(q)}</p><div>${opts.map(v=>`<button class="ch5num" data-v="${v}">${v}</button>`).join('')}</div>`;
  nums.querySelectorAll('.ch5num').forEach(b=>b.onclick=()=>{if(G.phase!=='ask')return;try{hush()}catch(e){}const v=+b.dataset.v;
   if(v===n){G.phase='eat';b.classList.add('ok');snd('ding22');countAlong(n)}else{snd('hint');b.classList.add('dim');tell('c_try');countAlong(n,true)}})}
 function countAlong(n,again){let i=0;const step=()=>{if(i>=n){if(!again)later(eat,500);return}i++;try{say([String(i)])}catch(e){}later(step,calm?550:700)};later(step,again?900:500)}
 function eat(){$c('ch5nums').innerHTML='';$c('ch5guest').className='ch5guest'+(calm?'':' happy');tell(G.mode==='cake'?'c_bday_yum':'c_yum');snd('gem');G.n++;dots();
  later(()=>{if(G.n>=G.total)finish();else nextGuest(false)},calm?1600:2600)}
 function finish(){G.phase='end';let n=0;try{n=window.__P5.gems('chef5Day')}catch(e){}try{confetti()}catch(e){}
  const ov=overlay(screen,`<div class="card ch5end"><div class="ch5endpic">${cIcon(G.mode==='ice'?'mango':G.mode==='rice'?'oni':'cakei')}</div><h2>三位客人都吃飽了！</h2><p>你是很棒的小廚師！${n?`<br>得到 ${n} 顆寶石！`:''}</p><div class="row"><button class="btn" id="g26cagain">再做一次</button><button class="btn2" id="g26cback">回遊樂園</button></div></div>`);
  ov.classList.add('ch5ov');tell('c_end');
  ov.querySelector('#g26cagain').onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove();root.classList.remove('playing');$c('ch5menu').style.display='';G=null;mark()};
  ov.querySelector('#g26cback').onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove();G=null;CTOK++;go('park')}}
 window.__CH26.state=()=>G&&{mode:G.mode,diff:G.diff,phase:G.phase,n:G.n,seq:G.o&&G.o.seq.slice(),put:G.put&&G.put.slice()};
 window.__CH26.place=k=>{const b=document.querySelector(`#ch5tray .ch5it[data-k="${k}"]`);if(b)place(k,b);return !!b}}
if(SCREENS.chef5&&!SCREENS.chef5.__g26){const _c=SCREENS.chef5;SCREENS.chef5=function(){const r=_c.apply(this,arguments);try{hookChef()}catch(e){console.log('g26 chef hook',e)}return r};SCREENS.chef5.__g26=1}
