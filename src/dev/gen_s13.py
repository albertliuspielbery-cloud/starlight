# -*- coding: utf-8 -*-
# 第十三季資料 → mods/n34a0_s13data.js、dev/levels13.md、lines/S13_*.tsv、S13_ssml.json（照 gen_s12.py：資料一律從 s13_data.py、s13_types.py 來，JS 檔不要手改）
# 2026-12-24　星光工作室 Starlight Studio　著作權與 IP 屬於星光工作室
# 用法：python3 dev/gen_s13.py
import json, os, re, sys, subprocess, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
import s13_data as d
import gen_s11 as g          # 借 heroT、rec_text、破音字表、聲調念法（gen_s11 只在 __main__ 才輸出檔案）

ROOT = os.path.dirname(H)
OUT = os.path.join(ROOT, 'mods', 'n34a0_s13data.js')
HEAD = '''/* ================= 3.3 第十三季「好朋友的心」第七十一～七十五章：資料（dev/gen_s13.py 從 dev/s13_data.py、s13_types.py 產生，不要手改） =================
   2026-12-24　星光工作室 Starlight Studio　｜　故事、角色（小驢子朵朵、小犀牛墩墩、小獵豹飛飛、小鸚鵡巧巧、山羊爺爺）、台詞、題目都是星光工作室原創，著作權與 IP 屬於星光工作室。
   內容：S13D（各章）、S13Q（三選一）、S13FIN（季完結、獎狀「星光好朋友」）、PZ33（愛心拼圖）、EV33（故事事件）、VISIT33／ROUND33（小客人、第二輪明信片）、ZY（注音字詞）、PH_LET／PW（字母的音、單字）、
   EAR33／TONE33（耳朵小偵探加兩組）、FR33（看耳朵猜心情）、SHOP33（小小商店）、T13（題型台詞）、OK33／ORDER33／QUEST33（併進第十一季題型）、G33GIFT（遊樂園禮物）。關卡表：dev/levels13.md。 */
'''

SRC = """
## 查證出處（2026-12-23～24 查；安全和品格只寫簡單、不會變的事）
- 被大人傷害、被欺負要說出來，113 保護專線二十四小時：衛生福利部保護服務司「兒少保護」https://www.mohw.gov.tw/cp-88-233-1.html
- 不舒服的事要說「不要」、離開、告訴信任的大人，認識的人也一樣：衛福部 2022-10-24「認識身體紅綠燈」學齡前兒童性侵害防治三部曲 https://www.mohw.gov.tw/fp-16-72050-1.html
- 網路上不說自己的資料、不傳照片，遇到了告訴大人：衛福部保護服務司「守護兒少上網安全」https://mohw.gov.tw/cp-16-51171-1.html
- 吵架和被欺負不一樣；被欺負不是孩子的錯，要告訴老師和家長：教育部《校園霸凌知多少？家長手冊 2.0》（國立臺北大學橄欖枝中心，2020-07）https://bully.moe.edu.tw/public/uploads/file/20231121/655c634373d27.pdf
- 頭暈、不舒服就停下來休息、補充水分，少量多次：國民健康署 2017-08-11「防中暑五撇步」https://www.mohw.gov.tw/fp-16-37190-1.html
- 有人掉進水裡，不自己下水，大聲喊大人、請大人打一一九（「救溺五步」叫叫伸拋划的前兩步）：桃園市政府消防局茄苳消防隊單張 https://www.yfms.tyc.edu.tw/uploads/1684811983130aRczHgPD.pdf
- 遇到危險先離開、大聲呼救、找大人：新北市政府警察局婦幼警察隊 2025-04-10 https://www.police.ntpc.gov.tw/cp-30-1776-2.html
- 尖銳、容易破的東西放在小朋友拿不到的地方（遊戲寫「碎片很利，不用手撿，請大人收」）：衛福部 https://mohw.gov.tw/cp-16-27233-1.html
- 陌生人請小朋友帶路，要遠離，請對方自己去找警察（遊戲寫「不跟他走，找老師」）：臺東縣政府社會處「臺東育見幸福育兒資訊網」2021-10-08〈幼兒在外人身安全勿輕忽，自我保護這樣教〉https://ttbaby.taitung.gov.tw/articles/87
- 用問路、帶路接近小朋友，或先打電話探問家裡有沒有大人，都是要小心的手法（遊戲寫「電話裡不說爸媽在不在家」）：新北市政府警察局新莊分局〈兒童安全守則〉（該分局網站，頁面代號 cp-3017-1178-18；審查 R1 2026-12-24 查）
- 不拿陌生人給的東西（遊戲寫「不熟的人請你拿東西、送東西，說不要」）：內政部警政署兒童網〈自我保護〉（頁面代號 id=1306；審查 R1 2026-12-24 查）
- 傷害孩子的人常叫孩子當成祕密，讓人害怕的祕密要說出來：高雄市政府社會局家庭暴力及性侵害防治中心的家長宣導「五撇步」（審查 R1 2026-12-24 查）
- **查不到官方原句的**只剩一句：「生日驚喜是開心的祕密，可以先不說」，照內容稿寫。（新莊分局、兒童網、高雄家防中心三筆是審查查的，做的人沒有再打開原頁，網址請審查補。）
- 打招呼、輪流、道歉、輸贏的禮貌：內容稿的一般原則，不引用出處。
- 不出現毒品、電子煙、霸凌這些詞；題目裡的錢是算術題，義賣用「愛心幣」。
- 注音：照教育部《國語辭典簡編本》https://dict.concised.moe.edu.tw/ ，主對話 2026-12-24 逐字核對過。念輕聲的字：好朋友、新朋友的「友」，對不起的「不」，**沒關係的「係」（ㄇㄟˊ ㄍㄨㄢ ˙ㄒㄧ；單獨的「關係」才是 ㄒㄧˋ，兩種寫法不放在同一題）**，和好了的「了」，謝謝你的第二個「謝」；拍拍手兩個「拍」都是一聲。
- 英文 phonics：這一季教 u（短音 /ʌ/）j v y w z x qu，二十六個字母學完一輪；x 教字尾的音（box、fox），qu 只聽音、不拼字。
- 數學照 108 課綱一年級：日曆（幾月幾日星期幾、昨天今天明天）、兩位數比大小、第幾名、比多少（多幾個、平分給兩個人只用分著放，不教除法）、一百元以內付錢和找錢（一般難度整十）。
"""


