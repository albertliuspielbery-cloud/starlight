/* ================= 全部角色換成新畫風（hero/cast5d.js：其他動物、媽媽、特別的姿勢）—— 2026-12-31 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） ================= */
try{(()=>{const K=window.CAST5;if(!K||!K.CF||!K.FISH)return;
const {A,Z,def,star,heart,puff,g5,g2,g3,FIT,HAT,kerchief,scarf,bow,limb,foot,paw,HP,TB,J,waveM,ink,CF,SP,GL,TL,face,bib,cloth,pocket,btns,band,fold,body}=K,{P,S,E,C,G,op,mir,cl,n,mx,tone,hair,head,HEAD,HR,HS,TAIL,BR,DK,GR,BU,AM,PU}=A,XS=Z.XS,EYS=Z.h.eyes,BL=Z.h.blush,SHA='#3A2A5A';
const sp=(k,fn)=>{SP[k]=(pose,q={})=>{const I=Z.mk();XS.e=q.closed?'closed':q.happy?'happy':'';XS.m=q.open||pose==='wave'||pose==='talk'?'open':q.sad?'sad':'';try{const s=fn(I,pose||'stand',q);return I.def()+s}finally{XS.e=XS.m=''}}};
/* ---------- 常出現的八隻（顏色照 n25h） ---------- */
const sq=(c)=>TAIL.squirrel;
Object.assign(CF,{
 bunny:{c:'#F8F5FF',c2:'#D3C8EC',belly:'#FFFFFF',paw:'#FFFFFF',foot:'#EAE2FA',tail:'cotton',hs:.62,hy:38.4,on:I=>P(heart(50,75,3),'#FFC0D8')},
 squirrel:{c:'#E8AE7C',c2:'#B8733F',belly:'#FBE3C8',paw:'#F6D3AE',foot:'#C98652',tail:TAIL.squirrel,hs:.66,hy:34.4},
 kitten:{c:'#FFC98A',c2:'#EE9C58',belly:'#FFF4E4',paw:'#FFF1DE',foot:'#F2A866',tail:TAIL.kitten,hs:.68,hy:33.8,marks:I=>S('M27 67Q33 66 37.4 69M27.4 75Q33 74.4 37 77M73 67Q67 66 62.6 69M72.6 75Q67 74.4 63 77','#E58A3E',2.4,.65)},
 hedgehog:{c:'#F2D2B0',c2:'#D3A274',belly:'#FFF0DE',paw:'#F6DCC0',foot:'#B08A70',tail:TAIL.hedgehog,fur:0},
 frog:{c:'#8BE0A4',c2:'#4FB56E',belly:'#E9FBEA',paw:'#A8EAB8',foot:'#6FD08C',tail:0,fur:0,hs:.68,hy:33.6},
 mouse:{c:'#CFC8E4',c2:'#9C92C2',belly:'#F6F3FC',paw:'#FFD0DE',foot:'#FFC2D6',tail:TAIL.mouse,hs:.66,hy:34.4},
 deer:{c:'#DDA672',c2:'#B0753F',belly:'#FFF3E0',paw:'#8A5A3A',foot:'#8A5A3A',tail:'stub',hs:.66,hy:34.6,marks:I=>[[34,64,2],[66,62,2],[32,74,2.2],[68,73,2.2],[36,82,1.8],[64,82.6,1.8]].map(q=>C(q[0],q[1],q[2],'#FFF6E6',op(.92))).join('')}
});
/* ---------- 小狗、小豬：平常的衣服和工作服（fit） ---------- */
HAT.fire=(I,c)=>'<g transform="translate(0 -3)">'+P('M23 27C21.6 9 34 0 50 0C66 0 78.4 9 77 27Z',I.R([[0,mx(c,'#FFFFFF',.5)],[.5,c],[1,mx(c,'#5A0A1A',.28)]],.4,.2,.9))+P('M46 .2Q50 -3.6 54 .2V26H46Z',mx(c,'#FFFFFF',.3))+S('M46 1V26M54 1V26',mx(c,'#5A0A1A',.3),.8,.5)+P('M13.6 29.4C20 24.6 30 22.6 50 22.6C70 22.6 80 24.6 86.4 29.4C88.6 32.6 86 35.4 81 34.8C66 31.4 34 31.4 19 34.8C14 35.4 11.4 32.6 13.6 29.4Z',g2(I,mx(c,'#FFFFFF',.26),mx(c,'#5A0A1A',.3)))+P('M42 9.6H58V20.4Q58 25 50 26.6Q42 25 42 20.4Z',g2(I,'#FFE9A0','#EFAE2E'),' stroke="#C98A1E" stroke-width=".7"')+P(star(50,16.8,4.4),'#FFFBE4')+S('M28.6 18C30.4 11 35 6.4 41 4.2','#fff',2.6,.6)+'</g>';
const JF={plain:(I,k)=>FIT.overall(I,k==='pig'?'#FF9AB8':'#6FBDEE'),
 fire:I=>{const F=FIT.jacket(I,'#FFC24A',{shirt:'#FFE9B0'});F.bd=cloth(I,'#FFC24A')+S('M41.6 47L50 57.6L58.4 47',mx('#FFC24A','#8A4A0A',.4),2)+band(66,'#F4F7FD','#E88A2A',3.4)+band(76.6,'#F4F7FD','#E88A2A',3.4)+S('M50 58V92','#C9781A',1.2)+btns(I,[63,73.6,84.4],52.6,'#D98A2A',1.3);return {...F,sl:'#FFC24A',cuff:'#F4F7FD',edge:'#D9902A',pt:'#F0A83A',sh:'#5A4A6A'}},
 police:I=>({...FIT.jacket(I,'#4A70C6',{band:1,badge:1,tie:'#22366E'}),pt:'#3A5CB4',sh:'#2E3E7A'}),
 bus:I=>{const F=FIT.jacket(I,'#4E68BC',{shirt:'#EAF4FF'});F.bd+=btns(I,[],50);return {...F,sl:'#CFE6FF',edge:'#8FB4E0',pt:'#4A5A9A',sh:'#4A4E7A'}},
 baker:I=>({...FIT.tee(I,'#FFFFFF'),over:FIT.apron(I,'#FF9AB8',{heart:'#FFFFFF'}).over,edge:'#D9D3EA',sh:'#8A5A3A'}),
 shop:I=>({...FIT.tee(I,'#FFFFFF'),over:FIT.apron(I,'#54C47C',{tag:1}).over,edge:'#D9D3EA',sh:'#8A5A3A'})};
JF.fire46=I=>JF.fire(I);
const JH={fire:I=>HAT.fire(I,'#F0504E'),fire46:I=>HAT.fire(I,'#F0504E'),police:I=>HAT.cap(I,'#4A70C6'),bus:I=>HAT.cap(I,'#4E68BC'),baker:I=>'<g transform="translate(0 -2)">'+HAT.chef(I)+'</g>',shop:I=>''};
CF.dog={h:'dog',c:'#F4DAB2',c2:'#C99A62',belly:'#FFF8EC',paw:'#FFF4E2',foot:'#E8C894',tail:'wag',jf:1};
CF.pig={h:'pig',c:'#FFC3D2',c2:'#E58AA6',belly:'#FFE6ED',paw:'#FFD3DE',foot:'#E892AA',tail:'pig',fur:0,jf:1};
def('dalma','#FFFFFF','#CFC8DE',{ear:'flop',in:['#5A4048','#2E1E28'],earH:[[0,'#7A5A60'],[.5,'#54383F'],[1,'#2E1C24']],nz:[48.8,4.9,3.6,'#2E2028'],my:54.8,ln:'#6A5E7A',marks:I=>P('M54 27C58 21 70 21 75 28C79 35 77 47 70 50C62 52.6 55.6 48 54 41C53 36 52.4 31 54 27Z',I.R([[0,'#7A5A60'],[1,'#4A3038']],.4,.3,.8))+[[33,24,3.4,2.8],[28,36,2.2,1.9],[41,20,2,1.7],[30,56,2.4,2]].map(q=>E(q[0],q[1],q[2],q[3],'#54383F')).join(''),face:I=>P(K.MZ,g2(I,'#FFFFFF','#F1EDF8'))+[[38,56,1.1],[41,58.6,1],[62,56,1.1],[59,58.6,1]].map(q=>C(q[0],q[1],q[2],'#54383F',op(.7))).join('')});
CF.firedog46={h:'dalma',c:'#FFFFFF',c2:'#CFC8DE',belly:'#FFFFFF',paw:'#FFFFFF',foot:'#5A4A6A',tail:(I,T)=>TL.wag(I,T)+C(80,81,1.8,'#54383F')+C(86.6,74.6,1.6,'#54383F'),jf:1,df:'fire46'};
/* 有工作服的：照 q.fit 換 */
const _bd=K.body;K.bodyFit=(k,pose,q)=>{const o=CF[k],f=q.fit===undefined?o.df||'plain':q.fit||'plain';CF.__t=Object.assign({},o,{fit:q.coat||q.vest||q.apron||q.fitF?null:I=>(JF[f]||JF.plain)(I,k),hat:JH[f]||null,nk:f==='bus'?I=>bow(I,'#FF7FA0',50,57.6,.8):null});return _bd('__t',pose,q)};
/* ---------- 躺著的海豹 ---------- */
sp('sealLie',(I,pose)=>{const T=tone('#B9C6DE','#74849F'),d='M8 82C10 72 20 66 32 64C40 50 60 46 74 54C88 60 94 74 92 84C90 92 78 94.6 54 94.6C32 94.6 18 93 10 92C4 90 5 85 8 82Z';
 return J('sh',E(50,95.4,42,3.1,SHA,op(.17)))+J('tl',P('M14 84C6 82 1 76 1.6 69.6C8 70 13 73 16 77C17 72 20.6 68 26 66.6C26.6 74 23 81 17 85Z',g2(I,T.b,T.d)))+J('bd',P(d,g5(I,T,.44,.12,.95))+cl(I,d,P('M20 92C36 84 76 84 92 78V98H14Z','#EDF2FA',op(.75))+[[34,72,3,2.2],[42,66,2.4,1.8],[28,80,2.2,1.7],[84,70,2.6,2]].map(q=>E(q[0],q[1],q[2],q[3],'#8A98B8',op(.55))).join(''))+S('M30 68.4C37 58.4 47 54.6 57 54','#fff',2.4,.5))
  +J('aL',P('M46 84C38 88 32 92 31 96C39 97.6 49 95 54 89Z',g2(I,T.b,T.d)))+J('aR',pose==='wave'?P('M84 74C92 70 97 62 97.6 54C91 54.6 84 60 80 68Z',g2(I,T.b,T.d)):P('M78 84C86 87 92 91 94 95.4C86 97.6 76 95 71 89Z',g2(I,T.b,T.d)))+J('hd',`<g transform="translate(${n(63-50*.7)} ${n(60-40*.7)}) scale(.7)">${HEAD.seal(I)}</g>`)});
CF.seal={c:'#B9C6DE',c2:'#74849F',belly:'#F1F5FC',paw:'#8C9ABA',foot:'#8494B4',tail:0,fur:0};
/* ---------- 掛在樹枝上的樹懶 ---------- */
sp('slothHang',(I,pose,q)=>{const T=tone('#CDB693','#94795A'),PT=tone('#B89C76');
 const arm=(x)=>S(`M${x<50?39:61} 58Q${x<50?26:74} 44 ${x} 20`,g3(I,T.b,T.b,T.d),9.6)+S(`M${x<50?36:60} 54Q${x<50?25:73} 42 ${x-1.6} 24`,'#fff',1.4,.3)+[-3,0,3].map(i=>S(`M${x+i} 19q-.6 -6 1.4 -7.6`,'#FFF6E4',1.9)).join('');
 return P('M2 12C22 17.6 44 14.6 62 11C76 8.6 88 9.6 99 12.6L98.6 18C86 15 76 15 63 17.4C44 21 22 23 1.6 18Z',g3(I,'#C89262','#9A6A3C','#6A4220'))+S('M8 14.6C28 18.4 46 16 62 13','#E4BC8C',1,.6)+['M88 11C90 5 95 2.6 99 3C98.6 8 94 11.4 88 11Z','M14 17.6C10 23 11 28 14 31C18 28 18.4 22 14 17.6Z'].map(d=>P(d,g2(I,'#A6E08A','#4FA04E'))).join('')
  +J('lL',S('M42 82Q34 90 30 93.6',T.d,8.4)+paw(I,29.6,93,g2(I,PT.l,PT.b),PT.ln,-1,5))+J('lR',S('M58 82Q66 90 70 93.6',T.d,8.4)+paw(I,70.4,93,g2(I,PT.l,PT.b),PT.ln,1,5))+J('bd',P(TB,g5(I,T,.38,.2,.9))+cl(I,TB,P('M60 52C68 60 70.4 72 67 84L62 92H78V52Z',T.dd,op(.2)))+bib(I,'#EFE1C6',T)+hair([[32.6,72,.2,2.4,.8,4.6],[67.4,72,-.2,2.4,-.8,4.6]],T.ln,.9,.3))
  +J('aL',arm(27))+J('aR',arm(73))+J('hd',`<g transform="translate(16 ${n(40-40*.68)}) scale(.68)">${HEAD.sloth(I)}</g>`)});
/* ---------- 張開手飛的飛鼠 ---------- */
sp('fsFly',(I,pose)=>{const T=tone('#BF9068','#7C5434'),M=I.L([[0,'#E4BE96'],[.6,'#C99A6C'],[1,'#94663E']]),sk='M36 56C24 50 12 50 4 56.6C5 70 14 82 34 85.6Z';
 return J('sh',E(50,96,20,2.4,SHA,op(.12)))+J('tl',P('M44 84C42 92 44 97 50 98.6C56 97 58 92 56 84Z',g2(I,T.b,T.d))+S('M50 87V95','#FFF2E2',2,.5))+['',1].map(q=>{const e=P(sk,M)+S('M5.6 58.6C8 70 16 80 33 84','#FFF2E2',2.2,.7)+S('M34 60C26 57 17 57 10 60M33 68C27 68 20 69 15 72','#94663E',1,.35)+paw(I,5,56,g2(I,'#FFF2E2','#F0CFA8'),T.ln,-1,4.6)+paw(I,33,88,g2(I,'#B0845C','#7E5636'),T.ln,-1,4.8);return J(q?'aR':'aL',q?mir(e):e)}).join('')
  +J('bd',P(TB,g5(I,T,.38,.2,.9))+bib(I,'#FFF2E2',T))+J('hd',`<g transform="translate(16 ${n(33.4-40*.68)}) scale(.68)">${HEAD.flyingsquirrel(I)}</g>`)});
/* ---------- 雙手摸頭的小猴子 ---------- */
SP.monkeyUp=(p,q)=>body('monkey','up',Object.assign({hands:[[25,31],[75,31]],calm:1,outfit:''},q));
/* ---------- 騎腳踏車的小橘 ---------- */
sp('cat49bike',(I,pose)=>{const T=tone('#FBB163','#D8782A'),wh=x=>C(x,79,15.6,'none',' stroke="#3E4468" stroke-width="3.6"')+C(x,79,13.2,'none',' stroke="#C9D2EA" stroke-width="1"')+[0,30,60,90,120,150].map(a=>{const r=a*Math.PI/180;return `M${n(x-12.6*Math.cos(r))} ${n(79-12.6*Math.sin(r))}L${n(x+12.6*Math.cos(r))} ${n(79+12.6*Math.sin(r))}`}).join('').replace(/^/,'<path d="').concat('" stroke="#AEBBDC" stroke-width=".7" fill="none"/>')+C(x,79,2.8,I.R([[0,'#FFFFFF'],[1,'#8C98BC']]));
 const fr='#45C2AA';return J('sh',E(50,96.4,44,2.8,SHA,op(.17)))+J('tl',S('M31 47C22 48 15.6 42 15.6 33C15.6 27 20 24.6 23.4 27',g3(I,'#FFD9A6','#FBB163','#D8782A'),6)+S('M16.8 40L22 38M16 33L21.4 33M20 45L23.6 41.6','#DE7A2C',2,.8)+S('M28 46C21.6 46.4 17 41.6 16.8 34','#fff',1.2,.4))+wh(20)+wh(80)+S('M20 79L36 56L62 60L46 79ZM36 56L46 79M62 60L68 48M62 60L80 79M34 52L36 56',fr,4)+S('M21 77L36.6 55.4L61 59.4',mx(fr,'#FFFFFF',.55),1.1,.8)+C(46,79,5.4,'none',' stroke="#5A6090" stroke-width="2.4"')+S('M46 79L50 87M46.6 87H54','#5A6090',2.8)
  +P('M27 50.6C30 47.6 40 47.6 42.6 50.6C43 53.4 39 54.6 34.6 54.4C30 54.4 26.6 53.4 27 50.6Z',g2(I,'#7A6AA0','#463A68'))+P('M74 40H93L90.6 54H76.4Z',g2(I,'#F6D7A0','#CE9A54'))+S('M75.6 44.6H91.6M76.2 49.4H91M80 40.6L80.8 53.6M87 40.6L86.4 53.6','#A8743A',1,.55)+S('M66 46.6Q70 42 76 44','#5A6090',3)
  +J('lR',S('M41 50Q56 54 51 68L49 84',g3(I,T.b,T.b,T.d),8.6)+E(51.6,86.6,6.4,3.6,g2(I,'#FFF6E8','#EBC79A')))+J('bd',`<g transform="translate(9.6 0) rotate(8 38 40) scale(.72 .68) translate(-8 -20)">`+P(TB,g5(I,T,.38,.2,.9))+bib(I,'#FFF6E8',T)+S('M27 67Q33 66 37.4 69M27.4 75Q33 74.4 37 77M73 67Q67 66 62.6 69M72.6 75Q67 74.4 63 77','#DE7A2C',2.8,.7)+'</g>')+J('aR',S('M46 34Q58 42 69 43.4',g3(I,T.b,T.b,T.d),7)+C(70,43.6,4,g2(I,'#FFFFFF','#FBE3C4')))
  +J('hd',`<g transform="translate(${n(43-50*.56)} ${n(19-40*.56)}) scale(.56)">${HEAD.kitten(I)}${HAT.bike(I,'#4FC8B2')}</g>`)});
/* ---------- 媽媽（大人比例、低馬尾、圍裙） ---------- */
const SK=['#FFF1E7','#FFDFCB','#EDB596'],HC=['#B8845C','#7E5238','#4E3022'];
sp('mom29',(I,pose,q)=>{const F=I.R([[0,SK[0]],[.6,SK[1]],[1,SK[2]]],.42,.3,.8),H=I.L([[0,HC[0]],[.4,HC[1]],[1,HC[2]]]),armP=(d,h)=>S(d,SK[2],5.8)+S(d,I.L([[0,SK[1]],[1,mx(SK[1],SK[2],.35)]]),4.8)+C(h[0],h[1],3.2,F)+C(h[0]-.9,h[1]-.9,.9,'#fff',op(.6));
 let d=J('sh',E(50,95.8,18,2.8,SHA,op(.17)))+P('M58 22C70 25 73.6 36 71 46C69.4 52.6 64.6 57 59.4 58C62.6 51 63 44 60.6 37C58.6 31.6 56.4 28 55 25Z',H)+S('M62 28C66.6 33 68 40 66 47.6',HC[0],1.3,.7);
 d+=J('lL',P('M43.8 78H49.2L48.8 92H44.2Z',F)+P('M39.8 93.6C39.8 90.6 43 89.6 46 89.8C49.4 90 51 91.6 51 93.8C51 95.6 49 96 45.6 96C42 96 39.8 95.6 39.8 93.6Z',g2(I,'#FF9AB4','#DE5C82'))+E(43.6,91.8,2,.9,'#fff',op(.6)))+J('lR',P('M50.8 78H56.2L55.8 92H51.2Z',F)+P('M49 93.6C49 90.6 52.2 89.6 55.2 89.8C58.6 90 60.2 91.6 60.2 93.8C60.2 95.6 58.2 96 54.8 96C51.2 96 49 95.6 49 93.6Z',g2(I,'#FF9AB4','#DE5C82'))+E(52.8,91.8,2,.9,'#fff',op(.6)));
 const sk='M39 50C35.6 62 31.4 73 28.6 82.4C35 86 43 87.4 50 87.4C57 87.4 65 86 71.4 82.4C68.6 73 64.4 62 61 50Z';
 let b=P(sk,I.V([[0,'#FFC6D6'],[.5,'#FF9AB6'],[1,'#E0688E']],50,87))+cl(I,sk,S('M41 54C37.6 65 34.6 75 33 86M59 54C62.4 65 65.4 75 67 86M36 84Q38 72 41 62M64 84Q62 72 59 62','#C94C78',1.1,.35))+S('M29.6 81.6C36 85 43.4 86.2 50 86.2C56.6 86.2 64 85 70.4 81.6','#FFFFFF',1.4,.75);
 const top='M40 33.4C46 30.4 54 30.4 60 33.4C63.6 36 63.6 43 62.4 52H37.6C36.4 43 36.4 36 40 33.4Z';b+=P(top,I.V([[0,'#FFF6CC'],[.55,'#FFE08E'],[1,'#EFBE58']],31,52))+cl(I,top,P('M56 32C60 38 61 46 58 54H66V32Z','#C98A2A',op(.17)))+P('M45 32.4Q50 38.4 55 32.4L57.4 34.4Q50 42 42.6 34.4Z','#FFFFFF');
 b+=S('M43.6 41L41.6 33.4M56.4 41L58.4 33.4','#A8E0C0',2.1)+P('M43.4 40.4H56.6V51H43.4Z',g2(I,'#FFFFFF','#EAF7F0'))+P('M39 51.6H61C62.6 62 63.8 70 64.4 76.6C59 80 41 80 35.6 76.6C36.2 70 37.4 62 39 51.6Z',I.V([[0,'#FFFFFF'],[.6,'#F7FCF9'],[1,'#D3E9DE']],51,79))+S('M36.6 75.4C42 78.4 58 78.4 63.4 75.4','#8ED2AE',1.4,.9)+P('M37.2 49.6H62.8Q64 51.4 62.8 53.4H37.2Q36 51.4 37.2 49.6Z',g2(I,'#A8E0C0','#6CBE94'))+P('M44.6 59.4H55.4V65Q55.4 68.6 50 68.6Q44.6 68.6 44.6 65Z','#E2F5EA',' stroke="#A8DCC0" stroke-width=".8"')+P(heart(50,63.6,2.5),'#FF8FB0');
 b+=['',1].map(m=>{const e=P('M41.4 32.4C35.6 32 31.6 36 32 41C34 44 39.4 44 42.4 41.4Z',I.R([[0,'#FFFBE0'],[.6,'#FFE08E'],[1,'#EBB954']],.4,.3,.8))+S('M33.4 40.6Q37.4 42.6 41.8 40.6','#FFFFFF',1.1,.8);return m?mir(e):e}).join('');
 const L=pose==='hold'?armP('M36 42Q38 52 45 55.6',[45.6,55.8]):armP('M35.4 42Q33 50 34 57',[34,57.6]),R=pose==='wave'?armP('M64.4 41Q73 35 74 24',[74,23]):pose==='talk'?armP('M64.4 42Q72 46 72 37',[72,36]):pose==='hold'?armP('M64 42Q62 52 55 55.6',[54.4,55.8]):armP('M64.6 42Q67 50 66 57',[66,57.6]);
 d+=J('bd',b)+J('aL',L)+J('aR',R)+(pose==='wave'?waveM(77,22):'')+(pose==='hold'?P('M39.6 56.6C40 64.6 44.6 67.6 50 67.6C55.4 67.6 60 64.6 60.4 56.6Z',g3(I,'#FFD6E2','#FF9AB6','#E0688E'))+E(50,56.6,10.4,3,'#FFFFFF')+E(50,56.7,8.8,2.2,'#FFE6A8'):'');
 let h=P('M47 30H53V37Q50 39.4 47 37Z',mx(SK[1],SK[2],.55))+E(36.4,21.6,2.5,3,F)+E(63.6,21.6,2.5,3,F)+P('M50 5.6C59.6 5.6 64 12.4 64 20C64 28.6 58 34 50 34C42 34 36 28.6 36 20C36 12.4 40.4 5.6 50 5.6Z',F);
 h+=`<g transform="translate(${n(50-50*.46)} ${n(21.6-40*.46)}) scale(.46)">`+BL(I,30,54,7,4.6)+BL(I,70,54,7,4.6)+EYS(I,36.6,63.4,41.6,5,6.4,['#3A1E12','#7A4A2A','#E8A868'])+(XS.e?'':S('M31 37.4L27.6 35.4M69 37.4L72.4 35.4M31.6 35L29.4 32M68.4 35L70.6 32','#3A1E12',1.5))+S('M31 29.6Q36 26.6 41 28.6M69 29.6Q64 26.6 59 28.6','#8A5A3E',1.9,.9)+E(50,50,1.7,1.1,'#EFA58E')+(XS.m==='open'?Z.openMo(56,'#B8485E'):S('M43.6 56.6Q50 62.6 56.4 56.6','#B8485E',2.1))+'</g>';
 h+=P('M35.2 22.4C32.4 10 40 2 50.4 2C61.4 2 67.6 10 64.8 22.4C63.6 17 60.6 13.4 56 12.2C52.4 16.4 45.4 18 39.4 18C37.4 19 36 20.6 35.2 22.4Z',H)+S('M42 7C46.4 4.4 53 4.2 57.6 6.4M40 11C44.6 8.2 50 7.6 54 8.6','#D9A880',1.3,.55)+C(61.4,27,2.7,I.R([[0,'#FFC2D4'],[1,'#EE5F8E']]))+C(60.6,26.2,.8,'#fff',op(.8));
 return d+`<g class="g25head z5j z5j-hd nk33">${h}</g>`});
K.momHead=()=>`<svg viewBox="34 0 32 36" aria-hidden="true" class="b31mom">${SP.mom29('stand',{})}</svg>`;
/* ---------- 只有頭的圖（題目小圖、地圖圓圈）：臉的中心在 50,56、半徑約 30，跟原本一樣 ---------- */
const HK={bunny:[.98,62],bear:0,frog:[1.06,58],kitten:0,squirrel:[1,57],owl:[1.06,60],deer:[1,60],hedgehog:[.98,58],dog:0,pig:0,duck:0,mouse:[.94,60],lion:[.92,55],leopardcat:0,cow:[.98,56],dogshiba:0,dogcorgi:0,dogpoodle:[.94,58],dogdach:0,doghusky:0,dogfu:0,polarbear:0,blackbear:0,giraffe:[.86,58],sheep:[1,58],elephant:[.8,56],hen:[1,60],penguin:[1.04,58],pigeon:[1.04,58],monkey:[.98,56],sloth:[1.04,56]};
const HH={elephant:'elephantA'};
// 刺蝟頭後面的刺
const HB5={hedgehog:I=>{const Q=I.L([[0,'#B08A74'],[.5,'#8A6654'],[1,'#5E4238']]);let d='';const sp=(R,L,w,k,o)=>{for(let i=0;i<k;i++){const r=(-216+o+i*(252/(k-1)))*Math.PI/180,c=Math.cos(r),s=Math.sin(r),x=50+R*c,y=42+R*s;d+=`M${n(x-s*w)} ${n(y+c*w)}L${n(x+c*L)} ${n(y+s*L)}L${n(x+s*w)} ${n(y-c*w)}Z`}};sp(24,19,5.2,15,0);sp(24,14,5,14,9);return C(50,42,28,Q)+P(d,Q)+hair([[24,20,-2,-2,-5,-5],[36,12,-1.4,-3,-3,-6],[50,9.6,0,-3,0,-6.6],[64,12,1.4,-3,3,-6],[76,20,2,-2,5,-5],[18.6,34,-3,-1,-6,-1.6],[81.4,34,3,-1,6,-1.6]],'#D8BBA4',1.3,.7)}};
K.headIn=(k,q={})=>{const h=HH[k]||k;if(!HEAD[h]||!(k in HK))return '';const [s,y]=HK[k]||[1.06,57],I=Z.mk();XS.e=q.closed?'closed':q.happy?'happy':'';XS.m=q.open?'open':'';let t='';try{t=(HB5[k]?HB5[k](I):'')+HEAD[h](I)+(q.hat?q.hat(I):'')}finally{XS.e=XS.m=''}return `<g transform="translate(${n(50-50*s)} ${n(y-40*s)}) scale(${s})">${I.def()}${t}</g>`};
K.HK=HK;
})()}catch(e){console.log('cast5d',e)}
