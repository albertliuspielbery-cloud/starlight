const L=require('./lib29');
(async()=>{const b=await L.chromium.launch();const {page:p}=await L.open(b,{});
 console.log('scr',await L.ev(p,'S.screen+" lite="+S.lite+" "+document.body.className'));
 await L.ev(p,"go('park')");await p.waitForTimeout(2500);await L.clean(p);
 console.log(await p.evaluate(()=>[...document.querySelectorAll('#screen [data-k]')].map(e=>e.tagName+'.'+e.className.split(' ')[0]+':'+e.dataset.k).join(' ')));
 console.log(fe=p.errs);await L.shot(p,'park');await b.close()})();
