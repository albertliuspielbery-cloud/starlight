# 3.3 E33：我的小舞台 —— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室）
#  1. 倒數的大數字：原本只在「剛好走到第一段」那一格畫面才收掉；機器一忙、那一段沒畫到，「3」就一直留著。改成倒數一結束就收，跳完（或按 ✕）也收。
#  2. 表演開始、出結束卡的時候叫 window.R99FIT34（mods/n34ec_stage.js）排位置：人和寵物都在畫面裡、卡片不蓋到頭。沒有那個檔就照原本。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzu_e33 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("   if(bar===1)big.textContent='';","   if(bar>=1)big.textContent='';")
rep("mark.setAttribute('aria-hidden','true');d.appendChild(mark);\n const hero=d.querySelector('.r99h svg')","mark.setAttribute('aria-hidden','true');d.appendChild(mark);try{window.R99FIT34&&R99FIT34.show(d)}catch(e){console.log('r99fit',e)}\n const hero=d.querySelector('.r99h svg')")
rep(" el.appendChild(c);el.classList.add('ended');"," el.appendChild(c);el.classList.add('ended');{const g=el.querySelector('.r99big');if(g)g.textContent=''}try{window.R99FIT34&&R99FIT34.end(el,c)}catch(e){console.log('r99fit',e)}")
