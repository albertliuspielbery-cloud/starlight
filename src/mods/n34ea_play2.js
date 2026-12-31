/* ================= 3.3 挖化石、手作「玩」的畫面（n34ea_play2.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換場景和擺的位置；題目、挖的方法、做的步驟、寶石、存檔、句子都沒有動。底下鋪的場景用 n34e9_play.js 的 MENU34.e5lay。
 *  浮沉小水盆在 n34db_tub.js，這裡不再處理。
 *  4 挖化石：挖的地方跟選單選的一樣（恐龍谷、森林、海邊、火山），沙坑有木框，工具、數量、星星換成看得清楚的奶油色。沒有小鳥蝴蝶。
 *  5 手作小工坊：明亮的工作室，紙放在桌上的切割墊，顏色和工具放在木盒裡。
 *  6 我的小舞台：放舞步的格子換成亮的奶油底，看得清楚要放在哪裡。
 * window.__e34pl=1 看改之前的樣子（要在打開畫面前設）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
if(!window.MENU34||!MENU34.goods||!MENU34.e5lay){if(TRY<60)setTimeout(()=>MAIN(TRY+1),TRY<3?0:100);else console.log('n34ea: 少了 MENU34');return}
const M=window.MENU34,K=M.K,D=M.e5,lay=M.e5lay,noBg=M.e5no;const {n,E,C,R,P,L,T,G,GX,GR,GW,OP,SH,rng,lt,dk,rope,flagT}=K,star=K.star,{B}=M.goods;
const $1=(q,r)=>(r||document).querySelector(q),r4=v=>Math.round(v/4)*4,px=(e,o)=>{for(const k in o)e.style[k]=Math.round(o[k])+'px'};
/* 桌面、前緣、櫃子（三個畫面共用） */
const desk=(W,H,t,e,u,o)=>{let s=R(0,t,W,e-t+4,G(o.a,o.b))+R(0,t,W,5*u,'#FFFFFF',0,OP(.8))+R(0,t-3*u,W,3.4*u,'#A8743E',0,OP(.4));for(let i=-7;i<=7;i++)s+=L(`M${n(W/2+i*W*.1)} ${n(t+5*u)}L${n(W/2+i*W*.15)} ${n(e)}`,o.l,1.3*u,OP(.42));const h=H-e;if(h>2){s+=R(0,e+6*u,W,h,G(lt(o.c,.2),o.c));const m=Math.max(3,Math.round(W/(150*u))),q=W/m;if(h>24*u)for(let i=0;i<m;i++)s+=R(i*q+8*u,e+17*u,q-16*u,h+30,lt(o.c,.42),12*u)+R(i*q+q/2-15*u,e+24*u,30*u,6*u,'#FFD27A',3*u);s+=R(-4,e-2*u,W+8,12*u,G('#F8D3A0','#DDA45E'),5*u)+R(0,e-1*u,W,3.200*u,'#FFFFFF',1.6*u,OP(.5))}return s};
/* ---------- 4. 挖掘地 ---------- */
const GRD={valley:['#E4AE6A','#CE9250','#B87A3E'],beach:['#F0C884','#E0B068','#C08E4C'],forest:['#84B866','#6C9E52','#8A6A44'],volcano:['#C08E76','#A4745E','#7E5648']};
D.dig=(W,H,o)=>{const p=W<600,u=p?W/390:Math.max(.62,Math.min(W/900,H/640)),[c0,c1]=GRD[o.k]||GRD.valley,hz=Math.max(40,o.g);let hh=hz/.58;if(o.k==='beach')hh=hz/(W/hh>1.15?.6:.58);else if(W/hh>1.15)hh=hz/.62;
 let s=(M.SCN['f_'+o.k]||M.SCN.f_valley)(W,hh)+R(0,Math.min(hh,H)-1,W,Math.max(0,H-hh)+4,G(c0,c1));const r=rng(17);for(let i=0;i<Math.round(W*(H-hz)/(9000*u*u));i++)s+=E(r()*W,hz+18*u+r()*(H-hz-20*u),(3+r()*4)*u,(1.4+r()*1.6)*u,dk(c1,.2),OP(.3));
 // 帳篷
 const [x,y,w,h]=o.b;if(o.v&&y-hz>14&&hz>70*u)s+=T(p?W*.84:W*.6,y-10*u,Math.min(1.9*u,hz/64),SH(0,0,24,3)+P('M-22 0L0 -30L22 0Z',G('#FFB38A','#F07E54'))+P('M-7 0L0 -30L7 0Z','#8A5238')+L('M0 -30V-38','#A8743E',1.6)+P('M0 -38L10 -35L0 -31Z','#7EC6F0'));
 // 沙坑的木框
 const q=11*u;s+=E(x+w/2,y+h+q+3*u,w*.53,8*u,'#4A2E1A',OP(.2))+R(x-q,y-q,w+q*2,h+q*2,G('#D8A468','#A8743E'),20*u)+R(x-q+3*u,y-q+2.500*u,w+q*2-6*u,3*u,'#FFFFFF',1.5*u,OP(.35))+R(x-2*u,y-2*u,w+4*u,h+4*u,'#7A4E2A',20*u);for(const [a,b] of [[x-q/2,y-q/2],[x+w+q/2,y-q/2],[x-q/2,y+h+q/2],[x+w+q/2,y+h+q/2]])s+=C(a+(a<W/2?5:-5)*u,b+(b<y+h/2?5:-5)*u,3*u,'#FFE2A0')+C(a+(a<W/2?5:-5)*u,b+(b<y+h/2?5:-5)*u,1.3*u,'#A8743E');
 return s};
