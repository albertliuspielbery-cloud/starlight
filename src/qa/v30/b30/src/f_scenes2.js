/* ---- f_scenes2：第二輪加料（家長要求豐富度）：10 張場景重畫，前中後景、會動的小生命、地面紋理、陰影、多一層遠景 ---- */
// ---- 小幫手 ----
const seaTex=(W,y0,y1,s,seed)=>{const r=rng(seed);let d='';for(let i=0;i<22;i++){const x=-380+r()*(W+760),y=y0+8*s+r()*(y1-y0-10*s),w=(10+r()*26)*s;d+=SL(`M${n(x)} ${n(y)} h${n(w)}`,'#FFFFFF',1.4*s,` opacity="${(.25+r()*.3).toFixed(2)}"`)}
 for(let i=0;i<8;i++){const x=-300+r()*(W+600),y=y0+r()*(y1-y0);d+=`<g${A('rd4tw',-r()*3,2+r()*2)}>${P(star5(x,y,2.6*s),'#FFFFFF',' opacity=".8"')}</g>`}return d};
const foam=(W,y,s,dl=0)=>{let p=`M-400 ${n(y)}`;for(let x=-400;x<W+400;x+=30*s)p+=` q${n(7.5*s)} ${n(-5*s)} ${n(15*s)} 0 q${n(7.5*s)} ${n(5*s)} ${n(15*s)} 0`;return `<g${A('a30xswim',dl,7)}>${SL(p,'#FFFFFF',3*s,' opacity=".85"')}</g>`};
const sandTex=(W,H,y0,s,seed)=>{const r=rng(seed);let d='';for(let i=0;i<40;i++){const x=-380+r()*(W+760),y=y0+6*s+r()*(H-y0);d+=C(x,y,(.8+r()*1.4)*s,i%3?'#D8B070':'#FFFFFF',' opacity=".45"')}
 for(let i=0;i<8;i++){const x=-300+r()*(W+600),y=y0+14*s+r()*(H-y0-20*s);d+=SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-3*s)} ${n(16*s)} 0`,'#D8B070',1.2*s,' opacity=".5"')}return d};
const grassTex=(W,H,y0,s,seed,c='#5DA855')=>{const r=rng(seed);let d='';for(let i=0;i<46;i++){const x=-380+r()*(W+760),y=y0+8*s+r()*(H-y0);d+=SL(`M${n(x)} ${n(y)} l${n(-2*s)} ${n(-5*s)} M${n(x)} ${n(y)} l${n(2*s)} ${n(-6*s)}`,c,1.2*s,' opacity=".45"')}return d};
const rowBoat=(x,y,s,o={})=>`<g${A('a30xswim',o.dl||0,o.du||9)}>${T(x,y,s,shd(0,6,26,3,.18)+P('M-24 0 H24 Q20 9 0 10 Q-20 9 -24 0Z',o.bc||'#C8834A')+R(-24,-2,48,3,lt(o.bc||'#C8834A',.2),1.4)+
 E(0,-8,7,7,o.c||'#C8A07A')+C(0,-17,6.4,o.c||'#C8A07A')+C(-4,-22,2.4,o.c||'#C8A07A')+C(4,-22,2.4,o.c||'#C8A07A')+C(-2,-17.6,.9,'#2A1E36')+C(2,-17.6,.9,'#2A1E36')+cheek(-3.6,-15,1.3,.6)+cheek(3.6,-15,1.3,.6)+(o.hat?P('M-7 -21 Q0 -28 7 -21Z',o.hat):'')+
 `<g class="a30xoar" style="transform-box:fill-box;transform-origin:50% 10%">${SL('M4 -10 L16 8','#9A6A3A',1.8)+E(17,9,2.4,4,'#9A6A3A',' transform="rotate(-30 17 9)"')}</g>`)}</g>`;
const gullFly=(x,y,s,dl=0)=>`<g${A('rd4dr',-dl,30+dl*2)}>${T(x,y,s,`<g class="a30xflap" style="transform-box:fill-box;transform-origin:100% 100%">${P('M0 0 Q-8 -8 -16 -4 Q-8 -3 0 2Z','#FFFFFF')}</g><g class="a30xflap" style="transform-box:fill-box;transform-origin:0% 100%;animation-direction:reverse">${P('M0 0 Q8 -8 16 -4 Q8 -3 0 2Z','#FFFFFF')}</g>`+E(0,1,4,2.4,'#FFFFFF')+P('M3 0 l3 .6 l-3 .8z','#FFB84A')+P('M-16 -4 l3 1 M16 -4 l-3 1','none',' stroke="#A8B4C8" stroke-width="1.4"'))}</g>`;
const gullStand=(x,y,s)=>T(x,y,s,shd(0,0,7,1.4)+SL('M-2 0 V-5 M2 0 V-5','#FFB84A',1.2)+E(0,-9,6,5,'#FFFFFF')+P('M-6 -10 Q-2 -6 4 -8 L2 -12Z','#A8B4C8')+C(4,-15,3.6,'#FFFFFF')+C(5,-15.6,.8,'#2A1E36')+P('M7 -15 l4 .8 l-4 .8z','#FFB84A'));
const monkeyHang=(x,y,s,c='#A8744E',dl=0)=>`<g class="a30xhang" style="transform-box:fill-box;transform-origin:50% 0%;animation-delay:-${dl}s">${T(x,y,s,SL('M0 -40 V-16','#4E9A50',2.4)+SL('M0 -16 L-2 -6',c,3)+C(-2,-5,2.4,c)+E(0,6,8,9,c)+E(0,8,4.6,5,'#F6D8B8')+SL('M6 10 Q16 14 12 22 Q8 26 12 28',c,2.2)+SL('M-5 12 l-4 6 M5 13 l3 6',c,3)+
 C(-8,-2,3,c)+C(8,-2,3,c)+C(-8,-2,1.6,'#F6D8B8')+C(8,-2,1.6,'#F6D8B8')+C(0,-3,7.6,c)+E(0,-2,5.4,4.6,'#F6D8B8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-2.4,-4,1.1,'#2A1E36')+C(2.4,-4,1.1,'#2A1E36')}</g>`+SL('M-1.6 0 Q0 1.4 1.6 0','#7A4E2E',.8))}</g>`;
const parrot=(x,y,s,c1='#E8503A',c2='#FFCB4D',c3='#4FA8E8')=>T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+P('M-2 -2 Q-6 10 -4 18 L0 10 L4 18 Q6 10 2 -2Z',c3)+E(0,-8,6,8,c1)+E(-2,-6,3,5,c2,' opacity=".9"')+C(1,-16,5,c1)+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(2.6,-17,1.4,'#FFFFFF')+C(2.8,-17,.8,'#2A1E36')}</g>`+P('M5 -16 Q10 -15 8 -11 Q6 -13 4 -13Z','#F2E2C8')+SL('M-2 2 v3 M2 2 v3','#5A4A4A',1));
const toucan=(x,y,s)=>T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+E(0,-6,6,9,'#2E2E3E')+E(1,-10,4,4,'#FFF6D8')+C(1,-15,5,'#2E2E3E')+C(2.6,-16,1.2,'#FFFFFF')+P('M5 -17 Q18 -17 18 -12 Q14 -10 5 -12Z','#FFA03A')+P('M5 -14 Q14 -12 18 -12 Q12 -10 5 -12Z','#FFD24A')+P('M-3 2 L-1 10 L1 2Z','#2E2E3E'));
const sheepG=(x,y,s,dl=0)=>`<g${A('a30xwk',-dl,26)}>${T(x,y,s,shd(0,4,10,2)+R(-6,0,2,5,'#5A4A5E',1)+R(4,0,2,5,'#5A4A5E',1)+E(0,-4,9,6.4,'#FFFFFF')+C(-5,-8,4,'#FFFFFF')+C(2,-9,4.4,'#FFFFFF')+C(6,-6,3.6,'#FFFFFF')+E(10,-2,3.4,2.8,'#5A4A5E')+C(11,-2.6,.6,'#FFFFFF'))}</g>`;
const cow=(x,y,s,dl=0)=>`<g${A('a30xwk',-dl,34)}>${T(x,y,s,shd(0,4,13,2)+[-8,-3,4,9].map(a=>R(a-1,-1,2.4,6,'#E8E0E8',1)).join('')+E(0,-6,13,7,'#FFFFFF')+E(-4,-8,4,3,'#5A4A5E')+E(5,-5,3,2.4,'#5A4A5E')+E(14,-9,5,4.4,'#FFFFFF')+E(17,-7,3,2.2,'#FFC8D4')+C(13,-11,.8,'#2A1E36')+P('M11 -13 l-2 -3 M15 -13 l1 -3','none',' stroke="#C8B8A8" stroke-width="1.2"'))}</g>`;
const swan=(x,y,s,dl=0)=>`<g${A('a30xswim',dl,10)}>${T(x,y,s,E(0,2,14,2,'#FFFFFF',' opacity=".4"')+P('M-12 0 Q-12 -8 0 -6 Q8 -6 10 -2 Q10 2 0 2 Q-10 2 -12 0Z','#FFFFFF')+SL('M6 -4 Q8 -14 4 -18','#FFFFFF',3)+C(4,-18,3,'#FFFFFF')+P('M6 -19 l4 1 l-4 1.4z','#FFA03A')+C(4.6,-19,.6,'#2A1E36'))}</g>`;
const smoke=(x,y,s)=>[0,1,2].map(i=>`<g${A('rd4up',-i*3,9)}>${C(x+i*3*s,y,(5+i*2)*s,'#FFFFFF',' opacity=".75"')}</g>`).join('');
const cabin=(x,y,s,c='#B57A48')=>T(x,y,s,shd(0,2,34,4)+R(-28,-30,56,30,c,2)+[0,1,2,3].map(i=>R(-28,-26+i*7,56,1.4,dk(c,.15))).join('')+P('M-34 -30 L0 -50 L34 -30Z','#C8504A')+R(14,-52,7,14,'#8A6A5A')+R(-20,-24,12,10,'#FFE8A0',1.6)+R(8,-24,12,10,'#FFE8A0',1.6)+R(-5,-16,10,16,dk(c,.25),3))+smoke(x+17*s,y-58*s,s);
const lily=(x,y,s,frog)=>T(x,y,s,E(0,0,10,3.4,'#5DAA5A')+P('M0 0 L10 -1 L9 2Z','#7FC8E8')+(frog?E(0,-3,4.4,3,'#7CCB6A')+C(-2,-6,1.8,'#7CCB6A')+C(2,-6,1.8,'#7CCB6A')+C(-2,-6,.8,'#2A1E36')+C(2,-6,.8,'#2A1E36')+cheek(-3,-3,1,.6)+cheek(3,-3,1,.6):C(3,-2,2.2,'#FF9AB8')));
const hippoHead=(x,y,s,dl=0)=>`<g${A('a30xswim',dl,12)}>${T(x,y,s,E(0,2,16,2.4,'#FFFFFF',' opacity=".35"')+E(0,0,12,5,'#9A8AA8')+C(-6,-4,2.6,'#9A8AA8')+C(6,-4,2.6,'#9A8AA8')+C(-6,-4,1.2,'#FFC8D4')+C(6,-4,1.2,'#FFC8D4')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3,-2,1.1,'#2A1E36')+C(3,-2,1.1,'#2A1E36')}</g>`+E(0,2,6,2,'#B8A8C8'))}</g>`;
const egret=(x,y,s)=>T(x,y,s,SL('M-1 0 V-9 M2 0 V-9','#E8B04A',1.2)+E(0,-13,5,4,'#FFFFFF')+SL('M3 -15 Q6 -22 3 -26','#FFFFFF',2)+C(3,-26,2.2,'#FFFFFF')+P('M5 -26 l5 1 l-5 1z','#FFB84A'));
const reeds=(x,y,s,c='#7CA84A')=>T(x,y,s,[[-6,-30],[-2,-38],[3,-34],[7,-26],[0,-24]].map(([a,b],i)=>SL(`M${a*.4} 0 Q${a} ${b/2} ${a*1.2} ${b}`,i%2?dk(c,.1):c,2)+E(a*1.2,b,2,4,'#C8A05A')).join(''));
const camelR=(x,y,s,o={})=>T(x,y,s,shd(0,2,12,2)+[-6,-2,4,8].map(a=>R(a-1,-6,2,8,'#B87A3E',1)).join('')+E(0,-9,10,5.4,'#D89A5A')+E(-3,-13,3.4,3,'#D89A5A')+E(3,-13,3.4,3,'#D89A5A')+SL('M9 -10 Q14 -18 16 -18','#D89A5A',3.4)+C(16,-18,2.4,'#D89A5A')+(o.rider?C(0,-20,4,o.rider)+P('M-4 -21 Q0 -28 4 -21Z',o.hat||'#4FC4AE')+R(-5,-17,10,4,o.cloth||'#FF8A80',2):'')+(o.bag?R(-8,-12,6,5,o.bag,1.4):''));
const mudHouse=(x,y,s,c='#E8C08A')=>T(x,y,s,shd(0,2,22,3)+R(-18,-22,36,22,c,2)+R(-18,-24,36,3,lt(c,.2),1)+R(-6,-14,8,14,dk(c,.3),4)+R(6,-18,6,6,dk(c,.25),1)+R(-14,-18,5,5,dk(c,.25),1));
const pine=(x,y,s,c='#3E8A6A')=>T(x,y,s,R(-1.4,-6,2.8,6,'#7A5A3A')+P('M0 -34 L10 -16 H5 L12 -6 H-12 L-5 -16 H-10Z',c)+P('M0 -34 L-10 -16 H-5 L-12 -6 H-4Z',dk(c,.08),' opacity=".6"'));
const sailFar=(x,y,s,c='#FFFFFF')=>`<g${A('a30xswim',-x%5,14)}>${T(x,y,s,P('M-8 0 H8 L6 3 H-6Z','#C8834A')+P('M0 0 V-12 L7 -1Z',c)+P('M-1 -10 L-6 -1 H-1Z',lt(c,.1)))}</g>`;
const islandFar=(x,y,s,lh)=>T(x,y,s,E(0,0,40,6,'#8ED27A',' opacity=".85"')+C(-10,-3,8,'#6CB860')+C(6,-4,10,'#5DAA5A')+(lh?R(22,-26,6,22,'#FFFFFF',1)+R(22,-20,6,4,'#E8503A')+R(22,-12,6,4,'#E8503A')+P('M21 -26 H29 L25 -31Z','#E8503A')+`<g${A('rd4tw',0,2)}>${C(25,-28,4,'#FFE08A',' opacity=".6"')}</g>`:''));
const dolphin=(x,y,s)=>`<g${A('rd4bob',-1,4)}>${T(x,y,s,P('M-14 4 Q-10 -12 6 -12 Q14 -12 16 -6 Q10 -8 6 -6 Q0 -2 -4 6Z','#7EA8D8')+P('M-2 -11 L2 -18 L5 -11Z','#6A98C8')+P('M-14 4 L-20 2 L-18 8Z','#6A98C8')+C(10,-9,.9,'#2A1E36')+P('M-6 -4 Q2 -6 8 -6 Q4 -2 -4 0Z','#E8F2FF',' opacity=".7"'))+[[-16,10],[-10,12],[-20,12]].map(([a,b])=>C(x+a*s,y+b*s,2*s,'#FFFFFF',' opacity=".8"')).join('')}</g>`;
const starfish=(x,y,s,c='#FF9A6A')=>T(x,y,s,P(starP(0,0,6,2.6,5),c)+C(0,0,1.2,'#FFFFFF',' opacity=".6"'));
const shell=(x,y,s,c='#FFD8C8')=>T(x,y,s,P('M-5 0 Q-6 -6 0 -7 Q6 -6 5 0Z',c)+SL('M0 -6 V0 M-3 -5 L-2 0 M3 -5 L2 0',dk(c,.15),.8));
const hedge=(x,y,s,c='#4E9A50')=>T(x,y,s,shd(0,1,9,1.6)+E(0,-6,8,7,c)+hi(-3,-9,2.4,1.4,.3));
const cypress=(x,y,s)=>T(x,y,s,shd(0,1,6,1.4)+P('M0 -36 Q8 -20 6 -4 Q0 0 -6 -4 Q-8 -20 0 -36Z','#3E8A50')+P('M0 -36 Q-4 -20 -2 -4 Q-6 -2 -6 -4 Q-8 -20 0 -36Z','#2E7A44',' opacity=".6"'));
const jet=(x,y,s)=>`<g${A('rd4tw',-x%3,1.6)}>${SL(`M${n(x)} ${n(y)} Q${n(x-4*s)} ${n(y-16*s)} ${n(x-8*s)} ${n(y-4*s)} M${n(x)} ${n(y)} Q${n(x+4*s)} ${n(y-16*s)} ${n(x+8*s)} ${n(y-4*s)}`,'#DFF6FF',2*s)}</g>`;
const peacockS=(x,y,s)=>T(x,y,s,P('M0 -6 Q-16 -26 -2 -30 Q0 -20 0 -6Z M0 -6 Q16 -26 2 -30 Q0 -20 0 -6Z','#4FC4AE',' opacity=".85"')+[[-8,-22],[0,-27],[8,-22],[-11,-14],[11,-14]].map(([a,b])=>C(a,b,1.8,'#2E6AB8')).join('')+E(0,-4,4,6,'#2E6AB8')+C(1,-11,2.6,'#2E6AB8')+SL('M-1 0 v3 M1 0 v3','#C8A060',1));
const smallEle=(x,y,s,dl=0)=>`<g${A('a30xwk',-dl,30)}>${T(x,y,s,shd(0,2,14,2)+[-8,-3,4,8].map(a=>R(a-1.6,-5,3.2,7,'#A8B0CE',1.4)).join('')+E(0,-9,12,8,'#B9C0DA')+C(12,-11,6,'#B9C0DA')+E(9,-12,3,4,'#F4C4D4')+SL('M17 -10 Q20 -4 18 0','#B9C0DA',2.6)+C(14,-12,.8,'#2A1E36')+R(-6,-17,12,4,'#FF9A6A',2))}</g>`;
const tentShadow=(x,y,s)=>E(x,y,46*s,6*s,'#7A5A3A',' opacity=".14"');
const rug=(x,y,s,c1,c2)=>`<g${A('a30xfl',-x%3,4)}>${T(x,y,s,R(-10,0,20,26,c1,1)+R(-8,3,16,20,'none',0,` stroke="${c2}" stroke-width="1.4"`)+P('M0 6 L5 13 L0 20 L-5 13Z',c2)+SL('M-9 26 v3 M-5 26 v3 M-1 26 v3 M3 26 v3 M7 26 v3',c2,1))}</g>`;
const pot=(x,y,s,c)=>T(x,y,s,shd(0,0,7,1.4)+P('M-6 0 Q-9 -6 -5 -11 H5 Q9 -6 6 0Z',c)+R(-4,-13,8,3,dk(c,.15),1)+SL('M-5 -6 H5','#FFFFFF',1,' opacity=".5"'));
const cloudsNear=(x,y,s)=>[[-60,10,.5],[50,16,.45],[-20,26,.6],[30,0,.35]].map(([a,b,k],i)=>`<g${A('rd4dr',-i*2,18)}>${cloud(x+a*s,y+b*s,s*k,'#FFFFFF',.92)}</g>`).join('');
const sparks=(x,y,s,k=6)=>`<g${A('rd4tw',0,2.4)}>${Array.from({length:k},(_,i)=>P(star5(x+Math.cos(i*1.3)*40*s,y+Math.sin(i*1.7)*26*s,(2+i%3)*s),'#FFF2A8')).join('')}</g>`;
const footprints=(x,y,s)=>T(x,y,s,[0,1,2,3,4].map(i=>E(i*14,(i%2)*6,3,2,'#D8B070',' opacity=".45"')).join(''));

// ---- 10 張場景重畫 ----
Object.assign(BGS,{
 bay56:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.5:.48);let d=skyBG(W,H,'#9ED8F4','#EAF6FA');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,566,5,.03,.22);
  // 遠景：霧霧的一排石頭小山
  const r0=rng(5601);for(let i=0;i<14;i++){const cx=-360+i*(W+720)/13,w=(26+r0()*20)*s,h=(50+r0()*50)*s;d+=P(`M${n(cx-w)} ${n(wy+2*s)} Q${n(cx-w)} ${n(wy-h*.7)} ${n(cx)} ${n(wy-h)} Q${n(cx+w)} ${n(wy-h*.7)} ${n(cx+w)} ${n(wy+2*s)}Z`,'#C4DCD8',' opacity=".75"')}
  d+=water(W,wy,H*.86,'#6CC8D0','#3AA8B8',s,567)+seaTex(W,wy,H*.86,s,5602);
  const r=rng(568);[[.0,.9,1.3],[.13,.6,1],[.86,.7,1.1],[.99,.95,1.4],[-.12,.5,.9],[1.1,.6,.9],[.3,.32,.5],[.7,.3,.55]].forEach(([x,k,h],i)=>{const cx=W*x,w=70*s*k,hh=170*s*h*(Pp?.8:1);const c=['#7FB08A','#6EA67C','#86B892','#9CC4A0'][i%4];
   d+=E(cx,wy+16*s,w*1.1,12*s,'#2E8A98',' opacity=".25"')+P(`M${n(cx-w)} ${n(wy+6*s)} Q${n(cx-w*1.1)} ${n(wy-hh*.6)} ${n(cx-w*.4)} ${n(wy-hh)} Q${n(cx+w*.3)} ${n(wy-hh*1.05)} ${n(cx+w*.8)} ${n(wy-hh*.5)} Q${n(cx+w*1.1)} ${n(wy-hh*.2)} ${n(cx+w)} ${n(wy+6*s)}Z`,c)+P(`M${n(cx-w*.4)} ${n(wy-hh)} Q${n(cx-w*.2)} ${n(wy-hh*.4)} ${n(cx-w*.5)} ${n(wy)}`,'none',` stroke="${lt(c,.3)}" stroke-width="${n(4*s)}" opacity=".6"`)+P(`M${n(cx+w*.2)} ${n(wy-hh*.8)} Q${n(cx+w*.5)} ${n(wy-hh*.4)} ${n(cx+w*.4)} ${n(wy)}`,'none',` stroke="${dk(c,.15)}" stroke-width="${n(3*s)}" opacity=".4"`)+E(cx,wy+8*s,w*1.1,5*s,'#4AA8B0',' opacity=".5"')+(h>.6?tree(cx-w*.3,wy-hh*.9,s*1.4,'#5DAA5A')+tree(cx+w*.2,wy-hh*.6,s*1.1,'#4E9A50'):'')});
  // 小船：紅帆木船、划槳的小水獺、水上市場的水果船
  d+=`<g${A('rd4bob',0,6)}>${T(W*(Pp?.26:.2),wy+60*s,s*2.4,P('M-14 0 H14 L10 5 H-10Z','#B5651D')+P('M-2 0 V-18 L-13 -2Z','#E8543E')+P('M0 0 V-16 L10 -2Z','#F08A4B')+SL('M-11 -6 H-3 M-10 -11 H-2','#C8402E',.8)+P('M2 -17 l5 -2 l-5 -2z','#FFCB4D'))}</g>`;
  d+=rowBoat(W*(Pp?.78:.8),wy+(Pp?110:90)*s,s*1.6,{c:'#B88A5A',hat:'#FFCB4D',dl:-2});
  d+=`<g${A('a30xswim',-4,11)}>${T(W*(Pp?.6:.66),wy+40*s,s*1.4,P('M-26 0 H26 Q22 8 0 9 Q-22 8 -26 0Z','#9A6A3A')+[-16,-6,4,14].map((a,i)=>C(a,-4,4.4,['#FFC23E','#FF7A6A','#8ED27A','#FFB84A'][i])).join('')+umbrella(0,0,.35,'#FF8A80','#FFFFFF'))}</g>`;
  d+=gullFly(W*.22,H*.2,s*1.3,0)+gullFly(W*.74,H*.26,s*1.1,3)+gullFly(W*.9,H*.16,s,5);
  d+=`<g${A('rd4bob',-1,3)}>${T(W*.56,wy+70*s,s*1.4,P('M-6 0 Q0 -10 6 0','none',' stroke="#FFB84A" stroke-width="3"')+C(-4,4,1.6,'#9FDBFF')+C(4,4,1.6,'#9FDBFF'))}</g>`+fish(W*.4,H*.8,s*1.2,'#FF8A9A');
  // 沙灘、浪花、貝殼、螃蟹、木棧道
  d+=groundB(W,H,H*.86,'#F8E4B0','#EED08A',-16*s)+foam(W,H*.86,s,0)+sandTex(W,H,H*.87,s,5603)+shell(W*.36,H*.95,s*1.4)+starfish(W*.62,H*.97,s*1.3)+crab(W*.5,H*.93,s*1.2);
  d+=R(-400,H*.8,W*(Pp?.24:.16)+400,9*s,'#C8925A',2*s)+(()=>{let t='';for(let x=-380;x<W*(Pp?.24:.16);x+=34*s)t+=R(x,H*.8,5*s,H*.22,'#A8743E',2*s);return t})()+lantern(W*(Pp?.18:.12),H*.72,s,'#FF6A5A');
  d+=critter(W*(Pp?.1:.05),H*.8,s,'bear','#B9C0DA',{walk:false})+palm(W*.96,H*.9,s*2.6)+fgC(W,H,s,'#4E9A50');return d},
 taj56:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.6:.58);let d=skyBG(W,H,'#9ED8F8','#FFE8D8');
  d+=sunAt(W*.88,H*.13,s)+clouds(W,H,s,569,4,.03,.22);
  // 遠景：淡淡的城市圓頂和尖塔
  const rr=rng(5611);for(let i=0;i<12;i++){const x=-340+i*(W+680)/11,h=(20+rr()*30)*s;d+=R(x-12*s,gy-h,24*s,h,'#E4D4E8',2*s,' opacity=".7"')+C(x,gy-h,9*s,'#E4D4E8',' opacity=".7"')+(i%3?'':R(x+16*s,gy-h-24*s,4*s,h+24*s,'#E4D4E8',1,' opacity=".7"'))}
  d+=hills(W,gy,s,'#C8E0B0',16,570,.85);
  d+=landRaw('in',W*(Pp?.5:.24),gy+10*s,s*(Pp?2:2.6))+groundB(W,H,gy+8*s,'#A8D890','#86C474');
  for(let i=0;i<7;i++)d+=R(-400,gy+14*s+i*22*s,W+800,10*s,'#B4E09C',0,' opacity=".35"');
  {const cx=W*(Pp?.5:.24);d+=P(`M${n(cx-16*s)} ${n(gy+10*s)} H${n(cx+16*s)} L${n(cx+84*s)} ${n(H+10)} H${n(cx-84*s)}Z`,'#F4EEE4')+P(`M${n(cx-10*s)} ${n(gy+10*s)} H${n(cx+10*s)} L${n(cx+70*s)} ${n(H+10)} H${n(cx-70*s)}Z`,'#86CCEC')+hi(cx,gy+90*s,5*s,40*s,.35);
   [.25,.45,.7].forEach(t=>d+=jet(cx,gy+10*s+(H-gy)*t,s*(1+t)));
   for(let i=0;i<6;i++){const t=i/5,y=gy+20*s+(H-gy-30*s)*t,off=(22+60*t)*s;d+=cypress(cx-off-8*s,y,s*(.8+t*.9))+cypress(cx+off+8*s,y,s*(.8+t*.9))}}
  d+=palm(W*.94,gy+40*s,s*2)+palm(W*.84,gy+30*s,s*1.6)+T(W*(Pp?.86:.7),gy+30*s,s*1.4,R(-16,-34,32,34,'#D8805A',2)+P('M-10 0 V-20 Q0 -30 10 -20 V0Z','#F4C8A8')+R(-18,-38,36,5,'#C8704A',2));
  d+=peacockS(W*(Pp?.7:.62),gy+60*s,s*1.6)+smallEle(W*(Pp?.82:.88),gy+44*s,s*1.4,4);
  d+=[[.6,.08],[.64,.1],[.68,.07]].map(([x,y],i)=>`<g${A('rd4dr',-i,16)}>${bird(W*x,H*y+gy*.3,s*1.2,'#8A7AA8')}</g>`).join('');
  d+=flowersRow(W,H,H*.88,s,571,10,['#FF9A4A','#FFCB4D','#FFFFFF','#FF9AB8'])+fgC(W,H,s,'#5DAA5A',['#FF9A4A','#FFCB4D','#FFFFFF'])+critter(W*.62,H*.9,s,'bear','#B9C0DA',{hat:'#FF9A6A',du:24})+butterfly(W*.72,gy,s,'#FFCB4D',1)+butterfly(W*.4,gy+30*s,s,'#B8A4F4',3);
  return d},
 train57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.64:.6);let d=skyBG(W,H,'#A8D8F6','#E8F4FF');
  d+=sunAt(W*.12,H*.13,s)+clouds(W,H,s,571,5,.03,.24);
  // 遠景：有雪的高山
  const r=rng(5711);let mt=`M-400 ${n(gy-30*s)}`;for(let i=0;i<10;i++){const x=-400+(i+.5)*(W+800)/10,h=(90+r()*70)*s;mt+=` L${n(x)} ${n(gy-h)} L${n(x+(W+800)/20)} ${n(gy-30*s)}`;d+=P(`M${n(x-18*s)} ${n(gy-h+26*s)} L${n(x)} ${n(gy-h)} L${n(x+18*s)} ${n(gy-h+26*s)} Q${n(x)} ${n(gy-h+20*s)} ${n(x-18*s)} ${n(gy-h+26*s)}Z`,'#FFFFFF')}
  d=d.replace(/(<\/defs><rect[^>]*\/>)/,'$1'+P(mt+` V${n(gy)} H-400Z`,'#B8C8E8',' opacity=".85"'));
  d+=hills(W,gy-44*s,s,'#A8D4A0',36,572)+hills(W,gy-10*s,s,'#98CC88',28,573);
  // 田（一條條）、農舍、牛羊
  for(let i=0;i<5;i++)d+=SL(`M${n(-300+i*60*s)} ${n(gy-40*s+i*6*s)} q${n(80*s)} ${n(-6*s)} ${n(160*s)} 0`,'#C8E09A',4*s,' opacity=".7"');
  d+=cabin(W*(Pp?.12:.08),gy-18*s,s*1.1,'#E8C090')+cow(W*.3,gy-8*s,s*1.2,0)+sheepG(W*.42,gy-12*s,s*1.1,3)+sheepG(W*.48,gy-6*s,s,8);
  [[.74,60,'#FFE4C8','#E8846A'],[.82,74,'#FFF4DE','#5E7AA8'],[.9,56,'#FFD8E0','#C8604A'],[.98,66,'#E4F0FF','#7A6AB8']].forEach(([x,h,c,rf])=>d+=house(W*x,gy-12*s,s*.75,36,h,c,rf));
  d+=landRaw('gb',W*.86,gy-16*s,s*.9)+groundB(W,H,gy,'#9CD88A','#78BC66')+grassTex(W,H,gy,s,5712);
  const ty=gy+56*s;d+=R(-400,ty+14*s,W+800,6*s,'#A8885E')+(()=>{let t='';for(let x=-400;x<W+400;x+=18*s)t+=R(x,ty+12*s,6*s,12*s,'#8A6A4A',1);return t})()+R(-400,ty+10*s,W+800,3*s,'#B8B8C8')+E(W/2,ty+26*s,W*.9,5*s,'#3A5A3A',' opacity=".08"');
  const car=(x,c,eng)=>T(x,ty+10*s,s,R(-46,-44,92,40,c,10)+R(-46,-12,92,6,dk(c,.15))+[-30,-6,18].map(xx=>R(xx,-36,18,16,'#E4F8FF',3)).join('')+C(-28,0,8,'#5A4A6A')+C(28,0,8,'#5A4A6A')+C(-28,0,3,'#C8C0D8')+C(28,0,3,'#C8C0D8')+(eng?P('M46 -44 Q64 -40 64 -8 H46Z',c)+C(58,-24,4,'#FFE08A')+R(-30,-58,12,14,dk(c,.2),3):'')+hi(-36,-40,10,2,.4));
  const tx=W*(Pp?.12:.24);d+=`<g${A('a30xwk',0,30)}>${car(tx,'#4FC4AE',1)+car(tx-100*s,'#FF8A80')+car(tx-200*s,'#A99BE8')+smoke(tx-24*s,ty-64*s,s*1.4)}</g>`;
  for(let x=-400;x<W+400;x+=30*s)d+=R(x,ty+26*s,4*s,22*s,'#F4E8D8',1.6*s);d+=R(-400,ty+30*s,W+800,4*s,'#F4E8D8')+R(-400,ty+40*s,W+800,4*s,'#F4E8D8');
  d+=flowersRow(W,H,H*.92,s,574,10)+fgC(W,H,s)+butterfly(W*.62,gy+10*s,s,'#FFCB4D')+butterfly(W*.8,H*.86,s,'#FF9AB8',2);return d+birds(W*.5,H*.17,s,'#7A8AB8')},
 castle57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.7:.68);let d=skyBG(W,H,'#9ED4F6','#E8F4FF');
  d+=sunAt(W*.12,H*.13,s)+clouds(W,H,s,577,5,.03,.26);
  const r=rng(5721);for(let i=0;i<8;i++){const x=-360+i*(W+720)/7,h=(100+r()*60)*s;d+=P(`M${n(x-90*s)} ${n(gy-40*s)} L${n(x)} ${n(gy-h)} L${n(x+90*s)} ${n(gy-40*s)}Z`,'#B8C4E4',' opacity=".8"')+P(`M${n(x-22*s)} ${n(gy-h+30*s)} L${n(x)} ${n(gy-h)} L${n(x+22*s)} ${n(gy-h+30*s)} Q${n(x)} ${n(gy-h+24*s)} ${n(x-22*s)} ${n(gy-h+30*s)}Z`,'#FFFFFF')}
  d+=hills(W,gy-50*s,s,'#A8CCA0',40,578,.9);
  for(let i=0;i<16;i++)d+=pine(-300+i*(W+600)/15,gy-38*s+(i%3)*4*s,s*(1.1+(i%2)*.3),i%2?'#3E8A6A':'#4E9A70');
  d+=P(`M${n(W*.5)} ${n(gy)} Q${n(W*.74)} ${n(gy-170*s)} ${n(W+400)} ${n(gy-120*s)} V${n(gy)}Z`,'#7CC070')+landRaw('de',W*(Pp?.8:.82),gy-104*s,s*2.6);
  d+=groundB(W,H,gy,'#9CD88A','#78BC66',20*s)+grassTex(W,H,gy,s,5722);
  // 湖和天鵝
  d+=E(W*(Pp?.24:.2),gy+30*s,110*s,20*s,'#8ED0F0')+E(W*(Pp?.24:.2),gy+26*s,90*s,10*s,'#BFEAFA',' opacity=".6"')+swan(W*(Pp?.18:.14),gy+34*s,s*1.2,0)+swan(W*(Pp?.3:.26),gy+30*s,s,3);
  d+=SL(`M${n(W*.62)} ${n(H+10)} Q${n(W*.6)} ${n(gy+20*s)} ${n(W*.8)} ${n(gy-60*s)}`,'#F2E2C0',14*s)+[0,1,2].map(i=>T(W*(.63+i*.05),H*(.96-i*.08),s*(1.3-i*.2),R(-1.2,-26,2.4,26,'#5A5A7A')+C(0,-28,4,'#FFE8A0')+C(0,-28,7,'#FFF4C8',' opacity=".4"'))).join('');
  d+=sheepG(W*.4,gy+40*s,s*1.2,0)+sheepG(W*.48,gy+56*s,s*1.1,5)+sheepG(W*.9,gy+30*s,s,9);
  d+=flowersRow(W,H,H*.9,s,579,12)+fgC(W,H,s)+critter(W*.42,H*.92,s,'bunny','#FFFFFF',{du:20})+butterfly(W*.5,gy-10*s,s,'#FF9AB8',2)+butterfly(W*.3,gy+40*s,s,'#7EC6F0',4);return d+birds(W*.4,H*.18,s,'#7A8AB8')},
 maple58:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.66:.64);let d=skyBG(W,H,'#A8D8F6','#FFF0E0');
  d+=sunAt(W*.86,H*.13,s)+clouds(W,H,s,581,4,.03,.22);
  d+=P(`M-400 ${n(gy-40*s)} L${n(W*.1)} ${n(gy-160*s)} L${n(W*.26)} ${n(gy-60*s)} L${n(W*.4)} ${n(gy-140*s)} L${n(W*.6)} ${n(gy-40*s)} L${n(W*.8)} ${n(gy-150*s)} L${n(W+400)} ${n(gy-40*s)} V${n(gy)} H-400Z`,'#A8B8D8',' opacity=".8"');
  [[.1,160],[.4,140],[.8,150]].forEach(([x,h])=>d+=P(`M${n(W*x-24*s)} ${n(gy-h*s+36*s)} L${n(W*x)} ${n(gy-h*s)} L${n(W*x+24*s)} ${n(gy-h*s+36*s)} Q${n(W*x)} ${n(gy-h*s+28*s)} ${n(W*x-24*s)} ${n(gy-h*s+36*s)}Z`,'#FFFFFF'));
  for(let i=0;i<24;i++)d+=pine(-380+i*(W+760)/23,gy-22*s+(i%2)*3*s,s*(1+(i%3)*.2),'#3E7A6A');
  d+=water(W,gy-24*s,gy+16*s,'#8ED0F0','#6CB8E0',s,582)+seaTex(W,gy-24*s,gy+16*s,s,5811);
  d+=rowBoat(W*(Pp?.7:.6),gy-2*s,s*1.4,{c:'#B57A48',bc:'#E8603A',dl:-3})+swan(W*.3,gy-6*s,s*.9,2).replace(/#FFFFFF/g,'#8A6A4A');
  d+=groundB(W,H,gy+12*s,'#9CC870','#7AB058')+grassTex(W,H,gy+12*s,s,5812,'#6A9A48');
  d+=cabin(W*(Pp?.86:.9),gy+40*s,s*1.4);
  const r=rng(583);for(let i=0;i<26;i++){const x=-300+r()*(W+600);if(x>W*.28&&x<W*.72&&i%3)continue;d+=tree(x,gy+22*s+r()*20*s,s*(3.4+r()*1.4),['#E8503A','#F08A3A','#FFB84A','#D8402E'][i%4])}
  for(let i=0;i<8;i++){const x=-300+r()*(W+600);if(x>W*.26&&x<W*.74)continue;const y=gy+80*s+r()*60*s;d+=shd(x,y,30*s,4*s)+tree(x,y,s*(4.4+r()),['#E8503A','#F08A3A','#FFB84A'][i%3])}
    d+=ship(W*(Pp?.5:.56),H*(Pp?.28:.2),s*1.6,{beam:1})+cloudsNear(W*(Pp?.5:.56)+50*s,H*(Pp?.32:.24),s);
  for(let i=0;i<8;i++)d+=`<g${A('rd4fall',-i*1.6,10+i)}>${T(W*(.06+i*.12),H*.2,s*.0035,P(MAPLE,['#E8503A','#F08A3A','#FFB84A'][i%3]))}</g>`;
  d+=fgC(W,H,s,'#C8602E',['#FFCB4D','#FFFFFF','#FF9A4A']);
  return d+critter(W*.38,H*.9,s,'bear','#B57A48',{du:24})+birds(W*.3,H*.15,s,'#7A8AB8')},
 rain58:(W,H)=>{const {Pp,s}=sc(W,H);let d=skyBG(W,H,'#B8E4F4','#E4F6EA');const r=rng(590);
  d+=clouds(W,H,s,591,4,.02,.14,.8);
  for(let i=0;i<18;i++){const x=-400+r()*(W+800),y=H*(.24+r()*.12);d+=C(x,y,(26+r()*24)*s,['#9ED8A0','#8ECC94','#A8DCA8'][i%3],' opacity=".85"')}
  d+=T(W*(Pp?.86:.8),H*.34,s*1.4,R(-10,-30,20,60,'#BFEAFA',8)+SL('M-4 -28 V28 M4 -28 V28','#FFFFFF',2,' opacity=".7"')+E(0,30,22,6,'#FFFFFF',' opacity=".8"'));
  for(let i=0;i<22;i++){const x=-400+r()*(W+800),y=H*(.3+r()*.25);if(x>W*.32&&x<W*.68&&y<H*.4)continue;d+=C(x,y,(30+r()*30)*s,['#5DAA5A','#4E9A50','#6CBC62','#3E8A44'][i%4])}
  d+=`<g${A('rd4dr',0,30)}>${R(-400,H*.46,W+800,18*s,'#FFFFFF',9*s,' opacity=".35"')}</g>`;
  d+=P(`M-400 ${n(H*.62)} Q${n(W*.3)} ${n(H*.5)} ${n(W*.5)} ${n(H*.56)} Q${n(W*.8)} ${n(H*.64)} ${n(W+400)} ${n(H*.52)} V${n(H+10)} H-400Z`,'#5DAA5A')+grassTex(W,H,H*.6,s,5821,'#3E8A44');
  d+=P(`M-400 ${n(H*.8)} Q${n(W*.2)} ${n(H*.64)} ${n(W*.5)} ${n(H*.66)} Q${n(W*.8)} ${n(H*.7)} ${n(W+400)} ${n(H*.6)} V${n(H*.7)} Q${n(W*.8)} ${n(H*.84)} ${n(W*.5)} ${n(H*.82)} Q${n(W*.2)} ${n(H*.82)} -400 ${n(H*.98)}Z`,'#7CC6E8')+SL(`M${n(W*.1)} ${n(H*.76)} Q${n(W*.4)} ${n(H*.7)} ${n(W*.6)} ${n(H*.74)}`,'#BFEAF8',2*s)+SL(`M${n(W*.5)} ${n(H*.78)} Q${n(W*.7)} ${n(H*.74)} ${n(W*.9)} ${n(H*.7)}`,'#BFEAF8',1.6*s);
  d+=lily(W*.3,H*.8,s*1.4,1)+lily(W*.4,H*.77,s*1.1,0)+lily(W*.84,H*.71,s*1.2,0)+rowBoat(W*(Pp?.62:.66),H*.76,s*1.5,{c:'#C89A6A',bc:'#B5651D',dl:-1});
  for(let i=0;i<10;i++){const x=-300+r()*(W+600);if(x>W*.3&&x<W*.7)continue;d+=T(x,H*.98,s*1.6,R(-2,-40,4,40,'#8A5E3A',2)+C(0,-46,14,'#3E9A4A')+C(-10,-38,10,'#4EAA56')+C(10,-38,10,'#2E8A40'))}
  // 藤蔓和猴子、鸚鵡、大嘴鳥
  [.04,.14,.86,.96].forEach(x=>d+=SL(`M${n(W*x)} 0 Q${n(W*x+10*s)} ${n(H*.2)} ${n(W*x-4*s)} ${n(H*.36)}`,'#4E9A50',3*s)+[.1,.2,.3].map(t=>E(W*x+(t*10-2)*s,H*t,5*s,3*s,'#5DBB63',` transform="rotate(30 ${n(W*x)} ${n(H*t)})"`)).join(''));
  d+=monkeyHang(W*(Pp?.12:.14),H*.36,s*1.6,'#A8744E',0)+monkeyHang(W*(Pp?.88:.86),H*.32,s*1.4,'#8A5E3A',1.3);
  d+=parrot(W*(Pp?.06:.04),H*.5,s*1.6)+toucan(W*(Pp?.94:.96),H*.48,s*1.6)+parrot(W*.24,H*.42,s*1.1,'#4FA8E8','#FFE08A','#6CC46A');
  for(let i=0;i<8;i++){const x=-300+i*(W+600)/7;if(x>W*.3&&x<W*.7)continue;d+=T(x,H+4*s,s*2.4,P('M0 0 Q-30 -20 -22 -50 Q-4 -30 0 0Z','#2E8A40')+P('M0 0 Q30 -24 26 -54 Q6 -30 0 0Z','#3E9A4A')+P('M0 0 Q-6 -40 6 -62 Q10 -30 0 0Z','#4EAA56'))}
  d+=fgC(W,H,s,'#3E9A4A',['#FF6A8A','#FFCB4D','#FF9A4A']);
  return d+butterfly(W*.3,H*.5,s*1.4,'#5AB4F0')+butterfly(W*.74,H*.4,s*1.2,'#FFCB4D',3)+birds(W*.4,H*.12,s,'#E8543E')},
 boat59:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.56:.54);let d=skyBG(W,H,'#A8DCF8','#FFEAD0');
  d+=sunAt(W*.84,H*.13,s)+clouds(W,H,s,592,3,.03,.18)+dune(W,wy-30*s,s,'#F8DCA8',40,5911)+dune(W,wy-10*s,s,'#F2D08A',36,593);
  for(let i=0;i<10;i++)d+=palm(-340+i*(W+680)/9,wy-4*s,s*(1.1+(i%2)*.3),'#6AA84E');
  d+=mudHouse(W*(Pp?.82:.86),wy-2*s,s*1.2)+mudHouse(W*(Pp?.94:.95),wy,s*1.1,'#F2D0A0')+camelR(W*(Pp?.72:.76),wy-2*s,s*1.4,{});
  d+=water(W,wy-6*s,H*.86,'#6CC4E8','#3AA4D8',s,594)+seaTex(W,wy-6*s,H*.86,s,5912);
  for(let i=0;i<5;i++)d+=palm(W*(Pp?-.04:0)+i*30*s,wy+(i%2)*6*s,s*(2+i%2*.4));
  d+=`<g${A('rd4bob',0,6)}>${T(W*(Pp?.3:.26),wy+90*s,s*3,P('M-14 0 H14 L10 6 H-10Z','#E8834A')+R(-1,-22,2,22,'#A8743E')+P('M1 -21 L14 -2 H1Z','#FFFFFF')+P('M-1 -18 L-12 -2 H-1Z','#FFE4A0'))}</g>`+sailFar(W*.52,wy+12*s,s*1.6,'#FFFFFF')+sailFar(W*.64,wy+6*s,s*1.2,'#FFE4A0');
  d+=rowBoat(W*(Pp?.7:.72),wy+70*s,s*1.4,{c:'#E8C08A',hat:'#4FC4AE',bc:'#9A6A3A',dl:-2})+hippoHead(W*.46,wy+56*s,s*1.6,0)+hippoHead(W*.56,wy+70*s,s*1.2,3);
  d+=reeds(W*.08,wy+10*s,s*1.6)+reeds(W*.9,wy+8*s,s*1.4)+egret(W*(Pp?.86:.92),wy+4*s,s*1.4)+gullFly(W*.3,H*.2,s,1);
  d+=groundB(W,H,H*.86,'#E8D49A','#D4BC78',-16*s)+foam(W,H*.86,s,-2)+sandTex(W,H,H*.87,s,5913)+reeds(W*.2,H*.92,s*1.8)+reeds(W*.8,H*.92,s*1.6)+egret(W*.66,H*.92,s*1.6);
  d+=fgC(W,H,s,'#6AA84E',['#FFCB4D','#FFFFFF','#FF9AB8']);
  d+=fish(W*.55,H*.8,s*1.2,'#FFB84A');return d+birds(W*.4,H*.16,s,'#7A8AB8')},
 desert59:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.62:.6);let d=skyBG(W,H,'#A8D8F4','#FFE4C0');
  d+=sunAt(W*.84,H*.12,s)+clouds(W,H,s,596,3,.03,.16);
  d+=hills(W,gy-70*s,s,'#E8C8B0',50,5921,.7)+dune(W,gy-40*s,s,'#F4C88A',60,597);
  d+=`<g${A('a30xwk',-8,50)}>${[0,1,2,3].map(i=>camelR(W*(.08+i*.09),gy-34*s-(i%2)*3*s,s*1.7,{rider:i%2?'#F2D8B8':'#E8C0A0',hat:['#4FC4AE','#FF8A80','#A99BE8','#FFCB4D'][i],bag:i%2?'#FF8A80':''})).join('')}</g>`;
  d+=dune(W,gy,s,'#F2B878',40,598)+groundB(W,H,gy+10*s,'#F2C27A','#E8A85E');
  for(let i=0;i<9;i++)d+=SL(`M${n(-300+i*(W+600)/8)} ${n(gy+40*s+(i%3)*30*s)} q${n(30*s)} ${n(-6*s)} ${n(60*s)} 0 q${n(30*s)} ${n(6*s)} ${n(60*s)} 0`,'#D8945A',1.4*s,' opacity=".45"');
  const tent=(x,y,sc2,c1,c2)=>tentShadow(x,y+2*s,sc2)+T(x,y,sc2,R(-36,-50,4,50,'#A8743E')+R(32,-50,4,50,'#A8743E')+P('M-44 -50 Q0 -74 44 -50 L36 -40 Q0 -58 -36 -40Z',c1)+[0,1,2,3].map(i=>P(`M${-36+i*18} -40 l9 8 l9 -8z`,c2)).join('')+R(-38,-20,76,20,'#C8925A',3)+[-24,-4,16].map(x2=>T(x2,-22,.5,FOOD.ma().replace(/<ellipse cx="50" cy="88"[^>]*\/>/,''))).join(''));
  d+=tent(W*(Pp?.14:.12),gy+60*s,s*1.2,'#4FC4AE','#FFCB4D')+tent(W*(Pp?.86:.88),gy+56*s,s*1.1,'#FF8A80','#FFFFFF')+rug(W*(Pp?.24:.22),gy+6*s,s*2,'#E8603A','#FFCB4D')+rug(W*(Pp?.76:.78),gy+4*s,s*2,'#4F8AE8','#FFFFFF');
  d+=palm(W*.3,gy+14*s,s*2)+palm(W*.36,gy+20*s,s*1.6)+E(W*.33,gy+26*s,40*s,8*s,'#7EC6F0')+E(W*.33,gy+24*s,28*s,3*s,'#BFEAFA',' opacity=".7"');
  d+=pot(W*.18,H*.93,s*2.4,'#E07A3E')+pot(W*.24,H*.95,s*1.9,'#4FC4AE')+pot(W*.8,H*.94,s*2.2,'#C8602E')+lantern(W*(Pp?.06:.04),H*.3,s,'#FFB84A')+lantern(W*(Pp?.94:.96),H*.3,s,'#FF6A5A');
  d+=T(W*.02,H*.99,s*2.2,R(-14,-24,28,24,'#E07A3E',10)+R(-10,-28,20,6,'#C8602E',3)+SL('M-8 -12 h16','#FFE0A0',1.6))+T(W*.98,H*.99,s*2,R(-14,-24,28,24,'#4FC4AE',10)+R(-10,-28,20,6,'#3AA894',3)+SL('M-8 -12 h16','#FFFFFF',1.6));
  return d+critter(W*.5,gy+90*s,s,'cat','#F2E0C0',{hat:'#4FC4AE',du:22})+critter(W*.64,gy+70*s,s*.9,'bear','#C8A078',{bag:'#FF8A80',dl:6,du:28})+birds(W*.5,H*.16,s,'#8A6A5A')},
 ship60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.56:.54);let d=skyBG(W,H,'#7FCCF4','#E8F8FF');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,601,4,.03,.2);
  d+=water(W,wy,H*.74,'#4EC0E8','#2EA0D8',s,602)+seaTex(W,wy,H*.72,s,6011)+islandFar(W*(Pp?.18:.12),wy+2*s,s*1.2,1)+sailFar(W*.3,wy+14*s,s*1.4)+sailFar(W*.8,wy+10*s,s*1.2,'#FFE4A0');
  d+=groundB(W,H,H*.72,'#FFE8B0','#F8D894',10*s)+foam(W,H*.72,s,0)+sandTex(W,H,H*.73,s,6012);
  d+=shd(W*(Pp?.5:.56)+32*s*2.4,H*.86,60*s,7*s,.12)+cloudsNear(W*(Pp?.5:.56)+40*s,H*(Pp?.4:.32),s*1.2)+ship(W*(Pp?.5:.56),H*(Pp?.34:.24),s*2.4,{beam:1})+sparks(W*(Pp?.5:.56)+77*s,H*.74,s);
  d+=palm(W*.08,H*.8,s*2.4)+palm(W*.16,H*.78,s*2)+palm(W*.94,H*.8,s*2.2)+crab(W*.3,H*.92,s*1.8)+crab(W*.42,H*.97,s*1.5)+shd(W*.8,H*.9,36*s,5*s,.12)+umbrella(W*.8,H*.9,s*1.6,'#FF8A80','#FFFFFF')+sandcastle(W*.88,H*.97,s*1.3);
  d+=gullFly(W*.3,H*.16,s*1.2,0)+gullFly(W*.7,H*.22,s,4)+gullStand(W*.66,H*.9,s*2.4)+gullStand(W*.22,H*.87,s*2)+starfish(W*.5,H*.94,s*2.2)+shell(W*.6,H*.97,s*2.2,'#FFE0E8')+kiwiBird(W*.72,H*.95,s*2);
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF']);return d},
 beach60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.5:.48);let d=skyBG(W,H,'#7FCCF4','#E8F8FF');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,603,4,.03,.2);
  d+=P(`M${n(W*.62)} ${n(wy)} Q${n(W*.78)} ${n(wy-56*s)} ${n(W+400)} ${n(wy-36*s)} V${n(wy)}Z`,'#8ED27A')+P(`M${n(W*.74)} ${n(wy)} Q${n(W*.9)} ${n(wy-30*s)} ${n(W+400)} ${n(wy-20*s)} V${n(wy)}Z`,'#7CC66A')+[.7,.76,.82,.88,.94,1].map((x,i)=>sheepG(W*x,wy-16*s-(i%2)*10*s,s*1.2,i*2)).join('');
  d+=water(W,wy,H*.7,'#4EC0E8','#2EA0D8',s,604)+seaTex(W,wy,H*.68,s,6021)+islandFar(W*.46,wy+4*s,s*.8,0)+sailFar(W*.36,wy+10*s,s*1.2)+dolphin(W*(Pp?.7:.6),wy+44*s,s*2);
  d+=E(W*.5,H*.67,W*.7,10*s,'#7FE0D8',' opacity=".5"')+landRaw('au',W*(Pp?.18:.14),wy+12*s,s*2);
  d+=groundB(W,H,H*.68,'#FFE8B0','#F8D894',10*s)+foam(W,H*.68,s,-3)+sandTex(W,H,H*.69,s,6022)+footprints(W*.46,H*.8,s*1.2);
  d+=palm(W*.04,H*.8,s*2.4)+umbrella(W*(Pp?.2:.24),H*.86,s*1.4,'#4FC4AE','#FFFFFF')+shd(W*(Pp?.2:.24),H*.86,34*s,5*s,.12)+sandcastle(W*(Pp?.4:.4),H*.93,s*1.7)+crab(W*.58,H*.95,s*1.8)+crab(W*.7,H*.9,s*1.4)+kiwiBird(W*(Pp?.66:.64),H*.86,s*2);
  d+=T(W*(Pp?.12:.3),H*.98,s*2.2,P('M-30 0 L-22 -18 H30 L22 0Z','#FF9AB8')+SL('M-26 -6 H26 M-24 -12 H28','#FFFFFF',2.4))+T(W*(Pp?.86:.52),H*.86,s*2.2,C(0,-9,9,'#FFFFFF')+P('M0 -18 A9 9 0 0 1 9 -9 H0Z','#FF6A5A')+P('M0 0 A9 9 0 0 1 -9 -9 H0Z','#4FC4AE')+hi(-3,-13,2.4,1.4,.6))+[[.36,.88,'#FFB8A0'],[.62,.96,'#FFE0C8'],[.46,.98,'#FFCB4D']].map(([x,y,c])=>starfish(W*x,H*y,s*2,c)).join('')+shell(W*.54,H*.9,s*2);
  d+=gullFly(W*.28,H*.18,s*1.2,1)+gullFly(W*.62,H*.24,s,3)+gullStand(W*.76,H*.97,s*2.4);
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF']);
  d+=`<g${A('rd4tw',0,3)}>${[[.3,.78],[.5,.8],[.7,.76]].map(([x,y])=>P(star5(W*x,H*y,4*s),'#FFFFFF')).join('')}</g>`;return d}
});
