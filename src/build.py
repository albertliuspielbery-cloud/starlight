# 星光小冒險 第七季開發用建置（2026-11-22 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 底：base/index.html（= 已上架 5.3.1 的建好檔）＋ patches/*.py（依檔名順序，對底做文字取代）＋ mods/*.js（依檔名順序接在主程式最後）
# 輸出：out/web（網頁版，8981）、out/app/www（App 版，8982）
# 用法：python3 build.py [版本號] ；環境變數 VI=index-xxxx.json 換語音索引
import os,re,sys,glob,json,hashlib,shutil,subprocess,pathlib
import fcntl
_LK=open('/home/claude/w/s7/.build.lock','w');fcntl.flock(_LK,fcntl.LOCK_EX)  # 同時只跑一個建置，避免 out/app 被互相清掉
H=pathlib.Path(__file__).resolve().parent;REPO=pathlib.Path('/home/claude/w/repo')
cfg=json.load(open(H/'cfg.json',encoding='utf-8')) if (H/'cfg.json').exists() else {}
s=open(H/'base/index.html',encoding='utf-8').read()
# 1. patches
for p in sorted(glob.glob(str(H/'patches/*.py'))):
    ns={'s':s};exec(open(p,encoding='utf-8').read(),ns);s=ns['s']
# 2. mods：接在主程式 <script> 的結尾
mods=sorted(glob.glob(str(H/'mods/*.js')))
body=''.join(f"\n/* ---- {os.path.basename(m)} ---- */\n"+open(m,encoding='utf-8').read()+'\n' for m in mods)
sc5=''.join(open(x,encoding='utf-8').read()+'\n' for x in sorted(glob.glob(str(H/'scene5/*.js'))));assert body.count('/*SC5*/')==1;body=body.replace('/*SC5*/',sc5)
k=s.index("<script>if('serviceWorker' in navigator)")
j=s.rindex('</script>',0,k)
s=s[:j]+body+s[j:]
# 3. 版本號、版本紀錄、語音索引
ver=cfg.get('version');vlog=cfg.get('vlog')
if ver:
    assert s.count("const APP_VERSION='")>=1
    s=re.sub(r"const APP_VERSION='[^']*';\nconst VLOG=\[",lambda m:f"const APP_VERSION='{ver}';\nconst VLOG=["+''.join(json.dumps(e,ensure_ascii=False)+',' for e in ([[ver,cfg.get('date',''),vlog]] if vlog else [])+cfg.get('vlog_prev',[])),s,count=1)
vi=os.environ.get('VI') or cfg.get('voice_index')
if vi:
    n0=s.count("VOICE_INDEX='index-");s=re.sub(r"VOICE_INDEX='index-[0-9a-f]+\.json'",f"VOICE_INDEX='{vi}'",s);assert n0>=1
# 4. 字型：出現新字才重做
dep=set(open(H/'font/deployed.txt',encoding='utf-8').read())
ch=set(c for c in s if ord(c)>=0x2000 and not (0x1F000<=ord(c)<=0x1FFFF) and ord(c) not in range(0x2600,0x27C0) and ord(c)!=0xFE0F)
ch|=set(chr(c) for c in range(0x20,0x7F))|set(chr(c) for c in range(0x3100,0x3130))|set('ˊˇˋ˙，。！？、：；「」『』（）～…—．·×°©')
old=re.search(r'font-hun-([0-9a-f]{8})\.woff2',s).group(0)
W=H/'out/web';W.mkdir(parents=True,exist_ok=True)
if ch<=dep:
    hun=old;shutil.copy(REPO/old,W/old)
else:
    allc=''.join(sorted(ch|dep));open(H/'font/chars.txt','w',encoding='utf-8').write(allc)
    subprocess.run(['pyftsubset',str(H/'font/Huninn.ttf'),f'--text-file={H}/font/chars.txt','--flavor=woff2',f'--output-file={H}/font/hun.woff2','--layout-features=*'],check=True)
    hh=hashlib.md5(open(H/'font/hun.woff2','rb').read()).hexdigest()[:8];hun=f'font-hun-{hh}.woff2'
    shutil.copy(H/'font/hun.woff2',W/hun);print('新字',len(ch-dep),'→',hun)
