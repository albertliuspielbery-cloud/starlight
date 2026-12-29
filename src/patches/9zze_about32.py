# 3.2（遊戲 7.2.0）主對話：「關於」的季數、「這一版新增」、家長專區完整版副標（2026-12-22 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 接在 9zzb_about31.py 後面。第十二季接上（window.__s12on，A32 定義）才寫十二季；沒接上照 3.1。
import json as _j,os as _o
cfg=_j.load(open(_o.path.join(_o.getcwd(),'cfg.json'),encoding='utf-8')) if _o.path.exists('cfg.json') else {}
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zze 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("現在有'+(window.__s11on?'十一季、六十五章':","現在有'+(window.__s12on?'十二季、七十章':window.__s11on?'十一季、六十五章':")
rep("(window.__s11on?'第六～六十五章有什麼・價格・購買／恢復購買':","(window.__s12on?'第六～七十章有什麼・價格・購買／恢復購買':window.__s11on?'第六～六十五章有什麼・價格・購買／恢復購買':")
a=s.index("n.textContent='這一版新增：第十一季「星光藝術節」"); b=s.index("'",a+len("n.textContent='"))
assert cfg.get('version','')>='7.2.0' and cfg.get('vlog'),'cfg vlog 還沒換成 3.2 以後的內容'   # 3.4 起不一定是新的一季開頭
s=s[:a]+"n.textContent='這一版新增："+cfg['vlog'].replace("'","’")+s[b:]

# 今天的小客人：第 66～70 章的五位也排進去（9zzc 的 LAST 是 65；實際上限還會跟破關章數、章節總數取小的）
rep("'const LAST=65;'","'const LAST=70;'")
