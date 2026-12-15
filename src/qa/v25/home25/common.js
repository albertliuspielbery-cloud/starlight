// HOME25 測試共用：存檔（全破／新／舊）
const L=require('../../s7/lib');const fs=require('fs');const path=require('path');
const J=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f)));
function fullSave(hero='princess'){const cr=J(hero==='prince'?'chrw_prince.json':'chrw_princess.json'),d1=J('dump1.json'),d2=J('dump2.json'),d3=J(hero==='prince'?'dump3_prince.json':'dump3_princess.json');
 const own=new Set(['basic','star','rose','unicorn']);cr.forEach(r=>r.owned.forEach(x=>own.add(x)));d1.items.forEach(i=>{if(i.reward||i.box||i.petgift)own.add(i.id)});
 const room=d3.roomLeft.map(x=>x.split(':').slice(0,2).join(':')).concat(d3.RMPRIZE.map(x=>x.split(':').slice(0,2).join(':')));
 const sv=L.save40(hero,{chDone:55,ch:54,progs:Array(55).fill(10),wallet:500,tutWard:1,owned:[...own],roomOwned:room});
 const g={own:{},got:{},fresh:{}};d2.g22.forEach(x=>{g.own[x.id]=1;g.got[x.ch+'-'+x.lv]=x.id});return {sv,v2:{g22:g}}}
function newSave(hero='princess'){return {sv:L.save40(hero,{chDone:0,ch:0,progs:Array(55).fill(0),wallet:0,tutWard:1}),v2:{}}}
const G25ALL=['rm25_pool48','cr25_crown','cr25_jelly','cr25_snow','cr25_candy','rm25_rainbow','rm25_cloudlamp','rm25_tools','rm25_taiwan','rm25_suitcase','rm25_moodpot','rm25_starmobile','bt25_dino','bt25_boat'];
const g25=(ids)=>{const got={};ids.forEach(i=>got[i]='2026-12-03');return {got,visit:{}}};
async function goScr(page,s,ms=3000){await page.evaluate(s=>__ev(`(()=>{document.querySelectorAll('.overlay').forEach(o=>o.remove());try{hush()}catch(e){}go('${s}')})()`),s);await page.waitForTimeout(ms);await page.evaluate(()=>document.querySelectorAll('.overlay').forEach(o=>o.remove()))}
module.exports={L,fullSave,newSave,G25ALL,g25,goScr};
