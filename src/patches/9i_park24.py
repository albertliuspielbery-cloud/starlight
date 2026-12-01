# 2.4 舊小遊戲每局變化＋規則修正（2026-11-28 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 配合 mods/m9zt_park24.js（說明 dev/park24.md）。這裡只改 mod 包不到的地方：
#  1. 拿掉「亂猜會少寶石」：gpOn 永遠是 false（舊存檔 V2.gemPenalty=true 也當成關，不扣寶石）；家長設定拿掉這個選項；說明頁那一句拿掉。
#  2. 自由練習完成卡套 2.1 的改法：只念「練習完成了！好認真喔！」（已錄好），念完就出獎勵；1.7 秒後點畫面任何地方也出獎勵（跟過關卡一樣的金色箭頭）。
#  3. 小小郵差（base 4.6）留掛鉤 window.__PP24：背景（社區）、住戶、房子的樣子、信／愛心包裹、包裹的題目、開場的天氣、送到後的小驚喜。
#  4. 火箭飛行（m99y，在 IIFE 裡改不到）留掛鉤 window.__RK24：目的地星球、路上的東西、彩虹星星、出發那句、到站卡。選單小字「飛到月亮」改「飛向星球」。
#  5. 小超市收銀台（m90 c90 版）留掛鉤 window.__CA24：題目那句（店、客人）、找錢題的帳單、答對那句；硬幣多 50 元（湊錢時用）。
#  6. 餵食題的小動物（#fpa）吃飽：原本整隻壓扁變寬（scale），改成上下彈、左右輕晃。
# 沒有掛鉤（mod 沒載入）時一律照原本的做法。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9i 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
# 1. 亂猜會少寶石
rep("const gpOn=()=>{try{return V2.gemPenalty===true}catch(e){return false}};",
    "const gpOn=()=>false; // 2.4：拿掉「亂猜會少寶石」（沒有扣分機制）；舊存檔開著也當成關")
_a=s.index('\n   <span class="lab" style="display:block;margin-top:10px">亂猜會少寶石</span>');_b=s.index('</p>',_a)+4
rep(s[_a:_b],'')
rep("每關多一題字母／注音、亂猜會不會少寶石（在「先聽完題目」裡），還有小考試通過送幾顆寶石","每關多一題字母／注音，還有小考試通過送幾顆寶石")
# 2. 自由練習完成卡
rep("say(['練習完成了！好認真喔！',`寶石袋多了${earn}顆寶石，還有一個禮物喔！`]);\n const card=$('.rbody',ov);const finish=()=>go('practice');\n setTimeout(()=>{if(card.isConnected)REWARD[pickReward()](card,finish)},1500)};",
    "const pdSay=say(['練習完成了！好認真喔！']);\n const card=$('.rbody',ov);const finish=()=>go('practice');"
    "\n let pdGo=null;const pdTap=new Promise(r=>pdGo=r);"
    "setTimeout(()=>{if(!ov.isConnected)return;try{const nx=document.createElement('div');nx.className='ld21nx';nx.setAttribute('aria-hidden','true');const cd=$('.card',ov);cd.classList.add('ld21card');cd.appendChild(nx)}catch(e){}ov.addEventListener('click',()=>pdGo(),{once:true})},reduced?200:1700);"
    "\n Promise.all([Promise.race([pdSay,wait(7000),pdTap]),wait(reduced?200:1700)]).then(()=>{try{ov.querySelectorAll('.ld21nx').forEach(x=>x.remove())}catch(e){}if(card.isConnected){card.style.pointerEvents='none';setTimeout(()=>{card.style.pointerEvents=''},400);REWARD[pickReward()](card,finish)}})};")
# 3. 小小郵差
rep("const bgk=CHBG.town?'town':'market';const mode=",
    "const bgk=window.__PP24?__PP24.bg():(CHBG.town?'town':'market');const mode=")
rep("const H=ppSetup(mode);const res=shuffle(PP_RES.filter(k=>AN[k])).slice(0,H.length);",
    "const H=ppSetup(mode);const res=window.__PP24?__PP24.res(H.length):shuffle(PP_RES.filter(k=>AN[k])).slice(0,H.length);")
