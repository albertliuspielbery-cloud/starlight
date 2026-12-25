/* ================= 3.3 星光迷宮：選單和畫畫牆的畫面（n34d5_mazemenu.js，D33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * window.MZMENU34：
 *   park(el,W,H,夜晚)  迷宮公園的大門口：花拱門、旗子、整面樹籬牆（跟遊戲裡同一種樹籬）、草地小路。樹籬上掛六張地方卡
 *   place(el,k,W,H)    一張地方卡：那個地方的天空＋一小段真的牆和路＋小屋＋機關＋一位朋友
 *   paper(el,W,H)      「自己畫迷宮」：桌上一張畫到一半的迷宮紙和蠟筆
 *   wall(el,W,H,繩子)  畫畫牆：木板圍籬、繩子、草地、畫架和顏料桶
 *   shelf()／lamp()／crayon()／peg()  木頭寶物架、路燈（白天晚上的開關）、蠟筆、夾子
 * 天空、樹、花、旗子的零件用 E33 的 MENU34.K；沒有那個檔時改用簡單的底，選單照樣能用。大圖先畫成點陣圖，大小沒變就不重畫。 */
(function(G){'use strict';
const D=()=>G.MZDRAW33,LT=()=>{try{return document.body.classList.contains('lite')}catch(e){return false}};const DPR=()=>LT()?1:Math.min(2,G.devicePixelRatio||1);
const RC=new Map();
/* 畫進 el：同一個大小只畫一次 */
async function into(el,key,W,H,f){W=Math.round(W);H=Math.round(H);if(!el||W<8||H<8)return;const k=key+'|'+W+'x'+H+'|'+DPR();if(el.__mk===k)return;el.__mk=k;let c=RC.get(k);if(!c){c=document.createElement('canvas');const d=DPR();c.width=Math.round(W*d);c.height=Math.round(H*d);const x=c.getContext('2d');x.scale(d,d);try{await f(x,W,H,d)}catch(e){console.log('mz34 menu',key,e)}RC.set(k,c);let s=0;RC.forEach(q=>s+=q.width*q.height);for(const [a,q] of RC){if(s<11e6||a===k)break;s-=q.width*q.height;RC.delete(a)}}
 if(el.__mk!==k||!el.isConnected)return;const v=document.createElement('canvas');v.width=c.width;v.height=c.height;v.className='mzcv';v.getContext('2d').drawImage(c,0,0);el.querySelectorAll(':scope>.mzcv').forEach(q=>q.remove());el.insertBefore(v,el.firstChild)}
const svgOf=(f,W,H,o)=>{const M=G.MENU34;try{if(M&&M.svg&&M.K)return M.svg((w,h,q)=>f(M.K,w,h,q||{}),W,H,o||{})}catch(e){console.log('mz34 svg',e)}return ''};
const put=async(x,svg,W,H,d,fb)=>{const im=svg&&await D().img(svg,Math.round(W*d),Math.round(H*d));if(im)x.drawImage(im,0,0,W,H);else if(fb)fb()};
/* 整面樹籬：用 C33 的樹籬畫（全部沒開的迷宮＝一整片） */
function hedge(x,X,Y,W,H,cell,d,k,round){const M=G.MAZEART33;const cols=Math.max(1,Math.round(W/cell)),c=W/cols,rows=Math.max(1,Math.ceil(H/c));if(M&&M.bake){try{const b=M.bake(k||'forest',{cols,rows,open:new Array(cols*rows).fill(0)},{cell:c,dpr:d,noFloor:1}),z=b.__mz;x.save();x.beginPath();x.rect(X-z.pad,Y-z.pad,W+2*z.pad,H+z.pad);x.clip();x.drawImage(b,X-z.pad,Y-z.pad,z.w,z.h);x.restore();return}catch(e){console.log('mz34 hedge',e)}}x.fillStyle='#5FBE58';x.fillRect(X-c*.3,Y-c*.3,W+c*.6,H+c*.3)}

/* ---------- 1. 迷宮公園的大門口 ---------- */
// geo：{hy 樹籬上緣, gy 草地開始}
const skyF=(K,W,H,o)=>{const {sky,sun,cloud,hill,C,GW,GR,OP,rng,n}=K,p=W<H,u=p?W/390:W/1088;let s='';if(o.night){s+=sky(W,H,'#2A2F86','#4A4FB4','#8E7FD0');const r=rng(11);for(let i=0;i<46;i++)s+=C(r()*W,r()*H*.3,.8+r()*1.8,'#FFFFFF',OP((.4+r()*.6).toFixed(2)));s+=C(W*.86,H*.075,58*u,GW('#FFF6C0',.7))+C(W*.86,H*.075,20*u,GR('#FFFBE0','#FFE58A'))+cloud(W*.2,H*.08,.9*u,.35)+cloud(W*.62,H*.05,.7*u,.3)}
 else s+=sky(W,H,'#7CCBF6','#C4E9FC','#FFF6E0')+sun(W*.87,H*.07,17*u+6)+cloud(W*.15,H*.075,(p?.95:1.25)*u)+cloud(W*.66,H*.045,(p?.7:.95)*u,.9)+cloud(W*.36,H*.05,.6*u,.8);return s};
const lawnF=(K,W,H,o)=>{const {P,E,C,L,T,R,G:g,SH,flower,tuft,tree,cherry,OP,rng,lt,dk,n}=K,p=W<H*1.05,y=o.gy,u=p?W/390:W/1088,N=o.night,h=H-y;const g1=N?['#5E9A78','#3F7A66']:['#B6E892','#7CCB6E'],pa=N?['#C9B79E','#A5937F']:['#FFF3D2','#F3DBA6'];
 let s=P(`M-10 ${n(y+6*u)}Q${n(W*.25)} ${n(y-7*u)} ${n(W*.5)} ${n(y+2*u)}T${n(W+10)} ${n(y)}V${n(H+6)}H-10Z`,g(...g1));
 const cx=W*(o.cx||.5);s+=P(`M${n(cx-W*.055)} ${n(y+1*u)}Q${n(cx-W*.13)} ${n(y+h*.5)} ${n(cx-W*.3)} ${n(H+6)}H${n(cx+W*.3)}Q${n(cx+W*.13)} ${n(y+h*.5)} ${n(cx+W*.055)} ${n(y+1*u)}Z`,g(...pa));
 const r=rng(7);for(let i=0;i<16;i++){const t=.15+r()*.8,w=W*(.055+.24*t*t);s+=E(cx+(r()-.5)*2*w*.8,y+h*t,(3+r()*3)*u*(.6+t),(1.6+r()*1.4)*u*(.6+t),N?'#8F7F6C':'#E2C48C',OP(.75))}
 const cs=['#FF8FB8','#FFFFFF','#FFD95A','#B79BFF','#FF9A6A'];for(let i=0;i<(p?22:44);i++){const x=r()*W,t=r(),yy=y+h*(.12+t*.86),w=W*(.075+.25*t*t);if(Math.abs(x-cx)<w+14*u)continue;s+=i%3?flower(x,yy,(.75+t*.7)*Math.max(.8,u),cs[i%5]):tuft(x,yy,(.7+t*.6)*Math.max(.8,u),N?'#7FC49A':'#63B557')}
 return s};
// 拱門：兩根花柱、上面的木梁、星星、旗子、燈籠
const gateF=(K,W,H,o)=>{const {P,E,C,L,T,R,G:g,GX,GR,GW,SH,flw,rope,flagT,lantern,OP,star,n,lt,dk}=K,p=W<H*1.05,low=H<370,u=(p?W/390:low?H/330:W/1088),y=o.hy,N=o.night;const cs=['#FF8A9E','#FFD95A','#7EC6F0','#8ED27A','#B8A4F4'];const pw=(p?15:low?14:26)*u,bx=p?3*u:8*u;let s='';
 // 柱子
 [bx,W-bx-pw].forEach((x,i)=>{s+=E(x+pw/2,o.gy+6*u,pw*1.05,5*u,'#3A2A5A',OP(.18))+R(x,y*.42,pw,o.gy+4*u-y*.42,GX('#E9B987','#C98F58'),pw*.3)+R(x+pw*.2,y*.5,pw*.14,o.gy-y*.55,'#FFFFFF',2,OP(.28));const M=Math.round((o.gy-y*.4)/(26*u));for(let k=0;k<M;k++){const yy=y*.6+(o.gy-y*.6)*(k+.4)/M,xx=x+pw*(.5+.52*Math.sin(k*1.9+i));s+=C(xx,yy,7.5*u,k%2?'#5DB45A':'#79C96A')+C(xx+4*u,yy+5*u,5*u,'#4FA352');if(k%2===0)s+=flw(xx,yy,(p?4.4:6.4)*u,cs[(k/2+i*2)%5|0])}});
 // 上面的木梁（中間高起來）
 const b0=y*.5,bm=y*.16,bh=(p?15:low?13:24)*u;const top=`M${n(bx-4*u)} ${n(b0)}Q${n(W*.5)} ${n(bm*2-b0)} ${n(W-bx+4*u)} ${n(b0)}`;s+=P(`${top}V${n(b0+bh)}Q${n(W*.5)} ${n(bm*2-b0+bh)} ${n(bx-4*u)} ${n(b0+bh)}Z`,g('#F0C594','#CC9059'))+L(`M${n(bx)} ${n(b0+bh*.28)}Q${n(W*.5)} ${n(bm*2-b0+bh*.28)} ${n(W-bx)} ${n(b0+bh*.28)}`,'#FFFFFF',1.8*u,OP(.45));
 const at=t=>{const x=bx+(W-2*bx)*t;return [x,(1-t)*(1-t)*b0+2*t*(1-t)*(bm*2-b0)+t*t*b0]};const F=p?9:15;for(let i=0;i<=F;i++){const t=.03+i/F*.94;if(Math.abs(t-.5)<(p?.13:.06))continue;const [x,yy]=at(t);s+=C(x,yy,(p?6:9)*u,i%2?'#5DB45A':'#7CCB6A')+C(x+6*u,yy+3*u,(p?4.6:7)*u,'#4FA352');if(i%2)s+=flw(x,yy-1*u,(p?4.2:6.6)*u,cs[i%5])}
 // 旗子掛在梁下面
 s+=rope(bx+pw,W*.5,b0+bh*.9,(p?-6:-12)*u,p?6:9,(x,yy,i)=>flagT(x,yy+1,(p?.95:1.35)*u,cs[i%5]))+rope(W*.5,W-bx-pw,b0+bh*.9,(p?-6:-12)*u,p?6:9,(x,yy,i)=>flagT(x,yy+1,(p?.95:1.35)*u,cs[(i+2)%5]));
 // 中間：小屋形狀的招牌，上面一顆星星
 const [mx,my]=at(.5);const k=(p?.62:low?.62:1)*u;s+=T(mx,my+bh*.5,k,C(0,-6,60,GW('#FFE98A',N?.9:.5))+P('M-44 14V-14L0 -46L44 -14V14Q44 22 36 22H-36Q-44 22 -44 14Z',g('#FF9A8A','#E8655A'))+P('M-34 12V-9L0 -34L34 -9V12Q34 15 31 15H-31Q-34 15 -34 12Z','#FFF8E6')+P(star?star(0,-6,17):'M0 -24L5 -11L19 -11L8 -3L12 10L0 2L-12 10L-8 -3L-19 -11L-5 -11Z','#FFC93A')+E(-5,-11,4,2.6,'#FFFFFF',OP(.8)));
 return s};
function park(el,W,H,geo,night){return into(el,'park'+(night?'n':'d')+[geo.hy,geo.gy,geo.cx||0].map(Math.round).join(),W,H,async(x,w,h,d)=>{const o=Object.assign({night},geo);const p=w<h*1.05;
 await put(x,svgOf(skyF,w,h,o),w,h,d,()=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,night?'#2A2F86':'#7CCBF6');g.addColorStop(1,night?'#8E7FD0':'#EAF7FF');x.fillStyle=g;x.fillRect(0,0,w,h)});
 const c=p?w/8.5:h<370?h/6.2:w/15;hedge(x,c*.2,geo.hy+c*.42,w-c*.4,geo.gy-geo.hy,c,d);
 if(night){x.save();x.globalCompositeOperation='source-atop';x.globalAlpha=.42;x.fillStyle='#1E2470';x.fillRect(0,geo.hy-c*.2,w,h);x.restore()}
 await put(x,svgOf(lawnF,w,h,o),w,h,d,()=>{x.fillStyle=night?'#4F8A70':'#8FD67E';x.fillRect(0,geo.gy,w,h-geo.gy)});await put(x,svgOf(gateF,w,h,o),w,h,d)})}

