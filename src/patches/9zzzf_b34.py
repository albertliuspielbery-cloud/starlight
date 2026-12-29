# 3.4 B34：王子版開機檢查「身上的東西認不認得」的時候，第七季以後的衣服、帽子、道具和朋友送的配件都還沒登記，會被當成沒有的東西拿掉（重開遊戲就不見）
#   → 開機時不認得的先留著；9 秒後全部登記完再檢查一次，那時還是不認得的才拿掉
# 2026-12-29 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("window.__boyLookFix=function(){const L=S.look;if(!BFIT[L.dress]){","window.__boyLookFix=function(late){const L=S.look,J36=JSON.stringify(L);if(!late)setTimeout(()=>{try{window.__boyLookFix(1)}catch(e){}},9000);if(!BFIT[L.dress]&&(late||!L.dress||DRESS[L.dress])){")
rep("if(L.head&&!ITEM[L.head]&&!EXK.includes(L.head))L.head='';if(L.prop&&!ITEMS.some(i=>i.id===L.prop)&&!EXK.includes(L.prop))L.prop='';try{save()}catch(e){}};","if(late&&L.head&&!ITEM[L.head]&&!EXK.includes(L.head))L.head='';if(late&&L.prop&&!ITEMS.some(i=>i.id===L.prop)&&!EXK.includes(L.prop))L.prop='';try{if(!late||JSON.stringify(L)!==J36)save()}catch(e){}};")

# 3.4 B34 首頁新背景（mods/n36b_home.js）：舊的首頁天空、舊城堡不再先畫一次（原本開機會畫三次），位置留給新的那一張
#   · homeSky：首頁的不畫（大地圖照舊）；畫不出新背景時 window.__hm36old=1，會退回舊的
#   · title()：城堡改成空的殼（舊程式找得到，不會再畫一座）
#   · 新背景沒有載入就自動換回舊首頁
rep("function homeSky(W,H,mode){const g=uid('hs')","function homeSky(W,H,mode){if(mode!=='world'&&!window.__hm36old)return '';const g=uid('hs')")
rep("""<div class="art">${castle('class="castleback"')}<div class="glowstage"></div>""","""<div class="art">${window.__hm36old?castle('class="castleback"'):'<svg class="castleback rd41c hm36c" viewBox="0 0 640 440" data-h28="night" aria-hidden="true"></svg>'}<div class="glowstage"></div>""")
rep(" // ---- 故事第一頁的城堡（CHBG.castle）；"," setTimeout(()=>{try{if(!window.HOME36&&!window.__hm36old){window.__hm36old=1;if(S.screen==='title')show('title')}}catch(e){}},0);\n // ---- 故事第一頁的城堡（CHBG.castle）；")
