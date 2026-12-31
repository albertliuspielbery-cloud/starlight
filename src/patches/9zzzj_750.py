# 2026-12-31 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
# 7.5.0：衣服和飾品換成新畫風（hero/wear5.js）；window.W5off=1 看改之前
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("\nshow('title');\n","\n"+"\n".join(open('/home/claude/w/s7/hero/%s.js'%f,encoding='utf-8').read() for f in ['wear5','wear5b','wear5g','wear5h','wear5i','wear5j','wear5k','wear5a','wear5x','wear5y','wear5p','wear5v','wear5w','cast5','cast5b','cast5c','cast5d','zoo5','icon5','mk5','dent5'])+"\nshow('title');\n")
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

# 轉圈時的襯裙：短裙、蓬蓬短裙照自己的長度，不會一轉圈就變成長裙
rep("""const p2=pt('rj-pt2',9,111,160,'#EFE6FF',.9),p1=pt('rj-pt1',11,109,157,fill,1);""","""let Y5=168,M5=0;try{const d5=scl.querySelector('path').getAttribute('d'),q5=nums(d5);M5=/^M47 98 ?Q41 122/.test(d5);let m5=0;for(let i=1;i<q5.length;i+=2)m5=Math.max(m5,q5[i]);if(m5>100)Y5=m5}catch(e){}const S5=Y5<150,U5=Y5<136,pm=(cls,x0,x1,y,col,op)=>{const g=mk('rj-j '+cls,[60,138]);g.innerHTML=`<path d="M52 136Q${f2(x0+20)} 148 ${f2(x0)} ${f2(y)}${hem(x0,x1,y,8,7)}Q${f2(x1-20)} 148 68 136Z" fill="${col}" opacity="${op}"/><path d="M${f2(x0)} ${f2(y)}${hem(x0,x1,y,8,7)}" fill="none" stroke="#FFFFFF" stroke-width="1.6" opacity=".9"/>`;return g},p2=M5?pm('rj-pt2',12,108,162,'#EFE6FF',.9):S5?pt('rj-pt2',U5?14:21,U5?106:99,Y5-8,'#EFE6FF',.9):pt('rj-pt2',9,111,160,'#EFE6FF',.9),p1=M5?pm('rj-pt1',14,106,159,fill,1):S5?pt('rj-pt1',U5?16:23,U5?104:97,Y5-11,fill,1):pt('rj-pt1',11,109,157,fill,1);""")
rep('<path d="M60 106V160M51 112Q46 136 40 158M69 112Q74 136 80 158" stroke="#1A1040"','<path d="${S5?`M60 106V${f2(Y5-10)}M51 110Q47 ${f2(Y5-20)} 43 ${f2(Y5-11)}M69 110Q73 ${f2(Y5-20)} 77 ${f2(Y5-11)}`:\'M60 106V160M51 112Q46 136 40 158M69 112Q74 136 80 158\'}" stroke="#1A1040"')

# 轉圈時公主衣服前面的扣子、口袋跟著轉到側面、背面就看不到（W5.turn，hero/wear5w.js）
rep(" // c. 裙子：襯裙、褶線、背面緞帶\n"," if(window.W5&&W5.turn&&W5.on())try{W5.turn(svg,mk,bb,!isG)}catch(e){try{console.log('w5 turn',e&&e.message)}catch(_){}}\n // c. 裙子：襯裙、褶線、背面緞帶\n")

# 王子轉到背面：沒有腰帶的衣服不要多一條金色腰帶（改成淡淡的下襬線）
rep("""<rect x="39" y="115" width="42" height="5" rx="2" fill="#FFC24D"/><path d="M39 117.5H81" stroke="#E0962A" stroke-width=".6" opacity=".7"/>`;""","""${window.W5&&W5.on()?'<path d="M40.4 118.4Q60 121.4 79.6 118.4" stroke="#1A1040" stroke-width="1" opacity=".16" fill="none"/>':'<rect x="39" y="115" width="42" height="5" rx="2" fill="#FFC24D"/><path d="M39 117.5H81" stroke="#E0962A" stroke-width=".6" opacity=".7"/>'}`;""")

# 王子的新衣服（.w5j）不要整件放進「會滑動、照上衣形狀裁切」那一組：外套下襬、燕尾一跳舞就不見（7.4.6 就有的問題）
rep("const mv=kids.slice(i).filter(n=>!/\\brj-j\\b/.test(n.getAttribute('class')||'')&&n.getAttribute('d')!==d);","const mv=kids.slice(i).filter(n=>!/\\brj-j\\b|\\bw5j\\b/.test(n.getAttribute('class')||'')&&n.getAttribute('d')!==d);")

# 王子的新衣服：原本底下那件的扣子、線條留在新衣服的下面（以前搬到最上面，跳舞時會蓋在新衣服上）
rep("if(g0!==bh){mv.forEach(n=>tf.appendChild(n));g0.appendChild(cl);g0.appendChild(wrap)}","const w5=[...g0.children].find(n=>/\\bw5j\\b/.test(n.getAttribute('class')||''));if(w5){const pre=mv.filter(n=>n.compareDocumentPosition(w5)&4),post=mv.filter(n=>!pre.includes(n)),w0=mk('rz-tcl'),t0=mk('rj-j rj-tfd',[60,90]);w0.setAttribute('clip-path',`url(#${id}t)`);w0.appendChild(t0);g0.insertBefore(cl,w5);g0.insertBefore(w0,w5);pre.forEach(n=>t0.appendChild(n));post.forEach(n=>tf.appendChild(n));if(post.length)g0.appendChild(wrap)}else if(g0!==bh){mv.forEach(n=>tf.appendChild(n));g0.appendChild(cl);g0.appendChild(wrap)}")

# 寵物的配件（hero/wear5p.js）
P5="{const w5=window.W5&&W5.petA&&W5.petA(acc);if(w5)return w5}"
rep("function petAcc(acc,g){\n const gold=","function petAcc(acc,g){"+P5+"\n const gold=")
rep("petAcc=function(acc,g){\n const gold=`url(#${g}g)`;\n if(acc==='pfire')","petAcc=function(acc,g){"+P5+"\n const gold=`url(#${g}g)`;\n if(acc==='pfire')")
rep(" pacc32:(g)=>{const P="," pacc32:(g)=>{const w5=window.W5&&W5.petA&&W5.petA('pacc32');if(w5)return w5;const P=")
rep(" pacc34:(g)=>`<path d=\"M77 26"," pacc34:(g)=>window.W5&&W5.petA&&W5.petA('pacc34')||`<path d=\"M77 26")
rep("S36.PACC={pacc38:(g)=>`","S36.PACC={pacc38:(g)=>window.W5&&W5.petA&&W5.petA('pacc38')||`")
rep("return MUFF_DRG();","return window.W5&&W5.petMuffD&&W5.on()?W5.petMuffD():MUFF_DRG();")

# 寵物配件的小圖：只畫那一件（換裝間、收集冊；點開大圖還是戴在寵物身上）
rep("const thumb0=it=>still(","const thumb0=it=>it.slot==='petacc'&&window.W5&&W5.icon&&W5.on()&&W5.icon('petacc',it.id)||still(")
rep("if(it.slot==='petacc')return still(petSVG(base(),it.id));","if(it.slot==='petacc'){const w5=!big&&window.W5&&W5.icon&&W5.on()&&W5.icon('petacc',it.id);return w5||still(petSVG(base(),it.id))}")
