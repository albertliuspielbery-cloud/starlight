# 2026-12-31 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
# 7.5.0：衣服和飾品換成新畫風（hero/wear5.js）；window.W5off=1 看改之前
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("\nshow('title');\n","\n"+"\n".join(open('/home/claude/w/s7/hero/%s.js'%f,encoding='utf-8').read() for f in ['wear5','wear5b','wear5g','wear5h','wear5i','wear5j','wear5k','wear5a','wear5x','wear5y','wear5p','wear5e','wear5z','wear5v','wear5w','cast5','cast5b','cast5c','cast5d','zoo5','icon5','mk5','dent5','toy5','ppl5','obj5','room5','liv5','fest5','board5','mini5','color5','cert5','pen5','prop5','prop6'])+"\nshow('title');\n")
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

# 房間的衣櫃：裡面掛的衣服、包包、皇冠、鞋子也換成新的（W5.clo，hero/wear5v.js）
W5C="window.W5&&W5.clo&&W5.on()"
rep("${P.clothes.map((c,i)=>dress(460+i*18,c,i)).join('')}","${"+W5C+"?W5.clo(boy(),0):P.clothes.map((c,i)=>dress(460+i*18,c,i)).join('')}")
rep("""${boy()?`<path d="M455 236V228Q455 224""","""${"""+W5C+"""?W5.clo(boy(),1):boy()?`<path d="M455 236V228Q455 224""")
rep("""<path d="M452 270Q462 262 472 270H452ZM484 270Q494 262 504 270H484Z" fill="${P.clothes[0][0]}" stroke="${P.clothes[0][1]}" stroke-width="1"/>""","""${"""+W5C+"""?W5.clo(boy(),2):`<path d="M452 270Q462 262 472 270H452ZM484 270Q494 262 504 270H484Z" fill="${P.clothes[0][0]}" stroke="${P.clothes[0][1]}" stroke-width="1"/>`}""")

# 衣櫃的金色衣桿：完全水平的線畫不出漸層顏色（一直看不到），斜一點點就有了
rep('<path d="M449 151H507" stroke="url(#r19gd)"','<path d="M449 151L507 151.05" stroke="url(#r19gd)"')

# 換裝間的頭飾小圖：高的、寬的帽子不要切掉（W5.hvb，大小在 hero/wear5z.js）
rep("const vb90=sl=>(CROP90[","const vb90=(sl,it)=>sl==='head'&&it&&window.W5&&W5.hvb&&W5.on()&&W5.hvb(it.id,boy())||(CROP90[")
rep("still(princess(look90(it),'',vb90(it.slot))),it)}finally","still(princess(look90(it),'',vb90(it.slot,it))),it)}finally")
# 我的家聖誕佈置：角落的小雪人換成跟故事裡一樣的雪人
rep("fl2:T(776,396,.95,snowman)","fl2:window.CAST5&&CAST5.wired?T(776,396,1,'<ellipse cx=\"0\" cy=\"-1\" rx=\"19\" ry=\"3.4\" fill=\"#4A3A6A\" opacity=\".2\"/>'+animal('snowman').replace('<svg ','<svg x=\"-33\" y=\"-64\" width=\"66\" height=\"66\" ')):T(776,396,.95,snowman)")

# 貓咪時鐘：耳朵有裡外、花紋，臉上有鼻子和鬍鬚（數字、指針不動）
rep("""if(st==='cat')s+=`<path d="M22 30 L26 6 L44 22Z" fill="${face[1]}"/><path d="M78 30 L74 6 L56 22Z" fill="${face[1]}"/><path d="M27 24 L29 12 L38 21Z" fill="#FFC9D9"/><path d="M73 24 L71 12 L62 21Z" fill="#FFC9D9"/>`;""",
"""if(st==='cat'&&!window.C5off)s+=['','translate(100 0) scale(-1 1)'].map(t=>`<g transform="${t}"><path d="M16 36C14.4 24 17.4 10 22.6 3.4C24 1.8 26 1.8 27.4 3C35 9 42 16 45.6 23Z" fill="#E8973A"/><path d="M17.6 33C16.6 23 19 11.6 23.4 5.6C24.4 4.4 25.8 4.4 26.8 5.2C33 10.4 38.6 16 42 21.6Z" fill="#FFBE66"/><path d="M22.6 26C22.2 19.6 23.4 13.6 25.2 10C29.4 13.4 33 17 35.6 21Z" fill="#FFB9CC"/><path d="M20.4 20C20.8 15 22.2 10.6 24 8" stroke="#FFF0D0" stroke-width="1.7" stroke-linecap="round" fill="none"/></g>`).join('');
 else if(st==='cat')s+=`<path d="M22 30 L26 6 L44 22Z" fill="${face[1]}"/><path d="M78 30 L74 6 L56 22Z" fill="${face[1]}"/><path d="M27 24 L29 12 L38 21Z" fill="#FFC9D9"/><path d="M73 24 L71 12 L62 21Z" fill="#FFC9D9"/>`;""")
