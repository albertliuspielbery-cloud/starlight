# -*- coding: utf-8 -*-
# 第十季台詞：從 s10_data.py 抽出所有要念的句子 → 去重 → 跟語音索引比對 → 只列還沒錄過的（照 lines_s9.py 的方法）
# 2026-12-08　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 輸出（id 前綴照 contract：S10_、PS30_）：
#   lines/S10_content.tsv   章節、故事、信、題庫、季完結、注音字母小達人、名稱（S10_0001…）
#   lines/S10_types.tsv     新題型、大冒險、寫字、拼音單字（S10_T…）
#   lines/S10_hello.tsv     各國你好的錄音 key（S10_hw_<代碼>　hw|th|สวัสดีค่ะ）——主對話用各國語音錄，key 就是錄音 key
#   lines/PS30_pass.tsv     護照題、遊樂園護照蓋章（PS30_…）
#   lines/S10_ssml.json、PS30_ssml.json  破音字（{id: 換成 <sub alias> 的整句}）
#   lines/S10_keys.tsv      id<TAB>語音 key<TAB>聲音<TAB>來源（z| 旁白、pz| 王子的信、dz| 火花、e1| 英文）
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
import s10_data as d

ROOT = os.path.dirname(H)
VI = '/home/claude/w/s7/voice/' + json.load(open('/home/claude/w/s7/cfg.json', encoding='utf-8'))['voice_index']
BASE = os.path.join(ROOT, 'base/index.html')
LD = os.path.join(ROOT, 'lines')
NARR, PRV, DRAGON, EN = 'zh-TW-HsiaoChenNeural', 'zh-TW-YunJheNeural', 'zh-TW-HsiaoYuNeural', 'en-US-JennyNeural'
VOICE = {'zd': DRAGON, 'z': NARR, 'pz': PRV, 'dz': DRAGON, 'e1': EN}
idx = json.load(open(VI, encoding='utf-8'))['clips']
SENT = re.compile(r'[^。！？!?]+[。！？!?」』）)～…]*')
sents = lambda t: [x.strip() for x in SENT.findall(str(t)) if x.strip()]
voCk = lambda t: re.sub(r'[，、,]+$', '', t.strip())

# ---- 王子版換字（照 lines_s9.py：從 base 抓 BOYMAP、BOYRULES） ----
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

# ---- 破音字（錄音文字）：(正規式, 字, alias) ----
ALIAS = [
 (r'數一數|數數|來數|一個一個數|數對|數看', '數', '署'),
 (r'量量|量一量|用積木量', '量', '良'),
 (r'睡覺|睡一覺', '覺', '叫'),
 (r'背包', '背', '杯'),
 (r'長得|長出|長大', '長', '漲'),
 (r'轉起來|轉一轉|轉動|在轉', '轉', '賺'),
 (r'還有|還是|還記得', '還', '孩'),
 (r'主角|角色', '角', '腳'),
 (r'倒下來', '倒', '島'),
 (r'ㄢ', 'ㄢ', '安'), (r'ㄣ', 'ㄣ', '恩'), (r'ㄤ', 'ㄤ', '昂'), (r'ㄥ', 'ㄥ', '亨'), (r'ㄦ', 'ㄦ', '兒'),
 (r'ㄧㄠ', 'ㄧㄠ', '腰'), (r'ㄨㄛ', 'ㄨㄛ', '窩'), (r'ㄩㄝ', 'ㄩㄝ', '約'),
]
ZRD = {'ㄅ':'玻','ㄆ':'坡','ㄇ':'摸','ㄈ':'佛','ㄉ':'得','ㄊ':'特','ㄋ':'訥','ㄌ':'勒','ㄍ':'哥','ㄎ':'科','ㄏ':'喝','ㄐ':'基','ㄑ':'欺','ㄒ':'希','ㄓ':'知','ㄔ':'吃','ㄕ':'詩','ㄖ':'日','ㄗ':'資','ㄘ':'疵','ㄙ':'思','ㄧ':'衣','ㄨ':'烏','ㄩ':'迂','ㄚ':'阿','ㄛ':'喔','ㄜ':'鵝','ㄝ':'耶','ㄞ':'哀','ㄟ':'欸','ㄠ':'熬','ㄡ':'歐'}
def rec_text(t):
    mark = {}; used = set()
    for pat, ch, al in ALIAS:
        for m in re.finditer(pat, t):
            k = m.group(0).find(ch)
            if k < 0: continue
            a = m.start() + k; L = len(ch)
            if any(x in used for x in range(a, a + L)): continue
            mark[a] = (L, al); used.update(range(a, a + L))
    for k, ch in enumerate(t):   # 其他單獨出現的注音符號：念它的名字
        if ch in ZRD and k not in used: mark[k] = (1, ZRD[ch]); used.add(k)
    out = []; i = 0
    while i < len(t):
        if i in mark:
            L, al = mark[i]; out.append(f'<sub alias="{al}">{t[i:i+L]}</sub>'); i += L
        else: out.append(t[i]); i += 1
    return ''.join(out)

