# 用法：python3 tools/mkrec2.py NN
# 把 lines/ 裡 2.2、2.3 的新台詞整理成 Albert 電腦錄音用的 rec/rNN/lines_NN.tsv、recNN.bat，以及 lines/voNN_ids.json。
# 支援：兩欄 id<TAB>文字（id 是 e1|xxx 的當英文）、四欄 id<TAB>key<TAB>聲音<TAB>來源（s8_content_keys.tsv）、s8_prince.tsv（王子版書，id 加 P）。
# 已經有錄音（目前語音索引有同一個 key）或重複的 key 跳過；破音字用 lines/*ssml*.json（id→SSML 文字）；主角／角色的角換成腳。
import json,sys,os,re,glob
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));nn=sys.argv[1]
cfg=json.load(open(H+'/cfg.json',encoding='utf-8'));idx=json.load(open(H+'/voice/'+cfg['voice_index'],encoding='utf-8'))['clips']
SS={}
for f in sorted(glob.glob(H+'/lines/*ssml*.json')):
  try:SS.update(json.load(open(f,encoding='utf-8')))
  except Exception as e:print('ssml 讀不到',f,e)
HW={'vi':'vi-VN-HoaiMyNeural','th':'th-TH-PremwadeeNeural','hi':'hi-IN-SwaraNeural','ja':'ja-JP-NanamiNeural','en-GB':'en-GB-SoniaNeural','de':'de-DE-KatjaNeural','es':'es-ES-ElviraNeural','fr':'fr-FR-DeniseNeural','it':'it-IT-ElsaNeural','en-CA':'en-CA-ClaraNeural','fr-CA':'fr-CA-SylvieNeural','es-MX':'es-MX-DaliaNeural','pt-BR':'pt-BR-FranciscaNeural','en-US':'en-US-JennyNeural','sw':'sw-KE-ZuriNeural','ar-MA':'ar-MA-MounaNeural','ar-EG':'ar-EG-SalmaNeural','en-AU':'en-AU-NatashaNeural','en-NZ':'en-NZ-MollyNeural'}
VO={'z':'zh-TW-HsiaoChenNeural','dz':'zh-TW-HsiaoYuNeural','pz':'zh-TW-YunJheNeural','e1':'en-US-JennyNeural','e0':'en-US-JennyNeural','z1':'zh-TW-HsiaoChenNeural','p':'zh-TW-HsiaoChenNeural'}
FILES=['v22_misc','v22_giftcore','v22_giftitems','v22_hands','s8_content_keys','s8_prince','s8_learn','s8_safe','p23','h23','b23','g23','v23_chend','s9_content_keys','s9_prince','s9_learn','s9_quest','s9_puzzle','s9w','bt24','h24','p24','vo24_fix','v25','V25C','H25','COL25','V26C','H26','ST26','G26','V27C','H27','ST27','G27','W29','GA29','GB29','GC29','H29','S10_keys','S10_content','S10_types','S10_hello','PS30_pass','ZN30_name','OG30_old','G30_v','G30_st','C30','H30_home','B30_books','T30_fix','S11_keys','S11_content','S11_types','HS31_hop','GM31_gems','TR31_treasure','MG31_games','G31_v','G31_st','H31_home','B31_books','V31R','T31_fix','S12_keys','DT32_keys','SH32_keys','DN32_keys','RK32_keys','MG32_keys','S12_content','S12_types','DT32_dentist','MG32_games','SH32_shop','DN32_dance','RK32_rocket','G32_v','ST32_st','H32_home','B32_books','GL32_globe','PM32_post','RC32_recycle','HM32_home','CAM32_photo','V32R','F91_fix','ST33','BD33_band','BT33_boat','RD33','DC33_dice','DX33','MV33','KP33','S13_keys','TW33_keys','SH33_keys','H33_home','B33_books','P33_play','P33_pets','A34_fix','MZ33_maze','CK33_cookie','E33_menus','W36_wish','C36_cast','M36_maze','I36_icloud']
ff=f'{H}/lines/force_{nn}.txt';FORCE=set(open(ff,encoding='utf-8').read().split('\n'))-{''} if os.path.exists(ff) else set()   # 已經有錄音、但要重錄的 key
# 3.4：三位主角自己說的話用自己的聲音（台灣語音只有三種大人聲音，調高後再用 tools/kidvo.py 把整段往上移一點，聽起來像小朋友）
SPK={'mi':('zh-TW-HsiaoChenNeural','+18%','+4%',1.0),'ru':('zh-TW-HsiaoYuNeural','+30%','+10%',1.0),'le':('zh-TW-YunJheNeural','+38%','-4%',1.08)}   # Albert 12/29 12:22 選的（試聽檔裡的第 2 種）
SPKE={'mi':('en-US-AnaNeural',1.0),'ru':('en-US-AnaNeural',.96),'le':('en-US-AnaNeural',.92)}
KID={}
out=[];ids={};seen=set();skip=0;nid=set()
def jiao(t):return t.replace('主角','主腳').replace('角色','腳色')
for b in FILES:
  f=f'{H}/lines/{b}.tsv'
  if not os.path.exists(f):print('沒有',b);continue
  for ln in open(f,encoding='utf-8'):
    ln=ln.rstrip('\n')
    if not ln.strip() or ln.startswith('#'):continue
    p=ln.split('\t')
    if b.endswith('_content_keys') or b in ('S10_keys','S11_keys','S12_keys','DT32_keys','SH32_keys','DN32_keys','RK32_keys','MG32_keys','F91_fix','S13_keys','TW33_keys','SH33_keys'):
      i,key,voice=p[0],p[1],p[2]
    else:
      i,t=p[0],p[-1]
      if b=='s8_prince':i=i.replace('S8B_','S8BP_')
      if b=='s9_prince':i=i.replace('S9B_','S9BP_')
      if i.startswith('e1|'):key=i;i='E1_'+re.sub(r'[^A-Za-z0-9]','_',i[3:])
      elif re.match(r'^(e0|e1|p|z1|dz|pz|hw)\|',t):key=t  # 2.7：文字欄直接寫 key（G27 的 e0|、e1|、p|）
      else:key='z|'+t
      voice=HW[key.split('|')[1]] if key.startswith('hw|') else VO[key.split('|')[0]]
    pre,txt=key.split('|',1)
    if (key in idx and key not in FORCE) or key in seen:skip+=1;continue
    if i in nid:i=i+'_x'
    seen.add(key);nid.add(i);ids[i]=key
    if pre=='hw':txt=txt.split('|',1)[1]
    sp=SS.get(p[0],SS.get(i,txt))
    if pre in ('z','dz','pz','z1'):sp=jiao(sp)
    if pre in ('z','dz','pz') and int(nn)>=90:   # 3.2 起：骨頭照教育部念 ㄍㄨˊ ˙ㄊㄡ；ㄥ 直接標音，不借「亨」（會多一個 ㄏ）。2026-12-22 測過三種聲音可用的寫法
      sp=re.sub(r'骨頭','<phoneme alphabet="sapi" ph="ㄍㄨˊ">骨</phoneme>頭',sp)
      sp=sp.replace('<sub alias="亨">ㄥ</sub>','<phoneme alphabet="sapi" ph="ㄥ">ㄥ</phoneme>')
    if pre in ('z','dz','pz','z1') and int(nn)>=93:   # 3.3 審查抓到漏標的破音字；只改標籤外面的字
      seg=re.split(r'(<sub[^>]*>[^<]*</sub>|<phoneme[^>]*>[^<]*</phoneme>)',sp)
      for q in range(0,len(seg),2):
        x=seg[q]
        for m0,m1 in (('和好','<sub alias="合">和</sub>好'),('著急','<sub alias="招">著</sub>急'),('睡著','睡<phoneme alphabet="sapi" ph="ㄓㄠˊ">著</phoneme>'),('友誼','友<sub alias="義">誼</sub>'),('彈','<sub alias="談">彈</sub>'),('乾','<sub alias="甘">乾</sub>'),('轉轉轉','<sub alias="賺賺賺">轉轉轉</sub>'),('轉起來','<sub alias="賺">轉</sub>起來'),('轉啊轉','<sub alias="賺啊賺">轉啊轉</sub>'),('還','<sub alias="孩">還</sub>')):
          if m0=='還' and re.search(r'還(給|書|回|你|他|她|牠|老闆|我)',x):continue
          x=x.replace(m0,m1)
        seg[q]=x
      sp=''.join(seg)
    if pre in ('z','dz','pz') and int(nn)>=95:   # 3.4：露比念 ㄌㄨˋ（Albert 12/29 聽出來念成 ㄌㄡˋ）、睡覺的覺、數星星的數
      seg=re.split(r'(<sub[^>]*>[^<]*</sub>|<phoneme[^>]*>[^<]*</phoneme>)',sp)
      for q in range(0,len(seg),2):
        for m0,m1 in (('露比','<sub alias="路">露</sub>比'),('睡覺','睡<sub alias="叫">覺</sub>'),('數星星','<sub alias="屬">數</sub>星星'),('數一數','<sub alias="屬">數</sub>一<sub alias="屬">數</sub>'),('喀啦','<sub alias="咖">喀</sub>啦'),('用得到','用<sub alias="的">得</sub>到'),('兩種','兩<sub alias="腫">種</sub>')):seg[q]=seg[q].replace(m0,m1)
      sp=''.join(seg)
    if int(nn)>90:i0=i;i=f'{i}_r{nn}';ids[i]=ids.pop(i0)   # 補錄另外取名，才不會被電腦上舊的同名錄音擋掉
    if pre=='z1':sp="<prosody rate='-35%'>"+sp+"</prosody>"
    k36=re.match(r'^C36_(mi|ru|le)(h|\d|E)$',p[0])
    if k36:
      w=k36.group(1)
      if k36.group(2)=='E':voice,KID[i]=SPKE[w]
      else:voice,pt,rt,KID[i]=SPK[w];sp=f"<prosody pitch='{pt}' rate='{rt}'>{sp}</prosody>"
    out.append(f'{i}\t{voice}\t{sp}')
d=f'{H}/rec/r{nn}';os.makedirs(d,exist_ok=True)
open(f'{d}/lines_{nn}.tsv','w',encoding='utf-8').write('\n'.join(out)+'\n')
open(f'{d}/rec{nn}.bat','w',encoding='utf-8',newline='\r\n').write(f'@echo off\ncd /d "%~dp0"\npowershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0run.ps1" lines_{nn}.tsv\n')
json.dump(ids,open(f'{H}/lines/vo{nn}_ids.json','w',encoding='utf-8'),ensure_ascii=False)
if KID:json.dump(KID,open(f'{d}/kid.json','w'));print('主角聲音',len(KID))
print('lines',len(out),'skipped',skip,'->',d)
