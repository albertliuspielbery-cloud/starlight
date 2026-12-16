# -*- coding: utf-8 -*-
# 第十一季資料 → mods/n31a0_s11data.js、dev/levels11.md、lines/S11_*.tsv（照 gen_s10.py＋lines_s10.py：資料一律從 s11_data.py 來，JS 檔不要手改）
# 2026-12-15　星光工作室 Starlight Studio　著作權與 IP 屬於星光工作室
# 用法：python3 dev/gen_s11.py
import json, os, re, sys, subprocess, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
import s11_data as d

ROOT = os.path.dirname(H)
OUT = os.path.join(ROOT, 'mods', 'n31a0_s11data.js')
HEAD = '''/* ================= 3.1 第十一季「星光藝術節」第六十一～六十五章：資料（dev/gen_s11.py 從 dev/s11_data.py 產生，不要手改） =================
   2026-12-15　星光工作室 Starlight Studio　｜　故事、角色（貓頭鷹老師博博、小羊駝姊姊蹦蹦、小浣熊收收、小斑馬條條、小狐狸毛毛）、台詞、題目都是星光工作室原創，著作權與 IP 屬於星光工作室。
   內容：S11D（各章，結構同 S10D）、S11Q（三選一）、S11FIN（季完結、獎狀「星光小藝術家」）、ZY（注音字詞）、PH_LET／PW（字母的音、單字）、T11（題型台詞）、
   OK31／ORDER31／TALLY31／BAG31（題型資料）、QUEST31（大冒險）、G31GIFT（遊樂園禮物）。關卡表：dev/levels11.md。 */
'''

SRC = """
## 查證出處（2026-12-15 查；安全知識只寫簡單、不會變的事）
- 活動場地（禮堂、舞台）的動線、地面、障礙物要安全；洗手的時機：教育部委託國立臺北護理健康大學研編《幼兒園教保活動課程健康安全實用手冊》第 3 章「選擇規劃安全的活動場地」（第 31～32 頁）、資源篇第 2 章洗手（第 67 頁）、環境安全檢核表（第 121～125 頁）。
  （這次找到的網址是教保員參考資料的轉載：https://www.3people.com.tw/ 的 10406 教保員參考資料「3.幼兒園教保活動課程健康安全實用手冊上冊」PDF）
- 剪刀尖尖朝下拿、遞剪刀握住刀身把手把給別人、顏料黏土膠水不入口、跳舞前暖身、鞋帶綁好、地板濕了不跳：這次 A31 用 WebSearch 找教育部、國健署的官方頁面沒有找到明確寫這幾條的文件
  （WebFetch 只能開搜尋結果，打開的兩份都沒有寫），遊戲裡只寫一般原則、不寫死細節，請主對話補官方出處。
- 吹的樂器不共用、聽表演的禮貌、後台電線布幕不拉扯、舞台邊邊不靠近：照內容稿（content31.md v2 第一節），一般原則。
- 注音：字詞讀音照教育部《國語辭典簡編本》（https://dict.concised.moe.edu.tw/）。第 64 章 2 字詞改藝術節：鼓棒 ㄍㄨˇ ㄅㄤˋ、喇叭 ㄌㄚˇ ˙ㄅㄚ、畫筆 ㄏㄨㄚˋ ㄅㄧˇ、顏色 ㄧㄢˊ ㄙㄜˋ、舞台 ㄨˇ ㄊㄞˊ、
  帽子 ㄇㄠˋ ˙ㄗ、獅子 ㄕ ˙ㄗ，加上原本的椅子、杯子、鼻子、哥哥、蘋果、西瓜、玉米（內容稿的「姊姊」遊戲裡沒有合適的圖，先不出）。請主對話抽查。
  四聲標法照教育部：一聲不標，ˊˇˋ 標在最後一個符號右邊，輕聲 ˙ 在最上面。ㄐㄑㄒ 只跟 ㄧ、ㄩ 拼。
- 英文 phonics：只教 s a t p n m d i g 九個音；字只用這九個字母拼得出的 CVC 字（內容稿第一版例子裡的 big 有 b，A31 拿掉了）。
- 數學照 108 課綱一年級：位值只到 100、湊十一枚一枚往上數、時鐘一般級整點，「休息十分鐘」只問長針走兩大格（幾點幾分只在困難級）。
- 題庫已有的「哪個是樂器、用嘴吹的、小提琴用弓、琴鍵顏色」、第 3 章舞會禮貌、第 4、9 章混色、第 14 章心情、第 20 章運動會、第 22 章聲音高低、第 37、57 章左右一樣、第 45 章美術館禮貌逐題對過，
  這一季的題目換角度不重複（樂器四個家族、吹的樂器不共用、休息一拍、暖色冷色、線條、剪刀、後台安全、暖身、隊形）。
- 學校版（原本的第十一季「星光小學堂」）的資料存在 dev/school91_draft.py（不進遊戲，第 91～100 章再用）；查證出處見舊版 levels11.md 的紀錄（交通部道安委員會、新竹市監理站）。
"""


