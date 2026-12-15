// 樣張：在遊戲頁面裡跑一段程式產生 HTML（SVG 排版），再另開一頁直接畫成圖（不操作遊戲）
// 用法：node sheet.js <產生 HTML 的 js 檔> <輸出.png|jpg> [寬]
const L=require('../../s7/lib');const fs=require('fs');
(async()=>{const [,,src,out,w]=process.argv;const code=fs.readFileSync(src,'utf8');
 const b=await L.chromium.launch();const errs=[];
 const {page,ctx}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1,room:{wall:'blue',bed:'canopy',rug:'rainbow',curtain:'star',lamp:'moon'}})});
 const html=await page.evaluate(c=>__ev(c),code);
 const p2=await ctx.newPage();await p2.setViewportSize({width:+(w||1600),height:800});
 const font=fs.readdirSync('/home/claude/w/s7_story27/out/app/app/www').filter(f=>/^font-(hun|tw)-/.test(f)).map(f=>`@font-face{font-family:${f.includes('tw')?'TW':'HUN'};src:url(http://127.0.0.1:9432/${f})}`).join('');
 await p2.goto('http://127.0.0.1:9432/sw.js').catch(()=>{});
 await p2.setContent(`<html><head><style>${font}body{margin:0;background:#FBF7FF;font-family:HUN,TW,sans-serif;color:#3A2A5C}h1{font-size:28px;margin:14px 20px}.g{display:flex;flex-wrap:wrap;gap:14px;padding:0 20px 20px}.c{background:#fff;border-radius:14px;padding:8px;box-shadow:0 2px 6px #0002}.c b{display:block;font-size:17px;margin:2px 4px 6px}.c svg{display:block}</style></head><body>${html}</body></html>`);
 await p2.waitForTimeout(800);
 await p2.screenshot({path:out,fullPage:true,type:out.endsWith('.jpg')?'jpeg':'png',quality:out.endsWith('.jpg')?85:undefined});
 console.log('errs',errs.filter(e=>!/favicon/.test(e)).slice(0,8));
 await ctx.close();await b.close()})();
