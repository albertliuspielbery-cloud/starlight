// 3.2 第一階段美術樣張總表：node tools/sheet32.js → qa/v32/b32/B32_sheet1.jpg
const fs=require('fs'),cp=require('child_process');const H='/home/claude/w/s7_b31',B=H+'/qa/v32/b32/',SH=B+'shots/';
global.window={};eval(fs.readFileSync(H+'/mods/n31e_art.js','utf8'));eval(fs.readFileSync(H+'/mods/n32e_art.js','utf8'));const A=window.ART32,PK=window.PET66;
const inner=s=>{const m=String(s).match(/^\s*<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);return m?{vb:m[1],c:m[2]}:null};
const F='font-family="Noto Sans CJK TC"';let o='',y=20;const W=1840;
const head=(t,sub)=>{o+=`<rect x="20" y="${y}" width="${W-40}" height="40" rx="10" fill="#8C7CE6"/><text x="36" y="${y+28}" ${F} font-size="22" font-weight="bold" fill="#FFFFFF">${t}</text>`+(sub?`<text x="${W-36}" y="${y+27}" ${F} font-size="15" fill="#F0ECFF" text-anchor="end">${sub}</text>`:'');y+=52};
const lab=(x,yy,t)=>{o+=`<text x="${x}" y="${yy}" ${F} font-size="16" text-anchor="middle" fill="#3A2A5A">${t}</text>`};
const cell=(x,yy,w,h,svg,t,bg='#F4F0FA')=>{const p=inner(svg);if(!p){console.log('miss',t);return}o+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="10" fill="${bg}"/><svg x="${x+4}" y="${yy+4}" width="${w-8}" height="${h-8}" viewBox="${p.vb}" preserveAspectRatio="xMidYMid meet">${p.c}</svg>`;if(t)lab(x+w/2,yy+h+21,t)};
const img=(x,yy,w,h,f,t)=>{const fp=f.startsWith('/')?f:SH+f;if(!fs.existsSync(fp)){console.log('no',f);return}o+=`<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="10" fill="#F4F0FA"/><image x="${x}" y="${yy}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,${fs.readFileSync(fp).toString('base64')}"/>`;if(t)lab(x+w/2,yy+h+21,t)};
o+=`<text x="20" y="${y+30}" ${F} font-size="30" font-weight="bold" fill="#3A2A5A">星光小冒險 3.2 第十二季「身體小博士」第一階段美術樣張總表</text><text x="20" y="${y+58}" ${F} font-size="16" fill="#6A5A8A">2026-12-22　星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製）</text>`;y+=80;
head('① 小無尾熊呼呼（第 70 章寵物）：圓潤全身、抱著尤加利小樹枝；部位自己動，整隻不放大縮小','前 6 格是 App 裡真的動畫停格截圖');
[['ko_1_normal','平常'],['ko_2_blink','眨眼'],['ko_3_ear','耳朵抖一抖'],['ko_4_yawn','打哈欠（瞇眼、張大嘴）'],['ko_5_sleep_in','睡覺：吸氣（肚子鼓起來）'],['ko_6_sleep_out','睡覺：吐氣']].forEach(([f,t],i)=>img(20+i*300,y,290,290,f+'.png',t));y+=330;
[['eat','吃葉子（開心）'],['play','玩球'],['bath','洗澎澎'],['brush','刷牙亮晶晶']].forEach(([k,t],i)=>cell(20+i*230,y,220,220,PK.pose('koala32',k),t));
o+=`<text x="960" y="${y+40}" ${F} font-size="17" fill="#3A2A5A">會動的部位：眼睛（眨眼）、兩隻耳朵（偶爾抖一抖）、嘴巴和眼睛（每 15 秒打一個哈欠）、</text><text x="960" y="${y+66}" ${F} font-size="17" fill="#3A2A5A">小樹枝和葉子（輕輕晃）、睡覺時肚子起伏和頭跟著呼吸、Z 往上飄。</text><text x="960" y="${y+92}" ${F} font-size="17" fill="#3A2A5A">流暢模式（lite）和「減少動態」時全部停住。</text>`;y+=262;
head('② 綿羊護理師咩咩阿姨（大人比例）：捲捲白羊毛、淺粉色護理師衣服和小帽子（帽子上是小愛心，不畫紅十字）、愛心名牌、身體小博士筆記和印章','');
[['stand','站著'],['wave','揮手'],['stamp','蓋章'],['happy','開心'],['talk','說話']].forEach(([p,t],i)=>cell(20+i*230,y,220,260,A.friend('sheep_nurse',p),t));
{const c=(k,p,x,yy,s)=>{const q=inner(A.friend(k,p));return `<svg x="${x}" y="${yy}" width="${100*s}" height="${100*s}" viewBox="0 0 100 100">${q.c}</svg>`};
 const g=c('sheep_nurse','stand',0,0,2.6)+c('elephant66','stand',190,86,1.75)+c('hippo68','wave',330,86,1.75);
 o+=`<rect x="1180" y="${y}" width="640" height="260" rx="10" fill="#FFF8F0"/><svg x="1200" y="${y+4}" width="600" height="252" viewBox="0 0 520 262">${g}</svg>`;lab(1500,y+281,'比一比：咩咩阿姨比小朋友高（大人：頭小、身體長；小朋友：頭大、腿短）')}
y+=304;
head('③ 喀啦先生：淺木頭色的關節小人偶，圓圓胖胖，每個關節是一顆圓球；有眼睛、笑臉、腮紅（不是骷髏，身上不畫骨頭）','');
[['stand','站著'],['bend','彎手肘、彎膝蓋'],['wave','揮手'],['sit','坐下'],['card','拿「骨頭圖卡」（圓圓軟軟像餅乾）']].forEach(([p,t],i)=>cell(20+i*300,y,280,280,A.friend('kala',p),t));y+=324;
head('④ 小客人（第 66～69 章；第 70 章是咩咩阿姨）','站著／揮手或開心');
[['elephant66','小象鼻鼻（花圈，用鼻子聞花）'],['giraffe67','小長頸鹿高高（運動頭帶、護腕）'],['hippo68','小河馬咕嚕（粉紫色、餐巾、小湯匙）'],['beaver69','小河狸牙牙（大門牙、扁尾巴、牙刷）']].forEach(([k,t],i)=>{const x=20+i*455;cell(x,y,215,215,A.friend(k,'stand'),'');cell(x+225,y,215,215,A.friend(k,i%2?'happy':'wave'),'');lab(x+220,y+236,t)});y+=276;
head('⑤ 第 66～70 章主場景（800×450，左右多畫給寬螢幕）：上中留題目卡、中間答案卡、右下主角；前中背景三層、窗光、會動的小生命（鳥、魚、蝴蝶、泡泡、星星、熱湯的煙）','');
[['check66','第 66 章 健康檢查室（幼兒園佈置的角落：長頸鹿身高尺、圓圈視力表、五感海報、體重計、蓋章桌）'],['gym67','第 67 章 律動教室（鏡子扶手、肋木、軟墊、呼拉圈、彩帶）'],['snack68','第 68 章 點心餐桌（坐好慢慢吃、圖片菜單、湯鍋冒煙、飲水機、洗手台）'],['bath69','第 69 章 家裡浴室（泡泡浴缸和小鴨、牙刷杯、圓鏡子、毛巾）'],['night70','第 70 章 晚上的房間（月亮星星、小夜燈、星星被子、身高尺）']].forEach(([k,t],i)=>{const x=20+(i%2)*910,yy=y+Math.floor(i/2)*500;cell(x,yy,890,500*450/500-6,A.scene(k,800,450),'');lab(x+445,yy+466,t)});{const x=930,yy=y+1000;const sc=inner(A.scene('check66',800,450)).c;const pr=inner(fs.readFileSync(SH+'h32_pc.svg','utf8'));const nu=inner(A.friend('sheep_nurse','stand'));
 const card=(cx)=>`<rect x="${cx-62}" y="150" width="124" height="150" rx="16" fill="#FFFFFF" opacity=".96"/><rect x="${cx-62}" y="150" width="124" height="150" rx="16" fill="none" stroke="#F2D8A0" stroke-width="3"/>`;
 const mock=sc+`<rect x="120" y="14" width="600" height="52" rx="26" fill="#3E2E7A" opacity=".85"/><circle cx="694" cy="40" r="20" fill="#FFCB4D"/>`+card(270)+card(400)+card(530)+`<svg x="680" y="270" width="120" height="172" viewBox="${pr.vb}">${pr.c}</svg><svg x="20" y="300" width="130" height="130" viewBox="0 0 100 100">${nu.c}</svg>`;
 o+=`<rect x="${x}" y="${yy}" width="890" height="494" rx="10" fill="#F4F0FA"/><svg x="${x+4}" y="${yy+4}" width="882" height="486" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid meet">${mock}</svg>`;lab(x+445,yy+466+30,'示意：闖關畫面放上題目列、三張答案卡、主角（右下）和咩咩阿姨，場景不會擋到')}
y+=1530;
head('⑥ 主角衣服：小博士白袍 coat32／b_coat32（口袋插一支筆、拿小放大鏡 mag32）、星星睡衣 pj32／b_pj32（App 裡畫的）','');
[['pc','公主 小博士白袍＋放大鏡'],['bc','王子 小博士白袍＋放大鏡'],['pp','公主 星星睡衣'],['bp','王子 星星睡衣']].forEach(([k,t],i)=>cell(20+i*300,y,280,400,fs.readFileSync(SH+'h32_'+k+'.svg','utf8'),t));cell(1240,y+100,200,200,fs.readFileSync(SH+'h32_mag.svg','utf8'),'小放大鏡 mag32（道具）');y+=450;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}"><rect width="100%" height="100%" fill="#FFFFFF"/>${o}</svg>`;
fs.writeFileSync('/tmp/b32s1.svg',svg);cp.execSync(`rsvg-convert /tmp/b32s1.svg -o /tmp/b32s1.png`);cp.execSync(`convert /tmp/b32s1.png -quality 86 "${B}B32_sheet1.jpg"`);console.log(B+'B32_sheet1.jpg',W,y);
