/* ================= 3.3 星光迷宮「自己畫迷宮」（n34d4_draw.js，D33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 一開始整片都是樹籬（礁石、冰牆、糖果牆、雲），手指一劃路就開出來（寵物在手指旁邊幫忙挖，每挖一格音高一點）；切到「補起來」就把路補回去。
 * 六個工具：畫路、補起來、小屋、朋友（最多 3）、寶物（最多 5）、鑰匙門（一道門一把鑰匙）。起點在一邊，用小屋那個工具可以拖。
 * 一直檢查走不走得到：接通了小屋亮燈、朋友揮手；沒接通按「我來走」輕輕提醒，用小點點指出差哪裡，再按一次寵物幫忙挖通，不擋她玩。
 * 換地方（五個地方都能用，不用先解鎖）、幫我想一個、復原、我來走、考爸爸媽媽。最多 6 張，自動存；存檔 V2.mz33.d＝6 個短字串（n34d1 的 enc，200 字以內，不存圖）。刪掉要按兩次。
 * 遊戲（走迷宮）在 n34d_maze.js；這個檔由 window.MZED34.gallery(A)／editor(A,第幾格) 打開，A 是那邊給的共用工具。台詞 MZ33_d_*。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||!window.MZGEN33||!window.MZDRAW33)return;
const GN=window.MZGEN33,DR=window.MZDRAW33;
/*MZ33DLINES*/
const CL={
MZ33_d_title:'我畫的迷宮',
MZ33_d_new:'挑一張空白的，自己畫一個迷宮吧！',
MZ33_d_path:'用手指畫一畫，畫一條路走到小屋！',
MZ33_d_wall:'手指滑過去，把路補起來！',
MZ33_d_house:'點一點，小屋要放在哪裡？',
MZ33_d_friend:'點一點路，請朋友在那裡等！',
MZ33_d_gem:'點一點路，把寶物藏在那裡！',
MZ33_d_key:'點一點路，放一道鑰匙門！',
MZ33_d_key2:'再點一格，把鑰匙搬到那裡！',
MZ33_d_first:'先畫路，才放得進去喔！',
MZ33_d_ok:'接通了，小屋的燈亮了！',
MZ33_d_not:'路還沒有接到小屋喔！',
MZ33_d_dig:'我來幫忙挖通！',
MZ33_d_keyfix:'鑰匙要放在門的前面，才拿得到喔！',
MZ33_d_place:'換一個地方看看吧！',
MZ33_d_auto:'想好了！你可以再改一改！',
MZ33_d_play:'走走看你畫的迷宮吧！',
MZ33_d_parent:'換你走走看！',
MZ33_d_parent2:'請爸爸媽媽來走你畫的迷宮！',
MZ33_d_done:'你找到路了！',
MZ33_d_mine:'你畫的迷宮真好玩！',
MZ33_d_del:'再按一次，就把這張擦掉囉！',
MZ33_d_gone:'擦乾淨了，可以畫新的囉！'
};
/*MZ33DEND*/
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];const wt=ms=>new Promise(r=>setTimeout(r,ms));const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));const pick=a=>a[Math.floor(Math.random()*a.length)];
const NP=6;const PNAME={forest:'星光森林',sea:'珊瑚海底',ice:'冰雪樂園',candy:'糖果王國',space:'星空雲朵'};
const slots=A=>{const o=A.st();if(!Array.isArray(o.d))o.d=[];while(o.d.length<NP)o.d.push('');o.d.length=NP;o.d=o.d.map(x=>typeof x==='string'&&x.length<=220?x:'');return o.d};
/* ---------- 圖示 ---------- */
const S1=(i,vb='0 0 100 100')=>`<svg viewBox="${vb}" aria-hidden="true">${i}</svg>`;const strip=s=>String(s||'').replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g,'');
const IC={
 path:()=>S1(`<rect x="6" y="6" width="88" height="88" rx="20" fill="#5FBE58"/><path d="M6 72 H34 V40 H66 V62 H94" stroke="#FFF1CC" stroke-width="22" fill="none" stroke-linejoin="round"/><path d="M12 72 H34 V40 H66 V62 H86" stroke="#E8C88A" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round" fill="none"/><g transform="translate(52 44) rotate(10)"><path d="M10 6 Q16 0 20 8 L24 24 Q38 22 42 32 L44 46 Q40 58 26 56 L12 46 Q4 38 10 36 L18 38Z" fill="#FFE0C4" stroke="#E8A878" stroke-width="2.4" stroke-linejoin="round"/></g>`),
 wall:(c1,c2,c3)=>S1(`<rect x="6" y="6" width="88" height="88" rx="20" fill="#FFF1CC"/><path d="M20 84 Q8 66 22 56 Q20 34 40 36 Q50 18 64 34 Q84 32 82 54 Q94 68 80 84Z" fill="${c1||'#3C9446'}"/><path d="M22 78 Q14 64 28 58 Q26 40 44 42 Q52 26 64 40 Q80 38 78 56 Q88 66 78 78Z" fill="${c2||'#66C169'}"/><circle cx="38" cy="58" r="5" fill="#FF9CC0"/><circle cx="62" cy="52" r="5" fill="#FFFFFF"/><circle cx="58" cy="70" r="5" fill="#FFE27A"/>`),
 undo:()=>S1(`<path d="M30 34 H60 Q82 34 82 56 Q82 78 60 78 H36" stroke="#7A5AD0" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M38 12 L14 34 L38 56Z" fill="#7A5AD0" stroke="#7A5AD0" stroke-width="6" stroke-linejoin="round"/>`),
 magic:()=>S1(`<path d="M22 84 L62 40" stroke="#8A5AD8" stroke-width="12" stroke-linecap="round"/><path d="M50 53 L62 40" stroke="#FFF" stroke-width="12" stroke-linecap="round"/><path d="M70 6 L77 24 L95 31 L77 38 L70 56 L63 38 L45 31 L63 24Z" fill="#FFC93A"/><circle cx="30" cy="26" r="6" fill="#FF8FB8"/><circle cx="84" cy="70" r="6" fill="#7FC8FF"/><circle cx="50" cy="12" r="4" fill="#8FD67E"/>`),
 plus:()=>S1(`<circle cx="50" cy="50" r="40" fill="#FFD86A"/><path d="M50 28 V72 M28 50 H72" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`),
 bin:()=>S1(`<path d="M24 34 H76 L70 86 Q69 92 62 92 H38 Q31 92 30 86Z" fill="#B8A6E8"/><rect x="16" y="22" width="68" height="12" rx="6" fill="#8A6AD0"/><rect x="40" y="12" width="20" height="12" rx="5" fill="#8A6AD0"/><path d="M42 46 V78 M58 46 V78" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`),
 play:()=>S1(`<circle cx="50" cy="52" r="44" fill="#F2A520"/><circle cx="50" cy="48" r="43" fill="#FFCB45"/><path d="M38 28 L72 48 L38 68Z" fill="#fff" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>`),
 // 爸爸媽媽：大人的比例，全身
 parents:()=>S1(`<ellipse cx="50" cy="95" rx="40" ry="4" fill="#3A2A5A" opacity=".16"/><g><path d="M24 66 V92 M36 66 V92" stroke="#4A5A9A" stroke-width="9" stroke-linecap="round"/><path d="M18 40 Q30 32 42 40 L41 70 H19Z" fill="#5FA8E8"/><path d="M19 42 L12 62 M41 42 L48 60" stroke="#5FA8E8" stroke-width="7" stroke-linecap="round"/><circle cx="12" cy="64" r="4" fill="#FFDCC0"/><circle cx="48" cy="62" r="4" fill="#FFDCC0"/><rect x="27" y="28" width="6" height="9" fill="#FFDCC0"/><circle cx="30" cy="21" r="11" fill="#FFE2C8"/><path d="M18.6 20 Q18 7 30 7 Q42 7 41.4 20 Q38 13 30 14 Q22 13 18.6 20Z" fill="#5A3A2A"/><circle cx="26" cy="22" r="1.5" fill="#3A2A3A"/><circle cx="34" cy="22" r="1.5" fill="#3A2A3A"/><path d="M27 26.4 Q30 29 33 26.4" stroke="#C85A5A" stroke-width="1.7" fill="none" stroke-linecap="round"/></g><g><path d="M64 78 V92 M74 78 V92" stroke="#FFDCC0" stroke-width="7" stroke-linecap="round"/><path d="M60 42 Q69 35 78 42 L86 80 H52Z" fill="#FF8FB0"/><path d="M61 44 L52 60 M77 44 L88 58" stroke="#FF8FB0" stroke-width="6" stroke-linecap="round"/><circle cx="51" cy="62" r="3.6" fill="#FFDCC0"/><circle cx="89" cy="60" r="3.6" fill="#FFDCC0"/><path d="M57 24 Q56 10 69 10 Q82 10 81 24 L82 40 Q76 44 74 34 H64 Q62 44 56 40Z" fill="#7A4A32"/><rect x="66" y="32" width="6" height="8" fill="#FFDCC0"/><circle cx="69" cy="25" r="10" fill="#FFE2C8"/><path d="M58.6 24 Q60 13 69 14 Q78 13 79.4 24 Q74 18 69 19 Q64 18 58.6 24Z" fill="#7A4A32"/><circle cx="65.4" cy="26" r="1.5" fill="#3A2A3A"/><circle cx="72.6" cy="26" r="1.5" fill="#3A2A3A"/><path d="M66 30 Q69 32.6 72 30" stroke="#C85A5A" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>`)};
