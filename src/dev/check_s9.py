# -*- coding: utf-8 -*-
# 第九季內容自我檢查（2026-11-28 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 題型代碼合法、每關有動手題、相鄰關不同動手題、寫字三階段、學過才複習、拼讀沒有不存在的拼法、
# 題庫不重複舊題（主程式 out/app/app/www/index.html 裡全部的問句，含第七、八季）、台詞都有 id（lines/s9_content_keys.tsv）、
# 沒有禁用字、獎品 id 不重複、故事屋頁數、遊樂園禮物 15 樣（第 3、6、9 關）。
# 用法：python3 dev/check_s9.py（結果也寫到 qa/v24/s9data/check_s9.txt）
import json, os, re, sys, difflib, glob
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
import s9_data as d
ROOT = os.path.dirname(H)
MAIN = os.path.join(ROOT, 'out/app/app/www/index.html')
BASE = os.path.join(ROOT, 'base/index.html')
OUTD = os.path.join(ROOT, 'qa/v24/s9data'); os.makedirs(OUTD, exist_ok=True)

out = []; bad = 0
def warn(*a):
    global bad; bad += 1; out.append('⚠ ' + ' '.join(str(x) for x in a))
def note(*a): out.append('・' + ' '.join(str(x) for x in a))
core = lambda t: re.sub(r'[，。！？、「」：；～…\s]', '', t)

# ---------- 1. 舊題庫：主程式裡全部的問句（先去掉第九季自己的 m8ta 那一段） ----------
src = open(MAIN if os.path.exists(MAIN) else BASE, encoding='utf-8').read()
# 第九季自己的檔（m8t*：A9、ART9、T9、W9 的）都拿掉，只跟舊的比
parts = re.split(r'(\n/\* ---- [^ ]+ ---- \*/\n)', src)
src_old = parts[0]; skip = False
for k in range(1, len(parts), 2):
    skip = bool(re.match(r'\n/\* ---- m8t', parts[k]))
    if not skip: src_old += parts[k] + parts[k + 1]
strs = set()
for t in re.findall(r'"((?:[^"\\\n]|\\.){3,200})"|\'((?:[^\'\\\n]|\\.){3,200})\'|`([^`\n]{3,200})`', src_old):
    x = next(a for a in t if a)
    if re.search(r'[一-鿿]', x): strs.add(x)
oldQ = sorted(set(x for x in strs if x.endswith('？')))
note('主程式', os.path.basename(MAIN if os.path.exists(MAIN) else BASE), '舊題', len(oldQ), '句')
for i, (tag, q, a, w, why) in enumerate(d.S9Q):
    cq = core(q)
    for o in oldQ:
        co = core(o)
        if not co: continue
        r = difflib.SequenceMatcher(None, cq, co).ratio()
        if cq == co: warn('同題', i, q, '｜舊：', o)
        elif r >= 0.72: warn(f'太像舊題（{r:.2f}）', i, q, '｜舊：', o)
        elif r >= 0.62: note(f'有點像（{r:.2f}）', i, q, '｜舊：', o)
    labs = [a[1]] + [x[1] for x in w]
    if len(set(labs)) != 3: warn('選項重複', i, labs)
    if len(set([a[0]] + [x[0] for x in w])) != 3: note('圖示重複', i, q)
    if len(w) != 2: warn('錯的選項不是 2 個', i)
    if len(d.sents(why)) != 1: warn('說明不只一句', i, why)
    if not why.endswith(('。', '！')): warn('說明結尾', i, why)
    if not q.endswith('？'): warn('題目結尾', i, q)
    for l in labs:
        if re.search(r'[。！？]', l) and not re.search(r'「.*[！？]」', l): warn('選項有句號', i, l)
qs = [q[1] for q in d.S9Q]
for q in set(qs):
    if qs.count(q) > 1: warn('第九季內重複', q)
# 圖示：遊戲已經畫好的 emoji（ICONART）以外的，列出來給 ART9
drawn = set(re.findall(r"'([^'\sa-zA-Z0-9]{1,4})'", ''))
icons = sorted(set(x for q in d.S9Q for x in [q[2][0], q[3][0][0], q[3][1][0]]))
note('題庫用到的圖示', ' '.join(icons))

# ---------- 2. 禁用詞 ----------
BAN = ['星光少女', '星光樂團', '星光樂園', '主角', '角色', 'Albert', '價格', '購買', '死', '血', '受傷', '流血', '壞人',
       '國旗', '7-11', '分鐘後', '倒數', '中暑']
