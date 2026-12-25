/* ================= 3.3 浮沉小水盆「玩」的畫面重做（n34db_tub.js，D33）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 猜一猜、讓它浮起來：整頁是一間教室。水盆放大、放在桌上；選項也放在桌面上；星星、東西的名字、小知識都寫在黑板上；主角和小鴨站在桌子後面看。
 * 只換樣子和位置：題目、答案、寶石、語音、東西怎麼掉下去都是原本的程式（水面、水底是照水盆的高度算的，放大也對得上）。沒有新台詞。
 * window.__d34oldtub=1 看改之前的樣子（比對用，要在打開畫面前設）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
if(!window.MENU34||!MENU34.K.house){if(TRY<60)setTimeout(()=>MAIN(TRY+1),TRY<3?0:100);else console.log('n34db: 少了要用的東西');return}
const M=window.MENU34,K=M.K,$1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
const {n,E,C,R,P,L,T,G,GR,GW,OP,SH,lt,rope,star}=K;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- 1. 教室（q：版面算好的位置） ---------- */
const flask=(x,y,k,c)=>T(x,y,k,SH(0,0,13,2.4)+P('M-4 -30V-20L-13 -3Q-14 0 -10 0H10Q14 0 13 -3L4 -20V-30Z','#FFFFFF',OP(.75))+P('M-8.500 -11H8.500L12 -3Q13 -1 10 -1H-10Q-13 -1 -12 -3Z',c)+R(-6,-33,12,4,'#FFFFFF',2)+L('M-6 -12L-9 -5','#FFFFFF',1.800,OP(.8)));
const scene=q=>(W,H)=>{const {pt,low,ty,bd,tk,sW}=q,u=pt?W/370:low?H/300:Math.min(W/1090,H/680)*1.25;let s=R(0,0,W,ty+4,G('#D8F3EE','#C2E8E2'));const m=Math.ceil(W/(30*u));for(let i=0;i<m;i++)s+=R(i*30*u,0,14*u,ty+4,'#FFFFFF',0,OP(.3));
 s+=R(0,ty-26*u,W,30*u,'#A9D9D2')+R(0,ty-28*u,W,4*u,'#FFFFFF');
 // 黑板
 const b=bd;s+=R(b.x-7*u,b.y-3*u,b.w+14*u,b.h+14*u,'#5A3A2A',12*u,OP(.12))+R(b.x-7*u,b.y-7*u,b.w+14*u,b.h+14*u,G('#E2AE72','#BE8448'),11*u)+R(b.x,b.y,b.w,b.h,G('#4C9A7A','#33775C'),6*u);const ck=(x,y,k,t)=>T(x,y,k*u,t),W2='#FFFFFF';
 s+=(low?'':ck(b.x+20*u,b.y+b.h-20*u,1,L('M-10 0q5 -6 10 0t10 0t10 0M-10 8q5 -6 10 0t10 0t10 0',W2,1.800,OP(.5))))+(pt?'':ck(b.x+b.w-26*u,b.y+b.h-18*u,1,P('M-10 0Q-2 -9 9 0Q-2 9 -10 0ZM9 0L17 -6V6Z','none',' stroke="#FFFFFF" stroke-width="1.800" stroke-linejoin="round" opacity=".5"')+C(-4,-1,1.300,W2,OP(.6))));
 if(!low)s+=R(b.x+b.w*.3,b.y+b.h+5*u,b.w*.4,5*u,'#D8A066',2.500*u)+R(b.x+b.w*.34,b.y+b.h+1.500*u,16*u,4*u,'#FFFFFF',2*u)+R(b.x+b.w*.44,b.y+b.h+1.500*u,11*u,4*u,'#FFE27A',2*u)+R(b.x+b.w*.58,b.y+b.h-1.500*u,17*u,7*u,'#8468D0',2*u);
 s+=rope(-8,W+8,0,(low?3:5)*u,pt?8:16,(x,y,i)=>C(x,y+3*u,8*u,GW('#FFE9A0',.7))+C(x,y+3*u,2.800*u,['#FFE27A','#FFB0C4','#A8DCF8'][i%3]),'#B8906A');
 // 桌子：桌面往前鋪到最下面
 s+=R(0,ty,W,H-ty+2,G('#FBE3BC','#F0C68E','#E2AC6C'))+R(0,ty,W,3*u,'#FFF4DC')+[.2,.42,.68].map(t=>L(`M0 ${n(ty+(H-ty)*t)}H${n(W)}`,'#CF9756',1.200*u,OP(.32))).join('')+[-3,-2,-1,1,2,3].map(i=>L(`M${n(W/2+i*W*.14)} ${n(ty)}L${n(W/2+i*W*.21)} ${n(H)}`,'#CF9756',1*u,OP(.18))).join('');
 const fr=(low?7:11)*u;s+=R(0,H-fr,W,fr+2,G('#D89C58','#BE7F40'))+R(0,H-fr,W,2.400*u,'#FFE3B4',0,OP(.8));
 // 水盆下面的藍墊子和影子
 const mx=tk.x-tk.w*.045,mw=tk.w*1.090,my=tk.y+tk.h-10*u;s+=P(`M${n(mx+12*u)} ${n(my-13*u)}H${n(mx+mw-12*u)}L${n(mx+mw)} ${n(my+15*u)}Q${n(mx+mw)} ${n(my+19*u)} ${n(mx+mw-6*u)} ${n(my+19*u)}H${n(mx+6*u)}Q${n(mx)} ${n(my+19*u)} ${n(mx)} ${n(my+15*u)}Z`,G('#A8D4F6','#7DB4E8'))+L(`M${n(mx+9*u)} ${n(my+13*u)}H${n(mx+mw-9*u)}`,'#FFFFFF',1.800*u,` stroke-dasharray="${n(6*u)} ${n(5*u)}" opacity=".8"`)+E(tk.x+tk.w/2,tk.y+tk.h+1*u,tk.w*.49,6*u,'#2A4A7A',OP(.2));
 // 桌面上的小東西
 if(!pt){s+=flask(tk.x-(low?16:20)*u,ty+(low?22:26)*u,(low?.9:1.350)*u,'#FF9AC0')+flask(tk.x+tk.w+(low?15:19)*u,ty+(low?22:26)*u,(low?.9:1.350)*u,'#FFC94D')}
 if(low)s+=R(sW+2*u,6*u,W-sW-10*u,H-22*u,G('#E8B67C','#C98F52'),14*u)+R(sW+8*u,12*u,W-sW-22*u,H-34*u,G('#FFF4DC','#F6DDB2'),10*u);
 return s};
