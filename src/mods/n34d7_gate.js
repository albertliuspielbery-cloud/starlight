/* ================= 3.3 遊樂園大門重做（n34d7_gate.js，D33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 大門是每天都看的畫面：一座園區，四個拱門排在小路旁邊，每個拱門往裡面看就是那一區（遊樂場、社區小路、書房、教室），主角和寵物站在門口。
 * 只換樣子：按鈕還是原本的 .gzt[data-z]（聲音、導覽、點了去哪裡都照原本），「繼續玩」也是原本的按鈕，換成奶油色的牌子。沒有新台詞。
 * 順：背景和四個拱門各畫成一張小圖，量好位置才畫，大小沒變就不重畫。window.__d34oldgate=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
if(!window.MENU34||!MENU34.K.house){if(TRY<40)setTimeout(()=>MAIN(TRY+1),TRY<3?0:100);else console.log('n34d7: 少了要用的東西');return}
const M=window.MENU34,K=M.K,B=K.items||{},$1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
const {n,E,C,R,P,L,T,G,GX,GR,GW,OP,SH,rng,lt,dk,sky,sun,cloud,hill,flw,flower,tree,rope,flagT,house,bush,star}=K;
const hi=(x,y,rx,ry,a=.5)=>E(x,y,rx,ry,'#FFFFFF',OP(a)),T2=Math.PI*2;
const FL=['#FF8A8A','#FFD95A','#7EC6F0','#8ED27A','#B8A4F4','#FF9AC0','#FFB36A','#7ED8C0'];
const Z={story:['#FFB9D6','#E0669E'],games:['#92CFFF','#4484DC'],home:['#FFE08C','#E8A22E'],practice:['#9FE6B6','#45AC70']};
const PAL={story:['owl_teacher','wave'],games:['bear','wave'],home:['kitten','wave'],practice:['bunny','wave']};
/* ---------- 1. 四個地方（w×h＝拱門裡面看得到的大小） ---------- */
const U=(w,h)=>Math.min(w/140,h/168);
const lane=(w,h,g,x0,k,c1,c2)=>{const f=d=>`M${n(x0-(3+d)*k)} ${n(g)}C${n(x0-(6+d)*k)} ${n(g+(h-g)*.5)} ${n(w*.5-(30+d)*k)} ${n(g+(h-g)*.5)} ${n(w*.5-(34+d)*k)} ${n(h+2)}H${n(w*.5+(34+d)*k)}C${n(w*.5+(30+d)*k)} ${n(g+(h-g)*.5)} ${n(x0+(10+d)*k)} ${n(g+(h-g)*.5)} ${n(x0+(3+d)*k)} ${n(g)}Z`;return P(f(2.4),c2)+P(f(0),c1)};
const IN={};
IN.games=(w,h)=>{const u=U(w,h),g=h*.62,x=w*.4,r=Math.min(w*.29,h*.25),y=g-r-10*u;let s=sky(w,h,'#6FBFF2','#BFE4FA','#FFF1DC')+sun(w*.88,h*.2,7*u)+cloud(w*.14,h*.2,.42*u)+cloud(w*.78,h*.3,.36*u,.9)+hill(w,h,g-4*u,9*u,'#C2E8AA','#9AD486',4);
 // 後面的小雲霄飛車
 const cp=t=>[w*.5+(w*.58)*t,g-8*u-Math.abs(Math.sin(t*5.2+.4))*h*.27*(1-t*.25)];let d=`M${n(w*.5)} ${n(g+2*u)}`;for(let i=0;i<=22;i++){const q=cp(i/22);d+=`L${n(q[0])} ${n(q[1])}`}for(let i=1;i<9;i++){const q=cp(i/9);s+=L(`M${n(q[0])} ${n(q[1])}V${n(g+3*u)}`,'#F2ECFF',1.5*u,OP(.9))}s+=L(d,'#FF8AA8',4*u)+L(d,'#FFFFFF',1.3*u);[.17,.23].forEach((t,i)=>{const q=cp(t);s+=T(q[0],q[1]-2*u,.8*u,R(-7,-9,14,9,FL[i+1],3)+C(-4,1,2,'#5A5470')+C(4,1,2,'#5A5470'),i*10-10)});
 // 摩天輪
 s+=L(`M${n(x)} ${n(y)}L${n(x-r*.6)} ${n(g+6*u)}M${n(x)} ${n(y)}L${n(x+r*.6)} ${n(g+6*u)}`,'#E8ECF8',3.6*u)+C(x,y,r,'none',` stroke="#FFFFFF" stroke-width="${n(3.6*u)}"`)+C(x,y,r*.72,'none',` stroke="#FFD9EC" stroke-width="${n(1.8*u)}"`);for(let i=0;i<8;i++){const a=i/8*T2;s+=L(`M${n(x)} ${n(y)}L${n(x+Math.cos(a)*r)} ${n(y+Math.sin(a)*r)}`,'#F6F0FF',1.6*u)}for(let i=0;i<8;i++){const a=i/8*T2+.2;s+=T(x+Math.cos(a)*r,y+Math.sin(a)*r,u*.86,L('M0 -2V2','#FFFFFF',1.4)+R(-6.4,2,12.8,10,G(lt(FL[i],.25),FL[i]),3)+R(-7.4,0,14.8,3.4,'#FFFFFF',1.6)+R(-3,5,6,4,'#FFFFFF',1.4,OP(.7)))}s+=C(x,y,6.4*u,GR('#FFF0A0','#FFC02E'))+P(star(x,y,3.8*u),'#FFFFFF');
 s+=R(0,g+3*u,w,h,G('#AEE092','#8CCF7C'))+lane(w,h,g+3*u,x,u,'#FCE8C4','#EBCB98');
 // 條紋帳篷
 s+=T(w*.83,g+17*u,.74*u,SH(0,0,40,4)+R(-31,-26,62,26,G('#FFFDF4','#FFEFD6'),2)+[-31,-15,1,17].map(q=>R(q,-26,8,26,'#FF9AA4',0,OP(.9))).join('')+P('M-39 -24Q-18 -36 0 -58Q18 -36 39 -24Z',G('#FFB0B8','#FF8A9A'))+P('M-13 -24Q-6 -38 0 -58Q6 -38 13 -24Z','#FFFDF4')+P('M-39 -24Q-32 -16 -26 -24Q-19 -16 -13 -24Q-6 -16 0 -24Q6 -16 13 -24Q19 -16 26 -24Q32 -16 39 -24Z','#FFD95A')+L('M0 -58V-70','#C89A6A',1.6)+P('M0 -70H12L8.6 -66L12 -62H0Z','#7EC6F0'));
 return s+[[.1,.42,'#FF9AB8'],[.17,.36,'#FFD24D']].map(q=>T(w*q[0],h*q[1],.8*u,L('M0 13Q-3 28 2 48','#FFFFFF',1)+E(0,0,10,12.4,GR(lt(q[2],.4),q[2]))+hi(-3.6,-5,2.4,3.6,.55))).join('')+bush(w*.04,g+14*u,.7*u)+[[.12,.84],[.9,.86],[.2,.93]].map((q,i)=>flower(w*q[0],h*q[1],.9*u,['#FF9AC0','#FFFFFF','#FFD24D'][i])).join('')};
