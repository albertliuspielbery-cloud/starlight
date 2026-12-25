/* ================= 3.2 補齊：浮沉小水盆「小船載客」（n33d1_boat.js，D32）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 浮沉小水盆開始選單最上面多一張大卡「小船載客」，點了直接到水邊（畫面 boat33）。
 *  - 選一艘小船（樹葉船、紙船、鋁箔船、木片船，大小不一樣，坐得下的重量也不一樣），岸邊 8 位動物朋友（從小老鼠到大象，每局不一樣）點一下就跳上船；船上的再點一下就跳回岸上。
 *  - 越重船就越低；快到船邊會滴水、說「船快坐不下囉」。太重就咕嚕咕嚕慢慢沉到水底，朋友們穿著救生衣、套著游泳圈咯咯笑浮上來，游回岸邊再試一次（好笑，不是失敗，不扣東西）。
 *    樹葉、木片比水輕，自己會再浮上來；紙船、鋁箔船請小魚推上來。
 *  - 按住大風車（或在水面往右滑）把船吹到對岸；半路有一件小事（小魚推船、鴨子排隊、下雨撐傘、青蛙搭船、大波浪，順序每次不同）。到了一位一位跳下船，一起數。
 *  - 全部載過去就完成；載第 5 趟以前還沒載完，大烏龜會來把大家一起載過去（不會玩太久）。
 *  - 收集品（收藏櫃 float 分類，id bt33_*）：4 艘船、6 張小事件卡。寶石跟浮沉小水盆同一天的額度（V2.fsDay）。
 * 水邊安全：坐船都穿救生衣；開場念原本錄好的「坐船要穿救生衣，才安全喔。」「玩水的時候，要有大人在旁邊喔！」。畫面上不寫重量數字。
 * 浮沉說法：東西比水重會沉、比水輕會浮（教育部教育雲「浮力」教材 https://market.cloud.edu.tw/resources/web/1685793，dev/gb29.txt）；船上越重、船身泡在水裡的部分越多。
 * 存檔 V2.bt33={n:玩過幾次, ev:[接下來的小事件], b:{船:1}}。台詞 lines/BT33_boat.tsv（BT33_）。lite、減少動態：不搖、不飄，直接到位置。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.floatsink!=='function')return;
/*BT33LINES*/
const CL={
BT33_pick:'選一艘小船吧！',
BT33_b_leaf:'樹葉船！',
BT33_b_paper:'紙船！',
BT33_b_foil:'鋁箔船！',
BT33_b_wood:'木片船！',
BT33_load:'穿好救生衣，點一點朋友，請牠們上船！',
BT33_low:'朋友越多，船就越重，沉得越低喔！',
BT33_near:'船快坐不下囉！',
BT33_blow:'按住大風車，把船吹到對岸！',
BT33_sink:'太重了，船咕嚕咕嚕沉下去囉！',
BT33_ring:'大家都有穿救生衣，一個一個浮起來了！',
BT33_self:'葉子和木頭比水輕，自己又浮上來了！',
BT33_fishup:'小魚幫忙把船推上來了！',
BT33_big:'這艘船載不動囉，換一艘大一點的船吧！',
BT33_e_fish:'小魚來幫忙推船了！',
BT33_e_duck:'鴨子排隊游過來，等牠們一下！',
BT33_e_rain:'下雨了！點一點，幫大家撐傘！',
BT33_e_frog:'青蛙也想坐船！',
BT33_e_wave:'大波浪來了，坐好、抓好喔！',
BT33_turtle:'大烏龜來幫忙，大家都坐上來吧！',
BT33_arrive:'到對岸了！數一數，載了幾位朋友？',
BT33_more:'船回來了，再載下一批朋友！',
BT33_end:'大家都到對岸了！你是最棒的小船長！'
};
/*BT33END*/
const OLD={vest:'坐船要穿救生衣，才安全喔。',adult:'玩水的時候，要有大人在旁邊喔！',keep:'放進我的家的收藏櫃囉！',g3:'送你三顆寶石！',g1:'送你一顆寶石！'};
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd=k=>{try{sfx(k)}catch(e){}};
const sv=()=>{try{save2()}catch(e){}};
const wt=ms=>new Promise(r=>setTimeout(r,ms));
const race=(p,ms)=>Promise.race([p,wt(ms)]);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
function sayL(list){const q=[];(Array.isArray(list)?list:[list]).filter(Boolean).forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});if(!q.length)return Promise.resolve();try{hush()}catch(e){}try{return Promise.resolve(say(q)).catch(()=>{})}catch(e){return Promise.resolve()}}
const talking=()=>document.body.classList.contains('speaking');
let UQ=0;const uid=p=>'bt'+(p||'')+(++UQ).toString(36)+Math.random().toString(36).slice(2,5);
const st=()=>{let o=V2.bt33;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.bt33={};if(!o.b||typeof o.b!=='object')o.b={};return o};
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b,cx=.36,cy=.3,r=.8)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const hi=(x,y,rx,ry,rot=0,o=.55)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${rot} ${x} ${y})"/>`;
const star=(cx,cy,R,k=.48)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?R*k:R;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return d+'Z'};

/* ================= 1. 小船（viewBox -150 -110 300 180；y＝0 是船邊，水淹到這裡就進水） ================= */
// cap 坐得下的重量；w 船寬；h 船身高；light 比水輕（沉了自己會浮上來）
const BO={
 leaf:{n:'樹葉船',cap:5,w:172,h:32,light:1,
  back:u=>`<defs>${lg(u,'#6FC25A','#4E9E48')}</defs><path d="M-8 -4 Q-10 -46 -2 -84" stroke="#9A6A3A" stroke-width="5" fill="none" stroke-linecap="round"/><g class="btsail"><path d="M-2 -86 Q42 -84 44 -48 Q20 -38 -6 -42Z" fill="#A8E07A"/><path d="M-4 -64 Q18 -66 40 -52" stroke="#6FC25A" stroke-width="2.4" fill="none"/></g><path d="M-86 0 Q-50 -13 0 -12 Q54 -13 86 -6 Q50 12 0 12 Q-50 12 -86 0Z" fill="url(#${u})"/>`,
  front:u=>`<defs>${lg(u,'#A8E87A','#4FAE4E')}</defs><path d="M-88 -4 Q-46 10 0 10 Q52 10 90 -10 Q80 30 8 33 Q-66 34 -88 -4Z" fill="url(#${u})"/><path d="M-84 2 Q-40 20 4 20 Q54 20 86 0" stroke="#DDF7B8" stroke-width="2.6" fill="none" opacity=".9"/><path d="M-50 14 l-8 10 M-20 19 l-6 12 M12 20 l2 12 M42 15 l8 11" stroke="#3F9444" stroke-width="2" opacity=".55" stroke-linecap="round"/><path d="M-86 -3 q-14 -4 -20 -12" stroke="#7FBF5A" stroke-width="5" fill="none" stroke-linecap="round"/>${hi(-46,12,12,2.6,14,.6)}`},
 paper:{n:'紙船',cap:9,w:196,h:50,
  back:u=>`<defs>${lg(u,'#FFFFFF','#E4ECFA')}</defs><path d="M-46 4 L0 -76 L46 4Z" fill="url(#${u})"/><path d="M0 -76 L46 4 H0Z" fill="#D4E0F4"/><path d="M0 -76 V-98" stroke="#B8A0D8" stroke-width="3.4" stroke-linecap="round"/><g class="btsail"><path d="M0 -99 L28 -90 L0 -80Z" fill="#FF8FB8"/></g><path d="M-98 -4 Q0 -14 98 -4 L70 12 H-70Z" fill="#C6D4EC"/>`,
  front:u=>`<defs>${lg(u,'#FFFFFF','#CFDDF4')}</defs><path d="M-104 -6 Q0 16 104 -6 L66 50 H-66Z" fill="url(#${u})"/><path d="M-104 -6 Q-54 6 0 8 L-66 50Z" fill="#FFFFFF" opacity=".75"/><path d="M0 8 L-30 50 M0 8 L30 50" stroke="#B4C4E2" stroke-width="2" opacity=".8"/><path d="${star(0,30,9)}" fill="#FFD25A"/><path d="M-100 -4 Q0 18 100 -4" stroke="#FFFFFF" stroke-width="3.4" fill="none"/>${[-62,-42,42,62].map((x,i)=>`<circle cx="${x}" cy="${i%3?20:16}" r="4" fill="${['#FF9FC0','#8FD0FF','#A8E08A','#FFC97A'][i]}"/>`).join('')}`},
 foil:{n:'鋁箔船',cap:12,w:238,h:46,
  back:u=>`<defs>${lg(u,'#C8D0DE','#8E9AB0')}</defs><path d="M10 2 V-92" stroke="#C88A5A" stroke-width="5" stroke-linecap="round"/><g class="btsail"><path d="M14 -90 Q66 -70 70 -26 Q40 -20 14 -24Z" fill="#FF9FC4"/><path d="M14 -68 Q46 -58 62 -44" stroke="#FFFFFF" stroke-width="7" fill="none" opacity=".8"/></g><path d="M-118 -4 Q0 -18 118 -4 L94 12 H-94Z" fill="url(#${u})"/>`,
  front:u=>`<defs>${lg(u,'#FFFFFF','#96A2BA')}</defs><path d="M-122 -8 L-104 2 L-74 -4 L-44 4 L-10 -2 L26 5 L60 -3 L92 4 L122 -8 L100 36 Q96 46 82 46 H-82 Q-96 46 -100 36Z" fill="url(#${u})"/><path d="M-104 2 L-86 44 M-74 -4 L-58 24 L-40 46 M-44 4 L-20 30 M-10 -2 L4 26 L-6 46 M26 5 L40 32 M60 -3 L52 26 L70 46 M92 4 L80 34" stroke="#7E8CA8" stroke-width="1.8" opacity=".55" fill="none"/><path d="M-100 8 L-84 12 L-90 30Z M-34 10 L-16 14 L-28 26Z M34 12 L52 12 L44 30Z M74 12 L90 10 L82 28Z" fill="#FFFFFF" opacity=".75"/><path d="M-120 -7 L-104 3 L-74 -3 L-44 5 L-10 -1 L26 6 L60 -2 L92 5 L120 -7" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linejoin="round"/>`},
 wood:{n:'木片船',cap:16,w:282,h:40,light:1,
  back:u=>`<defs>${lg(u,'#C8915A','#9A6536')}</defs><rect x="-4" y="-104" width="8" height="104" rx="4" fill="#A8703E"/><g class="btsail"><path d="M6 -100 Q82 -84 88 -28 Q50 -18 6 -22Z" fill="#FFF6E0"/><path d="M6 -78 Q58 -68 80 -52 L85 -40 Q50 -56 6 -58Z" fill="#7FC0F0"/><path d="M7 -40 Q50 -40 88 -30 L88 -26 Q50 -17 6 -22Z" fill="#7FC0F0"/></g><path d="M-138 -2 Q0 -14 138 -2 V8 H-138Z" fill="url(#${u})"/>`,
  front:u=>`<defs>${lg(u,'#E8B87A','#A8703E')}</defs>${[0,1].map(r=>`<rect x="${-141+r*6}" y="${-2+r*20}" width="${282-r*12}" height="21" rx="10.5" fill="url(#${u})"/><path d="M${-116+r*10} ${6+r*20} H${-30+r*20} M${14-r*8} ${11+r*20} H${104-r*12}" stroke="#8A5A2E" stroke-width="2" opacity=".5" stroke-linecap="round"/><ellipse cx="${-131+r*6}" cy="${8.5+r*20}" rx="7" ry="9" fill="#F6D8A4"/><ellipse cx="${-131+r*6}" cy="${8.5+r*20}" rx="3.4" ry="4.6" fill="none" stroke="#C8925A" stroke-width="1.6"/>`).join('')}${[-84,84].map(x=>`<rect x="${x-7}" y="-5" width="14" height="46" rx="6" fill="#F2E2BE"/><path d="M${x-7} 4 h14 M${x-7} 14 h14 M${x-7} 24 h14 M${x-7} 33 h14" stroke="#C8A870" stroke-width="2"/>`).join('')}${hi(-20,3,40,2.4,0,.5)}`},
 turtle:{n:'大烏龜',cap:999,w:300,h:46,light:1,
  back:u=>`<defs>${rg(u,'#B8E88A','#4FA05A',.4,.2,.9)}</defs><path d="M-126 8 Q-120 -34 0 -36 Q120 -34 126 8Z" fill="url(#${u})"/>${[[-70,-12],[0,-20],[70,-12]].map(([x,y])=>`<path d="M${x-26} ${y+8} L${x-14} ${y-10} H${x+14} L${x+26} ${y+8} L${x+12} ${y+22} H${x-12}Z" fill="#8FD070" opacity=".8"/>`).join('')}`,
  front:u=>`<defs>${lg(u,'#8FD070','#3F8A4E')}${rg(u+'h','#D8F4A8','#8FCB6A')}</defs><path d="M112 14 Q132 -34 160 -26 Q186 -16 176 8 Q166 28 132 30Z" fill="url(#${u}h)"/><g class="blink" style="transform-box:fill-box;transform-origin:50% 50%"><ellipse cx="158" cy="-6" rx="4.4" ry="5.4" fill="#3A2A5C"/><circle cx="159.8" cy="-8.2" r="1.8" fill="#fff"/></g><path d="M160 8 Q168 12 174 5" stroke="#3A6A3A" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="148" cy="6" rx="5" ry="3" fill="#FF9FB0" opacity=".7"/><path d="M-132 4 Q0 22 132 4 Q128 42 60 46 H-60 Q-128 42 -132 4Z" fill="url(#${u})"/><path d="M-130 7 Q0 26 130 7" stroke="#E8F8C0" stroke-width="4" fill="none" opacity=".85"/><path d="M70 40 Q96 62 116 52 Q110 34 90 30Z M-70 40 Q-100 60 -118 48 Q-108 34 -90 30Z" fill="#8FCB6A"/>${hi(-60,18,26,3,8,.5)}`}
};
const BVB='-160 -112 350 184';
const boatSVG=(k,part)=>{const B=BO[k];return `<svg viewBox="${BVB}" aria-hidden="true">${part!=='front'?B.back(uid('b')):''}${part!=='back'?B.front(uid('f')):''}</svg>`};

