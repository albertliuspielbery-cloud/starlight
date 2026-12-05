# 2.9（遊戲 6.3.0）流暢模式不要太容易自動打開（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 原本：CPU 核心 ≤4 就預設流暢模式、開機 2 秒內平均 <40fps 也自動打開 → iPhone／iPad 很容易被打開，寵物走路、配件效果、首頁星光全部停掉。
# 改：不再看核心數；自動判斷門檻降到 <24fps；以前「自動」打開的（家長沒手動選過）在 2.9 第一次開啟時關掉、重新量一次。家長自己選的照舊。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zz 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("if(typeof S.lite!=='boolean')S.lite=(navigator.hardwareConcurrency||8)<=4;",
    "if(typeof S.lite!=='boolean')S.lite=false;try{if(!S.liteUser&&S.lite&&!localStorage.getItem('lite29')){S.lite=false}localStorage.setItem('lite29','1')}catch(e){}")
rep("if(fps<40&&!document.hidden){S.lite=true;","if(fps<24&&!document.hidden){S.lite=true;")
