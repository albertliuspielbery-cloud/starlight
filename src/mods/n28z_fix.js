// 2.8 小修（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
// 房間白天點寵物「抱抱」時，base 會把整隻寵物 scale(.82)，違反「寵物整隻不放大縮小」；改成不縮放（位置照舊）。
(function(){try{const st=document.createElement('style');st.textContent='.rscene2 .rpet.r99petin{transform:none!important}';document.head.appendChild(st)}catch(e){console.log('n28z_fix',e)}})();
