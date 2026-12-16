// 3.1 第三輪樣張總表（phonics 圖卡、蜜蜂停花、我的家客廳／書房／二樓窗戶／後院、塗色圖集我的家／我的寵物、第 33 章媽媽、第 44 章保育員帽子）：node tools/sheet4.js out.png
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b31',SH=H+'/qa/v31/b31/shots/';
global.window={};eval(fs.readFileSync(H+'/mods/n31e_art.js','utf8'));const A=window.ART31,P61=window.PET61,LV=window.LIV31,AL=window.ALB31,MK=window.B31MK;
const out=process.argv[2]||H+'/qa/v31/b31/sheet4.png';
const inner=s=>{const m=String(s).match(/^\s*<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);return m?{vb:m[1],c:m[2]}:null};
const F='font-family="Noto Sans CJK TC"';let o='',y=20;const W=1840;
const head=(t,sub)=>{o+=`<rect x="20" y="${y}" width="${W-40}" height="40" rx="10" fill="#8C7CE6"/><text x="36" y="${y+28}" ${F} font-size="22" font-weight="bold" fill="#FFFFFF">${t}</text>`+(sub?`<text x="${W-36}" y="${y+27}" ${F} font-size="15" fill="#F0ECFF" text-anchor="end">${sub}</text>`:'');y+=52};
const cell=(x,yy,w,h,svg,lab,bg='#F4F0FA')=>{const p=inner(svg);if(!p){console.log('miss',lab);return}o+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="10" fill="${bg}"/><svg x="${x+4}" y="${yy+4}" width="${w-8}" height="${h-8}" viewBox="${p.vb}" preserveAspectRatio="xMidYMid meet">${p.c}</svg>`+(lab?`<text x="${x+w/2}" y="${yy+h+20}" ${F} font-size="15" text-anchor="middle" fill="#3A2A5A">${lab}</text>`:'')};
const img=(x,yy,w,h,f,lab)=>{const fp=f.startsWith('/')?f:SH+f;if(!fs.existsSync(fp)){console.log('no shot',f);return}const b=fs.readFileSync(fp).toString('base64');o+=`<image x="${x}" y="${yy}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" href="data:image/${/png$/.test(fp)?'png':'jpeg'};base64,${b}"/>`+(lab?`<text x="${x+w/2}" y="${yy+h+20}" ${F} font-size="15" text-anchor="middle" fill="#3A2A5A">${lab}</text>`:'')};
const put=(c,vb,x,yy,w,h,par='xMidYMid meet')=>`<svg x="${x}" y="${yy}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="${par}" overflow="visible">${c}</svg>`;
const gem=(x,yy,n)=>`<g transform="translate(${x} ${yy})"><rect x="-4" y="-2" width="${n>9?52:44}" height="22" rx="11" fill="#2E1B5E" stroke="#F7C948" stroke-width="2"/><path d="M8 2 L15 9 L8 17 L1 9Z" fill="#7EC6F0"/><text x="18" y="15" ${F} font-size="14" font-weight="bold" fill="#FFE9A8">×${n}</text></g>`;
const LF=LV.F,sil=(c,w=100,h=100)=>LV.sil(c,'',w,h);
// 客廳合成圖（座標同 mods/n31h_home.js，800×450）
function living(){let s=inner(A.scene('living31',800,450)).c;const pic=k=>inner(AL.thumb(AL.home[k])).c;
 [[24,50,90,72],[126,40,90,72],[228,50,90,72]].forEach(([x,y,w,h],i)=>{if(i<2)s+=put(LF.frame(i),'0 0 100 80',x,y,w,h)+put(pic(i?4:0),'0 0 200 200',x+w*.12,y+h*.15,w*.76,h*.7,'xMidYMid slice');else s+=put(sil(LF.frame(i),100,80),'0 0 100 80',x,y,w,h)+gem(x+w-40,y+h-10,1)});
 [['cert',1],['cert',2],['cert',3],['cert',4],['cert',5],['trophy',0]].forEach(([k,v],i)=>{s+=put(LF[k](v),'0 0 100 100',498+(i%3)*71,34+Math.floor(i/3)*58,64,54)});
 s+=put(LF.shelf6(),'0 0 100 98',505,158,190,92,'none');['drum','maracas','palette','bouquet','bells','star'].forEach((k,i)=>{const it=inner(A.item(k));if(it)s+=put(it.c,it.vb,516+(i%3)*60,164+Math.floor(i/2/1.5)*0+(i>2?46:0),48,38)});
 s+=put(sil(LF.tent()),'0 0 100 100',14,226,132,144)+gem(110,356,2)+put(LF.sofa(),'0 0 100 100',150,246,204,136)+put(sil(LF.toybox()),'0 0 100 100',446,298,92,78)+gem(506,366,2)+put(LF.piano(),'0 0 100 100',566,236,150,122);
 s+=`<g transform="translate(358 276) scale(.74 .766)"><rect x="4" y="6" width="92" height="10" rx="4" fill="#C8925A"/><rect x="12" y="16" width="8" height="44" fill="#A87444"/><rect x="80" y="16" width="8" height="44" fill="#A87444"/></g>`;
 s+=put(LF.vase(),'0 0 100 100',352,234,48,48)+put(LF.fruit(),'0 0 100 100',394,240,44,44);
 ['bells','drum'].forEach((k,i)=>{const it=inner(A.item(k));s+=put(it.c,it.vb,250+i*72,372+(i%2)*12,62,62)});s+=`<rect x="400" y="378" width="50" height="50" rx="12" fill="none" stroke="#B8A4F4" stroke-width="3" stroke-dasharray="7 6"/>`;
 s+=put(LF.studyDoor(),'0 0 100 200',718,96,80,196)+gem(756,282,12);
 return `<svg viewBox="0 0 800 450">${s}</svg>`}
function study(){let s=inner(A.scene('study31',800,450)).c;[['board',60,60,240,150],['bookcase',530,112,170,182],['desk',230,250,250,150],['globe',520,262,110,110]].forEach(([k,x,y,w,h])=>s+=put(LF[k](),'0 0 100 100',x,y,w,h));return `<svg viewBox="0 0 800 450">${s}</svg>`}
o+=`<text x="20" y="${y+30}" ${F} font-size="30" font-weight="bold" fill="#3A2A5A">星光小冒險 3.1 第三輪美術樣張總表（我的家、phonics 圖卡、塗色圖集、媽媽和保育員）</text><text x="20" y="${y+58}" ${F} font-size="16" fill="#6A5A8A">2026-12-15　星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製）</text>`;y+=78;
head('① phonics 圖卡 ART31.card(字)：A31 列的 17 個字（sit、mat 先畫）','100×100，人物都是圓潤全身；字不畫在圖上');
const WD=['sit','mat','sat','pat','tap','nap','pan','man','map','dad','sad','pin','pig','dig','tin','sip','tag'];
WD.forEach((w,i)=>cell(20+(i%9)*200,y+Math.floor(i/9)*230,190,190,A.card(w),w));y+=470;
head('② 我的家「客廳」（免費）：畫廊牆 3 框、獎狀牆、手作展示 6 格、玩具角 3 格、花瓶／水果盤、沙發等 4 樣家具；右邊的門是書房（12 顆大寶石）','沒換到的是淡紫剪影＋大寶石顆數');
cell(20,y,900,506,living(),'客廳（示意：畫框 2 個、沙發、鋼琴已換；帳篷、玩具箱、第 3 框還沒換）','#FFFFFF');cell(940,y,880,495,study(),'書房（12 顆大寶石換；地球儀會轉）','#FFFFFF');y+=548;
[['sofa','沙發 ×2'],['toybox','玩具箱 ×2'],['tent','小帳篷 ×2'],['piano','小鋼琴 ×2']].forEach(([k,l],i)=>{cell(20+i*230,y,104,104,`<svg viewBox="0 0 100 100">${LF[k]()}</svg>`,'');cell(130+i*230,y,104,104,`<svg viewBox="0 0 100 100">${sil(LF[k]())}</svg>`,'');o+=`<text x="${127+i*230}" y="${y+124}" ${F} font-size="15" text-anchor="middle" fill="#3A2A5A">${l}</text>`});
[0,1,2].forEach(i=>cell(940+i*120,y,110,90,`<svg viewBox="0 0 100 80">${LF.frame(i)}</svg>`,'畫框 ×1'));cell(1310,y,70,124,`<svg viewBox="0 0 100 200">${LF.studyDoor()}</svg>`,'');o+=`<text x="1345" y="${y+144}" ${F} font-size="15" text-anchor="middle" fill="#3A2A5A">書房門 ×12</text>`;
[1,2,6].forEach((v,i)=>cell(1400+i*110,y,100,100,`<svg viewBox="0 0 100 100">${LF.cert(v)}</svg>`,i<2?`獎狀 ${v*10} 章`:'星光小藝術家'));y+=160;
head('③ 我的家：鏡頭拉遠（iPad 看得到約 5 個地方；主角和寵物跟著鏡頭一起畫小一點，公主約門高八成五）、手作小工坊右邊多「客廳」門、後院遊戲區空地、iPhone 直放二樓窗戶','App 截圖');
img(20,y,560,389,'home_ipad_house.jpg','iPad 屋子裡（房間～客廳）');img(600,y,560,389,'home_ipad_yard.jpg','iPad 後院（右邊是遊戲區空地）');img(1180,y,180,389,'home_iphone.jpg','iPhone 直放（二樓窗戶）');img(1380,y,180,389,'living_iphone.jpg','iPhone 客廳（左右滑）');
y+=430;
head('④ 寵物小屋：蜜蜂停在花上（不飛的時候花慢慢出現、蜜蜂降落、翅膀收起來）＋塗色圖集「我的家」「我的寵物」各 6 張線稿','線稿 200×200，格式同 COL25／ALB31.fest');
cell(20,y,190,190,P61.land(''),'停在花上');img(230,y,280,195,'pethouse_perch.jpg','寵物小屋裡');
AL.home.forEach((P,i)=>cell(530+i*215,y,200,200,AL.thumb(P),P.n,'#FFFFFF'));y+=240;
AL.pet.forEach((P,i)=>cell(530+i*215,y,200,200,AL.thumb(P),P.n,'#FFFFFF'));y+=240;
head('⑤ 第 33 章故事小段的媽媽（大人比例、低馬尾、圍裙，圓潤全身）、第 44 章保育員阿森的帽子（帽沿加大蓋住耳朵）','媽媽：站、說話、揮手、端湯、開心＋頭像');
['stand','talk','wave','hold','happy'].forEach((p,i)=>cell(20+i*170,y,160,200,MK.mom(p),['站','說話','揮手','端湯','開心'][i]));cell(870,y,120,120,MK.momHead(),'頭像');
img(1010,y,400,278,'story_ch33_ipad.jpg','第 33 章故事頁');img(1420,y,400,278,'story_ch44_ipad.jpg','第 44 章故事頁（新帽子）');y+=320;
head('⑥ 答案卡補畫：還會退回手機 emoji 的，照出現次數畫 53 種＋女醫生、男醫生、兩種農夫借用已有的圖（從 App 的 ICONART 截圖）','64×64，畫風照 ICONART／W29');
img(20,y,1280,702,H+'/qa/v31/b31/tmp/icons31c.png','');y+=720;
head('⑦ 家長意見修正：頭和身體是同一隻（同一個漸層、肩膀手臂是毛色／膚色、背心從胸口開始）、不背對（斜側面）、人物有頭髮和大人比例、每隻都看得到眼睛','上一版／這一版');
img(20,y,1800,2109,H+'/qa/v31/b31/cmp_body.png','');y+=2130;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}"><rect width="100%" height="100%" fill="#FFFFFF"/>${o}</svg>`;
fs.writeFileSync('/tmp/b31s4.svg',svg);cp.execSync(`rsvg-convert /tmp/b31s4.svg -o "${out}"`);console.log(out,W,y);
