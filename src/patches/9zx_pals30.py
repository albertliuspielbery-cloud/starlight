# 3.0（2026-12-08 星光工作室 Starlight Studio）：寵物小屋一起玩的朋友可以自己選（n30y_pethouse.js 的 PALS30）
def rep(o,n,c=1):
    global s
    assert s.count(o)==c,(o,s.count(o));s=s.replace(o,n)
rep("function palsFor(cur){const all=petsOwned().filter(k=>k!==cur);","function palsFor(cur){try{if(typeof window.PALS30==='function'){const r=window.PALS30(cur);if(Array.isArray(r))return r}}catch(e){}const all=petsOwned().filter(k=>k!==cur);")
# 3.0 修正：「今天的小任務」回舊章節玩一關時，一定記住原本的章（原本只在目前那章玩到一半才記），玩完由 n30x_qret.js 換回來
rep("if(cont()&&S.ch!==q.ch){V2.qret=S.ch;save2()}","if(S.ch!==q.ch){V2.qret=S.ch;save2()}")
