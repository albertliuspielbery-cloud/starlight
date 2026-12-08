# 3.0 共同約定（2026-12-08 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）

只有 2 位代理，工作量大，**照優先順序做：P1 一定要好，P2 盡量，P3 有時間才做**。

| 代號 | 工作 | 複本（App 埠號） | 你的檔案（只能新增這些） | 說明檔 | 台詞前綴 |
|---|---|---|---|---|---|
| A30 章節和學習 | **P1**：第 56～60 章關卡資料（照第九季的 s9_data.py → gen_s9.py 做法，新檔 dev/s10_data.py、gen_s10.py、levels10.md）、新題型（國旗配對、聽你好、護照蓋章題、結合韻拼寫、三拼拼拼看）、寫字資料（ㄢ ㄣ ㄤ ㄥ ㄦ、結合韻 ㄧㄠ ㄨㄛ ㄩㄝ 連寫、小寫 t～z）、大地圖第十二段、第 60 章大冒險和畢業（獎狀＋獎盃證書）、各國你好錄音 key 和播放。**P2**：遊樂園新遊戲「護照蓋章」（完成第 56 章打開，每完成一章多一洲；關卡和遊樂園同一本護照，存 V2.pass30）。**P3**：注音名牌（content30 第九節）；舊遊戲四項（第十節） | s7_a30（9612） | mods/n30a_s10.js（可拆 n30a1、n30a2…）、n30b_passport.js、n30c_zyname.js、n30d_oldgames.js、patches/9za_a30.py、dev/s10_data.py、dev/gen_s10.py | dev/a30.txt、dev/levels10.md | S10_、PS30_、ZN30_、OG30_ |
| B30 美術和我的家 | **P1**：第十季美術 ART30（**UTC 08:30 前先交國家包**：19 面國旗含台灣、各國地標和食物圖、五位筆友客人；之後第 56～60 章場景，每章 3～4 個場景，照 art9_api 介面）、小客人第 56～60 章＋故事事件（照 content30 第四、五節，做法照 n27a/b/c/e/f）、房間時鐘 4 款（第七節）。**P2**：新寵物奇異鳥（PET28 走路、部位動作）、衣服 2 套、房間佈置 2 樣（世界地圖牆、紀念品架）、故事屋 2 本（第六節）。**P3**：章節地圖第十二段的小圖示、收藏櫃加「護照章」分類展示 | s7_b30（9622） | mods/n30e_art.js（可拆 n30e1、n30e2…）、n30f_guests.js、n30g_clock.js、n30h_home.js、n30i_books.js、patches/9zb_b30.py | dev/b30.txt、dev/art30_api.txt | G30_、C30_、H30_、B30_ |

## 兩位之間的介面（UTC 07:30 前各自先寫進說明檔，之後有改就更新）
- **ART30**（B30 定義，掛在 window，載入時就定義）：`ART30.flag(code)`、`ART30.land(code)`、`ART30.food(code)`、`ART30.friend(id,pose)`、`ART30.scene(name)`，回傳 SVG 字串；`ART30.list()` 列出有哪些。國家代碼用 ISO 兩碼小寫：tw vn th in jp gb de es fr it ca mx br us ke ma eg au nz。A30 呼叫一律 `window.ART30&&ART30.flag?ART30.flag(c):退路`（退路畫簡單色塊旗＋國名，不可以壞掉）。
- **你好的錄音 key**（A30 定義）：`hw|<語言碼>|<原文>`，例 `hw|th|สวัสดีค่ะ`。台詞寫在 lines/S10_hello.tsv（`id<TAB>hw|th|สวัสดีค่ะ`）。A30 要讓 say() 能播這種 key（照 e0| 的做法找錄音；沒錄音時只顯示字幕，**不可以走到 TTS**）。B30 的故事屋要用就用同一批 key，不要另錄。
- **護照章**：A30 在 n30b 定義 `window.PASS30={has(code),add(code),list()}`（存 V2.pass30；關卡蓋章、遊樂園蓋章都呼叫它）。蓋章時也 `KEEP29.add('stamp30',code,{name,svg})`，B30 在收藏櫃加這一類的分類名「護照章」。
- **時鐘**：B30 在 n30g 定義 `window.CLOCK30={owned(),own(id),current(),set(id)}`；A30 不用碰。
- 第 60 章畢業的獎盃，A30 產生後呼叫 `window.H30&&H30.addTrophy&&H30.addTrophy('zy60')`，B30 把它放在房間書架上（沒有就算了，A30 自己在獎狀頁顯示）。

## 其他
- 主對話管 cfg.json（7.0.0、App 3.0）、語音、關於頁「這一版新增」。不要改別人的 n2x、n30x 檔；真的必要就在回報寫清楚。
- KEEP29 的 cat 新增：stamp30（護照章，A30）。
- 新 class 一律加前綴：A30 用 `.s10`／`.ps30`，B30 用 `.a30x`／`.g30`／`.c30`／`.h30`（不要用 `.s10`）。
- 新章節要有：故事開場、10 關（第 10 關大冒險）、獎狀、寵物、衣服、房間佈置、小客人、塗色或手作，跟第九季一樣完整。第 56～59 章開放規則照第 51～55 章（App 要買完整版）。
