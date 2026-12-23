# 7.2.1 D32 樣張總表：python3 qa/v321/d32/sheet.py（星光工作室 2026-12-23）
import re,pathlib
H=pathlib.Path(__file__).resolve().parent;P=H.parents[1]/'v32/d32/sheet_p3.py'
s=P.read_text(encoding='utf-8')
rows='''row('我的小樂團｜點一點就演奏，四位都上台天空變亮、彩虹出來',[('bd_menu_ipad','選單多一張大卡'),('bd_start_ipad','一開始：灰灰的雲'),('bd_all_ipad','四位都演奏')],430)
row('驚喜：音符泡泡、聚光燈獨奏、上台跳舞的朋友；演出',[('bd_ev_bub_ipad','音符泡泡'),('bd_ev_solo_ipad','聚光燈獨奏'),('bd_show_ipad','演出（錄她點的）')],430)
row('落幕後自動重播 → 選封面 → 存起來（最多 3 首）→ 客廳小鋼琴也能聽',[('bd_replay_ipad','重播她的歌'),('bd_cover_ipad','選封面'),('bd_end_ipad','結束'),('bd2_piano','客廳小鋼琴')],330)
row('手機',[('bd_all_phone','直放'),('bd_show_phone_b','直放 王子版'),('bd_end_phone','直放 結束'),('bd_all_land','橫放'),],470)
row('十位樂手和徽章（全部圓潤全身、手會動）',[('bd_art','')],620)
row('小船載客｜選船 → 點朋友上船 → 越重越低',[('bt_menu_ipad','選單多一張大卡'),('bt_pick_ipad','選一艘小船'),('bt_full_ipad','快坐不下囉')],430)
row('太重就沉下去（好笑）→ 救生衣＋游泳圈浮上來 → 小魚推船上來再試',[('bt2_sink_leaf','樹葉船自己會浮'),('bt2_push','小魚推上來'),('bt_blow_ipad','按住大風車吹過去')],430)
row('半路的小事件（每次不一樣）、第 5 趟大烏龜',[('bt_ev_rain2_ipad','下雨撐傘'),('bt_ev_duck_ipad','鴨子排隊'),('bt2_ev2','青蛙搭船'),('bt2_turtle','大烏龜')],330)
row('手機',[('bt_pick_phone','直放 選船'),('bt_load0_phone','直放 岸邊'),('bt_arrive_phone','直放 數一數'),('bt_full_land','橫放')],470)
row('手機橫放、結束',[('bt_arrive_land','橫放 到對岸'),('bt_end_land','橫放 結束'),('bt_end_ipad','iPad 結束')],330)
'''
a=s.index("row('小修");b=s.index('ims=[]')
s=s[:a]+rows+s[b:];s=re.sub(r"星光小冒險 3\.2｜[^　]*　2026-12-22","星光小冒險 3.2 補齊（7.2.1）｜我的小樂團、小船載客　2026-12-23",s).replace('sample_d32_p3.jpg','sample_d32_v321.jpg')
exec(compile(s,str(P),'exec'),{'__file__':str(H/'x.py'),'__name__':'__main__'})
