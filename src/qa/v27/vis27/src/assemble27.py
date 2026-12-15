# 組 mods/n27c_art.js：head＋helpers＋body＋pc＋gift＋tail（把 dump.json 的 animal() 圖放進 AN27）—— 2026-12-04 星光工作室 Starlight Studio
import pathlib,json,sys
H=pathlib.Path(__file__).resolve().parent;R=H.parents[3]
parts=['head27','helpers27','body27','pc27','gift27','tail27']
s='\n'.join((H/(p+'.part')).read_text(encoding='utf-8') for p in parts if (H/(p+'.part')).exists())
J=json.load(open(H/'dump.json',encoding='utf-8'))['an']
keep=['pigeon41','bookworm42','hippo43','redpanda44','peacock45','firedog46','squirrel31','bearcop47','otter48','cat49','tern','dolphin','drop53','camel54','tree55spring']
assert s.count('/*@@AN*/{}')==1
s=s.replace('/*@@AN*/{}',json.dumps({k:J[k] for k in keep},ensure_ascii=False))
(H/'guests27.js').write_text(s,encoding='utf-8')
if len(sys.argv)>1 and sys.argv[1]=='mods':(R/'mods/n27c_art.js').write_text(s,encoding='utf-8');print('ok',R/'mods/n27c_art.js',len(s))
else:print('ok src/guests27.js',len(s))
