# 2.9 W29 描描寫寫修正（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 寫字模組 m99x 加三個掛勾，給 mods/n29a_write.js 用；沒有 n29a（或出錯）時完全照舊。
# 1. 自由練習挑字：window.__w29pick() 回傳這一題要寫的字（一輪 5 個不同的字、注音英文分開）
# 2. 自由練習「寫對就過不重複」：不再在下一題插入「用虛線再練一次」，完成卡也不說「下一題用虛線描」
# 3. 寫完一個字：window.__w29done(字, 星星, 階段, 題目) → 給字卡收集品
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,(old[:60],s.count(old))
    s=s.replace(old,new)
rep("if(curCode()==='wfree'||a[0]==='wp')return bP(play,sp,learned().length||a[0]==='wp'?null:a[1]);",
    "if(curCode()==='wfree'||a[0]==='wp'){try{if(typeof window.__w29pick==='function'){const c=window.__w29pick();if(c&&CH[c])return bP(play,sp,c)}}catch(e){console.log('w29pick',e)}return bP(play,sp,learned().length||a[0]==='wp'?null:a[1])}")
rep("if(back&&!q.test&&Array.isArray(S.qs)){S.qs.splice",
    "if(back&&!q.test&&!(q.practice&&window.__w29pick)&&Array.isArray(S.qs)){S.qs.splice")
rep(" else if(back){ln=line('W42')",
    " else if(back&&!(q.practice&&window.__w29pick)){ln=line('W42')")
rep(" q.result={stars,back,stage:stg+1};",
    " q.result={stars,back,stage:stg+1};try{if(typeof window.__w29done==='function')window.__w29done(c,stars,stg+1,q)}catch(e){console.log('w29done',e)}")