IN.home=(w,h)=>{const u=U(w,h),g=h*.54;let s=sky(w,h,'#79C8F4','#CBEAFB','#FFF3DC')+sun(w*.16,h*.2,7.6*u)+cloud(w*.6,h*.15,.46*u)+cloud(w*.93,h*.27,.4*u,.9)+hill(w,h,g-6*u,11*u,'#C2E8AA','#9AD486',7);
 s+=tree(w*.53,g+5*u,.72*u)+house(w*.8,g+6*u,1.12*u,'#E2F0D8','#6FA8D8')+R(0,g+4*u,w,h,G('#B8E69C','#92D280'));for(let i=0;i<Math.ceil(w/(9*u))+1;i++)s+=P(`M${n(i*9*u)} ${n(g+13*u)}V${n(g+3*u)}L${n((i*9+3)*u)} ${n(g)}L${n((i*9+6)*u)} ${n(g+3*u)}V${n(g+13*u)}Z`,'#FFFFFF');s+=R(0,g+5*u,w,2*u,'#FFFFFF');
 s+=lane(w,h,g+13*u,w*.62,u*.94,'#F4ECE0','#D8CABA')+house(w*.27,g+30*u,1.55*u,'#FFE3E0','#F28A72')+T(w*.27,g+30*u,1.55*u,P('M0 -33C-3 -34.600 -3 -38.600 -1 -38.600C-.3 -38.600 0 -38 0 -37.400C0 -38 .3 -38.600 1 -38.600C3 -38.600 3 -34.600 0 -33Z','#FFFFFF'));
 return s+T(w*.6,g+30*u,.8*u,SH(0,0,8,2)+R(-2,-20,4,20,'#B88A5A',1)+R(-9,-33,18,14,G('#FF9AA4','#E8586A'),6)+R(-5,-28,11,2.4,'#FFFFFF',1.2)+R(9,-33,2.4,8,'#FFD24D',1))+bush(w*.96,g+30*u,.8*u)+[[.08,.82,'#FF9AC0'],[.2,.9,'#FFFFFF'],[.9,.84,'#FFD24D'],[.8,.93,'#B8A4F4']].map(q=>flower(w*q[0],h*q[1],1*u,q[2])).join('')};