s=s.replace(old,hun)
# 4b. 台灣標準字形：漢字另做「源泉圓體 TW M」子集（注音、英文、標點仍用粉圓）
if 'font-tw-PLACEHOLDER.woff2' in s:
    han=''.join(sorted(c for c in (ch|dep) if 0x3400<=ord(c)<=0x4DBF or 0x4E00<=ord(c)<=0x9FFF or 0xF900<=ord(c)<=0xFAFF or ord(c)>=0x20000))
    hk=hashlib.md5(han.encode()).hexdigest()[:10];cache=H/f'font/tw-{hk}.woff2'
    if not cache.exists():
        for f in (H/'font').glob('tw-*.woff2'):f.unlink()
        open(H/'font/chars_tw.txt','w',encoding='utf-8').write(han)
        subprocess.run(['pyftsubset',str(H/'font/GenSenRounded2TW-M.otf'),f'--text-file={H}/font/chars_tw.txt','--flavor=woff2',f'--output-file={cache}','--layout-features=*','--desubroutinize'],check=True)
    th=hashlib.md5(open(cache,'rb').read()).hexdigest()[:8];tw=f'font-tw-{th}.woff2'
    shutil.copy(cache,W/tw);s=s.replace('font-tw-PLACEHOLDER.woff2',tw);print('台灣字形',len(han),'字 →',tw,cache.stat().st_size//1024,'KB')
# 4c. 樣式規則改寫（意思一樣、比對比較快）：tools/cssopt.py
sys.path.insert(0,str(H/'tools'));import cssopt
s,_cl,_cs=cssopt.opt(s)
if os.environ.get('CSSLOG'):print('樣式改寫',len(_cl),'條，略過',len(_cs))
# 5. 網頁版輸出
for f in os.listdir(REPO):
    if f.endswith(('.png','.webmanifest','.html')) and f!='index.html':shutil.copy(REPO/f,W/f)
shutil.copy(REPO/'font-baloo-abc191e4.woff2',W/'font-baloo-abc191e4.woff2')
sw=open(H/'base/sw.js',encoding='utf-8').read().replace(old,hun)
if cfg.get('sw'):sw=re.sub(r"const VERSION='[^']*';",f"const VERSION='{cfg['sw']}';",sw,count=1)
open(W/'sw.js','w',encoding='utf-8').write(sw)
open(W/'index.html','w',encoding='utf-8').write(s)
vd=W/'voice'
if not vd.exists():vd.mkdir()
for d in [REPO/'voice',H/'voice']:
    if d.exists():
        for f in os.listdir(d):
            t=vd/f
            if not t.exists():os.link(d/f,t)
# 6. App 版：用 repo 的 app/mkapp.py
A=H/'out/app';
if A.exists():shutil.rmtree(A)
A.mkdir(parents=True);shutil.copytree(REPO/'app',A/'app',ignore=shutil.ignore_patterns('www','node_modules','Pods','build'))
for f in os.listdir(W):
    if f!='voice':shutil.copy(W/f,A/f)
os.symlink(vd,A/'voice')
r=subprocess.run([sys.executable,str(A/'app/mkapp.py')],cwd=A,capture_output=True,text=True);print(r.stdout[-400:],r.stderr[-800:])
print('ok',ver or '', 'mods',len(mods),'font',hun)

# 8. 舊 iPad（App 最低 iOS 15）看不懂的寫法：正規式的「往回看」會讓整段程式跑不起來（2026-12-25）
_t=open(H/'out/web/index.html',encoding='utf-8').read()
_bad=re.findall(r'.{30}\(\?<[=!].{20}',_t)
if _bad:print('⚠ 舊 iOS（16.4 以前）看不懂的正規式',len(_bad),_bad[:3]);sys.exit(1)
