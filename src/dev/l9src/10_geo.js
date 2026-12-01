/* ---------- 地圖、地球（大洲輪廓：Natural Earth 簡化，見檔頭） ---------- */
const GEO9=/*GEO9*/null;
const D2R=Math.PI/180;
const CONT9={as:{n:'亞洲',c:'#F7C873',d:'#E8A93E',lon:95,lat:45},eu:{n:'歐洲',c:'#B9A2F0',d:'#8E72D8',lon:18,lat:52},af:{n:'非洲',c:'#F5A66E',d:'#E07E3C',lon:20,lat:4},na:{n:'北美洲',c:'#8FD68A',d:'#5DB45A',lon:-100,lat:45},
 sa:{n:'南美洲',c:'#F49AC1',d:'#E06A9E',lon:-60,lat:-16},oc:{n:'大洋洲',c:'#FF9C8A',d:'#F06A55',lon:138,lat:-25},an:{n:'南極洲',c:'#F2F8FF',d:'#C8DDF2',lon:0,lat:-82}};
const OCN9={pa:{n:'太平洋',lon:-160,lat:4,mx:205},at:{n:'大西洋',lon:-35,lat:18,mx:325},io:{n:'印度洋',lon:78,lat:-22,mx:78},ar:{n:'北極海',lon:0,lat:78,mx:90},so:{n:'南冰洋',lon:0,lat:-62,mx:150}};
const OCI=['pa','at','io','ar','so'];
const TWC=[121,23.7],TWK=2.6;   // 台灣：放大 2.6 倍畫，手指才點得到
const ringsLL=k=>(GEO9.cont[k]||[]).map(r=>{const a=[];for(let i=0;i<r.length;i+=2)a.push([r[i]/2,r[i+1]/2]);return a});
const RINGS={};Object.keys(CONT9).forEach(k=>RINGS[k]=ringsLL(k));
const TWR=(()=>{const t=GEO9.tw,a=[];for(let i=0;i<t.length;i+=2)a.push([TWC[0]+(t[i]-TWC[0])*TWK,TWC[1]+(t[i+1]-TWC[1])*TWK]);return a})();
let OCG=null;const ocAt=(lon,lat)=>{if(!OCG){OCG=new Int8Array(360*180);GEO9.ocean.split('|').forEach((row,j)=>{let i=0;row.split(',').forEach(run=>{const [n,l]=run.split('.');const nn=parseInt(n,36),ll=+l;for(let k=0;k<nn;k++)OCG[j*360+i+k]=ll;i+=nn})})}
 lon=((lon+180)%360+360)%360-180;const i=Math.min(359,Math.max(0,Math.floor(lon+180))),j=Math.min(179,Math.max(0,Math.floor(90-lat)));return OCI[OCG[j*360+i]]||'pa'};