const shelfB=(x0,y0,W,H,u,m,r)=>{const cs=['#FF9A7A','#7EC6F0','#FFD24D','#8ED27A','#B8A4F4','#FF9AC0'];let t=R(x0,y0,W,H,G('#D8A066','#B87E46'),3*u);const rh=(H-4*u)/m;for(let q=0;q<m;q++){const y=y0+3*u+q*rh;t+=R(x0+3.4*u,y,W-6.8*u,rh-3.4*u,'#8E5C34',1.6*u);let x=x0+5*u;while(1){const bw=(5.4+r()*3.6)*u,bh=(rh-6*u)*(.68+r()*.28);if(x+bw>x0+W-5*u)break;t+=R(x,y+rh-3.4*u-bh,bw,bh,GX(lt(cs[r()*6|0],.2),cs[r()*6|0]),.8*u);x+=bw+.8*u}}return t};
IN.story=(w,h)=>{const u=U(w,h),g=h*.62,r=rng(29);let s=R(0,0,w,h,G('#FFEBD2','#FFD9B8'));s+=shelfB(-6*u,h*.12,w*.31+6*u,g-h*.12,u,4,r)+shelfB(w*.69,h*.12,w*.31+6*u,g-h*.12,u,4,r);
 s+=T(w/2,h*.36,Math.min(w*.0062,u*1.02),C(0,0,30,'#FFFFFF')+R(-30,0,60,34,'#FFFFFF',3)+P('M-25 30V0A25 25 0 0 1 25 0V30Z',G('#7CC8F4','#DDF3FF'))+cloud(-6,-6,.34)+P('M-25 30V18Q-10 6 4 14T25 10V30Z','#9AD684')+R(-1.4,-26,2.8,57,'#FFFFFF')+R(-26,4,52,2.6,'#FFFFFF')+P('M-34 -30H-8Q-10 -4 -32 12Z',G('#FF9FB8','#EE7A9A'))+P('M34 -30H8Q10 -4 32 12Z',G('#FF9FB8','#EE7A9A'))+R(-38,-34,76,6,'#C98F55',3));
 s+=rope(-4,w+4,h*.05,5*u,9,(x,y,i)=>C(x,y+3*u,7*u,GW('#FFE9A0',.8))+C(x,y+3*u,2.6*u,['#FFE27A','#FFB0C4','#A8DCF8'][i%3]),'#B8906A');
 s+=R(0,g,w,h-g+2,G('#F2C795','#DCA468'))+R(0,g-2.6*u,w,3.8*u,'#FFFFFF',0,OP(.85))+[.36,.72].map(t=>L(`M0 ${n(g+(h-g)*t)}H${n(w)}`,'#C98B52',.8*u,OP(.4))).join('')+E(w*.5,h*.86,w*.46,18*u,'#F5A0BA')+E(w*.5,h*.855,w*.42,15.4*u,'#FFD0DE');
 // 畫架：彩虹；地上一疊書
 return s+T(w*.27,h*.85,1.06*u,SH(0,0,22,3)+L('M-15 0L-3 -56M15 0L3 -56M0 -52V-4','#B8763E',3)+R(-20,-51,40,33,'#FFFFFF',2)+R(-17.6,-48.600,35.200,28.200,G('#CFEBFB','#FFF6E4'),1)+[['#FF8A8A',12.4],['#FFC94D',9.800],['#7ED08A',7.2],['#7EB8F0',4.6]].map(q=>L(`M${-q[1]} -22.400A${q[1]} ${q[1]} 0 0 1 ${q[1]} -22.400`,q[0],2.6)).join('')+R(-22,-18.600,44,3.6,'#D8954A',1.6))+T(w*.56,h*.88,.86*u,SH(0,0,18,3)+R(-17,-7,34,7,'#7EC6F0',2)+R(-14,-13.400,30,6.4,'#FF9A7A',2)+R(-16,-20,29,6.6,'#8ED27A',2)+[-7,-13.400,-20].map(v=>R(-9,v+2,8,2.4,'#FFFFFF',1,OP(.75))).join(''))};
