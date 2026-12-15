/* 答案卡 🐼：登記進 ICONART（照 m9zu 的做法：getter，每次讀都是新的漸層 id；已經有人登記就不蓋掉；之後別人再指定，用別人的） */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof ICONART==='undefined'||typeof window.__panda25!=='function')return;
const k='🐼';const own=Object.getOwnPropertyDescriptor(ICONART,k);
if(own){window.__art25reg={panda:'kept'};return}
let ov=null;Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return ov!=null?ov:window.__panda25()}catch(e){return ov||''}},set(v){ov=v}});
window.__art25reg={panda:'added'};
}catch(e){console.log('n25c_art panda',e)}}).toString()+')()')})();
