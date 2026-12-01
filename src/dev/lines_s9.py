# -*- coding: utf-8 -*-
# 第九季台詞：從 s9_data.py 自動抽出所有要念的句子 → 去重 → 跟語音索引（主工作區 cfg.json 的 voice_index）比對 → 只列還沒錄過的
# 2026-11-28　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　照 lines_s8.py 的方法
# 輸出：
#   lines/s9_content.tsv        id<TAB>文字（只有新錄的；文字＝錄音文字；id：S9_ 遊戲台詞、S9B_ 故事屋、S9_P 王子版換字後不一樣的句子）
#   lines/s9_ssml.json          {id: 把破音字換成 <sub alias="同音字">字</sub> 的整句}（只列有破音字的）
#   lines/s9_content_keys.tsv   id<TAB>語音 key（z|、pz|、dz|、e1|）<TAB>聲音<TAB>來源 —— 給打包語音索引用
#   lines/s9_prince.tsv         王子版換字後不一樣的句子（id 跟 s9_content.tsv 同一個）
#   qa/v24/s9data/lines_all.tsv 全部要念的句子（含已經錄過的）
# 規則同第八季：旁白 z|（HsiaoChen）整句一個 key，故事頁每一句也錄；選項照 orList 切段；王子的信 pz|（YunJhe）；王子版火花 dz|（HsiaoYu）。
# 寫字的「還記得怎麼寫ㄞ嗎？」「你會寫ㄞ了！」是 W9 的（lines/s9w.tsv），這裡不重複。
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
import s9_data as d

ROOT = os.path.dirname(H)
VI = '/home/claude/w/s7/voice/' + json.load(open('/home/claude/w/s7/cfg.json', encoding='utf-8'))['voice_index']
BASE = os.path.join(ROOT, 'base/index.html')
OUT = os.path.join(ROOT, 'lines/s9_content.tsv')
KEYS = os.path.join(ROOT, 'lines/s9_content_keys.tsv')
SSML = os.path.join(ROOT, 'lines/s9_ssml.json')
PRINCE = os.path.join(ROOT, 'lines/s9_prince.tsv')
ALL = os.path.join(ROOT, 'qa/v24/s9data/lines_all.tsv')
NARR, PRV, DRAGON, EN = 'zh-TW-HsiaoChenNeural', 'zh-TW-YunJheNeural', 'zh-TW-HsiaoYuNeural', 'en-US-JennyNeural'
VOICE = {'zd': DRAGON, 'z': NARR, 'p': NARR, 'pz': PRV, 'dz': DRAGON, 'e1': EN}

idx = json.load(open(VI, encoding='utf-8'))['clips']
SENT = re.compile(r'[^。！？!?]+[。！？!?」』）)～…]*')
sents = lambda t: [x.strip() for x in SENT.findall(str(t)) if x.strip()]
voCk = lambda t: re.sub(r'[，、,]+$', '', t.strip())

# ---- heroT（王子版文字）：從 base 抓 BOYMAP、BOYRULES ----
src = open(BASE, encoding='utf-8').read()
i0 = src.index('const BOYMAP=['); i1 = src.index('].sort((a,b)=>b[0].length-a[0].length);', i0)
NPCP = '公\u2060主'
pairs = []
for m in re.finditer(r"\[(['`])((?:(?!\1).)*)\1,(['`])((?:(?!\3).)*)\3\]", src[i0:i1]):
    a, b = m.group(2).replace('${NPCP}', NPCP), m.group(4).replace('${NPCP}', NPCP)
    pairs.append((a, b))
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

