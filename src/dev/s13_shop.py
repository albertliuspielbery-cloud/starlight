# -*- coding: utf-8 -*-
# 第十三季能換的東西（s13_tower.py 之後 exec 進來）　2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室）
# n34a4_shop13.js 用 window.__s13data.SHOP13、SH33；台詞 → lines/SH33_shop.tsv。圖是 B33 的 ART33.item(id)，名字跟 ART33.ITEM_NAME 一樣（撞名改過：亮亮愛心髮夾、毛球毛線帽）。
# 代號、名字、種類、gem 寶石／big 大寶石、顆數、完成第幾章上架、王子版代號、王子版名字
SHOP13 = [
 ('bow33', '亮亮愛心髮夾', 'clip', 'gem', 15, 71, 'b_heart33', '愛心徽章'),
 ('daisy33', '小雛菊種子', 'farm', 'gem', 25, 71, '', ''),
 ('alb33_pals', '好朋友塗色本', 'col', 'big', 4, 71, '', ''),
 ('pillow33', '愛心抱枕', 'room', 'gem', 20, 72, '', ''),
 ('tower33_garden', '城堡花園', 'game', 'big', 2, 72, '', ''),
 ('mk33_card', '立體愛心卡', 'craft', 'big', 3, 72, '', ''),
 ('raincoat33', '春天小雨衣', 'dress', 'gem', 20, 73, 'b_raincoat33', '春天小雨衣'),
 ('soap33', '愛心肥皂盤', 'bath', 'gem', 20, 73, '', ''),
 ('mk33_puppet', '紙袋小手偶', 'craft', 'big', 3, 73, '', ''),
 ('knit33', '毛球毛線帽', 'head', 'gem', 15, 74, '', ''),
 ('phone33', '紙杯小電話亭', 'room', 'gem', 20, 74, '', ''),
 ('ck33_cookie', '愛心餅乾', 'chef', 'big', 3, 74, '', ''),
 ('bookworm33', '小書蟲吊帶裝', 'dress', 'gem', 20, 75, 'b_bookworm33', '小書蟲吊帶裝'),
 ('onsen33', '水豚溫泉木桶', 'pet', 'gem', 20, 75, '', ''),
 ('wand33', '泡泡魔棒', 'bath', 'gem', 20, 75, '', ''),
]
assert sum(x[4] for x in SHOP13 if x[3] == 'gem') == 195, '寶石要 195 顆（content33 第八節）'
assert sum(x[4] for x in SHOP13 if x[3] == 'big') == 15, '大寶石 15 顆，加寵物遊戲室 10 顆（B33 的 n34b5 自己登記）共 25'
def _cnq13(n):
    D = '零一二三四五六七八九'
    if n == 2: return '兩'
    if n <= 10: return '十' if n == 10 else D[n]
    if n < 20: return '十' + (D[n % 10] if n % 10 else '')
    return D[n // 10] + '十' + (D[n % 10] if n % 10 else '')
SH33 = {}
# 照 3.2 的規則（s12_data.py）：換裝間、房間裡 20 顆以上的用大寶石換（寶石÷20 四捨五入）；穿的 20 顆以下走換裝間原本的流程，只留「換到○○了！」。
for _id, _n, _k, _u, _c, _ch, _bid, _bn in SHOP13:
    _big = _u == 'big' or (_c >= 20 and _k in ('dress', 'clip', 'head', 'room'))
    _c2 = _c if _u == 'big' else (max(1, int(_c / 20 + 0.5)) if _big else _c)
    _w = '大寶石' if _big else '寶石'
    for _i, _nm in [(_id, _n)] + ([(_bid, _bn)] if _bid else []):
        if not (_k in ('dress', 'clip', 'head') and not _big):
            SH33[f'SH33_need_{_i}'] = f'收集{_cnq13(_c2)}顆{_w}，就可以換{_nm}喔！'
            SH33[f'SH33_ask_{_i}'] = f'要用{_cnq13(_c2)}顆{_w}換{_nm}嗎？'
        SH33[f'SH33_yay_{_i}'] = f'換到{_nm}了！'
SH33['SH33_yay_tower33_garden'] = '城堡花園打開了！去蓋積木塔看看吧！'
SHOP13D = [dict(id=x[0], name=x[1], kind=x[2], unit=x[3], cost=x[4], ch=x[5], bid=x[6], bname=x[7]) for x in SHOP13]
_cs3 = consts
def consts():
    return _cs3() + [('SHOP13', SHOP13D), ('SH33', SH33)]
