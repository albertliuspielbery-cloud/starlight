// 26 隻寵物：部位小動作標示（粉紅＝眨眼、橘＝尾巴、藍＝頭歪、綠＝翅膀／鰭）2026-12-04 星光工作室
const L=require('../../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:56,progs:Array(55).fill(10),ch:54})});
 await page.evaluate(()=>__ev(`(()=>{const P=ITEMS.filter(i=>i.slot==='pet');const d=document.createElement('div');d.id='pg';d.style.cssText='position:absolute;left:0;top:0;width:1320px;background:#F6F2FF;z-index:99999;display:flex;flex-wrap:wrap;gap:8px;padding:12px;font-family:var(--cjk);color:#2A2266';
  d.innerHTML='<h2 style="width:100%;margin:4px 0;font-size:20px">寵物部位小動作（2.7）粉紅＝眨眼、橘＝尾巴、藍＝頭輕輕歪、綠＝翅膀／鰭；2026-12-04 星光工作室 Starlight Studio</h2>'+P.map(i=>'<div class="pc" style="position:relative;width:200px;background:#fff;border-radius:12px;text-align:center;font-size:14px">'+petSVG(i.id,'','style="width:190px;height:170px"')+'<div class="nm">'+i.name+'</div><div class="pt" style="font-size:12px;color:#7A6AA8;min-height:16px"></div></div>').join('');document.body.appendChild(d);
  const C={blink:'#FF5A9A',g7bl:'#FF5A9A',tail:'#FF9A2A',pbwag:'#FF9A2A',g7tl:'#FF9A2A',nod:'#3A8AF0',g7hd:'#3A8AF0',pwing:'#2AB86A',pbflap:'#2AB86A',pbflap2:'#2AB86A',g7wl:'#2AB86A',g7wr:'#2AB86A',g7wg:'#2AB86A',rd4sw:'#FF9A2A'};
  const N={blink:'眨眼',g7bl:'眨眼',tail:'尾巴',pbwag:'尾巴',g7tl:'尾巴',nod:'頭歪',g7hd:'頭歪',pwing:'翅膀',pbflap:'翅膀',pbflap2:'翅膀',g7wl:'鰭／翅膀',g7wr:'鰭／翅膀',g7wg:'翅膀／鰭',rd4sw:'尾巴／手'};
  d.querySelectorAll('.pc').forEach(pc=>{const sv=pc.querySelector('svg');sv.classList.remove('g7on');const pr=pc.getBoundingClientRect();const names=new Set();
   Object.keys(C).forEach(c=>sv.querySelectorAll('.'+c).forEach(el=>{const r=el.getBoundingClientRect();if(!r.width)return;names.add(N[c]);const o=document.createElement('div');o.style.cssText='position:absolute;pointer-events:none;border:2.5px dashed '+C[c]+';border-radius:6px;left:'+(r.left-pr.left-2)+'px;top:'+(r.top-pr.top-2)+'px;width:'+(r.width+4)+'px;height:'+(r.height+4)+'px';pc.appendChild(o)}));
   pc.querySelector('.pt').textContent=[...names].join('、')})})()`));
 await page.waitForTimeout(400);await (await page.$('#pg')).screenshot({path:'sheet_petparts.png'});
 // 動起來的樣子：同一隻連拍 4 張（小柴犬、企鵝、小海豚、雲朵）
 await page.evaluate(()=>{document.getElementById('pg').remove();__ev(`(()=>{const d=document.createElement('div');d.id='pa';d.style.cssText='position:absolute;left:0;top:0;width:900px;background:#fff;z-index:99999;display:flex;flex-wrap:wrap';
  d.innerHTML=['pupshiba','penguin','dolphin','cloudy','kitty','sloth36'].map(k=>petSVG(k,'','style="width:150px;height:140px;--g7a:0s;--g7b:0s;--g7c:0s;--g7d:0s"')).join('');document.body.appendChild(d);d.querySelectorAll('svg').forEach(s=>{s.classList.add('g7on');s.style.setProperty('--g7a','-3.8s');s.style.setProperty('--g7b','-3.6s');s.style.setProperty('--g7c','-4.6s');s.style.setProperty('--g7d','-4.4s')})})()`)});
 for(let i=0;i<4;i++){await page.waitForTimeout(i?320:60);await (await page.$('#pa')).screenshot({path:`anim_${i}.png`})}
 const n=await page.evaluate(()=>document.querySelectorAll('#pa svg.g7on').length);console.log('on',n);
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)));await b.close()})();
