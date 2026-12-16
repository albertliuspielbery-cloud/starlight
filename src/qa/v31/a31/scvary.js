// 場景升級：原本的場景每次畫是不是一樣（快取安不安全）（A31）
const L=require('../../s7/lib.js');
(async()=>{const b=await L.chromium.launch();const errs=[];
const {page}=await L.open(b,{vp:{width:1180,height:820},ver:'app',owned:['full'],errs,save:L.save40('princess',{chDone:65,ch:64,progs:Array(65).fill(10)})});
const ev=s=>page.evaluate(s=>__ev(s),s);
console.log(await ev(`(()=>{SCN31.on=false;const KS=${JSON.stringify((process.env.KS||'').split(','))};const norm=s=>{const ids=[];s.replace(/\\sid="([^"]+)"/g,(m,i)=>{ids.push(i);return m});ids.forEach((id,j)=>{s=s.split(id).join('#'+j)});return s};
 const out=[];for(const k of KS){if(!CHBG[k]){out.push(k+':none');continue}const a=norm(CHBG[k](800,400)),c=norm(CHBG[k](800,400));if(a!==c){let i=0;while(a[i]===c[i])i++;out.push(k+':DIFF@'+i+' '+a.slice(Math.max(0,i-60),i+40))}}SCN31.on=true;return out.join('\\n')||'all same'})()`));
await b.close()})();