// 換地方的圓圖：那個地方的小屋
const placeIc=(k)=>{const o=[DR.CUR.k,DR.CUR.t];DR.setTheme(k,0);let h='';let c='#BFE8A0';try{h=strip(DR.piece('house',true)[0]);const T=DR.TH();c=T&&T.color&&T.color.base||c}catch(e){}DR.setTheme(o[0],o[1]);return `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="${c}"/><circle cx="60" cy="60" r="58" fill="#fff" opacity=".18"/><g transform="translate(12 10) scale(.8)">${h}</g></svg>`};
/* ---------- 小縮圖（畫廊、結束卡） ---------- */
const TB=new Map();
async function thumb(str,px){const key=str+px;if(TB.has(key))return TB.get(key);const m=GN.dec(str);if(!m)return null;const d=1.5,cell=Math.max(16,Math.min(px/(m.cols+.9),px*.72/(m.rows+.9)));const w=(m.cols+.9)*cell,h=(m.rows+1.1)*cell;const c=document.createElement('canvas');c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.scale(d,d);const o=[DR.CUR.k,DR.CUR.t];DR.setTheme(m.place,0);const T=DR.TH();x.fillStyle=T&&T.color&&T.color.base||'#BFE8A0';x.fillRect(0,0,w,h);const ox=.45*cell,oy=.6*cell;const X=q=>ox+(q%m.cols+.5)*cell,Y=q=>oy+((q/m.cols|0)+.5)*cell;
 try{if(T){const b=T.bake({cols:m.cols,rows:m.rows,open:m.open},{cell,dpr:d,plain:1});x.drawImage(b,ox-b.__mz.pad,oy-b.__mz.pad,b.__mz.w,b.__mz.h)}else{x.save();DR.board(x,Object.assign({},m,{spring:[]}),{p:cell,ox,oy,w,h},1,{house:[0,0,0,0]});x.restore()}}catch(e){console.log('mz34 thumb',e)}
 const P=[['house',m.goal,1.5,true]].concat(m.gems.map(g=>['treasure',g,.7,DR.treasures()[0]]),m.door?[['key',m.keys[0],.9,m.sym.s,0]]:[]);const J=P.map(([n,q,s,...a])=>[DR.piece(n,...a)[0],q,s]);m.friends.forEach((q,i)=>{let s='';try{s=String((window.ART33&&ART33.friend&&/\d\d$/.test(m.fk[i])?ART33.friend(m.fk[i],{pose:'stand'}):roundBody(m.fk[i],'stand'))||'')}catch(e){}J.push([s,q,1])});DR.setTheme(o[0],o[1]);
 for(const [s,q,k] of J){const im=await DR.img(s,Math.round(cell*k*d*1.2),Math.round(cell*k*d*1.2));if(im)x.drawImage(im,X(q)-cell*k/2,Y(q)+cell*.36-cell*k,cell*k,cell*k)}
 x.fillStyle='#FFFFFF';x.beginPath();x.arc(X(m.start),Y(m.start),cell*.3,0,7);x.fill();x.fillStyle='#FF7FB0';x.beginPath();x.arc(X(m.start),Y(m.start),cell*.2,0,7);x.fill();
 if(TB.size>24)TB.clear();TB.set(key,c);return c}
const copyC=c=>{const q=document.createElement('canvas');q.width=c.width;q.height=c.height;q.getContext('2d').drawImage(c,0,0);return q};

