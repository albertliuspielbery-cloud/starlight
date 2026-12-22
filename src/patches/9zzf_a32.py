# 3.2 A32（第十二季、小牙醫、第十二季商店）—— 2026-12-22 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  收藏櫃（n29e）加一格「牙醫貼紙」（KEEP29 的 dent32，A32 的小牙醫刷刷牙放進來），圖示是一顆笑笑的小牙齒。
#  做法同 9zb_b30／9zzd_b31：在 window.__ev 包一層，只在看到收藏櫃那段程式時換字；找不到就不動，照原本跑（不改 n29e_home.js 本身）。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzf_a32 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};
 window.__ev=function(code){try{if(typeof code==='string'&&!done.kp&&code.indexOf("{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},")>=0&&code.indexOf(' stamp:`<rect x="-20" y="-22"')>=0){done.kp=1;
   code=code.replace("{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},","{id:'stamp',n:'郵票',cats:['stamp'],c:'#8BD88A'},\n {id:'dent32',n:'牙醫貼紙',cats:['dent32'],c:'#5FCFB8'},")
    .replace(' stamp:`<rect x="-20" y="-22"',' dent32:`<path d="M-14 -10 Q-14 -20 -6 -20 Q-2 -20 0 -17 Q2 -20 6 -20 Q14 -20 14 -10 Q14 -1 11 7 Q9 19 5 19 Q2 19 1.5 11 Q1 7 0 7 Q-1 7 -1.5 11 Q-2 19 -5 19 Q-9 19 -11 7 Q-14 -1 -14 -10Z" fill="#FFFFFF"/><circle cx="-5" cy="-8" r="2" fill="#2F7A6A"/><circle cx="5" cy="-8" r="2" fill="#2F7A6A"/><path d="M-4 -2 Q0 2 4 -2" stroke="#E8607A" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-9 -15 Q-6 -18 -2 -17" stroke="#DFF4EE" stroke-width="2" fill="none" stroke-linecap="round"/>`,\n stamp:`<rect x="-20" y="-22"');
 }}catch(e){try{console.log('a32 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
#  寶石雨太規律（features32 第十節）：老玩家可選的獎品少於 7 種時（例如只剩 5 種），「不跟最近 3 次重複」會讓同一種剛好隔 4 關出現一次。
#  改成：可選的獎品少於 7 種，只避開「上一次」那一種；7 種以上照舊避開最近 3 次。（模擬：qa/v32/a32/rwsim.js）
rep(" let c=Object.keys(RW_W).filter(t=>rwAvail(t)&&!S.rwHist.slice(-3).includes(t));",
    " const av0=Object.keys(RW_W).filter(rwAvail);const back=av0.length<7?1:3;\n let c=av0.filter(t=>!S.rwHist.slice(-back).includes(t));")
#  王子舞會「換你編舞」（features32 第八節）：答完第 3 題，先停下音樂，交給 mods/n32b1_dance.js 的 window.__DN32.run()，跳完再接著答題。沒有 __DN32 就照原本跑。
rep("   if(!ok||!live())return;\n   streak=tries?0:streak+1;",
    "   if(!ok||!live())return;\n   if(r===2&&!dnDone&&window.__DN32&&typeof __DN32.run==='function'){running=false;try{await __DN32.run({pair,dq,live})}catch(e){console.log('dn32',e)}if(!live())return;running=true;tick()}\n   streak=tries?0:streak+1;")
#  舞會選單直接選「換你編舞」（n32b1 的按鈕設 __DN32.go=1）：先編舞、跳完再開始舞會的題目；這一場第 3 題後面就不再出現。
rep("  tick();move(0);const fullIntro=V2.danceIntro!==today();V2.danceIntro=today();",
    "  let dnDone=0;if(window.__DN32&&window.__DN32.go&&typeof __DN32.run==='function'){dnDone=1;__DN32.go=0;running=false;move(0);try{await __DN32.run({pair,dq,live})}catch(e){console.log('dn32',e)}if(!live())return;running=true}\n  tick();move(0);const fullIntro=V2.danceIntro!==today();V2.danceIntro=today();")
#  寶石雨（R4 第 20 條）：第一次玩照原本講完規則再倒數；之後只說「寶石雨！」，倒數快一點，3 秒內就開始掉，接的時間大約 10 秒。寶石總數不變（9zzc 的隨機 12～24 顆）。
rep("  const intro=say(['寶石雨！寶石從天上掉下來了，看你能接住幾顆！準備好了嗎？']);",
    "  const old32=!!V2.rain32;if(!old32){V2.rain32=1;save2()}const intro=old32?(say(['寶石雨！']),Promise.resolve()):say(['寶石雨！寶石從天上掉下來了，看你能接住幾顆！準備好了嗎？']);")
rep("Promise.race([intro,wait(9000)]).then(()=>wait(300))","Promise.race([intro,wait(9000)]).then(()=>wait(old32?100:300))")
rep("tone(990,0,.25,'triangle',.1);start()}},900)","tone(990,0,.25,'triangle',.1);start()}},old32?500:900)")
rep("},Math.round(7000/total));","},Math.round(10000/total));")
rep(",900)},7000+Math.round(7000/total))}",",900)},10000+Math.round(10000/total))}")
#  舞會結束卡的獎品「芭蕾舞鞋」：原本是把主角裁到只剩兩條腿，改成畫一雙舞鞋（n32b1 的 window.__shoe32）。其他獎品（芭蕾裙、王子的衣服、舞靴）都是整個人，不用改。
rep("${princess(S.look,'',window.HERO==='prince'&&prize.slot==='shoe'&&window.PK96?PK96.bootVB:VB[prize.slot])}",
    "${prize.id==='balletshoe'&&window.__shoe32?__shoe32():princess(S.look,'',window.HERO==='prince'&&prize.slot==='shoe'&&window.PK96?PK96.bootVB:VB[prize.slot])}")
