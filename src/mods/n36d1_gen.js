/* ================= 3.4 迷宮大冒險：產生器（n36d1_gen.js，A34）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 純計算，不碰畫面。接在 n34d1_mazegen.js 後面，只加新的，不改 MZGEN33 原本的東西（五個地方一局三關的結果完全一樣）。
 * window.MZGEN36.make({cols,rows,floors,port,seed,gads:['spring','portal'],keys,friends,order,swap,gems,fun,big,want,maxOff}) → 迷宮，欄位跟 MZGEN33.make 一樣，多了：
 *   gads  這張迷宮的機關（主要的路上照順序都會經過）；must＝[{k,…}] 一定會經過的那幾個
 *   fl    每一層的範圍 [{x,y,w,h}]；兩層的時候放在同一張大格子裡（直的疊上下、橫的排左右），中間隔 gap 格全是空的
 *   stair 前面幾組 portals 是樓梯（0 或 2）；兩層：起點在一樓 → 上樓 → 二樓 → 下樓 → 小屋
 *   ord   照順序送東西：friends 的第幾位是第 1、2、3 位（沒有就 null）
 *   off   每一格離「主要的路」幾步；zone 每一格在第幾段（機關、門把迷宮分成一段一段）
 * 做法：先長一棵樹（兩層就兩棵，用樓梯接起來還是一棵樹），主要的路上挑幾個地方當關口：機關和鑰匙門。樹被關口切成一段一段，所以每一個關口都一定要經過。
 *   再在同一段裡多開幾條路，太深的死路打通，走錯了不用走很遠回來。
 * 檢查 check(m)：MZGEN33.check（每一種狀態都走過一遍：門、按鈕顏色、氣球）＋每個機關關起來就到不了小屋（真的會經過）＋樓梯對齊。 */