/* ---------- 2. 版面 ---------- */
function fit(root){const sc=$1(':scope>.fscene',root);if(!sc)return;const W=sc.clientWidth,H=sc.clientHeight;if(W<80||H<80)return;const low=H<340&&W>H*1.300,pt=!low&&W<H*1.050,lf=root.classList.contains('gb9lift'),big=W>600,px=v=>Math.round(v)+'px',V={};
 const k=pt&&!big?.46:.42;let tk,ty,bd,sW=W,o=[],n2=0,nm,sp,st,fa,tipY,hr,dk,bc=0;
 const box=(tb,avail,mw)=>{const h=Math.min(avail/(1+1.250*k),mw/1.500);return {w:h*1.500,h,y:tb-h}};
 if(pt){bd={x:W*.055,y:big?26:18};bd.w=W-bd.x*2;bd.h=lf?cl(H*.2,122,220):cl(H*.185,104,210);let oh=lf?cl(H*.19,104,190):cl(H*.16,84,160);const pad=big?26:16,top=bd.y+bd.h-(big?20:12);let av=H-pad*2-oh-top;tk=box(0,av,W*.94);const ex=av-tk.h*(1+1.250*k);if(ex>0){const add=Math.min(ex*.55,(lf?W*.4:big?200:128)-oh);if(add>0)oh+=add}
  const tb=H-pad*2-oh-Math.max(0,(H-pad*2-oh-top-tk.h*(1+1.250*k))*.35);tk.y=tb-tk.h;tk.x=(W-tk.w)/2;ty=tk.y+tk.h*.17;const y=H-pad-oh+(big?2:3),g=big?22:12,N=lf?3:2,mxw=lf?230:300,w=Math.min(mxw,(W-g*(N+1))/N),x0=(W-w*N-g*(N-1))/2;for(let i=0;i<N;i++)o.push([x0+i*(w+g),y,w,oh]);bc=lf||oh>=126;
  st=[W/2,bd.y+(big?14:7)];const ny=bd.y+bd.h*(big?.62:.64),ss=big?72:52,sx=bd.x+bd.w-ss-(big?26:10);nm=[(bd.x+sx)/2+(big?12:4),ny,sx-bd.x-18];sp=[sx,ny-ss/2,ss];n2=bd.y+bd.h-(big?40:26);fa=[W/2,bd.y+(big?52:34),bd.w-14];tipY=[W/2,y+oh/2];
  const hh=Math.min(tk.h*.78,340),dw=Math.min(tk.h*.6,250);hr=[W-hh*.7-(big?W*.05:4),tk.y-hh*.52,hh,ty+1];dk=[big?W*.05:2,tk.y-dw*.6,dw,ty+1]}
 else{const cw=low?cl(W*.27,158,214):0;sW=W-cw;const rh=lf&&!low?cl(H*.15,84,112):0,tb=H-(low?16:30)-(rh?rh+20:0);tk=box(tb,tb-(low?10:26),sW*(low?.6:.56));tk.x=(sW-tk.w)/2;ty=tb-tk.h*.46;const side=(sW-tk.w)/2,gl=k*tk.h*.7;
  const hh=Math.min(low?190:330,(side-8)/.7,(ty-(low?96:210))/.62*(low?1.080:1.150)),dw=Math.min(hh*.64,side-10);hr=[sW-side/2-hh*.35,ty-hh*.64,hh,ty+1];dk=[side/2-dw/2,ty-dw*.8,dw,ty+1];
  bd=low?{x:12,y:12,w:sW-24,h:Math.max(80,Math.min(hr[1]+6,H*.4)-12)}:{x:W*.06,y:28,w:W*.88,h:Math.max(120,hr[1]-46)};const fw=sW/2-gl-bd.x-(low?6:26),cx=bd.x+fw/2+(low?2:12),ss=low?46:66;
  if(low){nm=[cx,bd.y+bd.h*.34,fw-6];st=[cx,bd.y+bd.h*.64];fa=[sW-bd.x-fw/2-2,bd.y+6,fw-4]}else{nm=[cx-ss*.55,bd.y+bd.h*.38,fw-ss-20];st=[cx,bd.y+bd.h*.7];fa=[W-bd.x-fw/2-12,bd.y+bd.h*.16,fw-10]}
  if(low){const x=sW+(cw-10)*.5-(cw-38)/2,w=cw-38,N=lf?3:2,g=8,h=(H-46-ss-g*(N+1))/N;let y=18;for(let i=0;i<N;i++){o.push([x,y,w,h]);y+=h+g;if(i===(lf?N-1:0)){sp=[x+w/2-ss/2,y,ss];y+=ss+g}}bc=0;tipY=[sW+(cw-10)*.5,H*.42]}
  else if(lf){const g=24,w=Math.min(260,(W-g*4)/3),x0=(W-w*3-g*2)/2,y=H-rh-20;for(let i=0;i<3;i++)o.push([x0+i*(w+g),y,w,rh]);sp=[nm[0]+fw/2-ss*.35,nm[1]-ss/2,ss];tipY=[W/2,y+rh/2]}
  else{const w=Math.min(212,side-40),h=Math.min(H-ty-44,176),y=ty+(H-ty)*.52-h/2;o=[[side/2-w/2,y,w,h],[W-side/2-w/2,y,w,h]];bc=h>=126;sp=[nm[0]+fw/2-ss*.35,nm[1]-ss/2,ss];tipY=[cx,nm[1]]}}
 V['--tx']=px(tk.x);V['--ty']=px(tk.y);V['--tw']=px(tk.w);V['--th']=px(tk.h);V['--ik']=k*100+'%';o.forEach((r,i)=>['x','y','w','h'].forEach((c,j)=>V['--o'+i+c]=px(r[j])));const ih=o[0][3];V['--ic']=px(bc?Math.min(ih*.6,o[0][2]*.62):Math.min(ih*.78,o[0][2]*.4));V['--of']=px(bc?cl(ih*.17,18,30):cl(o[0][2]*(lf?.105:.145),16,lf?26:32));
 V['--n2']=px(n2);V['--fh']=px(pt?bd.y+bd.h-fa[1]-6:0);root.__nw=nm[2];root.__nf=low?20:big?34:25;V['--nx']=px(nm[0]);V['--ny']=px(nm[1]);V['--nw']=px(nm[2]);V['--sx']=px(sp[0]);V['--sy']=px(sp[1]);V['--ss']=px(sp[2]);const sf=low?Math.min(18,(fa[2]-30)/8):big?30:23;V['--stx']=px(low?Math.max(st[0]-4,bd.x+15+((lf?4:8)*(sf+3)-3)/2):st[0]);V['--sty']=px(st[1]);V['--sf']=px(sf);V['--sg']=low?'3px':'5px';V['--fx']=px(fa[0]);V['--fy']=px(fa[1]);V['--fw']=px(fa[2]);V['--ff']=px(low?15:big?21:17);V['--ix']=px(tipY[0]);V['--iy']=px(tipY[1]);
 V['--hx']=px(hr[0]);V['--hy']=px(hr[1]);V['--hw']=px(hr[2]*.7);V['--hh']=px(hr[3]-hr[1]);V['--dx0']=px(dk[0]);V['--dy']=px(dk[1]);V['--dw']=px(dk[2]);V['--dh']=px(dk[3]-dk[1]);V['--ox']=px(sc.offsetLeft+sc.clientLeft);V['--oy']=px(sc.offsetTop+sc.clientTop);V['--ow']=px(W);V['--oh']=px(H);V['--tby']=px(ty);
 for(const a in V)root.style.setProperty(a,V[a]);nameFit(root);root.classList.toggle('pt',pt);root.classList.toggle('low',low);root.classList.toggle('ls',!pt&&!low);root.classList.toggle('bc',!!bc);
 const q={pt,low,ty,bd,tk,sW};M.paint($1('.tb34bg',sc),scene(q),{key:'tub'+[pt,low,ty,bd.x,bd.y,bd.w,bd.h,tk.x,tk.y,tk.w,sW].map(v=>Math.round(+v)).join()})}
