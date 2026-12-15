#!/bin/bash
# 2.7 VIS27：src/home27.js（圖）＋ src/hook27.js（接進遊戲）合成 mods/n27e_home.js，再從台詞表產生 lines/H27.tsv；n27c_art.js 用 src/assemble27.py 組（2026-12-04 星光工作室）
cd /home/claude/w/s7_vis27 && cat qa/v27/vis27/src/home27.js qa/v27/vis27/src/hook27.js > mods/n27e_home.js && node -e "new Function(require('fs').readFileSync('mods/n27e_home.js','utf8'))" && echo mod ok && python3 - <<'PY'
import re,json
s=open('mods/n27e_home.js',encoding='utf-8').read()
blk=s[s.index('/*H27LINES*/'):s.index('/*H27END*/')]
rows=re.findall(r'"(\w+)":"([^"]+)"',blk)
open('lines/H27.tsv','w',encoding='utf-8').write(''.join(f'H27_{k}\t{v}\n' for k,v in rows))
open('lines/H27_ssml.json','w',encoding='utf-8').write(json.dumps({},ensure_ascii=False,indent=1))
print('H27',len(rows),'句')
PY
python3 qa/v27/vis27/src/assemble27.py mods