(function(G){'use strict';
const M0=G.MZGEN33||(typeof require!=='undefined'?require('./n34d1_mazegen.js'):null);if(!M0)return;
const {BIT,OPP,nb,dirOf,join,cut,deg,path,bfs,steps,runOf,isE,rngOf,longest,space}=M0;
/* 長出一棵樹：只在 ok(c) 的格子裡 */
function carve(m,R,br,st,cells){const n=m.cols*m.rows,In=new Uint8Array(n),last=new Int8Array(n).fill(-1),run=new Uint8Array(n);cells.forEach(c=>In[c]=1);const L=[cells[Math.floor(R()*cells.length)]];In[L[0]]=2;let k0=1;
 while(L.length){const i=R()<br?Math.floor(R()*L.length):L.length-1,c=L[i];const o=[];for(let d=0;d<4;d++){const x=nb(m,c,d);if(x<0||In[x]!==1)continue;let w=1;if(d===last[c])w=st?(run[c]>=5?.05:3.2):run[c]>=3?.08:run[c]>=2?.45:1.1;o.push([d,x,w])}
  if(!o.length){L.splice(i,1);continue}let t=0;for(const x of o)t+=x[2];t*=R();let k=0;while(k<o.length-1&&(t-=o[k][2])>0)k++;const [d,x]=o[k];m.open[c]|=BIT[d];m.open[x]|=BIT[OPP[d]];In[x]=2;k0++;last[x]=d;run[x]=d===last[c]?run[c]+1:1;L.push(x)}return k0===cells.length}
function one(o,R){const fw=o.cols,fh=o.rows,two=o.floors===2,gap=o.gap||4,port=o.port?1:0;const cols=two&&!port?fw*2+gap:fw,rows=two&&port?fh*2+gap:fh;
 const m={cols,rows,port,seed:o.seed,open:new Uint8Array(cols*rows),spring:[],portals:[],runs:[],gates:[],btn:[],gs:null,door:null,gads:o.gads.slice(),must:[],stair:0,ord:null,v36:1};
 m.fl=[{x:0,y:0,w:fw,h:fh}];if(two)m.fl.push(port?{x:0,y:fh+gap,w:fw,h:fh}:{x:fw+gap,y:0,w:fw,h:fh});
 m.gad=['slide','flow'].find(k=>o.gads.includes(k))||o.gads[0];   // 漂流和滑冰的畫法看 gad
 const n=cols*rows,pickI=k=>Math.floor(R()*k),pick=a=>a[pickI(a.length)],at=(f,x,y)=>(m.fl[f].y+y)*cols+m.fl[f].x+x;const X=c=>c%cols,Y=c=>c/cols|0,man=(a,b)=>Math.abs(X(a)-X(b))+Math.abs(Y(a)-Y(b));
 const flo=c=>{const x=X(c),y=Y(c);for(let i=0;i<m.fl.length;i++){const f=m.fl[i];if(x>=f.x&&x<f.x+f.w&&y>=f.y&&y<f.y+f.h)return i}return -1};
 const cellsOf=(f,no)=>{const r=[];for(let y=0;y<fh;y++)for(let x=0;x<fw;x++){const c=at(f,x,y);if(!no||!no.includes(c))r.push(c)}return r};
 const straight=o.gads.includes('slide'),br=o.br!=null?o.br:.3;
 // 起點、小屋：橫的從左到右、直的從下到上；兩層都在一樓
 if(port){m.start=at(0,pickI(fw),fh-1);m.goal=at(0,pickI(fw),0)}else{m.start=at(0,0,pickI(fh));m.goal=at(0,fw-1,pickI(fh))}
 const keep=new Set();   // 不能再多開路的格子
 const part=new Int8Array(n);   // 兩層的時候：0 一樓前半、1 二樓、2 一樓後半（多開的路、傳送門、氣球都不能跨過去，不然就不用走樓梯了）
 if(!two){if(!carve(m,R,br,straight,cellsOf(0)))return null}
 else{// 兩道樓梯：上下對齊、都在死路裡
  const pos=()=>[pickI(fw),pickI(fh)];const a=pos(),b=pos();const A0=at(0,...a),B0=at(0,...b),A1=at(1,...a),B1=at(1,...b);if(man(A0,B0)<Math.max(4,(fw+fh)*.36)||[A0,B0].some(c=>c===m.start||c===m.goal)||man(A0,m.start)<2||man(B0,m.goal)<2)return null;
  const leaf=(c,no)=>{const L=[0,1,2,3].map(d=>nb(m,c,d)).filter(x=>x>=0&&flo(x)===flo(c)&&!no.includes(x));if(!L.length)return false;join(m,c,pick(L));return true};
  for(const [f,z] of [[0,[A0,B0]],[1,[A1,B1]]]){if(!carve(m,R,br,straight,cellsOf(f,z)))return null;for(const c of z)if(!leaf(c,z))return null}
  // 一樓切成兩半：一半有起點和上樓的樓梯，一半有下樓的樓梯和小屋
  const p0=path(m,m.start,m.goal),pa=path(m,m.start,A0),pb=path(m,m.start,B0);if(!p0||!pa||!pb)return null;const ix=q=>{let i=0;while(i+1<p0.length&&i+1<q.length&&p0[i+1]===q[i+1])i++;return i};const ia=ix(pa),ib=ix(pb);if(ib-ia<1)return null;
  let bst=null;for(let i=ia;i<ib;i++){cut(m,p0[i],p0[i+1]);const D=bfs(m,m.start).D;let k=0;for(const c of cellsOf(0))if(D[c]>=0)k++;join(m,p0[i],p0[i+1]);const v=-Math.abs(k/(fw*fh)-.5)+R()*.1;if(!bst||v>bst.v)bst={i,v,k}}if(bst.k<7||fw*fh-bst.k<5)return null;cut(m,p0[bst.i],p0[bst.i+1]);{const D=bfs(m,m.start).D;cellsOf(0).forEach(c=>part[c]=D[c]>=0?0:2);cellsOf(1).forEach(c=>part[c]=1)}m.portals.push([A0,A1],[B0,B1]);m.stair=2;[A0,A1,B0,B1].forEach(c=>keep.add(c))}
 const p=path(m,m.start,m.goal);if(!p)return null;const len=p.length-1,N=two?fw*fh*2:n;if(len<(o.big?22:7))return null;
 const link=(a,b)=>m.portals.some(e=>isE(e,a,b));if(longest(m,p)>(straight?7:o.big?6:5))return null;
 const used=new Set([m.start,m.goal,...keep]);
 /* ----- 關口：照順序分在主要的路上 ----- */
 const g=o.gads.slice();if(!o.keepG)for(let i=g.length-1;i>0;i--){const j=pickI(i+1);[g[i],g[j]]=[g[j],g[i]]}
 let plan;const D=['door'];if(!g.length)plan=[[D[0],.42,.82]];   // 闖關裡的小迷宮：可以沒有機關
 else if(g.length===1&&!o.big)plan=[[g[0],.1,.5],[D[0],.45,.82]];
 else if(!o.big)plan=R()<.62?[[g[0],.08,.36],[g[1],.34,.6],[D[0],.58,.86]]:[[g[0],.08,.4],[D[0],.42,.64],[g[1],.66,.92]];
 else{const g3=pick(g.filter(k=>k!=='button'))||'spring';plan=R()<.5?[[g[0],.06,.24],[g[1]||g[0],.27,.46],[D[0],.5,.68],[g3,.72,.92]]:[[g[0],.06,.24],[D[0],.3,.5],[g[1]||g[0],.53,.7],[g3,.74,.93]]}
 const ch=[];let from=1;
 const segs=(lo,hi)=>{const r=[];for(let i=Math.max(1,lo);i<hi;i++)for(let k=3;k<=6&&i+k<Math.min(p.length-1,hi+4);k++){const q=p.slice(i,i+k+1);if(q.slice(1,-1).some(x=>deg(m,x)!==2||used.has(x))||used.has(q[0])||used.has(q[k])||q.some((x,j)=>j&&link(q[j-1],x))||straight&&q.some((x,j)=>j&&x-q[j-1]!==q[1]-q[0]))continue;r.push([i,k,q])}return r};
 for(const [k,a,b] of plan){const lo=Math.max(from,Math.round(len*a)),hi=Math.min(len-1,Math.round(len*b));if(k==='flow'||k==='slide'){const s=segs(lo,hi);if(!s.length)return null;s.sort((x,y)=>y[1]-x[1]+(R()-.5)*3);const [i,L,q]=s[0];ch.push({k,i,j:i+L,r:q});q.forEach(x=>{used.add(x);keep.add(x)});from=i+L+2}
  else{const c=[];for(let i=lo;i<=hi&&i+1<p.length-1;i++)if(!used.has(p[i])&&!used.has(p[i+1])&&!link(p[i],p[i+1]))c.push(i);if(!c.length)return null;const i=pick(c);ch.push({k,i,j:i+1,e:[p[i],p[i+1]]});used.add(p[i]);used.add(p[i+1]);from=i+2}}
 // 一段一段：從起點走，過一個關口就加一
 const zone=new Int16Array(n).fill(-1),blk=(a,b)=>ch.some(c=>c.e?isE(c.e,a,b):c.r.some((x,i)=>i&&isE([c.r[i-1],x],a,b)));const fill=(s,z)=>{const q=[s];zone[s]=z;let k=1;for(let i=0;i<q.length;i++)for(const [x] of steps(m,q[i]))if(zone[x]<0&&!blk(q[i],x)&&!ch.some(c=>c.r&&c.r.indexOf(x)>0&&c.r.indexOf(x)<c.r.length-1)){zone[x]=z;q.push(x);k++}return k};
 const zs=[fill(m.start,0)];ch.forEach((c,i)=>zs.push(fill(p[c.j],i+1)));if(zs.some((k,i)=>k<(o.big?6:i===zs.length-1?2:3)))return null;const di=ch.findIndex(c=>c.k==='door');m.door=ch[di].e;
 const nk=o.keys||2,nf=o.friends||2;const A=new Uint8Array(n);let fr=0;for(let c=0;c<n;c++)if(zone[c]>=0&&zone[c]<=di){A[c]=1;fr++}if(fr<nk+nf+4+di*2)return null;m.front=A;
 const sub=new Set();   // 藍門裡面
 for(let z=0;z<ch.length;z++){const c=ch[z];
  if(c.k==='spring'){cut(m,...c.e);m.spring.push(c.e.slice());m.must.push({k:'spring',i:m.spring.length-1})}
  else if(c.k==='portal'){cut(m,...c.e);const La=[],Lb=[];for(let x=0;x<n;x++){if(used.has(x)&&x!==c.e[0]&&x!==c.e[1]||keep.has(x)||zone[x]<0||deg(m,x)!==1||x===m.start||x===m.goal||ch.some((q,i)=>i!==z&&q.e&&q.e.includes(x)))continue;if(zone[x]===z)La.push(x);else if(zone[x]===z+1)Lb.push(x)}let b=null;for(const x of La)for(const y of Lb){const d=man(x,y);if(d<3||part[x]!==part[y]||x===m.start)continue;const v=Math.min(d,9)+R()*4;if(!b||v>b.v)b={x,y,v}}if(!b)return null;m.portals.push([b.x,b.y]);[b.x,b.y].forEach(x=>{used.add(x);keep.add(x)});m.must.push({k:'portal',i:m.portals.length-1})}
  else if(c.k==='button'){if(m.gates.length)return null;   // 只放一組按鈕（兩組同色的會互相影響）
   // 藍門：這一段裡旁邊的小岔路（裡面放寶物）；紅、藍按鈕都在兩道門外面
   const Z=[];for(let x=0;x<n;x++)if(zone[x]===z)Z.push(x);const inZ=new Set(Z),lk=new Set(ch.filter((q,i)=>i!==z&&q.e).flatMap(q=>q.e));const P=new Set(p);const flood=(s,no)=>{const S=new Set([s]),q=[s];for(let i=0;i<q.length;i++)for(const [y] of steps(m,q[i]))if(inZ.has(y)&&!S.has(y)&&!(q[i]===s&&y===no)){S.add(y);q.push(y)}return S};
   const B=[];for(const a of Z)if(!keep.has(a))for(let d=0;d<4;d++)if(m.open[a]&BIT[d]){const x=nb(m,a,d);if(!inZ.has(x)||P.has(x)||keep.has(x))continue;const S=flood(x,a);if(S.has(a)||S.has(m.start)||S.has(c.e[0])||[...S].some(y=>P.has(y)||keep.has(y)||lk.has(y)))continue;if(S.size>=2&&S.size<=Math.max(8,Z.length*.36))B.push([a,x,S])}
   if(!B.length)return null;B.sort((x,y)=>Math.abs(x[2].size-4)-Math.abs(y[2].size-4)+(R()-.5)*3);const be=B[0],In=be[2];const F=Z.filter(x=>!In.has(x)&&!used.has(x)&&x!==be[0]&&man(x,m.start)>1&&!keep.has(x));const offp=F.filter(x=>!P.has(x));let ok=null;
   for(let t=0;t<14&&!ok;t++){const rb=pick(offp.length&&t<9?offp:F);if(rb==null)break;const pr=path(m,rb,c.e[0]);const L=F.filter(x=>x!==rb&&man(x,rb)>1&&!pr.includes(x)&&!path(m,x,be[0]).includes(rb));if(L.length)ok=[rb,pick(L)]}if(!ok)return null;
   m.gates.push({e:c.e.slice(),k:'red'},{e:[be[0],be[1]],k:'blue'});m.btn.push([ok[0],'red'],[ok[1],'blue']);m.gs='blue';[be[0],be[1],...ok].forEach(x=>used.add(x));In.forEach(x=>{zone[x]=100;sub.add(x)});m.must.push({k:'button',i:0})}
  else if(c.k==='flow'||c.k==='slide'){m.runs.push(c.r);m.must.push({k:c.k,i:m.runs.length-1})}}
 const GS=m.gs;m.gs=null;   // 放東西的時候當作顏色門都開著
 // 旁邊的岔路再放一、兩段漂流（滑冰）
 if(m.runs.length){const dead=[];for(let c=0;c<n;c++)if(zone[c]>=0&&deg(m,c)===1&&!used.has(c))dead.push(c);const mx=m.runs.length+(o.big?2:N>70?1:0);const on=new Set(p);for(let t=0;t<24&&m.runs.length<mx&&dead.length;t++){const x=pick(dead),L=path(m,x,m.start);if(!L)continue;const j=L.findIndex(y=>on.has(y)),q=L.slice(0,Math.max(0,j+1)),c=[];for(let i=1;i<q.length;i++)for(let k=3;k<=5&&i+k<q.length;k++){const r=q.slice(i,i+k+1);if(r.slice(1,-1).some(y=>deg(m,y)!==2)||r.some(y=>used.has(y)||keep.has(y)||zone[y]!==zone[r[0]])||r.some((y,u)=>u&&link(r[u-1],y))||straight&&r.some((y,u)=>u&&y-r[u-1]!==r[1]-r[0]))continue;c.push(r)}if(c.length){const r=pick(c);m.runs.push(r);r.forEach(y=>{used.add(y);keep.add(y)})}}}
 /* ----- 多開幾條路：同一段裡面的。先打通太深的死路，再隨便開幾條 ----- */
 const offD=()=>{const on=new Int16Array(n).fill(-1),q=path(m,m.start,m.goal)||[];q.forEach(c=>on[c]=0);for(let i=0;i<q.length;i++)for(const [x] of steps(m,q[i]))if(on[x]<0){on[x]=on[q[i]]+1;q.push(x)}return on};
 const can=(a,b)=>b>=0&&zone[a]===zone[b]&&zone[a]>=0&&part[a]===part[b]&&!keep.has(a)&&!keep.has(b)&&!(m.open[a]&BIT[dirOf(m,a,b)])&&deg(m,a)<3&&deg(m,b)<3&&!m.spring.some(e=>isE(e,a,b))&&!m.gates.some(x=>isE(x.e,a,b));
 const L0=(path(m,m.start,m.goal)||p).length;const tryJ=(a,b,lo)=>{const q=path(m,a,b);if(!q||q.length<(lo||7))return false;join(m,a,b);const z=path(m,m.start,m.goal);if(!z||z.length<L0*(o.big?.8:.62)){cut(m,a,b);return false}return true};
 const MO=o.maxOff||6,no=new Set();for(let t=0;t<70;t++){const on=offD();let w=null;for(let a=0;a<n;a++)if(on[a]>MO)for(let d=0;d<4;d++){const b=nb(m,a,d);if(!can(a,b)||on[a]-on[b]<4||no.has(a*n+b))continue;const v=on[a]-on[b]+(deg(m,a)===1?2:0)+R()*2;if(!w||v>w.v)w={a,b,v}}if(!w)break;if(!tryJ(w.a,w.b,5))no.add(w.a*n+w.b)}
 const loops=Math.round(N/(o.big?20:26))+(o.loops||0);for(let t=0,k=0;t<90&&k<loops;t++){const a=pickI(n),b=nb(m,a,1+pickI(2));if(!can(a,b))continue;const q=path(m,a,b);if(!q||q.length<7||q.length>(o.big?19:15))continue;if(tryJ(a,b))k++}
 // 大迷宮有彈簧：再放一、兩組當捷徑
 if(m.gads.includes('spring')&&N>=100)for(let t=0,k=0;t<60&&k<(o.big?2:1);t++){const a=pickI(n),b=nb(m,a,1+pickI(2));if(b<0||zone[a]<0||zone[a]!==zone[b]||part[a]!==part[b]||m.open[a]&BIT[dirOf(m,a,b)]||used.has(a)||used.has(b)||keep.has(a)||keep.has(b))continue;const q=path(m,a,b);if(!q||q.length<9)continue;m.spring.push([a,b]);const z=path(m,m.start,m.goal);if(z.length<L0*.8){m.spring.pop();continue}used.add(a);used.add(b);k++}
 /* ----- 放東西 ----- */
 m.path=path(m,m.start,m.goal);m.len=m.path.length-1;const on=m.off=offD(),D0=bfs(m,m.start).D;const pg=new Float32Array(n).fill(-1);{// 每一格在路的前面還是後面（0～1）
  const q=m.path.slice();q.forEach((c,i)=>pg[c]=i/m.len);for(let i=0;i<q.length;i++)for(const [x] of steps(m,q[i]))if(pg[x]<0){pg[x]=pg[q[i]];q.push(x)}}
 const free=f=>{const r=[];for(let c=0;c<n;c++)if(zone[c]>=0&&!used.has(c)&&D0[c]>=2&&man(c,m.start)>=2&&!runOf(m,c)&&f(c))r.push(c);return r};const put=[];const cap=o.big?9:5;
 const take=(list,w)=>{let b=null;for(const c of list){let md=12;put.forEach(q=>{md=Math.min(md,flo(q)===flo(c)?man(q,c):12)});const v=R()*1.5+w(c)+Math.min(md,cap)*.9;if(!b||v>b.v)b={c,v}}if(!b)return null;used.add(b.c);put.push(b.c);return b.c};const DE=c=>deg(m,c)===1?1.6:0,far=o.far||3;
 // 鑰匙：都在門前面，離路不遠；大迷宮只放在門附近的那幾段
 m.keys=[];const pd=pg[m.door[0]],kz=c=>A[c]&&zone[c]!==100&&on[c]<=far&&(!o.big||pg[c]>=pd-.36);for(let i=0;i<nk;i++){const c=take(free(kz),c=>DE(c)+(on[c]>0?1:0)+(D0[c]>=4?.6:0));if(c==null)return null;m.keys.push(c)}
 // 朋友：分散在路的前、中、後
 m.friends=[];for(let i=0;i<nf;i++){const lo=(i+.12)/nf,hi=(i+1)/nf;const f=c=>zone[c]!==100&&on[c]<=far+1;let L=free(c=>f(c)&&pg[c]>=lo&&pg[c]<=hi);if(!L.length)L=free(f);const c=take(L,c=>DE(c)*1.4+(on[c]>0?1:0));if(c==null)return null;m.friends.push(c)}
 m.friends.sort((a,b)=>D0[a]-D0[b]);if(o.order){m.ord=m.friends.map((c,i)=>i);if(o.swap&&nf>1){const i=pickI(nf-1);[m.ord[i],m.ord[i+1]]=[m.ord[i+1],m.ord[i]]}}   // ord[i]＝第 i 位朋友是第幾個要送的
 // 驚喜：第一個在開頭幾步，其他分散
 m.fun={};const F=o.fun||[],near=m.path.filter((c,i)=>i>=2&&i<=6&&!used.has(c)&&man(c,m.start)>=2&&!runOf(m,c));let first=true;const mark=x=>{used.add(x);put.push(x)};
 F.forEach((f,i)=>{const N1=first&&near.filter(x=>!used.has(x)),slot=c=>F.length<2||pg[c]>=i/F.length-.1&&pg[c]<=(i+1)/F.length+.1;
  if(f==='hog'){const c=(N1&&N1.length?N1:m.path.filter(slot)).filter(x=>!used.has(x)&&!runOf(m,x)&&steps(m,x).length<=3&&!m.spring.some(e=>e.includes(x))&&x!==m.goal);if(c.length){const x=pick(c);mark(x);m.fun.hog=x;first=false}return}
  if(f==='balloon'){const c=(N1&&N1.length?N1:free(x=>A[x]&&on[x]>=0&&slot(x))).filter(x=>zone[x]!==100);let ok=null;for(let t=0;t<20&&c.length&&!ok;t++){const x=pick(c);const L=m.path.filter((y,j)=>A[y]&&!used.has(y)&&y!==x&&!runOf(m,y)&&part[y]===part[x]&&(!m.gates.length||zone[y]===zone[x])&&pg[y]>pg[x]&&(()=>{const q=path(m,x,y,1);return q&&q.length>=5&&q.length<=(o.big?20:99)})());if(L.length)ok=[x,L[L.length-1]]}if(ok){mark(ok[0]);m.fun.balloon=ok;first=false}return}
  if(N1&&N1.length){const x=pick(N1);m.fun[f]=x;mark(x);first=false;return}
  let L=free(x=>on[x]<=2&&zone[x]!==100&&slot(x));if(!L.length)L=free(x=>on[x]<=2&&zone[x]!==100);const x=take(L,q=>on[q]===0?1.2:0);if(x!=null)m.fun[f]=x});
 for(const f of F)if(m.fun[f]==null){const c=near.find(x=>!used.has(x))||free(x=>on[x]<=2)[0];if(c!=null){m.fun['_'+f]=c;used.add(c)}}
 m.gems=[];const ng=o.gems||3;if(sub.size){const q=[...sub].filter(c=>!used.has(c));if(!q.length)return null;const c=take(q,DE);m.gems.push(c)}while(m.gems.length<ng){const i=m.gems.length,L=free(c=>zone[c]!==100&&pg[c]>=(i-.2)/ng);const c=take(L.length?L:free(c=>zone[c]!==100),c=>DE(c)+(on[c]<=3?1:0));if(c==null)return null;m.gems.push(c)}
 m.gs=GS;m.zone=zone;
 /* ----- 好不好玩的分數 ----- */
 let mo=0,dead=0;for(let c=0;c<n;c++)if(on[c]>=0){mo=Math.max(mo,on[c]);if(deg(m,c)===1)dead++}m.maxOff=mo;const fork=m.path.filter(c=>deg(m,c)>2).length;m.forks=fork;m.tour=tour(m);if(m.tour<0||fork<2)return null;
 const T=o.tour||0;m.score=(T?-Math.abs(m.tour-T)/T*5:-Math.abs(m.len/N-(o.want||.34))/(o.want||.34)*3)+Math.min(fork,o.big?14:6)*.3-Math.max(0,mo-MO)*.5-Math.max(0,longest(m,m.path)-3)*.6-(deg(m,m.goal)>1?.5:0);return m}
/* 帶路的順序：鑰匙和最近的朋友（照順序送就是下一位），最後回小屋。回傳接下來要走的路 */
function next(m,a,st){const L=[];const w=m.friends.map((c,i)=>i).filter(i=>!st.got.has(i));if(m.ord){const i=w.sort((x,y)=>m.ord[x]-m.ord[y])[0];if(i!=null)L.push(m.friends[i])}else w.forEach(i=>L.push(m.friends[i]));if(m.door&&!st.open)L.push(m.keys[0]);let b=null;L.forEach(c=>{const q=path(m,a,c,!st.open);if(q&&(!b||q.length<b.length))b=q});if(b)return b;if(!L.length){const q=path(m,a,m.goal,!st.open);if(q)return q}const bt=m.btn.find(([,k])=>k!==m.gs);if(bt){const q=path(m,a,bt[0],!st.open);if(q)return q}return path(m,a,m.goal,!st.open)}
/* 每次都走對：從起點接完朋友、開門、回到小屋一共幾步（漂流的路照實際長度算） */
const stepLen=(m,a,b)=>{for(const r of m.runs)if(r[0]===a&&r[r.length-1]===b||r[0]===b&&r[r.length-1]===a)return r.length-1;return 1};
function tour(m){const st={got:new Set(),open:!m.door},gs=m.gs;let a=m.start,n=0;const B={};m.btn.forEach(([c,k])=>B[c]=k);if(m.gates.length&&!m.gs)m.gs='blue';for(let t=0;t<60;t++){const q=next(m,a,st);if(!q||q.length<2){if(a===m.goal&&st.got.size===m.friends.length){m.gs=gs;return n}m.gs=gs;return -1}let stop=false;for(let i=1;i<q.length&&!stop;i++){n+=stepLen(m,q[i-1],q[i]);a=q[i];if(B[a]&&B[a]!==m.gs){m.gs=B[a];stop=true}const f=m.friends.indexOf(a);if(f>=0&&!st.got.has(f)&&(!m.ord||m.ord[f]===st.got.size)){st.got.add(f);stop=true}if(a===m.keys[0]&&!st.open){st.open=true;stop=true}if(a===m.goal&&st.got.size===m.friends.length){m.gs=gs;return n}}}m.gs=gs;return -1}
/* 檢查：回傳錯誤清單（空的＝沒問題） */
function check(m){const e=M0.check(m);
 // 每一個主要的機關關起來，就到不了小屋（真的會經過）
 const gs=m.gs;m.gs=null;for(const q of m.must){let D;if(q.k==='spring'){const s=m.spring;m.spring=s.filter((x,i)=>i!==q.i);D=bfs(m,m.start).D;m.spring=s}else if(q.k==='portal'){const s=m.portals;m.portals=s.filter((x,i)=>i!==q.i);D=bfs(m,m.start).D;m.portals=s}else if(q.k==='button'){m.gs='blue';D=bfs(m,m.start).D;m.gs=null}else{const r=m.runs[q.i],a=r[1],b=m.open[a];m.open[a]=0;const s=m.runs;m.runs=s.filter((x,i)=>i!==q.i);const o2=[];for(let d=0;d<4;d++){const x=nb(m,a,d);if(x>=0&&m.open[x]&BIT[OPP[d]]&&(b&BIT[d])){m.open[x]&=~BIT[OPP[d]];o2.push([x,OPP[d]])}}D=bfs(m,m.start).D;m.open[a]=b;o2.forEach(([x,d])=>m.open[x]|=BIT[d]);m.runs=s}if(D[m.goal]>=0)e.push('可以不經過 '+q.k)}
 m.gs=gs;for(const k of m.gads)if(!m.must.some(q=>q.k===k))e.push('沒有用到 '+k);
 const fl=c=>m.fl.findIndex(f=>c%m.cols>=f.x&&c%m.cols<f.x+f.w&&(c/m.cols|0)>=f.y&&(c/m.cols|0)<f.y+f.h);
 for(let i=0;i<m.stair;i++){const [a,b]=m.portals[i];if(fl(a)!==0||fl(b)!==1)e.push('樓梯沒有連兩層');const p=m.fl[1];if((b%m.cols)-p.x!==a%m.cols||(b/m.cols|0)-p.y!==(a/m.cols|0))e.push('樓梯沒有對齊')}
 if(m.stair){const s=m.portals;for(let i=0;i<2;i++){m.portals=s.filter((x,j)=>j!==i);if(bfs(m,m.start).D[m.goal]>=0)e.push('可以不走樓梯 '+i);m.portals=s}}
 const z=[m.start,m.goal,...m.keys,...m.friends,...m.gems];if(z.some(c=>fl(c)<0))e.push('東西放在外面');if(m.ord&&[...m.ord].sort().some((x,i)=>x!==i))e.push('順序不對');if(tour(m)<0)e.push('照帶路的走不完');return e}
function make(o){o=Object.assign({cols:9,rows:6,seed:1,gads:['spring']},o);const R=rngOf((o.seed>>>0)*2654435761+o.cols*97+o.rows*31+(o.floors||1)*7+o.gads.join().length);let b=null,t=0,ok=0;const T=o.tries||(o.big?5:8),MX=o.big?900:700;for(let i=0;i<MX;i++){t++;const m=one(o,R);if(!m)continue;if((!b||m.score>b.score)){if(check(m).length)continue;b=m}if(++ok>=T)break}if(b)b.tries=t;return b}
/* ================= 三十關 =================
 * size：1～3 跟原本一局三關一樣大；M 比較大；F 兩層（每一層一個畫面）；B 大迷宮（鏡頭跟著走）；FB 大迷宮兩層
 * 地方：1～5 星光森林、6～10 珊瑚海底、11～15 糖果王國、16～20 冰雪樂園、21～25 星空雲朵、26～30 傍晚的森林（回家） */
const Q=(place,tone,gads,size,o)=>Object.assign({place,tone,gads:gads.split('+'),size,keys:3,friends:2,nfun:1},o||{});
const LEVELS=[0,
 Q('forest',0,'spring','1',{keys:2}),Q('forest',0,'portal','1',{keys:2}),Q('forest',1,'flow','2',{keys:2}),Q('forest',1,'spring','2'),Q('forest',0,'spring','B',{friends:3,nfun:4,tour:112}),
 Q('sea',0,'flow','1'),Q('sea',0,'spring','2'),Q('sea',1,'portal','2'),Q('sea',1,'flow','3',{friends:3,nfun:2}),Q('sea',0,'portal','B',{friends:3,nfun:4,tour:120}),
 Q('candy',0,'spring+flow','2'),Q('candy',0,'button+spring','2'),Q('candy',1,'button+flow','3',{nfun:2}),Q('candy',1,'spring+flow','3',{friends:3,nfun:2}),Q('candy',0,'button+spring','B',{friends:3,nfun:4,tour:128}),
 Q('ice',0,'slide+spring','2'),Q('ice',0,'spring+portal','3',{nfun:2}),Q('ice',1,'slide+portal','3',{nfun:2}),Q('ice',1,'slide+spring','M',{friends:3,nfun:2}),Q('ice',0,'slide+portal','B',{friends:3,nfun:4,tour:132}),
 Q('space',0,'portal+flow','3',{order:1,friends:2}),Q('space',0,'portal+spring','F',{floors:2,nfun:2}),Q('space',1,'flow+spring','M',{order:1,friends:3,nfun:2}),Q('space',1,'portal+flow','F',{floors:2,friends:3,nfun:2}),Q('space',0,'portal+spring','B',{order:1,friends:3,nfun:4,tour:138}),
 Q('forest',2,'spring+flow','M',{order:1,friends:3,nfun:2}),Q('forest',2,'portal+spring','F',{floors:2,friends:3,nfun:2}),Q('forest',2,'portal+flow','M',{order:1,swap:1,friends:3,nfun:2}),Q('forest',2,'spring+flow','F',{floors:2,order:1,friends:2,nfun:2}),Q('forest',2,'spring+portal','FB',{floors:2,order:1,friends:3,nfun:4,tour:150})];
LEVELS.forEach((q,i)=>{if(q){q.lv=i;q.big=q.size==='B'||q.size==='FB'?1:0}});
const DIM={land:{M:[14,9],F:[9,6],B:[20,14],FB:[14,10]},tport:{M:[10,13],F:[7,9],B:[14,19],FB:[11,13]},port:{M:[8,12],F:[6,8],B:[14,18],FB:[10,14]},wide:{M:[14,6],F:[9,5],B:[18,12],FB:[13,9]},sport:{M:[8,11],F:[6,7],B:[13,17],FB:[10,13]},swide:{M:[12,6],F:[9,5],B:[17,11],FB:[13,9]}};
const famOf=(w,h)=>w<h?(w>=700?'tport':h<600?'sport':'port'):(h>=500?'land':w<700?'swide':'wide');
const FUNS=['bunny','petal','balloon','hog','squirrel','rainbow','parade','flutter','chest','music'];
/* 這一關在這種畫面的設定（給 make） */
function spec(lv,fam,seed,fun){const q=LEVELS[lv],d=/^[123]$/.test(q.size)?M0.SIZE[fam][q.size-1]:DIM[fam][q.size];const port=/port/.test(fam)?1:0;return {cols:d[0],rows:d[1],floors:q.floors||1,gap:4,port,seed,gads:q.gads.slice(),keys:q.keys,friends:q.friends,order:q.order,swap:q.swap,gems:q.big?4:3,fun:fun||[],big:q.big,tour:q.tour,want:q.size==='1'?.36:.33,far:q.big?4:lv<3?2:3,maxOff:q.big?6:5}}
G.MZGEN36={make,one,check,tour,next,stepLen,carve,LEVELS,DIM,famOf,spec,FUNS};
if(typeof module!=='undefined'&&module.exports)module.exports=G.MZGEN36;
})(typeof window!=='undefined'?window:globalThis);