/* 平面地圖：x＝經度＋26（太平洋在中間），y＝84－緯度；viewBox 0 0 376 168 */
const MX=lon=>lon+26,MY=lat=>84-Math.max(-84,Math.min(84,lat));
const MW=376,MH=168;
const pathFlat=r=>'M'+r.map(([x,y])=>MX(x).toFixed(1)+' '+MY(y).toFixed(1)).join('L')+'Z';
const ANB=()=>{const b=GEO9.anb.map(v=>Math.max(v/2,-71));return 'M0 '+MH+' '+b.map((v,i)=>'L'+Math.min(MW,i*5).toFixed(1)+' '+MY(v).toFixed(1)).join('')+'L'+MW+' '+MH+'Z'};
const FLAT={};Object.keys(CONT9).forEach(k=>FLAT[k]=k==='an'?ANB():RINGS[k].map(pathFlat).join(''));
const TWFLAT=pathFlat(TWR);
const lonU=(lon)=>{let x=lon;while(x<-26)x+=360;while(x>350)x-=360;return x};   // 經度換到地圖的範圍
const star=(x,y,r,fill='#FFE27A',extra='')=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*D2R,rr=i%2?r*.46:r;d+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(2)+' '+(y+rr*Math.sin(a)).toFixed(2)}return `<path d="${d}Z" fill="${fill}" ${extra}/>`};
// o：{only:[洲] 只畫這些（其他畫淡）, outline:[洲] 畫虛線輪廓, hide:[洲], tw:true, oceans:true 寫洋名, grid:true}
function mapSVG(o={}){const g=uid(),h=uid();const ks=Object.keys(CONT9);
 let s=`<svg class="s9map" viewBox="0 0 ${MW} ${MH}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBF5"/><stop offset="1" stop-color="#3E93E0"/></linearGradient>
  <radialGradient id="${h}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect x="0" y="0" width="${MW}" height="${MH}" rx="10" fill="url(#${g})"/>`;
 // 淡淡的波浪
 for(let i=0;i<9;i++){const x=20+((i*83)%340),y=18+((i*47)%130);s+=`<path d="M${x} ${y} q4 -3 8 0 t8 0" stroke="#fff" stroke-width="1" fill="none" opacity=".35"/>`}
 ks.forEach(k=>{if(o.hide&&o.hide.includes(k))return;const C=CONT9[k];const dim=o.only&&!o.only.includes(k);
  if(o.outline&&o.outline.includes(k)){s+=`<path class="s9ol" data-k="${k}" d="${FLAT[k]}" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-width=".9" stroke-dasharray="3 2.4" stroke-linejoin="round"/>`;return}
  s+=`<path class="s9ct" data-k="${k}" d="${FLAT[k]}" fill="${dim?'#DDE7EF':C.c}" ${k==='an'?'':''} stroke="${dim?'#C8D4DE':C.d}" stroke-width=".5" stroke-linejoin="round"/>`});
 if(o.tw!==false&&!(o.hide&&o.hide.includes('as'))&&!(o.outline&&o.outline.includes('as')))s+=twMark();
 if(o.oceans)OCI.forEach(k=>{const O=OCN9[k];s+=`<text class="s9on" x="${O.mx}" y="${MY(O.lat)+3}" text-anchor="middle">${O.n}</text>`});
 s+=`<rect x="0" y="0" width="${MW}" height="${MH}" rx="10" fill="url(#${h})" pointer-events="none"/></svg>`;return s}