/* ================= 1. 畫廊：六張 ================= */
function gallery(A){const live=A.begin();const D=slots(A),calm=A.RM(),U=window.MZMENU34;
 const ROT=[-2.2,1.6,-1.2,2.1,-1.7,1.3],PC1=['#FF9FB8','#FFD25A','#8FD0F8','#A4DE92','#C3AAF6','#FFAE88'];
 screen.innerHTML=`<div class="mz33 mzgal${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="mzback" type="button">回迷宮</button><h2 class="gtitle">${CL.MZ33_d_title}</h2><span class="phsp"></span></div><div class="mzpk"><div class="mzbgx"></div>${D.map((s,i)=>`<div class="mzgi${s?'':' em'}" data-i="${i}" style="--i:${i};--r:${ROT[i]}deg;--c:${PC1[i]}"><button type="button" class="mzgc" aria-label="${s?'打開這張迷宮':'拿一張白紙畫新的迷宮'}">${s?'<span class="th"></span>':`<svg class="dd" viewBox="0 0 100 70" aria-hidden="true"><path d="M12 52Q24 30 36 48T60 42" stroke="${PC1[i]}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/></svg>${U.crayon(i,'class="cy"')}`}</button><i class="pg a">${U.peg(PC1[i])}</i><i class="pg b">${U.peg(PC1[(i+2)%6])}</i>${s?`<button type="button" class="mzgx" aria-label="擦掉這張">${IC.bin()}</button>`:''}</div>`).join('')}<div class="mzhr"></div><div class="mzpt2"><span class="mzpet">${petSVG(A.petKind(),'')}</span></div></div></div>`;
 const root=$1('.mz33'),pk=$1('.mzpk'),bg=$1('.mzbgx'),hr=$1('.mzhr'),pt=$1('.mzpt2');$1('#mzback').onclick=()=>{A.snd('pop');A.menu()};let last='';
 const box=(e,x,y,w,h)=>{e.style.left=x.toFixed(1)+'px';e.style.top=y.toFixed(1)+'px';e.style.width=w.toFixed(1)+'px';e.style.height=h.toFixed(1)+'px'};
 function lay(){if(!live())return;const W=pk.clientWidth,H=pk.clientHeight;if(W<50||last===W+'x'+H)return;last=W+'x'+H;const p=W<H*1.05,low=!p&&H<370;root.classList.toggle('pt',p);root.classList.toggle('low',low);const cols=p?2:3,rows=p?3:2,fy=low?14:H*(p?.075:.085),fg=low?H*.12:clamp(H*(p?.15:.2),84,170),gy=H-fg;const rw=low?clamp(W*.2,112,170):0;const x0=W*(p?.05:.045),aw=W-2*x0-rw,ah=gy-fy-(low?2:H*.02),gw=aw/cols,gh=ah/rows;const pw=Math.min(gw*.88,(gh*.8)*(p?1.24:1.42)),ph=Math.min(gh*.82,pw*(p?1.1:.76));const ropes=[];for(let r=0;r<rows;r++){const y=fy+gh*r+gh*.1;ropes.push(Math.round(y));for(let c=0;c<cols;c++){const e=$1(`.mzgi[data-i="${r*cols+c}"]`,root);box(e,x0+gw*(c+.5)-pw/2,y+(low?2:4)+Math.sin((c+.5)/cols*Math.PI)*(low?3:7),pw,ph)}}
  const hh=low?Math.min(H*.42,rw*.95):Math.min(fg*1.12,p&&W<500?120:190),hy=H-8,hx=low?W-rw*.66:W*(p?.66:.5);const eas=!low;const o={fy:Math.round(fy),gy:Math.round(gy),ropes,easel:eas,ex:Math.round(W*(p?.18:.2)),ek:+(fg/120*(p?1.05:1.12)).toFixed(2),pots:low?[]:[[W*(p?.4:.31),H-9,p?1.1:1.5,'#FF9FB8'],[W*(p?.49:.355),H-5,p?.95:1.25,'#8FD0F8'],...(p?[]:[[W*.78,H-8,1.5,'#FFD25A'],[W*.825,H-5,1.2,'#A4DE92']])].map(q=>q.map(v=>typeof v==='number'?Math.round(v*100)/100:v))};
  box(hr,hx-hh*.36,hy-hh,hh*.72,hh);const q=hh*.5;box(pt,Math.min(hx+hh*(low?.24:.36),W-q-4),hy-q+4,q,q);U.wall(bg,W,H,o);
  hr.innerHTML='';const F=A.heroFrames(Math.round(hh));const a=A.Actor(hr,'',hh*A.HV[2]/172,hh*A.HV[3]/172,A.HFOOT,F);a.el.style.top='auto';a.el.style.bottom=(-hh*A.HV[3]/172*(1-A.HFOOT)).toFixed(1)+'px';a.el.style.marginLeft=(-hh*A.HV[2]/344).toFixed(1)+'px';F.ready.then(()=>{let i=0;const f=()=>{if(!live()||!a.el.isConnected)return;a.set(calm||i>7?'c1':i%2?'c1':'c2');if(i++<8&&!calm)setTimeout(f,240);else setTimeout(()=>a.set('idle'),700)};f()});
  (async()=>{for(let i=0;i<NP;i++){if(!D[i])continue;const c=await thumb(D[i],Math.round(pw));if(!live()||last!==W+'x'+H)return;const h=$1(`.mzgi[data-i="${i}"] .th`);if(h&&c){h.innerHTML='';h.appendChild(copyC(c))}await wt(0)}})()}
 lay();let rz=0;const ro=()=>{if(!live()){removeEventListener('resize',ro);return}clearTimeout(rz);rz=setTimeout(lay,180)};addEventListener('resize',ro);
 $a('.mzgi',root).forEach(b=>{const i=+b.dataset.i;$1('.mzgc',b).onclick=()=>{A.snd('pop');D[i]?sheet(i):editor(A,i)};const x=$1('.mzgx',b);if(x)x.onclick=()=>{if(!x.classList.contains('su')){$a('.mzgx.su',root).forEach(q=>q.classList.remove('su'));x.classList.add('su');A.sayL([CL.MZ33_d_del]);setTimeout(()=>x.classList.remove('su'),5000);return}if(x.dataset.ok)return;x.dataset.ok=1;D[i]='';A.sv();A.FX.pop();A.sayL([CL.MZ33_d_gone]);b.classList.add('go');setTimeout(()=>{if(live())gallery(A)},calm?60:420)}});
 function sheet(i){const ov=overlay(root,`<div class="card mzcard mzsh"><div class="mzbig"></div><div class="mz3"><button type="button" data-a="play">${IC.play()}<b>我來走</b></button><button type="button" data-a="parent">${IC.parents()}<b>考爸爸媽媽</b></button><button type="button" data-a="edit">${IC.path()}<b>改一改</b></button></div><button type="button" class="btn2 mzcl">好了</button></div>`);thumb(D[i],520).then(c=>{const h=$1('.mzbig',ov);if(h&&c)h.appendChild(copyC(c))});$1('.mzcl',ov).onclick=()=>{A.snd('pop');ov.remove()};let u=0;$a('.mz3 button',ov).forEach(b=>b.onclick=()=>{if(u)return;u=1;A.snd('pop');const k=b.dataset.a;if(k==='edit')editor(A,i);else start(A,i,D[i],k==='parent')})}
 A.sayL([CL.MZ33_d_new])}
