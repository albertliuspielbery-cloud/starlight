/* ================= 3.4（7.4.1）選單的卡片跟背景分開（n36e2_cards.js）—— 2026-12-30 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 家長 12/30：白天的背景和選項太像，背景很棒要留著。
 *  1 卡片改成單色底的「圖示」：只畫主要的東西和朋友，不再畫天空、草地、房子一整排（那些跟背景一樣）。每張卡一個顏色。
 *  2 背景的畫不動，白天和早上卡片後面那一段地面顏色深一階。
 * window.__cd36='a'（只有 2）、'b'（只有 1）、其他＝兩個都有；'0'＝關掉（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
if(!window.__pk34||!__pk34.only){if(TRY<60)setTimeout(()=>MAIN(TRY+1),TRY<3?0:100);return}
const md=()=>String(window.__cd36||'ab'),M=window.MENU34,K=M.K,SCN=M.SCN,X=window.__pk34,PK=X.PK;const {E,C,R,P,T,G,OP,lt,dk,rng,star,n}=K;
const COL={o:['#FFC3A6','#FF9A78','#F27F5C'],b:['#A6D6FF','#6DB4F6','#4C95E2'],g:['#BFEBAA','#86D07A','#5FB45C'],y:['#FFE49A','#FFC957','#F2AC34'],v:['#D3C4FF','#A98FF2','#8A6CDC'],p:['#FFC2DA','#FF8FBA','#EE6C9E'],t:['#A9E9E2','#62CCC6','#3FB0AC']};
const back=(W,H,c,sd,gr)=>{const u=Math.min(H/100,W/132),cx=W*.43;let s=R(0,0,W,H,G(c[0],c[1]));
 for(let i=0;i<12;i++){const a=i*30*Math.PI/180,b=a+.2,l=W;s+=P(`M${n(cx)} ${n(H*.55)}L${n(cx+Math.cos(a)*l)} ${n(H*.55+Math.sin(a)*l)}L${n(cx+Math.cos(b)*l)} ${n(H*.55+Math.sin(b)*l)}Z`,'#FFFFFF',OP(.16))}
 s+=E(cx,H*.52,H*.66,H*.52,'#FFFFFF',OP(.3))+E(cx,H*.54,H*.5,H*.4,'#FFFFFF',OP(.34));
 [[.05,.14,3.2],[.93,.12,3.4],[.97,.46,2.2]].forEach(q=>s+=P(star(W*q[0],H*q[1],q[2]*u,.5),'#FFFFFF',OP(.9)));
 return s+E(W*.5,H*1.04,W*.7,H*.24,gr||c[2],OP(gr?1:.5))};
const {L,GX,GR,C:Ci}=K,B=K.items||{},Q=(W,H)=>Math.min(H/100,W/132);
/* 自己畫的主角（原本是整個房間、跟上面的背景一樣的）：故事屋＝打開跳出城堡的書、圖鑑＝放大鏡和貼紙本、護照＝行李箱和護照 */
const OWN={
 storyhouse:(W,H)=>{const u=Q(W,H);return T(W*.36,H*.93,.96*u,E(0,2,50,6,'#5A3A2A',OP(.16))
  +P('M-26 -26V-58H-20V-52H-14V-58H-8V-48H8V-58H14V-52H20V-58H26V-26Z',G('#D9C8FF','#A98FF2'))+R(-7,-68,14,24,G('#E8DCFF','#B8A0F6'))+P('M-31 -58L-23 -74L-15 -58ZM15 -58L23 -74L31 -58ZM-11 -68L0 -86L11 -68Z',G('#FF9FBE','#EE6C96'))+P('M-6 -24V-34Q0 -42 6 -34V-24Z','#7A5CC8')+[-19,19].map(x=>R(x-2.400,-46,4.800,7,'#FFF0B0',2.400)).join('')+L('M0 -86V-92','#C98A55',1.400)+P('M0 -92L8 -89L0 -86Z','#FFD24D')
  +P('M-50 -4Q-25 -20 0 -8Q25 -20 50 -4V-26Q25 -40 0 -28Q-25 -40 -50 -26Z',G('#FFFFFF','#FFF0D6'))+L('M0 -28V-8','#D8C4A4',1.600)+P('M-54 -2Q-27 -18 0 -5Q27 -18 54 -2V4Q27 -10 0 3Q-27 -10 -54 4Z',G('#8E78E8','#6A50C4'))+L('M-42 -16Q-24 -26 -8 -20M-42 -10Q-24 -20 -8 -14M42 -16Q24 -26 8 -20M42 -10Q24 -20 8 -14','#D9CCEE',1.800)
  +[[-40,-62,5,'#FFF3A8'],[40,-66,6,'#FFFFFF'],[-46,-42,3.400,'#FFFFFF'],[45,-46,3.600,'#FFF3A8']].map(q=>P(star(q[0],q[1],q[2],.5),q[3])).join(''))},
 fossil26:(W,H)=>{const u=Q(W,H);return T(W*.24,H*.9,1.140*u,E(0,2,44,5,'#6A4A1A',OP(.18))+P('M-42 0Q-44 -20 -28 -26Q-20 -46 2 -44Q20 -46 28 -28Q42 -22 40 0Z',G('#E8C08A','#B98650'))+P('M-28 -26Q-14 -20 2 -26M28 -28Q18 -16 24 -4M-20 -4Q-12 -12 -18 -20','none',' stroke="#A06E3A" stroke-width="1.800" stroke-linecap="round" opacity=".6"')
  +T(2,-22,1,C(0,0,14,G('#FFF6E0','#E4C49A'))+P('M0 0Q4 -4 6 1Q5 8 -3 7Q-11 4 -9 -5Q-5 -13 5 -11Q13 -7 12 3','none',' stroke="#A8743E" stroke-width="2.400" stroke-linecap="round"'))
  +T(-24,-9,1,`<g transform="rotate(-16)">`+R(-11,-2.600,22,5.200,'#FFFDF2',2)+[[-11,-3],[-11,3],[11,-3],[11,3]].map(q=>C(q[0],q[1],3.600,'#FFFDF2')).join('')+'</g>'))+T(W*.92,H*.9,.94*u,`<g transform="rotate(24)">`+R(-2.600,-46,5.200,30,G('#F0B46A','#C07A34'),2)+R(-5,-18,10,7,'#C2CADA',1.500)+P('M-6 -11H6L8 4Q0 8 -8 4Z',G('#FFF0C8','#E8C07A'))+'</g>')},
 dex:(W,H)=>{const u=Q(W,H);return T(W*.36,H*.92,1.080*u,E(0,2,42,5,'#3A5A2A',OP(.16))+R(-40,-66,74,66,G('#FF9FB8','#E8648E'),5)+R(-34,-62,66,58,'#FFFDF4',3)+R(-40,-66,9,66,'#D04A78',3)+[[-24,-54,'#8AD0F4',0],[2,-54,'#FFD95A',1],[-24,-29,'#B8E8A0',2],[2,-29,'#FFC2DA',3]].map(q=>R(q[0],q[1],22,20,q[2],3)+T(q[0]+11,q[1]+10,1,[P(star(0,0,7),'#FFFFFF'),C(0,0,5.500,'#FF9A5A')+[0,60,120,180,240,300].map(a=>C(7.500*Math.cos(a*Math.PI/180),7.500*Math.sin(a*Math.PI/180),1.600,'#FF9A5A')).join(''),P('M0 7Q-9 0 0 -8Q9 0 0 7Z','#4FA84E'),P('M0 6C-10 -1 -6 -8 0 -4C6 -8 10 -1 0 6Z','#EE5E8A')][q[3]])).join('')
  +`<g transform="translate(34 -34) rotate(-38)">`+R(-4,18,8,30,G('#C98A55','#8E5C34'),4)+C(0,0,20,'#FFFFFF')+C(0,0,16.500,G('#D8F2FF','#A6DCF8'))+P('M-10 -8A13 13 0 0 1 2 -12','none',' stroke="#FFFFFF" stroke-width="3.600" stroke-linecap="round"')+'</g>')},
 pass30:(W,H)=>{const u=Q(W,H);return T(W*.35,H*.93,1.140*u,E(0,2,40,5,'#5A2A4A',OP(.16))+P('M-13 -56V-64Q-13 -70 -7 -70H7Q13 -70 13 -64V-56','none',' stroke="#B8743E" stroke-width="5" stroke-linecap="round"')+R(-36,-56,72,54,G('#FFB36A','#EE8A3E'),9)+R(-36,-56,72,8,'#FFFFFF',5,OP(.28))+[-22,16].map(x=>R(x,-56,7,54,'#C9682A')).join('')+[-28,22].map(x=>R(x,-3,8,5,'#7A4A2A',2)).join('')+T(-2,-28,1,C(0,0,11,'#FFFFFF')+C(0,0,9,G('#8AD0F4','#4FA2E2'))+P('M-7 -3Q-3 -8 1 -5Q0 0 -4 1Z','#8ED27A')+P('M2 1Q7 -1 7 3Q4 7 1 5Z','#8ED27A')))
  +T(W*.13,H*.94,1.060*u,`<g transform="rotate(-10)">`+R(-15,-40,30,40,G('#5A7ED8','#34509E'),4)+C(0,-23,8,'none',' stroke="#FFD95A" stroke-width="2"')+P('M-8 -23H8M0 -31Q-6 -23 0 -15Q6 -23 0 -31','none',' stroke="#FFD95A" stroke-width="1.500"')+R(-8,-10,16,2.600,'#FFD95A',1.300)+'</g>')
  +T(W*.6,H*.2,1.050*u,L('M-46 14Q-26 10 -14 4','#FFFFFF',2,OP(.95)+' stroke-dasharray="4 4"')+`<g transform="rotate(-14)">`+P('M-14 2Q-10 -6 14 -5Q22 -4 22 0Q22 4 10 5H-10Z',G('#FFFFFF','#DCE8F6'))+P('M-13 1L-19 -9H-13L-7 -2Z','#FF8AA8')+P('M2 1L-6 13H1L11 2Z','#FF8AA8')+[4,9,14].map(x=>C(x,-1.500,1.400,'#6CB8F0')).join('')+'</g>')}};
