// 2.6 地球儀國旗 38 面（GAME26）—— 2026-12-03 星光工作室 Starlight Studio（程式繪製，著作權與 IP 屬於星光工作室；國旗圖樣本身照各國官方規定）
// 比例（高:寬）照各國官方規定；國徽、紋章類（西班牙、墨西哥、埃及、肯亞、蒙古、阿根廷太陽臉、巴西星空）照官方圖樣簡化成小圖可辨識的樣子。
// node flags26.js → flags26.json（{icons:{code:svg}, names:{code:'國名 比例'}}）
const f=v=>Math.round(v*1000)/1000;
let P='';
const star=(cx,cy,R,n=5,k=.382,rot=0)=>{let d='';for(let i=0;i<2*n;i++){const a=-Math.PI/2+rot*Math.PI/180+i*Math.PI/n,r=i%2?R*k:R;d+=(i?'L':'M')+f(cx+r*Math.cos(a))+' '+f(cy+r*Math.sin(a))}return d+'Z'};
const S=(w,h,body,defs='')=>`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${defs?`<defs>${defs}</defs>`:''}${body}</svg>`;
const R=(x,y,w,h,c)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${c}"/>`;
const hb=(w,h,cs)=>cs.map((c,i)=>R(0,h*i/cs.length,w,h/cs.length+.01,c)).join('');// 橫條
const vb=(w,h,cs)=>cs.map((c,i)=>R(w*i/cs.length,0,w/cs.length+.01,h,c)).join('');// 直條
// 英國米字旗（60×30 座標），放進 (x,y,w,h)
const UJ=(x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 60 30" preserveAspectRatio="none"><clipPath id="${P}t"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><path d="M0,0v30h60v-30z" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#${P}t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>`;
const F={},N={},SRC={};
function add(k,name,ratio,src,fn){P='f6'+k+'_';F[k]=fn();N[k]=name+' '+ratio;SRC[k]=src}
const WP=t=>'https://zh.wikipedia.org/wiki/'+encodeURIComponent(t);

// 台灣（中華民國國旗國徽法第 4 條：3:2、青天佔全旗 1/4、白日半徑＝青天橫長 1/8、青圈寬＝白日直徑 1/15、12 道光芒頂角 30 度、正對上下左右）
add('tw','中華民國（台灣）','2:3','https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020020',()=>{const W=300,H=200,cw=150,ch=100,cx=75,cy=50,r=cw/8,b=r+2*r/15,d=2*b*Math.cos(Math.PI/12);let p='';
 for(let i=0;i<12;i++){const a=-Math.PI/2+i*Math.PI/6,a1=a-Math.PI/12,a2=a+Math.PI/12;p+=`M${f(cx+d*Math.cos(a))} ${f(cy+d*Math.sin(a))}L${f(cx+b*Math.cos(a1))} ${f(cy+b*Math.sin(a1))}L${f(cx+b*Math.cos(a2))} ${f(cy+b*Math.sin(a2))}Z`}
 return S(W,H,R(0,0,W,H,'#FE0000')+R(0,0,cw,ch,'#000095')+`<path d="${p}" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="${f(b)}" fill="#000095"/><circle cx="${cx}" cy="${cy}" r="${f(r)}" fill="#fff"/>`)});
add('jp','日本','2:3',WP('日本國旗'),()=>S(300,200,R(0,0,300,200,'#fff')+`<circle cx="150" cy="100" r="60" fill="#BC002D"/>`));
add('kr','韓國','2:3',WP('大韓民國國旗'),()=>S(72,48,R(0,0,72,48,'#fff')+`<g transform="translate(36 24)"><g transform="rotate(-56.3099325)"><g id="${P}b2"><path id="${P}b" d="M-6-25H6M-6-22H6M-6-19H6" stroke="#000" stroke-width="2"/><use href="#${P}b" y="44"/></g><path stroke="#fff" d="M0,17v10"/><circle fill="#CD2E3A" r="12"/><path fill="#0047A0" d="M0-12A6,6 0 0 0 0,0A6,6 0 0 1 0,12A12,12 0 0,1 0-12z"/></g><g transform="rotate(-123.6900675)"><use href="#${P}b2"/><path stroke="#fff" d="M0-23.5v3M0,17v3.5M0,23.5v3"/></g></g>`));
add('th','泰國','2:3',WP('泰國國旗'),()=>S(300,200,R(0,0,300,200,'#A51931')+R(0,200/6,300,400/6,'#F4F5F8')+R(0,400/6,300,400/6,'#2D2A4A')));
add('vn','越南','2:3',WP('越南國旗'),()=>S(300,200,R(0,0,300,200,'#DA251D')+`<path d="${star(150,100,60)}" fill="#FFFF00"/>`));
add('sg','新加坡','2:3',WP('新加坡國旗'),()=>{let s=R(0,0,300,200,'#fff')+R(0,0,300,100,'#EF3340')+`<circle cx="72" cy="50" r="33.5" fill="#fff"/><circle cx="88" cy="50" r="33" fill="#EF3340"/>`;
 for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;s+=`<path d="${star(f(101+16*Math.cos(a)),f(50+16*Math.sin(a)),6.2)}" fill="#fff"/>`}return S(300,200,s)});
