/* ---------- 9. 接上工具 ---------- */
C33.D=D;
// 圖層：list＝[{i,def,tag,fill,x0,y0,x1,y1,act}]；回傳每一層要插在第幾個元素的前面或後面（離線預覽也用這一段）
C33.plan=(list,w,h,lay)=>{const V=list.filter(e=>!e.def);const full=e=>e.x0<=-.3*w&&e.x1>=1.25*w;const sky=V.find(e=>!e.act&&e.y0<=2&&e.y1-e.y0>=.1*h&&full(e))||V[0];const out=[];
 const si=V.indexOf(sky);let bi=si;while(bi+1<V.length&&full(V[bi+1])&&!V[bi+1].act&&V[bi+1].y1<.97*h&&!(V[bi+1].tag==='path'&&V[bi+1].y1>=.97*h))bi++;
 let gi=lay.gy!=null?V.findIndex(e=>!e.act&&full(e)&&Math.abs(e.y0/h*400-lay.gy)<4&&e.y1>=.8*h):V.findIndex((e,j)=>j>si&&!e.act&&full(e)&&e.y0>=.3*h&&e.y0<=.9*h&&e.y1>=.97*h);let ge=gi;if(gi>=0)while(ge+1<V.length){const e=V[ge+1];if(!e.act&&e.y0>=V[gi].y0-3&&((full(e)&&e.y1>=.97*h&&e.y0<V[gi].y0+.04*h)||e.line||(full(e)&&e.y1-e.y0<12)||(/^(path|line)$/.test(e.tag)&&(!e.fill||e.fill==='none'))))ge++;else break}
 const near=b=>{let m=1e9,r=null;V.forEach(e=>{const d=Math.abs(e.x0/w*800-b[0])+Math.abs(e.y0/h*400-b[1])+Math.abs(e.x1/w*800-b[2])+Math.abs(e.y1/h*400-b[3]);if(d<m){m=d;r=e}});return m<60?r:null};
 if(lay.S)out.push([sky?sky.i:null,'after',lay.S]);if(lay.B)out.push([V[bi]?V[bi].i:null,'after',lay.B]);if(lay.g)out.push([gi>=0?V[gi].i:null,gi>=0?'before':'end',lay.g]);if(lay.G)out.push([gi>=0?V[ge].i:null,gi>=0?'after':'end',lay.G]);
 (lay.R||[]).forEach(([q,how,s])=>{if(!s)return;const e=q.b?near(q.b):q.f?(q.l?V.slice().reverse():V).find(e=>new RegExp(q.f).test(e.fill||'')):null;if(e)out.push([e.i,how,s]);else{C33.miss=C33.miss||[];C33.miss.push(JSON.stringify(q));}});
 [lay.E,lay.K,lay.F].forEach(s=>{if(s)out.push([null,'end',s])});return out};
C33.draw=(k,w,h,ctx)=>{const d=D[k];if(!d||!d.ex)return null;const P0=h>w;if(P0&&!d.port)return null;W=w;H=h;U=Math.min(w/800,h/450)/(8/9);if(P0)U=Math.min(w/330,h/640);DZ=null;if(d.dz){const s=Math.max(w,h)/800;DZ={s,x:(w-800*s)/2,y:h-400*s};U=s}LT=!!ctx.lite;A={id:ctx.id,defs:ctx.defs,has:ctx.has||{},X:ctx.X||{id:ctx.id,addDefs:ctx.defs},P:P0,stage:!!ctx.stage};const r=(P0?d.port:d.ex)(A);if(LT&&r)r.S=r.S||'';return r};
SCN.LIB.c33ex={fx:1,lite:1,f:(o,Z)=>{const m=/^c33kk(.*)$/.exec(Z.id('c33kk'));const k=o.k||(m?m[1]:'');if(window.__c33off)return null;const lay=C33.draw(k,Z.W,Z.H,{id:Z.id,defs:Z.addDefs,lite:Z.lite,X:Z,stage:(+SCN.__band||0)>0});if(!lay)return null;
 const list=Z.kids.map((e,i)=>{const def=Z.isDef(i);const b=def?null:Z.B(i);return b?{i,def,tag:e.tagName.toLowerCase(),fill:e.getAttribute('fill')||'',x0:b.x,y0:b.y,x1:b.x+b.w,y1:b.y+b.h,act:Z.actor(i)}:{i,def:true}});
 return C33.plan(list,Z.W,Z.H,lay).map(([i,how,s])=>[i==null?null:Z.kids[i],how,s])}};
