# 2.8 FX28 主角配件小效果（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 只在畫主角的兩個函式裡「加一個掛勾」：把這次穿戴的配件字串交給 window.FX8（mods/n28e_fx.js）包一層 <g> 加小效果。
# 沒有 FX8（或出錯）時完全照舊。不改圖案、不改 RIG 關節版用的錨點字串（RIG.girl / RIG.boy 由原始碼 eval，掛勾會一起帶過去）。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,(old[:60],s.count(old))
    s=s.replace(old,new)
# 公主：頭飾、項鍊、耳環、髮夾、手上道具、背後、手腕（物件是 const，改的是這次要畫的那一格內容）
rep("if(look.__wantPR)return PR;",
    "try{if(window.FX8&&!look.__wantPR)FX8.g(look,vb,{head:HW,neck:NECK,ear:EAR,clip:CLIP,prop:PR,back:BACK,wrist:WR})}catch(e){}if(look.__wantPR)return PR;")
# 公主：鞋子（腳下小亮點、亮面鞋閃一下）
rep("shoe(52)+shoe(66);",
    "shoe(52)+shoe(66)+(window.FX8?FX8.shoe(look,vb,fy,'g'):'');")
# 王子：帽子、道具、背後、徽章、鞋子
rep("catch(e){prop=''}}\n return `<svg",
    "catch(e){prop=''}}\n try{if(window.FX8){const o=FX8.b(look,vb,{head:hat,prop,back,neck:badge});hat=o.head;prop=o.prop;back=o.back;badge=o.neck;legs+=FX8.shoe(look,vb,165,'b')}}catch(e){}\n return `<svg")
