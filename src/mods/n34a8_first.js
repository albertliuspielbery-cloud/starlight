/* ================= 3.3 第一次打開：城堡花園裡選主角、取名字（n34a8_first.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換樣子：說的話、選了以後做什麼、名字怎麼存都照原本的 heroChooser／nameAsk，沒有動。
 *  1 選主角：小公主、小王子站在城堡前面的花園裡。點一下，那一個人會先揮揮手（不到一秒），再照原本往下。
 *    這時候跳出來的「已自動開啟流暢模式」會等兩張卡都收起來才說。
 *  2 取名字：同一座花園，選好的主角站在下面；字和輸入框放在上面，手機的鍵盤跳出來也看得到。
 * window.__a34oldnew=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const $1=(s,r)=>(r||document).querySelector(s);
const still=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('lite')}catch(e){return false}};
/* ---------- 城堡花園 ---------- */
const castle=(W,H)=>{const K=MENU34.K,{E,C,R,P,L,T,G,GX,GR,GW,OP,SH,n,lt,dk,cloud,hill,cherry,tree,bush,gnd,tufts,flws,rng}=K;const p=H>W,low=!p&&H<430,u=p?Math.min(W/390,H/720):Math.min(W/960,H/600),g=H*(p?.6:.62),x=W*.5;let s=R(0,0,W,H,G('#8FCBF7','#CFE9FF','#FFE6EF'));
 s+=C(W*.82,H*.14,120*u,GW('#FFF3C4',.9))+C(W*.82,H*.14,30*u,GR('#FFFBE4','#FFE08A'));
 [[.14,.13,1.25],[.5,.07,1],[.93,.3,1.05],[.05,.33,.95]].forEach(q=>s+=cloud(W*q[0],H*q[1],q[2]*u,.95));
 s+=hill(W,H,g-22*u,34*u,'#CFE8D8','#AEDCB4',5)+hill(W,H,g-6*u,20*u,'#BDE6A8','#96D48A',8);
 const tw=(x,h,w,c,fl)=>R(x-w/2,-h,w,h+2,GX('#FFFFFF','#E9DBF4'),3)+R(x-w/2-4,-h-3,w+8,9,'#F7EAFB',4)+P(`M${n(x-w/2-8)} ${n(-h-1)}Q${n(x-w*.16)} ${n(-h-w*.5)} ${n(x)} ${n(-h-w*1.55)}Q${n(x+w*.16)} ${n(-h-w*.5)} ${n(x+w/2+8)} ${n(-h-1)}Q${n(x)} ${n(-h+7)} ${n(x-w/2-8)} ${n(-h-1)}Z`,GX(lt(c,.3),c))+P(`M${n(x-w*.26)} ${n(-h-4)}Q${n(x-w*.14)} ${n(-h-w*.6)} ${n(x)} ${n(-h-w*1.4)}Q${n(x-w*.02)} ${n(-h-w*.6)} ${n(x-w*.06)} ${n(-h-2)}Z`,'#FFFFFF',OP(.28))
  +P(`M${n(x-w*.17)} ${n(-h+w*1.02)}V${n(-h+w*.56)}Q${n(x-w*.17)} ${n(-h+w*.36)} ${n(x)} ${n(-h+w*.36)}Q${n(x+w*.17)} ${n(-h+w*.36)} ${n(x+w*.17)} ${n(-h+w*.56)}V${n(-h+w*1.02)}Z`,G('#7FB4F0','#BFE0FF'))+(fl?L(`M${n(x)} ${n(-h-w*1.5)}v-20`,'#C99566',2.4)+P(`M${n(x+1)} ${n(-h-w*1.5-20)}q9 -4 17 0t9 0v11q-9 3 -17 0t-9 0Z`,fl):C(x,-h-w*1.56,3.4,'#FFD66B'));
 const cr=(a,b,y)=>{let q='';for(let i=a;i<b;i+=16)q+=R(i,y-9,10,11,'#F4E6FA',2);return q};
 s+=T(x,g+8*u,(p?1.16:low?1.25:1.42)*u,SH(0,4,176,9,.14)+tw(-56,168,36,'#F58BB4','#FFD66B')+tw(56,168,36,'#F58BB4','#8CC4F2')+tw(0,206,46,'#9A7BE6','#FF8FB5')+R(-78,-132,156,134,GX('#FFFFFF','#ECE0F6'),4)+cr(-76,74,-132)+tw(-118,112,42,'#8FA8F2')+tw(118,112,42,'#8FA8F2')+R(-140,-70,280,72,GX('#FFFDF8','#EFE2F2'),4)+cr(-138,136,-70)
  +P('M-30 2V-46Q-30 -78 0 -78Q30 -78 30 -46V2Z','#F0C795')+P('M-24 2V-45Q-24 -71 0 -71Q24 -71 24 -45V2Z',G('#C98F5C','#A06A3C'))+L('M0 -70V2M-12 -66V2M12 -66V2','#8E5A32',1.800,OP(.5))+C(-5,-28,2.800,'#FFD66B')+C(5,-28,2.800,'#FFD66B')+P('M0 -88C-12 -96 -14 -103 -11 -107C-8 -111 -2 -109 0 -104C2 -109 8 -111 11 -107C14 -103 12 -96 0 -88Z','#FF8FB5')
  +[-92,92,-58,58].map((q,i)=>P(`M${q-6} -20V-36Q${q-6} -44 ${q} -44Q${q+6} -44 ${q+6} -36V-20Z`,'#A9CEF7')).join('')+[[-46,-108],[46,-108]].map(q=>P(`M${q[0]-7} ${q[1]+14}V${q[1]}Q${q[0]-7} ${q[1]-9} ${q[0]} ${q[1]-9}Q${q[0]+7} ${q[1]-9} ${q[0]+7} ${q[1]}V${q[1]+14}Z`,'#A9CEF7')).join(''));
 s+=gnd(W,H,g+4*u,'#A9E08C','#7CCB72',7*u);
 const pw=p?W*.34:W*.2;s+=P(`M${n(x-26*u)} ${n(g+4*u)}Q${n(x-pw*.5)} ${n(g+(H-g)*.45)} ${n(x-pw)} ${n(H+4)}H${n(x+pw)}Q${n(x+pw*.5)} ${n(g+(H-g)*.45)} ${n(x+26*u)} ${n(g+4*u)}Z`,G('#FFF1D2','#F7D9A4'))+[.16,.34,.56,.8].map((t,i)=>E(x+(i%2?1:-1)*pw*.32*t,g+(H-g)*t,(6+t*16)*u,(2+t*4.4)*u,'#EBC588',OP(.8))).join('');
 s+=cherry(W*.06,g+12*u,(p?1.7:2.1)*u)+cherry(W*.95,g+14*u,(p?1.75:2.2)*u)+(p?'':tree(W*.17,g+6*u,1.5*u,'#7CCB6E')+tree(W*.84,g+6*u,1.5*u,'#7CCB6E'));
 s+=bush(W*(p?.2:.27),g+20*u,1.05*u)+bush(W*(p?.8:.73),g+20*u,1.05*u);
 s+=tufts(W,H,g+22*u,2.2*u,'#5DB25A',9,.8)+flws(W,H,g+36*u,2.300*u,['#FF9AC0','#FFFFFF','#FFD24D','#C9A8F5'],11,.9);
 return s};
