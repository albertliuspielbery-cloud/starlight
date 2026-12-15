/* ---- f_scenes：第 56～60 章場景（BG56[key](W,H) → SVG 內容；左右各多畫 400；H>W 直放重排；上中留題目卡、中間答案卡、右下主角） ---- */
const sc=(W,H)=>{const Pp=H>W;return {Pp,s:Pp?Math.min(W/330,H/640):Math.min(W/800,H/450)}};
const skyBG=(W,H,c1,c2,c3)=>{const g=uid('sk');return `<defs>${lg(g,c3?[[0,c1],[.6,c2],[1,c3]]:[[0,c1],[1,c2]])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`)};
const sunAt=(x,y,s)=>`<g${A('rd4tw',0,7)}>${C(x,y,50*s,'#FFF4C8',' opacity=".5"')}</g>`+C(x,y,26*s,'#FFE6A0')+C(x-7*s,y-7*s,8*s,'#FFFFFF',' opacity=".55"');
const clouds=(W,H,s,seed,k=5,y0=.06,y1=.3,op=.95)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-300+r()*(W+600),y=H*(y0+r()*(y1-y0));d+=`<g${A('rd4dr',-r()*40,40+r()*30)}>${cloud(x,y,s*(.5+r()*.5),'#FFFFFF',op)}</g>`}return d};
const birds=(x,y,s,c)=>`<g${A('rd4dr',-3,30)}>${bird(x,y,s*1.4,c)+bird(x+22*s,y+8*s,s*1.1,c)+bird(x-18*s,y+12*s,s,c)}</g>`;
const hills=(W,gy,s,c,amp,seed,op=1)=>{const r=rng(seed);let d=`M-400 ${n(gy)}`;const k=9;for(let i=0;i<=k;i++){const x=-400+(W+800)*i/k,y=gy-amp*s*(.4+r()*.8);d+=` Q${n(x-(W+800)/k/2)} ${n(y-amp*s*.3)} ${n(x)} ${n(y)}`}return P(d+` V${n(gy+40*s)} H-400Z`,c,op<1?` opacity="${op}"`:'')};
const groundB=(W,H,gy,c1,c2,curve=0)=>{const g=uid('gb');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+P(`M-400 ${n(gy)} Q${n(W/2)} ${n(gy-curve)} ${n(W+400)} ${n(gy)} V${n(H+10)} H-400Z`,`url(#${g})`)};
const tuft=(x,y,s,c='#5DAA5A')=>T(x,y,s,P('M-8 0 Q-6 -10 -3 -2 Q-1 -14 1 -2 Q4 -11 6 -1 Q8 -6 9 0Z',c));
const flower=(x,y,s,c)=>T(x,y,s,SL('M0 0 V-10','#5DAA5A',1.6)+[0,72,144,216,288].map(a=>C(4*Math.cos(a*D2R),-12+4*Math.sin(a*D2R),3,c)).join('')+C(0,-12,2.2,'#FFE08A'));
const flowersRow=(W,H,y,s,seed,k=10,cols=['#FF9AB8','#FFCB4D','#B8A4F4','#FFFFFF'])=>{const r=rng(seed);let d='';s*=1.7;k=Math.round(k*1.4);for(let i=0;i<k;i++){const x=-300+r()*(W+600);if(x>W*.3&&x<W*.7)continue;d+=flower(x,y+r()*20*s,s*(.8+r()*.5),cols[i%cols.length])+tuft(x+12*s,y+14*s+r()*10*s,s)}return d};
const butterfly=(x,y,s,c,dl=0)=>(s*=1.6,0)||`<g${A('a30xbf',dl,7+dl)}>${T(x,y,s,E(-4,-2,4.4,3.4,c,' transform="rotate(-25 -4 -2)"')+E(4,-2,4.4,3.4,c,' transform="rotate(25 4 -2)"')+E(-3,3,3,2.2,lt(c,.3))+E(3,3,3,2.2,lt(c,.3))+R(-.7,-4,1.4,8,'#5A4A6A',.7))}</g>`;
// 小動物路人（圓潤全身，很小，左右慢慢走、會眨眼）
const critter=(x,y,s,kind,c,o={})=>{s*=1.9;const ear=kind==='bunny'?E(-4,-30,2.6,7,c)+E(4,-30,2.6,7,c)+E(-4,-30,1.2,4.6,'#FFC8D4')+E(4,-30,1.2,4.6,'#FFC8D4'):kind==='cat'?P('M-9 -24 L-7 -32 L-2 -27Z M9 -24 L7 -32 L2 -27Z',c):C(-7,-26,3.4,c)+C(7,-26,3.4,c);
 const body=E(-3,-1,3,1.6,dk(c,.15))+E(3,-1,3,1.6,dk(c,.15))+E(0,-8,8,8,c)+E(0,-6,4.6,4.4,'#FFF6EA',' opacity=".8"')+(o.bag?R(5,-12,6,7,o.bag,2):'')+ear+C(0,-20,9,c)+hi(-3,-25,3,1.6,.4)+
  `<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3.2,-20,1.3,'#2A1E36')+C(3.2,-20,1.3,'#2A1E36')}</g>`+cheek(-5.6,-17,1.6,.6)+cheek(5.6,-17,1.6,.6)+smile(0,-17,1.6,1.2,'#5A2A3A',.8)+(o.hat?P('M-8 -27 Q0 -34 8 -27Z',o.hat):'');
 const inner=T(x,y,s,shd(0,0,8,1.6)+body);return o.walk===false?inner:`<g${A('a30xwk',-(o.dl||0),o.du||18)}>${inner}</g>`};
const lantern=(x,y,s,c)=>(s*=1.5,0)||`<g${A('rd4sw',-(x%5),5)}>${T(x,y,s,SL('M0 -12 V0','#8A6A4A',1.2)+E(0,8,8,9,c)+E(0,8,8,9,'#FFFFFF',' opacity=".12"')+R(-4,-1,8,2.4,'#FFCB4D',1)+R(-4,15,8,2.4,'#FFCB4D',1)+SL('M0 17 V22','#FFCB4D',1.2)+hi(-3,5,2,3.4,.5))}</g>`;
const bunting=(x1,y1,x2,y2,sag,s,cols,flags)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#B8A8D8',1.4*s);const k=Math.max(3,Math.round(Math.abs(x2-x1)/(26*s)));
 for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2;
  if(flags){const c=flags[i%flags.length];d+=`<g${A('a30xfl',-(i%4),3.4)}>${T(x-9*s,y,s*.15,flagIn(c))}</g>`}else d+=`<g${A('a30xfl',-(i%4),3.4)}>${P(`M${n(x-7*s)} ${n(y)} L${n(x+7*s)} ${n(y)} L${n(x)} ${n(y+14*s)}Z`,cols[i%cols.length])}</g>`}return d};
const stall=(x,y,s,c1,c2,goods)=>{s*=1.4;let d=R(-34,-48,4,48,'#A8743E')+R(30,-48,4,48,'#A8743E')+R(-38,-22,76,22,'#C8925A',3)+R(-38,-22,76,4,'#E0B07A',2);
 for(let i=0;i<6;i++)d+=P(`M${-40+i*13.4} -62 h13.4 v14 q-6.7 6 -13.4 0z`,i%2?c1:c2);d+=R(-40,-66,80,6,c1,3)+hi(-30,-62,6,1.4,.4);
 const gc=goods||['#FFB84A','#FF7A6A','#8ED27A'];for(let i=0;i<9;i++)d+=C(-28+(i%5)*13+(i>4?6:0),-26-(i>4?7:0),5.2,gc[i%gc.length])+hi(-30+(i%5)*13+(i>4?6:0),-28-(i>4?7:0),1.6,1,.5);
 return T(x,y,s,shd(0,2,42,4)+d)};
