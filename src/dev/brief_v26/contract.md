# 2.6 共同約定（2026-12-03 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）

| 代號 | 工作 | 複本（App 埠號） | 你的檔案（只能新增這些） | 說明檔 | 台詞前綴 |
|---|---|---|---|---|---|
| ART26 小客人美術 | 第 21～40 章 20 位客人全身（stand／wave）、20 張明信片、10 樣房間禮物＋5 樣浴室禮物的圖 | s7_art26（9312） | mods/n26c_art.js（原始碼 qa/v26/art26/src） | dev/art26.txt | （沒有台詞） |
| HOME26 小客人資料與我的家 | content26.md 第一節做成資料（照 dev/vdata25.py 寫 dev/vdata26.py → mods/n26b_vdata.js，把 21～40 章併進 window.__v25data.ch，pic、play 自己挑）；G25 禮物表加 20 樣（mods/n26a_core.js 擴充 G25.ITEMS，不改 n25a）；小客人輪到第 40 章（n25g 的 LAST 改 40：用你的 patch 或在 n26a 設 window.V25LAST，需要的話協調 n25g 讀它，寫清楚）；3 種手作（照 n25e 的做法加到小工坊）；2 張塗色頁（照 n25d）；5 樣浴室禮物接進浴缸（照 n25e showBathItem）；房間禮物上擺飾架（n25e 已支援 rm 類，確認 rm26_* 也能） | s7_home26（9322） | mods/n26a_core.js、mods/n26b_vdata.js、mods/n26e_home.js、patches/9p_home26.py、dev/vdata26.py | dev/home26.txt | V26C_、H26_ |
| STORY26 故事 | content26.md 第二、三節：第 16～25 章新小段和結局、開場前情集中在第 1～3 關後（全部 55 章，照 base 的 story19 plan() 改）、公主寵物小插曲取代公主版「王子也來了」頁（王子版那頁不動）、第 41／45 章美術館牆掛她塗過的畫（painted7()）、第 50 章居家偵探場景用她佈置的房間（roomSVG，危險點要重新對位）；故事屋：第九季 2 本 18 頁補插畫、舊繪本（ART99）裡方塊身體的動物改成圓潤全身（可借 G25BODY 的畫法或照它重畫） | s7_story26（9332） | mods/n26d_story.js、mods/n26f_books.js、patches/9q_story26.py | dev/story26.txt | ST26_ |
| GAME26 浴室廚師圖示國旗 | 浴室加「洗手」（照疾管署濕搓沖捧擦，查證寫出處）、「睡前準備」兩種流程（照 m9zr_bath24.js）；小小廚師加剉冰、手捏飯糰、生日蛋糕裝飾（不用刀火、不放蠟燭）；答案卡 emoji 畫 50 個（先人物、表情、手勢，清單見 /home/claude/w/s7/qa/v25/art/report.md 和 data/）＋口訣卡 15 個；地球儀點國家的小卡加國旗（38 國含台灣，照各國官方樣式）；2.5 小問題：「去看看」帶到房間時別讓「房間有新東西」卡蓋住擺飾架發亮 | s7_game26（9342） | mods/n26g_game.js、mods/n26h_icons.js、patches/9r_game26.py | dev/game26.txt | G26_ |

主對話管 cfg.json（6.0.0、App 2.6）。不要改別人的 n25*／n26* 檔；真的必要就在回報寫清楚。
禮物 id、名稱照 content26.md；G25.ITEMS 一筆格式照 n25a_core.js（[id, kind, ch, 名稱]）。美術掛 window.G25ART[id]、客人 window.G25BODY[key]、明信片 window.G25PC[ch]（跟 n25h 一樣，載入時不呼叫別人）。
給家長確認（第一階段）：ART26 客人總表＋明信片 4 張＋禮物總表；HOME26 手作 3 種＋塗色頁 2 張線稿；STORY26 繪本重畫前後 3 頁＋第九季插畫 3 頁；GAME26 答案卡 50 個總表＋國旗 38 面總表＋浴室新流程 2 張畫面。
