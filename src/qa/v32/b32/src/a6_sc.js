/* ---- a6_sc：照 3.1 e_scenes／e_scenes2 開頭的小幫手 ---- */
const X_=(W,Pp)=>(a,b)=>W*(Pp&&b!=null?b:a);
const wallBG=(W,H,c1,c2)=>{const g=uid('wl');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`)};
const floorWood=(W,H,fy,s,c1='#EECB98',c2='#DDB07A')=>{const g=uid('fw');let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);for(let y=fy+14*s,k=0;y<H;y+=18*s+k*3*s,k++)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,dk(c2,.06),1.2*s,' opacity=".5"');
 const r=rng(fy|0);for(let i=0;i<26;i++){const x=-300+r()*(W+600),y=fy+r()*(H-fy);d+=SL(`M${n(x)} ${n(y)} v${n(14*s)}`,dk(c2,.08),1*s,' opacity=".4"')}return d+R(-400,fy,W+800,4*s,'#FFFFFF',0,' opacity=".35"')};
const wallDots=(W,y0,y1,s,seed,c='#FFFFFF')=>{const r=rng(seed);let d='';for(let i=0;i<40;i++){const x=-380+r()*(W+760),y=y0+r()*(y1-y0);d+=i%3?C(x,y,2*s,c,' opacity=".5"'):P(star5(x,y,3.4*s),c,' opacity=".5"')}return d};
const kidsC=['#7EC6F0','#FF9AB8','#FFCB4D','#8ED27A','#B8A4F4','#FF8A80'];
// 牆上的小星星彩旗（左右兩段，中間留空）
const flagsTop=(W,H,s,y=.05)=>bunting(-400,H*y,W*.36,H*(y-.01),26*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'])+bunting(W*.64,H*(y-.01),W+400,H*y,26*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A']);
const cabinetLow=(x,y,s,w=110,c='#E8C090')=>T(x,y,s,shd(0,2,w/2+4,4)+R(-w/2,-44,w,44,c,4)+R(-w/2,-44,w,6,lt(c,.2),3)+R(-w/2+6,-34,w/2-9,28,lt(c,.15),2)+R(3,-34,w/2-9,28,lt(c,.15),2)+C(-4,-20,1.6,'#9A6A42')+C(4,-20,1.6,'#9A6A42'));
const toyCorner=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-14,16,14,'#FF8A80',2)+R(-18,-14,16,14,'#7EC6F0',2)+R(-26,-28,16,14,'#FFCB4D',2)+P(star5(-18,-21,3),'#FFFFFF')+C(14,-10,10,'#8ED27A')+SL('M4 -10 Q14 -4 24 -10','#FFFFFF',1.6)+
 T(30,0,.42,E(0,-8,8,8,'#C8946A')+C(-6,-24,4,'#C8946A')+C(6,-24,4,'#C8946A')+C(0,-18,9,'#C8946A')+C(-3,-19,1.2,'#2A1E36')+C(3,-19,1.2,'#2A1E36')+E(0,-15,3,2,'#E8C8A8')));
const roundTable=(x,y,s,c='#FFE0A8')=>T(x,y,s,shd(0,2,46,6)+R(-3,-26,6,26,'#C8925A')+E(0,-28,46,11,dk(c,.1))+E(0,-31,46,11,c)+R(-24,-38,18,12,'#FFFFFF',1,' transform="rotate(-8 -15 -32)"')+R(4,-40,20,13,'#FFF6D8',1,' transform="rotate(6 14 -34)"')+
 ['#FF6A5A','#FFCB4D','#5AB4F0','#8ED27A'].map((cc,i)=>R(-6+i*5,-34+i%2,3.4,9,cc,1,` transform="rotate(${70+i*6} ${-4+i*5} -30)"`)).join('')+P(star5(14,-35,3),'#FF9AB8'));
const kidChair=(x,y,s,c)=>T(x,y,s,shd(0,1,11,2)+R(-10,-30,20,16,c,4)+R(-11,-16,22,5,dk(c,.12),2)+R(-9,-12,3,12,'#B8B0C8',1)+R(6,-12,3,12,'#B8B0C8',1));
const bouquet=(x,y,s)=>T(x,y,s,P('M-6 0 L0 -16 L6 0Z','#B8E4FF')+[[-5,-20,'#FF8FB8'],[3,-22,'#FFCB4D'],[-1,-27,'#FF8A80'],[6,-17,'#B8A4F4']].map(([a,b,c])=>C(a,b,4,c)+C(a,b,1.4,'#FFFFFF')).join(''));