def zy_md():
    return ''.join(f"| {w} | {v['z']} | 第 {v['ch']} 章 | {d.ZYPIC.get(w, '')} |\n" for w, v in d.ZY.items())


def levels_md(ver):
    o = [f"""# 第十三季「好朋友的心」關卡表（第 71～75 章）—— A33 寫，B33、C33、D33 看這份

2026-12-24　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　{ver}

- 這份由 dev/gen_s13.py 從 dev/s13_data.py、dev/s13_types.py 產生（資料是正本）。A33 複本：/home/claude/w/s7_a31（App 9712）。
- 第 1～9 關每關 3 題：一題三選一（`quiz:<tag>`）、一題注音或英文、一題數學或「跟朋友相處」；第 10 關只放 `quest33:<章>`（大冒險）。分量跟第 66～70 章一樣。
- 三選一的 tag：71 `交新朋友`、72 `吵架和好`、73 `輸了沒關係`、74 `說實話`、75 `幫助別人`（題庫在 s13_data.py 的 Q，每章 13 題）。
- 第十三季資料：`window.__s13data`；接上以後 `window.__s13on===1`、`window.__s13={{SZ,CI0,CIL,CH13,D13,…}}`。CHAPTERS 的 index：第 71 章＝70 ～ 第 75 章＝74。
- 新題型（A33，mods/n34a2_types.js）參數說明在 dev/a33.txt。
"""]
    for c in d.CH:
        D = d.S13D[c]
        o.append(f"\n## 第 {c} 章　{D['name']}（場景 {D['bg']}，幫手 {D['helper0']}，學 {D['learn']}）\n| 關 | 名稱 | 幫手 | 題目 | 獎勵 | 開場 |\n|---|---|---|---|---|---|\n")
        for i, L in enumerate(D['levels']):
            o.append(f"| {i+1} | {L[0]} | {L[1]} | {', '.join(L[3])} | {L[4]} | {L[5]} |\n".replace('|2', '\\|2') if False else f"| {i+1} | {L[0]} | {L[1]} | {'、'.join(x.replace('|', '／') for x in L[3])} | {L[4]} | {L[5]} |\n")
        P = D['prize']
        o.append('\n- 章末獎品：' + '、'.join(f"{k} `{v[0]}` {v[1]}" for k, v in P.items()) + '\n')
        o.append(f"- 王子那一頁：{D['story_p']}\n- 火花那一頁：{D['story_b']}\n")
        o.append('- 題庫：\n' + ''.join(f"  {k+1}. {q[0]}（{q[1][1]}）\n" for k, q in enumerate(d.Q[c])))
    o.append('\n## phonics 圖卡（給 B33：ART33.card(word)；都只用學過的字母拼得出）\n| 字 | 意思（畫這個） | 第幾章開始出 | 現在的退路圖 |\n|---|---|---|---|\n')
    for w, v in d.PW.items():
        o.append(f"| {w} | {v['zh']} | {v['ch']} | {'A33 畫的' if v['fb'].startswith('i:') else v['fb']} |\n")
    o.append('\n字母的音錄音 key：' + '、'.join(f"`ph|{k}`" for k in d.PH_LET) + '；單字：' + '、'.join(f"`pw|{w}`" for w in d.PW) + '（lines/S13_phonics.tsv）。\n')
    o.append('換一個音（cvc32）自動出題用的組：' + '、'.join(d.CVC33) + '。\n')
    o.append('\n## 注音字詞（看注音找圖；讀音主對話 12/24 核對過）\n| 字詞 | 注音 | 開始出 | 圖上畫什麼（B33：ART33.card(詞)；A33 有退路圖） |\n|---|---|---|---|\n' + zy_md())
    o.append('\n## 耳朵小偵探加兩組\n| 組 | 字 |\n|---|---|\n')
    for k, v in d.EAR33.items():
        o.append(f"| `ear32:{k}` {v['a']}／{v['b']}（第 {v['ch']} 章） | " + '、'.join(f"{w[0]}（{w[1]}）" for w in v['w']) + ' |\n')
    o.append('| `ear32:tone` 聲調（第 72 章） | ' + '、'.join(f"{p[0][0]} {p[0][1]}／{p[1][0]} {p[1][1]}" for p in d.TONE33) + ' |\n| `ear32:all`（第 75 章） | ㄓㄗ、ㄕㄙ、ㄔㄘ、ㄣㄥ、ㄢㄤ 五組輪流 |\n')
    o.append('\n## 看耳朵猜心情 friend33（每章四個情境，兩步：猜心情 → 選怎麼做）\n| 章 | 誰 | 姿勢／耳朵 | 場景 | 發生什麼事 | 心情 | 怎麼做 |\n|---|---|---|---|---|---|---|\n')
    for c, L in d.FR33.items():
        for x in L: o.append(f"| {c} | {x['nm']} `{x['who']}` | {x['pose']}{'／' + x['ear'] if x.get('ear') else ''} → {x['p2']} | {x['bg']} | {x['s']} | {x['f'][0]} | {x['o'][0][1]} |\n")
    o.append('\n## 遊樂園禮物（第 71～75 章第 3、6、9 關）：塔頂小旗子 15 面\nA33 畫在 mods/n34a1_s13logic.js（退路），B33 有 ART33.item(id) 就用 B33 的；第二階段插在「一起蓋積木塔」的塔頂。\n| 章 | 第 3 關 | 第 6 關 | 第 9 關 |\n|---|---|---|---|\n')
    for c in d.CH:
        o.append(f"| {c} | " + ' | '.join(f"{x[3]} `{x[0]}`" for x in d.G33GIFT if x[1] == c) + ' |\n')
    o.append('\n## 愛心拼圖（每章結局拼上一片，第 75 章拼好）\n' + '、'.join(f"{n[0]} 第 {n[1]} 片「{n[2]}」" for n in d.PZ33) + '。存 V2.pz33＝{章:1}；window.PZ33.open() 打開。圖：ART33.piece(1～5)、ART33.heart（B33）。\n')
    o.append('\n## 故事事件（第 3、6、9 關後＋結局；照 content33）\n' + ''.join(f"- 第 {c} 章\n" + ''.join(f"  - {['第 3 關後', '第 6 關後', '第 9 關後', '結局'][k]}：{t}\n" for k, t in enumerate(L)) for c, L in d.EV33.items()))
    o.append('\n## 小客人和第二輪明信片\n| 章 | 誰 | 卡片 | 回信 | 禮物 | 第二輪明信片 |\n|---|---|---|---|---|---|\n' + ''.join(f"| {c} | {v['name']} | {v['card'][0]}{v['card'][1]} | {v['reply']} | {v['gname']} `{v['gift']}` | {''.join(d.ROUND33[c])} |\n" for c, v in d.VISIT33.items()))
    o.append('\n## 角色、場景和獎品 id（B33、C33 做好會自己接上；沒有時用退路）\n| id | 名字 | 誰畫 | A33 的退路 |\n|---|---|---|---|\n'
             '| donkey71 rhino72 cheetah73 parrot74 goat75 | 朵朵、墩墩、飛飛、巧巧、山羊爺爺 | B33（ART33.friend） | A33 畫簡單的圓潤全身（朵朵有三種耳朵） |\n'
             '| moon73a/b/c | 月亮班的小貓、小鴨、小熊 | B33 | 現有的 kitten、duck、bear |\n'
             '| 每章場景（common33 的名字） | 場景 | C33（ART33.scene 或直接登記 CHBG） | check66、class69、field67… 現有場景 |\n'
             '| wrist33 | 友誼手環（第 71 章，配件 prop；band33 是 3.2「我的小樂團」的畫面名字，不能用） | B33 | A33 畫簡單的手環 |\n'
             '| photo33 | 好朋友照片牆（第 72 章，房間「好朋友角落」pal33） | B33 | A33 畫（每破一章多一張） |\n'
             '| team33／b_team33 | 星星班隊服（第 73 章） | B33 | 借現有衣服 |\n'
             '| mail33 | 謝謝卡小信箱（第 74 章，房間「好朋友角落」pal33） | B33 | A33 畫（點一下掉出謝謝卡） |\n'
             '| capy33 | 小水豚溫溫（第 75 章寵物，PET73.capy33） | B33 | A33 畫圓圓的 |\n'
             '| apron75／b_apron75 | 義賣小圍裙（第 75 章；b_apron33 是第 33 章王子的小管家圍裙裝，不能用） | B33 | 借現有衣服 |\n'
             '| cert13_princess／cert13_prince（V2） | 星光好朋友獎狀 | A33（ART33.cert 有就用 B33 的） | — |\n')
    o.append(SRC)
    return ''.join(o)


