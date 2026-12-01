# -*- coding: utf-8 -*-
# 第九季資料 → mods/m8ta_s9data.js、dev/levels9.md（照 gen_s8.py：資料一律從 s9_data.py 來，JS 檔不要手改）
# 2026-11-28　星光工作室 Starlight Studio　著作權與 IP 屬於星光工作室
# 用法：python3 dev/gen_s9.py
import json, os, sys, subprocess, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
import s9_data as d

OUT = os.path.join(os.path.dirname(H), 'mods', 'm8ta_s9data.js')
HEAD = '''/* ================= 2.4 第九季「星光地球探險」第五十一～五十五章：資料（dev/gen_s9.py 從 dev/s9_data.py 產生，不要手改） =================
   2026-11-28　星光工作室 Starlight Studio　｜　故事、角色（機器人嘀嘀、小水滴滴滴、駱駝爺爺、大樹爺爺）、台詞、題目都是星光工作室原創，著作權與 IP 屬於星光工作室。
   內容：S9D（各章，結構同 S8D）、S9Q（三選一：[tag, 題目, [圖, 正解], [[圖,錯],[圖,錯]], 說明]，S9D[c].q0 起算）、S9FIN（季完結、獎狀）、S9QTAG、S9PT（自由練習）、
   S9FB（題型還沒有時的備用）、S9HANDS（動手題的題型）、S9TH（破關小劇場點綴）、S9BOOKS（故事屋新書）、S9DEX、S9FRIENDS、SEG9（App 購買介紹）、S9PARENT（給爸爸媽媽）、
   S9SEG（拆段故事的預算結果）、S9G24（第 51～55 章遊樂園禮物 15 樣）、S9G24GAME（新遊戲的名稱、畫面、開放章）。
   最後一段：遊樂園禮物接到 2.2 的禮物核心（G22，m9zb 排在這個檔後面，所以用 setter 等它建好再加進去）。
   關卡表：dev/levels9.md。 */
'''

# 接 G22：m9zb 寫 window.G22=Object.assign(window.G22||{},{ITEMS,…})、m9zd 寫 Object.assign(G22,{…,SCR,…})、m9zk 寫 G22.GAMENAME=…
# → 先放一個帶 setter 的 window.G22，指定 ITEMS／SCR／GAMENAME 時就把第九季的加進去（已經有同 id 或同章同關的就不加）。
G22HOOK = r'''(function(G){try{
const X=G.__s9data;if(!X||!Array.isArray(X.S9G24))return;
const NEW=X.S9G24,GM=X.S9G24GAME||{};
const addItems=a=>{try{if(Array.isArray(a))NEW.forEach(x=>{if(!a.some(y=>y&&(y.id===x.id||(y.ch===x.ch&&y.lv===x.lv))))a.push(Object.assign({},x))})}catch(e){}};
const appCh=n=>{try{return typeof G.__appOpen==='function'?!!G.__appOpen(n-1):true}catch(e){return true}};
const chDone=()=>{try{return G.__ev?+G.__ev('S.chDone||0'):0}catch(e){return 0}};
const scrOk=s=>{try{return !!G.__ev&&G.__ev('typeof SCREENS!=="undefined"&&typeof SCREENS['+JSON.stringify(s)+']==="function"')}catch(e){return false}};
const gate9=g=>{try{const m=(g==='bath'||g==='bath24')?(G.__BATH24||G.__BT24):g==='puzzle9'?G.__PZ9:null;if(m&&typeof m.gate==='function')return m.gate()||''}catch(e){}return ''};
function open9(g){try{const v=GM[g];if(!v)return false;const scr=v[1],n=+v[2]||0;if(!scrOk(scr))return false;if(n&&(chDone()<n||!appCh(n)))return false;return !gate9(g)}catch(e){return false}}
const OV={};
const addScr=o=>{try{if(!o||typeof o!=='object')return;Object.keys(GM).forEach(g=>{const d=Object.getOwnPropertyDescriptor(o,g);if(d&&(d.get||d.value))return;
  Object.defineProperty(o,g,{enumerable:true,configurable:true,get:()=>OV[g]!==undefined?OV[g]:(open9(g)?GM[g][1]:undefined),set:v=>{OV[g]=v}})})}catch(e){}};
const addName=o=>{try{if(o&&typeof o==='object')Object.keys(GM).forEach(g=>{if(!o[g])o[g]=GM[g][0]})}catch(e){}};
const T=G.G22&&typeof G.G22==='object'?G.G22:{};
const box={};
[['ITEMS',addItems],['SCR',addScr],['GAMENAME',addName]].forEach(([k,f])=>{box[k]=T[k];try{if(box[k]!=null)f(box[k])}catch(e){}
 try{Object.defineProperty(T,k,{enumerable:true,configurable:true,get:()=>box[k],set:v=>{box[k]=v;f(v)}})}catch(e){}});
G.G22=T;T.S9={NEW,GM,open9};
}catch(e){console.log('s9 g22',e)}})(window);
'''

