# 2.5 今天的小客人（V25）改 p19 家長設定（m99zzzzzzzz_parent19）—— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 1. 「每天先複習 5 關」改成可以選 1／3／5 關（V2.p19n；沒有＝5，舊設定照舊；開關仍預設關）。
# 2. 複習提示卡多一顆「小客人」按鈕（window.__v25gate，n25g_visit.js），小客人做完算 1 關（n25g 呼叫 __p19.addDone('v25')）。
# 3. CAND：小客人的 2 題（pmode k:'v25'）過關時，不要被當成「重玩第 c 章第 1 關」再算一次。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9l 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
rep("const need=()=>Math.min(NEED,passedCount());",
    "const nNeed=()=>{try{const n=+V2.p19n;return [1,3,5].includes(n)?n:NEED}catch(e){return NEED}};\nconst need=()=>Math.min(nNeed(),passedCount());")
rep("if(k&&ON.park()&&S.level===k.i&&S.ch===k.c){",
    "if(k&&ON.park()&&S.level===k.i&&S.ch===k.c&&!(S.pmode&&S.pmode.k==='v25')){")
rep("""<div class="pr19btns"><button class="btn pr19go" type="button">去複習</button>${quizAvail()?'<button class="btn2 pr19quiz" type="button">星星小考</button>':''}</div>""",
    """<div class="pr19btns"><button class="btn pr19go" type="button">去複習</button>${quizAvail()?'<button class="btn2 pr19quiz" type="button">星星小考</button>':''}${(()=>{try{return window.__v25gate?window.__v25gate.html():''}catch(e){return ''}})()}</div>""")
rep(""" const qb=card.querySelector('.pr19quiz');""",
    """ try{window.__v25gate&&window.__v25gate.bind(card,ov)}catch(e){}
 const qb=card.querySelector('.pr19quiz');""")
rep("""+row('p19park','每天先複習 5 關才能去遊樂園',`每天第一次去遊樂園前，先重玩 5 關玩過的關卡（星星小考算 1 關）。公主、王子分開算。`);""",
    """+row('p19park','每天先複習才能去遊樂園',`每天第一次去遊樂園前，先重玩幾關玩過的關卡（星星小考、今天的小客人各算 1 關）。公主、王子分開算。`)
   +`<div class="pr19set" data-pr19k="p19n"><span class="lab">要先複習幾關</span><div class="seg">${[1,3,5].map(n=>`<button type="button" data-p19n="${n}" aria-pressed="${nNeed()===n}">${n} 關</button>`).join('')}</div></div>`;""")
rep("""  d.querySelectorAll('[data-pr19]').forEach(b=>b.onclick=()=>{""",
    """  d.querySelectorAll('[data-p19n]').forEach(b=>b.onclick=()=>{try{V2.p19n=+b.dataset.p19n;sv2()}catch(e){}d.querySelectorAll('[data-p19n]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));try{sfx('pop')}catch(e){}});
  d.querySelectorAll('[data-pr19]').forEach(b=>b.onclick=()=>{""")
