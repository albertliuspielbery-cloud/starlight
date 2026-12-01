# 2.4 共同約定（所有代理都照這份；2026-11-28）

## 誰做什麼
| 代號 | 工作 | 複本（App 埠號） | 你的檔案（只能新增這些） | 給別人看的說明檔 | 台詞前綴 |
|---|---|---|---|---|---|
| A9 第九季內容 | 第 51～55 章資料、關卡表、故事、題庫、接進遊戲（大地圖第十一段、獎狀、獎品、房間、衣服、寵物接線）、故事屋 2 本新書、季完結 | s7_s9data（9112） | dev/s9_data.py、dev/gen_s9.py、dev/check_s9.py、dev/lines_s9.py、dev/notes9.md、mods/m8ta_s9data.js、mods/m8tc_s9logic.js、mods/m8th_books9.js、patches/9e_s9_totals.py | dev/levels9.md | S9_、S9B_ |
| ART9 第九季美術 | 第 51～55 章場景、角色、寵物小駱駝、衣服、房間佈置、章節圓章、獎狀徽章、題型用的圖 | s7_s9art（9132） | mods/m8tb_s9art.js（原始碼放 qa/v24/s9art/src） | dev/art9_api.md | （沒有台詞） |
| T9 第九季題型 | 新題型、每關動手題、第 10 關大冒險關、遊樂園新遊戲「世界大拼圖」 | s7_s9types（9122） | mods/m8te_learn9.js、mods/m8tf_quest9.js、mods/m8tg_puzzle9.js、patches/9f_puzzle9.py | dev/types9.md | S9L_、S9Q_、PZ9_ |
| W9 描寫筆順 | ㄞ ㄟ ㄠ ㄡ、小寫 l～s 的描寫資料（要先給家長確認） | s7_write9（9142） | mods/m8td_write9.js | dev/write9.md | S9W_ |
| BATH 浴室 | 「我的家」浴室動手玩：刷牙、洗澡（含洗頭）；寵物也可以洗；查證國健署／衛福部 | s7_bath（9152） | mods/m9zr_bath24.js、patches/9g_bath24.py | dev/bath24.md | BT24_ |
| H40 舊章動手玩 | 第 1～40 章第 1～9 關每關換一題動手玩（沿用 2.2 的 8 種動手題） | s7_hands40（9162） | mods/m9zs_hands24.js、patches/9h_hands24.py | dev/hands24.md | H24_ |
| MG 舊小遊戲與規則 | 郵差、火箭、回收、收銀台、水盆每局變化；角色整體縮放改掉；拿掉「亂猜會少寶石」；自由練習完成卡套 2.1 改法 | s7_park24（9172） | mods/m9zt_park24.js、patches/9i_park24.py | dev/park24.md | P24_ |
| ARTF 舊畫面美術 | 答案卡 emoji 換畫的圖 30 種；大地圖第 26～45 章 12 個 emoji 圓章；第 1～11 章場景補畫；故事屋繪本內頁 | s7_art24（9182） | mods/m9zu_icons24.js、mods/m9zv_art24.js（原始碼 qa/v24/art24/src） | dev/art24.md | （沒有台詞） |
| UI 版面 | 手機直放重排、字幕框統一成 2 種 | s7_ui24（9192） | mods/m9zw_ui24.js、patches/9j_ui24.py | dev/ui24.md | U24_ |
| VO 語音 | 第 1～50 章、遊樂園、自由練習、故事屋全面找「會用到裝置語音」或「沒錄音」的地方，修程式、列補錄清單 | s7_vo24（9202） | mods/m9zx_vo24.js、lines/vo24_fix.tsv | dev/vo24.md | VO24_ |

（主對話最後會把大家的檔案合進主工作區，版本號 5.8.0、App 2.4。）

## 第九季 id（A9、ART9、T9、W9 都照這個名字）
- 大綱：/home/claude/w/brief/v24/s9_outline.md（照它做，章名、注音、英文、數學、生活常識、要避開的重複都在裡面）。
- 場景：sky51（熱氣球上、雲上面看地球）、map52（熱氣球上看世界地圖）、river53（雪山、山谷、河流、大湖）、biome54（四個地方：desert54 沙漠、grass54 草原、rain54 雨林、ice54 冰原，可以是同一張圖的四個分區或四張小背景）、volcano55（火山島、溫泉、一棵會變四季的大樹）。結構照第八季 m8sb：BG51.xxx(W,H)、BG51_CH、BG51_STORY、BG51_OPEN、fin55。
- 角色（CH51[k]，100×100 全身，腳 y≈94）：didi51 機器人嘀嘀（第 26 章就有的那一位，畫成同一隻的全身版，去找現有畫法照著畫）；drop53 小水滴「滴滴」；tree55 大樹爺爺（四季會變：spring／summer／autumn／winter 四種樣子）；camel54 駱駝爺爺（沙漠的嚮導）。其他用現有動物（企鵝、北極熊、樹懶、長頸鹿、斑馬…找現有 ICONART／角色）。
- 熱氣球：balloon9（主角和寵物坐的星光熱氣球，章節地圖和大冒險關都用）。
- 寵物：camel9 小駱駝。衣服：explorer9（探險家帽子＋望遠鏡）、coat9（防寒大外套）。房間：globe9（會轉的發光地球儀）、cal9（月曆）。徽章：地球探險家徽章。
- 獎狀：「星光地球探險家獎狀」。
- 第九季資料放 window.__s9data（A9）；美術放 window 上的 S51／BG51／CH51／PET51／OBJ51…（ART9，照 m8sb 把 46 換成 51）。
- 地圖、大洲形狀：可以用 qa/globe/geo.json（地球儀用的資料）簡化；不畫國旗，台灣用島的形狀。

