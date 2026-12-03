# -*- coding: utf-8 -*-
# C25 小客人內容產生器 —— 2026-12-03 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 產生：mods/n25b_vdata.js、lines/V25C.tsv、lines/V25C_ssml.json、qa/v25/vdata/postcards.txt
import json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 每章：章名、客人 AN key、名字、明信片（公主版 2 句；王子版有不同才給）、圖、陪玩題、禮物 id／名稱／種類、送禮句、回信提示、客人是故事裡的誰
CH = [
 (1,'星光森林','squirrel','小松鼠',
  ['那天你幫我數橡實以後，我把多的橡實分給森林的朋友。','現在我們常常在草地上一起野餐！'],None,
  {'book':'carrot','pg':4},'memory:h22:u019','col25_1','color','星光森林塗色頁',
  '下次野餐我想帶著你的回信，在明信片上塗一塗、貼一貼吧！','第 8 關「松鼠樹洞」請她幫忙算橡實的小松鼠','繪本《小兔子的大紅蘿蔔》第 5 頁：森林草地野餐（小兔子、小松鼠、小刺蝟）','第 9 關「找不同花園」翻牌配影子（有松鼠、橡實）'),
 (2,'月亮湖小鎮','duck','小鴨子',
  ['你教我的洗手歌，我每天吃飯前都會唱。','現在月亮湖的小鴨寶寶，也都會自己洗手了！'],None,
  {'bg':'river53lake'},'seq:h22:u026','col25_2','color','月亮湖小鎮塗色頁',
  '小鴨寶寶想看你的回信，在明信片上塗一塗、貼一貼吧！','第 6 關「洗手歌」的小鴨子；破關時游過來說恭喜','白天的湖邊（山、湖、小船）','第 6 關「洗手歌」照順序排字母'),
 (3,'城堡舞會','kitten','小貓咪',
  ['舞會以後，城堡常常開小派對。','我站在門口，學你有禮貌地跟每位客人說你好！'],
  ['典禮以後，城堡常常開小派對。','我站在門口，學你有禮貌地跟每位客人說你好！'],
  {'bg':'party34'},'catch:h22:u033','cr25_crown','craft','紙皇冠',
  '我想把你的回信貼在城堡門口，在明信片上塗一塗、貼一貼吧！','第 1 關「迎賓大廳」教打招呼的小貓咪','亮亮的派對房間（氣球、蛋糕）','第 3 關「擺餐具」接氣球'),
 (4,'魔法博物館','hedgehog','小刺蝟',
  ['那天你幫我拼好的恐龍化石，現在放在博物館的大廳。','每天都有好多小朋友來看！'],None,
  {'bg':'museum45'},'puzzle:h22:u048','col25_4','color','魔法博物館塗色頁',
  '我想把你的回信放進博物館展覽，在明信片上塗一塗、貼一貼吧！','第 10 關「恐龍化石」的小刺蝟（拼好化石拿到第四封信）','白天的美術館展廳（牆上掛畫）','第 8 關「天空之窗」拼博物館拼圖'),
 (5,'彩虹城堡','frog','小青蛙',
  ['你走過的七道彩虹橋，我每天都幫它擦得亮晶晶。','雨停了以後，七種顏色就會一起出來玩！'],None,
  {'bg':'garden'},'catch:h22:u051','rm25_rainbow','room','彩虹窗邊吊飾',
  '把你最喜歡的彩虹顏色塗在明信片上，回信給我吧！','第 2 關「橙色彩虹橋」的小青蛙','有彩虹的白天花園','第 1 關「紅色彩虹橋」接氣球'),
 (6,'海底王國','turtle','海龜爺爺',
  ['謝謝你那天帶我走出迷宮，回到沙灘的家。','今年夏天，沙灘上孵出好多小海龜，牠們都爬回大海了！'],None,
  {'bg':'p24beach'},'catch:h22:u061','cr25_jelly','craft','紙盤水母',
  '小海龜們想看你的回信，在明信片上塗一塗、貼一貼吧！','第 4 關「海龜回家」請她帶路走出海底迷宮的海龜爺爺','白天的沙灘和大海','第 1 關「珊瑚花園」接小魚'),
 (7,'雲朵天空城','bird','小鳥',
  ['那天以後，我又從彩虹滑梯滑下來好多次。','我還在最高的雲朵上，做了一個新的鳥窩！'],None,
  {'bg':'sky51rise'},'puzzle:h22:u072','rm25_cloudlamp','room','雲朵小夜燈',
  '我會把你的回信放在新的鳥窩裡，在明信片上塗一塗、貼一貼吧！','開場說「第二顆星星寶石藏在雲朵最上面」的小鳥；第 1 關「彩虹滑梯」','藍天白雲','第 2 關「雲朵形狀」拼雲朵拼圖'),
 (8,'冰雪城堡','snowman','雪人先生',
  ['冰雪城堡下了今年的第一場雪。','我和小企鵝堆了一個雪人公主，跟你長得好像喔！'],
  ['冰雪城堡下了今年的第一場雪。','我和小企鵝堆了一個雪人王子，跟你長得好像喔！'],
  {'book':'snow','pg':1},'sort:h22:u082','cr25_snow','craft','剪紙雪花',
  '冰雪城堡白白的，幫我在明信片上塗一點顏色吧！','開場說「冰雪女王在等你」的雪人先生；第 2 關「堆雪人」','繪本《雪人和春天》第 2 頁：白天雪地上的雪人和小企鵝','第 2 關「堆雪人」夏天、冬天分籃子'),
 (9,'糖果王國','mouse','小老鼠',
  ['你教我吃完甜點要刷牙，現在我的牙齒亮晶晶。','糖果王國還開了一間水果點心店喔！'],None,
  {'bg':'candy','bright':0.3},'catch:h22:u091','cr25_candy','craft','紙糖果串',
  '我想把你的回信貼在點心店的牆上，在明信片上塗一塗、貼一貼吧！','開場說「吃得健康、記得刷牙」的小老鼠；第 1、7 關','糖果王國場景（粉紅色，加一層白讓它亮）','第 1 關「餅乾小屋」接糖果'),
 (10,'星空神殿','elephant','大象太空人',
  ['那天你幫行星排好隊以後，我坐火箭去看它們。','每一顆都乖乖待在自己的位置，跟你說謝謝！'],None,
  {'bg':'spacebase'},'measure:h22:u103','col25_10','color','星空神殿塗色頁',
  '我會帶著你的回信坐火箭飛上天，在明信片上塗一塗、貼一貼吧！','第 3 關「行星排排站」的大象太空人','白天的太空基地（火箭）','第 3 關「行星排排站」疊積木比高矮'),
 (11,'小小職人街','dog','消防員小狗',
  ['謝謝你那天來消防隊參觀。','現在大家看到消防車，都會趕快讓路，小朋友還會揮揮手！'],None,
  {'bg':'fire46out'},'sort:h22:u119','rm25_tools','room','小小工具架',
  '我想把你的回信掛在消防隊的牆上，在明信片上塗一塗、貼一貼吧！','第 1 關「消防隊」的消防員小狗','白天的消防隊','第 9 關「工地」天上、地上的交通工具分籃子'),
 (12,'台灣環島之旅','blackbear','台灣黑熊',
  ['我們坐小火車繞台灣一圈以後，我又去阿里山看了一次日出。','太陽出來的時候，整片雲海都變成金色的！'],None,
  {'bg':'taiwan'},'puzzle:h22:u124','rm25_taiwan','room','台灣島掛畫',
  '下次坐小火車，我要帶著你的回信，在明信片上塗一塗、貼一貼吧！','開場「我們坐小火車繞台灣一圈吧」的台灣黑熊','這一章自己的場景（小火車、海邊，白天）','第 4 關「花蓮太魯閣」拼台灣拼圖'),
 (13,'環遊世界','giraffe','長頸鹿',
  ['你坐飛機回家以後，我還在非洲大草原上。','今天我用長長的脖子，看到一大群斑馬在散步！'],None,
  {'bg':'world13'},'sort:h22:u137','rm25_suitcase','room','旅行小皮箱',
  '我要把你的回信掛在最高的樹上，在明信片上塗一塗、貼一貼吧！','第 7 關「非洲草原」的長頸鹿','這一章自己的場景（飛機、熱氣球，白天）','第 7 關「非洲草原」住水裡、住陸地分籃子'),
 (14,'心情花園','deer','小鹿',
  ['心情花園的花又開了好多朵！','現在我害怕或難過的時候，都會說出來，再找爸爸媽媽抱一抱。'],None,
  {'bg':'mood14'},'memory:h22:u148','rm25_moodpot','room','心情小花盆',
  '把你今天心情的顏色塗在明信片上，回信給我吧！','開場說「要學會保護自己」的小鹿；第 8 關','這一章自己的場景（彩虹草地，白天）','第 8 關「我的身體我作主」翻牌配影子（花、蝴蝶）'),
 (15,'回到天空','star','小星星',
  ['我回到天上以後，每天晚上都在你家窗外閃閃發亮。','你抬頭看，最亮的那一顆就是我！'],None,
  {'bg':'sky51'},'catch:h22:u151','rm25_starmobile','room','星星吊飾',
  '我會在天上看你的回信，在明信片上塗一塗、貼一貼吧！','第 11～15 章一路陪她旅行、最後回到天空的小星星','從天上往下看的雲和大地（白天）','第 1 關「星光學校」接鉛筆'),
 (16,'時光恐龍谷','dino','小恐龍阿古',
  ['恐龍谷又有一顆蛋孵出來了，是我的妹妹！','我帶她去看那天你走過的大腳印。'],None,
  {'bg':'dino'},'catch:h22:u161','bt25_dino','bath','恐龍噴水玩具',
  '我妹妹想看你的回信，在明信片上塗一塗、貼一貼吧！','寄第一封邀請信的小恐龍阿古','這一章自己的場景（恐龍谷）','第 1 關「恐龍蛋」接恐龍蛋'),
 (17,'交通小城市','pig','公車司機小豬',
  ['我每天開公車，都會在斑馬線前停下來，讓走路的人先過。','大家上車都排好隊，跟你一樣有禮貌！'],None,
  {'bg':'traffic17'},'puzzle:h22:u178','bt25_boat','bath','小船玩具',
  '我想把你的回信貼在公車上，在明信片上塗一塗、貼一貼吧！','寄第二封信的公車司機小豬','這一章自己的場景（斑馬線、紅綠燈，白天）','第 8 關「消防隊出動」拼交通城市拼圖'),
 (18,'開心農場','hen','母雞媽媽',
  ['你回家以後，我孵出了三隻黃黃的小雞。','牠們每天跟著我，在農場散步！'],None,
  {'bg':'farm'},'catch:h22:u181','col25_18','color','開心農場塗色頁',
  '小雞們想看你的回信，在明信片上塗一塗、貼一貼吧！','寄第三封信的母雞（第 1 關「雞舍」）','這一章自己的場景（農場，白天）','第 1 關「雞舍」接雞蛋'),
 (19,'節日和家人','bunny','小兔子',
  ['元宵節的晚上，我們全家一起提燈籠。','我還做了一個小兔子燈籠，掛在家門口！'],None,
  {'bg':'festival19'},'catch:h22:u191','col25_19','color','節日和家人塗色頁',
  '我想把你的回信掛在燈籠旁邊，在明信片上塗一塗、貼一貼吧！','寄第四封信「一起回家過節」的小兔子','這一章自己的場景（過年的家）','第 1 關「大掃除」接禮物'),
 (20,'星光運動會','bear','熊熊',
  ['運動會結束以後，我每天早上都去操場跑步。','下次運動會，我們再一起跑、一起拍拍手！'],None,
  {'bg':'sports'},'puzzle:h22:u201','col25_20','color','星光運動會塗色頁',
  '我要把你的回信放在頒獎台上，在明信片上塗一塗、貼一貼吧！','寄最後一封信的熊熊（第 1 關「暖身操」）','這一章自己的場景（運動場，白天）','第 1 關「暖身操」拼運動會拼圖'),
]

