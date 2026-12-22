# -*- coding: utf-8 -*-
# 第十二季資料 → mods/n32a0_s12data.js、dev/levels12.md、lines/S12_*.tsv、S12_ssml.json（照 gen_s11.py：資料一律從 s12_data.py 來，JS 檔不要手改）
# 2026-12-22　星光工作室 Starlight Studio　著作權與 IP 屬於星光工作室
# 用法：python3 dev/gen_s12.py
import json, os, re, sys, subprocess, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
import s12_data as d
import gen_s11 as g          # 借 heroT、rec_text、破音字表、聲調念法（gen_s11 只在 __main__ 才輸出檔案）

ROOT = os.path.dirname(H)
OUT = os.path.join(ROOT, 'mods', 'n32a0_s12data.js')
HEAD = '''/* ================= 3.2 第十二季「身體小博士」第六十六～七十章：資料（dev/gen_s12.py 從 dev/s12_data.py 產生，不要手改） =================
   2026-12-22　星光工作室 Starlight Studio　｜　故事、角色（綿羊護理師咩咩阿姨、木頭小人偶喀啦先生、小象鼻鼻、小長頸鹿高高、小河馬咕嚕、小河狸牙牙）、台詞、題目都是星光工作室原創，著作權與 IP 屬於星光工作室。
   內容：S12D（各章，結構同 S11D）、S12Q（三選一）、S12FIN（季完結、獎狀「身體小博士」）、NB32（身體小博士筆記）、ZY（注音字詞）、PH_LET／PW（字母的音、單字）、
   EAR32（耳朵小偵探）、T12（題型台詞）、OK32／ORDER32／TALLY32（併進第十一季題型）、QUEST32（大冒險）、HAND32、G32GIFT（遊樂園禮物）。關卡表：dev/levels12.md。 */
'''

