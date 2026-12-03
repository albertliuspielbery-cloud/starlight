# 2.5 FIX25 畫面與小修（2026-12-03 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 配合 mods/n25f_fix.js（說明 dev/fix25.txt）。這裡只改 mod 包不到的地方：
#  1. 答案卡：排隊、分餅乾的動物、紅綠燈的車改用畫好的圖 art()；熊貓有畫好的圖（ICONART['🐼']，ART25）才出，沒有就不出。
#  2. 火箭飛行「聽字母」：學過小寫（第 43 章起）就有一半的題目出小寫（同一排全是小寫或全是大寫，不會大小寫混在一起）；
#     小寫字母沒有慢念錄音時念大寫的錄音（同一個字母名字）；學習紀錄照闖關一樣記在大寫上。
#     學過的小寫由 window.__f25low()（n25f）提供；沒有 n25f 時照原本只出大寫。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9n 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
# 1. 答案卡
rep("queue(play,sp){const ppl=shuffle(['🐰','🐻','🐱','🐶','🐷','🦊','🐼']).slice(",
    "queue(play,sp){const ppl=shuffle(['🐰','🐻','🐱','🐶','🐷','🦊','🐼'].filter(e=>e!=='🐼'||ICONART['🐼'])).slice(")
rep('<span class="qp"><span class="emoji">${a}</span></span>','<span class="qp">${art(a)}</span>')
rep('<span class="qp cnt"><span class="emoji">${a}</span></span>','<span class="qp cnt">${art(a)}</span>')
rep("const fr=shuffle(['🐰','🐻','🐱','🐶','🦊','🐼']).slice(0,k);","const fr=shuffle(['🐰','🐻','🐱','🐶','🦊','🐼'].filter(e=>e!=='🐼'||ICONART['🐼'])).slice(0,k);")
rep('<span class="ff emoji">${f}</span>','<span class="ff">${art(f)}</span>')
rep('<div class="car" id="car">🚗</div>','<div class="car" id="car">${art(\'🚗\')}</div>')
# 2. 火箭飛行小寫
rep("const LV=L=>(ZR[L]||/^[ㄅ-ㄩ]$/.test(L))?{zh:(typeof ZREAD!=='undefined'&&ZREAD[L])||ZR[L],slow:1,r26:1}:{en:L,slow:1,r26:1};",
    "const LV=L=>(ZR[L]||/^[ㄅ-ㄩ]$/.test(L))?{zh:(typeof ZREAD!=='undefined'&&ZREAD[L])||ZR[L],slow:1,r26:1}:{en:(/^[a-z]$/.test(L)&&!(typeof voHas==='function'&&voHas('e1|'+L)))?L.toUpperCase():L,slow:1,r26:1};")
rep("function markG(t,ok){try{const k=S.revKey;S.revKey={k:'g',i:t};","function markG(t,ok){try{const k=S.revKey;S.revKey={k:'g',i:/^[a-z]$/.test(t)?t.toUpperCase():t};",2)
rep("const pool=()=>G.mode==='zy'?learned('zy'):learned('ab');",
    "const low25=()=>{try{return typeof window.__f25low==='function'?window.__f25low()||[]:[]}catch(e){return []}};\n const pool=()=>G.mode==='zy'?learned('zy'):(G.lc?low25():learned('ab'));")
rep("function nextTarget(silent){const P=pool();",
    "function nextTarget(silent){if(G.mode==='ab'){G.lc=low25().length>=3&&Math.random()<.5}const P=pool();")
rep("$('#r26pab').textContent=learned('ab').join(' ')",
    "$('#r26pab').textContent=(typeof window.__f25abLabel==='function'?window.__f25abLabel(learned('ab')):learned('ab').join(' '))")
