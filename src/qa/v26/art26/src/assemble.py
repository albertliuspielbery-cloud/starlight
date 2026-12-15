# 組 mods/n26c_art.js：head＋helpers＋misc＋body＋pc＋gift＋tail（把 dump.json 的 animal() 圖放進 AN26）—— 2026-12-03 星光工作室 Starlight Studio
import pathlib,json,sys
H=pathlib.Path(__file__).resolve().parent;R=H.parents[3]
parts=['head26','helpers26','misc26','body26','pc26','gift26','tail26']
s='\n'.join((H/(p+'.part')).read_text(encoding='utf-8') for p in parts if (H/(p+'.part')).exists())
J=json.load(open(H/'dump.json',encoding='utf-8'))['an']
keep=['cow','owl','bee','penguin','pigeon','robot','rover','flyingsquirrel','pangolin','polarbear','dongdong','leopardcat','sheep','bunny43','dogcorgi','sloth','ladybug','salmon','dogshiba','monkey','bunny']
assert s.count('/*@@AN*/{}')==1
s=s.replace('/*@@AN*/{}',json.dumps({k:J[k] for k in keep},ensure_ascii=False))
(H/'guests26.js').write_text(s,encoding='utf-8')
if len(sys.argv)>1 and sys.argv[1]=='mods':(R/'mods/n26c_art.js').write_text(s,encoding='utf-8');print('ok',R/'mods/n26c_art.js',len(s))
else:print('ok src/guests26.js',len(s))
