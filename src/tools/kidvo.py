# 用法：python3 tools/kidvo.py NN　—— rec/rNN/kid.json 裡的句子（米亞、里歐、露比自己說的話）整段往上移一點，聽起來像小朋友。原檔留在 rec/rNN/voice_raw。
import json,sys,os,shutil,subprocess
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));d=f'{H}/rec/r{sys.argv[1]}'
K=json.load(open(d+'/kid.json'));os.makedirs(d+'/voice_raw',exist_ok=True);n=0
for i,r in K.items():
  v=f'{d}/voice/{i}.mp3';raw=f'{d}/voice_raw/{i}.mp3'
  if not os.path.exists(raw):shutil.copy(v,raw)
  if r==1:continue
  subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',f'aresample=24000,asetrate={int(24000*r)},aresample=24000,atempo={1/r:.5f}','-ar','24000','-ac','1','-b:a','48k',v],check=True);n+=1
print('調過',n,'句')
