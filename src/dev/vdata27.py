# -*- coding: utf-8 -*-
# 2.7 小客人第 41～55 章內容產生器（照 dev/vdata26.py）—— 2026-12-04 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
# 產生：mods/n27b_vdata.js（併進 window.__v25data）、lines/V27C.tsv、lines/V27C_ssml.json、qa/v27/vis27/postcards27.txt
# 文字照 /home/claude/w/brief/v27/content27.md 第一節（主對話寫的，沒有改意思）。第 41～55 章沒有「動手玩」題目，陪玩第 1 題用 n25g 預設的翻牌配對（play 不給）。
# 塗色頁禮物名後面加「塗色頁」（跟 2.6 一樣，送禮句才通順）。
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# 章、章名、客人 AN key、名字、明信片兩句、明信片圖、陪玩題、禮物 id、kind、禮物名、回信提示、陪玩說明
CH = [
 (41,'搭捷運進城','pigeon41','站務員嚕嚕',['你那天看路線圖找到對的站，我好佩服！','現在每天都有小朋友，學你牽好大人的手搭捷運！'],
  {'bg':'metro41'},None,'rm27_metro','room','捷運小列車','我想把你的回信貼在捷運站的公告欄，塗一塗、貼一貼吧！','翻牌配對（這一章沒有動手玩的題目）'),
 (42,'安靜的圖書館','bookworm42','館員書書',['你幫忙放回書架的繪本，都被小朋友借走了。','大家看完都會準時還回來喔！'],
  {'bg':'library42'},None,'cr27_bookmark','craft','書籤','我想把你的回信夾在最喜歡的書裡，塗一塗、貼一貼吧！','翻牌配對'),
 (43,'看醫生不害怕','hippo43','河馬醫生波波',['你那天跟大人說出哪裡不舒服，真勇敢！','現在來診所的小朋友，也都學會深呼吸，不害怕了！'],
  {'bg':'clinic43'},None,'col27_43','color','看醫生不害怕塗色頁','我想把你的回信貼在診所的牆上，塗一塗、貼一貼吧！','翻牌配對'),
 (44,'動物園一日遊','redpanda44','小貓熊',['你當小導遊那天，大家都跟著你的地圖走。','我每天在樹上，等著你再來動物園玩！'],
  {'bg':'zoo44'},None,'rm27_zoomap','room','動物園地圖掛畫','我想把你的回信放在我的小樹屋，塗一塗、貼一貼吧！','翻牌配對'),
 (45,'美術館的小畫家','peacock45','孔雀館長羽羽',['你的畫，現在還掛在美術館的展覽廳裡。','每天都有好多人站在你的畫前面，看得好開心！'],
  {'bg':'museum45'},None,'rm27_easel','room','小畫架','我想把你的回信也掛進美術館，塗一塗、貼一貼吧！','翻牌配對'),
 (46,'參觀消防局','firedog46','消防斑斑',['你那天的逃生演練做得好好，往外往下，一點都不慌。','現在小鎮的大家，也都約好了集合的地方！'],
  {'bg':'fire46'},None,'bt27_firetruck','bath','消防車噴水玩具','我想把你的回信貼在消防車上，塗一塗、貼一貼吧！','翻牌配對'),
 (47,'派出所的黑熊警察','squirrel31','松鼠阿姨',['謝謝你把我掉的錢包送到派出所！','黑熊警察還給我的時候，裡面的東西一樣都沒少！'],
  {'bg':'police47'},None,'rm27_bearcop','room','黑熊警察玩偶','我想把你的回信放進我的錢包，塗一塗、貼一貼吧！','翻牌配對'),
 (48,'游泳池的哨子聲','otter48','海獺教練浪浪',['你在淺水區玩水，聽到哨子聲就停下來，好棒！','游泳池今天也開放了，記得大人要在旁邊喔！'],
  {'bg':'pool48'},None,'bt27_otter','bath','海獺浮板','我想把你的回信掛在救生員的高椅子上，塗一塗、貼一貼吧！','翻牌配對'),
 (49,'公園騎腳踏車','cat49','橘貓小橘',['你那天把安全帽戴得正正的，扣環也扣好了。','我們下次再一起去河濱公園騎腳踏車吧！'],
  {'bg':'park49'},None,'rm27_bike','room','小腳踏車模型','我想把你的回信放在腳踏車的小籃子裡，塗一塗、貼一貼吧！','翻牌配對'),
 (50,'居家安全小偵探','bearcop47','黑熊警察',['你這個居家安全小偵探，把家裡的危險都找出來了！','安全小隊的大家，都說你是最棒的小隊員！'],
  {'bg':'home50'},None,'col27_50','color','居家小偵探塗色頁','我想把你的回信放在派出所的公布欄，塗一塗、貼一貼吧！','翻牌配對'),
 (51,'地球是圓的','tern','北極燕鷗',['我每年都繞著地球飛一大圈。','從天上往下看，地球真的是圓圓的，好漂亮！'],
  {'bg':'sky51'},None,'cr27_balloon','craft','紙熱氣球','我想帶著你的回信飛過地球，塗一塗、貼一貼吧！','翻牌配對'),
 (52,'七大洲五大洋','dolphin','小海豚',['你在世界地圖上找到了五大洋，我就住在其中一片海裡！','你猜猜看，我今天游到哪一片海了？'],
  {'bg':'map52'},None,'rm27_maprug','room','世界地圖地毯','我想把你的回信放進漂流瓶，塗一塗、貼一貼吧！','翻牌配對'),
 (53,'高山、河流和湖泊','drop53','小水滴滴滴',['我流進大海以後，又被太陽曬成了一朵雲。','下次下雨的時候，說不定就是我回來找你喔！'],
  {'bg':'river53'},None,'bt27_drop','bath','水滴灑水玩具','我想把你的回信帶回雲上面，塗一塗、貼一貼吧！','翻牌配對'),
 (54,'沙漠、草原、雨林和冰原','camel54','駱駝爺爺',['你幫忙送回家的動物，都過得好好的。','沙漠裡最熱的時候，我就想起你送大家回家的樣子！'],
  {'bg':'desert54'},None,'rm27_cactus','room','小仙人掌盆栽','我想把你的回信帶回沙漠，塗一塗、貼一貼吧！','翻牌配對'),
 (55,'火山和四季','tree55','大樹爺爺',['今年的春天，我又長出好多新的葉子了。','一年四季，我都在火山島上等你來玩！'],
  {'bg':'volcano55spring'},None,'rm27_seasons','room','四季小樹燈','我想把你的回信掛在我的樹枝上，塗一塗、貼一貼吧！','翻牌配對'),
]