/* ---------- 2. 地方卡 ---------- */
const WHO={forest:'bunny',sea:'frog',ice:'penguin',candy:'kitten',space:'monkey'};
function place(el,k,W,H,api){return into(el,'pl'+k,W,H,async(x,w,h,d)=>{const M=G.MAZEART33,DR=D();const T=M&&M.theme?M.theme(k,0):null;if(!T){x.fillStyle={forest:'#BFE8A0',sea:'#9BD8EE',ice:'#DCEBFA',candy:'#FFD6E6',space:'#6A5CC8'}[k];x.fillRect(0,0,w,h);const im=await DR.img(DR.A.house(true),w*d*.5,w*d*.5);if(im)x.drawImage(im,w*.25,h-w*.5,w*.5,w*.5);return}
 // 兩排的小迷宮：彎來彎去走到小屋
 const c0=h/3.86;const n=Math.max(4,Math.min(8,Math.floor(w/c0-.42)));const c=Math.min(w/(n+.52),h/3.78),X0=(w-n*c)/2,Y0=h-2*c-c*.3;const open=new Array(n*2).fill(0),J=(a,b)=>{const q=b===a+1?[2,8]:[4,1];open[a]|=q[0];open[b]|=q[1]};const at=(i,j)=>j*n+i;J(at(0,0),at(0,1));for(let i=1;i<n;i++)J(at(i,0),at(i,1));for(let i=0;i<n-1;i++)J(at(i,i%2?0:1),at(i+1,i%2?0:1));if(n>5)J(at(n-3,(n-3)%2?1:0),at(n-2,(n-3)%2?1:0));
 const e=n-1;const im=await DR.img(T.bg(Math.round(w),Math.round(h),{x:X0-c*.4,y:Y0-c*.4,w:(n+.8)*c,h:2.6*c}),Math.round(w*d),Math.round(h*d));x.fillStyle=(T.color&&T.color.base)||'#BFE8A0';x.fillRect(0,0,w,h);if(im)x.drawImage(im,0,0,w,h);
 const run=[at(1,1),at(1,0),at(2,0),at(2,1)],opt={cell:c,dpr:d};if(k==='sea')opt.flow=[run];if(k==='ice')opt.ice=run;const b=T.bake({cols:n,rows:2,open},opt),z=b.__mz;
 // 出口的小路
 const hx=X0+(e+.5)*c,fl=(T.color&&T.color.floor)||'#F0D8A4';x.drawImage(b,X0-z.pad,Y0-z.pad,z.w,z.h);x.fillStyle=fl;x.fillRect(hx-c*.3,Y0-c*.34,c*.6,c*.66);if(T.cap){T.cap(x,hx-c*.44,Y0-c*.02,c*.2);T.cap(x,hx+c*.44,Y0-c*.02,c*.2)}
 const S=async(svg,cx,by,sz)=>{const q=await DR.img(svg,Math.round(sz*d),Math.round(sz*d));if(q)x.drawImage(q,cx-sz/2,by-sz,sz,sz)};const C=i=>X0+(i%n+.5)*c,Y=i=>Y0+((i/n|0)+.72)*c;
 await S(T.house(1),Math.min(w-c*.76,hx),Y0+c*.02,c*1.5);
 const g=async(nm,st,i,o)=>S(T.gadget(nm,st,o||{}),C(i),Y(i)+c*.12,c*1.02);
 const fr=async(i,hop)=>{const F=api&&api.friendFrames?api.friendFrames(WHO[k],Math.round(c*1.12)):null;if(F){await F.ready;const q=hop&&F.hop||F.c1||F.idle;const s=c*1.12*1.12;if(q)x.drawImage(q,C(i)-s/2,Y(i)+c*.06-s*.92,s,s)}};
 if(k==='forest'){await g('mushroom','idle',at(2,0));await g('mushroom','idle',at(3,1));await fr(at(1,1))}
 else if(k==='sea'){await fr(at(1,0),1);await S(T.gadget('bubble'),C(at(1,0)),Y(at(1,0))+c*.22,c*1.42)}
 else if(k==='ice'){await fr(at(2,0),1)}
 else if(k==='candy'){await S(T.gadget('gate-red','closed',{dir:'h'}),X0+3*c,Y(at(2,1))+c*.08,c*1.04);await g('button-red','up',at(0,1));await fr(at(1,1))}
 else{await g('portal-yellow','idle',at(0,1));await g('portal-yellow','on',at(3,1));await fr(at(2,0))}
 const tr=(T.treasures||[])[0];if(tr&&n>4)await S(T.treasure(tr.id),C(at(0,0)),Y(at(0,0)),c*.7)})}

