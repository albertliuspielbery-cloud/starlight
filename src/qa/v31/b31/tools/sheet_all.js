// 樣張總表：node tools/sheet_all.js qa/v31/b31/sheet.png（先跑 tools/hero_svg.js 拿公主王子的圖）
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b31',T='/home/claude/w/s7_b31/qa/v31/b31/tmp/';
global.window={};eval(fs.readFileSync(H+'/mods/n31e_art.js','utf8'));const A=window.ART31,PT=window.PET61;
const out=process.argv[2]||H+'/qa/v31/b31/sheet.png';
const inner=s=>{const m=s.match(/^<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);return m?{vb:m[1],c:m[2]}:null};
const F='font-family="Noto Sans CJK TC"';let o='',y=20;const W=1840;
const head=(t,sub)=>{o+=`<rect x="20" y="${y}" width="${W-40}" height="40" rx="10" fill="#8C7CE6"/><text x="36" y="${y+28}" ${F} font-size="22" font-weight="bold" fill="#FFFFFF">${t}</text>`+(sub?`<text x="${W-36}" y="${y+27}" ${F} font-size="15" fill="#F0ECFF" text-anchor="end">${sub}</text>`:'');y+=52};
const cell=(x,yy,w,h,svg,lab,bg='#F4F0FA')=>{const p=inner(svg);if(!p){console.log('miss',lab);return}o+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="10" fill="${bg}"/><svg x="${x+4}" y="${yy+4}" width="${w-8}" height="${h-8}" viewBox="${p.vb}" preserveAspectRatio="xMidYMid meet">${p.c}</svg>`+(lab?`<text x="${x+w/2}" y="${yy+h+20}" ${F} font-size="16" text-anchor="middle" fill="#3A2A5A">${lab}</text>`:'')};
o+=`<text x="20" y="${y+30}" ${F} font-size="30" font-weight="bold" fill="#3A2A5A">星光小冒險 3.1 第十一季「星光小學堂」美術樣張總表</text><text x="20" y="${y+58}" ${F} font-size="16" fill="#6A5A8A">2026-12-15　星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製）</text>`;y+=78;
// 1 寵物
head('① 寵物：小蜜蜂嗡嗡（會飛）、小倉鼠豆豆','部位會動：翅膀、觸角、眨眼／鬍鬚、鼻子、捧種子啃；整隻不放大縮小');
const pets=[['bee31','normal','嗡嗡 飛在空中'],['bee31','land','停在花上'],['bee31','eat','吃蜂蜜'],['bee31','play','玩球'],['bee31','sleep','在花上睡覺'],['hamster31','normal','豆豆 捧種子'],['hamster31','eat','吃飯'],['hamster31','play','玩'],['hamster31','sleep','睡覺']];
pets.forEach(([k,a,l],i)=>cell(20+i*200,y,190,190,a==='normal'?PT[k]():PT.pose(k,a),l,'#FFF8EC'));y+=226;
// 2 角色
head('② 五位角色（圓潤全身；頭、手、尾巴、眨眼會動）','站好・揮手・開心（博博老師另有拿圖卡）');
const fr=[['owl_teacher',['stand','wave','happy','card']],['alpaca61',['stand','wave','happy']],['raccoon62',['stand','wave','happy']],['zebra63',['stand','wave','happy']],['fox64',['stand','wave','happy']]];
let x=20;fr.forEach(([k,ps])=>{ps.forEach((p,j)=>cell(x+j*108,y,104,120,A.friend(k,p),''));o+=`<text x="${x+ps.length*54}" y="${y+142}" ${F} font-size="17" text-anchor="middle" fill="#3A2A5A">${A.FRIEND_NAME[k]}（${k}）</text>`;x+=ps.length*108+18});y+=168;
// 3 主角衣服＋小物件
head('③ 公主、王子：小學運動服＋黃色通學帽　／　小物件','衣服 gym31／b_gym31、帽子 cap31（第 61、63 章獎品）');
['g0','g1','b0','b1'].forEach((k,i)=>{const s=fs.readFileSync(T+'hero_'+k+'.svg','utf8');cell(20+i*170,y,160,226,s,['公主 運動服','公主＋通學帽','王子 運動服','王子＋通學帽'][i],'#EAF6FF')});
[['cap31','黃色通學帽'],['gym31','運動服'],['bag','書包'],['pencilcase','鉛筆盒'],['beanbag','沙包'],['timetable','課表（圖示）'],['sticker','名字貼紙'],['honey','蜂蜜罐']].forEach(([k,l],i)=>cell(720+(i%4)*276,y+(i>3?120:0),120,96,A.item(k),'',' #FFF8EC'.trim())||(o+=`<text x="${720+(i%4)*276+190}" y="${y+(i>3?120:0)+54}" ${F} font-size="16" text-anchor="middle" fill="#3A2A5A">${l}</text>`));y+=262;
// 4 場景
head('④ 第 61～65 章主場景（800×450；左右多畫給寬螢幕，直放會重排）','上中留題目卡、中間答案卡、右下留主角；會動：雲、鳥、蝴蝶、麻雀、落葉、小朋友走路、熱氣、吊扇、氣球、紙花');
const sc=['campus61','desk62','playground63','lunch64','hall65'];sc.forEach((k,i)=>{const cx=20+(i%3)*604,cy=y+Math.floor(i/3)*372;cell(cx,cy,596,340,A.scene(k,800,450),`第 ${61+i} 章　${A.SCENE_NAME[k]}（${k}）`,'#FFFFFF')});
// 直放（小）
const px=20+2*604,py=y+372;sc.forEach((k,i)=>cell(px+i*119,py,114,206,A.scene(k,390,700),''));o+=`<text x="${px+298}" y="${py+230}" ${F} font-size="16" text-anchor="middle" fill="#3A2A5A">直放（手機）重排</text>`;y+=372*2+10;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}"><rect width="100%" height="100%" fill="#FFFFFF"/>${o}</svg>`;
fs.writeFileSync('/tmp/a31all.svg',svg);cp.execSync(`rsvg-convert /tmp/a31all.svg -o "${out}"`);console.log(out,W,y);