SRC = """
## 查證出處（2026-12-22 查；健康知識只寫簡單、不會變的事）
- 睡眠：3～5 歲每天睡 10～13 小時（含午睡）、幼兒園孩子晚上九點以前就寢：衛生福利部國民健康署 https://www.mohw.gov.tw/cp-16-44097-1.html
- 用眼：2 歲以上看螢幕每天不超過 1 小時、用眼 30 分鐘休息 10 分鐘、每天戶外活動 120 分鐘：國健署 https://mohw.gov.tw/cp-16-65965-1.html 、https://mohw.gov.tw/cp-2704-70420-1.html
- 睡前不看平板、手機：國健署 https://mohw.gov.tw/cp-16-36773-1.html ；來路不明、免費請人試的飲料零食要拒絕：衛福部食藥署 https://mohw.gov.tw/cp-16-55593-1.html
- 刷牙：含氟牙膏 1000ppm 以上、3～6 歲豌豆大小、每天至少 2 次：衛福部 https://mohw.gov.tw/cp-16-40211-1.html ；6 歲以下餐後、睡前由大人協助刷牙：https://www.mohw.gov.tw/fp-16-23569-1.html
- 睡前一定要刷牙、一天至少用含氟牙膏刷 2 次；恆牙第一大臼齒（六歲臼齒）咬合面最容易蛀牙：衛福部「小一學童臼齒窩溝封填」新聞稿 https://mohw.gov.tw/cp-16-21759-1.html
- 乳牙 20 顆、大約 6 歲開始換牙、換牙快慢因人而異、搖動的牙不硬拔：臺大醫院健康電子報〈孩童換牙兩三事〉https://epaper.ntuh.gov.tw/health/201905/PDF/孩童換牙兩三事.pdf（醫學中心衛教，這次沒有找到國健署寫明顆數的頁面；遊戲只寫「乳牙有二十顆」「大約六歲開始換」）
- 噎到：台灣官方沒有找到寫明的頁面，照「查不到只寫一般原則」，遊戲只寫「吃東西坐好、慢慢嚼、嘴裡有東西不跑跳、不大笑」，不引用其他地區的資料。
- 跌倒很痛、不能動、腫起來不硬動，馬上告訴大人；骨頭撐住身體、頭骨像安全帽、胸口的骨頭保護心臟和肺、肌肉拉著骨頭動、喝牛奶曬太陽多運動：照內容稿，一般原則（沒有找到適合幼兒的官方頁面，不寫數字）。
- 不知道哪裡來的糖果、飲料不拿不吃，先問大人；有人叫你試奇怪的東西大聲說不要、走開、告訴大人：照內容稿（第 47 章入門的加深），不講任何毒品名稱、種類、用法。
- 長頸鹿的脖子：不寫骨頭塊數（照 content32 改成「我的脖子好長，也是靠一節一節的骨頭撐著喔！」）；A32 的關卡、題目、故事裡沒有用到塊數。
- 小牙醫「海底牙醫站」只用有牙齒的海洋動物（2026-12-22 WebSearch 查到的頁面，主對話可再抽查）：海獺（臼齒有力，會用石頭敲開貝殼來保護牙齒）National Geographic〈A crushing bite gives sea otters their cute mugs〉https://www.nationalgeographic.com/science/article/a-crushing-bite-gives-sea-otters-their-cute-mugs ；
  海豚屬於「齒鯨」（有牙齒；鬚鯨沒有牙齒，不用）https://www.cityexperiences.com/tw/blog/dolphins-other-toothed-whales/ ；海豹有牙齒 https://a-z-animals.com/animals/seals/seal-teeth/ ；鯊魚（所有鯊魚都有牙齒，一排一排往前長，掉了會補新的）英國自然史博物館 https://www.nhm.ac.uk/discover/what-can-shark-teeth-tell-us.html ；虎鯨（40～56 顆圓錐形牙齒）NOAA https://oceantoday.noaa.gov/killerwhaleanatomy/ 。陸地病人小狗、小貓、熊、兔子、河馬、河狸都有牙齒；鳥、烏龜、企鵝沒有牙齒，不用。
- 注音：字詞讀音照教育部《國語辭典簡編本》（https://dict.concised.moe.edu.tw/）。輕聲：眼睛 ㄧㄢˇ ˙ㄐㄧㄥ、耳朵 ㄦˇ ˙ㄉㄨㄛ、鼻子 ㄅㄧˊ ˙ㄗ、嘴巴 ㄗㄨㄟˇ ˙ㄅㄚ、骨頭 ㄍㄨˇ ˙ㄊㄡ、肚子 ㄉㄨˋ ˙ㄗ。
  易混音的說法：ㄓㄔㄕ 是「舌尖後音」（遊戲說「舌頭捲起來」）、ㄗㄘㄙ 是「舌尖前音」（遊戲說「舌頭平平的」）：教育部《重編國語辭典修訂本》https://dict.revised.moe.edu.tw/ 的「舌尖後音」「舌尖前音」條；
  ㄣ（嘴巴閉一點、舌尖頂上面）、ㄥ（聲音從鼻子後面出來）是給幼兒的簡化說法，請主對話抽查。
- 英文 phonics：這一季教 o c k h b e r f l（c 和 k 同一個音）；字只用第 61～70 章學過的 18 個字母拼得出的 CVC 字。o、e 是短母音（pot、pet）。
- 數學照 108 課綱一年級：十幾減幾（拆十）、二十以內退位減法、一百以內比大小（先比十位）、進位加法、長度直接比和間接比、用「一拃」量（不教公分）、整點。
"""


def zy_md():
    o = ''.join(f"| {w} | {v['z']} | 第 {v['ch']} 章 | {v['p']} |\n" for w, v in d.ZY.items())
    o += ''.join(f"| {w} | {z} | （只在故事裡） | — |\n" for w, z in d.ZYX.items())
    return o


