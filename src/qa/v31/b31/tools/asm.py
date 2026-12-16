# 組 mods/n31e_art.js（ART31）：python3 qa/v31/b31/tools/asm.py
import glob
H='/home/claude/w/s7_b31';S=H+'/qa/v31/b31/src/'
parts=sorted(glob.glob(S+'[a-y]*.js'))
body='\n'.join(open(p,encoding='utf-8').read() for p in parts)
head='''/* ================= 3.1 第十一季美術 ART31（n31e_art.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始碼 qa/v31/b31/src/*.js，用 qa/v31/b31/tools/asm.py 組成，不要直接改。介面說明 dev/art31_api.txt。
 * 純美術：載入時只把 ART31、BG61、CH61、PET61、S61 掛在 window，不改遊戲（S61.hook() 由 n31g 呼叫）。 */
(function(G){try{
'''
tail='\n}catch(e){try{console.log("n31e_art",e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);\n'
open(H+'/mods/n31e_art.js','w',encoding='utf-8').write(head+body+tail)
print('ok',len(head+body+tail),[p.split('/')[-1] for p in parts])
