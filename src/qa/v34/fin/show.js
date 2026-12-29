// 給家長看的圖：審查後改好的畫面
const R=require('./r2');(async()=>{const b=await R.launch();const L=['w','v','n','y','r','p','b','g','o','y','gold','n'];const wl=L.map((c,i)=>[c,'12/'+(16+i)]);const W={l:wl,n:14,c:{y:3,g:2,p:1,b:1,o:2,v:1,r:2,w:1,n:1,gold:1},q:[],d:'',k:0};
{const p=await R.open(b,'a',{hero:'princess',scale:1.6,save:{name:'小星星',wallet:3456},v2:{festAutoOff:1,wish36:W,mz36:{lv:8,d:Array(7).fill(1)}}});
 await R.go(p,'home29');await R.w(p,1600);await R.clr(p);await R.w(p,300);await p.screenshot({path:'/tmp/cz/sh_home.png'});
 await p.evaluate(()=>{const e=document.querySelector('.h29hit[data-k="cab"]');e.dispatchEvent(new MouseEvent('click',{bubbles:true}))});await R.w(p,3600);await p.evaluate(()=>{const t=document.querySelector('.h29tab[data-g="wish36"]');if(t)t.click()});await R.w(p,500);await p.screenshot({path:'/tmp/cz/sh_cab.png'});
 await R.go(p,'maze33');await R.w(p,1300);await R.clr(p);await p.evaluate(()=>{const e=document.querySelector('.mzk.adv36');e&&e.click()});await R.w(p,2200);await p.screenshot({path:'/tmp/cz/sh_maze.png'});await p.context().close()}
{const p=await R.open(b,'c',{hero:'princess',scale:2.4,save:{name:'小星星',wallet:3456},v2:{festAutoOff:1,wish36:W}});
 await R.go(p,'title');await R.w(p,900);await R.ev(p,`(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());WISH36.openParent()})()`);await R.w(p,800);await p.screenshot({path:'/tmp/cz/sh_wish.png'});await R.clr(p);
 await R.ev(p,`(()=>{const r=homeHub();const h=[...document.querySelectorAll('.hrow[data-k="rate36"]')].pop();if(h)h.click()})()`);await R.w(p,800);await p.screenshot({path:'/tmp/cz/sh_rate.png'});await p.context().close()}
await b.close()})();
