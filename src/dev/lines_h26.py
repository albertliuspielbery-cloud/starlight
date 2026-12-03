# 從 mods/n26e_home.js 的台詞表（/*H26LINES*/ … /*H26END*/）產生 lines/H26.tsv（2026-12-03 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
import re,json,pathlib
H=pathlib.Path(__file__).resolve().parent.parent
s=open(H/'mods/n26e_home.js',encoding='utf-8').read()
blk=s[s.index('/*H26LINES*/'):s.index('/*H26END*/')]
rows=re.findall(r'"(\w+)":"([^"]+)"',blk)
open(H/'lines/H26.tsv','w',encoding='utf-8').write(''.join(f'H26_{k}\t{v}\n' for k,v in rows))
open(H/'lines/H26_ssml.json','w',encoding='utf-8').write(json.dumps({},ensure_ascii=False,indent=1))  # 破音字：沒有
print(len(rows),'句')
