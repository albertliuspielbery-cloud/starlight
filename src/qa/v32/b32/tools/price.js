// 換裝間、房間第十二季東西實際要幾顆（3.1 規則：20 顆以上改用大寶石）
const L=require('../../../s7/lib.js');(async()=>{const b=await L.chromium.launch();const {page}=await L.open(b,{ver:'app',owned:['full']});
 console.log(await page.evaluate(()=>__ev(`(()=>{S.chDone=70;SHOP12.sync();go('wardrobe');return 'ok'})()`)));await page.waitForTimeout(800);
 for(const id of ['dcoat32','run32','clip32','mask32']){await page.evaluate(id=>{const o=document.querySelector('.opt[data-id="'+id+'"]');window.__o=!!o;},id)}
 console.log(await page.evaluate(()=>__ev(`(()=>{const f=[];['dcoat32','b_dcoat32','run32','b_run32','clip32','mask32'].forEach(k=>f.push(k+' 原價 '+(ITEM[k]&&ITEM[k].price)+' → '+(ITEM[k]&&ITEM[k].price>=20?'大寶石 '+Math.max(1,Math.round(ITEM[k].price/20))+'（＝'+20*Math.max(1,Math.round(ITEM[k].price/20))+' 顆）':'寶石')));return f.join('\\n')+'\\nSHOP old: '+Object.keys(BIG31.SHOP).filter(k=>/32/.test(k)).map(k=>k+'='+BIG31.SHOP[k].cost).join(' ')})()`)));await b.close()})();