# ================================================================= 台詞
for w, v in d.ZY.items():
    for zz, ww in zip(v['z'].split(' '), list(w)):
        g.SYLL.setdefault(zz, ww)
g.ALIAS[:0] = [
 (r'分數|數字', '數', '樹'),
 (r'相處', '處', '楚'),
 (r'還給主人|還給老闆|還給牠|回去還|不還。', '還', '環'),
 (r'還差|還能|還叫|還一直|還笑你|還硬|還要等|還記分數', '還', '孩'),
 (r'(?<=數)數看|先數一疊|再數剩|一格一格數|數到', '數', '署'),
 (r'一起種的|種進去|種了', '種', '眾'),
 (r'推倒|絆倒|跌倒|先倒', '倒', '島'),
 (r'耳朵豎|長長的耳朵', '長', '常'),
]
VOICE = g.VOICE
_vi = os.path.join(ROOT, 'voice', 'index-00a34916.json')     # 3.2（7.2.1）的索引：列出整季的新台詞
if os.path.exists(_vi): g.VI = _vi
rows = []
def add(prefix, text, srcname, f='S13_content'):
    text = str(text).replace('<br>', '').strip()
    if text: rows.append((prefix, text, srcname, f))
def add_sents(prefix, text, srcname, f='S13_content'):
    for s in g.sents(str(text).replace('<br>', '')): add(prefix, s, srcname, f)
