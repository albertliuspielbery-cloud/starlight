# 3.4 主對話：圖鑑「見過的朋友」照原本的出題人算（關卡換成米亞、里歐、露比出題以後，level.h0 是原本的朋友）
# 2026-12-29 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("m.add(l.helper)}));return m}","m.add(l.h0||l.helper)}));return m}")
rep("c.levels.forEach(l=>ok.add(l.helper))","c.levels.forEach(l=>ok.add(l.h0||l.helper))")
rep("(c.levels||[]).some(l=>l.helper===k)","(c.levels||[]).some(l=>(l.h0||l.helper)===k)")
# 遊戲設定：「畫面的白天和晚上」放在「聲音與畫面」
rep(" [/減少動態/,'av',50,''],"," [/減少動態/,'av',50,''],\n [/白天和晚上/,'av',45,''],")