/* 走自己畫的迷宮：走不到、鑰匙拿不到的先幫忙修好 */
function start(A,i,str,parent){const m=GN.dec(str);if(!m)return gallery(A);fix(m,true);A.play({m,slot:i,parent,line:parent?CL.MZ33_d_parent:CL.MZ33_d_play,done:parent?CL.MZ33_d_done:CL.MZ33_d_mine,again:p=>start(A,i,str,p),edit:()=>editor(A,i),back:()=>gallery(A),IC})}
/* 從起點挖到小屋：已經有的路不用挖，牆要挖；回傳要挖的 [a,b] */
function digPath(m){const n=m.cols*m.rows,D=new Int32Array(n).fill(1e9),P=new Int32Array(n).fill(-1),Q=[m.start];D[m.start]=0;for(let i=0;i<Q.length;i++){const c=Q[i];for(let d=0;d<4;d++){const x=GN.nb(m,c,d);if(x<0)continue;const w=D[c]+(m.open[c]&GN.BIT[d]?0:10)+.1;if(w<D[x]-1e-6){D[x]=w;P[x]=c;Q.push(x)}}if(Q.length>40000)break}const o=[];let c=m.goal;while(c!==m.start&&P[c]>=0){const a=P[c];if(!(m.open[a]&GN.BIT[GN.dirOf(m,a,c)]))o.unshift([a,c]);c=a}return o}
function fix(m,dig){const r={dug:0,key:0};if(m.door&&!(m.open[m.door[0]]&GN.BIT[GN.dirOf(m,m.door[0],m.door[1])])){m.door=null;m.keys=[];m.sym=null}let q=GN.mine(m);if(m.door&&!q.key){const D=GN.bfs(m,m.start,true).D;const u=new Set([m.start,m.goal,m.door[0],...m.friends,...m.gems]);const L=[];for(let c=0;c<D.length;c++)if(D[c]>0&&!u.has(c))L.push(c);if(L.length){m.keys=[L.sort((a,b)=>D[b]-D[a])[Math.floor(L.length*.2)]];r.key=1}else{m.door=null;m.keys=[];m.sym=null;r.key=1}q=GN.mine(m)}
 if(dig&&!GN.mine(m).ok){digPath(m).forEach(([a,b])=>GN.join(m,a,b));r.dug=1;if(m.door&&!GN.mine(m).key){m.door=null;m.keys=[];m.sym=null}}const z=GN.mine(m);const keep=m.friends.map(c=>z.D[c]>=0);m.friends=m.friends.filter((c,i)=>keep[i]);m.fk=m.fk.filter((c,i)=>keep[i]);m.gems=m.gems.filter(c=>z.D[c]>=0);return r}

