const H=require('./h.js');
(async()=>{const o=await H.start('ipad');const {ev,W}=o;
for(const [vp,cs] of [['ipad',[66,67,68,69,70]],['land',[66,67]],['phone',[67,70]]]){await o.setVP(vp);for(const c of cs){await o.clr();await ev(`hush();__v25.cur();V2.g25.visit.cur.ch=${c};V2.g25.visit.cur.step=0;S.from='park';go('visit25')`);await W(2600);await o.clr();console.log(vp,c,await ev(`JSON.stringify(__v25.guestToday())`));await o.shot('v'+c);if(vp!=='ipad')await o.audit('v'+c)}}
await o.setVP('ipad');for(const c of [65,66,67,68,69]){await o.clr();try{await ev(`hush();S.ch=${c};S.chDone=70;show('story19',{mode:'st26',c:${c},n:1,i:1,ev:1})`)}catch(e){console.log('st',c,e.message.slice(0,120))}await W(1500);console.log('story',c,await ev(`S.screen`));}
await ev(`hush();S.ch=64;show('story19',{mode:'st32end',c:69})`);await W(1800);await o.shot('stend70');
await o.done()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
