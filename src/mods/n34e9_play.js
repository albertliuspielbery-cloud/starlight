/* ================= 3.3 收銀台、小小廚師「玩」的畫面（n34e9_play.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換場景和擺的位置；題目、價錢、寶石、存檔、句子都沒有動。整個畫面是一個完整的地方，題目和選項放在場景裡的東西上。
 *  1 收銀台：店面拉到底。客人和主角站在櫃台後面，買的東西和錢放在櫃台的墊子上，三個答案是收銀機的按鍵。六家店用自己的顏色和商品。
 *  找錢題：客人付的十元硬幣畫出來，放在客人前面的櫃台上，不識字也看得懂。
 *  （順便）火箭飛行手機橫放，星星數往右移，不被「遊樂園」三個字蓋住。
 *  2 小小廚師：廚房拉到底。客人和小廚師站在料理台後面，盤子在桌墊上，材料排在木盤裡（五樣一排，六樣以上分兩排）。
 * 貨架上的商品跟選單同一套（n34e5_menuscn.js 的 M.goods）。window.__e34pl=1 看改之前的樣子（要在打開畫面前設）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
if(!window.MENU34||!MENU34.goods){if(TRY<60)setTimeout(()=>MAIN(TRY+1),TRY<3?0:100);else console.log('n34e9: 少了 MENU34');return}
const M=window.MENU34,K=M.K;const {n,E,C,R,P,L,T,G,GX,GR,GW,OP,SH,rng,lt,dk,rope,flagT}=K,star=K.star;const {G6,SC,crate}=M.goods;
const $1=(q,r)=>(r||document).querySelector(q),r4=v=>Math.round(v/4)*4;
/* 底下鋪一張場景：geo 量出位置（單位：root 自己的像素），變了才重畫 */
const lay=(root,cls,geo,watch)=>{const f=document.createElement('div');f.className='e5fr '+cls;f.setAttribute('aria-hidden','true');f.innerHTML='<div class="m34bg"></div>';root.insertBefore(f,root.firstChild);const bg=f.firstChild;let last='',t=0;
 const run=()=>{if(!f.isConnected){ro&&ro.disconnect();return}const rr=root.getBoundingClientRect(),z=rr.width/(root.offsetWidth||1)||1,h=$1(':scope>.phead',root);let top=0;if(h&&h.offsetHeight&&h.offsetHeight<90&&getComputedStyle(h).position!=='absolute')top=Math.round((h.getBoundingClientRect().bottom-rr.top)/z)+5;
  const W=root.offsetWidth-8,H=root.offsetHeight-top-4;if(W<60||H<60||getComputedStyle(f).display==='none')return;const b=e=>{const r=e.getBoundingClientRect();return {x:(r.left-rr.left)/z,y:(r.top-rr.top)/z,w:r.width/z,h:r.height/z,r:(r.right-rr.left)/z,b:(r.bottom-rr.top)/z}};
  const q=geo({W,H,top,b,f});if(!q)return;const o=q.o||{},y0=q.y0||0;f.style.top=(top+y0)+'px';f.style.height=(H-y0)+'px';const k=JSON.stringify([q.n,W,H-y0,o]);if(k===last)return;last=k;M.paint(bg,(w,h2)=>D[q.n](w,h2,o),{key:'e5'+k})};
 const ro=typeof ResizeObserver==='function'?new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(run,last?90:0)}):null;f.__run=run;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(run,0)}).observe(root,{attributes:true,attributeFilter:['class']});if(ro){ro.observe(root);(watch||[]).forEach(e=>e&&ro.observe(e))}run();return f};