rep("${ppHouse(h.c,h.i,h.n)}","${window.__PP24?__PP24.house(h):ppHouse(h.c,h.i,h.n)}")
rep("L.innerHTML=ppLetter(h.c,h.i,lm,h.n);","L.innerHTML=window.__PP24?__PP24.letter(h,lm,r):ppLetter(h.c,h.i,lm,h.n);")
rep("const q=nq||ppQ(h,mode);","const q=nq||(window.__PP24&&__PP24.q(h,mode,r))||ppQ(h,mode);")
rep("const O=ppOrder(H);","if(window.__PP24){await __PP24.intro();if(!live())return}const O=ppOrder(H);")
rep("await Promise.all([say(['送到了！','謝謝郵差！']),wait(1500)]);",
    "await Promise.all([say(['送到了！','謝謝郵差！']),wait(1500)]);if(window.__PP24&&live())await __PP24.got(got,h,r);")
# 4. 火箭飛行
rep("const pr=t/G.T,mr=40+pr*170,mx=WW+60-pr*120;",
    "const pr=t/G.T,mr=40+pr*170,mx=WW+60-pr*120;if(window.__RK24&&__RK24.dest(cx,mx,mr,t,calm)){}else{")
rep("cx.fill()});cx.globalAlpha=1;\n  for(const s of G.bg){",
    "cx.fill()});cx.globalAlpha=1;}\n  for(const s of G.bg){")
rep("\n  for(const o of G.objs){if(o.k==='S'){star(o.x",
    "\n  if(window.__RK24)__RK24.bg(cx,t,WW,calm,G);\n  for(const o of G.objs){if(o.k==='S'){star(o.x")
rep("G.y+=G.vy*dt;if(G.y<50){G.y=50;G.vy=0}if(G.y>555){G.y=555;G.vy=0}",
    "G.y+=G.vy*dt;if(G.y<50){G.y=50;G.vy=0}if(G.y>555){G.y=555;G.vy=0}if(window.__RK24)__RK24.step(G,dt,sp,WW,HX,fx);")
rep("<h2>抵達月亮！</h2>","<h2>${window.__RK24?__RK24.arrT():'抵達月亮！'}</h2>")
rep("ov.classList.add('r26ov');sayR([T.r_arrive,n===3?T.gem3:T.gem1]);",
    "ov.classList.add('r26ov');if(window.__RK24)__RK24.arrive(ov,n,sayR,T);else sayR([T.r_arrive,n===3?T.gem3:T.gem1]);")
rep("function start(){menu.style.display='none';newGame();",
    "function start(){menu.style.display='none';newGame();if(window.__RK24)__RK24.start(G);")
rep("toast(parts.join(' '));sayR(parts).then(",
    "toast(parts.join(' '));(window.__RK24?__RK24.sayStart(parts,sayR):sayR(parts)).then(")
rep("<small>吃星星、躲隕石，飛到月亮！</small>","<small>吃星星、躲隕石，飛向星球！</small>")
# 5. 小超市收銀台（c90 版；舊版的同一句也一起改，舊版已經被 c90 蓋掉不會用到）
rep("const coinsOf=(p,big)=>{if(!big)return Array(p).fill(1);const c=[];let r=p;for(const v of [10,5,1])while(r>=v){c.push(v);r-=v}return c};",
    "const coinsOf=(p,big)=>{if(!big)return Array(p).fill(1);const c=[];let r=p;for(const v of [50,10,5,1])while(r>=v){c.push(v);r-=v}return c};")
rep("let ask=()=>say(['一共幾元？']);","let ask=()=>say(window.__CA24?__CA24.ask():['一共幾元？']);")
rep("}).join('<i class=\"cplus\">＋</i>');\n   // 點硬幣",
    "}).join('<i class=\"cplus\">＋</i>');if(window.__CA24)__CA24.render(q,ct);\n   // 點硬幣")
rep("cq.innerHTML=`<p class=\"dtip\">一共${q.t}元！謝謝光臨！</p>`;",
    "cq.innerHTML=`<p class=\"dtip\">${window.__CA24?__CA24.tip(q):`一共${q.t}元！謝謝光臨！`}</p>`;",2)
rep("await Promise.all([say([`一共${q.t}元！`,'謝謝光臨！']),wait(1800)]);",
    "await Promise.all([say(window.__CA24?__CA24.done(q):[`一共${q.t}元！`,'謝謝光臨！']),wait(1800)]);",2)
# 6. 餵食題的小動物
rep("if(p)p.animate([{transform:'scale(1)'},{transform:'scale(1.15,0.9)'},{transform:'scale(1)'},{transform:'scale(1.15,0.9)'},{transform:'scale(1)'}],{duration:700});",
    "if(p&&!reduced)p.animate([{transform:'translateY(0)'},{transform:'translateY(-10%) rotate(-4deg)'},{transform:'translateY(0)'},{transform:'translateY(-10%) rotate(4deg)'},{transform:'translateY(0)'}],{duration:700});")
