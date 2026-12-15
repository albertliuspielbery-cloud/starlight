(()=>{const out=[];const B=ART99.books;
 const pick=[['orangehelmet','cat49','《小橘的安全帽》'],['mypainting','peacock45','《我的畫掛在牆上》'],['mypainting','chameleon45','《我的畫掛在牆上》'],['homedetective','bearcop47','《家裡的小偵探》']];
 const pg=(id,i)=>{try{return `<svg viewBox="0 0 800 400" width="580" height="290">${B[id][i]()}</svg>`}catch(e){return 'ERR '+e}};
 let h='<h1>2.7 故事屋：方塊身體朋友 → 圓潤全身（左：原本　右：2.7）星光工作室 2026-12-04</h1><div class="g">';
 pick.forEach(([id,k,name])=>{const L=B[id]||[];const i=L.findIndex(f=>{try{window.__st27off=1;return String(f()).includes('data-an="'+k+'"')}catch(e){return false}finally{window.__st27off=0}});if(i<0)return;
  window.__st27off=1;const a=pg(id,i);window.__st27off=0;const b=pg(id,i);
  h+=`<div class="c"><b>${name} 第 ${i+1} 頁（${k}）原本</b>${a}</div><div class="c"><b>2.7</b>${b}</div>`});
 h+='</div><h1>四位朋友（stand／wave；有 VIS27 的 G25BODY 時遊戲會優先用那張）</h1><div class="g">';
 ['cat49','peacock45','chameleon45','bearcop47'].forEach(k=>{h+=`<div class="c"><b>${k}</b><div style="display:flex">${['stand','wave'].map(p=>`<div style="width:200px;height:200px">${ROUND27.mine(k,p).replace('<svg ','<svg width="200" height="200" ')}</div>`).join('')}</div></div>`});
 h+='</div>';return h})()
