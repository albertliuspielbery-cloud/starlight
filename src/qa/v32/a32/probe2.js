// A32 第二階段探路：海洋動物、病人動物的圖、GC29、BIG31、浴室、農場、寵物小屋（2026-12-22）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:70,ch:69,progs:Array(70).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log('AN',await ev(`JSON.stringify(Object.keys(AN).filter(k=>/otter|dolphin|seal|whale|dog|kitten|cat|bear|bunny|hippo|beaver|fish|crab|octo/i.test(k)).join(' '))`));
console.log('ROUND',await ev(`JSON.stringify(['dog','kitten','bear','bunny','hippo43','beaver58','otter','dolphin','seal'].map(k=>k+':'+(window.roundBody&&roundBody.has?(roundBody.has(k)?1:0):'-')).join(' '))`));
console.log('GC29',await ev(`JSON.stringify({gc:Object.keys(window.GC29||{}),big:Object.keys(window.BIG31||{}),shop:Object.keys((window.BIG31||{}).SHOP||{}).length,parks:typeof PARKS!=='undefined'?PARKS.slice(-5):null,gate:Object.keys(window.__gateExt||{})})`));
console.log('ITEMS',await ev(`JSON.stringify({slots:[...new Set(ITEMS.map(i=>i.slot))],prices:ITEMS.filter(i=>i.price>0).slice(0,3),heads:ITEMS.filter(i=>i.slot==='head').slice(-3).map(i=>i.id+':'+i.price+':'+(i.chapter||'')),rooms:Object.keys(ROOMITEMS),roomEx:ROOMITEMS.toy.slice(-3)})`));
console.log('FARM',await ev(`JSON.stringify({seeds:typeof SEEDS!=='undefined'?SEEDS.slice(-3):(typeof CROPS!=='undefined'?Object.keys(CROPS).slice(-5):'?'),pt:typeof PTOYS!=='undefined'?PTOYS.slice(-3):'?',bath:Object.keys(window).filter(k=>/bath|BATH|B24/.test(k)).slice(0,10)})`));
console.log('G22',await ev(`JSON.stringify({scr:Object.keys(G22.SCR||{}).slice(-4),has:typeof G22.has,art:typeof G22.ART})`));
console.log('ERRS',errs.slice(0,3));await b.close()})();
