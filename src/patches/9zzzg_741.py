# 3.4（7.4.1）卡片底色改成不透明：原本 95%，首頁的字和主角會透出來，疊在說明文字後面
# 2026-12-30 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep(".card{background:linear-gradient(180deg,rgba(60,50,140,.95),rgba(34,28,94,.95))",".card{background:linear-gradient(180deg,#3C328C,#221C5E)")
# 練習區的黑板（手機直放）：右邊的粉筆星星疊在太陽上 → 有太陽的時候，星星和愛心移到太陽下面
rep("if(ph&&b.tr2!=null&&x1-b.tr2>60){d+=st2(x1-34,b.ty2,10,'#FFE27A')+ht(x1-62,b.ty2+4,6,'#FFB8D4')}","if(ph&&b.tr2!=null&&x1-b.tr2>60){const yy=R>70?y1-19:b.ty2;d+=st2(x1-34,yy,9,'#FFE27A')+ht(x1-60,yy+2,6,'#FFB8D4')}")
# 遊戲設定的分類列：在頓號後面換行，不留半個詞在下一行
rep('<b>${c.n}</b><small>${c.d}</small>','<b>${c.n}</b><small>${window.SEG36L?SEG36L(c.d):c.d}</small>',1)
