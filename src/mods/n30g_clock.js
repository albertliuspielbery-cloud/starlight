/* ================= 3.0 房間時鐘 CLOCK30（n30g_clock.js）—— 2026-12-08 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 四款牆上時鐘：starmoon 星星月亮鐘（打開 3.0 就送）、cuckoo 咕咕鐘（第 57 章小客人咕咕送，G25 禮物 clk30_cuckoo）、
 * bear 小熊擺鐘（存錢小豬目標 20）、cloud 雲朵鬧鐘（存錢小豬目標 30）。
 * window.CLOCK30={ids,NAME,owned(),own(id),current(),set(id),svg(id,date),speak(date),text(date)}；存 V2.clk30={own:[],cur,day:{},first,gift}（每位小朋友一份）。
 * 點時鐘以後旁邊出現「換款式」小選單（已經有的時鐘＋原本的時鐘）；在「佈置房間」換了原本的時鐘款式，就改回顯示原本的。
 * 掛在房間牆上：換掉 rtClockSVG（原本的 .rtclock 按鈕、主角走過去指著那段都照舊）；點時鐘念時間由 patches/9zb_b30.py 接到 CLOCK30.speak。
 * 只念真人錄音的句子（lines/C30.tsv），沒錄音時只出字幕。lite／reduced-motion：秒針不動、咕咕鳥不跳、擺錘不擺。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const IDS=['starmoon','cuckoo','bear','cloud'];
const NAME={starmoon:'星星月亮時鐘',cuckoo:'咕咕鐘',bear:'小熊擺鐘',cloud:'雲朵鬧鐘'};
const GID={starmoon:'clk30_starmoon',cuckoo:'clk30_cuckoo'};
const PRICE={bear:20,cloud:30};
const LITE30=()=>{try{return document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const ST=()=>{let v;try{v=V2.clk30}catch(e){return {own:[],cur:'starmoon',day:{}}}if(!v||typeof v!=='object')v=V2.clk30={};
 if(!Array.isArray(v.own))v.own=[];if(!v.day||typeof v.day!=='object')v.day={};if(v.cur==null)v.cur='starmoon';return v};
const sv=()=>{try{save2()}catch(e){}};
const g25has=id=>{try{return !!(window.G25&&G25.has(id))}catch(e){return false}};
function owned(){const v=ST();return IDS.filter(id=>id==='starmoon'||v.own.includes(id)||(GID[id]&&g25has(GID[id])))}
function own(id){if(!IDS.includes(id))return false;const v=ST();if(!v.own.includes(id)){v.own.push(id);sv()}return true}
function current(){const v=ST();const o=owned();if(v.cur==='')return '';return o.includes(v.cur)?v.cur:'starmoon'}
function set(id){const v=ST();if(id!==''&&!owned().includes(id))return false;v.cur=id;sv();try{const ck=document.querySelector('.rscene2 .rtclock');if(ck&&typeof rtClockSVG==='function'){ck.innerHTML=rtClockSVG();deco(ck)}}catch(e){}return true}

/* ---------- 圖 ---------- */
let U=0;const uid=p=>'c30'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
const n=v=>(Math.round(v*10)/10).toString();
const nums=(cx,cy,r,fs,c='#4A3A7A')=>[['12',0],['3',90],['6',180],['9',270]].map(([t,a])=>{const x=cx+r*Math.sin(a*Math.PI/180),y=cy-r*Math.cos(a*Math.PI/180)+fs*.36;return `<text x="${n(x)}" y="${n(y)}" font-size="${fs}" text-anchor="middle" fill="${c}" font-family="var(--latin),sans-serif" font-weight="800">${t}</text>`}).join('');
const ticks=(cx,cy,r,c,rr=1.7)=>Array.from({length:12},(_,i)=>i%3?`<circle cx="${n(cx+r*Math.sin(i*Math.PI/6))}" cy="${n(cy-r*Math.cos(i*Math.PI/6))}" r="${rr}" fill="${c}"/>`:'').join('');
function hands(cx,cy,rh,rm,d,o={}){const h=d.getHours()%12,m=d.getMinutes(),sec=d.getSeconds();const ha=(h+m/60)*30,ma=(m+sec/60)*6;
 const hc=o.hc||'#4A3A7A',mc=o.mc||'#E8507A',w=o.w||1;
 let s=`<g transform="rotate(${n(ha)} ${cx} ${cy})"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${n(cy-rh)}" stroke="${hc}" stroke-width="${n(5.4*w)}" stroke-linecap="round"/><circle cx="${cx}" cy="${n(cy-rh)}" r="${n(3.6*w)}" fill="${hc}"/></g>`;
 s+=`<g transform="rotate(${n(ma)} ${cx} ${cy})"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${n(cy-rm)}" stroke="${mc}" stroke-width="${n(3.8*w)}" stroke-linecap="round"/><circle cx="${cx}" cy="${n(cy-rm)}" r="${n(2.9*w)}" fill="${mc}"/></g>`;
 if(o.sec){const lite=LITE30();s+=`<g class="c30sec${lite?' c30still':''}" style="transform-origin:${cx}px ${cy}px;animation-delay:-${sec}s"${lite?` transform="rotate(${sec*6} ${cx} ${cy})"`:''}><line x1="${cx}" y1="${n(cy+5)}" x2="${cx}" y2="${n(cy-rm-2)}" stroke="#F2B840" stroke-width="1.4" stroke-linecap="round"/><path d="${star(cx,cy-rm-3,3.4)}" fill="#F2B840"/></g>`}
 return s+`<circle cx="${cx}" cy="${cy}" r="${n(4*w)}" fill="${hc}"/><circle cx="${n(cx-1)}" cy="${n(cy-1)}" r="1.2" fill="#FFFFFF" opacity=".7"/>`}