function nameFit(root){const e=$1('#fname',root);if(!e||!root.__nf)return;const c=(e.textContent||'').trim().length||1,f=Math.min(root.__nf,(root.__nw-44)/c);root.style.setProperty('--nf',Math.max(15,f).toFixed(1)+'px')}
function deco(root){if(window.__d34oldtub||root.classList.contains('tb34')||!$1('#fname',root)||!$1('#ftank',root))return;const sc=$1(':scope>.fscene',root);if(!sc)return;root.classList.add('tb34');const b=document.createElement('div');b.className='tb34bg';b.setAttribute('aria-hidden','true');sc.insertBefore(b,sc.firstChild);fit(root);let w=0,h=0;
 if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(()=>{if(!root.isConnected){ro.disconnect();return}if(sc.clientWidth!==w||sc.clientHeight!==h){w=sc.clientWidth;h=sc.clientHeight;fit(root)}});ro.observe(sc)}
 // 長的名字（剝皮橘子、鐵叉子…）放得下一行；小知識整個詞才換行
 const pf=()=>{nameFit(root);const c=$1('.p24fsf',sc),s=$1('.p24fsf>span:last-child',sc);if(c){const on=c.classList.contains('on'),sh=!$1('b',c)&&(s?s.textContent.length:0)<=13;root.classList.toggle('q1',on&&sh);root.classList.toggle('q2',on&&!sh)}if(s&&s.dataset.w34==null&&window.PH34)try{PH34(s)}catch(e){}};new MutationObserver(pf).observe(sc,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})}