def zy_md():
    return ''.join(f"| {w} | {v['z']} | 第 {v['ch']} 章 |\n" for w, v in d.ZY.items())


def levels_md(ver):
    o = [f"""# 第十一季「星光藝術節」關卡表（第 61～65 章）—— A31 寫，B31 看這份

2026-12-15　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　{ver}

- 這份由 dev/gen_s11.py 從 dev/s11_data.py 產生（資料是正本）。A31 複本：/home/claude/w/s7_a31（App 9712）。
- 第 1～9 關每關 3 題：一題三選一（`quiz:<tag>`）、一題注音或英文（拼音小火車、看注音找圖、聽開頭的音、把音合起來）、一題數學或生活動手玩（新加「接下去」pat31）；第 10 關只放 `quest31:<章>`（大冒險）。本季不寫新字。
- 三選一的 tag：61 `樂器教室`、62 `打拍子`、63 `畫佈景`、64 `小劇場`、65 `大舞台`（題庫在 s11_data.py 的 Q，每章 13～14 題）。
- 第十一季資料：`window.__s11data`；接上以後 `window.__s11on===1`、`window.__s11={{SZ,CI0,CIL,CH11,D11,…}}`。CHAPTERS 的 index：第 61 章＝60 ～ 第 65 章＝64。
- 新題型（A31，mods/n31a2_types.js）參數說明在 dev/a31.txt。
"""]
    for c in d.CH:
        D = d.S11D[c]
        o.append(f"\n## 第 {c} 章　{D['name']}（場景 {D['bg']}，幫手 {D['helper0']}，學 {D['learn'] or '總複習'}）\n| 關 | 名稱 | 幫手 | 題目 | 獎勵 |\n|---|---|---|---|---|\n")
        for i, L in enumerate(D['levels']):
            o.append(f"| {i+1} | {L[0]} | {L[1]} | {', '.join(L[3])} | {L[4]} |\n")
        P = D['prize']
        pz = '、'.join(f"{k} `{v[0] if len(v) == 2 else v[1]}` {v[-1]}" for k, v in P.items())
        o.append(f"\n- 章末獎品：{pz}\n")
        o.append('- 題庫：\n' + ''.join(f"  {k+1}. {q[0]}（{q[1][1]}）\n" for k, q in enumerate(d.Q[c])))
    o.append('\n## phonics 圖卡（給 B31：ART31.card(word)；17 個字，都只用 s a t p n m d i g 拼得出）\n| 字 | 意思（畫這個） | 第幾章開始出 | 現在的退路圖 |\n|---|---|---|---|\n')
    for w, v in d.PW.items():
        o.append(f"| {w} | {v['zh']} | {v['ch']} | {v['fb'] or '字卡'} |\n")
    o.append('\n字母的音錄音 key：' + '、'.join(f"`ph|{k}`" for k in d.PH_LET) + '；單字：' + '、'.join(f"`pw|{w}`" for w in d.PW) + '（lines/S11_phonics.tsv）。\n')
    o.append('\n## 注音字詞（拼音小火車、看注音找圖；讀音照教育部《國語辭典簡編本》）\n| 字詞 | 注音 | 開始出 |\n|---|---|---|\n' + zy_md())
    o.append('\n## 遊樂園禮物（第 61～65 章第 3、6、9 關；照第 56～60 章 G22 的做法，玩「跳格子」）\n粉筆畫圖 A31 畫在 mods/n31a1_s11logic.js（GIFT31），在跳格子的操場地上會畫出來。\n| 章 | 第 3 關 | 第 6 關 | 第 9 關 |\n|---|---|---|---|\n')
    for c in range(61, 66):
        o.append(f"| {c} | " + ' | '.join(g[3] for g in d.G31GIFT if g[1] == c) + ' |\n')
    o.append('\n## 角色和獎品 id（照 B31 的 art31_api.txt）\n| id | 名字 | 誰畫 |\n|---|---|---|\n'
             '| owl_teacher alpaca61 raccoon62 zebra63 fox64 | 五位角色 | B31（ART31.friend／CH61；沒有圖時 A31 畫圓圓的暫代） |\n'
             '| cond31／b_cond31 | 小指揮家禮服（第 61 章） | B31（S61.DRESS／S61.BOY） |\n'
             '| drum31 | 小木鼓樂器角（第 62 章，房間「藝術角落」art31） | B31（S61.ROOM） |\n'
             '| dance31／b_dance31 | 舞衣（第 63 章） | B31 |\n'
             '| hamster31 | 小倉鼠豆豆（第 64 章寵物） | B31（PET61.hamster31） |\n'
             '| stage31 | 小舞台背景（第 65 章，房間「藝術角落」art31） | B31 |\n'
             '| cert11_princess／cert11_prince（V2） | 星光小藝術家獎狀 | A31 |\n')
    o.append(SRC)
    return ''.join(o)