const D=M.e5={};
/* 舊的整頁背景圖（n25f）有新場景以後就不用了 */
const noBg=(k,root)=>{const f=()=>{try{if(window.F25&&F25.PB)delete F25.PB[k];['background-image','background-size','background-position','background-repeat'].forEach(q=>root.style.removeProperty(q));root.classList.remove('v22bgon','f25bgon')}catch(e){}};f();[60,400].forEach(t=>setTimeout(f,t));new MutationObserver(()=>{if(root.style.getPropertyValue('background-image'))f()}).observe(root,{attributes:true,attributeFilter:['style']})};
M.e5lay=lay;M.e5no=noBg;
/* ---------- 1. 店裡面：遮雨棚、牆、貨架、地板、櫃台、收銀機 ---------- */
D.shop=(W,H,o)=>{const p=H>W,u=p?W/390:Math.max(.62,Math.min(W/1000,H/640)),[c0,w0]=SC[o.k]||SC.fruit,g=(G6[o.k]||G6.fruit)(),cy=o.c,ey=o.e,f=cy-Math.max(22*u,cy*.13);let s=R(0,0,W,f+4,G(lt(w0,.45),w0));
 for(let x=0,i=0;x<W;x+=26*u,i++)if(i%2)s+=R(x,0,26*u,f,'#FFFFFF',0,OP(.28));
 s+=R(0,f-9*u,W,10*u,G('#FFFFFF',lt(c0,.72)))+R(0,f,W,cy-f+6,G('#F6E3CC','#E4C9AA'));for(let i=-8;i<=8;i++)s+=L(`M${n(W/2+i*W*.09)} ${n(f)}L${n(W/2+i*W*.115)} ${n(cy)}`,'#D2B08C',1.2*u,OP(.5));
 const ah=Math.min(46*u,cy*.2),x0=W*.045,x1=W*.955,y0=ah+Math.max(10*u,cy*.05),y1=f-4*u,rows=Math.max(1,Math.min(3,Math.floor((y1-y0)/(72*u)))),rh=(y1-y0)/rows,m=p?5:Math.max(6,Math.round((x1-x0)/(96*u))),z=Math.min(rh*.7/21,(x1-x0)/m*.8/22)*(o.k==='g27flower'?.86:1);
 s+=R(x0-6*u,y0-8*u,x1-x0+12*u,y1-y0+14*u,G('#E9BC86','#CF9A5E'),9*u)+R(x0,y0-2*u,x1-x0,y1-y0+3*u,G('#FFF9EC',lt(w0,.35)),4*u);
 for(let r=0;r<rows;r++){const y=y0+rh*(r+1)-7*u;s+=E(W/2,y+8*u,(x1-x0)*.49,3*u,'#8A5E3E',OP(.1));for(let i=0;i<m;i++)s+=T(x0+(x1-x0)*(i+.5)/m,y,z,g[(i+r*3)%g.length]);s+=R(x0,y,x1-x0,7*u,G('#F0C48E','#D2A064'),2*u)}
 const k=Math.max(6,Math.round(W/(54*u))),aw=W/k;for(let i=0;i<k;i++)s+=P(`M${n(i*aw)} -4H${n((i+1)*aw)}V${n(ah*.62)}A${n(aw/2)} ${n(ah*.36)} 0 0 1 ${n(i*aw)} ${n(ah*.62)}Z`,i%2?G('#FFFFFF','#F4ECF6'):G(lt(c0,.25),c0));s+=E(W/2,ah+2*u,W*.5,3*u,'#5A3A6A',OP(.08));
 // 櫃台檯面
 s+=R(0,cy,W,ey-cy+4,G('#FFF7E8','#F9E4C2'))+R(0,cy,W,5*u,'#FFFFFF',0,OP(.8))+R(0,cy-3*u,W,3.4*u,'#C08A54',0,OP(.55));for(let i=1;i<4;i++)s+=L(`M0 ${n(cy+(ey-cy)*i/4)}H${n(W)}`,'#EBCB9C',1.2*u,OP(.45));
 if(W>780&&!o.side){s+=T(W*.068,ey-10*u,1.9*u,(()=>{const q=G6[o.k]();return crate(0,0,1,[q[0],q[1],q[2]])})())+T(W*.932,ey-10*u,1.9*u,SH(0,1,16,3)+P('M-13 0L-15 -30H15L13 0Z',GX('#F6DDB4','#E0B982'))+P('M-15 -30L-11 -34L-7 -30L-3 -34L1 -30L5 -34L9 -30L13 -34L15 -30Z','#EBC894')+P(star(0,-14,7),'#FFFFFF',OP(.85))+T(-5,-29,.8,g[0])+T(6,-29,.8,g[1])+P('M-15 -30L-13 0H13L15 -30Z',GX('#F6DDB4','#E0B982'))+P(star(0,-14,7),'#FFFFFF',OP(.85)))}
 // 前緣和櫃台正面
 const h=H-ey;s+=R(0,ey+8*u,W,h,G(lt(c0,.12),dk(c0,.06)));const pw=Math.max(84*u,W/Math.max(3,Math.round(W/(130*u))));if(h>40*u)for(let x=(W%pw)/2-pw;x<W;x+=pw)s+=R(x+7*u,ey+24*u,pw-14*u,h-36*u,lt(c0,.3),14*u,OP(.55))+P(star(x+pw/2,ey+24*u+(h-36*u)/2,Math.min(17*u,h*.2)),'#FFFFFF',OP(.6));
 s+=R(-4,ey+10*u,W+8,7*u,'#5A3A2A',0,OP(.12))+R(-4,ey-2*u,W+8,13*u,G('#F8D3A0','#DDA45E'),5*u)+R(0,ey-1*u,W,3.4*u,'#FFFFFF',1.6*u,OP(.5));
 // 收銀機
 if(o.r){const [x,y,w,q]=o.r,v=Math.min(1.3,Math.max(.7,q/170));s+=E(x+w/2,y+q-1,w*.52,7*u,'#3A2A5A',OP(.2));
  s+=T(x+w*.8,y+4,v,R(-19,-30,38,40,'#FFFFFF',3)+[-22,-14].map((a,i)=>R(-12,a,i?16:24,3,'#C8BEE4',1.5)).join('')+P('M-19 -30L-13 -34L-6 -30L0 -34L6 -30L13 -34L19 -30Z','#FFFFFF'));
  s+=R(x-4,y-4,w+8,q+8,'#FFFFFF',30*v)+R(x,y,w,q,G('#B7C4FB','#8C9BEA'),27*v)+R(x+4,y+3,w-8,10*v,'#FFFFFF',5*v,OP(.3))+R(x+9*v,y+9*v,w-18*v,q-(o.dr?33:18)*v,G('#EEF1FF','#DCE2FF'),20*v);
  if(o.dr)s+=R(x+16*v,y+q-19*v,w-32*v,10*v,'#6E7ED2',5*v,OP(.6))+R(x+w/2-22*v,y+q-20*v,44*v,8*v,G('#FFE7A6','#F2B848'),4*v)}
 return s};
