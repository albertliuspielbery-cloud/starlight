/* ================= 3.1 手作小工坊 5 件新作品（n31c4_craft.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 用大寶石換（各 3 顆，BIG31.SHOP mk31_…）：紙盒小吉他、紙盤鈴鼓（第十一季藝術節）、紙扇子、摺紙小青蛙、毛根小花（舊內容）。
 * 玩法照手作小工坊（m9zj）：選色紙 → 剪（手指沿虛線描）→ 塗顏色 → 貼貼紙 → 黏起來 → 完成 → 放進房間。資料格式照 n25e／n26e 加作品的寫法：
 *   CR[k]={n,gift,piece,cut,anim,org,vb,stand|hang,sheet,over(u,c),parts}，掛到 __H23.art.CR、__H23ORD、__H23T（n_／d_／r_ 台詞）。
 *   gift 寫 'mk31_…'：G22.has 遇到 mk31_ 看 BIG31.has（n31c2_shop.js）。還沒換到的，在選單最後面多一張「大寶石 ×3」的卡，點了走 BIG31.buy。
 * 「不用刀、不用火，要剪要切請大人」：這 5 件按「開始做！」先說一句「剪刀尖尖的，要剪的時候，請大人陪著你喔！」再開始。
 * 圖：程式畫的 SVG，沒有黑描邊、漸層 id 唯一；動畫只用作品原本的搖晃（角色不放大縮小）。台詞 MG31_（lines/MG31_games.tsv）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s11data||{};const MG=X.MG31||{};
const n1=v=>Math.round(v*10)/10;
const B=()=>window.BIG31;
const enc=v=>{v=Math.max(0,Math.min(1295,Math.round(v)));return (v<36?'0':'')+v.toString(36)};
const SK=(c,b,pts)=>[c,b,pts.map(q=>enc(q[0])+enc(q[1])).join('')];
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
/* ---------- 形狀（200×200 畫紙座標） ---------- */
const GUITAR='M100 60 C122 60 132 72 130 88 C129 98 122 104 126 112 C150 118 152 178 100 182 C48 178 50 118 74 112 C78 104 71 98 70 88 C68 72 78 60 100 60Z';
const PLATE='M30 100 A70 70 0 1 0 170 100 A70 70 0 1 0 30 100Z';
const FAN='M100 172 L19 121 A96 96 0 0 1 181 121 Z';
const FROG='M64 92 Q60 58 82 54 Q98 52 100 68 Q102 52 118 54 Q140 58 136 92 L164 146 Q170 160 156 160 L120 154 L100 168 L80 154 L44 160 Q30 160 36 146 Z';
const FLOWER=(()=>{const cx=100,cy=86,P=(r,a)=>{const t=a*Math.PI/180;return [n1(cx+r*Math.cos(t)),n1(cy+r*Math.sin(t))]};let d='';
 for(let i=0;i<5;i++){const a=-90+72*i;const v0=P(22,a-36),c1=P(66,a-32),c2=P(66,a+32),v1=P(22,a+36);if(!i)d+=`M${v0[0]} ${v0[1]}`;d+=` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${v1[0]} ${v1[1]}`}return d+'Z'})();
