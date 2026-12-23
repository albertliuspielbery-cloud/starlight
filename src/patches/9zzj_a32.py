# 3.2 補齊 A32（故事小事件）—— 2026-12-23 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  故事頁的一排角色：可以指定「這一排最少當成多寬」（data-rmin），東西少的頁主角才不會太大、擋到天空的圖。沒有這個欄位的頁照原本的算法。
#  排好以後叫一次 window.__s33fit（n33a_story.js）：場景裡的小動物跟角色疊到的收起來。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzj_a32 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("const r=a.scrollWidth/100||1;const h=Math.max(60,Math.min(H*.74,W*.92/r));a.style.height=h+'px'}catch(e){}}","const r=Math.max(+a.dataset.rmin||0,a.scrollWidth/100)||1;const h=Math.max(60,Math.min(H*.74,W*.92/r));a.style.height=h+'px';if(window.__s33fit)window.__s33fit(scn)}catch(e){}}")
