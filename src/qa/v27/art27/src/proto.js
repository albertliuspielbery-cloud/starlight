const D=require('./dayify.js'),fs=require('fs'),cp=require('child_process');
const dump=JSON.parse(fs.readFileSync(__dirname+'/../dump.json'));
const CFG=require('./cfg.js');
const chs=(process.argv[2]||'1,2,11,25').split(',');
for(const c of chs){const s=D(dump.bg[c],CFG[c]||{});
 fs.writeFileSync(`/tmp/d${c}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 640" width="540" height="320" preserveAspectRatio="xMidYMax slice">${s}</svg>`);
 cp.execSync(`rsvg-convert /tmp/d${c}.svg -o /tmp/d${c}.png`)}
cp.execSync(`python3 -c "
from PIL import Image
c='${chs.join(',')}'.split(',')
W=Image.new('RGB',(1080,320*((len(c)+1)//2)),'white')
for i,k in enumerate(c):W.paste(Image.open('/tmp/d%s.png'%k),((i%2)*540,(i//2)*320))
W.save('/tmp/dsheet.jpg')"`);
