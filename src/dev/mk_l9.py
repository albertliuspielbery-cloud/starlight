# 組出 mods/m8te_learn9.js（dev/l9src/*.js 依檔名順序接起來，/*GEO9*/ 換成 dev/geo9.json＋洋的格子）
# 2026-11-28 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　用法：python3 dev/mk_l9.py
import glob,json,os
H='/home/claude/w/s7_s9types/'
g=json.load(open(H+'dev/geo9.json'));G=json.load(open(H+'qa/globe/geo.json'))
g['ocean']=G['ocean']
s=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(H+'dev/l9src/*.js')))
assert s.count('/*GEO9*/null')==1
s=s.replace('/*GEO9*/null','/*GEO9*/'+json.dumps(g,separators=(',',':'),ensure_ascii=False))
open(H+'mods/m8te_learn9.js','w',encoding='utf-8').write(s)
print('m8te_learn9.js',len(s))