def giveLine(kind,name):
    if kind=='craft': return f'這是給你家的{name}材料包！'
    if kind=='bath': return f'這是給你家浴室的{name}！'
    return f'這是給你家的{name}！'

# 破音字：（原字, alias 字, 只在含這段文字時換）
POLY=[('數橡實','數','署'),('你教我','教','交'),('長得好像','長','掌')]
def ssml(t):
    out=t;hit=False
    for ctx,ch,al in POLY:
        if ctx in out:
            out=out.replace(ctx,ctx.replace(ch,f'<sub alias="{al}">{ch}</sub>',1));hit=True
    return out if hit else None

lines=[];seen={}
def L(id,t):
    if t in seen: return seen[t]
    lines.append((id,t));seen[t]=id;return id

data={'ver':1,'ch':{},'items':{},'ids':{}}
for (c,cn,who,name,card,cardB,pic,play,gift,kind,gname,reply,whois,picdesc,playdesc) in CH:
    n=f'{c:02d}'
    come=f'{name}來找你玩了！'
    ids={'come':L(f'V25C_c{n}',come)}
    ids['card']=[L(f'V25C_k{n}{"ab"[i]}',t) for i,t in enumerate(card)]
    e={'who':who,'name':name,'come':come,'card':card,'pic':pic,'play':play,'gift':gift,'give':[giveLine(kind,gname)],'reply':reply}
    if cardB:
        e['cardB']=cardB;ids['cardB']=[L(f'V25C_k{n}{"ab"[i]}B',t) for i,t in enumerate(cardB)]
    ids['give']=[L(f'V25C_g{n}',e['give'][0])]
    ids['reply']=L(f'V25C_r{n}',reply)
    data['ch'][c]=e;data['ids'][c]=ids
    data['items'][gift]={'name':gname}

