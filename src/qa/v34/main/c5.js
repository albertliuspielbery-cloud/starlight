const L=require('/home/claude/w/s7/qa/v33/shots33/lib');(async()=>{const b=await L.chromium.launch();
for(const hero of ['princess','prince']){const p=await L.open(b,{dev:'iphone',hero,owned:['full'],save:L.save55(hero,{look:{dress:hero==='prince'?'b_basic':'basic',pet:'unicorn'},progs:Array(75).fill(10),ch:4,chDone:75}),scale:.5});await L.clean(p);
 console.log('==',hero,await L.ev(p,`(()=>{const P=__st19.capture(4);const PL=__st19.plan(4,P);const e=ST26.list('st33end',4,0,PL,P,{to:'park'});return '開場 '+P.map(x=>x.t.replace(/\\u2060/g,'')).join('｜')+'\\n段 '+PL.segs.map(s=>s.at+':'+s.pages.map(p=>p.t.replace(/\\u2060/g,'')).join('／')).join(' ｜ ')+'\\n結局 '+e.list.map(x=>x.t.replace(/\\u2060/g,'')).join('｜')+'\\n章尾 '+(CHAPTERS[4].endText||'')})()`));await p.close()}
await b.close()})()
