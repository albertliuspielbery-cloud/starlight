# 3.3（遊戲 7.3.0）主對話：「關於」的季數、完整版副標換成十三季、七十五章（2026-12-25 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 第十三季接上（window.__s13on，mods/n34a1_s13logic.js）才寫十三季；沒接上照 3.2。「這一版新增」由 9zze 照 cfg.json 的 vlog 寫。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzy 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("(window.__s12on?'十二季、七十章':","(window.__s13on?'十三季、七十五章':window.__s12on?'十二季、七十章':")
rep("(window.__s12on?'第六～七十章有什麼・價格・購買／恢復購買':","(window.__s13on?'第六～七十五章有什麼・價格・購買／恢復購買':window.__s12on?'第六～七十章有什麼・價格・購買／恢復購買':")
