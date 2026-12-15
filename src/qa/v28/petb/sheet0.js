const {chromium}=require('playwright');const fs=require('fs');
const A=['unicorn','fox','moonrabbit','kitty','puppy','owlet','penguin','swan','dolphin'];
const P=JSON.parse(fs.readFileSync('pets.json')).filter(p=>!A.includes(p.id));
const grid=vb=>{const [x,y,w,h]=vb.split(/\s+/).map(Number);let s='';for(let i=Math.ceil(x/10)*10;i<=x+w;i+=10)s+=`<line x1="${i}" y1="${y}" x2="${i}" y2="${y+h}" stroke="${i%50?'#0002':'#f008'}" stroke-width=".3"/>`;for(let j=Math.ceil(y/10)*10;j<=y+h;j+=10)s+=`<line x1="${x}" y1="${j}" x2="${x+w}" y2="${j}" stroke="${j%50?'#0002':'#f008'}" stroke-width=".3"/>`;return s};
let h='<html><body style="margin:0;background:#fff;display:flex;flex-wrap:wrap;width:1180px;font:14px sans-serif">';
P.forEach(p=>{const vb=/viewBox="([^"]+)"/.exec(p.svg)[1];const s=p.svg.replace('</svg>',grid(vb)+'</svg>').replace('<svg ','<svg width="220" height="220" ');h+=`<div style="width:230px;text-align:center">${s}<br>${p.id} [${vb}]</div>`});
fs.writeFileSync('sheet0.html',h);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1180,height:820}});await pg.goto('file://'+__dirname+'/sheet0.html');await pg.screenshot({path:'sheet0.jpg',fullPage:true,type:'jpeg',quality:80});await b.close()})();