IN.practice=(w,h)=>{const u=U(w,h),g=h*.64;let s=R(0,0,w,h,G('#FFF3E2','#FFE4CC'));for(let i=0;i*16*u<w;i++)s+=R(i*16*u,0,8*u,g,'#FFFFFF',0,OP(.42));
 const bx=w*.1,by=h*.17,bw=w*.8,bh=h*.32;s+=R(bx-4*u,by-4*u,bw+8*u,bh+8*u,G('#D8A066','#B87E46'),4*u)+R(bx,by,bw,bh,G('#4E9A78','#357A5C'),2.4*u);const ck=(x,y,k,q)=>T(bx+bw*x,by+bh*y,k*u,q);const W2='#FFFFFF',ln=(d,c=W2,wd=1.8)=>L(d,c,wd,OP(.92));
 // 黑板上的粉筆畫：太陽、愛心、星星、小花、三角形（不寫字）
 s+=ck(.15,.36,.9,C(0,0,6,'none',' stroke="#FFE27A" stroke-width="1.8"')+[0,45,90,135,180,225,270,315].map(a=>{const q=a*Math.PI/180;return ln(`M${n(Math.cos(q)*9)} ${n(Math.sin(q)*9)}L${n(Math.cos(q)*12.4)} ${n(Math.sin(q)*12.4)}`,'#FFE27A')}).join(''))+ck(.4,.34,1,P('M0 8C-10 1 -9 -8 -4 -8C-1.600 -8 0 -6 0 -4.4C0 -6 1.600 -8 4 -8C9 -8 10 1 0 8Z','none',' stroke="#FFB0C4" stroke-width="1.8" stroke-linejoin="round"'))+ck(.64,.34,1,P(star(0,0,9),'none',' stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"'))+ck(.87,.36,.9,ln('M-8 7L0 -8L8 7Z','#A8E0FF'))+ck(.2,.8,.8,ln('M-14 0H14')+ln('M-14 6H6'))+ck(.62,.78,.8,ln('M-22 4Q-16 -8 -10 4T2 4T14 4T26 4','#BFF0C8'));
 s+=R(bx+bw*.06,by+bh+3*u,bw*.88,3.4*u,'#D8A066',1.4*u)+R(bx+bw*.14,by+bh+.6*u,12*u,2.8*u,'#FFFFFF',1.2*u)+R(bx+bw*.34,by+bh+.6*u,8*u,2.8*u,'#FFE27A',1.2*u)+R(bx+bw*.74,by+bh-1.4*u,14*u,4.8*u,'#8468D0',1.4*u);
 s+=rope(-4,w+4,h*.045,5*u,8,(x,y,i)=>flagT(x,y,.8*u,FL[i%5]));
 s+=R(0,g,w,h-g+2,G('#F2C795','#DCA468'))+R(0,g-2.6*u,w,3.8*u,'#FFFFFF')+E(w*.5,h*.88,w*.46,17*u,'#BFE4F8')+E(w*.5,h*.875,w*.42,14.4*u,'#DDF2FD');
 // 旁邊的小櫃子：地球儀、筆筒
 return s+T(w*.86,g+15*u,.86*u,SH(0,0,24,3)+R(-22,-22,44,22,G('#FFFDF6','#EFE0CC'),3)+R(-24,-25,48,5,'#D8A066',2)+L('M0 -20V-2','#D8C4A8',1.4)+C(-4,-11,1.6,'#D8A066')+C(4,-11,1.6,'#D8A066')+T(-9,-26,.8,R(-7,-3,14,3,'#C98B52',1.4)+L('M0 -3V-7','#C98B52',2.4)+L('M10 -26A13 13 0 1 1 -8 -26','none',0)+C(0,-19,11,GR('#BDE8FF','#5CB0EA'))+P('M-8 -24Q-2 -29 2 -24Q0 -18 -5 -17Q-9 -19 -8 -24ZM2 -16Q8 -19 8 -13Q4 -9 1 -11Z','#8ED27A')+P('M3 -31A13 13 0 0 1 3 -7','none',' stroke="#E8A94E" stroke-width="2"'))+T(11,-26,.86,L('M-3 -9L-6 -20M0 -9V-23M3 -9L7 -19','#FF8A7A',2.6)+L('M0 -9V-23','#5CA8E8',2.6)+R(-6,-11,12,11,G('#FFD98A','#F0AE4A'),2)))};
/* ---------- 2. 拱門 ---------- */
const EM={story:u=>P('M-9 5.4Q-4.4 2.600 0 5Q4.4 2.600 9 5.4V-4.600Q4.4 -7.4 0 -5Q-4.4 -7.4 -9 -4.600Z','#FFFFFF')+L('M0 -5V5','#E0669E',1.4),games:()=>P(star(0,.6,9),'#FFE27A')+P(star(0,.6,4.6),'#FFFFFF',OP(.7)),home:()=>P('M0 8C-11 1 -10 -8 -4.6 -8C-1.800 -8 0 -6 0 -4.4C0 -6 1.800 -8 4.600 -8C10 -8 11 1 0 8Z','#FFFFFF'),practice:()=>`<g transform="rotate(40)">${R(-3,-9,6,13,'#FFE27A',1)+R(-3,-11,6,3,'#FF9AC0',1)+P('M-3 4H3L0 9Z','#FFF6E4')+P('M-1.200 7H1.200L0 9Z','#4A3560')}</g>`};
const arch=(id,lb)=>(W,H)=>{const [c1,c2]=Z[id],u=Math.min(W/172,H/206),px=6*u,bw=W-2*px,tp=15*u,by=H-lb*.62,ry=Math.min(bw*.5,(by-tp)*.4),t=11*u;const A=(x,y,w,r)=>`M${n(x)} ${n(by)}V${n(y+r)}A${n(w/2)} ${n(r)} 0 0 1 ${n(x+w)} ${n(y+r)}V${n(by)}Z`;const ix=px+t,iy=tp+t,iw=bw-2*t,ir=ry-t*.72;
 let s=E(W/2,by+2*u,bw*.52,7*u,'#3A2A5A',OP(.2))+P(A(px-2.6*u,tp-2.6*u,bw+5.2*u,ry+2*u),'#FFFFFF')+P(A(px,tp,bw,ry),G(c1,c2))+P(A(ix-2.8*u,iy-2.8*u,iw+5.6*u,ir+2*u),'#FFFFFF');
 s+=`<clipPath id="gt34${id}"><path d="${A(ix,iy,iw,ir)}"/></clipPath><g clip-path="url(#gt34${id})"><g transform="translate(${n(ix)} ${n(iy)})">${IN[id](iw,by-iy)}</g></g>`+P(A(ix,iy,iw,ir),'none',` stroke="${c2}" stroke-width="${n(1.4*u)}" opacity=".35"`);
 // 拱門邊上一排小燈
 const mx=px+t*.43,mw=bw-t*.86,mr=ry-t*.36,my=tp+t*.43,pts=[];const sd=(by-(my+mr)-14*u),k=Math.max(1,Math.round(sd/(17*u)));for(let i=0;i<k;i++){const y=my+mr+4*u+sd*(i+.5)/k;pts.push([mx,y],[mx+mw,y])}const m=11;for(let i=0;i<=m;i++){const a=Math.PI*(1-i/m);if(Math.abs(i-m/2)<1)continue;pts.push([mx+mw/2+Math.cos(a)*mw/2,my+mr-Math.sin(a)*mr])}
 s+=pts.map(q=>C(q[0],q[1],5*u,GW('#FFF3B0',.75))+C(q[0],q[1],2.5*u,'#FFF9DC')).join('');
 // 兩邊的花台、門上的小牌子
 const pot=(x,f)=>T(x,by+1*u,.92*u,E(0,0,15,3,'#3A2A5A',OP(.16))+P('M-10 -13H10L7.600 0H-7.600Z',G('#FFFDF6','#E8D8C0'))+R(-12,-16,24,5,'#FFFFFF',2.4)+C(-7,-21,7,'#5FBC62')+C(7,-21,7,'#5FBC62')+C(0,-25,8,'#7CCB6E')+[[-7,-24],[6,-23],[0,-30],[-1,-19]].map((q,i)=>flw(q[0],q[1],3,f[i%f.length])).join(''));
 s+=pot(px+4*u,['#FF9AC0','#FFFFFF'])+pot(W-px-4*u,['#FFFFFF','#FFD24D']);
 return s+T(W/2,tp+t*.42,u*1.06,C(0,0,18,'#FFFFFF')+C(0,0,15.4,GR(c1,c2))+EM[id]())};