/* ================= 2. 乘客：圓潤全身＋救生衣＋游泳圈＋雨傘 ================= */
// 重量 1～6（只有程式知道，畫面不寫）
const PS={1:['mouse','ladybug','bird','bookworm42'],2:['squirrel','kitten','bunny','hedgehog','duck'],3:['penguin','monkey','leopardcat','raccoon62','pig','dogcorgi','bear','blackbear','cow','polarbear','deer'],6:['elephant56','hippo68','elephant66']};
const SZ={1:64,2:78,3:90,4:102,6:128};
// 原本的圓潤全身有幾隻頭和身體中間有一條縫（老鼠、猴子、北極熊…）：頭往下一點、補上脖子
const NK={mouse:[5,'#CFC7E4'],sloth:[5,'#C2AD94'],monkey:[5,'#A97B50'],cow:[4,'#F4F0FA'],polarbear:[4,'#F2F6FD'],flyingsquirrel:[5,'#A9805C'],raccoon62:[4,'#A3A3B2'],squirrel:[2.5,'#D39A68'],deer:[2.5,'#C99460']};
const RBN=(k,p)=>{let s='';try{s=String(roundBody(k,p)||'')}catch(e){}const n=NK[k];if(!n||!s||s.indexOf('nk33')>=0)return s;return s.replace(/<g class="g25head"([^>]*)>/,(m,a)=>{const t=/transform="([^"]*)"/.exec(a);const r=t?a.replace(t[0],`transform="translate(0 ${n[0]}) ${t[1]}"`):a+` transform="translate(0 ${n[0]})"`;return `<ellipse cx="50" cy="50.5" rx="12.5" ry="4.6" fill="${n[1]}"/><g class="g25head"${r}>`})};
const bodyIn=k=>{const s=RBN(k,'stand');return s.replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g,'')};
const vestG=()=>`<g class="btve"><path d="M39 55 Q31.6 60 31 71 Q31 78 33 82.6 H48.2 V60.4 Q44.6 55.6 42.6 54Z" fill="#FF8A3A"/><path d="M61 55 Q68.4 60 69 71 Q69 78 67 82.6 H51.8 V60.4 Q55.4 55.6 57.4 54Z" fill="#FF8A3A"/><path d="M31.4 68 H48.2 V72.4 H31Z M68.6 68 H51.8 V72.4 H69Z" fill="#FFF3B0"/><rect x="47" y="62" width="6" height="4" rx="1.4" fill="#FFFFFF"/><rect x="47" y="75" width="6" height="4" rx="1.4" fill="#FFFFFF"/>${hi(37,61,1.6,3,24,.6)}</g>`;
const ringG=(front,c)=>{const p=front?'M14 75 A36 12 0 0 0 86 75':'M14 75 A36 12 0 0 1 86 75';return `<g class="btri"><path d="${p}" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="${front?'round':'butt'}"/><path d="${p}" stroke="#FFFFFF" stroke-width="13" fill="none" stroke-dasharray="11 15" stroke-dashoffset="${front?4:0}"/>${front?`<path d="M20 74 A32 9 0 0 0 80 74" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`:''}</g>`};
const umbG=c=>`<g class="btum"><path d="M74 62 V6" stroke="#8A6AD0" stroke-width="3.4" stroke-linecap="round"/><path d="M8 14 Q14 -24 56 -26 Q98 -24 104 14 Q96 6 88 14 Q80 6 72 14 Q64 6 56 14 Q48 6 40 14 Q32 6 24 14 Q16 6 8 14Z" fill="${c}"/><path d="M40 14 Q42 -14 56 -26 Q70 -14 72 14 Q64 6 56 14 Q48 6 40 14Z" fill="#fff" opacity=".35"/><circle cx="56" cy="-27" r="3" fill="#8A6AD0"/></g>`;
const RC=['#FF6F8F','#4FB4F0','#FFB43A','#7ACB5A','#B08AF0','#FF9A5A'];
const riderSVG=(k,i)=>`<svg viewBox="-6 -4 112 104" class="btsv" aria-hidden="true">${ringG(0,RC[i%6])}${umbG(RC[(i+2)%6])}${bodyIn(k)}${vestG()}${ringG(1,RC[i%6])}</svg>`;
// 小鴨、小魚（游泳的樣子）
const duckSVG=(big)=>{const u=uid('du'),c=big?['#FFFFFF','#E0E6F2']:['#FFE98A','#FFC93A'];return `<svg viewBox="0 0 100 80" aria-hidden="true"><defs>${lg(u,c[0],c[1])}</defs><path d="M96 34 Q98 60 66 66 H40 Q18 64 20 44 Q40 52 56 42 Q76 34 96 34Z" fill="url(#${u})"/><circle cx="32" cy="28" r="19" fill="url(#${u})"/><path d="M16 28 Q2 28 2 34 Q8 40 19 36Z" fill="#FF9A3A"/><g class="blink" style="transform-box:fill-box;transform-origin:50% 50%"><ellipse cx="26" cy="24" rx="3" ry="3.8" fill="#3A2A5C"/><circle cx="25" cy="22.6" r="1.2" fill="#fff"/></g><ellipse cx="33" cy="33" rx="4" ry="2.4" fill="#FF8FAB" opacity=".55"/><path d="M52 46 Q72 40 84 46 Q76 58 58 56Z" fill="${big?'#CFD8EA':'#FFB42A'}"/>${hi(26,15,6,2.6,-20,.7)}</svg>`};
const fishSVG=(c1,c2)=>{const u=uid('fi');return `<svg viewBox="0 0 90 60" aria-hidden="true"><defs>${lg(u,c1,c2)}</defs><path d="M22 30 L2 12 Q10 30 2 48Z" fill="${c2}"/><path d="M16 30 Q30 6 58 8 Q84 12 86 30 Q84 48 58 52 Q30 54 16 30Z" fill="url(#${u})"/><path d="M42 9 Q54 -2 64 9Z M44 51 Q54 60 60 51Z" fill="${c2}"/><g class="blink" style="transform-box:fill-box;transform-origin:50% 50%"><ellipse cx="68" cy="25" rx="4.4" ry="5.4" fill="#3A2A5C"/><circle cx="69.8" cy="22.8" r="1.8" fill="#fff"/></g><path d="M74 36 Q78 39 82 35" stroke="#7A3A4A" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="62" cy="36" rx="5" ry="3" fill="#fff" opacity=".4"/>${hi(46,16,10,3,-8,.6)}</svg>`};
const wheelSVG=()=>{const cs=['#FF7FA0','#FFC94D','#6FD08A','#5FB4F0'];return `<svg viewBox="0 0 120 190" aria-hidden="true"><path d="M60 62 V184" stroke="#C8925A" stroke-width="7" stroke-linecap="round"/><path d="M62 62 V184" stroke="#E8BC84" stroke-width="2.4" stroke-linecap="round"/><g class="btwr">${[0,1,2,3].map(i=>`<g transform="rotate(${i*90} 60 58)"><path d="M60 58 Q56 20 84 8 Q100 26 88 44 Q76 58 60 58Z" fill="${cs[i]}"/><path d="M60 58 Q66 34 84 8 Q74 36 60 58Z" fill="#fff" opacity=".45"/></g>`).join('')}<circle cx="60" cy="58" r="8" fill="#FFF6E0"/><circle cx="60" cy="58" r="4" fill="#FFB43A"/></g></svg>`};
window.__BT33A={BO,PS,boatSVG,riderSVG,duckSVG,fishSVG,wheelSVG,CL};
/* ================= 3. 場景：天空、遠山、對岸、水裡、近的岸邊 ================= */
const PT=(k,x,y,s,o)=>{try{const a=window.ART33;if(a&&a.on!==false&&a.part){const r=a.part(k,x,y,s,o||{});if(r)return r}}catch(e){}
 if(k==='tree')return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-40" width="10" height="40" rx="4" fill="#A8744A"/><circle cx="0" cy="-62" r="32" fill="#7CCB6A"/><circle cx="-18" cy="-48" r="20" fill="#6ABC5C"/><circle cx="19" cy="-50" r="21" fill="#8AD678"/></g>`;
 if(k==='bush')return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-12" rx="34" ry="17" fill="#6FBF62"/><ellipse cx="-14" cy="-18" rx="16" ry="12" fill="#86D274"/></g>`;
 if(k==='flower')return `<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-9" r="4" fill="${(o&&o.c)||'#FF8FB8'}" transform="rotate(${a} 0 -5)"/>`).join('')}<circle cx="0" cy="-5" r="3" fill="#FFE27A"/></g>`;return ''};
const SKY={day:{s:['#6FC0F8','#B8E4FF','#F2FBFF'],h1:'#B4DCD0',h2:'#8FCF94',g:['#A4E07C','#5CB85E'],w:['#8FE0F2','#3FA6DC','#2A7FC0'],f:'#6CC8F0',t:undefined},
 sunset:{s:['#FF9E8A','#FFC9A0','#FFEFD0'],h1:'#D8B0C8',h2:'#B0B88C',g:['#C4D87A','#7FB058'],w:['#A8D0F0','#5FA4E0','#3A78C0'],f:'#7FB8F0',t:undefined},
 sakura:{s:['#9AD4FA','#FFD9EA','#FFF6FA'],h1:'#D8C8E8',h2:'#A8D4A8',g:['#B4E48C','#6AC070'],w:['#B0E8F4','#58B4E2','#3A8CCB'],f:'#80D0F0',t:'#FFB3D1'}};
const cloudG=(x,y,s,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="15" fill="${c}"/><ellipse cx="-18" cy="-11" rx="20" ry="16" fill="${c}"/><ellipse cx="14" cy="-15" rx="25" ry="20" fill="${c}"/><ellipse cx="0" cy="7" rx="38" ry="8" fill="#C8DCF4" opacity=".4"/></g>`;
function backSVG(kind,W,H,sf,shY,port,u,rs=60,xf=0){const K=SKY[kind],id=uid('g');const hz=sf-6;const ix=port?W*.77:W*.815;
 const weed=(x,y,h,c,d)=>`<g class="btwd" style="transform-origin:${x}px ${y}px;animation-delay:-${d}s"><path d="M${x} ${y} Q${x-9} ${y-h*.35} ${x+2} ${y-h*.6} Q${x+11} ${y-h*.85} ${x+1} ${y-h}" stroke="${c}" stroke-width="${7*u}" fill="none" stroke-linecap="round"/>${[.3,.55,.8].map((k,i)=>`<ellipse cx="${x+(i%2?8:-7)*u}" cy="${y-h*k}" rx="${8*u}" ry="${3.8*u}" fill="${c}" transform="rotate(${i%2?-30:30} ${x+(i%2?8:-7)*u} ${y-h*k})"/>`).join('')}</g>`;
 const by=shY+10;   // 近的岸邊會蓋住水底，水底畫在岸邊上面一點
 const sd=shY-26*u;
 return `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.s[0]}"/><stop offset=".6" stop-color="${K.s[1]}"/><stop offset="1" stop-color="${K.s[2]}"/></linearGradient><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.w[0]}"/><stop offset=".45" stop-color="${K.w[1]}"/><stop offset="1" stop-color="${K.w[2]}"/></linearGradient>${lg(id+'g',K.g[0],K.g[1])}${lg(id+'d','#FFF0C4','#EACB8E')}${lg(id+'i','#FFF2CC','#E8C88E')}<radialGradient id="${id}o"><stop offset="0" stop-color="#FFFBE0"/><stop offset=".35" stop-color="#FFF0A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF0A8" stop-opacity="0"/></radialGradient></defs>
 <rect width="${W}" height="${sf+30}" fill="url(#${id}s)"/>
 <circle cx="${W*.14}" cy="${sf*(kind==='sunset'?.6:.34)}" r="${120*u}" fill="url(#${id}o)"/><circle cx="${W*.14}" cy="${sf*(kind==='sunset'?.6:.34)}" r="${34*u}" fill="${kind==='sunset'?'#FFE08A':'#FFF3B0'}"/>
 <g class="btcl" style="--d:70s">${cloudG(W*.36,sf*.24,.95*u)}${cloudG(W*1.02,sf*.36,.8*u)}</g><g class="btcl" style="--d:100s">${cloudG(W*.66,sf*.17,1.15*u)}${cloudG(W*.1,sf*.16,.7*u)}</g>
 <path d="M0 ${hz-46*u} Q${W*.12} ${hz-120*u} ${W*.3} ${hz-58*u} Q${W*.46} ${hz-140*u} ${W*.64} ${hz-60*u} Q${W*.82} ${hz-118*u} ${W} ${hz-54*u} V${sf+20} H0Z" fill="${K.h1}"/>
 <path d="M0 ${hz-22*u} Q${W*.2} ${hz-66*u} ${W*.42} ${hz-26*u} Q${W*.62} ${hz-60*u} ${W*.8} ${hz-28*u} Q${W*.92} ${hz-44*u} ${W} ${hz-24*u} V${sf+20} H0Z" fill="${K.h2}"/>
 ${[[.04,.52],[.12,.42],[.25,.36],[.38,.46],[.5,.38],[.61,.44],[.7,.36]].filter((_,i)=>!port||i%2===0).map(([x,s],i)=>PT('tree',W*x,hz-14*u+(i%2)*6*u,s*1.75*u,{c:K.t||(i%3===1?'#8AD678':undefined)})).join('')}
 <path d="M0 ${hz-12*u} Q${W*.3} ${hz-22*u} ${W*.7} ${hz-10*u} L${W} ${hz-12*u} V${sf+24} H0Z" fill="url(#${id}g)"/>
 <rect x="0" y="${sf}" width="${W}" height="${H-sf}" fill="url(#${id}w)"/>
 ${[.12,.3,.5,.68].map((x,i)=>`<path class="btry" style="animation-delay:-${i*1.3}s" d="M${W*x} ${sf} h${54*u} L${W*x+130*u} ${shY+30} h${-90*u}Z" fill="#fff" opacity=".13"/>`).join('')}
 <path d="M0 ${sd} Q${W*.22} ${sd-22*u} ${W*.44} ${sd-4*u} Q${W*.66} ${sd-20*u} ${W} ${sd-34*u} V${H} H0Z" fill="url(#${id}d)"/>
 ${[[.17,16,'#B4BED2'],[.2,9,'#D0C0E0'],[.45,12,'#A8B4C8'],[.62,18,'#BCC6D8'],[.66,9,'#F0D0B8']].map(([x,r,c])=>`<ellipse cx="${W*x}" cy="${sd+2*u}" rx="${r*1.5*u}" ry="${r*u*.8}" fill="${c}"/>${hi(W*x-r*.5*u,sd-r*.2*u,r*.5*u,r*.2*u,0,.5)}`).join('')}
 <path d="${star(W*.36,sd+3*u,11*u,.5)}" fill="#FF9A7A"/><path d="${star(W*.55,sd+8*u,8*u,.5)}" fill="#FFC27A"/>
 ${weed(W*.03,sd+14*u,96*u,'#3FAE7A',0)}${weed(W*.065,sd+14*u,64*u,'#6FCB8A',1.2)}${weed(W*.52,sd+10*u,56*u,'#5CC08A',.6)}${weed(W*.72,sd+4*u,82*u,'#3FAE7A',1.8)}${weed(W*.755,sd+2*u,54*u,'#8FD89A',2.6)}
 ${[['#FFB45A','#FF7F4A',.62,'a'],['#8FD0FF','#4F9CE8',.42,'b'],['#FFA8CC','#F06A9E',.78,'c']].map(([a,b,q,c])=>`<g class="btfs ${c}" style="--w:${W}px"><svg x="0" y="${sf+(sd-sf)*q-20*u}" width="${56*u}" height="${38*u}" viewBox="0 0 90 60" overflow="visible">${fishSVG(a,b).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></g>`).join('')}
 <g>${[0,1,2,3,4,5].map(i=>`<circle class="btbb" cx="${W*(.56+(i%3)*.012)}" cy="${sd}" r="${(3+i%3)*u}" fill="none" stroke="#fff" stroke-width="${1.6*u}" style="--h:${-(sd-sf)}px;animation-delay:-${i*.8}s"/>`).join('')}</g>
 ${(()=>{const T=sf-rs-5,x1=xf||W*.84,x0=x1-52*u;return `<path class="btgd" d="M${x0} ${sf} Q${x0+16*u} ${T+8*u} ${x1} ${T+2*u} Q${(x1+W)/2} ${T-7*u} ${W+10} ${T-2*u} V${sf+4} H${x0}Z" fill="url(#${id}g)"/><path d="M${x1-16*u} ${T+8*u} Q${x1-4*u} ${T+4.5*u} ${x1+8*u} ${T+4*u} Q${(x1+W)/2} ${T-4*u} ${W} ${T}" stroke="#fff" stroke-width="${3*u}" fill="none" opacity=".4" stroke-linecap="round"/>`})()}
 <path class="btgd" d="M${ix-52*u} ${shY+20} Q${ix-20*u} ${sf+44*u} ${ix+6*u} ${sf+2} Q${ix+30*u} ${sf-34*u} ${ix+86*u} ${sf-44*u} Q${W-20} ${sf-52*u} ${W+10} ${sf-46*u} V${shY+20}Z" fill="url(#${id}i)"/>
 <path class="btgd" d="M${ix+10*u} ${sf-6*u} Q${ix+34*u} ${sf-42*u} ${ix+88*u} ${sf-52*u} Q${W-20} ${sf-62*u} ${W+10} ${sf-54*u} V${sf-20*u} Q${W-60*u} ${sf-8*u} ${ix+60*u} ${sf-12*u} Q${ix+30*u} ${sf-10*u} ${ix+10*u} ${sf-6*u}Z" fill="url(#${id}g)"/>
 ${[[.3,.36,13,'#E8C8A0'],[.62,.24,10,'#D8B48A'],[.5,.62,17,'#DCC09A'],[.8,.5,12,'#EAD0A8']].map(([a,b,q,c])=>`<ellipse cx="${ix+(W-ix)*a}" cy="${sf+(shY-sf)*b}" rx="${q*1.5*u}" ry="${q*u*.8}" fill="${c}"/>`).join('')}<path d="${star(ix+(W-ix)*.68,sf+(shY-sf)*.72,12*u,.5)}" fill="#FF9A7A"/>
 ${PT('tree',W-34*u,sf-52*u,1.25*u,{c:K.t})}${PT('bush',W-8*u,sf-44*u,.8*u)}
 <g transform="translate(${ix+62*u} ${sf-52*u}) scale(${u})"><path d="M0 0 V-74" stroke="#C8925A" stroke-width="5" stroke-linecap="round"/><g class="btsail"><path d="M2 -74 L44 -62 L2 -46Z" fill="#FF7FA0"/><path d="${star(14,-60,7)}" fill="#FFF3B0"/></g></g>`}
function frontSVG(kind,W,H,sf,shY,u){const K=SKY[kind],id=uid('v');let a=`M${-W} ${sf}`;for(let x=-W;x<W*2;x+=80*u)a+=` q${20*u} ${-7*u} ${40*u} 0 t${40*u} 0`;
 return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.f}" stop-opacity=".34"/><stop offset="1" stop-color="${K.w[2]}" stop-opacity=".16"/></linearGradient></defs><g class="btwv" style="--x:${80*u}px"><path d="${a} V${H} H${-W}Z" fill="url(#${id})"/><path d="${a}" stroke="#FFFFFF" stroke-width="${4*u}" fill="none" opacity=".9" stroke-linecap="round"/></g><g class="btwv b" style="--x:${80*u}px"><path d="${a}" stroke="#FFFFFF" stroke-width="${2.4*u}" fill="none" opacity=".45" transform="translate(${30*u} ${12*u})"/></g>`}
function shoreSVG(kind,W,H,shY,port,u){const K=SKY[kind],id=uid('n');const cs=['#FF8FB8','#FFE27A','#FFFFFF','#B8A0FF','#FF9A6A'];const y=x=>shY+Math.sin(x*6.2+.6)*7*u;
 return `<defs>${lg(id,K.g[0],K.g[1])}${lg(id+'d','#F6DDA8','#D8B070')}</defs><path d="M0 ${shY-6*u} Q${W*.25} ${shY-20*u} ${W*.5} ${shY-6*u} T${W} ${shY-10*u} V${H} H0Z" fill="url(#${id}d)"/><path d="M0 ${shY+8*u} Q${W*.25} ${shY-6*u} ${W*.5} ${shY+8*u} T${W} ${shY+4*u} V${H} H0Z" fill="url(#${id})"/>
 <path d="M0 ${shY+8*u} Q${W*.25} ${shY-6*u} ${W*.5} ${shY+8*u} T${W} ${shY+4*u}" stroke="#DDF7B0" stroke-width="${4*u}" fill="none" opacity=".8"/>
 ${[[.3,.42,120],[.62,.5,150],[.9,.4,110],[.46,.82,170],[.8,.86,140],[.08,.8,100]].map(([x,q,w],i)=>`<ellipse cx="${W*x}" cy="${shY+(H-shY)*q}" rx="${w*u}" ry="${w*.17*u}" fill="${i%2?'#FFFFFF':K.g[1]}" opacity="${i%2?.16:.22}"/>`).join('')}
 ${[[.27,.36],[.4,.6],[.49,.34],[.61,.66],[.72,.36],[.86,.6],[.95,.34],[.36,.93],[.56,.9],[.77,.94]].map(([x,q],i)=>`<path d="M${W*x-8*u} ${shY+(H-shY)*q} q${2*u} ${-13*u} ${-3*u} ${-19*u} M${W*x} ${shY+(H-shY)*q} q0 ${-15*u} ${1*u} ${-24*u} M${W*x+8*u} ${shY+(H-shY)*q} q${-1*u} ${-12*u} ${5*u} ${-18*u}" stroke="${i%2?'#4FA85A':'#7CC860'}" stroke-width="${3.2*u}" fill="none" stroke-linecap="round"/>`).join('')}
 ${[.02,.205,.4,.57,.76,.975].map((x,i)=>PT('flower',W*x,y(x)+(22+(i%2)*12)*u,(1.7+.3*(i%3))*u,{c:cs[i%5]})).join('')}
 ${[[.3,.5],[.52,.56],[.68,.44],[.9,.5],[.235,.9]].map(([x,q],i)=>PT('flower',W*x,shY+(H-shY)*q,1.7*u,{c:cs[(i+2)%5]})).join('')}
 ${[.33,.66].map((x,i)=>`<g class="btwd" style="transform-origin:${W*x}px ${shY+6*u}px;animation-delay:-${i}s">${[-10,-3,5,12].map((d,j)=>`<path d="M${W*x+d*u} ${shY+8*u} Q${W*x+d*1.5*u} ${shY-24*u} ${W*x+d*2*u} ${shY-(40+j%2*14)*u}" stroke="#5FAE5A" stroke-width="${3.4*u}" fill="none" stroke-linecap="round"/>`).join('')}<ellipse cx="${W*x+10*u}" cy="${shY-56*u}" rx="${4*u}" ry="${11*u}" fill="#B07840"/></g>`).join('')}`}

/* ================= 4. 聲音（合成） ================= */
let AC=null,NZ=null,WG=null,OFF=null;
function au(){try{const a=OFF||audio();if(!a||(!OFF&&(!S.sound||a.state!=='running')))return null;if(AC!==a){AC=a;WG=null;const n=NZ=a.createBuffer(1,a.sampleRate,a.sampleRate),d=n.getChannelData(0);let x=5;for(let i=0;i<d.length;i++){x=(x*16807)%2147483647;d[i]=x/1073741823.5-1}}return a}catch(e){return null}}
const vo=()=>talking()?1.2:2.3;
function tn(type,f,dl,v,d,f2){const a=au();if(!a)return;const t=a.currentTime+dl+.005,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*vo(),t+.008);g.gain.exponentialRampToValueAtTime(.0006,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.04)}
function ns(dl,v,d,f,q=.8,type='bandpass',f2){const a=au();if(!a)return;const t=a.currentTime+dl+.005,s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();s.buffer=NZ;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.linearRampToValueAtTime(f2,t+d);b.Q.value=q;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*vo(),t+.012);g.gain.exponentialRampToValueAtTime(.0006,t+d);s.connect(b).connect(g).connect(a.destination);s.start(t,Math.random()*.5);s.stop(t+d+.04)}
const FX={plop:w=>{tn('sine',620-w*60,0,.2,.16+w*.02,150-w*12);ns(.01,.12+w*.02,.18,900)},splash:()=>{ns(0,.3,.5,1400,.6,'bandpass',500);tn('sine',300,.02,.14,.3,90)},
 giggle:(d=0)=>{[0,.1,.2,.32,.42].forEach((x,i)=>tn('triangle',[720,880,760,940,820][i]*(1+Math.random()*.08),d+x,.09,.09,[980,1080,960,1160,980][i]))},
 glug:()=>{for(let i=0;i<9;i++)tn('sine',170+Math.random()*120,i*.19,.16,.13,320+Math.random()*180)},hop:()=>tn('sine',360,0,.13,.17,700),drip:()=>tn('sine',1300,0,.1,.08,700),quack:(d=0)=>{[0,.17].forEach(x=>{tn('sawtooth',430,d+x,.07,.12,300);ns(d+x,.12,.1,1100,2)})},
 count:n=>{const f=[523,587,659,784,880,1047,1175,1319,1568][n-1]||1568;tn('triangle',f,0,.2,.45);tn('sine',f*2,0,.08,.35)},rain:()=>ns(0,.09,5.4,5200,.4,'highpass'),croak:()=>{[0,.14].forEach(d=>{tn('square',170,d,.06,.12,125);tn('triangle',340,d,.08,.12,250)})},wave:()=>ns(0,.22,1.5,420,.7,'bandpass',900),
 yay:()=>[523,659,784,1047].forEach((f,i)=>{tn('triangle',f,i*.1,.18,.5);tn('sine',f*2,i*.1,.06,.4)}),
 wind:v=>{const a=au();if(!a)return;if(!WG){if(!v)return;const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();s.buffer=NZ;s.loop=true;b.type='bandpass';b.frequency.value=620;b.Q.value=.9;g.gain.value=.0001;s.connect(b).connect(g).connect(a.destination);s.start();WG={s,b,g}}WG.g.gain.setTargetAtTime(v*.2*vo()+.00001,a.currentTime,.12);WG.b.frequency.setTargetAtTime(420+v*620,a.currentTime,.2)},
 off:()=>{if(WG){try{WG.g.gain.value=0;WG.s.stop()}catch(e){}WG=null}}};