/* ---------- 3. 畫到一半的迷宮紙 ---------- */
const crayonG=(c1,c2)=>`<rect x="-9" y="-46" width="18" height="74" rx="4" fill="${c1}"/><rect x="-9" y="-32" width="18" height="44" fill="${c2}"/><path d="M-9 -26H9M-9 6H9" stroke="#fff" stroke-width="2.4" opacity=".8"/><path d="M-8 -46L-3 -62Q0 -66 3 -62L8 -46Z" fill="${c1}"/><rect x="-6" y="-44" width="3.4" height="70" rx="1.7" fill="#fff" opacity=".4"/>`;
const CR=[['#FF7E9E','#FF9FB8'],['#FFB43A','#FFCB6A'],['#5FBF6A','#86D48C'],['#5AA8F0','#8AC6F8'],['#A07AE8','#BEA2F4'],['#FF8A5A','#FFAE88']];
const crayon=(i=0,a='')=>`<svg viewBox="-14 -70 28 104" ${a} aria-hidden="true">${crayonG(...CR[i%6])}</svg>`;
const paperSVG=(W,H)=>{const u=Math.min(W/300,H/200),pw=Math.min(W*.8,H*1.18),ph=H*.88,cx=W*.47,cy=H*.53,q=pw/200,v=ph/140;const w=(d1,c='#4FB05A',s=8)=>`<path d="${d1}" stroke="${c}" stroke-width="${s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d1}" stroke="#fff" stroke-width="${s*.3}" fill="none" stroke-linecap="round" stroke-dasharray="2 9" opacity=".55"/>`;
 return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="mpw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3CC9C"/><stop offset="1" stop-color="#DDA972"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#mpw)"/>${[.2,.45,.7,.93].map((k,i)=>`<path d="M0 ${H*k}Q${W*.3} ${H*(k-.02)} ${W*.55} ${H*k}T${W} ${H*(k+.01)}" stroke="#C99258" stroke-width="2" fill="none" opacity="${.35+i*.05}"/>`).join('')}
 <g transform="translate(${cx} ${cy}) rotate(-4)"><rect x="${-pw/2+4}" y="${-ph/2+6}" width="${pw}" height="${ph}" rx="6" fill="#7A4A1E" opacity=".22"/><rect x="${-pw/2}" y="${-ph/2}" width="${pw}" height="${ph}" rx="6" fill="#FFFEF8"/><g transform="scale(${q} ${v})"><path d="M-88 34H-40V-6H4V34H40" stroke="#FFE7B0" stroke-width="19" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
 ${w('M-94 -58H94M-94 -58V18M-94 52H64M94 -58V-10')}${w('M-58 -58V-24M-58 14V-6M-22 -26H22V-58M-22 10V52M58 -24V8M22 -6V14','#5FBF6A',8)}${w('M58 8H40','#8FD592',7)}
 <path d="M-80 34L-66 34M-54 34V22M-40 -6H-30M-10 -6H0M4 10V20" stroke="#F0A85A" stroke-width="3.4" stroke-dasharray="1 8" stroke-linecap="round" fill="none"/>
 <g transform="translate(76 26)"><path d="M-16 20V-2L0 -17L16 -2V20Z" fill="none" stroke="#FF7E9E" stroke-width="4.6" stroke-linejoin="round"/><path d="M-5 20V8H5V20" fill="none" stroke="#A07AE8" stroke-width="4"/></g><g transform="translate(-80 -38)"><circle r="8" fill="none" stroke="#FFB43A" stroke-width="4"/><path d="M0 -15V-12M0 12V15M-15 0H-12M12 0H15M-10 -10L-8 -8M10 10L8 8M10 -10L8 -8M-10 10L-8 8" stroke="#FFB43A" stroke-width="3.4" stroke-linecap="round"/></g><path d="M40 -40Q34 -50 28 -44Q24 -36 40 -27Q56 -36 52 -44Q46 -50 40 -40Z" fill="#FFB3C8"/></g></g>
 <g transform="translate(${cx+pw*.16} ${cy+ph*.22}) rotate(38) scale(${u*.92})">${crayonG(...CR[2])}</g><g transform="translate(${W*.93} ${H*.34}) rotate(14) scale(${u*.86})">${crayonG(...CR[0])}</g><g transform="translate(${W*.935} ${H*.78}) rotate(-24) scale(${u*.86})">${crayonG(...CR[3])}</g></svg>`};
function paper(el,W,H){return into(el,'paper',W,H,async(x,w,h,d)=>put(x,paperSVG(w,h),w,h,d))}

/* ---------- 4. 畫畫牆 ---------- */
const wallF=(K,W,H,o)=>{const {P,E,C,L,T,R,G:g,GX,OP,SH,rng,sky,sun,cloud,hill,tree,cherry,flower,tuft,flw,n,lt,dk}=K,p=W<H*1.05,low=H<370,u=p?W/390:low?H/330:W/1088,fy=o.fy,gy=o.gy;let s=sky(W,H,'#86CFF6','#CDECFB','#FFF6E2')+sun(W*.9,fy*.5,11*u+5)+cloud(W*.18,fy*.55,.8*u)+cloud(W*.6,fy*.4,.62*u,.9)+cherry(W*.06,fy+16*u,1.5*u)+tree(W*.95,fy+18*u,1.6*u);
 // 木板圍籬
 const bw=(p?40:low?40:58)*u,N=Math.ceil(W/bw),B=['#FFE6C2','#FFDDB2','#FFE9CC','#FBD8AA'];const r=rng(5);for(let i=0;i<N;i++){const x=i*W/N,w=W/N,t=fy-(i%2?0:5*u);s+=P(`M${n(x+1)} ${n(gy+4)}V${n(t+w*.28)}Q${n(x+w/2)} ${n(t-w*.12)} ${n(x+w-1)} ${n(t+w*.28)}V${n(gy+4)}Z`,g(B[i%4],dk(B[i%4],.07)))+L(`M${n(x+w-1)} ${n(t+w*.3)}V${n(gy)}`,'#D9A978',1.6*u,OP(.7));for(let k=0;k<3;k++)s+=L(`M${n(x+w*(.25+r()*.4))} ${n(t+(gy-t)*(.15+r()*.75))}q${n(2*u)} ${n(8*u)} 0 ${n(16*u)}`,'#E0B488',1.4*u,OP(.7))}
 s+=R(0,fy+(gy-fy)*.06,W,7*u,'#E9BE8C',0,OP(.8))+R(0,gy-(gy-fy)*.07,W,7*u,'#E0B07A',0,OP(.8));
 // 顏料點點、蠟筆畫的小圖
 const cs=['#FF9FB8','#FFD25A','#8FD0F8','#A4DE92','#C3AAF6'];for(let i=0;i<(p?9:16);i++){const x=r()*W,y=fy+(gy-fy)*(.1+r()*.84),z=(3+r()*7)*u;s+=C(x,y,z,cs[i%5],OP(.5))+C(x+z*1.5,y+z*.7,z*.36,cs[i%5],OP(.5))+C(x-z*1.2,y-z,z*.28,cs[i%5],OP(.5))}
 // 繩子
 for(const y of o.ropes)s+=L(`M-6 ${n(y-5*u)}Q${n(W*.5)} ${n(y+9*u)} ${n(W+6)} ${n(y-5*u)}`,'#A8744A',3*u+.6)+L(`M-6 ${n(y-6*u)}Q${n(W*.5)} ${n(y+8*u)} ${n(W+6)} ${n(y-6*u)}`,'#E2B07C',1.2*u);
 // 草地
 s+=P(`M-10 ${n(gy+4*u)}Q${n(W*.3)} ${n(gy-7*u)} ${n(W*.55)} ${n(gy+3*u)}T${n(W+10)} ${n(gy)}V${n(H+6)}H-10Z`,g('#B6E892','#7CCB6E'));for(let i=0;i<(p?12:26);i++){const x=r()*W,t=r();s+=i%3?flower(x,gy+(H-gy)*(.3+t*.66),(.8+t*.6)*Math.max(.8,u),cs[i%5]):tuft(x,gy+(H-gy)*(.3+t*.66),Math.max(.8,u))}
 // 顏料桶、畫架
 const pot=(x,y,k,c)=>T(x,y,k,SH(0,1,17,3)+P('M-14 -24H14L11 0H-11Z',g('#FFFFFF','#DCE4F2'))+E(0,-24,14,4.6,'#C6D0E4')+E(0,-24,11.4,3.4,c)+P('M-11 -23Q-12 -12 -7 -12Q-5 -12 -5.4 -21Z',c));
 if(o.easel){const k=o.ek*1;s+=T(o.ex,H-6*u,k,SH(0,1,40,5)+L('M-24 0L-6 -112M24 0L6 -112M0 -6L0 -100','#B97F48',6)+R(-34,-92,68,54,'#FFFFFF',3)+R(-34,-92,68,54,'#FFFDF6',3)+R(-40,-38,80,7,'#C98F55',3)+L('M-24 -52Q-14 -78 -2 -60T22 -72','#FF8FB8',5)+C(16,-54,6,'#FFD25A')+C(-20,-76,5,'#8FD0F8'))}
 for(const q of o.pots||[])s+=pot(q[0],q[1],q[2]*u,q[3]);return s};
function wall(el,W,H,o){return into(el,'wall'+JSON.stringify(o),W,H,async(x,w,h,d)=>put(x,svgOf(wallF,w,h,o),w,h,d,()=>{x.fillStyle='#FFE6C2';x.fillRect(0,0,w,h);x.fillStyle='#8FD67E';x.fillRect(0,o.gy,w,h-o.gy)}))}

/* ---------- 5. 小東西 ---------- */
const shelf=(c,r)=>{const W=c*50+22,H=r*50+34;let s=`<ellipse cx="${W/2}" cy="${H-2}" rx="${W*.48}" ry="4" fill="#3A2A5A" opacity=".2"/><rect x="4" y="16" width="${W-8}" height="${H-20}" rx="9" fill="#B77B46"/><rect x="11" y="22" width="${W-22}" height="${H-33}" rx="4" fill="#8E5A30"/><rect x="11" y="22" width="${W-22}" height="${H-33}" rx="4" fill="#FFE9C8" opacity=".78"/>`;for(let i=1;i<=r;i++){const y=22+i*50-6;s+=`<rect x="9" y="${y-3}" width="${W-18}" height="4" fill="#8E5A30" opacity=".22"/><rect x="7" y="${y}" width="${W-14}" height="9" rx="3" fill="#D59A60"/><rect x="7" y="${y}" width="${W-14}" height="3.4" rx="1.7" fill="#F2C28E"/>`}
 s+=`<path d="M0 20Q${W/2} -12 ${W} 20Q${W} 25 ${W-6} 25H6Q0 25 0 20Z" fill="#D9A066"/><path d="M8 18Q${W/2} -7 ${W-8} 18" stroke="#F6CC9A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${W/2} 3l2.6 5.4 6 .8-4.4 4.2 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9-4.4-4.2 6-.8Z" fill="#FFD25A"/>`;return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`};