def giveLine(kind,name):
    if kind=='craft': return f'這是給你家的{name}材料包！'
    if kind=='bath': return f'這是給你家浴室的{name}！'
    if kind=='color': return f'這是給你家的{name}！'   # 名字已經是「〇〇塗色頁」
    return f'這是給你家的{name}！'

# 破音字：（只在含這段文字時換, 原字, alias）
POLY=[('都會準時還回來','還','環'),('黑熊警察還給我','還','環'),('長出好多','長','掌'),('館長','長','掌')]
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
    ids={'come':L(f'V27C_c{n}',come)}
    ids['card']=[L(f'V27C_k{n}{"ab"[i]}',t) for i,t in enumerate(card)]
    e={'who':who,'name':name,'come':come,'card':card,'pic':pic,'gift':gift,'give':[giveLine(kind,gname)],'reply':reply}
    ids['give']=[L(f'V27C_g{n}',e['give'][0])]
    ids['reply']=L(f'V27C_r{n}',reply)
    data['ch'][c]=e;data['ids'][c]=ids
    data['items'][gift]={'name':gname}

with open(f'{R}/lines/V27C.tsv','w',encoding='utf-8') as f:
    for i,t in lines: f.write(f'{i}\t{t}\n')
sx={i:ssml(t) for i,t in lines if ssml(t)}
with open(f'{R}/lines/V27C_ssml.json','w',encoding='utf-8') as f: json.dump(sx,f,ensure_ascii=False,indent=1)

J=json.dumps(data,ensure_ascii=False,separators=(',',':'))
mod=f'''/* ================= 2.7 今天的小客人：第 41～55 章內容（n27b_vdata.js）—— 2026-12-04 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 由 dev/vdata27.py 產生，不要手改。格式照 dev/visit25.txt 第二節；載入時併進 window.__v25data（ch、ids、items），
 * 原本的 __v25data.pic(ch)／guest(ch) 小工具會一起看到第 41～55 章。台詞 lines/V27C.tsv。 */
(function(){{
 var A={J};
 var D=window.__v25data;if(!D||typeof D!=='object')D=window.__v25data={{ver:1,ch:{{}},items:{{}},ids:{{}}}};
 ['ch','items','ids'].forEach(function(k){{if(!D[k]||typeof D[k]!=='object')D[k]={{}};for(var x in A[k])D[k][x]=A[k][x]}});
}})();
'''
with open(f'{R}/mods/n27b_vdata.js','w',encoding='utf-8') as f: f.write(mod)

P=['星光小冒險 2.7「今天的小客人」第 41～55 章（給家長確認）','2026-12-04　星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）','']
for (c,cn,who,name,card,pic,play,gift,kind,gname,reply,playdesc) in CH:
    P+= [f'第 {c} 章 {cn}　客人：{name}',f'　進門：叮咚！{name}來找你玩了！',f'　明信片：{"".join(card)}',f'　陪玩：{playdesc}，再加 1 題她該複習的注音或字母',
         f'　回信：{reply}',f'　送禮：{giveLine(kind,gname)}','']
os.makedirs(f'{R}/qa/v27/vis27',exist_ok=True)
with open(f'{R}/qa/v27/vis27/postcards27.txt','w',encoding='utf-8') as f: f.write('\n'.join(P)+'\n')
print('lines',len(lines),'ssml',len(sx))
