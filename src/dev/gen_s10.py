# -*- coding: utf-8 -*-
# 第十季資料 → mods/n30a0_s10data.js、dev/levels10.md（照 gen_s9.py：資料一律從 s10_data.py 來，JS 檔不要手改）
# 2026-12-08　星光工作室 Starlight Studio　著作權與 IP 屬於星光工作室
# 用法：python3 dev/gen_s10.py
# 國旗退路圖：從 mods/n26g_game.js 的 FLAGS（2.6 地球儀小卡，比例照各國官方規定）抄 19 面，B30 的 ART30.flag 沒有時用。
import json, os, sys, subprocess, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, H)
import s10_data as d

ROOT = os.path.dirname(H)
OUT = os.path.join(ROOT, 'mods', 'n30a0_s10data.js')
HEAD = '''/* ================= 3.0 第十季「星光世界之旅」第五十六～六十章：資料（dev/gen_s10.py 從 dev/s10_data.py 產生，不要手改） =================
   2026-12-08　星光工作室 Starlight Studio　｜　故事、角色（小象嘟嘟、鐘塔貓頭鷹咕咕、河狸木木、狐獴望望、鴨嘴獸扁扁）、台詞、題目都是星光工作室原創，著作權與 IP 屬於星光工作室。
   內容：S10D（各章，結構同 S9D）、S10Q（三選一）、S10FIN（季完結、獎狀）、ZY60（注音字母小達人）、COUNTRY（19 國：國旗、你好錄音 key、地方、食物）、
   STAMP（每章蓋章的國家）、PARK_CONT（遊樂園護照每一洲的國家）、FLAGFB（國旗退路圖，抄自 n26g）、其他照第九季。關卡表：dev/levels10.md。 */
'''

SRC = """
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
"""


def flag_fb():
    s = open(os.path.join(ROOT, 'mods', 'n26g_game.js'), encoding='utf-8').read()
    i = s.index('const FLAGS=') + len('const FLAGS=')
    F, _ = json.JSONDecoder().raw_decode(s[i:])
    return {k: F[k] for k in d.COUNTRY if k in F}


