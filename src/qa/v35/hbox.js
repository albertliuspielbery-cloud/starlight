// 量每一頂帽子戴在頭上時的範圍，寫成 hero/wear5z.js：小圖才不會切到帽尖、帽簷。用法：build → node qa/v35/hbox.js → build
const R=require('/home/claude/w/s7/qa/v34/fin/r2.js'),fs=require('fs'),{execFileSync}=require('child_process'),os=require('os'),path=require('path');
(async()=>{const b=await R.launch(),O={g:{},b:{}},T=fs.mkdtempSync(path.join(os.tmpdir(),'hbox'));for(const h of ['princess','prince']){const k=h==='prince'?'b':'g';const p=await R.open(b,'c',{hero:h,tod:'day'});await R.w(p,900);
 const ids=await R.ev(p,`(()=>{['gradcap'].forEach(x=>{if(!S.owned.includes(x))S.owned.push(x)});try{exItemsSync()}catch(e){}return ITEMS.filter(i=>i.slot==='head').map(i=>i.id)})()`);
 const S={};for(const id of ['',...ids])S[id]=await R.ev(p,`(()=>{const L=Object.assign({},S.look,{dress:'${k==='b'?'b_tee':'star'}',hs:'${k==='b'?'b_side':'long'}',hair:'brown',head:${JSON.stringify(id)},prop:'',neck:'',ear:'',clip:'',back:'',wrist:'',petacc:'',pet:''});return String(${k==='b'?'boySVG':'princess'}(L,'','-20 -50 160 160'))})()`);
 await p.setViewportSize({width:640,height:640});await p.evaluate(()=>{const d=document.createElement('div');d.id='hb';d.style.cssText='position:fixed;left:0;top:0;width:640px;height:640px;z-index:2147483647;background:#3FA36B';document.body.appendChild(d);const s=document.createElement('style');s.textContent='#hb *{animation:none!important;transition:none!important}#hb .tw,#hb .gl{display:none}#hb svg{width:640px;height:640px;display:block}';document.head.appendChild(s)});
 for(const id of ['',...ids]){await p.evaluate(s=>{document.querySelector('#hb').innerHTML=s},S[id]);await p.waitForTimeout(40);await p.screenshot({path:path.join(T,k+'_'+(id||'0')+'.png')})}
 O[k]=JSON.parse(execFileSync('python3',['-c',`
import sys,json
from PIL import Image,ImageChops
T,k,ids=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
a=Image.open(f'{T}/{k}_0.png').convert('RGB');o={}
for i in ids:
    d=ImageChops.difference(a,Image.open(f'{T}/{k}_{i}.png').convert('RGB')).convert('L').point(lambda v:255 if v>14 else 0);b=d.getbbox()
    if b:o[i]=[round(b[0]/4-20,1),round(b[1]/4-50,1),round((b[2]-b[0])/4,1),round((b[3]-b[1])/4,1)]
print(json.dumps(o))`,T,k,ids.join(',')]).toString());await p.context().close()}
 fs.writeFileSync('/home/claude/w/s7/hero/wear5z.js','/* 每一頂帽子戴起來的範圍（qa/v35/hbox.js 量的，不用手改） */\ntry{if(window.W5)W5.HBX='+JSON.stringify(O)+'}catch(e){}\n');console.log(JSON.stringify(O));fs.rmSync(T,{recursive:true,force:true});await b.close()})()
