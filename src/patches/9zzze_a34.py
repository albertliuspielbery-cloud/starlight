# 3.4 A34 迷宮大冒險 —— 2026-12-29 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  不改 mods/n34d_maze.js 本身：在 window.__ev 包一層，看到星光迷宮那段程式就照下面的清單換字（{adv:第幾關} 的時候才會用到，原本五個地方照舊）。
#  建置的時候先拿 mods/n34d_maze.js 核對：每一條都要剛好找到指定的次數，找不到就停，不會悄悄漏掉。
import json as _j,pathlib as _p,os as _os
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,('patch9zzze_a34 找不到或次數不對',a[:70],s.count(a));s=s.replace(a,b)
R=[]
def r(a,b,n=1): R.append([a,b,n])
# 1. 進入：{adv:n} → 地方、顏色；標題、返回
r("o=o&&(o.place||o.custom||o.seed)?o:{};if(gate())","o=o&&(o.place||o.custom||o.seed||o.adv||o.q36)?o:{};if(!o.q36&&gate())")
r(" if(!o.place&&!o.custom){if(o.seed)o.place='forest';else return menu()}"," const AV=(o.adv||o.q36)&&window.MZADV36?MZADV36.enter(o):null,EM=AV&&AV.emb||null;\n if(!o.place&&!o.custom){if(o.seed)o.place='forest';else return menu()}")
r("${CU?'回我畫的':'回選單'}</button><h2 class=\"gtitle\">${CU?","${CU?'回我畫的':AV?'回地圖':'回選單'}</button><h2 class=\"gtitle\">${AV?AV.title:CU?")
r("aria-label=\"請寵物帶路\"><span>${petSVG(petKind(),'')}</span>","aria-label=\"${AV?'看路':'請寵物帶路'}\"><span>${AV?AV.guide(petSVG(petKind(),'')):petSVG(petKind(),'')}</span>")
#    放進闖關題目裡（EM）：畫在題目區，不要自己的標題列和返回鍵
r("const live=()=>my===tok&&S.screen==='maze33';const sv0=st(),calm=RM();\n screen.innerHTML=","const live=()=>my===tok&&(EM?EM.host.isConnected&&S.screen==='stage':S.screen==='maze33');const sv0=st(),calm=RM();\n (EM?EM.host:screen).innerHTML=")
r("const root=$1('.mz33'),sc=$1('#mzsc'),","const root=EM?EM.host.querySelector('.mz33'):$1('.mz33');if(EM)root.classList.add('mzq6');const sc=$1('#mzsc'),")
r("$1('#mzback').onclick=()=>{snd('pop');back1()};","$1('#mzback').onclick=()=>{snd('pop');back1()};if(EM){const h=root.querySelector('.phead');if(h)h.remove()}")
r("leave(){tok++;","leave(){if(EM)return;tok++;")
r("const to=tipMQ.matches?root:sc;","const to=tipMQ.matches&&!EM?root:sc;")
r("const FR=shuf(known());","const FR=AV&&AV.fr?AV.fr.slice():shuf(known());")
r("const on=!!sv0.nt&&!CU;","const on=!!sv0.nt&&!CU&&!EM;")
r("sy=symbols(kd,m.keys.length);if(!sy||sy.length<m.keys.length)","if(EM){kd=EM.sym.k;sy=EM.sym.s.slice(0,m.keys.length)}else sy=symbols(kd,m.keys.length);if(!sy||sy.length<m.keys.length)")
r("if(!x.bonus)keep(x.id);else starHud();","if(EM);else if(!x.bonus)keep(x.id);else starHud();")
r("const symSay=(kind,s)=>{try{","const symSay=(kind,s)=>{try{if(kind==='ab'&&/^[a-z]$/.test(s))return {en:typeof voHas==='function'&&voHas('e1|'+s)?s:s.toUpperCase(),slow:1};")
r("document.body.classList.add('mz33on');requestAnimationFrame(frame)};","if(!EM)document.body.classList.add('mz33on');requestAnimationFrame(frame)};")
r("function friendFrames(k,px){const key=k+px;if(FC[key])return FC[key];","function friendFrames(k,px){if(!HAVE[k]&&window.MZLV36&&MZLV36.has(k))return MZLV36.frames(k,px,{FC,raster,DPR,wt,FV,bodyS});const key=k+px;if(FC[key])return FC[key];")
r("CU?CU.back():menu()};$1('#mzback')","CU?CU.back():AV?AV.back():menu()};$1('#mzback')")
r("const evs=CU?[[],[],[]]:","const evs=AV?AV.evs(nextEv):CU?[[],[],[]]:")
r("tipAt();try{tipMQ.addEventListener('change',tipAt)}catch(e){}","tipAt();if(window.MZADV36)MZADV36.tipWatch(root,tipE);try{tipMQ.addEventListener('change',tipAt)}catch(e){}")
# 2. 沒錄音的新句子不念
r("function sayL(list){const q=[];","function sayL(list){if(window.MZADV36)list=MZADV36.rec(list);const q=[];")
r("const t=CL[k]||k;if(!t)return Promise.resolve();","const t=CL[k]||k;if(!t)return Promise.resolve();if(AV)AV.show(t);")
r("if(talking()&&Date.now()-t0<(max||3600))","if((talking()||AV&&AV.held())&&Date.now()-t0<(max||3600))")
r("if(!talking())tip('MZ33_door',[symSay(","if(!talking()&&!(AV&&AV.held()))tip('MZ33_door',[symSay(")
# 3. 大小、鏡頭
r("const C=m?m.cols:f.cols,W=m?m.rows:f.rows,","const C=m?(m.fl?m.fl[0].w:m.cols):f.cols,W=m?(m.fl?m.fl[0].h:m.rows):f.rows,")
r("cx=px(m.cols)+p*.14+w/2;","cx=px(m.fl?m.fl[0].w:m.cols)+p*.14+w/2;")
r("function paint(){const m=g.m,d=DPR();","function paint(){if(AV&&Z.cam)return AV.paint(g,Z,house,sc,DPR,calm);const m=g.m,d=DPR();")
r("const nf=lv===3&&new Set(FR).size>=7?3:2;","const nf=AV?AV.q.friends:lv===3&&new Set(FR).size>=7?3:2;")
r("g.gadL=CU?null:P0.g[lv-1];","g.gadL=CU||AV?null:P0.g[lv-1];")
r(":GN.make({gad:g.gadL[0],",":AV?AV.make(Z,kinds.map(k=>EVK[k]),o.seed):GN.make({gad:g.gadL[0],")
r("if(!CU){m.port=f.port;m.exit={c:m.goal,d:f.port?0:1}}","if(!CU){m.port=f.port;m.exit={c:m.goal,d:f.port?0:1}}if(AV){fitZ(lv,m);camSet();root.classList.toggle('mzcm',!!Z.cam)}")
r("const q=g.m.mine?{l:.5,r:.5,t:.95,b:.5}:g.m.port?GN.MG.port:GN.MG.land;stg.style.cssText='';Z.cam=null;if(Z.p>=40)return;","const q=g.m.mine?{l:.5,r:.5,t:.95,b:.5}:g.m.port?GN.MG.port:GN.MG.land;stg.style.cssText='';Z.cam=null;if(EM)return;if(AV&&AV.camSet(Z,g.m,q)){Z.hh=clamp(Z.p*1.27,60,150);Z.fh=clamp(Z.p*1.02,48,118);stg.style.width=Z.w+'px';stg.style.height=Z.h+'px';stg.style.right=stg.style.bottom='auto';stg.style.transition='none';camTo(1);return}if(Z.p>=40)return;")
r("function camTo(k){const c=Z.cam,","function camTo(k){if(AV&&AV.camTo(Z,g,k,stg))return;const c=Z.cam,")
r("const S0=Math.max(Z.w,Z.h)*2.3/256","const S0=(Z.cam?Math.max(Z.cam.vw,Z.cam.vh):Math.max(Z.w,Z.h))*2.3/256")
r("const up=!g.h?0:Z.port?g.hy>Z.h-98:g.hy>Z.oy+Z.p;","const up=!g.h?0:Z.cam?g.hy-Z.cam.y>Z.cam.vh*.5:Z.port?g.hy>Z.h-98:g.hy>Z.oy+Z.p;")
r("draw(0,performance.now())}\n\n /* ================= 11.","draw(0,performance.now());if(AV)AV.relay()}\n\n /* ================= 11.")
r("hand.style.transform=`translate(${px(CX(c)).toFixed(0)}px,${py(CY(c)+.1).toFixed(0)}px)`","hand.style.transform=`translate(${(px(CX(c))-(Z.cam?Z.cam.x:0)).toFixed(0)}px,${(py(CY(c)+.1)-(Z.cam?Z.cam.y:0)).toFixed(0)}px)`")
r("e.style.cssText=`left:${(Math.random()*100).toFixed(1)}%;width:${Z.p*.2}px;height:${Z.p*.2}px;--h:${Z.h}px;","e.style.cssText=`${Z.cam?`left:${(Z.cam.x+Math.random()*Z.cam.vw).toFixed(0)}px;top:${(Z.cam.y-30).toFixed(0)}px`:`left:${(Math.random()*100).toFixed(1)}%`};width:${Z.p*.2}px;height:${Z.p*.2}px;--h:${Z.cam?Z.cam.vh:Z.h}px;")
# 4. 樓梯（放在傳送門的前兩組）
r("g.ptE[c]=put('mzptl',PC('portal',i,false),CX(c),CY(c),CY(c)-.1)","g.ptE[c]=i<(m.stair|0)?put('mzptl mzstr',AV.stairP(c===a),CX(c),CY(c),CY(c)-.1):put('mzptl',PC('portal',i,false),CX(c),CY(c),CY(c)-.1)")
r("h.v=0;FX.warp();[a,b].forEach(c=>{const e=g.ptE[c];if(e)e.","h.v=0;const sr=AV&&AV.warp(a,b);if(!sr)FX.warp();if(!sr)[a,b].forEach(c=>{const e=g.ptE[c];if(e)e.")
r("g.y=g.vy=CY(q.b);spark(g.x,g.y-.2,12);","g.y=g.vy=CY(q.b);if(AV)AV.warped(q.a,q.b);spark(g.x,g.y-.2,12);")
r("setTimeout(()=>[q.a,q.b].forEach(c=>{const e=g.ptE[c];if(e&&e.isConnected)","setTimeout(()=>[q.a,q.b].forEach(c=>{const e=g.ptE[c];if(e&&e.isConnected&&!(AV&&AV.isSt(q.a,q.b)))")
r("  let o=best(T);const ok=","  if(AV&&tap&&h.path.length<2&&h.t===0&&T===h.path[0]&&g.pt2[T]!=null&&AV.isSt(T,g.pt2[T])){h.path=[T,g.pt2[T]];h.lim=1;return}\n  let o=best(T);const ok=")   # 站在樓梯上點一下樓梯：再走一次
r("pwT.forEach(e=>e.remove());pwT=[];\n","pwT.forEach(e=>e.remove());pwT=[];if(AV)AV.askGlow(P);\n")
# 5. 機關的說明：兩種機關各說一次；走到一格、漂過的路記在小地圖
r("function seenG(c){if(g.sprSeen","function seenG(c){if(AV){AV.gad(c);return}if(g.sprSeen")
r("function arrive(c){g.moved=1;","function arrive(c){g.moved=1;if(AV)AV.arrive(c);")
r("q.r.slice(1,-1).forEach(c=>g.walked.push([CX(c),CY(c),0]));","q.r.slice(1,-1).forEach(c=>{g.walked.push([CX(c),CY(c),0]);if(AV)AV.see(c)});")
r("tipQ('MZ33_'+(g.gadL?g.gadL[1]:'spring'))","tipQ('MZ33_'+(AV?AV.gl('spring'):g.gadL?g.gadL[1]:'spring'))")
# 6. 朋友：照順序送
r("im();F.ready.then(im);return A});","im();F.ready.then(im);return A});if(AV)AV.friends();")
r("g.gm.forEach((x,i)=>x.hud=b.children[i])}","g.gm.forEach((x,i)=>x.hud=b.children[i]);if(AV)AV.hud()}")
r("function join(f){f.m='join';","function join(f){if(AV&&AV.ord&&f.no!=null&&!AV.turn(f))return;f.m='join';")
r("sayL([g.train.length===1?OLD.found:pick([OLD.found,OLD.thx])])}}","sayL([AV&&AV.ord?OLD.thx:g.train.length===1?OLD.found:pick([OLD.found,OLD.thx])])}if(AV)AV.joined(f)}")
r("const L=g.fr.filter(f=>f.m==='wait').map(f=>f.c);if(!g.open)L.push(","const L=g.fr.filter(f=>f.m==='wait'&&(!AV||!AV.ord||f===AV.nextF())).map(f=>f.c);if(!g.open)L.push(")
r("f.set(calm||t<2.2?'idle':Math.floor(t*4.6)%2?'c1':'c2');f.put(px(f.x),py(f.y+FD),0);","f.set(AV&&AV.no(f,now)||(calm||t<2.2?'idle':Math.floor(t*4.6)%2?'c1':'c2'));f.put(px(f.x+(AV?AV.sx(f,now):0)),py(f.y+FD),0);")
r("  if(g.flutE){const u=g.flutE,","  if(AV&&AV.bag)AV.bagAt(g.hx,py(g.vy+FD-g.zz),g.hzi||100);\n  if(g.flutE){const u=g.flutE,")
# 7. 帶路：大迷宮的腳印長一點、繞比較少就帶路
r("Math.min(P.length-1,g.asks>2?7:5)","Math.min(P.length-1,AV&&AV.big?9:g.asks>2?7:5)")
r("if(g.loop>=16&&","if(g.loop>=(AV&&AV.big?9:16)&&")
r("tip('MZ33_pet',null,3400)","tip(AV&&AV.leo?'C36_le5':'MZ33_pet',null,3400)")
# 8. 手指：鏡頭會動，手指按著不動的時候也要重算在迷宮的哪裡（按著右邊就一直往右走）
r("d.x=x;d.y=y;g.touch=Date.now();","d.x=x;d.y=y;d.cx=e.clientX;d.cy=e.clientY;g.touch=Date.now();")
r("  // 手指還按著、她已經到了：再看一次手指在哪裡\n","  if(AV&&Z.cam&&g.down&&!g.down.tap&&g.down.cx!=null){const q=toC({clientX:g.down.cx,clientY:g.down.cy});g.down.x=q[0];g.down.y=q[1]}\n  // 手指還按著、她已經到了：再看一次手指在哪裡\n")
r("if(!live()){const ck=()=>","if(!live()){if(AV)AV.kill();const ck=()=>")
# 9. 開場、結尾
r("else if(CU)tip(CU.line,null,3600);","else if(AV)AV.start();else if(CU)tip(CU.line,null,3600);")
r("async function party(){g.state='done';","async function party(){if(AV)AV.win();if(EM){g.state='done';AV.fin();return}g.state='done';")
r("if(Z.cam){const c=Z.cam,k=Math.min(c.vw*.92/Z.w,c.vh*.68/Z.h);","if(AV&&Z.cam){AV.flat();$a('.mzoff',stg).forEach(e=>e.classList.remove('mzoff'));if(AV.mini)AV.mini.el.remove()}if(Z.cam){const c=Z.cam,k=Math.min(c.vw*.92/Z.w,c.vh*.68/Z.h);")
r("tip(CU?CU.done:lv===1?'MZ33_ribbon':'MZ33_home',null,4200)","tip(CU?CU.done:AV?'M36_done':lv===1?'MZ33_ribbon':'MZ33_home',null,4200)")
r("const d=Math.min(DPR(),1.5);cv.className='mzrb'","const d=Math.min(DPR(),1.5,AV&&Z.cam?Math.sqrt(2.6e6/(Z.w*Z.h)):9);cv.className='mzrb'")
r("(mi?620:360)","(mi||AV?620:360)")
r("x.drawImage(g.bg,x0*D,y0*D,w*D,h*D,0,0,c.width,c.height);","AV&&Z.cam?AV.miniBg(x,x0,y0,w,h,c.width,c.height):x.drawImage(g.bg,x0*D,y0*D,w*D,h*D,0,0,c.width,c.height);")
r("  if(lv===1){snackPick();return}","  if(AV){await Promise.race([sp,sw(1500)]);await sw(calm?400:1300);if(live())AV.end();return}\n  if(lv===1){snackPick();return}")
r(" level(o.lv||1);if(!CU&&g.lv===1)"," if(AV)AV.bind({g,Z,root,sc,stg,hud,row,tipE,px,py,CX,CY,item,put,arc,spark,tip,tipQ,demoSpring,ask,live,calm});\n level(o.lv||1);if(!CU&&!AV&&g.lv===1)")
r("setTimeout(()=>{if(live()&&g.lv===1&&g.state==='play'","setTimeout(()=>{if(live()&&(AV?AV.hand:g.lv===1)&&g.state==='play'")
r("g.api={g,keep,","g.api={AV,g,keep,")
r("window.__MZ33={menu,API,PL,","window.__MZ33={run:SCREENS.maze33,menu,API,PL,")
# 10. 選單：多一張「迷宮大冒險」大卡片（圖在 n36d4_map.js）
r("<div class=\"mzks\">${PK.map(","<div class=\"mzks${window.MZADV36&&MZADV36.map?' a36':''}\">${window.MZADV36&&MZADV36.map?MZADV36.cardHTML():''}${PK.map(")
r("await(k==='draw'?U.paper(","await(k==='adv36'?MZADV36.card(e,e.clientWidth,e.clientHeight):k==='draw'?U.paper(")
r("const k=b.dataset.k;if(u)return;if(k==='draw'){","const k=b.dataset.k;if(u)return;if(k==='adv36'){u=1;snd('pop');b.classList.add('sel');wk++;if(HA)HA.set('hop');setTimeout(()=>{if(live())MZADV36.map()},calm?20:240);return}if(k==='draw'){")
# 11. 亮亮的小點：先放好 40 顆輪流用，不要一直加、刪元素（每加一個，整個畫面的樣式就重算一次，舊 iPad 會頓）。看起來一樣，原本五個地方也比較順
r(" const spark=(x,y,n=8,cs)=>{if(calm)return;if(stg.childElementCount>130)return;cs=cs||['#FFE27A','#FFFFFF','#FF9FC4','#9FE0FF'];for(let i=0;i<n;i++){const s=document.createElement('i');s.className='mzsk';const a=i/n*Math.PI*2+Math.random()*.5,d=Z.p*(.5+Math.random()*.5);s.style.cssText=`left:${px(x)}px;top:${py(y)}px;--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d*.8).toFixed(0)}px;--c:${cs[i%cs.length]}`;stg.appendChild(s);setTimeout(()=>s.remove(),700)}};",' const spark=(x,y,n=8,cs)=>{if(calm)return;cs=cs||[\'#FFE27A\',\'#FFFFFF\',\'#FF9FC4\',\'#9FE0FF\'];if(!g.skp||!g.skp.isConnected){const d=document.createElement(\'div\');d.className=\'mzskb\';d.innerHTML=\'<i class="mzsk"></i>\'.repeat(40);g.skp=stg.appendChild(d);g.skn=0}for(let i=0;i<n;i++){const s=g.skp.children[g.skn++%40],a=i/n*Math.PI*2+Math.random()*.5,d=Z.p*(.5+Math.random()*.5);s.style.cssText=`left:${px(x)}px;top:${py(y)}px;--c:${cs[i%cs.length]}`;try{s.animate([{transform:\'translate(0,0)\',opacity:1},{transform:`translate(${(Math.cos(a)*d).toFixed(0)}px,${(Math.sin(a)*d*.8).toFixed(0)}px)`,opacity:0}],{duration:680,easing:\'ease-out\'})}catch(e){}}};')
# 12. iCloud 自動備份（mods/n36d7_icloud.js）打開以後，家長看的兩句話要跟著改（沒有原生接口的網頁版、沒打開的時候照原本）
rep("報告只存在這台裝置上，不會傳出去。","${window.__ic36&&__ic36.on()?'報告只存在這台裝置和您自己的 iCloud，我們看不到。':'報告只存在這台裝置上，不會傳出去。'}")
rep("建議每個月備份一次。','備份與還原'],","建議每個月備份一次。'+(window.__ic36?'<br>也可以在家長專區打開「iCloud 自動備份」：'+__ic36.TX.d:''),'備份與還原'],")
import sys as _sy
_f=_p.Path(_sy.argv[0] or '.').resolve().parent/'mods/n34d_maze.js'
if not _f.exists(): _f=_p.Path(_os.path.abspath('.'))/'mods/n34d_maze.js'
_t=_f.read_text(encoding='utf-8')
for a,b,n in R:   # 照順序換，跟執行的時候一樣
    assert _t.count(a)==n,('patch9zzze_a34：n34d_maze.js 找不到或次數不對',a[:90],_t.count(a),'要',n);_t=_t.replace(a,b)
_js=_j.dumps([[a,b] for a,b,n in R],ensure_ascii=False).replace('</','<\\/')
rep("window.__ev=x=>eval(x);","""window.__ev=x=>eval(x);
(function(){const _e=window.__ev,L="""+_js+""";let done=0;
 window.__ev=function(code){try{if(!done&&typeof code==='string'&&code.indexOf('SCREENS.maze33=function(o){')>=0&&code.indexOf('window.__MZ33={menu,API')>=0){done=1;let c=code,ok=1;for(const [a,b] of L){if(c.indexOf(a)<0){ok=0;console.log('a34 迷宮換字找不到',a.slice(0,60));break}c=c.split(a).join(b)}if(ok)code=c}}catch(e){try{console.log('a34 hook',e)}catch(_){}}return _e(code)}})();""")
