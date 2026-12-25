# 7.3.2 流暢模式預設關、不再自動打開（Albert 2026-12-25 22:52「預設關」）。星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 2.9 起已經不看核心數，但開機後 2 秒內平均 <24fps 還是會自動打開，而且存起來一直留著（iPhone 省電模式、開機忙的時候都可能中）。
# 現在：只有家長自己選過（S.liteUser）才算數；以前自動打開的，一律關回來。
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("if(typeof S.lite!=='boolean')S.lite=false;try{if(!S.liteUser&&S.lite&&!localStorage.getItem('lite29')){S.lite=false}localStorage.setItem('lite29','1')}catch(e){}",
    "if(!S.liteUser||typeof S.lite!=='boolean')S.lite=false;")
i=s.index("if(!S.liteUser&&!S.lite)setTimeout(()=>{let n=0;const t0=performance.now();");e="toast('已自動開啟流暢模式')}}})()},2500);";j=s.index(e,i)+len(e)
assert j-i<420,j-i
s=s[:i]+s[j:]
