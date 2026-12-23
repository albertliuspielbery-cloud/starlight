# 組合 mods/n33a_story.js、lines/ST33.tsv、lines/ST33_ssml.json（A32）
import re,json,subprocess
R='/home/claude/w/s7_a31/'
# 2026-12-23 審查改過字：文字以 lines/ST33.tsv 為準（不再讀 story33.md、也不寫 lines），這裡只核對 logic.js 跟它一樣
logic=open(R+'dev/a33src/logic.js',encoding='utf-8').read()
L=[l.rstrip('\n').split('\t') for l in open(R+'lines/ST33.tsv',encoding='utf-8') if l.strip()]
assert len(L)==100,len(L)
for i,t in L: assert logic.count("'"+t+"'")==1,(i,t)
art=''.join(open(R+'dev/a33src/'+f,encoding='utf-8').read().rstrip()+'\n' for f in ('art1.js','art2.js','art3.js'))
head='''/* ================= 3.2 補齊 故事小事件：第 1～15、46～55 章（n33a_story.js）—— 2026-12-23 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 每章 3 段（第 3、6、9 關後）＋結局；結局換掉破關小劇場那句（小劇場旁邊的角色也換成這個故事的朋友）；第 5、10、15、50、55 章是季末，結局頁放在大結局前（模式 st33end）。
 * 做法照 n26d／n27f／n32f：文字加進 window.ST26.NEW，另外包 ST26.plan／list／avatar 和 show；每一頁的畫面都重畫（場景＋天空、地面的圖層＋說話的朋友全身＋這段的小道具，表在 PG33）。
 * 破到一半的章不會重播（seen 照 S.prog 記）；第 11 章取名字那頁、原本的關卡沒有動。
 * 新句子還沒錄音前只出字幕。台詞 lines/ST33.tsv、ST33_ssml.json。原始檔 dev/a33src/（art1～3＋logic，asm.py 組起來）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
'''
tail='''
}catch(e){console.log('n33a_story',e)}}).toString()+')()')})();
'''
out=head+art+logic.rstrip()+'\n'+open(R+'dev/a33src/logic2.js',encoding='utf-8').read().rstrip()+tail
open(R+'mods/n33a_story.js','w',encoding='utf-8').write(out)
open('/tmp/a33/chk.js','w').write(out);print(len(out),subprocess.run(['node','--check','/tmp/a33/chk.js'],capture_output=True,text=True).stderr[:600] or 'syntax ok')
