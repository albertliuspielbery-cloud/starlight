// 2.7 整合（2026-12-04 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
// 小客人 G25BODY 的橘貓小橘、孔雀館長羽羽、黑熊警察，改用 STORY27 畫的圓潤全身（ROUND27.mine），
// 讓故事屋、關卡、小客人、明信片都是同一個樣子（VIS27 版是遊戲原圖改手，黑熊警察還是方塊身體）。
(function(G){try{const B=G.G25BODY;if(!B)return;
 ['cat49','peacock45','bearcop47'].forEach(k=>{const old=B[k];
  B[k]=function(pose){try{const R=G.ROUND27;const s=R&&R.mine?R.mine(k,pose==='wave'?'wave':'stand'):'';if(s&&/<svg/.test(s))return s.replace('class="r27','class="g25body r27')}catch(e){}return old?old(pose):''}});
}catch(e){console.log('n27y_unify',e)}})(window);