rep("""if(st==='cat')s+=`<circle cx="38" cy="62" r="3" fill="#FFB3C8" opacity=".7"/><circle cx="62" cy="62" r="3" fill="#FFB3C8" opacity=".7"/>`;""",
"""if(st==='cat')s+=window.C5off?`<circle cx="38" cy="62" r="3" fill="#FFB3C8" opacity=".7"/><circle cx="62" cy="62" r="3" fill="#FFB3C8" opacity=".7"/>`:`<path d="M12 45A38 38 0 0 1 30 20" stroke="#FFE3AC" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M85.6 66A38 38 0 0 1 68 85.4" stroke="#C4761E" stroke-width="2" stroke-linecap="round" fill="none" opacity=".45"/><ellipse cx="34" cy="65.4" rx="5" ry="3.2" fill="#FF9DB4" opacity=".6"/><ellipse cx="66" cy="65.4" rx="5" ry="3.2" fill="#FF9DB4" opacity=".6"/><path d="M46.6 62.4C46.6 60.6 53.4 60.6 53.4 62.4C53.4 64.2 51.2 66 50 66C48.8 66 46.6 64.2 46.6 62.4Z" fill="#F2708C"/><path d="M50 66V68M50 68Q46.6 71.6 43.4 68.8M50 68Q53.4 71.6 56.6 68.8" stroke="#8A5A3A" stroke-width="1.4" stroke-linecap="round" fill="none"/><path d="M32 70.4L20.6 72.6M33 74L23.4 78.4M68 70.4L79.4 72.6M67 74L76.6 78.4" stroke="#B98A5A" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>`;""")
# 時鐘：12、3、6、9 不再被粗刻度壓住（看不清楚），數字放大；圓時鐘、星星時鐘的邊框加亮面
rep("""for(let i=0;i<12;i++){const a=i*30*Math.PI/180,r1=R0-4,r2=i%3?R0-8:R0-11;s+=`<line""","""const n5=!window.C5off;if(n5&&st==='star')s=[0,1,2,3,4].map(i=>{const a=(i*72-90)*Math.PI/180,b=a-Math.PI/5,q=(r,t)=>(50+r*Math.cos(t)).toFixed(1)+' '+(52+r*Math.sin(t)).toFixed(1);return `<path d="M50 52L${q(49,a)}L${q(22,b)}Z" fill="#B9A2F6"/><circle cx="${(50+46*Math.cos(a)).toFixed(1)}" cy="${(52+46*Math.sin(a)).toFixed(1)}" r="4.2" fill="#FFD45E" stroke="#C98A1E" stroke-width=".8"/>`}).reduce((x,y)=>x+y,s.split('<circle')[0])+'<circle'+s.split('<circle').slice(1).join('<circle');
 if(n5&&st==='round')s+='<path d="M12 45A38 38 0 0 1 30 20" stroke="#FFDDEE" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M85.6 66A38 38 0 0 1 68 85.4" stroke="#D2508E" stroke-width="2" stroke-linecap="round" fill="none" opacity=".45"/>';
 for(let i=0;i<12;i++){if(n5&&st!=='star'&&i%3===0)continue;const a=i*30*Math.PI/180,r1=R0-4,r2=i%3?R0-8:R0-11;s+=`<line""")
rep("""if(st!=='star')s+=`<text x="50" y="27" font-size="9" text-anchor="middle" fill="#4A3A7A" font-family="var(--latin),sans-serif" font-weight="800">12</text>""","""if(st!=='star'&&n5)s+=[[50,29.4,12],[77,56.6,3],[50,83.4,6],[23,56.6,9]].map(q=>`<text x="${q[0]}" y="${q[1]}" font-size="13" text-anchor="middle" fill="#4A3A7A" font-family="var(--latin),sans-serif" font-weight="800">${q[2]}</text>`).join('');else if(st!=='star')s+=`<text x="50" y="27" font-size="9" text-anchor="middle" fill="#4A3A7A" font-family="var(--latin),sans-serif" font-weight="800">12</text>""")
# 王子房間架子上的小恐龍
_a='<g transform="translate(64 0)"><path d="M-10 0V-8Q-10 -16 -2 -16H4L6 -22Q12 -24 12 -18L10 -12Q10 0 6 0Z" fill="#6CC48A"/>'
assert s.count(_a)==1;_i=s.index(_a);_j=s.index('</g>',_i)+4;_o=s[_i:_j]
s=s[:_i]+'${window.ICON5&&!window.C5off?`<svg x="46" y="-31.6" width="33" height="33" viewBox="0 0 100 100">${ICON5.inner(\'trex\')}</svg>`:`'+_o+'`}'+s[_j:]

