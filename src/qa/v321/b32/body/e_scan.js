/* ---------- 3b. 全遊戲：還是「一顆頭」的動物換成全身 ---------- */
// 貓頭鷹（沒穿醫生袍的）：圖鑑、題目選項用
const OWL33=tea=>k33(({lg,rg})=>{const b=rg('#C9B4F6','#9D82E0','#7458BC'),w=lg('#8A6CD4','#6448AC'),t=rg('#FFFFFF','#F2EAFF','#D8C8F6');
 return e(50,95,24,3.4,'#2A1E50',' opacity=".17"')+l('M41 86L37 94M41 86V95M41 86L45 94M59 86L55 94M59 86V95M59 86L63 94','#F5A93A',3)
  +p('M24 48Q10 62 19 84Q30 80 33 66ZM76 48Q90 62 81 84Q70 80 67 66Z',w)+p('M27 20Q28 6 24 3Q38 5 44 14H56Q62 5 76 3Q72 6 73 20Q82 34 79 60Q76 90 50 90Q24 90 21 60Q18 34 27 20Z',b)
  +e(50,70,19,18,t)+l('M40 64q3 4 6 0M50 64q3 4 6 0M45 71q3 4 6 0M55 71q3 4 5 0M41 78q3 4 6 0M51 78q3 4 6 0','#B49CE8',1.7,' opacity=".85"')
  +c(37,38,13.4,t)+c(63,38,13.4,t)+eye(38.4,38.4,5.4)+eye(61.6,38.4,5.4)+p('M50 43L45.6 48Q50 56 54.4 48Z','#FFB43A')+blush(27,51,4)+blush(73,51,4)+l('M30 18Q34 12 42 13','#FFFFFF',3,' opacity=".5"')
  // 貓頭鷹老師：圓眼鏡、學士帽、蝴蝶結
  +(tea?`<circle cx="37" cy="38" r="13.6" fill="none" stroke="#F2B43A" stroke-width="2.6"/><circle cx="63" cy="38" r="13.6" fill="none" stroke="#F2B43A" stroke-width="2.6"/>`+p('M37 13Q50 18 63 13V20Q50 25 37 20Z','#3E4A98')+p('M50 2L77 10L50 18L23 10Z',lg('#6A78D8','#4A58B4'))+l('M50 10L72 12V22','#FFD24D',1.8)+c(72,23.6,2.6,'#FFD24D')+p('M50 60L40 55V65ZM50 60L60 55V65Z','#FF7FA8')+c(50,60,2.6,'#E8588A'):'')});
// 這些圖原本只畫一顆頭（其他的本來就是整隻）
const HEAD33=new Set('bunny bear frog kitten squirrel owl deer hedgehog dog pig duck mouse elephant giraffe lion dogshiba pupshiba dogcorgi pupcorgi dogpoodle puppoodle dogdach pupdach doghusky puphusky dogfu pupfu blackbear leopardcat cow polarbear dolphin'.split(' '));
const NOSW='.pz9map,.wrcv,canvas,[data-keephead]';
function swap33(){try{const L=document.querySelectorAll('svg[data-an]');const T=[];
 L.forEach(s=>{if(s.dataset.fb||s.dataset.h33)return;const k=s.getAttribute('data-an');if(!HEAD33.has(k))return;const pa=s.parentElement;if(!pa||pa.closest('svg')||s.closest(NOSW))return;T.push([s,k])});
 if(!T.length)return;const Z=T.map(([s])=>{const r=s.getBoundingClientRect();return r.width});
 T.forEach(([s,k],i)=>{if(Z[i]===0)return;if(Z[i]<34){return}s.dataset.h33='1';const h=k==='owl'?OWL33(!!s.closest('.eact')):body33(k,'stand');const m=String(h).match(/^<svg[^>]*?viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);if(!m)return;s.setAttribute('viewBox',m[1]);s.innerHTML=m[2];s.style.overflow='visible';s.dataset.fb=k;s.classList.add('b33full')})}catch(e){console.log('swap33',e)}}
{let q=0;const run=()=>{q=0;swap33()};const ask=()=>{if(!q)q=requestAnimationFrame(run)};new MutationObserver(M=>{for(const m of M)if(m.addedNodes.length){ask();break}}).observe(document.body,{childList:true,subtree:true})}
