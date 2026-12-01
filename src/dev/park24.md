# MG 舊小遊戲每局變化＋規則修正（park24）—— 給別人看的介面說明
2026-11-28 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
複本 /home/claude/w/s7_park24（App 9172）。這份會隨進度更新。

## 0. 檔案
- mods/m9zt_park24.js：**由 qa/v24/park24/src/mk.py 從 qa/v24/park24/src/*.js 組出來**（要改請改 src 再跑 `python3 qa/v24/park24/src/mk.py`，它也會重寫 lines/p24.tsv）。
  src：00 共用、01 資料＋台詞、02 新美術、03 遊戲共用、10 郵差、20 火箭、30 回收、40 收銀台、50 水盆、60 小收集、70 禮物圖、75 掛鉤、80 規則（角色縮放）、90 樣式。
- patches/9i_park24.py：拿掉「亂猜會少寶石」、自由練習完成卡、郵差／火箭／收銀台的掛鉤、餵食題小動物不縮放。
- lines/p24.tsv（P24_ 開頭；已經有錄音的句子不列）。沒有破音字，所以沒有 p24_ssml.json。
- 樣張：qa/v24/park24/samples_park24.png（家長 11-28 已看過、通過）；補充樣張 qa/v24/park24/samples_park24_add.png（第一階段之後才加：白天的海邊背景、晚上的小星星、拿掉小行星；12-01 主對話轉達家長「可以」，通過）（node qa/v24/park24/src/sheet.js，用 rsvg-convert，不用開瀏覽器）。
- 測試：qa/v24/park24/test_park24.js（見第 7 節）。

## 1. 遊樂園禮物（A9 照這裡改 m8ta 的名稱；id 不變）
| 章-關 | id | game | 名稱（定案） | 內容 |
|---|---|---|---|---|
| 52-9 | ps_newletter | post | 郵差的愛心包裹 | 小小郵差每局有一個「愛心包裹」要送（題目說「這個包裹，要送到…」），送到了住戶打開，裡面是一樣小驚喜（生日蛋糕、小熊玩偶…）。剛拿到的第一局，第一封就是包裹 |
| 53-9 | rk_planet | rocket | 藍色的海王星 | 火箭多一個目的地「海王星」，剛拿到後第一次一定飛海王星 |
| 54-9 | rc_newbin | recycle | 舊衣回收箱 | 回收分類多一個「舊衣回收」桶（中等：第 4 個桶；困難：偶爾換掉鐵鋁罐），會出現舊衣服、舊洋裝、舊外套 |
- 圖：`G22.ART[id]`（getter，每次讀都是新的完整 64×64 svg，漸層 id 不重複），在 m9zt 的 70_gift。剪影 SIL 沒給，讓 m9zk 從 ART 自動做。
- `G22.SCR.post/rocket/recycle`、`G22.GAMENAME`：A9 在 m8ta 補；我這邊**不定義**。`G22.P24.NAME` 有三個名稱（給 A9 對照用）。
- 剛拿到（G22.st().fresh[id]）第一次進遊戲：開場多說一句（P24_pp_gift／P24_rk_gift／P24_rc_gift），然後清掉 fresh。

## 2. 每局怎麼變（學習內容不變）
- 小小郵差：社區（小鎮／森林／海邊／下雪的小村子，不跟最近兩局一樣）→ 背景、屋頂顏色、小裝飾（煙囪、花台、貝殼、屋頂積雪）；海邊用新畫的白天海邊背景（CHBG.p24beach，A24.beachBG；遊戲原本只有海底 sea 和晚上的湖 lake）。天氣：白天的背景（海邊）出大太陽、下雨＋鴿子的小雨傘、彩虹、起風；晚上的背景（小鎮、森林）只出下雨、起風、閃閃的小星星；下雪的村子就下雪。減少動態／流暢模式時雨滴、雪花、葉子停在畫面上不動（還看得到天氣）；住戶動物 18 種抽；路線（房子排一排／上坡／一高一低，底下的小路顏色跟著社區）；信封角落的小貼紙跟著天氣；信送到，房子上冒出信裡的東西（只是圖）。
- 火箭飛行：目的地（月亮、火星、木星、土星；海王星＝禮物）不跟最近兩局一樣；進度條終點、畫布右邊的星球跟著換；飛去月亮以外的星球時，拿掉 2.2 m9zc 放的「月亮表面」背景圖（回到原本的星空，飛月亮時再放回來）；背景飄過兩種「路上的東西」（人造衛星、彗星、流星，不會撞到；小行星拿掉了，跟要躲的隕石太像）；偶爾出現「彩虹星星」（吃到 +3）；到站卡左邊的火箭圖換成這一站的小驚喜圖，右邊多一句小知識。聽注音／聽字母仍用原本的 learned()（只出教過的）。
- 回收分類：場地（公園、海邊、廚房、教室）→ 淡淡的場地背景、小幫手（熊、烏龜、小貓、貓頭鷹）、東西優先從這個場地常見的挑；新東西：用過的吸管、零食包裝袋、洗乾淨的紙碗、舊書（＋2.x 的蘋果核、鐵罐…）；困難級 35% 把「玻璃類」換成新桶「紙容器」（那局才出鋁箔包、牛奶紙盒、紙碗）。開場多說「今天在○○做回收！」。
- 收銀台：店（水果店、麵包店、文具店、玩具店）、每題客人不同（24 種動物，畫面上有名字）；完成第 47 章以後：中等／困難 6 題裡有 1 題「50 元」（東西跟著店：大西瓜、蛋糕、故事書、小熊、足球；50、55、60、100 元；硬幣用 50、10、5 元）和 2 題「找錢」（客人付 10 元，買 5～9 元，找 1～5 元；帳單是「東西（價錢）→ 小 10 元硬幣＋找？元＋格子」，格子裡寫從價錢下一個數到 10，點一格放進一個 1 元、念 1、2、3，像第 47 章 change8；困難級格子不寫數字），簡單只有 1 題找錢（找 1～2 元）。第 47 章前跟原本一樣（10 元內）。
- 浮沉小水盆：每局 3 浮 3 沉，先出玩得最少的（V2.p24.fs.seen）；新東西：雞蛋（沉）、西瓜（浮）、葡萄（沉）、塑膠瓶蓋（浮）、迴紋針（沉）；每一樣答完都有一句小知識（字幕＋水盆下面的「小知識」卡），跟前一句用 pause 隔開。

## 3. 小收集（往 park23 的 `__P23.MORE` 加，存檔仍是 V2.p23.pk）
- 郵票：雨傘、雪花、海浪、大樹（＋愛心包裹郵票，有 ps_newletter 才有）
- 太空貼紙：火星、木星、人造衛星（＋海王星，有 rk_planet 才有）
- 環保小徽章：淨灘、紙盒、廚房小幫手（＋舊衣徽章，有 rc_newbin 才有）
- 小店貼紙：五十元、鉛筆、小熊、甜甜圈；水盆小玩具：青蛙、小救生圈、小水桶、小水車
- 結束時：如果這一局有「相關的」那一樣還沒拿到，就換成送它（例：飛到火星→火星貼紙、下雨→雨傘郵票、在海邊回收→淨灘徽章、有 50 元題→五十元貼紙）。

## 4. 存檔（V2.p24，每個小朋友一份；沒有＝照常玩）
```
V2.p24 = { pp:{last:社區, rc:[最近三局], wx:天氣, route:路線, n:局數}, rk:{last:星球, rc:[…], seen:{星球:次數}}, rc:{last:場地, rc:[…]}, ca:{last:店, rc:[…]}, fs:{seen:{東西:次數}} }
```

## 5. 規則修正
- 角色整體縮放：m9zt 的 80_rules 用同名 @keyframes 覆蓋。做法：接在 2.2 m9zc 那個「一直保持在 head 最後」的 `<style id="v22anim">` 的字後面（不自己再搶最後，兩個都搶會互相一直搬）；沒有 v22anim 時才自己加 style#p24rules。改了：chomp（樹上小松鼠吃東西）、dtw2／dtw2t（王子舞會公主轉圈、踮腳）、fromdoor（片尾王子從門口出來）、pg5bump（存錢小豬咚咚）、rtflap（房間窗外小鳥）、rfxsway（房間玩具玩偶）、yum（獎勵卡寵物吃點心）、flyin（蝴蝶題飛進來）、郵差房子進場（房子裡有住戶，pop→往上浮）；patch 9i 改餵食題小動物（#fpa）。
  掃描工具：qa/v24/park24/tools/kflast.py（看每個 keyframes「最後生效」的那一份）。其他還有 scale 的是按鈕、寶石、星星、泡泡、題目卡、硬幣，不是角色。
  只左右翻面（scaleX 1↔-1，看到的仍是正面，不會看到後腦勺）的轉圈保留：dspin、dtip、dtwirl、dm96star、mvspin、pkspin、pk6spin、pk6chase、pk6gl、x91spin、rmspin、rmpace、prtwirl、twirl2。
  寵物小屋 .pbig 的 phappy／pchomp／pjump 只用固定的 scale(var(--sc))（大小不變），2.2 已改成上下彈。舞會的 dorbP／dorbQ、跳舞題 mvclap／mvstomp／mvup、獎勵卡 spin、待機呼吸 hbBreathe 之前就改好了。
- 「亂猜會少寶石」：patch 9i 讓 gpOn 永遠 false，家長設定拿掉這個選項，說明頁那句拿掉（V2.gemPenalty 留著不刪，只是不看）。
- 自由練習完成卡：只念「練習完成了！好認真喔！」，念完或 1.7 秒後點任何地方就出獎勵（金色箭頭 .ld21nx 跟過關卡同一款）。

## 6. 改到 base 的地方（patch 9i；給合併的人看會不會跟別人撞）
郵差：`const bgk=`、`const res=`、`${ppHouse(...)}`、`L.innerHTML=ppLetter(...)`、`const q=nq||ppQ(h,mode)`、`const O=ppOrder(H)` 前、「送到了！謝謝郵差！」後。
火箭：draw() 的月亮那段包一層、背景星星後面、step() 位置更新後、finish() 的 h2 和 sayR、start()、出發那句、選單小字。
收銀台：coinsOf 多 50、`let ask=`、帳單畫完後、答對的字和那句（舊版、c90 版各一次）。
其他：gpOn、家長設定亂猜那段、說明頁、自由練習 levelDone 的結尾、餵食題 #fpa 的 animate。

## 7. 測試
- `flock -w 3600 /tmp/pw.lock node qa/v24/park24/test_park24.js <遊戲,…|all> <ipad|iphone|land|se> <局數>`（GIFT=1 三樣禮物都有；DIFF=hard）。截圖在 qa/v24/park24/shots/，結果 result_*.json。
- 測試掛鉤 `window.__P24`（pp()／rk()／rc()／ca() 這一局的狀態、allLines()）；強制：`window.__pp24force='snow'`、`__pp24wx`、`__rk24force='mars'`、`__rc24scene`、`__rc24paperc`、`__rc24clothes`、`__ca24shop`、`__ca24kinds=['change',…]`。

## 7b. 測試結果（11-28）
- 不開瀏覽器的邏輯檢查 `node qa/v24/park24/src/unit.js`：回收每個難度×有沒有禮物各 200 局（桶子、數量、每個桶子都有東西）、水盆 200 局（3 浮 3 沉、每一樣都有小知識）、收銀台第 30／47 章×三個難度（數字範圍、找錢 1～5、50 元題只有 50／55／60／100、選項不重複不為負）、郵差（包裹第一封、包裹題目）、台詞都在表裡 → 全過。
- 瀏覽器（flock）：五個遊戲 iPad 3 局（有禮物、開語音檢查）＋ iPhone、iPhone SE、手機橫放各 1 局：每局內容都有換（qa/v24/park24/result_full_*.json），沒有錯誤（只有連不到網路的宣傳檔），沒有東西超出畫面，裝置語音 0 次（沒錄音的句子只出字幕）。
- 規則 `test_rules24.js`：家長設定沒有「亂猜會少寶石」、舊存檔 gemPenalty=true 也不扣；自由練習完成卡 1.7 秒出金色箭頭、點一下出獎勵；改過的 10 個 keyframes 都不再有 scale（result_rules.json）。

## 8. 查證出處
- 回收：新北市環保局資源回收網常見問答 https://recycle.ntpc.gov.tw/Article/Index/category42 （舊衣可回收或投入舊衣回收箱；鞋子不是回收物；鋁箔包、紙餐具、紙碗要單獨收集，不跟廢紙混；塑膠吸管、衛生筷、洋芋片這類複合材質包裝袋是一般垃圾）。所以「舊衣回收」只放還能穿的衣服（不放鞋子、襪子），「紙容器」放鋁箔包、牛奶紙盒、紙碗。
- 星球：NASA Space Place（給孩子的官方頁）—— 火星紅色是因為土裡有生鏽的鐵 https://spaceplace.nasa.gov/all-about-mars/en ；土星光環是冰塊和石頭 https://spaceplace.nasa.gov/all-about-saturn ；海王星離太陽最遠、很多風、因為甲烷看起來藍 https://spaceplace.nasa.gov/all-about-neptune ；木星最大、很多衛星 https://spaceplace.nasa.gov/all-about-jupiter/en/ ；月亮沒有風雨所以腳印會留很久 https://van.physics.illinois.edu/ask/listing/1028 。沒有寫數字（不寫幾百萬年、幾顆衛星）。
- 浮沉：只寫「比水輕／重、裡面有空氣」這種一般說法，沒有寫密度數字。西瓜會浮、葡萄會沉：美國國家科學教師協會的課堂題 https://www.nsta.org/resources/watermelon-and-grape ；雞蛋在清水會沉、鹽水會浮：https://www.scienceworld.ca/resource/eggcellent-density/ （所以台詞限定「新鮮的雞蛋放進清水裡」）。

## 7c. 接手後重測（12-01）
- 從 src 重組 m9zt、p24.tsv 跟 11-28 的檔案一模一樣；`unit.js` 全過；重新建置。
- 11-28 最後改的收銀台「找錢」帳單版面（iPhone SE 喇叭蓋到格子）沒測過，這次補測：iPhone SE、手機橫放都不再重疊。
- 瀏覽器（flock）：五個遊戲 iPad 2 局（有禮物、開語音檢查）、手機橫放 1 局（困難、王子）、iPhone SE 1 局、iPhone 1 局（王子）→ 每局內容有換、沒有錯誤（只有連不到網路的宣傳檔）、沒有超出畫面、裝置語音 0 次。結果 qa/v24/park24/result_ipadg.json、result_landh.json、result_se.json、result_iphone.json，截圖 qa/v24/park24/shots/。
- 規則 test_rules24.js 重跑全過（/tmp/p24_rules2.txt 同 result_rules.json 格式）。
