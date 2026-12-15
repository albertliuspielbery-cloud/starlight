// C25：確認 __v25data 載入、每章資料能用（公主、王子），並拍 20 張明信片圖總表
const L=require('../../s7/lib');
(async()=>{const b=await L.chromium.launch();const out={};
 for(const hero of ['princess','prince']){const errs=[];
  const {page,ctx}=await L.open(b,{ver:'app',hero,owned:['full'],errs});
  const ev=s=>page.evaluate(x=>__ev(x),s);
  out[hero]=await ev(`(()=>{const D=window.__v25data,r={ok:!!D,ver:D&&D.ver,bad:[]};if(!D)return r;
   const G=['col25_1','col25_2','cr25_crown','col25_4','rm25_rainbow','cr25_jelly','rm25_cloudlamp','cr25_snow','cr25_candy','col25_10','rm25_tools','rm25_taiwan','rm25_suitcase','rm25_moodpot','rm25_starmobile','bt25_dino','bt25_boat','col25_18','col25_19','col25_20'];
   const whos=new Set();
   for(let c=1;c<=20;c++){const e=D.ch[c];if(!e){r.bad.push(c+' 沒有');continue}
    whos.add(e.who);
    const an=animal(e.who);if(!/<svg/.test(an))r.bad.push(c+' who');
    const p=D.pic(c);if(p.length<2000)r.bad.push(c+' pic '+p.length);
    const qs=[].concat(...CHAPTERS[c-1].levels.map(l=>l.qs));if(!qs.includes(e.play))r.bad.push(c+' play '+e.play);
    if(e.gift!==G[c-1])r.bad.push(c+' gift');
    if(window.G25&&G25.forCh&&G25.forCh(c)!==e.gift)r.bad.push(c+' G25.forCh '+G25.forCh(c));
    const tx=[e.come,...e.card,...(e.cardB||[]),...e.give,e.reply];if(tx.some(t=>/很久|等你好久|元/.test(t)))r.bad.push(c+' 字');
   }
   r.uniqueWho=whos.size;r.g25=!!window.G25;return r})()`);
  if(hero==='princess'){
   await ev(`(()=>{const D=window.__v25data;let d=document.createElement('div');d.id='c25sheet';d.style.cssText='position:fixed;left:0;top:0;width:1180px;background:#fff;z-index:99999;display:grid;grid-template-columns:repeat(4,290px);gap:4px;font:13px sans-serif';
    let h='';for(let c=1;c<=20;c++){const e=D.ch[c];h+='<div style="position:relative;width:290px;height:170px"><div style="width:290px;height:145px;overflow:hidden">'+D.pic(c).replace('<svg ','<svg width="290" height="145" ')+'</div><div style="position:absolute;right:4px;top:60px;width:80px;height:80px">'+D.guest(c).replace('<svg ','<svg width="80" height="80" ')+'</div><div>'+c+' '+e.name+'</div></div>'}
    d.innerHTML=h;document.body.appendChild(d)})()`);
   await page.waitForTimeout(500);const el=await page.$('#c25sheet');await el.screenshot({path:'postcards_sheet.png'});
  }
  out[hero].errs=errs.filter(e=>!/promo\.json/.test(e)).slice(0,8);
  await ctx.close()}
 console.log(JSON.stringify(out,null,1));await b.close()})();
