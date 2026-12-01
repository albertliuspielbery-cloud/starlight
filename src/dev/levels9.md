# 第九季關卡表（第 51～55 章）—— A9 寫，T9／ART9／W9／BATH／MG 看這份

2026-11-28　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　第 3 版（12-01 台北 12:17）

- 這份由 dev/gen_s9.py 從 dev/s9_data.py 產生（資料是正本）。有改會更新最上面的版次。A9 複本：/home/claude/w/s7_s9data（App 9112）。
- 第 3 版（12-01 接手）：浴室三樣禮物的名稱和「放進浴室了！」改由 BATH 的 lines/bt24.tsv 念，A9 台詞拿掉重複的 4 句；浴室開放狀態也認 `bath24`（照 BATH）；MG 三樣（ps_newletter 郵差的愛心包裹、rk_planet 藍色的海王星、rc_newbin 舊衣回收箱）和 T9 的 pz_penguin 對過最新說明檔，一致；關卡表不變。
- 第 2 版改了什麼：動手題參數全部改成 T9 types9.md 的寫法；衣服、房間名稱照 ART9；禮物名稱照 MG、T9；浴室禮物 game 改 `bath24`（照 BATH）；故事屋場景照 ART9 的 BG51_STORY；三個關卡名稱縮短。
- 第 1～9 關每關 3 題：一題三選一（`quiz:<tag>`，A9 的新題庫）、一題寫字（`write:<字>:<步>`，W9 的資料；第 55 章是複習 `R:`）、一題動手玩（T9 的題型）；同一章相鄰兩關不用同一種動手題。
- 第 10 關只放 `quest9:<章>`（T9 的大冒險關，整關就是大冒險）。
- 題型還沒在 A9 的複本時，m8tc 出題那一刻換成備用題型（S9FB：大部分換成這一章的 `quiz:<tag>`，`pin9`→`pin8:auto`、`clock9`→`clock:s7`），整合後自動用真的。
- 三選一的 tag：51 `圓圓地球`、52 `七大洲`、53 `高山河流`、54 `四個地方`、55 `火山四季`（題庫在 s9_data.py 的 Q，每章 12～13 題，已跟主程式比對不重複）。
- 第九季資料：`window.__s9data`（S9D、S9Q、S9FIN…）；接上以後 `window.__s9on===1`、`window.__s9={SZ,CI0,CIL,CH9,D9,…}`。CHAPTERS 的 index：第 51 章＝50 ～ 第 55 章＝54。

## 第 51 章　地球是圓的（場景 sky51，幫手 didi51，學 ㄞlm）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 發光的地球儀 | didi51 | quiz:圓圓地球, write:ㄞ:1, spin9:tw_day | pick |
| 2 | 坐上熱氣球 | didi51 | quiz:圓圓地球, write:l:1, pin9:ㄅㄞˊ | box |
| 3 | 飛到雲上面 | bird | quiz:圓圓地球, write:m:1, clock9:8:00 | chest |
| 4 | 一半亮一半暗 | didi51 | quiz:圓圓地球, write:ㄞ:2, spin9:tw_night | petgift |
| 5 | 另一邊的晚上 | owl | quiz:圓圓地球, write:l:2, pin9:ㄇㄞˇ | pick |
| 6 | 早上中午晚上 | didi51 | quiz:圓圓地球, write:m:2, clock9:day | rain |
| 7 | 小寫三層樓 | star | quiz:圓圓地球, write:ㄞ:3, low8:l|m | box |
| 8 | 太陽沒有下山 | didi51 | quiz:圓圓地球, write:l:3, spin9:other | chest |
| 9 | 不看太陽 | bird | quiz:圓圓地球, write:m:3, pin9:ㄏㄞˇ | petgift |
| 10 | 一天過去了 | star | quest9:51 | chapter |

- 章末獎品：room `earth9` 會發光的地球儀

## 第 52 章　七大洲五大洋（場景 map52，幫手 didi51，學 ㄟno）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 攤開大地圖 | didi51 | quiz:七大洲, write:ㄟ:1, find9:tw | pick |
| 2 | 七塊大陸地 | didi51 | quiz:七大洲, write:n:1, pin9:ㄅㄟˇ | box |
| 3 | 數一數格子 | penguin | quiz:七大洲, write:o:1, chart9:grid | chest |
| 4 | 最大的海 | dolphin | quiz:七大洲, write:ㄟ:2, find9:pa | petgift |
| 5 | n和m比一比 | star | quiz:七大洲, write:n:2, low8:m|n|h | pick |
| 6 | 哪一塊最大 | didi51 | quiz:七大洲, write:o:2, find9:as | rain |
| 7 | 飛回台灣 | tern | quiz:七大洲, write:ㄟ:3, land9:tw | box |
| 8 | 飛呀飛 | didi51 | quiz:七大洲, write:n:3, pin9:ㄈㄟ|ㄏㄟ | chest |
| 9 | 最冷的洲 | penguin | quiz:七大洲, write:o:3, find9:an | petgift |
| 10 | 飛遍七大洲 | star | quest9:52 | chapter |

