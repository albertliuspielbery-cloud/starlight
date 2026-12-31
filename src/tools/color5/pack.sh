# 組成 hero/color5.js（有 fix.json 就放進去）
python3 - <<'P'
import glob,json,os
w=open('/tmp/cz/col/98wire.js',encoding='utf-8').read()
if os.path.exists('/tmp/cz/col/fix.json') and not os.environ.get('NOFIX'):
    F=json.load(open('/tmp/cz/col/fix.json'));a=w.index('/*FIXMAP*/');b=w.index('/*FIXEND*/')
    w=w[:a]+'/*FIXMAP*/const FX5='+json.dumps(F['FX'],separators=(',',':'))+',MK5='+json.dumps(F['MK'],separators=(',',':'))+';'+w[b:]
s=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('/tmp/cz/col/0*.js')))+w+open('/tmp/cz/col/99tail.js',encoding='utf-8').read()
open('/home/claude/w/s7/hero/color5.js','w',encoding='utf-8').write(s);print(len(s)//1024,'KB')
P
node --check /home/claude/w/s7/hero/color5.js && cd /home/claude/w/s7 && timeout 580 python3 build.py | tail -1
