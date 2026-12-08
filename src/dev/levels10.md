# 第十季關卡表（第 56～60 章）—— A30 寫，B30 看這份

2026-12-08　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　第 1 版（台北 12-08 16:43）

- 這份由 dev/gen_s10.py 從 dev/s10_data.py 產生（資料是正本）。A30 複本：/home/claude/w/s7_a30（App 9612）。
- 第 1～9 關每關 3 題：一題三選一（`quiz:<tag>`）、一題寫字（`write:<字>:<步>` 或複習 `R:`）、一題動手玩；第 10 關只放 `quest30:<章>`（大冒險）。
- 三選一的 tag：56 `亞洲鄰居`、57 `歐洲城堡`、58 `美洲瀑布`、59 `非洲草原`、60 `世界朋友`（題庫在 s10_data.py 的 Q，每章 13～14 題）。
- 第十季資料：`window.__s10data`；接上以後 `window.__s10on===1`、`window.__s10={SZ,CI0,CIL,CH10,D10,…}`。CHAPTERS 的 index：第 56 章＝55 ～ 第 60 章＝59。
- 新題型（A30，mods/n30a2_types.js）：`flag30`（國旗配對）、`hello30`（聽你好）、`pass30`（護照蓋章）、`pin30`（結合韻、三拼拼拼看）、`ear30`（ㄣ／ㄥ聽音分辨）、
  `shape30`（國旗裡的形狀、數條紋）、`same30`（左右一樣、比輕重）、`chart30`（圖示圖表）、`quest30`（大冒險）。說明在 dev/a30.txt。

## 第 56 章　亞洲：我們的鄰居（場景 market56，幫手 elephant56，學 ㄢㄣt）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 第一封信 | elephant56 | quiz:亞洲鄰居, write:ㄢ:1, pin9:ㄕㄢ|ㄈㄢˋ | pick |
| 2 | 我的星光護照 | elephant56 | quiz:亞洲鄰居, write:t:1, flag30:n:tw|jp|vn | box |
| 3 | 幾點出發 | bird | quiz:亞洲鄰居, write:ㄣ:1, clock9:8:00 | chest |
| 4 | 越南的朋友 | elephant56 | quiz:亞洲鄰居, write:ㄢ:2, pass30:vn | petgift |
| 5 | 聽聽你好 | elephant56 | quiz:亞洲鄰居, write:t:2, hello30:vn|th|jp | pick |
| 6 | 國旗的形狀 | star | quiz:亞洲鄰居, write:ㄣ:2, shape30:vn|jp|in|th | rain |
| 7 | 泰國的市集 | elephant56 | quiz:亞洲鄰居, write:ㄢ:3, pass30:th | box |
| 8 | 人和門 | star | quiz:亞洲鄰居, write:t:3, pin9:ㄖㄣˊ|ㄇㄣˊ | chest |
| 9 | 雙手合十 | elephant56 | quiz:亞洲鄰居, write:ㄣ:3, pass30:in | petgift |
| 10 | 亞洲大冒險 | star | quest30:56 | chapter |

- 章末獎品：dress `traveler30` 小旅行家風衣、boy `b_traveler30` 小旅行家風衣
- 護照蓋章：越南、泰國、印度
- 題庫：
  1. 紅紅的國旗，中間有一顆黃色大星星，是哪一國？（越南）
  2. 越南有一個海灣，海上站著好多石頭小山，叫什麼？（下龍灣）
  3. 在越南，大家常吃的一碗熱熱的麵，叫什麼？（河粉）
  4. 紅、白、藍橫條的國旗，是哪一國？（泰國）
  5. 「薩瓦迪卡」是哪一國的你好？（泰國）
  6. 泰國有一座金光閃閃、屋頂尖尖的地方，叫什麼？（大皇宮）
  7. 泰國有名的甜點，是芒果配什麼？（糯米飯）
  8. 印度的朋友說「那瑪斯戴」的時候，常常怎麼做？（雙手合十）
  9. 印度有一座白色的大房子，屋頂圓圓的，叫什麼？（泰姬瑪哈陵）
  10. 印度的國旗中間，有什麼？（一個藍色的輪子）
  11. 「空尼基哇」是哪一國的你好？（日本）
  12. 到了人好多的機場，要怎麼做？（跟緊大人，不亂跑）
  13. 在印度，有人用手吃飯，跟我們不一樣，要怎麼做？（不笑人家，好好認識）

