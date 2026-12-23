const css=document.createElement('style');css.id='n33b1-css';css.textContent=`
/* 圖鑑 */
.dgrid .dcard.dc33{padding:0 0 8px;overflow:hidden;justify-content:flex-start}
.dcard.dc33 .dpic{position:relative;display:block;width:100%;height:auto;aspect-ratio:100/88;overflow:hidden;border-radius:15px 15px 0 0;margin-bottom:5px}
.dcard.dc33 .dpic .hb33{position:absolute;inset:0;width:100%;height:100%;display:block}
.dcard.dc33 .db33{position:absolute;left:50%;bottom:2%;width:86%;transform:translateX(-50%);display:block;line-height:0}
.dcard.dc33 .db33 svg{width:100%;height:auto;aspect-ratio:1;display:block;overflow:visible}
.dcard.dc33 .db33.sw{bottom:8%;width:80%}
.dcard.dc33.unk .dpic{filter:none;opacity:1;background:linear-gradient(180deg,#5A4CA8,#3C3286)}
.dcard.dc33.unk .db33{filter:brightness(0) invert(.32);opacity:.6}
.dcard.dc33 b{line-height:1.2;padding:0 3px}.dcard.dc33 small{padding:0 3px;line-height:1.25}
/* 故事屋的書 */
.sgrid.bk33g{grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:20px 20px;padding:2px 8px 26px 2px}
.scover.bk33{padding:0;display:block;aspect-ratio:3/4;min-height:0;height:auto;border:0;border-radius:7px 14px 14px 7px;background:var(--sp,#6A5AC0);box-shadow:2px 2px 0 #FFF9EC,4px 3px 0 #E9DBC0,6px 5px 0 #FFF9EC,7px 6px 0 #D8C6A6,0 12px 18px rgba(14,6,40,.45);overflow:visible}
.scover.bk33 .sc-art{position:absolute;inset:0;width:100%;height:100%;border-radius:7px 14px 14px 7px;overflow:hidden;display:block;background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.05))}
.scover.bk33 .sc-art>svg{opacity:0}
.scover.bk33 .sc-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;-webkit-user-drag:none}
.scover.bk33::before{content:"";position:absolute;z-index:2;left:0;top:0;bottom:0;width:9.5%;border-radius:7px 0 0 7px;background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(255,255,255,.28) 34%,rgba(0,0,0,.05) 70%,rgba(0,0,0,.28) 96%,rgba(255,255,255,.35)),var(--sp,#6A5AC0);pointer-events:none}
.scover.bk33::after{content:"";position:absolute;z-index:2;inset:0;border-radius:7px 14px 14px 7px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.3),inset 0 3px 0 rgba(255,255,255,.28);pointer-events:none}
.scover.bk33 .bk33t{position:absolute;z-index:3;left:14%;right:5%;top:5%;min-height:22%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:5px 6px;border-radius:12px;background:linear-gradient(180deg,#FFFDF5,#FFF2D8);box-shadow:0 0 0 2px var(--sp,#6A5AC0),0 4px 8px rgba(30,12,60,.28)}
.scover.bk33 .bk33t b{color:#4A2E78;font-size:clamp(16px,1.75vw,19px);line-height:1.22;text-align:center;text-wrap:balance;margin:0}
.scover.bk33>i{position:absolute;z-index:3;right:5%;bottom:3.5%;margin:0;padding:3px 9px;border-radius:999px;background:#FFF9EC;color:#5A3A8E;font-size:14px;line-height:1.3;box-shadow:0 0 0 1.5px var(--sp,#6A5AC0),0 2px 5px rgba(30,12,60,.3)}
.scover.bk33>i.lk99t{color:#7A4E14;font-size:14px}
.scover.bk33 .new99{z-index:4;top:-9px;right:-10px;box-shadow:0 0 0 2px #FFF9EC,0 3px 6px rgba(60,20,60,.35)}
.scover.bk33.lk99 .sc-art{opacity:.75}
@media (max-width:520px){.sgrid.bk33g{grid-template-columns:repeat(2,1fr);gap:18px 20px}.scover.bk33 .bk33t b{font-size:18px}}
/* 泳池題：深水區的動物頭一定在水面上 */
.s8zone[data-z="neck"] .s8fr>svg.b33full{transform:translateY(-15%)}.s8zone[data-z="deep"] .s8fr>svg.b33full{transform:translateY(-64%)}
/* 游泳的朋友：海豚、小魚的圖頭在左邊，往右游的要轉過來 */
.gc9walk.r>b svg[data-fb="dolphin"],.gc9walk.r>b svg[data-fb="fish"],.gc9walk.r>b svg[data-fb="salmon"]{transform:scaleX(-1)}
.gc9walk.l>b svg[data-fb="dolphin"],.gc9walk.l>b svg[data-fb="fish"],.gc9walk.l>b svg[data-fb="salmon"]{transform:none}
.gc9amb.sea33{inset:auto;overflow:hidden;border-radius:14px}
.gc9amb.sea33 .gc9walk{animation:sea33 11s ease-in-out infinite alternate;animation-delay:calc(var(--n,0) * -3s);left:var(--x);top:var(--y);width:9%;transform:none}
.gc9amb.sea33 .gc9walk>b{width:100%;transform:translateY(-50%)}
.gc9amb.sea33 .gc9walk:nth-child(1){--x:14%;--y:62%!important;width:7%}
.gc9amb.sea33 .gc9walk:nth-child(2){--x:52%;--y:47%!important;--n:1}
.gc9amb.sea33 .gc9walk:nth-child(3){--x:47%;--y:76%!important;--n:2}
.gc9amb.sea33 .gc9walk:nth-child(4){--x:52%;--y:22%!important;--n:3;width:6%}
@keyframes sea33{0%{translate:-14% 0}100%{translate:46% 0}}
body.lite .gc9amb.sea33 .gc9walk,.gc9amb.sea33.still .gc9walk{animation:none}
@media (prefers-reduced-motion:reduce){.gc9amb.sea33 .gc9walk{animation:none}}
`;document.head.appendChild(css);
