"use strict";
(function(){
const TD_CSS = ":host{all:initial;display:block;height:100%}\n/* Southern Front's look: dark olive panels, amber for what you can act on, blue for your side, red for the enemy. */\n:host{ /* HB C1 */\n  color-scheme: dark;\n  --bg:#191d17; --panel:#242a21; --panel2:#2e3529; --line:#414a3a;\n  --fg:#ece8da; --muted:#a3ab98;\n  --blue:#5b9bf0; --red:#e0604f; --amber:#e6b545; --ok:#8fc46a;\n  --display:\"Barlow Condensed\",\"Roboto Condensed\",\"Avenir Next Condensed\",\"Arial Narrow\",\"sans-serif-condensed\",Arial,sans-serif;\n  --body:\"Barlow\",system-ui,-apple-system,\"Segoe UI\",sans-serif;\n  --sat:env(safe-area-inset-top,0px); --sab:env(safe-area-inset-bottom,0px);\n  --sal:env(safe-area-inset-left,0px); --sar:env(safe-area-inset-right,0px);\n}\n*,*::before,*::after{box-sizing:border-box}\n:host{display:block;height:100%} /* HB C2 */\n[hidden]{display:none!important}\n:host{background:var(--bg);color:var(--fg);font-family:var(--body);font-size:15px;line-height:1.35;overflow:hidden; /* HB C3 */\n  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;\n  -webkit-text-size-adjust:100%;text-size-adjust:100%}\n#app{height:100%;max-width:560px;margin:0 auto;display:flex;flex-direction:column;position:relative; /* HB C4 */\n  padding:calc(var(--sat) + 6px) max(10px,var(--sar)) calc(var(--sab) + 6px) max(10px,var(--sal))}\nbutton{font:inherit;color:inherit;cursor:pointer;-webkit-touch-callout:none}\nbutton:focus-visible{outline:2px solid var(--amber);outline-offset:2px}\nh1,h2,h3,.disp{font-family:var(--display);text-transform:uppercase;letter-spacing:.04em;margin:0;font-weight:700}\np{margin:0}\n.sub{color:var(--muted)}\n.go{background:var(--amber);color:#1b1a12;border:0;border-radius:8px;min-height:50px;padding:10px 14px;font-family:var(--display);font-weight:700;\n  font-size:21px;letter-spacing:.08em;text-transform:uppercase}\n.go:disabled{background:var(--panel2);color:var(--muted)}\n.ghost{background:var(--panel);border:1.5px solid var(--line);border-radius:8px;min-height:46px;padding:9px 12px;font-family:var(--display);font-weight:600;\n  font-size:18px;letter-spacing:.06em;text-transform:uppercase}\n.row2{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.scroll{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;display:flex;flex-direction:column;gap:10px;padding-bottom:6px}\n.scroll>*{flex:none}\nsection{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px}\n\n/* loading */\n#load{justify-content:center;align-items:center;text-align:center;gap:8px;background:#12140f url(battle/assets/title.jpg?v=44d3bbdf) center/cover no-repeat;border-radius:10px;position:relative;overflow:hidden} /* HB H3 */\n#load::before{content:\"\";position:absolute;inset:0;background:#0b0d09b8}\n#load>*{position:relative}\n#load h1{font-size:46px;line-height:.95}\n#load h1 span,#title h1 span{color:var(--amber)}\n.bar-wrap{width:200px;height:6px;background:#0008;border-radius:3px;overflow:hidden;margin-top:14px}\n.bar-wrap i{display:block;height:100%;width:0;background:var(--amber);transition:width .2s}\n\n/* ---------- battle: status strip, battlefield, hint line, specials and Start, supply, tray ---------- */\n#battle{gap:5px}\n#top{display:flex;align-items:center;gap:8px;min-height:44px;flex:none}\n#top .mid{flex:1;display:flex;align-items:center;justify-content:center;gap:9px;min-width:0}\n#top .post{flex:none;width:30px;height:30px;border-radius:50%;background:var(--panel2) url(battle/assets/cmd.jpg?v=44d3bbdf) 0 0/200% 100%;border:1.5px solid var(--blue)} /* HB H3 */\n#top .pts{display:flex;align-items:baseline;gap:4px}\n#top .pts em{font-style:normal;font-family:var(--display);font-weight:700;font-size:24px;font-variant-numeric:tabular-nums;color:var(--ok)}\n#top .pts em.mid{color:var(--amber)} #top .pts em.low{color:var(--red)}\n#top .pts small{color:var(--muted);font-size:13px}\n#top.shake .pts{animation:shake .5s}\n@keyframes shake{20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}\n#top .wave{font-family:var(--display);font-weight:700;font-size:19px;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--fg);\n  padding-left:10px;border-left:1.5px solid var(--line)}\n.ib{flex:none;width:44px;height:44px;border-radius:8px;background:var(--panel);border:1.5px solid var(--line);display:grid;place-items:center;font-family:var(--display);font-weight:700;font-size:17px;padding:0}\n.ib.on{border-color:var(--amber);color:var(--amber)}\n.ib svg{width:18px;height:18px;fill:currentColor}\n#stage{flex:1;min-height:0;position:relative;display:grid;place-items:center}\ncanvas#cv{display:block;border-radius:8px;touch-action:none;box-shadow:0 0 0 1px #0006}\n#banner{position:absolute;top:8px;left:50%;transform:translateX(-50%);background:#2a3126f0;border:1.5px solid var(--line);color:var(--fg);font-family:var(--display);\n  font-weight:700;font-size:18px;letter-spacing:.08em;text-transform:uppercase;padding:4px 14px;border-radius:6px;white-space:nowrap;pointer-events:none;box-shadow:0 4px 14px #0008;z-index:3}\n#banner.bad{background:#a8392cf0;border-color:#e0604f;color:#fff}\n#banner.good{background:#3d6e33f0;border-color:var(--ok);color:#fff}\n#tip{position:absolute;top:46px;left:50%;transform:translateX(-50%);width:max-content;max-width:min(92%,340px);background:#101309ee;border:1.5px solid var(--amber);color:var(--fg);\n  padding:8px 10px 8px 12px;border-radius:9px;display:flex;align-items:center;gap:10px;font-weight:600;font-size:15px;line-height:1.3;box-shadow:0 6px 18px #000a;z-index:4}\n#tip button{flex:none;min-height:44px;min-width:44px;margin:-4px 0;background:transparent;border:1px solid var(--line);border-radius:6px;color:var(--muted);font-size:13px;padding:0 8px}\n#info{flex:none;height:18px;font-size:13px;line-height:18px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}\n/* tray */\n#tray{display:flex;flex-direction:column;gap:5px;flex:none}\n#cmdrow{display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:6px}\n.sp{position:relative;overflow:hidden;min-height:48px;height:48px;background:#1d221a;border:1.5px solid var(--line);border-radius:8px;padding:0 8px 5px;display:flex;align-items:flex-end;\n  font-family:var(--display);font-weight:700;font-size:clamp(12.5px,3.7vw,15px);letter-spacing:.02em;text-transform:uppercase;line-height:1;text-align:left;touch-action:none;min-width:0;color:#fff}\n.sp.none{background:transparent;border:1.5px dashed #2f362b}\n.sp .sa{position:absolute;inset:0;z-index:0;opacity:.75}\n.sp .sa .ai{position:absolute;left:0;top:50%;width:100%;aspect-ratio:16/9;transform:translateY(-50%);background-repeat:no-repeat}\n.sp::after{content:\"\";position:absolute;inset:0;z-index:1;background:linear-gradient(0deg,#0b0d09e0 18%,#0b0d0930 70%)}\n.sp .sn{position:relative;z-index:2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 2px #000}\n.sp i{position:absolute;inset:0;z-index:3;background:#000b;transform-origin:right;pointer-events:none}\n.sp.ready{border-color:var(--ok)}\n.sp.armed{border-color:var(--amber);color:var(--amber);box-shadow:0 0 0 1.5px var(--amber) inset}\n.card .art .ai,.meet .art .ai,#ghost .ai{position:absolute;top:0;left:50%;height:100%;aspect-ratio:16/9;transform:translateX(-50%);background-repeat:no-repeat}\n#go{min-height:48px;font-size:19px;border-radius:8px;padding:6px 8px}\n#go.busy{background:var(--panel2);color:var(--muted)}\n#go:disabled{opacity:1}\n#supply{display:flex;align-items:center;gap:8px;min-height:20px}\n#supply .n{font-family:var(--display);font-size:22px;font-weight:700;color:var(--amber);min-width:24px;text-align:center;font-variant-numeric:tabular-nums;line-height:1}\n#supply .pips{flex:1;height:10px;background:var(--panel);border-radius:5px;overflow:hidden;position:relative}\n#supply .pips b{position:absolute;inset:0 auto 0 0;background:var(--amber);border-radius:5px;transition:width .15s linear}\n#supply .pips::after{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 2px),var(--bg) calc(10% - 2px) 10%)}\n#supply.full .pips b{box-shadow:0 0 8px var(--amber)}\n#hand{display:grid;gap:5px;min-height:56px}\n.card{position:relative;background:var(--panel);border:1.5px solid var(--line);border-radius:7px;padding:3px 3px 5px;text-align:left;display:flex;flex-direction:column;gap:2px;min-width:0;touch-action:none;\n  transition:transform .12s}\n.card .art{display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:16/10;border-radius:4px;background:#0003}\n.card .nm{font-family:var(--display);font-size:clamp(10px,3vw,13px);line-height:1.05;font-weight:600;text-transform:uppercase;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.card .cost{position:absolute;top:-1px;right:-1px;z-index:2;background:var(--amber);color:#1b1a12;font-family:var(--display);font-weight:700;font-size:15px;min-width:20px;height:20px;border-radius:0 6px 0 6px;display:grid;place-items:center;padding:0 4px}\n.card.poor .art,.card.poor .nm{opacity:.5}\n.card.poor .cost{background:var(--panel2);color:var(--muted)}\n.card.sel{border-color:var(--amber);box-shadow:0 0 0 1.5px var(--amber) inset;transform:translateY(-4px)}\n#hand .card::after{content:\"\";position:absolute;left:0;bottom:0;height:3px;width:calc(var(--f,1)*100%);background:var(--amber);border-radius:0 0 0 6px}\n#ghost{position:fixed;z-index:50;width:76px;aspect-ratio:16/10;border:2px solid var(--amber);border-radius:7px;overflow:hidden;transform:translate(-50%,-125%);pointer-events:none;box-shadow:0 6px 16px #000a;background:#0006}\n/* the inspect bar: replaces the cards while something is selected */\n#insp{display:flex;gap:6px;align-items:stretch}\n#insp .who{flex:1.05;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:3px}\n#insp .who b{font-family:var(--display);font-size:17px;text-transform:uppercase;letter-spacing:.03em;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#insp .hb{height:7px;background:var(--panel);border-radius:4px;overflow:hidden}\n#insp .hb b{display:block;height:100%;background:var(--ok);border-radius:4px}\n#insp .hb b.mid{background:var(--amber)} #insp .hb b.low{background:var(--red)}\n#insp .who .row{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 6px;white-space:nowrap}\n#insp .hpt{color:var(--muted);font-size:12px;font-variant-numeric:tabular-nums}\n#insp .acts{flex:2.3;display:flex;gap:5px;min-width:0}\n#insp .ia{flex:1;min-width:0;min-height:52px;border-radius:8px;background:var(--panel2);border:1.5px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:4px 3px;line-height:1.05}\n#insp .ia b{font-family:var(--display);font-size:15px;text-transform:uppercase;letter-spacing:.02em;text-align:center}\n#insp .ia small{font-size:11.5px;color:var(--muted);text-align:center}\n#insp .ia.up{background:var(--amber);border-color:var(--amber);color:#1b1a12}\n#insp .ia.up small{color:#3b3420}\n#insp .ia:disabled{background:var(--panel);border-color:var(--line);color:var(--muted)}\n#insp .ia:disabled small{color:#6f7768}\n#insp .ia.off{flex:1.3}\n#insp .note{flex:2;color:var(--muted);font-size:13px;align-self:center}\n#insp .x{flex:none;width:44px;min-height:52px;border-radius:8px;background:var(--panel);border:1.5px solid var(--line);font-size:18px;padding:0}\n.stars{color:var(--amber);letter-spacing:.06em;font-size:13px}\n.stars s{text-decoration:none;color:#4a5242}\n.tuthl{animation:hl 1s ease-in-out infinite;position:relative;z-index:3}\n@keyframes hl{50%{box-shadow:0 0 0 3px var(--amber),0 0 16px var(--amber)}}\n/* the narrowest phones: the portrait icon makes room for \"Wave 10/10\"; inspect-bar labels get the button's full width */\n@media (max-width:340px){#top .post{display:none}}\n@media (max-width:370px){#insp .ia{padding:4px 1px} #insp .ia b{font-size:12px;letter-spacing:0}}\n@media (orientation:portrait) and (max-height:640px) and (max-width:340px){#info{max-width:calc(100% + 12px);padding:0 6px}}\n/* short phones (an iPhone SE in Safari): the hint line floats on the map's bottom edge, the action row is 44 px and the cards are flatter */\n@media (orientation:portrait) and (max-height:640px){\n  .sp,#go{height:44px;min-height:44px} #insp .ia,#insp .x{min-height:44px}\n  #hand{min-height:46px}\n  #hand .card .art{aspect-ratio:2/1;max-height:30px}\n  #hand .card .art .ai{top:50%;width:100%;height:auto;transform:translate(-50%,-50%)}\n  #tray{position:relative}\n  #info{position:absolute;left:50%;bottom:calc(100% + 9px);transform:translateX(-50%);max-width:calc(100% + 16px);padding:0 8px;border-radius:9px;background:#0b0d09d0;pointer-events:none;z-index:2}\n  #info:empty{display:none}\n}\n/* a phone on its side: the map at full height on the left, the strip and the tray on the right */\n@media (orientation:landscape) and (max-height:540px){\n  #app:has(> #battle:not([hidden])){max-width:none}\n  #battle{display:grid;grid-template-columns:minmax(min(70vh,calc(100% - 330px)),1fr) minmax(320px,380px);grid-template-rows:auto minmax(0,1fr);grid-template-areas:\"stage top\" \"stage tray\";column-gap:10px}\n  #top{grid-area:top} #stage{grid-area:stage} #tray{grid-area:tray;align-self:end}\n}\n\n/* ---------- title, mission list, briefing, overlays ---------- */\n#title{justify-content:space-between;background:#12140f url(battle/assets/title.jpg?v=44d3bbdf) center/cover no-repeat;border-radius:10px;padding:22px 16px 16px;position:relative;overflow:hidden} /* HB H3 */\n#title::before{content:\"\";position:absolute;inset:0;background:linear-gradient(#0b0d09c0,#0b0d0900 36%,#0b0d0900 56%,#0b0d09e6);pointer-events:none}\n#title>*{position:relative}\n#title h1{font-size:50px;line-height:.92}\n#title .tag{font-size:17px;color:#e2dccb;margin-top:6px}\n#title .tb{display:flex;flex-direction:column;gap:9px}\n#title .ghost{background:#191d17d8}\n.ghost.amber{color:var(--amber);border-color:var(--amber);background:var(--panel2)}\n.ghost small,.go small{display:block;font-family:var(--body);font-size:12px;letter-spacing:0;text-transform:none;font-weight:500;color:var(--muted)}\n.ghost:disabled{opacity:.6}\n.mh{flex:none;border-radius:10px;padding:14px 14px 12px;background:linear-gradient(90deg,#191d17f5 40%,#191d1780),#191d17 url(battle/assets/banner.jpg?v=44d3bbdf) right center/cover} /* HB H3 */\n.mh h1{font-size:28px;line-height:1}\n.mh h1 span{color:var(--amber)}\n.mh .sub{margin-top:4px;font-size:14px}\n.ch{font-size:16px;color:var(--amber);margin:6px 2px 0;display:flex;justify-content:space-between;align-items:baseline}\n.ch small{font-family:var(--body);text-transform:none;letter-spacing:0;color:var(--muted);font-size:13px;font-weight:500}\n.mis{display:grid;grid-template-columns:1fr auto;gap:2px 10px;text-align:left;background:var(--panel);border:1.5px solid var(--line);border-radius:9px;padding:10px 12px;min-height:56px}\n.mis b{font-family:var(--display);font-size:19px;font-weight:700;letter-spacing:.02em;text-transform:uppercase}\n.mis i{font-style:normal;font-family:var(--display);font-weight:600;color:var(--amber);align-self:center;text-transform:uppercase;letter-spacing:.04em}\n.mis span{grid-column:1/-1;color:var(--muted);font-size:13.5px}\n.mis span.stars{grid-column:auto;color:var(--amber);font-size:15px}\n.mis.done{border-color:#4d6b3c}\n.mis.next{border-color:var(--amber);box-shadow:0 0 0 1px var(--amber) inset}\n.mis:disabled{opacity:.5}\n.foot{flex:none;display:flex;gap:8px}\n.foot>*{flex:1}\n.foot .go{flex:2}\n.cmdr{display:flex;gap:12px;align-items:center;background:var(--panel);border:1.5px solid var(--line);border-radius:9px;padding:10px}\n.cmdr .face{flex:none;width:58px;height:58px;border-radius:50%;background:#000 url(battle/assets/cmd.jpg?v=44d3bbdf) 0 0/200% 100%;border:2px solid var(--blue)} /* HB H3 */\n.cmdr p{font-size:15.5px;line-height:1.35}\n.meet{display:flex;gap:10px;align-items:center;background:#2c2220;border:1.5px solid #6b3a33;border-radius:9px;padding:8px}\n.meet .art{flex:none;position:relative;overflow:hidden;width:84px;aspect-ratio:16/9;border-radius:5px}\n.meet p{font-size:14.5px}\n.meet b{color:#ff9c8c;font-family:var(--display);text-transform:uppercase;letter-spacing:.04em}\n.meet.rew{background:#22301f;border-color:#4d6b3c}\n.meet.rew b{color:var(--ok)}\n.pick{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}\n.pick.sp2{grid-template-columns:repeat(4,1fr)}\n.pick .card{min-height:70px}\n.pick .card.on{border-color:var(--blue);background:#22344d}\n.pick .card:disabled{opacity:1}\n.pick .card.spc .nm{white-space:normal;font-size:12.5px}\n.small{font-size:13px}\n.bnote{flex:none;text-align:center}\n/* overlays */\n/* the box is centred by its auto margins, so a box taller than the screen starts at the top and scrolls */\n#ov{position:absolute;inset:0;z-index:40;display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;overscroll-behavior:contain;padding:calc(var(--sat) + 16px) 16px calc(var(--sab) + 16px);background:#0b0d09c4}\n#ov.win{background:linear-gradient(#0d100b70,#0d100bd0),#0d100b url(battle/assets/res_win.jpg?v=44d3bbdf) center/cover} /* HB H3 */\n#ov.loss{background:linear-gradient(#0d100b70,#0d100bd0),#0d100b url(battle/assets/res_loss.jpg?v=44d3bbdf) center/cover} /* HB H3 */\n#ov .box{width:min(100%,360px);margin:auto;display:flex;flex-direction:column;gap:10px;background:#191d17e8;border:1.5px solid var(--line);border-radius:12px;padding:18px 16px;text-align:center}\n#ov h2{font-size:38px;line-height:1}\n#ov h2.ok{color:var(--ok)} #ov h2.bad{color:var(--red)} #ov h2.amb{color:var(--amber)}\n#ov .res .stars{font-size:34px;letter-spacing:.1em}\n#ov .res p{font-size:16px}\n#ov .btns{display:flex;flex-direction:column;gap:8px;margin-top:4px}\n#ov .meet{text-align:left}\n\n/* The radio panel (notes/battle/SPEC.md 3.1, H12): absolutely placed inside #tray, so the canvas and every other box\n   keep their place; the veil covers #stage. Sizes at the phone sizes: SPEC 3.2; heights by state: SPEC 3.3. The bottom\n   corners are square: at round ones the amber edges of the tray's cards showed (X69 for the order card, X75 for every panel). */\n#tray{position:relative}\n#tray.rad #info{visibility:hidden}\n#rveil{position:absolute;inset:0;background:rgba(11,13,9,.2);z-index:10}\n#rveil[hidden],#radio[hidden]{display:none}\n#radio{position:absolute;left:0;right:0;bottom:0;min-height:100%;max-height:calc(100% + 45vh);overflow-y:auto;\n  z-index:20;display:flex;flex-direction:column;box-sizing:border-box;padding:6px 8px;border:0;border-radius:10px 10px 0 0;\n  background:var(--panel);box-shadow:0 -2px 0 var(--line);color:var(--fg);animation:rin .12s ease-out}\n@keyframes rin{from{transform:translateY(12px);opacity:0}}\n#radio .rintro{margin:0 0 4px;font:500 13px/16px var(--body);color:var(--muted)}\n#radio .rh{display:flex;align-items:center;gap:8px;min-height:56px}\n#radio .rq{flex:1;min-width:0;font:600 15px/1.2 var(--body)}\n#radio .rhe{font-family:var(--he,\"Frank Ruhl Libre\",serif);font-weight:700;font-size:26px;line-height:1.2;direction:rtl;white-space:nowrap}\n#radio .rtr{font:500 13px/16px var(--body);color:var(--muted)}\n#radio .rmean{font:700 18px/1.2 var(--body)}\n#rrep{flex:none;width:44px;height:44px}\n#radio .rt{height:16px;display:flex;align-items:center}\n#radio .rbar{flex:1;height:4px;background:var(--line);border-radius:2px;overflow:hidden}\n#radio .rbar i{display:block;height:100%;background:var(--amber)}\n#radio .rbar.red i{background:var(--red)}\n#radio .rs{font:600 13px/16px var(--body)}\n#radio .ra{flex:1 0 50px;display:flex;gap:6px}\n.rb{flex:1 1 0;min-width:0;min-height:50px;padding:4px 6px;border-radius:8px;border:1px solid var(--line);\n  background:var(--panel2);color:var(--fg);font:600 15px/1.15 var(--body);text-transform:none;letter-spacing:0;\n  overflow-wrap:normal;word-break:normal;white-space:normal}\n.rb.sm{font-size:13px}\n.rb.em{font-size:34px;line-height:1}\n/* the English word under a picture: a picture never stands alone */\n.rb small{display:block;margin-top:2px;font:600 13px/1.1 var(--body)} .rb.sm small{font-size:11px}\n.rb.ok{background:#2f4a22;border-color:var(--ok)} .rb.no{background:#4a2420;border-color:var(--red)}\n#rgot{min-height:44px;width:100%}\n/* The memory card (SPEC 2.8, A-B3): row 2 \"tr \u00b7 meaning\" 14 px, row 3 the hook 13 px with its hot parts bold amber,\n   row 4 Got it (44 px, full width) with a 2 px drain bar. The panel grows upward (SPEC 3.3). */\n#radio .rcard{display:flex;flex-direction:column}\n#radio .rtm{margin:2px 0 0;font:500 14px/18px var(--body)}\n#radio .rhook{margin:2px 0 4px;font:400 13px/16px var(--body);color:var(--muted)}\n#radio .rhook .hot{font-weight:700;color:var(--amber)}\n#rgot{padding:4px 14px;font-size:18px}\n#radio .rgbar{height:2px;margin-top:2px;background:var(--line);border-radius:1px;overflow:hidden}\n#radio .rgbar i{display:block;height:100%;background:var(--amber)}\n/* Answer labels sit in an inner block span, so the fit rule (SPEC 3.4) can count their lines (height / font size). */\n.rb>span{display:block}\n/* The voice-dead card (SPEC 2.11): the status line, the Hebrew, \"tr \u00b7 meaning\", Got it (about 130 px, SPEC 3.3). */\n#radio .rdead .rs{margin:0 0 2px}\n#radio .rdead .rh{min-height:40px}\n/* The briefing's radio block (SPEC 1.5, 3.5): p.sub.small lines; the one offer is a .ghost (46 px), full width. */\n.rbrief{display:flex;flex-direction:column;gap:6px}\n.rbrief .ghost{width:100%}\n/* The result's radio block (SPEC 6.4, 3.5): its lines, then the practice chips (min 44 px tall; Hebrew 20 px, the\n   meaning 14 px and a speaker glyph), two per row at 360 px; the box scrolls inside #ov. */\n#ov .rres{display:flex;flex-direction:column;gap:6px}\n#ov .rres .rline{font-size:15px;line-height:1.3}\n.rchips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}\n/* A chip is a 2-column grid: the Hebrew over the meaning, the speaker beside both (A-B4 fix C1). Its flex basis is\n   its one-line width (auto = max-content), at least half the row and at most all of it: two short chips share a row;\n   a chip whose Hebrew or meaning does not fit on one line in half the row takes the full row, so nothing is squeezed\n   or broken inside a word. Measured over the app's 2,500 words: no chip taller than 68 px at 320x568, no Hebrew\n   outside its chip (no single word is wider than a full row). */\n.rchip{flex:1 1 auto;min-width:calc(50% - 3px);max-width:100%;min-height:44px;display:grid;grid-template-columns:1fr auto;\n  align-items:center;justify-items:center;column-gap:6px;row-gap:0;text-align:center;\n  padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--panel2);color:var(--fg);text-transform:none;letter-spacing:0}\n.rchip .rche{grid-column:1;grid-row:1;max-width:100%;font-family:var(--he,\"Frank Ruhl Libre\",serif);font-weight:700;font-size:20px;line-height:1.2;direction:rtl;white-space:normal;overflow-wrap:break-word}\n.rchip .rcm{grid-column:1;grid-row:2;max-width:100%;font:500 14px/1.2 var(--body);white-space:normal;overflow-wrap:break-word}\n/* the speaker sign with its word \"hear\" under it: one narrow column, so the Hebrew and the meaning keep their room */\n.rchip .rcs{grid-column:2;grid-row:1 / span 2;font-size:14px;line-height:1.1;display:flex;flex-direction:column;align-items:center;gap:1px}\n.rchip .rcs small{font:600 11px/1.1 var(--body)}\n@media (prefers-reduced-motion:reduce){#radio{animation:none}}\n@media (orientation:portrait) and (max-height:640px){#radio .rh{min-height:44px} #radio .rhe{font-size:22px} .rb.em{font-size:26px;padding:2px 6px} .rb.em small{margin-top:1px}}\n\n/* The fun layer's styles (notes/battle/SPEC-FUN.md 15.3, patch H15): the order's 3 points (#hqmk .mk), the combo chip\n   (#combo), the HQ meter ring around the commander portrait (#top .pw), the order lines in the radio panel, the daily\n   block and medal pips on Battle home, the capped order card and the result's sticky buttons. A new file with no TD\n   original: joined after 40-radio.css by name order. Step A-F-B5 (the first build that shows the daily block) added\n   its place at the top of the list and its pressed look. */\n#hqmk{position:absolute;inset:0;z-index:15;pointer-events:none}\n#hqmk[hidden],#combo[hidden]{display:none}\n.mk{position:absolute;width:44px;height:44px;margin:0;padding:0;border-radius:50%;border:2px solid var(--amber);\n  background:rgba(11,13,9,.78);color:var(--fg);font-size:26px;line-height:40px;text-align:center;pointer-events:auto;\n  box-shadow:0 0 0 3px rgba(11,13,9,.35);animation:mkp 1.2s ease-in-out infinite}\n@keyframes mkp{50%{box-shadow:0 0 0 7px rgba(232,177,74,.25)}}\n.mk.ok{border-color:var(--ok);background:#2f4a22;animation:none} .mk.no{border-color:var(--red);background:#4a2420;animation:none}\n.mk:disabled{opacity:1}\n.mk span{white-space:nowrap} .mk .two{font-size:15px;letter-spacing:-.5px}\n/* the word of the picture (hqWords in 61-hq.js says where it stands): a dark plate, part of the button, so a tap on the word counts too */\n.mk small{position:absolute;left:0;top:-19px;white-space:nowrap;padding:0 6px;border-radius:8px;background:rgba(11,13,9,.88);color:var(--fg);font:700 14px/17px var(--display);letter-spacing:.02em}\n.mk.ok small{background:#2f4a22} .mk.no small{background:#4a2420}\n.mk small::after{content:\"\";position:absolute;left:var(--lx,0);top:var(--ly,0);width:var(--lw,0);height:var(--lh,0);background:var(--amber)}   /* the line from a word that stands off to its own point */\n.mk.ok small::after{background:var(--ok)} .mk.no small::after{background:var(--red)}\n#stage.ord #banner,#stage.ord #tip,#stage.ord #combo{visibility:hidden}\n#combo{position:absolute;top:8px;right:8px;z-index:11;min-width:44px;height:26px;box-sizing:border-box;\n  padding:0 8px;border-radius:13px;border:1.5px solid var(--line);background:#101309d9;color:var(--fg);\n  font:700 18px/23px var(--display);text-align:center}\n#combo .he{font-size:13px;font-weight:600;line-height:0} #combo .he bdi{font-size:18px}   /* \"5 in a row\" in Hebrew */\n#combo.hot{border-color:var(--amber);color:var(--amber)}\n#combo::before{content:\"\";position:absolute;inset:-8px 0 -10px -8px}   /* 44 px high for a finger: a tap says what the chip means; nothing to the right, where the bump would push it past the edge */\n#combo.bump{animation:cbump .16s ease-out}\n@keyframes cbump{50%{transform:scale(1.15)}}\n/* On phones up to 389 px wide the chip (up to 57 px, 8 px from the edge) lies over the end of a long banner (\"Heavy vehicle\n   stopped\" by 25 px at 320, T97, T97b). While it shows, the banner is centred in the room left of it (X69, A-F-B6). */\n@media (max-width:389px){#stage:has(#combo:not([hidden])) #banner{left:calc(50% - 32px)} #combo{padding:0 6px}}\n/* A phone on its side (20-battle.css) draws the map 210 to 270 px wide: no room beside the chip for most banners. While it\n   shows, the banner stands below it (X75), and a tip below the banner. */\n@media (orientation:landscape) and (max-height:540px){#stage:has(#combo:not([hidden])) #banner{left:50%;top:40px} #stage:has(#combo:not([hidden])) #tip{top:78px}}\n#top .pw{position:relative;display:flex;flex:none;width:30px;height:30px} /* display:flex: the portrait inside (an <i>, sized as a flex item by 20-battle.css) keeps its 30 px box */\n#top .pwr{position:absolute;left:0;top:0;width:30px;height:30px;overflow:visible;pointer-events:none} /* the 38 px ring is painted 4 px outside the portrait's box, but its box is the portrait's own: nothing scrolls sideways (A-F-B4) */\n#top .pwr .seg{fill:none;stroke:var(--line);stroke-width:3;stroke-linecap:round}\n#top .pwr .seg.on{stroke:var(--amber)}\n#top .pw.full .pwr{animation:pwp 1s ease-in-out infinite}\n@keyframes pwp{50%{opacity:.55}}\n#top .pw.off .pwr{display:none}\n/* up to 340 px there is no room for the commander, but the tips speak of the meter around them: both stand there small as long as the meter counts (X78) */\n@media (max-width:340px){#top .pw.off{display:none} #top .mid{gap:6px} #top .wave{font-size:18px}\n  #top .pw,#top .pwr,#top .pw .post{width:18px;height:18px} #top .pw .post{display:block;border-width:1px} #top .pwr .seg{stroke-width:4}}\n#radio .rord{margin:0;align-self:center;font:600 15px/18px var(--body);color:var(--fg)}\n#radio .rhe.hq{font-size:22px;white-space:normal}\n#radio .rnote{margin:2px 0 0;font:500 13px/16px var(--body);color:var(--muted)}\n/* the daily block (\u00a71.2): the TD's .mis look (30-screens.css:18-21), amber border; not a .mis, so the TD's .mis loop never binds it (CR2) */\n.dly{display:grid;grid-template-columns:1fr auto;gap:2px 10px;width:100%;text-align:left;background:var(--panel);color:var(--fg);\n  border:1.5px solid var(--amber);border-radius:9px;padding:10px 12px;min-height:56px}\n.dly b{font-family:var(--display);font-size:19px;font-weight:700;letter-spacing:.02em;text-transform:uppercase}\n.dly i{font-style:normal;font-family:var(--display);font-weight:600;color:var(--amber);align-self:center;text-transform:uppercase;letter-spacing:.04em}\n.dly>span{grid-column:1/-1;color:var(--muted);font-size:13.5px}\n/* The daily block stays in view at the top of the mission list (X66). Battle home scrolls the next mission into the middle\n   (SPEC 1.4), which carried the block, the first thing in the list, out of view for every player with 3 to 11 missions won.\n   It sticks only where the list is tall enough to show it and the next mission clear of each other: not at 320x568, not on\n   a phone on its side. The band of the page's colour under it is the list's own 10 px gap, so no row touches it.\n   A mission reached with the keyboard is scrolled clear of the block, not under it (X68): scroll-padding-top is the tallest\n   block (Hebrew with its English: 100 px; 135 px where a run of days takes a second row, up to 400 px wide), its band (10 px)\n   and the focus ring (4 px, 00-base.css), and 2 px more. */\n@media (min-height:600px){.dly{position:sticky;top:0;z-index:2;box-shadow:0 10px 0 var(--bg)} #camp .scroll{scroll-padding-top:116px}}\n@media (min-height:600px) and (max-width:400px){#camp .scroll{scroll-padding-top:151px}}\n/* pressed, it answers as a mission row does (50-look.css gives .mis this and has no rule for .dly); a repaint, no box changes */\n.dly{transition:transform .06s,filter .12s}\n.dly:active{transform:translateY(1px);filter:brightness(1.12)}\n.mis i .md{display:inline-flex;flex-direction:column;align-items:center;gap:1px;margin-left:6px;font-style:normal;line-height:1;vertical-align:middle}\n.mis i .md small{font:600 12px/1 var(--display);letter-spacing:.02em;color:var(--fg)}\n/* the order card under its cap (\u00a72.9, \u00a715.2): it scrolls inside #radio (SPEC's overflow-y:auto); Got it and its drain bar\n   stay on screen. The button's shadow fades the text that scrolls under it, so the last row keeps 10 px clear of it: the\n   half-strength line (AFB4-C7) and, on a right answer, the meaning. Its second shadow covers the panel's 6 px below the\n   button, where the scrolled text showed again: 14 px deep, so that its round corners (8 px) end below the panel. The\n   drain bar sticks 2 px under the button, above that shadow. The panel's bottom corners are square (40-radio.css). */\n#radio.hqc #rgot{position:sticky;bottom:0;z-index:1;margin-top:10px;box-shadow:0 -6px 6px var(--panel),0 14px 0 #20261e}\n#radio.hqc .rgbar{position:sticky;bottom:-4px;z-index:2}\n/* the result's buttons stay in view (\u00a71.5, P11): #ov scrolls (30-screens.css:48), the buttons stick to its bottom: to the\n   screen's own edge, past #ov's bottom padding, where a cut line of the result showed below the last button. Their bar is\n   opaque, so none shows through it either, and has the round corners of the box's inside: 12 px less its 1.5 px border (X69) */\n#ov .res .btns{position:sticky;bottom:calc(-16px - var(--sab));z-index:1;margin:4px -16px -18px;padding:10px 16px calc(var(--sab) + 18px);\n  background:#191d17;border-top:1px solid var(--line);border-radius:0 0 10.5px 10.5px}\n/* on a low screen (a small phone, a phone on its side) the quiet buttons stand side by side under the amber one: four rows of\n   them hid the medal, the rank and the stars (X78) */\n@media (max-height:760px){#ov .res .btns{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding-top:8px}\n  #ov .res .btns .go{grid-column:1/-1} #ov .res .btns .ghost{min-width:0;padding:4px 2px;font-size:13px;letter-spacing:0}}\n/* on its side there is width and no height: the buttons are a column of their own at the right, the result reads beside them (X78) */\n@media (orientation:landscape) and (max-height:540px){#ov .box.res{width:min(100%,640px);display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:0 14px;align-content:start}\n  #ov .box.res>*{grid-column:1;margin-top:7px} #ov .box.res>h2{margin-top:0}\n  #ov .box.res>.btns{grid-column:2;grid-row:1/span 14;align-self:start;display:flex;gap:8px;position:sticky;top:0;bottom:auto;margin:0;padding:0;background:none;border:0;border-radius:0}\n  #ov .res .btns .ghost{padding:8px 14px;font-size:inherit}}\n.meet.rv{border-style:dashed}\n@media (prefers-reduced-motion:reduce){.mk,#combo.bump,#top .pw.full .pwr{animation:none} .dly{transition:none} .dly:active{transform:none}}\n\n/* Hebrew-first Battle (notes/battle/SPEC-HEB.md \u00a7L8). Copied verbatim to battle/src/css/45-heb.css (loaded after\n   40-radio.css). Measured by notes/battle/heb/shots.js at 360x640, 375x667, 390x844 and 430x932. */\n:host{--heb:\"Rubik\",\"Barlow\",system-ui,-apple-system,\"Segoe UI\",sans-serif;--hew:\"Frank Ruhl Libre\",\"Rubik\",serif}\n/* one Hebrew phrase = one span with dir=\"rtl\" (UA style: unicode-bidi isolate); numbers inside it are <bdi> */\n.he{font-family:var(--heb);font-weight:500;letter-spacing:0;text-transform:none;font-synthesis:none;font-variant-numeric:normal}\nh1 .he,h2 .he,b .he,strong .he,button .he,#banner .he,#wv .he,.nm .he,.sn .he,.mis i .he,#tip .he,.rq .he{font-weight:600}\n.he bdi{font-family:var(--display);font-weight:700;letter-spacing:0;font-variant-numeric:tabular-nums}\np .he bdi,.gl bdi,.rs .he bdi{font-family:var(--body);font-weight:600}\n/* the English gloss under (block) or after (.i) the Hebrew; data-l: 0 full, 1 fading, 2 faint (\u00a7L4.1) */\n.gl{display:block;font:500 12px/14px var(--body);letter-spacing:0;text-transform:none;color:var(--muted);white-space:normal}\n.gl.i{display:inline;font-size:inherit;line-height:inherit;white-space:inherit}\n.gl[data-l=\"1\"]{opacity:.55}\n.gl[data-l=\"2\"]{opacity:.3}\np .gl,.cmdr .gl,.meet .gl,#tip .gl,.rbrief .gl{font-size:13px;line-height:17px}\n#go .gl,.mis i .gl,#banner .gl,.rq .gl{font-size:10.5px;line-height:12px}\n.go:not(.busy):not(:disabled) .gl{color:#3b3420}\n#banner .gl{color:#e2dccb;font-weight:500}\n#banner .he{font-size:19px;line-height:24px}\n/* a banner has two rows now, the Hebrew and its English: the tip stands below both (T112) */\n#tip{top:58px}\n@media (max-width:350px) and (orientation:portrait){#banner:has(.gl){top:3px;padding-top:2px;padding-bottom:2px}}   /* clear of the heavy vehicle's arrow on the smallest phones (T87) */\n@media (orientation:landscape) and (max-height:540px){#stage:has(#combo:not([hidden])) #tip{top:90px}}\n/* tight boxes keep their TD height: the Hebrew line may not grow them (line-height 0: the strut alone sets the line; the\n   ink of the points may pass the line box, so these two boxes stop clipping; every name fits its card, T-HEB-2) */\n.card .nm .he,.sp .sn .he{font-size:1.06em;line-height:0}\n.card .nm,.sp .sn{overflow:visible}\n#top .pts{flex-direction:row-reverse}   /* \"20 \u05e0\u05b0\u05e7\u05d5\u05bc\u05d3\u05bc\u05d5\u05b9\u05ea\" reads number first, right to left */\n#top .wave .he{font-size:18px}\n#go .he{display:block;line-height:22px}\n#go .he[data-k=\"nextwave\"],#go .he[data-k=\"held\"]{font-size:15px;white-space:nowrap}   /* the two longest: on two lines the first made the tray taller and the map jumped between the waves */\n@media (max-width:350px),(max-height:350px){#go .he[data-k=\"nextwave\"],#go .he[data-k=\"held\"]{font-size:13px}}\n#go .he,#go .gl,#go bdi{pointer-events:none}   /* the countdown re-renders them each second: a press lands on the button (\u00a7L4.4) */\n#insp .who b .he{line-height:17px}\n#insp .who b{padding-bottom:3px;margin-bottom:-3px}   /* this box cuts off what is too wide; the points under the letters stay whole */\n#insp .ia b .he{line-height:15px}\n#info .gl.i{color:var(--muted)}\n#info .he{font-weight:600;color:var(--fg)}\n/* a long line there (an enemy's name and what it does) takes two rows, over the map's edge: nothing is cut off, and the map stays where it is */\n#info.long{height:36px;margin-top:-18px;white-space:normal;position:relative;z-index:2;border-radius:9px;background:#0b0d09e6;pointer-events:none}\n@media (orientation:portrait) and (max-height:640px){#info.long{position:absolute;margin-top:0;width:calc(100% + 16px);max-width:none}}\n/* the radio in Hebrew (\u00a7L6) */\n#radio .rq .he{font-size:17px;line-height:22px}\n.rb.hw{font:700 20px/25px var(--hew);direction:rtl;unicode-bidi:isolate;text-transform:none;letter-spacing:0}\n.rb.hw.sm{font-size:16px;line-height:20px}\n#radio .rs .gl.i{font-weight:500;color:var(--muted)}\n/* while a call is open no gloss outside the radio panel shows, and no peek: a game word may be the asked word (\u00a7L6.8) */\n#app.hcall .gl,#app.hcall #peek{visibility:hidden}\n#app.hcall #radio .gl{visibility:visible}\n#app.hcall .he.ask{visibility:hidden}   /* the asked word, wherever it shows outside the radio: top bar, banner (\u00a7L6.8) */\n/* meaning on demand (\u00a7L4.4): no selection, no callout, no double-tap zoom on anything that peeks */\n[data-k],button{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}\n/* a hold: hehold on the pressed thing is the clock (58-heb.js waits for its end), hebar draws the bar on a layer of its own, so the button keeps its colours */\n.hold{animation:hehold .45s linear forwards}\n@keyframes hehold{from{--hh:0}to{--hh:1}}\nbutton.hold:not(.dly){position:relative}   /* the bar's frame; the daily block has its own place already (sticky) and must keep it */\nbutton.hold:not(:disabled)::after{content:\"\";position:absolute;left:6px;right:6px;bottom:2px;height:3px;border-radius:2px;background:var(--amber);transform-origin:0 50%;\n  pointer-events:none;animation:hebar .45s linear forwards}\n@keyframes hebar{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n.go.hold:not(:disabled)::after,#insp .ia.up.hold:not(:disabled)::after{background:#1b1a12}   /* gold buttons: the bar in their text colour */\n#peek{position:absolute;z-index:40;max-width:min(300px,calc(100% - 20px));padding:8px 12px 9px;border-radius:10px;background:#101309f4;\n  border:1.5px solid var(--amber);box-shadow:0 6px 18px #000a;pointer-events:none;animation:hepeek 4s linear forwards}\n@keyframes hepeek{0%{opacity:0}4%,90%{opacity:1}to{opacity:0}}\n#peek .ph{display:block;font:600 24px/30px var(--heb);direction:rtl;unicode-bidi:isolate;text-align:left}\n#peek .pt{display:block;font:500 13px/16px var(--body);color:var(--muted)}\n#peek .pe{display:block;font:600 15px/19px var(--body);color:var(--fg)}\n#peek .pd{display:block;font:500 13px/17px var(--body);color:var(--muted);margin-top:2px}\n/* headings: the Hebrew in the heading's own colour, a mission's or map's name in amber */\n.mh h1 .he{color:var(--fg)} .mh h1 .he b{color:var(--amber);font-weight:inherit} .mh h1 .gl{color:var(--muted)}\n.mh h1 .gl.i{font-size:15px;line-height:18px}\n.ch .gl.i{font-size:13px;color:var(--muted)}\n/* a row of the lists: .mis span (30-screens.css) makes every span small and grey, so the name and the tag say their own */\n.mis b .he{font-size:19px;line-height:24px;color:var(--fg)}\n.mis i .he{font-size:16px;line-height:20px;color:var(--amber)}\n.mis .gl{font-size:12.5px;line-height:15px;letter-spacing:0;color:var(--muted)}\n.mis i .gl{text-align:center}\n.foot .ghost small .he{font-size:12.5px} .foot .ghost small .gl{font-size:10.5px;line-height:12px}\n/* the mission of the day (.dly, 41-hq.css); a medal's word under its sign; the lines and lesson texts of a briefing's blocks */\n.dly b .he{font-size:19px;line-height:24px} .dly i .he{font-size:16px;line-height:20px} .dly>span .he{font-size:15px;line-height:20px;color:var(--fg)}\n.dly .gl{font-size:12.5px;line-height:15px;letter-spacing:0} .dly i .gl{text-align:center}\n.mis i .md .he{font-size:13px;line-height:15px;color:var(--fg)} .mis i .md .gl{font-size:10.5px;line-height:12px}\n.meet .l2,.meet .les{display:block;margin-top:3px} .meet .les{font:500 13.5px/17px var(--body);color:var(--fg)}\n/* Battle home: the help row; the Game words list (\u00a7L7.3) */\n.hrow{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}\n.hrow .ghost{min-height:44px;padding:5px 8px;font-size:16px;line-height:1.15}\n#ov .gw{text-align:left;max-height:calc(100% - 20px);overflow-y:auto;overscroll-behavior:contain;scroll-padding:40px 0 96px}   /* the keyboard's place is never under the heading or Close */\n/* the way out stays in view, and so does the name of the group that is being read */\n#ov .gw .btns{position:sticky;bottom:-18px;z-index:2;margin:4px -16px -18px;padding:10px 16px 18px;background:#191d17;border-top:1px solid var(--line)}\n.gwh{flex:none;position:sticky;top:-18px;z-index:1;margin:8px -16px 0;padding:8px 16px 5px;background:#191d17;border-bottom:1px solid var(--line);\n  font:700 14px/18px var(--display);letter-spacing:.04em;text-transform:uppercase;color:var(--amber);text-align:left}\n.gw .gwtip{flex:none;margin:0 0 6px;font:500 13px/17px var(--body);color:var(--fg)}   /* the peek tip, always (HL-3) */\n.gwr{flex:none;display:grid;grid-template-columns:minmax(0,1fr) 44px;align-items:center;gap:6px;width:100%;min-height:44px;padding:3px 0 3px 2px;\n  background:none;border:0;border-bottom:1px solid var(--line);text-align:left;color:var(--fg)}\n.gwr .ph{font:600 20px/26px var(--heb);direction:rtl;unicode-bidi:isolate}\n.gwr .pt{font:500 12px/15px var(--body);color:var(--muted)}\n.gwr .pe{font:500 14px/17px var(--body)}\n.gwr .ok{color:var(--ok);font-weight:700}\n.gwr .spk{width:44px;height:44px;display:grid;place-items:center;align-content:center;padding:0;background:var(--panel);border:1.5px solid var(--line);border-radius:8px;color:var(--fg)}\n.gwr .spk small{font:500 11px/13px var(--body);color:var(--muted)}\n@media (orientation:portrait) and (max-height:640px){#go .he{line-height:20px} #banner .he{font-size:17px;line-height:21px} #radio .rord .gl{font-size:12px;line-height:15px}}\n/* the bar of a chosen unit is never taller than the cards' row, so choosing one does not move the map. A hurt unit has three buttons: then the upgrade says its name and its\n   price, and what it brings stands in the hint line (T-HEB-2) */\n#insp .ia{min-width:44px}\n#insp .acts:has(.rep:not([hidden])):has(.sell) .up .hf{display:none}\n@media (max-width:400px){#insp .ia b .he{font-size:13px;line-height:14px} #insp .ia.up{flex:1.5}}\n@media (max-width:370px){#insp .ia b .he{font-size:12.5px}}\n@media (max-width:350px){#insp .ia b .he{font-size:12px;line-height:13.5px} #insp .ia.up{flex:1.7}}\n@media (orientation:portrait) and (max-height:640px){#insp .who{gap:1px} #insp .ia{padding-top:2px;padding-bottom:2px;gap:0}}\n/* room for the points under a big title */\n#ov h2 .gl:not(.i){margin-top:4px}\n\n/* SPEC-FUN in Hebrew (\u00a7L11.3): the order instruction row fills the answer row; the one-line status drops its gloss */\n#radio .rord{flex:1;margin:0;display:flex;flex-direction:column;justify-content:center;min-width:0}\n#radio .rord .he{align-self:flex-start;font-size:15px;line-height:19px;font-weight:600}\n#radio .rs{min-width:0;white-space:nowrap;overflow:hidden}\n#radio .rs.nogl .gl{display:none}\n.cmdr .les{display:block;margin-top:4px;font:500 13px/17px var(--body);color:var(--fg)}   /* the brief: a lesson line (HL-15) */\n/* the result on low screens: on a phone on its side the English stands beside its Hebrew, on one row; on a short phone the lines stand closer (T117) */\n@media (orientation:landscape) and (max-height:540px){#ov .box.res .gl:not(.i){display:inline;margin-left:8px} #ov .res .btns .gl:not(.i){display:block;margin-left:0}\n  #ov .box.res>*{margin-top:5px} #ov .box.res .rres>*{margin-top:3px} #ov .res .stars{line-height:36px} #ov .box.res .meet{padding-top:5px;padding-bottom:5px}}\n@media (orientation:portrait) and (max-height:660px){#ov .box.res{gap:6px} #ov .box.res .rres{gap:4px}}\n@media (orientation:portrait) and (max-height:624px){#ov .box.res{padding-top:8px;gap:4px} #ov .box.res>h2 .he{line-height:36px} #ov .box.res>h2 .gl{margin-top:4px} #ov .res .stars{font-size:28px;line-height:32px} #ov .box.res .rres{gap:3px} #ov .box.res .rres>*{margin-top:0} #ov .box.res .meet{padding-top:4px;padding-bottom:4px}\n  #ov .res .rline .he,#ov .res>p .he{line-height:19px} #ov .res .rline .gl,#ov .res>p .gl{line-height:14px;font-size:12.5px}}\n@media (orientation:portrait) and (max-height:566px){#ov:has(.box.res){padding-top:calc(var(--sat) + 6px)}}\n@media (orientation:landscape) and (max-height:340px){#ov{padding-top:calc(var(--sat) + 6px)} #ov .box.res{padding-top:8px;grid-template-columns:minmax(0,1fr) 164px} #ov .res .btns .go{font-size:20px} #ov .box.res .gl:not(.i){font-size:12px;margin-left:5px} #ov .res .btns .gl:not(.i){margin-left:0}}\n\n/* The look layer's styles (step G4, notes/battle/SPEC-LOOK.md): depth, light and press feedback for the screens and\n   buttons. This sheet is joined last and only repaints. No rule here gives a box another size or place: no padding,\n   border width, margin, font size or line height (battle/tests/layout.js measures the boxes). A pressed button moves\n   1 px by a transform, which changes no layout. */\n\n/* ---- buttons */\n.go{background:linear-gradient(180deg,#f4cb62 0%,#e6b545 46%,#cc992c 100%);box-shadow:inset 0 1px 0 #fff3c4b3,inset 0 -2px 0 #8d6a1acc,0 4px 12px #0008;text-shadow:0 1px 0 #ffe7a180;transition:transform .06s,filter .12s}\n.go:active{transform:translateY(1px);filter:brightness(.93)}\n.go:disabled,#go.busy{box-shadow:inset 0 1px 0 #ffffff0d;text-shadow:none;filter:none;transform:none}\n.ghost{background:linear-gradient(180deg,#2d3429,#21271f);box-shadow:inset 0 1px 0 #ffffff14,0 3px 10px #0006;transition:transform .06s,filter .12s}\n.ghost:active{transform:translateY(1px);filter:brightness(1.18)}\n.ghost.amber{background:linear-gradient(180deg,#3a3524,#2a291e);box-shadow:inset 0 1px 0 #ffe7a11f,0 0 14px #e6b54526,0 3px 10px #0006}\n.ghost:disabled{box-shadow:none;transform:none;filter:none}\n.ib{background:linear-gradient(180deg,#2d3429,#21271f);box-shadow:inset 0 1px 0 #ffffff14,0 2px 8px #0006;transition:transform .06s,filter .12s}\n.ib:active{transform:translateY(1px);filter:brightness(1.18)}\n.ib.on{box-shadow:inset 0 1px 0 #ffe7a11f,0 0 12px #e6b54533,0 2px 8px #0006}\n\n/* ---- the mission list and the briefing */\n.mis{background:linear-gradient(180deg,#293127,#1f251d);box-shadow:inset 0 1px 0 #ffffff0f,0 3px 10px #0005;transition:transform .06s,filter .12s}\n.mis:active{transform:translateY(1px);filter:brightness(1.12)}\n.mis.done{background:linear-gradient(180deg,#273526,#1e281d)}\n.mis.next{box-shadow:0 0 0 1px var(--amber) inset,0 0 18px #e6b54538,0 3px 10px #0005}\n.mis:disabled{box-shadow:none;transform:none;filter:none}\n.stars{text-shadow:0 0 8px #e6b54566}\n.stars s{text-shadow:none}\n.cmdr{background:linear-gradient(180deg,#293127,#1f251d);box-shadow:inset 0 1px 0 #ffffff0f,0 3px 10px #0005}\n.cmdr .face{box-shadow:0 0 0 2px #0b0d09,0 0 12px #5b9bf066}\n.meet{box-shadow:inset 0 1px 0 #ffffff0d,0 3px 10px #0005}\n.card{background:linear-gradient(180deg,#293127,#20261e);box-shadow:inset 0 1px 0 #ffffff12,0 2px 8px #0006}\n.card.sel{box-shadow:0 0 0 1.5px var(--amber) inset,0 0 14px #e6b54547,0 6px 14px #000a}\n.pick .card.on{background:linear-gradient(180deg,#27405f,#1f3049);box-shadow:inset 0 1px 0 #ffffff1c,0 0 12px #5b9bf04d,0 2px 8px #0006}\n.card .cost{box-shadow:0 1px 4px #0009}\n\n/* ---- the battle screen */\ncanvas#cv{box-shadow:0 0 0 1px #000a,0 0 0 3px #2b3227,0 0 0 4px #000a,0 12px 28px #000b}\n#top .pts em{text-shadow:0 0 10px #8fc46a55}\n#top .pts em.mid{text-shadow:0 0 10px #e6b54566}\n#top .pts em.low{text-shadow:0 0 12px #e0604f88}\n#banner{background:linear-gradient(180deg,#333b2ef2,#252b21f2);box-shadow:inset 0 1px 0 #ffffff17,0 6px 18px #000a}\n#banner.bad{background:linear-gradient(180deg,#bd4334f2,#93301ff2);box-shadow:inset 0 1px 0 #ffffff2e,0 0 18px #e0604f66,0 6px 18px #000a}\n#banner.good{background:linear-gradient(180deg,#467c3af2,#33602af2);box-shadow:inset 0 1px 0 #ffffff2e,0 0 18px #8fc46a59,0 6px 18px #000a}\n.sp{box-shadow:inset 0 1px 0 #ffffff12,0 2px 8px #0006}\n.sp.none{box-shadow:none}\n.sp.ready{box-shadow:inset 0 1px 0 #ffffff12,0 0 12px #8fc46a59,0 2px 8px #0006}\n.sp.armed{box-shadow:0 0 0 1.5px var(--amber) inset,0 0 14px #e6b54566,0 2px 8px #0006}\n#supply .pips b{background:linear-gradient(180deg,#f6d27a,#e6b545 55%,#c9962b)}\n#insp .ia{box-shadow:inset 0 1px 0 #ffffff12,0 2px 8px #0006}\n#insp .ia.up{background:linear-gradient(180deg,#f4cb62,#e6b545 46%,#cc992c);box-shadow:inset 0 1px 0 #fff3c4b3,inset 0 -2px 0 #8d6a1acc,0 3px 10px #0008}\n#insp .ia:disabled{box-shadow:none}\n\n/* ---- the radio: the panel and its answers (the buttons a player presses most) */\n#radio{background:linear-gradient(180deg,#2b3227,#20261e);box-shadow:0 -2px 0 var(--line),inset 0 1px 0 #ffffff12,0 -12px 28px #000a}\n.rb{background:linear-gradient(180deg,#384133,#2a3126);box-shadow:inset 0 1px 0 #ffffff1a,0 2px 0 #11150e,0 5px 12px #0008;transition:transform .06s,filter .12s}\n.rb:active{transform:translateY(1px);filter:brightness(1.15)}\n.rb.ok{background:linear-gradient(180deg,#3d5e2c,#2b4520);box-shadow:inset 0 1px 0 #ffffff24,0 0 16px #8fc46a73,0 2px 0 #11150e}\n.rb.no{background:linear-gradient(180deg,#60302a,#43211d);box-shadow:inset 0 1px 0 #ffffff1c,0 0 14px #e0604f66,0 2px 0 #11150e}\n#radio .rbar i{background:linear-gradient(90deg,#c9962b,#f6d27a);box-shadow:0 0 8px #e6b54580}\n#radio .rbar.red i{background:linear-gradient(90deg,#b8402f,#f07a68);box-shadow:0 0 8px #e0604f80}\n.rchip{background:linear-gradient(180deg,#343c2f,#2a3126);box-shadow:inset 0 1px 0 #ffffff14,0 2px 8px #0006}\n\n/* ---- the result and the other boxes over the game */\n#ov .box{background:linear-gradient(180deg,#20251df2,#171b15f2);box-shadow:inset 0 1px 0 #ffffff12,0 18px 50px #000c;animation:lookin .22s ease-out}\n@keyframes lookin{from{opacity:0}}\n#ov.win .box{border-color:#4d6b3c;box-shadow:inset 0 1px 0 #ffffff12,0 0 36px #8fc46a33,0 18px 50px #000c}\n#ov.loss .box{border-color:#6b3a33;box-shadow:inset 0 1px 0 #ffffff12,0 0 36px #e0604f33,0 18px 50px #000c}\n#ov h2.ok{text-shadow:0 0 18px #8fc46a80}\n#ov h2.bad{text-shadow:0 0 18px #e0604f80}\n#ov h2.amb{text-shadow:0 0 18px #e6b54580}\n#ov .res .stars{text-shadow:0 0 14px #e6b545a6}\n\n@media (prefers-reduced-motion:reduce){\n  #ov .box{animation:none}\n  .go,.ghost,.ib,.mis,.rb{transition:none}\n  .go:active,.ghost:active,.ib:active,.mis:active,.rb:active{transform:none}\n}\n", TD_BODY = "<div id=\"app\">\n  <section id=\"load\">\n    <h1><span class=\"he\" lang=\"he\" dir=\"rtl\" data-k=\"south\" data-e=\"Southern Front\">\u05d4\u05b7\u05d7\u05b2\u05d6\u05b4\u05d9\u05ea \u05d4\u05b7\u05d3\u05b0\u05bc\u05e8\u05d5\u05b9\u05de\u05b4\u05d9\u05ea</span><span class=\"gl\">Southern Front</span></h1> <!-- HB L18: Hebrew first; it is shown before any count is read, so its English never fades -->\n    <p class=\"sub\"><span class=\"he\" lang=\"he\" dir=\"rtl\" data-k=\"holdline\" data-e=\"Hold the Line\">\u05dc\u05b0\u05d4\u05b7\u05d7\u05b0\u05d6\u05b4\u05d9\u05e7 \u05de\u05b7\u05e2\u05b2\u05de\u05b8\u05d3</span><span class=\"gl i\"> \u00b7 Hold the Line</span></p> <!-- HB L18 -->\n    <div class=\"bar-wrap\"><i id=\"loadbar\"></i></div>\n    <button class=\"ghost\" id=\"lclose\" style=\"margin-top:14px;min-width:160px\"><span class=\"he\" lang=\"he\" dir=\"rtl\" data-k=\"close\" data-e=\"Close\">\u05dc\u05b4\u05e1\u05b0\u05d2\u05bc\u05d5\u05b9\u05e8</span><span class=\"gl\">Close</span></button> <!-- HB H10 L18: leave while the art loads -->\n  </section>\n  <section id=\"title\" hidden></section>\n  <section id=\"camp\" hidden></section>\n  <section id=\"brief\" hidden></section>\n  <section id=\"battle\" hidden>\n    <div id=\"top\"></div>\n    <div id=\"stage\">\n      <canvas id=\"cv\"></canvas>\n      <div id=\"banner\" hidden></div>\n      <div id=\"tip\" hidden></div>\n      <div id=\"rveil\" hidden></div> <!-- HB H10: the radio veil over the map -->\n      <div id=\"hqmk\" hidden></div><div id=\"combo\" hidden role=\"img\"></div> <!-- HB H18: the 3 points of an HQ order and the combo chip (SPEC-FUN 2.3, 4) -->\n    </div>\n    <div id=\"tray\"></div>\n  </section>\n  <div id=\"ov\" hidden></div>\n</div>\n";
const HEB_T = {"battle":["\u05e7\u05b0\u05e8\u05b8\u05d1","KRAV","battle","title",0,0,0,0,0],"missions":["\u05de\u05b0\u05e9\u05b4\u05c2\u05d9\u05de\u05d5\u05b9\u05ea","me-si-MOT","missions","nav",0,0,0,0,0],"mission":["\u05de\u05b0\u05e9\u05b4\u05c2\u05d9\u05de\u05b8\u05d4","me-si-MA","mission","title","s053",0,0,0,0],"mission_n":["\u05de\u05b0\u05e9\u05b4\u05c2\u05d9\u05de\u05b8\u05d4 {n}","me-si-MA","mission {n}","banner","s053","\u05de\u05b0\u05e9\u05b4\u05c2\u05d9\u05de\u05b8\u05d4",0,0,0],"stars":["\u05db\u05bc\u05d5\u05b9\u05db\u05b8\u05d1\u05b4\u05d9\u05dd","ko-kha-VIM","stars","label",0,0,0,0,0],"holdline":["\u05dc\u05b0\u05d4\u05b7\u05d7\u05b0\u05d6\u05b4\u05d9\u05e7 \u05de\u05b7\u05e2\u05b2\u05de\u05b8\u05d3","le-hakh-ZIK ma-a-MAD","hold the line (hold out)","title",0,0,0,0,0],"endless":["\u05d2\u05b7\u05bc\u05dc\u05b4\u05bc\u05d9\u05dd \u05d1\u05b0\u05bc\u05dc\u05b4\u05d9 \u05e1\u05d5\u05b9\u05e3","ga-LIM bli SOF","waves without end","line",0,0,0,0,0],"farms":["\u05d7\u05b7\u05d5\u05bc\u05d5\u05b9\u05ea \u05d4\u05b7\u05d2\u05b0\u05bc\u05d1\u05d5\u05bc\u05dc","kha-VOT ha-GVUL","border farms","map",0,0,0,0,0],"industry":["\u05d0\u05b5\u05d6\u05d5\u05b9\u05e8 \u05d4\u05b7\u05ea\u05b7\u05bc\u05e2\u05b2\u05e9\u05b4\u05c2\u05d9\u05b8\u05bc\u05d4","e-ZOR ha-ta-a-si-YA","industrial zone","map",0,0,0,0,0],"camp":["\u05d4\u05b7\u05de\u05b7\u05bc\u05d7\u05b2\u05e0\u05b6\u05d4","ha-ma-kha-NE","the camp","map",0,0,0,0,0],"ruins":["\u05d4\u05b7\u05d4\u05b2\u05e8\u05b4\u05d9\u05e1\u05d5\u05b9\u05ea","ha-ha-ri-SOT","the ruins","map",0,0,0,0,0],"m1":["\u05de\u05b7\u05d2\u05b8\u05bc\u05e2 \u05e8\u05b4\u05d0\u05e9\u05c1\u05d5\u05b9\u05df","ma-GA ri-SHON","first contact","mission",0,0,0,0,0],"m2":["\u05d0\u05b5\u05e9\u05c1 \u05d7\u05d5\u05b9\u05d6\u05b6\u05e8\u05b6\u05ea","ESH kho-ZE-ret","return fire","mission",0,0,0,0,0],"m3":["\u05e6\u05b6\u05d1\u05b7\u05e2 \u05d0\u05b8\u05d3\u05d5\u05b9\u05dd","TZE-va a-DOM","red alert (lit. color red)","mission",0,0,0,0,0],"m4":["\u05e4\u05b4\u05bc\u05e8\u05b0\u05e6\u05b8\u05d4","pir-TZA","breach","mission",0,0,0,0,0],"m5":["\u05e4\u05b0\u05bc\u05dc\u05b8\u05d3\u05b8\u05d4 \u05d1\u05b7\u05bc\u05db\u05b0\u05bc\u05d1\u05b4\u05d9\u05e9\u05c1","pla-DA ba-KVISH","steel on the road","mission",0,0,0,0,0],"m6":["\u05de\u05b4\u05ea\u05b7\u05bc\u05d7\u05b7\u05ea \u05dc\u05b8\u05d0\u05b2\u05d3\u05b8\u05de\u05b8\u05d4","mi-TA-khat la-a-da-MA","under the ground","mission",0,0,0,0,0],"m7":["\u05e2\u05b5\u05d9\u05e0\u05b7\u05d9\u05b4\u05dd \u05d1\u05b7\u05bc\u05e9\u05b8\u05bc\u05c1\u05de\u05b7\u05d9\u05b4\u05dd","ei-NA-yim ba-sha-MA-yim","eyes in the sky","mission",0,0,0,0,0],"m8":["\u05d1\u05b0\u05bc\u05dc\u05b4\u05d9 \u05d3\u05b6\u05bc\u05e8\u05b6\u05da\u05b0 \u05d7\u05b2\u05d6\u05b8\u05e8\u05b8\u05d4","bli DE-rekh kha-za-RA","no way back (one-way)","mission",0,0,0,0,0],"m9":["\u05d9\u05b8\u05d3 \u05d0\u05b2\u05e8\u05d5\u05bc\u05db\u05b8\u05bc\u05d4","YAD a-ru-KA","long reach (lit. long arm)","mission",0,0,0,0,0],"ditch":["\u05d4\u05b7\u05ea\u05b0\u05bc\u05e2\u05b8\u05dc\u05b8\u05d4","ha-te-a-LA","the ditch","mission",0,0,0,0,0],"m11":["\u05e6\u05b7\u05d9\u05b8\u05bc\u05d3\u05b5\u05d9 \u05d4\u05b7\u05db\u05b4\u05bc\u05e4\u05b8\u05bc\u05d4","tza-ya-DEI ha-ki-PA","dome hunters","mission",0,0,0,0,0],"south":["\u05d4\u05b7\u05d7\u05b2\u05d6\u05b4\u05d9\u05ea \u05d4\u05b7\u05d3\u05b0\u05bc\u05e8\u05d5\u05b9\u05de\u05b4\u05d9\u05ea","ha-kha-ZIT ha-dro-MIT","the southern front","mission",0,0,0,0,0],"o1":["\u05dc\u05b4\u05d1\u05b0\u05e0\u05d5\u05b9\u05ea \u05d5\u05bc\u05dc\u05b0\u05d4\u05b7\u05d7\u05b0\u05d6\u05b4\u05d9\u05e7","liv-NOT u-le-hakh-ZIK","build and hold","order",0,0,0,0,0],"o2":["\u05dc\u05b0\u05ea\u05b7\u05e7\u05b5\u05bc\u05df \u05e2\u05b2\u05de\u05b8\u05d3\u05d5\u05b9\u05ea","le-ta-KEN a-ma-DOT","repair positions","order",0,0,0,0,0],"o3":["\u05dc\u05b0\u05d4\u05b7\u05e6\u05b4\u05bc\u05d9\u05d1 \u05db\u05b4\u05bc\u05e4\u05b7\u05bc\u05ea \u05d1\u05b7\u05bc\u05e8\u05b0\u05d6\u05b6\u05dc","le-ha-TZIV ki-PAT bar-ZEL","deploy the Iron Dome","order",0,0,0,0,0],"o4":["\u05dc\u05b0\u05d7\u05b7\u05d6\u05b5\u05bc\u05e7 \u05e9\u05b0\u05c1\u05e2\u05b8\u05e8\u05b4\u05d9\u05dd","le-kha-ZEK she-a-RIM","reinforce gates","order",0,0,0,0,0],"o5":["\u05dc\u05b7\u05e2\u05b2\u05e6\u05d5\u05b9\u05e8 \u05e8\u05b0\u05db\u05b8\u05d1\u05b4\u05d9\u05dd","la-a-TZOR re-kha-VIM","stop vehicles","order",0,0,0,0,0],"o6":["\u05dc\u05b0\u05de\u05d5\u05b9\u05d8\u05b5\u05d8 \u05de\u05b4\u05e0\u05b0\u05d4\u05b8\u05e8\u05d5\u05b9\u05ea","le-mo-TET min-ha-ROT","collapse tunnels","order",0,0,0,0,0],"o7":["\u05dc\u05b0\u05d4\u05b7\u05e4\u05b4\u05bc\u05d9\u05dc \u05e8\u05b7\u05d7\u05b0\u05e4\u05b8\u05e0\u05b4\u05d9\u05dd","le-ha-PIL rakh-fa-NIM","shoot down drones","order",0,0,0,0,0],"o8":["\u05dc\u05b4\u05e9\u05b0\u05c1\u05de\u05d5\u05b9\u05e8 \u05e2\u05b7\u05dc \u05d4\u05b7\u05de\u05bc\u05d5\u05bc\u05e6\u05b8\u05bc\u05d1","lish-MOR al ha-mu-TZAV","guard the outpost","order",0,0,0,0,0],"o9":["\u05e6\u05b7\u05dc\u05b8\u05bc\u05e4\u05b4\u05d9\u05dd \u05e7\u05d5\u05b9\u05d3\u05b6\u05dd","tza-la-FIM KO-dem","snipers first","order",0,0,0,0,0],"o10":["\u05dc\u05b4\u05d1\u05b0\u05e0\u05d5\u05b9\u05ea \u05dc\u05b0\u05d9\u05b7\u05d3 \u05d4\u05b7\u05de\u05b7\u05bc\u05e2\u05b2\u05d1\u05b8\u05e8","liv-NOT le-YAD ha-ma-a-VAR","build by the crossing","order",0,0,0,0,0],"o11":["\u05dc\u05b4\u05e9\u05b0\u05c1\u05de\u05d5\u05b9\u05e8 \u05e2\u05b7\u05dc \u05d4\u05b7\u05db\u05b4\u05bc\u05e4\u05b8\u05bc\u05d4","lish-MOR al ha-ki-PA","guard the dome","order",0,0,0,0,0],"start":["\u05dc\u05b0\u05d4\u05b7\u05ea\u05b0\u05d7\u05b4\u05d9\u05dc","le-hat-KHIL","to start","button","b042",0,0,0,0],"resume":["\u05dc\u05b0\u05d4\u05b7\u05de\u05b0\u05e9\u05b4\u05c1\u05d9\u05da\u05b0","le-ham-SHIKH","to continue","button","h005",0,0,0,0],"resume_w":["\u05dc\u05b0\u05d4\u05b7\u05de\u05b0\u05e9\u05b4\u05c1\u05d9\u05da\u05b0 \u05de\u05b4\u05d2\u05b7\u05bc\u05dc {n}","le-ham-SHIKH mi-GAL","to continue from wave {n}","button",0,"\u05dc\u05b0\u05d4\u05b7\u05de\u05b0\u05e9\u05b4\u05c1\u05d9\u05da\u05b0 \u05de\u05b4\u05d2\u05b7\u05bc\u05dc",0,0,0],"close":["\u05dc\u05b4\u05e1\u05b0\u05d2\u05bc\u05d5\u05b9\u05e8","lis-GOR","to close","button","b041",0,0,0,0],"back":["\u05dc\u05b7\u05d7\u05b0\u05d6\u05d5\u05b9\u05e8","lakh-ZOR","to go back","button","b037",0,0,0,0],"over":["\u05de\u05b5\u05d4\u05b7\u05d4\u05b7\u05ea\u05b0\u05d7\u05b8\u05dc\u05b8\u05d4","me-ha-hat-kha-LA","from the beginning","button",0,0,0,0,0],"again":["\u05e2\u05d5\u05b9\u05d3 \u05e4\u05b7\u05bc\u05e2\u05b7\u05dd","OD PA-am","one more time","button","i010",0,0,0,0],"pick":["\u05dc\u05b4\u05d1\u05b0\u05d7\u05d5\u05b9\u05e8 \u05e7\u05b0\u05dc\u05b8\u05e4\u05b4\u05d9\u05dd","liv-KHOR kla-FIM","to choose cards","button",0,0,0,0,0],"repair":["\u05dc\u05b0\u05ea\u05b7\u05e7\u05b5\u05bc\u05df","le-ta-KEN","to fix","button","b079",0,0,0,0],"sell":["\u05dc\u05b4\u05de\u05b0\u05db\u05bc\u05d5\u05b9\u05e8","lim-KOR","to sell","button","b021",0,0,0,0],"collapse":["\u05dc\u05b0\u05de\u05d5\u05b9\u05d8\u05b5\u05d8","le-mo-TET","to collapse (bring down)","button",0,0,0,0,0],"leave":["\u05dc\u05b8\u05e6\u05b5\u05d0\u05ea","la-TZET","to go out","button","b038",0,0,0,0],"skip":["\u05dc\u05b0\u05d3\u05b7\u05dc\u05b5\u05bc\u05d2","le-da-LEG","to skip","button",0,0,0,0,0],"gotit":["\u05d4\u05b5\u05d1\u05b7\u05e0\u05b0\u05ea\u05b4\u05bc\u05d9","he-VAN-ti","I understood","button","zb015",0,0,0,0],"check":["\u05dc\u05b4\u05d1\u05b0\u05d3\u05bc\u05d5\u05b9\u05e7 \u05de\u05b4\u05dc\u05b4\u05bc\u05d9\u05dd","liv-DOK mi-LIM","to check words","button",0,0,0,0,0],"learn2":["\u05dc\u05b4\u05dc\u05b0\u05de\u05d5\u05b9\u05d3 \u05de\u05b4\u05dc\u05b4\u05bc\u05d9\u05dd","lil-MOD mi-LIM","to learn words","button",0,0,0,0,0],"learn1":["\u05dc\u05b4\u05dc\u05b0\u05de\u05d5\u05b9\u05d3 \u05de\u05b4\u05dc\u05b8\u05bc\u05d4","lil-MOD mi-LA","to learn a word","button",0,0,0,0,0],"practice":["\u05dc\u05b0\u05ea\u05b7\u05e8\u05b0\u05d2\u05b5\u05bc\u05dc","le-tar-GEL","to practice","label","t020",0,0,0,0],"maps":["\u05de\u05b7\u05e4\u05bc\u05d5\u05b9\u05ea","ma-POT","maps","nav",0,0,0,0,0],"nextmis":["\u05d4\u05b7\u05de\u05b0\u05bc\u05e9\u05b4\u05c2\u05d9\u05de\u05b8\u05d4 \u05d4\u05b7\u05d1\u05b8\u05bc\u05d0\u05b8\u05d4","ha-me-si-MA ha-ba-A","the next mission","nav",0,0,0,0,0],"words":["\u05de\u05b4\u05dc\u05bc\u05d5\u05b9\u05ea \u05e7\u05b0\u05e8\u05b8\u05d1","mi-LOT KRAV","battle words","nav",0,0,0,0,0],"nexttag":["\u05d4\u05b7\u05d1\u05b8\u05bc\u05d0\u05b8\u05d4","ha-ba-A","the next one (f)","label",0,0,0,0,0],"locked":["\u05e0\u05b0\u05e2\u05d5\u05bc\u05dc\u05b8\u05d4","ne-u-LA","locked (f)","label",0,0,0,0,0],"winfirst":["\u05d0\u05b7\u05d7\u05b2\u05e8\u05b5\u05d9 \u05de\u05b0\u05e9\u05b4\u05c2\u05d9\u05de\u05b8\u05d4 {n}","a-kha-REI me-si-MA","after mission {n}","line",0,"\u05d0\u05b7\u05d7\u05b2\u05e8\u05b5\u05d9 \u05de\u05b0\u05e9\u05b4\u05c2\u05d9\u05de\u05b8\u05d4",0,0,0],"best":["\u05e9\u05b4\u05c2\u05d9\u05d0","SI","record (best)","label",0,0,0,0,0],"norec":["\u05e2\u05d5\u05b9\u05d3 \u05d0\u05b5\u05d9\u05df \u05e9\u05b4\u05c2\u05d9\u05d0","od ein SI","no record yet","label",0,0,0,0,0],"allcards":["\u05db\u05b8\u05bc\u05dc \u05d4\u05b7\u05e7\u05b0\u05bc\u05dc\u05b8\u05e4\u05b4\u05d9\u05dd","kol ha-kla-FIM","all the cards","line",0,0,0,0,0],"new":["\u05d7\u05b8\u05d3\u05b8\u05e9\u05c1","kha-DASH","new","label","e005",0,0,0,0],"cards":["\u05e7\u05b0\u05dc\u05b8\u05e4\u05b4\u05d9\u05dd","kla-FIM","cards","label","t103",0,0,0,0],"fixed":["\u05e7\u05b0\u05d1\u05d5\u05bc\u05e2\u05b4\u05d9\u05dd","kvu-IM","fixed (set)","label",0,0,0,0,0],"specials":["\u05e1\u05b4\u05d9\u05bc\u05d5\u05bc\u05e2\u05b7","si-YU-a","support (specials)","label",0,0,0,0,0],"dragbuild":["\u05dc\u05b4\u05d2\u05b0\u05e8\u05d5\u05b9\u05e8 \u05d5\u05b0\u05dc\u05b4\u05d1\u05b0\u05e0\u05d5\u05b9\u05ea","lig-ROR ve-liv-NOT","drag and build","line",0,0,0,0,0],"onlyover":["\u05e8\u05b7\u05e7 \u05de\u05b5\u05d4\u05b7\u05d4\u05b7\u05ea\u05b0\u05d7\u05b8\u05dc\u05b8\u05d4","rak me-ha-hat-kha-LA","only from the beginning","line",0,0,0,0,0],"wavesn":["{n} \u05d2\u05b7\u05bc\u05dc\u05b4\u05bc\u05d9\u05dd","ga-LIM","{n} waves","label",0,"\u05d2\u05b7\u05bc\u05dc\u05b4\u05bc\u05d9\u05dd","wave1",0,0],"wave1":["\u05d2\u05b7\u05bc\u05dc \u05d0\u05b6\u05d7\u05b8\u05d3","GAL e-KHAD","one wave","label",0,0,0,0,0],"heldn":["\u05d4\u05b6\u05d7\u05b0\u05d6\u05b7\u05e7\u05b0\u05e0\u05d5\u05bc \u05de\u05b7\u05e2\u05b2\u05de\u05b8\u05d3 {n} \u05d2\u05b7\u05bc\u05dc\u05b4\u05bc\u05d9\u05dd","hekh-ZAK-nu ma-a-MAD ga-LIM","we held out {n} waves","line",0,"\u05d4\u05b6\u05d7\u05b0\u05d6\u05b7\u05e7\u05b0\u05e0\u05d5\u05bc \u05de\u05b7\u05e2\u05b2\u05de\u05b8\u05d3","held1","wavesn",0],"held1":["\u05d4\u05b6\u05d7\u05b0\u05d6\u05b7\u05e7\u05b0\u05e0\u05d5\u05bc \u05de\u05b7\u05e2\u05b2\u05de\u05b8\u05d3 \u05d2\u05b7\u05bc\u05dc \u05d0\u05b6\u05d7\u05b8\u05d3","hekh-ZAK-nu ma-a-MAD GAL e-KHAD","we held out one wave","line",0,0,0,0,0],"wave":["\u05d2\u05b7\u05bc\u05dc","GAL","wave","hud","v009",0,0,0,0],"points":["\u05e0\u05b0\u05e7\u05d5\u05bc\u05d3\u05bc\u05d5\u05b9\u05ea","ne-ku-DOT","points","hud",0,0,0,0,0],"nextwave":["\u05d4\u05b7\u05d2\u05b7\u05bc\u05dc \u05d4\u05b7\u05d1\u05b8\u05bc\u05d0 \u05d1\u05b0\u05bc\u05e2\u05d5\u05b9\u05d3 {n}","ha-GAL ha-BA be-OD","the next wave in {n}","hud",0,"\u05d4\u05b7\u05d2\u05b7\u05bc\u05dc \u05d4\u05b7\u05d1\u05b8\u05bc\u05d0 \u05d1\u05b0\u05bc\u05e2\u05d5\u05b9\u05d3",0,0,0],"left":["\u05e0\u05b4\u05e9\u05b0\u05c1\u05d0\u05b2\u05e8\u05d5\u05bc {n}","nish-a-RU","{n} left","hud",0,"\u05e0\u05b4\u05e9\u05b0\u05c1\u05d0\u05b2\u05e8\u05d5\u05bc","left1",0,0],"left1":["\u05e0\u05b4\u05e9\u05b0\u05c1\u05d0\u05b7\u05e8 \u05d0\u05b6\u05d7\u05b8\u05d3","nish-AR e-KHAD","one left","hud",0,0,0,0,0],"ptsleft":["\u05e0\u05b4\u05e9\u05b0\u05c1\u05d0\u05b2\u05e8\u05d5\u05bc {n} \u05e0\u05b0\u05e7\u05d5\u05bc\u05d3\u05bc\u05d5\u05b9\u05ea","nish-a-RU ne-ku-DOT","{n} points left","line",0,"\u05e0\u05b4\u05e9\u05b0\u05c1\u05d0\u05b2\u05e8\u05d5\u05bc \u05e0\u05b0\u05e7\u05d5\u05bc\u05d3\u05bc\u05d5\u05b9\u05ea","ptsleft1",0,0],"ptsleft1":["\u05e0\u05b4\u05e9\u05b0\u05c1\u05d0\u05b2\u05e8\u05b8\u05d4 \u05e0\u05b0\u05e7\u05d5\u05bc\u05d3\u05b8\u05bc\u05d4 \u05d0\u05b7\u05d7\u05b7\u05ea","nish-a-RA ne-ku-DA a-KHAT","one point left","line",0,0,0,0,0],"held":["\u05d4\u05b6\u05d7\u05b0\u05d6\u05b7\u05e7\u05b0\u05e0\u05d5\u05bc \u05de\u05b7\u05e2\u05b2\u05de\u05b8\u05d3","hekh-ZAK-nu ma-a-MAD","we held out","hud",0,0,0,0,0],"won":["\u05e0\u05b4\u05e6\u05b7\u05bc\u05d7\u05b0\u05e0\u05d5\u05bc","ni-TZAKH-nu","we won","banner",0,0,0,0,0],"lost":["\u05d4\u05b4\u05e4\u05b0\u05e1\u05b7\u05d3\u05b0\u05e0\u05d5\u05bc","hif-SAD-nu","we lost","banner",0,0,0,0,0],"end":["\u05e1\u05d5\u05b9\u05e3","SOF","end","banner","x017",0,0,0,0],"paused":["\u05d4\u05b7\u05e4\u05b0\u05e1\u05b8\u05e7\u05b8\u05d4","haf-sa-KA","break (pause)","title","s030",0,0,0,0],"w1":["\u05d2\u05b7\u05bc\u05dc \u05e8\u05b4\u05d0\u05e9\u05c1\u05d5\u05b9\u05df","GAL ri-SHON","first wave","banner",0,0,0,0,0],"w2":["\u05d2\u05b7\u05bc\u05dc \u05e9\u05b5\u05c1\u05e0\u05b4\u05d9","GAL she-NI","second wave","banner",0,0,0,0,0],"w3":["\u05d2\u05b7\u05bc\u05dc \u05e9\u05b0\u05c1\u05dc\u05b4\u05d9\u05e9\u05b4\u05c1\u05d9","GAL shli-SHI","third wave","banner",0,0,0,0,0],"w4":["\u05d2\u05b7\u05bc\u05dc \u05e8\u05b0\u05d1\u05b4\u05d9\u05e2\u05b4\u05d9","GAL re-vi-I","fourth wave","banner",0,0,0,0,0],"w5":["\u05d2\u05b7\u05bc\u05dc \u05d7\u05b2\u05de\u05b4\u05d9\u05e9\u05b4\u05c1\u05d9","GAL kha-mi-SHI","fifth wave","banner",0,0,0,0,0],"w6":["\u05d2\u05b7\u05bc\u05dc \u05e9\u05b4\u05c1\u05e9\u05b4\u05bc\u05c1\u05d9","GAL shi-SHI","sixth wave","banner",0,0,0,0,0],"w7":["\u05d2\u05b7\u05bc\u05dc \u05e9\u05b0\u05c1\u05d1\u05b4\u05d9\u05e2\u05b4\u05d9","GAL shvi-I","seventh wave","banner",0,0,0,0,0],"w8":["\u05d2\u05b7\u05bc\u05dc \u05e9\u05b0\u05c1\u05de\u05b4\u05d9\u05e0\u05b4\u05d9","GAL shmi-NI","eighth wave","banner",0,0,0,0,0],"w9":["\u05d2\u05b7\u05bc\u05dc \u05ea\u05b0\u05bc\u05e9\u05b4\u05c1\u05d9\u05e2\u05b4\u05d9","GAL tshi-I","ninth wave","banner",0,0,0,0,0],"w10":["\u05d2\u05b7\u05bc\u05dc \u05e2\u05b2\u05e9\u05b4\u05c2\u05d9\u05e8\u05b4\u05d9","GAL a-si-RI","tenth wave","banner",0,0,0,0,0],"wlast":["\u05d2\u05b7\u05bc\u05dc \u05d0\u05b7\u05d7\u05b2\u05e8\u05d5\u05b9\u05df","GAL a-kha-RON","last wave","banner",0,0,0,0,0],"wnew":["\u05d2\u05b7\u05bc\u05dc \u05d7\u05b8\u05d3\u05b8\u05e9\u05c1","GAL kha-DASH","a new wave","banner",0,0,0,0,0],"cleared":["\u05d4\u05b7\u05d2\u05b7\u05bc\u05dc \u05e0\u05b4\u05d2\u05b0\u05de\u05b7\u05e8","ha-GAL nig-MAR","the wave is over","banner",0,0,0,0,0],"rockets":["\u05e8\u05b8\u05e7\u05b5\u05d8\u05d5\u05b9\u05ea","ra-ke-TOT","rockets","banner",0,0,0,0,0],"gatew":["\u05e9\u05b7\u05c1\u05e2\u05b7\u05e8 \u05de\u05b7\u05e2\u05b2\u05e8\u05b8\u05d1\u05b4\u05d9","SHA-ar ma-a-ra-VI","west gate","label",0,0,0,0,0],"gatec":["\u05e9\u05b7\u05c1\u05e2\u05b7\u05e8 \u05d0\u05b6\u05de\u05b0\u05e6\u05b8\u05e2\u05b4\u05d9","SHA-ar em-tza-I","middle gate","label",0,0,0,0,0],"gatee":["\u05e9\u05b7\u05c1\u05e2\u05b7\u05e8 \u05de\u05b4\u05d6\u05b0\u05e8\u05b8\u05d7\u05b4\u05d9","SHA-ar miz-ra-KHI","east gate","label",0,0,0,0,0],"downw":["\u05d4\u05b7\u05e9\u05b7\u05bc\u05c1\u05e2\u05b7\u05e8 \u05d4\u05b7\u05de\u05b7\u05bc\u05e2\u05b2\u05e8\u05b8\u05d1\u05b4\u05d9 \u05e0\u05b8\u05e4\u05b7\u05dc","ha-SHA-ar ha-ma-a-ra-VI na-FAL","the west gate fell","banner",0,0,0,0,0],"downc":["\u05d4\u05b7\u05e9\u05b7\u05bc\u05c1\u05e2\u05b7\u05e8 \u05d4\u05b8\u05d0\u05b6\u05de\u05b0\u05e6\u05b8\u05e2\u05b4\u05d9 \u05e0\u05b8\u05e4\u05b7\u05dc","ha-SHA-ar ha-em-tza-I na-FAL","the middle gate fell","banner",0,0,0,0,0],"downe":["\u05d4\u05b7\u05e9\u05b7\u05bc\u05c1\u05e2\u05b7\u05e8 \u05d4\u05b7\u05de\u05b4\u05bc\u05d6\u05b0\u05e8\u05b8\u05d7\u05b4\u05d9 \u05e0\u05b8\u05e4\u05b7\u05dc","ha-SHA-ar ha-miz-ra-KHI na-FAL","the east gate fell","banner",0,0,0,0,0],"fixw":["\u05d4\u05b7\u05e9\u05b7\u05bc\u05c1\u05e2\u05b7\u05e8 \u05d4\u05b7\u05de\u05b7\u05bc\u05e2\u05b2\u05e8\u05b8\u05d1\u05b4\u05d9 \u05ea\u05bc\u05d5\u05bc\u05e7\u05b7\u05bc\u05df","ha-SHA-ar ha-ma-a-ra-VI tu-KAN","the west gate was fixed","banner",0,0,0,0,0],"fixc":["\u05d4\u05b7\u05e9\u05b7\u05bc\u05c1\u05e2\u05b7\u05e8 \u05d4\u05b8\u05d0\u05b6\u05de\u05b0\u05e6\u05b8\u05e2\u05b4\u05d9 \u05ea\u05bc\u05d5\u05bc\u05e7\u05b7\u05bc\u05df","ha-SHA-ar ha-em-tza-I tu-KAN","the middle gate was fixed","banner",0,0,0,0,0],"fixe":["\u05d4\u05b7\u05e9\u05b7\u05bc\u05c1\u05e2\u05b7\u05e8 \u05d4\u05b7\u05de\u05b4\u05bc\u05d6\u05b0\u05e8\u05b8\u05d7\u05b4\u05d9 \u05ea\u05bc\u05d5\u05bc\u05e7\u05b7\u05bc\u05df","ha-SHA-ar ha-miz-ra-KHI tu-KAN","the east gate was fixed","banner",0,0,0,0,0],"fell":["\u05e0\u05b8\u05e4\u05b7\u05dc","na-FAL","fell (is down)","status",0,0,0,0,0],"fixedv":["\u05ea\u05bc\u05d5\u05bc\u05e7\u05b7\u05bc\u05df","tu-KAN","was fixed","status",0,0,0,0,0],"poslost":["\u05e2\u05b6\u05de\u05b0\u05d3\u05b8\u05bc\u05d4 \u05e0\u05b8\u05e4\u05b0\u05dc\u05b8\u05d4","em-DA naf-LA","a position fell","banner",0,0,0,0,0],"teamlost":["\u05e6\u05b6\u05d5\u05b6\u05ea \u05d4\u05b7\u05d4\u05b7\u05e0\u05b0\u05d3\u05b8\u05bc\u05e1\u05b8\u05d4 \u05e0\u05b4\u05e4\u05b0\u05d2\u05b7\u05bc\u05e2","TZE-vet ha-han-da-SA nif-GA","the engineer team was hit","banner",0,0,0,0,0],"digging":["\u05d7\u05d5\u05b9\u05e4\u05b0\u05e8\u05b4\u05d9\u05dd","khof-RIM","digging","banner",0,0,0,0,0],"tunopen":["\u05de\u05b4\u05e0\u05b0\u05d4\u05b8\u05e8\u05b8\u05d4 \u05e0\u05b4\u05e4\u05b0\u05ea\u05b0\u05bc\u05d7\u05b8\u05d4","min-ha-RA nif-te-KHA","a tunnel opened","banner",0,0,0,0,0],"tundown":["\u05de\u05b4\u05e0\u05b0\u05d4\u05b8\u05e8\u05b8\u05d4 \u05e7\u05b8\u05e8\u05b0\u05e1\u05b8\u05d4","min-ha-RA kar-SA","a tunnel collapsed","banner",0,0,0,0,0],"spready":["\u05e1\u05b4\u05d9\u05bc\u05d5\u05bc\u05e2\u05b7 \u05de\u05d5\u05bc\u05db\u05b8\u05df","si-YU-a mu-KHAN","support is ready","banner",0,0,0,0,0],"rifles":["\u05e8\u05d5\u05b9\u05d1\u05b8\u05d0\u05b4\u05d9\u05dd","ro-va-IM","riflemen","unit",0,0,0,0,0],"negev":["\u05e0\u05b6\u05d2\u05b6\u05d1","NE-gev","Negev (machine gun; also the desert)","unit",0,0,0,0,0],"sniper":["\u05e6\u05b7\u05dc\u05b8\u05bc\u05e3","tza-LAF","sniper","unit",0,0,0,0,0],"spike":["\u05e1\u05b0\u05e4\u05b7\u05bc\u05d9\u05d9\u05e7","SPAIK","Spike (missile)","unit",0,0,0,0,0],"mortar":["\u05de\u05b7\u05e8\u05b0\u05d2\u05b5\u05bc\u05de\u05b8\u05d4","mar-ge-MA","mortar","unit",0,0,0,0,0],"dome":["\u05db\u05b4\u05bc\u05e4\u05b8\u05bc\u05d4","ki-PA","dome (the same word as kippah)","unit",0,0,0,0,0],"irondome":["\u05db\u05b4\u05bc\u05e4\u05b7\u05bc\u05ea \u05d1\u05b7\u05bc\u05e8\u05b0\u05d6\u05b6\u05dc","ki-PAT bar-ZEL","Iron Dome (lit. dome of iron)","unit",0,0,0,0,0],"merkava":["\u05de\u05b6\u05e8\u05b0\u05db\u05b8\u05bc\u05d1\u05b8\u05d4","mer-ka-VA","Merkava (lit. chariot)","unit",0,0,0,0,0],"dogs":["\u05db\u05b0\u05bc\u05dc\u05b8\u05d1\u05b4\u05d9\u05dd","kla-VIM","dogs","unit",0,0,0,0,0],"eng2":["\u05e6\u05b6\u05d5\u05b6\u05ea \u05d4\u05b7\u05e0\u05b0\u05d3\u05b8\u05bc\u05e1\u05b8\u05d4 \u05e9\u05b5\u05c1\u05e0\u05b4\u05d9","TZE-vet han-da-SA she-NI","a second engineer team","unit",0,0,0,0,0],"arty":["\u05ea\u05bc\u05d5\u05b9\u05ea\u05b8\u05d7\u05b4\u05d9\u05dd","to-ta-KHIM","artillery (cannons)","special",0,0,0,0,0],"drone":["\u05e8\u05b7\u05d7\u05b0\u05e4\u05b8\u05df","rakh-FAN","drone (quadcopter)","foe",0,0,0,0,1],"uav":["\u05db\u05b7\u05bc\u05d8\u05b0\u05d1\u05b7\u05bc\u05f4\u05dd","kat-BAM","armed drone (UAV)","special",0,0,0,0,0],"heli":["\u05de\u05b7\u05e1\u05bc\u05d5\u05b9\u05e7","ma-SOK","helicopter","special",0,0,0,0,0],"plane":["\u05de\u05b8\u05d8\u05d5\u05b9\u05e1","ma-TOS","airplane","special","d034",0,0,0,0],"armed":["\u05d7\u05b2\u05de\u05d5\u05bc\u05e9\u05b4\u05c1\u05d9\u05dd","kha-mu-SHIM","armed men (fighters)","foe",0,0,0,0,0],"rpg":["\u05e6\u05b6\u05d5\u05b6\u05ea \u05d0\u05b7\u05e8\u05b0\u05e4\u05b4\u05bc\u05d9\u05d2\u05b4'\u05d9","TZE-vet ar-pi-JI","RPG team","foe",0,0,0,0,0],"kornet":["\u05e6\u05b6\u05d5\u05b6\u05ea \u05e7\u05d5\u05b9\u05e8\u05b0\u05e0\u05b6\u05d8","TZE-vet KOR-net","Kornet team","foe",0,0,0,0,0],"nukhba":["\u05d7\u05d5\u05bc\u05dc\u05b0\u05d9\u05b7\u05ea \u05e0\u05d5\u05bc\u05d7\u05b0\u05d1\u05b8\u05bc\u05d4","khul-YAT NUKH-ba","Nukhba squad","foe",0,0,0,0,0],"mcrew":["\u05e6\u05b6\u05d5\u05b6\u05ea \u05de\u05b7\u05e8\u05b0\u05d2\u05b5\u05bc\u05de\u05b8\u05d4","TZE-vet mar-ge-MA","mortar crew","foe",0,0,0,0,0],"pickup":["\u05d8\u05b6\u05e0\u05b0\u05d3\u05b6\u05bc\u05e8","TEN-der","pickup truck","foe",0,0,0,0,0],"raiders":["\u05e4\u05bc\u05d5\u05b9\u05e9\u05b0\u05c1\u05d8\u05b4\u05d9\u05dd","posh-TIM","raiders","foe",0,0,0,0,0],"oneway":["\u05e8\u05b7\u05d7\u05b0\u05e4\u05b7\u05df \u05e0\u05b6\u05e4\u05b6\u05e5","rakh-FAN NE-fetz","exploding drone (one-way)","foe",0,0,0,0,0],"glider":["\u05d3\u05b0\u05bc\u05d0\u05d5\u05b9\u05df \u05e0\u05b6\u05e4\u05b6\u05e5","de-ON NE-fetz","exploding glider","foe",0,0,0,0,0],"salvos":["\u05de\u05b7\u05d8\u05b7\u05bc\u05d7 \u05e8\u05b8\u05e7\u05b5\u05d8\u05d5\u05b9\u05ea","ma-TAKH ra-ke-TOT","rocket salvo","foe",0,0,0,0,0],"tunnels":["\u05de\u05b4\u05e0\u05b0\u05d4\u05b8\u05e8\u05d5\u05b9\u05ea","min-ha-ROT","tunnels","foe",0,0,0,0,0],"tunnel":["\u05de\u05b4\u05e0\u05b0\u05d4\u05b8\u05e8\u05b8\u05d4","min-ha-RA","tunnel","label","u104",0,0,0,0],"outpost":["\u05de\u05d5\u05bc\u05e6\u05b8\u05bc\u05d1","mu-TZAV","outpost","label",0,0,0,0,0],"minus":["\u05de\u05b4\u05d9\u05e0\u05d5\u05bc\u05e1 \u05e0\u05b0\u05e7\u05d5\u05bc\u05d3\u05b8\u05bc\u05d4","MI-nus ne-ku-DA","minus a point","line",0,0,0,0,0],"upgrade":["\u05e9\u05b4\u05c1\u05d3\u05b0\u05e8\u05d5\u05bc\u05d2","shid-RUG","upgrade","label","s041",0,0,0,0],"maxlvl":["\u05de\u05b7\u05e7\u05b0\u05e1\u05b4\u05d9\u05de\u05d5\u05bc\u05dd","MAK-si-mum","maximum","label",0,0,0,0,0],"health":["\u05d7\u05d5\u05b9\u05d6\u05b6\u05e7","KHO-zek","strength (health)","label",0,0,0,0,0],"concrete":["\u05e7\u05d5\u05bc\u05d1\u05b4\u05bc\u05d9\u05bc\u05d5\u05b9\u05ea \u05d1\u05b6\u05bc\u05d8\u05d5\u05b9\u05df","ku-bi-YOT BE-ton","concrete blocks","upgrade",0,0,0,0,0],"steelg":["\u05e9\u05b7\u05c1\u05e2\u05b7\u05e8 \u05e4\u05b0\u05bc\u05dc\u05b8\u05d3\u05b8\u05d4","SHA-ar pla-DA","steel gate","upgrade",0,0,0,0,0],"sandbags":["\u05e9\u05b7\u05c2\u05e7\u05b5\u05bc\u05d9 \u05d7\u05d5\u05b9\u05dc","sa-KEI KHOL","sandbags","upgrade",0,0,0,0,0],"rifle4":["\u05e8\u05d5\u05b9\u05d1\u05b7\u05d0\u05d9 \u05e8\u05b0\u05d1\u05b4\u05d9\u05e2\u05b4\u05d9","ro-VAI re-vi-I","a fourth rifleman","upgrade",0,0,0,0,0],"beltbox":["\u05d0\u05b7\u05e8\u05b0\u05d2\u05b7\u05bc\u05d6 \u05ea\u05b7\u05bc\u05d7\u05b0\u05de\u05d5\u05b9\u05e9\u05b6\u05c1\u05ea","ar-GAZ takh-MO-shet","ammo box","upgrade",0,0,0,0,0],"bunker":["\u05d1\u05bc\u05d5\u05bc\u05e0\u05b0\u05e7\u05b6\u05e8","BUN-ker","bunker","upgrade",0,0,0,0,0],"spotter":["\u05ea\u05b7\u05bc\u05e6\u05b0\u05e4\u05b4\u05bc\u05d9\u05ea\u05b8\u05df","tatz-pi-TAN","spotter","upgrade",0,0,0,0,0],"camo":["\u05d4\u05b7\u05e1\u05b0\u05d5\u05b8\u05d0\u05b8\u05d4","has-va-A","camouflage","upgrade",0,0,0,0,0],"reload":["\u05d8\u05b0\u05e2\u05b4\u05d9\u05e0\u05b8\u05d4 \u05de\u05b0\u05d4\u05b4\u05d9\u05e8\u05b8\u05d4","te-i-NA me-hi-RA","fast reload","upgrade",0,0,0,0,0],"tandem":["\u05d8\u05b7\u05e0\u05b0\u05d3\u05b6\u05bc\u05dd","TAN-dem","tandem","upgrade",0,0,0,0,0],"heavy":["\u05e4\u05b0\u05bc\u05d2\u05b8\u05d6\u05b4\u05d9\u05dd \u05db\u05b0\u05bc\u05d1\u05b5\u05d3\u05b4\u05d9\u05dd","pga-ZIM kve-DIM","heavy shells","upgrade",0,0,0,0,0],"pit":["\u05d1\u05bc\u05d5\u05b9\u05e8 \u05de\u05b7\u05e8\u05b0\u05d2\u05b5\u05bc\u05de\u05b8\u05d4","BOR mar-ge-MA","mortar pit","upgrade",0,0,0,0,0],"launch2":["\u05de\u05b7\u05e9\u05b0\u05c1\u05d2\u05b5\u05bc\u05e8 \u05e9\u05b5\u05c1\u05e0\u05b4\u05d9","mash-GER she-NI","a second launcher","upgrade",0,0,0,0,0],"dronekill":["\u05e6\u05b7\u05d9\u05b7\u05bc\u05d3 \u05e8\u05b7\u05d7\u05b0\u05e4\u05b8\u05e0\u05b4\u05d9\u05dd","tza-YAD rakh-fa-NIM","drone hunter","upgrade",0,0,0,0,0],"trophy":["\u05de\u05b0\u05e2\u05b4\u05d9\u05dc \u05e8\u05d5\u05bc\u05d7\u05b7","me-IL RU-akh","Trophy (lit. windbreaker)","upgrade",0,0,0,0,0],"barak":["\u05d1\u05b8\u05bc\u05e8\u05b8\u05e7","ba-RAK","Barak (lit. lightning)","upgrade","v028",0,0,0,0],"stronger":["\u05d7\u05b8\u05d6\u05b8\u05e7 \u05d9\u05d5\u05b9\u05ea\u05b5\u05e8","kha-ZAK yo-TER","stronger","fx",0,0,0,0,0],"faster":["\u05de\u05b8\u05d4\u05b4\u05d9\u05e8 \u05d9\u05d5\u05b9\u05ea\u05b5\u05e8","ma-HIR yo-TER","faster","fx",0,0,0,0,0],"farther":["\u05e8\u05b8\u05d7\u05d5\u05b9\u05e7 \u05d9\u05d5\u05b9\u05ea\u05b5\u05e8","ra-KHOK yo-TER","farther","fx",0,0,0,0,0],"dronestoo":["\u05d2\u05b7\u05bc\u05dd \u05e8\u05b7\u05d7\u05b0\u05e4\u05b8\u05e0\u05b4\u05d9\u05dd","gam rakh-fa-NIM","drones too","fx",0,0,0,0,0],"shield":["\u05de\u05b8\u05d2\u05b5\u05df","ma-GEN","shield","fx",0,0,0,0,0],"onway":["\u05d1\u05b7\u05bc\u05d3\u05b6\u05bc\u05e8\u05b6\u05da\u05b0","ba-DE-rekh","on the way","status",0,0,0,0,0],"busy":["\u05e2\u05b8\u05e1\u05d5\u05bc\u05e7","a-SUK","busy","status","e030",0,0,0,0],"supply":["\u05d0\u05b7\u05e1\u05b0\u05e4\u05b8\u05bc\u05e7\u05b8\u05d4","as-pa-KA","supply","hud",0,0,0,0,0],"nosupply":["\u05d0\u05b5\u05d9\u05df \u05de\u05b7\u05e1\u05b0\u05e4\u05b4\u05bc\u05d9\u05e7 \u05d0\u05b7\u05e1\u05b0\u05e4\u05b8\u05bc\u05e7\u05b8\u05d4","ein mas-PIK as-pa-KA","not enough supply","hint",0,0,0,0,0],"supfull":["\u05d0\u05b7\u05e1\u05b0\u05e4\u05b8\u05bc\u05e7\u05b8\u05d4 \u05de\u05b0\u05dc\u05b5\u05d0\u05b8\u05d4","as-pa-KA me-le-A","supply is full","hint",0,0,0,0,0],"dogsdrop":["\u05db\u05b0\u05bc\u05dc\u05b8\u05d1\u05b4\u05d9\u05dd \u05de\u05b5\u05d0\u05b2\u05d7\u05d5\u05b9\u05e8\u05b5\u05d9 \u05d4\u05b7\u05d2\u05b8\u05bc\u05d3\u05b5\u05e8","kla-VIM me-a-kho-REI ha-ga-DER","dogs behind the fence","hint",0,0,0,0,0],"target":["\u05dc\u05b0\u05e1\u05b7\u05de\u05b5\u05bc\u05df \u05de\u05b7\u05d8\u05b8\u05bc\u05e8\u05b8\u05d4","le-sa-MEN ma-ta-RA","to mark a target","hint",0,0,0,0,0],"cancel":["\u05dc\u05b0\u05d1\u05b7\u05d8\u05b5\u05bc\u05dc","le-va-TEL","to cancel","hint","g083",0,0,0,0],"green":["\u05e2\u05b7\u05dc \u05e0\u05b0\u05e7\u05d5\u05bc\u05d3\u05b8\u05bc\u05d4 \u05d9\u05b0\u05e8\u05d5\u05bc\u05e7\u05b8\u05bc\u05d4","al ne-ku-DA ye-ru-KA","on a green spot","hint",0,0,0,0,0],"notyet":["\u05e2\u05d5\u05b9\u05d3 \u05dc\u05b9\u05d0","od LO","not yet","hint",0,0,0,0,0],"nothouses":["\u05dc\u05b9\u05d0 \u05dc\u05b0\u05d9\u05b7\u05d3 \u05d1\u05b8\u05bc\u05ea\u05b4\u05bc\u05d9\u05dd","lo le-YAD ba-TIM","not near houses","hint",0,0,0,0,0],"open":["\u05e8\u05b7\u05e7 \u05d1\u05b7\u05bc\u05e9\u05b6\u05bc\u05c1\u05d8\u05b7\u05d7 \u05d4\u05b7\u05e4\u05b8\u05bc\u05ea\u05d5\u05bc\u05d7\u05b7","rak ba-SHE-takh ha-pa-TU-akh","only in the open ground","hint",0,0,0,0,0],"fence":["\u05d2\u05b8\u05bc\u05d3\u05b5\u05e8","ga-DER","fence","hint","o075",0,0,0,0],"rcall":["\u05e7\u05b0\u05e8\u05b4\u05d9\u05d0\u05b8\u05d4 \u05d1\u05b7\u05bc\u05e7\u05b6\u05bc\u05e9\u05b6\u05c1\u05e8","kri-A ba-KE-sher","a call on the radio","radio",0,0,0,0,0],"radio":["\u05e7\u05b6\u05e9\u05b6\u05c1\u05e8","KE-sher","radio (lit. connection)","radio","x041",0,0,0,0],"rhear":["\u05de\u05b8\u05d4 \u05d4\u05b7\u05e4\u05b5\u05bc\u05e8\u05d5\u05bc\u05e9\u05c1?","ma ha-pe-RUSH","what does it mean?","radio",0,0,0,0,0],"rpic":["\u05d0\u05b5\u05d9\u05d6\u05d5\u05b9 \u05ea\u05b0\u05bc\u05de\u05d5\u05bc\u05e0\u05b8\u05d4?","EY-zo tmu-NA","which picture?","radio",0,0,0,0,0],"rsay":["\u05d0\u05b5\u05d9\u05da\u05b0 \u05d0\u05d5\u05b9\u05de\u05b0\u05e8\u05b4\u05d9\u05dd","EKH om-RIM","how do you say","radio","i013",0,0,0,0],"rheb":["\u05d0\u05b5\u05d9\u05da\u05b0 \u05db\u05bc\u05d5\u05b9\u05ea\u05b0\u05d1\u05b4\u05d9\u05dd?","EKH kot-VIM","how do you write it?","radio",0,0,0,0,0],"rhheb":["\u05d0\u05b5\u05d9\u05d6\u05d5\u05b9 \u05de\u05b4\u05dc\u05b8\u05bc\u05d4?","EY-zo mi-LA","which word?","radio",0,0,0,0,0],"copy":["\u05e7\u05b4\u05d1\u05b7\u05bc\u05dc\u05b0\u05ea\u05b4\u05bc\u05d9","ki-BAL-ti","I received (copy that)","radio","zb035",0,0,0,0],"sooner":["\u05e1\u05b4\u05d9\u05bc\u05d5\u05bc\u05e2\u05b7 \u05de\u05b7\u05d4\u05b5\u05e8 \u05d9\u05d5\u05b9\u05ea\u05b5\u05e8","si-YU-a ma-HER yo-TER","support sooner","radio",0,0,0,0,0],"notquite":["\u05dc\u05b9\u05d0 \u05d1\u05b0\u05bc\u05d3\u05b4\u05d9\u05bc\u05d5\u05bc\u05e7","lo be-di-YUK","not exactly","radio",0,0,0,0,0],"timeup":["\u05e0\u05b4\u05d2\u05b0\u05de\u05b7\u05e8 \u05d4\u05b7\u05d6\u05b0\u05bc\u05de\u05b7\u05df","nig-MAR ha-ZMAN","time is over","radio",0,0,0,0,0],"nosound":["\u05d0\u05b5\u05d9\u05df \u05e7\u05d5\u05b9\u05dc","ein KOL","no sound","radio",0,0,0,0,0],"rtests":["\u05d4\u05b7\u05e7\u05b6\u05bc\u05e9\u05b6\u05c1\u05e8 \u05d1\u05bc\u05d5\u05b9\u05d3\u05b5\u05e7 \u05de\u05b4\u05dc\u05b4\u05bc\u05d9\u05dd","ha-KE-sher bo-DEK mi-LIM","the radio checks words","radio",0,0,0,0,0],"rwords":["{n} \u05de\u05b4\u05dc\u05b4\u05bc\u05d9\u05dd \u05d1\u05b7\u05bc\u05e7\u05b6\u05bc\u05e9\u05b6\u05c1\u05e8","mi-LIM ba-KE-sher","{n} words on the radio","radio",0,"\u05de\u05b4\u05dc\u05b4\u05bc\u05d9\u05dd \u05d1\u05b7\u05bc\u05e7\u05b6\u05bc\u05e9\u05b6\u05c1\u05e8",0,0,0],"rquiet":["\u05d4\u05b7\u05e7\u05b6\u05bc\u05e9\u05b6\u05c1\u05e8 \u05e9\u05b8\u05c1\u05e7\u05b5\u05d8","ha-KE-sher sha-KET","the radio is quiet","radio",0,0,0,0,0],"stamp":["\u05d7\u05d5\u05b9\u05ea\u05b6\u05de\u05b6\u05ea","kho-TE-met","stamp","radio",0,0,0,0,0],"sounds":["\u05e6\u05b0\u05dc\u05b4\u05d9\u05dc\u05b4\u05d9\u05dd","tzli-LIM","sounds","setting",0,0,0,0,0],"yes":["\u05db\u05b5\u05bc\u05df","ken","yes","setting","a003",0,0,0,0],"no":["\u05dc\u05b9\u05d0","lo","no","setting","a004",0,0,0,0],"english":["\u05d0\u05b7\u05e0\u05b0\u05d2\u05b0\u05bc\u05dc\u05b4\u05d9\u05ea","ang-LIT","English","setting","t008",0,0,0,0],"always":["\u05ea\u05b8\u05bc\u05de\u05b4\u05d9\u05d3","ta-MID","always","setting","a050",0,0,0,0],"slowly":["\u05dc\u05b0\u05d0\u05b7\u05d8 \u05dc\u05b0\u05d0\u05b7\u05d8","le-AT le-AT","little by little","setting",0,0,0,0,0],"hqorder":["\u05e4\u05b0\u05bc\u05e7\u05d5\u05bc\u05d3\u05b8\u05bc\u05d4","pe-ku-DA","order (from HQ)","radio",0,0,0,0,0],"hqorders":["\u05e4\u05b0\u05bc\u05e7\u05d5\u05bc\u05d3\u05bc\u05d5\u05b9\u05ea","pe-ku-DOT","orders (from HQ)","radio",0,0,0,0,0],"smoke":["\u05e2\u05b8\u05e9\u05b8\u05c1\u05df","a-SHAN","smoke","special","v104",0,0,0,0],"engteam":["\u05e6\u05b6\u05d5\u05b6\u05ea \u05d4\u05b7\u05e0\u05b0\u05d3\u05b8\u05bc\u05e1\u05b8\u05d4","TZE-vet han-da-SA","engineer team","special",0,0,0,0,0],"airsup":["\u05e1\u05b4\u05d9\u05bc\u05d5\u05bc\u05e2\u05b7 \u05d0\u05b2\u05d5\u05b4\u05d9\u05e8\u05b4\u05d9","si-YU-a a-vi-RI","air support","special",0,0,0,0,0],"ordline":["\u05dc\u05b0\u05d4\u05b7\u05e7\u05b0\u05e9\u05b4\u05c1\u05d9\u05d1 \u05d5\u05b0\u05dc\u05b8\u05d2\u05b7\u05e2\u05b7\u05ea \u05d1\u05b7\u05bc\u05e0\u05b0\u05bc\u05e7\u05d5\u05bc\u05d3\u05b8\u05bc\u05d4","le-hak-SHIV ve-la-GA-at ba-ne-ku-DA","to listen and touch the point","hint",0,0,0,0,0],"tappt":["\u05dc\u05b8\u05d2\u05b7\u05e2\u05b7\u05ea \u05d1\u05b7\u05bc\u05e0\u05b0\u05bc\u05e7\u05d5\u05bc\u05d3\u05b8\u05bc\u05d4","la-GA-at ba-ne-ku-DA","to touch the point","hint",0,0,0,0,0],"prio":["\u05e7\u05b0\u05e8\u05b4\u05d9\u05d0\u05b8\u05d4 \u05d3\u05b0\u05bc\u05d7\u05d5\u05bc\u05e4\u05b8\u05d4","kri-A de-khu-FA","an urgent call (priority call)","radio",0,0,0,0,0],"half":["\u05d7\u05b2\u05e6\u05b4\u05d9 \u05db\u05bc\u05d5\u05b9\u05d7\u05b7","kha-TZI KO-akh","half strength","status",0,0,0,0,0],"hvy":["\u05e8\u05b6\u05db\u05b6\u05d1 \u05db\u05b8\u05bc\u05d1\u05b5\u05d3","RE-khev ka-VED","heavy vehicle","foe",0,0,0,0,0],"hvystop":["\u05e2\u05b8\u05e6\u05b7\u05e8\u05b0\u05e0\u05d5\u05bc \u05e8\u05b6\u05db\u05b6\u05d1 \u05db\u05b8\u05bc\u05d1\u05b5\u05d3","a-TZAR-nu RE-khev ka-VED","we stopped a heavy vehicle","banner",0,0,0,0,0],"hqmeter":["\u05de\u05b7\u05d3 \u05d4\u05b7\u05de\u05b4\u05bc\u05e4\u05b0\u05e7\u05b8\u05d3\u05b8\u05d4","mad ha-mif-ka-DA","the HQ meter","hud",0,0,0,0,0],"inarow":["\u05d1\u05b0\u05bc\u05e8\u05b6\u05e6\u05b6\u05e3","be-RE-tzef","in a row","label",0,0,0,0,0],"daily":["\u05de\u05b0\u05e9\u05b4\u05c2\u05d9\u05de\u05b7\u05ea \u05d4\u05b7\u05d9\u05bc\u05d5\u05b9\u05dd","me-si-MAT ha-YOM","mission of the day","title",0,0,0,0,0],"today":["\u05d4\u05b7\u05d9\u05bc\u05d5\u05b9\u05dd","ha-YOM","today","label","a047",0,0,0,0],"done":["\u05d1\u05bc\u05d5\u05bc\u05e6\u05b7\u05bc\u05e2","bu-TZA","done (carried out)","status",0,0,0,0,0],"tough":["\u05d0\u05d5\u05b9\u05d9\u05b0\u05d1\u05b4\u05d9\u05dd \u05d7\u05b2\u05d6\u05b8\u05e7\u05b4\u05d9\u05dd","oy-VIM kha-za-KIM","strong enemies (tough enemies)","line",0,0,0,0,0],"medal":["\u05de\u05b6\u05d3\u05b7\u05dc\u05b0\u05d9\u05b8\u05d4","me-DAL-ya","medal","label",0,0,0,0,0],"mdpts":["\u05e0\u05b0\u05e7\u05d5\u05bc\u05d3\u05bc\u05d5\u05b9\u05ea \u05de\u05b6\u05d3\u05b7\u05dc\u05b0\u05d9\u05b8\u05d4","ne-ku-DOT me-DAL-ya","medal points","label",0,0,0,0,0],"nextrank":["\u05d4\u05b7\u05d3\u05b7\u05bc\u05e8\u05b0\u05d2\u05b8\u05bc\u05d4 \u05d4\u05b7\u05d1\u05b8\u05bc\u05d0\u05b8\u05d4","ha-dar-GA ha-ba-A","the next rank","label",0,0,0,0,0],"toprank":["\u05d3\u05b7\u05bc\u05e8\u05b0\u05d2\u05b8\u05bc\u05d4 \u05e2\u05b6\u05dc\u05b0\u05d9\u05d5\u05b9\u05e0\u05b8\u05d4","dar-GA el-yo-NA","the top rank","label",0,0,0,0,0],"onceday":["\u05e4\u05b7\u05bc\u05e2\u05b7\u05dd \u05d1\u05b0\u05bc\u05d9\u05d5\u05b9\u05dd","PA-am be-YOM","once a day","line",0,0,0,0,0],"rich":["\u05d4\u05b7\u05e8\u05b0\u05d1\u05b5\u05bc\u05d4 \u05d0\u05b7\u05e1\u05b0\u05e4\u05b8\u05bc\u05e7\u05b8\u05d4","har-BE as-pa-KA","lots of supply (rich supply)","line",0,0,0,0,0],"fasthq":["\u05de\u05b4\u05e4\u05b0\u05e7\u05b8\u05d3\u05b8\u05d4 \u05de\u05b0\u05d4\u05b4\u05d9\u05e8\u05b8\u05d4","mif-ka-DA me-hi-RA","a fast HQ","line",0,0,0,0,0],"short":["\u05de\u05b0\u05e2\u05b7\u05d8 \u05d0\u05b7\u05e1\u05b0\u05e4\u05b8\u05bc\u05e7\u05b8\u05d4","me-AT as-pa-KA","little supply (short supply)","line",0,0,0,0,0],"gold":["\u05d6\u05b8\u05d4\u05b8\u05d1","za-HAV","gold","label","p053",0,0,0,0],"silver":["\u05db\u05b6\u05bc\u05e1\u05b6\u05e3","KE-sef","silver (the same word as money)","label",0,0,0,0,0],"bronze":["\u05d0\u05b8\u05e8\u05b8\u05d3","a-RAD","bronze","label",0,0,0,0,0],"mgold":["\u05de\u05b6\u05d3\u05b7\u05dc\u05b0\u05d9\u05b7\u05ea \u05d6\u05b8\u05d4\u05b8\u05d1","me-dal-YAT za-HAV","gold medal","label",0,0,0,0,0],"msilver":["\u05de\u05b6\u05d3\u05b7\u05dc\u05b0\u05d9\u05b7\u05ea \u05db\u05b6\u05bc\u05e1\u05b6\u05e3","me-dal-YAT KE-sef","silver medal","label",0,0,0,0,0],"mbronze":["\u05de\u05b6\u05d3\u05b7\u05dc\u05b0\u05d9\u05b7\u05ea \u05d0\u05b8\u05e8\u05b8\u05d3","me-dal-YAT a-RAD","bronze medal","label",0,0,0,0,0],"newbest":["\u05e9\u05b4\u05c2\u05d9\u05d0 \u05d7\u05b8\u05d3\u05b8\u05e9\u05c1","SI kha-DASH","a new record","label",0,0,0,0,0],"rank":["\u05d3\u05b7\u05bc\u05e8\u05b0\u05d2\u05b8\u05bc\u05d4","dar-GA","rank","label",0,0,0,0,0],"newrank":["\u05d3\u05b7\u05bc\u05e8\u05b0\u05d2\u05b8\u05bc\u05d4 \u05d7\u05b2\u05d3\u05b8\u05e9\u05b8\u05c1\u05d4","dar-GA kha-da-SHA","a new rank","label",0,0,0,0,0],"r1":["\u05d8\u05d5\u05bc\u05e8\u05b7\u05d0\u05d9","tu-RAI","private (rank)","label",0,0,0,0,0],"r2":["\u05e8\u05b7\u05d1\u05be\u05d8\u05d5\u05bc\u05e8\u05b7\u05d0\u05d9","rav-tu-RAI","corporal (rank)","label",0,0,0,0,0],"r3":["\u05e1\u05b7\u05de\u05b8\u05bc\u05dc","sa-MAL","sergeant (rank)","label",0,0,0,0,0],"r4":["\u05e1\u05b7\u05de\u05b8\u05bc\u05dc \u05e8\u05b4\u05d0\u05e9\u05c1\u05d5\u05b9\u05df","sa-MAL ri-SHON","staff sergeant (rank)","label",0,0,0,0,0],"r5":["\u05e8\u05b7\u05d1\u05be\u05e1\u05b7\u05de\u05b8\u05bc\u05dc","rav-sa-MAL","sergeant first class (rank)","label",0,0,0,0,0]};
/* === 00-core.js === */
// Core: the world's size and small helpers shared by every module.
// The battlefield is a 360 x 520 world (the painted map is 1080 x 1560, so 3 image px per world unit).
const W = 360, H = 520;
let ROOT = null, API = null; const $ = id => ROOT ? ROOT.getElementById(id) : null;   /* HB S1: the shadow root and the app's API, set at mount */
const LST = []; function ON(tg, n, f, o) { LST.push({tg, n, f, o, t: null}); }   /* HB S1: page-level listeners, added at mount and removed at unmount (95-mount.js) */
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const d2 = (ax, ay, bx, by) => { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };
const dist = (ax, ay, bx, by) => Math.sqrt(d2(ax, ay, bx, by));
// Math.random is for looks only. Everything that decides an outcome uses the battle's seeded generator.
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
function mkRng(seed) {
  let s = (seed >>> 0) || 0x9e3779b9;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
// The ground is seen from above at a slant: heights shrink to SQ, and a heading on the ground maps to mang(a) on screen.
const SQ = .72, mang = a => Math.atan2(Math.sin(a) / SQ, Math.cos(a));
const TAU = Math.PI * 2;
function el(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU); }
function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
// Distance from point to segment, and the nearest point's parameter along it.
function segNear(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
  const t = L ? clamp(((px - ax) * dx + (py - ay) * dy) / L, 0, 1) : 0;
  const x = ax + dx * t, y = ay + dy * t;
  return {t, x, y, d: Math.sqrt(d2(px, py, x, y))};
}
/* === 00-fun.js === */
// The fun layer's constants and strings (notes/battle/SPEC-FUN.md 9, patch H13). A new file with no TD original:
// battle/make_src.py never writes it and battle/SOURCE.txt lists it under [new]. The build joins battle/src/*.js in name
// order, so this runs after 00-core.js (funRng uses its mkRng) and before 06-data.js (FOES.hvy reads FUN.HVY and
// FUN_TXT, S20). The code that uses them is 61-hq.js (H14) and the S20-S30 lines in the copied files.
/* ---------- SPEC-FUN: every number and string of the fun layer ---------- */
let FUN_OFF = false, HQ_OFF = false, FUN_TRIES = 0;   // FUN_OFF: SPEC's battle exactly; HQ_OFF: no meter, orders or priority call. Tests only (hook).
const fmix = h => { h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return h >>> 0; };
const funRng = x => mkRng(fmix(x >>> 0));
const FUN = Object.freeze({
  FROM: 2,                                   // mission index from which orders come (Mission 3)
  FILL: 3, X2_AT: 5,                         // meter bars (4 in SPEC-FUN 9; 3 since the bot gates' ladder, battle/tests/BALANCE.txt); from combo 5 a right answer fills 2
  TYPES: Object.freeze(['smoke', 'repair', 'air']),
  UNLOCK: Object.freeze({smoke: 1, repair: 3, air: 5}),   // mission index whose star opens the type
  REPAIR_AT: .7, AIR_AT: 1,                  // HQ's choice (\u00a72.2). AIR_AT, enemies in the open: 2 in SPEC-FUN 9; 1 since bot gate B11 (X70), because with 3 bars an order opens at the first one
  R: Object.freeze({smoke: 44, air: 40}),    // effect radius; a live point has an enemy in the open inside it (\u00a72.3)
  HALF: .5,                                  // wrong or time-up
  SMOKE_T: 10, SMOKE_PIN: .25, SMOKE_PUFF: .25,
  SMOKE_S: 80, SMOKE_D: 3.2, SMOKE_AL: .9, SMOKE_FIRST: 5, SMOKE_TURN: 2.4, SMOKE_IN: .6,   // the screen's picture (X64): the TD's debris cloud, its width, life and strength; clouds at once when it lands; each next cloud 2.4 rad round, within .6 of the radius
  AIR_DMG: 360, AIR_DELAY: 1.2, AIR_HOME: 10,
  TAP: 44, SEP: 50, GRID: 6, PATH: 36, NEAR: 110, DECOY: 70, CLEAR: 16, M_PAD: 4, GATE_CLEAR: 26, GATE_NEAR: 70, GATE_FAR: 135,
  FENCE_UP: 4, FENCE_DOWN: 22, OUTPOST: 50, PROP: 20, UNIT: 24, SHAFT: 20,   // \u00a72.3; TAP and SEP in CSS px, the rest in world units. GATE_FAR: how far off a gate its place for engineers may be where none within GATE_NEAR is free (small phones: the 44 px marker is larger on the map)
  SMALL: .8, SEP_S: 46, DECOY_K: 1.1,        // \u00a72.3 (X73): a map drawn smaller than .8 px a unit has its points 46 px apart; and a decoy may always stand 1.1 of that distance from an enemy, else the 3 points do not fit
  EARLY: 7, TRY_MS: 1000, LIVE: 2,           // \u00a72.1: an order may open up to 7 s of wave time early (10 while a call came every 20 s, X78); tries and funReady once a second. LIVE: an early smoke or air order waits for this many live points, so the map alone does not give the word away (X73)
  ORD_MS: 10000, ORD_TEXT_MS: 12000, ORD_CAP_MS: 25000, ORD_CARD_OK_MS: 3000,
  PRIO: Object.freeze({P: .5, MIN: 3, MAX: 6, PAY: 4, BARS: 2}),
  MEDAL_MIN: 4, MEDAL: Object.freeze([.5, .75, .9]), RANK: Object.freeze([0, 6, 15, 24, 33]),
  HVY: Object.freeze({FROM: 4, SWAP: 2, T: 6, WARN: 3, GAP_MS: 300, HP: 1000, SPD: 15, RAM: 300, FIRE: Object.freeze([78, 6, .15]),
    BOUNTY: 4, LEAK: 4, SC: 1.35, PTS: 2, BAR: Object.freeze([40, 4]), MARK: Object.freeze([90, 42])}),   // HP: 1200 in SPEC-FUN 9, 1000 since the same ladder. MARK: how far down its street the warning's arrow stands: a street from the top edge, one from a side (X64)
  DAILY: Object.freeze({FROM: 2}),           // mission index that opens it, and the first one it can pick
  MODS: Object.freeze(['pay3', 'hq3', 'tough', 'dry']), PAY3: 3, HQ3: 2, TOUGH: 1.2, DRY: 7,   // HQ3: Fast HQ's bars, one fewer than FILL; the key hq3 is saved with the day's pick, so it keeps its name
});
// The texts are the small English of the fun layer: its Hebrew is in HEB_T, found by the keys (\u2026_K, or the last of a row). HB L22 (SPEC-HEB L11)
const FUN_TXT = Object.freeze({
  TYPE: {smoke: 'Smoke', repair: 'Engineers', air: 'Air support'}, TYPE_K: {smoke: 'smoke', repair: 'engteam', air: 'airsup'},
  HEAD: 'HQ order: {t}', LINE: 'Listen for the code word. Tap that point on the map.',
  FIRST_LINE: 'HQ will name one of the 3 points on the map. Listen, then tap that point.',
  TEXT_LINE: "HQ order: {t}. Tap the point with this word's picture.", POINT: 'Point {n}: {e}',
  OK: 'Copy that. {t} on the way.', MEAN: '{t} to point \u201c{m}\u201d.',
  HALF_TAP: 'Half strength, where you tapped.', HALF_TIME: 'Half strength, at the point HQ named.',
  PAY: 'Copy that. +{n} supply', PRIO: 'Urgent call: +4 supply',
  METER: 'HQ meter {b} of {n}', COMBO: '{n} in a row', COMBO_ARIA: '{n} right in a row',
  HVY_BANNER: 'Heavy vehicle', HVY_DOWN: 'We stopped a heavy vehicle', HVY_LINE: 'Heavy armour. Rams the gate. Spike stops it.',
  MEET_HVY: ['tec', 'Heavy vehicle', 'Comes in the last wave. Rams the gates. Stopping it wins back up to 2 lost points.'],
  FIRST: {hvy: '{hvy} (Heavy vehicle). {spike} (Spike) missiles stop it. Stopping it wins back up to 2 lost points.',   // lesson lines (hebLes): English with the Hebrew in it
    hqmeter: 'Right answers fill the {hqmeter} (HQ meter). When it is full, HQ sends {hqorder} (an order).',
    combohq: '5 right answers {inarow} (in a row): each one more fills 2 HQ bars.',
    combo: 'Right answers {inarow} (in a row): every third one speeds up your {specials} (support).'},
  MEDAL_ARIA: ['', 'Bronze radio medal', 'Silver radio medal', 'Gold radio medal'], MEDAL_K: ['', 'mbronze', 'msilver', 'mgold'],
  PIP: ['', '\ud83e\udd49', '\ud83e\udd48', '\ud83e\udd47'], PIP_WORD: ['', 'Bronze', 'Silver', 'Gold'], PIP_K: ['', 'bronze', 'silver', 'gold'],
  NEW_BEST: ' \u00b7 New record', HINT: 'Half right earns a radio medal.',
  RULES: 'Bronze: half right. Silver: 3 in 4. Gold: 9 in 10 and no missed order.',
  RANKS: [['Private', '\u05d8\u05d5\u05bc\u05e8\u05b7\u05d0\u05d9', 'tu-RAI'], ['Corporal', '\u05e8\u05b7\u05d1\u05be\u05d8\u05d5\u05bc\u05e8\u05b7\u05d0\u05d9', 'rav-tu-RAI'], ['Sergeant', '\u05e1\u05b7\u05de\u05b8\u05bc\u05dc', 'sa-MAL'],
    ['Staff sergeant', '\u05e1\u05b7\u05de\u05b8\u05bc\u05dc \u05e8\u05b4\u05d0\u05e9\u05c1\u05d5\u05b9\u05df', 'sa-MAL ri-SHON'], ['Sergeant first class', '\u05e8\u05b7\u05d1\u05be\u05e1\u05b7\u05de\u05b8\u05bc\u05dc', 'rav-sa-MAL']],
  RANK: 'Rank: {r} ({tr})', RANK_UP: 'New rank: {r} ({tr})',
  POINTS: 'Medal points: {p} of 36 \u00b7 Next rank: {q}', POINTS_TOP: 'Medal points: {p} of 36 \u00b7 Top rank',
  DAILY_STARS: '+{s} stars', DAILY_DONE: 'Done', DAILY_SPAN: 'Mission {n}: {name} \u00b7 {mod}',
  DAILY_RUN: ' \u00b7 In a row: {run}', DAILY_H1: 'Mission of the day', DAILY_TODAY: 'Today: {mod}',
  DAILY_WIN: '+{s} stars, once a day', DAILY_AGAIN: 'Done today. Play it again for fun.',
  DAILY_RES: 'Mission of the day: +{s} stars', ROW: 'In a row: {run}',
  MODS: {pay3: ['Lots of supply', 'Right answers send +3 supply.', 'rich'], hq3: ['Fast HQ', 'The HQ meter is full after 2 right answers.', 'fasthq'],
    tough: ['Strong enemies', 'Enemies have 20% more health.', 'tough'], dry: ['Little supply', 'Supply refills every 7 seconds.', 'short']},
  RV: {rvorder: ['HQ orders', 'Right answers fill the {hqmeter} (HQ meter) around the commander. When it is full, HQ names a point on the map in Hebrew. Tap that point: {smoke} (smoke) lands there.', 'hqorders'],
    rvrepair: ['HQ engineers', 'An HQ order can now fix a gate. Its 3 points sit at the 3 gates.', 'engteam'],
    rvair: ['HQ air support', 'An HQ order can now send an air strike to a point.', 'airsup']},   // [the name's English, a lesson line, the name's key]
  REW: {1: ['hqorders', 'HQ orders (smoke)'], 2: ['daily', 'Mission of the day'], 3: ['engteam', 'HQ engineers'], 5: ['airsup', 'HQ air support']},   // first win of mission index i
});
/* === 01-save.js === */
// Saved progress, kept in localStorage under one key. Every read and write is guarded: private browsing or a full disk must not break play.
let SAVE_KEY = 'two-words-hebrew-v1-battle';   /* HB H1: settings and checkpoint on this device; stars, bests, lessons and tips are the app's S.bt */
let SAVE = null;
function defaultSave() { return {v: 1, stars: {}, best: {}, snd: true, fast: false, tut: {}, seen: {}, md: {}}; }   /* HB S30: md = radio medals per mission (SPEC-FUN 11.2) */
function loadSave() {
  if (API && API.key) SAVE_KEY = API.key() || SAVE_KEY;   /* HB H1: every player of the app has their own; an app without players has none to give */
  let s = null;
  try { s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { s = null; }
  { const o = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, dv = o(s), b = o(API ? API.bt() : null);   /* HB H1: device: snd, fast, tray, sp, ck */
    s = {v: 1, snd: typeof dv.snd === 'boolean' ? dv.snd : API ? API.sfxOn() !== false : true, fast: dv.fast, tray: dv.tray, sp: dv.sp, ck: dv.ck, dly: dv.dly, dck: dv.dck,   /* HB H1 S30: first TD Sound = the app's (C10); the daily's pick and its checkpoint are this device's too */
      stars: Object.assign({}, o(b.st)), best: Object.assign({}, o(b.best)), tut: o(b.tut).m1 ? {m1: 1} : {}, seen: Object.assign({}, o(b.seen)), md: Object.assign({}, o(b.md))}; }   /* HB H1 S30: records from API.bt(), medals too; the checks below run unchanged */
  const d = defaultSave();
  // Whatever the game would not have written is reset: a save that is not an object; a field that is missing, null, an array or of the
  // wrong type; stars outside 1-3 (they would break the star rows) or a best that is not a whole number; a checkpoint of the wrong shape.
  if (!s || typeof s !== 'object' || Array.isArray(s)) s = d;
  for (const k in d) if (s[k] == null || typeof s[k] !== typeof d[k] || Array.isArray(s[k])) s[k] = d[k];
  const ints = (o, hi) => { for (const k in o) { const n = Math.floor(o[k]); if (n >= 1 && n <= hi) o[k] = n; else delete o[k]; } };
  ints(s.stars, 3); ints(s.best, 1e6); ints(s.md, 3);   /* HB S30: medals 1-3, as stars */
  const c = s.ck, rows = a => Array.isArray(a) && a.every(Array.isArray);
  if (!(c && typeof c === 'object' && Number.isInteger(c.w) && c.w >= 0 && Number.isFinite(c.sup) && Number.isFinite(c.pts) &&
    Array.isArray(c.cd) && rows(c.pos) && rows(c.gates)) ||
    (c.m != null && !(MISSIONS[c.m] && c.w < MISSIONS[c.m].waves.length))) delete s.ck;   // a mission checkpoint must name a real mission and wave
  { const day = n => Number.isInteger(n) && n >= 1 && n <= 1e6, y = s.dly, k = s.dck;   /* HB S30: the daily's pick {d, mi, mod} and its checkpoint (a TD checkpoint plus d and mod): anything else is deleted (SPEC-FUN 11.2) */
    if (!(y && typeof y === 'object' && !Array.isArray(y) && day(y.d) && Number.isInteger(y.mi) && y.mi >= FUN.DAILY.FROM && y.mi < MISSIONS.length && FUN.MODS.includes(y.mod))) delete s.dly;   /* HB S30: mi 2-11 */
    if (!(k && typeof k === 'object' && !Array.isArray(k) && Number.isInteger(k.w) && k.w >= 0 && Number.isFinite(k.sup) && Number.isFinite(k.pts) && Array.isArray(k.cd) && rows(k.pos) && rows(k.gates) &&   /* HB S30: the TD's checkpoint checks, as above */
      Number.isInteger(k.m) && MISSIONS[k.m] && k.w < MISSIONS[k.m].waves.length && day(k.d) && FUN.MODS.includes(k.mod))) delete s.dck; }   /* HB S30: and a real mission and wave, a day and a modifier */
  SAVE = s; SND.on = s.snd !== false;
  return s;
}
function storeSave() {   /* HB H1: settings and checkpoint to this device, records to the app (max-merged into S.bt) */
  let o = null; try { o = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) {}   /* HB H1: the fields this build does not write (a later build's) are kept */
  if (!o || typeof o !== 'object' || Array.isArray(o)) o = {};   /* HB H1 */
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(Object.assign(o, {v: 1, snd: SAVE.snd, fast: SAVE.fast, tray: SAVE.tray, sp: SAVE.sp, ck: SAVE.ck, dly: SAVE.dly, dck: SAVE.dck}))); } catch (e) {}   /* HB H1 S30: dly and dck always named, so a deleted one is dropped, not kept from the old value */
  if (API) API.btPut({st: SAVE.stars, best: SAVE.best, tut: SAVE.tut, seen: SAVE.seen, md: SAVE.md});   /* HB H1 S30: medals go to the app (S.bt.md); dly and dck never leave the device */
}   /* HB H1 */
/* === 02-audio.js === */
// Sound: everything is synthesised with WebAudio, as in Southern Front. No sound files.
// iPhones only start audio from a tap, so audioInit() runs on the first pointerdown anywhere.
const SND = {on: true};
let AC = null, MG = null, NB = null, AMB = null;
const SL = {};
function audioInit() {
  if (AC) { if (AC.state !== 'running' && AC.state !== 'closed' && AC.resume) AC.resume().catch(() => {}); return; }   /* HB H2: any stopped state (Safari's 'interrupted') */
  try {
    AC = API ? API.audio() : null; if (!AC) return;   /* HB H2: the app's one AudioContext (sfxCtx), never a second one */
    if (!MG) { const cp = AC.createDynamicsCompressor(); MG = AC.createGain(); MG.gain.value = .55; MG.connect(cp); cp.connect(AC.destination);   /* HB H2: built once per page */
    NB = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
    const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }   /* HB H2 */
  } catch (e) { AC = null; }
}
function sOut(x) {
  const g = AC.createGain();
  if (AC.createStereoPanner && x !== undefined) { const p = AC.createStereoPanner(); p.pan.value = clamp((x - 180) / 260, -1, 1); g.connect(p); p.connect(MG); }
  else g.connect(MG);
  return g;
}
function sNoise(t, dur, type, f0, f1, vol, x, q) {
  const s = AC.createBufferSource(); s.buffer = NB; s.playbackRate.value = .6 + Math.random() * .8;
  const f = AC.createBiquadFilter(); f.type = type; f.Q.value = q || 1;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
  const g = sOut(x); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  s.connect(f); f.connect(g); s.start(t, Math.random() * .4); s.stop(t + dur + .05);
}
function sTone(t, dur, type, f0, f1, vol, x) {
  const o = AC.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = sOut(x); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g); o.start(t); o.stop(t + dur + .05);
}
// The shortest gap between two plays of one sound, so a big fight does not turn into a roar.
const SGAP = {shot: .06, mg: .1, cannon: .12, boom: .08, big: .2, missile: .15, rocket: .25, thump: .1, place: .05, pop: .08, ui: .03,
  zap: .05, coin: .05, ruin: .3, hit: .12, siren: 4, leak: .25, alarm: 1.5, wave: .5, upg: .1, sell: .1, deny: .2, crack: .08, heli: 1, jet: 1, whistle: .3, cut: .35};
function sfx(n, x, v) {
  if (!AC || !SND.on || AC.state !== 'running') return;
  const t = AC.currentTime; if (t - (SL[n] || -9) < (SGAP[n] || 0)) return; SL[n] = t; v = v || 1;
  switch (n) {
    case 'shot': sNoise(t, .09, 'bandpass', 2200, 900, .3 * v, x, 1.2); break;
    case 'crack': sNoise(t, .12, 'bandpass', 3200, 1200, .45 * v, x, 2); sTone(t, .05, 'square', 1800, 600, .05 * v, x); break;
    case 'mg': for (let i = 0; i < 3; i++) sNoise(t + i * .055, .07, 'bandpass', 1700, 800, .26 * v, x, 1.5); break;
    case 'cannon': sNoise(t, .5, 'lowpass', 900, 90, .85 * v, x); sTone(t, .35, 'sine', 110, 38, .75 * v, x); break;
    case 'boom': sNoise(t, .35 + .5 * v, 'lowpass', 700, 60, Math.min(1, .4 + .5 * v), x); sTone(t, .3 + .3 * v, 'sine', 90, 30, .55 * v, x); break;
    case 'big': sNoise(t, 1.2, 'lowpass', 600, 40, 1, x); sTone(t, .8, 'sine', 70, 24, .9, x); break;
    case 'missile': sNoise(t, .6, 'bandpass', 500, 2600, .28 * v, x, 2); break;
    case 'rocket': sNoise(t, 1.1, 'bandpass', 900, 300, .18 * v, x, 1.5); break;
    case 'zap': sNoise(t, .25, 'highpass', 1800, 5200, .16 * v, x, 3); sTone(t, .2, 'sawtooth', 1400, 300, .05 * v, x); break;
    case 'thump': sTone(t, .16, 'sine', 170, 55, .55 * v, x); sNoise(t, .08, 'lowpass', 500, 200, .28 * v, x); break;
    case 'hit': sNoise(t, .14, 'lowpass', 1400, 300, .35 * v, x); break;
    case 'pop': sNoise(t, .06, 'highpass', 3000, 5000, .28 * v, x); break;
    case 'place': sTone(t, .07, 'square', 520, 520, .06, x); sTone(t + .08, .09, 'square', 780, 780, .06, x); sNoise(t, .12, 'lowpass', 600, 200, .25, x); break;
    case 'upg': [523, 659, 784].forEach((f, i) => sTone(t + i * .07, .12, 'square', f, f, .05)); break;
    case 'sell': [660, 440].forEach((f, i) => sTone(t + i * .08, .1, 'triangle', f, f, .1)); break;
    case 'coin': sTone(t, .06, 'square', 1320, 1320, .035); sTone(t + .05, .08, 'square', 1760, 1760, .03); break;
    case 'deny': sTone(t, .12, 'square', 180, 160, .07); sTone(t + .13, .14, 'square', 150, 130, .07); break;
    case 'ui': sTone(t, .04, 'square', 900, 900, .035); break;
    case 'tick': sTone(t, .05, 'square', 1200, 1200, .05); break;
    case 'squelch': sNoise(t, .12, 'bandpass', 1800, 2600, .12, undefined, 1); break;   /* HB H2: a radio call opens (SPEC 2.13); x undefined: unpanned */
    case 'whistle': sTone(t, .5, 'sine', 1700, 600, .05, x); break;
    case 'cut': for (let i = 0; i < 4; i++) sNoise(t + i * .05, .04, 'highpass', 4200, 6000, .1 * v, x, 2); break;
    case 'wave': [330, 440, 554].forEach((f, i) => sTone(t + i * .12, .28, 'triangle', f, f, .14)); break;
    case 'leak': sTone(t, .25, 'sawtooth', 220, 110, .12); sNoise(t, .3, 'lowpass', 900, 100, .4); break;
    case 'alarm': [0, .32].forEach(o => sTone(t + o, .26, 'square', 740, 740, .05)); break;
    case 'ruin': sNoise(t, 1.4, 'lowpass', 500, 40, 1, x); sTone(t, .9, 'sine', 70, 25, .9, x); break;
    case 'heli': for (let i = 0; i < 10; i++) sNoise(t + i * .09, .06, 'lowpass', 300, 120, .3, x); break;
    case 'jet': sNoise(t, 1.6, 'bandpass', 400, 1800, .3, x, .8); break;
    case 'win': [392, 494, 587, 784].forEach((f, i) => sTone(t + i * .14, .5, 'triangle', f, f, .17)); break;
    case 'lose': [330, 277, 220, 165].forEach((f, i) => sTone(t + i * .2, .6, 'triangle', f, f, .17)); break;
    case 'siren': {
      const o = AC.createOscillator(), g = sOut(), f = AC.createBiquadFilter(); o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 1400;
      for (let i = 0; i < 2; i++) { o.frequency.setValueAtTime(420, t + i * 1.1); o.frequency.linearRampToValueAtTime(880, t + i * 1.1 + .55); o.frequency.linearRampToValueAtTime(420, t + i * 1.1 + 1.1); }
      g.gain.setValueAtTime(.001, t); g.gain.linearRampToValueAtTime(.07, t + .2); g.gain.setValueAtTime(.07, t + 1.9); g.gain.linearRampToValueAtTime(.001, t + 2.2);
      o.connect(f); f.connect(g); o.start(t); o.stop(t + 2.3);
    } break;
  }
}
function ambient(on) {
  if (!AC) return;
  if (on && !AMB && SND.on) {
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    s.buffer = NB; s.loop = true; f.type = 'lowpass'; f.frequency.value = 260; g.gain.value = .04;
    s.connect(f); f.connect(g); g.connect(MG); s.start(); AMB = s;
  } else if (!on && AMB) { try { AMB.stop(); } catch (e) {} AMB = null; }
}
ON(() => window, 'pointerdown', audioInit, {capture: true, passive: true});   /* HB S2 */
ON(() => window, 'keydown', audioInit, {capture: true});   /* HB S3 */
ON(() => document, 'visibilitychange', () => {   /* HB S4 */
  if (!AC) return;
  if (document.hidden) { if (AC.suspend) AC.suspend().catch(() => {}); }
  else if (AC.resume) AC.resume().catch(() => {});   /* HB H2: the context is the app's: always resume on return */
});
/* === 03-assets.js === */
// Art: Southern Front's sprite sheets and where each picture sits in them.
// The atlases below are Southern Front's own (ref/index.html), so every unit looks the same as in that game.
const IMG = {};
const ASSET_LIST = ['map', 'map2', 'map3', 'map4', 'units', 'anim', 'fire', 'act', 'veh', 'veh2', 'struct', 'props', 'proj',
  'fx', 'fx2', 'decals', 'fence', 'cards_idf', 'cards_ham', 'cmd'];
const ASSET_FILE = {map: 'map.jpg', map2: 'map2.jpg', map3: 'map3.jpg', map4: 'map4.jpg', units: 'units.webp', anim: 'anim.webp',
  fire: 'fire.webp', act: 'units_act.webp', veh: 'veh.webp', veh2: 'veh2.webp', struct: 'struct.webp', props: 'props.webp',
  proj: 'proj.webp', fx: 'fx.webp', fx2: 'fx2.webp', decals: 'decals.webp', fence: 'fence.webp', cards_idf: 'cards_idf.webp',
  cards_ham: 'cards_ham.webp', cmd: 'cmd.jpg'};
function loadAssets(onProgress) {
  let done = 0;
  return Promise.all(ASSET_LIST.map(k => new Promise(res => {
    const im = new Image();
    im.onload = () => { IMG[k] = im; done++; onProgress && onProgress(done / ASSET_LIST.length); res(); };
    im.onerror = () => { IMG[k] = null; done++; onProgress && onProgress(done / ASSET_LIST.length); res(); };
    im.src = 'battle/assets/' + ASSET_FILE[k] + '?v=44d3bbdf';   /* HB H3 */
  }))).then(bakeAll);
}

// Soldiers. units.webp: one still per view (behind, side, front). anim.webp: 4 walk frames per view, then 4 falling frames.
const A_UNITS = ['inf', 'eng', 'snp', 'mg', 'atgm', 'mort', 'fgt', 'rpg', 'krn', 'sbm', 'nkb', 'hmo', 'sa7', 'civ0', 'civ1', 'k9'], UROW = {};
A_UNITS.forEach((u, i) => UROW[u] = i);
const UC = {w: 224, h: 208, ax: 112, ay: 194}, UK = 30 / 140;
const AN = {w: 176, h: 160, ax: 88, ay: 150}, ANK = 30 / 104;
const A_ACT = ['inf', 'eng', 'snp', 'mg', 'atgm', 'mort', 'k9', 'fgt', 'nkb', 'rpg', 'krn', 'hmo', 'sa7'], AROW = {};
A_ACT.forEach((u, i) => AROW[u] = i);
const A_FIRE = ['inf', 'eng', 'snp', 'mg', 'atgm', 'mort', 'fgt', 'nkb', 'rpg', 'krn', 'hmo', 'sa7', 'k9'], FIROW = {};
A_FIRE.forEach((u, i) => FIROW[u] = i);
// firing frames per view [behind, side, front]; 0 means that view uses the single aiming pose instead
const FIV = {inf: [3, 3, 3], eng: [3, 3, 3], snp: [0, 3, 0], mg: [0, 3, 0], atgm: [3, 3, 3], mort: [4, 4, 4], fgt: [3, 3, 3], nkb: [3, 3, 3],
  rpg: [3, 3, 3], krn: [3, 0, 3], hmo: [4, 0, 4], sa7: [3, 3, 3], k9: [0, 1, 0]};
const FI = {w: 168, h: 156, ax: 84, ay: 146, k: UK / .75};
// where the muzzle is, by pose and view, in world units at full size
const POSE = {inf: 'st', eng: 'st', fgt: 'st', nkb: 'st', sa7: 'st', sbm: 'st', snp: 'pr', mg: 'pr', atgm: 'kn', rpg: 'kn', krn: 'kn', mort: 'kn', hmo: 'kn', k9: 'st'};
const MZA = {st: {s: [16, -26], b: [10, -27], f: [12, -24]}, pr: {s: [17, -6], b: [0, -13], f: [0, -5]}, kn: {s: [15, -20], b: [14, -21], f: [14, -20]}};

// Vehicles and aircraft, seen from straight above, nose pointing up the sheet. 4.4 sheet px per world unit.
const A_VEH = {mrk: [0, 0, 119, 220], tur: [123, 0, 89, 189], nmr: [216, 0, 130, 220], d9: [350, 0, 113, 202], tec: [467, 0, 54, 132], turPivot: [44.2, 114.5], ppu: 4.4};
const A_VEH2 = {apa: [0, 0, 98, 202], qdc: [102, 0, 72, 75], shb: [178, 0, 70, 97], mtr: [252, 0, 31, 92], jet: [287, 0, 123, 176], uav: [414, 0, 218, 132],
  mrk_w: [636, 0, 107, 220], nmr_w: [747, 0, 95, 220], d9_w: [846, 0, 117, 202], tec_w: [967, 0, 51, 132]};
const VSPR = {};

// Structures, 3 columns (whole, damaged, rubble) x 5 rows. Row 4 holds the box launcher, the covered launch pit and the tunnel shaft.
const A_ST = {hq0: [[222, 250], [218, 238], [208, 156]], op0: [[190, 180], [198, 201], [238, 195]], hq1: [[222, 241], [217, 260], [232, 215]],
  op1: [[190, 166], [198, 224], [215, 184]], dome: [150, 178], lch: [200, 138], tun: [200, 134]};
const STW = 244, STH = 276, STROW = {hq0: 0, op0: 1, hq1: 2, op1: 3};

// Scenery that stands up from the map (trees, houses, poles, barriers), drawn at a quarter of sheet size.
const A_PROPS = {t0: [0, 0, 98, 96], t1: [102, 0, 39, 124], t2: [145, 0, 95, 120], t3: [244, 0, 97, 88], t4: [345, 0, 83, 80], t5: [432, 0, 64, 56],
  h0: [500, 0, 92, 63], h1: [596, 0, 92, 59], h2: [692, 0, 92, 61], h3: [788, 0, 92, 67], h4: [884, 0, 92, 55], h5: [0, 128, 92, 64],
  b0: [96, 128, 136, 110], b1: [236, 128, 136, 105], b2: [376, 128, 144, 131], b3: [524, 128, 144, 122], b4: [672, 128, 136, 135], b5: [812, 128, 152, 136],
  p0: [968, 128, 44, 112], p1: [0, 268, 40, 104], p2: [44, 268, 76, 152], p3: [124, 268, 80, 63], p4: [208, 268, 80, 52], p5: [292, 268, 88, 66]};

// Effects. fx.webp: x medium blast, X big blast, a smoke puff, d dust hit, s spark hit, p smoke burst.
const FXR = {x: [0, 13, 0], X: [1, 14, 0], a: [2, 14, 0], d: [3, 8, 0], s: [3, 8, 8], p: [4, 15, 0]}, FXW = 144, FXH = 96;
// fx2.webp loops: [row, frames, additive, anchor x, anchor y]
// M muzzle star, G side muzzle flash, B back-blast, F rocket flame, D dust cloud, C debris cloud, f fire, S smoke plume
const FX2 = {M: [0, 4, 1, .5, .5], G: [1, 4, 1, .26, .5], B: [2, 8, 1, .88, .64], F: [3, 16, 1, .5, .08], D: [4, 16, 0, .48, .9],
  C: [5, 15, 0, .5, .8], f: [6, 16, 1, .5, .75], S: [7, 16, 0, .31, .88]};
// proj.webp: 0 missile, 1 slim missile, 2 grenade, 3 bomb, 4 tank shell, 5 interceptor, 6 rocket, 7 big bomb (40 x 104 each)
// decals.webp (160 x 160 each, drawn with multiply): 0 crater, 1 scorch, 2 track marks, 3 tyre marks, 4 rubble, 5 burn mark

// Card art: 512 x 288 tiles. [sheet, column, row]
const A_CARDS = {mrk: ['idf', 0, 0], inf: ['idf', 1, 0], eng: ['idf', 2, 0], snp: ['idf', 3, 0], mg: ['idf', 4, 0], k9: ['idf', 5, 0],
  atgm: ['idf', 0, 1], mort: ['idf', 1, 1], nmr: ['idf', 2, 1], d9: ['idf', 3, 1], apa: ['idf', 4, 1], dome: ['idf', 5, 1],
  arty: ['idf', 0, 2], uav: ['idf', 1, 2], med: ['idf', 2, 2], air: ['idf', 3, 2], res: ['idf', 4, 2],
  fgt: ['ham', 0, 0], rpg: ['ham', 1, 0], krn: ['ham', 2, 0], sbm: ['ham', 3, 0], nkb: ['ham', 4, 0], hmo: ['ham', 0, 1], tec: ['ham', 1, 1],
  mtr: ['ham', 2, 1], qdc: ['ham', 3, 1], shb: ['ham', 4, 1], sa7: ['ham', 0, 2], ied: ['ham', 1, 2], lch: ['ham', 2, 2], tun: ['ham', 3, 2], slv: ['ham', 4, 2]};
const CARD_GRID = {idf: [6, 3], ham: [5, 3]};
function artStyle(id) {
  const m = A_CARDS[id]; if (!m) return '';
  const g = CARD_GRID[m[0]];
  return `background-image:url(battle/assets/cards_${m[0]}.webp?v=44d3bbdf);background-size:${g[0] * 100}% ${g[1] * 100}%;background-position:${m[1] / (g[0] - 1) * 100}% ${m[2] / (g[1] - 1) * 100}%`;   /* HB H3 */
}

// Bake each vehicle into a lit top, a black shadow and a darker body for the stacked side layers.
function bakeAll() {
  const mk = (im, r, fill) => {
    const c = document.createElement('canvas'); c.width = r[2]; c.height = r[3];
    const g = c.getContext('2d'); g.drawImage(im, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
    if (fill) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = fill; g.fillRect(0, 0, r[2], r[3]); }
    return c;
  };
  if (IMG.veh) for (const k of ['mrk', 'tur', 'nmr', 'd9', 'tec']) {
    const r = A_VEH[k];
    VSPR[k] = {top: mk(IMG.veh, r), sh: mk(IMG.veh, r, '#000'), dark: mk(IMG.veh, r, 'rgba(26,22,15,.55)'), burnt: mk(IMG.veh, r, 'rgba(14,12,10,.8)'),
      w: r[2] / A_VEH.ppu, h: r[3] / A_VEH.ppu};
  }
  if (IMG.veh2) for (const k in A_VEH2) {
    const r = A_VEH2[k];
    VSPR[k] = {top: mk(IMG.veh2, r), sh: mk(IMG.veh2, r, '#000'), dark: mk(IMG.veh2, r, 'rgba(20,18,14,.5)'), w: r[2] / 4.4, h: r[3] / 4.4};
  }
}
/* === 04-draw.js === */
// Drawing helpers. ctx is the battlefield canvas, already scaled so that 1 unit = 1 world unit.
// GG is the ground layer: the painted map plus every crater and scorch mark, drawn once and kept.
let ctx = null, GG = null, GC = null;
const US = .8;   // soldiers and vehicles are drawn at 80%, so buildings and trees read closer to scale (as in Southern Front)
const SIDE = ['#5b9bf0', '#e0604f'], AMBER = '#e6b545';

// A soldier. view: 'b' walking up the screen, 's' side, 'f' coming down the screen.
// mode: 'walk' (ph = walk phase in radians), 'fire' (fr = firing frame), 'aim', 'stand', 'die' (fr 0..3).
function drawMan(id, view, x, y, flip, mode, ph, fr, sc, alpha, flash) {
  const row = UROW[id]; if (row === undefined || !IMG.units) return false;
  const g = ctx, col = view === 'b' ? 0 : view === 's' ? 1 : 2;
  let im = IMG.units, sw = UC.w, sh = UC.h, sx = col * sw, sy = row * sh, ax = UC.ax, ay = UC.ay, k = UK;
  if ((mode === 'walk' || mode === 'die') && IMG.anim) {
    im = IMG.anim; sw = AN.w; sh = AN.h; ax = AN.ax; ay = AN.ay; k = ANK; sy = row * sh;
    sx = (mode === 'die' ? 12 + clamp(fr | 0, 0, 3) : col * 4 + (Math.floor(ph / 1.5708) & 3)) * sw;
  } else if (mode === 'fire' && IMG.fire && FIV[id] && FIV[id][col]) {
    im = IMG.fire; sw = FI.w; sh = FI.h; ax = FI.ax; ay = FI.ay; k = FI.k;
    sx = (col * 4 + Math.min(fr | 0, FIV[id][col] - 1)) * sw; sy = FIROW[id] * sh;
  } else if ((mode === 'fire' || mode === 'aim') && IMG.act && AROW[id] !== undefined) { im = IMG.act; sy = AROW[id] * sh; }
  k *= (sc || 1) * US;
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1); if (alpha !== undefined) g.globalAlpha = alpha;
  g.drawImage(im, sx, sy, sw, sh, -ax * k, -ay * k, sw * k, sh * k);
  if (flash > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(.7, flash); g.drawImage(im, sx, sy, sw, sh, -ax * k, -ay * k, sw * k, sh * k); }
  g.restore(); return true;
}
// Which way a soldier faces when looking along heading e.a (radians, 0 = right, PI/2 = down the screen).
// Side view faces right; fl mirrors it. A little stickiness stops figures flickering between views on diagonals.
function face(e) {
  const s = Math.sin(e.a), c = Math.cos(e.a), ac = Math.abs(c), pr = e.aim && POSE[e.id] === 'pr';
  if (ac > (pr ? .45 : .82) || (e.vw === 's' && ac > (pr ? .3 : .6))) e.vw = 's'; else e.vw = s < 0 ? 'b' : 'f';
  if (c > .15) e.fl = 0; else if (c < -.15) e.fl = 1; else if (e.fl === undefined) e.fl = 0;
}
function muzzle(id, view, flip, sc) {
  const m = MZA[POSE[id] || 'st'][view] || [0, -20], k = (sc || 1) * US;
  return [m[0] * k * (flip ? -1 : 1), m[1] * k];
}
// A soft shadow under anything that stands on the ground.
function shadow(x, y, rx, a) { ctx.fillStyle = 'rgba(0,0,0,' + (a || .28) + ')'; el(ctx, x + rx * .25, y + 1, rx, rx * .42); ctx.fill(); }

// One layer of a top-down sprite, at height z, turned to heading a.
function vlay(x, y, z, a, cv, w, h, px, py) {
  ctx.save(); ctx.translate(x, y - z); ctx.scale(1, SQ); ctx.rotate(a + Math.PI / 2);
  ctx.drawImage(cv, -(px === undefined ? w / 2 : px), -(py === undefined ? h / 2 : py), w, h); ctx.restore();
}
// A ground vehicle: a few darker layers stacked under the lit top give it height. ha = hull heading, ta = turret heading.
function drawVeh(id, x, y, ha, ta, burnt, recoil, sc) {
  const v = VSPR[id]; if (!v) return false;
  const s = (sc || 1) * US, w = v.w * s, h = v.h * s, H_ = id === 'tec' ? 4 : 7, a = mang(ha);
  ctx.save(); ctx.globalAlpha = .3; vlay(x + 4, y + 3, 0, a, v.sh, w, h); ctx.restore();
  for (let z = 0; z < H_; z++) vlay(x, y, z * s, a, burnt ? v.burnt : v.dark, w, h);
  vlay(x, y, H_ * s, a, burnt ? v.burnt : v.top, w, h);
  if (id === 'mrk') {
    const t = VSPR.tur; if (!t) return true;
    const tw = t.w * s, th = t.h * s, px = A_VEH.turPivot[0] / A_VEH.ppu * s, py = (A_VEH.turPivot[1] / A_VEH.ppu - (recoil || 0) * 1.8) * s, b = mang(ta);
    for (let z = H_ + 1; z < H_ + 3; z++) vlay(x, y, z * s, b, burnt ? t.burnt : t.dark, tw, th, px, py);
    vlay(x, y, (H_ + 3) * s, b, burnt ? t.burnt : t.top, tw, th, px, py);
  }
  return true;
}
// Something in the air: its shadow on the ground, its body lifted by alt.
function drawAir(id, x, y, alt, a, sc, alpha) {
  const v = VSPR[id]; if (!v) return false;
  const s = (sc || 1) * US, w = v.w * s, h = v.h * s;
  ctx.save(); ctx.globalAlpha = .22 * (alpha === undefined ? 1 : alpha); vlay(x + alt * .35, y + alt * .2, 0, a, v.sh, w * .9, h * .9); ctx.restore();
  ctx.save(); if (alpha !== undefined) ctx.globalAlpha = alpha; vlay(x, y - alt, 0, a, v.top, w, h); ctx.restore();
  return true;
}
// A structure from struct.webp. key: hq0 command post, op0 machine-gun bunker, hq1 camouflaged building, op1 pillbox.
// dm: 0 whole, 1 damaged, 2 rubble. ww: width on the ground in world units. The picture stands on y.
function drawStruct(key, dm, x, y, ww, alpha) {
  const im = IMG.struct; if (!im) return false;
  const d = A_ST[key][dm], k = ww / A_ST[key][0][0], w = d[0] * k, h = d[1] * k;
  if (alpha !== undefined) { ctx.save(); ctx.globalAlpha = alpha; }
  ctx.drawImage(im, dm * STW + (STW - d[0]) / 2, STROW[key] * STH + STH - 6 - d[1], d[0], d[1], x - w / 2, y - h, w, h);
  if (alpha !== undefined) ctx.restore();
  return h;
}
// Row 4 of struct.webp: col 0 the box launcher (Iron Dome), col 1 a covered launch pit, col 2 a tunnel shaft.
function drawSite(key, x, y, w, alpha) {
  const im = IMG.struct, d = A_ST[key]; if (!im || !d) return false;
  const col = {dome: 0, lch: 1, tun: 2}[key], h = d[1] * w / d[0];
  if (alpha !== undefined) { ctx.save(); ctx.globalAlpha = alpha; }
  ctx.drawImage(im, col * STW + (STW - d[0]) / 2, 4 * STH + STH - 6 - d[1], d[0], d[1], x - w / 2, y - h, w, h);
  if (alpha !== undefined) ctx.restore();
  return h;
}
function drawProp(n, x, y, sway) {
  const r = A_PROPS[n]; if (!r || !IMG.props) return;
  const w = r[2] / 4, h = r[3] / 4;
  if (n[0] === 't' && sway) {
    ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, Math.sin(sway + x) * .035, 1, 0, 0);
    ctx.drawImage(IMG.props, r[0], r[1], r[2], r[3], -w / 2, -h, w, h); ctx.restore();
  } else ctx.drawImage(IMG.props, r[0], r[1], r[2], r[3], x - w / 2, y - h, w, h);
}
// Flat shadow cast by a standing prop, baked onto the ground layer once.
function propShadow(g, n, x, y) {
  const r = A_PROPS[n]; if (!r || !IMG.props) return;
  const w = r[2] / 4, h = r[3] / 4, t = document.createElement('canvas'); t.width = r[2]; t.height = r[3];
  const tc = t.getContext('2d'); tc.drawImage(IMG.props, r[0], r[1], r[2], r[3], 0, 0, r[2], r[3]);
  tc.globalCompositeOperation = 'source-in'; tc.fillStyle = '#000'; tc.fillRect(0, 0, r[2], r[3]);
  g.save(); g.translate(x, y); g.transform(1, 0, -.6, -.27, 0, 0); g.globalAlpha = .34; g.drawImage(t, -w / 2, -h, w, h); g.restore();
}
function fxDraw(key, fr, x, y, w, al) {
  const R = FXR[key], im = IMG.fx; if (!im || !R) return;
  const h = w * FXH / FXW;
  if (al !== undefined) { ctx.save(); ctx.globalAlpha = clamp(al, 0, 1); }
  ctx.drawImage(im, (R[2] + fr) * FXW, R[0] * FXH, FXW, FXH, x - w / 2, y - h / 2, w, h);
  if (al !== undefined) ctx.restore();
}
function fx2Draw(key, fr, x, y, w, rot, al) {
  const R = FX2[key], im = IMG.fx2; if (!im || !R) return;
  const h = w * FXH / FXW;
  ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot);
  if (R[2]) ctx.globalCompositeOperation = 'lighter';
  if (al !== undefined) ctx.globalAlpha = clamp(al, 0, 1);
  ctx.drawImage(im, (fr % R[1]) * FXW, R[0] * FXH, FXW, FXH, -w * R[3], -h * R[4], w, h); ctx.restore();
}
function projDraw(i, x, y, ang, len) {
  const im = IMG.proj; if (!im) return;
  const w = len * 40 / 104;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2); ctx.drawImage(im, i * 40, 0, 40, 104, -w / 2, -len / 2, w, len); ctx.restore();
}
// Marks on the ground stay for the rest of the battle.
function decal(i, x, y, sz, rot, al) {
  const im = IMG.decals; if (!im || !GG) return;
  GG.save(); GG.globalCompositeOperation = 'multiply'; GG.globalAlpha = al || 1; GG.translate(x, y); GG.scale(1, .72); GG.rotate(rot || 0);
  GG.drawImage(im, (i % 3) * 160, Math.floor(i / 3) * 160, 160, 160, -sz / 2, -sz / 2, sz, sz); GG.restore();
}
function hpBar(x, y, w, k, col) {
  if (y < 3) y = 3;
  ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, 4.5);
  ctx.fillStyle = k > .5 ? (col || '#8fc46a') : k > .25 ? AMBER : '#e0604f'; ctx.fillRect(x - w / 2, y, w * clamp(k, 0, 1), 2.5);
}
// A range ring. Ranges are measured on the map as plain distance, so the ring is a true circle.
function ring(x, y, r, col, fillA, lw) {
  el(ctx, x, y, r, r);
  if (fillA) { ctx.globalAlpha = fillA; ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1; }
  ctx.strokeStyle = col; ctx.lineWidth = lw || 1.2; ctx.stroke();
}
/* === 05-path.js === */
// Routes: a route is a polyline of world points. Enemies keep a distance s along it.
function mkRoute(pts) {
  const P = pts.map(p => ({x: p[0], y: p[1]})), L = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + dist(P[i - 1].x, P[i - 1].y, P[i].x, P[i].y));
  return {P, L, len: L[L.length - 1]};
}
// Position and heading at distance s along route r.
function routeAt(r, s) {
  const P = r.P, L = r.L;
  if (s <= 0) return {x: P[0].x, y: P[0].y, a: Math.atan2(P[1].y - P[0].y, P[1].x - P[0].x), i: 0};
  if (s >= r.len) { const n = P.length - 1; return {x: P[n].x, y: P[n].y, a: Math.atan2(P[n].y - P[n - 1].y, P[n].x - P[n - 1].x), i: n - 1}; }
  let lo = 0, hi = L.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] <= s) lo = m; else hi = m; }
  const t = (s - L[lo]) / (L[hi] - L[lo] || 1), a = P[lo], b = P[hi];
  return {x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, a: Math.atan2(b.y - a.y, b.x - a.x), i: lo};
}
// Distance along route r where it first crosses the line y = Y (going down the screen), or -1.
function routeCrossY(r, Y) {
  const P = r.P, L = r.L;
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i];
    if ((a.y - Y) * (b.y - Y) <= 0 && a.y !== b.y) { const t = (Y - a.y) / (b.y - a.y); return {s: L[i - 1] + (L[i] - L[i - 1]) * t, x: a.x + (b.x - a.x) * t}; }
  }
  return null;
}
// The nearest point of route r to (x, y): distance to it and its s.
function routeNear(r, x, y) {
  let best = {d: 1e9, s: 0, x: 0, y: 0};
  for (let i = 1; i < r.P.length; i++) {
    const a = r.P[i - 1], b = r.P[i], q = segNear(x, y, a.x, a.y, b.x, b.y);
    if (q.d < best.d) best = {d: q.d, s: r.L[i - 1] + (r.L[i] - r.L[i - 1]) * q.t, x: q.x, y: q.y};
  }
  return best;
}
/* === 06-data.js === */
// Game data: your cards, the enemy, the specials. Numbers come from Southern Front's tables, scaled for a defence (notes/SPEC.md).
// Damage classes: inf = soldiers, veh = vehicles, air = drones, bld = tunnel shafts and gates.

// ---------- your positions ----------
// rng in world units, dmg per shot, rate = seconds between shots, hp = health of the whole position.
// men: soldiers drawn on the spot (they drop out as health falls). up: the two upgrades.
// h: the Hebrew name, a key of HEB_T (58-heb.js); hs: the card face when it says another word; hf: the upgrade's effect.   /* HB L1 */
const CARDS = {
  inf: {id: 'inf', h: 'rifles', name: 'Rifle Squad', short: 'Rifles', cost: 3, rng: 62, dmg: 16, rate: .6, hp: 675, men: 3, aa: 1,   /* HB L1 */
    mul: {inf: 1, veh: .15, air: 1, bld: 1}, spr: 'inf',
    line: 'Three riflemen. Hits fighters and drones.',
    up: [{h: 'sandbags', hf: 'stronger', label: 'Sandbags', fx: 'More health', hp: 1020}, {h: 'rifle4', hf: 'faster', label: '4th rifleman', fx: 'More fire', hp: 1360, men: 4}]},   /* HB L1 */
  mg: {id: 'mg', h: 'negev', name: 'Negev MG', short: 'MG', cost: 3, rng: 80, dmg: 11, rate: .15, hp: 360, men: 1, aa: 1, pin: 1,   /* HB L1 */
    mul: {inf: 1, veh: .15, air: 1, bld: .5}, spr: 'mg',
    line: 'Fast fire. Slows fighters. Hits drones.',
    up: [{h: 'beltbox', hf: 'stronger', label: 'Belt box', fx: 'More damage', dmg: 14}, {h: 'bunker', hf: 'stronger', label: 'MG bunker', fx: 'Much tougher', hp: 860, bunker: 'op0', armor: .5}]},   /* HB L1 */
  snp: {id: 'snp', h: 'sniper', name: 'Sniper Team', short: 'Sniper', cost: 3, rng: 115, dmg: 150, rate: 2, hp: 260, men: 2,   /* HB L1 */
    mul: {inf: 1, veh: .05, air: 0, bld: .1}, spr: 'snp', prefer: 'shooters',
    line: 'Goes for RPG, Kornet and mortar crews.',
    up: [{h: 'spotter', hf: 'farther', label: 'Spotter', fx: 'Longer reach', rng: 135}, {h: 'camo', hf: 'stronger', label: 'Camo post', fx: 'Hits harder', hp: 660, dmg: 220, bunker: 'hq1'}]},   /* HB L1 */
  atgm: {id: 'atgm', h: 'spike', name: 'Spike Missile Team', short: 'Spike', cost: 4, rng: 120, dmg: 300, rate: 3.2, hp: 240, men: 2, missile: 1,   /* HB L1 */
    mul: {inf: .4, veh: 1, air: 0, bld: .6}, spr: 'atgm', prefer: 'veh',
    line: 'Guided missiles. Stops pickups.',
    up: [{h: 'reload', hf: 'faster', label: 'Fast reload', fx: 'Fires faster', rate: 2.4}, {h: 'tandem', hf: 'stronger', label: 'Tandem', fx: 'Hits harder', dmg: 420}]},   /* HB L1 */
  mort: {id: 'mort', h: 'mortar', name: '120mm Mortar', short: 'Mortar', cost: 4, rng: 130, min: 30, dmg: 90, rate: 2.8, splash: 26, hp: 260, men: 2, arc: 1,   /* HB L1 */
    mul: {inf: 1, veh: .4, air: 0, bld: .5}, spr: 'mort',
    line: 'Shells land on groups. Long range.',
    up: [{h: 'heavy', hf: 'stronger', label: 'Heavy rounds', fx: 'Bigger blast', splash: 34}, {h: 'pit', hf: 'faster', label: 'Mortar pit', fx: 'Fires faster', hp: 660, rate: 2.2, bunker: 'op1'}]},   /* HB L1 */
  dome: {id: 'dome', h: 'irondome', hs: 'dome', name: 'Iron Dome', short: 'Dome', cost: 4, rng: 150, rate: .3, hp: 600, dome: 1, hit: .9,   /* HB L1 */
    mul: {inf: 0, veh: 0, air: 0, bld: 0}, spr: 'dome',
    line: 'Shoots down rockets near it.',
    up: [{h: 'launch2', hf: 'faster', label: '2nd launcher', fx: 'Fires faster', rate: .24}, {h: 'dronekill', hf: 'dronestoo', label: 'Drone kill', fx: 'One-way drones too', drones: 1}]},   /* HB L1 */
  mrk: {id: 'mrk', h: 'merkava', name: 'Merkava Mk 4', short: 'Merkava', cost: 7, rng: 95, dmg: 170, rate: 2, splash: 14, hp: 1440, tank: 1,   /* HB L1 */
    mul: {inf: 1, veh: 1, air: 0, bld: .8}, spr: 'mrk',
    line: 'Tough tank. Its shells hit groups.',
    up: [{h: 'trophy', hf: 'shield', label: 'Trophy', fx: 'Blocks missiles', trophy: 2}, {h: 'barak', hf: 'stronger', label: 'Barak', fx: 'Stronger tank', rng: 105, dmg: 185, hp: 1620, trophy: 3}]},   /* HB L1 */
  k9: {id: 'k9', h: 'dogs', name: 'Oketz K9', short: 'K9', cost: 2, action: 1, dogs: 2, dmg: 45, rate: .6, hp: 165, spd: 40, life: 15,   /* HB L1 */
    mul: {inf: 1, veh: 0, air: 0, bld: 0}, spr: 'k9',
    line: 'Two dogs chase fighters that got past the fence.'},
};
const CARD_ORDER = ['inf', 'mg', 'snp', 'dome', 'atgm', 'mort', 'k9', 'mrk'];
const UPG_COST = [3, 4], JOB_COST = 2;

// ---------- the enemy ----------
// spd in world units per second (on your side; x1.5 in the city). gate = damage per second when cutting.
// fire: [range, damage per shot, seconds between shots]; leak = outpost points lost if it reaches the outpost.
const FOES = {
  fgt: {id: 'fgt', h: 'armed', name: 'Fighters', hp: 100, spd: 16, cls: 'inf', spr: 'fgt', gate: 8, fire: [55, 6, .6], bounty: .3, leak: 1, n: 4,   /* HB L1 */
    line: 'Cut the gate and shoot your positions.'},
  rpg: {id: 'rpg', h: 'rpg', name: 'RPG team', hp: 100, spd: 14, cls: 'inf', spr: 'rpg', gate: 0, fire: [70, 90, 3], stop: 1, rocket: 1, ammo: 4, bounty: .5, leak: 1, n: 2,   /* HB L1 */
    line: 'Stops to fire rockets at your positions.'},
  krn: {id: 'krn', h: 'kornet', name: 'Kornet team', hp: 110, spd: 11, cls: 'inf', spr: 'krn', gate: 0, fire: [128, 200, 4], stop: 1, missile: 1, hold: 1, ammo: 5, bounty: 1, leak: 1, n: 1,   /* HB L1 */
    line: 'Hits tanks and the Dome from far away.'},
  nkb: {id: 'nkb', h: 'nukhba', name: 'Nukhba squad', hp: 200, spd: 17, cls: 'inf', spr: 'nkb', gate: 8, charge: 400, fire: [62, 11, .5], bounty: .6, leak: 2, n: 3,   /* HB L1 */
    line: 'Tough. Blows the gate with a charge.'},
  hmo: {id: 'hmo', h: 'mcrew', name: 'Mortar crew', hp: 120, spd: 10, cls: 'inf', spr: 'hmo', gate: 0, fire: [140, 62, 2.8], splash: 24, stop: 1, arc: 1, hold: 1, ammo: 8, bounty: 1, leak: 1, n: 1,   /* HB L1 */
    line: 'Shells your positions from the strip.'},
  tec: {id: 'tec', h: 'pickup', name: 'Pickup', hp: 360, spd: 23, cls: 'veh', spr: 'tec', gate: 0, ram: 200, fire: [78, 4, .15], bounty: 2, leak: 3, n: 1,   /* HB L1 */
    line: 'Armoured. Rams the gate. Spike stops it.'},
  hvy: {id: 'hvy', h: 'hvy', name: FUN_TXT.HVY_BANNER, hp: FUN.HVY.HP, spd: FUN.HVY.SPD, cls: 'veh', spr: 'tec', sc: FUN.HVY.SC, gate: 0, ram: FUN.HVY.RAM,   /* HB S20 L1: the heavy vehicle (SPEC-FUN 8.1): the pickup's sprite drawn larger; FUN and FUN_TXT are 00-fun.js */
    fire: FUN.HVY.FIRE, bounty: FUN.HVY.BOUNTY, leak: FUN.HVY.LEAK, n: 1, big: 1, line: FUN_TXT.HVY_LINE},   /* HB S20: never in ENDLESS_JOIN, so never in Hold the Line */
  mtr: {id: 'mtr', h: 'raiders', name: 'Raiders', hp: 80, spd: 40, cls: 'inf', spr: 'mtr', gate: 8, bounty: .3, leak: 1, n: 3, bike: 1,   /* HB L1 */
    line: 'Fast. Race for any gap in the fence.'},
  qdc: {id: 'qdc', h: 'drone', name: 'Quadcopter', hp: 90, spd: 22, cls: 'air', spr: 'qdc', air: 1, alt: 18, drop: [70, 18, 2.2], ammo: 6, bounty: .5, leak: 0, n: 1,   /* HB L1 */
    line: 'Drops grenades, then flies home.'},
  shb: {id: 'shb', h: 'oneway', name: 'One-way drone', hp: 130, spd: 45, cls: 'air', spr: 'shb', air: 1, alt: 20, boom: 300, bounty: 1, leak: 2, n: 1, oneway: 1,   /* HB L1 */
    line: 'Dives at the outpost. Shoot it down.'},
  zou: {id: 'zou', h: 'glider', name: 'Glider drone', hp: 100, spd: 34, cls: 'air', spr: 'shb', sc: .9, air: 1, alt: 20, boom: 260, bounty: 1, leak: 2, n: 1, oneway: 1, hunts: 1,   /* HB L1 */
    line: 'Goes for your Iron Dome first.'},
};
const FOE_CODE = {F: 'fgt', R: 'rpg', K: 'krn', N: 'nkb', M: 'hmo', T: 'tec', B: 'mtr', Q: 'qdc', S: 'shb', Z: 'zou'};

// ---------- specials: aimed on the map, recharge over time, cost nothing ----------
const SPECIALS = {
  arty: {id: 'arty', h: 'arty', name: 'Artillery', r: 36, dmg: 240, delay: 1.6, cd: 40, art: 'arty', line: 'Shells land on the circle.'},   /* HB L1 */
  uav: {id: 'uav', h: 'uav', name: 'Drone strike', short: 'Drone', r: 20, dmg: 480, delay: .7, cd: 30, art: 'uav', line: 'A precise missile. Small circle.'},   /* HB L1 */
  apa: {id: 'apa', h: 'heli', name: 'Apache', r: 30, dmg: 38, rate: .3, rng: 95, life: 12, cd: 60, art: 'apa', line: 'Circles the spot for 12 seconds and fires.'},   /* HB L1 */
  air: {id: 'air', h: 'plane', name: 'Air strike', short: 'Air strike', r: 50, dmg: 620, delay: 1.2, cd: 75, art: 'air', line: 'Bombs a wide circle.'},   /* HB L1 */
};
const SPECIAL_ORDER = ['arty', 'uav', 'apa', 'air'];
/* === 07-maps.js === */
// The four battlefields. World units; the fence runs across at y = 264.
// north: enemy routes down the city streets to the strip lane. south: from each gate to the outpost's door.
// spots: where positions can be built. tunnels: where shafts can open. homes: farm houses (scenery only:
// no spots, no strikes, no route through them). noBuild: greenhouses.
const FENCE = {y: 264, h: 15, w: 10.5, n: 35};
const GATE_STOP = 258;
const MAPS = [
  {id: 'farms', h: 'farms', name: 'Border Farms', img: 'map', stripTop: 227, laneY: 246,   /* HB L2 */
    gates: [['W', 79], ['C', 182], ['E', 283]],
    north: [[[79, -12], [79, 246]], [[182, -12], [182, 246]], [[283, -12], [283, 246]],
      [[-12, 144], [79, 144], [79, 246]], [[372, 60], [283, 60], [283, 246]], [[-12, 60], [182, 60], [182, 246]]],
    northGate: ['W', 'C', 'E', 'W', 'E', 'C'],
    south: {W: [[79, 270], [44, 270], [38, 290], [34, 326]],
      C: [[182, 270], [79, 270], [44, 270], [38, 290], [34, 326]],
      E: [[283, 270], [182, 270], [79, 270], [44, 270], [38, 290], [34, 326]]},
    outpost: [28, 344],
    spots: [[100, 296], [145, 300], [210, 298], [256, 298], [318, 294], [80, 332], [112, 370], [148, 416], [334, 370], [102, 474]],
    tunnels: [[72, 302], [160, 334], [300, 336]],
    homes: [[188, 352, 104, 62]], noBuild: [[54, 350, 30, 30]],
    props: [['p5', 163, 276], ['p5', 202, 276], ['t5', 320, 300], ['t4', 300, 332], ['t2', 96, 374], ['t3', 22, 402], ['t4', 332, 402],
      ['t5', 140, 412], ['t2', 192, 426], ['p0', 20, 448], ['p0', 112, 448], ['p0', 250, 448], ['p0', 340, 448], ['t1', 150, 474], ['t1', 234, 474], ['t0', 338, 472]]},
  {id: 'industrial', h: 'industry', name: 'Industrial Zone', img: 'map3', stripTop: 245, laneY: 254,   /* HB L2 */
    gates: [['W', 79], ['C', 181], ['E', 281]],
    north: [[[79, -12], [79, 254]], [[181, -12], [181, 254]], [[281, -12], [281, 254]],
      [[-12, 145], [79, 145], [79, 254]], [[372, 145], [281, 145], [281, 254]], [[-12, 66], [181, 66], [181, 254]]],
    northGate: ['W', 'C', 'E', 'W', 'E', 'C'],
    south: {W: [[79, 270], [97, 286], [97, 432], [120, 432], [130, 444]],
      C: [[181, 270], [186, 286], [186, 432], [146, 432], [138, 444]],
      E: [[281, 270], [281, 286], [281, 432], [186, 432], [146, 432], [138, 444]]},
    outpost: [134, 466],
    spots: [[76, 316], [128, 300], [160, 334], [316, 300], [316, 342], [52, 374], [140, 380], [234, 398], [324, 384], [56, 468], [214, 468], [300, 470]],
    tunnels: [[40, 410], [240, 360], [332, 418]],
    homes: [], noBuild: [[0, 270, 62, 74], [217, 270, 50, 76]],
    props: [['p0', 20, 448], ['p0', 250, 448], ['p0', 340, 448]]},
  {id: 'camp', h: 'camp', name: 'The Camp', img: 'map2', stripTop: 227, laneY: 246,   /* HB L2 */
    gates: [['W', 79], ['C', 182], ['E', 284]],
    north: [[[79, -12], [79, 246]], [[182, -12], [182, 246]], [[284, -12], [284, 246]],
      [[-12, 144], [79, 144], [79, 246]], [[372, 144], [284, 144], [284, 246]], [[-12, 60], [182, 60], [182, 246]]],
    northGate: ['W', 'C', 'E', 'W', 'E', 'C'],
    south: {W: [[79, 270], [82, 280], [82, 392], [96, 404]],
      C: [[182, 270], [166, 284], [166, 437], [126, 437], [112, 428]],
      E: [[284, 270], [240, 276], [238, 344], [166, 344], [166, 437], [126, 437], [112, 428]]},
    outpost: [104, 413],
    spots: [[124, 300], [38, 302], [206, 304], [276, 312], [328, 300], [124, 352], [36, 370], [334, 384], [56, 470], [150, 474], [236, 478]],
    tunnels: [[36, 428], [220, 330], [110, 500]],
    homes: [[188, 356, 102, 78]], noBuild: [],
    props: [['p0', 191, 92], ['p0', 191, 178], ['p1', 71, 170], ['p1', 291, 172]]},
  {id: 'ruins', h: 'ruins', name: 'The Ruins', img: 'map4', stripTop: 227, laneY: 246,   /* HB L2 */
    gates: [['W', 79], ['C', 182], ['E', 284]],
    north: [[[79, -12], [79, 246]], [[182, -12], [182, 246]], [[284, -12], [284, 246]],
      [[-12, 144], [79, 144], [79, 246]], [[372, 144], [284, 144], [284, 246]], [[-12, 60], [182, 60], [182, 246]]],
    northGate: ['W', 'C', 'E', 'W', 'E', 'C'],
    south: {W: [[79, 270], [108, 298], [138, 312], [140, 330], [146, 354], [150, 392], [146, 426], [100, 430], [82, 446]],
      C: [[182, 270], [164, 300], [138, 312], [140, 330], [146, 354], [150, 392], [146, 426], [100, 430], [82, 446]],
      E: [[284, 270], [262, 300], [200, 310], [138, 312], [140, 330], [146, 354], [150, 392], [146, 426], [100, 430], [82, 446]]},
    outpost: [70, 468],
    spots: [[40, 298], [226, 284], [334, 290], [62, 352], [104, 388], [98, 326], [318, 350], [330, 412], [240, 474], [134, 478], [28, 420]],
    tunnels: [[40, 386], [204, 500], [296, 318]],
    homes: [[184, 366, 96, 58]], noBuild: [],
    props: [['p3', 150, 241], ['p3', 262, 244], ['p4', 28, 243]]},
];
// City blocks (from Southern Front) block strikes: nothing is aimed into the city.
const BLOCKS_STD = [[0, 0, 66, 48], [92, 0, 40, 48], [132, 0, 34, 14], [195, 0, 27, 13], [222, 0, 49, 48], [297, 0, 63, 48],
  [0, 72, 66, 26], [0, 98, 36, 34], [92, 72, 41, 60], [133, 84, 36, 48], [195, 86, 27, 46], [222, 72, 49, 60], [297, 72, 63, 26], [326, 98, 34, 34],
  [0, 156, 66, 71], [92, 156, 77, 71], [195, 156, 76, 71], [297, 156, 63, 71]];
const BLOCKS_IND = [[0, 0, 68, 61], [90, 0, 65, 61], [204, 0, 65, 63], [292, 0, 68, 19], [0, 70, 68, 26], [0, 96, 35, 41], [90, 70, 71, 61], [292, 70, 68, 27],
  [325, 97, 35, 40], [0, 151, 68, 89], [90, 151, 20, 14], [90, 165, 71, 75], [205, 160, 11, 15], [247, 157, 20, 31], [264, 204, 10, 17], [293, 152, 67, 88]];
MAPS.forEach(m => { m.blocks = m.id === 'industrial' ? BLOCKS_IND : BLOCKS_STD; });
/* === 08-missions.js === */
// The campaign: 12 missions over the four maps. A wave is written as tokens:
//   8F  = 8 fighters        2N = 2 Nukhba squads   1R = 1 RPG team   1K = Kornet team   1M = mortar crew
//   1T  = pickup            2B = 2 raider groups   3Q = quadcopters  1S = one-way drone 1Z = glider drone
//   r6  = a salvo of 6 rockets at 15 s    r6@30 = at 30 s
//   s2:4 = tunnel spot 2 digs at 20 s and its shaft sends 4 fighters
//   @CW = groups only use the streets to gates C and W
// hp: the mission's health factor. sup: starting supply. cards: what is in the tray. add: the card or special it unlocks.
// h: the Hebrew name, ho: the Hebrew order, eo: what the order means. A brief is a lesson line (hebLes): {repair} is a Hebrew button.   /* HB L3 */
const MISSIONS = [
  {h: 'm1', ho: 'o1', eo: 'Build and hold', name: 'First Contact', map: 0, hp: 1, sup: 8, cards: ['inf', 'mg'], sp: [], tut: 1,   /* HB L3 */
    brief: 'Fighters are coming for the fence. Build on the spots and hold the outpost.',
    waves: ['4F @C', '6F @CW', '8F @CE', '10F', '14F'], add: 'snp'},
  {h: 'm2', ho: 'o2', eo: 'Repair positions', name: 'Return Fire', map: 0, hp: 1, sup: 8, cards: ['inf', 'mg', 'snp'], sp: [],   /* HB L3 */
    brief: 'They will hit back now. Tap a damaged position, then {repair} (Repair): engineers fix it.', meet: ['rpg', 'hmo'],   /* HB L3 */
    waves: ['6F 1R @C', '6F 2R', '8F 1M @CW', '8F 2R 1M @WE', '10F 3R', '12F 2R 2M'], add: 'dome'},
  {h: 'm3', ho: 'o3', eo: 'Deploy the Iron Dome', name: 'Red Alert', map: 0, hp: 1.05, sup: 8, cards: ['inf', 'mg', 'snp', 'dome'], sp: [], meet: ['rockets'],   /* HB L3 */
    brief: 'Put the Iron Dome where it covers your positions and the outpost.',
    waves: ['6F @C r4', '8F 1R r6', '8F 1M r6@8 r6@30', '10F 2R r8', '12F 1M r10', '14F 2R 1M r6 r12@35'], add: 'arty'},
  {h: 'm4', ho: 'o4', eo: 'Reinforce gates', name: 'Breach', map: 1, hp: 1.1, sup: 10, cards: ['inf', 'mg', 'snp', 'dome'], sp: ['arty'], meet: ['nkb', 'mtr'],   /* HB L3 */
    brief: 'Tap a gate to reinforce it. {arty} (Artillery) is yours: drag it onto a group in the open.',   /* HB L3 */
    waves: ['8F 1N @C', '8F 2B @WE', '6F 2N 1R', '10F 3B r6', '8F 2N 2B 1M', '12F 2N 2R r8', '14F 3N 3B 1M'], add: 'atgm'},
  {h: 'm5', ho: 'o5', eo: 'Stop vehicles', name: 'Steel on the Road', map: 1, hp: 1.15, sup: 10, cards: ['inf', 'mg', 'snp', 'dome', 'atgm'], sp: ['arty'], meet: ['tec', 'hvy'],   /* HB S21 L3: Mission 5's briefing also meets the heavy vehicle (SPEC-FUN 8.1) */
    brief: '{rifles} (Rifles) and {negev} (MGs) barely scratch vehicles. {spike} (Spike) missiles stop them.',   /* HB L3 */
    waves: ['8F 1T @C', '8F 1T 1R', '10F 2T r6', '8F 2N 1T 1M', '12F 2T 2B', '10F 3T 2R r8', '14F 3T 2N 1M r8'], add: 'mort'},
  {h: 'm6', ho: 'o6', eo: 'Collapse tunnels', name: 'Underground', map: 1, hp: 1.2, sup: 10, cards: ['inf', 'mg', 'snp', 'dome', 'atgm', 'mort'], sp: ['arty'], meet: ['tunnel'],   /* HB L3 */
    brief: 'Tap a shaft, then {collapse} (Collapse): engineers bring it down before it empties.',   /* HB L3 */
    waves: ['8F @C s2:4', '10F 1T s1:4', '8F 2N r6 s3:6', '10F 2T 1M', '10F 2B s1:6 s3:6', '12F 2N 2T r8', '12F 2R 1M s1:6 s2:6', '16F 3N 2T r10 s2:8'], add: 'k9'},
  {h: 'm7', ho: 'o7', eo: 'Shoot down drones', name: 'Eyes in the Sky', map: 2, hp: 1.25, sup: 10, sp: ['arty'], meet: ['qdc'],   /* HB L3 */
    brief: 'Only rifles, MGs and the outpost can shoot drones down. Spread them out.',
    waves: ['8F 2Q', '8F 1R 3Q', '10F 1T 3Q r6', '8F 2N 4Q', '12F 2T 1M 4Q', '12F 2B 5Q s1:6', '16F 2N 2T 6Q r8'], add: 'uav'},
  {h: 'm8', ho: 'o8', eo: 'Guard the outpost', name: 'One-Way', map: 2, hp: 1.3, sup: 10, meet: ['shb'],   /* HB L3 */
    brief: 'Keep rifles or an MG close to the outpost.',
    waves: ['8F 1S', '10F 2Q 1S', '8F 2N 2S r6', '10F 2T 3Q 1S', '12F 2R 1M 2S', '10F 3B 4Q 2S s2:6', '14F 2T 2N 3S r8', '16F 3T 4Q 3S r10'], add: 'mrk'},
  {h: 'm9', ho: 'o9', eo: 'Snipers first', name: 'Long Reach', map: 2, hp: 1.35, sup: 10, meet: ['krn'],   /* HB L3 */
    brief: '{sniper} (Snipers) go for Kornet teams first. Kornets aim at tanks and the Iron Dome.',   /* HB L3 */
    waves: ['8F 1K', '10F 2T 1K', '8F 2N 1K 1M r6', '12F 2K 3Q', '10F 3T 2K 1S', '12F 2N 1K 2M s1:6 s3:6', '14F 3T 2K 3Q r8', '18F 3N 3T 2K 1S r10'], add: 'apa'},
  {h: 'ditch', ho: 'o10', eo: 'Build by the crossing', name: 'The Ditch', map: 3, hp: 1.4, sup: 10, meet: ['ditch'],   /* HB L3 */
    brief: 'A new front with a ditch behind the fence. Build along the crossing.',
    waves: ['10F 1T', '10F 2R 1M r6', '12F 2N 2B', '10F 2T 1K 3Q', '12F 2N r8 s1:6 s2:6', '14F 3T 2S', '12F 2K 2M 4Q r8', '16F 3N 3B s3:8', '20F 3T 2K 3S r12'], add: 'eng2'},
  {h: 'm11', ho: 'o11', eo: 'Guard the Dome', name: 'Dome Hunters', map: 3, hp: 1.45, sup: 10, meet: ['zou'],   /* HB L3 */
    brief: 'Guard your Iron Dome with rifles and MGs.',
    waves: ['10F 1Z r6', '12F 2T 1Z', '10F 2N 2Z r8', '12F 2K 4Q 1Z', '14F 2T 2M 2Z r8', '12F 3B 2S 2Z s1:6 s3:6', '16F 3N 2T 3Z r10', '16F 2K 4Q 2S 2Z', '22F 3N 3T 4Z r12'], add: 'air'},
  {h: 'south', ho: 'holdline', eo: 'Hold the line', name: 'Southern Front', map: 3, hp: 1.5, sup: 10,   /* HB L3 */
    brief: 'Everything at once. Hold the line.',
    waves: ['12F 1T r6', '12F 2N 2R 2Q', '14F 2T 1K 1Z r8', '12F 3B 2N s1:6 s2:6', '16F 3T 2M 3S r8', '14F 2K 4Q 2Z s3:8', '18F 3N 3T 2S r10', '18F 3B 2K 2M 3Z s1:6 s2:6', '20F 4T 3N 4Q 3S r12', '26F 3N 4T 3K 4Z 4S r14 s1:8 s3:8'], add: 'end'},
];
// What a won mission opens: the next card or special, in campaign order.
function unlockedCards() {
  const s = new Set(['inf', 'mg']);
  MISSIONS.forEach((m, i) => { if ((SAVE.stars[i] || 0) > 0 && CARDS[m.add]) s.add(m.add); });
  return CARD_ORDER.filter(id => s.has(id));
}
function unlockedSpecials() {
  const s = new Set();
  MISSIONS.forEach((m, i) => { if ((SAVE.stars[i] || 0) > 0 && SPECIALS[m.add]) s.add(m.add); });
  return SPECIAL_ORDER.filter(id => s.has(id));
}
function engTeams() { return (SAVE.stars[9] || 0) > 0 ? 2 : 1; }
function missionOpen(i) { return i === 0 || (SAVE.stars[i - 1] || 0) > 0; }
// Endless opens a map after the last mission on it is won: Border Farms and Industrial Zone after 6, The Camp after 9, The Ruins after 12.
function endlessOpen(mi) { return mi <= 1 ? (SAVE.stars[5] || 0) > 0 : mi === 2 ? (SAVE.stars[8] || 0) > 0 : (SAVE.stars[11] || 0) > 0; }

// Parse one wave string into counts and events.
function parseWave(str) {
  const w = {foes: [], rockets: [], shafts: [], gates: null};
  for (const tok of str.trim().split(/\s+/)) {
    let m;
    if ((m = tok.match(/^(\d+)([FRKNMTBQSZ])$/))) w.foes.push([FOE_CODE[m[2]], +m[1]]);
    else if ((m = tok.match(/^r(\d+)(?:@(\d+))?$/))) w.rockets.push({n: +m[1], t: m[2] ? +m[2] : (w.rockets.length ? 35 : 15)});
    else if ((m = tok.match(/^s(\d):(\d+)$/))) w.shafts.push({spot: +m[1] - 1, quota: +m[2], t: 20});
    else if ((m = tok.match(/^@([WCE]+)$/))) w.gates = m[1].split('');
  }
  return w;
}
// Endless: wave n gets a budget of 8 + 3n points (+50% every fifth wave). Types join one by one.
const ENDLESS_COST = {fgt: 1, mtr: 2, rpg: 2, hmo: 3, shb: 3, krn: 3, zou: 3, qdc: 2, nkb: 4, tec: 4};
const ENDLESS_JOIN = [['fgt', 1], ['rpg', 2], ['mtr', 3], ['hmo', 4], ['nkb', 5], ['tec', 6], ['qdc', 7], ['shb', 8], ['krn', 9], ['zou', 10]];
function endlessWave(n, rng) {
  let budget = Math.round((8 + 3 * n) * (n % 5 === 0 ? 1.5 : 1));
  const types = ENDLESS_JOIN.filter(j => j[1] <= n).map(j => j[0]), cnt = {};
  // fighters are the backbone: about half the budget
  const f = Math.max(3, Math.round(budget * .5)); cnt.fgt = f; budget -= f;
  let guard = 200;
  while (budget > 0 && guard-- > 0) {
    const t = types[Math.floor(rng() * types.length)], c = ENDLESS_COST[t];
    if (c > budget) { if (budget >= 1) { cnt.fgt = (cnt.fgt || 0) + 1; budget -= 1; } continue; }
    cnt[t] = (cnt[t] || 0) + 1; budget -= c;
  }
  const w = {foes: Object.keys(cnt).map(k => [k, cnt[k]]), rockets: [], shafts: [], gates: null};
  if (n >= 3 && n % 2 === 1) w.rockets.push({n: Math.min(16, 4 + Math.floor(n / 2)), t: 15});
  if (n >= 6 && n % 3 === 0) w.shafts.push({spot: Math.floor(rng() * 3), quota: 4 + Math.floor(n / 4), t: 20});
  return w;
}
/* === 10-battle.js === */
// The battle: state, waves, supply, win and loss. Movement and fighting live in 11-15.
let G = null;
const SUP_MAX = 10, SUP_EVERY = 5, WAVE_GAP = 12, PTS = 20;

// opt: {mission: i} or {endless: mapIndex}; tray: card ids; sp: special ids; ck: a checkpoint to resume from.
function newBattle(opt) {
  const M = opt.mission != null ? MISSIONS[opt.mission] : null;
  const mi = M ? M.map : opt.endless, map = MAPS[mi];
  const seed = 7919 * ((opt.mission != null ? opt.mission : 20 + mi) + 1) + (opt.seed || 0);
  G = {
    opt, M, mi, map, endless: !M, seed,
    rng: mkRng(seed),
    t: 0, speed: SAVE.fast ? 2 : 1, paused: false, hold: false, hitT: -99, over: false, result: null, endT: 0, slow: 1,   /* HB H4: hold = a radio call is open */
    sup: M ? M.sup : 10, supT: 0,
    pts: PTS, ptsShake: 0,
    wave: 0, nWaves: M ? M.waves.length : Infinity, inWave: false, wt: 0, countdown: null, queue: [], spawned: 0,
    foes: [], units: [], shots: [], rockets: [], strikes: [], fx: [], sites: [], digs: [], dogs: [], engs: [], helis: [], flyers: [],
    props: [], warn: [], banners: [],
    tray: (opt.tray || []).slice(0, 6), specials: (opt.sp || []).slice(0, 2).map(id => ({id, cd: 0, max: SPECIALS[id].cd, ready: false})),
    engTeams: opt.engTeams || 1, jobs: [],
    sel: null, place: null, aim: null,
    stats: {kills: 0, leaks: 0, built: 0, lost: 0},
    ids: 1, events: [], log: [], timers: [], charged: {}, wrecks: [],
  };
  mkTeams();
  // routes
  G.north = map.north.map(mkRoute);
  G.south = {}; for (const g of map.gates) G.south[g[0]] = mkRoute(map.south[g[0]]);
  G.gates = map.gates.map(g => ({k: 'gate', id: g[0], x: g[1], y: FENCE.y, hp: 400, max: 400, lvl: 0, open: false, cutT: 0, flash: 0, charges: []}));
  // the fence is 35 panels; a gate is the 3 panels around its x
  G.fence = [];
  for (let i = 0; i < FENCE.n; i++) {
    const cx = (i + .5) * FENCE.w, gate = G.gates.find(g => Math.abs(g.x - cx) < FENCE.w * 1.5) || null;
    G.fence.push({i, x: i * FENCE.w, gate, hp: 1, max: 1, cutT: 0});
  }
  for (const g of G.gates) g.p0 = G.fence.findIndex(p => p.gate === g);
  G.fenceRow = {k: 'fence', y: FENCE.y};
  G.spots = map.spots.map((p, i) => ({i, x: p[0], y: p[1], u: null, rubble: 0}));
  G.base = {k: 'base', x: map.outpost[0], y: map.outpost[1], door: G.south[map.gates[0][0]].P[G.south[map.gates[0][0]].P.length - 1],
    rng: 70, dmg: 34, rate: .7, cd: .5, a: -Math.PI / 2, flash: 0, ft: 0, tgt: null};
  G.props = (map.props || []).map(p => ({k: 'prop', n: p[0], x: p[1], y: p[2]}));
  if (opt.ck) loadCheckpoint(opt.ck);
  return G;
}

// ---------- the clock ----------
function stepBattle(dt) {
  if (!G || G.over) return;
  if (G.result) { G.endT += dt; dt *= Math.max(0, 1 - G.endT); if (G.endT > 1.2) { finishBattle(); return; } }
  dt *= G.slow;
  G.t += dt;
  // supply refills all the time once the first wave has been started
  if (G.wave > 0 || G.inWave) { G.supT += dt; const se = supEvery(); while (G.supT >= se) { G.supT -= se; addSup(1); } }   /* HB H4: the refill follows the radio (SPEC 2.14) */
  for (let i = G.timers.length - 1; i >= 0; i--) { const tm = G.timers[i]; if ((tm.t -= dt) <= 0) { G.timers.splice(i, 1); tm.f(); } }
  if (G.inWave && !G.result) stepWave(dt);
  else if (G.countdown != null) { G.countdown -= dt; if (G.countdown <= 0) startWave(false); }
  for (const s of G.specials) if (s.cd > 0) { s.cd = Math.max(0, s.cd - dt); if (s.cd === 0) { s.ready = true; hebVo('spready'); } }   /* HB L4 */
  funStep(dt);   /* HB S23: HQ's smoke, right before the enemies move (SPEC-FUN 3.1) */
  stepFoes(dt); stepUnits(dt); stepDogs(dt); stepEngineers(dt); stepBase(dt);
  stepShots(dt); stepRockets(dt); stepStrikes(dt); stepHelis(dt); stepSites(dt);
  stepFx(dt);
  stepGates(dt);
  for (let i = G.wrecks.length - 1; i >= 0; i--) if ((G.wrecks[i].t += dt) > 10) G.wrecks.splice(i, 1);
  if (G.ptsShake > 0) G.ptsShake -= dt;
  for (let i = G.banners.length - 1; i >= 0; i--) if ((G.banners[i].t -= dt) <= 0) G.banners.splice(i, 1);
  for (let i = G.warn.length - 1; i >= 0; i--) if ((G.warn[i].t -= dt) <= 0) G.warn.splice(i, 1);
  if (typeof tutStep === 'function') tutStep(dt);
}
function addSup(n) { G.sup = Math.min(SUP_MAX, G.sup + n); }
function canPay(n) { return G.sup >= n - 1e-6; }
function pay(n) { if (!canPay(n)) return false; G.sup -= n; return true; }
// text is ready HTML: a Hebrew phrase with its small English (hebHG)   /* HB L4 */
function banner(text, kind, t) { G.banners = [{text, kind: kind || 'info', t: t || 2.4}]; ev('banner', text, kind); }
function ev(type, a, b) { const e = {type, a, b, t: Math.round(G.t * 100) / 100}; G.events.push(e); G.log.push(e); if (G.log.length > 300) G.log.shift(); }

// ---------- waves ----------
// Endless waves come from their own generator, seeded by the wave number, so looking ahead (the street markers) changes nothing.
function waveDef(n) { return G.M ? parseWave(G.M.waves[n]) : endlessWave(n + 1, mkRng(G.seed * 31 + n * 977 + 1)); }
function startWave(early) {
  if (G.inWave || G.result || G.wave >= G.nWaves) return;
  if (early && G.countdown != null) { addSup(2); floater(G.base.x, G.base.y - 30, '+2', AMBER); }
  G.countdown = null; G.inWave = true; G.wt = 0; G.nextDef = null; radioWave();   /* HB H4 */
  G.queue = buildQueue(waveDef(G.wave));
  G.spawned = 0;
  if (G.wave === 0) for (const s of G.specials) { s.cd = s.max * .5; s.ready = false; }
  for (const u of G.units) if (u.st.trophy) u.trophy = u.st.trophy;
  sfx('wave'); ev('wave', G.wave + 1);
  banner(hebWave(), 'info', 2); hebVo(hebWaveKey(), early);   /* HB L4 */
}
// Turn a wave into timed spawns. Groups of up to 4 soldiers leave a street every 3 s; vehicles, riders and drones are spread
// through the wave; shooters (RPG, Kornet, mortar) come in the second half.
function buildQueue(w) {
  const q = [], R = G.rng, groups = [], spread = [], late = [], air = [];
  for (const [id, n] of w.foes) {
    const d = FOES[id];
    if (id === 'fgt') { for (let k = n; k > 0; k -= 4) groups.push({id, n: Math.min(4, k)}); }
    else if (id === 'nkb') for (let k = 0; k < n; k++) groups.push({id, n: 3});
    else if (id === 'tec' || id === 'mtr') for (let k = 0; k < n; k++) spread.push({id, n: d.n});
    else if (d.stop) for (let k = 0; k < n; k++) late.push({id, n: d.n});
    else if (d.air) for (let k = 0; k < n; k++) air.push({id, n: 1});
  }
  // mix squads into the fighter groups evenly
  groups.sort((a, b) => (a.id === 'nkb') - (b.id === 'nkb'));
  const nk = groups.filter(g => g.id === 'nkb'), fg = groups.filter(g => g.id !== 'nkb'), mixed = [];
  for (let i = 0, j = 0; i < fg.length || j < nk.length;) {
    const wantN = nk.length && (j + 1) / (nk.length + 1) <= (i + 1) / (fg.length + 1);
    if (j < nk.length && (wantN || i >= fg.length)) mixed.push(nk[j++]); else mixed.push(fg[i++]);
  }
  const D = Math.max(12, mixed.length * 3);
  let street = 0;
  const pickRoute = () => {
    let ok = G.map.northGate.map((g, i) => i).filter(i => !w.gates || w.gates.includes(G.map.northGate[i]));
    const main = ok.filter(i => i < 3), side = ok.filter(i => i >= 3);
    street++;
    if (side.length && street % 3 === 0) return side[Math.floor(R() * side.length)];
    return main.length ? main[street % main.length] : ok[street % ok.length];
  };
  mixed.forEach((g, i) => q.push({t: i * 3, kind: 'foe', id: g.id, n: g.n, route: pickRoute()}));
  spread.forEach((g, i) => q.push({t: 2 + (i + .5) * (D / Math.max(1, spread.length)), kind: 'foe', id: g.id, n: g.n, route: pickRoute()}));
  late.forEach((g, i) => q.push({t: D * .45 + (i + .5) * (D * .55 / Math.max(1, late.length)), kind: 'foe', id: g.id, n: g.n, route: pickRoute()}));
  air.forEach((g, i) => q.push({t: 4 + (i + .5) * (D / Math.max(1, air.length)), kind: 'air', id: g.id, x: 30 + R() * 300}));
  for (const r of w.rockets) { q.push({t: Math.max(0, r.t - 3), kind: 'siren'}); q.push({t: r.t, kind: 'salvo', n: r.n}); }
  for (const s of w.shafts) q.push({t: s.t, kind: 'dig', spot: s.spot, quota: s.quota});
  if (!FUN_OFF && G.M && G.opt.mission >= FUN.HVY.FROM && G.wave === G.nWaves - 1) {   /* HB S22: the last wave of Missions 5-12 brings the heavy vehicle (SPEC-FUN 8.2) */
    const ts = q.filter(e => e.kind === 'foe' && e.id === 'tec').slice(0, FUN.HVY.SWAP);   /* HB S22: it takes the place of the first 2 pickups */
    const t0 = ts.length ? ts[0].t : FUN.HVY.T, route = ts.length ? ts[0].route : G.opt.mission % 3;   /* HB S22 */
    for (const e of ts) q.splice(q.indexOf(e), 1);   /* HB S22 */
    q.push({t: t0, kind: 'foe', id: 'hvy', n: 1, route}, {t: Math.max(0, t0 - FUN.HVY.WARN), kind: 'hvywarn', route});   /* HB S22: the warning 3 s ahead; no draw from G.rng */
  }   /* HB S22 */
  return q.sort((a, b) => a.t - b.t);
}
function stepWave(dt) {
  G.wt += dt;
  while (G.queue.length && G.queue[0].t <= G.wt) {
    const e = G.queue.shift();
    if (e.kind === 'foe') spawnGroup(e.id, e.n, e.route);
    else if (e.kind === 'air') { warnEdge(e.x, 2); setTimeoutSim(2, () => spawnAir(e.id, e.x)); }
    else if (e.kind === 'siren') { sfx('siren'); banner(hebB('rockets', 'Rockets'), 'bad', 2.6); for (let i = 0; i < 4; i++) warnEdge(40 + G.rng() * 280, 3); ev('rockets'); }   /* HB L4 */
    else if (e.kind === 'salvo') fireSalvo(e.n);
    else if (e.kind === 'dig') startDig(e.spot, e.quota);
    else if (e.kind === 'hvywarn') funHeavyWarn(e.route);   /* HB S22 */
  }
  const busy = G.queue.length || G.foes.length || G.digs.length || G.timers.length || G.rockets.length || G.sites.some(s => s.active);
  if (!busy) waveCleared();
}
function setTimeoutSim(t, f) { G.timers.push({t, f}); }
function warnEdge(x, t) { G.warn.push({x, t, max: t}); }
function waveCleared() {
  if (G.result) return;   // a lost battle never clears its last wave
  G.inWave = false; G.wave++; G.nextDef = null;
  // spent shafts are filled in between waves
  G.sites = G.sites.filter(s => s.active);
  if (G.sel && G.sel.k === 'site' && !G.sites.includes(G.sel)) G.sel = null;
  if (G.wave >= G.nWaves) { endBattle('win'); return; }
  addSup(2); floater(G.base.x, G.base.y - 30, '+2', AMBER);
  banner(hebB('cleared', 'Wave over'), 'good', 2); hebVo('cleared');   /* HB L4 */
  G.countdown = WAVE_GAP;
  saveCheckpoint();
  ev('cleared', G.wave);
}
function loseOutpostPoints(n, x, y) {
  if (G.result) return;
  G.hitT = G.t;   /* HB H4: no radio call for 4 s after a hit (SPEC 2.2 rule 5) */
  G.pts = Math.max(0, G.pts - n); G.ptsShake = .5; G.stats.leaks += n; G.base.flash = .3;
  floater(G.base.x, G.base.y - 34, '\u2212' + n, '#ff8a7a'); sfx('leak'); ev('leak', n);
  if (G.pts <= 0) endBattle('loss');
}
function endBattle(r) {
  if (G.result) return;
  G.result = r; G.endT = 0;
  if (r === 'loss') { blast(G.base.x, G.base.y - 6, 60, true); sfx('ruin', G.base.x); }
}
function stars() { return G.result !== 'win' ? 0 : G.pts >= 18 ? 3 : G.pts >= 12 ? 2 : 1; }
function finishBattle() {
  G.over = true;
  const r = G.result;
  sfx(r === 'win' ? 'win' : 'lose'); ambient(0);
  if (G.M) hebVo(r === 'win' ? 'won' : 'lost');   /* HB L4 */
  if (G.M) {
    const i = G.opt.mission, s = stars();
    G.firstWin = r === 'win' && !(SAVE.stars[i] > 0);
    if (s > (SAVE.stars[i] || 0)) SAVE.stars[i] = s;
    // winning mission 1 ends its lessons, even if one was never finished
    if (r === 'win') { if (G.opt.daily) delete SAVE.dck; else if (SAVE.ck && SAVE.ck.m === i) delete SAVE.ck; if (i === 0) { SAVE.tut.m1 = 1; TUT.on = false; } }   // only this mission's checkpoint   /* HB S24: a daily win drops the daily's own checkpoint, never the campaign's (SPEC-FUN 7.2) */
  } else {
    const k = G.map.id, best = SAVE.best[k] || 0;
    if (G.wave > best) SAVE.best[k] = G.wave;
  }
  funFinish(r);   /* HB S24: radio medal, rank and the daily's reward, right before the save (SPEC-FUN 5.1) */
  storeSave();
  if (typeof showResult === 'function') showResult();
}

// ---------- checkpoints: saved each time a wave is cleared (the field is empty then) ----------
// A repair still under way is saved as done: it is paid for, and in the battle it ends during the countdown.
function saveCheckpoint() {
  const fix = new Set((G.teams || []).filter(t => t.job && t.job.state !== 'back').map(t => t.job.tgt));
  const ck = {m: G.M ? G.opt.mission : null, e: G.endless ? G.mi : null, w: G.wave, sup: Math.round(G.sup * 10) / 10, pts: G.pts,   /* HB S24: built first, then stored in the slot it belongs to */
    cd: G.specials.map(s => Math.round(s.cd)), tray: G.tray, sp: G.specials.map(s => s.id), seed: G.seed,
    pos: G.units.filter(u => !u.dead).map(u => [u.spot.i, u.id, u.lvl, Math.round(fix.has(u) ? u.st.hp : u.hp)]),
    gates: G.gates.map(g => fix.has(g) ? [g.max, g.lvl, 0] : [Math.round(g.hp), g.lvl, g.open ? 1 : 0])};
  if (G.opt.daily) SAVE.dck = Object.assign(ck, {d: G.opt.d, mod: G.opt.mod}); else SAVE.ck = ck;   /* HB S24: a daily keeps its own checkpoint and never touches SAVE.ck (SPEC-FUN 7.2) */
  // endless: waves held count as soon as they are held, so leaving mid-run keeps the record
  if (G.endless && G.wave > (SAVE.best[G.map.id] || 0)) SAVE.best[G.map.id] = G.wave;
  storeSave();
}
function loadCheckpoint(ck) {
  G.wave = clamp(Math.floor(ck.w) || 0, 0, G.M ? G.nWaves - 1 : 999); G.sup = clamp(+ck.sup || 0, 0, SUP_MAX); G.pts = clamp(Math.round(ck.pts) || 1, 1, PTS);
  // cooldowns follow the special, not its slot; a special the checkpoint does not have starts uncharged
  G.specials.forEach(s => { const j = (ck.sp || []).indexOf(s.id); s.cd = j >= 0 ? (ck.cd && ck.cd[j]) || 0 : s.max; s.ready = s.cd <= 0; });
  for (const p of ck.pos || []) {
    const sp = Array.isArray(p) && G.spots[p[0]], c = sp && !sp.u && CARDS[p[1]];
    if (!c || c.action) continue;
    const u = buildUnit(p[1], sp, true); u.lvl = clamp(Math.floor(p[2]) || 0, 0, (c.up || []).length); refreshStats(u); u.hp = clamp(+p[3] || 1, 1, u.st.hp);
  }
  (ck.gates || []).forEach((g, i) => {
    const gt = G.gates[i]; if (!gt || !Array.isArray(g)) return;
    gt.lvl = clamp(Math.floor(g[1]) || 0, 0, GATE_HP.length - 1); gt.max = GATE_HP[gt.lvl]; gt.hp = clamp(+g[0] || 0, 0, gt.max); gt.open = !!g[2] || gt.hp <= 0; syncFence(gt);
  });
  G.countdown = WAVE_GAP;
}
/* === 11-foes.js === */
// The enemy: walking the streets, choosing a gate, cutting or ramming it, crossing, and shooting back.
// Phases: north (down a city street) -> lane (along the strip to a gate) -> cut (at a standing gate) -> through (gate to outpost);
// back (a crew with nothing left to breach a standing gate goes back up the street and off the map).
function onOpenGround(f) { return f.y >= G.map.stripTop - 2; }
function gateById(id) { return G.gates.find(g => g.id === id); }
function spawnGroup(id, n, routeIdx) {
  const d = FOES[id], r = G.north[routeIdx], gate = G.map.northGate[routeIdx], sq = G.ids++;
  for (let k = 0; k < n; k++) {
    const f = mkFoe(id, d);
    f.r = r; f.s = -k * (d.cls === 'veh' ? 0 : d.bike ? 8 : 9); f.home = gate; f.phase = 'north'; f.squad = sq;
    f.lo = n > 1 ? (k % 2 ? 1 : -1) * (2 + (k >> 1) * 3) : 0;
    const p = routeAt(r, Math.max(0, f.s)); f.x = p.x; f.y = p.y - Math.max(0, -f.s); f.a = p.a;
    G.foes.push(f);
  }
  G.spawned += n;
}
function mkFoe(id, d) {
  const hp = Math.round(Math.round(d.hp * (G.M ? G.M.hp : 1 + .06 * G.wave)) * (G.opt.mod === 'tough' ? FUN.TOUGH : 1));   /* HB S25: the daily's Tough enemies, rounded twice as measured (SPEC-FUN 7.1) */
  return {k: 'foe', uid: G.ids++, id, d, cls: d.cls, air: !!d.air, hp, max: hp, x: 0, y: 0, s: 0, a: Math.PI / 2, ph: G.rng() * 6,
    vw: 'f', fl: 0, cd: .5 + G.rng(), pin: 0, flash: 0, ft: 0, tgt: null, dead: false, aim: false, rc: 0, ram: 0, lo: 0, shots: 0};
}
function spawnAir(id, x) {
  const d = FOES[id], f = mkFoe(id, d);
  f.x = x; f.y = -14; f.alt = d.alt; f.phase = 'fly'; f.a = Math.PI / 2;
  G.foes.push(f); G.spawned++;
  sfx('pop', x);
}
// The nearest gap within 140 (riders: any gap), or null.
function nearGap(f) {
  let best = null, bd = f.d.bike ? 1e9 : 140;
  for (const g of G.gates) if (g.open) { const dd = Math.abs(g.x - f.x); if (dd < bd) { bd = dd; best = g; } }
  return best;
}
// The gate an enemy heads for when it reaches the strip: the nearest gap, else its own street's gate.
function chooseGate(f) { return nearGap(f) || gateById(f.home); }
function slotFor(g) {
  let k = 0; for (const o of G.foes) if (!o.dead && o.gate === g.id && (o.phase === 'lane' || o.phase === 'cut')) k++;
  return {dx: ((k % 5) - 2) * 6.2, dy: -Math.floor(k / 5) * 6 - (k % 2) * 1.5};
}
function toGate(f, g) {
  f.gate = g.id; const sl = slotFor(g), ly = G.map.laneY;
  const pts = [[f.x, f.y]];
  if (Math.abs(f.x - g.x) > 4) { pts.push([f.x, Math.max(f.y, ly)]); pts.push([g.x + sl.dx * .3, ly]); }
  pts.push([g.x + sl.dx, GATE_STOP + sl.dy]);
  f.r = mkRoute(pts); f.s = 0; f.phase = 'lane'; f.lo = 0;
}
function goThrough(f) {
  const g = gateById(f.gate), sr = G.south[g.id];
  f.r = mkRoute([[f.x, f.y], [g.x + clamp(f.x - g.x, -9, 9), FENCE.y + 6]].concat(sr.P.slice(1).map(p => [p.x, p.y])));
  f.s = 0; f.phase = 'through'; f.lo = (f.uid % 3 - 1) * 3;
}
// Back up the gate's own street and off the top of the map: no leak, no bounty.
function fallBack(f, g) {
  const r = G.north[G.map.northGate.indexOf(g.id)];
  f.r = mkRoute([[f.x, f.y]].concat(r.P.slice().reverse().map(p => [p.x, p.y]))); f.s = 0; f.phase = 'back'; f.lo = (f.uid % 3 - 1) * 3;
}
// From a tunnel shaft: the shortest way onto the nearest route on your side, then along it.
function fromShaft(f, sx, sy) {
  let best = null;
  for (const g of G.gates) { const r = G.south[g.id], q = routeNear(r, sx, sy); if (!best || q.d < best.q.d) best = {g, r, q}; }
  const rest = [];
  for (let i = 0; i < best.r.P.length; i++) if (best.r.L[i] > best.q.s) rest.push([best.r.P[i].x, best.r.P[i].y]);
  f.gate = best.g.id; f.r = mkRoute([[sx, sy], [best.q.x, best.q.y]].concat(rest)); f.s = 0; f.phase = 'through';
}

function stepFoes(dt) {
  for (let i = G.foes.length - 1; i >= 0; i--) {
    const f = G.foes[i];
    if (f.dead) { f.dieT += dt; if (f.dieT > (f.cls === 'veh' ? 4 : 2.4)) G.foes.splice(i, 1); continue; }
    f.cutting = 0;
    if (f.flash > 0) f.flash -= dt;
    if (f.pin > 0) f.pin -= dt;
    if (f.ft > 0) f.ft -= dt;
    if (f.rc > 0) f.rc = Math.max(0, f.rc - dt * 5);
    f.cd -= dt * (f.pin > 0 ? .6 : 1);
    if (f.air) { stepAir(f, dt); continue; }
    // shooters stop when a position is in range (only from the strip onwards)
    let moving = true;
    const fire = f.d.fire, armed = fire && (!f.d.ammo || f.shots < f.d.ammo);
    // shooters set up only once they are down on the strip, where positions near the fence can answer them;
    // they carry a few rounds, and a crew at a standing gate with no rounds for it and nobody in range falls back,
    // so no wave can stall on a crew nobody can reach
    if (armed && onOpenGround(f) && (!f.d.stop || f.phase !== 'north' || f.y >= G.map.laneY - 8)) {
      const t = foeTarget(f, fire[0]);
      f.tgt = t;
      if (t) {
        f.aim = true;
        if (f.d.stop) moving = false;
        if (f.cd <= 0) { foeFire(f, t); f.cd = fire[2] * (0.9 + G.rng() * .2); }
      } else f.aim = false;
    } else { f.tgt = null; f.aim = false; }
    if (f.phase === 'cut') { moving = false; actOnGate(f, dt); }
    if (moving) moveFoe(f, dt);
    else if (f.tgt) { f.a = Math.atan2(f.tgt.y - f.y, f.tgt.x - f.x); }
    face(f);
  }
}
function moveFoe(f, dt) {
  const city = !onOpenGround(f);
  const v = f.d.spd * (city ? 1.5 : 1) * (f.pin > 0 ? .55 : 1);
  f.s += v * dt;
  if (f.s < 0) { const p = routeAt(f.r, 0); f.x = p.x; f.y = p.y + f.s; f.a = Math.PI / 2; f.ph += dt * (5 + f.d.spd * .16); return; }
  const p = routeAt(f.r, f.s), nx = -Math.sin(p.a), ny = Math.cos(p.a);
  f.x = p.x + nx * f.lo; f.y = p.y + ny * f.lo; f.a = p.a;
  f.ph += dt * (5 + f.d.spd * .16) * (f.pin > 0 ? .6 : 1);
  if (f.d.cls === 'veh' && G.t - (f.trk || 0) > .35 && onOpenGround(f)) { f.trk = G.t; decal(3, f.x - Math.cos(f.a) * 8, f.y - Math.sin(f.a) * 6, 14, mang(f.a) + Math.PI / 2, .16); }
  if (f.s >= f.r.len) {
    if (f.phase === 'north') toGate(f, chooseGate(f));
    else if (f.phase === 'lane') { const g = gateById(f.gate); if (g.open) goThrough(f); else { f.phase = 'cut'; f.ram = 1 + G.rng(); ev('cutting', g.id); } }
    else if (f.phase === 'through') { leakFoe(f); }
    else if (f.phase === 'back') { f.dead = true; f.dieT = 99; f.left = 1; }
  }
}
// At a standing gate: cut it, blast it, ram it, or shoot it. Leave for a gap that opens nearby.
function actOnGate(f, dt) {
  const g = gateById(f.gate);
  if (g.open) { goThrough(f); return; }
  if (G.t - (f.divT || 0) > .5) { f.divT = G.t; const o = nearGap(f); if (o) { toGate(f, o); return; } }
  if (!f.tgt) f.a = Math.PI / 2;
  const k = f.pin > 0 ? .55 : 1;
  if (f.d.charge && !G.charged[f.squad]) { G.charged[f.squad] = 1; g.charges.push({t: 3, dmg: f.d.charge}); ev('charge', g.id); }
  if (f.d.ram) {
    if (g.lvl >= 2) { damageGate(g, 8 * k * dt); f.cutting = 1; return; } // a steel gate cannot be rammed: the gunner works on it instead
    f.ram -= dt;
    f.bk = f.ram > 0 && f.ram < .6 ? 1 : 0;
    if (f.ram <= 0) { damageGate(g, f.d.ram); hurtFoe(f, 40, null); f.ram = 3; sfx('cannon', f.x, .5); dustHit(g.x, g.y - 4, true); fxAdd({k: 'q', key: 'D', x: f.x, y: f.y + 4, s: 26, d: .6, al: .6}); }
  } else if ((f.d.rocket || f.d.missile) && f.shots < f.d.ammo) {
    if (!f.tgt && f.cd <= 0) { f.cd = f.d.fire[2]; f.shots++; shootAtGate(f, g); }
  } else if (f.d.gate) { damageGate(g, f.d.gate * k * dt); f.cutting = 1; }
  // nothing left to breach it with and nobody in range: a gap nearby, else back up the street
  else if (!f.tgt) { const o = nearGap(f); if (o) toGate(f, o); else fallBack(f, g); return; }
  if (f.cutting && Math.random() < dt * 5) { fxAdd({k: 'b', key: 's', x: g.x + rnd(-13, 13), y: FENCE.y - rnd(3, 11), s: 10, d: .28}); sfx('cut', g.x, .6); }
}
// A Nukhba charge goes off 3 s after it is set; each squad's charge blows on its own. An open gate drops what is left.
function stepGates(dt) {
  for (const g of G.gates) {
    if (g.flash > 0) g.flash -= dt; if (g.cutT > 0) g.cutT -= dt;
    if (g.open) g.charges.length = 0;
    for (const c of g.charges) c.t -= dt;
    while (g.charges.length && g.charges[0].t <= 0 && !g.open) { const c = g.charges.shift(); blast(g.x, FENCE.y - 4, 34, false); sfx('boom', g.x, .9); damageGate(g, c.dmg); }
  }
}
function damageGate(g, n) {
  if (g.open) return;
  g.hp -= n; g.cutT = .25; g.flash = Math.max(g.flash, .05);
  if (g.hp <= 0) openGate(g);
}
function openGate(g) {
  g.hp = 0; g.open = true; syncFence(g);
  banner(hebB('down' + g.id.toLowerCase(), 'The ' + HEB_GATE[g.id] + ' gate fell'), 'bad', 2.4); hebVo('down' + g.id.toLowerCase()); sfx('ruin', g.x); ev('gate', g.id);   /* HB L5 */
  fxAdd({k: 'q', key: 'D', x: g.x, y: g.y + 2, s: 46, d: 1.4});
}
function syncFence(g) { for (const p of G.fence) if (p.gate === g) p.hp = g.open ? 0 : 1; }

// Who an enemy shoots: the nearest position, engineer or dog in range; RPG teams prefer the tank,
// Kornet teams the tank, then the Dome, then the costliest position.
function foeTarget(f, rng) {
  let best = null, bs = -1e9;
  const pref = f.d.id === 'krn' ? (u => u.id === 'mrk' ? 3e3 : u.id === 'dome' ? 2e3 : u.def.cost * 100) : f.d.id === 'rpg' ? (u => u.id === 'mrk' ? 3e3 : 0) : () => 0;
  for (const u of G.units) {
    if (u.dead) continue;
    const dd = dist(f.x, f.y, u.x, u.y);
    if (dd > rng + 8) continue;
    const sc = pref(u) - dd; if (sc > bs) { bs = sc; best = u; }
  }
  if (!f.d.missile) for (const o of G.engs.concat(G.dogs)) {
    if (o.dead || o.hide) continue; const dd = dist(f.x, f.y, o.x, o.y); if (dd > rng) continue;
    const sc = -dd + 4; if (sc > bs) { bs = sc; best = o; }
  }
  return best;
}
function foeFire(f, t) {
  const d = f.d, dmg = d.fire[1];
  f.ft = .34; f.rc = 1; f.shots++;
  if (d.arc) { // enemy mortar: the bomb lands 0.9 s later where the target stood
    G.shots.push({k: 'shell', foe: 1, x: f.x, y: f.y - 8, sx: f.x, sy: f.y - 8, tx: t.x + (G.rng() - .5) * 10, ty: t.y + (G.rng() - .5) * 8, t: 0, d: .9, dmg, r: d.splash, pi: 3});
    sfx('thump', f.x, .6);
  } else if (d.missile || d.rocket) { // Kornet missile or RPG rocket, aimed at one target
    G.shots.push({k: d.missile ? 'kornet' : 'rpg', foe: 1, x: f.x, y: f.y - 10, tgt: t, spd: d.missile ? 170 : 150, dmg, pi: d.missile ? 0 : 2, a: Math.atan2(t.y - f.y, t.x - f.x)});
    sfx(d.missile ? 'missile' : 'rocket', f.x, .7);
    fxAdd({k: 'q', key: 'B', x: f.x, y: f.y - 10, s: 18, d: .3});
  } else {
    const m = muzzle(f.d.spr === 'tec' ? 'fgt' : f.id, f.vw, f.fl);   /* HB S25: by sprite, so the heavy vehicle fires like the pickup (SPEC-FUN 8.3) */
    const mx = f.x + (f.d.spr === 'tec' ? 0 : m[0]), my = f.y + (f.d.spr === 'tec' ? -8 : m[1]);   /* HB S25 */
    tracer(mx, my, t.x + (G.rng() - .5) * 6, t.y - 8 + (G.rng() - .5) * 6, '#ffcf8a');
    hurtUnit(t, dmg, 'small', f);
    sfx(f.d.spr === 'tec' ? 'mg' : 'shot', f.x, .35);   /* HB S25 */
  }
}
function shootAtGate(f, g) {
  f.ft = .34;
  G.shots.push({k: 'rpg', foe: 1, x: f.x, y: f.y - 10, gate: g, tx: g.x + (G.rng() - .5) * 20, ty: g.y - 6, spd: 150, dmg: f.d.fire[1], pi: 2, a: Math.atan2(g.y - f.y, g.x - f.x)});
  sfx('rocket', f.x, .6);
}
// Drones: quadcopters hover over a position and drop grenades; one-way drones dive at the outpost (gliders at the Dome first).
function stepAir(f, dt) {
  const d = f.d;
  let tx, ty, t = f.tgt;
  if (d.oneway) {
    if (!t || t.dead) {
      t = null;
      if (d.hunts) { t = G.units.find(u => !u.dead && u.id === 'dome') || G.units.find(u => !u.dead && u.id === 'mort') || null; }
      f.tgt = t;
    }
    tx = t ? t.x : G.base.x; ty = t ? t.y - 6 : G.base.y - 8;
  } else if (f.shots >= d.ammo) { // out of grenades: it flies back over the city and is gone
    t = f.tgt = null; tx = f.x; ty = -30;
    if (f.y < -14) { f.dead = true; f.dieT = 99; f.left = 1; return; }
  } else {
    if (!t || t.dead) { t = nearestUnit(f.x, f.y); f.tgt = t; }
    tx = t ? t.x : G.base.x + 30; ty = t ? t.y - 4 : G.base.y - 40;
  }
  const dx = tx - f.x, dy = ty - f.y, dd = Math.hypot(dx, dy);
  f.a = Math.atan2(dy, dx);
  const v = d.spd * (f.pin > 0 ? .6 : 1);
  if (d.oneway) {
    if (dd < 6) { droneHit(f, t); return; }
    f.x += dx / dd * v * dt; f.y += dy / dd * v * dt;
  } else {
    if (dd > 5) { f.x += dx / dd * Math.min(v * dt, dd); f.y += dy / dd * Math.min(v * dt, dd); f.hov = 0; }
    else { f.hov = (f.hov || 0) + dt; f.x += Math.cos(G.t * 2 + f.uid) * 4 * dt; f.y += Math.sin(G.t * 2.4 + f.uid) * 3 * dt; }
    if (t && dd < 14 && f.cd <= 0) {
      f.cd = d.drop[2]; f.shots++;
      G.shots.push({k: 'grenade', foe: 1, x: f.x, y: f.y - f.alt, tx: t.x + (G.rng() - .5) * 6, ty: t.y, t: 0, d: .45, dmg: d.drop[0], r: d.drop[1]});
    }
  }
}
function droneHit(f, t) {
  f.hp = 0; killFoe(f, null, true);
  blast(f.x, f.y, 34, false); sfx('boom', f.x, .8);
  if (t && !t.dead) hurtUnit(t, f.d.boom, 'blast', f);
  else loseOutpostPoints(f.d.leak, f.x, f.y);
}
function nearestUnit(x, y) {
  let best = null, bd = 1e9;
  for (const u of G.units) { if (u.dead) continue; const dd = d2(x, y, u.x, u.y); if (dd < bd) { bd = dd; best = u; } }
  return best;
}
function leakFoe(f) {
  f.dead = true; f.dieT = 99; f.leaked = 1;
  loseOutpostPoints(f.d.leak, f.x, f.y);
}
// Damage to an enemy. src: the position that fired (for bounty and class), or null.
function hurtFoe(f, n, src) {
  if (f.dead) return;
  f.hp -= n; f.flash = .12;
  if (f.hp <= 0) killFoe(f, src);
}
function killFoe(f, src, noBounty) {
  if (f.dead) return;
  f.dead = true; f.dieT = 0; f.hp = 0;
  G.stats.kills++;
  const s0 = Math.floor(G.sup);   /* HB S25: the supply the player sees before the bounty */
  if (!noBounty) { addSup(f.d.bounty); }
  if (f.d.big) funHeavyDown(f, Math.floor(G.sup) - s0);   /* HB S25: the heavy vehicle is stopped (SPEC-FUN 8.4); a leak never comes here */
  if (f.cls === 'veh') { blast(f.x, f.y, 40, true); sfx('boom', f.x, 1); decal(1, f.x, f.y, 34, rnd(0, 6), .7); }
  else if (f.air) { blast(f.x, f.y - (f.alt || 0) * .5, 22, false); sfx('pop', f.x); }
  else if (f.d.bike) { puff(f.x, f.y - 4, 22); sfx('hit', f.x, .6); }
  ev('kill', f.id);
}
/* === 12-units.js === */
// Your side: positions on build spots, the K9 dogs, the engineers and the outpost's own guns.
const GATE_HP = [400, 700, 1000], GATE_UP = [3, 4];

// ---------- building, upgrading, selling ----------
function unitStats(id, lvl) {
  const d = CARDS[id], st = Object.assign({}, d); delete st.up;
  for (let i = 0; i < lvl && d.up && i < d.up.length; i++) { const u = d.up[i]; for (const k in u) if (k !== 'label' && k !== 'fx') st[k] = u[k]; }
  return st;
}
function buildUnit(id, spot, free) {
  const u = {k: 'unit', uid: G.ids++, id, def: CARDS[id], spot, x: spot.x, y: spot.y, lvl: 0, st: null, hp: 0, cd: .4 + G.rng() * .4,
    a: -Math.PI / 2, ta: -Math.PI / 2, vw: 'b', fl: 0, ft: 0, flash: 0, tgt: null, rt: 0, dead: false, trophy: 0, rc: 0, smokeT: 0, born: G.t, sh: 0};
  refreshStats(u); u.hp = u.st.hp; u.trophy = u.st.trophy || 0;
  spot.u = u; spot.rubble = 0;
  G.units.push(u);
  if (!free) { G.stats.built++; sfx('place', spot.x); puff(spot.x, spot.y + 2, 24); ev('build', id); }
  return u;
}
// Upgrading keeps the damage taken: a squad at 600 of 675 goes to 945 of 1020.
function refreshStats(u) {
  const old = u.st; u.st = unitStats(u.id, u.lvl);
  if (old && u.st.hp !== old.hp) u.hp = Math.min(u.st.hp, u.hp + (u.st.hp - old.hp));
}
function upgradeCost(u) { return u.def.up && u.lvl < u.def.up.length ? UPG_COST[u.lvl] : null; }
function upgradeUnit(u) {
  const c = upgradeCost(u);
  if (c == null || !pay(c)) { sfx('deny'); return false; }
  u.lvl++; refreshStats(u);
  if (u.st.trophy) u.trophy = Math.max(u.trophy, u.st.trophy);
  sfx('upg', u.x); floater(u.x, u.y - 30, HEB_T[u.def.up[u.lvl - 1].h][0], AMBER); puff(u.x, u.y + 2, 22);   /* HB L6 */
  ev('upgrade', u.id, u.lvl); return true;
}
function spent(u) { let v = u.def.cost; for (let i = 0; i < u.lvl; i++) v += UPG_COST[i]; return v; }
function sellValue(u) { return Math.ceil(spent(u) / 2); }
function sellUnit(u) {
  const v = sellValue(u);
  cancelJobsOn(u);
  removeUnit(u); addSup(v);
  sfx('sell', u.x); floater(u.x, u.y - 26, '+' + v, AMBER); puff(u.x, u.y, 22); ev('sell', u.id);
}
function removeUnit(u) {
  u.dead = true; if (u.spot.u === u) u.spot.u = null;
  const i = G.units.indexOf(u); if (i >= 0) G.units.splice(i, 1);
  if (G.sel === u) G.sel = null;
}
function destroyUnit(u) {
  if (u.dead) return;
  cancelJobsOn(u);
  removeUnit(u); u.spot.rubble = 1; G.stats.lost++;
  if (u.st.tank) { G.wrecks.push({id: 'mrk_w', x: u.x, y: u.y, a: u.a0 || -Math.PI / 2, t: 0}); blast(u.x, u.y, 44, true); sfx('big', u.x); }
  else { blast(u.x, u.y - 4, 34, false); sfx('boom', u.x); decal(4, u.x, u.y + 2, 30, rnd(0, TAU), .8); }
  banner(hebB('poslost', 'A position fell'), 'bad', 2); ev('lost', u.id);   /* HB L6 */
}
// What a damage class does to a position. kind: small (rifles, MGs), rocket (salvo, RPG), missile (Kornet), grenade, blast (drone), shell (mortar).
function hurtUnit(t, n, kind, src) {
  if (!t || t.dead) return;
  if (t.k === 'eng' || t.k === 'dog') {
    t.hp -= n; t.flash = .12;
    if (t.hp <= 0) { t.dead = true; t.dieT = 0; if (t.k === 'eng') engineerDown(t); }
    return;
  }
  const st = t.st;
  if (st.armor && kind === 'small') n *= st.armor;
  if (st.tank) { if (kind === 'rocket' || kind === 'grenade' || kind === 'shell') n *= .5; else if (kind === 'rpg' || kind === 'missile') n *= 5 / 3; }
  t.hp -= n; t.flash = .12;
  if (t.hp <= 0) destroyUnit(t);
}

// ---------- who a position shoots ----------
// How far along an enemy is: further = more dangerous. Fighters in the gap beat fighters at the gate beat fighters in the lane;
// a crew falling back comes last.
function prog(f) {
  if (f.k === 'site') return -1;
  switch (f.phase) { case 'north': return f.s / 1000; case 'lane': return 1 + f.s / 1000; case 'cut': return 2; case 'through': return 3 + f.s / 1000; case 'back': return 0; }
  return 2.5;
}
function touchesHome(x, y, r) {
  for (const h of G.map.homes) { const cx = clamp(x, h[0], h[0] + h[2]), cy = clamp(y, h[1], h[1] + h[3]); if (d2(x, y, cx, cy) < r * r) return true; }
  return false;
}
function canHit(u, f, st) {
  if (f.dead || f.hide) return false;
  if (f.air) { if (!st.aa) return false; }
  else if (!onOpenGround(f)) return false;
  const m = st.mul[f.cls]; if (!m) return false;
  const dd = d2(u.x, u.y, f.x, f.y);
  if (dd > st.rng * st.rng) return false;
  if (st.min && dd < st.min * st.min) return false;
  // splash weapons (mortar, tank) hold fire when the blast would touch a house; checked again as they fire
  if (st.splash && touchesHome(f.x, f.y, st.splash + 6)) return false;
  return true;
}
function score(u, f, st) {
  let s = prog(f);
  if (f.air) s = f.d.oneway ? 10 : 4;
  if (st.mul[f.cls] < .3) s -= 3;            // small arms only scratch vehicles
  if (st.prefer === 'veh' && f.cls === 'veh') s += 20;
  if (st.prefer === 'shooters' && !f.air && f.phase !== 'back') {
    if (f.id === 'krn') s += 20; else if (f.id === 'hmo') s += 18; else if (f.id === 'rpg') s += 15;
    else if (f.id === 'nkb' && f.phase === 'cut') s += 12;
  }
  if (st.arc) { // mortars look for groups
    let n = 0; for (const o of G.foes) if (!o.dead && !o.air && o !== f && d2(o.x, o.y, f.x, f.y) < st.splash * st.splash) n++;
    s += n * 1.5;
  }
  return s;
}
function pickTarget(u) {
  const st = u.st; let best = null, bs = -1e9;
  for (const f of G.foes) { if (!canHit(u, f, st)) continue; const s = score(u, f, st); if (s > bs) { bs = s; best = f; } }
  if (!best) for (const s of G.sites) if (s.active && canHit(u, s, st)) { best = s; break; }
  return best;
}
function menUp(u) { return u.st.men ? clamp(Math.ceil(u.hp / (u.st.hp / u.st.men) - 1e-6), 1, u.st.men) : 1; }

// ---------- positions in battle ----------
function stepUnits(dt) {
  for (let i = G.units.length - 1; i >= 0; i--) {
    const u = G.units[i], st = u.st;
    if (u.flash > 0) u.flash -= dt;
    if (u.ft > 0) u.ft -= dt;
    if (u.rc > 0) u.rc = Math.max(0, u.rc - dt * 3);
    if (u.hp < st.hp * .5 && G.t - u.smokeT > .45) { u.smokeT = G.t; fxAdd({k: 'q', key: 'S', x: u.x + rnd(-5, 5), y: u.y - 4, s: 20, d: 1.6, al: .45}); }
    if (st.dome) { stepDome(u, dt); continue; }
    u.cd -= dt; u.rt -= dt;
    if (u.rt <= 0 || !u.tgt || u.tgt.dead || !canHit(u, u.tgt, st)) { u.tgt = pickTarget(u); u.rt = .25; }
    const t = u.tgt;
    if (!t) { if (st.tank) u.ta = turnTo(u.ta, -Math.PI / 2, dt * 1.2); continue; }
    const want = Math.atan2(t.y - (t.air ? t.alt * .4 : 0) - u.y, t.x - u.x);
    if (st.tank) { u.ta = turnTo(u.ta, want, dt * 2.6); if (Math.abs(angDiff(u.ta, want)) > .12) continue; }
    else { u.a = want; face(u); }
    if (u.cd > 0) continue;
    fireUnit(u, t, st);
  }
}
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const turnTo = (a, b, k) => { const d = angDiff(a, b); return Math.abs(d) <= k ? b : a + Math.sign(d) * k; };
function dmgTo(f, n, st) { return n * (st.mul[f.cls] == null ? 1 : st.mul[f.cls]); }
function hitFoe(f, n, st, pin) {
  if (f.k === 'site') { hurtSite(f, n); return; }
  hurtFoe(f, n, null);
  if (pin && f.cls === 'inf' && !f.air) f.pin = 1.2;
}
function fireUnit(u, t, st) {
  const tx = t.x, ty = t.y - (t.air ? t.alt : t.cls === 'veh' ? 4 : t.k === 'site' ? 6 : 9);
  u.ft = .3;
  if (st.id === 'inf') { // the rifle squad: one rifleman fires at a time, so fewer riflemen fire less
    const men = menUp(u); u.cd = st.rate / men;
    u.sh = (u.sh + 1) % men;
    const o = SQUAD[men - 1][u.sh], m = muzzle(u.id, u.vw, u.fl);
    const mx = u.x + o[0] + m[0], my = u.y + o[1] + m[1];
    tracer(mx, my, tx + rnd(-2, 2), ty + rnd(-2, 2)); flash(mx, my, 0, 6);
    hitFoe(t, dmgTo(t, st.dmg, st), st);
    sfx('shot', u.x, .5);
    return;
  }
  u.cd = st.rate;
  if (st.tank) {
    const k = 22 * US, mx = u.x + Math.cos(u.ta) * k, my = u.y - 9 + Math.sin(u.ta) * k * SQ;
    fxAdd({k: 'q', key: 'G', x: mx, y: my, s: 22, d: .14, al: 1}); u.rc = 1;
    G.shots.push({k: 'tshell', x: mx, y: my, tx: t.x, ty: t.y, tgt: t, spd: 520, dmg: st.dmg, r: st.splash, st, pi: 4, a: u.ta});
    sfx('cannon', u.x, .8);
    return;
  }
  // the other teams fire from their first man as drawn (or from the bunker)
  const o = st.men && !st.bunker ? SQUAD[menUp(u) - 1][0] : [0, 0], m = muzzle(u.id, u.vw, u.fl), mx = u.x + o[0] + m[0], my = u.y + o[1] + m[1];
  if (st.arc) {
    G.shots.push({k: 'shell', x: mx, y: my, sx: mx, sy: my, tx: t.x, ty: t.y, t: 0, d: .9, dmg: st.dmg, r: st.splash, st, pi: 3});
    fxAdd({k: 'q', key: 'M', x: mx, y: my - 3, s: 16, d: .12}); puff(mx, my, 16); sfx('thump', u.x, .8);
  } else if (st.missile) {
    G.shots.push({k: 'spike', x: mx, y: my, tgt: t, tx: t.x, ty: t.y, spd: 190, dmg: st.dmg, st, pi: 1, a: Math.atan2(ty - my, tx - mx), trail: 0});
    fxAdd({k: 'q', key: 'B', x: mx, y: my, s: 22, d: .3}); sfx('missile', u.x, .7);
  } else {
    tracer(mx, my, tx + rnd(-2, 2), ty + rnd(-2, 2), st.id === 'snp' ? '#fff6d0' : undefined);
    flash(mx, my, 0, st.id === 'snp' ? 9 : 7);
    hitFoe(t, dmgTo(t, st.dmg, st), st, st.pin);
    sfx(st.id === 'snp' ? 'crack' : 'mg', u.x, .55);
    if (st.id === 'snp') dustHit(t.x, t.y - 2);
  }
}
// Soldiers' places on a spot, by how many are left: the squad stands in a shallow line facing the fence.
const SQUAD = [[[0, 0]], [[-6, 0], [6, 1]], [[-9, 1], [9, 1], [0, -3]], [[-10, 1], [10, 1], [-3, -4], [4, 5]]];

// Iron Dome: one interceptor per reload at a rocket in range, in the middle part of its flight. Each rocket is engaged once.
function stepDome(u, dt) {
  const st = u.st;
  u.cd -= dt; u.dcd = (u.dcd || 0) - dt;
  if (u.cd <= 0) {
    let best = null, bk = 0;
    for (const r of G.rockets) {
      if (r.dead || r.eng || r.t < 0) continue;
      const k = r.t / r.d; if (k < .3 || k > .78) continue;
      const gx = lerp(r.sx, r.tx, k), gy = lerp(r.sy, r.ty, k);
      if (d2(u.x, u.y, gx, gy) > st.rng * st.rng) continue;
      if (k > bk) { bk = k; best = r; }
    }
    if (best) {
      best.eng = 1; u.cd = st.rate; u.ft = .3;
      const tt = Math.min(best.t + .46, best.d * .95), p = rocketPos(best, tt);
      G.shots.push({k: 'icpt', x: u.x, y: u.y - 16, sx: u.x, sy: u.y - 16, tx: p.x, ty: p.y, t: 0, d: .46, r: best, hit: G.rng() < st.hit, trail: 0});
      fxAdd({k: 'q', key: 'D', x: u.x, y: u.y, s: 20, d: .6, al: .55}); sfx('zap', u.x, .8);
    }
  }
  if (st.drones && u.dcd <= 0) {
    let best = null, bd = st.rng * st.rng;
    for (const f of G.foes) if (!f.dead && f.air && f.d.oneway) { const dd = d2(u.x, u.y, f.x, f.y); if (dd < bd) { bd = dd; best = f; } }
    if (best) {
      u.dcd = 1;
      G.shots.push({k: 'icpt', x: u.x, y: u.y - 16, sx: u.x, sy: u.y - 16, tgt: best, tx: best.x, ty: best.y - best.alt, t: 0, d: .4, hit: G.rng() < st.hit, trail: 0});
      sfx('zap', u.x, .8);
    }
  }
}

// ---------- K9 ----------
function canDropDogs(x, y) { return y > FENCE.y + 10 && y < H - 6 && x > 6 && x < W - 6 && !touchesHome(x, y, 6); }
function dropDogs(x, y) {
  for (let i = 0; i < 2; i++) G.dogs.push({k: 'dog', id: 'k9', x: x + (i ? 6 : -6), y: y + (i ? 2 : -2), hp: 165, max: 165, a: -Math.PI / 2, vw: 's', fl: i, ph: i * 2,
    life: CARDS.k9.life, cd: 0, tgt: null, dead: false, dieT: 0, flash: 0, bite: 0});
  sfx('place', x); puff(x, y, 20); ev('k9');
}
function stepDogs(dt) {
  const d = CARDS.k9;
  for (let i = G.dogs.length - 1; i >= 0; i--) {
    const g = G.dogs[i];
    if (g.dead) { g.dieT += dt; if (g.dieT > 1.2) G.dogs.splice(i, 1); continue; }
    if (g.flash > 0) g.flash -= dt;
    g.life -= dt; g.cd -= dt; if (g.bite > 0) g.bite -= dt;
    if (g.life <= 0) { g.dead = true; g.dieT = 0; g.left = 1; continue; }
    if (!g.tgt || g.tgt.dead || g.tgt.y < FENCE.y + 2) {
      g.tgt = null; let bd = 1e9;
      for (const f of G.foes) if (!f.dead && !f.air && f.cls === 'inf' && f.y > FENCE.y + 2) { const dd = d2(g.x, g.y, f.x, f.y); if (dd < bd) { bd = dd; g.tgt = f; } }
    }
    const t = g.tgt;
    if (!t) { g.mv = 0; continue; }
    const dx = t.x - g.x, dy = t.y - g.y, dd = Math.hypot(dx, dy);
    g.a = Math.atan2(dy, dx); g.fl = dx < 0 ? 1 : 0;
    if (dd > 7) { const v = d.spd * dt; g.x += dx / dd * Math.min(v, dd - 6); g.y += dy / dd * Math.min(v, dd - 6); g.ph += dt * 14; g.mv = 1; }
    else { g.mv = 0; if (g.cd <= 0) { g.cd = d.rate; g.bite = .4; hurtFoe(t, d.dmg, null); if (t.cls === 'inf') t.pin = Math.max(t.pin, .6); } }
  }
}

// ---------- engineers ----------
// A team is a pair that runs from the outpost, works on the spot and runs back. One job each. Each job costs JOB_COST.
function mkTeams() {
  G.teams = [];
  for (let i = 0; i < G.engTeams; i++) G.teams.push({i, job: null, cool: 0, men: []});
}
function freeTeam() { return (G.teams || []).find(t => !t.job && t.cool <= 0) || null; }
function jobOn(tgt) { return (G.teams || []).some(t => t.job && t.job.tgt === tgt && t.job.state !== 'back'); }
function jobPos(type, tgt) {
  if (type === 'gate') return {x: tgt.x, y: FENCE.y + 8};
  if (type === 'shaft') return {x: tgt.x, y: tgt.y + 8};
  return {x: tgt.x, y: tgt.y + 9};
}
function startJob(type, tgt) {
  const tm = freeTeam();
  if (!tm || jobOn(tgt)) { sfx('deny'); return false; }
  if (!pay(JOB_COST)) { sfx('deny'); hint(hebHint('nosupply', 'Not enough supply')); return false; }   /* HB L6 */
  const p = jobPos(type, tgt), b = G.base;
  tm.job = {type, tgt, x: p.x, y: p.y, work: type === 'gate' ? 4 : type === 'shaft' ? 5 : 3, done: 0, state: 'out'};
  tm.men = [0, 1].map(k => ({k: 'eng', id: 'eng', team: tm, x: b.x + (k ? 5 : -5), y: b.y + 4, ox: k ? 5 : -5, oy: k ? 2 : -2, hp: 200, max: 200,
    a: Math.atan2(p.y - b.y, p.x - b.x), vw: 'f', fl: 0, ph: k * 1.3, dead: false, dieT: 0, flash: 0}));
  for (const m of tm.men) G.engs.push(m);
  sfx('ui'); ev('job', type);
  return true;
}
function cancelJobsOn(tgt) { for (const tm of G.teams || []) if (tm.job && tm.job.tgt === tgt && tm.job.state !== 'back') tm.job.state = 'back'; }
function engineerDown(e) {
  const tm = e.team;
  if (tm.men.every(m => m.dead) && tm.job) { tm.job = null; tm.cool = 5; banner(hebB('teamlost', 'Engineer team hit'), 'bad', 2); ev('englost'); }   /* HB L6 */
}
function stepEngineers(dt) {
  for (let i = G.engs.length - 1; i >= 0; i--) { const e = G.engs[i]; if (e.dead) { e.dieT += dt; if (e.dieT > 2.4) G.engs.splice(i, 1); } else if (e.flash > 0) e.flash -= dt; }
  for (const tm of G.teams || []) {
    if (tm.cool > 0) { tm.cool -= dt; continue; }
    const j = tm.job; if (!j) continue;
    const alive = tm.men.filter(m => !m.dead); if (!alive.length) continue;
    const b = G.base;
    // a target that is gone sends them home
    if (j.state !== 'back' && (j.tgt.dead || (j.type === 'shaft' && !j.tgt.active))) j.state = 'back';
    if (j.state === 'out' || j.state === 'back') {
      const tx = j.state === 'out' ? j.x : b.x, ty = j.state === 'out' ? j.y : b.y + 4;
      let arrived = true;
      for (const m of alive) {
        const gx = tx + m.ox, gy = ty + m.oy, dx = gx - m.x, dy = gy - m.y, dd = Math.hypot(dx, dy);
        if (dd > 1.5) { arrived = false; const v = 45 * dt; m.x += dx / dd * Math.min(v, dd); m.y += dy / dd * Math.min(v, dd); m.a = Math.atan2(dy, dx); m.ph += dt * 11; m.mv = 1; face(m); }
        else m.mv = 0;
      }
      if (arrived) {
        if (j.state === 'out') { j.state = 'work'; sfx('upg', j.x, .6); }
        else { for (const m of tm.men) { m.dead = true; m.dieT = 99; m.home = 1; } tm.job = null; tm.men = []; }
      }
    } else if (j.state === 'work') {
      for (const m of alive) { m.mv = 0; m.a = Math.atan2(j.tgt.y - m.y, j.tgt.x - m.x); face(m); }
      j.done += dt * (alive.length === 2 ? 1 : .6);
      if (Math.random() < dt * 8) fxAdd({k: 'b', key: 's', x: j.tgt.x + rnd(-8, 8), y: (j.type === 'gate' ? FENCE.y - 4 : j.tgt.y - 6) + rnd(-3, 3), s: 12, d: .3});
      if (j.done >= j.work) { finishJob(j); j.state = 'back'; }
    }
  }
}
function finishJob(j) {
  const t = j.tgt;
  if (j.type === 'pos') { if (!t.dead) { t.hp = t.st.hp; floater(t.x, t.y - 30, HEB_T.fixedv[0], '#8fc46a'); } }   /* HB L6 */
  else if (j.type === 'gate') closeGate(t);
  else if (j.type === 'shaft') collapseShaft(t, true);
  sfx('upg', t.x); ev('jobdone', j.type);
}

// ---------- gates ----------
function gateUpCost(g) { return g.lvl < 2 ? GATE_UP[g.lvl] : null; }
function reinforceGate(g) {
  const c = gateUpCost(g);
  if (c == null || g.open || !pay(c)) { sfx('deny'); return false; }
  g.lvl++; const old = g.max; g.max = GATE_HP[g.lvl]; g.hp += g.max - old;
  sfx('upg', g.x); floater(g.x, g.y - 22, HEB_T[g.lvl === 1 ? 'concrete' : 'steelg'][0], AMBER); dustHit(g.x, g.y - 6, true);   /* HB L6 */
  ev('reinforce', g.id, g.lvl); return true;
}
// A repaired gate is whole again at its level. Anyone still north of the wire has to cut it again.
function closeGate(g) {
  g.open = false; g.hp = g.max; syncFence(g);
  for (const f of G.foes) if (!f.dead && !f.air && f.phase === 'through' && f.gate === g.id && f.y < FENCE.y + 3) toGate(f, g);
  banner(hebB('fix' + g.id.toLowerCase(), 'The ' + HEB_GATE[g.id] + ' gate was fixed'), 'good', 2); ev('gatefixed', g.id);   /* HB L6 */
}

// ---------- the outpost's own guns ----------
function stepBase(dt) {
  const b = G.base;
  if (b.flash > 0) b.flash -= dt; if (b.ft > 0) b.ft -= dt;
  b.cd -= dt;
  if (b.cd > 0 || G.result) return;
  let best = null, bs = -1e9;
  const r2 = b.rng * b.rng;
  for (const f of G.foes) {
    if (f.dead || (!f.air && !onOpenGround(f))) continue;
    const dd = d2(b.x, b.y - 10, f.x, f.y); if (dd > r2) continue;
    const s = f.air ? (f.d.oneway ? 20 : 5) : prog(f) - (f.cls === 'veh' ? 2 : 0);
    if (s > bs) { bs = s; best = f; }
  }
  if (!best) return;
  b.cd = b.rate; b.ft = .2; b.tgt = best;
  const mx = b.x + 4, my = b.y - 30, ty = best.y - (best.air ? best.alt : 8);
  tracer(mx, my, best.x + rnd(-2, 2), ty, '#ffe9a8'); flash(mx, my, 0, 7);
  hurtFoe(best, best.cls === 'veh' ? b.dmg * .3 : b.dmg, null);
  if (best.cls === 'inf' && !best.air) best.pin = 1.2;
  sfx('mg', b.x, .5);
}
/* === 13-shots.js === */
// Everything in flight: missiles, shells, grenades, rockets and interceptors; and the specials you call in.

// ---------- shots ----------
function stepShots(dt) {
  for (let i = G.shots.length - 1; i >= 0; i--) {
    const s = G.shots[i];
    if (stepShot(s, dt)) { G.shots[i] = G.shots[G.shots.length - 1]; G.shots.pop(); }
  }
}
// Returns true when the shot is finished.
function stepShot(s, dt) {
  switch (s.k) {
    case 'shell': case 'grenade': { // lobbed: lands where it was aimed
      s.t += dt;
      if (s.t < s.d) return false;
      if (s.foe) { // enemy mortar bomb or drone grenade: hurts positions, engineers and dogs in the blast
        blast(s.tx, s.ty, s.k === 'shell' ? 26 : 18, false); sfx(s.k === 'shell' ? 'boom' : 'hit', s.tx, .6);
        splashUs(s.tx, s.ty, s.r, s.dmg, s.k);
      } else { // our mortar: every enemy in the blast on open ground
        blast(s.tx, s.ty, s.r * 1.1, false); sfx('boom', s.tx, .7);
        splashThem(s.tx, s.ty, s.r, s.dmg, s.st);
      }
      return true;
    }
    case 'tshell': { // tank shell: fast, flies to the target's spot (never after it into the city)
      const t = s.tgt; if (t && !t.dead && onOpenGround(t)) { s.tx = t.x; s.ty = t.y; }
      const dx = s.tx - s.x, dy = s.ty - 4 - s.y, dd = Math.hypot(dx, dy), v = s.spd * dt;
      s.a = Math.atan2(dy, dx);
      if (dd <= v) { blast(s.tx, s.ty, 26, false); sfx('boom', s.tx, .6); splashThem(s.tx, s.ty, s.r, s.dmg, s.st, t); return true; }
      s.x += dx / dd * v; s.y += dy / dd * v; return false;
    }
    case 'spike': { // our guided missile: follows its target on open ground, hits for full damage
      const t = s.tgt, on = t && !t.dead && onOpenGround(t); if (on) { s.tx = t.x; s.ty = t.y - (t.air ? t.alt : 4); }
      const dx = s.tx - s.x, dy = s.ty - s.y, dd = Math.hypot(dx, dy), v = s.spd * dt;
      s.a = Math.atan2(dy, dx); s.trail += dt;
      if (s.trail > .05) { s.trail = 0; fxAdd({k: 'b', key: 'a', x: s.x, y: s.y, s: 8, d: .5}); }
      if (dd <= v) {
        blast(s.tx, s.ty, t && t.cls === 'veh' ? 30 : 20, false); sfx('boom', s.tx, .7);
        if (on) hitFoe(t, dmgTo(t, s.dmg, s.st), s.st);
        return true;
      }
      s.x += dx / dd * v; s.y += dy / dd * v; return false;
    }
    case 'rpg': case 'kornet': { // enemy rocket or missile at one position (or at a gate)
      let tx = s.tx, ty = s.ty;
      if (s.tgt) { if (s.tgt.dead) { s.tgt = null; } else { tx = s.tx = s.tgt.x; ty = s.ty = s.tgt.y - 6; } }
      const dx = tx - s.x, dy = ty - s.y, dd = Math.hypot(dx, dy), v = s.spd * dt;
      s.a = Math.atan2(dy, dx);
      if (s.tgt && s.tgt.trophy > 0 && dd < 20 && !s.tgt.dead) { // Trophy on the tank knocks it down
        s.tgt.trophy--; blast(s.x, s.y, 16, false); sfx('pop', s.x); floater(s.tgt.x, s.tgt.y - 28, HEB_T.trophy[0], '#9fd3ff'); ev('trophy');   /* HB L7 */
        return true;
      }
      if (dd <= v) {
        blast(tx, ty + 4, 22, false); sfx('boom', tx, .6);
        if (s.gate) damageGate(s.gate, s.dmg);
        else if (s.tgt) hurtUnit(s.tgt, s.dmg, s.k === 'kornet' ? 'missile' : 'rpg');
        return true;
      }
      s.x += dx / dd * v; s.y += dy / dd * v;
      if (Math.random() < dt * 30) fxAdd({k: 'b', key: 'a', x: s.x, y: s.y, s: 7, d: .45});
      return false;
    }
    case 'icpt': { // Iron Dome interceptor: meets its rocket (or drone) at the end of its flight
      s.t += dt; s.trail += dt;
      if (s.tgt && !s.tgt.dead) { s.tx = s.tgt.x; s.ty = s.tgt.y - s.tgt.alt; }
      const k = Math.min(1, s.t / s.d);
      s.x = lerp(s.sx, s.tx, k); s.y = lerp(s.sy, s.ty, k) - Math.sin(k * Math.PI) * 18;
      if (s.trail > .03) { s.trail = 0; fxAdd({k: 'b', key: 'a', x: s.x, y: s.y, s: 6, d: .6}); }
      if (k < 1) return false;
      if (s.hit) {
        if (s.r && !s.r.dead) { s.r.dead = true; s.r.shot = 1; G.stats.icpt = (G.stats.icpt || 0) + 1; }
        if (s.tgt && !s.tgt.dead) { s.tgt.hp = 0; killFoe(s.tgt, null); }
        fxAdd({k: 'b', key: 'x', x: s.x, y: s.y, s: 18, d: .6}); sfx('pop', s.x);
      } else if (s.r) s.r.eng = 1;   // a miss: that rocket is not engaged again
      return true;
    }
  }
  return true;
}
// Blast damage to the enemy: only on open ground, never to aircraft.
function splashThem(x, y, r, dmg, st, direct) {
  for (const f of G.foes) {
    if (f.dead || f.air || !onOpenGround(f)) continue;
    const dd = dist(x, y, f.x, f.y); if (dd > r + (f.cls === 'veh' ? 6 : 2)) continue;
    const k = f === direct ? 1 : clamp(1.15 - dd / (r + 2) * .5, .5, 1);
    hurtFoe(f, dmgTo(f, dmg * k, st), null);
  }
  for (const s of G.sites) if (s.active && dist(x, y, s.x, s.y) < r + 8) hurtSite(s, dmgTo(s, dmg, st));
}
// Blast damage to our side: positions, engineers and dogs.
function splashUs(x, y, r, dmg, kind) {
  for (const u of G.units.slice()) if (!u.dead && dist(x, y, u.x, u.y) < r + 10) hurtUnit(u, dmg, kind);
  for (const e of G.engs) if (!e.dead && dist(x, y, e.x, e.y) < r) hurtUnit(e, dmg * .6, kind);
  for (const d of G.dogs) if (!d.dead && dist(x, y, d.x, d.y) < r) hurtUnit(d, dmg * .6, kind);
}

// ---------- rocket salvos ----------
// Rockets come in from beyond the top of the map: 85% at positions, 15% at the outpost, 12 units of scatter.
function fireSalvo(n) {
  for (let i = 0; i < n; i++) {
    const us = G.units.filter(u => !u.dead);
    const atBase = !us.length || G.rng() < .15, t = atBase ? G.base : us[Math.floor(G.rng() * us.length)];
    const a = G.rng() * TAU, rr_ = Math.sqrt(G.rng()) * 12;
    const tx = clamp(t.x + Math.cos(a) * rr_, 4, W - 4), ty = clamp((atBase ? t.y - 4 : t.y) + Math.sin(a) * rr_, FENCE.y + 6, H - 4);
    const sx = clamp(tx + (G.rng() - .5) * 120, -30, W + 30);
    G.rockets.push({sx, sy: -30, tx, ty, t: -i * .14, d: 2.6, base: atBase, dead: false, eng: 0, peak: 70 + G.rng() * 30});
  }
  sfx('rocket');
}
function rocketPos(r, t) {
  const k = clamp((t === undefined ? r.t : t) / r.d, 0, 1);
  return {x: lerp(r.sx, r.tx, k), y: lerp(r.sy, r.ty, k) - Math.sin(k * Math.PI) * r.peak * (1 - k * .5), k};
}
function stepRockets(dt) {
  for (let i = G.rockets.length - 1; i >= 0; i--) {
    const r = G.rockets[i];
    if (r.dead) { G.rockets.splice(i, 1); continue; }
    r.t += dt;
    if (r.t >= r.d) {
      blast(r.tx, r.ty, 30, false); sfx('boom', r.tx, .8);
      if (r.base && dist(r.tx, r.ty, G.base.x, G.base.y) < 26) loseOutpostPoints(1, r.tx, r.ty);
      splashUs(r.tx, r.ty, 22, 95, 'rocket');
      G.rockets.splice(i, 1);
    }
  }
}

// ---------- specials ----------
// Where a special may land: on open ground (the strip or your side), the circle clear of house zones, and at least one enemy in it.
function aimOk(id, x, y) {
  const sp = SPECIALS[id];
  if (y < G.map.stripTop || y > H || x < 0 || x > W) return false;
  if (touchesHome(x, y, sp.r)) return false;
  return G.foes.some(f => !f.dead && !f.air && onOpenGround(f) && dist(x, y, f.x, f.y) < sp.r) || G.sites.some(s => s.active && s.open && dist(x, y, s.x, s.y) < sp.r);
}
function useSpecial(slot, x, y) {
  const s = G.specials[slot]; if (!s || !s.ready) return false;
  if (!aimOk(s.id, x, y)) return false;
  s.ready = false; s.cd = s.max;
  const sp = SPECIALS[s.id];
  if (s.id === 'apa') G.helis.push({x: -30, y: y + 60, cx: x, cy: y, t: 0, life: sp.life, cd: 1, a: 0, ang: 0, st: sp, tgt: null, ft: 0});
  else G.strikes.push({id: s.id, x, y, r: sp.r, t: 0, d: sp.delay, dmg: sp.dmg, fly: 0});
  if (s.id === 'air') sfx('jet'); else if (s.id === 'apa') sfx('heli'); else sfx('ui');
  ev('special', s.id);
  return true;
}
function stepStrikes(dt) {
  for (let i = G.strikes.length - 1; i >= 0; i--) {
    const k = G.strikes[i];
    k.t += dt;
    if (k.id === 'arty' && !k.n && k.t > k.d - .5) { k.n = 1; sfx('whistle'); }
    if (k.t < k.d) continue;
    // the blast(s)
    if (k.id === 'arty') { // three shells inside the circle
      for (let j = 0; j < 3; j++) { const a = j * 2.1 + .4, q = k.r * .45; setTimeoutSim(j * .18, () => { blast(k.x + Math.cos(a) * q, k.y + Math.sin(a) * q * .8, 36, j === 0); sfx('boom', k.x, 1); }); }
    } else if (k.id === 'air') {
      for (let j = 0; j < 4; j++) { const q = (j - 1.5) * k.r * .45; setTimeoutSim(j * .12, () => { blast(k.x + q, k.y + (j % 2 ? 6 : -6), 48, true); sfx('big', k.x); }); }
    } else { blast(k.x, k.y, 30, true); sfx('big', k.x); }
    for (const f of G.foes) if (!f.dead && !f.air && onOpenGround(f) && dist(k.x, k.y, f.x, f.y) < k.r + (f.cls === 'veh' ? 5 : 1)) hurtFoe(f, k.dmg, null);
    for (const s of G.sites) if (s.active && dist(k.x, k.y, s.x, s.y) < k.r + 6) hurtSite(s, k.dmg);
    G.strikes.splice(i, 1);
  }
}
// The Apache flies in, circles the spot and fires at enemies within reach (drones too), then leaves.
function stepHelis(dt) {
  for (let i = G.helis.length - 1; i >= 0; i--) {
    const h = G.helis[i], st = h.st;
    h.t += dt; if (h.ft > 0) h.ft -= dt;
    let gx, gy;
    if (h.t < h.life) { h.ang += dt * .9; gx = h.cx + Math.cos(h.ang) * st.r; gy = h.cy + Math.sin(h.ang) * st.r * .7; }
    else { gx = W + 60; gy = h.cy - 80; }
    const dx = gx - h.x, dy = gy - h.y, dd = Math.hypot(dx, dy), v = (h.t < 1.6 ? 140 : 70) * dt;
    if (dd > .5) { h.x += dx / dd * Math.min(v, dd); h.y += dy / dd * Math.min(v, dd); }
    h.a = turnTo(h.a, Math.atan2(dy, dx), dt * 3);
    if (h.t >= h.life && (h.x > W + 40 || h.y < -40)) { G.helis.splice(i, 1); continue; }
    if (h.t >= h.life) continue;
    h.cd -= dt;
    if (h.cd > 0) continue;
    let best = null, bs = -1e9;
    for (const f of G.foes) {
      if (f.dead || (!f.air && !onOpenGround(f))) continue;
      const dd2 = dist(h.x, h.y, f.x, f.y); if (dd2 > st.rng) continue;
      const s = (f.air ? 8 : prog(f)) - dd2 / 200; if (s > bs) { bs = s; best = f; }
    }
    if (!best) continue;
    h.cd = st.rate; h.ft = .15;
    const ty = best.y - (best.air ? best.alt : 6), mx = h.x, my = h.y - 26;
    tracer(mx, my, best.x + rnd(-3, 3), ty + rnd(-2, 2), '#ffe9a8');
    hurtFoe(best, best.cls === 'veh' ? st.dmg * .8 : st.dmg, null);
    if (!best.air) dustHit(best.x, best.y);
    sfx('mg', h.x, .45);
  }
}
/* === 14-sites.js === */
// Tunnel shafts: 8 s of digging (dust and a red ring), then a shaft that sends 2 fighters up every 6 s until its quota is spent.
// Engineers can collapse it (digging or open); positions and specials can destroy it once it is open.
function startDig(spotIdx, quota) {
  const p = G.map.tunnels[spotIdx]; if (!p) return;
  const old = G.sites.find(s => s.active && s.spot === spotIdx);
  if (old) { old.quota += quota; return; }
  const hp = Math.round(500 * (G.M ? G.M.hp : 1 + .06 * G.wave));
  G.sites.push({k: 'site', id: 'tun', cls: 'bld', x: p[0], y: p[1], hp, max: hp, active: true, open: false, hide: true, dig: 8, quota, sent: 0, cd: 0,
    spot: spotIdx, flash: 0, thud: 0, d: {name: 'Tunnel shaft'}});
  banner(hebB('digging', 'Digging'), 'bad', 2.4); hebVo('digging'); sfx('alarm'); ev('dig', spotIdx);   /* HB L8 */
}
function stepSites(dt) {
  for (const s of G.sites) {
    if (s.flash > 0) s.flash -= dt;
    if (!s.active) continue;
    if (!s.open) {
      s.dig -= dt;
      if (Math.random() < dt * 5) fxAdd({k: 'q', key: 'D', x: s.x + rnd(-7, 7), y: s.y + rnd(-3, 3), s: 22, d: 1, al: .55});
      if (G.t - s.thud > .8) { s.thud = G.t; sfx('thump', s.x, .35); }
      if (s.dig <= 0) {
        s.open = true; s.hide = false; s.cd = .8;
        fxAdd({k: 'q', key: 'C', x: s.x, y: s.y + 2, s: 40, d: 1.2, al: .8}); decal(4, s.x, s.y + 2, 30, rnd(0, TAU), .7);
        sfx('boom', s.x, .5); banner(hebB('tunopen', 'Tunnel opened'), 'bad', 2); ev('shaft', s.spot);   /* HB L8 */
      }
      continue;
    }
    s.cd -= dt;
    if (s.cd <= 0 && s.sent < s.quota) {
      s.cd = 6;
      const n = Math.min(2, s.quota - s.sent);
      for (let k = 0; k < n; k++) {
        const f = mkFoe('fgt', FOES.fgt), sx = s.x + (k ? 5 : -5), sy = s.y + 5;
        fromShaft(f, sx, sy); f.x = sx; f.y = sy; f.lo = k ? 3 : -3; f.squad = G.ids++;
        G.foes.push(f);
      }
      s.sent += n; G.spawned += n;
    }
    if (s.sent >= s.quota) { s.active = false; s.spent = true; s.hide = true; if (G.sel === s) G.sel = null; }
  }
}
function hurtSite(s, n) {
  if (!s.active || !s.open) return;
  s.hp -= n; s.flash = .12;
  if (s.hp <= 0) collapseShaft(s, false);
}
// Collapsing or destroying a shaft before its quota is spent pays 2 supply.
function collapseShaft(s, byEngineers) {
  if (!s.active) return;
  s.active = false; s.spent = true; s.hide = true; s.collapsed = true;
  if (G.sel === s) G.sel = null;
  if (s.sent < s.quota) { addSup(2); floater(s.x, s.y - 18, '+2', AMBER); }
  fxAdd({k: 'q', key: 'C', x: s.x, y: s.y + 2, s: 44, d: 1.3, al: .85}); sfx('boom', s.x, .8);
  decal(4, s.x, s.y, 34, rnd(0, TAU), .8);
  banner(hebB('tundown', 'Tunnel collapsed'), 'good', 2); /* HB L8 */ ev('collapsed', s.spot, byEngineers ? 1 : 0);
}
/* === 20-fx.js === */
// Visual effects: blasts, smoke, dust, muzzle flashes, tracers and small floating labels.
// Effects never change the battle; they live in G.fx and are drawn after everything on the ground.
function fxAdd(o) { if (G && G.fx.length < 260) { o.t = 0; G.fx.push(o); } return o; }
function blast(x, y, size, big) {
  fxAdd({k: 'b', key: big ? 'X' : 'x', x, y, s: size, d: big ? .95 : .8});
  if (size > 26) fxAdd({k: 'q', key: 'C', x, y: y + 2, s: size * 1.25, d: 1.3, al: .7});
  decal(Math.random() < .5 ? 0 : 5, x, y, size * (big ? 1.1 : .8), rnd(0, TAU), big ? .85 : .6);
  if (big) decal(1, x + rnd(-4, 4), y + rnd(-3, 3), size * 1.2, rnd(0, TAU), .5);
}
function puff(x, y, size) { fxAdd({k: 'b', key: 'a', x, y, s: size, d: 1.1}); }
function dustHit(x, y, hard) { fxAdd({k: 'b', key: hard ? 's' : 'd', x: x + rnd(-2, 2), y: y + rnd(-2, 2), s: hard ? 15 : 12, d: .34}); }
function flash(x, y, a, size) { fxAdd({k: 'm', x, y, a, s: size || 10, d: .08, fr: Math.floor(Math.random() * 4)}); }
function tracer(x0, y0, x1, y1, col) { fxAdd({k: 't', x: x0, y: y0, x1, y1, col: col || '#ffe9a8', d: .07}); }
function floater(x, y, txt, col) { fxAdd({k: 'n', x, y, txt, col: col || AMBER, d: 1}); }
// Text on the battlefield, with a dark edge: 12 css px however small the map gets (and never under 9 world units).
function mapText(txt, x, y, col) {                                   /* HB L9 */
  const s = W / VIEW.w, he = /[\u0590-\u05FF]/.test(txt);   /* HB L9 */
  ctx.font = (he ? '600 ' : '700 ') + Math.max(9, 12 * s).toFixed(1) + (he ? 'px Rubik,"Barlow Condensed",Arial,sans-serif' : 'px "Barlow Condensed",Arial,sans-serif');   /* HB L9 */
  ctx.textAlign = 'center'; if (he) ctx.direction = 'rtl';   /* HB L9 */
  const w = ctx.measureText(txt).width; x = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, x));   // inside the map (HEB-C11)   /* HB L9 */
  ctx.lineWidth = 3 * s; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText(txt, x, y); ctx.fillStyle = col; ctx.fillText(txt, x, y);   /* HB L9 */
  if (he) ctx.direction = 'inherit';                                 // the default: no later text is drawn RTL   /* HB L9 */
}
function stepFx(dt) {
  const f = G.fx;
  for (let i = f.length - 1; i >= 0; i--) { const o = f[i]; o.t += dt; if (o.t >= o.d) { f[i] = f[f.length - 1]; f.pop(); } }
}
function drawFx() {
  for (const o of G.fx) {
    const k = o.t / o.d;
    switch (o.k) {
      case 'b': { const R = FXR[o.key], n = R[1]; fxDraw(o.key, Math.min(n - 1, Math.floor(k * n)), o.x, o.y - o.s * .13, o.s); break; }
      case 'q': { const R = FX2[o.key]; fx2Draw(o.key, Math.min(R[1] - 1, Math.floor(k * R[1])), o.x, o.y, o.s, 0, (o.al || 1) * (1 - k * .6)); break; }
      case 'm': fx2Draw('M', o.fr, o.x, o.y, o.s, 0, 1 - k); break;
      case 't': { ctx.strokeStyle = o.col; ctx.globalAlpha = 1 - k; ctx.lineWidth = 1.1; ctx.beginPath();
        const mx = lerp(o.x, o.x1, Math.min(1, k * 1.6)), my = lerp(o.y, o.y1, Math.min(1, k * 1.6));
        ctx.moveTo(lerp(o.x, o.x1, Math.max(0, k * 1.6 - .5)), lerp(o.y, o.y1, Math.max(0, k * 1.6 - .5))); ctx.lineTo(mx, my); ctx.stroke(); ctx.globalAlpha = 1; break; }
      case 'n': ctx.globalAlpha = 1 - k * k; mapText(o.txt, o.x, o.y - k * 14, o.col); ctx.globalAlpha = 1; break;
    }
  }
}
/* === 21-ground.js === */
// The ground layer: the painted map with every crater, scorch and track mark added during the battle.
// It is drawn once per battle into its own canvas and copied to the screen each frame.
const GROUND_PPU = 2;   // ground canvas pixels per world unit (map art is 3; 2 keeps memory low on phones)
function bakeGround(mapDef) {
  if (!GC) GC = document.createElement('canvas');
  GC.width = W * GROUND_PPU; GC.height = H * GROUND_PPU;
  GG = GC.getContext('2d');
  GG.setTransform(GROUND_PPU, 0, 0, GROUND_PPU, 0, 0);
  const im = IMG[mapDef.img];
  if (im) GG.drawImage(im, 0, 0, W, H); else { GG.fillStyle = '#4a4a38'; GG.fillRect(0, 0, W, H); }
  for (const p of mapDef.props || []) propShadow(GG, p[0], p[1], p[2]);
}
/* === 30-render.js === */
// Drawing the battle. Everything on the ground is sorted by its foot (y) so nearer things cover farther ones.
let SWAY = 0;
function renderBattle(now) {
  if (!ctx) ctx = cv.getContext('2d');
  const s = VIEW.s;
  ctx.setTransform(s, 0, 0, s, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  SWAY = now / 1.1;
  if (GC) ctx.drawImage(GC, 0, 0, W, H); else { ctx.fillStyle = '#3c3f30'; ctx.fillRect(0, 0, W, H); }
  drawUnder(now);
  const L = G.drawList || (G.drawList = []);
  L.length = 0;
  for (const p of G.props) L.push(p);
  for (const u of G.units) if (!u.dead) L.push(u);
  for (const f of G.foes) if (!f.air) L.push(f);
  for (const o of G.sites) L.push(o);
  for (const d of G.dogs) L.push(d);
  for (const e of G.engs) if (!e.home) L.push(e);
  L.push(G.base, G.fenceRow);
  L.sort((a, b) => a.y - b.y);
  for (const o of L) drawThing(o, now);
  // gate health (and a Nukhba charge's light) on the gate's lower mesh, after the ground: clear of the bodies and bars of
  // the enemies at the gate and of the engineers fixing it
  for (const g of G.gates) {
    if (!g.open && g.hp < g.max - .5) hpBar(g.x, FENCE.y - 8, 26, g.hp / g.max);
    if (g.charges.length && Math.floor(now * 7) % 2 === 0) { ctx.fillStyle = '#ff3b2a'; el(ctx, g.x, FENCE.y - 7, 2, 2); ctx.fill(); }
  }
  for (const f of G.foes) if (f.air) drawThing(f, now);
  drawAirLayer(now);
  drawFx();
  drawOver(now);
  drawTutMarks(now);
}
function drawThing(o, now) {
  switch (o.k) {
    case 'prop': drawProp(o.n, o.x, o.y, o.n[0] === 't' ? SWAY : 0); break;
    case 'fence': drawFence(now); break;
    case 'base': drawBase(o, now); break;
    case 'unit': drawDefender(o, now); break;
    case 'foe': drawFoe(o, now); break;
    case 'site': drawEnemySite(o, now); break;
    case 'dog': drawDog(o, now); break;
    case 'eng': drawEng(o, now); break;
  }
}
// The border fence: 35 panels of 10.5 units. Each gate is 3 panels between steel posts; its panels lean and fall
// as it is cut (at 66%, 33% and 0%). A gap shows only the base rail. Reinforced gates get concrete blocks behind them.
function drawFence(now) {
  const im = IMG.fence, f = G.fence, fw = FENCE.w, fh = FENCE.h, y0 = FENCE.y;
  if (!im) return;
  for (let i = 0; i < f.length; i++) {
    const p = f[i], x = i * fw, g = p.gate;
    if (!g) { ctx.drawImage(im, x, y0 - fh, fw + .3, fh); continue; }
    const j = i - g.p0, k = g.open ? 0 : g.hp / g.max, at = [.66, 0, .33][j];
    if (g.open || k <= at) { ctx.globalAlpha = .85; ctx.drawImage(im, x, y0 - 2.2, fw, 2.2); ctx.globalAlpha = 1; continue; }
    const lean = clamp((1 - k) / (1 - at), 0, 1) * (j === 1 ? .1 : .22) * (j === 0 ? -1 : 1);
    ctx.save(); ctx.translate(x + fw / 2, y0); ctx.transform(1, 0, lean, 1, 0, 0);
    ctx.drawImage(im, -fw / 2, -fh, fw + .3, fh);
    if (g.lvl >= 2) { ctx.fillStyle = 'rgba(40,46,52,.45)'; ctx.fillRect(-fw / 2, -fh, fw, fh); }
    ctx.restore();
  }
  for (const g of G.gates) {
    const xl = g.p0 * fw, xr = (g.p0 + 3) * fw;
    // steel posts with amber caps mark the gate
    for (const x of [xl, xr]) { ctx.fillStyle = '#2b2f2a'; ctx.fillRect(x - 1.2, y0 - fh - 3, 2.4, fh + 3); ctx.fillStyle = AMBER; ctx.fillRect(x - 1.4, y0 - fh - 4, 2.8, 1.6); }
    if (!g.open && g.lvl >= 1) { for (let r = 0; r < g.lvl; r++) for (let b = 0; b < 3; b++) drawPropS('p5', xl + 5.5 + b * 10.4, y0 + 8 + r * 5, 11, 7.5); }
    if (g.open && G.sel !== g) { ctx.fillStyle = 'rgba(224,96,79,' + (.35 + .25 * Math.sin(now * 5)) + ')'; ctx.fillRect(xl, y0 - 1.5, xr - xl, 3); }
    if (G.sel === g) { ctx.strokeStyle = AMBER; ctx.lineWidth = 1.4; ctx.strokeRect(xl - 2, y0 - fh - 5, xr - xl + 4, fh + 9); }
    if (jobOn(g)) { ctx.fillStyle = '#9fd3ff'; ctx.font = '700 8px "Barlow Condensed",Arial,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('\u25b2', g.x, y0 - fh - 12); }
  }
}
/* === 31-draw-things.js === */
// Drawing each thing on the battlefield: spots, positions, the outpost, the enemy, shafts, things in the air, and the aiming aids on top.

// Under everything that stands: wrecks, build spots, the next wave's street markers, the selected range.
function drawUnder(now) {
  for (const w of G.wrecks) {
    const v = VSPR[w.id]; if (!v) continue;
    ctx.save(); ctx.globalAlpha = clamp((10 - w.t) / 2, 0, 1) * .95; vlay(w.x, w.y, 0, mang(w.a), v.top, v.w * US, v.h * US); ctx.restore();
  }
  const placing = G.place && G.place.card && !CARDS[G.place.card].action;
  for (const s of G.spots) {
    if (s.u) continue;
    if (placing) {
      const pulse = .55 + .35 * Math.sin(now * 6), hot = G.place.spot === s;
      ctx.fillStyle = hot ? 'rgba(143,196,106,.42)' : 'rgba(143,196,106,' + (.16 * pulse) + ')';
      el(ctx, s.x, s.y, 15, 15 * SQ); ctx.fill();
      ctx.strokeStyle = hot ? '#cfeeb0' : 'rgba(170,230,130,' + (.5 + .4 * pulse) + ')'; ctx.lineWidth = hot ? 1.8 : 1.3; ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(226,206,150,.55)'; ctx.lineWidth = 1.1; ctx.setLineDash([3, 2.4]);
      el(ctx, s.x, s.y, 15, 15 * SQ); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(226,206,150,.10)'; ctx.fill();
    }
  }
  // the next wave's streets: red chevrons at their heads during the countdown
  if (!G.inWave && G.wave < G.nWaves && !G.result) {
    const w = G.nextDef || (G.nextDef = waveDef(G.wave)), on = Math.sin(now * 5) > -.2;
    if (on) for (const g of G.gates) {
      if (w.gates && !w.gates.includes(g.id)) continue;
      ctx.fillStyle = 'rgba(224,96,79,.9)';
      for (let k = 0; k < 2; k++) { const y = 6 + k * 7; ctx.beginPath(); ctx.moveTo(g.x - 7, y); ctx.lineTo(g.x, y + 5); ctx.lineTo(g.x + 7, y); ctx.lineTo(g.x + 7, y + 2.5); ctx.lineTo(g.x, y + 7.5); ctx.lineTo(g.x - 7, y + 2.5); ctx.closePath(); ctx.fill(); }
    }
  }
  const s = G.sel;
  if (s && s.k === 'unit' && !s.dead) { const r = s.st.dome ? s.st.rng : s.st.rng; ring(s.x, s.y, r, s.st.dome ? '#9fd3ff' : '#e6b545', .08, 1.2); if (s.st.min) ring(s.x, s.y, s.st.min, '#e0604f', 0, .8); }
}

// The command post: whole above 10 points, cracked and smoking at 10 or below, rubble at 0. A short gun range ring when selected.
function drawBase(b, now) {
  const dm = G.pts > 10 ? 0 : G.pts > 0 ? 1 : 2;
  shadow(b.x, b.y, 26, .22);
  const h = drawStruct('hq0', dm, b.x, b.y + 6, 52);
  if (b.flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = b.flash * 1.5; drawStruct('hq0', dm, b.x, b.y + 6, 52); ctx.restore(); }
  if (dm && Math.random() < .1) fxAdd({k: 'q', key: 'S', x: b.x + rnd(-10, 10), y: b.y - 8, s: 26, d: 1.8, al: .45});
  if (G.sel === b) ring(b.x, b.y - 10, b.rng, '#e6b545', .06, 1);
}

// One of your positions.
function drawDefender(u, now) {
  const st = u.st, x = u.x, y = u.y, hurt = u.hp < st.hp * .5;
  if (st.bunker) {
    shadow(x, y + 2, 18, .25);
    drawStruct(st.bunker, hurt ? 1 : 0, x, y + 8, 34);
    if (u.flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = u.flash * 3; drawStruct(st.bunker, hurt ? 1 : 0, x, y + 8, 34); ctx.restore(); }
  } else if (st.tank) {
    drawVeh('mrk', x, y, -Math.PI / 2, u.ta, false, u.rc);
    if (u.trophy > 0 && G.inWave) { ctx.fillStyle = '#9fd3ff'; for (let i = 0; i < u.trophy; i++) { el(ctx, x - 6 + i * 6, y + 14, 1.6, 1.6); ctx.fill(); } }
  } else if (st.dome) {
    shadow(x, y + 2, 16, .25);
    drawSite('dome', x, y + 5, 30);
    if (u.flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = u.flash * 3; drawSite('dome', x, y + 5, 30); ctx.restore(); }
  } else {
    if (st.id === 'inf' && u.lvl >= 1) drawPropS('p5', x, y - 7, 26, 12);
    const n = st.men ? menUp(u) : 1, spots = st.men ? SQUAD[n - 1] : st.id === 'mg' ? [[0, 0]] : [[4, 1], [-9, -3]];
    const t = u.tgt, firing = t && !t.dead;
    for (let i = spots.length - 1; i >= 0; i--) {
      const o = spots[i], me = st.men ? i === u.sh : i === 0;
      let mode = 'stand', fr = 0;
      if (firing || u.ft > 0) {
        if (st.arc) { mode = 'fire'; fr = u.ft > .2 ? 2 : u.ft > 0 ? 3 : u.cd < .45 ? 1 : 0; if (!me) fr = 1; }
        else if (me && u.ft > 0) { mode = 'fire'; fr = u.ft > .2 ? 1 : 2; }
        else mode = firing ? 'aim' : 'stand';
      }
      const vw = u.vw, fl = u.fl;
      shadow(x + o[0], y + o[1], 5, .22);
      drawMan(st.spr, vw, x + o[0], y + o[1], fl, mode, 0, fr, 1, undefined, u.flash);
    }
  }
  // upgrade chevrons and the health bar
  if (u.lvl) { ctx.fillStyle = AMBER; for (let i = 0; i < u.lvl; i++) { const cx = x - (u.lvl - 1) * 4 + i * 8, cy = y + 11; ctx.beginPath(); ctx.moveTo(cx - 3, cy + 2); ctx.lineTo(cx, cy - 1); ctx.lineTo(cx + 3, cy + 2); ctx.lineTo(cx + 3, cy + 3.4); ctx.lineTo(cx, cy + .4); ctx.lineTo(cx - 3, cy + 3.4); ctx.closePath(); ctx.fill(); } }
  if (u.hp < st.hp - .5) hpBar(x, y - (st.tank ? 30 : st.bunker || st.dome ? 34 : 27), 22, u.hp / st.hp);
  if (jobOn(u)) { ctx.fillStyle = '#9fd3ff'; ctx.font = '700 8px "Barlow Condensed",Arial,sans-serif'; ctx.textAlign = 'center'; ctx.fillText('\u25b2', x, y - 36); }
}
// A prop drawn at a set size (world units) instead of its sheet size.
function drawPropS(n, x, y, w, h) { const r = A_PROPS[n]; if (!r || !IMG.props) return; ctx.drawImage(IMG.props, r[0], r[1], r[2], r[3], x - w / 2, y - h, w, h); }

// An enemy: soldiers walk, aim, fire and fall; pickups drive; riders ride; drones fly.
function drawFoe(f, now) {
  const d = f.d;
  const fade = f.dead ? clamp(((f.cls === 'veh' ? 4 : 2.4) - f.dieT) / .8, 0, 1) : 1;
  if (fade <= 0 || f.leaked || f.left) return;
  if (f.air) {
    const alt = f.dead ? Math.max(0, f.alt * (1 - f.dieT * 2)) : f.alt;
    drawAir(d.spr, f.x, f.y, alt, mang(f.a) + (f.d.oneway ? 0 : G.t * 0), d.sc, fade);
    if (!f.dead) { ctx.strokeStyle = 'rgba(224,96,79,.75)'; ctx.lineWidth = .9; el(ctx, f.x, f.y - alt, 9, 9 * SQ); ctx.stroke(); if (f.hp < f.max) hpBar(f.x, f.y - alt - 12, 14, f.hp / f.max, '#e0604f'); }
    return;
  }
  // no health bar off the top of the map, or for a crew backing off it (hpBar would pin the bar to the top edge)
  const bar = !f.dead && f.hp < f.max && f.y > (f.phase === 'back' ? 30 : 0);
  if (f.cls === 'veh') {
    ctx.save(); ctx.globalAlpha = fade;
    const back = f.bk ? -2 : 0;
    drawVeh(d.spr, f.x + Math.cos(f.a) * back, f.y + Math.sin(f.a) * back, f.a, 0, f.dead, 0, d.sc);   /* HB S26: the heavy vehicle is the pickup drawn 1.35x; sc is undefined for the others (SPEC-FUN 8.3) */
    ctx.restore();
    if (f.dead && Math.random() < .25) fxAdd({k: 'q', key: 'S', x: f.x, y: f.y - 4, s: 22, d: 1.6, al: .5});
    if (d.big) { if (!f.dead) bigBar(f.x, f.y - 24, f.hp / f.max); }   /* HB S26: its big bar, always shown while it lives, in place of the small one */
    else if (bar) hpBar(f.x, f.y - 18, 18, f.hp / f.max, '#e0604f');   /* HB S26 */
    return;
  }
  if (d.bike) {
    ctx.save(); ctx.globalAlpha = fade;
    drawAir('mtr', f.x, f.y, 1, mang(f.a) + (f.dead ? 1.2 : 0), 1);
    ctx.restore();
    if (bar) hpBar(f.x, f.y - 14, 12, f.hp / f.max, '#e0604f');
    return;
  }
  let mode = 'walk', fr = 0, vw = f.vw;
  if (f.dead) { mode = 'die'; fr = Math.min(3, f.dieT * 7); }
  else if (f.ft > 0 && f.tgt) { mode = 'fire'; fr = d.arc ? (f.ft > .2 ? 2 : 3) : f.ft > .22 ? 1 : 2; }
  else if (f.aim && f.d.stop) mode = 'aim';
  else if (f.phase === 'cut' || f.cutting) { mode = f.tgt ? 'aim' : 'stand'; if (!f.tgt) vw = 'f'; }
  if (!f.dead) shadow(f.x, f.y, 5, .22);
  drawMan(d.spr, vw, f.x, f.y, f.fl, mode, f.ph, fr, 1, fade < 1 ? fade : undefined, f.flash);
  if (bar) hpBar(f.x, f.y - 24, 12, f.hp / f.max, '#e0604f');
  if (!f.dead && f.pin > 0) { ctx.fillStyle = 'rgba(255,220,150,.8)'; ctx.font = '700 7px Arial'; ctx.textAlign = 'center'; ctx.fillText('\u00b7\u00b7\u00b7', f.x, f.y - 27); }
}

// Tunnel shafts: a digging ring, then the shaft, then an empty hole until the wave ends.
function drawEnemySite(s, now) {
  if (s.collapsed) return;
  if (!s.open && s.active) {
    const p = .5 + .5 * Math.sin(now * 7);
    ctx.save(); ctx.strokeStyle = 'rgba(224,96,79,' + (.55 + .4 * p) + ')'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]); ctx.lineDashOffset = -now * 12;
    el(ctx, s.x, s.y, 16, 16 * SQ); ctx.stroke(); ctx.restore();
    mapText(String(Math.ceil(s.dig)), s.x, s.y - 14, 'rgba(224,96,79,.95)');   /* HB L10: the number alone */
    return;
  }
  drawSite('tun', s.x, s.y + 6, 26, s.active ? 1 : .7);
  if (s.flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = s.flash * 3; drawSite('tun', s.x, s.y + 6, 26); ctx.restore(); }
  if (s.active && s.hp < s.max) hpBar(s.x, s.y - 18, 18, s.hp / s.max, '#e0604f');
  if (G.sel === s) ring(s.x, s.y, 16, '#e6b545', .1, 1.2);
}

// Engineers and dogs.
function drawEng(e, now) {
  if (e.home) return;
  const fade = e.dead ? clamp((2.4 - e.dieT) / .8, 0, 1) : 1; if (fade <= 0) return;
  const tm = e.team, working = tm && tm.job && tm.job.state === 'work' && !e.dead;
  if (!e.dead) shadow(e.x, e.y, 5, .22);
  drawMan('eng', e.vw, e.x, e.y, e.fl, e.dead ? 'die' : e.mv ? 'walk' : working ? 'aim' : 'stand', e.ph, e.dead ? Math.min(3, e.dieT * 7) : 0, 1, fade < 1 ? fade : undefined, e.flash);
  if (!e.dead && e.hp < e.max) hpBar(e.x, e.y - 24, 12, e.hp / e.max, '#9fd3ff');
}
function drawDog(g, now) {
  const fade = g.dead ? clamp(1 - g.dieT, 0, 1) : 1; if (fade <= 0) return;
  shadow(g.x, g.y, 5, .2 * fade);
  if (g.bite > 0 && !g.dead) drawDogFrame(g, 12 + Math.min(3, Math.floor((.4 - g.bite) * 10)), fade);
  else if (g.mv) drawMan('k9', 's', g.x, g.y, g.fl, 'walk', g.ph, 0, 1, fade < 1 ? fade : undefined, g.flash);
  else drawMan('k9', 's', g.x, g.y, g.fl, 'fire', 0, 0, 1, fade < 1 ? fade : undefined, g.flash);
  if (!g.dead && g.hp < g.max) hpBar(g.x, g.y - 16, 10, g.hp / g.max, '#9fd3ff');
}
// The dog's row in anim.webp has an attack (crouch, leap, bite, recover) where other rows have the fall.
function drawDogFrame(g, col, alpha) {
  const im = IMG.anim; if (!im) return;
  const k = ANK * US, row = UROW.k9;
  ctx.save(); ctx.translate(g.x, g.y); if (g.fl) ctx.scale(-1, 1); ctx.globalAlpha = alpha;
  ctx.drawImage(im, col * AN.w, row * AN.h, AN.w, AN.h, -AN.ax * k, -AN.ay * k, AN.w * k, AN.h * k); ctx.restore();
}

// Above the ground: shots, rockets, interceptors, the Apache and strikes on their way in.
function drawAirLayer(now) {
  for (const s of G.shots) {
    switch (s.k) {
      case 'shell': case 'grenade': {
        const k = clamp(s.t / s.d, 0, 1), x = lerp(s.sx != null ? s.sx : s.x, s.tx, k), y0 = lerp(s.sy != null ? s.sy : s.y, s.ty, k);
        const hgt = s.k === 'grenade' ? (1 - k) * 14 : Math.sin(k * Math.PI) * 46;
        ctx.fillStyle = 'rgba(0,0,0,.25)'; el(ctx, x, y0, 2.2, 1.2); ctx.fill();
        projDraw(3, x, y0 - hgt, s.k === 'grenade' ? Math.PI / 2 : Math.atan2(s.ty - (s.sy || s.y), s.tx - (s.sx || s.x)) + (k - .5) * 1.6, s.k === 'grenade' ? 4 : 6);
        break;
      }
      case 'tshell': projDraw(4, s.x, s.y, s.a, 7); break;
      case 'spike': projDraw(1, s.x, s.y, s.a, 9); fx2Draw('F', Math.floor(now * 30), s.x - Math.cos(s.a) * 4, s.y - Math.sin(s.a) * 4, 7, s.a - Math.PI / 2, .9); break;
      case 'rpg': projDraw(2, s.x, s.y, s.a, 8); fx2Draw('F', Math.floor(now * 30), s.x - Math.cos(s.a) * 4, s.y - Math.sin(s.a) * 4, 6, s.a - Math.PI / 2, .9); break;
      case 'kornet': projDraw(0, s.x, s.y, s.a, 10); fx2Draw('F', Math.floor(now * 30), s.x - Math.cos(s.a) * 5, s.y - Math.sin(s.a) * 5, 8, s.a - Math.PI / 2, .9); break;
      case 'icpt': { const a = Math.atan2(s.ty - s.sy, s.tx - s.sx) - Math.cos(clamp(s.t / s.d, 0, 1) * Math.PI) * .9; projDraw(5, s.x, s.y, a, 8); break; }
    }
  }
  for (const r of G.rockets) {
    if (r.t < 0) continue;
    const p = rocketPos(r), q = rocketPos(r, r.t + .03), a = Math.atan2(q.y - p.y, q.x - p.x);
    ctx.fillStyle = 'rgba(0,0,0,' + (.1 + .25 * p.k) + ')'; el(ctx, lerp(r.sx, r.tx, p.k), lerp(r.sy, r.ty, p.k), 2.5, 1.3); ctx.fill();
    projDraw(6, p.x, p.y, a, 10);
    fx2Draw('F', Math.floor(now * 30), p.x - Math.cos(a) * 5, p.y - Math.sin(a) * 5, 8, a - Math.PI / 2, .95);
    if (p.k > .6) { ctx.strokeStyle = 'rgba(224,96,79,' + (p.k - .6) * 2 + ')'; ctx.lineWidth = 1; el(ctx, r.tx, r.ty, 22 * (1.4 - p.k * .4), 22 * SQ * (1.4 - p.k * .4)); ctx.stroke(); }
  }
  for (const k of G.strikes) {
    const p = k.t / k.d;
    ctx.save(); ctx.strokeStyle = 'rgba(255,214,120,' + (.5 + .4 * Math.sin(now * 16)) + ')'; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
    el(ctx, k.x, k.y, k.r, k.r); ctx.stroke(); ctx.restore();
    if (k.id === 'air' || k.id === 'uav') { const id = k.id === 'air' ? 'jet' : 'uav', x = lerp(-40, W + 40, p); drawAir(id, x, k.y - 10 + (x - k.x) * .15, 60, mang(.15), id === 'jet' ? .9 : .8, .95); }
    if (k.id === 'arty' || k.id === 'uav') { const fall = clamp((p - .55) / .45, 0, 1); if (fall > 0) projDraw(k.id === 'arty' ? 4 : 1, k.x, k.y - (1 - fall) * 90, Math.PI / 2, 8); }
  }
  for (const h of G.helis) {
    drawAir('apa', h.x, h.y, 26, mang(h.a), 1);
    ctx.save(); ctx.globalAlpha = .22; ctx.fillStyle = '#d8dccc'; el(ctx, h.x, h.y - 26 - 2, 17, 17 * SQ); ctx.fill(); ctx.globalAlpha = .5; ctx.strokeStyle = '#1b1d18'; ctx.lineWidth = .8;
    const r = now * 40; ctx.beginPath(); ctx.moveTo(h.x + Math.cos(r) * 17, h.y - 28 + Math.sin(r) * 17 * SQ); ctx.lineTo(h.x - Math.cos(r) * 17, h.y - 28 - Math.sin(r) * 17 * SQ); ctx.stroke(); ctx.restore();
    if (h.ft > 0) fx2Draw('M', Math.floor(now * 30), h.x, h.y - 24, 8);
  }
}

// On top of everything: edge warnings, the card being placed, the special being aimed.
function drawOver(now) {
  for (const w of G.warn) {
    const on = Math.floor(now * 6) % 2 === 0; if (!on) continue;
    if (w.fun) { funMark(w); continue; }   /* HB S31: the heavy vehicle's arrow on its street, not the edge triangle (SPEC-FUN 8.2, X64) */
    ctx.fillStyle = '#e0604f'; ctx.beginPath(); ctx.moveTo(w.x - 6, 2); ctx.lineTo(w.x + 6, 2); ctx.lineTo(w.x, 11); ctx.closePath(); ctx.fill();
  }
  const P = G.place;
  if (P && P.card && P.over) {
    const c = CARDS[P.card];
    if (c.action) { // dogs: tint your side, grey the house zones
      ctx.fillStyle = 'rgba(91,155,240,.10)'; ctx.fillRect(0, FENCE.y + 10, W, H - FENCE.y - 10);
      ctx.fillStyle = 'rgba(40,40,40,.45)'; for (const h of G.map.homes) ctx.fillRect(h[0], h[1], h[2], h[3]);
      const ok = canDropDogs(P.x, P.y);
      ctx.strokeStyle = ok ? '#8fc46a' : '#a3ab98'; ctx.lineWidth = 1.6; el(ctx, P.x, P.y, 10, 10 * SQ); ctx.stroke();
    } else if (P.spot) {
      const s = P.spot; ring(s.x, s.y, c.rng || 0, c.dome ? '#9fd3ff' : '#8fc46a', .1, 1.2);
      ctx.save(); ctx.globalAlpha = .7;
      if (c.tank) drawVeh('mrk', s.x, s.y, -Math.PI / 2, -Math.PI / 2, false, 0);
      else if (c.dome) drawSite('dome', s.x, s.y + 5, 30);
      else drawMan(c.spr, 'b', s.x, s.y, 0, 'stand', 0, 0, 1);
      ctx.restore();
    }
  }
  const A = G.aim;
  if (A && A.over) {
    const sp = SPECIALS[G.specials[A.slot].id], ok = aimOk(sp.id, A.x, A.y);
    ctx.fillStyle = 'rgba(40,40,40,.4)'; for (const h of G.map.homes) ctx.fillRect(h[0], h[1], h[2], h[3]);
    ctx.fillStyle = ok ? 'rgba(143,196,106,.2)' : 'rgba(163,171,152,.16)'; el(ctx, A.x, A.y, sp.r, sp.r); ctx.fill();
    ctx.strokeStyle = ok ? '#b8e79a' : '#a3ab98'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(A.x - 5, A.y); ctx.lineTo(A.x + 5, A.y); ctx.moveTo(A.x, A.y - 5); ctx.lineTo(A.x, A.y + 5); ctx.stroke();
  }
}
/* === 40-hud.js === */
// The battle screen around the map: the status strip, the hint line, specials and Start/Next, the supply bar, and the tray
// (your cards, or the inspect bar while something is selected). Built once per battle, then only changed parts are touched.
const HUD = {};
function buildHud() {
  $('top').innerHTML =
    '<button class="ib" id="bpause" aria-label="Pause"><svg viewBox="0 0 20 20"><rect x="4" y="3" width="4.4" height="14" rx="1"/><rect x="11.6" y="3" width="4.4" height="14" rx="1"/></svg></button>' +
    '<div class="mid">' + hudMeterHtml() + '<div class="pts"><em id="pts">20</em><small>' + hebW('points', null, 'points') + '</small></div><div class="wave" id="wv"></div></div>' +   /* HB S27 L11: the commander portrait inside the HQ meter ring (hudMeterHtml, 61-hq.js; SPEC-FUN 3.3) */
    '<button class="ib" id="bspeed" aria-label="Game speed">1\u00d7</button>';
  const T = G.tray, sp = G.specials;
  $('tray').innerHTML =
    '<div id="info" aria-live="polite"></div>' +
    '<div id="cmdrow">' + [0, 1].map(i => sp[i] ? spBtn(i) : '<div class="sp none" aria-hidden="true"></div>').join('') +
    '<button class="go" id="go"></button></div>' +
    '<div id="supply"><span class="n" id="supn">0</span><div class="pips"><b id="supb"></b></div></div>' +
    '<div id="hand" style="grid-template-columns:repeat(' + Math.max(4, T.length) + ',1fr)">' + T.map(cardBtn).join('') + '</div>' +
    '<div id="insp" hidden></div><div id="radio" hidden></div>';   /* HB H5: the radio panel (60-radio.js, SPEC 3.1) */
  HUD.cards = T.map(id => $('c_' + id));
  HUD.sp = sp.map((s, i) => $('sp' + i));
  HUD.last = {};
  $('bpause').onclick = () => { audioInit(); openPause(); };
  $('bspeed').onclick = () => { if (G && G.hold) return; audioInit(); G.speed = G.speed === 2 ? 1 : 2; SAVE.fast = G.speed === 2; storeSave(); sfx('ui'); };   /* HB H5: nothing while a call holds the battle */
  $('go').onclick = () => { if (G && G.hold) return; audioInit(); if (!G.inWave && !G.result) { startWave(G.wave > 0 || G.countdown != null); G.nextDef = null; } };   /* HB H5 */
  HUD.cards.forEach((el, i) => bindCard(el, T[i]));
  HUD.sp.forEach((el, i) => bindSpecial(el, i));
  hint('');
}
function cardBtn(id) {
  const c = CARDS[id];
  return '<button class="card" id="c_' + id + '" data-id="' + id + '" aria-label="' + esc(c.name) + ', costs ' + c.cost + '">' +
    '<span class="art"><span class="ai" style="' + artStyle(id) + '"></span></span><span class="cost">' + c.cost + '</span>' +
    '<span class="nm">' + hebName(c, c.hs) + '</span></button>';   /* HB L11 */
}
function spBtn(i) {
  const s = SPECIALS[G.specials[i].id];
  return '<button class="sp" id="sp' + i + '" aria-label="' + esc(s.name) + '"><i></i><span class="sa"><span class="ai" style="' + artStyle(s.art) + '"></span></span><span class="sn">' + hebName(s) + '</span></button>';   /* HB L11 */
}
// The hint line under the map: one line, the latest message wins, and it fades after a while unless pinned. Its text is ready HTML (hebHint).   /* HB L11 */
function hint(text, secs) { HUD.hint = text || ''; HUD.hintT = text ? (secs || 3) : 0; }
function setText(el, key, v) { if (HUD.last[key] !== v) { HUD.last[key] = v; el.textContent = v; } }
function setHtml(el, key, v, html) { if (HUD.last[key] !== v) { HUD.last[key] = v; el.innerHTML = html ? html() : v; } }   /* HB L11: v alone when it is the HTML itself; html() makes it only when v changed */
function setClass(el, key, v) { if (HUD.last[key] !== v) { HUD.last[key] = v; const hl = el.classList.contains('tuthl'); el.className = v; if (hl) el.classList.add('tuthl'); } }   // keeps the tutorial's highlight
function hudBattle() {
  if (!G || !HUD.cards) return;
  hudMeter(); hudCombo();   /* HB S27: the meter ring and the combo chip; each writes only what changed (SPEC-FUN 3.3, 4) */
  // status strip
  setText($('pts'), 'pts', String(G.pts));
  setClass($('pts'), 'ptsc', G.pts <= 6 ? 'low' : G.pts <= 12 ? 'mid' : '');
  if (HUD.last.shake !== (G.ptsShake > 0)) { HUD.last.shake = G.ptsShake > 0; $('top').classList.toggle('shake', G.ptsShake > 0); }
  const wn = G.endless ? String(Math.max(1, G.wave + (G.inWave ? 1 : 0))) : Math.min(G.nWaves, G.wave + (G.inWave || G.wave === 0 ? 1 : 1)) + '/' + G.nWaves;   /* HB L11 */
  setHtml($('wv'), 'wv', wn, () => hebJ('wave', hebH('wave') + ' <bdi>' + wn + '</bdi>', 'Wave ' + wn));   /* HB L11 */
  setText($('bspeed'), 'spd', G.speed === 2 ? '2\u00d7' : '1\u00d7');
  setClass($('bspeed'), 'spdc', G.speed === 2 ? 'ib on' : 'ib');
  // banner
  const b = G.banners[0], bt = b ? b.text : '';
  if (HUD.last.ban !== bt) { HUD.last.ban = bt; const e = $('banner'); e.hidden = !b; if (b) { e.innerHTML = b.text; e.className = b.kind; } }   /* HB L11: ready HTML */
  // hint line: its timer counts real seconds, and a long gap (a hidden tab) counts as one frame
  const now = performance.now(), dt = Math.min(.1, (now - (HUD.now || now)) / 1000); HUD.now = now;
  if (HUD.hintT > 0) { HUD.hintT -= dt; if (HUD.hintT <= 0) HUD.hint = ''; }
  hebInfo($('info'), HUD.hint || defaultHint());   /* HB L11 */
  // supply
  setText($('supn'), 'sup', String(Math.floor(G.sup)));
  const sw = Math.round(G.sup / SUP_MAX * 1000) / 10 + '%';
  if (HUD.last.supw !== sw) { HUD.last.supw = sw; $('supb').style.width = sw; }
  if (HUD.last.supfull !== (G.sup >= SUP_MAX)) { HUD.last.supfull = G.sup >= SUP_MAX; $('supply').classList.toggle('full', G.sup >= SUP_MAX); }
  // cards
  for (let i = 0; i < HUD.cards.length; i++) {
    const el = HUD.cards[i], id = G.tray[i], c = CARDS[id], poor = G.sup < c.cost - 1e-6, f = Math.min(1, G.sup / c.cost).toFixed(2);
    const sel = G.place && G.place.card === id;
    setClass(el, 'cc' + i, 'card' + (poor ? ' poor' : '') + (sel ? ' sel' : ''));
    if (HUD.last['cf' + i] !== f) { HUD.last['cf' + i] = f; el.style.setProperty('--f', f); }
  }
  // specials
  for (let i = 0; i < HUD.sp.length; i++) {
    const s = G.specials[i], el = HUD.sp[i], armed = G.aim && G.aim.slot === i;
    setClass(el, 'spc' + i, 'sp' + (s.ready ? ' ready' : '') + (armed ? ' armed' : ''));
    const k = s.ready ? 0 : G.wave === 0 && !G.inWave ? 1 : s.cd / s.max, kk = k.toFixed(3);
    if (HUD.last['spk' + i] !== kk) { HUD.last['spk' + i] = kk; el.firstChild.style.transform = 'scaleX(' + kk + ')'; }
  }
  // Start / Next
  const go = $('go');
  let gt, ge, gn = null, gc = 'go', dis = false;   /* HB L11: the Hebrew term, its English, its number */
  if (G.result) { const w = G.result === 'win'; gt = w ? 'held' : 'lost'; ge = w ? 'We held out' : 'We lost'; dis = true; }   /* HB L11 */
  else if (G.inWave) { const left = G.queue.reduce((a, e) => a + (e.kind === 'foe' ? e.n : e.kind === 'air' ? 1 : 0), 0) + G.foes.filter(f => !f.dead).length; gt = hebK('left', left); ge = left + ' left'; gn = left; gc = 'go busy'; dis = true; }   /* HB L11 */
  else if (G.wave === 0 && G.countdown == null) { gt = 'start'; ge = 'Start'; }   /* HB L11 */
  else { gn = Math.ceil(G.countdown || 0); gt = 'nextwave'; ge = 'Next wave in ' + gn; }   /* HB L11 */
  setHtml(go, 'go', gt + ge, () => hebHG(gt, ge, gn)); setClass(go, 'goc', gc);   /* HB L11 */
  if (HUD.last.godis !== dis) { HUD.last.godis = dis; go.disabled = dis; }
  // inspect bar
  hudInspect();
}
function defaultHint() {
  if (G.result) return '';
  if (G.sel) { const c = hebCaption(); if (c) return c; }   /* HB L11: the inspect bar is Hebrew only; this line is its English (HD8) */
  if (G.place && G.place.card) { const c = CARDS[G.place.card]; return c.action ? hebHint('dogsdrop', 'Drop the dogs behind the fence.') : G.sup < c.cost ? hebHint('nosupply', 'Not enough supply') : hebNameLine(c); }   /* HB L11 */
  if (G.aim) return hebAim(G.specials[G.aim.slot]);   /* HB L11 L23 */
  if (G.sup >= SUP_MAX) return hebHint('supfull', 'Supply full');   /* HB L11 */
  return '';
}

// ---------- the inspect bar ----------
function hudInspect() {
  const s = G.sel, box = $('insp'), hand = $('hand');
  const key = s ? inspKey(s) : '';
  if (HUD.last.insp === key) { if (s) updInsp(s); return; }
  HUD.last.insp = key;
  // the bar keeps the cards' height when its buttons fit, so selecting something does not resize the map
  if (s && !hand.hidden) box.style.minHeight = hand.offsetHeight + 'px';
  box.hidden = !s; hand.hidden = !!s;
  if (!s) { box.innerHTML = ''; return; }
  let name = '', stars = '', btns = '';
  if (s.k === 'unit') {
    const uc = upgradeCost(s), nx = uc != null ? s.def.up[s.lvl] : null;
    name = hebName(s.def); stars = s.def.up ? '<span class="stars">' + '\u2605'.repeat(s.lvl) + '<s>' + '\u2605'.repeat(s.def.up.length - s.lvl) + '</s></span>' : '';   /* HB L11 */
    btns = (nx ? btn('up', '\u25b2 ' + hebName(nx), '<span class="hf">' + hebW(nx.hf, null, HEB_E[nx.hf]) + ' \u00b7 </span>' + uc, 'up') : btn('max', hebW('maxlvl', null, 'Max level'), '', 'off', true)) +   /* HB L11 */
      btn('rep', hebW('repair', null, 'Repair'), JOB_COST + '', 'rep') + btn('sell', hebW('sell', null, 'Sell'), '+' + sellValue(s), 'sell');   /* HB L11 */
  } else if (s.k === 'gate') {
    const uc = gateUpCost(s);
    name = hebW('gate' + s.id.toLowerCase(), null, HEB_GATEN[s.id]); stars = '<span class="stars">' + '\u2605'.repeat(s.lvl) + '<s>' + '\u2605'.repeat(2 - s.lvl) + '</s></span>';   /* HB L11 */
    const hp = s.lvl ? '1000' : '700';   /* HB L11 */
    btns = (uc != null ? btn('up', '\u25b2 ' + hebW(s.lvl ? 'steelg' : 'concrete', null, s.lvl ? 'Steel gate' : 'Concrete'), hebJ('health', hebH('health') + ' <bdi>' + hp + '</bdi>', hp + ' health') + ' \u00b7 ' + uc, 'up') : btn('max', hebW('maxlvl', null, 'Max level'), '', 'off', true)) +   /* HB L11 */
      btn('rep', hebW('repair', null, 'Repair'), JOB_COST + '', 'rep');   /* HB L11 */
  } else if (s.k === 'site') {
    name = hebW('tunnel', null, 'Tunnel'); btns = btn('col', hebW('collapse', null, 'Collapse'), JOB_COST + '', 'rep');   /* HB L11 */
  } else if (s.k === 'base') {
    name = hebW('outpost', null, 'Outpost'); btns = '<p class="note">' + hebW('minus', null, 'Each enemy that reaches it costs points.') + '</p>';   /* HB L11 */
  }
  box.innerHTML = '<div class="who"><b>' + name + '</b><div class="row">' + stars + '<small class="hpt"></small></div><div class="hb"><b></b></div></div><div class="acts">' + btns +   /* HB L11 */
    '<button class="x" id="ix" aria-label="Close">\u2715</button></div>';
  $('ix').onclick = () => { G.sel = null; sfx('ui'); };
  const on = (id, f) => { const e = $('i_' + id); if (e) e.onclick = () => { audioInit(); f(); }; };
  on('up', () => { if (s.k === 'unit') upgradeUnit(s); else reinforceGate(s); HUD.last.insp = null; });
  on('rep', () => { startJob(s.k === 'gate' ? 'gate' : 'pos', s); HUD.last.insp = null; });
  on('sell', () => { sellUnit(s); G.sel = null; });
  on('col', () => { startJob('shaft', s); HUD.last.insp = null; });
  updInsp(s);
}
function btn(id, a, b, cls, dis) { return '<button class="ia ' + cls + '" id="i_' + id + '"' + (dis ? ' disabled' : '') + '><b>' + a + '</b>' + (b ? '<small>' + b + '</small>' : '') + '</button>'; }   /* HB L11: a and b are ready HTML */
function inspKey(s) { return s.k + ':' + (s.uid || s.id || '') + ':' + (s.lvl || 0) + ':' + (s.open ? 1 : 0) + ':' + (s.active ? 1 : 0); }
function updInsp(s) {
  const box = $('insp');
  let k = 1, txt = '';
  if (s.k === 'unit') { k = s.hp / s.st.hp; txt = Math.ceil(s.hp) + ' / ' + s.st.hp; }
  else if (s.k === 'gate') { k = s.open ? 0 : s.hp / s.max; txt = s.open ? hebW('fell', null, 'Down') : Math.ceil(s.hp) + ' / ' + s.max; }   /* HB L11 */
  else if (s.k === 'site') { k = s.open ? s.hp / s.max : 1; txt = s.open ? Math.ceil(s.hp) + ' / ' + s.max : hebW('digging', null, 'Digging'); }   /* HB L11 */
  else if (s.k === 'base') { k = G.pts / PTS; txt = hebJ('points', '<bdi>' + G.pts + '/' + PTS + '</bdi> ' + hebH('points'), G.pts + ' / ' + PTS + ' points'); }   /* HB L11 */
  const hb = box.querySelector('.hb b'); if (hb) { const w = Math.round(k * 100) + '%'; if (hb.style.width !== w) hb.style.width = w; hb.className = k > .5 ? '' : k > .25 ? 'mid' : 'low'; }
  const ht = box.querySelector('.hpt'); if (ht && ht.sfT !== txt) { ht.sfT = txt; ht.innerHTML = txt; }   /* HB L11 */
  const tm = freeTeam(), busy = !tm;
  const rep = $('i_rep') || $('i_col');
  if (rep) {
    const need = s.k === 'unit' ? s.hp < s.st.hp - .5 : s.k === 'gate' ? s.open || s.hp < s.max - .5 : s.active;
    const on = jobOn(s), dis = !need || busy || on || G.sup < JOB_COST - 1e-6;
    const lab = on ? ['onway', 'On the way'] : busy && need ? ['busy', 'Busy'] : s.k === 'site' ? ['collapse', 'Collapse'] : ['repair', 'Repair'];   /* HB L11 */
    const bl = rep.querySelector('b'); if (bl.sfT !== lab[0]) { bl.sfT = lab[0]; bl.innerHTML = hebW(lab[0], null, lab[1]); }   /* HB L11 */
    if (rep.disabled !== dis) rep.disabled = dis;
    rep.hidden = s.k !== 'site' && !need && !on;
  }
  const up = $('i_up');
  if (up) { const c = s.k === 'unit' ? upgradeCost(s) : gateUpCost(s), dis = c == null || G.sup < c - 1e-6 || (s.k === 'gate' && s.open); if (up.disabled !== dis) up.disabled = dis; }
}
/* === 41-input.js === */
// Touch and mouse: drag a card onto a spot (or tap the card, then the spot), tap things on the map, aim specials.
const IN = {drag: null, sp: null, f: null};
// css px: a dragged card aims a little above the finger, a dragged special's circle well above it (a tap or a mouse aims right at the pointer)
const LIFT = 26, AIM_LIFT = 48;
function worldAt(cx, cy) {
  const r = cv.getBoundingClientRect(), k = W / r.width;
  return {x: (cx - r.left) * k, y: (cy - r.top) * k, k, inside: cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom};
}
function nearSpot(x, y, rad) {
  let best = null, bd = rad * rad;
  for (const s of G.spots) { if (s.u) continue; const dd = d2(x, y, s.x, s.y); if (dd < bd) { bd = dd; best = s; } }
  return best;
}
function slowWhileAiming(on) { if (G) G.slow = on && G.inWave ? .5 : 1; }

// ---------- cards ----------
function bindCard(el, id) {
  el.addEventListener('pointerdown', e => {
    audioInit();
    if (!G || G.result || G.paused || G.hold) return;   /* HB H6 */
    e.preventDefault();
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
    IN.drag = {id, x0: e.clientX, y0: e.clientY, moved: false, pid: e.pointerId, wasSel: !!(G.place && G.place.card === id && G.place.sticky)};
  });
  el.addEventListener('pointermove', e => {
    const d = IN.drag; if (!d || d.pid !== e.pointerId || !G) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 9) { d.moved = true; G.place = {card: id, drag: true}; G.sel = null; G.aim = null; slowWhileAiming(true); }
    if (d.moved) moveCardDrag(e.clientX, e.clientY);
  });
  el.addEventListener('pointerup', e => {
    const d = IN.drag; if (!d || d.pid !== e.pointerId || !G) return;
    IN.drag = null;
    if (d.moved) { dropCard(); hideGhost(); slowWhileAiming(false); return; }
    if (d.wasSel) G.place = null;
    else { G.place = {card: id, sticky: true}; G.sel = null; G.aim = null; if (G.sup < CARDS[id].cost) hint(hebHint('nosupply', 'Not enough supply'), 2); }   /* HB L12 */
    sfx('ui');
  });
  el.addEventListener('pointercancel', () => { IN.drag = null; hideGhost(); if (G && G.place && G.place.drag) G.place = null; slowWhileAiming(false); });
}
function moveCardDrag(cx, cy) {
  const P = G.place; if (!P) return;
  const p = worldAt(cx, cy - LIFT), c = CARDS[P.card];
  P.over = p.inside; P.x = p.x; P.y = p.y;
  P.spot = !c.action && p.inside ? nearSpot(p.x, p.y, Math.max(30, 30 * p.k)) : null;
  if (p.inside) hideGhost(); else showGhost(P.card, cx, cy);
}
function dropCard() {
  const P = G.place; G.place = null;
  if (!P || !P.over) return;
  const c = CARDS[P.card];
  if (c.action) { if (canDropDogs(P.x, P.y)) playK9(P.x, P.y); else hint(hebHint('dogsdrop', 'Drop the dogs behind the fence.'), 2); }   /* HB L12 */
  else if (P.spot) placeOn(P.card, P.spot);
  else hint(hebHint('green', 'Drop it on a green spot.'), 2);   /* HB L12 */
}
function placeOn(id, spot) {
  if (spot.u) return false;
  if (!pay(CARDS[id].cost)) { sfx('deny'); hint(hebHint('nosupply', 'Not enough supply'), 2); return false; }   /* HB L12 */
  buildUnit(id, spot);
  return true;
}
function playK9(x, y) {
  if (!pay(CARDS.k9.cost)) { sfx('deny'); hint(hebHint('nosupply', 'Not enough supply'), 2); return false; }   /* HB L12 */
  dropDogs(x, y); return true;
}
// The card art that follows the finger while it is off the map.
function showGhost(id, cx, cy) {
  let g = $('ghost');
  if (!g) { g = document.createElement('div'); g.id = 'ghost'; g.innerHTML = '<span class="ai"></span>'; $('app').appendChild(g); }   /* HB S8: inside the shadow root */
  if (g.dataset.id !== id) { g.dataset.id = id; g.firstChild.setAttribute('style', artStyle(id)); }
  g.hidden = false; g.style.left = cx + 'px'; g.style.top = cy + 'px';
}
function hideGhost() { const g = $('ghost'); if (g) g.hidden = true; }

// ---------- specials ----------
function bindSpecial(el, i) {
  el.addEventListener('pointerdown', e => {
    audioInit();
    if (!G || G.result || G.paused || G.hold) return;   /* HB H6 */
    const s = G.specials[i];
    if (!s.ready) { sfx('deny'); hint(hebNotYet(SPECIALS[s.id], G.wave === 0 && !G.inWave ? ' is ready after the first wave starts.' : ' is recharging.'), 2); return; }   /* HB L12 */
    e.preventDefault();
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
    IN.sp = {i, x0: e.clientX, y0: e.clientY, moved: false, pid: e.pointerId, was: !!(G.aim && G.aim.slot === i)};
    if (!IN.sp.was) { G.aim = {slot: i, over: false, x: 0, y: 0}; G.place = null; G.sel = null; sfx('ui'); }
  });
  el.addEventListener('pointermove', e => {
    const d = IN.sp; if (!d || d.pid !== e.pointerId || !G || !G.aim) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 9) { d.moved = true; slowWhileAiming(true); }
    if (d.moved) aimMove(e.clientX, e.clientY, e.pointerType === 'mouse' ? 0 : AIM_LIFT);
  });
  el.addEventListener('pointerup', e => {
    const d = IN.sp; if (!d || d.pid !== e.pointerId || !G) return;
    IN.sp = null;
    if (d.moved) { if (G.aim && G.aim.over) fireAim(); else slowWhileAiming(false); }
    else if (d.was) { G.aim = null; sfx('ui'); }
  });
  el.addEventListener('pointercancel', () => { IN.sp = null; slowWhileAiming(false); });
}
function aimMove(cx, cy, lift) {
  const p = worldAt(cx, cy - lift), st = G.map.stripTop;
  G.aim.over = p.inside; G.aim.x = p.x; G.aim.y = p.y < st && p.y > st - 12 ? st : p.y;   // enemies on the strip stand right at its edge
}
// why: the hint when the shot is refused, instead of the reason found here
function fireAim(why) {
  const A = G.aim; slowWhileAiming(false);
  if (!A) return;
  if (useSpecial(A.slot, A.x, A.y)) { G.aim = null; return; }
  A.over = false; sfx('deny');
  hint(why || (touchesHome(A.x, A.y, SPECIALS[G.specials[A.slot].id].r) ? hebHint('nothouses', 'Not near houses.') : A.y < G.map.stripTop ? hebHint('open', 'Only on open ground: the strip or your side.') : hebHint('target', 'Aim it at enemies in the open.')), 2.2);   /* HB L12 */
}

// ---------- the battlefield ----------
function fieldDown(p, e) {
  audioInit();
  if (G.hold) return;   /* HB H6 */
  IN.f = {cx: e.clientX, cy: e.clientY, moved: false, lift: 0, mouse: e.pointerType === 'mouse'};
  if (G.aim && !G.result) { slowWhileAiming(true); aimMove(e.clientX, e.clientY, 0); }
}
function fieldMove(p, e) {
  const f = IN.f;
  if (f) {
    const d = Math.hypot(e.clientX - f.cx, e.clientY - f.cy);
    if (d > 9) f.moved = true;
    // a dragging finger raises the circle over the first 30 px, so it never jumps; it does not come back down
    if (f.moved && !f.mouse) f.lift = Math.max(f.lift, AIM_LIFT * clamp((d - 9) / 30, 0, 1));
  }
  if (G.aim && (f || e.pointerType === 'mouse')) aimMove(e.clientX, e.clientY, f ? f.lift : 0);   // a mouse moves the circle on hover too
}
function fieldCancel() { IN.f = null; slowWhileAiming(false); }
function fieldUp(p, e) {
  const f = IN.f; IN.f = null; if (!f || G.result || G.paused || G.hold) return;   /* HB H6 */
  const k = worldAt(e.clientX, e.clientY).k;
  if (G.aim) { // a tap fires where it lands, a drag where the raised circle is; lifting with the circle off the map keeps it armed
    aimMove(e.clientX, e.clientY, f.moved ? f.lift : 0);
    if (!G.aim.over) { slowWhileAiming(false); return; }
    // a tap on enemies at the top of the strip lands on their bodies, just north of it: aim at its edge
    if (!f.moved && G.aim.y < G.map.stripTop && G.aim.y > G.map.stripTop - 12) G.aim.y = G.map.stripTop;
    // a tap on one of your own things that cannot fire says how to get out of aiming
    const t = !f.moved && thingAt(p, k), sp = SPECIALS[G.specials[G.aim.slot].id];
    fireAim(t && t.k !== 'foe' ? hebCancel(sp) : '');   /* HB L12 */
    return;
  }
  if (G.place && G.place.sticky) { // a card was picked from the tray: this tap places it
    const id = G.place.card, c = CARDS[id];
    if (c.action) { if (canDropDogs(p.x, p.y)) { if (playK9(p.x, p.y)) G.place = null; } else hint(hebHint('dogsdrop', 'Drop the dogs behind the fence.'), 2); return; }   /* HB L12 */
    const s = nearSpot(p.x, p.y, Math.max(26, 26 * k));
    if (s) { if (placeOn(id, s)) G.place = null; return; }
    G.place = null;
  }
  pickAt(p, k);
}
// What is under the finger: the nearest of your positions, the gates, the shafts and the outpost, or an enemy if it is much nearer.
// k is world units per css px, so every zone is at least 44 css px across. Distances run to each thing's middle (for a gate, a line
// along the middle of its fence), so where two zones overlap the tap goes to the nearer thing.
function thingAt(p, k) {
  let best = null, bd = 1e9;
  const take = (o, d, lim) => { if (d < lim && d < bd) { bd = d; best = o; } };
  const gx = Math.max(30, 24 * k), gy = Math.max(22, 22 * k);
  for (const u of G.units) take(u, dist(p.x, p.y, u.x, u.y - 8), Math.max(26, 22 * k));
  for (const g of G.gates) if (Math.abs(p.x - g.x) < gx && Math.abs(p.y - (FENCE.y - 4)) < gy) take(g, Math.hypot(Math.max(0, Math.abs(p.x - g.x) - 12), Math.max(0, Math.abs(p.y - (FENCE.y - 4)) - 10)), 1e9);   // 0 anywhere on the gate's band
  for (const s of G.sites) if (s.active) take(s, dist(p.x, p.y, s.x, s.y), Math.max(24, 22 * k));
  take(G.base, dist(p.x, p.y, G.base.x, G.base.y - 14), Math.max(30, 22 * k));
  let foe = null, fd = Math.max(16, 22 * k);
  for (const f of G.foes) { if (f.dead) continue; const d = dist(p.x, p.y, f.x, f.y - (f.air ? f.alt : 10)); if (d < fd) { fd = d; foe = f; } }
  return foe && (!best || fd < bd * .6) ? foe : best;
}
// A tap selects a thing (or closes the inspect bar); an enemy is named in the hint line.
function pickAt(p, k) {
  const t = thingAt(p, k);
  if (t && t.k === 'foe') { hint(hebNameLine(t.d), 3.2); G.sel = null; return; }   /* HB L12 */
  if (t) { G.sel = t === G.sel ? null : t; sfx('ui'); if (t.k === 'gate') ev('tapgate', t.id); if (t.k === 'unit') ev('tapunit', t.id); return; }
  G.sel = null;
}
// a mouse that leaves the map takes the circle with it
ON(() => $('cv'), 'pointerleave', e => { if (G && G.aim && !IN.f && e.pointerType === 'mouse') G.aim.over = false; });   /* HB S5 */
const BKEYS = new Set(['Escape', ' ', 'Enter', '1', '2', '3', '4']);   /* HB S6: SPEC 7.8 */
ON(() => window, 'keydown', e => {   /* HB S6 */
  if (!ROOT) return;   /* HB S6 */
  const t = e.composedPath ? e.composedPath()[0] : e.target;   /* HB S6 */
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;   /* HB S6 */
  if (e.ctrlKey || e.metaKey || e.altKey) return;   /* HB S6 */
  if (BKEYS.has(e.key)) e.stopPropagation();   /* HB S6: the app's document listeners never see these while mounted */
  if (e.key === 'Escape' && $('gwclose')) { e.preventDefault(); $('gwclose').click(); return; }   /* HB L23: the list of words */
  if (!G || $('battle').hidden) return;   /* HB S6: Battle home, briefing: nothing (Escape does not close Battle) */
  let used = RAD && RAD.call ? radioKey(e) : false;   /* HB S6 H6: 1-3 answer, Enter/Space Got it */
  if (!used && e.key === 'Escape') { used = true;   /* HB S6 */
    if (G.paused) {}   /* HB S6: pause box open: nothing (keeps "Away? Battle paused.") */
    else if (G.aim || G.place || G.sel) { G.aim = null; G.place = null; G.sel = null; IN.f = null; hideGhost(); slowWhileAiming(false); }   /* HB S6 */
    else openPause(); }   /* HB S6 */
  else if (!used && e.key === ' ' && !G.inWave && !G.result && !G.paused && !G.hold) { used = true; $('go').click(); }   /* HB S6 */
  if (used) e.preventDefault();   /* HB S6 */
}, {capture: true});   /* HB S6 */
ON(() => document, 'visibilitychange', () => { if (document.hidden && G && !G.over && !$('battle').hidden && !G.paused) openPause(); });   /* HB S7 */
// HB H6: the radio's pointer clock (SPEC 2.1, 2.2 rule 11): any press, release or pressed move anywhere in the battle
ON(() => ROOT, 'pointerdown', () => { if (RAD) RAD.lastPtr = RAD.clock; }, {capture: true, passive: true});   /* HB H6 */
ON(() => ROOT, 'pointerup', () => { if (RAD) RAD.lastPtr = RAD.clock; }, {capture: true, passive: true});   /* HB H6 */
ON(() => ROOT, 'pointermove', e => { if (RAD && e.buttons) RAD.lastPtr = RAD.clock; }, {capture: true, passive: true});   /* HB H6 */
/* === 50-screens.js === */
// Screens around the battle: title, missions, briefing (tray and specials), pause and result.
const chapter = i => '<h2 class="ch"><span>' + hebHG(MAPS[i].h, MAPS[i].name, null, {i: 1}) + '</span></h2>';   /* HB L13: 3 missions on each map */
// What the briefing shows for each new threat: [card art, name, one line, the Hebrew name].   /* HB L13 */
const MEET = {
  rpg: ['rpg', 'RPG team', 'Stops to fire rockets at your positions.', 'rpg'], hmo: ['hmo', 'Mortar crew', 'Shells your positions from the strip.', 'mcrew'],   /* HB L13 */
  rockets: ['slv', 'Rocket salvos', 'Fall on your positions and the outpost.', 'salvos'], nkb: ['nkb', 'Nukhba squad', 'Blows a gate open with a charge.', 'nukhba'],   /* HB L13 */
  mtr: ['mtr', 'Raiders', 'Race along the strip for any gap.', 'raiders'], tec: ['tec', 'Pickup', 'Rams the gates and fires as it drives.', 'pickup'],   /* HB L13 */
  tunnel: ['tun', 'Tunnels', 'Open behind the fence and send fighters up.', 'tunnels'], qdc: ['qdc', 'Drone', 'Flies over the fence and drops grenades.', 'drone'],   /* HB L13 */
  shb: ['shb', 'Exploding drone', 'Dives at the outpost.', 'oneway'], krn: ['krn', 'Kornet team', 'Fires long-range missiles from the strip.', 'kornet'],   /* HB L13 */
  ditch: [null, 'The ditch', 'One crossing: everything that gets through comes that way.', 'ditch'], zou: ['shb', 'Exploding glider', 'Goes for your Iron Dome first.', 'glider'],   /* HB L13 */
  hvy: FUN_TXT.MEET_HVY.concat('hvy'),   /* HB S28 L13: the heavy vehicle's briefing block, drawn with the pickup's card art (SPEC-FUN 8.1) */
};
// What a won mission gives: [the Hebrew name, its English].   /* HB L13 */
const REWARD = {snp: ['sniper', 'Sniper Team'], dome: ['irondome', 'Iron Dome'], arty: ['arty', 'Artillery'], atgm: ['spike', 'Spike Missile Team'],   /* HB L13 */
  mort: ['mortar', '120mm Mortar'], k9: ['dogs', 'Oketz K9'], uav: ['uav', 'Armed drone (UAV)'], mrk: ['merkava', 'Merkava Mk 4'],   /* HB L13 */
  apa: ['heli', 'Helicopter (Apache)'], eng2: ['eng2', 'A second engineer team'], air: ['plane', 'Plane (air strike)'], end: ['holdline', 'Hold the Line on every map']};   /* HB L13 */
const hebNew = (k, en, line) => { const e = 'New: ' + en; return '<b>' + hebJ('new ' + k, hebH('new') + ': ' + hebH(k), e, line) + '</b>' + hebG('new ' + k, e + (line ? '. ' + line : '')); };   /* HB L13: "New: [its name]", then what it is */

function openTitle() {
  G = null; closeOv(); openCamp();   /* HB H7: the title screen is Battle home (SPEC 1.4) */
}
function starsHtml(n, of) { return '<span class="stars">' + '\u2605'.repeat(n) + '<s>' + '\u2605'.repeat((of || 3) - n) + '</s></span>'; }
function wavesTxt(n) { return n + ' wave' + (n === 1 ? '' : 's'); }
function openCamp() {
  hebVisit('home');   /* HB L13 */
  funGrown();   /* HB S28: with what another device won since Battle was opened: its news may have come behind a briefing, or while the pictures loaded (X78) */
  const total = MISSIONS.reduce((a, m, i) => a + (SAVE.stars[i] || 0), 0);
  let next = MISSIONS.findIndex((m, i) => missionOpen(i) && !(SAVE.stars[i] > 0));
  let h = '<div class="mh"><h1>' + hebHG('battle', 'Battle', null, {i: 1}) + '</h1><p class="sub">' + hebJ('stars', hebH('stars') + ' <bdi>' + total + '/36</bdi>', 'Stars ' + total + ' of 36') + hebG('stars', 'Stars ' + total + ' of 36', {i: 1}) + '</p></div>' +   /* HB H7 L13: Battle home (SPEC 1.4) */
    '<div class="hrow"><button class="ghost" id="hwords">' + hebHG('words', 'Battle words') + '</button><button class="ghost" id="heng">' + hebHelpTxt() + '</button></div>' +   /* HB L13: the list of battle words, and how much English there is */
    '<div class="scroll">' + funDailyHtml() + '<p class="sub small rline">\ud83d\udcfb ' + hebHG('rtests', 'The radio tests your Hebrew words. Right answers send +2 supply.') + '</p>' + funRankHtml();   /* HB H7 S28 L13: the daily block first in the list (SPEC-FUN 1.2); the radio and rank lines scroll with the list (Hebrew and English are 2 lines each) */
  MISSIONS.forEach((m, i) => {
    if (i % 3 === 0) h += chapter(i / 3);   /* HB L13 */
    const op = missionOpen(i), st = SAVE.stars[i] || 0;
    h += '<button class="mis' + (i === next ? ' next' : '') + (st ? ' done' : '') + '" data-i="' + i + '"' + (op ? '' : ' disabled') + '>' +
      '<b>' + hebJ(m.h, '<bdi>' + (i + 1) + '</bdi>. ' + hebH(m.h), hebEn(m)) + hebG(m.h, hebEn(m)) + '</b><i>' + (op ? (st ? starsHtml(st) + funPipHtml(i) : i === next ? hebHG('nexttag', 'Next') : '') : hebHG('locked', 'Locked')) + '</i>' +   /* HB S28 L13: the mission's radio medal after its stars */
      '<span>' + (op ? hebW(m.ho, null, m.eo) : hebHG('winfirst', 'After mission ' + i, i, {i: 1})) + '</span></button>';   /* HB L13: the order, or what opens it */
  });
  const open = [0, 1, 2, 3].some(endlessOpen);   /* HB H7: Hold the Line moves here from the title */
  h += '</div><div class="foot"><button class="ghost" id="cclose">' + hebHG('close', 'Close') + '</button>' +   /* HB H7 L13 */
    '<button class="ghost amber" id="tend"' + (open ? '' : ' disabled') + '>' + hebHG('holdline', 'Hold the Line') + (open ? '' : '<small>' + hebHG('winfirst', 'After mission 6', 6) + '</small>') + '</button></div>';   /* HB H7 L13 */
  $('camp').innerHTML = h; show('camp');
  $('camp').querySelectorAll('.mis').forEach(b => b.onclick = () => { sfx('ui'); openBrief(+b.dataset.i); });
  if ($('bdaily')) $('bdaily').onclick = () => { sfx('ui'); const c = funDaily(); if (c) openBrief(c.mi, null, {mod: c.mod, d: c.d}); };   /* HB S28: the daily block is not a .mis, so its handler is set after that loop (CR2) */
  $('cclose').onclick = () => { sfx('ui'); if (API) API.close(); };   /* HB H7: the only way out of Battle home */
  $('tend').onclick = () => { audioInit(); sfx('ui'); openEndless(); };   /* HB H7 */
  $('hwords').onclick = hebWords; $('heng').onclick = hebHelp;   /* HB L13 */
  const nx = $('camp').querySelector('.mis.next'), sc = $('camp').querySelector('.scroll');   /* HB H7: scroll the list only (scrollIntoView can scroll the app) */
  if (nx && sc) { const a = nx.getBoundingClientRect(), r = sc.getBoundingClientRect(); sc.scrollTop += a.top + a.height / 2 - r.top - r.height / 2; }   /* HB H7 */
}
function openEndless() {
  hebVisit('maps');   /* HB L13 */
  let h = '<div class="mh"><h1>' + hebHG('holdline', 'Hold the Line') + '</h1><p class="sub">' + hebHG('endless', 'Endless waves. How long can you hold?') + '</p></div><div class="scroll">';   /* HB L13 */
  MAPS.forEach((m, i) => {
    const op = endlessOpen(i), best = SAVE.best[m.id] || 0;
    h += '<button class="mis" data-i="' + i + '"' + (op ? '' : ' disabled') + '><b>' + hebHG(m.h, m.name) + '</b><i>' + (op ? (best ? hebBest(best) : hebHG('norec', 'No record yet')) : hebHG('locked', 'Locked')) + '</i>' +   /* HB L13 */
      '<span>' + (op ? hebHG('allcards', 'Every card you have won.', null, {i: 1}) : hebHG('winfirst', 'After mission ' + (i <= 1 ? 6 : i === 2 ? 9 : 12), i <= 1 ? 6 : i === 2 ? 9 : 12, {i: 1})) + '</span></button>';   /* HB L13 */
  });
  h += '</div><div class="foot"><button class="ghost" id="cback">' + hebHG('back', 'Back') + '</button></div>';   /* HB L13 */
  $('camp').innerHTML = h; show('camp');
  $('camp').querySelectorAll('.mis').forEach(b => b.onclick = () => { sfx('ui'); openBrief(null, +b.dataset.i); });
  $('cback').onclick = () => { sfx('ui'); openTitle(); };
}

// ---------- briefing: the commander's line, the new threat, your tray and specials ----------
function openBrief(mi, endlessMap, dly) {   /* HB S28: dly = {mod, d} opens this mission as the mission of the day (SPEC-FUN 1.3) */
  hebVisit('brief');   /* HB L13 */
  const M = mi != null ? MISSIONS[mi] : null, map = MAPS[M ? M.map : endlessMap], opt = {mission: mi, endless: M ? null : endlessMap};
  if (!M) dly = null; if (dly) Object.assign(opt, {daily: 1, mod: dly.mod, d: dly.d});   /* HB S28: only a mission can be the daily; begin() passes these on */
  const fixed = !!(M && M.cards), fixS = !!(M && M.sp), allC = unlockedCards(), allS = unlockedSpecials();
  // With a checkpoint the pickers open on its picks (t0, s0) and Resume always uses them; Start over uses what is picked.
  const ck = dly ? funDck(mi, dly) : ownCk(opt) ? SAVE.ck : null, pc = ck ? ck.tray : SAVE.tray, ps = ck ? ck.sp : SAVE.sp;   /* HB S28: a daily reads only its own checkpoint, SAVE.dck (SPEC-FUN 7.2) */
  let tray = fixed ? M.cards.slice() : (Array.isArray(pc) ? pc.filter(id => allC.includes(id)) : []);
  if (!fixed && !tray.length) tray = suggestTray(allC);
  let sp = fixS ? M.sp.slice() : (Array.isArray(ps) ? ps.filter(id => allS.includes(id)) : allS.slice(-2));
  if (!fixS) sp = sp.slice(0, 2);
  const t0 = tray.slice(), s0 = sp.slice(), same = (a, b) => a.length === b.length && a.every(id => b.includes(id));
  const meet = M && M.meet ? M.meet.map(k => MEET[k]).filter(Boolean) : [];
  const BR = API ? API.deck({gw: HEB_GW}) : null;   /* HB H7 L13: the radio deck, read once per briefing (SPEC 1.5) */
  const RV = funRvKeys(mi);   /* HB S28: the reveal blocks this briefing shows, at most 2, chosen once (SPEC-FUN 1.1) */
  const draw = () => {
    const hk = M ? (dly ? 'daily' : 'mission_n') : 'holdline', hn = M || map, he = (M ? (dly ? FUN_TXT.DAILY_H1 : 'Mission ' + (mi + 1)) : 'Hold the Line') + ': ' + hebEn(hn);   /* HB S28 L13: "Mission of the day" */
    let h = '<div class="mh"><h1>' + hebJ(hk + ' ' + hn.h, hebH(hk, dly || !M ? null : mi + 1) + ': <b>' + hebH(hn.h) + '</b>', he) + hebG(hk + ' ' + hn.h, he) + '</h1></div><div class="scroll">';   /* HB L13 */
    h += '<div class="cmdr"><i class="face" aria-hidden="true"></i><p>' + (M ? '<b>' + hebW(M.ho, null, M.eo) + '</b>' + hebG(M.ho, M.eo) : '<b>' + hebW('endless', null, 'Endless waves') + '</b>' + hebG('endless', 'Endless waves')) +   /* HB L13: the order in Hebrew */
      '<span class="les">' + hebLes(M ? M.brief : 'Waves keep coming, each one stronger. Every card you have won is yours to use.') + '</span></p></div>';   /* HB L13: a lesson line, always in English (HL-15) */
    h += funTodayHtml(dly);   /* HB S28: on a daily, today's modifier right after the commander */
    h += radioBriefHtml(BR);   /* HB H7: the radio block, with at most one offer (#bcheck or #blearn), right after the commander */
    for (const m of meet) h += '<div class="meet">' + (m[0] ? '<span class="art"><span class="ai" style="' + artStyle(m[0]) + '"></span></span>' : '') + '<p>' + hebNew(m[3], m[1], m[2]) + '</p></div>';   /* HB L13 */
    h += funRvHtml(RV);   /* HB S28: the reveal blocks, after the TD's meet blocks */
    const fx = hebHG('fixed', 'Fixed for this mission', null, {i: 1});   /* HB L13 */
    h += '<h2 class="ch"><span>' + hebHG('cards', 'Cards', null, {i: 1}) + '</span><small>' + (fixed ? fx : tray.length + '/6') + '</small></h2><div class="pick">';   /* HB L13 */
    for (const id of fixed ? tray : allC) {
      const c = CARDS[id], on = tray.includes(id);
      h += '<button class="card' + (on ? ' on' : '') + '" data-c="' + id + '"' + (fixed ? ' disabled' : '') + '><span class="art"><span class="ai" style="' + artStyle(id) + '"></span></span><span class="cost">' + c.cost + '</span><span class="nm">' + hebName(c, c.hs) + '</span></button>';   /* HB L13 */
    }
    h += '</div>';
    const shownS = fixS ? sp : allS;
    if (shownS.length) {
      h += '<h2 class="ch"><span>' + hebHG('specials', 'Support', null, {i: 1}) + '</span><small>' + (fixS ? fx : sp.length + '/2') + '</small></h2><div class="pick sp2">';   /* HB L13 */
      for (const id of shownS) {
        const s = SPECIALS[id], on = sp.includes(id);
        h += '<button class="card spc' + (on ? ' on' : '') + '" data-s="' + id + '"' + (fixS ? ' disabled' : '') + '><span class="art"><span class="ai" style="' + artStyle(s.art) + '"></span></span><span class="nm">' + hebName(s) + '</span></button>';   /* HB L13 */
      }
      h += '</div>';
    }
    h += '<p class="sub small">' + hebHG('dragbuild', 'Drag a card onto a spot to build. Tap a position, gate or tunnel to upgrade, repair or collapse it.') + '</p></div>';   /* HB L13 */
    if (ck && !(same(tray, t0) && same(sp, s0))) h += '<p class="sub small bnote">' + hebHG('onlyover', 'New picks apply only if you start over.') + '</p>';   /* HB L13 */
    h += '<div class="foot">' + '<button class="ghost" id="bback">' + hebHG('back', 'Back') + '</button>' +   /* HB L13 */
      (ck ? '<button class="ghost" id="bnew"' + (tray.length ? '' : ' disabled') + '>' + hebHG('over', 'Start over') + '</button><button class="go" id="bgo">' + hebHG('resume_w', 'Continue from wave ' + (ck.w + 1), ck.w + 1) + '</button>'   /* HB L13 */
      : '<button class="go" id="bgo"' + (tray.length ? '' : ' disabled') + '>' + (tray.length ? hebHG('start', 'Start') : hebHG('pick', 'Choose cards')) + '</button>') + '</div>';   /* HB L13 */
    $('brief').innerHTML = h;
    $('brief').querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const id = b.dataset.c, i = tray.indexOf(id);
      if (i >= 0) tray.splice(i, 1); else if (tray.length < 6) tray.push(id); else { sfx('deny'); return; }
      tray.sort((a, b) => CARD_ORDER.indexOf(a) - CARD_ORDER.indexOf(b)); sfx('ui'); keep(); draw();
    });
    $('brief').querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
      const id = b.dataset.s, i = sp.indexOf(id);
      if (i >= 0) sp.splice(i, 1); else { sp.push(id); if (sp.length > 2) sp.shift(); }
      sfx('ui'); keep(); draw();
    });
    $('bback').onclick = () => { sfx('ui'); M ? (Object.keys(SAVE.stars).length ? openCamp() : openTitle()) : openEndless(); };
    const go = (t, s, c) => { if (dly && funStale(dly)) { sfx('ui'); funToday(); return; } if (RV.length) { for (const k of RV) SAVE.seen[k] = 1; storeSave(); } audioInit(); sfx('ui'); begin(Object.assign({tray: t, sp: s, ck: c}, opt)); };   /* HB S28: Deploy (not Back) marks the reveal blocks shown; a daily that pays no more gives way to today's (X78) */
    $('bgo').onclick = () => ck ? go(t0, s0, ck) : go(tray, sp);
    if ($('bnew')) $('bnew').onclick = () => { if (dly) delete SAVE.dck; else delete SAVE.ck; storeSave(); go(tray, sp); };   /* HB S28: Start over on a daily drops SAVE.dck only */
    const offer = (id, next) => { const b = $(id); if (b) b.onclick = () => { sfx('ui'); if (API) API.close({next, mission: mi, endless: endlessMap}); }; };   /* HB H7 */
    offer('bcheck', 'rescue'); offer('blearn', 'learn');   /* HB H7: "Check my words first", "Learn today's ... first" */
  };
  const keep = () => { if (!fixed) { SAVE.tray = tray.slice(); } if (!fixS) SAVE.sp = sp.slice(); storeSave(); };
  show('brief'); draw();
}
// A starting tray when none was saved: the six most useful unlocked cards.
function suggestTray(all) { return ['inf', 'mg', 'snp', 'dome', 'atgm', 'mort', 'mrk', 'k9'].filter(id => all.includes(id)).slice(0, 6); }

// ---------- the battle ----------
function begin(opt) {
  hebVisit('battle'); hebPreAll();   /* HB L13 */
  if (API) API.unlock();   /* HB H7: every battle start is a click: unlock the app's audio (SPEC 7.7) */
  closeOv();
  newBattle({mission: opt.mission, endless: opt.endless, tray: opt.tray, sp: opt.sp, engTeams: engTeams(), ck: opt.ck, seed: opt.seed, daily: opt.daily, mod: opt.mod, d: opt.d});   /* HB S28: G.opt carries the daily, its modifier and its day */
  radioStart();   /* HB H7: the radio for this battle (SPEC 4.2) */
  bakeGround(G.map); bakeTracks();
  show('battle'); buildHud(); fit();
  requestAnimationFrame(fit);
  ambient(1);
  startLoop();
  if (opt.ck) banner(hebWave(), 'info', 2.2);   /* HB L13 */
  else banner(G.endless ? hebB('holdline', 'Hold the Line') : G.opt.daily ? hebB('daily', FUN_TXT.DAILY_H1) : hebB('mission_n', 'Mission ' + (G.opt.mission + 1), G.opt.mission + 1), 'info', 2);   /* HB S28 L13: "Mission of the day" */
  if (typeof tutStart === 'function') tutStart();
}
// Worn tracks along every route on your side, so the paths read on the photo.
function bakeTracks() {
  if (!GG || !IMG.decals) return;
  for (const g of G.gates) {
    const r = G.south[g.id];
    for (let s = 6; s < r.len; s += 9) { const p = routeAt(r, s); decal(3, p.x, p.y, 12, mang(p.a) + Math.PI / 2, .2); }
  }
}
// There is one checkpoint slot: a restart clears it only when it belongs to this mission or map.
function ownCk(o) { const c = SAVE.ck; return !!c && (o.mission != null ? c.m === o.mission : c.e === o.endless); }
function dropCk(o) { if (o.daily) { if (SAVE.dck) { delete SAVE.dck; storeSave(); } } else if (ownCk(o)) { delete SAVE.ck; storeSave(); } }   /* HB S28: on a daily only SAVE.dck, never the campaign's checkpoint */
function restartBattle() { radioCancel(); if (!G) return; const o = G.opt; dropCk(o); begin({mission: o.mission, endless: o.endless, tray: G.tray, sp: G.specials.map(s => s.id), daily: o.daily, mod: o.mod, d: o.d}); }   /* HB H7 S28: an open call is cancelled first; a daily restarts as the same daily */

// ---------- overlays ----------
function openOv(html, cls) { hebLetGo(); const o = $('ov'); o.className = cls || ''; o.innerHTML = html; o.hidden = false; }   /* HB L23: no word's bubble over a box */
function closeOv() { const o = $('ov'); o.hidden = true; o.innerHTML = ''; o.className = ''; }
function openPause(title) {   /* HB H7: title only when it is a string (SPEC 1.7, 2.10) */
  radioCancel();   /* HB H7: an open call is cancelled first (SPEC 2.12) */
  if (!G || G.over || G.result) return;
  G.paused = true; IN.drag = null; IN.sp = null; hideGhost(); G.place = null; G.aim = null; G.slow = 1;
  openOv('<div class="box"><h2>' + (typeof title === 'string' ? title : hebHG('paused', 'Paused')) + '</h2><button class="go" id="presume">' + hebHG('resume', 'Continue') + '</button><button class="ghost" id="prestart">' + hebHG('over', 'Start over') + '</button>' +   /* HB H7 L13: a title is ready HTML */
    '<button class="ghost" id="pquit">' + (G.endless ? hebHG('maps', 'Maps') : hebHG('missions', 'Missions')) + '</button><button class="ghost" id="psnd">' + hebSound() + '</button>' +   /* HB H7 L13 */
    '<button class="ghost" id="pleave">' + hebHG('leave', 'Exit') + '</button></div>', 'pause');   /* HB H7 L13 */
  $('presume').onclick = () => { if (API) API.unlock(); audioInit(); closeOv(); if (G) G.paused = false; lastT = performance.now(); sfx('ui'); };   /* HB H7: unlock first (SPEC 7.7) */
  $('prestart').onclick = () => { audioInit(); sfx('ui'); restartBattle(); };
  $('pquit').onclick = () => { sfx('ui'); const e = G && G.endless; G = null; e ? openEndless() : openCamp(); };
  $('psnd').onclick = () => { audioInit(); SND.on = !SND.on; SAVE.snd = SND.on; storeSave(); $('psnd').innerHTML = hebSound(); ambient(SND.on ? 1 : 0); };   /* HB L13 */
  $('pleave').onclick = () => { sfx('ui'); if (API) API.close(); };   /* HB H7: Leave Battle (SPEC 1.7) */
}
function showResult() {
  hebVisit('result');   /* HB L13 */
  radioCancel();   /* HB H7: any call ends at the result (SPEC 1.8) */
  const win = G.result === 'win', st = stars(), M = G.M, o = G.opt, mi = o.mission, best = SAVE.best[G.map.id] || 0;
  let line;
  if (G.endless) line = '<p>' + hebHG(hebK('heldn', G.wave), 'We held out ' + wavesTxt(G.wave), G.wave) + '</p>' + (best > 0 ? '<p>' + hebBest(best) + '</p>' : '');   /* HB L13 */
  else { const w = win ? G.nWaves : G.wave + 1, pk = hebK('ptsleft', G.pts), e = 'Wave ' + w + ' of ' + G.nWaves + ' \u00b7 ' + G.pts + ' point' + (G.pts === 1 ? '' : 's') + ' left';   /* HB L13 */
    line = '<p>' + hebJ('wave ' + pk, hebH('wave') + ' <bdi>' + w + '/' + G.nWaves + '</bdi> \u00b7 ' + hebH(pk, G.pts), e) + hebG('wave ' + pk, e) + '</p>'; }   /* HB L13 */
  // the unlock is news only on the first win (finishBattle sets G.firstWin)
  const rew = win && M && M.add && REWARD[M.add] && G.firstWin ? M.add : null;
  const nextOpen = win && M && mi + 1 < MISSIONS.length && !o.daily;   /* HB S28: no Next mission on a daily */
  const ckOk = !win && (o.daily ? !!funDck(mi, o) : ownCk(o)), rck = o.daily ? SAVE.dck : SAVE.ck;   /* HB S28: a lost daily retries from its own checkpoint */
  let h = '<div class="box res"><h2 class="' + (win ? 'ok' : G.endless ? 'amb' : 'bad') + '">' + (G.endless ? hebHG('end', 'The end') : win ? hebHG('won', 'We won') : hebHG('lost', 'We lost')) + '</h2>' +   /* HB L13 */
    (M && win ? starsHtml(st) : '') + line;   /* HB L13 */
  if (rew) h += '<div class="meet rew">' + (A_CARDS[rew] ? '<span class="art"><span class="ai" style="' + artStyle(rew) + '"></span></span>' : '') + '<p>' + hebNew(REWARD[rew][0], REWARD[rew][1]) + '</p></div>';   /* HB L13 */
  h += funRewHtml();   /* HB S28: FUN's first-win reward blocks, after the TD's own */
  if (win && M && st < 3) { const e = st === 1 ? '12 points left earns two stars, 18 earns three.' : '18 points left earns three stars.';   /* HB L13 */
    h += '<p class="sub small">' + hebJ('points', hebH('points') + ': <bdi dir="ltr">' + (st === 1 ? '12 \u2192 \u2605\u2605 \u00b7 ' : '') + '18 \u2192 \u2605\u2605\u2605</bdi>', e) + hebG('points', e) + '</p>'; }   /* HB L13 */
  h += radioResult();   /* HB H7: the radio block before the buttons (SPEC 6.4) */
  h += '<div class="btns">' + (nextOpen ? '<button class="go" id="rnext">' + hebHG('nextmis', 'Next mission') + '</button>' : '') + (ckOk ? '<button class="go" id="rretry">' + hebHG('resume_w', 'Continue from wave ' + (rck.w + 1), rck.w + 1) + '</button>' : '') +   /* HB S28 L13 */
    '<button class="ghost" id="rre">' + (G.endless ? hebHG('again', 'Once more') : hebHG('over', 'Start over')) + '</button><button class="ghost" id="rmenu">' + (G.endless ? hebHG('maps', 'Maps') : hebHG('missions', 'Missions')) + '</button>' +   /* HB H7 L13 */
    '<button class="ghost" id="rleave">' + hebHG('leave', 'Exit') + '</button></div></div>';   /* HB H7 L13: the last button (SPEC 1.8) */
  openOv(h, win ? 'win' : 'loss');
  const tray = G.tray, sp = G.specials.map(s => s.id);
  if ($('rnext')) $('rnext').onclick = () => { sfx('ui'); G = null; openBrief(mi + 1); };
  if ($('rretry')) $('rretry').onclick = () => { audioInit(); sfx('ui'); begin({mission: o.mission, endless: o.endless, tray, sp, daily: o.daily, mod: o.mod, d: o.d, ck: o.daily ? SAVE.dck : SAVE.ck}); };   /* HB S28: Retry and Restart keep the daily */
  $('rre').onclick = () => { audioInit(); sfx('ui'); dropCk(o); begin({mission: o.mission, endless: o.endless, tray, sp, daily: o.daily, mod: o.mod, d: o.d}); };   /* HB S28 */
  $('rmenu').onclick = () => { sfx('ui'); G = null; mi == null ? openEndless() : openCamp(); };
  $('rleave').onclick = () => { sfx('ui'); if (API) API.close(); };   /* HB H7 */
  $('ov').querySelectorAll('.rchip[data-id]').forEach(b => b.onclick = () => { if (API) API.say(b.dataset.id, false); });   /* HB H7: "Practice these" chips play their word */
}
/* === 51-tutorial.js === */
// Teaching. Mission 1 walks through the first few actions, one line at a time. Later, each new threat gets one line
// the first time it shows up (remembered in SAVE.seen), so a line never repeats.
const TUT = {q: [], cur: null, t: 0, step: 0, on: false, mark: null, wait: null, seen: {}, held: [], after: 0};
// The texts are lesson lines (hebLes): English that never fades, with the Hebrew of each button or card in it.   /* HB L14 */
const FIRST = {
  rpg: 'RPG teams stop and fire at your positions.', hmo: 'Mortar crews shell your positions from the strip.', nkb: 'Nukhba squads blow the gate with a charge.',
  mtr: 'Raiders race for any gap in the fence.', tec: 'Pickups ram the gate. {spike} (Spike) missiles stop them.', qdc: 'Quadcopters fly over the fence. {rifles} (Rifles) and {negev} (MGs) shoot them down.',   /* HB L14 */
  shb: 'One-way drone. Shoot it down before it hits.', krn: 'Kornet teams fire from the strip. {sniper} (Snipers) go for them first.', zou: 'Glider drones go for your {dome} (Iron Dome) first.',   /* HB L14 */
  rockets: 'Rockets. {dome} (Iron Dome) shoots them down.', dig: 'Digging. A shaft will open here. Tap it, then {collapse} (Collapse).', repair: 'Tap a damaged position, then {repair} (Repair).',   /* HB L14 */
  gate: 'A gate is down. Tap it, then {repair} (Repair).', special: 'Your special is ready. Tap it, then tap the enemies.', reinforce: 'Tap a gate, then \u25b2 {concrete} (Concrete blocks) to reinforce it.',   /* HB L14 */
  /* HB L14 */ dome2: 'Upgrade the {dome} (Dome) twice and it stops one-way drones.', ditch: 'One crossing over the ditch. Everyone comes through it.',
  hvy: FUN_TXT.FIRST.hvy, hqmeter: FUN_TXT.FIRST.hqmeter, combohq: FUN_TXT.FIRST.combohq, combo: FUN_TXT.FIRST.combo,   /* HB S29: FUN's four first-time tips (SPEC-FUN 1.1) */
};
function tutStart() {
  TUT.q = []; TUT.cur = null; TUT.t = 0; TUT.mark = null; TUT.wait = null; TUT.held = []; TUT.after = 0; TUT.step = 0; TUT.spawned = {};
  TUT.on = !!(G.M && G.opt.mission === 0 && !SAVE.tut.m1 && !G.opt.ck);
  showTip(null);
  if (TUT.on) tutGo(1);
  else if (G.M && G.M.meet && G.M.meet.includes('ditch')) tip('ditch');
  if (G.M && G.opt.mission === 3) setTimeoutSim(1.5, () => tip('reinforce'));
}
// gate: the id of the gate lessons 3 and 6 point at (the one being cut, the one that fell).
function tutGo(n, gate) {
  TUT.step = n; TUT.mark = null; TUT.wait = null; TUT.hl = null;
  const sp = i => { const s = G.spots[i]; return s && !s.u ? {x: s.x, y: s.y, r: 18} : null; }, gm = r => { const g = gateById(gate); return g ? [{x: g.x, y: FENCE.y - 6, r}] : null; };
  switch (n) {
    case 1: say('Drag {rifles} (Rifles) onto a green spot.', 'build', 'c_inf'); TUT.mark = [sp(1)]; break;   /* HB L14 */
    case 2: say('Tap {start} (Start).', 'wave', 'go'); break;   /* HB L14 */
    case 3: say('They have to cut the fence. Your soldiers fire.', 4); TUT.mark = gm(20); break;
    case 4: say('Each kill adds {supply} (supply).', 3.5, 'supply'); break;   /* HB L14 */
    case 5: say('Add the {negev} (MG) near the left gate. It slows them.', 'buildmg', 'c_mg'); TUT.mark = [sp(0), sp(5)]; break;   /* HB L14 */
    case 6: say('The gate is down. They head for the gap. Tap the gate.', 'tapgate'); TUT.mark = gm(22); break;
    case 7: say('Tap {repair} (Repair).', 'job', 'i_rep'); break;   /* HB L14 */
    case 8: say('Tap your squad, then \u25b2 {sandbags} (Sandbags).', 'upgrade'); { /* HB L14 */ const u = G.units.find(u => u.id === 'inf') || G.units[0]; if (u) TUT.mark = [{x: u.x, y: u.y - 6, r: 20}]; } break;
    case 9: say('Each enemy that reaches the outpost costs a point.', 4.5, 'pts'); TUT.mark = [{x: G.base.x, y: G.base.y - 10, r: 26}]; break;
    case 10: TUT.wait = 'rans'; showTip(null); if (RAD) RAD.next = Math.min(RAD.next, G.wt); break;   /* HB H9: lesson 10 waits for the first radio call (no bubble: the call's intro line teaches) */
    default: TUT.on = false; showTip(null);
  }
}
// what: seconds to show, or the event that moves the lesson on.
function say(text, what, hl) { TUT.cur = {text, sticky: true}; TUT.wait = what; TUT.t = typeof what === 'number' ? what : 0; TUT.hl = hl || null; showTip(text, true); }
function tip(key) {
  if (SAVE.seen[key] || TUT.seen[key]) return;
  TUT.seen[key] = 1; SAVE.seen[key] = 1; storeSave();
  TUT.q.push(FIRST[key]);
}
function tutStep(dt) {
  if (HEB.tipq) { HEB.tipq = false; TUT.q.push(HEB_TIP); }   /* HB L14: the first time a small English word fades: how to see it again (\u00a7L4.4) */
  for (const e of G.events.splice(0)) tutEvent(e);
  // the first time each enemy type is out in the open
  for (const f of G.foes) if (!f.dead && !TUT.spawned[f.id] && (f.air || onOpenGround(f))) {
    TUT.spawned[f.id] = 1;
    if (FIRST[f.id]) { tip(f.id); if (f.id === 'shb' && G.opt.mission === 7) tip('dome2'); }
  }
  if (G.opt.mission >= 1 && !SAVE.seen.repair && G.units.some(u => u.hp < u.st.hp * .6)) tip('repair');
  if (!SAVE.seen.special && G.specials.some(s => s.ready)) tip('special');
  if (TUT.on) { if (typeof TUT.wait === 'number') { TUT.t -= dt; if (TUT.t <= 0) tutNext(); } return; }
  // plain tips, one at a time, 4 s each
  if (TUT.cur) { TUT.t -= dt; if (TUT.t <= 0) { TUT.cur = null; showTip(null); } }
  if (!TUT.cur && TUT.q.length) { const t = TUT.q.shift(); TUT.cur = {text: t}; TUT.t = 4; showTip(t, false); }
}
function tutEvent(e) {
  if (TUT.on) {
    const s = TUT.step, w = TUT.wait;
    if (typeof w === 'number') TUT.held.push(e);   // a timed lesson is showing: this counts once it ends
    else if (w) {
      if ((s === 1 && e.type === 'build') || (s === 2 && e.type === 'wave') || (s === 5 && e.type === 'build' && e.a === 'mg') ||
        (s === 6 && e.type === 'tapgate' && G.sel && G.sel.k === 'gate' && G.sel.open) || (s === 7 && e.type === 'job') || (s === 8 && e.type === 'upgrade') || (s === 10 && e.type === 'rans')) tutNext();   /* HB H9: an answered call */
      else if (s === 6 && e.type === 'job' && e.a === 'gate') tutNext(7);   // repaired from a bar that was already open
    } else tutCheck(e);
  }
  if (e.type === 'rockets') tip('rockets');
  if (e.type === 'dig') tip('dig');
  if (e.type === 'gate' && G.opt.mission !== 0) tip('gate');
}
function tutNext(s = TUT.step) {
  TUT.wait = null; TUT.cur = null; TUT.mark = null; TUT.hl = null; showTip(null);
  // some lessons follow at once; others wait for their moment in the battle (tutCheck)
  if (s === 1 && !G.inWave && !G.wave) tutGo(2);   // only while there is a Start to tap
  else if (s === 6) tutGo(7);
  else if (s === 9) { TUT.on = false; SAVE.tut.m1 = 1; storeSave(); }
  else { TUT.after = {1: 3, 2: 3, 3: 4, 4: 10, 5: 6, 7: 8, 8: 9, 10: 5}[s] || 0; tutCheck(); }   /* HB H9: 4 -> 10 -> 5 */
  for (const h of TUT.held.splice(0)) tutEvent(h);
}
// A lesson waiting for its moment starts as soon as that has come, even if it came before the lesson began to wait.
function tutCheck(e) {
  const a = TUT.after; if (!a || G.result) return;
  const go = (n, g) => { TUT.after = 0; tutGo(n, g); }, cut = G.foes.find(f => !f.dead && f.phase === 'cut'), down = G.gates.find(g => g.open && !jobOn(g));
  if (a === 3) { if (cut) go(3, cut.gate); }
  else if (a === 4) { if (e && e.type === 'kill') go(4); }
  else if (a === 10) { if (!RAD || !RAD.live) { TUT.after = 5; tutCheck(e); } else go(10); }   /* HB H9: no radio, no lesson 10 */
  else if (a === 5) { if (G.units.some(u => u.id === 'mg')) { TUT.after = 6; tutCheck(); } else if (G.wave >= 1) go(5); }
  else if (a === 6) { if (down) go(6, down.id); else if (G.wave >= 3) go(8); }
  else if (a === 8) { if (G.wave >= 3 && G.units.length) go(8); }
  else if (a === 9 && G.wave + (G.inWave ? 1 : 0) >= 4) go(9);
}
// The bubble at the top of the map, with a Skip button while a lesson is running.
function showTip(text, lesson) {
  const el = $('tip'); if (!el) return;
  ROOT.querySelectorAll('.tuthl').forEach(e => e.classList.remove('tuthl'));   /* HB S9 */
  if (!text) { el.hidden = true; return; }
  el.innerHTML = '<span class="les">' + hebLes(text) + '</span>' + (lesson ? '<button id="tskip">' + hebHG('skip', 'Skip') + '</button>' : '');   /* HB L14 */
  el.hidden = false;
  if (lesson && TUT.hl) { const h = $(TUT.hl); if (h) h.classList.add('tuthl'); }
  const sk = $('tskip'); if (sk) sk.onclick = () => { TUT.on = false; TUT.wait = null; TUT.mark = null; SAVE.tut.m1 = 1; storeSave(); showTip(null); sfx('ui'); };
}
function drawTutMarks(now) {
  if (!TUT.on || !TUT.mark) return;
  const p = .5 + .5 * Math.sin(now * 6);
  for (const m of TUT.mark) { if (!m) continue; ctx.strokeStyle = 'rgba(230,181,69,' + (.5 + .5 * p) + ')'; ctx.lineWidth = 2; el(ctx, m.x, m.y, m.r + p * 4, (m.r + p * 4) * SQ); ctx.stroke(); }
}
/* === 58-heb.js === */
/* HB L19: Hebrew-first Battle (notes/battle/SPEC-HEB.md \u00a7L4-\u00a7L7). Frame- and event-driven: no timers. */
let HEBK = 'two-words-hebrew-v1-bheb';           // each player has an own one: hebLoad sets it from SAVE_KEY
const HEBC = Object.freeze({FULL: 4, BANNER: 7, FADE: 2, MAX: 9, PEEK: 2, KNOWN: 3, HOLD: 450, SLOP: 10, MIN: 2000, SHOW: 4200});   // BANNER: a message over the map is gone after 2 to 3 s, so its English stays longer
const HEB = {help: 'fade', m: {}, tip: 0, tipq: false, seen: new Set(), done: new Set(), peeked: new Set(), kn: new Set(),
  scr: '', t0: 0, keep: false, down: null, eat: false, pk: null, short: null, pre: false};
const HEB_HELP = ['fade', 'on', 'off'];
const HEB_GW = [...new Set(Object.values(HEB_T).map(t => t[4]).filter(Boolean))];   // the 33 game-word ids (\u00a7L7.1)
const HEB_TIP = 'Forgot a word? Hold a Hebrew button, or tap a Hebrew word, to see and hear it.';   // the peek tip (\u00a7L4.4)
const hebSayText = T => T[5] || T[0].replace(/ ?\{n\} ?/, ' ').trim();                 // what a term's clip says

function hebClean(raw) {                        // a stored value -> {help, m, tip}; anything unknown is dropped
  const o = {help: 'fade', m: {}, tip: 0}; let d = null;
  try { d = JSON.parse(raw); } catch (e) {}
  if (!d || typeof d !== 'object' || d.v !== 1) return o;
  if (HEB_HELP.includes(d.help)) o.help = d.help;
  if (d.tip === 1) o.tip = 1;
  const m = d.m && typeof d.m === 'object' ? d.m : {};
  for (const k of Object.keys(m)) if (Object.prototype.hasOwnProperty.call(HEB_T, k) && Number.isInteger(m[k]) && m[k] >= 1 && m[k] <= HEBC.MAX) o.m[k] = m[k];
  return o;
}
function hebLoad() {                            // twMount, after loadSave()
  HEBK = SAVE_KEY.replace(/-battle$/, '') + '-bheb';
  let raw = null; try { raw = localStorage.getItem(HEBK); } catch (e) {}
  const o = hebClean(raw); HEB.help = o.help; HEB.m = o.m; HEB.tip = o.tip; HEB.tipq = false;
  HEB.seen.clear(); HEB.done.clear(); HEB.peeked.clear(); HEB.down = null; HEB.eat = false; HEB.pk = null; HEB.kn = new Set();
  HEB.scr = ''; HEB.t0 = performance.now(); HEB.keep = false; HEB.pre = false;
  try { HEB.short = window.matchMedia('(orientation: portrait) and (max-height: 640px)'); } catch (e) { HEB.short = null; }   // css/20-battle.css:90
  try {
    const kn = API.known(HEB_GW) || {};
    for (const k of Object.keys(HEB_T)) if (HEB_T[k][4] && kn[HEB_T[k][4]] === 2) HEB.kn.add(k);
  } catch (e) {}
}
function hebSave(keys, help) {                  // read-modify-write of the given keys, the setting and the tip (\u00a7L4.5)
  let raw = null; try { raw = localStorage.getItem(HEBK); } catch (e) { return; }
  const o = hebClean(raw);
  for (const k of keys) { if (HEB.m[k]) o.m[k] = HEB.m[k]; else delete o.m[k]; }
  const d = {v: 1, help: help || o.help, m: o.m}; if (o.tip || HEB.tip) d.tip = 1;
  try { localStorage.setItem(HEBK, JSON.stringify(d)); } catch (e) {}
}
const hebN = k => HEB.m[k] != null ? HEB.m[k] : HEB.kn.has(k) ? HEBC.KNOWN : 0;
function hebLv(keys, full) {                    // 0 full, 1 .55, 2 .3, 3 none (\u00a7L4.1); full: so many visits with the whole English
  if (HEB.help === 'on') return 0;
  if (HEB.help === 'off') return 3;
  let n = HEBC.MAX; for (const k of keys) n = Math.min(n, hebN(k));
  full = full || HEBC.FULL; const l = n < full ? 0 : n - full + 1;
  return l > HEBC.FADE ? 3 : l;
}
function hebCount(end) {                        // count the visit (\u00a7L4.1): at its end (true) or when the page hides (false)
  const ch = [];
  if (HEB.help === 'fade' && performance.now() - HEB.t0 >= HEBC.MIN)          // a visit of 2 s or more, while English fades
    for (const k of HEB.seen) { if (HEB.done.has(k)) continue; HEB.done.add(k);
      const n = Math.min(HEBC.MAX, hebN(k) + 1); if (HEB.m[k] !== n) { HEB.m[k] = n; ch.push(k); } }
  for (const k of HEB.peeked) { const n = Math.min(hebN(k), HEBC.PEEK); if (n && HEB.m[k] !== n) { HEB.m[k] = n; ch.push(k); } }
  HEB.peeked.clear(); if (end) { HEB.seen.clear(); HEB.done.clear(); }
  if (ch.length || HEB.tip === 2) { hebSave(ch); if (HEB.tip === 2) HEB.tip = 1; }
}
function hebVisit(scr) {                        // first line of every screen builder (\u00a7L4.1)
  if (HEB.keep) { HEB.keep = false; return; }   // hebHelp's re-render of Battle home: the same visit goes on
  hebCount(true); HEB.scr = scr; HEB.t0 = performance.now();
}
function hebFlush() { try { hebCount(false); } catch (e) {} }   // the page hides: write now, a hidden tab may be discarded
function hebPreAll() {                          // begin(), after hebVisit: every game pack, once per mount (HEB-C13)
  if (HEB.pre) return; HEB.pre = true;
  try { if (API.preloadHe(Object.values(HEB_T).map(hebSayText)) === false) HEB.pre = false; } catch (e) {}   // false: the app's list of clips is not there yet, so the next Start asks again
}
// ---- markup (\u00a7L2.4). esc is 00-core.js:22. html arguments are already escaped. ----
function hebH(k, n) {                           // one term's Hebrew; {n} -> <bdi>n</bdi>
  const t = HEB_T[k], s = esc(t ? t[0] : k);
  return n == null ? s.replace(/ ?\{n\} ?/, ' ').trim() : s.replace('{n}', '<bdi>' + esc(n) + '</bdi>');
}
function hebJ(keys, html, en, d) {              // one phrase = one RTL isolate
  return '<span class="he" lang="he" dir="rtl" data-k="' + keys + '" data-e="' + esc(en || '') + '"' +
    (d ? ' data-d="' + esc(d) + '"' : '') + '>' + html + '</span>';
}
const hebW = (k, n, en, d) => hebJ(k, hebH(k, n), en != null ? en : HEB_T[k][2], d);
const hebK = (k, n) => n === 1 && HEB_T[k][6] ? HEB_T[k][6] : k;               // the singular twin (`one`) at 1 (\u00a7L2.3 rule 4)
function hebG(keys, en, o) {                    // the gloss, or '' (level 3); o: {i: 1 inline after " \u00b7 ", 2 inline alone; a: always full; b: a message over the map}
  o = o || {}; if (!en) return '';
  const ks = keys.split(' '), l = o.a ? 0 : hebLv(ks, o.b && HEBC.BANNER);
  if (l >= 1 && !HEB.tip && HEB.scr === 'battle') { HEB.tip = 2; HEB.tipq = true; }   // the peek tip, once ever (\u00a7L4.4)
  if (l >= 3) return '';
  if (!o.a) for (const k of ks) HEB.seen.add(k);
  return '<span class="gl' + (o.i ? ' i' : '') + '" data-l="' + l + '">' + (o.i === 1 ? ' \u00b7 ' : '') + esc(en) + '</span>';
}
const hebHG = (k, en, n, o) => hebW(k, n, en) + hebG(k, en, o);
const hebB = (k, en, n) => hebHG(k, en, n, {b: 1});                             // a message over the map (banner)
// An English sentence that names Hebrew buttons or cards in it: "Tap {start} (Start)." (\u00a7L4.2). It never fades and is never counted.
const hebLes = s => esc(s).replace(/\{(\w+)\}/g, (m, k) => HEB_T[k] ? hebW(k) : m);
const hebI = () => ({i: 1, a: !!(HEB.short && HEB.short.matches)});            // a hint line: always full on the short phone (\u00a7L4.2)
function hebCaption() {                         // the inspect bar's English in #info (HD8): defaultHint's first branch (L11)
  const box = $('insp'); if (!box || box.hidden) return '';
  const ks = [], en = [];
  for (const el of box.querySelectorAll('.who > b, .acts > button:not([hidden]), .acts > .note')) {   // left to right
    const sp = [...el.querySelectorAll('[data-k]')], e = sp.map(s => s.dataset.e).filter(Boolean);
    for (const s of sp) ks.push(...s.dataset.k.split(' '));
    if (e.length) en.push((el.classList.contains('up') ? '\u25b2 ' : '') + e[0] + (e.length > 1 ? ' (' + e.slice(1).join(', ') + ')' : ''));
  }
  return ks.length ? hebG([...new Set(ks)].join(' '), en.join(' \u00b7 '), {i: 2}) : '';   // the least-known key sets the level (HL-9)
}
function hebInfo(el, v) {                       // the hint line: a text too long for one row gets two, over the map's edge, so nothing is cut off and the map stays
  if (HUD.last.info === v) return; el.classList.remove('long'); setHtml(el, 'info', v); if (el.scrollWidth > el.clientWidth + 1) el.classList.add('long');
}
function hebHelp() {                            // #heng on Battle home (\u00a7L4.3): re-render, same visit, nothing counted
  sfx('ui'); const nx = HEB_HELP[(HEB_HELP.indexOf(HEB.help) + 1) % 3];
  const at = $('camp').querySelector('.scroll'), y = at ? at.scrollTop : 0;
  HEB.help = nx; hebSave([], nx); HEB.keep = true; openCamp();
  const sc = $('camp').querySelector('.scroll'), b = $('heng'); if (sc) sc.scrollTop = y; if (b) b.focus({preventScroll: true});   // the list stays where it was, and so does the keyboard
}
// ---- the peek (\u00a7L4.4) ----
function hebTarget(e) {                         // -> {el: the pressed button or label, k: the span to explain} | null
  const x = e.target; if (!x || !x.closest || x.closest('#hand .card,.sp,#banner,#radio,#peek')) return null;
  const b = x.closest('button'), s = x.closest('[data-k]') || (x.id === 'combo' ? x.querySelector('[data-k]') : null);   // the chip "in a row": all of it
  const k = s && (!b || b.contains(s)) ? s : b ? b.querySelector('[data-k]') : null;
  return k ? {el: b || k, k} : null;
}
function hebHoldOff() { if (HEB.down) HEB.down.t.el.classList.remove('hold'); }
function hebDown(e) {
  HEB.eat = false; hebPeekClose(); hebHoldOff();   // a second finger ends the hold of the first
  HEB.down = null; if (e.button > 0 || (RAD && RAD.call)) return;
  const t = hebTarget(e); HEB.down = t ? {t, x: e.clientX, y: e.clientY, id: e.pointerId, shown: false} : null;
  if (t) t.el.classList.add('hold');             // CSS hehold: 450 ms, on a grey button and on a word too (nothing to press there, so no bar shows)
}
function hebUp(e) {
  const d = HEB.down; if (!d || e.pointerId !== d.id) return;
  hebHoldOff(); HEB.down = null;
  if (e.type !== 'pointerup' || d.shown || (RAD && RAD.call)) return;            // cancelled, or the hold has shown its bubble already, or a radio call came up meanwhile
  // a word and a grey button do nothing else, so a press of any length shows what it means: on a slow phone the end of the hold can come late, and nothing would happen
  if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < HEBC.SLOP && (d.t.el.tagName !== 'BUTTON' || d.t.el.disabled)) hebPeek(d.t);
}
function hebAnim(e) {
  if (e.animationName === 'hepeek') { hebPeekClose(); return; }
  if (e.animationName !== 'hehold' || !HEB.down || e.target !== HEB.down.t.el) return;
  hebHoldOff();
  if (RAD && RAD.call) return;
  HEB.eat = HEB.down.shown = true; hebPeek(HEB.down.t);                          // the click after the release is eaten
}
function hebClick(e) { if (HEB.eat && e.isTrusted) { HEB.eat = false; e.preventDefault(); e.stopPropagation(); } }   // a key's own $('go').click() is never eaten
function hebPeek(t) {
  const ks = t.k.dataset.k.split(' ').filter(k => HEB_T[k]); if (!ks.length) return;
  hebPeekClose();
  const app = $('app'); if (!app) return;
  const T = HEB_T[ks[0]];
  app.insertAdjacentHTML('beforeend', '<div id="peek" role="status"><span class="ph" lang="he" dir="rtl">' + esc(t.k.textContent) +
    '</span><span class="pt">' + esc(ks.map(k => HEB_T[k][1]).join(' \u00b7 ')) + '</span><span class="pe">' + esc(t.k.dataset.e || T[2]) +
    '</span>' + (t.k.dataset.d ? '<span class="pd">' + esc(t.k.dataset.d) + '</span>' : '') + '</div>');
  const p = $('peek'), ar = app.getBoundingClientRect(), r = t.el.getBoundingClientRect(), pr = p.getBoundingClientRect();
  const x = Math.max(10, Math.min(r.left - ar.left, ar.width - pr.width - 10));
  let y = r.top - ar.top - pr.height - 8; if (y < 10) y = r.bottom - ar.top + 8;
  p.style.left = x + 'px'; p.style.top = Math.max(10, Math.min(y, ar.height - pr.height - 10)) + 'px';
  HEB.pk = p; HEB.pkEnd = performance.now() + HEBC.SHOW; HEB.peeked.add(ks[0]);
  if (API && API.sayHe && SND.on && !(RAD && RAD.clock < RAD.sayEnd)) hebSayPeek(T, p);   // never cuts a radio clip
}
function hebSayPeek(T, p) {                     // the term's clip, then its `then` term's clip (HL-14)
  if (T[8]) return;                              // no clip (OD-7): the peek shows the text only
  const s = API.sayHe(hebSayText(T), {any: 1}); if (!s || !s.ms) return;
  hebDuck(s.ms); if (RAD) VO.end = Math.max(VO.end, RAD.clock + s.ms);           // rule 14 waits for it (\u00a7L5.3)
  if (T[7] && HEB_T[T[7]] && s.studio && s.done) s.done.then(ok => {             // a studio clip's done ends with the clip
    if (!ok || HEB.pk !== p || (RAD && (RAD.call || RAD.clock < RAD.sayEnd))) return;   // (03-sound.js:32-37); the element
    hebSayPeek(HEB_T[T[7]], p);                                                  // is unlocked, so play() works here (F6)
  });
}
function hebPeekClose() { if (HEB.pk) { HEB.pk.remove(); HEB.pk = null; } }
function hebLetGo() { hebPeekClose(); hebHoldOff(); HEB.down = null; HEB.eat = false; }   // a box comes up: no bubble over it, also not from a hold that has just begun
// Looking a word up costs nothing: the battle stands still for as long as its meaning is shown (90-boot.js, every frame)
function hebStill() { if (HEB.pk && performance.now() > HEB.pkEnd) hebPeekClose(); return !!HEB.pk; }
ON(() => ROOT, 'pointerdown', hebDown, {capture: true});
ON(() => ROOT, 'pointerup', hebUp, {capture: true});
ON(() => ROOT, 'pointercancel', hebUp, {capture: true});
ON(() => ROOT, 'animationend', hebAnim, {capture: true});
ON(() => ROOT, 'click', hebClick, {capture: true});
ON(() => ROOT, 'contextmenu', e => { if (e.target && e.target.closest && e.target.closest('[data-k],button')) e.preventDefault(); }, {capture: true});
// a key closes the bubble, or the battle would stand still under it (Space starts a wave); a button that is held down with Enter is pressed once
ON(() => window, 'keydown', e => { HEB.eat = false; hebPeekClose(); const t = e.composedPath()[0]; if (e.repeat && e.key === 'Enter' && ROOT && t && t.tagName === 'BUTTON' && ROOT.contains(t)) e.preventDefault(); }, {capture: true});
ON(() => document, 'visibilitychange', () => { if (document.hidden) hebFlush(); });   // \u00a7L4.1: a hidden tab may be discarded
ON(() => window, 'pagehide', hebFlush);

// 58-heb.js, part 2: event voice (\u00a7L5)
const HEBV = Object.freeze({AFTER: 500, GAP: 6000, CALL: 300, WAIT: 2000, DUCK: .25, DUCK_TC: .04, BACK: .55, BACK_TC: .15, PAD: 150});
const HEB_VO = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8', 'w9', 'w10', 'wlast', 'wnew', 'cleared', 'won', 'lost',
  'downw', 'downc', 'downe', 'digging', 'spready', 'hvystop'];                     // the 21 lines the battle speaks by itself
const VO_CD = Object.freeze({gate: 10000, dig: 10000, spready: 20000});
const VO_GROUP = Object.freeze({downw: 'gate', downc: 'gate', downe: 'gate', digging: 'dig', spready: 'spready'});
const VO_PRIO = new Set(['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8', 'w9', 'w10', 'wlast', 'wnew', 'won', 'lost']);   // HL-8
let VO = {end: -1e9, k: '', cd: {}, pend: null};  // radio-clock times (ms); reset by radioStart
function hebVoOk(g, prio) {                      // may a voice line start now?
  if (!API || !API.sayHe || !SND.on || !RAD || RAD.call || document.hidden) return false;
  const c = RAD.clock;
  if (c - RAD.closedAt < HEBV.AFTER || c < RAD.sayEnd + HEBV.AFTER) return false;   // after a call and its last clip
  if (c < VO.end + (prio ? HEBV.CALL : HEBV.GAP)) return false;                       // never over a line; routine: 6 s apart
  return !g || c >= (VO.cd[g] || -1e9);                                              // per-group cooldown
}
function hebVoPlay(k) {
  const g = VO_GROUP[k] || null;
  if (!hebVoOk(g, VO_PRIO.has(k))) return false;
  const s = API.sayHe(HEB_T[k][0], {ev: 1}); if (!s || !s.ms) return false;        // null: pack not loaded, or a device voice is speaking
  VO.end = RAD.clock + s.ms; VO.k = k; if (g) VO.cd[g] = RAD.clock + VO_CD[g];
  hebDuck(s.ms); return true;
}
function hebVo(k, early) {
  if (!HEB_T[k] || !RAD) return;
  if (early && VO.k === 'cleared' && RAD.clock < VO.end) VO.end = RAD.clock - HEBV.CALL;   // an early Next ends "\u05d4\u05b7\u05d2\u05b7\u05bc\u05dc \u05e0\u05b4\u05d2\u05b0\u05de\u05b7\u05e8"
  if (hebVoPlay(k)) { if (VO_PRIO.has(k)) VO.pend = null; return; }
  if (VO_PRIO.has(k)) VO.pend = {k, until: RAD.clock + HEBV.WAIT};                  // a priority line may wait 2 s
}
function hebVoFrame() {                          // radioFrame calls it on every frame (SPEC \u00a72.1, patch L15): no timer
  const p = VO.pend; if (!p) return;
  if (RAD.clock > p.until) { VO.pend = null; return; }
  if (hebVoPlay(p.k)) VO.pend = null;
}
function hebDuck(ms) {
  if (!AC || !MG) return;
  const t = AC.currentTime, gn = MG.gain;
  gn.cancelScheduledValues(t); gn.setValueAtTime(gn.value, t);
  gn.setTargetAtTime(HEBV.DUCK, t, HEBV.DUCK_TC); gn.setTargetAtTime(HEBV.BACK, t + (ms + HEBV.PAD) / 1000, HEBV.BACK_TC);
}

// ---- while a call is open: hide the asked word outside the radio ----
const hebStrip = s => String(s || '').normalize('NFC').replace(/\u05BE/g, ' ').replace(/[\u0591-\u05C7]/g, '')
  .replace(/[^\u05D0-\u05EA'"\u05F3\u05F4]+/g, ' ').trim();                   // letters only; maqaf = a space
function hebAsk(he) {                         // a call's commit (\u00a7L6.8, HEB-C6)
  const w = ' ' + hebStrip(he) + ' '; if (w.length < 3) return;
  for (const s of ROOT.querySelectorAll('.he'))
    if (!s.closest('#radio') && (' ' + hebStrip(s.textContent) + ' ').includes(w)) s.classList.add('ask');
}
function hebAskEnd() { for (const s of ROOT.querySelectorAll('.he.ask')) s.classList.remove('ask'); }

// ---- the list "Battle words" (\u00a7L7.3) ----
// Its groups, in the order a player looks for them. Their small headings are English, as the tip above them is.
const HEB_MEDAL = /^(m?(gold|silver|bronze)|(new|next|top)?rank|newbest|r[1-5])$/;
const HEB_GROUPS = [['Buttons and signs', 'title nav button hud label setting'], ['Cards', 'unit special'], ['Upgrades', 'upgrade fx'], ['Enemies', 'foe'],
  ['Messages', 'banner status hint line'], ['Missions and maps', 'mission order map'], ['Radio', 'radio'], ['Medals and ranks', 'medal']];
const hebGroup = k => { const d = HEB_MEDAL.test(k) ? 'medal' : HEB_T[k][3]; return HEB_GROUPS.findIndex(g => g[1].split(' ').includes(d)); };
function hebWords() {                            // #hwords.onclick (L13)
  hebVisit('words'); sfx('ui');
  let kn = {}; try { kn = API.known(HEB_GW) || {}; } catch (e) {}
  const done = new Set();
  let h = '<div class="box gw"><h2>' + hebHG('words', 'Battle words') + '</h2><p class="gwtip">' + esc(HEB_TIP) + '</p>';
  const all = Object.keys(HEB_T).map(k => [k, hebGroup(k)]).sort((a, b) => a[1] - b[1]); let grp = -1;   // sort() keeps the order inside a group
  for (const [k, g] of all) {
    const t = HEB_T[k], say = hebSayText(t), n = t[5] && t[5] !== hebSayText([t[0]]) ? say.split(' ').length : 0;   // n: the clip says only the first n words of this phrase, so the row shows only these
    if (done.has(say)) continue; done.add(say);                                   // one row per clip
    if (g !== grp) { grp = g; h += '<h3 class="gwh">' + HEB_GROUPS[g][0] + '</h3>'; }
    h += '<div class="gwr"><span><span class="ph" lang="he" dir="rtl">' + esc(say) + '</span>' +
      (t[4] && kn[t[4]] ? ' <span class="ok">\u2713 <small>learned</small></span>' : '') +
      '<br><span class="pt">' + esc(n ? t[1].split(' ').slice(0, n).join(' ') : t[1]) + '</span> \u00b7 <span class="pe">' + esc(n ? t[2].split(' {n}')[0] : t[2].replace(/\{n\}/g, 'n')) + '</span></span>' +
      (t[8] ? '' : '<button class="spk" data-say="' + esc(say) + '" aria-label="Hear it"><span aria-hidden="true">\ud83d\udd0a</span><small>hear</small></button>') + '</div>';   // t[8]: no clip (OD-7)
  }
  h += '<div class="btns"><button class="ghost" id="gwclose">' + hebHG('close', 'Close') + '</button></div></div>';
  openOv(h);                                                                      // 50-screens.js:144
  $('ov').querySelectorAll('.spk').forEach(b => b.onclick = () => { if (API && API.sayHe) API.sayHe(b.dataset.say, {any: 1}); });
  $('gwclose').onclick = () => { sfx('ui'); closeOv(); openCamp(); };            // closeOv: 50-screens.js:145; Escape does the same (41-input.js)
  $('gwclose').focus({preventScroll: true});
}

// ---- the texts the battle makes from its state (App. H.3) ----
// The small English of a name, where the Hebrew says something else than the game's own English.
const HEB_E = Object.freeze({armed: 'Armed men', drone: 'Drone', oneway: 'Exploding drone', glider: 'Exploding glider',
  uav: 'Armed drone (UAV)', heli: 'Helicopter (Apache)', plane: 'Plane (air strike)', m8: 'No Way Back',
  beltbox: 'Ammo box', bunker: 'Bunker', camo: 'Camouflage', heavy: 'Heavy shells', dronekill: 'Drone hunter', trophy: 'Trophy (Windbreaker)',
  barak: 'Barak (lightning)', stronger: 'Stronger', faster: 'Faster', farther: 'Farther', dronestoo: 'Drones too', shield: 'Shield'});
const hebEn = o => HEB_E[o.h] || o.name || o.label;                            // a card, enemy, special, map, mission or upgrade
const hebName = (o, k) => hebW(k || o.h, null, hebEn(o), o.line);               // its name alone; a peek also shows its line
const HEB_GATE = Object.freeze({W: 'west', C: 'middle', E: 'east'});
const HEB_GATEN = Object.freeze({W: 'West gate', C: 'Middle gate', E: 'East gate'});
const HEB_ORD = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth'];
const hebHint = (k, en) => hebHG(k, en, null, hebI());                          // one hint line: the Hebrew, then its small English
const hebNameLine = o => hebName(o) + hebG(o.h, hebEn(o) + ': ' + o.line, hebI());   // a card or an enemy in the hint line: its name, then what it does
function hebNotYet(sp, en) {                     // a special that is not ready: "[its name]: not yet"
  const ks = sp.h + ' notyet', e = hebEn(sp) + en;
  return hebJ(ks, hebH(sp.h) + ': ' + hebH('notyet'), e) + hebG(ks, e, hebI());
}
function hebAim(s) {                            // a special is ready to fire: which one, and what to do now
  if (!s) return hebHint('target', 'Tap enemies in the open to fire.');
  const sp = SPECIALS[s.id], ks = sp.h + ' target', e = hebEn(sp);
  const en = e + ': tap enemies in the open to fire.'; return hebJ(ks, hebH(sp.h) + ': ' + hebH('target'), en) + hebG(ks, en, hebI());
}
function hebCancel(sp) {                        // a tap that cannot fire: how to go on, how to get out
  const ks = 'target cancel ' + sp.h, e = 'Mark a target \u00b7 To cancel, tap ' + hebEn(sp);
  return hebJ(ks, hebH('target') + ' \u00b7 ' + hebH('cancel') + ': ' + hebH(sp.h), e) + hebG(ks, e, hebI());
}
function hebHelpTxt() {                         // the setting's button: how much English there is (\u00a7L4.3); its English never fades
  const k = {fade: 'slowly', on: 'always', off: 'no'}[HEB.help], e = 'English: ' + {fade: 'little by little', on: 'always', off: 'no'}[HEB.help];
  return hebJ('english ' + k, hebH('english') + ': ' + hebH(k), e) + hebG('english ' + k, e, {a: 1});
}
function hebSound() {                           // the pause box's sound button
  const k = SND.on ? 'yes' : 'no', e = 'Sounds: ' + k;
  return hebJ('sounds ' + k, hebH('sounds') + ': ' + hebH(k), e) + hebG('sounds ' + k, e);
}
function hebBest(n) {                           // Hold the Line: the record of a map
  const ks = 'best ' + hebK('wavesn', n), e = 'Record: ' + n + ' wave' + (n === 1 ? '' : 's');
  return hebJ(ks, hebH('best') + ': ' + hebH(hebK('wavesn', n), n), e) + hebG(ks, e);
}
const hebWaveKey = () => !G.endless && G.wave === G.nWaves - 1 ? 'wlast' : G.wave < 10 ? 'w' + (G.wave + 1) : 'wnew';
function hebWave() {                            // the banner of the wave that starts
  const k = hebWaveKey();
  return hebB(k, k === 'wlast' ? 'Last wave' : k === 'wnew' ? 'New wave' : HEB_ORD[G.wave] + ' wave' + (G.endless ? '' : ' (' + (G.wave + 1) + ' of ' + G.nWaves + ')'));
}
/* === 60-radio.js === */
/* ============================================================================================================
   The radio (notes/battle/SPEC.md 7.10 H11; sections 2, 4.2-4.3 and 6.4). Built in three steps:
   - A-B2 (this file's core): the RC constants, the radio clock (2.1), the safe moment (2.2), opening a call (2.3),
     the panel (3.1), the audio of a call (2.13: squelch, ducking, the opening clip at +150 ms, replay, the clip
     token of 2.7), the close of an answered call (2.8, radioFinish) and the cancel (2.12, verbatim). radioPick and
     radioAfter are 4.3 verbatim and kindsFor is the table of 2.5, because opening a call needs them; their tests
     (T34, T35, T37b) belong to A-B3 and A-B4.
   - A-B3: answers (radioAnswer), time limits (radioDeadline, radioTimer, radioTimeUp), tap guard, ticks and bar,
     feedback and the memory card (radioCard, radioGotIt), rewards (radioBoost, radioRun), and the call keys of
     radioKey (1-3, Enter/Space on the card; the memory card's T28 needs Enter).
   - A-B4: away (radioTimeUp, 2.10), the voice-dead card (radioDead, 2.11), lesson 10 (H9 in 51-tutorial.js; its
     watchdog in radioFrame, 2.15), the keys' tests (2.16), the fit rule (radioFit, 3.4), the briefing block
     (radioBriefHtml, 1.5) and the result block (radioResult, 6.4).
   Contracts the patched TD files rely on (keep them):
   - function declarations, not consts: the test build's hook may replace any of them;
   - RAD, RADIO_OFF and SUP_FORCE are `let` (tests flip them through the hook; unmount sets RAD = null);
   - radioBriefHtml(BR) returns the whole briefing block HTML ('' for none). BR is API.deck({gw}) read once per
     briefing (50-screens.js). Its one offer button, if any, has id "bcheck" (rescue round) or "blearn" (learn
     round); 50-screens.js wires their clicks to API.close({next, mission, endless}) (H7);
   - radioResult() returns the result's radio block HTML ('' for none), inserted before the result buttons;
     every "Practice these" chip is <button class="rchip" data-id="WORD_ID">, and 50-screens.js wires its click to
     API.say(id, false) (H7);
   - #radio (empty, hidden) is appended to #tray by buildHud (H5); #rveil (hidden) is the last child of #stage
     (H10, static: buildHud does not rebuild it);
   - radioCancel() and radioHide() run at any moment: G may be null, RAD may be null, and after unmount $() is null;
   - frame-driven only: no timers (the build fails on them). Every call time is on the radio clock (RAD.clock).
   ============================================================================================================ */
// A call every 14 s of wave time, the first after 8 (SPEC 2.17 says 20 and 10): the owner asked for more Hebrew, and that is a third more
// questions. The refill is slower for it (SUP_RADIO 6 in SPEC, 5.75 since X56), so the battle stays as hard: more supply comes from answers (X78).
const RC = {FIRST: 8, EVERY: 14, OVERDUE: 15, QUIET_MS: 8000, IDLE_MS: 1000, WT_MIN: 3, HIT_GAP: 4, LAST_FOES: 5,
  SLIDE_MS: 120, GUARD_MS: 400, SQUELCH_MS: 150, DUCK: .12, DUCK_TC: .04, BACK: .55, BACK_TC: .15, DUCK_PAD: 150,
  MS_FALLBACK: 1200, RED: .35, FRAME_MAX: 100, HEAR_MS: 8000, READ_MS: 10000, CAP_MS: 20000, FLASH_MS: 900,
  RIGHT_MIN: 900, RIGHT_MAX: 2500, CARD_MS: 8000, DEAD_MS: 4000, MAXASK: 3, PRELOAD: 12, PRELOAD_STEP: 2, PAY: 2,
  RUN: 3, RUN_CD: 10, OVER_CD: 4, SUP_RADIO: 6.5, SUP_BASE: 5, SLOW_TAP_MS: 4000, REASK: [3, 4, 6], LESSON_FIRST: 3,
  HEB_MS: 12000, HHEB_MS: 10000};   // three Hebrew words take longer to read than three English ones: 2 s more than READ_MS and HEAR_MS (SPEC-HEB 6.3)
let RAD = null;          // this battle's radio (radioStart); null outside a battle and after unmount
let RADIO_OFF = false;   // tests only (through the hook)
let SUP_FORCE = 0;       // tests only (through the hook)
// These strings are the small English; their Hebrew is in HEB_T (SPEC-HEB 6). HB L15
const R_INTRO = 'Radio call. Tap what the word means. Right answers send +2 supply.';   // SPEC 2.15; the first call ever: it never fades
const R_HEAD = {hear: ['rhear', 'What does it mean?'], pic: ['rpic', 'Which picture?'], say: ['rsay', 'How do you say it?'],   // SPEC 2.4: a kind's head line, [the Hebrew's key, its English]
  heb: ['rheb', 'How do you write it?'], hheb: ['rhheb', 'Which word?']};   // the two kinds with Hebrew answers: heb shows the meaning, hheb says the word
const rVoice = k => k === 'hear' || k === 'pic' || k === 'hheb';   // the question is the clip itself: it needs a voice, and its time runs from the clip's end
const rAfter = k => k === 'say' || k === 'heb';                    // the word would give the answer away: its clip plays after the answer
const R_AWAY = 'Away? Battle paused.';                       // SPEC 2.10
const R_DEAD = 'No sound right now. Here is the word.';      // SPEC 2.11
const R_TESTS = 'The radio tests your Hebrew words. Right answers send +2 supply.';   // SPEC 1.5
const R_REP = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3.2L11 3.6v12.8L6.2 12.5H3z"/><path d="M13.4 6.6a4.6 4.6 0 0 1 0 6.8l-1.1-1.1a3 3 0 0 0 0-4.6zM15.6 4.4a7.7 7.7 0 0 1 0 11.2l-1.1-1.1a6.1 6.1 0 0 0 0-9z"/></svg>';

// Supply refill period in seconds (SPEC 2.14). With the radio off, quiet or idle this is RC.SUP_BASE (5).
function supEvery() { return SUP_FORCE || (G && G.opt.mod === 'dry' ? FUN.DRY : RAD && RAD.live && G && G.opt.mission !== 0 ? RC.SUP_RADIO : RC.SUP_BASE); }   /* HB H16: Short supply (SPEC-FUN 7.2) */

// Battle start (SPEC 4.2), called by begin() right after newBattle.
function radioStart() {
  const d = API ? API.deck({gw: HEB_GW}) : null, ok = d && typeof d === 'object' && Array.isArray(d.items);   // gw: the battle's own words, so that some of them come up as questions (SPEC-HEB 7.1)
  RAD = {live: false, deck: [], n: 0, cidSeq: RAD ? RAD.cidSeq : 0, next: RC.FIRST, call: null, lastId: null, front: null,
    quiet: 0, lastNow: null, clock: 0, lastPtr: -1e9, right: 0, asked: 0, pay: RC.PAY, combo: 0, ups: 0,   /* HB H16: pay, combo (SPEC-FUN 3.3, 4) */
    missed: [], voiceDead: false, closedAt: -1e9, sayEnd: -1e9,   // the last call's close, and the end of the radio's last clip (SPEC-HEB 5.3)
    alt: 0, intro: false, quietDue: false, rng: mkRng(((G ? G.seed : 0) ^ 0x5a17) >>> 0)};
  VO = {end: -1e9, k: '', cd: {}, pend: null};   // the voice lines of 58-heb.js run on this clock
  if (!ok) { funStart(); return; }   // no API (or a broken deck): the radio stays off, the battle plays as the TD. HB H16: funStart on every begin (X64)
  RAD.deck = d.items.map((x, i) => Object.assign({}, x, {ord: i, asks: 0, stage: 'first', at: null, lastKind: null, lastN: -99, must: [], gone: false}));
  RAD.live = !RADIO_OFF && !d.quiet && RAD.deck.length >= 3;
  RAD.quietDue = !!d.quiet && d.due > 0;
  const b = API.bt();
  RAD.intro = !(b && b.tut && b.tut.radio);
  if (RAD.live) { const pre = RAD.deck.slice(0, RC.PRELOAD); pre.forEach(x => { x.pre = true; }); API.preload(pre.map(x => x.id)); }
  funStart();   /* HB H16: the fun layer's battle state (SPEC-FUN 3.3) */
}
// Lesson 10 waits for a radio call (SPEC 2.15; the lesson itself is H9, A-B4).
function radioLesson() { return !!(TUT.on && TUT.step === 10 && TUT.wait === 'rans'); }
// Each wave start (H4 in startWave): the first call is due at 10 s of wave time, 3 s while lesson 10 waits.
function radioWave() { if (RAD) RAD.next = radioLesson() ? RC.LESSON_FIRST : RC.FIRST; }
// Rule 6 of SPEC 2.2: the last wave of a mission with LAST_FOES or fewer enemies left (not yet spawned + alive).
function radioLastFew() {
  if (!G || !G.M || G.wave !== G.nWaves - 1) return false;
  let n = 0;
  for (const f of G.foes) if (!f.dead) n++;
  for (const e of G.queue) n += e.kind === 'foe' ? (e.n || 1) : e.kind === 'air' ? 1 : 0;
  return n <= RC.LAST_FOES;
}
// Overdue (SPEC 2.1): a due call waiting 15 s of wave time is forced (rules 10 and 11 skipped).
function radioOverdue() { return !!(RAD && G && G.inWave && G.wt - RAD.next >= RC.OVERDUE); }
// The safe moment (SPEC 2.2): every rule holds. Rules 10 and 11 are skipped when the call is overdue.
function radioSafe(early) {   /* HB H16: early = the rules other than 12 (the early order, SPEC-FUN 2.1) */
  if (!RAD || !RAD.live || RAD.call) return false;                                     // 1 (and no call open)
  if (!G || G.over || G.result || G.paused || G.hold) return false;                    // 2
  if (document.hidden) return false;                                                    // 3
  if (!G.inWave || G.wt < RC.WT_MIN) return false;                                      // 4
  if (G.t - G.hitT < RC.HIT_GAP) return false;                                          // 5
  if (radioLastFew()) return false;                                                     // 6
  if (TUT.on && !radioLesson()) return false;                                           // 7
  const ov = $('ov'); if (!ov || !ov.hidden) return false;                              // 8
  if (RAD.quiet < RC.QUIET_MS) return false;                                            // 9
  if (FUNS && RAD.clock < FUNS.warnEnd) return false;                                   // 13: HQ's heavy warning (SPEC-FUN 8.2) HB H16
  if (RAD.clock < VO.end + HEBV.CALL) return false;                                     // 14: a voice line or a peeked word still sounds (SPEC-HEB 5.3)
  if (!early && G.wt < RAD.next) return false;                                          // 12: due
  if (!early && radioOverdue()) return true;                                                      // forced: 10, 11 skipped
  if (IN.drag || IN.sp || IN.f || G.aim || G.place || G.sel) return false;              // 10
  return RAD.clock - RAD.lastPtr >= RC.IDLE_MS;                                         // 11
}

// The radio clock (SPEC 2.1): real time, at most FRAME_MAX per frame, quiet time only while the battle runs.
// Called by frame() on every frame, paused and held ones included (H8).
function radioFrame(now) {
  if (!RAD) return;
  const d = RAD.lastNow == null ? 0 : Math.min(RC.FRAME_MAX, Math.max(0, now - RAD.lastNow));
  RAD.lastNow = now; RAD.clock += d;
  if (G && !G.paused && !G.hold && !document.hidden) RAD.quiet += d;
  hebVoFrame();   // a voice line that waits for its moment (SPEC-HEB 5.3)
  if (RAD.call) { const c = RAD.call; if (c.ord) hqFrame(c); radioTick(c); if (RAD) funReady(); return; }   /* HB H16: the points follow the canvas, the held duck */
  // SPEC 2.15: lesson 10 never waits for a call that cannot come (the radio idle or off, or the last few enemies)
  if (G && radioLesson() && (!RAD.live || radioLastFew())) { tutNext(); return; }
  if (G && radioEarly()) return;   /* HB H16: an early order (SPEC-FUN 2.1) */
  funReady();   /* HB H16: SPEC-FUN 3.3 */
  if (G && radioSafe()) radioOpen(radioOverdue());
}
// HB H16 (SPEC-FUN 2.1): while the meter is full, an order may open once a second from FUN.EARLY s of wave time before
// the call is due, at a frame where every other safe rule holds. A failed try changes nothing but the next try's time.
function radioEarly() {
  if (!(FUNS && FUNS.on && FUNS.bars >= FUNS.fill && G.wt < RAD.next && G.wt >= RAD.next - FUN.EARLY && RAD.clock >= FUNS.tryAt)) return false;
  if (!radioSafe(true) || RAD.intro || (RAD.front && !RAD.front.order)) return false;
  FUNS.tryAt = RAD.clock + FUN.TRY_MS;
  return orderOpen(true);
}
// An open call, each frame: the opening clip 150 ms after opening (SPEC 2.3 step 5); then, unanswered, the time limit,
// ticks and bar (2.7); answered, the end of the feedback flash and of the memory card (2.8).
function radioTick(c) {
  if (c.clipAt != null && RAD.clock - c.t0 >= c.clipAt) { c.clipAt = null; if (c.ord) hqOpenLine(c); else radioClip(c); }   /* HB H16 */
  if (!RAD || RAD.call !== c) return;
  if (!c.answered) { radioTimer(c); return; }
  if (c.closeAt != null && RAD.clock >= c.closeAt) {
    c.closeAt = null;
    if (c.next === 'card') { if (c.ord) hqCard(c); else radioCard(c); }   /* HB H16 */
    else if (c.next === 'away') { radioFinish(c); if (G) openPause(hebHG('paused', R_AWAY, null, {a: 1})); }   // SPEC 2.10: no card, the pause box
    else radioFinish(c);
    return;
  }
  if (c.phase === 'card') { const b = $('radio') && $('radio').querySelector('.rgbar i'); if (b) b.style.width = radioPct((c.cardEnd - RAD.clock) / (c.cardMs || RC.CARD_MS)); }   /* HB H16: an order's own card length */
}
const radioPct = f => (100 * Math.max(0, Math.min(1, f))).toFixed(2) + '%';
// The deadline of an unanswered call on the radio clock (SPEC 2.7): hear and pic 8 s after the clip ends, hheb 10 s; read and say
// 10 s after the answers go live, heb 12 s; each replay adds its clip's ms; never more than CAP_MS after opening. The first call
// ever has none (null).
function radioDeadline(c) {
  if (c.ord) return hqDeadline(c);   /* HB H16 (SPEC-FUN 2.8) */
  if (c.intro) return null;
  const base = c.clipEnd != null ? c.clipEnd + (c.kind === 'hheb' ? RC.HHEB_MS : RC.HEAR_MS) : c.live + (c.kind === 'heb' ? RC.HEB_MS : RC.READ_MS);
  return Math.min(c.t0 + RC.CAP_MS, base + c.rep);
}
// Each frame of an unanswered call: time's up at the deadline; a tick at 2 s and at 1 s left; the bar drains to the
// deadline, red under RC.RED left.
function radioTimer(c) {
  const dl = radioDeadline(c); if (dl == null) return;
  const rem = dl - RAD.clock;
  if (rem <= 0) { radioTimeUp(c); return; }
  const tk = rem <= 1000 ? 2 : rem <= 2000 ? 1 : 0;   // a replay that moves the deadline back re-arms the ticks
  if (tk > c.tk) sfx('tick');
  c.tk = tk;
  const bar = $('radio') && $('radio').querySelector('.rbar'); if (!bar) return;
  const f = rem / Math.max(1, dl - c.live), red = f < RC.RED;
  bar.firstChild.style.width = radioPct(f);
  if (red !== bar.classList.contains('red')) bar.classList.toggle('red', red);
}

// The next call (SPEC 4.3, verbatim). RAD.n counts calls already opened in this mission, so the call being picked is
// number RAD.n+1. Returns null only after setting RAD.live = false: the radio is never live with nothing to ask (2.9).
function radioPick() {
  const last = RAD.lastId, ok = it => !it.gone && it.asks < RC.MAXASK && it.id !== last;              // askable
  if (RAD.front) { const f = RAD.front; RAD.front = null; if (ok(f.it)) return f.order ? {it: f.it, kinds: kindsFor(f.it, f.it.stage), must: f.must} : f; }   // 1. cancelled word (HB H16: an order that could not open again is asked as a normal call)
  const sched = RAD.deck.filter(it => it.at != null && ok(it)).sort((a, b) => a.at - b.at || a.ord - b.ord);
  const re = it => ({it, kinds: kindsFor(it, it.stage), must: it.stage === 're1' ? it.must : []});
  if (sched.length && sched[0].at <= RAD.n + 1) return re(sched[0]);                                    // 2. due re-ask or confirm
  const nx = RAD.deck.find(it => it.asks === 0 && ok(it));
  if (nx) return {it: nx, kinds: kindsFor(nx, 'first'), must: []};                                     // 3. next new word
  const rc = RAD.deck.filter(it => it.at == null && ok(it)).sort((a, b) => a.asks - b.asks || a.lastN - b.lastN);
  if (rc.length) { rc[0].stage = 'recycle'; return {it: rc[0], kinds: kindsFor(rc[0], 'recycle'), must: []}; }   // 4. recycle
  if (sched.length) return re(sched[0]);                                                                // 5. early
  RAD.live = false;                                                                                     // 6. idle
  return null;
}
// Which kinds, as an ordered fallback list for API.ask (SPEC 2.5, with SPEC-HEB 6.5's table: a new or weak word is met by its
// meaning, a word that was right or is known is read in Hebrew letters). RAD.alt flips on every tier-5 first ask and recycle.
function kindsFor(it, stage) {
  const l = kindsOf(it, stage);
  return API && API.sayHe ? l : [...new Set(l.filter(k => k !== 'heb' && k !== 'hheb').concat('read'))];   // an app page from before the two Hebrew kinds does not know them
}
function kindsOf(it, stage) {
  if (RAD.intro) return ['read'];
  const S = !!it.snd && !RAD.voiceDead, k = it.lastKind, hr = S ? ['hear', 'read'] : ['read'];
  const alt = () => { RAD.alt ^= 1; return RAD.alt ? ['heb', 'say', 'read'] : S ? ['hheb', 'hear', 'read'] : ['read', 'heb']; };
  if (stage === 'first') return it.tier <= 3 ? (S ? (it.pic ? ['pic', 'hear', 'read'] : ['hear', 'read']) : ['read'])
    : it.tier === 4 ? (S ? ['hheb', 'hear', 'read'] : ['heb', 'read']) : alt();
  if (stage === 're1') { if (k === 'mark') return S ? ['pic', 'read'] : ['read'];   /* HB H16 (SPEC-FUN 2.11) */
    if (k === 'hheb') return hr;                                                   // after a miss the same word comes back easier: with English answers
    return !k || k === 'read' || k === 'heb' || (rVoice(k) && !S) ? ['read'] : [k, 'read']; }
  if (stage === 're2') return it.pic && S && k !== 'pic' ? ['pic', 'read'] : ['read'];
  if (stage === 'confirm') return k === 'mark' ? ['say', 'read'] : k === 'hear' || k === 'pic' || k === 'read' ? ['heb', 'say', 'read'] : hr;
  return alt();   // recycle
}
// Does a read call show how the word is said? Yes for a new or weak word and after a miss; a stronger word is read from its letters (SPEC-HEB 6.6).
const trShown = (it, stage) => RAD.intro || stage === 're1' || stage === 're2' || it.tier <= 3;

// Opening a call (SPEC 2.3), in one frame. forced: the call is overdue (2.2).
function radioOpen(forced) {
  if (!RAD || !G || !API) return false;
  if (FUNS && FUNS.on && FUNS.bars >= FUNS.fill && !RAD.intro && !(RAD.front && !RAD.front.order) && orderOpen()) return true;   /* HB H16 (SPEC-FUN 2.1) */
  for (let k = 0; k < 2; k++) {
    const p = radioPick(); if (!p) return false;                                 // 1. the radio has just gone idle
    const q = radioFit(p, API.ask(p.it.id, p.kinds, p.must, []));               // 1. ask; 2. render and fit
    if (!q) { p.it.gone = true; continue; }                                      // dropped for this mission: pick again
    RAD.n++;                                                                     // 3. commit
    const prio = !!FUNS && RAD.n === FUNS.prioN && !RAD.intro; if (FUNS && RAD.n === FUNS.prioN && RAD.intro) FUNS.prioN++;   /* HB H16: the priority call (SPEC-FUN 6.2) */
    const t0 = RAD.clock, clip = !rAfter(q.kind), ms = q.ms > 0 ? q.ms : RC.MS_FALLBACK;
    const c = RAD.call = {it: p.it, kinds: p.kinds, must: p.must, q, kind: q.kind, n: RAD.n, cid: ++RAD.cidSeq, t0, live: t0 + RC.SLIDE_MS,
      saySeq: 0, answered: false, outcome: null, pick: null, dead: false, intro: RAD.intro, forced: !!forced,
      clipAt: clip ? RC.SQUELCH_MS : null, clipEnd: rVoice(q.kind) ? t0 + RC.SQUELCH_MS + ms : null, lastRep: -1e9,
      curEnd: null, rep: 0, tk: 0, phase: 'ask', closeAt: null, next: null, cardEnd: null, prio};
    G.hold = true; simAcc = 0;
    if (forced) { IN.drag = IN.sp = IN.f = null; G.aim = G.place = G.sel = null; hideGhost(); slowWhileAiming(false); }
    const v = $('rveil'); if (v) v.hidden = false;
    const tr = $('tray'); if (tr) tr.classList.add('rad');
    radioHush(q.he);
    if (clip) RAD.sayEnd = Math.max(RAD.sayEnd, t0 + RC.SQUELCH_MS + ms);
    sfx('squelch');                                                              // 4. squelch
    duck(clip ? ms : 0, RC.SQUELCH_MS);                                          // 5. the duck starts with the call
    RAD.next = G.wt + RC.EVERY;                                                  // 6.
    return true;
  }
  RAD.next = G.wt + RC.EVERY;                                                    // two words dropped: nothing opens
  return false;
}
// SPEC 2.3 step 2 and the fit rule of SPEC 3.4: render the panel and check the text fits, in one synchronous block
// (layout is read, nothing is painted in between). Overflowing answers get class sm (13 px) and are measured again.
// A distractor that still overflows: ask again for the same kind with it in avoid. The right answer itself: ask again
// with the remaining kinds. At most 2 re-asks; returns the question that fits, or null (the panel removed; the word
// is then handled like a null ask: gone for this mission, no flag, no pay, RAD.n and RAD.front untouched).
function radioFit(p, q) {
  let kinds = p.kinds.slice(), avoid = [];
  for (let re = 0; q; re++) {
    if (!radioRender(p, q)) break;
    const bad = radioOverflow(q);
    if (!bad) return q;
    if (re >= 2 || !API) break;
    avoid = avoid.concat(bad.ids.filter(id => !avoid.includes(id)));
    if (bad.right) { kinds = kinds.slice(kinds.indexOf(q.kind) + 1); q = kinds.length ? API.ask(p.it.id, kinds, p.must, avoid) : null; }
    else q = API.ask(p.it.id, [q.kind], p.must, avoid);
  }
  radioHide();
  return null;
}
// Which rendered answers overflow (SPEC 3.4 step 1): the button scrolls (height or width), or its label, or the word
// under a picture, takes more than 2 lines (counted with the line's own height: a Hebrew line is taller for its size). Overflowing ones get sm and are measured again. Returns
// null when every answer fits, else {right: the right answer still overflows, ids: the distractors that still do}.
function radioOverflow(q) {
  const pn = $('radio'); if (!pn) return null;
  const over = b => {
    return b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1 ||
      [...b.children].some(s => { const y = getComputedStyle(s); return Math.round(s.offsetHeight / (parseFloat(y.lineHeight) || 1.2 * (parseFloat(y.fontSize) || 15))) > 2; });
  };
  const bs = [...pn.querySelectorAll('.rb')];
  let out = bs.filter(over);
  if (!out.length) return null;
  out.forEach(b => b.classList.add('sm'));
  out = out.filter(over);
  if (!out.length) return null;
  const o = b => q.opts[+b.dataset.i] || {};
  return {right: out.some(b => o(b).right), ids: out.filter(b => !o(b).right).map(b => o(b).id).filter(Boolean)};
}
// The panel (SPEC 3.1). Every string is the app's plain text, escaped here.
function radioRender(p, q) {
  const pn = $('radio');
  if (!pn || !q || !Array.isArray(q.opts) || q.opts.length !== 3) return false;
  const k = q.kind, he = '<div class="rhe" dir="rtl" lang="he">' + esc(q.he) + '</div>';
  let head;
  const hd = R_HEAD[k], hw = k === 'heb' || k === 'hheb';   // hw: the answers are Hebrew words
  if (k === 'read') head = he + (trShown(p.it, p.it.stage) ? '<div class="rtr">' + esc(q.tr) + '</div>' : '');
  else if (k === 'say') head = '<div>' + hebJ(hd[0], hebH(hd[0]) + '?', hd[1]) + hebG(hd[0], hd[1], {i: 1}) + '</div>';
  else head = !hd ? '' : hw && k === 'heb' ? '<div>' + hebHG(hd[0], hd[1], null, {i: 1}) + '</div>' : hebHG(hd[0], hd[1]);
  if (rAfter(k)) head += '<div class="rmean">' + (q.emoji ? esc(q.emoji) + ' ' : '') + esc(q.mean) + '</div>';
  pn.setAttribute('role', 'dialog'); pn.setAttribute('aria-label', 'Radio call'); pn.dataset.w = p.it.id;
  const prio = !RAD.intro && !!FUNS && RAD.n + 1 === FUNS.prioN;   /* HB H16: the call about to open is the priority call */
  pn.classList.remove('hqc'); pn.style.maxHeight = '';
  pn.innerHTML = (RAD.intro ? '<p class="rintro">\ud83d\udcfb ' + hebHG('rcall', R_INTRO, null, {i: 1, a: 1}) + '</p>' : prio ? '<p class="rintro">\u26a1 ' + hebHG('prio', FUN_TXT.PRIO, null, {i: 1}) + '</p>' : '') +
    '<div class="rh"><div class="rq">' + head + '</div><button class="ib" id="rrep" aria-label="Hear it again"' + (rAfter(k) ? ' hidden' : '') + '>' + R_REP + '</button></div>' +
    '<div class="rt">' + (RAD.intro ? '' : '<div class="rbar"><i style="width:100%"></i></div>') + '</div>' +
    '<div class="ra">' + q.opts.map((o, i) => '<button class="rb' + (k === 'pic' ? ' em' : hw ? ' hw' : '') + '"' + (hw ? ' lang="he" dir="rtl"' : '') + ' data-i="' + i + '" data-id="' + esc(o.id) + '"><span>' + esc(o.label) + '</span>' + (o.word ? '<small>' + esc(o.word) + '</small>' : '') + '</button>').join('') + '</div>';   // word: the English under a picture
  pn.hidden = false;
  pn.querySelectorAll('.rb').forEach((b, i) => { b.onclick = () => radioAnswer(i); });
  const rep = $('rrep'); if (rep) rep.onclick = () => radioReplay();
  return true;
}

// ---------- audio in a call (SPEC 2.7 token rule, 2.11, 2.13) ----------
// Every clip goes through API.say (the app's one studio element; the battle never makes its own). watch: this clip
// has a done handler (the opening clip and the replays of an unanswered hear, pic or read call only).
function radioSay(c, slow, watch) {
  if (!API) return null;
  const r = API.say(c.q.id, !!slow) || {}, tok = {mid: MID, cid: c.cid, seq: ++c.saySeq};
  if (watch && r.done && typeof r.done.then === 'function') r.done.then(v => radioDone(tok, v), () => radioDone(tok, false));
  const ms = r.ms > 0 ? r.ms : RC.MS_FALLBACK; RAD.sayEnd = Math.max(RAD.sayEnd, RAD.clock + ms);
  return {ms, studio: r.studio === true};
}
// A clip's result. A late one (another call, a closed call, an unmounted battle, a newer clip) is ignored.
function radioDone(tok, v) {
  if (!ROOT || tok.mid !== MID || !RAD || !RAD.call || RAD.call.cid !== tok.cid || tok.seq !== RAD.call.saySeq || RAD.call.answered) return;
  try {
    const c = RAD.call;
    if (v === true) {   // the current clip ended now: hear and pic move the clip end (and so the deadline) by how late it was
      if (c.clipEnd != null && c.curEnd != null && RAD.clock > c.curEnd) c.clipEnd += RAD.clock - c.curEnd;
      c.curEnd = RAD.clock;
    }
    else radioDead(c);
  } catch (e) { if (API) API.fail(e); }
}
// The opening clip, 150 ms after opening (frame-driven) for hear, pic and read. The duck already runs (radioOpen);
// it is scheduled again only when the clip is not the length the question said.
function radioClip(c) {
  const r = radioSay(c, false, true); if (!r) return;
  if (r.ms !== (c.q.ms > 0 ? c.q.ms : RC.MS_FALLBACK)) duck(r.ms, 0);
  if (c.clipEnd != null) c.clipEnd = Math.max(c.clipEnd, RAD.clock + r.ms);
  c.curEnd = RAD.clock + r.ms;
  if (!r.studio && rVoice(c.kind)) radioDead(c);   // SPEC 2.11: decided at once
}
// The replay button (44 x 44, "Hear it again"): a second tap within SLOW_TAP_MS plays slow. API.say runs inside the
// click, before anything else (F6). Hidden on a say or heb call until it is answered.
function radioReplay() {
  const c = RAD && RAD.call; if (!c || !G) return;
  if (rAfter(c.kind) && !c.answered) return;
  const slow = RAD.clock - c.lastRep < RC.SLOW_TAP_MS; c.lastRep = RAD.clock;
  const watch = !c.answered && !rAfter(c.kind), r = radioSay(c, slow, watch); if (!r) return;
  duck(r.ms, 0);                                                                 // a new clip re-runs the duck
  if (!c.answered) { c.rep += r.ms; c.curEnd = RAD.clock + r.ms; }             // SPEC 2.7: a replay adds its ms (capped)
  if (watch && !r.studio && rVoice(c.kind)) radioDead(c);
}
// A dead voice (SPEC 2.11): the rest of this mission uses read, say and heb only. On a read call that is all. An unanswered
// hear or pic call shows the word instead ("No sound right now. Here is the word.", the Hebrew, "tr \u00b7 meaning", Got
// it) and closes after DEAD_MS: no right, no miss, no pay, not counted in "Radio: r of a", not an ask (the word keeps
// its stage and may come back in a text kind), and neither the 3-in-a-row nor the away counter changes.
function radioDead(c) {
  RAD.voiceDead = true;
  if (!c || RAD.call !== c || c.answered || !rVoice(c.kind)) return;
  c.answered = true; c.dead = true; c.outcome = null; c.phase = 'card';
  c.cardEnd = RAD.clock + RC.DEAD_MS; c.closeAt = c.cardEnd; c.next = 'close';
  unduck();
  const pn = $('radio'); if (!pn) return;
  const q = c.q;
  pn.innerHTML = '<div class="rcard rdead"><p class="rs" role="status">' + hebHG('nosound', R_DEAD) + '</p>' +
    '<div class="rh"><div class="rq"><div class="rhe" dir="rtl" lang="he">' + esc(q.he) + '</div></div></div>' +
    '<p class="rtm">' + esc(q.tr) + ' \u00b7 ' + esc(q.mean) + '</p><button class="go" id="rgot">' + radioGotTxt() + '</button></div>';
  const got = $('rgot'); if (got) got.onclick = () => radioGotIt();
}

// ---------- answers, feedback, rewards (SPEC 2.7, 2.8, 2.14) ----------
// An answer: option i (0-2) of the open call, from a tap on .rb or keys 1-3. Ignored until the answers are live and the
// tap guard has passed (GUARD_MS after live), and once the call has an outcome. Returns true when it counted.
function radioAnswer(i) {
  const c = RAD && RAD.call;
  if (!c || !G || c.answered || c.phase !== 'ask') return false;
  if (RAD.clock < c.live + RC.GUARD_MS) return false;                            // slide-in and tap guard
  const o = c.q.opts[i]; if (!o) return false;
  if (c.ord) return hqAnswer(c, i, o);   /* HB H16: an order's point (SPEC-FUN 2.9) */
  // F6: the say clip is the first thing the click does (API.say plays on the shared studio element, no await before)
  const r = o.right && rAfter(c.kind) ? radioSay(c, false, false) : null;
  c.answered = true; c.phase = 'flash'; RAD.asked++; RAD.ups = 0;
  if (o.right) {
    c.outcome = 'right'; RAD.right++;
    const pay = c.prio ? FUN.PRIO.PAY : RAD.pay, before = G.sup, full = before >= SUP_MAX;   /* HB H16: RAD.pay, the priority pay */
    addSup(pay);
    let sooner = false;
    const over = before + pay - SUP_MAX;                                          // C16: points over the cap
    if (over > 0 && radioBoost(RC.OVER_CD * over)) sooner = true;
    if (funCombo(true)) sooner = true;                                            // C15 as the combo (SPEC-FUN 4) HB H16
    funBar(c.prio);                                                               // the HQ meter (SPEC-FUN 2.1) HB H16
    radioMark(c, i);
    radioShow(c, true);                                                           // the word revealed
    if (r) { const rep = $('rrep'); if (rep) rep.hidden = false; duck(r.ms, 0); }
    const e = (full ? 'Copy that. Supply full' : FUN_TXT.PAY.replace('{n}', pay)) + (sooner ? ' \u00b7 Specials sooner' : ''), ks = 'copy ' + (full ? 'supfull' : 'supply') + (sooner ? ' sooner' : '');
    radioStatus(hebJ(ks, hebH('copy') + '. ' + (full ? hebH('supfull') : '<bdi>+' + pay + '</bdi> ' + hebH('supply')) + (sooner ? ' \u00b7 ' + hebH('sooner') : ''), e) + hebG(ks, e, {i: 1}));
    sfx('coin');
    c.closeAt = RAD.clock + (r ? Math.min(RC.RIGHT_MAX, Math.max(RC.RIGHT_MIN, r.ms + 300)) : RC.FLASH_MS); c.next = 'close';
    if (API) API.right(c.cid, c.it.id);
  } else {
    c.outcome = 'wrong'; c.pick = o.id;
    funCombo(false); radioMissed(c);   /* HB H16 */
    radioMark(c, i); radioShow(c, false);
    radioNotQuite();
    c.closeAt = RAD.clock + RC.FLASH_MS; c.next = 'card';
    if (API) API.miss(c.cid, c.it.id);
  }
  return true;
}
// Time's up (SPEC 2.7, 2.8): the right one green, "Time's up.", a miss; then the memory card. RAD.ups counts time-ups
// in a row for the away rule (2.10); any answer resets it. The second time-up in a row skips the card: after the
// flash the call closes and the pause box opens with "Away? Battle paused." (both words were flagged by their miss).
function radioTimeUp(c) {
  c = c || (RAD && RAD.call);
  if (!c || !RAD || RAD.call !== c || c.answered) return;
  c.answered = true; c.phase = 'flash'; c.outcome = 'time'; c.pick = null;
  RAD.asked++; RAD.ups++;
  funCombo(false); radioMissed(c);   /* HB H16 */
  if (c.ord) { FUNS.ordMiss++; FUNS.lastType = c.ord.type; hqMark(c, -1); } else { radioMark(c, -1); radioShow(c, false); }
  radioStatus(hebHG('timeup', 'Time\'s up.', null, {i: 1}));
  c.closeAt = RAD.clock + RC.FLASH_MS; c.next = RAD.ups >= 2 ? 'away' : 'card';
  if (API) API.miss(c.cid, c.it.id);
}
// The memory card (SPEC 2.8), 900 ms after a wrong answer or a time-up: the Hebrew and the replay, "tr \u00b7 meaning", the
// hook (hot parts bold amber), Got it with its drain bar. The word plays as it appears. Closes on Got it, Enter or
// Space, or by itself after CARD_MS.
function radioCard(c) {
  const pn = $('radio'); if (!pn) { radioFinish(c); return; }
  const q = c.q, hook = Array.isArray(q.hook) ? q.hook.filter(h => h && h.t) : [];
  c.phase = 'card'; c.cardEnd = RAD.clock + RC.CARD_MS; c.closeAt = c.cardEnd; c.next = 'close';
  pn.innerHTML = '<div class="rcard"><div class="rh"><div class="rq"><div class="rhe" dir="rtl" lang="he">' + esc(q.he) + '</div></div>' +
    '<button class="ib" id="rrep" aria-label="Hear it again">' + R_REP + '</button></div>' +
    '<p class="rtm">' + esc(q.tr) + ' \u00b7 ' + esc(q.mean) + '</p>' +
    (hook.length ? '<p class="rhook">' + hook.map(h => '<span' + (h.hot ? ' class="hot"' : '') + '>' + esc(h.t) + '</span>').join('') + '</p>' : '') +
    '<button class="go" id="rgot">' + radioGotTxt() + '</button><div class="rgbar"><i style="width:100%"></i></div></div>';
  const rep = $('rrep'); if (rep) rep.onclick = () => radioReplay();
  const got = $('rgot'); if (got) got.onclick = () => radioGotIt();
  const r = radioSay(c, false, false); if (r) duck(r.ms, 0);
}
const radioGotTxt = () => hebHG('gotit', 'Got it', null, {i: 1});
function radioGotIt() { const c = RAD && RAD.call; if (c && c.phase === 'card') radioFinish(c); }
// Each charging special (cd > 0) gets cd -= n, min 0; at 0 it is ready (SPEC 2.14). True when one changed.
function radioBoost(n) {
  let ch = false;
  if (!G || !(n > 0)) return false;
  for (const s of G.specials) if (s.cd > 0) { s.cd = Math.max(0, s.cd - n); if (s.cd === 0) s.ready = true; ch = true; }
  return ch;
}
// C15, SPEC's 3-in-a-row counter, is RAD.combo now: funCombo in 61-hq.js (SPEC-FUN 4) HB H16.
// This mission's missed words, most recent first, no repeats (the result's "Practice these", SPEC 6.4).
function radioMissed(c) {
  const id = c.it.id; RAD.missed = [id].concat(RAD.missed.filter(x => x !== id));
  (RAD.mq || (RAD.mq = {}))[id] = {he: c.q.he, mean: c.q.mean};   // what its chip shows
}
const radioEl = sel => { const p = $('radio'); return p ? p.querySelector(sel) : null; };
const radioHe = q => '<div class="rhe" dir="rtl" lang="he">' + esc(q.he) + '</div><div class="rtr">' + esc(q.tr) + '</div>';
// An answered call shows what its question hid: the Hebrew word and how it is said. hheb has the word on its buttons, so its head gets
// "tr \u00b7 meaning". After a miss only a read call's missing line comes (SPEC-HEB 6.6, 6.7): the memory card follows and shows it all.
function radioShow(c, right) {
  const rq = radioEl('.rq'); if (!rq) return;
  if (right && (c.kind === 'hear' || c.kind === 'pic')) rq.innerHTML = radioHe(c.q);
  else if (right && c.kind === 'hheb') rq.innerHTML = '<div class="rmean">' + esc(c.q.tr) + ' \u00b7 ' + esc(c.q.mean) + '</div>';
  else if ((c.kind === 'read' || (right && c.kind === 'heb')) && !rq.querySelector('.rtr')) rq.insertAdjacentHTML('beforeend', '<div class="rtr">' + esc(c.q.tr) + '</div>');
}
// The status line replaces the bar (SPEC 3.1: bar | status). h is ready HTML: the Hebrew, then its small English on the same line, which goes where the two do not fit.
function radioStatus(h) {
  const t = radioEl('.rt'); if (!t) return;
  t.innerHTML = '<span class="rs" role="status">' + h + '</span>';
  const s = t.firstChild; if (s.scrollWidth > s.clientWidth + 1) s.classList.add('nogl');
}
const radioNotQuite = () => radioStatus(hebHG('notquite', 'Not quite.', null, {i: 1}));
// While a call is open the small English outside the panel is hidden, an open word bubble goes, and the asked word shows nowhere else (SPEC-HEB 6.8).
function radioHush(he) { hebPeekClose(); hebAsk(he); const a = $('app'); if (a) a.classList.add('hcall'); }
// The right option green; the tapped wrong one (i >= 0) red.
function radioMark(c, i) {
  const p = $('radio'); if (!p) return;
  p.querySelectorAll('.rb').forEach((b, j) => {
    const o = c.q.opts[j];
    if (o && o.right) b.classList.add('ok'); else if (j === i) b.classList.add('no');
  });
}
// The one close of an answered call (SPEC 2.8). Safe with G null (radioCancel may call it after the TD cleared G).
function radioFinish(c) {
  if (!RAD || !c) return;
  if (RAD.call === c) RAD.call = null;
  if (c.ord) { hqClear(); hqLand(c); if (c.ord.first && c.outcome && API) API.btPut({tut: {order: 1}}); }   /* HB H16: the order's close and landing (SPEC-FUN 2.8, 2.9) */
  radioHide(); unduck(); RAD.quiet = 0; RAD.closedAt = RAD.clock;
  if (G) G.hold = false;
  RAD.lastId = c.it.id;
  if (!c.dead && c.outcome) radioAfter(c.it, c.kind, c.outcome, c.pick);
  if (G) ev('rans', c.it.id);
  const nx = RAD.deck.filter(it => it.asks === 0 && !it.gone && !it.pre).slice(0, RC.PRELOAD_STEP);
  if (nx.length && API) { nx.forEach(it => { it.pre = true; }); API.preload(nx.map(it => it.id)); }
  if (c.intro) { if (API) API.btPut({tut: {radio: 1}}); RAD.intro = false; }
}
// Panel and veil away. Safe after unmount ($ returns null).
function radioHide() {
  const p = $('radio'), v = $('rveil'), t = $('tray');
  if (p) { p.hidden = true; p.innerHTML = ''; delete p.dataset.w; }
  if (v) v.hidden = true;
  if (t) t.classList.remove('rad');
  const a = $('app'); if (a) { a.classList.remove('hcall'); hebAskEnd(); }   // radioHush
  if (p) { p.classList.remove('hqc'); p.style.maxHeight = ''; }   /* HB H16 */
}
// SPEC 2.12. The voice stops for an answered call too (X78): on the card of a missed order HQ's word began after the page was hidden.
function radioCancel() {
  if (!RAD) return;
  const c = RAD.call;
  if (c) {
    RAD.call = null;
    if (API) API.stop();
    if (!c.answered) {
      RAD.n--; RAD.front = {it: c.it, kinds: c.kinds, must: c.must};
      if (c.ord) { RAD.front.order = true; if (FUNS) FUNS.bars = FUNS.fill; hqClear(); }   /* HB H16 (SPEC-FUN 2.11) */
      if (G) RAD.next = G.wt;
    } else radioFinish(c);
    radioHide(); unduck(); RAD.quiet = 0; RAD.closedAt = RAD.sayEnd = RAD.clock;   // the voice was stopped above
  }
  if (G) G.hold = false;
}
// The re-ask schedule (SPEC 4.3, verbatim). outcome 'right'|'wrong'|'time'; n = this call's number.
function radioAfter(it, kind, outcome, pick) {
  const n = RAD.n; it.asks++; it.lastKind = kind; it.lastN = n; it.at = null;
  if (it.asks >= RC.MAXASK) return;
  if (outcome !== 'right') {
    if (it.stage === 're1') { it.stage = 're2'; it.at = n + RC.REASK[1]; it.must = []; }
    else if (it.stage === 're2') { it.stage = 'done'; }
    else { it.stage = 're1'; it.at = n + RC.REASK[0]; it.must = pick ? [pick] : []; }
  } else if (it.stage === 're1' || it.stage === 're2' || (it.stage === 'first' && it.tier <= 3)) { it.stage = 'confirm'; it.at = n + RC.REASK[2]; }
  else it.stage = 'done';
}
// Keys during a call (SPEC 2.16; called by the battle keydown listener only while a call is open, after its Ctrl and
// <input> checks): 1-3 answer (the tap guard applies), Enter or Space press Got it on a card. Escape is not taken
// here: the listener pauses, which cancels the call. True when the key was used.
function radioKey(e) {
  const c = RAD && RAD.call; if (!c) return false;
  const k = e && e.key;
  if (k === '1' || k === '2' || k === '3') { radioAnswer(+k - 1); return true; }
  if ((k === 'Enter' || k === ' ') && c.phase === 'card') { radioGotIt(); return true; }
  return false;
}
// TD master gain down for a clip, back up after it (SPEC 2.13), on the audio clock.
function duck(ms, lead) {
  if (!AC || !MG) return;
  const t = AC.currentTime;
  MG.gain.cancelScheduledValues(t); MG.gain.setValueAtTime(MG.gain.value, t); MG.gain.setTargetAtTime(RC.DUCK, t, RC.DUCK_TC);
  MG.gain.setTargetAtTime(RC.BACK, t + ((lead || 0) + (ms || RC.MS_FALLBACK) + RC.DUCK_PAD) / 1000, RC.BACK_TC);
}
function unduck() {
  if (!AC || !MG) return;
  const t = AC.currentTime;
  MG.gain.cancelScheduledValues(t); MG.gain.setValueAtTime(MG.gain.value, t); MG.gain.setTargetAtTime(RC.BACK, t, RC.BACK_TC);
}
// ---------- the briefing and the result (SPEC 1.5, 6.4) ----------
// The briefing's radio block, right after the commander (50-screens.js, H7). BR = API.deck({gw}), read once per briefing.
// One line (first match), then at most one offer: a full-width .ghost button (#bcheck or #blearn) and a small line.
function radioBriefHtml(BR) {
  if (!BR || typeof BR !== 'object') return '';
  const b = API ? API.bt() : null, met = !!(b && b.tut && b.tut.radio), num = v => Math.max(0, Math.floor(+v) || 0);
  const m = Array.isArray(BR.items) ? BR.items.length : 0, k = num(BR.fresh), f = num(BR.fix);
  let line; const under = (k, en) => { const g = hebG(k, en); return g ? '<p class="sub small">' + g + '</p>' : ''; };   // what follows the offer: small English alone, it fades with the button's
  if (!BR.quiet) line = !met ? hebHG('rtests', R_TESTS) : hebHG('rwords', 'The radio will ask about ' + m + ' of your words.' +
    (k === 1 ? ' 1 is new today.' : k ? ' ' + k + ' are new today.' : '') + (f ? ' ' + f + ' you missed lately.' : ''), m);
  else line = hebHG('rquiet', num(BR.due) > 0 ? 'Radio is quiet: your words are due for a check.' : 'Radio is quiet today.');
  let h = '<div class="rbrief"><p class="sub small">\ud83d\udcfb ' + line + '</p>';
  if (BR.offer === 'check') h += '<button class="ghost" id="bcheck">' + hebHG('check', 'Check my words first') + '</button>' + under('check', 'Then they come back on the radio.');
  else if (BR.offer === 'learn' && num(BR.pair) >= 1)
    h += '<button class="ghost" id="blearn">' + (num(BR.pair) === 1 ? hebHG('learn1', 'Learn today\'s word first') : hebHG('learn2', 'Learn today\'s 2 words first')) + '</button>' +
      under(num(BR.pair) === 1 ? 'learn1' : 'learn2', num(BR.pair) === 1 ? '5 minutes. Then it joins the radio.' : '5 minutes. Then they join the radio.');
  return h + '</div>';
}
// The result's radio block, before its buttons (showResult, H7). Banks this battle's stars first (API.bank, SPEC 6.3).
// Each line only when it applies: "Radio: r of a right" (a = right, wrong and time-up calls; voice-dead ones do not
// count) or, with no calls and a quiet deck of due words, "Radio was quiet\u2026"; "+3r stars" (this battle's own count,
// so the two lines agree); the Play stamp; each new badge; "Practice these:" with up to 3 chips for the words missed,
// most recent first. A chip is <button class="rchip" data-id>; 50-screens.js plays its word on tap (no done handler).
function radioResult() {
  if (!RAD) return '';
  const z = API ? API.bank() : null, bk = z && typeof z === 'object' ? z : {};
  const L = [], say = (sign, ks, he, en, o) => L.push((sign ? sign + ' ' : '') + hebJ(ks, he, en) + hebG(ks, en, o));   // one line: its sign, the Hebrew, the small English
  if (RAD.asked > 0) say('\ud83d\udcfb', 'radio', hebH('radio') + ': <bdi>' + RAD.right + '/' + RAD.asked + '</bdi>', 'Radio: ' + RAD.right + ' of ' + RAD.asked + ' right');
  else if (RAD.quietDue) say('\ud83d\udcfb', 'rquiet', hebH('rquiet'), 'Radio was quiet: your words were due for a check.');
  const F = G && G.fun;   /* HB H16: medal, rules, rank (SPEC-FUN 1.5) */
  if (F) {
    if (F.m) { const k = FUN_TXT.MEDAL_K[F.m]; say(FUN_TXT.PIP[F.m], k + (F.best ? ' newbest' : ''), hebH(k) + (F.best ? ' \u00b7 ' + hebH('newbest') : ''), FUN_TXT.MEDAL_ARIA[F.m] + (F.best ? FUN_TXT.NEW_BEST : '')); }
    else if (F.hint) say('', 'medal', hebH('medal'), FUN_TXT.HINT);
    if (F.first) say('', 'bronze silver gold', hebH('bronze') + ' <bdi>1/2</bdi> \u00b7 ' + hebH('silver') + ' <bdi>3/4</bdi> \u00b7 ' + hebH('gold') + ' <bdi>9/10</bdi>', FUN_TXT.RULES, {a: 1});
    if (F.up >= 1) L.push(funRankLine('newrank', F.up));
  }
  if (RAD.right > 0) say('\u2b50', 'stars', '<bdi>+' + 3 * RAD.right + '</bdi> ' + hebH('stars'), '+' + 3 * RAD.right + ' stars');
  if (F && F.daily && F.daily.stars > 0) { say('\ud83d\udcc5', 'daily stars', hebH('daily') + ': <bdi>+' + F.daily.stars + '</bdi> ' + hebH('stars'), FUN_TXT.DAILY_RES.replace('{s}', F.daily.stars));
    if (F.daily.run >= 2) say('', 'inarow', hebH('inarow') + ': <bdi>' + F.daily.run + '</bdi>', FUN_TXT.ROW.replace('{run}', F.daily.run)); }
  if (bk.stamp) say('\u2705', 'stamp', hebH('stamp'), 'Play stamp earned.');
  for (const x of Array.isArray(bk.badges) ? bk.badges : []) if (x && x.name) L.push(esc((x.e ? x.e + ' ' : '') + 'New badge: ' + x.name));   // the app's own badge, with its English name
  const ch = RAD.missed.slice(0, 3).map(id => [id, RAD.mq && RAD.mq[id]]).filter(x => x[1]);
  if (!L.length && !ch.length) return '';
  let h = '<div class="rres">' + L.map(t => '<p class="rline">' + t + '</p>').join('');
  if (ch.length) h += '<p class="rline">' + hebJ('practice', hebH('practice') + ':', 'Practice these:') + hebG('practice', 'Practice these:') + '</p><div class="rchips">' + ch.map(([id, w]) =>
    '<button class="rchip" data-id="' + esc(id) + '"><span class="rche" dir="rtl" lang="he">' + esc(w.he) + '</span><span class="rcm">' + esc(w.mean) + '</span><span class="rcs"><span aria-hidden="true">\ud83d\udd0a</span><small>hear</small></span></button>').join('') + '</div>';   // the speaker sign with its word under it, in the same chip (no sign stands alone)
  return h + '</div>';
}
/* === 61-hq.js === */
/* ============================================================================================================
   The fun layer (notes/battle/SPEC-FUN.md 13, H14): HQ orders and their 3 points, the HQ meter, the combo, radio
   medals and ranks, the priority call, the mission of the day and the heavy vehicle. A new file with no TD
   original: battle/make_src.py never writes it and battle/SOURCE.txt lists it under [new]. Its numbers and strings
   are FUN and FUN_TXT (00-fun.js, H13); its styles are css/41-hq.css (H15).

   Built in steps:
   - A-F-B1 (this skeleton): every name the S20-S30 lines in the copied TD files call, as a no-op with its final
     signature, so the patched copies build and run. With these bodies nothing of the fun layer shows or pays yet:
     no daily is offered, no medal is given, the meter ring and the combo chip stay hidden. The heavy vehicle
     itself is data and wave code in the copies (S20-S22, S25, S26), so it already drives in the last wave of
     Missions 5-12; its warning, its big bar and its reward came with A-F-B3.
   - A-F-B2 (built): the meter (funStart, funReady, hudMeterHtml, hudMeter), the combo (funComboOn, funCombo, funBar,
     hudCombo), medals and ranks (funFinish, funPoints, funRank, funRankHtml, funPipHtml), the priority call
     (funPrio), the unlocks (funUnlocked). Nothing calls funStart, funReady, funCombo or funBar yet: the radio's hooks
     (H16 in 60-radio.js) are A-F-B4's, so in the game FUNS stays null and nothing of this shows or pays until then.
   - A-F-B3 (built): the power-ups' effects (funLand, funStep) and the heavy vehicle (funHeavyWarn, funHeavyDown,
     bigBar). The heavy vehicle's banner, big bar and reward show in the game from this step on. Nothing calls
     funLand yet (radioFinish, H16, A-F-B4), and rule 13 of radioSafe, which reads FUNS.warnEnd, is A-F-B4's too.
   - A-F-B4 (built): HQ orders (funSpots, funPickType, orderOpen, radioPickMark, hqRender, hqVoice, hqSay, hqPlace,
     hqAnswer, hqCard, hqCardFit, hqClear, hqLand) and the radio hooks in 60-radio.js (H16). From this step the meter,
     the combo chip, the priority call, the orders and the result's medal lines show in the game.
   - A-F-B5 (built): the mission of the day (funDay, funDaily, funDck, funDailyHtml, funTodayHtml, funLeft, funBack) and
     the reveal and reward blocks (funRvKeys, funRvHtml, funRewHtml). From this step Battle home shows the daily block, a
     briefing its reveal blocks and a first win its "New:" blocks. The API is v:2 from this step too (H17, in 95-mount.js).

   Rules for every body written here: frame-driven only, no timers (the build's guards); every random draw through
   funRng (00-fun.js), never G.rng, so the battle's own sequence is the same with or without the fun layer
   (SPEC-FUN 6.1, gate B12, T102); no localStorage outside 01-save.js.
   ============================================================================================================ */
let FUNS = null;   // this battle's fun state (funStart; SPEC-FUN 3.3); null outside a battle and with FUN_OFF

/* ---------- battle state and the HQ meter (SPEC-FUN 3.3) ---------- */
const funUnlocked = t => SAVE.stars[FUN.UNLOCK[t]] > 0;   // won Mission 2, 4, 6 (SPEC-FUN 2.2, 6.3)
// The last line of radioStart (H16, A-F-B4). RAD.pay is what a right answer to a normal call sends this battle.
function funStart() {
  RAD.pay = G.opt.mod === 'pay3' ? FUN.PAY3 : RC.PAY;
  if (FUN_OFF) { FUNS = null; hudMeter(); return; }
  FUNS = {on: false, fill: G.opt.mod === 'hq3' ? FUN.HQ3 : FUN.FILL, bars: 0, lastType: null, ordMiss: 0, noSpot: 0,
    smokes: [], warnEnd: 0, prioN: -1, tryAt: 0, ready: false, readyAt: 0, rng: funRng((G.seed ^ 0x51f3) >>> 0)};
  FUNS.on = !HQ_OFF && RAD.live && (G.opt.mission == null || G.opt.mission >= FUN.FROM) && FUN.TYPES.some(funUnlocked) &&
    RAD.deck.filter(it => it.mk).length >= 3;   // orders this battle (SPEC-FUN 2.1)
  const un = FUN.TYPES.filter(funUnlocked);   // the turn starts at the newest unlocked type (SPEC-FUN 2.2, P5)
  if (un.length) FUNS.lastType = FUN.TYPES[(FUN.TYPES.indexOf(un[un.length - 1]) + FUN.TYPES.length - 1) % FUN.TYPES.length];
  if (!HQ_OFF && RAD.live) funPrio();   // SPEC-FUN 6.2 (none in Mission 1)
  hudMeter();
}
// radioFrame (H16), after the early-order try: could an order open now? Asked once a second while the meter is full. It
// looks for the points orderOpen would take (its type, else smoke; before the call is due 2 of them live, X73) and draws
// nothing from FUNS.rng; the safe-moment rules are not asked.
function funReady() {
  if (!FUNS) return;
  if (!FUNS.on || FUNS.bars < FUNS.fill || RAD.call) { FUNS.ready = false; return; }
  if (RAD.clock < FUNS.readyAt) return;
  FUNS.readyAt = RAD.clock + FUN.TRY_MS;
  const s = cv.getBoundingClientRect().width / W, no = () => 0; let t = funPickType(), pts = funSpots(t, s, no);
  if (pts.length < 3 && t !== 'smoke') pts = funSpots(t = 'smoke', s, no);
  FUNS.ready = pts.length === 3 && (G.wt >= RAD.next || t === 'repair' || pts.filter(p => p.k).length >= FUN.LIVE) &&
    RAD.deck.some(it => it.mk && !it.gone && it.asks < RC.MAXASK);
}
/* ---------- HQ's choice of power-up and the 3 points of an order (SPEC-FUN 2.2, 2.3; A-F-B4) ---------- */
const funGroundFoes = () => G.foes.filter(f => !f.dead && !f.air && onOpenGround(f));   // enemies on open ground (11-foes.js:4)
function funUseful(t) {
  if (t === 'smoke') return true;
  if (t === 'repair') return G.gates.some(g => g.open || g.hp < g.max * FUN.REPAIR_AT);
  return funGroundFoes().length >= FUN.AIR_AT;                                          // enough of them in the open (1 since X70)
}
// HQ picks, the player never chooses (D11). A gate that is down brings engineers, unless the last order was engineers;
// else the next useful unlocked type after the last one. FUNS.lastType moves on at an order's outcome, not at its opening.
function funPickType() {
  if (funUnlocked('repair') && G.gates.some(g => g.open) && FUNS.lastType !== 'repair') return 'repair';
  const k = FUN.TYPES.indexOf(FUNS.lastType);
  for (let j = 1; j <= FUN.TYPES.length; j++) { const t = FUN.TYPES[(k + j) % FUN.TYPES.length]; if (funUnlocked(t) && funUseful(t)) return t; }
  return 'smoke';
}
const funNear = (x, y, P) => { for (let i = 0; i + 1 < P.length; i++) if (segNear(x, y, P[i].x, P[i].y, P[i + 1].x, P[i + 1].y).d < FUN.PATH) return true; return false; };
// The static checks of a point (world units). r: clearance from homes, rg: from greenhouses (P12).
function funGround(x, y, r, rg) {
  if (y > FENCE.y - FENCE.h - FUN.FENCE_UP && y < FENCE.y + FUN.FENCE_DOWN) return false;     // fence, posts, gate blocks
  if (G.gates.some(g => dist(x, y, g.x, FENCE.y - 7) < FUN.GATE_CLEAR)) return false;          // the gates
  if (touchesHome(x, y, r)) return false;                                                       // homes
  if ((G.map.noBuild || []).some(b => dist(x, y, clamp(x, b[0], b[0] + b[2]), clamp(y, b[1], b[1] + b[3])) < rg)) return false;   // greenhouses
  if (dist(x, y, G.base.x, G.base.y) < FUN.OUTPOST) return false;                               // the outpost
  if (G.props.some(p => /^[hbp]/.test(p.n) && dist(x, y, p.x, p.y) < FUN.PROP)) return false;   // houses, buildings, poles
  return funNear(x, y, [{x: 0, y: G.map.laneY}, {x: W, y: G.map.laneY}]) || G.gates.some(g => funNear(x, y, G.south[g.id].P));   // the lane or a route on our side
}
const funFree = (x, y) => !G.units.some(u => !u.dead && dist(x, y, u.x, u.y) < FUN.UNIT)    // positions
  && !G.sites.some(q => q.active && dist(x, y, q.x, q.y) < FUN.SHAFT);                      // tunnel shafts
function funPick(list, first, sep) {   // greedy: 3 points at least sep apart, sorted left to right, or null
  const out = first ? [first] : [];
  for (const c of list) { if (out.length === 3) break; if (out.every(p => dist(p.x, p.y, c.x, c.y) >= sep)) out.push(c); }
  return out.length === 3 ? out.sort((a, b) => a.x - b.x) : null;
}
// [] or 3 points, left to right, for type ty at s CSS px a unit. .named: the index HQ must name, or -1 (the question's
// own right answer). rr: the draw for ties and the tier-2 name (FUNS.rng; funReady passes one that draws nothing).
function funSpots(ty, s, rr = FUNS.rng) {
  const m = FUN.TAP / 2 / s, sep = (s < FUN.SMALL ? FUN.SEP_S : FUN.SEP) / s, near = Math.max(FUN.DECOY, sep * FUN.DECOY_K);
  const rg = Math.max(FUN.CLEAR, m + FUN.M_PAD, ty === 'air' ? FUN.R.air + FUN.AIR_HOME : 0);  // greenhouses: the marker, the strike
  const r = Math.max(rg, ty === 'smoke' ? FUN.R.smoke : 0);                                   // homes: also the smoke cloud (P12)
  if (ty === 'repair') {                                                                      // engineers: one point per gate (P2), each clear of the ones before it
    const out = [];
    for (const g of G.gates.slice().sort((a, b) => a.x - b.x)) {
      let best = null;
      for (let y = FENCE.y + FUN.FENCE_DOWN; y <= H - m; y += FUN.GRID) for (let x = Math.ceil(m); x <= W - m; x += FUN.GRID) {
        const far = dist(x, y, g.x, FENCE.y - 7); if (far > FUN.GATE_FAR || !funGround(x, y, r, rg) || !funNear(x, y, G.south[g.id].P) || !funFree(x, y) || out.some(p => dist(x, y, p.x, p.y) < sep)) continue;
        const d = dist(x, y, g.x, FENCE.y + FUN.FENCE_DOWN) + (far > FUN.GATE_NEAR ? 1e3 : 0);  // just south of the gate; farther down its route only where no place near it is free
        if (!best || d < best.d) best = {x, y, d, g};
      }
      if (!best) return [];
      out.push(best);
    }
    const need = g => g.open ? -1 : g.hp / g.max;                                             // an open gate first, else the lowest share
    out.named = out.indexOf(out.slice().sort((a, b) => need(a.g) - need(b.g))[0]);
    return out;
  }
  const foes = G.foes.filter(f => !f.dead && !f.air), open = funGroundFoes(), cand = [];
  if (!open.length) return [];                                                                // nobody in the open: no smoke, no strike
  for (let y = G.map.stripTop + 4; y <= H - m; y += FUN.GRID) for (let x = Math.ceil(m); x <= W - m; x += FUN.GRID) {
    if (!funGround(x, y, r, rg) || !funFree(x, y)) continue;
    let k = 0, kd = 0, k2 = 0;
    for (const f of open) { const d = dist(x, y, f.x, f.y); if (d < FUN.R[ty]) k++; if (d < near) kd++; }   // live: k > 0
    for (const f of foes) if (dist(x, y, f.x, f.y) < FUN.NEAR) k2++;                          // near enemies
    if (k2) cand.push({x, y, k, kd, k2, j: rr()});
  }
  cand.sort((a, b) => b.k - a.k || b.k2 - a.k2 || a.j - b.j);
  if (!cand.length || !cand[0].k) return [];
  const t1 = funPick(cand.filter(c => c.k >= Math.max(1, Math.ceil(cand[0].k / 2))), null, sep);   // tier 1: 3 live points
  if (t1) { t1.named = -1; return t1; }
  const t2 = funPick(cand.filter(c => c !== cand[0] && c.kd), cand[0], sep);                  // tier 2: the best live point and 2 near an enemy in the open
  if (!t2) return [];
  const live = t2.map((p, i) => p.k ? i : -1).filter(i => i >= 0);
  t2.named = live[Math.floor(rr() * live.length)];                                              // HQ names a live point
  return t2;
}

/* ---------- an HQ order: opening, panel, points, voice, card (SPEC-FUN 2.5-2.11; A-F-B4) ---------- */
// In radioOpen's first line (H16) when the meter is full, and from the early try in radioFrame. True when an order
// opened; false leaves everything as it was (a normal call follows in the same frame). early: before the call is due; a smoke
// or air order then waits until 2 of its points have an enemy (FUN.LIVE, X73), so that the word and not the map tells which.
function orderOpen(early) {
  if (!FUNS || !RAD || !G || !API) return false;
  const s = cv.getBoundingClientRect().width / W;
  if (!(s > 0)) return false;
  let type = funPickType(), pts = funSpots(type, s);
  if (pts.length < 3 && type !== 'smoke') { type = 'smoke'; pts = funSpots(type, s); }       // D4
  if (pts.length < 3) { FUNS.noSpot++; return false; }
  if (early && type !== 'repair' && pts.filter(p => p.k).length < FUN.LIVE) return false;
  const p = radioPickMark(); if (!p) return false;
  const q = API.ask(p.it.id, ['mark'], p.must, []);
  if (!q || !Array.isArray(q.opts) || q.opts.length !== 3) {
    p.it.mk = false; if (p.order) RAD.front = {it: p.it, kinds: kindsFor(p.it, p.it.stage), must: p.must}; return false; }
  let named = q.opts.findIndex(o => o.right);
  if (named < 0) { p.it.mk = false; if (p.order) RAD.front = {it: p.it, kinds: kindsFor(p.it, p.it.stage), must: p.must}; return false; }   // AFB4-C10: as a null ask
  if (pts.named >= 0 && pts.named !== named) { [q.opts[named], q.opts[pts.named]] = [q.opts[pts.named], q.opts[named]]; named = pts.named; }   // 2.3
  // commit as SPEC 2.3 step 3
  RAD.n++;
  const t0 = RAD.clock, first = !(API.bt() && API.bt().tut && API.bt().tut.order);
  const ord = {type, pts, named, tap: null, text: false, first, live: false, lineEnd: null, sw: null, pos: '', duckEnd: 0};
  const c = RAD.call = {it: p.it, kinds: ['mark'], must: p.must, q, kind: 'mark', n: RAD.n, cid: ++RAD.cidSeq, t0, live: t0 + RC.SLIDE_MS,
    saySeq: 0, answered: false, outcome: null, pick: null, dead: false, intro: false, forced: false, prio: false,
    clipAt: null, clipEnd: null, lastRep: -1e9, curEnd: null, rep: 0, tk: 0, phase: 'ask', closeAt: null, next: null, cardEnd: null, cardMs: RC.CARD_MS, ord};
  G.hold = true; simAcc = 0;
  IN.drag = IN.sp = IN.f = null; G.aim = G.place = G.sel = null; hideGhost(); slowWhileAiming(false);   // the map is the order's now
  const v = $('rveil'); if (v) v.hidden = false;
  const tr = $('tray'); if (tr) tr.classList.add('rad');
  radioHush(q.he);   /* HB L22 */
  FUNS.bars = 0; FUNS.ready = false; const st = $('stage'); if (st) st.classList.add('ord');
  if (RAD.n === FUNS.prioN) FUNS.prioN++;                                                      // 6.2: the next call takes it
  hqRender(c);
  sfx('squelch'); hqVoice(c);                                                                  // 2.7, 2.10
  RAD.next = G.wt + RC.EVERY;
  return true;
}
// radioPick (SPEC 4.3) restricted to words with it.mk, kind mark. Unlike radioPick it never sets RAD.live.
function radioPickMark() {
  const last = RAD.lastId, ok = it => it.mk && !it.gone && it.asks < RC.MAXASK && it.id !== last;
  if (RAD.front && RAD.front.order) { const f = RAD.front; RAD.front = null; if (ok(f.it)) return f; }
  const mark = it => ({it, kinds: ['mark'], must: it.stage === 're1' ? it.must : []});
  const sched = RAD.deck.filter(it => it.at != null && ok(it)).sort((a, b) => a.at - b.at || a.ord - b.ord);
  if (sched.length && sched[0].at <= RAD.n + 1) return mark(sched[0]);
  const nx = RAD.deck.find(it => it.asks === 0 && ok(it)); if (nx) return mark(nx);
  const rc = RAD.deck.filter(it => it.at == null && ok(it)).sort((a, b) => a.asks - b.asks || a.lastN - b.lastN);
  if (rc.length) { rc[0].stage = 'recycle'; return mark(rc[0]); }
  return sched.length ? mark(sched[0]) : null;
}
const hqType = c => FUN_TXT.TYPE[c.ord.type] || '', hqTk = c => FUN_TXT.TYPE_K[c.ord.type] || 'hqorder';   // the kind of help: its English, its Hebrew's key
// The order's panel (SPEC-FUN 2.9) and its 3 points (2.3). The panel has SPEC's rows: head with replay, bar, and one
// line instead of the 3 answers. A text order's head is the word itself (2.10, hqText).
function hqRender(c) {
  const pn = $('radio'), o = c.ord, q = c.q; if (!pn) return;
  pn.setAttribute('role', 'dialog'); pn.setAttribute('aria-label', 'Radio call'); pn.dataset.w = c.it.id;
  pn.classList.remove('hqc'); pn.style.maxHeight = '';
  const hk = 'hqorder ' + hqTk(c), he = FUN_TXT.HEAD.replace('{t}', hqType(c));
  pn.innerHTML = '<div class="rh"><div class="rq">' + hebJ(hk, hebH('hqorder') + ': ' + hebH(hqTk(c)), he) + hebG(hk, he) + '</div>' +
    '<button class="ib" id="rrep" aria-label="Hear it again">' + R_REP + '</button></div>' +
    '<div class="rt">' + (o.first ? '' : '<div class="rbar"><i style="width:100%"></i></div>') + '</div>' +
    '<div class="ra"><p class="rord">' + hebHG('ordline', o.first ? FUN_TXT.FIRST_LINE : FUN_TXT.LINE, null, {a: o.first}) + '</p></div>';   // the first order ever: its English never fades
  pn.hidden = false;
  const rep = $('rrep'); if (rep) rep.onclick = () => hqReplay();
  const mk = $('hqmk');
  if (mk) {
    mk.innerHTML = o.pts.map((p, i) => { const op = q.opts[i] || {};
      return '<button class="mk" data-i="' + i + '" data-id="' + esc(op.id) + '" aria-label="' + esc(FUN_TXT.POINT.replace('{n}', i + 1).replace('{e}', op.word || '')) + '"><span>' + esc(op.label || '') + '</span><small>' + esc(op.word || '') + '</small></button>'; }).join('');   // word: the English of the picture
    mk.querySelectorAll('.mk').forEach((b, i) => { b.onclick = () => radioAnswer(i); });
    mk.hidden = false;
    mk.querySelectorAll('.mk span').forEach(s => { if (s.offsetWidth > 40) s.classList.add('two'); });   // a picture made of two (an apple and a pear: "difference") is drawn smaller, so that it stays inside its round point
  }
  hqPlace(c);
}
// A text order (SPEC-FUN 2.10): the head shows the Hebrew word with its transliteration, no replay, the text line.
function hqTextHead(c) {
  const pn = $('radio'); if (!pn) return;
  const rq = pn.querySelector('.rq'); if (rq) rq.innerHTML = radioHe(c.q);
  const rep = $('rrep'); if (rep) rep.hidden = true;
  const ln = pn.querySelector('.rord'), ks = 'hqorder ' + hqTk(c) + ' tappt', e = FUN_TXT.TEXT_LINE.replace('{t}', hqType(c));
  if (ln) ln.innerHTML = hebJ(ks, hebH('hqorder') + ': ' + hebH(hqTk(c)) + ' \u00b7 ' + hebH('tappt'), e) + hebG(ks, e, {a: c.ord.first});
}
// Audio or text from the start (SPEC-FUN 2.10). An audio order plays HQ's line 150 ms after opening (radioTick); the
// duck starts with the order and covers the whole estimated line.
function hqVoice(c) {
  const o = c.ord, t = API.hqText ? API.hqText(o.type) : null, hms = t && t.ms > 0 ? t.ms : 0;
  if (c.it.snd && !RAD.voiceDead && hms > 0) {
    const ms = hms + 100 + (c.q.ms > 0 ? c.q.ms : RC.MS_FALLBACK);
    c.clipAt = RC.SQUELCH_MS; o.lineEnd = c.t0 + RC.SQUELCH_MS + ms;
    duck(ms, RC.SQUELCH_MS); o.duckEnd = RAD.clock + RC.SQUELCH_MS + ms + RC.DUCK_PAD;
  } else { o.text = true; hqTextHead(c); }
}
// HQ's line: the frame clip, then the word (API.hqSay). The token rule of SPEC 2.7: only the newest chain of the open,
// unanswered order may move its line end or switch it to text. ms: what this chain adds.
function hqSay(c, slow) {
  if (!API || !API.hqSay) return null;
  const o = c.ord, h = API.hqSay(o.type, c.q.id, !!slow) || {}, tok = {mid: MID, cid: c.cid, seq: ++c.saySeq};
  const ms = Number.isFinite(h.ms) && h.ms > 0 ? h.ms : 0; RAD.sayEnd = Math.max(RAD.sayEnd, RAD.clock + ms);
  if (h.studio === true && h.done && typeof h.done.then === 'function') {
    o.live = true;
    const end = () => { if (RAD && RAD.call === c && c.saySeq === tok.seq) o.live = false; };
    h.done.then(v => { end(); hqDone(tok, v); }, () => { end(); hqDone(tok, false); });
    duck(ms, 0); o.duckEnd = RAD.clock + ms + RC.DUCK_PAD;
  }
  return {ms, studio: h.studio === true};
}
// The word alone (a text order's card), with its duck.
function hqWord(c, slow) {
  if (!API) return;
  const r = API.say(c.q.id, slow) || {}, ms = r.ms > 0 ? r.ms : RC.MS_FALLBACK;
  duck(ms, 0); RAD.sayEnd = Math.max(RAD.sayEnd, RAD.clock + ms);
}
function hqDone(tok, v) {
  if (!ROOT || tok.mid !== MID || !RAD || !RAD.call || RAD.call.cid !== tok.cid || tok.seq !== RAD.call.saySeq) return;
  const c = RAD.call; if (!c.ord || c.answered) return;
  try { if (v === true) c.ord.lineEnd = Math.max(c.ord.lineEnd || 0, RAD.clock); else hqToText(c); }
  catch (e) { if (API) API.fail(e); }
}
// The opening line, 150 ms after opening (from radioTick). No studio chain: the order becomes a text order at once.
function hqOpenLine(c) {
  const r = hqSay(c, false);
  if (!r || !r.studio) { hqToText(c); return; }
  c.ord.lineEnd = RAD.clock + r.ms;
}
// A dead voice in the middle of an order (SPEC-FUN 2.10): it goes on as a text order; the markers stay.
function hqToText(c) {
  const o = c.ord; RAD.voiceDead = true;
  if (o.text || c.answered) return;
  o.text = true; o.sw = RAD.clock; o.live = false; c.clipAt = null;
  hqTextHead(c);
}
// The deadline on the radio clock (SPEC-FUN 2.8), or null for the first order ever.
function hqDeadline(c) {
  const o = c.ord; if (o.first) return null;
  const cap = c.t0 + FUN.ORD_CAP_MS;
  if (o.sw != null) return Math.min(o.sw + FUN.ORD_TEXT_MS, cap);
  if (o.text) return Math.min(c.live + FUN.ORD_TEXT_MS, cap);
  return Math.min(cap, (o.lineEnd != null ? o.lineEnd : c.t0 + RC.SQUELCH_MS) + FUN.ORD_MS + c.rep);
}
// The replay button: HQ's whole line again (slow on a second tap within 4 s); on an unanswered order it adds its ms to
// the deadline, still capped. A text order: the word alone on its card. API.hqSay runs inside the click (F6).
function hqReplay() {
  const c = RAD && RAD.call; if (!c || !c.ord || !G) return;
  const slow = RAD.clock - c.lastRep < RC.SLOW_TAP_MS; c.lastRep = RAD.clock;
  if (c.ord.text) { if (c.answered) hqWord(c, slow); return; }
  const r = hqSay(c, slow); if (!r) return;
  if (!c.answered) { if (!r.studio) { hqToText(c); return; } c.rep += r.ms; }
}
// Each frame while an order is open (radioFrame): the points follow the canvas; the duck is held while HQ's line plays.
function hqFrame(c) {
  hqPlace(c);
  const o = c.ord;
  if (o.live && RAD.clock > o.duckEnd - 300) { duck(600, 0); o.duckEnd = RAD.clock + 600 + RC.DUCK_PAD; }
}
// The phone was turned while an order stands, and the map is smaller now: points that were far enough apart would lie on
// each other. Each goes aside by half of what is missing, along their line; where the edge of the stage is in the way, across it
// (X78). The help still lands at the point itself. ps: [left, top] of the 44 px buttons, changed in place.
function hqApart(ps, sr) {
  const T = FUN.TAP, far = T + 1, end = [Math.max(0, sr.width - T), Math.max(0, sr.height - T)];
  const go = (p, x, y) => { p[0] = clamp(p[0] + x, 0, end[0]); p[1] = clamp(p[1] + y, 0, end[1]); };
  for (let n = 0, ok = false; n < 40 && !ok; n++) { ok = true;
    for (let i = 1; i < ps.length; i++) for (let j = 0; j < i; j++) { const a = ps[i], b = ps[j];
      let x = a[0] - b[0], y = a[1] - b[1], d = Math.hypot(x, y); if (d >= far - .1) continue;
      ok = false; const m = (far - d) / 2, u = d ? [x / d, y / d] : [1, 0]; go(a, u[0] * m, u[1] * m); go(b, -u[0] * m, -u[1] * m);
      d = (a[0] - b[0]) * u[0] + (a[1] - b[1]) * u[1]; if (n < 9 || d >= far - .5) continue;
      const v = Math.sqrt(far * far - d * d) / 2, w = u[0] < 0 ? -1 : 1; go(a, -u[1] * w * v, u[0] * w * v); go(b, u[1] * w * v, -u[0] * w * v); } }
  for (const p of ps) for (const k of [0, 1]) p[k] = Math.round(p[k] * 100) / 100;
}
// The markers' places (SPEC-FUN 2.3): world points to CSS px inside #stage, written only when they changed.
function hqPlace(c) {
  c = c || (RAD && RAD.call); if (!c || !c.ord) return;
  const mk = $('hqmk'), cvv = cv, st = $('stage'); if (!mk || !cvv || !st) return;
  const cr = cvv.getBoundingClientRect(), sr = st.getBoundingClientRect(), s = cr.width / W;
  const ps = c.ord.pts.map(p => [Math.round((cr.left - sr.left + p.x * s - FUN.TAP / 2) * 100) / 100, Math.round((cr.top - sr.top + p.y * s - FUN.TAP / 2) * 100) / 100]);
  hqApart(ps, sr);
  const key = ps.join(';'); if (key === c.ord.pos) return;
  c.ord.pos = key;
  const bs = [...mk.querySelectorAll('.mk')]; bs.forEach((b, i) => { if (ps[i]) { b.style.left = ps[i][0] + 'px'; b.style.top = ps[i][1] + 'px'; } });
  if (bs.length === 3 && ps.length === 3) hqWords(bs, ps, sr);
  if (c.phase === 'card') hqCardFit();   // turned while the card stands: its cap follows the points (X78)
}
// The word of each point's picture (a picture never stands alone): above it, where no finger hides it; or below it, right or left of
// it where it would lie on another point or word, under the panel or outside the stage. On each side it can slide along the point,
// also a little past its ends, and stand a little farther off: the points of a small phone are only 46 px apart. Every arrangement
// of the three words is tried, and the one with the least in the way counts; where all of them touch something (long words round
// points that lie close together), once more in small steps, up to 28 px off, or 7 px over the edge of its own point (never over the
// picture in it). A word that stands off has a short line to its own point (.mk small::after). bs: the buttons; ps: their places; sr: the stage's box.
function hqWords(bs, ps, sr) {
  const T = FUN.TAP, pn = $('radio'), pr = pn && !pn.hidden ? pn.getBoundingClientRect() : null, pan = pr ? [pr.left - sr.left, pr.top - sr.top, pr.width, pr.height] : [0, 0, 0, 0], low = Math.max(...ps.map(p => p[1]));
  const over = (a, b) => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));
  const gap = (a, p) => Math.hypot(Math.max(0, p[0] + T / 2 - a[0] - a[2], a[0] - p[0] - T / 2), Math.max(0, p[1] + T / 2 - a[1] - a[3], a[1] - p[1] - T / 2)) - T / 2;   // from a word to a round point; less than 0: it lies on it
  const size = bs.map(b => [Math.ceil(b.lastElementChild.getBoundingClientRect().width), b.lastElementChild.offsetHeight]);
  const best = fine => {
    const slide = (a, len, past) => fine ? [...Array(13).keys()].map(n => [a + past - len + (T - 2 * past + len) * n / 12, Math.abs(n - 6) * .025])   // [place, cost]
      : [(T - len) / 2, 0, T - len, (T - len) / 4, (T - len) * .75, T - past, past - len].map((d, n) => [a + d, [0, .06, .06, .03, .03, .15, .15][n]]);   // the middle, the two ends, between, past the ends
    const at = ps.map(([x, y], i) => { const [w, h] = size[i], l = [], X = slide(x, w, 16), Y = slide(y, h, 9);
      for (let k = 0; k < 4; k++) for (const g of fine ? [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, -7] : [1, 5, 9, 13, 17]) for (const [a, dear] of k < 2 ? X : Y) {   // k: above, below, right, left; g: how far off
        const r = k < 2 ? [clamp(a, 1, Math.max(1, sr.width - w - 1)), k ? y + T + g : y - h - g, w, h] : [k === 2 ? x + T + g : x - w - g, a, w, h];
        const lie = w * h - over(r, [0, 0, sr.width, sr.height]) + over(r, pan) + ps.reduce((n, p, j) => j === i ? n : n + Math.max(0, .5 - gap(r, p)) * 20, 0);   // how much of it lies where it must not
        const own = Math.max(0, gap(r, ps[i])), far = ps.some((p, j) => j !== i && gap(r, p) < own);   // nearer to another point than to its own
        l.push({k, r, lie, c: lie + [0, .2, .4, .4][k] + dear + (g < 0 ? .9 : g * .02) + (far ? .5 : 0) + (k === 1 && y === low ? .4 : 0)}); }   // a word below the lowest point would take room from the order's card
      const free = l.filter(a => a.lie < .5); return (free.length ? free : l).sort((a, b) => a.c - b.c); });
    let top = null;
    for (const a of at[0]) { if (top && a.c >= top.c) break;
      for (const b of at[1]) { if (top && a.c + b.c >= top.c) break; const ab = a.c + b.c + over(a.r, b.r); if (top && ab >= top.c) continue;
        for (const d of at[2]) { if (top && ab + d.c >= top.c) break; const c = ab + d.c + over(a.r, d.r) + over(b.r, d.r); if (!top || c < top.c) top = {c, l: [a, b, d]}; } } }
    return top; };
  let t = best(false); if (t.c > 4) { const f = best(true); if (f.c < t.c) t = f; }   // more than 4: something lies on something
  t.l.forEach(({k, r}, i) => { const s = bs[i].lastElementChild.style, set = (n, v) => s.setProperty(n, v.toFixed(1) + 'px'), a = ps[i], u = k < 2 ? 0 : 1;   // u 0: the line runs down or up from the word's side, 1: across
    set('left', r[0] - a[0] - 2); set('top', r[1] - a[1] - 2);   // 2: the button's border
    const from = Math.max(r[u], a[u] + 6), m = (from + Math.min(r[u] + r[u + 2], a[u] + T - 6)) / 2, e = Math.sqrt(Math.max(0, T * T / 4 - (m - a[u] - T / 2) ** 2)), v = 1 - u;   // m: where the line runs; e: how far the round point reaches there
    const len = Math.max(0, k === 0 || k === 3 ? a[v] + T / 2 - e - r[v] - r[v + 2] : r[v] - a[v] - T / 2 - e), at = [m - r[u] - 1.5, k === 0 || k === 3 ? r[v + 2] : -len];
    set('--lx', at[u]); set('--ly', at[v]); set('--lw', u ? len : 3); set('--lh', u ? 3 : len); });
}
// An order's answer (SPEC-FUN 2.9), from radioAnswer once the tap guard has passed: point i, option o. Right pays as a
// right call (RAD.pay, C16 overflow and its boost) and adds 1 to the combo, but no bar and never " \u00b7 Specials sooner".
function hqAnswer(c, i, o) {
  const d = c.ord;
  c.answered = true; c.phase = 'flash'; RAD.asked++; RAD.ups = 0; d.tap = i; d.live = false; c.clipAt = null;
  FUNS.lastType = d.type;
  if (o.right) {
    c.outcome = 'right'; RAD.right++;
    const before = G.sup; addSup(RAD.pay);
    const over = before + RAD.pay - SUP_MAX; if (over > 0) radioBoost(RC.OVER_CD * over);
    funCombo(true);
    hqMark(c, i);
    const ks = 'copy ' + hqTk(c) + ' onway', e = FUN_TXT.OK.replace('{t}', hqType(c));
    radioStatus(hebJ(ks, hebH('copy') + '. ' + hebH(hqTk(c)) + ' ' + hebH('onway'), e) + hebG(ks, e, {i: 1}));
    sfx('coin');
    if (API) API.right(c.cid, c.it.id);
  } else {
    c.outcome = 'wrong'; c.pick = o.id; FUNS.ordMiss++;
    funCombo(false); radioMissed(c);
    hqMark(c, i);
    radioNotQuite();
    if (API) API.miss(c.cid, c.it.id);
  }
  unduck();
  c.closeAt = RAD.clock + RC.FLASH_MS; c.next = 'card';
  return true;
}
// The outcome on the points: the named one green; the tapped wrong one red. All disabled.
function hqMark(c, i) {
  const mk = $('hqmk'); if (!mk) return;
  mk.querySelectorAll('.mk').forEach((b, j) => { b.disabled = true; if (j === c.ord.named) b.classList.add('ok'); else if (j === i) b.classList.add('no'); });
}
// The order card (SPEC-FUN 2.9), 900 ms after the outcome: HQ's whole line, its transliteration, what it meant; the
// hook and the half-strength line after a miss; Got it with its drain bar. Capped so that it never covers a point.
function hqCard(c) {
  const pn = $('radio'); if (!pn) { radioFinish(c); return; }
  const o = c.ord, q = c.q, L = (API && API.hqText ? API.hqText(o.type) : null) || {}, ok = c.outcome === 'right';
  const hook = !ok && Array.isArray(q.hook) ? q.hook.filter(h => h && h.t) : [];
  c.phase = 'card'; c.cardMs = ok ? FUN.ORD_CARD_OK_MS : RC.CARD_MS; c.cardEnd = RAD.clock + c.cardMs; c.closeAt = c.cardEnd; c.next = 'close';
  pn.innerHTML = '<div class="rcard"><div class="rh"><div class="rq"><div class="rhe hq" dir="rtl" lang="he">' + esc((L.he ? L.he + ' ' : '') + q.he) + '</div></div>' +
    '<button class="ib" id="rrep" aria-label="Hear it again">' + R_REP + '</button></div>' +
    '<div class="rtr">' + esc((L.tr ? L.tr + ' ' : '') + q.tr) + '</div>' +
    '<p class="rtm"><b>' + esc(FUN_TXT.MEAN.replace('{t}', hqType(c)).replace('{m}', q.mean)) + '</b></p>' +
    (hook.length ? '<p class="rhook">' + hook.map(h => '<span' + (h.hot ? ' class="hot"' : '') + '>' + esc(h.t) + '</span>').join('') + '</p>' : '') +
    (ok ? '' : '<p class="rnote">' + hebHG('half', c.outcome === 'wrong' ? FUN_TXT.HALF_TAP : FUN_TXT.HALF_TIME, null, {i: 1}) + '</p>') +
    '<button class="go" id="rgot">' + radioGotTxt() + '</button><div class="rgbar"><i style="width:100%"></i></div></div>';
  const rep = $('rrep'); if (rep) rep.onclick = () => hqReplay();
  const got = $('rgot'); if (got) got.onclick = () => radioGotIt();
  hqCardFit();
  if (!ok) {   // a miss plays HQ's whole line again (a text order: the word)
    if (o.text) hqWord(c, false);
    else hqSay(c, false);
  }
}
// The card's cap (SPEC-FUN 2.9, CR4): #radio never reaches up over the lowest point; above the cap it scrolls inside
// and Got it sticks to its bottom (41-hq.css). Never lower than the tray's own height. Only points that lie over the panel's
// own columns count: on a phone on its side the panel stands beside the map and may use the free column above it (X78).
function hqCardFit() {
  const pn = $('radio'), tr = $('tray'), mk = $('hqmk'); if (!pn || !tr) return;
  pn.classList.add('hqc');
  const pr = pn.getBoundingClientRect(), bs = mk ? [...mk.querySelectorAll('.mk,.mk small')].filter(b => { const r = b.getBoundingClientRect(); return r.right > pr.left && r.left < pr.right; }) : [];
  if (!bs.length) { pn.style.maxHeight = ''; return; }
  const tb = tr.getBoundingClientRect(), low = Math.max(...bs.map(b => b.getBoundingClientRect().bottom));
  pn.style.maxHeight = Math.max(tb.height, tb.bottom - (low + 4)).toFixed(1) + 'px';
}
// The points and the order look away (an order's close or cancel).
function hqClear() {
  const mk = $('hqmk'); if (mk) { mk.hidden = true; mk.innerHTML = ''; }
  const st = $('stage'); if (st) st.classList.remove('ord');
  const pn = $('radio'); if (pn) { pn.classList.remove('hqc'); pn.style.maxHeight = ''; }
}
// From radioFinish: the power-up lands when the battle goes on (G set, no result). Right: the named point, full;
// wrong: the tapped point, half; time's up: the named point, half.
function hqLand(c) {
  const o = c.ord; if (!G || G.result || !c.outcome) return;
  const i = c.outcome === 'wrong' ? o.tap : o.named, p = o.pts[i];
  if (p) funLand(o.type, p, c.outcome === 'right');
}

/* ---------- the combo (SPEC-FUN 4) ---------- */
// The chip and its tips show only where the combo does something: with orders on, or with specials (P9).
const funComboOn = () => !!FUNS && (FUNS.on || G.specials.length > 0);
// In radioAnswer and radioTimeUp (H16, A-F-B4), in place of SPEC's 3-in-a-row counter. ok: a right answer. Never
// reset at 3: every multiple of 3 gives each charging special RC.RUN_CD seconds. True when a special changed.
function funCombo(ok) {
  if (!ok) { RAD.combo = 0; return false; }
  RAD.combo++; if (RAD.combo >= 2 && funComboOn()) tip(G.specials.length ? 'combo' : 'combohq');
  return RAD.combo % RC.RUN === 0 && radioBoost(RC.RUN_CD);
}
// After funCombo, on a right answer to a normal call: 1 meter bar, 2 from 5 in a row, 2 for the priority call.
function funBar(prio) {
  if (!FUNS || !FUNS.on) return;
  FUNS.bars = Math.min(FUNS.fill, FUNS.bars + (prio ? FUN.PRIO.BARS : RAD.combo >= FUN.X2_AT ? 2 : 1));
  tip('hqmeter');
}

/* ---------- radio medals and ranks (SPEC-FUN 5) ---------- */
const funPoints = () => Object.values(SAVE.md).reduce((a, b) => a + b, 0);   // medal points, 0 to 36
const funRank = p => p > 0 ? FUN.RANK.reduce((r, t, j) => p >= t ? j : r, 0) : -1;   // index into FUN_TXT.RANKS; -1: no rank yet

/* ---------- the priority call (SPEC-FUN 6.2) ---------- */
// From funStart. The draw mixes the battle's seed, the day and the number of battle starts on this page, so a restart
// can bring the surprise or take it away. FUNS.prioN: the number of the call that is the priority call, or -1.
function funPrio() {
  if (G.opt.mission === 0) return;   // never in Mission 1 (P9)
  const r = funRng(G.seed ^ 0x51f3 ^ Math.imul(API.daily().d, 2654435761) ^ Math.imul(++FUN_TRIES, 40503));
  FUNS.prioN = r() < FUN.PRIO.P ? FUN.PRIO.MIN + Math.floor(r() * (FUN.PRIO.MAX - FUN.PRIO.MIN + 1)) : -1;
}

/* ---------- the power-ups (SPEC-FUN 3.1) ---------- */
// From radioFinish when an order closes (H16, A-F-B4). t: the type. p: the point it lands on, in world units: the
// named point after a right answer or a time-up, the tapped point after a wrong one; for a repair p.g is the point's
// gate. full: a right answer; else half strength. Each effect is a TD mechanic that exists already. What looks random
// here uses rnd (Math.random), never G.rng (T102).
function funLand(t, p, full) {
  if (!FUNS || !p) return;
  if (t !== 'repair' && !(Number.isFinite(p.x) && Number.isFinite(p.y))) return;   // a smoke screen or a strike needs a place: two numbers (X64)
  if (t === 'smoke') { FUNS.smokes.push({x: p.x, y: p.y, r: FUN.R.smoke, t: FUN.SMOKE_T * (full ? 1 : FUN.HALF), e: FUN.SMOKE_PUFF, n: 0});
    for (let i = 0; i < FUN.SMOKE_FIRST; i++) funPuff(FUNS.smokes[FUNS.smokes.length - 1]);   // the screen stands at once (X64)
    sfx('pop', p.x); }
  else if (t === 'repair') {
    const g = p.g; if (!g) return;
    if (full && jobOn(g)) { cancelJobsOn(g); addSup(JOB_COST); }                  // nothing left to fix: the TD's team turns back and is paid back (CR8)
    if (g.open) { closeGate(g); if (!full) g.hp = Math.round(g.max * FUN.HALF); }  // the TD's banner "Gate X fixed"
    else {
      const hp0 = g.hp; g.hp = full ? g.max : Math.max(g.hp, Math.round(g.max * FUN.HALF));
      if (g.hp > hp0) { floater(g.x, g.y - 22, HEB_T.fixedv[0], '#8fc46a'); sfx('upg', g.x); dustHit(g.x, g.y - 6, true); }   // only when its health rose
    }
  } else if (t === 'air') {                                                        // the TD's air strike, as 13-shots.js:142 makes it
    if (funNearHome(p.x, p.y, FUN.R.air + FUN.AIR_HOME)) return;                    // never within 50 of a home or a greenhouse, whoever asks (F8, X64)
    G.strikes.push({id: 'air', x: p.x, y: p.y, r: FUN.R.air, t: 0, d: FUN.AIR_DELAY, dmg: FUN.AIR_DMG * (full ? 1 : FUN.HALF), fly: 0}); sfx('jet');
  } else return;
  ev('hqland', t);
}

/* ---------- called from 10-battle.js ---------- */
// A home or a greenhouse within r of the point (the TD's touchesHome, and the map's no-build boxes as in funGround).
function funNearHome(x, y, r) {
  return touchesHome(x, y, r) || (G.map.noBuild || []).some(b => dist(x, y, clamp(x, b[0], b[0] + b[2]), clamp(y, b[1], b[1] + b[3])) < r);
}
// One cloud of a smoke screen: the TD's grey debris cloud, wide and slow. Each next cloud stands 2.4 rad further round
// the point (the turn that spreads them evenly), at a distance within .6 of the radius that follows a fixed row, so
// the clouds cover the screen's ground and a little more, the same way every time (X64). The sprite hangs from a
// point near its foot, so it is set lower.
function funPuff(z) {
  const n = z.n++, a = n * FUN.SMOKE_TURN;
  let u = 0, f = .5;
  for (let k = n; k; k >>= 1) { if (k & 1) u += f; f /= 2; }   // 0, 1/2, 1/4, 3/4, 1/8 ...: any few clouds in a row lie evenly between the middle and the rim, with no chance in it
  const d = Math.sqrt(.04 + .96 * u) * z.r * FUN.SMOKE_IN;
  fxAdd({k: 'q', key: 'C', x: z.x + Math.cos(a) * d, y: z.y + Math.sin(a) * d * SQ + FUN.SMOKE_S * .27, s: FUN.SMOKE_S, d: FUN.SMOKE_D, al: FUN.SMOKE_AL});
}
// S23, in stepBattle right before stepFoes: HQ's smoke screens. Each one pins every enemy on open ground inside it
// (the TD's pin: slower, slower fire, slower gate cutting) and keeps its clouds coming (SPEC-FUN 3.1).
function funStep(dt) {
  if (!FUNS) return;
  for (let i = FUNS.smokes.length - 1; i >= 0; i--) {
    const z = FUNS.smokes[i]; z.t -= dt; if (z.t <= 0) { FUNS.smokes.splice(i, 1); continue; }
    for (const f of G.foes) if (!f.dead && !f.air && onOpenGround(f) && dist(f.x, f.y, z.x, z.y) < z.r) f.pin = Math.max(f.pin || 0, FUN.SMOKE_PIN);
    if ((z.e -= dt) <= 0) { z.e = FUN.SMOKE_PUFF; funPuff(z); }
  }
}
// S24, in finishBattle right before storeSave: the radio medal, the rank and the daily's reward of this battle, left
// in G.fun for the result (SPEC-FUN 5.1). r: 'win' or 'loss'. G.fun: {m: medal 0-3, best: it beats an earlier medal,
// first: the first medal ever (the result then shows the rules), up: the rank reached past Private or -1,
// hint: a win with 4 answers and no medal, daily: API.dailyWin's answer or null}.
function funFinish(r) {
  G.fun = null;
  if (!FUNS || !G.M) return;   // FUN_OFF, Hold the Line: nothing
  const i = G.opt.mission, a = RAD.asked, k = a ? RAD.right / a : 0, was = SAVE.md[i] || 0, p0 = funPoints();
  let m = 0;
  if (r === 'win' && a >= FUN.MEDAL_MIN) m = k >= FUN.MEDAL[2] && !FUNS.ordMiss ? 3 : k >= FUN.MEDAL[1] ? 2 : k >= FUN.MEDAL[0] ? 1 : 0;
  if (m > was) SAVE.md[i] = m;
  const first = m > 0 && !SAVE.seen.rvmedal; if (first) SAVE.seen.rvmedal = 1;
  const p1 = funPoints(), up = funRank(p1) > Math.max(0, funRank(p0)) ? funRank(p1) : -1;
  const daily = G.opt.daily && r === 'win' ? API.dailyWin(G.opt.d) : null;   // pays for the day it was picked (SPEC-FUN 7.3)
  G.fun = {m, best: m > was && was > 0, first, up, hint: r === 'win' && a >= FUN.MEDAL_MIN && !m, daily};
}
// S22, from stepWave, 3 s before the heavy vehicle: the banner, the TD's edge marker where it will drive in, and HQ's
// warning clip (SPEC-FUN 8.2). It draws no random number. FUNS.warnEnd is on the radio clock (real time), so safe-moment
// rule 13 (radioSafe, H16) keeps calls away until 300 ms after the clip, at 2x too (CR6).
function funHeavyWarn(route) {
  banner(hebB('hvy', FUN_TXT.HVY_BANNER), 'bad', 3);
  const r = G.north && G.north[route];
  if (r) { const p = funMarkAt(r); G.warn.push({x: p.x, y: p.y, a: p.a, t: FUN.HVY.WARN, max: FUN.HVY.WARN, fun: 1}); }   // an arrow on its street, drawn by funMark (S31, X64)
  let ms = 0;
  if (API && API.hqSay && (!API.sayHe || hebVoOk(null, true))) {   // it never sounds over another line: then the banner and the arrow warn alone (SPEC-HEB 5.4; HB L22)
    const h = API.hqSay('heavy', null, false); if (h && h.studio) { ms = Number.isFinite(h.ms) && h.ms > 0 ? h.ms : 0; duck(ms, 0); VO.end = Math.max(VO.end, RAD.clock + ms); RAD.sayEnd = Math.max(RAD.sayEnd, RAD.clock + ms); }
  }
  if (FUNS) FUNS.warnEnd = RAD.clock + ms + FUN.HVY.GAP_MS;
  ev('hvywarn');
}

// Where the warning's arrow stands on a street: 90 units down a street that comes in over the top edge (78 below the
// edge: under the banner on the smallest phone), 42 down one that comes in from a side (30 inside the edge: beside it).
function funMarkAt(r) { const e = routeAt(r, 0); return routeAt(r, FUN.HVY.MARK[e.x < 0 || e.x > W ? 1 : 0]); }
// S31, in drawOver's loop over G.warn: the heavy vehicle's arrow, on the street it will take, turned the way it will
// drive, in the TD triangle's red with a dark edge so that it reads on sand and on road. It blinks with the TD's own
// triangles (the loop skips the off half) and leaves with its entry in G.warn.
function funMark(w) {
  ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.a);
  ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-7, -8); ctx.lineTo(-2.5, 0); ctx.lineTo(-7, 8); ctx.closePath();
  ctx.fillStyle = '#e0604f'; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.stroke();
  ctx.restore();
}

/* ---------- called from 11-foes.js and 31-draw-things.js ---------- */
// S25, from killFoe when the heavy vehicle is stopped: up to 2 lost outpost points come back (SPEC-FUN 8.4).
// sup: the supply the bounty really added, as the HUD shows it. Each "+n" shows only what really came (P8); the
// banner shows every time. Never after the battle's result, never for a leak (leakFoe does not come here).
function funHeavyDown(f, sup) {
  if (G.result) return;
  const g = Math.min(PTS, G.pts + FUN.HVY.PTS) - G.pts;                 // up to 2 lost outpost points back, never past 20
  G.pts += g;
  if (g > 0) floater(G.base.x, G.base.y - 34, '+' + g, '#8fc46a');
  if (sup > 0) floater(f.x, f.y - 30, '+' + sup, AMBER);
  banner(hebB('hvystop', FUN_TXT.HVY_DOWN), 'good', 2.4); hebVo('hvystop');
  ev('hvydown');
}
// S26, from drawFoe: the heavy vehicle's big health bar at world (x, y), k = hp / max (SPEC-FUN 8.3): a black backing
// 42 by 6, a red fill 40 by 4, an amber frame 1 wide. Shown at full health too.
function bigBar(x, y, k) {
  const w = FUN.HVY.BAR[0], h = FUN.HVY.BAR[1];
  ctx.fillStyle = '#000'; ctx.fillRect(x - w / 2 - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = '#e0604f'; ctx.fillRect(x - w / 2, y, w * clamp(k, 0, 1), h);
  ctx.strokeStyle = AMBER; ctx.lineWidth = 1; ctx.strokeRect(x - w / 2 - 1.5, y - 1.5, w + 3, h + 3);
}

/* ---------- called from 40-hud.js ---------- */
// The ring's arcs (SPEC-FUN 3.3): n arcs on a circle of radius 17 around (19, 19), with 8 degree gaps, starting at
// the top, clockwise. The first b are filled (.on).
function funArcs(n, b) {
  const pt = d => { const a = d * Math.PI / 180; return (19 + 17 * Math.cos(a)).toFixed(2) + ' ' + (19 + 17 * Math.sin(a)).toFixed(2); };
  let h = '';
  for (let i = 0; i < n; i++) { const a0 = -90 + 4 + i * 360 / n, a1 = -90 - 4 + (i + 1) * 360 / n;
    h += '<path class="seg' + (i < b ? ' on' : '') + '" d="M' + pt(a0) + 'A17 17 0 0 1 ' + pt(a1) + '"/>'; }
  return h;
}
const funMeterAria = (b, n) => FUN_TXT.METER.replace('{b}', b).replace('{n}', n);
// S27, in buildHud: the commander portrait inside the HQ meter ring. The ring is built off (.pw.off hides it,
// 41-hq.css); hudMeter turns it on when this battle has orders.
function hudMeterHtml() {
  const n = G && G.opt.mod === 'hq3' ? FUN.HQ3 : FUN.FILL;
  return '<span class="pw off" id="hqm" role="img" aria-label="' + esc(funMeterAria(0, n)) + '">' +
    '<i class="post" aria-hidden="true"></i><svg class="pwr" viewBox="4 4 30 30" aria-hidden="true">' + funArcs(n, 0) + '</svg></span>';
}
// S27, every frame from hudBattle (and from funStart): the ring's arcs, .full, .off and aria-label, written only when
// bars, fill, on or ready changed. .full (the pulse) only while the meter is full and an order could open now (P6).
function hudMeter() {
  const el = $('hqm'); if (!el || !HUD.last) return;
  const on = !!(FUNS && FUNS.on), n = FUNS ? FUNS.fill : G && G.opt.mod === 'hq3' ? FUN.HQ3 : FUN.FILL, b = on ? Math.min(n, FUNS.bars) : 0;
  const full = on && b >= n && !!FUNS.ready, key = (on ? 1 : 0) + '|' + b + '|' + n + '|' + (full ? 1 : 0);
  if (HUD.last.hqm === key) return;
  HUD.last.hqm = key;
  const segs = el.querySelectorAll('.seg');
  if (segs.length !== n) el.querySelector('.pwr').innerHTML = funArcs(n, b);
  else segs.forEach((g, i) => g.setAttribute('class', i < b ? 'seg on' : 'seg'));
  el.className = 'pw' + (on ? '' : ' off') + (full ? ' full' : '');
  el.setAttribute('aria-label', funMeterAria(b, n));
}
// S27, every frame from hudBattle: the chip #combo, "{n} in a row" in Hebrew (H18; the tip that comes with it says it in English), written only when the combo changed (SPEC-FUN 4).
// Hidden below 2, where the combo does nothing (funComboOn) and on a result; .hot from 5; a bump each time it grows.
// #combo is one element of body.html that outlives a battle, and buildHud empties HUD.last: the first frame of a
// battle therefore always writes (HUD.last.combo is undefined), so a chip left by the battle before is hidden.
function hudCombo() {
  const el = $('combo'); if (!el || !HUD.last) return;
  const thru = G && (G.aim || G.place) ? 'none' : ''; if (HUD.last.comboP !== thru) { HUD.last.comboP = thru; el.style.pointerEvents = thru; }   // a tap on the chip says what it means (58-heb.js), but it is never in the way of a shot or a card
  const n = RAD && RAD.combo >= 2 && funComboOn() && !G.result ? RAD.combo : 0, was = HUD.last.combo;
  if (was === n) return;
  HUD.last.combo = n;
  el.hidden = !n; if (!n) { el.className = ''; return; }
  el.innerHTML = hebJ('inarow', '<bdi>' + n + '</bdi> ' + hebH('inarow'), FUN_TXT.COMBO.replace('{n}', n));
  el.setAttribute('aria-label', FUN_TXT.COMBO_ARIA.replace('{n}', n));
  el.className = n >= FUN.X2_AT ? 'hot' : '';
  if (n > (was || 0)) { void el.offsetWidth; el.classList.add('bump'); }   // the class is taken off and put back across a layout, so the 160 ms bump runs again on every growth
}

/* ---------- called from 50-screens.js ---------- */
// What the app says about the daily today: {d, done, run, n, stars} (API.daily, SPEC-FUN 10.1), or null when there is
// no day to play: no API, or a day that is not a whole number from 1 to 1,000,000 (the app's default answer has d 0).
// These are the days loadSave keeps in SAVE.dly and SAVE.dck (S30), so a pick made here is never dropped at the next mount.
function funDay() {
  const y = API && API.daily ? API.daily() : null;
  return y && Number.isInteger(y.d) && y.d >= 1 && y.d <= 1e6 ? y : null;
}
// Today's mission of the day: null, or {d, mi, mod, done, run, stars} (SPEC-FUN 7.1). Null: no daily block. It opens
// with the first win of Mission 3 and picks among the won Missions 3-12 and the 4 modifiers, seeded by the day number
// (funRng, never G.rng). The first pick of a day stays on this device (SAVE.dly), so it is the same all day, also when a
// win adds a mission to the list; a pick for another day, of a mission not won or with an unknown modifier is replaced.
// A checkpoint left by another day's daily is deleted here (SPEC-FUN 7.2).
// Can the day's modifier m do anything in a battle begun now? Fast HQ needs orders (3 code words among the battle's words, as in
// funStart), Rich supply needs the radio; else the briefing would promise something the battle does not have (SPEC-FUN 7.1, X74).
function funModOk(m) {
  if (m !== 'hq3' && m !== 'pay3') return true;
  const d = API ? API.deck({gw: HEB_GW}) : null, its = !RADIO_OFF && d && typeof d === 'object' && Array.isArray(d.items) && !d.quiet ? d.items : [];
  return its.length >= 3 && (m === 'pay3' || !HQ_OFF && its.filter(x => x.mk).length >= 3);
}
function funDaily() {
  const y = funDay(); if (FUN_OFF || !y || !(SAVE.stars[FUN.DAILY.FROM] > 0)) return null;
  const won = []; for (let i = FUN.DAILY.FROM; i < MISSIONS.length; i++) if (SAVE.stars[i] > 0) won.push(i);
  let c = SAVE.dly;
  if (!(c && c.d === y.d && won.includes(c.mi) && FUN.MODS.includes(c.mod))) {
    const r = funRng(Math.imul(y.d, 2654435761) ^ 0xd1e7), mi = won[Math.floor(r() * won.length)];
    let mod = FUN.MODS[Math.floor(r() * FUN.MODS.length)];
    if (!funModOk(mod)) { const can = FUN.MODS.filter(funModOk); mod = can[Math.floor(r() * can.length)]; }   // drawn again among those that work
    c = SAVE.dly = {d: y.d, mi, mod};
    storeSave();
  }
  if (SAVE.dck && SAVE.dck.d !== c.d) { delete SAVE.dck; storeSave(); }
  return {d: c.d, mi: c.mi, mod: c.mod, done: y.done, run: y.run, stars: y.stars};
}
// The daily's own checkpoint (SAVE.dck) when it is for this day, mission and modifier, else null (SPEC-FUN 7.2).
// o: {d, mod}, a briefing's dly or a battle's G.opt. It never reads the campaign's checkpoint, SAVE.ck.
function funDck(mi, o) { const k = SAVE.dck; return k && o && k.d === o.d && k.m === mi && k.mod === o.mod ? k : null; }
// Battle home, after SPEC's radio line: the two rank lines, or '' with no medal points (SPEC-FUN 1.2, 5.2).
// One rank line: k 'rank' (Battle home) or 'newrank' (the result), j the rank's place in FUN_TXT.RANKS.
function funRankLine(k, j) {
  const R = FUN_TXT.RANKS[j], r = 'r' + (j + 1), ks = k + ' ' + r, e = (k === 'rank' ? FUN_TXT.RANK : FUN_TXT.RANK_UP).replace('{r}', R[0]).replace('{tr}', R[2]);
  return '\ud83c\udf96\ufe0f ' + hebJ(ks, hebH(k) + ': ' + hebH(r), e) + hebG(ks, e);
}
function funRankHtml() {
  const p = funPoints(), j = funRank(p);
  if (j < 0) return '';
  const q = FUN.RANK[j + 1], ks = 'mdpts ' + (q ? 'nextrank' : 'toprank'), e = (q ? FUN_TXT.POINTS : FUN_TXT.POINTS_TOP).replace('{p}', p).replace('{q}', q);
  return '<p class="sub small">' + funRankLine('rank', j) + '</p><p class="sub small">' +
    hebJ(ks, hebH('mdpts') + ': <bdi>' + p + '/36</bdi> \u00b7 ' + (q ? hebH('nextrank') + ': <bdi>' + q + '</bdi>' : hebH('toprank')), e) + hebG(ks, e) + '</p>';
}
// Battle home, first in the list: the daily block button.dly#bdaily, or '' when funDaily() is null (SPEC-FUN 1.2).
// Not a .mis and with no data-i: the TD's loop over .mis never binds it (CR2); openCamp sets its handler (S28).
// <b> the name, <i> "+10 stars" or "Done", <span> "Mission {n}: {name} \u00b7 {modifier}" and, from 2 in a row, the run (X1).
let FUN_DREW = '';   // what the block was made from last, for funWake (the data: its small English may be paler the next time)
function funDailyHtml() { const c = funDaily(); FUN_DREW = JSON.stringify(c); return funBlock(c); }
function funBlock(c) {
  if (!c) return '';
  const T = FUN_TXT, M = MISSIONS[c.mi], m = T.MODS[c.mod], run = c.run >= 2, s = T.DAILY_STARS.replace('{s}', c.stars), ks = 'mission_n ' + M.h + ' ' + m[2] + (run ? ' inarow' : '');
  const e = T.DAILY_SPAN.replace('{n}', c.mi + 1).replace('{name}', hebEn(M)).replace('{mod}', m[0]) + (run ? T.DAILY_RUN.replace('{run}', c.run) : '');
  const he = hebH('mission_n', c.mi + 1) + ': ' + hebH(M.h) + ' \u00b7 ' + hebH(m[2]) + (run ? ' \u00b7 ' + hebH('inarow') + ':&nbsp;<bdi>' + c.run + '</bdi>' : '');
  return '<button class="dly" id="bdaily"><b>\ud83d\udcc5 ' + hebHG('daily', T.DAILY_H1) + '</b><i>' +
    (c.done ? hebHG('done', T.DAILY_DONE) : hebJ('stars', '<bdi>+' + c.stars + '</bdi> ' + hebH('stars'), s) + hebG('stars', s)) + '</i><span>' + hebJ(ks, he, e, m[1]) + hebG(ks, e) + '</span></button>';
}
// The page comes back (the phone was locked on Battle), or the app says that the learner's record grew (another device's came in from
// the cloud, 17-battle.js btNews). Battle home is drawn again, at the same place of its list, when it would look different now: after a
// night it went on saying "Done" for a mission of the day that was open again. A briefing of the daily that pays no more gives
// way to today's; one whose daily was won on the other device meanwhile promises no more stars: its block "Today: ..." alone is
// written again (X78). A battle, a result, any other briefing and the list of maps are left alone.
function funWake() {
  if (!ROOT || !API || document.hidden) return;
  const c = $('camp'), b = $('brief');
  if (c && !c.hidden && $('cclose')) {
    const was = FUN_DREW, more = funGrown(); if (JSON.stringify(funDaily()) === was && !more) return;
    const at = c.querySelector('.scroll'), y = at ? at.scrollTop : 0; openCamp();
    const sc = c.querySelector('.scroll'); if (sc) sc.scrollTop = y;
  } else if (b && !b.hidden && FUN_BRIEF) {
    if (funStale(FUN_DLY)) { funToday(); return; }
    const x = b.querySelector('.meet.rew'), t = document.createElement('div'); t.innerHTML = funTodayHtml(FUN_DLY);
    if (x && t.firstChild && x.outerHTML !== t.innerHTML) x.replaceWith(t.firstChild);
  }
}
ON(() => document, 'visibilitychange', funWake);
// Takes in what the app's record has more than SAVE: stars, medals and best scores of another device. True when there was something.
function funGrown() {
  const r = API.bt(); let more = false;
  for (const [a, o] of [[r.st, SAVE.stars], [r.md, SAVE.md], [r.best, SAVE.best]]) for (const k in a) if (a[k] > (o[k] || 0)) { o[k] = a[k]; more = true; }
  return more;
}
// Does the app still pay a win of the pick o? Today's until it is won; yesterday's while neither it nor today's is won (btDailyWin).
const funOpen = (o, y) => !!y && (o.d === y.d ? !y.done : o.d === y.d - 1 && !(y.run > 0));
// A pick of an earlier day that pays no more: today's is worth more than playing that one again.
const funStale = o => { const y = funDay(); return !!y && !!o && o.d < y.d && !funOpen(o, y); };
// Today's briefing in place of a stale one, or Battle home where there is none.
function funToday() { const c = funDaily(); if (c) openBrief(c.mi, null, {mod: c.mod, d: c.d}); else openCamp(); }
// Battle home, after mission i's stars: its radio medal <em class="md" ...>, or '' with none (SPEC-FUN 1.2).
function funPipHtml(i) {
  const m = SAVE.md[i];
  return m >= 1 && m <= 3 ? '<em class="md" role="img" aria-label="' + esc(FUN_TXT.MEDAL_ARIA[m]) + '">' + FUN_TXT.PIP[m] + '<small>' + hebHG(FUN_TXT.PIP_K[m], FUN_TXT.PIP_WORD[m]) + '</small></em>' : '';
}
// Briefing, right after the commander: the .meet.rew block "Today: {modifier}", or '' when dly is null (SPEC-FUN 1.3).
// dly: {mod, d}, the pick of day d (the daily block's handler reads funDaily() at the tap). After the modifier's line:
// "Win it for +10 stars, once a day." exactly while the app would pay a win of that pick, else "Done today. Play it again
// for fun." (the app pays once a day, SPEC-FUN 7.3). A briefing left open over midnight still holds yesterday's pick, which
// pays for its own day (CR7): that is so while neither yesterday's nor today's daily is won, and then the app's run is 0.
function funTodayHtml(dly) {
  FUN_BRIEF = dly ? dly.d : 0; FUN_DLY = dly || null;   // for funLeft and funWake: openBrief calls this at every draw of every briefing, the daily's or not
  const m = dly ? FUN_TXT.MODS[dly.mod] : null; if (!m) return '';
  const y = funDay(), open = funOpen(dly, y), ks = 'today ' + m[2], e = FUN_TXT.DAILY_TODAY.replace('{mod}', m[0]), w = open ? FUN_TXT.DAILY_WIN.replace('{s}', y.stars) : FUN_TXT.DAILY_AGAIN;
  return '<div class="meet rew"><p><b>' + hebJ(ks, hebH('today') + ': ' + hebH(m[2]), e, m[1]) + '</b>' + hebG(ks, e + '. ' + m[1]) + '<span class="l2">' +
    (open ? hebJ('stars onceday', '<bdi>+' + y.stars + '</bdi> ' + hebH('stars') + ' \u00b7 ' + hebH('onceday'), w) + hebG('stars onceday', w)
      : hebJ('done today', hebH('done') + ' ' + hebH('today'), w) + hebG('done today', w)) + '</span></p></div>';
}
// "Learn today's words first" and "Check my words first" close Battle from a briefing; "Back to Battle" opens it again on
// that briefing (SPEC 1.9, X68), but the app sends the mission's number alone. So the page remembers here whether it was the
// daily's. FUN_BRIEF: the day of the daily whose briefing was drawn last, 0 for any other briefing. FUN_LEFT: the same for
// the briefing Battle was last closed from (funLeft, called by twUnmount). Battle closed from another screen changes
// nothing: a look at another briefing between the round and "Back to Battle" neither loses the daily nor makes one.
// FUN_DLY: the pick itself, {mod, d}, or null.
let FUN_BRIEF = 0, FUN_LEFT = 0, FUN_DLY = null;
function funLeft() { const b = $('brief'); if (b && !b.hidden) FUN_LEFT = FUN_BRIEF; }
// twMount: what to open the briefing of mission mi with. {mod, d}, today's pick, when Battle was closed from its briefing
// (the same day, this mission); else undefined, the campaign's briefing.
function funBack(mi) {
  const c = FUN_LEFT ? funDaily() : null;
  return c && c.d === FUN_LEFT && c.mi === mi ? {mod: c.mod, d: c.d} : undefined;
}
// The reveal block of each power-up: shown at a briefing once its type is unlocked (SPEC-FUN 1.1, 1.3).
const FUN_RV = Object.freeze({smoke: 'rvorder', repair: 'rvrepair', air: 'rvair'});
// Briefing: the reveal keys to show for mission mi, at most 2 of rvorder, rvrepair, rvair, in that order, each for an
// unlocked type and not yet in SAVE.seen (SPEC-FUN 1.1, 1.3); the rest wait for the next briefing. [] before Mission 3
// (orders start there), for Hold the Line (mi null) and with FUN_OFF. openBrief marks them seen at Deploy, not at Back.
// [] too while no order can come to this learner (fewer than 3 code words among their words, funModOk): the block would
// explain a meter that never fills. It is not marked then, so it shows once the words are there (X78).
function funRvKeys(mi) {
  if (FUN_OFF || !(mi >= FUN.FROM) || !funModOk('hq3')) return [];
  return FUN.TYPES.filter(funUnlocked).map(t => FUN_RV[t]).filter(k => !SAVE.seen[k]).slice(0, 2);
}
// Briefing, after the TD's meet blocks: one .meet.rv block per key, a title and a text, no art (SPEC-FUN 1.3).
function funRvHtml(keys) {
  return keys.map(k => FUN_TXT.RV[k]).filter(Boolean).map(t => '<div class="meet rv"><p>' + hebNew(t[2], t[0]) + '<span class="les">' + hebLes(t[1]) + '</span></p></div>').join('');   // the text explains the game: English that never fades
}
// Result, after the TD's own reward block: FUN's first-win block for this battle, in the TD's own markup, or ''
// (SPEC-FUN 1.5). Only on the first win of Mission 2, 3, 4 or 6 (G.firstWin, set by finishBattle): never on a second
// win, a loss, a daily (always a mission already won), Hold the Line or with FUN_OFF. The three about HQ orders (all but the
// mission of the day's) only for a learner to whom orders can come (X78).
function funRewHtml() {
  if (FUN_OFF || !G || !G.M || G.result !== 'win' || !G.firstWin) return '';
  const t = G.opt.mission === FUN.DAILY.FROM || funModOk('hq3') ? FUN_TXT.REW[G.opt.mission] : null;
  return t ? '<div class="meet rew"><p>' + hebNew(t[0], t[1]) + '</p></div>' : '';
}
/* === 62-look.js === */
// The look layer (step G4, notes/battle/SPEC-LOOK.md): more for the eye, nothing for the rules.
// It never changes what the battle decides. It only reads the places it is handed, keeps its own particles in LOOK.p,
// takes its chance from Math.random alone (never G.rng), and moves on the battle's own clock, so it stands still when
// the battle is paused or held by a radio call. LOOK.on = false gives every frame as it was before this file.
// The TD's own functions are not edited for it: this file wraps ten of them (blast, tracer, flash, dustHit, stepFx,
// drawFx, drawMan, drawThing, bakeGround, renderBattle); each wrapper calls the original, with what it was given.
// The layer watches what a frame takes and sheds its own cost before the TD has to lower its sharpness (the TD does
// that at 22 ms a frame): LOOK.lvl 2 is everything; 1 is without cloud shadows and the lighter soldiers, with half the
// particles; 0 is without particles too, and the next battle's ground is baked as the TD bakes it. A level, once
// shed, stays shed until the game is opened again, unless shedding did not help (lookPace: a phone held at 30 a second).
// Below level 0 there is one step more: the light (63-light.js, lightPace).
const LOOK = {on: true, calm: false, lvl: 2, p: [], n: 0, shake: 0, off: '', spr: null, cl: null, last: 0, ft: 0, fn: 0, fq: 0, tt: 0, free: false, back: false, cut: false,
  MAX: 220,      // particles at most at level 2 (half of it at level 1, none at level 0)
  SLOW: .019,    // a mean frame longer than this (seconds) over FRAMES running frames sheds a level
  FRAMES: 45,
  CAP: .06,      // no frame counts for more (seconds)
  LIFT: .16,     // how much lighter a soldier is drawn at level 2, so the figures read on the dark ground
  MAN: 1.25,     // soldiers, dogs and engineers are drawn this much larger (the TD draws them at 80% of the map's scale)
  VEH: 1.12,     // vehicles, the tank and drones
  PPU: 3,        // ground pixels per world unit on sharp screens: the map art's own size (the TD bakes 2)
  SHAKE: 3.2};   // the hardest shake, in world units
function lookReset() { LOOK.p.length = 0; LOOK.n = 0; LOOK.shake = 0; LOOK.ft = 0; LOOK.fn = 0; LOOK.fq = 0; LOOK.tt = 0; LOOK.free = false; if (LOOK.off && cv) cv.style.transform = ''; LOOK.off = '';
  LOOK.cl = [0, 1, 2].map(i => ({x: Math.random() * W, y: H * (.18 + i * .3) + (Math.random() - .5) * 60, r: 95 + Math.random() * 45, v: 2.5 + Math.random() * 2})); }   // three cloud shadows
function lookCap() { return LOOK.lvl >= 2 ? LOOK.MAX : LOOK.lvl === 1 ? LOOK.MAX >> 1 : 0; }
function lookAdd(o) { if (LOOK.p.length < lookCap()) { o.t = 0; LOOK.p.push(o); } return o; }
// What a frame takes, from the times the frames are drawn at (seconds). A pause or a hidden tab says nothing (over 1 s), and
// one stall says little: no frame counts for more than CAP. On a phone so slow that most frames take .2 s and more (they were
// left out once, and it got no help at all) a count ends after 3 s, not after 45 frames, which would take 15 s there (X78).
// 30 pictures a second, quite even, and not one quicker in this battle (LOOK.free: 5 of a count's 45 under 27 ms): either the
// phone saves power and is held at 30 however quick it is, or each picture takes it a little too long. Drawing less tells: the
// levels go one by one as on any slow phone, then the TD's sharpness on a screen that has more than 2 (LOOK.cut). When a picture
// is quicker then, it stays so. When none is, they were not the reason: they come back, once (LOOK.back), and from then on an
// even 30 is not slow. At level 0 the counts go to the light, by the same rule.
function lookPace(now) {
  const dt = now - LOOK.last; LOOK.last = now;
  if (!LOOK.on || !G || G.paused || G.over || !(dt > 0) || dt > 1) return;
  LOOK.ft += Math.min(dt, LOOK.CAP); LOOK.tt += dt; if (dt < .027) LOOK.fq++; if (++LOOK.fn < LOOK.FRAMES && LOOK.tt < 3) return;
  if (LOOK.fq > 4) { LOOK.free = true; LOOK.cut = false; }
  const mean = LOOK.ft / LOOK.fn, slow = mean > LOOK.SLOW, held = !LOOK.free && mean <= .037;
  if (LOOK.lvl === 0) { lightPace(slow && !held);
    if (slow && held && !LOOK.back) {
      if (DPRCAP > 2 && (window.devicePixelRatio || 1) > 2) { LOOK.cut = true; DPRCAP = 2; fit(); }
      else { LOOK.back = true; LOOK.lvl = 2; if (LOOK.cut) { LOOK.cut = false; DPRCAP = 3; fit(); } } } }
  else if (slow && !(held && LOOK.back)) LOOK.lvl--;
  LOOK.ft = 0; LOOK.fn = 0; LOOK.fq = 0; LOOK.tt = 0;
}
// A soft round light or cloud, made once per colour and stretched as needed.
function lookSoft(rgb) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(' + rgb + ',1)'); r.addColorStop(.35, 'rgba(' + rgb + ',.55)'); r.addColorStop(1, 'rgba(' + rgb + ',0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return c;
}
function lookSprites() { return LOOK.spr || (LOOK.spr = {w: lookSoft('255,240,205'), m: lookSoft('118,116,106'), d: lookSoft('196,176,138'), k: lookSoft('0,0,0')}); }
// How sharp to bake the ground: the art's own 3 px per unit on a sharp screen, the TD's 2 elsewhere and at level 0.
function lookPPU() { return LOOK.on && LOOK.lvl > 0 && (window.devicePixelRatio || 1) >= 1.5 ? LOOK.PPU : GROUND_PPU; }
// A little warm light over the whole map and slightly darker corners: the colours gain depth, the middle stays clear.
function lookGrade(g) {
  g.save(); g.globalAlpha = 1;
  g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,220,160,.2)'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'multiply';
  const v = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .74); v.addColorStop(0, '#fff'); v.addColorStop(1, '#b9b9b9');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.restore();
}
// ---- what happens on the field
function lookBlast(x, y, size, big) {
  const k = LOOK.lvl < 2 ? .5 : 1;
  lookAdd({k: 'f', x, y: y - size * .1, r: size * (big ? 1.25 : .85), d: big ? .22 : .14, a: big ? .8 : .55});
  if (!LOOK.calm) lookAdd({k: 'r', x, y, r0: size * .25, r1: size * (big ? 1.5 : 1.15), d: big ? .45 : .32});
  const ns = Math.round(clamp(size / 3.2, 4, 16) * k), nc = Math.round(clamp(size / 9, 1, 6) * k);
  for (let i = 0; i < ns; i++) { const a = Math.random() * TAU, v = (45 + Math.random() * 85) * (big ? 1.25 : 1); lookAdd({k: 's', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * SQ - 18, d: .3 + Math.random() * .4, hot: i % 3 === 0}); }
  for (let i = 0; i < nc; i++) { const a = Math.random() * TAU, v = 22 + Math.random() * 40; lookAdd({k: 'c', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * SQ, z: 1, vz: 38 + Math.random() * 46, d: .6 + Math.random() * .5}); }
  if (big || size >= 30) for (let i = 0; i < (LOOK.lvl < 2 ? 1 : 3); i++) lookAdd({k: 'm', x: x + (Math.random() - .5) * size * .5, y: y - Math.random() * size * .2, r: size * (.28 + Math.random() * .14), d: 1.1 + Math.random() * .7, vx: 0, vy: -(5 + Math.random() * 6)});
  if (!LOOK.calm) LOOK.shake = Math.max(LOOK.shake, clamp(size / 60, .15, big ? 1 : .7));
}
function lookTracer(x0, y0, x1, y1, col) {
  lookAdd({k: 'g', x: x0, y: y0, x1, y1, d: .08, col: col || '#ffe9a8'});
  if (LOOK.n++ % (LOOK.lvl < 2 ? 4 : 2)) return;   // every second shot throws sparks where it lands (every fourth at level 1)
  lookAdd({k: 'f', x: x1, y: y1, r: 5, d: .08, a: .5});
  for (let i = 0; i < 2; i++) { const a = Math.random() * TAU, v = 30 + Math.random() * 40; lookAdd({k: 's', x: x1, y: y1, vx: Math.cos(a) * v, vy: Math.sin(a) * v * SQ - 10, d: .16 + Math.random() * .14, hot: false}); }
}
function lookMuzzle(x, y, size) { lookAdd({k: 'f', x, y: y + 2, r: (size || 10) * 1.5, d: .07, a: .4}); }
function lookDust(x, y, hard) { for (let i = 0; i < (LOOK.lvl < 2 ? 1 : 2); i++) lookAdd({k: 'd', x: x + (Math.random() - .5) * 4, y, r: hard ? 5 : 4, d: .45 + Math.random() * .25, vx: (Math.random() - .5) * 12, vy: -(3 + Math.random() * 6)}); }
// ---- the clock (the battle's own dt) and the picture
function lookStep(dt) {
  const p = LOOK.p; if (LOOK.lvl > 1 && DPRCAP < 3 && (window.devicePixelRatio || 1) > 2) LOOK.lvl = 1;   // the TD lowered its sharpness because frames were slow: go easy
  for (let i = p.length - 1; i >= 0; i--) { const o = p[i]; o.t += dt; if (o.t >= o.d) { p[i] = p[p.length - 1]; p.pop(); continue; }
    switch (o.k) {
      case 's': o.x += o.vx * dt; o.y += o.vy * dt; o.vx *= 1 - 3.2 * dt; o.vy = o.vy * (1 - 3.2 * dt) + 60 * dt; break;
      case 'c': o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.vz -= 220 * dt; if (o.z < 0) { o.z = 0; o.vz *= -.35; o.vx *= .5; o.vy *= .5; } break;
      case 'm': case 'd': o.x += o.vx * dt; o.y += o.vy * dt; break;
    } }
  if (LOOK.shake > 0) LOOK.shake = Math.max(0, LOOK.shake - dt * 3.2);
  if (LOOK.cl && !LOOK.calm) for (const c of LOOK.cl) { c.x += c.v * dt; if (c.x - c.r * 1.4 > W) c.x = -c.r * 1.4; }   // the clouds drift east and come round again
}
function lookDraw() {
  const p = LOOK.p, S = lookSprites(), g = ctx; g.save();
  if (LOOK.cl && LOOK.lvl >= 2) { g.globalAlpha = .15; for (const c of LOOK.cl) g.drawImage(S.k, c.x - c.r * 1.4, c.y - c.r, c.r * 2.8, c.r * 2); g.globalAlpha = 1; }   // cloud shadows pass over the land
  for (const o of p) { const k = o.t / o.d;   // first what covers: smoke, dust, flying bits
    if (o.k === 'm' || o.k === 'd') { const r = o.r * (1 + k * (o.k === 'm' ? 1.1 : .8)); g.globalAlpha = (o.k === 'm' ? .34 : .4) * (1 - k); g.drawImage(o.k === 'm' ? S.m : S.d, o.x - r, o.y - r * .8, r * 2, r * 1.6); }
    else if (o.k === 'c') { g.globalAlpha = Math.min(1, (1 - k) * 2); g.fillStyle = '#1c1a15'; g.fillRect(o.x - .7, o.y - o.z - .7, 1.4, 1.4); } }
  g.globalCompositeOperation = 'lighter';
  for (const o of p) { const k = o.t / o.d;   // then what shines: flashes, rings, sparks, the glow of a shot
    if (o.k === 'f') { const r = o.r * (1 + k * .4); g.globalAlpha = o.a * (1 - k) * (1 - k); g.drawImage(S.w, o.x - r, o.y - r * .85, r * 2, r * 1.7); }
    else if (o.k === 'r') { const r = lerp(o.r0, o.r1, 1 - (1 - k) * (1 - k)); g.globalAlpha = .3 * (1 - k); g.strokeStyle = '#ffe6b4'; g.lineWidth = lerp(1.3, .3, k); el(g, o.x, o.y, r, r * SQ); g.stroke(); }
    else if (o.k === 's') { g.globalAlpha = 1 - k; g.strokeStyle = o.hot ? '#ffb060' : '#ffe6a0'; g.lineWidth = .9; g.beginPath(); g.moveTo(o.x, o.y); g.lineTo(o.x - o.vx * .04, o.y - o.vy * .04); g.stroke(); }
    else if (o.k === 'g') { g.globalAlpha = .16 * (1 - k); g.strokeStyle = o.col; g.lineWidth = 2; g.beginPath(); g.moveTo(o.x, o.y); g.lineTo(o.x1, o.y1); g.stroke(); } }
  g.restore();
}
// ---- the wrappers: each calls the TD's own function first, unchanged, and then adds to the picture
{ const f = blast; blast = function (x, y, size, big) { const r = f(x, y, size, big); if (LOOK.on && G) lookBlast(x, y, size, big); return r; }; }
{ const f = tracer; tracer = function (x0, y0, x1, y1, col) { const r = f(x0, y0, x1, y1, col); if (LOOK.on && G) lookTracer(x0, y0, x1, y1, col); return r; }; }
{ const f = flash; flash = function (x, y, a, size) { const r = f(x, y, a, size); if (LOOK.on && G) lookMuzzle(x, y, size); return r; }; }
{ const f = dustHit; dustHit = function (x, y, hard) { const r = f(x, y, hard); if (LOOK.on && G) lookDust(x, y, hard); return r; }; }
{ const f = stepFx; stepFx = function (dt) { f(dt); if (LOOK.on) lookStep(dt); }; }
{ const f = drawFx; drawFx = function () { f(); if (LOOK.on) lookDraw(); }; }
// A soldier (or a dog) is drawn a little lighter at level 2: the same picture once more, added to itself. Never while it
// fades away or falls.
{ const f = drawMan; drawMan = function (id, view, x, y, flip, mode, ph, fr, sc, alpha, fl) {
    return f(id, view, x, y, flip, mode, ph, fr, sc, alpha, LOOK.on && LOOK.lvl >= 2 && alpha === undefined && mode !== 'die' ? Math.max(fl || 0, LOOK.LIFT) : fl); }; }
// Soldiers, dogs, vehicles and drones are drawn larger: very small figures are hard to read on a phone. Only the picture
// grows. The whole thing is drawn through a scale around its own foot point, so its shadow, its bar and its marks grow
// with it, a squad spreads a little, and nothing the battle knows (places, ranges, where a shot starts) moves.
function lookScale(o) {
  if (o.k === 'unit') return o.st.bunker || o.st.dome ? 1 : o.st.tank ? LOOK.VEH : LOOK.MAN;
  if (o.k === 'foe') return o.cls === 'veh' || o.air ? LOOK.VEH : LOOK.MAN;
  return o.k === 'dog' || o.k === 'eng' ? LOOK.MAN : 1;
}
{ const f = drawThing; drawThing = function (o, now) {
    const m = LOOK.on ? lookScale(o) : 1;
    if (m === 1) return f(o, now);
    ctx.save(); ctx.translate(o.x, o.y); ctx.scale(m, m); ctx.translate(-o.x, -o.y); f(o, now); ctx.restore(); }; }
// The ground: baked as the TD bakes it, then once more at the art's own sharpness where the screen can show it, then graded.
{ const f = bakeGround; bakeGround = function (mapDef) {
    f(mapDef); lookReset(); LOOK.calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (!LOOK.on || !GC) return;
    const ppu = lookPPU();
    if (ppu !== GROUND_PPU) { GC.width = W * ppu; GC.height = H * ppu; GG = GC.getContext('2d'); GG.setTransform(ppu, 0, 0, ppu, 0, 0);
      const im = IMG[mapDef.img]; if (im) GG.drawImage(im, 0, 0, W, H); else { GG.fillStyle = '#4a4a38'; GG.fillRect(0, 0, W, H); }
      for (const p of mapDef.props || []) propShadow(GG, p[0], p[1], p[2]); }
    lookGrade(GG); }; }
// The shake: the canvas itself is nudged (a style, so nothing in the picture or in the rules moves), only while the
// battle runs, and never for a player who asked for less motion.
{ const f = renderBattle; renderBattle = function (now) {
    lookPace(now); f(now); if (!cv) return;
    let off = '';
    if (LOOK.on && !LOOK.calm && LOOK.shake > 0 && G && !G.paused && !G.hold && !G.over) { const a = LOOK.shake * LOOK.shake * LOOK.SHAKE * (VIEW.w / W);
      off = 'translate(' + ((Math.random() * 2 - 1) * a).toFixed(1) + 'px,' + ((Math.random() * 2 - 1) * a * .7).toFixed(1) + 'px)'; }
    if (off !== LOOK.off) { cv.style.transform = off; LOOK.off = off; } }; }
/* === 63-light.js === */
// The light layer (step G5, notes/battle/SPEC-LOOK.md 10): the hour and the weather of every battle, and light that
// moves: lamps, the outpost's searchlight, flares, fires, blasts and shots light up the land around them.
// The rule of the look layer below it (62-look.js) holds here too: for the eye only. It reads the places it is handed,
// keeps its own state in LIGHT, takes its chance from Math.random alone (never G.rng) and moves on the battle's own
// clock. LOOK.on = false switches it off as well.
//
// How the dark is made: a small canvas (a quarter of the map's units) is filled with the hour's own light, every lamp and
// fire adds a soft round light to it, and then it is multiplied over the picture. Where the light is full the picture
// is the daylight picture. The enemy always carries a little light of its own, so nobody has to look for it.

// An hour or a weather. a, b: its light at the top and at the foot of the map; lamp: how far the lamps are on;
// sun: how long a cast shadow is, which way it falls (radians on the screen) and how dark it is; rain, dust, mist: 0 to 1.
const HOURS = {
  day: {a: [255, 255, 255], b: [255, 255, 255], lamp: 0, sun: [9, .5, .3], rain: 0, dust: 0, mist: 0},
  gold: {a: [255, 222, 168], b: [255, 206, 148], lamp: .2, sun: [22, .25, .34], rain: 0, dust: 0, mist: 0},
  dusk: {a: [176, 138, 162], b: [212, 156, 134], lamp: .85, sun: [24, .12, .12], rain: 0, dust: 0, mist: 0},
  night: {a: [82, 100, 148], b: [92, 108, 150], lamp: 1, sun: [0, .3, 0], rain: 0, dust: 0, mist: 0},
  dawn: {a: [250, 206, 184], b: [198, 188, 212], lamp: .25, sun: [26, 2.75, .3], rain: 0, dust: 0, mist: 1},
  dust: {a: [244, 212, 158], b: [238, 202, 146], lamp: .1, sun: [6, .5, .1], rain: 0, dust: 1, mist: 0},
  rain: {a: [128, 144, 166], b: [122, 138, 160], lamp: .7, sun: [0, .3, 0], rain: 1, dust: 0, mist: 0},
};
// Each mission's hour at its first wave and at its last: the time passes while the waves come.
const SKY = [['dawn', 'day'], ['day', 'gold'], ['gold', 'night'], ['night', 'dawn'], ['dust', 'gold'], ['rain', 'rain'],
  ['day', 'dusk'], ['night', 'night'], ['gold', 'dusk'], ['rain', 'night'], ['dusk', 'night'], ['night', 'dawn']];
const SKY_ENDLESS = ['day', 'gold', 'dusk', 'night', 'dawn'];   // endless: one hour every four waves, round and round
const LIGHT = {on: true, cv: null, g: null, cur: null, fires: [], fl: [], tr: [], flares: [], at: null, wasWave: false,
  seen: null, trT: 0, bolt: 0, boltIn: 9, spr: null, t: 0, sky: null, idle: 0,
  slow: 0, out: false, outs: 0,   // the frame watch (lightPace): slow counts in a row, out for this battle, how often it had to go
  ROWS: 3,       // slow counts in a row (of 45 frames each, at level 0) until the light goes
  Q: 4,          // map units per pixel of the light canvas
  FOE: .55,      // the light an enemy always carries when it is dark
  bars: null,    // the health bars and range rings of a frame, held back until the dark is laid over the picture
  MAXT: 150, MAXF: 90, FIRES: 7};

const lightMix = (x, y, k) => ({a: x.a.map((v, i) => lerp(v, y.a[i], k)), b: x.b.map((v, i) => lerp(v, y.b[i], k)), sun: x.sun.map((v, i) => lerp(v, y.sun[i], k)),
  lamp: lerp(x.lamp, y.lamp, k), rain: lerp(x.rain, y.rain, k), dust: lerp(x.dust, y.dust, k), mist: lerp(x.mist, y.mist, k)});
// The hour this battle should have now.
function lightGoal() {
  if (LIGHT.out) return HOURS.day;
  if (LIGHT.sky) return HOURS[LIGHT.sky];
  if (G.result === 'win') return HOURS.dawn;
  if (G.endless) { const n = SKY_ENDLESS.length, p = (G.wave / 4) % n, i = Math.floor(p); return lightMix(HOURS[SKY_ENDLESS[i]], HOURS[SKY_ENDLESS[(i + 1) % n]], clamp((p - i) * 2 - 1, 0, 1)); }
  const s = SKY[((G.opt.mission || 0) + (G.opt.daily ? G.opt.d || 0 : 0)) % SKY.length];   // the mission of the day has another hour every day
  return lightMix(HOURS[s[0]], HOURS[s[1]], G.nWaves > 1 ? clamp(G.wave / (G.nWaves - 1), 0, 1) : 0);
}
function lightReset() {
  const L = LIGHT; L.fires.length = L.fl.length = L.tr.length = L.flares.length = 0; L.wasWave = false; L.seen = new WeakSet(); L.trT = 0; L.bolt = 0; L.boltIn = rnd(6, 14); L.t = 0;
  L.at = null; L.idle = 0; L.slow = 0; L.out = L.outs > 1; L.cur = L.out ? null : lightMix(lightGoal(), HOURS.day, 0);
}
// The last step of the frame watch (lookPace in 62-look.js counts, at level 0): three slow counts in a row and the light goes. The
// sky turns to day in about a second and nothing of this layer is drawn any more in this battle; quick frames do not bring it
// back. The next battle has its light again, once: when it has to go a second time it stays out until the game is opened again.
function lightPace(slow) { const L = LIGHT; L.slow = slow ? L.slow + 1 : 0; if (L.slow >= L.ROWS && L.on && !L.out) { L.out = true; L.outs++; } }
function lightSprites() { return LIGHT.spr || (LIGHT.spr = {warm: lookSoft('255,222,164'), cold: lookSoft('232,240,255'), fire: lookSoft('255,150,64'), y: lookSoft('255,226,140'), o: lookSoft('255,132,36'), e: lookSoft('190,44,12'),
  smoke: lookSoft('34,32,30'), trail: lookSoft('214,210,200'), dust: lookSoft('206,178,128'), mist: lookSoft('214,222,236')}); }

// ---- what burns and what flies
function lightFire(x, y, s, d) { const F = LIGHT.fires; if (F.length >= LIGHT.FIRES) F.shift(); F.push({x, y, s, d, t: 0, e: 0, m: 0}); }
function lightFlare(x, y) { LIGHT.flares.push({x, y, z: 118, t: 0, d: 13, p: Math.random() * TAU, s: 0}); }
function lightStep(dt) {
  const L = LIGHT; if (!L.cur) { if (L.out) return; lightReset(); }
  if (L.idle++ > 600) return;   // nobody is looking (a test that only counts steps): nothing to light
  L.t += dt;
  const goal = lightGoal(), k = 1 - Math.exp(-dt / (G.result || L.out ? .3 : 4)); L.cur = lightMix(L.cur, goal, k);
  if (L.out && !lightDark()) { L.cur = null; LOOK.LIFT = .16; return; }   // it is day: the layer is out (see lightPace)
  const half = LOOK.lvl < 2;
  // a wave comes in the dark: two flares go up over its streets
  if (G.inWave && !L.wasWave && goal.lamp >= .8 && LOOK.lvl > 0) { const gs = G.gates.slice().sort(() => Math.random() - .5); for (let i = 0; i < 2; i++) lightFlare(gs[i].x + rnd(-16, 16), rnd(150, 214)); }
  L.wasWave = G.inWave; LOOK.LIFT = .16 + .2 * L.cur.lamp;
  for (let i = L.flares.length - 1; i >= 0; i--) { const f = L.flares[i]; f.t += dt; f.z = Math.max(14, f.z - 8 * dt); f.x += Math.cos(f.p + f.t * 1.2) * 5 * dt; if (f.t >= f.d) L.flares.splice(i, 1);
    else if ((f.s -= dt) <= 0) { f.s = .16; lightTrail(f.x, f.y - f.z - 3, 3.2, 1.5, 0, -5); } }
  // a vehicle that was hit burns where it stands; so does the wreck of a tank
  for (const f of G.foes) if (f.dead && f.cls === 'veh' && !L.seen.has(f)) { L.seen.add(f); lightFire(f.x, f.y - 4, 1, 7); }
  for (const w of G.wrecks) if (!L.seen.has(w)) { L.seen.add(w); lightFire(w.x, w.y - 5, 1.2, 9); }
  for (let i = L.fires.length - 1; i >= 0; i--) { const f = L.fires[i]; f.t += dt; if (f.t >= f.d) { L.fires.splice(i, 1); continue; }
    if (LOOK.lvl < 1) continue;
    const st = f.s * Math.min(1, (f.d - f.t) / (f.d * .4));
    f.e -= dt; while (f.e <= 0) { f.e += half ? .1 : .05; if (L.fl.length < L.MAXF) L.fl.push({x: f.x + rnd(-5, 5) * st, y: f.y + rnd(-1.5, 1.5) * st, vx: rnd(-3, 3), vy: -rnd(16, 30) * (.5 + st * .5), r: rnd(3.4, 6.2) * st, t: 0, d: rnd(.35, .75)}); }
    f.m -= dt; if (f.m <= 0) { f.m = half ? .5 : .24; lightTrail(f.x + rnd(-3, 3), f.y - 12 * st, 6 * st + 2, 2.4, rnd(3, 8), -16, true); } }
  for (let i = L.fl.length - 1; i >= 0; i--) { const o = L.fl[i]; o.t += dt; if (o.t >= o.d) { L.fl[i] = L.fl[L.fl.length - 1]; L.fl.pop(); } else { o.x += o.vx * dt; o.y += o.vy * dt; } }
  // what flies leaves a trail
  L.trT += dt; const every = half ? .07 : .035;
  if (L.trT >= every) { L.trT %= every;
    for (const r of G.rockets) if (r.t > 0 && !r.dead) { const p = rocketPos(r); if (p.y > -8) lightTrail(p.x, p.y, 2.1, .8, 0, -2); }
    for (const s of G.shots) if (s.k === 'spike' || s.k === 'rpg' || s.k === 'kornet' || s.k === 'icpt') lightTrail(s.x, s.y, s.k === 'icpt' ? 2.2 : 1.7, s.k === 'icpt' ? 1.1 : .6, 0, -2); }
  for (let i = L.tr.length - 1; i >= 0; i--) { const o = L.tr[i]; o.t += dt; if (o.t >= o.d) { L.tr[i] = L.tr[L.tr.length - 1]; L.tr.pop(); } else { o.x += o.vx * dt; o.y += o.vy * dt; } }
  // the searchlight looks for the enemy nearest to the outpost; with none in reach it sweeps the lane (less motion: it rests on the middle gate)
  if (LOOK.calm) L.at = L.cur.lamp > .3 ? {x: 182, y: 240} : null;
  else if (L.cur.lamp > .3) { let best = null, bd = 1e9; for (const f of G.foes) if (!f.dead && !f.air && f.y > 60) { const d = d2(f.x, f.y, G.base.x, G.base.y); if (d < bd) { bd = d; best = f; } }
    const tx = best ? best.x : W / 2 + Math.sin(L.t * .5) * 130, ty = best ? best.y - 6 : 236 + Math.sin(L.t * .8) * 14;
    if (!L.at) L.at = {x: tx, y: ty}; const q = 1 - Math.exp(-dt * 2.2); L.at.x += (tx - L.at.x) * q; L.at.y += (ty - L.at.y) * q; }
  // far lightning in the rain, twice, a long time apart
  if (L.cur.rain > .5 && !LOOK.calm) { if ((L.boltIn -= dt) <= 0) { L.boltIn = rnd(11, 22); L.bolt = 1; } }
  if (L.bolt > 0) L.bolt = Math.max(0, L.bolt - dt * 2.4);
}
function lightTrail(x, y, r, d, vx, vy, dark) { if (LIGHT.tr.length < (LOOK.lvl < 2 ? LIGHT.MAXT >> 1 : LIGHT.MAXT)) LIGHT.tr.push({x, y, r, d, vx, vy, t: 0, dark: !!dark}); }

// ---- the picture
function lightAt(im, x, y, r, a) { const g = LIGHT.g, q = LIGHT.Q; if (a <= .01) return; g.globalAlpha = Math.min(1, a); g.drawImage(im, (x - r) / q, (y - r * .86) / q, r * 2 / q, r * 1.72 / q); }
const lightRgb = (c, k) => 'rgb(' + c.map(v => Math.min(255, Math.round(v + k))).join(',') + ')';
function lightMap(now) {
  const L = LIGHT, c = L.cur, S = lightSprites(), q = L.Q;
  if (!L.cv) { L.cv = document.createElement('canvas'); L.cv.width = Math.ceil(W / q); L.cv.height = Math.ceil(H / q); L.g = L.cv.getContext('2d'); }
  const g = L.g, gr = g.createLinearGradient(0, 0, 0, L.cv.height), b = L.bolt > 0 ? (L.bolt > .7 || (L.bolt < .5 && L.bolt > .3) ? 90 : 90 * L.bolt * .4) : 0;
  gr.addColorStop(0, lightRgb(c.a, b)); gr.addColorStop(1, lightRgb(c.b, b));
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(0, 0, L.cv.width, L.cv.height);
  g.globalCompositeOperation = 'lighter';
  const m = c.lamp, fk = i => LOOK.calm ? .92 : .92 + .08 * Math.sin(now * 11 + i * 1.7) * Math.sin(now * 7.3 + i);
  if (m > .02) {
    lightAt(S.warm, G.base.x, G.base.y + 2, 62, .72 * m); lightAt(S.warm, G.base.x, G.base.y - 22, 26, .5 * m);
    for (const h of G.map.homes) for (let i = 0; i < 6; i++) lightAt(S.warm, h[0] + h[2] * (.17 + .33 * (i % 3)), h[1] + h[3] * (i < 3 ? .3 : .74), 17, .62 * m);
    for (const e of G.gates) if (!e.open) lightAt(S.cold, e.x, FENCE.y - 4, 34, .42 * m);
    for (const u of G.units) if (!u.dead) lightAt(S.warm, u.x, u.y - 6, u.st.men ? 32 : 36, .74 * m);
    for (const e of G.engs) if (!e.home && !e.dead) lightAt(S.warm, e.x, e.y - 6, 18, .5 * m);
    for (const f of G.foes) if (!f.dead) lightAt(S.cold, f.x, f.y - (f.air ? f.alt : 7), f.cls === 'veh' ? 26 : 18, L.FOE * m);
    // what the player has to look at is lit as well: a shaft (its countdown while it is dug), the dogs, a gate that is down, and between waves the heads of the streets the next one takes
    for (const s of G.sites) if (s.active) { lightAt(S.cold, s.x, s.y, 30, .9 * m); if (!s.open) lightAt(S.cold, s.x, s.y - 18, 22, .9 * m); }
    for (const d of G.dogs) if (!d.dead) lightAt(S.warm, d.x, d.y - 5, 20, .74 * m);
    for (const e of G.gates) if (e.open) lightAt(S.cold, e.x, FENCE.y, 28, .85 * m);
    const nx = !G.inWave && !G.result && G.wave < G.nWaves ? G.nextDef : null; if (nx) for (const e of G.gates) if (!nx.gates || nx.gates.includes(e.id)) lightAt(S.cold, e.x, 12, 26, .9 * m);
    for (const h of G.helis) { lightAt(S.cold, h.x, h.y - 26, 24, .7 * m); lightAt(S.cold, h.x, h.y + 4, 40, .6 * m); }
    if (G.place && G.place.card) for (const s of G.spots) if (!s.u) lightAt(S.cold, s.x, s.y, 24, .9 * m);
    if (L.at && LOOK.lvl > 0) { const bx = G.base.x, by = G.base.y - 34, dx = L.at.x - bx, dy = L.at.y - by, n = Math.hypot(dx, dy) || 1, w = 9 + n * .05, nx = -dy / n, ny = dx / n;
      const r = g.createLinearGradient(bx / q, by / q, L.at.x / q, L.at.y / q); r.addColorStop(0, 'rgba(255,246,222,.10)'); r.addColorStop(1, 'rgba(255,246,222,.42)');
      g.globalAlpha = m; g.fillStyle = r; g.beginPath(); g.moveTo((bx - nx * 2) / q, (by - ny * 2) / q); g.lineTo((L.at.x - nx * w) / q, (L.at.y - ny * w) / q); g.lineTo((L.at.x + nx * w) / q, (L.at.y + ny * w) / q); g.lineTo((bx + nx * 2) / q, (by + ny * 2) / q); g.fill();
      lightAt(S.cold, L.at.x, L.at.y, w * 2.1, .8 * m); }
  }
  for (const f of L.flares) lightAt(S.cold, f.x, f.y, 118, lightFlareA(f, now));
  let i = 0; for (const f of L.fires) lightAt(S.fire, f.x, f.y, 46 * f.s, .85 * fk(i++) * Math.min(1, (f.d - f.t) / (f.d * .4)));
  // muzzle flashes light a little; blasts light a lot, but many at once share one measure and each one swells for a moment: a salvo glows, it does not strobe
  for (const o of LOOK.p) if (o.k === 'f' && o.r <= 20) lightAt(S.warm, o.x, o.y, o.r * 2.6, .7 * (1 - o.t / o.d));
  let sum = 0; for (const o of G.fx) if (lightBoom(o)) sum += lightBoom(o);
  const share = (LOOK.calm ? .5 : 1) * Math.min(1, 1.5 / Math.max(sum, .01)); if (sum) for (const o of G.fx) { const a = lightBoom(o); if (a) lightAt(S.fire, o.x, o.y, o.s * 2.3, a * share); }
  for (const r of G.rockets) if (r.t > 0 && !r.dead) { const p = rocketPos(r); lightAt(S.fire, p.x, p.y, 20, .7); }
  for (const s of G.shots) if (s.k !== 'shell' && s.k !== 'grenade') lightAt(S.fire, s.x, s.y, 18, .6);
  return L.cv;
}
function lightFlareA(f, now) { return .86 * Math.min(1, f.t / .5) * Math.min(1, (f.d - f.t) / 2.5) * (LOOK.calm ? .94 : .94 + .06 * Math.sin(now * 23 + f.p)); }
// The light of a blast (one of the TD's two explosion pictures): up in .07 s, gone in half a second.
function lightBoom(o) { if (o.k !== 'b' || (o.key !== 'X' && o.key !== 'x')) return 0; const k = o.t / (o.d * .6); return k >= 1 ? 0 : (o.key === 'X' ? 1 : .85) * Math.min(1, o.t / .07) * (1 - k); }
// Is the picture darker than by day right now? (By day the small canvas is not made at all.)
function lightDark() { const c = LIGHT.cur; return !!c && Math.min(...c.a, ...c.b) < 252; }
// Between the ground with all that stands on it and the effects: the trails and the smoke, the air, the dark.
function lightUnder(now) {
  const L = LIGHT, c = L.cur, S = lightSprites(), g = ctx; if (!c) return; g.save();
  for (const o of L.tr) { const k = o.t / o.d, r = o.r * (1 + k * (o.dark ? 2.2 : 1.6)); g.globalAlpha = (o.dark ? .42 : .4) * (1 - k) * Math.min(1, o.t * 12); g.drawImage(o.dark ? S.smoke : S.trail, o.x - r, o.y - r, r * 2, r * 2); }
  if (c.dust > .02) { g.globalAlpha = .13 * c.dust; g.fillStyle = '#c9a468'; g.fillRect(0, 0, W, H);
    if (LOOK.lvl > 0) for (let i = 0; i < 6; i++) { const r = 90 + i * 14, x = ((i * 97 + (LOOK.calm ? 0 : L.t * (26 + i * 5))) % (W + r * 2)) - r, y = (i * 113) % H; g.globalAlpha = .2 * c.dust; g.drawImage(S.dust, x - r, y - r * .5, r * 2, r); } }
  if (c.mist > .02 && LOOK.lvl > 0) for (let i = 0; i < 5; i++) { const r = 110 + i * 12, x = ((i * 131 + (LOOK.calm ? 0 : L.t * (4 + i))) % (W + r * 2)) - r, y = 90 + (i * 149) % (H - 90); g.globalAlpha = .2 * c.mist; g.drawImage(S.mist, x - r, y - r * .42, r * 2, r * .84); }
  if (lightDark()) { const m = lightMap(now); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.drawImage(m, 0, 0, W, H); }
  g.restore();
}
// Health bars are told apart by their colour, and a range ring runs far from every lamp: in the dark both are held back while the figures are drawn and drawn on top of it.
function lightBars() { const b = LIGHT.bars; LIGHT.bars = null; if (!b || !b.length) return; const m = ctx.getTransform(); for (const o of b) { ctx.setTransform(o.m); o.f(...o.a); } ctx.setTransform(m); }
// Over the effects: flames, the flares themselves, the searchlight's beam, what glows in flight, the rain.
function lightOver(now) {
  const L = LIGHT, c = L.cur, S = lightSprites(), g = ctx; if (!c) return; g.save(); g.globalCompositeOperation = 'lighter';
  for (const o of L.fl) { const k = o.t / o.d, r = o.r * (1 - k * .55); g.globalAlpha = .75 * (1 - k); const im = k < .3 ? S.y : k < .65 ? S.o : S.e; g.drawImage(im, o.x - r, o.y - r * 1.25, r * 2, r * 2.5); }
  for (const r of G.rockets) if (r.t > 0 && !r.dead) { const p = rocketPos(r); g.globalAlpha = .8; g.drawImage(S.o, p.x - 6, p.y - 6, 12, 12); g.drawImage(S.y, p.x - 2.6, p.y - 2.6, 5.2, 5.2); }
  for (const s of G.shots) if (s.k !== 'shell' && s.k !== 'grenade') { g.globalAlpha = .7; g.drawImage(s.k === 'icpt' ? S.cold : S.o, s.x - 5, s.y - 5, 10, 10); }
  for (const f of L.flares) { const a = lightFlareA(f, now), y = f.y - f.z; g.globalAlpha = a * .5; g.drawImage(S.cold, f.x - 16, y - 16, 32, 32); g.globalAlpha = Math.min(1, a * 1.1); g.drawImage(S.cold, f.x - 4, y - 4, 8, 8); g.fillStyle = '#fff'; el(g, f.x, y, 1.2, 1.2); g.fill(); }
  if (L.at && c.lamp > .3 && LOOK.lvl > 0) { const bx = G.base.x, by = G.base.y - 34, dx = L.at.x - bx, dy = L.at.y - by, n = Math.hypot(dx, dy) || 1, nx = -dy / n, ny = dx / n, r = g.createLinearGradient(bx, by, L.at.x, L.at.y);
    r.addColorStop(0, 'rgba(255,248,226,.12)'); r.addColorStop(.55, 'rgba(255,248,226,.045)'); r.addColorStop(1, 'rgba(255,248,226,0)'); g.globalAlpha = c.lamp; g.fillStyle = r;
    for (const q of [.4, .7, 1]) { const w = (9 + n * .05) * q, v = 1.6 * q; g.beginPath(); g.moveTo(bx - nx * v, by - ny * v); g.lineTo(L.at.x - nx * w, L.at.y - ny * w); g.lineTo(L.at.x + nx * w, L.at.y + ny * w); g.lineTo(bx + nx * v, by + ny * v); g.fill(); }
    g.globalAlpha = .8 * c.lamp; g.drawImage(S.cold, bx - 5, by - 5, 10, 10); }
  if (c.rain > .05 && !LOOK.calm) { const n = Math.round((LOOK.lvl > 1 ? 130 : 60) * c.rain); g.globalCompositeOperation = 'source-over'; g.globalAlpha = .5 * c.rain; g.strokeStyle = '#d6e2f0'; g.lineWidth = .6; g.beginPath();
    for (let i = 0; i < n; i++) { const v = 560 + (i % 7) * 40, y = ((i * 131.7 + L.t * v) % (H + 40)) - 20, x = ((i * 73.3 - L.t * 70 + W * 40) % (W + 40)) - 20; g.moveTo(x, y); g.lineTo(x + 2.2, y - 11 - (i % 4) * 3); } g.stroke();
    g.globalAlpha = .55 * c.rain; g.lineWidth = .5; g.beginPath(); for (let i = 0; i < n >> 2; i++) { const u = L.t * 2.6 + i * .31, s = Math.floor(u), k = u - s, x = (s * 57.3 + i * 91.7) % W, y = (s * 113.1 + i * 47.9) % H; g.moveTo(x + k * 4, y); g.ellipse(x, y, k * 4, k * 4 * SQ, 0, 0, TAU); } g.stroke(); }
  g.restore();
}
// The shadow a figure casts: long and away from the sun; in the dark, away from each flare.
function lightShadow(x, y, rx) {
  const L = LIGHT, c = L.cur; if (!c || LOOK.lvl < 2) return; const S = lookSprites(), w = rx * .62;
  const cast = (len, ang, al) => { if (al < .02 || len < 2) return; ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(ang); ctx.drawImage(S.k, -w, -w, len + w * 2, w * 2); ctx.restore(); };
  cast(c.sun[0] * Math.pow(rx / 5, .6), c.sun[1], c.sun[2] * 1.9);
  for (const f of L.flares) { const dx = x - f.x, dy = y - f.y, n = Math.hypot(dx, dy); if (n < 170) cast(clamp(n * .2, 5, 22) * Math.pow(rx / 5, .6), Math.atan2(dy, dx), .6 * lightFlareA(f, 0) * (1 - n / 170)); }
}
// ---- the wrappers: each calls the layer below first, unchanged
{ const f = shadow; shadow = function (x, y, rx, a) { if (LOOK.on && LIGHT.on && G) lightShadow(x, y, rx); f(x, y, rx, a); }; }
{ const f = stepFx; stepFx = function (dt) { f(dt); if (LOOK.on && LIGHT.on) lightStep(dt); }; }
{ const f = bakeGround; bakeGround = function (mapDef) { f(mapDef); if (G) lightReset(); else LIGHT.cur = null; }; }
{ const f = lookBlast; lookBlast = function (x, y, size, big) { f(x, y, size, big); if (LIGHT.on && size >= 40 && LOOK.lvl > 0) lightFire(x + rnd(-6, 6), y + rnd(-3, 3), .55, 3.6); }; }
let LIGHT_NOW = 0;
for (const [f, set] of [[hpBar, v => { hpBar = v; }], [bigBar, v => { bigBar = v; }], [ring, v => { ring = v; }]]) set(function (...a) { if (LIGHT.bars) LIGHT.bars.push({f, a, m: ctx.getTransform()}); else f(...a); });
{ const f = renderBattle; renderBattle = function (now) { LIGHT_NOW = now; LIGHT.idle = 0; LIGHT.bars = LOOK.on && LIGHT.on && G && lightDark() ? [] : null; f(now); LIGHT.bars = null; }; }
{ const f = drawFx; drawFx = function () { const on = LOOK.on && LIGHT.on; if (on) { lightUnder(LIGHT_NOW); lightBars(); } f(); if (on) lightOver(LIGHT_NOW); }; }
/* === 90-boot.js === */
// Boot: load the art, size the canvas, run the frame loop.
let cv = null;   /* HB S10: the canvas of the current mount (95-mount.js) */
let raf = 0, lastT = 0, DPRCAP = 3, ftAcc = 0, ftN = 0, ftQ = 0 /* HB H8 */, VIEW = {s: 1, w: W, h: H};
function show(id) {
  hebPeekClose();   /* HB L16: an open word bubble belongs to the screen it was opened on */
  for (const s of ['load', 'title', 'camp', 'brief', 'battle']) $(s).hidden = s !== id;
  // the pause and result boxes belong to the battle: any other screen closes them
  if (id !== 'battle') { radioCancel(); cancelAnimationFrame(raf); raf = 0; ambient(0); closeOv(); }   /* HB H8: and any radio call (safe with G null) */
}
// The canvas keeps the world's shape and takes the largest size the stage allows.
function fit() {
  const st = $('stage'); if (!st || $('battle').hidden) return;
  const w = st.clientWidth, h = st.clientHeight; if (!w || !h) return;
  const cw = Math.floor(Math.min(w, h * W / H)), ch = Math.floor(cw * H / W), dpr = Math.min(DPRCAP, window.devicePixelRatio || 1);
  cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
  if (cv.width !== Math.round(cw * dpr) || cv.height !== Math.round(ch * dpr)) { cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr); }
  VIEW = {s: cw / W * dpr, w: cw, h: ch, dpr};
}
ON(() => window, 'resize', () => { fit(); if (typeof onResize === 'function') onResize(); });   /* HB S11 */
ON(() => window.visualViewport, 'resize', () => { fit(); });   /* HB S12: skipped at mount where there is no visualViewport */
// The stage also changes size inside the page (the inspect bar is taller than the cards). Resizing clears the canvas, so redraw at once.
let RO = null; const RO_FN = () => { fit(); if (G && !$('battle').hidden) renderBattle(performance.now() / 1000); };   /* HB S13: the observer is made at mount */
// Fixed simulation step: the battle runs the same at any frame rate. Rendering follows the display.
const STEP = 1 / 60;
let simAcc = 0;
function frame(now) {
  try {   /* HB H8: an error stops the battle and tells the app (API.fail), never the app's page */
  raf = requestAnimationFrame(frame);
  const raw = (now - lastT) / 1000 || 0; lastT = now;
  const dt = Math.min(.1, raw);
  if (G && !G.over && raw < 1) {   /* HB H8: a phone whose frames take .2 s and more needs this most (X78) */
    ftAcc += Math.min(raw, .1);   /* HB H8 */
    if (raw < .027) ftQ++;   /* HB H8: 30 a second, quite even and never a quicker frame, may be a phone that saves power, not a slow one: lookPace finds that out (X78) */
    if (++ftN >= 120) { if (ftAcc / ftN > .022 && (ftQ > 4 || LOOK.free || ftAcc / ftN > .037) && DPRCAP > 2) { DPRCAP = 2; fit(); } ftAcc = 0; ftN = 0; ftQ = 0; }   /* HB H8 */
  }
  if (!G) return;
  if (!G.paused && !G.hold && !hebStill()) {   /* HB H8 L23: a radio call holds the battle, and so does a word that is looked up: it renders, it does not step */
    simAcc += dt * (G.speed || 1);
    let n = 0;
    while (simAcc >= STEP && n < 8 && !G.hold) { stepBattle(STEP); simAcc -= STEP; n++; }   /* HB H8 */
    if (n === 8 || G.hold) simAcc = 0;   /* HB H8 */
  }
  renderBattle(now / 1000);
  hudBattle();
  radioFrame(now);   /* HB H8: every frame, paused and held ones too */
  } catch (e) { cancelAnimationFrame(raf); raf = 0; if (API) API.fail(e); }   /* HB H8 */
}
function startLoop() { cancelAnimationFrame(raf); lastT = performance.now(); simAcc = 0; raf = requestAnimationFrame(frame); }
// Pointer input on the battlefield, in world units.
const at = ev => { const r = cv.getBoundingClientRect(); return {x: (ev.clientX - r.left) / r.width * W, y: (ev.clientY - r.top) / r.height * H}; };
ON(() => cv, 'pointerdown', ev => { ev.preventDefault(); try { cv.setPointerCapture(ev.pointerId); } catch (e) {} if (G) fieldDown(at(ev), ev); });   /* HB S14 */
ON(() => cv, 'pointermove', ev => { if (G) fieldMove(at(ev), ev); });   /* HB S15 */
ON(() => cv, 'pointerup', ev => { if (G) fieldUp(at(ev), ev); });   /* HB S16 */
ON(() => cv, 'pointercancel', () => { if (G) fieldCancel(); });   /* HB S17 */
ON(() => cv, 'contextmenu', ev => ev.preventDefault());   /* HB S18 */
   /* HB S19 H8: the test build's hook (build_battle.py strips it from production); boot() is mount() in 95-mount.js */
/* === 95-mount.js === */
// Mount and unmount (SPEC 7.4, H12; SPEC-FUN 10.3, H17: the API is v 2). Replaces the TD's boot(): the app calls TWBattle.mount(shadowRoot, api, opts)
// when Battle opens and TWBattle.unmount() when it closes. Every listener goes through LST (ON() in the copied files),
// so unmount removes exactly what mount added. The asset load is shared by every mount of the page.
let MID = 0, ASSETS_P = null;
const MOUNT_INT = (v, n) => Number.isInteger(v) && v >= 0 && v < n;   // opts come from the app: only a real index opens a screen
function twMount(root, api, opts) {
  if (!api || api.v !== 2) throw new Error('api version');   /* HB H17: this battle needs the v 2 API (SPEC-FUN 10: hqText, hqSay, daily, dailyWin, the code-word questions, medals); the app turns this error into its version screen */
  if (ROOT) twUnmount();
  API = api; const mid = ++MID; opts = opts || {};
  root.innerHTML = '<style>' + TD_CSS + '</style>' + TD_BODY;
  ROOT = root; cv = $('cv'); ctx = null;                       // drop the old canvas's cached context
  for (const l of LST) { l.t = l.tg(); if (l.t) l.t.addEventListener(l.n, l.f, l.o); }
  if (window.ResizeObserver) { RO = new ResizeObserver(RO_FN); RO.observe($('stage')); }
  if (AC && AC.state !== 'running' && AC.state !== 'closed' && AC.resume) AC.resume().catch(() => {});
  const was = SAVE_KEY; loadSave();                            // every mount: records may have synced from another device
  hebLoad();                                                   /* HB L17: how much small English this player still gets (SPEC-HEB L4) */
  try { for (const f of ['600 16px Rubik', '700 20px "Frank Ruhl Libre"']) document.fonts.load(f, '\u05D0').catch(() => {}); } catch (e) {}   // the Hebrew letters, before the first screen needs them
  try { if (API.preloadHe) API.preloadHe(HEB_VO.map(k => HEB_T[k][0])); } catch (e) {}   // the lines the battle speaks by itself
  if (SAVE_KEY !== was) { TUT.seen = {}; FUN_LEFT = 0; }       // another player: not the tips and the briefing of the one before
  $('lclose').onclick = () => { if (API) API.close(); };
  show('load');
  if (!ASSETS_P) {                                             // one load per page...
    const p = loadAssets(k => { const b = $('loadbar'); if (b) b.style.width = Math.round(k * 100) + '%'; });
    ASSETS_P = p;                                              // ...but a load with a failed image is tried again next mount
    p.then(() => { if (ASSETS_P === p && ASSET_LIST.some(k => !IMG[k])) ASSETS_P = null; },
      () => { if (ASSETS_P === p) ASSETS_P = null; });
  }
  ASSETS_P.then(() => {
    if (mid !== MID || !ROOT) return;                          // closed or remounted while loading
    try {
      funGrown();                                              // what came in from another device while the pictures loaded (X78)
      if (opts.mission != null && MOUNT_INT(opts.mission, MISSIONS.length) && missionOpen(opts.mission)) openBrief(opts.mission, null, funBack(opts.mission));   /* X68: closed from the daily's briefing ("Learn today's words first"), it opens on the daily's again (SPEC 1.9) */
      else if (opts.endless != null && MOUNT_INT(opts.endless, MAPS.length) && endlessOpen(opts.endless)) openBrief(null, opts.endless);
      else if (MISSIONS.some((m, i) => (SAVE.stars[i] || 0) > 0)) openCamp();
      else openBrief(0);
    } catch (e) { if (API) API.fail(e); }
  }, e => { if (mid === MID && ROOT && API) API.fail(e); });
}
function twUnmount() {
  if (!ROOT) return;
  MID++; funLeft();                                            /* X68: which briefing Battle is closed from, for the next mount's funBack */
  try { radioCancel(); } catch (e) {}
  try { hebCount(true); hebPeekClose(); } catch (e) {}         /* HB L17: this visit counts too */
  cancelAnimationFrame(raf); raf = 0; ambient(0); G = null; RAD = null;
  IN.drag = null; IN.sp = null; IN.f = null; TUT.on = false; TUT.q = []; TUT.cur = null;
  for (const l of LST) if (l.t) { l.t.removeEventListener(l.n, l.f, l.o); l.t = null; }
  if (RO) { RO.disconnect(); RO = null; }
  if (AC && MG) { MG.gain.cancelScheduledValues(AC.currentTime); MG.gain.setValueAtTime(.55, AC.currentTime); }
  if (cv) { cv.width = 0; cv.height = 0; }                     // frees the backing store (about 7 MB at 3x)
  HUD.cards = null; HUD.sp = null; ROOT = null; cv = null; ctx = null; API = null;
  // never AC.suspend()/close(): the context is the app's
}
/* HB H17: the app checks v before it mounts (SPEC-FUN 10.3). players: settings and the half-finished battle are kept for each player (API.key).
   wake: the app calls it when the learner's record grew while Battle is open (X78) */
window.TWBattle = Object.freeze({v: 2, players: true, mount: twMount, unmount: twUnmount, wake: funWake});
})();
