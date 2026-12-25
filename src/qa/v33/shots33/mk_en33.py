# en-US → en-GB／en-AU／en-CA（拼字在地化）。M30 2026-12-08 星光工作室 Starlight Studio
import os,shutil,re
D=os.environ.get('META','/home/claude/w/repo/appstore/metadata')  # 商店文字資料夾（含 zh-Hant、en-US…）
src=D+'/en-US'
# R30（交叉審查 2026-12-08）：副標題改成 Bopomofo & Traditional Chinese（不用改）；加 favourites；Early math；加拿大引號標點照美式
COMMON=[('coloring','colouring'),('Coloring','Colouring'),('traveler','traveller'),('Choose what to practice','Choose what to practise'),('Old favorites','Old favourites'),('customize','customise'),('Kids practice','Kids practise'),('and practice everyday habits','and practise everyday habits')]
GBAU=COMMON+[('Mom or Dad','Mum or Dad'),('Early math','Early maths'),('early math,','early maths,'),('ABC & Math,','ABC, Maths,'),('(a quick math question)','(a quick maths question)'),('tap "Restore Purchases."','tap "Restore Purchases".')]
KW={'en-GB':'mandarin,taiwan,chinese school,stroke order,preschool,reception,handwriting,kids,maths,abc,learn',
    'en-AU':'mandarin,taiwan,chinese school,stroke order,preschool,kindergarten,handwriting,kids,maths,abc,learn',
    'en-CA':'mandarin,taiwan,chinese school,stroke order,preschool,kindergarten,handwriting,kids,math,abc,learn'}
for loc,rep in (('en-GB',GBAU),('en-AU',GBAU),('en-CA',COMMON)):
  os.makedirs(D+'/'+loc,exist_ok=True)
  for f in os.listdir(src):
    t=open(src+'/'+f,encoding='utf-8').read()
    for a,b in rep:t=t.replace(a,b)
    if f=='keywords.txt':t=KW[loc]
    open(D+'/'+loc+'/'+f,'w',encoding='utf-8').write(t)
  print(loc,'ok')