/* ---------- 選主角：先揮手，再照原本往下 ---------- */
function wave(b){try{const s=$1('svg',b);if(!s||still()||!window.R99||!R99.ok)return;const r=s.classList.contains('rj')?s:R99.prep(s);if(r)R99.set(r,'wave',{iter:2})}catch(e){}}
function dress(ov,c){const pickH=c.classList.contains('herochoose');ov.classList.add('f34',pickH?'pick':'name');const bg=document.createElement('div');bg.className='f34bg m34s';bg.setAttribute('aria-hidden','true');ov.insertBefore(bg,c);
 if(!pickH){const h=document.createElement('div');h.className='f34h';h.setAttribute('aria-hidden','true');h.innerHTML=`<span>${princess(S.look)}</span><i>${(()=>{try{return myPet()}catch(e){return ''}})()}</i>`;ov.appendChild(h);setTimeout(()=>wave(h),700)}
 c.querySelectorAll('p').forEach(x=>{if(window.PH34)PH34(x)});
 const go=()=>{if(bg.isConnected)MENU34.paint(bg,castle,{key:'n34cas'})};let k=0;const wt=()=>{if(window.MENU34)go();else if(++k<60)setTimeout(wt,60)};wt();requestAnimationFrame(wt);
 const rs=()=>{if(!bg.isConnected){removeEventListener('resize',rs);return}setTimeout(go,160)};addEventListener('resize',rs);
 if(pickH){const cs=[...c.querySelectorAll('.herocard')];let busy=0;c.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.herocard');if(!b||b.dataset.go)return;e.stopImmediatePropagation();e.preventDefault();if(busy)return;busy=1;try{sfx('pop')}catch(_){}b.classList.add('on');cs.forEach(x=>{if(x!==b)x.classList.add('off')});wave(b);setTimeout(()=>{b.dataset.go=1;b.click()},still()?120:900)},true);
  setTimeout(()=>{if(!busy&&ov.isConnected)wave(cs[0])},1100);setTimeout(()=>{if(!busy&&ov.isConnected)wave(cs[1])},2300)}}
