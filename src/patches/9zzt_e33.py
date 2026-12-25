# 3.3 E33：R4 實際玩過以後的調整 —— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室）
#  1. 小小廚師的三明治、水果串：每一位客人的層數／個數不一樣（原本三明治中等一定 5 層、水果串一定 3 或 6 顆，玩兩局就背起來了）。
#     三明治：簡單 3～4、中等 4～6、高難度 5～7；水果串：簡單 2～4、中等 4～6、高難度 5～7。不會連兩位客人一樣（只有兩種數量時，不會連三位一樣）。
#     點菜卡、材料、念的話都從同一份順序來；念的字只用原本錄好的（材料名字、一個、兩個、三個、數字）。
#  2. 水果串畫大：水果排滿整枝，不重疊；數字標在水果上面。數量多的時候，數一數的節奏快一點，等的時間不變長。
#  3. 小超市收銀台：不用先聽完歡迎詞，客人馬上進來。第一題只說一句開場再問問題：每天第一次「歡迎來到小超市收銀台！」，之後「今天是○○店！」；「○○來買東西了！」從第二位客人開始說。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzt_e33 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
# 1. 出題
i=s.index("function makeOrder0(mode,diff){");j=s.index("window.__CH5={mk:makeOrder};",i)
s=s[:i]+r"""const N5R={sand:{easy:[3,4],mid:[4,5,6],hard:[5,6,7]},fruit:{easy:[2,3,4],mid:[4,5,6],hard:[5,6,7]}},N5L={sand:[],fruit:[]};
const n5=(m,d)=>{const a=N5R[m][d]||N5R[m].mid,[p,q]=N5L[m];const b=a.filter(x=>a.length>2?x!==p:!(x===p&&x===q));return rr(b.length?b:a)};
function makeOrder0(mode,diff){
 if(mode==='sand'){const n=n5('sand',diff),k=n-2;
  if(diff!=='hard'){const f=pickN(FILL,k);return {seq:['bread',...f,'bread'],tray:shuffle(['bread',...(diff==='easy'?f:FILL)]),show:'all'}}
  const f=pickN(FILL,k);while(f.length<k)f.push(f[f.length-FILL.length]);
  return {seq:['bread',...f,'bread'],tray:shuffle(['bread',...FILL]),show:'none',say:[T.c_want,...['bread',...f,'bread'].map(NAME)]}}
 const n=n5('fruit',diff);
 if(diff==='easy'){const [a,b]=pickN(FRUIT,2);return {seq:Array.from({length:n},(_,i)=>i%2?b:a),tray:shuffle([a,b]),show:'all'}}
 // 中等：最後一個（以上）要自己接；四顆的只用「一個一個輪流」，看前三顆就知道下一顆
 if(diff==='mid'){const [a,b,c]=pickN(FRUIT,3);const pat=n<5||Math.random()<.5?[a,b]:[a,a,b];return {seq:Array.from({length:n},(_,i)=>pat[i%pat.length]),tray:shuffle([a,b,c]),show:n<5?3:4,pattern:1}}
 const ks=pickN(FRUIT,n<7&&Math.random()<.5?2:3);let c;do{c=ks.map(()=>1+Math.floor(Math.random()*3))}while(c.reduce((x,y)=>x+y,0)!==n);
 const grp=ks.map((k,i)=>[k,c[i]]),seq=grp.flatMap(([k,m])=>Array(m).fill(k));return {seq,tray:shuffle([...FRUIT]),show:'none',say:[T.c_want,...grp.flatMap(([k,m])=>[T['n'+m],NAME(k)])]}}
"""+s[j:]
rep("if(window.G22&&G22.chefSeen)G22.chefSeen(o.seq)}catch(e){}return o}","if(window.G22&&G22.chefSeen)G22.chefSeen(o.seq)}catch(e){}try{const L=N5L[mode];if(L){L.unshift(o.seq.length);L.length=2}}catch(e){}return o}")
# 2. 水果串
i=s.index("  else{const n=G.o.seq.length,x0=24,x1=216,sp=(x1-x0)/(n+.6);");j=s.index("  sv.innerHTML=h}",i)
s=s[:i]+r"""  else{const n=G.o.seq.length,sp=208/n,k5=Math.min(.9,sp/44);h+=`<path d="M4 150 H234" stroke="#C88A50" stroke-width="6" stroke-linecap="round"/><path d="M228 144.500 L241 150 L228 155.500Z" fill="#C88A50"/>`;
   G.ly=[];G.k5=k5;for(let i=0;i<n;i++){const cx=14+sp*(i+.5),q5=k5*(G.put[i]==='banana'?.84:1);G.ly[i]=cx;if(i<G.put.length)h+=`<g class="ch5fr${i===G.put.length-1&&!calm?' drop':''}" transform="translate(${(cx-32*q5).toFixed(1)} ${(150-36*q5).toFixed(1)}) scale(${q5.toFixed(3)})">${icon(G.put[i]).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
    else h+=`<circle cx="${cx.toFixed(1)}" cy="150" r="${Math.min(20,sp*.42).toFixed(1)}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 5" opacity="${i===G.put.length&&G.phase==='make'?.95:.5}"/>`}}
"""+s[j:]
rep("""`<g class="ch5n"><circle cx="${m}" cy="186" r="10" fill="#7A5CE0"/><text x="${m}" y="${190}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${i}</text></g>`);
   sayR([String(i)]);later(step,calm?550:700)};""","""`<g class="ch5n"><circle cx="${m}" cy="${(137-23*(G.k5||.7)).toFixed(1)}" r="10" fill="#7A5CE0" stroke="#fff" stroke-width="2"/><text x="${m}" y="${(141.6-23*(G.k5||.7)).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${i}</text></g>`);
   sayR([String(i)]);later(step,n>5?640:calm?550:700)};""")
# 三明治的數字左右錯開，不互相疊到
rep("""`<g class="ch5n"><circle cx="230" cy="${m}" r="9" fill="#7A5CE0"/><text x="230" y="${m+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${i}</text></g>`""","""`<g class="ch5n"><circle cx="${i%2?230:249}" cy="${m}" r="10" fill="#7A5CE0" stroke="#fff" stroke-width="1.5"/><text x="${i%2?230:249}" y="${m+4.6}" text-anchor="middle" font-size="13.500" font-weight="700" fill="#fff">${i}</text></g>`""")
# 3. 收銀台
rep("let ask=()=>say(window.__CA24?__CA24.ask():['一共幾元？']);","let hi5=0;let ask=()=>{let a=window.__CA24?__CA24.ask():['一共幾元？'];if(hi5){const w='歡迎來到小超市收銀台！',q=a[a.length-1];a=[hi5>1?w:/^今天是/.test(String(a[0]))?a[0]:w,{pause:300},q];hi5=0}return say(a)};")
i=s.index("let hi5=0;");a="  await Promise.race([say(fullIntro?['歡迎來到小超市收銀台！','客人來買東西了，算一算，一共幾元？']:['歡迎來到小超市收銀台！']),wait(9000)]);if(!live())return;"
j=s.index(a,i);assert j-i<900,'patch9zzt_e33 收銀台開場位置不對'
s=s[:j]+"  hi5=fullIntro?2:1;await wait(350);if(!live())return;"+s[j+len(a):]