def add_z(text, srcname, sent=False, f='S13_content'):
    add('z', text, srcname, f)
    if sent and len(g.sents(text)) > 1: add_sents('z', text, srcname + '/句', f)
    b = g.heroT(text)
    if b != text:
        add('z', b, srcname + '/王子版', f)
        if sent and len(g.sents(b)) > 1: add_sents('z', b, srcname + '/王子版句', f)
def add_opts(labels, srcname, ans=None, f='S13_content'):
    from itertools import permutations
    seen = set(); a = ans if ans is not None else labels[0]; others = [x for x in labels if x != a]
    sets = [[a, w] for w in others] + [[a] + others]
    for st in sets:
        for p in permutations(st):
            for c in g.chunks(g.orList(list(p))):
                if c not in seen: seen.add(c); add('z', c, srcname + '/選項', f)
NAMES = '火花|博博老師|朵朵|墩墩|飛飛|巧巧|山羊爺爺'
def talk(t, src_):
    for s in [x for x in re.split(f'(?=(?:{NAMES})說：)', t) if x]:
        if s.startswith('火花說：'): add_sents('dz', s[4:], src_ + '/火花')
        else:
            add('zd', s, src_ + '/接話')
            if len(g.sents(s)) > 1: [add('zd', x, src_ + '/接話句') for x in g.sents(s)]
