# 從 mods 裡的台詞表產生 lines/*.tsv 和 _ssml.json（D32，2026-12-22 星光工作室）
import re,json,pathlib
H=pathlib.Path(__file__).resolve().parents[3]
def table(mod,a,b):
    s=open(H/'mods'/mod,encoding='utf-8').read();t=s[s.index(a):s.index(b)]
    return re.findall(r"^(\w+):'([^']*)',?$",t,flags=re.M)
SUB=lambda alias,ch:f'<sub alias="{alias}">{ch}</sub>'
def ssml(k,t):
    o=t
    o=o.replace('轉轉地球',SUB('賺','轉')+SUB('賺','轉')+'地球')
    o=o.replace('倒乾淨',SUB('到','倒')+'乾淨')
    o=o.replace('還不夠',SUB('孩','還')+'不夠')
    o=o.replace('種出來',SUB('眾','種')+'出來')
    o=o.replace('睡覺','睡'+SUB('叫','覺'))
    o=o.replace('長高',SUB('掌','長')+'高')
    return o if o!=t else None
for mod,a,b,name in [('n32j_globe.js','/*GL32LINES*/','/*GL32END*/','GL32_globe'),('n32j1_post.js','/*PM32LINES*/','/*PM32END*/','PM32_post'),('n32j2_recycle.js','/*RC32LINES*/','/*RC32END*/','RC32_recycle'),('n32j4_move.js','/*HM32LINES*/','/*HM32END*/','HM32_home'),('n32j5_photo.js','/*CAM32LINES*/','/*CAM32END*/','CAM32_photo')]:
    rows=table(mod,a,b);open(H/'lines'/f'{name}.tsv','w',encoding='utf-8').write(''.join(f'{k}\t{t}\n' for k,t in rows))
    ss={k:v for k,t in rows if (v:=ssml(k,t))}
    if ss:open(H/'lines'/f'{name}_ssml.json','w',encoding='utf-8').write(json.dumps(ss,ensure_ascii=False,indent=0)+'\n')
    print(name,len(rows),'句','ssml',len(ss))
