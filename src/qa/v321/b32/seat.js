const L=require('/home/claude/w/s7_b31/qa/s7/lib.js');const fs=require('fs');
(async()=>{const b=await L.chromium.launch();const p=await b.newPage({viewport:{width:1280,height:660}});
const src=fs.readFileSync('/home/claude/w/s7_b31/qa/v321/b32/body/a_sea.js','utf8');
await p.setContent('<body style="margin:0;background:linear-gradient(#CFEFFF,#8FD0F0)"></body>');
await p.evaluate(s=>{const h=eval('(function(){'+s+';return Object.keys(SEA).filter(k=>k!=="salmon").map(k=>SEA[k]()).concat(Object.keys(EX).map(k=>EX[k]()))})()');document.body.innerHTML=h.map(x=>'<div style="display:inline-block;width:250px;height:250px;margin:2px">'+x+'</div><div style="display:inline-block;width:56px;height:56px">'+x+'</div>').join('')},src);
await p.screenshot({path:'/tmp/sea.png',fullPage:true});await b.close()})()
