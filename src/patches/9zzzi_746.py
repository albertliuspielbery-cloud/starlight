# 2026-12-31 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# 7.4.6：主角新模型（mods/n36f1_hero.js）要知道現在穿什麼
rep("function princess(look,a='',vb='0 0 120 172'){","function princess(look,a='',vb='0 0 120 172'){window.__h5l=look;")
rep(" const g=look.__g||nid(),dk=D.dk||mix(D.c,'#1A1040',.28)"," const g=window.__h5g5=look.__g||nid(),dk=D.dk||mix(D.c,'#1A1040',.28)")
rep("function boySVG(look,a='',vb='0 0 120 172'){","function boySVG(look,a='',vb='0 0 120 172'){window.__h6l=look;")
# 換裝間的小圖直接叫最早的畫法，也要經過新模型的最後一道（腿、鞋子、皇冠、眉毛）
rep("still(_pr90(L,'',vb90(it.slot)))","still((window.__h5P?window.__h5P(_pr90):_pr90)(L,'',vb90(it.slot)))")
# 帽子、髮夾：後面幾季的帽子是包在外層的，最早的畫法畫不到（小圖只看得到光頭髮），改用最外層的
rep("return fade90(still(_pr90(look90(it),'',vb90(it.slot))),it)}\nwindow.__b33raw=b33raw;","const k9=W90.skip;W90.skip=0;try{return fade90(still(princess(look90(it),'',vb90(it.slot))),it)}finally{W90.skip=k9}}\nwindow.__b33raw=b33raw;")
# 跳舞的骨架：兩隻袖口畫在同一個圖形裡的（球衣、醫師服、睡衣…共 32 套）抬手的時候會整塊跟著左手跑，腰上的線也被當成手臂。
# 左右分開、橫過身體中間的留在身體上；指揮棒跟著右手
rep("function explodeArm(el,E){if(!strokeOnly(el))return [el];","""function bb9(d){const t=String(d||'').match(/[A-Za-z]|-?\\d*\\.?\\d+(?:e-?\\d+)?/g)||[];let c='',i=0,x=0,y=0,B=[1e9,1e9,-1e9,-1e9],k=0;const add=()=>{B=[Math.min(B[0],x),Math.min(B[1],y),Math.max(B[2],x),Math.max(B[3],y)]},N=()=>+t[i++];
 while(i<t.length&&k++<900){if(/[A-Za-z]/.test(t[i]))c=t[i++];if(c==='Z'||c==='z'){if(i<t.length&&!/[A-Za-z]/.test(t[i]))return null;continue}if(!/[MLHVCQSTA]/.test(c))return null;if(c==='H'){x=N();add()}else if(c==='V'){y=N();add()}else if(c==='A'){i+=5;x=N();y=N();add()}else{const m=c==='C'?3:c==='Q'||c==='S'?2:1;for(let j=0;j<m;j++){x=N();y=N();add()}}}
 return B[2]>=B[0]?B:null}
function explodeArm(el,E){if(el.tagName.toLowerCase()==='path'&&!strokeOnly(el)&&!el.getAttribute('data-seg')){const p=subpaths(el.getAttribute('d')||''),b=p.length>1?p.map(bb9):[];if(b.length&&b.every(Boolean)&&b.some(q=>q[2]<52)&&b.some(q=>q[0]>68)){const L=[],Q=[],M=[];p.forEach((d,i)=>(b[i][2]<54?L:b[i][0]>66?Q:M).push(d));return [L,Q,M].filter(a=>a.length).map(a=>clonePath(el,a.join(' ')))}}
 if(!strokeOnly(el))return [el];""")
rep("   if(seg==='u')return ['tor','ua'+S];if(seg==='f')return ['tor','ua'+S,'fa'+S];\n   const t=el.tagName.toLowerCase();","   if(seg==='u')return ['tor','ua'+S];if(seg==='f')return ['tor','ua'+S,'fa'+S];\n   const t=el.tagName.toLowerCase();{const q=t==='path'?bb9(el.getAttribute('d')):null;if(q&&q[0]<57&&q[2]>63&&q[2]-q[0]>16)return ['tor'];if(t==='path'?((q?q[0]:xy[0])>=46&&(q?q[2]:xy[0])<=74):(t==='ellipse'||t==='circle')&&Math.abs(xy[0]-60)<14)return ['tor']}")
rep("case 'skirt':return ['skirt'];case 'body':return ['tor'];","case 'skirt':return ['skirt'];case 'body':return K===RIG.SK.b&&el.tagName.toLowerCase()==='path'&&Math.abs(xy[0]-85)<1.5&&Math.abs(xy[1]-118.5)<2?['tor','uaR','faR']:['tor'];")
# 主角新模型放在第一次畫首頁之前，打開就是新的，不會先閃一下舊的（程式在 hero/h5.js）
rep("\nshow('title');\n","\n"+open('/home/claude/w/s7/hero/h5.js',encoding='utf-8').read()+"\n"+open('/home/claude/w/s7/hero/pets5.js',encoding='utf-8').read()+"\n"+open('/home/claude/w/s7/hero/npc5.js',encoding='utf-8').read()+"\nshow('title');\n")
# 寵物新模型（hero/pets5.js）：側面、配件直接畫在頭上的那幾隻從這裡換
rep("const NEWP={fox:fox2,moonrabbit:rabbit2,swan:swan2};","const NEWP=window.__NEWP={fox:fox2,moonrabbit:rabbit2,swan:swan2};")
rep("const f=NEWP[kind];if(f)return f(a,acc||'');return _petSVG62b.apply(this,arguments)","const f=NEWP[kind];if(f){const r=f(a,acc||'');if(r)return r}return _petSVG62b.apply(this,arguments)")
rep("   const t=el.tagName.toLowerCase();{const q=t==='path'?bb9(el.getAttribute('d')):null;if(q&&q[0]<57&&q[2]>63&&q[2]-q[0]>16)return ['tor'];","   const t=el.tagName.toLowerCase();{const q=t==='path'?bb9(el.getAttribute('d')):null;if(q&&q[0]<59&&q[2]>63&&q[2]-q[0]>14)return ['tor'];if(q&&sec==='jacket'&&!strokeOnly(el)&&(q[2]<47||q[0]>73)&&(q[1]+q[3])/2>97)return ['tor','ua'+S,'fa'+S];")
# 王子的小飛龍（火花）：把配件傳下去；成長階段的設定（K）讓 hero/pets5.js 改得到（正面的圖頭不放大）
rep("if(kind==='dragon'&&window.HERO==='prince')return fit(dragonA(a));","if(kind==='dragon'&&window.HERO==='prince')return fit(dragonA(a,acc||''));")
rep("window.__p19={stopPals:","window.__p19k=K;window.__p19={stopPals:")
rep("k==='p26muff'&&['cloudy','stardrake'].includes(S26._pk)","k==='p26muff'&&(['cloudy','stardrake'].includes(S26._pk)||S26._pk==='dragon'&&window.HERO==='prince')")
# 配角王子也走 boySVG：畫的時候不要套到公主自己選的眼睛、化妝
rep("princess=wrapCur(princess);\n","princess=wrapCur(princess);\nif(typeof boySVG==='function')boySVG=wrapCur(boySVG);\n")
