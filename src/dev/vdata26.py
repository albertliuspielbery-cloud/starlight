# -*- coding: utf-8 -*-
# 2.6 小客人第 21～40 章內容產生器（照 dev/vdata25.py）—— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 產生：mods/n26b_vdata.js（併進 window.__v25data）、lines/V26C.tsv、lines/V26C_ssml.json、qa/v26/home26/postcards26.txt
# 文字照 /home/claude/w/brief/v26/content26.md 第一節（主對話寫的，沒有改意思）。
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 章、章名、客人 AN key、名字、明信片兩句、明信片圖、陪玩題、禮物 id、kind、禮物名、回信提示、陪玩說明
CH = [
 (21,'星光小超市','cow','乳牛阿姨',['你幫忙排好貨架以後，大家都找得到要買的東西了。','現在小超市每天都有好多客人，我還在門口放了一籃購物袋！'],
  {'bg':'market'},'sort:h22:u214','rm26_cart','room','迷你購物車','我想把你的回信貼在收銀台旁邊，在明信片上塗一塗、貼一貼吧！','第 4 關「牛奶冰箱」乳牛阿姨那一題'),
 (22,'科學實驗室','owl','貓頭鷹博士',['那天我們一起做的彩虹實驗，我把它畫在實驗室的牆上了。','做實驗前，大家都會記得戴好護目鏡喔！'],
  {'bg':'lab'},'puzzle:h22:u225','rm26_rainbowjar','room','彩虹實驗瓶','你的回信會貼在實驗室的白板上，塗一塗、貼一貼吧！','第 5 關「顏色魔法水」'),
 (23,'植物小花園','bee','小蜜蜂',['你幫忙澆水的那些種子，都開出花來了！','我每天在花朵之間飛來飛去，好忙又好開心！'],
  {'bg':'garden'},'sort:h22:u236','bt26_watercan','bath','小澆水壺花灑','我想帶你的回信飛去給花朵看，塗一塗、貼一貼吧！','第 6 關「蜜蜂採花蜜」'),
 (24,'環保小尖兵','penguin','小企鵝',['你教大家把垃圾分類以後，海邊變得好乾淨。','我和朋友游泳的時候，再也不會碰到塑膠袋了！'],
  {'bg':'recycle'},'sort:h22:u244','rm26_bins','room','三色回收小桶','我想把你的回信掛在回收站，塗一塗、貼一貼吧！','第 4 關「罐子和玻璃瓶」分類'),
 (25,'社區小幫手','pigeon','鴿子郵差',['感謝晚會以後，社區的鄰居見面都會說早安。','我送信的時候，大家還會跟我揮揮手！'],
  {'bg':'sky51'},'maze:h22:u251','rm26_lamp','room','社區小路燈','這次換你寫信給我吧！在明信片上塗一塗、貼一貼！','第 1 關「社區郵局」鴿子郵差那一題'),
 (26,'火箭出發','robot','機器人嘀嘀',['你在探險日誌寫下的字，我都存進電腦裡了。','太空基地的小隊員，每天都會打開來看！'],
  {'bg':'spacebase'},'seq:h22:u267','bt26_rocket','bath','火箭噴水玩具','嗶嗶！我想收到你的回信，塗一塗、貼一貼吧！','第 7 關「火箭加油站」機器人那一題'),
 (27,'月亮探險','rover','月球車阿圓',['你走過的月球坑洞，我每天都會去巡一圈。','從月亮上看地球，還是藍藍的好漂亮！'],
  {'bg':'moon','bright':0.3},'maze:h22:u274','rm26_moonpillow','room','月亮抱枕','我想把你的回信帶回月球，塗一塗、貼一貼吧！','第 4 關「大坑洞」'),
 (28,'星星和星座','flyingsquirrel','飛鼠咻咻',['那天晚上的流星雨，我還記得好清楚。','現在我每天晚上都會在天文台，數一數天上的星星！'],
  {'bg':'observatory','bright':0.4},'catch:h22:u281','cr26_stars','craft','星座吊飾','我想把你的回信掛在天文台，塗一塗、貼一貼吧！','第 1 關「山上的天文台」飛鼠那一題'),
 (29,'地底挖化石','pangolin','穿山甲捲捲',['你幫忙挖出來的大骨頭，拼起來是一隻好大的恐龍！','博物館的叔叔說，要把牠放在大廳給大家看！'],
  {'bg':'museum45'},'measure:h22:u291','bt26_egg','bath','恐龍蛋泡澡球','我想把你的回信放在化石旁邊，塗一塗、貼一貼吧！','第 1 關「化石挖掘場」穿山甲那一題'),
 (30,'冰雪極地','polarbear','北極熊',['你寄給南極和北極的信，我跟企鵝都收到了。','雖然我們住得好遠，可是我們都記得你！'],
  {'bg':'polar30'},'memory:h22:u306','rm26_penguin','room','企鵝玩偶','我想再收到你的信，塗一塗、貼一貼吧！','第 6 關「北極冰原」北極熊那一題'),
 (31,'我的存錢小豬','dongdong','存錢小豬咚咚',['你一個一個存進來的零錢，我的肚子已經快滿了！','我們一起想想，要用存的錢做什麼好事吧！'],
  {'bg':'home31'},'sort:h22:u313','bt26_pigsponge','bath','小豬海綿','咚咚！我想收到你的回信，塗一塗、貼一貼吧！','第 3 關「一個一個存起來」'),
 (32,'小小文具店','leopardcat','石虎姊姊',['你那天先列清單再來買文具，我一直記得。','現在來店裡的小朋友，也都會帶著清單來喔！'],
  {'bg':'stationery32'},'catch:h22:u322','col26_32','color','小小文具店塗色頁','我想把你的回信貼在文具店的牆上，塗一塗、貼一貼吧！','第 2 關「先列清單」'),
 (33,'廚房小幫手','sheep','綿羊奶奶',['你幫忙擺碗筷那天，晚餐吃起來特別香。','現在我煮飯的時候，小孫子也會來幫忙洗菜！'],
  {'bg':'kitchen33'},'maze:h22:u335','rm26_kitchen','room','小廚房玩具','我想把你的回信貼在冰箱上，塗一塗、貼一貼吧！','第 5 關「擺碗筷」'),
 (34,'好朋友的生日會','bunny43','兔兔',['謝謝你來參加我的生日會！','你送我的小禮物，我放在床邊，每天都看得到！'],
  {'bg':'party34'},'memory:h22:u341','cr26_hat','craft','生日派對帽','我想收到你的回信當作生日卡，塗一塗、貼一貼吧！','第 1 關「生日邀請卡」兔兔那一題'),
 (35,'週末小市集','dogcorgi','柯基老闆',['年底市集以後，你挑的小禮物，家人一定很喜歡。','明年的市集，我還要擺攤等你來逛！'],
  {'bg':'market35','bright':0.2},'sort:h22:u358','rm26_lights','room','市集小燈串','我想把你的回信掛在攤位上，塗一塗、貼一貼吧！','第 8 關「挑禮物」'),
 (36,'熱帶雨林','sloth','樹懶慢慢',['你陪我一層一層爬到樹頂以後，我慢慢地又爬了好多次。','每次爬到最上面，都會想起你！'],
  {'bg':'rainforest36','bright':0.2},'maze:h22:u361','rm26_sloth','room','樹懶吊床玩偶','我會慢慢等你的回信，塗一塗、貼一貼吧！','第 1 關「樹懶慢慢」'),
 (37,'昆蟲小世界','ladybug','瓢蟲點點',['你用眼睛看、沒有用手抓，草地上的朋友都好喜歡你。','我背上的點點，現在又多了一個喔！'],
  {'bg':'meadow37'},'maze:h22:u371','cr26_butterfly','craft','紙蝴蝶','我想把你的回信藏在花叢裡，塗一塗、貼一貼吧！','第 1 關「瓢蟲點點」'),
 (38,'山上的小溪','salmon','小鮭魚',['山上的小溪一直清清的，我和家人游得好開心。','謝謝你記得：玩水一定要有大人陪！'],
  {'bg':'creek38'},'measure:h22:u382','bt26_salmon','bath','小鮭魚水槍','我想把你的回信放在小溪邊的石頭上，塗一塗、貼一貼吧！','第 2 關「溪裡的小櫻」'),
 (39,'颱風和地震','dogshiba','搜救犬小柴',['颱風走了以後，我們一起把小鎮打掃得乾乾淨淨。','你學會地震時趴下、掩護、穩住，真的好棒！'],
  {'bg':'safety39'},'seq:h22:u397','col26_39','color','防災小隊塗色頁','我想把你的回信放在防災中心，塗一塗、貼一貼吧！','第 7 關「趴下掩護穩住」'),
 (40,'森林露營大會','monkey','小猴子',['露營大會那天晚上的星星，我到現在還記得。','下次露營，我們再一起看星星吧！'],
  {'bg':'camp40','bright':0.15},'seq:h22:u405','rm26_campfire','room','營火小夜燈','我想把你的回信帶去營地，塗一塗、貼一貼吧！','第 5 關「星星好亮」'),
]

