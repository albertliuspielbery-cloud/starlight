/* ================= 3.1 小遊戲調整（n31d1_minigames.js）—— 2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 家長 12/15 定案（contract2 第 6 點）。改別人的程式的那幾項在 patches/9zzc_a31.py（window.__ev 外層換字）：
 *   雨林盪藤蔓 10 根→6 根、點對馬上盪；王子舞會 8 題→6 題；挖化石刷 3～4 下就露出、「數一數」只在中等以上；火箭飛行 60 秒→42 秒；
 *   世界大拼圖簡單級每次換一組大洲；小小農場 1 盆→3 盆。
 * 這個檔：
 *   1. FRUIT31：雨林摘的水果帶回客廳水果盤（window.FRUIT31.list()／add(k,n)／icon(k)；客廳的盤子由 B31 畫，沒有客廳時只存著）。
 *   2. 挖到的恐龍變成塗色本一頁（「動物朋友」分類；挖到那一種才出現）：恐龍外形取自挖化石的 __P23.DINO，自動縮進 200×200 的畫紙。
 *   3. 地球儀：護照蓋過章的國家插一面小國旗（國旗圖用 n26g 的 __g26flag；台灣照地球儀原本的規定用星星，不插旗）。
 *   4. 世界大拼圖簡單級的大洲組（window.__pz31set）、小小農場第三盆的位置。
 * 台詞 MG31_（lines/MG31_games.tsv）。動畫只用移動、淡入；減少動態、lite 都不動。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s11data||{};const MG=X.MG31||{};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
let gK=0;const gid=()=>'m31g'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
const n1=v=>Math.round(v*10)/10;

/* ---------- 1. 雨林的水果 → 客廳水果盤 ---------- */
const FR={banana:'香蕉',mango:'芒果',papaya:'木瓜',starfruit:'楊桃'};
const FRUIT31=window.FRUIT31={MAX:8,NAME:FR,
 _d(){let f=V2.fruit31;if(!f||typeof f!=='object'){f=V2.fruit31={b:{}}}if(!f.b)f.b={};return f},
 list(){const b=this._d().b;return Object.keys(b).filter(k=>b[k]>0).map(k=>({k,n:b[k],name:FR[k]||k}))},
 count(){return this.list().reduce((t,x)=>t+x.n,0)},
 add(k,n){const d=this._d();n=Math.max(1,n|0);d.b[k]=(d.b[k]||0)+n;let over=this.count()-this.MAX;
  // 盤子放不下：最先放的先吃掉（每種至少留 1 個）
  while(over>0){const ks=Object.keys(d.b).filter(x=>d.b[x]>1).sort((a,b)=>d.b[b]-d.b[a]);if(!ks.length)break;d.b[ks[0]]--;over--}
  d.t=Date.now();try{save2()}catch(e){}try{window.dispatchEvent(new CustomEvent('fruit31',{detail:{k,n}}))}catch(e){}return d.b[k]},
 icon(k,size){const g=gid(),sz=size?` width="${size}" height="${size}"`:'';const W=s=>`<svg viewBox="0 0 64 64"${sz} aria-hidden="true"><defs>${s[0]}</defs>${s[1]}</svg>`;
  const rg=(a,b)=>`<radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  if(k==='banana')return W([rg('#FFF3A0','#F2C230'),`${[0,1,2].map(i=>`<path d="M${14+i*4} ${24-i*3} Q${22+i*3} ${52-i*2} ${52-i*2} ${44-i*3} Q${32+i*2} ${40-i*3} ${22+i*3} ${16-i*3}Z" fill="url(#${g})"/>`).join('')}<path d="M20 16 L24 10 L30 12" stroke="#8A6A3A" stroke-width="3" fill="none" stroke-linecap="round"/>`]);
  if(k==='mango')return W([rg('#FFE08A','#F28A3A'),`<path d="M14 36 Q12 16 34 14 Q54 14 54 34 Q54 54 32 54 Q16 52 14 36Z" fill="url(#${g})"/><path d="M34 14 Q36 6 44 6" stroke="#5FA84A" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="10" rx="7" ry="3.4" fill="#7FC86A" transform="rotate(-20 44 10)"/><ellipse cx="24" cy="26" rx="5" ry="3" fill="#fff" opacity=".5"/>`]);
  if(k==='papaya')return W([rg('#FFC870','#F08A3A'),`<path d="M32 8 Q48 12 50 34 Q52 56 32 56 Q12 56 14 34 Q16 12 32 8Z" fill="url(#${g})"/><path d="M32 8 V4" stroke="#5FA84A" stroke-width="3" stroke-linecap="round"/><ellipse cx="24" cy="24" rx="4" ry="7" fill="#fff" opacity=".4"/>`]);
  return W([rg('#FFF3A0','#F2C840'),`<path d="M32 8 L38 26 L56 28 L42 40 L46 58 L32 48 L18 58 L22 40 L8 28 L26 26Z" fill="url(#${g})" stroke="#F2C840" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="34" r="3" fill="#E8B030"/>`])}};
// 盪藤蔓玩完（patches/9zzc 在 n29b 的 finish 加了 window.__vine31done）：香蕉＋一樣雨林水果，帶回客廳
window.__vine31done=function(G){try{if(!G)return;const n=Math.max(1,Math.round((+G.n||6)/2));FRUIT31.add('banana',n);const ex=['mango','papaya','starfruit'][Math.floor(Math.random()*3)];FRUIT31.add(ex,1);
 setTimeout(()=>{if(S.screen!=='vine6')return;try{toast(MG.MG31_v_fruit||'')}catch(e){}try{say([MG.MG31_v_fruit])}catch(e){}},RM()?1500:5200)}catch(e){console.log('vine31 fruit',e)}};

/* ---------- 2. 挖到的恐龍 → 塗色本一頁 ---------- */
const DN31={brachio:'腕龍',trex:'暴龍',trike:'三角龍',para:'副櫛龍',anky:'甲龍',plesio:'蛇頸龍',ptero:'翼龍',ammo:'菊石',stego:'劍龍',spino:'棘龍',pachy:'厚頭龍',eggs:'恐龍蛋'};
const INK='#3A2A5C';
// 只吃絕對座標的 M L Q C S T H V A Z（挖化石的外形都是這幾種）
function xform(d,s,tx,ty){const tk=String(d).match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g)||[];let out=[],i=0,cmd='';
 const num=()=>+tk[i++];
 while(i<tk.length){if(/[A-Za-z]/.test(tk[i])){cmd=tk[i++];out.push(cmd);if(cmd==='Z'||cmd==='z')continue}
  if(cmd==='H'){out.push(n1(num()*s+tx))}else if(cmd==='V'){out.push(n1(num()*s+ty))}
  else if(cmd==='A'){const rx=num(),ry=num(),rot=num(),laf=num(),sf=num(),x=num(),y=num();out.push(`${n1(rx*s)} ${n1(ry*s)} ${rot} ${laf} ${sf} ${n1(x*s+tx)} ${n1(y*s+ty)}`)}
  else{const x=num(),y=num();out.push(n1(x*s+tx)+' '+n1(y*s+ty))}}
 return out.join(' ').replace(/ ([A-Za-z])/g,'$1').replace(/([A-Za-z]) /g,'$1')}
function dinoPage(k){const P23=window.__P23;const d=P23&&P23.DINO&&P23.DINO[k];if(!d)return null;
 const s=Math.min(176/600,104/340),w=600*s,h=340*s,tx=n1((200-w)/2),ty=n1(170-h);
 const sil=xform(d.sil,s,tx,ty);const eye=d.eye?[n1(d.eye[0]*s+tx),n1(d.eye[1]*s+ty)]:null;
 const C=(t,a)=>[t,a];
 const r=[C('rect','x="0" y="0" width="200" height="200"'),
  C('circle','cx="172" cy="28" r="15"'),
  C('ellipse','cx="46" cy="30" rx="24" ry="11"'),
  C('path','d="M0 128 Q36 96 74 118 Q110 86 150 112 Q178 98 200 108 V200 H0Z"'),
  C('path','d="M0 166 Q100 150 200 166 V200 H0Z"'),
  C('circle','cx="22" cy="168" r="13"'),
  C('path',`d="${sil}"`),
  C('ellipse','cx="180" cy="180" rx="12" ry="14"')];
 const deco=()=>(eye?`<circle cx="${eye[0]}" cy="${eye[1]}" r="3.4" fill="${INK}"/><circle cx="${n1(eye[0]+1.2)}" cy="${n1(eye[1]-1.2)}" r="1.2" fill="#FFFFFF"/>`:'')
  +`<path d="M174 174 l3 4 l3 -4 l3 4" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  +`<path d="M164 22 L160 16 M180 22 L184 16 M172 12 V6" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
 return {r,deco}}
const NOPE='__dino31_none';
const foundDino=k=>{try{const P=window.__P23;const fm=P&&P.st&&P.st().fm;return !!(fm&&fm[k])}catch(e){return false}};
const IDX31={};
function addDinoPages(){try{if(typeof PICS==='undefined'||!window.__P23)return;const ks=(window.__P23.DORD||Object.keys(DN31));
 ks.forEach(k=>{const id='dino31_'+k;if(PICS.some(x=>x&&x.dino31===id))return;const pg=dinoPage(k);if(!pg)return;
  const P={n:(DN31[k]||k),r:pg.r,deco43:pg.deco(),lw43:5,lv47:2,dino31:id,occ:1,cat47:'animal'};
  Object.defineProperty(P,'petKind',{enumerable:true,configurable:true,get(){return foundDino(k)?undefined:NOPE}});
  PICS.push(P);IDX31[id]=PICS.length-1})}catch(e){console.log('dino31 pages',e)}}
setTimeout(addDinoPages,0);
// 從別的地方直接打開：還沒挖到就回塗色本
try{if(typeof colorPic==='function'){const _cp=colorPic;colorPic=function(i){try{const P=PICS[i];if(P&&P.dino31&&!foundDino(P.dino31.replace('dino31_',''))){if(S.screen!=='coloring')go('coloring');return}}catch(e){}return _cp.apply(this,arguments)}}}catch(e){}
// 挖到新的恐龍：結束卡上多一句「塗色本多了一頁」（第一次挖到那一種才說）
addEventListener('click',e=>{try{if(S.screen!=='fossil26')return;const b=e.target.closest&&e.target.closest('#p23paint,#p23skip');if(!b)return;
 const k=(window.__P23&&__P23.st&&__P23.st().fl)||'';setTimeout(()=>{try{const P=window.__P23;const fm=P.st().fm||{};const k2=P.st().fl;const o=fm[k2];if(o&&o.n===1&&!(V2.dino31said||{})[k2]){V2.dino31said=Object.assign(V2.dino31said||{},{[k2]:1});try{save2()}catch(_){}
   setTimeout(()=>{try{toast(MG.MG31_f_col||'')}catch(_){}},400)}}catch(_){}},900)}catch(err){}},true);

/* ---------- 3. 地球儀：蓋過章的國家插小國旗（patches/9zzc 在 m8_globe 的 draw 最後呼叫 window.__gl31pins） ---------- */
const FLIMG={};
function flagImg(c){if(FLIMG[c])return FLIMG[c];let s='';try{s=typeof window.__g26flag==='function'?window.__g26flag(c):''}catch(e){}if(!s)return null;
 s=String(s);if(!/xmlns=/.test(s))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
 const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);FLIMG[c]=im;return im}
window.__gl31pins=function(ctx,projLL,MAP,VW){try{if(!window.PASS30||!MAP||!MAP.ctry)return;const L=PASS30.list().filter(c=>c!=='tw'&&MAP.ctry[c]);if(!L.length)return;
 const {cx,cy,R}=VW;const s=Math.max(7,Math.min(14,R*.04));ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.clip();
 L.forEach(c=>{const m=MAP.ctry[c];const p=projLL(m.c[0],m.c[1]);if(p.z<.18)return;const a=Math.min(1,(p.z-.18)*4);const im=flagImg(c);
  ctx.globalAlpha=a;const x=p.X,y=p.Y;
  ctx.fillStyle='rgba(40,20,60,.25)';ctx.beginPath();ctx.ellipse(x,y+1,s*.35,s*.14,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#8A5A3A';ctx.lineWidth=Math.max(1.4,s*.16);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-s*2.3);ctx.stroke();
  ctx.fillStyle='#FFD24D';ctx.beginPath();ctx.arc(x,y-s*2.3,s*.2,0,Math.PI*2);ctx.fill();
  const fw=s*1.7,fh=s*1.15,fx=x+s*.08,fy=y-s*2.25;
  ctx.fillStyle='#FFFFFF';ctx.fillRect(fx-1,fy-1,fw+2,fh+2);
  if(im&&im.complete&&im.naturalWidth)try{ctx.drawImage(im,fx,fy,fw,fh)}catch(e){}else{ctx.fillStyle='#FF8FB8';ctx.fillRect(fx,fy,fw,fh)}});
 ctx.restore()}catch(e){console.log('gl31 pins',e)}};
// 地球儀打開前先把國旗圖載入
try{if(typeof SCREENS.globe8==='function'){const _g=SCREENS.globe8;SCREENS.globe8=function(){try{if(window.PASS30)PASS30.list().forEach(flagImg)}catch(e){}return _g.apply(this,arguments)}}}catch(e){}

/* ---------- 4. 世界大拼圖簡單級：每次換一組（4 塊，輪流） ---------- */
const PZSETS=[['as','af','na','sa'],['eu','af','oc','an'],['na','sa','eu','oc'],['as','an','af','eu'],['sa','oc','as','na']];
window.__pz31set=function(){try{const i=(V2.pz31i|0)%PZSETS.length;V2.pz31i=i+1;try{save2()}catch(e){}return PZSETS[i].slice()}catch(e){return PZSETS[0].slice()}};

/* ---------- 樣式：農場三盆 ---------- */
const css=document.createElement('style');css.id='n31d1-css';css.textContent=`
.g22farm.g31f3 .fmpot{height:54%;left:34%}.g22farm.g31f3 #fmpot2{left:54%}.g22farm.g31f3 #fmpot3{left:74%}
.g22farm.g31f3 .fmcan{left:auto;right:3%;bottom:58%;width:min(12%,96px)}
.g22farm.g31f3 .fmsteps{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
@media (orientation:portrait){.g22farm.g31f3 .fmpot{height:36%;left:30%}.g22farm.g31f3 #fmpot2{left:55%}.g22farm.g31f3 #fmpot3{left:80%}.g22farm.g31f3 .fmcan{width:16%;right:2%;bottom:52%}}`;document.head.appendChild(css);
window.__mg31={dinoPage,addDinoPages,IDX31,PZSETS,xform};
}catch(e){console.log('n31d1',e);window.__mg31err=String(e&&e.stack||e)}}).toString()+')()')})();