def texts():
    for c in d.CH:
        D = d.S9D[c]
        for k in ['name', 'firstSay', 'endText', 'story_p', 'story_b', 'letter_p', 'letter_b', 'theater', 'gift']:
            if D.get(k): yield f'{c}.{k}', D[k]
        for i, t in enumerate(D['story']): yield f'{c}.story{i}', t
        for i, L in enumerate(D['levels']): yield f'{c}.L{i+1}', L[0] + '｜' + L[2] + '｜' + L[5]
    for i, q in enumerate(d.S9Q): yield f'Q{i}', '｜'.join([q[1], q[2][1], q[3][0][1], q[3][1][1], q[4]])
    for k, v in d.S9FIN.items():
        yield 'FIN.' + k, v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)
    for b in d.S9BOOKS:
        yield b['id'] + '.t', b['t']
        for i, p in enumerate(b['p']): yield f"{b['id']}.{i}", p[2]
        for q in b['q']: yield b['id'] + '.q', q[0] + '｜' + '｜'.join(q[1])
    for p in d.S9PT: yield 'PT.' + p[0], p[1]
    for x in d.G24: yield 'G24.' + x[0], x[4]
for k, t in texts():
    for b in BAN:
        if b in t: warn('禁用詞', b, k, t[:60])
    if re.search(r'\d+點\d+分|幾點幾分', t): warn('出現幾點幾分', k, t)
    if re.search(r'\d', t) and not re.search(r'\.L\d+$', k): note('文字裡有阿拉伯數字（要念的請寫國字）', k, t[:50])

# ---------- 3. 關卡：題型、題數、動手題、相鄰不同、寫字、學過才複習、拼讀 ----------
HANDS = set(d.HANDS)
KN = re.compile(r'^(quiz:(圓圓地球|七大洲|高山河流|四個地方|火山四季)|write:[ㄞㄟㄠㄡlmnopqrs]:[123]|R:[^:]+:3|'
                r'spin9:(tw_day|tw_night|other|tw)|find9:(tw|pa|an|as)|home9:[abc]|month9:(order|season|cal|bday)|'
                r'tall9:(mtn|river|blk)|temp9:[abc]|chart9:(grid|zoo|zoo2)|land9:(tw|lake|desert|grass|rain|ice|sea|snow)|'
                r'pin9:[ㄅ-ㄩˊˇˋ˙|]+|clock9:(\d{1,2}:(00|30)|day)|low8:[a-z|]+|case8:[A-Z|]+|tone8:ㄇㄚ|quest9:5[1-5])$')
