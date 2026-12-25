// 樣式比對的固定成本：把畫面內容重放一次，量重算時間（沒有節流）。
const L=require('../shots33/lib');const E=process.env;
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:'iphone',save:S,scale:1});
 for(const s of (E.SCR||'world,chef5,tower33').split(',')){await L.clean(p);await L.ev(p,`(()=>{hush();going=false;S.from='park';go('${s}')})()`);await p.waitForTimeout(3500);
 console.log(s,await p.evaluate(()=>{const r=document.querySelector('#screen');const h=r.innerHTML;const n=r.querySelectorAll('*').length;const t=[];for(let i=0;i<7;i++){const d=document.createElement('div');d.id='screen';d.className=r.className;d.style.cssText='position:absolute;inset:0';d.innerHTML=h;r.parentNode.appendChild(d);const a=performance.now();getComputedStyle(d.lastElementChild||d).color;d.offsetTop;t.push(performance.now()-a);d.remove()}t.sort((a,b)=>a-b);return n+' 個元素 重算 '+t[3].toFixed(1)+' ms'}))}
 await b.close()})()
