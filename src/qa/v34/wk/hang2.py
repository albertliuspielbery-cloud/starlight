import sys,subprocess,time
exec(open('hang.py').read().split('sz=tuple')[0])
sz=tuple(map(int,sys.argv[1].split('x')));N=int(sys.argv[2]);pre=sys.argv[3] if len(sys.argv)>3 else '';bad=0
for n in range(N):
    w=WK(size=sz,port=4470+n,hport=9010+n)
    try:
        w.open(SAVE(name='小星'),v2=V2,wait=2,pre=pre);w.c('POST',f'/session/{w.sid}/timeouts',{'script':120000,'pageLoad':120000})
        for k in range(4):go(w,'home29',1.6);w.js('return 1');go(w,'park',.6)
        print(n,'好',flush=True)
    except Exception as e:
        bad+=1;print(n,'卡住',type(e).__name__,flush=True)
        if bad==1:
            pid=subprocess.run("pgrep -n WebKitWebProc",shell=True,capture_output=True,text=True).stdout.strip()
            open('/tmp/bt.txt','w').write(subprocess.run(['gdb','-p',pid,'-batch','-ex','set pagination off','-ex','thread apply all bt 22'],capture_output=True,text=True,timeout=200).stdout)
    finally:
        try:w.close()
        except Exception as e:print('close',e)
print('卡住',bad,'／',N)
