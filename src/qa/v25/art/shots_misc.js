// 故事圖、章節地圖、大地圖、遊樂園小遊戲、人物比例（2026-12-03 星光工作室）：node shots_misc.js S,M,W,P,C [c0 c1]
const L=require('../../s7/lib');const fs=require('fs');
const OUT=__dirname+'/work/';
const parts=(process.argv[2]||'S,M,W,P,C').split(',');const C0=+(process.argv[3]||1),C1=+(process.argv[4]||55);
(async()=>{const b=await L.chromium.launch();const errs=[];
 const sv=L.save40('princess',{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1});
 const {page}=await L.open(b,{ver:'app',owned:['full'],errs,save:sv,v2:{s3pw:1,gateTour:1,parkTour:1}});
 const ev=c=>page.evaluate(x=>__ev(x),c);
 await ev(`(()=>{S.rest=0;TM.since=0;TM.restUntil=0;V2.dayLimit=0})()`).catch(()=>{});
 const clean=()=>ev(`(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.pmode=null})()`).catch(()=>{});
 const P2=n=>String(n).padStart(2,'0');
 // 人物：公主 svg 0 0 120 172、寵物 0 0 120 110、小幫手 data-an
 const chars=()=>page.evaluate(()=>{const o={pr:[],pet:[],an:[]};const vis=e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth&&(!e.checkVisibility||e.checkVisibility({visibilityProperty:true}))};
  const R=e=>{const r=e.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]};
  document.querySelectorAll('#screen svg[viewBox="0 0 120 172"]').forEach(e=>vis(e)&&o.pr.push(R(e)));
  document.querySelectorAll('#screen svg[viewBox="0 0 120 110"]').forEach(e=>vis(e)&&o.pet.push(R(e)));
  document.querySelectorAll('#screen svg[data-an]').forEach(e=>vis(e)&&o.an.push([e.dataset.an].concat(R(e))));return o});
 const emo=()=>page.evaluate(()=>{const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});const out=[];const w=document.createTreeWalker(document.querySelector('#screen')||document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){const p=n.parentElement;if(!p||p.closest('svg'))continue;const r=p.getBoundingClientRect();if(r.width<2||r.bottom<0||r.top>innerHeight)continue;if(p.checkVisibility&&!p.checkVisibility({visibilityProperty:true}))continue;
   for(const {segment:g} of seg.segment(n.nodeValue))if(/\p{Extended_Pictographic}/u.test(g)&&(/\p{Emoji_Presentation}/u.test(g)||/️|‍/.test(g)))out.push(g)}return out});
 const res={story:[],seg:[],map:[],world:null,park:[],other:[]};
 const save=()=>fs.writeFileSync(OUT+`misc_${parts.join('')}_${C0}_${C1}.json`,JSON.stringify(res));
 if(parts.includes('S'))for(let c=C0-1;c<C1;c++){
  await clean();await ev(`(()=>{setCh(${c});go('story')})()`);await page.waitForTimeout(1800);
  res.story.push({c:c+1,scr:await ev('S.screen'),ch:await chars()});await page.screenshot({path:OUT+`story_${P2(c+1)}.png`});
  await clean();await ev(`(()=>{setCh(${c});go('story19',{mode:'seg',c:${c},k:0})})()`);await page.waitForTimeout(1800);
  res.seg.push({c:c+1,scr:await ev('S.screen'),ch:await chars()});await page.screenshot({path:OUT+`seg_${P2(c+1)}.png`});save()}
 if(parts.includes('M'))for(let c=C0-1;c<C1;c++){
  await clean();await ev(`(()=>{setCh(${c});S.prog=10;go('map')})()`);await page.waitForTimeout(1600);await clean();
  await page.evaluate(()=>{document.querySelectorAll('#screen [class*="gift"],#screen [class*="g22"]').forEach(e=>{if(e.getBoundingClientRect().width>300&&/有新東西/.test(e.textContent))e.remove()})});
  await page.waitForTimeout(300);
  const m=await page.evaluate(()=>{const sc=document.querySelector('#screen');const svs=[...sc.querySelectorAll('svg')].filter(s=>!s.parentElement.closest('svg')).sort((a,b)=>b.getBoundingClientRect().width*b.getBoundingClientRect().height-a.getBoundingClientRect().width*a.getBoundingClientRect().height);const big=svs[0];
   return {nodes:big?big.querySelectorAll('*').length:0,veil:big?[...big.querySelectorAll('rect')].filter(r=>/^#F/i.test(r.getAttribute('fill')||'')&&+r.getAttribute('opacity')>=.1&&+r.getAttribute('width')>500).map(r=>r.getAttribute('opacity')):[]}});
  res.map.push(Object.assign({c:c+1,ch:await chars(),emo:await emo()},m));await page.screenshot({path:OUT+`map_${P2(c+1)}.png`});save()}
 if(parts.includes('W')){await clean();await ev(`go('world')`);await page.waitForTimeout(2200);
  const w=await page.evaluate(()=>{const seg=new Intl.Segmenter('zh',{granularity:'grapheme'});const isE=g=>/\p{Extended_Pictographic}/u.test(g)&&(/\p{Emoji_Presentation}/u.test(g)||/️|‍/.test(g));
   const bs=[...document.querySelectorAll('#screen .wbadge, #screen [class*="badge"]')];
   return bs.slice(0,120).map(e=>{const t=[...seg.segment(e.textContent||'')].map(x=>x.segment).filter(isE).join('');return {cls:e.className.baseVal!=null?e.className.baseVal:e.className,svg:e.querySelectorAll('svg').length,emo:t,txt:(e.closest('[data-c],[data-ch],.arc,.wnode')||e).textContent.trim().slice(0,12)}})});
  res.world=w;const H=await page.evaluate(()=>{const el=[...document.querySelectorAll('#screen *')].find(e=>e.scrollHeight>e.clientHeight+200&&/(auto|scroll)/.test(getComputedStyle(e).overflowY));return el?[el.scrollHeight,el.clientHeight]:[document.documentElement.scrollHeight,innerHeight]});
  res.worldH=H;const n=Math.ceil(H[0]/H[1]);
  for(let i=0;i<Math.min(n,12);i++){await page.evaluate(y=>{const el=[...document.querySelectorAll('#screen *')].find(e=>e.scrollHeight>e.clientHeight+200&&/(auto|scroll)/.test(getComputedStyle(e).overflowY));if(el)el.scrollTop=y;else scrollTo(0,y)},i*H[1]*.9);await page.waitForTimeout(500);await page.screenshot({path:OUT+`world_${P2(i)}.png`})}
  save()}
 if(parts.includes('P')){const games=['park','chef5','recyclesort','fossil26','rocket26','cashier','floatsink','farm','dance','idolstage','eact','piggy5','vine6','photo8','globe8','bike8','puzzle9','craft23','bath24','theater93','r99stage','postgame','storyhouse','pethouse','room','coloring','dex','album'];
  for(const g of games){try{await clean();await ev(`(()=>{S.from='park';go('${g}')})()`);await page.waitForTimeout(3000);
   const info=await page.evaluate(()=>{const sc=document.querySelector('#screen');const f=sc&&sc.firstElementChild;const cs=f?getComputedStyle(f):null;const bgon=!!sc.querySelector('.v22bgon');
    const svs=[...sc.querySelectorAll('svg')].filter(s=>!s.parentElement.closest('svg'));const big=svs.map(s=>{const r=s.getBoundingClientRect();return [r.width*r.height,s.querySelectorAll('*').length]}).sort((a,b)=>b[0]-a[0])[0];
    return {first:f?f.className:'',bgimg:cs?cs.backgroundImage.slice(0,60):'',bgon,bigArea:big?Math.round(big[0]/(innerWidth*innerHeight)*100):0,bigNodes:big?big[1]:0}});
   res.park.push(Object.assign({g,scr:await ev('S.screen'),ch:await chars(),emo:await emo()},info));await page.screenshot({path:OUT+`park_${g}.png`});save()}catch(e){console.log('P',g,String(e).slice(0,100))}}}
 if(parts.includes('C')){
  for(const c of [1,21,41,55]){await clean();await ev(`(()=>{setCh(${c-1});S.prog=10;go('chend')})()`);
   for(let i=0;i<30&&await ev('S.screen')!=='chend';i++){await page.evaluate(()=>{const s=[...document.querySelectorAll('button')].find(b=>/跳過/.test(b.textContent)&&b.offsetParent);if(s)s.click()});await page.waitForTimeout(400)}
   await page.waitForTimeout(2500);res.other.push({k:'chend'+c,ch:await chars()});await page.screenshot({path:OUT+`chend_${P2(c)}.png`})}
  for(const g of ['title','wardrobe','finale','chapters']){await clean();await ev(`go('${g}')`);await page.waitForTimeout(2500);res.other.push({k:g,ch:await chars(),emo:await emo()});await page.screenshot({path:OUT+`o_${g}.png`})}
  save()}
 console.log('errs',errs.filter(e=>!/promo.json/.test(e)).slice(0,10));
 await b.close()})();