const twMark=(big)=>`<g class="s9tw"><path d="${TWFLAT}" fill="#8FE08A" stroke="#fff" stroke-width=".8"/>${star(MX(TWC[0])+5.5,MY(TWC[1])-4.5,3.4,'#FFE27A','stroke="#E8A93E" stroke-width=".5"')}</g>`;
// 平面地圖上的點 → 洲／洋／台灣
function pip(x,y,r){let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [xi,yi]=r[i],[xj,yj]=r[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function whatAt(lon,lat){for(const k of Object.keys(CONT9)){if(k==='an'){const b=Math.max(GEO9.anb[Math.max(0,Math.min(GEO9.anb.length-1,Math.round((lonU(lon)+26)/5)))]/2,-71);if(lat<-58&&lat<b+.8)return k;continue}
  for(const r of RINGS[k]){const xs=lonU(lon);const r2=r;let hit=pip(xs,lat,r2)||pip(xs-360,lat,r2)||pip(xs+360,lat,r2);if(hit)return k}}return ocAt(lon,lat)}
// 螢幕座標 → 地圖上的經緯度
function svgLL(svg,cx,cy){try{const p=svg.createSVGPoint();p.x=cx;p.y=cy;const q=p.matrixTransform(svg.getScreenCTM().inverse());return [q.x-26,84-q.y,q.x,q.y]}catch(e){return null}}
function mapPick(svg,cx,cy,twPx=24){const ll=svgLL(svg,cx,cy);if(!ll)return null;
 // 台灣：點在島上或旁邊一點點（twPx 個螢幕點）都算
 try{const m=svg.getScreenCTM();const tx=m.a*MX(TWC[0])+m.e,ty=m.d*MY(TWC[1])+m.f;if(Math.hypot(cx-tx,cy-ty)<twPx)return 'tw'}catch(e){}
 return whatAt(ll[0],ll[1])}
// 某個地方在螢幕上的位置（給測試、提示用）
function mapXY(svg,k){const m=svg.getScreenCTM();let x,y;if(k==='tw'){x=MX(TWC[0]);y=MY(TWC[1])}else if(CONT9[k]){const C=CONT9[k];x=MX(lonU(C.lon));y=MY(k==='an'?-76:C.lat);if(k==='eu'){x=MX(20);y=MY(50)}if(k==='na'){x=MX(lonU(-100));y=MY(42)}if(k==='as'){x=MX(95);y=MY(50)}}
 else if(OCN9[k]){x=OCN9[k].mx;y=MY(OCN9[k].lat)}else return null;return {x:m.a*x+m.e,y:m.d*y+m.f}}

/* 地球（正射投影）：l0 中心經度、t0 往北傾斜的角度；太陽在左邊，左半邊白天、右半邊晚上 */
function proj(lon,lat,l0,t0){const la=lat*D2R,dl=(lon-l0)*D2R,ct=Math.cos(t0*D2R),st=Math.sin(t0*D2R),cl=Math.cos(la);
 return [cl*Math.sin(dl),ct*Math.sin(la)-st*cl*Math.cos(dl),st*Math.sin(la)+ct*cl*Math.cos(dl)]}
function ringG(r,l0,t0,R){let d='',vis=0;for(let i=0;i<r.length;i++){let [x,y,z]=proj(r[i][0],r[i][1],l0,t0);if(z<0){const h=Math.hypot(x,y)||1;x/=h;y/=h}else vis++;d+=(i?'L':'M')+(x*R).toFixed(1)+' '+(-y*R).toFixed(1)}return vis?d+'Z':''}
// 地球元件：mkGlobe(host,{lon,tilt,night,onRot,onEnd,drag,size}) → {set(l),lon(),xyz(lon,lat),mark(id,lon,lat,html),svg,el}
function mkGlobe(host,o={}){const R=100,t0=o.tilt==null?14:o.tilt;let l0=o.lon==null?121:o.lon;const g=uid(),hl=uid(),nt=uid(),cp=uid();
 const el=document.createElement('div');el.className='s9globe'+(o.cls?' '+o.cls:'');
 el.innerHTML=`<svg viewBox="-112 -112 224 224" aria-hidden="true"><defs><radialGradient id="${g}" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#7FD0FA"/><stop offset="1" stop-color="#2F7FD8"/></radialGradient>
  <radialGradient id="${hl}" cx=".3" cy=".28" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="${nt}" x1="-14" y1="0" x2="16" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#16124A" stop-opacity="0"/><stop offset="1" stop-color="#16124A" stop-opacity=".62"/></linearGradient>
  <clipPath id="${cp}"><circle r="${R}"/></clipPath></defs>
  <circle r="${R+7}" fill="#FFF6C8" opacity="${o.night===false?0:.0}" class="s9gh"/>
  <circle r="${R}" fill="url(#${g})"/><g class="s9gc"></g><g class="s9gm"></g>
  ${o.night===false?'':`<g clip-path="url(#${cp})"><rect x="-120" y="-120" width="240" height="240" fill="url(#${nt})"/>${[[40,-60],[66,-20],[30,30],[72,40],[50,70],[20,-30]].map(([x,y])=>star(x,y,2.6,'#FFF6C8','opacity=".85"')).join('')}</g>`}
  <circle r="${R}" fill="url(#${hl})" pointer-events="none"/></svg>`;
 host.appendChild(el);const svg=el.querySelector('svg'),gc=el.querySelector('.s9gc'),gm=el.querySelector('.s9gm');const marks={};
 const draw=()=>{let s='';Object.keys(CONT9).forEach(k=>{const C=CONT9[k];const hi=o.hi&&o.hi.includes(k);const d=RINGS[k].map(r=>ringG(r,l0,t0,R)).join('');if(d)s+=`<path data-k="${k}" d="${d}" fill="${o.dim&&!hi&&o.dim.includes(k)?'#DDE7EF':C.c}" stroke="${C.d}" stroke-width=".6" stroke-linejoin="round"/>`});
  const tw=ringG(TWR,l0,t0,R);if(tw&&proj(TWC[0],TWC[1],l0,t0)[2]>0){const [x,y]=proj(TWC[0],TWC[1],l0,t0);s+=`<g class="s9twg"><path d="${tw}" fill="#8FE08A" stroke="#fff" stroke-width=".9"/>${star(x*R+8,-y*R-6,4.6,'#FFE27A','stroke="#E8A93E" stroke-width=".6"')}</g>`}
  gc.innerHTML=s;
  Object.values(marks).forEach(m=>{const [x,y,z]=proj(m.lon,m.lat,l0,t0);m.g.setAttribute('transform',`translate(${(x*R).toFixed(1)} ${(-y*R).toFixed(1)})`);m.g.style.display=z>.05?'':'none'})};
 const api={el,svg,R,lon:()=>l0,set(l){l0=((l%360)+540)%360-180;draw();if(o.onRot)o.onRot(l0)},xyz:(lon,lat)=>proj(lon,lat,l0,t0),
  mark(id,lon,lat,html){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=html;gm.appendChild(g);marks[id]={g,lon,lat};draw();return g},
  unmark(id){if(marks[id]){marks[id].g.remove();delete marks[id]}},redraw:draw,
  // 螢幕位置（測試、提示用）
  screenOf(lon,lat){const [x,y]=proj(lon,lat,l0,t0);const r=svg.getBoundingClientRect();const k=r.width/224;return {x:r.left+r.width/2+x*R*k,y:r.top+r.height/2-y*R*k}},
  tapDist(cx,cy,lon,lat){const [x,y,z]=proj(lon,lat,l0,t0);if(z<.1)return Infinity;const p=api.screenOf(lon,lat);return Math.hypot(cx-p.x,cy-p.y)},
  spinTo(target,ms=700){return new Promise(res=>{const a=l0;let d=((target-a)%360+540)%360-180;if(RM()||ms<=0){api.set(a+d);return res()}const t1=performance.now();const st=n=>{const k=Math.min(1,(n-t1)/ms);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;api.set(a+d*e);if(k<1)requestAnimationFrame(st);else res()};requestAnimationFrame(st)})}};
 if(o.drag!==false){let dn=null;svg.style.touchAction='none';
  svg.addEventListener('pointerdown',e=>{api.lastMoved=false;if(S.lock&&S.screen==='stage')return;if(o.canDrag&&!o.canDrag())return;dn={id:e.pointerId,x:e.clientX,l:l0,mv:0,cap:0}});
  svg.addEventListener('pointermove',e=>{if(!dn||e.pointerId!==dn.id)return;const r=svg.getBoundingClientRect();const k=224/r.width;const dx=(e.clientX-dn.x)*k;if(Math.abs(dx)>3&&!dn.mv){dn.mv=1;try{svg.setPointerCapture(e.pointerId)}catch(_){}}if(dn.mv)api.set(dn.l-dx/R/D2R*.9)});
  const up=(e,c)=>{if(!dn||e.pointerId!==dn.id)return;const mv=dn.mv;dn=null;api.lastMoved=!!mv;if(!c&&o.onEnd)o.onEnd(mv,e)};
  svg.addEventListener('pointerup',e=>up(e,0));svg.addEventListener('pointercancel',e=>up(e,1))}
 draw();return api}