/* ---------- 3. 園區：天空、草地、連到四個門的小路、門口的廣場 ---------- */
let BX=null;
const bg=(W,H)=>{const q=BX,p=q.pt,u=p?W/390:Math.min(W/1090,H/640)*1.2,hx=q.h[0],hy=q.h[1],b=q.b;const hz=p?b[0].y+b[0].h*.5:b[0].y+b[0].h*.6;const rd='#FCE8C4',re='#E6C48E';
 let s=sky(W,hz+30*u,'#6FBFF2','#BFE4FA','#FFF1DC')+sun(W*(p?.9:.94),(p?74:46)*u,(p?13:16)*u)+cloud(W*.1,(p?86:44)*u,.8*u)+cloud(W*.5,(p?72:34)*u,.62*u,.95)+cloud(W*.76,(p?96:70)*u,.6*u,.85)+hill(W,H,hz-4*u,18*u,'#CDEBB4','#A8DC90',4)+hill(W,H,hz+8*u,12*u,'#BCE6A2','#9AD684',9);
 s+=P(`M-6 ${n(hz+16*u)}Q${n(W*.3)} ${n(hz+6*u)} ${n(W*.6)} ${n(hz+16*u)}T${n(W+6)} ${n(hz+12*u)}V${n(H+4)}H-6Z`,G('#A9DE8E','#8FD07C'));
 // 小路：從門口的廣場往上，分到每一個拱門
 const rows=[...new Set(b.map(x=>Math.round(x.y+x.h)))].sort((a,c)=>a-c),yt=y=>y-2*u;let d='';if(p){d=`M${n(hx)} ${n(hy)}V${n(yt(rows[0]))}`;b.forEach(x=>{const y=yt(x.y+x.h);d+=`M${n(hx)} ${n(Math.min(hy,y+26*u))}Q${n(hx)} ${n(y)} ${n(x.x+x.w/2)} ${n(y)}`})}else{const y=yt(rows[rows.length-1]);d=`M${n(b[0].x+b[0].w*.3)} ${n(y)}H${n(b[b.length-1].x+b[b.length-1].w*.7)}M${n(hx)} ${n(hy)}V${n(y)}`}
 const rw=(p?34:44)*u;s+=L(d,re,rw+7*u)+E(hx,hy+1*u,W*(p?.44:.3)+4*u,(p?36:40)*u+3*u,re)+L(d,rd,rw)+E(hx,hy,W*(p?.44:.3),(p?36:40)*u,rd)+E(hx,hy,W*(p?.33:.22),(p?25:28)*u,'none',` stroke="#F2D2A0" stroke-width="${n(2.4*u)}" stroke-dasharray="${n(9*u)} ${n(8*u)}"`);
 const r=rng(17);for(let i=0;i<(p?26:44);i++){const x=r()*W,y=hz+24*u+r()*(H-hz-30*u);const on=Math.hypot((x-hx)/(W*(p?.47:.33)),(y-hy)/(48*u))<1||Math.abs(x-hx)<rw*.75;if(on)continue;s+=i%3?K.tuft(x,y,.9*u,'#6FBE68'):flower(x,y,1*u,['#FFFFFF','#FF9AC0','#FFD24D','#B8A4F4'][i%4])}
 // 門口：兩邊的白籬笆和掛著燈的柱子
 const fy=hy+(p?20:18)*u,fw=p?W*.2:W*.27,fence=(x0,x1)=>{let t='';for(let x=x0;x<x1;x+=11*u)t+=P(`M${n(x)} ${n(fy)}V${n(fy-20*u)}L${n(x+3.6*u)} ${n(fy-25*u)}L${n(x+7.2*u)} ${n(fy-20*u)}V${n(fy)}Z`,'#FFFFFF');return R(x0-4*u,fy-17*u,x1-x0+6*u,3*u,'#F4EAF8')+R(x0-4*u,fy-8*u,x1-x0+6*u,3*u,'#F4EAF8')+t};
 const post=x=>T(x,fy+1*u,1.06*u,SH(0,0,13,3)+R(-5,-52,10,52,G('#FFFFFF','#E8DCF4'),2)+R(-8,-6,16,7,'#FFFFFF',2)+R(-8,-56,16,6,'#FFC94D',2)+C(0,-67,17,GW('#FFE9A0',.85))+C(0,-67,9.6,GR('#FFFBE0','#FFD24D'))+R(-4,-79,8,4,'#FFC94D',2)+hi(-3,-70,2.4,3.4,.8));
 s+=E(fw*.45,fy,fw*.7,6*u,'#3A2A5A',OP(.1))+E(W-fw*.45,fy,fw*.7,6*u,'#3A2A5A',OP(.1))+bush(W*.03,fy-10*u,1.1*u)+bush(W*.97,fy-10*u,1.1*u)+fence(-4*u,fw-8*u)+fence(W-fw+6*u,W+4*u)+post(fw)+post(W-fw);
 [[.05,1.1],[.15,.9],[.85,.95],[.95,1.1]].forEach((q,i)=>{s+=flower(W*q[0],fy+12*u,1.2*u*q[1],['#FF9AC0','#FFD24D','#B8A4F4','#FF9A7A'][i])});
 return s+rope(-8,W+8,1*u,(p?8:10)*u,p?9:20,(x,y,i)=>flagT(x,y,1.2*u,FL[i%5]))};