add('my','馬來西亞','1:2',WP('馬來西亞國旗'),()=>{const W=280,H=140,h=H/14;let s='';for(let i=0;i<14;i++)s+=R(0,i*h,W,h+.01,i%2?'#fff':'#CC0001');s+=R(0,0,W/2,h*8,'#010066');
 s+=`<circle cx="50" cy="40" r="24" fill="#FFCC00"/><circle cx="57" cy="40" r="20.4" fill="#010066"/><path d="${star(97,40,22,14,.5)}" fill="#FFCC00"/>`;return S(W,H,s)});
add('id','印尼','2:3',WP('印度尼西亞國旗'),()=>S(300,200,hb(300,200,['#CE1126','#fff'])));
add('ph','菲律賓','1:2',WP('菲律賓國旗'),()=>{const W=400,H=200,tw=H*Math.sqrt(3)/2;let s=R(0,0,W,100,'#0038A8')+R(0,100,W,100,'#CE1126')+`<path d="M0 0L${f(tw)} 100L0 200Z" fill="#fff"/>`;
 const cx=f(tw*.36),cy=100;let ray='';for(let i=0;i<8;i++){const a=i*Math.PI/4;[-.2,0,.2].forEach(o=>{const aa=a+o,L=o?40:46;ray+=`<path d="M${f(cx+17*Math.cos(aa-.07))} ${f(cy+17*Math.sin(aa-.07))}L${f(cx+L*Math.cos(aa))} ${f(cy+L*Math.sin(aa))}L${f(cx+17*Math.cos(aa+.07))} ${f(cy+17*Math.sin(aa+.07))}Z"/>`})}
 s+=`<g fill="#FCD116">${ray}<circle cx="${cx}" cy="${cy}" r="19"/><path d="${star(17,19,12)}"/><path d="${star(17,181,12)}"/><path d="${star(f(tw-22),100,12,5,.382,90)}"/></g>`;return S(W,H,s)});