REW = ['pick', 'box', 'chest', 'petgift', 'pick', 'rain', 'box', 'chest', 'petgift', 'chapter']
learned = set('ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩ' + 'ㄚㄛㄜㄝ' + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' + 'abcdefghijk')
# 拼讀：合法的注音音節（只收這一季會出的、加上第八季的；聲母＋韻母、聲調）
VALID = {'ㄅㄞˊ': '白', 'ㄇㄞˇ': '買', 'ㄏㄞˇ': '海', 'ㄅㄟˇ': '北', 'ㄈㄟ': '飛', 'ㄏㄟ': '黑', 'ㄍㄠ': '高', 'ㄉㄠˇ': '島', 'ㄇㄠ': '貓',
         'ㄏㄡˊ': '猴', 'ㄍㄡˇ': '狗', 'ㄓㄡ': '洲'}
cnt = {}
for c in d.CH:
    D = d.S9D[c]; now = learned | set(D['learn'])
    if [L[4] for L in D['levels']] != REW: warn('獎勵順序跟第八季不同', c)
    prevH = set()
    for i, L in enumerate(D['levels']):
        qs = L[3]
        for k in qs:
            if not KN.match(k): warn('題型寫法', c, i + 1, k)
            t = k.split(':')[0]; cnt[t] = cnt.get(t, 0) + 1
        h = set(k.split(':')[0] for k in qs if k.split(':')[0] in HANDS)
        if i < 9:
            if len(qs) != 3: warn('題數', c, i + 1, len(qs))
            if not h: warn('沒有動手題', c, i + 1, qs)
            if not any(k.startswith('quiz:') for k in qs): warn('沒有三選一', c, i + 1)
            if qs[0] != 'quiz:' + D['tag']: warn('三選一的 tag 不是這一章的', c, i + 1, qs[0])
        else:
            if qs != [f'quest9:{c}']: warn('第 10 關只放 quest9', c, qs)
        if h & prevH: warn('相鄰兩關同一種動手題', c, i, i + 1, h & prevH)
        prevH = h
        for k in qs:
            p = k.split(':')
            if p[0] == 'R':
                for ch in p[1].split('|'):
                    if ch and ch not in now: warn('還沒學就複習', c, i + 1, k, ch)
            if p[0] == 'pin9':
                for sy in p[1].split('|'):
                    if sy not in VALID: warn('拼讀不在這一季的字表（白買海北飛黑高島貓猴狗洲）', c, i + 1, sy)
                    ini, fin = sy[0], sy[1:].strip('ˊˇˋ˙')
                    if ini in 'ㄐㄑㄒ' and fin[:1] not in ('ㄧ', 'ㄩ'): warn('不存在的拼法', sy)
                    if ini in 'ㄓㄔㄕㄖㄗㄘㄙㄍㄎㄏ' and fin[:1] in ('ㄧ', 'ㄩ'): warn('不存在的拼法', sy)
                    if ini in 'ㄅㄆㄇㄈㄉㄊ' and fin[:1] == 'ㄩ': warn('不存在的拼法', sy)
                    if sy in ('ㄈㄞ', 'ㄈㄠ', 'ㄉㄟ', 'ㄍㄟ'): pass
                    if ini not in now or any(x not in now for x in fin): warn('拼讀用到還沒學的符號', c, sy)
            if p[0] in ('low8', 'case8'):
                for ch in p[1].split('|'):
                    if ch.lower() not in now: warn('還沒學的小寫', c, i + 1, k, ch)
            if p[0] == 'clock9' and p[1] != 'day' and p[2] not in ('00', '30'): warn('一般級時鐘只整點半點（困難級的幾點幾分 T9 自己出）', k)
    for ch in D['learn']:
        st = sorted(int(k.split(':')[2]) for L in D['levels'] for k in L[3] if k.startswith('write:' + ch + ':'))
        if st != [1, 2, 3]: warn('寫字階段', c, ch, st)
    learned = now
note('題型次數', json.dumps(cnt, ensure_ascii=False))

# ---------- 4. id 不重複：獎品、自由練習、遊樂園禮物 ----------
ids = []
for c in d.CH:
    P = d.S9D[c]['prize']
    for k in ('pet', 'dress', 'boy'):
        if P.get(k): ids.append(P[k][0])
    for x in P.get('items', []): ids.append(x[1])
    if P.get('room'): ids.append(P['room'][1])
for x in set(ids):
    if ids.count(x) > 1: warn('獎品 id 重複', x)
    if re.search(r"['\"]%s['\"]" % re.escape(x), src_old): warn('獎品 id 跟舊的一樣', x)
pt = [p[0] for p in d.S9PT]
for x in pt:
    if pt.count(x) > 1: warn('自由練習 id 重複', x)
    if re.search(r"\['%s'," % re.escape(x), src_old): warn('自由練習 id 跟舊的一樣', x)
g = [x[0] for x in d.G24]
if len(g) != 15 or len(set(g)) != 15: warn('遊樂園禮物不是 15 樣不重複', len(g))
for x in d.G24:
    if x[2] not in (3, 6, 9): warn('遊樂園禮物不在第 3、6、9 關', x)
    if re.search(r"id:'%s'" % re.escape(x[0]), src_old): warn('遊樂園禮物 id 跟舊的一樣', x[0])
for c in d.CH:
    if sorted(x[2] for x in d.G24 if x[1] == c) != [3, 6, 9]: warn('遊樂園禮物每章 3 樣', c)
for t in set(d.TAG.values()):
    if re.search(r"(?<![一-鿿])'%s':'#" % re.escape(t), src_old): warn('題庫 tag 跟舊的一樣', t)

# ---------- 5. 台詞：每一句都有 id（lines_s9.py 產生的 keys 檔） ----------
KEYS = os.path.join(ROOT, 'lines/s9_content_keys.tsv')
if os.path.exists(KEYS):
    L = [l.rstrip('\n').split('\t') for l in open(KEYS, encoding='utf-8') if l.strip()]
    ids_ = [x[0] for x in L]
    for x in set(ids_):
        if ids_.count(x) > 1: warn('台詞 id 重複', x)
    for x in ids_:
        if not re.match(r'^S9B?_', x): warn('台詞 id 前綴', x)
    for x in L:
        if len(x) != 4: warn('keys 不是四欄', x[:2])
    note('台詞 keys', len(L), '句')
    ALL = os.path.join(OUTD, 'lines_all.tsv')
    if os.path.exists(ALL):
        rows = [l.rstrip('\n').split('\t') for l in open(ALL, encoding='utf-8').read().splitlines()[1:] if l.strip()]
        have = set(x[1] for x in L)
        miss = [r[0] for r in rows if r[1] == '新' and r[0] not in have]
        if miss: warn('新句子沒有 id', len(miss), miss[:5])
        else: note('全部要念的句子', len(rows), '句，新的都有 id')
    # 其他代理的台詞前綴不能撞到
    for f in glob.glob(os.path.join(ROOT, 'lines', '*.tsv')):
        if os.path.basename(f).startswith('s9_'): continue
        for l in open(f, encoding='utf-8'):
            if re.match(r'^S9B?_\d', l): warn('別的台詞檔用了 S9_ 前綴', os.path.basename(f), l[:20])
else:
    warn('還沒有 lines/s9_content_keys.tsv（先跑 dev/lines_s9.py）')

# ---------- 6. 故事屋 ----------
for b in d.S9BOOKS:
    if not 8 <= len(b['p']) <= 10: warn('故事屋頁數', b['id'], len(b['p']))
    for q in b['q']:
        if len(set(q[1])) != 3: warn('故事屋選項重複', q)
    if re.search(r"id:'%s'" % re.escape(b['id']), src_old): warn('故事屋 id 跟舊的一樣', b['id'])

open(os.path.join(OUTD, 'check_s9.txt'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('\n'.join(out))
print('問題', bad, '（⚠ 要改；・ 看一下）')
