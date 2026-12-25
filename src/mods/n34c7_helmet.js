/* ================= 3.3 腳踏車小路「戴安全帽」重做（n34c7_helmet.js，C33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原本是一顆大頭放在桌布後面；改成主角全身站在公園入口的腳踏車棚裡，旁邊是腳踏車，安全帽放在木樁上，拿到頭上戴好、點正、扣好扣環、拉緊。
 * 背景跟選單同一個河邊公園（M6ART 的 bike bg，晴天／下雨／傍晚照選的），整個畫面鋪滿，上面不留星空。
 * 只換畫面和拖曳：原本的四步、說的話、音效、接著畫路線，全部還是 m8sg_bike8.js 在做（這裡做對一步，就替原本的按鈕按一下）。沒有新台詞。
 * 過斑馬線「左右看」：原本是一個小框、只有頭和肩膀；改成主角全身站在斑馬線前面的人行道上，一手扶著腳踏車，頭和眼睛往左、往右、再往左看，車子開過去才可以走。停、看、等車、點「可以走了」的順序和說的話都照原本（這裡只跟著原本的狀態換畫面，按「可以走了」就是按原本那一顆）。
 * 關掉（看修前）：window.__c7off=1。少了 MENU34／M6ART／RIG 就用原本的。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.bike8!=='function')return;
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
const M=()=>window.MENU34,calm=()=>{try{return M().RM()}catch(e){return false}};
const PRINCE=()=>{try{return window.HERO==='prince'}catch(e){return false}};
const ok=()=>!window.__c7off&&M()&&window.M6ART&&window.RIG&&RIG.ok&&RIG.svgOf;
/* ---------- 圖 ---------- */
let UN=0;const uid=()=>'c7'+(++UN)+'_';
const HC=['#8FEAD8','#2FB8A6','#1E8A7C'],SC='#8E6FE0';
// 安全帽（跟主角同一個座標：頭的中心 60,50，半徑 23.5）；st：off 放著、loose0 帶子垂著、loose 扣了還鬆、tight 剛剛好
const strap=st=>st==='off'?`<path d="M38 43Q42 50 50 48M82 43Q78 50 70 48" stroke="${SC}" stroke-width="3" fill="none" stroke-linecap="round"/>`
 :st==='loose0'?`<path d="M37 42Q32 58 35 76M83 42Q88 58 85 76" stroke="${SC}" stroke-width="3.2" fill="none" stroke-linecap="round"/><rect x="30.500" y="74" width="9" height="7" rx="2.400" fill="#FFD24D" stroke="#E0A020" stroke-width="1"/><rect x="80.500" y="74" width="9" height="7" rx="2.400" fill="#FFD24D" stroke="#E0A020" stroke-width="1"/>`
 :(y=>`<path d="M37 42Q36 ${y-10} 55 ${y}M83 42Q84 ${y-10} 65 ${y}" stroke="${SC}" stroke-width="3.200" fill="none" stroke-linecap="round"/><rect x="52.500" y="${y-4}" width="15" height="9" rx="3" fill="#FFD24D" stroke="#E0A020" stroke-width="1.100"/><rect x="56" y="${y-1.200}" width="8" height="3" rx="1.500" fill="#FFF6CC"/>`)(st==='loose'?87:76.500);
