/* ================= 2.7 ART27 畫風（n27d_look.js）—— 2026-12-04 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/art27.txt。原始碼 qa/v27/art27/src（dayify.js、cfg.js、look.js；python3 build_mod.py 組成本檔）。沒有台詞。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
function DAYIFY(s,o){o=o||{};
 const hx=c=>{c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(c.substr(i,2),16)/255)};
 const toHsl=([r,g,b])=>{const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,s,l]};
 const toHex=([h,s,l])=>{const f=n=>{const k=(n+h/30)%12,a=s*Math.min(l,1-l);const v=l-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4)};
 const lift=o.lift==null?.5:o.lift,top=o.top||.86,tint=o.tint,ts=o.ts||[.3,.62],band=o.band||[205,290];
 const map=c=>{const k=c.toUpperCase();if(o.cmap&&o.cmap[k])return o.cmap[k];if(k==='#FFFFFF'||k==='#FFF')return c;let [h,s,l]=toHsl(hx(c));
  if(l<top)l=l+(top-l)*lift*(l<.12?1.1:1);
  if(tint!=null&&h>=band[0]&&h<=band[1]&&s<.85&&l<.9){h=Array.isArray(tint)?tint[0]+(h-band[0])/(band[1]-band[0])*(tint[1]-tint[0]):tint;s=Math.max(ts[0],Math.min(ts[1],s*.85+.08))}
  return toHex([h,s,l])};
 const RID=p=>{const m=s.match(new RegExp('id="('+p+')"'));return m?m[1]:null};
 // 天空：第一個 linearGradient
 if(o.sky){const re=/(<linearGradient id="[^"]+"[^>]*>)[\s\S]*?(<\/linearGradient>)/;
  const st=(o.skyStops||[['0','#78C6F0'],['.45','#A6DBF6'],['.75','#D6EFFC'],['1','#FFF3DA']]).map(([a,c])=>`<stop offset="${a}" stop-color="${c}"/>`).join('');
  s=s.replace(re,(m,a,b)=>a.replace(/__X__/,'')+'__SKY__'+b)}
 // 拿掉暗角、指定元素
 s=s.replace(/<rect[^>]*fill="url\(#r4\w*vg\d+\)"[^>]*\/>/g,'');
 if(o.stars!==false){s=s.replace(/<circle cx="[-\d.]+" cy="[-\d.]+" r="[0-2](?:\.\d+)?" fill="#F[0-9A-F]{5}" opacity="0?\.\d+"\/>/gi,'').replace(/<path d="M[-\d.]+ [-\d.]+L[^"]{40,140}Z" fill="#FFF6C8" opacity="\.9"\/>/g,'')
  .replace(/<path d="(M[-\d.]+ [-\d.]+(?:Q[-\d.]+ [-\d.]+ [-\d.]+ [-\d.]+){4}Z)" fill="#F[0-9A-F]{5}"(?: opacity="[\d.]+")?\/>/gi,(m,d)=>{const n=d.match(/-?[\d.]+/g).map(Number);const xs=n.filter((v,i)=>!(i%2)),ys=n.filter((v,i)=>i%2);return (Math.max(...xs)-Math.min(...xs)<18&&Math.max(...ys)-Math.min(...ys)<18)?'':m})}
 if(o.sun&&RID(o.sun)){const sg=RID(o.sun);s=s.replace(new RegExp('(<radialGradient id="'+sg+'"[^>]*>)[\\s\\S]*?(</radialGradient>)'),(m,a,b)=>a+'<stop offset="0" stop-color="#FFFBE0"/><stop offset=".55" stop-color="#FFE36E"/><stop offset="1" stop-color="#FFC43D"/>'+b);
  s=s.replace(new RegExp('<path d="M([-\\d.]+) ([-\\d.]+)A([\\d.]+) [\\d.]+ 0 1 0 \\1 ([-\\d.]+)A[^"]*" fill="url\\(#'+sg+'\\)"/>','g'),(m,x,y1,r,y2)=>`<circle cx="${x}" cy="${(+y1+ +y2)/2}" r="${r}" fill="url(#${sg})"/>`)}
 if(o.dots)s=s.replace(/<circle cx="[-\d.]+" cy="[-\d.]+" r="(?:[0-1](?:\.\d+)?|2(?:\.[0-4]\d*)?)" fill="#(?:[0-9A-F]{6}|[0-9A-F]{3})"(?: opacity="[\d.]+")?\/>/gi,'');
 (o.drop||[]).forEach(r=>{s=s.replace(r,'')});
 s=s.replace(/#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b(?![0-9A-Fa-f])/g,m=>map(m));
 if(o.sky){const st=(o.skyStops||[['0','#78C6F0'],['.45','#A6DBF6'],['.75','#D6EFFC'],['1','#FFF3DA']]).map(([a,c])=>`<stop offset="${a}" stop-color="${c}"/>`).join('');s=s.replace('__SKY__',st)}
 const SUN=(x,y,r)=>{x=+x;y=+y;r=+r;const R=r*1.25;let ray='';for(let i=0;i<10;i++){const a=i*Math.PI/5;ray+=`<path d="M${(x+Math.cos(a)*R*1.15).toFixed(1)} ${(y+Math.sin(a)*R*1.15).toFixed(1)}L${(x+Math.cos(a)*R*1.5).toFixed(1)} ${(y+Math.sin(a)*R*1.5).toFixed(1)}" stroke="#FFD95A" stroke-width="${(r*.16).toFixed(1)}" stroke-linecap="round" opacity=".8"/>`}
  return `<circle cx="${x}" cy="${y}" r="${(R*1.7).toFixed(1)}" fill="#FFF6C0" opacity=".28"/>${ray}<circle cx="${x}" cy="${y}" r="${R.toFixed(1)}" fill="#FFD84A"/><circle cx="${x}" cy="${y}" r="${(R*.78).toFixed(1)}" fill="#FFE77E"/><circle cx="${(x-R*.35).toFixed(1)}" cy="${(y-R*.35).toFixed(1)}" r="${(R*.2).toFixed(1)}" fill="#FFFFFF" opacity=".8"/>`};
 if(o.moon!==false){s=s.replace(/<path d="M\s*([-\d.]+)\s+([-\d.]+)\s*A\s*([\d.]+)\s+[\d.]+\s+0\s+1\s+0\s+\1\s+([-\d.]+)\s*A[^"]*" fill="(?:#F[0-9A-Fa-f]{5}|url\(#\w+\))"\/>/gi,(m,x,y1,r,y2)=>SUN(x,(+y1+ +y2)/2,r))}
 Object.entries(o.grad||{}).forEach(([id,st])=>{id=RID(id);if(!id)return;s=s.replace(new RegExp('(<(linear|radial)Gradient id="'+id+'"[^>]*>)[\\s\\S]*?(</(?:linear|radial)Gradient>)'),(m,a,b,c)=>a+st.map((x,i)=>`<stop offset="${i/(st.length-1)}" stop-color="${x}"/>`).join('')+c)});
 (o.full||[]).forEach(re=>{s=s.replace(re,(m,x,y,r)=>SUN(x,y,r))});
 (o.post||[]).forEach(([a,b])=>{s=s.replace(a,b)});
 return s+(o.add?o.add:'')}

const A27CFG={
1:{sky:'r4fo1s',tint:130,lift:.5,sun:'r4fo\\d+mf'},
2:{sky:'r4lk3s',tint:[150,205],lift:.5,sun:'r4lk\\d+mf'},
3:{sky:'r4ha5s',grad:{'r4ha\\d+wn':['#9ED8F6','#D8F0FF']},tint:[300,345],ts:[.28,.48],lift:.62},
4:{sky:'r4mu7s',tint:[30,50],ts:[.3,.5],lift:.66,top:.9},
5:{sky:'r4rb9s',tint:[120,200],lift:.5},
6:{sky:'r4se11s',lift:.4,skyStops:[['0','#7FD8F0'],['.5','#5CC0E6'],['1','#3EA6D6']]},
7:{sky:'r4cl13s',tint:[195,235],lift:.55,sun:'r4cl\\d+mf'},
8:{sky:'r4ic15s',tint:[195,215],lift:.55,sun:'r4ic\\d+mf'},
9:{sky:'r4ca17s',tint:[310,350],lift:.55},
10:{sky:'r4sp19s',dots:1,tint:[230,280],ts:[.3,.5],lift:.55,skyStops:[['0','#A8C8F8'],['.5','#C9D6FA'],['.8','#EAD8F6'],['1','#FFE6EE']]},
11:{sky:'r41ast1s',drop:[/<[a-z]+ [^>]*fill="url\(#r41ast\d+fr\)"[^>]*\/>/g],cmap:{'#9A80D0':'#FFFFFF','#6A4A98':'#FFE2C8','#553E88':'#F6CDAE','#4E3E8E':'#FFD3DC','#3C3278':'#F2B8C6','#3A3080':'#CFE2F2','#2C266A':'#B4CDE6','#5A4A9E':'#FFF0C0','#463C8A':'#F5DC9C','#7A4E8E':'#FFC8D8','#5E3C7E':'#F0AABF','#3E5A9A':'#C4EAD8','#30488A':'#A6D8C0','#6E5A9E':'#E2D6F6','#544684':'#C9B8EA'},tint:[28,40],ts:[.16,.3],lift:.62,skyStops:[['0','#6EC2F2'],['.45','#A8DCF8'],['.78','#FFF2DC'],['1','#FFE0BC']]},
15:{sky:'zc5s1sk',tint:[120,200],lift:.5},
25:{sky:'tnsky',cmap:{'#3A4482':'#E8F2FC','#4A5596':'#FFFFFF','#7C86C2':'#FFFFFF'},tint:[25,45],ts:[.3,.5],lift:.45,full:[/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([\d.]+)" fill="#fff3c4"\/>/i],drop:[/<circle cx="[-\d.]+" cy="[-\d.]+" r="[\d.]+" fill="#F2E2A8"\/>/g,/<rect x="-400" y="0" width="\d+" height="\d+" fill="#141(?:B3D|C4A)" opacity="\.\d+"\/>/g]},
};

/* ---------- 1. 第 1～11、15、25 章題目畫面：白天版背景 ---------- */
if(typeof SCREENS==='undefined'||typeof CHBG==='undefined')return;
const A27=window.A27={ver:'2026-12-04'};
const A27BG=window.A27BG={};
const A27C={};
Object.keys(A27CFG).forEach(n=>{A27BG[n]=function(W,H){const ck=n+'|'+W+'|'+H+'|'+(document.body&&document.body.classList.contains('lite')?1:0);if(A27C[ck])return A27C[ck];const r=A27BG0(n,W,H);if(r){const ks=Object.keys(A27C);if(ks.length>6)delete A27C[ks[0]];A27C[ck]=r}return r}});
const A27BG0=function(n,W,H){const C=CHAPTERS[n-1];const k=C&&C.__a27k||(C&&C.bg);const R=window.RD40BG||{};const f=R[k]||CHBG[k];if(!f)return '';
  return DAYIFY(f(W,H),A27CFG[n])};