- 章末獎品：dress `explorer9` 探險家衣服、boy `b_explorer9` 探險家衣服

## 第 53 章　高山、河流和湖泊（場景 river53，幫手 drop53，學 ㄠpq）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 山頂的小水滴 | drop53 | quiz:高山河流, write:ㄠ:1, tall9:mtn | pick |
| 2 | 山上好冷 | drop53 | quiz:高山河流, write:p:1, pin9:ㄍㄠ | box |
| 3 | 山頂和山腳 | squirrel | quiz:高山河流, write:q:1, temp9:a | chest |
| 4 | 流成小溪 | drop53 | quiz:高山河流, write:ㄠ:2, tall9:river | petgift |
| 5 | 跟緊大人 | bear | quiz:高山河流, write:p:2, pin9:ㄉㄠˇ | pick |
| 6 | p和q比一比 | star | quiz:高山河流, write:q:2, low8:p|q | rain |
| 7 | 降落在湖邊 | duck | quiz:高山河流, write:ㄠ:3, land9:lake | box |
| 8 | 合成大河 | drop53 | quiz:高山河流, write:p:3, pin9:ㄇㄠ | chest |
| 9 | 最高的山 | drop53 | quiz:高山河流, write:q:3, tall9:blk | petgift |
| 10 | 小水滴的旅行 | star | quest9:53 | chapter |

- 章末獎品：dress `coat9` 防寒大外套、boy `b_coat9` 防寒大外套

## 第 54 章　沙漠、草原、雨林和冰原（場景 biome54，幫手 camel54，學 ㄡrs）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 沙漠的嚮導 | camel54 | quiz:四個地方, write:ㄡ:1, home9:a | pick |
| 2 | 沙漠好熱 | camel54 | quiz:四個地方, write:r:1, pin9:ㄏㄡˊ | box |
| 3 | 比一比冷熱 | polarbear | quiz:四個地方, write:s:1, temp9:b | chest |
| 4 | 草原搬家 | giraffe | quiz:四個地方, write:ㄡ:2, chart9:zoo | petgift |
| 5 | 雨林天天下雨 | sloth | quiz:四個地方, write:r:2, pin9:ㄍㄡˇ | pick |
| 6 | 冰原的朋友 | penguin | quiz:四個地方, write:s:2, home9:c | rain |
| 7 | r和s | star | quiz:四個地方, write:ㄡ:3, low8:r|s | box |
| 8 | 降落在綠洲 | camel54 | quiz:四個地方, write:r:3, land9:desert | chest |
| 9 | 跟著大人下車 | monkey | quiz:四個地方, write:s:3, pin9:ㄓㄡ | petgift |
| 10 | 送動物回家 | star | quest9:54 | chapter |

- 章末獎品：pet `camel9` 小駱駝

## 第 55 章　火山和四季（場景 volcano55，幫手 tree55，學 複習）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 火山島 | didi51 | quiz:火山四季, R:ㄞ|ㄟ:3, month9:order | pick |
| 2 | 大樹爺爺 | tree55 | quiz:火山四季, R:l|m|n:3, pin9:ㄅㄞˊ|ㄏㄟ|ㄍㄠ|ㄏㄡˊ | box |
| 3 | 春天發芽 | tree55 | quiz:火山四季, R:ㄠ|ㄡ:3, month9:season | chest |
| 4 | 大小寫配對 | star | quiz:火山四季, R:o|p|q:3, case8:H|M|N | petgift |
| 5 | 夏天葉子綠綠 | tree55 | quiz:火山四季, R:r|s:3, month9:cal | pick |
| 6 | 聽四聲 | star | quiz:火山四季, R:ㄚ|ㄛ|ㄜ|ㄝ:3, tone8:ㄇㄚ | rain |
| 7 | 溫泉好燙 | didi51 | quiz:火山四季, R:ㄞ|ㄟ|ㄠ|ㄡ:3, temp9:a | box |
| 8 | 秋天葉子紅了 | tree55 | quiz:火山四季, R:a|b|c|d|e|f|g|h|i|j|k:3, month9:bday | chest |
| 9 | 冬天休息 | tree55 | quiz:火山四季, R:l|m|n|o|p|q|r|s:3, low8:b|d|p|q | petgift |
| 10 | 大樹的一年 | star | quest9:55 | chapter |