const FANA=[-148,-133.5,-119,-104.5,-90,-75.5,-61,-46.5,-32];
const NEWCR={
 guitar31:{n:'紙盒小吉他',gift:'mk31_guitar',piece:GUITAR,cut:[GUITAR.replace(/Z$/,'')],sheet:[46,56,108,130],anim:'twk',org:[100,182],vb:[44,0,112,188],stand:1,
  over:(u,c)=>`<circle cx="100" cy="132" r="20" fill="none" stroke="${c[1]}" stroke-width="5"/><circle cx="100" cy="132" r="16" fill="#6A4A3A" opacity=".9"/><circle cx="95" cy="127" r="4" fill="#FFFFFF" opacity=".25"/>
   <rect x="80" y="160" width="40" height="8" rx="3" fill="#A8744A"/><path d="M76 74 Q86 66 98 66" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`,
  parts:{neck:{at:[100,34],z:'back',box:[84,0,32,72],d:u=>`<defs>${lg(u+'nk','#D8A06A','#A8744A',1,0)}</defs><rect x="91" y="16" width="18" height="56" rx="4" fill="url(#${u}nk)"/>${[28,40,52].map(y=>`<rect x="91" y="${y}" width="18" height="2.4" fill="#F2D2A8"/>`).join('')}<rect x="86" y="2" width="28" height="18" rx="6" fill="#8A5A3A"/>${[[84,7],[84,15],[116,7],[116,15]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#FFD24D"/>`).join('')}`},
   strings:{at:[100,96],z:'front',box:[86,12,28,160],d:u=>[[94,'#FF8FB8'],[98,'#FFD24D'],[102,'#7FD8A8'],[106,'#7FC8FF']].map(([x,c])=>`<path d="M${x} 14 V164" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`).join('')}}},
 tambo31:{n:'紙盤鈴鼓',gift:'mk31_tambo',piece:PLATE,cut:[PLATE.replace(/Z$/,'')],sheet:[26,26,148,148],anim:'twk',org:[100,100],vb:[18,16,164,184],stand:1,
  over:(u,c)=>`<circle cx="100" cy="100" r="56" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".5"/><circle cx="100" cy="100" r="64" fill="none" stroke="${c[1]}" stroke-width="5" opacity=".55"/>`
   +Array.from({length:24},(_,i)=>{const a=i*15*Math.PI/180;return `<path d="M${n1(100+60*Math.cos(a))} ${n1(100+60*Math.sin(a))} L${n1(100+69*Math.cos(a))} ${n1(100+69*Math.sin(a))}" stroke="#FFFFFF" stroke-width="2" opacity=".45"/>`}).join(''),
  parts:{ribbon:{at:[100,180],z:'back',box:[56,150,88,50],d:u=>[[74,'#FF8FB8',-1],[100,'#FFD24D',1],[126,'#7FC8FF',-1]].map(([x,c,s])=>`<path d="M${x} 160 Q${x+10*s} 172 ${x} 184 Q${x-8*s} 192 ${x+2*s} 198" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')},
   bells:{at:[100,100],z:'front',box:[24,24,152,152],d:u=>`<defs>${rg(u+'bl','#FFF3B0','#E8B030')}</defs>`+[0,60,120,180,240,300].map(a=>{const t=(a-90)*Math.PI/180,x=n1(100+70*Math.cos(t)),y=n1(100+70*Math.sin(t));return `<circle cx="${x}" cy="${y}" r="9" fill="url(#${u}bl)"/><path d="M${x-4} ${y+2} H${x+4}" stroke="#A8782A" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="${y+4}" r="1.6" fill="#A8782A"/><circle cx="${n1(x-3)}" cy="${n1(y-3)}" r="2.2" fill="#FFFFFF" opacity=".8"/>`}).join('')}}},
 fan31:{n:'紙扇子',gift:'mk31_fan',piece:FAN,cut:['M100 172 L19 121 A96 96 0 0 1 181 121 L100 172'],sheet:[16,70,168,106],anim:'flut',org:[100,172],vb:[12,68,176,132],stand:1,
  over:(u,c)=>FANA.slice(0,-1).map((a,i)=>{const t1=a*Math.PI/180,t2=FANA[i+1]*Math.PI/180;return i%2?'':`<path d="M100 172 L${n1(100+96*Math.cos(t1))} ${n1(172+96*Math.sin(t1))} A96 96 0 0 1 ${n1(100+96*Math.cos(t2))} ${n1(172+96*Math.sin(t2))}Z" fill="#FFFFFF" opacity=".16"/>`}).join('')
   +FANA.map(a=>{const t=a*Math.PI/180;return `<path d="M100 172 L${n1(100+96*Math.cos(t))} ${n1(172+96*Math.sin(t))}" stroke="${c[1]}" stroke-width="2" opacity=".6"/>`}).join('')
   +`<path d="M27 118 A88 88 0 0 1 173 118" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".5"/>`,
  parts:{handle:{at:[100,184],z:'front',box:[84,160,32,40],d:u=>`<path d="M100 170 L93 198 M100 170 L107 198" stroke="#C8955E" stroke-width="6" stroke-linecap="round"/><path d="M98 174 L94 194" stroke="#F2D2A8" stroke-width="1.6" stroke-linecap="round"/><circle cx="100" cy="171" r="6.4" fill="#FFD24D"/><circle cx="98" cy="169" r="2" fill="#FFFFFF" opacity=".8"/>`},
   tassel:{at:[116,186],z:'back',box:[100,168,34,32],d:u=>`<path d="M100 172 Q112 176 118 182" stroke="#FF6F9E" stroke-width="2.4" fill="none"/><circle cx="119" cy="183" r="3.4" fill="#FF6F9E"/>${[-3,0,3].map(x=>`<path d="M${119+x} 186 V198" stroke="#FF8FB8" stroke-width="2.4" stroke-linecap="round"/>`).join('')}`}}},
 frog31:{n:'摺紙小青蛙',gift:'mk31_frog',piece:FROG,cut:[FROG.replace(/Z$/,'')],sheet:[30,48,140,124],anim:'twk',org:[100,170],vb:[16,42,168,148],stand:1,
  over:(u,c)=>`<path d="M100 68 V168 M64 92 L100 132 L136 92 M80 154 L100 132 L120 154" stroke="#FFFFFF" stroke-width="2.4" opacity=".45" fill="none" stroke-linejoin="round"/><path d="M64 92 L100 132 L136 92 L100 68Z" fill="${c[1]}" opacity=".25"/>
   <circle cx="81" cy="72" r="10" fill="#FFFFFF"/><circle cx="119" cy="72" r="10" fill="#FFFFFF"/><circle cx="83" cy="73" r="5.4" fill="#2A2A3A"/><circle cx="117" cy="73" r="5.4" fill="#2A2A3A"/><circle cx="85" cy="71" r="1.8" fill="#FFFFFF"/><circle cx="119" cy="71" r="1.8" fill="#FFFFFF"/>
   <ellipse cx="72" cy="98" rx="7" ry="4" fill="#FF8FB0" opacity=".6"/><ellipse cx="128" cy="98" rx="7" ry="4" fill="#FF8FB0" opacity=".6"/><path d="M90 102 Q100 110 110 102" stroke="#C8586A" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  parts:{lily:{at:[100,180],z:'back',box:[24,164,152,32],d:u=>`<defs>${lg(u+'ly','#9FE08A','#4CB86A')}</defs><path d="M100 178 L132 170 Q176 172 174 182 Q170 194 100 194 Q28 194 26 182 Q24 170 68 170Z" fill="url(#${u}ly)"/><path d="M100 180 L60 186 M100 180 L140 186 M100 180 L100 192" stroke="#3E9A4A" stroke-width="1.6" opacity=".6"/>`},
   legs:{at:[100,166],z:'back',box:[16,148,168,36],d:u=>`<path d="M48 156 L18 176 Q16 180 22 180 L60 170Z" fill="#5FB86A"/><path d="M152 156 L182 176 Q184 180 178 180 L140 170Z" fill="#5FB86A"/><path d="M24 176 L52 166" stroke="#FFFFFF" stroke-width="1.6" opacity=".45"/><path d="M176 176 L148 166" stroke="#FFFFFF" stroke-width="1.6" opacity=".45"/>`}}},
 flower31:{n:'毛根小花',gift:'mk31_flower',piece:FLOWER,cut:[FLOWER.replace(/Z$/,'')],sheet:[34,22,132,130],anim:'sway',org:[100,198],vb:[30,18,140,182],stand:1,
  over:(u,c)=>[0,1,2,3,4].map(i=>{const a=(-90+72*i)*Math.PI/180;return `<path d="M${n1(100+24*Math.cos(a))} ${n1(86+24*Math.sin(a))} L${n1(100+48*Math.cos(a))} ${n1(86+48*Math.sin(a))}" stroke="#FFFFFF" stroke-width="3" opacity=".45" stroke-linecap="round"/>`}).join('')+`<circle cx="100" cy="86" r="24" fill="${c[1]}" opacity=".35"/>`,
  parts:{stem:{at:[96,150],z:'back',box:[62,100,52,100],d:u=>`<path d="M100 104 Q92 150 100 198" stroke="#5FB86A" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M100 104 Q92 150 100 198" stroke="#9FE08A" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="1.5 3.5"/>
    <path d="M97 160 Q74 150 68 164 Q76 176 97 166" stroke="#5FB86A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M97 160 Q74 150 68 164 Q76 176 97 166" stroke="#9FE08A" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="1.5 3.5"/>`},
   center:{at:[100,86],z:'front',box:[80,66,40,40],d:u=>`<defs>${rg(u+'pm','#FFF3A0','#FFB830')}</defs><circle cx="100" cy="86" r="16" fill="url(#${u}pm)"/>${Array.from({length:14},(_,i)=>{const a=i*Math.PI/7;return `<circle cx="${n1(100+13*Math.cos(a))}" cy="${n1(86+13*Math.sin(a))}" r="3.4" fill="#FFD24D"/>`}).join('')}<circle cx="95" cy="81" r="4" fill="#FFFFFF" opacity=".6"/>`}}}
};
const NEWSAMPLE={
 guitar31:{k:'guitar31',c:2,s:[SK(0,2,[[80,90],[120,90],[70,150],[130,150]]),SK(7,0,[[84,112],[92,106],[100,112],[108,106],[116,112]])],t:[[0,76,166],[1,124,166]]},
 tambo31:{k:'tambo31',c:5,s:[SK(2,1,[[70,70],[85,85],[70,100],[85,115],[70,130]]),SK(6,1,[[130,70],[115,85],[130,100],[115,115],[130,130]])],t:[[0,100,100],[3,100,64],[3,100,136]]},
 fan31:{k:'fan31',c:0,s:[SK(7,2,[[40,126],[60,104],[84,92],[116,92],[140,104],[160,126]])],t:[[2,70,124],[2,130,124],[1,100,108]]},
 frog31:{k:'frog31',c:4,s:[SK(3,2,[[70,130],[90,140],[110,140],[130,130]])],t:[[4,100,146]]},
 flower31:{k:'flower31',c:0,s:[SK(7,0,[[100,44],[60,74],[140,74],[76,122],[124,122]])],t:[]}};
const SHOPK={mk31_guitar:'guitar31',mk31_tambo:'tambo31',mk31_fan:'fan31',mk31_frog:'frog31',mk31_flower:'flower31'};
const T={};Object.keys(NEWCR).forEach(k=>['n','d','r'].forEach(p=>{const t=MG[`MG31_${p}_${k}`];if(t)T[`${p}_${k}`]=t}));
function install(){try{const H=window.__H23&&__H23.art;if(!H||!H.CR)return false;
 Object.keys(NEWCR).forEach(k=>{if(!H.CR[k])H.CR[k]=NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=NEWSAMPLE[k]});
 const O=window.__H23ORD;if(Array.isArray(O))Object.keys(NEWCR).forEach(k=>{if(!O.includes(k))O.push(k)});
 const TT=window.__H23T;if(TT&&typeof TT==='object')Object.keys(T).forEach(k=>{if(!TT[k])TT[k]=T[k]});
 return Array.isArray(O)}catch(e){console.log('mk31 install',e);return false}}
const OK=install();
// 作品圖（兌換、選單）：跟 n26e 的 craftArt 一樣，用 __H23.workSVG 畫示範作品
function art(k,size){const sz=size?` width="${size}" height="${size}"`:'';let inner='';
 try{const H=window.__H23;const w=NEWSAMPLE[k],c=NEWCR[k];if(H&&H.workSVG&&w){const vb=c.vb,s=Math.min(56/vb[2],56/vb[3]),ww=n1(vb[2]*s),hh=n1(vb[3]*s);
   inner=H.workSVG(w,{vx:vb[0],vy:vb[1]}).replace(/^<svg viewBox="0 0 200 200"[^>]*>/,`<svg x="${n1(32-ww/2)}" y="${n1(58-hh)}" width="${ww}" height="${hh}" viewBox="${vb.join(' ')}" overflow="visible">`)}}catch(e){}
 if(!inner)inner=`<circle cx="32" cy="32" r="20" fill="#FFE27A"/>`;
 return `<svg viewBox="0 0 64 64"${sz} aria-hidden="true"><ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/>${inner}</svg>`}
/* ---------- 選單：還沒換到的放最後（大寶石 ×3）；換到的拿掉「禮物」小字；這 5 件開始前先說剪刀安全 ---------- */
let saidSafe=0;
function menu(){const opts=document.getElementById('cr23opts');if(!opts||!B())return;
 opts.querySelectorAll('.cr23opt').forEach(b=>{if(NEWCR[b.dataset.k]){const s=b.querySelector('.cr23new:not(.fresh)');if(s)s.remove()}});
 opts.querySelectorAll('.mk31lock').forEach(b=>b.remove());
 Object.keys(SHOPK).forEach(id=>{const k=SHOPK[id];if(B().has(id))return;const it=B().SHOP[id];const cost=it?it.cost:3;
  opts.insertAdjacentHTML('beforeend',`<button class="cr23opt mk31lock" type="button" data-big="${id}"><span class="cr23oi">${(()=>{try{return window.__H23.workSVG(NEWSAMPLE[k])}catch(e){return art(k)}})()}</span><b>${NEWCR[k].n}</b><small class="mk31big"><i>${B().art()}</i>×${cost}</small></button>`)});
 opts.querySelectorAll('.mk31lock').forEach(b=>b.onclick=e=>{e.stopPropagation();try{sfx('pop');hush()}catch(_){}B().buy(b.dataset.big,{onDone:()=>{if(S.screen==='craft23'){try{if(B().has(b.dataset.big))V2.cr23last=SHOPK[b.dataset.big];SCREENS.craft23()}catch(_){}}}})})}
if(typeof SCREENS.craft23==='function'&&!SCREENS.craft23.__mk31){const _c=SCREENS.craft23;SCREENS.craft23=function(){install();const r=_c.apply(this,arguments);try{menu();hookGo()}catch(e){console.log('mk31 menu',e)}return r};SCREENS.craft23.__mk31=1}
function hookGo(){const root=document.querySelector('#screen .cr23');if(!root||root.__mk31)return;root.__mk31=1;
 root.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('#cr23go');if(!g)return;if(g.__pass){g.__pass=0;return}
  const sel=document.querySelector('#cr23opts .cr23opt.sel');const k=sel&&sel.dataset.k;if(!k||!NEWCR[k])return;
  e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();try{sfx('pop');hush()}catch(_){}
  const tip=document.getElementById('cr23tip');const fin=()=>{if(!g.isConnected)return;g.__pass=1;g.click()};
  let done=false;const once=()=>{if(done)return;done=true;fin()};
  try{Promise.resolve(say([MG.MG31_k_safe])).then(()=>setTimeout(once,250)).catch(once)}catch(_){once()}setTimeout(once,saidSafe++?2600:4200)},true)}
window.__CRAFT31={NEWCR,NEWSAMPLE,art,install,SHOPK,shopArt:id=>{const k=SHOPK[id];return k?art(k).replace('viewBox="0 0 64 64"','viewBox="0 0 64 64" width="100%" height="100%"'):''}};
const css=document.createElement('style');css.id='n31c4-css';css.textContent=`
.cr23opt.mk31lock .cr23oi{filter:saturate(.45);opacity:.7}
.mk31big{display:inline-flex;align-items:center;gap:2px;font:700 15px var(--latin);color:#8A3A6A;background:#FFF0F6;border-radius:10px;padding:0 6px}.mk31big i{display:inline-block;width:18px;height:18px}.mk31big i svg{width:100%;height:100%}`;document.head.appendChild(css);
}catch(e){console.log('n31c4',e);window.__mk31err=String(e&&e.stack||e)}}).toString()+')()')})();
