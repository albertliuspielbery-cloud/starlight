# 組 mods/n32e_art.js（ART32）：python3 qa/v32/b32/tools/asm.py
import glob
H='/home/claude/w/s7_b31';S=H+'/qa/v32/b32/src/'
parts=sorted(glob.glob(S+'[a-y]*.js'))
body='\n'.join(open(p,encoding='utf-8').read() for p in parts)
head='''/* ================= 3.2 第十二季美術 ART32（n32e_art.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始碼 qa/v32/b32/src/*.js，用 qa/v32/b32/tools/asm.py 組成，不要直接改。介面說明 dev/art32_api.txt。
 * 純美術：載入時只把 ART32、BG66、PET66、S66 掛在 window，不改遊戲（S66.hook() 由之後的 n32g 呼叫）。a0～a6 是照 3.1 B31 複製的小幫手。 */
(function(G){try{
'''
tail='\n}catch(e){try{console.log("n32e_art",e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);\n'
open(H+'/mods/n32e_art.js','w',encoding='utf-8').write(head+body+tail)
print('ok',len(head+body+tail),[p.split('/')[-1] for p in parts])