## 第 57 章　歐洲：城堡和鐘塔（場景 square57，幫手 owl57，學 ㄤㄥuv）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 坐火車去歐洲 | owl57 | quiz:歐洲城堡, write:ㄤ:1, pin9:ㄊㄤ|ㄊㄤˊ | pick |
| 2 | 英國的大鐘塔 | owl57 | quiz:歐洲城堡, write:ㄥ:1, pass30:gb | box |
| 3 | 鐘塔報時 | owl57 | quiz:歐洲城堡, write:u:2, clock9:3:30 | chest |
| 4 | ㄣ還是ㄥ | star | quiz:歐洲城堡, write:ㄤ:2, ear30:ㄣㄥ | petgift |
| 5 | 德國的城堡 | owl57 | quiz:歐洲城堡, write:ㄥ:2, pass30:de | pick |
| 6 | 左右一樣 | squirrel | quiz:歐洲城堡, write:v:2, same30:auto | rain |
| 7 | 買明信片 | owl57 | quiz:歐洲城堡, write:ㄤ:3, money8:60 | box |
| 8 | 西班牙的朋友 | owl57 | quiz:歐洲城堡, write:ㄥ:3, pass30:es | chest |
| 9 | u和n比一比 | star | quiz:歐洲城堡, R:u|v:3, low8:u|n|v | petgift |
| 10 | 修好鐘塔 | star | quest30:57 | chapter |

- 章末獎品：room `world30` 世界地圖牆
- 護照蓋章：英國、德國、西班牙
- 題庫：
  1. 米字旗是哪一國的國旗？（英國）
  2. 英國的大鐘塔，到了整點會怎麼樣？（噹噹地報時）
  3. 英國有名的炸魚薯條，是哪兩樣東西？（炸魚和薯條）
  4. 黑、紅、黃三條橫條的國旗，是哪一國？（德國）
  5. 「古騰塔克」是哪一國的你好？（德國）
  6. 德國有一座有名的白色城堡，蓋在哪裡？（高高的山上）
  7. 德國的扭結麵包，長什麼樣子？（扭成一個結）
  8. 「歐拉」是哪一國的你好？（西班牙）
  9. 西班牙的海鮮燉飯，是用什麼煮的？（米飯和海鮮）
  10. 西班牙有一座大教堂，它的上面有什麼？（好多尖尖的塔）
  11. 「蹦啾」是哪一國的你好？（法國）
  12. 義大利有一座有名的塔，它長什麼樣子？（斜斜的）
  13. 在歐洲的市集買了好吃的，吃之前要先做什麼？（把手洗乾淨）
  14. 走進安安靜靜的教堂，說話要怎麼樣？（小聲說話）

## 第 58 章　美洲：大瀑布和大雨林（場景 falls58，幫手 beaver58，學 ㄦwx）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 北美洲的大瀑布 | beaver58 | quiz:美洲瀑布, write:ㄦ:1, pass30:ca | pick |
| 2 | 小鴨和青蛙 | duck | quiz:美洲瀑布, write:w:2, pin30:ㄧㄚ|ㄨㄚ | box |
| 3 | 明信片圖表 | beaver58 | quiz:美洲瀑布, write:ㄦ:2, chart30:post | chest |
| 4 | 墨西哥的市集 | beaver58 | quiz:美洲瀑布, write:x:2, pass30:mx | petgift |
| 5 | 葉子和月亮 | star | quiz:美洲瀑布, write:ㄦ:3, pin30:ㄧㄝˋ|ㄩㄝˋ|ㄨㄛˇ | pick |
| 6 | 站在欄杆裡面 | beaver58 | quiz:美洲瀑布, write:w:3, hello30:ca|mx|th | rain |
| 7 | 比比河流 | beaver58 | quiz:美洲瀑布, R:ㄢ|ㄣ:3, len30:river | box |
| 8 | 大雨林 | monkey | quiz:美洲瀑布, write:x:3, pass30:br | chest |
| 9 | w和x | star | quiz:美洲瀑布, R:ㄤ|ㄥ:3, case8:W|X|V | petgift |
| 10 | 一路往南飛 | star | quest30:58 | chapter |