/* ================= 2. 畫圖板 ================= */
const TL=[['path','畫路'],['wall','補起來'],['house','小屋'],['friend','朋友'],['gem','寶物'],['key','鑰匙門']];
function editor(A,slot){const live=A.begin();const D=slots(A),calm=A.RM(),FX=A.FX;
 screen.innerHTML=`<div class="mz33 mzed${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="mzback" type="button">回我畫的</button><h2 class="gtitle">自己畫迷宮</h2><span class="phsp"></span></div><div class="mzew"><div class="mzet">${TL.map(([k,n])=>`<button type="button" data-t="${k}" aria-label="${n}"></button>`).join('')}</div><div class="mzsc" id="mzsc"><canvas class="mzebg"></canvas><canvas class="mzemz"></canvas><div class="mzeo"></div><div class="mzefx"></div><div class="mztip" id="mztip" hidden><span></span><button type="button" class="speak mzsp" aria-label="再聽一次">${ICON.speaker('#2A2266')}</button></div><div class="mzhand" id="mzhand" hidden aria-hidden="true">${(()=>{try{return IST.handSVG}catch(e){return ''}})()}</div></div><div class="mzea"><button type="button" data-a="place" aria-label="換地方"></button><button type="button" data-a="auto" aria-label="幫我想一個">${IC.magic()}</button><button type="button" data-a="undo" aria-label="復原">${IC.undo()}</button><button type="button" data-a="parent" aria-label="考爸爸媽媽">${IC.parents()}</button><button type="button" data-a="play" aria-label="我來走">${IC.play()}</button></div></div></div>`;
 const root=$1('.mz33'),sc=$1('#mzsc'),bg=$1('.mzebg'),lay=$1('.mzeo'),fx=$1('.mzefx'),tipE=$1('#mztip'),hand=$1('#mzhand');let mz=$1('.mzemz');
 const Z={};const measure=()=>{const R=sc.getBoundingClientRect();Z.w=R.width;Z.h=R.height;Z.R=R};measure();const port=Z.w<Z.h*1.02;
 let m=GN.dec(D[slot]);if(m&&!!m.port!==port)m=GN.flip(m);
 if(!m){const big=Z.w>=640&&Z.h>=460;let c,r;if(port){c=6;r=8;while(r>6&&Z.w/(c+1)>Z.h/(r+1.5)*1.18)r--}else{r=big?6:5;c=big?9:10;while(c>7&&Z.w/(c+1)<44)c--}m=GN.blank({cols:c,rows:r,port:port?1:0,open:new Uint8Array(c*r),place:A.st().dp||'forest'});if(port){m.start=(r-1)*c+(c>>1);m.goal=c>>1}else{m.start=(r>>1)*c;m.goal=(r>>1)*c+c-1}}
 const E={m,tool:'path',undo:[],conn:null,note:0,A,Z};window.__MZED34=E;let T=null;const px=x=>Z.ox+x*Z.p,py=y=>Z.oy+y*Z.p,CX=c=>c%E.m.cols+.5,CY=c=>(c/E.m.cols|0)+.5;
 const tip=(k,ms)=>{const t=CL[k];E.tk=k;$1('span',tipE).textContent=t;tipE.hidden=false;tipE.classList.toggle('up',E.ly!=null&&E.ly>Z.h*.6);tipE.style.bottom=E.ly==null&&E.m.port?Math.round(Z.h-Z.oy-(E.m.rows-1.55)*Z.p)+'px':'';/* 直的還沒開始畫：字幕放高一點，不蓋到站在最下面的主角 */clearTimeout(E.tt);E.tt=setTimeout(()=>{if(live())tipE.hidden=true},ms||3800);return A.sayL([t])};$1('.mzsp',tipE).onclick=()=>{if(E.tk)A.sayL([CL[E.tk]])};
 function fit(){measure();const q=E.m;Z.p=Math.min(Z.w/(q.cols+.86),Z.h/(q.rows+1.35),112);Z.ox=(Z.w-q.cols*Z.p)/2;Z.oy=(Z.h-(q.rows+1.35)*Z.p)/2+.9*Z.p}
 /* 牆和路：整張畫一次，之後改哪裡只重畫那一小塊 */
 async function all(){DR.setTheme(E.m.place,0);T=DR.TH();fit();const d=Math.min(2,window.devicePixelRatio||1);bg.width=Z.w*d;bg.height=Z.h*d;bg.style.width=Z.w+'px';bg.style.height=Z.h+'px';const x=bg.getContext('2d');x.scale(d,d);x.fillStyle=T&&T.color&&T.color.base||'#BFE8A0';x.fillRect(0,0,Z.w,Z.h);const th=E.m.place;
  if(T)DR.img(T.bg(Math.round(Z.w),Math.round(Z.h),{x:Z.ox-Z.p*.4,y:Z.oy-Z.p*.4,w:(E.m.cols+.8)*Z.p,h:(E.m.rows+.9)*Z.p}),Math.round(Z.w*d),Math.round(Z.h*d)).then(im=>{if(im&&live()&&E.m.place===th)x.drawImage(im,0,0,Z.w,Z.h)});
  bake();objs();tools()}
 const MM=()=>({cols:E.m.cols,rows:E.m.rows,open:E.m.open});
 function bake(dirty){if(T){if(dirty&&mz.__mz)T.bake(MM(),{cell:Z.p,into:mz,dirty});else{const c=T.bake(MM(),{cell:Z.p});c.className='mzemz';mz.replaceWith(c);mz=c}mz.style.left=(Z.ox-mz.__mz.pad)+'px';mz.style.top=(Z.oy-mz.__mz.pad)+'px'}
  else{const d=Math.min(2,window.devicePixelRatio||1);mz.width=Z.w*d;mz.height=Z.h*d;mz.style.cssText=`left:0;top:0;width:${Z.w}px;height:${Z.h}px`;const x=mz.getContext('2d');x.setTransform(d,0,0,d,0,0);DR.board(x,E.m,{p:Z.p,ox:Z.ox,oy:Z.oy,w:Z.w,h:Z.h},1,{house:[0,0,0,0]})}}
 let dq=null,rq=0;const dirt=(...cs)=>{cs.forEach(c=>{const x=c%E.m.cols,y=c/E.m.cols|0;dq=dq?[Math.min(dq[0],x),Math.min(dq[1],y),Math.max(dq[2],x),Math.max(dq[3],y)]:[x,y,x,y]});if(!rq)rq=requestAnimationFrame(()=>{rq=0;const q=dq;dq=null;if(live()&&q)bake(q)})};
 /* 東西 */
 const put=(cls,P,x,y,z)=>{const w=P[1]*Z.p,h=P[2]*Z.p,e=document.createElement('div');e.className='mzit '+cls;e.style.cssText=`left:${(px(x)-w/2).toFixed(1)}px;top:${(py(y+P[3])-h).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;z-index:${Math.round(100+(z==null?y:z)*20)}`;e.innerHTML=`<span>${P[0]}</span>`;lay.appendChild(e);return e};
 const act=(F,c,sz,hero,k)=>{const a=hero?A.Actor(lay,'hero',sz*A.HV[2]/172,sz*A.HV[3]/172,A.HFOOT,F):A.Actor(lay,'fr',sz*1.12,sz*1.12,A.FFOOT,F);const s0=()=>a.set('idle');s0();F.ready.then(s0);a.put(px(CX(c)),py(CY(c)+.2));a.z(101+(CY(c)+.2)*20);a.k=k;return a};
 function objs(){DR.setTheme(E.m.place,0);lay.innerHTML='';const q=E.m,r=GN.mine(q);E.res=r;const hs=DR.piece('house',r.ok);E.house=put('mzhouse',[hs[0],1.6,1.6*hs[2]/hs[1],.43],CX(q.goal),CY(q.goal),CY(q.goal)+.1);
  const TR=DR.treasures();q.gems.forEach((c,i)=>put('mzgem'+(r.D[c]<0?' far':''),DR.piece('treasure',TR[i%3]),CX(c),CY(c),CY(c)-.1).style.setProperty('--d',(-i*.6)+'s'));
  if(q.door){const [a,b]=q.door;put('mzdoor',DR.piece('door',q.sym.s,false,(b===a+1||a===b+1)?'h':'v'),(CX(a)+CX(b))/2,(CY(a)+CY(b))/2,(CY(a)+CY(b))/2+.3);put('mzkey'+(r.key?'':' far'),DR.piece('key',q.sym.s,0),CX(q.keys[0]),CY(q.keys[0]),CY(q.keys[0])-.1)}
  E.fr=q.friends.map((c,i)=>{const sz=Z.p*.98*(A.FSZ[q.fk[i]]||1);const a=act(A.friendFrames(q.fk[i],Math.round(Z.p*(A.FSZ[q.fk[i]]||1))),c,sz,0,q.fk[i]);if(r.D[c]<0)a.el.classList.add('far');return a});
  E.hero=act(A.heroFrames(Math.round(Z.p*1.2)),q.start,Z.p*1.2,1);
  if(E.conn!==null&&E.conn!==r.ok&&r.ok){FX.home();E.house.classList.add('hop');cheer();tip('MZ33_d_ok',2600);spark(CX(q.goal),CY(q.goal)-.3,14)}E.conn=r.ok;$1('[data-a="play"]',root).classList.toggle('ok',r.ok)}
 function cheer(){const L=[E.hero,...E.fr];let i=0;const f=()=>{if(!live()||i>9)return L.forEach(a=>a.set('idle'));i++;L.forEach((a,j)=>a.set((i+j)%2?'c1':'c2'));setTimeout(f,200)};if(!calm)f()}
 const spark=(x,y,n,cs)=>{if(calm||fx.childElementCount>70)return;cs=cs||['#FFE27A','#FFFFFF','#FF9FC4','#9FE0FF'];for(let i=0;i<n;i++){const s=document.createElement('i');s.className='mzsk';const a=i/n*6.3+Math.random()*.6,d=Z.p*(.3+Math.random()*.5);s.style.cssText=`left:${px(x)}px;top:${py(y)}px;--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d*.8).toFixed(0)}px;--c:${cs[i%cs.length]}`;fx.appendChild(s);setTimeout(()=>s.remove(),700)}};
 // 寵物在手指旁邊幫忙挖
 let pet=null;const digger=(x,y,on)=>{if(!pet){pet=document.createElement('div');pet.className='mzpet mzdg';pet.innerHTML=petSVG(A.petKind(),'');const v=pet.querySelector('svg');if(v)v.classList.add('g7on');fx.appendChild(pet)}const w=Math.max(40,Z.p*.7);pet.style.width=pet.style.height=w+'px';pet.classList.toggle('on',!!on);if(on){const sd=pet.__x!=null?Math.sign(x-pet.__x)||pet.__s||1:1;if(Math.abs(x-(pet.__x||0))>3){pet.__s=sd;pet.__x=x;try{PET28.face(pet,sd>0?'R':'L')}catch(e){}}pet.style.transform=`translate3d(${(x-sd*Z.p*.62-w/2).toFixed(0)}px,${(y-w*.7).toFixed(0)}px,0)`}try{PET28.walk(pet,!!on)}catch(e){}};
 /* 存檔、復原 */
 let sT=0;const save=now=>{clearTimeout(sT);const f=()=>{const any=E.m.open.some(v=>v);const s=any?GN.enc(E.m):'';if(D[slot]!==s){D[slot]=s;A.st().dp=E.m.place;A.sv()}};now?f():sT=setTimeout(f,500)};
 const mark=()=>{const s=GN.enc(E.m);if(E.undo[E.undo.length-1]!==s)E.undo.push(s);if(E.undo.length>30)E.undo.shift();$1('[data-a="undo"]',root).disabled=false};
 const load=s=>{const q=GN.dec(s);if(!q)return;const same=q.cols===E.m.cols&&q.rows===E.m.rows&&q.place===E.m.place;E.m=q;same?(bake(),objs()):all();save()};
 /* ---------- 動作 ---------- */
 const cellAt=(x,y)=>{const q=E.m;return clamp(Math.floor((y-Z.oy)/Z.p),0,q.rows-1)*q.cols+clamp(Math.floor((x-Z.ox)/Z.p),0,q.cols-1)};
 const chip=()=>T&&T.chip||['#66C169','#B6EE96'];
 function carve(a,b){const q=E.m,d=GN.dirOf(q,a,b);if(d<0)return;if(q.open[a]&GN.BIT[d])return;GN.join(q,a,b);dirt(a,b);E.note++;E.chg=1;FX.rib(E.note%16<8?E.note%8:7-E.note%8);FX.dig&&FX.dig();spark((CX(a)+CX(b))/2,(CY(a)+CY(b))/2,5,[...chip(),'#FFF1CC'])}
 function fill(c){const q=E.m;if(c===q.start||c===q.goal){return}if(!q.open[c])return;for(let d=0;d<4;d++)if(q.open[c]&GN.BIT[d]){const x=GN.nb(q,c,d);GN.cut(q,c,x);dirt(c,x)}E.chg=1;FX.leaf();spark(CX(c),CY(c),6,chip());let i=q.friends.indexOf(c);if(i>=0){q.friends.splice(i,1);q.fk.splice(i,1);FX.pop()}i=q.gems.indexOf(c);if(i>=0){q.gems.splice(i,1);FX.pop()}
  if(q.door&&(q.keys[0]===c||q.door.includes(c))){q.door=null;q.keys=[];q.sym=null;FX.pop()}
  // 只剩自己一格、四面都沒有路的，也變回牆
 }
 // 手指跳太快：一格一格補起來
 function line(a,b,f){const q=E.m;let x=a%q.cols,y=a/q.cols|0;const X=b%q.cols,Y=b/q.cols|0;let c=a,g=0;while((x!==X||y!==Y)&&g++<40){if(Math.abs(X-x)>=Math.abs(Y-y))x+=Math.sign(X-x);else y+=Math.sign(Y-y);const n=y*q.cols+x;f(c,n);c=n}}
 const busyC=c=>{const q=E.m;return c===q.start||c===q.goal||q.friends.includes(c)||q.gems.includes(c)||q.keys[0]===c};
 function tapObj(c,x,y){const q=E.m,t=E.tool;const no=()=>{FX.leaf();spark(CX(c),CY(c),4,chip());tip('MZ33_d_first',2600)};
  if(t==='friend'){const i=q.friends.indexOf(c);mark();if(i>=0){q.friends.splice(i,1);q.fk.splice(i,1);FX.pop()}else if(!q.open[c])return no();else if(busyC(c))return;else{let k;if(q.friends.length>=3){q.friends.shift();k=q.fk.shift()}else{const L=A.known().filter(z=>!q.fk.includes(z));k=pick(L.length?L:A.known())}q.friends.push(c);q.fk.push(k);FX.friend(q.friends.length)}}
  else if(t==='gem'){const i=q.gems.indexOf(c);mark();if(i>=0){q.gems.splice(i,1);FX.pop()}else if(!q.open[c])return no();else if(busyC(c))return;else{if(q.gems.length>=5)q.gems.shift();q.gems.push(c);FX.gem(q.gems.length)}}
  else if(t==='house'){if(c===q.goal){FX.knock();return}if(c===q.start)return;mark();let i=q.friends.indexOf(c);if(i>=0){q.friends.splice(i,1);q.fk.splice(i,1)}i=q.gems.indexOf(c);if(i>=0)q.gems.splice(i,1);if(q.keys[0]===c){q.door=null;q.keys=[];q.sym=null}q.goal=c;FX.land()}
  else if(t==='key'){const fx0=(x-Z.ox)/Z.p,fy0=(y-Z.oy)/Z.p;if(!q.open[c])return no();
   if(q.door){const dx=(CX(q.door[0])+CX(q.door[1]))/2,dy=(CY(q.door[0])+CY(q.door[1]))/2;mark();if(Math.hypot(fx0-dx,fy0-dy)<.62){q.door=null;q.keys=[];q.sym=null;FX.pop()}else if(busyC(c)&&q.keys[0]!==c)return;else{q.keys=[c];FX.key()}}
   else{let b=null;for(let d=0;d<4;d++)if(q.open[c]&GN.BIT[d]){const n=GN.nb(q,c,d);const v=Math.hypot(fx0-(CX(c)+CX(n))/2,fy0-(CY(c)+CY(n))/2);if(!b||v<b.v)b={n,v}}if(!b)return no();mark();const kd=pick(['zy','ab','num']),L=A.pool(kd);q.sym={k:kd,s:pick(L)||'1'};q.door=[c,b.n];const D0=GN.bfs(q,q.start,true).D;const pa=GN.path(q,q.start,b.n);if(pa&&pa.indexOf(c)<0)q.door=[b.n,c];const Dk=GN.bfs(q,q.start,true).D;const L2=[];for(let i=0;i<Dk.length;i++)if(Dk[i]>=1&&!busyC(i)&&!q.door.includes(i))L2.push(i);L2.sort((a,b)=>Dk[b]-Dk[a]);if(L2.length)q.keys=[L2[Math.floor(Math.random()*Math.min(3,L2.length))]];else{const O=[];for(let i=0;i<q.open.length;i++)if(q.open[i]&&!busyC(i)&&!q.door.includes(i))O.push(i);if(!O.length){q.door=null;q.sym=null;return no()}q.keys=[pick(O)]}FX.door();A.sayS(q.sym.k,q.sym.s);if(!E.k2){E.k2=1;setTimeout(()=>{if(live())tip('MZ33_d_key2')},1600)}}}
  objs();save()}
 let P=null;
 sc.addEventListener('pointerdown',e=>{if(P||E.busy||e.target.closest('button'))return;e.preventDefault();if(E.tk==='MZ33_d_path')tipE.hidden=true;try{sc.setPointerCapture(e.pointerId)}catch(_){}hand.hidden=true;E.tch=1;Z.R=sc.getBoundingClientRect();const x=e.clientX-Z.R.left,y=e.clientY-Z.R.top,c=cellAt(x,y);E.ly=y;P={id:e.pointerId,c,x,y,t:E.tool};E.note=0;E.chg=0;dots([]);
  if(P.t==='path'||P.t==='wall'){mark();digger(x,y,P.t==='path');if(P.t==='wall')fill(c)}else if(P.t==='house'&&c===E.m.start){mark();P.mv='start'}});
 sc.addEventListener('pointermove',e=>{if(!P||P.id!==e.pointerId)return;const x=e.clientX-Z.R.left,y=e.clientY-Z.R.top;E.ly=y;const c=cellAt(x,y);if(P.t==='path')digger(x,y,true);if(c===P.c)return;
  if(P.t==='path'){line(P.c,c,carve);P.c=c;light()}else if(P.t==='wall'){line(P.c,c,(a,b)=>fill(b));P.c=c}
  else if(P.mv==='start'){const q=E.m;const n=q.port?(q.rows-1)*q.cols+c%q.cols:(c/q.cols|0)*q.cols;if(n!==q.start&&!busyC(n)){q.start=n;E.hero.put(px(CX(n)),py(CY(n)+.2));FX.step()}P.c=c}else P.c=c});
 // 畫路的時候：接通了馬上亮燈（不用等放手）
 function light(){const r=GN.mine(E.m);if(r.ok!==E.conn)objs();else if(E.m.friends.length||E.m.gems.length)E.need=1}
 const up=e=>{if(!P||e&&e.pointerId!=null&&P.id!==e.pointerId)return;const p=P;P=null;digger(0,0,false);if(p.t==='path'){if(!E.chg){const q=E.m;// 只點一下：旁邊有路就接起來
    for(let d=0;d<4;d++){const n=GN.nb(q,p.c,d);if(n>=0&&(q.open[n]||n===q.start)&&!(q.open[p.c]&GN.BIT[d])&&!q.open[p.c]){carve(p.c,n);break}}}objs();save()}
  else if(p.t==='wall'){if(!E.chg&&(p.c===E.m.start||p.c===E.m.goal))FX.knock();objs();save()}else if(p.mv==='start'){objs();save()}else tapObj(p.c,p.x,p.y)};
 ['pointerup','pointercancel','lostpointercapture'].forEach(n=>sc.addEventListener(n,up));sc.addEventListener('contextmenu',e=>e.preventDefault());
 const off=()=>{if(!live()){document.removeEventListener('visibilitychange',off);['blur','pagehide'].forEach(n=>removeEventListener(n,off));return}up();save(true)};document.addEventListener('visibilitychange',off);['blur','pagehide'].forEach(n=>addEventListener(n,off));
 let rz=0;const onR=()=>{if(!live()){removeEventListener('resize',onR);return}clearTimeout(rz);rz=setTimeout(()=>{if(!live())return;measure();const pt=Z.w<Z.h*1.02;if(!!E.m.port!==pt)E.m=GN.flip(E.m);E.undo=[];all()},200)};addEventListener('resize',onR);
 /* 工具 */
 function tools(){const t=$a('.mzet button',root);const I={path:IC.path(),wall:E.m.place==='forest'?IC.wall():IC.wall(...chip().slice(0,1),chip()[1]),house:DR.piece('house',true)[0],friend:A.friendPic(E.m.fk[0]||A.known()[0]),gem:DR.piece('treasure',DR.treasures()[1])[0],key:DR.piece('door','',false,'v')[0]};t.forEach(b=>{b.innerHTML=I[b.dataset.t];b.classList.toggle('on',b.dataset.t===E.tool)});$1('[data-a="place"]',root).innerHTML=placeIc(E.m.place);$1('[data-a="undo"]',root).disabled=!E.undo.length}
 $a('.mzet button',root).forEach(b=>b.onclick=()=>{if(E.busy)return;E.tool=b.dataset.t;$a('.mzet button',root).forEach(x=>x.classList.toggle('on',x===b));A.snd('pop');hand.hidden=true;tip('MZ33_d_'+E.tool,3200)});
 const dots=L=>{$a('.mzdt',fx).forEach(e=>e.remove());L.forEach(([a,b],i)=>[a,b].forEach((c,j)=>{const e=document.createElement('i');e.className='mzdt';e.style.cssText=`left:${px(CX(c))}px;top:${py(CY(c))}px;width:${Z.p*.3}px;height:${Z.p*.3}px;--d:${(i*2+j)*.09}s`;fx.appendChild(e)}))};
 async function go1(parent){if(E.busy)return;const q=E.m;const r=GN.mine(q);
  if(!r.ok){if(q.door&&r.to&&!r.key){E.busy=1;mark();fix(q,false);objs();FX.key();await Promise.race([tip('MZ33_d_keyfix'),wt(2600)]);E.busy=0;if(!live())return}
   if(!GN.mine(q).ok){const L=digPath(q);if(!E.ask){E.ask=1;FX.knock();dots(L);tip('MZ33_d_not');return}
    // 第二次按：寵物幫忙挖通
    E.busy=1;mark();tip('MZ33_d_dig',2400);for(const [a,b] of L){if(!live())return;digger(px(CX(b)),py(CY(b)),true);carve(a,b);await wt(calm?20:190)}digger(0,0,false);fix(q,true);dots([]);objs();await wt(calm?60:900);E.busy=0;if(!live())return}}
  save(true);const s=GN.enc(q);if(!D[slot]){D[slot]=s;A.sv()}if(parent)await Promise.race([A.sayL([CL.MZ33_d_parent2]),wt(2600)]);if(live())start(A,slot,s,parent)}
 $a('.mzea button',root).forEach(b=>b.onclick=()=>{const k=b.dataset.a;if(E.busy)return;hand.hidden=true;E.tch=1;if(k!=='play'&&k!=='parent')A.snd('pop');
  if(k==='undo'){const s=E.undo.pop();if(s)load(s);b.disabled=!E.undo.length;return}
  if(k==='auto'){mark();const q=E.m;const g=GN.make({cols:q.cols,rows:q.rows,seed:Math.random()*1e9|0,port:q.port,level:1,keys:1,friends:Math.min(3,2+(Math.random()<.5)),gems:3,far:3,want:.34});if(!g)return;const L=A.known().sort(()=>Math.random()-.5);const kd=pick(['zy','ab','num']);const n=GN.blank({place:q.place,cols:q.cols,rows:q.rows,port:q.port,open:g.open,start:g.start,goal:g.goal,friends:g.friends,fk:g.friends.map((_,i)=>L[i%L.length]),gems:g.gems,door:g.door,keys:[g.keys[0]],sym:{k:kd,s:pick(A.pool(kd))||'1'}});g.spring.forEach(([a,c])=>GN.join(n,a,c));E.m=n;E.conn=false;FX.whee();bake();objs();save();if(!calm){mz.classList.remove('pw');void mz.offsetWidth;mz.classList.add('pw')}setTimeout(()=>{if(live())tip('MZ33_d_auto')},700);return}
  if(k==='place'){const o=$1('.mzpp',root);if(o){o.remove();return}const p=document.createElement('div');p.className='mzpp';p.innerHTML=GN.PLS.map(x=>`<button type="button" data-p="${x}" aria-label="${PNAME[x]}" class="${x===E.m.place?'on':''}">${placeIc(x)}</button>`).join('');sc.appendChild(p);A.sayL([CL.MZ33_d_place]);$a('button',p).forEach(z=>z.onclick=()=>{if(z.dataset.p!==E.m.place){mark();E.m.place=z.dataset.p;FX.whee();all();save()}A.snd('pop');p.remove()});return}
  if(k==='play')go1(false);if(k==='parent')go1(true)});
 $1('#mzback').onclick=()=>{A.snd('pop');save(true);gallery(A)};
 E.api={px,py,CX,CY,all,bake,objs,save,go:go1,digPath,live};
 all().then(()=>{if(!live())return;const any=E.m.open.some(v=>v);if(!any){tip('MZ33_d_path',5200);// 小手示範
   const q=E.m,L=[];const dir=q.port?-q.cols:1;for(let i=0;i<4;i++)L.push(q.start+dir*i);let i=0;const f=()=>{if(!live()||E.tch||E.tool!=='path'){hand.hidden=true;return}hand.hidden=false;const c=L[i%4];hand.style.transition=i%4&&!calm?'transform .42s linear':'none';hand.style.transform=`translate(${px(CX(c)).toFixed(0)}px,${py(CY(c)+.1).toFixed(0)}px)`;i++;setTimeout(f,i%4===0?900:420)};setTimeout(f,900)}});
}
window.MZED34={gallery,editor,start,thumb,copyC,CL,IC,PNAME,digPath,fix,placeIc,slots,NP};
{const s=document.createElement('style');s.textContent=`
.mztip span{text-wrap:balance}.mzed #mzhand{z-index:1310}
.mzew{flex:1 1 0;min-height:0;display:grid;grid-template-columns:auto 1fr auto;gap:10px}
.mzed .mzsc{border-radius:26px;margin-bottom:10px;height:auto}.mzebg,.mzemz{position:absolute;left:0;top:0;pointer-events:none}.mzeo,.mzefx{position:absolute;inset:0;pointer-events:none}.mzefx{z-index:900}.mzeo{isolation:isolate;z-index:1}
.mzemz.pw{animation:mzfi .6s}
.mzet,.mzea{display:flex;flex-direction:column;justify-content:center;gap:9px;padding-bottom:10px}
.mzet button,.mzea button{width:92px;height:88px;flex:0 1 auto;min-height:48px;border:0;border-radius:24px;background:#FFFDF4;box-shadow:0 4px 0 #D8C4F0;padding:7px;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;transition:transform .15s}
.mzet button svg,.mzea button svg{width:100%;height:100%;display:block;max-width:76px}.mzet button.on{background:#FFF0B8;box-shadow:0 0 0 5px #FFC23A,0 5px 12px rgba(255,180,40,.5);transform:translateX(6px)}
.mzea button[data-a="play"]{background:none;box-shadow:none;height:104px;padding:0}.mzea button[data-a="play"].ok{animation:mznx 1.1s ease-in-out infinite}.mzea button[data-a="play"] svg{max-width:100px}.mzea button:disabled{opacity:.4}
.mzed .far{opacity:.5;filter:grayscale(.7)}.mzed .mzhouse.hop>span{animation:mzkn .5s 2}
.mzdg{z-index:20;opacity:0;transition:opacity .2s}.mzdg.on{opacity:1}
.mzdt{position:absolute;border-radius:50%;background:#FFD84F;box-shadow:0 0 12px #FFF3A0;transform:translate(-50%,-50%);animation:mzdt 1s ease-in-out var(--d) infinite}@keyframes mzdt{0%,100%{opacity:.35}50%{opacity:1}}
.mzpp{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:1350;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;background:#FFFDF6;border-radius:32px;padding:18px;box-shadow:0 10px 30px rgba(60,40,90,.35);width:max-content;max-width:92%;box-sizing:border-box}.mzpp button{width:104px;height:104px;border:0;padding:0;border-radius:50%;background:none;cursor:pointer}.mzpp button.on{box-shadow:0 0 0 6px #FFC23A}.mzpp svg{width:100%;height:100%;display:block}
.mzgi{position:absolute;transform:rotate(var(--r));transform-origin:50% 0;transition:opacity .4s}.mzgi.go{opacity:0}.mz33:not(.calm) .mzgi{animation:mzsw 2.8s ease-in-out 2}@keyframes mzsw{0%,100%{transform:rotate(var(--r))}50%{transform:rotate(calc(var(--r)*.35))}}
.mzgc{position:relative;width:100%;height:100%;border:0;border-radius:5px;background:linear-gradient(170deg,#FFFFFF,#F6F1E6);box-shadow:0 2px 0 #E4DACA,0 9px 16px rgba(90,60,30,.32);padding:6.5% 5% 5%;cursor:pointer;display:flex;align-items:center;justify-content:center;box-sizing:border-box;touch-action:manipulation}.mzgc:active{filter:brightness(.97)}
.mzgc .th{display:flex;width:100%;height:100%;align-items:center;justify-content:center;min-height:0;min-width:0}.mzgc canvas,.mzbig canvas{max-width:100%;max-height:100%;border-radius:10px;display:block}.mzgc canvas{box-shadow:0 0 0 4px var(--c)}
.mzgc .dd{position:absolute;left:10%;top:24%;width:56%}.mzgc .cy{position:absolute;right:20%;bottom:12%;height:62%;transform:rotate(34deg)}
.mzgi .pg{position:absolute;top:-13px;width:15px;height:30px;z-index:2;pointer-events:none}.mzgi .pg.a{left:16%}.mzgi .pg.b{right:16%}.mzgi .pg svg{width:100%;height:100%;display:block}
.mzgx{position:absolute;right:-10px;bottom:-10px;width:50px;height:50px;border:0;border-radius:50%;background:#fff;box-shadow:0 2px 7px rgba(60,40,90,.4);padding:10px;cursor:pointer;z-index:3}.mzgx svg{width:100%;height:100%;display:block}.mzgx.su{background:#FFE27A;box-shadow:0 0 0 5px #FF8FA8;animation:mzkn .4s 2}
.mzsh{gap:12px!important}.mzbig{height:min(38vh,300px);display:flex;justify-content:center;width:100%}.mzbig canvas{border:5px solid #fff;box-sizing:border-box}.mz3{display:flex;gap:12px;justify-content:center;width:100%;margin:12px 0}.mz3 button{flex:1 1 0;min-width:0;max-width:170px;border:0;border-radius:24px;background:#FFFDF4;box-shadow:0 5px 0 #D8C4F0;padding:9px 6px;font:inherit;color:#5A2E8A;cursor:pointer}.mz3 svg{width:min(100%,86px);height:auto;display:block;margin:0 auto}.mz3 b{display:block;font-size:19px;margin-top:4px;white-space:nowrap}
@media (max-width:700px) and (orientation:portrait){
 .mz33.mzed{padding-bottom:calc(8px + env(safe-area-inset-bottom))}.mzew{grid-template-columns:1fr;grid-template-rows:auto 1fr auto;gap:7px}.mzed .mzsc{order:2;margin-bottom:0;border-radius:20px}.mzet{order:3;flex-direction:row;padding:0;gap:6px}.mzea{order:1;flex-direction:row;padding:0;gap:8px}.mzet button{flex:1 1 0;width:auto;min-width:0;height:58px;padding:4px;border-radius:17px}.mzet button.on{transform:translateY(-4px)}.mzea button{width:54px;height:52px;padding:4px;border-radius:17px}.mzea button[data-a="play"]{height:58px;width:62px}.mzea button[data-a="play"] svg{max-width:58px}
 .mzgx{width:44px;height:44px;right:-7px;bottom:-7px;padding:9px}.mzgi .pg{width:12px;height:24px;top:-10px}.mzpp{gap:9px;padding:13px}.mzpp button{width:84px;height:84px}.mz3{gap:7px}.mz3 b{font-size:15.5px}.mzbig{height:min(44vh,360px)}}
@media (max-height:500px){
 .mz33.mzed{padding-left:calc(66px + env(safe-area-inset-left))}.mzed .mzsc{border-radius:20px;margin-bottom:5px}.mzew{gap:6px}.mzet,.mzea{gap:4px;padding-bottom:5px}.mzet button{width:54px;height:46px;min-height:44px;padding:3px;border-radius:14px}.mzet button.on{transform:translateX(3px);box-shadow:0 0 0 4px #FFC23A}.mzea button{width:56px;height:52px;padding:3px;border-radius:15px}.mzea button[data-a="play"]{height:64px}.mzgx{width:44px;height:44px;right:-9px;bottom:-9px;padding:9px}.mzgi .pg{width:11px;height:22px;top:-9px}.mzbig{height:32vh}.mzsh h2+.mzbig{height:25vh}.mzsh .mzcl{height:40px!important;min-height:0!important;padding:0 18px!important;margin:0!important;font-size:17px}.mz3{margin:5px 0}.mz3 svg{width:50px}.mz3 b{font-size:16px;margin-top:0}.mz3 button{padding:5px 6px}.mzpp{gap:7px;padding:10px;max-width:97%}.mzpp button{width:64px;height:64px}}
`;document.head.appendChild(s)}
}catch(e){console.log('mz34 draw',e)}}).toString()+')()')})();
