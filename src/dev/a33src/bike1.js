/* ---------- 1. 畫圖（小工具借 n33a_story.js 的 ST33.K，進遊戲時才拿） ---------- */
let n1,uid,lg,rg,glow,D,E,C,R,P,L,T,SHD,HI,EYE,BL,SM,STARD,TWK,HEART,CLD,FLOW,NOTE,FF,DK,INN;
const kit=()=>{const K=window.ST33&&ST33.K;if(!K)return false;({n1,uid,lg,rg,glow,D,E,C,R,P,L,T,SHD,HI,EYE,BL,SM,STARD,TWK,HEART,CLD,FLOW,NOTE,FF,DK,INN}=K);return true};
/* 裝扮：車子顏色、籃子、鈴鐺、裝飾、輪子（每樣 6～5 種，一眼看得出不一樣） */
const COL=[['粉紅色','#FFA6CC','#F0609C'],['天空藍','#9AD8FF','#3E9EEA'],['薄荷綠','#92EBCB','#2FB892'],['檸檬黃','#FFE98A','#FFB92E'],['葡萄紫','#CDB6FF','#8E68E6'],['彩虹','#FF9AB8','#7FB8FF']];
const BSK=['藤籃','花花籃','星星籃','小熊籃','西瓜籃'];
const BEL=['叮鈴鈴','小鳥','小鴨','小貓','小火車'];
const DEC=['大風車','彩帶','氣球','小旗子','小翅膀'];
const WHL=['彩珠輪','星星輪','花朵輪','西瓜輪','彩虹輪'];
// 輪子（原點＝輪軸，半徑 28）
const wheel=k=>{const u=uid('w');let s=C(0,0,28,'#6B5C92')+C(0,0,23.500,'#F4FAFF');
 if(k===1)s+=C(0,0,23.500,'#FFF3C4')+P(STARD(0,0,21,10.500),'#FFC22E')+P(STARD(0,0,13,6.500),'#FFE48A');
 else if(k===2)s+=C(0,0,23.500,'#E8F8E4')+[0,60,120,180,240,300].map((a,i)=>`<ellipse cx="0" cy="-12.500" rx="7.400" ry="9.600" fill="${i%2?'#FF8FB8':'#FFB4D2'}" transform="rotate(${a})"/>`).join('')+C(0,0,7.400,'#FFD24D');
 else if(k===3)s+=C(0,0,23.500,'#5CC46A')+C(0,0,20.500,'#F4FFE8')+C(0,0,18,'#FF6A78')+[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="0" cy="-12" rx="1.600" ry="2.600" fill="#4A2A3A" transform="rotate(${a})"/>`).join('')+P('M0 0 L18 0 A18 18 0 0 1 9 15.600Z','#FF8A94');
 else if(k===4)s+=['#FF8A94','#FFB35A','#FFE06A','#8FDc8A','#7FC4FF','#B79CF8'].map((c,i)=>C(0,0,23.500-i*3.300,c)).join('')+L('M0 -23 V23 M-23 0 H23','#FFFFFF',1.800,'opacity=".7"');
 else s+=L('M0 -23 V23 M-23 0 H23 M-16.300 -16.300 L16.300 16.300 M-16.300 16.300 L16.300 -16.300','#C2D0EA',1.700)+[['#FF7FB0',0],['#FFC93C',72],['#5FCBA6',144],['#6CB8F8',216],['#B08CF6',288]].map(([c,a])=>`<circle cx="0" cy="-15" r="4.200" fill="${c}" transform="rotate(${a})"/><circle cx="-1.200" cy="-16.400" r="1.200" fill="#FFFFFF" opacity=".8" transform="rotate(${a})"/>`).join('');
 return s+C(0,0,4.600,'#FFFFFF')+C(0,0,2.800,'#FF8FB8')+`<path d="M-18.500 -17 A25.500 25.500 0 0 1 -4 -25" fill="none" stroke="#FFFFFF" stroke-width="2.400" stroke-linecap="round" opacity=".35"/>`};
// 籃子（原點＝籃子底邊中間，寬 38、高 26）
const basket=(k,fill)=>{const u=uid('b');const rim=(c,h)=>R(-21,-28,42,6.400,3.200,c)+R(-19,-27,38,2,1,h,'opacity=".7"');let b='';
 const body='M-19 -24 H19 L15 0 Q0 3.500 -15 0Z';
 if(k===1)b=D(lg(u,'#FFFFFF','#EAE4FF'))+P(body,`url(#${u})`)+FLOW(-9,-12,.62,'#FF8FB8')+FLOW(6,-7,.62,'#8FC8FF')+FLOW(9,-17,.5,'#FFC24D','#FFFFFF')+rim('#FF9FC4','#FFE0EC');
 else if(k===2)b=D(lg(u,'#8E9CF8','#5A66D8'))+P(body,`url(#${u})`)+P(STARD(-8,-13,6),'#FFE27A')+P(STARD(8,-9,5),'#FFF3B8')+C(2,-18,1.400,'#FFFFFF')+C(-2,-4,1.200,'#FFFFFF')+rim('#FFD24D','#FFF3B8');
 else if(k===3)b=C(-15,-29,7,'#B98458')+C(15,-29,7,'#B98458')+C(-15,-29,3.600,'#F2C6A0')+C(15,-29,3.600,'#F2C6A0')+D(lg(u,'#D8A676','#B07C50'))+P('M-20 -26 H20 L16 0 Q0 4 -16 0Z',`url(#${u})`)+E(0,-8,9,6.400,'#F8E2C8')+C(-8,-16,2.200,'#3A2A5C')+C(8,-16,2.200,'#3A2A5C')+C(-7.300,-16.800,.8,'#FFF')+C(8.700,-16.800,.8,'#FFF')+E(0,-10.500,2.800,2,'#5A3A3A')+L('M-3 -6.500 Q0 -4 3 -6.500','#5A3A3A',1.300)+BL(-12.500,-10,2.800)+BL(12.500,-10,2.800);
 else if(k===4)b=D(lg(u,'#FF8088','#F0505E'))+P('M-21 -25 H21 Q19 2 0 3 Q-19 2 -21 -25Z','#4FB85E')+P('M-19 -25 H19 Q17 -1.500 0 -.5 Q-17 -1.500 -19 -25Z','#F0FFE0')+P('M-17 -25 H17 Q15 -4.500 0 -3.500 Q-15 -4.500 -17 -25Z',`url(#${u})`)+[[-9,-17],[0,-12],[9,-17],[-5,-8],[5,-8]].map(([x,y])=>E(x,y,1.300,2.200,'#4A2A3A')).join('')+R(-22,-28,44,5,2.500,'#6FD07A');
 else b=D(lg(u,'#F0C68E','#CF9552'))+P(body,`url(#${u})`)+L('M-17.500 -17 H17.500 M-16.500 -10 H16.500 M-15.500 -4 H15.500 M-11 -23 L-9 0 M-3.500 -23 L-3 1 M3.500 -23 L3 1 M11 -23 L9 0','#B07A3E',1.600,'opacity=".6"')+rim('#E0A866','#FFE4BE');
 return `<g class="rdin">${fill||''}</g>`+b};
// 鈴鐺（原點＝底邊中間，大約 20×20）
const bell=k=>{const u=uid('l');
 if(k===1)return D(lg(u,'#8AD4FF','#4A9EE8'))+P('M-9 -4 Q-16 -7 -17 -12 Q-10 -12 -6 -9Z','#4A9EE8')+C(0,-9,9.500,`url(#${u})`)+E(1,-5,5.600,4.600,'#EAF7FF')+C(4,-11,2,'#2E2350')+C(4.700,-11.800,.7,'#FFF')+P('M9 -9.500 L15 -7.500 L9 -5.500Z','#FFB12E')+BL(1.500,-7,2)+L('M0 -18 Q2 -22 5 -21','#4A9EE8',2);
 if(k===2)return D(lg(u,'#FFF0A0','#FFC93C'))+C(0,-9.500,10,`url(#${u})`)+E(8,-7,5,2.800,'#FF9A3C')+C(3,-12,2,'#2E2350')+C(3.700,-12.800,.7,'#FFF')+BL(-1,-7,2.400)+L('M-1 -19 Q1 -23 4 -21','#FFC93C',2.400);
 if(k===3)return D(lg(u,'#FFC98A','#F29A44'))+P('M-10 -13 L-9.500 -23 L-2 -17Z M10 -13 L9.500 -23 L2 -17Z','#F29A44')+E(0,-9.500,11,9.500,`url(#${u})`)+C(-4,-10,1.900,'#2E2350')+C(4,-10,1.900,'#2E2350')+C(-3.400,-10.700,.7,'#FFF')+C(4.600,-10.700,.7,'#FFF')+P('M-1.500 -6.500 H1.500 L0 -5Z','#FF7F98')+L('M-8 -6 H-13 M8 -6 H13','#D8823A',1.200)+BL(-7,-6,2)+BL(7,-6,2);
 if(k===4)return D(lg(u,'#FF8A84','#E04E54'))+R(-12,-13,17,11,3,`url(#${u})`)+R(2,-19,10,17,3,'#4A7AE0')+R(4.500,-16,5,5,1.500,'#DFF4FF')+R(-10,-19,5,7,1.500,'#FFC93C')+C(-8,-1.500,3.400,'#5A4A7A')+C(0,-1.500,3.400,'#5A4A7A')+C(8,-1.500,3.400,'#5A4A7A')+C(-7.500,-23,3,'#FFFFFF','opacity=".9"')+C(-3,-26,2,'#FFFFFF','opacity=".7"');
 return D(rg(u,'#FFF6C0','#F2A81E'))+P('M-11 -3 Q-11 -20 0 -20 Q11 -20 11 -3Z',`url(#${u})`)+R(-13,-5,26,5,2.500,'#FFD65A')+C(0,-21,2.600,'#F2A81E')+P(STARD(0,-11,5),'#FFFFFF','opacity=".85"')+HI(-5,-14,2.200,4,.7,20)};
const PIN=(r,cs)=>{let s='';for(let i=0;i<6;i++){const a=i*60;s+=`<g transform="rotate(${a})"><path d="M0 0 Q${n1(-r*.1)} ${n1(-r*.7)} ${n1(r*.34)} ${n1(-r)} Q${n1(r*.62)} ${n1(-r*.52)} 0 0Z" fill="${cs[i%cs.length]}"/><path d="M0 0 Q${n1(r*.1)} ${n1(-r*.55)} ${n1(r*.34)} ${n1(-r)}" fill="none" stroke="#FFFFFF" stroke-width="1.200" opacity=".55"/></g>`}return s+C(0,0,r*.17,'#FFF3B0')+C(0,0,r*.09,'#FF8FB8')};
const PCS=['#FF8FB8','#FFC24D','#6FD3A8','#7FB8FF','#B99CFF','#FF9A7A'];
// 後面的裝飾（腳踏車座標：地上 y＝0、面向右邊）
const deco=k=>{if(k===0)return L('M-46 -56 L-62 -112','#C9A26A',3.600)+`<g transform="translate(-62 -114)"><g class="rdspin">${PIN(25,PCS)}</g></g>`;
 if(k===1)return `<g class="rdrib">${['#FF7FB0','#FFC93C','#5FCBA6','#6CB8F8','#B08CF6'].map((c,i)=>`<path class="rdr" data-i="${i}" d="M-46 ${-64+i*3} C-66 ${-78+i*9} -84 ${-50+i*8} -108 ${-76+i*13}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`+C(-45,-58,5.500,'#FFFFFF')+C(-45,-58,3,'#FF8FB8');
 if(k===2){const b=(x,y,r,a,c)=>{const u=uid('o');return L(`M-46 -54 Q${n1((x-46)/2-4)} ${n1((y-54)/2+10)} ${x} ${n1(y+r)}`,'#FFFFFF',1.600)+D(rg(u,a,c))+E(x,y,r,r*1.160,`url(#${u})`)+P(`M${x-3} ${n1(y+r*1.160+3)} H${x+3} L${x} ${n1(y+r*1.160-1)}Z`,c)+HI(x-r*.35,y-r*.45,r*.2,r*.34,.75,20)};return `<g class="rdbal">${b(-84,-118,17,'#FFC4DC','#FF6FA6')+b(-54,-134,18,'#FFF0B0','#FFB92E')+b(-96,-86,15,'#C8E8FF','#4FA4F0')}</g>`}
 if(k===3)return L('M-46 -56 L-54 -140','#C9A26A',3.600)+C(-54,-141,4,'#FFD24D')+`<g class="rdflag"><path d="M-54 -138 Q-76 -148 -90 -134 Q-100 -126 -112 -130 L-108 -108 Q-96 -104 -86 -112 Q-72 -122 -56 -112Z" fill="#FF7F9E"/><path d="M-55 -128 Q-76 -138 -90 -124 Q-100 -116 -110 -120" fill="none" stroke="#FFE27A" stroke-width="5"/>${P(STARD(-80,-122,8.500),'#FFFFFF')}</g>`;
 return ['','r'].map((q,i)=>`<g class="rdwing${i?' b':''}"><path d="M-40 -62 C-60 -${i?112:128} -104 -${i?104:124} -110 -${i?84:96} C-112 -${i?74:82} -98 -${i?74:80} -98 -${i?74:80} C-106 -66 -92 -58 -88 -60 C-92 -48 -66 -42 -40 -56Z" fill="${i?'#E4DCFF':'#FFFFFF'}"/><path d="M-50 -66 C-66 -92 -86 -98 -100 -92 M-50 -62 C-68 -76 -80 -80 -90 -76" fill="none" stroke="${i?'#C4B4F8':'#FFC4DC'}" stroke-width="3" stroke-linecap="round"/></g>`).reverse().join('')};
/* 腳踏車的車架（輪子、籃子另外放）：后輪 (-46,-28)、前輪 (50,-28)、踏板中心 (0,-28)、座墊 (-14,-68)、把手 (32,-84) */
const frame=c=>{const u=uid('f');const [,a,b]=COL[c]||COL[0];const g=c===5?`<linearGradient id="${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF7F98"/><stop offset=".22" stop-color="#FFB04A"/><stop offset=".42" stop-color="#FFDC4A"/><stop offset=".6" stop-color="#6FD38A"/><stop offset=".8" stop-color="#5FB0FF"/><stop offset="1" stop-color="#A98CF8"/></linearGradient>`:`<linearGradient id="${u}" gradientUnits="userSpaceOnUse" x1="0" y1="-80" x2="0" y2="-20"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;const G=c===5?g.replace('x1="0" y1="0" x2="1" y2="0"','gradientUnits="userSpaceOnUse" x1="-50" y1="0" x2="52" y2="0"'):g;
 return D(G)+L('M-46 -28 L-14 -56 M-46 -28 H0','#FFFFFF',9)+L('M-46 -28 L-14 -56 M-46 -28 H0',`url(#${u})`,6.500)+L('M34 -76 Q38 -52 50 -28',`url(#${u})`,7.500)+L('M-16 -60 L0 -28 L32 -66 M-14 -56 Q8 -44 32 -66',`url(#${u})`,8.500)+L('M-15 -60 L-1 -31 M3 -32 L30 -64','#FFFFFF',2,'opacity=".5"')
  +L('M31 -70 L33 -86','#B8C4DC',5)+L('M33 -86 Q28 -90 20 -87','#B8C4DC',4.600)+L('M24 -88 L17 -86',b,7)
  +P('M-28 -72 Q-16 -76 -2 -70 Q0 -66 -6 -65 H-22 Q-30 -66 -28 -72Z','#7A5A9A')+HI(-18,-70.500,7,1.400,.4,2)+L('M-15 -64 V-58','#B8C4DC',4)
  +L('M-60 -46 Q-46 -62 -30 -52',b,5)+L('M36 -52 Q52 -62 66 -44',b,5)+R(-58,-58,26,5,2.500,'#C9D2E6')+L('M-54 -54 L-46 -30','#C9D2E6',2.600)};
const crank=()=>C(0,-28,8,'#FFFFFF')+C(0,-28,6.500,'#FFC93C')+C(0,-28,2.600,'#FFFFFF');
// 安全帽（蓋在頭上；頭的中心 60,50、半徑 23.5）
const helmet=c=>{const u=uid('h');const [,a,b]=COL[c]||COL[0];const st=c===5?`<linearGradient id="${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF8FA8"/><stop offset=".33" stop-color="#FFCB5A"/><stop offset=".66" stop-color="#7FD8A0"/><stop offset="1" stop-color="#7FB8FF"/></linearGradient>`:lg(u,a,b);
 return `<g class="rdhelm">${D(st)}${L('M37 42 Q38 66 58 75 M83 42 Q82 66 62 75','#8A78B8',2.600)}${R(56,72,8,6,2.500,'#FFD24D')}${P('M31 42 Q28 4 60 3 Q92 4 89 42 Q90 46 85 45 Q74 37 60 37 Q46 37 35 45 Q30 46 31 42Z',`url(#${u})`)}${P('M46 8 Q43 20 44 33 Q48 32 51 32 Q50 18 54 6Z M74 8 Q77 20 76 33 Q72 32 69 32 Q70 18 66 6Z','#FFFFFF','opacity=".55"')}${P('M33 40 Q46 32 60 32 Q74 32 87 40 L88.500 45 Q74 37 60 37 Q46 37 31.500 45Z','#FFFFFF','opacity=".85"')}${P(STARD(60,19,7),'#FFFFFF')}${HI(41,18,3.600,7,.6,28)}</g>`};
/* 主角：拿遊戲現在的樣子（換裝間的衣服、頭髮），量每一塊的位置，拿掉手、腳、裙子，換成騎車的手和腳 */
const RC={};
function parts(src,o){const key=(o.k||'')+src.length+src.slice(600,760);if(RC.k===key&&RC.w===o.k)return RC.v;const bx=document.createElement('div');bx.style.cssText='position:absolute;left:0;top:0;width:240px;height:344px;opacity:0;pointer-events:none;z-index:-1';bx.innerHTML=src;document.body.appendChild(bx);
 const r={defs:'',back:'',mid:'',head:'',sleeve:null,sw:7,skin:'#FFE4D4',cols:null,leg:null};try{const sv=bx.querySelector('svg');let ks=[];const flat=p=>[...p.children].forEach(e=>{if(/^(defs)$/i.test(e.tagName)){r.defs+=e.outerHTML;return}if(e.classList&&e.classList.contains('breathe')){flat(e);return}ks.push(e)});flat(sv);
  const m=/id="[^"]*q?fc"[\s\S]*?stop-color="[^"]+"[\s\S]*?stop-color="([^"]+)"/.exec(src);if(m)r.skin=m[1];const dg=/<linearGradient id="[^"]*\d+[dt]"[^>]*>([\s\S]*?)<\/linearGradient>/.exec(src);if(dg)r.cols=(dg[1].match(/stop-color="([^"]+)"/g)||[]).map(q=>q.slice(12,-1));
  let hd=false;ks.forEach((e,i)=>{const tag=e.tagName.toLowerCase();if(/gradient|filter|clippath/i.test(tag)){(hd?r.head+=e.outerHTML:r.mid+=e.outerHTML);return}let b;try{b=e.getBBox();const tm=e.transform&&e.transform.baseVal.consolidate();if(tm){const m=tm.matrix,q=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]);const xs=q.map(z=>z[0]),ys=q.map(z=>z[1]);b={x:Math.min(...xs),y:Math.min(...ys),width:Math.max(...xs)-Math.min(...xs),height:Math.max(...ys)-Math.min(...ys)}}}catch(_){return}const h=e.outerHTML;const bt=b.y+b.height,rt=b.x+b.width;
   if(/skirtsw|fx8-prop|fx8-back/.test(e.getAttribute('class')||''))return;
   if(b.y>=o.foot){if(!r.leg&&tag==='rect'&&/^#/.test(e.getAttribute('fill')||''))r.leg=e.getAttribute('fill');return}
   if(!hd&&b.y>=74&&b.width>44&&bt<=116&&i>0&&(e.getAttribute('fill')||'')!=='none')r.odd=true;   // 連著袖子的長袖上衣：拿掉手會破掉
   if(b.height>66&&b.width>62&&b.y>60)return;   // 披風、長裙
   if((o.arm?o.arm(b):((rt<=47||b.x>=73)&&b.y>=81))&&b.height<=48){const w=parseFloat(e.getAttribute('stroke-width')||0);if(w>=4&&!r.sleeve){r.sleeve=e.getAttribute('stroke');r.sw=w}return}
   if(b.x<43&&rt>77&&b.y>=83&&bt>=104&&(e.getAttribute('fill')||'')==='none')return;
   if(o.drop&&o.drop(b))return;
   if(i===0||/\bsway\b/.test(e.getAttribute('class')||'')&&b.y<40&&b.height>60){r.back+=h;return}
   if(!hd&&(/nk\)/.test(e.getAttribute('fill')||'')||bt<=o.neck))hd=true;(hd?r.head+=h:r.mid+=h)})}catch(e){console.log('rd33 parts',e)}bx.remove();RC.k=key;RC.w=o.k;return RC.v=r}
const BOY=()=>{try{return !!ISBOY}catch(e){return window.HERO==='prince'}};
const heroSrc=run=>{let s='';try{const lk=Object.assign({},S.look,{head:'',prop:'',back:'',pet:'',clip:''},run?{dress:BOY()?'b_run32':'run32'}:{});s=princess(lk);if(!run&&!BOY()&&s.indexOf('M40 87 Q34 100 37 112')<0)return heroSrc(1)}catch(e){console.log('rd33 hero',e)}return s};
const arm=(d,c,w,hx,hy,sk)=>L(d,c,w)+C(hx,hy,5.400,sk)+C(hx-1.500,hy-1.800,1.300,'#FFFFFF','opacity=".5"');
// 主角上半身（原點換成腳踏車座標）
function heroTop(cfg){const b=BOY();const O={k:b?'b':'g',foot:116,neck:81};let p=parts(heroSrc(),O);if(p.odd&&!b)p=parts(heroSrc(1),O);const hipY=b?116:104,ox=-74,oy=-70-hipY;const gy=-86-oy,gx=26-ox;const sl=p.sleeve||p.skin,w=b?Math.min(9,p.sw||8.500):7;const cs=p.cols||['#DED0FF','#9A78EC','#6A4AC8'];const u=uid('k');
 const far=arm(`M75 87 Q88 ${gy+10} ${gx+4} ${gy}`,sl,w,gx+4,gy,p.skin),near=arm(`M45 87 Q56 ${b?116:110} 78 ${gy+15} Q92 ${gy+10} ${gx} ${gy}`,sl,w,gx,gy,p.skin);
 const low=b?P(`M41 112 Q60 118 80 112 L88 122 Q92 134 82 136 L64 134 L44 134 Q36 130 38 120Z`,p.leg&&p.leg!=='#F6F3FF'?p.leg:'#5A72D0'):D(lg(u,cs[0],cs[cs.length-1],.2,1,cs[1]))+`<g class="rdskirt">${P('M45 99 Q30 108 18 126 Q30 134 44 131 Q62 138 84 130 Q98 128 100 120 Q88 104 75 99 Q60 105 45 99Z',`url(#${u})`)}${L('M18.500 126 Q30 134 44 131 Q62 138 84 130 Q97 128 100 120','#FFFFFF',2.600,'opacity=".75"')}${L('M46 104 Q36 114 30 127 M56 106 Q52 118 50 130 M68 106 Q76 116 80 128','#FFFFFF',2,'opacity=".28"')}</g>`;
 return {legc:b&&p.leg&&p.leg!=='#F6F3FF'?p.leg:'',skin:p.skin,html:`<g transform="translate(${ox} ${oy})">${p.defs}<g class="rdhair">${p.back}</g>${far}${p.mid}${low}${near}${p.head}${helmet(cfg.c)}</g>`}}
// 陪騎的大人（遊戲裡的媽媽，換成騎車的樣子、戴安全帽）
function momTop(){let s='';try{s=roundBody('mom29','stand')}catch(e){}if(!s)return '';const p=parts(s,{k:'m',foot:76,neck:33.500,arm:b=>(b.x+b.width<=40.500||b.x>=59.500)&&b.y>=34.500,drop:b=>b.y>=48.500&&b.height>1&&b.width>8});RC.k='';const k=1.750,gx=50+40/k,gy=52-16/k;
 return `<g transform="translate(${n1(-14-50*k)} ${n1(-70-52*k)}) scale(${k})">${p.defs}<g class="rdhair">${p.back}</g>${arm(`M62 37 Q67 ${n1(gy+5)} ${n1(gx+2)} ${n1(gy)}`,'#FFE4D4',4.400,gx+2,gy,'#FFE4D4').replace('r="5.4"','r="3.1"')}${p.mid}${P('M38 49 Q30 54 26 62 Q34 66 44 64 Q58 67 68 61 Q70 57 62 49Z','#FF9AB8')}${L('M26 62 Q34 66 44 64 Q58 67 68 61','#FFFFFF',1.300,'opacity=".8"')}${arm(`M38 38 Q42 ${n1(gy+9)} 54 ${n1(gy+6)} Q64 ${n1(gy+4)} ${n1(gx)} ${n1(gy)}`,'#FFE4D4',4.400,gx,gy,'#FFE4D4').replace('r="5.4"','r="3.1"')}${p.head}<g transform="translate(17.800 -7.800) scale(.536)">${helmet(3)}</g></g>`}