add('in','印度','2:3',WP('印度國旗'),()=>{let s=hb(300,200,['#FF9933','#fff','#138808']);const cx=150,cy=100,r=25;let sp='';for(let i=0;i<24;i++){const a=i*Math.PI/12;sp+=`M${cx} ${cy}L${f(cx+r*Math.cos(a))} ${f(cy+r*Math.sin(a))}`}
 s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#000080" stroke-width="2.6"/><path d="${sp}" stroke="#000080" stroke-width="1.1"/><circle cx="${cx}" cy="${cy}" r="4.4" fill="#000080"/>`;return S(300,200,s)});
add('gb','英國','1:2',WP('英國國旗'),()=>S(60,30,UJ(0,0,60,30)));
add('fr','法國','2:3',WP('法國國旗'),()=>S(300,200,vb(300,200,['#002654','#fff','#CE1126'])));
add('de','德國','3:5',WP('德國國旗'),()=>S(500,300,hb(500,300,['#000','#DD0000','#FFCE00'])));
add('it','義大利','2:3',WP('義大利國旗'),()=>S(300,200,vb(300,200,['#009246','#fff','#CE2B37'])));
add('es','西班牙','2:3',WP('西班牙國旗'),()=>{let s=R(0,0,300,200,'#AA151B')+R(0,50,300,100,'#F1BF00');const x=100,y=100;// 國徽：中心在離旗桿 1/2 旗高處、高約旗高 2/5（簡化）
 s+=`<g transform="translate(${x} ${y})"><rect x="-27" y="-26" width="6" height="44" rx="1" fill="#E8E8E8"/><rect x="21" y="-26" width="6" height="44" rx="1" fill="#E8E8E8"/><rect x="-29" y="-30" width="10" height="5" fill="#C8A02A"/><rect x="19" y="-30" width="10" height="5" fill="#C8A02A"/><rect x="-29" y="17" width="10" height="5" fill="#C8A02A"/><rect x="19" y="17" width="10" height="5" fill="#C8A02A"/>
 <path d="M-16 -26H16V8Q16 24 0 26Q-16 24 -16 8Z" fill="#AA151B"/><path d="M0 -26H16V0H0Z" fill="#fff"/><path d="M-16 0H0V8Q0 26 0 26Q-16 24 -16 8Z" fill="#F1BF00"/><path d="M0 0H16V8Q16 24 0 26Z" fill="#AA151B"/><path d="M-16 0H0V26Q-16 24 -16 8Z" fill="#F1BF00"/>${[-12,-8,-4].map(x=>`<rect x="${x}" y="3" width="2" height="16" fill="#AA151B"/>`).join('')}<rect x="-11" y="-20" width="7" height="9" fill="#F1BF00"/><path d="M5 -20h6v9h-6z" fill="#7A3A8A" opacity=".8"/><ellipse cx="0" cy="22" rx="3" ry="2.4" fill="#5AA05A"/><ellipse cx="0" cy="-4" rx="4" ry="3.4" fill="#0039A6"/>
 <path d="M-18 -30Q-16 -44 0 -46Q16 -44 18 -30Z" fill="#C8A02A"/><rect x="-18" y="-31" width="36" height="4" fill="#AA151B"/><circle cx="0" cy="-49" r="2.4" fill="#C8A02A"/></g>`;return S(300,200,s)});
add('nl','荷蘭','2:3',WP('荷蘭國旗'),()=>S(300,200,hb(300,200,['#AE1C28','#fff','#21468B'])));
add('ch','瑞士','1:1',WP('瑞士國旗'),()=>S(32,32,R(0,0,32,32,'#DA291C')+R(13,6,6,20,'#fff')+R(6,13,20,6,'#fff')));
add('gr','希臘','2:3',WP('希臘國旗'),()=>{const H=270,W=405,h=H/9;let s='';for(let i=0;i<9;i++)s+=R(0,i*h,W,h+.01,i%2?'#fff':'#0D5EAF');s+=R(0,0,5*h,5*h,'#0D5EAF')+R(2*h,0,h,5*h,'#fff')+R(0,2*h,5*h,h,'#fff');return S(W,H,s)});
add('is','冰島','18:25',WP('冰島國旗'),()=>S(25,18,R(0,0,25,18,'#02529C')+R(7,0,4,18,'#fff')+R(0,7,25,4,'#fff')+R(8,0,2,18,'#DC1E35')+R(0,8,25,2,'#DC1E35')));
add('us','美國','10:19',WP('美國國旗'),()=>{const H=1000,W=1900,h=H/13;let s='';for(let i=0;i<13;i++)s+=R(0,i*h,W,h+.5,i%2?'#fff':'#B22234');s+=R(0,0,760,7*h,'#3C3B6E');let st='';
 for(let r=0;r<9;r++)for(let c=0;c<11;c++){if((r+c)%2)continue;st+=star(63*(c+1),54*(r+1),30.8)}s+=`<path d="${st}" fill="#fff"/>`;return S(W,H,s)});
add('ca','加拿大','1:2',WP('加拿大國旗'),()=>S(9600,4800,R(0,0,9600,4800,'#D52B1E')+R(2400,0,4800,4800,'#fff')+`<path fill="#D52B1E" d="M4890 4430l-45-863a95 95 0 0 1 111-98l859 151-116-320a65 65 0 0 1 20-73l941-762-212-99a65 65 0 0 1-34-79l186-572-542 115a65 65 0 0 1-73-38l-105-247-423 454a65 65 0 0 1-111-57l204-1052-327 189a65 65 0 0 1-91-27l-332-652-332 652a65 65 0 0 1-91 27l-327-189 204 1052a65 65 0 0 1-111 57l-423-454-105 247a65 65 0 0 1-73 38l-542-115 186 572a65 65 0 0 1-34 79l-212 99 941 762a65 65 0 0 1 20 73l-116 320 859-151a95 95 0 0 1 111 98l-45 863z"/>`));
add('mx','墨西哥','4:7',WP('墨西哥國旗'),()=>{const W=350,H=200;let s=vb(W,H,['#006847','#fff','#CE1126']);const x=175,y=100;// 國徽（簡化）：仙人掌上的老鷹、蛇、橡樹和月桂葉圈
 s+=`<g transform="translate(${x} ${y})"><path d="M-30 14Q-34 -4 -26 -20" stroke="#4A8A3A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 14Q34 -4 26 -20" stroke="#4A8A3A" stroke-width="4" fill="none" stroke-linecap="round"/>${[-26,-30,-31,-28].map((xx,i)=>`<ellipse cx="${xx}" cy="${-14+i*8}" rx="4" ry="2.2" fill="#6AAA4A" transform="rotate(-50 ${xx} ${-14+i*8})"/><ellipse cx="${-xx}" cy="${-14+i*8}" rx="4" ry="2.2" fill="#6AAA4A" transform="rotate(50 ${-xx} ${-14+i*8})"/>`).join('')}
 <path d="M-26 20Q0 28 26 20" stroke="#0A6EB4" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-14 22Q0 18 14 22" stroke="#4A8A3A" stroke-width="3" fill="none"/>
 <ellipse cx="0" cy="12" rx="5" ry="9" fill="#5AA046"/><ellipse cx="-8" cy="6" rx="4" ry="6" fill="#5AA046"/><ellipse cx="8" cy="8" rx="4" ry="6" fill="#5AA046"/><circle cx="-8" cy="1" r="1.4" fill="#CE1126"/><circle cx="8" cy="3" r="1.4" fill="#CE1126"/>
 <path d="M-4 4Q-14 -2 -18 -16Q-12 -12 -6 -14Q-10 -22 -2 -26Q6 -24 4 -14Q10 -10 8 0Q4 6 -4 4Z" fill="#8A5A2A"/><path d="M-6 -14Q-18 -20 -22 -30Q-12 -28 -4 -20Z" fill="#6A4220"/><circle cx="1" cy="-22" r="5" fill="#8A5A2A"/><path d="M5 -22L10 -20L5 -19Z" fill="#E8B02A"/><path d="M2 -16Q10 -18 12 -12Q8 -8 14 -6" stroke="#4A8A3A" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;return S(W,H,s)});
add('br','巴西','7:10',WP('巴西國旗'),()=>{const W=20,H=14;let s=R(0,0,W,H,'#009C3B')+`<path d="M1.7 7L10 1.7L18.3 7L10 12.3Z" fill="#FFDF00"/><circle cx="10" cy="7" r="3.5" fill="#002776"/><clipPath id="${P}c"><circle cx="10" cy="7" r="3.5"/></clipPath><path d="M6.5 7.2Q10 5.6 13.4 8.3" stroke="#fff" stroke-width=".52" fill="none" clip-path="url(#${P}c)"/>`;
 const st=[[8,8.6,.16],[9.2,9.2,.14],[10.4,9.6,.16],[11.6,9.2,.12],[12.3,8.5,.14],[8.6,9.8,.12],[9.8,10.2,.12],[11,10.1,.11],[10,8.9,.1],[7.4,7.9,.12],[11.3,8.6,.1],[12.9,7.8,.12],[8.9,7.8,.09],[10.6,7.8,.1],[11.9,7.4,.09],[7.6,9.3,.1],[10.4,10.4,.09],[9.1,10.5,.08],[12.6,9.2,.1],[11,9.6,.08],[8.4,8.1,.08],[9.6,8.3,.08],[10.9,8.9,.07],[12,8,.07],[7.9,8.7,.07],[11.9,9.9,.07],[10,6.1,.14]];
 s+=`<g fill="#fff">${st.map(([x,y,r])=>`<path d="${star(x,y,r)}"/>`).join('')}</g>`;return S(W,H,s)});
add('ar2','阿根廷','9:14',WP('阿根廷國旗'),()=>{const W=280,H=180;let s=hb(W,H,['#74ACDF','#fff','#74ACDF']);const cx=140,cy=90;let ray='';
 for(let i=0;i<32;i++){const a=i*Math.PI/16;if(i%2===0)ray+=`<path d="M${f(cx+9*Math.cos(a-.12))} ${f(cy+9*Math.sin(a-.12))}L${f(cx+25*Math.cos(a))} ${f(cy+25*Math.sin(a))}L${f(cx+9*Math.cos(a+.12))} ${f(cy+9*Math.sin(a+.12))}Z"/>`;
  else{const p=[];for(let t=0;t<=6;t++){const rr=9+t*2.6,w=Math.sin(t*1.3)*.09;p.push([cx+rr*Math.cos(a+w),cy+rr*Math.sin(a+w)])}ray+=`<path d="M${p.map(q=>f(q[0])+' '+f(q[1])).join('L')}" stroke="#F6B40E" stroke-width="2" fill="none"/>`}}
 s+=`<g fill="#F6B40E">${ray}<circle cx="${cx}" cy="${cy}" r="10.4"/></g><g fill="#843511"><circle cx="${cx-3.4}" cy="${cy-1.6}" r="1.1"/><circle cx="${cx+3.4}" cy="${cy-1.6}" r="1.1"/><path d="M${cx-3} ${cy+4}Q${cx} ${cy+6} ${cx+3} ${cy+4}" stroke="#843511" stroke-width=".9" fill="none"/><path d="M${cx} ${cy-1}V${cy+2}" stroke="#843511" stroke-width=".8"/></g>`;return S(W,H,s)});
add('pe','秘魯','2:3',WP('秘魯國旗'),()=>S(300,200,vb(300,200,['#D91023','#fff','#D91023'])));
add('eg','埃及','2:3',WP('埃及國旗'),()=>{let s=hb(300,200,['#CE1126','#fff','#000']);// 薩拉丁之鷹（簡化）
 s+=`<g transform="translate(150 100) scale(1.45)" fill="#C09300"><path d="M-6 -20Q0 -26 6 -20L4 -16H-4Z"/><circle cx="0" cy="-22" r="3.6"/><path d="M-4 -16H4L8 10H-8Z"/><path d="M-4 -14Q-20 -12 -24 6Q-18 2 -10 4Q-8 -6 -4 -8Z"/><path d="M4 -14Q20 -12 24 6Q18 2 10 4Q8 -6 4 -8Z"/><path d="M-10 12H10L8 18H-8Z"/><path d="M-3 -10H3V6H-3Z" fill="#fff"/><path d="M-3 -2H3" stroke="#C09300" stroke-width="1"/></g>`;return S(300,200,s)});
add('ke','肯亞','2:3',WP('肯亞國旗'),()=>{const W=300,H=200,u=H/18;let s=R(0,0,W,6*u,'#000')+R(0,6*u,W,u,'#fff')+R(0,7*u,W,4*u,'#BB0000')+R(0,11*u,W,u,'#fff')+R(0,12*u,W,6*u+.1,'#006600');
 s+=`<g transform="translate(150 100)"><path d="M-12 -46L-10 -40L12 46L10 46L-11.6 -39Z" fill="#fff"/><path d="M12 -46L10 -40L-12 46L-10 46L11.6 -39Z" fill="#fff"/><path d="M-12 -46l-3 8 4 2zM12 -46l3 8-4 2z" fill="#fff"/>
 <path d="M0 -38Q22 -20 22 0Q22 20 0 38Q-22 20 -22 0Q-22 -20 0 -38Z" fill="#BB0000"/><path d="M0 -38Q-22 -20 -22 0Q-22 20 0 38Q-12 20 -12 0Q-12 -20 0 -38Z" fill="#000"/><path d="M0 -38Q22 -20 22 0Q22 20 0 38Q12 20 12 0Q12 -20 0 -38Z" fill="#000"/>
 <path d="M-2 -30H2V-8H-2ZM-2 8H2V30H-2Z" fill="#fff"/><ellipse cx="0" cy="0" rx="3.6" ry="7" fill="#fff"/><path d="M-12 -2H-8V2H-12ZM8 -2H12V2H8Z" fill="#BB0000"/></g>`;return S(W,H,s)});
add('za','南非','2:3',WP('南非國旗'),()=>S(900,600,R(0,0,900,300,'#E03C31')+R(0,300,900,300,'#001489')+`<clipPath id="${P}c"><rect width="900" height="600"/></clipPath><g clip-path="url(#${P}c)"><path d="M0 0L450 300L0 600M450 300H900" stroke="#fff" stroke-width="200" fill="none"/><path d="M0 0L450 300L0 600Z" fill="#FFB81C"/><path d="M0 0L450 300L0 600M450 300H900" stroke="#007749" stroke-width="120" fill="none"/><path d="M0 120.2L269.7 300L0 479.8Z" fill="#000"/></g>`));
add('ma','摩洛哥','2:3',WP('摩洛哥國旗'),()=>S(90,60,R(0,0,90,60,'#C1272D')+`<path d="M45 17.308l-8.137 25.05 21.31-15.48H31.827l21.31 15.48z" fill="none" stroke="#006233" stroke-width="1.426"/>`));
const crux=(pts)=>pts.map(([x,y,r,n])=>`<path d="${star(x,y,r,n,n===7?.4304:.4)}" fill="#fff"/>`).join('');
add('au','澳洲','1:2',WP('澳大利亞國旗'),()=>S(10080,5040,R(0,0,10080,5040,'#012169')+UJ(0,0,5040,2520)+crux([[2520,3780,1080,7],[7560,4200,630,7],[6300,2205,630,7],[7560,840,630,7],[8711,1869,630,7],[8048,2730,315,5]])));
add('nz','紐西蘭','1:2',WP('紐西蘭國旗'),()=>{const st=[[900,120,36],[780,265,36],[1010,235,30],[900,480,40]];return S(1200,600,R(0,0,1200,600,'#012169')+UJ(0,0,600,300)+st.map(([x,y,r])=>`<path d="${star(x,y,r+7)}" fill="#fff"/><path d="${star(x,y,r)}" fill="#C8102E"/>`).join(''))});
add('cn','中國','2:3',WP('中華人民共和國國旗'),()=>{let s=R(0,0,30,20,'#EE1C25')+`<path d="${star(5,5,3)}" fill="#FFFF00"/>`;[[10,2],[12,4],[12,7],[10,9]].forEach(([x,y])=>{const a=Math.atan2(5-y,5-x)*180/Math.PI+90;s+=`<path d="${star(x,y,1,5,.382,a)}" fill="#FFFF00"/>`});return S(30,20,s)});
add('ru','俄羅斯','2:3',WP('俄羅斯國旗'),()=>S(300,200,hb(300,200,['#fff','#0039A6','#D52B1E'])));
add('fi','芬蘭','11:18',WP('芬蘭國旗'),()=>S(18,11,R(0,0,18,11,'#fff')+R(5,0,3,11,'#002F6C')+R(0,4,18,3,'#002F6C')));
add('tr','土耳其','2:3',WP('土耳其國旗'),()=>S(1200,800,R(0,0,1200,800,'#E30A17')+`<circle cx="425" cy="400" r="200" fill="#fff"/><circle cx="475" cy="400" r="160" fill="#E30A17"/><path d="${star(683.333,400,100,5,.382,-90)}" fill="#fff"/>`));
add('ae','阿聯酋','1:2',WP('阿拉伯聯合大公國國旗'),()=>S(400,200,hb(400,200,['#00732F','#fff','#000'])+R(0,0,100,200,'#FF0000')));
add('tz','坦尚尼亞','2:3',WP('坦尚尼亞國旗'),()=>S(72,48,`<clipPath id="${P}c"><path d="M0,0h72v48H0z"/></clipPath><path d="M0,48V0h72z" fill="#1EB53A"/><path d="M0,48h72V0z" fill="#00A3DD"/><g clip-path="url(#${P}c)"><path d="M0,48 72,0" stroke="#FCD116" stroke-width="19"/><path d="M0,48 72,0" stroke="#000" stroke-width="13"/></g>`));
add('mn','蒙古','1:2',WP('蒙古國國旗'),()=>{let s=vb(300,150,['#DA2032','#0066B3','#DA2032']);// 索永布（簡化）：火焰、太陽、月亮、三角、橫條、陰陽魚、兩根柱子
 s+=`<g transform="translate(50 0)" fill="#FFD900"><path d="M0 14Q-5 20 -3 26Q-6 22 -8 26Q-6 30 0 30Q6 30 8 26Q6 22 3 26Q5 20 0 14Z"/><circle cx="0" cy="37" r="5"/><path d="M-8 44Q0 52 8 44Q8 50 0 52Q-8 50 -8 44Z"/><path d="M-8 56H8L0 61Z"/><rect x="-8" y="63" width="16" height="3"/><circle cx="0" cy="81" r="9"/><rect x="-8" y="96" width="16" height="3"/><path d="M-8 101H8L0 106Z" transform="rotate(180 0 103.5)"/><rect x="-16" y="56" width="5" height="50"/><rect x="11" y="56" width="5" height="50"/></g><g transform="translate(50 81)"><path d="M0 -9A4.5 4.5 0 0 1 0 0A4.5 4.5 0 0 0 0 9A9 9 0 0 1 0 -9Z" fill="#DA2032"/><circle cx="0" cy="-4.5" r="1.4" fill="#FFD900"/><circle cx="0" cy="4.5" r="1.4" fill="#DA2032"/></g>`;return S(300,150,s)});
const out={icons:F,names:N,src:SRC};
require('fs').writeFileSync(__dirname+'/flags26.json',JSON.stringify(out));
console.log(Object.keys(F).length,'flags');