# ================================================================= 台詞（照 lines_s10.py）
VI = '/home/claude/w/s7/voice/' + json.load(open(os.path.join(ROOT, 'cfg.json'), encoding='utf-8'))['voice_index']
BASE = os.path.join(ROOT, 'base/index.html')
LD = os.path.join(ROOT, 'lines')
NARR, PRV, DRAGON, EN = 'zh-TW-HsiaoChenNeural', 'zh-TW-YunJheNeural', 'zh-TW-HsiaoYuNeural', 'en-US-JennyNeural'
VOICE = {'zd': DRAGON, 'z': NARR, 'p': NARR, 'pz': PRV, 'dz': DRAGON, 'e1': EN, 'ph': EN, 'pw': EN}
SENT = re.compile(r'[^。！？!?]+[。！？!?」』）)～…]*')
sents = lambda t: [x.strip() for x in SENT.findall(str(t)) if x.strip()]
voCk = lambda t: re.sub(r'[，、,]+$', '', t.strip())

src = open(BASE, encoding='utf-8').read()
i0 = src.index('const BOYMAP=['); i1 = src.index('].sort((a,b)=>b[0].length-a[0].length);', i0)
NPCP = '公\u2060主'
pairs = []
for m in re.finditer(r"\[(['`])((?:(?!\1).)*)\1,(['`])((?:(?!\3).)*)\3\]", src[i0:i1]):
    pairs.append((m.group(2).replace('${NPCP}', NPCP), m.group(4).replace('${NPCP}', NPCP)))
pairs.sort(key=lambda x: -len(x[0]))
j0 = src.index('const BOYRULES=['); j1 = src.index('];', j0)
rules = [(m.group(1), m.group(2)) for m in re.finditer(r"\[/([^/]+)/g,'([^']*)'\]", src[j0:j1])]
HTRE = re.compile(r'公主|王子|裙|漂亮|她|城堡舞會|封信|舞會|美的衣服|蝴蝶結|芭蕾|STARLIGHT PRINCESS')
def heroT(t):
    if not HTRE.search(t): return t
    for a, b in pairs:
        if a in t: t = t.replace(a, b)
    for r, b in rules: t = re.sub(r, b, t)
    return t

