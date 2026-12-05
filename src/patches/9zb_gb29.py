# 2.9 GB29（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 浮沉小水盆：回合數可以由 n29c 改成 8（const→let）；沉、浮的動畫可以放慢（window.__gb29slow，沒有就照舊）
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,(old[:60],s.count(old))
    s=s.replace(old,new)
rep("const FS_N=6;","let FS_N=6;")
rep("{duration:1100*k,easing:'ease-out',fill:'forwards'}","{duration:1100*k*(window.__gb29slow||1),easing:'ease-out',fill:'forwards'}")
rep("{duration:1500*k,easing:'cubic-bezier(.2,.5,.4,1)',fill:'forwards'}","{duration:1500*k*(window.__gb29slow||1),easing:'cubic-bezier(.2,.5,.4,1)',fill:'forwards'}")
