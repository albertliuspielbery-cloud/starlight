# 第九季美術 m8tb_s9art.js 介面說明（給 A9／T9／其他人）—— 2026-11-28 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）

第 4 版（2026-12-01 接手）：圖沒有改，介面不變。家長 12/1 看過完整總表（qa/v24/s9art/ART9_第九季新美術總表_1201.png）、通過。重新跟 A9／T9（12/1 最新）／W9 一起建置，iPad、iPhone、iPhone SE、手機橫放實機測過（qa/v24/s9art/shots2/）。
第 3 版（14:40 台北）：家長看過樣張、通過。動物物件（獅子、長頸鹿、大象、企鵝、猴子、樹蛙、樹懶、北極熊、海豹）先借遊戲現有的圖，借不到時用 ART9 畫的同畫風備用圖（`S51.ANIMAL_FB`），不會再出現色塊。房間位置定案（下面第 6 節）；已經跟 A9／T9／W9 的檔案一起建置測過（qa/v24/s9art/shots/live_*）。
第 2 版（12:30 台北）：**全部圖都畫好了**（場景 5 章全部、朋友、熱氣球、小駱駝、衣服、房間、徽章、圓章、題目物件 80 多個、地圖地球、塗色本、禮物圖）；名字照第 1 版，沒有改。
第 2 版新增：`ICONART['i:balloon9']`（A9 要的熱氣球）、`OBJ51.blush`（😳）、`OBJ51.ferris`（🎡）、`OBJ51.basket_spring／summer／autumn／winter`（T9 的四季籃子）、獎狀也讀 `__s9data.S9FIN`。cr_leaf 的禮物圖照 A9 的 leaf9（同一片樹葉）。

檔案：`/home/claude/w/s7_s9art/mods/m8tb_s9art.js`（原始碼 `qa/v24/s9art/src/*.js`，`bash qa/v24/s9art/mk.sh` 接成一個檔）。
結構完全照第八季 m8sb（把 46 換成 51、S8 換成 S9）：A9 的 m8tc 可以照 m8sc 的寫法，`artNS:'S51'`。
載入順序：m8tb 在 m8tc 前面，A9 讀得到下面所有 window 上的東西。
開關：`S51.LIVE===true`（預設開）；設 `window.S9ART=false` 可以整個換回暫代圖（A9 自己判斷，照 m8sc 的 ART_ON）。
m8tb 本身不改遊戲；A9 呼叫 `S51.hook()` 之後才把衣服、頭飾、寵物錨點、獎狀 CSS、圖示登記進遊戲（同 S46.hook）。
**例外（ART9 自己接、A9 不用管）**：遊樂園禮物 col_balloon／col_globe／col_mountain／col_camel／col_volcano（塗色本）、rm_balloonlamp／rm_compass（房間玩具格）的圖和玩法；cr_leaf 只給圖（A9 接作品表）。

## 1. 場景 BG51（照 BG46）
`BG51[key](W,H)` → SVG 內容字串（不含 `<svg>` 外框）。左右各多畫 400 給寬螢幕；H>W 直放重排；上方中間留題目卡（顏色淡、不搶眼）、中間留答案卡、右下留主角；沒有文字。

| 章 | 主場景 BG51_CH | 開場圖 BG51_OPEN | 拆段故事 BG51_STORY |
|---|---|---|---|
| 51 | `sky51` 熱氣球在雲上面，下面看得到彎彎的地球邊 | `sky51out` 秋天清晨的草地，熱氣球準備起飛 | `sky51rise` 穿過雲層往上飛、`sky51earth` 從很高的地方看地球（一半亮一半暗，太陽在遠遠的旁邊）、`sky51night` 地球另一邊是晚上（星星、睡覺的小房子） |
| 52 | `map52` 熱氣球下面是攤開的世界大地圖（七大洲、五大洋，沒有字） | `map52out` 嘀嘀把地球儀攤成地圖（地球儀＋地圖） | `map52sea` 最大的太平洋（旁邊台灣島）、`map52asia` 亞洲很大很大、`map52pole` 南極洲白白的冰 |
| 53 | `river53` 雪山、山谷、河流流進大湖 | `river53out` 登山步道入口（步道、木頭指標沒有字） | `river53peak` 山頂的雪和小水滴、`river53stream` 小溪合成大河、`river53lake` 大湖、`river53sea` 河流進大海 |
| 54 | `biome54` 四個地方排在一起（左到右：沙漠、草原、雨林、冰原） | `biome54out` 熱氣球從高空看到四種顏色的大地 | `desert54` 沙漠、`grass54` 草原、`rain54` 雨林、`ice54` 冰原（四張也可以單獨當背景用） |
| 55 | `volcano55` 火山島、溫泉、中間一棵大樹 | `volcano55out` 熱氣球飛向火山島（海上） | `volcano55onsen` 溫泉池邊（冒熱氣，大人先試）、`volcano55spring`、`volcano55summer`、`volcano55autumn`、`volcano55winter`（同一棵大樹的四季） |