const house=(x,y,s,w,h,c,roof,win='#BFE6FA')=>{s*=1.3;let d=R(-w/2,-h,w,h,c,2)+P(`M${-w/2-4} ${-h} L0 ${-h-w*.42} L${w/2+4} ${-h}Z`,roof)+R(-6,-16,12,16,dk(c,.25),6);
 for(let r=0;r<Math.floor((h-20)/18);r++)for(let k=0;k<2;k++)d+=R(-w/2+6+k*(w-22),-h+8+r*18,10,11,win,2)+R(-w/2+5+k*(w-22),-h+18+r*18,12,2,'#FFFFFF',1);return T(x,y,s,d+hi(-w/2+5,-h+6,2,h*.3,.25))};
const railing=(W,y,s,c='#C8925A')=>{let d=R(-400,y,W+800,5*s,c,2*s)+R(-400,y+18*s,W+800,4*s,c,2*s);for(let x=-400;x<W+400;x+=34*s)d+=R(x,y,4*s,34*s,dk(c,.1),2*s);return d+R(-400,y,W+800,1.6*s,'#FFFFFF',0,' opacity=".35"')};
const water=(W,y0,y1,c1,c2,s,seed)=>{const g=uid('wa');const r=rng(seed);let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,y0,W+800,y1-y0,`url(#${g})`);
 for(let i=0;i<14;i++){const x=-300+r()*(W+600),y=y0+10*s+r()*(y1-y0-14*s);d+=`<g${A('rd4tw',-r()*3,3+r()*2)}>${SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-4*s)} ${n(16*s)} 0`,'#FFFFFF',1.8*s,' opacity=".6"')}</g>`}return d};
const fish=(x,y,s,c)=>`<g${A('a30xwk',-x%7,12)}>${T(x,y,s,E(0,0,7,4.4,c)+P('M6 0 l6 -4 v8z',c)+C(-3,-1,1.2,'#2A1E36'))}</g>`;
const ship=(x,y,s,o={})=>`<g${A('rd4bob',0,5)}>${T(x,y,s,(o.beam?P('M14 44 L-10 120 H74 L50 44Z','#FFF6C8',' opacity=".35"'):'')+shipIn())}</g>`;
const gearSh=(x,y,r,c,teeth,spin)=>{let t='';for(let i=0;i<teeth;i++)t+=R(-r*.14,-r-r*.18,r*.28,r*.36,c,r*.05,` transform="rotate(${n(i*360/teeth)})"`);
 const inner=t+C(0,0,r,c)+C(0,0,r*.7,dk(c,.08))+C(0,0,r*.22,lt(c,.4))+[0,60,120,180,240,300].map(a=>C(r*.45*Math.cos(a*D2R),r*.45*Math.sin(a*D2R),r*.1,lt(c,.25))).join('')+hi(-r*.4,-r*.45,r*.3,r*.12,.4,-30);
 return T(x,y,1,spin?`<g class="a30xspin" style="animation-duration:${Math.abs(spin)}s${spin<0?';animation-direction:reverse':''}">${inner}</g>`:inner)};
const acacia=(x,y,s)=>T(x,y,s,P('M-2 0 Q-2 -24 -10 -40 M2 0 Q2 -24 10 -40','none',' stroke="#8A5E3A" stroke-width="4" stroke-linecap="round"')+E(0,-44,40,8,'#6AA84E')+E(-12,-48,22,6,'#7CBC5A')+E(14,-47,18,5,'#7CBC5A')+hi(-14,-49,8,1.4,.3));
const dune=(W,gy,s,c,amp,seed)=>hills(W,gy,s,c,amp,seed);
const jeep=(x,y,s)=>T(x,y,s,shd(0,2,46,4)+R(-42,-30,84,24,'#E8B84A',8)+P('M-26 -30 L-18 -52 H22 L30 -30Z','#D8A83A')+R(-16,-48,15,15,'#E4F8FF',2)+R(2,-48,15,15,'#E4F8FF',2)+R(-44,-16,88,5,'#C8963A',2)+C(-24,-6,11,'#5A4A6A')+C(24,-6,11,'#5A4A6A')+C(-24,-6,4.4,'#C8C0D8')+C(24,-6,4.4,'#C8C0D8')+R(42,-28,8,12,'#5A4A6A',3)+hi(-32,-25,8,2,.5));
const zebra=(x,y,s)=>T(x,y,s,E(0,-14,12,8,'#FFFFFF')+SL('M-6 -21 v13 M-1 -22 v14 M4 -21 v13','#4A4050',2)+E(12,-22,4,6,'#FFFFFF',' transform="rotate(30 12 -22)"')+C(15,-27,4,'#FFFFFF')+C(16.4,-28,.9,'#2A1E36')+R(-9,-8,2.6,10,'#FFFFFF',1)+R(6,-8,2.6,10,'#FFFFFF',1)+R(-9,0,2.6,2,'#4A4050',1)+R(6,0,2.6,2,'#4A4050',1));
const giraffe=(x,y,s)=>T(x,y,s,E(0,-22,12,7,'#FFCB4D')+P('M6 -26 L12 -54 L17 -53 L12 -24Z','#FFCB4D')+E(16,-56,6,4,'#FFCB4D')+SL('M14 -60 v-4 M18 -60 v-4','#C8822A',1.4)+C(17,-56,.9,'#2A1E36')+[[-4,-22],[4,-24],[10,-40],[-8,-20],[13,-48]].map(([a,b])=>E(a,b,2.4,1.8,'#E8962A')).join('')+R(-9,-17,2.6,17,'#F2B840',1)+R(7,-17,2.6,17,'#F2B840',1));
const wildebeest=(x,y,s)=>T(x,y,s,E(0,-10,9,5.4,'#6A5A62')+E(9,-12,3.4,4,'#6A5A62')+R(-6,-6,1.8,7,'#6A5A62')+R(4,-6,1.8,7,'#6A5A62')+SL('M8 -16 l-2 -3 M11 -16 l2 -3','#6A5A62',1));
const umbrella=(x,y,s,c1,c2)=>T(x,y,s,R(-1.6,-60,3.2,60,'#E8E0EA')+P('M-36 -56 Q0 -84 36 -56Z',c1)+P('M-12 -56 Q-6 -78 0 -78 Q6 -78 12 -56Z',c2)+P('M-36 -56 Q-24 -62 -12 -56 Q0 -62 12 -56 Q24 -62 36 -56','none',` stroke="${dk(c1,.1)}" stroke-width="1"`));
const sandcastle=(x,y,s)=>T(x,y,s,R(-20,-18,40,18,'#F2D08A',2)+R(-24,-30,12,30,'#F2D08A',2)+R(12,-30,12,30,'#F2D08A',2)+R(-6,-36,12,18,'#F8DC9A',2)+SL('M0 -36 V-46','#C89A6A',1.2)+P('M0 -46 L8 -43 L0 -40Z','#FF8A9A')+R(-4,-10,8,10,'#D8B070',4));
const crab=(x,y,s)=>`<g${A('a30xwk',-2,9)}>${T(x,y,s,E(0,-5,8,5.4,'#FF7A6A')+C(-9,-9,3,'#FF7A6A')+C(9,-9,3,'#FF7A6A')+SL('M-5 -1 l-4 3 M5 -1 l4 3','#E8604E',1.4)+C(-3,-11,1.8,'#FFFFFF')+C(3,-11,1.8,'#FFFFFF')+C(-3,-11,.9,'#2A1E36')+C(3,-11,.9,'#2A1E36')+cheek(-5,-5,1.4,.7)+cheek(5,-5,1.4,.7))}</g>`;
const kiwiBird=(x,y,s)=>T(x,y,s,E(0,-10,10,9,'#A8865E')+SL('M8 -14 Q16 -10 20 -6','#E8C89A',1.6)+C(5,-14,1.2,'#2A1E36')+SL('M-3 -1 v4 M3 -1 v4','#E8A860',1.4));
const bush=(x,y,s,c)=>T(x,y,s,C(-14,-8,14,dk(c,.08))+C(10,-10,16,c)+C(-2,-18,14,lt(c,.12))+C(22,-4,10,dk(c,.12))+hi(-4,-24,5,2.4,.35)+[[-8,-14],[12,-18],[4,-6]].map(([a,b])=>C(a,b,2.2,'#FFFFFF',' opacity=".55"')).join(''));
const fgC=(W,H,s,c='#5DAA5A',fc=['#FF9AB8','#FFCB4D','#FFFFFF'])=>{let d='';const y=H+6*s;
 d+=bush(-40*s,y,s*2.6,c)+bush(W*.03,y+10*s,s*2,dk(c,.06))+bush(W+40*s,y,s*2.6,c)+bush(W*.97,y+12*s,s*2,dk(c,.06));
 [[.01,-50],[.07,-30],[.95,-48],[.9,-26]].forEach(([x,dy],i)=>d+=flower(W*x,y+dy*s,s*1.8,fc[i%fc.length]));return d};
// 大地圖般的格子路面
const cobble=(W,H,gy,s,c1,c2)=>{let d=groundB(W,H,gy,c1,c2);const r=rng(57);for(let i=0;i<60;i++){const x=-300+r()*(W+600),y=gy+8*s+r()*(H-gy);d+=E(x,y,7*s,3*s,'#FFFFFF',' opacity=".14"')}return d};
const starsTw=(W,H,s,seed,k,y1)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-200+r()*(W+400),y=r()*H*y1;d+=`<g${A('rd4tw',-r()*3,2.6+r()*2)}>${P(star5(x,y,(3+r()*4)*s),['#FFE08A','#FFFFFF','#FFB8D8','#B8E4FF'][i%4])}</g>`}return d};
// 五位筆友站成一排（場景用；部位會動）
const friendsRow=(xs,y,s,ids,pose='wave')=>ids.map((k,i)=>T(xs[i]-50*s,y-94*s,s,FR[k](i%2?'happy':pose))).join('');
const frAt=(id,pose,x,y,k)=>G.__a30noFr?'':T(x-50*k,y-94*k,k,FR[id](pose));
const CHEER=['elephant56','owl57','beaver58','meerkat59','platypus60'];

const BGS={
 /* ---------- 56 亞洲 ---------- */
 airport56:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.74:.7);let d=skyBG(W,H,'#8ED0F4','#DDF2FF');
  d+=sunAt(W*.86,H*.16,s)+clouds(W,H,s,561,5,.05,.32)+hills(W,gy-40*s,s,'#B8D8F0',30,562,.8);
  d+=R(-400,gy-46*s,W+800,46*s,'#C8CCD8')+SL(`M-400 ${n(gy-24*s)} H${n(W+400)}`,'#FFFFFF',3*s,` stroke-dasharray="${n(26*s)} ${n(20*s)}"`);
  d+=`<g${A('rd4dr',-8,40)}>${T(W*.2,H*.24,s*1.2,OBJ.plane())}</g>`+ship(W*(Pp?.62:.7),gy-120*s,s*1.6);
  // 大窗戶框（室內）
  d+=R(-400,gy,W+800,H-gy+10,'#E8E2F4')+R(-400,gy,W+800,10*s,'#C8BEE0');for(let x=-400;x<W+400;x+=W*(Pp?.34:.2))d+=R(x,0,12*s,gy+4,'#B8AEDC')+R(x+2*s,0,3*s,gy,'#FFFFFF',0,' opacity=".4"');
  d+=R(-400,0,W+800,14*s,'#B8AEDC');
  // 地板、椅子、行李
  for(let i=0;i<6;i++){const x=W*(Pp?-.1:.02)+i*70*s;if(x>W*.3)break;d+=T(x,gy+60*s,s*1.5,R(-20,-22,40,22,'#7EC6F0',8)+R(-22,-6,44,8,'#5AAEE0',4)+R(-2,2,4,10,'#9A90B8'))}
  d+=T(W*(Pp?.18:.34),H*(Pp?.9:.92),s*1.3,OBJ.suitcase())+T(W*(Pp?.02:.08),H*(Pp?.88:.9),s,OBJ.suitcase().replace(/#FF8A80/g,'#A99BE8').replace(/#E2635C/g,'#8A7AD0'));
  const pot=(x,y,k)=>T(x,y,k,R(-12,-18,24,18,'#E8A27A',4)+R(-14,-20,28,5,'#F2B890',2)+C(-6,-28,9,'#5DAA5A')+C(6,-30,10,'#6CBC62')+C(0,-38,9,'#4E9A50')+hi(-2,-40,3,1.6,.4));
  d+=pot(W*.02,H*.99,s*2.2)+pot(W*.98,H*.99,s*2.2)+T(W*(Pp?.2:.12),H*.08,s*1.4,R(-50,-6,100,40,'#5A4A8A',6)+[0,1,2].map(r=>[0,1,2,3,4,5].map(c=>C(-38+c*15,6+r*10,3,['#FFCB4D','#7EC6F0','#8ED27A','#FF9AB8'][(r+c)%4])).join('')).join('')+SL('M-30 -6 V-20 M30 -6 V-20','#B8AEDC',2));
  d+=critter(W*.48,gy+70*s,s*1.1,'bunny','#FFFFFF',{bag:'#FFCB4D',du:22})+critter(W*.62,gy+86*s,s,'bear','#D8A878',{bag:'#7EC6F0',dl:6,du:26});
  return d+birds(W*.4,H*.14,s,'#7A8AB8')},
 market56:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.66:.62);let d=skyBG(W,H,'#9ED8F6','#FFF0DC');
  d+=sunAt(W*.84,H*.12,s)+clouds(W,H,s,563,4,.04,.22);
  d+=hills(W,gy-30*s,s,'#C8E0C0',40,564,.9)+landRaw('th',W*(Pp?.16:.1),gy-6*s,s*1.6)+landRaw('in',W*(Pp?.86:.92),gy-4*s,s*1.3);
  d+=cobble(W,H,gy,s,'#F4DCB8','#E8C896');
  // 燈籠串（只在兩側上方）
  d+=SL(`M-400 ${n(H*.06)} Q${n(W*.14)} ${n(H*.18)} ${n(W*.3)} ${n(H*.04)}`,'#B8885A',1.6*s)+SL(`M${n(W*.7)} ${n(H*.04)} Q${n(W*.86)} ${n(H*.18)} ${n(W+400)} ${n(H*.06)}`,'#B8885A',1.6*s);
  [[-.06,.1,'#FF6A5A'],[.06,.14,'#FFB84A'],[.18,.12,'#FF6A5A'],[.76,.11,'#FFB84A'],[.88,.14,'#FF6A5A'],[1.0,.1,'#FFB84A']].forEach(([x,y,c])=>d+=lantern(W*x,H*y,s,c));
  d+=stall(W*(Pp?.12:.1),gy+40*s,s*1.1,'#FF8A80','#FFFFFF',['#FFC23E','#FF9A4A','#8ED27A'])+stall(W*(Pp?.86:.88),gy+36*s,s*1.05,'#4FC4AE','#FFFFFF',['#F2D49A','#E8A850','#FFF6E0']);
  d+=stall(W*(Pp?.5:.32),gy+6*s,s*.8,'#A99BE8','#FFFFFF',['#FFB8D0','#FFE08A','#B8E4FF'])+stall(W*(Pp?.7:.68),gy+4*s,s*.8,'#FFCB4D','#FFFFFF',['#E8503A','#6CC46A','#FFB84A']);
  for(let i=0;i<9;i++)d+=SL(`M${n(-300+i*(W+600)/8)} ${n(gy+4*s)} L${n(-500+i*(W+1000)/8)} ${n(H+10)}`,'#FFFFFF',1.4*s,' opacity=".25"');
  d+=stall(W*(Pp?-.06:-.02),H*.99,s*1.1,'#FFB84A','#FFFFFF',['#FF7A6A','#FFE08A','#8ED27A'])+stall(W*(Pp?1.06:1.02),H*.99,s*1.1,'#FF8A80','#FFF6E0',['#F2D49A','#FFB8D0','#B8E4FF'])+fgC(W,H,s);
  d+=critter(W*.36,gy+64*s,s,'cat','#F2C890',{bag:'#FF8A80',du:20})+critter(W*.58,gy+78*s,s*1.05,'bunny','#FFFFFF',{hat:'#FFCB4D',dl:5})+critter(W*.18,gy+92*s,s*.95,'bear','#C8A078',{dl:9,du:24});
  d+=flowersRow(W,H,H*.9,s,565,8);return d+butterfly(W*.26,gy-20*s,s,'#FF9AB8')+birds(W*.22,H*.24,s,'#8A7AA8')},
 bay56:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.52:.5);let d=skyBG(W,H,'#A8DCF4','#EAF6FA');
  d+=sunAt(W*.82,H*.14,s)+clouds(W,H,s,566,5,.04,.26)+water(W,wy,H+10,'#6CC8D0','#3AA8B8',s,567);
  const r=rng(568);[[.02,.9,1.3],[.14,.6,1],[.3,.4,.7],[.66,.45,.8],[.82,.7,1.1],[.96,.95,1.4],[-.1,.5,.9],[1.08,.6,.9]].forEach(([x,k,h],i)=>{const cx=W*x,w=70*s*k,hh=170*s*h*(Pp?.8:1);const c=['#7FB08A','#6EA67C','#86B892','#9CC4A0'][i%4];
   d+=P(`M${n(cx-w)} ${n(wy+6*s)} Q${n(cx-w*1.1)} ${n(wy-hh*.6)} ${n(cx-w*.4)} ${n(wy-hh)} Q${n(cx+w*.3)} ${n(wy-hh*1.05)} ${n(cx+w*.8)} ${n(wy-hh*.5)} Q${n(cx+w*1.1)} ${n(wy-hh*.2)} ${n(cx+w)} ${n(wy+6*s)}Z`,c)+P(`M${n(cx-w*.4)} ${n(wy-hh)} Q${n(cx-w*.2)} ${n(wy-hh*.4)} ${n(cx-w*.5)} ${n(wy)}`,'none',` stroke="${lt(c,.3)}" stroke-width="${n(4*s)}" opacity=".6"`)+E(cx,wy+8*s,w*1.1,5*s,'#4AA8B0',' opacity=".5"')+tree(cx-w*.3,wy-hh*.9,s*1.2,'#5DAA5A')});
  d+=`<g${A('rd4bob',0,6)}>${T(W*(Pp?.3:.24),wy+70*s,s*2.2,P('M-12 0 H12 L8 5 H-8Z','#B5651D')+P('M-2 0 V-16 L-12 -2Z','#E8543E')+P('M0 0 V-14 L9 -2Z','#F08A4B'))}</g>`+`<g${A('rd4bob',-2,7)}>${T(W*(Pp?.8:.76),wy+40*s,s*1.4,P('M-12 0 H12 L8 5 H-8Z','#B5651D')+P('M-2 0 V-16 L-12 -2Z','#FFCB4D')+P('M0 0 V-14 L9 -2Z','#FF9AB8'))}</g>`;
  d+=groundB(W,H,H*.86,'#F8E4B0','#EED08A',-16*s)+SL(`M-400 ${n(H*.86)} Q${n(W/2)} ${n(H*.86+16*s)} ${n(W+400)} ${n(H*.86)}`,'#FFFFFF',4*s,' opacity=".7"')+critter(W*(Pp?.12:.06),H*.94,s,'bear','#B9C0DA',{walk:false})+fgC(W,H,s,'#4E9A50');
  d+=fish(W*.5,H*.86,s*1.2,'#FFB84A')+fish(W*.16,H*.94,s,'#FF8A9A');return d+birds(W*.3,H*.2,s,'#6A7A98')+birds(W*.7,H*.28,s*.8,'#6A7A98')},
 taj56:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.62:.6);let d=skyBG(W,H,'#9ED8F8','#FFE8D8');
  d+=sunAt(W*.88,H*.14,s)+clouds(W,H,s,569,4,.04,.24)+hills(W,gy,s,'#C8E0B0',20,570,.8);
  d+=landRaw('in',W*(Pp?.5:.24),gy+10*s,s*(Pp?2:2.6))+groundB(W,H,gy+8*s,'#A8D890','#86C474');
  {const cx=W*(Pp?.5:.24);d+=P(`M${n(cx-10*s)} ${n(gy+10*s)} H${n(cx+10*s)} L${n(cx+70*s)} ${n(H+10)} H${n(cx-70*s)}Z`,'#86CCEC')+P(`M${n(cx-16*s)} ${n(gy+10*s)} H${n(cx-10*s)} L${n(cx-70*s)} ${n(H+10)} H${n(cx-84*s)}Z M${n(cx+10*s)} ${n(gy+10*s)} H${n(cx+16*s)} L${n(cx+84*s)} ${n(H+10)} H${n(cx+70*s)}Z`,'#F4EEE4')+hi(cx,gy+90*s,5*s,40*s,.35)}
  d+=fgC(W,H,s,'#5DAA5A',['#FF9A4A','#FFCB4D','#FFFFFF']);
  for(let i=0;i<5;i++){d+=tree(W*(Pp?.04:.06)+i*30*s,gy+16*s,s*1.8,'#4E9A50')}d+=palm(W*.94,gy+40*s,s*2)+palm(W*.82,gy+30*s,s*1.6);
  d+=flowersRow(W,H,H*.88,s,571,10,['#FF9A4A','#FFCB4D','#FFFFFF','#FF9AB8'])+critter(W*.62,gy+70*s,s,'bear','#B9C0DA',{hat:'#FF9A6A',du:24})+butterfly(W*.7,gy,s,'#FFCB4D',1)+butterfly(W*.4,gy+30*s,s,'#B8A4F4',3);
  return d+birds(W*.5,H*.18,s,'#8A7AA8')},
 /* ---------- 57 歐洲 ---------- */
 train57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.66:.62);let d=skyBG(W,H,'#A8D8F6','#E8F4FF');
  d+=sunAt(W*.12,H*.14,s)+clouds(W,H,s,571,5,.04,.26)+hills(W,gy-50*s,s,'#B8D4E8',40,572,.8)+hills(W,gy-14*s,s,'#A8D890',30,573);
  [[.78,60,'#FFE4C8','#E8846A'],[.86,74,'#FFF4DE','#5E7AA8'],[.94,56,'#FFD8E0','#C8604A'],[1.02,66,'#E4F0FF','#7A6AB8']].forEach(([x,h,c,r])=>d+=house(W*x,gy-6*s,s*.8,36,h,c,r));
  d+=landRaw('gb',W*.88,gy-10*s,s*.9)+groundB(W,H,gy,'#9CD88A','#78BC66');
  const ty=gy+60*s;d+=R(-400,ty+14*s,W+800,6*s,'#A8885E')+(()=>{let t='';for(let x=-400;x<W+400;x+=18*s)t+=R(x,ty+12*s,6*s,12*s,'#8A6A4A',1);return t})()+R(-400,ty+10*s,W+800,3*s,'#B8B8C8');
  const car=(x,c,eng)=>T(x,ty+10*s,s,R(-46,-44,92,40,c,10)+R(-46,-12,92,6,dk(c,.15))+[-30,-6,18].map(xx=>R(xx,-36,18,16,'#E4F8FF',3)).join('')+C(-28,0,8,'#5A4A6A')+C(28,0,8,'#5A4A6A')+C(-28,0,3,'#C8C0D8')+C(28,0,3,'#C8C0D8')+(eng?P('M46 -44 Q64 -40 64 -8 H46Z',c)+C(58,-24,4,'#FFE08A')+R(-30,-58,12,14,dk(c,.2),3):'')+hi(-36,-40,10,2,.4));
  d+=`<g${A('a30xwk',0,30)}>${car(W*(Pp?.1:.22),'#4FC4AE',1)+car(W*(Pp?.1:.22)-100*s,'#FF8A80')+car(W*(Pp?.1:.22)-200*s,'#A99BE8')}</g>`;
  d+=`<g${A('rd4up',-2,9)}>${C(W*(Pp?.1:.22)-26*s,ty-60*s,8*s,'#FFFFFF',' opacity=".8"')}</g>`;
  for(let x=-400;x<W+400;x+=30*s)d+=R(x,ty+26*s,4*s,22*s,'#F4E8D8',1.6*s);d+=R(-400,ty+30*s,W+800,4*s,'#F4E8D8')+R(-400,ty+40*s,W+800,4*s,'#F4E8D8');
  d+=flowersRow(W,H,H*.92,s,574,10)+fgC(W,H,s)+butterfly(W*.6,gy+10*s,s,'#FFCB4D');return d+birds(W*.5,H*.2,s,'#7A8AB8')},
 square57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.64:.62);let d=skyBG(W,H,'#A8D8F6','#EEF6FF');
  d+=clouds(W,H,s,575,5,.03,.22);
  const hs=[['#FFE4C8','#E8846A',70],['#FFF4DE','#5E7AA8',90],['#FFD8E0','#C8604A',76],['#E4F0FF','#7A6AB8',96],['#E8F8E0','#4FA87A',80],['#FFF0C8','#E8A04A',88]];
  for(let i=0;i<12;i++){const x=-300+i*(W+600)/11;if(x>W*.28&&x<W*.6)continue;const [c,r,h]=hs[i%6];d+=house(x,gy+6*s,s*1.1,48,h,c,r)}
  // 大鐘塔（右邊；鐘面是真的時間樣子：指針十點十分）
  const tx=W*(Pp?.84:.74);d+=T(tx,gy+6*s,s*1.4,R(-20,-150,40,150,'#E8C890',2)+[40,70,100].map(y=>R(-20,-y,40,3,'#D4AE74')).join('')+R(-24,-170,48,24,'#F2D4A0',3)+C(0,-158,16,'#FFFDF4')+C(0,-158,16,'none',' stroke="#C89A50" stroke-width="2"')+SL('M0 -158 L-7 -163 M0 -158 L9 -165','#5A4A6A',2.2)+C(0,-158,2,'#5A4A6A')+P('M-26 -170 L0 -214 L26 -170Z','#5E7AA8')+C(0,-216,3,'#FFCB4D')+R(-8,-30,16,30,'#B8885A',8)+hi(-14,-120,2,40,.3));
  d+=cobble(W,H,gy+6*s,s,'#E8DCCB','#D8C8B0');
  // 噴水池
  const fx=W*(Pp?.24:.2);d+=T(fx,gy+60*s,s*1.2,E(0,0,46,12,'#B8C8D8')+E(0,-3,40,9,'#7EC6F0')+R(-5,-40,10,38,'#D8E0EA',3)+E(0,-40,16,5,'#B8C8D8')+`<g${A('rd4tw',0,2)}>${SL('M0 -44 Q-12 -60 -22 -40 M0 -44 Q12 -60 22 -40 M0 -44 V-62','#BFEAF8',3)}</g>`);
  d+=bunting(-400,H*.1,W*.3,H*.06,40*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'])+bunting(W*.66,H*.06,W+400,H*.1,40*s,s,['#A99BE8','#FFCB4D','#FF8A80','#7EC6F0']);
  const cafe=(x,y,k,c)=>T(x,y,k,umbrella(0,0,1,c,'#FFFFFF')+E(0,-20,20,4,'#FFFFFF')+R(-2,-20,4,20,'#B8AEDC')+R(-26,-16,8,16,'#C8925A',2)+R(18,-16,8,16,'#C8925A',2));
  d+=cafe(W*(Pp?.04:.04),H*.94,s*1.4,'#FF8A80')+cafe(W*(Pp?.96:.96),H*.96,s*1.4,'#7EC6F0')+fgC(W,H,s,'#5DAA5A',['#FF6A5A','#FFCB4D','#FF9AB8']);
  d+=critter(W*.4,gy+80*s,s,'cat','#C8C0D8',{du:22})+critter(W*.56,gy+96*s,s,'bunny','#F4E0C8',{bag:'#A99BE8',dl:7})+[[.3,.9],[.36,.94],[.62,.88]].map(([x,y])=>T(W*x,H*y,s*.9,E(0,-5,6,4.4,'#B8B8C8')+C(5,-9,3.4,'#C8C8D8')+P('M8 -9 l3 1 l-3 1z','#FFB84A')+C(6,-10,.8,'#2A1E36'))).join('');
  return d+birds(W*.4,H*.16,s,'#7A8AB8')},
 gears57:(W,H)=>{const {Pp,s}=sc(W,H);let d=skyBG(W,H,'#F4E4CC','#E8CCA4');
  // 木頭牆和橫樑
  for(let x=-400;x<W+400;x+=60*s)d+=R(x,0,58*s,H,(x/60|0)%2?'#EAD4B0':'#E4CCA4');d+=R(-400,H*.18,W+800,14*s,'#C8925A')+R(-400,H*.78,W+800,14*s,'#C8925A');
  // 背面的大鐘（從裡面看，是透光的圓窗）
  const cx=W*.5,cy=H*(Pp?.24:.3),cr=Math.min(W,H)*(Pp?.22:.2);d+=C(cx,cy,cr+10*s,'#C8925A')+C(cx,cy,cr,'#FFF6E0',' opacity=".95"')+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*30*D2R;return C(cx+cr*.84*Math.cos(a),cy+cr*.84*Math.sin(a),(i%3?3:5)*s,'#E8C27A')}).join('')+C(cx,cy,cr*.5,'#FFE8A0',' opacity=".4"');
  d+=gearSh(W*(Pp?.12:.14),H*(Pp?.6:.56),90*s,'#F2B840',14,40)+gearSh(W*(Pp?.4:.32),H*(Pp?.8:.86),56*s,'#E8A848',10,-26)+gearSh(W*(Pp?.86:.86),H*(Pp?.62:.58),80*s,'#D8B060',12,-36)+gearSh(W*(Pp?.66:.7),H*(Pp?.88:.92),48*s,'#F2C46A',9,22);
  d+=R(W*.5-3*s,0,6*s,H*.12,'#A8743E')+`<g${A('rd4sw',0,4)}>${T(W*(Pp?.9:.96),H*.2,s,R(-1,0,2,80,'#A8743E')+C(0,86,12,'#F2B840')+hi(-4,82,3,2,.5))}</g>`;
  d+=`<g${A('rd4tw',0,4)}>${[[.3,.2],[.7,.16],[.56,.5],[.2,.36]].map(([x,y])=>C(W*x,H*y,3*s,'#FFFFFF',' opacity=".7"')).join('')}</g>`;
  return d+frAt('owl57','wave',W*(Pp?.2:.12),H*(Pp?.96:.96),s*1.5)},
 castle57:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.7:.68);let d=skyBG(W,H,'#9ED4F6','#E8F4FF');
  d+=sunAt(W*.14,H*.14,s)+clouds(W,H,s,577,5,.04,.3)+hills(W,gy-60*s,s,'#B8C8E8',70,578,.7);
  d+=P(`M${n(W*.5)} ${n(gy)} Q${n(W*.74)} ${n(gy-170*s)} ${n(W+400)} ${n(gy-120*s)} V${n(gy)}Z`,'#7CC070')+landRaw('de',W*(Pp?.8:.82),gy-104*s,s*2.6);
  d+=groundB(W,H,gy,'#9CD88A','#78BC66',20*s);d+=SL(`M${n(W*.62)} ${n(H+10)} Q${n(W*.6)} ${n(gy+20*s)} ${n(W*.8)} ${n(gy-60*s)}`,'#F2E2C0',14*s);
  for(let i=0;i<7;i++)d+=tree(W*(Pp?-.04:0)+i*34*s,gy+6*s+(i%2)*8*s,s*2.2,i%2?'#4E9A50':'#5DAA5A');
  d+=flowersRow(W,H,H*.9,s,579,12)+fgC(W,H,s)+critter(W*.42,gy+56*s,s,'bunny','#FFFFFF',{du:20})+butterfly(W*.5,gy-10*s,s,'#FF9AB8',2)+butterfly(W*.3,gy+40*s,s,'#7EC6F0',4);return d+birds(W*.4,H*.18,s,'#7A8AB8')},
 /* ---------- 58 美洲 ---------- */
 maple58:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.66:.64);let d=skyBG(W,H,'#A8D8F6','#FFF0E0');
  d+=sunAt(W*.86,H*.14,s)+clouds(W,H,s,581,4,.04,.24)+P(`M-400 ${n(gy-40*s)} L${n(W*.1)} ${n(gy-160*s)} L${n(W*.26)} ${n(gy-60*s)} L${n(W*.4)} ${n(gy-140*s)} L${n(W*.6)} ${n(gy-40*s)} L${n(W*.8)} ${n(gy-150*s)} L${n(W+400)} ${n(gy-40*s)} V${n(gy)} H-400Z`,'#A8B8D8',' opacity=".8"');
  d+=water(W,gy-24*s,gy+10*s,'#8ED0F0','#6CB8E0',s,582)+groundB(W,H,gy+6*s,'#9CC870','#7AB058');
  const r=rng(583);for(let i=0;i<26;i++){const x=-300+r()*(W+600);if(x>W*.28&&x<W*.72&&i%3)continue;d+=tree(x,gy+10*s+r()*24*s,s*(3.4+r()*1.4),['#E8503A','#F08A3A','#FFB84A','#D8402E'][i%4])}for(let i=0;i<8;i++){const x=-300+r()*(W+600);if(x>W*.26&&x<W*.74)continue;d+=tree(x,gy+80*s+r()*60*s,s*(4.4+r()),['#E8503A','#F08A3A','#FFB84A'][i%3])}
  d+=ship(W*(Pp?.5:.56),H*(Pp?.3:.22),s*1.6,{beam:1});
  for(let i=0;i<6;i++)d+=`<g${A('rd4fall',-i*2,10+i)}>${T(W*(.1+i*.16),H*.2,s*.0035,P(MAPLE,['#E8503A','#F08A3A','#FFB84A'][i%3]))}</g>`;
  d+=fgC(W,H,s,'#C8602E',['#FFCB4D','#FFFFFF','#FF9A4A']);
  return d+critter(W*.38,gy+70*s,s,'bear','#B57A48',{du:24})+birds(W*.3,H*.16,s,'#7A8AB8')},
 falls58:(W,H)=>{const {Pp,s}=sc(W,H);const ty=H*(Pp?.3:.3),by=H*(Pp?.66:.66);let d=skyBG(W,H,'#9ED4F6','#E8F6FF');
  d+=clouds(W,H,s,584,5,.02,.18)+R(-400,ty-30*s,W+800,30*s,'#5DAA5A')+P(`M-400 ${n(ty-30*s)} Q${n(W*.5)} ${n(ty-50*s)} ${n(W+400)} ${n(ty-30*s)} V${n(ty-20*s)} H-400Z`,'#4E9A50');
  for(let i=0;i<10;i++)d+=tree(-300+i*(W+600)/9,ty-26*s,s*1.8,['#E8503A','#5DAA5A','#F08A3A','#4E9A50'][i%4]);
  const g=uid('fa');d+=`<defs>${lg(g,[[0,'#BFEAFA'],[1,'#7FCBF0']])}</defs>`+P(`M-400 ${n(ty)} H${n(W+400)} V${n(by)} H-400Z`,`url(#${g})`);
  const r=rng(585);for(let i=0;i<30;i++){const x=-380+i*(W+760)/29;d+=`<g${A('rd4tw',-r()*3,2+r()*2)}>${SL(`M${n(x)} ${n(ty+4*s)} Q${n(x+4*s)} ${n((ty+by)/2)} ${n(x+8*s)} ${n(by-6*s)}`,'#FFFFFF',(3+r()*3)*s,' opacity=".7"')}</g>`}
  d+=water(W,by-10*s,H+10,'#7FCBF0','#5AB0E0',s,586);for(let i=0;i<16;i++){const x=-340+i*(W+680)/15;d+=`<g${A('rd4dr',-i*3,16)}>${E(x,by-4*s,(60+r()*30)*s,(26+r()*12)*s,'#FFFFFF',' opacity=".55"')+E(x+30*s,by+8*s,(40+r()*20)*s,(18+r()*8)*s,'#FFFFFF',' opacity=".5"')}</g>`}
  d+=`<g opacity=".5">${['#FF8A8A','#FFD27A','#8ED8A0','#8EC8F8','#B8A4F4'].map((c,i)=>`<path d="M${n(W*.1)} ${n(by)} A${n(W*.4-i*6*s)} ${n(H*.38-i*6*s)} 0 0 1 ${n(W*.9)} ${n(by)}" stroke="${c}" stroke-width="${n(6*s)}" fill="none" transform="translate(${n(0)} ${n(i*0)})"/>`).join('')}</g>`;
  // 觀景台和欄杆（站在欄杆裡面）
  d+=R(-400,H*.84,W+800,H*.2,'#D8C8B0')+railing(W,H*(Pp?.8:.78),s*1.1);
  d+=frAt('beaver58','wave',W*(Pp?.2:.12),H*.97,s*1.3);return d+birds(W*.6,H*.12,s,'#7A8AB8')},
 market58:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.64:.62);let d=skyBG(W,H,'#9ED8F8','#FFEED8');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,587,4,.04,.22)+hills(W,gy-20*s,s,'#C8E0A8',30,588)+landRaw('mx',W*(Pp?.2:.14),gy,s*1.8);
  d+=cobble(W,H,gy,s,'#F8E0B8','#EECB98')+bunting(-400,H*.08,W*.32,H*.05,36*s,s,['#FF6A8A','#FFCB4D','#4FC4AE','#A99BE8','#FF9A4A'])+bunting(W*.68,H*.05,W+400,H*.08,36*s,s,['#4FC4AE','#FF6A8A','#FFCB4D','#FF9A4A','#A99BE8']);
  d+=stall(W*(Pp?.12:.1),gy+50*s,s*1.1,'#FF6A8A','#FFE08A',['#FFE08A','#6CC46A','#FF9A4A'])+stall(W*(Pp?.88:.86),gy+44*s,s*1.05,'#4FC4AE','#FFF6E0',['#6CC46A','#3E8A3A','#FFCB4D']);
  d+=T(W*.94,gy+4*s,s*1.4,R(-3,-30,6,30,'#5DAA5A',3)+R(-12,-22,6,14,'#5DAA5A',3)+R(6,-26,6,14,'#5DAA5A',3)+C(0,-31,3,'#FF8AA8'))+palm(W*.72,gy+6*s,s*2.2)+palm(W*.3,gy+4*s,s*1.8);
  d+=critter(W*.4,gy+80*s,s,'cat','#F2B870',{hat:'#FF6A8A',du:20})+critter(W*.6,gy+60*s,s*.9,'bear','#A8744E',{bag:'#4FC4AE',dl:8});
  return d+flowersRow(W,H,H*.92,s,589,8,['#FF6A8A','#FFCB4D','#FF9A4A'])+fgC(W,H,s,'#5DAA5A',['#FF6A8A','#FFCB4D','#FF9A4A'])+butterfly(W*.5,gy-30*s,s,'#FF9A4A')+birds(W*.5,H*.2,s,'#7A8AB8')},
 rain58:(W,H)=>{const {Pp,s}=sc(W,H);let d=skyBG(W,H,'#B8E4F4','#E4F6EA');const r=rng(590);
  d+=clouds(W,H,s,591,4,.02,.16,.8);for(let i=0;i<22;i++){const x=-400+r()*(W+800),y=H*(.3+r()*.25);d+=C(x,y,(30+r()*30)*s,['#5DAA5A','#4E9A50','#6CBC62','#3E8A44'][i%4])}
  d+=P(`M-400 ${n(H*.62)} Q${n(W*.3)} ${n(H*.5)} ${n(W*.5)} ${n(H*.56)} Q${n(W*.8)} ${n(H*.64)} ${n(W+400)} ${n(H*.52)} V${n(H+10)} H-400Z`,'#5DAA5A');
  d+=P(`M-400 ${n(H*.8)} Q${n(W*.2)} ${n(H*.64)} ${n(W*.5)} ${n(H*.66)} Q${n(W*.8)} ${n(H*.7)} ${n(W+400)} ${n(H*.6)} V${n(H*.7)} Q${n(W*.8)} ${n(H*.84)} ${n(W*.5)} ${n(H*.82)} Q${n(W*.2)} ${n(H*.82)} -400 ${n(H*.98)}Z`,'#7CC6E8')+SL(`M${n(W*.1)} ${n(H*.76)} Q${n(W*.4)} ${n(H*.7)} ${n(W*.6)} ${n(H*.74)}`,'#BFEAF8',2*s);
  for(let i=0;i<10;i++){const x=-300+r()*(W+600);if(x>W*.3&&x<W*.7)continue;d+=T(x,H*.98,s*1.6,R(-2,-40,4,40,'#8A5E3A',2)+C(0,-46,14,'#3E9A4A')+C(-10,-38,10,'#4EAA56')+C(10,-38,10,'#2E8A40'))}
  for(let i=0;i<5;i++)d+=SL(`M${n(W*(.05+i*.22))} 0 Q${n(W*(.07+i*.22))} ${n(H*.2)} ${n(W*(.04+i*.22))} ${n(H*.34)}`,'#4E9A50',3*s);
  d+=`<g${A('rd4bob',0,7)}>${T(W*.68,H*.74,s*1.6,P('M-14 0 H14 L10 5 H-10Z','#B5651D')+SL('M0 0 V-14','#8A5E3A',1.4)+P('M1 -13 Q10 -7 12 -2 H1Z','#FFE08A'))}</g>`;
  for(let i=0;i<8;i++){const x=-300+i*(W+600)/7;if(x>W*.3&&x<W*.7)continue;d+=T(x,H+4*s,s*2.4,P('M0 0 Q-30 -20 -22 -50 Q-4 -30 0 0Z','#2E8A40')+P('M0 0 Q30 -24 26 -54 Q6 -30 0 0Z','#3E9A4A')+P('M0 0 Q-6 -40 6 -62 Q10 -30 0 0Z','#4EAA56'))}
  d+=fgC(W,H,s,'#3E9A4A',['#FF6A8A','#FFCB4D','#FF9A4A']);
  return d+butterfly(W*.3,H*.5,s*1.4,'#5AB4F0')+butterfly(W*.74,H*.4,s*1.2,'#FFCB4D',3)+birds(W*.4,H*.14,s,'#E8543E')},
 /* ---------- 59 非洲 ---------- */
 boat59:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.58:.56);let d=skyBG(W,H,'#A8DCF8','#FFEAD0');
  d+=sunAt(W*.84,H*.14,s)+clouds(W,H,s,592,3,.04,.2)+dune(W,wy-10*s,s,'#F2D08A',40,593)+landRaw('eg',W*(Pp?.86:.9),wy,s*1.2).replace(/#F2D08A/g,'#F2D08A');
  d+=water(W,wy-6*s,H+10,'#6CC4E8','#3AA4D8',s,594);
  for(let i=0;i<5;i++)d+=palm(W*(Pp?-.04:0)+i*30*s,wy+(i%2)*6*s,s*(2+i%2*.4))+palm(W*.98-i*26*s,wy,s*1.8);
  d+=`<g${A('rd4bob',0,6)}>${T(W*(Pp?.3:.26),wy+90*s,s*3,P('M-14 0 H14 L10 6 H-10Z','#E8834A')+R(-1,-22,2,22,'#A8743E')+P('M1 -21 L14 -2 H1Z','#FFFFFF')+P('M-1 -18 L-12 -2 H-1Z','#FFE4A0'))}</g>`;
  d+=groundB(W,H,H*.86,'#E8D49A','#D4BC78',-16*s)+[.2,.4,.6,.8].map(x=>tuft(W*x,H*.92,s*1.6,'#8AB850')).join('');
  d+=fgC(W,H,s,'#6AA84E',['#FFCB4D','#FFFFFF','#FF9AB8']);
  d+=fish(W*.55,H*.8,s*1.2,'#FFB84A')+T(W*.6,wy+20*s,s*1.4,E(0,0,14,4,'#6A8A7A')+C(-10,-2,3,'#6A8A7A')+C(-11,-3,.8,'#FFFFFF'));return d+birds(W*.4,H*.16,s,'#7A8AB8')+birds(W*.6,H*.26,s*.8,'#7A8AB8')},
 savanna59:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.62:.58);let d=skyBG(W,H,'#9ED4F6','#FFEBC0');
  d+=sunAt(W*.86,H*.14,s)+clouds(W,H,s,595,4,.04,.22)+P(`M${n(W*.02)} ${n(gy)} L${n(W*.2)} ${n(gy-120*s)} Q${n(W*.24)} ${n(gy-128*s)} ${n(W*.28)} ${n(gy-118*s)} L${n(W*.46)} ${n(gy)}Z`,'#B8C0E0',' opacity=".8"')+P(`M${n(W*.18)} ${n(gy-104*s)} L${n(W*.2)} ${n(gy-120*s)} Q${n(W*.24)} ${n(gy-128*s)} ${n(W*.28)} ${n(gy-118*s)} L${n(W*.3)} ${n(gy-104*s)} Q${n(W*.24)} ${n(gy-96*s)} ${n(W*.18)} ${n(gy-104*s)}Z`,'#FFFFFF');
  d+=groundB(W,H,gy,'#E8D07A','#D4B85A');for(let i=0;i<14;i++)d+=`<g${A('a30xwk',-i*.6,30)}>${wildebeest(W*(.3+i*.05),gy+8*s+(i%2)*4*s,s*1.1)}</g>`;
  d+=acacia(W*(Pp?.86:.78),gy+20*s,s*2)+acacia(W*.06,gy+10*s,s*1.4)+giraffe(W*.6,gy+30*s,s*1.4)+zebra(W*.5,gy+40*s,s*1.4)+zebra(W*.54,gy+44*s,s*1.2);
  for(let i=0;i<16;i++)d+=tuft(-300+i*(W+600)/15,H*(.86+(i%3)*.04),s*1.6,'#C8A84A');
  d+=fgC(W,H,s,'#A8A84A',['#FFCB4D','#FFFFFF','#FF9A4A']);
  d+=jeep(W*(Pp?.24:.16),H*(Pp?.86:.84),s*1.3)+frAt('meerkat59','stand',W*(Pp?.4:.34),H*(Pp?.8:.8),s*1.1);return d+birds(W*.5,H*.2,s,'#8A6A5A')},
 desert59:(W,H)=>{const {Pp,s}=sc(W,H);const gy=H*(Pp?.62:.6);let d=skyBG(W,H,'#A8D8F4','#FFE4C0');
  d+=sunAt(W*.84,H*.12,s)+clouds(W,H,s,596,3,.04,.18)+dune(W,gy-40*s,s,'#F4C88A',60,597)+dune(W,gy,s,'#F2B878',40,598);
  d+=groundB(W,H,gy+10*s,'#F2C27A','#E8A85E');
  const tent=(x,y,sc2,c1,c2)=>T(x,y,sc2,R(-36,-50,4,50,'#A8743E')+R(32,-50,4,50,'#A8743E')+P('M-44 -50 Q0 -74 44 -50 L36 -40 Q0 -58 -36 -40Z',c1)+[0,1,2,3].map(i=>P(`M${-36+i*18} -40 l9 8 l9 -8z`,c2)).join('')+R(-38,-20,76,20,'#C8925A',3)+[-24,-4,16].map(x2=>T(x2,-22,.5,FOOD.ma().replace(/<ellipse cx="50" cy="88"[^>]*\/>/,''))).join(''));
  d+=tent(W*(Pp?.14:.12),gy+60*s,s*1.2,'#4FC4AE','#FFCB4D')+tent(W*(Pp?.86:.88),gy+56*s,s*1.1,'#FF8A80','#FFFFFF');
  d+=palm(W*.3,gy+14*s,s*2)+palm(W*.36,gy+20*s,s*1.6)+E(W*.33,gy+26*s,40*s,8*s,'#7EC6F0');
  d+=`<g${A('a30xwk',0,34)}>${T(W*.62,gy+40*s,s*1.6,E(0,0,8,4.6,'#C88A4E')+E(-3,-4,3,3,'#C88A4E')+E(3,-4,3,3,'#C88A4E')+SL('M7 -2 Q12 -10 14 -10','#C88A4E',3)+R(-6,3,1.6,7,'#B87A3E')+R(4,3,1.6,7,'#B87A3E'))}</g>`;
  d+=T(W*.02,H*.99,s*2.2,R(-14,-24,28,24,'#E07A3E',10)+R(-10,-28,20,6,'#C8602E',3)+SL('M-8 -12 h16','#FFE0A0',1.6))+T(W*.98,H*.99,s*2,R(-14,-24,28,24,'#4FC4AE',10)+R(-10,-28,20,6,'#3AA894',3)+SL('M-8 -12 h16','#FFFFFF',1.6));
  d+=`<g${A('a30xwk',-6,40)}>${[0,1,2].map(i=>T(W*(.66+i*.07),gy-30*s,s*1.1,E(0,0,8,4.6,'#C88A4E')+E(-3,-4,3,3,'#C88A4E')+E(3,-4,3,3,'#C88A4E')+SL('M7 -2 Q12 -10 14 -10','#C88A4E',3)+R(-6,3,1.6,7,'#B87A3E')+R(4,3,1.6,7,'#B87A3E'))).join('')}</g>`;
  return d+critter(W*.5,gy+90*s,s,'cat','#F2E0C0',{hat:'#4FC4AE',du:22})+birds(W*.5,H*.18,s,'#8A6A5A')},
 /* ---------- 60 大洋洲 ---------- */
 ship60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.56:.54);let d=skyBG(W,H,'#7FCCF4','#E8F8FF');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,601,4,.03,.22)+water(W,wy,H*.74,'#4EC0E8','#2EA0D8',s,602);
  d+=groundB(W,H,H*.72,'#FFE8B0','#F8D894',10*s)+ship(W*(Pp?.5:.56),H*(Pp?.34:.24),s*2.4,{beam:1});
  d+=palm(W*.08,H*.8,s*2.4)+palm(W*.16,H*.78,s*2)+palm(W*.94,H*.8,s*2.2)+crab(W*.3,H*.92,s*1.2)+umbrella(W*.8,H*.9,s*1.2,'#FF8A80','#FFFFFF');
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF']);
  return d+birds(W*.3,H*.14,s,'#7A8AB8')},
 beach60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.5:.48);let d=skyBG(W,H,'#7FCCF4','#E8F8FF');
  d+=sunAt(W*.86,H*.12,s)+clouds(W,H,s,603,4,.03,.22);
  d+=P(`M${n(W*.66)} ${n(wy)} Q${n(W*.8)} ${n(wy-50*s)} ${n(W+400)} ${n(wy-30*s)} V${n(wy)}Z`,'#8ED27A')+[.74,.82,.9,.98].map((x,i)=>sheep(W*x,wy-14*s-(i%2)*8*s,s*1.4)).join('');
  d+=water(W,wy,H*.7,'#4EC0E8','#2EA0D8',s,604)+landRaw('au',W*(Pp?.18:.14),wy+12*s,s*2);
  d+=groundB(W,H,H*.68,'#FFE8B0','#F8D894',10*s)+SL(`M-400 ${n(H*.68)} Q${n(W/2)} ${n(H*.68-14*s)} ${n(W+400)} ${n(H*.68)}`,'#FFFFFF',4*s,' opacity=".7"');
  d+=palm(W*.04,H*.8,s*2.4)+umbrella(W*(Pp?.2:.24),H*.86,s*1.4,'#4FC4AE','#FFFFFF')+sandcastle(W*(Pp?.4:.4),H*.92,s*1.2)+crab(W*.58,H*.94,s*1.2)+kiwiBird(W*(Pp?.66:.64),H*.84,s*1.4);
  d+=T(W*(Pp?.12:.3),H*.97,s*1.6,P('M-30 0 L-22 -18 H30 L22 0Z','#FF9AB8')+SL('M-26 -6 H26 M-24 -12 H28','#FFFFFF',2.4))+T(W*(Pp?.86:.52),H*.84,s*1.6,C(0,-9,9,'#FFFFFF')+P('M0 -18 A9 9 0 0 1 9 -9 H0Z','#FF6A5A')+P('M0 0 A9 9 0 0 1 -9 -9 H0Z','#4FC4AE')+hi(-3,-13,2.4,1.4,.6))+[[.36,.88,'#FFB8A0'],[.62,.96,'#FFE0C8'],[.46,.98,'#FFCB4D']].map(([x,y,c])=>T(W*x,H*y,s*1.4,P(star5(0,-6,7),c))).join('');
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF']);
  d+=`<g${A('rd4tw',0,3)}>${[[.3,.78],[.5,.8],[.7,.76]].map(([x,y])=>P(star5(W*x,H*y,4*s),'#FFFFFF')).join('')}</g>`;return d+birds(W*.4,H*.16,s,'#7A8AB8')},
 party60:(W,H)=>{const {Pp,s}=sc(W,H);const wy=H*(Pp?.46:.44);let d=skyBG(W,H,'#8ED4F6','#FFF0E0');
  d+=sunAt(W*.88,H*.1,s)+water(W,wy,H*.62,'#5EC8EC','#3AA8DA',s,605)+groundB(W,H,H*.6,'#FFE8B0','#F8D894',8*s);
  d+=bunting(-400,H*.04,W*.5,H*.12,50*s,s*2.2,null,['tw','vn','th','in','jp','gb','de','es','fr','it'])+bunting(W*.5,H*.12,W+400,H*.04,50*s,s*2.2,null,['ca','mx','br','us','ke','ma','eg','au','nz','tw']);
  {const ax=W*(Pp?.5:.74),ay=H*.62,aw=110*s;d+=T(ax,ay,1,P(`M${n(-aw)} 0 V${n(-aw*.9)} Q0 ${n(-aw*1.7)} ${n(aw)} ${n(-aw*.9)} V0 H${n(aw-16*s)} V${n(-aw*.86)} Q0 ${n(-aw*1.5)} ${n(-aw+16*s)} ${n(-aw*.86)} V0Z`,'#A99BE8')+[0,1,2,3,4,5,6,7,8].map(i=>{const t=i/8,a=Math.PI*(1-t);return C(Math.cos(a)*aw*.92,-aw*.88-Math.sin(a)*aw*.5,7*s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'][i%4])}).join(''))}
  const bal=(x,y,c,dl)=>`<g${A('rd4bob',dl,5)}>${T(x,y,s,SL('M0 14 Q-3 30 2 44','#B8A8D8',1.2)+E(0,0,11,14,c)+hi(-4,-5,3,4.4,.5)+P('M-2 14 h4 l-2 3z',c))}</g>`;
  d+=bal(W*.06,H*.4,'#FF8A80',0)+bal(W*.12,H*.34,'#FFCB4D',-1)+bal(W*.9,H*.38,'#7EC6F0',-2)+bal(W*.96,H*.32,'#A99BE8',-3);
  d+=T(W*(Pp?.14:.12),H*.9,s*2,R(-40,-28,80,8,'#FFFFFF',3)+R(-36,-20,4,20,'#C8B8E0')+R(32,-20,4,20,'#C8B8E0')+T(-18,-50,.36,FOOD.au())+T(14,-50,.36,FOOD.nz()));
  d+=palm(W*.98,H*.74,s*2.2)+umbrella(W*.82,H*.88,s*1.2,'#FFCB4D','#FF8A80')+crab(W*.5,H*.95,s);
  d+=fgC(W,H,s,'#8ED27A',['#FF9AB8','#FFCB4D','#FFFFFF'])+bal(W*.28,H*.52,'#FF9AB8',-1.5)+bal(W*.72,H*.5,'#8ED27A',-2.5);
  return d+starsTw(W,H,s,606,8,.3)},
 fin60:(W,H)=>{const {Pp,s}=sc(W,H);let d=BGS.party60(W,H);const y=H*(Pp?.8:.86),k=s*(Pp?.9:1.1);const xs=Pp?[.14,.32,.5,.68,.86].map(x=>W*x):[.1,.24,.38,.52,.66].map(x=>W*x);
  d+=starsTw(W,H,s,607,16,.5)+friendsRow(xs,y,k*1.1,CHEER,'wave');return d}
};
