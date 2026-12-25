/* ================= 3.3 星光迷宮：產生器（n34d1_mazegen.js，D33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 純計算，不碰畫面。window.MZGEN33.make({cols,rows,seed,port,level,keys,friends,gems,fun}) → 迷宮；同一個 seed 每次都一樣。
 *   cell＝r*cols+c；open[cell] 位元：1 上、2 右、4 下、8 左（通的）；spring＝[[a,b],…] 兩格中間是樹籬、兩邊各有一朵彈簧蘑菇（兩個方向都能跳）
 *   機關（gad）：spring 跳過一道牆；portal＝m.portals [[a,b]] 兩個死路互通，走進去就到另一頭；slide／flow＝m.runs [[格子…]] 走進去一路滑（漂）到另一頭，中間不停；
 *     button＝m.gates [{e:[a,b],k}]＋m.btn [[格子,k]]，踩紅按鈕紅門開、藍門關（m.gs＝現在開著的顏色）。按鈕都在兩道門的外面，所以不會被關在裡面。
 *   door＝[a,b] 鑰匙門擋住的那條路；keys＝[對的, 錯的, …] 都在門的前面；friends、gems、fun＝{hog,balloon,bunny,petal,…} 放在哪一格
 * 保證：一定走得到小屋；門前一定拿得到每一把鑰匙；彈簧兩邊都能跳、氣球只會載到同一邊，不會卡住（check() 驗證，測試 qa/v33/d33/sim_gen.js 每種大小 1 萬張）。 */
