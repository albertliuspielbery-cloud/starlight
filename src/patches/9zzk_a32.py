# 3.2 補齊 A32（故事頁：小手指、上一段的小圖）—— 2026-12-23 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  做法寫在 mods/n33a_story.js（window.__st19aim、window.__st19recap），這裡只在故事頁留四個接口；沒有那兩個函式就照原本的樣子。
#  1. 小手指指「這句是誰說的／這一頁的主要朋友」，不再固定指主角；只有那一位發亮；開始說話時他會跳一下。
#  2. 朋友小事件第 2、3 段開頭，先閃一下上一段的小圖，閃完小手指和線索星星才出來。
#  4. 很矮的橫放手機（高 400 以下）：排人物以前先把右邊的字和「下一頁」排進畫面（window.__st19lo）。
#  3. 故事頁的小道具（.st27prop）、天上的朋友（.st19pt）也點得到。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzk_a32 找不到或次數不對',old[:80],s.count(old))
    s=s.replace(old,new)
rep("const actors=pg&&pg.scene?$$('.actors > *',pg.scene).concat($$('.st19comp',pg.scene)):","const actors=pg&&pg.scene?$$('.actors > *',pg.scene).concat($$('.st19comp',pg.scene),$$('.st27prop,.st19pt',pg.scene)):")
rep("  fitActors(pg&&pg.scene);enter(actors);\n","  try{if(window.__st19lo)window.__st19lo(root)}catch(e){console.log('st19 lo',e)}\n  fitActors(pg&&pg.scene);enter(actors);\n  let rcp=null;try{rcp=window.__st19recap&&!isHook?window.__st19recap({p,i,list,mode,c,pl,stage,fit:fitActors}):null}catch(e){console.log('st19 recap',e)}\n  const aim=()=>{try{return window.__st19aim?window.__st19aim({p,actors,scene:pg&&pg.scene}):null}catch(e){console.log('st19 aim',e);return null}};\n")
rep("an.finished.then(()=>{f.remove();if(live()){lightUp();slot.animate([{filter:'drop-shadow(0 0 16px #FFE27A) brightness(1.4)'},{filter:'drop-shadow(0 0 4px #FFE27A)'}],{duration:900,easing:'ease-out'})}}).catch(()=>f.remove())},500)}","an.finished.then(()=>{f.remove();if(live()){lightUp();slot.animate([{filter:'drop-shadow(0 0 16px #FFE27A) brightness(1.4)'},{filter:'drop-shadow(0 0 4px #FFE27A)'}],{duration:900,easing:'ease-out'})}}).catch(()=>f.remove())},500+(rcp?rcp.ms:0))}")
rep("const placeFinger=()=>{try{const a=actors.find(","const placeFinger=()=>{try{const q=aim();if(q&&q.el&&fing){const f0=$('.st19frame',screen).getBoundingClientRect(),fw=fing.offsetWidth||48;fing.style.left=Math.max(2,Math.min(f0.width-fw-4,q.x-f0.left-fw*.44))+'px';fing.style.top=Math.max(2,Math.min(f0.height-fw*1.2,q.y-f0.top-fw*.1))+'px';fing.classList.add('on');return}\n   const a=actors.find(")
rep("const tell=()=>{told=true;","const tell=a0=>{told=true;const q9=aim();if(q9&&q9.el&&q9.el!==a0)hop(q9.el);if(q9&&q9.jump)q9.jump();")
rep("if(!told)tell();else if(a.classList.contains('st19comp'))","if(!told)tell(a);else if(a.classList.contains('st19comp'))")
rep("else{setTimeout(()=>{if(live()&&!told){placeFinger();actors.forEach((a,k)=>{const g=glowOn(a);if(g){g.currentTime=k*260;glows.push(g)}})}},RM()?0:900)}","else{const go9=()=>setTimeout(()=>{if(live()&&!told){placeFinger();const q=aim();(q&&q.el?[q.glow||q.el]:actors).forEach((a,k)=>{const g=glowOn(a);if(g){g.currentTime=k*260;glows.push(g)}})}},RM()?0:rcp?350:900);if(rcp)rcp.done.then(()=>{if(live())go9()});else go9()}")
