# 2.8 共同約定（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）

| 代號 | 工作 | 複本（App 埠號） | 你的檔案（只能新增這些） | 說明檔 | 台詞前綴 |
|---|---|---|---|---|---|
| PET28A 寵物系統＋9 隻 | (1) 盤點寵物在哪些畫面會移動（地圖跟著主角、房間、寵物小屋、浴室、首頁等），哪裡現在是整張滑動或 scaleX(-1) 瞬間翻面；(2) 做共用的「走路／轉身」系統：每隻寵物一份部位定義（腳、身體、頭、尾巴、翅膀／鰭），從 petSVG 一處產生可動的 SVG；走路＝腳交替踏步＋身體上下 2～3px＋尾巴耳朵跟晃；轉身＝頭先轉、身體跟上、中間一格斜側（不能露後腦勺、整隻不放大縮小，不用整張 scaleX 翻面當主要轉身）；停下來回到 2.7 n27k 的眨眼搖尾巴；(3) **UTC 16:15 前**把介面寫成 dev/pet28api.txt（PET28B 照它做另外 17 隻），並先完成 puppy、kitty、unicorn 三隻樣張；(4) 再做 fox、moonrabbit、owlet、penguin、swan、dolphin；(5) 接到所有會移動的畫面 | s7_peta（9452） | mods/n28a_petrig.js、n28b_pets9.js、patches/9w_pet28.py | dev/pet28a.txt、dev/pet28api.txt | P28_ |
| PET28B 其他 17 隻 | ITEMS 裡 slot==='pet' 除了 PET28A 那 9 隻以外的全部（piggy、fawn、dino、dragon、bluebird、teddy、frogprince、pigeon、pupshiba、leopardcat、cloudy、stardrake、squirrel31、sloth36，以及 2.3 之後加的寵物，用程式列出來對清單）。先讀 petSVG 每隻怎麼畫、把腳和身體拆開的方法先準備好；UTC 16:15 後照 /home/claude/w/s7_peta/dev/pet28api.txt 做部位定義（還沒寫好就先看 s7_peta/mods/n28a_petrig.js 的進度，或 SendMessage 問主對話）。測試時把 s7_peta 的 n28a_petrig.js 複製到自己複本 | s7_petb（9462） | mods/n28c_pets17.js | dev/pet28b.txt | （沒有台詞） |
| HOME28 首頁優化美化 | (1) 先把首頁（選主角後進入的主畫面，含標題「星光 小冒險」、繼續冒險、玩過了、換裝間、遊樂園、家長專區、寶石、寵物和主角站的地方）在 iPhone 390×844、iPhone 440×956、iPad 1180×820、手機橫放各截圖，列出版面問題；(2) 畫面美化：白天版（藍天、陽光、彩虹、雲上的星光城堡、陽光裡閃的星星光點和光芒，白天也有星光）、黃昏版（橘粉天空、第一顆星）、晚上版（保留現在的星空但更精緻），照手機時間自動換（6～16 白天、16～18 黃昏、其他晚上）；(3) 版面優化：「繼續冒險」最明顯、按鈕大小一致、下面一排按鈕不擠、主角和寵物站在地上不浮空、文字和背景對比夠；(4) 開始選主角畫面、家長專區入口一起看一下別跟新首頁打架。標題字、主角、城堡都用遊戲現有的畫法和字型。**UTC 17:00 前**交白天／黃昏／晚上三張樣張＋改前改後對照 | s7_home28（9472） | mods/n28d_home.js、patches/9x_home28.py | dev/home28.txt | H28_ |

主對話管 cfg.json（6.2.0、App 2.8）。不要改別人的 n2x 檔；真的必要就在回報寫清楚。
寵物動作規則：動作小、可愛、iPhone 上流暢（同時很多隻只讓最大的 8 隻走路動畫，其他停在站姿）；prefers-reduced-motion 和 body.lite 時不走路動畫（位置照樣移動）；漸層 id 唯一。

| 代號 | 工作 | 複本（App 埠號） | 你的檔案 | 說明檔 | 台詞前綴 |
|---|---|---|---|---|---|
| FX28 配件效果 | 主角身上的配件加小效果，只動配件那一塊，主角整體不動：head 頭飾 16、ear／neck／clip／wrist 飾品、hair 髮飾（皇冠寶石閃光、反光掃過）；shoe 鞋子 11（主角走路時腳下小亮點，玻璃鞋、星星鞋閃）；back 背後 11（翅膀輕拍、披風擺動）；prop 手上道具 29（魔法棒尖端冒星星、氣球飄、花搖）；petacc 寵物配件 18（跟寵物一起動；PET28A 在做寵物走路，配件要跟著頭或身體部位，介面看 /home/claude/w/s7_peta/dev/pet28api.txt）；換裝間選到時效果明顯一點。從畫主角的地方一處接（找 heroSVG／drawHero 之類，所有畫主角的畫面都套到）。動作小、優雅，不閃爍刺眼，iPhone 流暢；reduced-motion 和 body.lite 停掉；漸層 id 唯一。UTC 17:00 前交樣張（換裝間各類 2～3 樣的連拍）| s7_fx28（9482） | mods/n28e_fx.js、patches/9y_fx28.py | dev/fx28.txt | （沒有台詞） |