# 房間地上那顆星星球
rep("""ball.setAttribute('aria-label','球');ball.innerHTML='<svg viewBox="0 0 40 40">""","""ball.setAttribute('aria-label','球');ball.innerHTML=window.TOY5&&TOY5.on()?TOY5.rb():'<svg viewBox="0 0 40 40">""")

# 房間的衣櫃、書桌補厚度和光影（hero/liv5.js）
rep("svg.innerHTML=furniSVG();","svg.innerHTML=(()=>{const d=furniSVG();try{return window.LIV5&&LIV5.on()?LIV5.r19(d):d}catch(e){console.log('r19 5',e);return d}})();")

# 六個節日的房間佈置（hero/fest5.js）
rep("function decoSVG(k){const g='fs9'+(++U)+'_';const a=ART[k](g);","function decoSVG(k){const g='fs9'+(++U)+'_';const a=ART5(k,g);")
rep("function thumbSVG(k,vb='0 0 200 125'){const g='fs9t'+(++U)+'_';const a=ART[k](g);","function ART5(k,g){try{if(window.FEST5&&FEST5.on()&&FEST5.ART[k])return FEST5.ART[k]()}catch(e){console.log('fest5',k,e)}return ART[k](g)}\nfunction thumbSVG(k,vb='0 0 200 125'){const g='fs9t'+(++U)+'_';const a=ART5(k,g);")

# 舊題目互動板換新畫法（BOARD5）：過馬路、擺餐具、跳舞、接星星
rep('play.innerHTML=`<div class="road"><div class="tlight"','const _b5=window.BOARD5&&BOARD5.on();play.innerHTML=`<div class="road">${_b5?BOARD5.road():\'\'}<div class="tlight"',1)
rep('<div class="car" id="car">${art(\'🚗\')}</div>','<div class="car" id="car">${_b5&&BOARD5.car()||art(\'🚗\')}</div>',1)
rep("table(play,sp){const T=[['🍴','叉子','left','左邊'],['🥄',","table(play,sp){const _b5=window.BOARD5&&BOARD5.on();const T=[[_b5?'i:b5fork':'🍴','叉子','left','左邊'],[_b5?'i:b5spoon':'🥄',",1)
rep('<div class="tableset"><div class="mat">','<div class="tableset"><div class="mat${_b5?\' b5m\':\'\'}">',1)
rep("<div class=\"plate\">${art('🍽️')}</div><button class=\"tslot\" data-v=\"right\"","<div class=\"plate\">${art(_b5?'i:b5plate':'🍽️')}</div><button class=\"tslot\" data-v=\"right\"",1)
rep('<div class="dfloor"><div class="dancer" id="dancer">','<div class="dfloor${window.BOARD5&&BOARD5.on()?\' b5d\':\'\'}">${window.BOARD5&&BOARD5.on()?BOARD5.stage():\'\'}<div class="dancer" id="dancer">',1)
rep('<path d="${starD(32,35,30)}" fill="var(--c)" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><span>${v}</span>','<path d="${starD(32,35,30)}" fill="var(--c)" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="${starD(32,35,23)}" fill="#fff" opacity=".26"/><path d="M32 6L38 26L60 28L50 36Q44 24 32 24Q22 24 16 34L4 28L26 26Z" fill="#fff" opacity=".28"/><ellipse cx="25" cy="24" rx="4.6" ry="2.2" fill="#fff" opacity=".85" transform="rotate(-38 25 24)"/></svg><span>${v}</span>',1)
# 元宵節：房間跟其他節日一樣亮（Albert 12/31 說暗暗的），只有窗外是晚上，燈籠旁邊加暖光
rep('lantern:g=>`<rect x="-400" y="0" width="1600" height="400" fill="#1C1E5E" opacity=".2"/>${glow(g,245,70,110,\'lg\',.7)}${glow(g,40,82,70,\'lg\',.6)}${glow(g,780,82,60,\'lg\',.6)}${glow(g,74,356,80,\'lg\',.6)}${topLow.map(([x])=>glow(g,x,30,26,\'lg\',.6)).join(\'\')}','lantern:g=>`<rect x="-400" y="0" width="1600" height="400" fill="#FFB648" opacity=".07"/>${glow(g,245,70,130,\'lg\',.8)}${glow(g,40,82,84,\'lg\',.7)}${glow(g,780,82,76,\'lg\',.7)}${glow(g,74,356,100,\'lg\',.75)}${topLow.map(([x])=>glow(g,x,30,32,\'lg\',.75)).join(\'\')}',1)
rep('<rect x="-400" y="0" width="1600" height="400" fill="#2FC0B0" opacity=".07"/>','<rect x="-400" y="0" width="1600" height="400" fill="#2FC0B0" opacity=".035"/>',1)

