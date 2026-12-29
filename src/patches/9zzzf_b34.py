# 3.4 B34：王子版開機檢查「身上的東西認不認得」的時候，第七季以後的衣服、帽子、道具和朋友送的配件都還沒登記，會被當成沒有的東西拿掉（重開遊戲就不見）
#   → 開機時不認得的先留著；9 秒後全部登記完再檢查一次，那時還是不認得的才拿掉
# 2026-12-29 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("window.__boyLookFix=function(){const L=S.look;if(!BFIT[L.dress]){","window.__boyLookFix=function(late){const L=S.look,J36=JSON.stringify(L);if(!late)setTimeout(()=>{try{window.__boyLookFix(1)}catch(e){}},9000);if(!BFIT[L.dress]&&(late||!L.dress||DRESS[L.dress])){")
rep("if(L.head&&!ITEM[L.head]&&!EXK.includes(L.head))L.head='';if(L.prop&&!ITEMS.some(i=>i.id===L.prop)&&!EXK.includes(L.prop))L.prop='';try{save()}catch(e){}};","if(late&&L.head&&!ITEM[L.head]&&!EXK.includes(L.head))L.head='';if(late&&L.prop&&!ITEMS.some(i=>i.id===L.prop)&&!EXK.includes(L.prop))L.prop='';try{if(!late||JSON.stringify(L)!==J36)save()}catch(e){}};")
