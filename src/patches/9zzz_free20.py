# 3.3（7.3.1）第一～二十章永久免費、完整版介紹改成一個畫面 —— 2026-12-25 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# Albert 12/25 16:55：付費介紹的邏輯太複雜；第 6～20 章永久免費。第二十一章起才要「完整版」，價格不變。
# 畫面在 mods/n35a_free20.js。
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# 1. 第六～二十章（stage2、stage3、stage4）一律打開；後面照舊看購買紀錄
rep("const stageOpen=id=>{const o=iapOwned();return ((id==='stage2'||id==='stage3')&&promo615())||",
    "const FREE20=['stage2','stage3','stage4'];\nconst stageOpen=id=>{if(FREE20.includes(id))return true;const o=iapOwned();return ")
# 2. 購買畫面：內容改用 n35a 的 __shop35
a=s.index("  const rows=`<div class=\"iaprow pay290\">");b=s.index("  $('#iapx',ov).onclick=()=>{ov.remove();go(bought?'world':'title')};",a)
s=s[:a]+"  const ov=overlay(screen,window.__shop35({price:price('full'),all:allOpen,full:iapOwned().includes('full'),fam:FAMILY_SHARE}));\n"+s[b:]
rep('<div class="card"><h2>解鎖新的冒險</h2><p>正在連接 App Store…</p>','<div class="card"><h2>完整版</h2><p>正在連接 App Store…</p>')
# 3. 家長畫面的說明文字
rep('<small class="iapppn">第一～五章免費；之後的章節一次購買、永久使用，可恢復購買</small>','<small class="iapppn">第 1～20 章永久免費；第 21 章以後一次購買、永久使用</small>')
rep("'第一～五章免費・之後的章節一次買斷・恢復購買'","'第 1～20 章免費・購買／恢復購買'")
rep("(window.__s13on?'第六～七十五章有什麼・價格・購買／恢復購買':","(1?'第 1～20 章免費・購買／恢復購買':")
# 4. 限時領取第六～十五章：不用領了。公告、向網站問活動日期都拿掉（舊的領取紀錄不動；main 的 promo.json 給商店上的 3.0 用，不能刪）
rep("if(!isApp){claim();ready=Promise.resolve()}\nelse if(claimed()||cfg()){claim();ready=Promise.resolve();fetchCfg().then(ch=>{if(ch){claim();afterClaim()}})}\nelse ready=fetchCfg().then(()=>{claim();afterClaim()});",
    "ready=Promise.resolve();   // 7.3.1：第一～二十章永久免費，不用領")
rep("function notice(){try{\n","function notice(){return;try{\n")
# 5. 第五章「星光小探險家」獎狀：以前只給還沒買的人看（順便請家長看介紹），現在大家都有、不接購買畫面
rep("if(S.ch===4&&typeof window.__chOpen==='function'&&!window.__appOpen(5)&&!V2.f3cert1&&typeof window.__iapShopRaw==='function'){","if(S.ch===4&&!V2.f3cert1){")
rep('<div class="row"><button class="btn" id="f3ok">好棒！</button><button class="btn2" id="f3pa">給爸爸媽媽看</button></div></div>`);\n ov.classList.add(\'certov\');','<div class="row"><button class="btn" id="f3ok">好棒！</button></div></div>`);\n ov.classList.add(\'certov\');')
rep(" $('#f3pa',ov).onclick=()=>{"," if($('#f3pa',ov))$('#f3pa',ov).onclick=()=>{")
# 6. 取消購買後按鈕要變回原樣（價格粗體、空格）；「購買前詢問」核准、兌換碼進來時，購買頁開著就重畫
rep("const bt=b.textContent;const all=$$('button',ov);","const bt=b.innerHTML;const all=$$('button',ov);")
rep("b.textContent=bt;b.classList.remove('busy')","b.innerHTML=bt;b.classList.remove('busy')")
rep("if(!had){toast('新的冒險打開了！');if(S.screen==='world')go('world')}","if(!had){toast('新的冒險打開了！');const so=document.querySelector('.overlay.s35ov');if(so&&!so.dataset.busy){so.remove();bought=1;shop()}else if(S.screen==='world'&&!so)go('world')}")
# 7. 沒有購買外掛時（正式版不會發生）也開到第二十章
rep("const APP_CH=5; // 第一階段免費：第一～五章","const APP_CH=20; // 第一～二十章永久免費")
