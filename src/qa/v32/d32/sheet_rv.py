# 審查後修改的樣張總表：python3 qa/v32/d32/sheet_rv.py（星光工作室 2026-12-22）
import re,pathlib
H=pathlib.Path(__file__).resolve().parent
s=(H/'sheet_p3.py').read_text(encoding='utf-8')
rows='''row('1・A・D 回收手作：大人的手握著工具，連點 20 次都不會卡住',[('rc_hand_car','iPad 紙盒小車（錐子）'),('rc_hand_vase','iPad 寶特瓶花瓶（剪刀）'),('rc_roll2b_land','手機橫放：說明和按鈕都看得到')],420)
row('2・B 地球儀動物的家：每 11 秒再幫一次，地球自己慢慢轉過去、發光；三個按鈕一樣大',[('gl_pick_ipad','iPad'),('gl_hint3','第三次提示'),('gl_pick_land','手機橫放')],400)
row('4・10 小小郵差：朋友收到畫的近景（點朋友會跳、抱抱）',[('pm_cu2_ipad','iPad 近景'),('pm_cu2_land','手機橫放'),('pm_cu2_phone','手機直放')],470)
row('4 隔天來訪：把謝謝卡拖到牆上發亮的圓圈，再打開禮物',[('pm_v2_ipad','拖到發亮的圓圈'),('pm_v5_ipad','貼好、拆禮物'),('pm_v5_land','手機橫放'),('pm_v2_phone','手機直放')],470)
row('8・10 窗外：只放戶外風景，白天、晚上都看得清楚',[('w4_day_ipad','iPad 白天'),('w4_night_ipad','iPad 晚上（有月亮）'),('w4_pick_ipad','挑風景')],430)
row('9 挪位置：放前面就在主角前面，放後面就在主角後面；放好寵物會跑過來看',[('w4_front_ipad','小熊在前面'),('w4_back_ipad','小熊在後面'),('w4_ok_ipad','放好了'),('w4_pick_phone','手機 挑風景')],430)
row('6 旅行地圖：每個地方是大張風景圖',[('cm_map_ipad','iPad'),('cm_map_land','手機橫放'),('cm_map_phone','手機直放')],470)
row('3・C 旅行拍照：小章蓋在沒有人的角落，頭要在框裡才算拍到',[('cm_dev0_ipad','拍照'),('cm_deco_ipad','相框貼紙'),('cm_end_ipad','結束')],430)
row('3 手機',[('cm_deco_land','橫放 相框貼紙'),('cm_end_land','橫放 結束'),('cm_end_phone','直放 結束')],440)
row('7・E 相簿：動物園 40 張、旅行 24 張分開算（旅行滿了只換旅行的），標題改深色',[('al_view','舊存檔 40 張＋旅行 24 張'),('cm_album_ipad','剛拍完的相簿'),('rc_first','5 回收分類：開場邊聽邊動')],430)
'''
a=s.index("row('小修");b=s.index('ims=[]')
s=s[:a]+rows+s[b:];s=s.replace('小小攝影師「去旅行拍照」＋窗外小修','舊遊戲新玩法＋我的家：審查後的修改').replace('sample_d32_p3.jpg','sample_d32_rv.jpg')
exec(compile(s,str(H/'sheet_p3.py'),'exec'),{'__file__':str(H/'sheet_p3.py'),'__name__':'__main__'})
