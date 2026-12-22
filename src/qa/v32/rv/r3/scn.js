const H=require('./h.js');// 闖關畫面：node scn.js ipad:3,8,13 phone:3,8 land:…
(async()=>{const args=process.argv.slice(2);const o=await H.start(args[0].split(':')[0]);const {ev,W}=o;
for(const a of args){const [vp,cs]=a.split(':');await o.setVP(vp);for(const c0 of cs.split(',')){const [c,lv]=c0.split('.').map(Number);
 for(let t=0;t<3;t++){await o.clr();await ev(`hush();clearEnd&&clearEnd();setCh(${c-1});S.level=${lv||0};S.prog=2;S.q=0;S.qs=['quiz:'];go('stage')`);await W(1300);if(await ev('S.screen')==='stage')break}
 await ev(`(()=>{const b=document.querySelector('.stage .overlay .btn');if(b)b.click()})()`);await W(1600);await o.shot('sc'+String(c).padStart(2,'0')+(lv?'L'+lv:''));if(vp!=='ipad'||c>65)await o.audit('sc'+c)}}
await o.done()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