LV_HEAD = """# 第九季關卡表（第 51～55 章）—— A9 寫，T9／ART9／W9／BATH／MG 看這份

2026-11-28　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　{ver}

- 這份由 dev/gen_s9.py 從 dev/s9_data.py 產生（資料是正本）。有改會更新最上面的版次。A9 複本：/home/claude/w/s7_s9data（App 9112）。
- 第 3 版（12-01 接手）：浴室三樣禮物的名稱和「放進浴室了！」改由 BATH 的 lines/bt24.tsv 念，A9 台詞拿掉重複的 4 句；浴室開放狀態也認 `bath24`（照 BATH）；MG 三樣（ps_newletter 郵差的愛心包裹、rk_planet 藍色的海王星、rc_newbin 舊衣回收箱）和 T9 的 pz_penguin 對過最新說明檔，一致；關卡表不變。
- 第 2 版改了什麼：動手題參數全部改成 T9 types9.md 的寫法；衣服、房間名稱照 ART9；禮物名稱照 MG、T9；浴室禮物 game 改 `bath24`（照 BATH）；故事屋場景照 ART9 的 BG51_STORY；三個關卡名稱縮短。
- 第 1～9 關每關 3 題：一題三選一（`quiz:<tag>`，A9 的新題庫）、一題寫字（`write:<字>:<步>`，W9 的資料；第 55 章是複習 `R:`）、一題動手玩（T9 的題型）；同一章相鄰兩關不用同一種動手題。
- 第 10 關只放 `quest9:<章>`（T9 的大冒險關，整關就是大冒險）。
- 題型還沒在 A9 的複本時，m8tc 出題那一刻換成備用題型（S9FB：大部分換成這一章的 `quiz:<tag>`，`pin9`→`pin8:auto`、`clock9`→`clock:s7`），整合後自動用真的。
- 三選一的 tag：51 `圓圓地球`、52 `七大洲`、53 `高山河流`、54 `四個地方`、55 `火山四季`（題庫在 s9_data.py 的 Q，每章 12～13 題，已跟主程式比對不重複）。
- 第九季資料：`window.__s9data`（S9D、S9Q、S9FIN…）；接上以後 `window.__s9on===1`、`window.__s9={{SZ,CI0,CIL,CH9,D9,…}}`。CHAPTERS 的 index：第 51 章＝50 ～ 第 55 章＝54。
"""

API = """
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
"""


