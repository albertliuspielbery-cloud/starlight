// 實驗：哪一類規則拿掉以後，重算會快多少（找出值得改的）
const L=require('../shots33/lib');
(async()=>{const b=await L.chromium.launch();const S=L.save55('princess',{progs:Array(75).fill(10),ch:74,chDone:75});
 const p=await L.open(b,{dev:'iphone',save:S,scale:1});await L.clean(p);await L.ev(p,"(()=>{hush();going=false;S.from='park';go('world')})()");await p.waitForTimeout(3500);
 await p.evaluate(()=>{window.bench=()=>{const r=document.querySelector('#screen');const h=r.innerHTML;const t=[];for(let i=0;i<9;i++){const d=document.createElement('div');d.id='screen';d.className=r.className;d.innerHTML=h;r.parentNode.appendChild(d);const a=performance.now();getComputedStyle(d.lastElementChild||d).color;t.push(performance.now()-a);d.remove()}t.sort((a,b)=>a-b);return +t[4].toFixed(1)};
  window.split=s=>{const o=[];let d=0,c='';for(const ch of s){if(ch==='('||ch==='[')d++;if(ch===')'||ch===']')d--;if(ch===','&&!d){o.push(c.trim());c='';continue}c+=ch}o.push(c.trim());return o};
  window.last=s=>{let d=0,i=s.length-1;for(;i>=0;i--){const ch=s[i];if(ch===')'||ch===']')d++;else if(ch==='('||ch==='[')d--;else if(!d&&/[\s>+~]/.test(ch))break}return s.slice(i+1)};
  window.base=s=>{let o='',d=0;for(const ch of s){if(ch==='(')d++;if(!d)o+=ch;if(ch===')')d--}return o.replace(/::?[\w-]+/g,'')};
  window.kind=q=>{const c=base(last(q));if(/#/.test(c))return 'id';if(/\./.test(c))return 'class';if(/\[/.test(c))return 'attr';if(/^[a-zA-Z]/.test(c))return 'tag';return 'uni'};
  window.drop=f=>{let n=0;const walk=(g)=>{for(let i=g.cssRules.length-1;i>=0;i--){const x=g.cssRules[i];if(x.selectorText){const L=split(x.selectorText);const K=L.filter(q=>!f(q));if(K.length<L.length){n+=L.length-K.length;if(K.length)try{x.selectorText=K.join(',')}catch(e){}else{g.deleteRule(i);continue}}}else if(x.cssRules&&x.type!==7)walk(x)}};for(const s of document.styleSheets)try{walk(s)}catch(e){}return n}});
 const R=async(n,f)=>console.log(n.padEnd(26),'拿掉',await p.evaluate(f),'→',await p.evaluate(()=>bench()),'ms');
 console.log('原本',await p.evaluate(()=>bench()),'ms');console.log(await p.evaluate(()=>{const K={};for(const s of document.styleSheets){const w=g=>{for(const x of g.cssRules){if(x.selectorText)split(x.selectorText).forEach(q=>{const k=kind(q);K[k]=(K[k]||0)+1});else if(x.cssRules&&x.type!==7)w(x)}};w(s)}return JSON.stringify(K)}));
 await R('萬用但不是 *',()=>drop(q=>kind(q)==='uni'&&!/\*(::\w+)?$/.test(q)));
 await R('X * 全部',()=>drop(q=>kind(q)==='uni'));
 await R(':has 的',()=>drop(q=>/:has\(/.test(q)));
 await R('attr',()=>drop(q=>kind(q)==='attr'));
 await R('tag',()=>drop(q=>kind(q)==='tag'));
 await R('全部',()=>drop(q=>1));
 await b.close()})()