/* ================= 5. 畫面 ================= */
let tok=0,G=null,FRM='park';const EVS=['fish','duck','rain','frog','wave'];const EVN={fish:'小魚推船',duck:'鴨子排隊',rain:'下雨撐傘',frog:'青蛙搭船',wave:'大波浪',turtle:'烏龜渡船'};
const handSVG=()=>{try{return IST.handSVG}catch(e){return ''}};
const cardBox=(inner,c1,c2)=>{const u=uid('kb');return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs>${lg(u,c1,c2)}</defs><rect x="2" y="2" width="96" height="96" rx="20" fill="#FFFFFF"/><rect x="7" y="7" width="86" height="86" rx="15" fill="url(#${u})"/><path d="M7 66 Q28 58 50 66 T93 66 V78 Q93 93 78 93 H22 Q7 93 7 78Z" fill="#4FB0E8"/><path d="M7 66 Q28 58 50 66 T93 66" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/>${inner}</svg>`};
const inn=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const boatCard=k=>cardBox(`<g transform="translate(50 61) scale(.27)">${inn(boatSVG(k))}</g>`,'#D8F2FF','#A8DCFA');
const evCard=k=>cardBox(k==='fish'?`<g transform="translate(20 28) scale(.68)">${inn(fishSVG('#FFB45A','#FF7F4A'))}</g>`:k==='duck'?`<g transform="translate(44 30) scale(.46)">${inn(duckSVG(1))}</g><g transform="translate(18 46) scale(.26)">${inn(duckSVG(0))}</g>`:k==='rain'?`<g transform="translate(20 34) scale(.56)">${umbG('#FF8FB8')}</g>${[[20,24],[78,22],[84,44],[16,48]].map(([x,y])=>`<path d="M${x} ${y} q5 8 0 11 q-5 -3 0 -11Z" fill="#7FC8FF"/>`).join('')}`:k==='frog'?`<g transform="translate(22 14) scale(.56)">${bodyIn('frog')}</g>`:k==='wave'?`<path d="M14 66 Q22 28 52 30 Q74 34 68 52 Q60 44 52 50 Q46 60 60 68Z" fill="#7FD0F8"/><path d="M14 66 Q22 28 52 30 Q74 34 68 52" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`:`<g transform="translate(46 62) scale(.25)">${inn(boatSVG('turtle'))}</g>`,...(k==='rain'?['#C8D4EC','#9FB4DC']:['#FFF3C8','#FFD8A8']));
function crew(){const o=[];const t=(w,n)=>shuf(PS[w].filter(k=>roundBody.has(k))).slice(0,n).forEach(k=>o.push({k,w}));t(6,1);t(3,2);t(2,2);t(1,3);return shuf(o)}

SCREENS.boat33=function(){const my=++tok;const live=()=>my===tok&&S.screen==='boat33';const o=st(),calm=RM();
 const kd=pick(['day','sunset','sakura'].filter(x=>x!==o.k));o.k=kd;let td='';try{td=today()}catch(e){}const first=o.day!==td;o.day=td;sv();
 screen.innerHTML=`<div class="bt33${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="btback" type="button">回小水盆</button><h2 class="gtitle">小船載客</h2><span class="phsp"></span></div><div class="btsc" id="btsc"></div></div>`;
 const root=$1('.bt33'),sc=$1('#btsc');
 const g=G={state:'pick',boat:null,an:[],load:0,trips:0,used:{},isle:0,newK:[],tips:{},sinks:0,hold:0,p:0,v:0,x:0,y:0,vy:0,tilt:0,vt:0,t0:performance.now(),touch:Date.now(),swim:[],fr:[]};
 sc.innerHTML=`<svg class="btbg" preserveAspectRatio="none" aria-hidden="true"></svg><div class="btbk" hidden></div><div class="btfr" hidden></div><svg class="btwf" preserveAspectRatio="none" aria-hidden="true"></svg><svg class="btsh" preserveAspectRatio="none" aria-hidden="true"></svg><div class="btam" aria-hidden="true"></div>
  <div class="btme" aria-hidden="true"><span>${(()=>{try{return princess(Object.assign({},S.look,{pet:''}))}catch(e){try{return princess(S.look)}catch(_){return ''}}})()}</span></div>
  <button type="button" class="btwh" id="btwh" aria-label="大風車">${wheelSVG()}</button><div class="btfx" id="btfx"></div>
  <button type="button" class="btsw" id="btsw" aria-label="換船" hidden><svg viewBox="${BVB}">${inn(boatSVG('paper'))}</svg><b>換船</b></button>
  <div class="bttip" id="bttip" hidden><span></span><button type="button" class="speak btsp" aria-label="再聽一次">${ICON.speaker('#2A2266')}</button></div><div class="bthand" id="bthand" hidden aria-hidden="true">${handSVG()}</div>`;
 const bk=$1('.btbk'),fr=$1('.btfr'),fx=$1('#btfx'),wh=$1('#btwh'),me=$1('.btme'),tipE=$1('#bttip'),hand=$1('#bthand'),swb=$1('#btsw');
 /* ----- 大小、位置 ----- */
 const Z={};
 function lay(){const R=sc.getBoundingClientRect(),w=Math.max(R.width,1),h=Math.max(R.height,1),port=w<h*1.05;sc.classList.toggle('port',port);const W=port?600:1000,H=W*h/w,k=w/W;Object.assign(Z,{w,h,port,W,H,k});
  Z.sf=H*(port?(H<1000?.37:.33):.42);sc.style.setProperty('--wy',(Z.sf*k+30).toFixed(0)+'px');Z.sh=H*(port?.585:.735);Z.u=port?1:clamp(H/600,.62,1.08);Z.bs=port?.86:Z.u;Z.as=port?1.1:Math.max(.78,Z.u*1.12);Z.ss=port?1.42:1.1;Z.x0=port?166:Math.round(300);Z.x1=port?340:688;Z.bot=Z.sh-30*Z.u;
  Z.slots=port?Array.from({length:8},(_,i)=>[86+(i%4)*143,H*(i<4?.8:.975)]):Array.from({length:8},(_,i)=>[268+i*97,H*.968]);
  Z.land=innerHeight<=500;sc.style.setProperty('--tx',((Z.x0+124)*k).toFixed(0)+'px');sc.style.setProperty('--tw',(406*k).toFixed(0)+'px');sc.style.setProperty('--tv',((Z.x0+(Z.x1-Z.x0)*.34-118)*k-10).toFixed(0)+'px');sc.style.setProperty('--ta',((Z.x1-128)*k-10).toFixed(0)+'px');Z.ias=port?.62:.78;Z.fy=Z.sf-(port?10:12*Z.u);Z.by=Z.fy-68*Z.as*Z.ias;Z.xr=port?595:990;Z.xb=Z.xr-(SZ[6]+SZ[3]*2+SZ[2])*Z.as*Z.ias*.62;Z.isF=port?[583,556,529,502,475]:[973,939,905,871,837];
  const bg=$1('.btbg'),wf=$1('.btwf'),sh=$1('.btsh');const vb=`0 0 ${W} ${H.toFixed(1)}`;bg.setAttribute('viewBox',vb);wf.setAttribute('viewBox',vb);sh.setAttribute('viewBox',vb);bg.innerHTML=backSVG(kd,W,H,Z.sf,Z.sh,port,Z.u,(port?10:12*Z.u)+68*Z.as*(port?.62:.78),Z.xb-6);wf.innerHTML=frontSVG(kd,W,H,Z.sf,Z.sh,Z.u);sh.innerHTML=shoreSVG(kd,W,H,Z.sh,port,Z.u);
  const mh=(port?168:200*Z.u);me.style.cssText=`left:${(port?52:62)*k}px;top:${((port?Z.sh+42:H*.965)-mh)*k}px;height:${mh*k}px`;const hh=(port?150:178*Z.u);wh.style.cssText=`left:${((port?142:166)-hh*.316)*k}px;top:${((port?Z.sh+44:H*.95)-hh)*k}px;width:${hh*.632*k}px;height:${hh*k}px`;
  bk.style.width=fr.style.width=350*Z.bs*k+'px';bk.style.height=fr.style.height=184*Z.bs*k+'px';
  try{const am=$1('.btam');am.innerHTML='';if(window.GC29&&GC29.amb)GC29.amb(am,kd==='sakura'?{petal:9,fly:['butterfly']}:kd==='sunset'?{fly:['bird','bird']}:{fly:['bird','butterfly']},{ground:40})}catch(e){}
  g.an.forEach(a=>{if(a.m==='shore')a.sc=Z.ss;else if(a.m==='isle')a.sc=Z.ias;size(a)});if(!g.boat)g.x=Z.x0}
 const tip=(k,extra)=>{const t=CL[k];if(!t)return Promise.resolve();g.tipK=k;$1('span',tipE).textContent=ht(t);tipE.hidden=false;tipE.classList.remove('in');void tipE.offsetWidth;tipE.classList.add('in');clearTimeout(g.tipT);g.tipT=setTimeout(()=>{if(live())tipE.hidden=true},6500);return sayL([t].concat(extra||[]))};
 // 排在現在那句後面念（最多等 4.5 秒；情況變了就不念）
 const tipQ=(k,ok)=>{const p=g.tq||Promise.resolve();const q=race(p,4500).then(()=>{if(live()&&(!ok||ok()))return race(tip(k),5000)});g.tq=q;return q};
 const tipN=k=>{const q=race(tip(k),5000);g.tq=q;return q};
 $1('.btsp',tipE).onclick=()=>{if(g.tipK)sayL([CL[g.tipK]])};
 const point=(e,dy=.4)=>{if(!e){hand.hidden=true;return}const r=e.getBoundingClientRect(),q=sc.getBoundingClientRect();hand.hidden=false;hand.style.left=(r.left-q.left+r.width*.55)+'px';hand.style.top=(r.top-q.top+r.height*dy)+'px'};
 const drop=(x,y,n,c,big)=>{if(calm||fx.childElementCount>60)return;for(let i=0;i<n;i++){const s=document.createElement('i');s.className='btdr';const a=-Math.PI*(.15+.7*Math.random()),d=(big?50:28)*(0.5+Math.random());s.style.cssText=`left:${x*Z.k}px;top:${y*Z.k}px;--x:${(Math.cos(a)*d*Z.k*1.4).toFixed(0)}px;--y:${(Math.sin(a)*d*Z.k*1.6).toFixed(0)}px;--c:${c||'#E8F8FF'}`;fx.appendChild(s);setTimeout(()=>s.remove(),760)}};
 const ripple=(x,y,s=1)=>{if(calm)return;const e=document.createElement('i');e.className='btrp';e.style.cssText=`left:${x*Z.k}px;top:${y*Z.k}px;--s:${(90*s*Z.k).toFixed(0)}px`;fx.appendChild(e);setTimeout(()=>e.remove(),1000)};
 const bub=(x,y,n)=>{if(calm)return;for(let i=0;i<n;i++)setTimeout(()=>{if(!live())return;const e=document.createElement('i');e.className='btbu';const r=6+Math.random()*12;e.style.cssText=`left:${(x+(Math.random()-.5)*120*Z.bs)*Z.k}px;top:${y*Z.k}px;width:${r}px;height:${r}px;--y:${(-(y-Z.sf)*Z.k).toFixed(0)}px`;fx.appendChild(e);setTimeout(()=>e.remove(),1500)},i*110)};
 /* ----- 動物 ----- */
 function size(a){const z=SZ[a.w]*Z.as*(a.sc||1);a.h=z*1.04;a.wd=a.h*1.077;a.el.style.width=a.wd*Z.k+'px';a.el.style.height=a.h*Z.k+'px'}
 function add(k,w,i){const el=document.createElement('button');el.type='button';el.className='bta';el.setAttribute('aria-label','小動物');el.innerHTML=`<span>${riderSVG(k,i)}</span>`;const a={k,w,el,i,m:'shore',sl:i};sc.insertBefore(el,fx);g.an.push(a);
  let pd=0;el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pd=1;tapA(a)});el.addEventListener('click',()=>{if(pd){pd=0;return}tapA(a)});return a}
 const zi=(a,z)=>{if(a.z!==z){a.z=z;a.el.style.zIndex=z}};
 const cls=(a,c,on)=>a.el.classList.toggle(c,on);
 const aboard=()=>g.an.filter(a=>a.m==='boat'||(a.m==='hop'&&a.to==='boat'));
 const sum=()=>aboard().reduce((s,a)=>s+a.w,0);
 // 船上的位置：從左到右排，太多就擠一點
 function seats(){const L=aboard(),B=BO[g.boat];if(!B)return;const ws=L.map(a=>SZ[a.w]*Z.as*.6),dw=B.w*Z.bs*(g.boat==='turtle'?.86:.8),tot=ws.reduce((s,x)=>s+x,0),q=Math.min(1,dw/Math.max(tot,1));let x=-tot*q/2;L.forEach((a,i)=>{a.ox=x+ws[i]*q/2;x+=ws[i]*q;a.seat=i})}
 const FY={leaf:8,paper:22,foil:20,wood:1,turtle:4};
 const seatXY=a=>{const c=Math.cos(g.tilt),s=Math.sin(g.tilt),ox=a.ox||0,oy=(FY[g.boat]||0)*Z.bs;return [g.x+ox*c-oy*s,g.y+ox*s+oy*c]};
 function hop(a,to,tg,done,h=90,d=520){a.m='hop';a.to=to;a.hp={s0:a.sc||1,sc:to==='shore'?Z.ss:to==='isle'?Z.ias:1,x:a.x,y:a.y,t:performance.now(),d:calm?1:d,h:h*Z.u,tg,done};zi(a,11);FX.hop()}
 function board(a){hop(a,'boat',()=>seatXY(a),()=>{a.m='boat';zi(a,4);cls(a,'ab',true);const B=BO[g.boat];g.vy+=(12+a.w*13)*Z.bs;g.vt+=clamp((a.ox||0)/(B.w*Z.bs),-.5,.5)*a.w*.12;FX.plop(a.w);ripple(g.x+(a.ox||0),Z.sf,.8+a.w*.1);drop(g.x-B.w*.45*Z.bs,Z.sf,2+a.w);drop(g.x+B.w*.45*Z.bs,Z.sf,2+a.w);landed(a)},120+a.w*4);seats()}
 function ashore(a,quiet){const s=Z.slots[a.sl];cls(a,'ab',false);hop(a,'shore',()=>s,()=>{a.m='shore';zi(a,9);cls(a,'sw',false);if(!quiet)FX.plop(1)},110);seats()}
 const ratio=()=>g.boat?sum()/BO[g.boat].cap:0;
 function tapA(a){g.touch=Date.now();point(null);const s=g.state;
  if(s==='event'&&g.ev==='rain'&&a.m==='boat'){umb(a);return}
  if(s==='arrive'&&g.off&&(a.m==='boat'||a.m==='tow')){g.off(a);return}
  if(a.m==='swim'||a.m==='isle'||(a.m==='boat'&&s!=='load')){if(!calm){a.el.classList.remove('jy');void a.el.offsetWidth;a.el.classList.add('jy')}if(a.m==='swim')FX.giggle();else FX.hop();return}
  if(s!=='load'){if(s==='pick'&&a.m==='shore'&&!calm){a.el.classList.remove('jy');void a.el.offsetWidth;a.el.classList.add('jy');FX.hop()}return}
  if(a.m==='shore')board(a);else if(a.m==='boat'){a.m='hop';ashore(a);setTimeout(()=>{if(live())ready()},60)}}
 function landed(a){if(g.state!=='load')return;const r=ratio();const n=aboard().length;
  if(r>1.001){g.state='sink';swb.hidden=true;setTimeout(()=>{if(live())sink(a)},calm?100:420);return}
  if(first&&!g.tips.vest){g.tips.vest=1;g.tq=race(sayL([OLD.vest]),5000)}
  else if(r>=.78){if(g.nearB!==g.boat+g.trips){g.nearB=g.boat+g.trips;tipQ('BT33_near',()=>g.state==='load'&&ratio()>=.78)}[0,.18,.4].forEach(d=>setTimeout(()=>{if(live()&&g.boat){drop(g.x+(Math.random()<.5?-1:1)*BO[g.boat].w*.48*Z.bs,Z.sf-4,3);FX.drip()}},d*1000));g.vt+=.12}
  else if(n>=2&&!g.tips.low&&!talking()){g.tips.low=1;tip('BT33_low')}
  ready()}
 function ready(){const ok=g.state==='load'&&aboard().length>0;wh.classList.toggle('ok',ok||g.state==='go');if(ok&&!g.tips.blow&&(aboard().length>=2||ratio()>=.5)){g.tips.blow=1;g.blowT=Date.now()+2600}}
 /* ----- 沉下去（好笑）→ 浮上來 → 再試一次 ----- */
 async function sink(last){const B=BO[g.boat],k=g.boat;g.sinks++;g.sinkB=(g.sinkB===k?1:0)+(g.sinkB===k?1:0);wh.classList.remove('ok');tipN('BT33_sink');FX.glug();g.sk={t:performance.now()};bub(g.x,Z.bot-20,12);
  await wt(calm?300:760);if(!live())return;
  const L=aboard();const span=Math.min(Z.W*.3,40+L.length*46*Z.as);L.forEach((a,i)=>{a.m='swim';a.sx=clamp(g.x+(L.length>1?(i/(L.length-1)-.5):0)*span*1.5,60,Z.x1);a.x=a.sx;a.y=Z.sf+90;a.st=performance.now()+i*150;zi(a,5);cls(a,'ab',true);cls(a,'sw',true);setTimeout(()=>{if(!live())return;FX.giggle();drop(a.sx,Z.sf,7,0,1);ripple(a.sx,Z.sf,1.2)},i*150+260)});FX.splash();
  await wt(calm?700:1500);if(!live())return;tipQ('BT33_ring');
  if(B.light){await wt(calm?100:500);if(!live())return;g.sk=null;g.vy=-160;bub(g.x,Z.bot-30,5);if(!g.tips.self){g.tips.self=1;tipQ('BT33_self')}await wt(900)}
  else{// 小魚從底下把船推上來
   await wt(calm?100:700);if(!live())return;const f=[-.32,0,.32].map((d,i)=>{const e=document.createElement('i');e.className='btpf';e.innerHTML=fishSVG(...[['#FFB45A','#FF7F4A'],['#8FD0FF','#4F9CE8'],['#FFA8CC','#F06A9E']][i]);e.dataset.d=d;fx.appendChild(e);return e});g.push=f;g.sk=null;g.lift=performance.now();FX.glug();if(!g.tips.fu){g.tips.fu=1;tipQ('BT33_fishup')}await wt(calm?300:1900);f.forEach(e=>{e.classList.add('by');setTimeout(()=>e.remove(),700)});g.push=null;g.lift=0}
  if(!live())return;L.forEach((a,i)=>setTimeout(()=>{if(live()&&a.m==='swim')ashore(a,i>0)},i*160));await wt(L.length*160+700);if(!live())return;g.state='load';swb.hidden=false;seats();ready();
  const big=last&&last.w>B.cap;if(big||g.sinks%2===0&&k!=='wood'){swb.classList.add('gl3');tipQ('BT33_big',()=>g.state==='load');point(swb,.5)}}
 /* ----- 選船 ----- */
 function choose(){g.state='pick';sc.classList.add('pk');swb.hidden=true;wh.classList.remove('ok');const p=document.createElement('div');p.className='btpk';p.innerHTML=['leaf','paper','foil','wood'].map((k,i)=>`<button type="button" data-k="${k}" style="--i:${i}" aria-label="${BO[k].n}"><span>${boatSVG(k)}</span><b>${BO[k].n}</b></button>`).join('');sc.appendChild(p);
  $a('button',p).forEach(b=>b.onclick=()=>{const k=b.dataset.k;snd('pop');g.touch=Date.now();b.classList.add('sel');$a('button',p).forEach(x=>x.disabled=true);point(null);setTimeout(()=>{p.remove()},calm?0:260);setBoat(k)});tip('BT33_pick',null)}
 function setBoat(k,from){sc.classList.remove('pk');g.boat=k;bk.innerHTML=boatSVG(k,'back');fr.innerHTML=boatSVG(k,'front');bk.hidden=fr.hidden=false;g.p=0;g.v=0;g.sk=null;g.x=from==null?-190*Z.bs:from;g.slide=1;g.y=Z.sf-BO[k].h*.8*Z.bs;g.tilt=0;if(k!=='turtle'){swb.innerHTML=`<svg viewBox="${BVB}">${inn(boatSVG(k))}</svg><b>換船</b>`;swb.classList.remove('gl3');g.state='load';swb.hidden=false;
   if(!g.tips.load){g.tips.load=1;tip('BT33_load')}else sayL([CL['BT33_b_'+k]]);g.hintT=Date.now()+3500}seats()}
 swb.onclick=()=>{if(g.state!=='load')return;snd('pop');const L=aboard();L.forEach((a,i)=>setTimeout(()=>{if(live())ashore(a,i>0)},i*70));g.out=1;setTimeout(()=>{if(live())choose()},L.length?420:80);g.state='wait'};
 /* ----- 吹風 ----- */
 const canGo=()=>g.state==='load'&&aboard().length>0&&!g.an.some(a=>a.m==='hop');
 function blow(on){if(on){g.touch=Date.now();point(null);if(g.state==='load'&&!aboard().length){tip('BT33_load');g.hold=1;return}if(canGo()){g.state='go';swb.hidden=true;hand.hidden=true}}g.hold=on?1:0;me.classList.toggle('bl',!!on);wh.classList.toggle('on',!!on)}
 wh.addEventListener('pointerdown',e=>{e.preventDefault();try{wh.setPointerCapture(e.pointerId)}catch(_){}blow(true);if(g.state==='go')g.v=Math.max(g.v,.07)});['pointerup','pointercancel','lostpointercapture'].forEach(n=>wh.addEventListener(n,()=>blow(false)));wh.addEventListener('contextmenu',e=>e.preventDefault());
 // 切到背景、鎖螢幕：放開的那一下收不到，自己放開
 const offW=()=>{if(!live()){['visibilitychange'].forEach(n=>document.removeEventListener(n,offW));['blur','pagehide'].forEach(n=>removeEventListener(n,offW));return}blow(false);FX.wind(0);g.wd=0;sw=null;g.touch=Date.now()};document.addEventListener('visibilitychange',offW);['blur','pagehide'].forEach(n=>addEventListener(n,offW));
 // 在水面往右滑也是一陣風
 let sw=null;sc.addEventListener('pointerdown',e=>{sw=[e.clientX,e.clientY]});sc.addEventListener('pointermove',e=>{if(!sw)return;const dx=e.clientX-sw[0];if(dx>44){sw=[e.clientX,e.clientY];if(canGo()){g.state='go';swb.hidden=true}if(g.state==='go'||g.state==='event'){g.v=Math.min(.34,g.v+.13);puff();FX.wind(.8);setTimeout(()=>{if(!g.hold)FX.wind(0)},400);point(null)}}});['pointerup','pointercancel','pointerleave'].forEach(n=>sc.addEventListener(n,()=>{sw=null}));
 let pf=0;function puff(){if(calm)return;const n=performance.now();if(n-pf<85)return;pf=n;const e=document.createElement('i');e.className='btwl';const y=Z.sf-(20+Math.random()*130)*Z.u;e.style.cssText=`left:${(Z.port?60:170)*Z.k}px;top:${y*Z.k}px;--w:${(60+Math.random()*70)*Z.k}px;--x:${(Z.W*(.5+Math.random()*.3))*Z.k}px`;fx.appendChild(e);setTimeout(()=>e.remove(),900)}
 /* ----- 半路的小事件 ----- */
 const nextEv=()=>{let q=(o.ev||[]).filter(x=>EVS.includes(x));if(!q.length)q=shuf(EVS);if(q[0]===o.le){if(q.length>1)q.push(q.shift());else q=shuf(EVS.filter(x=>x!==o.le)).concat(q)}const k=q.shift();o.ev=q;o.le=k;sv();return k};
 const keep=(id,name,svg)=>{try{if(window.KEEP29&&KEEP29.add('float','bt33_'+id,{name,svg:''})==='new'){g.newK.push([id,svg]);const b=document.createElement('div');b.className='btnw';b.innerHTML=`<span>${svg()}</span><b>${esc(name)}</b>`;sc.appendChild(b);setTimeout(()=>b.remove(),2600)}}catch(e){console.log('bt33 keep',e)}};
 const swimmer=(html,cl,w,on)=>{const e=document.createElement('button');e.type='button';e.className='btsm '+cl;e.style.width=w*Z.k+'px';e.innerHTML=html;e.addEventListener('pointerdown',x=>{x.preventDefault();x.stopPropagation();on(e)});sc.insertBefore(e,fx);return e};
 function umb(a){if(a.um)return;a.um=1;cls(a,'um',true);FX.count(3+Math.floor(Math.random()*4))}
 async function event(k){g.ev=k;const back=()=>{if(live()&&g.state==='event'){g.state='go';g.ev=null;keep('ev_'+k,EVN[k],()=>evCard(k))}};tip('BT33_e_'+k);const T=ms=>wt(calm?Math.min(ms,900):ms);
  if(k==='fish'){g.fish=[0,1,2,3].map(i=>{const e=swimmer(fishSVG(...[['#FFB45A','#FF7F4A'],['#FFA8CC','#F06A9E'],['#8FD0FF','#4F9CE8'],['#A8E88A','#4FB86A']][i]),'pf',62*Z.u,()=>{g.v=Math.min(.34,g.v+.1);g['fj'+i]=performance.now();FX.drip();drop(g.x-BO[g.boat].w*.5*Z.bs,Z.sf,5)});return e});g.auto=.16;await T(4200);if(!live())return;g.auto=0;const f=g.fish;g.fish=null;f.forEach(e=>{e.classList.add('by');setTimeout(()=>e.remove(),900)});back()}
  else if(k==='duck'){g.stop=1;const L=[1,0,0,0,0].map((b,i)=>{const e=swimmer(`<span>${duckSVG(b)}</span>`,'dk',(b?92:58)*Z.u,x=>{FX.quack();x.classList.remove('jy');void x.offsetWidth;x.classList.add('jy')});return {e,b,i}});const t0=performance.now(),D=calm?1200:5600;FX.quack(.2);await new Promise(res=>{const f=()=>{if(!live())return res();const p=(performance.now()-t0)/D;L.forEach(d=>{const w=(d.b?92:58)*Z.u,x=Z.W*1.04-(Z.W*1.12+260*Z.u)*p+(d.i?(40+d.i*66)*Z.u:0),y=Z.sf+(16+Math.sin(performance.now()/260+d.i)*3)*Z.u-w*.8*.72;d.e.style.transform=`translate(${(x*Z.k).toFixed(1)}px,${(y*Z.k).toFixed(1)}px)`});if(p<.62)requestAnimationFrame(f);else{if(g.stop){g.stop=0;back()}if(p<1.02)requestAnimationFrame(f);else{L.forEach(d=>d.e.remove());res()}}};f()})}
  else if(k==='rain'){sc.classList.add('rain');FX.rain();const r=document.createElement('div');r.className='btrn';r.innerHTML='<i></i><i class="b"></i>';sc.insertBefore(r,fx);const B=aboard();const a0=B.find(a=>!a.um);if(a0)setTimeout(()=>{if(live()&&g.ev==='rain'&&!a0.um)point(a0.el,.3)},700);const t0=Date.now();while(live()&&Date.now()-t0<(calm?1500:6200)&&B.some(a=>!a.um))await wt(160);if(!live())return;point(null);B.forEach(a=>umb(a));await T(900);if(!live())return;sc.classList.remove('rain');sc.classList.add('rbow');r.classList.add('by');setTimeout(()=>r.remove(),800);back();setTimeout(()=>{if(live())B.forEach(a=>{a.um=0;cls(a,'um',false)})},2600);setTimeout(()=>{sc.classList.remove('rbow')},7000)}
  else if(k==='frog'){g.stop=1;const lx=clamp(g.x+(BO[g.boat].w*.5+80)*Z.bs,0,Z.W*.8);const pad=document.createElement('i');pad.className='btpad';pad.style.cssText=`left:${(lx-50*Z.u)*Z.k}px;top:${(Z.sf-12*Z.u)*Z.k}px;width:${100*Z.u*Z.k}px`;pad.innerHTML=`<svg viewBox="0 0 100 34"><path d="M50 4 Q98 4 98 18 Q96 32 50 32 Q4 32 2 18 Q2 6 40 4 L52 17Z" fill="#6FC86A"/><path d="M52 17 L12 14 M52 17 L30 29 M52 17 L74 28 M52 17 L92 16 M52 17 L72 6" stroke="#4FA85A" stroke-width="2"/></svg>`;sc.insertBefore(pad,fr);
   const a=add('frog',2,8);a.sl=0;a.fg=1;a.sc=1;size(a);a.m='wait';a.x=lx;a.y=Z.sf-6*Z.u;a.hold=1;zi(a,5);FX.croak();await T(1500);if(!live())return;const ok=(sum()+2)/BO[g.boat].cap<=1.001;a.hold=0;
   if(ok){hop(a,'boat',()=>seatXY(a),()=>{a.m='boat';zi(a,4);cls(a,'ab',true);g.vy+=46*Z.bs;FX.plop(2);ripple(g.x,Z.sf,1);FX.giggle(.1)},130);seats()}else{a.m='tow';cls(a,'ab',true);cls(a,'sw',true);FX.splash();drop(lx,Z.sf,8,0,1);FX.giggle(.2)}
   await T(1100);if(!live())return;pad.classList.add('by');setTimeout(()=>pad.remove(),900);g.stop=0;back()}
  else if(k==='wave'){g.wv=performance.now();FX.wave();setTimeout(()=>{if(live())FX.wave()},1200);await T(700);for(let i=0;i<3&&live();i++){aboard().forEach((a,j)=>setTimeout(()=>{if(live()&&a.m==='boat'&&!calm){a.el.classList.remove('jy');void a.el.offsetWidth;a.el.classList.add('jy')}},j*60));FX.giggle();drop(g.x-BO[g.boat].w*.5*Z.bs,Z.sf-10,6,0,1);drop(g.x+BO[g.boat].w*.5*Z.bs,Z.sf-10,6,0,1);await T(950)}if(!live())return;g.wv=0;back()}}
 // 對岸的站位先排好：小的四位在前排，大的在後面小山坡上照寬度排開，臉不會互相蓋住；搭便船的小青蛙站前排最旁邊
 function isle(a){if(!g.pl){const C=g.an.filter(x=>!x.fg),S=C.filter(x=>x.w<=2);g.pl={f:S.slice(0,4),b:shuf(C.filter(x=>x.w>2)).concat(S.slice(4))}}const f=g.pl.f.indexOf(a);if(f>=0){a.fr=1;return [Z.isF[f],Z.fy]}if(a.fg){a.fr=1;return [Z.isF[4],Z.fy]}let x=Z.xr;for(const b of g.pl.b){const w=SZ[b.w]*Z.as*Z.ias*.62;if(b===a)return [x-w/2,Z.by];x-=w}return [Z.isF[4],Z.fy]}
 /* ----- 到對岸：一位一位跳下船，一起數 ----- */
 async function arrive(){g.state='arrive';g.an.forEach(a=>{if(a.um){a.um=0;cls(a,'um',false)}});g.slide=0;g.hold=0;g.v=0;FX.wind(0);wh.classList.remove('on','ok');me.classList.remove('bl');g.trips++;g.used[g.boat]=1;ripple(g.x,Z.sf,1.6);
  // 點一位、跳一位、念一個數字；1.5 秒沒點就自動跳下一位。數字排隊念，不會互相切掉
  const rest=()=>g.an.filter(a=>a.m==='boat'||a.m==='tow').sort((a,b)=>(b.ox||0)-(a.ox||0));let n=0,vo=Promise.resolve(),lt=Date.now(),tapped=0;const T=calm?900:1500;
  const off=a=>{n++;const k=n;lt=Date.now();const s=isle(a);cls(a,'ab',false);cls(a,'sw',false);cls(a,'rd',false);hop(a,'isle',()=>s,()=>{a.m='isle';zi(a,a.fr?3:2);cls(a,'is',true);FX.count(k);const b=document.createElement('b');b.className='btno';b.textContent=k;b.style.cssText=`left:${Math.min(s[0]*Z.k,Z.w-28)}px;top:${(s[1]-a.h-6)*Z.k}px`;sc.appendChild(b);setTimeout(()=>b.remove(),1500);g.vy-=a.w*8*Z.bs},100,560);seats();vo=vo.then(()=>live()?race(sayL([String(k)]),1000):0)};
  g.off=a=>{tapped++;point(null);off(a)};rest().forEach((a,i)=>{a.el.style.setProperty('--rd',(i*.18).toFixed(2)+'s');cls(a,'rd',true)});{const f=rest()[0];if(f)point(f.el,.35)}
  if(g.trips===1){let done=0;race(tip('BT33_arrive'),5200).then(()=>{done=1;lt=Date.now()});while(live()&&!done&&!tapped)await wt(80)}else tipE.hidden=true;
  if(!live())return;lt=Date.now();
  while(live()&&rest().length){await wt(60);if(Date.now()-lt>=T&&rest().length){point(null);off(rest()[0])}}
  g.off=null;point(null);while(live()&&g.an.some(a=>a.m==='hop'))await wt(60);await race(vo,2600);if(!live())return;
  g.an.filter(a=>a.m==='isle').forEach(a=>{if(!calm){a.el.classList.remove('jy');void a.el.offsetWidth;a.el.classList.add('jy')}});FX.yay();if(g.boat!=='turtle'){o.b[g.boat]=1;sv();keep(g.boat,BO[g.boat].n,()=>boatCard(g.boat))}else keep('ev_turtle',EVN.turtle,()=>evCard('turtle'));
  const left=g.an.filter(a=>a.m==='shore');if(!left.length){await wt(900);if(live())finish();return}
  await wt(700);if(!live())return;g.state='back';const k=g.boat;
  const lw=left.map(a=>a.w).sort((a,b)=>a-b),solo=lw.length===1||(g.trips>=2&&lw[0]+lw[1]>BO[k].cap);
  if(g.trips>=4||solo){await slideTo(-220*Z.bs,1300);if(!live())return;setBoat('turtle');g.state='turtle';const sp=tip('BT33_turtle');await wt(1100);if(!live())return;for(const a of g.an.filter(a=>a.m==='shore')){board2(a);await wt(calm?60:330);if(!live())return}await race(sp,1500);await wt(500);if(!live())return;g.p=0;g.state='go';g.auto=.1;g.noEv=1;wh.classList.add('ok');point(wh,.3);return}
  if(!g.tips.more){g.tips.more=1;tip('BT33_more')}await slideTo(Z.x0,1700);if(!live())return;g.p=0;g.state='load';g.ev=null;swb.hidden=false;g.evDone=0;g.hintT=Date.now()+4000;ready()}
 function board2(a){hop(a,'boat',()=>seatXY(a),()=>{a.m='boat';zi(a,4);cls(a,'ab',true);g.vy+=(8+a.w*6)*Z.bs;FX.plop(a.w);ripple(g.x+(a.ox||0),Z.sf,1)},130);seats()}
 const slideTo=(x,ms)=>new Promise(r=>{const x0=g.x,t0=performance.now();ms=calm?200:ms;g.slide=0;const f=()=>{if(!live())return r();const q=clamp((performance.now()-t0)/ms,0,1),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;g.x=x0+(x-x0)*e;g.mv=1;if(q<1)requestAnimationFrame(f);else{g.mv=0;r()}};f()});
 function finish(){g.state='end';try{if(!calm)confetti()}catch(e){}FX.yay();const jump=()=>{if(!live()||g.state!=='end')return;g.an.forEach((a,i)=>setTimeout(()=>{if(!calm&&a.el.isConnected){a.el.classList.remove('jy');void a.el.offsetWidth;a.el.classList.add('jy')}},i*70));setTimeout(jump,1100)};jump();me.classList.add('yy');
  race(tip('BT33_end'),3600).then(()=>wt(500)).then(()=>{if(live())endCard()})}
 function endCard(){o.n=(o.n||0)+1;sv();let gm=0;try{gm=(window.__P5&&__P5.gems)?__P5.gems('fsDay'):0}catch(e){}const nb=g.newK.slice(0,5);
  const ov=overlay(root,`<div class="card btcard"><h2>${esc(ht('大家都到對岸了！'))}</h2>${Object.keys(g.used).length?'':`<div class="btpic">${cardPic()}</div>`}<div class="btscn"><div class="bteb">${Object.keys(g.used).map(k=>`<i class="b">${boatSVG(k)}</i>`).join('')}</div><div class="btea">${g.an.filter(a=>a.m==='isle').map(a=>`<i>${riderSVG(a.k,a.i)}</i>`).join('')}</div></div><div class="btenb">${nb.length?`<span>${nb.map(([,s])=>`<i>${s()}</i>`).join('')}</span><b>新收藏！</b>`:''}<b class="gold">得到 ${gm} 顆寶石！</b></div><div class="row"><button class="btn" id="bta1">再玩一次</button><button class="btn2" id="btx1">回遊樂園</button></div></div>`);
  sayL([gm===3?OLD.g3:gm===1?OLD.g1:null,nb.length?OLD.keep:null,first?OLD.adult:null]);$1('#bta1',ov).onclick=()=>{snd('pop');FX.off();SCREENS.boat33()};$1('#btx1',ov).onclick=()=>{snd('pop');leave('park')}}
 /* ----- 每一格 ----- */
 let lt=performance.now();
 function frame(now){if(!live()){FX.off();return}const dt=Math.min(.05,(now-lt)/1000);lt=now;const t=(now-g.t0)/1000,k=Z.k;
  if(g.boat){const B=BO[g.boat],r=Math.min(1,(sum()||0)/B.cap),hh=B.h*Z.bs;
   if(g.state==='go'||g.state==='event'){const h=g.hold||g.auto?1:0;if(g.stop)g.v+=(0-g.v)*Math.min(1,dt*5);else{g.v+=(g.hold?.36:g.auto||0)*dt;g.v-=g.v*(g.hold?.35:.75)*dt;g.v=clamp(g.v,0,g.boat==='turtle'?.26:.3)}g.p=Math.min(1,g.p+g.v*dt);const nx=Z.x0+(Z.x1-Z.x0)*g.p;g.x=nx;
    if(g.state==='go'&&!g.evDone&&!g.noEv&&g.p>.34){g.evDone=1;g.state='event';event(nextEv())}
    if(g.p>=1&&g.state==='go'){g.auto=0;g.noEv=0;arrive()}if(g.v>.02&&!calm&&Math.random()<dt*7)drop(g.x-B.w*.48*Z.bs,Z.sf,1)}
   else if(!g.mv&&(g.slide||g.state==='load'||g.state==='turtle')){g.x+=(Z.x0-g.x)*Math.min(1,dt*(calm?30:4.2))}
   if(g.state==='wait'&&g.out)g.x+=(-200*Z.bs-g.x)*Math.min(1,dt*2);else if(g.state!=='wait')g.out=0;
   let ty;if(g.sk)ty=Z.bot-hh*.7;else ty=Z.sf-hh*(.84-.8*r)-(g.boat==='turtle'?6*Z.bs:0);const bob=calm||g.sk?0:Math.sin(t*1.9)*3.2*Z.bs;let wv=0,wt1=0;if(g.wv&&!calm){const q=(now-g.wv)/1000;wv=Math.sin(q*4.2)*32*Z.u*Math.min(1,q*2);wt1=Math.cos(q*4.2)*.16}
   if(calm){g.y=ty;g.vy=0}else{const K=g.sk?5:g.lift?14:60,C=g.sk?3.4:g.lift?5:6.4;g.vy+=((ty-g.y)*K-g.vy*C)*dt;g.y+=g.vy*dt}
   const L=aboard();let mo=0;if(!g.sk)L.forEach(a=>{if(a.m==='boat')mo+=(a.ox||0)*a.w});let tt=g.sk?.3:clamp(mo/(B.w*Z.bs*B.cap)*1.1,-.1,.1)-g.v*.18;if(calm)tt=g.sk?.2:0;g.vt+=((tt-g.tilt)*42-g.vt*5.2)*dt;g.tilt=calm?tt:clamp(g.tilt+g.vt*dt,-.4,.42);
   const Y=g.y+bob+wv,A=g.tilt+wt1+(calm?0:Math.sin(t*1.3)*.012);g.yy=Y;const ox=160/350*350*Z.bs*k,oy=112*Z.bs*k;const tf=`translate(${(g.x*k-ox).toFixed(1)}px,${(Y*k-oy).toFixed(1)}px) rotate(${(A*57.3).toFixed(2)}deg)`;bk.style.transform=fr.style.transform=tf;const sy=g.y,sT=g.tilt;g.y=Y;g.tilt=A;g.an.forEach(a=>{if(a.m==='boat'){const p=seatXY(a);a.x=p[0];a.y=p[1]}else if(a.m==='tow'){a.x=g.x-(B.w*.5+34)*Z.bs;a.y=Z.sf+30*Z.as+Math.sin(t*3)*3}});
   if(g.push)g.push.forEach((e,i)=>{const w=70*Z.u;e.style.width=w*k+'px';e.style.transform=`translate(${((g.x+(+e.dataset.d)*B.w*Z.bs-w/2)*k).toFixed(1)}px,${((Y+hh+4+Math.sin(now/90+i)*3)*k).toFixed(1)}px) rotate(-26deg)`});
   if(g.fish)g.fish.forEach((e,i)=>{const w=62*Z.u,j=g['fj'+i]?Math.max(0,1-(now-g['fj'+i])/420):0;e.style.transform=`translate(${((g.x-(B.w*.5)*Z.bs-w*(.62+(i%2)*.7)+Math.sin(now/110+i)*4+j*14)*k).toFixed(1)}px,${((Z.sf+(4+i*13)*Z.u-Math.sin(j*3.14)*26*Z.u)*k).toFixed(1)}px)`});
   g.y=sy;g.tilt=sT}
  g.an.forEach(a=>{if(a.m==='hop'){const h=a.hp,q=clamp((now-h.t)/h.d,0,1),T=h.tg();a.x=h.x+(T[0]-h.x)*q;a.y=h.y+(T[1]-h.y)*q-4*h.h*q*(1-q);if(Math.abs(h.sc-(a.sc||1))>.002){a.sc=h.s0+(h.sc-h.s0)*q;size(a)}if(q>=1){a.x=T[0];a.y=T[1];h.done()}}
   else if(a.m==='swim'){const q=(now-a.st)/1000;if(q<0){a.y=Z.sf+120}else{const up=calm?1:Math.min(1,q*2.2),b=1-Math.pow(1-up,3);a.y=Z.sf+30*Z.as+(1-b)*90-(calm?0:Math.sin(Math.min(1,q/.8)*3.14)*26*Z.u)+(calm?0:Math.sin(q*3.2+a.i)*4)}a.x=a.sx+(calm?0:Math.sin(q*1.4+a.i)*5)}
   else if(a.m==='shore'){const s=Z.slots[a.sl];a.x=s[0];a.y=s[1]}else if(a.m==='isle'&&!a.sp){a.sp=1}
   const px=((a.x-a.wd/2)*k).toFixed(1),py=((a.y-a.h*.942)*k).toFixed(1);if(a.px!==px||a.py!==py){a.px=px;a.py=py;a.el.style.transform=`translate(${px}px,${py}px)`}});
  const wn=(g.hold&&(g.state==='go'||g.state==='event'||g.state==='load'))?1:0;g.wd=(g.wd||0)+(wn-(g.wd||0))*Math.min(1,dt*6);if(g.hold)puff();FX.wind(g.wd>.03?g.wd:0);g.wa=((g.wa||0)+dt*(calm?0:30+g.wd*900))%360;const wr=g.wr||(g.wr=$1('.btwr',wh));if(wr&&!calm)wr.style.transform=`rotate(${g.wa.toFixed(1)}deg)`;
  const n=Date.now(),idle=n-g.touch;
  if(Z.land&&g.ts!==g.state){const R1=/^(load|wait|sink|turtle|back)$/,was=R1.test(g.ts||'');g.ts=g.state;sc.classList.toggle('tr',R1.test(g.state));sc.classList.toggle('ta',g.state==='arrive'||g.state==='end');if(g.state==='go'&&was)tipE.hidden=true}   // 船在左邊時字幕在右邊；開船就先收起來
  if(g.hold&&g.state==='load'&&canGo()){g.state='go';swb.hidden=true;hand.hidden=true;g.v=Math.max(g.v,.07)}
  if(g.state==='load'&&!g.hold){if(g.blowT&&n>g.blowT&&aboard().length&&hand.hidden&&!talking()){g.blowT=0;tip('BT33_blow');point(wh,.3)}else if(!aboard().length&&n>(g.hintT||0)&&idle>3200&&hand.hidden){const a=g.an.filter(a=>a.m==='shore').sort((x,y)=>x.w-y.w)[0];if(a)point(a.el,.35)}else if(aboard().length&&idle>8000&&hand.hidden)point(wh,.3)}
  if(g.state==='go'&&!g.hold&&!g.auto&&g.v<.015&&idle>2600&&hand.hidden)point(wh,.3);
  requestAnimationFrame(frame)}
 const leave=to=>{tok++;FX.off();try{hush()}catch(e){}G=null;removeEventListener('resize',rs);if(to==='park'){S.from='park';go('park')}else{S.from=FRM;go('floatsink')}};$1('#btback').onclick=()=>leave('fs');
 let rt=0;const rs=()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!live()){removeEventListener('resize',rs);return}lay();seats();g.an.forEach(a=>{if(a.m==='isle'){const s=isle(a);a.x=s[0];a.y=s[1]}});g.wr=null},240)};addEventListener('resize',rs);
 crew().forEach((c,i)=>add(c.k,c.w,i));lay();g.an.forEach(a=>{const s=Z.slots[a.sl];a.x=s[0];a.y=s[1];zi(a,9)});requestAnimationFrame(frame);choose();setTimeout(()=>{if(live()&&g.state==='pick')point($1('.btpk [data-k="paper"]'),.45)},1500);
 g.api={nextEv,isle,board,choose,setBoat,event,tapA,blow,Z,sum,aboard}};