try{Object.keys(A27CFG).forEach(n=>{const C=CHAPTERS[n-1];if(C)C.__a27k=C.bg})}catch(e){}
const R=window.RD40BG;
if(R&&typeof R.stageBackdrop==='function'&&!R.__a27){R.__a27=1;Object.keys(A27BG).forEach(n=>{R['d27_'+n]=A27BG[n]});
 const _sb=R.stageBackdrop;R.stageBackdrop=function(stage,key){let n=null;try{const C=CHAPTERS[S.ch];if(C&&key===C.bg&&A27BG[S.ch+1]&&S.screen==='stage')n=S.ch+1}catch(e){}
  if(n==null||A27.off)return _sb.apply(this,arguments);
  const r=_sb.call(this,stage,'d27_'+n);
  try{const d=stage&&stage.querySelector(':scope>.rd40sbg');if(d){d.classList.remove('f25dim','dusk');d.classList.add('day','a27day')}}catch(e){}return r}}

/* ---------- 6. 大結局（SCREENS.finale：第 5、10 章）重畫：現在的城堡＋白天花園背景 ---------- */
let FU=0;const fid=()=>'a27f'+(++FU)+Math.random().toString(36).slice(2,6);
const f1=n=>(+n).toFixed(1);
const cloud=(x,y,s,op)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})" opacity="${op||1}"><ellipse cx="0" cy="0" rx="46" ry="16" fill="#FFFFFF"/><circle cx="-18" cy="-8" r="17" fill="#FFFFFF"/><circle cx="6" cy="-16" r="22" fill="#FFFFFF"/><circle cx="28" cy="-6" r="15" fill="#FFFFFF"/><ellipse cx="0" cy="8" rx="40" ry="6" fill="#DCEBFA" opacity=".8"/><circle cx="0" cy="-24" r="6" fill="#FFFFFF" opacity=".9"/></g>`;
const tree=(x,y,s,c1,c2)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-5" y="-40" width="10" height="42" rx="4" fill="#B98A5E"/><circle cx="0" cy="-58" r="34" fill="${c2}"/><circle cx="-16" cy="-48" r="22" fill="${c1}"/><circle cx="14" cy="-66" r="22" fill="${c1}"/><circle cx="-8" cy="-74" r="8" fill="#FFFFFF" opacity=".35"/>${[[-14,-52],[12,-44],[4,-70]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="#FF8FB8"/>`).join('')}</g>`;
const flower=(x,y,s,c)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M0 0V-12" stroke="#4FA86A" stroke-width="2"/>${[0,72,144,216,288].map(a=>`<circle cx="${f1(Math.cos(a*Math.PI/180)*5)}" cy="${f1(-14+Math.sin(a*Math.PI/180)*5)}" r="4" fill="${c}"/>`).join('')}<circle cx="0" cy="-14" r="3" fill="#FFE27A"/></g>`;
const star5=(x,y,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?'L':'M')+f1(x+Math.cos(a)*rr)+' '+f1(y+Math.sin(a)*rr)}return p+'Z'};
function finBg(W,H,mode){const g=fid();const dusk=mode==='dusk';let rs=7;const r=()=>{rs=(rs*9301+49297)%233280;return rs/233280};
 const sky=dusk?[['0','#6C7EE0'],['.45','#A88EE6'],['.78','#F4B4D4'],['1','#FFE2C4']]:[['0','#74C4F0'],['.5','#AEDDF7'],['.82','#DDF2FF'],['1','#FFF4DC']];
 let d=`<linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1">${sky.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`
  +`<linearGradient id="${g}h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dusk?'#9FD7B0':'#B4E6A6'}"/><stop offset="1" stop-color="${dusk?'#7CC09A':'#8FD49A'}"/></linearGradient>`
  +`<linearGradient id="${g}h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dusk?'#7CC49A':'#86D58E'}"/><stop offset="1" stop-color="${dusk?'#5AAE84':'#5FBE78'}"/></linearGradient>`
  +`<radialGradient id="${g}sg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C0" stop-opacity=".8"/><stop offset="1" stop-color="#FFF6C0" stop-opacity="0"/></radialGradient>`;
 let o=`<rect x="0" y="0" width="${W}" height="${H}" fill="url(#${g}s)"/>`;
 const s=Math.min(W,H);
 if(!dusk){const x=W*.1,y=H*.12,R=s*.055;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R*3)}" fill="url(#${g}sg)"/>`;for(let i=0;i<10;i++){const a=i*Math.PI/5;o+=`<path d="M${f1(x+Math.cos(a)*R*1.35)} ${f1(y+Math.sin(a)*R*1.35)}L${f1(x+Math.cos(a)*R*1.75)} ${f1(y+Math.sin(a)*R*1.75)}" stroke="#FFD95A" stroke-width="${f1(R*.18)}" stroke-linecap="round"/>`}
  o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" fill="#FFD84A"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R*.78)}" fill="#FFE77E"/><circle cx="${f1(x-R*.35)}" cy="${f1(y-R*.35)}" r="${f1(R*.2)}" fill="#FFFFFF" opacity=".8"/>`;
  // 彩虹（城堡後面）
  const cx=W/2,cy=H*.66,RR=Math.min(W*.42,H*.6);['#FF9AB0','#FFC48A','#FFE680','#A8E6A0','#8FD0F4','#B8A4F0'].forEach((c,i)=>{const rr=RR-i*s*.022;o+=`<path d="M${f1(cx-rr)} ${f1(cy)}A${f1(rr)} ${f1(rr)} 0 0 1 ${f1(cx+rr)} ${f1(cy)}" stroke="${c}" stroke-width="${f1(s*.024)}" fill="none" opacity=".75"/>`})}
 else{for(let i=0;i<(W*H/26000|0);i++){const x=r()*W,y=r()*H*.5;o+=`<path d="${star5(x,y,2+r()*4)}" fill="#FFF6C8" opacity="${f1(.5+r()*.5)}"/>`}
  for(let i=0;i<4;i++){const x=W*(.12+i*.25),y=H*(.1+r()*.12),R=s*.03;o+=`<g opacity=".85">${[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return `<circle cx="${f1(x+Math.cos(a)*R)}" cy="${f1(y+Math.sin(a)*R)}" r="${f1(R*.14)}" fill="${['#FFE27A','#FF9AD0','#9FE8FF','#C9B0FF'][i]}"/>`}).join('')}</g>`}}
 o+=cloud(W*.28,H*.16,s/520,.95)+cloud(W*.78,H*.1,s/600,.9)+cloud(W*.9,H*.32,s/760,.8)+cloud(W*.05,H*.36,s/700,.8);
 // 遠山、小樹、草地
 o+=`<path d="M0 ${f1(H*.62)}Q${f1(W*.18)} ${f1(H*.54)} ${f1(W*.36)} ${f1(H*.6)}Q${f1(W*.55)} ${f1(H*.52)} ${f1(W*.74)} ${f1(H*.59)}Q${f1(W*.9)} ${f1(H*.54)} ${W} ${f1(H*.6)}V${H}H0Z" fill="url(#${g}h1)"/>`;
 for(let i=0;i<9;i++){const x=W*(.03+i*.12+r()*.04),y=H*(.6+r()*.03);o+=tree(x,y,s/900*(.7+r()*.3),'#7CCB7E','#5EB46E')}
 o+=`<path d="M0 ${f1(H*.74)}Q${f1(W*.25)} ${f1(H*.68)} ${f1(W*.5)} ${f1(H*.72)}Q${f1(W*.75)} ${f1(H*.67)} ${W} ${f1(H*.73)}V${H}H0Z" fill="url(#${g}h2)"/>`;
 o+=tree(W*.04,H*.86,s/420,'#8ED68A','#6CC07A')+tree(W*.96,H*.86,s/420,'#8ED68A','#6CC07A');
 const FC=['#FF8FC8','#FFE27A','#9FD8FF','#C9B0FF','#FFFFFF','#FFB38A'];
 for(let i=0;i<(W*H/9000|0);i++){const x=r()*W,y=H*(.74+r()*.26);o+=flower(x,y,s/700*(.8+r()*.5),FC[i%6])}
 // 慶典三角旗
 const flags=(y0,sag)=>{let p=`<path d="M0 ${f1(y0)}Q${f1(W/2)} ${f1(y0+sag*2)} ${W} ${f1(y0)}" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".9"/>`;const n=Math.max(8,W/60|0);
  for(let i=1;i<n;i++){const t=i/n,x=W*t,y=y0+sag*2*2*t*(1-t);p+=`<path d="M${f1(x-9)} ${f1(y)}L${f1(x+9)} ${f1(y)}L${f1(x)} ${f1(y+20)}Z" fill="${FC[i%6]}"/>`}return p};
 o+=flags(H*.02,H*.05);
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${d}</defs>${o}</svg>`}
A27.finBg=finBg;
function finCastle(){let sv='';try{sv=window.RD41&&RD41.homeCastle?RD41.homeCastle():''}catch(e){}if(!sv)return '';
 const g=fid();
 sv=sv.replace(/class="castleback rd41c"/,'class="endcastle a27castle" id="ecastle"')
  .replace('#46399C','#A4DE94').replace('#2E246E','#7CC886').replace('#1C1650','#5FB477').replace('#7E6CD0','#C8F0B0');
 const leaf=(side)=>{const L=side==='l';const hx=L?294:346;const p=L?'M294 336V298A26 26 0 0 1 320 272V336Z':'M346 336V298A26 26 0 0 0 320 272V336Z';
  return `<g class="d${side}" style="transform-origin:${hx}px 336px;transition:transform 1.2s ease"><path d="${p}" fill="url(#${g}dw)"/><path d="M${L?300:340} 334V${L?300:300}" stroke="#7A4AA8" stroke-width="1.2" opacity=".5"/><path d="M${L?308:332} 334V290" stroke="#7A4AA8" stroke-width="1.2" opacity=".5"/><circle cx="${L?314:326}" cy="312" r="2.6" fill="#F5D27A"/><path d="M${L?296:344} 304H${L?318:322}M${L?296:344} 324H${L?318:322}" stroke="#E8B84A" stroke-width="2"/></g>`};
 sv=sv.replace('</svg>',`<defs><linearGradient id="${g}dw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C08AE6"/><stop offset="1" stop-color="#8E5CC8"/></linearGradient></defs>${leaf('l')}${leaf('r')}</svg>`);
 return sv}
A27.finCastle=finCastle;
if(typeof SCREENS.finale==='function'&&!SCREENS.finale.__a27){const _fin=SCREENS.finale;SCREENS.finale=function(){const r=_fin.apply(this,arguments);if(A27.off)return r;try{
  const e=document.querySelector('#screen .ending');if(e&&!e.querySelector('.a27finbg')){const old=e.querySelector('#ecastle');const nc=finCastle();
   if(old&&nc){old.insertAdjacentHTML('afterend',nc);old.remove()}
   const b=e.getBoundingClientRect();const bg=document.createElement('div');bg.className='a27finbg';bg.setAttribute('aria-hidden','true');
   bg.innerHTML=finBg(Math.max(300,Math.round(b.width)),Math.max(300,Math.round(b.height)),S.ch===9?'dusk':'day');e.insertBefore(bg,e.firstChild);e.classList.add('a27fin')}}catch(err){console.log('a27 finale',err)}return r};SCREENS.finale.__a27=1}
{const st=document.createElement('style');st.id='a27css';st.textContent=
 '.ending.a27fin{isolation:isolate;background:none}.a27finbg{position:absolute;inset:0;z-index:-1;pointer-events:none;border-radius:inherit;overflow:hidden}.a27finbg svg{display:block;width:100%;height:100%}'
 +'.ending.a27fin .a27castle{width:min(78%,560px);top:4%}'
 +'.ending.a27fin .endh{background:rgba(70,48,150,.78);border-radius:20px;padding:2px 22px 6px;position:relative;z-index:1;text-shadow:0 2px 0 #4A2A90,0 0 10px rgba(40,20,110,.7);box-shadow:0 4px 14px rgba(40,20,110,.25)}'
 +'.ending.a27fin .endp{background:rgba(70,48,150,.72);color:#FFFFFF;border-radius:18px;padding:8px 18px;position:relative;z-index:1}'
 +'@media (max-aspect-ratio:3/4){.ending.a27fin .a27castle{width:min(92%,460px)}}';
 document.head.appendChild(st)}

/* ---------- 4. 腳踏車小路：安全帽特寫改用主角的臉（公主／王子，跟換裝間同一張） ---------- */
function heroFace(){let s='';try{s=princess(Object.assign({},S.look,{head:'',prop:'',back:'',wrist:''}))}catch(e){}
 const m=String(s||'').match(/<svg[\s\S]*<\/svg>/);if(!m)return '';
 const inner=m[0].replace(/^<svg[^>]*>/,'<svg x="0" y="0" width="300" height="260" viewBox="8.2 -2.6 103.7 89.8" preserveAspectRatio="xMidYMid meet" overflow="hidden">');
 return `<svg viewBox="0 0 300 260" class="bk8face a27face" aria-hidden="true"><g class="bk8head">${inner}</g></svg>`}
A27.heroFace=heroFace;
const swapFace=root=>{try{if(A27.off)return;(root||document).querySelectorAll('.bk8face:not(.a27face)').forEach(el=>{const n=heroFace();if(n)el.outerHTML=n})}catch(e){console.log('a27 face',e)}};
try{const mo=new MutationObserver(ms=>{try{if(S.screen!=='bike8')return}catch(e){return}for(const m of ms)for(const n of m.addedNodes){if(n.nodeType===1&&(n.classList.contains('bk8face')||n.querySelector&&n.querySelector('.bk8face:not(.a27face)'))){swapFace(n.parentNode||document);return}}});
 const go=()=>{const sc=document.getElementById('screen')||document.body;mo.observe(document.body,{childList:true,subtree:true})};go()}catch(e){console.log('a27 face mo',e)}

/* ---------- 5. 故事圖第 17～55 章：補上的寵物（.st19comp）放大到主角的 45～50%（靜態擺放，不做縮放動畫；放不下時 placeComp 照原本規則讓位） ---------- */
{const st=document.createElement('style');st.id='a27css5';st.textContent='.st19stage .scene>.st19comp{height:min(43%,33cqw)}';document.head.appendChild(st)}

/* ---------- 3. 偏空的場景補東西（遠景＋前景；位置照畫布比例，直式手機也跟著排） ---------- */
// 小零件（u＝大小倍率；原點在底部中心）
const P3={
 bush:(x,y,s,c1='#7CCB7E',c2='#5EB46E')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-30 0Q-36 -20 -18 -24Q-12 -40 4 -36Q20 -42 24 -24Q38 -18 32 0Z" fill="${c2}"/><path d="M-24 -4Q-28 -18 -14 -20Q-8 -32 4 -29Q16 -33 19 -20Q30 -15 26 -4Z" fill="${c1}"/><ellipse cx="-8" cy="-26" rx="7" ry="3.4" fill="#FFFFFF" opacity=".3"/></g>`,
 flowers:(x,y,s,k=0)=>{const cs=['#FF8FC8','#FFE27A','#B99CFF','#FFFFFF','#FFB38A'];return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})">${[[-14,0],[-4,-6],[7,-1],[16,-7],[2,4]].map(([a,b],i)=>`<path d="M${a} ${b+8}V${b}" stroke="#4FA86A" stroke-width="1.6"/><circle cx="${a}" cy="${b}" r="4.6" fill="${cs[(i+k)%5]}"/><circle cx="${a}" cy="${b}" r="1.7" fill="#FFC94D"/>`).join('')}</g>`},
 grass:(x,y,s,c='#5FB46E')=>`<path d="M${f1(x-8*s)} ${f1(y)}Q${f1(x-6*s)} ${f1(y-14*s)} ${f1(x-2*s)} ${f1(y-4*s)}Q${f1(x)} ${f1(y-20*s)} ${f1(x+3*s)} ${f1(y-4*s)}Q${f1(x+7*s)} ${f1(y-15*s)} ${f1(x+9*s)} ${f1(y)}Z" fill="${c}"/>`,
 rock:(x,y,s,c='#B8B4C8')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-20 0Q-22 -12 -10 -16Q0 -22 12 -15Q22 -10 20 0Z" fill="${c}"/><path d="M-12 -12Q-4 -18 6 -15" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".5" stroke-linecap="round"/><ellipse cx="0" cy="1" rx="20" ry="3" fill="#3A3A5A" opacity=".1"/></g>`,
 pine:(x,y,s,c1='#4FA870',c2='#3E8E5E')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-3" y="-10" width="6" height="10" fill="#A87A52"/><path d="M0 -62L-18 -26H-8L-22 -8H22L8 -26H18Z" fill="${c2}"/><path d="M0 -62L-14 -30H-4L-12 -14H4Z" fill="${c1}"/></g>`,
 tree:(x,y,s,c1='#8ED68A',c2='#6CC07A',fruit)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-4" y="-30" width="8" height="31" rx="3" fill="#B98A5E"/><circle cx="0" cy="-44" r="24" fill="${c2}"/><circle cx="-11" cy="-37" r="15" fill="${c1}"/><circle cx="10" cy="-50" r="15" fill="${c1}"/><circle cx="-6" cy="-56" r="5" fill="#FFFFFF" opacity=".35"/>${fruit?[[-10,-40],[9,-36],[3,-54]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.2" fill="${fruit}"/>`).join(''):''}</g>`,
 bird:(x,y,s,c='#6A7AB8')=>`<path d="M${f1(x-9*s)} ${f1(y-3*s)}Q${f1(x-4*s)} ${f1(y-7*s)} ${f1(x)} ${f1(y)}Q${f1(x+4*s)} ${f1(y-7*s)} ${f1(x+9*s)} ${f1(y-3*s)}" stroke="${c}" stroke-width="${f1(1.8*s)}" fill="none" stroke-linecap="round"/>`,
 fly:(x,y,s,c='#FFB3D9')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><ellipse cx="-5" cy="-3" rx="5" ry="4" fill="${c}"/><ellipse cx="5" cy="-3" rx="5" ry="4" fill="${c}"/><ellipse cx="-4" cy="3" rx="3.4" ry="2.8" fill="${c}" opacity=".85"/><ellipse cx="4" cy="3" rx="3.4" ry="2.8" fill="${c}" opacity=".85"/><rect x="-1" y="-5" width="2" height="10" rx="1" fill="#8A6AB8"/></g>`,
 boat:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-22 -6H22L16 4H-16Z" fill="#E8875A"/><path d="M-22 -6H22" stroke="#FFFFFF" stroke-width="1.6" opacity=".6"/><path d="M0 -7V-40" stroke="#B98A5E" stroke-width="2"/><path d="M1 -38L18 -10H1Z" fill="#FFFFFF"/><path d="M-1 -32L-13 -10H-1Z" fill="#FFD9E8"/><path d="M-26 6Q0 10 26 6" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".6"/></g>`,
 house:(x,y,s,wall='#FFF3E0',roof='#E8875A')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-14" y="-20" width="28" height="20" fill="${wall}"/><path d="M-18 -19L0 -34L18 -19Z" fill="${roof}"/><rect x="-4" y="-10" width="8" height="10" rx="2" fill="#B98A5E"/><rect x="-11" y="-16" width="5" height="5" rx="1" fill="#9FD8F4"/><rect x="6" y="-16" width="5" height="5" rx="1" fill="#9FD8F4"/></g>`,
 mush:(x,y,s,c='#FF8F8F')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-3" y="-9" width="6" height="9" rx="2" fill="#FFF3E0"/><path d="M-10 -8Q-10 -20 0 -20Q10 -20 10 -8Z" fill="${c}"/><circle cx="-4" cy="-14" r="1.8" fill="#FFFFFF"/><circle cx="4" cy="-12" r="1.4" fill="#FFFFFF"/></g>`,
 fern:(x,y,s,c='#4FA86A')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})">${[-40,-15,10,35].map(a=>`<path d="M0 0Q${f1(Math.sin(a*Math.PI/180)*14)} -18 ${f1(Math.sin(a*Math.PI/180)*26)} -${f1(30-Math.abs(a)/6)}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g>`,
 plant:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-12 -20H12L9 0H-9Z" fill="#E8875A"/><rect x="-13" y="-22" width="26" height="5" rx="2" fill="#F2A07A"/>${[[-14,-46],[0,-56],[14,-44],[-6,-38],[8,-36]].map(([a,b])=>`<ellipse cx="${a/2}" cy="${(b-22)/2-8}" rx="6" ry="13" fill="#5FB46E" transform="rotate(${a} ${a/2} ${(b-22)/2-8})"/>`).join('')}</g>`,
 clock:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><circle r="17" fill="#FFB3C8"/><circle r="13.5" fill="#FFFFFF"/>${[0,90,180,270].map(a=>`<circle cx="${f1(Math.cos(a*Math.PI/180)*10)}" cy="${f1(Math.sin(a*Math.PI/180)*10)}" r="1.3" fill="#8A7AC8"/>`).join('')}<path d="M0 0V-8M0 0L6 3" stroke="#6A5AB0" stroke-width="2" stroke-linecap="round"/><circle r="1.8" fill="#FF8FB8"/></g>`,
 pic:(x,y,s,k)=>{const fr=['#FFD27A','#9FD8F4','#FFB3C8'][k%3];const art=[`<circle cx="-6" cy="-6" r="5" fill="#FFD84A"/><path d="M-14 8Q-4 -2 4 6Q10 0 14 8Z" fill="#8ED68A"/>`,`<rect x="-8" y="-2" width="14" height="10" fill="#FFB38A"/><path d="M-10 -2L-1 -10L8 -2Z" fill="#E87A8A"/>`,`<circle cx="0" cy="-2" r="4" fill="#FFE27A"/>${[0,72,144,216,288].map(a=>`<circle cx="${f1(Math.cos(a*Math.PI/180)*6)}" cy="${f1(-2+Math.sin(a*Math.PI/180)*6)}" r="3.4" fill="#FF8FC8"/>`).join('')}<path d="M0 3V10" stroke="#5FB46E" stroke-width="2"/>`][k%3];
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-18" y="-16" width="36" height="30" rx="3" fill="${fr}"/><rect x="-15" y="-13" width="30" height="24" fill="#FFFFFF"/><g>${art}</g><circle cx="0" cy="-19" r="2" fill="#E8B84A"/></g>`},
 bag:(x,y,s,c='#FF9AB8')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-5 -26Q0 -32 5 -26" stroke="${c}" stroke-width="2.4" fill="none"/><rect x="-11" y="-26" width="22" height="26" rx="7" fill="${c}"/><rect x="-7" y="-12" width="14" height="9" rx="3" fill="#FFFFFF" opacity=".55"/><circle cx="-6" cy="-21" r="2" fill="#FFFFFF" opacity=".6"/></g>`,
 hood:(x,y,s,c='#FFC94D')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-14 0V-14Q-14 -26 0 -26Q14 -26 14 -14V0Q8 -4 0 -4Q-8 -4 -14 0Z" fill="${c}"/><path d="M-9 -16Q0 -22 9 -16" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".6"/><path d="M-12 0L-14 8M12 0L14 8" stroke="${c}" stroke-width="2.4"/></g>`,
 water:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-12" y="-46" width="24" height="46" rx="4" fill="#E8F0FA"/><path d="M-8 -66H8V-46H-8Z" fill="#9FD8F4"/><ellipse cx="0" cy="-66" rx="8" ry="3" fill="#C9ECFF"/><circle cx="-4" cy="-30" r="2.6" fill="#7FB8FF"/><circle cx="4" cy="-30" r="2.6" fill="#FF8F8F"/><rect x="-8" y="-20" width="16" height="3" rx="1.5" fill="#C9D4E4"/></g>`,
 blocks:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-18" y="-12" width="12" height="12" rx="2" fill="#FF9AB8"/><rect x="-5" y="-12" width="12" height="12" rx="2" fill="#9FD8F4"/><rect x="-11" y="-24" width="12" height="12" rx="2" fill="#FFE27A"/><path d="M8 0L14 -12L20 0Z" fill="#8ED68A"/></g>`,
 sign:(x,y,s,c1,c2)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-22" y="-30" width="44" height="34" rx="5" fill="#FFFFFF"/><rect x="-19" y="-27" width="38" height="28" rx="3" fill="${c1}"/><circle cx="-6" cy="-13" r="6" fill="${c2}"/><rect x="4" y="-20" width="10" height="3" rx="1.5" fill="#FFFFFF"/><rect x="4" y="-13" width="10" height="3" rx="1.5" fill="#FFFFFF"/><rect x="4" y="-6" width="7" height="3" rx="1.5" fill="#FFFFFF"/></g>`,
 tlight:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-20" y="-30" width="40" height="36" rx="5" fill="#FFFFFF"/><rect x="-14" y="-24" width="12" height="24" rx="4" fill="#6A7AB8"/><circle cx="-8" cy="-18" r="3.6" fill="#FF7A7A"/><circle cx="-8" cy="-7" r="3.6" fill="#6FE3A8"/><path d="M4 -4H16M10 -4V-20M6 -16L10 -20L14 -16" stroke="#7A8AC8" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`,
 mat:(x,y,s,c1='#FFB3C8',c2='#FFFFFF')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-40 0L-30 -16H30L40 0Z" fill="${c1}"/>${[-24,-8,8,24].map(a=>`<path d="M${a} 0L${a*0.75+(a>0?4:-4)} -16" stroke="${c2}" stroke-width="3" opacity=".7"/>`).join('')}</g>`,
 lantern:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><circle cx="0" cy="-12" r="16" fill="#FFE7A0" opacity=".35"/><rect x="-7" y="-20" width="14" height="18" rx="4" fill="#FFE27A"/><rect x="-8" y="-3" width="16" height="4" rx="2" fill="#7A8AC8"/><rect x="-8" y="-23" width="16" height="4" rx="2" fill="#7A8AC8"/><path d="M-4 -23Q0 -30 4 -23" stroke="#7A8AC8" stroke-width="1.8" fill="none"/></g>`,
 cactus:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-5" y="-34" width="10" height="34" rx="5" fill="#6CC07A"/><path d="M-5 -16H-12V-26" stroke="#6CC07A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M5 -20H11V-28" stroke="#6CC07A" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="0" cy="-35" r="3" fill="#FF8FC8"/></g>`,
 dune:(x,y,w,h,c)=>`<path d="M${f1(x-w/2)} ${f1(y)}Q${f1(x)} ${f1(y-h)} ${f1(x+w/2)} ${f1(y)}Z" fill="${c}"/>`,
 acacia:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M0 0V-26L-8 -36M0 -26L8 -38" stroke="#A87A52" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-40" rx="26" ry="7" fill="#6CB85A"/><ellipse cx="-4" cy="-43" rx="14" ry="3" fill="#8ED68A"/></g>`,
 berg:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-22 0L-14 -18L-4 -12L4 -28L14 -14L22 0Z" fill="#FFFFFF"/><path d="M4 -28L14 -14L22 0H6Z" fill="#CFE6FA"/><path d="M-26 1Q0 5 26 1" stroke="#9FD0F0" stroke-width="2" fill="none"/></g>`,
 snow:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})" opacity=".9">${[0,60,120].map(a=>`<path d="M0 -6V6" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}</g>`,
 bridge:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M-40 0Q0 -20 40 0" stroke="#C8956A" stroke-width="7" fill="none"/><path d="M-36 -2Q0 -20 36 -2" stroke="#E2B48A" stroke-width="2.4" fill="none"/>${[-30,-15,0,15,30].map(a=>`<path d="M${a} ${f1(-Math.cos(a/40*Math.PI/2)*15+(a?0:0))}V${f1(-Math.cos(a/40*Math.PI/2)*15-12)}" stroke="#A87A52" stroke-width="2.4"/>`).join('')}<path d="M-30 -18Q0 -36 30 -18" stroke="#A87A52" stroke-width="2.4" fill="none"/></g>`,
 drag:(x,y,s)=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><rect x="-1.4" y="-2" width="16" height="2.8" rx="1.4" fill="#5AB0E8"/><ellipse cx="2" cy="-6" rx="7" ry="2.6" fill="#DDF2FF" opacity=".9" transform="rotate(-20 2 -6)"/><ellipse cx="2" cy="3" rx="7" ry="2.6" fill="#DDF2FF" opacity=".9" transform="rotate(20 2 3)"/><circle cx="-2" cy="-0.6" r="2.6" fill="#3E8AC8"/></g>`,
 balloon:(x,y,s,c='#FF9AB8')=>`<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><path d="M0 -30Q-16 -30 -16 -14Q-16 -2 -4 6H4Q16 -2 16 -14Q16 -30 0 -30Z" fill="${c}"/><path d="M-6 -28Q-12 -16 -4 6M6 -28Q12 -16 4 6" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".6"/><path d="M-4 6L-3 12M4 6L3 12" stroke="#B98A5E" stroke-width="1.2"/><rect x="-4" y="12" width="8" height="6" rx="1.5" fill="#C8956A"/></g>`};
// 在場景字串裡：far 放在最前面幾個整片底色 rect 後面；fg 接在最後
const ADD3={
 safety39:(W,H,u)=>({far:P3.clock(W*.6,H*.1,u*1.1)+P3.pic(W*.625,H*.29,u,0)+P3.pic(W*.69,H*.29,u,2)
   +[0,1,2].map(i=>`<circle cx="${f1(W*(.09+i*.08))}" cy="${f1(H*.49)}" r="${f1(2.4*u)}" fill="#C8956A"/>`+P3.bag(W*(.09+i*.08),H*.53,u*.9,['#FF9AB8','#9FD8F4','#FFD27A'][i])).join(''),
  fg:`<ellipse cx="${f1(W*.62)}" cy="${f1(H*.9)}" rx="${f1(W*.16)}" ry="${f1(H*.045)}" fill="#FFD9E8" opacity=".9"/><ellipse cx="${f1(W*.62)}" cy="${f1(H*.9)}" rx="${f1(W*.12)}" ry="${f1(H*.03)}" fill="#FFFFFF" opacity=".45"/>`
   +P3.hood(W*.16,H*.62,u*.9)+P3.hood(W*.25,H*.62,u*.9,'#9FD8F4')+P3.plant(W*.04,H*.99,u*1.3)+P3.blocks(W*.55,H*.9,u)}),
 river53:(W,H,u)=>({far:P3.bird(W*.34,H*.16,u)+P3.bird(W*.38,H*.12,u*.8)+P3.bird(W*.42,H*.17,u*.7)+P3.house(W*.8,H*.56,u*.9)+P3.house(W*.86,H*.57,u*.75,'#FFFFFF','#7FB8FF')+P3.pine(W*.74,H*.58,u*.7)+P3.pine(W*.92,H*.6,u*.8),
  fg:P3.boat(W*.24,H*.86,u*1.1)+P3.flowers(W*.62,H*.96,u)+P3.flowers(W*.9,H*.92,u*.9,2)+P3.rock(W*.5,H*.97,u)+P3.bush(W*.97,H*.98,u*1.2)+P3.tree(W*.6,H*.7,u*.9,'#8ED68A','#6CC07A','#FF8FB8')+P3.fly(W*.7,H*.78,u)}),
 police47:(W,H,u)=>({far:P3.clock(W*.62,H*.22,u)+P3.tlight(W*.27,H*.36,u*1.2)+P3.sign(W*.39,H*.36,u*1.1,'#9FD8F4','#FFD27A'),
  fg:P3.water(W*.69,H*.66,u*1.1)+P3.plant(W*.17,H*.67,u*1.2)+P3.blocks(W*.08,H*.9,u)+`<rect x="${f1(W*.72)}" y="${f1(H*.86)}" width="${f1(W*.22)}" height="${f1(H*.05)}" rx="${f1(8*u)}" fill="#9FC8F0" opacity=".55"/>`}),
 volcano55:(W,H,u)=>({far:P3.boat(W*.47,H*.55,u*.7)+P3.bird(W*.4,H*.16,u)+P3.bird(W*.45,H*.12,u*.8)+P3.pine(W*.04,H*.66,u*.7),
  fg:P3.flowers(W*.42,H*.95,u)+P3.flowers(W*.7,H*.97,u,3)+P3.rock(W*.36,H*.86,u*1.1,'#C8B49A')+P3.rock(W*.62,H*.82,u*.8,'#C8B49A')+P3.bush(W*.5,H*.86,u,'#9ED68A','#7CC07A')+P3.grass(W*.3,H*.97,u*1.4)+P3.grass(W*.56,H*.93,u*1.2)+P3.grass(W*.78,H*.95,u*1.3)+P3.fly(W*.55,H*.7,u,'#FFE27A')}),
 creek38:(W,H,u)=>({far:P3.bird(W*.3,H*.15,u)+P3.bird(W*.35,H*.12,u*.8),
  fg:P3.bridge(W*.72,H*.83,u*1.1)+P3.fern(W*.04,H*.98,u*1.3)+P3.fern(W*.96,H*.98,u*1.2,'#5FB46E')+P3.flowers(W*.32,H*.95,u)+P3.flowers(W*.86,H*.88,u*.9,1)+P3.mush(W*.42,H*.9,u)+P3.mush(W*.45,H*.92,u*.7,'#FFB38A')+P3.rock(W*.92,H*.82,u)+P3.drag(W*.56,H*.68,u*1.2)+P3.fly(W*.25,H*.8,u)}),
 camp40:(W,H,u)=>({far:'',
  fg:P3.mat(W*.62,H*.95,u*1.2)+P3.lantern(W*.55,H*.94,u)+P3.mush(W*.08,H*.93,u)+P3.mush(W*.1,H*.95,u*.7,'#FFB38A')+P3.flowers(W*.42,H*.97,u)+P3.flowers(W*.88,H*.95,u*.9,2)+P3.bag(W*.7,H*.93,u,'#7FB8FF')+P3.grass(W*.2,H*.98,u*1.4)}),
 sky51:(W,H,u)=>({far:P3.balloon(W*.2,H*.3,u*1.1,'#FFE27A')+P3.balloon(W*.62,H*.22,u*.9,'#9FD8F4')+P3.balloon(W*.8,H*.4,u*.7,'#C9B0FF')+P3.bird(W*.45,H*.12,u)+P3.bird(W*.5,H*.09,u*.8)+P3.bird(W*.3,H*.18,u*.7),fg:''}),
 spacebase:(W,H,u)=>({far:P3.bird(W*.45,H*.14,u)+P3.bird(W*.5,H*.11,u*.8),
  fg:P3.tree(W*.04,H*.99,u*1.1,'#8ED68A','#6CC07A')+P3.bush(W*.13,H*.99,u)+P3.flowers(W*.36,H*.98,u)+P3.flowers(W*.62,H*.99,u,2)+P3.bush(W*.96,H*.99,u*.9)}),
 biome54:(W,H,u)=>({far:'',
  fg:P3.dune(W*.06,H*.97,W*.12,H*.07,'#F2CE84')+P3.cactus(W*.2,H*.95,u*1.1)+P3.rock(W*.12,H*.98,u*.8,'#E0B888')
   +P3.acacia(W*.33,H*.8,u*.9)+P3.grass(W*.3,H*.96,u*1.3,'#8EC86A')+P3.grass(W*.44,H*.97,u*1.2,'#8EC86A')+P3.flowers(W*.38,H*.98,u*.8,1)
   +P3.fern(W*.53,H*.99,u*1.2)+P3.flowers(W*.66,H*.97,u*.8,0)+P3.fly(W*.6,H*.7,u,'#FFB38A')
   +P3.berg(W*.84,H*.9,u*1.2)+P3.snow(W*.8,H*.35,u)+P3.snow(W*.92,H*.5,u*1.2)+P3.snow(W*.86,H*.62,u*.8)})};
A27.ADD3=ADD3;A27.P3=P3;
const add3=(k,fn)=>function(W,H){let s=fn.apply(this,arguments);if(A27.off||!ADD3[k]||typeof s!=='string'||s.indexOf('a27fg')>=0)return s;try{W=W||800;H=H||400;if(W<H*1.2)return s;const u=Math.min(W/800,H/474)*1.6;const a=ADD3[k](W,H,u);
  if(a.far){const m=s.match(/^[\s\S]*?<\/defs>(?:\s*<rect x="-400[^>]*\/>)+/);if(m)s=m[0]+`<g class="a27far">${a.far}</g>`+s.slice(m[0].length);else s=s+`<g class="a27far">${a.far}</g>`}
  if(a.fg)s+=`<g class="a27fg">${a.fg}</g>`}catch(e){console.log('a27 add3',k,e)}return s};
try{Object.keys(ADD3).forEach(k=>{if(typeof CHBG[k]==='function'&&!CHBG[k].__a27){const f=add3(k,CHBG[k]);f.__a27=1;CHBG[k]=f}
  const R=window.RD40BG;if(R&&typeof R[k]==='function'&&!R[k].__a27){const f=add3(k,R[k]);f.__a27=1;R[k]=f}})}catch(e){console.log('a27 add3 inst',e)}

}catch(e){console.log('n27d_look',e)}}).toString()+')()')})();