// 太多小元素的場景（書架幾千本書）：連在一起、不會動的包成一組，工具才不會量幾千次
const pack=(str,keep)=>{const re=/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;let m,dep=0,s0=0;const L0=[];while((m=re.exec(str))){if(m[1]){dep--;if(dep===0)L0.push([s0,re.lastIndex,L0.t,L0.a]);continue}if(dep===0){s0=m.index;L0.t=m[2];L0.a=m[3]}if(m[4]){if(dep===0)L0.push([s0,re.lastIndex,m[2],m[3]])}else dep++}
 if(L0.length<300)return str;let out='',run=[];const num=(a,q)=>{const z=a.match(new RegExp('\\s'+q+'="(-?[\\d.]+)"'));return z?+z[1]:NaN};
 const small=e=>{const t=str.slice(e[0],e[1]);if(/^defs$/i.test(e[2])||/\sclass="/.test(t))return false;if(e[2]==='rect'){const w=num(e[3],'width'),h=num(e[3],'height');return w<60&&h<60}return t.length<420&&e[2]!=='g'&&!/url\(#/.test(e[3])&&e[2]!=='path'};
 const fl=()=>{if(run.length>6)out+='<g>'+run.map(e=>str.slice(e[0],e[1])).join('')+'</g>';else out+=run.map(e=>str.slice(e[0],e[1])).join('');run=[]};
 L0.forEach(e=>{if(small(e)){run.push(e);if(run.length>=160)fl()}else{fl();out+=str.slice(e[0],e[1])}});fl();return out};
C33.pack=pack;
const PM=new Map();
function pre(o,k){const f=o&&o[k];if(typeof f!=='function'||f.__c33||f.__s31)return false;const d=D[k];const g=function(w,h){let r=f.apply(this,arguments);if(typeof r!=='string'||SCN.on===false)return r;const mm=PM.get(r);if(mm)return mm;const r0=r;try{r=C32.flat(r.replace(/<(circle|ellipse|rect|path)(\s[^>]*?)\s(mask|clip-path)="([^"]+)"([^>]*?)\/>/g,'<g $3="$4"><$1$2$5/></g>'));   // 單一形狀直接帶遮罩（城堡的月亮）：外面包一層，放大的時候遮罩才會一起搬
  if(d.sub)d.sub.forEach(([a,b])=>{r=a.slice(0,3)==='re:'?r.replace(new RegExp(a.slice(3),'g'),b):r.split(a).join(b)});
  if(d.gr)Object.keys(d.gr).forEach(q=>{r=r.replace(new RegExp('(<(?:linear|radial)Gradient id="'+q+'"[^>]*>)[\\s\\S]*?(</(?:linear|radial)Gradient>)'),(m,a,b)=>a+d.gr[q].map((c,i,Z)=>`<stop offset="${i/(Z.length-1)}" stop-color="${c}"/>`).join('')+b)});
  if(d.pack)r=pack(r);const art=[];r=r.replace(/<svg [^>]*xMidYMid slice"[^>]*>[\s\S]*?<\/svg>/g,m=>{art.push(m);return `<g data-art="${art.length-1}"></g>`});   // 金框裡她塗的畫：顏色原封不動
  r=C32.vivid(k,r);if(art.length)r=r.replace(/<g data-art="(\d+)"><\/g>/g,(m,i)=>art[+i])}catch(e){console.log('n33c pre',k,e);r=r0}PM.set(r0,r);if(PM.size>8)PM.delete(PM.keys().next().value);return r};g.__c33=1;o[k]=g;return true}
C33.cfg=(k,d)=>{const c={auto:1,vivid:d.v||{s:1.12,g:1.28,b:1.2},light:d.light?{fx:d.light[0],fy:d.light[1],from:d.light[2]}:undefined,water:d.water?undefined:false,maxObjs:0,det:[]};if(d.t==='out')c.haze=false;   // 平的東西（步道、門、紅毯）不要自動加明暗；遠景自己畫，不再蓋霧
 if(d.t==='in'){c.indoor=1;c.wall=1;if(d.win)c.det.push(['c32win',0,0,{win:[d.win,[]],skew:.8,pa:.62,ph:.24,ba:.14}]);c.det.unshift(['c32wall',0,0,{}])}
 if(d.t==='nt'){c.night=1;c.glowR=230;c.det.push(['c32moon',0,0,d.moon||{a:.34}])}if(d.tex)c.tex=d.tex;if(d.o)Object.assign(c,d.o);if(!c.light)delete c.light;if(c.water===undefined)delete c.water;c.det=c.det.concat([['c33ex',0,0,{}]],d.det||[]);return c};
function inst(){let c=0;Object.keys(SCN.CFG).forEach(k=>{if(SCN.CFG[k]&&SCN.CFG[k].water===true)delete SCN.CFG[k].water});   // water:true 工具看不懂（第 2 章夜景版會整張退回舊圖）→ 改成自動找水面
 const CB=typeof CHBG!=='undefined'?CHBG:null;Object.keys(D).forEach(k=>{const d=D[k];if(d.main){const M=SCN.CFG[k];if(M&&!M.__c33){Object.defineProperty(M,'__c33',{value:1,enumerable:false});M.det=(M.det||[]).concat([['c33ex',0,0,{}]]);if(d.o)Object.assign(M,d.o)}c++;return}
  if(!SCN.CFG[k])SCN.CFG[k]=C33.cfg(k,d);[CB].concat((d.objs||[]).map(q=>window[q])).forEach(o=>{if(o&&pre(o,k)&&SCN.wrap(o,k))c++})});return c}
// 第 23 章闖關用的花園是很早以前存起來的舊圖（3.2 升級沒有套到）→ 改成每次拿現在升級好的
const gd23=()=>{try{const R=window.RD40BG;if(R&&typeof R.garden==='function'&&!R.garden.__c33&&typeof CHBG!=='undefined'&&CHBG.garden){const old=R.garden;const g=function(W,H){if(SCN.on===false)return old.apply(this,arguments);const v=window.__mkVeil;window.__mkVeil=1;try{let d=CHBG.garden(W,H);if(H>W)d+=`<rect x="-400" y="0" width="${W+800}" height="${H}" fill="#FFFFFF" opacity=".18"/>`;return d}finally{window.__mkVeil=v}};g.__c33=1;R.garden=g}}catch(e){console.log('n33c garden',e)}};
gd23();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',gd23);if(typeof window.addEventListener==='function')window.addEventListener('load',gd23);   // 舊的那一份是頁面載好才登記的，所以載好再換一次
C33.install=inst;C33.n=inst();
}catch(e){console.log('n33c',e);window.__c33err=String(e&&e.stack||e)}}).toString()+')()')})();
