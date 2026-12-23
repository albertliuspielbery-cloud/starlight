# 檢查試聽檔：爆音（超過上限、突然跳一下）、音量忽大忽小；再合成 wav → mp3
import json,numpy as np,subprocess,wave,pathlib
H=pathlib.Path(__file__).resolve().parent;M=json.load(open('/tmp/bdwav2/meta.json'));SR=44100
def A(f):
    f2=np.maximum(f,1)**2
    return (12194**2*f2**2)/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2))*1.2589
def db(x):return 20*np.log10(x+1e-9)
parts=[]
for i,m in enumerate(M):
    d=np.fromfile(f'/tmp/bdwav2/{i}.f32',dtype='<f4')
    X=np.fft.rfft(d);f=np.fft.rfftfreq(len(d),1/SR);y=np.fft.irfft(X*A(f),len(d))
    w=int(.4*SR);h=int(.1*SR);st=np.array([db(np.sqrt((y[k:k+w]**2).mean())) for k in range(0,len(y)-w,h)])
    s=m['seg'];seg=[db(np.sqrt((y[int(s[j]*SR):int(s[j+1]*SR)]**2).mean())) for j in range(3)]
    ins=[st[int(s[j]*10)+2:int(s[j+1]*10)-4] for j in range(3)]
    j1=np.abs(np.diff(d)).max();hf=np.abs(np.diff(d,2));
    print(m['md'],'長度 %.1f 秒'%(len(d)/SR),'最大音量 %.2f'%abs(d).max(),'碰到上限的點',int((abs(d)>=.999).sum()),'相鄰取樣最大跳動 %.2f'%j1,'直流偏移 %.4f'%d.mean(),'三段音量 dBA',[round(x,1) for x in seg],'每段內 0.4 秒音量高低差',[round(float(q.max()-q.min()),1) for q in ins])
    parts+= [d,np.zeros(int(.7*SR),dtype='f4')]
a=np.concatenate(parts[:-1]);w=wave.open('/tmp/bdwav2/band_sample.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/bdwav2/band_sample.wav','-codec:a','libmp3lame','-b:a','160k',str(H/'band_sample.mp3')],check=True)
p=subprocess.run(['ffmpeg','-hide_banner','-i',str(H/'band_sample.mp3'),'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
print([l.split('] ')[-1] for l in p.splitlines() if 'max_volume' in l or 'mean_volume' in l or 'Duration' in l])
