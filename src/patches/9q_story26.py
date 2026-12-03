# 2.6 STORY26 故事與故事屋（2026-12-03 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 配合 mods/n26d_story.js、mods/n26f_books.js（說明 dev/story26.txt）。這裡只加「掛勾」，沒有那兩個 mod 時一切照舊：
#  1. 1.9 故事拆段 plan()：算完以後交給 window.ST26.plan(r,P) 重排（開場前情集中在第 1～3 關、第 16～25 章新小段、公主寵物小插曲）。
#  2. story19 畫面：window.ST26.list() 可以換這次要播的頁（完整故事加新小段、第 20／25 章結局頁）；avatarOf() 先問 window.ST26.avatar()。
#  3. 故事屋 v4.7 插畫 ART99：crit()（方塊身體的動物）、fbAt()（共用 fullBody）、owlDoc／nurse（白袍身體）先問 window.ST26CRIT／ST26FB／ST26DOC，
#     有回傳就用圓潤全身。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9q 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
# 1. plan()
rep("function plan(c,pages){\n const P=pages||capture(c);",
    "const _st26=(r,P)=>{try{if(window.ST26&&typeof ST26.plan==='function'){const q=ST26.plan(r,P);if(q)return q}}catch(e){console.log('st26 plan',e)}return r};\n"
    "function plan(c,pages){\n const P=pages||capture(c);")
rep(" const R=r.rest.length;if(!R)return r;\n const nseg=Math.min(R,G);",
    " const R=r.rest.length;if(!R)return _st26(r,P);\n const nseg=Math.min(R,G);")
rep("r.segs.push({at,pages:r.rest.slice(k0,k0+n)});k0+=n}\n return r}",
    "r.segs.push({at,pages:r.rest.slice(k0,k0+n)});k0+=n}\n return _st26(r,P)}")
# 2. story19 畫面
rep(" else{const sg=pl.segs[K]||{pages:[]};list=sg.pages;endLabel='繼續冒險';onEnd=()=>go('map')}\n if(!list.length){onEnd();return}",
    " else{const sg=pl.segs[K]||{pages:[]};list=sg.pages;endLabel='繼續冒險';onEnd=()=>go('map')}\n"
    " try{if(window.ST26&&typeof ST26.list==='function'){const o=ST26.list(mode,c,K,pl,P,arg);if(o){if(o.list)list=o.list;if(o.endLabel)endLabel=o.endLabel;if(o.onEnd)onEnd=o.onEnd}}}catch(e){console.log('st26 list',e)}\n"
    " if(!list.length){onEnd();return}")
rep("function avatarOf(t){const m=",
    "function avatarOf(t){try{if(window.ST26&&typeof ST26.avatar==='function'){const a=ST26.avatar(t);if(a)return a}}catch(e){}const m=")
# 3. ART99
rep("function crit(k,x,fy,s,o={}){const [c,b,dk]=BODY[k]||BODY.bunny;",
    "function crit(k,x,fy,s,o={}){if(window.ST26CRIT){try{const _r=window.ST26CRIT(k,x,fy,s,o);if(_r)return _r}catch(e){console.log('st26 crit',e)}}const [c,b,dk]=BODY[k]||BODY.bunny;")
rep("const fbAt=(k,o,cx,fy,h,head)=>{let b='';",
    "const fbAt=(k,o,cx,fy,h,head)=>{if(window.ST26FB){try{const _r=window.ST26FB(k,o||{},cx,fy,h);if(_r)return _r}catch(e){console.log('st26 fb',e)}}let b='';")
rep("const owlDoc=(x,fy,s,o={})=>`",
    "const owlDoc=(x,fy,s,o={})=>(window.ST26DOC&&window.ST26DOC('owl',x,fy,s,o))||`")
rep("const nurse=(x,fy,s)=>`",
    "const nurse=(x,fy,s)=>(window.ST26DOC&&window.ST26DOC('nurse',x,fy,s,{}))||`")
rep("${o.nurse!==false?place(animal('bunny'),94,104,74,74)+body2(131,170,.9,'#FFFFFF','#FF8FB1'):''}",
    "${o.nurse!==false?((window.ST26DOC&&window.ST26DOC('nurse',131,278,1,{}))||place(animal('bunny'),94,104,74,74)+body2(131,170,.9,'#FFFFFF','#FF8FB1')):''}")