def giveLine(kind,name):
    if kind=='craft': return f'這是給你家的{name}材料包！'
    if kind=='bath': return f'這是給你家浴室的{name}！'
    if kind=='color': return f'這是給你家的{name}！'   # 名字已經是「〇〇塗色頁」
    return f'這是給你家的{name}！'

# 破音字：（只在含這段文字時換, 原字, alias）
POLY=[('你教大家','教','交'),('數一數','數','署')]
def ssml(t):
    out=t;hit=False
    for ctx,ch,al in POLY:
        if ctx in out:
            out=out.replace(ctx,ctx.replace(ch,f'<sub alias="{al}">{ch}</sub>'));hit=True
    return out if hit else None

lines=[];seen={}
def L(id,t):
    if t in seen: return seen[t]
    lines.append((id,t));seen[t]=id;return id

data={'ch':{},'items':{},'ids':{}}
for (c,cn,who,name,card,pic,play,gift,kind,gname,reply,playdesc) in CH:
    n=f'{c:02d}'
    come=f'{name}來找你玩了！'
    ids={'come':L(f'V26C_c{n}',come)}
    ids['card']=[L(f'V26C_k{n}{"ab"[i]}',t) for i,t in enumerate(card)]
    e={'who':who,'name':name,'come':come,'card':card,'pic':pic,'play':play,'gift':gift,'give':[giveLine(kind,gname)],'reply':reply}
    ids['give']=[L(f'V26C_g{n}',e['give'][0])]
    ids['reply']=L(f'V26C_r{n}',reply)
    data['ch'][c]=e;data['ids'][c]=ids
    data['items'][gift]={'name':gname}

