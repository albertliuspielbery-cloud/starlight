# 3.0（2026-12-08 星光工作室 Starlight Studio）：語音是事先錄好的 AI 語音，畫面不寫「真人」
def rep(o,n,c=1):
    global s
    assert s.count(o)==c,(o,s.count(o));s=s.replace(o,n)
rep("(S.vo?'真人錄音':'內建聲音')","(S.vo?'預錄語音':'內建聲音')")
rep("'真人錄音比較清楚；第一次要下載。'","'預先錄好的語音比較清楚；第一次要下載。'")