def levels_md(ver):
    o = [f"""# 第十二季「身體小博士」關卡表（第 66～70 章）—— A32 寫，B32 看這份

2026-12-22　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　{ver}

- 這份由 dev/gen_s12.py 從 dev/s12_data.py 產生（資料是正本）。A32 複本：/home/claude/w/s7_a31（App 9712）。
- 第 1～9 關每關 3 題：一題三選一（`quiz:<tag>`）、一題注音或英文（耳朵小偵探、看注音找圖、聽開頭的音、把音合起來、換一個音）、一題數學或身體動手玩（身體拼圖、用手掌量一量、十幾減幾、比大小）；第 10 關只放 `quest32:<章>`（大冒險）。
- 三選一的 tag：66 `五種感覺`、67 `骨頭肌肉`、68 `食物旅行`、69 `換新牙`、70 `睡覺長高`（題庫在 s12_data.py 的 Q，每章 13 題）。
- 第十二季資料：`window.__s12data`；接上以後 `window.__s12on===1`、`window.__s12={{SZ,CI0,CIL,CH12,D12,…}}`。CHAPTERS 的 index：第 66 章＝65 ～ 第 70 章＝69。
- 新題型（A32，mods/n32a2_types.js）參數說明在 dev/a32.txt。
"""]
    for c in d.CH:
        D = d.S12D[c]
        o.append(f"\n## 第 {c} 章　{D['name']}（場景 {D['bg']}，幫手 {D['helper0']}，學 {D['learn']}）\n| 關 | 名稱 | 幫手 | 題目 | 獎勵 |\n|---|---|---|---|---|\n")
        for i, L in enumerate(D['levels']):
            o.append(f"| {i+1} | {L[0]} | {L[1]} | {', '.join(L[3])} | {L[4]} |\n")
        P = D['prize']
        o.append('\n- 章末獎品：' + '、'.join(f"{k} `{v[0]}` {v[1]}" for k, v in P.items()) + '\n')
        o.append('- 題庫：\n' + ''.join(f"  {k+1}. {q[0]}（{q[1][1]}）\n" for k, q in enumerate(d.Q[c])))
    o.append('\n## phonics 圖卡（給 B32：ART32.card(word)；都只用第 61～70 章學過的字母拼得出）\n| 字 | 意思（畫這個） | 第幾章開始出 | 現在的退路圖 |\n|---|---|---|---|\n')
    for w, v in d.PW.items():
        o.append(f"| {w} | {v['zh']} | {v['ch']} | {v['fb'] or '字卡'} |\n")
    o.append('\n字母的音錄音 key：' + '、'.join(f"`ph|{k}`" for k in d.PH_LET) + '；單字：' + '、'.join(f"`pw|{w}`" for w in d.PW) + '（lines/S12_phonics.tsv）。換一個音也會用到第十一季已有的字：' + '、'.join(d.CVC_OLD) + '。\n')
    o.append('\n## 注音字詞（看注音找圖；讀音照教育部《國語辭典簡編本》）\n| 字詞 | 注音 | 開始出 | 退路圖 |\n|---|---|---|---|\n' + zy_md())
    o.append('\n## 耳朵小偵探（易混音二選一；錄音 key z|字，答對念「豬，小豬的豬！」）\n| 組 | 字（符號，圖） |\n|---|---|\n')
    for k, v in d.EAR32.items():
        o.append(f"| {v['a']}／{v['b']}（第 {v['ch']} 章） | " + '、'.join(f"{w[0]}（{w[1]}，{w[2] or '只聽'}）" for w in v['w']) + ' |\n')
    o.append('\n## 遊樂園禮物（第 66～70 章第 3、6、9 關；照第 61～65 章 G22 的做法）\n健康小貼紙 A32 畫在 mods/n32a1_s12logic.js（退路），B32 有 ART32.item(id) 就用 B32 的；第二階段貼在「小牙醫」候診室的牆上。\n| 章 | 第 3 關 | 第 6 關 | 第 9 關 |\n|---|---|---|---|\n')
    for c in d.CH:
        o.append(f"| {c} | " + ' | '.join(f"{x[3]} `{x[0]}`" for x in d.G32GIFT if x[1] == c) + ' |\n')
    o.append('\n## 身體小博士筆記（每章結局蓋一個章，第 70 章蓋滿）\n' + '、'.join(f"{n[0]} {n[2]}" for n in d.NB32) + '。存 V2.nb32＝{章:1}；window.NB32.open() 打開筆記。\n')
    o.append('\n## 角色、場景和獎品 id（照 contract32；B32 的 art32_api.txt 為準）\n| id | 名字 | 誰畫 | A32 的退路 |\n|---|---|---|---|\n'
             '| sheep_nurse | 綿羊護理師咩咩阿姨 | B32（ART32.friend） | AN.sheep 圓潤全身 |\n'
             '| kala | 喀啦先生（木頭關節小人偶） | B32 | A32 畫圓圓的木頭小人 |\n'
             '| elephant66 giraffe67 hippo68 beaver69 | 小象鼻鼻、小長頸鹿高高、小河馬咕嚕、小河狸牙牙 | B32 | elephant56、giraffe、hippo43、beaver58 |\n'
             '| check66 sense66 gym67 field67 snack68 slide68 bath69 class69 night70 morning70 | 場景 | B32（ART32.scene） | library42kids、museum45sculpt、hall、sports、party34、garden、home50… |\n'
             '| coat32／b_coat32 | 小博士白袍（第 66 章） | B32 | 借現有白色衣服 |\n'
             '| ruler32 | 彩虹身高尺（第 67 章，房間「健康角落」body32） | B32 | A32 畫簡單的尺 |\n'
             '| mag32 | 小放大鏡（第 68 章，配件 prop） | B32 | A32 畫簡單的放大鏡 |\n'
             '| pj32／b_pj32 | 月亮睡衣（第 69 章） | B32 | 借現有睡衣 |\n'
             '| koala32 | 小無尾熊呼呼（第 70 章寵物，PET66.koala32） | B32 | A32 畫圓圓的 |\n'
             '| lamp32 | 蘑菇小夜燈（第 70 章，房間「健康角落」body32） | B32 | A32 畫簡單的燈 |\n'
             '| cert12_princess／cert12_prince（V2） | 身體小博士獎狀 | A32 | — |\n')
    o.append(SRC)
    return ''.join(o)


