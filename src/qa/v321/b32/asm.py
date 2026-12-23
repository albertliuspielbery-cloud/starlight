# 組 mods/n33b_bg.js（ART33）：python3 qa/v321/b32/asm.py
import glob
H='/home/claude/w/s7_b31';A=H+'/qa/v32/b32/src/';S=H+'/qa/v321/b32/src/'
parts=[A+f for f in ('a0_lib.js','a1_help.js','a2_frhelp.js','a3_mini.js','a4_props.js','a5_props2.js','a6_sc.js')]+sorted(glob.glob(S+'[b-y]*.js'))
body='\n'.join(open(p,encoding='utf-8').read() for p in parts)
head='''/* ================= 3.2 補齊（7.2.1）小遊戲背景 ART33（n33b_bg.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始碼 qa/v321/b32/src/*.js（小幫手沿用 qa/v32/b32/src 的 a0～a6），用 qa/v321/b32/asm.py 組成，不要直接改。介面說明 dev/art33_api.txt。
 * 第一段：純美術，只掛 window.ART33。第二段（最後）：接進遊戲（星光舞台、小小郵差、動物園、腳踏車…），只換背景，不改玩法；ART33.on=false 可以整個關掉。 */
(function(G){try{
'''
tail='\n}catch(e){try{console.log("n33b_bg",e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);\n'
wire=open(S+'z_wire.js',encoding='utf-8').read() if glob.glob(S+'z_wire.js') else ''
open(H+'/mods/n33b_bg.js','w',encoding='utf-8').write(head+body+tail+wire)
print('ok',len(head+body+tail+wire),[p.split('/')[-1] for p in parts])
