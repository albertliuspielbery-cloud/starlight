import sys,re
t=open('/home/claude/w/s7_m30/out/app/app/www/index.html',encoding='utf-8').read()
pat=sys.argv[1];n=int(sys.argv[2]) if len(sys.argv)>2 else 60;mx=int(sys.argv[3]) if len(sys.argv)>3 else 8
seen=set();c=0
for m in re.finditer(pat,t):
  s=t[max(0,m.start()-n):m.end()+n].replace('\n',' ')
  if s in seen:continue
  seen.add(s);print('…'+s+'…');c+=1
  if c>=mx:break
print('total',len(re.findall(pat,t)))