# ================================================================= 台詞
for w, v in d.ZY.items():
    for zz, ww in zip(v['z'].split(' '), list(w)):
        g.SYLL.setdefault(zz, ww)
g.ALIAS[:0] = [
 (r'量一量|量身高|量出來|量好|來量|量桌子|量東西|東西量|一起量|幫你量|再量|量量|用手掌量|量東西|手掌量|量的|怎麼量|量看', '量', '良'),
 (r'長高|長不高|長出|長得|會長|慢慢長|長牙', '長', '掌'),
 (r'喀啦', '喀', '咖'),
 (r'倒過來|倒掉|倒立', '倒', '到'),
 (r'手掌長', '長', '常'),
 (r'還剩|還硬|你還用', '還', '孩'),
 (r'數一顆|數牙齒', '數', '署'),
]
VOICE = g.VOICE
# 台詞單要跟錄音前的索引（3.1 的 index-3637f3e3）比，才會列出整季的新台詞；換成新索引會只剩沒錄的
_vi = os.path.join(ROOT, 'voice', 'index-3637f3e3.json')
if os.path.exists(_vi): g.VI = _vi
rows = []
def add(prefix, text, srcname, f='S12_content'):
    text = str(text).replace('<br>', '').strip()
    if text: rows.append((prefix, text, srcname, f))
def add_sents(prefix, text, srcname, f='S12_content'):
    for s in g.sents(str(text).replace('<br>', '')): add(prefix, s, srcname, f)