# 破音字（錄音文字）：(正規式, 字, alias)
ALIAS = [
 (r'數一數|數數|來數|一個一個數|一條一條數|心裡數|再數|數對|數看|十個一數|十個十個數|一起數|怎麼數|數，|數！', '數', '署'),
 (r'彈的', '彈', '談'),
 (r'調色盤', '調', '條'),
 (r'轉圈', '轉', '賺'),
 (r'長針', '長', '常'),
 (r'齣', '齣', '出'),
 (r'樂器|樂隊', '樂', '月'),
 (r'量長短', '量', '良'),
 (r'睡覺|睡午覺|睡一覺', '覺', '叫'),
 (r'背好|背書包|背起來|背，|兩邊肩帶都背|怎麼背|背的', '背', '杯'),
 (r'長大', '長', '掌'),
 (r'還給|還回去', '還', '環'),
 (r'還要|還有|還是|還記得|還沒|還不|還會|還可以|還想', '還', '孩'),
 (r'主角|角色', '角', '腳'),
 (r'倒過來|倒掉|倒立|往後倒', '倒', '島'),
 (r'盛湯|盛飯|盛多少|盛了|盛得|盛好', '盛', '成'),
 (r'教室', '教', '叫'),
 (r'種花', '種', '眾'),
]
ZRD = {'ㄅ':'玻','ㄆ':'坡','ㄇ':'摸','ㄈ':'佛','ㄉ':'得','ㄊ':'特','ㄋ':'訥','ㄌ':'勒','ㄍ':'哥','ㄎ':'科','ㄏ':'喝','ㄐ':'基','ㄑ':'欺','ㄒ':'希','ㄓ':'知','ㄔ':'吃','ㄕ':'詩','ㄖ':'日','ㄗ':'資','ㄘ':'疵','ㄙ':'思','ㄧ':'衣','ㄨ':'烏','ㄩ':'迂','ㄚ':'阿','ㄛ':'喔','ㄜ':'鵝','ㄝ':'耶','ㄞ':'哀','ㄟ':'欸','ㄠ':'熬','ㄡ':'歐','ㄢ':'安','ㄣ':'恩','ㄤ':'昂','ㄥ':'亨','ㄦ':'兒'}
# 注音音節整個念（ㄕㄨˋ → 樹）：用 ZY 表的字
SYLL = {}
for w, v in d.ZY.items():
    for zz, ww in zip(v['z'].split(' '), list(w)):
        SYLL.setdefault(zz, ww)
def no_letters(t):
    t = re.sub(r'^([a-z](、[a-z])+)，', '', t)
    t = re.sub(r'([a-z](、[a-z])+)的音', '這幾個英文字母的音', t)
    return t
def rec_text(t):
    t = no_letters(t)
    mark = {}; used = set()
    # 先整個音節（含聲調）
    for zz in sorted(SYLL, key=len, reverse=True):
        for m in re.finditer(re.escape(zz), t):
            a = m.start(); L = len(zz)
            if any(x in used for x in range(a, a + L)): continue
            mark[a] = (L, SYLL[zz]); used.update(range(a, a + L))
    for pat, ch, al in ALIAS:
        for m in re.finditer(pat, t):
            k = m.group(0).find(ch)
            if k < 0: continue
            a = m.start() + k; L = len(ch)
            if any(x in used for x in range(a, a + L)): continue
            mark[a] = (L, al); used.update(range(a, a + L))
    for k, ch in enumerate(t):
        if ch in ZRD and k not in used: mark[k] = (1, ZRD[ch]); used.add(k)
    out = []; i = 0
    while i < len(t):
        if i in mark:
            L, al = mark[i]; out.append(f'<sub alias="{al}">{t[i:i+L]}</sub>'); i += L
        else: out.append(t[i]); i += 1
    return ''.join(out)

rows = []
def add(prefix, text, srcname, f='S11_content'):
    text = str(text).replace('<br>', '').strip()
    if text: rows.append((prefix, text, srcname, f))
def add_sents(prefix, text, srcname, f='S11_content'):
    for s in sents(str(text).replace('<br>', '')): add(prefix, s, srcname, f)
def add_z(text, srcname, sent=False, f='S11_content'):
    add('z', text, srcname, f)
    if sent and len(sents(text)) > 1: add_sents('z', text, srcname + '/句', f)
    b = heroT(text)
    if b != text:
        add('z', b, srcname + '/王子版', f)
        if sent and len(sents(b)) > 1: add_sents('z', b, srcname + '/王子版句', f)
def orList(l): return f'是{l[0]}，還是{l[1]}？' if len(l) == 2 else f'是{l[0]}、{l[1]}，還是{l[2]}？'
def chunks(s): return [voCk(x) for x in re.sub(r'([，、])', '\\1\x01', s).split('\x01') if x.strip()]
def add_opts(labels, srcname, ans=None, f='S11_content'):
    from itertools import permutations
    seen = set(); a = ans if ans is not None else labels[0]; others = [x for x in labels if x != a]
    sets = [[a, w] for w in others] + [[a] + others]
    for st in sets:
        for p in permutations(st):
            for c in chunks(orList(list(p))):
                if c not in seen: seen.add(c); add('z', c, srcname + '/選項', f)