const lamp=(on)=>`<svg viewBox="0 0 100 220" aria-hidden="true"><defs><radialGradient id="mlg"><stop offset="0" stop-color="#FFF6B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE98A" stop-opacity="0"/></radialGradient></defs><ellipse cx="50" cy="213" rx="30" ry="5" fill="#3A2A5A" opacity=".2"/>${on?'<circle cx="50" cy="52" r="50" fill="url(#mlg)"/>':''}<rect x="45" y="84" width="10" height="122" rx="4" fill="#7A6AB8"/><rect x="47" y="86" width="3" height="118" rx="1.5" fill="#fff" opacity=".35"/><path d="M32 212Q34 198 44 198H56Q66 198 68 212Z" fill="#6A5AA8"/><path d="M36 88H64L59 80H41Z" fill="#6A5AA8"/><path d="M45 118Q24 112 24 128M55 118Q76 112 76 128" stroke="#7A6AB8" stroke-width="5" fill="none" stroke-linecap="round"/>${[[24,130,'#FF9FB8'],[76,130,'#FFD25A']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="#6CC46A"/><circle cx="${x-3}" cy="${y+1}" r="4" fill="${c}"/><circle cx="${x+4}" cy="${y-2}" r="4" fill="${c}"/>`).join('')}<circle cx="50" cy="50" r="35" fill="#6A5AA8"/><circle cx="50" cy="50" r="30" fill="${on?'#34398F':'#8FD4FF'}"/>${on?'<path d="M58 28Q36 32 36 52Q38 72 60 73Q42 82 30 68Q20 54 28 40Q40 24 58 28Z" fill="#FFE98A"/><circle cx="65" cy="42" r="3" fill="#FFF6C8"/><circle cx="66" cy="58" r="2.2" fill="#FFF6C8"/>':'<circle cx="50" cy="50" r="13" fill="#FFE27A"/><path d="M50 26V32M50 68V74M26 50H32M68 50H74M33 33L37 37M63 63L67 67M67 33L63 37M37 63L33 67" stroke="#FFE27A" stroke-width="5" stroke-linecap="round"/>'}<path d="M34 17Q50 6 66 17L62 22H38Z" fill="#8A7AC8"/><circle cx="50" cy="9" r="4" fill="#FFD25A"/></svg>`;
const peg=c=>`<svg viewBox="0 0 20 40" aria-hidden="true"><path d="M4 2H9V38H6Q4 38 4 36Z" fill="${c}"/><path d="M11 2H16V36Q16 38 14 38H11Z" fill="${c}"/><rect x="2" y="13" width="16" height="6" rx="3" fill="#9AA6BC"/><rect x="5" y="4" width="2" height="30" fill="#fff" opacity=".45"/></svg>`;
G.MZMENU34={into,park,place,paper,wall,shelf,lamp,crayon,peg,CR,WHO,paperSVG,RC};
})(window);