# ---- lines ----
with open(f'{R}/lines/V25C.tsv','w',encoding='utf-8') as f:
    for i,t in lines: f.write(f'{i}\t{t}\n')
sx={i:ssml(t) for i,t in lines if ssml(t)}
with open(f'{R}/lines/V25C_ssml.json','w',encoding='utf-8') as f: json.dump(sx,f,ensure_ascii=False,indent=1)

# ---- mod ----
J=json.dumps(data,ensure_ascii=False,separators=(',',':'))
mod=f'''/* ================= 2.5 今天的小客人：第 1～20 章內容（n25b_vdata.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 由 dev/vdata25.py 產生，不要手改。格式照 /dev/visit25.txt 第二節（V25）。
 * 每章：客人（那一章故事裡的角色，animal() 的 key）、名字、come（「叮咚！」之後那句）、明信片 card（公主版）／cardB（王子版，只有第 3、8 章不同）、
 *   pic（明信片的圖：{{bg:CHBG key}} 或 {{book:故事屋書 id, pg:頁}}，都挑亮的）、play（陪玩動手題，那一章的 xxx:h22:uNNN）、gift（禮物 id）、give（送禮句）、reply（回信提示）。
 * 句子陣列每一個字串＝一個完整錄音單位（lines/V25C.tsv；ids 欄是每句的台詞 id，給檢查用）。
 * 另外掛兩個小工具（執行時才用，不會出錯）：__v25data.pic(ch) → 明信片圖的 <svg>（找不到回 ''）；__v25data.guest(ch) → 客人的 SVG。 */
(function(){{
 var D={J};
 window.__v25data=D;
 if(typeof window.__ev!=='function')return;
 window.__ev('('+(function(){{try{{
  var D=window.__v25data;if(!D)return;
  D.pic=function(ch){{try{{var e=D.ch[ch];if(!e||!e.pic)return '';var p=e.pic,inner='';
    if(p.book!=null){{if(window.ART99&&ART99.has(p.book,p.pg|0))inner=ART99.page(p.book,p.pg|0)}}
    else if(p.bg){{inner=(typeof CHBG!=='undefined'&&CHBG[p.bg])?CHBG[p.bg](800,400):(typeof sbg==='function'?sbg(p.bg):'')}}
    if(!inner)return '';
    if(p.bright)inner+='<rect width="800" height="400" fill="#fff" opacity="'+(+p.bright)+'"/>';
    return '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+inner+'</svg>'}}catch(err){{console.log('n25b pic',err);return ''}}}};
  D.guest=function(ch){{try{{var e=D.ch[ch];if(!e)return '';return typeof animal==='function'?animal(e.who):''}}catch(err){{return ''}}}};
 }}catch(e){{console.log('n25b_vdata',e)}}}}).toString()+')()');
}})();
'''
with open(f'{R}/mods/n25b_vdata.js','w',encoding='utf-8') as f: f.write(mod)

