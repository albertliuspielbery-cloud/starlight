// 一次性：把遊戲 animal() 圖、第 41～55 章場景和關卡資料存成 src/dump.json（給不開瀏覽器的樣張用）—— 2026-12-04 星光工作室
const L=require('../../s7/lib.js'),fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess')});
 const r=await page.evaluate(()=>__ev(`(()=>{const keys=['pigeon41','bookworm42','owl42','hippo43','croc43','redpanda44','keeper44','peacock45','chameleon45','firedog46','bearcop47','blackbear','otter48','cat49','cat49bike','tern','dolphin','drop53','camel54','tree55','tree55spring','squirrel31','squirrel','seal'];
  const an={};keys.forEach(k=>{try{an[k]=AN[k]?animal(k):null}catch(e){an[k]='ERR'}});
  const chs={};for(let i=40;i<55;i++){const C=CHAPTERS[i];if(!C)continue;chs[i+1]={bg:C.bg,name:C.name||C.title||'',lv:(C.levels||[]).map(l=>({n:l.name||l.title||'',bg:l.bg||'',hands:(l.qs||[]).filter(q=>/:h22:u\\d+/.test(String(q)))}))}}
  const bg={};const want=new Set();Object.values(chs).forEach(c=>{want.add(c.bg);c.lv.forEach(l=>l.bg&&want.add(l.bg))});
  want.forEach(k=>{try{bg[k]=CHBG[k]?CHBG[k](800,400):null}catch(e){bg[k]='ERR '+e.message}});
  return JSON.stringify({an,bg,chs})})()`));
 fs.writeFileSync(__dirname+'/src/dump.json',r);const j=JSON.parse(r);console.log(Object.entries(j.an).map(([k,v])=>k+':'+(v?v.length:'-')).join(' '));
 for(const c in j.chs){const C=j.chs[c];console.log(c,C.bg,C.name,'|',C.lv.map((l,i)=>(i+1)+l.n+'['+l.bg+']'+(l.hands.length?'{'+l.hands.join(',')+'}':'')).join(' '))}
 console.log(Object.entries(j.bg).map(([k,v])=>k+':'+(v?String(v).length:'-')).join(' '));await b.close()})();