# ---- 錄音文字：破音字 ----
# (正規式, 要標的字, alias)。同一個字只標一次，先比對到的優先。
ALIAS = [
 (r'轉', '轉', '賺'),                     # 這一季的「轉」都是地球、地球儀在旋轉（ㄓㄨㄢˋ）
 (r'往上長|長出來|長大|長得|長到|長出', '長', '漲'),
 (r'數(?![字表])', '數', '署'),          # 動詞「數」ㄕㄨˇ
 (r'量量|量一量|來量|用積木量', '量', '良'),
 (r'睡覺|睡一覺', '覺', '叫'),
 (r'差點|差一點', '差', '岔'),
 (r'大屯', '屯', '豚'),
 (r'背包', '背', '杯'),
 (r'還書|準時還|還回|還給|要還|先還|去還|不還', '還', '環'),
 (r'音樂', '樂', '月'),
]
def rec_text(t):
    mark = {}; used = set()
    for pat, ch, al in ALIAS:
        for m in re.finditer(pat, t):
            k = m.group(0).find(ch)
            if k < 0: continue
            a = m.start() + k; L = len(ch)
            if any(x in used for x in range(a, a + L)): continue
            mark[a] = (L, al); used.update(range(a, a + L))
    out = []; i = 0
    while i < len(t):
        if i in mark:
            L, al = mark[i]; out.append(f'<sub alias="{al}">{t[i:i+L]}</sub>'); i += L
        else: out.append(t[i]); i += 1
    return ''.join(out)

rows = []  # (key 前綴, 畫面文字, 來源)
def add(prefix, text, srcname):
    text = str(text).replace('<br>', '').strip()
    if not text: return
    rows.append((prefix, text, srcname))
def add_sents(prefix, text, srcname):
    for s in sents(str(text).replace('<br>', '')): add(prefix, s, srcname)
def add_z(text, srcname, sent=False):
    add('z', text, srcname)
    if sent and len(sents(text)) > 1: add_sents('z', text, srcname + '/句')
    b = heroT(text)
    if b != text:
        add('z', b, srcname + '/王子版')
        if sent and len(sents(b)) > 1: add_sents('z', b, srcname + '/王子版句')

def orList(l):
    return f'是{l[0]}，還是{l[1]}？' if len(l) == 2 else f'是{l[0]}、{l[1]}，還是{l[2]}？'
def chunks(s):
    return [voCk(x) for x in re.sub(r'([，、])', '\\1\x01', s).split('\x01') if x.strip()]
def add_opts(labels, srcname, ans=None):
    from itertools import permutations
    seen = set(); sets = []
    a = ans if ans is not None else labels[0]
    others = [x for x in labels if x != a]
    for w in others: sets.append([a, w])        # 簡單：2 個選項
    sets.append([a] + others)                  # 普通、困難：3 個選項
    for st in sets:
        for p in permutations(st):
            for c in chunks(orList(list(p))):
                if c not in seen: seen.add(c); add('z', c, srcname + '/選項')

NAMES9 = '火花|嘀嘀|小水滴滴滴|滴滴|駱駝爺爺|大樹爺爺'
def talk(t, src_):
    seg = [x for x in re.split(f'(?=(?:{NAMES9})說：)', t) if x]
    for s in seg:
        if s.startswith('火花說：'): add_sents('dz', s[4:], src_ + '/火花')
        else:
            add('zd', s, src_ + '/接話')
            if len(sents(s)) > 1: [add('zd', x, src_ + '/接話句') for x in sents(s)]

BOOK = set()   # 故事屋的 key（id 用 S9B_）
def addb(text, srcn):
    n0 = len(rows); add_z(text, srcn)
    for r in rows[n0:]: BOOK.add(r[1])

# ---- 1. 各章 ----
for c in d.CH:
    D = d.S9D[c]
    for k in ['firstSay', 'endText', 'theater', 'gift']:
        if D.get(k): add_z(D[k], f'{c}.{k}')
    for i, t in enumerate(D['story']): add_z(t, f'{c}.story{i}', sent=True)
    add_z(D['story_p'], f'{c}.story_p', sent=True)
    talk(D['story_b'], f'{c}.story_b')
    add_sents('pz', D['letter_p'], f'{c}.letter_p')
    add_sents('dz', D['letter_b'], f'{c}.letter_b')
    for i, L in enumerate(D['levels']): add_z(L[5], f'{c}.L{i+1}')
    add_z(f"第{d.CN[c]}章完成了！", f'{c}.章節完成')          # 章節完成畫面（base：title 的「第…章」＋完成了！），2.3 漏了這一句
