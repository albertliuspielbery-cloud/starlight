# 3.4 商店文字（zh-Hant、en-US；其他英文區由 mk_en_locales 產生）
import re
M='/home/claude/w/repo/appstore/metadata/'
import subprocess
R0=lambda p:subprocess.run(['git','-C','/home/claude/w/repo','show','origin/app-3.3:appstore/metadata/'+p],capture_output=True,text=True,check=True).stdout   # 從 3.3 的版本改，可以重跑
R=lambda p:open(M+p,encoding='utf8').read()
def W(p,t):open(M+p,'w',encoding='utf8').write(t)
def rep(t,a,b,n=1):
    assert t.count(a)==n,(t.count(a),a[:60]);return t.replace(a,b)
W('zh-Hant/release_notes.txt','''這次有三位新朋友加入，迷宮也變大了。

【三位新朋友】
・米亞愛做東西、里歐愛看星星、露比愛跑步，從第 2 章開始陪孩子一起冒險
・故事、題目、我的家和小遊戲裡都會遇到他們，認識以後會送小禮物

【迷宮大冒險】
・30 關，走過森林、海底、糖果、冰雪、星空，每次的路都不一樣
・每 5 關有一座比畫面還大的迷宮；後面還要上樓下樓、照順序送禮物
・迷路了，按一下寵物就會帶路，不怕走不出來
・闖關的時候也會遇到迷宮

【願望星】
・孩子好好吃飯、有禮貌、自己收玩具，爸媽可以在家長專區送他一顆願望星
・九種顏色代表九件好事，掛在孩子的房間裡，也收進收藏櫃；十顆會連成一個星座

【首頁重新畫過，還會跟著時間變】
・新的城堡、花園和小村莊
・首頁、遊樂園、大地圖和我的家，會跟著時間變成早上、白天、黃昏、晚上，也可以由家長固定

【iCloud 自動備份】
・換新的 iPhone、iPad，或是刪掉重裝，都可以接著玩
・預設關閉，由家長在家長專區打開；資料存在您自己的 iCloud，我們看不到

【其他】
・新的塗色頁六張，手作小工坊多了「五個好朋友紙偶」
・三樣新配件：護目鏡、圓眼鏡、髮帶
・選王子當主角，公主也會一起出現在故事裡
・修正王子換好的衣服、帽子，重新打開遊戲後會變回去的問題
・修正故事字幕把詞拆開、手機橫放時人物被切到等問題
''')
W('zh-Hant/promotional_text.txt','3.4 更新：孩子好好吃飯、自己收玩具，就送他一顆願望星，掛在房間裡。米亞、里歐、露比三位新朋友一起闖關，「迷宮大冒險」有 30 關，每次的路都不一樣。沒有廣告、可以離線玩，每天玩多久由爸媽決定。\n')
t=R0('zh-Hant/description.txt')
a=t.index('【第十三季「好朋友的心」（3.3 新內容）】');b=t.index('【學習內容】')
t=t[:a]+'''【三位新朋友（3.4 新內容）】
米亞愛做東西，做壞了就再試一次。里歐愛看星星，喜歡安靜地慢慢看。露比跑得很快，也願意停下來等慢的人。他們從第 2 章開始加入，故事、題目、我的家和小遊戲裡都會遇到。

【願望星】
孩子好好吃飯、有禮貌、自己收玩具，爸媽可以在家長專區送他一顆願望星。九種顏色代表九件好事，掛在孩子的房間裡，也收進收藏櫃，十顆會連成一個星座。送出去的星星不會收回。

【迷宮大冒險】
30 關，走過森林、海底、糖果、冰雪、星空，每次的路都不一樣。每 5 關有一座比畫面還大的迷宮，路上要找對的注音、字母、數字鑰匙開門。迷路了，按一下寵物就會帶路。也可以自己畫一個迷宮，請爸爸媽媽走走看。

'''+t[b:]
t=rep(t,'・今天的小客人：','・白天和晚上：首頁、遊樂園、大地圖和自己的家會跟著時間變，晚上看得到星星和月亮。\n・今天的小客人：')
t=rep(t,'報告只存在這台裝置。','報告只存在這台裝置，您打開 iCloud 備份時才會多存一份到自己的 iCloud。')
t=rep(t,'・一台裝置可以有好幾個小朋友，各自有自己的進度和設定。','・一台裝置可以有好幾個小朋友，各自有自己的進度和設定。\n・iCloud 自動備份：由家長決定要不要打開（預設關閉）。換手機或重新安裝，都可以接著玩；資料存在您自己的 iCloud，我們看不到。')
W('zh-Hant/description.txt',t)
W('en-US/release_notes.txt','''Three new friends join the adventure, and the mazes get bigger.

THREE NEW FRIENDS
• Mia loves making things, Leo loves stargazing, and Ruby loves to run. They join in from Chapter 2
• Kids meet them in stories, questions, mini-games, and at home, and each brings a small gift

MAZE ADVENTURE
• 30 levels through forest, sea, candy, snow, and stars, with a new path every time
• Every fifth level is a maze bigger than the screen. Later ones add stairs and deliveries in order
• Tap the pet any time to see the way, so no one gets stuck
• Mazes also appear in the story chapters

WISH STARS
• When your child eats well, is polite, or tidies up, send a wish star from the Parents' Area
• Nine colors for nine good habits. Stars hang in your child's room and in the collection cabinet, and ten make a constellation

A NEW HOME SCREEN, DAY AND NIGHT
• A new castle, garden, and little village
• The home screen, park, world map, and your child's house change from morning to night with the clock. Parents can also keep it on day or night

ICLOUD BACKUP
• Keep playing on a new iPhone or iPad, or after reinstalling
• Off by default. A parent turns it on in the Parents' Area, and the data stays in your own iCloud, where we can't see it

ALSO NEW
• Six coloring pages and a paper puppet craft with all five friends
• Goggles, round glasses, and a headband to wear
• When kids play as the prince, the princess now joins the story too
• A fix for the prince's outfits and hats changing back when the app reopens
• Fixes for story captions and for characters cut off on phones held sideways
''')
W('en-US/promotional_text.txt','New in 3.4: send a wish star when your child eats well or tidies up. Three new friends join in, and Maze Adventure has 30 levels. All Zhuyin, spoken in Taiwan Mandarin.\n')
t=R0('en-US/description.txt');a=t.index('NEW IN 3.3');b=t.index('HOW TO UNLOCK')
t=t[:a]+'''NEW IN 3.4
• Three new friends join from Chapter 2: Mia the maker, Leo the stargazer and Ruby the runner.
• Wish stars: send one from the Parents' Area when your child eats well, is polite or tidies up. Ten make a constellation.
• Maze Adventure: 30 levels with a new path every time. Find the right key for each gate, or draw your own maze.
• Day and night: the new home screen, park and map follow the clock.
• iCloud backup: off by default. Turn it on in the Parents' Area to keep playing on a new device.

'''+t[b:]
t=rep(t,'all data stays on your device.','data stays on your device or in your own iCloud.');t=rep(t,'If a child taps a locked chapter, they simply hear "Mom or Dad can open new adventures for you!" in Mandarin—no store screen pops up.','A locked chapter just says "Mom or Dad can open new adventures for you!" in Mandarin. No store screen pops up.');t=rep(t,'with a postcard and a small gift.','with a postcard and a gift.');t=rep(t,'and adjustable handwriting sensitivity.','and handwriting sensitivity.');t=rep(t,'like brushing teeth and bathing.','like brushing teeth.');t=rep(t,'little chef, ','');t=rep(t,'so pre-readers can play independently.','so pre-readers can play on their own.');t=rep(t,' with a magic sparkle.','.');t=rep(t,'little dentist, rocket flight','rocket flight');W('en-US/description.txt',t)
t=R0('review_information/notes.txt')
t=rep(t,'All progress is stored on the device.','All progress is stored on the device (plus an optional iCloud backup, see 3.4 below).')
t=rep(t,'It makes no network requests of its own.','It makes no network requests of its own; the optional iCloud backup is synced by iOS to the family\'s own iCloud.')
t=rep(t,'photos are stored only on the device.','photos are stored on the device.')
t=rep(t,'Nothing leaves the device unless a parent sends it (iOS share sheet / clipboard / own email app), each behind the parental gate.','Nothing leaves the device unless a parent sends it (iOS share sheet / clipboard / own email app) or turns on iCloud backup, each behind the parental gate.')
a=t.index('NEW since 3.1')
t=t[:a]+'''NEW since 3.3: three new characters added to existing chapters, a 30-level maze mode, day and night artwork that follows the device clock (time only, no location), and "wish stars", a reward a parent sends from the parental-gated area for everyday good habits (max three a day; they cannot be bought). The parental-gated area also has a "留個評分" row that opens this app's App Store page; nothing is given in return. No new in-app purchases.
iCloud backup is optional, off by default, and can only be turned on by a parent behind the parental gate. It uses NSUbiquitousKeyValueStore to keep the child's game progress and in-game nickname in the family's own iCloud. We have no server and no access to that data. To test: title screen → "家長專區" (Parents, top-left) → answer the multiplication question → "iCloud 自動備份" → "開啟自動備份" (Turn On).
'''
W('review_information/notes.txt',t)
import glob
for p,mx in (('release_notes',4000),('promotional_text',170),('description',4000)):
    for l in ('zh-Hant','en-US'):
        x=R(f'{l}/{p}.txt').strip();bad=re.findall(r'免費|真人|[ㄅ-ㄩ]|\bfree\b|\bprice',x,re.I);print(l,p,len(x),'上限',mx,'OK' if len(x)<=mx else '超過',bad)
print('notes',len(R('review_information/notes.txt')))
