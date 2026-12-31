# 2026-12-31 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
# 7.5.0：衣服和飾品換成新畫風（hero/wear5.js）；window.W5off=1 看改之前
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("\nshow('title');\n","\n"+"\n".join(open('/home/claude/w/s7/hero/%s.js'%f,encoding='utf-8').read() for f in ['wear5','wear5b','wear5g','wear5h','wear5i','wear5j','wear5k','wear5a','wear5x','wear5y','wear5w','cast5','cast5b','cast5c','cast5d','zoo5','icon5','mk5','dent5'])+"\nshow('title');\n")
# 圖鑑：先不畫（mods/n33b1_body.js 的 dexFix 看得到才畫）
rep('<span class="dpic">${animal(k)}</span><b>${ok?zh:','<span class="dpic">${window.SEA33?"":animal(k)}</span><b>${ok?zh:')
# 第 12～21 章的故事角色（biped、standing）
rep("function biped(k,o={}){const P=SP[k];","function biped(k,o={}){if(window.CAST5&&CAST5.wired&&k!=='dog'&&k!=='pig'&&CAST5.has(k))try{return wrap(CAST5.biped(k,o))}catch(e){console.log('biped c5',k,e)}const P=SP[k];")
rep("function standing(k,o={}){let s=","function standing(k,o={}){if(window.CAST5&&CAST5.wired&&CAST5.has(k))try{return wrap(CAST5.standing(k,o))}catch(e){console.log('standing c5',k,e)}let s=")
# 王子：動物裝（帽子、身體、尾巴連在一起）、披風、牛仔帽
rep("const hood=F.hood?{dino:","const hood=F.hood?window.W5&&W5.on()?W5.hood(g,F):{dino:")
rep("const hoodTop=F.hood==='dino'?","const hoodTop=F.hood&&window.W5&&W5.on()?W5.hoodTop(g,F,hair):F.hood==='dino'?")
rep("if(F.k==='onesie')body=`","if(F.k==='onesie')body=window.W5&&W5.on()?W5.onesie(g,F):`")
rep("if(F.tail==='dino')tail=`","if(F.tail==='dino')tail=window.W5&&W5.on()?W5.tail(g,F):`")
rep("if(F.tail==='shark')tail=`","if(F.tail==='shark')tail=window.W5&&W5.on()?W5.tail(g,F):`")
rep(" if(BK[look.back])back=BK[look.back];else if("," const bk5=look.back&&window.W5?W5.backB(look.back):'';if(bk5)back=bk5;else if(BK[look.back])back=BK[look.back];else if(")
rep("let hat=HD[look.head]||'';if(F.hood&&","let hat=(window.W5&&W5.on()&&W5.hat[look.head]?W5.hat[look.head]():HD[look.head])||'';if(F.hood&&")
# 公主：翅膀、披風、職業服
rep("${RD40.sleeveDefs(g,D)}${IDOL.jacketDefs(g,D)}</defs>${BACK[look.back]||''}","${RD40.sleeveDefs(g,D)}${IDOL.jacketDefs(g,D)}</defs>${look.back&&window.W5&&W5.backG(look.back)||BACK[look.back]||''}")
rep(" ${skirt}</g>${({ball:"," ${skirt}${window.W5?W5.jobS(look.dress):''}</g>${({ball:")
rep(" ${RD40.pArms(g,sk)}\n ${RD40.pSleeves(g,D)}"," ${window.W5?W5.jobG(look.dress,g,D):''}${RD40.pArms(g,sk)}\n ${RD40.pSleeves(g,D)}")
rep("${collar}${RD40.bNeck(g,sk)}${hood||H.back}","${collar}${RD40.bNeck(g,sk)}${window.W5&&W5.neckB?W5.neckB(F):''}${hood||H.back}")
# 主角的關節（跳舞、跟著做動作）是照公主、王子的畫法原文切開的：上面改了畫法，切開的位置也要跟著改，不然整組動作會關掉
rep("""["${BACK[look.back]||''}${BF42.shoeShadow(g)}<g class=\\"breathe\\">\\n ${HB[hs]||HB.long}", W('back',"${BACK[look.back]||''}")""","""["${look.back&&window.W5&&W5.backG(look.back)||BACK[look.back]||''}${BF42.shoeShadow(g)}<g class=\\"breathe\\">\\n ${HB[hs]||HB.long}", W('back',"${look.back&&window.W5&&W5.backG(look.back)||BACK[look.back]||''}")""")
rep("""['${collar}${RD40.bNeck(g,sk)}',W('body','${collar}${RD40.bNeck(g,sk)}')]""","""["${collar}${RD40.bNeck(g,sk)}${window.W5&&W5.neckB?W5.neckB(F):''}",W('body',"${collar}${RD40.bNeck(g,sk)}${window.W5&&W5.neckB?W5.neckB(F):''}")]""")
