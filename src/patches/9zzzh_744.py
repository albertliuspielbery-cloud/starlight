# 2026-12-30 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# 7.4.4：首頁、房間的主角一律穿孩子自己選的衣服（以前晚上 7 點半後會自動換睡衣，看起來像「換了衣服首頁不會跟著換」）。
# 自動換睡衣改成家長專區的開關，預設關；以前特地按過「開」的照舊。打哈欠、伸懶腰不變。
rep("""function mode(){if(isOff())return 'day';""","""const pjOn=()=>{try{return V2.h19pj!=null?!!V2.h19pj:V2.h19off===false}catch(e){return false}};
function mode(){if(isOff())return 'day';""",1)
rep("""function wantNight(look,a,vb){try{if(look!==S.look||mode()!=='night')return false;""","""function wantNight(look,a,vb){try{if(!pjOn()||look!==S.look||mode()!=='night')return false;""",1)
rep("""d.id='h19opt';d.dataset.s8own='1';d.dataset.s8='av';const off=isOff();""","""d.id='h19opt';d.dataset.s8own='1';d.dataset.s8='av';const off=!pjOn();""",1)
rep("""<span class="lab">主角跟著時間換睡衣</span>""","""<span class="lab">晚上自動換睡衣</span>""",1)
rep("""<p class="small">開：晚上 7 點半到早上 6 點，首頁和房間的主角穿睡衣、偶爾打哈欠；早上 6～9 點偶爾伸懶腰。換裝間和關卡照孩子自己選的衣服。</p>""","""<p class="small">關：首頁和房間的主角都穿孩子自己選的衣服。開：晚上 7 點半到早上 6 點，首頁和房間的主角會換成睡衣。</p>""",1)
rep("""b.onclick=()=>{V2.h19off=b.dataset.h19o==='0';""","""b.onclick=()=>{V2.h19pj=b.dataset.h19o==='1'?1:0;V2.h19off=false;""",1)
