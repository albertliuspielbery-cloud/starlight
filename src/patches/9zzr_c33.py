# 3.3 C33：跳格子在 iPad 橫放也用橫的一排大格子（原本只有手機橫放）—— 2026-12-24 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  做法同 9zzm_a33：在 window.__ev 包一層換字；找不到就不動。只改格子的排法和大小（window.__c5hz 由 mods/n34c5_menus.js 決定；沒有那個檔或 __c5off 時照原本），玩法、題目不變。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzr_c33 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const R=[
 ["const want=innerHeight<=500&&innerWidth>innerHeight;","const want=(innerHeight<=500&&innerWidth>innerHeight)||!!(window.__c5hz&&window.__c5hz());"],
 ["const k=Math.min(R0.width*.7/620,R0.height*.62/220);","const c5b=innerHeight>500;const k=Math.min(R0.width*(c5b?.8:.7)/620,R0.height*(c5b?.5:.62)/220);"],
 ["bottom:${Math.round(R0.height*.04)}px;max-width:none","bottom:${Math.round(R0.height*(c5b?.13:.04))}px;max-width:none"]];
 window.__c5hook=[];
 window.__ev=function(code){try{if(typeof code==='string'&&code.length<4e6&&code.indexOf('hs31gw')>=0)R.forEach((r,i)=>{if(code.indexOf(r[0])>=0){code=code.replace(r[0],()=>r[1]);window.__c5hook.push(i)}})}catch(e){try{console.log('c5 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