## 題型代碼（A9 寫進關卡表；T9 實作；格式定了就不改，要加新的寫進 dev/types9.md）
- `spin9:<地方>` 轉轉地球：轉動地球儀，讓題目說的地方變白天或晚上（台灣、另一邊）。
- `find9:<目標>` 地圖找一找：在世界地圖上點出台灣、最大的海（太平洋）、最冷的洲（南極洲）、最大的洲（亞洲）……
- `home9:<set>` 送動物回家：把動物拖到沙漠、草原、雨林、冰原。
- `month9:<set>` 月份排排站：月份卡排順序、分到春夏秋冬（一般級不考背）。
- `tall9:<set>` 比高矮長短、三到五個排順序（山、河）；`temp9:<set>` 比冷熱（只看溫度計紅線高低）；`chart9:<set>` 圖示圖表。
- `land9:<目標>` 熱氣球降落在對的地方。
- `pin9:<詞>`（或沿用 pin8）拼拼看：ㄞ ㄟ ㄠ ㄡ 的拼讀（ㄅㄞˊ 白、ㄇㄞˇ 買、ㄏㄞˇ 海、ㄅㄟˇ 北、ㄈㄟ 飛、ㄏㄟ 黑、ㄍㄠ 高、ㄉㄠˇ 島、ㄇㄠ 貓、ㄏㄡˊ 猴、ㄍㄡˇ 狗、ㄓㄡ 洲）；`tone8:` 可沿用。
- `clock9:<時>:<分>` 時鐘＋早上中午下午晚上順序（困難級才幾點幾分，5 分鐘一格）。
- `quest9:<章>` 第 10 關大冒險關。
- 現有題型照舊可用：`write:ㄞ:1..3`、`write:l:1..3`（W9 的資料）、`quiz:<tag>`（A9 的三選一題庫）、`R:...`、`low8:`、`case8:`、`pin8:`、`tone8:`、`okno8:`、2.2 的 h22 動手題。

## 遊樂園禮物（第 51～55 章第 3、6、9 關第一次過關送；A9 寫資料，T9／BATH／MG 做自己的物品）
照 mods/m9zk_g23data.js 的做法：A9 在 mods/m8ta_s9data.js 裡把 15 樣 push 進 G22.ITEMS（或另開 A9 自己的檔案），各物品的圖放 G22.ART[id]／G22.SIL[id]（64×64）。建議（A9 可以調，寫在 dev/levels9.md）：
| 章-關 | id | 遊戲 | 名稱 | 誰做圖和玩法 |
|---|---|---|---|---|
| 51-3 | col_balloon | coloring | 熱氣球的塗色圖 | ART9 |
| 51-6 | rm_balloonlamp | room | 熱氣球小夜燈（房間） | ART9 |
| 51-9 | bt_duck | bath24 | 浴缸小鴨 | BATH |
| 52-3 | col_globe | coloring | 地球的塗色圖 | ART9 |
| 52-6 | rm_compass | room | 房間的小指南針 | ART9 |
| 52-9 | ps_newletter | post（郵差） | 郵差的新信件 | MG |
| 53-3 | col_mountain | coloring | 高山和河流的塗色圖 | ART9 |
| 53-6 | bt_toothbrush | bath24 | 恐龍牙刷 | BATH |
| 53-9 | rk_planet | rocket（火箭） | 火箭的新星球 | MG |
| 54-3 | col_camel | coloring | 沙漠駱駝的塗色圖 | ART9 |
| 54-6 | pz_penguin? | puzzle9 | 世界大拼圖的新動物 | T9 |
| 54-9 | rc_newbin? | recycle（回收） | 回收的新東西 | MG |
| 55-3 | col_volcano | coloring | 火山的塗色圖 | ART9 |
| 55-6 | bt_bubble | bath24 | 泡泡沐浴（彩色泡泡） | BATH |
| 55-9 | cr_leaf | craft（手作小工坊） | 四季樹葉拼貼 | ART9（圖）＋A9（接到 craft23 的作品表，看 mods/m9zj_home23.js） |
（「?」的名稱由做的人決定後寫進自己的說明檔，A9 照著改資料。）

## 浴室（BATH）和房間
- 新畫面叫 `bath24`，放在遊樂園「我的家」區（看 mods/m9zj_home23.js 和遊樂園四區的做法）。不鎖章節（跟手作小工坊一樣），做完一次給寶石（每天第一次 3 顆、之後 1 顆）。
- 畫洗澡一定要得體：**不可以畫出身體**，主角洗澡時只露頭和肩膀、下面全是厚厚的泡泡或浴缸邊；洗頭用頭上的泡泡帽表現；或改成幫寵物洗、主角做步驟卡。穿浴袍、睡衣可以。

## 檔案順序提醒
mods 照檔名排序接在主程式最後：m8t*（第九季）在 m8s*（第八季）之後、m9* 之前；m9zr～m9zx 在 m9zq 之後、m9zz_vowait 之前。patches 9e～9j 在 9d 之後。