function doDig(root){root.__e5=1;const bd=$1('#f26board',root),sy=$1('.f26say',root),sd=$1('.f26side',root);if(!bd||!sy)return;root.classList.add('e5p','e5dg');noBg('fossil26',root);
 const hr=document.createElement('div');hr.className='e5hr';hr.setAttribute('aria-hidden','true');try{hr.innerHTML=princess(S.look)}catch(e){}
 const site=()=>{const b=$1('#p23sites .f26opt.sel',root);return b?b.dataset.k:'valley'};
 const fr=lay(root,'e5di',m=>{const b=m.b(bd),q=m.b(sy);if(b.h<60)return null;const gap=b.y-q.b,ok=gap>74;hr.hidden=!ok;const dm=$1('.gc9fsdec.dm',root);if(dm)dm.style.visibility=ok?'':'hidden';if(ok){if(dm){const d=Math.min(gap*.86,120);px(dm,{left:b.x+b.w*(m.W<600?.44:.4),top:b.y-10-d*.84,width:d});dm.style.bottom='auto'}const hh=(gap-6)*1.26;px(hr,{left:b.x+(m.W<600?14:40),top:q.b+8,height:hh,width:hh*.7})}
  return {n:'dig',o:{k:site(),v:ok?1:0,g:gap>40?r4(q.b-m.top+gap*.66):Math.round(q.b-m.top-8),b:[b.x-4,b.y-m.top,b.w,b.h].map(Math.round)}}},[bd,sy,sd]);root.insertBefore(hr,fr.nextSibling);
 new MutationObserver(()=>fr.isConnected&&fr.__run()).observe(root,{attributes:true,attributeFilter:['class']})}
