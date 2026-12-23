import glob
S='/home/claude/w/s7_c32/qa/v321/c32/src/'
r=lambda f:open(S+f).read()
o=r('head.js')+r('kit.js')+'/* ---------- 8. 每一張場景自己的東西 ---------- */\nconst D={};\n'+''.join(r(f.split('/')[-1]) for f in sorted(glob.glob(S+'s[0-9]*.js')))+r('tail.js')
open('/home/claude/w/s7_c32/mods/n33c_scene.js','w').write(o);print(len(o))