/* ---------- 4. 接到大門上 ---------- */
const body=(k,p)=>{for(const f of [()=>roundBody(k,p),()=>ART33.friend(k,p),()=>ART31.friend(k,p),()=>animal(k)]){try{const s=String(f()||'');if(s.length>200)return s}catch(e){}}return ''};
const petS=()=>{try{return petSVG(S.look.pet||'unicorn','')||petSVG('unicorn','')}catch(e){return ''}};
let me=null;
// 「繼續玩」的名字：放不下一行的時候斷在這裡，不會變成「手作小／工坊」
const BK={'手作小工坊':'手作|小工坊','今天的小客人':'今天的|小客人','英文動一動':'英文|動一動','一起蓋積木塔':'一起蓋|積木塔','浮沉小水盆':'浮沉|小水盆','世界大拼圖':'世界|大拼圖','雨林盪藤蔓':'雨林|盪藤蔓','小小攝影師':'小小|攝影師','回收分類小幫手':'回收分類|小幫手','小超市收銀台':'小超市|收銀台','腳踏車小路':'腳踏車|小路','走走我的家':'走走|我的家','我的小舞台':'我的|小舞台','明信片盒':'明信|片盒'};
const brk=b=>{const t=(b.textContent||'').trim();const v=BK[t]||(t.length===4?t.slice(0,2)+'|'+t.slice(2):t);if(v.includes('|'))b.innerHTML=v.split('|').join('<wbr>')};
function deco(){const p=$1('#screen>.park.gzgate'),gz=p&&$1(':scope>.gz',p);if(!gz||window.__d34oldgate)return;p.classList.add('gt34p');
 if(!gz.classList.contains('gt34')){gz.classList.add('gt34');const bgE=document.createElement('div');bgE.className='gt34bg';bgE.setAttribute('aria-hidden','true');gz.insertBefore(bgE,gz.firstChild);
  $a('.gzt',gz).forEach(b=>{const id=b.dataset.z;if(!Z[id])return;b.style.setProperty('--g1',Z[id][0]);b.style.setProperty('--g2',Z[id][1]);const nm=(b.querySelector('b')||{}).textContent||b.getAttribute('aria-label')||'';b.innerHTML=`<span class="gt34a"></span><span class="gt34fr">${body(...PAL[id])}</span>${id==='practice'?'<span class="gt34bk" aria-hidden="true"><em>ㄅ</em><em>A</em><em>1</em></span>':''}<b>${nm}</b>`});
  $a('.gzci>b',gz).forEach(brk);const f=document.createElement('div');f.className='gt34f';gz.appendChild(f);if(!M.LITE()&&M.life)bgE.insertAdjacentHTML('beforeend',M.life());
  }
 fit()}
