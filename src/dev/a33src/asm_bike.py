# 組合 mods/n33a1_bike.js（A32 兜風）
import subprocess,os
R='/home/claude/w/s7_a31/dev/a33src/'
rd=lambda f:open(R+f,encoding='utf-8').read().rstrip()+'\n' if os.path.exists(R+f) else ''
out=rd('bike0.js')+rd('bike1.js')+rd('bike2.js')+rd('bike3.js')+rd('bike4.js')+rd('bike5.js')+"}catch(e){console.log('n33a1_bike',e)}}).toString()+')()')})();\n"
open('/home/claude/w/s7_a31/mods/n33a1_bike.js','w',encoding='utf-8').write(out);open('/tmp/a33/chk.js','w').write(out)
print(len(out),subprocess.run(['node','--check','/tmp/a33/chk.js'],capture_output=True,text=True).stderr[:700] or 'syntax ok')