NAMES = '火花|博博老師|蹦蹦|收收|條條|毛毛'
def talk(t, src_):
    for s in [x for x in re.split(f'(?=(?:{NAMES})說：)', t) if x]:
        if s.startswith('火花說：'): add_sents('dz', s[4:], src_ + '/火花')
        else:
            add('zd', s, src_ + '/接話')
            if len(sents(s)) > 1: [add('zd', x, src_ + '/接話句') for x in sents(s)]


def build_lines():
    for c in d.CH:
        D = d.S11D[c]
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
            P = d.S11SEG[c][ver]
            if P['hook'] and not P['hook'].startswith('火花說'): add('z', P['hook'], f'{c}.hook')
            for sg in P['segs']:
                for pg in sg['pages']:
                    if '火花說' in pg: talk(pg, f'{c}.seg')
                    else: add_z(pg, f'{c}.seg')
            if P['dep']: add_z(P['dep'], f'{c}.dep')
    for t in ['得到小指揮家禮服了！', '得到小木鼓樂器角了！', '得到舞衣了！', '得到小倉鼠豆豆了！', '得到小舞台背景了！', '好棒！', '還有十顆寶石！']: add_z(t, '章末')
    for i, (tag, q, a, w, why) in enumerate(d.S11Q):
        add_z(q, f'Q{i}.題目'); add_z(why, f'Q{i}.說明')
        add_opts([a[1], w[0][1], w[1][1]], f'Q{i}', ans=a[1])
    F = d.S11FIN
    for k in ['h', 'p', 'c1', 'c2', 'c3', 'next', 'arc', 'badge_no']: add_z(F[k], 'FIN.' + k)
    for k, t in F['f']: add_z(t, 'FIN.f')
    for t in F['badge']: add_z(t, 'FIN.badge')
    add_sents('pz', F['pr'], 'FIN.pr'); add_sents('dz', F['dr'], 'FIN.dr')
    add_z('下一站：第十一季「星光藝術節」！', '第六十章接第十一季')
    add_z('謝謝你當了這麼棒的星光世界小使者！下一站：第十一季「星光藝術節」！', '第六十章大結局最後一句')
    add_z('這是第十一季的冒險內容，請爸爸媽媽到家長專區看看喔！', 'App 還沒買')
    for n in d.S11FRIENDS: add_z(n, '朋友名字')
    for k, zh, en in d.S11DEX: add_z(zh, '圖鑑'); add('e1', en + '.', '圖鑑英文')
    for p in d.S11PT: add_z(p[1], '自由練習')
    for n in ['藝術角落', '空空的角落', '小木鼓樂器角', '小舞台背景', '樂器角和舞台背景', '小指揮家禮服', '舞衣', '小倉鼠豆豆', '小藝術家徽章', '星光小藝術家', '跳格子']:
        add_z(n, '名稱')
    for t in ['房間多了小木鼓樂器角，快去佈置看看！', '房間多了小舞台背景，快去佈置看看！', '咚咚！']: add_z(t, '房間')
    # 題型（T11）
    for k, t in d.T11.items(): add_z(t, 'T11.' + k, f='S11_types')
    for w in d.WORDS11: add('z', w, '單字', 'S11_types')
    for w, t in d.ZYL.items(): add('z', t, '字的說明', 'S11_types')
    for w in d.ZY:
        if len(w) > 1: add('z', f'{w}！', '詞答對', 'S11_types')
    # 數字片段（n| 已有；p| 新的片段）
    for t in ['請坐到第', '排', '第', '個', '條十條和', '條十條', '個一塊', '就是', '加', '等於', '現在是', '點', '分', '多', '一共', '支', '張', '有', '每排']: add('p', t, '數字片段', 'S11_types')
    # 字母的音、單字（英文錄音）
    for k in d.PH_LET: add('ph', k, 'phonics 字母的音', 'S11_phonics')
    for w in d.PW: add('pw', w, 'phonics 單字', 'S11_phonics')
    # 遊樂園跳格子（HS31_）
    for k, t in d.HS31.items(): add_z(t, 'HS31.' + k, f='HS31_hop')
    for t in ['跳到', '沙包落在', '號']: add('p', t, '跳格子數字片段', 'HS31_hop')
    # 第二階段：大寶石（GM31_）、寶物徽章（TR31_）
    for k, t in d.GM31.items():
        if k not in d.LABELS2: add_z(t, 'GM31.' + k, f='GM31_gems')
    for k, t in d.TR31.items():
        if k not in d.LABELS2: add_z(t, 'TR31.' + k, f='TR31_treasure')
    # 第二階段 b：小小廚師、手作（MG31_）
    for k, t in d.MG31.items():
        if k not in d.MGLABELS: add_z(t, 'MG31.' + k, f='MG31_games')

    idx = json.load(open(VI, encoding='utf-8'))['clips']
    seen = {}; allrows = []
    for pre, text, srcn, f in rows:
        key = f"{'z' if pre == 'zd' else pre}|{text}"
        if key in seen: continue
        seen[key] = srcn
        have = key in idx or (pre in ('z', 'zd') and f'z|{voCk(text)}' in idx)
        allrows.append((pre, text, srcn, f, have))
    new = [r for r in allrows if not r[4]]
    files = {}; cnt = {}; keys = []; SS = {}
    PFX = {'S11_content': 'S11_', 'S11_types': 'S11_T', 'S11_phonics': 'S11_P', 'HS31_hop': 'HS31_', 'GM31_gems': 'GM31_', 'TR31_treasure': 'TR31_', 'MG31_games': 'MG31_'}
    for pre, text, srcn, f, _ in new:
        cnt[f] = cnt.get(f, 0) + 1
        i = f"{PFX[f]}{cnt[f]:04d}"
        files.setdefault(f, []).append(f'{i}\t{text}')
        k = f"{'z' if pre == 'zd' else pre}|{text}"
        keys.append(f'{i}\t{k}\t{VOICE[pre]}\t{srcn}')
        if pre in ('z', 'zd', 'pz', 'dz', 'p'):
            r = rec_text(text)
            if r != text: SS[i] = r
    for f, L in files.items():
        open(os.path.join(LD, f + '.tsv'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    open(os.path.join(LD, 'S11_keys.tsv'), 'w', encoding='utf-8').write('\n'.join(keys) + '\n')
    open(os.path.join(LD, 'S11_ssml.json'), 'w', encoding='utf-8').write(json.dumps({k: v for k, v in SS.items() if k.startswith('S11_')}, ensure_ascii=False, indent=1) + '\n')
    for pf in ['GM31_', 'TR31_', 'MG31_']:
        sub = {k: v for k, v in SS.items() if k.startswith(pf)}
        if sub: open(os.path.join(LD, pf + 'ssml.json'), 'w', encoding='utf-8').write(json.dumps(sub, ensure_ascii=False, indent=1) + '\n')
    open(os.path.join(LD, 'HS31_ssml.json'), 'w', encoding='utf-8').write(json.dumps({k: v for k, v in SS.items() if k.startswith('HS31_')}, ensure_ascii=False, indent=1) + '\n')
    print('台詞：', {f: len(L) for f, L in files.items()}, '已有錄音', len(allrows) - len(new), '破音字', len(SS))


def main():
    parts = [HEAD, '(function(){\n']
    names = []
    for name, val in d.consts():
        parts.append(f'const {name}={json.dumps(val, ensure_ascii=False, separators=(",", ":"))};\n'); names.append(name)
    parts.append('window.__s11data={' + ','.join(names) + '};window.S11FIN=S11FIN;\n})();\n')
    js = ''.join(parts)
    open(OUT, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '-e', f"global.window={{}};require('vm').runInThisContext(require('fs').readFileSync({json.dumps(OUT)},'utf8'));const D=window.__s11data;console.log('S11D',Object.keys(D.S11D).length,'S11Q',D.S11Q.length,'T11',Object.keys(D.T11).length)"], capture_output=True, text=True, timeout=30)
    print(r.stdout.strip() or r.stderr.strip()[:400])
    print('寫好', OUT, len(js.encode('utf-8')), 'bytes')
    md = os.path.join(H, 'levels11.md')
    keep = ''
    if os.path.exists(md):
        old = open(md, encoding='utf-8').read(); k = old.find('\n- 主對話 12/15 補')
        if k >= 0: keep = old[k:]
    open(md, 'w', encoding='utf-8').write(levels_md('第 1 版（台北 ' + (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).strftime('%m-%d %H:%M') + '）').rstrip('\n') + ('\n' + keep if keep else '\n'))
    print('寫好', md, '（保留主對話補的出處）' if keep else '')
    build_lines()

if __name__ == '__main__':
    main()
