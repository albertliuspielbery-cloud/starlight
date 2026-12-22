# 3.2 B32（美術、寵物、故事）—— 2026-12-22 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
#  浴室（m9zr bath24）：浴缸前板畫完以後，多呼叫一次 window.__H32tubF(o,u,GEO,fm,T)（n32h_home.js：泡泡大浴缸）；
#        牆上的小鴨架、牙刷架、刷牙小沙漏呼叫 window.__H32wall(o,u,'tub'|'pet'|'sink')，畫在主角和水龍頭後面，不會蓋到人；沒有就什麼都不加。
#  農場（base fmMini）：種子鈕和名牌的小圖先問 window.__fmMini32(k)（n32h：第十二季紅蘿蔔種子 carrot32），沒有就照原本。
#  做法同 9zzd_b31：在 window.__ev 包一層，只在看到浴室那段程式時換字；找不到就不動，照原本跑。
def rep(old,new,n=1):
    global s
    assert s.count(old)==n,('patch9zzg_b32 找不到或次數不對',old[:70],s.count(old))
    s=s.replace(old,new)
HOOK = r"""window.__ev=x=>eval(x);
(function(){const _e=window.__ev;const done={};
 window.__ev=function(code){try{if(typeof code==='string'&&!done.tub&&code.indexOf('d+=tubFront(u,T);')>=0&&code.indexOf('function tubFront(u,o)')>=0){done.tub=1;
   code=code.replace('d+=tubFront(u,T);','d+=tubFront(u,T);if(window.__H32tubF){try{d+=window.__H32tubF(o,u,GEO,fm,T)||""}catch(e){console.log("h32tubF",e)}}');
   const W=(k)=>'if(window.__H32wall){try{d+=window.__H32wall(o,u,"'+k+'")||""}catch(e){console.log("h32wall",e)}}';
   [['d+=faucets(u,GEO.faucet);','tub',0],['const bx=250,by=280,bw=250;','pet',1],['if(o.tube)d+=o.tube;','sink',0]].forEach(([t,k,aft])=>{if(code.split(t).length===2)code=code.replace(t,aft?t+W(k):W(k)+t);else console.log('b32 wall 找不到',k)})}
 }catch(e){try{console.log('b32 hook',e)}catch(_){}}return _e(code)}})();"""
rep("window.__ev=x=>eval(x);", HOOK)
rep("const fmMini=k=>k==='sun'?fmSunHead(0,0,14,0):k==='tom'?fmTomato(-4,2,7)+fmTomato(6,4,6):fmBerry(0,-2,1.15);",
    "const fmMini=k=>(window.__fmMini32&&window.__fmMini32(k))||(k==='sun'?fmSunHead(0,0,14,0):k==='tom'?fmTomato(-4,2,7)+fmTomato(6,4,6):fmBerry(0,-2,1.15));")