/* ---------- 5. 手作工作室 ---------- */
D.make=(W,H,o)=>{const p=W<600,u=p?W/390:Math.max(.62,Math.min(W/900,H/640)),t=o.t;if(window.MINI5&&MINI5.on()){try{return MINI5.make(W,H,o,u,p)}catch(e){console.log('make5',e)}}let s=R(0,0,W,t+4,G('#EEF7FF','#D8EAFB'));const r=rng(8);for(let i=0;i<Math.round(W*t/5200/u/u);i++)s+=P(star(r()*W,r()*t,(3+r()*3)*u),'#FFFFFF',OP(.8));
 s+=rope(-10,W+10,4*u,(p?10:13)*u,p?8:15,(x,y,i)=>T(x,y,1.35*u,i%3===0?P('M-9 0H9L0 15Z','#FF9A7A'):i%3===1?R(-8,0,16,14,'#FFFFFF',1.4)+P(star(0,7,5),'#FFD24D'):C(0,7,7.4,'#8ED27A')+C(0,7,3.6,'#FFFFFF')));
 const [x,y,w]=o.cv;
 s+=desk(W,H,t,o.e,u,{a:'#FBE3BE',b:'#EFC48C',l:'#D29C5E',c:'#F0A0B4'});
 // 切割墊
 const g=p?8*u:12*u,a=x-g,b=y-g,c=w+g*2;s+=R(a+3*u,b+7*u,c,c,'#6A4226',22*u,OP(.2))+R(a,b,c,c,G('#7ED0B4','#5CB89A'),22*u);for(let i=1;i<10;i++)s+=L(`M${n(a+c*i/10)} ${n(b+4*u)}V${n(b+c-4*u)}M${n(a+4*u)} ${n(b+c*i/10)}H${n(a+c-4*u)}`,'#FFFFFF',1*u,OP(.4));
 return s};
function doMake(root){root.__e5=1;const cv=$1('#cr23canv',root),tl=$1('#cr23tools',root),mn=$1('#cr23main',root);if(!cv||!mn)return;root.classList.add('e5p','e5mk');noBg('craft23',root);
 const fr=lay(root,'e5ma',m=>{if(mn.hidden)return null;const c=m.b(cv);if(c.h<60)return null;return {n:'make',o:{t:r4(c.y-m.top+(m.W>m.H*1.1?Math.min(c.h*.3,130):c.h*.12)),e:m.H-(m.H>420?26:12),cv:[c.x-4,c.y-m.top,c.w].map(Math.round)}}},[cv,mn]);
 new MutationObserver(()=>fr.isConnected&&fr.__run()).observe(mn,{attributes:true,attributeFilter:['hidden','class']})}