const _ov=overlay;overlay=function(){const ov=_ov.apply(this,arguments);try{const c=!window.__a34oldnew&&ov&&ov.querySelector(':scope>.card.herochoose,:scope>.card.nameask');if(c)dress(ov,c)}catch(e){console.log('n34a8',e)}return ov};
/* 「已自動開啟流暢模式」：選主角、取名字的時候先不說（會蓋到字），等這兩張卡都收起來再說 */
{const _t=toast;toast=function(m){if(!/流暢模式/.test(String(m))||window.__a34oldnew)return _t.apply(this,arguments);let k=0,ok=0;const go=()=>{if(document.querySelector('.overlay.f34')||S.screen==='title'&&!S.name&&document.querySelector('.overlay')){ok=0}else ok++;if(ok>=7||++k>900){_t(m);return}setTimeout(go,ok?500:1000)};if(document.querySelector('.overlay.f34'))go();else return _t.apply(this,arguments)}}
window.FIRST34={castle};
const css=document.createElement('style');css.id='a34css8';css.textContent=`
.overlay.f34{padding:0;background:none;display:block;border-radius:26px;z-index:12}
.f34bg{position:absolute!important;inset:0;margin:0!important;background:#BFE3F8;box-shadow:none}.f34bg::after{content:'';position:absolute;inset:0;border-radius:26px;box-shadow:inset 0 0 0 4px rgba(255,255,255,.72)}
.f34>.card{position:relative;z-index:1;margin:0 auto;border:0;box-shadow:none;background:none;overflow:visible;max-height:none;animation:f34in .4s ease-out both}
@keyframes f34in{from{opacity:0}to{opacity:1}}
.f34>.card h2{flex:none;box-sizing:border-box;padding:8px 30px 11px;color:#fff;font-size:clamp(27px,4.600vmin,44px);line-height:1.2;text-shadow:0 2px 0 rgba(120,20,60,.45);background:linear-gradient(180deg,#FF93BA,#E25782);border:4px solid #FFE7A0;border-radius:26px;box-shadow:0 0 0 2px #E0A83A,0 7px 14px rgba(90,20,60,.28)}
/* 選主角 */
.f34.pick>.card{box-sizing:border-box;width:100%;max-width:none;height:100%;padding:calc(6px + 3.500%) 12px 14px;justify-content:flex-start;gap:0}
.f34.pick .herorow{flex:1 1 0;min-height:0;width:100%;margin:0;padding-bottom:2vh;box-sizing:border-box;display:flex;align-items:flex-end;justify-content:center;gap:clamp(4px,9%,150px)}
.f34 .herocard{position:relative;box-sizing:border-box;height:auto;flex:0 1 auto;min-width:0;justify-content:flex-end;gap:0;padding:0 2px 6px;background:none;border:0;border-radius:26px;transition:opacity .35s}
.f34 .herocard::before{content:'';position:absolute;left:4%;right:4%;bottom:34px;height:30px;border-radius:50%;background:rgba(58,42,90,.16)}
.f34 .herocard .hcimg,.f34 .herocard>svg{position:relative;flex:none;width:min(44vw,calc((62vh - 70px)*.698));height:auto;aspect-ratio:120/172;overflow:visible;filter:drop-shadow(0 6px 7px rgba(60,30,90,.25))}
.f34 .herocard b{position:relative;flex:none;margin-top:6px;padding:7px 26px 9px;font-weight:400;font-size:clamp(25px,3.800vmin,36px);line-height:1.15;color:#fff;background:linear-gradient(180deg,#FF93BA,#E25782);border:3px solid #fff;border-radius:999px;box-shadow:0 5px 0 rgba(150,40,90,.55),0 8px 14px rgba(70,30,80,.25);text-shadow:0 2px 0 rgba(120,20,60,.4)}
.f34 .herocard[data-h="prince"] b{background:linear-gradient(180deg,#8DB6FF,#4F7FE0);box-shadow:0 5px 0 rgba(40,70,160,.55),0 8px 14px rgba(70,30,80,.25);text-shadow:0 2px 0 rgba(20,50,130,.4)}
.f34 .herocard.off{opacity:.35}.f34 .herocard.on>svg{filter:drop-shadow(0 0 14px #FFF3B0) drop-shadow(0 0 6px #FFD24D)}
.f34.pick p.small{flex:none;margin:10px 0 0;padding:5px 18px;border-radius:999px;background:rgba(255,253,244,.92);color:#5A4676;font-size:17px;line-height:1.35}
/* 取名字 */
.f34.name{display:flex;flex-direction:column;align-items:center;overflow:hidden auto}
.f34.name>.card{flex:none;box-sizing:border-box;width:min(94%,600px);margin:46px auto 0;padding:0 20px 16px;gap:10px;background:linear-gradient(180deg,#FFFEF9,#FFF3DC);border:4px solid #F4C65E;border-radius:32px;box-shadow:0 0 0 3px rgba(255,244,206,.55),0 12px 28px rgba(60,30,90,.3)}
.f34.name>.card .face{display:none}.f34.name>.card h2{margin:-34px 0 2px;font-size:clamp(24px,4.200vmin,38px)}
.f34.name p{color:#4A3560;font-size:clamp(19px,2.600vmin,24px);line-height:1.5;text-wrap:balance}
.f34.name .nameinp{box-sizing:border-box;width:min(100%,360px);max-width:none;min-height:56px;font-size:26px;background:#fff;border:3px solid #F0B73E;border-radius:18px}.f34.name .nameinp:focus{outline:4px solid rgba(255,210,77,.6)}
.f34.name .nmkid{background:#F3E9FF!important;color:#5A3F86!important;border-radius:16px;font-size:17px!important}.f34.name .nmkid b{color:#C2377A}.f34.name p.small{font-size:16px;color:#79658E}
.f34h{position:relative;z-index:1;flex:1 1 0;min-height:120px;width:100%;display:flex;align-items:flex-end;justify-content:center;gap:4%;padding:8px 0 16px;box-sizing:border-box}
.f34h span{height:min(100%,44vh)}.f34h i{height:min(56%,24vh)}.f34h svg{display:block;height:100%;width:auto;overflow:visible;filter:drop-shadow(0 6px 7px rgba(60,30,90,.25))}
@media (orientation:landscape){.f34.name{flex-direction:row-reverse;justify-content:center;gap:1%;padding:0 3%}.f34.name>.card{margin:34px 0 0;flex:0 0 min(56%,600px)}.f34h{flex:0 0 38%;min-width:0;height:100%;padding-bottom:5%}.f34h span{height:min(80%,62vh)}.f34h i{height:min(32%,22vh);margin-left:-3%}
 .f34.pick .herorow{gap:clamp(20px,16%,220px)}}
@media (orientation:landscape) and (max-height:520px){
 .f34.pick>.card{padding:8px 12px 6px}.f34>.card h2{font-size:23px;padding:3px 22px 5px;border-width:3px}.f34 .herocard .hcimg,.f34 .herocard>svg{width:min(30vw,calc((100vh - 176px)*.698))}.f34 .herocard b{font-size:21px;padding:3px 20px 5px;margin-top:2px}.f34 .herocard::before{bottom:24px;height:20px}.f34.pick p.small{margin-top:4px;font-size:16px;padding:2px 14px}
 .f34.name>.card{margin:0;align-self:center;gap:5px;padding:0 14px 8px;flex:0 0 min(64%,470px)}.f34.name>.card h2{margin:-6px 0 0;font-size:21px}.f34.name p{font-size:16px;line-height:1.35}.f34.name p br{display:none}.f34.name .nameinp{min-height:44px;font-size:21px;padding:4px 12px}.f34.name .nmkid{font-size:15px!important;padding:3px 10px}.f34.name p.small{font-size:14px}.f34.name .row .btn,.f34.name .row .btn2{min-height:44px;font-size:19px;padding-top:4px;padding-bottom:4px}
 .f34h{flex:0 0 30%}.f34h i{display:none}}
@media (orientation:portrait) and (max-height:760px){.f34.name>.card{margin-top:38px;padding:0 14px 12px;gap:7px}.f34.name p{font-size:18px;line-height:1.42}.f34.name .nameinp{min-height:50px}.f34.name .nmkid{font-size:16px!important;padding:4px 10px}}
@media (prefers-reduced-motion:reduce){.f34>.card{animation:none}}body.lite .f34 svg{filter:none!important}
`;document.head.appendChild(css);
}catch(e){console.log('n34a8',e)}}).toString()+')()')})();
