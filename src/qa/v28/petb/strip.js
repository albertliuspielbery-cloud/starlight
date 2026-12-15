// 連拍樣張：node strip.js out.png kind1 kind2 ...
const L=require('../../s7/lib.js');
const SZ=+process.env.SZ||96;
const out=process.argv[2],kinds=process.argv.slice(3);
(async()=>{const b=await L.chromium.launch();const errs=[];const {page}=await L.open(b,{ver:'app',owned:['full'],errs});
const r=await page.evaluate(([kinds,SZ])=>__ev(`(()=>{try{S.lite=false}catch(e){};document.body.classList.remove('lite');const K=${JSON.stringify(kinds)};const SZ=${SZ};
 const F=[['stand','站好'],['walk0','走1'],['walk1','走2'],['walk2','走3'],['walk3','走4'],['turn1','轉1 頭先轉'],['turn2','轉2 身體跟上'],['turn3','轉3 中間'],['turn4','轉4'],['turn5','轉5'],['stand','新方向']];
 const nm={piggy:'小豬豬',fawn:'小鹿',teddy:'泰迪熊',pupshiba:'小柴犬',leopardcat:'小石虎',frogprince:'青蛙王子',dino:'小恐龍',dragon:'小飛龍',bluebird:'青鳥',pigeon:'郵差鴿',cloudy:'雲朵',stardrake:'星星龍',squirrel31:'小松鼠',sloth36:'小樹懶',redpanda44:'小貓熊',spotdog46:'斑點狗',camel9:'小駱駝',puppy:'小狗',kitty:'小貓',unicorn:'獨角獸',fox:'狐狸',moonrabbit:'月兔',owlet:'貓頭鷹',penguin:'企鵝',swan:'天鵝',dolphin:'海豚'};
 const d=document.createElement('div');d.id='p8sheet';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#FFF8EC;padding:10px;overflow:auto;font-size:15px;color:#3A2A5C';
 let h='<style>.p8cell svg{width:100%;height:100%}</style><div style="font-size:20px;margin:4px 0 8px">2.8 寵物走路／轉身 連拍（2026-12-05 星光工作室 Starlight Studio）</div>';
 K.forEach(k=>{const D=PET28.DEF[k];const d0=(D&&D.face)||'R',d1=d0==='R'?'L':'R';h+='<div style="display:flex;align-items:flex-end;gap:4px;margin-bottom:6px"><div style="width:70px">'+(nm[k]||k)+'</div>';
  F.forEach(([f,t],i)=>{const dir=i===F.length-1?d1:d0;h+='<div style="width:${SZ}px;text-align:center"><div style="width:${SZ}px;height:${SZ*.94}px;background:#fff;border-radius:10px;position:relative" class="p8cell">'+PET28.demo(k,dir,f)+'</div><div style="font-size:12px">'+t+'</div></div>'});h+='</div>'});
 d.innerHTML=h;d.querySelectorAll('svg.p8demo').forEach(v=>v.classList.remove('g7pm'));document.body.appendChild(d);return K.map(k=>k+':'+JSON.stringify(PET28.check(k).miss)).join(' | ')})()`),[kinds,SZ]);
console.log(r);const VW=Math.max(1180,Math.ceil(90+11*(SZ+4)+30));await page.setViewportSize({width:VW,height:900});await page.waitForTimeout(600);
await page.screenshot({path:out,clip:{x:0,y:0,width:VW,height:Math.min(900,60+kinds.length*((+process.env.SZ||96)*0.94+28))}});
console.log(errs.slice(0,5).join('\n'));await b.close()})();
