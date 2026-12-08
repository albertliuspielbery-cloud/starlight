# 3.0（遊戲 7.0.0）A30：王子舞會「換節奏」的掛勾（2026-12-08 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 舞會節拍原本固定 430 毫秒一拍（答題時 720）。加一個掛勾：跳舞的時候問 window.__DN30.ms(拍)；沒有 n30d 時照舊 430。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9za_a30 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("setTimeout(tick,(tempo<1?720:430))};","setTimeout(tick,(tempo<1?720:(window.__DN30&&typeof window.__DN30.ms==='function'?window.__DN30.ms(b):430)))};")
# 星光舞台「點歌」的掛勾：和弦、大鼓節奏、多一聲旋律可以換（window.IST30；沒有 n30d 時照舊）
rep("const ROOT=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];const mf=","const ROOT=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];const ROOTX=()=>(window.IST30&&window.IST30.ROOT)||ROOT;const mf=")
rep("s=k%16,ch=ROOT[bar%4],","s=k%16,ch=ROOTX()[bar%4],")
_i=s.index("s=k%16,ch=ROOTX()[bar%4],")
_k="if(s===0||s===8||(s===10&&bar%2))osc('sine',150,t,.28,.5,45);"
_j=s.index(_k,_i)
assert _j-_i<1200,('patch9za_a30 大鼓位置不對',_j-_i)
s=s[:_j]+"if(window.IST30&&typeof window.IST30.kick==='function'?window.IST30.kick(s,bar):(s===0||s===8||(s===10&&bar%2)))osc('sine',150,t,.28,.5,45);if(!intro&&window.IST30&&typeof window.IST30.extra==='function'){try{window.IST30.extra(s,bar,t,osc,mf,ch)}catch(e){}}"+s[_j+len(_k):]
