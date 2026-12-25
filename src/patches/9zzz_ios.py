# iOS 16.4 以前的 Safari 看不懂正規式的「往回看」(?<=…)，整段程式會不能跑 —— 2026-12-25 星光工作室 Starlight Studio
#  split(/(?<=[X])/)（在標點後面切開）改成先在標點後面放一個看不見的記號再切，結果完全一樣。
import re as _re
_n=len(_re.findall(r"\.split\(/\(\?<=(\[[^\]/]+\])\)/\)",s))
s=_re.sub(r"\.split\(/\(\?<=(\[[^\]/]+\])\)/\)",lambda m:".replace(/("+m.group(1)+")(?=[^])/g,'$1\\u0001').split('\\u0001')",s)
assert _n>=3,('patch9zzz_ios 沒換到',_n)