def add_z(text, srcname, sent=False, f='S12_content'):
    add('z', text, srcname, f)
    if sent and len(g.sents(text)) > 1: add_sents('z', text, srcname + '/句', f)
    b = g.heroT(text)
    if b != text:
        add('z', b, srcname + '/王子版', f)
        if sent and len(g.sents(b)) > 1: add_sents('z', b, srcname + '/王子版句', f)
def add_opts(labels, srcname, ans=None, f='S12_content'):
    from itertools import permutations
    seen = set(); a = ans if ans is not None else labels[0]; others = [x for x in labels if x != a]
    sets = [[a, w] for w in others] + [[a] + others]
    for st in sets:
        for p in permutations(st):
            for c in g.chunks(g.orList(list(p))):
                if c not in seen: seen.add(c); add('z', c, srcname + '/選項', f)
NAMES = '火花|博博老師|咩咩阿姨|喀啦先生|鼻鼻|高高|咕嚕|牙牙'
def talk(t, src_):
    for s in [x for x in re.split(f'(?=(?:{NAMES})說：)', t) if x]:
        if s.startswith('火花說：'): add_sents('dz', s[4:], src_ + '/火花')
        else:
            add('zd', s, src_ + '/接話')
            if len(g.sents(s)) > 1: [add('zd', x, src_ + '/接話句') for x in g.sents(s)]