const shell=()=>{const u=uid();return `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${HC[0]}"/><stop offset="1" stop-color="${HC[1]}"/></linearGradient></defs><path d="M31 42Q28 4 60 3Q92 4 89 42Q90 46 85 45Q74 37 60 37Q46 37 35 45Q30 46 31 42Z" fill="url(#${u})"/><path d="M46 8Q43 20 44 32Q48 31 51 31Q50 18 54 6ZM74 8Q77 20 76 32Q72 31 69 31Q70 18 66 6Z" fill="${HC[2]}" opacity=".5"/><path d="M33 40Q46 32 60 32Q74 32 87 40L88.500 45Q74 37 60 37Q46 37 31.500 45Z" fill="#FFFFFF" opacity=".88"/><path d="M60 11l2.400 5 5.500.7-4 3.800 1 5.500-4.900-2.700-4.900 2.700 1-5.500-4-3.800 5.500-.7z" fill="#FFE27A"/><ellipse cx="40" cy="18" rx="3.600" ry="7" fill="#FFFFFF" opacity=".6" transform="rotate(28 40 18)"/>`};
const HV=[-19,-18,158,194];
// 主角全身（現在穿的衣服；頭上的皇冠、帽子先拿下來，才戴得下安全帽）
function feat(v,h){const d=document.createElement('div');d.style.cssText='position:absolute;left:-9999px;top:0;width:120px;height:172px;visibility:hidden';d.appendChild(v);document.body.appendChild(d);const out=[];
 const box=e=>{try{const b=e.getBBox(),t=e.transform&&e.transform.baseVal.consolidate();if(!t)return b;const m=t.matrix,q=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]),X=q.map(z=>z[0]),Y=q.map(z=>z[1]);return {x:Math.min(...X),y:Math.min(...Y),width:Math.max(...X)-Math.min(...X),height:Math.max(...Y)-Math.min(...Y)}}catch(_){return null}};
 const walk=e=>{for(const c of [...e.children]){if(/defs|gradient|clippath|filter|style/i.test(c.nodeName))continue;const b=box(c);if(!b||(!b.width&&!b.height))continue;const cx=b.x+b.width/2,cy=b.y+b.height/2;if(b.width<=44&&b.height<=24&&cx>39&&cx<81&&cy>40&&cy<74&&b.x>37&&b.x+b.width<83&&b.y>36)out.push(c);else if(c.nodeName.toLowerCase()==='g'&&!c.hasAttribute('transform'))walk(c)}};walk(h);
 out.forEach(c=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','c7ft');c.replaceWith(g);g.appendChild(c)});v.remove();d.remove();return out.length}
function heroSVG(look){let s='';const lk=Object.assign({},S.look,{pet:'',head:'',prop:''});s=String((PRINCE()?RIG.svgOf.b(lk):RIG.svgOf.g(lk))||'');if(!s)return null;
 const d=document.createElement('div');d.style.cssText='position:absolute;left:-9999px;top:0;width:120px;height:172px;visibility:hidden';d.innerHTML=s;const v=$1('svg',d);if(!v)return null;v.setAttribute('class','pr rj');document.body.appendChild(d);
 $a('g,path,ellipse,circle,rect,use',v).filter(e=>{if(e.closest('defs'))return false;const c=getComputedStyle(e);return c.display==='none'||c.opacity==='0'}).forEach(e=>e.remove());d.remove();
 v.setAttribute('viewBox',HV.join(' '));v.removeAttribute('width');v.removeAttribute('height');v.setAttribute('class','c7sv');v.setAttribute('aria-hidden','true');v.style.cssText='';
 const hs=$a('.rj-head',v),h=hs[hs.length-1];if(!h)return null;if(look)feat(v,h);const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','c7hm');g.style.opacity='0';h.appendChild(g);return v}
// 腳踏車：跟「兜風」同一台（粉紅色），沒有人騎
function bikeSVG(){try{const R=window.RIDE33;if(!R||!R.kit())return '';const d=document.createElement('div');d.innerHTML=R.riderSVG({c:0,b:0,l:0,d:0,w:0},{id:'c7bk'});const v=$1('svg',d);$a('.rdbob,.rddeco,.rdlegB,.rdlegF,.rdshB,.rdshF',v).forEach(e=>e.remove());v.removeAttribute('id');v.setAttribute('class','c7bsv');v.setAttribute('viewBox','-80 -112 164 120');
  const all=$1('.rdall',v);all.insertAdjacentHTML('afterbegin','<path d="M-8 -30L-22 0H-14" stroke="#9AA4C4" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');return v.outerHTML}catch(e){console.log('c7 bike',e);return ''}}
const STUMP=()=>{const u=uid();return `<svg viewBox="-60 -58 120 72" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C98F58"/><stop offset=".45" stop-color="#E2AE74"/><stop offset="1" stop-color="#A8703E"/></linearGradient></defs><ellipse cx="0" cy="4" rx="54" ry="8" fill="#2A1E4A" opacity=".18"/><path d="M-40 -40V-4Q-46 4 -52 5Q-30 11 0 11T52 5Q46 4 40 -4V-40Z" fill="url(#${u})"/><path d="M-26 -30V-6M-8 -26V2M12 -28V-2M28 -30V-8" stroke="#9A6234" stroke-width="2.400" stroke-linecap="round" opacity=".55"/><ellipse cx="0" cy="-40" rx="40" ry="11" fill="#F8DDB0"/><ellipse cx="0" cy="-40" rx="27" ry="7" fill="none" stroke="#DDB07A" stroke-width="2"/><ellipse cx="0" cy="-40" rx="14" ry="3.500" fill="none" stroke="#DDB07A" stroke-width="2"/><path d="M-50 8q-3 -10 -8 -13M-46 9q0 -9 2 -14M48 8q3 -9 8 -12" stroke="#62B45E" stroke-width="3.400" fill="none" stroke-linecap="round"/><circle cx="40" cy="4" r="4.400" fill="#FF8FB8"/><circle cx="40" cy="4" r="1.700" fill="#FFE27A"/></svg>`};
const HAND='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 44Q10 34 8 28Q7 24 11 24Q14 24 17 29L17 8Q17 4 21 4Q25 4 25 8L25 22Q26 19 29 20Q32 20 32 24Q34 21 37 23Q39 24 39 28Q41 27 42 30Q43 38 38 45Z" fill="#FFE4D4" stroke="#8A5A6A" stroke-width="2" stroke-linejoin="round"/></svg>';
const FINGER='<svg viewBox="0 0 48 30" aria-hidden="true"><path d="M2 10Q2 5 7 5H28Q31 1 36 2Q46 4 46 14T36 28Q28 29 24 24L22 17H7Q2 17 2 12Z" fill="#FFE4D4" stroke="#C88A7A" stroke-width="1.800" stroke-linejoin="round"/><path d="M4.500 9Q5 7 8 7.500V13Q5 13.500 4.500 12Z" fill="#FFF6F0"/></svg>';
// 腳踏車棚：兩根爬藤柱子、條紋遮雨棚（py＝柱子站在哪裡）
function shed(K,W,H,u,p,low,py){const {n,C,E,P,R,G,GX,OP}=K;let t='';
 // 柱子
 const pw=(p?13:low?11:20)*u,top=(p?26:low?16:34)*u;[-1,1].forEach(k=>{const x=k<0?pw*.9:W-pw*.9;t+=E(x,py,pw*1.5,pw*.42,'#2A1E4A',OP(.16))+R(x-pw/2,top,pw,py-top,GX('#8FE0CE','#5FC4B0','#3E9E8C'),3*u)+R(x-pw*.9,py-pw*.8,pw*1.8,pw*.9,GX('#FFFFFF','#D8E4EC'),3*u);
  const r=K.rng(k<0?3:8);for(let i=0;i<9;i++){const yy=py-pw-(py-top)*.09*i-r()*4*u;t+=C(x+(r()-.5)*pw*1.1,yy,(4+r()*2.500)*u*(p?1:1.4),i%2?'#6CC070':'#58AE62');if(i%3===1)t+=K.flw(x+(r()-.5)*pw,yy-3*u,5*u,['#FF8FB8','#FFFFFF','#FFD24D'][i%4%3])}});
 // 遮雨棚
 const h=(p?40:low?26:56)*u,m=p?9:15,q1=W/m;t+=R(-4,0,W+8,h*.62,G('#FF9FB8','#F27C9C'));for(let i=0;i<m;i++)t+=P(`M${n(i*q1)} ${n(h*.3)}H${n((i+1)*q1)}V${n(h*.86)}Q${n((i+.5)*q1)} ${n(h*1.36)} ${n(i*q1)} ${n(h*.86)}Z`,i%2?'#FFFFFF':G('#FF9FB8','#F0708F'));t+=R(-4,0,W+8,h*.34,G('#7FDCC8','#3FB09A'))+R(-4,h*.3,W+8,3*u,'#FFFFFF',0,OP(.8));
 return t}
// 背景：選單那個河邊公園（下緣收在鋪面後面，自行車道上不站人），前面是公園入口的腳踏車棚：石板地、兩根柱子、條紋遮雨棚、圓圓的腳踏車牌子
function scene(K,W,H,o){const {n,C,E,P,L,R,T,G,GX,OP,SH,lt,dk}=K,p=o.m==='pt',low=o.m==='low',y=o.py,u=p?W/390:low?H/330:W/1080;
 const Hb=y+8*u,q={wx:o.wx,gy:Hb-(p?70:low?52:92)*u,river:Hb-(p?122:low?88:150)*u,shop:p?[W*.79,Hb-14*u,.72*u]:[W*.84,Hb-12*u,(low?.62:.98)*u],bikes:p?[]:[[W*.62,Hb-10*u,(low?.8:1.15)*u,'#FF9F43'],[W*.11,Hb-10*u,(low?.8:1.15)*u,'#5AA8F0',1]]};
 let s=`<g>${window.M6ART.render(K,'bike','bg',0,0,q)(W,Hb)}</g>`;
 // 石板地
 s+=R(0,y,W,H-y+2,G('#FBEBCF','#EBCFA4'))+R(0,y,W,5*u,'#FFFFFF',0,OP(.75));{const rows=[0,.13,.3,.52,.8,1.12],vx=W/2,vy=y-(H-y)*1.2;for(let j=1;j<rows.length;j++){const yy=y+(H-y)*rows[j];s+=L(`M0 ${n(yy)}H${n(W)}`,'#D8B684',1.6*u,OP(.55))}const m=p?6:11,w=W*1.6/m;const px=(x,yy)=>vx+(x-vx)*(yy-vy)/(y-vy);for(let j=0;j<rows.length-1;j++){const a=y+(H-y)*rows[j],b=y+(H-y)*rows[j+1];for(let i=-m;i<=m;i++){const x=vx+(i+(j%2?.5:0))*w;s+=L(`M${n(px(x,a))} ${n(a)}L${n(px(x,b))} ${n(b)}`,'#D8B684',1.6*u,OP(.5))}}
  [[.2,.3,'#F6C9B0'],[.7,.16,'#CFE6C8'],[.46,.62,'#D9D0F0'],[.9,.5,'#F6C9B0'],[.06,.74,'#CFE6C8']].forEach(([a,b,c])=>{s+=E(W*a,y+(H-y)*b,26*u*(1+b),7*u*(1+b),c,OP(.55))})}
 {const q0=shed(K,W,H,u,p,low,y+(H-y)*(p?.2:.24));s+=q0}const pw=(p?13:low?11:20)*u,h=(p?40:low?26:56)*u;
 // 圓牌子：腳踏車（掛在遮雨棚下面；手機橫放地方小就不掛）
 if(!low){const z=p?Math.min(1.12*u,H*.00142):1.250*u,x=W*(p?.74:.6),yy=p?H*(W>600?.245:.275):h*1.2+60*z;if(p)s+=K.rope(pw,W-pw,H*.15,26*u,9,(a,b,i)=>K.flagT(a,b,1.5*u,['#FF8FB0','#FFD25A','#7EC6F0','#8ED27A','#B8A4F4'][i%5]));s+=L(`M${n(x-20*z)} ${n(h)}V${n(yy-34*z)}M${n(x+20*z)} ${n(h)}V${n(yy-34*z)}`,'#C98F58',2.600*z)+C(x,yy+3*z,42*z,'#2A1E4A',OP(.12))+C(x,yy,42*z,G('#FFD86A','#F2AE34'))+C(x,yy,36*z,'#FFFBEA')+T(x-20*z,yy+17*z,.62*z,`<g transform="translate(32 0)">${bk2(K)}</g>`)}
 return s}
// 牌子上的小腳踏車（簡單的線）
const bk2=K=>K.C(-25,-16,15,'none',' stroke="#5A4E86" stroke-width="4"')+K.C(25,-16,15,'none',' stroke="#5A4E86" stroke-width="4"')+K.L('M-25 -16L-10 -40H15L25 -16M-10 -40L0 -16H-25M0 -16L15 -40','#FF6F96',5)+K.L('M-10 -40L-13 -49M15 -40L12 -54Q10 -58 4 -56','#5A4E86',4)+K.L('M-20 -50H-6','#5A4E86',5);

/* ---------- 放上去 ---------- */
let L=null;
function unmount(){if(!L)return;const q=L;L=null;try{q.obs.forEach(o=>o.disconnect());clearTimeout(q.t1);q.host.classList.remove('c7on','c7low');q.el.remove()}catch(e){}}
const W=ms=>new Promise(r=>setTimeout(r,ms));
function mount(host,box){const m=M(),tap0=$1('#bk8tap',box),bub=$1('#bk8bub',host);if(!tap0||!bub)return;const hero=heroSVG();if(!hero)return;const cm=calm();
 const el=document.createElement('div');el.className='c7 m34'+(cm?' calm':'');let cat='';try{const C=window.CH46;if(C&&C.cat49)cat=`<svg viewBox="0 0 100 100" aria-hidden="true">${C.cat49.f()}</svg>`}catch(e){}
 el.innerHTML=`<div class="m34s c7s"><div class="m34bg"></div><div class="c7life">${m.life?m.life():''}</div><div class="c7bike">${bikeSVG()}</div><div class="c7cat">${cat}</div><div class="c7stp">${STUMP()}</div><div class="c7hero"></div><svg class="c7arc" aria-hidden="true"><path class="a"/><path class="b"/><path class="c"/></svg><i class="c7ring"></i><div class="c7hw"><svg viewBox="26 0 68 52" overflow="visible" aria-hidden="true">${strap('off')}${shell()}</svg></div><span class="c7fin">${FINGER}</span><button type="button" class="c7tap" aria-label="安全帽"></button><span class="c7hand">${HAND}</span><div class="m6tip c7tip"></div></div>`;
 $1('.c7hero',el).appendChild(hero);if(getComputedStyle(host).position==='static')host.style.position='relative';host.classList.add('c7on');host.appendChild(el);
 const st=$1('.c7s',el),q=L={host,box,el,st,obs:[],step:0,miss:0,k:1};const E=s=>$1(s,el),hw=E('.c7hw'),tap=E('.c7tap'),ring=E('.c7ring'),hand=E('.c7hand'),hm=$1('.c7hm',hero),tipE=E('.c7tip');const live=()=>L===q&&el.isConnected;
 const pose=P=>{['uaL','uaR','faL','faR','head','root','legL','legR'].forEach(j=>$a('.rj-'+j,hero).forEach(e=>{e.style.transform=P[j]||''}))};
 const T3=(r,x=0,y=0)=>`translate(${x}px,${y}px) rotate(${r}deg)`;
 // 題目：跟原本的字幕一樣；喇叭＝替原本的喇叭按一下
 const tipU=()=>{const t=bub.textContent.trim();if(!t||t===q.tt)return;q.tt=t;tipE.innerHTML=m.tip(t);const sp=$1('.m34sp',tipE);if(sp)sp.onclick=e=>{e.stopPropagation();const b=$1('.bk8top .u24spk',host);if(b)b.click();else if(window.__u24)__u24.replay()}};
 tipU();{const o=new MutationObserver(()=>{if(live())tipU()});o.observe(bub,{childList:true,characterData:true,subtree:true});q.obs.push(o)}
 {const o=new MutationObserver(()=>{if(!live())return;if(!box.isConnected)unmount();else if(box.classList.contains('out'))el.classList.add('out')});o.observe(box,{attributes:true,attributeFilter:['class']});o.observe(box.parentNode,{childList:true});q.obs.push(o)}
 // 排位置（s＝舞台大小）：木樁、安全帽、頭的位置都從這裡算，拖曳判定用同一組數字
 const low0=()=>innerHeight<=520&&innerWidth>innerHeight*1.2;
 const place=()=>{const low=low0();host.classList.toggle('c7low',low);const ph=$1('.phead',host);let top=0;if(!low&&ph)top=Math.max(0,ph.getBoundingClientRect().bottom-host.getBoundingClientRect().top+2);el.style.top=top.toFixed(0)+'px'};place();
 const at=(e,x,y,w,h)=>{e.style.left=x.toFixed(1)+'px';e.style.top=y.toFixed(1)+'px';e.style.width=w.toFixed(1)+'px';if(h!=null)e.style.height=h.toFixed(1)+'px'};
 function lay(w,h,md){place();tipE.style.top=(md==='low'?5:10)+'px';const p=md==='pt',low=md==='low';const hh=p?Math.min(h*.45,w*.94):low?h*.77:Math.min(h*.66,w*.5),k=hh/172,hx=w*(p?.27:low?.33:.3),hy=h*(p?.83:low?.965:.93),bk=k*(p?.86:.96),bx=hx+(p?66:88)*k*(p?1:1.05),by=hy-(p?14:10)*k;
  Object.assign(q,{w,h,md,k,hx,hy});q.head=[hx,hy-(172-26)*k];q.chin=[hx,hy-(172-80)*k];   // 頭盔中心（60,26）、下巴（60,80）
  at(E('.c7hero'),hx-60*k+HV[0]*k,hy-172*k+HV[1]*k+4*k,HV[2]*k,HV[3]*k);at(E('.c7bike'),bx-80*bk,by-112*bk,164*bk,120*bk);
  const sx=w*(p?.56:low?.78:.83),sy=h*.955,sk=k*(p?.76:.86);at(E('.c7stp'),sx-60*sk,sy-58*sk-6*sk,120*sk,72*sk);q.home=[sx,sy-46*sk-6*sk-19*k];
  const cz=(p?.29:.38)*hh;at(E('.c7cat'),w*(p?.87:low?.12:.1)-cz/2,h*(p?.985:.95)-cz,cz,cz);
  hw.style.width=68*k+'px';hw.style.height=52*k+'px';if(!q.drag&&q.step===0)putH(q.home);
  m.paint(E('.m34bg'),(W0,H0)=>scene(m.K,W0,H0,{m:md,wx:wx(),py:h*(p?.6:low?.6:.62)}),{key:'c7bg'+md+wx(),once:1});aim()}
 const wx=()=>{try{const v=window.GC29&&GC29.v.bike8;return ['sun','rain','dusk'].includes(v)?v:'sun'}catch(e){return 'sun'}};
 const putH=c=>{q.hp=c;hw.style.left=(c[0]-34*q.k).toFixed(1)+'px';hw.style.top=(c[1]-26*q.k).toFixed(1)+'px'};
 // 現在要點哪裡：按鈕、亮亮的圈圈、小手、虛線箭頭
 function aim(){if(!q.k)return;const s=q.step,k=q.k,c=s===0?q.home:s===1?q.head:s===2||s===3?[q.chin[0],q.hy-(172-(s===2?82:87))*k]:null;el.dataset.s=s;if(!c){tap.style.display=ring.style.display=hand.style.display='none';return}
  const tw=Math.max(s<2?96:92,(s<2?74:56)*k),th=Math.max(s<2?88:84,(s<2?60:40)*k);at(tap,c[0]-tw/2,c[1]-th/2,tw,th);const rc=s===0?q.head:c,rz=(s<2?76:46)*k;at(ring,rc[0]-rz/2,rc[1]-rz/2+(s===0?8*k:0),rz,rz);
  const hz=Math.max(46,Math.min(84,30*k));at(hand,c[0]+(s===0?10:s===1?22:8)*k,c[1]+(s===0?4:s===1?-8:4)*k,hz,hz);hand.style.setProperty('--dx',(q.head[0]-q.home[0]).toFixed(0)+'px');hand.style.setProperty('--dy',(q.head[1]-q.home[1]).toFixed(0)+'px');
  const A=E('.c7arc');A.setAttribute('viewBox',`0 0 ${q.w} ${q.h}`);if(s===0){const a=q.home,b=q.head,x0=a[0]-14*k,y0=a[1]-34*k,x1=b[0]+44*k,y1=b[1]-2*k,mx=(x0+x1)/2+22*k,my=Math.min(y0,y1)-(q.md==='low'?10:26)*k;const d=`M${x0.toFixed(1)} ${y0.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`,an=Math.atan2(y1-my,x1-mx),r=11*k,w1=.62;const hd=`M${(x1+Math.cos(an)*r*.5).toFixed(1)} ${(y1+Math.sin(an)*r*.5).toFixed(1)}L${(x1-Math.cos(an-w1)*r).toFixed(1)} ${(y1-Math.sin(an-w1)*r).toFixed(1)}L${(x1-Math.cos(an+w1)*r).toFixed(1)} ${(y1-Math.sin(an+w1)*r).toFixed(1)}Z`;
   const P=$a('path',A);P[0].setAttribute('d',d);P[1].setAttribute('d',d);P[2].setAttribute('d',hd);A.style.setProperty('--lw',(4.6*k).toFixed(1)+'px')}}
 m.fit(st,(w,h,md)=>{if(live())lay(w,h,md)});{const f=()=>{if(!live()){removeEventListener('resize',f);return}place()};addEventListener('resize',f);q.obs.push({disconnect:()=>removeEventListener('resize',f)})}
 /* 替原本的按鈕按一下（bad＝放錯地方，原本會說「把安全帽拉到頭上」） */
 const drive=bad=>{const o=(t,y)=>{const e=new PointerEvent(t,{bubbles:false,cancelable:true,pointerId:1,clientX:0,clientY:y});tap0.dispatchEvent(e)};o('pointerdown',0);if(bad){o('pointermove',99999);o('pointerup',99999)}else o('pointerup',0)};
 const helm=(s,tl)=>{hm.innerHTML=`<g class="c7in${tl?' tl':''}">${strap(s)}${shell()}</g>`;hm.style.opacity='1'};
 const spark=(c,cnt=8)=>{if(cm)return;for(let i=0;i<cnt;i++){const e=document.createElement('i');e.className='c7sp';const a=i/cnt*Math.PI*2;e.style.cssText=`left:${c[0]}px;top:${c[1]}px;--x:${(Math.cos(a)*34*q.k).toFixed(0)}px;--y:${(Math.sin(a)*30*q.k).toFixed(0)}px;--c:${['#FFE27A','#FF9FC4','#8FEAD8','#FFFFFF'][i%4]}`;st.appendChild(e);setTimeout(()=>e.remove(),800)}};
 const RISE={uaL:T3(142),uaR:T3(-142),faL:T3(34),faR:T3(-34)};
 async function land(){if(q.busy)return;q.busy=1;hw.classList.add('fly');putH([q.head[0]-3*q.k,q.head[1]-2*q.k]);pose(RISE);await W(cm?20:260);if(!live())return;hw.style.display='none';helm('loose0',1);q.step=1;aim();spark(q.head,6);drive();await W(cm?60:620);if(!live())return;pose({});q.busy=0}
 async function next(){if(q.busy)return;if(q.step===0)return land();q.busy=1;
  if(q.step===1){q.step=2;const g=$1('.c7in',hm);pose(RISE);await W(cm?10:120);if(!live())return;g.classList.remove('tl');drive();aim();await W(cm?60:460);if(!live())return;pose({})}
  else if(q.step===2){q.step=3;helm('loose');drive();aim();spark([q.chin[0],q.chin[1]],5);await W(cm?60:300)}
  else if(q.step===3){q.step=4;helm('tight');drive();aim();spark(q.head,12);const f=E('.c7fin'),k=q.k;at(f,q.chin[0]+7*k,q.hy-(172-72)*k,30*k,19*k);f.classList.add('on');E('.c7cat').classList.add('yay');await W(cm?20:500);if(!live())return;pose({uaL:T3(128),faL:T3(30),head:T3(3)});if(!cm){let i=0;const t=setInterval(()=>{if(!live()||i>7){clearInterval(t);return}pose({uaL:T3(128),faL:T3(i++%2?52:14),head:T3(3)})},240)}}
  if(live())q.busy=0}
 /* 拖曳：安全帽跟著手指；安全帽碰到頭（或手指在頭上）就戴上，不用很準；放錯兩次，範圍再放大 */
 const hit=(c,pt)=>{const r=(q.miss>1?74:52)*q.k;const dx=c[0]-q.head[0],dy=c[1]-(q.head[1]+8*q.k);if(Math.hypot(dx,dy)<r)return true;return Math.abs(pt[0]-q.hx)<38*q.k&&pt[1]>q.hy-184*q.k&&pt[1]<q.hy-(172-84)*q.k};
 const loc=e=>{const r=st.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 tap.addEventListener('pointerdown',e=>{if(q.busy||q.step>3)return;e.preventDefault();try{tap.setPointerCapture(e.pointerId)}catch(_){}const p=loc(e);q.drag={p,h:q.hp?q.hp.slice():null,mv:0,id:e.pointerId};if(q.step===0){hw.classList.remove('fly');hw.classList.add('up')}el.classList.add('dg')});
 tap.addEventListener('pointermove',e=>{const d=q.drag;if(!d||e.pointerId!==d.id)return;const p=loc(e);d.mv=Math.max(d.mv,Math.hypot(p[0]-d.p[0],p[1]-d.p[1]));if(q.step===0&&d.h){const c=[d.h[0]+p[0]-d.p[0],d.h[1]+p[1]-d.p[1]];putH(c);const on=hit(c,p);if(on!==d.on){d.on=on;ring.classList.toggle('hot',on);pose(on?{uaL:T3(60),uaR:T3(-60),faL:T3(30),faR:T3(-30)}:{})}}});
 const up=(e,cancel)=>{const d=q.drag;if(!d||e.pointerId!==d.id)return;q.drag=null;el.classList.remove('dg');hw.classList.remove('up');ring.classList.remove('hot');
  if(q.step===0){if(!cancel&&(d.mv<14||hit(q.hp,loc(e)))){land();return}hw.classList.add('fly');putH(q.home);pose({});if(!cancel){q.miss++;drive(1)}return}
  if(!cancel&&d.mv<60)next()};
 tap.addEventListener('pointerup',e=>up(e));tap.addEventListener('pointercancel',e=>up(e,1));tap.addEventListener('click',e=>{if(e.detail===0&&!q.busy)next()});
 return true}

/* ================= 過斑馬線：停、看、等車 ================= */
const CARC=[['#8EC4FF','#4F8FE0'],['#FFA9C0','#F0628F'],['#FFE08A','#F2AE34'],['#A6ECC4','#45B47E']];
const CAR=c=>{const u=uid();return `<svg viewBox="-110 -112 220 124" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F8FF"/><stop offset="1" stop-color="#A8DAF4"/></linearGradient></defs><ellipse cx="0" cy="6" rx="100" ry="8" fill="#241A4A" opacity=".2"/><path d="M-98 -16Q-104 -48 -78 -56L-62 -58Q-50 -102 -14 -106H14Q48 -104 62 -60L86 -54Q104 -48 102 -16Q102 -8 92 -8H-90Q-98 -8 -98 -16Z" fill="url(#${u})"/><path d="M-48 -60Q-40 -92 -14 -95H-4V-60Z" fill="url(#${u}w)"/><path d="M6 -95H14Q38 -92 48 -60H6Z" fill="url(#${u}w)"/><path d="M-40 -66L-28 -90M18 -90L32 -66" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="M-94 -30H98" stroke="#FFFFFF" stroke-width="4" opacity=".45"/><rect x="-28" y="-50" width="16" height="5" rx="2.500" fill="#FFFFFF" opacity=".85"/><rect x="26" y="-50" width="16" height="5" rx="2.500" fill="#FFFFFF" opacity=".85"/><ellipse cx="95" cy="-40" rx="6" ry="9" fill="#FFF3B0"/><ellipse cx="-95" cy="-38" rx="5" ry="8" fill="#FF6A7A"/>${[-56,58].map(x=>`<circle cx="${x}" cy="-10" r="21" fill="#4A4266"/><circle cx="${x}" cy="-10" r="11" fill="#E4E8F6"/><circle cx="${x}" cy="-10" r="4" fill="#9AA4C4"/>`).join('')}</svg>`};
// 畫面：公園、人行道（主角站在這裡，前面有一條黃色的導盲磚和路緣）、馬路、斑馬線、行人穿越道的牌子
function sceneX(K,W,H,o){const {n,C,E,P,L,R,T,G,GX,OP,SH}=K,p=o.m==='pt',low=o.m==='low',y1=o.y1,y2=o.y2,u=p?W/390:low?H/330:W/1080,Hb=y1+8*u;
 let s=`<g>${window.M6ART.render(K,'bike','bg',0,0,{wx:o.wx,gy:Hb-(p?74:low?52:92)*u,river:Hb-(p?128:low?88:150)*u,shop:p?null:[W*.13,Hb-12*u,(low?.56:.9)*u],bikes:[]})(W,Hb)}</g>`;
 // 公園的小圍欄
 {const a=y1+4*u,h=(p?30:low?22:42)*u,m=Math.round(W/((p?24:34)*u)),q=W/m;s+=R(0,a-h*.72,W,h*.13,'#FFFFFF')+R(0,a-h*.32,W,h*.13,'#FFFFFF');for(let i=0;i<=m;i++)s+=P(`M${n(i*q-3.6*u)} ${n(a)}V${n(a-h*.88)}L${n(i*q)} ${n(a-h)}L${n(i*q+3.6*u)} ${n(a-h*.88)}V${n(a)}Z`,G('#FFFFFF','#E2E8F4'))}
 // 人行道
 s+=R(0,y1,W,y2-y1,G('#F7E8D2','#EAD3B0'))+R(0,y1,W,4*u,'#FFFFFF',0,OP(.8));{const h=y2-y1,m=p?6:11,vx=W/2,vy=y1-h*2.4,px=(x,y)=>vx+(x-vx)*(y-vy)/(y1-vy),R0=[0,.24,.52,.86];for(let j=1;j<4;j++)s+=L(`M0 ${n(y1+h*R0[j])}H${n(W)}`,'#D8B992',1.6*u,OP(.6));for(let j=0;j<3;j++){const a=y1+h*R0[j],b=y1+h*R0[j+1];for(let i=-m;i<=m;i++){const x=vx+(i+(j%2?.5:0))*W*1.3/m;s+=L(`M${n(px(x,a))} ${n(a)}L${n(px(x,b))} ${n(b)}`,'#D8B992',1.6*u,OP(.55))}}}
 // 馬路、黃色虛線
 s+=R(0,y2,W,H-y2+2,G('#A9B1C9','#8D96B4'))+R(0,y2+(H-y2)*.5-3*u,W,6*u,'#FFD95A',0,OP(.0));{const yy=y2+(H-y2)*.55,d=(p?44:70)*u;for(let x=-d*.5;x<W;x+=d*1.7)if(x+d<o.zx-o.zw*.66||x>o.zx+o.zw*.66)s+=R(x,yy,d,7*u,'#FFDB5E',3*u)}
 // 斑馬線：一條一條橫的，越近越寬
 {const h=H-y2,B=[[.1,.2],[.3,.42],[.54,.69],[.83,1.02]],w=t=>o.zw*(.46+t*.16);B.forEach(([a,b])=>{s+=P(`M${n(o.zx-w(a))} ${n(y2+h*a)}H${n(o.zx+w(a))}L${n(o.zx+w(b))} ${n(y2+h*b)}H${n(o.zx-w(b))}Z`,'#FFFFFF',OP(.96))})}
 // 路緣石、黃色導盲磚（一顆一顆的圓點）
 {const c=(p?9:low?8:13)*u,t=(p?15:low?12:21)*u,yy=y2-c-t;s+=R(0,yy,W,t,'#FFD35A')+R(0,yy,W,2*u,'#FFF0B8')+Array.from({length:Math.ceil(W/(11*u))},(_,i)=>C((i+.5)*11*u,yy+t*.33,2.2*u,'#E8AE2E')+C((i+.5)*11*u,yy+t*.72,2.2*u,'#E8AE2E')).join('')+R(0,y2-c,W,c,G('#FFFFFF','#D5DAE8'))+R(0,y2-1.5*u,W,3*u,'#7F88A6',0,OP(.6));for(let x=0;x<W;x+=(p?52:90)*u)s+=L(`M${n(x)} ${n(y2-c)}V${n(y2)}`,'#B9C0D4',1.6*u)}
 // 行人穿越道的牌子（藍底、白三角、走路的人）
 {const x=o.sx,yy=y1+(y2-y1)*.34,z=(p?1.02:low?.78:1.42)*u;s+=T(x,yy,z,SH(0,0,14,3)+R(-3,-132,6,132,GX('#F4F6FC','#AEB6CC'),2)+R(-29,-186,58,58,'#FFFFFF',9)+R(-26,-183,52,52,G('#5AA0F2','#2F6FD0'),7)+P('M0 -178L22 -138H-22Z','#FFFFFF')+C(1,-164,3.6,'#2A3A6A')+L('M1 -159L-1 -150L-6 -142M-1 -150L5 -146L6 -141M0 -157L-6 -152M1 -157L7 -153','#2A3A6A',2.6))}
 if(o.wx==='rain')s+=shed(K,W,H,u,p,low,y1+(y2-y1)*.2);
 return s}
let X=null;
function unX(){if(!X)return;const q=X;X=null;try{q.obs.forEach(o=>o.disconnect());cancelAnimationFrame(q.raf);clearTimeout(q.t1);q.host.classList.remove('c7on','c7low');q.el.classList.add('out');const e=q.el;setTimeout(()=>e.remove(),q.cm?0:360)}catch(e){}}
function mountX(host,lookEl){const m=M(),bub=$1('#bk8bub',host),okB=$1('#bk8ok',host),carG=$1('#bk8car',host);if(!bub||!okB)return false;const hero=heroSVG(1);if(!hero)return false;const cm=calm();
 const el=document.createElement('div');el.className='c7 c7x m34'+(cm?' calm':'');el.innerHTML=`<div class="m34s c7s"><div class="m34bg"></div><div class="c7bike">${bikeSVG()}</div><div class="c7hero"></div><i class="c7ar l"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFC93C" stroke="#fff" stroke-width="4"/><path d="M29 13L16 24L29 35Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg></i><i class="c7ar r"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFC93C" stroke="#fff" stroke-width="4"/><path d="M19 13L32 24L19 35Z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg></i><div class="c7car" hidden></div><button type="button" class="btn c7ok" hidden></button><div class="m6tip c7tip"></div></div>`;
 $1('.c7hero',el).appendChild(hero);if(getComputedStyle(host).position==='static')host.style.position='relative';host.classList.add('c7on');host.appendChild(el);const st=$1('.c7s',el),q=X={host,el,st,obs:[],k:1,cm,dir:0},E=s=>$1(s,el),live=()=>X===q&&el.isConnected,hm=$1('.c7hm',hero),tipE=E('.c7tip'),ok=E('.c7ok'),car=E('.c7car');
 hm.innerHTML=`<g class="c7in">${strap('tight')}${shell()}</g>`;hm.style.opacity='1';
 // 一手扶著腳踏車；頭往哪邊看：d 從 -1（左）到 1（右），臉上的眼睛嘴巴移得比頭多
 $a('.rj-uaR',hero).forEach(e=>{e.style.transform='rotate(-62deg)'});
 const face=d=>{q.dir=d;$a('.rj-head',hero).forEach(e=>{e.style.transform=`translate(${(d*2.2).toFixed(2)}px,0) rotate(${(d*5).toFixed(1)}deg)`});$a('.c7ft',hero).forEach(e=>{e.style.transform=`translate(${(d*6).toFixed(2)}px,0)`})};q.face=face;
 const tipU=()=>{const t=bub.textContent.trim();if(!t||t===q.tt)return;q.tt=t;tipE.innerHTML=m.tip(t);const sp=$1('.m34sp',tipE);if(sp)sp.onclick=e=>{e.stopPropagation();const b=$1('.bk8top .u24spk',host);if(b)b.click();else if(window.__u24)__u24.replay()}};tipU();
 const at=(e,x,y,w,h)=>{e.style.left=x.toFixed(1)+'px';e.style.top=y.toFixed(1)+'px';e.style.width=w.toFixed(1)+'px';if(h!=null)e.style.height=h.toFixed(1)+'px'};
 const place=()=>{const low=innerHeight<=520&&innerWidth>innerHeight*1.2;host.classList.toggle('c7low',low);const ph=$1('.phead',host);let top=0;if(!low&&ph)top=Math.max(0,ph.getBoundingClientRect().bottom-host.getBoundingClientRect().top+2);el.style.top=top.toFixed(0)+'px'};place();
 const wx=()=>{try{const v=window.GC29&&GC29.v.bike8;return ['sun','rain','dusk'].includes(v)?v:'sun'}catch(e){return 'sun'}};
 const lay=(w,h,md)=>{place();tipE.style.top=(md==='low'?5:10)+'px';const p=md==='pt',low=md==='low',hh=p?Math.min(h*.42,w*.84):low?h*.56:Math.min(h*.56,w*.42),k=hh/172,hx=w*(p?.41:.44),hy=h*(p?.7:low?.75:.725),y1=h*(p?.545:low?.56:.545),y2=h*(p?.755:low?.815:.79),bk=k*.86,bx=hx+27.5*k,by=hy-5*k;Object.assign(q,{w,h,k,hx,hy,y2});
  at(E('.c7hero'),hx-60*k+HV[0]*k,hy-172*k+HV[1]*k+4*k,HV[2]*k,HV[3]*k);at(E('.c7bike'),bx-80*bk,by-112*bk,164*bk,120*bk);
  const az=Math.max(44,Math.min(84,30*k)),ay=hy-(172-50)*k-az/2;at(E('.c7ar.l'),hx-52*k-az/2,ay,az,az);at(E('.c7ar.r'),hx+52*k-az/2,ay,az,az);
  const cw=hh*1.02,ch=cw*124/220;q.cw=cw;at(car,0,h*(p?.93:.955)-ch,cw,ch);if(!q.go)car.style.translate=(-cw*1.2)+'px 0';
  ok.style.bottom=(low?8:p?26:20)+'px';
  m.paint(E('.m34bg'),(W0,H0)=>sceneX(m.K,W0,H0,{m:md,wx:wx(),y1,y2,zx:hx,zw:Math.min(w*(p?.74:.5),hh*1.7),sx:p?w*.9:w*.8}),{key:'c7x'+md+wx(),once:1})};
 m.fit(st,(w,h,md)=>{if(live())lay(w,h,md)});
 /* 跟著原本的狀態 */
 const lk=()=>{const b=$1('.bk8lk',lookEl);if(!b||q.go)return;const L0=b.classList.contains('L'),R0=b.classList.contains('R');E('.c7ar.l').classList.toggle('on',L0);E('.c7ar.r').classList.toggle('on',R0);face(L0?-1:R0?1:0)};
 // 車子：原本地圖上的車開始開，這裡也有一台從旁邊開過去（主角的頭跟著看）；關掉動畫時停在中間一下
 const drive=()=>{if(q.go)return;q.go=1;E('.c7ar.l').classList.remove('on');E('.c7ar.r').classList.remove('on');const f=Math.random()<.5?1:-1,cw=q.cw;car.innerHTML=CAR(CARC[Math.floor(Math.random()*4)]);car.firstChild.style.transform=f<0?'scaleX(-1)':'';car.hidden=false;
  if(cm){car.style.translate=(q.w-cw)/2+'px 0';face(0);return}const t0=performance.now(),D=2450;const go=t=>{if(!live()||car.hidden)return;const z=Math.min(1,(t-t0)/D),x=f>0?-cw+(q.w+cw)*z:q.w-(q.w+cw)*z;car.style.translate=x.toFixed(1)+'px 0';face(Math.max(-1,Math.min(1,(x+cw/2-q.hx)/(q.w*.36))));if(z<1)q.raf=requestAnimationFrame(go)};q.raf=requestAnimationFrame(go)};
 const okU=()=>{if(okB.hidden){if(q.ok)unX();return}if(q.ok)return;q.ok=1;clearTimeout(q.t1);ok.textContent=okB.textContent;ok.hidden=false;face(0)};
 ok.onclick=e=>{e.stopPropagation();ok.disabled=true;okB.click()};
 const O=(t,o,f)=>{if(!t)return;const b=new MutationObserver(()=>{if(live())f()});b.observe(t,o);q.obs.push(b)};
 O(bub,{childList:true,characterData:true,subtree:true},tipU);O(okB,{attributes:true,attributeFilter:['hidden']},okU);
 O(lookEl,{attributes:true,subtree:true,childList:true,attributeFilter:['class','hidden']},()=>{lk();if(lookEl.hidden&&!q.ok){clearTimeout(q.t1);q.t1=setTimeout(()=>{if(live()&&!q.ok)unX()},1600)}});
 O(carG||$1('#bk8map',host),{childList:true,subtree:!carG},()=>{const c=$1('#bk8car',host);if(c&&c.firstChild)drive();else if(q.go){car.hidden=true;face(0)}});
 lk();return true}

/* ---------- 跟著原本的「戴安全帽」出現、收起來 ---------- */
const _bk=SCREENS.bike8,f=function(){unmount();unX();const r=_bk.apply(this,arguments);try{const st=document.getElementById('bk8st'),host=$1('#screen .bk8');if(st&&host){const see=()=>{const box=$1(':scope>.bk8helm',st);if(box&&!box.__c7&&ok()){box.__c7=1;try{if(!mount(host,box))unmount()}catch(e){console.log('c7 mount',e);unmount()}}};new MutationObserver(see).observe(st,{childList:true});see();
 const lo=$1('#bk8look',st);if(lo){const lx=()=>{if(X||lo.hidden||!$1('.bk8lk',lo)||!ok())return;try{if(!mountX(host,lo))unX()}catch(e){console.log('c7 cross',e);unX()}};new MutationObserver(lx).observe(lo,{childList:true,attributes:true,attributeFilter:['hidden']})}}}catch(e){console.log('c7',e)}return r};Object.keys(_bk).forEach(k=>{try{f[k]=_bk[k]}catch(e){}});SCREENS.bike8=f;
window.C7={get L(){return L},get X(){return X},unmount};
{const s=document.createElement('style');s.id='n34c7-css';s.textContent=`
.c7on>*:not(.c7):not(.phead):not(.overlay):not(.rd33):not(.m6){visibility:hidden!important}.c7on .bk8helm *{visibility:hidden!important;animation:none!important}.c7low>.phead .gtitle,.c7low>.phead>.phsp{visibility:hidden}
.c7{position:absolute!important;left:0;right:0;bottom:0;height:auto!important;width:auto!important;z-index:4;display:flex;transition:opacity .35s}.c7.out{opacity:0}.c7s{touch-action:none}
.c7s>div,.c7s>span,.c7s>i{position:absolute}.c7s>.m34bg{inset:0}.c7s>.c7tip{left:0;right:0;z-index:9}.c7 svg{display:block;width:100%;height:100%;overflow:visible}
.c7s>.c7life{inset:0;pointer-events:none}.c7life .m34life>:not(.d){display:none!important}.c7bike{z-index:2;pointer-events:none}.c7cat{z-index:3;pointer-events:none}.c7stp{z-index:3;pointer-events:none}.c7hero{z-index:4;pointer-events:none}.c7s>.c7arc{position:absolute;inset:0;z-index:5;pointer-events:none;overflow:hidden}
.c7hw{z-index:7;pointer-events:none;filter:drop-shadow(0 4px 3px rgba(40,30,80,.25))}.c7hw.fly{transition:left .26s ease-out,top .26s ease-out}.c7hw.up{filter:drop-shadow(0 12px 8px rgba(40,30,80,.3));scale:1.06}
.c7tap{position:absolute;z-index:8;border:0;background:none!important;box-shadow:none!important;padding:0;margin:0;min-width:0;min-height:0;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent}.c7tap:active{transform:none!important;cursor:grabbing}
.c7 .rj-j{transition:transform .3s ease-in-out}.c7in{transform-origin:60px 40px;transition:transform .4s cubic-bezier(.3,1.5,.5,1)}.c7in.tl{transform:translate(-4px,-4px) rotate(-17deg)}
.c7arc path{fill:none;stroke-linecap:round}.c7arc .a{stroke:#7A4FC8;stroke-opacity:.45;stroke-width:calc(var(--lw)*1.7);stroke-dasharray:.1 calc(var(--lw)*3)}.c7arc .b{stroke:#FFFFFF;stroke-width:calc(var(--lw)*1.25);stroke-dasharray:.1 calc(var(--lw)*3)}.c7arc .c{fill:#FFFFFF;stroke:#A98CE6;stroke-width:calc(var(--lw)*.4);stroke-linejoin:round}.c7:not([data-s="0"]) .c7arc{display:none}.c7.dg .c7arc{opacity:.4}
.c7ring{z-index:6;pointer-events:none;border-radius:50%;box-shadow:0 0 0 4px #FFD24A,0 0 0 9px rgba(255,255,255,.75),0 0 20px 10px rgba(255,220,110,.6);animation:c7r 1.4s ease-in-out infinite}@keyframes c7r{0%,100%{opacity:.35}50%{opacity:1}}.c7ring.hot{opacity:1;animation:none;box-shadow:0 0 0 6px #6FD38A,0 0 0 12px rgba(255,255,255,.85),0 0 26px 14px rgba(120,230,150,.7)}
.c7hand{z-index:8;pointer-events:none;animation:c7t 1.2s ease-in-out infinite}@keyframes c7t{0%,100%{translate:0 0}50%{translate:-6px -8px}}.c7[data-s="0"] .c7hand{animation:c7d 3s ease-in-out infinite}@keyframes c7d{0%,12%{translate:0 0;opacity:1}62%{translate:var(--dx) var(--dy);opacity:1}74%{translate:var(--dx) var(--dy);opacity:0}76%{translate:0 0;opacity:0}100%{translate:0 0;opacity:1}}.c7.dg .c7hand{display:none}
.c7fin{z-index:6;opacity:0;pointer-events:none;translate:40% 0;transition:translate .4s ease-out,opacity .2s}.c7fin.on{opacity:1;translate:0 0}
.c7cat.yay{animation:c7y .5s ease-in-out 3}@keyframes c7y{0%,100%{translate:0 0}50%{translate:0 -14%}}
.c7sp{z-index:8;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--c);pointer-events:none;animation:c7s .75s ease-out forwards}@keyframes c7s{0%{translate:0 0;opacity:1}100%{translate:var(--x) var(--y);opacity:0}}
.c7x .m34bg,.c7x .c7bike,.c7x .c7hero,.c7x .c7car{pointer-events:none}.c7x .c7car{z-index:6;left:0!important}.c7car[hidden],.c7ok[hidden]{display:none!important}.c7ft{transition:transform .35s ease-in-out}
.c7ar{z-index:7;opacity:0;pointer-events:none;transition:opacity .25s}.c7ar.on{opacity:1;animation:c7a .7s ease-in-out infinite}.c7ar svg{filter:drop-shadow(0 3px 4px rgba(40,30,80,.3))}@keyframes c7a{0%,100%{translate:0 0}50%{translate:var(--a,-8px) 0}}.c7ar.r{--a:8px}
.c7s>.c7ok{position:absolute;left:50%;translate:-50% 0;margin:0;z-index:8;min-height:64px;min-width:200px;font-size:26px;box-shadow:0 0 0 5px rgba(255,255,255,.85),0 8px 18px rgba(0,0,0,.3)}
.c7.calm .c7ar,body.lite .c7ar{animation:none!important}.c7.calm .c7ft{transition:none!important}
.c7.calm .c7ring,.c7.calm .c7hand,.c7.calm .c7cat,body.lite .c7hand,body.lite .c7ring{animation:none!important}.c7.calm .rj-j,.c7.calm .c7in,.c7.calm .c7hw,.c7.calm .c7fin{transition:none!important}.c7.calm .c7ring{opacity:.9}
`;document.head.appendChild(s)}
}catch(e){console.log('n34c7',e)}}).toString()+')()')})();