rows = []  # (key 前綴, 文字, 來源, 檔案)
def add(prefix, text, srcname, f='S10_content'):
    text = str(text).replace('<br>', '').strip()
    if text: rows.append((prefix, text, srcname, f))
def add_sents(prefix, text, srcname, f='S10_content'):
    for s in sents(str(text).replace('<br>', '')): add(prefix, s, srcname, f)
def add_z(text, srcname, sent=False, f='S10_content'):
    add('z', text, srcname, f)
    if sent and len(sents(text)) > 1: add_sents('z', text, srcname + '/句', f)
    b = heroT(text)
    if b != text:
        add('z', b, srcname + '/王子版', f)
        if sent and len(sents(b)) > 1: add_sents('z', b, srcname + '/王子版句', f)
def orList(l): return f'是{l[0]}，還是{l[1]}？' if len(l) == 2 else f'是{l[0]}、{l[1]}，還是{l[2]}？'
def chunks(s): return [voCk(x) for x in re.sub(r'([，、])', '\\1\x01', s).split('\x01') if x.strip()]
def add_opts(labels, srcname, ans=None, f='S10_content'):
    from itertools import permutations
    seen = set(); a = ans if ans is not None else labels[0]; others = [x for x in labels if x != a]
    sets = [[a, w] for w in others] + [[a] + others]
    for st in sets:
        for p in permutations(st):
            for c in chunks(orList(list(p))):
                if c not in seen: seen.add(c); add('z', c, srcname + '/選項', f)
NAMES = '火花|嘟嘟|咕咕|木木|望望|扁扁|機長'
def talk(t, src_):
    for s in [x for x in re.split(f'(?=(?:{NAMES})說：)', t) if x]:
        if s.startswith('火花說：'): add_sents('dz', s[4:], src_ + '/火花')
        else:
            add('zd', s, src_ + '/接話')
            if len(sents(s)) > 1: [add('zd', x, src_ + '/接話句') for x in sents(s)]

# ---- 1. 各章 ----
for c in d.CH:
    D = d.S10D[c]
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
        P = d.S10SEG[c][ver]
        if P['hook'] and not P['hook'].startswith('火花說'): add('z', P['hook'], f'{c}.hook')
        for sg in P['segs']:
            for pg in sg['pages']:
                if '火花說' in pg: talk(pg, f'{c}.seg')
                else: add_z(pg, f'{c}.seg')
        if P['dep']: add_z(P['dep'], f'{c}.dep')
for t in ['得到小旅行家風衣了！', '得到世界地圖牆了！', '得到紀念品架了！', '得到奇異鳥了！', '得到世界朋友慶典服了！', '好棒！', '還有十顆寶石！']: add_z(t, '章末')
# ---- 2. 題庫 ----
for i, (tag, q, a, w, why) in enumerate(d.S10Q):
    add_z(q, f'Q{i}.題目'); add_z(why, f'Q{i}.說明')
    add_opts([a[1], w[0][1], w[1][1]], f'Q{i}', ans=a[1])
