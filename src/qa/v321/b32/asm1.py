# 組 mods/n33b1_body.js（圖鑑全身、故事屋封面、海裡的動物用游的）：python3 qa/v321/b32/asm1.py
import os
H='/home/claude/w/s7_b31';D=H+'/qa/v321/b32/body/'
head='''/* ================= 3.2 補齊（7.2.1）圖鑑全身、故事屋封面、海裡的動物用游的（n33b1_body.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始檔在 qa/v321/b32/body/（a_sea／b_dex／c_book／d_swim／z_css），用 qa/v321/b32/asm1.py 組起來，不要直接改這個檔。
 * 1. 圖鑑「動物朋友」：只有頭的換成圓潤全身（roundBody／ART33.kid），後面畫牠住的地方；還沒遇到的一樣是影子。
 * 2. 故事屋「故事書」：29 本都像書的封面（那本書的場景＋主角全身）；封面是一張圖（blob），捲到附近才畫，不卡。
 * 3. 海豚、鮭魚、小魚、海龜、鯨魚在水裡一律用游的（window.SEA33）。不改玩法、文字、語音、存檔。 */
(function(){if(typeof window.__ev!=='function')return;const __src='''
src=''.join(open(D+f,encoding='utf8').read().rstrip()+'\n' for f in ['a_sea.js','b_dex.js','c_book.js','e_scan.js','d_swim.js','z_css.js'] if os.path.exists(D+f))
out=head+"function(){'use strict';try{\n"+src+"}catch(e){console.log('n33b1',e);window.__n33b1err=String(e&&e.stack||e)}};window.__ev('('+__src.toString()+')()')})();\n"
open(H+'/mods/n33b1_body.js','w',encoding='utf8').write(out);print(len(out)//1024,'KB')