const V={visit25:'y',pm32visit:'y',home29:'b',room:'p',pethouse:'o',farm:['y','#B87F50'],piggy5:'t',cbook:'v',craft23:'y',bath24:'b',pcbox25:'v',dex:'g',maze33:'y',tower33:'p',eact:'o',cashier:'b',floatsink:'t',fossil26:'y',recyclesort:'b',postgame:'o',chef5:'p',vine6:'o',globe8:'o',photo8:'y',bike8:'t',puzzle9:'v',pass30:'t',hop31:'v',dent32:'b',storyhouse:'o',coloring:'b',album:'t'};
const mk=(k,scn,c,i,gr)=>{const nm='x_'+k;SCN[nm]=(W,H)=>back(W,H,c,i+3,gr)+(OWN[k]?OWN[k](W,H):X.only(scn(),W,H));return nm};
/* 卡片下面的厚邊、虛線跟底色同一色 */
if(X.C2.length<7)X.C2.push(['#6FD0CA','#3FA6A2']);const CI={o:0,b:1,g:2,y:3,v:4,p:5,t:6};
const SRC={};let i=0;for(const k in V){const o=PK[k];if(!o)continue;SRC[k]=PK[k].scn;const d=Object.getOwnPropertyDescriptor(o,'scn'),old=d.get?()=>d.get.call(o):()=>d.value,v=[].concat(V[k]),nm=mk(k,old,COL[v[0]],i++,v[1]);Object.defineProperty(o,'scn',{configurable:true,get:()=>/b/.test(md())?nm:old()});Object.defineProperty(o,'c',{configurable:true,value:CI[v[0]]})}
{const o=PK.room,a='x_room';if(o&&SCN[a]){SCN.x_roomb=(W,H)=>back(W,H,COL.t,9)+X.only('p_roomb',W,H);const B=()=>window.HERO==='prince';Object.defineProperty(o,'scn',{configurable:true,get:()=>/b/.test(md())?B()?'x_roomb':a:B()?'p_roomb':'p_room'});Object.defineProperty(o,'c',{configurable:true,get:()=>B()?6:5})}}
/* 練習區：注音、英文、數學、生活、自然、複習 */
const QV={q_zy:'p',q_en:'b',q_ma:'t',q_li:'y',q_na:'g',q_rv:'v'};for(const q in QV)if(SCN[q])SCN['x_'+q]=(W,H)=>back(W,H,COL[QV[q]],5)+X.only(q,W,H);
for(const k in X.QC){const q=X.QC[k];if(QV[q[0]])q[3]=CI[QV[q[0]]]}
const prac=q=>/b/.test(md())&&SCN['x_'+q]?'x_'+q:q;
const css=document.createElement('style');css.id='e2css';css.textContent=`
@media (max-width:600px) and (orientation:portrait){body[data-scr="practice"] #screen>.park>.phead>.gtitle{position:absolute;left:50%;translate:-50% 0;margin:0}}
#screen>.park.m34pk.m34pk>.pgrid.pgrid.e2dk{background-image:linear-gradient(180deg,rgba(28,104,76,0) var(--e2h,150px),rgba(28,104,76,.34) calc(var(--e2h,150px) + 70px)),var(--tl);background-size:100% 100%,var(--tw) var(--th);background-repeat:no-repeat,repeat;background-attachment:local,local}
#screen>.park.m34pk[data-m34="story"]>.pgrid.pgrid.e2dk{background-image:linear-gradient(180deg,rgba(120,62,24,0) var(--e2h,150px),rgba(120,62,24,.34) calc(var(--e2h,150px) + 70px)),var(--tl)}
`;document.head.appendChild(css);
const tick=()=>{try{const g=document.querySelector('#screen>.park.m34pk>.pgrid');if(!g)return;let ph='day';try{ph=TOD36.phase()}catch(e){}const h=g.querySelector(':scope>.m34pd.hd');g.style.setProperty('--e2h',(h?h.offsetHeight:150)-6+'px');g.classList.toggle('e2dk',/a/.test(md())&&(ph==='day'||ph==='dawn'))}catch(e){}};
{const _s=show;show=function(k){const r=_s.apply(this,arguments);if(k==='park')[80,350,950].forEach(t=>setTimeout(tick,t));return r}}document.addEventListener('click',()=>{if(S.screen==='park')[60,300,700].forEach(t=>setTimeout(tick,t))},true);addEventListener('tod36',()=>setTimeout(tick,60));addEventListener('resize',()=>setTimeout(tick,400));window.CARD36={prac,back,COL,V,tick,own:OWN,src:SRC,QV};
}catch(e){console.log('n36e2',e)}};MAIN(0)}).toString()+')()')})();