for c in d.CH:
    for ver in ['p', 'b']:
        P = d.S9SEG[c][ver]
        if P['hook'] and not P['hook'].startswith('火花說'): add('z', P['hook'], f'{c}.hook')
        for sg in P['segs']:
            for pg in sg['pages']:
                if '火花說' in pg: talk(pg, f'{c}.seg')
                else: add_z(pg, f'{c}.seg')
        if P['dep']: add_z(P['dep'], f'{c}.dep')
# 得到禮物（m8tc：名稱用「、」和「和」連起來；後面另外說「還有十顆寶石！」）
def joinN(ns): return ns[0] if len(ns) == 1 else '、'.join(ns[:-1]) + '和' + ns[-1]
GN = {51: [['會發光的地球儀']], 52: [['探險家衣服'], ['探險家衣服', '探險家帽子']], 53: [['防寒大外套'], ['防寒大外套', '毛毛耳罩']], 54: [['小駱駝']], 55: [['月曆']]}
for c, L in GN.items():
    for ns in L: add_z(f'得到{joinN(ns)}了！', f'{c}.得到')
add_z('好棒！', '章末'); add_z('還有十顆寶石！', '章末')

# ---- 2. 題庫 ----
for i, (tag, q, a, w, why) in enumerate(d.S9Q):
    add_z(q, f'Q{i}.題目'); add_z(why, f'Q{i}.說明')
    add_opts([a[1], w[0][1], w[1][1]], f'Q{i}', ans=a[1])

# ---- 3. 季完結、獎狀、徽章、接上一季 ----
F = d.S9FIN
for k in ['h', 'p', 'c1', 'c2', 'c3', 'next', 'arc', 'badge_no']: add_z(F[k], 'FIN.' + k)
for k, t in F['f']: add_z(t, 'FIN.f')
for t in F['badge']: add_z(t, 'FIN.badge')
add_sents('pz', F['pr'], 'FIN.pr'); add_sents('dz', F['dr'], 'FIN.dr')
add_z('下一站：第九季「星光地球探險」！', '第五十章接第九季')
add_z('謝謝你當了這麼棒的安全小隊員！下一站：第九季「星光地球探險」！', '第五十章大結局最後一句')
add_z('這是第九季的冒險內容，請爸爸媽媽到家長專區看看喔！', 'App 還沒買')

# ---- 4. 故事屋新書 ----
for b in d.S9BOOKS:
    addb(b['t'], f"book.{b['id']}.書名")
    for i, p in enumerate(b["p"]):
        addb(p[2], f"book.{b['id']}.p{i+1}")
    for j, (q, opts) in enumerate(b['q']):
        addb(q, f"book.{b['id']}.q{j+1}")
        n0 = len(rows); add_opts([heroT(x) for x in opts], f"book.{b['id']}.q{j+1}", ans=heroT(opts[0]))
        for r in rows[n0:]: BOOK.add(r[1])

# ---- 5. 遊樂園禮物（核心念「名稱！」「放進○○了！」）、手作小工坊的樹葉拼貼 ----
# 浴室的三樣（bt_*）和「放進浴室了！」由 BATH 寫在 lines/bt24.tsv（BT24_n_*、BT24_into），這裡不重複（12-01 改）
for x in d.G24:
    if x[3] != 'bath24': add_z(x[4] + '！', 'G24.名稱')
for g, v in d.G24GAME.items(): add_z(f'放進{v[0]}了！', 'G24.放進')
for t in ['四季樹葉拼貼！', '樹葉拼貼輕輕搖，春夏秋冬都在這裡！', '這是我做的樹葉拼貼！']: add_z(t, '手作小工坊')

