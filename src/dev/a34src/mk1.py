# 一次性：從 logic_raw.js（第十二季接線）改出 logic.js 的骨架，之後直接改 logic.js。2026-12-24 星光工作室
import re,os
H=os.path.dirname(os.path.abspath(__file__));s=open(H+'/logic_raw.js',encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
def block(a,b,new):          # 從 a（含）到 b（不含）換掉
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
block('/* =====','(function(){if(typeof window.__ev',"""/* ================= 3.3 第十三季「好朋友的心」第七十一～七十五章（n34a1_s13logic.js，接進遊戲） =================
   2026-12-24　星光工作室 Starlight Studio　｜　著作權與 IP 屬於星光工作室（全部原創）。
   接法照第十二季 n32a1_s12logic.js（同一套步驟，章號、季名、購買項目、獎狀從 SZ 來）；原始碼 dev/a34src/logic.js、events.js，用 dev/a34src/asm.py 組成。
   資料：window.__s13data（n34a0_s13data.js，dev/gen_s13.py 產生）。第十二季沒接上：第十三季不接。
   美術：B33 的 ART33（friend／item／card／piece／heart／cert）、PET73（寵物）、S73（衣服）；C33 的場景 BG71／CHBG。都排在後面 → 一律「用到的那一刻」才讀；沒有圖用這裡畫的暫代圖（圓潤全身、不用手機 emoji）。
   新題型：n34a2_types.js；第十一季的題型資料（OK31、ORDER31、QUEST31、ZY、PW、PH_LET）在這裡併進去。
   愛心拼圖：每章結局拼上一片（V2.pz33＝{71:1,…}），第七十五章拼好，頒「星光好朋友」獎狀。
   故事事件、小客人、第二輪明信片：第 20～22 段。動畫只用淡入、移動、亮光；人物沒有整體放大縮小。 */
""")
rep('SEG:X.SEG12||null','SEG:X.SEG13||null');rep('GIFT:X.G32GIFT||[]','GIFT:X.G33GIFT||[]')
s=s.replace('第十二季先不接','第十三季先不接')
rep("if(!window.__s11||window.__s11.off){console.log('s13: 第十一季沒有接上，第十三季先不接')","if(!window.__s12||window.__s12.off){console.log('s13: 第十二季沒有接上，第十三季先不接')")
block("const SZ={n:12","const CH13=","""const SZ={n:13,cn:'十三',arc:'第十五段',arcT:'好朋友的心',c0:71,stage:'stage15',stageName:'第七十一～七十五章',prevFin:'.fin12',prevP:'p.s12',
 cert:'星光好朋友',certKey:'cert13_',ic:'i:s13arc',icFB:'💗',
 icons:['👋','🤝','👏','🌼','💗'],chic:['i:s13c71','i:s13c72','i:s13c73','i:s13c74','i:s13c75'],
 fallbackBG:{class71:'class69',door71:'class69',yard71:'field67',block72:'class69',calm72:'class69',castle72:'class69',field73:'field67',tunnel73:'field67',finish73:'field67',shelf74:'class69',shop74:'class69',pot74:'class69',fair75:'field67',booth75:'field67',nook75:'library42kids',stage75:'field67'}};
""")
s=s.replace('// CHAPTERS 的 index：65～69','// CHAPTERS 的 index：70～74')
rep("'第十二季，身體小博士！'","'第十三季，好朋友的心！'")
rep('（第十二季要接在第六十五章後面）','（第十三季要接在第七十章後面）')
rep("put('OK31',X.OK32);put('ORDER31',X.ORDER32);put('TALLY31',X.TALLY32);put('QUEST31',X.QUEST32);","put('OK31',X.OK33);put('ORDER31',X.ORDER33);put('QUEST31',X.QUEST33);")
rep("put('T11',X.QT32);put('MG31',X.MG32CHEF)}}","put('T11',X.QT33)}\n const S12D0=window.__s12data;if(S12D0&&S12D0.PW&&X.PW)Object.keys(X.PW).forEach(k=>{if(!(k in S12D0.PW))S12D0.PW[k]=X.PW[k]})}")
rep("window.__s13art=()=>({missing:['ART33','PET73'].filter(k=>!window[k])});","window.__s13art=()=>({friend:!!(window.ART33&&ART33.friend),pet:!!window.PET73,scene:!!window.BG71});")
s=s.replace("console.log('art32'","console.log('art33'").replace("console.log('ia12'","console.log('ia13'")
s=s.replace('/* ---------- 美術：用到的那一刻才讀（B32 的 n32e*、n32g* 排在後面） ---------- */','/* ---------- 美術：用到的那一刻才讀（B33 的 n34b*、C33 的 n34c* 排在後面） ---------- */')
# 1. 圖示
block('/* ---------- 1. 圖示','/* ---------- 2. 新朋友','@@ICONS@@\n')
block('/* ---------- 2. 新朋友','/* ---------- 3. 題庫','@@FRIENDS@@\n')
rep("ROOM13.push(['body32',P.room[0],P.room[1],c])","ROOM13.push(['pal33',P.room[0],P.room[1],c])")
s=s.replace('// 衣服：先借現有的（暫代），B32 的 ART33.hook() 會換成真的','// 衣服：先借現有的（暫代），B33 的 S73.hook() 會換成真的')
block("const dressFB=()=>","dressFB();","""const dressFB=()=>CH13.forEach(c=>{const P=PZ(c);try{if(P.dress){const d=P.dress[0];if(!DRESS[d]){const s=DRESS[c===73?'dress37':'dress30']||DRESS.dress37||DRESS.basic;if(s)DRESS[d]=Object.assign({},s)}}
  if(P.boy){const b=P.boy[0];if(!BFIT[b]){const s=BFIT.b_tee||BFIT.b_basic;if(s)BFIT[b]=Object.assign({},s,{n:P.boy[1],chapter:c})}}}catch(e){console.log('dress71',e)}});
""")
block("// 寵物：ICONPET","const PETS13=","@@PET@@\n")
s=s.replace("console.log('pet66'","console.log('pet73'").replace("console.log('pet12reg'","console.log('pet13reg'")
rep("{h:[50,24],n:[50,60],s:.8}","{h:[50,22],n:[50,62],s:.8}")
s=s.replace('// 所有 mod 跑完以後：寵物錨點、呼叫 B32 的 hook()（衣服、配件、房間）','// 所有 mod 跑完以後：寵物錨點、呼叫 B33 的 hook()（衣服、配件、房間）')
rep("const A=ART();if(A&&typeof A.hook==='function'&&window.__s66hooked!==1){A.hook();window.__s66hooked=1}}catch(e){console.log('s66hook',e)}},0);",
 "[window.S73,window.ART33].forEach(A=>{if(A&&typeof A.hook==='function'&&!A.__s13hooked){A.__s13hooked=1;try{A.hook()}catch(e){console.log('s73hook',e)}}})}catch(e){console.log('s73hook',e)}},0);")
block("// 房間：新的一格「健康角落」","window.__s13GIFT=GIFT;","@@ROOM@@\n")
s=s.replace('/* ---------- 5. 大地圖第十四段、章節 ---------- */','/* ---------- 5. 大地圖第十五段、章節 ---------- */')
rep("/:(6[6-9]|70)\\b/","/:(7[1-5])\\b/")
block("const FRIEND13={","try{if(window.__ST19SPK)","const FRIEND13={'博博':'owl_teacher','博博老師':'owl_teacher','貓頭鷹老師博博':'owl_teacher','朵朵':'donkey71','小驢子朵朵':'donkey71','墩墩':'rhino72','小犀牛墩墩':'rhino72','飛飛':'cheetah73','小獵豹飛飛':'cheetah73','巧巧':'parrot74','小鸚鵡巧巧':'parrot74','山羊爺爺':'goat75','爺爺':'goat75'};\n")
rep("const who=k=>c===66&&k===1?'sheep_nurse':c===67&&k>=1&&k<=2?'kala':c===68&&k===1?'hippo68':c===69&&k===2?'beaver69':hp;","const who=k=>c===71&&(k===1||k===0)?'owl_teacher':c===72&&k===T.length-1?'owl_teacher':hp;\n const ear=k=>c===71?'down':'up',ps=k=>c===71?'stand':c===72&&k===2?'sad':c===74&&k>=2?'stand':'stand';")
s=s.replace("s11story s12story","s11story s12story s13story") if "s11story s12story" in s else s
rep("animal(who(k))}</span>`:`${princess(S.look)}<span class=\"bob\">${animal(who(k))}</span>`","figS(who(k),ps(k),ear(k))}</span>`:`${princess(S.look)}<span class=\"bob\">${figS(who(k),ps(k),ear(k))}</span>`")
s=s.replace('還沒玩到第十二季的，一般問答不抽第十二季的題目','還沒玩到第十三季的，一般問答不抽第十三季的題目')
s=s.replace('__u12','__u13').replace("'q66lv'","'q71lv'").replace("'q66gen'","'q71gen'").replace("'th66'","'th71'")
s=s.replace('第 66～69 章各一句；第 70 章用季完結','第 71～74 章各一句；第 75 章用季完結')
s=s.replace('/* ---------- 10. 第六十五章大結局：接到第十二季 ---------- */','/* ---------- 10. 第七十章大結局：接到第十三季 ---------- */').replace('_ce65','_ce70').replace("'fin11to12'","'fin12to13'")
block("/* ---------- 11. 章末禮物","{const _rw=REWARD.chapter;","@@PUZZLE@@\n")
block("/* ---------- 12.","const C13K=","/* ---------- 12. 第十三季完結：愛心拼圖拼好＋獎狀「星光好朋友」 ---------- */\n")
block("const PH_BADGE=","function certHTML(o)","@@BADGE@@\n")
rep("const s=call('certHTML',o);if(s)return s;","const s=call('certHTML',o);if(s)return s;const ca=call('cert');")
rep("${DATA.NB.map(n=>stampSVG(n[1],true)).join('')}","${DATA.NB.map(n=>pieceSVG(n[1],true)).join('')}")
rep("[vis(window.__cert11Visible),'11',T11,'第十一季'],[true,'12',FIN13.cert_title,`第${SZ.cn}季`]]","[vis(window.__cert11Visible),'11',T11,'第十一季'],[vis(window.__cert12Visible),'12',T12F,'第十二季'],[true,'13',FIN13.cert_title,`第${SZ.cn}季`]]")
rep("T11=(window.S11FIN&&window.S11FIN.cert_title)||'星光小藝術家';","T11=(window.S11FIN&&window.S11FIN.cert_title)||'星光小藝術家',T12F=(window.S12FIN&&window.S12FIN.cert_title)||'身體小博士';")
rep("const open=s=>s==='12'?certShow13():","const open=s=>s==='13'?certShow13():s==='12'?window.cert12Show():")
rep(",'12':BADGE()}",",'12':bd(()=>window.S12BADGE()),'13':BADGE()}")
s=s.replace('s10cp s11cp s13cp','s10cp s11cp s12cp s13cp')
rep("fin4 fin9 fin10 fin11 fin13","fin4 fin9 fin10 fin11 fin12 fin13")
rep("看筆記","看拼圖")
rep("bgHas('morning70')?'morning70'","bgHas('stage75')?'stage75'")
rep("['sub32','cmp32','hand32','ten31','tally31'].includes(t)?'ma':'li'","['cal33','score33','shop33','more33'].includes(t)?'ma':'li'")
s=s.replace("'pcat12'","'pcat13'").replace("'pt12'","'pt13'").replace("'dex12'","'dex13'").replace("'intro12'","'intro13'").replace("'applock12'","'applock13'").replace("'parent12'","'parent13'")
s=s.replace('/* ---------- 14. 圖鑑：第十二季的朋友；寶物「身體小博士筆記」一排（五個章） ---------- */','/* ---------- 14. 圖鑑：第十三季的朋友；寶物「愛心拼圖」一排（五片） ---------- */')
rep("||'身體小博士筆記';\n{const _dx","||'愛心拼圖';\n{const _dx")
rep("stampSVG(DATA.NB[x.k][1],true)}</span>`:WICON.stamp","pieceSVG(DATA.NB[x.k][1],true)}</span>`:WICON.stamp")
s=s.replace("'這個章還沒蓋喔！'","'這一片還沒拼上喔！'")
rep("App：stage14「第六十六～七十章」","App：stage15「第七十一～七十五章」")
rep("const s11=$('.f3seg[data-seg=\"s11\"]',d);","const s11=$('.f3seg[data-seg=\"s12\"]',d);")
s=s.replace('// App：還沒打開的第六十六～七十章，「完成第六十六章…」','// App：還沒打開的第七十一～七十五章，「完成第七十一章…」').replace('完成第七十章以後家長專區多一列','完成第七十五章以後家長專區多一列')
rep("const ref=$('.hrow[data-k=\"s11parent\"]',card)||","const ref=$('.hrow[data-k=\"s12parent\"]',card)||$('.hrow[data-k=\"s11parent\"]',card)||")
block("/* ---------- 17.","/* ---------- 18.","@@GIFTS@@\n")
block("/* ---------- 18.","/* ---------- 19.","@@CSS@@\n")
s=s.replace('重新打開時回到第六十六～七十章','重新打開時回到第七十一～七十五章').replace("'ch66restore'","'ch71restore'")
rep("PH:{pet:PH_PET,badge:PH_BADGE,room:PH_ROOM,kala:KALA}}","PH:{pet:PH_PET,badge:PH_BADGE,room:PH_ROOM,friend:PHF},pieceSVG,heartSVG}")
rep("}catch(e){console.log('n34a1',e);window.__s13err","\n@@EVENTS@@\n}catch(e){console.log('n34a1',e);window.__s13err")
open(H+'/logic.js','w',encoding='utf-8').write(s)
print('ok',len(s))
for m in re.finditer(r'.*(12|66|67|68|69|身體|十二|32).*',s):
    t=m.group(0)
    if len(t)<400: print(s[:m.start()].count('\n')+1,t[:220])