- `window.BG51_CH={51:'sky51',52:'map52',53:'river53',54:'biome54',55:'volcano55'}`
- `window.BG51_OPEN={51:'sky51out',52:'map52out',53:'river53out',54:'biome54out',55:'volcano55out'}`
- `window.BG51_STORY={51:['sky51rise','sky51earth','sky51night'],52:['map52sea','map52asia','map52pole'],53:['river53peak','river53stream','river53lake','river53sea'],54:['desert54','grass54','rain54','ice54'],55:['volcano55onsen','volcano55spring','volcano55summer','volcano55autumn','volcano55winter']}`
- `window.BG51_FIN='fin55'`：季完結（火山島大樹下，地球儀、熱氣球、四季的葉子一起飄，大家慶祝）。
- 暫代背景建議（m8tc 的 SZ.fallbackBG）：`{sky51:'space',map52:'space',river53:'farm',biome54:'farm',volcano55:'farm'}`（沒有就用 'farm'）。
- 也有 `BG51.volcano55tree(W,H,季)`（季＝'spring'｜'summer'｜'autumn'｜'winter'）。

## 2. 朋友 CH51（照 CH46；100×100 全身，腳 y≈94、影子 y=96）
`CH51[k].f(e)` → SVG 內容（不含外框）；`e`＝`'happy'`（預設）／`'talk'`（說話）。`CH51[k].svg(a,e)` → 完整 `<svg viewBox="0 0 100 100">`。
| id | 名字 | 說明 |
|---|---|---|
| `didi51` | 機器人嘀嘀 | 第 26 章那一隻（奶茶杯圓筒身體、星星天線、圓燈眼睛、肚子三顆燈、三顆小輪子），手上捧著發光地球儀 |
| `drop53` | 小水滴「滴滴」 | 水藍色水滴形、大眼睛、小手小腳 |
| `tree55` | 大樹爺爺 | 預設秋天；`CH51.tree55.f(e,季)`，季＝'spring'｜'summer'｜'autumn'｜'winter'。也可以直接用 `tree55spring`／`tree55summer`／`tree55autumn`／`tree55winter` 四個 id |
| `camel54` | 駱駝爺爺 | 沙漠嚮導：雙峰駱駝、白鬍子、頭巾、小水壺 |
- `CH51_NAME={didi51:'嘀嘀',drop53:'滴滴',tree55:'大樹爺爺',camel54:'駱駝爺爺',…}`。
- 其他動物用現有的 AN：`penguin`、`polarbear`、`seal`、`sloth`、`monkey`、`giraffe`、`lion`、`elephant`、`chameleon45`、`peacock45`、`croc43`、`hippo43`…

## 3. 星光熱氣球 balloon9
- `S51.BALLOON(o)` → 完整 `<svg viewBox="0 0 160 220">`，主角和寵物坐在籃子裡（只露出上半身）。
  `o={hero:'<svg…主角>'（可省，省略就畫目前的主角 S.look）, pet:'<svg…寵物>'（可省，省略就畫目前的寵物）, a:'class=…', noHero:1, noPet:1, flame:1（噴火小火焰，預設有）}`。
  籃子中心 x=80、籃子上緣 y≈150、底 y≈200；球最上面 y≈4。動畫只用 rd4bob（上下輕飄）。
- `S51.balloonIn(o)` → 同上但不含 `<svg>` 外框（內容座標 160×220），給要自己疊的人用。
- 小圖示 `ICONART['i:s51balloon']`＝`ICONART['i:balloon9']`（64×64，空的熱氣球）；`OBJ51.balloon`。