with open(f'{R}/lines/V26C.tsv','w',encoding='utf-8') as f:
    for i,t in lines: f.write(f'{i}\t{t}\n')
sx={i:ssml(t) for i,t in lines if ssml(t)}
with open(f'{R}/lines/V26C_ssml.json','w',encoding='utf-8') as f: json.dump(sx,f,ensure_ascii=False,indent=1)

J=json.dumps(data,ensure_ascii=False,separators=(',',':'))
mod=f'''/* ================= 2.6 今天的小客人：第 21～40 章內容（n26b_vdata.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 由 dev/vdata26.py 產生，不要手改。格式照 dev/visit25.txt 第二節；載入時併進 window.__v25data（ch、ids、items），
 * 原本的 __v25data.pic(ch)／guest(ch) 小工具會一起看到第 21～40 章。台詞 lines/V26C.tsv。 */
(function(){{
 var A={J};
 var D=window.__v25data;if(!D||typeof D!=='object')D=window.__v25data={{ver:1,ch:{{}},items:{{}},ids:{{}}}};
 ['ch','items','ids'].forEach(function(k){{if(!D[k]||typeof D[k]!=='object')D[k]={{}};for(var x in A[k])D[k][x]=A[k][x]}});
}})();
'''
with open(f'{R}/mods/n26b_vdata.js','w',encoding='utf-8') as f: f.write(mod)

P=['星光小冒險 2.6「今天的小客人」第 21～40 章（給家長確認）','2026-12-03　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）','']
for (c,cn,who,name,card,pic,play,gift,kind,gname,reply,playdesc) in CH:
    P+= [f'第 {c} 章 {cn}　客人：{name}',f'　進門：叮咚！{name}來找你玩了！',f'　明信片：{"".join(card)}',f'　陪玩：{playdesc}，再加 1 題她該複習的注音或字母',
         f'　回信：{reply}',f'　送禮：{giveLine(kind,gname)}','']
os.makedirs(f'{R}/qa/v26/home26',exist_ok=True)
with open(f'{R}/qa/v26/home26/postcards26.txt','w',encoding='utf-8') as f: f.write('\n'.join(P)+'\n')
print('lines',len(lines),'ssml',len(sx))