- 章末獎品：room `world30` 紀念品架
- 護照蓋章：加拿大、墨西哥、巴西
- 題庫：
  1. 美洲分成哪兩個大洲？（北美洲和南美洲）
  2. 中間有一片紅色楓葉的國旗，是哪一國？（加拿大）
  3. 加拿大的朋友說「你好」，會說哪兩種？（哈囉和蹦啾都會說）
  4. 加拿大的鬆餅上，常常淋什麼？（楓糖漿）
  5. 看大瀑布的時候，要站在哪裡？（欄杆裡面）
  6. 墨西哥的國旗中間，有什麼？（一隻老鷹）
  7. 「歐拉」可能是哪一國的朋友在說你好？（墨西哥）
  8. 墨西哥的玉米餅，長什麼樣子？（薄薄圓圓的餅）
  9. 墨西哥很老很老的神廟，是用什麼蓋的？（石頭）
  10. 綠色國旗中間有黃色菱形和藍色圓球，是哪一國？（巴西）
  11. 世界上最大的雨林，在哪一洲？（南美洲）
  12. 有好多星星和紅白條紋的國旗，是哪一國？（美國）
  13. 美國有一個好大好深的山谷，叫什麼？（大峽谷）
  14. 從北美洲一路往南飛到巴西，天氣會怎麼樣？（越來越熱）

## 第 59 章　非洲：大河和大草原（場景 savanna59，幫手 meerkat59，學 ㄧㄠㄨㄛㄩㄝyz）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 坐船看大河 | meerkat59 | quiz:非洲草原, write:ㄧㄠ:1, pass30:eg | pick |
| 2 | 三個拼一拼 | star | quiz:非洲草原, write:y:1, pin30:ㄒㄧㄠˇ|ㄏㄨㄚ | box |
| 3 | 用積木量 | giraffe | quiz:非洲草原, write:ㄨㄛ:1, tall9:blk | chest |
| 4 | 沙漠市集 | meerkat59 | quiz:非洲草原, write:z:2, pass30:ma | petgift |
| 5 | 連在一起寫 | star | quiz:非洲草原, write:ㄩㄝ:1, pin30:sp:ㄧㄠ|ㄨㄛ|ㄩㄝ | pick |
| 6 | 大象和斑馬 | meerkat59 | quiz:非洲草原, write:y:2, same30:heavy | rain |
| 7 | 肯亞的大草原 | meerkat59 | quiz:非洲草原, R:ㄧㄠ|ㄨㄛ|ㄩㄝ:3, pass30:ke | box |
| 8 | 大象來了 | elephant | quiz:非洲草原, write:y:3, pin30:ㄒㄧㄤˋ|ㄒㄧㄠˇ | chest |
| 9 | y和z | star | quiz:非洲草原, write:z:3, low8:y|z|g | petgift |
| 10 | 草原大搬家 | star | quest30:59 | chapter |

- 章末獎品：pet `kiwi30` 奇異鳥
- 護照蓋章：肯亞、摩洛哥、埃及
- 題庫：
  1. 肯亞的國旗中間，有什麼？（一面盾牌）
  2. 「江波」是哪一國的你好？（肯亞）
  3. 肯亞的大草原，每年都有好多牛羚和斑馬一起做什麼？（成群結隊地搬家）
  4. 玉米糕是肯亞常吃的食物，它是用什麼煮的？（玉米粉加水）
  5. 紅色國旗中間有一顆綠色星星，是哪一國？（摩洛哥）
  6. 摩洛哥的尖帽子鍋，是用來做什麼的？（煮菜）
  7. 紅、白、黑三條橫條，中間有一隻金色老鷹，是哪一國？（埃及）
  8. 埃及有一條好長好長的大河，叫什麼？（尼羅河）
  9. 埃及的口袋餅，為什麼叫口袋餅？（中間可以打開，放進好吃的）
  10. 非洲也有企鵝嗎？（有，住在南邊的海邊）
  11. 坐吉普車看野生動物，要怎麼做？（待在車上，不伸手）
  12. 在草原上看到動物，可以大叫嗎？（不大叫，安安靜靜地看）
  13. 摩洛哥和埃及的朋友說你好，都說什麼？（薩蘭）

