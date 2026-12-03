# 從 mods/n25e_home.js 的台詞表（/*H25LINES*/ … /*H25END*/）產生 lines/H25.tsv（2026-12-03 星光工作室 Starlight Studio）
import re,json,pathlib
H=pathlib.Path(__file__).resolve().parent.parent
s=open(H/'mods/n25e_home.js',encoding='utf-8').read()
blk=s[s.index('/*H25LINES*/'):s.index('/*H25END*/')]
SKIP={'sh_name'}  # 分類標籤，不念
rows=[(k,v) for k,v in re.findall(r'"(\w+)":"([^"]+)"',blk) if k not in SKIP]
open(H/'lines/H25.tsv','w',encoding='utf-8').write(''.join(f'H25_{k}\t{v}\n' for k,v in rows))
ss={} # 破音字：目前沒有
open(H/'lines/H25_ssml.json','w',encoding='utf-8').write(json.dumps(ss,ensure_ascii=False,indent=1))
print(len(rows),'句')
