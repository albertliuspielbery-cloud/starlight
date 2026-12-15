# 組 mods/n30e_art.js（ART30）：python3 qa/v30/b30/tools/asm.py
import glob,os
H='/home/claude/w/s7_b30';S=H+'/qa/v30/b30/src/'
parts=sorted(glob.glob(S+'[a-y]_*.js'))
body='\n'.join(open(p,encoding='utf-8').read() for p in parts)
head='''/* ================= 3.0 第十季美術 ART30（n30e_art.js）—— 2026-12-08 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始碼 qa/v30/b30/src/*.js，用 qa/v30/b30/tools/asm.py 組成，不要直接改。介面說明 dev/art30_api.txt。
 * 純美術：載入時只把 ART30、S56、BG56、CH56 掛在 window，不改遊戲、不呼叫別人。 */
(function(G){try{
'''
tail='\n}catch(e){try{console.log("n30e_art",e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);\n'
open(H+'/mods/n30e_art.js','w',encoding='utf-8').write(head+body+tail)
print('ok',len(head+body+tail))