# 火箭飛行：火箭、星星、隕石、月亮換成新畫的圖（MINI5.RK，圖還沒載好時先畫原本的）
rep("if(window.__RK24&&__RK24.dest(cx,mx,mr,t,calm)){}else{","const _m5=window.MINI5&&MINI5.on()&&MINI5.RK;if(window.__RK24&&__RK24.dest(cx,mx,mr,t,calm)||_m5&&_m5.dest(cx,'moon',mx,300,mr)){}else{",1)
rep("for(const o of G.objs){if(o.k==='S'){star(","for(const o of G.objs){if(_m5&&(o.k==='S'?_m5.star(cx,o.x,o.y,o.r,calm?0:t):o.k==='M'&&_m5.rock(cx,o,calm)))continue;if(o.k==='S'){star(",1)
rep("fk=calm?1:(.85+Math.random()*.3);cx.fillStyle='#FFB04A';","fk=calm?1:(.85+Math.random()*.3);if(!(_m5&&_m5.ship(cx,fl*fk))){cx.fillStyle='#FFB04A';",1)
rep("cx.fillStyle='#6FA8E8';cx.fillRect(-20,22,40,6);","cx.fillStyle='#6FA8E8';cx.fillRect(-20,22,40,6)}",1)

# 塗色本：重畫的新頁排在原來那一張的位置（hero/color5.js）
rep("sort((x,y)=>(+x.dataset.i)-(+y.dataset.i))","sort((x,y)=>{const o=b=>{const p=PICS[+b.dataset.i];return p&&p.o5!=null?p.o5:+b.dataset.i};return o(x)-o(y)})")

# 載入畫面：跟 App 開啟畫面同一張圖（hero/boot.svg，由 src/tools/splash.js 產生），接起來不會閃
rep('<div style="font-size:44px">✨</div><div id="bootmsg">星光公主載入中…</div></div>',open('/home/claude/w/s7/hero/boot.svg',encoding='utf-8').read()+'<div id="bootmsg" style="position:relative;margin-top:min(58vh,560px);text-shadow:0 2px 6px rgba(10,6,40,.6)">星光小冒險載入中…</div></div>',1)

# 南極底圖的企鵝、小海豹：換成跟角色同一個畫法（hero/pen5.js）；一群的用 <use> 重複，畫面不會變重
rep("const p=chick?'c':(pal||'a'),z=chick?.68:1.05;\n return T(","const p=chick?'c':(pal||'a'),z=chick?.68:1.05;\n if(window.PEN5&&!window.P5Goff)return T(x,y,k,`<use href=\"#${PG5}${chick?'c':'a'}\" transform=\"scale(${(flip?-1:1)*(chick?.52:.76)} ${chick?.52:.76}) translate(-50 -91)\"/>`);\n return T(",1)
rep("function polarSouth(W,H){const {P,s}=sc(W,H);const GY=H*(P?.76:.72),SY=GY-H*(P?.14:.17);let d=`<defs>","let PG5='p5g';\nfunction polarSouth(W,H){const {P,s}=sc(W,H);const GY=H*(P?.76:.72),SY=GY-H*(P?.14:.17);const N5=window.PEN5&&!window.P5Goff?window.PEN5:null;if(N5)PG5=N5.uid();let d=(N5?`<defs><g id=\"${PG5}a\">${N5.peng()}</g><g id=\"${PG5}c\">${N5.peng({c:'c'})}</g></defs>`:'')+`<defs>",1)
rep("d+=T(lx,ly,s*(P?.7:.8),`<ellipse cx=\"0\" cy=\"2\" rx=\"34\" ry=\"5\" fill=\"url(#p0sh)\"/>","d+=N5?T(lx,ly,s*(P?.7:.8),`<g transform=\"scale(.86) translate(-50 -91)\">${N5.seal()}</g>`):T(lx,ly,s*(P?.7:.8),`<ellipse cx=\"0\" cy=\"2\" rx=\"34\" ry=\"5\" fill=\"url(#p0sh)\"/>",1)

# 答案只有一個色塊的（硬幣、橡皮擦）：放上真的圖
rep('["c:#C8A050","硬幣"]','["i:s31c10","硬幣"]',1)
rep('["c:#FF9FB0","橡皮擦"]','["i:s31eraser","橡皮擦"]',1)