def build_lines():
    for c in d.CH:
        D = d.S12D[c]
        for k in ['firstSay', 'endText', 'theater', 'gift']:
            if D.get(k): add_z(D[k], f'{c}.{k}')
        for i, t in enumerate(D['story']): add_z(t, f'{c}.story{i}', sent=True)
        add_z(D['story_p'], f'{c}.story_p', sent=True)
        talk(D['story_b'], f'{c}.story_b')
        add_sents('pz', D['letter_p'], f'{c}.letter_p')
        add_sents('dz', D['letter_b'], f'{c}.letter_b')
        for i, L in enumerate(D['levels']): add_z(L[5], f'{c}.L{i+1}')
        add_z(f"第{d.CN[c]}章完成了！", f'{c}.章節完成')
        for ver in ['p', 'b']:
            P = d.S12SEG[c][ver]
            if P['hook'] and not P['hook'].startswith('火花說'): add('z', P['hook'], f'{c}.hook')
            for sg in P['segs']:
                for pg in sg['pages']:
                    if '火花說' in pg: talk(pg, f'{c}.seg')
                    else: add_z(pg, f'{c}.seg')
            if P['dep']: add_z(P['dep'], f'{c}.dep')
    for c in d.CH:
        for k, v in d.S12D[c]['prize'].items(): add_z(f'得到{v[1]}了！', '章末')
    for t in ['得到小無尾熊呼呼和蘑菇小夜燈了！', '好棒！', '還有十顆寶石！']: add_z(t, '章末')
    for i, (tag, q, a, w, why) in enumerate(d.S12Q):
        add_z(q, f'Q{i}.題目'); add_z(why, f'Q{i}.說明')
        add_opts([a[1], w[0][1], w[1][1]], f'Q{i}', ans=a[1])
    F = d.S12FIN
    for k in ['h', 'p', 'c1', 'c2', 'c3', 'next', 'arc', 'badge_no']: add_z(F[k], 'FIN.' + k)
    for k, t in F['f']: add_z(t, 'FIN.f')
    for t in F['badge']: add_z(t, 'FIN.badge')
    add_sents('pz', F['pr'], 'FIN.pr'); add_sents('dz', F['dr'], 'FIN.dr')
    add_z('下一站：第十二季「身體小博士」！', '第六十五章接第十二季')
    add_z('這是第十二季的冒險內容，請爸爸媽媽到家長專區看看喔！', 'App 還沒買')
    for n in d.S12FRIENDS: add_z(n, '朋友名字')
    for k, zh, en in d.S12DEX: add_z(zh, '圖鑑'); add('e1', en + '.', '圖鑑英文')
    for p in d.S12PT: add_z(p[1], '自由練習')
    for n in ['健康角落', '空空的角落', '身高尺', '小夜燈', '彩虹身高尺', '蘑菇小夜燈', '彩虹身高尺和蘑菇小夜燈', '小博士白袍', '月亮睡衣', '小放大鏡', '小無尾熊呼呼', '身體小博士筆記', '身體小博士']:
        add_z(n, '名稱')
    # 換裝間舊流程念「牙刷髮夾，要用15顆寶石換嗎？」：名字一段＋「要用」「15」「顆寶石換嗎？」（後面三段已有錄音），所以只要名字（主對話 12/22 點畫面核對）
    for n in ['牙刷髮夾', '牙刷徽章', '星星眼罩']: add_z(n, '名稱（換裝間：○○，要用15顆寶石換嗎？）')
    for t in ['房間多了彩虹身高尺，快去佈置看看！', '房間多了蘑菇小夜燈，快去佈置看看！', '房間多了彩虹身高尺和蘑菇小夜燈，快去佈置看看！', '你長高了！', '小夜燈亮了，暖暖的！', '小夜燈關起來了，晚安！']: add_z(t, '房間')
    for n in d.NB32: add_z(n[3], '筆記蓋章')
    for k, t in d.NB32T.items(): add_z(t, 'NB32.' + k)
    # 題型（T12）
    for k, t in d.T12.items(): add_z(t, 'T12.' + k, f='S12_types')
    for w in d.WORDS12: add('z', w, '單字', 'S12_types')
    for w, t in d.ZYL.items(): add('z', t, '字的說明', 'S12_types')
    for w in d.ZY:
        if len(w) > 1: add('z', f'{w}！', '詞答對', 'S12_types')
    for gk, gv in d.EAR32.items():
        for w in gv['w']: add('z', w[3], '耳朵小偵探答對', 'S12_types')
    for s, t in d.EARM.items(): add('z', t, '嘴巴鏡子', 'S12_types')
    for k, v in d.OK32.items():
        for x in v: add_z(x[0], f'OK32.{k}', f='S12_types')
    for k, v in d.ORDER32.items():
        for x in v: add_z(x[0], f'ORDER32.{k}', f='S12_types')
    for k, v in d.TALLY32.items():
        for x in v: add_z(x[0], f'TALLY32.{k}', f='S12_types')
    for c, Qd in d.QUEST32.items():
        add_z(Qd['fin'], f'QUEST32.{c}.fin', f='S12_types')
        for st in Qd['steps']:
            for k in ['t', 'a', 'w']:
                if st.get(k): add_z(st[k], f'QUEST32.{c}', f='S12_types')
            for it in st.get('items', []): add_z(it[1], f'QUEST32.{c}.item', f='S12_types')
            if st.get('o'):
                for o in st['o']: add_z(o[1], f'QUEST32.{c}.opt', f='S12_types')
    for k, v in d.HAND32.items():
        if k == 'span':
            for x in v: add_z(x[0], 'HAND32', f='S12_types')
        if k == 'cmp':
            for x in v: add_z(x[0], 'HAND32', f='S12_types'); add_z(x[1], 'HAND32', f='S12_types')
    for t in d.PFRAG: add('p', t, '數字片段', 'S12_types')
    # 第二階段：小牙醫（DT32_）、第十二季商店（SH32_）；按鈕上的字（LABELS）不錄
    for k, t in d.DT32.items():
        if k not in d.DT32LABELS: add_z(t, k, f='DT32_dentist')
    for k, t in d.SH32.items():
        if k not in d.SH32LABELS: add_z(t, k, f='SH32_shop')
    for k, t in d.MG32.items():
        if k not in d.MG32LABELS: add_z(t, k, f='MG32_games')
    for k, t in d.MG32CHEF.items(): add_z(t, k, f='MG32_games')
    for k, t in getattr(d, 'DN32', {}).items():
        if k not in d.DN32LABELS: add_z(t, k, f='DN32_dance')
    for k, t in getattr(d, 'RK32', {}).items():
        if k not in getattr(d, 'RK32LABELS', set()): add_z(t, k, f='RK32_rocket')
    # 字母的音、單字（英文錄音）
    for k in d.PH_LET: add('ph', k, 'phonics 字母的音', 'S12_phonics')
    for w in d.PW: add('pw', w, 'phonics 單字', 'S12_phonics')

    idx = json.load(open(g.VI, encoding='utf-8'))['clips']
    seen = {}; allrows = []
    for pre, text, srcn, f in rows:
        key = f"{'z' if pre == 'zd' else pre}|{text}"
        if key in seen: continue
        seen[key] = srcn
        have = key in idx or (pre in ('z', 'zd') and f'z|{g.voCk(text)}' in idx)
        allrows.append((pre, text, srcn, f, have))
    new = [r for r in allrows if not r[4]]
    files = {}; cnt = {}; keys = {}; SS = {}
    PFX = {'S12_content': 'S12_', 'S12_types': 'S12_T', 'S12_phonics': 'S12_P', 'DT32_dentist': 'DT32_', 'SH32_shop': 'SH32_', 'MG32_games': 'MG32_', 'DN32_dance': 'DN32_', 'RK32_rocket': 'RK32_'}
    FAM = lambda f: f.split('_')[0]   # S12／DT32／SH32 各一份 keys 和 ssml
    for pre, text, srcn, f, _ in new:
        cnt[f] = cnt.get(f, 0) + 1
        i = f"{PFX[f]}{cnt[f]:04d}"
        files.setdefault(f, []).append(f'{i}\t{text}')
        k = f"{'z' if pre == 'zd' else pre}|{text}"
        keys.setdefault(FAM(f), []).append(f'{i}\t{k}\t{VOICE[pre]}\t{srcn}')
        if pre in ('z', 'zd', 'pz', 'dz', 'p'):
            r = g.rec_text(text)
            if r != text: SS.setdefault(FAM(f), {})[i] = r
    LD = g.LD
    for f, L in files.items():
        open(os.path.join(LD, f + '.tsv'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    for fam, L in keys.items():
        open(os.path.join(LD, fam + '_keys.tsv'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
        open(os.path.join(LD, fam + '_ssml.json'), 'w', encoding='utf-8').write(json.dumps(SS.get(fam, {}), ensure_ascii=False, indent=1) + '\n')
    SS = {k: v for m in SS.values() for k, v in m.items()}
    print('台詞：', {f: len(L) for f, L in files.items()}, '已有錄音', len(allrows) - len(new), '破音字', len(SS))


def main():
    parts = [HEAD, '(function(){\n']
    names = []
    for name, val in d.consts():
        parts.append(f'const {name}={json.dumps(val, ensure_ascii=False, separators=(",", ":"))};\n'); names.append(name)
    parts.append('window.__s12data={' + ','.join(names) + '};window.S12FIN=S12FIN;\n})();\n')
    js = ''.join(parts)
    open(OUT, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '-e', f"global.window={{}};require('vm').runInThisContext(require('fs').readFileSync({json.dumps(OUT)},'utf8'));const D=window.__s12data;console.log('S12D',Object.keys(D.S12D).length,'S12Q',D.S12Q.length,'T12',Object.keys(D.T12).length)"], capture_output=True, text=True, timeout=30)
    print(r.stdout.strip() or r.stderr.strip()[:400])
    print('寫好', OUT, len(js.encode('utf-8')), 'bytes')
    md = os.path.join(H, 'levels12.md')
    open(md, 'w', encoding='utf-8').write(levels_md('第 1 版（台北 ' + (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).strftime('%m-%d %H:%M') + '）'))
    print('寫好', md)
    build_lines()

if __name__ == '__main__':
    main()