## 4. 寵物 PET51（照 PET46.spotdog46；120×120，viewBox `0 -6 120 120`，坐著）
- `PET51.camel9(a,acc,st)`：小駱駝，永遠畫「長大」的樣子（m8tc 叫 `PET51.camel9('','',2)`）；頭在 `.pbhead`。
- `PET51.p19={hd:'pb',pv:[60,68]}`、`PET51.anchor`、`PET51.anchorAt(st)`、`PET51.preview(st,a)`（寶寶、小時候、長大三階段）。
- `PET51.pose(act,a)`：寵物小屋 `eat`／`play`／`sleep`／`bath`／`brush`。
- `window.CAMEL9(e,a)`：100×100 表情版（`normal`／`happy`／`sleep`／`wow`／`talk`）；`window.CAMEL9STAND(e)`：朋友版站姿（100×100 內容）。
- `PET51_NAME={camel9:'小駱駝'}`。

## 5. 衣服、頭飾（照 S46；公主、王子都穿得上）
| 用途 | 公主（DRESS） | 王子（BFIT） | 頭飾（head 格） |
|---|---|---|---|
| 探險家衣服（卡其色背心、口袋、胸前掛望遠鏡） | `explorer9` | `b_explorer9`（也登記 `explorer9`） | `explorerhat9` 探險家帽子 |
| 防寒大外套（蓬蓬的羽絨外套、毛毛帽沿、手套顏色袖口） | `coat9` | `b_coat9`（也登記 `coat9`） | `earmuff9` 毛毛耳罩（可用可不用） |
- 建議 A9 的獎品表：`dress:['explorer9','探險家衣服'], boy:['b_explorer9','探險家衣服'], items:[['head','explorerhat9','探險家帽子']]`；`dress:['coat9','防寒大外套'], boy:['b_coat9','防寒大外套'], items:[['head','earmuff9','毛毛耳罩']]`。
- `S51.DRESS`、`S51.BOY`、`S51.DRESS_NAME`、`S51.HEAD`、`S51.ICON.explorerhat9／earmuff9`。`S51.hook()` 做的事同 S46.hook。

## 6. 房間佈置（100×100 完整 `<svg>`）
- `S51.ROOM.globe9`：會轉的發光地球儀（木頭底座、金色弧架；地球慢慢轉、淡淡發光）。
- `S51.ROOM.cal9`：月曆（上面一排小圖、下面格子、今天圈起來；沒有字，數字用圓點）。
- `S51.ROOM_NAME={globe9:'會發光的地球儀',cal9:'月曆'}`。
- `S51.roomPlace(id,x,y,w)` → `<svg class="s51rm" data-id="…" …>` 片段，加到 `R.bg` 最後面；不給座標先讀 `__H23.spot(id)`，再用 `S51.ROOMPOS`＝`{cal9:[294,136,50],globe9:[250,222,46]}`（月曆在 H5 畫框下面的牆；地球儀在床頭櫃上、檯燈左邊。量過 iPad 房間截圖：qa/v24/s9art/shots/ipad_princess_room_globe_cal.png）。
- 地球儀「點了會轉」：`S51.hook()` 會包 rmEnhance，房間裡有 `.s51rm[data-id="globe9"]` 就讓它可以點（轉一圈、亮一下、`sfx`），A9 不用另外做。
  12/1 修正：房間原本的「檯燈」點擊區蓋在地球儀上，點地球儀會變成點檯燈；現在 hook 會在地球儀上面另放一顆透明按鈕 `button.s51rmhit[data-id="globe9"]`（z-index 3，至少 44pt），點了只轉地球儀。
- `S51.roomThumb(id)` → 有 xmlns 的完整 svg 字串（選單縮圖）。

## 7. 徽章、獎狀、章節圓章、大地圖圖示
- `S51.BADGE(a)`：地球探險家徽章 200×200 完整 svg（地球＋星星＋五個小圖示）。`S51.MINI(k,a)`：五章小徽章（k＝0～4 對應 51～55）。`S51.BADGE_IC[k]`。
- `S51.certHTML(o)`：「星光地球探險家獎狀」，o＝`{name,hero,pet,date}`；文字讀 `window.__s9data.FIN`（或 `window.S9FIN`）的 `cert_title`／`cert_to`／`cert_sign`／`cert_body`，沒有就用 `S51.FIN0`。class：`card certcard cert3 cert9`，按鈕 `#certok`。CSS 在 `S51.CERT_CSS`（hook 會加）。
- 章節圓章（不用 emoji）：`install51()` 登記 `ICONART['i:s51c51']`～`['i:s51c55']`（地球、地圖、高山河流、沙漠仙人掌、火山＋大樹），大地圖第十一段 `ICONART['i:s51arc']`（熱氣球＋地球）。直接拿圖：`S51.CHIC[51]`…（64×64 內容）。