# ---- 3. 季完結、獎狀、注音字母小達人、接上一季 ----
F = d.S10FIN
for k in ['h', 'p', 'c1', 'c2', 'c3', 'next', 'arc', 'badge_no']: add_z(F[k], 'FIN.' + k)
for k, t in F['f']: add_z(t, 'FIN.f')
for t in F['badge']: add_z(t, 'FIN.badge')
add_sents('pz', F['pr'], 'FIN.pr'); add_sents('dz', F['dr'], 'FIN.dr')
Z = d.ZY60
for k in ['trophy', 'say_body', 'l1', 'l2', 'l3', 'table_say']: add_z(Z[k], 'ZY60.' + k)
add_z('下一站：第十季「星光世界之旅」！', '第五十五章接第十季')
add_z('謝謝你當了這麼棒的地球探險家！下一站：第十季「星光世界之旅」！', '第五十五章大結局最後一句')
add_z('這是第十季的冒險內容，請爸爸媽媽到家長專區看看喔！', 'App 還沒買')
add_z('你想看哪一張？', '獎狀選單')
# ---- 4. 名稱 ----
for n in d.S10FRIENDS: add_z(n, '朋友名字')
for k, zh, en in d.S10DEX: add_z(zh, '圖鑑'); add('e1', en + '.', '圖鑑英文')
for p in d.S10PT: add_z(p[1], '自由練習')
for n in ['世界角落', '空空的角落', '地圖牆和紀念品架', '世界地圖牆', '紀念品架', '奇異鳥', '小旅行家風衣', '世界朋友慶典服', '世界小使者徽章', '星光世界小使者', '注音字母小達人', '護照蓋章']: add_z(n, '名稱')
for t in ['房間多了世界地圖牆，快去佈置看看！', '房間多了紀念品架，快去佈置看看！', '房間多了地圖牆和紀念品架，快去佈置看看！', '來換換看世界角落吧！', '換上世界地圖牆了！', '換上紀念品架了！', '換上地圖牆和紀念品架了！']: add_z(t, '房間')
# ---- 5. 題型、大冒險、護照（T10） ----
for k, t in d.T10.items():
    f = 'PS30_pass' if k.startswith('PS30_') else 'S10_types'
    add_z(t, 'T10.' + k, f=f)
# 國名選項（國旗配對 look 模式：orList 切段）
for c, v in d.COUNTRY.items():
    for s in [f'是{v["n"]}', v['n'], f'還是{v["n"]}？']: add('z', s, '國名選項', 'S10_types')
for n in ['亞洲', '歐洲', '美洲', '非洲', '大洋洲']: add('z', n, '洲名', 'PS30_pass')
# 拼音念法、單字（錄一聲／原調的單字）
for w in d.WORDS10: add('z', w, '單字', 'S10_types')
# 寫字（m99x 的整句：還記得怎麼寫ㄢ嗎？ 你會寫ㄢ了！）
for c in ['ㄢ', 'ㄣ', 'ㄤ', 'ㄥ', 'ㄦ', 'ㄧㄠ', 'ㄨㄛ', 'ㄩㄝ', 't', 'u', 'v', 'w', 'x', 'y', 'z']:
    # 結合韻（第 2 輪改兩格）：題目念的是正在寫的那一個符號（ㄧ、ㄠ…原本就有整句錄音），只要「你會寫ㄧㄠ了！」
    if len(c) == 1: add('z', f'還記得怎麼寫{c}嗎？', '寫字', 'S10_types')
    add('z', f'你會寫{c}了！', '寫字', 'S10_types')
# pin9 加的字（n30a2：山、飯、人、門、湯、糖、風、城）
for t in ['山，高山的山！', '飯，吃飯的飯！', '人，大人的人！', '門，大門的門！', '湯，喝湯的湯！', '糖，糖果的糖！', '風，吹風的風！', '城，城堡的城！']: add('z', t, 'pin9 新字', 'S10_types')

# ---- 6. 注音名牌（n30c）：名稱 ----
for nm in ['床', '檯燈', '窗戶', '球', '時鐘', '書架', '盆栽', '地毯', '玩具', '牆壁', '畫', '衣櫃', '書桌']: add('z', nm, '注音名牌', 'ZN30_name')
# 第 2 輪：收藏櫃看大圖時念的詞（n30c 的 MORE 詞表；小超市名牌板不念）
_zn = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mods', 'n30c_zyname.js'), encoding='utf-8').read()
for x in re.search(r"const MORE='([^']*)'", _zn).group(1).split('|'):
    if ':' in x: add('z', x.split(':')[0], '注音名牌（收藏櫃）', 'ZN30_name')

