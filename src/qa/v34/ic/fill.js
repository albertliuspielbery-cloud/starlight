// 在遊戲裡（7.3.2 或 7.4.0）把一位小朋友的存檔填滿：衣服、寵物、房間、收藏櫃、圖鑑、學習報告、約定簿、家長設定、畫、照片…（只填 N 章以內拿得到的）
module.exports=(N,seed=7)=>`(async()=>{let _s=${seed};const rnd=n=>{_s=(_s*1103515245+12345)&0x7fffffff;return _s%n};const HERO1=HERO,N=${N};const now=Date.now();const day=k=>{const d=new Date(now-k*864e5);return d};
 for(let c=0;c<N;c++)for(let i=0;i<10;i++){S.stars[c+'-'+i]=1+rnd(3);if(rnd(3)===0)V2.crown[c+'-'+i]=1+rnd(2)}
 S.wallet=1234+rnd(500);S.name=S.name||'小星星';
 // 衣服：N 章以內的都有、一半的商店衣服
 const it=ITEMS.filter(x=>!(x.chapter>N)&&(x.chapter||x.price===0||rnd(2)));S.owned=[...new Set(S.owned.concat(it.map(x=>x.id)))];
 // 穿：每一格挑有的最後一個（越後面的季越晚登記，最容易被弄丟）
 const slots=[...new Set(ITEMS.map(x=>x.slot))];const boy=HERO==='prince';
 slots.forEach(sl=>{const L=ITEMS.filter(x=>x.slot===sl&&S.owned.includes(x.id)&&(!boy||sl!=='dress'||/^b_/.test(x.id)));if(L.length)S.look[sl]=L[L.length-1-rnd(Math.min(3,L.length))].id});
 // 房間：N 章以內的東西都有、每一格都擺
 for(const s in ROOMITEMS){ROOMITEMS[s].forEach(([v,n,p])=>{const P=typeof rmPrize==='function'&&rmPrize(s,v);if(P&&P[3]>N)return;const k=s+':'+v;if(p>0&&(p<999||P)&&!S.roomOwned.includes(k)&&(P||rnd(2)))S.roomOwned.push(k)});const own=ROOMITEMS[s].filter(([v,n,p])=>p===0||S.roomOwned.includes(s+':'+v));if(own.length)S.room[s]=own[own.length-1][0]}
 // 寵物
 const pets=ITEMS.filter(x=>x.slot==='pet'&&S.owned.includes(x.id));pets.forEach((p,i)=>{S.pcare[p.id]={h:now-i*1e5,c:now-i*2e5,j:now-i*3e5,love:rnd(30),day:'',dl:0}});const pa=ITEMS.filter(x=>x.slot==='petacc'&&S.owned.includes(x.id));pets.forEach((p,i)=>{if(pa.length&&i%2)V2.petAcc[p.id]=pa[i%pa.length].id});
 const pg=V2['pgrow_'+HERO]=V2['pgrow_'+HERO]||{__m:1};pets.forEach(p=>pg[p.id]={p:rnd(60),d:'2026-12-20',c:rnd(20),a:rnd(9),n:0,ac:rnd(3),st:rnd(3)});
 // 學習報告
 const TN=Object.keys(TNAME);S.stats=S.stats||{};S.stats.types=S.stats.types||{};TN.forEach(t=>{const n=5+rnd(60);S.stats.types[t]={n,first:rnd(n)}});S.stats.weak={'注音 ㄅ':3,'字母 B':5,'注音 ㄩ':1,'數字 7':2};
 V2.wkDays={};for(let d=0;d<40;d++){const k=wkKey(day(d));const x={n:20+rnd(60),f:rnd(20),t:{},s:{},w:{},l:rnd(6),g:rnd(4),ab:{zy:[15,12],en:[15,11],ma:[15,12],life:[15,13]}};for(let i=0;i<12;i++)x.t[TN[rnd(TN.length)]]=[1+rnd(9),1+rnd(7)];for(let i=0;i<9;i++)x.s['字母 '+'ABCDEFGHIJ'[rnd(10)]]=1+rnd(5);x.w['注音 ㄅ']=2;V2.wkDays[k]=x;TM.days[k]=1200000+rnd(99999)}
 V2.wrong=[];for(let i=0;i<30;i++)V2.wrong.push({id:i+1,key:'quiz|題目'+i,t:'quiz:動物園',f:{k:'g',i:i},need:2,c:1,at:now-i*1000,lab:'生活常識',q:'小貓熊最常吃的是什麼呢？',a:'竹子'});V2.wid=80;
 'ABCDEFGHIJKLMNOPQRSTUVWXYZㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦㄧㄨㄩ'.split('').forEach(c=>BAG.g[c]={s:rnd(40),o:rnd(30),w:rnd(4),d:['2026-12-01','2026-12-09'],lt:now});
 // 約定簿、考試、獎章、加強練習、家長設定
 V2.promises=[{id:'p1',text:'星期天去動物園',t:now-9e8,done:1,redeemed:0},{id:'p2',text:'買一本貼紙簿',t:now-8e8,done:1,redeemed:1}];V2.examLog=[{t:now-5e8,score:9,n:10,pass:1,wrong:['ㄅ'],types:['zy']},{t:now-4e8,score:6,n:10,pass:0,wrong:['B','ㄩ'],types:['lt']}];V2.badges=[{t:now-5e8,score:9,n:10}];
 V2.exam=Object.assign({},V2.exam||{},{id:'e9',types:['zy','lt'],n:10,pass:8,promise:'一起做餅乾'});V2.focus={items:['ㄅ','B'],done:['A'],opt:{n:5,word:1,write:'auto',mix:1,auto:1}};
 V2.restLen=20;V2.p19n=3;V2.p19story=0;V2.vol={m:.4,s:.8};V2.pigOff=false;V2.parkCost=false;V2.gemPenalty=false;V2.lastBackup=now-3*864e5;V2.my46=[{h:'#FF88AA',n:'桃紅',k:'mix'}];V2.starName='小光';
 // 收藏櫃、作品、恐龍、照片、護照、大寶石、小豬
 const svg='<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="20" fill="#7CC46A"/></svg>';['write','jungle','dance','space','bike','stamp30','recipe','float','shop','dent32','bag31','cam32','photo','english','stage','model33','maze33'].forEach((c,j)=>{for(let i=0;i<4+j;i++)KEEP29.add(c,'k'+i,{name:'收藏 '+c+i,svg})});
 V2.craft23=V2.craft23||{w:[],show:[]};const CR=(window.__H23&&__H23.art&&Object.keys(__H23.art.CR))||['lantern','flower'];for(let i=0;i<8;i++)V2.craft23.w.push({k:CR[i%CR.length],c:i%5,s:[],t:[[0,80+i,90],[1,60,70+i]],i:'w'+i,d:Math.round(now/1000)-i*999});V2.craft23.show=['w0','w3'];
 V2.pass30={s:{jp:'2026-12-01',kr:'2026-12-03',au:'2026-12-05'},n:3};V2.big31=Object.assign(V2.big31||{},{n:37,f:12,own:{ck32_roll:1,alb31_fest:1,play33:1}});V2.pig=Object.assign(V2.pig||{},{bal:45,got:['x1'],log:[{d:'12/20',a:'存進去',n:5,k:''}]});
 V2.cam32={o:{1:1,5:1},v:{1:3},s:{1:1,5:1},l:{1:{f:'bunny',a:'jump'}},lv:1};V2.rc32={m:{box:3,bottle:2,roll:1},n:6};V2.hm32={room:{toy:[120,320],body32:[300,300]},liv:{sofa:[222,333]},livp:{}};V2.mz33={d:[],dp:'forest',b:3,nt:0};V2.tw33={best:14,cp:9,bp:['a','b'],n:7};V2.play33={w:1,f:2,l:{ball:[100,200]},p:{},n:4};V2.liv31={own:{sofa:1}};V2.farm=Object.assign(V2.farm||{},{sill:['sun','tom']});
 V2.pm32={q:[{t:now,to:'bunny',d:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='}]};V2.nb32={66:1,67:1};['cert_','cert3_','cert4_','cert11_','cert12_','cert13_'].forEach((k,i)=>{if(N>=[20,25,30,65,70,75][i])V2[k+HERO]={d:'2026-12-2'+i}});
 for(let c=0;c<N;c++)V2.stamps[c]=1;V2['win9_'+HERO]='forest';V2.tr31={};for(let c=0;c<Math.min(N,12);c++)V2.tr31[c+'-3']=1;
 // 畫：塗色、畫冊、照片、錄音
 const cv=document.createElement('canvas');cv.width=cv.height=60;const x=cv.getContext('2d');const P=paintGet();for(const i of [0,3,7,PICS.length-1,PICS.length-5]){x.fillStyle=['#f88','#8f8','#88f','#ff8','#8ff'][i%5];x.fillRect(0,0,60,60);P[i]=cv.toDataURL('image/png');S.colors[i]={0:'#FF9FC0',1:'#7FC8FF'};S.colorDone[i]=1}try{paintSave()}catch(e){}
 for(let k=0;k<3;k++)await new Promise(r=>cv.toBlob(async bl=>{try{await ADB.put({id:1000+k,pic:3+k,name:'畫'+k,blob:bl})}catch(e){}r()}));
 save();save2();saveBag();try{saveTM()}catch(e){}return JSON.stringify([S.owned.length,S.roomOwned.length,Object.keys(S.room).length,S.look])})()`;