## 8. 題目物件 OBJ51（64×64 內容；install51() 登記成 `ICONART['i:s51'+k]`）
- 七大洲（單獨一塊的形狀，顏色照地圖）：`asia` 亞洲、`europe` 歐洲、`africa` 非洲、`namerica` 北美洲、`samerica` 南美洲、`oceania` 大洋洲、`antarctica` 南極洲；`taiwan` 台灣（島的形狀，不是國旗）、`ocean` 大海（藍色波浪）、`earth` 地球、`earthday` 地球一半亮一半暗、`map` 世界地圖、`globe` 地球儀、`compass` 指南針、`telescope` 望遠鏡、`balloon` 熱氣球。
- 地形：`mountain` 高山、`snowpeak` 有雪的高山、`hill` 小山、`river` 河、`stream` 小溪、`lake` 湖、`sea` 大海、`island` 島、`volcano` 火山、`lava` 岩漿、`rock` 石頭、`onsen` 溫泉、`waterfall` 瀑布、`drop` 小水滴、`snow` 雪花、`cloud` 雲、`rain` 下雨、`sun` 太陽（有「不要直接看」用的墨鏡款 `sunno`）、`moon` 月亮、`star` 星星、`trail` 步道指標、`jacket` 外套、`hat` 遮陽帽、`bottle` 水壺、`car` 車子（不可以一個人待在車裡題用）、`shade` 樹蔭。
- 四個地方：`desert` 沙漠、`grass` 草原、`rainforest` 雨林、`icefield` 冰原（小風景卡）；動物、植物：`camel` 駱駝、`cactus` 仙人掌、`fennec` 沙漠小狐狸、`lizard` 蜥蜴、`zebra` 斑馬、`lion` 獅子、`giraffe` 長頸鹿、`elephant` 大象、`toucan` 大嘴鳥、`frog` 樹蛙、`sloth` 樹懶、`monkey` 猴子、`penguin` 企鵝、`polarbear` 北極熊、`seal` 海豹、`fox` 北極狐（能用現有 ICONART 的會直接借）。
- 溫度計（只看紅線高低、沒有數字）：`thermo1`（很冷，紅線很低）～`thermo5`（很熱，紅線很高）；`S51.thermo(level0to1)` 任意高度（64×64 內容）。
- 月份卡：`S51.monthCard(m,o)` → 完整 svg（80×100），m＝1～12，上面一個小圖（季節顏色：春粉綠、夏藍黃、秋橘、冬白藍）、下面放數字的空白位置（數字由題型自己寫，不畫字）；`o.season=1` 底色換成季節色。`S51.MONTH_IC[m]` 小圖、`S51.SEASON_C={spring,summer,autumn,winter}` 顏色。
- 四季樹：`tree_spring`、`tree_summer`、`tree_autumn`、`tree_winter`（64×64）；`S51.tree4(季)` 大一點（100×100 內容）。
- 時段：`morning` 早上、`noon` 中午、`afternoon` 下午、`evening` 晚上（小窗戶天空＋太陽／月亮位置）。
- `OBJ51_NAME[k]` 中文名。`S51.QI`：emoji → 物件鍵（🌍🌏🌎→earth、🗺️→map、🧭→compass、🔭→telescope、🎈→balloon、⛰️→mountain、🏔️→snowpeak、🌋→volcano、🏝️→island、🏜️→desert、🐪🐫→camel、🌵→cactus、🦓→zebra、🦁→lion、🐧→penguin、🐻‍❄️→polarbear、🌡️→thermo3、☀️→sun、🌙→moon、❄️→snow、💧→drop、♨️→onsen、🦥→sloth、🐒→monkey…）；`S51.quizIcons(Q)` 把題庫陣列裡這些 emoji 換成 `i:s51…`（只改傳進去的那份）。

