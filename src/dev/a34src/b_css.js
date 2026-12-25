/* ---------- 18. 樣式（淡入、移動、亮光；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n34a1-css';st.textContent=`
.fin13{background:#6A5AA8}
.fin13 .fin13bg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.fin13 .gfr.gtalk,.fin13 .fromdoor.gtalk{transform:translateY(-8px);filter:drop-shadow(0 0 10px rgba(255,230,140,.95));transition:transform .3s}
.fin12.gp13 .gparade{position:absolute!important;left:12px!important;right:12px!important;transform:none!important;width:auto!important;max-width:none!important;z-index:2;display:flex;align-items:flex-end;justify-content:center;gap:4px}
.fin12.gp13:not(.gshort) .gparade{height:0}.fin12.gp13:not(.gshort) .gparade[style]{height:auto}
.fin12 .gparade .gfr{height:100%;aspect-ratio:1;flex:0 0 auto}.fin12 .gparade .gfr svg{width:100%;height:100%;overflow:visible}
.fin12.gside .gparade .gfr:nth-child(2){margin-right:auto}.fin12.gside .gparade{justify-content:flex-start}
.fin12.gp13 .gparade .gfr[data-k="goat75"],.fin12.gp13 .gparade .gfr[data-k="sheep_nurse"]{height:124%}
.fin12.gp13 .endh{order:1}.fin12.gp13 .endp{order:2}.fin12.gp13 .trio{order:3}.fin12.gp13 .endbtns{order:4}.fin12.gp13 .s12,.fin12.gp13 .s13{order:5}
.fin12.gp13.gshort .gparade{top:auto!important;bottom:6px;right:auto!important;height:min(15vh,56px)!important;gap:0;margin:0}.fin12.gp13.gshort .trio{margin-bottom:min(15vh,56px)}
.fin13 .endh{display:inline-block;padding:2px 22px;border-radius:999px;background:rgba(48,32,84,.74);box-shadow:0 3px 10px rgba(10,10,40,.3)}
.fin13 .endp{display:inline-block;padding:4px 16px;border-radius:14px;background:rgba(48,32,84,.68);color:#fff}
.fin13 .s13{display:inline-block;padding:2px 14px;border-radius:12px;background:rgba(48,32,84,.62);color:#FFF3C8}
.cert13ph .certin{background:linear-gradient(180deg,#FFF8FA,#FFFBEA)}.cert13ph .certrib{background:linear-gradient(90deg,#FF8FA8,#FFB84D)}.cert13ph .certtt{color:#C0486A;text-shadow:0 2px 0 #FFE4EC}.cert13ph .c3badge svg{height:100%;width:auto}
.cert13ph .s13stamps{display:flex!important;gap:2px;width:auto!important}.cert13ph .s13stamps svg{width:26px;height:26px}
.certpick.s13cp .cprow{grid-template-columns:repeat(7,minmax(0,1fr))}
@media (max-width:700px){.certpick.s13cp .cprow{grid-template-columns:repeat(3,minmax(0,1fr))}}
.s13rt{display:flex;align-items:center;justify-content:center;width:100%;height:100%}.s13rt svg{width:100%;height:100%;display:block}.s13rt.s13sm{width:44px;height:44px;margin-right:6px;flex:0 0 auto}
.petshow .s13rmc{display:inline-block;width:clamp(80px,22vmin,150px);height:clamp(80px,22vmin,150px)}.petshow .s13rmc svg{width:100%;height:100%}
.card .petshow .s13petc{display:block;height:78%;align-self:flex-end}.card .petshow .s13petc svg{height:100%;width:auto}
.s13b .s13mini{display:block;width:100%;height:100%}.s13b .s13mini svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(20,10,60,.35))}
[data-s13]{pointer-events:none}
.s13tc{position:fixed;z-index:60;background:#FFFDF6;border-radius:18px;box-shadow:0 8px 24px rgba(30,20,70,.35);padding:8px;box-sizing:border-box;cursor:pointer;text-align:center;animation:s13tc .5s ease-out both}.s13tc svg{width:100%;height:auto;display:block}.s13tc b{display:block;font-size:20px;line-height:1.35;color:#5A3AB0;font-weight:400;padding:6px 2px 2px}
@keyframes s13tc{from{opacity:0;transform:translateY(46px)}to{opacity:1;transform:none}}
.s13nb{width:100%;max-width:540px;margin:0 auto;background:linear-gradient(180deg,#FFFDF8,#FFF1F5);border-radius:20px;padding:8px 12px 12px;box-sizing:border-box;box-shadow:inset 0 0 0 3px #FFC2D0;color:#4A2A4A}
.s13nbh b{font-size:clamp(20px,2.6vw,25px);color:#C0486A}
.s13nbb{display:flex;flex-direction:column;align-items:center;gap:8px}.s13hrt{display:block;width:clamp(130px,24vh,210px);height:clamp(130px,24vh,210px)}.s13hrt svg{width:100%;height:100%;display:block}.s13hrt.lit svg{filter:drop-shadow(0 0 10px rgba(255,190,90,.85))}
.s13nbrow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;width:100%}
.s13st{border:none;background:#FFFFFF;border-radius:16px;padding:6px 2px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:44px;cursor:pointer;box-shadow:0 3px 0 #F4DCE4;font-family:inherit;color:#4A2A4A}
.s13st .s13sti{display:block;width:clamp(40px,8vw,58px);height:clamp(40px,8vw,58px)}.s13st .s13sti svg{width:100%;height:100%;display:block}.s13st small{font-size:16px;white-space:nowrap}
.s13st.now{box-shadow:0 0 0 3px #FFD24D,0 3px 0 #F4DCE4}.s13st{position:relative}.s13st.wait{box-shadow:0 0 0 4px #FFD24D,0 0 18px 5px rgba(255,214,80,.85)}.s13st.wait .s13sti{animation:s13bob 1.1s ease-in-out infinite}.s13nbp.hid,.btn.hid{visibility:hidden}.s13hd{position:absolute;right:-6px;bottom:-12px;width:44px;pointer-events:none;z-index:6}.s13hd svg{width:100%;height:auto}
.s13fly{position:fixed;z-index:9999;pointer-events:none}.s13fly svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 6px 6px rgba(80,30,60,.3))}.s13fh{position:fixed;z-index:9998;width:26px;height:26px;pointer-events:none;opacity:0;animation:s13fh 2.6s ease-out both}.s13fh svg{width:100%;height:100%;display:block}@keyframes s13bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes s13fh{0%{opacity:0;transform:translate(0,20px)}20%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-190px)}}body.lite .s13st.wait .s13sti{animation:none}
@keyframes s13drop{from{opacity:0;transform:translateY(-60px)}to{opacity:1;transform:translateY(0)}}
.s13nbp{font-size:clamp(16px,2.2vw,20px);margin:8px 4px}
.card.s13nbc{max-width:min(94vw,600px)}.s13nbcard{max-width:min(94vw,600px);background:linear-gradient(180deg,#8A6AC8,#5A4A9A)!important}
@media (max-width:420px){.s13st small{font-size:14.5px}}
@media (orientation:landscape) and (max-height:500px){.s13nb{padding:4px 10px 6px}.s13nbh b{font-size:18px}.s13nbb{flex-direction:row;gap:12px;justify-content:center}.s13hrt{width:92px;height:92px;flex:0 0 auto}.s13nbc .s13nbh{display:none}.s13nbc .s13nbp{font-size:14.5px;margin:3px 0}.s13nbrow{gap:5px;flex:1 1 0}.s13st{padding:3px 2px 2px}.s13st .s13sti{width:38px;height:38px}.s13st small{font-size:14px}.s13nbp{font-size:15px;line-height:1.25;margin:3px 4px}.card:has(.s13nbc) .lvbonus{display:none}.s13nbc #s13nbok,.s13nbcard #s13nbx{min-height:44px;padding-top:4px;padding-bottom:4px;margin-top:2px}}
.s13pz{max-width:100%}.s13pz h2{white-space:normal;overflow-wrap:anywhere}
@media (max-height:500px){.s13pz #cont{min-height:46px}.s13pz .petshow{height:84px;min-height:84px;flex:0 0 auto;margin:0}.s13pz h2{font-size:22px;margin:2px 0}.s13pz .small{margin:0}.s13pz .s13rmc{width:84px;height:84px}}
@media (max-width:600px){.s13pz h2{font-size:21px}.s13pz .petshow{gap:4px;max-width:100%;height:clamp(60px,12vh,96px)}.s13pz .s13rmc{width:64px;height:64px}}
.scene .actors>.bob:has(.s13f-goat75):not(:has(.small)){height:112%}
@media (prefers-reduced-motion:reduce){.fin13 .gfr.gtalk{transition:none}.s13st.drop .s13sti svg,.s13tc{animation:none}}
body.lite .s13st.drop .s13sti svg,body.lite .s13tc{animation:none}
`;document.head.appendChild(st);
