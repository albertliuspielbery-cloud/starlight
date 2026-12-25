/* ================= 3.3 地球儀「找找看」選單換成場景大卡（n34d9_globe.js，D33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原本的選單（玩法、難度、自由轉、出發）都還在，用 E33 的整頁選單（window.MSKIN34.page）蓋上一頁「星星觀測室」：兩張場景大卡（找地方、動物的家），
 * 按新的卡片＝按原本那一顆；寶石、難度、說的話、玩法全部是原本的程式。沒有新台詞。window.__d34oldgl=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
if(!window.MSKIN34||!window.MENU34||!MENU34.K.house){if(TRY<60)setTimeout(()=>MAIN(TRY+1),TRY<3?0:100);else console.log('n34d9: 少了要用的東西');return}
const M=window.MENU34,K=M.K,SCN=M.SCN,$1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
const {n,E,C,R,P,L,T,G,GR,GW,OP,SH,rng,lt,sky,cloud,rope,star,tree,acacia,giraffe,palm,flower}=K;const hi=(x,y,rx,ry,a=.5)=>E(x,y,rx,ry,'#FFFFFF',OP(a)),T2=Math.PI*2;
// 地球（半徑 40，中心 0,0）：大概的陸地形狀
const land=()=>P('M-30 -18Q-24 -34 -6 -36Q4 -34 0 -26Q-8 -24 -8 -16Q-14 -8 -20 -8Q-26 -6 -30 -18Z','#8ED27A')+P('M-14 -2Q-4 -4 -2 6Q-2 18 -10 28Q-16 22 -16 12Q-20 4 -14 -2Z','#F2C46A')+P('M10 -30Q24 -32 33 -20Q38 -10 34 0Q26 6 20 0Q12 2 10 -8Q4 -12 10 -30Z','#A8E08E')+P('M14 8Q24 6 26 14Q24 26 16 28Q10 20 14 8Z','#FF9A8A')+P('M-16 38Q0 32 16 37Q4 42 -16 38Z','#FFFFFF');
const earth=(k,o={})=>`<g transform="scale(${n(k)})">`+C(0,0,52,GW('#BFEAFF',.75))+C(0,0,40,GR('#A9E2FF','#3F8FDC'))+land()+L('M-40 0H40M0 -40Q-26 0 0 40M0 -40Q26 0 0 40','#FFFFFF',.9,OP(.35))+hi(-16,-22,11,6,.4)+(o.pin?T(o.pin[0],o.pin[1],1,P('M0 4Q-9 -6 -9 -12A9 9 0 0 1 9 -12Q9 -6 0 4Z','#FF5E7E')+C(0,-12,3.6,'#FFFFFF')):'')+'</g>';
const stand=k=>`<g transform="scale(${n(k)})">`+L('M20 -46A50 50 0 1 1 -34 37','#D89A4A',5)+R(-4,47,8,12,'#D89A4A',2)+E(0,61,26,6,'#C98B3E')+E(0,59,26,5,'#E8B05C')+'</g>';
const Q=(W,H)=>Math.min(H/100,W/150);
SCN.gl_place=(W,H)=>{const u=Q(W,H),r=rng(12);let s=sky(W,H,'#4A6FD8','#8FC4F6','#DDF2FF')+cloud(W*.08,H*.8,.62*u,.9)+cloud(W*.62,H*.16,.5*u,.9)+cloud(W*.96,H*.52,.46*u,.9);for(let i=0;i<9;i++)s+=P(star(r()*W,r()*H*.34,(1.2+r()*1.6)*u),'#FFF6C8',OP(.8));
 const x=W*.36,y=H*.51;s+=T(x,y,1,stand(.84*u)+earth(.86*u,{pin:[19,-9]}));
 // 小飛機繞著飛、放大鏡
 s+=L(`M${n(x-56*u)} ${n(y+20*u)}Q${n(x-50*u)} ${n(y-42*u)} ${n(x+2*u)} ${n(y-41*u)}`,'#FFFFFF',1.8*u,` stroke-dasharray="${n(5*u)} ${n(5*u)}" opacity=".9"`)+T(x+12*u,y-39*u,.56*u,P('M-22 0Q-8 -9 14 -6Q24 -4 24 0Q24 4 14 5Q-8 7 -22 3Z','#FFFFFF')+P('M-2 -2L-14 -18H-7L10 -3ZM-2 3L-10 16H-3L10 3Z','#FF9AB0')+P('M-22 1L-28 -10H-21L-14 -2Z','#FF9AB0')+C(15,-1,2.4,'#7EC6F0'),6);
 return s+T(x+40*u,y+18*u,.88*u,L('M10 12L25 30','#8468D0',8)+L('M11 13L25 30','#B8A4F4',3)+C(0,0,16.5,'#FFFFFF')+C(0,0,13,GR('#E6F8FF','#9ED8F6'))+hi(-4,-5,5,3,.8),0)};
SCN.gl_animal=(W,H)=>{const u=Q(W,H),r=rng(5);let s=sky(W,H,'#6A5AC8','#A89AF0','#FFD9E4');for(let i=0;i<16;i++)s+=C(r()*W,r()*H*.5,(.7+r()*1.2)*u,'#FFFFFF',OP(.85));s+=T(W*.9,H*.17,.86*u,C(0,0,18,GW('#FFF0B8',.7))+C(0,0,9,GR('#FFFBE0','#FFD86A')))+cloud(W*.3,H*.16,.46*u,.85);
 // 一顆小星球：左邊冰雪、中間草原、右邊森林
 const cx=W*.44,R0=Math.max(W*.62,H*1.05),cy=H*.6+R0;const id='gl34p';const g=a=>[cx+Math.sin(a)*R0,cy-Math.cos(a)*R0];const wd=(a,b,c1,c2)=>{const p=g(a),q=g(b);return P(`M${n(cx)} ${n(cy)}L${n(p[0])} ${n(p[1])}A${n(R0)} ${n(R0)} 0 0 1 ${n(q[0])} ${n(q[1])}Z`,G(c1,c2))};
 s+=C(cx,cy,R0*1.05,GW('#FFFFFF',.5))+wd(-1.2,-.3,'#FFFFFF','#CFE8F8')+wd(-.3,.3,'#F8E09A','#E8BE62')+wd(.3,1.2,'#B4E69A','#7CCB6E');
 const at=(a,k,x)=>{const p=g(a);return `<g transform="translate(${n(p[0])} ${n(p[1])}) rotate(${n(a*57.3)}) scale(${n(k)})">${x}</g>`};
 s+=at(-.53,.98*u,E(0,2,26,4,'#9CC8E4',OP(.5))+P('M-22 2Q-22 -26 0 -26Q22 -26 22 2Z',G('#FFFFFF','#CDE6F6'))+L('M-21 -7H21M-17 -17H17M-8 -25V-17M8 -25V-17M-13 -17V-7M0 -17V-7M13 -17V-7','#B4D6EC',1.4)+P('M12 2V-6Q12 -14 20 -14Q28 -14 28 -6V2Z','#E4F2FA')+P('M16 2V-5Q16 -10 21 -10Q25 -10 25 -5V2Z','#5A7AA8'))+at(-.78,.8*u,P('M-14 2L0 -34L14 2Z','#E8F6FF')+P('M-6 2L6 -20L18 2Z','#D2EAF8'));
 s+=acacia(g(.02)[0]-4*u,g(.02)[1]+2*u,.86*u)+giraffe(g(-.14)[0],g(-.14)[1]+2*u,.62*u)+at(.42,1*u,tree(0,2,.96))+at(.6,1*u,tree(0,2,.78,'#7CCB6E'));
 return s+[-.4,-.02,.3,.5].map((a,i)=>at(a,1*u,flower(0,3,.8,['#BFE4FF','#FF9A7A','#FFFFFF','#FF9AC0'][i]))).join('')};
SCN.bg_globe=(W,H,o)=>{const p=H>W,u=p?W/390:Math.min(W/1000,H/620),f=H*((o&&o.fy)||.82),r=rng(8);let s=R(0,0,W,f,G('#8C7AE0','#B7A2F2','#E4D2FA'));const m=p?5:9;for(let i=0;i<m;i++)s+=R(W*(i+.18)/m,0,W*.64/m,f,'#FFFFFF',0,OP(.09));
 // 圓圓的大天窗，看得到星星和月亮
 const wx=W*.5,wy=H*(p?.15:.2),wr=Math.min(W*(p?.5:.3),H*(p?.34:.5));s+=C(wx,wy,wr+12*u,'#FFFFFF')+C(wx,wy,wr+5*u,'#F2C45E')+C(wx,wy,wr,G('#232A78','#4A4AB4','#8A7ADC'));for(let i=0;i<34;i++){const a=r()*T2,q=Math.sqrt(r())*wr*.92,x=wx+Math.cos(a)*q,y=wy+Math.sin(a)*q;s+=i%5?C(x,y,(.8+r()*1.5)*u,'#FFFFFF',OP(.85)):P(star(x,y,(2.4+r()*2)*u),'#FFF0B0')}
 s+=T(wx+wr*.52,wy+wr*.34,1.2*u,C(0,0,24,GW('#FFF0B8',.6))+C(0,0,12,GR('#FFFBE4','#FFDC7A'))+C(-4,-3,2.4,'#F2CC74')+C(4,4,1.8,'#F2CC74'))+L(`M${n(wx-wr)} ${n(wy)}H${n(wx+wr)}M${n(wx)} ${n(wy-wr)}V${n(wy+wr)}`,'#FFFFFF',4*u,OP(.75));
 s+=rope(-8,W+8,2*u,(p?9:12)*u,p?8:16,(x,y,i)=>P(star(x,y+5*u,5.4*u),['#FFE27A','#FFB0C4','#A8DCF8','#BFEBB4'][i%4]),'#E8D8FF');
 // 地板、星星地毯、望遠鏡、書
 s+=R(0,f-8*u,W,9*u,'#FFFFFF',0,OP(.8))+R(0,f,W,H-f+2,G('#E6B884','#CC935A'))+[.3,.62].map(t=>L(`M0 ${n(f+(H-f)*t)}H${n(W)}`,'#B87C46',1.4*u,OP(.4))).join('');const ry=f+(H-f)*.62;s+=E(W*.42,ry,W*(p?.42:.32),(H-f)*.34,'#7A6AD0')+E(W*.42,ry,W*(p?.38:.29),(H-f)*.27,'#9C8CEC');for(let i=0;i<5;i++)s+=P(star(W*.42+(i-2)*W*(p?.14:.1),ry+(i%2?5:-3)*u,5*u),'#FFE9A0',OP(.8));
 const tx=W*(p?.93:.95),ty=f+(H-f)*.2,tk=(p?.86:1.3)*u;s+=T(tx,ty,tk,SH(0,0,30,4)+L('M0 -44L-22 0M0 -44L22 0M0 -44V-4','#A8743E',4)+`<g transform="rotate(-32 0 -48)">${R(-34,-58,58,18,G('#FFD98A','#E8A440'),5)+R(-46,-61,14,24,G('#FFE9B8','#F0B858'),4)+R(22,-55,16,12,'#8468D0',3)}</g>`+C(0,-46,5,'#8468D0'));
 return s};
const C2=[['#7FB4F0','#4F86CE'],['#B8A4F4','#8468D0']];const TIP='找找看！要玩哪一種呢？';const cl=s=>String(s||'').replace(/\s+/g,' ').trim();
const cfg={id:'globe8',src:()=>$1('#screen .gl8 #gl8menu'),bg:'bg_globe',life:false,pal:'penguin',cols:{pt:()=>1,ls:n=>n,low:n=>n},tip:()=>TIP,go:()=>$1('#screen #gl8go'),
 items:()=>$a('#screen .gl32m').map(e=>{const an=e.dataset.m==='animal',i=an?1:0;return {el:e,k:e.dataset.m,name:cl(($1('b',e)||e).textContent),scn:an?'gl_animal':'gl_place',friend:MSKIN34.body(an?'bear':'owl_teacher'),ax:.84,c1:C2[i][0],c2:C2[i][1]}}),
 diffs:()=>$1('#screen .gl8mc.gl32ani')?[]:$a('#screen #gl8diffs .gl8opt').map(e=>({el:e,name:cl(($1('b',e)||e).textContent),sub:cl(($1('small',e)||{}).textContent)})),
 more:()=>{const b=$1('#screen #gl8cancel');return b?[{el:b,html:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M25 10A11 11 0 1 0 27 18" fill="none" stroke="#FFE2A0" stroke-width="4" stroke-linecap="round"/><path d="M27.500 4V12H19.500Z" fill="#FFE2A0"/></svg><span>${cl(b.textContent)}</span>`}]:[]}};
function mount(){if(window.__d34oldgl||S.screen!=='globe8')return;const m=cfg.src();if(!m||m.hidden||$1('#screen>.m34k_globe8')||!cfg.items().length)return;const r=MSKIN34.page(cfg);if(!r)return;const b=$1('.m34sp',r.lay);if(b)b.onclick=()=>{try{sfx('pop');hush();say([TIP])}catch(e){}}}
{const f=SCREENS.globe8;if(typeof f==='function')SCREENS.globe8=function(){const r=f.apply(this,arguments);try{const m=cfg.src();if(m){const mo=new MutationObserver(()=>{if(!m.isConnected){mo.disconnect();return}try{mount()}catch(e){console.log('n34d9',e)}});mo.observe(m,{attributes:true,attributeFilter:['hidden']});mount()}}catch(e){console.log('n34d9',e)}return r}}
window.GLOBE34={mount,cfg};{const t=document.createElement('style');t.id='d34css9';t.textContent='.m34k_globe8.low .m34kd.m34kd{width:330px}.m34k_globe8.low .m34kd small{font-size:13px}';document.head.appendChild(t)}
}catch(e){console.log('n34d9',e);window.__d34glerr=String(e&&e.stack||e)}};MAIN(0)}).toString()+')()')})();
