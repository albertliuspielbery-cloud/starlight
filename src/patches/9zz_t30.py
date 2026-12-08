# 3.0 整合修正（T30，2026-12-08 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 故事屋聽完故事的小問題：原本固定三個選項（shuffle([0,1,2])），第十季兩本新書有的題目只有兩個選項，畫面出現「undefined」。改成照題目有幾個選項就排幾個。
def rep(o,n,c=1):
    global s
    assert s.count(o)==c,(o,s.count(o));s=s.replace(o,n)
rep("const show=(first)=>{const [qt,opts]=Q[k];const order=shuffle([0,1,2]);","const show=(first)=>{const [qt,opts]=Q[k];const order=shuffle(opts.map((_,i)=>i));")