(function(G){'use strict';
const DX=[0,1,0,-1],DY=[-1,0,1,0],BIT=[1,2,4,8],OPP=[2,3,0,1];
const rngOf=s=>{let a=s>>>0;return ()=>{a=a+0x6D2B79F5>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const nb=(m,c,d)=>{const x=c%m.cols+DX[d],y=(c/m.cols|0)+DY[d];return x<0||y<0||x>=m.cols||y>=m.rows?-1:y*m.cols+x};
const dirOf=(m,a,b)=>{for(let d=0;d<4;d++)if(nb(m,a,d)===b)return d;return -1};
const cut=(m,a,b)=>{const d=dirOf(m,a,b);m.open[a]&=~BIT[d];m.open[b]&=~BIT[OPP[d]]},join=(m,a,b)=>{const d=dirOf(m,a,b);m.open[a]|=BIT[d];m.open[b]|=BIT[OPP[d]]};
const isE=(e,a,b)=>e&&(e[0]===a&&e[1]===b||e[0]===b&&e[1]===a);
/* 這一格走得到的隔壁：[格子, 怎麼去]；0 走、1 跳、2 傳送、3 滑或漂；shut＝鑰匙門還關著。m.gs 是現在開著的顏色門（沒有就都開） */
const runOf=(m,c)=>{if(!m.runs)return null;for(const r of m.runs){const i=r.indexOf(c);if(i>0&&i<r.length-1)return r}return null};
const gateShut=(m,a,b)=>!!(m.gates&&m.gs&&m.gates.some(g=>g.k!==m.gs&&isE(g.e,a,b)));
function steps(m,c,shut){const o=[];for(let d=0;d<4;d++){if(!(m.open[c]&BIT[d]))continue;const n=nb(m,c,d);if(n<0||shut&&isE(m.door,c,n)||m.gates&&gateShut(m,c,n))continue;if(m.runs&&m.runs.length){const r=runOf(m,n);if(r){if(r[0]===c&&r[1]===n)o.push([r[r.length-1],3]);else if(r[r.length-1]===c&&r[r.length-2]===n)o.push([r[0],3]);continue}}o.push([n,0])}
 for(const e of m.spring){if(e[0]===c)o.push([e[1],1]);else if(e[1]===c)o.push([e[0],1])}if(m.portals)for(const e of m.portals){if(e[0]===c)o.push([e[1],2]);else if(e[1]===c)o.push([e[0],2])}return o}
function bfs(m,from,shut,stop){const n=m.cols*m.rows,D=new Int16Array(n).fill(-1),P=new Int16Array(n).fill(-1);const q=[from];D[from]=0;for(let i=0;i<q.length;i++){const c=q[i];if(c===stop)break;if(stop!=null&&stop.has&&stop.has(c)){P.hit=c;break}for(const [x] of steps(m,c,shut))if(D[x]<0){D[x]=D[c]+1;P[x]=c;q.push(x)}}return {D,P}}
function path(m,a,b,shut){const {D,P}=bfs(m,a,shut,b);if(D[b]<0)return null;const o=[b];while(o[0]!==a)o.unshift(P[o[0]]);return o}
const deg=(m,c)=>{let n=0;for(let d=0;d<4;d++)if(m.open[c]&BIT[d])n++;return n};
/* 長出一棵樹：多半往前鑽、有時候從別的地方分岔；盡量不要一直走直的 */
function carve(m,R,br,st){const n=m.cols*m.rows,seen=new Uint8Array(n),last=new Int8Array(n).fill(-1),run=new Uint8Array(n);const L=[Math.floor(R()*n)];seen[L[0]]=1;
 while(L.length){const i=R()<br?Math.floor(R()*L.length):L.length-1,c=L[i];const o=[];for(let d=0;d<4;d++){const x=nb(m,c,d);if(x<0||seen[x])continue;let w=1;if(d===last[c])w=st?(run[c]>=5?.05:3.2):run[c]>=3?.08:run[c]>=2?.45:1.1;o.push([d,x,w])}
  if(!o.length){L.splice(i,1);continue}let t=0;for(const x of o)t+=x[2];t*=R();let k=0;while(k<o.length-1&&(t-=o[k][2])>0)k++;const [d,x]=o[k];m.open[c]|=BIT[d];m.open[x]|=BIT[OPP[d]];seen[x]=1;last[x]=d;run[x]=d===last[c]?run[c]+1:1;L.push(x)}}
function longest(m,p){let b=1,k=1;for(let i=2;i<p.length;i++){if(p[i]-p[i-1]===p[i-1]-p[i-2])k++;else k=1;b=Math.max(b,k)}return b}
function one(o,R){const m={cols:o.cols,rows:o.rows,seed:o.seed,open:new Uint8Array(o.cols*o.rows),spring:[],portals:[],runs:[],gates:[],btn:[],gs:null,door:null,gad:o.gad||'spring'};const n=m.cols*m.rows;const pickI=k=>Math.floor(R()*k),pick=a=>a[pickI(a.length)];
 carve(m,R,o.br!=null?o.br:.3,m.gad==='slide');const LMAX=m.gad==='slide'?7:5;
 // 起點、小屋：橫的從左到右、直的從下到上
 if(o.port){m.start=(m.rows-1)*m.cols+pickI(m.cols);m.goal=pickI(m.cols)}else{m.start=pickI(m.rows)*m.cols;m.goal=pickI(m.rows)*m.cols+m.cols-1}
 const p=path(m,m.start,m.goal);const len=p.length-1;const want=n*(o.want||.36);const fork=p.slice(1,-1).filter(c=>deg(m,c)>2).length;const dead=[];for(let c=0;c<n;c++)if(deg(m,c)===1&&c!==m.start&&c!==m.goal)dead.push(c);
 m.score=-Math.abs(len-want)/want*3+Math.min(fork,6)*.5-Math.max(0,longest(m,p)-3)*.8+Math.min(dead.length,n/6)*.05-(deg(m,m.goal)>1?.6:0)-(deg(m,m.start)>2?.3:0);
 if(len<6||fork<2||longest(m,p)>LMAX)return null;
 // 鑰匙門：路的後半段；門前要夠大，門後也要有一點路
 const side=(a,b)=>{const s=new Uint8Array(n),q=[a];s[a]=1;for(let i=0;i<q.length;i++)for(let d=0;d<4;d++)if(m.open[q[i]]&BIT[d]){const x=nb(m,q[i],d);if(s[x]||q[i]===a&&x===b)continue;s[x]=1;q.push(x)}return [s,q.length]};
 const nk=o.keys||2;let best=null;
 for(let i=Math.max(3,Math.round(len*.45));i<=Math.min(len-2,Math.round(len*.82));i++){const [s,k]=side(p[i],p[i+1]);if(k<nk+(o.friends||2)+4||n-k<3)continue;const v=R()*2+(k/n>.45?1:0)+(n-k>=5?1:0);if(!best||v>best.v)best={i,s,v}}
 if(!best)return null;m.door=[p[best.i],p[best.i+1]];const A=best.s;m.front=A;   // A＝門前面那一邊
 // 機關：一定會經過的那一個放在門前面的路上
 const used=new Set([m.start,m.goal,m.door[0],m.door[1]]);const man=(a,b)=>Math.abs(a%m.cols-b%m.cols)+Math.abs((a/m.cols|0)-(b/m.cols|0));
 const comp=a=>{const s=new Uint8Array(n),q=[a];s[a]=1;for(let i=0;i<q.length;i++)for(let d=0;d<4;d++)if(m.open[q[i]]&BIT[d]){const x=nb(m,q[i],d);if(!s[x]){s[x]=1;q.push(x)}}return s};
 const early=c=>{const lo=c.filter(i=>i<=Math.max(2,best.i*.6));return pick(lo.length?lo:c)};let must=()=>true;const keep=new Set();   // keep：不能再多開路的格子
 if(m.gad==='spring'){const c=[];for(let i=1;i<best.i-1;i++){if(used.has(p[i])||used.has(p[i+1]))continue;c.push(i)}if(!c.length)return null;const i=early(c);cut(m,p[i],p[i+1]);m.spring.push([p[i],p[i+1]]);used.add(p[i]);used.add(p[i+1]);const E=m.spring[0];must=z=>z.some((c,i)=>i&&isE(E,z[i-1],c))}
 else if(m.gad==='portal'){const c=[];for(let i=1;i<best.i-1;i++)c.push(i);let ok=null;for(let t=0;t<6&&c.length&&!ok;t++){const i=c.splice(pickI(c.length),1)[0];cut(m,p[i],p[i+1]);const S=comp(m.start);const La=[],Lb=[];for(let x=0;x<n;x++){if(!A[x]||used.has(x)||deg(m,x)!==1)continue;(S[x]?La:Lb).push(x)}let b=null;for(const x of La)for(const y of Lb){const d=man(x,y);if(d<3)continue;const v=Math.min(d,7)+R()*4;if(!b||v>b.v)b={x,y,v}}if(b)ok=[b.x,b.y];else join(m,p[i],p[i+1])}if(!ok)return null;m.portals.push(ok);ok.forEach(x=>{used.add(x);keep.add(x)});must=z=>z.some((c,i)=>i&&isE(ok,z[i-1],c))}
 else if(m.gad==='slide'||m.gad==='flow'){const runs=[],P0=p.slice(0,best.i+1);const lo=m.gad==='slide'?3:3,hi=m.gad==='slide'?6:6;const find=(L,mx)=>{const o=[];for(let i=1;i<L.length;i++)for(let k=lo;k<=hi&&i+k<L.length;k++){const r=L.slice(i,i+k+1);if(r.slice(1,-1).some(x=>deg(m,x)!==2||used.has(x))||used.has(r[0])||used.has(r[k])||m.gad==='slide'&&r.some((x,q)=>q&&x-r[q-1]!==r[1]-r[0]))continue;o.push(r)}return o};
  const c=find(P0);if(!c.length)return null;c.sort((a,b)=>b.length-a.length+(R()-.5)*1.4);const r=c[0];m.runs.push(r);r.forEach(x=>{used.add(x);keep.add(x)});
  // 別的地方再放一兩段
  for(let t=0;t<30&&m.runs.length<(n>70?3:2);t++){const x=pickI(n);if(!dead.includes(x))continue;const L=path(m,x,m.start);const q=L&&find(L.slice(0,Math.max(0,L.findIndex(y=>p.includes(y))+1))).filter(r=>r.every(y=>A[y]===A[r[0]]));if(q&&q.length){const r=pick(q);m.runs.push(r);r.forEach(x=>{used.add(x);keep.add(x)})}}}
 else if(m.gad==='button'){const c=[];for(let i=Math.max(2,Math.round(best.i*.4));i<best.i-1;i++)if(!used.has(p[i])&&!used.has(p[i+1]))c.push(i);if(!c.length)return null;const gi=pick(c),ge=[p[gi],p[gi+1]];cut(m,...ge);const S=comp(m.start);join(m,...ge);
  // 藍門：旁邊的一條小岔路（裡面放寶物）
  const B=[];for(let i=1;i<=gi;i++)for(let d=0;d<4;d++)if(m.open[p[i]]&BIT[d]){const x=nb(m,p[i],d);if(p.includes(x)||!S[x])continue;const [,k]=side(x,p[i]);const kk=k;if(kk>=2&&kk<=n*.3)B.push([p[i],x])}
  if(!B.length)return null;const be=pick(B);const In=side(be[1],be[0])[0];const free0=[];for(let x=0;x<n;x++)if(S[x]&&!In[x]&&!used.has(x)&&x!==be[0]&&x!==ge[0]&&man(x,m.start)>1)free0.push(x);
  const offp=free0.filter(x=>!p.includes(x));const rb=pick(offp.length?offp:free0);if(rb==null)return null;// 藍按鈕不能擋在「紅按鈕到紅門」的路上（反過來也一樣），不然一踩就又關起來，永遠過不去
  const pr=path(m,rb,ge[0]);const bb=pick(free0.filter(x=>x!==rb&&man(x,rb)>1&&!pr.includes(x)&&!path(m,x,be[0]).includes(rb)));if(bb==null)return null;
  m.gates.push({e:ge,k:'red'},{e:be,k:'blue'});m.btn.push([rb,'red'],[bb,'blue']);m.gs='blue';[...ge,...be,rb,bb].forEach(x=>used.add(x));m.inB=In;m.S=S;must=z=>z.some((c,i)=>i&&isE(ge,z[i-1],c))}
 const GS=m.gs;m.gs=null;   // 放東西的時候當作顏色門都開著
 // 多開幾條路（同一邊的）：不用一直走回頭路
 const loops=Math.round(n/26)+(o.loops||0);for(let t=0,k=0;t<60&&k<loops;t++){const a=pickI(n),d=1+pickI(2),b=nb(m,a,d);if(b<0||m.open[a]&BIT[d]||A[a]!==A[b]||keep.has(a)||keep.has(b)||m.spring.some(e=>isE(e,a,b)))continue;if(m.gates.length&&(m.S[a]!==m.S[b]||m.inB[a]!==m.inB[b]))continue;const q=path(m,a,b);if(!q||q.length<7||q.length>15)continue;
  // 不要一次繞過機關
  join(m,a,b);const z=path(m,m.start,m.goal);if(!z||!must(z)||z.length-1<len*.5||deg(m,a)>3||deg(m,b)>3){cut(m,a,b);continue}k++}
 // 第二組彈簧（大的迷宮）：捷徑
 if(n>=70&&m.gad==='spring')for(let t=0;t<40;t++){const a=pickI(n),d=1+pickI(2),b=nb(m,a,d);if(b<0||m.open[a]&BIT[d]||A[a]!==A[b]||used.has(a)||used.has(b))continue;const q=path(m,a,b);if(q.length<9)continue;m.spring.push([a,b]);const z=path(m,m.start,m.goal);if(z.length-1<len*.62){m.spring.pop();continue}used.add(a);used.add(b);break}
 m.path=path(m,m.start,m.goal);m.len=m.path.length-1;const rl=m.path.filter(c=>!m.runs.length||!runOf(m,c));

 const on=new Int16Array(n).fill(-1);{const D=m.path.map(c=>c),q=[...D];q.forEach(c=>on[c]=0);for(let i=0;i<q.length;i++)for(const [x] of steps(m,q[i]))if(on[x]<0){on[x]=on[q[i]]+1;q.push(x)}}
 m.off=on;const D0=bfs(m,m.start).D;
 const nr=c=>Math.abs(c%m.cols-m.start%m.cols)+Math.abs((c/m.cols|0)-(m.start/m.cols|0));const free=f=>{const r=[];for(let c=0;c<n;c++)if(!used.has(c)&&D0[c]>=2&&nr(c)>=2&&f(c))r.push(c);return r};
 const spread=(list,k,w)=>{const o1=[];const P=list.slice();while(o1.length<k&&P.length){let bi=-1,bv=-1e9;P.forEach((c,i)=>{const x=c%m.cols,y=c/m.cols|0;let v=R()*1.5+w(c);let md=9;[...o1,...(m.put||[])].forEach(q=>{md=Math.min(md,Math.abs(q%m.cols-x)+Math.abs((q/m.cols|0)-y))});v+=Math.min(md,5)*.9;if(v>bv){bv=v;bi=i}});const c=P.splice(bi,1)[0];o1.push(c);used.add(c);(m.put=m.put||[]).push(c)}return o1};
 const far=o.far||3;const DE=c=>deg(m,c)===1?1.6:0;
 // 鑰匙：都在門前面；離路不要太遠
 m.keys=spread(free(c=>A[c]&&on[c]<=far),nk,c=>DE(c)+(on[c]>0?1:0)+(D0[c]>=4?.6:0));if(m.keys.length<nk)return null;
 // 朋友：多半在死路裡等；走過去就會遇到
 m.friends=spread(free(c=>on[c]<=far+1),o.friends||2,c=>DE(c)*1.4+(on[c]>0?1:0));if(m.friends.length<(o.friends||2))return null;m.friends.sort((a,b)=>D0[a]-D0[b]);
 // 驚喜
 m.fun={};const F=o.fun||[];const near=m.path.filter((c,i)=>i>=2&&i<=5&&!used.has(c)&&nr(c)>=2);let first=true;
 // 第一個驚喜放在一開始幾步就會遇到的地方
 for(const f of F){let c=[];const N1=first&&near.filter(x=>!used.has(x));
  if(N1&&N1.length&&f!=='hog'&&f!=='balloon'){const x=N1[pickI(N1.length)];m.fun[f]=x;used.add(x);(m.put=m.put||[]).push(x);first=false;continue}
  if(f==='hog'){c=(N1&&N1.length?N1:m.path.slice(2,-2)).filter(x=>!used.has(x)&&steps(m,x).length<=3&&!m.spring.some(e=>e.includes(x)));if(c.length){const x=pick(c);used.add(x);m.fun.hog=x;first=false}}
  else if(f==='balloon'){c=N1&&N1.length&&!m.gates.length?N1.slice():free(x=>A[x]&&on[x]>=1&&(!m.gates.length||m.S[x]&&!m.inB[x]));let ok=null;for(let t=0;t<20&&c.length&&!ok;t++){const x=pick(c);const L=m.path.filter(y=>A[y]&&!used.has(y)&&y!==x&&(!m.gates.length||m.S[y])&&path(m,x,y,1)&&path(m,x,y,1).length>=5);if(L.length)ok=[x,L[L.length-1]]}if(ok){m.fun.balloon=ok;used.add(ok[0]);first=false}}
  else{c=free(x=>on[x]<=2);if(c.length){const x=spread(c,1,q=>on[q]===0?1.2:0)[0];m.fun[f]=x}}}
 // 放不下的驚喜（例如氣球找不到降落的地方）：留一格給別的驚喜用
 for(const f of F)if(m.fun[f]==null){const c=near.find(x=>!used.has(x))||free(x=>on[x]<=2)[0];if(c!=null){m.fun['_'+f]=c;used.add(c)}}
 m.gems=spread(free(()=>1),o.gems||3,c=>DE(c)+(on[c]<=3?1:0));if(m.gems.length<(o.gems||3))return null;
 if(m.gates.length){// 藍門裡面一定有寶物，朋友不放在裡面
  if(m.friends.some(c=>m.inB[c])||m.keys.some(c=>m.inB[c]))return null;if(!m.gems.some(c=>m.inB[c])){const q=[];for(let c=0;c<n;c++)if(m.inB[c]&&!used.has(c))q.push(c);if(!q.length)return null;m.gems[0]=pick(q)}}
 m.gs=GS;delete m.S;delete m.inB;return m}
function make(o){o=Object.assign({cols:9,rows:6,seed:1},o);const R=rngOf(o.seed*2654435761+o.cols*97+o.rows);let b=null,t=0;for(let i=0;i<200;i++){t++;const m=one(o,R);if(!m)continue;if(b&&m.score<=b.score)continue;if(check(m).length)continue;b=m;if(i>=(o.tries||9))break}
 if(!b)for(let i=0;i<400&&!b;i++){t++;const m=one(o,R);if(m&&!check(m).length)b=m}if(b)b.tries=t;return b}
/* 每種畫面的格子：ipad 橫、直，手機橫、直，小手機橫、直；fit 算出這塊地方一格多大（走道最少 46） */
const SIZE={land:[[9,6],[11,7],[13,8]],tport:[[7,9],[8,10],[9,12]],port:[[6,8],[7,9],[7,11]],wide:[[10,5],[12,5],[13,6]],sport:[[6,7],[7,8],[7,9]],swide:[[9,5],[10,6],[11,6]]};
const MG={land:{l:.5,r:1.9,t:.86,b:.46},port:{l:.38,r:.38,t:1.8,b:.5}};
function fit(w,h,lv){const port=w<h;const fam=port?(w>=700?'tport':h<600?'sport':'port'):(h>=500?'land':w<700?'swide':'wide');let [c,r]=SIZE[fam][Math.max(0,Math.min(2,lv-1))];const G0=port?MG.port:MG.land;const pit=()=>Math.min(w/(c+G0.l+G0.r),h/(r+G0.t+G0.b));
 for(let i=0;i<8&&pit()<46;i++){if(w/(c+G0.l+G0.r)<h/(r+G0.t+G0.b)){if(c<=6)break;c--}else{if(r<=5)break;r--}}return {cols:c,rows:r,port,fam,p:Math.min(pit(),124),mg:G0}}
/* 檢查：回傳錯誤清單（空的＝沒問題）。把「在哪一格、哪個顏色的門開著、鑰匙拿了沒、氣球坐過沒」每一種情況都走過一遍，不管照什麼順序玩，都要回得到小屋、接得到朋友 */
function space(m){const n=m.cols*m.rows,B={};(m.btn||[]).forEach(([c,k])=>B[c]=k);const bal=m.fun&&m.fun.balloon,K=m.keys&&m.keys[0];const id=(c,g,o,b)=>c+n*((g==='red'?1:0)+2*(o?1:0)+4*(b?1:0));const N=n*8,next=new Array(N);const g0=m.gs;const land=(c,g,o,b)=>{if(B[c])g=B[c];if(c===K)o=1;if(bal&&!b&&c===bal[0]){b=1;c=bal[1];if(B[c])g=B[c];if(c===K)o=1}return id(c,g,o,b)};
 const s0=id(m.start,g0,m.door?0:1,0),q=[s0],seen=new Uint8Array(N);seen[s0]=1;for(let i=0;i<q.length;i++){const x=q[i],c=x%n,f=x/n|0,g=g0?(f&1?'red':'blue'):null,o=f&2?1:0,b=f&4?1:0;m.gs=g;const L=steps(m,c,!o).map(([y])=>land(y,g,o,b));next[x]=L;for(const y of L)if(!seen[y]){seen[y]=1;q.push(y)}}m.gs=g0;return {n,q,next,seen}}
function check(m){const e=[],n=m.cols*m.rows;for(let c=0;c<n;c++)for(let d=0;d<4;d++){const x=nb(m,c,d);if(m.open[c]&BIT[d]&&(x<0||!(m.open[x]&BIT[OPP[d]])))e.push('路不對稱')}
 const {q,next}=space(m);const prev=new Map();for(const x of q)for(const y of next[x]){let a=prev.get(y);if(!a)prev.set(y,a=[]);a.push(x)}
 const canAll=(nm,T,only)=>{const s=new Set(q.filter(x=>T(x)));if(!s.size){e.push('走不到'+nm);return}const Q=[...s];for(let i=0;i<Q.length;i++)for(const y of prev.get(Q[i])||[])if(!s.has(y)){s.add(y);Q.push(y)}for(const x of q)if((!only||only(x))&&!s.has(x)){e.push('會卡住，到不了'+nm);return}};
 const cell=x=>x%n,op=x=>(x/n|0)&2;canAll('小屋',x=>cell(x)===m.goal);if(m.door)canAll('鑰匙',x=>op(x),x=>!op(x));m.friends.forEach((c,i)=>canAll('朋友'+i,x=>cell(x)===c));m.gems.forEach((c,i)=>canAll('寶物'+i,x=>cell(x)===c));
 const g0=m.gs;m.gs=null;const D1=bfs(m,m.start,true).D;m.gs=g0;if(m.door&&D1[m.goal]>=0)e.push('門可以繞過去');m.keys.forEach((k,i)=>{if(D1[k]<0)e.push('門前拿不到鑰匙 '+i)});
 for(const s of m.spring)if(m.open[s[0]]&BIT[dirOf(m,s[0],s[1])])e.push('彈簧的地方沒有牆');for(const r of m.runs||[])for(let i=1;i<r.length-1;i++)if(deg(m,r[i])!==2)e.push('滑道中間有岔路');for(const [a,b] of m.portals||[])if(deg(m,a)!==1||deg(m,b)!==1)e.push('傳送門不在死路');
 const inR=c=>!!runOf(m,c);const z=[m.start,m.goal,...m.keys,...m.friends,...m.gems,...(m.btn||[]).map(b=>b[0]),...(m.portals||[]).flat(),...Object.values(m.fun||{}).map(x=>Array.isArray(x)?x[0]:x)];if(new Set(z).size!==z.length)e.push('東西疊在一起');if(z.some(inR))e.push('東西放在滑道中間');
 return e}
/* ---------- 自己畫的迷宮：短字串（200 字以內，不存圖） ----------
 * 'a'＋地方＋欄＋列＋直橫＋起點＋小屋 . 每格兩個位元（右、下通不通） . 朋友（種類＋格子） . 寶物格子 . 門（格子＋方向）鑰匙格子＋種類＋字 */
const B36=(n,k)=>n.toString(36).padStart(k,'0'),P36=s=>parseInt(s,36),B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const PLS=['forest','sea','ice','candy','space'],FKS=['bunny','frog','bear','kitten','pig','duck','penguin','mouse','elephant','cow','sloth','monkey','donkey71','rhino72','cheetah73','parrot74','hedgehog','squirrel'],ZYS='ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ';
const symN=(k,s)=>k==='zy'?ZYS.indexOf(s):k==='ab'?s.charCodeAt(0)-65:(+s|0),symS=(k,n)=>k==='zy'?ZYS[n]:k==='ab'?String.fromCharCode(65+n):String(n);
function enc(m){let b='',v=0,k=0;const n=m.cols*m.rows;for(let c=0;c<n;c++){v=v*4+((m.open[c]&2?2:0)|(m.open[c]&4?1:0));if(++k===3){b+=B64[v];v=0;k=0}}if(k){while(k++<3)v*=4;b+=B64[v]}
 const d=m.door?B36(m.door[0],2)+dirOf(m,m.door[0],m.door[1])+B36(m.keys[0],2)+({zy:'z',ab:'a',num:'n'}[m.sym.k]||'n')+B36(Math.max(0,symN(m.sym.k,m.sym.s)),2):'';
 return 'a'+Math.max(0,PLS.indexOf(m.place))+B36(m.cols,1)+B36(m.rows,1)+(m.port?1:0)+B36(m.start,2)+B36(m.goal,2)+'.'+b+'.'+m.friends.map((c,i)=>B36(Math.max(0,FKS.indexOf(m.fk[i])),1)+B36(c,2)).join('')+'.'+m.gems.map(c=>B36(c,2)).join('')+'.'+d}
function blank(o){return Object.assign({place:'forest',cols:9,rows:6,port:0,open:null,start:0,goal:0,friends:[],fk:[],gems:[],keys:[],door:null,sym:null,spring:[],portals:[],runs:[],gates:[],btn:[],gs:null,fun:{},seed:7,mine:1},o)}
function dec(t){try{t=String(t||'');if(t[0]!=='a'||t.length>220)return null;const q=t.split('.');if(q.length!==5)return null;const h=q[0],m=blank({place:PLS[+h[1]]||'forest',cols:P36(h[2]),rows:P36(h[3]),port:+h[4]?1:0,start:P36(h.slice(5,7)),goal:P36(h.slice(7,9))});const n=m.cols*m.rows;if(!(m.cols>=4&&m.cols<=14&&m.rows>=4&&m.rows<=14&&m.start<n&&m.goal<n&&m.start>=0&&m.goal>=0))return null;m.open=new Uint8Array(n);
 for(let c=0;c<n;c++){const v=B64.indexOf(q[1][c/3|0]);if(v<0)return null;const b=v>>(4-2*(c%3))&3;if(b&2&&nb(m,c,1)>=0)join(m,c,nb(m,c,1));if(b&1&&nb(m,c,2)>=0)join(m,c,nb(m,c,2))}
 for(let i=0;i+2<q[2].length&&m.friends.length<3;i+=3){const c=P36(q[2].slice(i+1,i+3));if(c<n){m.friends.push(c);m.fk.push(FKS[P36(q[2][i])]||'bunny')}}for(let i=0;i+1<q[3].length&&m.gems.length<5;i+=2){const c=P36(q[3].slice(i,i+2));if(c<n)m.gems.push(c)}
 if(q[4].length===8){const a=P36(q[4].slice(0,2)),b=nb(m,a,+q[4][2]),k=P36(q[4].slice(3,5));const kd={z:'zy',a:'ab',n:'num'}[q[4][5]]||'num';if(a<n&&b>=0&&k<n&&m.open[a]&BIT[+q[4][2]]){m.door=[a,b];m.keys=[k];m.sym={k:kd,s:symS(kd,P36(q[4].slice(6)))||'1'}}}return m}catch(e){return null}}
/* 直的變橫的、橫的變直的（在別的方向打開要能玩） */
function flip(m){const C=m.cols,W=m.rows,f=c=>(c%C)*W+(c/C|0),o=Object.assign({},m,{cols:W,rows:C,port:m.port?0:1,open:new Uint8Array(C*W)});for(let c=0;c<C*W;c++){const b=m.open[c];o.open[f(c)]=(b&1?8:0)|(b&8?1:0)|(b&2?4:0)|(b&4?2:0)}o.start=f(m.start);o.goal=f(m.goal);['friends','gems','keys'].forEach(k=>o[k]=m[k].map(f));o.door=m.door?m.door.map(f):null;return o}
/* 自己畫的檢查：to＝走不走得到小屋；key＝鑰匙在門前面拿不拿得到；lost＝走不到的朋友 */
function mine(m){const D1=bfs(m,m.start,true).D,D2=bfs(m,m.start).D;const key=!m.door||D1[m.keys[0]]>=0||D1[m.goal]>=0;const R=key?D2:D1;return {to:D2[m.goal]>=0,key,ok:R[m.goal]>=0,lost:m.friends.filter(c=>R[c]<0),D:R}}
G.MZGEN33={enc,dec,flip,mine,blank,join,cut,PLS,FKS,make,check,space,runOf,gateShut,fit,SIZE,MG,steps,bfs,path,deg,nb,dirOf,rngOf,longest,BIT,DX,DY,OPP,isE};
if(typeof module!=='undefined'&&module.exports)module.exports=G.MZGEN33;
})(typeof window!=='undefined'?window:globalThis);
