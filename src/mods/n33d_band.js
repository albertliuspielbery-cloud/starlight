/* ================= 3.2 補齊：星光舞台「我的小樂團」（n33d_band.js，D32）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 星光舞台開始選單最上面多一張大卡「我的小樂團」，點了直接上台（畫面 band33，不用再按別的）。
 *  - 四位樂手（節奏、低音、旋律、亮亮的聲音各一位；十位輪流，每局不一樣），點一點就開始演奏、再點就休息；頭上的音符泡泡點一下換節奏（三種）。
 *    所有樂器用 WebAudio 合成；同一個調、同一個速度，都照同一組和弦走，所以怎麼搭都好聽。旋律是和弦音排出來的原創小片段。
 *  - 舞台前面六顆「星星燈」＝五聲音階，她點哪一顆都合得起來（跟著一起伴奏）。後台還有朋友，點了就上台換一位（同一種角色換手）。
 *  - 主角在中間跳舞；演奏的人越多，天空越亮、彩虹出來、觀眾跳得越開心（用 IST.bg 的 .imood .irb .ibm .ibu .ifl .iwin .icl，B32 重畫後會自動跟著換）。
 *  - 每局驚喜：音符泡泡、聚光燈獨奏、上台跳舞的朋友、流星煙火，順序不一樣。
 *  - 「開始演出」：錄下她點的（最多 16 小節，大約 32～42 秒，中間可以先按「表演完了」）→ 落幕 → 自動重播她的歌＋燈光秀＋花瓣 → 選一張封面 → 存進「我的歌」（最多 3 首）。
 *  - 每位樂手第一次演奏送一個小徽章（收藏櫃 stage 分類，id bd33_樂手）。寶石跟星光舞台同一天的額度（V2.idolDay）。
 * window.BAND33={songs(),play(i,cb),stop(),playing()}：客廳小鋼琴（有換到的話）點了會播她的歌。
 * 存檔 V2.bd33={n:玩過幾次, last:[上次的樂手], s:[{m:舞台,b:[樂手],o:[一開始誰在演奏],p:[拍子],e:事件字串,L:小節數,c:封面,d:日期}]}（一首最多約 1.2KB）。
 * 台詞 lines/BD33_band.tsv（BD33_）。沒有輸贏、不倒數；角色只有晃、跳、轉手，不放大縮小；lite、減少動態時只剩亮燈和聲音。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.idolstage!=='function')return;
/*BD33LINES*/
const CL={
BD33_hi:'點一點朋友，就會開始演奏喔！',
BD33_beat:'點一點牠頭上的音符，換一種節奏！',
BD33_star:'點點星星燈，你也一起伴奏！',
BD33_all:'大家一起演奏，好好聽！',
BD33_solo:'聚光燈來了！點一點，聽牠自己表演！',
BD33_go:'演出開始！',
BD33_play:'換大家來聽你的歌！',
BD33_cover:'幫你的歌選一張封面吧！',
BD33_full:'要換掉哪一首歌呢？',
BD33_saved:'你的歌存好了！',
BD33_mine:'點一首歌，再聽一次！',
BD33_bear:'小熊打鼓，咚咚咚！',
BD33_frog:'青蛙打手鼓，啪啪啪！',
BD33_deer:'小鹿彈低音大提琴，噗嗡噗嗡！',
BD33_blackbear:'黑熊吹大喇叭，叭噗叭噗！',
BD33_kitten:'小貓敲木琴，叮叮咚咚！',
BD33_hedgehog:'刺蝟拉手風琴，呼呼啦啦！',
BD33_squirrel:'松鼠吹小喇叭，叭叭叭！',
BD33_bunny:'小兔子搖沙鈴，沙沙沙！',
BD33_mouse:'小老鼠搖搖鈴，叮鈴叮鈴！',
BD33_leopardcat:'石虎拍鈴鼓，恰恰恰！'
};
/*BD33END*/
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const ht=t=>{try{return typeof heroT==='function'?heroT(t):t}catch(e){return t}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const snd=k=>{try{sfx(k)}catch(e){}};
const sv=()=>{try{save2()}catch(e){}};
const td=()=>{try{return today()}catch(e){return ''}};
const wt=ms=>new Promise(r=>setTimeout(r,ms));
const race=(p,ms)=>Promise.race([p,wt(ms)]);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function sayL(list){const q=[];(Array.isArray(list)?list:[list]).filter(Boolean).forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});if(!q.length)return Promise.resolve();try{hush()}catch(e){}try{return Promise.resolve(say(q)).catch(()=>{})}catch(e){return Promise.resolve()}}
const talking=()=>document.body.classList.contains('speaking');
let UQ=0;const uid=p=>'bd'+(p||'')+(++UQ).toString(36)+Math.random().toString(36).slice(2,5);
const st=()=>{let o=V2.bd33;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.bd33={};if(!Array.isArray(o.s))o.s=[];return o};