NAMELINES = ['好朋友角落', '空空的角落', '好朋友照片牆', '謝謝卡小信箱', '好朋友照片牆和謝謝卡小信箱', '友誼手環', '星星班隊服', '義賣小圍裙', '小水豚溫溫', '愛心拼圖', '星光好朋友', '塔頂小旗子', '一起蓋積木塔',
             '月亮班的小貓', '月亮班的小鴨', '月亮班的小熊']
ROOMLINES = ['房間多了好朋友照片牆，快去佈置看看！', '房間多了謝謝卡小信箱，快去佈置看看！', '房間多了好朋友照片牆和謝謝卡小信箱，快去佈置看看！']


def build_lines():
    T = 'S13_types'
    for c in d.CH:
        D = d.S13D[c]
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
            P = d.S13SEG[c][ver]
            if P['hook'] and not P['hook'].startswith('火花說'): add('z', P['hook'], f'{c}.hook')
            for sg in P['segs']:
                for pg in sg['pages']:
                    if '火花說' in pg: talk(pg, f'{c}.seg')
                    else: add_z(pg, f'{c}.seg')
            if P['dep']: add_z(P['dep'], f'{c}.dep')
        for k, t in enumerate(d.EV33[c]): add_z(t, f'{c}.事件{k+1}', sent=True)
        V = d.VISIT33[c]
        for t in [V['come'], V['name']] + V['card'] + [V['reply']] + V['give']: add_z(t, f'{c}.小客人')
        add_z(''.join(V['card']), f'{c}.小客人卡片', sent=True)
        add_z(V['gname'], f'{c}.小客人禮物名稱')
        for t in d.ROUND33[c]: add_z(t, f'{c}.第二輪明信片')
        add_z(f"這是第{d.CN[c]}章的寶物徽章！", f'{c}.寶物徽章')
        for k, v in d.S13D[c]['prize'].items(): add_z(f'得到{v[1]}了！', '章末')
    for t in ['得到小水豚溫溫和義賣小圍裙了！', '好棒！', '還有十顆寶石！']: add_z(t, '章末')
    for i, (tag, q, a, w, why) in enumerate(d.S13Q):
        add_z(q, f'Q{i}.題目'); add_z(why, f'Q{i}.說明')
        add_opts([a[1]] + [x[1] for x in w], f'Q{i}', ans=a[1])
        if len(w) == 1: add_z(w[0][1], f'Q{i}/選項')
    F = d.S13FIN
    for k in ['h', 'p', 'c1', 'c2', 'c3', 'next', 'arc', 'badge_no']: add_z(F[k], 'FIN.' + k)
    for k, t in F['f']: add_z(t, 'FIN.f')
    for t in F['badge']: add_z(t, 'FIN.badge')
    add_sents('pz', F['pr'], 'FIN.pr'); add_sents('dz', F['dr'], 'FIN.dr')
    add_z('下一站：第十三季「好朋友的心」！', '第七十章接第十三季')
    add_z('這是第十三季的冒險內容，請爸爸媽媽到家長專區看看喔！', 'App 還沒買')
    for n in d.S13FRIENDS: add_z(n, '朋友名字')
    for k, zh, en in d.S13DEX: add_z(zh, '圖鑑'); add('e1', en + '.', '圖鑑英文')
    for p in d.S13PT: add_z(p[1], '自由練習')
    for n in NAMELINES: add_z(n, '名稱')
    for t in ROOMLINES + d.THANKS33: add_z(t, '房間')
    for g3 in d.G33GIFT: add_z(g3[3] + '！', '遊樂園禮物'); add_z(g3[3], '遊樂園禮物')
    for n in d.PZ33: add_z(n[3], '愛心拼圖')
    for k, t in d.PZ33T.items(): add_z(t, 'PZ33.' + k)
    # 題型
    for k, t in d.T13.items(): add_z(t, 'T13.' + k, f=T)
    for t in d.WEEK13 + list(d.MONTH13.values()): add('z', t, '日曆', T)
    for t in d.TONEM.values(): add('z', t, '聲調', T)
    for t in d.EARM33.values(): add('z', t, '嘴巴鏡子', T)
    for w in d.WORDS13: add('z', w, '單字', T)
    for w in d.ZY: add('z', f'{w}！', '詞答對', T)
    for gv in d.EAR33.values():
        for w in gv['w']: add('z', w[3], '耳朵小偵探答對', T)
    for p in d.TONE33:
        for w in p: add('z', w[4], '聲調答對', T)
    for c, L in d.FR33.items():
        for x in L:
            add_z(x['s'], f'FR33.{c}', f=T); add_z(x['a'], f'FR33.{c}', f=T)
            for o in x['o']: add_z(o[1], f'FR33.{c}.做法', f=T)
            for k in x['f']: add_z(k, f'FR33.{c}.心情', f=T)
            add_z(d.FEEL[x['f'][0]], f'FR33.{c}.心情答對', f=T)
    for k, L in d.SHOP33.items():
        for x in L: add_z(x[1], f'SHOP33.{k}', f=T)
    for k, v in d.OK33.items():
        for x in v: add_z(x[0], f'OK33.{k}', f=T)
    for k, v in d.ORDER33.items():
        for x in v: add_z(x[0], f'ORDER33.{k}', f=T)
    for c, Qd in d.QUEST33.items():
        add_z(Qd['fin'], f'QUEST33.{c}.fin', f=T)
        for st in Qd['steps']:
            for k in ['t', 'a', 'w']:
                if st.get(k): add_z(st[k], f'QUEST33.{c}', f=T)
            for it in st.get('items', []): add_z(it[1], f'QUEST33.{c}.item', f=T)
            for o in st.get('o', []): add_z(o[1], f'QUEST33.{c}.opt', f=T)
    for t in d.PFRAG: add('p', t, '數字片段', T)
    # 第二階段：一起蓋積木塔（TW33_）；按鈕上的字不錄
    for k, t in d.TW33.items(): add_z(t, 'TW33.' + k, f='TW33_tower')
    for t in d.TW33P: add('p', t, 'TW33.數字片段', 'TW33_tower')
    for k, t in d.TW33N.items(): add_z(t, 'TW33.' + k, f='TW33_tower')
    for t in d.TW33P2: add('p', t, 'TW33.數字片段', 'TW33_tower')
    # 第三階段：第十三季商店（SH33_）；按鈕上的字用 3.2 的
    for k, t in d.SH33.items(): add_z(t, k, f='SH33_shop')
    for k in d.PH_LET: add('ph', k, 'phonics 字母的音', 'S13_phonics')
    for w in d.PW: add('pw', w, 'phonics 單字', 'S13_phonics')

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
    PFX = {'S13_content': 'S13_', 'S13_types': 'S13_T', 'S13_phonics': 'S13_P', 'TW33_tower': 'TW33_', 'SH33_shop': 'SH33_'}
    FAM = lambda f: f.split('_')[0]
    # 編號固定：每一句的編號記在 dev/s13_ids.json，改別的句子不會跟著跳號；新的句子接在最後面，不用的號碼不再用（off）
    IDF = os.path.join(ROOT, 'dev', 's13_ids.json'); REG = json.load(open(IDF, encoding='utf-8')); IDS = REG['ids']; OFF = REG['off']
    FOF = lambda i: max((p for p in PFX.items() if re.fullmatch(re.escape(p[1]) + r'\d{4}', i)), key=lambda p: len(p[1]))[0]
    for i in list(IDS.values()) + OFF: cnt[FOF(i)] = max(cnt.get(FOF(i), 0), int(i[-4:]))
    for pre, text, srcn, f, _ in new:
        k = f"{'z' if pre == 'zd' else pre}|{text}"
        if k not in IDS: cnt[f] = cnt.get(f, 0) + 1; IDS[k] = f"{PFX[f]}{cnt[f]:04d}"; print('新的編號', IDS[k], text)
        i = IDS[k]; f = FOF(i)
        files.setdefault(f, []).append(f'{i}\t{text}')
        keys.setdefault(FAM(f), []).append(f'{i}\t{k}\t{VOICE[pre]}\t{srcn}')
        if pre in ('z', 'zd', 'pz', 'dz', 'p'):
            r = g.rec_text(text)
            if r != text: SS.setdefault(FAM(f), {})[i] = r
    gone = [k for k in IDS if k not in seen]; print('不用的句子', [(IDS[k], k) for k in gone]); OFF += [IDS.pop(k) for k in gone]
    json.dump({'ids': IDS, 'off': sorted(set(OFF))}, open(IDF, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    for D0 in (files, keys):
        for L in D0.values(): L.sort(key=lambda x: x.split('\t')[0])
    LD = g.LD
    for f, L in files.items():
        open(os.path.join(LD, f + '.tsv'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    for fam, L in keys.items():
        open(os.path.join(LD, fam + '_keys.tsv'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
        open(os.path.join(LD, fam + '_ssml.json'), 'w', encoding='utf-8').write(json.dumps(SS.get(fam, {}), ensure_ascii=False, indent=1) + '\n')
    SS = {k: v for m in SS.values() for k, v in m.items()}
    print('台詞：', {f: len(L) for f, L in files.items()}, '已有錄音', len(allrows) - len(new), '破音字', len(SS), '字數', sum(len(r[1]) for r in new))


def check_zy():
    """沒關係的「係」是輕聲（主對話 12/24）；同一季的字卡不可以又出現 ㄒㄧˋ。"""
    z = ' '.join(v['z'] for v in d.ZY.values())
    assert d.ZY['沒關係']['z'] == 'ㄇㄟˊ ㄍㄨㄢ ˙ㄒㄧ' and 'ㄒㄧˋ' not in z.split(' '), '沒關係的注音'


def check_ids():
    """新的代號不可以跟以前的撞（12/24：b_apron33 撞到第 33 章的衣服，王子會少一件）。"""
    import glob
    old = open(os.path.join(ROOT, 'base', 'index.html'), encoding='utf-8').read() + ''.join(open(f, encoding='utf-8').read() for f in glob.glob(os.path.join(ROOT, 'mods', '*.js')) if not os.path.basename(f).startswith(('n34', 'n33b1_body')))
    ids = [v[0] for c in d.CH for v in d.S13D[c]['prize'].values()] + [x[0] for x in d.G33GIFT] + [v['gift'] for v in d.VISIT33.values()] + [p[0] for p in d.S13PT] + ['pal33', 'pal33both']
    bad = [i for i in ids if re.search(r"(?<![\w])" + re.escape(i) + r"(?![\w])", old)]
    assert not bad, ('代號撞名', bad)
    print('代號沒有撞名', len(ids))


def main():
    check_zy(); check_ids()
    parts = [HEAD, '(function(){\n']
    names = []
    for name, val in d.consts():
        parts.append(f'const {name}={json.dumps(val, ensure_ascii=False, separators=(",", ":"))};\n'); names.append(name)
    parts.append('window.__s13data={' + ','.join(names) + '};window.S13FIN=S13FIN;\n})();\n')
    js = ''.join(parts)
    open(OUT, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '-e', f"global.window={{}};require('vm').runInThisContext(require('fs').readFileSync({json.dumps(OUT)},'utf8'));const D=window.__s13data;console.log('S13D',Object.keys(D.S13D).length,'S13Q',D.S13Q.length,'T13',Object.keys(D.T13).length)"], capture_output=True, text=True, timeout=30)
    print(r.stdout.strip() or r.stderr.strip()[:400])
    print('寫好', OUT, len(js.encode('utf-8')), 'bytes')
    md = os.path.join(H, 'levels13.md')
    open(md, 'w', encoding='utf-8').write(levels_md('第 1 版（台北 ' + (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).strftime('%m-%d %H:%M') + '）'))
    print('寫好', md)
    build_lines()

if __name__ == '__main__':
    main()