/* ================= 6. 入口 ================= */
function cardPic(){const u=uid('cw');const an=[['mouse',.42,96],['bunny',.52,128],['bear',.66,164],['duck',.5,204]];return `<svg viewBox="0 0 330 100" aria-hidden="true"><defs>${lg(u,'#8FD4FF','#E8F8FF')}${lg(u+'w','#6FC8F0','#3A92D4')}<clipPath id="${u}c"><rect width="330" height="100" rx="18"/></clipPath></defs><g clip-path="url(#${u}c)"><rect width="330" height="100" fill="url(#${u})"/>${cloudG(48,22,.5)}${cloudG(262,18,.6)}<path d="M0 62 Q60 44 130 58 Q220 42 330 58 V100 H0Z" fill="#A8E08A"/><rect y="70" width="330" height="40" fill="url(#${u}w)"/><g transform="translate(150 66) scale(.62)">${inn(boatSVG('wood','back'))}</g>${an.map(([k,s,x],i)=>`<g class="btno1" transform="translate(${x-50*s} ${70-94*s}) scale(${s})">${bodyIn(k)}${vestG()}</g>`).join('')}<g transform="translate(150 66) scale(.62)">${inn(boatSVG('wood','front'))}</g><path d="M0 80 q14 -6 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 V100 H0Z" fill="#7FD0F4" opacity=".55"/><path d="M0 80 q14 -6 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke="#fff" stroke-width="2.6" fill="none"/><g transform="translate(270 14) scale(.5)">${inn(wheelSVG())}</g></g></svg>`}
function addCard(){try{if(S.screen!=='floatsink')return;const mc=document.querySelector('.floatsink .gb9menu .gb9mc');if(!mc||mc.querySelector('.bt33card'))return;const row=mc.querySelector('.gb9cards');if(!row)return;
 const b=document.createElement('button');b.type='button';b.className='bt33card';b.setAttribute('aria-label','小船載客');b.innerHTML=`<span class="bt33cp">${cardPic()}</span><span class="bt33ct"><b>小船載客</b><small>載朋友去對岸</small></span>`;row.before(b);mc.classList.add('bt33mc');
 b.onclick=()=>{snd('pop');try{hush()}catch(e){}FRM=S.from||'park';go('boat33')}}catch(e){console.log('bt33 card',e)}}
{const _f=SCREENS.floatsink;SCREENS.floatsink=function(){const r=_f.apply(this,arguments);try{addCard()}catch(e){}return r}}
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{boat33:'games'});X.gemDay=Object.assign(X.gemDay||{},{boat33:'fsDay'})}catch(e){}
// 收藏櫃的圖不存進存檔，只存代號；要看的時候再畫（星光工作室 2026-12-23）
try{const A=window.KEEPART33=window.KEEPART33||{};A.bt33=id=>BO[id]?boatCard(id):/^ev_/.test(id)?evCard(id.slice(3)):'';const K=window.KEEP29;if(K&&!K.__a33){K.__a33=1;const m33=id=>/^(bd33|bt33|dc33)_(.+)$/.exec(String(id));const _l=K.list;K.list=function(){const L=_l.apply(this,arguments);L.forEach(x=>{const m=m33(x.id);if(!m||x.svg)return;let c=null;Object.defineProperty(x,'svg',{configurable:true,enumerable:true,get(){if(c==null){try{c=A[m[1]]?String(A[m[1]](m[2])||''):''}catch(e){c=''}}return c},set(v){c=v}})});return L};
  const k=V2.keep29;if(k&&typeof k==='object')Object.values(k).forEach(c=>{if(c&&typeof c==='object')Object.keys(c).forEach(id=>{if(m33(id)&&c[id]&&c[id].s)c[id].s=''})})}}catch(e){console.log('keepart33',e)}