/* ================= 1. 圖：樂器、樂手（手臂會動） ================= */
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b,cx=.36,cy=.3,r=.8)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const hi=(x,y,rx,ry,rot=0,o=.55)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${rot} ${x} ${y})"/>`;
const star=(cx,cy,R,k=.48)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,r=i%2?R*k:R;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return d+'Z'};
const RB=['#FF7F9F','#FFA45A','#FFD84D','#7FDC8E','#5FC8F0','#7F9CFF','#B98CFF','#FF9FD0'];
// 身體：拿原本的圓潤全身，把垂下來的兩隻手拿掉，換成拿著樂器、會動的手
const ARMRE=/<path d="M(35|65) 60 L([\d.]+) ([\d.]+)" stroke="([^"]+)" stroke-width="8\.4" stroke-linecap="round"\/><circle [^>]*fill="([^"]+)"\/><circle [^>]*\/>/g;
// 原本的圓潤全身有幾隻頭和身體中間有一條縫（老鼠、猴子、北極熊…）：頭往下一點、補上脖子
const NK={mouse:[5,'#CFC7E4'],sloth:[5,'#C2AD94'],monkey:[5,'#A97B50'],cow:[4,'#F4F0FA'],polarbear:[4,'#F2F6FD'],flyingsquirrel:[5,'#A9805C'],raccoon62:[4,'#A3A3B2'],squirrel:[2.5,'#D39A68'],deer:[2.5,'#C99460']};
const RBN=(k,p)=>{let s='';try{s=String(roundBody(k,p)||'')}catch(e){}const n=NK[k];if(!n||!s||s.indexOf('nk33')>=0)return s;return s.replace(/<g class="g25head"([^>]*)>/,(m,a)=>{const t=/transform="([^"]*)"/.exec(a);const r=t?a.replace(t[0],`transform="translate(0 ${n[0]}) ${t[1]}"`):a+` transform="translate(0 ${n[0]})"`;return `<ellipse cx="50" cy="50.5" rx="12.5" ry="4.6" fill="${n[1]}"/><g class="g25head"${r}>`})};
function bodyNoArm(k){let s=RBN(k,'stand');let c='#C98652',p='#FFF3E0',n=0;
 s=s.replace(ARMRE,(m,a,b,d,cc,pp)=>{c=cc;p=pp;n++;return ''});return {svg:s.replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g,''),c,p,n}}
// 一隻手：肩膀 (sx,60) → 手 (hx,hy)；tool 畫在手下面（跟著手轉）；轉的中心＝肩膀
const armG=(side,B,hx,hy,tool,bend=0)=>{const sx=side==='l'?35:65;const mx=(sx+hx)/2+(side==='l'?-1:1)*bend,my=(60+hy)/2+Math.abs(bend)*.4;
 return `<g class="bdar ${side}" style="transform-origin:${sx}px 60px">${tool||''}<path d="M${sx} 60 Q${mx.toFixed(1)} ${my.toFixed(1)} ${hx} ${hy}" stroke="${B.c}" stroke-width="8.4" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="4.9" fill="${B.p}"/>${hi(hx-1.4,hy-1.5,1.4,1.1,0,.6)}</g>`};
const stick=(x1,y1,x2,y2,c='#F2D09A',tip='')=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#A8743E" stroke-width="3.4" stroke-linecap="round" opacity=".35" transform="translate(.6 1)"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>${tip||`<circle cx="${x2}" cy="${y2}" r="2.3" fill="${c}"/>`}`;
const cyl=(u,x,y,rx,h,c1,c2,face='#FFF8EA',band='#FFD36A')=>{const ry=rx*.34;return `<defs>${lg(u,c1,c2,1,0)}</defs><path d="M${x-rx} ${y} V${y+h} A${rx} ${ry} 0 0 0 ${x+rx} ${y+h} V${y}Z" fill="url(#${u})"/>
 <path d="M${x-rx} ${y+h*.86} A${rx} ${ry} 0 0 0 ${x+rx} ${y+h*.86} V${y+h} A${rx} ${ry} 0 0 1 ${x-rx} ${y+h}Z" fill="${band}"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${band}"/><ellipse class="bdface" cx="${x}" cy="${y-.6}" rx="${rx-1.8}" ry="${ry-.9}" fill="${face}"/>${hi(x-rx*.62,y+h*.42,rx*.13,h*.24,0,.45)}`};
const sh=(x,y,rx)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx*.13}" fill="#2A1A4A" opacity=".2"/>`;
// 十種樂器：back 畫在身體後面、front 畫在身體前面、arms(B) 手
const INST={
 drums:{back:()=>{const u=uid('cy');return `<defs>${lg(u,'#FFF0A8','#E8A93A',1,1)}</defs><path d="M108 96 V52 M108 96 l-9 3 M108 96 l9 3" stroke="#B8B4D0" stroke-width="2.6" stroke-linecap="round"/><g class="bdcym" style="transform-origin:108px 52px"><ellipse cx="108" cy="52" rx="19" ry="4.6" fill="url(#${u})"/><ellipse cx="108" cy="50.6" rx="6" ry="2" fill="#FFF6D0"/>${hi(98,51,6,1.1,0,.8)}</g>`},
  front:()=>{const a=uid('d'),b=uid('d'),c=uid('d'),f=uid('f');return `${sh(50,98,46)}${cyl(a,16,72,15,22,'#7F9CFF','#4E62D8')}${cyl(b,84,72,15,22,'#5FC8F0','#2E8FD0')}
   <defs>${rg(c,'#FF9AB8','#E04A7E')}${rg(f,'#FFFFFF','#FFF0DA')}</defs><g class="bdkick" style="transform-origin:50px 82px"><circle cx="50" cy="81" r="19" fill="url(#${c})"/><circle cx="50" cy="81" r="15.4" fill="#FFD36A"/><circle class="bdface" cx="50" cy="81" r="13.8" fill="url(#${f})"/><path d="${star(50,81.4,8.6)}" fill="#FFB43A"/><path d="${star(50,81.2,5)}" fill="#FFE27A"/>${hi(39,71,3.6,1.8,-40,.8)}</g><path d="M36 97 l-5 3 M64 97 l5 3" stroke="#B8B4D0" stroke-width="3" stroke-linecap="round"/>`},
  arms:B=>armG('l',B,27,61,stick(31,59,9,69,'#B8642E','<circle cx="9" cy="69" r="3" fill="#FFD08A"/>'))+armG('r',B,73,61,stick(69,59,91,69,'#B8642E','<circle cx="91" cy="69" r="3" fill="#FFD08A"/>'))},
 bongo:{front:()=>{const a=uid('b'),b=uid('b');return `${sh(50,99,34)}<path d="M30 97 l-4 3 M70 97 l4 3" stroke="#8A5A34" stroke-width="3" stroke-linecap="round"/>${cyl(a,34,72,15.4,25,'#FFA45A','#D8642E')}${cyl(b,66.5,74,13.4,23,'#FFD84D','#E8A02A')}<path d="${star(34,86,4.6)}" fill="#FFF3C8"/><path d="${star(66.5,87,4)}" fill="#FFF8E0"/><rect x="47" y="80" width="8" height="6" rx="2" fill="#8A5A34"/>`},
  arms:B=>armG('l',B,32,69,'',5)+armG('r',B,68,70.5,'',5)},
 bass:{front:()=>{const u=uid('ba'),v=uid('bn');return `${sh(12,99,22)}<defs>${rg(u,'#E8955A','#A8562A')}${lg(v,'#6A4030','#3A2018',1,0)}</defs><g transform="rotate(-7 12 90)"><path d="M12 96 V100" stroke="#5A3A2A" stroke-width="2.6"/>
   <path d="M12 44 Q26 44 27 55 Q27 62 22 66 Q31 71 31 82 Q30 96 12 96 Q-6 96 -7 82 Q-7 71 2 66 Q-3 62 -3 55 Q-2 44 12 44Z" fill="url(#${u})"/><path d="M12 47 Q23 47 24 56 Q24 62 18 66 Q27 71 27.6 82 Q27 92.6 12 92.6" fill="none" stroke="#FFD9A8" stroke-width="1.3" opacity=".6"/>
   <path d="M1 70 q-3 5 1 10 M23 70 q3 5 -1 10" stroke="#4A2416" stroke-width="1.8" fill="none" stroke-linecap="round"/><rect x="8.6" y="2" width="6.8" height="62" rx="2" fill="url(#${v})"/><rect x="6" y="79" width="12" height="2.6" rx="1.3" fill="#FFE3B8"/>
   <path d="M8 4 Q6 -6 12 -8 Q18 -6 16 4Z" fill="#A8562A"/>${[-4,1].map(y=>`<circle cx="4.6" cy="${y}" r="2" fill="#FFD36A"/><circle cx="19.4" cy="${y}" r="2" fill="#FFD36A"/>`).join('')}<g class="bdstr"><path d="M10.4 2 V88 M12 2 V88 M13.6 2 V88" stroke="#FFF3D8" stroke-width=".7"/></g>${hi(-1,76,2.4,6,8,.45)}</g>`},
  arms:B=>armG('l',B,16,36,'',2)+armG('r',B,27,74,'',-7),pluck:1},
 tuba:{front:()=>{const u=uid('tu'),v=uid('tv');return `<defs>${lg(u,'#FFE99A','#E0962A',1,1)}${rg(v,'#FFF6C8','#E8A93A',.5,.3,.9)}</defs>
   <path d="M20 26 Q18 56 22 74 Q26 92 48 92 Q72 92 72 74 Q72 60 56 60 Q42 60 42 72 Q42 80 52 80 Q62 80 62 72" fill="none" stroke="#B8701E" stroke-width="10.4" stroke-linecap="round"/><path d="M20 26 Q18 56 22 74 Q26 92 48 92 Q72 92 72 74 Q72 60 56 60 Q42 60 42 72 Q42 80 52 80 Q62 80 62 72" fill="none" stroke="url(#${u})" stroke-width="8.4" stroke-linecap="round"/>
   <path d="M62 72 Q66 58 54 50" fill="none" stroke="#E8B04A" stroke-width="3.6" stroke-linecap="round"/><ellipse cx="53" cy="49.4" rx="3.2" ry="2.2" fill="#FFF3C8"/>
   <path d="M14 34 Q10 14 -4 6 H44 Q30 14 26 34Z" fill="url(#${u})"/><ellipse cx="20" cy="6" rx="24" ry="6.4" fill="#E0962A"/><ellipse cx="20" cy="5.4" rx="21" ry="5" fill="url(#${v})"/><ellipse cx="20" cy="6.4" rx="12" ry="2.8" fill="#C87A1E" opacity=".55"/>${hi(6,20,2,8,-18,.7)}${[33,40,47].map(x=>`<rect x="${x-2.2}" y="${62}" width="4.4" height="9" rx="2" fill="#FFF6D8"/><rect x="${x-3}" y="68" width="6" height="8" rx="2" fill="#E8A93A"/>`).join('')}`},
  arms:B=>armG('l',B,37,66,'',2)+armG('r',B,70,76,'',4),puff:[20,2]},
 xylo:{front:()=>{const u=uid('xy');return `${sh(50,99,48)}<defs>${lg(u,'#E8B87A','#B87A42')}</defs><path d="M10 84 L4 99 M90 84 L96 99 M30 86 L28 99 M70 86 L72 99" stroke="#A8743E" stroke-width="3.6" stroke-linecap="round"/><path d="M0 80 L6 88 H94 L100 80 L92 76 H8Z" fill="url(#${u})"/>
   ${RB.map((c,i)=>{const x=5+i*11.4,h=21-i*1.5,y=71+i*.5;return `<g class="bdbar" data-i="${i}"><rect x="${x}" y="${y}" width="9.8" height="${h}" rx="3.2" fill="${c}"/><rect x="${x}" y="${y+h-4}" width="9.8" height="4" rx="2" fill="#3A2A5A" opacity=".16"/><circle cx="${x+4.9}" cy="${y+3.4}" r="1.1" fill="#fff" opacity=".9"/><rect x="${x+1.6}" y="${y+5.6}" width="2" height="${Math.max(1,h-11)}" rx="1" fill="#fff" opacity=".5"/></g>`}).join('')}`},
  arms:B=>armG('l',B,28,64,stick(32,59,20,73,'#B8783E','<circle cx="20" cy="73" r="4" fill="#FF6F9E"/><circle cx="18.8" cy="71.8" r="1.2" fill="#fff" opacity=".8"/>'))+armG('r',B,72,64,stick(68,59,80,73,'#B8783E','<circle cx="80" cy="73" r="4" fill="#5FA8F0"/><circle cx="78.8" cy="71.8" r="1.2" fill="#fff" opacity=".8"/>'))},
 accord:{front:()=>{const a=uid('ac'),b=uid('ac'),c=uid('ac');return `<defs>${lg(a,'#FF8AA0','#D83A5E',0,1)}${lg(b,'#FFFFFF','#F2D8E4',0,1)}${lg(c,'#8A5AD8','#5A34A8',0,1)}</defs>
   <g class="bdbel" style="transform-origin:50px 74px">${[0,1,2,3,4,5,6].map(i=>`<path d="M${29+i*6} 61 L${32+i*6} 59.4 L${35+i*6} 61 V88 L${32+i*6} 89.6 L${29+i*6} 88Z" fill="${i%2?'#FFE3EE':`url(#${b})`}" stroke="#E8A8C0" stroke-width=".7"/>`).join('')}</g>
   <g class="bdacl"><rect x="16" y="58" width="16" height="33" rx="5" fill="url(#${a})"/>${[0,1,2,3].map(i=>`<circle cx="21" cy="${64+i*7}" r="1.7" fill="#FFF6D8"/><circle cx="27" cy="${64+i*7}" r="1.7" fill="#FFF6D8"/>`).join('')}${hi(19,61.4,3,1.1,0,.7)}</g>
   <g class="bdacr"><rect x="68" y="58" width="17" height="33" rx="5" fill="url(#${a})"/><rect x="74.6" y="61" width="8" height="27" rx="1.6" fill="#fff"/>${[0,1,2,3,4].map(i=>`<path d="M74.6 ${66+i*4.6} h8" stroke="#D8C0D0" stroke-width=".7"/>`).join('')}${[63.6,68.4,77.4,82].map(y=>`<rect x="74.6" y="${y}" width="4.6" height="2.4" rx=".8" fill="#3A2A5A"/>`).join('')}<path d="${star(71.4,64,2.6)}" fill="#FFE27A"/></g>`},
  arms:B=>armG('l',B,20,76,'',5)+armG('r',B,80,76,'',5),squeeze:1},
 horn:{front:()=>{const u=uid('ho'),v=uid('ho');return `<defs>${lg(u,'#FFF0A8','#E8A02A',0,1)}${rg(v,'#FFF9D8','#F0B040',.5,.4,.8)}</defs><g class="bdhorn" style="transform-origin:52px 48px"><path d="M53 48 H96" stroke="#C07A1E" stroke-width="6.4" stroke-linecap="round"/><path d="M53 48L96 48.06" stroke="url(#${u})" stroke-width="4.8" stroke-linecap="round"/>
   <path d="M66 48 Q60 48 60 54 Q60 60 66 60 H86 Q92 60 92 54 Q92 48 86 48" fill="none" stroke="#E8A93A" stroke-width="3.8"/><path d="M94 45 Q106 44 116 33 V63 Q106 52 94 51Z" fill="url(#${u})"/><ellipse cx="116.4" cy="48" rx="5" ry="15.4" fill="#E0962A"/><ellipse cx="117" cy="48" rx="3.6" ry="12.6" fill="url(#${v})"/><ellipse cx="53" cy="48" rx="2.2" ry="3.4" fill="#FFF6D8"/>
   ${[70,77,84].map((x,i)=>`<g class="bdval" data-i="${i}"><rect x="${x-1.5}" y="37" width="3" height="9" rx="1.4" fill="#FFF6D8"/><circle cx="${x}" cy="37" r="2.4" fill="#FF8FB8"/></g><rect x="${x-2.6}" y="44" width="5.2" height="12" rx="2" fill="#F0B84A"/>`).join('')}${hi(104,43,5,1.4,-28,.8)}</g>`},
  arms:B=>armG('l',B,63,57,'',-9)+armG('r',B,78,46,'',3),puff:[118,44]},
 maraca:{front:()=>'',arms:B=>{const m=(side,hx,hy,c1,c2,rot)=>{const u=uid('mk');return armG(side,B,hx,hy,`<defs>${rg(u,c1,c2)}</defs><g transform="translate(${hx} ${hy}) rotate(${rot})"><rect x="-2" y="-16" width="4" height="22" rx="2" fill="#E8B87A"/><ellipse cx="0" cy="-24" rx="9.6" ry="11.6" fill="url(#${u})"/><path d="M-9 -22 Q0 -17 9 -22" stroke="#fff" stroke-width="2.4" fill="none" opacity=".85"/><path d="${star(0,-29,3.4)}" fill="#FFF3B0"/>${hi(-3.8,-30,2,3,24,.7)}</g>`)};return m('l',22,58,'#FF9FC0','#E8487E',-16)+m('r',78,58,'#8FE0FF','#3A94E0',16)}},
 bells:{front:()=>'',arms:B=>{const m=(side,hx,hy,c1,c2)=>{const u=uid('be');return armG(side,B,hx,hy,`<defs>${lg(u,c1,c2,1,1)}</defs><g class="bdbell" style="transform-origin:${hx}px ${hy}px"><rect x="${hx-2.4}" y="${hy-9}" width="4.8" height="16" rx="2.4" fill="#8A5AD8"/><circle cx="${hx}" cy="${hy+27}" r="3.4" fill="${c2}"/><path d="M${hx-5} ${hy+6} H${hx+5} Q${hx+8} ${hy+18} ${hx+13} ${hy+24} H${hx-13} Q${hx-8} ${hy+18} ${hx-5} ${hy+6}Z" fill="url(#${u})"/><rect x="${hx-14}" y="${hy+22}" width="28" height="4.6" rx="2.3" fill="${c1}"/><path d="M${hx-9} ${hy+19.4} H${hx+9}" stroke="#fff" stroke-width="1.6" opacity=".7" stroke-linecap="round"/>${hi(hx-4,hy+12,1.4,4.6,14,.85)}</g>`)};return m('l',14,46,'#FFF3A0','#F0A82A')+m('r',86,46,'#FFD0E4','#F0689A')}},
 tamb:{front:()=>'',arms:B=>{const u=uid('ta');const jing=[0,60,120,180,240,300].map(a=>{const x=17*Math.cos(a*Math.PI/180),y=17*Math.sin(a*Math.PI/180);return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#E8A93A"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#FFF0A8"/></g>`}).join('');
  return armG('l',B,24,64,`<defs>${rg(u,'#FFFDF4','#FFE3C0')}</defs><g transform="translate(16 48)"><circle r="19" fill="#D8563A"/><circle r="15.6" fill="#FFC27A"/><circle class="bdface" r="14" fill="url(#${u})"/><path d="${star(0,.6,7)}" fill="#FF8FB8"/>${jing}${hi(-6,-8,4,1.8,-36,.8)}</g>`)+armG('r',B,36,55,'',-6)}}
};
// 樂手：id、身體、樂器、角色（節奏 beat／低音 low／旋律 song／亮亮 shine）、名字
const MU={
 bear:{b:'bear',i:'drums',r:'beat',n:'小熊打鼓',c:'#FF7FA0'},
 frog:{b:'frog',i:'bongo',r:'beat',n:'青蛙拍手鼓',c:'#FFA45A'},
 deer:{b:'deer',i:'bass',r:'low',n:'小鹿彈低音大提琴',c:'#D8804A'},
 blackbear:{b:'blackbear',i:'tuba',r:'low',n:'黑熊吹大喇叭',c:'#F0B040'},
 kitten:{b:'kitten',i:'xylo',r:'song',n:'小貓敲木琴',c:'#7FDC8E'},
 hedgehog:{b:'hedgehog',i:'accord',r:'song',n:'刺蝟拉手風琴',c:'#E85A7E'},
 squirrel:{b:'squirrel',i:'horn',r:'song',n:'松鼠吹小喇叭',c:'#FFC94D'},
 bunny:{b:'bunny',i:'maraca',r:'shine',n:'小兔子搖沙鈴',c:'#5FC8F0'},
 mouse:{b:'mouse',i:'bells',r:'shine',n:'小老鼠搖搖鈴',c:'#B98CFF'},
 leopardcat:{b:'leopardcat',i:'tamb',r:'shine',n:'石虎拍鈴鼓',c:'#FF8A6A'}
};
// 樂器比較長的，整組往反方向移一點（單位＝圖的座標），直放才不會被切到
const OFFX={bass:16,tuba:15,horn:-24,drums:-9,tamb:9};
const ROLES=['low','beat','song','shine'];
const VB='-30 -14 160 118';
const miniSVG=id=>muSVG(id).replace(VB,{bass:'-14 -14 92 112',tuba:'-14 -8 92 106',horn:'20 -10 106 108',drums:'-6 -6 136 108',xylo:'-4 -8 108 110',tamb:'-10 -8 104 106'}[MU[id].i]||'2 -8 96 106');
function muSVG(id,cls){const m=MU[id];if(!m)return '';const I=INST[m.i],B=bodyNoArm(m.b);return `<svg viewBox="${VB}" class="bdmu ${cls||''}" aria-hidden="true">${I.back?I.back():''}<g class="bdbody">${B.svg}</g>${I.front()}${I.arms(B)}</svg>`}
// 徽章（收藏櫃）：金框圓牌＋整位樂手
function badgeSVG(id){const m=MU[id],u=uid('bg');const inner=muSVG(id).replace(/^<svg[^>]*>|<\/svg>$/g,'');return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs>${rg(u,'#FFFFFF',m.c+'')}</defs><circle cx="50" cy="50" r="48" fill="#FFC94D"/><circle cx="50" cy="50" r="43.4" fill="url(#${u})"/><circle cx="50" cy="50" r="43.4" fill="none" stroke="#FFF3C0" stroke-width="2"/><g transform="translate(15.6 20.4) scale(.69)">${inner}</g><path d="${star(50,10,7)}" fill="#FFF6C8" stroke="#F0A82A" stroke-width="1.4"/></svg>`}
window.__BD33A={MU,INST,muSVG,badgeSVG,bodyNoArm,CL};
/* ================= 2. 音樂：全部合成、全部原創 ================= */
// 三種舞台各有自己的速度、調、和弦走法（和弦用同一個調裡的音，所以每位樂手、星星燈怎麼搭都合）
const MOOD={
 day:{bpm:108,key:60,ch:[[0,4,7],[0,5,9],[0,4,9],[2,7,11]],bs:[0,5,9,7],n:'白天舞台',cls:'idd'},
 night:{bpm:94,key:58,ch:[[0,4,7],[4,7,11],[0,5,9],[2,7,11]],bs:[0,4,5,7],n:'星空舞台',cls:'idn'},
 rainbow:{bpm:120,key:62,ch:[[0,4,9],[0,5,9],[0,4,7],[2,7,11]],bs:[9,5,0,7],n:'彩虹派對',cls:'idr'}};
const PENTA=[0,2,4,7,9,12];
const mf=m=>440*Math.pow(2,(m-69)/12);
// 打擊：一個字＝一個十六分音符（. 休息）；旋律、低音：[第幾格, 和弦第幾個音, 長度]。兩小節一組
const PAT={
 drums:[['k.h.s.h.k.h.s.h.','k.h.s.h.k.k.s.h.'],['k..h..k.s..h..k.','k..h..k.s..h.ss.'],['k.t.u.t.s.t.u.u.','k.t.u.t.s.s.uutt']],
 bongo:[['L..H..L...H.L...','L..H..L...H.H...'],['L.HHL.HHL.HHL.H.','L.HHL.HHL.H.HHHH'],['L..L..H.L..L.HH.','L..L..H.H.H.LLHH']],
 maraca:[['X.x.X.x.X.x.X.x.'],['X...X.X.X...X.X.'],['XxxxXxxxXxxxXxxx']],
 tamb:[['....X.......X...','....X.......X.X.'],['X...X...X...X.X.'],['..X...X...X...XX']],
 bass:[[[[0,'r',4],[8,'r',3],[12,'f',3]]],[[[0,'r',3],[4,'t',3],[8,'f',3],[12,'o',3]],[[0,'o',3],[4,'f',3],[8,'t',3],[12,'f',3]]],[[[0,'r',2],[3,'r',2],[6,'o',2],[8,'r',2],[11,'f',2],[14,'o',2]]]],
 tuba:[[[[0,'r',7],[8,'f',7]]],[[[0,'r',2],[4,'f',2],[8,'r',2],[12,'f',2]]],[[[0,'r',2],[3,'r',1],[6,'f',2],[8,'o',3],[12,'f',2]],[[0,'r',2],[3,'r',1],[6,'f',2],[8,'r',2],[10,'t',2],[12,'f',3]]]],
 xylo:[[[[0,0],[2,1],[4,2],[6,1],[8,3],[10,2],[12,1],[14,2]],[[0,3],[2,2],[4,1],[6,2],[8,4],[10,3],[12,2],[14,1]]],
  [[[0,3],[3,3],[6,2],[8,1],[10,2],[12,3]],[[0,4],[3,4],[6,3],[8,2],[12,1]]],
  [[0,1,2,3,2,1,2,3,4,3,2,1,2,3,4,5].map((x,i)=>[i,x]),[5,4,3,4,3,2,3,2,1,2,1,0,1,2,3,4].map((x,i)=>[i,x])]],
 accord:[[[[0,'c',14]]],[[[2,'c',2],[6,'c',2],[10,'c',2],[14,'c',2]]],[[[0,'c',3],[3,'c',3],[6,'c',2],[8,'c',3],[11,'c',3],[14,'c',2]]]],
 horn:[[[[0,3,6],[8,2,3],[12,3,4]],[[0,4,6],[8,3,7]]],[[[4,2,2],[6,3,2],[8,4,3],[12,3,3]],[[4,3,2],[6,2,2],[8,1,6]]],[[[0,3,1],[3,3,1],[6,4,2],[10,3,1],[12,2,3]],[[0,2,1],[3,2,1],[6,3,2],[8,4,6]]]],
 bells:[[[[0,4],[8,5]],[[0,3],[8,4]]],[[[8,5],[10,4],[12,3],[14,2]],[[0,3],[8,2],[10,3],[12,4],[14,5]]],[[[2,3],[6,4],[10,5],[14,4]]]]};
const SOLO={drums:['ktutssktktutsssh','ttttuuuusssskksh'],bongo:['LHLHHHLHLHLHHHHH','LLHHLLHHLHLHHHHH'],maraca:['XxXxXXXXXxXxXXXX'],tamb:['X.XXX.XXX.X.XXXX'],
 bass:[[[0,'r',1],[2,'t',1],[4,'f',1],[6,'o',1],[8,'o',1],[10,'f',1],[12,'t',1],[14,'f',1]]],tuba:[[[0,'r',1],[2,'t',1],[4,'f',1],[6,'o',2],[8,'r',1],[10,'t',1],[12,'o',3]]],
 xylo:[[0,2,1,3,2,4,3,5,4,5,3,4,2,3,1,2].map((x,i)=>[i,x]),[5,4,3,5,4,3,2,4,3,2,1,3,2,3,4,5].map((x,i)=>[i,x])],
 accord:[[[0,'c',2],[2,'c',2],[4,'c',2],[6,'c',2],[8,'c',2],[10,'c',2],[12,'c',4]]],
 horn:[[[0,2,1],[1,3,1],[2,4,2],[4,5,3],[8,4,1],[9,3,1],[10,4,2],[12,5,4]],[[0,5,2],[2,4,2],[4,3,2],[6,2,2],[8,3,8]]],
 bells:[[0,1,2,3,4,5,4,3,2,3,4,5,4,5,4,5].map((x,i)=>[i,x])]};
const A={ac:null,bus:null,noise:null,key:60};
function au(){try{const a=A.off||audio();if(!a||!(S.sound||A.off))return null;if(A.ac!==a||!A.bus){A.ac=a;const c=a.createDynamicsCompressor();c.threshold.value=-18;c.ratio.value=5;c.attack.value=.004;const lm=a.createDynamicsCompressor();lm.threshold.value=-5;lm.knee.value=2;lm.ratio.value=20;lm.attack.value=.001;lm.release.value=.08;// 最後一關：超過 0.7 就圓圓地壓下來，永遠碰不到上限（不會爆音）
   const ws=a.createWaveShaper(),cv=new Float32Array(2049);for(let i=0;i<2049;i++){const x=(i/1024-1)*2,q=Math.abs(x);cv[i]=Math.sign(x)*(q<.7?q:.7+.26*Math.tanh((q-.7)/.26))}ws.curve=cv;const pre=a.createGain();pre.gain.value=.5;c.connect(lm).connect(pre).connect(ws).connect(a.destination);A.bus=a.createGain();A.bus.gain.value=.46;A.bus.connect(c);
   const n=A.noise=a.createBuffer(1,a.sampleRate*.6,a.sampleRate),d=n.getChannelData(0);let x=9;for(let i=0;i<d.length;i++){x=(x*16807)%2147483647;d[i]=x/1073741823.5-1}}
  return a.state==='running'||a.__offline?a:null}catch(e){return null}}
// 時間：聲音打得開就用聲音的時鐘，不然用畫面的時鐘（關聲音也能玩）
const clock=()=>{const a=au();return a?a.currentTime:performance.now()/1000};
const env=(a,t,v,at,d)=>{const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0006,t+at+d);return g};
function osc(type,f,t,v,at,d,f2,out){const a=A.ac;const o=a.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+at+d*.8);const g=env(a,t,v,at,d);o.connect(g).connect(out||A.bus);o.start(t);o.stop(t+at+d+.05);return o}
function nz(t,v,d,type,f,q,out){const a=A.ac;const s=a.createBufferSource();s.buffer=A.noise;s.loop=d>.5;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;if(q)fl.Q.value=q;const g=env(a,t,v,.003,d);s.connect(fl).connect(g).connect(out||A.bus);s.start(t,Math.random()*.2);s.stop(t+d+.06)}
// 一段有音準的長音（手風琴、喇叭）：鋸齒波過濾得圓圓的
function reed(ms,t,v,len,{lp=1500,lp2,at=.03,vib=0,det=5,type='sawtooth'}={}){const a=A.ac;const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.setValueAtTime(v,t+Math.max(at,len-.05));g.gain.linearRampToValueAtTime(.0001,t+len+.07);
 const f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(lp,t);if(lp2)f.frequency.linearRampToValueAtTime(lp2,t+Math.min(.12,len*.5));f.Q.value=.8;f.connect(g).connect(A.bus);
 ms.forEach(m=>[-det,det].forEach(c=>{const o=a.createOscillator();o.type=type;o.frequency.value=mf(m);o.detune.value=c;if(vib&&len>.35){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=5.4;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(vib,t+.35);l.connect(lg).connect(o.detune);l.start(t);l.stop(t+len+.1)}o.connect(f);o.start(t);o.stop(t+len+.1)}))}
const SND={
 k:(t,v=1)=>{osc('sine',160,t,.62*v,.003,.24,50);osc('triangle',240,t,.2*v,.002,.07,110);nz(t,.1*v,.012,'bandpass',1800,.8)},s:(t,v=1)=>{nz(t,.62*v,.13,'bandpass',2300,.6);osc('triangle',215,t,.22*v,.002,.09,150)},h:(t,v=1)=>nz(t,.26*v,.04,'highpass',7600),
 t:(t,v=1)=>osc('sine',210,t,.5*v,.003,.2,120),u:(t,v=1)=>osc('sine',290,t,.46*v,.003,.17,170),
 L:(t,v=1)=>{osc('sine',200,t,.5*v,.002,.17,152);osc('triangle',400,t,.1*v,.002,.05,300);nz(t,.13*v,.02,'bandpass',1000,1)},H:(t,v=1)=>{osc('sine',330,t,.36*v,.002,.085,262);nz(t,.16*v,.02,'bandpass',1700,1)},
 X:(t,v=1)=>nz(t,.72*v,.07,'bandpass',5400,.8),x:(t,v=1)=>nz(t,.36*v,.05,'bandpass',6200,.8),
 J:(t,v=1)=>{[7200,9400,11300].forEach((f,i)=>osc('square',f,t+i*.004,.03*v,.002,.17));nz(t,.4*v,.13,'highpass',6400);osc('sine',420,t,.2*v,.002,.05,300)},
 mallet:(m,t,v=1)=>{const f=mf(m);osc('sine',f,t,.23*v,.002,.42);osc('triangle',f,t,.08*v,.002,.2);osc('sine',f*3.93,t,.075*v,.001,.07);nz(t,.03*v,.012,'bandpass',2600,1)},
 bell:(m,t,v=1)=>{const f=mf(m);osc('sine',f,t,.17*v,.002,1.2);osc('sine',f*2.01,t,.07*v,.002,.8);osc('sine',f*3.02,t,.032*v,.001,.42)},
 star:(m,t,v=1)=>{const f=mf(m);osc('triangle',f,t,.2*v,.003,.75);osc('sine',f*2,t,.09*v,.003,.55);osc('sine',f*4,t,.03*v,.002,.2)},
 pluck:(m,t,v=1)=>{const f=mf(m);osc('triangle',f,t,.4*v,.006,.75);osc('sine',f,t,.16*v,.006,.7);osc('triangle',f*2,t,.22*v,.004,.5);osc('sine',f*3,t,.13*v,.003,.17);osc('sine',f*4,t,.05*v,.002,.08);nz(t,.08*v,.02,'bandpass',900,.8)},
 clap:(t,v=1)=>{[0,.011,.023].forEach(d=>nz(t+d,.12*v,.07,'bandpass',1500+Math.random()*600,.8))},
 cym:(t,v=1)=>nz(t,.3*v,1.4,'highpass',5200)};
// 樂手演奏一格：回傳 [哪隻手, 第幾個琴鍵] 給畫面用
function playStep(id,p,k,t,v,solo){const I=MU[id].i,bar=Math.floor(k/16),s=((k%16)+16)%16,M=MOOD[MD],ci=((bar%4)+4)%4,ch=M.ch[ci],on=!!au();const spb=60/M.bpm/4;
 const set=solo?SOLO[I]:PAT[I][p];const P=set[((bar%set.length)+set.length)%set.length];const vv=v;
 if(typeof P==='string'){const c=P[s];if(!c||c==='.')return null;if(on){const key=I==='tamb'?'J':c;SND[key](t,vv*(I==='bongo'?1.35:1)*(s%4===0?1:.86))}return [I==='drums'?(c==='k'?'k':c==='h'?'c':c==='t'?'l':c==='u'?'r':'b'):I==='bongo'?(c==='L'?'l':'r'):I==='tamb'?'r':(s%4<2?'l':'r'),0]}
 const hs=P.filter(x=>x[0]===s);if(!hs.length)return null;const h=hs[0],len=(h[2]||2)*spb*.94;
 if(I==='bass'||I==='tuba'){let r=M.key-24+M.bs[ci];if(r>45)r-=12;const minor=(M.bs[ci]===9||M.bs[ci]===4||M.bs[ci]===2);const m=r+({r:0,t:minor?3:4,f:7,o:12})[h[1]];
  if(on){if(I==='bass')SND.pluck(m<36?m+12:m,t,vv);else reed([m<34?m+12:m],t,.22*vv,len,{lp:320,lp2:760,at:.03,det:3})}return ['b',0]}
 if(I==='accord'){if(on)reed(ch.map(x=>M.key+x),t,.07*vv,len,{lp:1300,lp2:1800,at:.05,det:7});return [Math.floor(k/ (h[2]>8?16:2))%2?'l':'r',0]}
 const i=h[1],base=ch[i%3]+12*Math.floor(i/3);
 if(I==='xylo'){if(on)SND.mallet(M.key+12+base,t,vv);return [s%4<2?'l':'r',clamp(Math.round(base/3),0,7)]}
 if(I==='bells'){if(on)SND.bell(M.key+24+base-(base>16?12:0),t,vv);return [i%2?'r':'l',0]}
 if(I==='horn'){if(on)reed([M.key+(base>16?base-12:base)],t,.13*vv,len,{lp:700,lp2:1900,at:.035,vib:14,det:3});return ['b',i%3]}
 return null}
// 點到樂手的那一下，馬上有聲音
function hello(id,t){if(!au())return;const I=MU[id].i,M=MOOD[MD];const n=[0,2,4].map(i=>M.key+12+PENTA[i]);
 if(I==='drums'){SND.k(t);SND.s(t+.1)}else if(I==='bongo'){SND.L(t);SND.H(t+.1)}else if(I==='maraca'){SND.X(t);SND.X(t+.1)}else if(I==='tamb')SND.J(t);
 else if(I==='bass')SND.pluck(M.key-12,t);else if(I==='tuba')reed([M.key-12],t,.24,.22,{lp:240,lp2:520});else if(I==='xylo')n.forEach((m,i)=>SND.mallet(m,t+i*.06));
 else if(I==='bells')n.forEach((m,i)=>SND.bell(m+12,t+i*.07,.8));else if(I==='accord')reed([M.key,M.key+4,M.key+7],t,.06,.26,{lp:1300,lp2:1700});else if(I==='horn')reed([M.key+7],t,.13,.2,{lp:700,lp2:1900})}

/* ================= 3. 背景：用星光舞台的背景（IST.bg；B32 重畫後會自動換成新的） ================= */
const A33=()=>{const a=window.ART33;return a&&a.on!==false&&typeof a.stage==='function'?a:null};
function stageBG(W,H,g){try{const a=A33();if(a)return a.stage(W,H,g,MD)}catch(e){console.log('bd33 bg',e)}try{if(typeof IST!=='undefined'&&typeof IST.bg==='function')return IST.bg(W,H,g)}catch(e){}return `<rect width="${W}" height="${H}" fill="#3A2E8A"/>`}
let MD='day',tok=0,G=null;
const COV=['star','heart','flower','rainbow','moon','berry'];
const COVN={star:'星星',heart:'愛心',flower:'小花',rainbow:'彩虹',moon:'月亮',berry:'草莓'};
const COVC={star:['#7F9CFF','#4E5AD0'],heart:['#FFB0CC','#F0609A'],flower:['#A8E8A0','#4FB86A'],rainbow:['#BDE6FF','#5FB4F0'],moon:['#8A7AE0','#4A3AA0'],berry:['#FFE08A','#FFB04A']};
const COVI={star:()=>`<path d="${star(50,53,27)}" fill="#FFD84D"/><path d="${star(50,52,15)}" fill="#FFF3B0"/>`,
 heart:()=>`<path d="M50 78 Q18 56 24 38 Q30 24 42 30 Q48 33 50 40 Q52 33 58 30 Q70 24 76 38 Q82 56 50 78Z" fill="#FFFFFF"/><path d="M50 70 Q28 54 31 42 Q35 34 42 38 Q48 42 50 48 Q52 42 58 38 Q65 34 69 42 Q72 54 50 70Z" fill="#FF7FA8"/>${hi(38,40,4,2.4,-30,.9)}`,
 flower:()=>`${[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="33" rx="12" ry="15" fill="#FFFFFF" transform="rotate(${a} 50 52)"/><ellipse cx="50" cy="33" rx="8" ry="11" fill="#FFC0DC" transform="rotate(${a} 50 52)"/>`).join('')}<circle cx="50" cy="52" r="10" fill="#FFD84D"/>${hi(47,48,3,2,-20,.8)}`,
 rainbow:()=>`${['#FF7F9F','#FFB45A','#FFE27A','#7FE3A0','#6FA8FF'].map((c,i)=>`<path d="M${20+i*5.4} 68 A${30-i*5.4} ${32-i*5.4} 0 0 1 ${80-i*5.4} 68" stroke="${c}" stroke-width="5.6" fill="none"/>`).join('')}<path d="M10 72 q0 -9 9 -8 q4 -8 12 -3 q8 0 6 11Z M63 72 q-2 -11 6 -11 q8 -5 12 3 q9 -1 9 8Z" fill="#FFFFFF"/>`,
 moon:()=>`<path d="M60 22 Q34 26 32 52 Q33 78 62 80 Q44 68 46 50 Q47 34 60 22Z" fill="#FFF0A8"/><path d="${star(68,40,8)}" fill="#FFF6D0"/><path d="${star(74,62,5)}" fill="#FFF6D0"/><circle cx="25" cy="34" r="2.4" fill="#fff"/>`,
 berry:()=>`<path d="M50 82 Q24 66 27 46 Q30 34 50 38 Q70 34 73 46 Q76 66 50 82Z" fill="#FF5F7E"/>${[[40,50],[52,48],[62,54],[46,60],[57,65],[50,73]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.5" ry="2.3" fill="#FFE9A8"/>`).join('')}<path d="M50 40 Q38 40 32 30 Q42 32 47 32 Q46 24 50 20 Q54 24 53 32 Q58 32 68 30 Q62 40 50 40Z" fill="#5FC06A"/>${hi(36,48,3,5,20,.6)}`};
const noteP=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="4.4" ry="3.4" fill="${c}" transform="rotate(-18)"/><path d="M3.6 -1 V-15 Q9 -14 10 -8" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
function coverSVG(c){c=COV.includes(c)?c:'star';const u=uid('cv');return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>${lg(u,COVC[c][0],COVC[c][1],1,1)}</defs><rect x="3" y="3" width="94" height="94" rx="16" fill="#FFFFFF"/><rect x="7" y="7" width="86" height="86" rx="12" fill="url(#${u})"/>${COVI[c]()}${noteP(18,26,.9,'#FFFFFF')}${noteP(78,88,.8,'#FFFFFF')}</svg>`}

/* ================= 4. 歌：事件字串 ================= */
// 事件 {s:第幾格, k:m 開關 | p 節奏 | n 星星燈 | o 獨奏 | h 主角跳, i, v} ↔ 每個 5 個字
const encEv=ev=>ev.slice(0,220).map(e=>e.s.toString(36).padStart(2,'0')+e.k+e.i+(e.v||0)).join('');
const decEv=str=>{const o=[];str=String(str||'');for(let i=0;i+5<=str.length;i+=5)o.push({s:parseInt(str.slice(i,i+2),36)||0,k:str[i+2],i:+str[i+3]||0,v:+str[i+4]||0});return o};
const okSong=x=>x&&MOOD[x.m]&&Array.isArray(x.b)&&x.b.length===4&&x.b.every(k=>MU[k]);
const songs=()=>st().s.filter(okSong);

/* ================= 5. 播放核心（舞台和小鋼琴共用） ================= */
// T：{mem:[{id,on,p,from}], step, t0, ev, L, onHit(slot,hit,t), onEv(e), onBar(b), onEnd()}
function mkPlayer(o){const P={k:0,base:0,run:false,tm:0,q:[],mem:o.mem,solo:null};const spb=()=>60/MOOD[MD].bpm/4;let useA=null;
 const at=k=>P.base+k*spb();
 const pump=()=>{if(!P.run)return;const a=!!au();if(useA!==a){const pos=useA===null?P.k:P.k;useA=a;P.base=clock()+.06-pos*spb()}
  if(A.bus&&a)A.bus.gain.setTargetAtTime(talking()?.22:.46,clock(),.1);
  const until=clock()+.16;while(P.run&&at(P.k)<until){const k=P.k,t=Math.max(at(k),clock()+.002);
   if(o.L&&k>=o.L*16){P.run=false;clearInterval(P.tm);o.onEnd&&o.onEnd(t);return}
   if(o.onStep)o.onStep(k,t);
   P.mem.forEach((m,i)=>{if(!m.on||k<(m.from||0))return;const solo=P.solo&&P.solo.i===i&&k>=P.solo.a&&k<P.solo.b,oth=P.solo&&!solo&&k>=P.solo.a&&k<P.solo.b;const h=playStep(m.id,m.p,k,t,solo?1.25:oth?.4:1,solo);if(h&&o.onHit)P.q.push([t,()=>o.onHit(i,h,solo)])});
   if(k%4===0&&o.onBeat)P.q.push([t,()=>o.onBeat(k/4)]);P.k++}
  if(clock()-at(P.k)>1){P.base=clock()+.05-P.k*spb()}};
 P.start=(k=0,delay=.1)=>{clearInterval(P.tm);P.k=k;P.q=[];useA=!!au();P.base=clock()+delay-k*spb();P.run=true;P.tm=setInterval(pump,35);pump()};
 P.stop=()=>{P.run=false;clearInterval(P.tm);P.q=[]};
 P.pos=()=>(clock()-P.base)/spb();P.spb=spb;P.at=at;
 P.draw=()=>{const n=clock();while(P.q.length&&P.q[0][0]<=n){const f=P.q.shift()[1];try{f()}catch(e){}}};
 return P}
const starNote=(i,t,v=1)=>{if(au())SND.star(MOOD[MD].key+12+PENTA[clamp(i,0,5)],t||clock()+.005,v)};
function applyEv(e,P,k){const m=P.mem[e.i];if(e.k==='m'&&m){m.on=!!e.v;m.from=k}else if(e.k==='p'&&m)m.p=clamp(e.v,0,2);else if(e.k==='o'&&m)P.solo={i:e.i,a:k,b:k+32}}
function endChord(t){if(!au())return;const K=MOOD[MD].key;SND.k(t);SND.cym(t,.9);[0,4,7,12].forEach((x,i)=>{SND.bell(K+12+x,t+i*.05,1);SND.mallet(K+12+x,t+i*.05,.9)});SND.pluck(K-12,t,.9);reed([K,K+4,K+7],t,.05,1.3,{lp:1200,lp2:1500})}
function applause(t,d=2.6){if(!au())return;for(let i=0;i<d*16;i++)SND.clap(t+Math.random()*d,.25+.5*Math.random()*(1-i/(d*16)*.6))}

/* 給小鋼琴、別的畫面用：只有聲音 */
let BGP=null;
function playSong(i,cb){stopSong();const s=songs()[i];if(!s)return false;MD=s.m;const ev=decEv(s.e);const mem=s.b.map((id,j)=>({id,on:!!s.o[j],p:clamp(s.p[j]|0,0,2),from:0}));let n=0;
 const P=BGP=mkPlayer({mem,L:s.L||16,onStep:(k,t)=>{while(n<ev.length&&ev[n].s<=k){const e=ev[n++];if(e.k==='n')starNote(e.i,t);else applyEv(e,P,k)}},onHit:(j,h)=>{if(cb&&cb.hit)cb.hit(j,h)},onEnd:t=>{endChord(t);BGP=null;setTimeout(()=>{cb&&cb.end&&cb.end()},900)}});
 P.start(0,.15);const raf=()=>{if(BGP!==P)return;P.draw();requestAnimationFrame(raf)};requestAnimationFrame(raf);return true}
function stopSong(){if(BGP){BGP.stop();BGP=null}}
window.BAND33={songs,play:playSong,stop:stopSong,playing:()=>!!BGP,cover:coverSVG,G:()=>G,A,PAT,MOOD,MU,decEv,encEv,_t:{playStep,starNote,endChord,hello,applause,md:m=>{MD=m}}};
/* ================= 6. 舞台畫面 ================= */
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
const RMN={low:0,beat:1,song:2,shine:3};
// 位置（舊背景用；新背景 ART33 用 geo() 算）：[左 %, 下 %, 高 %]
const POSL=[[13,16,36],[31,13,36],[69,13,36],[87,16,36]],POSP=[[23,43,25],[22,14.5,25],[77,43,25],[78,14.5,25]];
// 新背景：橫放稍微拉近（看得到兩邊的觀眾），四位樂手和主角站在地板上；直放後排站高臺
function geo(w,h){const port=w<h*1.05,a=A33();if(!a){const W=port?Math.min(600,w):Math.min(640,w),H=Math.round(W*h/w);return {port,W,H,vb:[0,0,W,H],pos:port?POSP:POSL,hero:port?[50,15,33]:[50,11,46],rY:H*.565,rW:W*.385,fl:H*.84}}
 const W=port?600:1000,H=Math.round(W*h/w),c=port?1:.93,vb=[W*(1-c)/2,H*(1-c),W*c,H*c];const X=x=>(x-vb[0])/vb[2]*100,B=(y,hh)=>(1-(y-vb[1])/vb[3])*100-hh*.068;
 const q=port?[[136,.555,24],[118,.885,25],[464,.555,24],[482,.885,25]]:[[240,.838,31],[364,.885,31],[636,.885,31],[760,.838,31]];
 return {port,W,H,vb,pos:q.map(([x,y,hh])=>[X(x),B(y*H,hh),hh]),hero:[50,B(H*(port?.905:.915),0)-1.4,port?33:43],rY:H*.553,rW:210,fl:H*.8,nw:1}}
const UPDN={drums:[26,0],bongo:[30,-3],xylo:[20,-2],maraca:[-12,12],bells:[-9,15],tamb:[34,-4],bass:[0,0]};
const bbSVG=(p,c,on)=>{const u=uid('bb');const n=[[[0,3,1.5]],[[-10,4,1.2],[8,1,1.2]],[[-15,5,1],[0,-1,1],[14,4,1]]][p];return `<svg viewBox="0 0 64 70" aria-hidden="true"><defs>${lg(u,'#FFFFFF','#FFF0DA')}</defs><path d="M32 3 Q61 3 61 31 Q61 57 38 58 L31 67 L27 58 Q3 57 3 31 Q3 3 32 3Z" fill="${c}"/><path d="M32 7.6 Q56.6 7.6 56.6 31 Q56.6 53.4 32 53.4 Q7.4 53.4 7.4 31 Q7.4 7.6 32 7.6Z" fill="url(#${u})"/>${n.map(([x,y,s])=>noteP(29+x,37+y,s*1.05,c)).join('')}${hi(17,17,5,3,-34,.95)}</svg>`};
const keySVG=(i)=>{const u=uid('ky'),v=uid('kz'),c=['#FF7F9F','#FFA45A','#FFD84D','#7FDC8E','#5FC8F0','#B98CFF'][i];return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>${rg(u,'#FFFFFF',c,.4,.32,.75)}${lg(v,'#6A5AB8','#3A2E8A')}</defs><path d="M14 82 Q14 70 28 70 H72 Q86 70 86 82 V92 Q86 97 80 97 H20 Q14 97 14 92Z" fill="url(#${v})"/><rect x="14" y="80" width="72" height="4" rx="2" fill="#FFD36A"/><path class="bdks1" d="M50 5 L62.4 31.4 L91.6 35 L70 54.6 L75.6 83.4 L50 69.2 L24.4 83.4 L30 54.6 L8.4 35 L37.6 31.4Z" fill="${c}" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/><path d="M50 16 L59 36 L80.6 39 L64.8 53 L69 74 L50 63.6 L31 74 L35.2 53 L19.4 39 L41 36Z" fill="url(#${u})"/><circle cx="42" cy="47" r="3" fill="#5A3A4A"/><circle cx="58" cy="47" r="3" fill="#5A3A4A"/><circle cx="43" cy="46" r="1" fill="#fff"/><circle cx="59" cy="46" r="1" fill="#fff"/><path d="M46 53 Q50 57 54 53" stroke="#5A3A4A" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`};
const FANS=['penguin','duck','sheep','cow','hen','pig','bird','sloth','monkey','bunny43','leopardcat','kitten','frog','mouse','polarbear'];
const GUEST=['penguin','duck','polarbear','cow','flyingsquirrel','monkey','sheep'];
const handSVG=()=>{try{return IST.handSVG}catch(e){return ''}};
function pickBand(){const last=st().last||[];return ROLES.map(r=>{const c=Object.keys(MU).filter(k=>MU[k].r===r);const n=c.filter(k=>!last.includes(k));return pick(n.length?n:c)})}
// 收藏櫃的圖不存進存檔，只存代號；要看的時候再畫（星光工作室 2026-12-23）
try{const A=window.KEEPART33=window.KEEPART33||{};A.bd33=id=>MU[id]?badgeSVG(id):'';const K=window.KEEP29;if(K&&!K.__a33){K.__a33=1;const m33=id=>/^(bd33|bt33|dc33)_(.+)$/.exec(String(id));const _l=K.list;K.list=function(){const L=_l.apply(this,arguments);L.forEach(x=>{const m=m33(x.id);if(!m||x.svg)return;let c=null;Object.defineProperty(x,'svg',{configurable:true,enumerable:true,get(){if(c==null){try{c=A[m[1]]?String(A[m[1]](m[2])||''):''}catch(e){c=''}}return c},set(v){c=v}})});return L};
  const k=V2.keep29;if(k&&typeof k==='object')Object.values(k).forEach(c=>{if(c&&typeof c==='object')Object.keys(c).forEach(id=>{if(m33(id)&&c[id]&&c[id].s)c[id].s=''})})}}catch(e){console.log('keepart33',e)}
function has(id){try{return !!(window.KEEP29&&KEEP29.has('stage','bd33_'+id))}catch(e){return false}}
let FRM='park';
SCREENS.band33=function(){const my=++tok;const live=()=>my===tok&&S.screen==='band33';stopSong();const o=st(),calm=RM();
 const ms=['night','day','rainbow'];let md0=ms.filter(x=>x!==o.md);MD=pick(md0);if(!(o.n>0))MD='night';o.md=MD;const ids=pickBand();o.last=ids.slice();sv();
 screen.innerHTML=`<div class="bd33${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="bdback" type="button">回星光舞台</button><h2 class="gtitle">我的小樂團</h2><span class="phsp"></span></div>
  <div class="bdwrap"><div class="bdsc" id="bdsc"></div><div class="bdpn" id="bdpn"></div></div></div>`;
 const root=$1('.bd33'),sc=$1('#bdsc'),pn=$1('#bdpn');
 const g=G={mode:'free',mem:ids.map((id,i)=>({id,on:false,p:0,from:0})),ev:[],lv:0,L:16,newB:[],tips:{},t0:Date.now(),keyN:0,evN:0,plan:shuf(['bub','solo','guest','star']),swaps:0,bars:0,cheer:0};
 const el={};
 /* ----- 場景 ----- */
 function bg(){const R=sc.getBoundingClientRect();const Z=g.geo=geo(Math.max(R.width,1),Math.max(R.height,1)),{port,W,H}=Z;sc.classList.toggle('port',port);sc.classList.toggle('nw',!!Z.nw);
  try{if(window.GC29)GC29.v.idolstage=MD}catch(e){}const id=uid('sb');
  const old=$1('.bdbg',sc);if(old)old.remove();
  // 直放：後排站在有星星的高臺上
  const fl=Z.fl,ry=Z.rY,rx=W*.5,rw=Z.rW,f=W/600;const rs=port?`<defs>${lg(id+'r','#9A8AF4','#6A58CC')}${lg(id+'t','#E2DCFF','#B6A8F8')}</defs><path d="M${rx-rw} ${ry+8*f} H${rx+rw} V${fl} H${rx-rw}Z" fill="url(#${id}r)"/><path d="M${rx-rw+16*f} ${ry-20*f} H${rx+rw-16*f} L${rx+rw} ${ry+13*f} H${rx-rw}Z" fill="url(#${id}t)"/><path d="M${rx-rw} ${ry+13*f} H${rx+rw} V${ry+21*f} H${rx-rw}Z" fill="#FFD36A"/>${Array.from({length:7},(_,i)=>`<path d="${star(rx-rw+rw*2*(i+.5)/7,ry+(56+(i%2)*30)*f,9*f)}" fill="#FFE27A" opacity=".85"/>`).join('')}<path d="M${rx-rw} ${fl-10*f} H${rx+rw} V${fl} H${rx-rw}Z" fill="#3A2A7A" opacity=".18"/>`:'';
  sc.insertAdjacentHTML('afterbegin',`<div class="bdbg bdbg-${MD}"><svg class="ibg" viewBox="${Z.vb.map(v=>v.toFixed(1)).join(' ')}" preserveAspectRatio="none" aria-hidden="true">${stageBG(W,H,id)}${rs}</svg></div>`);
  hero.style.cssText=`left:${Z.hero[0]}%;bottom:${Z.hero[1]}%;height:${Z.hero[2]}%`;Z.pos.forEach((p,i)=>{const b=beams[i];b.style.left=p[0]+'%';b.style.height=(100-p[1]-4)+'%'});
  const b=$1('.bdbg',sc);const Q=s=>$a(s,b);el.bg={mood:Q('.imood')[0],rb:Q('.irb')[0],beam:Q('.ibm')[0],bulbs:Q('.ibu'),foots:Q('.ifl'),wins:Q('.iwin'),clouds:Q('.icl'),fans:Q('.i33sway')};
  if(!Z.nw&&MD!=='night'){const t=document.createElement('div');t.className='bdtint '+MD;$1('.ibg',b).after(t)}
  try{if(window.GC29&&GC29.amb)GC29.amb(b,Z.nw?(MD==='night'?{shoot:1,firefly:4}:MD==='day'?{fly:['bird','butterfly'],balloon:2}:{petal:7,balloon:2}):MD==='night'?{star:16,shoot:1}:MD==='day'?{cloud:2,fly:['bird','butterfly'],balloon:3}:{balloon:4,petal:7},{after:'.ibg',ground:96})}catch(e){}
  g.lk=''}
 sc.innerHTML=`<div class="bdbeams" aria-hidden="true">${[0,1,2,3].map(i=>`<i data-i="${i}"></i>`).join('')}</div><div class="bdshow" aria-hidden="true">${[0,1,2,3].map(i=>`<i style="--k:${i}"></i>`).join('')}</div>
  <div class="bdmem" id="bdmem"></div>
  <div class="bdh" id="bdh"><button type="button" class="bdhb" aria-label="主角"><span class="bdhi">${(()=>{try{return princess(Object.assign({},S.look,{pet:'',prop:'micprop'}))}catch(e){try{return princess(S.look)}catch(_){return ''}}})()}</span></button></div>
  <div class="bdfans" aria-hidden="true">${(()=>{const f=shuf(FANS.filter(k=>!ids.some(x=>MU[x].b===k)&&roundBody.has(k))).slice(0,4);return f.map((k,i)=>`<span class="bdf f${i}"><i class="bdfs">${IST.stickSVG?IST.stickSVG(['#FF8FC2','#7FD0FF','#FFE27A','#B98CFF'][i]):''}</i><i class="bdfb"><i class="a">${RBN(k,'wave')||RBN(k,'stand')}</i><i class="b">${RBN(k,'stand')}</i></i></span>`).join('')})()}</div>
  <div class="bdks" id="bdks">${[0,1,2,3,4,5].map(i=>`<button type="button" class="bdky" data-i="${i}" aria-label="星星燈">${keySVG(i)}<i class="bdkb"></i></button>`).join('')}</div>
  <div class="bdfx" id="bdfx"></div>
  <div class="bdcu l" aria-hidden="true"></div><div class="bdcu r" aria-hidden="true"></div>
  <div class="bdpr" id="bdpr" hidden></div>
  <div class="bdtip" id="bdtip" hidden><span></span><button type="button" class="speak bdsp" aria-label="再聽一次">${ICON.speaker('#2A2266')}</button></div>
  <div class="bdhand" id="bdhand" hidden aria-hidden="true">${handSVG()}</div>`;
 const mm=$1('#bdmem'),fx=$1('#bdfx'),tipE=$1('#bdtip'),hand=$1('#bdhand'),hero=$1('#bdh'),hin=$1('.bdhi',hero),pr=$1('#bdpr');const beams=$a('.bdbeams i',sc),keys=$a('.bdky',sc),fans=$a('.bdf',sc);bg();
 const tip=(k,say1=true)=>{const t=CL[k];if(!t)return;g.tipK=k;$1('span',tipE).textContent=ht(t);tipE.hidden=false;tipE.classList.remove('in');void tipE.offsetWidth;tipE.classList.add('in');clearTimeout(g.tipT);g.tipT=setTimeout(()=>{if(live())tipE.hidden=true},7000);if(say1)sayL([t])};
 $1('.bdsp',tipE).onclick=()=>{if(g.tipK)sayL([CL[g.tipK]])};
 const pt=e=>{const r=e.getBoundingClientRect(),q=sc.getBoundingClientRect();return [r.left-q.left+r.width/2,r.top-q.top+r.height/2]};
 const point=(e,dy=.25)=>{clearTimeout(g.handT);if(!e){hand.hidden=true;g.hand=null;return}g.hand=e;g.handT=setTimeout(()=>{if(live())point(null)},7000);const r=e.getBoundingClientRect(),q=sc.getBoundingClientRect();hand.hidden=false;hand.style.left=(r.left-q.left+r.width*.55)+'px';hand.style.top=(r.top-q.top+r.height*dy)+'px'};
 function spark(x,y,c,n=6,up=0){if(calm)return;if(fx.childElementCount>46)return;for(let i=0;i<n;i++){const s=document.createElement('i');s.className='bdsk';const a=up?-.25-Math.random()*2.64:Math.random()*6.28,d=22+Math.random()*34;s.style.cssText=`left:${x}px;top:${y}px;--c:${c};--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d-14).toFixed(0)}px`;fx.appendChild(s);setTimeout(()=>s.remove(),720)}}
 function note(x,y,c){if(calm||fx.childElementCount>40)return;const s=document.createElement('i');s.className='bdnt';s.style.cssText=`left:${x}px;top:${y}px;--x:${(Math.random()*50-25).toFixed(0)}px`;s.innerHTML=`<svg viewBox="-8 -20 22 26">${noteP(0,0,1,c)}</svg>`;fx.appendChild(s);setTimeout(()=>s.remove(),1500)}
 /* ----- 樂手 ----- */
 function mk(i,enter){const m=g.mem[i],M=MU[m.id];const P0=g.geo.pos[i];const d=document.createElement('div');d.className='bdm s'+i;d.dataset.i=i;const ox=(OFFX[M.i]||0)*(g.geo.port?1:.55)/160*100;d.style.cssText=`transform:translateX(${(ox-50).toFixed(1)}%);left:${P0[0]}%;bottom:${P0[1]}%;height:${P0[2]}%;--c:${M.c}`;
  d.innerHTML=`<span class="bdmv">${muSVG(m.id)}</span><button type="button" class="bdhit" aria-label="${esc(M.n)}"></button><button type="button" class="bdbb" aria-label="換節奏">${bbSVG(m.p,M.c)}</button>`;
  const old=mm.querySelector('.bdm.s'+i+':not(.bye)');if(old){old.classList.add('bye',i<2?'bdL':'bdR');setTimeout(()=>old.remove(),calm?0:480)}
  mm.appendChild(d);if(enter&&!calm){d.classList.add('come',i<2?'bdL':'bdR');setTimeout(()=>d.classList.remove('come','bdL','bdR'),620)}
  const E=m.el={d,mv:$1('.bdmv',d),l:$1('.bdar.l',d),r:$1('.bdar.r',d),bb:$1('.bdbb',d),bars:$a('.bdbar',d),kick:$1('.bdkick',d),cym:$1('.bdcym',d),horn:$1('.bdhorn',d),bel:$1('.bdbel',d),acl:$1('.bdacl',d),acr:$1('.bdacr',d),str:$1('.bdstr',d),sq:0};
  const tap=(b,f)=>{let pd=0;b.addEventListener('pointerdown',e=>{e.preventDefault();pd=1;f()});b.addEventListener('click',()=>{if(pd){pd=0;return}f()})};
  tap($1('.bdhit',d),()=>tapMem(i));tap(E.bb,()=>tapBeat(i));look(i)}
 function look(i){const m=g.mem[i],E=m.el;if(!E)return;E.d.classList.toggle('on',m.on);E.d.classList.toggle('p1',m.p===1);E.bb.innerHTML=bbSVG(m.p,MU[m.id].c);const I=MU[m.id].i,u=UPDN[I];
  if(u&&!calm){const up=m.on?u[0]:0;if(E.l&&I!=='tamb')E.l.style.transform=`rotate(${up}deg)`;if(E.r)E.r.style.transform=`rotate(${I==='tamb'?(m.on?u[0]:0):-up}deg)`}
  beams[i].classList.toggle('on',m.on);beams[i].style.setProperty('--c',MU[m.id].c)}
 const N=()=>g.mem.filter(m=>m.on).length;
 const swing=(a,s,up,hit,ms)=>{if(a)a.animate([{transform:`rotate(${s*up}deg)`},{transform:`rotate(${s*hit}deg)`,offset:.28},{transform:`rotate(${s*up}deg)`}],{duration:ms,easing:'ease-out'})};
 function onHit(i,h,solo){const m=g.mem[i],E=m&&m.el;if(!E||!live())return;const I=MU[m.id].i,c=MU[m.id].c;if(calm){E.bb.style.opacity='.75';setTimeout(()=>{E.bb.style.opacity=''},90);return}
  const u=UPDN[I]||[0,0],w=h[0];const ms=190;
  if(I==='drums'){if(w==='k'){E.kick&&E.kick.animate([{transform:'translateX(0)'},{transform:'translateX(-1.4px)'},{transform:'translateX(1.2px)'},{transform:'translateX(0)'}],{duration:150})}else if(w==='c'){swing(E.r,-1,u[0],u[0]-9,150)}else{if(w!=='r')swing(E.l,1,u[0],u[1],ms);if(w!=='l')swing(E.r,-1,u[0],u[1],ms)}if(w==='b'&&E.cym)E.cym.animate([{transform:'rotate(0)'},{transform:'rotate(-7deg)'},{transform:'rotate(5deg)'},{transform:'rotate(0)'}],{duration:420})}
  else if(I==='bongo'||I==='xylo'){if(w==='l')swing(E.l,1,u[0],u[1],ms);else swing(E.r,-1,u[0],u[1],ms);if(I==='xylo'&&E.bars[h[1]])E.bars[h[1]].animate([{transform:'translateY(0)',filter:'brightness(1.5)'},{transform:'translateY(2px)',filter:'brightness(1.6)'},{transform:'translateY(0)',filter:'brightness(1)'}],{duration:260})}
  else if(I==='maraca'||I==='bells'){if(I==='maraca'){swing(E.l,1,u[0],u[1],ms);swing(E.r,-1,u[0],u[1],ms)}else swing(w==='l'?E.l:E.r,w==='l'?1:-1,u[0],u[1],300)}
  else if(I==='tamb')swing(E.r,1,u[0],u[1],ms);
  else if(I==='bass'){swing(E.r,1,0,-9,260);E.str&&E.str.animate([{transform:'translateX(0)'},{transform:'translateX(.8px)'},{transform:'translateX(-.8px)'},{transform:'translateX(.5px)'},{transform:'translateX(0)'}],{duration:300})}
  else if(I==='accord'){E.sq=E.sq?0:1;const x=E.sq?5:0;[[E.acl,-x],[E.acr,x],[E.l,-x],[E.r,x]].forEach(([e,d])=>{if(e){e.style.transition='transform .28s ease-out';e.style.transform=`translateX(${d}px)`}});if(E.bel){E.bel.style.transition='transform .28s ease-out';E.bel.style.transform=`scaleX(${E.sq?1.26:1})`}}
  else if(I==='horn'){[E.horn,E.l,E.r].forEach(e=>{if(e)e.animate([{transform:'rotate(0)'},{transform:'rotate(-7deg)',offset:.3},{transform:'rotate(0)'}],{duration:320,easing:'ease-out'})})}
  else if(I==='tuba')E.mv.animate([{transform:'translateY(0)'},{transform:'translateY(-4px)'},{transform:'translateY(0)'}],{duration:240});
  g.nn=(g.nn||0)+1;if(solo||g.nn%(I==='maraca'||I==='drums'?5:3)===0){const r=E.mv.getBoundingClientRect(),q=sc.getBoundingClientRect();const pf=INST[I].puff||[50,I==='bass'?30:46];note(r.left-q.left+r.width*(pf[0]+30)/160,r.top-q.top+r.height*(pf[1]+14)/118,solo?'#FFE27A':c)}
  if(solo)spark(r0(E)[0],r0(E)[1]-E.mv.getBoundingClientRect().height*.3,'#FFE27A',2,1)}
 const r0=E=>{const r=E.mv.getBoundingClientRect(),q=sc.getBoundingClientRect();return [r.left-q.left+r.width*.5,r.top-q.top+r.height*.3]};
 function onBeat(b){if(!live())return;const n=N();if(g.mode==='show'||g.mode==='replay'){const bar=Math.floor(b/4);$a('i',pr).forEach((x,i)=>x.classList.toggle('on',i<=bar))}
  g.beat=b;if(calm)return;const ms=60000/MOOD[MD].bpm;const s=b%2?1:-1,big=g.mode==='replay'||n>=4;
  g.mem.forEach(m=>{if(m.on&&m.el&&MU[m.id].i!=='tuba')m.el.mv.animate([{transform:'translateY(0) rotate(0)'},{transform:`translateY(-3.4%) rotate(${s*1.6}deg)`,offset:.4},{transform:'translateY(0) rotate(0)'}],{duration:ms*.92,easing:'ease-in-out'})});
  if(!g.hj){const a=[0,1.4,2.6,4,6][n]+(big?1.5:0),x=[0,0,2.4,4.5,7][n],p=g.hx||0,q=n>=2?s*x:0;g.hx=q;hin.animate([{transform:`translateX(${p}%) translateY(0) rotate(0)`},{transform:`translateX(${(p+q)/2}%) translateY(${-a}%) rotate(${s*(n?2.6:1.2)}deg)`,offset:.45},{transform:`translateX(${q}%) translateY(0) rotate(0)`}],{duration:ms*.94,easing:'ease-in-out',fill:'forwards'})}
  if((n||g.mode==='replay')&&el.bg.fans.length){const h=[0,1.5,3.5,6,9][n]+(big?3:0);el.bg.fans.forEach((f,i)=>f.animate([{transform:'translateY(0)'},{transform:`translateY(${-h}px) rotate(${(i%2?1:-1)*s*2}deg)`,offset:.45},{transform:'translateY(0)'}],{duration:ms*.9,delay:(i%3)*ms*.1,easing:'ease-in-out'}))}
  if(n||g.mode==='replay')fans.forEach((f,i)=>{const h=[0,2,5,8,14][n]+(big?4:0);f.animate([{transform:'translateY(0)'},{transform:`translateY(${-h}%) rotate(${(i%2?1:-1)*s*2}deg)`,offset:.45},{transform:'translateY(0)'}],{duration:ms*.9,delay:i%2?ms*.12:0,easing:'ease-in-out'});const k=f.firstElementChild;if(k)k.animate([{transform:'rotate(-16deg)'},{transform:'rotate(16deg)'},{transform:'rotate(-16deg)'}],{duration:ms*2,easing:'ease-in-out'})});
  if(b%2===0&&(n>0)&&(g.mode==='free'||g.mode==='show')){const c=MOOD[MD].ch[Math.floor(b/4)%4];const ks=PENTA.map((x,i)=>c.includes(x%12)?i:-1).filter(i=>i>=0);const k=pick(ks);keys.forEach((e,i)=>e.classList.toggle('bdlit',i===k));g.gk=k}else if(b%2===0)keys.forEach(e=>e.classList.remove('bdlit'))}
 /* ----- 點觀眾：那位跳一下、揮揮手（後面草地上的觀眾也會跳） ----- */
 function fan(f,i){g.touch=Date.now();if(au())[i%6,(i+2)%6].forEach((x,j)=>starNote(x,clock()+.005+j*.09,.6));const q=pt(f);spark(q[0],q[1]-20,['#FF8FC2','#7FD0FF','#FFE27A','#B98CFF'][i%4],7);if(calm)return;f.classList.remove('hi');void f.offsetWidth;f.classList.add('hi');clearTimeout(f.hiT);f.hiT=setTimeout(()=>f.classList.remove('hi'),1250)}
 fans.forEach((f,i)=>f.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fan(f,i)}));
 sc.addEventListener('pointerdown',e=>{if(e.target.closest('button,.bdf'))return;const L=el.bg.fans;for(let i=0;i<L.length;i++){const b=L[i].getBoundingClientRect(),m=Math.max(6,(44-Math.min(b.width,b.height))/2);if(e.clientX>b.left-m&&e.clientX<b.right+m&&e.clientY>b.top-m&&e.clientY<b.bottom+m){g.touch=Date.now();if(au())starNote(i%6,clock()+.005,.6);const q=sc.getBoundingClientRect();spark(e.clientX-q.left,b.top-q.top,'#FFE27A',5);if(!calm&&IST.stickSVG){const e1=document.createElement('i');e1.className='bdwv';e1.style.cssText=`left:${b.right-q.left-b.width*.18}px;top:${b.top-q.top-b.height*.12}px;height:${Math.max(26,b.height*.62)}px`;e1.innerHTML=IST.stickSVG(['#FF8FC2','#7FD0FF','#FFE27A','#B98CFF'][i%4]);fx.appendChild(e1);setTimeout(()=>e1.remove(),1300)}if(!calm)L[i].animate([{transform:'translateY(0)'},{transform:'translateY(-16px) rotate(-5deg)',offset:.3},{transform:'translateY(-14px) rotate(5deg)',offset:.5},{transform:'translateY(0)'}],{duration:720,easing:'ease-in-out'});return}}});
 /* ----- 播放 ----- */
 const PO={mem:g.mem,L:0,onHit,onBeat,onStep,onEnd};const P=g.P=mkPlayer(PO);
 let en=0;
 function onStep(k,t){if(g.mode==='replay'){while(en<g.song.length&&g.song[en].s<=k){const e=g.song[en++];if(e.k==='n'){starNote(e.i,t);P.q.push([t,()=>keyFx(e.i)])}else if(e.k==='h')P.q.push([t,()=>hop()]);else{applyEv(e,P,k);if(e.k==='o')P.q.push([t,()=>lamp(e.i,1)]);P.q.push([t,()=>{const m=g.mem[e.i];if(m&&m.el)look(e.i)}])}}}
  else if(g.mode==='show'&&g.auto&&(k===16||k===32||k===48)){const i=[1,2,0][k/16-1];if(!g.mem[i].on){g.mem[i].on=true;g.mem[i].from=k;rec('m',i,1,k);P.q.push([t,()=>{look(i);hello(g.mem[i].id,clock()+.005);come(i)}])}}
  P.q.sort((a,b)=>a[0]-b[0])}
 const rec=(k,i,v,s)=>{if(g.mode==='show'&&g.ev.length<220)g.ev.push({s:Math.max(0,s==null?P.k:s),k,i,v:v||0})};
 function badge(id){if(has(id))return;try{if(window.KEEP29&&KEEP29.add('stage','bd33_'+id,{name:MU[id].n.replace(/^(..|...)(打|拍|彈|吹|敲|拉|搖).*$/,'$1')+'樂手徽章',svg:''})==='new'){g.newB.push(id);const b=document.createElement('div');b.className='bdbg1';b.innerHTML=`<span>${badgeSVG(id)}</span><b>新徽章！</b>`;fx.appendChild(b);setTimeout(()=>b.remove(),2600)}}catch(e){console.log('bd33 badge',e)}}
 // 每位樂手這一局第一次上台都念樂器那句；有人在說話就排在後面
 const vq=[];g.nm={};const vput=(k,id)=>{if(!vq.some(x=>x.k===k))vq.push({k,id,t:Date.now()})};
 const intro=id=>{if(!g.nm[id])vput('BD33_'+id,id)};
 function vpump(){if(!vq.length||g.mode!=='free'&&g.mode!=='show'){g.vt=0;return}const n=Date.now();if(talking()||n<(g.vb||0)){g.vt=n;return}if(n-(g.vt||0)<220)return;let x;while((x=vq.shift())){if(x.id&&(g.nm[x.id]||!g.mem.some(m=>m.on&&m.id===x.id)))continue;if(x.id)g.nm[x.id]=1;g.vb=n+700;sayL([CL[x.k]]).then(()=>{g.vb=0});return}}
 function start(i,quiet){const m=g.mem[i];m.on=true;m.from=Math.ceil(P.k/4)*4;if(!quiet)hello(m.id,clock()+.005);look(i);rec('m',i,1,m.from);come(i)}
 function come(i){if(g.hand)point(null);const m=g.mem[i],E=m.el;if(E&&!calm){E.d.classList.remove('hey');void E.d.offsetWidth;E.d.classList.add('hey');const q=r0(E);spark(q[0],q[1]-E.mv.getBoundingClientRect().height*.3,MU[m.id].c,8,1)}if(E){$a('.bdnm',fx).forEach(e=>e.remove());const nb=document.createElement('b');nb.className='bdnm';nb.textContent=MU[m.id].n;const R=E.mv.getBoundingClientRect(),q=sc.getBoundingClientRect();fx.appendChild(nb);const hw=nb.offsetWidth/2+6;nb.style.left=clamp(R.left-q.left+R.width/2,hw,q.width-hw)+'px';nb.style.top=(R.top-q.top+R.height*.86)+'px';setTimeout(()=>nb.remove(),2300)}badge(m.id);intro(m.id)}
 function tapMem(i){const m=g.mem[i];if(g.mode!=='free'&&g.mode!=='show'){if(m.el&&!calm){m.el.d.classList.remove('hey');void m.el.d.offsetWidth;m.el.d.classList.add('hey')}hello(m.id,clock()+.005);return}
  point(null);g.touch=Date.now();g.auto=0;
  if(g.spot===i&&m.on){lamp(i,0);const a=Math.ceil(P.k/4)*4;P.solo={i,a,b:a+32};rec('o',i,0,a);m.el.d.classList.add('solo');setTimeout(()=>{m.el&&m.el.d.classList.remove('solo');beams.forEach(b=>b.classList.remove('sp'))},P.spb()*36*1000);g.spot=null;snd('gem');return}
  if(m.on){m.on=false;look(i);rec('m',i,0);return}
  start(i);const n=N();if(n===4&&!g.tips.all){g.tips.all=1;try{if(!calm)confetti()}catch(e){}if(au())applause(clock()+.1,1.6);tip('BD33_all',false);vput('BD33_all')}}
 function tapBeat(i){const m=g.mem[i];if(g.mode!=='free'&&g.mode!=='show')return;point(null);g.touch=Date.now();g.tips.beatDone=1;if(!m.on){start(i);return}m.p=(m.p+1)%3;rec('p',i,m.p);look(i);if(au())SND.star(MOOD[MD].key+24+m.p*4,clock()+.005,.45);const E=m.el;if(!calm){E.bb.classList.remove('hop');void E.bb.offsetWidth;E.bb.classList.add('hop');const q=pt(E.bb);spark(q[0],q[1],MU[m.id].c,5)}}
 /* ----- 星星燈 ----- */
 function keyFx(i){const e=keys[i];if(!e)return;e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');const q=pt(e);spark(q[0],q[1]-10,['#FF7F9F','#FFA45A','#FFD84D','#7FDC8E','#5FC8F0','#B98CFF'][i],4);if(!calm)note(q[0],q[1]-26,'#FFF3B0')}
 keys.forEach((e,i)=>{let pd=0;const f=()=>{g.touch=Date.now();g.keyN++;if(g.hand===e)point(null);const lucky=e.classList.contains('bdlit');starNote(i);if(lucky){starNote((i+2)%6,clock()+.07,.6);e.classList.remove('bdlit');const q=pt(e);spark(q[0],q[1]-20,'#FFFFFF',8);if(g.keyN%4===0)hop()}keyFx(i);rec('n',i,0,Math.round(P.pos()))};e.addEventListener('pointerdown',x=>{x.preventDefault();pd=1;f()});e.addEventListener('click',()=>{if(pd){pd=0;return}f()})});
 /* ----- 主角 ----- */
 function hop(){if(calm||g.hj)return;g.hj=1;hin.animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(2%) rotate(0)',offset:.12},{transform:'translateY(-15%) rotate(-5deg)',offset:.42},{transform:'translateY(-12%) rotate(5deg)',offset:.6},{transform:'translateY(0) rotate(0)'}],{duration:820,easing:'ease-in-out'}).finished.then(()=>{g.hj=0;g.hx=0},()=>{g.hj=0});const q=pt(hero);spark(q[0],q[1]-30,'#FF9FD0',8)}
 $1('.bdhb',hero).addEventListener('pointerdown',e=>{e.preventDefault();g.touch=Date.now();hop();if(au()){const t=clock()+.005;[0,2,4].forEach((x,i)=>starNote(x,t+i*.07,.7))}rec('h',0,0)});
 /* ----- 後台：換一位朋友上台 ----- */
 function others(){return Object.keys(MU).filter(k=>!g.mem.some(m=>m.id===k))}
 function panel(){if(g.mode==='show'){pn.innerHTML=`<button type="button" class="btn bdgo" id="bddone" disabled>表演完了</button>`;$1('#bddone').onclick=()=>{snd('pop');PO.L=Math.max(4,Math.min(16,Math.ceil((P.k+2)/16)));$1('#bddone').disabled=true};return}
  if(g.mode==='replay'){pn.innerHTML=`<button type="button" class="btn2 bdstop" id="bdstop">不聽了</button>`;$1('#bdstop').onclick=()=>{snd('pop');g.skip=1;P.stop();afterReplay()};return}
  if(g.mode!=='free'){pn.innerHTML='';return}
  const n=songs().length;pn.innerHTML=`<div class="bdws" role="group" aria-label="換一位朋友上台">${others().map(k=>`<button type="button" class="bdw" data-k="${k}" style="--c:${MU[k].c}" aria-label="${esc(MU[k].n)}">${miniSVG(k)}</button>`).join('')}</div><div class="bdbt"><button type="button" class="btn bdgo" id="bdgo"><i>${coverStar()}</i>開始演出</button><button type="button" class="btn2 bdmy" id="bdmy"${n?'':' hidden'}>我的歌</button></div>`;
  $a('.bdw',pn).forEach(b=>b.onclick=()=>swap(b.dataset.k));$1('#bdgo').onclick=()=>{snd('pop');show()};$1('#bdmy').onclick=()=>{snd('pop');mine()}}
 const coverStar=()=>`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${star(20,21,17)}" fill="#FFFFFF"/><path d="${star(20,21,10)}" fill="#FF8FB8"/></svg>`;
 function swap(k){if(g.mode!=='free'||g.swT&&Date.now()-g.swT<420)return;g.swT=Date.now();g.touch=Date.now();const i=RMN[MU[k].r];const m=g.mem[i];g.swaps++;point(null);m.id=k;m.p=0;mk(i,true);snd('pop');start(i);panel()}
 /* ----- 驚喜 ----- */
 function lamp(i,on){g.spot=on?i:null;beams.forEach((b,j)=>b.classList.toggle('sp',!!on&&j===i));if(on&&g.mode==='replay')setTimeout(()=>beams.forEach(b=>b.classList.remove('sp')),P.spb()*36*1000)}
 function surprise(k){g.evN++;
  if(k==='bub'){const W=sc.clientWidth;for(let j=0;j<7;j++){const b=document.createElement('button');b.type='button';b.className='bdbub';b.setAttribute('aria-label','音符泡泡');const c=pick(RB);b.style.cssText=`left:${6+Math.random()*82}%;--d:${(6+Math.random()*2.6).toFixed(1)}s;--dl:${(j*.55).toFixed(2)}s;--w:${(Math.random()*40-20).toFixed(0)}px;--c:${c}`;b.innerHTML=`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="${c}" opacity=".28"/><circle cx="30" cy="30" r="27" fill="none" stroke="#fff" stroke-width="2.6" opacity=".9"/>${noteP(27,38,1.3,'#FFFFFF')}${hi(19,18,6,3.6,-34,.95)}</svg>`;
     let done=0;const f=()=>{if(done)return;done=1;const i=Math.floor(Math.random()*6);starNote(i);rec('n',i,0,Math.round(P.pos()));const q=pt(b);spark(q[0],q[1],c,9);note(q[0],q[1],'#FFFFFF');b.remove()};b.addEventListener('pointerdown',e=>{e.preventDefault();f()});b.addEventListener('click',f);fx.appendChild(b);if(calm)b.style.bottom=(24+Math.random()*50)+'%';setTimeout(()=>b.remove(),calm?9000:(9.4+j*.55)*1000)}return 10}
  if(k==='solo'){const on=g.mem.map((m,i)=>m.on?i:-1).filter(i=>i>=0);if(!on.length)return 0;const i=pick(on);lamp(i,1);tip('BD33_solo',!talking()&&!vq.length);setTimeout(()=>{if(live()&&g.spot===i)lamp(i,0)},9000);return 11}
  if(k==='guest'){const who=pick(GUEST.filter(x=>roundBody.has(x)));const left=Math.random()<.5;const b=document.createElement('button');b.type='button';b.className='bdguest '+(left?'l':'r');b.setAttribute('aria-label','來跳舞的朋友');b.innerHTML=`<span><i class="a">${RBN(who,'stand')}</i><i class="b">${RBN(who,'wave')}</i></span>`;const f=()=>{b.classList.remove('hey');void b.offsetWidth;b.classList.add('hey');const q=pt(b);spark(q[0],q[1]-14,'#FF9FD0',10);if(au())[0,2,4].forEach((x,i)=>starNote(x,clock()+i*.08,.6))};b.addEventListener('pointerdown',e=>{e.preventDefault();f()});sc.insertBefore(b,$1('#bdks'));setTimeout(()=>b.classList.add('out'),15000);setTimeout(()=>b.remove(),17500);return 16}
  if(k==='star'){const b=document.createElement('button');b.type='button';b.className='bdshoot';b.setAttribute('aria-label','流星');b.innerHTML=`<svg viewBox="0 0 140 70" aria-hidden="true"><path d="M8 12 L92 36 L88 46Z" fill="#FFF3B0" opacity=".55"/><path d="M34 6 L96 32 L94 40Z" fill="#FFD0E4" opacity=".6"/><path d="${star(106,42,24)}" fill="#FFD84D" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="41" r="2.6" fill="#5A3A4A"/><circle cx="112" cy="41" r="2.6" fill="#5A3A4A"/><path d="M102 48 Q106 52 110 48" stroke="#5A3A4A" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
    let done=0;const f=()=>{if(done)return;done=1;const q=pt(b);b.remove();fire(q[0],q[1]);if(au()){const t=clock()+.005;[0,1,2,3,4,5].forEach((x,i)=>starNote(x,t+i*.06,.8))}rec('n',5,0,Math.round(P.pos()))};b.addEventListener('pointerdown',e=>{e.preventDefault();f()});b.addEventListener('click',f);fx.appendChild(b);setTimeout(()=>b.remove(),7200);return 8}
  return 6}
 function fire(x,y){const cs=['#FF8FC2','#7FD0FF','#FFE27A','#B99CFF','#7FE3A0'];const c=pick(cs);if(calm){const s=document.createElement('i');s.className='bdfwc';s.style.cssText=`left:${x}px;top:${y}px;--c:${c}`;fx.appendChild(s);setTimeout(()=>s.remove(),1600);return}
  for(let r=0;r<2;r++)for(let i=0;i<14;i++){const s=document.createElement('i');s.className='bdfw';const a=i/14*6.283+r*.2,d=(r?56:98);s.style.cssText=`left:${x}px;top:${y}px;--c:${r?'#FFFFFF':i%2?c:pick(cs)};--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d).toFixed(0)}px`;fx.appendChild(s);setTimeout(()=>s.remove(),1300)}}
 /* ----- 燈光、天空：演奏的人越多越亮 ----- */
 const cl=(x)=>clamp(x,0,1);
 function light(){const n=N(),tg=g.mode==='replay'?1:n/4;g.lv+=(tg-g.lv)*.06;if(Math.abs(tg-g.lv)<.004)g.lv=tg;const v=g.lv,key=v.toFixed(2);if(g.lk===key)return;g.lk=key;const b=el.bg;const at=(e,k,x)=>{if(e)e.setAttribute(k,x)};
  at(b.mood,'opacity',(.42*(1-v)).toFixed(2));at(b.rb,'opacity',cl((v-.45)/.5).toFixed(2));at(b.beam,'opacity',(v*.9).toFixed(2));
  b.bulbs.forEach((e,i)=>at(e,'fill',v*b.bulbs.length>i+.2?(i%2?'#FFF3A0':'#FFB9DA'):'#8A84A8'));b.foots.forEach((e,i)=>{const on=v*b.foots.length>i+.3;if(e.firstElementChild)at(e.firstElementChild,'fill',on?'#FFF3A0':'#8A84A8');if(e.lastElementChild)at(e.lastElementChild,'opacity',on?1:0)});
  b.wins.forEach((e,i)=>at(e,'fill',v*b.wins.length>i?'#FFE89A':'#5A5F78'));b.clouds.forEach((e,i)=>{const f=cl(v*b.clouds.length-i);if(e.firstElementChild)at(e.firstElementChild,'opacity',(1-f).toFixed(2));if(e.lastElementChild)at(e.lastElementChild,'opacity',f.toFixed(2))})}
 let nextEv=Date.now()+16000;
 function frame(){if(!live())return;P.draw();light();const now=Date.now();
  if((g.mode==='free'||g.mode==='show')&&now>nextEv&&!document.querySelector('.bd33 .overlay')){let k=g.plan.shift();if(!k){g.plan=shuf(['bub','solo','guest','star']);k=g.plan.shift()}const d=surprise(k);if(!d&&g.plan.length<4)g.plan.push(k);nextEv=now+(d?d*1000+6000:4000)}
  if(g.mode==='free'){const s=(now-g.t0)/1000,q=(now-(g.touch||g.t0))/1000,nw=!(o.n>2)&&!talking()&&!vq.length;
   if(!g.tips.beat&&N()>0&&s>9&&q>2.4&&!g.tips.beatDone&&nw){g.tips.beat=1;tip('BD33_beat');const m=g.mem.find(m=>m.on);if(m)point(m.el.bb,.5)}
   else if(!g.tips.star&&N()>1&&s>20&&q>2.4&&!g.keyN&&nw){g.tips.star=1;tip('BD33_star');point(keys[2],.4)}
   else if(!g.tips.idle&&!N()&&s>7){g.tips.idle=1;const m=g.mem.findIndex(m=>!m.on);if(m>=0)point($1('.bdhit',g.mem[m].el.d),.4)}
   const go1=$1('#bdgo');if(go1)go1.classList.toggle('bdlit',s>50&&N()>1)}
  if(g.mode==='show'){const b=$1('#bddone');if(b&&b.disabled&&PO.L===16&&P.k>=56)b.disabled=false}
  vpump();requestAnimationFrame(frame)}
 /* ----- 布幕 ----- */
 const curtain=async c=>{sc.classList.toggle('closed',c);await wt(calm?120:720)};
 const prog=()=>{pr.innerHTML=Array.from({length:PO.L},()=>`<i><svg viewBox="0 0 40 40"><path d="${star(20,21,17)}"/></svg></i>`).join('');pr.hidden=false};
 const clearFx=()=>{$a('.bdbub,.bdshoot',fx).forEach(e=>e.remove());$a('.bdguest',sc).forEach(e=>e.remove());lamp(0,0);P.solo=null;keys.forEach(e=>e.classList.remove('bdlit'));point(null);tipE.hidden=true};
 /* ----- 開始演出（錄） ----- */
 async function show(){if(g.mode!=='free')return;g.mode='cue';P.stop();clearFx();panel();if(au()){const t=clock();for(let i=0;i<22;i++)nz(t+i*.055,.05+.012*i,.05,'bandpass',2000,.7)}const c=curtain(true);const sp=race(sayL([CL.BD33_go]),1800);await c;await Promise.all([sp,wt(600)]);if(!live())return;
  g.ev=[];g.o0=g.mem.map(m=>m.on?1:0);g.p0=g.mem.map(m=>m.p);g.mem.forEach(m=>{m.from=0});g.mode='show';g.auto=!N();vq.length=0;g.mem.forEach(m=>{if(m.on)intro(m.id)});PO.L=16;panel();prog();if(au())SND.cym(clock(),.8);nextEv=Date.now()+13000;P.start(0,.5);curtain(false);if(!N())setTimeout(()=>{if(live()&&g.mode==='show'&&!N())point($1('.bdhit',g.mem[1].el.d),.4)},1500)}
 function bow(){if(calm)return;hin.animate([{transform:'rotate(0)'},{transform:'translateY(1%) rotate(9deg)',offset:.4},{transform:'translateY(1%) rotate(9deg)',offset:.65},{transform:'rotate(0)'}],{duration:1500,easing:'ease-in-out'});g.mem.forEach((m,i)=>m.el&&m.el.mv.animate([{transform:'rotate(0)'},{transform:`rotate(${i<2?6:-6}deg)`,offset:.45},{transform:'rotate(0)'}],{duration:1400,easing:'ease-in-out'}))}
 function petals(n){if(calm)return;const h=document.createElement('div');h.className='bdpt';h.innerHTML=Array.from({length:n},()=>`<i style="left:${(Math.random()*100).toFixed(1)}%;--d:${(3+Math.random()*3).toFixed(1)}s;--dl:${(Math.random()*3).toFixed(1)}s;--c:${pick(['#FFB0CC','#FFD0E4','#FFE680','#FFFFFF','#C8B0FF'])}"></i>`).join('');sc.appendChild(h);setTimeout(()=>h.remove(),9000)}
 function onEnd(t){endChord(t);const m=g.mode;setTimeout(()=>{if(!live())return;g.mem.forEach((x,i)=>{x.on=false;look(i)});bow();if(au())applause(clock()+.05,2.4);
   if(m==='show'){g.mode='cue';clearFx();toReplay()}else if(m==='replay'){petals(26);const w=sc.clientWidth,h=sc.clientHeight;[[.2,.25],[.8,.2],[.5,.14],[.34,.32],[.68,.34]].forEach(([x,y],i)=>setTimeout(()=>{if(live())fire(x*w,y*h)},i*330));setTimeout(()=>{if(live())afterReplay()},2700)}},Math.max(0,(t-clock())*1000))}
 // 錄完 → 落幕 → 自動重播
 async function toReplay(){const s={m:MD,b:g.mem.map(m=>m.id),o:g.o0,p:g.p0,e:encEv(g.ev.filter(e=>e.s<PO.L*16)),L:PO.L,c:'star',d:td()};g.cur=s;g.fresh=1;panel();await wt(calm?900:1900);if(!live())return;await curtain(true);if(!live())return;sayL([CL.BD33_play]);await wt(1500);if(!live())return;play(s)}
 async function play(s,closed=true){if(!closed){P.stop();clearFx();await curtain(true);if(!live())return}
  if(s.m!==MD){MD=s.m;bg()}g.mem.forEach((m,i)=>{const ch=m.id!==s.b[i];m.id=s.b[i];m.on=!!s.o[i];m.p=clamp(s.p[i]|0,0,2);m.from=0;if(ch)mk(i,false);else look(i)});
  g.mode='replay';g.skip=0;g.song=decEv(s.e).sort((a,b)=>a.s-b.s);en=0;P.solo=null;PO.L=s.L||16;panel();prog();sc.classList.add('showtime');P.start(0,.7);petals(14);curtain(false)}
 function afterReplay(){if(g.mode!=='replay')return;g.mode='end';panel();sc.classList.remove('showtime');pr.hidden=true;clearFx();g.mem.forEach((x,i)=>{x.on=false;look(i)});if(g.fresh){g.fresh=0;cover()}else if(g.after){const f=g.after;g.after=null;f()}else free()}
 function free(){g.mode='free';PO.L=0;panel();pr.hidden=true;g.touch=Date.now();nextEv=Date.now()+14000;P.start(0,.15)}
 /* ----- 選封面、存歌 ----- */
 function cover(){const ov=overlay(root,`<div class="card bdcard"><h2>${CL.BD33_cover}</h2><div class="bdcv">${COV.map(c=>`<button type="button" data-c="${c}" aria-label="${COVN[c]}">${coverSVG(c)}</button>`).join('')}</div></div>`);sayL([CL.BD33_cover]);
  let pk=0;$a('[data-c]',ov).forEach(b=>b.onclick=()=>{if(pk)return;pk=1;$a('[data-c]',ov).forEach(x=>{if(x!==b)x.disabled=true});snd('ding22');g.cur.c=b.dataset.c;b.classList.add('sel');setTimeout(()=>{ov.remove();if(live()&&g.mode==='end')keep()},420)})}
 function keep(){if(g.keptS===g.cur)return;g.keptS=g.cur;const L=songs();if(L.length<3){L.push(g.cur);o.s=L;sv();return end(true)}
  const ov=overlay(root,`<div class="card bdcard"><h2>${CL.BD33_full}</h2><div class="bdcv three">${L.map((s,i)=>`<button type="button" data-i="${i}" aria-label="第 ${i+1} 首">${coverSVG(s.c)}</button>`).join('')}</div><div class="row"><button class="btn2" id="bdno">都留著</button></div></div>`);sayL([CL.BD33_full]);
  let pk=0;$a('[data-i]',ov).forEach(b=>b.onclick=()=>{if(pk)return;pk=1;snd('ding22');L[+b.dataset.i]=g.cur;o.s=L;sv();ov.remove();end(true)});$1('#bdno',ov).onclick=()=>{if(pk)return;pk=1;snd('pop');ov.remove();end(false)}}
 function end(saved){let gm=0;if(!g.paid){g.paid=1;o.n=(o.n||0)+1;sv();try{gm=(window.__P5&&__P5.gems)?__P5.gems('idolDay'):0}catch(e){}g.gm=gm}gm=g.gm;const s=g.cur,nb=g.newB.slice(0,4);
  const ov=overlay(root,`<div class="card bdcard bdend"><h2>${saved?CL.BD33_saved:'今天的演出好精彩！'}</h2><div class="bdeb"><span class="bdec">${coverSVG(s.c)}</span><span class="bdem">${s.b.map(k=>`<i>${miniSVG(k)}</i>`).join('')}</span></div><div class="bdenb">${nb.length?`<span>${nb.map(k=>`<i>${badgeSVG(k)}</i>`).join('')}</span><b>新徽章！</b>`:''}<b class="gold">得到 ${gm} 顆寶石！</b></div><div class="row"><button class="btn" id="bda">再玩一次</button><button class="btn2" id="bdl">再聽一次</button><button class="btn2" id="bdx">回遊樂園</button></div></div>`);
  try{if(!calm)confetti()}catch(e){}const q=[saved?CL.BD33_saved:null,gm===3?'送你三顆寶石！':gm===1?'送你一顆寶石！':null,nb.length?'放進我的家的收藏櫃囉！':null];if(!g.said){g.said=1;sayL(q.filter(Boolean))}
  $1('#bda',ov).onclick=()=>{snd('pop');P.stop();SCREENS.band33()};$1('#bdl',ov).onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove();g.after=()=>end(saved);play(s,false)};$1('#bdx',ov).onclick=()=>{snd('pop');leave('park')}}
 /* ----- 我的歌 ----- */
 function mine(){const L=songs();if(!L.length)return;const ov=overlay(root,`<div class="card bdcard"><h2>我的歌</h2><div class="bdcv three">${L.map((s,i)=>`<button type="button" data-i="${i}" aria-label="第 ${i+1} 首">${coverSVG(s.c)}<span class="bdms">${s.b.map(k=>`<i>${miniSVG(k)}</i>`).join('')}</span></button>`).join('')}</div><div class="row"><button class="btn2" id="bdno">回舞台</button></div></div>`);sayL([CL.BD33_mine]);
  let pk=0;$a('[data-i]',ov).forEach(b=>b.onclick=()=>{if(pk)return;pk=1;snd('pop');try{hush()}catch(e){}ov.remove();g.after=()=>free();play(L[+b.dataset.i],false)});$1('#bdno',ov).onclick=()=>{snd('pop');ov.remove()}}
 const leave=to=>{P.stop();tok++;try{hush()}catch(e){}G=null;removeEventListener('resize',rs);document.removeEventListener('visibilitychange',vis);if(to==='park'){S.from='park';go('park')}else{S.from=FRM;go('idolstage')}};
 $1('#bdback').onclick=()=>leave('stage');
 let rt=0;const rs=()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!live()){removeEventListener('resize',rs);return}bg();g.mem.forEach((m,i)=>mk(i,false))},260)};addEventListener('resize',rs);
 const vis=()=>{if(!live()){document.removeEventListener('visibilitychange',vis);return}if(document.hidden){g.hid=P.run;P.stop()}else if(g.hid){g.hid=0;P.start(P.k,.2)}};document.addEventListener('visibilitychange',vis);
 g.mem.forEach((m,i)=>mk(i,false));panel();P.start(0,.1);requestAnimationFrame(frame);
 // 一進來就能點：手指指著一位樂手
 tip('BD33_hi');setTimeout(()=>{if(live()&&!N()&&g.mode==='free')point($1('.bdhit',g.mem[1].el.d),.4)},450);
 g.api={tapMem,tapBeat,swap,show,surprise,play,free,PO,curtain}};

/* ================= 7. 入口：星光舞台開始選單的大卡 ================= */
function cardPic(){const u=uid('cd');const a=['deer','bear','kitten','bunny'];return `<svg viewBox="0 0 330 100" aria-hidden="true"><defs>${lg(u,'#5A48C0','#9A7AE8')}</defs><rect width="330" height="100" rx="18" fill="url(#${u})"/>${[[20,18],[74,10],[150,16],[226,9],[300,20],[262,26],[112,28]].map(([x,y])=>`<path d="${star(x,y,4)}" fill="#FFF3B0"/>`).join('')}<path d="M0 82 H330 V100 H0Z" fill="#C8BEFF"/><path d="M0 82 H330 V86 H0Z" fill="#FFD36A"/>${a.map((k,i)=>`<g transform="translate(${16+i*80} 8) scale(.8)">${muSVG(k).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`).join('')}</svg>`}
function addCard(){try{if(S.screen!=='idolstage')return;const mc=document.querySelector('#gc9menu .gc9mc');if(!mc||mc.querySelector('.bd33card'))return;const row=mc.querySelector('.gc9row');if(!row)return;
 const b=document.createElement('button');b.type='button';b.className='bd33card';b.setAttribute('aria-label','我的小樂團');b.innerHTML=`<span class="bd33cp">${cardPic()}</span><span class="bd33ct"><b>我的小樂團</b><small>點朋友，做自己的歌</small></span>`;row.before(b);mc.classList.add('bd33mc');
 b.onclick=()=>{snd('pop');try{hush()}catch(e){}FRM=S.from||'park';go('band33')}}catch(e){console.log('bd33 card',e)}}
{const _i=SCREENS.idolstage;SCREENS.idolstage=function(){const r=_i.apply(this,arguments);try{addCard()}catch(e){}return r}}
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{band33:'games'});X.gemDay=Object.assign(X.gemDay||{},{band33:'idolDay'})}catch(e){}

/* ================= 8. 客廳小鋼琴：點了播她的歌 ================= */
if(typeof SCREENS.living31==='function'){const _l=SCREENS.living31;SCREENS.living31=function(){stopSong();const r=_l.apply(this,arguments);try{const p=document.querySelector('.liv31 .l31it[data-a="piano"]');if(p&&p.classList.contains('on'))p.addEventListener('click',e=>{const L=songs();if(!L.length)return;e.stopImmediatePropagation();e.preventDefault();if(document.querySelector('.bdpi')){closeP();return}openP(p,L)},true)}catch(e){console.log('bd33 piano',e)}return r}}
function closeP(){stopSong();const b=document.querySelector('.bdpi');if(b)b.remove()}
function openP(p,L){snd('pop');const root=document.querySelector('.liv31');if(!root)return;const b=document.createElement('div');b.className='bdpi';b.innerHTML=`<b>我的歌</b><div>${L.map((s,i)=>`<button type="button" data-i="${i}" aria-label="第 ${i+1} 首">${coverSVG(s.c)}</button>`).join('')}<button type="button" class="bdpx" aria-label="關起來"><svg viewBox="0 0 40 40"><path d="M12 12 L28 28 M28 12 L12 28" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg></button></div>`;root.appendChild(b);
 const calm=RM();const fly=()=>{if(calm)return;const r=p.getBoundingClientRect(),q=root.getBoundingClientRect();if($a('.bdnt',root).length>14)return;const s=document.createElement('i');s.className='bdnt big';s.style.cssText=`left:${r.left-q.left+r.width*(.2+Math.random()*.6)}px;top:${r.top-q.top+r.height*.2}px;--x:${(Math.random()*70-35).toFixed(0)}px`;s.innerHTML=`<svg viewBox="-8 -20 22 26">${noteP(0,0,1,pick(RB))}</svg>`;root.appendChild(s);setTimeout(()=>s.remove(),1500)};
 let n=0;const pl=i=>{$a('[data-i]',b).forEach(x=>x.classList.toggle('sel',+x.dataset.i===i));playSong(i,{hit:()=>{if(!root.isConnected){stopSong();return}if(++n%4===0)fly()},end:()=>{$a('[data-i]',b).forEach(x=>x.classList.remove('sel'))}})};
 $a('[data-i]',b).forEach(x=>x.onclick=e=>{e.stopPropagation();pl(+x.dataset.i)});b.querySelector('.bdpx').onclick=e=>{e.stopPropagation();snd('pop');closeP()};pl(L.length-1)}
{const _go=go;go=function(){try{if(BGP)stopSong()}catch(e){}return _go.apply(this,arguments)}}

const css=document.createElement('style');css.id='n33d-css';css.textContent=`
body[data-scr="band33"] :is(#prog,#btnMap){display:none}
.bd33{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;box-sizing:border-box;width:100%}
.bdwrap{flex:1;min-height:0;display:flex;flex-direction:column;gap:6px}
.bdsc{position:relative;flex:1;min-height:0;border-radius:24px;overflow:hidden;border:2px solid var(--goldline,#E8C873);margin:0 8px;touch-action:none;user-select:none;-webkit-user-select:none;background:#2A2266;isolation:isolate}
.bdsc>*{position:absolute}.bdbg,.bdbg .ibg,.bdtint,.bdbeams,.bdshow,.bdmem,.bdfans,.bdfx,.bdpt{inset:0}.bdbg{z-index:0}.bdbg>*{position:absolute}.bdbg .ibg{width:100%;height:100%}
.bdtint{pointer-events:none;mix-blend-mode:lighten;background:linear-gradient(180deg,#9AD8FF,#D8F2FF 30%,rgba(216,242,255,0) 46%)}.bdtint.rainbow{background:linear-gradient(180deg,#FFD0E4,#FFF3DA 30%,rgba(255,243,218,0) 46%)}
.bdbeams{z-index:1;pointer-events:none}.bdbeams i{position:absolute;top:0;height:86%;width:24%;opacity:0;transition:opacity .35s;background:linear-gradient(180deg,rgba(255,255,255,.72),var(--c,#fff) 46%,rgba(255,255,255,0) 98%);clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);transform:translateX(-50%);mix-blend-mode:screen}
.bdbeams i.on{opacity:.4}.bdbeams i.sp{opacity:.95!important;--c:#FFF3A0}
.port .bdbeams i{width:42%}
.bdshow{z-index:1;pointer-events:none;opacity:0;transition:opacity .6s}.showtime .bdshow{opacity:1}.bdshow i{position:absolute;left:calc(14% + var(--k)*24%);top:-4%;width:26%;height:104%;transform-origin:50% 0;clip-path:polygon(46% 0,54% 0,100% 100%,0 100%);background:linear-gradient(180deg,rgba(255,240,170,.7),rgba(255,160,210,.32) 55%,rgba(255,255,255,0));mix-blend-mode:screen;transform:translateX(-50%);animation:bdsw 4.2s ease-in-out infinite alternate;animation-delay:calc(var(--k)*-1.1s)}.bdshow i:nth-child(even){background:linear-gradient(180deg,rgba(170,230,255,.7),rgba(180,150,255,.34) 55%,rgba(255,255,255,0))}
@keyframes bdsw{from{transform:translateX(-50%) rotate(-15deg)}to{transform:translateX(-50%) rotate(15deg)}}
.bdmem{z-index:2;pointer-events:none}.bdm{position:absolute;aspect-ratio:160/118}.bdm.s0,.bdm.s2{z-index:1}.bdm.s1,.bdm.s3{z-index:2}.bdsc:not(.port) .bdm.s0,.bdsc:not(.port) .bdm.s3{z-index:1}.bdsc:not(.port) .bdm.s1,.bdsc:not(.port) .bdm.s2{z-index:2}
.bdmv{position:absolute;inset:0;transform-origin:50% 94%;filter:saturate(.8) brightness(.93);transition:filter .3s}.bdm.on .bdmv{filter:none}.bdmu{width:100%;height:100%;display:block;overflow:visible}
.bdhit{position:absolute;left:16%;right:16%;top:0;bottom:0;border:0;background:none;padding:0;pointer-events:auto;cursor:pointer;border-radius:30px}
.bdbb{position:absolute;left:50%;bottom:97%;width:clamp(50px,9vmin,74px);aspect-ratio:64/70;transform:translateX(-50%);border:0;background:none;padding:0;pointer-events:none;cursor:pointer;opacity:0;transition:opacity .25s;z-index:3}.bdbb svg{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 4px rgba(30,16,80,.35))}
.bdm.on .bdbb{opacity:1;pointer-events:auto}.bdbb.hop{animation:bdhp .42s ease-out}@keyframes bdhp{40%{translate:0 -14px}}
.bdm.on .bdbb svg{animation:bdbo 1.1s ease-in-out infinite}@keyframes bdbo{50%{transform:translateY(-4px)}}
.bdnm{position:absolute;transform:translateX(-50%);white-space:nowrap;font-weight:400;font-size:clamp(14px,2.1vmin,18px);color:#3A2A6A;background:rgba(255,255,255,.93);border-radius:999px;padding:2px 11px;pointer-events:none;animation:bdnm 2.3s ease both}@keyframes bdnm{0%,100%{opacity:0}8%,86%{opacity:1}}
.bdm.hey .bdmu{animation:bdjp .46s ease-out}@keyframes bdjp{40%{transform:translateY(-9%)}}
.bdm.come.bdL{animation:bdcl .6s ease-out}.bdm.come.bdR{animation:bdcr .6s ease-out}@keyframes bdcl{from{translate:-160% 0}60%{translate:-40% -8%}}@keyframes bdcr{from{translate:160% 0}60%{translate:40% -8%}}
.bdm.bye{pointer-events:none}.bdm.bye *{pointer-events:none!important}.bdm.bye.bdL{animation:bdbl .46s ease-in forwards}.bdm.bye.bdR{animation:bdbr .46s ease-in forwards}@keyframes bdbl{to{translate:-170% 0;opacity:0}}@keyframes bdbr{to{translate:170% 0;opacity:0}}
.bdm.solo .bdmv{filter:drop-shadow(0 0 12px #FFF3A0)}
.bdh{z-index:3;transform:translateX(-50%)}.bdhb{height:100%;border:0;background:none;padding:0;display:block;cursor:pointer}.bdhi{display:block;height:100%;transform-origin:50% 96%}.bdhi svg{height:100%;width:auto;display:block}
.bdfans{z-index:4;pointer-events:none}.bdf{position:absolute;bottom:-1.5%;height:17%;aspect-ratio:1}.bdf{pointer-events:auto;cursor:pointer;touch-action:manipulation}.bdf::before{content:'';position:absolute;inset:-8px -4px 0}.bdwv{position:absolute;aspect-ratio:.5;transform-origin:50% 95%;animation:bdwv 1.25s ease-in-out both;pointer-events:none}.bdwv svg{width:100%;height:100%;display:block;overflow:visible}@keyframes bdwv{0%{opacity:0;transform:rotate(0)}12%,30%{opacity:1}12%{transform:rotate(-26deg)}30%{transform:translateY(-30%) rotate(26deg)}48%{transform:translateY(-22%) rotate(-26deg)}66%{transform:rotate(26deg)}84%{opacity:1;transform:rotate(-22deg)}100%{opacity:0;transform:rotate(0)}}.bdfb{position:absolute;inset:0;transform-origin:50% 94%}.bdfb i{position:absolute;inset:0}.bdfb svg{width:100%;height:100%;display:block}.bdfb .b{opacity:0}.bdf.hi .bdfb{animation:bdfhi 1.2s ease-in-out}.bdf.hi .a{animation:bdfa .3s steps(1) 4}.bdf.hi .b{animation:bdfa2 .3s steps(1) 4}@keyframes bdfhi{0%,100%{transform:none}12%{transform:translateY(3%)}32%{transform:translateY(-34%) rotate(-4deg)}50%{transform:none}68%{transform:translateY(-14%) rotate(4deg)}86%{transform:none}}@keyframes bdfa{0%{opacity:1}50%{opacity:0}}@keyframes bdfa2{0%{opacity:0}50%{opacity:1}}.nw .bdfans{display:none}.bdf .bdfs{position:absolute;left:62%;top:-18%;width:30%;transform-origin:50% 95%}.bdf .bdfs svg{width:100%;height:auto;display:block}
.bdf.f0{left:1%}.bdf.f1{right:1%}.bdf.f2{left:12.5%}.bdf.f3{right:12.5%}.port .bdf{height:11%;bottom:auto;top:89.6%}.port .bdf.f0{left:-1%}.port .bdf.f1{right:-1%}.port .bdf.f2,.port .bdf.f3{display:none}
.bdks{z-index:5;left:50%;bottom:1%;transform:translateX(-50%);display:flex;gap:clamp(2px,.7vw,12px);justify-content:center;pointer-events:none}.bdky{position:relative;pointer-events:auto;width:clamp(48px,9.4vmin,78px);aspect-ratio:1;border:0;background:none;padding:0;cursor:pointer;touch-action:none}.bdky svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 3px 3px rgba(30,16,80,.35))}
.bdkb{position:absolute;left:50%;bottom:60%;width:120%;height:38vh;transform:translateX(-50%);clip-path:polygon(38% 100%,62% 100%,100% 0,0 0);background:linear-gradient(0deg,rgba(255,246,190,.95),rgba(255,246,190,0));opacity:0;pointer-events:none;mix-blend-mode:screen}
.bdky.hit svg{animation:bdkh .34s ease-out}@keyframes bdkh{30%{transform:translateY(5px)}65%{transform:translateY(-9px)}}.bdky.hit .bdkb{animation:bdkl .6s ease-out}@keyframes bdkl{0%{opacity:.95}100%{opacity:0}}
.bdky.bdlit .bdks1{stroke:#FFF36A;stroke-width:9}.bdky.bdlit svg{filter:drop-shadow(0 0 9px #FFF6A0) drop-shadow(0 0 4px #FFF)}
.bdfx{z-index:6;pointer-events:none}.bdsk,.bdfw{position:absolute;width:9px;height:9px;margin:-4px;border-radius:50%;background:var(--c);animation:bdsk .7s ease-out forwards}.bdfw{width:11px;height:11px;animation:bdfw 1.25s cubic-bezier(.1,.7,.3,1) forwards}@keyframes bdsk{to{transform:translate(var(--x),var(--y));opacity:0}}@keyframes bdfw{70%{opacity:1}100%{transform:translate(var(--x),calc(var(--y) + 18px));opacity:0}}
.bdfwc{position:absolute;width:150px;height:150px;margin:-75px;border-radius:50%;background:radial-gradient(circle,#fff,var(--c) 30%,rgba(255,255,255,0) 70%);opacity:.8}
.bdnt{position:absolute;width:24px;margin:-14px;animation:bdnt 1.45s ease-out forwards;pointer-events:none}.bdnt svg{width:100%;display:block;filter:drop-shadow(0 1px 1px rgba(30,16,80,.4))}.bdnt.big{width:34px;z-index:30}@keyframes bdnt{0%{opacity:0}12%{opacity:1}70%{opacity:1}100%{transform:translate(var(--x),-92px) rotate(14deg);opacity:0}}
.bdbub{position:absolute;bottom:-14%;width:clamp(58px,11vmin,84px);aspect-ratio:1;border:0;background:none;padding:0;pointer-events:auto;cursor:pointer;animation:bdbu var(--d) linear var(--dl) both}.bdbub svg{width:100%;height:100%;display:block}@keyframes bdbu{0%{transform:translate(0,0)}25%{transform:translate(var(--w),-26vh)}50%{transform:translate(0,-50vh)}75%{transform:translate(var(--w),-74vh)}100%{transform:translate(0,-102vh)}}
.bdshoot{position:absolute;left:-22%;top:7%;width:clamp(120px,24vmin,190px);border:0;background:none;padding:0;pointer-events:auto;cursor:pointer;animation:bdsh 6.8s linear forwards}.bdshoot svg{width:100%;display:block;filter:drop-shadow(0 0 8px #FFF3A0)}@keyframes bdsh{to{transform:translate(118vw,14vh)}}
.bdguest{z-index:4;bottom:8%;height:26%;aspect-ratio:1;border:0;background:none;padding:0;cursor:pointer}.bdguest.l{left:36%;animation:bdgl 2s ease-out}.bdguest.r{right:36%;animation:bdgr 2s ease-out}.port .bdguest{height:17%;bottom:10%}.port .bdguest.l{left:31%}.port .bdguest.r{right:31%}@keyframes bdgl{from{transform:translateX(-52vw)}}@keyframes bdgr{from{transform:translateX(52vw)}}
.bdguest span{display:block;height:100%;animation:bdgd .9s ease-in-out infinite;transform-origin:50% 94%}@keyframes bdgd{0%,50%,100%{transform:translateY(0)}25%{transform:translateY(-8%) rotate(-5deg)}75%{transform:translateY(-8%) rotate(5deg)}}.bdguest i{position:absolute;inset:0}.bdguest i svg{width:100%;height:100%;display:block}.bdguest .a{animation:bdga 1.8s steps(1) infinite}.bdguest .b{animation:bdga 1.8s steps(1) -.9s infinite}@keyframes bdga{0%{opacity:1}50%{opacity:0}}.bdguest.hey span{animation:bdjp2 .6s ease-out 2}@keyframes bdjp2{45%{transform:translateY(-30%)}}.bdguest.out.l{transform:translateX(-60vw);transition:transform 2.2s ease-in}.bdguest.out.r{transform:translateX(60vw);transition:transform 2.2s ease-in}
.bdcu{z-index:8;top:0;bottom:0;width:51.5%;pointer-events:none;transition:transform .68s cubic-bezier(.4,0,.3,1);background:radial-gradient(ellipse 120% 26px at 50% 100%,#FFD36A 0 60%,rgba(255,211,106,0) 62%),repeating-linear-gradient(90deg,#B8306E 0,#E8558F 5.5%,#FF8FC2 9%,#E8558F 12.5%,#B8306E 18%)}.bdcu.l{left:0;transform:translateX(-101%);border-radius:0 0 26px 0}.bdcu.r{right:0;transform:translateX(101%);border-radius:0 0 0 26px}.closed .bdcu{transform:none}.closed .bdcu{pointer-events:auto}
.bdpr{z-index:9;top:7px;left:50%;transform:translateX(-50%);display:flex;gap:1px;background:rgba(40,26,100,.62);border-radius:999px;padding:3px 10px;pointer-events:none}.bdpr[hidden]{display:none}.bdpr i{width:clamp(14px,2.6vmin,22px);aspect-ratio:1}.bdpr svg{width:100%;height:100%;display:block}.bdpr path{fill:rgba(255,255,255,.28)}.bdpr i.on path{fill:#FFE27A}
.bdtip{z-index:7;left:50%;top:9px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;width:max-content;max-width:94%;box-sizing:border-box;background:rgba(42,26,104,.86);border:2px solid rgba(255,226,122,.75);border-radius:999px;padding:4px 6px 4px 18px;color:#fff;font-size:clamp(17px,2.5vmin,22px);line-height:1.25}.bdtip[hidden]{display:none}.bdtip.in{animation:bdti .4s ease-out}@keyframes bdti{from{opacity:0;translate:0 -10px}}.bdtip .bdsp{flex:none;width:44px;height:44px;min-width:0;padding:0;margin:0}.bdpr:not([hidden])~.bdtip{top:42px}
.bdhand{z-index:7;width:clamp(54px,11vmin,78px);pointer-events:none}.bdhand[hidden]{display:none}.bdhand svg{width:100%;display:block;animation:bdha .9s ease-in-out infinite}@keyframes bdha{50%{transform:translateY(-12px)}}
.bdbg1{position:absolute;right:14px;top:14px;display:flex;align-items:center;gap:8px;background:#FFF6DC;border-radius:999px;padding:5px 16px 5px 6px;color:#5A3A1A;font-size:17px;animation:bdti .4s ease-out}.bdbg1 b{font-weight:400}.bdbg1 span{width:54px;height:54px}.bdbg1 svg{width:100%;height:100%;display:block}
.bdpt{z-index:5;pointer-events:none;overflow:hidden}.bdpt i{position:absolute;top:-4%;width:13px;height:11px;background:var(--c);border-radius:60% 10% 60% 10%;animation:bdpf var(--d) linear var(--dl) both}@keyframes bdpf{to{transform:translate(30px,105vh) rotate(500deg)}}
.bdpn{flex:0 0 auto;min-height:92px;display:flex;align-items:center;justify-content:center;gap:16px;padding:2px 12px 8px;box-sizing:border-box}
.bdws{display:flex;gap:8px;justify-content:center;background:rgba(255,255,255,.1);border-radius:26px;padding:6px 10px}.bdw{width:clamp(52px,10.6vmin,90px);aspect-ratio:1;flex:none;border-radius:22px;border:3px solid var(--c);background:radial-gradient(circle at 50% 36%,#FFFFFF,#EFE6FF);padding:4px 2px;cursor:pointer;display:flex;align-items:center;justify-content:center}.bdw svg{width:100%;height:auto;display:block}.bdw:active{transform:translateY(3px)}
.bdbt{display:flex;gap:10px;align-items:center}.bdgo{display:flex!important;align-items:center;gap:8px;white-space:nowrap}.bdgo i{width:30px;height:30px}.bdgo i svg{width:100%;height:100%;display:block}.bdgo[disabled]{opacity:.45}.bdgo.bdlit{box-shadow:0 0 0 6px rgba(255,240,150,.7),0 0 24px #FFE27A}
.bdmy{white-space:nowrap}.bdmy[hidden]{display:none}
.bdcard{max-width:min(680px,94vw)}.bdcv{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:12px auto}.bdcv button{border:0;background:none;padding:0;width:clamp(86px,17vmin,140px);cursor:pointer;border-radius:22px}.bdcv button>svg{width:100%;display:block;filter:drop-shadow(0 4px 5px rgba(60,40,110,.3))}.bdcv button.sel{box-shadow:0 0 0 6px #6FE3A8}.bdcv.three{display:flex;justify-content:center;flex-wrap:wrap}
.bdcv.three button{width:clamp(108px,24vmin,176px)}.bdms{display:flex;justify-content:center;gap:2px;margin-top:6px}.bdms i{width:25%;height:clamp(28px,6vmin,46px)}.bdms svg{width:100%;height:100%;display:block}
.bdeb{display:flex;align-items:center;justify-content:center;gap:12px;margin:8px 0}.bdec{width:clamp(80px,15vmin,130px);flex:none}.bdec svg{width:100%;display:block}.bdem{display:flex;gap:6px;justify-content:center}.bdem i{width:clamp(74px,12.5vmin,116px);height:clamp(74px,12.5vmin,116px)}.bdem svg{width:100%;height:100%;display:block}
.bdenb{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 14px;font-size:clamp(18px,2.6vmin,22px);margin:6px 0 10px}.bdenb span{display:flex;gap:4px}.bdenb i{width:52px;height:52px}.bdenb svg{width:100%;display:block}.bdenb b{font-weight:400}
.bd33card{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;border:3px solid #FFD36A;border-radius:22px;background:linear-gradient(180deg,#FFFDF4,#FFEFC8);padding:7px 14px 7px 7px;margin:8px 0 6px;cursor:pointer;color:#3A2A6A;box-shadow:0 4px 0 #D8A640}.bd33cp{flex:0 1 330px;min-width:0}.bd33cp svg{width:100%;display:block}.bd33ct{display:flex;flex-direction:column;align-items:flex-start;gap:2px}.bd33ct b{font-weight:400;font-size:24px;white-space:nowrap}.bd33ct small{font-size:16px;color:#6A5A9A}
.bdpi{position:absolute;left:50%;top:64px;transform:translateX(-50%);z-index:25;background:rgba(58,40,130,.94);border:3px solid #FFD36A;border-radius:24px;padding:8px 14px 10px;color:#fff;text-align:center;font-size:18px}.bdpi b{font-weight:400}.bdpi>div{display:flex;gap:10px;margin-top:4px;align-items:center}.bdpi button{width:72px;border:0;background:none;padding:0;border-radius:14px;cursor:pointer}.bdpi button svg{width:100%;display:block}.bdpi button.sel{box-shadow:0 0 0 4px #FFE27A,0 0 14px #FFE27A}.bdpi .bdpx{width:46px;height:46px;background:rgba(255,255,255,.18);border-radius:50%}.liv31{position:relative}
@media (max-width:600px){.bdpn{flex-direction:column;gap:8px;padding-bottom:10px}.bdws{gap:5px;padding:5px 6px}.bdw{width:51px;border-radius:16px;border-width:2.5px}.bdtip{font-size:16px;border-radius:22px;padding-left:14px}.bdky{width:min(52px,14vw)}.bdks{gap:2px}.bd33ct b{font-size:19px}.bd33ct small{font-size:14px}.bd33card{gap:8px;padding-right:8px}.bd33cp{flex-basis:56%}.bdbg1{font-size:15px;top:56px}.bdcv{gap:10px}.bdcard h2{font-size:22px}.bdem{display:grid;grid-template-columns:1fr 1fr}}
@media (max-height:500px){.bdwrap{flex-direction:row;gap:4px}.bdsc{margin-right:0}.bdpn{flex:0 0 184px;flex-direction:column;gap:8px;padding:0 8px 6px 2px;min-height:0}.bdws{display:grid;grid-template-columns:repeat(3,50px);gap:5px;padding:5px}.bdw{width:50px;border-radius:15px;border-width:2.5px}.bdbt{flex-direction:column;gap:7px}.bdgo{font-size:18px!important;padding:9px 14px!important;min-height:46px}.bdmy{min-height:44px}.bdky{width:50px}.bdbb{width:44px;bottom:88%}.bdtip{font-size:15px;padding-left:12px;top:5px}
 .bd33mc{position:relative;padding-top:8px!important}.bd33mc .ch5mh{min-height:56px}.bd33card{position:absolute;right:16px;top:8px;width:min(64%,430px);height:56px;margin:0;padding:3px 10px 3px 4px;box-shadow:0 3px 0 #D8A640}.bd33cp{flex:0 0 150px}.bd33ct b{font-size:20px}.bd33ct small{display:none}.bd33mc .og30sl{display:none}.bd33mc .og30songs{margin:2px 0}.bd33mc .og30songs .og30sp{height:46px!important}.bdcard{padding:8px 16px}.bdcard h2{margin:0;font-size:20px}.bdcv{grid-template-columns:repeat(6,1fr);gap:8px;margin:8px 0}.bdcv button{width:92px}.bdcv.three button{width:112px}.bdenb{margin:0 0 4px}.bdenb i{width:36px;height:36px}.bdeb{margin:2px 0}.bdem i{width:72px;height:72px}.bdec{width:70px}}
.bd33.calm :is(.bdshow i,.bdm.on .bdbb svg,.bdguest,.bdguest span,.bdguest i,.bdhand svg,.bdtip,.bdbub,.bdky.hit svg){animation:none!important}.bd33.calm .bdguest .b{opacity:0}.bd33.calm .bdshoot{animation:none;left:36%}.bd33.calm .bdcu{transition-duration:.1s}
@media (prefers-reduced-motion:reduce){.bd33 :is(.bdshow i,.bdbb svg,.bdguest span,.bdhand svg){animation:none!important}}`;document.head.appendChild(css);
}catch(e){console.log('n33d_band',e)}}).toString()+')()')})();
