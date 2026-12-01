# 2.4 整合測試與交叉審查（2026-12-01 星光工作室 Starlight Studio）

10 組的檔案已經合進主工作區 /home/claude/w/s7（遊戲 5.8.0，sw v140）。你拿到的是 s7 的一份複本，裡面已經是合併後的全部內容。
另外主對話加了 mods/m9zy_fix24.js（章節地圖禮物牌小數字放大）、patches/9k_v24about.py（關於頁）。

## 先讀
- /home/claude/w/brief/v24/common.md（共同規則，全部照守；「時程」不適用）
- /home/claude/w/brief/v24/contract.md（誰做了哪些檔案）
- 各組說明檔都在你複本的 dev/：levels9.md、art9_api.md、types9.md、write9.md、bath24.md、hands24.md、park24.md、art24.md、ui24.md、vo24.md（裡面有各組自己寫的「已知問題」）

## 規則
- 只改你自己的複本。**不可以改 /home/claude/w/s7、別人的複本、repo。** 不要開子代理、不要 git、不要碰家長電腦、不要傳訊息給家長。
- 建置：`python3 build.py`，建完 `pkill -f "http.server <你的埠>"; bash srv.sh`。
- 瀏覽器一律 `flock -w 3600 /tmp/pw.lock <指令>`，一次跑小一點。現在同時有 2～3 位在測。
- 測試工具可以拿各組複本 qa/v24/<名字>/ 底下現成的（例如 /home/claude/w/s7_vo24/qa/v24/vo24/run_ch.js、s7_s9data 的測試、s7_ui24/qa/v24/ui24/probe9.js、qa/v23/s8data/test_s8.js），路徑和埠號改成你的。
- 找到問題就在你的複本裡修，**修在原本負責那個檔案裡**（照 contract.md 的檔案歸屬），能小改就小改；修完重建、重測。
- 新台詞：盡量不要加。真的要加，寫進原負責組的台詞檔（同前綴、id 不重複），回報裡列出來。
- 美術不要重畫；有需要改外觀的只修位置、大小、顏色。

## 回報（SendMessage 給 main，繁體中文、簡短）
1. 測了什麼、結果（數字）
2. 找到的問題清單：嚴重程度（壞掉／難用／小外觀）、在哪、修了沒
3. **你改過的檔案清單**（相對路徑；主對話會把這些檔案從你的複本複製回 s7，所以只能是你真的改過、而且改好測過的檔案）
4. 新台詞（檔名、id、文字）
5. 沒修的、建議主對話決定的
期限：台北 17:30（UTC 09:30）前回報。來不及就先回報已確認的部分。