function fit(){const gz=$1('#screen>.park.gzgate>.gz.gt34');if(!gz)return;const W=gz.clientWidth,H=gz.clientHeight;if(W<60||H<60)return;const f=$1('.gt34f',gz),pt=W<H*1.02;const sig=W+'x'+H+JSON.stringify(S.look)+(pt?1:0);const low=H<330;
 const px=low?64:pt?(W<430?(H<520?82:H<600?96:112):Math.min(190,H*.17)):Math.min(150,H*.22);gz.style.setProperty('--gps',Math.round(px*.31)+'px');gz.style.setProperty('--gtf',Math.round(low?px*.7:px*(pt?1.12:1.0))+'px');
 if(gz.__sig!==sig){gz.__sig=sig;f.innerHTML='';me=M.hero(px);f.appendChild(me.el);const s=document.createElement('span');s.className='gt34pet';s.style.width=s.style.height=Math.round(px*.62)+'px';s.innerHTML=petS();f.appendChild(s);const m0=me;if(!gz.__waved){gz.__waved=1;setTimeout(()=>{if(gz.isConnected&&!document.querySelector('.gztour'))m0.wave(1800)},700)}
  me.el.onclick=()=>{try{sfx('pop')}catch(e){}m0.joy()};s.onclick=()=>{try{sfx('pop')}catch(e){}if(!M.RM()&&!document.body.classList.contains('lite'))s.animate([{transform:'translateY(0)'},{transform:'translateY(-22%)'},{transform:'translateY(0)'},{transform:'translateY(-10%)'},{transform:'translateY(0)'}],{duration:700,easing:'ease-out'})}}
 requestAnimationFrame(()=>{if(!gz.isConnected)return;const o=gz.getBoundingClientRect(),k=o.width/W||1,b=$a('.gzt',gz).map(e=>({x:0,y:0,w:e.offsetWidth,h:e.offsetHeight,e}));const g=$1('.gzg',gz);b.forEach(x=>{x.x=x.e.offsetLeft+(x.e.offsetParent===gz?0:g.offsetLeft);x.y=x.e.offsetTop+(x.e.offsetParent===gz?0:g.offsetTop)});if(!b.length||b[0].w<40)return;
  const lb=($1('.gzt>b',gz)||{}).offsetHeight||40,hy=H-(low?16:pt?30:26);const q={pt,h:[W/2,hy],b:b.map(({x,y,w,h})=>({x,y,w,h}))},key='gt'+b.map(x=>[x.x,x.y,x.w,x.h].map(Math.round).join()).join('_');
  M.paint($1('.gt34bg',gz),(w,h)=>{BX=q;return bg(w,h)},{key}).then(async()=>{for(const x of b){if(!x.e.isConnected)return;const id=x.e.dataset.z;await M.paint($1('.gt34a',x.e),arch(id,lb),{key:'ga_'+id+lb})}})})}
