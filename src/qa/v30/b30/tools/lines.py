# B30 台詞檔產生：python3 qa/v30/b30/tools/lines.py（文字跟 mods/n30f、n30g、n30h、n30i 裡的一模一樣）
import json
R='/home/claude/w/s7_b30/lines/'
def W(name,rows,ssml=None):
    seen=set()
    with open(R+name+'.tsv','w',encoding='utf-8') as f:
        for i,t in rows:
            assert i not in seen,i;seen.add(i);f.write(f'{i}\t{t}\n')
    if ssml:
        json.dump(ssml,open(R+name+'_ssml.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print(name,len(rows),'ssml',len(ssml or {}))
POLY=[('背包','背','杯'),('瀑布','瀑','鋪'),('為你拍手','為','位'),('睡覺','覺','叫')]
def sx(rows):
    o={}
    for i,t in rows:
        u=t;hit=False
        for ctx,c,al in POLY:
            if ctx in u:u=u.replace(ctx,ctx.replace(c,f'<sub alias="{al}">{c}</sub>'));hit=True
        if hit:o[i]=u
    return o
# 一、小客人
V=[(56,'小象嘟嘟',['你那天雙手合十說你好，市集的大家都好開心！','下次來亞洲，我們再一起去逛熱鬧的市集吧！'],'我想把你的回信放進我的小背包，塗一塗、貼一貼吧！','這是給你家浴室的小象噴水壺！'),
 (57,'鐘塔貓頭鷹咕咕',['謝謝你幫忙修好鐘塔！','現在鐘塔每天都準時唱歌，小鎮的大家都不會遲到了！'],'我想把你的回信掛在鐘塔上，塗一塗、貼一貼吧！','這是給你家的咕咕鐘！'),
 (58,'河狸木木',['你看瀑布的時候，一直站在欄杆裡面，好棒！','我又幫小河蓋了一座新的小水壩喔！'],'我想把你的回信帶回小河邊，塗一塗、貼一貼吧！','這是給你家的手作小護照材料包！'),
 (59,'狐獴望望',['你坐在吉普車上安安靜靜，動物們都好安心。','我每天站在洞口，幫大家看看有沒有危險！'],'我想把你的回信放在草原的洞口，塗一塗、貼一貼吧！','這是給你家的大草原搬家塗色頁！'),
 (60,'鴨嘴獸扁扁',['世界朋友大會好熱鬧，謝謝你來參加！','台灣是冬天的時候，我們這裡正是夏天喔！'],'我想把你的回信帶到海邊，塗一塗、貼一貼吧！','這是給你家的世界朋友合照框！')]
rows=[]
for c,nm,card,reply,give in V:
    rows+= [(f'G30_c{c}',f'{nm}來找你玩了！'),(f'G30_k{c}a',card[0]),(f'G30_k{c}b',card[1]),(f'G30_g{c}',give),(f'G30_r{c}',reply)]
W('G30_v',rows,sx(rows))
# 二、故事事件（「主角」兩版：公主 a、王子 b；沒有主角的句子只有一版）
ST={56:['嘟嘟的信上寫著：「來亞洲玩！我在市集門口等你。」主角拿著星光護照，坐上星光飛船出發。','市集好熱鬧，每個攤子說的「你好」都不一樣，主角一句一句跟著學。','主角雙手合十說「那瑪斯戴」，賣烤餅的奶奶也笑著合起手來。','護照蓋上了第一個章，嘟嘟捲捲鼻子說：「下一站，歐洲見！」'],
 57:['火車開進歐洲的小鎮，廣場上的大鐘塔卻停住不動了。','住在鐘塔裡的貓頭鷹咕咕說：「齒輪卡住了，鐘塔沒辦法報時！」','大家把齒輪擦乾淨，一起轉一轉，指針又開始走了。','噹、噹、噹！鐘塔又唱歌了，咕咕說：「謝謝你！我要送你一個會唱歌的小時鐘！」'],
 58:['飛船飛到北美洲，大瀑布的水花濺得好高好高。','河狸木木站在欄杆裡面揮手：「看瀑布要站在欄杆裡面喔！」','大家一路往南飛，天氣越來越熱，下面出現一大片綠綠的雨林。','木木說：「世界最大的雨林就在這裡，我們一起好好保護它！」'],
 59:['小船沿著好長好長的大河，慢慢往前開。','換坐吉普車到大草原，狐獴望望站得直直的，在洞口幫大家看路。','一大群動物排成長長的隊伍在搬家，大家都安安靜靜地坐在車上看。','望望說：「你們沒有下車、沒有大叫，動物們都好安心！」'],
 60:['飛船降落在大洋洲的海邊，這裡正是夏天，太陽好大。','鴨嘴獸扁扁說：「五大洲的朋友都要來了，我們一起佈置會場！」','嘟嘟、咕咕、木木、望望都到了，大家用自己家鄉的話說「你好」。','大家一起為你拍手：你學會了全部的注音和字母，是星光世界小使者！']}
rows=[]
for c,L in ST.items():
    for j,t in enumerate(L):
        k=['s3','s6','s9','end'][j]
        if '主角' in t: rows+=[(f'G30_{c}_{k}a',t.replace('主角','公主')),(f'G30_{c}_{k}b',t.replace('主角','王子'))]
        else: rows.append((f'G30_{c}_{k}',t))
W('G30_st',rows,sx(rows))
# 三、房間時鐘
CN=['十二','一','兩','三','四','五','六','七','八','九','十','十一','十二']
rows=[]
for h in range(1,13):
    rows+=[(f'C30_t{h}_0',f'現在是{CN[h]}點。'),(f'C30_t{h}_m',f'現在是{CN[h]}點多。'),(f'C30_t{h}_h',f'現在是{CN[h]}點半。'),(f'C30_t{h}_hm',f'現在是{CN[h]}點半多。'),(f'C30_t{h}_s',f'快要{CN[h]}點了。')]
rows+=[('C30_p_morning','早安！記得吃早餐喔！'),('C30_p_lunch','午餐時間到了！'),('C30_p_dinner','晚餐時間到了！'),('C30_p_night','很晚了，該刷牙睡覺囉！'),
 ('C30_first','你的房間多了一個新時鐘！點一下，它會告訴你現在幾點。'),('C30_gift','星光王國送你一個禮物：星星月亮時鐘！快去房間看看吧！')]
W('C30',rows,sx(rows))
# 四、我的家（手作、浴缸）
rows=[('H30_n_passport30','手作小護照！'),('H30_d_passport30','摺一本小護照，貼上國旗貼紙，就可以去旅行了！'),('H30_r_passport30','這是我做的小護照！'),
 ('H30_bt_elephant','小象噴水囉，嘩啦嘩啦！'),('H30_tro','這是注音字母小達人的獎盃，你好棒！'),('H30_bt_new_elephant','浴缸旁邊多了小象噴水壺！洗澡的時候點點看！')]
import os
extra=os.environ.get('H30X')
if os.path.exists('/home/claude/w/s7_b30/qa/v30/b30/tools/h30x.json'):
    rows+= [tuple(x) for x in json.load(open('/home/claude/w/s7_b30/qa/v30/b30/tools/h30x.json',encoding='utf-8'))]
W('H30_home',rows,sx(rows))
# 五、故事屋 2 本（書名、內頁、題目、選項三種念法：X、是X、還是X？；照 S9B 的做法）
import re
src=open('/home/claude/w/s7_b30/mods/n30i_books.js',encoding='utf-8').read()
books=[('hello30','五種你好'),('suitcase30','行李箱裡的禮物')]
rows=[]
for bid,title in books:
    rows.append((f'B30_{bid}_t',title))
    seg=src[src.index(f"{{id:'{bid}'"):]
    seg=seg[:seg.index(']]}')+3]
    pages=re.findall(r"\],'([^']+)'\]",seg)
    for i,t in enumerate(pages,1): rows.append((f'B30_{bid}_p{i}',t))
    qs=re.findall(r"\['([^']+？)',\[([^\]]+)\]\]",seg)
    for qi,(q,opts) in enumerate(qs,1):
        rows.append((f'B30_{bid}_q{qi}',q))
        for oi,o in enumerate(re.findall(r"'([^']+)'",opts),1):
            rows+=[(f'B30_{bid}_q{qi}o{oi}',o),(f'B30_{bid}_q{qi}o{oi}a',f'是{o}'),(f'B30_{bid}_q{qi}o{oi}b',f'還是{o}？')]
W('B30_books',rows,sx(rows))
