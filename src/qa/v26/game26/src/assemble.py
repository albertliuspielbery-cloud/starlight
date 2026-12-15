# 組 mods/n26g_game.js、mods/n26h_icons.js、lines/G26.tsv、lines/G26_ssml.json（2026-12-03 星光工作室 Starlight Studio）
# 用法：cd qa/v26/game26/src && node icons26.js && node flags26.js && python3 assemble.py
import json,os,re
H=os.path.dirname(os.path.abspath(__file__));R=os.path.abspath(H+'/../../../..')
rd=lambda f:open(os.path.join(H,f),encoding='utf-8').read()
ns={};exec(rd('lines26.py'),ns);L=ns['L'];SUB=ns['SUB']
T={k:v for k,v in L};assert len(T)==len(L),'台詞 id 重複'
src=rd('game_src.js')
src=src.replace('/*LINES*/','const T26='+json.dumps(T,ensure_ascii=False)+';',1)
src=src.replace('/*CHEF*/',rd('chef_part.js'),1)
fl=json.load(open(os.path.join(H,'flags26.json'),encoding='utf-8'))
src=src.replace('/*GLOBE*/',rd('globe_part.js').replace('/*FLAGS*/',json.dumps(fl['icons'],ensure_ascii=False),1),1)
src=src.replace('/*VISIT*/',rd('visit_part.js'),1)
src=src.replace('/*CSS*/',rd('extra.css'),1)
open(os.path.join(R,'mods/n26g_game.js'),'w',encoding='utf-8').write(src)
# 圖示
ic=json.load(open(os.path.join(H,'icons26.json'),encoding='utf-8'))
head='''/* ================= 2.6 答案卡圖示 50＋口訣卡 15（n26h_icons.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖示由 Claude 繪製） =================
 * 由 qa/v26/game26/src/assemble.py 組出來（圖示來源 src/icons26.js），不要直接改這個檔。
 * 答案卡：題庫和畫面最常出現、還沒畫的，人物、表情、手勢優先（盤點 qa/v25/art/report.md、emo_quiz.json、emo_summary.json）。
 * 口訣卡：👨👩👦👵🧒👩‍🦰🐥🍚🌭🦢🥥👸🎻🪀🦓（ㄅ爸爸、ㄇ媽媽、ㄉ弟弟、ㄋ奶奶、ㄍ哥哥、ㄚ阿姨、ㄐ小雞、ㄔ吃飯、ㄖ熱狗、ㄜ白鵝、ㄝ椰子、Q queen、V violin、Y yo-yo、Z zebra）。
 * 畫風照 2.2 人物手勢（m9zc）：彩色圓底、圓臉、黑點眼加白亮點、粉紅腮紅、平塗加柔和漸層、沒有黑色描邊。
 * 做法照 m9zu：登記進 ICONART（已經有的鍵不蓋掉；FE0F 兩種寫法都登記；每次讀都換一組唯一的漸層 id）。沒有新台詞。 */
'''
body='''(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof ICONART==='undefined')return;
const J=@@J;
let UQ=0;
const uniq0=s=>{s=String(s==null?'':s);if(s.indexOf('id="')<0)return s;const ids=new Set();s.replace(/\\sid="([^"]+)"/g,(m,i)=>{ids.add(i);return m});if(!ids.size)return s;
 const n='_h'+(++UQ).toString(36);return s.replace(/(\\sid="|url\\(#|href="#)([^")\\s]+)/g,(m,a,i)=>ids.has(i)?a+i+n:m)};
const added=[],kept=[];
const has=k=>{try{return !!Object.getOwnPropertyDescriptor(ICONART,k)}catch(e){return false}};
const def1=(k,get)=>{if(has(k)){kept.push(k);return}let ov=null;
 try{Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return ov!=null?ov:uniq0(get())}catch(e){return ov||''}},set(v){ov=v}});added.push(k)}catch(e){console.log('g26 icon',k,e)}};
const put=(k,get)=>{def1(k,get);const k2=k.replace(/\\uFE0F/g,'');if(k2!==k)def1(k2,get)};
Object.keys(J.icons).forEach(k=>put(k,()=>J.icons[k]));
window.__g26icons={keys:Object.keys(J.icons),names:J.names,group:J.group,added,kept,ver:'2026-12-03'};
}catch(e){console.log('n26h_icons',e)}}).toString()+')()')})();
'''
open(os.path.join(R,'mods/n26h_icons.js'),'w',encoding='utf-8').write(head+body.replace('@@J',json.dumps(ic,ensure_ascii=False),1))
# 台詞：已經有錄音（語音索引裡有 z|整句）的不列
vi=json.load(open(os.path.join(R,'voice/index-b4e8814c.json'),encoding='utf-8'))['clips']
rows=[];skip=[]
for k,v in L:
    (skip if ('z|'+v) in vi else rows).append((k,v))
seen=set();out=[]
for k,v in rows:
    if v in seen:continue
    seen.add(v);out.append(f'G26_{k}\t{v}')
open(os.path.join(R,'lines/G26.tsv'),'w',encoding='utf-8').write('\n'.join(out)+'\n')
ss={}
for k,v in rows:
    s2=v
    for a,b in SUB:s2=s2.replace(a,b)
    if s2!=v:ss['G26_'+k]=s2
json.dump(ss,open(os.path.join(R,'lines/G26_ssml.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('n26g',len(src)//1024,'KB；icons',len(ic['icons']),'；台詞',len(out),'句（已有錄音略過',len(skip),'：',' '.join(v for k,v in skip),'）；ssml',len(ss))
