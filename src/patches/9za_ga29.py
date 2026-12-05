# 2.9 GA29 火箭飛行掛勾（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 火箭飛行（rocket26，base 的 IIFE 裡）加掛勾給 mods/n29b_games1.js 的 window.R29（要排在 9i_park24.py 後面）：
#   開局（這一局路上會出哪兩種小狀況）、每一格（出狀況時停下來等修好）、背景（亮一點的星空：星雲、流星）、
#   畫火箭（太陽能板、冒煙、刮痕、膠帶）、結束卡（星球章、修理工具章）。目的地星球照 2.4 的 __RK24。
# 沒有 R29（或出錯）時完全照舊。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9za 找不到或次數不對',old[:60],s.count(old))
    s=s.replace(old,new)
rep("  for(let i=0;i<90;i++)G.bg.push({x:Math.random()*2000,y:Math.random()*600,r:rnd(.6,2.2),z:rnd(.2,1)});",
    "  for(let i=0;i<90;i++)G.bg.push({x:Math.random()*2000,y:Math.random()*600,r:rnd(.6,2.2),z:rnd(.2,1)});try{window.R29&&R29.init(G)}catch(e){console.log('r29 init',e)}")
rep(" function step(dt){const D=G.D;G.t+=dt;if(G.t>=G.T){finish();return}",
    " function step(dt){try{if(window.R29&&R29.step(G,dt,{toast,sayR}))return}catch(e){console.log('r29 step',e)}const D=G.D;G.t+=dt;if(G.t>=G.T){finish();return}")
rep("g.addColorStop(0,'#0B0F33');g.addColorStop(.6,'#1E1B5A');g.addColorStop(1,'#3A2A7A');cx.clearRect(0,0,WW,600);cx.globalAlpha=+window.__v22r26a||1;cx.fillStyle=g;cx.fillRect(0,0,WW,600);cx.globalAlpha=1;",
    "if(window.R29&&G.r29){g.addColorStop(0,'#1C2470');g.addColorStop(.6,'#352F8E');g.addColorStop(1,'#5A44A6')}else{g.addColorStop(0,'#0B0F33');g.addColorStop(.6,'#1E1B5A');g.addColorStop(1,'#3A2A7A')}cx.clearRect(0,0,WW,600);cx.globalAlpha=+window.__v22r26a||1;cx.fillStyle=g;cx.fillRect(0,0,WW,600);cx.globalAlpha=1;try{window.R29&&R29.neb(cx,G,WW,t,calm)}catch(e){}")
rep("  cx.restore();cx.globalAlpha=1;\n  if(G.slow>0){",
    "  cx.restore();cx.globalAlpha=1;try{window.R29&&R29.fx(cx,G,rx,ry,t,calm)}catch(e){}\n  if(G.slow>0){")
rep("ov.classList.add('r26ov');if(window.__RK24)","ov.classList.add('r26ov');try{window.R29&&R29.end(G,ov)}catch(e){console.log('r29 end',e)}if(window.__RK24)")