# ---- 6. 名稱：朋友、圖鑑（中英）、自由練習、房間 ----
for n in d.S9FRIENDS: add_z(n, '朋友名字')
for k, zh, en in d.S9DEX: add_z(zh, '圖鑑'); add('e1', en + '.', '圖鑑英文')
for p in d.S9PT: add_z(p[1], '自由練習')
for t in ['房間多了熱氣球小夜燈，快去佈置看看！', '房間多了小指南針，快去佈置看看！', '換上熱氣球小夜燈了！', '換上小指南針了！']: add_z(t, '房間')  # 12-01 IT9 補：ART9 的房間玩具禮物
add_z('小駱駝在等你喔！', '寵物小屋')  # 12-01 IT9 補
for t in ['房間多了會發光的地球儀，快去佈置看看！', '房間多了月曆，快去佈置看看！', '房間多了地球儀和月曆，快去佈置看看！', '來換換看探險角落吧！', '換上會發光的地球儀了！', '換上月曆了！', '換上地球儀和月曆了！', '換上空空的角落了！']: add_z(t, '房間')
for n in ['探險角落', '空空的角落', '地球儀和月曆', '會發光的地球儀', '月曆', '小駱駝', '探險家衣服', '探險家帽子', '防寒大外套', '毛毛耳罩', '地球探險家徽章', '星光地球探險家']: add_z(n, '名稱')

# ---- 去重、比對語音索引 ----
seen = {}; allrows = []
for pre, text, srcn in rows:
    key = f"{'z' if pre == 'zd' else pre}|{text}"
    if key in seen: continue
    seen[key] = srcn
    have = key in idx or (pre in ('z', 'zd') and f'z|{voCk(text)}' in idx)
    allrows.append((pre, text, srcn, have))
new = [r for r in allrows if not r[3]]
os.makedirs(os.path.dirname(OUT), exist_ok=True); os.makedirs(os.path.dirname(ALL), exist_ok=True)
OLDID = {}
if os.path.exists(KEYS):
    for ln in open(KEYS, encoding='utf-8'):
        p_ = ln.rstrip('\n').split('\t')
        if len(p_) >= 2: OLDID.setdefault(p_[1], p_[0])
def nextid(pfx):
    ns = [int(x[len(pfx):]) for x in OLDID.values() if x.startswith(pfx) and re.fullmatch(r'\d+', x[len(pfx):])]
    return max(ns + [0]) + 1
SS = {}
with open(OUT, 'w', encoding='utf-8', newline='\n') as f, open(KEYS, 'w', encoding='utf-8', newline='\n') as g:
    for pre, text, srcn, _ in new:
        k_ = f"{'z' if pre == 'zd' else pre}|{text}"
        if k_ in OLDID: i = OLDID[k_]
        else:
            pfx = 'S9B_' if text in BOOK else ('S9_P' if '王子版' in srcn else 'S9_')
            i = f'{pfx}{nextid(pfx):04d}'; OLDID[k_] = i
        body = text if pre == 'e1' else rec_text(text)
        plain = re.sub(r'<sub alias="[^"]*">([^<]*)</sub>', r'\1', body)
        if body != plain: SS[i] = body
        f.write(f'{i}\t{plain}\n')
        g.write(f"{i}\t{k_}\t{VOICE[pre]}\t{srcn}\n")
json.dump(SS, open(SSML, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
with open(PRINCE, 'w', encoding='utf-8', newline='\n') as f:
    for ln in open(KEYS, encoding='utf-8'):
        p_ = ln.rstrip('\n').split('\t')
        if '王子版' in p_[3]: f.write(p_[0] + '\t' + p_[1].split('|', 1)[1] + '\n')
with open(ALL, 'w', encoding='utf-8', newline='\n') as f:
    f.write('key\t已錄\t來源\n')
    for pre, text, srcn, have in allrows: f.write(f"{'z' if pre == 'zd' else pre}|{text}" + f'\t{"有" if have else "新"}\t{srcn}\n')
from collections import Counter
cnt = Counter(VOICE[r[0]] for r in new)
print('要念的句子（去重）', len(allrows), '已經錄過', len(allrows) - len(new), '新錄', len(new))
print(dict(cnt), '故事屋', sum(1 for r in new if r[1] in BOOK), '王子版', sum(1 for r in new if '王子版' in r[2]), '破音字', len(SS))
print(OUT); print(SSML); print(KEYS); print(PRINCE)
