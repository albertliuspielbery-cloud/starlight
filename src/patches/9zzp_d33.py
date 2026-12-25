# 3.3 D33 星光迷宮（2026-12-24 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
#  收藏櫃（n29e）加一格「迷宮寶物」（KEEP29 的 maze33，15 種），圖示是一顆金橡果。跟 9zzf_a32.py 同一招：n29e 交給 eval 之前加兩段字；找不到就不動，照原本跑（寶物會放在「紀念品」）。
def rep(o,n,c=1):
    global s
    assert s.count(o)==c,('patch9zzp 找不到或次數不對',o[:60],s.count(o));s=s.replace(o,n)
rep("window.__ev=x=>eval(x);", r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;let done=0;
 window.__ev=function(code){try{if(!done&&typeof code==='string'&&code.indexOf('const GROUPS=[')>=0&&code.indexOf("{id:'trip',n:'探險',")>=0&&code.indexOf(' trip:`<path d="M0 -24')>=0){done=1;
   code=code.replace("{id:'trip',n:'探險',","{id:'maze33',n:'迷宮寶物',cats:['maze33'],c:'#66C169'},\n {id:'trip',n:'探險',")
    .replace(' trip:`<path d="M0 -24',' maze33:`<path d="M-15 -4 Q-15 14 0 21 Q15 14 15 -4Z" fill="#FFF"/><path d="M-19 -3 Q-19 -17 0 -18 Q19 -17 19 -3 Q0 3 -19 -3Z" fill="#8A5630"/><path d="M0 -18 Q0 -23 5 -25" stroke="#8A5630" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-8 4 Q-8 11 -3 15" stroke="#FFD86A" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,\n trip:`<path d="M0 -24')}
 }catch(e){try{console.log('d33 hook',e)}catch(_){}}return _e(code)}})();""")
