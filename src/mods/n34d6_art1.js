/* ================= 3.3 選單升級：五個小遊戲的場景和卡片圖（n34d6_art1.js：雨林、攝影小站；n34d6_art2.js：腳踏車店、書房、牙醫小站），D33 —— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * window.M6ART：reg(遊戲,{圖名:(K,W,H,o)=>svg 內容},{圖名:(K,W,H,o)=>文字})；render／text 給 n34d6_menu.js 用。
 * K＝MENU34.K（E33 的零件）；角色、動物用遊戲裡原本畫好的（src.fr／zoo／dent…）。圖裡不印中文字；要認的數字、字母另外疊一層，用遊戲的字型。 */
(function(G){'use strict';
const S={},X={};
// 把一整張 svg 放進場景的某個位置
const nest=(svg,x,y,w,h,flip,ex='')=>{svg=String(svg||'');if(!svg)return '';const vb=(svg.match(/viewBox="([^"]*)"/)||[])[1]||'0 0 100 100';const s=svg.replace(/^\s*<svg[^>]*>/,`<svg x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="${vb}" overflow="visible"${ex}>`);return flip?`<g transform="translate(${(2*x+w).toFixed(1)} 0) scale(-1 1)">${s}</g>`:s};
// 站在 (x,y) 的朋友，h＝高
const src={fr:()=>'',zoo:()=>'',dent:()=>'',germ:()=>'',chair:()=>'',dentBG:()=>'',monkey:()=>'',map:()=>null};
const A={nest,fr:(k,x,y,h,f)=>nest(src.fr(k),x-h/2,y-h*.93,h,h,f),zoo:(k,s,x,y,h,f)=>nest(src.zoo(k,s),x-h/2,y-h*.92,h,h,f)};
const tx=(x,y,s,t,c='#5A2E12',st='#FFFFFF',w=.16)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${s.toFixed(1)}" text-anchor="middle" font-weight="800" fill="${c}"${st?` stroke="${st}" stroke-width="${(s*w).toFixed(1)}" stroke-linejoin="round" paint-order="stroke"`:''}>${t}</text>`;
G.M6ART={src,A,tx,nest,reg(g,s,t){S[g]=Object.assign(S[g]||{},s);X[g]=Object.assign(X[g]||{},t||{})},has:(g,n)=>!!(S[g]&&S[g][n]),render:(K,g,n,W,H,o)=>(w,h)=>{const f=S[g]&&S[g][n];return f?f(K,w,h,o||{}):''},text:(K,g,n,W,H,o)=>{const f=X[g]&&X[g][n];return f?f(K,W,H,o||{}):''}};

/* ================= 雨林盪藤蔓：雨林樹屋 ================= */
const V={};
V.ban=(K,x,y,s,r=0)=>K.T(x,y,s,K.P('M-3 0Q-11 13 -3 28Q1 34 6 31Q9 29 7 26Q0 14 5 1Z',K.G('#FFE66B','#FFC52E'))+K.P('M-3 0Q-11 13 -3 28Q1 34 6 31Q-3 24 0 1Z','#F2AE1E',K.OP(.45))+K.L('M-3.4 7Q-6.4 15 -2 24','#FFF6B8',1.8,K.OP(.9))+K.R(-3.4,-4,8.6,6,'#8A9A3A',2)+K.C(5,30.6,2,'#8A5A2A'),r);
// 一串十根：下排五根、上排五根
V.bunch=(K,x,y,s)=>K.T(x,y,s,[-46,-24,0,24,46].map(r=>V.ban(K,r*.12,2,.82,-r*.86)).join('')+[-58,-30,0,30,58].map(r=>V.ban(K,r*.16,7,1.02,-r*.86)).join('')+K.P('M-9 6Q-10 -8 0 -10Q10 -8 9 6Q0 11 -9 6Z',K.G('#A9B24A','#7E8C34'))+K.L('M-5 0Q0 3 5 0','#C9D06A',1.6));
V.pair=(K,x,y,s)=>K.T(x,y,s,V.ban(K,-3,1,1,17)+V.ban(K,3,1,1,-17)+K.P('M-7 3Q-7 -7 0 -8Q7 -7 7 3Q0 7 -7 3Z',K.G('#A9B24A','#7E8C34')));
V.leaf=(K,x,y,s,r,c='#5FBE58')=>K.T(x,y,s,K.P('M0 0Q-13 -12 0 -34Q13 -12 0 0Z',K.G(K.lt(c,.25),c))+K.L('M0 -2V-28M0 -10L-5 -15M0 -10L5 -15M0 -18L-4 -23M0 -18L4 -23',K.dk(c,.14),1.2,K.OP(.6)),r);
V.vine=(K,x,y0,y1,u,sd=1)=>{const r=K.rng(sd*97+5);let s=K.L(`M${K.n(x)} ${K.n(y0)}Q${K.n(x+4*u)} ${K.n((y0+y1)/2)} ${K.n(x)} ${K.n(y1)}`,'#4E8E3A',3.6*u)+K.L(`M${K.n(x-.8*u)} ${K.n(y0)}Q${K.n(x+3*u)} ${K.n((y0+y1)/2)} ${K.n(x-.8*u)} ${K.n(y1)}`,'#8CCB62',1.2*u);const m=Math.max(1,Math.round((y1-y0)/(22*u)));for(let i=0;i<m;i++){const t=(i+.5+r()*.3)/m;s+=V.leaf(K,x+3.4*u*Math.sin(t*3.1),y0+(y1-y0)*t,.42*u,i%2?64:-64,i%3?'#66C15C':'#4FAE55')}return s};
// 大片的龜背葉
V.mon=(K,x,y,s,r,c='#3FA05A')=>K.T(x,y,s,K.L('M0 0Q-2 -20 0 -40',K.dk(c,.12),3)+K.P('M0 -18Q-34 -20 -36 -50Q-34 -78 0 -92Q34 -78 36 -50Q34 -20 0 -18Z',K.G(K.lt(c,.28),c))+[[-36,-52,-14,-50],[-33,-70,-12,-62],[-27,-32,-12,-38],[36,-52,14,-50],[33,-70,12,-62],[27,-32,12,-38]].map(([a,b,d,e])=>K.P(`M${a} ${b-3}L${d} ${e}L${a} ${b+4}Z`,K.dk(c,.24))).join('')+K.L('M0 -20V-86M0 -40L-16 -46M0 -40L16 -46M0 -58L-18 -66M0 -58L18 -66',K.lt(c,.42),1.6,K.OP(.8)),r);
V.trunk=(K,x,w,y0,y1,u,fl)=>{let s=K.P(`M${K.n(x-w*.5)} ${K.n(y0)}Q${K.n(x-w*.36)} ${K.n((y0+y1)/2)} ${K.n(x-w*.46)} ${K.n(y1-26*u)}Q${K.n(x-w*.6)} ${K.n(y1-6*u)} ${K.n(x-w*1.05)} ${K.n(y1+6*u)}H${K.n(x+w*1.05)}Q${K.n(x+w*.6)} ${K.n(y1-6*u)} ${K.n(x+w*.46)} ${K.n(y1-26*u)}Q${K.n(x+w*.36)} ${K.n((y0+y1)/2)} ${K.n(x+w*.5)} ${K.n(y0)}Z`,K.GX('#B98052','#8E5A36'));for(let i=0;i<5;i++){const q=x+w*(-.28+i*.14);s+=K.L(`M${K.n(q)} ${K.n(y0+20*u+i%2*30*u)}Q${K.n(q+5*u)} ${K.n((y0+y1)/2)} ${K.n(q-3*u)} ${K.n(y1-30*u)}`,i%2?'#7A4A2A':'#D09A6A',2.2*u,K.OP(.4))}const m=Math.round((y1-y0)/(74*u));for(let i=0;i<m;i++){const yy=y0+(y1-y0)*(i+.5)/m;s+=K.C(x+(i%2?-1:1)*w*.34,yy,7*u,'#7CC46A')+K.C(x+(i%2?-1:1)*w*.42,yy+6*u,5*u,'#5DB25A')}return s};
// 樹屋：平台、葉子屋頂、圓窗、梯子、燈籠
V.hut=(K,x,y,s)=>K.T(x,y,s,K.R(-66,8,7,62,'#9A6440',2)+K.R(56,8,7,62,'#9A6440',2)+K.L('M-58 66L-20 12M54 66L20 12','#A8743E',4)+K.R(-78,0,156,11,K.G('#DDA468','#B87C44'),4)+[-60,-40,-20,0,20,40,60].map(q=>K.R(q-.8,1,1.6,9,'#8E5A30',0,K.OP(.5))).join('')+K.R(-46,-62,92,62,K.G('#F2CD98','#DDA96C'),4)+[-50,-38,-26,-14].map(q=>K.R(-46,q,92,1.6,'#B87C44',0,K.OP(.45))).join('')
 +K.P('M-17 0V-28Q0 -44 17 -28V0Z','#8A5432')+K.P('M-13 0V-26Q0 -38 13 -26V0Z','#A86C42')+K.C(8,-14,1.8,'#FFD25A')+[-32,32].map(q=>K.C(q,-34,10,'#8A5432')+K.C(q,-34,7.6,'#FFE9A0')+K.L(`M${q} -42V-26M${q-8} -34H${q+8}`,'#8A5432',1.6)).join('')
 +[0,1,2].map(i=>{const w=70-i*17,yy=-56-i*17;let q='';const m=9-i*2;for(let k=0;k<m;k++){const xx=-w+2*w*(k+.5)/m;q+=K.P(`M${K.n(xx-w/m*1.25)} ${yy-13}Q${K.n(xx-w/m*1.2)} ${yy+9} ${K.n(xx)} ${yy+13}Q${K.n(xx+w/m*1.2)} ${yy+9} ${K.n(xx+w/m*1.25)} ${yy-13}Z`,(k+i)%2?'#5DB45A':'#7CCB6A')}return K.R(-w*.92,yy-16,w*1.84,14,'#4FA352',6)+q}).join('')+K.C(0,-108,7,'#7CCB6A')+K.flw(0,-112,7,'#FF8FB8')
 +K.L('M-78 -2V-22M-60 -2V-22M60 -2V-22M78 -2V-22M-80 -21H-56M56 -21H80','#A8743E',4)+K.lantern(-68,-20,.62,'#FFB04A')+K.lantern(68,-20,.62,'#FF8FB0'));
V.fall=(K,x,y0,y1,w,u)=>K.P(`M${K.n(x-w*1.5)} ${K.n(y0)}Q${K.n(x-w*1.3)} ${K.n(y0-16*u)} ${K.n(x-w*.5)} ${K.n(y0-12*u)}H${K.n(x+w*.6)}Q${K.n(x+w*1.6)} ${K.n(y0-14*u)} ${K.n(x+w*1.9)} ${K.n(y0+8*u)}L${K.n(x+w*2.3)} ${K.n(y1)}H${K.n(x-w*2.1)}Z`,K.G('#9FB79A','#86A98A'))+K.P(`M${K.n(x-w*.5)} ${K.n(y0-8*u)}H${K.n(x+w*.5)}L${K.n(x+w*.72)} ${K.n(y1)}H${K.n(x-w*.7)}Z`,K.G('#FFFFFF','#A9E2F6','#D6F4FC'))+[-.3,0,.28].map((q,i)=>K.L(`M${K.n(x+w*q)} ${K.n(y0+4*u)}L${K.n(x+w*q*1.4)} ${K.n(y1-8*u)}`,'#FFFFFF',2.4*u,K.OP(.8)+` stroke-dasharray="${K.n(18*u)} ${K.n(9+i*4)}"`)).join('')+K.E(x,y1,w*1.15,8*u,'#FFFFFF',K.OP(.85));
/* o：{by 橫枝高度, xs 掛卡片的 x, top 卡片上緣, gy 地面, hut:[x,y,s], fall:[x,y0,y1]} */
const vineBG=(K,W,H,o)=>{const {sky,C,E,P,L,R,G,GW,OP,n,rng,flw,fern,T,SH,flower,tuft}=K,p=W<H,low=H<330,u=p?W/390:low?H/300:W/1088,g=o.gy;let s=sky(W,H,'#A9E6DC','#DDF6D8','#FFF9DC')+C(W*.68,H*.1,150*u,GW('#FFF6C0',.95));const r=rng(17);
 const mass=(y,z,c,m,sd)=>{const q=rng(sd);let a='';for(let i=0;i<=m;i++)a+=C(W*i/m+(q()-.5)*20*u,y+(q()-.5)*22*u,z*(.8+q()*.5)*u,i%2?c:K.lt(c,.12));return R(0,y,W,H-y,c)+a};
 s+=mass(H*.34,p?46:62,'#BDE8C4',p?6:11,3)+V.fall(K,o.fall[0],o.fall[1],o.fall[2],(p?17:30)*u,u)+mass(H*(p?.6:.62),p?34:48,'#8FD39A',p?7:13,8);
 for(let i=0;i<(p?4:7);i++){const x=W*(.08+i/(p?4:7)+r()*.04),w=(9+r()*7)*u;s+=R(x,H*.1,w,g-H*.1,'#9CCB95',w*.3,OP(.75))+C(x+w/2,H*.13,36*u,'#A2DCA6')+C(x+w/2+26*u,H*.17,26*u,'#93D29B')}
 s+=[0,1,2].map(i=>P(`M${n(W*(.5+i*.12))} 0L${n(W*(.56+i*.13))} 0L${n(W*(.4+i*.13))} ${n(H)}L${n(W*(.26+i*.13))} ${n(H)}Z`,'#FFFBE0',OP(.2))).join('');
 // 地面
 s+=P(`M-10 ${n(g+4*u)}Q${n(W*.28)} ${n(g-12*u)} ${n(W*.56)} ${n(g+2*u)}T${n(W+10)} ${n(g-4*u)}V${n(H+6)}H-10Z`,G('#8FD67C','#58B25C'))+P(`M${n(W*.3)} ${n(H+6)}Q${n(W*.4)} ${n(g+10*u)} ${n(W*.62)} ${n(g+2*u)}Q${n(W*.6)} ${n(g+(H-g)*.6)} ${n(W*.72)} ${n(H+6)}Z`,G('#F6E3B4','#E6C98C'));
 s+=K.tufts(W,H,g+8*u,1.4*Math.max(.8,u),'#3F9C50',9,.7)+K.flws(W,H,g+12*u,1.3*Math.max(.8,u),['#FF8FB8','#FFD24D','#FFFFFF','#FF9A5A'],5,.9);
 // 兩棵大樹、上面的橫枝
 const tw=(p?30:low?34:66)*u;s+=V.trunk(K,p?W*.015:W*.028,tw,-10,g+16*u,u)+V.trunk(K,p?W*.985:W*.972,tw*1.1,-10,g+20*u,u);
 if(o.hut)s+=V.hut(K,o.hut[0],o.hut[1],o.hut[2]);
 const b=o.by,bh=(p?15:low?12:22)*u;s+=P(`M-10 ${n(b-bh*.6)}Q${n(W*.25)} ${n(b+bh*.5)} ${n(W*.5)} ${n(b-bh*.2)}T${n(W+10)} ${n(b-bh*.4)}V${n(b+bh*.8)}Q${n(W*.75)} ${n(b+bh*1.5)} ${n(W*.5)} ${n(b+bh*.9)}T-10 ${n(b+bh*.7)}Z`,G('#C28A5A','#8E5A36'))+L(`M-10 ${n(b-bh*.3)}Q${n(W*.25)} ${n(b+bh*.8)} ${n(W*.5)} ${n(b+bh*.1)}T${n(W+10)} ${n(b-bh*.1)}`,'#E2B384',2.2*u,OP(.6));
 // 頭頂的葉子
 const top=(y,c,m,z,sd)=>{const q=rng(sd);let a='';for(let i=0;i<=m;i++)a+=C(W*i/m+(q()-.5)*16*u,y+(q()-.5)*14*u,z*(.75+q()*.5)*u,q()>.5?c:K.lt(c,.1));return a};s+=top(-6*u,'#4FAE5C',p?9:18,p?26:44,5)+top(-14*u,'#6CC468',p?8:16,p?24:40,12);
 for(let i=0;i<(p?7:15);i++){const x=W*(i+.5)/(p?7:15);s+=V.leaf(K,x,b+(i%2?-2:6)*u,(p?.62:1)*u,i%2?150:200,i%3?'#66C15C':'#4FAE55')}
 for(let i=0;i<(p?4:8);i++){const x=W*(i+.7)/(p?4:8);s+=flw(x,b+(i%2?3:-5)*u,(p?5:8)*u,['#FF8FB8','#FFB04A','#FF7A9A','#FFFFFF'][i%4])}
 // 掛卡片的藤蔓
 for(const [x,y] of o.xs||[])s+=V.vine(K,x,b+bh*.5,y+4*u,(p?.8:1.05)*u,Math.round(x));
 // 前面的大葉子
 const q=(p?.9:low?.72:1.5)*u;s+=V.mon(K,-2*u,H+14*u,q,24,'#3FA05A')+V.mon(K,30*u*(p?1:1.8),H+20*u,q*.8,44,'#5DB866')+V.mon(K,W+2*u,H+14*u,q,-24,'#46A860')+V.mon(K,W-32*u*(p?1:1.8),H+20*u,q*.76,-46,'#6CC46A');
 s+=T(W*(p?.24:.2),H-6*u,(p?.9:1.4)*u,SH(0,0,10,2)+R(-4,-12,8,12,'#FFF3DC',3)+P('M-13 -11Q-12 -25 0 -25Q12 -25 13 -11Q0 -7 -13 -11Z',G('#FF8A7E','#E8584E'))+C(-5,-17,2.4,'#FFFFFF')+C(4,-20,2,'#FFFFFF')+C(6,-13,1.6,'#FFFFFF'));
 return s};
// 卡片：三條藤蔓，一眼看出一根、一大串、一對
const PALV={one:['#C9F0E0','#EAFBDC','#8FD67C','#5FB860'],ten:['#FFE3A8','#FFF6D6','#B6D86A','#86BE58'],two:['#BFE4FA','#E6F8F4','#7CCFA0','#4FB08A'],beat:['#CFC4F6','#F4E6FA','#8FCB8A','#5FAE70']};
const vgeo=(W,H)=>{const w=W/H>1.55;const k=Math.min(W*.3,H*(w?.66:.56));return {w,xs:w?[.2,.5,.8]:[.19,.5,.81],y0:H*(w?.24:.3),k,ys:[0,.1,.02]}};
const vcard=kind=>(K,W,H,o)=>{const {sky,C,P,G,n,rng,L,OP}=K,c=PALV[kind],g=vgeo(W,H),u=H/160;let s=sky(W,H,c[0],c[1]);const r=rng(kind.length*7+2);for(let i=0;i<8;i++)s+=C(W*i/7,H*.64+r()*12*u,(20+r()*16)*u,K.lt(c[2],.45));s+=P(`M-5 ${n(H*.82)}Q${n(W*.3)} ${n(H*.74)} ${n(W*.6)} ${n(H*.83)}T${n(W+5)} ${n(H*.8)}V${n(H+4)}H-5Z`,G(c[2],c[3]));for(let i=0;i<Math.round(W/(46*u));i++)s+=K.tuft((i+.5)*46*u,H*.97,1.1*u,K.dk(c[3],.06));
 if(kind==='beat'){const x=W*.44,y=-H*.04,k=g.k/44,a=[-30,0,30];a.forEach((r0,i)=>{s+=`<g transform="rotate(${r0} ${n(x)} ${n(y)})"${i===1?'':OP(.38)}>`+V.vine(K,x,y,H*.32,1.3*u,3)+V.bunch(K,x,H*.34,k*.92)+'</g>'});s+=L(`M${n(W*.12)} ${n(H*.72)}Q${n(x)} ${n(H*1.02)} ${n(W*.76)} ${n(H*.72)}`,'#7A5CE0',3*u,' stroke-dasharray="2 9"')+P(`M${n(W*.12-7*u)} ${n(H*.76)}L${n(W*.12-3*u)} ${n(H*.66)}L${n(W*.12+7*u)} ${n(H*.74)}Z`,'#7A5CE0')+P(`M${n(W*.76+7*u)} ${n(H*.76)}L${n(W*.76+3*u)} ${n(H*.66)}L${n(W*.76-7*u)} ${n(H*.74)}Z`,'#7A5CE0');
  s+=K.T(W*.88,H*.9,1.3*u,K.SH(0,1,17,3)+K.R(-14,-24,28,24,K.GX('#FF9A7A','#E86A54'),4)+L('M-14 -20L-7 -4L0 -20L7 -4L14 -20','#FFF3DC',1.8)+K.E(0,-24,14,5,'#FFF6E4')+K.E(0,-24,11,3.4,'#F2DDB8'));return s+[-10,W*.28,W*.72,W+6].map((x,i)=>V.leaf(K,x,-6*u,1.1*u,i%2?165:195)).join('')}
 g.xs.forEach((q,i)=>{const x=W*q,y=g.y0+H*g.ys[i];s+=V.vine(K,x,-6,y,1.25*u,i+3+kind.length);const k=g.k/38;s+=kind==='one'?V.ban(K,x-1.4*k,y,k*.98):kind==='ten'?V.bunch(K,x,y-1*u,k*(g.w?.8:.66)):V.pair(K,x,y,k*.92)});
 return s+[-4,W*.34,W*.66,W+4].map((x,i)=>V.leaf(K,x,-8*u,1.15*u,i%2?168:192,i%2?'#66C15C':'#4FAE55')).join('')};
const vtext=(nums,kind)=>(K,W,H)=>{const g=vgeo(W,H),fs=Math.min(W*.13,H*.24);return g.xs.map((q,i)=>{const x=W*q,y=H*.935,w=fs*(String(nums[i]).length>1?1.72:1.28);return `<rect x="${(x-w/2).toFixed(1)}" y="${(y-fs*.96).toFixed(1)}" width="${w.toFixed(1)}" height="${(fs*1.2).toFixed(1)}" rx="${(fs*.5).toFixed(1)}" fill="#FFFFFF" stroke="#F2B93A" stroke-width="${(fs*.09).toFixed(1)}"/>`+tx(x,y,fs,nums[i],'#6A3A1A','')}).join('')};
G.M6ART.reg('vine',{bg:vineBG,one:vcard('one'),ten:vcard('ten'),two:vcard('two'),beat:vcard('beat')},{one:vtext([1,2,3]),ten:vtext([10,20,30]),two:vtext([2,4,6])});

/* ================= 小小攝影師：動物園的攝影小站 ================= */
const F={};
F.cam=(K,x,y,s,c='#7A5CE0')=>K.T(x,y,s,K.R(-13,-29,17,9,K.dk(c,.1),4)+K.R(-26,-22,52,36,K.G(K.lt(c,.25),c),9)+K.R(-26,-9,52,7,K.lt(c,.55),0,K.OP(.55))+K.C(0,-4,15,'#FFFFFF')+K.C(0,-4,12,K.GR('#BFE8FF','#3E7FD0'))+K.C(0,-4,6,'#2E4F9A')+K.C(-4,-8,3.4,'#FFFFFF')+K.C(18,-15,3.4,'#FFE27A')+K.R(-22,-19,9,5,'#FFF3C4',2)+K.R(10,-27,8,5,'#FF7A9A',2));
F.tri=(K,x,y,s,c)=>K.T(x,y,s,K.SH(0,1,26,4)+K.L('M0 -46L-20 0M0 -46L20 0M0 -46V2','#8E6A4A',4.4)+K.R(-7,-52,14,8,'#6A5AA8',3)+F.cam(K,0,-66,1,c));
F.paw=(K,x,y,s,c,r=0)=>K.T(x,y,s,K.E(0,3,7,5.6,c)+K.C(-7.4,-3.6,2.9,c)+K.C(-2.8,-7.4,3,c)+K.C(2.8,-7.4,3,c)+K.C(7.4,-3.6,2.9,c),r);
// 觀景窗的四個角
F.vf=(K,x,y,w,h,u,c='#FFFFFF')=>{const q=Math.min(w,h)*.26;const d=`M${K.n(x)} ${K.n(y+q)}V${K.n(y+6*u)}Q${K.n(x)} ${K.n(y)} ${K.n(x+6*u)} ${K.n(y)}H${K.n(x+q)}M${K.n(x+w-q)} ${K.n(y)}H${K.n(x+w-6*u)}Q${K.n(x+w)} ${K.n(y)} ${K.n(x+w)} ${K.n(y+6*u)}V${K.n(y+q)}M${K.n(x+w)} ${K.n(y+h-q)}V${K.n(y+h-6*u)}Q${K.n(x+w)} ${K.n(y+h)} ${K.n(x+w-6*u)} ${K.n(y+h)}H${K.n(x+w-q)}M${K.n(x+q)} ${K.n(y+h)}H${K.n(x+6*u)}Q${K.n(x)} ${K.n(y+h)} ${K.n(x)} ${K.n(y+h-6*u)}V${K.n(y+h-q)}`;return K.R(x,y,w,h,c,8*u,K.OP(.16))+K.L(d,'#5A3AB0',7*u,K.OP(.35))+K.L(d,c,4.4*u)};
F.mag=(K,x,y,s)=>K.T(x,y,s,K.L('M10 10L24 24','#C8783A',7)+K.L('M11 9L23 21','#F0B070',2)+K.C(0,0,14,'#FFC84A')+K.C(0,0,10.6,'#DFF4FF',K.OP(.75))+K.L('M-6 -3Q-4 -7 1 -7.4','#FFFFFF',2.4));
F.ok=(K,x,y,s,c='#4FBF6A')=>K.T(x,y,s,K.C(0,0,10,'#FFFFFF')+K.C(0,0,8.4,c)+K.L('M-4 0.4L-1 3.6L4.4 -3','#FFFFFF',2.6));
F.zebraFence=(K,W,y,u,c='#FFFFFF')=>{let s='';for(let x=-6*u;x<W+10*u;x+=15*u)s+=K.P(`M${K.n(x)} ${K.n(y+4*u)}V${K.n(y-15*u)}L${K.n(x+4*u)} ${K.n(y-20*u)}L${K.n(x+8*u)} ${K.n(y-15*u)}V${K.n(y+4*u)}Z`,c);return K.R(0,y-12*u,W,4*u,K.dk(c,.07))+K.R(0,y-3*u,W,4*u,K.dk(c,.07))+s};
F.balloon=(K,x,y,s,c)=>K.T(x,y,s,K.L('M0 14Q-4 30 2 52','#FFFFFF',1.4,K.OP(.9))+K.E(0,0,12,14.6,K.GR(K.lt(c,.45),c))+K.P('M-3 14H3L0 17.6Z',c)+K.E(-4.4,-5.4,3,4.6,'#FFFFFF',K.OP(.55)));
// 相機造型的小站
F.kiosk=(K,x,y,s)=>{const cs=['#FF8FB0','#FFFFFF'];let aw='';for(let i=0;i<9;i++)aw+=K.P(`M${-72+i*16} -92H${-56+i*16}V-72Q${-64+i*16} -62 ${-72+i*16} -72Z`,cs[i%2]);return K.T(x,y,s,K.SH(0,2,92,8)+K.R(-66,-92,8,92,'#B98052',2)+K.R(58,-92,8,92,'#B98052',2)+K.R(-60,-88,120,52,'#FFF6E0')+K.R(-60,-88,120,10,'#C9A8E8',0,K.OP(.35))
 +[[-44,'#BFE8FF','#8FD67C'],[-16,'#FFE3A8','#F2B96A'],[12,'#D9CCFA','#A48CF0'],[40,'#FFD3E0','#FF9AB8']].map(([q,a,b],i)=>K.T(q,-66+(i%2)*3,1,K.L('M0 -18V-12','#C8A878',1.4)+K.R(-10,-13,20,24,'#FFFFFF',1.6)+K.R(-8,-11,16,14,a,1)+K.E(0,3,8,3.4,b)+K.C(0,-3,3.6,['#C8946A','#FFC84A','#8AA6F0','#FFFFFF'][i]),i%2?5:-4)).join('')
 +K.R(-74,-38,148,40,K.G('#8E74E8','#6A4FC8'),7)+K.R(-74,-38,148,6,'#B9A6F6',3)+K.R(-80,-44,160,10,K.G('#E9B987','#C98F58'),4)+F.paw(K,-58,-15,.9,'#C9BAFB',-12)+F.paw(K,58,-15,.9,'#C9BAFB',12)+F.paw(K,0,-15,.9,'#C9BAFB')
 +K.R(-80,-98,160,9,K.G('#FFB3CB','#F27CA0'),4)+aw+K.R(-34,-132,68,38,K.G('#A48CF0','#7A5CE0'),9)+K.R(-20,-141,22,11,'#6A4FC8',4)+K.C(0,-112,15,'#FFFFFF')+K.C(0,-112,11.6,K.GR('#D6F2FF','#5AA8F0'))+K.C(-4,-116,3.2,'#FFFFFF')+K.C(24,-122,4,'#FFE27A'))};
/* o：{ropes:[[x0,x1,y]…], gy, kiosk:[x,y,s], tri:[x,y,s], arch:[x,y,s]} */
const photoBG=(K,W,H,o)=>{const {sky,sun,cloud,hill,tree,C,E,P,L,R,G,GX,OP,n,T,SH,bush,flagT,rope,flower}=K,p=W<H,low=H<330,u=p?W/390:low?H/300:W/1088,g=o.gy;let s=sky(W,H,'#86CFF6','#CDEBFB','#FFF5DE')+sun(W*(p?.86:.9),H*.09,(p?17:26)*u)+cloud(W*.14,H*(p?.1:.13),(p?1:1.5)*u)+cloud(W*.58,H*.07,(p?.8:1.2)*u,.9)+cloud(W*.36,H*(p?.3:.22),(p?.8:1.3)*u,.8);
 s+=hill(W,H,g-(p?96:130)*u,30*u,'#CDEBC0','#A9DB9E',3)+hill(W,H,g-(p?52:70)*u,24*u,'#B2E09A','#8ED07E',7);
 // 遠遠的動物園大門和摩天輪
 const wx=W*(p?.18:.12),wy=g-(p?92:140)*u,wr=(p?36:62)*u;s+=L(`M${n(wx)} ${n(wy)}L${n(wx-wr*.7)} ${n(g-20*u)}M${n(wx)} ${n(wy)}L${n(wx+wr*.7)} ${n(g-20*u)}`,'#C9BCEB',5*u)+C(wx,wy,wr,'none',` stroke="#C9BCEB" stroke-width="${n(4*u)}"`)+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4+.3,x=wx+Math.cos(a)*wr,y=wy+Math.sin(a)*wr;return L(`M${n(wx)} ${n(wy)}L${n(x)} ${n(y)}`,'#DAD0F4',2*u)+R(x-6*u,y-1*u,12*u,11*u,['#FF9FB8','#FFD25A','#8FD0F8','#A4DE92'][i%4],4*u)}).join('')+C(wx,wy,6*u,'#B9A6F0');
 [[.3,.9],[.42,1.1],[.55,.95],[.68,1.15],[.8,.9],[.93,1.1],[.03,1.2]].forEach(([q,k],i)=>s+=tree(W*q,g-(p?30:40)*u,k*(p?1.1:1.7)*u,i%2?'#7CCB6E':'#6CC078'));
 if(o.arch){const [x,y,k]=o.arch;s+=T(x,y,k,[-58,46].map(q=>R(q,-84,12,86,GX('#F2C58E','#C98F58'),4)).join('')+P('M-70 -78Q0 -124 70 -78V-60Q0 -104 -70 -60Z',G('#FFB65A','#F08F3A'))+F.paw(K,0,-88,1.4,'#FFF6E0')+F.paw(K,-32,-79,.9,'#FFF6E0',-18)+F.paw(K,32,-79,.9,'#FFF6E0',18)+[-52,52].map(q=>C(q,-88,9,'#7CCB6A')+C(q+6,-84,6,'#5DB45A')+K.flw(q,-90,5,'#FF8FB8')).join(''))}
 s+=F.zebraFence(K,W,g-(p?6:8)*u,(p?.9:1.35)*u);
 // 廣場
 s+=R(0,g,W,H-g+4,G('#A8DF8E','#7CCB6E'))+P(`M${n(-W*.05)} ${n(H+6)}Q${n(W*.1)} ${n(g+14*u)} ${n(W*.34)} ${n(g+2*u)}H${n(W*.66)}Q${n(W*.94)} ${n(g+14*u)} ${n(W*1.05)} ${n(H+6)}Z`,G('#FFF0D0','#F0D6A6'));
 const r=K.rng(23);for(let i=0;i<(p?18:38);i++){const t=.1+r()*.86,x=W*.5+(r()-.5)*W*(.5+t*.6);s+=E(x,g+(H-g)*t,(4+t*6)*u,(1.8+t*2.4)*u,i%3?'#E6C78E':'#FFFAEA',OP(.6))}
 for(let i=0;i<4;i++)s+=F.paw(K,W*(.4+i*.05+(i%2)*.02),g+(H-g)*(.3+i*.18),(.7+i*.12)*Math.max(.8,u),'#E0BC80',12);
 if(o.kiosk)s+=F.kiosk(K,...o.kiosk);if(o.tri)s+=F.tri(K,...o.tri);
 s+=F.balloon(K,W*(p?.95:.965),g-(p?70:120)*u,(p?1:1.7)*u,'#FF8FB0')+F.balloon(K,W*(p?.9:.94),g-(p?90:150)*u,(p?.9:1.5)*u,'#FFD25A');
 // 繩子（夾照片）、三角旗
 for(const [a,b,y] of o.ropes||[]){s+=L(`M${n(a)} ${n(y-7*u)}Q${n((a+b)/2)} ${n(y+7*u)} ${n(b)} ${n(y-7*u)}`,'#A8744A',2.6*u+.6)+L(`M${n(a)} ${n(y-8*u)}Q${n((a+b)/2)} ${n(y+6*u)} ${n(b)} ${n(y-8*u)}`,'#E8BE90',1*u);if(o.pole)s+=[a,b].map(x=>R(x-4*u,y-16*u,8*u,g-y+20*u,GX('#E9B987','#C98F58'),3*u)+C(x,y-18*u,6.4*u,'#FFD25A')).join('')}
 s+=rope(-10,W+10,-6*u,(p?12:14)*u,p?9:17,(x,y,i)=>flagT(x,y,(p?1:1.5)*u,['#FF8A8A','#FFD95A','#7EC6F0','#8ED27A','#B8A4F4'][i%5]));
 return s+bush(W*.03,H*1.004,(p?1.3:2)*u)+bush(W*.97,H*1.006,(p?1.3:2.1)*u,'#74C468',['#FFD24D','#FF9A7A','#FFFFFF'])};
const ground=(K,W,H,y,a,b,u)=>K.P(`M-5 ${K.n(y+4*u)}Q${K.n(W*.3)} ${K.n(y-7*u)} ${K.n(W*.6)} ${K.n(y+2*u)}T${K.n(W+5)} ${K.n(y)}V${K.n(H+4)}H-5Z`,K.G(a,b));
const p1=(K,W,H)=>{const u=H/160;let s=K.sky(W,H,'#9ADAF8','#E6F6FD')+K.cloud(W*.2,H*.24,.9*u)+K.cloud(W*.86,H*.4,.7*u,.9)+K.acacia(W*.12,H*.76,1.5*u)+K.acacia(W*.92,H*.74,1.2*u,'#8FC468')+ground(K,W,H,H*.72,'#F4DA98','#E2BC6C',u)+K.tufts(W,H,H*.74,1.3*u,'#C89A48',4,1.4);const x=W*.5,t=W/H<1,h=t?W*1.2:H*1.02,f=t?W*.86:H*.88,b=t?H*.9:H*.98;return s+A.zoo('giraffe','stand',x,b,h)+F.vf(K,x-f/2,t?b-W*1.12:H*.05,f,t?W*1.2:H*.89,t?u*.7:u)};
const p2=(K,W,H)=>{const u=H/160;let s=K.sky(W,H,'#BFEBD0','#F0FBE4');for(let i=0;i<Math.ceil(W/(20*u));i++){const x=(i+.5)*20*u,c=i%2?'#7CC47A':'#9AD68C';s+=K.R(x-2.6*u,-4,5.2*u,H*.84,K.GX(K.lt(c,.3),c),2)+[.16,.38,.6].map(q=>K.R(x-3.2*u,H*(q+(i%3)*.05),6.4*u,1.8*u,K.dk(c,.14),1)).join('')+V.leaf(K,x,H*(.2+(i%3)*.12),.5*u,i%2?70:-70,'#6CBF6A')}s+=ground(K,W,H,H*.76,'#A4DC8C','#74C26C',u);if(W/H<1){const h=W*.82;return s+ground(K,W,H,H*.44,'#B4E29A','#8FD07E',u*.6)+ground(K,W,H,H*.8,'#A4DC8C','#74C26C',u*.6)+A.zoo('panda','stand',W*.42,H*.52,h*.9)+A.zoo('panda','eat',W*.5,H*.95,h)+F.vf(K,W*.5-h*.44,H*.95-h*.87,h*.88,h*.92,u*.7)+F.mag(K,W*.8,H*.95-h*.8,.8*u)}const w=W/H>1.7,h=H*(w?1:.72);const a=W*(w?.33:.27),b=W*(w?.68:.7);return s+A.zoo('panda','stand',a,H*.95,h)+A.zoo('panda','eat',b,H*.95,h)+F.vf(K,b-h*.42,H*.95-h*.86,h*.84,h*.9,u)+F.mag(K,b+h*.36,H*.95-h*.8,(w?1:1.1)*u)};
const p3=(K,W,H)=>{const u=H/160,w=W/H>1.7;let s=K.sky(W,H,'#FFC98A','#FFE9BE','#FFF6DC')+K.sun(W*.5,H*.3,13*u,'#FFC457')+K.hill(W,H,H*.6,12*u,'#E6C27A','#D8AE5C',5)+(w?K.acacia(W*.34,H*.72,1.2*u)+K.acacia(W*.66,H*.72,1.1*u,'#8FC468'):K.acacia(W*.1,H*.68,1*u)+K.acacia(W*.92,H*.68,.9*u,'#8FC468'))+(W/H<1?ground(K,W,H,H*.25,'#F6DC9C','#EBC67A',u*.5)+ground(K,W,H,H*.57,'#F2D184','#E2B460',u*.5)+ground(K,W,H,H*.89,'#EBC270','#D6A24A',u*.5):ground(K,W,H,H*(w?.7:.45),'#F2D184','#DCAA50',u))+K.tufts(W,H,H*.72,1.2*u,'#C08A34',8,1);const t=W/H<1,h=t?Math.min(H*.43,W*.98):H*(w?.92:.5);const L=t?[['zebra',.5,.335],['lion',.5,.655],['elephant',.5,.975]]:w?[['lion',.18,.94],['zebra',.5,.94],['elephant',.82,.94]]:[['zebra',.5,.54],['lion',.25,.97],['elephant',.75,.97]];const cs=['#FF7A9A','#4FA8F0','#4FBF6A'];return s+L.map(([k,x,y],i)=>A.zoo(k,'stand',W*x,H*y,h)+(t?F.vf(K,W*x-h*.44,H*y-h*.71,h*.88,h*.74,u*.55)+F.ok(K,W*x+h*.4,H*y-h*.64,.8*u,cs[i]):F.vf(K,W*x-h*.47,H*y-h*.9,h*.94,h*.94,u*.8)+F.ok(K,W*x+h*.42,H*y-h*.82,.95*u,cs[i]))).join('')};
// 旅行：攤開的地圖、五個有名的地方、小飛機、一張張照片
const ptrip=(K,W,H)=>{const u=H/100,{R,P,L,C,E,G,OP,n,T}=K;let s=K.sky(W,H,'#8FD8F0','#6FC6E8');const isl=(x,w,c1,c2,f)=>P(`M${n(x-w)} ${n(H*.8)}Q${n(x-w*1.05)} ${n(H*.56)} ${n(x-w*.3)} ${n(H*.55)}T${n(x+w*.8)} ${n(H*.6)}Q${n(x+w*1.2)} ${n(H*.76)} ${n(x+w*.7)} ${n(H*.86)}T${n(x-w)} ${n(H*.8)}Z`,G(c1,c2),` stroke="#FFF3CE" stroke-width="${n(3*u)}"`)+f;
 const m=W/H,N=m>4?5:m>2.6?4:3;const X=i=>W*((i+.5)/N*.8+(m>2?.03:.1));const D=[(x)=>K.eiffel(x,H*.72,.5*u),(x)=>K.pyramid(x,H*.72,.58*u)+K.cactus(x+30*u,H*.76,.5*u),(x)=>K.pavil(x,H*.72,.78*u)+K.cherry(x+27*u,H*.76,.52*u),(x)=>K.tower(x,H*.73,.48*u)+K.tree(x+17*u,H*.76,.6*u),(x)=>K.palm(x,H*.74,.78*u)+K.house(x+22*u,H*.76,.5*u)];const col=[['#B4E09A','#86CA78'],['#F8DCA4','#EABB74'],['#C2E6A4','#8ED07E'],['#B4E09A','#7CC672'],['#FFE7B0','#F0CB84']];
 for(let i=0;i<N;i++)s+=isl(X(i),W*.8/N*.42,...col[i],D[i](X(i)-4*u));
 let d=`M${n(X(0))} ${n(H*.9)}`;for(let i=1;i<N;i++)d+=`Q${n((X(i-1)+X(i))/2)} ${n(H*(i%2?1.02:.8))} ${n(X(i))} ${n(H*.9)}`;s+=L(d,'#FFFFFF',3*u,` stroke-dasharray="1 ${n(8*u)}"`);for(let i=0;i<N;i++)s+=T(X(i),H*.9,.72*u,C(0,0,7,'#FF7A9A')+P(K.star(0,0,4.6),'#FFFFFF'));
 s+=K.cloud(W*.3,H*.2,.6*u,.95)+K.cloud(W*.62,H*.14,.5*u,.9);
 // 右邊的相機和照片
 const x=W*(m>2?.9:.86);s+=T(x-9*u,H*.36,.95*u,R(-17,-19,34,40,'#FFFFFF',3)+R(-14,-16,28,26,'#BFE8FF',2)+K.eiffel(0,9,.2)+E(0,9,14,2.4,'#8ED07E'),-13)+T(x+10*u,H*.33,.95*u,R(-17,-19,34,40,'#FFFFFF',3)+R(-14,-16,28,26,'#FFE3A8',2)+K.pyramid(0,8,.24),11)+F.cam(K,x,H*.72,1.02*u,'#FF7A9A');return s};
F.album=(W,H,n)=>'';
G.M6ART.F=F;G.M6ART.V=V;G.M6ART.ground=ground;
G.M6ART.reg('photo',{bg:photoBG,easy:p1,mid:p2,hard:p3,trip:ptrip});
})(window);
