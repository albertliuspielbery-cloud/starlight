# 組對照圖（2026-12-03 星光工作室）：每張 iPad 1180×820 原尺寸並排，上面一條標題
from PIL import Image,ImageDraw,ImageFont
F='/home/claude/w/s7/font/GenSenRounded2TW-M.otf'
def font(n): return ImageFont.truetype(F,n)
def pair(out,items,cols=2,scale=1.0,title=''):
    ims=[(Image.open(p).convert('RGB'),lab) for p,lab in items]
    w,h=ims[0][0].size;w=int(w*scale);h=int(h*scale);bar=64;top=70 if title else 0
    rows=(len(ims)+cols-1)//cols
    S=Image.new('RGB',(cols*w+(cols-1)*16,top+rows*(h+bar)+(rows-1)*16),'#FFFFFF');d=ImageDraw.Draw(S)
    if title: d.text((20,14),title,fill='#2A2266',font=font(38))
    for i,(im,lab) in enumerate(ims):
        x=(i%cols)*(w+16);y=top+(i//cols)*(h+bar+16)
        col='#C0392B' if lab.startswith('舊') or lab.startswith('現在') else '#1E7B4F' if lab.startswith('新') or lab.startswith('改') or lab.startswith('示意') else '#2A2266'
        d.rectangle([x,y,x+w,y+bar],fill='#F4F1FF');d.text((x+16,y+12),lab,fill=col,font=font(34))
        S.paste(im.resize((w,h)) if scale!=1 else im,(x,y+bar))
    S.save(out,quality=86);print(out,S.size)
W='work/'
pair('art_01_題目背景_第2章vs第21章.jpg',[(W+'st_02.png','舊：第 2 章 月亮湖小鎮（夜景＋50% 暗紗，2.4 已補小動物）'),(W+'st_21.png','新：第 21 章 星光小超市（家長指定的精緻度）')])
pair('art_02_2.4補畫前後_第8章.jpg',[(W+'bareoff_08.png','2.4 補畫前：第 8 章 冰雪城堡'),(W+'bare_08.png','2.4 補畫後：多了企鵝、雪人、路燈、月亮，還是夜景暗色')])
pair('art_03_新章也空_第39章vs第42章.jpg',[(W+'st_39.png','現在：第 39 章 颱風和地震（場景空、中間發灰、😆 是手機 emoji）'),(W+'st_42.png','新：第 42 章 安靜的圖書館（同一季的滿版場景）')])
pair('art_04_章節地圖白紗_第21章vs第41章.jpg',[(W+'mapc_21.png','現在：第 21 章章節地圖（白紗 50% 還在）'),(W+'mapc_41.png','新：第 41 章章節地圖（沒有白紗）')])
pair('art_05_排隊題emoji_第3章.jpg',[(W+'demo_queue_now.png','現在：第 3 章排隊題，動物全是手機 emoji'),(W+'demo_queue_art.png','示意：改用遊戲已畫好的圖（只在瀏覽器換，熊貓還沒畫）')])
pair('art_07_故事圖比例_第5章vs第33章.jpg',[(W+'story_05.png','第 5 章：公主約 250px 高、獨角獸約公主的一半'),(W+'story_33.png','第 33 章：公主約 150px、獨角獸只有公主的三成')])
pair('art_08_遊樂園小遊戲.jpg',[(W+'play_chef5.png','現在：小小廚師（借第 33 章廚房＋66% 深色紗）'),(W+'play_piggy5.png','現在：存錢小豬咚咚（沒有場景）'),(W+'play_bike8.png','現在：腳踏車小路（另一套簡化主角臉、底色平塗）'),(W+'play_bath24.png','新：2.4 浴室（有完整場景）')],cols=2)
