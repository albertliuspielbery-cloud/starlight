# 2.9 共同約定（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）

| 代號 | 工作 | 複本（App 埠號） | 你的檔案（只能新增這些） | 說明檔 | 台詞前綴 |
|---|---|---|---|---|---|
| W29 描描寫寫＋舊問題 | plan 一＋五裡的：第 33 章故事小段畫媽媽（圓潤全身）、第 45 章保育員帽子、手機橫放明信片整張看得到、答案卡 emoji 補畫（題庫出現的都補，照 n26h／n27h 做法） | s7_w29（9512） | mods/n29a_write.js、n29f_fix.js、patches/9z_w29.py | dev/w29.txt | W29_ |
| GA29 雨林、攝影師、火箭 | plan 二的前三個（vine6、photo8、rocket26），含大圖示開始選單、收集品 | s7_ga29（9522） | mods/n29b_games1.js、patches/9za_ga29.py | dev/ga29.txt | GA29_ |
| GB29 廚師、收銀台、水盆 | plan 二的 chef5、cashier、floatsink，含大圖示開始選單、收集品 | s7_gb29（9532） | mods/n29c_games2.js、patches/9zb_gb29.py | dev/gb29.txt | GB29_ |
| GC29 其他 8 個遊戲＋寵物 | fossil26、postgame、recyclesort、eact、dance（王子舞會）、idolstage（星光舞台）、bike8、puzzle9 各加 2～3 種變化和會動背景、大圖示開始選單、收集品；plan 五的「吼」張嘴、正面中間格大小 | s7_gc29（9542） | mods/n29d_games3.js、patches/9zc_gc29.py | dev/gc29.txt | GC29_ |
| HOME29 我的家連起來 | plan 三；iPhone 直放浴室下方空白；首頁家長專區字 16px；收集品展示：**UTC 01:15 前**在 mods/n29e_home.js 定義 `window.KEEP29={add(cat,id,{name,svg}),has(cat,id),list(cat)}`（存 V2.keep29，載入時就定義、不依賴別人），寫進 dev/home29.txt，SendMessage 主對話一句；然後做展示櫃（我的家裡一個「收藏櫃」，分類：字卡、照片、化石、食譜、郵票、紀念品…，點開看大圖） | s7_home29（9552） | mods/n29e_home.js、patches/9zd_home29.py | dev/home29.txt | H29_ |

主對話管 cfg.json（6.3.0、App 2.9）。不要改別人的 n2x 檔；真的必要就在回報寫清楚。
KEEP29 的 cat 用：write（字卡，W29）、photo（照片，GA29 攝影師）、space（星球章，GA29 火箭）、jungle（雨林，GA29）、recipe（食譜，GB29）、shop（收銀台，GB29）、float（水盆，GB29）、fossil、stamp（郵差郵票）、recycle、dance、stage、bike、puzzle、english（GC29）。HOME29 做好前，呼叫端用 `window.KEEP29&&` 保護。
