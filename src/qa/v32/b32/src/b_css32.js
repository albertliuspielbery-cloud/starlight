/* ---- b_css32：第十二季新的部位動畫（class 前綴 a32x）；整隻角色不放大縮小，只動部位。lite／減少動態一律停 ---- */
const CSS32=`.a32xear{animation:a32xEar 7s ease-in-out infinite;transform-box:fill-box}
@keyframes a32xEar{0%,82%,100%{transform:rotate(0)}85%{transform:rotate(-12deg)}88%{transform:rotate(5deg)}91%{transform:rotate(-7deg)}94%{transform:rotate(0)}}
.a32xear2{animation-delay:-3.1s;animation-duration:8.6s}
.a32xyo{animation:a32xYo 15s linear infinite}@keyframes a32xYo{0%,71%,85%,100%{opacity:1}72%,84%{opacity:0}}
.a32xyc{opacity:0;animation:a32xYc 15s linear infinite}@keyframes a32xYc{0%,71%,85%,100%{opacity:0}72%,84%{opacity:1}}
.a32xym{opacity:0;animation:a32xYm 15s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0%}@keyframes a32xYm{0%,71%,85%,100%{opacity:0;transform:scaleY(.3)}74%,82%{opacity:1;transform:scaleY(1)}}
.a32xys{animation:a32xYs 15s linear infinite}@keyframes a32xYs{0%,71%,85%,100%{opacity:1}72%,84%{opacity:0}}
.a32xbre{animation:a32xBre 3.8s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes a32xBre{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.045)}}
.a32xhb{animation:a32xHb 3.8s ease-in-out infinite}@keyframes a32xHb{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.2px)}}
.a32xzz{animation:a32xZz 4.2s ease-in-out infinite;opacity:0}@keyframes a32xZz{0%{opacity:0;transform:translate(0,4px)}25%{opacity:1}100%{opacity:0;transform:translate(6px,-14px)}}
.a32xbr{animation:a32xBr 5s ease-in-out infinite;transform-box:view-box}@keyframes a32xBr{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}
.a32xlf{animation:a32xLf 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 50%}@keyframes a32xLf{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.a32xstp{animation:a32xStp 2.6s ease-in-out infinite;transform-box:view-box}@keyframes a32xStp{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-14deg)}80%{transform:rotate(4deg)}}
.a32xbub{animation:a32xBub 6s ease-in infinite;opacity:0}@keyframes a32xBub{0%{opacity:0;transform:translate(0,0)}12%{opacity:.95}100%{opacity:0;transform:translate(8px,-90px)}}
.a32xglow{animation:a32xGlow 4.4s ease-in-out infinite}@keyframes a32xGlow{0%,100%{opacity:.75}50%{opacity:1}}
.a32xdrip{animation:a32xDrip 3s ease-in infinite;opacity:0}@keyframes a32xDrip{0%,40%{opacity:0;transform:translateY(0)}50%{opacity:1}90%{opacity:1;transform:translateY(16px)}100%{opacity:0;transform:translateY(18px)}}
.a32xknee{animation:a32xKnee 3.4s ease-in-out infinite;transform-box:view-box}@keyframes a32xKnee{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.a32xswim{animation:a32xSwim 9s ease-in-out infinite alternate}@keyframes a32xSwim{from{transform:translateX(-14px)}to{transform:translateX(14px)}}/* 身體拼圖的臉：A32 的格子 .s12fslot[data-p] */
.s12fbox:not(:has([data-p="ears"])) .a32xrl-ears,.s12fbox:not(:has([data-p="brows"])) .a32xrl-brows{display:inline}
.s12fbox:not(:has([data-p="ears"])) .a32xgh-ears,.s12fbox:not(:has([data-p="brows"])) .a32xgh-brows,.s12fbox:has(.done[data-p="eyes"]) .a32xgh-eyes,.s12fbox:has(.done[data-p="nose"]) .a32xgh-nose,.s12fbox:has(.done[data-p="mouth"]) .a32xgh-mouth,.s12fbox:has(.done[data-p="ears"]) .a32xgh-ears,.s12fbox:has(.done[data-p="brows"]) .a32xgh-brows{display:none}
.a32xtbub{animation:a32xTb 3.6s ease-in infinite;opacity:0}@keyframes a32xTb{0%{opacity:0;transform:translate(0,0)}15%{opacity:.95}100%{opacity:0;transform:translate(2px,-40px)}}
@media (prefers-reduced-motion:reduce){.a32xear,.a32xyo,.a32xyc,.a32xym,.a32xys,.a32xbre,.a32xhb,.a32xzz,.a32xbr,.a32xlf,.a32xstp,.a32xbub,.a32xglow,.a32xdrip,.a32xknee,.a32xswim,.a32xtbub{animation:none!important}.a32xzz{opacity:.8}}
body.lite .a32xear,body.lite .a32xyo,body.lite .a32xyc,body.lite .a32xym,body.lite .a32xys,body.lite .a32xbre,body.lite .a32xhb,body.lite .a32xzz,body.lite .a32xbr,body.lite .a32xlf,body.lite .a32xstp,body.lite .a32xbub,body.lite .a32xglow,body.lite .a32xdrip,body.lite .a32xknee,body.lite .a32xswim,body.lite .a32xtbub{animation:none!important}body.lite .a32xzz{opacity:.8}`;
