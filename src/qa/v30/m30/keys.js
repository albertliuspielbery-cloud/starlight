const L=require('./lib');(async()=>{const b=await L.chromium.launch();const p=await L.open(b,{dev:'iphone',scale:1});
console.log('screen',await L.ev(p,'S.screen'),'keys',await L.ev(p,'Object.keys(SCREENS).join(",")'));await b.close()})();
