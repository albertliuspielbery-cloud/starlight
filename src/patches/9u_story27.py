# 2.7 STORY27（2026-12-04 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 第 13 章「每一個國家都有自己的什麼？」答案原本是 🚩（普通紅旗），改用 mods/n27h_icons.js 畫的通用國旗圖示 i:flags27（三面不同的旗子，不是任何一國的真國旗）。
# 沒有 n27h 時 art() 找不到圖會顯示文字鍵，所以 n27h 一定要一起出。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9u 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("['世界','每一個國家都有自己的什麼？',['🚩','國旗']","['世界','每一個國家都有自己的什麼？',['i:flags27','國旗']")
