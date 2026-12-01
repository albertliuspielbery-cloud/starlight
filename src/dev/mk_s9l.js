// 從 mods/m8te_learn9.js（/*T9*/…/*/T9*/）、m8tf_quest9.js（/*Q9*/）、m8tg_puzzle9.js（/*PZ9*/）產生台詞檔
// lines/s9_learn.tsv（S9L_）、lines/s9_quest.tsv（S9Q_）、lines/s9_puzzle.tsv（PZ9_）和各自的 _ssml.json（破音字）
// 2026-11-28 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）　用法：node dev/mk_s9l.js
const fs=require('fs'),path=require('path');const H=path.join(__dirname,'..');
// 破音字：數（動詞 ㄕㄨˇ）→署、長（ㄓㄤˇ）→掌、轉（ㄓㄨㄢˋ 轉圈）→賺、聲調→掉、還（ㄏㄨㄢˊ）→環、覺（睡覺）→叫、量（ㄌㄧㄤˊ）→良
const FIX=[[/數(?!字)/g,'<sub alias="署">數</sub>'],[/(長|生長)(高|大|滿)/g,(m,a,b)=>a.replace('長','<sub alias="掌">長</sub>')+b],[/轉一轉/g,'<sub alias="賺">轉</sub>一<sub alias="賺">轉</sub>'],[/(會|地球|地球就會)轉(?!到|過|回|成)/g,(m,a)=>a+'<sub alias="賺">轉</sub>'],[/轉一圈/g,'<sub alias="賺">轉</sub>一圈'],
 [/聲調/g,'聲<sub alias="掉">調</sub>'],[/睡覺/g,'睡<sub alias="叫">覺</sub>'],[/量量看/g,'<sub alias="良">量</sub><sub alias="良">量</sub>看'],[/還不/g,'<sub alias="孩">還</sub>不'],[/還是/g,'<sub alias="孩">還</sub>是']];
const blocks=(src,tag)=>{const re=new RegExp('/\\*'+tag+'\\*/(\\{[\\s\\S]*?\\})/\\*/'+tag+'\\*/','g');const o={};let m;while((m=re.exec(src)))Object.assign(o,(0,eval)('('+m[1]+')'));return o};
function emit(file,tag,pre,outName,head){const src=fs.readFileSync(H+'/mods/'+file,'utf8');const T=blocks(src,tag);const out=[],ss={};const seen=new Set();
 for(const [k,v] of Object.entries(T)){if(typeof v!=='string')continue;const id=pre+k;if(seen.has(v))continue;seen.add(v);out.push(id+'\t'+v);let x=v;FIX.forEach(([re,r])=>x=x.replace(re,r));if(x!==v)ss[id]=x}
 fs.writeFileSync(H+'/lines/'+outName+'.tsv','# '+head+'（2026-11-28 星光工作室 Starlight Studio）\n'+out.join('\n')+'\n');
 fs.writeFileSync(H+'/lines/'+outName+'_ssml.json',JSON.stringify(ss,null,0).replace(/","/g,'",\n"')+'\n');
 console.log(outName,'lines',out.length,'ssml',Object.keys(ss).length)}
emit('m8te_learn9.js','T9','S9L_','s9_learn','2.4 第九季題型台詞（mods/m8te_learn9.js）。單一個字（白、買、海…）是拼讀合起來的音，key＝z|字');
emit('m8tf_quest9.js','Q9','S9Q_','s9_quest','2.4 第九季第 10 關大冒險關台詞（mods/m8tf_quest9.js）');
emit('m8tg_puzzle9.js','PZ9','PZ9_','s9_puzzle','2.4 遊樂園世界大拼圖台詞（mods/m8tg_puzzle9.js）');