function doCash(root){root.__e5=1;const fl=$1('.cfloor',root),sd=$1('.c90side',root),dq=$1('#cq',root),bl=$1('#cbill',root);if(!fl||!sd||!dq||!bl)return;root.classList.add('e5p','e5ca');try{const v=String(coinSVG(10)||''),x=/xmlns=/.test(v.slice(0,200))?v:v.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');root.style.setProperty('--e5c10','url("data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)+'")')}catch(e){}
 lay(root,'e5sh',m=>{const p=m.H>m.W,ls=root.classList.contains('c90land'),a=m.b(fl),q=m.b(dq),b=m.b(bl),w=a.w,h=a.h;if(h<40)return null;
  const zn=$1('#zn30cash',fl),wd=w>700,zb=zn&&!wd?m.b(zn).b-a.y+8:0;const hm=Math.round(Math.min(h*1.02,w*.6,430)),hg=Math.round(Math.max(88,Math.min(h*.74,w*.45,300,h-zb)));fl.style.setProperty('--e5hm',hm+'px');fl.style.setProperty('--e5hg',hg+'px');fl.classList.toggle('e5w',w>700);root.style.setProperty('--e5gx',Math.round(ls?34:w>700?w*.5-Math.min(w*.42,hm*.36+hg+150)+hg*.5:46)+'px');fl.style.setProperty('--e5x',w>700?Math.round(w*.5-Math.min(w*.42,hm*.36+hg+150))+'px':'2%');
  const o={k:root.dataset.p24||'fruit',c:r4(a.b-m.top)};if(ls){const s=m.b(sd);o.side=1;o.e=o.c+24;o.r=[s.x-4-6,s.y-m.top-4,s.w+10,s.h+10].map(Math.round)}else{o.e=r4(b.b-m.top+12);const rw=Math.min(m.W-20,p&&m.W<600?m.W-20:560);const rm=m.H-(q.b-m.top);o.r=[Math.round(m.W/2-rw/2),r4(q.y-m.top+2),Math.round(rw),r4(q.h+Math.min(30,Math.max(6,rm-8)))];o.dr=1}
  return {n:'shop',o}},[fl,sd,dq,bl]);
 const zk=()=>{const f=$1(':scope>.e5fr',root);f&&f.__run()};new MutationObserver(L=>{if(L.some(x=>[...x.addedNodes].some(e=>e.id==='zn30cash')))zk()}).observe(fl,{childList:true})}
/* ---------- 2. 廚房的料理台 ---------- */
D.table=(W,H,o)=>{const p=H>W*.55,u=W<600?W/390:Math.min(1.7,W/760),ey=o.e;let s=R(0,0,W,ey+4,G('#FFF8EA','#FBE4C2'))+R(0,0,W,5*u,'#FFFFFF',0,OP(.85));for(let i=-7;i<=7;i++)s+=L(`M${n(W/2+i*W*.1)} ${n(5*u)}L${n(W/2+i*W*.15)} ${n(ey)}`,'#EBCB9C',1.3*u,OP(.42));
 const [x,y,w,r0]=o.m,ry=r0||w*.17;s+=E(x,y+4*u,w*.56,ry*1.06,'#8A5E3E',OP(.12));const N=22;for(let i=0;i<N;i++){const a=i/N*Math.PI*2;s+=C(x+Math.cos(a)*w*.53,y+Math.sin(a)*ry*.94,w*.052,'#FFFFFF')}s+=E(x,y,w*.54,ry*.97,G('#FFB9CE','#FF9DBB'))+E(x,y,w*.49,ry*.86,'none',` stroke="#FFFFFF" stroke-width="${n(2.4*u)}" stroke-dasharray="${n(7*u)} ${n(6*u)}" opacity=".85"`);
 if(o.t){const [a,b,c,d]=o.t,q=26*Math.min(1.2,u);s+=E(a+c/2,b+d+3*u,c*.5,7*u,'#6A4226',OP(.22))+R(a,b,c,d,G('#E4B27A','#C68C50'),q)+R(a+6*u,b+6*u,c-12*u,d-14*u,G('#D09A5E','#DDAA70'),q*.76)+R(a+6*u,b+6*u,c-12*u,5*u,'#8A5A30',2.5*u,OP(.2));if(!o.side)for(const e of [a+c*.5-26*u])s+=R(e,b+d-7.500*u,52*u,4*u,'#A87040',2*u,OP(.5))}
 const h=H-ey;if(h>2){s+=R(0,ey+6*u,W,h,G('#A6E0D4','#7CC8BC'));const m=Math.max(3,Math.round(W/(150*u))),pw=W/m;if(h>24*u)for(let i=0;i<m;i++)s+=R(i*pw+8*u,ey+17*u,pw-16*u,h+30,'#BDEAE0',12*u)+R(i*pw+pw/2-15*u,ey+24*u,30*u,6*u,'#FFD27A',3*u);s+=R(-4,ey-2*u,W+8,12*u,G('#F8D3A0','#DDA45E'),5*u)+R(0,ey-1*u,W,3.200*u,'#FFFFFF',1.6*u,OP(.5))}
 return s};
function doChef(root){root.__e5=1;const kb=$1('.gb9kbg',root),bd=$1('#ch5board',root),tr=$1('#ch5tray',root),g=$1('#ch5guest',root),sv=$1('#ch5sv',root),tp=$1('.ch5top',root);if(!kb||!bd||!tr||!g||!sv)return;root.classList.add('e5p','e5ch');noBg('chef5',root);const hr=$1('.gb9hero',bd);
 const n5=()=>{const c=tr.children.length;tr.style.setProperty('--n',c<=5?Math.max(3,c):Math.ceil(c/2));tr.classList.toggle('r2',c>5)};n5();new MutationObserver(n5).observe(tr,{childList:true});
 const fr=lay(root,'e5tb',m=>{const ls=innerWidth>innerHeight*1.15&&innerHeight<560,B=m.b(bd),t=m.b(tr),V=root.offsetWidth;if(B.h<40)return null;
  let fru=0;try{const c=window.__CH31&&__CH31.state&&__CH31.state(),d=window.__CH26&&__CH26.state&&__CH26.state(),e=window.__CH5.state();if(!(c&&c.phase&&c.phase!=='end')&&!(d&&d.phase&&d.phase!=='end')&&e&&e.mode==='fruit')fru=1}catch(x){}
  const sw=Math.round(Math.min(B.w*(B.w<600?.53:.46),(B.h-6)*.84*240/174,520)),sh=sw*174/240,cx=B.x+B.w/2,py=B.b-8-sh*.135;const s2=fru?Math.round(Math.min(B.w-(ls?28:24),ls?B.h*2.7:B.h*1.95,640)):sw;root.style.setProperty('--e5sw',s2+'px');root.classList.toggle('e5fru',!!fru);sv.style.bottom=Math.round(fru?B.b-py-80*s2/240:8)+'px';
  const up=$1('#ch5card',root).classList.contains('up'),tl=!ls&&V>700&&m.W>m.H,hi=tl?m.b($1('#ch5bub',root)).b+26:B.y-(up&&B.w<600&&!ls?56:-16);const cy=r4(py-Math.max(26,sh*.34)),g0=ls?m.b($1('#ch5card',root)).x-B.x-20:999,ht=Math.min((cy-hi)/.76,430),hl=(cy-hi+72)/.76,gs=Math.round(ls?Math.max(70,Math.min(g0,(cy-B.y+48)/.84,hl*.78,150)):tl?ht*.74:Math.max(76,Math.min(B.w*.385,(cy-hi)/.84,B.h*.7,290))),hh=Math.round(tl?ht:ls?hl:Math.min(gs*1.55,(cy-hi)/.76)),hw=hh*120/172,cd=$1('#ch5card',root),wc=up&&tl,cr=wc||ls||tl?m.b(cd):null,gx=Math.max(B.x+(ls?10:6),wc?cr.w+30:0,Math.min(cx-sw*.4-gs*.92,ls?cr.x-gs-10:tl&&!wc?cr.x-gs-14:1e4)),hx=Math.min(B.r-6-hw,Math.max(cx+sw*.4+gs*.46-hw/2,ls?cr.r+8:tl&&!wc?cr.r+14:0));
  
  if(wc){const k=m.b(cd.parentNode),q=m.b($1('#ch5bub',root));cd.style.left=Math.round(gx-16-cr.w-k.x)+'px';cd.style.top=Math.round(Math.max(q.b+14,cy-gs*.4-cr.h/2)-k.y)+'px'}else if(cd.style.left)cd.style.left=cd.style.top='';
  Object.assign(g.style,{left:Math.round(gx)+'px',top:Math.round(cy-gs*.82)+'px',width:gs+'px'});if(hr)Object.assign(hr.style,{left:Math.round(hx)+'px',top:Math.round(cy-hh*.76)+'px',height:hh+'px'});
  // 數一數的選項放在木盤裡；進度的星星放在左上角的牆上
  const nm=$1('#ch5nums',root);if(nm)Object.assign(nm.style,{left:Math.round(t.x-B.x)+'px',top:Math.round(t.y-B.y)+'px',width:Math.round(t.w)+'px',height:Math.round(t.h)+'px'});
  // 廚房的牆和窗：料理台後緣對齊 y＝352
  const ch=cy-m.top,s=Math.max(m.W/1000,ch/352*.82);kb.setAttribute('viewBox',[500-m.W/s/2,352-ch/s,m.W/s,ch/s].map(v=>v.toFixed(1)).join(' '));kb.setAttribute('preserveAspectRatio','none');const hb=$1('.gb9sway',kb);if(hb)hb.style.visibility=m.W<600?'hidden':'';Object.assign(kb.style,{top:m.top+'px',height:ch+'px'});
  const y0=cy-m.top,H=m.H-y0,X=v=>Math.round(v-4),Y=v=>Math.round(v-cy);const o={m:fru?[X(cx),Y(py),Math.round(s2*.9),Math.round(sw*.17)]:[X(cx),Y(py),sw],t:ls?0:[X(t.x),Y(t.y),Math.round(t.w),Math.round(t.h)],e:ls?H-14:Math.min(H-4,Y(t.b)+14),side:ls?1:0};return {n:'table',y0,o}},[bd,tr,tp,$1('#ch5card',root),$1('#ch5bub',root)]);
 const wl=document.createElement('div');wl.className='e5wl';wl.setAttribute('aria-hidden','true');root.insertBefore(wl,fr);if(hr)root.insertBefore(hr,fr.nextSibling);
 const wt=()=>{wl.style.top=(parseFloat(kb.style.top)||0)+'px'};wt();new MutationObserver(wt).observe(kb,{attributes:true,attributeFilter:['style']});[80,300,900].forEach(q=>setTimeout(()=>fr.isConnected&&fr.__run(),q))}
/* ---------- 什麼時候套 ---------- */
const scan=()=>{if(window.__e34pl||window.__e34cold)return;try{if(S.screen==='cashier'){const r=$1('#screen>.dball.cashier.c90');if(r&&!r.__e5)doCash(r)}else if(S.screen==='chef5'){const r=$1('#screen>.ch5.gb9chef');if(r&&!r.__e5)doChef(r)}}catch(e){console.log('n34e9',e);window.__e349=String(e&&e.stack||e)}};
const sc=document.getElementById('screen');if(sc)new MutationObserver(scan).observe(sc,{childList:true});
['cashier','chef5'].forEach(k=>{const f=SCREENS[k];if(typeof f!=='function')return;SCREENS[k]=function(){const r=f.apply(this,arguments);scan();return r}});scan();
const BTN='background:linear-gradient(#FFFFFF,#FFF0D4)!important;border:0!important;color:#4A2A7A!important';
const css=document.createElement('style');css.id='n34e9-css';css.textContent=`
.e5p{position:relative;isolation:isolate}.e5fr{position:absolute!important;left:4px;right:4px;z-index:0;overflow:hidden;pointer-events:none;border-radius:26px}
/* 收銀台 */
.e5ca>.e5fr{box-shadow:0 0 0 4px rgba(255,255,255,.72)}.e5ca>.phead{position:relative;z-index:6}
.cashier.c90.e5ca .c90main{position:relative;z-index:1;gap:0}
.cashier.c90.e5ca .cfloor{margin:0 4px;border-radius:26px 26px 0 0;background:none;flex:1 1 0;min-height:0;box-shadow:none}
.e5ca .cfloor>svg.bg{display:none!important}
.cashier.c90.e5ca .cguest{left:var(--e5x,2%);bottom:0;width:var(--e5hg)!important;height:calc(var(--e5hg)*.88)!important}.cashier.c90.e5ca .cguest .cin{height:var(--e5hg);width:100%}
.cashier.c90.e5ca .cme{right:var(--e5x,2%);bottom:calc(var(--e5hm)*-.2);height:var(--e5hm)!important}
.e5ca .cguest .p24gn{bottom:6px!important;font-size:18px!important;font-weight:800;color:#4A2A7A!important;background:#FFFDF6!important;padding:1px 14px!important;box-shadow:0 0 0 3px #FFD27A,0 3px 6px rgba(60,40,90,.2)}
.e5ca .p24sign{top:auto!important;bottom:auto;top:12px!important;right:12px!important;background:#FFFDF6!important;box-shadow:0 0 0 3px #FFD27A,0 4px 8px rgba(60,40,90,.24)!important}.e5ca .p24sign b{color:#4A2A7A;font-weight:800;font-size:18px!important}
.cashier.e5ca .gb9wk{bottom:calc(var(--b,30%) - 25%)!important;height:26%!important}.e5ca .cfloor.e5w>#zn30cash{left:50%!important;right:auto!important;translate:-50% 0;top:60px!important}.e5ca .cfloor:not(.e5w)>#zn30cash{scale:.86;transform-origin:0 0;left:8px!important;top:8px!important}.e5ca #ctable.p24chgbill{padding-right:0!important}
.cashier.e5ca .gb9drop{left:50%;margin-left:-40px;bottom:4px}
.cashier.c90.e5ca .c90side{row-gap:8px;padding:8px 4px 0;box-sizing:border-box}
.cashier.c90.e5ca .dnotes{background:rgba(255,255,255,.94);border-radius:24px;padding:3px 18px;box-shadow:0 3px 8px rgba(90,60,40,.2)}.cashier.c90.e5ca .dnotes i{color:#DCD0EC;text-shadow:none}.cashier.c90.e5ca .dnotes i.on{color:#FFB81E}
.cashier.c90.e5ca .c90bill{margin:0 14px!important;justify-self:center;width:min(100% - 28px,740px);box-sizing:border-box;background:linear-gradient(#FFFFFF,#FFFBF2);border-radius:22px;box-shadow:0 0 0 4px #FFFFFF,0 0 0 7px #FFC98A,0 9px 10px 5px rgba(120,80,40,.18)}
/* 找錢題：客人付的十元硬幣放在客人前面的櫃台上 */
.e5ca .c90side:has(#ctable.p24chgbill)::before{content:'';position:absolute;left:calc(var(--e5gx,60px) - var(--e5cz,54px)/2);top:6px;width:var(--e5cz,54px);height:var(--e5cz,54px);background:var(--e5c10) center/contain no-repeat;filter:drop-shadow(0 4px 3px rgba(90,60,20,.35));z-index:2;pointer-events:none;animation:e5pay .7s .25s cubic-bezier(.3,1.5,.5,1) both}@keyframes e5pay{0%{transform:translateY(-64px) rotate(-30deg) scale(.7);opacity:0}30%{opacity:1}100%{transform:none;opacity:1}}
body.lite .e5ca .c90side:has(#ctable.p24chgbill)::before{animation:none}
.e5ca .c90bill:has(#ctable:empty){background:none;box-shadow:none}
.cashier.c90.e5ca .dq{margin:26px 0 40px;padding:12px 0 6px;min-height:0;box-sizing:content-box;height:clamp(98px,15.500vmin,130px);display:flex;align-items:center;justify-content:center}
.e5ca .dq .dtip{color:#3E3A8C!important;text-shadow:none!important;font-weight:800;font-size:clamp(23px,4vmin,34px)!important;margin:0}
.cashier.c90.e5ca .dbub.cbub{${BTN};border-radius:30px!important;box-shadow:0 0 0 3px #FFFFFF,0 8px 0 2px #E2B46E,0 13px 14px rgba(50,40,110,.3)!important}.cashier.c90.e5ca .dbub.cbub b{color:#4A2A7A}.cashier.c90.e5ca .dbub.cbub small{color:#7A5AA8;font-weight:800}
.cashier.c90.e5ca .dbub.cbub:active{translate:0 5px;box-shadow:0 0 0 3px #FFFFFF,0 3px 0 2px #E2B46E!important}
.cashier.c90.e5ca .dbub.cbub.win{background:linear-gradient(#EFFFF4,#A8F0C4)!important;box-shadow:0 0 0 4px #FFFFFF,0 0 0 9px #5CD690,0 0 26px #8CF0B4!important}.cashier.c90.e5ca .dbub.cbub.hintglow{box-shadow:0 0 0 4px #FFFFFF,0 0 0 10px #FFC93A,0 0 30px 8px #FFE27A!important}
.cashier.c90.c90land.e5ca .c90main{margin:0 4px;gap:14px}.cashier.c90.c90land.e5ca .cfloor{margin:0 0 42px;flex:1 1 42%}.cashier.c90.c90land.e5ca .c90side{flex:1 1 58%;padding:0 4px;margin:8px 16px 14px 0;align-content:space-between;row-gap:4px}.cashier.c90.c90land.e5ca .c90side>.dnotes{min-height:30px;margin:6px 0}.cashier.c90.c90land.e5ca .c90side>.c90speak.c90speak.spk22pin{width:44px!important;height:44px!important;min-width:44px;min-height:44px;margin:0!important}
.cashier.c90.c90land.e5ca .c90bill{margin:0 14px!important;width:auto;justify-self:stretch;padding:4px 8px;min-height:0}.cashier.c90.c90land.e5ca .c90coins{gap:9px 5px;padding-bottom:7px}.cashier.c90.c90land.e5ca .dq{margin:0 0 4px;padding:0;height:80px;min-height:0!important}.cashier.c90.c90land.e5ca .dbub.cbub{height:68px!important;width:94px!important;border-radius:22px!important}.cashier.c90.c90land.e5ca .dbub.cbub b{font-size:34px}.e5ca.c90land .cfloor>#zn30cash{scale:.72!important}
@media (orientation:portrait) and (max-height:720px){.cashier.c90.e5ca .dbub.cbub{width:min(27.500vw,102px)!important;height:82px!important;border-radius:26px!important}.cashier.c90.e5ca .dq{margin:20px 0 30px;padding:8px 0 4px;height:92px}.cashier.c90.e5ca .c90side{row-gap:5px;padding-top:5px}}
@media (min-width:700px) and (min-height:561px) and (orientation:landscape){.cashier.c90.e5ca .c90coin svg{width:var(--cz,46px)!important}.cashier.c90.e5ca .c90bill{padding:6px 10px}.cashier.c90.e5ca .dq{margin:22px 0 32px;height:118px}}
@media (min-width:700px) and (min-height:561px){.e5ca .p24sign{top:18px!important;right:18px!important;padding:6px 20px 6px 10px!important}.e5ca .p24sign b{font-size:24px!important}.e5ca .cguest .p24gn{font-size:22px!important}.cashier.c90.e5ca .c90side{padding-top:12px;row-gap:12px}}
/* 小小廚師 */
#screen>.ch5.e5ch.e5ch:not(.m34rt){border-radius:0;box-shadow:none;overflow:visible}
.e5ch.m34rt>:is(.e5fr,.e5wl,.gb9hero){display:none!important}
.e5ch>.e5wl{position:absolute;left:4px;right:4px;bottom:4px;z-index:-2;border-radius:26px;background:#FFF4E2;box-shadow:0 0 0 4px rgba(255,255,255,.72);pointer-events:none}
.ch5.gb9chef.e5ch>.gb9kbg{left:4px;right:4px;width:auto;inset:auto 4px;border-radius:26px 26px 0 0;width:calc(100% - 8px)}
.e5ch>.e5tb{z-index:1;border-radius:0 0 26px 26px}
.ch5.gb9chef.e5ch:not(.m34rt)>.phead{z-index:4;position:relative}.ch5.gb9chef.e5ch:not(.m34rt)>.phead .gtitle{color:#FFE2A0!important;text-shadow:0 2px 4px rgba(20,10,60,.5)}
.ch5.gb9chef.e5ch .ch5top{position:static;z-index:auto;pointer-events:none;padding:10px 14px 2px;box-sizing:border-box}.e5ch .ch5talk{position:relative;z-index:3;align-items:center;gap:8px}.e5ch .ch5talk>*{pointer-events:auto}
.ch5.gb9chef.e5ch .ch5guest{position:absolute;z-index:0;aspect-ratio:1;flex:none;pointer-events:none}
.ch5.gb9chef.e5ch>.gb9hero{position:absolute;display:block!important;z-index:0;right:auto;bottom:auto;translate:none;pointer-events:none}
.e5ch .ch5side{position:absolute;z-index:3;left:50%;translate:-50% 0;bottom:11px;pointer-events:none}.e5ch .ch5dots{padding:3px 12px 4px;border-radius:18px;background:rgba(255,255,255,.95);box-shadow:0 3px 8px rgba(90,60,40,.2)}.e5ch .ch5dots i::before{color:#DCD0EC;text-shadow:none}.e5ch .ch5dots i.on::before{color:#FFB81E;text-shadow:none}
.e5ch #ch5bub{align-self:stretch;background:linear-gradient(#FFFEF9,#FFF1DA)!important;color:#4A2A7A!important;border:0!important;border-radius:24px!important;box-shadow:0 0 0 3px #FFFFFF,0 0 0 6px #FFC98A,0 8px 14px rgba(90,50,60,.26)!important;font-weight:800;min-height:2.7em;display:flex;align-items:center;justify-content:center;text-align:center;flex-wrap:wrap;box-sizing:border-box}
.ch5.gb9chef.e5ch .ch5card{background:linear-gradient(#FFFFFF,#FFF9EC);border:0;border-radius:18px;padding:6px 10px;justify-content:center;box-shadow:0 0 0 3px #FFFFFF,0 0 0 6px #A6DCD0,0 6px 12px rgba(90,60,60,.24)}
.ch5.gb9chef.e5ch .ch5board{z-index:2;position:relative;flex:1 1 0;min-height:0;padding:0!important;max-width:none}.ch5.gb9chef.e5ch #ch5sv{position:absolute;left:50%;bottom:8px;width:var(--e5sw);height:auto;aspect-ratio:240/174;margin-left:calc(var(--e5sw)*-.5);overflow:visible}
.e5fru #ch5sv{pointer-events:none}@media (max-width:600px){.ch5.gb9chef.e5ch .ch5card:not(.up):has(>:nth-child(13)){gap:2px;padding:6px 8px;flex-wrap:nowrap}.e5ch .ch5card:not(.up):has(>:nth-child(13))>.ch5ci{width:35px;height:36px}.e5ch .ch5card:not(.up):has(>:nth-child(13))>.ch5dash{width:4px}}
.ch5.gb9chef.e5ch .ch5nums{z-index:4;display:flex;align-items:center;justify-content:center;right:auto}.ch5.gb9chef.e5ch .ch5nums:empty{display:none}.ch5.gb9chef.e5ch .ch5nums>div{flex-wrap:wrap;gap:16px}.ch5.gb9chef.e5ch.n31ask .ch5board{z-index:4}.ch5.gb9chef.e5ch.n31ask .ch5tray{pointer-events:none}.ch5.gb9chef.e5ch.n31ask .ch5tray .ch5it{visibility:hidden}
.ch5.gb9chef.e5ch .ch5num{background:linear-gradient(#FFFFFF,#FFF0D4);color:#4A2A7A;box-shadow:0 0 0 3px #FFFFFF,0 6px 0 2px #E2B46E,0 10px 12px rgba(60,30,20,.3)}.ch5.gb9chef.e5ch .ch5num.ok{background:linear-gradient(#EFFFF4,#A8F0C4);box-shadow:0 0 0 4px #FFFFFF,0 0 0 9px #5CD690}
.ch5.gb9chef.e5ch .ch5tray{z-index:3;position:relative;background:none!important;box-shadow:none!important;border-radius:26px;margin:4px 12px 48px;padding:14px 14px 18px;gap:10px 8px;display:flex;flex-wrap:wrap;justify-content:center;max-width:none}
.ch5.gb9chef.e5ch .ch5tray .ch5it{flex:0 1 calc((100% - (var(--n,5) - 1)*8px)/var(--n,5))!important;width:auto!important;max-width:128px!important;min-width:44px;border-radius:18px;background:linear-gradient(#FFFFFF,#FFF6E6);box-shadow:0 0 0 2px #FFFFFF,0 5px 0 1px #E0AE70,0 8px 10px rgba(90,50,20,.24)}.ch5.gb9chef.e5ch .ch5tray .ch5it b{color:#4A2A7A;font-weight:800;white-space:nowrap}
.e5ch :is(.ch5it span,.ch5ci)>svg{filter:drop-shadow(0 0 1.200px rgba(110,80,60,.65))}
.ch5.gb9chef.e5ch .ch5tray .ch5it.glow{box-shadow:0 0 0 5px #FFC93A,0 0 24px 6px #FFE27A}
@media (max-width:430px){.ch5.gb9chef.e5ch .ch5tray .ch5it b{font-size:15px!important;letter-spacing:-.3px}}
@media (orientation:portrait) and (max-height:740px){.ch5.gb9chef.e5ch .ch5tray{margin:2px 10px 42px;padding:9px 10px 13px;gap:8px 6px}.e5ch #ch5bub{min-height:2.5em}.ch5.gb9chef.e5ch .ch5top{padding:6px 12px 0}}
@media (min-width:700px) and (min-height:561px){.ch5.gb9chef.e5ch .ch5tray{width:max-content;max-width:calc(100% - 60px);margin:8px auto 58px;padding:18px 22px 24px;gap:14px}.ch5.gb9chef.e5ch .ch5tray .ch5it{flex:0 0 116px!important;min-height:122px;justify-content:center}.ch5.gb9chef.e5ch .ch5tray .ch5it span{width:78px;height:78px}.ch5.gb9chef.e5ch .ch5tray .ch5it b{font-size:20px!important}.ch5.gb9chef.e5ch .ch5ci{width:52px;height:46px}.ch5.gb9chef.e5ch .ch5card.up .ch5ci{width:52px;height:40px}.e5ch #ch5bub{align-self:center;min-width:min(620px,80%);max-width:86%;min-height:2.2em;font-size:24px}.ch5.gb9chef.e5ch .ch5card{padding:8px 16px}.ch5.gb9chef.e5ch .ch5num{width:92px;height:92px}.ch5.gb9chef.e5ch .ch5nums>div{gap:26px}}
@media (min-width:701px) and (min-height:561px) and (orientation:landscape){.ch5.gb9chef.e5ch .ch5card.up{position:absolute;z-index:4;padding:12px 14px}}
@media (orientation:landscape) and (max-height:560px){.ch5.gb9chef.e5ch .ch5tray{width:auto;max-width:none;margin:12px 14px 30px 4px;padding:10px 8px 12px;align-content:center;border-radius:22px;gap:9px 8px}.ch5.gb9chef.e5ch .ch5tray .ch5it{flex:0 0 calc(50% - 4px)!important;min-height:62px}.e5ch .ch5talk{flex-direction:column}.e5ch #ch5bub{min-height:0;align-self:center;padding:5px 18px!important}.e5ch .ch5side{left:18px;translate:none;bottom:26px}.ch5.gb9chef.e5ch .ch5tray{background:linear-gradient(#D9A66C,#C98E54)!important;box-shadow:inset 0 5px 8px rgba(110,60,20,.28),0 0 0 7px #E6B67E,0 0 0 9px #B07A44,0 12px 14px rgba(80,44,16,.3)!important}.ch5.gb9chef.e5ch .ch5top{padding:8px 14px 0}}
@media (orientation:landscape) and (max-height:560px){.ch5.gb9chef.e5ch .ch5board{margin-bottom:22px}}
/* 火箭飛行手機橫放：返回鈕下面的字不要蓋住星星數 */
@media (orientation:landscape) and (max-height:500px){#screen .r26.playing .r26hud{margin-left:70px}}
@media (orientation:landscape) and (max-height:385px){.cashier.c90.c90land.e5ca .c90coin svg{width:var(--cz,25px)!important}.cashier.c90.c90land.e5ca .c90coins{gap:6px 5px;padding-bottom:4px}.cashier.c90.c90land.e5ca .c90bill{padding:2px 8px}.cashier.c90.c90land.e5ca .ctable.c90col .c90coins{grid-template-columns:repeat(5,auto)!important;column-gap:3px}.cashier.c90.c90land.e5ca .ctable.c90col .c90coin svg{width:var(--cz,22px)!important}.cashier.c90.c90land.e5ca .c90pc b{font-size:19px}.cashier.c90.c90land.e5ca .dq{height:68px}.cashier.c90.c90land.e5ca .dbub.cbub{height:58px!important;width:88px!important}.cashier.c90.c90land.e5ca .dbub.cbub b{font-size:30px}}
@media (min-width:700px) and (min-height:561px){.e5ca .c90side{--e5cz:78px}}
@media (orientation:landscape) and (max-height:560px){.e5ca .c90side{--e5cz:42px}}
@media (prefers-reduced-motion:reduce){.e5ca *{transition:none!important}.e5ca .c90side:has(#ctable.p24chgbill)::before{animation:none}}
`;document.head.appendChild(css);if(window.__e34pl||window.__e34cold)css.disabled=true;
}catch(e){console.log('n34e9',e);window.__e349=String(e&&e.stack||e)}};MAIN(0)}).toString()+')()')})();
