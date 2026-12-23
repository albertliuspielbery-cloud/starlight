/* ---- y_export：window.ART33 ---- */
const ART33=G.ART33=G.ART33||{};
Object.assign(ART33,{on:true,ver:'2026-12-23',town:(k,o)=>townBG(k,o),yard:(k,h)=>yardBG(k,h),doorHouse});
Object.assign(ART33,{stage:(W,H,g,k)=>stageBG(W,H,g||uid('ist'),k),stageGeo});
Object.assign(ART33,{zoo:()=>zooBG(),visitor,part:(k,x,y,s,o={})=>{const F={tree:()=>treeV(x,y,s,o.c,o),pine:()=>pineV(x,y,s,o.c,o.snow),bush:()=>bushV(x,y,s,o.c),lamp:()=>lampV(x,y,s,o.lit),bench:()=>benchV(x,y,s),flower:()=>flw(x,y,s,o.c||'#FF8FB8'),fence:()=>fenceP(x,x+(o.w||100),y,s),house:()=>houseD(x,y,s,o)};return F[k]?scene33(F[k]):''}});
Object.assign(ART33,{bikeGround:(VW,o)=>scene33(()=>bikeGround(VW,o)),bikeBridge:(a,b)=>scene33(()=>bikeBridge(a,b)),bikeDeco:o=>scene33(()=>bikeDeco(o))});
Object.assign(ART33,{kid:(kind,o)=>'<svg viewBox="0 0 100 100" aria-hidden="true">'+scene33(()=>MK(kind,o||{}))+'</svg>'});
{const RC={};ART33.river=(layer,kind)=>{const k=(layer||'far')+'|'+(kind||'day');return RC[k]||(RC[k]=riverBG(layer||'far',kind||'day'))}}
Object.assign(ART33,{vineTile,recBG,deskBG:deskBG33});
