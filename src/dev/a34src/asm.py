# 組 mods/n34a1_s13logic.js、n34a2_types.js（原始碼都在這個資料夾）。2026-12-24 星光工作室
import os,re
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(os.path.dirname(H))
rd=lambda f:open(H+'/'+f,encoding='utf-8').read()
css=re.sub(r'/\*.*?\*/\n?','',rd('types.css'),flags=re.S)
assert '`' not in css and '${' not in css
js=rd('types.js').replace('@@CSS@@',css.strip()+'\n')
open(R+'/mods/n34a2_types.js','w',encoding='utf-8').write(js)
L=rd('logic.js')
for k,f in {'ICONS':'b_icons.js','FRIENDS':'b_friends.js','PET':'b_pet.js','ROOM':'b_room.js','PUZZLE':'b_puzzle.js','BADGE':'b_badge.js','GIFTS':'b_gifts.js','CSS':'b_css.js','EVENTS':'events.js'}.items():
    assert L.count('@@'+k+'@@')==1,k
    L=L.replace('@@'+k+'@@',rd(f).rstrip('\n'))
L=L.replace('@@POS@@','74,10,112,78').replace('@@POSM@@','206,112,64,64')
assert '@@' not in L,re.findall('@@[A-Z]+@@',L)
open(R+'/mods/n34a1_s13logic.js','w',encoding='utf-8').write(L)
tj=rd('tower.js');tc=re.sub(r'/\*.*?\*/\n?','',rd('tower.css'),flags=re.S);assert '`' not in tc and '${' not in tc

for k,f in {'SCN':'tw_scn.js','MENU':'tw_menu.js','BP':'tw_bp.js','ABC':'tw_abc.js'}.items():
    assert tj.count('@@'+k+'@@')==1,k
    tj=tj.replace('@@'+k+'@@',rd(f).rstrip('\n'))
tj=tj.replace('@@TCSS@@',tc.strip()+'\n');open(R+'/mods/n34a3_tower.js','w',encoding='utf-8').write(tj);print('n34a3',len(tj.encode()))
print('n34a1',len(L.encode()),'n34a2',len(js.encode()))