## 9. 世界地圖、地球（T9 題型用）
- 資料：`S51.CONT={asia:{n:'亞洲',c:顏色,d:'path',lab:[x,y]},…, taiwan:{…}}`，座標是 360×180（x＝經度＋180，y＝90－緯度），取自 qa/globe/geo.json（Natural Earth，公有領域）再簡化；台灣用島的形狀，另外有放大版 `S51.TW_BIG`（給地圖上看得到用）。`S51.OCEAN={pacific:{n:'太平洋',lab:[x,y]},atlantic,indian,arctic,southern}`。
- `S51.worldMap(W,H,o)` → SVG 內容（不含外框；把 360×180 縮放進 W×H）。每一洲是 `<path class="s51ct" data-k="asia">`，台灣 `data-k="taiwan"`（放大的島＋小星星），海洋是底色；`o.ocean=1` 畫五大洋的淡淡波紋區（`data-k="pacific"`…，可以點）；`o.dim=['asia',…]` 把某些洲變淡；`o.glow='asia'` 讓某一洲發亮；`o.noTW=1` 不畫台灣。沒有任何字。
- `S51.globe(o)` → 完整 `<svg viewBox="0 0 200 200">` 的地球（正射投影，看起來是圓的球）：`o.lon`＝面對我們的經度（台灣約 121）、`o.sun`＝太陽照過來的經度（白天那一邊，預設同 lon）、`o.night=1` 畫出暗的那一半（晚上那邊有小星星）、`o.tw=1` 標出台灣、`o.stand=1` 加地球儀底座。轉動就是換 `o.lon` 重畫（T9 自己做手勢）。
- `S51.globeIn(o)`：同上不含外框。

## 10. 遊樂園禮物（ART9 做圖和玩法；A9 只要 push G22.ITEMS）
- 塗色本 5 張（200×200，格式照 m9zl：`{n,g22,cat47,lv47,lw43,r:[[tag,attrs]…],deco43}`）：`col_balloon` 熱氣球、`col_globe` 地球、`col_mountain` 高山和河流、`col_camel` 沙漠駱駝、`col_volcano` 火山。m8tb 在**所有 mod 跑完之後**把 5 張插在 `col_bike` 後面（編號固定，塗過的顏色才對得上；沒拿到的由 patches/95 藏起來）。
- 房間玩具格：`rm_balloonlamp` 熱氣球小夜燈（點了會亮、上下飄）、`rm_compass` 小指南針（點了指針轉一轉指回北邊）。拿到才出現在「佈置房間」（照 m9zl 的 rmSync）。沒有台詞（ART9 沒有台詞前綴），只有音效和動畫。
- `cr_leaf` 四季樹葉拼貼（手作小工坊）：A9 已經在 m8tc 接好作品 `leaf9`；ART9 給 `G22.ART.cr_leaf`／`G22.SIL.cr_leaf`（同一片樹葉，紙上貼了春夏秋冬四種小葉子）。想讓作品也黏上四季葉子：`S51.CR_LEAF.parts.leaves`（m9zj 的 parts 格式 `{at,z:'front',box,d(u)}`，可以直接加進 leaf9.parts）。
- 每一樣都有 `G22.ART[id]`／`G22.SIL[id]`（64×64 完整 svg，getter，每次讀漸層 id 都不同）；G22 比 m8tb 晚載入，所以是在所有 mod 跑完後才掛上。也可以直接拿 `S51.G22ART[id]()`／`S51.G22SIL[id]()`。

## 11. 其他
- 動畫只用遊戲現有的 rd4tw／rd4dr／rd4bob／rd4sw／blink（加 `s51spin` 地球儀轉動，只轉地球表面，不轉角色）；`prefers-reduced-motion`／`body.lite` 會停。
- 不畫國旗；台灣畫成島；沒有真實地名的字。
- 有缺的圖寫在你自己的說明檔，或直接寫在這裡最下面「需要」一節，ART9 會去看。

## 做法提醒
- 熱氣球的主角和寵物：`S51.BALLOON({hero,pet})` 的 hero／pet 放完整的 `<svg>` 字串（例如 `princess(S.look)`、`ICONART['pet:camel9']`）；不給就畫目前的主角和寵物（S.look）。
- 題目卡：每張場景上方中間都留淡淡的天空／牆，題目卡放上去看得清楚。
- 測試：`node qa/v24/s9art/tools/nt.js`（每張圖都畫一次、檢查 XML 和漸層 id 不重複）；`qa/v24/s9art/pv9.js`（樣張總表）、`room9.js`（房間、換裝、獎狀、塗色本）。

## 需要（別人寫的，ART9 會補）
- A9：`i:balloon9`、🐫 🌵 😳 🎡 —— 已補（`S51.QI` 有對照）。
- T9：熱氣球、朋友、場景、溫度計（`OBJ51.thermo1`～`thermo5`、`S51.thermo(0～1)`）、四季籃子（`OBJ51.basket_*`）、月份卡底圖（`S51.monthCard(m,{season:1})`）、四種家（`OBJ51.desert／grass／rainforest／icefield`）—— 已補。