- 章末獎品：room `earth9` 月曆

## 用到的參數（給 T9 對照）
- `spin9`：spin9:tw_day、spin9:tw_night、spin9:other
- `pin9`：pin9:ㄅㄞˊ、pin9:ㄇㄞˇ、pin9:ㄏㄞˇ、pin9:ㄅㄟˇ、pin9:ㄈㄟ|ㄏㄟ、pin9:ㄍㄠ、pin9:ㄉㄠˇ、pin9:ㄇㄠ、pin9:ㄏㄡˊ、pin9:ㄍㄡˇ、pin9:ㄓㄡ、pin9:ㄅㄞˊ|ㄏㄟ|ㄍㄠ|ㄏㄡˊ
- `clock9`：clock9:8:00、clock9:day
- `low8`：low8:l|m、low8:m|n|h、low8:p|q、low8:r|s、low8:b|d|p|q
- `quest9`：quest9:51、quest9:52、quest9:53、quest9:54、quest9:55
- `find9`：find9:tw、find9:pa、find9:as、find9:an
- `chart9`：chart9:grid、chart9:zoo
- `land9`：land9:tw、land9:lake、land9:desert
- `tall9`：tall9:mtn、tall9:river、tall9:blk
- `temp9`：temp9:a、temp9:b
- `home9`：home9:a、home9:c
- `month9`：month9:order、month9:season、month9:cal、month9:bday
- `case8`：case8:H|M|N
- `tone8`：tone8:ㄇㄚ

## 角色 id
| id | 名字 | 誰畫 | 沒有圖時 |
|---|---|---|---|
| didi51 | 機器人嘀嘀（第 26 章那一位的全身版） | ART9 | 現有 `robot` |
| drop53 | 小水滴滴滴 | ART9 | 藍色圓圓暫代圖 |
| camel54 | 駱駝爺爺（沙漠的嚮導） | ART9 | 暫代圖 |
| tree55 | 大樹爺爺（四季） | ART9 | 暫代圖 |
| 其他 | bird、owl、star、penguin、dolphin、tern、squirrel、bear、duck、polarbear、giraffe、sloth、monkey | 現有 | — |

## 獎品 id
| 章 | 種類 | id | 名稱 |
|---|---|---|---|
| 51 | 房間（探險角落 earth9） | globe9 | 發光地球儀（會轉、會發光） |
| 52 | 衣服 | explorer9／b_explorer9 | 探險家帽子和望遠鏡 |
| 53 | 衣服 | coat9／b_coat9 | 防寒大外套 |
| 54 | 寵物 | camel9 | 小駱駝 |
| 55 | 房間（探險角落 earth9） | cal9 | 月曆（另有 earth9both 地球儀和月曆） |
| 55 | 獎狀 | cert9_princess／cert9_prince（V2） | 星光地球探險家獎狀 |

## 遊樂園禮物 15 樣（第 3、6、9 關第一次過關送）
| 章-關 | id | game | 名稱 | 誰做圖和玩法 |
|---|---|---|---|---|
| 51-3 | col_balloon | coloring | 熱氣球的塗色圖 | ART9 |
| 51-6 | rm_balloonlamp | room | 熱氣球小夜燈 | ART9 |
| 51-9 | bt_duck | bath24 | 浴缸小鴨 | BATH |
| 52-3 | col_globe | coloring | 地球的塗色圖 | ART9 |
| 52-6 | rm_compass | room | 小指南針 | ART9 |
| 52-9 | ps_newletter | post | 郵差的愛心包裹 | MG |
| 53-3 | col_mountain | coloring | 高山和河流的塗色圖 | ART9 |
| 53-6 | bt_toothbrush | bath24 | 恐龍牙刷 | BATH |
| 53-9 | rk_planet | rocket | 藍色的海王星 | MG |
| 54-3 | col_camel | coloring | 沙漠駱駝的塗色圖 | ART9 |
| 54-6 | pz_penguin | puzzle9 | 世界大拼圖的新動物：企鵝寶寶 | T9 |
| 54-9 | rc_newbin | recycle | 舊衣回收箱 | MG |
| 55-3 | col_volcano | coloring | 火山的塗色圖 | ART9 |
| 55-6 | bt_bubble | bath24 | 彩色泡泡沐浴 | BATH |
| 55-9 | cr_leaf | craft | 四季樹葉拼貼 | ART9＋A9 |