# ---- 給家長看的文字檔 ----
P=['星光小冒險 2.5「今天的小客人」第 1～20 章客人和明信片（給家長確認）',
   '2026-12-03　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）','',
   '怎麼看：每天一位舊章節的朋友來「我的家」。客人都是那一章故事裡的角色，20 章 20 位都不一樣（貓頭鷹沒有來，兔子只來第 19 章，因為那章的信就是兔子寫的）。',
   '「明信片」＝客人進門後念的兩句話（那天之後怎麼了）。公主版、王子版只有第 3、8 章不一樣，其他章兩版一樣。','']
for (c,cn,who,name,card,cardB,pic,play,gift,kind,gname,reply,whois,picdesc,playdesc) in CH:
    P.append(f'第 {c} 章 {cn}　客人：{name}（{whois}）')
    P.append(f'　進門：叮咚！{name}來找你玩了！')
    P.append(f'　明信片：{"".join(card)}')
    if cardB: P.append(f'　　王子版：{"".join(cardB)}')
    P.append(f'　明信片的圖：{picdesc}')
    P.append(f'　陪玩：{playdesc}，再加 1 題她該複習的注音或字母')
    P.append(f'　回信：{reply}')
    P.append(f'　送禮：{giveLine(kind,gname)}')
    P.append('')
P.append('查證：第 6 章小海龜——綠蠵龜在澎湖約 7、8 月上岸產卵，小海龜孵出來會往大海爬（公視新聞 https://news.pts.org.tw/article/495736）。')
P.append('　第 19 章元宵節提燈籠——交通部觀光署 https://www.taiwan.net.tw/m1.aspx?sno=0001020（原本想寫吃湯圓，官方頁沒寫元宵節吃湯圓，就不寫）。')
P.append('　第 17 章斑馬線前停車讓行人先過——台灣交通規則本來就這樣要求。')
os.makedirs(f'{R}/qa/v25/vdata',exist_ok=True)
with open(f'{R}/qa/v25/vdata/postcards.txt','w',encoding='utf-8') as f: f.write('\n'.join(P)+'\n')
print('lines',len(lines),'ssml',len(sx))