window.__BT33={SZ,crew,G:()=>G,BO,PS,EVS,FX,off:c=>{OFF=c}};

const css=document.createElement('style');css.id='n33d1-css';css.textContent=`
body[data-scr="boat33"] :is(#prog,#btnMap){display:none}
.bt33{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;width:100%;box-sizing:border-box;padding-bottom:8px}
.btsc{position:relative;flex:1;min-height:0;border-radius:24px;overflow:hidden;border:2px solid var(--goldline,#E8C873);margin:0 8px;isolation:isolate;touch-action:none;user-select:none;-webkit-user-select:none;background:#8FD0F4}
.btsc>*{position:absolute}.btbg,.btwf,.btsh{left:0;top:0;width:100%;height:100%}.btbg{z-index:0}.btwf{z-index:6;pointer-events:none}.btsh{z-index:8;pointer-events:none}.btam{inset:0 0 55% 0;z-index:1;pointer-events:none}
.btbk,.btfr{left:0;top:0;pointer-events:none;transform-origin:45.71% 60.87%}.btbk{z-index:3}.btfr{z-index:5}.btbk svg,.btfr svg{width:100%;height:100%;display:block;overflow:visible}.btbk[hidden],.btfr[hidden]{display:none}
.bta{left:0;top:0;border:0;background:none;padding:0;cursor:pointer;touch-action:none}.bta::before{content:'';position:absolute;left:50%;top:50%;width:max(100%,50px);height:max(100%,50px);transform:translate(-50%,-50%)}.bta>span{display:block;width:100%;height:100%;transform-origin:50% 94%;pointer-events:none}.btsv{width:100%;height:100%;display:block;overflow:visible}
.btsv .btve,.btsv .btri,.btsv .btum{display:none}.ab .btve,.sw .btve{display:inline}.sw .btri{display:inline}.um .btum{display:inline}
.bta>span{animation:btid 2.8s ease-in-out infinite}@keyframes btid{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.4%) rotate(1.4deg)}}.bta.sw>span{animation:btgg .5s ease-in-out infinite}@keyframes btgg{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg) translateY(-3%)}}.bta.rd>span{animation:btrd 1.1s ease-in-out infinite;animation-delay:var(--rd,0s)}@keyframes btrd{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-11%)}}.bta.jy>span{animation:btjy .5s ease-out}@keyframes btjy{45%{transform:translateY(-22%)}}
.btme{z-index:9;pointer-events:none;transform:translateX(-50%)}.btme span{display:block;height:100%;transform-origin:50% 96%;transition:transform .25s}.btme svg{height:100%;width:auto;display:block}.btme.bl span{transform:rotate(6deg) translateX(3%)}.btme.yy span{animation:btjy .8s ease-in-out infinite}
.btwh{z-index:9;border:0;background:none;padding:0;cursor:pointer;touch-action:none;min-width:52px}.btwh svg{width:100%;height:100%;display:block;overflow:visible}.btwr{transform-origin:60px 58px}.btwh.ok svg{filter:drop-shadow(0 0 7px #FFF6A0) drop-shadow(0 0 14px #FFE27A)}
.btfx{inset:0;z-index:12;pointer-events:none}.btdr{position:absolute;width:9px;height:9px;margin:-4px;border-radius:50% 50% 50% 50%;background:var(--c);box-shadow:inset -1px -1px 2px rgba(60,140,200,.5);animation:btdr .74s cubic-bezier(.2,.6,.5,1) forwards}@keyframes btdr{60%{transform:translate(calc(var(--x)*.7),var(--y));opacity:1}100%{transform:translate(var(--x),12px);opacity:0}}
.btrp{position:absolute;width:var(--s);height:calc(var(--s)*.22);margin:calc(var(--s)*-.11) calc(var(--s)*-.5);border:3px solid rgba(255,255,255,.9);border-radius:50%;animation:btrp .95s ease-out forwards}@keyframes btrp{from{opacity:.95;clip-path:inset(30% 30%)}to{opacity:0;clip-path:inset(0 0)}}
.btbu{position:absolute;border-radius:50%;border:2px solid rgba(255,255,255,.95);background:rgba(255,255,255,.28);animation:btbu 1.4s ease-in forwards}@keyframes btbu{to{transform:translateY(var(--y));opacity:.2}}
.btwl{position:absolute;height:4px;width:var(--w);border-radius:4px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff);animation:btwl .85s ease-in forwards}@keyframes btwl{0%{opacity:0}20%{opacity:1}100%{transform:translateX(var(--x));opacity:0}}
.btpf{position:absolute;left:0;top:0}.btpf svg,.btsm svg{width:100%;display:block;overflow:visible}.btpf.by,.btsm.by{opacity:0;transition:opacity .6s}
.btsm{left:0;top:0;z-index:7;border:0;background:none;padding:0;cursor:pointer;touch-action:none}.btsm::before{content:'';position:absolute;inset:-8px}.btsm.pf{z-index:5}.btsm span{display:block}.btsm.jy span{animation:btjy .5s ease-out}
.btpad{z-index:4;pointer-events:none}.btpad svg{width:100%;display:block}.btpad.by{opacity:0;transition:opacity .8s}
.btrn{inset:0;z-index:7;pointer-events:none;overflow:hidden;background:linear-gradient(180deg,rgba(70,90,140,.42),rgba(70,90,140,.12))}.btrn i{position:absolute;inset:-20% 0 0 0;background-image:repeating-linear-gradient(100deg,rgba(255,255,255,0) 0 24px,rgba(230,242,255,.85) 24px 26px,rgba(255,255,255,0) 26px 64px);background-size:130px 130px;animation:btrn .8s linear infinite;opacity:.65}.btrn i.b{background-size:180px 180px;animation-duration:1.15s;opacity:.4}@keyframes btrn{to{background-position:-23px 130px}}.btrn.by{opacity:0;transition:opacity .7s}
.btsc::after{content:'';position:absolute;left:12%;right:12%;top:5%;height:56%;z-index:1;pointer-events:none;opacity:0;transition:opacity 1.2s;border-radius:50% 50% 0 0/100% 100% 0 0;background:radial-gradient(ellipse 50% 100% at 50% 100%,transparent 0 70%,rgba(185,156,255,.75) 71% 75%,rgba(111,168,255,.75) 75.5% 80%,rgba(127,227,160,.75) 80.5% 85%,rgba(255,226,122,.8) 85.5% 90%,rgba(255,180,90,.8) 90.5% 95%,rgba(255,127,159,.8) 95.5% 99.5%,transparent 100%)}.btsc.rbow::after{opacity:.85}.btsc.port::after{left:2%;right:2%;top:7%;height:26%}
.btno{z-index:13;transform:translate(-50%,-100%);min-width:44px;height:44px;line-height:42px;border-radius:50%;background:#FFE27A;border:3px solid #fff;color:#5A3A8A;font-size:28px;text-align:center;font-family:var(--latin,inherit);animation:btno 1.5s ease-out both;pointer-events:none;box-sizing:border-box}@keyframes btno{0%{opacity:0;translate:0 12px}18%{opacity:1;translate:0 -6px}30%,75%{translate:0 0;opacity:1}100%{opacity:0;translate:0 -14px}}
.btpk{z-index:14;left:50%;top:50%;transform:translate(-50%,-62%);display:grid;grid-template-columns:repeat(4,1fr);gap:12px;width:min(92%,860px)}.port .btpk{grid-template-columns:1fr 1fr;width:94%;transform:translate(-50%,0);top:11%;gap:9px}
.btpk button{border:3px solid #FFFFFF;border-radius:24px;background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(222,243,255,.96));padding:8px 4px 8px;cursor:pointer;color:#2F3A7A;box-shadow:0 5px 0 rgba(30,80,140,.35);animation:btpk .4s ease-out both;animation-delay:calc(var(--i)*70ms)}@keyframes btpk{from{opacity:0;translate:0 16px}}.btpk span{display:block;animation:btid 2.4s ease-in-out infinite;animation-delay:calc(var(--i)*-.6s)}.btpk svg{width:100%;display:block}.btpk b{font-weight:400;font-size:clamp(18px,2.7vmin,24px)}.btpk .sel{border-color:#6FE3A8;box-shadow:0 0 0 5px #6FE3A8}
.btsw{z-index:13;left:10px;top:10px;height:56px;border:2px solid #FFE27A;border-radius:28px;background:rgba(42,26,104,.84);color:#fff;display:flex;align-items:center;gap:4px;padding:2px 14px 2px 6px;cursor:pointer;font-size:18px}.btsw[hidden]{display:none}.btsw svg{height:44px;width:74px}.btsw b{font-weight:400}.btsw.gl3{box-shadow:0 0 0 5px rgba(255,240,150,.8),0 0 22px #FFE27A}
.bttip{z-index:14;left:50%;top:10px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;width:max-content;max-width:calc(100% - 290px);box-sizing:border-box;background:rgba(42,26,104,.86);border:2px solid rgba(255,226,122,.75);border-radius:30px;padding:4px 6px 4px 18px;color:#fff;font-size:clamp(17px,2.5vmin,22px);line-height:1.25}.bttip[hidden]{display:none}.bttip.in{animation:btti .4s ease-out}@keyframes btti{from{opacity:0;translate:0 -10px}}.bttip .btsp{flex:none;width:44px;height:44px;min-width:0;padding:0;margin:0}.port .bttip{max-width:94%;font-size:16px;padding-left:14px;top:9px}.port .btsw{top:62px;height:50px;font-size:16px}.port .btsw svg{height:38px;width:62px}
.bthand{z-index:15;width:clamp(54px,11vmin,78px);pointer-events:none}.bthand[hidden]{display:none}.bthand svg{width:100%;display:block;animation:btha .9s ease-in-out infinite}@keyframes btha{50%{transform:translateY(-12px)}}
.btnw{z-index:14;right:12px;top:12px;display:flex;align-items:center;gap:8px;background:#FFF6DC;border-radius:18px;padding:5px 14px 5px 6px;color:#5A3A1A;font-size:17px;animation:btti .4s ease-out}.btnw b{font-weight:400}.btnw span{width:54px;height:54px}.btnw svg{width:100%;height:100%;display:block}.port .btnw{top:var(--wy,38%)}
.btwd{animation:btwd 3.4s ease-in-out infinite alternate}@keyframes btwd{from{transform:rotate(-4deg)}to{transform:rotate(5deg)}}.btry{animation:btry 4s ease-in-out infinite alternate}@keyframes btry{from{opacity:.06}to{opacity:.2}}
.btcl{animation:btcl var(--d) linear infinite alternate}@keyframes btcl{from{transform:translateX(-30px)}to{transform:translateX(60px)}}
.btfs{animation:btfa 21s linear infinite}.btfs.b{animation-duration:27s;animation-delay:-11s}.btfs.c{animation-duration:24s;animation-delay:-17s}@keyframes btfa{from{transform:translateX(-90px)}to{transform:translateX(var(--w))}}
.btbb{animation:btbb 4.4s linear infinite}@keyframes btbb{0%{opacity:0}12%{opacity:.9}100%{transform:translateY(var(--h));opacity:.5}}
.btwv{animation:btwv 3.4s linear infinite}.btwv.b{animation-duration:5s;animation-direction:reverse}@keyframes btwv{to{transform:translateX(var(--x))}}
.btsail{transform-box:fill-box;transform-origin:0% 50%;animation:btsl 1.9s ease-in-out infinite alternate}@keyframes btsl{from{transform:skewY(-3deg)}to{transform:skewY(4deg)}}
.btcard{max-width:min(660px,94vw)}.btpic{width:min(100%,430px);margin:2px auto 8px}.btpic svg{display:block;width:100%;height:auto}.bteb:empty,.btea:empty{display:none}.bteb{display:flex;justify-content:center;gap:10px}.bteb i{width:clamp(118px,20vmin,170px)}.bteb svg{width:100%;display:block}.btea{display:flex;justify-content:center;flex-wrap:wrap;gap:4px}.btea i{width:clamp(56px,9vmin,74px)}.btea svg{height:auto}.btenb{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 14px;font-size:clamp(18px,2.6vmin,22px);margin:8px 0 10px}.btenb span{display:flex;gap:5px}.btenb i{width:54px;height:54px}.btenb i svg{width:100%;height:100%;display:block}.btenb b{font-weight:400}
.bt33card{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;border:3px solid #FFD36A;border-radius:22px;background:linear-gradient(180deg,#FFFDF4,#FFEFC8);padding:7px 14px 7px 7px;margin:0 0 12px;cursor:pointer;color:#2F3A7A;box-shadow:0 4px 0 #D8A640}.bt33cp{flex:0 1 330px;min-width:0}.bt33cp svg{width:100%;display:block}.bt33ct{display:flex;flex-direction:column;align-items:flex-start;gap:2px}.bt33ct b{font-weight:400;font-size:24px;white-space:nowrap}.bt33ct small{font-size:16px;color:#5A6A9A}
@media (max-width:600px){.bt33ct b{font-size:20px}.bt33ct small{font-size:14px}.bt33card{gap:8px;padding-right:8px;margin-bottom:9px}.bt33cp{flex-basis:56%}.btnw{font-size:15px}.btcard h2{font-size:22px}}
@media (max-height:500px){.bt33mc{position:relative}.bt33mc h2{text-align:left;min-height:44px}.bt33card{position:absolute;right:14px;top:7px;width:min(60%,420px);height:54px;margin:0;padding:3px 10px 3px 4px}.bt33cp{flex:0 0 146px}.bt33ct b{font-size:20px}.bt33ct small{display:none}.bttip{font-size:15px;padding-left:12px;top:5px}.btsc:not(.pk) .bttip{left:6px;top:6px;transform:none;max-width:var(--tv,200px);border-radius:22px;padding:3px 4px 3px 12px;gap:5px;font-size:14px;line-height:1.3;text-wrap:balance}.btsc.tr:not(.pk) .bttip{left:var(--tx,260px);max-width:var(--tw,250px)}.btsc.ta:not(.pk) .bttip{max-width:var(--ta,340px)}.btno{min-width:36px;height:36px;line-height:31px;font-size:22px;border-width:2.5px}.btsc:not(.pk) .btnw{right:auto;left:6px;top:58px}.btsw{height:46px;top:6px;left:6px;font-size:16px;padding-right:10px}.btsw svg{height:36px;width:56px}.btpk{transform:translate(-50%,-66%);width:min(78%,640px)}.btcard{padding:8px 16px}.btcard h2{margin:0;font-size:20px}.bteb i{width:84px}.btea i{width:40px}.btenb{margin:2px 0 4px}.btenb i{width:40px;height:40px}.btnw{top:6px;right:6px;font-size:15px}.btnw span{width:42px;height:42px}}
.bt33.calm *{animation:none!important}.bt33.calm .btno{opacity:1}.bt33.calm .btbb{opacity:.6}
@media (prefers-reduced-motion:reduce){.bt33 *{animation:none!important}}
/* 結束卡：用過的船停在水上、朋友站在對岸的草地上 */

.btscn{align-self:stretch;width:100%;box-sizing:border-box}@media (min-height:501px){.btscn{padding:4px 4px 8px}.bteb:not(:empty){margin:0;padding:12px 8px 0;border-radius:18px 18px 0 0;background:linear-gradient(#D6F1FF 0,#C2EAFF 76%,#74CBF2 76%,#4FAEE4)}.btea:not(:empty){margin:0;padding:12px 6px 8px;border-radius:0 0 18px 18px;background:linear-gradient(#FFE9B0 0,#FFE2A0 9px,#B2E288 9px,#8ACB66)}}`;document.head.appendChild(css);
}catch(e){console.log('n33d1_boat',e)}}).toString()+')()')})();
