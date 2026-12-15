# 組 mods/n25c_art.js：art25.js（純美術）＋ panda_reg.js（ICONART 登記）—— 2026-12-03 星光工作室 Starlight Studio
import pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[3]
s=(H/'art25.js').read_text(encoding='utf-8')+'\n'+(H/'panda_reg.js').read_text(encoding='utf-8')
(R/'mods/n25c_art.js').write_text(s,encoding='utf-8');print('ok',R/'mods/n25c_art.js',len(s))
