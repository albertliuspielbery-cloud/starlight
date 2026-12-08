# 7.0.1：theater93 重看大結局時會暫時換掉 localStorage.setItem（guardOn），結束時（guardOff）原本換回「開機時」那一個，
# 會把 m0_paintdb 後來接上的存檔保險、塗色本轉 IndexedDB 拿掉。改成換回「換之前」的那一個。
def rep(o,n,c=1):
    global s
    assert s.count(o)==c,(o,s.count(o));s=s.replace(o,n)
rep("const _setItem=Storage.prototype.setItem;\nfunction guardOn(orig){Storage.prototype.setItem=function(k,v){",
    "let _setItem=Storage.prototype.setItem,_g93=null;\nfunction guardOn(orig){if(!_g93||Storage.prototype.setItem!==_g93)_setItem=Storage.prototype.setItem;Storage.prototype.setItem=_g93=function(k,v){")