def levels_md(ver):
    o = [f"""# 第十季關卡表（第 56～60 章）—— A30 寫，B30 看這份

2026-12-08　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　{ver}

- 這份由 dev/gen_s10.py 從 dev/s10_data.py 產生（資料是正本）。A30 複本：/home/claude/w/s7_a30（App 9612）。
- 第 1～9 關每關 3 題：一題三選一（`quiz:<tag>`）、一題寫字（`write:<字>:<步>` 或複習 `R:`）、一題動手玩；第 10 關只放 `quest30:<章>`（大冒險）。
- 三選一的 tag：56 `亞洲鄰居`、57 `歐洲城堡`、58 `美洲瀑布`、59 `非洲草原`、60 `世界朋友`（題庫在 s10_data.py 的 Q，每章 13～14 題）。
- 第十季資料：`window.__s10data`；接上以後 `window.__s10on===1`、`window.__s10={{SZ,CI0,CIL,CH10,D10,…}}`。CHAPTERS 的 index：第 56 章＝55 ～ 第 60 章＝59。
- 新題型（A30，mods/n30a2_types.js）：`flag30`（國旗配對）、`hello30`（聽你好）、`pass30`（護照蓋章）、`pin30`（結合韻、三拼拼拼看）、`ear30`（ㄣ／ㄥ聽音分辨）、
  `shape30`（國旗裡的形狀、數條紋）、`same30`（左右一樣、比輕重）、`chart30`（圖示圖表）、`quest30`（大冒險）。說明在 dev/a30.txt。
"""]
    for c in d.CH:
        D = d.S10D[c]
        o.append(f"\n## 第 {c} 章　{D['name']}（場景 {D['bg']}，幫手 {D['helper0']}，學 {D['learn'] or '總複習'}）\n| 關 | 名稱 | 幫手 | 題目 | 獎勵 |\n|---|---|---|---|---|\n")
        for i, L in enumerate(D['levels']):
            o.append(f"| {i+1} | {L[0]} | {L[1]} | {', '.join(L[3])} | {L[4]} |\n")
        P = D['prize']
        pz = '、'.join(f"{k} `{v[0]}` {v[1] if len(v) == 2 else v[2]}" for k, v in P.items() if k != 'items')
        o.append(f"\n- 章末獎品：{pz}\n- 護照蓋章：{'、'.join(d.COUNTRY[x]['n'] for x in d.STAMP[c])}\n")
        o.append('- 題庫：\n' + ''.join(f"  {k+1}. {q[0]}（{q[1][1]}）\n" for k, q in enumerate(d.Q[c])))
    o.append('\n## 十九個國家（國旗、你好、地方、食物）\n| 代碼 | 國家 | 你好（錄音 key） | 字幕 | 地方 | 食物 |\n|---|---|---|---|---|---|\n')
    for k, v in d.COUNTRY.items():
        o.append(f"| {k} | {v['n']} | `{v['hw']}`{'、`'+v['hw2']+'`' if v.get('hw2') else ''} | {v['say']} | {v['land'] or '—'} | {v['food'] or '—'} |\n")
    o.append('\n## 遊樂園禮物（第 56～60 章第 3、6、9 關；照第 51～55 章 G22 的做法，玩「護照蓋章」）\n'
             '貼紙圖用 B30 的 ART30.land／food／obj 放在圓形貼紙裡（沒有圖時用小圖示），程式在 mods/n30b_passport.js 的 GIFTS。'
             '送禮句用 G22 原本的句子，名字唸「T10.PS30_giftNN」（PS30_pass.tsv）。\n| 章 | 第 3 關 | 第 6 關 | 第 9 關 |\n|---|---|---|---|\n')
    for c in range(56, 61):
        o.append(f"| {c} | " + ' | '.join(d.G30GIFT[(c-56)*3+k] for k in range(3)) + ' |\n')
    o.append('\n## 角色和獎品 id（照 B30 的 art30_api.txt）\n'
             '| id | 名字 | 誰畫 |\n|---|---|---|\n'
             '| elephant56 owl57 beaver58 meerkat59 platypus60 | 五位筆友 | B30（ART30.friend／CH56；沒有圖時 A30 畫圓圓的暫代） |\n'
             '| traveler30／b_traveler30 | 小旅行家風衣（第 56 章） | B30（S56.DRESS／S56.BOY） |\n'
             '| worldmap30 | 世界地圖牆（第 57 章，房間「世界角落」world30） | B30（S56.ROOM） |\n'
             '| shelf30 | 紀念品架（第 58 章，房間「世界角落」world30） | B30（S56.ROOM） |\n'
             '| kiwi30 | 奇異鳥（第 59 章寵物） | B30（PET56.kiwi30） |\n'
             '| fest30／b_fest30 | 世界朋友慶典服（第 60 章） | B30 |\n'
             '| cert10_princess／cert10_prince（V2） | 星光世界小使者獎狀 | A30 |\n'
             '| zy60_princess／zy60_prince（V2） | 注音字母小達人證書＋獎盃（H30.addTrophy(\'zy60\')） | A30 |\n')
    o.append(SRC)
    return ''.join(o)


def main():
    parts = [HEAD, '(function(){\n']
    names = []
    for name, val in d.consts():
        parts.append(f'const {name}={json.dumps(val, ensure_ascii=False, separators=(",", ":"))};\n'); names.append(name)
    parts.append(f'const FLAGFB={json.dumps(flag_fb(), ensure_ascii=False, separators=(",", ":"))};\n'); names.append('FLAGFB')
    parts.append('window.__s10data={' + ','.join(names) + '};window.S10FIN=S10FIN;\n})();\n')
    js = ''.join(parts)
    open(OUT, 'w', encoding='utf-8').write(js)
    r = subprocess.run(['node', '-e', f"global.window={{}};require('vm').runInThisContext(require('fs').readFileSync({json.dumps(OUT)},'utf8'));const D=window.__s10data;console.log('S10D',Object.keys(D.S10D).length,'S10Q',D.S10Q.length,'FLAGFB',Object.keys(D.FLAGFB).length)"], capture_output=True, text=True, timeout=30)
    print(r.stdout.strip() or r.stderr.strip()[:400])
    print('寫好', OUT, len(js.encode('utf-8')), 'bytes')
    md = os.path.join(H, 'levels10.md'); open(md, 'w', encoding='utf-8').write(levels_md('第 1 版（台北 ' + (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)).strftime('%m-%d %H:%M') + '）'))
    print('寫好', md)

if __name__ == '__main__':
    main()