## 給 T9（題型參數：已改成照 T9 的 types9.md）
- 關卡表用到的：`spin9:tw_day`、`spin9:tw_night`、`spin9:other`；`find9:tw`、`find9:pa`、`find9:as`、`find9:an`；`home9:a`、`home9:c`；`month9:order`、`month9:season`；
  `tall9:mtn`、`tall9:river`、`tall9:blk`；`temp9:a`（第 53 章、第 55 章）、`temp9:b`（第 54 章）；`chart9:grid`、`chart9:zoo`；`land9:tw`、`land9:lake`、`land9:desert`；
  `pin9:ㄅㄞˊ` 等一個詞或 `pin9:ㄈㄟ|ㄏㄟ`；`clock9:8:00`、`clock9:day`；`quest9:51`～`quest9:55`。
- **請 T9 加（沒有也不會壞，照 T9 說的會退回 auto）**：
  1. `month9:cal`（第 55 章第 5 關：看月曆說出「今天幾月幾日」）、`month9:bday`（第 55 章第 8 關：生日在幾月）——大綱第 55 章的數學。
  2. `temp9:a` 照章換內容：第 53 章用「山頂（有雪）和山腳」、第 55 章用「溫泉和冷冷的溪水」（第 54 章 `temp9:b` 照 T9 原本的）。
- 遊樂園「世界大拼圖」：A9 的禮物資料寫 `game:'puzzle9'`，`G22.SCR.puzzle9`（getter，畫面 `puzzle9` 在、完成第 52 章、App `__appOpen(51)` 才回傳 'puzzle9'；有 `window.__PZ9.gate()` 也會看）、`G22.GAMENAME.puzzle9='世界大拼圖'` 由 A9 補；T9 要自己指定也可以（A9 的 getter 有 setter，直接 `G22.SCR.puzzle9='puzzle9'` 會蓋過去）。
  第 54 章第 6 關：`pz_penguin`「世界大拼圖的新動物：企鵝寶寶」。`pz_whale` 表上沒有格子（15 格都分完了），請照 T9 說的當小收集。

## 給 ART9（A9 會用到的名字；結構照第八季 m8sb，把 46 換成 51）
- 開關：`S51.LIVE===true`；A9 會呼叫 `S51.hook()`（登記衣服、頭飾、寵物錨點、獎狀 CSS、章節圓章 ICONART）。沒有檔案、LIVE 不是 true、或 `window.S9ART===false` 時用暫代圖。
- 背景：`BG51[key](W,H)`；`BG51_CH={51:'sky51',52:'map52',53:'river53',54:'biome54',55:'volcano55'}`、`BG51_OPEN={章:開場圖}`、`BG51_STORY={章:[拆段故事的小場景…]}`、`BG51_FIN`（季完結）。
  故事屋（照 ART9 的 BG51_STORY）：《地球轉一圈》用 `sky51night`、`sky51earth`、`sky51`；《一滴水的旅行》用 `river53peak`、`river53stream`、`river53lake`、`river53sea`、`river53`。沒有的會自動退回主場景。
- 朋友 `CH51[k].f(e)`（100×100 全身，腳 y≈94）：`didi51` 機器人嘀嘀（沒有圖時 A9 用現有 `robot`）、`drop53` 小水滴滴滴、`camel54` 駱駝爺爺、`tree55` 大樹爺爺（四季：`CH51.tree55.f(e,'spring'|'summer'|'autumn'|'winter')` 或另給 `tree55spring`… 都可以，寫在 art9_api.md）。名字表 `CH51_NAME`。
- 寵物 `PET51.camel9(a,acc,st)`（照 PET46.spotdog46）、`PET51.anchor`、`PET51.p19`。
- 衣服（照 ART9 的建議定案）：52 `dress:['explorer9','探險家衣服'], boy:['b_explorer9','探險家衣服'], items:[['head','explorerhat9','探險家帽子']]`；53 `dress:['coat9','防寒大外套'], boy:['b_coat9','防寒大外套'], items:[['head','earmuff9','毛毛耳罩']]`。頭飾只有 `S51.HEAD` 有那一頂才送（照第八季）。
- 房間：`S51.ROOM.globe9`（會轉的發光地球儀）、`S51.ROOM.cal9`（月曆）、`S51.roomPlace(id[,x,y,w])`、`S51.roomThumb(id)`。A9 開一個新的房間分類「探險角落」（slot `earth9`：空空的角落／發光地球儀／月曆／地球儀和月曆）。
  位置：A9 先呼叫 `S51.roomPlace(id)`（不給座標），回傳空的才用 A9 的位置（跟 ART9 的 ROOMPOS 一樣：globe9 [250,222,46] 床邊小櫃子上、cal9 [294,136,50] 畫框下面 H5）；ART9 的 `S51.ROOMPOS` 有給就用 ART9 的。名稱用 ART9 的「會發光的地球儀」。