const look=()=>{try{if(S.screen!=='floatsink')return;const r=$1('#screen>.floatsink:not(.gb9pre):not(.tb34)');if(r)deco(r)}catch(e){console.log('n34db',e)}};
const host=$1('#screen');if(host)new MutationObserver(look).observe(host,{childList:true});
{const _f=SCREENS.floatsink;if(typeof _f==='function')SCREENS.floatsink=function(){const r=_f.apply(this,arguments);look();return r}}
window.TUB34={fit,deco};
{const s=document.createElement('style');s.id='d34cssb';s.textContent=`
#screen>.floatsink.tb34.tb34{position:relative;display:flex!important;flex-direction:column;height:100%;min-height:0;gap:0;padding:0;box-sizing:border-box}
#screen>.floatsink.tb34.tb34>.fscene{flex:1 1 0!important;position:relative;height:auto!important;min-height:0;margin:4px!important;border-radius:26px;overflow:hidden;background:linear-gradient(180deg,#CFEEE9 0,#C2E8E2 var(--tby),#FBE3BC var(--tby),#E2AC6C);box-shadow:0 0 0 4px rgba(255,255,255,.78)}
.tb34>.fscene>.bg{display:none}.tb34bg{position:absolute;inset:0;z-index:0;pointer-events:none}.tb34bg>.m34cv{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
.floatsink.tb34.tb34 .ftank{left:var(--tx);top:var(--ty);bottom:auto;width:var(--tw);height:var(--th);max-width:none;aspect-ratio:auto;transform:none;z-index:3}
.floatsink.tb34.tb34 .ftank .fitem,.floatsink.tb34.tb34 .ftank .gb9hp{height:var(--ik)}.floatsink.tb34 .ftank .fitem:empty{visibility:hidden}
.floatsink.tb34.tb34 .fme{display:block;left:var(--hx);right:auto;top:var(--hy);bottom:auto;width:var(--hw);height:var(--hh);z-index:2}.floatsink.tb34.tb34 .fhelp{display:block;left:var(--dx0);right:auto;top:var(--dy);bottom:auto;width:var(--dw);height:var(--dh);z-index:2}.floatsink.tb34 :is(.fme,.fhelp){-webkit-clip-path:inset(-60% -30% 0 -30%);clip-path:inset(-60% -30% 0 -30%)}.floatsink.tb34 :is(.fme,.fhelp) svg{display:block;width:100%;height:auto;overflow:visible}
.floatsink.tb34.tb34 .fname{left:var(--nx);top:var(--ny);translate:-50% -50%;max-width:var(--nw);padding:3px 20px 5px;font-size:var(--nf);line-height:1.3;color:#4A2A7A;background:linear-gradient(180deg,#FFFEF8,#FFF1D6);box-shadow:0 0 0 3px #FFFFFF,0 4px 0 2px #E6C27C;z-index:4}.floatsink.tb34 .fname b{font-weight:800}
.floatsink.tb34.tb34>.dnotes{position:absolute;left:calc(var(--ox) + var(--stx));top:calc(var(--oy) + var(--sty));translate:-50% 0;margin:0;gap:var(--sg);flex-wrap:nowrap;z-index:4;pointer-events:none}.floatsink.tb34.tb34>.dnotes i{font-size:var(--sf)!important;line-height:1.1;color:rgba(255,255,255,.4)}.floatsink.tb34.tb34>.dnotes i.on{color:#FFE27A;transform:none}
.floatsink.tb34.tb34 .p24fsf{left:var(--fx);top:var(--fy);bottom:auto;transform:none;translate:-50% 0;width:max-content;max-width:var(--fw);box-sizing:border-box;padding:7px 14px 9px;font-size:var(--ff);font-weight:700;line-height:1.35;color:#4A2A7A;background:linear-gradient(180deg,#FFFEF8,#FFF1D6);box-shadow:0 0 0 3px #FFFFFF,0 5px 12px rgba(30,60,50,.35);z-index:7}.floatsink.tb34 .p24fsf>span{text-wrap:balance}.floatsink.tb34:is(.ls,.low) .p24fsf{flex-direction:column;gap:3px;text-align:center}.floatsink.tb34 .p24fsf b{font-weight:800}
/* 直放：問句在上、名字在下；兩行的小知識蓋滿名字那一排 */.floatsink.tb34.pt.q1 .p24fsf{left:calc(var(--fx) - 24px)}.floatsink.tb34.pt.q1.q1 .fname{top:var(--n2);font-size:calc(var(--nf)*.86);padding:1px 16px 3px}.floatsink.tb34.pt.q2 .p24fsf{min-height:var(--fh);width:var(--fw);justify-content:center}.floatsink.tb34.pt.q2 :is(.fname,.fspeak){visibility:hidden}
.floatsink.tb34.tb34>.dq{position:absolute;left:var(--ox);top:var(--oy);width:var(--ow);height:var(--oh);min-height:0!important;margin:0;padding:0;display:block;pointer-events:none;z-index:5}.floatsink.tb34 .dq>*{pointer-events:auto}.floatsink.tb34 .dq :is(.fbtns,.gb9hbtns){display:contents}
.floatsink.tb34.tb34 .dq .dtip{position:absolute;left:var(--ix);top:var(--iy);translate:-50% -50%;width:max-content;max-width:calc(var(--ow) - 30px);box-sizing:border-box;padding:7px 22px 9px;border-radius:24px;background:linear-gradient(180deg,#FFFEF8,#FFF1D6);color:#4A2A7A;font-size:clamp(20px,2.600vw,28px);font-weight:800;text-align:center;text-wrap:balance;box-shadow:0 0 0 3px #FFFFFF,0 4px 0 2px #E6C27C}.floatsink.tb34.low .dq .dtip{max-width:calc(var(--o0w) + 6px);padding:6px 10px 8px;font-size:17px}
.floatsink.tb34.tb34 .dq :is(.fbtn,.gb9hb){position:absolute;box-sizing:border-box;margin:0;padding:4px 8px 6px;display:flex;flex-direction:row;align-items:center;justify-content:center;gap:6px;border:4px solid #FFFFFF;border-radius:26px;color:#4A2A7A}
.floatsink.tb34.bc .dq :is(.fbtn,.gb9hb){flex-direction:column;gap:0}
.floatsink.tb34.tb34 .dq :is(.fbtn.up,.gb9hb:nth-child(1)){left:var(--o0x);top:var(--o0y);width:var(--o0w);height:var(--o0h)}.floatsink.tb34.tb34 .dq :is(.fbtn.down,.gb9hb:nth-child(2)){left:var(--o1x);top:var(--o1y);width:var(--o1w);height:var(--o1h)}.floatsink.tb34.tb34 .dq .gb9hb:nth-child(3){left:var(--o2x);top:var(--o2y);width:var(--o2w);height:var(--o2h)}
.floatsink.tb34.tb34 .dq .fbtn.up{box-shadow:0 6px 0 #D9982E,0 11px 14px rgba(110,60,20,.28)}.floatsink.tb34.tb34 .dq .fbtn.down{box-shadow:0 6px 0 #4F86CE,0 11px 14px rgba(110,60,20,.28)}.floatsink.tb34.tb34 .dq .gb9hb{background:linear-gradient(180deg,#FFFFFF,#EAF5FF);box-shadow:0 6px 0 #A9C8E8,0 11px 14px rgba(110,60,20,.28)}
.floatsink.tb34.tb34 .dq :is(.fbtn,.gb9hb) svg{flex:none;width:var(--ic);height:var(--ic)}.floatsink.tb34.tb34 .dq :is(.fbtn,.gb9hb) b{font-size:var(--of);font-weight:800;line-height:1.2;white-space:nowrap}
.floatsink.tb34.tb34 .dq .fbtn.picked{outline:0;box-shadow:0 0 0 5px #FFFFFF,0 0 0 9px #B98CFF}.floatsink.tb34.tb34 .dq :is(.fbtn,.gb9hb).win{box-shadow:0 0 0 5px #5FD08A,0 0 26px 6px #8DF0B4}.floatsink.tb34.tb34 .dq :is(.fbtn,.gb9hb).hintglow{box-shadow:0 0 0 6px #FFC93A,0 0 28px 8px #FFE27A}.floatsink.tb34.tb34 .dq .fbtn:is(.picked,.win,.hintglow){transform:none}
.floatsink.tb34.tb34 .dq .fspeak{position:absolute;left:var(--sx);top:var(--sy);width:var(--ss);height:var(--ss);margin:0;box-sizing:border-box}
`;document.head.appendChild(s)}
}catch(e){console.log('n34db',e);window.__d34tuberr=String(e&&e.stack||e)}};MAIN(0)}).toString()+')()')})();
