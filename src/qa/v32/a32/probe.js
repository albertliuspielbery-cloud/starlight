// A32 探路：ICONART 有哪些圖、AN 有哪些動物、注音／字母錄音 key（2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
const E=process.env.E.split(' ');
console.log('ICON',await ev(`JSON.stringify(${JSON.stringify(E)}.map(e=>e+(ICONART[e]?'1':'0')).join(' '))`));
console.log('AN',await ev(`JSON.stringify(Object.keys(AN).filter(k=>/eleph|giraf|hippo|beaver|sheep|lamb|koala|owl|bear|nurse|doctor|puppet|robot|dentist|rabbit|bunny|kitten|dog|pig|cat/i.test(k)).join(' '))`));
console.log('ROUND',await ev(`JSON.stringify(['elephant56','beaver58','giraffe','hippo','sheep','koala','owl_teacher','bear','bunny','kitten','dog','pig','hippo43','lamb'].map(k=>k+':'+(window.roundBody&&roundBody.has?(roundBody.has(k)?1:0):'-')).join(' '))`));
console.log('VO',await ev(`JSON.stringify(['z|豬','z1|豬','z|租','z1|租','z|找','z1|找','z|早','z1|早','z|紙','z1|紙','z|子','z1|子','z|山','z1|山','z|三','z1|三','z|十','z1|十','z|四','z1|四','z|出','z1|出','z|粗','z1|粗','z|吵','z1|吵','z|草','z1|草','z|蟲','z1|蟲','z|從','z1|從','z|盆','z1|盆','z|朋','z1|朋','z|分','z1|分','z|風','z1|風','z|音','z1|音','z|鷹','z1|鷹','z|眼睛','z|耳朵','z|鼻子','z|嘴巴','z|骨頭','z|肩膀','z|膝蓋','z|吃飯','z|喝水','z|肚子','z|牙齒','z|牙刷','z|晚安','z|睡覺','ph|o','ph|c','ph|k','ph|h','ph|b','ph|e','ph|r','ph|f','ph|l','pw|cat','pw|dog','pw|hat','pw|bed','pw|fan','pw|pen'].map(k=>k+(voHas(k)?'1':'0')).join(' '))`));
console.log('KEYS',await ev(`JSON.stringify({PET61:Object.keys(window.PET61||{}).slice(0,10),ART31:Object.keys(window.ART31||{}),ART32:!!window.ART32,ZREAD:typeof ZREAD,G22:G22.ITEMS.length,CH:CHAPTERS.length,STAGES:typeof STAGES!=='undefined'?STAGES.map(s=>s[0]).join(','):'-'})`));
console.log('ERRS',errs.slice(0,3));await b.close()})();