## 第 60 章　大洋洲和世界朋友大會（場景 beach60，幫手 platypus60，學 總複習）
| 關 | 名稱 | 幫手 | 題目 | 獎勵 |
|---|---|---|---|---|
| 1 | 夏天的海邊 | platypus60 | quiz:世界朋友, R:ㄅ|ㄆ|ㄇ|ㄈ|ㄉ|ㄊ|ㄋ|ㄌ:3, pass30:au | pick |
| 2 | 很像的國旗 | platypus60 | quiz:世界朋友, R:A|B|C|D|E|F|G|H|I|J|K|L|M:3, flag30:diff:au-nz | box |
| 3 | 奇異鳥的家 | platypus60 | quiz:世界朋友, R:ㄍ|ㄎ|ㄏ|ㄐ|ㄑ|ㄒ|ㄓ|ㄔ|ㄕ|ㄖ:3, pass30:nz | chest |
| 4 | 大挑戰：數一數 | star | quiz:世界朋友, R:N|O|P|Q|R|S|T|U|V|W|X|Y|Z:3, chart30:cont | petgift |
| 5 | 四聲拼一拼 | star | quiz:世界朋友, R:ㄗ|ㄘ|ㄙ|ㄧ|ㄨ|ㄩ:3, tone8:ㄇㄚ | pick |
| 6 | 佈置會場 | platypus60 | quiz:世界朋友, R:a|b|c|d|e|f|g|h|i|j|k|l|m:3, money8:90 | rain |
| 7 | 大小寫配對 | star | quiz:世界朋友, R:ㄚ|ㄛ|ㄜ|ㄝ|ㄞ|ㄟ|ㄠ|ㄡ:3, case8:auto | box |
| 8 | 朋友們到了 | platypus60 | quiz:世界朋友, R:n|o|p|q|r|s|t|u|v|w|x|y|z:3, hello30:auto | chest |
| 9 | 大會幾點開始 | star | quiz:世界朋友, R:ㄢ|ㄣ|ㄤ|ㄥ|ㄦ:3, clock9:4:30 | petgift |
| 10 | 世界朋友大會 | star | quest30:60 | chapter |

- 章末獎品：dress `fest30` 世界朋友慶典服、boy `b_fest30` 世界朋友慶典服
- 護照蓋章：澳洲、紐西蘭
- 題庫：
  1. 大洋洲有什麼？（好多小島）
  2. 澳洲的國旗上，有什麼？（米字和白色星星）
  3. 澳洲和紐西蘭的國旗很像，紐西蘭的星星是什麼顏色？（紅色的）
  4. 「奇亞歐拉」是哪一國的你好？（紐西蘭）
  5. 澳洲有一座有名的歌劇院，屋頂像什麼？（白色的貝殼）
  6. 澳洲的大海裡，有一大片美麗的什麼？（珊瑚礁）
  7. 奇異鳥會不會飛？（不會飛，用腳走路）
  8. 紐西蘭的大草原上，有好多什麼動物？（綿羊）
  9. 台灣是冬天的時候，澳洲是什麼季節？（夏天）
  10. 澳洲有名的肉派，是什麼樣子？（酥酥的皮，裡面包肉）
  11. 這次的世界之旅，最後一站是哪裡？（大洋洲）
  12. 每個國家說你好都不一樣，我們可以怎麼做？（互相學對方的你好）
  13. 世界上每個國家都不一樣，大家要怎麼當好朋友？（互相尊重）

