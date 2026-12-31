import sys,json
from PIL import Image
k,a,b=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]);m=json.load(open(f'vid/{k}/times.json'));T=[(t-m['t'][0])/m['slow'] for t in m['t']];n=len(T);print(k,n,round(T[-1],2))
s=Image.new('RGB',(12*214,464))
for i in range(12):
    t=a+(b-a)*i/11;j=max(q for q in range(n) if T[q]<=t+1e-6);s.paste(Image.open(f'vid/{k}/f_{j:05d}.jpg').resize((212,460)),(i*214,0))
s.save(f'/tmp/cz/_v_{k}.png')