const run=()=>{try{if(S.screen==='park'&&!(window.__gate&&__gate.cur))deco();else $a('#screen>.park.gt34p:not(.gzgate)').forEach(p=>p.classList.remove('gt34p'))}catch(e){console.log('n34d7',e)}};
let q0=0;const later=()=>{if(q0)return;q0=1;requestAnimationFrame(()=>{q0=0;run()})};
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);run();return r}}
const host=$1('#screen');if(host)new MutationObserver(L0=>{if(S.screen!=='park')return;const p=$1('#screen>.park.gzgate>.gz:not(.gt34)');if(p)run()}).observe(host,{childList:true,subtree:true});
document.addEventListener('click',()=>{if(S.screen==='park')[20,160].forEach(t=>setTimeout(later,t))},true);let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(run,180)});
/* 換頁的星星還蓋著就點：共用的 n34dd_tap.js 在管 */
window.GATE34={run,fit};
{const s=document.createElement('style');s.id='d34css7';s.textContent=`
#screen>.park.gt34p.gzgate{display:flex;flex-direction:column;height:100%;padding:0;gap:0;box-sizing:border-box;overflow:hidden!important}
#screen>.park.gt34p.gzgate>.phead{position:relative;flex:none;top:auto;min-height:44px;margin-bottom:6px;background:none!important;box-shadow:none!important;backdrop-filter:none!important}
.gz.gt34{position:relative;flex:1 1 0;min-height:0;margin:4px;padding:16px 12px 0;gap:10px;border-radius:26px;overflow:hidden;background:#A9DE8E;box-shadow:0 0 0 4px rgba(255,255,255,.78);box-sizing:border-box}
.gt34bg{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden;border-radius:26px}.gt34bg>.m34cv,.gt34a>.m34cv{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.gt34 .gzc{position:relative;z-index:3;align-self:center;width:100%;max-width:640px;box-sizing:border-box;gap:8px;padding:6px 7px 6px 10px;border:3px solid #F4C65E;border-radius:22px;background:linear-gradient(180deg,#FFFEF8,#FFF0D2);box-shadow:0 0 0 3px rgba(255,255,255,.85),0 6px 12px rgba(70,60,40,.24)}
.gt34 .gzc[hidden]{display:none}.gt34 .gzcl{color:#8A46B4;font-weight:800;font-size:17px;gap:5px}.gt34 .gzcl i{width:28px;height:28px}
.gt34 .gzci{flex:1 1 0;height:54px;padding:2px 10px 2px 4px;border:0;border-radius:16px;background:#FFFFFF;color:#4A2A7A;box-shadow:0 0 0 2px #F0D9A8,0 3px 0 1px #E6C27C;text-shadow:none}.gt34 .gzci b{font-size:18px;font-weight:800;color:#4A2A7A;white-space:normal;line-height:1.15;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;text-wrap:balance;word-break:keep-all;overflow-wrap:anywhere}.gt34 .gzci:active{translate:0 3px;box-shadow:0 0 0 2px #F0D9A8}.gt34 .gzci.sel{outline:0;box-shadow:0 0 0 5px #FFC93A,0 0 22px 6px rgba(255,216,90,.9)}
.gt34 .gzci .gznew{right:-7px;top:-11px;animation:none}
@media (max-width:600px) and (orientation:portrait){.gt34 .gzc{padding:6px 7px 6px 8px}.gt34 .gzcl{flex-direction:column;gap:0;font-size:15px;line-height:1.15}.gt34 .gzcl i{width:26px;height:26px}.gt34 .gzci{gap:4px;padding:2px 6px 2px 3px}.gt34 .gzci .pic{width:42px;height:42px}.gt34 .gzci b{font-size:17px;word-break:keep-all;overflow-wrap:anywhere;text-overflow:clip}}
.gt34 .gzg{position:relative;z-index:2;flex:1 1 0;min-height:0;gap:8px 10px;margin-bottom:var(--gtf,110px)}
.gt34 .gzt.gzt{padding:0;border:0;border-radius:40% 40% 18px 18px/30% 30% 18px 18px;background:none;box-shadow:none;overflow:visible;animation:gt34up .5s ease-out backwards calc(var(--dl,0s)*1.2);touch-action:manipulation}
.gt34 .gzt:active{transform:none;translate:0 4px}.gt34 .gzt>*{pointer-events:none}.gt34a{position:absolute;inset:0}
.gt34 .gzt>b{position:absolute;left:50%;bottom:0;translate:-50% 0;z-index:4;min-width:62%;box-sizing:border-box;padding:6px 14px 8px;border-radius:18px;background:linear-gradient(180deg,#FFFEF8,#FFF1D6);color:#4A2A7A;font-weight:800;font-size:clamp(18px,min(5.2vw,4.400vh),30px);line-height:1.2;text-align:center;text-shadow:none;box-shadow:0 0 0 3px #FFFFFF,0 4px 0 3px var(--g2),0 9px 12px rgba(60,50,30,.26);white-space:nowrap}
.gt34fr{position:absolute;right:15%;bottom:15%;height:37%;aspect-ratio:1;z-index:2;pointer-events:none}.gt34fr svg,.gt34pet svg{display:block;width:100%;height:100%;overflow:visible}.gt34fr *{animation:none!important}
.gt34bk{position:absolute;left:14%;bottom:17%;width:46%;display:flex;gap:4%;z-index:2;pointer-events:none;container-type:inline-size}.gt34bk em{flex:1;aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:22%;color:#fff;font-style:normal;font-weight:800;font-size:20cqw;line-height:1;box-shadow:inset 0 3px 0 rgba(255,255,255,.45),inset 0 -4px 0 rgba(60,30,90,.18),0 3px 4px rgba(80,50,30,.25)}.gt34bk em:nth-child(1){background:#FF8AA8}.gt34bk em:nth-child(2){background:#FFB52E;font-family:var(--latin)}.gt34bk em:nth-child(3){background:#5CA8E8;font-family:var(--latin)}
.gt34f{position:absolute;left:calc(50% + var(--gps,0px));bottom:12px;translate:-50% 0;z-index:5;display:flex;align-items:flex-end;justify-content:center;gap:2px}.gt34f>*{cursor:pointer}.gt34pet{display:block;flex:none;margin-bottom:-2px}.gt34pet *{animation:none!important}
.gt34 .gzt .v25peek{left:auto;right:42%;top:auto;bottom:17%;width:30%;max-width:none;z-index:3}.gt34 .gzt .v25tag{right:auto;left:50%;top:19%;translate:-50% 0;z-index:5;white-space:nowrap;font-weight:800;padding:3px 12px;box-shadow:0 0 0 3px #fff,0 3px 6px rgba(80,40,60,.3)}
@media (max-width:600px),(max-height:500px){.gt34fr{bottom:19%}.gt34bk{bottom:23%}.gt34 .gzt .v25peek{bottom:20%}}
@keyframes gt34up{from{opacity:0;transform:translateY(18px)}}
@media (min-aspect-ratio:5/4){.gt34 .gzg{gap:14px}}
@media (min-width:601px) and (min-height:500px){.gz.gt34{padding:22px 24px 0;gap:16px}.gt34 .gzci{height:64px}.gt34 .gzci .pic{width:54px;height:54px}.gt34 .gzci b{font-size:22px}.gt34 .gzcl{font-size:21px}.gt34 .gzcl i{width:34px;height:34px}.gt34 .gzg{gap:16px 22px}.gt34 .gzt>b{padding:8px 20px 10px;border-radius:22px}.gt34f{bottom:16px;gap:6px}}
@media (max-height:500px){#screen>.park.gt34p.gzgate>.phead{margin-bottom:2px}.gz.gt34{padding:8px 12px 0;gap:4px;border-radius:20px}.gt34 .gzc{max-width:430px;padding:3px 6px 3px 8px}.gt34 .gzci{height:44px}.gt34 .gzci b{font-size:16px}.gt34 .gzcl{font-size:16px}.gt34 .gzt>b{font-size:17px;padding:3px 10px 5px;border-radius:14px}.gt34f{bottom:4px}}
@media (max-width:380px){.gz.gt34{padding:12px 9px 0;gap:8px}.gt34 .gzt>b{font-size:18px;padding:5px 9px 7px}.gt34 .gzci{height:48px}.gt34 .gzci b{font-size:16px}.gt34 .gzcl{font-size:16px}}
body.lite .gt34 .gzt.gzt{animation:none}@media (prefers-reduced-motion:reduce){.gt34 .gzt.gzt{animation:none}}
`;document.head.appendChild(s)}
}catch(e){console.log('n34d7',e);window.__d34gerr=String(e&&e.stack||e)}};MAIN(0)}).toString()+')()')})();