/* ---------- 什麼時候套 ---------- */
const JOB={fossil26:['#screen>.dball.f26',doDig],craft23:['#screen>.cr23',doMake]};
const scan=()=>{if(window.__e34pl||window.__e34cold)return;const j=JOB[S.screen];if(!j)return;try{const r=$1(j[0]);if(r&&!r.__e5)j[1](r)}catch(e){console.log('n34ea',e);window.__e34a=String(e&&e.stack||e)}};
const sc=document.getElementById('screen');if(sc)new MutationObserver(scan).observe(sc,{childList:true});
Object.keys(JOB).forEach(k=>{const f=SCREENS[k];if(typeof f!=='function')return;SCREENS[k]=function(){const r=f.apply(this,arguments);scan();return r}});scan();
const BUB='background:linear-gradient(#FFFEF9,#FFF1DA)!important;color:#4A2A7A!important;border:0!important;border-radius:24px!important;box-shadow:0 0 0 3px #FFFFFF,0 0 0 6px #FFC98A,0 8px 14px rgba(90,50,60,.26)!important;font-weight:800';
const KEY='background:linear-gradient(#FFFFFF,#FFF0D4);border:0;color:#4A2A7A;box-shadow:0 0 0 3px #FFFFFF,0 6px 0 2px #E2B46E,0 10px 12px rgba(60,30,20,.28)';
const WOOD='background:linear-gradient(#D9A66C,#C98E54);box-shadow:inset 0 5px 8px rgba(110,60,20,.28),0 0 0 9px #E6B67E,0 0 0 11px #B07A44,0 16px 18px rgba(80,44,16,.32)';
const css=document.createElement('style');css.id='n34ea-css';css.textContent=`
:is(.e5fl,.e5dg,.e5mk)>.e5fr{box-shadow:0 0 0 4px rgba(255,255,255,.72)}:is(.e5dg,.e5mk).m34rt>:is(.e5fr,.e5hr){display:none!important}
:is(.e5fl,.e5dg,.e5mk):not(.m34rt)>.phead{position:relative;z-index:6}#screen>:is(.e5dg,.e5mk):not(.m34rt)>.phead .gtitle{color:#FFE2A0!important;text-shadow:0 2px 4px rgba(20,10,60,.5)}
#screen>:is(.e5dg,.e5mk).e5p:not(.m34rt){border-radius:0;box-shadow:none;overflow:visible}
/* 挖化石 */
.e5dg.f26:not(.m34rt)>:is(.f26say,.f26main){position:relative;z-index:2}.e5dg:not(.m34rt) .f26say{margin-top:12px}.e5dg .e5hr{position:absolute;z-index:1;pointer-events:none}.e5dg .e5hr[hidden]{display:none}.e5dg .e5hr svg{width:100%;height:100%;display:block}.e5dg:not(.digging):not(.building)>.e5hr{visibility:hidden}
#screen .e5dg #f26say{${BUB};padding:8px 18px;text-align:center;justify-content:center}.e5dg .gc9fsdec.tb{display:none}.e5dg:is(.digging,.building) .gc9fsdec.dm{display:block;z-index:1}.e5dg:not(.digging):not(.building) .gc9fsdec{display:none}
.e5dg:not(.m34rt) .f26main{margin:clamp(26px,(100vh - 640px)*.6,190px) 20px 18px!important;gap:20px}
@media (max-width:600px) and (orientation:portrait){.e5dg:not(.m34rt) .f26main{margin:0 20px 14px!important;gap:16px;justify-content:flex-start!important}.e5dg .f26main::before{content:'';flex:1 1 0;min-height:4px;margin-bottom:-4px}.e5dg .f26side{flex:0 1 auto!important}.e5dg .f26tray.f26tray{flex:0 1 128px!important;min-height:92px!important}#screen .e5dg #f26say{font-size:16.500px;padding:6px 8px;min-height:60px}}
@media (max-height:720px) and (orientation:portrait){.e5dg .p23tool{min-height:50px!important}.e5dg:not(.m34rt) .f26main{gap:14px}.e5dg .f26side{gap:6px}.e5dg .f26count{padding:2px 8px!important}}
.e5dg .f26board{box-shadow:inset 0 0 0 2px rgba(90,50,20,.3)!important}
.e5dg .p23tool{${KEY};border-radius:20px;font-weight:800;font-size:19px;min-height:58px}.e5dg .p23tool.sel{background:linear-gradient(#FFF6C8,#FFDC78);box-shadow:0 0 0 3px #FFFFFF,0 0 0 7px #FFB81E,0 9px 12px 3px rgba(60,30,20,.28)}.e5dg .p23tools{gap:18px;padding:3px 4px 6px}
.e5dg .f26count{background:linear-gradient(#FFFDF6,#FFF1DA)!important;border:0!important;color:#4A2A7A!important;border-radius:20px;box-shadow:0 0 0 3px #FFFFFF,0 5px 0 2px #E2B46E,0 8px 10px rgba(60,30,20,.24);margin:0 4px 6px}.e5dg .f26count span{font-weight:800;color:#4A2A7A!important}.e5dg .f26count b{color:#E8703A!important;font-weight:800}
.e5dg .f26dots{flex-wrap:nowrap!important;gap:3px!important}.e5dg .f26dots i::before{color:#DCD0EC!important;text-shadow:none!important;font-size:22px!important}.e5dg .f26dots i.on::before{color:#FFB81E!important}
@media (max-width:600px){.e5dg .f26dots i::before{font-size:18px!important}.e5dg .f26count{gap:8px!important;flex-wrap:nowrap}.e5dg .f26count span{font-size:16px}}
@media (orientation:portrait) and (min-width:700px){.e5dg .f26main{justify-content:flex-start!important}.e5dg .f26dots i::before{font-size:26px!important}.e5dg .p23tool{font-size:24px;min-height:76px}.e5dg .f26tray.f26tray{min-height:180px}}
@media (orientation:landscape) and (max-height:500px){.e5dg:not(.m34rt) .f26main{margin:18px 18px 16px!important;gap:22px}.e5dg:not(.m34rt) .f26say{margin-top:8px}.e5dg .p23tool{min-height:46px;font-size:16px}.e5dg .f26dots i::before{font-size:15px!important}.e5dg .p23tools{gap:12px}}
/* 化石盤：格子剛好鋪滿，不留半盤空的 */
.e5dg .f26tray.f26tray{grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-template-rows:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(48px,auto);align-content:stretch}.e5dg .f26tray .f26bn{aspect-ratio:auto;min-height:0;overflow:hidden}.e5dg .f26tray .f26bn svg{position:absolute;inset:5%;width:90%;height:90%}.e5dg .f26tray .f26bn b{z-index:1;font-size:14px;font-weight:800}
@media (max-width:600px),(max-height:500px){.e5dg .f26tray.f26tray:has(>:nth-child(9)){grid-template-columns:repeat(5,minmax(0,1fr))!important}}
.e5dg .f26tray.f26tray:empty::before{grid-row:1/-1;width:min(100%,360px);height:min(100%,92px)}
@media (min-width:700px) and (min-height:501px){.e5dg .f26tray.f26tray{padding:14px;gap:10px}.e5dg .f26tray .f26bn b{font-size:18px}#screen .e5dg #f26say,#screen .e5dg #f26say p{font-size:22px}.e5dg .f26count span{font-size:20px}}
@media (min-width:700px) and (min-height:501px) and (orientation:landscape){.e5dg .p23tools{gap:14px}.e5dg .p23tool{flex-direction:column;justify-content:center;gap:0;min-height:92px;font-size:20px;padding:6px 4px}.e5dg .p23tool svg{width:48px;height:48px}.e5dg .f26tray.f26tray{grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:repeat(3,minmax(0,1fr))}}
@media (orientation:landscape) and (max-height:500px){.e5dg .f26tray.f26tray{padding:9px;gap:5px;grid-auto-rows:minmax(40px,auto)}.e5dg .f26count{flex-direction:row!important;flex-wrap:wrap;justify-content:center;gap:0 10px!important}.e5dg .f26count .f26dots{flex:1 1 100%;justify-content:center}.e5dg .f26side{gap:9px}.e5dg .f26tray .f26bn b{display:none}}
/* 手作小工坊 */
#screen>.cr23.e5mk.e5p{background:none!important}.e5mk>.h29cdeco{display:none!important}
.e5mk:not(.m34rt)>:is(.cr23top,.cr23tipw,.cr23main),.e5mk .cr23main>*{position:relative;z-index:2}
#screen .e5mk>.cr23top:not([hidden]){margin-top:26px;background:rgba(255,255,255,.95);box-shadow:0 0 0 3px #FFD27A,0 4px 8px rgba(60,40,90,.2)}.e5mk .cr23stn{color:#4A2A7A!important}#screen .e5mk .cr23dots i::before{color:#DCD0EC;text-shadow:none}#screen .e5mk .cr23dots i.now::before{color:#FFD98A}#screen .e5mk .cr23dots i.on::before{color:#FFB81E}
.e5mk .cr23tipw{padding:0 10px;box-sizing:border-box}.e5mk .cr23tip{${BUB};text-align:center;justify-content:center}
.e5mk .cr23main:not([hidden]){margin:18px 0 38px;gap:18px}.e5mk .cr23canv{box-shadow:0 5px 10px rgba(40,70,60,.28)}
.e5mk .cr23tools{${WOOD};border-radius:22px;max-width:min(440px,100% - 34px)!important;padding:0 8px;overflow-x:hidden}@media (max-width:600px){.e5mk .cr23tools{box-shadow:inset 0 5px 8px rgba(110,60,20,.28),0 0 0 6px #E6B67E,0 0 0 8px #B07A44,0 12px 14px rgba(80,44,16,.3)}}@media (min-width:601px){.e5mk .cr23main:not([hidden]){gap:42px}}.e5mk .cr23tools:empty{visibility:hidden}.e5mk .cr23t0 .cr23sw{max-width:260px}.e5mk .cr23lab,.e5mk .cr23note{color:#FFF6E0;font-weight:800;text-shadow:0 1px 2px rgba(90,50,20,.5)}
.e5mk .cr23main.land .cr23tools{align-self:center;height:min(88%,460px);flex:0 1 400px}
@media (orientation:portrait) and (max-height:720px){#screen .e5mk>.cr23top:not([hidden]){margin-top:14px}.e5mk .cr23main:not([hidden]){margin:14px 0 26px;gap:18px}}
@media (orientation:landscape) and (max-height:500px){#screen .e5mk>.cr23top:not([hidden]){margin-top:8px}.e5mk :is(.cr23t0,.rc32tools) .cr23sw{max-width:210px}.e5mk .cr23t2 .cr23sw{max-width:270px}.e5mk .cr23tools{gap:5px!important}.cr23.e5mk .cr23tools :is(.cr23brb,.cr23stb){min-height:46px;padding:2px 8px}.cr23.e5mk .cr23brb svg{height:18px}.cr23.e5mk .cr23stb svg{width:24px;height:24px}.cr23.e5mk .cr23tools :is(.cr23next,.cr23undo){min-height:44px}.e5mk .cr23main:not([hidden]){margin:0;gap:10px}.cr23.e5mk{column-gap:26px!important;padding:16px 16px 8px 18px!important}.cr23.e5mk .cr23canv{width:min(264px,100vh - 126px)!important;height:min(264px,100vh - 126px)!important}.cr23.e5mk .cr23tools.cr23tools{align-self:center;box-sizing:border-box;width:calc(100% - 14px);margin:0 7px;padding:4px 10px}.e5mk .cr23tools{box-shadow:inset 0 4px 6px rgba(110,60,20,.28),0 0 0 5px #E6B67E,0 0 0 7px #B07A44;height:auto!important}}
@media (max-width:600px) and (orientation:portrait){.e5mk .cr23t2 .cr23lab,.e5mk .cr23t2.cr23lab{display:none}}
@media (min-width:700px) and (min-height:501px){#screen .e5mk .cr23tip{font-size:22px}.e5mk .cr23stn{font-size:20px}.e5mk .cr23lab,.e5mk .cr23note{font-size:20px}.e5mk .cr23pap,.e5mk .cr23ink{width:64px;height:64px}.e5mk .cr23sw{gap:12px;max-width:380px}.e5mk .cr23t0 .cr23sw{max-width:300px}.e5mk .cr23brb,.e5mk .cr23stb{min-width:100px;min-height:78px}.e5mk .cr23brb b,.e5mk .cr23stb b{font-size:18px}.e5mk .cr23brb svg{width:56px;height:32px}.e5mk .cr23stb svg{width:42px;height:42px}.e5mk .cr23part{width:136px;height:136px}.e5mk .cr23tray.n5 .cr23part{width:112px;height:112px;padding:2px}.e5mk .cr23big svg{width:150px;height:156px}.e5mk .cr23main.land .cr23tools{gap:12px;height:auto;max-height:96%;flex:0 1 420px;max-width:420px!important;padding:26px 8px}
.e5mk .rc32tools .cr23sw{max-width:320px}.e5mk .rc32big svg{width:120px;height:120px}.e5mk .rc32hi{width:84px;height:84px}.e5mk .rc32hi svg{width:76px;height:76px}.e5mk .rc32ht b{font-size:26px}.e5mk .rc32ht small{font-size:18px}.e5mk .rc32ask{min-height:72px;font-size:25px}.e5mk .rc32pick{width:132px}.e5mk .rc32pick svg{width:104px;height:104px}.e5mk .rc32pick b{font-size:19px}.e5mk .rc32stk{width:72px;height:72px}}
@media (min-width:601px) and (orientation:portrait){.e5mk .cr23main:not([hidden]){gap:18px}}
/* 回收手作：步驟一排放得下，說明跟木盒同一套 */
.e5mk .rc32tools .cr23note{background:none;padding:2px 6px}
@media (max-width:600px) and (orientation:portrait){#screen .e5mk>.cr23top:not([hidden]){flex-wrap:nowrap;max-width:calc(100% - 12px)}.e5mk .cr23stn{white-space:nowrap}.e5mk .rc32steps{gap:7px}.e5mk .rc32chip{width:44px;height:44px}.e5mk.rc32on .cr23top{padding-left:12px!important;padding-right:12px!important;gap:10px!important}.e5mk .rc32tools .cr23sw{max-width:240px}}
@media (max-height:599px) and (orientation:landscape) and (min-width:761px){.r99ed .r99row:has(.r99slots[data-n="6"]){flex-wrap:nowrap}.r99ed .r99row .r99slots.r99slots[data-n="6"]{flex:1 1 0;justify-content:center;grid-template-columns:repeat(6,minmax(0,60px))}}
@media (max-height:599px) and (orientation:landscape) and (max-width:760px){.r99ed .r99row:has(.r99slots:not([data-n="4"])){row-gap:4px;padding:5px 8px}#screen .r99ed .r99row .r99slots:not([data-n="4"]) .r99slot.r99slot.r99slot{height:44px}}
/* 我的小舞台：放舞步的格子換成亮的奶油底（跟舞步卡同一套） */
.r99ed .r99row{padding:10px;border-radius:22px;background:linear-gradient(#FFFEF9,#FFF1DA)!important;box-shadow:0 0 0 4px #FFFFFF,0 7px 0 2px #CDBBEB!important}.r99ed .r99slot.empty{border-color:#B79AE6;background:#F5EEFF}.r99ed .r99slot.empty.next{border-color:#FFB81E;background:#FFF6D4;box-shadow:0 0 14px rgba(255,190,60,.6)}.r99ed .r99slot.empty .r99dots i{background:#C9B2EE}.r99ed .r99slot.empty>:not(.r99dots):not(svg){color:#7A5AC0!important}
.r99ed :is(.r99add,.r99sub,.r99dice){background:linear-gradient(#A98BEC,#7E5CD0)!important;border:0!important;box-shadow:0 0 0 3px #FFFFFF,0 4px 0 2px #5E3FB0!important;color:#FFFFFF!important}
.r99ed .r99tray{background:linear-gradient(#FFFEF9,#FFF1DA)!important;box-shadow:0 0 0 4px #FFFFFF,0 7px 0 2px #CDBBEB!important}
@media (max-width:600px) and (orientation:portrait){.r99ed .r99row{padding:8px}.r99ed .r99scr{padding-bottom:8px}#screen .r99ed .r99slots .r99slot.r99slot{min-height:0;aspect-ratio:auto;height:54px}}
@media (max-height:720px) and (orientation:portrait){#screen .r99ed .r99top.r99top{height:112px}}
@media (max-height:599px) and (orientation:landscape){.r99ed .r99row{padding:6px 8px;gap:6px}.r99ed .r99row:has(.r99slots[data-n="4"]){flex-wrap:nowrap}.r99ed .r99row .r99slots.r99slots[data-n="4"]{flex:1 1 0;justify-content:center;grid-template-columns:repeat(4,minmax(0,60px))}#screen .r99ed .r99slots .r99slot.r99slot{min-height:0;aspect-ratio:auto;height:52px}}
`;document.head.appendChild(css);if(window.__e34pl||window.__e34cold)css.disabled=true;
}catch(e){console.log('n34ea',e);window.__e34a=String(e&&e.stack||e)}};MAIN(0)}).toString()+')()')})();