def levels_md(ver):
    o = [LV_HEAD.format(ver=ver)]
    for c in d.CH:
        D = d.S9D[c]
        o.append(f"\n## 第 {c} 章　{D['name']}（場景 {D['bg']}，幫手 {D['helper0']}，學 {D['learn'] or '複習'}）\n| 關 | 名稱 | 幫手 | 題目 | 獎勵 |\n|---|---|---|---|---|\n")
        for i, L in enumerate(D['levels']):
            o.append(f"| {i+1} | {L[0]} | {L[1]} | {', '.join(L[3])} | {L[4]} |\n")
        P = D['prize']
        pz = '、'.join(f"{k} `{v[0]}` {v[1] if len(v) == 2 else v[2]}" for k, v in P.items() if k != 'items')
        o.append(f"\n- 章末獎品：{pz or '（季完結）'}\n")
    used = {}
    for c in d.CH:
        for L in d.S9D[c]['levels']:
            for q in L[3]:
                t = q.split(':')[0]
                if t in d.FALLBACK: used.setdefault(t, []).append(q)
    o.append('\n## 用到的參數（給 T9 對照）\n')
    for t, L in used.items():
        o.append(f"- `{t}`：{'、'.join(sorted(set(L), key=L.index))}\n")
    o.append('\n## 角色 id\n| id | 名字 | 誰畫 | 沒有圖時 |\n|---|---|---|---|\n'
             '| didi51 | 機器人嘀嘀（第 26 章那一位的全身版） | ART9 | 現有 `robot` |\n'
             '| drop53 | 小水滴滴滴 | ART9 | 藍色圓圓暫代圖 |\n'
             '| camel54 | 駱駝爺爺（沙漠的嚮導） | ART9 | 暫代圖 |\n'
             '| tree55 | 大樹爺爺（四季） | ART9 | 暫代圖 |\n'
             '| 其他 | bird、owl、star、penguin、dolphin、tern、squirrel、bear、duck、polarbear、giraffe、sloth、monkey | 現有 | — |\n')
    o.append('\n## 獎品 id\n| 章 | 種類 | id | 名稱 |\n|---|---|---|---|\n'
             '| 51 | 房間（探險角落 earth9） | globe9 | 發光地球儀（會轉、會發光） |\n'
             '| 52 | 衣服 | explorer9／b_explorer9 | 探險家帽子和望遠鏡 |\n'
             '| 53 | 衣服 | coat9／b_coat9 | 防寒大外套 |\n'
             '| 54 | 寵物 | camel9 | 小駱駝 |\n'
             '| 55 | 房間（探險角落 earth9） | cal9 | 月曆（另有 earth9both 地球儀和月曆） |\n'
             '| 55 | 獎狀 | cert9_princess／cert9_prince（V2） | 星光地球探險家獎狀 |\n')
    o.append('\n## 遊樂園禮物 15 樣（第 3、6、9 關第一次過關送）\n| 章-關 | id | game | 名稱 | 誰做圖和玩法 |\n|---|---|---|---|---|\n')
    for x in d.G24:
        o.append(f"| {x[1]}-{x[2]} | {x[0]} | {x[3]} | {x[4]} | {x[5]} |\n")
    o.append(API)
    return ''.join(o)


def main():
    parts = [HEAD, '(function(){\n']
    names = []
    for name, val in d.consts():
        parts.append(f'const {name}={json.dumps(val, ensure_ascii=False, separators=(",", ":"))};\n'); names.append(name)
    parts.append('window.__s9data={' + ','.join(names) + '};window.S9FIN=S9FIN;\n})();\n')
    parts.append(G22HOOK)
    js = ''.join(parts)
    open(OUT, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '-e', f"global.window={{}};require('vm').runInThisContext(require('fs').readFileSync({json.dumps(OUT)},'utf8'));const D=window.__s9data;console.log('S9D',Object.keys(D.S9D).length,'S9Q',D.S9Q.length,'G22',window.G22&&window.G22.S9?'hook':'-')"], capture_output=True, text=True, timeout=30)
    print(r.stdout.strip() or r.stderr.strip()[:400])
    print('寫好', OUT, len(js.encode('utf-8')), 'bytes')
    md = os.path.join(H, 'levels9.md'); open(md, 'w', encoding='utf-8').write(levels_md('第 3 版（12-01 台北 ' + (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).strftime('%H:%M') + '）'))
    print('寫好', md)

if __name__ == '__main__':
    main()