- 徽章、獎狀：`S51.BADGE(a)`（地球探險家徽章）、`S51.MINI(k,a)`（k＝0～4 對應 51～55）、`S51.certHTML(o)`（「星光地球探險家獎狀」，文字讀 `window.__s9data.S9FIN` 或 `window.S9FIN` 的 cert_title／cert_to／cert_sign／cert_body）。
- 章節圓章：`ICONART['i:s51c51']`～`['i:s51c55']`、大地圖第十一段 `ICONART['i:s51arc']`。熱氣球 `ICONART['i:balloon9']`（或 `OBJ51.balloon9`）。
- 題目圖：`S51.quizIcons(Q)`（照 S46，把題目選項的 emoji 換成第九季物件圖；`S51.QI` emoji→物件鍵）。A9 題庫用到、遊戲裡還沒有畫的 emoji：🐫 🌵 😳 🎡 —— 其他都用現有的（☀️🌙⭐🌊⛰️❄️🧊🏜️🐧🦁🦒🔥🌸🌻🍃💧👒🧥…）和 `i:globe8`。
- 遊樂園禮物圖（`G22.ART[id]`／`G22.SIL[id]`，64×64，照 m9zk 說明）：col_balloon、rm_balloonlamp、col_globe、rm_compass、col_mountain、col_camel、col_volcano、cr_leaf（圖）。
- 手作小工坊「四季樹葉拼貼」：A9 已經在 m8tc 把作品 `leaf9`（樹葉形狀的紙、葉脈、上面一個小繩圈、下面葉柄，掛在牆上）接進 m9zj 的作品表（m9zj 的作品表是區域變數，A9 在它交給 `__ev` 之前加一件；`window.__s9craft===1` 表示接上了）。ART9 只要給 `G22.ART.cr_leaf`。

## 給 W9
- 用到的寫字代碼：`write:ㄞ|ㄟ|ㄠ|ㄡ:1..3`、`write:l|m|n|o|p|q|r|s:1..3`（每個字三階段各一次，分在第 51～54 章）；第 55 章複習 `R:ㄞ|ㄟ:3`、`R:l|m|n:3`、`R:ㄠ|ㄡ:3`、`R:o|p|q:3`、`R:r|s:3`、`R:ㄚ|ㄛ|ㄜ|ㄝ:3`、`R:ㄞ|ㄟ|ㄠ|ㄡ:3`、`R:a|…|k:3`、`R:l|…|s:3`。
- 每章 learn 欄：51 `ㄞlm`、52 `ㄟno`、53 `ㄠpq`、54 `ㄡrs`（`window.__s9data.S9D[章].learn`）。

## 給 BATH、MG、T9、ART9（遊樂園禮物；A9 在 m8ta 把 15 樣加進 G22.ITEMS，名稱可以改，改了跟 A9 說）
- 新遊戲對照（A9 在 m8ta 補 `G22.SCR`、`G22.GAMENAME`，讀的時候才判斷開了沒；畫面不存在就當沒開 → 核心改送備用擺飾，不會壞）：
  `post`→`postgame`（小小郵差）、`rocket`→`rocket26`（火箭飛行）、`recycle`→`recyclesort`（回收分類小幫手）、`puzzle9`→`puzzle9`（第 52 章）。
  浴室：照 BATH 的 bath24.md，禮物的 game 寫 `bath24`，`G22.SCR.bath24`、`G22.GAMENAME.bath24` 由 BATH 放（A9 不定義）。
  名稱照 MG 的 park24.md 定案：ps_newletter「郵差的愛心包裹」、rk_planet「藍色的海王星」、rc_newbin「舊衣回收箱」。
- 禮物核心會念「名稱！」和「放進○○了！」：浴室以外的 12 個名稱和「放進小小郵差／火箭飛行／回收分類小幫手／世界大拼圖了！」寫在 A9 的 lines/s9_content.tsv；浴室三樣（浴缸小鴨、恐龍牙刷、彩色泡泡沐浴）和「放進浴室了！」是 BATH 的 lines/bt24.tsv（名稱不要改）。
