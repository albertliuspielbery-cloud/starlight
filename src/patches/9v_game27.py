# 2.7 GAME27（2026-12-04 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
# 小小郵差：中等以上「看門牌」的信由 n27i_park.js 決定是第幾封（沒有 n27i 時照舊第 3、6 封）
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,(old[:60],s.count(old))
    s=s.replace(old,new)
rep("const nq=mode!=='easy'&&r%3===2?numQ(h.n):null;",
    "const nq=mode!=='easy'&&(window.__g27pp&&__g27pp.kind?__g27pp.use(r,mode):r%3===2)?numQ(h.n):null;")
# 英文動一動：第 4 級「生活動作」8 個字（游泳、拍翅膀、刷牙、洗手、點頭、搖頭、開車、抱一抱）。
# 英文要有錄音才會出現（L4 只放有錄音的字；不到 4 個字就不顯示第 4 級）；動作在 n27g_game.js 用 RIG 關節做（不放大縮小整個角色）。
rep("const NOSTILL=['stand','turn'];",
    "const NOSTILL=['stand','turn','g27nod','g27shake'];"
    "Object.assign(W,{g27swim:{en:'Swim!',sl:'swim',zh:'游泳',mv:'g27swim',t:.3,lv:4},g27flap:{en:'Flap your arms!',sl:'flap your arms',zh:'拍拍翅膀',mv:'g27flap',t:.25,lv:4},"
    "g27brush:{en:'Brush your teeth!',sl:'brush your teeth',zh:'刷牙',mv:'g27brush',t:.4,lv:4},g27wash:{en:'Wash your hands!',sl:'wash your hands',zh:'洗手',mv:'g27wash',t:.4,lv:4},"
    "g27nod:{en:'Nod your head!',sl:'nod your head',zh:'點點頭',mv:'g27nod',t:.2,lv:4},g27shake:{en:'Shake your head!',sl:'shake your head',zh:'搖搖頭',mv:'g27shake',t:.25,lv:4},"
    "g27drive:{en:'Drive a car!',sl:'drive a car',zh:'開車',mv:'g27drive',t:.4,lv:4},g27hug:{en:'Give a hug!',sl:'give a hug',zh:'抱一抱',mv:'g27hug',t:.4,lv:4}});"
    "CONF.push(['g27nod','g27shake'],['g27wash','g27hug','g27drive'],['g27flap','wave']);"
    "const L4=[],L4ALL=['g27swim','g27flap','g27brush','g27wash','g27nod','g27shake','g27drive','g27hug'];"
    "const s27=()=>{try{L4ALL.forEach(k=>{if(!L4.includes(k)&&(window.__g27eaAll||(voHas('e0|'+W[k].en)&&voHas('e1|'+W[k].sl))))L4.push(k)})}catch(e){}return L4.length>=4};")
rep("function poolOf(tag){if(tag==='2')return L2.slice();",
    "function poolOf(tag){if(tag==='4'){s27();return L4.slice()}if(tag==='2')return L2.slice();")
rep("function wrongPool(tag){return tag==='1'",
    "function wrongPool(tag){if(tag==='4')return L4.slice();return tag==='1'")
rep("const LVINFO={1:{name:'第 1 級・動作單字',words:L1,pose:'jump'},2:{name:'第 2 級・動作短句',words:L2,pose:'up'},3:{name:'第 3 級・兩個動作',words:null,pose:'bow'}};",
    "const LVINFO={1:{name:'第 1 級・動作單字',words:L1,pose:'jump'},2:{name:'第 2 級・動作短句',words:L2,pose:'up'},3:{name:'第 3 級・兩個動作',words:null,pose:'bow'},4:{name:'第 4 級・生活動作',words:L4,pose:'g27flap'}};")
rep("<div class=\"ealv\">${[1,2,3].filter(lvShown).map(card).join('')}</div>",
    "<div class=\"ealv\">${[1,2,3,4].filter(lv=>lv<4||s27()).filter(lvShown).map(card).join('')}</div>")
rep("3:['eact:seq3','eact:see2','eact:seq3','eact:seq3']};",
    "3:['eact:seq3','eact:see2','eact:seq3','eact:seq3'],4:['eact:listen4','eact:see4','eact:listen4','eact:see4','eact:listen4']};")
