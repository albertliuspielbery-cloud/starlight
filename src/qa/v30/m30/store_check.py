# 商店文字檢查（M30，2026-12-08 星光工作室 Starlight Studio）：長度、注音字元、價格／免費、家人名字
import os,re,sys
D=os.environ.get('META','/home/claude/w/repo/appstore/metadata')  # 商店文字資料夾（含 zh-Hant、en-US…）
LIM={'name.txt':30,'subtitle.txt':30,'promotional_text.txt':170,'description.txt':4000,'release_notes.txt':4000}
ZY=re.compile('[ㄅ-ㄯㆠ-ㆿˇˊˋ˙]')
BAD=re.compile(r'免費|free|NT\$|\$|價格|price|蜜寶|Albert|劉|星光少女|星光樂團|星光樂園',re.I)
ok=True
for loc in sorted(os.listdir(D)):
  p=os.path.join(D,loc)
  if not os.path.isdir(p) or not re.match(r'^(zh|en)',loc):continue
  for f in sorted(os.listdir(p)):
    if not f.endswith('.txt') or 'url' in f:continue
    t=open(os.path.join(p,f),encoding='utf-8').read().rstrip('\n')
    n=len(t);msg=[]
    if f in LIM and n>LIM[f]:msg.append(f'太長 {n}>{LIM[f]}')
    if f=='keywords.txt':
      b=len(t.encode('utf-8'));msg.append(f'{b} bytes')
      if b>100:msg.append('關鍵字超過100位元組')
      if ' ,' in t or ', ' in t:msg.append('逗號旁有空白')
    if ZY.search(t):msg.append('有注音字元:'+''.join(sorted(set(ZY.findall(t)))))
    m=BAD.findall(t)
    if m:msg.append('禁用字:'+','.join(set(m)))
    bad=[x for x in msg if not x.endswith('bytes')]
    ok&=not bad
    print(f'{loc}/{f}: {n} 字 '+' '.join(msg))
print('OK' if ok else '有問題')