const star=(cx,cy,R,r=R*.42)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,rr=i%2?r:R;d+=(i?'L':'M')+n(cx+rr*Math.cos(a))+' '+n(cy+rr*Math.sin(a))}return d+'Z'};
const face=(cx,cy,r,c1,c2)=>{const g=uid('fc');return `<defs><radialGradient id="${g}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g})"/>`};
const DRAW={
 starmoon:(d)=>{const g=uid('sm');let s=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C8B8FA"/><stop offset="1" stop-color="#8A74E0"/></linearGradient></defs>`;
  s+=`<circle cx="50" cy="52" r="45" fill="url(#${g})"/>`+Array.from({length:16},(_,i)=>{const a=i*22.5*Math.PI/180;return `<circle cx="${n(50+41*Math.sin(a))}" cy="${n(52-41*Math.cos(a))}" r="1.3" fill="#FFE8A0"/>`}).join('');
  s+=face(50,52,36,'#FFFBEA','#F2E8FF')+ticks(50,52,30,'#B8A4F4')+nums(50,52,27.5,12);
  s+=`<path d="M10 20 A13 13 0 1 0 26 6 A10 10 0 1 1 10 20Z" fill="#FFD86A"/><circle cx="14" cy="13" r="1.4" fill="#FFFFFF" opacity=".7"/><path d="${star(86,14,9)}" fill="#FFD86A"/><circle cx="84" cy="11" r="1.4" fill="#FFFFFF" opacity=".7"/>`;
  s+=`<ellipse cx="36" cy="28" rx="9" ry="3.6" fill="#FFFFFF" opacity=".45" transform="rotate(-30 36 28)"/>`;
  return s+hands(50,52,17,25,d,{sec:1})},
 cuckoo:(d)=>{const g=uid('ck');let s=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D89A5E"/><stop offset="1" stop-color="#B8784A"/></linearGradient></defs>`;
  s+=`<path d="M40 92 V108 M60 92 V104" stroke="#C89A50" stroke-width="1.4" stroke-dasharray="2 1.4"/><ellipse cx="40" cy="111" rx="4.4" ry="7" fill="#9A6A3A"/><ellipse cx="60" cy="107" rx="4.4" ry="7" fill="#9A6A3A"/><path d="M37 108 h6 M37 112 h6 M57 104 h6 M57 108 h6" stroke="#C8925A" stroke-width="1.2"/>`;
  s+=`<rect x="18" y="30" width="64" height="64" rx="10" fill="url(#${g})"/><rect x="18" y="86" width="64" height="8" rx="4" fill="#9A6A3A"/>`;
  s+=`<path d="M6 36 L50 4 L94 36 Q90 40 86 37 L50 12 L14 37 Q10 40 6 36Z" fill="#E8604A"/><path d="M14 37 L50 12 L86 37 Z" fill="#C8784A"/>`+[20,32,44,56,68,80].map((x,i)=>`<circle cx="${x}" cy="${n(36-(x<50?(x-14)*.6:(86-x)*.6)+2)}" r="1.6" fill="#FFE08A"/>`).join('');
  s+=`<rect x="42" y="17" width="16" height="15" rx="7" fill="#5A3A2A"/>`;
  s+=`<g class="c30bird"><circle cx="50" cy="22" r="6.4" fill="#FFD24A"/><circle cx="48" cy="20" r="1.3" fill="#2A1E36"/><circle cx="47.6" cy="19.6" r=".5" fill="#FFFFFF"/><path d="M44 22 l-4.6 1.4 l4.6 1.4z" fill="#FF8A3A"/><path d="M52 22 q4 -4 6 1" fill="#F2B83A"/><ellipse cx="51.6" cy="25" rx="2" ry="1.2" fill="#FF9AB0" opacity=".7"/></g>`;
  s+=`<g class="c30door"><path d="M42 31 V24 Q42 17 50 17 V31Z" fill="#E8B878"/><path d="M58 31 V24 Q58 17 50 17 V31Z" fill="#D8A468"/><circle cx="48" cy="25" r=".9" fill="#9A6A3A"/><circle cx="52" cy="25" r=".9" fill="#9A6A3A"/></g>`;
  s+=face(50,62,23,'#FFF8E8','#F2E2C8')+ticks(50,62,19,'#C8A070',1.4)+nums(50,62,17,9,'#6A3A2A');
  s+=`<path d="M22 40 q4 -4 8 0 M70 40 q4 -4 8 0" stroke="#FFE0B0" stroke-width="1.4" fill="none" opacity=".7"/>`;
  return s+hands(50,62,11,16,d,{hc:'#5A3A2A',mc:'#E8504A',w:.85})},
 bear:(d)=>{const g=uid('br');let s=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8B878"/><stop offset="1" stop-color="#C8925A"/></linearGradient></defs>`;
  s+=`<rect x="23" y="28" width="54" height="74" rx="16" fill="url(#${g})"/><ellipse cx="22" cy="62" rx="5" ry="7" fill="#C8925A"/><ellipse cx="78" cy="62" rx="5" ry="7" fill="#C8925A"/>`;
  s+=`<circle cx="36" cy="9" r="6.4" fill="#C8925A"/><circle cx="64" cy="9" r="6.4" fill="#C8925A"/><circle cx="36" cy="9" r="3.4" fill="#F2C8A8"/><circle cx="64" cy="9" r="3.4" fill="#F2C8A8"/><circle cx="50" cy="20" r="16" fill="#D8A468"/>`;
  s+=`<ellipse cx="44" cy="18" rx="4" ry="4.4" fill="#FFFFFF"/><ellipse cx="56" cy="18" rx="4" ry="4.4" fill="#FFFFFF"/><g class="c30eye"><circle cx="44" cy="18.6" r="2.4" fill="#2A1E36"/><circle cx="56" cy="18.6" r="2.4" fill="#2A1E36"/><circle cx="44.8" cy="17.6" r=".8" fill="#FFFFFF"/><circle cx="56.8" cy="17.6" r=".8" fill="#FFFFFF"/></g>`;
  s+=`<ellipse cx="50" cy="26" rx="6.4" ry="4.4" fill="#F8E0C4"/><ellipse cx="50" cy="24.4" rx="2.2" ry="1.6" fill="#5A3A2A"/><path d="M47.6 27.6 Q50 29.6 52.4 27.6" stroke="#5A3A2A" stroke-width="1" fill="none" stroke-linecap="round"/><ellipse cx="39" cy="25" rx="2.6" ry="1.6" fill="#FF9AB0" opacity=".6"/><ellipse cx="61" cy="25" rx="2.6" ry="1.6" fill="#FF9AB0" opacity=".6"/>`;
  s+=face(50,55,19,'#FFF8EC','#F2E2CC')+ticks(50,55,15.6,'#C8A070',1.3)+nums(50,55,13.6,8,'#5A3A2A');
  s+=`<rect x="38" y="77" width="24" height="21" rx="7" fill="#FFF4E0" opacity=".85"/><g class="c30pend" style="transform-origin:50px 77px"><line x1="50" y1="77" x2="50" y2="91" stroke="#C89A50" stroke-width="1.6"/><circle cx="50" cy="92" r="4.6" fill="#F2B840"/><circle cx="48.6" cy="90.6" r="1.4" fill="#FFFFFF" opacity=".6"/></g>`;
  return s+hands(50,55,9,13.4,d,{hc:'#5A3A2A',mc:'#E8504A',w:.75})},
 cloud:(d)=>{let s=`<g class="c30bell"><path d="M50 14 L38 4 M50 14 L62 4" stroke="#C89A50" stroke-width="2" stroke-linecap="round"/><path d="M14 30 Q12 12 28 10 Q38 12 38 24Z" fill="#FFD24A"/><path d="M86 30 Q88 12 72 10 Q62 12 62 24Z" fill="#FFD24A"/><circle cx="24" cy="17" r="2" fill="#FFFFFF" opacity=".6"/><circle cx="76" cy="17" r="2" fill="#FFFFFF" opacity=".6"/><circle cx="50" cy="12" r="3.6" fill="#F2B840"/></g>`;
  s+=`<path d="M30 96 l-4 6 M70 96 l4 6" stroke="#9EC0F2" stroke-width="3.4" stroke-linecap="round"/>`;
  s+=[[24,40,16],[76,40,16],[14,62,14],[86,62,14],[26,84,15],[74,84,15],[50,92,16],[50,28,16]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#F4F8FF"/>`).join('')+`<circle cx="50" cy="60" r="34" fill="#F4F8FF"/>`;
  s+=[[20,36,5],[80,34,4],[18,58,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>`).join('');
  s+=face(50,60,26,'#FFFFFF','#DCEBFF')+ticks(50,60,21,'#9EC0F2',1.5)+nums(50,60,19,10,'#3A4A8A');
  s+=`<ellipse cx="33" cy="74" rx="3.4" ry="2" fill="#FF9AB0" opacity=".6"/><ellipse cx="67" cy="74" rx="3.4" ry="2" fill="#FF9AB0" opacity=".6"/>`;
  return s+hands(50,60,12.6,18,d,{hc:'#3A4A8A',mc:'#FF7A9A',w:.9})}
};
function svg(id,d,attr){d=d||(typeof rtNow==='function'?rtNow():new Date());const f=DRAW[id]||DRAW.starmoon;return `<svg viewBox="0 0 100 100" class="c30svg c30-${id}" aria-hidden="true" ${attr||''}>${f(d)}</svg>`}
window.CLOCK30={ids:IDS.slice(),NAME,owned,own,current,set,svg};

/* ---------- 念時間（只念錄音句） ---------- */
const CN=['十二','一','兩','三','四','五','六','七','八','九','十','十一','十二'];
function text(d){const h=d.getHours()%12||12,m=d.getMinutes();const nx=(h%12)+1;
 if(m<5)return `現在是${CN[h]}點。`;if(m<25)return `現在是${CN[h]}點多。`;if(m<35)return `現在是${CN[h]}點半。`;if(m<50)return `現在是${CN[h]}點半多。`;return `快要${CN[nx]}點了。`}
const PER=[['morning',6*60,10*60,'早安！記得吃早餐喔！'],['lunch',11*60+30,13*60+30,'午餐時間到了！'],['dinner',17*60+30,19*60+30,'晚餐時間到了！'],['night',20*60+30,24*60,'很晚了，該刷牙睡覺囉！'],['night',0,6*60,'很晚了，該刷牙睡覺囉！']];
const today=d=>{const x=new Date(d.getTime()-6*3600e3);return `${x.getFullYear()}-${x.getMonth()+1}-${x.getDate()}`};
function period(d){const t=d.getHours()*60+d.getMinutes();const p=PER.find(([k,a,b])=>t>=a&&t<b);if(!p)return null;const v=ST();const key=p[0],day=today(d);if(v.day[key]===day)return null;v.day[key]=day;sv();return p[3]}
function speak(d){d=d||(typeof rtNow==='function'?rtNow():new Date());const parts=[text(d)];const p=period(d);if(p)parts.push({pause:300},p);
 try{const ck=document.querySelector('.rscene2 .rtclock');if(ck)tapFx(ck)}catch(e){}
 try{return say(parts)}catch(e){}}
window.CLOCK30.speak=speak;window.CLOCK30.text=text;

/* ---------- 牆上的時鐘：換掉 rtClockSVG ---------- */
const _rt=typeof rtClockSVG==='function'?rtClockSVG:null;
if(_rt){rtClockSVG=function(d){try{if(window.__clk30off)return _rt.apply(this,arguments);if(clockTab())return _rt.apply(this,arguments);const id=current();if(id)return svg(id,d)}catch(e){console.log('clk30',e)}return _rt.apply(this,arguments)}}
// 「佈置房間」正在看時鐘那一格：預覽原本的款式；按下換上以後（SCREENS.room('clock')）改回顯示原本的
const clockTab=()=>{try{return S.screen==='room'&&!!document.querySelector('.tab[data-s="clock"][aria-selected="true"]')}catch(e){return false}};
if(SCREENS&&typeof SCREENS.room==='function'){const _sr=SCREENS.room;SCREENS.room=function(sel){try{const v=ST(),rc=String((S.room&&S.room.clock)||'');if(v.rc==null)v.rc=rc;else if(sel==='clock'&&v.rc!==rc){v.rc=rc;v.cur='';sv()}}catch(e){}return _sr.apply(this,arguments)}}
function deco(ck){if(!ck)return;const id=current();IDS.forEach(k=>ck.classList.toggle('c30-'+k,k===id));ck.classList.toggle('c30on',!!id)}
// 小鳥叫（合成音效，不是語音）
function cuckooSnd(t){try{tone(784,t,.16,'sine',.09);tone(622,t+.2,.26,'sine',.09)}catch(e){}}
function pop(ck,times){if(!ck||LITE30()||ck.dataset.c30pop)return;ck.dataset.c30pop='1';let i=0;const step=()=>{if(!ck.isConnected||i>=times){ck.classList.remove('c30pop');delete ck.dataset.c30pop;return}
  ck.classList.add('c30pop');cuckooSnd(0);setTimeout(()=>{ck.classList.remove('c30pop');i++;setTimeout(step,260)},620)};step()}
function tapFx(ck){const id=current();if(id==='cuckoo')pop(ck,1);
 if(id==='cloud'&&!LITE30()){ck.classList.remove('c30ring');void ck.offsetWidth;ck.classList.add('c30ring');try{tone(1320,0,.08,'triangle',.05);tone(1180,.1,.08,'triangle',.05);tone(1320,.2,.08,'triangle',.05)}catch(e){}setTimeout(()=>ck.classList.remove('c30ring'),900)}
 setTimeout(()=>picker(ck),2600)}
// 換款式：點過時鐘以後，旁邊出現已經有的時鐘（只有一個就不出現）
function picker(ck){try{if(!ck||!ck.isConnected||S.screen!=='room')return;const sc=ck.closest('.rscene2');if(!sc)return;const o=owned();if(o.length<1)return;
 let pk=sc.querySelector('.c30pick');if(pk)pk.remove();pk=document.createElement('div');pk.className='c30pick';
 const cur=current();pk.innerHTML=o.map(id=>`<button type="button" class="c30opt${id===cur?' on':''}" data-id="${id}" aria-label="${NAME[id]}">${svg(id)}</button>`).join('')+(_rt?`<button type="button" class="c30opt${cur===''?' on':''}" data-id="" aria-label="原本的時鐘">${_rt()}</button>`:'');
 sc.appendChild(pk);const b=ck.getBoundingClientRect(),r=sc.getBoundingClientRect();
 const pr=pk.getBoundingClientRect();const w=pr.width,h=pr.height,VW=innerWidth,VH=innerHeight;let ax=b.left-w-10,ay=b.top+b.height/2-h/2;if(ax<6){ax=b.left+b.width/2-w/2;ay=b.bottom+54}ax=Math.max(6,Math.min(VW-w-6,ax));ay=Math.max(6,Math.min(VH-h-6,ay));pk.style.left=(ax-r.left)+'px';pk.style.top=(ay-r.top)+'px';
 let tm=setTimeout(()=>pk.remove(),7000);
 pk.onclick=e=>{const bt=e.target.closest('.c30opt');if(!bt)return;e.stopPropagation();set(bt.dataset.id);try{sfx('pop')}catch(_){}
  pk.querySelectorAll('.c30opt').forEach(x=>x.classList.toggle('on',x===bt));clearTimeout(tm);tm=setTimeout(()=>pk.remove(),2500)}}catch(e){console.log('clk30 pick',e)}}
// 整點報時（咕咕鐘）：房間開著的時候，整點那一分鐘叫幾點下
let lastChime='';
setInterval(()=>{try{if(S.screen!=='room'||current()!=='cuckoo')return;const d=typeof rtNow==='function'?rtNow():new Date();if(d.getMinutes()!==0)return;
 const k=today(d)+'_'+d.getHours();if(lastChime===k)return;lastChime=k;const ck=document.querySelector('.rscene2 .rtclock');if(ck)pop(ck,d.getHours()%12||12)}catch(e){}},5000);
// 房間打開：標記款式、第一次拿到的那句
if(typeof rmEnhance==='function'){const _rm=rmEnhance;rmEnhance=function(){const r=_rm.apply(this,arguments);try{
 const ck=document.querySelector('.rscene2 .rtclock');deco(ck);const v=ST();
 if(ck&&!v.first){v.first=1;sv();setTimeout(()=>{try{if(S.screen!=='room'||!ck.isConnected)return;ck.classList.add('c30glow');setTimeout(()=>ck.classList.remove('c30glow'),5200);say(['你的房間多了一個新時鐘！點一下，它會告訴你現在幾點。'])}catch(e){}},1300)}
 }catch(e){console.log('clk30 room',e)}return r}}

/* ---------- 禮物（G25）：打開 3.0 送星星月亮鐘；咕咕鐘是第 57 章小客人送 ---------- */
try{const G=window.G25;if(G&&Array.isArray(G.ITEMS)){
 if(!G.ITEMS.some(x=>x.id==='clk30_starmoon'))G.ITEMS.push({id:'clk30_starmoon',kind:'clock',ch:0,name:'星星月亮時鐘',line:'掛到房間的牆上了！'});
 if(G.PUT&&!G.PUT.clock)G.PUT.clock='掛到房間的牆上了！'}}catch(e){}
window.G25ART=window.G25ART||{};
G25ART.clk30_starmoon=size=>svg('starmoon',null,`width="${size||64}" height="${size||64}"`);
G25ART.clk30_cuckoo=size=>`<svg viewBox="0 -4 100 120" class="c30svg" aria-hidden="true" width="${size||64}" height="${size||64}">${DRAW.cuckoo(new Date(2026,0,1,10,10))}</svg>`;
window.G25SEE=window.G25SEE||{};
G25SEE.clock=function(gid){try{const id=gid==='clk30_cuckoo'?'cuckoo':'starmoon';set(id);try{hush()}catch(e){}try{document.querySelectorAll('.overlay').forEach(o=>o.remove())}catch(e){}
 go('room');setTimeout(()=>{if(S.screen!=='room')return;const ck=document.querySelector('.rscene2 .rtclock');if(ck){ck.classList.add('c30glow');setTimeout(()=>ck.classList.remove('c30glow'),5200)}},500);return true}catch(e){console.log('clk30 see',e);return false}};
// 遊樂園：第一次打開 3.0 送星星月亮鐘（畫面上有別的卡片就下次再送）
const busyUI=()=>{try{if(document.querySelector('.overlay'))return true;return [...document.querySelectorAll('button')].some(b=>b.offsetParent&&/^\s*跳過\s*$/.test(b.textContent||''))}catch(e){return true}};
let giftTry=0;
function tryGift(){try{const v=ST();if(v.gift||S.screen!=='park'||!window.G25||!G25.give)return;if(busyUI()){if(++giftTry<30)setTimeout(tryGift,3000);return}
 v.gift=1;sv();say(['星光王國送你一個禮物：星星月亮時鐘！快去房間看看吧！']);G25.give('clk30_starmoon',{title:'星光王國送你一個禮物！'}).then(x=>{if(x==='see')G25SEE.clock('clk30_starmoon')})}catch(e){console.log('clk30 gift',e)}}
if(SCREENS&&typeof SCREENS.park==='function'){const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{if(!ST().gift){giftTry=0;setTimeout(tryGift,1800)}}catch(e){}return r}}
// 存錢小豬的目標：小熊擺鐘 20、雲朵鬧鐘 30（照存錢小豬的家長確認流程）
window.PIGGY_GOALS=window.PIGGY_GOALS||[];
['bear','cloud'].forEach(id=>{if(window.PIGGY_GOALS.some(g=>g&&g.id==='c30:'+id))return;
 window.PIGGY_GOALS.push({id:'c30:'+id,name:NAME[id],price:PRICE[id],kind:'房間',art:()=>svg(id),has:()=>owned().includes(id),give:()=>{own(id);const v=ST();v.cur=id;sv()}})});

const css=document.createElement('style');css.id='c30css';css.textContent=`
.rtclock.c30on{filter:drop-shadow(0 3px 2px rgba(60,30,90,.22))}
.rtclock.c30-cuckoo,.rtclock.c30-bear{width:10.5%}
.rtclock .c30sec{animation:c30sec 60s linear infinite}
@keyframes c30sec{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.rtclock .c30sec.c30still{animation:none}
.c30svg .c30bird{transform:translateY(7px);opacity:0;transition:transform .25s ease-out,opacity .2s}
.rtclock.c30pop .c30bird{transform:translate(-4px,-3px);opacity:1}
.c30svg .c30door{transition:opacity .15s}
.rtclock.c30pop .c30door{opacity:0}
.rtclock .c30pend{animation:c30pend 2s ease-in-out infinite alternate;transform-box:view-box}
@keyframes c30pend{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}
.rtclock .c30eye{animation:c30eye 2s ease-in-out infinite alternate}
@keyframes c30eye{from{transform:translateX(-1.4px)}to{transform:translateX(1.4px)}}
.rtclock.c30ring .c30bell{animation:c30ring .14s ease-in-out 6;transform-origin:50px 18px;transform-box:view-box}
@keyframes c30ring{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}
.rtclock.c30glow{animation:c30glow 1.3s ease-in-out 4}
@keyframes c30glow{0%,100%{filter:drop-shadow(0 0 0 rgba(255,216,106,0))}50%{filter:drop-shadow(0 0 10px rgba(255,216,106,.95))}}
.c30pick{position:absolute;z-index:6;display:flex;gap:6px;padding:6px;border-radius:16px;background:rgba(255,255,255,.92);box-shadow:0 4px 14px rgba(60,30,90,.25)}
.c30pick .c30opt{width:52px;height:52px;min-width:44px;min-height:44px;border-radius:12px;border:3px solid transparent;background:#F4F0FA;padding:3px;cursor:pointer}
.c30pick .c30opt.on{border-color:#FFCB4D;background:#FFF6D8}
.c30pick .c30opt svg{width:100%;height:100%;display:block;overflow:visible}
@media (prefers-reduced-motion:reduce){.rtclock .c30sec,.rtclock .c30pend,.rtclock .c30eye,.rtclock.c30ring .c30bell,.rtclock.c30glow{animation:none}.c30svg .c30bird{transition:none}}
body.lite .rtclock .c30sec,body.lite .rtclock .c30pend,body.lite .rtclock .c30eye,body.lite .rtclock.c30ring .c30bell{animation:none}
`;document.head.appendChild(css);
}catch(e){console.log('n30g_clock',e)}}).toString()+')()')})();