## 十九個國家（國旗、你好、地方、食物）
| 代碼 | 國家 | 你好（錄音 key） | 字幕 | 地方 | 食物 |
|---|---|---|---|---|---|
| tw | 台灣 | `z|你好！` | 你好 | 玉山 | 珍珠奶茶 |
| vn | 越南 | `hw|vi|Xin chào!` | 新早 | 下龍灣 | 河粉 |
| th | 泰國 | `hw|th|สวัสดีค่ะ` | 薩瓦迪卡 | 大皇宮 | 芒果糯米飯 |
| in | 印度 | `hw|hi|नमस्ते` | 那瑪斯戴 | 泰姬瑪哈陵 | 咖哩配烤餅 |
| jp | 日本 | `hw|ja|こんにちは` | 空尼基哇 | — | — |
| gb | 英國 | `hw|en-GB|Hello!` | 哈囉 | 大鐘塔 | 炸魚薯條 |
| de | 德國 | `hw|de|Guten Tag!` | 古騰塔克 | 山上的白色城堡 | 香腸和扭結麵包 |
| es | 西班牙 | `hw|es|¡Hola!` | 歐拉 | 有很多尖塔的大教堂 | 海鮮燉飯 |
| fr | 法國 | `hw|fr|Bonjour !` | 蹦啾 | 鐵塔 | — |
| it | 義大利 | `hw|it|Ciao!` | 翹 | 斜斜的塔 | — |
| ca | 加拿大 | `hw|en-CA|Hello!`、`hw|fr-CA|Bonjour !` | 哈囉、蹦啾 | 大瀑布 | 楓糖漿鬆餅 |
| mx | 墨西哥 | `hw|es-MX|¡Hola!` | 歐拉 | 古老的石頭神廟 | 玉米餅 |
| br | 巴西 | `hw|pt-BR|Olá!` | 歐拉 | 世界最大的雨林和大河 | 起司麵包球 |
| us | 美國 | `hw|en-US|Hello!` | 哈囉 | 大峽谷 | 漢堡 |
| ke | 肯亞 | `hw|sw|Jambo!` | 江波 | 動物大搬家的大草原 | 玉米糕 |
| ma | 摩洛哥 | `hw|ar-MA|سلام` | 薩蘭 | 大沙漠 | 尖帽子鍋 |
| eg | 埃及 | `hw|ar-EG|سلام` | 薩蘭 | 世界上數一數二長的大河 | 口袋餅 |
| au | 澳洲 | `hw|en-AU|Hello!` | 哈囉 | 像白色貝殼的歌劇院 | 肉派 |
| nz | 紐西蘭 | `hw|en-NZ|Kia ora!` | 奇亞歐拉 | 綿羊很多的大草原 | 奇異果 |

## 遊樂園禮物（第 56～60 章第 3、6、9 關；照第 51～55 章 G22 的做法，玩「護照蓋章」）
貼紙圖用 B30 的 ART30.land／food／obj 放在圓形貼紙裡（沒有圖時用小圖示），程式在 mods/n30b_passport.js 的 GIFTS。送禮句用 G22 原本的句子，名字唸「T10.PS30_giftNN」（PS30_pass.tsv）。
| 章 | 第 3 關 | 第 6 關 | 第 9 關 |
|---|---|---|---|
| 56 | 下龍灣貼紙 | 芒果糯米飯貼紙 | 白色圓頂貼紙 |
| 57 | 大鐘塔貼紙 | 扭結麵包貼紙 | 小火車貼紙 |
| 58 | 楓葉貼紙 | 大瀑布貼紙 | 起司麵包球貼紙 |
| 59 | 吉普車貼紙 | 小船貼紙 | 尖帽子鍋貼紙 |
| 60 | 歌劇院貼紙 | 奇異果貼紙 | 星光飛船貼紙 |

## 角色和獎品 id（照 B30 的 art30_api.txt）
| id | 名字 | 誰畫 |
|---|---|---|
| elephant56 owl57 beaver58 meerkat59 platypus60 | 五位筆友 | B30（ART30.friend／CH56；沒有圖時 A30 畫圓圓的暫代） |
| traveler30／b_traveler30 | 小旅行家風衣（第 56 章） | B30（S56.DRESS／S56.BOY） |
| worldmap30 | 世界地圖牆（第 57 章，房間「世界角落」world30） | B30（S56.ROOM） |
| shelf30 | 紀念品架（第 58 章，房間「世界角落」world30） | B30（S56.ROOM） |
| kiwi30 | 奇異鳥（第 59 章寵物） | B30（PET56.kiwi30） |
| fest30／b_fest30 | 世界朋友慶典服（第 60 章） | B30 |
| cert10_princess／cert10_prince（V2） | 星光世界小使者獎狀 | A30 |
| zy60_princess／zy60_prince（V2） | 注音字母小達人證書＋獎盃（H30.addTrophy('zy60')） | A30 |

