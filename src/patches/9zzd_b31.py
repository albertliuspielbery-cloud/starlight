# 3.1 B31（美術、寵物、故事）—— 2026-12-15 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  收藏櫃（n29e）加一格「沙包」（KEEP29 的 bag31，A31 的跳格子放進來），圖示是一個兩色小沙包。
#  我的家（n29e）：鏡頭拉遠、客廳的門、盆栽搬進客廳、後院鏡頭（見下面 h29 那段；SCREENS.living31／study31 在 mods/n31h_home.js）。
#  做法同 9zb_b30：在 window.__ev 包一層，只在看到收藏櫃那段程式時換字；找不到就不動，照原本跑。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzd_b31 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};
 window.__ev=function(code){try{if(typeof code==='string'&&!done.kp&&code.indexOf("{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},")>=0&&code.indexOf(' stamp:`<rect x="-20" y="-22"')>=0){done.kp=1;
   code=code.replace("{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},","{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},\n {id:'bag31',n:'沙包',cats:['bag31'],c:'#FF9AB8'},")
    .replace(' stamp:`<rect x="-20" y="-22"',' bag31:`<path d="M-15 -12 Q0 -17 15 -12 Q18 0 15 12 Q0 17 -15 12 Q-18 0 -15 -12Z" fill="#FF8FB8"/><path d="M0 -15.4 Q12 -13 15 -12 Q18 0 15 12 Q8 15 0 15.4Z" fill="#FFCB4D"/><path d="M0 -13 V13 M-13 0 H13" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="3 2.4"/><ellipse cx="-8" cy="-7" rx="3.4" ry="2" fill="#FFFFFF" opacity=".6"/>`,\n stamp:`<rect x="-20" y="-22"')}
 if(typeof code==='string'&&!done.h29&&code.indexOf("const PLACES=['room','bath24','craft23','piggy5','pethouse','farm','wardrobe'];")>=0&&code.indexOf('k=Math.min(H/600,Math.max(W/400,.3));')>=0){done.h29=1;
   // 我的家（n29e）：鏡頭拉遠（主角和寵物跟著鏡頭固定畫小一點，公主約門高八成五；不做縮放動畫）、手作小工坊右邊加「客廳」的門、盆栽搬進客廳、後院鏡頭往右一點看得到遊戲區空地
   const R=(a,b)=>{const i=code.indexOf(a);if(i<0||code.indexOf(a,i+1)>=0){console.log('b31 h29 miss',a.slice(0,50));return}code=code.slice(0,i)+b+code.slice(i+a.length)};
   R('k=Math.min(H/600,Math.max(W/400,.3));','k=Math.min(H/600,Math.max(W/400,.3))*(W>H?.74:.72);');
   R(" {k:'craft23',x:1180,kind:'door',c1:'#FFE08A',c2:'#E8A53A',n:'手作小工坊'},"," {k:'craft23',x:1180,kind:'door',c1:'#FFE08A',c2:'#E8A53A',n:'手作小工坊'},\n {k:'living31',x:1356,kind:'door',c1:'#C8F0B0',c2:'#6CC46A',n:'客廳'},");
   R("const PLACES=['room','bath24','craft23','piggy5','pethouse','farm','wardrobe'];","const PLACES=['room','bath24','craft23','piggy5','pethouse','farm','wardrobe','living31','study31'];");
   R(" yard:'去後院玩！',"," living31:'客廳！',yard:'去後院玩！',");
   R(" if(k==='room')return "," if(k==='living31')return '<rect x=\"-22\" y=\"-22\" width=\"44\" height=\"20\" rx=\"9\" fill=\"#9EDCB8\"/><rect x=\"-26\" y=\"-6\" width=\"52\" height=\"16\" rx=\"7\" fill=\"#7CC8A0\"/><rect x=\"-30\" y=\"-12\" width=\"11\" height=\"24\" rx=\"5.5\" fill=\"#6CB890\"/><rect x=\"19\" y=\"-12\" width=\"11\" height=\"24\" rx=\"5.5\" fill=\"#6CB890\"/><rect x=\"-22\" y=\"10\" width=\"5\" height=\"9\" rx=\"2\" fill=\"#B07A4A\"/><rect x=\"17\" y=\"10\" width=\"5\" height=\"9\" rx=\"2\" fill=\"#B07A4A\"/><ellipse cx=\"-10\" cy=\"-16\" rx=\"7\" ry=\"3\" fill=\"#FFFFFF\" opacity=\".6\"/>';\n if(k==='room')return ");
   R('<g class="h29sway" transform="translate(1420 ${FY})">','<g class="h29sway" transform="translate(1420 ${FY})" display="none">');
   R('x=Math.max(x-half,Math.min(x+half,YC))}','x=Math.max(x-half,Math.min(x+half,TALL?YC:2240))}');
 }
 }catch(e){try{console.log('b31 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
