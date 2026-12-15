# 組 mods/n27d_look.js：dayify.js + cfg.js + look.js
import re,pathlib
H=pathlib.Path(__file__).parent
day=open(H/'dayify.js').read().split('if(typeof module')[0]
day=re.sub(r'^//.*\n','',day)
cfg=open(H/'cfg.js').read().replace('module.exports=','const A27CFG=')
look=open(H/'look.js').read()
body=day+'\n'+cfg+'\n'+look
out='''/* ================= 2.7 ART27 畫風（n27d_look.js）—— 2026-12-04 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/art27.txt。原始碼 qa/v27/art27/src（dayify.js、cfg.js、look.js；python3 build_mod.py 組成本檔）。沒有台詞。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
'''+body+'''
}catch(e){console.log('n27d_look',e)}}).toString()+')()')})();
'''
open(H/'../../../../mods/n27d_look.js','w').write(out)
print('ok',len(out))