## 查證出處（2026-12-08 查；國家知識只寫簡單、不會變的事）
- 各國基本資料（國名、首都、語言）：外交部領事事務局「國家/地方政府基本資料」https://www.boca.gov.tw/sp-foof-countrycp-03-9-6b662-04-1.html （越南頁；其他國家在同一個查詢系統 https://www.boca.gov.tw/sp-foof-country-1.html ）
- 國旗顏色和比例：照遊戲 2.6 地球儀小卡已上架的國旗（mods/n26g_game.js 的 FLAGS，比例照各國官方規定，出處見 dev/game26.txt）；另對照維基百科各國國旗頁：
  越南 https://en.wikipedia.org/wiki/Flag_of_Vietnam 、肯亞（黑紅綠、白邊、中間馬賽盾牌和兩支矛）https://en.wikipedia.org/wiki/Flag_of_Kenya 、https://www.britannica.com/topic/flag-of-Kenya 、
  澳洲／紐西蘭（澳洲白色七角星和南十字；紐西蘭四顆紅色白邊五角星）https://difference.wiki/australia-flag-vs-new-zealand-flag 。
- 加拿大英文、法文都是官方語言：加拿大政府〈The Official Languages Act and you〉https://www.canada.ca/en/treasury-board-secretariat/services/values-ethics/official-languages/official-languages-act-and-you.html
- 下龍灣、泰姬瑪哈陵、雪梨歌劇院、大堡礁、大峽谷、奇琴伊察等是世界遺產：UNESCO World Heritage List https://whc.unesco.org/en/list/
- 奇異鳥不會飛：紐西蘭保育部 https://doc.govt.nz/kiwi 、紐西蘭觀光局 https://www.newzealand.com/nz/feature/five-surprising-kiwi-facts/
- 非洲南邊的海邊有企鵝（開普敦 Boulders 企鵝區）：南非國家公園管理局 https://www.sanparks.org/parks/table-mountain/what-to-do/attractions/boulders-penguin-colony
- 肯亞馬賽馬拉的動物大遷徙：肯亞觀光局 Magical Kenya https://magicalkenya.com/us/event/wildebeest-migration/
- 注音筆順：教育部《國語注音符號手冊》韻符筆順圖 https://language.moe.gov.tw/001/Upload/files/site_content/M0001/juyin/html_en/index.html ，圖檔在同一個資料夾的 images/：
  ㄢ 30_1.png、30.png（2 畫：橫撇；豎、橫、撇，末筆不鉤）　ㄣ 31.png（1 畫，沒有 31_1）　ㄤ 32_1.png、32_2.png、32.png（3 畫：橫；撇；豎彎，末筆不鉤）　ㄥ 33.png（1 畫，沒有 33_1）　ㄦ 34_1.png、34.png（2 畫：撇；豎彎，末筆不鉤）。
  2026-12-08 用雲端瀏覽器逐張打開核對。內容稿原本寫「ㄣ2、ㄥ2」，手冊是 1 畫，主對話確認照手冊。結合韻照「一個符號占一格」（主對話 12-08 決定）：直式上下兩格，上格 ㄧ（寫成橫）／ㄨ／ㄩ，下格 ㄠ／ㄛ／ㄝ，上格寫完自動換下格，示範也一格一格；筆畫用遊戲已核對過的 ㄧ ㄨ ㄩ ㄠ ㄛ ㄝ（第七～九季，同一本手冊）。
  筆順總表：qa/v30/a30/wr/strokes10.png（數字＝第幾筆、圓點＝起筆、箭頭＝收筆）；路線量法 qa/v30/a30/wr（glyph.py、route.py、overlay10.png）。
- 「你好」的說法和字幕擬音照內容稿（content30.md 第二節）；題目只考「聽得出是哪一國」，泰國的你好女生說「卡」、男生說「擴拉」，題目不考。
- 第 13 章「世界」已出的題（金字塔、壽司、披薩、袋鼠、無尾熊、長頸鹿斑馬、北極熊、你好都一樣嗎、自由女神、荷蘭、泡菜、法國麵包、護照、飛機安全帶、富士山、鞠躬、說話不一樣要怎麼做、冰屋、每個國家都有自己的什麼）和第九季 S9Q 逐題對過，這一季的題目不重複（法國、義大利、美國、日本只出換角度的題：你好、斜塔、大峽谷、國旗）。