# ---- 7. 舊遊戲新東西（n30d）：挖化石的完整恐龍蛋 ----
for t in ['咦？土裡還有一顆完整的恐龍蛋！', '點一點蛋殼，把蛋拼回去！', '蛋在晃耶！', '蛋裂開一點點……', '又睡著了，還不會孵出來喔！', '恐龍蛋放進收藏櫃了！']: add('z', t, '挖化石恐龍蛋', 'OG30_old')
# 第 2 輪：星光舞台點歌（按歌名卡會念歌名）
for t in ['星光小步舞曲', '跳跳糖', '月光搖籃曲']: add('z', t, '星光舞台點歌', 'OG30_old')
# 第 2 輪：腳踏車小路新事件（mods/m8sfz_a30bike.js 的 LN；字要一模一樣）
_bk = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mods', 'm8sfz_a30bike.js'), encoding='utf-8').read()
for t in ['小鴨要過馬路了，停下來等一等。', '小鴨都過去了！可以走了，就點一下。', '球滾到路邊了！不要自己去撿，按鈴請大人幫忙。', '按一下鈴，請大人來幫忙。', '謝謝你按鈴叫我！球我來撿。', '球撿好了！可以走了，就點一下。']:
    assert f"'{t}'" in _bk, t
    add('z', t, '腳踏車小路新事件', 'OG30_old')

# ---- 去重、比對語音索引、寫檔 ----
seen = {}; allrows = []
for pre, text, srcn, f in rows:
    key = f"{'z' if pre == 'zd' else pre}|{text}"
    if key in seen: continue
    seen[key] = srcn
    have = key in idx or (pre in ('z', 'zd') and f'z|{voCk(text)}' in idx)
    allrows.append((pre, text, srcn, f, have))
new = [r for r in allrows if not r[4]]
files = {}
cnt = {}
keys = []
SS = {}
def nid(f):
    cnt[f] = cnt.get(f, 0) + 1
    if f == 'S10_content': return f'S10_{cnt[f]:04d}'
    if f == 'S10_types': return f'S10_T{cnt[f]:04d}'
    if f == 'ZN30_name': return f'ZN30_{cnt[f]:03d}'
    if f == 'OG30_old': return f'OG30_{cnt[f]:03d}'
    return f'PS30_{cnt[f]:04d}'
for pre, text, srcn, f, _ in new:
    i = nid(f); body = text if pre == 'e1' else rec_text(text)
    plain = re.sub(r'<sub alias="[^"]*">([^<]*)</sub>', r'\1', body)
    if body != plain: SS.setdefault('PS30' if f == 'PS30_pass' else 'S10', {})[i] = body
    files.setdefault(f, []).append(f'{i}\t{plain}')
    keys.append(f"{i}\t{'z' if pre == 'zd' else pre}|{text}\t{VOICE[pre]}\t{srcn}")
for f, L in files.items():
    open(os.path.join(LD, f + '.tsv'), 'w', encoding='utf-8', newline='\n').write('\n'.join(L) + '\n')
json.dump(SS.get('S10', {}), open(os.path.join(LD, 'S10_ssml.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(SS.get('PS30', {}), open(os.path.join(LD, 'PS30_ssml.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open(os.path.join(LD, 'S10_keys.tsv'), 'w', encoding='utf-8', newline='\n').write('\n'.join(keys) + '\n')
# 你好：key 本身就是錄音 key（主對話用各國語音錄）
hw = []
for c, v in d.COUNTRY.items():
    if v['hw'].startswith('hw|'): hw.append(f"S10_hw_{c}\t{v['hw']}")
    if v.get('hw2'): hw.append(f"S10_hw_{c}2\t{v['hw2']}")
open(os.path.join(LD, 'S10_hello.tsv'), 'w', encoding='utf-8', newline='\n').write('\n'.join(hw) + '\n')
print('要念的句子（去重）', len(allrows), '已經錄過', len(allrows) - len(new), '新錄', len(new))
print({f: len(L) for f, L in files.items()}, '你好', len(hw), '破音字', {k: len(v) for k, v in SS.items()})
