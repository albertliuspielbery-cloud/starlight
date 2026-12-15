// 一次性：把遊戲的 animal() 頭和第 21～40 章場景存成檔，給不開瀏覽器的樣張腳本用（2026-12-03 星光工作室）
const L=require('../../s7/lib.js'),fs=require('fs');
(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full'],save:L.save40('princess')});
 const r=await page.evaluate(()=>__ev(`(()=>{const keys=['cow','owl','bee','penguin','pigeon','robot','rover','flyingsquirrel','pangolin','polarbear','dongdong','leopardcat','sheep','bunny43','dogcorgi','sloth','ladybug','salmon','dogshiba','monkey','bunny','pig'];
  const an={};keys.forEach(k=>{try{an[k]=AN[k]?animal(k):null}catch(e){an[k]='ERR'}});
  const chbg={};for(let i=20;i<40;i++){chbg[i+1]=CHAPTERS[i]&&CHAPTERS[i].bg+'|'+(CHAPTERS[i].name||CHAPTERS[i].title||'')}
  const bg={};Object.values(chbg).map(v=>v.split('|')[0]).forEach(k=>{try{bg[k]=CHBG[k]?CHBG[k](800,400):null}catch(e){bg[k]='ERR '+e.message}});
  const allbg=Object.keys(CHBG);const allan=Object.keys(AN);
  return JSON.stringify({an,bg,chbg,allbg,allan})})()`));
 fs.writeFileSync(__dirname+'/src/dump.json',r);const j=JSON.parse(r);console.log(Object.entries(j.an).map(([k,v])=>k+':'+(v?v.length:'-')).join(' '));console.log(JSON.stringify(j.chbg));console.log(Object.entries(j.bg).map(([k,v])=>k+':'+(v?String(v).length:'-')).join(' '));console.log('ALLBG',j.allbg.join(' '));console.log('ALLAN',j.allan.join(' '));await b.close()})();
